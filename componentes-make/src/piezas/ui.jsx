// Componentes de MYROS (Figma · Patrones 85:11720). Cada uno acepta las propiedades de su ficha
// de Figma y un «estado» que fuerza el aspecto (hover, foco…) para poder verlo sin interactuar.
// Sin estado forzado, responden de verdad al ratón, al teclado y al toque.
import { useEffect, useId, useRef, useState } from 'react'
import {
  ArrowRight, ArrowUpRight, Bell, BookOpen, Check, ChevronDown, Clock, Info, ListTree, LoaderCircle, Menu as MenuIcon, Network,
  PanelLeftClose, PanelLeftOpen, PanelRight, Quote, Search, SlidersHorizontal, Tag, X,
} from 'lucide-react'
import {
  AVISOS, CONTENIDOS, ENTRADAS_MENU, FILTROS, FILTROS_SECCION, FUENTES, LETRAS, LETRAS_CON_TERMINOS, MAS_BUSCADO,
  PAGINAS, RECIENTES, SECCIONES, VISTA_PREVIA, variables,
} from '../datos.js'
import { distancia, dos, normal } from '../texto.js'

const ESTADO_CLASE = { hover: ' es-hover', foco: ' es-foco', pulsado: ' es-pulsado' }
const cls = (estado) => ESTADO_CLASE[estado] || ''
const seccion = (id) => SECCIONES.find((s) => s.id === id)
export const ICONOS = { Ninguno: null, Etiqueta: Tag, Buscar: Search, Libro: BookOpen, Información: Info, Flecha: ArrowRight, Reloj: Clock, Filtros: SlidersHorizontal }

// tabler/layout-sidebar-right-collapse (no está en lucide), igual que en la app
export const IconoCerrarPanel = (props) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z" /><path d="M15 4v16" /><path d="m9 10 2 2-2 2" />
  </svg>
)

// Envuelve una pieza con los colores de una sección (cuando no hereda los del escenario)
export const ConTema = ({ tema, modo = 'claro', children, className = '' }) => (
  <div className={className} data-modo={modo} style={{ ...variables(tema, modo), color: 'var(--fuerte)' }}>{children}</div>
)

// 01 · Contenido ------------------------------------------------------------------------------
export function Etiqueta({ texto = 'Etiqueta', mostrarIcono, icono = 'Etiqueta', mostrarCerrar, estilo = 'Contorno', seccionId = 'glosario', onCerrar }) {
  const Icono = ICONOS[icono]
  const clase = `etiqueta${estilo === 'Sólida' ? ' etiqueta--solida' : ''}${estilo === 'Invertida' ? ' etiqueta--invertida' : ''}${estilo === 'Sección' ? ' etiqueta--seccion' : ''}`
  const contenido = <>{mostrarIcono && Icono && <Icono size={12} aria-hidden="true" />}{texto}</>
  const tema = estilo === 'Sección' ? seccion(seccionId)?.tema : undefined
  if (mostrarCerrar) {
    return (
      <button type="button" className={`${clase} etiqueta--quitar`} aria-label={`Quitar ${texto}`} onClick={onCerrar} style={tema ? variables(tema) : undefined}>
        {contenido}<X size={12} aria-hidden="true" />
      </button>
    )
  }
  return <span className={clase} style={tema ? variables(tema) : undefined}>{contenido}</span>
}

export function Dato({ clave = 'Ámbito', valor = 'Estatal · España', children }) {
  return (
    <div className="dato">
      <dt className="nota">{clave}</dt>
      <dd className="nota-d">{children ?? valor}</dd>
    </div>
  )
}

// 02 · Navegación -------------------------------------------------------------------------------
export function Item({ etiqueta = 'Inicio', recuento = '01', mostrarRecuento = true, icono: Icono = ENTRADAS_MENU[0].icono, modo = 'Abierto', estado, actual, onClick, pie }) {
  const esActual = actual || estado === 'actual'
  const plegado = modo === 'Plegado'
  return (
    <button type="button" className={`item${plegado ? ' item--plegado' : ''}${esActual ? ' es-actual' : ''}${pie ? ' item--pie' : ''}${cls(estado)}`}
      aria-current={esActual ? 'page' : undefined} aria-label={plegado ? etiqueta : undefined} title={plegado ? etiqueta : undefined} onClick={onClick}>
      <Icono size={16} aria-hidden="true" />
      {!plegado && <span className="peq item__texto">{etiqueta}</span>}
      {!plegado && mostrarRecuento && recuento && <span className="nota item__n" aria-hidden="true">{recuento}</span>}
    </button>
  )
}

export function CabeceraMenu({ modo = 'Abierto', onAlternar, controla }) {
  const abierto = modo === 'Abierto'
  return (
    <div className={`menu-cab${abierto ? '' : ' menu-cab--plegada'}`}>
      {abierto && <span className="peq-d">MYROS</span>}
      <button type="button" className="boton-icono-32" aria-expanded={abierto} aria-controls={controla}
        aria-label={abierto ? 'Plegar el menú' : 'Desplegar el menú'} onClick={onAlternar}>
        {abierto ? <PanelLeftClose size={16} aria-hidden="true" /> : <PanelLeftOpen size={16} aria-hidden="true" />}
      </button>
    </div>
  )
}

export function MenuNavegacion({ seccion: activa = 'inicio', modo: modoInicial = 'Abierto', onElegir, onModo, alto = 480 }) {
  const [modo, setModo] = useState(modoInicial)
  useEffect(() => setModo(modoInicial), [modoInicial])
  const id = useId()
  const entrada = ENTRADAS_MENU.find((e) => e.id === activa) || ENTRADAS_MENU[0]
  const plegado = modo === 'Plegado'
  const alternar = () => { const m = plegado ? 'Abierto' : 'Plegado'; setModo(m); onModo?.(m) }
  return (
    <ConTema tema={entrada.tema} className="menu-wrap">
      <nav className={`menu-nav${plegado ? ' menu-nav--plegado' : ''}`} aria-label="Principal" style={{ height: alto }}>
        <CabeceraMenu modo={modo} onAlternar={alternar} controla={id} />
        <div id={id} className="menu-nav__cuerpo">
          <Item etiqueta="Inicio" mostrarRecuento={false} icono={ENTRADAS_MENU[0].icono} modo={modo} actual={activa === 'inicio'} onClick={() => onElegir?.('inicio')} />
          {!plegado && <p className="nota menu-nav__grupo">Secciones</p>}
          {plegado && <span className="menu-nav__hueco" aria-hidden="true" />}
          <ul>
            {SECCIONES.map((s, i) => (
              <li key={s.id}>
                <Item etiqueta={s.nombre} recuento={dos(i + 1)} icono={s.icono} modo={modo} actual={activa === s.id} onClick={() => onElegir?.(s.id)} />
              </li>
            ))}
          </ul>
          <Item etiqueta="Contacto" mostrarRecuento={false} icono={ENTRADAS_MENU[5].icono} modo={modo} actual={activa === 'contacto'} pie onClick={() => onElegir?.('contacto')} />
        </div>
      </nav>
    </ConTema>
  )
}

