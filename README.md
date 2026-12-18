# MYROS web

Prototipo JTBD-01 de MYROS llevado a código: un solo lugar para informarse sobre las realidades trans, ordenado por secciones y aspectos.
Diseño: Figma `myros_project`, página Prototipo (1:6). Tarea 05 del máster IA para UX/UI (LABASAD).

## Qué hay
- **Inicio**: secciones con recuento real, novedades, recomendado según la perspectiva y aspectos.
- **Cuatro secciones** (Personas y voces, Glosario Trans, Información, Recursos), cada una con su color y su forma de ordenar.
- **Panel lateral** con Búsqueda (con «¿Quisiste decir…?»), Filtros (en la URL, compartibles), Vista previa, Información y Fuentes.
- **Fichas** con plantilla propia por tipo: término, tema (paso a paso), historia y recurso.
- **Aspectos** Entender, Nombrar y Derechos, con «Lo esencial».
- **Contacto**: guarda el mensaje en Supabase (tabla `mensajes`, solo inserción).
- Estados de carga, error con «Reintentar», lista vacía y versión móvil (menú en cajón y panel a pantalla completa).

## Componentes (Figma Make)
`componentes-make/` es un proyecto aparte con el catálogo interactivo de las 40 fichas de Patrones: propiedades, variantes, estados e interacciones, en claro y oscuro, para móvil y escritorio. Reutiliza `src/estilos.css`. Se importó a Figma Make como «MYROS · Componentes». Ver `componentes-make/README.md`.

## Stack
React 19 + Vite, React Router, supabase-js, lucide-react y Mona Sans. Se publica en Vercel.

## Datos
- `src/data/seed.js`: única fuente de los datos de ejemplo (41 contenidos y 40 relaciones).
- `supabase/schema.sql`: tablas, relaciones, índices y políticas RLS (lectura pública solo de lo publicado; los mensajes solo se insertan).
- `supabase/seed.sql`: generado con `npm run seed:sql`. Se puede volver a ejecutar sin duplicar.
- `npm run test:db`: prueba el esquema y los datos en una base PostgreSQL local (PGlite), incluidos los permisos del visitante anónimo.

Sin `.env`, la app usa los datos locales y lo avisa con una franja «Modo de prueba».

## Arrancar
```bash
npm install
cp .env.example .env   # y rellena la URL y la clave anon de Supabase
npm run dev
```

## Supabase
1. Crea un proyecto.
2. En SQL Editor ejecuta `supabase/schema.sql` y después `supabase/seed.sql`.
3. Copia la URL y la clave `anon` (Project Settings › API) en `.env` y en las variables de entorno de Vercel.

## GitHub Pages

Demo pública: https://ncordon-svg.github.io/Proyecto_myros/ (catálogo de componentes en `/componentes/`).

- La publica `.github/workflows/pages.yml` en cada push a `componentes-make` o `main`. Compila con `BASE_PATH=/Proyecto_myros/`, que fija la ruta base de Vite y del router; en local y en Vercel la base sigue siendo `/`.
- Es una SPA: al compilar se copia `index.html` como `404.html` para que recargar cualquier ruta funcione.
- No usa servidor ni Supabase: lee los datos de ejemplo de `src/data/seed.js` y avisa con «Modo de prueba». La carga y el error de las vistas previas se simulan (0,4 s; error la primera vez en Fundación Triángulo) y el formulario de contacto no envía nada. Para guardar mensajes de verdad hace falta Supabase (variables `VITE_SUPABASE_*` como secretos del flujo) o publicar en Vercel.

## Vercel
Importa el repositorio, añade `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` y despliega. `vercel.json` redirige todas las rutas a la app.
