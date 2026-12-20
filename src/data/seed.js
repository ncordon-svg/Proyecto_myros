// Datos de ejemplo de MYROS (JTBD-01).
// Única fuente: de aquí salen supabase/seed.sql (npm run seed:sql) y los datos
// locales que usa la app cuando no hay Supabase configurado.
// Los textos vienen del prototipo de Figma; los marcados con «(MYROS)» en la
// documentación son de ejemplo y deben revisarse antes de publicarse de verdad.

export const ambitos = [
  { id: 'espana', nombre: 'Estatal', nivel: 'estatal', padre_id: null },
  { id: 'andalucia', nombre: 'Andalucía', nivel: 'autonomico', padre_id: 'espana' },
  { id: 'cataluna', nombre: 'Cataluña', nivel: 'autonomico', padre_id: 'espana' },
  { id: 'madrid', nombre: 'Comunidad de Madrid', nivel: 'autonomico', padre_id: 'espana' },
  { id: 'valenciana', nombre: 'Comunitat Valenciana', nivel: 'autonomico', padre_id: 'espana' },
  { id: 'pais-vasco', nombre: 'País Vasco', nivel: 'autonomico', padre_id: 'espana' },
]

export const secciones = [
  {
    id: 'voces', nombre: 'Personas y voces', slug: 'personas-y-voces', color: 'lila', tipo_contenido: 'historia', orden: 1,
    descripcion_breve: 'Historias en primera persona.',
    extra: { entradilla: 'Historias en primera persona, contadas por quienes las viven o las acompañan.' },
  },
  {
    id: 'glosario', nombre: 'Glosario Trans', slug: 'glosario-trans', color: 'azul', tipo_contenido: 'termino', orden: 2,
    descripcion_breve: 'Las palabras, explicadas una a una.',
    extra: { entradilla: 'Las palabras para hablar de las realidades trans, explicadas en una frase y con ejemplos.', comparacion_de: 'identidad-de-genero' },
  },
  {
    id: 'informacion', nombre: 'Información', slug: 'informacion', color: 'amarillo', tipo_contenido: 'tema', orden: 3,
    descripcion_breve: 'Temas explicados paso a paso.',
    extra: {
      entradilla: 'Temas explicados en profundidad, con pasos, preguntas frecuentes y fuentes oficiales.',
      grupos: ['Derechos y trámites', 'Entender y nombrar', 'Bienestar y apoyo'],
      preguntas: [
        { pregunta: '¿Necesito un informe médico para cambiar el DNI?', respuesta: 'No. Desde 2023 basta con tu declaración ante el Registro Civil.' },
        { pregunta: '¿Puedo usar mi nombre en clase o en el trabajo sin cambiar el DNI?', respuesta: 'Sí. Puedes pedirlo en documentos internos, listas y correo. Muchos centros y empresas tienen un protocolo.' },
        { pregunta: '¿Tengo que contar que soy trans en una entrevista?', respuesta: 'No. Nadie puede exigírtelo ni usarlo para descartarte.' },
        { pregunta: '¿Qué hago si alguien se equivoca con mis pronombres?', respuesta: 'Puedes corregirlo en el momento o hablarlo después. No tienes que dar explicaciones.' },
      ],
    },
  },
  {
    id: 'recursos', nombre: 'Recursos', slug: 'recursos', color: 'rojo', tipo_contenido: 'recurso', orden: 4,
    descripcion_breve: 'Guías, asociaciones y servicios de España.',
    extra: { entradilla: 'Guías, protocolos, asociaciones y servicios comprobados, con enlace a la fuente original.' },
  },
]

export const aspectos = [
  { id: 'entender', nombre: 'Entender', orden: 1, estado: 'publicado', descripcion_breve: 'Qué significa ser una persona trans y por qué no hay una sola forma de serlo.' },
  { id: 'descubrir', nombre: 'Descubrir', orden: 2, estado: 'borrador', descripcion_breve: 'Cómo darse cuenta y qué hacer con las dudas.' },
  { id: 'nombrar', nombre: 'Nombrar', orden: 3, estado: 'publicado', descripcion_breve: 'Las palabras para hablar de identidad, expresión y orientación, y cómo usarlas con respeto.' },
  { id: 'nombrar-desde-fuera', nombre: 'Nombrar desde fuera', orden: 4, estado: 'borrador', descripcion_breve: 'Cómo hablan de las personas trans los medios y las instituciones.' },
  { id: 'contar', nombre: 'Contar', orden: 5, estado: 'borrador', descripcion_breve: 'Cuándo, a quién y cómo contarlo.' },
  { id: 'acompanar', nombre: 'Acompañar', orden: 6, estado: 'borrador', descripcion_breve: 'Qué hacer cuando alguien cercano lo cuenta.' },
  { id: 'derechos', nombre: 'Derechos', orden: 7, estado: 'publicado', descripcion_breve: 'Ley trans, cambio de nombre y sexo registral, y protección frente a la discriminación.' },
  { id: 'cuerpo', nombre: 'Cuerpo y bienestar', orden: 8, estado: 'borrador', descripcion_breve: 'Salud, cuerpo y bienestar emocional.' },
  { id: 'espacios', nombre: 'Espacios', orden: 9, estado: 'borrador', descripcion_breve: 'Escuela, trabajo y espacios públicos.' },
  { id: 'explicar', nombre: 'Explicar a terceros', orden: 10, estado: 'borrador', descripcion_breve: 'Cómo explicarlo a quien no lo conoce.' },
]

export const perspectivas = [
  { id: 'lo-vivo-yo', nombre: 'Lo vivo yo', descripcion: 'Soy una persona trans o no binaria.', orden: 1 },
  { id: 'acompano', nombre: 'Acompaño', descripcion: 'Familia, pareja o amistades.', orden: 2 },
  { id: 'trabajo-con-ello', nombre: 'Trabajo con ello', descripcion: 'Educación, salud, empresa o servicios.', orden: 3 },
  { id: 'quiero-entender', nombre: 'Quiero entender', descripcion: 'Curiosidad o ganas de aprender.', orden: 4 },
]

export const formatos = [
  { id: 'texto-breve', nombre: 'Texto breve' },
  { id: 'texto-largo', nombre: 'Texto largo' },
  { id: 'texto', nombre: 'Texto' },
  { id: 'audio', nombre: 'Audio' },
  { id: 'texto-audio', nombre: 'Texto y audio' },
  { id: 'pdf', nombre: 'PDF' },
  { id: 'web', nombre: 'Web' },
  { id: 'presencial', nombre: 'Presencial' },
]

export const organizaciones = [
  { id: 'boe', nombre: 'BOE', tipo: 'organismo público', web: 'https://www.boe.es', ambito_id: 'espana' },
  { id: 'mjusticia', nombre: 'Ministerio de Justicia', tipo: 'organismo público', web: 'https://www.mjusticia.gob.es', ambito_id: 'espana' },
  { id: 'oms', nombre: 'OMS', tipo: 'organismo público', web: 'https://www.who.int/es', ambito_id: null },
  { id: 'junta-andalucia', nombre: 'Consejería de Desarrollo Educativo', tipo: 'organismo público', web: 'https://www.juntadeandalucia.es', ambito_id: 'andalucia' },
  { id: 'comunidad-madrid', nombre: 'Comunidad de Madrid', tipo: 'organismo público', web: 'https://www.comunidad.madrid', ambito_id: 'madrid' },
  { id: 'chrysallis', nombre: 'Chrysallis', tipo: 'asociación', web: 'https://chrysallis.org', ambito_id: 'espana' },
  { id: 'felgtbi', nombre: 'FELGTBI+', tipo: 'asociación', web: 'https://felgtbi.org', ambito_id: 'espana' },
  { id: 'triangulo', nombre: 'Fundación Triángulo', tipo: 'asociación', web: 'https://fundaciontriangulo.org', ambito_id: 'espana' },
  { id: 'independiente', nombre: 'Producción independiente', tipo: 'medio', web: null, ambito_id: 'espana' },
  { id: 'myros', nombre: 'Colectivo MYROS', tipo: 'colectivo', web: null, ambito_id: 'espana' },
  { id: 'migualdad', nombre: 'Ministerio de Igualdad', tipo: 'organismo público', web: 'https://www.igualdad.gob.es', ambito_id: 'espana' },
]