export function Ancla({ orden = '01', texto = 'Lo esencial', estado, actual, onClick }) {
  const esActual = actual || estado === 'actual'
  return (
    <button type="button" className={`ancla${esActual ? ' es-actual' : ''}${cls(estado)}`} aria-current={esActual ? 'location' : undefined} onClick={onClick}>
      <span className="nota ancla__n">{orden}</span><span className="peq">{texto}</span>
    </button>
  )
}

export function LetraIndice({ letra = 'A', estado, activa, sinTerminos, onClick }) {
  const esActiva = activa || estado === 'activa'
  const vacia = sinTerminos || estado === 'sin-terminos'
  return (
    <button type="button" className={`letra${esActiva ? ' es-activa' : ''}${cls(estado)}`} disabled={vacia}
      aria-pressed={esActiva} aria-label={vacia ? `${letra}, sin términos` : letra} onClick={onClick}>
      {letra}
    </button>
  )
}

export function IndiceAlfabetico({ letras = 'Con términos', activa: inicial = 'D', onElegir }) {
  const [activa, setActiva] = useState(inicial)
  const refs = useRef({})
  const disponibles = LETRAS.filter((l) => letras === 'Todas' || LETRAS_CON_TERMINOS.has(l))
  const mover = (e, l) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); refs.current[e.key === 'Home' ? disponibles[0] : disponibles.at(-1)]?.focus(); return }
    if (!d) return
    e.preventDefault()
    const i = disponibles.indexOf(l)
    refs.current[disponibles[(i + d + disponibles.length) % disponibles.length]]?.focus()
  }
  return (
    <nav aria-label="Índice alfabético" className="indice-alfa">
      {LETRAS.map((l) => {
        const hay = letras === 'Todas' || LETRAS_CON_TERMINOS.has(l)
        return (
          <span key={l} ref={(el) => { if (el) refs.current[l] = el.firstChild }} onKeyDown={(e) => mover(e, l)} className="indice-alfa__celda">
            <LetraIndice letra={l} activa={activa === l} sinTerminos={!hay} onClick={() => { setActiva(l); onElegir?.(l) }} />
          </span>
        )
      })}
    </nav>
  )
}

// 03 · Layout ------------------------------------------------------------------------------------
export function CabeceraGrupo({ titulo = 'Organización', recuento = '04', mostrarRecuento, mostrarIcono, icono = 'Etiqueta', tono = 'Fuerte', tamano = 'Página', nivel = 3, id, children, accion }) {
  const H = `h${nivel}`
  const Icono = ICONOS[icono]
  return (
    <div className={`cab-grupo${tono === 'Énfasis' ? ' cab-grupo--enfasis' : ''}${tamano === 'Panel' ? ' cab-grupo--compacta cab-grupo--panel' : ''}`}>
      {mostrarIcono && Icono && <Icono size={16} aria-hidden="true" />}
      <H id={id} className={tamano === 'Panel' ? 'h4' : 'h3'}>{children ?? titulo}</H>
      {mostrarRecuento && <span className="etq">{recuento}</span>}
      {accion}
    </div>
  )
}

export function EncabezadoPagina({ tipo = 'Sección', etiqueta = 'Tema', titulo = 'Glosario Trans', descripcion = 'Una ficha por término: definición breve, variantes y fuente.', meta = 'Texto largo · 8 min · Revisado 03/2026', mostrarMeta = true, mostrarEtiqueta = true }) {
  const ficha = tipo === 'Ficha'
  return (
    <header className={`encabezado encabezado--pieza${ficha ? ' encabezado--ficha' : ''}`}>
      <div className="encabezado__texto">
        {ficha && mostrarEtiqueta && <p className="etq">{etiqueta}</p>}
        <h1 className="h1">{titulo}</h1>
        {descripcion && <p className="cuerpo encabezado__entradilla">{descripcion}</p>}
      </div>
      {ficha && mostrarMeta && <p className="etq encabezado__meta">{meta}</p>}
    </header>
  )
}

const PESTANAS = { busqueda: ['Búsqueda', Search], filtros: ['Filtros', SlidersHorizontal], info: ['Información', Info], indice: ['En esta página', ListTree], relacionados: ['Relacionados', Network], fuentes: ['Fuentes', Quote] }
export const CONTEXTOS = {
  Inicio: ['busqueda'],
  Listado: ['busqueda', 'filtros'],
  'Listado con vista previa': ['busqueda', 'filtros', 'info', 'fuentes'],
  Ficha: ['busqueda', 'info', 'indice', 'relacionados', 'fuentes'],
  Aspecto: ['busqueda', 'info', 'indice', 'relacionados', 'fuentes'],
}

export function PestanasPanel({ contexto = 'Listado con vista previa', activa, onActiva, foco, idPanel }) {
  const lista = CONTEXTOS[contexto]
  // Controlado si recibe onActiva; si no, «activa» es solo la pestaña inicial
  const [propia, setPropia] = useState(activa ?? lista[0])
  const elegida = onActiva ? activa : propia
  const actual = lista.includes(elegida) ? elegida : lista[0]
  const elegir = (p) => { setPropia(p); onActiva?.(p) }
  const refs = useRef({})
  const mover = (e, i) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    let sig
    if (d) sig = lista[(i + d + lista.length) % lista.length]
    if (e.key === 'Home') sig = lista[0]
    if (e.key === 'End') sig = lista.at(-1)
    if (!sig) return
    e.preventDefault(); elegir(sig); refs.current[sig]?.focus()
  }
  return (
    <div role="tablist" aria-label="Panel lateral" className="pestanas">
      {lista.map((p, i) => {
        const [nombre, Icono] = PESTANAS[p]
        const sel = actual === p
        return (
          <button key={p} ref={(el) => (refs.current[p] = el)} type="button" role="tab" aria-selected={sel} aria-controls={idPanel}
            tabIndex={sel ? 0 : -1} title={nombre} aria-label={nombre} onKeyDown={(e) => mover(e, i)} onClick={() => elegir(p)}
            className={`pestana${sel ? ' es-activa' : ''}${foco && sel ? ' es-foco' : ''}`}>
            <Icono size={18} aria-hidden="true" />
          </button>
        )
      })}
    </div>
  )
}

