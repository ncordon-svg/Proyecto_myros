# MYROS web · punto de partida (17/12/2026)

## Decisiones
- Proyecto desde cero (no hay código de partida): React + Vite, React Router, supabase-js, lucide-react y Mona Sans desde npm. Se publica en Vercel.
- Alcance: recorrido completo (elegido por el usuario), con una plantilla por tipo de contenido, filtros y búsqueda reales.
- Cuentas: GitHub sí; Supabase y Vercel faltan. Crearlas e iniciar sesión le toca al usuario.
- Node 26.15.1 está en `~/.local/share/node-v26.15.1/bin`, fuera del PATH.
- Figma solo tiene escritorio (1440 × 900): el móvil hay que resolverlo en código.
- Contacto: el prototipo no tiene estados de envío ni de error; el código los necesita.

## Figma · archivo A9PlrUMj4AXoiIdue3OHhg, página 1:6
Contenido completo de cada pantalla (marco que se desplaza):
Home 327:2092 · Voces 326:3115 · Glosario 326:2977 · Información 326:3035 · Recursos 326:3064 · Entender 626:2744 · Nombrar 327:2347 · Derechos 626:2782 · Tema DNI 326:2923 · Término identidad 628:7781 · Término nombre sentido 628:7835 · Historia DNI 628:7889 · Recurso protocolo 326:3090 · Genéricas: término 981:45592, tema 981:46330, historia 981:47187, recurso 981:48034.
Los textos de las demás fichas están en las acciones de las cards, como variables `vista/*` (colección 624:3284): título, entradilla, punto-1…3, dato-1…6, etiqueta.
Respuestas de preguntas y pasos 2–4: propiedades de las instancias, no texto visible.
Componentes (página 85:11720): vista previa 406:5051 · filtros 473:3807 · opciones de filtro 175:1382 · búsqueda 216:2107 · sin resultados de búsqueda 216:2252 · lista vacía 1017:3209 · carga 880:14238 · error 880:14475 · avisos 955:4068 · contacto 955:4117 · índice 460:3075 · menú 767:5891.

## Tokens (General · Glosario · Voces · Información · Recursos)
- claro base: #d6ffd7 #c3eafe #e0c5ff #f7f1ce #ffdcbb
- claro superficie: #c5f4cb #b3e0f8 #d7b8f9 #ece4bd #fbd0a9
- oscuro base, texto e icono principal, borde fuerte: #003c3d #163a79 #420b5c #4a2b03 #870000
- énfasis, texto secundario: #13625c #1e5ba2 #642788 #704d1a #ab3105
- borde default: #59a88c #509bd5 #9d66c8 #ac9159 #e07838
- oscuro superficie: #054d4b #19498c #511770 #5b3a0c #971b02
- espacio: 4 8 12 16 24 32 48 64 · panel 380 · barra 52 · menú 48/240 · bandas 48 (página) y 36 (panel)
- tipo: H1 36/44 −0,72 · H2 24/32 −0,24 · H3 18/24 · H4 14/20 (Medium) · Base 16/24 · Pequeño 14/20 · Nota 12/16 · Etiqueta 11/16 +0,66 mayúsculas

## Estado (18/12/2026)
Hecho: datos y SQL (test:db pasa), app completa, probada en el navegador a 1440, 1280 y 375 de ancho (recorrido principal, filtros, vista previa, ficha, búsqueda con errata, validación de Contacto y pantalla de error con Reintentar).
Decisiones: recuentos reales en lugar de los de Figma (42/128/36/94); audio de las historias desactivado («en preparación») porque no hay archivo; las páginas de sección tiñen toda la interfaz.
El servidor de pruebas se arranca desde la terminal: macOS no deja al panel del navegador leer Documentos.

## Falta
Supabase (proyecto, schema.sql y seed.sql, URL y clave anon), repositorio en GitHub y despliegue en Vercel con las dos variables; después, probar la URL publicada en otra sesión del navegador y el envío de Contacto.

## 19/12/2026 · Filtros, pie y panel (cambios de Figma)

- Pie de filtros con los estados de `panel/estado-pie`: Vacío, Solo aplicados, Con selección y Sin resultados (aviso y Aplicar desactivado). Sin la sección «Filtros aplicados»: lo aplicado se ve en la barra sobre el listado.
- Etiquetas de «Filtros activos» en tema invertido; Aplicar en el oscuro y Limpiar con texto y borde oscuros. Limpiar vacía lo elegido y lo aplicado; ambos se desactivan si no hay nada.
- Un solo desplegable abierto, con apertura animada (grid-template-rows, 250 ms).
- El panel derecho desplaza el contenido en escritorio (≥ 1100 px); la zona de pestañas de la barra crece con él (300 ms). Con el panel abierto la barra oculta Buscar y Filtrar, que ya son pestañas. En listados hay un botón Filtrar en la barra.
- La plantilla de Figma de 18 campos × 12 opciones no se ha pasado: la app solo filtra por campos que existen en los datos.
- Fichas como en Figma: la de término sin bloque «Definición», «Se dice / Se evita», «Cuándo usarlo» y «En la ley» uno bajo otro, «No confundir con»; en recurso «A quién le sirve» y «Quién lo publica»; «Para saber más» en todas.
- Panel de fichas y aspectos con las pestañas «En esta página» (03.14, resalta el apartado que se lee) y «Relacionados» (03.15); «Información» ya no lleva el índice. El catálogo de componentes tiene las mismas fichas nuevas.
