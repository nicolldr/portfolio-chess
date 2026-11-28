const SKO={F:['Formación','bF'],P:['Proyecto personal','bP'],E:['Experiencia profesional','bE']};
const SK={
 prog:{n:'Programación',t:[
  ['Java','F','Programación orientada a objetos, clases, interfaces y genéricos, excepciones, lectura y escritura de ficheros, serialización y JSON, persistencia con JPA y aplicaciones con interfaz gráfica.'],
  ['JavaScript','F','Tipos de datos, estructuras de control, vectores y matrices, pilas y colas, manipulación del DOM, eventos y temporizadores.'],
  ['PHP','F','Lógica de servidor, contenido dinámico, separación entre presentación y lógica, conexión con bases de datos y Laravel durante la formación.']]},
 web:{n:'Web',t:[
  ['HTML y CSS','FP','Maquetación, selectores, diseño de interfaces, responsive design, accesibilidad, usabilidad y coherencia visual.'],
  ['React, TypeScript y Vite','P','Las he usado en mi proyecto personal Nicoll Chess para crear interfaces interactivas.'],
  ['Three.js y WebGL','P','Experiencia visual tridimensional de Nicoll Chess: tablero, piezas y cámara.'],
  ['XML y datos','F','XML, DTD, XSLT, XPath, XQuery, RSS y JSON.'],
  ['Servidores web','F','Apache, Nginx y XAMPP.']]},
 db:{n:'Datos',t:[
  ['Modelado','F','Entidades, atributos, relaciones, diagramas entidad-relación y diseño de modelos de datos.'],
  ['SQL','F','Consultas, filtros y ordenación, agrupaciones y agregaciones, JOIN, subconsultas, UNION e INTERSECT, vistas, funciones y transacciones.'],
  ['SQL Server','E','Consultas SQL, trabajo con vistas, desarrollo de cubos de información, Excel conectado a vistas SQL y acceso a datos desde formatos de facturación.'],
  ['JPA y NoSQL','F','Persistencia con JPA, acceso a datos y nociones de NoSQL.']]},
 sys:{n:'Sistemas',t:[
  ['Linux y Windows','F','Ubuntu y terminal, usuarios y grupos, permisos, procesos, discos, particiones y volúmenes, scripts.'],
  ['Servidores','F','VirtualBox, Windows Server, Active Directory, SMB/Samba y NFS.'],
  ['Recursos compartidos','E','Instalaciones desde recursos compartidos con rutas UNC, configuración de permisos, scripts y monitorización de RAM en servidores.'],
  ['Docker','F','Contenedores y despliegue, vistos durante la formación.']]},
 tools:{n:'Herramientas',t:[
  ['Git y GitHub','FP','Control de versiones y seguimiento de cambios; GitLab en la formación y GitHub en mis proyectos.'],
  ['Calidad','F','Depuración, refactorización, pruebas unitarias y dobles de prueba.'],
  ['UML','F','Diagramas de clases, casos de uso, actividades y estados, documentación técnica y generación de código a partir de diagramas.'],
  ['Cloud y CI/CD','F','Primeras prácticas con AWS, publicación de webs en cloud y conceptos de CI/CD.']]},
 erp:{n:'Consultoría ERP',t:[
  ['a3ERP','E','Soporte técnico y funcional, procesos de contabilidad y facturación, instalaciones y actualizaciones, usuarios, perfiles y permisos, demostraciones a clientes.'],
  ['Crystal Reports y QuickReport','E','Elaboración y modificación de formatos de facturación conectados a bases de datos.'],
  ['Incidencias y ticketing','E','Análisis de errores, resolución de incidencias y gestión de correo y ticketing del departamento de consultoría.'],
  ['Proyectos web','E','Justificaciones técnicas de proyectos de Kit Digital y consulta de Google Search Console en determinados proyectos web y SEO.']]}
};