export function ZonaPanel({ panel = 'Abierto', contexto = 'Ficha', activa, onActiva, onAbrir, onCerrar, idPanel }) {
  if (panel === 'Cerrado') {
    return (
      <div className="zona-panel zona-panel--cerrada">
        <button type="button" className="boton-icono boton-icono--claro" aria-label="Abrir el panel lateral" aria-expanded="false" onClick={onAbrir}><PanelRight size={20} aria-hidden="true" /></button>
      </div>
    )
  }
  return (
    <div className="zona-panel">
      <PestanasPanel contexto={contexto} activa={activa} onActiva={onActiva} idPanel={idPanel} />
      <button type="button" className="boton-icono boton-icono--claro" aria-label="Cerrar el panel" aria-expanded="true" onClick={onCerrar}><IconoCerrarPanel /></button>
    </div>
  )
}

export function BarraCentral({ mostrarAvisos = true, mostrarBusqueda = true, panel: panelInicial = 'Cerrado', migas = ['Inicio', 'Glosario Trans', 'Identidad de género'] }) {
  const [panel, setPanel] = useState(panelInicial)
  const [avisos, setAvisos] = useState(false)
  const [pestana, setPestana] = useState('info')
  useEffect(() => setPanel(panelInicial), [panelInicial])
  return (
    <div className="barra-pieza">
      <div className="barra">
        <div className="barra__central">
          <nav aria-label="Estás en" className="migas">
            <ol>{migas.map((m, i) => <li key={i} className="nota">{i < migas.length - 1 ? <a href="#" onClick={(e) => e.preventDefault()}>{m}</a> : <span aria-current="page">{m}</span>}</li>)}</ol>
          </nav>
          <div className="barra__acciones">
            {mostrarBusqueda && <button type="button" className="boton-icono boton-icono--claro" aria-label="Buscar" onClick={() => { setPanel('Abierto'); setPestana('busqueda') }}><Search size={20} aria-hidden="true" /></button>}
            {mostrarAvisos && <button type="button" className="boton-icono boton-icono--claro" aria-label="Avisos" aria-expanded={avisos} onClick={() => setAvisos(!avisos)}><Bell size={20} aria-hidden="true" /></button>}
            {panel === 'Cerrado' && <button type="button" className="boton-icono boton-icono--claro" aria-label="Abrir el panel lateral" onClick={() => setPanel('Abierto')}><PanelRight size={20} aria-hidden="true" /></button>}
          </div>
        </div>
        {panel === 'Abierto' && <ZonaPanel contexto="Ficha" activa={pestana} onActiva={setPestana} onCerrar={() => setPanel('Cerrado')} />}
      </div>
      {avisos && <div className="barra-pieza__avisos"><Avisos onCerrar={() => setAvisos(false)} /></div>}
    </div>
  )
}

// Paneles ---------------------------------------------------------------------------------------
export function Sugerencia({ texto = 'Disforia de género', consulta = '', meta = 'Glosario Trans', icono: Icono = BookOpen, estado, seleccionada, id, onElegir }) {
  const n = normal(texto).indexOf(normal(consulta))
  const partes = consulta && n >= 0 ? [texto.slice(0, n), texto.slice(n, n + consulta.length), texto.slice(n + consulta.length)] : [texto, '', '']
  const sel = seleccionada || estado === 'hover'
  return (
    <button type="button" id={id} role="option" aria-selected={sel} aria-label={`${texto}, ${meta}`} tabIndex={-1} className={`sugerencia${sel ? ' es-seleccionada' : ''}`} onMouseDown={(e) => e.preventDefault()} onClick={onElegir}>
      <Icono size={16} aria-hidden="true" />
      <span className="peq">{partes[0]}{partes[1] && <strong>{partes[1]}</strong>}{partes[2]}</span>
      <span className="nota-d">{meta}</span>
    </button>
  )
}

export function CampoBusqueda({ texto = '', estado, onCambio, onTecla, refInput, controla, activo, expandido }) {
  const [propio, setPropio] = useState(texto)
  useEffect(() => setPropio(texto), [texto])
  const valor = onCambio ? texto : propio
  const cambiar = (v) => (onCambio ? onCambio(v) : setPropio(v))
  const deshabilitado = estado === 'deshabilitado'
  const id = useId()
  return (
    <div className={`campo-busqueda campo-busqueda--pieza${cls(estado)}${deshabilitado ? ' es-deshabilitado' : ''}`} role="search">
      <Search size={16} aria-hidden="true" />
      <label htmlFor={id} className="solo-lector">Buscar en MYROS</label>
      <input id={id} ref={refInput} type="search" className="peq" placeholder="Busca un término, tema o recurso" value={valor} disabled={deshabilitado}
        onChange={(e) => cambiar(e.target.value)} onKeyDown={onTecla} autoComplete="off" data-atajo="buscar"
        role={controla ? 'combobox' : undefined} aria-controls={controla} aria-expanded={controla ? !!expandido : undefined} aria-activedescendant={activo} aria-autocomplete={controla ? 'list' : undefined} />
      {valor
        ? <button type="button" className="boton-icono-32" aria-label="Borrar la búsqueda" disabled={deshabilitado} onClick={() => cambiar('')}><X size={14} aria-hidden="true" /></button>
        : <kbd className="atajo" aria-hidden="true">/</kbd>}
    </div>
  )
}

// Busca en todo o solo en una sección. Sin coincidencias, propone la palabra más parecida (con sus tildes).
const encontrar = (q, ambito = 'todo') => {
  const nq = normal(q)
  if (!nq) return { resultados: [], quisiste: null, total: 0 }
  const todos = CONTENIDOS.filter((c) => normal(c.titulo).includes(nq))
  const resultados = ambito === 'todo' ? todos : todos.filter((c) => c.seccion === ambito)
  let quisiste = null
  if (!todos.length) {
    for (const c of CONTENIDOS) for (const original of c.titulo.split(/[\s:,«»]+/)) {
      const palabra = normal(original)
      const d = distancia(nq, palabra)
      if (palabra.length > 3 && d <= Math.max(2, Math.floor(nq.length / 3)) && (!quisiste || d < quisiste.d)) quisiste = { d, palabra: original.toLowerCase(), c }
    }
  }
  return { resultados, quisiste, total: todos.length }
}

