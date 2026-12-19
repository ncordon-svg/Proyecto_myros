// Menú de navegación (izquierda) y barra central (arriba), como en Figma.
import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation, useSearchParams } from 'react-router'
import { Bell, BookOpen, Folder, House, Info, Mail, Menu as MenuIcon, PanelLeftClose, PanelLeftOpen, PanelRight, Search, Users, X } from 'lucide-react'
import { useDatos, useUI } from '../estado.jsx'
import { COMUNES } from '../lib/filtros.js'
import { diaMes, dos } from '../lib/texto.js'
import { PestanasPanel } from './Panel.jsx'
import { IconoCerrarPanel, IconoFiltro } from './base.jsx'

const ICONOS = { voces: Users, glosario: BookOpen, informacion: Info, recursos: Folder }

export function Menu() {
  const store = useDatos()
  const { menu, setMenu, setDialogo } = useUI()
  const [params] = useSearchParams()
  // Los filtros comunes viajan de una sección a otra (US-01.07)
  const comunes = new URLSearchParams()
  for (const k of COMUNES) if (params.get(k)) comunes.set(k, params.get(k))
  const sufijo = comunes.toString() ? `?${comunes}` : ''
  const item = ({ isActive }) => `menu__item${isActive ? ' es-actual' : ''}`

  return (
    <>
      {menu && <div className="velo velo--menu" onClick={() => setMenu(false)} aria-hidden="true" />}
      <nav className={`menu${menu ? ' menu--abierto' : ''}`} aria-label="Principal">
        <div className="menu__cab">
          {menu && <span className="peq-d menu__marca">MYROS</span>}
          <button type="button" className="boton-icono boton-icono--claro" aria-expanded={menu} aria-controls="menu-lista"
            aria-label={menu ? 'Plegar el menú' : 'Desplegar el menú'} onClick={() => setMenu(!menu)}>
            {menu ? <PanelLeftClose size={16} strokeWidth={1.5} aria-hidden="true" /> : <PanelLeftOpen size={16} strokeWidth={1.5} aria-hidden="true" />}
          </button>
        </div>
        <div id="menu-lista" className="menu__contenido">
          <NavLink to="/" end className={item} title={menu ? undefined : 'Inicio'}>
            <House size={16} strokeWidth={1.5} aria-hidden="true" /><span className="menu__texto">Inicio</span>
          </NavLink>
          <p className="nota menu__grupo" aria-hidden={!menu}>Secciones</p>
          <ul className="menu__lista">
            {store.secciones.map((s, i) => {
              const Icono = ICONOS[s.id]
              return (
                <li key={s.id}>
                  <NavLink to={`/${s.slug}${sufijo}`} className={item} title={menu ? undefined : s.nombre}>
                    <Icono size={16} strokeWidth={1.5} aria-hidden="true" /><span className="menu__texto">{s.nombre}</span>
                    <span className="etq menu__num" aria-hidden="true">{dos(i + 1)}</span>
                  </NavLink>
                </li>
              )
            })}
          </ul>
          <button type="button" className="menu__item menu__pie" onClick={() => setDialogo('contacto')} title={menu ? undefined : 'Contacto'}>
            <Mail size={16} strokeWidth={1.5} aria-hidden="true" /><span className="menu__texto">Contacto</span>
          </button>
        </div>
      </nav>
    </>
  )
}

