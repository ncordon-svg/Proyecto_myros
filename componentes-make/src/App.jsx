// Catálogo de componentes de MYROS: índice por grupos, ficha con controles y escenario interactivo.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Menu as MenuIcon, X } from 'lucide-react'
import { FICHAS, GRUPOS, nombreDe } from './fichas.jsx'
import { TEMAS, variables } from './datos.js'

const inicialDe = (f) => Object.fromEntries(f.props.map((p) => [p.k, p.def]))
const fichaDeHash = () => FICHAS.find((f) => f.id === decodeURIComponent(location.hash.slice(1))) || FICHAS[0]

export default function App() {
  const [ficha, setFicha] = useState(fichaDeHash)
  const [indice, setIndice] = useState(false)
  const [tema, setTema] = useState('verde')
  const [modo, setModo] = useState('claro')
  const titulo = useRef(null)

  // La ficha abierta vive en la URL (#06.1), así se puede compartir y el botón Atrás funciona
  useEffect(() => {
    const cambio = () => { setFicha(fichaDeHash()); setIndice(false) }
    window.addEventListener('hashchange', cambio)
    return () => window.removeEventListener('hashchange', cambio)
  }, [])
  useEffect(() => { document.title = `${ficha.id} · ${ficha.nombre} · MYROS` }, [ficha])

  // «/» lleva al primer campo de búsqueda del escenario; Escape cierra el índice en móvil
  useEffect(() => {
    const tecla = (e) => {
      const escribiendo = /input|textarea|select/i.test(document.activeElement?.tagName)
      if (e.key === '/' && !escribiendo) {
        const campo = document.querySelector('.escenario [data-atajo="buscar"]:not(:disabled)')
        if (campo) { e.preventDefault(); campo.focus() }
      }
      if (e.key === 'Escape' && indice) { setIndice(false); document.querySelector('.cat__menu')?.focus() }
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [indice])

  // En móvil, al abrir el índice el foco entra en la ficha actual
  useEffect(() => {
    if (indice) requestAnimationFrame(() => document.querySelector('.cat__indice .es-actual')?.focus())
  }, [indice])

  const ir = (f) => {
    if (`#${f.id}` !== location.hash) history.pushState(null, '', `#${f.id}`)
    setFicha(f); setIndice(false)
    requestAnimationFrame(() => { titulo.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0 }) })
  }

  return (
    <div className="cat" style={variables(tema, 'claro')}>
      <a className="saltar" href="#ficha">Saltar al componente</a>
      <header className="cat__barra">
        <button type="button" className="cat__menu" aria-label={indice ? 'Cerrar el índice' : 'Abrir el índice'} aria-expanded={indice} aria-controls="cat-indice" onClick={() => setIndice(!indice)}>
          {indice ? <X size={18} aria-hidden="true" /> : <MenuIcon size={18} aria-hidden="true" />}
        </button>
        <p className="cat__marca"><span className="peq-d">MYROS</span><span className="nota">Componentes</span></p>
        <div className="cat__ajustes">
          <fieldset className="cat__grupo">
            <legend className="nota">Sección</legend>
            <div className="cat__muestras">
              {TEMAS.map((t) => (
                <label key={t.id} className="muestra" title={t.nombre} style={variables(t.id, 'claro')}>
                  <input type="radio" name="tema" value={t.id} checked={tema === t.id} onChange={() => setTema(t.id)} />
                  <span className="muestra__color" aria-hidden="true" /><span className="solo-lector">{t.nombre}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="cat__grupo">
            <legend className="nota">Tema</legend>
            <div className="segmento">
              {['claro', 'oscuro'].map((m) => (
                <label key={m}><input type="radio" name="modo" value={m} checked={modo === m} onChange={() => setModo(m)} /><span className="nota-d">{m === 'claro' ? 'Claro' : 'Oscuro'}</span></label>
              ))}
            </div>
          </fieldset>
        </div>
      </header>

      <div className="cat__cuerpo">
        {indice && <div className="cat__velo" onClick={() => setIndice(false)} aria-hidden="true" />}
        <nav id="cat-indice" className={`cat__indice${indice ? ' es-abierto' : ''}`} aria-label="Componentes">
          {GRUPOS.map((g) => (
            <section key={g.id} aria-labelledby={`g-${g.id}`}>
              <h2 id={`g-${g.id}`} className="etq cat__grupo-tit">{g.id} · {g.nombre}</h2>
              <ul>
                {FICHAS.filter((f) => f.id.startsWith(g.id)).map((f) => (
                  <li key={f.id}>
                    <a href={`#${f.id}`} className={`cat__enlace${f.id === ficha.id ? ' es-actual' : ''}`} aria-current={f.id === ficha.id ? 'page' : undefined}
                      onClick={(e) => { e.preventDefault(); ir(f) }}>
                      <span className="nota cat__num">{f.id}</span><span className="peq">{f.nombre}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>

        <main id="ficha" className="cat__principal">
          <Ficha key={ficha.id} ficha={ficha} tema={tema} modo={modo} refTitulo={titulo} ir={ir} />
        </main>
      </div>
    </div>
  )
}

function Ficha({ ficha, tema, modo, refTitulo, ir }) {
  const [props, setProps] = useState(() => inicialDe(ficha))
  const grupo = GRUPOS.find((g) => ficha.id.startsWith(g.id))
  const oscuro = ficha.tema && modo === 'oscuro'
  const vars = variables(tema, oscuro ? 'oscuro' : 'claro')
  const fijar = (k, v) => setProps((p) => ({ ...p, [k]: v }))

  return (
    <article className="doc" aria-labelledby="doc-titulo">
      <header className="doc__cab">
        <h1 id="doc-titulo" className="nota-d" tabIndex={-1} ref={refTitulo}>{ficha.id} · {ficha.nombre}</h1>
        <span className="etq">{ficha.nivel}</span>
      </header>
      <p className="doc__uso peq">{ficha.uso}</p>

      <div className="doc__meta">
        <section className="doc__props" aria-labelledby="doc-props">
          <h2 id="doc-props" className="etq doc__rotulo">{ficha.props.length ? 'Propiedades' : 'Estados'}</h2>
          {ficha.props.length ? (
            <div className="controles">
              {ficha.props.map((p) => <Control key={p.k} def={p} valor={props[p.k]} onCambio={(v) => fijar(p.k, v)} />)}
              <button type="button" className="controles__reset nota-d" onClick={() => setProps(inicialDe(ficha))}>Restablecer</button>
            </div>
          ) : <p className="nota">Ejemplos de las piezas en este estado. El componente se edita en su ficha.</p>}
          {ficha.tema === undefined && modo === 'oscuro' && <p className="nota doc__aviso">Esta pieza no tiene variante oscura en Figma: se muestra en claro.</p>}
        </section>
        <section className="doc__rel" aria-labelledby="doc-rel">
          <h2 id="doc-rel" className="etq doc__rotulo">Relaciones</h2>
          {ficha.relaciones.length ? (
            <ul>{ficha.relaciones.map((r) => <li key={r} className="nota">→ <a href={`#${r}`} onClick={(e) => { e.preventDefault(); ir(FICHAS.find((f) => f.id === r)) }}>{r} · {nombreDe(r)}</a></li>)}</ul>
          ) : <p className="nota">→ Pieza independiente: se coloca directamente en la página.</p>}
        </section>
      </div>

      <section aria-labelledby="doc-comp">
        <h2 id="doc-comp" className="etq doc__rotulo doc__rotulo--banda">Componente · {grupo.nombre}</h2>
        <div className={`escenario${oscuro ? ' escenario--oscuro' : ''}`}>
          <div className="escenario__pieza" data-modo={oscuro ? 'oscuro' : 'claro'} style={{ ...vars, color: 'var(--fuerte)' }}>
            {ficha.superficie ? <div className="superficie" style={{ width: `min(100%, ${ficha.superficie}px)` }}>{ficha.render(props)}</div> : ficha.render(props)}
          </div>
        </div>
      </section>

      {(ficha.variantes || ficha.galeria) && (
        <section aria-labelledby="doc-var">
          <h2 id="doc-var" className="etq doc__rotulo doc__rotulo--banda">Todas las variantes</h2>
          <div className={`escenario escenario--galeria${oscuro ? ' escenario--oscuro' : ''}`} inert>
            <div className="escenario__pieza" data-modo={oscuro ? 'oscuro' : 'claro'} style={{ ...vars, color: 'var(--fuerte)' }}>
              {ficha.galeria ? <div className="demo-fila demo-fila--arriba">{ficha.galeria()}</div> : <Matriz ficha={ficha} base={inicialDe(ficha)} />}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}

function Matriz({ ficha, base }) {
  const v = ficha.variantes
  const filas = v.filas || [null]
  const etiqueta = (c) => Object.values(c).filter((x) => typeof x === 'string').join(' · ') || 'Default'
  return (
    <table className="matriz">
      <thead><tr><th scope="col"><span className="solo-lector">Variante</span></th>{v.columnas.map((c, i) => <th key={i} scope="col" className="etq">{etiqueta(c)}</th>)}</tr></thead>
      <tbody>
        {filas.map((f, i) => (
          <tr key={i}>
            <th scope="row" className="etq">{f === null ? '' : v.etiquetaFila ? v.etiquetaFila(f) : String(f)}</th>
            {v.columnas.map((c, j) => (
              <td key={j}><div style={v.ancho ? { width: v.ancho } : undefined}>{ficha.render({ ...base, ...c, ...(v.prop ? { [v.prop]: f } : {}) })}</div></td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Control({ def, valor, onCambio }) {
  const id = `ctl-${def.k}`
  const etiquetas = useMemo(() => ({ default: 'Default', hover: 'Hover', foco: 'Foco', cargando: 'Cargando', deshabilitado: 'Deshabilitado', actual: 'Actual', activa: 'Activa', 'sin-terminos': 'Sin términos', busqueda: 'Búsqueda', filtros: 'Filtros', info: 'Información', fuentes: 'Fuentes', voces: 'Personas y voces', glosario: 'Glosario Trans', informacion: 'Información', recursos: 'Recursos', inicio: 'Inicio', contacto: 'Contacto', aspecto: 'Aspecto', perspectiva: 'Perspectiva', formato: 'Formato', tiempo: 'Tiempo de lectura', momento: 'Momento vital', tipo: 'Tipo de recurso', ambito: 'Ámbito geográfico' }), [])
  if (def.tipo === 'bool') {
    return (
      <label className="control-doc control-doc--bool" htmlFor={id}>
        <input id={id} type="checkbox" role="switch" checked={!!valor} onChange={(e) => onCambio(e.target.checked)} />
        <span className="nota-d">{def.nombre}</span>
      </label>
    )
  }
  return (
    <div className="control-doc">
      <label htmlFor={id} className="nota-d">{def.nombre}{def.tipo === 'opciones' && <span className="control-doc__n"> · {def.ops.length}</span>}</label>
      {def.tipo === 'opciones' ? (
        <select id={id} className="nota" value={valor} onChange={(e) => onCambio(e.target.value)}>
          {def.ops.map((o) => <option key={o} value={o}>{etiquetas[o] || o}</option>)}
        </select>
      ) : (
        <input id={id} className="nota" type={def.tipo === 'numero' ? 'number' : 'text'} min={0} value={valor}
          onChange={(e) => onCambio(def.tipo === 'numero' ? Number(e.target.value) : e.target.value)} />
      )}
    </div>
  )
}
