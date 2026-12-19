// Panel derecho (Patrones 03.2): la navegación (pestañas) va en la barra y aquí solo el contenido.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { ArrowRight, ArrowUpRight, BookOpen, ChevronDown, Clock, ExternalLink, Network, Search, X } from 'lucide-react'
import { PESTANAS, rutaFicha, useDatos, useDetalle, useUI } from '../estado.jsx'
import { CabeceraGrupo, Dato, Esqueleto, ErrorCarga, Etiqueta, IconoCerrarPanel, IconoFicha, IconoFiltro, IconoIndice, ListaFuentes, QuitarEtiqueta, relacionesDe } from './base.jsx'
import { campo, escribirFiltros, filtrar, gruposDe, leerFiltros, nombreCampo, nombreValor, numFiltros, opciones } from '../lib/filtros.js'
import { distancia, dos, fecha, mesAno, normal, TIPO_NOMBRE } from '../lib/texto.js'

// Como en Navegación/Panel · Pestañas de Figma
const ICONO_PESTANA = { busqueda: Search, filtros: IconoFiltro, info: IconoFicha, indice: IconoIndice, relacionados: Network, fuentes: ExternalLink }

export function PestanasPanel() {
  const { pestanas, panel, setPestana } = useUI()
  const refs = useRef({})
  const mover = (e, i) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const sig = pestanas[(i + d + pestanas.length) % pestanas.length]
    setPestana(sig)
    refs.current[sig]?.focus()
  }
  return (
    <div role="tablist" aria-label="Panel lateral" className="pestanas">
      {pestanas.map((p, i) => {
        const Icono = ICONO_PESTANA[p]
        const activa = panel.pestana === p
        return (
          <button key={p} ref={(el) => (refs.current[p] = el)} type="button" role="tab" id={`pestana-${p}`} aria-selected={activa}
            aria-controls="panel-contenido" tabIndex={activa ? 0 : -1} title={PESTANAS[p]} aria-label={PESTANAS[p]}
            className={`pestana${activa ? ' es-activa' : ''}`} onClick={() => setPestana(p)} onKeyDown={(e) => mover(e, i)}>
            <Icono size={16} strokeWidth={1} aria-hidden="true" />
          </button>
        )
      })}
    </div>
  )
}

export function PanelDerecho() {
  const { panel, cerrarPanel, vista, pagina } = useUI()
  const store = useDatos()
  const ref = useRef(null)
  const previo = vista && store.contenido[vista]
  // El foco entra al abrir con el icono; Escape lo cierra
  useEffect(() => {
    if (!panel.abierto) return
    const tecla = (e) => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) cerrarPanel() }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [panel.abierto, cerrarPanel])

  return (
    <aside id="panel-derecho" className={`panel${panel.abierto ? ' panel--abierto' : ''}`} aria-label="Panel lateral" hidden={!panel.abierto} ref={ref}
      data-tema={previo ? previo.seccion.color : undefined}>
      <div className="panel__movil-cab">
        <PestanasPanel />
        <button type="button" className="boton-icono boton-icono--claro" aria-label="Cerrar el panel" onClick={cerrarPanel}><IconoCerrarPanel /></button>
      </div>
      <div id="panel-contenido" role="tabpanel" aria-labelledby={`pestana-${panel.pestana}`} className="panel__contenido" key={`${panel.pestana}-${vista}`}>
        {panel.abierto && panel.pestana === 'busqueda' && <Busqueda />}
        {panel.abierto && panel.pestana === 'filtros' && pagina.seccionId && <Filtros seccionId={pagina.seccionId} />}
        {panel.abierto && panel.pestana === 'info' && (previo ? <VistaPrevia c={previo} /> : <InfoPagina />)}
        {panel.abierto && panel.pestana === 'indice' && <IndicePagina />}
        {panel.abierto && panel.pestana === 'relacionados' && <PanelRelacionados />}
        {panel.abierto && panel.pestana === 'fuentes' && <PanelFuentes c={previo || (pagina.fichaId && store.contenido[pagina.fichaId])} />}
      </div>
    </aside>
  )
}

// Búsqueda ---------------------------------------------------------------------
const RECIENTES = 'myros:busquedas'
const leerRecientes = () => { try { return JSON.parse(localStorage.getItem(RECIENTES)) || [] } catch { return [] } }

