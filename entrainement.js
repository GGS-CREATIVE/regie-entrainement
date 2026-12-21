// Cahier d'exercices posé à côté de la Régie. Il lit ce que fait l'élève et valide chaque étape.
(function(){
const $=s=>document.querySelector(s),F=$('#regie'),K='regie-entrainement-v1',TEST=/[?&]test/.test(location.search);
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'),dort=ms=>new Promise(r=>setTimeout(r,ms));
const maj=t=>String(t).toUpperCase(),copie=o=>JSON.parse(JSON.stringify(o));
let P;try{P=JSON.parse(localStorage.getItem(K))||{};}catch(e){P={};}P.ex=P.ex||{};P.df=P.df||{};
const LQ=(location.search.match(/[?&]lang=(fr|en)/)||[])[1];if(LQ)P.lang=LQ;if(!P.lang)P.lang=/^en/i.test(navigator.language||'')?'en':'fr';
const EN=window.EN||{},LG=()=>P.lang==='en',T=s=>LG()&&EN[s]||s,L=(f,e)=>LG()?e:f;
const garde=()=>{try{localStorage.setItem(K,JSON.stringify(P));}catch(e){}};
let R=null,W=null,D=null,MODELE=null,ids0=null; // Régie, sa fenêtre, son document, culte d'exemple
const T0={ex:0,et:0};let TOU=[],M={};

/* ---------- mise en place : la Régie garde toujours la place dont elle a besoin ---------- */
function taille(){const w=$('#scene').clientWidth,h=$('#scene').clientHeight;if(!w)return;const k=Math.min(1,w/1360);F.style.width=Math.round(w/k)+'px';F.style.height=Math.round(h/k)+'px';F.style.transform=k<1?'scale('+k+')':'';}
addEventListener('resize',taille);

/* ---------- ce que voit le contrôle ---------- */
const REF={};const at=r=>{if(!REF[r]){const x=R.resolveRef(r);if(!x.ok)throw Error('Référence inconnue : '+r);REF[r]={at:String([x.vs[0].b,x.vs[0].c,x.vs[0].vf]),lab:R.verseGroup(x.vs).label,n:x.vs.length};}return REF[r];};
const diapo=x=>x&&x.g.slides[x.i],verset=(x,r)=>{const s=diapo(x);if(!s||s.kind!=='verse'||!s.at)return false;const a=at(r);return String(s.at)===a.at&&(a.n<2||x.g.label===a.lab);};
const titreCh=x=>{const s=diapo(x);return s&&s.kind==='song'&&!s.bi?s.title:'';};
const cle=()=>{const l=R.S.live;return R.S.mode+'|'+(l?l.g.kind+l.g.label+l.i:'');};
const h={get R(){return R;},get S(){return R.S;},get C(){return R.C;},get d(){return D;},get m(){return M;},docs:DOCS,$:s=>D.querySelector(s),D:()=>R.D,
 vp:r=>verset(R.S.prev,r),vl:r=>!R.S.mode&&verset(R.S.live,r),lp:()=>R.S.prev?R.S.prev.g.slides.length:0,
 sl:()=>diapo(R.S.live),tl:()=>{const s=diapo(R.S.live);return s&&s.lines?s.lines.map(l=>l.t).join(' '):'';},kl:()=>R.S.mode?'':(diapo(R.S.live)||{}).kind,
 cp:t=>titreCh(R.S.prev)===t,cl:t=>!R.S.mode&&titreCh(R.S.live)===t,
 ix:n=>R.C.programme.findIndex(p=>p.fr===n),prog:rx=>R.C.programme.findIndex(p=>rx.test(p.fr.trim())),
 itp:n=>!!R.S.prev&&R.S.prev.g.item!=null&&R.S.prev.g===R.GROUPS[h.ix(n)],itl:n=>!R.S.mode&&!!R.S.live&&R.S.live.g.item!=null&&R.S.live.g.item===h.ix(n)&&(R.S.live.g.kind!=='verse'||R.S.live.g===R.GROUPS[h.ix(n)]),
 dur:n=>{const p=R.C.programme[h.ix(n)];if(!p)return 0;const m=t=>+t.slice(0,2)*60+ +t.slice(3);return m(p.fin)-m(p.t);},
 touche:(...k)=>TOU.some(x=>x.t>=T0.et&&k.includes(x.k)),bouge:()=>cle()!==M.cle,
 vue:v=>D.getElementById('v-'+v).classList.contains('on'),
 dlg:rx=>{const A=[...D.querySelectorAll('.dlg.on')],d=A.pop();return rx?!!d&&rx.test((d.querySelector('.dlg-h')||d).textContent):!!d;},
 toast:rx=>R.TOASTS.some(x=>x.t>=T0.et&&rx.test(x.m)),ev:(k,rx)=>!!R.J&&R.J.ev.some(e=>e.t>=T0.ex&&e.k===k&&(!rx||rx.test(e.q||''))),
 cherche:rx=>!!R.J&&R.J.ev.some(e=>{const m=e.t>=T0.et&&e.k==='info'&&String(e.q).match(/^Recherche « (.*?) »/);return m&&rx.test(m[1]);}),
 proj:()=>!!R.PW,ret:()=>!!R.RW,ferme:()=>{if(R.PW)R.PW.close();if(R.RW)R.RW.close();},hl:r=>Object.keys(R.S.hl[at(r).lab]||{}).length,
 auProg:t=>R.C.programme.some(p=>(p.songs||[]).some(id=>R.C.chants[id]&&R.C.chants[id].titre===t)),
 pts:()=>R.C.enseignement.filter(x=>x.pt).length,A:()=>R.C.annonces?R.C.annonces.items:[],bib:id=>R.bibGet(id)||{x:'',t:''},
 memeRef:(a,b)=>{const x=a&&R.resolveRef(a);return !!x&&x.ok&&R.verseGroup(x.vs).label===at(b).lab;},
 long:(n,l)=>R.bandeau().some(p=>p.pts.some(x=>x.n===n&&R.vLong(x[l]))),edite:()=>!!(D.activeElement&&D.activeElement.isContentEditable),
 fais:L=>joue(L,true),
 async doc(k){await joue(['fichier #dropf|'+k,'clic D [data-ok]','attends 120'],true);}};

/* ---------- démonstration : les mêmes gestes que l'élève ---------- */
let HALO=null,SEUL=0;
function halo(el){if(!el){if(HALO)HALO.remove();HALO=null;return;}
  if(el.offsetParent!==null||el.getClientRects().length){const a=el.getBoundingClientRect();if(a.top<60||a.bottom>W.innerHeight-40)el.scrollIntoView({block:'center'});}
  const r=el.getBoundingClientRect();if(!HALO||!HALO.isConnected){const st=D.getElementById('halocss')||D.head.appendChild(Object.assign(D.createElement('style'),{id:'halocss',textContent:'.halo{position:fixed;pointer-events:none;z-index:2147483000;border:4px solid #FFD54A;border-radius:12px;box-shadow:0 0 0 3px rgba(0,0,0,.6),0 0 0 9999px rgba(8,3,4,.4);transition:all .2s ease-out}'}));HALO=D.createElement('div');HALO.className='halo';D.body.appendChild(HALO);}
  Object.assign(HALO.style,{left:r.left-9+'px',top:r.top-9+'px',width:r.width+18+'px',height:r.height+18+'px'});}
const trouve=sel=>{let root=D;if(sel.startsWith('D ')){const A=[...D.querySelectorAll('.dlg.on')];root=A.pop();sel=sel.slice(2);if(!root)return null;}
  const [s,t]=sel.split('@@');const L=[...root.querySelectorAll(s)];return (t?L.find(e=>e.textContent.includes(t)):L[0])||null;};
async function attendEl(sel,max=4000){const f=Date.now()+max;for(;;){const e=trouve(sel);if(e)return e;if(Date.now()>f)throw Error('Introuvable : '+sel);await dort(40);}}
const souris=(e,t,x={})=>e.dispatchEvent(new W.MouseEvent(t,Object.assign({bubbles:true,cancelable:true,view:W},x)));
const foc=e=>{let vu=false;const f=()=>vu=true;e.addEventListener('focus',f,{once:true});e.focus();if(!vu){e.removeEventListener('focus',f);e.dispatchEvent(new W.FocusEvent('focus'));}};
const val=(e,v)=>{const p=e.tagName==='TEXTAREA'?W.HTMLTextAreaElement:e.tagName==='SELECT'?W.HTMLSelectElement:W.HTMLInputElement;Object.getOwnPropertyDescriptor(p.prototype,'value').set.call(e,v);};
const ev=(e,t)=>e.dispatchEvent(new W.Event(t,{bubbles:true}));
async function fichiers(L){const dt=new W.DataTransfer();for(const k of L.split(','))dt.items.add(await DOCS.fichier(k,R));return dt;}
async function clicEl(e){souris(e,'mousedown');if(/^(INPUT|TEXTAREA)$/.test(e.tagName)&&!/^(checkbox|radio|file)$/.test(e.type))foc(e);souris(e,'mouseup');if(e.isConnected)e.click();}
// hote : élément à montrer pour cette action
const cible=a=>{const i=a.indexOf(' '),v=a.slice(0,i),r=a.slice(i+1);if(['clic','dbl','tape','change','ecrit','mot','regle','coche','remplace','coupe','clicsi'].includes(v))return r.split('|')[0];
  if(v==='md')return r;if(v==='fichier')return {'#dropf':'#dropz','#bgFile':'#bgBox','#culIn':'D .dlg-f label'}[r.split('|')[0]];if(v==='colle')return '#pasteTa';if(v==='dbln')return r.split('|')[0]+'[data-i]';if(v==='visuel')return '.annc[data-a="'+r.split('|')[0]+'"]';if(v==='culte')return '.cul1[data-id="'+r+'"]';return null;};
async function joue(L,vite){
  for(const a of L){const i=a.indexOf(' '),v=a.slice(0,i),r=a.slice(i+1),[s,x,y]=r.split('|'),moi=SEUL;
    if(v==='attends'){await dort(+r);continue;}
    if(v==='attendsver'){const [lg,id]=r.split(' ');for(let k=0;k<200&&R.S.ver[lg]!==id;k++)await dort(50);continue;}
    const c=cible(a);let el=null;if(v==='clicsi'){await dort(150);el=trouve(s);if(!el)continue;}else if(c&&v!=='visuel')el=await attendEl(c);
    if(!vite){if(v==='touche')touchette(r);else if(el||v==='visuel'){halo(el||await attendEl(c));}await dort(v==='touche'?550:850);if(moi!==SEUL)return;}
    if(v==='clic'||v==='clicsi'||v==='md')await clicEl(v==='md'?el:trouve(c)||el);
    else if(v==='dbl'||v==='dbln'){const q=()=>v==='dbl'?trouve(s):D.querySelectorAll(s)[+x];q().click();await dort(30);souris(q(),'dblclick');}
    else if(v==='tape'){foc(el);if(vite){val(el,x);ev(el,'input');}else{val(el,'');for(const ch of x){val(el,el.value+ch);ev(el,'input');await dort(70);if(moi!==SEUL)return;}await dort(450);}}
    else if(v==='touche'){const t=D.activeElement&&D.activeElement!==D.body?D.activeElement:D.body;t.dispatchEvent(new W.KeyboardEvent('keydown',{key:r,bubbles:true,cancelable:true}));t.dispatchEvent(new W.KeyboardEvent('keyup',{key:r,bubbles:true}));}
    else if(v==='change'||v==='regle'){val(el,x);ev(el,v==='regle'?'input':'change');if(v==='regle')ev(el,'change');}
    else if(v==='coche')el.click();
    else if(v==='ecrit'){foc(el);el.textContent=x;ev(el,'input');el.blur();el.dispatchEvent(new W.FocusEvent('blur'));}
    else if(v==='remplace'){foc(el);val(el,el.value.split(x).join(y));ev(el,'input');}
    else if(v==='coupe'){foc(el);val(el,el.value.split(/\n\s*\n/).filter((b,k,A)=>k<A.findIndex(z=>z.includes(x))).join('\n\n'));ev(el,'input');ev(el,'change');el.blur();}
    else if(v==='mot'){const [p,q]=x.split('-'),z=k=>el.querySelector('[data-hw="'+k+'"]');souris(z(p),'mousedown');if(q){for(let k=+p.slice(1)+1;k<=+q.slice(1);k++){souris(z(p[0]+k),'mouseover');if(!vite)await dort(120);}}souris(z(q||p),'mouseup');}
    else if(v==='fichier'){const e=D.querySelector(s),dt=await fichiers(x);e.files=dt.files;ev(e,'change');}
    else if(v==='colle'){foc(el);val(el,DOCS.D[r].copie);ev(el,'input');}
    else if(v==='visuel'){const dt=await fichiers(x),e=trouve(c);e.dispatchEvent(new W.DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:dt}));await dort(300);}
    else if(v==='culte'){el.querySelector('[data-o]').click();}
    else if(v==='role'){const li=[...D.querySelectorAll('.vfr')].find(z=>z.textContent.includes(s)),e=li.querySelector('select');if(!vite){halo(li);await dort(900);}val(e,x);ev(e,'change');}
    else throw Error('Geste inconnu : '+a);
    await dort(vite?45:420);if(moi!==SEUL)return;}
  halo(null);}
