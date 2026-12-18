// Filtros de los listados. El estado viaja en la URL (?aspecto=nombrar,derechos&tiempo=corto)
// y no se guarda nada (modelo de datos, «Vistas · Filtros»).

export const TIEMPOS = [
  { id: 'corto', nombre: 'Menos de 3 min', cumple: (m) => m != null && m < 3 },
  { id: 'medio', nombre: 'De 3 a 10 min', cumple: (m) => m != null && m >= 3 && m <= 10 },
  { id: 'largo', nombre: 'Más de 10 min', cumple: (m) => m != null && m > 10 },
]

// Cada filtro: de dónde saca los valores de un contenido y cómo se llama cada valor.
export const FILTROS = {
  perspectiva: { nombre: 'Perspectiva', opcional: true, valores: (c) => c.perspectivas, todas: (c) => c.perspectivas.length === 0 },
  ambito: { nombre: 'Ámbito geográfico', valores: (c) => (c.ambito ? [c.ambito.id] : []) },
  momento: { nombre: 'Momento vital', valores: (c) => (c.historia?.momento_vital ? [c.historia.momento_vital] : []) },
  tipo: { nombre: 'Tipo de recurso', valores: (c) => (c.recurso ? [c.recurso.tipo_recurso] : []) },
  formato: { nombre: 'Formato', valores: (c) => (c.formato ? [c.formato.id] : []) },
  tiempo: { nombre: 'Tiempo de lectura', unico: true, valores: (c) => TIEMPOS.filter((t) => t.cumple(c.tiempo_lectura)).map((t) => t.id) },
  aspecto: { nombre: 'Aspecto', valores: (c) => c.aspectos },
}

// Filtros de cada sección, por grupos, como en el panel de Figma (03.7)
export const FILTROS_SECCION = {
  glosario: [['Contexto', ['perspectiva']], ['Formato', ['formato', 'tiempo']], ['Organización', ['aspecto']]],
  informacion: [['Contexto', ['perspectiva', 'ambito']], ['Formato', ['formato', 'tiempo']], ['Organización', ['aspecto']]],
  voces: [['Contexto', ['perspectiva', 'momento']], ['Formato', ['formato', 'tiempo']], ['Organización', ['aspecto']]],
  recursos: [['Contexto', ['perspectiva', 'ambito']], ['Formato', ['tipo', 'formato', 'tiempo']], ['Organización', ['aspecto']]],
}
// Los que se mantienen al cambiar de sección
export const COMUNES = ['perspectiva', 'formato', 'tiempo', 'aspecto']

export const clavesDe = (seccionId) => (FILTROS_SECCION[seccionId] || []).flatMap(([, ks]) => ks)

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

export function cumple(c, filtros, excepto) {
  return Object.entries(filtros).every(([k, sel]) => {
    if (k === excepto || !sel.length) return true
    const def = FILTROS[k]
    if (def.todas?.(c)) return true
    const vals = def.valores(c)
    return sel.some((s) => vals.includes(s))
  })
}

export const filtrar = (lista, filtros) => lista.filter((c) => cumple(c, filtros))

// Opciones de un filtro con su recuento, teniendo en cuenta el resto de filtros elegidos
export function opciones(clave, lista, filtros, store) {
  const def = FILTROS[clave]
  const base = lista.filter((c) => cumple(c, filtros, clave))
  const cuenta = {}
  for (const c of base) {
    const vals = def.todas?.(c) ? store.perspectivas.map((p) => p.id) : def.valores(c)
    for (const v of vals) cuenta[v] = (cuenta[v] || 0) + 1
  }
  const todos = new Set(lista.flatMap((c) => def.valores(c)))
  if (clave === 'perspectiva') store.perspectivas.forEach((p) => todos.add(p.id))
  const orden = ordenDe(clave, store)
  return [...todos]
    .sort((a, b) => orden(a) - orden(b) || nombreValor(clave, a, store).localeCompare(nombreValor(clave, b, store), 'es'))
    .map((v) => ({ id: v, nombre: nombreValor(clave, v, store), n: cuenta[v] || 0 }))
}

const MOMENTOS = ['Infancia', 'Adolescencia', 'Juventud', 'Edad adulta', 'Más de 50 años']
function ordenDe(clave, store) {
  if (clave === 'aspecto') return (v) => store.aspecto[v]?.orden ?? 99
  if (clave === 'perspectiva') return (v) => store.perspectiva[v]?.orden ?? 99
  if (clave === 'tiempo') return (v) => TIEMPOS.findIndex((t) => t.id === v)
  if (clave === 'momento') return (v) => MOMENTOS.indexOf(v)
  if (clave === 'ambito') return (v) => (v === 'espana' ? 0 : 1)
  return () => 0
}

export function nombreValor(clave, v, store) {
  switch (clave) {
    case 'aspecto': return store.aspecto[v]?.nombre ?? v
    case 'perspectiva': return store.perspectiva[v]?.nombre ?? v
    case 'formato': return store.formatos[v]?.nombre ?? v
    case 'ambito': return store.ambitos[v]?.nombre ?? v
    case 'tiempo': return TIEMPOS.find((t) => t.id === v)?.nombre ?? v
    default: return v
  }
}
