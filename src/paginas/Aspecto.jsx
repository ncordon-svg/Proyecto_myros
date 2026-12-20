// Página de aspecto: verde (General) y cada grupo con el color de su sección.
import { Link, useParams } from 'react-router'
import { useDatos, usePagina } from '../estado.jsx'
import { CabeceraGrupo, Encabezado, PuntosClave } from '../componentes/base.jsx'
import { HistoriaCard, ListaCards } from '../componentes/cards.jsx'
import { mesAno, plural } from '../lib/texto.js'
import NoEncontrada from './NoEncontrada.jsx'

const MAX = { glosario: 3, informacion: 2, voces: 2, recursos: 2 }

export default function Aspecto() {
  const { id } = useParams()
  const store = useDatos()
  const a = store.aspecto[id]
  const le = store.loEsencial[id]
  const ORDEN = ['glosario', 'informacion', 'voces', 'recursos']
  const grupos = a ? [...store.secciones].sort((x, y) => ORDEN.indexOf(x.id) - ORDEN.indexOf(y.id)).map((s) => ({ s, cs: store.contenidos.filter((c) => c.seccion_id === s.id && c.aspectos.includes(id)) })).filter((g) => g.cs.length) : []
  const anclas = [le && { id: 'lo-esencial', titulo: 'Lo esencial' }, ...grupos.map((g) => ({ id: `g-${g.s.id}`, titulo: g.s.nombre }))].filter(Boolean)
  usePagina({ contexto: 'ficha', aspectoId: a?.id, anclas })
  if (!a || a.estado !== 'publicado') return <NoEncontrada />
  const publicados = store.aspectos.filter((x) => x.estado === 'publicado')
  const siguiente = publicados[(publicados.indexOf(a) + 1) % publicados.length]
  const total = grupos.reduce((n, g) => n + g.cs.length, 0)
  const vistos = grupos.reduce((n, g) => n + Math.min(g.cs.length, MAX[g.s.id]), 0)

  return (
    <>
      <Encabezado titulo={a.nombre} entradilla={a.descripcion_breve} />
      {le && (
        <section aria-labelledby="lo-esencial" className="lo-esencial">
          <div className="lo-esencial__cab">
            <div>
              <p className="etq">Lo esencial</p>
              <h2 id="lo-esencial" className="h2">Cuatro ideas para empezar</h2>
              <p className="peq">Lo más importante que dicen las distintas fuentes, revisado por personas del colectivo.</p>
            </div>
            <p className="etq lo-esencial__nota">↳ Revisado {mesAno(le.fecha_revision)} · {plural(le.fuentes.length, 'fuente', 'fuentes')}</p>
          </div>
          <PuntosClave puntos={le.puntos} />
        </section>
      )}
      {grupos.map(({ s, cs }) => (
        <section key={s.id} aria-labelledby={`g-${s.id}`} data-tema={s.color} className="pagina-tema">
          <CabeceraGrupo id={`g-${s.id}`}>{s.nombre}</CabeceraGrupo>
          {s.id === 'voces'
            ? <div className="rejilla-cards" style={{ '--cols': 2 }}>{cs.slice(0, MAX[s.id]).map((c) => <HistoriaCard key={c.id} c={c} abre="ficha" conPortada={false} />)}</div>
            : <ListaCards items={cs.slice(0, MAX[s.id])} abre="ficha" />}
          <Link to={`/${s.slug}?aspecto=${a.id}`} className="ver-todos">
            <span className="peq-d">{cs.length > MAX[s.id] ? `Ver los ${cs.length} de ${s.nombre}` : `Ir a ${s.nombre}`}</span><span className="peq" aria-hidden="true">→</span>
          </Link>
        </section>
      ))}
      <div className="cierre-aspecto">
        <div className="cierre-aspecto__resumen">
          <p className="cuerpo">Esto es todo sobre {a.nombre}</p>
          <p className="peq">{le ? 'Lo esencial y ' : ''}{plural(total, 'contenido', 'contenidos')}, repartidos en {plural(grupos.length, 'sección', 'secciones')}{vistos < total ? `: aquí tienes ${vistos} y el resto, en «Ver los…» de cada sección` : ''}. No hace falta que busques en más sitios.</p>
        </div>
        {siguiente && (
          <Link to={`/aspectos/${siguiente.id}`} className="cierre-aspecto__siguiente">
            <span className="etq">Siguiente aspecto</span>
            <span className="h3 cierre-aspecto__destino"><span>{siguiente.nombre}</span><span aria-hidden="true">→</span></span>
          </Link>
        )}
      </div>
    </>
  )
}
