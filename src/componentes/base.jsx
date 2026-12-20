import { useEffect, useId, useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, ChevronDown, X } from 'lucide-react'
import { rutaFicha, useDatos } from '../estado.jsx'
import { dos, fecha, RELACION, TIPO_NOMBRE } from '../lib/texto.js'

// Estructura/Encabezado de página; en las fichas lleva debajo la fila de meta
export function Encabezado({ titulo, entradilla, meta, inicio }) {
  return (
    <header className={`encabezado${inicio ? ' encabezado--inicio' : ''}${meta ? ' encabezado--meta' : ''}`}>
      <div className="encabezado__texto">
        <h1 className="h1">{titulo}</h1>
        {entradilla && <p className="cuerpo encabezado__entradilla">{entradilla}</p>}
      </div>
      {meta && <p className="etq encabezado__meta">{meta}</p>}
    </header>
  )
}

// Bloque destacado (Novedades, Historia destacada, Empieza por aquí, Ayuda)
export function Destacado({ etiqueta, titulo, texto, accion, nota, nivel = 2, className = '' }) {
  const H = `h${nivel}`
  return (
    <div className={`destacado ${className}`}>
      <p className="etq destacado__etq">{etiqueta}</p>
      <H className="h2">{titulo}</H>
      {texto && <p className="cuerpo destacado__texto">{texto}</p>}
      <div className="destacado__pie">
        {accion}
        {nota && <span className="etq destacado__etq">{nota}</span>}
      </div>
    </div>
  )
}

// Entidad/Perspectiva · Selector: «Ver como» y las cuatro perspectivas; se puede desmarcar
export function SelectorPerspectiva({ valor, onCambio }) {
  const store = useDatos()
  return (
    <div className="selector-perspectiva" role="group" aria-label="Ver como (opcional)">
      <p className="selector-perspectiva__pregunta" aria-hidden="true"><span className="etq">Ver como</span><span className="nota">Elige una para ver primero lo tuyo (opcional)</span></p>
      {store.perspectivas.map((p) => (
        <button key={p.id} type="button" className={`perspectiva${valor === p.id ? ' es-activa' : ''}`} aria-pressed={valor === p.id}
          onClick={() => onCambio(valor === p.id ? null : p.id)}>
          <span className="peq-d">{p.nombre}</span>
          <span className="peq perspectiva__texto">{p.descripcion}</span>
        </button>
      ))}
    </div>
  )
}

// Estructura/Cabecera de grupo: Tono=Fuerte en página, Énfasis en el panel y en las letras
export function CabeceraGrupo({ children, id, enfasis, compacta, extra, tema, nivel = 2 }) {
  const H = `h${nivel}`
  return (
    <div className={`cab-grupo${enfasis ? ' cab-grupo--enfasis' : ''}${compacta ? ' cab-grupo--compacta' : ''}`} data-tema={tema}>
      <H id={id} className={compacta ? 'h4' : 'h3'}>{children}</H>
      {extra && <span className="etq cab-grupo__extra">{extra}</span>}
    </div>
  )
}

export const Etiqueta = ({ children, solida, tema }) => (
  <span className={`etiqueta${solida ? ' etiqueta--solida' : ''}`} data-tema={tema}>{children}</span>
)

// Punto clave: «01» + frase + enlace opcional «↳ ficha»
export function PuntosClave({ puntos, columnas = 2 }) {
  const store = useDatos()
  return (
    <ol className="puntos" style={{ '--cols': columnas }}>
      {puntos.map((p, i) => {
        const destino = p.enlace && store.contenido[p.enlace]
        return (
          <li key={i} className="punto">
            <span className="etq punto__n">{dos(i + 1)}</span>
            <p className="cuerpo">{p.texto}</p>
            {destino && <Link className="peq-d punto__enlace" to={rutaFicha(destino)}>↳ {destino.titulo}</Link>}
          </li>
        )
      })}
    </ol>
  )
}

export function Preguntas({ items, abierta = 0 }) {
  const store = useDatos()
  const [abiertas, setAbiertas] = useState(() => new Set(abierta === null ? [] : [abierta]))
  const base = useId()
  return (
    <div className="preguntas">
      {items.map((q, i) => {
        const open = abiertas.has(i)
        return (
          <div key={i} className="pregunta">
            <h3 className="h3">
              <button type="button" className="pregunta__boton" aria-expanded={open} aria-controls={`${base}-${i}`}
                onClick={() => setAbiertas((s) => { const n = new Set(s); open ? n.delete(i) : n.add(i); return n })}>
                <span>{q.pregunta}</span>
                {q.perspectiva && <Etiqueta>{store.perspectiva[q.perspectiva]?.nombre}</Etiqueta>}
                <ChevronDown aria-hidden="true" className={`pregunta__icono${open ? ' gira' : ''}`} size={16} />
              </button>
            </h3>
            <div id={`${base}-${i}`} hidden={!open} className="cuerpo pregunta__respuesta">{q.respuesta}</div>
          </div>
        )
      })}
    </div>
  )
}

