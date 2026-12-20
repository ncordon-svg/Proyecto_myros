// «Para seguir aprendiendo» en las fichas de término: sugerencias fuera de MYROS y dentro.
// Se calculan con los datos de cada término, así todas las fichas tienen el bloque.
// YouTube y Wikipedia se enlazan como búsqueda: MYROS no ha revisado cada resultado y lo dice.
// Para añadir un vídeo o artículo concreto ya revisado, ponlo en EXTRA[id].lecturas (detalle-extra.js).

// Organización de referencia por aspecto (solo las que están en los datos, con su web)
const ORG_ASPECTO = {
  entender: 'felgtbi', descubrir: 'felgtbi', nombrar: 'felgtbi', 'nombrar-desde-fuera': 'felgtbi', contar: 'felgtbi',
  acompanar: 'chrysallis', derechos: 'felgtbi', cuerpo: 'felgtbi', espacios: 'triangulo', explicar: 'triangulo',
}

const consulta = (titulo) => (/trans|género|lgtbi/i.test(titulo) ? titulo : `${titulo} trans`)

export function sugerencias(store, c, fuenteIds = [], curadas = []) {
  const items = [...curadas]
  items.push({
    tipo: 'Vídeos · YouTube', titulo: `Vídeos sobre «${c.titulo}»`, externo: true,
    url: `https://www.youtube.com/results?search_query=${encodeURIComponent(consulta(c.titulo))}`,
    nota: 'Resultados de búsqueda en YouTube. MYROS no ha revisado cada vídeo.',
  })
  items.push({
    tipo: 'Artículo · Wikipedia', titulo: `«${c.titulo}» en Wikipedia`, externo: true,
    url: `https://es.wikipedia.org/w/index.php?search=${encodeURIComponent(c.titulo)}`,
    nota: 'Búsqueda en la enciclopedia libre, en castellano.',
  })
  const webs = new Set(items.map((x) => x.url))
  for (const id of fuenteIds) {
    const f = store.fuentes[id]
    if (!f?.url || webs.has(f.url)) continue
    const org = store.organizaciones[f.organizacion_id]
    items.push({ tipo: `Fuente · ${org?.nombre || 'Externa'}`, titulo: f.titulo, url: f.url, externo: true, nota: 'Una de las fuentes de esta ficha.' })
    webs.add(f.url)
  }
  const org = store.organizaciones[ORG_ASPECTO[c.aspectos[0]]]
  if (org?.web && !webs.has(org.web)) {
    items.push({ tipo: `${org.tipo === 'asociación' ? 'Asociación' : 'Organización'} · ${org.nombre}`, titulo: `Web de ${org.nombre}`, url: org.web, externo: true, nota: 'Información, guías y atención directa.' })
  }
  // Dentro de MYROS: temas, recursos e historias del mismo aspecto que no estén ya en «Para saber más»
  const yaEnlazados = new Set(store.relaciones.flatMap((r) => (r.origen_id === c.id ? [r.destino_id] : r.destino_id === c.id ? [r.origen_id] : [])))
  const orden = { tema: 0, recurso: 1, historia: 2 }
  const internos = store.contenidos
    .filter((x) => x.tipo in orden && !yaEnlazados.has(x.id) && x.aspectos.some((a) => c.aspectos.includes(a)))
    .sort((a, b) => Number(b.aspectos[0] === c.aspectos[0]) - Number(a.aspectos[0] === c.aspectos[0]) || orden[a.tipo] - orden[b.tipo])
  const huecos = Math.max(1, 6 - items.length)
  for (const x of internos.slice(0, huecos)) items.push({ tipo: `${x.seccion.nombre} · MYROS`, titulo: x.titulo, contenido: x, nota: x.resumen_card })
  return items.slice(0, 6)
}

// Otros términos del mismo aspecto principal, por orden alfabético
export function mismoAspecto(store, c, max = 6) {
  const yaEnlazados = new Set(store.relaciones.flatMap((r) => (r.origen_id === c.id ? [r.destino_id] : r.destino_id === c.id ? [r.origen_id] : [])))
  const todos = store.contenidos.filter((x) => x.tipo === 'termino' && x.id !== c.id && x.aspectos[0] === c.aspectos[0])
    .sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'))
  return { lista: todos.filter((x) => !yaEnlazados.has(x.id)).slice(0, max), total: todos.length + 1 }
}
