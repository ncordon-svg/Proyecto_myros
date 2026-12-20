// Prueba schema.sql + seed.sql en un Postgres local (PGlite) y comprueba los permisos
// del visitante anónimo, igual que en Supabase. Uso: npm run test:db
import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'
import { contenidos } from '../src/data/seed.js'

// El total sale de los datos, para no tener que cambiar la prueba cada vez que se añade un contenido
const TOTAL = contenidos.length

const read = (f) => readFileSync(new URL(`../supabase/${f}`, import.meta.url), 'utf8')
const db = new PGlite()
let fallos = 0
const ok = (cond, msg) => { console.log(`${cond ? 'OK   ' : 'FALLO'} ${msg}`); if (!cond) fallos++ }

// Supabase ya trae estos roles; aquí hay que crearlos.
await db.exec(`create role anon nologin; create role authenticated nologin;`)
try {
  await db.exec(read("schema.sql"))
  await db.exec(read("seed.sql"))
  await db.exec(read("seed.sql"))
} catch (e) { console.error("Error de SQL:", e.message); process.exit(1) } // se puede repetir sin duplicar

const n = async (sql) => Number((await db.query(sql)).rows[0].n)
ok(await n('select count(*) n from contenidos') === TOTAL, `hay ${TOTAL} contenidos`)
ok(await n(`select count(*) n from contenidos c join secciones s on s.id = c.seccion_id where s.tipo_contenido = 'termino'`) === await n('select count(*) n from terminos'), 'cada término tiene su fila de detalle')
ok(await n('select count(*) n from relaciones r left join contenidos c on c.id = r.destino_id where c.id is null') === 0, 'ninguna relación apunta a una ficha inexistente')
ok(await n(`select count(*) n from puntos_clave where aspecto_id is not null`) === 12, '«Lo esencial» de 3 aspectos con 4 puntos')

// Visitante anónimo
await db.exec(`set role anon`)
ok(await n('select count(*) n from contenidos') === TOTAL, 'anon lee los contenidos publicados')
await db.exec(`insert into mensajes (texto, pagina) values ('Falta la guía de Galicia, por favor.', '/recursos')`)
ok(true, 'anon envía un mensaje de contacto')
let leido = true
try { await db.query('select * from mensajes') } catch { leido = false }
ok(!leido, 'anon no puede leer los mensajes')
let corto = true
try { await db.exec(`insert into mensajes (texto) values ('hola')`) } catch { corto = false }
ok(!corto, 'un mensaje de menos de 10 letras se rechaza')
let editado = true
try { await db.exec(`update contenidos set titulo = 'x'`) } catch { editado = false }
ok(!editado, 'anon no puede editar contenidos')
await db.exec('reset role')
await db.exec(`update contenidos set estado = 'borrador' where id = 'drag'`)
await db.exec('set role anon')
ok(await n('select count(*) n from contenidos') === TOTAL - 1, 'un borrador no se ve desde la web')

console.log(fallos ? `\n${fallos} comprobaciones fallidas` : '\nTodo correcto')
process.exit(fallos ? 1 : 0)
