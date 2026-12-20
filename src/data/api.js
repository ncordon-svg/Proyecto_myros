// Acceso a datos. Con VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY lee y escribe en Supabase;
// sin ellas usa los datos de ejemplo de seed.js (solo para desarrollo: la app lo avisa).
import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY
export const supabase = url && key ? createClient(url, key) : null
export const modoLocal = !supabase

let localTables = null
async function tablasLocales() {
  if (!localTables) localTables = (await import('./tables.js')).seedTables()
  return localTables
}

async function leer(tabla, { columnas = '*', filtro } = {}) {
  if (supabase) {
    let q = supabase.from(tabla).select(columnas)
    if (filtro) q = q.eq(filtro[0], filtro[1])
    const { data, error } = await q
    if (error) throw new Error(`${tabla}: ${error.message}`)
    return data
  }
  const filas = (await tablasLocales())[tabla]
  return filtro ? filas.filter((f) => f[filtro[0]] === filtro[1]) : filas
}

// Lo que necesitan los listados, las cards y la navegación. Se carga una vez al entrar.
export async function cargarCatalogo() {
  const nombres = ['secciones', 'aspectos', 'perspectivas', 'formatos', 'ambitos', 'organizaciones', 'fuentes', 'contenidos',
    'contenido_aspectos', 'contenido_perspectivas', 'relaciones', 'lo_esencial', 'lo_esencial_fuentes', 'terminos']
  const [secciones, aspectos, perspectivas, formatos, ambitos, organizaciones, fuentes, contenidos,
    cAspectos, cPerspectivas, relaciones, loEsencial, loEsencialFuentes, terminos] = await Promise.all(nombres.map((n) =>
    n === 'terminos' ? leer(n, { columnas: 'contenido_id, variantes' }) : leer(n)))
  const [historias, recursos, temas, puntosAspecto] = await Promise.all([
    leer('historias', { columnas: 'contenido_id, persona, contexto, momento_vital, perspectiva_narradora_id, portada, cita' }),
    leer('recursos', { columnas: 'contenido_id, tipo_recurso, organizacion_id, url_origen, fecha_ultima_comprobacion, publico, modalidad' }),
    leer('temas', { columnas: 'contenido_id, grupo, pasos' }),
    supabase
      ? supabase.from('puntos_clave').select('*').not('aspecto_id', 'is', null).then(({ data, error }) => { if (error) throw error; return data })
      : leer('puntos_clave').then((p) => p.filter((x) => x.aspecto_id)),
  ])
  return normalizar({ secciones, aspectos, perspectivas, formatos, ambitos, organizaciones, fuentes, contenidos, cAspectos,
    cPerspectivas, relaciones, loEsencial, loEsencialFuentes, historias, recursos, temas, terminos, puntosAspecto })
}

// El cuerpo completo de una ficha: se pide al abrir la vista previa o la ficha.
// Sin Supabase (demo estática) se simulan los estados del prototipo de Figma: 0,4 s de carga
// y un error la primera vez que se abre Fundación Triángulo, para poder probar «Reintentar».
let errorSimulado = false
export async function cargarDetalle(id, tipo) {
  if (!supabase) {
    await new Promise((r) => setTimeout(r, 400))
    if (id === 'fundacion-triangulo' && !errorSimulado) { errorSimulado = true; throw new Error('Error simulado (demo)') }
  }
  const tablaTipo = { termino: 'terminos', tema: 'temas', historia: 'historias', recurso: 'recursos' }[tipo]
  const [cuerpo, puntos, cFuentes] = await Promise.all([
    leer(tablaTipo, { filtro: ['contenido_id', id] }),
    leer('puntos_clave', { filtro: ['contenido_id', id] }),
    leer('contenido_fuentes', { filtro: ['contenido_id', id] }),
  ])
  return {
    ...(cuerpo[0] || {}),
    puntos: [...puntos].sort((a, b) => a.orden - b.orden).map((p) => ({ texto: p.texto, enlace: p.enlace_contenido_id })),
    fuenteIds: [...cFuentes].sort((a, b) => a.orden - b.orden).map((f) => f.fuente_id),
  }
}

// Diálogo de Contacto: el único registro que crea el recorrido.
export async function enviarMensaje(texto, pagina) {
  if (!supabase) {
    await new Promise((r) => setTimeout(r, 400))
    return { local: true }
  }
  const { error } = await supabase.from('mensajes').insert({ texto, pagina })
  if (error) throw new Error(error.message)
  return { local: false }
}

const porId = (lista, k = 'id') => Object.fromEntries(lista.map((x) => [x[k], x]))
const TIPO = { termino: 'termino', tema: 'tema', historia: 'historia', recurso: 'recurso' }

function normalizar(t) {
  const secciones = [...t.secciones].sort((a, b) => a.orden - b.orden)
  const seccion = porId(secciones)
  const aspectos = [...t.aspectos].sort((a, b) => a.orden - b.orden)
  const historias = porId(t.historias, 'contenido_id')
  const recursos = porId(t.recursos, 'contenido_id')
  const temas = porId(t.temas, 'contenido_id')
  const terminos = porId(t.terminos, 'contenido_id')
  const aspectosDe = {}
  for (const a of [...t.cAspectos].sort((x, y) => x.orden - y.orden)) (aspectosDe[a.contenido_id] ||= []).push(a.aspecto_id)
  const perspectivasDe = {}
  for (const p of t.cPerspectivas) (perspectivasDe[p.contenido_id] ||= []).push(p.perspectiva_id)
  const formatos = porId(t.formatos)
  const ambitos = porId(t.ambitos)

  const contenidos = t.contenidos.map((c) => {
    const s = seccion[c.seccion_id]
    return {
      ...c,
      tipo: TIPO[s.tipo_contenido],
      seccion: s,
      formato: formatos[c.formato_id] || null,
      ambito: ambitos[c.ambito_id] || null,
      aspectos: aspectosDe[c.id] || [],
      perspectivas: perspectivasDe[c.id] || [],
      historia: historias[c.id] || null,
      recurso: recursos[c.id] || null,
      tema: temas[c.id] || null,
      termino: terminos[c.id] || null,
    }
  })
  const loEsencial = {}
  for (const l of t.loEsencial) loEsencial[l.aspecto_id] = { ...l, puntos: [], fuentes: [] }
  for (const p of [...t.puntosAspecto].sort((a, b) => a.orden - b.orden)) loEsencial[p.aspecto_id]?.puntos.push({ texto: p.texto, enlace: p.enlace_contenido_id })
  for (const f of t.loEsencialFuentes) loEsencial[f.aspecto_id]?.fuentes.push(f.fuente_id)

  return {
    secciones, seccion, seccionPorSlug: porId(secciones, 'slug'),
    aspectos, aspecto: porId(aspectos),
    perspectivas: [...t.perspectivas].sort((a, b) => a.orden - b.orden), perspectiva: porId(t.perspectivas),
    formatos, ambitos, organizaciones: porId(t.organizaciones), fuentes: porId(t.fuentes),
    contenidos, contenido: porId(contenidos),
    relaciones: [...t.relaciones].sort((a, b) => a.orden - b.orden),
    loEsencial,
  }
}