// Lista de sugerencias · Estado (3): Recientes, Sugerencias, Sin resultados
export function ListaSugerencias({ estado = 'Sugerencias', consulta = 'disfo', ambito = 'todo', id, activa = -1, onElegir, onCorregir, onBorrarHistorial, onTodas }) {
  const { resultados, quisiste, total } = encontrar(consulta, ambito)
  if (estado === 'Recientes') {
    return (
      <div className="lista-sug" id={id} role="listbox" aria-label="Búsquedas recientes">
        <CabeceraGrupo tamano="Panel" tono="Énfasis">Búsquedas recientes</CabeceraGrupo>
        {RECIENTES.map((r, i) => <Sugerencia key={r.titulo} id={`${id}-${i}`} texto={r.titulo} meta={seccion(r.seccion).nombre} icono={Clock} seleccionada={activa === i} onElegir={() => onElegir?.(r.titulo)} />)}
        <button type="button" className="lista-sug__pie nota-d" onClick={onBorrarHistorial}>Borrar historial</button>
      </div>
    )
  }
  if (consulta && !resultados.length && total > 0) {
    return (
      <div className="lista-sug" id={id} role="listbox" aria-label="Sin resultados en la sección">
        <div className="mensaje">
          <p className="peq-d">Sin coincidencias en {seccion(ambito).nombre}</p>
          <p className="peq">Hay {total} {total === 1 ? 'resultado' : 'resultados'} para «{consulta}» en las otras secciones.</p>
          <Boton etiqueta="Ver en todas las secciones" onClick={onTodas ?? (() => {})} />
        </div>
      </div>
    )
  }
  if (estado === 'Sin resultados' || (consulta && !resultados.length)) {
    const q = estado === 'Sin resultados' && !consulta ? 'transicón' : consulta
    const sug = quisiste || encontrar(q).quisiste
    return (
      <div className="lista-sug" id={id} role="listbox" aria-label="Sin resultados">
        <div className="mensaje"><p className="peq-d">Sin coincidencias para «{q}»</p><p className="peq">Revisa la ortografía o prueba con un término más general.</p></div>
        {sug && <>
          <CabeceraGrupo tamano="Panel" tono="Énfasis">¿Quisiste decir…?</CabeceraGrupo>
          <Sugerencia id={`${id}-0`} texto={sug.palabra} meta={seccion(sug.c.seccion).nombre} seleccionada={activa === 0} onElegir={() => onCorregir?.(sug.palabra)} />
        </>}
        <button type="button" className="lista-sug__pie nota-d">Explorar el Glosario Trans <ArrowRight size={12} aria-hidden="true" /></button>
      </div>
    )
  }
  // Sugerencias agrupadas por sección
  const grupos = SECCIONES.map((s) => [s, resultados.filter((r) => r.seccion === s.id)]).filter(([, l]) => l.length)
  let i = -1
  return (
    <div className="lista-sug" id={id} role="listbox" aria-label="Sugerencias">
      {grupos.map(([s, l]) => (
        <div key={s.id} role="group" aria-label={s.nombre}>
          <CabeceraGrupo tamano="Panel" tono="Énfasis">{s.nombre}</CabeceraGrupo>
          {l.slice(0, 3).map((r) => { i++; const k = i; return <Sugerencia key={r.titulo} id={`${id}-${k}`} texto={r.titulo} consulta={consulta} meta={s.nombre} icono={s.id === 'glosario' ? BookOpen : Search} seleccionada={activa === k} onElegir={() => onElegir?.(r.titulo)} /> })}
        </div>
      ))}
      <button type="button" className="lista-sug__pie nota-d">Ver los {resultados.length} resultados de «{consulta}» <ArrowRight size={12} aria-hidden="true" /></button>
    </div>
  )
}
export const opcionesSugerencias = (estado, consulta, ambito) => {
  if (estado === 'Recientes') return RECIENTES.map((r) => r.titulo)
  const { resultados, quisiste, total } = encontrar(consulta, ambito)
  if (!resultados.length) return quisiste && !total ? [quisiste.palabra] : []
  return SECCIONES.flatMap((s) => resultados.filter((r) => r.seccion === s.id).slice(0, 3).map((r) => r.titulo))
}

// Panel · Búsqueda · Estado (3): Inicial, Escribiendo, Sin resultados
export function PanelBusqueda({ estado = 'Inicial' }) {
  const inicial = { Inicial: '', Escribiendo: 'disfo', 'Sin resultados': 'transicón' }[estado]
  const [q, setQ] = useState(inicial)
  const [ambito, setAmbito] = useState('todo')
  const [activa, setActiva] = useState(-1)
  const [recientes, setRecientes] = useState(true)
  useEffect(() => { setQ(inicial); setActiva(-1) }, [inicial])
  const id = useId()
  const consulta = q.trim()
  const modoLista = !consulta ? 'Recientes' : 'Sugerencias'
  const opciones = consulta || recientes ? opcionesSugerencias(modoLista, consulta, ambito) : []
  const tecla = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiva((a) => Math.min(a + 1, opciones.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActiva((a) => Math.max(a - 1, -1)) }
    if (e.key === 'Enter' && activa >= 0) { e.preventDefault(); setQ(opciones[activa]); setActiva(-1) }
    if (e.key === 'Escape') { setQ(''); setActiva(-1) }
  }
  return (
    <div className="busqueda">
      <CampoBusqueda texto={q} onCambio={(v) => { setQ(v); setActiva(-1) }} onTecla={tecla} controla={`${id}-lista`} expandido={opciones.length > 0} activo={activa >= 0 ? `${id}-lista-${activa}` : undefined} />
      <div className="ambitos" role="group" aria-label="Buscar en">
        {[{ id: 'todo', nombre: 'Todo' }, ...SECCIONES].map((s) => (
          <button key={s.id} type="button" className={`etiqueta etiqueta--boton${ambito === s.id ? ' etiqueta--solida' : ''}`} style={s.tema ? variables(s.tema) : undefined}
            aria-pressed={ambito === s.id} onClick={() => { setAmbito(s.id); setActiva(-1) }}>{s.nombre}</button>
        ))}
      </div>
      <p className="solo-lector" aria-live="polite">{consulta ? `${encontrar(consulta, ambito).resultados.length} resultados` : ''}</p>
      {(consulta || recientes) && <ListaSugerencias estado={modoLista} consulta={consulta} ambito={ambito} id={`${id}-lista`} activa={activa} onElegir={setQ} onCorregir={setQ} onTodas={() => setAmbito('todo')} onBorrarHistorial={() => setRecientes(false)} />}
      {!consulta && (
        <>
          <CabeceraGrupo tamano="Panel" tono="Énfasis">Lo más buscado</CabeceraGrupo>
          {MAS_BUSCADO.map((t) => { const c = CONTENIDOS.find((x) => x.titulo === t); return <Sugerencia key={t} texto={t} meta={seccion(c.seccion).nombre} icono={c.seccion === 'glosario' ? BookOpen : Search} onElegir={() => setQ(t)} /> })}
        </>
      )}
    </div>
  )
}

