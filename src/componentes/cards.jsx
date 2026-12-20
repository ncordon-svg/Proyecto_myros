// Cards de contenido: cada tipo tiene la suya (Entidades › B · Contenido).
// abre="vista" abre la vista previa en el panel (listados); abre="ficha" lleva a la ficha (home, relacionados).
// transparente: en Inicio la card no lleva fondo propio, solo el texto y los bordes de su sección.
import { Link, useNavigate } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { rutaFicha, useDatos, useUI } from '../estado.jsx'
import { Etiqueta, Medidor } from './base.jsx'
import { mesAno } from '../lib/texto.js'

function Disparador({ c, abre, children, className = 'h3' }) {
  const { vista, alternarVista, setPanel } = useUI()
  const navigate = useNavigate()
  if (abre === 'ficha') return <Link to={rutaFicha(c)} className={`${className} card__accion`}>{children}</Link>
  return (
    <button type="button" className={`${className} card__accion`} aria-expanded={vista === c.id} aria-controls="panel-derecho"
      onClick={(e) => { if (e.detail < 2) alternarVista(c.id) }}
      onDoubleClick={() => { setPanel((x) => ({ ...x, abierto: false })); navigate(rutaFicha(c)) }}>
      {children}
    </button>
  )
}

const clases = (base, vista, c, transparente) => `card ${base}${vista === c.id ? ' es-activa' : ''}${transparente ? ' card--transparente' : ''}`
const tiempoTexto = (c) => [c.formato?.nombre, c.tiempo_lectura && `${c.tiempo_lectura} min`].filter(Boolean).join(' · ')
const Ir = () => <span className="card__ir" aria-hidden="true"><ArrowUpRight size={16} /></span>

export function TerminoFila({ c, abre = 'vista', definicion, transparente }) {
  const store = useDatos()
  const { vista } = useUI()
  return (
    <article className={clases('fila-termino', vista, c, transparente)} data-tema={c.seccion.color}>
      <div className="fila-termino__texto">
        <Disparador c={c} abre={abre} className="h3 fila-termino__titulo">{c.titulo}</Disparador>
        <p className="peq fila-termino__def">{definicion || c.resumen_card}</p>
      </div>
      <span className="fila-termino__cat"><Etiqueta>{store.aspecto[c.aspectos[0]]?.nombre}</Etiqueta></span>
    </article>
  )
}

export function TemaCard({ c, abre = 'vista', transparente }) {
  const store = useDatos()
  const { vista } = useUI()
  return (
    <article className={clases('card-tema', vista, c, transparente)} data-tema={c.seccion.color}>
      <div className="card__cuerpo">
        <Disparador c={c} abre={abre}>{c.titulo}</Disparador>
        <p className="peq card__sec">{c.resumen_card}</p>
      </div>
      <div className="card__pie">
        <span className="celda-pie celda-pie--primera"><Medidor minutos={c.tiempo_lectura} /><span className="etq">{c.tiempo_lectura} min</span></span>
        <span className="celda-pie celda-pie--llena nota">{c.aspectos.map((a) => store.aspecto[a]?.nombre).join(' · ')}</span>
        <Ir />
      </div>
    </article>
  )
}

export function HistoriaCard({ c, abre = 'vista', conPortada = false, transparente }) {
  const store = useDatos()
  const { vista } = useUI()
  const h = c.historia || {}
  return (
    <article className={clases('card-historia', vista, c, transparente)} data-tema={c.seccion.color}>
      <div className="card-historia__persona">
        <span className="inicial h3" aria-hidden="true">{h.persona?.[0]}</span>
        <span className="card-historia__nombre">
          <span className="peq-d">{h.persona}</span>
          <span className="nota card__sec">{h.contexto}</span>
        </span>
        <Ir />
      </div>
      {conPortada && h.portada && <Portada cita={h.cita?.texto} inicial={h.persona?.[0]} />}
      <div className="card__cuerpo">
        <Disparador c={c} abre={abre}>{c.titulo}</Disparador>
      </div>
      <div className="card__pie">
        <span className="celda-pie celda-pie--primera celda-pie--llena"><Medidor minutos={c.tiempo_lectura} /><span className="etq">{tiempoTexto(c)}</span></span>
        <span className="celda-pie celda-pie--perspectiva nota-d">{store.perspectiva[h.perspectiva_narradora_id]?.nombre}</span>
      </div>
    </article>
  )
}

