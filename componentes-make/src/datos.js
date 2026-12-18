// Datos de ejemplo sacados del archivo de Figma (página Patrones, 85:11720).
import { BookOpen, Folder, House, Info, Mail, Users } from 'lucide-react'

// Colores de cada sección (variables de Figma). Los pasos base y fuerte son de marca.
export const PALETA = {
  verde: { base: '#d6ffd7', sup: '#c5f4cb', fuerte: '#003c3d', enf: '#13625c', borde: '#59a88c', oscSup: '#054d4b' },
  azul: { base: '#c3eafe', sup: '#b3e0f8', fuerte: '#163a79', enf: '#1e5ba2', borde: '#509bd5', oscSup: '#19498c' },
  lila: { base: '#e0c5ff', sup: '#d7b8f9', fuerte: '#420b5c', enf: '#642788', borde: '#9d66c8', oscSup: '#511770' },
  amarillo: { base: '#f7f1ce', sup: '#ece4bd', fuerte: '#4a2b03', enf: '#704d1a', borde: '#ac9159', oscSup: '#5b3a0c' },
  rojo: { base: '#ffdcbb', sup: '#fbd0a9', fuerte: '#870000', enf: '#ab3105', borde: '#e07838', oscSup: '#971b02' },
}

// Modo claro: los valores tal cual. Modo oscuro: base y fuerte se invierten.
export function variables(tema, modo) {
  const p = PALETA[tema]
  const v = modo === 'oscuro'
    ? { base: p.fuerte, sup: p.oscSup, fuerte: p.base, enf: p.enf, borde: p.borde, oscSup: p.enf }
    : p
  // Los derivados se recalculan aquí: definidos en :root quedarían fijados al verde
  const mezcla = (pct) => `color-mix(in srgb, ${v.fuerte} ${pct}%, transparent)`
  return {
    '--base': v.base, '--sup': v.sup, '--fuerte': v.fuerte, '--enf': v.enf, '--borde': v.borde, '--osc-sup': v.oscSup,
    '--texto-2': mezcla(85), '--sup-alfa': mezcla(14), '--hover': mezcla(8),
  }
}

export const TEMAS = [
  { id: 'verde', nombre: 'General' },
  { id: 'lila', nombre: 'Personas y voces' },
  { id: 'azul', nombre: 'Glosario Trans' },
  { id: 'amarillo', nombre: 'Información' },
  { id: 'rojo', nombre: 'Recursos' },
]

export const SECCIONES = [
  { id: 'voces', nombre: 'Personas y voces', tema: 'lila', icono: Users },
  { id: 'glosario', nombre: 'Glosario Trans', tema: 'azul', icono: BookOpen },
  { id: 'informacion', nombre: 'Información', tema: 'amarillo', icono: Info },
  { id: 'recursos', nombre: 'Recursos', tema: 'rojo', icono: Folder },
]
export const seccionPorNombre = (n) => SECCIONES.find((s) => s.nombre === n || s.id === n)

// Menú · Sección (6): la entrada activa y el color del menú
export const ENTRADAS_MENU = [
  { id: 'inicio', nombre: 'Inicio', tema: 'verde', icono: House },
  ...SECCIONES,
  { id: 'contacto', nombre: 'Contacto', tema: 'verde', icono: Mail },
]

// Desplegable · Filtro (7), con los recuentos de Figma (06.11)
export const FILTROS = {
  aspecto: { nombre: 'Aspecto', opciones: [['Entender', 42], ['Descubrir', 18], ['Nombrar', 27], ['Nombrar desde fuera', 15], ['Contar', 21], ['Acompañar', 33], ['Derechos', 36], ['Cuerpo y bienestar', 29], ['Espacios', 24], ['Explicar a terceras', 18]] },
  perspectiva: { nombre: 'Perspectiva', opcional: true, opciones: [['Lo vivo yo', 64], ['Acompaño', 48], ['Trabajo con ello', 35], ['Quiero entender', 41]] },
  formato: { nombre: 'Formato', opciones: [['Texto breve', 52], ['Texto largo', 31], ['Guía', 18], ['Vídeo', 9], ['Audio', 7], ['PDF', 14], ['Directorio', 6]] },
  tiempo: { nombre: 'Tiempo de lectura', unico: true, opciones: [['Cualquiera', 118], ['Menos de 3 min', 40], ['De 3 a 10 min', 56], ['Más de 10 min', 23]] },
  momento: { nombre: 'Momento vital', opciones: [['Infancia', 8], ['Adolescencia', 14], ['Juventud', 12], ['Edad adulta', 19], ['Más de 50 años', 5]] },
  tipo: { nombre: 'Tipo de recurso', opciones: [['Web', 22], ['Guía', 14], ['Protocolo', 9], ['Informe', 7], ['Podcast', 5], ['Asociación', 18], ['Servicio', 11], ['Grupo de apoyo', 8]] },
  ambito: { nombre: 'Ámbito geográfico', opciones: [['Estatal', 34], ['Andalucía', 6], ['Cataluña', 9], ['Comunidad de Madrid', 11], ['Comunitat Valenciana', 7], ['País Vasco', 5]] },
}

// Panel · Filtros · Sección (4): qué filtros salen en cada sección, por grupos
export const FILTROS_SECCION = {
  glosario: [['Contexto', ['perspectiva']], ['Formato', ['formato', 'tiempo']], ['Organización', ['aspecto']]],
  informacion: [['Contexto', ['perspectiva', 'ambito']], ['Formato', ['formato', 'tiempo']], ['Organización', ['aspecto']]],
  voces: [['Contexto', ['perspectiva', 'momento']], ['Formato', ['formato', 'tiempo']], ['Organización', ['aspecto']]],
  recursos: [['Contexto', ['perspectiva', 'ambito']], ['Formato', ['tipo', 'formato', 'tiempo']], ['Organización', ['aspecto']]],
}