const NOMT={Enter:'Entrée',ArrowRight:'→',ArrowLeft:'←',ArrowUp:'↑',ArrowDown:'↓',Escape:'Échap',' ':'Espace'};
function touchette(k){let e=D.getElementById('touchette');if(!e){e=D.createElement('div');e.id='touchette';D.body.appendChild(e);e.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:2147483001;background:#F7F0E2;color:#6B0F1A;font:500 30px "IBM Plex Mono",monospace;padding:14px 26px;border-radius:12px;box-shadow:0 5px 0 #C9B48E,0 0 0 2px #2A1216;pointer-events:none';}
  e.textContent=NOMT[k]||(k.length===1?maj(k):k);e.hidden=false;e.style.display='';clearTimeout(e._t);e._t=setTimeout(()=>e.style.display='none',800);}

/* ---------- état de départ ---------- */
function culteDe(genre,id){const c=copie(MODELE);if(genre==='vide'){c.programme.forEach(p=>{if(p.type==='songs')p.songs=[];if(p.type==='hymn')p.txFr=p.txEn=p.titreFr=p.titreEn='';});c.prieres=c.prieres.map(()=>({fr:'',en:'',refFr:'',refEn:'',vFr:'',vEn:''}));c.enseignement=[];c.annonces=null;c.chants={};}
  return {id,c,s:{}};}
// les cultes créés pendant un exercice disparaissent avec lui
async function menage(){if(!ids0)return;for(const r of await R.cultes())if(!ids0.includes(r.id)&&r.id!=='exercice'&&r.id!==R.C.id)await R.oublie(r.id);}
async function depart(x){SEUL++;halo(null);await R.raz(culteDe(x.dep||'plein','exercice'));await menage();ids0=(await R.cultes()).map(r=>r.id);if(x.av)await x.av(h);F.contentWindow.focus();}

/* ---------- moteur ---------- */
let EX=null,I=0,AIDE=false,IND=false,FINI=false,OCC=false,DF=null;
const photo=()=>{M={cle:cle(),looks:R.S.looks.length,extra:R.S.tm.extra,size:Object.assign({},R.S.size)};T0.et=Date.now();};
async function ouvre(x){OCC=true;DF=null;EX=x;I=0;AIDE=IND=FINI=false;P.der=x.id;garde();T0.ex=Date.now();vueEx();await depart(x);T0.ex=Date.now();TOU=[];photo();OCC=false;}
function valide(){if(!EX||OCC||FINI)return;let ok=false;try{ok=!!EX.e[I][1](h);}catch(e){if(TEST)console.warn(EX.id,I,e);}
  if(!ok)return;I++;IND=false;halo(null);if(I>=EX.e.length){FINI=true;const v=P.ex[EX.id];P.ex[EX.id]=AIDE&&v!=='ok'?'vu':'ok';garde();}photo();vueEx(true);}
setInterval(()=>{if(R){valide();if(DF)cadence();}},120);
async function montre(){if(!EX||FINI||OCC)return;AIDE=true;const a=I,s=EX.e[a][2];if(!s)return;F.contentWindow.focus();const b=$('[data-a="montre"]');if(b){b.disabled=true;b.textContent=L('Regarde la Régie…','Watch the Régie…');}
  try{await joue(s,false);}catch(e){console.warn(e);halo(null);}
  await dort(400);if(EX&&!FINI&&I===a)vueEx();}
function indice(){IND=true;vueEx();const s=EX.e[I][2],a=s&&s.map(cible).find(c=>c&&trouve(c));if(a){halo(trouve(a));setTimeout(()=>halo(null),2600);}}

/* ---------- le cahier ---------- */
const TOUS=THEMES.flatMap(t=>t.ex),faits=L=>L.filter(x=>P.ex[x.id]==='ok').length,C=$('#cahier');
const barre=(n,t)=>'<div class="av"><i style="--p:'+(100*n/t)+'%"></i><span>'+n+' / '+t+'</span></div>';
const dem=n=>(LG()?n.toFixed(1):n.toFixed(1).replace('.',','))+' s';
function accueil(){EX=null;DF=null;halo(null);const n=faits(TOUS),der=TOUS.find(x=>x.id===P.der)||TOUS[0],i=TOUS.indexOf(der),go=P.ex[der.id]==='ok'?TOUS.slice(i+1).concat(TOUS.slice(0,i)).find(x=>P.ex[x.id]!=='ok'):der;
  C.innerHTML='<div class="hd"><div class="lg"><h1>'+L('Cahier d’entraînement','Practice book')+'</h1><div class="lang" role="group" aria-label="Langue / Language"><button data-lang="fr" aria-pressed="'+!LG()+'">FR</button><button data-lang="en" aria-pressed="'+LG()+'">EN</button></div></div><p>'+L('Rien ici ne touche à l’ordinateur de l’église. Essaie, trompe-toi, recommence.','Nothing here touches the church computer. Try, make mistakes, start again. The Régie itself stays in French, as on Sunday.')+'</p>'+barre(n,TOUS.length)+'</div><div class="co">'+
    (go?'<button class="bt p" data-ex="'+go.id+'" style="width:100%;min-height:46px">'+(n||P.der?L('Continuer : ','Continue: '):L('Commencer : ','Start: '))+esc(T(go.t))+'</button>':'<p>'+L('Tous les exercices sont faits. Passe aux défis.','All exercises are done. Try the challenges.')+'</p>')+
    '<h2 style="margin-top:20px">'+L('Exercices par thème','Exercises by topic')+'</h2>'+THEMES.map(t=>{const k=faits(t.ex);return '<details'+(go&&go.th===t?' open':'')+'><summary><b>'+esc(T(t.t))+'<span>'+esc(T(t.d))+'</span></b><em class="'+(k===t.ex.length?'ok':'')+'">'+k+'/'+t.ex.length+'</em></summary>'+t.ex.map(x=>'<button class="li" data-ex="'+x.id+'"><span class="pa '+(P.ex[x.id]||'')+'"></span><span>'+esc(T(x.t))+'</span></button>').join('')+'</details>';}).join('')+
    '<h2>'+L('Défis chronométrés','Timed challenges')+'</h2>'+DEFIS.map(d=>'<button class="df" data-df="'+d.id+'"><b>'+esc(T(d.t))+'<span>'+esc(T(d.d))+'</span></b><em>'+(P.df[d.id]?dem(P.df[d.id]):'')+'</em></button>').join('')+
    '</div><div class="pied"><button class="bt" data-a="libre">'+L('S’exercer librement','Free practice')+'</button><button class="lk dr" data-a="raz">'+L('Recommencer à zéro','Reset everything')+'</button></div>';}
function vueEx(neuf){const x=EX,k=x.th.ex.indexOf(x),sv=TOUS[TOUS.indexOf(x)+1],v=FINI&&P.ex[x.id]!=='ok';
  C.innerHTML='<div class="hd"><button class="ret" data-a="accueil">'+L('‹ Tous les exercices','‹ All exercises')+'</button><div class="av" style="margin-top:8px"><span>'+esc(T(x.th.t))+'</span><span class="dr">'+(k+1)+' / '+x.th.ex.length+'</span></div></div><div class="co"><h1 class="ti">'+esc(T(x.t))+'</h1><p class="cx">'+esc(T(x.c))+'</p><ol class="et">'+
    x.e.map((e,i)=>'<li class="'+(i<I?'ok'+(neuf&&i===I-1?' neuf':''):i===I?'ici':'')+'"><span class="n">'+(i<I?'✓':i+1)+'</span><div>'+esc(T(e[0]))+(i===I?'<div class="ai"><button class="bt" data-a="indice">'+L('Indice','Hint')+'</button>'+(e[2]?'<button class="bt" data-a="montre">'+L('Montre-moi','Show me')+'</button>':'')+'</div>'+(IND?'<div class="ind">'+esc(e[3]?T(e[3]):L('Regarde l’endroit entouré de jaune dans la Régie.','Look at the spot circled in yellow in the Régie.'))+'</div>':''):'')+'</div></li>').join('')+'</ol>'+
    (FINI?'<div class="fin'+(v?' vu':'')+'" role="status"><b>'+(v?L('Tu as vu comment faire','You’ve seen how it’s done'):L('Réussi','Well done'))+'</b>'+(v?L('Refais-le seul pour le valider.','Do it on your own to complete it.'):k===x.th.ex.length-1?L('Le thème « '+esc(x.th.t)+' » est terminé.','The topic “'+esc(T(x.th.t))+'” is complete.'):'')+'<div class="ai">'+(v?'<button class="bt p" data-ex="'+x.id+'">'+L('Le refaire seul','Do it on my own')+'</button>':'')+(sv?'<button class="bt'+(v?'':' p')+'" data-ex="'+sv.id+'">'+L('Exercice suivant','Next exercise')+'</button>':'<button class="bt p" data-a="accueil">'+L('Voir les défis','See the challenges')+'</button>')+'</div></div>':'')+
    (x.doc?'<div class="dc"><p>'+L('Pour cet exercice :','For this exercise:')+'</p>'+x.doc.map(d=>{const z=DOCS.D[d];return '<button class="bt" data-doc="'+d+'">'+(z&&z.copie?L('Copier : ','Copy: ')+esc(T(z.titre)):L('Télécharger : ','Download: ')+(z?esc(T(z.titre)):L('le culte d’entraînement','the training service')))+'</button>';}).join('')+'</div>':'')+
    '</div><div class="pied"><button class="bt" data-ex="'+x.id+'">'+L('Recommencer','Start again')+'</button>'+(sv&&!FINI?'<button class="lk dr" data-ex="'+sv.id+'">'+L('Passer','Skip')+'</button>':'')+'</div>';
  const li=C.querySelector(FINI?'.fin':'.ici');if(li&&neuf)li.scrollIntoView({block:'nearest'});}

/* ---------- défis ---------- */
const melange=A=>{A=[...A];for(let i=A.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[A[i],A[j]]=[A[j],A[i]];}return A;};
let VOIX=!!P.voix;
const dis=t=>{if(!VOIX||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/[«»]/g,''));u.lang=LG()?'en-GB':'fr-FR';const v=speechSynthesis.getVoices().find(x=>(LG()?/^en/i:/^fr/i).test(x.lang)&&x.localService);if(v)u.voice=v;speechSynthesis.speak(u);};
function presente(d){EX=null;DF=null;C.innerHTML='<div class="hd"><button class="ret" data-a="accueil">'+L('‹ Tous les exercices','‹ All exercises')+'</button></div><div class="co"><h1 class="ti">'+esc(T(d.t))+'</h1><p class="cx">'+esc(T(d.d))+'</p>'+(P.df[d.id]?'<p>'+L('Ta meilleure moyenne : ','Your best average: ')+'<b>'+dem(P.df[d.id])+'</b></p>':'')+(window.speechSynthesis?'<label class="chk"><input type="checkbox" id="voix"'+(VOIX?' checked':'')+'> '+L('Entendre les demandes, comme au culte','Hear the requests, like in a service')+'</label>':'')+'<button class="bt p" data-go="'+d.id+'" style="min-height:46px;width:100%">'+L('Commencer','Start')+'</button></div>';}
async function lance(d){OCC=true;EX=null;DF={d,L:d.tire(melange),i:-1,r:[],att:true};C.innerHTML='<div class="co"><h1 class="ti">'+esc(T(d.t))+'</h1><p class="cx">'+L('Prépare-toi…','Get ready…')+'</p></div>';const z=DF;await depart({});OCC=false;await dort(TEST?50:900);if(DF===z)suivante();}
function suivante(){const z=DF;z.i++;if(z.i>=z.L.length)return resultat();z.q=z.L[z.i];TOU=[];photo();T0.ex=T0.et;z.t=Date.now();z.att=false;dis(T(z.q.dit));
  C.innerHTML='<div class="hd"><div class="lg"><span class="nb">'+esc(T(z.d.t))+'</span><span class="nb">'+(z.i+1)+' / '+z.L.length+'</span></div></div><div class="co"><p class="dit">'+esc(T(z.q.dit))+'</p><div class="ch" id="chrono">0,0</div></div><div class="pied"><button class="bt" data-a="passe">'+L('Passer','Skip')+'</button><button class="lk dr" data-a="accueil">'+L('Arrêter','Stop')+'</button></div>';}
