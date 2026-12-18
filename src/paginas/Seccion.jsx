// Listados de las cuatro secciones. Comparten filtros y vista previa; cada una ordena a su manera.
// Sin filtros, cada sección abre con su bloque propio (como en Figma); con filtros, solo la lista.
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { SlidersHorizontal } from 'lucide-react'
import { rutaFicha, useDatos, usePagina, useUI } from '../estado.jsx'
import { CabeceraGrupo, Destacado, Encabezado, ListaSinResultados, Preguntas, SelectorPerspectiva } from '../componentes/base.jsx'
import { ColumnasHistorias, ListaCards, Portada, TerminoFila } from '../componentes/cards.jsx'
import { BarraFiltros } from '../componentes/Panel.jsx'
import { escribirFiltros, filtrar, leerFiltros, numFiltros } from '../lib/filtros.js'
import { dos, normal, plural } from '../lib/texto.js'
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
  const hayFiltros = n > 0

  return (
    <div data-tema={s.color} className="pagina-tema">
      <div className="listado__fijo">
        <BarraFiltros seccionId={s.id} />
        {s.id === 'glosario' && <IndiceAlfabetico lista={lista} />}
      </div>
      <Encabezado titulo={s.nombre} entradilla={s.extra?.entradilla} />
      <div className="acciones-listado solo-movil">
        <button type="button" className="boton boton--secundario" onClick={() => abrirPanel('filtros')}>
          <SlidersHorizontal size={14} aria-hidden="true" /> Filtros{n ? ` (${n})` : ''}
        </button>
      </div>
      <p className="solo-lector" role="status">{plural(lista.length, 'contenido', 'contenidos')}{hayFiltros ? ` de ${todos.length}` : ''}</p>
      {s.id === 'voces' && <Voces s={s} lista={lista} hayFiltros={hayFiltros} />}
      {s.id !== 'voces' && lista.length === 0 && <ListaSinResultados onLimpiar={limpiar} />}
      {lista.length > 0 && s.id === 'glosario' && <Glosario lista={lista} hayFiltros={hayFiltros} />}
      {lista.length > 0 && s.id === 'informacion' && <Informacion s={s} lista={lista} hayFiltros={hayFiltros} />}
      {s.id === 'recursos' && <Recursos lista={lista} todos={todos} hayFiltros={hayFiltros} />}
    </div>
  )
}

