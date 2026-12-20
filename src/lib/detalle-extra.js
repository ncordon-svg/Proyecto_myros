// Contenido extra de las fichas de detalle (Figma, página «Reeplanteamiento fichas»):
// «Lo que querrás saber» y los medios (vídeo e imágenes). Una ficha sin medios
// se muestra en la versión «Sin medios»; con poca información, en la «Breve».

const v = (titulo, detalle) => ({ tipo: 'video', titulo, detalle })
const i = (titulo, detalle) => ({ tipo: 'imagen', titulo, detalle })

export const EXTRA = {
  'identidad-de-genero': {
    saber: [
      ['¿Puede ofender?', 'No. Es el término neutro y recomendado; evita «sexo psicológico».'],
      ['¿Cómo lo digo?', '«Mi identidad de género es…» o nombrarla: «soy una mujer trans».'],
      ['¿Es lo mismo que orientación?', 'No. La identidad es quién eres; la orientación, quién te atrae.'],
      ['¿Hace falta transicionar?', 'No. La identidad no depende de cambios médicos ni legales.'],
      ['¿Desde qué edad?', 'Puede expresarse en la infancia; no hay una edad fija.'],
      ['¿Dónde aparece en la ley?', 'En la Ley 4/2023, como base del cambio registral.'],
    ],
    principal: v('Qué es la identidad de género, explicado en tres minutos', '3:12 · Subtítulos · Lengua de signos'),
    grupos: [
      { id: 'en-contexto', titulo: 'Míralo en contexto', items: [v('En la consulta médica', '0:45 · Ejemplo de uso'), v('En el instituto', '0:38 · Ejemplo de uso'), v('Al presentarte a alguien', '0:30 · Ejemplo de uso')] },
      { id: 'en-imagenes', titulo: 'En imágenes', items: [i('Sexo asignado, identidad y expresión: tres capas distintas', 'Ilustración'), i('La identidad no depende del aspecto', 'Ilustración'), i('Cómo preguntar por los pronombres', 'Infografía')] },
    ],
  },
  'cambio-de-nombre-y-sexo-en-el-dni': {
    saber: [
      ['¿Me afecta?', 'Si tienes 16 años o más, o de 12 a 16 con autorización judicial.'],
      ['¿Cuánto cuesta?', 'El trámite es gratuito; renovar el DNI tiene la tasa habitual.'],
      ['¿Cuánto tarda?', 'De 1 a 6 meses, con una segunda comparecencia a los 3 meses.'],
      ['¿Dónde se hace?', 'En el Registro Civil de tu domicilio, con cita previa.'],
      ['¿Y si me lo deniegan?', 'Puedes recurrir ante la Dirección General de Seguridad Jurídica.'],
      ['¿Qué cambia después?', 'DNI, pasaporte, tarjeta sanitaria y títulos, en cadena.'],
    ],
    principal: v('El cambio de nombre y sexo en el DNI, en tres minutos', '3:05 · Subtítulos'),
    grupos: [
      { id: 'necesitas', titulo: 'Lo que vas a necesitar', items: [i('Solicitud del Registro Civil', 'Formulario · PDF'), i('DNI actual y partida de nacimiento', 'Documentación'), i('Cita previa en el Registro', 'Captura de la web')] },
      { id: 'testimonios', titulo: 'Lo cuentan quienes ya lo hicieron', items: [v('Noa: «Fue más fácil de lo que pensaba»', '1:20 · Testimonio'), v('Marc, 16 años, con su madre', '2:05 · Testimonio'), v('Una funcionaria explica el proceso', '1:48 · Entrevista')] },
    ],
  },
  'el-dia-que-cambie-el-dni': {
    saber: [
      ['¿Quién la cuenta?', 'Noa, en primera persona.'],
      ['¿Tiene contenido sensible?', 'Menciona un rechazo familiar, sin entrar en detalle.'],
      ['¿Cómo termina?', 'Con el DNI nuevo y el apoyo de su entorno.'],
      ['¿Qué le ayudó?', 'Una asociación local y su gente cercana.'],
      ['¿Cuánto dura?', '5 minutos de lectura; el audio, 12.'],
      ['¿Puedo contar la mía?', 'Sí, desde «Comparte tu historia».'],
    ],
    grupos: [
      { id: 'galeria', titulo: 'Galería', items: [i('El DNI antiguo y el nuevo', 'Fotografía · Noa'), i('La cola del Registro Civil', 'Fotografía · Noa'), i('La celebración con sus amigas', 'Fotografía · Noa')] },
      { id: 'entrevista', titulo: 'Entrevista completa', items: [v('Noa cuenta su historia', '12:30 · Subtítulos · Transcripción')] },
    ],
  },
  'protocolo-educativo-de-andalucia': {
    saber: [
      ['¿Me sirve?', 'Si estudias, trabajas o tienes hijos en un centro andaluz.'],
      ['¿Está vigente?', 'Sí, comprobado en marzo de 2026.'],
      ['¿Y si no se cumple?', 'Habla con la dirección y, si no, con la Inspección educativa.'],
      ['¿Hace falta diagnóstico?', 'No. Basta con la comunicación de la familia o del alumno.'],
      ['¿Cuándo se aplica?', 'Las medidas se activan sin esperas, desde la comunicación.'],
      ['¿Hay versión fácil?', 'Sí, la guía rápida de 2 páginas.'],
    ],
    grupos: [
      { id: 'vista-previa', titulo: 'Vista previa', items: [i('Página 1 · Objeto y ámbito', 'PDF · 24 páginas'), i('Página 6 · Medidas en el centro', 'PDF'), i('Página 14 · Comunicación con la familia', 'PDF')] },
      { id: 'como-aplicarlo', titulo: 'Cómo aplicarlo', items: [v('Cómo aplicar el protocolo en tu centro', '4:20 · Subtítulos · Para docentes')] },
      { id: 'materiales', titulo: 'Materiales para el aula', items: [i('Cartel para la sala del profesorado', 'Descargable · A3'), i('Guía rápida para tutoras y tutores', 'PDF · 2 páginas'), i('Modelo de comunicación a la familia', 'DOCX')] },
    ],
  },
}

export const VERSIONES = [['completa', 'Completa'], ['sin-medios', 'Sin medios'], ['breve', 'Breve']]

// ?version= elige otra versión; sin ella, todas abren igual (F-13 de la auditoría del 20/12).
export function versionDe(id, pedida) {
  const e = EXTRA[id]
  // Todas las fichas se abren en «Completa»; sin medios se ve igual que «Sin medios».
  return VERSIONES.some(([k]) => k === pedida) ? pedida : 'completa'
}