// 06 · Interacción ----------------------------------------------------------------------------
export function Boton({ etiqueta = 'Botón', mostrarIconoInicial, iconoInicial = 'Buscar', mostrarIconoFinal, iconoFinal = 'Flecha', jerarquia = 'Primario', estado, ancho, onClick, type = 'button' }) {
  const [cargandoPropio, setCargando] = useState(false)
  const cargando = estado === 'cargando' || cargandoPropio
  const deshabilitado = estado === 'deshabilitado'
  const Ini = ICONOS[iconoInicial], Fin = ICONOS[iconoFinal]
  const clase = { Primario: '', Secundario: ' boton--secundario', Terciario: ' boton--terciario' }[jerarquia]
  // Sin onClick propio, el botón simula una acción de 1,5 s para ver el estado Cargando
  const pulsar = onClick || (() => { setCargando(true); setTimeout(() => setCargando(false), 1500) })
  return (
    <button type={type} className={`boton${clase}${cls(estado)}${ancho ? ' boton--ancho' : ''}${cargando ? ' es-cargando' : ''}`}
      disabled={deshabilitado} aria-disabled={cargando || undefined} aria-busy={cargando || undefined} onClick={cargando ? undefined : pulsar}>
      {cargando ? <LoaderCircle size={14} className="gira-siempre" aria-hidden="true" /> : mostrarIconoInicial && Ini && <Ini size={14} aria-hidden="true" />}
      {etiqueta}
      {!cargando && mostrarIconoFinal && Fin && <Fin size={14} aria-hidden="true" />}
    </button>
  )
}

export function BotonIcono({ icono = 'Flecha', fondo = 'Transparente', trazo = 'Fuerte', estado, etiqueta = 'Acción', onClick }) {
  const Icono = ICONOS[icono] || ArrowRight
  return (
    <button type="button" className={`boton-icono-32 boton-icono-32--${fondo === 'Lleno' ? 'lleno' : 'vacio'} trazo--${normal(trazo)}${cls(estado)}`}
      aria-label={etiqueta} title={etiqueta} disabled={trazo === 'Deshabilitado' || estado === 'deshabilitado'} onClick={onClick}>
      <Icono size={16} aria-hidden="true" />
    </button>
  )
}

export function Casilla({ marcada = false, estado, etiqueta = 'Opción', onCambio, tipo = 'checkbox', name }) {
  const [propia, setPropia] = useState(marcada)
  useEffect(() => setPropia(marcada), [marcada])
  const valor = onCambio ? marcada : propia
  return (
    <label className={`control control--${tipo === 'radio' ? 'radio' : 'casilla'}${cls(estado)}`}>
      <input type={tipo} name={name} checked={valor} disabled={estado === 'deshabilitado'} onChange={(e) => (onCambio ? onCambio(e.target.checked) : setPropia(tipo === 'radio' ? true : e.target.checked))} />
      <span className="control__marca" aria-hidden="true">{tipo !== 'radio' && valor && <Check size={11} strokeWidth={3} />}</span>
      <span className="solo-lector">{etiqueta}</span>
    </label>
  )
}

export function OpcionFiltro({ opcion = 'Opción', recuento = 24, mostrarRecuento = true, control = 'Casilla', marcada = false, estado, onCambio, name }) {
  const [propia, setPropia] = useState(marcada)
  useEffect(() => setPropia(marcada), [marcada])
  const valor = onCambio ? marcada : propia
  const radio = control === 'Radio'
  const deshabilitado = estado === 'deshabilitado' || recuento === 0
  return (
    <label className={`opcion opcion--pieza${cls(estado)}${deshabilitado ? ' opcion--vacia' : ''}${valor ? ' es-marcada' : ''}`}>
      <input type={radio ? 'radio' : 'checkbox'} name={name} checked={valor} disabled={deshabilitado}
        onChange={(e) => (onCambio ? onCambio(e.target.checked) : setPropia(radio ? true : e.target.checked))} />
      <span className={`control__marca control__marca--${radio ? 'radio' : 'casilla'}`} aria-hidden="true">{!radio && valor && <Check size={11} strokeWidth={3} />}</span>
      <span className="peq">{opcion}</span>
      {mostrarRecuento && <span className="etq">{recuento}</span>}
    </label>
  )
}

export function FilaDesplegable({ campo = 'Aspecto', valor = 'Acompañar', mostrarValor = false, recuento = 1, mostrarRecuento = false, nivel = 'Filtro', abierta = false, estado, onClick, controla, opcional }) {
  return (
    <button type="button" className={`fila-des${nivel === 'Grupo' ? ' fila-des--grupo' : ''}${abierta ? ' es-abierta' : ''}${cls(estado)}`} aria-expanded={abierta} aria-controls={controla} onClick={onClick}>
      <span className="fila-des__textos">
        <span className="nota-d">{campo}{opcional && ' (opcional)'}{mostrarRecuento && recuento > 0 && <span className="etq fila-filtro__n">{recuento}</span>}</span>
        {mostrarValor && valor && <span className="peq-d">{valor}</span>}
      </span>
      <ChevronDown size={16} aria-hidden="true" className={abierta ? 'gira' : ''} />
    </button>
  )
}

// Desplegable · Filtro (7): fila + opciones. Controlado (desde el panel) o libre.
export function Desplegable({ filtro = 'aspecto', abierto: abiertoInicial = false, mostrarVerMas = true, estado, seleccion, onSeleccion, onAbrir, ...resto }) {
  const def = FILTROS[filtro]
  const [abiertoPropio, setAbierto] = useState(abiertoInicial)
  useEffect(() => setAbierto(abiertoInicial), [abiertoInicial])
  const abierto = resto.controlado ? resto.estaAbierto : abiertoPropio
  const [selPropia, setSel] = useState(filtro === 'aspecto' ? ['Acompañar'] : filtro === 'tiempo' ? ['Cualquiera'] : filtro === 'ambito' ? ['Estatal'] : [])
  const sel = seleccion ?? selPropia
  const setSeleccion = onSeleccion ?? setSel
  const [todas, setTodas] = useState(false)
  const id = useId()
  const limite = 6
  const visibles = mostrarVerMas && !todas ? def.opciones.slice(0, limite) : def.opciones
  const elegidas = def.unico ? sel.filter((s) => s !== 'Cualquiera') : sel
  const resumen = def.unico ? (sel[0] || 'Cualquiera') : elegidas.length > 2 ? `${elegidas.slice(0, 2).join(', ')} +${elegidas.length - 2}` : elegidas.join(', ')
  const alternar = (o, on) => setSeleccion(def.unico ? [o] : on ? [...sel, o] : sel.filter((x) => x !== o))
  return (
    <div className={`desplegable${abierto ? ' es-abierto' : ''}`}>
      <FilaDesplegable campo={def.nombre} opcional={def.opcional} valor={resumen} mostrarValor={!!resumen} recuento={elegidas.length} mostrarRecuento={!def.unico && elegidas.length > 0}
        abierta={abierto} estado={estado} controla={id} onClick={() => (resto.controlado ? onAbrir?.() : setAbierto(!abierto))} />
      <div className="desplegable__plegable" inert={!abierto}>
        <fieldset id={id} className="desplegable__opciones">
          <legend className="solo-lector">{def.nombre}</legend>
          {visibles.map(([o, n]) => (
            <OpcionFiltro key={o} opcion={o} recuento={n} control={def.unico ? 'Radio' : 'Casilla'} name={id} marcada={sel.includes(o)} onCambio={(on) => alternar(o, on)} />
          ))}
          {mostrarVerMas && def.opciones.length > limite && (
            <button type="button" className="desplegable__mas nota-d" aria-expanded={todas} onClick={() => setTodas(!todas)}>
              {todas ? 'Ver menos' : `Ver ${def.opciones.length - limite} más`}
            </button>
          )}
        </fieldset>
      </div>
    </div>
  )
}

