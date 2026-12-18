// Listados de las cuatro secciones. Comparten filtros y vista previa; cada una ordena a su manera.
import { useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { SlidersHorizontal } from 'lucide-react'
import { rutaFicha, useDatos, usePagina, useUI } from '../estado.jsx'
import { CabeceraGrupo, Encabezado, ListaSinResultados, Preguntas } from '../componentes/base.jsx'
import { HistoriaCard, ListaCards, TerminoFila } from '../componentes/cards.jsx'
import { BarraFiltros } from '../componentes/Panel.jsx'
import { escribirFiltros, filtrar, leerFiltros, numFiltros } from '../lib/filtros.js'
import { normal, plural } from '../lib/texto.js'
import NoEncontrada from './NoEncontrada.jsx'

export default function Seccion() {
  const { seccion: slug } = useParams()
  const store = useDatos()
  const s = store.seccionPorSlug[slug]
  usePagina({ contexto: 'listado', seccionId: s?.id })
  const [params, setParams] = useSearchParams()
  const { abrirPanel } = useUI()
  const filtros = s ? leerFiltros(params, s.id) : {}
  const todos = useMemo(() => (s ? store.contenidos.filter((c) => c.seccion_id === s.id) : []), [s, store])
  const lista = filtrar(todos, filtros)
  if (!s) return <NoEncontrada />
  const n = numFiltros(filtros)
  const limpiar = () => setParams(escribirFiltros(params, {}, s.id))

  return (
    <div data-tema={s.color} className="pagina-tema">
      <Encabezado titulo={s.nombre} entradilla={s.extra?.entradilla}
        meta={n ? `${plural(lista.length, 'resultado', 'resultados')} de ${todos.length}` : plural(todos.length, 'contenido', 'contenidos')} />
      <div className="acciones-listado solo-movil">
        <button type="button" className="boton boton--secundario" onClick={() => abrirPanel('filtros')}>
          <SlidersHorizontal size={14} aria-hidden="true" /> Filtros{n ? ` (${n})` : ''}
        </button>
      </div>
      <BarraFiltros seccionId={s.id} />
      <p className="solo-lector" role="status">{plural(lista.length, 'contenido', 'contenidos')}</p>
      {lista.length === 0 ? <ListaSinResultados onLimpiar={limpiar} /> : (
        <>
          {s.id === 'glosario' && <Glosario s={s} lista={lista} hayFiltros={n > 0} />}
          {s.id === 'informacion' && <Informacion s={s} lista={lista} hayFiltros={n > 0} />}
          {s.id === 'voces' && <Voces lista={lista} hayFiltros={n > 0} />}
          {s.id === 'recursos' && <Recursos lista={lista} todos={todos} hayFiltros={n > 0} />}
        </>
      )}
    </div>
  )
}

// Glosario: comparación de tres conceptos, índice alfabético y términos por letra
const LETRAS = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('')
const letraDe = (t) => { const l = t.replace(/^[«"]/, '')[0].toUpperCase(); return l === 'Ñ' ? 'Ñ' : normal(l).toUpperCase() }

function Glosario({ s, lista, hayFiltros }) {
  const store = useDatos()
  const grupos = {}
  for (const c of [...lista].sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'))) (grupos[letraDe(c.titulo)] ||= []).push(c)
  const tres = [
    { etiqueta: 'Quién soy', id: 'identidad-de-genero', texto: 'La vivencia interna del propio género.' },
    { etiqueta: 'Cómo me muestro', id: 'expresion-de-genero', texto: 'La ropa, los gestos, la voz o el nombre.' },
    { etiqueta: 'Quién me atrae', id: 'orientacion-sexual', texto: 'Por quién se siente atracción.' },
  ].filter((x) => store.contenido[x.id])
  const ir = (l) => {
    const el = document.getElementById(`letra-${l}`)
    el?.scrollIntoView({ block: 'start' }); el?.focus({ preventScroll: true })
  }
  return (
    <>
      {!hayFiltros && (
        <section aria-labelledby="t-tres">
          <CabeceraGrupo id="t-tres">Tres conceptos que no son lo mismo</CabeceraGrupo>
          <ul className="rejilla" style={{ '--cols': 3 }}>
            {tres.map((x) => (
              <li key={x.id} className="celda">
                <Link to={rutaFicha(store.contenido[x.id])} className="concepto">
                  <span className="etq">{x.etiqueta}</span>
                  <span className="h3">{store.contenido[x.id].titulo}</span>
                  <span className="peq">{x.texto}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section aria-labelledby="t-terminos">
        <CabeceraGrupo id="t-terminos" extra={plural(lista.length, 'término', 'términos')}>Términos</CabeceraGrupo>
        <nav className="indice" aria-label="Índice alfabético">
          {LETRAS.map((l) => (
            <button key={l} type="button" className="indice__letra peq-d" disabled={!grupos[l]} onClick={() => ir(l)}
              aria-label={grupos[l] ? `Ir a la ${l}` : `${l}, sin términos`}>{l}</button>
          ))}
        </nav>
        {Object.entries(grupos).sort(([a], [b]) => LETRAS.indexOf(a) - LETRAS.indexOf(b)).map(([l, cs]) => (
          <section key={l} aria-labelledby={`letra-${l}`}>
            <CabeceraGrupo enfasis id={`letra-${l}`} nivel={3} extra={plural(cs.length, 'término', 'términos')}>{l}</CabeceraGrupo>
            <div className="filas">{cs.map((c) => <TerminoFila key={c.id} c={c} />)}</div>
          </section>
        ))}
      </section>
    </>
  )
}

function Informacion({ s, lista, hayFiltros }) {
  const grupos = s.extra?.grupos || []
  return (
    <>
      {grupos.map((g) => {
        const cs = lista.filter((c) => c.tema?.grupo === g)
        if (!cs.length) return null
        return (
          <section key={g} aria-labelledby={`g-${normal(g).replace(/\s+/g, '-')}`}>
            <CabeceraGrupo id={`g-${normal(g).replace(/\s+/g, '-')}`} extra={plural(cs.length, 'tema', 'temas')}>{g}</CabeceraGrupo>
            <ListaCards items={cs} />
          </section>
        )
      })}
      {!hayFiltros && s.extra?.preguntas?.length > 0 && (
        <section aria-labelledby="t-faq">
          <CabeceraGrupo id="t-faq">Preguntas frecuentes</CabeceraGrupo>
          <Preguntas items={s.extra.preguntas} abierta={null} />
        </section>
      )}
    </>
  )
}

function Voces({ lista, hayFiltros }) {
  const destacada = !hayFiltros && lista.find((c) => c.destacado)
  const resto = lista.filter((c) => c !== destacada)
  return (
    <>
      {destacada && (
        <section aria-labelledby="t-destacada">
          <CabeceraGrupo id="t-destacada">Historia destacada</CabeceraGrupo>
          <div className="destacada"><HistoriaCard c={destacada} /></div>
        </section>
      )}
      <section aria-labelledby="t-historias">
        <CabeceraGrupo id="t-historias" extra={plural(resto.length, 'historia', 'historias')}>{destacada ? 'Más historias' : 'Historias'}</CabeceraGrupo>
        <ListaCards items={resto} />
      </section>
    </>
  )
}

function Recursos({ lista, todos, hayFiltros }) {
  const [params, setParams] = useSearchParams()
  const tipos = [...new Set(todos.map((c) => c.recurso?.tipo_recurso).filter(Boolean))]
  const elegir = (t) => setParams(escribirFiltros(params, { ...leerFiltros(params, 'recursos'), tipo: [t] }, 'recursos'))
  return (
    <>
      {!hayFiltros && (
        <section aria-labelledby="t-tipos">
          <CabeceraGrupo id="t-tipos">Por tipo</CabeceraGrupo>
          <ul className="rejilla teselas-movil" style={{ '--cols': 4 }}>
            {tipos.map((t) => (
              <li key={t} className="celda">
                <button type="button" className="concepto concepto--boton" onClick={() => elegir(t)}>
                  <span className="h3">{t}</span>
                  <span className="etq">{plural(todos.filter((c) => c.recurso?.tipo_recurso === t).length, 'recurso', 'recursos')}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section aria-labelledby="t-recursos">
        <CabeceraGrupo id="t-recursos" extra={plural(lista.length, 'recurso', 'recursos')}>Recursos</CabeceraGrupo>
        <ListaCards items={lista} />
      </section>
    </>
  )
}
