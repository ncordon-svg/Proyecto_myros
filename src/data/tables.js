// Convierte src/data/seed.js en filas con la misma forma que las tablas de Supabase.
// Lo usan el generador de seed.sql y la fuente de datos local de la app.
import * as d from './seed.js'

const pick = (o, keys) => Object.fromEntries(keys.map((k) => [k, o[k] ?? null]))
const punto = (p) => (typeof p === 'string' ? { texto: p } : p)
const porSeccion = (s) => d.contenidos.filter((c) => c.seccion_id === s)

const BASE = ['id', 'seccion_id', 'titulo', 'que_es', 'resumen_card', 'formato_id', 'tiempo_lectura', 'ambito_id',
  'fecha_publicacion', 'fecha_revision', 'destacado', 'recomendado', 'nota_novedad']

export function seedTables() {
  let id = 0
  return {
    // el padre va antes que el hijo
    ambitos: [...d.ambitos].sort((a, b) => (a.padre_id ? 1 : 0) - (b.padre_id ? 1 : 0)),
    secciones: d.secciones,
    aspectos: d.aspectos,
    perspectivas: d.perspectivas,
    formatos: d.formatos,
    organizaciones: d.organizaciones,
    fuentes: d.fuentes,
    contenidos: d.contenidos.map((c) => ({ ...pick(c, BASE), estado: 'publicado' })),
    terminos: porSeccion('glosario').map((c) => ({ contenido_id: c.id, variantes: c.detalle.variantes, cuerpo: c.detalle.cuerpo })),
    temas: porSeccion('informacion').map((c) => ({ contenido_id: c.id, ...pick(c.detalle, ['grupo', 'pasos', 'desarrollo', 'preguntas_frecuentes']) })),
    historias: porSeccion('voces').map((c) => ({ contenido_id: c.id, ...pick(c.detalle,
      ['persona', 'contexto', 'momento_vital', 'perspectiva_narradora_id', 'portada', 'duracion_audio', 'narrativa', 'cita', 'preguntas', 'anonimizada', 'consentimiento']) })),
    recursos: porSeccion('recursos').map((c) => ({ contenido_id: c.id, ...pick(c.detalle,
      ['tipo_recurso', 'organizacion_id', 'url_origen', 'fecha_ultima_comprobacion', 'documento_aplica_a', 'documento_fecha', 'documento_url_pdf', 'publico', 'modalidad', 'cuerpo']) })),
    contenido_aspectos: d.contenidos.flatMap((c) => c.aspectos.map((a, i) => ({ contenido_id: c.id, aspecto_id: a, orden: i + 1 }))),
    contenido_perspectivas: d.contenidos.flatMap((c) => c.perspectivas.map((p) => ({ contenido_id: c.id, perspectiva_id: p }))),
    contenido_fuentes: d.contenidos.flatMap((c) => c.fuentes.map((f, i) => ({ contenido_id: c.id, fuente_id: f, orden: i + 1 }))),
    relaciones: d.relaciones.map(([origen_id, destino_id, tipo], i) => ({ origen_id, destino_id, tipo, orden: i + 1 })),
    lo_esencial: d.loEsencial.map((l) => pick(l, ['aspecto_id', 'revisado_por', 'fecha_revision'])),
    lo_esencial_fuentes: Object.entries(d.loEsencialFuentes).flatMap(([a, fs]) => fs.map((f) => ({ aspecto_id: a, fuente_id: f }))),
    puntos_clave: [
      ...d.loEsencial.flatMap((l) => l.puntos.map((p, i) => ({ id: ++id, aspecto_id: l.aspecto_id, contenido_id: null, orden: i + 1, texto: punto(p).texto, enlace_contenido_id: punto(p).enlace ?? null }))),
      ...d.contenidos.flatMap((c) => c.puntos.map((p, i) => ({ id: ++id, aspecto_id: null, contenido_id: c.id, orden: i + 1, texto: punto(p).texto, enlace_contenido_id: punto(p).enlace ?? null }))),
    ],
  }
}