export function FiltrosActivos({ seccion: donde = 'Listado', filtros, onQuitar, onLimpiar }) {
  const [propios, setPropios] = useState(['Ámbito: Estatal', 'Aspecto: Acompañar'])
  const lista = filtros ?? propios
  const quitar = onQuitar ?? ((f) => setPropios((l) => l.filter((x) => x !== f)))
  const limpiar = onLimpiar ?? (() => setPropios([]))
  if (!lista.length) return <p className="nota filtros-activos__vacio">Sin filtros: la barra desaparece. <button type="button" className="enlace nota-d" onClick={() => setPropios(['Ámbito: Estatal', 'Aspecto: Acompañar'])}>Volver a poner</button></p>
  return (
    <div className={`barra-filtros${donde === 'Panel' ? ' barra-filtros--panel' : ''}`} role="region" aria-label="Filtros aplicados">
      <span className="peq-d">Filtros <span className="etq">{lista.length}</span></span>
      <div className="etiquetas">{lista.map((f) => <Etiqueta key={f} texto={f} estilo="Sólida" mostrarCerrar onCerrar={() => quitar(f)} />)}</div>
      <button type="button" className="enlace nota-d" onClick={limpiar}>Limpiar todo</button>
    </div>
  )
}

// Panel · Filtros · Sección (4). Lo marcado se guarda como pendiente hasta pulsar Aplicar.
export function PanelFiltros({ seccion: seccionId = 'informacion', onAplicar, inicial }) {
  const grupos = FILTROS_SECCION[seccionId]
  const base = inicial ?? { ambito: ['Estatal'], aspecto: ['Acompañar'] }
  const [pend, setPend] = useState(base)
  const [abierto, setAbierto] = useState(null)
  const [aplicando, setAplicando] = useState(false)
  useEffect(() => { setPend(inicial ?? { ambito: ['Estatal'], aspecto: ['Acompañar'] }); setAbierto(null) }, [seccionId]) // eslint-disable-line react-hooks/exhaustive-deps
  const claves = grupos.flatMap(([, k]) => k)
  const activos = Object.entries(pend).filter(([k]) => claves.includes(k)).flatMap(([k, vs]) => vs.filter((v) => v !== 'Cualquiera').map((v) => [k, v]))
  const n = activos.length
  // Recuento de ejemplo: dentro de un filtro las opciones se suman (o); entre filtros se cruzan (y).
  // Con cuatro filtros distintos a la vez no queda ningún contenido, para poder ver el estado vacío.
  const porFiltro = Object.values(Object.groupBy(activos, ([k]) => k)).map((l) => l.reduce((t, [k, v]) => t + (FILTROS[k].opciones.find((o) => o[0] === v)?.[1] ?? 0), 0))
  const resultados = !porFiltro.length ? 118 : porFiltro.length >= 4 ? 0 : Math.max(1, Math.min(118, ...porFiltro) - (porFiltro.length - 1) * 4)
  const [hayAplicados, setHayAplicados] = useState(false)
  const estadoPie = resultados <= 0 && n > 0 ? 'Sin resultados' : n > 0 ? 'Con selección' : hayAplicados ? 'Solo aplicados' : 'Vacío'
  const aplicar = () => { setAplicando(true); setAbierto(null); setTimeout(() => { setAplicando(false); setHayAplicados(n > 0); onAplicar?.(activos.map(([k, v]) => `${FILTROS[k].nombre.split(' ')[0]}: ${v}`)) }, 700) }
  return (
    <div className="filtros">
      <div className="filtros__cuerpo">
        {grupos.map(([g, ks]) => (
          <section key={g} aria-label={g}>
            <CabeceraGrupo tamano="Panel" tono="Énfasis">{g}</CabeceraGrupo>
            {ks.map((k) => (
              <Desplegable key={k} filtro={k} controlado estaAbierto={abierto === k} onAbrir={() => setAbierto(abierto === k ? null : k)}
                seleccion={pend[k] ?? (FILTROS[k].unico ? ['Cualquiera'] : [])} onSeleccion={(v) => setPend((p) => ({ ...p, [k]: v }))} />
            ))}
          </section>
        ))}
      </div>
      <div className="filtros__pie" data-estado={estadoPie}>
        {resultados <= 0 && n > 0 && (
          <div className="filtros__aviso" role="status">
            <p className="peq-d">Ningún contenido con estos filtros</p>
            <p className="peq">Quita alguno o límpialos todos para ver más contenidos.</p>
          </div>
        )}
        {n > 0 && (
          <section className="filtros__activos" aria-label="Filtros activos">
            <CabeceraGrupo tamano="Panel" tono="Énfasis" mostrarRecuento recuento={dos(n)}>Filtros activos</CabeceraGrupo>
            <div className="etiquetas">
              {activos.map(([k, v]) => <Etiqueta key={k + v} texto={v} estilo="Invertida" mostrarCerrar onCerrar={() => setPend((p) => ({ ...p, [k]: FILTROS[k].unico ? ['Cualquiera'] : p[k].filter((x) => x !== v) }))} />)}
            </div>
          </section>
        )}
        <div className="filtros__acciones">
          <Boton etiqueta="Limpiar" jerarquia="Secundario" estado={n === 0 && !hayAplicados ? 'deshabilitado' : undefined} onClick={() => { setPend({}); setHayAplicados(false) }} />
          <Boton etiqueta={n > 0 ? `Aplicar (${n})` : 'Aplicar'} estado={aplicando ? 'cargando' : resultados <= 0 || (n === 0 && !hayAplicados) ? 'deshabilitado' : undefined} onClick={aplicar} />
        </div>
      </div>
    </div>
  )
}

// Panel · Índice (Patrones 03.14): apartados de la página; el actual, resaltado
export function PanelIndice({ pagina = 'Tema' }) {
  const p = PAGINAS[pagina]
  const [actual, setActual] = useState(0)
  useEffect(() => setActual(0), [pagina])
  return (
    <nav aria-label="En esta página">
      <CabeceraGrupo tamano="Panel" tono="Énfasis">En esta página</CabeceraGrupo>
      <ol>{p.anclas.map((a, i) => <li key={a}><Ancla orden={dos(i + 1)} texto={a} actual={actual === i} onClick={() => setActual(i)} /></li>)}</ol>
    </nav>
  )
}