function Migas() {
  const store = useDatos()
  const { pagina } = useUI()
  const s = pagina.seccionId && store.seccion[pagina.seccionId]
  const trozos = [{ texto: 'Inicio', a: '/' }]
  if (s) trozos.push({ texto: s.nombre, a: `/${s.slug}` })
  if (pagina.aspectoId) trozos.push({ texto: store.aspecto[pagina.aspectoId]?.nombre })
  if (pagina.titulo) trozos.push({ texto: pagina.titulo })
  return (
    <nav aria-label="Estás en" className="migas">
      <ol>
        {trozos.map((t, i) => (
          <li key={i} className="nota">
            {i < trozos.length - 1 ? <Link to={t.a || '/'}>{t.texto}</Link> : <span aria-current="page">{t.texto}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function Barra() {
  const { panel, abrirPanel, cerrarPanel, setMenu, menu, dialogo, setDialogo, pagina } = useUI()
  const pestanaPorDefecto = pagina.contexto === 'listado' ? 'filtros' : pagina.contexto === 'inicio' ? 'busqueda' : 'info'
  return (
    <div className="barra">
      <div className="barra__central">
        <button type="button" className="boton-icono boton-icono--claro solo-movil" aria-label="Abrir el menú" aria-expanded={menu} onClick={() => setMenu(true)}>
          <MenuIcon size={16} strokeWidth={1} aria-hidden="true" />
        </button>
        <Migas />
        <div className="barra__acciones">
          {/* Con el panel abierto estas acciones ya están en sus pestañas */}
          {!panel.abierto && pagina.contexto === 'listado' && (
            <button type="button" className="boton-icono boton-icono--claro" aria-label="Filtrar" onClick={() => abrirPanel('filtros')}>
              <IconoFiltro />
            </button>
          )}
          {!panel.abierto && (
            <button type="button" className="boton-icono boton-icono--claro" aria-label="Buscar" onClick={() => abrirPanel('busqueda')}>
              <Search size={16} strokeWidth={1} aria-hidden="true" />
            </button>
          )}
          <button type="button" className="boton-icono boton-icono--claro" aria-label="Avisos" aria-expanded={dialogo === 'avisos'} aria-controls="avisos"
            onClick={() => setDialogo(dialogo === 'avisos' ? null : 'avisos')}>
            <Bell size={16} strokeWidth={1} aria-hidden="true" />
          </button>
        </div>
        {!panel.abierto && (
          <div className="barra__zona-cerrada">
            <button type="button" className="boton-icono boton-icono--claro" aria-label="Abrir el panel lateral" onClick={() => abrirPanel(pestanaPorDefecto)}>
              <PanelRight size={16} strokeWidth={1} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      {/* Siempre montada para que su anchura acompañe a la del panel al abrir y cerrar */}
      <div className={`barra__zona${panel.abierto ? ' barra__zona--abierta' : ''}`} inert={!panel.abierto}>
        <div className="barra__zona-dentro">
          <PestanasPanel />
          <button type="button" className="boton-icono boton-icono--claro" aria-label="Cerrar el panel" onClick={cerrarPanel}>
            <IconoCerrarPanel />
          </button>
        </div>
      </div>
    </div>
  )
}

export function Avisos() {
  const store = useDatos()
  const { dialogo, setDialogo } = useUI()
  const ref = useRef(null)
  const location = useLocation()
  const abierto = dialogo === 'avisos'
  const novedades = [...store.contenidos].filter((c) => c.nota_novedad).sort((a, b) => b.fecha_publicacion.localeCompare(a.fecha_publicacion)).slice(0, 2)

  useEffect(() => { if (abierto) ref.current?.focus() }, [abierto])
  useEffect(() => { setDialogo((d) => (d === 'avisos' ? null : d)) }, [location.pathname, setDialogo])
  useEffect(() => {
    if (!abierto) return
    const tecla = (e) => e.key === 'Escape' && setDialogo(null)
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [abierto, setDialogo])
  if (!abierto) return null
  return (
    <>
      <div className="velo velo--transparente" onClick={() => setDialogo(null)} aria-hidden="true" />
      <section id="avisos" className="avisos" role="dialog" aria-labelledby="avisos-titulo" tabIndex={-1} ref={ref}>
        <div className="cab-grupo cab-grupo--compacta cab-grupo--enfasis">
          <h2 id="avisos-titulo" className="h4">Avisos</h2>
          <span className="etq">{dos(novedades.length)}</span>
          <button type="button" className="boton-icono boton-icono--claro" aria-label="Cerrar los avisos" onClick={() => setDialogo(null)}><X size={16} aria-hidden="true" /></button>
        </div>
        <ul>
          {novedades.map((c) => (
            <li key={c.id} className="novedad novedad--panel">
              <span className="etq">{diaMes(c.fecha_publicacion)}</span>
              <div className="novedad__cuerpo">
                <span className="nota-d novedad__seccion" data-tema={c.seccion.color}><i className="cuadro" aria-hidden="true" />{c.seccion.nombre}</span>
                <Link to={`/${c.seccion.slug}/${c.id}`} className="h3 novedad__titulo card__accion">{c.titulo}</Link>
                <p className="peq">{c.nota_novedad}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link to="/#novedades" className="boton boton--ancho" onClick={() => setDialogo(null)}>Ver las novedades</Link>
      </section>
    </>
  )
}
