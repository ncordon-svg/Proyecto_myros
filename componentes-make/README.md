# MYROS · Componentes

Catálogo interactivo de los componentes del prototipo MYROS, hecho para Figma Make.
Reproduce las 40 fichas de la página **Patrones** del archivo de Figma `myros_project` (nodo 85:11720): 01 Contenido, 02 Navegación, 03 Layout, 04 Estado, 05 Feedback y 06 Interacción.

## Qué hay en cada ficha
- **Uso** y **Relaciones**, como en Figma (las relaciones llevan a la ficha de la otra pieza).
- **Propiedades**: un control por cada propiedad de Figma (texto, booleano o variante, con el número de opciones, p. ej. «Estado · 5»).
- **Componente**: la pieza funcionando. Responde al ratón, al teclado y al toque; el estado elegido en «Estado» se fuerza para verlo sin interactuar.
- **Todas las variantes**: la matriz de variantes de Figma, cuando la ficha la tiene.
- Arriba se elige la **sección** (color) y el **tema** claro u oscuro (solo para las piezas con «Tema · 2» en Figma).

La ficha abierta va en la URL (`#06.1`), así se puede enlazar y el botón Atrás funciona.

## Interacciones que se pueden probar
- Búsqueda: «/» va al campo; flechas, Intro y Escape en las sugerencias; filtro por sección; «¿Quisiste decir…?» con erratas (prueba «transicon»).
- Filtros: desplegables, casillas y radios, recuentos, filtros activos, Limpiar y Aplicar (con carga) y el estado vacío con cuatro filtros distintos.
- Menú: plegar y desplegar; cada sección cambia el color.
- Pestañas del panel: flechas, Inicio y Fin.
- Índice alfabético: flechas, Inicio y Fin; las letras sin términos están deshabilitadas.
- Contacto: validación (mínimo 10 caracteres), envío con carga, enviado y error con reintento.
- Carga y error del panel, avisos y botones con estado de carga.

## Móvil y escritorio
Por debajo de 900 px el índice pasa a un cajón (Escape o el velo lo cierran) y los controles se apilan. Las piezas anchas se ajustan al ancho de la pantalla.

## Reutilizado del proyecto
- `src/estilos.css` es la hoja de estilos de la app (`myros-web/src/estilos.css`): tokens de color, tipografía, espacios y clases de las piezas.
- `src/texto.js` viene de `myros-web/src/lib/texto.js` (normalizar y distancia para el buscador).
- La lógica de búsqueda, filtros, panel y contacto sigue la de los componentes de la app (`Panel.jsx`, `Marco.jsx`, `Contacto.jsx`), sin Supabase ni router: el catálogo usa datos de ejemplo de Figma (`src/datos.js`).
- `src/componentes.css` añade lo que la app no tenía como pieza suelta (casilla, radio, botón de icono 32, letra, ancla, menú de Figma) y los estados forzados.
- `src/catalogo.css` es el marco del catálogo, en grises de documentación.

## Dependencias
Solo las que ya tenía el proyecto: React 19, `lucide-react` (iconos), `@fontsource-variable/mona-sans` (tipografía) y Vite. No hace falta ninguna librería más: los controles accesibles son nativos (`fieldset`, `input` radio y checkbox, pestañas ARIA).

## Arrancar
```bash
npm install
npm run dev
```