// Panel · Relacionados (Patrones 03.15) · Estado: Con relacionados, Sin relacionados
export function PanelRelacionados({ estado = 'Con relacionados' }) {
  const lista = estado === 'Con relacionados' ? ['glosario', 'informacion', 'voces', 'recursos'].map((id) => CONTENIDOS.find((c) => c.seccion === id)).filter(Boolean) : []
  return (
    <section aria-label="Relacionados">
      <CabeceraGrupo tamano="Panel" tono="Énfasis">Relacionados</CabeceraGrupo>
      {lista.length ? (
        <ul className="relacionados-panel">
          {lista.map((c, i) => (
            <li key={c.titulo}><a href="#" className="relacionado-panel" onClick={(e) => e.preventDefault()}>
              <span className="nota">{dos(i + 1)}</span>
              <span className="relacionado-panel__textos"><span className="peq-d">{c.titulo}</span><span className="nota relacionado-panel__seccion" style={variables(seccion(c.seccion)?.tema)}><i className="cuadro" aria-hidden="true" />{seccion(c.seccion)?.nombre}</span></span>
              <ArrowRight size={16} aria-hidden="true" />
            </a></li>
          ))}
        </ul>
      ) : (
        <div className="mensaje">
          <p className="peq-d">Aún no hay contenidos relacionados</p>
          <p className="peq">Prueba con el aspecto completo o con la búsqueda.</p>
        </div>
      )}
    </section>
  )
}

// Panel · Información de la página · Página (5)
export function PanelInfo({ pagina = 'Tema', onContacto }) {
  const p = PAGINAS[pagina]
  const [actual, setActual] = useState(0)
  useEffect(() => setActual(0), [pagina])
  return (
    <div className="info-pagina">
      <section aria-label="Datos">
        <CabeceraGrupo tamano="Panel" tono="Énfasis">Datos</CabeceraGrupo>
        <dl className="datos">{p.datos.map(([k, v]) => <Dato key={k} clave={k} valor={v} />)}</dl>
      </section>
      <div className="aviso-info">
        <p className="peq-d">¿Ves algo que falta o está mal?</p>
        <p className="peq">Escríbenos desde Contacto. Revisamos cada aviso y citamos la fuente del cambio.</p>
        <Boton etiqueta="Abrir contacto" onClick={onContacto ?? (() => {})} />
      </div>
    </div>
  )
}

// Panel · Fuentes · Estado (2): Con fuentes, Sin fuentes
export function PanelFuentes({ estado = 'Con fuentes' }) {
  const hay = estado === 'Con fuentes'
  return (
    <section aria-label="Fuentes">
      <CabeceraGrupo tamano="Panel" tono="Énfasis" mostrarRecuento={hay} recuento={dos(FUENTES.length)}>Fuentes</CabeceraGrupo>
      {hay ? (
        <ol className="fuentes fuentes--compacta">
          {FUENTES.map((f, i) => (
            <li key={f.titulo} className="fuente">
              <span className="etq fuente__n">{dos(i + 1)}</span>
              <a className="fuente__texto" href="#" onClick={(e) => e.preventDefault()}>
                <span className="peq-d">{f.titulo}<ArrowUpRight size={14} aria-hidden="true" className="fuente__flecha" /></span>
                <span className="nota">{f.org} · Consultado {f.fecha}</span>
              </a>
            </li>
          ))}
        </ol>
      ) : (
        <div className="mensaje"><p className="peq-d">Este contenido aún no tiene fuentes</p><p className="peq">Si conoces alguna fiable, escríbenos desde Contacto.</p></div>
      )}
    </section>
  )
}

export function Esqueleto({ bloques = ['Resumen', 'Datos', 'Enlaces'] }) {
  return (
    <div className="esqueleto" aria-busy="true">
      <span className="solo-lector" role="status">Cargando…</span>
      <div className="esqueleto__cab"><i style={{ width: '20%' }} /><i style={{ width: '80%' }} /><i style={{ width: '60%' }} /></div>
      {bloques.map((b) => (
        <div key={b}>
          <CabeceraGrupo tamano="Panel" tono="Énfasis">{b}</CabeceraGrupo>
          {[70, 85, 55].map((w, i) => <div key={i} className="esqueleto__fila"><i style={{ width: `${w}%` }} /></div>)}
        </div>
      ))}
    </div>
  )
}

// Panel · Carga y error · Contenido (2). «Reintentar» vuelve a cargar y termina bien.
export function PanelCarga({ contenido = 'Cargando' }) {
  const [estado, setEstado] = useState(contenido)
  useEffect(() => setEstado(contenido), [contenido])
  useEffect(() => {
    if (estado !== 'Reintentando') return
    const t = setTimeout(() => setEstado('Listo'), 1200)
    return () => clearTimeout(t)
  }, [estado])
  if (estado === 'Error') {
    return (
      <div className="aviso-error" role="alert">
        <div className="aviso-error__texto"><p className="peq-d">No se ha podido cargar</p><p className="peq">Comprueba la conexión y vuelve a intentarlo. No has perdido nada de lo que tenías puesto.</p></div>
        <Boton etiqueta="Reintentar" ancho onClick={() => setEstado('Reintentando')} />
      </div>
    )
  }
  if (estado === 'Listo') return <VistaPrevia />
  return <Esqueleto />
}

export function VistaPrevia() {
  const v = VISTA_PREVIA
  return (
    <div className="vista-previa">
      <header className="vista-previa__cab"><p className="etq">{v.tipo}</p><h2 className="h3">{v.titulo}</h2><p className="peq">{v.entradilla}</p></header>
      <section aria-label="Resumen">
        <CabeceraGrupo tamano="Panel" tono="Énfasis">Resumen</CabeceraGrupo>
        <ol className="filas-panel">{v.resumen.map((t, i) => <li key={i} className="fila-panel"><span className="etq">{dos(i + 1)}</span><span className="peq">{t}</span></li>)}</ol>
      </section>
      <section aria-label="Datos">
        <CabeceraGrupo tamano="Panel" tono="Énfasis">Datos</CabeceraGrupo>
        <dl className="datos">
          {v.datos.map(([k, val]) => <Dato key={k} clave={k} valor={val} />)}
          <Dato clave="Aspectos"><span className="etiquetas">{v.aspectos.map((a) => <Etiqueta key={a} texto={a} />)}</span></Dato>
        </dl>
      </section>
      <section aria-label="Enlaces">
        <CabeceraGrupo tamano="Panel" tono="Énfasis">Enlaces</CabeceraGrupo>
        <ul className="filas-panel">{v.enlaces.map((e) => <li key={e}><a className="fila-panel fila-panel--enlace" href="#" onClick={(ev) => ev.preventDefault()}><span className="peq">{e}</span><ArrowRight size={16} aria-hidden="true" /></a></li>)}</ul>
      </section>
      <a href="#" onClick={(e) => e.preventDefault()} className="boton boton--ancho boton--alto">Abrir ficha completa <ArrowRight size={14} aria-hidden="true" /></a>
    </div>
  )
}

