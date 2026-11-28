const DECOR = [['pawn',-3.5,-.5],['pawn',-2.5,.5],['pawn',3.5,.5],['pawn',.5,2.5],['pawn',-3.5,2.5],['pawn',2.5,2.5],['rook',3.5,-3.5],['bishop',-.5,3.5],['pawn',1.5,-2.5]];

const tagsEl = document.getElementById('tags'), panel = document.getElementById('panel');
const tagEls = {};
Object.entries(SECTIONS).forEach(([id,s],i)=>{
  const b=document.createElement('button'); b.className='tag'; b.type='button';
  const p=s.k.split(' · '); b.innerHTML='<b>0'+(i+1)+'</b><span>'+p[0]+' · </span>'+p[1]; b.setAttribute('aria-label',s.k); b.onclick=()=>focusOn(id); tagsEl.appendChild(b); tagEls[id]=b;
});

let renderer;
try{ renderer=new T.WebGLRenderer({antialias:true,alpha:true}); }catch(e){ renderer=null; }
if(!renderer){ document.body.classList.add('nogl'); document.getElementById('hint').style.display='none'; }
else init();

function init(){
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.outputEncoding=T.sRGBEncoding;
  renderer.toneMapping=T.ACESFilmicToneMapping; renderer.toneMappingExposure=1.15;
  renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFSoftShadowMap;
  document.body.prepend(renderer.domElement);

  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(38,1,.1,100);
  scene.add(new T.HemisphereLight(0xfff1dd,0x2a1210,.7));
  const key=new T.DirectionalLight(0xfff0d8,1.7); key.position.set(-6,9,5); key.castShadow=true;
  key.shadow.mapSize.set(1024,1024); const sc=key.shadow.camera; sc.left=sc.bottom=-7; sc.right=sc.top=7; sc.far=30;
  scene.add(key);
  const rim=new T.DirectionalLight(0xff3a3a,1.2); rim.position.set(6,4,-8); scene.add(rim);

  // Tablero
  const board=new T.Group();
  const sqL=new T.MeshStandardMaterial({color:0x4a3f36,roughness:.55,metalness:.1});
  const sqD=new T.MeshStandardMaterial({color:0x17110f,roughness:.5,metalness:.15});
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){
    const m=new T.Mesh(new T.BoxGeometry(1,.2,1),(i+j)%2?sqD:sqL);
    m.position.set(i-3.5,-.1,j-3.5); m.receiveShadow=true; board.add(m);
  }
  const frame=new T.Mesh(new T.BoxGeometry(8.7,.3,8.7),new T.MeshStandardMaterial({color:0x0c0808,roughness:.4,metalness:.4}));
  frame.position.y=-.27; board.add(frame); scene.add(board);

  // Piezas
  const P={
    pawn:[[0,0],[.4,0],[.42,.07],[.34,.16],[.17,.4],[.27,.46],[.27,.52],[.15,.58],[.2,.72],[.17,.84],[0,.88]],
    rook:[[0,0],[.42,0],[.44,.08],[.34,.2],[.26,.7],[.36,.78],[.36,.98],[0,.98]],
    bishop:[[0,0],[.42,0],[.44,.08],[.3,.2],[.14,.7],[.28,.78],[.28,.86],[.14,.95],[.22,1.15],[.12,1.4],[0,1.42]],
    queen:[[0,0],[.45,0],[.47,.08],[.32,.22],[.15,.9],[.32,1],[.32,1.1],[.2,1.15],[.34,1.5],[.14,1.5],[0,1.5]],
    king:[[0,0],[.45,0],[.47,.08],[.32,.22],[.16,.95],[.34,1.05],[.34,1.15],[.2,1.2],[.3,1.45],[0,1.5]],
    knight:[[0,0],[.42,0],[.44,.07],[.36,.18],[0,.2]]
  };
  const lathe=(pts,mat)=>new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),40),mat);
  function makePiece(type,mat){
    const g=new T.Group(); g.add(lathe(P[type],mat));
    if(type==='rook') for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,b=new T.Mesh(new T.BoxGeometry(.16,.16,.16),mat);b.position.set(Math.cos(a)*.3,1.06,Math.sin(a)*.3);b.rotation.y=-a;g.add(b);}
    if(type==='queen'){const s=new T.Mesh(new T.SphereGeometry(.13,20,16),mat);s.position.y=1.62;g.add(s);}
    if(type==='bishop'){const s=new T.Mesh(new T.SphereGeometry(.1,20,16),mat);s.position.y=1.5;g.add(s);}
    if(type==='king'){const a=new T.Mesh(new T.BoxGeometry(.12,.42,.12),mat),b=new T.Mesh(new T.BoxGeometry(.34,.12,.12),mat);a.position.y=1.72;b.position.y=1.78;g.add(a,b);}
    if(type==='knight'){
      const s=new T.Shape(); s.moveTo(-.32,0);s.lineTo(.32,0);s.lineTo(.28,.45);s.quadraticCurveTo(.3,.75,.5,.82);s.lineTo(.46,.95);s.lineTo(.12,1.3);s.lineTo(-.08,1.38);s.quadraticCurveTo(-.4,1,-.32,0);
      const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),mat);
      m.position.set(0,.2,-.15); g.add(m); g.rotation.y=-.5;
    }
    g.traverse(o=>{if(o.isMesh){o.castShadow=true;}});
    return g;
  }
  const ivory=()=>new T.MeshStandardMaterial({color:0xeadfc2,roughness:.32,metalness:.25,emissive:0x000000});
  const wine=new T.MeshStandardMaterial({color:0x7d1218,roughness:.3,metalness:.35});
  const pieces={}, hit=[];
  Object.entries(SECTIONS).forEach(([id,s])=>{
    const g=makePiece(id,ivory()); g.position.set(s.x,0,s.z); g.userData.id=id; scene.add(g); pieces[id]=g; hit.push(g);
  });
  DECOR.forEach(([t,x,z])=>{const g=makePiece(t,wine); g.position.set(x,0,z); scene.add(g);});

  // Cámara: cada cue es un plano completo
  const sheetMq=matchMedia('(max-width:720px), (orientation:portrait)'); let cw=innerWidth,ch=innerHeight; const TH=.344; const dir=new T.Vector3(0,.34,.94).normalize();
  const home=()=>{const a=cw/ch,mobile=sheetMq.matches,d=Math.max(14.4,6.4/(TH*Math.max(a,mobile?0.67:0.58)))*(mobile?1.02:1);const view=mobile?new T.Vector3(0,.82,.57):new T.Vector3(0,.75,.66);return{pos:view.normalize().multiplyScalar(d),look:new T.Vector3(0,0,0)};};
  function shot(id){
    if(!id) return home();
    const s=SECTIONS[id], a=cw/ch, tgt=new T.Vector3(s.x,s.h*.5,s.z), headerH=(document.querySelector('header')?.offsetHeight||0)/ch; let dist;
    if(sheetMq.matches){
      const g=Math.max(-.62,Math.min(.62,(panel.offsetHeight||ch*.5)/ch-headerH));
      dist=Math.max(s.h/(.5*(1-g)*2*TH),1.1/(TH*a),3);
      tgt.y-=g*dist*TH;
    }else{
      const f=Math.min(.6,((panel.offsetWidth||400)+40)/cw);
      dist=Math.max(s.h/(.55*2*TH),2.8,1.1/(TH*a));
      tgt.y+=headerH*dist*TH;
      tgt.x+=(s.x<0?-1:1)*f*dist*TH*a;
    }
    return {pos:tgt.clone().addScaledVector(dir,dist),look:tgt};
  }
  let current=null, goal=home();
  camera.position.set(0,18,16); const look=new T.Vector3(0,0,0);

  function resize(){cw=renderer.domElement.clientWidth||innerWidth;ch=renderer.domElement.clientHeight||innerHeight;renderer.setSize(cw,ch,false);camera.aspect=cw/ch;camera.updateProjectionMatrix();if(!current)goal=home();else goal=shot(current);}
  new ResizeObserver(resize).observe(renderer.domElement); addEventListener('orientationchange',()=>setTimeout(resize,250)); resize();

  // Selección
  const ray=new T.Raycaster(), mouse=new T.Vector2(); let hover=null;
  let drag=null,suppressClick=false;
  const pick=e=>{mouse.set(e.clientX/cw*2-1,-(e.clientY/ch)*2+1);ray.setFromCamera(mouse,camera);
    const h=ray.intersectObjects(hit,true)[0]; if(!h)return null; let o=h.object; while(o&&!o.userData.id)o=o.parent; return o?o.userData.id:null;};
  renderer.domElement.addEventListener('pointermove',e=>{ if(current||e.pointerType==='touch')return; hover=pick(e); renderer.domElement.style.cursor=hover?'pointer':'default';});
  renderer.domElement.addEventListener('click',e=>{ if(current)return; const id=pick(e); if(id)focusOn(id); });

  window.focusOn=function(id){
    current=id; document.body.classList.add('focus');
    const s=SECTIONS[id]; panel.classList.toggle('left',s.x<0); panel.innerHTML='<div class="k">'+s.k+'</div><h2>'+s.t+'</h2>'+s.html;
    if(s.init)s.init(); panel.scrollTop=0; panel.classList.add('open'); goal=shot(id);
  };
  function release(){ current=null; goal=home(); document.body.classList.remove('focus'); panel.classList.remove('open'); }
  document.getElementById('back').onclick=release;
  addEventListener('keydown',e=>{if(e.key==='Escape'&&current)release();});

  // Bucle de render
  const clock=new T.Clock(), v=new T.Vector3(); let t0=0; const hintEl=document.getElementById('hint'),boardCorners=[[-4.35,-4.35],[-4.35,4.35],[4.35,-4.35],[4.35,4.35]].map(([x,z])=>new T.Vector3(x,-.42,z));
  function tick(){
    const dt=Math.min(clock.getDelta(),.05); t0+=dt;
    const k=reduce?1:1-Math.exp(-3.2*dt);
    camera.position.lerp(goal.pos,k); look.lerp(goal.look,k); camera.lookAt(look);
    if(sheetMq.matches){let boardBottom=0;for(const corner of boardCorners){const projected=corner.clone().project(camera);boardBottom=Math.max(boardBottom,(-projected.y*.5+.5)*ch);}hintEl.style.top=Math.round(boardBottom+12)+'px';}
    Object.entries(pieces).forEach(([id,g])=>{
      const on=(id===hover||id===current);
      g.traverse(o=>{if(o.isMesh)o.material.emissive.setHex(on?0x5a3a12:0x000000);});
      g.position.y+=(((on&&!reduce)?.12:0)-g.position.y)*.12;
      if(id==='knight')g.rotation.y=-.5+(on?Math.sin(t0*1.2)*.3:0);
      v.set(g.position.x,SECTIONS[id].h+.35,g.position.z).project(camera);
      tagEls[id].style.transform='translate('+((v.x*.5+.5)*cw)+'px,'+((-v.y*.5+.5)*ch)+'px) translate(-50%,-100%)';
    });
    renderer.render(scene,camera);
    requestAnimationFrame(tick);
  }
  
