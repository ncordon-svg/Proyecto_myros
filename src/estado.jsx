import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router'
import { cargarCatalogo, cargarDetalle } from './data/api.js'

// Datos ----------------------------------------------------------------------
const DatosCtx = createContext(null)
export const useDatos = () => useContext(DatosCtx)

export function DatosProvider({ children, cargando, error }) {
  const [estado, setEstado] = useState({ store: null, error: null, intento: 0 })
  useEffect(() => {
    let vivo = true
    setEstado((e) => ({ ...e, error: null }))
    cargarCatalogo()
      .then((store) => vivo && setEstado((e) => ({ ...e, store })))
      .catch((err) => vivo && setEstado((e) => ({ ...e, error: err })))
    return () => { vivo = false }
  }, [estado.intento])
  const reintentar = () => setEstado((e) => ({ ...e, intento: e.intento + 1 }))
  if (estado.error) return error(reintentar)
  if (!estado.store) return cargando
  return <DatosCtx.Provider value={estado.store}>{children}</DatosCtx.Provider>
}

// Cuerpo de una ficha, con caché. Estados: cargando, error (con reintento) y listo.
const cache = new Map()
// Las piezas que piden la misma ficha a la vez (resumen y fuentes del panel) comparten la petición
const enCurso = new Map()
const pedir = (id, tipo) => {
  if (!enCurso.has(id)) enCurso.set(id, cargarDetalle(id, tipo).finally(() => enCurso.delete(id)))
  return enCurso.get(id)
}
export function useDetalle(contenido) {
  const id = contenido?.id
  const [r, setR] = useState(() => (id && cache.has(id) ? { datos: cache.get(id) } : { cargando: !!id }))
  const [intento, setIntento] = useState(0)
  useEffect(() => {
    if (!id) return setR({})
    if (cache.has(id)) return setR({ datos: cache.get(id) })
    let vivo = true
    setR({ cargando: true })
    pedir(id, contenido.tipo)
      .then((datos) => { cache.set(id, datos); if (vivo) setR({ datos }) })
      .catch((error) => vivo && setR({ error }))
    return () => { vivo = false }
  }, [id, intento]) // eslint-disable-line react-hooks/exhaustive-deps
  return { ...r, reintentar: () => setIntento((i) => i + 1) }
}

// Interfaz ---------------------------------------------------------------------
const UICtx = createContext(null)
export const useUI = () => useContext(UICtx)

export const PESTANAS = {
  busqueda: 'Búsqueda',
  filtros: 'Filtros',
  indice: 'En esta página',
  relacionados: 'Relacionados',
  info: 'Información',
  fuentes: 'Fuentes',
}

export function UIProvider({ children }) {
  const [menu, setMenu] = useState(false)
  const [panel, setPanel] = useState({ abierto: false, pestana: 'busqueda' })
  const [pagina, setPagina] = useState({ contexto: 'inicio' })
  const [dialogo, setDialogo] = useState(null) // 'contacto' | 'avisos' | null
  const [params, setParams] = useSearchParams()
  const location = useLocation()
  const origenFoco = useRef(null)
  const vista = params.get('vista')

  // Pestañas según el contexto (Figma: Navegación/Panel derecho · Contexto)
  const pestanas = useMemo(() => {
    if (pagina.contexto === 'inicio') return ['busqueda']
    if (pagina.contexto === 'listado') return vista ? ['busqueda', 'filtros', 'info', 'fuentes'] : ['busqueda', 'filtros']
    return ['busqueda', 'info', 'indice', 'relacionados', 'fuentes']
  }, [pagina.contexto, vista])

  // Al cambiar de página se cierran el panel y el menú en móvil
  const ultimaRuta = useRef(location.pathname)
  useEffect(() => {
    if (ultimaRuta.current !== location.pathname) {
      ultimaRuta.current = location.pathname
      if (window.matchMedia('(max-width: 1099px)').matches) setPanel((p) => ({ ...p, abierto: false }))
      setMenu(false)
    }
  }, [location.pathname])

  // Al llegar a otra página con el panel abierto, el panel pasa a la pestaña que corresponde:
  // Filtros en los listados, Información en fichas y aspectos, y se cierra en Inicio (solo tiene Búsqueda).
  // Se aplica una vez por página, cuando la página ya ha declarado su contexto.
  const paginaAplicada = useRef(location.pathname)
  useEffect(() => {
    if (paginaAplicada.current === location.pathname) return
    paginaAplicada.current = location.pathname
    setPanel((p) => {
      if (!p.abierto) return p
      if (pagina.contexto === 'listado') return { ...p, pestana: 'filtros' }
      if (pagina.contexto === 'ficha') return { ...p, pestana: 'info' }
      return { ...p, abierto: false }
    })
  }, [pagina]) // eslint-disable-line react-hooks/exhaustive-deps

  // Escape cierra el menú desplegado en móvil
  useEffect(() => {
    if (!menu || !window.matchMedia('(max-width: 767px)').matches) return
    const tecla = (e) => { if (e.key === 'Escape') { setMenu(false); document.querySelector('[aria-label="Abrir el menú"]')?.focus() } }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [menu])

  const abrirPanel = useCallback((pestana) => {
    origenFoco.current = document.activeElement
    setPanel({ abierto: true, pestana })
  }, [])
  const cerrarPanel = useCallback(() => {
    setPanel((p) => ({ ...p, abierto: false }))
    if (vista) {
      const p = new URLSearchParams(params); p.delete('vista'); setParams(p, { replace: true })
    }
    origenFoco.current?.focus?.()
  }, [vista, params, setParams])

  // Abrir la vista previa de una card; repetir el clic la cierra.
  const alternarVista = useCallback((id) => {
    const p = new URLSearchParams(params)
    if (vista === id) {
      p.delete('vista'); setParams(p, { replace: true })
      setPanel((x) => ({ ...x, abierto: false }))
    } else {
      p.set('vista', id); setParams(p, { replace: true })
      origenFoco.current = document.activeElement
      setPanel({ abierto: true, pestana: 'info' })
    }
  }, [params, setParams, vista])

  const pestanaActiva = pestanas.includes(panel.pestana) ? panel.pestana : pestanas[0]
  const valor = {
    menu, setMenu, panel: { ...panel, pestana: pestanaActiva }, abrirPanel, cerrarPanel, setPestana: (p) => setPanel((x) => ({ ...x, pestana: p })),
    pestanas, pagina, setPagina, vista, alternarVista, dialogo, setDialogo, setPanel,
  }
  return <UICtx.Provider value={valor}>{children}</UICtx.Provider>
}

// Cada página declara su contexto (para el panel, la barra y el color).
export function usePagina(datos) {
  const { setPagina } = useUI()
  const clave = JSON.stringify(datos)
  useEffect(() => { setPagina(datos) }, [clave]) // eslint-disable-line react-hooks/exhaustive-deps
}

// Navegar a la ficha completa de un contenido
export const rutaFicha = (c) => `/${c.seccion.slug}/${c.id}`
export function useIrAFicha() {
  const navigate = useNavigate()
  return (c) => navigate(rutaFicha(c))
}
