import { Link } from 'react-router'
import { usePagina } from '../estado.jsx'
import { Encabezado } from '../componentes/base.jsx'

export default function NoEncontrada() {
  usePagina({ contexto: 'inicio', titulo: 'Página no encontrada' })
  return (
    <>
      <Encabezado titulo="No encontramos esta página" entradilla="Puede que el enlace esté mal escrito o que el contenido ya no exista." />
      <div className="relleno"><Link to="/" className="boton">Volver al inicio</Link></div>
    </>
  )
}
