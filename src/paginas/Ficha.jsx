// Fichas completas: una plantilla por tipo (término, tema, historia, recurso).
import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router'
import { ArrowUpRight, FileText, Play, Quote } from 'lucide-react'
import { useDatos, useDetalle, usePagina } from '../estado.jsx'
import { CabeceraGrupo, Encabezado, Esqueleto, ErrorCarga, ListaFuentes, Preguntas, PuntosClave, Relaciones, relacionesDe } from '../componentes/base.jsx'
import { HistoriaCard, Portada } from '../componentes/cards.jsx'
import { dos, mesAno } from '../lib/texto.js'
import NoEncontrada from './NoEncontrada.jsx'

const ANCLAS = {
  termino: [['definicion', 'Definición'], ['uso', 'Cómo se usa'], ['comparacion', 'No confundir'], ['relacionados', 'Relacionados'], ['fuentes', 'Fuentes']],
  tema: [['lo-esencial', 'Lo esencial'], ['pasos', 'Paso a paso'], ['desarrollo', 'En detalle'], ['preguntas', 'Preguntas frecuentes'], ['relacionados', 'Para saber más'], ['fuentes', 'Fuentes']],
  historia: [['historia', 'El relato'], ['preguntas', 'Lo que le ayudó'], ['mas-historias', 'Más historias'], ['relacionados', 'Para saber más'], ['fuentes', 'Fuentes']],
  recurso: [['lo-esencial', 'Lo esencial'], ['a-quien', 'A quién sirve'], ['alcance', 'Alcance'], ['relacionados', 'Relacionados'], ['fuentes', 'Fuentes']],
}

export default function Ficha() {
  const { seccion, id } = useParams()
  const store = useDatos()
  const c = store.contenido[id]
  const valido = c && c.seccion.slug === seccion
  const { datos, error, reintentar } = useDetalle(valido ? c : null)
  const hay = (k) => {
    if (!datos) return true
    const b = datos.cuerpo || {}
    return ({
      uso: b.usos || b.apartados?.length, comparacion: b.comparacion?.length, pasos: datos.pasos?.length, desarrollo: datos.desarrollo?.length,
      preguntas: (datos.preguntas_frecuentes || datos.preguntas)?.length, 'a-quien': b.a_quien_sirve?.length, alcance: b.alcance?.length,
      relacionados: relacionesDe(store, id).length, fuentes: datos.fuenteIds?.length, 'lo-esencial': datos.puntos?.length, claves: datos.puntos?.length,
      historia: datos.narrativa?.length || true,
    }[k] ?? true)
  }
  const anclas = valido ? ANCLAS[c.tipo].filter(([k]) => hay(k)).map(([k, t]) => ({ id: k, titulo: t })) : []
  usePagina({ contexto: 'ficha', seccionId: c?.seccion_id, fichaId: c?.id, titulo: c?.titulo, anclas })
  if (!valido) return <NoEncontrada />

  const h = c.historia || {}
  const meta = (c.tipo === 'historia'
    ? [c.formato?.nombre, c.tiempo_lectura && `${c.tiempo_lectura} min`, h.anonimizada ? 'Seudónimo' : 'Con su nombre', h.consentimiento && 'Publicada con consentimiento']
    : [c.formato?.nombre, c.tiempo_lectura && `${c.tiempo_lectura} min`, `Revisado ${mesAno(c.fecha_revision)}`]).filter(Boolean).join(' · ')
  return (
    <article data-tema={c.seccion.color} className="pagina-tema ficha">
      <Encabezado titulo={c.titulo} entradilla={c.que_es} meta={meta} />
      {error ? <div className="relleno"><ErrorCarga onRetry={reintentar} titulo="No se ha podido cargar esta ficha" /></div>
        : !datos ? <Esqueleto bloques={['Lo esencial', 'Contenido']} />
          : (
            <>
              {c.tipo === 'termino' && <Termino c={c} d={datos} />}
              {c.tipo === 'tema' && <Tema c={c} d={datos} />}
              {c.tipo === 'historia' && <Historia c={c} d={datos} />}
              {c.tipo === 'recurso' && <Recurso c={c} d={datos} />}
              {relacionesDe(store, c.id).length > 0 && (
                <section aria-labelledby="relacionados">
                  <CabeceraGrupo id="relacionados">{c.tipo === 'termino' || c.tipo === 'recurso' ? 'Relacionados' : 'Para saber más'}</CabeceraGrupo>
                  <Relaciones id={c.id} />
                </section>
              )}
              {datos.fuenteIds.length > 0 && (
                <section aria-labelledby="fuentes">
                  <CabeceraGrupo id="fuentes">Fuentes</CabeceraGrupo>
                  <ListaFuentes ids={datos.fuenteIds} />
                </section>
              )}
            </>
          )}
    </article>
  )
}

