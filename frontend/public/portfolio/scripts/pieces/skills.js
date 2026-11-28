// --- Torre: ecosistema ---
ACT.cat=v=>skCat(v);ACT.tech=(v,el)=>skTech(el.dataset.k,+el.dataset.i);
function skCat(k){tog('.skg',g=>g.classList.toggle('on',g.dataset.v===k));tog('.skl',l=>l.classList.toggle('on',l.id==='skl-'+k));
  document.getElementById('skt').innerHTML=`<div class='chips'>${SK[k].t.map((t,i)=>`<button type='button' class='chip' style='animation-delay:${i*60}ms' data-a='tech' data-k='${k}' data-i='${i}'>${t[0]}</button>`).join('')}</div>`;
  DET('skd',`<p style='color:#a89d84'>Elige una tecnología para ver qué he trabajado con ella.</p>`);}
function skTech(k,i){const t=SK[k].t[i];
  document.querySelectorAll('#skt .chip').forEach((chip,j)=>chip.classList.toggle('on',j===i));
  DET('skd',`<h3>${t[0]}</h3>${[...t[1]].map(c=>`<span class='bd ${SKO[c][1]}'>${SKO[c][0]}</span>`).join('')}<p>${t[2]}</p>`);}
function skInit(){const ks=Object.keys(SK);
  let s=`<svg viewBox='0 0 400 270' role='group' aria-label='Áreas técnicas' style='width:100%;height:auto;display:block;margin:4px 0'><defs><radialGradient id='gl'><stop offset='0' stop-color='#d4141c' stop-opacity='.6'/><stop offset='1' stop-color='#d4141c' stop-opacity='0'/></radialGradient></defs><circle cx='200' cy='135' r='125' fill='url(#gl)' opacity='.5'/>`;
  [[62,'3 5',70,1],[112,'2 7',110,-1]].forEach(o=>{s+=`<circle cx='200' cy='135' r='${o[0]}' fill='none' stroke='rgba(239,227,198,.16)' stroke-dasharray='${o[1]}'>${mot?`<animateTransform attributeName='transform' type='rotate' from='0 200 135' to='${360*o[3]} 200 135' dur='${o[2]}s' repeatCount='indefinite'/>`:''}</circle>`;});
  const P=ks.map((k,i)=>{const a=-Math.PI/2+i*Math.PI/3;return[k,200+150*Math.cos(a),135+92*Math.sin(a)];});
  P.forEach(([k,x,y],i)=>{s+=`<line class='skl' id='skl-${k}' x1='200' y1='135' x2='${x}' y2='${y}'/>`+(mot?`<circle r='2.6' fill='#ff5a60'><animateMotion dur='${3+i*.5}s' repeatCount='indefinite' path='M200,135 L${x},${y}'/></circle>`:'');});
  s+=`<circle class='skc' cx='200' cy='135' r='36'/><text x='200' y='133' fill='#efe3c6' font-size='14' text-anchor='middle' font-family='Georgia,serif'>Nicoll</text><text x='200' y='147' fill='#a89d84' font-size='8' letter-spacing='1.5' text-anchor='middle'>ECOSISTEMA</text>`;
  P.forEach(([k,x,y],i)=>{s+=`<g class='skg' data-a='cat' data-v='${k}' tabindex='0' role='button' aria-label='${SK[k].n}'><circle cx='${x}' cy='${y}' r='23'/><text x='${x}' y='${y+4}'>0${i+1}</text><text x='${x}' y='${y+39}' style='font-size:10.5px'>${SK[k].n}</text></g>`;});
  PB(HD('Torre · Habilidades','Mi ecosistema técnico','Toca un área y después una tecnología. Cada una indica de dónde viene el conocimiento.')+s+`</svg><div class='leg'>${Object.values(SKO).map(o=>`<span class='bd ${o[1]}'>${o[0]}</span>`).join('')}</div><div id='skt'></div><div id='skd'></div>`);}

