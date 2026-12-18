// Diálogo de Contacto: guarda el mensaje en la tabla «mensajes» de Supabase.
// Estados: escribir, enviando, enviado y error (el texto escrito no se pierde).
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { Check, LoaderCircle, X } from 'lucide-react'
import { useUI } from '../estado.jsx'
import { enviarMensaje } from '../data/api.js'

const MIN = 10, MAX = 2000

export default function Contacto() {
  const { dialogo, setDialogo } = useUI()
  const ref = useRef(null)
  const campo = useRef(null)
  const location = useLocation()
  const [texto, setTexto] = useState('')
  const [estado, setEstado] = useState('escribir') // escribir | enviando | enviado | error
  const [aviso, setAviso] = useState('')
  const [local, setLocal] = useState(false)
  const abierto = dialogo === 'contacto'

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (abierto && !d.open) { d.showModal(); setTimeout(() => campo.current?.focus(), 0) }
    if (!abierto && d.open) d.close()
  }, [abierto])

  const cerrar = () => {
    setDialogo(null)
    if (estado === 'enviado') { setTexto(''); setEstado('escribir') }
    setAviso('')
  }
  const enviar = async (e) => {
    e.preventDefault()
    const limpio = texto.trim()
    if (limpio.length < MIN) { setAviso(`Escribe al menos ${MIN} caracteres para que podamos entenderte.`); campo.current?.focus(); return }
    setAviso(''); setEstado('enviando')
    try {
      const r = await enviarMensaje(limpio, location.pathname)
      setLocal(r.local); setEstado('enviado')
    } catch {
      setEstado('error')
    }
  }

  return (
    <dialog ref={ref} className="contacto" aria-labelledby="contacto-titulo" onClose={() => abierto && cerrar()}
      onClick={(e) => { if (e.target === ref.current) cerrar() }}>
      <div className="cab-grupo cab-grupo--enfasis">
        <h2 id="contacto-titulo" className="h3">Contacto</h2>
        <button type="button" className="boton-icono boton-icono--claro" aria-label="Cerrar" onClick={cerrar}><X size={18} aria-hidden="true" /></button>
      </div>
      {estado === 'enviado' ? (
        <div className="contacto__cuerpo" role="status">
          <p className="contacto__ok"><Check size={18} aria-hidden="true" /><span className="h3">Mensaje enviado</span></p>
          <p className="peq">Gracias. Lo leeremos y, si cambiamos algo, lo verás en la ficha con su fuente.</p>
          {local && <p className="nota">Modo de prueba: sin Supabase configurado, el mensaje no se ha guardado.</p>}
          <button type="button" className="boton" onClick={cerrar} autoFocus>Cerrar</button>
        </div>
      ) : (
        <form className="contacto__cuerpo" onSubmit={enviar} noValidate>
          <p className="peq">¿Falta algo, hay un error o quieres proponer un contenido? Escríbenos. No pedimos tu nombre ni tu correo.</p>
          <label htmlFor="contacto-texto" className="nota-d">Tu mensaje</label>
          <textarea id="contacto-texto" ref={campo} className="peq" rows={6} maxLength={MAX} value={texto}
            onChange={(e) => { setTexto(e.target.value); if (aviso) setAviso('') }}
            aria-invalid={!!aviso} aria-describedby="contacto-ayuda contacto-aviso" disabled={estado === 'enviando'} />
          <p id="contacto-ayuda" className="nota contacto__ayuda"><span>Mínimo {MIN} caracteres.</span><span>{texto.length}/{MAX}</span></p>
          <p id="contacto-aviso" className="nota-d contacto__aviso" role="alert">{aviso}</p>
          {estado === 'error' && (
            <div className="aviso-error" role="alert">
              <p className="peq-d">No se ha podido enviar</p>
              <p className="peq">Revisa la conexión y vuelve a intentarlo. Tu mensaje sigue aquí.</p>
            </div>
          )}
          <div className="contacto__acciones">
            <button type="button" className="boton boton--secundario" onClick={cerrar}>Cancelar</button>
            <button type="submit" className="boton" disabled={estado === 'enviando'}>
              {estado === 'enviando' ? <><LoaderCircle size={14} className="gira-siempre" aria-hidden="true" /> Enviando…</> : estado === 'error' ? 'Reintentar' : 'Enviar'}
            </button>
          </div>
        </form>
      )}
    </dialog>
  )
}
