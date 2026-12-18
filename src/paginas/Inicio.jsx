import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { rutaFicha, useDatos, usePagina } from '../estado.jsx'
import { CabeceraGrupo, Encabezado } from '../componentes/base.jsx'
import { CardDe, Portada } from '../componentes/cards.jsx'
import { diaMes, TIPO_NOMBRE } from '../lib/texto.js'

export default function Inicio() {
  const store = useDatos()
  usePagina({ contexto: 'inicio' })
  const [perspectiva, setPerspectiva] = useState('lo-vivo-yo')
  const porFecha = [...store.contenidos].sort((a, b) => b.fecha_publicacion.localeCompare(a.fecha_publicacion))
  const destacada = porFecha.find((c) => c.destacado && c.tipo === 'historia') || porFecha[0]
  const novedades = porFecha.filter((c) => c.nota_novedad && c.id !== destacada.id).slice(0, 4)

  // Recomendado: uno de cada tipo para la perspectiva elegida; si no hay, el recomendado general
  const recomendados = ['termino', 'tema', 'historia', 'recurso'].map((tipo) => {
    const delTipo = store.contenidos.filter((c) => c.tipo === tipo)
    return delTipo.find((c) => c.perspectivas.includes(perspectiva) && c.recomendado)
      || delTipo.find((c) => c.perspectivas.includes(perspectiva))
      || delTipo.find((c) => c.recomendado) || delTipo[0]
  }).filter(Boolean)

  return (
    <>
      <Encabezado inicio titulo="Un solo lugar para informarte sobre las realidades trans, ordenado y fácil de entender."
        entradilla="Empieza por una sección, por lo último que hemos publicado o por un aspecto concreto. Sin registro." />

      <section aria-labelledby="t-secciones">
        <CabeceraGrupo id="t-secciones">Secciones</CabeceraGrupo>
        <ul className="rejilla secciones" style={{ '--cols': 4 }}>
          {store.secciones.map((s) => {
            const n = store.contenidos.filter((c) => c.seccion_id === s.id).length
            return (
              <li key={s.id} className="celda" data-tema={s.color}>
                <Link to={`/${s.slug}`} className="tesela">
                  <span className="peq">{s.nombre}</span>
                  <span className="h2 tesela__n">{n}<span className="solo-lector"> {n === 1 ? 'contenido' : 'contenidos'}</span></span>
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
          <article className="novedades__destacada" data-tema={destacada.seccion.color}>
            <Portada alta />
            <div className="novedades__texto">
              <p className="etq">{TIPO_NOMBRE[destacada.tipo]} nueva · {diaMes(destacada.fecha_publicacion)}</p>
              <h3 className="h2">{destacada.titulo}</h3>
              <p className="cuerpo">{destacada.que_es}</p>
              <div className="novedades__pie">
                <Link to={rutaFicha(destacada)} className="boton">Leer la {TIPO_NOMBRE[destacada.tipo].toLowerCase()}</Link>
                <span className="etq">{destacada.tiempo_lectura} min · {store.perspectiva[destacada.perspectivas[0]]?.nombre}</span>
              </div>
            </div>
          </article>
          <ul className="novedades__lista">
            {novedades.map((c) => (
              <li key={c.id} className="novedad">
                <span className="etq">{diaMes(c.fecha_publicacion)}</span>
                <div>
                  <span className="nota-d novedad__seccion" data-tema={c.seccion.color}><i className="cuadro" aria-hidden="true" />{c.seccion.nombre}</span>
                  <Link to={rutaFicha(c)} className="h3 novedad__titulo card__accion">{c.titulo}</Link>
                  <p className="peq">{c.nota_novedad}</p>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="t-recomendado">
        <CabeceraGrupo id="t-recomendado">Recomendado para ti</CabeceraGrupo>
        <div className="perspectivas" role="radiogroup" aria-label="¿Desde dónde llegas?">
          {store.perspectivas.map((p) => (
            <label key={p.id} className={`perspectiva${perspectiva === p.id ? ' es-activa' : ''}`}>
              <input type="radio" name="perspectiva" value={p.id} checked={perspectiva === p.id} onChange={() => setPerspectiva(p.id)} className="solo-lector" />
              <span className="peq-d">{p.nombre}</span>
              <span className="nota">{p.descripcion}</span>
            </label>
          ))}
        </div>
        <div className="rejilla cards" style={{ '--cols': 2 }} aria-live="polite">
          {recomendados.map((c) => <div key={c.id} className="celda"><CardDe c={c} abre="ficha" /></div>)}
        </div>
      </section>

      <section aria-labelledby="t-aspectos">
        <CabeceraGrupo id="t-aspectos">Explora por aspecto</CabeceraGrupo>
        <ul className="rejilla aspectos" style={{ '--cols': 2 }}>
          {store.aspectos.map((a, i) => {
            const publicado = a.estado === 'publicado'
            const contenido = (
              <>
                <span className="etq">{String(i + 1).padStart(2, '0')}</span>
                <span className="aspecto__texto">
                  <span className="h3">{a.nombre}</span>
                  <span className="peq">{a.descripcion_breve}</span>
                </span>
                {publicado ? <ArrowUpRight size={16} aria-hidden="true" /> : <span className="etiqueta">En preparación</span>}
              </>
            )
            return (
              <li key={a.id} className="celda">
                {publicado
                  ? <Link to={`/aspectos/${a.id}`} className="aspecto">{contenido}</Link>
                  : <div className="aspecto aspecto--borrador" aria-disabled="true">{contenido}</div>}
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}