function cadence(){const z=DF;if(!z||z.att||!z.q)return;const s=(Date.now()-z.t)/1000,e=$('#chrono');if(e){e.textContent=LG()?s.toFixed(1):s.toFixed(1).replace('.',',');e.classList.toggle('tard',s>z.d.but);}
  let ok=false;try{ok=!!z.q.ok(h);}catch(x){if(TEST)console.warn(x);}if(ok)note(s);}
function note(s){const z=DF;z.att=true;z.r.push([z.q.dit,s]);const e=$('#chrono');if(e&&s!=null){e.textContent='✓ '+dem(s);e.style.color='var(--ok)';}setTimeout(()=>{if(DF===z)suivante();},TEST?20:s==null?100:850);}
function resultat(){const z=DF;DF=null;const B=z.r.filter(x=>x[1]!=null),m=B.length?B.reduce((a,x)=>a+x[1],0)/B.length:0,tout=B.length===z.r.length,rec=tout&&m&&(!P.df[z.d.id]||m<P.df[z.d.id]);if(rec){P.df[z.d.id]=m;garde();}
  C.innerHTML='<div class="hd"><button class="ret" data-a="accueil">'+L('‹ Tous les exercices','‹ All exercises')+'</button></div><div class="co"><h1 class="ti">'+esc(T(z.d.t))+'</h1>'+(m?'<div class="moy">'+dem(m)+'</div><p class="cx">'+L('en moyenne par demande. ','on average per request. ')+(!tout?(LG()?(z.r.length-B.length)+' request'+(z.r.length-B.length>1?'s':'')+' skipped.':(z.r.length-B.length)+' demande'+(z.r.length-B.length>1?'s':'')+' passée'+(z.r.length-B.length>1?'s':'')+'.'):m<=z.d.but?L('But atteint.','Goal reached.'):L('Le but est de '+z.d.but+' secondes.','The goal is '+z.d.but+' seconds.'))+(rec?L(' C’est ton record.',' That’s your record.'):'')+'</p>':'<p class="cx">'+L('Aucune demande réussie cette fois.','No request completed this time.')+'</p>')+'<div class="ai"><button class="bt p" data-go="'+z.d.id+'">'+L('Recommencer','Start again')+'</button><button class="bt" data-a="accueil">'+L('Retour','Back')+'</button></div><table class="res">'+z.r.map(([t,s])=>'<tr><td>'+esc(T(t))+'</td><td class="'+(s==null||s>z.d.but?'l':'')+'">'+(s==null?L('passé','skipped'):dem(s))+'</td></tr>').join('')+'</table></div>';}