export const fuentes = [
  { id: 'ley-4-2023', titulo: 'Ley 4/2023, para la igualdad real y efectiva de las personas trans', organizacion_id: 'boe', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-5366', fecha_consulta: '2026-02-10' },
  { id: 'rectificacion-registral', titulo: 'Rectificación registral de la mención relativa al sexo', organizacion_id: 'mjusticia', url: 'https://www.mjusticia.gob.es', fecha_consulta: '2026-02-10' },
  { id: 'cie-11', titulo: 'Clasificación Internacional de Enfermedades (CIE-11)', organizacion_id: 'oms', url: 'https://icd.who.int/es', fecha_consulta: '2026-02-10' },
  { id: 'guia-lenguaje-felgtbi', titulo: 'Guía de lenguaje inclusivo', organizacion_id: 'felgtbi', url: 'https://felgtbi.org', fecha_consulta: '2026-02-10' },
  { id: 'entrevista-noa', titulo: 'Entrevista a Noa, con seudónimo y consentimiento', organizacion_id: 'myros', url: null, fecha_consulta: '2026-01-15' },
  { id: 'protocolo-andalucia-pdf', titulo: 'Protocolo de actuación sobre identidad de género en el sistema educativo andaluz', organizacion_id: 'junta-andalucia', url: 'https://www.juntadeandalucia.es', fecha_consulta: '2026-03-01' },
  { id: 'web-chrysallis', titulo: 'Web de Chrysallis', organizacion_id: 'chrysallis', url: 'https://chrysallis.org', fecha_consulta: '2026-03-01' },
  { id: 'web-felgtbi', titulo: 'Web de FELGTBI+', organizacion_id: 'felgtbi', url: 'https://felgtbi.org', fecha_consulta: '2026-03-01' },
  { id: 'web-triangulo', titulo: 'Web de Fundación Triángulo', organizacion_id: 'triangulo', url: 'https://fundaciontriangulo.org', fecha_consulta: '2026-02-01' },
  { id: 'web-madrid', titulo: 'Servicio LGTBI de la Comunidad de Madrid', organizacion_id: 'comunidad-madrid', url: 'https://www.comunidad.madrid', fecha_consulta: '2026-02-01' },
]

// Términos del Glosario Trans
const termino = (id, titulo, que_es, aspecto, puntos, variantes, extra = {}) => ({
  id, seccion_id: 'glosario', titulo, que_es, resumen_card: extra.card || que_es, formato_id: 'texto-breve', tiempo_lectura: 2,
  ambito_id: null, fecha_publicacion: extra.fecha || '2026-01-20', fecha_revision: '2026-03-01', destacado: false, recomendado: !!extra.recomendado,
  nota_novedad: extra.nota || null, aspectos: [aspecto, ...(extra.aspectos || [])], perspectivas: [], puntos, fuentes: extra.fuentes || ['ley-4-2023', 'guia-lenguaje-felgtbi'],
  detalle: { variantes, cuerpo: extra.cuerpo || {} },
})

const comparacionTres = [
  { etiqueta: 'Quién soy', titulo: 'Identidad de género', texto: 'La vivencia interna del propio género.', id: 'identidad-de-genero' },
  { etiqueta: 'Cómo me muestro', titulo: 'Expresión de género', texto: 'La ropa, los gestos, la voz o el nombre.', id: 'expresion-de-genero' },
  { etiqueta: 'Quién me atrae', titulo: 'Orientación sexual', texto: 'Por quién se siente atracción.', id: 'orientacion-sexual' },
]

const terminos = [
  termino('identidad-de-genero', 'Identidad de género', 'Vivencia interna e individual del género de cada persona, coincida o no con el asignado al nacer.', 'entender',
    ['Habla de quién es la persona, no de su aspecto.', 'No depende del cuerpo ni de los documentos.'], ['Identidad sexual'], {
      recomendado: true, fuentes: ['ley-4-2023', 'cie-11'],
      cuerpo: {
        usos: { dice: { frase: '«Su identidad de género es la de mujer.»', nota: 'Habla de quién es la persona, sin ponerlo en duda.' }, evita: { frase: '«Se siente mujer.»', nota: 'Suena a opinión. Basta con decir que es mujer.' } },
        apartados: [
          { titulo: 'Cuándo usarlo', texto: 'Para hablar de quién es una persona. No sirve para describir su aspecto ni a quién quiere.' },
          { titulo: 'En la ley', texto: 'La Ley 4/2023 habla de «identidad sexual» con un sentido muy parecido.' },
        ],
        comparacion: comparacionTres,
      },
    }),
  termino('expresion-de-genero', 'Expresión de género', 'Forma de mostrar el género: ropa, gestos, voz o nombre. No define la identidad.', 'entender',
    ['No define la identidad de nadie.', 'Puede cambiar según el momento o el lugar.'], ['Presentación de género'], { cuerpo: { comparacion: comparacionTres } }),
  termino('cisgenero', 'Cisgénero', 'Persona cuya identidad de género coincide con el sexo asignado al nacer.', 'entender',
    ['Es lo contrario de trans, sin juicio de valor.', 'Se abrevia «cis».'], ['Cis']),
  termino('orientacion-sexual', 'Orientación sexual', 'Quién te atrae. Es independiente de la identidad de género.', 'entender',
    ['Una persona trans puede ser hetero, gay, lesbiana, bi u otra.', 'Cambiar de género en el registro no cambia quién te atrae.'], ['Orientación'], { cuerpo: { comparacion: comparacionTres } }),
  termino('drag', 'Drag', 'Expresión artística que juega con el género en escena. No indica la identidad de quien actúa.', 'entender',
    ['Es una actuación, no una identidad.', 'La practican personas de cualquier género.'], ['Drag queen', 'drag king']),
  termino('no-binarie', 'No binarie', 'Persona cuya identidad no es solo de hombre ni solo de mujer.', 'descubrir',
    ['Es una identidad en sí misma, no una fase.', 'Muchas personas no binarias usan «elle», pero no todas.'], ['No binario', 'no binaria', 'NB'],
    { fecha: '2026-03-09', nota: 'Definición ampliada, con las variantes más usadas.', aspectos: ['entender'] }),
  termino('nombre-sentido', 'Nombre sentido', 'Nombre con el que una persona se identifica y quiere que la llamen, figure o no en el DNI.', 'nombrar',
    ['Es el nombre de verdad de la persona.', 'Se usa aunque no figure en el DNI.'], ['Nombre elegido'], {
      cuerpo: {
        usos: { dice: { frase: '«¿Cómo te llamas?»', nota: 'El nombre que te diga es el suyo, sin añadir nada más.' }, evita: { frase: '«¿Y tu nombre de verdad?»', nota: 'Su nombre de verdad es el que usa.' } },
        apartados: [
          { titulo: 'En los formularios', texto: 'Si el sistema solo admite el nombre legal, añade un campo para el nombre elegido y muéstralo en listas y correos.' },
          { titulo: 'Si te equivocas', texto: 'Corrige, pide perdón en breve y sigue. Alargar la disculpa pone el foco en ti.' },
        ],
        comparacion: [
          { etiqueta: 'Cómo me llamo', titulo: 'Nombre sentido', texto: 'El nombre con el que me identifico.', id: 'nombre-sentido' },
          { etiqueta: 'Qué nombre ya no uso', titulo: 'Deadname', texto: 'El nombre anterior. No se dice sin permiso.', id: 'deadname' },
          { etiqueta: 'Cómo hablan de mí', titulo: 'Pronombres', texto: 'Él, ella, elle: se usan los que pida cada persona.', id: 'pronombres' },
        ],
      },
    }),
  termino('pronombres', 'Pronombres', 'Palabras con las que nos referimos a alguien, como él, ella o elle. Se usan las que pida cada persona.', 'nombrar',
    ['Se usan los que pida cada persona.', 'Si no los sabes, pregunta o usa su nombre.'], ['Él, ella, elle']),
  termino('deadname', 'Deadname', 'Nombre anterior de una persona trans, que ya no usa. Decirlo sin su permiso puede hacer daño.', 'nombrar',
    ['Decirlo sin permiso puede hacer daño y exponer a la persona.', 'En castellano también se dice «necrónimo».'], ['Necrónimo', 'nombre muerto']),
  termino('lenguaje-inclusivo', 'Lenguaje inclusivo', 'Formas de hablar y escribir que no dan por hecho el género de nadie.', 'nombrar',
    ['«Alumnado» o «quien participe» suelen bastar.', 'Si una persona pide «elle», se usa al hablar de ella.'], ['Lenguaje no sexista']),
  termino('malgenerizar', 'Malgenerizar', 'Tratar a una persona con un género que no es el suyo, queriendo o sin querer.', 'nombrar',
    ['Si te pasa, corrige en breve y sigue.', 'Hacerlo a propósito es una falta de respeto.'], ['Misgendering']),
  termino('autodeterminacion-de-genero', 'Autodeterminación de género', 'Derecho a decidir la propia identidad y registrarla sin informes médicos ni psicológicos.', 'derechos',
    ['La reconoce en España la Ley 4/2023.', 'Basta con la declaración de la persona.'], ['Autodeterminación']),
  termino('derecho-a-la-identidad', 'Derecho a la identidad', 'Derecho a que tu nombre y tu género se reconozcan en los documentos y en el trato.', 'derechos',
    ['Incluye documentos oficiales y trato diario.', 'Se protege también en el trabajo y en la escuela.'], []),
  termino('discriminacion', 'Discriminación', 'Trato desigual por la identidad o la expresión de género. La ley lo prohíbe.', 'derechos',
    ['Puede ser directa o indirecta.', 'Se puede denunciar y la ley prevé sanciones.'], ['Transfobia']),
  termino('disforia-de-genero', 'Disforia de género', 'Malestar que puede aparecer cuando el género asignado al nacer no coincide con la identidad.', 'cuerpo',
    ['No todas las personas trans la sienten.', 'Ser trans no es una enfermedad ni un trastorno.'], ['Disforia'], { fuentes: ['cie-11'] }),
  termino('euforia-de-genero', 'Euforia de género', 'Bienestar que se siente cuando el entorno, el cuerpo o el trato encajan con la identidad.', 'cuerpo',
    ['Puede venir de algo pequeño, como oír tu nombre.', 'Ayuda a entenderse sin partir del malestar.'], ['Euforia']),
  termino('intersexualidad', 'Intersexualidad', 'Variaciones corporales que no encajan en la idea habitual de cuerpo masculino o femenino.', 'cuerpo',
    ['Habla del cuerpo, no de la identidad.', 'Una persona intersexual puede ser trans o no serlo.'], ['Intersex']),
  termino('passing', 'Passing', 'Que otras personas lean a alguien con su género sin saber que es trans.', 'espacios',
    ['No es una meta obligatoria ni mide nada.', 'Puede dar seguridad, pero también cansar.'], ['Pasar']),
  // Términos añadidos el 20/12/2026 para que todos los aspectos, también los que están en preparación, tengan al menos dos
  termino('cuestionamiento', 'Cuestionamiento', 'Etapa en la que una persona se pregunta por su identidad de género sin tener todavía una respuesta.', 'descubrir',
    ['No hay plazo ni obligación de llegar a una etiqueta.', 'Puede acabar en cualquier identidad, también cis.'], ['En cuestionamiento', 'Questioning']),
  termino('genero-fluido', 'Género fluido', 'Identidad de género que va cambiando con el tiempo entre distintas identidades.', 'descubrir',
    ['Es una identidad válida, aunque lo que se siente varíe.', 'Muchas personas de género fluido se consideran no binarias.'], ['Genderfluid'], { aspectos: ['entender'] }),
  termino('persona-trans', 'Persona trans', 'Persona cuya identidad de género no coincide con el sexo asignado al nacer. Es un término paraguas.', 'nombrar-desde-fuera',
    ['«Trans» es un adjetivo: se dice «una persona trans», no «un trans».', 'Incluye identidades binarias y no binarias.'], ['Trans', 'Transgénero'], { aspectos: ['entender'] }),
  termino('transexual', 'Transexual', 'Término antiguo, de origen médico, para las personas trans que modifican su cuerpo. Hoy se prefiere «trans».', 'nombrar-desde-fuera',
    ['Algunas personas lo usan para sí mismas, y se respeta.', 'En medios e instituciones conviene decir «persona trans».'], ['Transexualidad']),
  termino('sexo-asignado-al-nacer', 'Sexo asignado al nacer', 'Sexo que se anota al nacer según el aspecto del cuerpo. No siempre coincide con la identidad.', 'nombrar-desde-fuera',
    ['Se dice «asignado» porque lo decide otra persona.', 'Es preferible a «nacido hombre» o «nacida mujer».'], ['Género asignado al nacer'], { aspectos: ['entender'] }),
  termino('salir-del-armario', 'Salir del armario', 'Contar a otras personas la propia identidad de género u orientación.', 'contar',
    ['Lo decide cada persona: cuándo, a quién y cómo.', 'No se hace una sola vez: se repite en cada entorno nuevo.'], ['Contarlo', 'Coming out']),
  termino('outing', 'Outing', 'Revelar la identidad de género u orientación de otra persona sin su permiso.', 'contar',
    ['Puede ponerla en riesgo en casa, en el trabajo o en la escuela.', 'Si alguien te lo cuenta, pregúntale quién más lo sabe.'], ['Sacar del armario'], { aspectos: ['acompanar'] }),
  termino('persona-aliada', 'Persona aliada', 'Persona que no es trans y apoya de forma activa los derechos y el bienestar de las personas trans.', 'acompanar',
    ['Se demuestra con hechos, no con la etiqueta.', 'Escucha y deja el protagonismo a las personas trans.'], ['Aliado', 'aliada', 'aliade'], { aspectos: ['explicar'] }),
  termino('red-de-apoyo', 'Red de apoyo', 'Personas y espacios de confianza a los que acudir: familia, amistades, asociaciones o profesionales.', 'acompanar',
    ['Las asociaciones también acompañan a las familias.', 'Ayuda a no vivirlo en soledad.'], ['Apoyo']),
  termino('espacio-seguro', 'Espacio seguro', 'Lugar donde una persona puede mostrar su identidad sin miedo a burlas, agresiones ni preguntas fuera de lugar.', 'espacios',
    ['Lo construyen las normas y las personas, no un cartel.', 'Puede ser un aula, un grupo o una asociación.'], ['Safe space']),
  termino('persona-de-referencia', 'Persona de referencia', 'Profesional del centro educativo que acompaña al alumnado trans y coordina las medidas que se toman.', 'espacios',
    ['La recogen protocolos educativos como el de Andalucía.', 'Es el primer contacto para resolver dudas o problemas.'], ['Persona referente'], { fuentes: ['protocolo-andalucia-pdf'] }),
  termino('binarismo-de-genero', 'Binarismo de género', 'Idea de que solo existen dos géneros, hombre y mujer, opuestos y fijos.', 'explicar',
    ['Deja fuera a las personas no binarias.', 'Está presente en muchos formularios, baños y normas.'], ['Binarismo'], { aspectos: ['entender'] }),
  termino('estereotipo-de-genero', 'Estereotipo de género', 'Idea fija sobre cómo deben ser, vestir o comportarse los hombres y las mujeres.', 'explicar',
    ['Confunde la expresión con la identidad.', 'Afecta a todo el mundo, sea trans o no.'], ['Rol de género']),
  // Términos añadidos el 20/12/2026 (2.ª ampliación): cuerpo y salud, identidades, derechos, espacios y comunidad
  termino('transicion', 'Transición', 'Cambios que una persona trans hace para vivir de acuerdo con su identidad: sociales, legales, médicos o ninguno.', 'entender',
    ['No hay un orden ni una meta fija: cada persona elige qué pasos dar.', 'No hace falta ningún cambio médico para ser trans.'], ['Proceso de transición'], { aspectos: ['cuerpo'] }),
  termino('transicion-social', 'Transición social', 'Cambiar cómo te presentas y cómo te tratan: nombre, pronombres, ropa o peinado.', 'contar',
    ['Suele ser el primer paso, y a veces el único.', 'No necesita permisos médicos ni cambios en el DNI.'], [], { aspectos: ['entender'] }),
  termino('hombre-trans', 'Hombre trans', 'Hombre al que se le asignó el sexo femenino al nacer.', 'nombrar',
    ['Es un hombre: «trans» solo añade información.', 'Se usa el masculino al hablar de él.'], ['Chico trans'], { aspectos: ['entender'] }),
  termino('mujer-trans', 'Mujer trans', 'Mujer a la que se le asignó el sexo masculino al nacer.', 'nombrar',
    ['Es una mujer: «trans» solo añade información.', 'Se usa el femenino al hablar de ella.'], ['Chica trans'], { aspectos: ['entender'] }),
  termino('transmasculino', 'Transmasculino', 'Persona asignada mujer al nacer que se identifica con lo masculino, sea hombre o no binaria.', 'nombrar',
    ['Es más amplio que «hombre trans».', 'Existe también «transfemenino», con el sentido contrario.'], ['Transmasculine', 'transfemenino']),
  termino('agenero', 'Agénero', 'Persona que no se identifica con ningún género.', 'descubrir',
    ['Suele considerarse una identidad no binaria.', 'Cada persona decide qué pronombres usar.'], ['Agender', 'sin género'], { aspectos: ['entender'] }),
  termino('bigenero', 'Bigénero', 'Persona que se identifica con dos géneros, a la vez o en distintos momentos.', 'descubrir',
    ['Suele considerarse una identidad no binaria.', 'No es lo mismo que género fluido, aunque se parecen.'], ['Bigender']),
  termino('binder', 'Binder', 'Prenda de compresión que aplana el pecho para que la silueta encaje con la identidad.', 'cuerpo',
    ['Conviene usar la talla correcta, descansar y no dormir con él.', 'No se recomiendan vendas ni cinta de embalar: pueden dañar la piel y las costillas.'], ['Faja de compresión', 'compresor de pecho'], {
      fuentes: ['web-felgtbi'],
      cuerpo: { apartados: [
        { titulo: 'Para usarlo con seguridad', texto: 'Elige tu talla, no lo lleves más de unas ocho horas seguidas y quítatelo para dormir o hacer deporte intenso. Si notas dolor o te cuesta respirar, quítatelo.' },
        { titulo: 'Por qué importa', texto: 'Para muchas personas transmasculinas y no binarias reduce el malestar y da seguridad al salir a la calle.' },
      ] },
    }),
  termino('tucking', 'Tucking', 'Técnica para colocar los genitales de forma que no se marquen en la ropa.', 'cuerpo',
    ['Existen prendas pensadas para ello, como el gaff.', 'Conviene hacer pausas para no dañar la piel.'], ['Gaff'], { fuentes: ['web-felgtbi'] }),
  termino('packer', 'Packer', 'Prótesis que da volumen en la entrepierna.', 'cuerpo',
    ['Algunos modelos permiten orinar de pie.', 'Es opcional: cada persona decide si le ayuda.'], ['Prótesis de entrepierna'], { fuentes: ['web-felgtbi'] }),
  termino('terapia-hormonal', 'Terapia hormonal', 'Tratamiento con hormonas para que el cuerpo desarrolle rasgos más acordes con la identidad.', 'cuerpo',
    ['Se hace con seguimiento médico y análisis periódicos.', 'No es obligatoria para ser trans ni para cambiar el DNI.'], ['Tratamiento hormonal', 'THS', 'hormonación'], {
      fuentes: ['web-felgtbi'],
      cuerpo: { apartados: [
        { titulo: 'En España', texto: 'La sanidad pública la ofrece en todas las comunidades, pero el circuito y los tiempos de espera cambian de una a otra.' },
        { titulo: 'Lo que no hace', texto: 'No cambia la identidad de nadie: acompaña a una identidad que ya existe.' },
      ] },
    }),
  termino('bloqueadores-de-la-pubertad', 'Bloqueadores de la pubertad', 'Medicación que pausa los cambios de la pubertad en menores trans mientras se acompaña su proceso.', 'cuerpo',
    ['Solo se usan con un equipo médico especializado.', 'Dan tiempo antes de tomar otras decisiones.'], ['Bloqueadores hormonales'], { fuentes: ['web-chrysallis'], aspectos: ['acompanar'] }),
  termino('cirugia-de-afirmacion-de-genero', 'Cirugía de afirmación de género', 'Operaciones que modifican el cuerpo para que encaje con la identidad. Son opcionales.', 'cuerpo',
    ['Muchas personas trans no se operan, y no por eso son menos trans.', 'Antes se decía «cirugía de reasignación de sexo».'], ['Cirugía de reasignación', 'cirugía de confirmación'], { fuentes: ['web-felgtbi'] }),
  termino('mastectomia', 'Mastectomía', 'Cirugía que retira el tejido mamario y da forma masculina o plana al pecho.', 'cuerpo',
    ['En personas trans se llama también masculinización torácica.', 'Se puede hacer en la sanidad pública, con listas de espera que varían.'], ['Masculinización torácica', 'top surgery'], { fuentes: ['web-felgtbi'] }),
  termino('mamoplastia-de-aumento', 'Mamoplastia de aumento', 'Cirugía que aumenta el volumen del pecho con implantes.', 'cuerpo',
    ['Suele plantearse después de un tiempo de terapia hormonal.', 'Es opcional, como el resto de cirugías.'], ['Implantes de pecho'], { fuentes: ['web-felgtbi'] }),
  termino('cirugia-genital', 'Cirugía genital', 'Operaciones que modifican los genitales: vaginoplastia, faloplastia o metoidioplastia.', 'cuerpo',
    ['Es una decisión personal y no la hacen todas las personas trans.', 'Preguntar a alguien por sus genitales es una falta de respeto.'], ['Vaginoplastia', 'faloplastia', 'metoidioplastia'], { fuentes: ['web-felgtbi'] }),
  termino('feminizacion-facial', 'Feminización facial', 'Conjunto de cirugías que suavizan rasgos de la cara, como la frente, la mandíbula o la nariz.', 'cuerpo',
    ['Muchas veces no está cubierta por la sanidad pública.', 'Es opcional, como el resto de cirugías.'], ['FFS'], { fuentes: ['web-felgtbi'] }),
  termino('terapia-de-voz', 'Terapia de voz', 'Trabajo con logopedia para que la voz encaje mejor con la identidad.', 'cuerpo',
    ['Trabaja tono, resonancia y entonación.', 'Algunas personas la combinan con hormonas o cirugía de cuerdas vocales.'], ['Logopedia de voz', 'feminización de la voz']),
  termino('preservacion-de-la-fertilidad', 'Preservación de la fertilidad', 'Guardar óvulos o esperma antes de tratamientos que pueden afectar a la fertilidad.', 'cuerpo',
    ['Conviene hablarlo antes de empezar hormonas o cirugías.', 'La sanidad pública lo ofrece en algunos casos.'], ['Congelación de óvulos', 'congelación de esperma'], { fuentes: ['web-felgtbi'] }),
  termino('unidad-de-identidad-de-genero', 'Unidad de identidad de género', 'Servicio hospitalario especializado en la atención sanitaria a personas trans.', 'cuerpo',
    ['Existen en varias comunidades autónomas.', 'Algunas comunidades atienden ya desde la atención primaria.'], ['UIG', 'UTIG'], { aspectos: ['derechos'] }),
  termino('estres-de-minoria', 'Estrés de minoría', 'Desgaste que produce vivir con rechazo, discriminación o miedo a sufrirlos.', 'cuerpo',
    ['Explica parte del malestar que viven muchas personas trans.', 'El apoyo del entorno lo reduce.'], [], { aspectos: ['explicar'] }),
  termino('detransicion', 'Detransición', 'Interrumpir o revertir una transición.', 'cuerpo',
    ['Los motivos son variados, y a menudo externos: rechazo, falta de apoyo o barreras médicas.', 'Merece el mismo respeto y acompañamiento que cualquier otra decisión.'], ['Retransición'], { aspectos: ['entender'] }),
  termino('despatologizacion', 'Despatologización', 'Dejar de tratar la identidad trans como una enfermedad.', 'explicar',
    ['La OMS sacó la identidad trans de los trastornos mentales en la CIE-11.', 'En España, la Ley 4/2023 eliminó los informes médicos para cambiar el DNI.'], [], { fuentes: ['cie-11', 'ley-4-2023'], aspectos: ['derechos'] }),
  termino('rectificacion-registral', 'Rectificación registral', 'Cambio de la mención del sexo y del nombre en el Registro Civil.', 'derechos',
    ['Se pide con una declaración en el Registro Civil y se ratifica en un plazo de tres meses.', 'Desde los 16 años se pide sin representantes.'], ['Cambio registral'], { fuentes: ['ley-4-2023', 'rectificacion-registral'] }),
  termino('terapias-de-conversion', 'Terapias de conversión', 'Prácticas que intentan cambiar la identidad de género o la orientación de una persona.', 'derechos',
    ['Causan daño y no funcionan.', 'La Ley 4/2023 las prohíbe y prevé sanciones.'], ['Terapias de reconversión'], { fuentes: ['ley-4-2023'] }),
  termino('delito-de-odio', 'Delito de odio', 'Delito cometido por rechazo a la identidad, la orientación u otra característica de la víctima.', 'derechos',
    ['Se puede denunciar ante la policía o la fiscalía.', 'Las asociaciones LGTBI acompañan en la denuncia.'], ['Agresión LGTBIfóbica'], { fuentes: ['web-felgtbi'] }),
  termino('bano-inclusivo', 'Baño inclusivo', 'Aseo que puede usar cualquier persona, sin separar por género.', 'espacios',
    ['Evita situaciones incómodas o de riesgo.', 'También sirve a familias y personas con acompañante.'], ['Aseo mixto', 'aseo neutro']),
  termino('acoso-escolar-lgtbifobico', 'Acoso escolar LGTBIfóbico', 'Acoso en el centro educativo por la identidad, la expresión o la orientación.', 'espacios',
    ['Los centros tienen la obligación de actuar.', 'Los protocolos educativos recogen cómo hacerlo.'], ['Bullying LGTBIfóbico'], { fuentes: ['protocolo-andalucia-pdf'], aspectos: ['derechos'] }),
  termino('cisnormatividad', 'Cisnormatividad', 'Dar por hecho que todas las personas son cis y organizar el mundo a partir de esa idea.', 'explicar',
    ['Se ve en formularios, baños o preguntas que no dejan sitio a las personas trans.', 'Suele pasar sin mala intención.'], ['Cissexismo'], { aspectos: ['entender'] }),
  termino('lgtbi', 'LGTBI', 'Siglas de lesbianas, gais, trans, bisexuales e intersexuales.', 'nombrar-desde-fuera',
    ['A veces se añaden letras o el signo +.', 'La T es la de las personas trans.'], ['LGTBI+', 'LGBTIQ+'], { aspectos: ['explicar'] }),
  termino('dia-de-la-visibilidad-trans', 'Día de la Visibilidad Trans', 'Jornada del 31 de marzo para celebrar a las personas trans y reclamar sus derechos.', 'explicar',
    ['El 20 de noviembre es el Día de la Memoria Trans, por las personas asesinadas.', 'Son buenos momentos para hablar del tema en clase o en el trabajo.'], ['TDoV', 'Día de la Memoria Trans']),
]

// Temas de Información
const tema = (id, titulo, que_es, resumen_card, aspectos, perspectivas, tiempo, grupo, puntos, extra = {}) => ({
  id, seccion_id: 'informacion', titulo, que_es, resumen_card, formato_id: extra.formato || 'texto-largo', tiempo_lectura: tiempo,
  ambito_id: 'espana', fecha_publicacion: extra.fecha || '2026-02-01', fecha_revision: '2026-03-01', destacado: !!extra.destacado, recomendado: !!extra.recomendado,
  nota_novedad: extra.nota || null, aspectos, perspectivas, puntos, fuentes: extra.fuentes || ['ley-4-2023'],
  detalle: { grupo, pasos: extra.pasos || [], preguntas_frecuentes: extra.preguntas || [], desarrollo: extra.desarrollo || [] },
})

const temas = [
  tema('cambio-de-nombre-y-sexo-en-el-dni', 'Cambio de nombre y sexo en el DNI',
    'Qué dice la ley, qué pasos hay que dar y cuánto tarda el trámite para que tu nombre y tu sexo registral coincidan con quien eres.',
    'Qué necesitas, dónde se hace y cuánto tarda, paso a paso.', ['derechos', 'nombrar'], [], 9, 'Derechos y trámites', [
      { texto: 'Desde 2023 basta con tu declaración para registrar tu nombre y tu sexo: sin informes ni tratamientos.', enlace: 'nombre-sentido' },
      { texto: 'Se solicita en el Registro Civil y hay que ratificarlo en un plazo de tres meses.' },
      { texto: 'A partir de los 16 años puedes pedirlo sin representantes; con 14 y 15, con su asistencia.' },
      { texto: 'Después actualizas DNI, pasaporte, tarjeta sanitaria y otros documentos.', enlace: 'el-dia-que-cambie-el-dni' },
    ], {
      destacado: true, fecha: '2026-03-02', nota: 'Plazos revisados con la fuente oficial.', fuentes: ['ley-4-2023', 'rectificacion-registral'],
      pasos: [
        { titulo: 'Reúne los papeles', plazo: 'Antes de ir', texto: 'Necesitas tu DNI en vigor y pedir cita en el Registro Civil de tu domicilio.' },
        { titulo: 'Presenta la solicitud', plazo: 'El primer día', texto: 'Rellenas el formulario en el Registro Civil con el sexo registral y el nombre que quieres. Puedes ir con alguien de confianza.' },
        { titulo: 'Ratifica tu decisión', plazo: 'Antes de 3 meses', texto: 'El Registro te cita de nuevo para confirmar la solicitud. Es una firma: nadie te pide que te expliques.' },
        { titulo: 'Recibe la resolución', plazo: 'Hasta 1 mes más', texto: 'Cuando el cambio conste en el Registro, pide cita para renovar el DNI. El número sigue siendo el mismo.' },
      ],
      desarrollo: [
        { cabecera: 'Qué dice la ley' },
        { titulo: 'Tu voluntad es suficiente', texto: 'La Ley 4/2023 reconoce la autodeterminación de género: la rectificación registral se basa en la voluntad de la persona, sin informes médicos ni psicológicos.' },
        { edades: [
          { titulo: 'Desde los 16 años', texto: 'Puedes pedirlo por tu cuenta, sin que nadie te autorice.' },
          { titulo: 'Con 14 o 15 años', texto: 'Puedes pedirlo con la asistencia de tus representantes legales.' },
          { titulo: 'Con 12 o 13 años', texto: 'Hace falta una autorización judicial previa.' },
        ] },
        { titulo: 'Después del registro', texto: 'Con la resolución puedes renovar el DNI y pedir el cambio en el resto de documentos: pasaporte, tarjeta sanitaria, títulos y cuentas.' },
      ],
      preguntas: [
        { pregunta: '¿Puede hacerlo mi hija de 14 años?', respuesta: 'Sí, con la asistencia de sus representantes legales.', perspectiva: 'acompano' },
        { pregunta: '¿Y si quiero volver atrás?', respuesta: 'La ley permite revertir el cambio pasados seis meses desde la resolución, con el mismo procedimiento.', perspectiva: 'lo-vivo-yo' },
        { pregunta: '¿Puedo cambiar solo el nombre?', respuesta: 'Sí. Puedes pedir el cambio de nombre sin cambiar el sexo registral.' },
      ],
    }),
  tema('derechos-en-el-trabajo', 'Derechos en el trabajo', 'Qué protege la ley y qué hacer si no se cumple.', 'Qué protege la ley y qué hacer si no se cumple.',
    ['derechos', 'espacios'], ['lo-vivo-yo', 'trabajo-con-ello'], 7, 'Derechos y trámites', [
      { texto: 'No te pueden despedir ni tratar peor por ser trans.', enlace: 'discriminacion' },
      { texto: 'No tienes que contarlo en una entrevista.' },
      { texto: 'Si hay discriminación, guarda pruebas y pide ayuda a un sindicato o a Inspección de Trabajo.' },
    ]),
  tema('identidad-expresion-y-orientacion', 'Identidad, expresión y orientación', 'Tres conceptos que se confunden a menudo, con ejemplos.', 'Tres conceptos que se confunden a menudo, con ejemplos.',
    ['entender'], [], 5, 'Entender y nombrar', [
      { texto: 'La identidad es quién eres.', enlace: 'identidad-de-genero' },
      { texto: 'La expresión es cómo te muestras.', enlace: 'expresion-de-genero' },
      { texto: 'La orientación es quién te atrae.', enlace: 'orientacion-sexual' },
    ], { formato: 'texto-breve', recomendado: true }),
  tema('nombrar-con-respeto-en-el-trabajo', 'Nombrar con respeto en el trabajo', 'Pautas para equipos, responsables y atención al público.', 'Pautas para equipos, responsables y atención al público.',
    ['nombrar', 'espacios'], ['trabajo-con-ello'], 6, 'Entender y nombrar', [
      { texto: 'Usa el nombre y los pronombres que pida la persona, también cuando no está.', enlace: 'pronombres' },
      { texto: 'Cambia correo, tarjeta y directorio sin esperar al cambio registral.' },
      { texto: 'Si alguien se equivoca, corrige en breve y sigue.', enlace: 'malgenerizar' },
    ], { formato: 'texto-breve', fecha: '2026-03-12', nota: 'Tema nuevo, con pautas para equipos y responsables.', fuentes: ['guia-lenguaje-felgtbi'] }),
  tema('mitos-frecuentes', 'Mitos frecuentes sobre las personas trans', 'Qué hay de cierto en lo que se suele oír.', 'Qué hay de cierto en lo que se suele oír.',
    ['entender', 'explicar'], ['quiero-entender'], 7, 'Entender y nombrar', [
      { texto: 'Ser trans no es una moda: hay personas trans en todas las épocas y culturas.' },
      { texto: 'No es una enfermedad: la OMS dejó de clasificarlo así en 2019.', enlace: 'disforia-de-genero' },
      { texto: 'No todas las personas trans quieren cambiar su cuerpo.' },
    ], { fuentes: ['cie-11'] }),
  tema('atencion-sanitaria-trans', 'Atención sanitaria trans', 'Cómo pedir cita y qué puedes esperar en consulta.', 'Cómo pedir cita y qué puedes esperar en consulta.',
    ['cuerpo'], ['lo-vivo-yo', 'acompano'], 8, 'Bienestar y apoyo', [
      { texto: 'La puerta de entrada suele ser tu centro de salud.' },
      { texto: 'La cartera de servicios cambia según la comunidad autónoma.' },
      { texto: 'Puedes ir con alguien y pedir que usen tu nombre.', enlace: 'nombre-sentido' },
    ]),
  tema('acompanar-en-familia', 'Acompañar en familia', 'Qué ayuda y qué conviene evitar cuando alguien cercano lo cuenta.', 'Qué ayuda y qué conviene evitar cuando alguien cercano lo cuenta.',
    ['acompanar'], ['acompano'], 6, 'Bienestar y apoyo', [
      { texto: 'Escucha antes de preguntar.' },
      { texto: 'No lo cuentes a nadie sin su permiso.' },
      { texto: 'Busca apoyo también para ti.', enlace: 'chrysallis' },
    ], { fuentes: ['web-chrysallis'] }),
  // Temas añadidos el 20/12/2026 (ejemplo MYROS, revisar antes de publicar)
  tema('nombre-en-el-trabajo-sin-cambiar-el-dni', 'Tu nombre en el trabajo sin cambiar el DNI', 'Qué puedes pedir a tu empresa aunque aún no hayas hecho el cambio registral.', 'Qué puedes pedir y a quién, aunque no hayas cambiado el DNI.',
    ['derechos', 'espacios'], ['lo-vivo-yo', 'trabajo-con-ello'], 6, 'Derechos y trámites', [
      { texto: 'Puedes pedir tu nombre en el correo, la tarjeta y los directorios internos.' },
      { texto: 'Las nóminas y contratos siguen el nombre registral hasta que lo cambies.' },
      { texto: 'Muchas empresas tienen un protocolo; pregunta a recursos humanos.' },
    ]),
  tema('documentos-despues-del-cambio', 'Qué documentos actualizar después del cambio', 'Lista ordenada de lo que conviene cambiar cuando ya tienes la resolución.', 'Lista ordenada de lo que conviene cambiar después.',
    ['derechos'], ['lo-vivo-yo'], 5, 'Derechos y trámites', [
      { texto: 'Primero DNI y pasaporte: el resto suele pedirlos.' },
      { texto: 'Después tarjeta sanitaria, banco y Seguridad Social.' },
      { texto: 'Por último títulos académicos y suscripciones.', enlace: 'el-dia-que-cambie-el-dni' },
    ]),
  tema('como-explicarlo-a-quien-no-lo-conoce', 'Cómo explicarlo a quien no lo conoce', 'Frases sencillas para explicar qué significa ser trans sin entrar en debates.', 'Frases sencillas para explicarlo sin entrar en debates.',
    ['explicar', 'entender'], ['acompano', 'quiero-entender'], 5, 'Entender y nombrar', [
      { texto: 'Empieza por lo que la persona ya conoce: un nombre y un trato.' },
      { texto: 'Separa identidad, expresión y orientación.', enlace: 'identidad-expresion-y-orientacion' },
      { texto: 'No hace falta tener todas las respuestas.' },
    ]),
  tema('bienestar-emocional', 'Cuidar el bienestar emocional', 'Señales de alerta, recursos de apoyo y cómo pedir ayuda.', 'Señales de alerta y dónde pedir ayuda.',
    ['cuerpo', 'acompanar'], ['lo-vivo-yo', 'acompano'], 7, 'Bienestar y apoyo', [
      { texto: 'El rechazo del entorno pesa más que ser trans en sí.' },
      { texto: 'Hablar con alguien de confianza ya es un paso.' },
      { texto: 'El 028 atiende todos los días, a cualquier hora.' },
    ]),

]

// Historias de Personas y voces
const historia = (id, titulo, que_es, persona, contexto, etapa, perspectiva, formato, tiempo, aspectos, puntos, extra = {}) => ({
  id, seccion_id: 'voces', titulo, que_es, resumen_card: que_es, formato_id: formato, tiempo_lectura: tiempo,
  ambito_id: 'espana', fecha_publicacion: extra.fecha || '2026-01-25', fecha_revision: '2026-03-01', destacado: !!extra.destacado, recomendado: !!extra.recomendado,
  nota_novedad: null, aspectos, perspectivas: [perspectiva], puntos, fuentes: extra.fuentes || [],
  detalle: { persona, contexto, momento_vital: etapa, perspectiva_narradora_id: perspectiva, portada: !!extra.portada, duracion_audio: extra.duracion_audio || null, anonimizada: true, consentimiento: true,
    narrativa: extra.narrativa || [], cita: extra.cita || null, preguntas: extra.preguntas || [] },
})

const historias = [
  historia('el-dia-que-cambie-el-dni', '«El día que cambié el DNI»', 'Noa, 27 años, cuenta cómo fue el trámite, qué le sorprendió y qué haría distinto.',
    'Noa, 27 años', 'Trámites', 'Juventud', 'lo-vivo-yo', 'texto-audio', 5, ['derechos', 'nombrar', 'contar'], [
      'La cita en el Registro Civil fue más corta de lo que esperaba.', 'Lo difícil fueron los meses de espera.', 'Recoger el DNI nuevo fue un día normal, y eso le gustó.',
    ], {
      destacado: true, portada: true, duracion_audio: 12, fecha: '2026-03-15', fuentes: ['entrevista-noa', 'ley-4-2023'],
      narrativa: [
        { cuando: 'Enero', titulo: 'La cita', texto: 'Llevaba semanas imaginando preguntas incómodas y no hubo ninguna. Firmé, me dieron un papel y salí a la calle sin saber muy bien qué hacer.' },
        { cuando: 'De febrero a abril', titulo: 'La espera', texto: 'Lo difícil fueron los meses de en medio: seguía enseñando un carné con un nombre que ya no era el mío.' },
        { cuando: 'Mayo', titulo: 'El día después', texto: 'Cuando recogí el DNI nuevo lo primero que hice fue ir a por un paquete a Correos. Nadie levantó la vista.' },
      ],
      cita: { texto: '«Nadie levantó la vista. Era justo lo que quería».', autoria: 'Noa, 27 años' },
      preguntas: [
        { pregunta: '¿Qué llevarías preparado?', respuesta: 'Una lista de todo lo que hay que actualizar después: banco, tarjeta sanitaria y títulos.', perspectiva: 'lo-vivo-yo' },
        { pregunta: '¿Cómo puede ayudar alguien cercano?', respuesta: 'Yendo a la cita y dejando que hable la persona.', perspectiva: 'acompano' },
      ],
    }),
  historia('ser-no-binarie-en-el-pueblo', '«Ser no binarie en el pueblo»', 'Dani, 23 años, cuenta cómo es vivirlo donde todo el mundo se conoce.',
    'Dani, 23 años', 'Entorno rural', 'Juventud', 'lo-vivo-yo', 'texto', 7, ['descubrir', 'entender'], [
      'Empezó por explicárselo a dos amistades.', 'El lenguaje fue lo más difícil para su familia.', 'Encontrar un grupo en la ciudad le dio aire.',
    ], { portada: true }),
  historia('se-lo-conte-a-mi-equipo-un-lunes', '«Se lo conté a mi equipo un lunes»', 'Lucía, 34 años, cuenta su transición en una empresa pequeña.',
    'Lucía, 34 años', 'Transición en el trabajo', 'Edad adulta', 'lo-vivo-yo', 'audio', 12, ['contar', 'derechos', 'espacios'], [
      'Habló primero con su responsable.', 'El correo y la tarjeta cambiaron esa misma semana.', 'Agradeció que las preguntas fueran pocas.',
    ], { recomendado: true }),
  historia('tarde-un-ano-en-usar-su-nombre', '«Tardé un año en usar su nombre»', 'Pilar, 52 años, cuenta cómo aprendió a nombrar a su hijo.',
    'Pilar, 52 años', 'Madre de un joven trans', 'Más de 50 años', 'acompano', 'audio', 12, ['acompanar', 'nombrar'], [
      'Al principio evitaba decir cualquier nombre.', 'Practicar en voz alta a solas le ayudó.', 'Lo que más agradeció su hijo fue que lo corrigiera delante de la familia.',
    ]),
  historia('creia-que-lo-entendia-y-no', '«Creía que lo entendía y no»', 'Carlos, 41 años, cuenta qué daba por hecho antes de escuchar.',
    'Carlos, 41 años', 'Vecino y amigo', 'Edad adulta', 'quiero-entender', 'texto', 4, ['entender'], [
      'Confundía identidad y orientación.', 'Dejó de preguntar por el cuerpo.', 'Ahora escucha primero y busca después.',
    ]),
  historia('mi-pareja-me-pidio-que-la-llamara-ane', '«Mi pareja me pidió que la llamara Ane»', 'Iker, 29 años, cuenta cómo vivió la transición de su pareja.',
    'Iker, 29 años', 'Pareja de una mujer trans', 'Juventud', 'acompano', 'audio', 9, ['acompanar'], [
      'Al principio tenía miedo de equivocarse.', 'Pidió ayuda fuera de la relación.', 'Hablar cada semana les sirvió a ambos.',
    ]),
  historia('pregunte-para-dejar-de-suponer', '«Pregunté para dejar de suponer»', 'Marta, 38 años, profesora de secundaria, cuenta qué cambió en su aula.',
    'Marta, 38 años', 'Profesora de secundaria', 'Edad adulta', 'trabajo-con-ello', 'texto', 5, ['espacios', 'entender'], [
      'Preguntó en privado cómo quería que la llamaran.', 'Avisó al resto del claustro solo con su permiso.', 'Revisó listas, carnés y taquillas.',
    ]),
  historia('mi-nombre-en-la-lista-de-clase', '«Mi nombre en la lista de clase»', 'Álex, 15 años, cuenta cómo consiguió que su instituto usara su nombre.',
    'Álex, 15 años', 'En el instituto', 'Adolescencia', 'lo-vivo-yo', 'texto', 6, ['nombrar', 'espacios'], [
      'Lo habló antes con su tutora.', 'El centro cambió las listas sin esperar al DNI.', 'Fue con una amistad el primer día.',
    ], { portada: true }),
  // Historias añadidas el 20/12/2026 (ejemplo MYROS, revisar antes de publicar)
  historia('volver-a-casa-por-navidad', '«Volver a casa por Navidad»', 'Sara, 31 años, cuenta su primera cena familiar después de contarlo.',
    'Sara, 31 años', 'Fiestas en familia', 'Edad adulta', 'lo-vivo-yo', 'texto', 6, ['contar', 'acompanar'], [
      'Avisó antes a su hermana para no llegar sola.', 'Hubo silencios, pero nadie se fue.', 'Al año siguiente ya la llamaban por su nombre sin pensarlo.',
    ]),
  historia('mi-alumne-me-corrigio', '«Mi alumne me corrigió y le di las gracias»', 'Javier, 45 años, profesor de FP, cuenta qué aprendió al equivocarse.',
    'Javier, 45 años', 'Profesor de FP', 'Edad adulta', 'trabajo-con-ello', 'audio', 8, ['nombrar', 'espacios'], [
      'Se equivocó con el pronombre delante de la clase.', 'Pidió perdón en una frase y siguió.', 'Después revisó cómo pasaba lista.',
    ]),
  historia('lo-supe-a-los-cuarenta', '«Lo supe a los cuarenta»', 'Elena, 47 años, cuenta cómo fue descubrirse tarde.',
    'Elena, 47 años', 'Transición en la madurez', 'Edad adulta', 'lo-vivo-yo', 'texto-audio', 10, ['descubrir', 'contar'], [
      'Durante años no tuvo palabras para lo que sentía.', 'Un foro le dio las primeras.', 'Empezar tarde no le quitó nada.',
    ], { portada: true }),
  historia('el-uniforme-del-equipo', '«El uniforme del equipo»', 'Hugo, 17 años, cuenta cómo volvió a jugar al fútbol.',
    'Hugo, 17 años', 'Deporte', 'Adolescencia', 'lo-vivo-yo', 'texto', 5, ['espacios', 'derechos'], [
      'Dejó el equipo un año por el vestuario.', 'El club cambió la ficha sin pedir papeles.', 'Su entrenador habló con el grupo antes que él.',
    ]),
  historia('aprendi-con-mi-nieta', '«Aprendí con mi nieta»', 'Rosa, 72 años, cuenta cómo entendió lo que vivía su nieta.',
    'Rosa, 72 años', 'Abuela', 'Más de 50 años', 'acompano', 'audio', 7, ['acompanar', 'entender'], [
      'Al principio pensó que era una etapa.', 'Leyó con su nieta, no a escondidas.', 'Ahora es quien corrige al resto en las comidas.',
    ]),

]

// Recursos externos
const recurso = (id, titulo, que_es, tipo_recurso, organizacion_id, ambito_id, comprobado, formato, aspectos, perspectivas, puntos, extra = {}) => ({
  id, seccion_id: 'recursos', titulo, que_es, resumen_card: extra.card || que_es, formato_id: formato, tiempo_lectura: extra.tiempo || null,
  ambito_id, fecha_publicacion: extra.fecha || '2026-01-10', fecha_revision: comprobado, destacado: false, recomendado: !!extra.recomendado,
  nota_novedad: extra.nota || null, aspectos, perspectivas, puntos, fuentes: extra.fuentes || [],
  detalle: {
    tipo_recurso, organizacion_id, url_origen: extra.url || null, fecha_ultima_comprobacion: comprobado,
    documento_aplica_a: extra.aplica || null, documento_fecha: extra.docFecha || null, documento_url_pdf: extra.pdf || null,
    publico: extra.publico || null, modalidad: extra.modalidad || null, cuerpo: extra.cuerpo || {},
  },
})

const recursos = [
  recurso('protocolo-educativo-de-andalucia', 'Protocolo educativo de Andalucía', 'Qué pide a los centros cuando hay alumnado trans, a quién se aplica y quién lo firma. Resumen propio de MYROS.',
    'Protocolo', 'junta-andalucia', 'andalucia', '2026-03-01', 'pdf', ['derechos', 'espacios', 'nombrar'], ['trabajo-con-ello', 'acompano'], [
      'El centro usa el nombre elegido en listas y documentos internos.',
      'Acceso a baños y vestuarios según la identidad de género.',
      'Se nombra una persona de referencia y se informa a la familia.',
    ], {
      fecha: '2026-03-05', nota: 'Enlace y datos comprobados.', url: 'https://www.juntadeandalucia.es', pdf: 'https://www.juntadeandalucia.es',
      aplica: 'Centros educativos', docFecha: 'Septiembre 2023', publico: 'Centros educativos', fuentes: ['protocolo-andalucia-pdf', 'ley-4-2023'],
      cuerpo: {
        a_quien_sirve: [
          { titulo: 'Alumnado', texto: 'Para saber qué puede pedir: nombre en listas, uso de espacios y una persona de referencia.' },
          { titulo: 'Familias', texto: 'Para saber a quién dirigirse y qué debe hacer el centro después de avisar.' },
          { titulo: 'Centros educativos', texto: 'Para aplicar los pasos en orden y sin improvisar ante cada caso.' },
        ],
        alcance: [
          { titulo: 'Dónde se aplica', texto: 'En los centros educativos de Andalucía. Cada comunidad tiene su propio protocolo.' },
          { titulo: 'Qué es este documento', texto: 'Es un texto oficial. MYROS lo resume y enlaza siempre a la versión original.' },
        ],
      },
    }),
  recurso('guia-para-familias-de-menores-trans', 'Guía para familias de menores trans', 'Guía práctica para madres, padres y familias: cómo acompañar en casa y en el colegio.',
    'Guía', 'chrysallis', 'espana', '2026-03-01', 'pdf', ['acompanar', 'entender'], ['acompano'], [
      'Cómo hablar del tema en casa sin presionar.', 'Qué derechos tiene el menor en el centro educativo.', 'Dónde encontrar grupos de apoyo cerca.',
    ], { url: 'https://chrysallis.org', publico: 'Familias', aplica: 'Familias', fuentes: ['web-chrysallis'] }),
  recurso('guia-de-lenguaje-inclusivo', 'Guía de lenguaje inclusivo', 'Cómo nombrar a las personas sin dar por hecho su género.',
    'Guía', 'felgtbi', 'espana', '2026-02-01', 'pdf', ['nombrar'], [], [
      'Ofrece alternativas para textos y formularios.', 'Explica el uso de «elle».', 'Incluye ejemplos para instituciones.',
    ], { url: 'https://felgtbi.org', publico: 'Cualquier persona', recomendado: true, fuentes: ['guia-lenguaje-felgtbi'] }),
  recurso('chrysallis', 'Chrysallis', 'Asociación de familias de menores trans con grupos en varias comunidades.',
    'Asociación', 'chrysallis', 'espana', '2026-03-01', 'presencial', ['acompanar', 'nombrar'], ['acompano'], [
      'Acompaña a madres, padres y tutores.', 'Organiza encuentros entre familias.', 'Orienta sobre centros educativos.',
    ], { card: 'Familias de menores trans', url: 'https://chrysallis.org', publico: 'Familias', modalidad: 'Presencial y en línea', fuentes: ['web-chrysallis'] }),
  recurso('fundacion-triangulo', 'Fundación Triángulo', 'Entidad que trabaja por la igualdad de las personas LGTBI.',
    'Asociación', 'triangulo', 'espana', '2026-02-01', 'presencial', ['acompanar'], [], [
      'Ofrece orientación y acompañamiento.', 'Forma a centros educativos y empresas.', 'Tiene sedes en varias comunidades.',
    ], { card: 'Igualdad de las personas LGTBI', url: 'https://fundaciontriangulo.org', publico: 'Personas LGTBI y profesionales', modalidad: 'Presencial', fuentes: ['web-triangulo'] }),
  recurso('felgtbi', 'FELGTBI+', 'Federación que reúne a entidades LGTBI+ de toda España.',
    'Asociación', 'felgtbi', 'espana', '2026-03-01', 'web', ['derechos'], [], [
      'Ayuda a encontrar la asociación más cercana.', 'Publica guías e informes.', 'Agrupa a entidades de todo el territorio.',
    ], { card: 'Federación de entidades LGTBI+', url: 'https://felgtbi.org', publico: 'Cualquier persona', modalidad: 'En línea', fuentes: ['web-felgtbi'] }),
  recurso('servicio-lgtbi', 'Servicio LGTBI', 'Atención pública y gratuita para personas LGTBI y sus familias.',
    'Servicio', 'comunidad-madrid', 'madrid', '2026-02-01', 'presencial', ['acompanar', 'derechos'], ['lo-vivo-yo', 'acompano'], [
      'Atiende en persona y por teléfono.', 'Ofrece orientación social, psicológica y jurídica.', 'No hace falta informe ni derivación.',
    ], { card: 'Comunidad de Madrid', url: 'https://www.comunidad.madrid', publico: 'Personas LGTBI y familias', modalidad: 'Presencial', fuentes: ['web-madrid'] }),
  recurso('un-transpodcast', 'Un transpodcast', 'Conversaciones entre personas trans sobre la vida diaria.',
    'Podcast', 'independiente', 'espana', '2026-01-01', 'audio', ['contar', 'entender'], ['lo-vivo-yo', 'quiero-entender'], [
      'Episodios sueltos, sin orden obligatorio.', 'Habla de trabajo, familia y cultura.', 'Se escucha sin registro.',
    ], { card: 'Producción independiente', publico: 'Cualquier persona', modalidad: 'Audio' }),
  // Recursos añadidos el 20/12/2026 (ejemplo MYROS: comprobar enlaces antes de publicar)
  recurso('linea-028', 'Línea 028', 'Teléfono gratuito y confidencial de información y apoyo para personas LGTBI y su entorno.',
    'Servicio', 'migualdad', 'espana', '2026-03-01', 'presencial', ['acompanar', 'cuerpo'], ['lo-vivo-yo', 'acompano'], [
      'Atiende todos los días, las 24 horas.', 'Es gratuito y no deja rastro en la factura.', 'También atiende por chat.',
    ], { card: 'Teléfono y chat 24 horas', publico: 'Personas LGTBI y su entorno', modalidad: 'Teléfono y chat' }),
  recurso('protocolo-laboral-modelo', 'Protocolo laboral para la diversidad', 'Modelo de protocolo para empresas: nombre de uso, espacios y prevención del acoso.',
    'Protocolo', 'felgtbi', 'espana', '2026-02-15', 'pdf', ['espacios', 'derechos'], ['trabajo-con-ello'], [
      'Define cómo cambiar el nombre en sistemas internos.', 'Recoge el uso de vestuarios y baños.', 'Incluye un circuito para quejas.',
    ], { card: 'Modelo para empresas', url: 'https://felgtbi.org', publico: 'Empresas y equipos de personas', aplica: 'Empresas' }),
  recurso('guia-de-salud-trans', 'Guía de salud trans', 'Qué ofrece la sanidad pública y cómo prepararse para la primera consulta.',
    'Guía', 'triangulo', 'espana', '2026-02-20', 'pdf', ['cuerpo'], ['lo-vivo-yo', 'trabajo-con-ello'], [
      'Explica el circuito desde atención primaria.', 'Diferencia lo que cambia por comunidad.', 'Incluye preguntas para llevar a consulta.',
    ], { url: 'https://fundaciontriangulo.org', publico: 'Personas trans y profesionales sanitarios' }),
  recurso('guia-para-docentes', 'Guía para docentes', 'Pautas para acompañar a alumnado trans en el aula y en el centro.',
    'Guía', 'chrysallis', 'espana', '2026-03-01', 'pdf', ['espacios', 'nombrar'], ['trabajo-con-ello'], [
      'Cómo pasar lista sin exponer a nadie.', 'Qué hacer ante comentarios en clase.', 'Cómo coordinarse con la familia.',
    ], { url: 'https://chrysallis.org', publico: 'Profesorado' }),
  recurso('grupo-de-familias-en-linea', 'Grupo de familias en línea', 'Encuentros mensuales por videollamada para familias que acompañan.',
    'Asociación', 'chrysallis', 'espana', '2026-02-10', 'web', ['acompanar'], ['acompano'], [
      'Un encuentro al mes, sin compromiso.', 'Se puede escuchar sin hablar.', 'Lo moderan familias con experiencia.',
    ], { card: 'Encuentros por videollamada', url: 'https://chrysallis.org', publico: 'Familias', modalidad: 'En línea' }),
  recurso('voces-trans-podcast', 'Voces trans', 'Podcast de entrevistas a personas trans de distintas edades y lugares.',
    'Podcast', 'independiente', 'espana', '2026-01-20', 'audio', ['contar', 'entender'], ['quiero-entender', 'lo-vivo-yo'], [
      'Entrevistas de media hora.', 'Cada episodio, una persona y un tema.', 'Transcripción disponible.',
    ], { card: 'Entrevistas', publico: 'Cualquier persona', modalidad: 'Audio' }),

]

export const contenidos = [...historias, ...terminos, ...temas, ...recursos]

// Relaciones entre fichas: [origen, destino, tipo]. «Enlazado desde» se calcula al revés.
export const relaciones = [
  ['cambio-de-nombre-y-sexo-en-el-dni', 'nombre-sentido', 'desarrolla'],
  ['cambio-de-nombre-y-sexo-en-el-dni', 'protocolo-educativo-de-andalucia', 'recomienda'],
  ['cambio-de-nombre-y-sexo-en-el-dni', 'autodeterminacion-de-genero', 'desarrolla'],
  ['el-dia-que-cambie-el-dni', 'cambio-de-nombre-y-sexo-en-el-dni', 'para_saber_mas'],
  ['el-dia-que-cambie-el-dni', 'nombre-sentido', 'relacionado'],
  ['el-dia-que-cambie-el-dni', 'protocolo-educativo-de-andalucia', 'recomienda'],
  ['identidad-de-genero', 'nombre-sentido', 'relacionado'],
  ['persona-trans', 'identidad-de-genero', 'relacionado'],
  ['persona-trans', 'sexo-asignado-al-nacer', 'relacionado'],
  ['transexual', 'persona-trans', 'relacionado'],
  ['salir-del-armario', 'outing', 'relacionado'],
  ['outing', 'salir-del-armario', 'relacionado'],
  ['persona-de-referencia', 'protocolo-educativo-de-andalucia', 'relacionado'],
  ['binarismo-de-genero', 'no-binarie', 'relacionado'],
  ['estereotipo-de-genero', 'expresion-de-genero', 'relacionado'],
  ['cuestionamiento', 'genero-fluido', 'relacionado'],
  ['transicion', 'transicion-social', 'relacionado'],
  ['transicion', 'terapia-hormonal', 'relacionado'],
  ['transicion-social', 'nombre-sentido', 'relacionado'],
  ['hombre-trans', 'persona-trans', 'relacionado'],
  ['mujer-trans', 'persona-trans', 'relacionado'],
  ['transmasculino', 'hombre-trans', 'relacionado'],
  ['agenero', 'no-binarie', 'relacionado'],
  ['bigenero', 'genero-fluido', 'relacionado'],
  ['binder', 'disforia-de-genero', 'relacionado'],
  ['binder', 'mastectomia', 'relacionado'],
  ['tucking', 'packer', 'relacionado'],
  ['terapia-hormonal', 'bloqueadores-de-la-pubertad', 'relacionado'],
  ['terapia-hormonal', 'atencion-sanitaria-trans', 'para_saber_mas'],
  ['bloqueadores-de-la-pubertad', 'guia-para-familias-de-menores-trans', 'recomienda'],
  ['cirugia-de-afirmacion-de-genero', 'mastectomia', 'relacionado'],
  ['cirugia-de-afirmacion-de-genero', 'cirugia-genital', 'relacionado'],
  ['mastectomia', 'cirugia-de-afirmacion-de-genero', 'relacionado'],
  ['mamoplastia-de-aumento', 'cirugia-de-afirmacion-de-genero', 'relacionado'],
  ['feminizacion-facial', 'cirugia-de-afirmacion-de-genero', 'relacionado'],
  ['terapia-de-voz', 'euforia-de-genero', 'relacionado'],
  ['preservacion-de-la-fertilidad', 'terapia-hormonal', 'relacionado'],
  ['unidad-de-identidad-de-genero', 'atencion-sanitaria-trans', 'para_saber_mas'],
  ['estres-de-minoria', 'red-de-apoyo', 'relacionado'],
  ['detransicion', 'transicion', 'relacionado'],
  ['despatologizacion', 'disforia-de-genero', 'relacionado'],
  ['despatologizacion', 'autodeterminacion-de-genero', 'relacionado'],
  ['rectificacion-registral', 'cambio-de-nombre-y-sexo-en-el-dni', 'para_saber_mas'],
  ['rectificacion-registral', 'autodeterminacion-de-genero', 'relacionado'],
  ['terapias-de-conversion', 'discriminacion', 'relacionado'],
  ['delito-de-odio', 'discriminacion', 'relacionado'],
  ['bano-inclusivo', 'espacio-seguro', 'relacionado'],
  ['acoso-escolar-lgtbifobico', 'protocolo-educativo-de-andalucia', 'recomienda'],
  ['acoso-escolar-lgtbifobico', 'persona-de-referencia', 'relacionado'],
  ['cisnormatividad', 'binarismo-de-genero', 'relacionado'],
  ['lgtbi', 'persona-trans', 'relacionado'],
  ['dia-de-la-visibilidad-trans', 'persona-aliada', 'relacionado'],
  ['identidad-de-genero', 'no-binarie', 'relacionado'],
  ['identidad-de-genero', 'euforia-de-genero', 'relacionado'],
  ['identidad-de-genero', 'cambio-de-nombre-y-sexo-en-el-dni', 'para_saber_mas'],
  ['nombre-sentido', 'identidad-de-genero', 'relacionado'],
  ['nombre-sentido', 'malgenerizar', 'relacionado'],
  ['nombre-sentido', 'lenguaje-inclusivo', 'relacionado'],
  ['nombre-sentido', 'cambio-de-nombre-y-sexo-en-el-dni', 'para_saber_mas'],
  ['protocolo-educativo-de-andalucia', 'guia-para-familias-de-menores-trans', 'para_saber_mas'],
  ['protocolo-educativo-de-andalucia', 'nombre-sentido', 'relacionado'],
  ['identidad-expresion-y-orientacion', 'identidad-de-genero', 'desarrolla'],
  ['identidad-expresion-y-orientacion', 'expresion-de-genero', 'desarrolla'],
  ['identidad-expresion-y-orientacion', 'orientacion-sexual', 'desarrolla'],
  ['expresion-de-genero', 'identidad-de-genero', 'relacionado'],
  ['orientacion-sexual', 'identidad-de-genero', 'relacionado'],
  ['pronombres', 'malgenerizar', 'relacionado'],
  ['pronombres', 'lenguaje-inclusivo', 'relacionado'],
  ['deadname', 'nombre-sentido', 'relacionado'],
  ['malgenerizar', 'pronombres', 'relacionado'],
  ['nombrar-con-respeto-en-el-trabajo', 'pronombres', 'desarrolla'],
  ['nombrar-con-respeto-en-el-trabajo', 'guia-de-lenguaje-inclusivo', 'recomienda'],
  ['derechos-en-el-trabajo', 'discriminacion', 'desarrolla'],
  ['derechos-en-el-trabajo', 'felgtbi', 'recomienda'],
  ['acompanar-en-familia', 'chrysallis', 'recomienda'],
  ['acompanar-en-familia', 'tarde-un-ano-en-usar-su-nombre', 'para_saber_mas'],
  ['mitos-frecuentes', 'disforia-de-genero', 'desarrolla'],
  ['atencion-sanitaria-trans', 'servicio-lgtbi', 'recomienda'],
  ['tarde-un-ano-en-usar-su-nombre', 'acompanar-en-familia', 'para_saber_mas'],
  ['mi-nombre-en-la-lista-de-clase', 'protocolo-educativo-de-andalucia', 'recomienda'],
  ['se-lo-conte-a-mi-equipo-un-lunes', 'derechos-en-el-trabajo', 'para_saber_mas'],
  ['ser-no-binarie-en-el-pueblo', 'no-binarie', 'relacionado'],
  ['guia-para-familias-de-menores-trans', 'chrysallis', 'relacionado'],
  ['guia-de-lenguaje-inclusivo', 'lenguaje-inclusivo', 'relacionado'],
  ['no-binarie', 'pronombres', 'relacionado'],
]

// «Lo esencial» de cada aspecto publicado
export const loEsencial = [
  { aspecto_id: 'entender', revisado_por: 'Colectivo MYROS', fecha_revision: '2026-03-01', puntos: [
    { texto: 'Una persona trans no se identifica con el género que se le asignó al nacer.' },
    { texto: 'Identidad, expresión y orientación son cosas distintas y no siempre van juntas.', enlace: 'identidad-de-genero' },
    { texto: 'No hay una sola forma de ser trans, ni un camino obligatorio.' },
    { texto: 'Ser trans no es una enfermedad: la OMS dejó de clasificarlo así en 2019.' },
  ] },
  { aspecto_id: 'nombrar', revisado_por: 'Colectivo MYROS', fecha_revision: '2026-03-01', puntos: [
    { texto: 'Cada persona decide cómo nombrarse: el nombre sentido es el nombre de verdad.', enlace: 'nombre-sentido' },
    { texto: 'Usa los pronombres que la persona te diga. Si no los sabes, pregunta con naturalidad.' },
    { texto: 'Equivocarse pasa: corrige, pide perdón en breve y sigue.' },
    { texto: 'En España puedes cambiar el nombre en el registro sin informes médicos.', enlace: 'cambio-de-nombre-y-sexo-en-el-dni' },
  ] },
  { aspecto_id: 'derechos', revisado_por: 'Colectivo MYROS', fecha_revision: '2026-03-01', puntos: [
    { texto: 'Desde 2023 cambiar el nombre y el sexo en el registro no exige informes médicos.', enlace: 'cambio-de-nombre-y-sexo-en-el-dni' },
    { texto: 'A partir de los 16 años se puede pedir sin representantes.' },
    { texto: 'Discriminar por identidad de género en el trabajo, el aula o la consulta es ilegal.' },
    { texto: 'Muchas comunidades tienen protocolos propios para centros educativos.', enlace: 'protocolo-educativo-de-andalucia' },
  ] },
]
export const loEsencialFuentes = { entender: ['cie-11', 'ley-4-2023'], nombrar: ['guia-lenguaje-felgtbi', 'ley-4-2023'], derechos: ['ley-4-2023', 'rectificacion-registral'] }
