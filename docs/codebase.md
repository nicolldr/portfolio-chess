# Guía del código

Esta guía describe el código que se ejecuta en el portfolio actual y dónde cambiar cada parte.

## Punto de entrada

- `frontend/index.html`: metadatos y elemento raíz de React.
- `frontend/src/main.tsx`: monta `<App />` en `#root`.
- `frontend/src/App.tsx`: mantiene el viewport y carga `portfolio/index.html` dentro de un `iframe`.
- `frontend/src/App.css` y `frontend/src/index.css`: estilos del contenedor React y del viewport. No contienen los estilos internos del tablero.

## Documento del portfolio

`frontend/public/portfolio/index.html` es la página independiente cargada dentro del iframe. Contiene el encabezado, las etiquetas, el panel, los controles del modo de juego y el orden de carga de los recursos.

- `styles.css`: layout general, tablero, encabezado, panel y responsive.
- `pieces.css`: estilos de gráficos SVG, controles, tarjetas, etiquetas y vistas interactivas de las piezas.
- `scripts/bootstrap.js`: obtiene `window.THREE` y la preferencia `prefers-reduced-motion`.

Three.js r128 se descarga de cdnjs mediante el `<script>` de `index.html`.

## Archivos por pieza

| Pieza | Archivo | Responsabilidad |
| --- | --- | --- |
| Rey | `scripts/pieces/profile.js` | Perfil y visualización interactiva de sus dimensiones. |
| Dama | `scripts/pieces/projects.js` | Tarjetas de proyectos, estados, stack y simulaciones visuales. |
| Torre | `scripts/pieces/skills.js` | Áreas técnicas, tecnologías y procedencia de los conocimientos. |
| Alfil | `scripts/pieces/experience.js` | Recorrido visual de la experiencia profesional. |
| Caballo | `scripts/pieces/chess.js` | Recorrido visual de la trayectoria ajedrecística. |
| Peón | `scripts/pieces/contact.js` | Vista de contacto y enlaces. |

`pieces/shared.js` contiene `SECTIONS`, los datos iniciales de cada sección, el catálogo de habilidades (`SK`, `SKO`) y utilidades compartidas como `PB`, `HD`, `DET` y `tog`. Cada archivo de pieza añade el inicializador de su sección y registra las acciones interactivas que usa su panel.

Para actualizar una sección, revisa sus datos iniciales en `SECTIONS` y su vista en el archivo asociado. Los datos iniciales se muestran antes o en ausencia de una vista especializada; las vistas especializadas reemplazan el contenido del panel al abrir esa pieza.

## Escena, cámara y partida

`frontend/public/portfolio/scripts/scene.js` contiene el runtime compartido:

- Construye las geometrías del tablero y las piezas, luces y materiales.
- Registra los objetos seleccionables y genera las etiquetas HTML a partir de `SECTIONS`.
- Detecta selección mediante `THREE.Raycaster` y abre/cierra el panel con `focusOn()`, el botón de retorno y Escape.
- Ejecuta `SECTIONS[id].init` cuando la sección tiene una vista especializada.
- Calcula el encuadre de cámara en función de la pieza, el panel, el encabezado, el viewport y la orientación.
- Implementa la partida de ajedrez y su motor provisional.

La escena y la partida comparten el ámbito local de `init()`: usan el mismo renderer, cámara, escena y colecciones de piezas. Por esa razón se mantienen en un solo archivo de runtime. Las vistas y el contenido de cada pieza sí están aislados por archivo.

## Canvas y DevTools

El tablero no está formado por nodos HTML separados. Three.js dibuja sus objetos 3D dentro de un solo `<canvas>`; por eso **Elements** selecciona el canvas como conjunto. El panel y las etiquetas sí son HTML.

Para depurar una pieza, abre **Sources** en las herramientas del navegador y navega a `portfolio/scripts/pieces/<pieza>.js`. También puedes poner breakpoints en `scene.js` en `focusOn()`, `shot()` o `pick()`.

Los archivos `pieces/*.js` se cargan como scripts clásicos y en el orden de `index.html`. Comparten el ámbito global de la página: conserva ese orden y evita redeclarar nombres globales.

## Comandos

Desde `frontend/`:

```sh
npm run dev
npm run build
npm run lint
```

El importador de puzzles se ejecuta aparte y lee el CSV por `stdin`. Su funcionamiento se documenta en [scripts/README-puzzles.md](../frontend/scripts/README-puzzles.md).