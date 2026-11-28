# Portfolio de Nicoll Díaz Rendón

Portfolio web interactivo cuya navegación principal es un tablero de ajedrez 3D. Al seleccionar una pieza se abre una sección sobre el perfil, los proyectos, las habilidades, la experiencia, el ajedrez o el contacto.

## Ejecutar

Desde `frontend/`:

```sh
npm install
npm run dev
```

Para crear la versión de producción o revisar los tipos de TypeScript:

```sh
npm run build
```

Otros comandos están documentados en [frontend/README.md](frontend/README.md).

## Código y documentación

- [Guía del código](docs/codebase.md): archivos, responsabilidades y flujo de interacción.
- [Arquitectura](docs/architecture.md): cómo se conectan Vite, React y el portfolio.
- [Importador de puzzles](frontend/scripts/README-puzzles.md): herramienta opcional que prepara datos desde Lichess.

El portfolio que se ejecuta actualmente está en `frontend/public/portfolio/`. React mantiene el contenedor de pantalla completa y carga el documento del portfolio en un `iframe`. No hay una API backend conectada a esta experiencia.