// «Para saber más»: relaciones salientes y, al revés, «Enlazado desde»
export function relacionesDe(store, id) {
  const salen = store.relaciones.filter((r) => r.origen_id === id).map((r) => ({ c: store.contenido[r.destino_id], tipo: RELACION[r.tipo], sale: true }))
  const entran = store.relaciones.filter((r) => r.destino_id === id).map((r) => ({ c: store.contenido[r.origen_id], tipo: 'Enlazado desde', sale: false }))
  return [...salen, ...entran].filter((x) => x.c)
}

const etiquetaDestino = (store, c) => {
  const extra = c.tipo === 'recurso' ? c.recurso?.tipo_recurso : c.tipo === 'historia' ? store.perspectiva[c.perspectivas[0]]?.nombre : store.aspecto[c.aspectos[0]]?.nombre
  return [TIPO_NOMBRE[c.tipo], extra].filter(Boolean).join(' · ')
}

export function Relaciones({ id, max = 6 }) {
  const store = useDatos()
  const lista = relacionesDe(store, id).slice(0, max)
  if (!lista.length) return null
  return (
    <ul className="relaciones">
      {lista.map(({ c, tipo, sale }) => (
        <li key={`${tipo}-${c.id}`} className="relacion" data-tema={c.seccion.color}>
          <Link to={rutaFicha(c)} className="relacion__enlace">
            <span className="relacion__cab">
              <span className="etq">{tipo}</span>
              <span className="peq" aria-hidden="true">{sale ? '→' : '←'}</span>
            </span>
            <span className="relacion__destino">
              <span className="nota-d seccion-color"><i className="cuadro" aria-hidden="true" />{etiquetaDestino(store, c)}</span>
              <span className="peq-d">{c.titulo}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function ListaFuentes({ ids, compacta }) {
  const store = useDatos()
  const fuentes = ids.map((i) => store.fuentes[i]).filter(Boolean)
  return (
    <ol className={`fuentes${compacta ? ' fuentes--compacta' : ''}`}>
      {fuentes.map((f, i) => {
        const org = store.organizaciones[f.organizacion_id]?.nombre
        const contenido = (
          <>
            <span className="etq fuente__n">{dos(i + 1)}</span>
            <span className="fuente__texto">
              <span className="peq-d">{f.titulo}</span>
              <span className="nota">{[org, f.fecha_consulta && `Consultado ${fecha(f.fecha_consulta)}`].filter(Boolean).join(' · ')}</span>
            </span>
            <span className="fuente__accion" aria-hidden="true"><ArrowUpRight size={16} /></span>
          </>
        )
        return (
          <li key={f.id}>
            {f.url
              ? <a className="fuente" href={f.url} target="_blank" rel="noreferrer">{contenido}<span className="solo-lector"> (se abre en otra pestaña)</span></a>
              : <div className="fuente">{contenido}</div>}
          </li>
        )
      })}
    </ol>
  )
}

export function Dato({ k, children }) {
  return (
    <div className="dato">
      <dt className="nota">{k}</dt>
      <dd className="nota-d">{children}</dd>
    </div>
  )
}

export function ErrorCarga({ onRetry, titulo = 'No se ha podido cargar' }) {
  return (
    <div className="aviso-error" role="alert">
      <div className="aviso-error__texto">
        <p className="peq-d">{titulo}</p>
        <p className="peq">Comprueba la conexión y vuelve a intentarlo. No has perdido nada de lo que tenías puesto.</p>
      </div>
      <button type="button" className="boton boton--ancho" onClick={onRetry}>Reintentar</button>
    </div>
  )
}

export function Esqueleto({ bloques = ['Resumen', 'Datos', 'Enlaces'] }) {
  return (
    <div className="esqueleto" aria-busy="true" aria-live="polite">
      <span className="solo-lector">Cargando…</span>
      <div className="esqueleto__cab"><i style={{ width: '20%' }} /><i style={{ width: '80%' }} /><i style={{ width: '60%' }} /></div>
      {bloques.map((b) => (
        <div key={b}>
          <CabeceraGrupo compacta enfasis nivel={3}>{b}</CabeceraGrupo>
          {[70, 85, 55].map((w, i) => <div key={i} className="esqueleto__fila"><i style={{ width: `${w}%` }} /></div>)}
        </div>
      ))}
    </div>
  )
}

export function ListaSinResultados({ onLimpiar }) {
  return (
    <div className="sin-resultados" role="status">
      <div>
        <p className="h3">Ningún contenido con estos filtros</p>
        <p className="peq">Quita alguno o límpialos todos para ver más contenidos.</p>
      </div>
      <button type="button" className="boton" onClick={onLimpiar}>Limpiar filtros</button>
    </div>
  )
}

export function QuitarEtiqueta({ children, onQuitar, etiqueta, invertida }) {
  return (
    <button type="button" className={`etiqueta etiqueta--quitar ${invertida ? 'etiqueta--invertida' : 'etiqueta--solida'}`} onClick={onQuitar} aria-label={`Quitar ${etiqueta}`}>
      {children}<X size={12} aria-hidden="true" />
    </button>
  )
}

// tabler/layout-sidebar-right-collapse, exportado de Figma (no está en lucide)
// Iconos de Tabler que usa Figma en la barra y el panel (lucide no los tiene iguales). Trazo 1 = 0,67 px a 16
const Tabler = ({ size = 16, strokeWidth = 1, children, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{children}</svg>
)
export const IconoFiltro = (props) => (
  <Tabler {...props}><path d="M4 4h16v2.172a2 2 0 0 1-.586 1.414L15 12v7l-6 2v-8.5L4.52 7.572A2 2 0 0 1 4 6.227V4Z" /></Tabler>
)
export const IconoFicha = (props) => (
  <Tabler {...props}><path d="M14 3v4a1 1 0 0 0 1 1h4" /><path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2Z" /><path d="M9 9h1" /><path d="M9 13h6" /><path d="M9 17h6" /></Tabler>
)
export const IconoIndice = (props) => (
  <Tabler {...props}><path d="M9 6h11" /><path d="M12 12h8" /><path d="M15 18h5" /><path d="M5 6v.01" /><path d="M8 12v.01" /><path d="M11 18v.01" /></Tabler>
)
export const IconoCerrarPanel = (props) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z" /><path d="M15 4v16" /><path d="m9 10 2 2-2 2" />
  </svg>
)

// Medidor de tiempo de lectura (tres barras, como en las cards de Figma)
export function Medidor({ minutos }) {
  const n = minutos == null ? 0 : minutos < 3 ? 1 : minutos <= 10 ? 2 : 3
  return (
    <span className="medidor" aria-hidden="true">
      {[1, 2, 3].map((i) => <i key={i} className={i <= n ? 'lleno' : ''} />)}
    </span>
  )
}

// Etiqueta que sigue al ratón con el nombre del botón (aria-label o title). Solo con ratón: en táctil no hay hover.
export function EtiquetaRaton() {
  const [tip, setTip] = useState(null)
  useEffect(() => {
    let actual = null
    const nombre = (el) => el.getAttribute('aria-label') || el.dataset.tip || ''
    const mover = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      const el = e.target.closest?.('button, a, [role="tab"]')
      if (el !== actual) {
        actual = el
        // El title nativo saldría además de esta etiqueta: se guarda aparte
        if (el?.title) { el.dataset.tip = el.title; el.removeAttribute('title') }
      }
      const texto = el && !el.disabled ? nombre(el) : ''
      if (!texto) { setTip(null); return }
      const x = Math.min(e.clientX + 12, window.innerWidth - texto.length * 7 - 24)
      const y = e.clientY + 20 > window.innerHeight - 24 ? e.clientY - 28 : e.clientY + 20
      setTip({ texto, x, y })
    }
    const salir = () => { actual = null; setTip(null) }
    window.addEventListener('pointermove', mover, { passive: true })
    window.addEventListener('pointerdown', salir)
    document.documentElement.addEventListener('pointerleave', salir)
    return () => {
      window.removeEventListener('pointermove', mover)
      window.removeEventListener('pointerdown', salir)
      document.documentElement.removeEventListener('pointerleave', salir)
    }
  }, [])
  if (!tip) return null
  return <span className="tip" role="presentation" aria-hidden="true" style={{ left: tip.x, top: tip.y }}>{tip.texto}</span>
}