// Lo que se puede encontrar con el buscador
export const CONTENIDOS = [
  { titulo: 'Disforia de género', seccion: 'glosario' },
  { titulo: 'Disforia social', seccion: 'glosario' },
  { titulo: 'Disforia y salud mental', seccion: 'informacion' },
  { titulo: 'Disforia en la infancia', seccion: 'voces' },
  { titulo: 'Disforia: guía para familias', seccion: 'recursos' },
  { titulo: 'Identidad de género', seccion: 'glosario' },
  { titulo: 'Nombre sentido', seccion: 'glosario' },
  { titulo: 'Transición', seccion: 'glosario' },
  { titulo: 'Pronombres', seccion: 'glosario' },
  { titulo: 'Cambio de nombre y sexo en el DNI', seccion: 'informacion' },
  { titulo: 'Ley 4/2023, paso a paso', seccion: 'informacion' },
  { titulo: 'Nombrar con respeto en el trabajo', seccion: 'informacion' },
  { titulo: 'Chrysallis, familias de menores trans', seccion: 'recursos' },
  { titulo: 'Protocolo educativo de Andalucía', seccion: 'recursos' },
  { titulo: 'Asociaciones cerca de mí', seccion: 'recursos' },
  { titulo: 'Alex: «Me cambié el nombre a los 17»', seccion: 'voces' },
]
export const RECIENTES = [
  { titulo: 'cambio de nombre en el DNI', seccion: 'informacion' },
  { titulo: 'asociaciones en Valencia', seccion: 'recursos' },
  { titulo: 'pronombres', seccion: 'glosario' },
]
export const MAS_BUSCADO = ['Identidad de género', 'Cambio de nombre y sexo en el DNI', 'Pronombres', 'Asociaciones cerca de mí']

export const AVISOS = [
  { fecha: '12 mar', seccion: 'informacion', titulo: 'Nombrar con respeto en el trabajo', nota: 'Tema nuevo con pautas para equipos' },
  { fecha: '03 mar', seccion: 'recursos', titulo: 'Protocolo educativo de Andalucía', nota: 'Enlace y datos comprobados' },
]

export const FUENTES = [
  { titulo: 'Ley 4/2023 para la igualdad real y efectiva de las personas trans', org: 'BOE', fecha: '10/03/2026' },
  { titulo: 'Guía de lenguaje inclusivo', org: 'FELGTBI+', fecha: '02/02/2026' },
  { titulo: 'Informe sobre delitos de odio 2023', org: 'Ministerio del Interior', fecha: '20/02/2026' },
]

// Panel · Información de la página · Página (5)
export const PAGINAS = {
  Tema: {
    anclas: ['Lo esencial', 'Paso a paso', 'Qué dice la ley', 'Preguntas frecuentes', 'Para saber más', 'Fuentes'],
    datos: [['Actualizado', '10/03/2026'], ['Revisado por', 'Colectivo MYROS'], ['Fuentes', '6 oficiales · 3 colectivas'], ['Ámbito', 'Estatal']],
  },
  Término: {
    anclas: ['Definición', 'Cómo se usa', 'No confundir con', 'Términos relacionados', 'Para saber más', 'Fuentes'],
    datos: [['Revisado', '03/2026'], ['Revisado por', 'Colectivo MYROS'], ['Formato', 'Texto breve · 2 min'], ['Fuentes', '2 oficiales']],
  },
  Historia: {
    anclas: ['El relato', 'Lo que le ayudó', 'Más historias', 'Para saber más', 'Fuentes'],
    datos: [['Narra', 'Alex, 17 años'], ['Publicación', 'Seudónimo, con consentimiento'], ['Formato', 'Texto · 6 min'], ['Fuentes', '1 propia']],
  },
  Recurso: {
    anclas: ['Documento', 'A quién le sirve', 'Quién lo publica', 'Para saber más', 'Fuentes'],
    datos: [['Comprobado', '02/2026'], ['Organización', 'Junta de Andalucía'], ['Ámbito', 'Andalucía'], ['Formato', 'PDF · 24 páginas']],
  },
  Aspecto: {
    anclas: ['Lo esencial', 'Glosario Trans', 'Información', 'Personas y voces', 'Recursos'],
    datos: [['Revisado', '03/2026'], ['Revisado por', 'Colectivo MYROS'], ['Fuentes', '5']],
  },
}

export const VISTA_PREVIA = {
  tipo: 'Tema',
  titulo: 'Cambio de nombre y sexo en el DNI',
  entradilla: 'Qué dice la ley, qué papeles hay que llevar y cuánto tarda el trámite.',
  resumen: [
    'Desde 2023 basta con tu declaración, sin informes médicos.',
    'Se pide en el Registro Civil y se ratifica en un plazo de tres meses.',
    'Desde los 16 años puedes hacerlo sin representación.',
  ],
  datos: [['Ámbito', 'Estatal · España'], ['Formato', 'Texto largo'], ['Tiempo de lectura', '8 min'], ['Perspectivas', 'Todas'], ['Revisado', '03/2026']],
  aspectos: ['Derechos', 'Espacios'],
  enlaces: ['Ley 4/2023 · BOE', 'Autodeterminación de género', 'Guía práctica de la Ley 4/2023'],
}

export const LETRAS = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('')
export const LETRAS_CON_TERMINOS = new Set('ABDEGILMNOPRST'.split(''))
