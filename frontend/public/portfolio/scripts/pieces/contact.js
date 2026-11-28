// --- Peón: coronación y contacto ---
function peonInit(){const sq=[0,1,2,3,4,5].map(i=>`<rect x='10' y='${10+i*40}' width='60' height='40' fill='rgba(239,227,198,${i%2?.07:.02})'/>`).join('');
  const q=`<text x='40' y='48' font-size='38' text-anchor='middle' fill='#d4141c' ${mot?`style='opacity:0;animation:fade .6s 3.1s forwards'`:''}>♛</text>`;
  const svg=`<svg viewBox='0 0 80 260' aria-hidden='true' style='width:90px;flex:none'><rect x='10' y='10' width='60' height='240' fill='none' stroke='rgba(239,227,198,.2)'/>${sq}${mot?`<text class='pw' x='40' y='238' font-size='38' text-anchor='middle' fill='#efe3c6'>♟</text>`:''}${q}</svg>`;
  const cta=(h,t,s)=>`<a class='cta' href='${h}' target='_blank' rel='noopener'><span>${t}<small>${s}</small></span><span>↗</span></a>`;
  PB(`<div style='display:flex;gap:18px;align-items:center;margin-bottom:14px'>${svg}<div style='flex:1'>${HD('Peón · Contacto','Coronar la jugada','Un peón que avanza con constancia acaba coronando. Si quieres conversar, aquí me tienes.')}</div></div>`+cta('https://linkedin.com/in/nicolldiazrendon/','LinkedIn','linkedin.com/in/nicolldiazrendon')+cta('https://github.com/nicolldr/portfolio-chess','GitHub','github.com/nicolldr/portfolio-chess')+`<p class='note'>Gracias por recorrer el tablero.</p>`);}
SECTIONS.king.init=reyInit;SECTIONS.queen.init=reinaInit;SECTIONS.bishop.init=alfilInit;SECTIONS.knight.init=caballoInit;SECTIONS.pawn.init=peonInit;