// Glosario -------------------------------------------------------------------------
const LETRAS = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('')
const letraDe = (t) => { const l = t.replace(/^[«"]/, '')[0].toUpperCase(); return l === 'Ñ' ? 'Ñ' : normal(l).toUpperCase() }
const porLetra = (lista) => {
  const grupos = {}
  for (const c of [...lista].sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'))) (grupos[letraDe(c.titulo)] ||= []).push(c)
  return grupos
}

// Navegación/Índice alfabético: fijo arriba; la letra a la vista va marcada
function IndiceAlfabetico({ lista }) {
  const grupos = porLetra(lista)
  const [actual, setActual] = useState(null)
  useEffect(() => {
    const mirar = () => {
      const tope = (document.querySelector('.listado__fijo')?.getBoundingClientRect().bottom || 0) + 24
      let l = null
      for (const el of document.querySelectorAll('[id^="letra-"], [id^="termino-"]')) if (el.getBoundingClientRect().top <= tope) l = el.id.split('-')[1]
      setActual(l || Object.keys(grupos).sort((a, b) => LETRAS.indexOf(a) - LETRAS.indexOf(b))[0] || null)
    }
    mirar()
    window.addEventListener('scroll', mirar, { passive: true })
    return () => window.removeEventListener('scroll', mirar)
  }, [lista]) // eslint-disable-line react-hooks/exhaustive-deps
  const ir = (l) => {
    const el = document.getElementById(`letra-${l}`) || document.getElementById(`termino-${l}`)
    el?.scrollIntoView({ block: 'start' }); el?.focus({ preventScroll: true })
  }
  return (
    <nav className="indice" aria-label="Índice alfabético">
      {LETRAS.map((l) => (
        <button key={l} type="button" className={`indice__letra nota-d${actual === l ? ' es-activa' : ''}`} aria-current={actual === l ? 'location' : undefined} disabled={!grupos[l]} onClick={() => ir(l)}
          aria-label={grupos[l] ? `Ir a la ${l}` : `${l}, sin términos`}>{l}</button>
      ))}
    </nav>
  )
}

function Glosario({ lista, hayFiltros }) {
  const store = useDatos()
  const grupos = porLetra(lista)
  const tres = [
    { etiqueta: 'Quién soy', id: 'identidad-de-genero', texto: 'La vivencia interna del propio género.' },
    { etiqueta: 'Cómo me muestro', id: 'expresion-de-genero', texto: 'La ropa, los gestos, la voz o el nombre.' },
    { etiqueta: 'Quién me atrae', id: 'orientacion-sexual', texto: 'Por quién se siente atracción.' },
  ].filter((x) => store.contenido[x.id])
  const ordenadas = Object.entries(grupos).sort(([a], [b]) => LETRAS.indexOf(a) - LETRAS.indexOf(b))
  return (
    <>
      {!hayFiltros && (
        <section aria-labelledby="t-tres">
          <CabeceraGrupo id="t-tres">Tres conceptos que no son lo mismo</CabeceraGrupo>
          <ul className="conceptos">
            {tres.map((x) => (
              <li key={x.id}>
                <Link to={rutaFicha(store.contenido[x.id])} className="concepto">
                  <span className="etq concepto__sec">{x.etiqueta}</span>
                  <span className="h3">{store.contenido[x.id].titulo}</span>
                  <span className="peq concepto__sec">{x.texto}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section aria-labelledby="t-terminos">
        <CabeceraGrupo id="t-terminos">Términos</CabeceraGrupo>
        {hayFiltros ? (
          <div className="filas">
            {ordenadas.map(([l, cs]) => cs.map((c, i) => (
              <div key={c.id} id={i === 0 ? `termino-${l}` : undefined} tabIndex={i === 0 ? -1 : undefined}><TerminoFila c={c} /></div>
            )))}
          </div>
        ) : ordenadas.map(([l, cs]) => (
          <section key={l} aria-labelledby={`letra-${l}`}>
            <div className="banda-letra">
              <h3 id={`letra-${l}`} tabIndex={-1} className="h3">{l}</h3>
              <span className="etq">{plural(cs.length, 'término', 'términos')}</span>
            </div>
            <div className="filas">{cs.map((c) => <TerminoFila key={c.id} c={c} />)}</div>
          </section>
        ))}
      </section>
    </>
  )
}

// Información ------------------------------------------------------------------------
function Informacion({ s, lista, hayFiltros }) {
  const store = useDatos()
  const grupos = s.extra?.grupos || []
  const guia = !hayFiltros && lista.find((c) => c.destacado && c.tema?.pasos?.length)
  if (hayFiltros) {
    return (
      <section aria-labelledby="t-temas">
        <CabeceraGrupo id="t-temas">Temas</CabeceraGrupo>
        <ListaCards items={lista} />
      </section>
    )
  }
  return (
    <>
      {guia && (
        <section aria-labelledby="t-empieza">
          <CabeceraGrupo id="t-empieza">Empieza por aquí</CabeceraGrupo>
          <div className="dos-mitades">
            <Destacado etiqueta="Guía paso a paso" titulo={guia.titulo} texto={guia.que_es} nivel={3}
              accion={<Link to={rutaFicha(guia)} className="boton">Leer el tema</Link>}
              nota={[guia.tiempo_lectura && `${guia.tiempo_lectura} min`, store.aspecto[guia.aspectos[0]]?.nombre].filter(Boolean).join(' · ')} />
            <ol className="pasos__lista">
              {guia.tema.pasos.map((p, i) => (
                <li key={i}>
                  <Link to={`${rutaFicha(guia)}#pasos`} className="paso">
                    <span className="paso__cab etq"><span>{dos(i + 1)}</span><span>{p.plazo}</span></span>
                    <span className="h3">{p.titulo}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      {grupos.map((g) => {
        const cs = lista.filter((c) => c.tema?.grupo === g)
        if (!cs.length) return null
        const gid = `g-${normal(g).replace(/\s+/g, '-')}`
        return (
          <section key={g} aria-labelledby={gid}>
            <CabeceraGrupo id={gid}>{g}</CabeceraGrupo>
            <ListaCards items={cs} />
          </section>
        )
      })}
      {s.extra?.preguntas?.length > 0 && (
        <section aria-labelledby="t-faq">
          <CabeceraGrupo id="t-faq">Preguntas frecuentes</CabeceraGrupo>
          <Preguntas items={s.extra.preguntas} abierta={0} />
        </section>
      )}
    </>
  )
}

// Personas y voces ----------------------------------------------------------------------
function Voces({ s, lista, hayFiltros }) {
  const [params, setParams] = useSearchParams()
  const filtros = leerFiltros(params, s.id)
  const perspectiva = filtros.perspectiva?.length === 1 ? filtros.perspectiva[0] : null
  const cambiar = (p) => setParams(escribirFiltros(params, { ...filtros, perspectiva: p ? [p] : [] }, s.id))
  const destacada = !hayFiltros && lista.find((c) => c.destacado)
  const resto = lista.filter((c) => c !== destacada)
  return (
    <>
      {destacada && (
        <section aria-labelledby="t-destacada">
          <CabeceraGrupo id="t-destacada">Historias</CabeceraGrupo>
          <div className="dos-mitades historia-destacada">
            <Portada />
            <Destacado etiqueta="Historia destacada" titulo={destacada.titulo} texto={destacada.que_es} nivel={3}
              accion={<Link to={rutaFicha(destacada)} className="boton">Leer la historia</Link>}
              nota={[destacada.formato?.nombre, destacada.tiempo_lectura && `${destacada.tiempo_lectura} min`].filter(Boolean).join(' · ')} />
          </div>
        </section>
      )}
      <SelectorPerspectiva valor={perspectiva} onCambio={cambiar} />
      <section aria-labelledby="t-historias">
        <CabeceraGrupo id="t-historias">Historias</CabeceraGrupo>
        {resto.length ? <ColumnasHistorias items={resto} /> : <ListaSinResultados onLimpiar={() => setParams(escribirFiltros(params, {}, s.id))} />}
      </section>
    </>
  )
}

// Recursos ------------------------------------------------------------------------------
const PLURAL_TIPO = { Guía: 'Guías', Protocolo: 'Protocolos', Asociación: 'Asociaciones', Servicio: 'Servicios', Podcast: 'Podcasts' }
const ORDEN_TIPO = ['Guía', 'Protocolo', 'Asociación', 'Servicio', 'Podcast']

function Recursos({ lista, todos, hayFiltros }) {
  const [params, setParams] = useSearchParams()
  const { setDialogo } = useUI()
  const tipos = [...new Set(todos.map((c) => c.recurso?.tipo_recurso).filter(Boolean))]
    .sort((a, b) => (ORDEN_TIPO.indexOf(a) + 1 || 99) - (ORDEN_TIPO.indexOf(b) + 1 || 99))
  const elegir = (t) => setParams(escribirFiltros(params, { ...leerFiltros(params, 'recursos'), tipo: t ? [t] : [] }, 'recursos'))
  return (
    <>
      {!hayFiltros && (
        <ul className="tipos-recurso" aria-label="Tipos de recurso">
          <li><button type="button" className="tipo-recurso es-activa" aria-pressed="true" onClick={() => elegir(null)}>
            <span className="peq tipo-recurso__sec">Todos</span><span className="h2">{todos.length}</span>
          </button></li>
          {tipos.map((t) => (
            <li key={t}><button type="button" className="tipo-recurso" aria-pressed="false" onClick={() => elegir(t)}>
              <span className="peq tipo-recurso__sec">{PLURAL_TIPO[t] || t}</span>
              <span className="h2">{todos.filter((c) => c.recurso?.tipo_recurso === t).length}</span>
            </button></li>
          ))}
        </ul>
      )}
      {lista.length > 0 && (
        <section aria-labelledby="t-recursos">
          <CabeceraGrupo id="t-recursos">{hayFiltros ? 'Recursos' : 'Recursos comprobados'}</CabeceraGrupo>
          <ListaCards items={lista} />
        </section>
      )}
      {!hayFiltros && (
        <section aria-labelledby="t-ayuda">
          <CabeceraGrupo id="t-ayuda">Si necesitas hablar con alguien</CabeceraGrupo>
          <div className="dos-mitades ayuda">
            <Destacado etiqueta="Teléfono gratuito" titulo="028 Arcoíris" nivel={3}
              texto="Atención e información confidencial para personas LGTBI y su entorno, por teléfono o chat."
              accion={<a href="tel:028" className="boton">Llamar al 028</a>} nota="Todos los días · 24 horas" />
            <Destacado etiqueta="Escríbenos" titulo="¿No encuentras lo que buscas?" nivel={3}
              texto="Cuéntanos qué necesitas o propón un recurso que falte en la lista."
              accion={<button type="button" className="boton" onClick={() => setDialogo('contacto')}>Abrir contacto</button>} nota="Sin registro" />
          </div>
        </section>
      )}
    </>
  )
}