/* ---------- boutons ---------- */
async function donne(k,b){const d=DOCS.D[k];if(d&&d.copie){let ok=true;try{await navigator.clipboard.writeText(d.copie);}catch(e){const t=document.createElement('textarea');t.value=d.copie;document.body.appendChild(t);t.select();ok=document.execCommand('copy');t.remove();}b.textContent=ok?L('Copié, colle-le avec ','Copied, paste it with ')+(/Mac/.test(navigator.platform)?'Cmd':'Ctrl')+'+V':L('La copie n’a pas marché, réessaie','Copy didn’t work, try again');return;}
  const f=await DOCS.fichier(k,R),a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);b.textContent=L('Téléchargé : ','Downloaded: ')+f.name;}
async function libre(){EX=DF=null;SEUL++;halo(null);document.body.classList.add('libre');$('#rouvre').hidden=false;taille();const r=await R.culte('libre');await R.raz(r||culteDe('plein','libre'));await menage();ids0=null;W.focus();}
let SUR=0;
C.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||!R)return;const q=b.dataset,x=q.ex&&TOUS.find(y=>y.id===q.ex),d=(q.df||q.go)&&DEFIS.find(y=>y.id===(q.df||q.go));
  if(x)return ouvre(x);if(q.df)return presente(d);if(q.go)return lance(d);if(q.doc){await donne(q.doc,b);W.focus();return;}
  if(q.a==='accueil'){if(window.speechSynthesis)speechSynthesis.cancel();SEUL++;accueil();}if(q.a==='indice'){indice();W.focus();}if(q.a==='montre')montre();if(q.a==='passe'&&DF&&!DF.att){note(null);W.focus();}if(q.a==='libre')libre();
  if(q.a==='raz'){if(Date.now()-SUR>5000){SUR=Date.now();b.textContent=L('Clique encore pour tout effacer','Click again to erase everything');return;}P={ex:{},df:{},lang:P.lang};garde();accueil();}
  if(q.lang){P.lang=q.lang;garde();langue();accueil();}});