export function RecursoCard({ c, abre = 'vista', transparente }) {
  const store = useDatos()
  const { vista } = useUI()
  const r = c.recurso || {}
  return (
    <article className={clases('card-recurso', vista, c, transparente)} data-tema={c.seccion.color}>
      <div className="card-recurso__cab">
        <div className="card__cuerpo">
          <Disparador c={c} abre={abre}>{c.titulo}</Disparador>
          <p className="peq card__sec">{c.resumen_card === c.que_es ? store.organizaciones[r.organizacion_id]?.nombre : c.resumen_card}</p>
        </div>
        <Ir />
      </div>
      <dl className="card__pie card-recurso__datos">
        <div className="celda-pie celda-pie--primera"><dt className="etq">Tipo</dt><dd className="peq-d">{r.tipo_recurso}</dd></div>
        <div className="celda-pie"><dt className="etq">Ámbito</dt><dd className="peq-d">{c.ambito?.id === 'espana' ? 'Estatal' : c.ambito?.nombre.replace('Comunidad de ', '')}</dd></div>
        <div className="celda-pie"><dt className="etq">Comprobado</dt><dd className="peq-d">{mesAno(r.fecha_ultima_comprobacion)}</dd></div>
      </dl>
    </article>
  )
}

// Contenido/Portada: mientras no haya fotografías, portada tipográfica sobre Superficie con la cita
// de la historia (o la inicial de quien la cuenta). Ya no hay cuadrícula ni el rótulo «Portada»,
// que parecían contenido sin terminar (F-07 de la auditoría del 20/12).
export const Portada = ({ alta, cita, inicial, className = '' }) => (
  <div className={`portada${alta ? ' portada--alta' : ''}${cita ? ' portada--cita' : ''} ${className}`} aria-hidden="true">
    {cita ? <span className="h2 portada__cita">{cita}</span> : <span className="portada__inicial">{inicial}</span>}
  </div>
)

export function CardDe({ c, abre, transparente }) {
  if (c.tipo === 'termino') return <TerminoFila c={c} abre={abre} transparente={transparente} />
  if (c.tipo === 'tema') return <TemaCard c={c} abre={abre} transparente={transparente} />
  if (c.tipo === 'historia') return <HistoriaCard c={c} abre={abre} transparente={transparente} />
  return <RecursoCard c={c} abre={abre} transparente={transparente} />
}

// Rejilla de cards (los términos van en filas a todo el ancho; las historias, en columnas)
export function ListaCards({ items, abre, cols = 2 }) {
  if (!items.length) return null
  if (items[0].tipo === 'termino') return <div className="filas">{items.map((c) => <TerminoFila key={c.id} c={c} abre={abre} />)}</div>
  if (items[0].tipo === 'historia') return <ColumnasHistorias items={items} abre={abre} />
  return <Rejilla items={items} cols={cols} pinta={(c) => <CardDe c={c} abre={abre} />} />
}

// Cards · Historias: filas de tres que ocupan todo el ancho
export function ColumnasHistorias({ items, abre, cols = 3 }) {
  return <Rejilla items={items} cols={cols} pinta={(c) => <HistoriaCard c={c} abre={abre} />} />
}

// Rejilla que se adapta al espacio: la última fila, si está incompleta, reparte el ancho entre
// los elementos que quedan (no deja huecos). Marca el final de cada fila (sin línea derecha)
// y la última fila (sin línea inferior cuando la rejilla cierra la página).
export function Rejilla({ items, cols = 2, pinta }) {
  const n = items.length
  const c = Math.max(1, Math.min(cols, n))
  const resto = n % c
  const inicioUltima = n - (resto || c)
  // Rejilla de c×resto pistas (o c si la fila está completa) para repartir sin decimales
  const pistas = resto ? c * resto : c
  return (
    <div className="rejilla-cards" style={{ '--cols': pistas }}>
      {items.map((it, i) => {
        const ultima = i >= inicioUltima
        const span = ultima && resto ? c : resto ? resto : 1
        const fin = ultima ? i === n - 1 : (i + 1) % c === 0
        return (
          <div key={it.id ?? i} className="rejilla-cards__celda" style={{ gridColumn: `span ${span}` }}
            data-fin={fin || undefined} data-ultima={ultima || undefined}>
            {pinta(it)}
          </div>
        )
      })}
    </div>
  )
}