function Busqueda() {
  const store = useDatos()
  const [q, setQ] = useState('')
  const [ambito, setAmbito] = useState('todo')
  const [recientes, setRecientes] = useState(leerRecientes)
  const input = useRef(null)
  useEffect(() => { input.current?.focus() }, [])

  const indice = useMemo(() => store.contenidos.map((c) => ({ c, texto: normal([c.titulo, c.que_es, ...(c.termino?.variantes || [])].join(' ')) })), [store])
  const nq = normal(q)
  const todos = nq ? indice.filter((x) => x.texto.includes(nq)).map((x) => x.c) : []
  const resultados = ambito === 'todo' ? todos : todos.filter((c) => c.seccion.id === ambito)
  const sugerencia = useMemo(() => {
    if (!nq || todos.length) return null
    let mejor = null
    for (const { c } of indice) for (const palabra of normal(c.titulo).split(/\s+/)) {
      const d = distancia(nq, palabra)
      if (d <= Math.max(2, Math.floor(nq.length / 3)) && (!mejor || d < mejor.d)) mejor = { d, palabra, c }
    }
    return mejor
  }, [nq, indice, todos.length])

  const guardar = (c) => {
    const nuevo = [{ texto: q || c.titulo, id: c.id }, ...recientes.filter((r) => r.id !== c.id)].slice(0, 5)
    setRecientes(nuevo); localStorage.setItem(RECIENTES, JSON.stringify(nuevo))
  }
  const masBuscado = ['identidad-de-genero', 'cambio-de-nombre-y-sexo-en-el-dni', 'pronombres', 'chrysallis'].map((id) => store.contenido[id]).filter(Boolean)
  const seccionAmbito = ambito !== 'todo' && store.seccion[ambito]

  // Teclado como en el Campo de búsqueda de Figma Make (06.7): flechas, Intro y Escape
  const navigate = useNavigate()
  const [activo, setActivo] = useState(-1)
  const opcionesLista = nq ? resultados
    : [...recientes.map((r) => store.contenido[r.id]).filter(Boolean), ...masBuscado]
  useEffect(() => { setActivo(-1) }, [nq, ambito])
  const idOpcion = (i) => `sugerencia-${i}`
  const teclas = (e) => {
    const n = opcionesLista.length
    if (e.key === 'ArrowDown' && n) { e.preventDefault(); setActivo((a) => (a + 1) % n) }
    else if (e.key === 'ArrowUp' && n) { e.preventDefault(); setActivo((a) => (a <= 0 ? n - 1 : a - 1)) }
    else if (e.key === 'Escape' && q) { e.preventDefault(); e.stopPropagation(); setQ('') }
  }
  const elegir = () => {
    const c = opcionesLista[activo] || (nq && resultados[0])
    if (!c) return
    guardar(c); navigate(rutaFicha(c))
  }
  let n = -1
  const sig = () => { n += 1; return { id: idOpcion(n), activa: activo === n } }

  return (
    <div className="busqueda">
      <form role="search" className="campo-busqueda" onSubmit={(e) => { e.preventDefault(); elegir() }}>
        <Search size={18} aria-hidden="true" />
        <label htmlFor="buscar" className="solo-lector">Buscar en MYROS</label>
        <input id="buscar" ref={input} type="search" className="peq" placeholder="Busca un término, tema o recurso" value={q}
          onChange={(e) => setQ(e.target.value)} onKeyDown={teclas} autoComplete="off"
          role="combobox" aria-expanded={opcionesLista.length > 0} aria-controls="sugerencias" aria-autocomplete="list"
          aria-activedescendant={activo >= 0 ? idOpcion(activo) : undefined} />
        {q && <button type="button" className="boton-icono" aria-label="Borrar la búsqueda" onClick={() => { setQ(''); input.current?.focus() }}><X size={16} aria-hidden="true" /></button>}
      </form>
      <div className="ambitos" role="group" aria-label="Buscar en">
        {[{ id: 'todo', nombre: 'Todo', color: undefined }, ...store.secciones].map((s) => (
          <button key={s.id} type="button" className={`etiqueta etiqueta--boton${ambito === s.id ? ' etiqueta--solida' : ''}`} data-tema={s.color}
            aria-pressed={ambito === s.id} onClick={() => setAmbito(s.id)}>{s.nombre}</button>
        ))}
      </div>

      <p className="solo-lector" aria-live="polite">{nq ? `${resultados.length} resultados` : ''}</p>
      <div id="sugerencias">
      {!nq && (
        <>
          {recientes.length > 0 && (
            <>
              <CabeceraGrupo compacta enfasis nivel={3}>Búsquedas recientes</CabeceraGrupo>
              <ul className="sugerencias">
                {recientes.map((r) => store.contenido[r.id] && (
                  <li key={r.id}><Sugerencia {...sig()} c={store.contenido[r.id]} texto={r.texto} icono={Clock} /></li>
                ))}
              </ul>
              <button type="button" className="enlace-fila nota-d" onClick={() => { setRecientes([]); localStorage.removeItem(RECIENTES) }}>Borrar historial</button>
            </>
          )}
          <CabeceraGrupo compacta enfasis nivel={3}>Lo más buscado</CabeceraGrupo>
          <ul className="sugerencias">
            {masBuscado.map((c) => <li key={c.id}><Sugerencia {...sig()} c={c} icono={c.tipo === 'termino' ? BookOpen : Search} onElegir={guardar} /></li>)}
          </ul>
        </>
      )}
      {nq && resultados.length > 0 && (
        <>
          <CabeceraGrupo compacta enfasis nivel={3} extra={dos(resultados.length)}>Resultados</CabeceraGrupo>
          <ul className="sugerencias">{resultados.map((c) => <li key={c.id}><Sugerencia {...sig()} c={c} onElegir={guardar} /></li>)}</ul>
        </>
      )}
      {nq && !resultados.length && (
        <div className="busqueda__vacia">
          {todos.length > 0 ? (
            <div className="mensaje">
              <p className="peq-d">Sin coincidencias en {seccionAmbito.nombre}</p>
              <p className="peq">Hay {todos.length} {todos.length === 1 ? 'resultado' : 'resultados'} para «{q}» en las otras secciones.</p>
              <button type="button" className="boton" onClick={() => setAmbito('todo')}>Ver en todas las secciones</button>
            </div>
          ) : (
            <>
              <div className="mensaje">
                <p className="peq-d">Sin coincidencias para «{q}»</p>
                <p className="peq">Revisa la ortografía o prueba con un término más general.</p>
              </div>
              {sugerencia && (
                <>
                  <CabeceraGrupo compacta enfasis nivel={3}>¿Quisiste decir…?</CabeceraGrupo>
                  <button type="button" className="sugerencia" onClick={() => setQ(sugerencia.palabra)}>
                    <span className="peq">{sugerencia.palabra}</span><span className="nota-d">{sugerencia.c.seccion.nombre}</span>
                  </button>
                </>
              )}
              <Link to="/glosario-trans" className="boton boton--ancho">Explorar el Glosario Trans</Link>
            </>
          )}
        </div>
      )}
      </div>
    </div>
  )
}

