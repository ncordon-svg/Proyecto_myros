// Página de aspecto: verde (General) y cada grupo con el color de su sección.
import { Link, useParams } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { useDatos, usePagina } from '../estado.jsx'
import { CabeceraGrupo, Encabezado, PuntosClave } from '../componentes/base.jsx'
import { ListaCards } from '../componentes/cards.jsx'
import { mesAno, plural } from '../lib/texto.js'
import NoEncontrada from './NoEncontrada.jsx'

const MAX = { glosario: 3, informacion: 2, voces: 2, recursos: 2 }

export default function Aspecto() {
  const { id } = useParams()
  const store = useDatos()
  const a = store.aspecto[id]
  const le = store.loEsencial[id]
  const grupos = a ? store.secciones.map((s) => ({ s, cs: store.contenidos.filter((c) => c.seccion_id === s.id && c.aspectos.includes(id)) })).filter((g) => g.cs.length) : []
  const anclas = [le && { id: 'lo-esencial', titulo: 'Lo esencial' }, ...grupos.map((g) => ({ id: `g-${g.s.id}`, titulo: g.s.nombre }))].filter(Boolean)
  usePagina({ contexto: 'ficha', aspectoId: a?.id, anclas })
  if (!a || a.estado !== 'publicado') return <NoEncontrada />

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
            <p className="etq">↳ Revisado {mesAno(le.fecha_revision)} · {plural(le.fuentes.length, 'fuente', 'fuentes')}</p>
          </div>
          <PuntosClave puntos={le.puntos} />
        </section>
      )}
      {grupos.map(({ s, cs }) => (
        <section key={s.id} aria-labelledby={`g-${s.id}`} data-tema={s.color} className="pagina-tema">
          <CabeceraGrupo id={`g-${s.id}`}>{s.nombre}</CabeceraGrupo>
          <ListaCards items={cs.slice(0, MAX[s.id])} abre="ficha" />
          <Link to={`/${s.slug}?aspecto=${a.id}`} className="ver-todos peq-d">
            Ver {cs.length === 1 ? 'el contenido' : `los ${cs.length} contenidos`} de {s.nombre} sobre {a.nombre}<ArrowRight size={14} aria-hidden="true" />
          </Link>
        </section>
      ))}
    </>
  )
}