C.addEventListener('change',e=>{if(e.target.id==='voix'){VOIX=e.target.checked;P.voix=VOIX;garde();}});
function langue(){document.documentElement.lang=P.lang;$('#rouvre').textContent=L('Exercices','Exercises');document.title=L('Entraînement · Régie du culte','Practice · Régie du culte');}
langue();
$('#rouvre').onclick=()=>{document.body.classList.remove('libre');$('#rouvre').hidden=true;taille();accueil();};

/* ---------- démarrage ---------- */
C.innerHTML='<div class="hd"><h1>'+L('Cahier d’entraînement','Practice book')+'</h1></div><div class="co"><p>'+L('Ouverture de la Régie…','Opening the Régie…')+'</p></div>';taille();
F.addEventListener('load',async()=>{W=F.contentWindow;D=W.document;for(let i=0;i<400&&!(W.REGIE&&W.REGIE.JGO);i++)await dort(50);R=W.REGIE;
  if(!R||!R.JGO){C.querySelector('.co').innerHTML='<p>'+L('La Régie ne s’est pas ouverte. Recharge la page, avec Chrome de préférence.','The Régie didn’t open. Reload the page, preferably in Chrome.')+'</p>';return;}
  MODELE=W.CULTE0;D.addEventListener('keydown',e=>{TOU.push({k:e.key,t:Date.now()});if(TOU.length>300)TOU.splice(0,100);},true);
  await R.raz(culteDe('plein','exercice'));accueil();window.PRET=true;});
