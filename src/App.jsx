import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { DatosProvider, UIProvider, useDatos, useUI } from './estado.jsx'
import { Avisos, Barra, Menu } from './componentes/Marco.jsx'
import { PanelDerecho } from './componentes/Panel.jsx'
import { EtiquetaRaton } from './componentes/base.jsx'
import Contacto from './componentes/Contacto.jsx'
import { ErrorCarga } from './componentes/base.jsx'
import Inicio from './paginas/Inicio.jsx'
import Seccion from './paginas/Seccion.jsx'
import Ficha from './paginas/Ficha.jsx'
import Aspecto from './paginas/Aspecto.jsx'
import NoEncontrada from './paginas/NoEncontrada.jsx'

function Cargando() {
  return (
    <div className="pantalla-estado" aria-busy="true" role="status">
      <p className="h3">MYROS</p><p className="peq">Cargando contenidos…</p>
    </div>
  )
}

function SinConexion(reintentar) {
  return (
    <div className="pantalla-estado">
      <p className="h3">MYROS</p>
      <div style={{ maxWidth: 380 }}><ErrorCarga onRetry={reintentar} titulo="No se han podido cargar los contenidos" /></div>
    </div>
  )
}

function Estructura() {
  const { panel, menu, pagina, cerrarPanel } = useUI()
  const store = useDatos()
  // Cada sección tiñe toda la interfaz; Inicio y los aspectos van en verde (General)
  const tema = (!pagina.aspectoId && store.seccion[pagina.seccionId]?.color) || 'verde'
  useEffect(() => { document.body.dataset.tema = tema; document.querySelector('meta[name=theme-color]')?.setAttribute('content', getComputedStyle(document.body).getPropertyValue('--base')) }, [tema])
  const location = useLocation()
  const main = useRef(null)
  const primera = useRef(true)

  // Al cambiar de página: arriba del todo y el foco al contenido (o al ancla de la URL)
  useEffect(() => {
    if (primera.current) { primera.current = false; return }
    const ancla = location.hash && document.getElementById(location.hash.slice(1))
    if (ancla) { ancla.scrollIntoView(); return }
    main.current?.scrollTo(0, 0); window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [location.pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const t = { inicio: 'MYROS', listado: null, ficha: null }[pagina.contexto]
    document.title = pagina.titulo ? `${pagina.titulo} · MYROS` : t || 'MYROS'
  }, [pagina])

  return (
    <div className={`app${menu ? ' app--menu' : ''}${panel.abierto ? ' app--panel' : ''}`} data-tema={tema}>
      <a href="#contenido" className="saltar">Ir al contenido</a>
      <Menu />
      <div className="columna">
        <Barra />
        <div className="cuerpo-app">
          <main id="contenido" ref={main} tabIndex={-1} className="principal" onClick={(e) => {
            // Clic en una zona vacía del contenido: cierra el panel
            if (!panel.abierto || window.getSelection()?.toString()) return
            if (e.target.closest('a, button, input, select, textarea, label, summary, [role="button"], [role="tab"], .card, .medio, .celda')) return
            cerrarPanel()
          }}>
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/aspectos/:id" element={<Aspecto />} />
              <Route path="/:seccion" element={<Seccion />} />
              <Route path="/:seccion/:id" element={<Ficha />} />
              <Route path="*" element={<NoEncontrada />} />
            </Routes>
          </main>
          <PanelDerecho />
        </div>
      </div>
      <Avisos />
      <Contacto />
      <EtiquetaRaton />
    </div>
  )
}

export default function App() {
  return (
    <UIProvider>
      <DatosProvider cargando={<Cargando />} error={SinConexion}>
        <Estructura />
      </DatosProvider>
    </UIProvider>
  )
}