/* ===== MODO PARTIDA ===== */
  const N8=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],K8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
  const ok=(f,r)=>f>=0&&f<8&&r>=0&&r<8;
  function attacked(b,i,by){const f=i&7,r=i>>3,d=by==='w'?-1:1;
    const at=(x,y,t)=>{if(!ok(x,y))return false;const p=b[y*8+x];return p&&p[0]===by&&t.includes(p[1]);};
    if(at(f-1,r+d,'P')||at(f+1,r+d,'P'))return true;
    for(const[a,c]of N8)if(at(f+a,r+c,'N'))return true;
    for(const[a,c]of K8)if(at(f+a,r+c,'K'))return true;
    for(const[a,c]of K8){let x=f+a,y=r+c;while(ok(x,y)){const p=b[y*8+x];if(p){if(p[0]===by&&(p[1]==='Q'||(p[1]==='R'&&(!a||!c))||(p[1]==='B'&&a&&c)))return true;break;}x+=a;y+=c;}}
    return false;}
  function pseudo(s){const{b,turn:t,ep,c}=s,o=t==='w'?'b':'w',out=[],dr=t==='w'?1:-1;
    for(let i=0;i<64;i++){const p=b[i];if(!p||p[0]!==t)continue;const f=i&7,r=i>>3,k=p[1];const add=(to,x)=>out.push(Object.assign({from:i,to},x));
      if(k==='P'){const r1=r+dr;
        if(ok(f,r1)&&!b[r1*8+f]){add(r1*8+f,{pr:r1===0||r1===7});if(r===(t==='w'?1:6)&&!b[(r+2*dr)*8+f])add((r+2*dr)*8+f,{dbl:1});}
        for(const df of[-1,1]){const x=f+df;if(!ok(x,r1))continue;const to=r1*8+x,q=b[to];if(q&&q[0]===o)add(to,{pr:r1===0||r1===7});else if(to===ep)add(to,{ep:r*8+x});}
      }else if(k==='N'||k==='K'){
        for(const[a,d]of(k==='N'?N8:K8)){const x=f+a,y=r+d;if(!ok(x,y))continue;const q=b[y*8+x];if(!q||q[0]===o)add(y*8+x);}
        if(k==='K'){const h=t==='w'?0:7;if(i===h*8+4&&!attacked(b,i,o)){
          if(c[t+'k']&&!b[h*8+5]&&!b[h*8+6]&&b[h*8+7]===t+'R'&&!attacked(b,h*8+5,o))add(h*8+6,{cs:[h*8+7,h*8+5]});
          if(c[t+'q']&&!b[h*8+3]&&!b[h*8+2]&&!b[h*8+1]&&b[h*8]===t+'R'&&!attacked(b,h*8+3,o))add(h*8+2,{cs:[h*8,h*8+3]});}}
      }else{for(const[a,d]of K8){if(k==='R'&&a&&d)continue;if(k==='B'&&!(a&&d))continue;
        let x=f+a,y=r+d;while(ok(x,y)){const q=b[y*8+x];if(!q)add(y*8+x);else{if(q[0]===o)add(y*8+x);break;}x+=a;y+=d;}}}}
    return out;}
  function apply(s,m){const b=s.b.slice(),c=Object.assign({},s.c),p=b[m.from],t=s.turn;
    b[m.to]=m.pr?t+'Q':p;b[m.from]=null;if(m.ep!==undefined)b[m.ep]=null;if(m.cs){b[m.cs[1]]=b[m.cs[0]];b[m.cs[0]]=null;}
    if(p[1]==='K'){c[t+'k']=c[t+'q']=false;}
    for(const q of[m.from,m.to]){if(q===0)c.wq=false;if(q===7)c.wk=false;if(q===56)c.bq=false;if(q===63)c.bk=false;}
    return{b,c,turn:t==='w'?'b':'w',ep:m.dbl?(m.from+m.to)/2:-1};}
  const kingSq=(b,t)=>b.indexOf(t+'K');
  const legal=s=>{const t=s.turn,o=t==='w'?'b':'w';return pseudo(s).filter(m=>{const n=apply(s,m);return !attacked(n.b,kingSq(n.b,t),o);});};
  const inCheck=s=>attacked(s.b,kingSq(s.b,s.turn),s.turn==='w'?'b':'w');
  // Motor provisional (material + centro, 3 plies). Aquí se enchufará el módulo que juegue con mi nivel.
  const VAL={P:100,N:320,B:330,R:500,Q:900,K:0};
  function evalS(s){let e=0;for(let i=0;i<64;i++){const p=s.b[i];if(!p)continue;const cen=10-(Math.abs((i&7)-3.5)+Math.abs((i>>3)-3.5))*2;const x=VAL[p[1]]+('PNB'.includes(p[1])?cen:0);e+=p[0]==='w'?x:-x;}return e;}
  function nega(s,d,a,b){if(!d){const e=evalS(s);return s.turn==='w'?e:-e;}const ms=legal(s);if(!ms.length)return inCheck(s)?-99999-d:0;
    for(const m of ms){const x=-nega(apply(s,m),d-1,-b,-a);if(x>=b)return b;if(x>a)a=x;}return a;}
  function chooseMove(s){let best=null,bv=-1e9;for(const m of legal(s)){const x=-nega(apply(s,m),2,-1e9,1e9)+Math.random()*30;if(x>bv){bv=x;best=m;}}return best;}

  // Estado y 3D de la partida
  let game=false,G=null,pm=[],sel=-1,busy=false,over=false,gid=0,oldP=[],hitSave=[],gamePieces=[],anims=[];
  const marks=new T.Group();scene.add(marks);
  const gstat=document.getElementById('gstat'),st=t=>gstat.textContent=t;
  const sqPos=i=>new T.Vector3((i&7)-3.5,0,3.5-(i>>3));
  const mkMat=c=>c==='w'?ivory():wine.clone();
  const TYPE={P:'pawn',N:'knight',B:'bishop',R:'rook',Q:'queen',K:'king'};
  const ease=u=>1-Math.pow(1-u,3);
  const tw=(d,dur,fn,done)=>anims.push({t0:performance.now()+d,dur,fn,done});
  (function loopA(){const n=performance.now();for(const a of anims.slice()){const u=(n-a.t0)/a.dur;if(u<0)continue;const k=Math.min(u,1);a.fn(ease(k));if(k>=1){const i=anims.indexOf(a);if(i>=0)anims.splice(i,1);a.done&&a.done();}}requestAnimationFrame(loopA);})();
  const glow=(g,h)=>g&&g.traverse(o=>{if(o.isMesh)o.material.emissive.setHex(h);});
  function newPiece(p,i){const g=makePiece(TYPE[p[1]],mkMat(p[0]));if(p==='bN')g.rotation.y=Math.PI-.5;g.userData.sq=i;g.userData.col=p[0];const to=sqPos(i);g.position.copy(to);g.scale.setScalar(0);scene.add(g);gamePieces.push(g);pm[i]=g;return g;}
  function newGame(){gid++;anims.length=0;gamePieces.forEach(g=>scene.remove(g));gamePieces=[];pm=Array(64).fill(null);marks.clear();sel=-1;over=false;busy=true;
    const back='RNBQKBNR';G={b:Array(64).fill(null),c:{wk:1,wq:1,bk:1,bq:1},turn:'w',ep:-1};
    for(let f=0;f<8;f++){G.b[f]='w'+back[f];G.b[8+f]='wP';G.b[48+f]='bP';G.b[56+f]='b'+back[f];}
    let n=0;st('Colocando las piezas…');
    G.b.forEach((p,i)=>{if(!p)return;const g=newPiece(p,i),h=5+Math.random()*3,last=++n===32;
      tw(250+n*32,650,e=>{g.scale.setScalar(1);g.position.y=(1-e)*h;},last?()=>{busy=false;st('Tu turno · blancas');}:null);});}
  function startGame(){if(game)return;game=true;current=null;document.body.classList.remove('focus');panel.classList.remove('open');document.body.classList.add('game');
    oldP=scene.children.filter(o=>o.isGroup&&o!==board&&o!==marks);hitSave=hit.slice();hit.length=0;hover=null;
    newGame();goal=home();oldP.forEach((o,i)=>tw(i*20,420,e=>o.scale.setScalar(1-e),()=>scene.remove(o)));}
  function exitGame(){if(!game)return;game=false;gid++;anims.length=0;document.body.classList.remove('game');
    gamePieces.forEach(g=>scene.remove(g));gamePieces=[];marks.clear();
    oldP.forEach((o,i)=>{o.scale.setScalar(0);scene.add(o);tw(i*30,450,e=>o.scale.setScalar(e));});hit.push(...hitSave);goal=home();}
  function clearSel(){if(sel>=0)glow(pm[sel],0);sel=-1;marks.clear();}
  function select(i,mv){clearSel();sel=i;glow(pm[i],0x6b4a14);
    mv.filter(m=>m.from===i).forEach(m=>{const cap=G.b[m.to]||m.ep!==undefined;
      const d=new T.Mesh(new T.CylinderGeometry(cap?.4:.2,cap?.4:.2,.03,28),new T.MeshBasicMaterial({color:cap?0xd4141c:0xe0b64a,transparent:true,opacity:.6}));
      const p=sqPos(m.to);d.position.set(p.x,.03,p.z);marks.add(d);});}
  function squareFromPlane(e){mouse.set(e.clientX/cw*2-1,-(e.clientY/ch)*2+1);ray.setFromCamera(mouse,camera);const p=new T.Vector3();if(!ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),p))return -1;const f=Math.floor(p.x+4),r=Math.floor(4-p.z);return ok(f,r)?r*8+f:-1;}
  function squareAt(e){mouse.set(e.clientX/cw*2-1,-(e.clientY/ch)*2+1);ray.setFromCamera(mouse,camera);
    const h=ray.intersectObjects(gamePieces.filter(g=>g.parent),true)[0];
    if(h){let o=h.object;while(o&&o.userData.sq===undefined)o=o.parent;if(o)return o.userData.sq;}
    const p=new T.Vector3();if(!ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),p))return -1;
    const f=Math.floor(p.x+4),r=Math.floor(4-p.z);return ok(f,r)?r*8+f:-1;}
  function doMove(m){busy=true;clearSel();
    const g=pm[m.from],cap=m.ep!==undefined?pm[m.ep]:pm[m.to],to=sqPos(m.to),from=g.position.clone(),kn=G.b[m.from][1]==='N',col=g.userData.col;
    pm[m.from]=null;if(m.ep!==undefined)pm[m.ep]=null;
    if(cap)tw(120,350,e=>cap.scale.setScalar(1-e),()=>scene.remove(cap));
    pm[m.to]=g;g.userData.sq=m.to;
    tw(0,520,e=>{g.position.lerpVectors(from,to,e);g.position.y=Math.sin(e*Math.PI)*(kn?.9:.25);});
    if(m.cs){const r=pm[m.cs[0]],rf=r.position.clone(),rt=sqPos(m.cs[1]);pm[m.cs[0]]=null;pm[m.cs[1]]=r;r.userData.sq=m.cs[1];tw(0,520,e=>r.position.lerpVectors(rf,rt,e));}
    G=apply(G,m);const id=gid;
    tw(0,540,()=>{},()=>{if(id!==gid)return;if(m.pr){scene.remove(g);const q=newPiece(col+'Q',m.to);q.scale.setScalar(1);}busy=false;after();});}
  function after(){const ms=legal(G),chk=inCheck(G);
    if(!ms.length){over=true;st(chk?(G.turn==='b'?'Jaque mate · ¡has ganado!':'Jaque mate · gana el rival'):'Tablas por ahogado');return;}
    if(G.turn==='w'){st('Tu turno · blancas'+(chk?' · Jaque':''));return;}
    st('El rival piensa…');busy=true;const id=gid;
    setTimeout(()=>{if(id!==gid||!game)return;const m=chooseMove(G);busy=false;doMove(m);},450);}
  renderer.domElement.addEventListener('pointerdown',e=>{if(!game||busy||over||G.turn!=='w'||e.button!==0)return;const i=squareAt(e);if(i<0||!G.b[i]||G.b[i][0]!=='w')return;const moves=legal(G).filter(m=>m.from===i);if(!moves.length)return;const piece=pm[i];drag={from:i,piece,moves,origin:piece.position.clone(),startX:e.clientX,startY:e.clientY,moved:false};renderer.domElement.setPointerCapture(e.pointerId);select(i,legal(G));e.preventDefault();});
  renderer.domElement.addEventListener('pointermove',e=>{if(!drag)return;if(Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)>5)drag.moved=true;if(!drag.moved)return;mouse.set(e.clientX/cw*2-1,-(e.clientY/ch)*2+1);ray.setFromCamera(mouse,camera);const p=new T.Vector3();if(ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),p)){drag.piece.position.x=p.x;drag.piece.position.z=p.z;drag.piece.position.y=.3;}});
  renderer.domElement.addEventListener('pointerup',e=>{if(!drag)return;const d=drag;drag=null;if(!d.moved){d.piece.position.copy(d.origin);return;}suppressClick=true;const to=squareFromPlane(e),move=d.moves.find(m=>m.to===to);if(move)doMove(move);else{d.piece.position.copy(d.origin);clearSel();}});
  renderer.domElement.addEventListener('click',e=>{if(suppressClick){suppressClick=false;return;}if(!game||busy||over||G.turn!=='w')return;const i=squareAt(e);if(i<0)return;const mv=legal(G);
    const t=sel>=0&&mv.find(m=>m.from===sel&&m.to===i);if(t){doMove(t);return;}
    if(G.b[i]&&G.b[i][0]==='w')select(i,mv);else clearSel();});
  document.getElementById('play').onclick=startGame;
  document.getElementById('gnew').onclick=()=>{if(game)newGame();};
  document.getElementById('gexit').onclick=exitGame;
  tick();
}
