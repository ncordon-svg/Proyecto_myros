// Fichas del catálogo: las mismas que la página Patrones de Figma (uso, propiedades, relaciones y componente).
// Cada propiedad se convierte en un control; «variantes» dibuja la matriz de variantes como en Figma.
import { useState } from 'react'
import { ENTRADAS_MENU, FILTROS, PAGINAS, SECCIONES } from './datos.js'
import {
  Ancla, Avisos, BarraCentral, Boton, BotonIcono, CabeceraGrupo, CabeceraMenu, CampoBusqueda, Casilla, Contacto, CONTEXTOS, Dato,
  Desplegable, EncabezadoPagina, Etiqueta, FilaDesplegable, FiltrosActivos, ICONOS, IndiceAlfabetico, Item, LetraIndice, ListaSugerencias,
  MenuNavegacion, OpcionFiltro, PanelBusqueda, PanelCarga, PanelDerecho, PanelFiltros, PanelFuentes, PanelIndice, PanelInfo, PanelRelacionados, PestanasPanel, Sugerencia, ZonaPanel,
} from './piezas/ui.jsx'

const texto = (k, nombre, def) => ({ k, nombre, tipo: 'texto', def })
const bool = (k, nombre, def = false) => ({ k, nombre, tipo: 'bool', def })
const op = (k, nombre, ops, def = ops[0]) => ({ k, nombre, tipo: 'opciones', ops, def })
const ICONOS_OPS = Object.keys(ICONOS).filter((i) => i !== 'Ninguno')
const SECCIONES_OPS = SECCIONES.map((s) => s.id)
const nombreSeccion = (id) => SECCIONES.find((s) => s.id === id)?.nombre || id

export const GRUPOS = [
  { id: '01', nombre: 'Contenido', texto: 'Etiquetas y datos: las piezas mínimas con las que se describe cualquier ficha.' },
  { id: '02', nombre: 'Navegación', texto: 'Cómo se entra en las secciones y cómo se pasa de un contenido a otro.' },
  { id: '03', nombre: 'Layout', texto: 'La estructura que comparten todas las páginas: barra, encabezado, cabeceras y panel derecho.' },
  { id: '04', nombre: 'Estado', texto: 'Cómo se ve cada pieza según su situación. Son ejemplos: el componente se edita en su ficha.' },
  { id: '05', nombre: 'Feedback', texto: 'Cómo responde la interfaz a lo que hace la persona.' },
  { id: '06', nombre: 'Interacción', texto: 'Las piezas con las que se actúa: botones, controles de selección, búsqueda y filtros.' },
]

// Demostraciones con estado propio (04 y 05)
function DemoEscribir() {
  const [q, setQ] = useState('')
  const [corriendo, setCorriendo] = useState(false)
  const simular = () => {
    if (corriendo) return
    setCorriendo(true); setQ('')
    const palabra = 'disfo'
    palabra.split('').forEach((_, i) => setTimeout(() => { setQ(palabra.slice(0, i + 1)); if (i === palabra.length - 1) setCorriendo(false) }, 260 * (i + 1)))
  }
  return (
    <div className="demo-col" style={{ width: 360 }}>
      <Boton etiqueta={corriendo ? 'Escribiendo…' : 'Simular escritura'} jerarquia="Secundario" estado={corriendo ? 'cargando' : undefined} onClick={simular} />
      <div className="superficie">
        <CampoBusqueda texto={q} onCambio={setQ} />
        {q.trim() ? <ListaSugerencias estado="Sugerencias" consulta={q.trim()} onElegir={setQ} /> : <p className="nota relleno-panel">Escribe o pulsa «Simular escritura»: las sugerencias aparecen desde la primera letra.</p>}
      </div>
    </div>
  )
}

function DemoFiltrosAplicados() {
  const [aplicados, setAplicados] = useState(['Ámbito: Estatal', 'Aspecto: Acompañar'])
  return (
    <div className="demo-fila demo-fila--arriba">
      <div className="superficie" style={{ width: 380 }}><PanelFiltros seccion="informacion" onAplicar={setAplicados} /></div>
      <div className="demo-col" style={{ flex: '1 1 420px', minWidth: 0 }}>
        <p className="nota">Listado: lo aplicado sale aquí al pulsar «Aplicar».</p>
        <FiltrosActivos filtros={aplicados} onQuitar={(f) => setAplicados((l) => l.filter((x) => x !== f))} onLimpiar={() => setAplicados([])} />
        {!aplicados.length && <p className="peq">Sin filtros, la barra desaparece.</p>}
      </div>
    </div>
  )
}