const SECTIONS = {
  king:{k:'Rey · Sobre mí',t:'Quién soy',h:1.9,x:.5,z:-1.5,
    html:'<p>Soy Nicoll, tengo 23 años y trabajo como consultora Helpdesk de a3ERP en SIDEAR, resolviendo incidencias de software empresarial. Mi objetivo: crecer en desarrollo backend e ingeniería de inteligencia artificial.</p><p>Soy curiosa y resolutiva, y me gusta entender cómo funcionan las cosas y llevar las ideas a la práctica.</p><ul><li><strong>Ingeniería Informática</strong>En curso, UOC</li><li><strong>CFGS Desarrollo de Aplicaciones Web</strong>Titulada</li><li><strong>Por qué un tablero</strong>Juego al ajedrez desde los 12 años. Me ha dado pensamiento lógico, cálculo y mejor toma de decisiones, que aplico cada día.</li></ul>'},
  queen:{k:'Dama · Proyectos',t:'Trabajos destacados',h:1.75,x:-2.5,z:2.5,
    html:'<p>Proyectos en desarrollo, todos nacidos de problemas reales.</p><ul><li><strong>Librike · app de bibliotecas personales</strong>Escaneo de ISBN, gestión de ediciones, autores y ubicaciones, colecciones, lecturas y anotaciones. Incluye filtros de análisis literario y IA para catalogar, buscar y descubrir obras. React Native, Expo, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Docker.</li><li><strong>Dashboard + proxy privado para tokens</strong>Un proxy propio entre mis herramientas y los modelos, con un panel para ver y optimizar el consumo de tokens en Codex y Claude Code.</li><li><strong>Apuntes para personas con déficit de atención</strong>Se graba la clase y, con NotebookLM y un skill.md diseñado a medida, se generan apuntes, presentaciones de PowerPoint o vídeos de lo que explicó el profesor.</li><li><strong>Limpiador de archivos</strong>Programa para detectar y limpiar del ordenador los archivos que ya no uso.</li></ul><p><a href="https://github.com/nicolldr/" target="_blank" rel="noopener">Ver más en GitHub</a></p>'},
  rook:{k:'Torre · Habilidades',t:'Mis cimientos',init:()=>skInit(),h:1.2,x:-3.5,z:-2.5,
    html:'<p>Las herramientas con las que construyo.</p><ul><li><strong>Backend</strong>Java y Spring Boot, Python y FastAPI, APIs REST</li><li><strong>Inteligencia artificial</strong>API de OpenAI, agentes con herramientas externas, NLP, búsqueda semántica</li><li><strong>Datos</strong>SQL Server, PostgreSQL, SQLAlchemy, Alembic, Pandas</li><li><strong>Infraestructura</strong>AWS, Docker, Git y GitHub</li><li><strong>Móvil</strong>React Native y Expo</li></ul>'},
  bishop:{k:'Alfil · Experiencia',t:'Trayectoria',h:1.5,x:2.5,z:-.5,
    html:'<ul><li><strong>Consultora Helpdesk · a3ERP (SIDEAR)</strong>Donde hice las prácticas. Soporte técnico, asesoría a clientes y resolución de incidencias, combinando informática, atención al cliente y conocimientos financieros.</li><li><strong>Almacén de Mango · Lliçà d’Amunt</strong>Turnos de noche mientras hacía las prácticas de DAW y asistía a clase.</li><li><strong>Atención al cliente y ventas · Emergia</strong>Empecé a los 19. Aprendí sobre precios de electricidad y la parte humana de resolver los problemas de cada cliente.</li></ul>'},
  knight:{k:'Caballo · Ajedrez',t:'Mi pasión, mi primer proyecto',h:1.45,x:1.5,z:3.5,
    html:'<p>Juego desde los 12 años. He competido en campeonatos de Cataluña y de España y en torneos abiertos internacionales.</p><ul><li><strong>Elo estándar</strong>FIDE: 1828 · Catalán: 1946.</li><li><strong>Docencia</strong>Clases particulares y grupales para niños de distintos niveles, también en inglés.</li><li><strong>Casal de ajedrez</strong>Lo creé con 18 años: más de 40 inscritos en 5 semanas y, en los años siguientes, más de 80 niños.</li><li><strong>Lo que me aporta</strong>Análisis, concentración, anticipación, planificación y toma de decisiones.</li></ul>'},
  pawn:{k:'Peón · Contacto',t:'Hagamos una jugada',h:1,x:-.5,z:.5,
    html:'<p>Todo gran proyecto empieza con un primer movimiento. Si quieres colaborar o hablar de backend e IA, escríbeme.</p><ul><li><strong>LinkedIn</strong><a href="https://www.linkedin.com/in/nicolldiazrendon/" target="_blank" rel="noopener">/in/nicolldiazrendon</a></li><li><strong>GitHub</strong><a href="https://github.com/nicolldr/portfolio-chess" target="_blank" rel="noopener">github.com/nicolldr/portfolio-chess</a></li></ul>'}
};


const ACT={},mot=!reduce;
function PB(h){panel.innerHTML=h;panel.onclick=e=>{const el=e.target.closest&&e.target.closest('[data-a]');if(el&&ACT[el.dataset.a])ACT[el.dataset.a](el.dataset.v,el);};panel.onkeydown=e=>{const t=e.target;if((e.key==='Enter'||e.key===' ')&&t.tagName==='g'&&t.dataset.a){e.preventDefault();ACT[t.dataset.a](t.dataset.v,t);}};}
const HD=(k,t,p)=>`<div class='k'>${k}</div><h2>${t}</h2>${p?`<p class='lead'>${p}</p>`:''}`;
const DET=(id,h)=>{const d=document.getElementById(id);if(d)d.innerHTML=`<div class='det'>${h}</div>`;};
const LI=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const tog=(sel,fn)=>document.querySelectorAll(sel).forEach(fn);

