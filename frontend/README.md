# Frontend

Aplicación Vite con un contenedor React y un portfolio independiente servido desde `public/portfolio/`. La experiencia principal es un tablero 3D interactivo construido con Three.js.

## Desarrollo

Desde esta carpeta:

```sh
npm install
npm run dev
```

Comandos disponibles:

```sh
npm run build          # Comprueba TypeScript y genera frontend/dist/
npm run lint           # Ejecuta ESLint
npm run import:puzzles # Importa puzzles desde CSV por stdin
```

El importador de puzzles es una herramienta aparte; no forma parte del tablero principal. Consulta [scripts/README-puzzles.md](scripts/README-puzzles.md) para sus entradas, filtros y archivos de salida.

## Cómo carga la aplicación

1. `index.html` carga `src/main.tsx`.
2. `src/main.tsx` monta React.
3. `src/App.tsx` crea un `iframe` que apunta a `${BASE_URL}portfolio/index.html` y ajusta la altura del viewport en móviles.
4. `public/portfolio/index.html` carga las hojas de estilo y los scripts del portfolio.

Vite copia el contenido de `public/portfolio/` a `dist/portfolio/` sin empaquetar sus scripts. Las rutas de estilos y scripts dentro de `index.html` son relativas al directorio `portfolio`, de modo que funcionan también bajo un prefijo de despliegue.

## Mapa del portfolio

```text
public/portfolio/
├── index.html                 # Estructura de la página y orden de carga
├── styles.css                 # Estilos generales, tablero y paneles
├── pieces.css                 # Estilos de las vistas interactivas de las piezas
└── scripts/
    ├── bootstrap.js           # Referencias a Three.js y preferencia de movimiento
    ├── scene.js               # Escena 3D, cámara, selección, panel y partida
    └── pieces/
        ├── shared.js          # Datos de las secciones y utilidades compartidas
        ├── skills.js          # Vista de habilidades (torre)
        ├── profile.js         # Vista de perfil (rey)
        ├── experience.js      # Vista de experiencia (alfil)
        ├── projects.js        # Vista de proyectos (dama)
        ├── chess.js           # Vista de ajedrez y recorrido (caballo)
        └── contact.js         # Vista de contacto (peón)
```

`scene.js` conserva junto el render de la escena y el modo de partida porque ambos usan variables locales de la misma función `init()` (escena, cámara, renderer y piezas). Las vistas de contenido están separadas por pieza para que se puedan localizar y depurar individualmente.

## Flujo al abrir una pieza

`pieces/shared.js` declara `SECTIONS`, que contiene el identificador, título, contenido inicial y posición de cada pieza. `scene.js` usa esos datos para crear las piezas y sus etiquetas. Al pulsar una pieza, un `Raycaster` de Three.js identifica el objeto 3D; al pulsar una etiqueta, se llama al mismo flujo directamente.

La función `focusOn()` en `scene.js` marca la pieza activa, carga su contenido en `#panel`, ejecuta su inicializador opcional (`SECTIONS[id].init`) y ajusta la cámara según el panel, el encabezado y el tamaño de la ventana. `pieces/*.js` implementa las vistas interactivas que sustituyen el contenido inicial. El botón «Tablero» y Escape cierran el panel.

Las piezas 3D son meshes dentro de un único `<canvas>`, no elementos HTML independientes. En DevTools, **Elements** permite seleccionar el canvas y el panel HTML; para inspeccionar la lógica de cada pieza, abre **Sources** y navega a `portfolio/scripts/pieces/`.

## Orden de scripts

Los scripts son scripts clásicos que se cargan de forma síncrona en el orden listado al final de `index.html`. Comparten el ámbito global de la página; por eso, las declaraciones deben tener nombres únicos y no deben convertirse a módulos ES sin adaptar sus dependencias.

`bootstrap.js` debe cargarse después de Three.js. Después se carga `pieces/shared.js`, luego cada archivo de pieza y, por último, `scene.js`, que consume los datos e inicializadores anteriores.

## Dependencias y límites

- React 19, TypeScript y Vite 8 mantienen y construyen el contenedor de la aplicación.
- Three.js r128 se carga desde cdnjs en tiempo de ejecución; el navegador necesita acceso a ese CDN para mostrar el tablero 3D.
- La partida utiliza un motor provisional implementado en `scene.js`.
- Los componentes de React en `src/components/` no están conectados al `App` actual; la interfaz activa vive en `public/portfolio/`.
- No hay backend conectado al portfolio en este momento.