function Sugerencia({ c, texto, icono: Icono = Search, onElegir, id, activa }) {
  return (
    <Link to={rutaFicha(c)} id={id} className={`sugerencia${activa ? ' es-activa' : ''}`} onClick={() => onElegir?.(c)}
      ref={(el) => activa && el?.scrollIntoView({ block: 'nearest' })}>
      <Icono size={16} aria-hidden="true" /><span className="peq">{texto || c.titulo}</span><span className="nota-d" data-tema={c.seccion.color}>{c.seccion.nombre}</span>
    </Link>
  )
}

// Filtros ----------------------------------------------------------------------
function Filtros({ seccionId }) {
  const store = useDatos()
  const { cerrarPanel } = useUI()
  const [params, setParams] = useSearchParams()
  const aplicados = leerFiltros(params, seccionId)
  const [pendientes, setPendientes] = useState(aplicados)
  const [abierto, setAbierto] = useState(null)
  const clave = params.toString()
  useEffect(() => { setPendientes(leerFiltros(params, seccionId)) }, [clave, seccionId]) // eslint-disable-line react-hooks/exhaustive-deps
  const lista = store.contenidos.filter((c) => c.seccion.id === seccionId)
  const n = numFiltros(pendientes)
  const nAplicados = numFiltros(aplicados)
  // Estado del pie, como la variable panel/estado-pie de Figma: Vacío, Solo aplicados, Con selección o Sin resultados
  const sinResultados = n > 0 && filtrar(lista, pendientes, store).length === 0
  const estadoPie = sinResultados ? 'sin-resultados' : n > 0 ? 'con-seleccion' : nAplicados > 0 ? 'solo-aplicados' : 'vacio'

  const alternar = (k, v) => setPendientes((f) => {
    if (campo(seccionId, k)?.unico) return { ...f, [k]: v ? [v] : [] }
    const sel = f[k] || []
    return { ...f, [k]: sel.includes(v) ? sel.filter((x) => x !== v) : [...sel, v] }
  })
  const aplicar = (filtros = pendientes) => {
    const p = escribirFiltros(params, filtros, seccionId); p.delete('vista')
    setParams(p); setAbierto(null)
    if (window.matchMedia('(max-width: 1099px)').matches) cerrarPanel()
  }
  // Limpiar vacía lo elegido y lo aplicado (fix 7 de la máquina de estados)
  const limpiar = () => { setPendientes({}); aplicar({}) }

  return (
    <div className="filtros" data-pie={estadoPie}>
      <div className="filtros__cuerpo">
        {gruposDe(seccionId).map(([grupo, campos]) => (
          <section key={grupo} aria-labelledby={`grupo-${normal(grupo).replace(/\s+/g, '-')}`}>
            <CabeceraGrupo compacta enfasis nivel={3} id={`grupo-${normal(grupo).replace(/\s+/g, '-')}`}>{grupo}</CabeceraGrupo>
            {campos.map((def) => (
              <FilaFiltro key={def.clave} def={def} seccionId={seccionId} store={store} lista={lista} pendientes={pendientes} abierto={abierto === def.clave}
                onAbrir={() => setAbierto(abierto === def.clave ? null : def.clave)} onElegir={(v) => alternar(def.clave, v)} />
            ))}
          </section>
        ))}
      </div>
      <div className="filtros__pie">
        {sinResultados && (
          <div className="filtros__aviso" role="status">
            <p className="peq-d">Ningún contenido con estos filtros</p>
            <p className="peq">Quita alguno o límpialos todos para ver más contenidos.</p>
          </div>
        )}
        {n > 0 && (
          <section className="filtros__activos" aria-labelledby="filtros-activos">
            <CabeceraGrupo compacta enfasis nivel={3} id="filtros-activos" extra={dos(n)}>Filtros activos</CabeceraGrupo>
            <div className="etiquetas">
              {Object.entries(pendientes).flatMap(([k, vs]) => vs.map((v) => {
                const nombre = nombreValor(seccionId, k, v, store)
                return <QuitarEtiqueta key={k + v} invertida etiqueta={nombre} onQuitar={() => alternar(k, campo(seccionId, k)?.unico ? null : v)}>{nombre}</QuitarEtiqueta>
              }))}
            </div>
          </section>
        )}
        <div className="filtros__acciones">
          <button type="button" className="boton boton--secundario" disabled={n === 0 && nAplicados === 0} onClick={limpiar}>Limpiar</button>
          <button type="button" className="boton" disabled={sinResultados || (n === 0 && nAplicados === 0)} onClick={() => aplicar()}>
            {n > 0 ? `Aplicar (${n})` : 'Aplicar'}
          </button>
        </div>
      </div>
    </div>
  )
}