// Panel derecho · Contexto (4): Filtros, Vista previa, Información, Búsqueda
const CONTEXTO_PANEL = {
  Filtros: ['Listado', 'filtros'], 'Vista previa': ['Listado con vista previa', 'info'], Información: ['Ficha', 'info'], Búsqueda: ['Inicio', 'busqueda'],
}
export function PanelDerecho({ contexto = 'Vista previa', seccion: seccionId = 'informacion' }) {
  const [ctx, inicial] = CONTEXTO_PANEL[contexto]
  const [pestana, setPestana] = useState(inicial)
  const [abierto, setAbierto] = useState(true)
  useEffect(() => { setPestana(inicial); setAbierto(true) }, [contexto]) // eslint-disable-line react-hooks/exhaustive-deps
  const id = useId()
  return (
    <div className={`panel-pieza${abierto ? '' : ' es-cerrado'}`}>
      <div className="panel-pieza__barra">
        <ZonaPanel panel={abierto ? 'Abierto' : 'Cerrado'} contexto={ctx} activa={pestana} onActiva={setPestana} idPanel={id} onCerrar={() => setAbierto(false)} onAbrir={() => setAbierto(true)} />
      </div>
      {abierto && (
        <div id={id} role="tabpanel" aria-label={PESTANAS[pestana][0]} className="panel-pieza__contenido" key={pestana}>
          {pestana === 'busqueda' && <PanelBusqueda />}
          {pestana === 'filtros' && <PanelFiltros seccion={seccionId} />}
          {pestana === 'info' && (contexto === 'Vista previa' ? <VistaPrevia /> : <PanelInfo />)}
          {pestana === 'indice' && <PanelIndice />}
          {pestana === 'relacionados' && <PanelRelacionados />}
          {pestana === 'fuentes' && <PanelFuentes />}
        </div>
      )}
    </div>
  )
}

// Avisos (sin variantes): ventana que sale de la campana de la barra
export function Avisos({ onCerrar }) {
  const ref = useRef(null)
  useEffect(() => { ref.current?.focus() }, [])
  return (
    <section className="avisos avisos--pieza" role="dialog" aria-label="Avisos" tabIndex={-1} ref={ref} onKeyDown={(e) => e.key === 'Escape' && onCerrar?.()}>
      <CabeceraGrupo tamano="Panel" tono="Énfasis" mostrarRecuento recuento={dos(AVISOS.length)}
        accion={onCerrar && <button type="button" className="boton-icono-32" aria-label="Cerrar los avisos" onClick={onCerrar}><X size={14} aria-hidden="true" /></button>}>Avisos</CabeceraGrupo>
      <ul>
        {AVISOS.map((a) => {
          const s = seccion(a.seccion)
          return (
            <li key={a.titulo} className="novedad novedad--panel">
              <span className="etq">{a.fecha}</span>
              <div>
                <span className="nota-d novedad__seccion" style={variables(s.tema)}><i className="cuadro" aria-hidden="true" />{s.nombre}</span>
                <a href="#" onClick={(e) => e.preventDefault()} className="h3 novedad__titulo">{a.titulo}</a>
                <p className="peq">{a.nota}</p>
              </div>
            </li>
          )
        })}
      </ul>
      <a href="#" onClick={(e) => e.preventDefault()} className="boton boton--ancho">Ver las novedades</a>
    </section>
  )
}

// Contacto: Formulario y Enviado, más los estados de código Enviando y Error
const MIN = 10, MAX = 2000
export function Contacto({ estado: inicial = 'Formulario', fallar = false }) {
  const [texto, setTexto] = useState(inicial === 'Error' ? 'Falta la ley de Navarra en la ficha del DNI.' : '')
  const [estado, setEstado] = useState(inicial === 'Enviado' ? 'enviado' : inicial === 'Error' ? 'error' : 'escribir')
  const [aviso, setAviso] = useState('')
  const campo = useRef(null)
  useEffect(() => { setEstado(inicial === 'Enviado' ? 'enviado' : inicial === 'Error' ? 'error' : 'escribir'); setAviso('') }, [inicial])
  const enviar = (e) => {
    e.preventDefault()
    if (texto.trim().length < MIN) { setAviso(`Escribe al menos ${MIN} caracteres para que podamos entenderte.`); campo.current?.focus(); return }
    setAviso(''); setEstado('enviando')
    setTimeout(() => setEstado(fallar ? 'error' : 'enviado'), 1200)
  }
  return (
    <div className="contacto contacto--pieza" role="dialog" aria-label="Contacto">
      <CabeceraGrupo tono="Énfasis" tamano="Página">Contacto</CabeceraGrupo>
      {estado === 'enviado' ? (
        <div className="contacto__cuerpo" role="status">
          <p className="contacto__ok"><Check size={18} aria-hidden="true" /><span className="h3">Mensaje enviado</span></p>
          <p className="peq">Gracias. Lo leeremos y, si cambiamos algo, lo verás en la ficha con su fuente.</p>
          <Boton etiqueta="Escribir otro" jerarquia="Secundario" onClick={() => { setTexto(''); setEstado('escribir') }} />
        </div>
      ) : (
        <form className="contacto__cuerpo" onSubmit={enviar} noValidate>
          <p className="h3">¿Ves algo que falta o está mal?</p>
          <p className="peq">Escríbenos sin registrarte. Revisamos cada aviso y citamos la fuente del cambio.</p>
          <label htmlFor="contacto-texto" className="nota-d">Tu mensaje</label>
          <textarea id="contacto-texto" ref={campo} className="peq" rows={5} maxLength={MAX} value={texto} placeholder="Cuéntanos qué falta o qué está mal"
            onChange={(e) => { setTexto(e.target.value); if (aviso) setAviso('') }} aria-invalid={!!aviso} aria-describedby="contacto-ayuda contacto-aviso" disabled={estado === 'enviando'} />
          <p id="contacto-ayuda" className="nota contacto__ayuda"><span>Mínimo {MIN} caracteres.</span><span>{texto.length}/{MAX}</span></p>
          <p id="contacto-aviso" className="nota-d contacto__aviso" role="alert">{aviso}</p>
          {estado === 'error' && (
            <div className="aviso-error" role="alert"><p className="peq-d">No se ha podido enviar</p><p className="peq">Revisa la conexión y vuelve a intentarlo. Tu mensaje sigue aquí.</p></div>
          )}
          <Boton type="submit" ancho etiqueta={estado === 'error' ? 'Reintentar' : 'Enviar mensaje'} estado={estado === 'enviando' ? 'cargando' : undefined} onClick={() => {}} />
        </form>
      )}
    </div>
  )
}

// Botón de la barra en móvil para abrir el menú en cajón
export const BotonMenuMovil = ({ onClick, abierto }) => (
  <button type="button" className="boton-icono boton-icono--claro" aria-label="Abrir el menú" aria-expanded={abierto} onClick={onClick}><MenuIcon size={20} aria-hidden="true" /></button>
)