function Termino({ c, d }) {
  const b = d.cuerpo || {}
  return (
    <>
      <section aria-labelledby="definicion">
        <CabeceraGrupo id="definicion">Definición</CabeceraGrupo>
        <div className="definicion">
          <p className="h3">{c.que_es}</p>
          {d.variantes?.length > 0 && <p className="peq">También: {d.variantes.join(', ')}</p>}
        </div>
        {d.puntos.length > 0 && <PuntosClave puntos={d.puntos} />}
      </section>
      {(b.usos || b.apartados?.length > 0) && (
        <section aria-labelledby="uso">
          <CabeceraGrupo id="uso">Cómo se usa</CabeceraGrupo>
          {b.usos && (
            <div className="rejilla" style={{ '--cols': 2 }}>
              {[['Se dice', b.usos.dice, 'si'], ['Mejor evitar', b.usos.evita, 'no']].map(([t, u, k]) => u && (
                <div key={k} className={`celda uso uso--${k}`}>
                  <p className="etq">{t}</p><p className="h3">{u.frase}</p><p className="peq">{u.nota}</p>
                </div>
              ))}
            </div>
          )}
          {b.apartados?.length > 0 && (
            <div className="rejilla" style={{ '--cols': b.apartados.length }}>
              {b.apartados.map((a) => <div key={a.titulo} className="celda apartado"><h3 className="h4">{a.titulo}</h3><p className="peq">{a.texto}</p></div>)}
            </div>
          )}
        </section>
      )}
      {b.comparacion?.length > 0 && (
        <section aria-labelledby="comparacion">
          <CabeceraGrupo id="comparacion">No confundir</CabeceraGrupo>
          <ul className="rejilla" style={{ '--cols': b.comparacion.length }}>
            {b.comparacion.map((x) => (
              <li key={x.titulo} className={`celda concepto${x.id === c.id ? ' es-activa' : ''}`} aria-current={x.id === c.id ? 'true' : undefined}>
                <span className="etq">{x.etiqueta}</span><span className="h3">{x.titulo}</span><span className="peq">{x.texto}</span>
                {x.id === c.id && <span className="solo-lector">(este término)</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

function Tema({ d }) {
  return (
    <>
      {d.puntos.length > 0 && (
        <section aria-labelledby="lo-esencial">
          <CabeceraGrupo id="lo-esencial">Lo esencial</CabeceraGrupo>
          <PuntosClave puntos={d.puntos} />
        </section>
      )}
      {d.pasos?.length > 0 && <Pasos pasos={d.pasos} />}
      {d.desarrollo?.length > 0 && (
        <section aria-labelledby="desarrollo" className="desarrollo">
          <CabeceraGrupo id="desarrollo">{d.desarrollo.find((b) => b.cabecera)?.cabecera || 'En detalle'}</CabeceraGrupo>
          {d.desarrollo.filter((b) => !b.cabecera).map((b, i) => b.edades ? (
            <div key={i} className="bloques-texto">
              {b.edades.map((e) => <div key={e.titulo} className="bloque-texto"><h3 className="h3">{e.titulo}</h3><p className="cuerpo">{e.texto}</p></div>)}
            </div>
          ) : (
            <div key={i} className="bloque-texto"><h3 className="h3">{b.titulo}</h3><p className="cuerpo">{b.texto}</p></div>
          ))}
        </section>
      )}
      {d.preguntas_frecuentes?.length > 0 && (
        <section aria-labelledby="preguntas">
          <CabeceraGrupo id="preguntas">Preguntas frecuentes</CabeceraGrupo>
          <Preguntas items={d.preguntas_frecuentes} />
        </section>
      )}
    </>
  )
}

// Paso a paso: la lista elige el paso y el detalle lo explica (como en Figma)
function Pasos({ pasos }) {
  const [i, setI] = useState(0)
  const detalle = useRef(null)
  const primera = useRef(true)
  useEffect(() => { if (primera.current) { primera.current = false; return } detalle.current?.focus({ preventScroll: true }) }, [i])
  const p = pasos[i]
  return (
    <section aria-labelledby="pasos">
      <CabeceraGrupo id="pasos">Paso a paso</CabeceraGrupo>
      <div className="pasos">
        <ol className="pasos__lista">
          {pasos.map((x, j) => (
            <li key={j}>
              <button type="button" className={`paso${j === i ? ' es-activa' : ''}`} aria-current={j === i ? 'step' : undefined} onClick={() => setI(j)}>
                <span className="paso__cab"><span className="etq">{dos(j + 1)}</span><span className="etq">{x.plazo}</span></span>
                <span className="h3">{x.titulo}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="pasos__detalle" tabIndex={-1} ref={detalle} aria-live="polite">
          <p className="etq">Paso {i + 1} de {pasos.length}</p>
          <h3 className="h2">{p.titulo}</h3>
          <p className="cuerpo">{p.texto}</p>
          <div className="pasos__pie">
            {i < pasos.length - 1
              ? <button type="button" className="boton" onClick={() => setI(i + 1)}>Siguiente paso</button>
              : <button type="button" className="boton boton--secundario" onClick={() => setI(0)}>Volver al primero</button>}
            <span className="etq">{p.plazo}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Historia({ c, d }) {
  const store = useDatos()
  const audio = c.formato_id === 'audio' || c.formato_id === 'texto-audio'
  const otras = store.contenidos.filter((x) => x.tipo === 'historia' && x.id !== c.id)
    .sort((a, b) => Number(b.perspectivas.some((p) => c.perspectivas.includes(p))) - Number(a.perspectivas.some((p) => c.perspectivas.includes(p))))
    .slice(0, 3)
  return (
    <>
      {d.portada && <Portada alta />}
      {audio && (
        <button type="button" className="reproductor" aria-disabled="true" aria-describedby="audio-nota" onClick={(e) => e.preventDefault()}>
          <span className="reproductor__boton" aria-hidden="true"><Play size={16} /></span>
          <span className="peq-d">Escuchar la historia</span>
          <span className="reproductor__pista" aria-hidden="true"><i /></span>
          <span className="etq reproductor__tiempo">{c.tiempo_lectura} min</span>
          <span id="audio-nota" className="solo-lector">El audio está en preparación. Mientras tanto, puedes leer la historia.</span>
        </button>
      )}
      <section aria-labelledby="historia">
        <CabeceraGrupo id="historia">El relato</CabeceraGrupo>
        {d.narrativa?.length ? (
          <ol className="relato">
            {d.narrativa.map((n, i) => (
              <li key={i} className="momento">
                <div className="momento__cuando"><span className="etq">{n.cuando}</span><h3 className="h3">{n.titulo}</h3></div>
                <p className="cuerpo momento__texto">{n.texto}</p>
              </li>
            ))}
          </ol>
        ) : <div className="bloque-texto"><p className="cuerpo">{c.que_es}</p></div>}
        {d.cita && (
          <figure className="cita">
            <Quote size={24} aria-hidden="true" />
            <blockquote className="h2">{d.cita.texto}</blockquote>
            <figcaption className="peq cita__autoria">{d.cita.autoria}</figcaption>
          </figure>
        )}
      </section>
      {d.preguntas?.length > 0 && (
        <section aria-labelledby="preguntas">
          <CabeceraGrupo id="preguntas">Lo que le ayudó</CabeceraGrupo>
          <Preguntas items={d.preguntas} />
        </section>
      )}
      {otras.length > 0 && (
        <section aria-labelledby="mas-historias">
          <CabeceraGrupo id="mas-historias">Más historias</CabeceraGrupo>
          <div className="rejilla-cards" style={{ '--cols': otras.length }}>
            {otras.map((x) => <HistoriaCard key={x.id} c={x} abre="ficha" conPortada={false} />)}
          </div>
        </section>
      )}
    </>
  )
}

function Recurso({ c, d }) {
  const store = useDatos()
  const org = store.organizaciones[d.organizacion_id]
  const b = d.cuerpo || {}
  const datos = [
    ['Tipo', d.tipo_recurso], ['Organización', org?.nombre], ['Ámbito', c.ambito?.id === 'espana' ? 'Estatal' : c.ambito?.nombre],
    ['Para', d.publico], ['Formato', d.modalidad || c.formato?.nombre], ['Comprobado', mesAno(d.fecha_ultima_comprobacion)],
    d.documento_fecha && ['Fecha del documento', d.documento_fecha],
  ].filter((x) => x && x[1])
  return (
    <>
      <dl className="rejilla datos-recurso" style={{ '--cols': Math.min(datos.length, 4) }}>
        {datos.map(([k, v]) => <div key={k} className="celda"><dt className="etq">{k}</dt><dd className="peq-d">{v}</dd></div>)}
      </dl>
      {(d.url_origen || d.documento_url_pdf) && (
        <div className="acciones-recurso">
          {d.url_origen && <a className="boton" href={d.url_origen} target="_blank" rel="noreferrer">Ir a la web de {org?.nombre}<ArrowUpRight size={14} aria-hidden="true" /><span className="solo-lector"> (se abre en otra pestaña)</span></a>}
          {d.documento_url_pdf && <a className="boton boton--secundario" href={d.documento_url_pdf} target="_blank" rel="noreferrer"><FileText size={14} aria-hidden="true" />Documento original (PDF)<span className="solo-lector"> (se abre en otra pestaña)</span></a>}
        </div>
      )}
      {d.puntos.length > 0 && (
        <section aria-labelledby="lo-esencial">
          <CabeceraGrupo id="lo-esencial">Lo esencial</CabeceraGrupo>
          <PuntosClave puntos={d.puntos} columnas={3} />
        </section>
      )}
      {b.a_quien_sirve?.length > 0 && (
        <section aria-labelledby="a-quien">
          <CabeceraGrupo id="a-quien">A quién sirve</CabeceraGrupo>
          <div className="rejilla" style={{ '--cols': b.a_quien_sirve.length }}>
            {b.a_quien_sirve.map((a) => <div key={a.titulo} className="celda apartado"><h3 className="h4">{a.titulo}</h3><p className="peq">{a.texto}</p></div>)}
          </div>
        </section>
      )}
      {b.alcance?.length > 0 && (
        <section aria-labelledby="alcance">
          <CabeceraGrupo id="alcance">Alcance</CabeceraGrupo>
          <div className="rejilla" style={{ '--cols': b.alcance.length }}>
            {b.alcance.map((a) => <div key={a.titulo} className="celda apartado"><h3 className="h4">{a.titulo}</h3><p className="peq">{a.texto}</p></div>)}
          </div>
        </section>
      )}
    </>
  )
}