// Filtro/Desplegable de Figma: nombre (y nº elegidas) en Nota destacada, valor debajo, opciones con su recuento
function FilaFiltro({ def, seccionId, store, lista, pendientes, abierto, onAbrir, onElegir }) {
  const clave = def.clave
  const sel = pendientes[clave] || []
  const ops = opciones(def, lista, pendientes, store)
  const nombres = sel.map((v) => nombreValor(seccionId, clave, v, store))
  const resumen = def.unico ? (nombres[0] || 'Cualquiera') : nombres.length > 2 ? `${nombres.slice(0, 2).join(', ')} +${nombres.length - 2}` : nombres.join(', ')
  const id = `filtro-${clave}`
  return (
    <div className={`fila-filtro${abierto ? ' fila-filtro--abierta' : ''}`}>
      <button type="button" className="fila-filtro__boton" aria-expanded={abierto} aria-controls={id} onClick={onAbrir}>
        <span className="fila-filtro__textos">
          <span className="fila-filtro__nombre"><span className="nota-d">{def.nombre}</span>{sel.length > 0 && !def.unico && <span className="etq fila-filtro__n">{sel.length}</span>}</span>
          {resumen && <span className="peq-d">{resumen}</span>}
        </span>
        <ChevronDown size={16} strokeWidth={1} aria-hidden="true" className={abierto ? 'gira' : ''} />
      </button>
      <div className="fila-filtro__plegable" inert={!abierto}>
        <fieldset id={id} className="fila-filtro__opciones">
          <legend className="solo-lector">{def.nombre}</legend>
          {def.unico && (
            <label className="opcion"><input type="radio" name={id} checked={!sel.length} onChange={() => onElegir(null)} /><span className="peq">Cualquiera</span></label>
          )}
          {ops.map((o) => (
            <label key={o.id} className={`opcion${o.n === 0 && !sel.includes(o.id) ? ' opcion--vacia' : ''}`}>
              <input type={def.unico ? 'radio' : 'checkbox'} name={id} checked={sel.includes(o.id)} onChange={() => onElegir(o.id)} />
              <span className="peq">{o.nombre}</span><span className="etq">{o.n}</span>
            </label>
          ))}
        </fieldset>
      </div>
    </div>
  )
}

