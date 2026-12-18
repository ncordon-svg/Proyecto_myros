// Genera supabase/seed.sql a partir de src/data/seed.js.
// Uso: npm run seed:sql
import { writeFileSync } from 'node:fs'
import { seedTables } from '../src/data/tables.js'

const TEXT_ARRAYS = new Set(['variantes'])
const q = (v, col) => {
  if (v === null || v === undefined) return 'null'
  if (TEXT_ARRAYS.has(col)) return v.length ? `array[${v.map((x) => q(x)).join(', ')}]::text[]` : `'{}'::text[]`
  if (typeof v === 'boolean' || typeof v === 'number') return String(v)
  if (typeof v === 'object') return `${q(JSON.stringify(v))}::jsonb`
  return `'${String(v).replaceAll("'", "''")}'`
}
const insert = (table, rows, omit = []) => {
  if (!rows.length) return ''
  const cols = Object.keys(rows[0]).filter((c) => !omit.includes(c))
  const values = rows.map((r) => `  (${cols.map((c) => q(r[c], c)).join(', ')})`).join(',\n')
  return `insert into ${table} (${cols.join(', ')}) values\n${values};\n\n`
}

const t = seedTables()
// Orden de carga: cada tabla después de las que referencia
const orden = ['ambitos', 'secciones', 'aspectos', 'perspectivas', 'formatos', 'organizaciones', 'fuentes', 'contenidos',
  'terminos', 'temas', 'historias', 'recursos', 'contenido_aspectos', 'contenido_perspectivas', 'contenido_fuentes',
  'relaciones', 'lo_esencial', 'lo_esencial_fuentes', 'puntos_clave']

let sql = '-- Generado con «npm run seed:sql» desde src/data/seed.js. No lo edites a mano.\n'
sql += '-- Se ejecuta después de schema.sql. Vacía las tablas antes de cargar, así que puede repetirse.\n\n'
sql += `truncate ${[...orden].reverse().join(', ')}, mensajes restart identity cascade;\n\n`
for (const name of orden) sql += insert(name, t[name], ['id'].filter(() => name === 'puntos_clave'))

const out = new URL('../supabase/seed.sql', import.meta.url)
writeFileSync(out, sql)
console.log(`seed.sql: ${t.contenidos.length} contenidos, ${t.relaciones.length} relaciones, ${t.puntos_clave.length} puntos clave`)
