# Portfolio de Nicoll Díaz Rendón

Portfolio interactivo construido con React, TypeScript y Vite. La experiencia central es un tablero de ajedrez 3D que sirve como navegación: cada pieza abre una sección sobre el perfil, los proyectos, las habilidades, la experiencia, el ajedrez y el contacto.

## Ejecutar el proyecto

Desde esta carpeta (`frontend`):

```bash
npm install
npm run dev
```

Vite mostrará la dirección local en la que se puede abrir el portfolio. Para generar la versión de producción y revisar los tipos de TypeScript:

```bash
npm run build
```

También está disponible `npm run lint` para revisar el código con ESLint.

## Arquitectura

- `index.html` contiene el documento de entrada de Vite, los metadatos y el elemento raíz de React.
- `src/main.tsx` monta la aplicación React.
- `src/App.tsx` es el contenedor React del portfolio. Mantiene el documento visual dentro de un `iframe` mediante `srcDoc`, aislando el CSS y el JavaScript del portfolio de los estilos globales de la aplicación.
- `src/portfolioDocument.ts` guarda el documento HTML completo como una cadena versionada junto al código fuente. El proyecto no depende de los HTML de diseño originales ni de archivos externos para construir esa vista.
- `src/App.css` y `src/index.css` hacen que el contenedor y el `iframe` ocupen toda la ventana.

El documento integrado conserva el marcado, los estilos y la lógica interactiva del diseño responsive. El contenido de cada sección se define en el objeto `SECTIONS`; las etiquetas del tablero se generan a partir de esos datos.

## Tablero e interacciones

Three.js crea la escena 3D en el navegador: tablero, marco, piezas, materiales, luces y sombras. Un `Raycaster` identifica la pieza seleccionada; los controles HTML asociados a cada sección también permiten abrirla directamente. Al seleccionar una pieza, la cámara se desplaza hacia ella y aparece un panel con su contenido. El botón «Tablero» y la tecla Escape vuelven a la vista general.

El diseño responsive adapta el encuadre de la cámara a la relación de aspecto y al espacio que ocupa el panel. En pantallas estrechas o en orientación vertical, el panel se sitúa en la parte inferior y las etiquetas muestran una forma abreviada para caber sobre el tablero. En pantallas horizontales, el panel queda a un lado y la cámara compensa su ancho para mantener la pieza visible. También contempla áreas seguras del dispositivo, cambios de tamaño y la preferencia del sistema por movimiento reducido.

Three.js r128 se carga desde cdnjs, como en el documento original. Por ello, el navegador necesita conexión para descargar esa biblioteca y dibujar la escena 3D.

## Flujo de trabajo con IA

El desarrollo se apoyó en la automatización de tareas y en conocimientos prácticos de inteligencia artificial para trabajar con un agente de código. Una única `skill.md` propia reúne el contexto del proyecto, las instrucciones técnicas y los criterios que el agente necesita para ejecutar el flujo de trabajo de forma consistente.

Centralizar esas pautas en una skill permite reutilizar el mismo proceso entre iteraciones, reducir instrucciones repetidas y orientar al agente para analizar el diseño, implementar cambios, integrar el resultado en React y comprobar la compilación. La IA funciona como parte de un proceso dirigido: las decisiones sobre el contenido, el diseño y los cambios finales siguen bajo revisión y control de la autora.

## Tecnologías

- React 19 y TypeScript
- Vite 8
- Three.js r128 (cargado desde cdnjs en tiempo de ejecución)
- CSS y JavaScript para los estilos y las interacciones del documento integrado
- ESLint para análisis estático