F.src='regie.html';

/* ---------- vérification automatique : chaque démonstration doit valider son étape, et rien ne doit l'être avant ---------- */
window.ESSAI={TOUS,h,joue,depart,photo,raz(){TOU=[];T0.ex=T0.et=Date.now();},
 async ex(x){const r=[];OCC=true;EX=null;try{await depart(x);TOU=[];T0.ex=Date.now();photo();T0.ex=T0.et;
   for(let i=0;i<x.e.length;i++){const [t,f,s]=x.e[i];await dort(5);photo();if(f(h)){r.push('étape '+(i+1)+' déjà vraie avant le geste');}if(!s){r.push('étape '+(i+1)+' à faire à la main');break;}
     await joue(s,true);let ok=false;for(let k=0;k<60&&!ok;k++){ok=!!f(h);if(!ok)await dort(50);}if(!ok){r.push('étape '+(i+1)+' non validée : '+t);break;}}
   }catch(e){r.push('erreur '+e.message);}OCC=false;return r;},
 async defi(d){const r=[],L=d.tire(melange);OCC=true;await depart({});for(const q of L){await dort(5);TOU=[];photo();T0.ex=T0.et;if(q.ok(h))r.push('déjà vrai : '+q.dit);try{await joue(q.sol,true);}catch(e){r.push(q.dit+' '+e.message);}let ok=false;for(let k=0;k<40&&!ok;k++){ok=!!q.ok(h);if(!ok)await dort(50);}if(!ok)r.push('non validé : '+q.dit);}OCC=false;return r;}};
})();
