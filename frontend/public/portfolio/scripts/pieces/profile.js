// --- Rey: perfil en anillo ---
const DIM=[
 ['Identidad','Nicoll Díaz Rendón','Nacida en 2002, vivo en Barcelona. Soy consultora Helpdesk de a3ERP en SIDEAR.'],
 ['Formación','Aprender para construir','CFGS de Desarrollo de Aplicaciones Web e Ingeniería Informática en la UOC, en curso.'],
 ['Experiencia','Software empresarial','Analizo incidencias, entiendo procesos de negocio y busco soluciones técnicas.'],
 ['Intereses','Backend e IA','Desarrollo backend, ingeniería de software e inteligencia artificial.'],
 ['Pensamiento','Mirar varias jugadas adelante','Jugar al ajedrez desde los 12 años me enseñó a analizar problemas, anticipar situaciones y decidir.'],
 ['Objetivo','Hacia el desarrollo de software','Seguir evolucionando hacia el desarrollo de software, especialmente backend e inteligencia artificial.']];
function rArc(r1,r2,a0,a1){const p=(r,a)=>`${(200+r*Math.cos(a)).toFixed(1)},${(150+r*Math.sin(a)).toFixed(1)}`;return `M${p(r2,a0)} A${r2},${r2} 0 0 1 ${p(r2,a1)} L${p(r1,a1)} A${r1},${r1} 0 0 0 ${p(r1,a0)}Z`;}
ACT.dim=v=>{tog('.ring',g=>g.classList.toggle('on',g.dataset.v===v));const d=DIM[+v];DET('rd',`<h3>${d[1]}</h3><p>${d[2]}</p>`);};
function reyInit(){let s=`<svg viewBox='0 0 400 300' role='group' aria-label='Dimensiones de mi perfil' style='width:100%;height:auto;display:block'>`;
  DIM.forEach((d,i)=>{const a0=(-90+i*60+2)*Math.PI/180,a1=a0+56*Math.PI/180,m=(a0+a1)/2,c=Math.cos(m),sn=Math.sin(m);
    s+=`<g class='ring' data-a='dim' data-v='${i}' tabindex='0' role='button' aria-label='${d[0]}' style='animation:fade .6s both;animation-delay:${i*130}ms'><path d='${rArc(66,104,a0,a1)}'/><text x='${200+124*c}' y='${150+124*sn+4}' text-anchor='${c>.3?'start':c<-.3?'end':'middle'}'>${d[0]}</text></g>`;});
  s+=`<text x='200' y='148' fill='#efe3c6' font-size='26' text-anchor='middle' font-family='Georgia,serif'>N·D·R</text><text x='200' y='168' fill='#a89d84' font-size='8.5' letter-spacing='2' text-anchor='middle'>PERFIL</text></svg>`;
  PB(HD('Rey · Sobre mí','Nicoll Díaz Rendón')+s+`<div id='rd'><div class='det'><p class='lead'>Consultora Helpdesk, estudiante de Ingeniería Informática y jugadora de ajedrez. Toca cada segmento para profundizar.</p></div></div>`);}