function DemoMenu({ seccion: s, modo }) {
  const [activa, setActiva] = useState(s)
  return <MenuNavegacion key={s + modo} seccion={activa === s ? s : activa} modo={modo} onElegir={setActiva} />
}

export const FICHAS = [
  // 01 · Contenido
  {
    id: '01.1', nombre: 'Etiqueta', nivel: 'Átomo', tema: true,
    uso: 'Nombra un aspecto, un ámbito o un filtro aplicado. Con «Mostrar cerrar» se puede quitar (con ratón, Intro o Espacio).',
    props: [texto('texto', 'Texto', 'Acompañar'), bool('mostrarIcono', 'Mostrar icono'), op('icono', 'Icono', ICONOS_OPS), bool('mostrarCerrar', 'Mostrar cerrar'), op('estilo', 'Estilo', ['Contorno', 'Sólida', 'Sección']), op('seccionId', 'Sección (estilo Sección)', SECCIONES_OPS, 'glosario')],
    relaciones: ['03.6', '06.10', '03.7'],
    render: (p) => <Etiqueta {...p} />,
    variantes: { filas: ['Contorno', 'Sólida', 'Sección'], columnas: [{}, { mostrarIcono: true }, { mostrarCerrar: true }], prop: 'estilo' },
  },
  {
    id: '01.2', nombre: 'Dato', nivel: 'Molécula',
    uso: 'Par clave y valor. Es la fila de la tabla «Datos» del panel y de la vista previa.',
    props: [texto('clave', 'Clave', 'Ámbito'), texto('valor', 'Valor', 'Estatal · España')],
    relaciones: ['03.8', '03.4'],
    render: (p) => <dl className="superficie" style={{ width: 380 }}><Dato {...p} /></dl>,
  },
  // 02 · Navegación
  {
    id: '02.1', nombre: 'Menú de navegación', nivel: 'Patrón',
    uso: 'Da acceso a las cuatro secciones y a Contacto, fijo en el pie. Plegado deja solo los iconos. El color es el de la sección activa. Pulsa una entrada para cambiar de sección.',
    props: [op('seccion', 'Sección', ENTRADAS_MENU.map((e) => e.id)), op('modo', 'Modo', ['Abierto', 'Plegado'])],
    relaciones: ['02.2', '02.3'],
    render: (p) => <DemoMenu {...p} />,
    galeria: () => ENTRADAS_MENU.map((e) => <div key={e.id} className="demo-fila"><MenuNavegacion seccion={e.id} modo="Abierto" alto={420} /><MenuNavegacion seccion={e.id} modo="Plegado" alto={420} /></div>),
  },
  {
    id: '02.2', nombre: 'Cabecera del menú', nivel: 'Molécula',
    uso: 'Marca y botón de plegar o desplegar el menú.',
    props: [op('modo', 'Modo', ['Abierto', 'Plegado'])],
    relaciones: ['06.2', '02.1'],
    render: (p) => <CabeceraMenuDemo {...p} />,
  },
  {
    id: '02.3', nombre: 'Ítem', nivel: 'Molécula',
    uso: 'Cada entrada del menú, con etiqueta y recuento o solo con icono.',
    props: [texto('etiqueta', 'Etiqueta', 'Inicio'), texto('recuento', 'Recuento', '01'), bool('mostrarRecuento', 'Mostrar recuento', true), op('icono', 'Icono', ENTRADAS_MENU.map((e) => e.nombre)), op('modo', 'Modo', ['Abierto', 'Plegado']), op('estado', 'Estado', ['default', 'hover', 'actual'])],
    relaciones: ['02.1'],
    contenedor: 'menu',
    render: (p) => <div style={{ width: p.modo === 'Plegado' ? 48 : 240 }}><Item {...p} icono={ENTRADAS_MENU.find((e) => e.nombre === p.icono)?.icono} /></div>,
    variantes: { filas: ['Abierto', 'Plegado'], columnas: [{ estado: 'default' }, { estado: 'hover' }, { estado: 'actual' }], prop: 'modo' },
  },
  {
    id: '02.4', nombre: 'Ancla', nivel: 'Molécula',
    uso: 'Fila del índice «En esta página». El apartado activo lleva los colores invertidos.',
    props: [texto('orden', 'Orden', '01'), texto('texto', 'Texto', 'Lo esencial'), op('estado', 'Estado', ['default', 'actual', 'foco'])],
    relaciones: ['03.8'],
    render: (p) => <div style={{ width: 240 }}><Ancla {...p} /></div>,
    variantes: { columnas: [{ estado: 'default' }, { estado: 'actual' }, { estado: 'foco' }] },
  },
  {
    id: '02.5', nombre: 'Índice alfabético', nivel: 'Molécula',
    uso: 'Buscador por letra del Glosario Trans. Va fijo bajo la barra central. Pulsar una letra la marca; con el teclado, flechas, Inicio y Fin.',
    props: [op('letras', 'Letras', ['Con términos', 'Todas'])],
    relaciones: ['02.6'],
    render: (p) => <div style={{ width: 'min(100%, 880px)' }}><IndiceAlfabetico key={p.letras} {...p} /></div>,
  },
  {
    id: '02.6', nombre: 'Letra del índice', nivel: 'Átomo',
    uso: 'Celda de una letra. Activa marca la que se está viendo; Sin términos, las que aún no tienen ficha.',
    props: [texto('letra', 'Letra', 'A'), op('estado', 'Estado', ['default', 'hover', 'activa', 'foco', 'sin-terminos'])],
    relaciones: ['02.5'],
    render: (p) => <LetraIndice {...p} />,
    variantes: { columnas: [{ estado: 'default' }, { estado: 'hover' }, { estado: 'activa' }, { estado: 'foco' }, { estado: 'sin-terminos' }] },
  },
  // 03 · Layout
  {
    id: '03.1', nombre: 'Barra central', nivel: 'Organismo', ancho: true,
    uso: 'Barra superior con la miga de pan a todo el ancho. Su extremo derecho es la Zona de panel: las pestañas con el panel abierto o el botón de abrirlo con el panel cerrado. La campana abre los avisos.',
    props: [bool('mostrarAvisos', 'Mostrar avisos', true), bool('mostrarBusqueda', 'Mostrar búsqueda', true), op('panel', 'Panel', ['Cerrado', 'Abierto'])],
    relaciones: ['03.9', '06.2', '03.12'],
    render: (p) => <BarraCentral {...p} />,
  },
  {
    id: '03.2', nombre: 'Encabezado de página', nivel: 'Organismo', ancho: true,
    uso: 'Apertura de cualquier página: contexto, título y una frase que dice qué se va a encontrar. En una ficha añade los metadatos.',
    props: [op('tipo', 'Tipo', ['Sección', 'Ficha']), texto('etiqueta', 'Etiqueta', 'Tema'), texto('titulo', 'Título', 'Glosario Trans'), texto('descripcion', 'Descripción', 'Una ficha por término: definición breve, variantes y fuente.'), texto('meta', 'Meta', 'Texto largo · 8 min · Revisado 03/2026'), bool('mostrarMeta', 'Mostrar meta', true), bool('mostrarEtiqueta', 'Mostrar etiqueta', true)],
    relaciones: [],
    render: (p) => <EncabezadoPagina {...p} />,
  },
  {
    id: '03.3', nombre: 'Cabecera de grupo', nivel: 'Molécula', tema: true,
    uso: 'Separa bloques de contenido. Va de borde a borde y en tono «Fuerte» en página; compacta y en «Énfasis» en el panel.',
    props: [texto('titulo', 'Título', 'Organización'), texto('recuento', 'Recuento', '04'), bool('mostrarRecuento', 'Mostrar recuento'), bool('mostrarIcono', 'Mostrar icono'), op('icono', 'Icono', ICONOS_OPS), op('tono', 'Tono', ['Fuerte', 'Énfasis']), op('tamano', 'Tamaño', ['Página', 'Panel'])],
    relaciones: ['03.6', '03.7', '03.8', '06.8', '03.10'],
    render: (p) => <div style={{ width: p.tamano === 'Panel' ? 380 : 'min(100%, 640px)' }}><CabeceraGrupo {...p} /></div>,
    variantes: { filas: ['Página', 'Panel'], columnas: [{ tono: 'Fuerte' }, { tono: 'Énfasis' }, { tono: 'Fuerte', mostrarRecuento: true, mostrarIcono: true }], prop: 'tamano', ancho: 300 },
  },
  {
    id: '03.4', nombre: 'Panel derecho', nivel: 'Patrón',
    uso: 'Columna de 380 px que empuja el contenido. Lleva solo el contenido de la pestaña activa; las pestañas están arriba, en la barra central. En móvil ocupa toda la pantalla.',
    props: [op('contexto', 'Contexto', ['Vista previa', 'Filtros', 'Información', 'Búsqueda']), op('seccion', 'Sección (filtros)', SECCIONES_OPS, 'informacion')],
    relaciones: ['03.9', '03.6', '03.7', '03.8', '03.10', '03.11'],
    render: (p) => <PanelDerecho {...p} />,
  },
  {
    id: '03.5', nombre: 'Pestañas del panel', nivel: 'Molécula',
    uso: 'Cambia el elemento visible del panel. Cada página muestra solo las pestañas que tienen sentido. Con teclado: Tab entra, las flechas cambian de pestaña.',
    props: [op('contexto', 'Contexto', Object.keys(CONTEXTOS), 'Listado con vista previa'), op('activa', 'Activa', ['busqueda', 'filtros', 'info', 'fuentes']), bool('foco', 'Foco')],
    relaciones: ['06.2', '03.9'],
    render: (p) => <div className="superficie barra-falsa" style={{ width: 380 }}><PestanasPanel key={p.contexto + p.activa} {...p} /></div>,
    galeria: () => Object.keys(CONTEXTOS).map((c) => <div key={c} className="demo-col"><span className="nota">{c}</span><div className="superficie barra-falsa" style={{ width: 380 }}><PestanasPanel contexto={c} /></div></div>),
  },
  {
    id: '03.6', nombre: 'Panel · Búsqueda', nivel: 'Organismo', superficie: 380,
    uso: 'Busca en todo MYROS o en una sección sin salir de la página. Flechas arriba y abajo recorren las sugerencias, Intro elige y Escape borra. Prueba «disfo», «nombre» o una errata como «transicón».',
    props: [op('estado', 'Estado', ['Inicial', 'Escribiendo', 'Sin resultados'])],
    relaciones: ['06.6', '01.1', '06.8', '03.3', '03.4'],
    render: (p) => <PanelBusqueda {...p} />,
  },
  {
    id: '03.7', nombre: 'Panel · Filtros', nivel: 'Organismo', superficie: 380,
    uso: 'Filtros del listado. La sección decide cuáles salen y solo puede haber un desplegable abierto. El pie cambia solo: Vacío (solo botones), Solo aplicados, Con selección (Filtros activos con etiquetas invertidas) y Sin resultados (aviso y Aplicar desactivado). Aplicar va en el oscuro y Limpiar, que vacía lo elegido y lo aplicado, con texto oscuro. Dentro de un filtro las opciones se suman; con cuatro filtros distintos no queda ningún contenido.',
    props: [op('seccion', 'Sección', SECCIONES_OPS, 'informacion')],
    relaciones: ['03.3', '06.11', '01.1', '06.1', '03.4', '06.10'],
    render: (p) => <PanelFiltros {...p} />,
  },
  {
    id: '03.8', nombre: 'Panel · Información de la página', nivel: 'Organismo', superficie: 380,
    uso: 'Dentro de una ficha o de un aspecto: datos y aviso para corregir. El índice está en su propia pestaña (03.14).',
    props: [op('pagina', 'Página', Object.keys(PAGINAS))],
    relaciones: ['03.3', '02.4', '01.2', '06.1', '03.4'],
    render: (p) => <PanelInfo {...p} />,
  },
  {
    id: '03.9', nombre: 'Zona de panel en la barra', nivel: 'Molécula',
    uso: 'Parte derecha de la barra central: botón para abrir el panel o sus pestañas y el botón de cerrar.',
    props: [op('panel', 'Panel', ['Cerrado', 'Abierto']), op('contexto', 'Contexto', Object.keys(CONTEXTOS), 'Ficha')],
    relaciones: ['06.2', '03.5', '03.1', '03.4'],
    render: (p) => <ZonaPanelDemo {...p} />,
  },
  {
    id: '03.10', nombre: 'Panel · Fuentes', nivel: 'Organismo', superficie: 380,
    uso: 'Fuentes de la ficha, de la más reciente a la más antigua. Cada una abre su web de origen.',
    props: [op('estado', 'Estado', ['Con fuentes', 'Sin fuentes'])],
    relaciones: ['03.3', '03.4'],
    render: (p) => <PanelFuentes {...p} />,
  },
  {
    id: '03.11', nombre: 'Panel · Carga y error', nivel: 'Organismo', superficie: 380,
    uso: 'Qué se ve mientras llega el contenido del panel y qué pasa si no llega. «Reintentar» vuelve a cargar; el resto del panel sigue usable.',
    props: [op('contenido', 'Contenido', ['Cargando', 'Error'])],
    relaciones: ['03.3', '06.1', '03.4'],
    render: (p) => <PanelCarga {...p} />,
  },
  {
    id: '03.12', nombre: 'Avisos', nivel: 'Organismo',
    uso: 'Muestra lo último publicado al pulsar la campana de la barra. Escape o la X la cierran. Sin variantes.',
    props: [],
    relaciones: ['03.3', '06.1', '03.1'],
    render: () => <div style={{ width: 360 }}><Avisos /></div>,
  },
  {
    id: '03.13', nombre: 'Contacto', nivel: 'Organismo',
    uso: 'Permite avisar de algo que falta o está mal sin registrarse. Valida un mínimo de 10 caracteres. Formulario y Enviado cambian por variable; Enviando y Error son estados del código.',
    props: [op('estado', 'Estado', ['Formulario', 'Enviado', 'Error']), bool('fallar', 'Simular fallo al enviar')],
    relaciones: ['03.3', '06.1', '02.1', '03.8'],
    render: (p) => <div style={{ width: 'min(100%, 420px)' }}><Contacto key={p.estado + p.fallar} {...p} /></div>,
  },
  {
    id: '03.14', nombre: 'Panel · Índice', nivel: 'Organismo', superficie: 380,
    uso: 'Pestaña «En esta página» de fichas y aspectos: los apartados numerados; el que se está leyendo va resaltado y cada uno lleva a su sitio.',
    props: [op('pagina', 'Página', Object.keys(PAGINAS))],
    relaciones: ['02.4', '03.3', '03.4', '03.5'],
    render: (p) => <PanelIndice {...p} />,
  },
  {
    id: '03.15', nombre: 'Panel · Relacionados', nivel: 'Organismo', superficie: 380,
    uso: 'Pestaña con los contenidos relacionados con la página: título, sección y tipo. Sin relacionados, propone el aspecto completo o la búsqueda.',
    props: [op('estado', 'Estado', ['Con relacionados', 'Sin relacionados'])],
    relaciones: ['03.3', '03.4', '03.5'],
    render: (p) => <PanelRelacionados {...p} />,
  },
  // 04 · Estado
  {
    id: '04.1', nombre: 'Activo y seleccionado', nivel: 'Estado',
    uso: 'Lo elegido lleva los colores invertidos: Activo (pestaña, letra), Actual (ítem, ancla) y Marcado (casilla, radio, opción).',
    props: [], relaciones: ['02.3', '02.4', '03.5', '02.6', '06.3', '06.5'],
    render: () => (
      <div className="demo-fila">
        <div style={{ width: 240 }} className="menu-wrap-plano"><Item etiqueta="Glosario Trans" recuento="02" icono={SECCIONES[1].icono} estado="actual" /></div>
        <div style={{ width: 240 }}><Ancla estado="actual" /></div>
        <LetraIndice letra="D" estado="activa" />
        <Casilla marcada /><Casilla tipo="radio" marcada />
        <div style={{ width: 240 }}><OpcionFiltro marcada opcion="Acompañar" recuento={33} /></div>
      </div>
    ),
  },
  {
    id: '04.2', nombre: 'Deshabilitado', nivel: 'Estado',
    uso: 'La pieza existe, pero ahora no se puede usar. Baja la opacidad al 40 % y no responde al puntero ni al teclado.',
    props: [], relaciones: ['06.1', '06.3', '06.5', '06.6'],
    render: () => (
      <div className="demo-fila">
        <Boton estado="deshabilitado" /><Boton jerarquia="Secundario" estado="deshabilitado" />
        <Casilla estado="deshabilitado" /><Casilla tipo="radio" estado="deshabilitado" />
        <div style={{ width: 240 }}><OpcionFiltro estado="deshabilitado" recuento={0} /></div>
        <div style={{ width: 320 }}><CampoBusqueda estado="deshabilitado" /></div>
      </div>
    ),
  },
  {
    id: '04.3', nombre: 'Vacío y sin resultados', nivel: 'Estado',
    uso: 'Explica que no hay nada y ofrece una salida: corregir la búsqueda o quitar filtros.',
    props: [], relaciones: ['06.8', '03.7'],
    render: () => (
      <div className="demo-fila demo-fila--arriba">
        <div className="superficie" style={{ width: 380 }}><ListaSugerencias estado="Sin resultados" consulta="" /></div>
        <div className="superficie" style={{ width: 'min(100%, 520px)' }}>
          <div className="sin-resultados" role="status"><div><p className="h3">Ningún contenido con estos filtros</p><p className="peq">Quita alguno o límpialos todos para ver más contenidos.</p></div><Boton etiqueta="Limpiar filtros" onClick={() => {}} /></div>
        </div>
      </div>
    ),
  },
  {
    id: '04.4', nombre: 'Plegado y desplegado', nivel: 'Estado',
    uso: 'Qué queda visible cuando una pieza se pliega: el menú deja los iconos y el desplegable, solo su fila con el valor elegido.',
    props: [], relaciones: ['02.1', '06.11'],
    render: () => (
      <div className="demo-fila demo-fila--arriba">
        <MenuNavegacion modo="Plegado" alto={400} /><MenuNavegacion modo="Abierto" alto={400} />
        <div className="superficie" style={{ width: 300 }}><Desplegable filtro="aspecto" /></div>
        <div className="superficie" style={{ width: 300 }}><Desplegable filtro="aspecto" abierto /></div>
      </div>
    ),
  },
  // 05 · Feedback
  {
    id: '05.1', nombre: 'Cargando', nivel: 'Respuesta',
    uso: 'La acción está en marcha. El botón mantiene su ancho, muestra el giro y no se puede volver a pulsar. Pulsa cualquiera para verlo.',
    props: [], relaciones: ['06.1'],
    render: () => <div className="demo-fila"><Boton etiqueta="Aplicar" /><Boton etiqueta="Enviar" jerarquia="Secundario" /><Boton etiqueta="Reintentar" estado="cargando" /></div>,
  },
  {
    id: '05.2', nombre: 'Hover y foco', nivel: 'Respuesta',
    uso: 'Dónde está el puntero y dónde está el teclado. El hover tiñe la superficie; el foco dibuja un doble contorno. Pasa el ratón o recorre con Tab.',
    props: [], relaciones: ['06.1', '06.3', '06.5', '06.9'],
    render: () => (
      <div className="demo-fila">
        <Boton estado="hover" etiqueta="Hover" /><Boton estado="foco" etiqueta="Foco" /><Boton etiqueta="Real: prueba tú" />
        <div style={{ width: 240 }}><OpcionFiltro estado="hover" /></div><div style={{ width: 240 }}><OpcionFiltro estado="foco" /></div>
        <div style={{ width: 240 }}><FilaDesplegable estado="hover" /></div>
      </div>
    ),
  },
  {
    id: '05.3', nombre: 'Respuesta mientras se escribe', nivel: 'Respuesta',
    uso: 'Las sugerencias aparecen desde la primera letra, agrupadas por sección y con la coincidencia en seminegrita.',
    props: [], relaciones: ['06.6', '06.7', '06.8'],
    render: () => <DemoEscribir />,
  },
  {
    id: '05.4', nombre: 'Filtros aplicados', nivel: 'Respuesta',
    uso: 'Lo elegido se ve en el panel y, al aplicar, en la barra del listado. Las dos piezas comparten los mismos valores.',
    props: [], relaciones: ['03.7', '06.10'],
    render: () => <DemoFiltrosAplicados />,
  },
  // 06 · Interacción
  {
    id: '06.1', nombre: 'Botón', nivel: 'Molécula', tema: true,
    uso: 'Acción principal, secundaria o terciaria. Sin acción asignada, al pulsarlo simula 1,5 s de carga.',
    props: [texto('etiqueta', 'Etiqueta', 'Botón'), bool('mostrarIconoInicial', 'Mostrar icono inicial'), op('iconoInicial', 'Icono inicial', ICONOS_OPS, 'Buscar'), bool('mostrarIconoFinal', 'Mostrar icono final'), op('iconoFinal', 'Icono final', ICONOS_OPS, 'Flecha'), op('jerarquia', 'Jerarquía', ['Primario', 'Secundario', 'Terciario']), op('estado', 'Estado', ['default', 'hover', 'foco', 'cargando', 'deshabilitado'])],
    relaciones: ['03.7', '06.8', '06.11', '06.10'],
    render: (p) => <Boton {...p} />,
    variantes: { filas: ['Primario', 'Secundario', 'Terciario'], columnas: ['default', 'hover', 'foco', 'cargando', 'deshabilitado'].map((estado) => ({ estado })), prop: 'jerarquia' },
  },
  {
    id: '06.2', nombre: 'Botón de icono', nivel: 'Átomo', tema: true,
    uso: 'Acción que se entiende solo con un icono, de 32 × 32. Siempre lleva nombre accesible.',
    props: [op('icono', 'Icono', ICONOS_OPS, 'Flecha'), op('fondo', 'Color de fondo', ['Transparente', 'Lleno']), op('trazo', 'Color de trazo', ['Fuerte', 'Base', 'Énfasis', 'Deshabilitado']), op('estado', 'Estado', ['default', 'hover', 'foco'])],
    relaciones: ['02.2', '03.1', '03.9', '03.5', '06.6'],
    render: (p) => <BotonIcono {...p} />,
    variantes: { filas: ['Transparente', 'Lleno'], columnas: ['Fuerte', 'Base', 'Énfasis', 'Deshabilitado'].map((trazo) => ({ trazo })), prop: 'fondo' },
  },
  {
    id: '06.3', nombre: 'Casilla', nivel: 'Átomo', tema: true,
    uso: 'Control para elegir varias opciones a la vez. Espacio la marca o desmarca.',
    props: [bool('marcada', 'Marcada'), op('estado', 'Estado', ['default', 'hover', 'deshabilitado'])],
    relaciones: ['06.5'],
    render: (p) => <Casilla key={String(p.marcada)} {...p} />,
    variantes: { filas: [false, true], columnas: ['default', 'hover', 'deshabilitado'].map((estado) => ({ estado })), prop: 'marcada', etiquetaFila: (v) => (v ? 'Marcada' : 'Sin marcar') },
  },
  {
    id: '06.4', nombre: 'Radio', nivel: 'Átomo', tema: true,
    uso: 'Control de selección única. Las flechas cambian entre opciones del mismo grupo.',
    props: [bool('marcada', 'Marcada'), op('estado', 'Estado', ['default', 'deshabilitado'])],
    relaciones: ['06.5'],
    render: (p) => <Casilla key={String(p.marcada)} tipo="radio" {...p} />,
    variantes: { filas: [false, true], columnas: ['default', 'deshabilitado'].map((estado) => ({ estado, tipo: 'radio' })), prop: 'marcada', etiquetaFila: (v) => (v ? 'Marcada' : 'Sin marcar') },
  },
  {
    id: '06.5', nombre: 'Opción de filtro', nivel: 'Organismo', tema: true,
    uso: 'Opción que se puede marcar dentro de un filtro, con su recuento. Con recuento 0 queda deshabilitada.',
    props: [texto('opcion', 'Opción', 'Opción'), { k: 'recuento', nombre: 'Recuento', tipo: 'numero', def: 24 }, bool('mostrarRecuento', 'Mostrar recuento', true), op('control', 'Control', ['Casilla', 'Radio']), bool('marcada', 'Marcada'), op('estado', 'Estado', ['default', 'hover', 'foco', 'deshabilitado'])],
    relaciones: ['06.3', '06.4', '06.11'],
    render: (p) => <div style={{ width: 300 }}><OpcionFiltro key={String(p.marcada) + p.control} {...p} /></div>,
    variantes: { filas: ['Casilla', 'Radio'], columnas: ['default', 'hover', 'foco', 'deshabilitado'].map((estado) => ({ estado })), prop: 'control', ancho: 220 },
  },
  {
    id: '06.6', nombre: 'Campo de búsqueda', nivel: 'Molécula',
    uso: 'Entrada de búsqueda de MYROS. Busca a la vez en las cuatro secciones. Pulsa «/» en cualquier parte del catálogo para ir al campo; la X lo borra.',
    props: [texto('texto', 'Texto', ''), op('estado', 'Estado', ['default', 'hover', 'foco', 'deshabilitado'])],
    relaciones: ['06.2', '03.6'],
    render: (p) => <div style={{ width: 360 }}><CampoBusqueda {...p} /></div>,
    variantes: { columnas: [{}, { estado: 'foco' }, { texto: 'nombr' }, { estado: 'deshabilitado' }], ancho: 280 },
  },
  {
    id: '06.7', nombre: 'Sugerencia', nivel: 'Molécula',
    uso: 'Fila de resultado mientras se escribe. Lo que coincide va en seminegrita y a la derecha sale su sección.',
    props: [texto('texto', 'Texto', 'Disforia de género'), texto('consulta', 'Coincidencia', 'Disfo'), texto('meta', 'Meta', 'Glosario Trans'), op('estado', 'Estado', ['default', 'hover'])],
    relaciones: ['03.6', '06.8'],
    render: (p) => <div style={{ width: 380 }}><Sugerencia {...p} /></div>,
    variantes: { columnas: [{ estado: 'default' }, { estado: 'hover' }], ancho: 320 },
  },
  {
    id: '06.8', nombre: 'Lista de sugerencias', nivel: 'Organismo', superficie: 380,
    uso: 'Búsquedas recientes, sugerencias agrupadas por sección o mensaje sin resultados con «¿Quisiste decir…?».',
    props: [op('estado', 'Estado', ['Recientes', 'Sugerencias', 'Sin resultados']), texto('consulta', 'Consulta', 'disfo')],
    relaciones: ['03.3', '06.7', '06.1', '03.6'],
    render: (p) => <ListaSugerencias {...p} consulta={p.estado === 'Sin resultados' && p.consulta === 'disfo' ? 'transicón' : p.consulta} />,
    galeria: () => ['Recientes', 'Sugerencias', 'Sin resultados'].map((e) => <div key={e} className="superficie" style={{ width: 340 }}><ListaSugerencias estado={e} consulta={e === 'Sin resultados' ? 'transicón' : 'disfo'} /></div>),
  },
  {
    id: '06.9', nombre: 'Fila desplegable', nivel: 'Organismo', tema: true,
    uso: 'Abre y cierra un filtro y muestra el valor elegido.',
    props: [texto('campo', 'Campo', 'Aspecto'), texto('valor', 'Valor', 'Acompañar'), bool('mostrarValor', 'Mostrar valor'), { k: 'recuento', nombre: 'Recuento', tipo: 'numero', def: 1 }, bool('mostrarRecuento', 'Mostrar recuento'), op('nivel', 'Nivel', ['Filtro', 'Grupo']), bool('abierta', 'Abierta'), op('estado', 'Estado', ['default', 'hover', 'foco'])],
    relaciones: ['06.11'],
    render: (p) => <div style={{ width: 300 }}><FilaDesplegable {...p} /></div>,
    variantes: { filas: [false, true], columnas: ['default', 'hover', 'foco'].map((estado) => ({ estado })), prop: 'abierta', ancho: 240, etiquetaFila: (v) => (v ? 'Abierta' : 'Cerrada') },
  },
  {
    id: '06.10', nombre: 'Filtros activos', nivel: 'Molécula',
    uso: 'Filtros aplicados en un listado. Solo aparece cuando hay alguno. Pulsar una etiqueta la quita; «Limpiar todo» las quita todas. Sin filtros, la barra desaparece.',
    props: [op('seccion', 'Sección', ['Listado', 'Panel'])],
    relaciones: ['01.1', '06.1', '03.7'],
    render: (p) => <div style={{ width: 'min(100%, 640px)' }}><FiltrosActivos {...p} /></div>,
  },
  {
    id: '06.11', nombre: 'Desplegable', nivel: 'Organismo',
    uso: 'Un desplegable por cada filtro de MYROS: comunes (aspecto, perspectiva, formato y tiempo) y propios de sección. Tiempo de lectura es de opción única.',
    props: [op('filtro', 'Filtro', Object.keys(FILTROS)), bool('abierto', 'Abierto', true), bool('mostrarVerMas', 'Mostrar ver más', true), op('estado', 'Estado', ['default', 'hover'])],
    relaciones: ['06.9', '06.5', '06.1', '03.7'],
    render: (p) => <div className="superficie" style={{ width: 300 }}><Desplegable key={p.filtro + p.abierto} {...p} /></div>,
    galeria: () => Object.keys(FILTROS).map((f) => <div key={f} className="superficie" style={{ width: 260 }}><Desplegable filtro={f} abierto mostrarVerMas={false} /></div>),
  },
]

function CabeceraMenuDemo({ modo }) {
  const [m, setM] = useState(modo)
  const [prev, setPrev] = useState(modo)
  if (prev !== modo) { setPrev(modo); setM(modo) }
  return <div className="menu-wrap-plano" style={{ width: m === 'Abierto' ? 240 : 48 }}><CabeceraMenu modo={m} onAlternar={() => setM(m === 'Abierto' ? 'Plegado' : 'Abierto')} /></div>
}

function ZonaPanelDemo({ panel, contexto }) {
  const [p, setP] = useState(panel)
  const [prev, setPrev] = useState(panel)
  if (prev !== panel) { setPrev(panel); setP(panel) }
  return <div className="superficie barra-falsa" style={{ width: p === 'Abierto' ? 380 : 'auto' }}><ZonaPanel panel={p} contexto={contexto} onAbrir={() => setP('Abierto')} onCerrar={() => setP('Cerrado')} /></div>
}

export const nombreDe = (id) => FICHAS.find((f) => f.id === id)?.nombre
export { nombreSeccion }
