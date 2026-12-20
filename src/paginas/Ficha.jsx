// Fichas completas: una plantilla por tipo (término, tema, historia, recurso).
import { useEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { ArrowRight, ArrowUpRight, FileText, Image as IconoImagen, Play, Quote } from 'lucide-react'
import { rutaFicha, useDatos, useDetalle, usePagina, useUI } from '../estado.jsx'
import { CabeceraGrupo, Destacado, Encabezado, Esqueleto, ErrorCarga, Preguntas, PuntosClave, Relaciones, relacionesDe } from '../componentes/base.jsx'
import { HistoriaCard, TerminoFila } from '../componentes/cards.jsx'
import { mismoAspecto, sugerencias } from '../lib/aprender.js'
import { dos, mesAno } from '../lib/texto.js'
import { EXTRA, VERSIONES, versionDe } from '../lib/detalle-extra.js'
import NoEncontrada from './NoEncontrada.jsx'

const ANCLAS = {
  termino: [['saber', 'Lo que querrás saber'], ['lo-esencial', 'Lo esencial'], ['uso', 'Cómo se usa'], ['comparacion', 'No confundir con'], ['medios', ''], ['aprender', 'Para seguir aprendiendo'], ['mismo-aspecto', 'Más palabras de este aspecto'], ['relacionados', 'Para saber más'], ['falta', '¿Falta algo?']],
  tema: [['saber', 'Lo que querrás saber'], ['lo-esencial', 'Lo esencial'], ['pasos', 'Paso a paso'], ['desarrollo', 'En detalle'], ['preguntas', 'Preguntas frecuentes'], ['medios', ''], ['relacionados', 'Para saber más']],
  historia: [['saber', 'Lo que querrás saber'], ['historia', 'El relato'], ['preguntas', 'Lo que le ayudó'], ['medios', ''], ['mas-historias', 'Más historias'], ['relacionados', 'Para saber más']],
  recurso: [['saber', 'Lo que querrás saber'], ['lo-esencial', 'Lo esencial'], ['a-quien', 'A quién le sirve'], ['medios', ''], ['relacionados', 'Para saber más']],
}

export default function Ficha() {
  const { seccion, id } = useParams()
  const store = useDatos()
  const c = store.contenido[id]
  const valido = c && c.seccion.slug === seccion
  const { datos, error, reintentar } = useDetalle(valido ? c : null)
  const [params] = useSearchParams()
  const version = versionDe(id, params.get('version'))
  const extra = EXTRA[id] || {}
  const breve = version === 'breve'
  const medios = version === 'completa' ? extra.grupos || [] : []
  const saber = (extra.saber || []).slice(0, breve ? 3 : undefined)
  const hay = (k) => {
    if (k === 'saber') return saber.length > 0
    if (breve && ['comparacion', 'desarrollo', 'preguntas', 'a-quien', 'mas-historias', 'aprender', 'mismo-aspecto', 'falta'].includes(k)) return false
    if (k === 'mismo-aspecto') return mismoAspecto(store, c).lista.length > 0
    if (k === 'aprender' || k === 'falta') return true
    if (!datos) return true
    const b = datos.cuerpo || {}
    return ({
      uso: b.usos || b.apartados?.length, comparacion: b.comparacion?.length, pasos: datos.pasos?.length, desarrollo: datos.desarrollo?.length,
      preguntas: (datos.preguntas_frecuentes || datos.preguntas)?.length, 'a-quien': b.a_quien_sirve?.length, alcance: b.alcance?.length,
      relacionados: relacionesDe(store, id).length, fuentes: datos.fuenteIds?.length, 'lo-esencial': datos.puntos?.length, claves: datos.puntos?.length,
      historia: datos.narrativa?.length || true,
    }[k] ?? true)
  }
  const anclas = valido ? ANCLAS[c.tipo].flatMap(([k, t]) => k === 'medios' ? medios.map((g) => [g.id, g.titulo]) : [[k, t]])
    .filter(([k]) => k.startsWith('medios') || medios.some((g) => g.id === k) || hay(k)).map(([k, t]) => ({ id: k, titulo: t })) : []
  usePagina({ contexto: 'ficha', seccionId: c?.seccion_id, fichaId: c?.id, titulo: c?.titulo, anclas })
  if (!valido) return <NoEncontrada />

  const h = c.historia || {}
  const meta = (c.tipo === 'historia'
    ? [c.formato?.nombre, c.tiempo_lectura && `${c.tiempo_lectura} min`, h.anonimizada ? 'Seudónimo' : 'Con su nombre', h.consentimiento && 'Publicada con consentimiento']
    : [c.formato?.nombre, c.tiempo_lectura && `${c.tiempo_lectura} min`, `Revisado ${mesAno(c.fecha_revision)}`]).filter(Boolean).join(' · ')
  return (
    <article data-tema={c.seccion.color} className="pagina-tema ficha">
      <Encabezado titulo={c.titulo} entradilla={c.que_es} meta={meta} />
      <nav className="versiones" aria-label="Versión de la ficha">
        <span className="etq">Versión</span>
        {VERSIONES.map(([k, t]) => (
          <Link key={k} replace preventScrollReset to={`?version=${k}`} className={`versiones__op${k === version ? ' es-activa' : ''}`} aria-current={k === version ? 'true' : undefined}>{t}</Link>
        ))}
      </nav>
      {version === 'completa' && extra.principal && <Medio m={extra.principal} grande />}
      {error ? <div className="relleno"><ErrorCarga onRetry={reintentar} titulo="No se ha podido cargar esta ficha" /></div>
        : !datos ? <Esqueleto bloques={['Lo esencial', 'Contenido']} />
          : (
            <>
              {c.tipo === 'recurso' && <DatosRecurso c={c} d={datos} />}
              {saber.length > 0 && (
                <section aria-labelledby="saber">
                  <CabeceraGrupo id="saber">Lo que querrás saber</CabeceraGrupo>
                  <dl className="rejilla saber" style={{ '--cols': 3 }}>
                    {saber.map(([q, a]) => <div key={q} className="celda"><dt className="h4">{q}</dt><dd className="peq">{a}</dd></div>)}
                  </dl>
                </section>
              )}
              {c.tipo === 'termino' && <Termino c={c} d={datos} breve={breve} />}
              {c.tipo === 'tema' && <Tema c={c} d={datos} breve={breve} />}
              {c.tipo === 'historia' && <Historia c={c} d={datos} breve={breve} medios={medios} />}
              {c.tipo === 'recurso' && <Recurso c={c} d={datos} breve={breve} />}
              {c.tipo !== 'historia' && <GruposMedios grupos={medios} />}
              {c.tipo === 'termino' && !breve && <Aprender c={c} d={datos} curadas={extra.lecturas} />}
              {c.tipo === 'termino' && !breve && <MismoAspecto c={c} />}
              {relacionesDe(store, c.id).length > 0 && (
                <section aria-labelledby="relacionados">
                  <CabeceraGrupo id="relacionados">Para saber más</CabeceraGrupo>
                  <Relaciones id={c.id} />
                </section>
              )}
              {c.tipo === 'termino' && !breve && <Falta c={c} />}
            </>
          )}
    </article>
  )
}

// Vídeo o imagen (Figma: Contenido/Medio). Aún sin archivo: se muestra el hueco con su pie.
function Medio({ m, grande }) {
  const Ico = m.tipo === 'video' ? Play : IconoImagen
  return (
    <figure className={`medio${grande ? ' medio--grande' : ''}`}>
      <div className="medio__lienzo" role="img" aria-label={`${m.tipo === 'video' ? 'Vídeo' : 'Imagen'} en preparación: ${m.titulo}`}>
        <Ico size={grande ? 32 : 24} strokeWidth={1} aria-hidden="true" />
        <span className="etq">{m.tipo === 'video' ? 'Vídeo' : 'Imagen'} en preparación</span>
      </div>
      <figcaption className="medio__pie"><span className="peq-d">{m.titulo}</span><span className="etq">{m.detalle}</span></figcaption>
    </figure>
  )
}

function GruposMedios({ grupos }) {
  return grupos.map((g) => (
    <section key={g.id} aria-labelledby={g.id}>
      <CabeceraGrupo id={g.id}>{g.titulo}</CabeceraGrupo>
      {g.items.length === 1 ? <Medio m={g.items[0]} grande /> : (
        <div className="medios" style={{ '--cols': g.items.length }}>{g.items.map((m) => <Medio key={m.titulo} m={m} />)}</div>
      )}
    </section>
  ))
}

function Termino({ c, d, breve }) {
  const b = d.cuerpo || {}
  const variantes = (d.variantes || c.termino?.variantes || []).filter(Boolean)
  return (
    <>
      {(d.puntos.length > 0 || variantes.length > 0) && (
        <section aria-labelledby="lo-esencial">
          <CabeceraGrupo id="lo-esencial">Lo esencial</CabeceraGrupo>
          {d.puntos.length > 0 && <PuntosClave puntos={d.puntos} />}
          {variantes.length > 0 && (
            <dl className="tambien">
              <dt className="etq">También se dice</dt>
              <dd className="peq-d">{variantes.join(' · ')}</dd>
            </dl>
          )}
        </section>
      )}
      {(b.usos || b.apartados?.length > 0) && (
        <section aria-labelledby="uso">
          <CabeceraGrupo id="uso">Cómo se usa</CabeceraGrupo>
          {b.usos && (
            <div className="rejilla" style={{ '--cols': 2 }}>
              {[['Se dice', b.usos.dice, 'si'], ['Se evita', b.usos.evita, 'no']].map(([t, u, k]) => u && (
                <div key={k} className={`celda uso uso--${k}`}>
                  <p className="etq">{t}</p><p className="h3">{u.frase}</p><p className="peq">{u.nota}</p>
                </div>
              ))}
            </div>
          )}
          {!breve && b.apartados?.length > 0 && (
            <div className="apartados">
              {b.apartados.map((a) => <div key={a.titulo} className="apartado"><h3 className="h3">{a.titulo}</h3><p className="peq">{a.texto}</p></div>)}
            </div>
          )}
        </section>
      )}
      {!breve && b.comparacion?.length > 0 && (
        <section aria-labelledby="comparacion">
          <CabeceraGrupo id="comparacion">No confundir con</CabeceraGrupo>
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

function Tema({ d, breve }) {
  return (
    <>
      {d.puntos.length > 0 && (
        <section aria-labelledby="lo-esencial">
          <CabeceraGrupo id="lo-esencial">Lo esencial</CabeceraGrupo>
          <PuntosClave puntos={d.puntos} />
        </section>
      )}
      {d.pasos?.length > 0 && <Pasos pasos={d.pasos} />}
      {!breve && d.desarrollo?.length > 0 && (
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
      {!breve && d.preguntas_frecuentes?.length > 0 && (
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

function Historia({ c, d, breve, medios }) {
  const store = useDatos()
  const audio = c.formato_id === 'audio' || c.formato_id === 'texto-audio'
  const otras = store.contenidos.filter((x) => x.tipo === 'historia' && x.id !== c.id)
    .sort((a, b) => Number(b.perspectivas.some((p) => c.perspectivas.includes(p))) - Number(a.perspectivas.some((p) => c.perspectivas.includes(p))))
    .slice(0, 3)
  return (
    <>
      {medios.length > 0 && audio && (
        <button type="button" className="reproductor" aria-disabled="true" aria-describedby="audio-nota" onClick={(e) => e.preventDefault()}>
          <span className="reproductor__boton" aria-hidden="true"><Play size={16} /></span>
          <span className="peq-d">Escuchar la historia</span>
          <span className="reproductor__pista" aria-hidden="true"><i /></span>
          <span className="etq reproductor__tiempo">{d.duracion_audio ?? c.tiempo_lectura} min</span>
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
      <GruposMedios grupos={medios.slice(0, 1)} />
      {!breve && d.preguntas?.length > 0 && (
        <section aria-labelledby="preguntas">
          <CabeceraGrupo id="preguntas">Lo que le ayudó</CabeceraGrupo>
          <Preguntas items={d.preguntas} />
        </section>
      )}
      <GruposMedios grupos={medios.slice(1)} />
      {!breve && otras.length > 0 && (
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

function DatosRecurso({ c, d }) {
  const store = useDatos()
  const org = store.organizaciones[d.organizacion_id]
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
    </>
  )
}

function Recurso({ d, breve }) {
  const b = d.cuerpo || {}
  return (
    <>
      {d.puntos.length > 0 && (
        <section aria-labelledby="lo-esencial">
          <CabeceraGrupo id="lo-esencial">Lo esencial</CabeceraGrupo>
          <PuntosClave puntos={d.puntos} columnas={3} />
        </section>
      )}
      {!breve && b.a_quien_sirve?.length > 0 && (
        <section aria-labelledby="a-quien">
          <CabeceraGrupo id="a-quien">A quién le sirve</CabeceraGrupo>
          <div className="rejilla" style={{ '--cols': b.a_quien_sirve.length }}>
            {b.a_quien_sirve.map((a) => <div key={a.titulo} className="celda apartado"><h3 className="h4">{a.titulo}</h3><p className="peq">{a.texto}</p></div>)}
          </div>
        </section>
      )}
    </>
  )
}

// Para seguir aprendiendo: vídeos, artículos, fuentes y organizaciones (lib/aprender.js)
function Aprender({ c, d, curadas = [] }) {
  const store = useDatos()
  const items = sugerencias(store, c, d.fuenteIds, curadas)
  return (
    <section aria-labelledby="aprender">
      <CabeceraGrupo id="aprender">Para seguir aprendiendo</CabeceraGrupo>
      <ul className="aprender">
        {items.map((x) => {
          const dentro = (
            <>
              <span className="aprender__cab">
                <span className="etq">{x.tipo}</span>
                {x.externo ? <ArrowUpRight size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
              </span>
              <span className="h4 aprender__titulo">{x.titulo}</span>
              <span className="peq aprender__nota">{x.nota}</span>
              {x.externo && <span className="solo-lector"> (se abre en otra pestaña)</span>}
            </>
          )
          return (
            <li key={x.titulo} className="aprender__item" data-tema={x.contenido?.seccion.color}>
              {x.externo
                ? <a className="aprender__enlace" href={x.url} target="_blank" rel="noreferrer">{dentro}</a>
                : <Link className="aprender__enlace" to={rutaFicha(x.contenido)}>{dentro}</Link>}
            </li>
          )
        })}
      </ul>
      <p className="nota aprender__aviso">Los enlaces externos se abren en otra pestaña. Las búsquedas muestran resultados que MYROS no ha revisado uno a uno.</p>
    </section>
  )
}

// Más palabras del mismo aspecto, con enlace al Glosario filtrado
function MismoAspecto({ c }) {
  const store = useDatos()
  const { lista, total } = mismoAspecto(store, c)
  if (!lista.length) return null
  const asp = store.aspecto[c.aspectos[0]]
  return (
    <section aria-labelledby="mismo-aspecto">
      <CabeceraGrupo id="mismo-aspecto" extra={`${total} términos`}>Más palabras de «{asp?.nombre}»</CabeceraGrupo>
      {lista.map((x) => <TerminoFila key={x.id} c={x} abre="ficha" />)}
      <Link to={`/${c.seccion.slug}?aspecto=${asp?.id}`} className="ver-todos">
        <span className="peq-d">Ver los {total} términos de {asp?.nombre}</span><span className="peq" aria-hidden="true">→</span>
      </Link>
    </section>
  )
}

// Cierre: proponer un término o corregir este
function Falta({ c }) {
  const { setDialogo } = useUI()
  return (
    <section aria-labelledby="falta">
      <CabeceraGrupo id="falta">¿Falta algo?</CabeceraGrupo>
      <Destacado etiqueta="Escríbenos" titulo={`¿Mejoramos «${c.titulo}»?`} nivel={3}
        texto="Si echas en falta un matiz, un ejemplo o una palabra nueva, cuéntanoslo. Revisamos cada propuesta con el colectivo."
        accion={<button type="button" className="boton" onClick={() => setDialogo('contacto')}>Proponer un cambio</button>} nota="Sin registro" />
    </section>
  )
}
