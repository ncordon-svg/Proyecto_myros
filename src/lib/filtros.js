// Filtros de los listados. El estado viaja en la URL (?aspecto=nombrar,derechos&tiempo=de-1-a-3-min)
// y no se guarda nada (modelo de datos, «Vistas · Filtros»).
// Los campos, grupos y opciones de cada sección son los de Figma (campos-filtro.js).
import { CAMPOS_SECCION } from './campos-filtro.js'
import { normal } from './texto.js'

export { CAMPOS_SECCION }
export const slug = (s) => normal(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Duración: los tramos salen del texto de cada opción («Menos de 3 min», «De 1 a 3 min», «Más de 10 min»)
function tramo(texto) {
  const n = texto.match(/\d+/g)?.map(Number) || []
  if (/^menos/i.test(texto)) return (m) => m < n[0]
  if (/^m[aá]s/i.test(texto)) return (m) => m > n[0]
  return (m) => m >= n[0] && m <= n[1]
}

// Formatos del modelo de datos → opción de Formato de cada sección en Figma
const FORMATO = {
  glosario: { 'texto-breve': 'Definición breve', 'texto-largo': 'Definición ampliada', audio: 'Con audio de pronunciación', 'texto-audio': 'Con audio de pronunciación' },
  informacion: { 'texto-breve': 'Texto breve', 'texto-largo': 'Texto largo', audio: 'Audio', pdf: 'Guía descargable' },
  voces: { texto: 'Texto', audio: 'Audio o pódcast', 'texto-audio': 'Audio o pódcast' },
  recursos: { pdf: 'PDF', web: 'Página web', audio: 'Audio' },
}
const TIPO_RECURSO = { Podcast: 'Pódcast' }

// Valores reales de un contenido, como textos de opción. null = el modelo de datos aún no tiene ese campo.
function valoresReales(campo, c, store) {
  switch (campo.clave) {
    case 'aspecto': return c.aspectos.map((a) => store.aspecto[a]?.nombre).filter(Boolean)
    case 'perspectiva': return c.perspectivas.map((p) => store.perspectiva[p]?.nombre).filter(Boolean)
    case 'formato': { const f = FORMATO[c.seccion_id]?.[c.formato?.id]; return f ? [f] : null }
    case 'tiempo': return c.tiempo_lectura == null ? null : campo.opciones.filter((o) => tramo(o)(c.tiempo_lectura))
    case 'momento': return c.historia?.momento_vital ? [c.historia.momento_vital] : null
    case 'ambito': return c.ambito ? [c.ambito.nombre] : null
    case 'tipo': return c.recurso ? [TIPO_RECURSO[c.recurso.tipo_recurso] || c.recurso.tipo_recurso] : null
    default: return null
  }
}

// Mientras el modelo de datos no tenga los campos nuevos de Figma (Uso, Registro, Tono…), cada contenido
// recibe una o dos opciones fijas, calculadas de su id, para que los filtros de la demo funcionen.
function hash(s) { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0 }
function valoresDemo(campo, c) {
  const h = hash(`${c.id}:${campo.clave}`)
  const ops = campo.opciones
  const a = ops[h % ops.length]
  if (campo.unico || h % 3) return [a]
  const b = ops[(h >>> 8) % ops.length]
  return a === b ? [a] : [a, b]
}

const cache = new WeakMap()
// Valores (ids de opción) de un contenido en un campo
export function valoresDe(campo, c, store) {
  let porCampo = cache.get(c)
  if (!porCampo) cache.set(c, (porCampo = {}))
  if (!(campo.clave in porCampo)) {
    const reales = valoresReales(campo, c, store)
    const textos = reales?.length ? reales : campo.clave === 'perspectiva' ? [] : valoresDemo(campo, c)
    porCampo[campo.clave] = textos.map((t) => idOpcion(campo, t, store))
  }
  return porCampo[campo.clave]
}

// Los ids de aspecto, perspectiva y ámbito son los del modelo de datos (los usan otros enlaces); el resto, el texto en minúsculas
function idOpcion(campo, texto, store) {
  const tabla = { aspecto: store.aspectos, perspectiva: store.perspectivas, ambito: Object.values(store.ambitos || {}) }[campo.clave]
  return tabla?.find((x) => x.nombre === texto)?.id || slug(texto)
}

export const camposDe = (seccionId) => CAMPOS_SECCION[seccionId] || []
export const campo = (seccionId, clave) => camposDe(seccionId).find((k) => k.clave === clave)
// Grupos en el orden de Figma: [[grupo, [campos]]]
export function gruposDe(seccionId) {
  const g = []
  for (const k of camposDe(seccionId)) {
    const ultimo = g[g.length - 1]
    if (ultimo && ultimo[0] === k.grupo) ultimo[1].push(k)
    else g.push([k.grupo, [k]])
  }
  return g
}

// Voces no tiene Perspectiva en el panel, pero la usa el selector de perspectiva encima de las historias
const OCULTOS = { voces: [{ clave: 'perspectiva', nombre: 'Perspectiva', grupo: null, opciones: ['Lo vivo yo', 'Acompaño', 'Trabajo con ello', 'Quiero entender'] }] }
const todosLosCampos = (seccionId) => [...camposDe(seccionId), ...(OCULTOS[seccionId] || [])]
const campoTodo = (seccionId, clave) => todosLosCampos(seccionId).find((k) => k.clave === clave)

// Los que se mantienen al cambiar de sección (mismas opciones en todas)
export const COMUNES = ['aspecto', 'perspectiva', 'momento', 'ambito']

export const clavesDe = (seccionId) => todosLosCampos(seccionId).map((k) => k.clave)

export function leerFiltros(params, seccionId) {
  const f = {}
  for (const k of clavesDe(seccionId)) {
    const v = params.get(k)
    if (v) f[k] = v.split(',').filter(Boolean)
  }
  return f
}

export function escribirFiltros(params, filtros, seccionId) {
  const p = new URLSearchParams(params)
  for (const k of clavesDe(seccionId)) {
    if (filtros[k]?.length) p.set(k, filtros[k].join(','))
    else p.delete(k)
  }
  return p
}

export const numFiltros = (f) => Object.values(f).reduce((n, v) => n + v.length, 0)

export function cumple(c, filtros, store, excepto) {
  return Object.entries(filtros).every(([k, sel]) => {
    if (k === excepto || !sel.length) return true
    const def = campoTodo(c.seccion_id, k)
    if (!def) return true
    const vals = valoresDe(def, c, store)
    if (k === 'perspectiva' && vals.length === 0) return true // sin perspectiva = para todas
    return sel.some((s) => vals.includes(s))
  })
}

export const filtrar = (lista, filtros, store) => lista.filter((c) => cumple(c, filtros, store))

// Opciones de un campo, en el orden de Figma, con su recuento teniendo en cuenta el resto de filtros elegidos
export function opciones(def, lista, filtros, store) {
  const base = lista.filter((c) => cumple(c, filtros, store, def.clave))
  const cuenta = {}
  for (const c of base) {
    const vals = valoresDe(def, c, store)
    const efectivos = def.clave === 'perspectiva' && vals.length === 0 ? def.opciones.map((t) => idOpcion(def, t, store)) : vals
    for (const v of efectivos) cuenta[v] = (cuenta[v] || 0) + 1
  }
  return def.opciones.map((t) => { const id = idOpcion(def, t, store); return { id, nombre: t, n: cuenta[id] || 0 } })
}

export function nombreValor(seccionId, clave, v, store) {
  const def = campoTodo(seccionId, clave)
  return def?.opciones.find((t) => idOpcion(def, t, store) === v) ?? v
}
export const nombreCampo = (seccionId, clave) => campoTodo(seccionId, clave)?.nombre ?? clave

// Datos de un contenido según los campos de filtro de su sección (pestaña Información del panel).
// Solo los campos con valor real: los de demostración (valoresDemo) sirven para filtrar, pero
// enseñarlos daba datos contradictorios (F-06 de la auditoría del 20/12).
export function datosFiltro(c, store) {
  return camposDe(c.seccion_id).map((def) => {
    const reales = valoresReales(def, c, store)
    const textos = reales?.length ? reales : def.clave === 'perspectiva' ? ['Todas'] : []
    return { campo: def, textos }
  }).filter((d) => d.textos.length)
}