// Barra «Filtros activos» encima del listado: solo aparece si hay filtros aplicados.
export function BarraFiltros({ seccionId }) {
  const store = useDatos()
  const [params, setParams] = useSearchParams()
  const f = leerFiltros(params, seccionId)
  const n = numFiltros(f)
  if (!n) return null
  const quitar = (k, v) => setParams(escribirFiltros(params, { ...f, [k]: f[k].filter((x) => x !== v) }, seccionId))
  return (
    <div className="barra-filtros" role="region" aria-label="Filtros aplicados">
      <span className="nota-d barra-filtros__titulo">Filtros <span className="etq">{n}</span></span>
      <div className="etiquetas">
        {Object.entries(f).flatMap(([k, vs]) => vs.map((v) => {
          const t = `${nombreCampo(seccionId, k)}: ${nombreValor(seccionId, k, v, store)}`
          return <QuitarEtiqueta key={k + v} etiqueta={t} onQuitar={() => quitar(k, v)}>{t}</QuitarEtiqueta>
        }))}
      </div>
      <button type="button" className="barra-filtros__limpiar nota-d" onClick={() => setParams(escribirFiltros(params, {}, seccionId))}>Limpiar todo</button>
    </div>
  )
}

// Vista previa (Entidad/Panel · Resumen y datos) ----------------------------------
function VistaPrevia({ c }) {
  const store = useDatos()
  const { datos, cargando, error, reintentar } = useDetalle(c)
  const enlaces = relacionesDe(store, c.id).filter((r) => r.tipo !== 'Enlazado desde').slice(0, 3)
  const titulo = useRef(null)
  useEffect(() => { if (datos) titulo.current?.focus({ preventScroll: true }) }, [datos])
  if (error) return <ErrorCarga onRetry={reintentar} />
  if (cargando || !datos) return <Esqueleto />
  return (
    <div className="vista-previa">
      <header className="vista-previa__cab">
        <p className="etq">{TIPO_NOMBRE[c.tipo]}</p>
        <h2 className="h3" tabIndex={-1} ref={titulo}>{c.titulo}</h2>
        <p className="peq">{c.que_es}</p>
      </header>
      {datos.puntos.length > 0 && (
        <section aria-labelledby="vp-resumen">
          <CabeceraGrupo compacta enfasis nivel={3} id="vp-resumen">Resumen</CabeceraGrupo>
          <ol className="filas-panel">
            {datos.puntos.map((p, i) => <li key={i} className="fila-panel"><span className="etq">{dos(i + 1)}</span><span className="peq">{p.texto}</span></li>)}
          </ol>
        </section>
      )}
      <section aria-labelledby="vp-datos">
        <CabeceraGrupo compacta enfasis nivel={3} id="vp-datos">Datos</CabeceraGrupo>
        <dl className="datos"><DatosDe c={c} datos={datos} store={store} /></dl>
      </section>
      {(enlaces.length > 0 || c.recurso?.url_origen) && (
        <section aria-labelledby="vp-enlaces">
          <CabeceraGrupo compacta enfasis nivel={3} id="vp-enlaces">Enlaces</CabeceraGrupo>
          <ul className="filas-panel">
            {c.recurso?.url_origen && (
              <li><a className="fila-panel fila-panel--enlace" href={c.recurso.url_origen} target="_blank" rel="noreferrer">
                <span className="peq">Web de origen · {store.organizaciones[c.recurso.organizacion_id]?.nombre}</span><ArrowUpRight size={16} aria-hidden="true" />
                <span className="solo-lector"> (se abre en otra pestaña)</span>
              </a></li>
            )}
            {enlaces.map(({ c: d }) => (
              <li key={d.id}><Link className="fila-panel fila-panel--enlace" to={rutaFicha(d)}><span className="peq">{d.titulo}</span><ArrowRight size={16} aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </section>
      )}
      <Link to={rutaFicha(c)} className="boton boton--ancho boton--alto">Abrir ficha completa <ArrowRight size={14} aria-hidden="true" /></Link>
    </div>
  )
}

function DatosDe({ c, datos, store }) {
  const aspectos = (
    <Dato k="Aspectos"><span className="etiquetas">{c.aspectos.map((a) => <Etiqueta key={a}>{store.aspecto[a]?.nombre}</Etiqueta>)}</span></Dato>
  )
  const perspectivas = c.perspectivas.length ? c.perspectivas.map((p) => store.perspectiva[p]?.nombre).join(' · ') : 'Todas'
  const ambito = c.ambito ? (c.ambito.id === 'espana' ? 'Estatal · España' : c.ambito.nombre) : '—'
  if (c.tipo === 'termino') return <>
    <Dato k="Variantes">{datos.variantes?.length ? datos.variantes.join(', ') : '—'}</Dato>
    <Dato k="Formato">{c.formato?.nombre}</Dato><Dato k="Revisado">{mesAno(c.fecha_revision)}</Dato>{aspectos}
  </>
  if (c.tipo === 'historia') return <>
    <Dato k="Situación">{datos.contexto}</Dato><Dato k="Formato">{c.formato?.nombre}</Dato>
    <Dato k="Tiempo">{c.tiempo_lectura} min</Dato><Dato k="Perspectiva">{store.perspectiva[datos.perspectiva_narradora_id]?.nombre}</Dato>
    <Dato k="Publicación">{datos.anonimizada ? 'Seudónimo' : 'Con nombre'}{datos.consentimiento ? ', con consentimiento' : ''}</Dato>{aspectos}
  </>
  if (c.tipo === 'recurso') return <>
    <Dato k="Tipo">{datos.tipo_recurso}</Dato><Dato k="Organización">{store.organizaciones[datos.organizacion_id]?.nombre}</Dato>
    <Dato k="Ámbito">{ambito}</Dato><Dato k="Formato">{datos.modalidad || c.formato?.nombre}</Dato>
    <Dato k="Para">{datos.publico || '—'}</Dato><Dato k="Comprobado">{mesAno(datos.fecha_ultima_comprobacion)}</Dato>{aspectos}
  </>
  return <>
    <Dato k="Ámbito">{ambito}</Dato><Dato k="Formato">{c.formato?.nombre}</Dato><Dato k="Tiempo de lectura">{c.tiempo_lectura} min</Dato>
    <Dato k="Perspectivas">{perspectivas}</Dato><Dato k="Revisado">{mesAno(c.fecha_revision)}</Dato>{aspectos}
  </>
}

// Información de la página (fichas y aspectos) ------------------------------------
function InfoPagina() {
  const store = useDatos()
  const { pagina, setDialogo } = useUI()
  const c = pagina.fichaId && store.contenido[pagina.fichaId]
  const le = pagina.aspectoId && store.loEsencial[pagina.aspectoId]
  return (
    <div className="info-pagina">
      <section aria-labelledby="info-datos">
        <CabeceraGrupo compacta enfasis nivel={3} id="info-datos">Datos</CabeceraGrupo>
        <dl className="datos">
          {c && <><Dato k="Actualizado">{fecha(c.fecha_revision)}</Dato><Dato k="Revisado por">Colectivo MYROS</Dato>
            <Dato k="Ámbito">{c.ambito ? (c.ambito.id === 'espana' ? 'Estatal' : c.ambito.nombre) : '—'}</Dato></>}
          {le && <><Dato k="Revisado">{mesAno(le.fecha_revision)}</Dato><Dato k="Revisado por">{le.revisado_por}</Dato>
            <Dato k="Fuentes">{le.fuentes.length}</Dato></>}
        </dl>
      </section>
      <div className="aviso-info">
        <p className="peq-d">¿Ves algo que falta o está mal?</p>
        <p className="peq">Escríbenos desde Contacto. Revisamos cada aviso y citamos la fuente del cambio.</p>
        <button type="button" className="boton" onClick={() => setDialogo('contacto')}>Abrir contacto</button>
      </div>
    </div>
  )
}

// Índice de la página (Patrones 03.14): apartados numerados; el que se está leyendo, resaltado
function IndicePagina() {
  const { pagina } = useUI()
  const anclas = pagina.anclas || []
  const [actual, setActual] = useState(anclas[0]?.id)
  useEffect(() => {
    const els = anclas.map((a) => document.getElementById(a.id)).filter(Boolean)
    if (!els.length) return
    const obs = new IntersectionObserver((es) => {
      const vis = es.filter((e) => e.isIntersecting).sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top)
      if (vis[0]) setActual(vis[0].target.id)
    }, { rootMargin: '-60px 0px -60% 0px' })
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [anclas])
  const ir = (id) => {
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
    el?.setAttribute('tabindex', '-1'); el?.focus({ preventScroll: true }); setActual(id)
  }
  return (
    <nav aria-labelledby="en-esta-pagina">
      <CabeceraGrupo compacta enfasis nivel={3} id="en-esta-pagina">En esta página</CabeceraGrupo>
      <ol className="filas-panel">
        {anclas.map((a, i) => (
          <li key={a.id}><button type="button" className={`fila-panel fila-panel--enlace${actual === a.id ? ' es-actual' : ''}`}
            aria-current={actual === a.id ? 'location' : undefined} onClick={() => ir(a.id)}>
            <span className="etq">{dos(i + 1)}</span><span className="peq">{a.titulo}</span>
          </button></li>
        ))}
      </ol>
    </nav>
  )
}

// Relacionados de la página (Patrones 03.15)
function PanelRelacionados() {
  const store = useDatos()
  const { pagina } = useUI()
  const id = pagina.fichaId
  const lista = id ? relacionesDe(store, id).map((r) => r.c) : store.contenidos.filter((c) => c.aspectos.includes(pagina.aspectoId))
  const vistos = [...new Map(lista.map((c) => [c.id, c])).values()].slice(0, 4)
  return (
    <section aria-labelledby="panel-relacionados">
      <CabeceraGrupo compacta enfasis nivel={3} id="panel-relacionados">Relacionados</CabeceraGrupo>
      {vistos.length ? (
        <ul className="filas-panel">
          {vistos.map((c, i) => (
            <li key={c.id}><Link className="fila-panel fila-panel--enlace fila-relacionado" to={rutaFicha(c)}>
              <span className="etq">{dos(i + 1)}</span>
              <span className="fila-relacionado__textos"><span className="peq-d">{c.titulo}</span><span className="nota fila-relacionado__seccion" data-tema={c.seccion.color}><i className="cuadro" aria-hidden="true" />{c.seccion.nombre} · {TIPO_NOMBRE[c.tipo]}</span></span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link></li>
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

function PanelFuentes({ c }) {
  const store = useDatos()
  const { pagina } = useUI()
  const { datos, cargando, error, reintentar } = useDetalle(c || null)
  const ids = c ? datos?.fuenteIds : store.loEsencial[pagina.aspectoId]?.fuentes
  if (c && error) return <ErrorCarga onRetry={reintentar} />
  if (c && (cargando || !datos)) return <Esqueleto bloques={['Fuentes']} />
  return (
    <section aria-labelledby="panel-fuentes">
      <CabeceraGrupo compacta enfasis nivel={3} id="panel-fuentes" extra={ids?.length ? dos(ids.length) : undefined}>Fuentes</CabeceraGrupo>
      {ids?.length ? <ListaFuentes ids={ids} compacta /> : (
        <div className="mensaje">
          <p className="peq-d">Este contenido aún no tiene fuentes</p>
          <p className="peq">Si conoces alguna fiable, escríbenos desde Contacto.</p>
        </div>
      )}
    </section>
  )
}

