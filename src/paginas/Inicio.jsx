import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { rutaFicha, useDatos, usePagina } from '../estado.jsx'
import { CabeceraGrupo, Destacado, Encabezado, SelectorPerspectiva } from '../componentes/base.jsx'
import { HistoriaCard, Portada, RecursoCard, TemaCard, TerminoFila } from '../componentes/cards.jsx'
import { diaMes, dos, TIPO_NOMBRE } from '../lib/texto.js'

export default function Inicio() {
  const store = useDatos()
  usePagina({ contexto: 'inicio' })
  const [perspectiva, setPerspectiva] = useState(null)
  const porFecha = [...store.contenidos].sort((a, b) => b.fecha_publicacion.localeCompare(a.fecha_publicacion))
  const destacada = porFecha.find((c) => c.destacado && c.tipo === 'historia') || porFecha[0]
  const novedades = porFecha.filter((c) => c.nota_novedad && c.id !== destacada.id).slice(0, 4)

  // Recomendado: uno de cada tipo; con perspectiva elegida, el que mejor le encaja
  const elegir = (tipo) => {
    const delTipo = store.contenidos.filter((c) => c.tipo === tipo)
    if (perspectiva) {
      return delTipo.find((c) => c.perspectivas.includes(perspectiva) && c.recomendado)
        || delTipo.find((c) => c.perspectivas.includes(perspectiva))
        || delTipo.find((c) => c.recomendado) || delTipo[0]
    }
    return delTipo.find((c) => c.recomendado) || delTipo[0]
  }
  const [tema, historia, recurso, termino] = ['tema', 'historia', 'recurso', 'termino'].map(elegir)
  const publicados = store.aspectos.filter((a) => a.estado === 'publicado')
  const enPreparacion = store.aspectos.filter((a) => a.estado !== 'publicado')
  const numero = (a) => dos(store.aspectos.indexOf(a) + 1)

  return (
    <>
      <Encabezado inicio titulo="Un solo lugar para informarte sobre las realidades trans, ordenado y fácil de entender."
        entradilla="Empieza por una sección, por lo último que hemos publicado o por un aspecto concreto. Sin registro." />

      <section aria-labelledby="t-secciones">
        <CabeceraGrupo id="t-secciones">Secciones</CabeceraGrupo>
        <ul className="secciones">
          {store.secciones.map((s) => {
            const n = store.contenidos.filter((c) => c.seccion_id === s.id).length
            return (
              <li key={s.id} data-tema={s.color}>
                <Link to={`/${s.slug}`} className="tesela">
                  <span className="peq tesela__sec">{s.nombre}</span>
                  <span className="h2">{n}<span className="solo-lector"> {n === 1 ? 'contenido' : 'contenidos'}</span></span>
                  <span className="peq tesela__sec">{s.descripcion_breve}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="novedades" id="seccion-novedades">
        <CabeceraGrupo id="novedades">Novedades</CabeceraGrupo>
        <div className="novedades">
          {/* Novedad destacada (Figma: Entidad/Novedad · Destacada). Imagen=Con si la historia tiene portada; si no, Imagen=Sin */}
          <article className="novedades__destacada" data-tema={destacada.seccion.color}>
            {destacada.historia?.portada && <Portada cita={destacada.historia?.cita?.texto} inicial={destacada.titulo.replace(/^«/, '')[0]} />}
            <div className="novedades__destacada-cuerpo">
              <BloqueFecha iso={destacada.fecha_publicacion} />
              <Destacado
                etiqueta={<>{TIPO_NOMBRE[destacada.tipo]} nueva<span className="solo-lector"> · {destacada.seccion.nombre}</span></>}
                titulo={destacada.titulo} texto={destacada.que_es} nivel={3}
                accion={<Link to={rutaFicha(destacada)} className="boton">Leer la {TIPO_NOMBRE[destacada.tipo].toLowerCase()}</Link>}
                nota={`${destacada.tiempo_lectura} min · ${store.perspectiva[destacada.perspectivas[0]]?.nombre || ''}`} />
            </div>
          </article>
          <ul className="novedades__lista">
            {novedades.map((c) => (
              <li key={c.id} className="novedad" data-tema={c.seccion.color}>
                <BloqueFecha iso={c.fecha_publicacion} />
                <div className="novedad__cuerpo">
                  <Link to={rutaFicha(c)} className="h3 novedad__titulo card__accion"><span className="solo-lector">{c.seccion.nombre}: </span>{c.titulo}</Link>
                  <p className="peq">{c.nota_novedad}</p>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="t-recomendado">
        <CabeceraGrupo id="t-recomendado">Recomendado para empezar</CabeceraGrupo>
        <SelectorPerspectiva valor={perspectiva} onCambio={setPerspectiva} />
        <div className="recomendado" aria-live="polite">
          <div className="recomendado__cards">
            {tema && <TemaCard c={tema} abre="ficha" transparente />}
            {historia && <HistoriaCard c={historia} abre="ficha" transparente conPortada={false} />}
            {recurso && <RecursoCard c={recurso} abre="ficha" transparente />}
          </div>
          {termino && <TerminoFila c={termino} abre="ficha" transparente />}
        </div>
      </section>

      <section aria-labelledby="t-aspectos">
        <CabeceraGrupo id="t-aspectos">Explora por aspecto</CabeceraGrupo>
        <ul className="aspectos aspectos--publicados">
          {publicados.map((a) => (
            <li key={a.id}>
              <Link to={`/aspectos/${a.id}`} className="aspecto">
                <span className="aspecto__cifra">
                  <span className="etq aspecto__num"><span>{numero(a)}</span><span className="aspecto__total">/ {dos(store.aspectos.length)}</span></span>
                  <span className="peq aspecto__ir" aria-hidden="true">→</span>
                </span>
                <span className="aspecto__cuerpo">
                  <span className="h3">{a.nombre}</span>
                  <span className="peq aspecto__texto">{a.descripcion_breve}</span>
                </span>
                <span className="etq aspecto__pie">{resumenAspecto(store, a)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="aspectos aspectos--preparacion">
          {enPreparacion.map((a) => {
            const salida = salidaAspecto(store, a)
            return (
              <li key={a.id}>
                <Link to={salida.ruta} className="aspecto aspecto--borrador">
                  <span className="aspecto__cifra"><span className="etq aspecto__num">{numero(a)}</span></span>
                  <span className="aspecto__cuerpo"><span className="peq-d">{a.nombre}</span></span>
                  <span className="etq aspecto__pie">En preparación<br />{salida.texto}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}

// Aspecto en preparación: lleva a lo que ya hay publicado sobre él (la sección con más contenidos,
// filtrada por el aspecto) o, si aún no hay nada, a Información (F-01 de la auditoría del 20/12).
function salidaAspecto(store, a) {
  const cs = store.contenidos.filter((c) => c.aspectos.includes(a.id))
  if (!cs.length) return { ruta: '/informacion', texto: 'Ver Información' }
  const porSeccion = {}
  for (const c of cs) porSeccion[c.seccion_id] = (porSeccion[c.seccion_id] || 0) + 1
  const [id] = Object.entries(porSeccion).sort((x, y) => y[1] - x[1])[0]
  const s = store.secciones.find((x) => x.id === id)
  return { ruta: `/${s.slug}?aspecto=${a.id}`, texto: `Ver ${cs.length === 1 ? 'el que ya hay' : `los ${cs.length} que ya hay`}` }
}

// Fecha en bloque a sangre con el color de la sección (Figma: Novedad · Fila y Destacada, campo «Fecha»).
// Sustituye a la etiqueta de sección: el color del bloque y del texto ya dicen la sección.
function BloqueFecha({ iso }) {
  const [dia, mes] = diaMes(iso).split(' ')
  return (
    <time className="bloque-fecha" dateTime={iso}>
      <span className="h2">{dia}</span>
      <span className="etq">{mes}</span>
    </time>
  )
}

function resumenAspecto(store, a) {
  const puntos = store.loEsencial[a.id]?.puntos?.length || 0
  const n = store.contenidos.filter((c) => c.aspectos.includes(a.id)).length
  return [puntos && `${puntos} puntos clave`, `${n} ${n === 1 ? 'contenido' : 'contenidos'}`].filter(Boolean).join(' · ')
}
