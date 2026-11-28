# Arquitectura actual

## Aplicación web

```text
Vite (`frontend/index.html`)
└── React (`frontend/src/main.tsx`)
    └── App (`frontend/src/App.tsx`)
        └── iframe → `frontend/public/portfolio/index.html`
            ├── HTML y CSS
            ├── módulos de contenido por pieza
            └── escena Three.js y modo de partida
```

React ocupa la ventana y adapta el alto visible en dispositivos móviles. El portfolio se sirve como documento estático en el `iframe`, aislado de los estilos globales del contenedor. `import.meta.env.BASE_URL` permite servirlo también desde una ruta base configurada para despliegue.

## Portfolio 3D

El documento crea el tablero y las piezas con Three.js r128. Las piezas son objetos 3D dentro de un canvas. Las etiquetas, el encabezado y el panel de contenido son elementos HTML. Un `Raycaster` traduce los clics sobre el canvas en selección de objetos 3D.

Los datos de secciones se mantienen en `public/portfolio/scripts/pieces/shared.js`; cada vista interactiva está en su propio archivo bajo `pieces/`. `scene.js` conecta las piezas, la cámara, el panel y el juego de ajedrez. Consulta [codebase.md](codebase.md) para el mapa detallado y el orden de carga.

## Alcance

El frontend activo no consume una API ni una base de datos. El importador de puzzles de Lichess es una herramienta de preparación de datos separada y no está conectado al portfolio principal.