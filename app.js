// Démo cliquable · Régie du culte WCIB
(function(){
const TOASTS=[];const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const C=window.CULTE, SR=window.Search;
const ASSET=new URL('assets/',location.href).href, FONTS=new URL('fonts/fonts.css',location.href).href;
const EGLISE='Chapelle des Vainqueurs Internationale · Bruxelles';

/* ---------- styles de la sortie projecteur (partagés avec la fenêtre projecteur) ---------- */
const PROJ_CSS=`
.proj{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden;color:#FAF6EE;font-family:'Fraunces',Georgia,serif;--k:1}
.proj .bg{position:absolute;inset:0}
.proj .bgu{background:#000 center/cover no-repeat;overflow:hidden}.proj .bgu video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.bg-bord{background:radial-gradient(ellipse 120% 80% at 50% -10%,#5a1019 0%,#2a0a0f 45%,#0d0506 100%)}
.bg-bord:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(100deg,rgba(230,200,121,0) 0 160px,rgba(230,200,121,.035) 160px 260px)}
.bg-nuit{background:radial-gradient(ellipse 120% 90% at 50% 0%,#13294a 0%,#08111f 55%,#020408 100%)}
.bg-photo{background:linear-gradient(rgba(12,5,7,.74),rgba(12,5,7,.84)),url(${ASSET}chaire.jpg) center 35%/cover}
.bg-noir{background:#000}
.proj .logo{position:absolute;right:64px;top:56px;width:92px;height:92px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}
.proj .logo img{width:82%}
.proj .foot{position:absolute;left:64px;bottom:50px;font-family:'IBM Plex Mono',monospace;font-size:21px;letter-spacing:.12em;text-transform:uppercase;color:rgba(250,246,238,.5)}
.proj .body{position:absolute;left:200px;right:200px;top:80px;bottom:120px;display:flex;flex-direction:column;justify-content:center}
.proj .body.c{align-items:center;text-align:center}
.proj .ref{font-family:'IBM Plex Mono',monospace;font-size:calc(var(--s,1)*30px);letter-spacing:.14em;text-transform:uppercase;color:#E6C879;margin-bottom:calc(var(--k)*40px)}
.proj .ref span{color:rgba(230,200,121,.55)}
.proj .fr{font-size:calc(var(--k)*var(--s,1)*66px);line-height:1.22;font-weight:400}
.proj .en{font-size:calc(var(--k)*var(--s,1)*66px);line-height:1.22;font-style:italic;font-weight:300;color:#E9DCCB}
.proj .sep{width:120px;height:3px;background:#C9A24B;margin:calc(var(--k)*38px) 0;flex:none}
.proj .body.c .sep{margin-left:auto;margin-right:auto}
.proj .ln{font-size:calc(var(--k)*var(--s,1)*88px);line-height:1.22;text-wrap:balance}.proj .ln.bi{font-size:calc(var(--k)*var(--s,1)*78px)}
.proj .lne{font-size:calc(var(--k)*var(--s,1)*54px);line-height:1.3;font-style:italic;font-weight:300;color:#E9DCCB}
.proj .big{font-size:calc(var(--k)*var(--s,1)*104px);line-height:1.1;font-weight:300}
.proj .bigen{font-size:calc(var(--k)*var(--s,1)*72px);line-height:1.15;font-style:italic;font-weight:300;color:#E9DCCB}
.proj .warn{color:#F6D59A;text-decoration:underline wavy rgba(229,169,61,.8) 3px;text-underline-offset:12px}
.proj .logoc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:44px}
.proj .logoc .e{width:300px;height:300px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}
.proj .logoc .e img{width:82%}
.proj .logoc .n{font-family:'IBM Plex Mono',monospace;font-size:30px;letter-spacing:.2em;text-transform:uppercase;color:#E6C879}
.proj .vb.A-center{align-items:center;text-align:center}
.proj .vb.A-center .sep{margin-left:auto;margin-right:auto}
.proj .vb.F-sans .fr,.proj .vb.F-sans .en{font-family:'IBM Plex Sans',Arial,sans-serif}
.proj .vb.F-sans .fr{font-weight:500}
.proj .vb.C-blanc .ref{color:#FAF6EE}.proj .vb.C-blanc .ref span{color:rgba(250,246,238,.5)}.proj .vb.C-blanc .sep{background:#FAF6EE}
.proj .vb .hl{color:#E6C879;font-weight:600}.proj .vb .en .hl{color:#F2D98F}
.proj .vb[data-click] [data-hw]{cursor:pointer}.proj .vb [data-hw].dragsel{background:rgba(230,200,121,.30);border-radius:6px}.proj .vb[data-click] [data-hw]:hover{background:rgba(230,200,121,.18);border-radius:6px}
.proj .vb.R-bottom .ref{order:9;margin:calc(var(--k)*40px) 0 0}
.proj .vb .ref.box{align-self:flex-start;border:2px solid currentColor;border-radius:999px;padding:10px 28px 8px}
.proj .vb.A-center .ref.box{align-self:center}
.proj .vb .ref.nocap{text-transform:none;letter-spacing:.03em;font-family:'Fraunces',Georgia,serif;font-size:calc(var(--s,1)*38px);font-style:italic}
.proj .vb.L-demi{left:1030px;right:110px}
.proj .half{position:absolute;left:0;top:0;bottom:0;width:980px;background:url(${ASSET}chaire.jpg) center 30%/cover}
.proj .half:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(13,5,6,0) 55%,#0d0506 100%)}
.bg-photo2{background:linear-gradient(rgba(12,5,7,.15),rgba(12,5,7,.3)),url(${ASSET}chaire.jpg) center 30%/cover}
.proj .vb.L-bandeau{left:110px;right:110px;top:auto;bottom:70px;height:470px;background:rgba(20,6,9,.88);padding:36px 60px;box-sizing:border-box;border-left:12px solid #C9A24B}
.proj .vb.L-bandeau.C-blanc{border-left-color:#FAF6EE}
.proj .ab{left:110px;right:110px;top:70px;bottom:40px;justify-content:flex-start}
.proj .ab .ref{position:absolute;right:0;bottom:0;margin:0;font-size:26px}
.proj .ab .aw{display:flex;align-items:center;gap:80px;margin:auto 0;width:100%}
.proj .ab .ac{flex:1;min-width:0}
.proj .ab .at{font-family:'Fraunces',Georgia,serif;font-size:calc(var(--k)*var(--s,1)*108px);line-height:1.2;font-weight:400;color:#F3E6C6;text-wrap:balance}
.proj .ab .ate{font-family:'Fraunces',Georgia,serif;font-size:calc(var(--k)*var(--s,1)*56px);line-height:1.14;font-style:italic;font-weight:300;color:#E6C879;margin-top:calc(var(--k)*14px)}
.proj .ab .sep{margin:calc(var(--k)*44px) 0}
.proj .ab .bl{flex:none;width:430px;box-sizing:border-box;padding:44px 24px 38px;border-radius:26px;background:#E6C879;color:#2A0D12;text-align:center}
.proj .ab .bl.w{width:520px}
.proj .ab .ba{font-size:58px;line-height:1.15;text-transform:uppercase}.proj .ab .bn{font-size:250px;line-height:1.02;white-space:nowrap}.proj .ab .bl.w .bn{font-size:170px;line-height:1.15}
.proj .ab .bl .bn.m{font-size:min(150px,calc(820px / var(--n)));text-transform:uppercase}
.proj .ab .be{font-size:31px;line-height:1.2;font-style:italic;margin-top:20px;opacity:.82}
.proj .ab .evs{display:grid;grid-template-columns:fit-content(58%) minmax(0,1fr);column-gap:70px}.proj .ab .ac>.sep:last-child{display:none}.proj .ab .nc{white-space:nowrap}
.proj .ab .evl{display:grid;grid-column:1/-1;grid-template-columns:subgrid;padding:calc(var(--k)*24px) 0;border-top:2px solid rgba(255,255,255,.28)}.proj .ab .evl:first-child{border-top:0;padding-top:0}
.proj .ab .evl b{font-weight:inherit;white-space:nowrap;color:#E6C879;margin-left:.25em}
.proj .ab .keys{display:flex;flex-direction:column;gap:calc(var(--k)*30px)}.proj .ab .evs+.keys{margin-top:calc(var(--k)*30px)}
.affi{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}.affi img{width:100%;height:100%;object-fit:contain}
.proj .ab .key{display:flex;gap:30px;align-items:flex-start}
.proj .ab .key svg{width:calc(var(--k)*58px);height:calc(var(--k)*58px);flex:none;stroke:#E6C879;fill:none;stroke-width:1.6;margin-top:calc(var(--k)*4px)}
.proj .ab .kf{font-size:calc(var(--k)*var(--s,1)*68px);line-height:1.12;font-weight:500}
.proj .ab .ke{font-size:calc(var(--k)*var(--s,1)*38px);line-height:1.2;font-style:italic;font-weight:300;color:#E9DCCB;margin-top:4px}
.proj .ab .qr{flex:none;width:calc(var(--k)*330px);text-align:center}
.proj .ab .qr .q{background:#fff;border-radius:18px;padding:14px;line-height:0}.proj .ab .qr svg{width:100%;height:auto}
.proj .ab .qr .u{font-family:'IBM Plex Mono',monospace;font-size:calc(var(--k)*26px);color:#E6C879;margin-top:16px;letter-spacing:.04em;word-break:break-all}
.proj .ab .lead{font-size:calc(var(--k)*var(--s,1)*66px);line-height:1.25}.proj .ab .lead.e{font-style:italic;font-weight:300;color:#E9DCCB;margin-top:calc(var(--k)*24px);font-size:calc(var(--k)*var(--s,1)*46px)}
.proj .cdw{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.proj .cdw .e{width:190px;height:190px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;margin-bottom:56px}.proj .cdw .e img{width:82%}
.proj .cdw .l1{font-size:64px;font-weight:300}.proj .cdw .l2{font-size:44px;font-style:italic;font-weight:300;color:#E9DCCB;margin-top:10px}
.proj .cdw .n{font-family:'IBM Plex Mono',monospace;font-size:200px;font-weight:500;color:#E6C879;margin-top:40px;letter-spacing:.02em}
.cam1920{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden}
.cam1920 img{width:100%;height:116%;object-fit:cover;object-position:50% 30%}
.lt{position:absolute;left:183px;top:732px;width:1557px;height:309px;font-family:Impact,'Arial Narrow',sans-serif;color:#fff;text-transform:uppercase}
.lt .no{position:absolute;right:calc(100% + 18px);top:-14px;font:400 150px/1 'Bebas Neue',Impact,sans-serif}
.lt .q{position:absolute;inset:0 0 auto 0;height:78px;overflow:hidden;background:linear-gradient(90deg,#0b2f8f,#7f86ff);display:flex;align-items:center;justify-content:center;text-align:center;font:400 62px/1 'Bebas Neue',Impact,sans-serif}
.lt .f{position:absolute;inset:78px 0 0 0;overflow:hidden;background:linear-gradient(90deg,#0c0320,#43008a);display:flex;align-items:center;justify-content:center;text-align:center;font-size:61px;line-height:1.03;padding:0 14px}
`;
document.head.insertAdjacentHTML('beforeend','<style>'+PROJ_CSS+'</style>');

/* ---------- état ---------- */
const S={prev:null,live:null,mode:null,theme:'bord',logo:true,hist:[],nav:[],navI:-1,vRow:2,vOn:true,
  flagsOpen:{},songFixed:false,reviewed:new Set([1,2,3]),en:{},vx:{},vt:{},vL:'fr',vimg:null,prepShown:false};

/* ---------- enseignement : points + références ---------- */
function splitRefs(raw){return raw.split(/\/|;(?=\s*(?:[123]\s*)?\p{L})/u).map(s=>s.replace(/[;\s]+$/,'').trim()).filter(Boolean);}
function resolveRef(raw,lang){
  const q=SR.parseRef(raw,lang); if(!q||!q.books.length) return {raw,ok:false};
  const vs=SR.passage(q.books[0],q.ch,q.v1,q.v2,q.extra,q.enNum); if(!vs) return {raw,ok:false};
  return {raw,ok:true,vs,how:q.how,typed:q.typed,book:q.books[0],flag:q.how==='typo'};
}
let WORD=[]; // [{sec,secEn,refs:[]} | {n,fr,en,refsRaw,refs:[]}]
function buildWord(){
  WORD=[];let n=0;
  C.enseignement.forEach(l=>{
    if(l.sec){WORD.push({sec:l.sec,secEn:l.secEn,refsRaw:l.refs||'',refs:l.refs?splitRefs(l.refs).map(r=>resolveRef(r)):[]});}
    else{const i=l.pt.lastIndexOf('–');n++;const fr=l.pt.slice(0,i).trim(),raw=l.pt.slice(i+1).trim();
      WORD.push({n,fr,en:S.en[n]!=null?S.en[n]:l.en,refsRaw:raw,refs:splitRefs(raw).map(r=>resolveRef(r))});}
  });
}
const POINTS=()=>WORD.filter(w=>w.n);

/* ---------- chants ---------- */
// tous les chants s'écrivent en majuscules : base, culte ouvert, ajouts et corrections
const MAJU=t=>String(t||'').toUpperCase();
function songBlocks(id){
  const ch=C.chants[id];
  let blocks=MAJU(ch.texte).split(/\n\s*\n/).map(b=>b.split('\n').map(l=>l.replace(/\s+/g,' ').replace(/[ ,]+$/,'').trim()).filter(Boolean));
  const keyOf=b=>b.join('|').toLowerCase();
  const count={};blocks.forEach(b=>count[keyOf(b)]=(count[keyOf(b)]||0)+1);
  let cn=0,seenRef=false;
  return blocks.map(b=>{
    const k=keyOf(b);let part;
    if(count[k]>1){part='Refrain';seenRef=true;} else if(ch.bib){part='Diapo '+(++cn);} else if(seenRef){part='Pont';} else {part='Couplet '+(++cn);}
    const lines=b.map(l=>{const f=id==='able'?lineIssue(l):null;return f&&!S.songFixed?{t:l,issue:f}:{t:f&&S.songFixed?f.fix:l};});
    const out=[];for(let k=0;k<lines.length;k+=2)out.push({kind:'song',sec:part,song:id,part:part+(lines.length>2?' · '+(k/2+1)+'/'+Math.ceil(lines.length/2):''),lines:lines.slice(k,k+2),title:MAJU(ch.titre)});
    return out;
  }).flat();
}
function lineIssue(l){
  const w=l.replace(/_/g,'').split(' ');
  for(let i=0;i+2<w.length;i++) if(w[i].length>3&&w[i].toLowerCase()===w[i+2].toLowerCase()){
    const fix=w.slice(0,i).concat(w.slice(i+1)).join(' '); return {fix};}
  if(/_$/.test(l)) return {fix:l.replace(/_+$/,'')};
  return null;
}

/* ---------- groupes de diapos ---------- */
function verseGroup(vs,src){
  const L=SR.refLabels(vs);
  return {kind:'verse',label:L.fr,labelEn:L.en,src:src||null,slides:vs.map((v,i)=>{const l=SR.refLabels([v]);
    return {kind:'verse',refFr:l.fr,refEn:l.en,fr:v.fr,en:v.en,i,n:vs.length,at:[v.b,v.c,v.vf]};})};
}
function itemGroup(p,idx){
  const vide=n=>({kind:'logo',label:p.fr,item:idx,slides:[{kind:'logo'}],note:n});
  if(p.type==='songs'){p.songs=(p.songs||[]).filter(id=>C.chants[id]);if(!p.songs.length)return vide('Chants pas encore reçus');const many=p.songs.length>1;const sl=p.songs.flatMap(id=>songBlocks(id).map(x=>many?Object.assign(x,{part:C.chants[id].titre+' · '+x.part}):x));return {kind:'song',label:p.songs.map(id=>C.chants[id].titre).join(' + '),slides:sl,item:idx};}
  if(p.type==='ref'){const r=p.ref&&resolveRef(p.ref,p.lg===undefined?'en':p.lg||undefined);if(!r||!r.ok)return vide('Verset à préciser');const g=verseGroup(r.vs);g.item=idx;return g;}
  if(p.type==='hymn'&&(p.txFr||p.txEn)){const t={kind:'title',fr:MAJU(p.titreFr||p.titreEn||'Hymne'),en:MAJU(p.titreEn),tag:'Hymne · Hymn',part:'Titre',lines:[]};return {kind:'song',label:'Hymne · '+(p.titreFr||p.titreEn||''),item:idx,slides:[t,...hymnSlides(p)]};}
  if(p.type==='hymn') return {kind:'hymn',label:'Hymne',item:idx,slides:[{kind:'title',fr:p.titreFr||p.titreEn||'Hymne',en:p.titreEn||(p.titreFr?'':'Hymn'),tag:'Hymne · Hymn'}],note:'Paroles de l’hymne pas encore reçues'};
  if(p.type==='prayer'){const pr=C.prieres[p.p]||{};if(!pr.fr&&!pr.en)return vide('Prière pas encore écrite');
    const sl=[{kind:'prayer',fr:pr.fr,en:pr.en,tag:p.fr+' · '+p.en}];
    if(pr.vFr||pr.vEn)sl.push({kind:'verse',refFr:pr.refFr,refEn:pr.refEn,fr:pr.vFr,en:pr.vEn,i:0,n:1,foot:'Texte tel que dans le programme'});
    else if(pr.refFr){const r=resolveRef(pr.refFr);if(r.ok)sl.push(...verseGroup(r.vs).slides);}
    return {kind:'prayer',label:p.fr,item:idx,slides:sl};}
  if(p.type==='title')return {kind:'title',label:p.fr,item:idx,slides:[{kind:'title',fr:p.fr,en:p.en,tag:p.qui||''}]};
  if(p.type==='ann'&&!C.annonces)return vide('Annonces pas encore reçues');
  if(p.type==='ann'){const A=C.annonces,V=annVis();V.forEach(a=>{if(!a.id)a.id='n'+Date.now().toString(36)+(++BGN);});const sl=[{kind:'title',id:'debut',fr:'Annonces',en:'Announcements',tag:pl(V.length,'annonce')}];
    V.forEach((a,i)=>sl.push(Object.assign({kind:'ann',i:i+1,n:V.length},a)));
    if(A.close)sl.push({kind:'title',id:'fin',fr:A.close.fr||'',en:A.close.en||'',tag:'Annonces · Announcements'});
    return {kind:'ann',label:'Annonces',item:idx,slides:sl};}
  if(p.type==='word') return {kind:'title',label:'La Parole',item:idx,slides:[{kind:'title',fr:'La Parole',en:'The Word',tag:p.qui}]};
  return {kind:'logo',label:p.fr,item:idx,slides:[{kind:'logo'}],note:p.vide||null};
}

/* ---------- rendu d'une diapo ---------- */
function slideHTML(sl,opt){
  opt=opt||{};
  const theme=opt.theme||S.theme, mode=opt.mode!==undefined?opt.mode:null;
  const bg=mode==='black'?'<div class="bg bg-noir"></div>':bgHTML(theme);
  if(mode==='black') return bg;
  if(mode==='cd') return bg+'<div class="cdw"><div class="e"><img src="'+ASSET+'emblem.png"></div><div class="l1">Le culte commence dans</div><div class="l2">The service starts in</div><div class="n">'+fmt(cdLeft())+'</div></div>';
  const logo=S.logo?'<div class="logo"><img src="'+ASSET+'emblem.png"></div>':'';
  if(mode==='logo'||(sl&&sl.kind==='logo')) return bg+'<div class="logoc"><div class="e"><img src="'+ASSET+'emblem.png"></div><div class="n">'+EGLISE+'</div></div>';
  if(!sl) return bg+logo;
  if(sl.kind==='ann'&&sl.img){const v=S.bgs.find(b=>b.id===sl.img);if(v)return bg+'<div class="affi"><img src="'+v.url+'"></div>';}
  let body='',foot='';
  let pre='';
  if(sl.kind==='verse'){
    const V=S.vstyle, H=S.hl[sl.refFr]||{};
    const words=(t,lg)=>{let i=0;return String(t).split(/(\s+)/).map(tok=>{if(!tok.trim())return tok;const k=lg+(i++);return '<span'+(H[k]?' class="hl"':'')+(opt.click?' data-hw="'+k+'"':'')+'>'+esc(tok)+'</span>';}).join('');};
    body='<div class="body vb L-'+V.layout+' A-'+(V.layout==='demi'?'left':V.align)+' F-'+V.font+' C-'+V.accent+' R-'+V.refPos+'"'+(opt.click?' data-click data-ref="'+esc(sl.refFr)+'"':'')+'><div class="ref'+(V.refBox?' box':'')+(V.refCaps?'':' nocap')+'">'+esc(sl.refFr)+' <span>·</span> '+esc(sl.refEn)+'</div><div class="fr">'+words(sl.fr,'f')+'</div><div class="sep"></div><div class="en">'+words(sl.en,'e')+'</div></div>';
    foot=(V.layout==='bandeau'||V.layout==='demi')?'':(sl.foot||verFoot());
    if(V.layout==='demi')pre='<div class="half"></div>';
  } else if(sl.kind==='song'&&sl.bi){
    body='<div class="body c">'+(sl.fr.length?'<div class="ln bi">'+sl.fr.map(esc).join('<br>')+'</div>':'')+(sl.fr.length&&sl.en.length?'<div class="sep"></div>':'')+(sl.en.length?'<div class="'+(sl.fr.length?'lne':'ln bi')+'">'+sl.en.map(esc).join('<br>')+'</div>':'')+'</div>';
    foot=sl.title;
  } else if(sl.kind==='song'){
    body='<div class="body c"><div class="ln">'+sl.lines.map(l=>l.issue&&!opt.out?'<span class="warn">'+esc(l.t)+'</span>':esc(l.t)).join('<br>')+'</div></div>';
    foot=sl.title;
  } else if(sl.kind==='prayer'){
    body='<div class="body"><div class="ref">'+esc(sl.tag)+'</div><div class="fr">'+esc(sl.fr)+'</div><div class="sep"></div><div class="en">'+esc(sl.en)+'</div></div>';
  } else if(sl.kind==='ann'){
    body=annCorps(sl);
  } else if(sl.kind==='title'){
    body='<div class="body c"><div class="ref">'+esc(sl.tag||'')+'</div><div class="big">'+esc(sl.fr)+'</div><div class="sep"></div><div class="bigen">'+esc(sl.en)+'</div></div>';
  }
  const bgx=sl.kind==='verse'&&S.vstyle.layout==='bandeau'&&mode!=='black'?'<div class="bg bg-photo2"></div>':bg;
  const css=styCSS(sl.kind);return bgx+pre+logo+(css?'<style>'+css+'</style>':'')+body.replace('<div class="body','<div style="--k:'+fitK(sl)+'" class="body '+KP+sl.kind)+(foot?'<div class="foot">'+esc(foot)+'</div>':'');
}
// affiche d'une annonce : grande date à gauche, sujet, heure et lieu à droite
function annBloc(k){const t=String(k.fr||k.en||'').trim();let m;
  if(m=t.match(/^(\p{L}+) (\d{1,2}(?:er)?) (\p{L}+)$/u))return {a:m[1],n:m[2],b:m[3]};
  if((m=t.match(/^(\p{L}+) (\d{1,2}(?:er)?)(?: (\p{L}+))? → (\p{L}+) (\d{1,2}(?:er)?) (\p{L}+)$/u))&&!m[3])return {a:m[1]+' → '+m[4],n:m[2]+'→'+m[5],b:m[6],w:1};
  if(m=t.match(/^Du (\p{L}+) au (\p{L}+)$/u))return {a:'Du',m:m[1],b:'au '+m[2]};
  if(m=t.match(/^(Chaque) (\p{L}+)$/u))return {a:m[1],m:m[2],b:''};return null;}
const annTit=t=>esc(t).replace(/[^\s]{1,9}-[^\s]{1,9}(?=\s|$)/g,m=>'<span class="nc">'+m+'</span>');
function annCorps(sl){
  const K=(sl.keys||[]).filter(k=>k.fr||k.en),web=K.find(k=>k.ic==='web'),ev=K.filter(k=>k.ic==='ev'),ds=K.filter(k=>k.ic==='date'),bl=ds.length===1&&!ev.length?annBloc(ds[0]):null,mw=bl&&bl.m&&bl.m.length;
  const tete='<div class="at">'+annTit(sl.tFr||sl.tEn)+'</div>'+(sl.tEn&&sl.tFr&&sl.tEn!==sl.tFr?'<div class="ate">'+esc(sl.tEn)+'</div>':'')+'<div class="sep"></div>';
  const bloc=bl?'<div class="bl'+(bl.w||bl.m?' w':'')+'"><div class="ba">'+esc(bl.a)+'</div>'+(bl.n?'<div class="bn">'+esc(bl.n)+'</div>':'<div class="bn m" style="--n:'+mw+'">'+esc(bl.m)+'</div>')+(bl.b?'<div class="ba">'+esc(bl.b)+'</div>':'')+(ds[0].en&&ds[0].en!==ds[0].fr?'<div class="be">'+esc(ds[0].en)+'</div>':'')+'</div>':'';
  const evs=ev.map(k=>{const f=String(k.fr||k.en).split(' · '),e=k.fr&&k.en?String(k.en).split(' · '):[],nom=f.length>1?f[f.length-1]:'',h=f.slice(1,-1).join(' · '),ne=e.length>1?e[e.length-1]:'',he=[e[0],...e.slice(1,-1)].filter(Boolean).join(' · ');
    return '<div class="evl"><div class="evd"><div class="kf">'+esc(f[0])+(h?' <b>'+esc(h)+'</b>':'')+'</div>'+(he?'<div class="ke">'+esc(he)+'</div>':'')+'</div><div class="evn"><div class="kf">'+esc(nom)+'</div>'+(ne?'<div class="ke">'+esc(ne)+'</div>':'')+'</div></div>';}).join('');
  const keys=K.filter(k=>k.ic!=='ev'&&!(bl&&k===ds[0])&&k!==web).map(k=>'<div class="key">'+(ICO[k.ic]||ICO.info)+'<div><div class="kf">'+esc(k.fr||k.en)+'</div>'+(k.fr&&k.en&&k.en!==k.fr?'<div class="ke">'+esc(k.en)+'</div>':'')+'</div></div>').join('');
  const lead=K.length?'':'<div class="lead">'+esc(cap(firstSent(sl.fr||sl.en)))+'</div>'+(sl.fr&&sl.en?'<div class="lead e">'+esc(cap(firstSent(sl.en)))+'</div>':'');
  const qr=web?'<div class="qr"><div class="q">'+QR.svg(/^https?:/i.test(web.fr)?web.fr:'https://'+web.fr)+'</div><div class="u">'+esc(web.fr)+'</div></div>':'';
  return '<div class="body ab"><div class="aw">'+bloc+'<div class="ac">'+tete+(evs?'<div class="evs">'+evs+'</div>':'')+(keys||lead?'<div class="keys">'+keys+lead+'</div>':'')+'</div>'+qr+'</div><div class="ref">'+sl.i+' / '+sl.n+'</div></div>';}
// ajuste la taille du texte pour qu'il tienne dans l'écran
const FIT=new Map();
const SIZE_KINDS=[['verse','Versets'],['song','Chants'],['prayer','Prières'],['ann','Annonces'],['title','Titres']];
const sizeOf=sl=>(S.size&&S.size[sl.kind])||1;
function fitK(sl){
  const key=JSON.stringify(sl)+'@'+sizeOf(sl)+(sl.kind==='verse'?JSON.stringify(S.vstyle):'')+JSON.stringify(S.sty[sl.kind]||''); if(FIT.has(key)) return FIT.get(key);
  let st=$('#fitStage'); if(!st){st=document.createElement('div');st.id='fitStage';st.style.cssText='position:fixed;left:-9999px;top:0;width:1920px;height:1080px;visibility:hidden';document.body.appendChild(st);}
  let k=sizeOf(sl); FIT.set(key,k);
  for(;k>0.4;k-=0.04){ st.innerHTML='<div class="proj">'+slideHTML(sl).replace(/--k:[\d.]+/,'--k:'+k.toFixed(2))+'</div>';
    const b=st.querySelector('.body'); if(!b||b.scrollHeight<=b.clientHeight+2&&(b.scrollWidth<=b.clientWidth+2||!styCSS(sl.kind))) break; }
  k=Math.max(.4,+k.toFixed(2)); FIT.set(key,k); return k;
}
function mount(el,html){
  let p=el.querySelector(':scope>.proj'); if(!p){p=document.createElement('div');p.className='proj';el.appendChild(p);}
  p.innerHTML=html; p.style.zoom=(el.clientWidth||1)/1920; if(el.id)attachVids(p,document);
}
new ResizeObserver(es=>es.forEach(e=>{const p=e.target.querySelector(':scope>.proj,:scope>.cam1920');if(p)p.style.zoom=e.target.clientWidth/1920;}))
  .observe(document.body);
function rezoom(){$$('.mon,.retmini').forEach(m=>{const p=m.querySelector(':scope>.proj,:scope>.cam1920');if(p)p.style.zoom=m.clientWidth/1920;});}
window.addEventListener('resize',rezoom);

/* ---------- déroulé ---------- */
let GROUPS=[];
const annVis=()=>C.annonces?C.annonces.items.filter(a=>!a.off):[];
function buildDeroule(){
  buildWord();
  const d=$('#deroule'); S.nav=[]; GROUPS=[];
  let h='<div class="lab" style="padding:2px 8px 8px;display:flex;align-items:center">Déroulé'+(C.jour?' · '+shortDate(C.jour):'')+'<button class="linkb" id="pgEd" title="Ajouter, déplacer ou retirer un moment">Modifier</button></div>';
  C.programme.forEach((p,i)=>{
    const g=itemGroup(p,i); GROUPS[i]=g;
    const det=g.kind==='verse'?' · '+g.label:g.kind==='song'?' · '+(p.songs&&p.songs.length>1?p.songs.length+' chants':g.label):p.type==='word'?' · '+POINTS().length+' points':g.kind==='ann'?' · '+pl(annVis().length,'annonce'):'';
    h+='<div class="it" data-nav="'+S.nav.length+'"><span class="tm">'+esc(p.t)+'</span><span>'+esc(p.fr)+'<span style="color:var(--mut2)">'+esc(det)+'</span></span><span class="ck"></span></div>';
    S.nav.push({g,item:i});
    if(p.type==='songs'&&p.songs&&p.songs.length>1)h+='<div class="vv sgs">'+p.songs.map(id=>'<span class="chip" data-sgo="'+esc(id)+'" data-it="'+i+'">'+esc(C.chants[id].titre)+'</span>').join('')+'</div>';
    if(p.type==='word'){
      const VN={};bandeau().forEach(P=>P.pts.forEach(x=>VN[x.n]=x.k));
      WORD.forEach(w=>{
        if(w.sec){h+='<div class="sec">'+esc(w.sec)+(w.refs.length?'<div class="vv">'+w.refs.map(r=>chipHTML(r,i)).join('')+'</div>':'')+'</div>';}
        else{h+='<div class="pt" data-pt="'+w.n+'"><div class="tx"><span class="vm">vMix '+VN[w.n]+'</span><span>'+esc(w.fr)+'</span></div><div class="vv">'+w.refs.map(r=>chipHTML(r,i)).join('')+'</div></div>';}
      });
    }
  });
  d.innerHTML=h;
  d.querySelectorAll('[data-sgo]').forEach(el=>el.onclick=()=>{const i=+el.dataset.it,g=GROUPS[i];S.navI=S.nav.findIndex(n=>n.g===g);setPrev(g,Math.max(0,g.slides.findIndex(s=>s.song===el.dataset.sgo)));});
  $('#pgEd').onclick=()=>{POPEN=true;renderProg();showView('prep');$('#progPanel').scrollIntoView({block:'start'});};
  d.querySelectorAll('[data-nav]').forEach(el=>{const k=+el.dataset.nav;S.nav[k].el=el;el.onclick=()=>selectNav(k);});
  markDeroule();
}
function chipHTML(r,item){
  if(!r.ok) return '<span class="chip flag">'+esc(r.raw)+' ?</span>';
  const g=verseGroup(r.vs,{item}); g.item=item; const k=S.nav.length; S.nav.push({g,item,chip:true});
  return '<span class="chip'+(r.flag&&SR.TEAM[SR.key(r.typed)]===undefined?' flag':'')+'" data-nav="'+k+'">'+esc(g.label)+(r.flag&&SR.TEAM[SR.key(r.typed)]===undefined?' ?':'')+'</span>';
}
// reconstruit le déroulé en gardant l'aperçu, l'antenne et les versets déjà envoyés
const navKey=n=>(n.chip?'c':'m')+n.item+'|'+n.g.label;
function rebuild(){
  const old=GROUPS.slice(),sent=S.nav.filter(n=>n.sent).map(navKey),own={};
  ['prev','live'].forEach(k=>{own[k]=!!S[k]&&old.includes(S[k].g);});
  buildDeroule();
  ['prev','live'].forEach(k=>{const x=S[k];if(!x||x.g.item==null)return;const o=GROUPS[x.g.item];
    let g=own[k]?o:(S.nav.find(n=>n.chip&&n.item===x.g.item&&n.g.label===x.g.label)||{}).g;
    if(!g&&o&&o.kind===x.g.kind&&o.label===x.g.label)g=o;
    if(!g||g.kind!==x.g.kind&&k==='live')return;
    if(k==='live'&&g.kind==='verse'&&g.label!==x.g.label)return;
    if(g.kind==='ann'&&x.g.slides[x.i]){const j=g.slides.findIndex(s=>s.id&&s.id===x.g.slides[x.i].id);if(j>=0){S[k]={g,i:j};return;}if(k==='live')return;}
    S[k]={g,i:Math.min(x.i,g.slides.length-1)};});
  S.nav.forEach(n=>{if(sent.includes(navKey(n)))n.sent=true;});
  if(S.prev)S.navI=S.nav.findIndex(n=>n.g===S.prev.g);
  markDeroule();
}
function markDeroule(){
  const liveItem=S.live?S.live.g.item:null;
  S.nav.forEach((n,k)=>{ if(!n.el) return;
    const isPrev=S.prev&&S.prev.g===n.g, isLive=S.live&&S.live.g===n.g;
    if(n.chip){n.el.classList.toggle('prev',isPrev&&!isLive);n.el.classList.toggle('live',!!isLive);
      n.el.classList.toggle('done',!!n.sent&&!isLive&&!isPrev);}
    else{n.el.classList.toggle('sel',k===S.navI);
      n.el.classList.toggle('past',liveItem!=null&&n.item<liveItem);
      n.el.classList.toggle('onair',liveItem===n.item);
      n.el.querySelector('.ck').innerHTML=liveItem===n.item?'<span class="dot live"></span>':(liveItem!=null&&n.item<liveItem?'✓':'');}
  });
  $$('#deroule [data-sgo]').forEach(el=>{const is=x=>x&&x.g===GROUPS[+el.dataset.it]&&(x.g.slides[x.i]||{}).song===el.dataset.sgo,lv=is(S.live);el.classList.toggle('live',!!lv);el.classList.toggle('prev',!lv&&!!is(S.prev));});
  $$('.pt').forEach(p=>p.classList.toggle('on',+p.dataset.pt===S.vRow));
}
function selectNav(k){
  S.navI=k; const n=S.nav[k]; setPrev(n.g,0); n.el&&n.el.scrollIntoView({block:'nearest'});
}

/* ---------- chapitre entier sous un verset ---------- */
const atOf=x=>x&&x.g.kind==='verse'&&x.g.slides[x.i]?x.g.slides[x.i].at:null;
const chapVs=at=>SR.passage(at[0],at[1],1,999)||[];
// le passage demandé au départ (Jean 3:16-18), retrouvé même si le déroulé a été reconstruit
function homeOf(g){const h=g.home||g;if(h.item==null||S.nav.some(n=>n.g===h))return h;
  return (S.nav.find(n=>n.item===h.item&&n.g.kind==='verse'&&n.g.label===h.label)||{}).g||h;}
// le verset v du même chapitre, en gardant le passage et le moment d'où l'on vient
function chapAt(x,v){const at=atOf(x);if(!at)return null;const h=homeOf(x.g),i=h.slides.findIndex(s=>s.at[0]===at[0]&&s.at[1]===at[1]&&s.at[2]===v);
  if(i>=0)return {g:h,i};const vs=SR.passage(at[0],at[1],v);if(!vs)return null;
  const g=verseGroup(vs,h.src);g.item=x.g.item;g.searched=x.g.searched;g.home=h;return {g,i:0};}
// verset voisin : l'ordre du passage d'abord, puis la suite du chapitre
function chapStep(x,d){const at=atOf(x);if(!at)return null;if(x.g===homeOf(x.g)&&x.g.slides[x.i+d])return {g:x.g,i:x.i+d};
  const v=at[2]+d;return v<1?null:chapAt(x,v);}

/* ---------- aperçu / antenne ---------- */
function setPrev(g,i){S.prev={g,i:Math.max(0,Math.min(i,g.slides.length-1))};render();}
function send(){
  if(!S.prev) return;
  S.live={g:S.prev.g,i:S.prev.i}; S.mode=null;
  if(S.live.g.item!=null&&S.live.g.item!==S.tm.item) tmStart(S.live.g.item);
  const nv=S.nav.find(n=>n.g===S.live.g); if(nv) nv.sent=true;
  if(S.live.g.kind==='verse'){S.hist=S.hist.filter(h=>h.label!==S.live.g.label);S.hist.unshift(S.live.g);S.hist=S.hist.slice(0,10);}
  if(S.prev.i<S.prev.g.slides.length-1) S.prev={g:S.prev.g,i:S.prev.i+1};
  render();
}
function step(d){
  if(!S.live) return;
  if(atOf(S.live)){const o=S.live,x=chapStep(o,d);if(!x){toast(d>0?'Fin du chapitre.':'Début du chapitre.');return;}
    const p=atOf(S.prev),l=atOf(o),y=p&&chapStep(o,1),ya=atOf(y); // l'aperçu suit, sauf si un autre verset y est préparé
    const suit=p&&(String(p)===String(l)||String(p)===String(ya));S.live=x;S.mode=null;
    if(suit)S.prev={g:x.g,i:Math.min(x.i+1,x.g.slides.length-1)};render();return;}
  const n=S.live.g.slides.length, i=S.live.i+d;
  if(i<0||i>=n) return; S.live.i=i; S.mode=null;
  if(S.prev&&S.prev.g===S.live.g) S.prev.i=Math.min(i+1,n-1);
  render();
}
// dans un moment à plusieurs chants, on travaille chant par chant
function songSpan(g,i){const sg=g.slides[i]&&g.slides[i].song;if(g.kind!=='song'||!sg)return [0,g.slides.length];
  let a=i,b=i+1;while(a>0&&g.slides[a-1].song===sg)a--;while(b<g.slides.length&&g.slides[b].song===sg)b++;return g.slides.some(x=>x.song!==sg&&x.song)?[a,b]:[0,g.slides.length];}
function keySlide(i){const x=S.prev||S.live;if(!x)return;const [a,b]=songSpan(x.g,x.i);if(a+i<b)goSlide(a+i);}
function goSlide(i){ const g=(S.prev||S.live||{}).g; if(!g||i>=g.slides.length) return;
  S.live={g,i};S.prev={g,i:Math.min(i+1,g.slides.length-1)};S.mode=null;render(); }
function refrain(){ const g=(S.live||S.prev||{}).g; if(!g||g.kind!=='song') return;
  const cur=(S.live&&S.live.g===g?S.live.i:0), song=g.slides[cur]&&g.slides[cur].song;
  // premier diapo du refrain du chant en cours (sinon du premier chant qui en a un)
  let i=g.slides.findIndex((s,j)=>s.song===song&&s.sec==='Refrain'&&(j===0||g.slides[j-1].sec!=='Refrain'||g.slides[j-1].song!==song));
  if(i<0) i=g.slides.findIndex(s=>s.sec==='Refrain'); if(i>=0) goSlide(i); }
function setMode(m){S.mode=S.mode===m?null:m;render();}
function toggleCd(){if(S.mode==='cd'){S.mode=null;render();return;}cdStart();S.mode='cd';render();}

function render(){
  const ps=S.prev&&S.prev.g.slides[S.prev.i], ls=S.live&&S.live.g.slides[S.live.i];
  mount($('#monPrev'),slideHTML(ps,{click:true}));
  mount($('#monLive'),slideHTML(ls,{mode:S.mode,click:true}));
  const liveHTML=slideHTML(ls,{mode:S.mode,out:true});
  genre($('#prevK'),S.prev);genre($('#liveK'),S.mode?null:S.live);
  $('#prevLab').textContent=S.prev?labOf(S.prev):'';
  $('#liveLab').textContent=S.mode==='cd'?'Compte à rebours':S.mode==='black'?'Écran noir':S.mode==='logo'?'Logo':S.live?labOf(S.live):'Fond seul';
  $('#bBlack').classList.toggle('on',S.mode==='black');$('#bCd').classList.toggle('on',S.mode==='cd');$('#bLogo').classList.toggle('on',S.mode==='logo');
  renderStrip(); renderHist(); renderSize(); markDeroule(); pushProj(liveHTML); pushRet(); clockLine(); jLive();
}
const GEN={verse:'Verset',song:'Chant',prayer:'Prière',ann:'Annonce',title:'Titre',hymn:'Hymne',logo:'Logo'};
function genre(e,x){const k=x?x.g.kind==='song'&&!x.g.slides.some(s=>s.song)?'hymn':x.g.kind:'';e.textContent=GEN[k]||'';e.className='knd'+(k?' k-'+k:'');}
function labOf(x){const g=x.g,s=g.slides[x.i];
  if(g.kind==='verse') return (s.refFr)+' · '+(s.refEn)+(g.slides.length>1?' · verset '+(x.i+1)+' / '+g.slides.length:'');
  if(g.kind==='song') return many0(x)?s.part:g.label+' · '+s.part;
  if(g.kind==='prayer') return g.label+(x.i?' · verset':'');
  return g.label;}
const many0=x=>{const [a,b]=songSpan(x.g,x.i);return b-a<x.g.slides.length;};
function renderStrip(){
  const st=$('#strip'); const x=S.prev||S.live;
  if(!x){st.innerHTML='<div class="lab">Diapos</div><div class="empty">Choisis un moment du déroulé ou un verset.</div>';return;}
  const g=x.g;if(atOf(x)){renderChap(st,x);return;}
  let h='<div class="hd"><span class="lab">'+(g.kind==='song'?'Chant · ordre de passage':g.kind==='verse'?'Passage':'Diapos')+'</span><span style="font-family:var(--serif);font-size:18px">'+esc(many0(x)?C.chants[x.g.slides[x.i].song].titre:g.label)+'</span>'+
    (g.note?'<span class="chip flag" style="cursor:default">'+esc(g.note)+'</span>':'')+(g.lib&&C.chants[g.lib]&&!auDeroule(g.lib)?'<button class="btn sm" data-act="addlib" data-id="'+esc(g.lib)+'">Ajouter au déroulé</button>':'')+
    '<span class="r">'+(g.slides.length>1?'Clic = aperçu · double-clic = envoyer · touches 1 à '+Math.min(9,songSpan(g,x.i)[1]-songSpan(g,x.i)[0]):'')+'</span></div><div class="tiles">';
  const [A,B]=songSpan(g,x.i),many=B-A<g.slides.length,av=st.querySelector('.tiles'),avX=av&&av._g===g&&av._a===A?av.scrollLeft:null,avAt=avX==null?[]:av._at;
  g.slides.forEach((s,i)=>{if(i<A||i>=B)return;const lv=S.live&&S.live.g===g&&S.live.i===i, pv=S.prev&&S.prev.g===g&&S.prev.i===i;
    const nm=s.kind==='song'?(many?s.part.split(' · ').slice(-(/\d\/\d+$/.test(s.part)?2:1)).join(' · '):s.part).replace(/^Diapo \d+$/,''):s.kind==='verse'?s.refFr:s.kind==='prayer'?'Prière':s.kind==='ann'?'Annonce '+s.i:s.kind==='title'?'Titre':'Logo';
    h+='<div class="tile'+(lv?' live':pv?' prev':'')+'" data-i="'+i+'"><div class="mon"></div><div class="tl"><b>'+(i-A+1)+'</b>'+esc(nm)+(lv?' · à l’antenne':'')+'</div></div>';});
  h+='</div>';
  if(g.kind==='song'&&!S.songFixed&&g.slides.some(s=>s.lines.some(l=>l.issue))) h+='<div class="flagbox" style="margin-top:8px">Une ligne du texte reçu semble avoir une coquille (soulignée). <span class="acts"><button class="btn sm pri" data-act="fixsong">Corriger</button><button class="btn sm" data-tab="prep">Voir dans Préparer</button></span></div>';
  st.innerHTML=h;
  st.querySelectorAll('.tile').forEach(t=>{const i=+t.dataset.i;mount(t.querySelector('.mon'),slideHTML(g.slides[i]));
    t.onclick=()=>setPrev(g,i); t.ondblclick=()=>{setPrev(g,i);send();};});
  bindActs(st);
  // la bande suit la diapo à l'antenne (ou celle qu'on vient de choisir), sans perdre un défilement fait à la main
  const T=st.querySelector('.tiles'),lv=S.live&&S.live.g===g?S.live.i:-1,pv=S.prev&&S.prev.g===g?S.prev.i:-1,va=i=>{const e=T.querySelector('.tile[data-i="'+i+'"]');return e&&[e.offsetLeft-T.offsetLeft,e.offsetWidth];};
  T._g=g;T._a=A;T._at=[lv,pv];T.scrollLeft=avX||0;
  const mil=c=>T.scrollLeft=c[0]-(T.clientWidth-c[1])/2,cl=va(lv),cp=va(pv);
  if(cl&&lv!==avAt[0])mil(cl);
  else if(cp&&pv!==avAt[1]&&(cp[0]+cp[1]/2<T.scrollLeft||cp[0]+cp[1]/2>T.scrollLeft+T.clientWidth))mil(cp);
}
// la liste reste en place d'un rendu à l'autre : le défilement à la main n'est pas perdu
function renderChap(st,x){
  const at=atOf(x),h=homeOf(x.g),key=at[0]+'.'+at[1]+'.'+S.ver.fr;let L=st.querySelector('.chap');
  if(!L||L.dataset.k!==key){const b=SR.B[at[0]];
    st.innerHTML='<div class="hd"><span class="lab">Chapitre</span><span style="font-family:var(--serif);font-size:18px">'+esc(b[0]+' '+at[1])+'</span><span class="r">Clic = aperçu · double-clic = envoyer · ← → verset voisin · ou tape un numéro</span></div><div class="chap" data-k="'+key+'">'+
      chapVs(at).map(v=>'<div class="cv" data-v="'+v.vf+'"><b>'+v.vf+'</b><span>'+esc(v.fr)+'</span><i></i></div>').join('')+'</div>';
    L=st.querySelector('.chap');
    L.onclick=e=>{const r=e.target.closest('.cv');const y=r&&chapAt(S.prev||S.live,+r.dataset.v);if(y)setPrev(y.g,y.i);};
    L.ondblclick=e=>{const r=e.target.closest('.cv');const y=r&&chapAt(S.prev||S.live,+r.dataset.v);if(y){setPrev(y.g,y.i);send();}};}
  const same=a=>a&&a[0]===at[0]&&a[1]===at[1]?a[2]:0,pv=same(atOf(S.prev)),lv=same(atOf(S.live)),inn=h.slides.length>1?h.slides.map(s=>s.at[2]):[];
  L.querySelectorAll('.cv').forEach(e=>{const v=+e.dataset.v;e.classList.toggle('in',inn.includes(v));e.classList.toggle('prev',v===pv);e.classList.toggle('live',v===lv);
    e.lastChild.textContent=v===lv?'à l’antenne':v===pv?'aperçu':'';});
  const was=(L.dataset.at||'').split('|'),but=pv&&String(pv)!==was[0]?pv:lv&&String(lv)!==was[1]?lv:0;L.dataset.at=pv+'|'+lv;
  if(but){const e=L.querySelector('[data-v="'+but+'"]');if(e)L.scrollTop=e.offsetTop-(L.clientHeight-e.offsetHeight)/2;}
}
function renderHist(){
  const h=$('#hist');if(!h)return; h.innerHTML=S.hist.length?'':'<span style="color:var(--mut2);font-size:12.5px">Les versets envoyés s’ajoutent ici.</span>';
  S.hist.forEach(g=>{const c=document.createElement('span');c.className='chip';c.textContent=g.label;c.onclick=()=>setPrev(g,0);h.appendChild(c);});
}
S.size={verse:1,song:1,prayer:1,ann:1,title:1};
S.vstyle={layout:'classique',align:'left',font:'serif',accent:'or',refPos:'top',refBox:false,refCaps:true};
S.hl={};
function curKind(){const x=S.prev||S.live;const s=x&&x.g.slides[x.i];return s&&S.size[s.kind]!==undefined?s.kind:null;}
function setSize(kind,d){if(!kind)return;S.size[kind]=d===0?1:Math.max(.6,Math.min(1.6,+(S.size[kind]+d).toFixed(2)));render();
  toast('Taille '+SIZE_KINDS.find(x=>x[0]===kind)[1].toLowerCase()+' : '+(S.size[kind]===1?'automatique':Math.round(S.size[kind]*100)+' %'));}
function renderSize(){
  const ck=curKind(), x=S.prev||S.live, s=x&&x.g.slides[x.i];
  let note='';if(s&&ck){const k=fitK(s),want=S.size[ck];if(k<want-0.001)note='Aperçu réduit à '+Math.round(k*100)+' % pour que tout tienne à l’écran';}
  $('#sizes').innerHTML=SIZE_KINDS.map(([k,n])=>{const v=S.size[k];return '<div class="sz'+(k===ck?' cur':'')+'"><span class="n">'+n+'</span><button class="szb" data-k="'+k+'" data-d="-0.1" title="Plus petit">−</button><span class="v">'+(v===1?'Auto':Math.round(v*100)+' %')+'</span><button class="szb" data-k="'+k+'" data-d="0.1" title="Plus grand">+</button>'+(v!==1?'<button class="szr" data-k="'+k+'" title="Revenir à l’ajustement automatique">↺</button>':'')+'</div>';}).join('')+'<div class="sznote">'+(note||'Touches + et − : taille du type en aperçu')+'</div>';
  $$('#sizes .szb').forEach(b=>b.onclick=()=>setSize(b.dataset.k,+b.dataset.d));
  $$('#sizes .szr').forEach(b=>b.onclick=()=>setSize(b.dataset.k,0));
}
// mise en valeur : clic = un mot, glisser = plusieurs mots, double-clic = toute la phrase
let HWD=null;
const hwParts=w=>({vb:w.closest('[data-ref]'),lg:w.dataset.hw[0],i:+w.dataset.hw.slice(1)});
function hwApply(vb,lg,a,b,on){const r=vb.dataset.ref,H=S.hl[r]=S.hl[r]||{};
  for(let i=Math.min(a,b);i<=Math.max(a,b);i++){if(on)H[lg+i]=1;else delete H[lg+i];}
  render();if($('#styleDlg.on'))styPreview();}
function hwPaint(){if(!HWD)return;HWD.vb.querySelectorAll('[data-hw]').forEach(e=>{const p=hwParts(e);e.classList.toggle('dragsel',p.lg===HWD.lg&&p.i>=Math.min(HWD.a,HWD.b)&&p.i<=Math.max(HWD.a,HWD.b));});}
function hwDown(e){const w=e.target.closest('[data-hw]');if(!w||!w.closest('[data-ref]'))return;e.preventDefault();e.stopPropagation();
  const p=hwParts(w);HWD={vb:p.vb,lg:p.lg,a:p.i,b:p.i,on:!w.classList.contains('hl')};hwPaint();}
function hwOver(e){if(!HWD)return;const w=e.target.closest('[data-hw]');if(!w)return;const p=hwParts(w);if(p.vb!==HWD.vb||p.lg!==HWD.lg)return;HWD.b=p.i;hwPaint();}
function hwUp(){if(!HWD)return;const d=HWD;HWD=null;hwApply(d.vb,d.lg,d.a,d.b,d.on);}
function hwDbl(e){const w=e.target.closest('[data-hw]');if(!w||!w.closest('[data-ref]'))return;e.preventDefault();e.stopPropagation();
  const p=hwParts(w);const ws=[...p.vb.querySelectorAll('[data-hw^="'+p.lg+'"]')];const end=t=>/[,;:.!?»”)]$/.test(t.textContent);
  let a=p.i,b=p.i;while(a>0&&!end(ws[a-1]))a--;while(b<ws.length-1&&!end(ws[b]))b++;hwApply(p.vb,p.lg,a,b,true);}
function hwBind(el){el.addEventListener('mousedown',hwDown,true);el.addEventListener('mouseover',hwOver);el.addEventListener('dblclick',hwDbl,true);
  el.addEventListener('click',e=>{if(e.target.closest('[data-hw]'))e.stopPropagation();},true);}
document.addEventListener('mouseup',hwUp);
function clearHl(){const x=styCur();const s=x&&x.g.slides[x.i];if(s&&s.kind==='verse')delete S.hl[s.refFr];render();if($('#styleDlg.on'))styPreview();}
const STY=[['layout','Disposition',[['classique','Classique'],['centre','Centré'],['demi','Demi-écran photo'],['bandeau','Bandeau sur photo']]],
  ['refPos','Référence',[['top','En haut'],['bottom','En bas']]],
  ['refBox','Cadre autour de la référence',[[false,'Non'],[true,'Oui']]],
  ['refCaps','Référence en majuscules',[[true,'Oui'],[false,'Non, en italique']]],
  ['align','Alignement',[['left','À gauche'],['center','Centré']]]];
const styCur=()=>{const v=x=>x&&x.g.slides[x.i]&&x.g.slides[x.i].kind==='verse'?x:null;return v(S.live)||v(S.prev);};
/* ---------- style du texte : un réglage par type, rien ne part en salle avant « Appliquer » ---------- */
const VST0=()=>({layout:'classique',align:'left',font:'serif',accent:'or',refPos:'top',refBox:false,refCaps:true});
const STY0=()=>({verse:{},song:{},prayer:{},ann:{},title:{}});
const FAPP=['Fraunces','IBM Plex Sans','IBM Plex Mono','Anton'];
// repli si le système ne donne pas sa liste : on garde celles qui sont vraiment là
const FCOM=['Arial','Arial Black','Arial Narrow','Avenir','Avenir Next','Baskerville','Bahnschrift','Bodoni 72','Book Antiqua','Bookman Old Style','Calibri','Cambria','Candara','Century Gothic','Century Schoolbook','Cochin','Constantia','Copperplate','Corbel','Courier New','Didot','Franklin Gothic Medium','Futura','Gabriola','Garamond','Georgia','Gill Sans','Gill Sans MT','Helvetica','Helvetica Neue','Hoefler Text','Impact','Lucida Sans Unicode','Optima','Palatino','Palatino Linotype','Rockwell','Segoe Print','Segoe Script','Segoe UI','Sitka Text','Sylfaen','Tahoma','Times New Roman','Trebuchet MS','Verdana'];
const PARTS={verse:{fr:['.fr'],en:['.en'],ref:['.ref']},song:{fr:['.ln'],en:['.lne']},prayer:{fr:['.fr'],en:['.en'],ref:['.ref']},
  ann:{fr:['.at','.kf','.lead:not(.e)'],en:['.ate','.ke','.lead.e'],ref:['.ref']},title:{fr:['.big'],en:['.bigen'],ref:['.ref']}};
const PNOM={verse:{fr:'Français',en:'Anglais',ref:'Référence'},song:{fr:'Paroles',en:'Traduction'},prayer:{fr:'Français',en:'Anglais',ref:'Étiquette'},ann:{fr:'Français',en:'Anglais',ref:'Numéro'},title:{fr:'Français',en:'Anglais',ref:'Étiquette'}};
const HEX=/^#[0-9a-f]{6}$/i, famOK=s=>String(s||'').replace(/[^\p{L}\p{N} _.+&-]/gu,'').trim().slice(0,80);
const bool=v=>v===true||v===false;
// ne garde que des valeurs connues : le réglage peut venir d'un fichier reçu
function cleanSty(s){const o=STY0();s=s||{};
  for(const k in PARTS){const Y=s[k]||{},N=o[k];
    for(const p in PARTS[k]){const a=Y[p]||{},b={};if(famOK(a.f))b.f=famOK(a.f);if([300,400,500,700].includes(+a.w))b.w=+a.w;if(bool(a.i))b.i=a.i;if(bool(a.u))b.u=a.u;if(HEX.test(a.c))b.c=a.c;
      if(a.s>=.5&&a.s<=1.8&&+a.s!==1)b.s=+(+a.s).toFixed(2);if(Object.keys(b).length)N[p]=b;}
    if(['left','center','right'].includes(Y.al))N.al=Y.al;if(['serre','aere'].includes(Y.lh))N.lh=Y.lh;if(['ombre','contour'].includes(Y.fx))N.fx=Y.fx;if(k==='verse'&&HEX.test(Y.hl))N.hl=Y.hl;}
  return o;}
function cleanV(v,sty){const o=VST0();v=v||{};STY.forEach(([k,,opts])=>{if(opts.some(x=>x[0]===v[k]))o[k]=v[k];});
  // réglages des versions d'avant : police « Sans » et référence blanche
  if(v.font==='sans'&&sty&&!sty.verse.fr&&!sty.verse.en){sty.verse.fr={f:'IBM Plex Sans',w:500};sty.verse.en={f:'IBM Plex Sans'};}
  if(v.accent==='blanc'&&sty&&!sty.verse.ref)sty.verse.ref={c:'#FAF6EE'};
  return o;}
const cssOf=p=>(p.f?'font-family:"'+famOK(p.f)+'",Georgia,serif;':'')+(p.w?'font-weight:'+p.w+';':'')+(bool(p.i)?'font-style:'+(p.i?'italic':'normal')+';':'')+(bool(p.u)?'text-transform:'+(p.u?'uppercase':'none')+';':'')+(p.c?'color:'+p.c+';':'')+(p.s?'--s:'+p.s+';':'');
function styCSS(kind){const Y=S.sty[kind];if(!Y||!Object.keys(Y).length)return '';
  const B='.proj .body.'+KP+kind,T=PARTS[kind],sel=(...a)=>a.flatMap(p=>T[p]||[]).map(x=>B+' '+x).join(',');let o='';
  for(const p in T){const c=cssOf(Y[p]||{});if(c)o+=sel(p)+'{'+c+'}';}
  const rc=Y.ref&&Y.ref.c;if(rc)o+=B+' .ref span{color:inherit;opacity:.55}'+B+' .sep{background:'+rc+'}'+B+'.L-bandeau{border-left-color:'+rc+'}'+B+' .key svg{stroke:'+rc+'}';
  if(kind==='ann'){const p=Y.fr||{},f=(p.f?'font-family:"'+famOK(p.f)+'",Georgia,serif;':'')+(p.w?'font-weight:'+p.w+';':''),c=rc||(Y.en||{}).c;if(f)o+=B+' .bl{'+f+'}';
    if(c){const l=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),v=(l[0]*299+l[1]*587+l[2]*114)/1000;o+=B+' .bl{background:'+c+';color:'+(v>140?'#1B0A10':'#fff')+'}'+B+' .evl b{color:'+c+'}';}}
  if(Y.hl)o+=B+' .hl,'+B+' .en .hl{color:'+Y.hl+'}';
  if(kind==='verse'&&(Y.fr||{}).w===700)o+=B+' .hl{font-weight:800}';
  if(Y.lh)o+=sel('fr','en')+'{line-height:'+(Y.lh==='serre'?1.06:1.46)+'}';
  if(Y.al){const f={left:'flex-start',center:'center',right:'flex-end'}[Y.al];o+=B+'{align-items:'+f+';text-align:'+Y.al+'}'+B+' .sep{margin-left:'+(Y.al==='left'?0:'auto')+';margin-right:'+(Y.al==='right'?0:'auto')+'}';}
  if(Y.fx==='ombre')o+=sel('fr','en','ref')+'{text-shadow:0 .03em .05em rgba(0,0,0,.9),0 .05em .28em rgba(0,0,0,.8)}';
  if(Y.fx==='contour')o+=sel('fr','en','ref')+'{-webkit-text-stroke:.09em rgba(0,0,0,.88);paint-order:stroke fill}';
  return o;}
let KP='K-'; // le brouillon a son propre préfixe : il ne déborde pas sur les autres écrans
S.sty=STY0();S.looks=[];S.polices=[];

/* ---------- polices ajoutées : gardées ici et dans le fichier du culte ---------- */
const polCSS=()=>S.polices.map(p=>'@font-face{font-family:"'+famOK(p.fam)+'";font-weight:'+p.w+';font-style:'+(p.it?'italic':'normal')+';src:url('+p.url+')}').join('');
async function polTo(doc){let e=doc.getElementById('polices');if(!e){e=doc.createElement('style');e.id='polices';doc.head.appendChild(e);}
  const c=polCSS();if(e.textContent!==c)e.textContent=c;
  await Promise.all(S.polices.map(p=>doc.fonts.load((p.it?'italic ':'')+String(p.w).split(' ')[0]+' 40px "'+famOK(p.fam)+'"').catch(()=>{})));}
async function polSync(){const D=[document];if(PW&&!PW.closed)D.push(PW.document);await Promise.all(D.map(d=>polTo(d)));FHAS.clear();FIT.clear();render();}
async function keepPol(){if(!DB||!OWNER)return;try{await dbx('kv','readwrite',s=>s.put(S.polices.map(({id,fam,w,it,name,blob})=>({id,fam,w,it,name,blob})),'polices'));}catch(e){toast('Impossible de garder la police : il faudra la remettre après un rechargement.');}}
// nom, graisse et italique lus dans le fichier lui-même ; sinon d'après son nom
function fontInfo(buf,file){
  const nm=file.replace(/\.\w+$/,''),W=[[/thin|hairline/i,100],[/(extra|ultra).?light/i,200],[/light/i,300],[/medium/i,500],[/semi.?bold|demi/i,600],[/(extra|ultra).?bold|heavy/i,800],[/black/i,900],[/bold/i,700]].find(x=>x[0].test(nm));
  const o={fam:'',w:W?W[1]:400,it:/ital|obliq/i.test(nm)};
  try{const b=new DataView(buf),tag=b.getUint32(0);
    if([0x00010000,0x4F54544F,0x74727565].includes(tag)){const T={};for(let i=0;i<b.getUint16(4);i++){const r=12+16*i;T[String.fromCharCode(b.getUint8(r),b.getUint8(r+1),b.getUint8(r+2),b.getUint8(r+3))]=b.getUint32(r+8);}
      if(T.name!==undefined){const t=T.name,n=b.getUint16(t+2),so=t+b.getUint16(t+4),N={};
        for(let i=0;i<n;i++){const r=t+6+12*i,pl=b.getUint16(r),id=b.getUint16(r+6),l=b.getUint16(r+8),of=so+b.getUint16(r+10);if(id!==1&&id!==16)continue;let s='';
          if(pl===1)for(let j=0;j<l;j++)s+=String.fromCharCode(b.getUint8(of+j));else for(let j=0;j+1<l;j+=2)s+=String.fromCharCode(b.getUint16(of+j));
          if(!N[id]||(pl===3&&b.getUint16(r+4)===0x409))N[id]=s;}
        o.fam=N[16]||N[1]||'';}
      if(T['OS/2']!==undefined){const w=b.getUint16(T['OS/2']+4);if(w>=100&&w<=900)o.w=w;o.it=!!(b.getUint16(T['OS/2']+62)&1);}
      if(T.fvar!==undefined){const f=T.fvar,a=f+b.getUint16(f+4),n=b.getUint16(f+8),z=b.getUint16(f+10);for(let i=0;i<n;i++)if(b.getUint32(a+i*z)===0x77676874)o.w=Math.max(1,b.getInt32(a+i*z+4)>>16)+' '+Math.min(1000,b.getInt32(a+i*z+12)>>16);}
    }}catch(e){}
  o.fam=famOK(o.fam)||famOK(nm.replace(/[-_ ]*(variable|vf|regular|roman|book|thin|hairline|(extra|ultra)?[-_ ]?light|medium|(semi|demi|extra|ultra)?[-_ ]?bold|heavy|black|italic|oblique|latin|\d{3}|normal)(?=$|[-_ ]|[A-Z])/gi,'').replace(/[-_]+/g,' '))||famOK(nm)||'Police';
  return o;}
async function addPol(blob,file,info){const buf=await blob.arrayBuffer(),o=info||fontInfo(buf,file);
  await new FontFace('essai',buf).load(); // refuse un fichier abîmé
  S.polices.filter(p=>p.fam===o.fam&&p.w===o.w&&p.it===o.it).forEach(p=>URL.revokeObjectURL(p.url));
  S.polices=S.polices.filter(p=>!(p.fam===o.fam&&p.w===o.w&&p.it===o.it));
  const b=new Blob([buf],{type:'font/sfnt'});S.polices.push({id:'p'+Date.now().toString(36)+S.polices.length,fam:o.fam,w:o.w,it:o.it,name:file,blob:b,url:URL.createObjectURL(b)});return o.fam;}
const FHAS=new Map();
function hasFont(f){if(FAPP.includes(f)||S.polices.some(p=>p.fam===f))return true;if(FHAS.has(f))return FHAS.get(f);
  const x=document.createElement('canvas').getContext('2d'),m=(a)=>{x.font='72px '+a;return x.measureText('mmmwwwlliQg@0Éç').width;};
  const r=['monospace','serif','sans-serif'].some(g=>Math.abs(m('"'+f+'",'+g)-m(g))>.5);FHAS.set(f,r);return r;}
const fontsOf=sty=>[...new Set(Object.values(sty).flatMap(Y=>['fr','en','ref'].map(p=>Y[p]&&Y[p].f)).filter(Boolean))];
function warnFonts(){const A=fontsOf(S.sty).filter(f=>!hasFont(f));return A.length?((A.length>1?'Polices absentes':'Police absente')+' de cet ordinateur : '+A.join(', ')+'. Une autre la remplace. Change-la dans « Style du texte ».'):'';}
let SYSF=null;
async function sysFonts(){if(SYSF)return SYSF;let L=[];
  try{if(window.queryLocalFonts)L=[...new Set((await window.queryLocalFonts()).map(f=>f.family))].filter(f=>!/^[.@]/.test(f)&&famOK(f)===f);}catch(e){}
  const tout=L.length>5;if(!tout)L=FCOM.filter(hasFont);
  L=L.filter(f=>!FAPP.includes(f)).sort((a,b)=>a.localeCompare(b,'fr'));if(tout)SYSF=L;return L;}

/* ---------- fenêtre « Style du texte » ---------- */
let D=null,SK='verse',SP='tout',FLIST=false,FQ='',DREF='';
const DK=['sty','vstyle','theme','dim','logo','size'],copy=o=>JSON.parse(JSON.stringify(o));
const dPack=o=>JSON.stringify(DK.map(k=>o[k]));
const avec=fn=>{const g={};DK.forEach(k=>{g[k]=S[k];S[k]=D[k];});KP='D-';try{return fn();}finally{KP='K-';DK.forEach(k=>S[k]=g[k]);}};
const SEX={verse:()=>verseGroup(resolveRef('Jean 3:16').vs).slides[0],
  song:()=>({kind:'song',bi:true,fr:['GRAND EST TON NOM,','DIGNE DE TOUTE LOUANGE'],en:['GREAT IS YOUR NAME,','WORTHY OF ALL PRAISE'],part:'Refrain',title:'Exemple'}),
  prayer:()=>({kind:'prayer',fr:'Père, merci pour ta fidélité envers nous.',en:'Father, thank You for Your faithfulness to us.',tag:'Prière · Prayer'}),
  ann:()=>({kind:'ann',i:1,n:1,tFr:'Soirée de prière',tEn:'Prayer night',keys:[{ic:'date',fr:'Vendredi 18 décembre',en:'Friday 18 December'},{ic:'heure',fr:'19h00',en:'7:00 pm'}]}),
  title:()=>({kind:'title',fr:'La Parole',en:'The Word',tag:'Exemple'})};
function stySlide(){const bon=s=>s&&s.kind===SK&&(SK!=='song'||SP!=='en'||(s.bi&&s.fr.length&&s.en.length));
  for(const x of [S.prev,S.live]){const s=x&&x.g.slides[x.i];if(bon(s))return s;}
  for(const g of GROUPS){const s=g.slides.find(bon);if(s)return s;}
  return SEX[SK]();}
function styPreview(){if(!D||!$('#styMon'))return;const sl=stySlide();avec(()=>mount($('#styMon'),slideHTML(sl,{click:SK==='verse'})));}
const partsSel=()=>SP==='tout'?['fr','en']:[SP];
const getP=k=>{const V=partsSel().map(p=>(D.sty[SK][p]||{})[k]);return V.every(v=>v===V[0])?V[0]:'mixte';};
function setP(k,v){partsSel().forEach(p=>{const Y=D.sty[SK],o=Y[p]=Y[p]||{};if(v===undefined)delete o[k];else o[k]=v;if(!Object.keys(o).length)delete Y[p];});}
const SW=['#FAF6EE','#FFFFFF','#E6C879','#FFD54A','#F4A7A7','#9CD3FF','#A8E6B0','#000000'];
function openStyle(kind){
  if(D)return;SK=typeof kind==='string'?kind:curKind()||'verse';SP='tout';FLIST=false;FQ='';D={};DK.forEach(k=>D[k]=copy(S[k]));D.sty=cleanSty(D.sty);DREF=dPack(D);
  let d=$('#styleDlg');if(!d){d=document.createElement('div');d.id='styleDlg';d.className='dlg';document.body.appendChild(d);d.onclick=e=>{if(e.target===d)closeStyle();};}
  d.innerHTML='';d.classList.add('on');styDraw();}
async function closeStyle(){if(!D)return;
  if(dPack(D)!==DREF&&await askOk('Appliquer ce style ?','Tu as fait des changements. La salle ne les voit pas encore.','Ne pas appliquer','Appliquer'))return styApply();
  D=null;$('#styleDlg').classList.remove('on');}
function styApply(){DK.forEach(k=>S[k]=D[k]);D=null;$('#styleDlg').classList.remove('on');FIT.clear();renderThemes();render();toast('Style appliqué.');}
function styDraw(){
  const d=$('#styleDlg');if(!D||!d)return;const sc=d.querySelector('.sty-o')?d.querySelector('.sty-o').scrollTop:0;
  const Y=D.sty[SK],N=PNOM[SK];if(SP!=='tout'&&!N[SP])SP='tout';
  const seg=(at,cur,opts)=>'<div class="seg">'+opts.map(([v,l])=>'<button data-'+at+'="'+v+'" class="'+(String(cur)===String(v)?'on':'')+'">'+l+'</button>').join('')+'</div>';
  const row=(n,h)=>'<div class="sty-r"><div class="sty-n">'+n+'</div>'+h+'</div>';
  const f=getP('f'),s=getP('s'),c=getP('c'),O=[['','D’origine']];
  const fl=f==='mixte'?'Plusieurs polices':f||'D’origine';
  let o=row('Modifier',seg('sp',SP,[['tout','Les deux'],...Object.entries(N)]))+
    row('Police','<button class="fbtn" id="fOpen"><span'+(f&&f!=='mixte'?' style="font-family:&quot;'+esc(famOK(f))+'&quot;"':'')+'>'+esc(fl)+'</span><i>'+(f&&f!=='mixte'&&!hasFont(f)?'absente ici':'Changer ›')+'</i></button>')+
    row('Taille de ce texte','<div class="seg"><button data-z="-1">−</button><span class="szv">'+(s==='mixte'?'Mixte':Math.round((s||1)*100)+' %')+'</span><button data-z="1">+</button>'+(s?'<button data-z="0">D’origine</button>':'')+'</div>')+
    row('Épaisseur',seg('pw',getP('w')||'',[...O,[300,'Fin'],[400,'Normal'],[500,'Moyen'],[700,'Gras']]))+
    row('Italique',seg('pi',getP('i')===undefined?'':getP('i'),[...O,[true,'Oui'],[false,'Non']]))+
    (SK==='verse'&&SP==='ref'?'':row('Majuscules',seg('pu',getP('u')===undefined?'':getP('u'),[...O,[true,'Oui'],[false,'Non']])))+
    row('Couleur','<div class="sws"><button class="sw0'+(c?'':' on')+'" data-c="">D’origine</button>'+SW.map(x=>'<button class="sw'+(String(c).toLowerCase()===x.toLowerCase()?' on':'')+'" data-c="'+x+'" style="background:'+x+'" title="'+x+'"></button>').join('')+'<label class="sw swp" title="Choisir une autre couleur"><input type="color" data-ci value="'+(HEX.test(c)?c:'#e6c879')+'">+</label></div>')+
    '<div class="sty-h">Toute la diapo</div>'+
    (SK==='verse'?STY.map(([k,n,opts])=>k==='align'&&D.vstyle.layout==='demi'?'':row(n,'<div class="seg">'+opts.map(([v,l])=>'<button data-sk="'+k+'" data-sv="'+v+'" class="'+(String(D.vstyle[k])===String(v)?'on':'')+'">'+l+'</button>').join('')+'</div>')).join(''):
      SK==='ann'?'':row('Alignement',seg('al',Y.al||'',[...O,['left','À gauche'],['center','Centré'],['right','À droite']])))+
    row('Interligne',seg('lh',Y.lh||'',[...O,['serre','Serré'],['aere','Aéré']]))+
    row('Lisibilité sur une photo',seg('fx',Y.fx||'',[['','Rien'],['ombre','Ombre'],['contour','Contour noir']]))+
    (SK==='verse'?row('Mots mis en valeur','<div class="sws"><button class="sw0'+(Y.hl?'':' on')+'" data-h="">D’origine</button>'+SW.map(x=>'<button class="sw'+(String(Y.hl).toLowerCase()===x.toLowerCase()?' on':'')+'" data-h="'+x+'" style="background:'+x+'" title="'+x+'"></button>').join('')+'</div>'):'');
  d.innerHTML='<div class="dlg-b sty"><div class="dlg-h"><b>Style du texte</b><span>La salle ne voit rien tant que tu n’as pas cliqué sur « Appliquer ».</span></div>'+
    '<div class="sty-t">'+seg('kd',SK,SIZE_KINDS)+'</div>'+
    '<div class="sty-c"><div class="sty-l"><div class="sty-o">'+o+'</div>'+(FLIST?'<div class="fpk" id="fpk"></div>':'')+'</div><div><div class="mon sty-m" id="styMon"></div>'+
    '<div class="sty-tip">'+(SK==='verse'?'Mise en valeur : clic sur un mot, glisser sur plusieurs, double-clic pour la phrase. Celle-ci s’applique tout de suite.':'La taille générale se règle aussi en bas de la régie. Si le texte déborde, l’appli le réduit.')+'</div>'+
    '<div class="sty-n" style="margin-top:14px">Styles enregistrés : textes, tailles et fond</div><div class="lks">'+(S.looks.map(l=>'<span class="lk"><button data-lk="'+esc(l.id)+'">'+esc(l.nom)+'</button><button data-lx="'+esc(l.id)+'" title="Supprimer ce style">×</button></span>').join('')||'<span class="sty-tip" style="margin:0">Aucun pour l’instant.</span>')+'<button class="btn sm" id="lkAdd">Enregistrer ce style…</button></div></div></div>'+
    '<div class="dlg-f"><span class="sty-g">'+(SK==='verse'?'<button class="btn sm" id="styClear">Enlever les mises en valeur</button>':'')+'<button class="btn sm" id="styAll" title="Même police, taille, épaisseur, couleur, interligne et lisibilité pour les autres types">Copier sur tous les types</button><button class="btn sm" id="styReset">Style d’origine</button></span><button class="btn" id="styNo">Annuler</button><button class="btn gold" id="styOk">Appliquer</button></div></div>';
  d.querySelector('.sty-o').scrollTop=sc;
  const on=(at,fn)=>d.querySelectorAll('[data-'+at+']').forEach(b=>b.onclick=()=>{fn(b.getAttribute('data-'+at),b);FIT.clear();styDraw();});
  const tri=v=>v===''?undefined:v==='true',opt=(k,v)=>{if(v)Y[k]=v;else delete Y[k];};
  on('kd',v=>{SK=v;SP='tout';FLIST=false;});on('sp',v=>{SP=v;});
  on('z',v=>{const c0=getP('s');setP('s',v==='0'?undefined:(x=>x===1?undefined:x)(Math.max(.5,Math.min(1.8,+((c0==='mixte'?1:c0||1)+v*.1).toFixed(2)))));});
  on('pw',v=>setP('w',+v||undefined));on('pi',v=>setP('i',tri(v)));on('pu',v=>setP('u',tri(v)));on('c',v=>setP('c',v||undefined));on('h',v=>opt('hl',v));
  on('al',v=>opt('al',v));on('lh',v=>opt('lh',v));on('fx',v=>opt('fx',v));
  d.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{let v=b.dataset.sv;v=v==='true'?true:v==='false'?false:v;D.vstyle[b.dataset.sk]=v;if(b.dataset.sk==='layout')D.vstyle.align=v==='centre'?'center':'left';FIT.clear();styDraw();});
  const ci=d.querySelector('[data-ci]');ci.oninput=()=>{setP('c',ci.value);FIT.clear();styPreview();};ci.onchange=()=>styDraw();
  $('#fOpen').onclick=()=>{FLIST=!FLIST;FQ='';styDraw();};
  $('#styNo').onclick=()=>{D=null;d.classList.remove('on');};$('#styOk').onclick=styApply;
  $('#styReset').onclick=()=>{D.sty[SK]={};if(SK==='verse')D.vstyle=VST0();FIT.clear();styDraw();};
  $('#styAll').onclick=()=>{for(const k in PARTS)if(k!==SK){const Z=D.sty[k];for(const p of ['fr','en','ref'])if(PARTS[k][p]&&PARTS[SK][p]){if(Y[p])Z[p]=copy(Y[p]);else delete Z[p];}
    for(const q of ['lh','fx'])if(Y[q])Z[q]=Y[q];else delete Z[q];}toast('Copié sur tous les types. Clique sur « Appliquer » pour l’envoyer à l’écran.');};
  if($('#styClear'))$('#styClear').onclick=clearHl;
  $('#lkAdd').onclick=async()=>{const n=await askText('Nom de ce style','');if(!n||!D)return;const l={id:'k'+Date.now().toString(36),nom:String(n).slice(0,40)};DK.forEach(k=>l[k]=copy(D[k]));
    const i=S.looks.findIndex(x=>x.nom.toLowerCase()===l.nom.toLowerCase());if(i>=0){l.id=S.looks[i].id;S.looks[i]=l;}else S.looks.push(l);styDraw();toast('Style « '+l.nom+' » enregistré.');};
  d.querySelectorAll('[data-lk]').forEach(b=>b.onclick=()=>{const l=S.looks.find(x=>x.id===b.dataset.lk);if(!l)return;DK.forEach(k=>D[k]=copy(l[k]));if(!themeOK(D.theme))D.theme=S.theme;FIT.clear();styDraw();});
  d.querySelectorAll('[data-lx]').forEach(b=>b.onclick=async()=>{const l=S.looks.find(x=>x.id===b.dataset.lx);if(!l||!await askOk('Supprimer ce style ?','« '+l.nom+' ». L’écran ne change pas.','Garder','Supprimer'))return;S.looks=S.looks.filter(x=>x!==l);styDraw();});
  if(SK==='verse')hwBind($('#styMon'));
  if(FLIST)drawFonts();
  styPreview();
}
const themeOK=t=>['bord','nuit','photo','noir'].includes(t)||S.bgs.some(b=>b.id===t);
async function drawFonts(){
  const z=$('#fpk');if(!z)return;
  z.innerHTML='<div class="fph"><input id="fQ" placeholder="Chercher une police" value="'+esc(FQ)+'"><button class="btn sm" id="fX">Fermer</button></div><div class="fpl" id="fpl"></div><label class="btn sm fadd">Ajouter une police (ttf, otf, woff)<input type="file" id="fIn" accept=".ttf,.otf,.woff,.woff2" multiple hidden></label>';
  const L=await sysFonts();if(!$('#fpl')||!D)return;
  const liste=()=>{const q=FQ.toLowerCase(),cur=getP('f'),G=[['',['']],['Tes polices',[...new Set(S.polices.map(p=>p.fam))]],['Dans l’appli',FAPP],['Sur cet ordinateur',L.filter(f=>!S.polices.some(p=>p.fam===f))]];
    $('#fpl').innerHTML=G.map(([t,A])=>{A=A.filter(f=>!q||f.toLowerCase().includes(q));return A.length?(t?'<div class="sty-n">'+t+'</div>':'')+A.map(f=>'<div class="fr1'+((cur||'')===f?' on':'')+'" data-f="'+esc(f)+'"><span'+(f?' style="font-family:&quot;'+esc(f)+'&quot;"':'')+'>'+esc(f||'D’origine')+'</span>'+(t==='Tes polices'?'<button data-fx="'+esc(f)+'" title="Retirer cette police">×</button>':'')+'</div>').join(''):'';}).join('')||'<div class="sty-tip">Aucune police de ce nom.</div>';
    $$('#fpl .fr1').forEach(r=>r.onclick=async e=>{if(e.target.dataset.fx!==undefined)return delPol(e.target.dataset.fx);setP('f',r.dataset.f||undefined);FIT.clear();
      $$('#fpl .fr1').forEach(x=>x.classList.toggle('on',x===r));const b=$('#fOpen span');b.textContent=r.dataset.f||'D’origine';b.style.fontFamily=r.dataset.f?'"'+r.dataset.f+'"':'';styPreview();});};
  liste();const on=$('#fpl .on');if(on&&!FQ)on.scrollIntoView({block:'center'});
  $('#fQ').oninput=e=>{FQ=e.target.value;liste();};$('#fX').onclick=()=>{FLIST=false;styDraw();};
  $('#fIn').onchange=async e=>{const F=[...e.target.files];e.target.value='';let fam='';const ko=[];for(const f of F){try{fam=await addPol(f,f.name);}catch(x){ko.push(f.name);}}
    if(ko.length)toast('Police impossible à lire : '+ko.join(', ')+'. Il faut un fichier ttf, otf, woff ou woff2.');
    if(!fam)return;await keepPol();await polSync();if(!D)return;setP('f',fam);styDraw();if(!ko.length)toast('Police ajoutée : '+fam+'.');};
}
async function delPol(fam){const use=fontsOf(S.sty).includes(fam)||fontsOf(D.sty).includes(fam)||S.looks.some(l=>fontsOf(l.sty).includes(fam));
  if(!await askOk('Retirer cette police ?','« '+fam+' »'+(use?' est utilisée dans un de tes styles. Une autre la remplacera.':' ne sera plus dans la liste.'),'Garder','Retirer'))return;
  const P=S.polices.filter(p=>p.fam===fam);S.polices=S.polices.filter(p=>p.fam!==fam);await keepPol();await polSync();P.forEach(p=>URL.revokeObjectURL(p.url));styDraw();}
/* ---------- fonds : dégradés, photos, vidéos ---------- */
S.bgs=[]; S.dim=.35; let BGN=0;
function bgHTML(theme){
  const b=S.bgs.find(x=>x.id===theme);
  if(!b) return '<div class="bg bg-'+theme+'"></div>';
  const img=b.kind==='img'?b.url:b.poster;
  return '<div class="bg bgu"'+(b.kind==='video'?' data-bg="'+b.id+'"':'')+(img?' style="background-image:url('+img+')"':'')+'></div>'+(S.dim?'<div class="bg" style="background:rgba(10,4,5,'+S.dim+')"></div>':'');
}
// une seule vidéo par écran, déplacée de diapo en diapo : elle ne redémarre pas
function attachVids(root,doc){
  root.querySelectorAll('[data-bg]').forEach(ph=>{const b=S.bgs.find(x=>x.id===ph.dataset.bg);if(!b)return;
    root._v=root._v||{};let v=root._v[b.id];
    if(!v){v=doc.createElement('video');v.src=b.url;v.muted=true;v.loop=true;v.playsInline=true;v.autoplay=true;v.setAttribute('muted','');root._v[b.id]=v;
}
    ph.appendChild(v);if(v.paused)v.play().catch(()=>{});});
}
const isVid=f=>/^video\//.test(f.type)||/\.(mp4|mov|m4v|webm)$/i.test(f.name);
const isImg=f=>/^image\//.test(f.type)||/\.(jpe?g|png|webp|gif|heic)$/i.test(f.name);
function posterOf(url){return new Promise(res=>{setTimeout(()=>res(''),3000);const v=document.createElement('video');v.muted=true;v.src=url;v.preload='auto';
  v.onloadeddata=()=>{v.currentTime=Math.min(.5,(v.duration||1)/3);};
  v.onseeked=()=>{const c=document.createElement('canvas'),w=480;c.width=w;c.height=Math.round(w*v.videoHeight/v.videoWidth)||270;c.getContext('2d').drawImage(v,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.8));};
  v.onerror=()=>res('');});}
async function addBgs(files){
  let last=null;
  for(const f of files){if(!isVid(f)&&!isImg(f))continue;
    const b={id:'u'+Date.now().toString(36)+(++BGN),blob:f,kind:isVid(f)?'video':'img',url:URL.createObjectURL(f),name:f.name};
    if(b.kind==='video')b.poster=await posterOf(b.url);
    S.bgs.push(b);keepBg(b);last=b;}
  if(!last){toast('Choisis une photo (jpg, png) ou une vidéo (mp4, mov).');return;}
  S.theme=last.id;FIT.clear();renderThemes();render();toast((last.kind==='video'?'Vidéo':'Photo')+' en fond : '+last.name);
}
function delBg(id){const b=S.bgs.find(x=>x.id===id);if(!b)return;S.bgs=S.bgs.filter(x=>x!==b);if(DB&&OWNER)dbx('bgs','readwrite',s=>s.delete(id)).catch(()=>{});
  if(S.theme===id)S.theme='bord';
  [$('#monPrev .proj'),$('#monLive .proj'),PW&&!PW.closed&&PW.document.getElementById('p')].forEach(r=>{if(r&&r._v&&r._v[id]){r._v[id].remove();delete r._v[id];}});
  setTimeout(()=>URL.revokeObjectURL(b.url),2000);renderThemes();render();}
function renderThemes(){
  const T=[['bord','radial-gradient(ellipse at 50% 0,#5a1019,#0d0506)','Bordeaux'],['nuit','radial-gradient(ellipse at 50% 0,#13294a,#020408)','Nuit'],['photo','linear-gradient(rgba(12,5,7,.6),rgba(12,5,7,.7)),url(assets/chaire.jpg) center/cover','Chaire'],['noir','#000','Noir']];
  let h=T.map(([k,b,n])=>'<div class="th'+(S.theme===k?' sel':'')+'" data-th="'+k+'" title="'+n+'" style="background:'+b+'"></div>').join('');
  h+=S.bgs.filter(b=>!b.use).map(b=>'<div class="th u'+(S.theme===b.id?' sel':'')+'" data-th="'+b.id+'" title="'+esc(b.name)+'" style="background:#000 center/cover url('+(b.kind==='img'?b.url:b.poster)+')">'+(b.kind==='video'?'<span class="vb">▶</span>':'')+'<span class="thx" data-del="'+b.id+'" title="Retirer ce fond">×</span></div>').join('');
  h+='<label class="th add" title="Ajouter une photo ou une vidéo"><input type="file" id="bgFile" accept="image/*,video/*,.mov,.mp4" multiple hidden>+</label>';
  $('#themes').innerHTML=h;
  $('#bgOpts').innerHTML='<label class="chk"><input type="checkbox" id="logoChk" '+(S.logo?'checked':'')+'> Logo</label>'+
    '<label class="dim'+(S.bgs.some(b=>b.id===S.theme)?'':' off')+'" title="Assombrir la photo ou la vidéo pour que le texte reste lisible">Assombrir <input type="range" id="dimR" min="0" max="80" step="5" value="'+Math.round(S.dim*100)+'"><span>'+Math.round(S.dim*100)+' %</span></label>';
  $$('#themes .th[data-th]').forEach(t=>t.onclick=e=>{if(e.target.dataset.del){delBg(e.target.dataset.del);return;}S.theme=t.dataset.th;renderThemes();render();});
  $('#bgFile').onchange=e=>{addBgs([...e.target.files]);e.target.value='';};
  $('#logoChk').onchange=e=>{S.logo=e.target.checked;FIT.clear();render();};
  $('#dimR').oninput=e=>{S.dim=+e.target.value/100;e.target.nextElementSibling.textContent=e.target.value+' %';render();};
}

/* ---------- recherche ---------- */
let RES=[],resI=0;
function doSearch(){
  const q=azr($('#q').value.trim()), dp=$('#drop'); RES=[];resI=0;
  if(q.length<2&&!(/^\d$/.test(q)&&atOf(S.prev||S.live))){if(!q&&S.hist.length&&document.activeElement===$('#q')){dp.innerHTML='<div class="read">Versets envoyés récemment</div>'+S.hist.map((g,i)=>'<div class="res" data-hi="'+i+'"><div class="r1">'+esc(g.label)+' <span class="en">'+esc(g.labelEn||'')+'</span></div></div>').join('');dp.classList.add('on');dp.querySelectorAll('[data-hi]').forEach(e=>e.onmousedown=ev=>{ev.preventDefault();const g=S.hist[+e.dataset.hi];closeSearch();S.navI=-1;setPrev(g,0);});}else dp.classList.remove('on');return;}
  let read='';
  const cx=atOf(S.prev||S.live)?S.prev||S.live:S.live,ca=atOf(cx),nu=ca&&q.match(/^(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?$/);
  const voix=!!VX.ent&&$('#q').value===VX.ent; if(!voix)VX.ent='';
  const parle=()=>{const r=SR.spoken(q,!voix)[0];if(!r||r.seul)return !1;if(!r.books.length){read='';faux=r.faux;return !1;}
    r.books.slice(0,6).forEach(b=>[[r.ch,r.v1,r.v2,r.extra],...(r.alt||[]).map(a=>[a[0],a[1],null,[]])].forEach(a=>{const vs=SR.passage(b,a[0],a[1],a[2],a[3],r.enNum);if(vs)RES.push({vs});}));
    if(RES.length)read=(voix?'Entendu « '+esc(q)+' »':'<b>'+esc(SR.B[r.books[0]][0])+'</b>, chapitre '+r.ch+(r.v1?', verset '+r.v1:' en entier'))+(RES.length>1?' : choisir avec <b>↑ ↓</b>':'');return RES.length>0;};
  let faux='';const sl=voix&&(SR.spoken(q)[0]||{}).seul; if(sl){$('#q').value=VX.ent=sl;return doSearch();}
  const r=!voix&&/\d/.test(q)&&!nu?SR.parseRef(q):null;
  if(nu){const b=SR.B[ca[0]],vs=SR.passage(ca[0],ca[1],+nu[1]||999,+nu[2]||undefined);
    if(vs){RES.push({vs,de:cx});read='Dans <b>'+esc(b[0]+' '+ca[1])+'</b>, le chapitre affiché';}
    else{dp.innerHTML='<div class="empty">'+esc(b[0]+' '+ca[1])+' s’arrête au verset '+chapVs(ca).length+'.</div>';dp.classList.add('on');return;}}
  if(r&&r.books.length&&r.ch){
    if(r.books.length>1&&(r.how==='ambigu'||r.how==='typo'&&r.books.length>1&&!r.v1)){
      read='Plusieurs livres possibles : choisir avec <b>↑ ↓</b>';
      r.books.slice(0,6).forEach(b=>{const vs=SR.passage(b,r.ch,r.v1,r.v2,r.extra,r.enNum);if(vs)RES.push({vs});});
    } else {
      r.books.slice(0,r.how==='typo'?2:1).forEach(b=>{const vs=SR.passage(b,r.ch,r.v1,r.v2,r.extra,r.enNum);if(vs)RES.push({vs});});
      if(RES.length){const b=SR.B[r.books[0]];read=(r.how==='typo'||r.how==='prefix'?'Lu comme <b>'+esc(r.typed.replace(/^(\d)/,'$1 '))+' → '+esc(b[0])+'</b>':'<b>'+esc(b[0])+'</b> · '+esc(b[1]))+', chapitre '+r.ch+(r.v1?', verset '+r.v1+(r.v2?'-'+r.v2:''):' en entier');}
    }
  } else if(!nu&&parle()){
  } else if(!faux&&!/\d/.test(q)&&q.length>=4){
    read='Recherche dans le texte, en français et en anglais';
    RES=SR.textSearch(q,6);
  }
  if(!RES.length&&r)parle();
  if(!RES.length&&faux){dp.innerHTML='<div class="empty">'+(voix?'Entendu « '+esc(q)+' ». ':'')+esc(faux)+' n’existe pas dans la Bible.</div>';dp.classList.add('on');return;}
  if(!RES.length){dp.innerHTML='<div class="empty">Aucun verset pour « '+esc(q)+' ». Essaie « jean 3 16 » ou quelques mots du verset.'+(!voix&&bibFind(q,1).length?'<button class="btn sm" data-ch>Chercher dans les chants</button>':'')+'</div>';dp.classList.add('on');
    const b=dp.querySelector('[data-ch]');if(b)b.onmousedown=ev=>{ev.preventDefault();closeSearch();$('#qc').value=q;$('#qc').focus();};return;}
  const words=RES[0].words||[];
  const hl=t=>{let s=esc(t);words.forEach(w=>{s=s.replace(new RegExp('(^|[^\\p{L}])('+w.replace(/[.*+?^${}()|[\]\\]/g,'')+'[\\p{L}]*)','giu'),'$1<mark>$2</mark>');});return s;};
  const hlx=t=>{ if(!words.length) return esc(t); const n=SR.norm(t); let out='',i=0; const toks=t.split(/(\s+)/);
    return toks.map(tok=>{const k=SR.norm(tok).replace(/[^a-z0-9]/g,'');return words.some(w=>k.startsWith(w))?'<mark>'+esc(tok)+'</mark>':esc(tok);}).join(''); };
  dp.innerHTML='<div class="read">'+read+'</div>'+RES.map((x,i)=>{const L=SR.refLabels(x.vs);const v=x.vs[0];
    return '<div class="res'+(i===0?' sel':'')+'" data-i="'+i+'"><div class="r1">'+esc(L.fr)+' <span class="en">'+esc(L.en)+'</span>'+(i===0?'<span class="kbd">Entrée</span>':'')+'</div><div class="r2">'+hlx(v.fr)+'</div>'+(words.length?'<div class="r2 en">'+hlx(v.en)+'</div>':'')+'</div>';}).join('');
  dp.classList.add('on');
  dp.querySelectorAll('.res').forEach(e=>{e.onmousedown=ev=>{ev.preventDefault();pick(+e.dataset.i);};});
}
function moveRes(d){if(!RES.length)return;resI=(resI+d+RES.length)%RES.length;$$('#drop .res').forEach((e,i)=>{e.classList.toggle('sel',i===resI);const k=e.querySelector('.kbd');if(k)k.remove();if(i===resI)e.querySelector('.r1').insertAdjacentHTML('beforeend','<span class="kbd">Entrée</span>');});}
function pick(i){const x=RES[i];if(!x)return;{const q=$('#q').value.trim();if(q)jLog('info',{q:'Recherche « '+q+' » : '+SR.refLabels(x.vs).fr});}let y=x.de&&x.vs.length===1?chapAt(x.de,x.vs[0].vf):null;
  if(!y){const g=verseGroup(x.vs);g.item=x.de?x.de.g.item:null;g.searched=!x.de||x.de.g.searched;y={g,i:0};}
  closeSearch();if(!x.de)S.navI=-1;setPrev(y.g,y.i);}
function closeSearch(){$('#q').value='';$('#drop').classList.remove('on');$('#q').blur();}

/* ---------- bibliothèque de chants ---------- */
// base livrée (chants.js) + ce que l'équipe a changé (BX : gardé sur l'ordinateur et dans le fichier du culte)
let BX={},BIBC=null,LASTB='{}';
const bn=t=>SR.norm(String(t||'')).replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ').trim();
// même texte, apostrophes et traits d'union collés : « cest », « leternel », « toutpuissant » se trouvent aussi
const bc=t=>bn(String(t||'').replace(/['’‘`´-]/g,''));
function bib(){if(BIBC)return BIBC;const m=new Map((window.CHANTS||[]).map(c=>[c.id,c]));
  for(const k in BX){if(BX[k].del)m.delete(k);else m.set(k,Object.assign({},m.get(k),BX[k],{id:k}));}
  return BIBC=[...m.values()].map(c=>Object.assign({},c,{t:MAJU(c.t),x:MAJU(c.x)})).map(c=>({c,nt:bn(c.t),nx:bn(c.x),ct:bc(c.t),cx:bc(c.x)})).sort((a,b)=>a.nt<b.nt?-1:a.nt>b.nt?1:0);}
const bibGet=id=>(bib().find(e=>e.c.id===id)||{}).c;
function bibSet(id,o){for(const k of ['t','x'])if(k in o)o[k]=MAJU(o[k]);BX[id]=Object.assign({},BX[id],o,{maj:Date.now()});BIBC=null;}
// une lettre de travers (deux pour un mot long) reste acceptée
function proche(a,b){const k=a.length>6?2:1;if(Math.abs(a.length-b.length)>k)return false;let p=Array.from({length:b.length+1},(_,j)=>j);
  for(let i=1;i<=a.length;i++){const n=[i];let mi=i;for(let j=1;j<=b.length;j++){n[j]=Math.min(p[j]+1,n[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));mi=Math.min(mi,n[j]);}if(mi>k)return false;p=n;}return p[b.length]<=k;}
function bibFind(q,max){const n=bn(q),W=n.split(' ').filter(Boolean);if(!W.length)return [];const out=[],m=bc(q),Z=m.split(' ').filter(Boolean);
  const deb=(t,w)=>(' '+t).includes(' '+w);
  const note=(t,x,n,W)=>!n?0:t.startsWith(n)?100:deb(t,n)?80:W.every(w=>deb(t,w))?60:deb(x,n)?50:W.every(w=>deb(t,w)||deb(x,w))?30:0;
  for(const e of bib()){const s=Math.max(note(e.nt,e.nx,n,W),note(e.ct,e.cx,m,Z));
    if(s)out.push({ch:e.c,s:s+(e.c.r?5:0)+Math.min(4,e.c.n||0)});}
  if(out.length<3&&W.some(w=>w.length>3)){const vu=new Set(out.map(o=>o.ch.id));
    for(const e of bib()){if(vu.has(e.c.id))continue;const T=e.nt.split(' '),X=e.wx||(e.wx=[...new Set(e.nx.split(' '))]);
      const ok=L=>W.every(w=>L.some(x=>x.startsWith(w)||w.length>3&&proche(w,x)));const s=ok(T)?40:ok(X)?15:0;if(s)out.push({ch:e.c,s:s+(e.c.r?5:0)});}}
  return out.sort((a,b)=>b.s-a.s).slice(0,max||999);}
// copie du chant dans le culte ouvert : une correction faite pour un culte ne change pas la bibliothèque toute seule
const auDeroule=id=>C.programme.some(p=>(p.songs||[]).includes(id));
function bibPut(c,suf){const id='b_'+c.id+(suf||'');if(!C.chants[id]||!auDeroule(id))C.chants[id]={titre:c.t,langue:'',texte:c.x,sect:'',corr:[],bib:c.id};return id;}
const libGroup=id=>({kind:'song',label:C.chants[id].titre,slides:songBlocks(id),item:null,searched:true,lib:id});
function libMaj(){const M=new Map();['prev','live'].forEach(k=>{const x=S[k];if(!x||!x.g.lib||!C.chants[x.g.lib])return;if(!M.has(x.g))M.set(x.g,libGroup(x.g.lib));const g=M.get(x.g);S[k]={g,i:Math.min(x.i,g.slides.length-1)};});}
function pickSong(c){voirChant(bibPut(c));}
function voirChant(id){const k=GROUPS.findIndex(g=>g&&g.kind==='song'&&g.slides.some(s=>s.song===id));closeChant();
  if(k>=0){S.navI=S.nav.findIndex(n=>n.g===GROUPS[k]);setPrev(GROUPS[k],GROUPS[k].slides.findIndex(s=>s.song===id));return;}
  S.navI=-1;setPrev(libGroup(id),0);}
// barre des chants, à droite : ceux du culte d'abord, puis la bibliothèque
let CRES=[],crI=0;
function doChant(){const v=$('#qc').value.trim(),dp=$('#dropc'),W=bn(v).split(' ').filter(Boolean),ds=[];CRES=[];crI=0;
  C.programme.forEach(p=>(p.songs||[]).forEach(id=>{const c=C.chants[id];if(!c||ds.some(x=>x.id===id))return;const z=' '+bn(c.titre)+' '+bn(c.texte),y=' '+bc(c.titre)+' '+bc(c.texte);if(W.every(w=>z.includes(' '+w))||W.length&&bc(v).split(' ').every(w=>y.includes(' '+w)))ds.push({id,t:c.titre,x:c.texte,m:p.fr});}));
  const lib=v.length>1?bibFind(v,8).map(o=>o.ch).filter(c=>!ds.some(x=>x.id==='b_'+c.id)).slice(0,Math.max(2,7-ds.length)):[];
  CRES=ds.concat(lib.map(c=>({c,t:c.t,x:c.x,nr:!c.r})));
  const ext=x=>{const A=x.x.split('\n').filter(Boolean),n=bn(v),m=bc(v);return (v&&(A.find(t=>(' '+bn(t)).includes(' '+n)||m&&(' '+bc(t)).includes(' '+m))||A.find(t=>W.some(w=>w.length>2&&(' '+bn(t)).includes(' '+w)))))||A[0]||'';};
  dp.innerHTML=CRES.length?CRES.map((x,i)=>(i===0&&x.id?'<div class="read">Chants de ce culte</div>':x.c&&(i===0||CRES[i-1].id)?'<div class="read">Bibliothèque</div>':'')+'<div class="res'+(i===0?' sel':'')+'" data-i="'+i+'"><div class="r1"><span class="rt">'+esc(x.t)+'</span>'+(x.id?'<span class="en">'+esc(x.m)+'</span>':'<button class="btn sm" data-pl title="Ajouter au déroulé sans l’afficher">+ Déroulé</button>')+'</div><div class="r2">'+(x.nr?'<i>pas encore relu</i> ':'')+esc(ext(x))+'</div></div>').join('')
    :'<div class="empty">'+(v?'Aucun chant pour « '+esc(v)+' ». Essaie avec d’autres mots des paroles.':'Aucun chant dans ce culte pour l’instant. Tape un titre ou quelques mots des paroles.')+'</div>';
  dp.classList.add('on');
  dp.querySelectorAll('.res').forEach(e=>{const x=CRES[+e.dataset.i],b=e.querySelector('[data-pl]');e.onmousedown=ev=>{ev.preventDefault();prendChant(x);};
    if(b)b.onmousedown=ev=>{ev.preventDefault();ev.stopPropagation();bibAjoute(x.c);doChant();};});}
function prendChant(x){if(!x)return;const v=$('#qc').value.trim();if(v)jLog('info',{q:'Chant cherché « '+v+' » : '+x.t});if(x.id)voirChant(x.id);else pickSong(x.c);}
function bougeChant(d){if(!CRES.length)return;crI=(crI+d+CRES.length)%CRES.length;$$('#dropc .res').forEach((e,i)=>{e.classList.toggle('sel',i===crI);if(i===crI)e.scrollIntoView({block:'nearest'});});}
function closeChant(){$('#qc').value='';$('#dropc').classList.remove('on');$('#qc').blur();}
const momentsChant=()=>C.programme.map((p,i)=>({p,i})).filter(({p})=>p.type==='songs'||['logo','title'].includes(p.type)&&Object.values(SECTP).some(rx=>rx.test(p.fr+' '+p.en)));
function bibAjoute(c,i){const id=typeof c==='string'?c:bibPut(c);let it=i==null?null:C.programme[i];if(!it)it=louange();
  if((it.songs||[]).includes(id)){toast('« '+C.chants[id].titre+' » est déjà dans « '+it.fr+' ».');return;}
  editProg(()=>{it.type='songs';(it.songs=it.songs||[]).push(id);});renderProg();toast('« '+C.chants[id].titre+' » ajouté à « '+it.fr+' ».');}
// un chant reçu existe-t-il déjà ? on compare les paroles, pas seulement le titre
const duos=t=>{const w=bn(t).split(' '),s=new Set();for(let i=0;i+1<w.length;i++)s.add(w[i]+' '+w[i+1]);return s;};
function bibMatch(x){const S1=duos(x.texte);if(S1.size<4)return null;let b=null;
  for(const e of bib()){const D=e.d||(e.d=duos(e.c.x));let n=0;S1.forEach(k=>{if(D.has(k))n++;});const cov=n/S1.size,s=cov+(e.nt===bn(x.titre)?.1:0)+(e.c.r?.03:0);if(cov>=.6&&(!b||s>b.s))b={c:e.c,cov,s};}
  return b;}
function bibLie(ss,choix){ss.forEach((x,i)=>{x.titre=MAJU(x.titre);x.texte=MAJU(x.texte);const m=bibMatch(x);if(!m)return;x.m=m;const k=x.titre+'|'+i;x.use=choix&&k in choix?choix[k]:m.cov>=.9&&!!m.c.r;});return ss;}
const bibLigne=(x,i)=>x.m?'<label class="bibu"><input type="checkbox" data-bu="'+esc(x.titre+'|'+i)+'"'+(x.use?' checked':'')+'> Prendre la version de la bibliothèque : « '+esc(x.m.c.t)+' »<i>'+(x.m.cov>=.9?'mêmes paroles':'paroles en partie différentes')+(x.m.c.r?'':', pas encore relue')+'</i></label>':'<span class="bibn">Nouveau chant : il sera gardé dans la bibliothèque.</span>';
// ce qui a changé dans la bibliothèque voyage avec le fichier du culte ; la modification la plus récente gagne
function bibFusion(o){let n=0;if(!o||typeof o!=='object')return 0;for(const k of Object.keys(o)){const v=o[k];if(!/^[a-z]\w{0,40}$/.test(k)||!v||typeof v!=='object'||!(+v.maj>0)||BX[k]&&BX[k].maj>=+v.maj)continue;
    const e={maj:+v.maj};if(v.del)e.del=1;for(const f of ['t','x'])if(typeof v[f]==='string')e[f]=v[f].slice(0,f==='t'?200:20000);if('r' in v)e.r=v.r?1:0;if(Array.isArray(v.q))e.q=[];
    if(!e.del&&!(window.CHANTS||[]).some(c=>c.id===k)&&!(e.t&&e.x))continue;BX[k]=e;n++;}
  if(n)BIBC=null;return n;}
function openBib(mi,voir){
  let sel=voir||null,filtre='tous',neuf=false;const d=document.createElement('div');d.className='dlg on';d.id='bibDlg';
  const M=momentsChant(),q=s=>d.querySelector(s);
  d.innerHTML='<div class="dlg-b bib" role="dialog" aria-modal="true" aria-label="Bibliothèque de chants"><div class="dlg-h"><b>Bibliothèque de chants</b><span>Cherche par titre ou par quelques mots des paroles. Les corrections faites ici servent à tous les prochains cultes.</span></div>'+
    '<div class="bibs"><input id="bibQ" placeholder="Titre ou paroles" aria-label="Chercher un chant" autocomplete="off" spellcheck="false"><div class="bibf"></div></div>'+
    '<div class="bibc"><div class="bibl"></div><div class="bibd"></div></div>'+
    '<div class="dlg-f"><button class="btn" data-n style="margin-right:auto">Nouveau chant</button><button class="btn" data-x>Fermer</button>'+
    (M.length>1?'<select id="bibM" aria-label="Moment du culte">'+M.map(({p,i})=>'<option value="'+i+'"'+(i===mi?' selected':'')+'>'+esc(p.fr)+'</option>').join('')+'</select>':'')+'<button class="btn gold" data-ok>Mettre dans le déroulé</button></div></div>';
  document.body.appendChild(d);
  const change=()=>{const t=q('[data-t]'),x=q('[data-p]');if(!t)return false;const c=neuf?{t:'',x:''}:bibGet(sel);return !!c&&(MAJU(t.value.trim())!==c.t||propre(x.value)!==c.x);};
  const propre=v=>MAJU(v).replace(/[ \t]+$/gm,'').replace(/\n{3,}/g,'\n\n').trim();
  const quitte=async()=>!change()||await askOk('Laisser tomber la correction ?','Les paroles ont été modifiées mais pas enregistrées.','Continuer à corriger','Laisser tomber');
  const end=async()=>{if(await quitte())d.remove();};
  function liste(){const v=q('#bibQ').value.trim(),A=v?bibFind(v).map(o=>o.ch):bib().map(e=>e.c),av=c=>!!(c.q&&c.q.length);
    const T=[['tous','Tous',A.length],['valider','À valider',A.filter(av).length],['relire','Pas encore relus',A.filter(c=>!c.r).length]];
    q('.bibf').innerHTML=T.map(t=>'<button class="chip'+(filtre===t[0]?' prev':'')+'" data-fi="'+t[0]+'">'+t[1]+' · '+t[2]+'</button>').join('');
    const L=A.filter(c=>filtre==='tous'||(filtre==='valider'?av(c):!c.r));
    q('.bibl').innerHTML=L.length?L.map(c=>'<button class="bibi'+(c.id===sel?' on':'')+'" data-id="'+esc(c.id)+'"><b>'+esc(c.t)+'</b><span>'+(av(c)?'<i class="fl">à valider</i> ':c.r?'':'<i>pas encore relu</i> ')+esc(c.x.split('\n')[0])+'</span></button>').join(''):'<div class="empty">Aucun chant trouvé.'+(v?' Essaie avec d’autres mots, ou « Nouveau chant ».':'')+'</div>';
    d.querySelectorAll('[data-fi]').forEach(b=>b.onclick=()=>{filtre=b.dataset.fi;liste();});
    d.querySelectorAll('[data-id]').forEach(b=>b.onclick=async()=>{if(b.dataset.id===sel&&!neuf||!await quitte())return;neuf=false;sel=b.dataset.id;marque();fiche();});}
  const marque=()=>d.querySelectorAll('[data-id]').forEach(b=>b.classList.toggle('on',b.dataset.id===sel&&!neuf));
  function etat(){const ch=change();const s=q('[data-s]');if(s)s.disabled=!ch||!q('[data-t]').value.trim()||!propre(q('[data-p]').value);q('[data-ok]').disabled=neuf||!sel||ch;}
  function fiche(){const c=neuf?{t:'',x:''}:bibGet(sel),z=q('.bibd');if(!c){z.innerHTML='<div class="empty">Choisis un chant à gauche pour lire ses paroles.</div>';etat();return;}
    const base=(window.CHANTS||[]).find(b=>b.id===sel),Q=c.q||[];
    z.innerHTML=Q.map(x=>'<div class="bibq"><b>'+(x[0]==='change'?'Changé, à confirmer':'À trancher')+'</b> '+esc(x[1])+'</div>').join('')+
      '<label>Titre<input data-t value="'+esc(c.t)+'"></label><label class="g">Paroles · une ligne vide entre les diapos, 2 lignes par diapo<textarea data-p spellcheck="false">'+esc(c.x)+'</textarea></label>'+
      '<div class="biba"><button class="btn sm pri" data-s>Enregistrer</button>'+(neuf?'':(!c.r||Q.length?'<button class="btn sm" data-r>Paroles vérifiées</button>':'')+(base&&BX[sel]?'<button class="btn sm" data-o>Revenir au texte de départ</button>':'')+'<button class="btn sm" data-d>Supprimer</button>')+'</div>';
    q('[data-t]').oninput=q('[data-p]').oninput=etat;
    const apres=m=>{const id='b_'+sel,c=bibGet(sel);if(c)Object.values(C.chants).forEach(y=>{if(y.bib===sel){y.titre=c.t;y.texte=c.x;}});liste();fiche();refreshAll();toast(m);};
    q('[data-s]').onclick=()=>{if(neuf){sel='n'+Date.now().toString(36);neuf=false;bibSet(sel,{t:q('[data-t]').value.trim(),x:propre(q('[data-p]').value),r:1});apres('Chant ajouté à la bibliothèque.');}
      else{bibSet(sel,{t:q('[data-t]').value.trim(),x:propre(q('[data-p]').value)});apres('Chant enregistré dans la bibliothèque.');}};
    const r=q('[data-r]');if(r)r.onclick=()=>{bibSet(sel,{t:q('[data-t]').value.trim()||c.t,x:propre(q('[data-p]').value)||c.x,r:1,q:[]});apres('Paroles vérifiées.');};
    const o=q('[data-o]');if(o)o.onclick=async()=>{if(!await askOk('Revenir au texte de départ ?','Les corrections faites sur « '+c.t+' » seront perdues.','Garder mes corrections','Revenir au départ'))return;bibSet(sel,{t:base.t,x:base.x,r:base.r||0,q:base.q||[]});apres('Texte de départ remis.');};
    const x=q('[data-d]');if(x)x.onclick=async()=>{if(!await askOk('Supprimer ce chant ?','« '+c.t+' » sort de la bibliothèque. Les cultes où il est déjà le gardent.','Garder','Supprimer'))return;BX[sel]={del:1,maj:Date.now()};BIBC=null;sel=null;liste();fiche();toast('Chant supprimé de la bibliothèque.');};
    etat();}
  q('#bibQ').oninput=()=>{liste();q('.bibl').scrollTop=0;};
  q('[data-x]').onclick=end;d.onclick=e=>{if(e.target===d)end();};
  q('[data-n]').onclick=async()=>{if(!await quitte())return;neuf=true;sel=null;marque();fiche();q('[data-t]').focus();};
  q('[data-ok]').onclick=()=>{const c=bibGet(sel),m=q('#bibM');if(c)bibAjoute(c,m?+m.value:M.length?M[0].i:null);};
  d.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();end();}
    if(e.key==='Enter'&&e.target.id==='bibQ'){const b=q('[data-id]');if(b)b.click();}};
  liste();fiche();const on=q('.bibi.on');if(on)on.scrollIntoView({block:'center'});q('#bibQ').focus();
}

/* ---------- recherche à la voix : garder V enfoncée, parler, relâcher ---------- */
const VX={etat:'',id:0,ent:'',w:null,flux:null,mic:localStorage.getItem('regie-micro')||''};
function vxMoteur(){if(VX.w)return VX.w;const w=VX.w=new Worker('voix/oreille.js',{type:'module'});
  w.onmessage=({data:m})=>{if(m.pret){VX.pret=true;return;}if(m.id===undefined||m.id!==VX.id)return;if(m.erreur){jLog('incident',{q:'Voix : '+m.erreur});vxFin('La recherche à la voix ne marche pas sur cet ordinateur. Tape le verset au clavier.');VX.w.terminate();VX.w=null;return;}VX.pret=true;VX.ms=m.ms;vxEntendu(m.texte);};
  w.onerror=e=>{e.preventDefault&&e.preventDefault();VX.w=null;if(VX.etat){VX.id++;vxFin('La recherche à la voix ne marche pas sur cet ordinateur. Tape le verset au clavier.');}};
  w.postMessage({charge:true});return w;}
function vxEtat(e,t){VX.etat=e;const b=$('.search');b.classList.toggle('vx',!!e);b.classList.toggle('vx-on',e==='ecoute');$('#vxT').textContent=t||'';$('#vxBtn').setAttribute('aria-pressed',e==='ecoute'?'true':'false');if(e!=='ecoute')$('#vxN').style.transform='scaleX(0)';}
function vxFin(m){vxEtat('');if(m)toast(m);}
async function vxMicro(){clearTimeout(VX.rep);if(VX.flux&&VX.flux.s.getAudioTracks()[0].readyState==='live')return VX.flux;
  const opt={channelCount:1,echoCancellation:false,noiseSuppression:true,autoGainControl:true};let s;
  try{s=await navigator.mediaDevices.getUserMedia({audio:Object.assign({},opt,VX.mic?{deviceId:{exact:VX.mic}}:{})});}
  catch(e){if(!VX.mic||!/Overconstrained|NotFound/.test(e.name))throw e;s=await navigator.mediaDevices.getUserMedia({audio:opt});} // le micro choisi a été débranché
  const c=new AudioContext({sampleRate:16000});await c.audioWorklet.addModule('voix/micro.js');await c.resume();
  const n=new AudioWorkletNode(c,'micro',{numberOfOutputs:0});c.createMediaStreamSource(s).connect(n);
  const F=VX.flux={s,c,nom:s.getAudioTracks()[0].label};
  n.port.onmessage=({data})=>{if(VX.etat!=='ecoute'&&VX.etat!=='ouvre')return;
    if(VX.etat==='ouvre')vxEtat('ecoute',VX.clic?'Parle, puis clique encore':'Parle, puis relâche la touche');
    VX.son.push(data);VX.n+=data.length;let m=0;for(const x of data)m=Math.max(m,Math.abs(x));VX.max=Math.max(VX.max,m);const now=performance.now();if(now-(VX.vu||0)>60){VX.vu=now;$('#vxN').style.transform='scaleX('+Math.min(1,m*2.2).toFixed(2)+')';}
    if(VX.n>16000*9.5)vxStop();};
  s.getAudioTracks()[0].onended=()=>{if(VX.flux===F){vxFerme();if(VX.etat==='ecoute')vxFin('Micro débranché.');}};
  return F;}
function vxFerme(){const F=VX.flux;VX.flux=null;if(F){F.s.getTracks().forEach(t=>t.stop());F.c.close().catch(()=>{});}}
async function vxStart(clic){if(VX.etat==='ecoute'||VX.etat==='ouvre')return;const id=++VX.id;VX.son=[];VX.n=0;VX.max=0;VX.clic=!!clic;closeSearch();vxEtat('ouvre','J’ouvre le micro…');
  try{vxMoteur();await vxMicro();}
  catch(e){if(VX.id!==id)return;VX.id++;jLog('incident',{q:'Micro : '+e.name});vxFin(/NotAllowed|Security/.test(e.name)?'Le micro est bloqué. Autorise la régie dans les réglages de confidentialité de l’ordinateur, partie Microphone.':/NotFound/.test(e.name)?'Aucun micro trouvé. Branche un micro, puis recommence.':'Micro inutilisable ('+e.name+').');return;}
  if(VX.id!==id&&!VX.etat)vxRange();}
const vxRange=()=>{clearTimeout(VX.rep);VX.rep=setTimeout(vxFerme,60000);clearTimeout(VX.dod);VX.dod=setTimeout(vxDort,600000);}; // micro coupé après une minute, mémoire rendue après dix
function vxDort(){if(VX.etat)return vxRange();if(VX.w){VX.w.terminate();VX.w=null;VX.pret=false;}}
function vxStop(){if(VX.etat!=='ecoute'&&VX.etat!=='ouvre')return;vxRange();
  if(VX.n<16000*.45){VX.id++;vxFin('Garde la touche V enfoncée pendant que tu parles : « Jean 3 verset 16 ».');return;}
  if(VX.max<.012){VX.id++;vxFin('Je n’entends rien'+(VX.flux?' dans « '+VX.flux.nom+' »':'')+'. Vérifie le micro.');vxChoix();return;}
  const a=new Float32Array(VX.n);let o=0;for(const x of VX.son){a.set(x,o);o+=x.length;}VX.son=[];
  vxEtat('cherche',VX.pret?'Je cherche…':'Je prépare l’écoute, une seule fois…');vxMoteur().postMessage({id:VX.id,son:a},[a.buffer]);}
function vxAnnule(){if(!VX.etat)return;VX.id++;vxRange();vxEtat('');}
function vxEntendu(t){vxEtat('');t=t.replace(/\s+/g,' ').replace(/[\s.]+$/,'').slice(0,160);
  if($('#q').value.trim())return; // quelqu'un tape déjà autre chose
  const rien=!t||/^(sous-titr|merci|\W*)$/i.test(t);jLog('info',{q:'Voix, entendu « '+t+' » en '+(VX.ms/1000).toFixed(1)+' s'});
  if(rien){toast('Je n’ai pas compris. Recommence plus près du micro.');return;}
  VX.ent=t;$('#q').value=t;doSearch();
  const R=SR.spoken(t),r=R[0];
  if(RES.length===1&&r&&(r.seul||r.books.length)){const l=SR.refLabels(RES[0].vs).fr,x=R.slice(1).filter(y=>y.books&&y.books.length).map(y=>SR.B[y.books[0]][0]+' '+y.ch+(y.v1?':'+y.v1:''));
    pick(0);toast('Entendu « '+t+' » : '+l+' en aperçu'+(r.how==='voix~'?', à vérifier':'')+'. Entrée pour envoyer.'+(x.length?' Aussi entendu : '+x.join(', ')+'.':''));return;}
  $('#q').focus();$('#q').select();doSearch();vxChoix();}
// plusieurs micros : on choisit celui qu'on veut, une fois pour toutes
async function vxChoix(){if(!navigator.mediaDevices)return;const L=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audioinput'&&d.deviceId!=='default'&&d.deviceId!=='communications'&&d.label);if(L.length<2)return;
  const dp=$('#drop'),old=$('#vxMic');if(old)old.remove();if(!dp.classList.contains('on')){dp.innerHTML='';dp.classList.add('on');clearTimeout(VX.fd);VX.fd=setTimeout(()=>{if(!$('#q').value&&document.activeElement.id!=='vxSel')dp.classList.remove('on');},9000);}
  dp.insertAdjacentHTML('beforeend','<div class="vxmic" id="vxMic"><label for="vxSel">Micro</label><select id="vxSel">'+L.map(d=>'<option value="'+esc(d.deviceId)+'"'+(d.deviceId===VX.mic||!VX.mic&&VX.flux&&d.label===VX.flux.nom.replace(/^(Default|Par défaut) - /,'')?' selected':'')+'>'+esc(d.label)+'</option>').join('')+'</select></div>');
  $('#vxSel').onchange=e=>{VX.mic=e.target.value;localStorage.setItem('regie-micro',VX.mic);vxFerme();closeSearch();e.target.blur();toast('Micro choisi. Garde V enfoncée et parle.');};}
if(false){const b=$('#vxBtn');b.hidden=false;let t0=0;
  b.onpointerdown=e=>{if(e.button)return;e.preventDefault();if(VX.etat==='ecoute'&&VX.clic){vxStop();t0=0;return;}t0=performance.now();vxStart(false);b.setPointerCapture(e.pointerId);};
  b.onpointerup=()=>{if(!t0)return;if(performance.now()-t0<350){VX.clic=true;if(VX.etat==='ecoute')vxEtat('ecoute','Parle, puis clique encore');}else vxStop();t0=0;}; // clic bref : l'écoute continue jusqu'au clic suivant
  b.onpointercancel=()=>{t0=0;vxAnnule();};b.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();e.stopPropagation();VX.etat==='ecoute'?vxStop():vxStart(true);}};
  document.addEventListener('keyup',e=>{if(VX.touche&&(e.key==='v'||e.key==='V')){VX.touche=false;vxStop();}});
  window.addEventListener('blur',()=>{if(VX.touche){VX.touche=false;vxAnnule();}});}
VX.dort=vxDort;VX.essai=t=>{VX.ms=0;vxEntendu(t);};window.__VX=VX;

/* ---------- fenêtre projecteur ---------- */
let PW=null;
function openProj(){
  if(PW&&!PW.closed){PW.focus();return;}
  PW=window.open('','entproj','popup,width=960,height=560');
  if(!PW){toast('La fenêtre a été bloquée : autorise les pop-ups pour ce fichier.');return;}
  PW.document.open();
  PW.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Projecteur · WCIB</title><link href="'+FONTS+'" rel="stylesheet"><style>html,body{margin:0;height:100%;background:#000;overflow:hidden;cursor:none}#wrap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}#stage{position:relative;width:1920px;height:1080px}#hint{position:fixed;left:12px;bottom:10px;font:12px Arial;color:#777;cursor:default}'+PROJ_CSS+'</style></head><body><div id="wrap"><div id="stage"><div class="proj" id="p"></div></div></div><div id="hint">Double-clic : plein écran. Glisse cette fenêtre sur l’écran du projecteur.</div></body></html>');
  PW.document.close();
  hookProj();polTo(PW.document);
  projDot(); render();
}
function hookProj(){
  const fit=()=>{const st=PW.document.getElementById('stage');st.style.zoom=Math.min(PW.innerWidth/1920,PW.innerHeight/1080);};
  PW.addEventListener('resize',fit); fit();
  PW.document.addEventListener('dblclick',()=>{const d=PW.document;d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen();});
  PW.document.addEventListener('fullscreenchange',()=>{const h=PW.document.getElementById('hint');if(h)h.style.display=PW.document.fullscreenElement?'none':'';});
  jLog('fenetre',{q:'Écran projecteur ouvert'});if(RG){const h=PW.document.getElementById('hint');if(h)h.remove();}
  PW.addEventListener('beforeunload',()=>{PW=null;projDot();jLog('fenetre',{q:'Écran projecteur fermé'});});
}
function pushProj(html){ if(PW&&!PW.closed){const p=PW.document.getElementById('p');if(p){p.innerHTML=html;attachVids(p,PW.document);}} }
function projDot(){const on=PW&&!PW.closed;$('#projDot').className='dot '+(on?'':'off');$('#openProj').lastChild.textContent=on?'Fermer le projecteur':'Ouvrir le projecteur';}

/* ---------- minuteurs ---------- */
const fmt=x=>{if(x==null)return '--:--';const neg=x<0;x=Math.abs(Math.round(x));return (neg?'+':'')+String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0');};
const mins=t=>{const a=t.split(':').map(Number);return a[0]*60+a[1];};
S.tm={item:null,start:0,dur:0,extra:0,paused:0}; S.cd={end:0}; S.msg='';
function tmStart(item){const it=C.programme[item];S.tm={item,start:Date.now(),dur:(mins(it.fin)-mins(it.t))*60,extra:0,paused:0};jLog('moment',{n:it.fr,prevu:it.t,dur:durOf(it)*60});tick();}
function tmLeft(){const t=S.tm;if(t.item==null)return null;return t.dur+t.extra-((t.paused||Date.now())-t.start)/1000;}
function tmState(l){return l==null?'off':l<0?'over':l<=Math.min(120,S.tm.dur*.25)?'warn':'ok';}
function tmPause(){const t=S.tm;if(t.item==null)return;if(t.paused){t.start+=Date.now()-t.paused;t.paused=0;}else t.paused=Date.now();tick();}
function cdStart(){const f=(C.programme[0]||{t:'10:00'}).t||'10:00',d=new Date(),tg=new Date(d.getFullYear(),d.getMonth(),d.getDate(),...f.split(':').map(Number));
  S.cd.end=(tg>d&&tg-d<2*3600e3)?+tg:Date.now()+5*60e3;}
const cdLeft=()=>Math.max(0,(S.cd.end-Date.now())/1000);
function tick(){
  const l=tmLeft(),st=tmState(l),t=S.tm,it=t.item!=null?C.programme[t.item]:null;
  $('#tmrV').textContent=fmt(l);$('#tmr').className='tmr '+st+(t.paused?' pz':'');
  $('#tmrN').textContent=it?it.fr+' · '+Math.round((t.dur+t.extra)/60)+' min prévues':'Minuteur du moment';
  $('#tPause').textContent=t.paused?'▶':'❚❚';
  if(S.mode==='cd'){if(cdLeft()<=0){S.mode='logo';render();toast('Décompte terminé : le logo est à l’écran.');}
    else{const h=slideHTML(null,{mode:'cd'});mount($('#monLive'),h);pushProj(h);}}
  pushRet();
}
setInterval(tick,500);

/* ---------- écran retour (scène) ---------- */
let RW=null;
const RET_CSS=`html,body{margin:0;height:100%;background:#000;overflow:hidden}#wrap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}#stage{position:relative;width:1920px;height:1080px}
#hint{position:fixed;left:12px;bottom:10px;font:12px Arial;color:#666}
.ret{position:absolute;inset:0;background:#000;color:#fff;font-family:'IBM Plex Sans',Arial,sans-serif;display:grid;grid-template-rows:170px 1fr 290px}
.ret .top{display:flex;align-items:center;gap:44px;padding:0 54px;border-bottom:3px solid #2a2a2a}
.ret .hr{font-family:'IBM Plex Mono',monospace;font-size:84px;color:#ddd}
.ret .mo{flex:1;font-size:34px;color:#999;line-height:1.25}.ret .mo b{display:block;color:#fff;font-size:50px;font-weight:600}
.ret .tm{font-family:'IBM Plex Mono',monospace;font-size:120px;font-weight:500;padding:0 34px;border-radius:18px;line-height:150px}
.ret .tm.ok{color:#7CBF93}.ret .tm.warn{background:#E5A93D;color:#1a1000}.ret .tm.over{background:#E2414B;color:#fff}.ret .tm.off{color:#444}
.ret .cur{padding:44px 64px;overflow:hidden}.ret .lb{font-family:'IBM Plex Mono',monospace;font-size:28px;letter-spacing:.16em;text-transform:uppercase;color:#E6C879;margin-bottom:18px}
.ret .cur .tx{font-size:66px;line-height:1.22}.ret .cur .tx.song{font-size:86px}
.ret .nx{border-top:3px solid #2a2a2a;padding:30px 64px;overflow:hidden;color:#8a8a8a}.ret .nx .lb{color:#666}.ret .nx .tx{font-size:46px;line-height:1.22}
.rm .msg{position:absolute;left:40px;right:40px;bottom:36px;background:#E5A93D;color:#140c00;font-size:84px;font-weight:600;text-align:center;padding:34px 40px;border-radius:20px;animation:bl 1s ease 3}
.ret:has(.tx.prompt){grid-template-rows:170px 1fr 110px}
.ret .cur .tx.prompt{display:grid;grid-template-columns:1fr 1fr;gap:70px;font-size:46px;line-height:1.32}
.ret .cur .tx.prompt .pe{color:#9a9a9a;font-style:italic;border-left:3px solid #2a2a2a;padding-left:40px;margin-left:-40px}
@keyframes bl{50%{opacity:.35}}`;
document.head.insertAdjacentHTML('beforeend','<style>'+RET_CSS.split('\n').slice(2).join('\n')+'</style>');
function slText(sl){if(!sl)return null;
  if(sl.bi)return {lb:sl.part+' · '+sl.title,tx:sl.fr.map(esc).join('<br>')+(sl.en.length?'<div style="font-size:.68em;opacity:.75;margin-top:.35em">'+sl.en.map(esc).join('<br>')+'</div>':''),song:1};
  if(sl.kind==='verse')return {lb:sl.refFr+' · '+sl.refEn,tx:esc(sl.fr)};
  if(sl.kind==='song')return {lb:sl.part+' · '+sl.title,tx:sl.lines.map(l=>esc(l.t)).join('<br>'),song:1};
  if(sl.kind==='prayer')return {lb:sl.tag||'Prière',tx:esc(sl.fr)};
  if(sl.kind==='ann')return {lb:'Annonce '+sl.i+'/'+sl.n+' · '+(sl.tFr||sl.tEn||'Visuel'),tx:'<div class="pf">'+esc(sl.fr)+'</div>'+(sl.en?'<div class="pe">'+esc(sl.en)+'</div>':''),cls:'prompt',short:esc(sl.tFr||sl.tEn||'Visuel')};
  return {lb:sl.tag||'',tx:esc(sl.fr)};}
function retHTML(){
  const l=tmLeft(),t=S.tm,it=t.item!=null?C.programme[t.item]:null;
  const ls=S.live&&S.live.g.slides[S.live.i], ps=S.prev&&S.prev.g.slides[S.prev.i];
  let cur=S.mode==='black'?{lb:'Écran noir',tx:''}:S.mode==='logo'?{lb:'Logo à l’écran',tx:''}:S.mode==='cd'?{lb:'Compte à rebours',tx:fmt(cdLeft())}:slText(ls)||{lb:'Rien à l’écran',tx:''};
  const nx=ps&&ps!==ls?slText(ps):null;
  return '<div class="top"><div class="hr">'+new Date().toTimeString().slice(0,5)+'</div><div class="mo">'+(it?'<b>'+esc(it.fr)+'</b>prévu '+it.t+' – '+it.fin+(t.paused?' · en pause':''):'<b>&nbsp;</b>')+'</div><div class="tm '+tmState(l)+'">'+fmt(l)+'</div></div>'+
    '<div class="cur"><div class="lb">À l’écran · '+esc(cur.lb)+'</div><div class="tx'+(cur.song?' song':'')+(cur.cls?' '+cur.cls:'')+'">'+cur.tx+'</div></div>'+
    '<div class="nx"><div class="lb">Ensuite'+(nx?' · '+esc(nx.lb):'')+'</div><div class="tx">'+(nx?(nx.short!==undefined?'':nx.tx):'')+'</div></div>';
}
// le texte se met à jour en continu ; le message à part, pour qu'il ne clignote qu'à son arrivée
function retFill(doc,root,h,force){
  let b=root.querySelector('.rb'),m=root.querySelector('.rm');
  if(!b){root.innerHTML='<div class="rb ret"></div><div class="rm"></div>';b=root.querySelector('.rb');m=root.querySelector('.rm');}
  if(force||b.__h!==h){b.innerHTML=h;b.__h=h;
    const t=b.querySelector('.tx.prompt');if(t){const box=t.parentElement;let fs=48;t.style.fontSize=fs+'px';while(fs>20&&box.scrollHeight>box.clientHeight+1){fs-=2;t.style.fontSize=fs+'px';}}}
  if(force||m.__m!==S.msg){m.innerHTML=S.msg?'<div class="msg">'+esc(S.msg)+'</div>':'';m.__m=S.msg;}
}
function pushRet(force){const h=retHTML();
  const m=$('#retMini');if(m){let z=m.querySelector('.retz');if(!z){z=document.createElement('div');z.className='retz';m.appendChild(z);}
    retFill(document,z,h,force);z.style.zoom=m.clientWidth/1920;}
  if(RW&&!RW.closed){const r=RW.document.getElementById('r');if(r)retFill(RW.document,r,h,force);}}
function openRet(){
  if(RW&&!RW.closed){RW.focus();return;}
  RW=window.open('','entretour','popup,width=960,height=560');
  if(!RW){toast('La fenêtre a été bloquée : autorise les pop-ups.');return;}
  RW.document.open();
  RW.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Écran retour · WCIB</title><link href="'+FONTS+'" rel="stylesheet"><style>'+RET_CSS+'</style></head><body><div id="wrap"><div id="stage"><div id="r" style="position:absolute;inset:0"></div></div></div><div id="hint">Double-clic : plein écran. Glisse cette fenêtre sur l’écran de la scène.</div></body></html>');
  RW.document.close();
  hookRet();
  retDot();pushRet(true);
}
function hookRet(){
  const fit=()=>{RW.document.getElementById('stage').style.zoom=Math.min(RW.innerWidth/1920,RW.innerHeight/1080);};
  RW.addEventListener('resize',fit);fit();
  RW.document.addEventListener('dblclick',()=>{const d=RW.document;d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen();});
  RW.document.addEventListener('fullscreenchange',()=>{const h=RW.document.getElementById('hint');if(h)h.style.display=RW.document.fullscreenElement?'none':'';});
  jLog('fenetre',{q:'Écran retour ouvert'});if(RG){const h=RW.document.getElementById('hint');if(h)h.remove();}
  RW.addEventListener('beforeunload',()=>{RW=null;retDot();jLog('fenetre',{q:'Écran retour fermé'});});
}
function retDot(){const on=RW&&!RW.closed;$('#retDot').className='dot '+(on?'':'off');$('#openRet').lastChild.textContent=on?'Fermer le retour':'Ouvrir le retour';}
function setMsg(m,reprise){S.msg=m||'';$('#msgNow').innerHTML=S.msg?'Sur la scène : <b>'+esc(S.msg)+'</b>':'Aucun message';$('#msgClr').disabled=!S.msg;pushRet();if(m&&!reprise)jLog('message',{q:m});if(m&&!reprise)toast('Message envoyé à la scène.');}

/* ---------- préparer ---------- */
function openFlags(){let n=0;WORD.forEach(w=>w.refs.forEach(r=>{if(r.flag&&SR.TEAM[SR.key(r.typed)]===undefined)n++;}));if(songIssue())n++;if(hBad())n++;return n;}
const songIssue=()=>!S.songFixed&&C.chants.able&&C.programme.some(p=>(p.songs||[]).includes('able'))?C.chants.able.texte.split('\n').map(l=>l.replace(/\s+/g,' ').trim()).find(l=>lineIssue(l)):null;
function renderPrep(){
  const pts=POINTS(), nrefs=WORD.reduce((a,w)=>a+w.refs.length,0), fl=openFlags();
  $('#prepBadge').textContent=fl?fl:''; $('#prepBadge').style.display=fl?'':'none';
  const seulEn=pts.length>0&&ensLang(C.enseignement)==='en',nEn=seulEn?0:pts.filter(p=>vNet(p.en)).length;
  $('#docs').innerHTML=[
    ['DOCX','Programme du service',(S.docs.prog?esc(S.docs.prog.name)+' · ':'')+C.programme.length+' moments'+(C.prieres.filter(p=>p.fr||p.en).length?' · '+C.prieres.filter(p=>p.fr||p.en).length+' prières':''),S.docs.prog||C.id==='demo-0612'?'ok':'n'],
    ['DOCX','Enseignement · français',seulEn?'pas encore reçu':pts.length?(S.docs.ens?esc(S.docs.ens.name)+' · ':'')+pts.length+' points · '+nrefs+' références':'pas encore reçu',seulEn?'n':!pts.length?'n':WORD.some(w=>w.refs.some(r=>r.flag&&SR.TEAM[SR.key(r.typed)]===undefined))?'w':'ok'],
    ['DOCX','Enseignement · anglais',seulEn?(S.docs.ens?esc(S.docs.ens.name)+' · ':'')+pts.length+' points':!pts.length?'pas encore reçu':(S.docs.ensEn?esc(S.docs.ensEn.name)+' · ':'')+(nEn===pts.length?'tous les points ont leur anglais':nEn?nEn+' points sur '+pts.length:'pas encore reçu : dépose-le, il se place sous le français'),!pts.length||!nEn&&!seulEn?'n':seulEn||nEn===pts.length?'ok':'w'],
    [S.docs.wa?'WA':'TXT','Chants',(ids=>ids.length?(S.docs.wa?'WhatsApp · ':'')+esc(ids.map(id=>C.chants[id].titre).join(' · ')):'pas encore reçus')(C.programme.flatMap(p=>p.songs||[])),songIssue()?'w':C.programme.some(p=>(p.songs||[]).length)?'ok':'n'],
    [S.docs.ann&&/\.docx$/i.test(S.docs.ann.name)?'DOCX':'PDF','Annonces',S.docs.ann?esc(S.docs.ann.name)+(S.docs.ann.n?' · '+S.docs.ann.n+' annonces':' · reçues'):'pas encore reçues',S.docs.ann?'ok':'n']].map(([f,a,b,s])=>'<div class="doc"><div class="fi">'+f+'</div><div><div class="a">'+a+'</div><div class="b">'+b+'</div></div><div class="okc '+(s==='ok'?'':s)+'">'+(s==='ok'?'✓':s==='w'?'!':'–')+'</div></div>').join('');
  // références
  let top='';
  let h='<div class="ph2"><span class="t">Références trouvées dans l’enseignement</span><span class="r">'+nrefs+' références · '+(fl?fl+' à vérifier':'tout est bon')+'</span></div>';
  WORD.forEach((w,wi)=>{
    if(w.sec&&!w.refs.length){h+='<div class="line"><div class="src sec">'+esc(w.sec)+'</div></div>';return;}
    h+='<div class="line"><div class="src'+(w.sec?' sec':'')+'">'+esc(w.sec||w.fr)+(w.n&&w.refsRaw?' <span>– '+esc(w.refsRaw)+'</span>':'')+'</div><div class="vv">';
    w.refs.forEach(r=>{const open=r.flag&&SR.TEAM[SR.key(r.typed)]===undefined; const g=r.ok?verseGroup(r.vs):null;
      h+='<span class="chip '+(open||!g?'flag':'ok')+'">'+esc(open||!g?r.raw:g.label)+'</span>';});
    const extra=w.refs.filter(r=>r.ok&&r.vs.length>1&&/et\s+\d/.test(r.raw));
    extra.forEach(r=>h+='<span style="font-family:var(--mono);font-size:11px;color:var(--mut);align-self:center">« '+esc(r.raw.match(/et\s+\d+/)[0])+' » = un verset de plus</span>');
    h+='</div>';
    w.refs.forEach((r,ri)=>{if(r.flag&&SR.TEAM[SR.key(r.typed)]===undefined){const g=verseGroup(r.vs);
      top+='<div class="flagbox"><span style="color:var(--mut);font-size:12px;width:100%">Point '+w.n+' · '+esc(w.fr)+'</span>« '+esc(r.typed.replace(/^(\d)/,'$1 '))+' » n’est pas une abréviation connue. Vouliez-vous dire <b>'+esc(g.label)+'</b> ?<span class="acts"><button class="btn sm pri" data-act="okref" data-w="'+wi+'" data-r="'+ri+'">Oui, et retenir « '+esc(r.typed.replace(/^(\d)/,'$1 '))+' »</button><button class="btn sm" data-act="editref" data-w="'+wi+'" data-r="'+ri+'">Corriger</button></span></div>';}});
    h+='</div>';
  });
  // chant
  const issue=songIssue(),bad=hBad();
  if(bad)top+='<div class="flagbox"><span style="color:var(--mut);font-size:12px;width:100%">Hymne · paroles françaises</span>« '+esc(bad)+' » <span style="width:100%">Le mot « utilisateur » vient sûrement d’un correcteur automatique. Demande la bonne phrase à la chorale.</span><span class="acts"><button class="btn sm pri" data-act="hymn">Corriger les paroles</button></span></div>';
  if(issue) top+='<div class="flagbox"><span style="color:var(--mut);font-size:12px;width:100%">Chant · You are able</span><span style="text-decoration:line-through;color:var(--mut);font-family:var(--mono);font-size:12px">'+esc(issue)+'</span> → <b>'+esc(lineIssue(issue).fix)+'</b><span class="acts"><button class="btn sm pri" data-act="fixsong">Corriger</button><button class="btn sm" data-act="keepsong">Garder tel quel</button></span></div>';
  if(!WORD.length)h+='<div class="line"><div class="src" style="color:var(--mut)">L’enseignement du pasteur n’est pas encore là. Dépose le document Word plus haut.</div></div>';
  h=h.replace('</div>','</div>'+(top?'<div class="line"><div class="src sec" style="color:var(--warn)">À vérifier avant dimanche</div>'+top+'</div>':WORD.length?'<div class="line"><div class="src sec" style="color:var(--ok)">Tout est vérifié</div></div>':''));
  $('#refsPanel').innerHTML=h;
  renderAnnPrep();renderProg();
  // traductions
  let t='<div class="ph2"><span class="t">Traduction des points à relire</span><span class="r">'+S.reviewed.size+' / '+pts.length+' relus · cliquer sur l’anglais pour corriger</span></div>';
  t+='<div class="tr" style="padding-top:0"><span class="lab">Français · reçu</span><span class="lab">'+(S.docs.ensEn?'English · reçu':'English · traduit')+'</span><span></span></div>';
  WORD.forEach(w=>{
    if(w.sec){t+='<div class="tr sec"><span class="fr">'+esc(w.sec)+'</span><span class="en" style="cursor:default">'+esc(w.secEn)+'</span><span></span></div>';return;}
    t+='<div class="tr"><span class="fr"><span style="font-family:var(--mono);font-size:11px;color:var(--mut2)">'+w.n+' </span>'+esc(w.fr)+'</span><span class="en" contenteditable="true" spellcheck="false" data-n="'+w.n+'">'+esc(w.en)+'</span><span class="st'+(S.reviewed.has(w.n)?' ok':'')+'" data-rv="'+w.n+'">'+(S.reviewed.has(w.n)?'✓':'·')+'</span></div>';
  });
  t+='<div class="lex">Lexique de l’église : <b>onction → anointing</b> · <b>Rhema</b> · <b>Shiloh</b> · <b>Canaan Land</b> · <b>Ainsi dit l’Éternel → Thus saith the LORD</b><br>L’anglais d’un nouvel enseignement s’écrit ici, à droite de chaque point. Pour raccourcir un point dans le bandeau sans changer l’enseignement, passe par l’onglet Points vMix.</div>';
  $('#trPanel').innerHTML=t;
  $$('#trPanel .en[data-n]').forEach(e=>{e.oninput=()=>{S.en[+e.dataset.n]=e.textContent;const p=POINTS().find(p=>p.n===+e.dataset.n);if(p)p.en=e.textContent;renderVmix();};
    e.onblur=()=>{S.reviewed.add(+e.dataset.n);renderPrepHead();};});
  $$('#trPanel [data-rv]').forEach(e=>e.onclick=()=>{const n=+e.dataset.rv;S.reviewed.has(n)?S.reviewed.delete(n):S.reviewed.add(n);renderPrep();revealLines(true);});
  bindActs($('#refsPanel'));
}
const ANN_SANS=' Le déroulé n’a pas de moment « Annonces » : ajoute-le avec Modifier.';
function annPose(){const it=C.programme.find(x=>x.type==='ann')||C.programme.find(x=>/annonce|announce/i.test(x.fr+' '+x.en));if(it){it.type='ann';delete it.vide;}return !!it;}
const annImgs=c=>((c.annonces||{}).items||[]).map(a=>a.img).filter(Boolean);
function annNeuve(o){if(!C.annonces)C.annonces={items:[],close:null};C.annonces.items.push(Object.assign({tFr:'',tEn:'',fr:'',en:'',keys:[],man:1},o));}
// visuel : lu, réduit s'il est énorme, puis gardé sur ce poste et dans le fichier du culte
async function annImg(f){let m;try{m=await createImageBitmap(f);}catch(e){return '';}
  const k=Math.min(1,2560/Math.max(m.width,m.height));let blob=f;if(k<1||!/^image\/(png|jpe?g|webp)$/.test(f.type)){const c=document.createElement('canvas');c.width=Math.round(m.width*k);c.height=Math.round(m.height*k);c.getContext('2d').drawImage(m,0,0,c.width,c.height);blob=await new Promise(r=>c.toBlob(r,/png/.test(f.type)?'image/png':'image/jpeg',.92));}
  const b={id:'a'+Date.now().toString(36)+(++BGN),blob,kind:'img',use:'ann',url:URL.createObjectURL(blob),name:f.name};S.bgs.push(b);await keepBg(b);return b.id;}
// efface un visuel seulement si aucun culte ne s'en sert encore
async function annJette(id){if(!id||annImgs(C).includes(id)||(await allCultes()).some(r=>r.id!==C.id&&annImgs(r.c).includes(id)))return;
  const b=S.bgs.find(x=>x.id===id);if(!b||S.live&&S.live.g.slides.some(s=>s.img===id))return;S.bgs=S.bgs.filter(x=>x!==b);if(DB&&OWNER)dbx('bgs','readwrite',s=>s.delete(id)).catch(()=>{});}
async function annMet(a,f){const id=await annImg(f);if(!id){toast('Cette image ne peut pas être lue. Choisis un jpg ou un png.');return;}const v=a.img;a.img=id;annMaj();annJette(v);toast('Visuel ajouté : il passe en plein écran à la place du texte.');}
function annMaj(){FIT.clear();renderAnnPrep();rebuild();render();}
function renderAnnPrep(){
  const P=$('#annPanel');if(!P)return;const A=C.annonces;P.style.display='';
  if(!A||!A.items.length){P.innerHTML='<div class="ph2"><span class="t">Annonces</span><span class="r">Pas encore reçues <button class="aka" id="annPlus">+ Ajouter une annonce</button></span></div>';}
  else{
  const off=A.items.filter(a=>a.off).length;
  let h='<div class="ph2"><span class="t">Annonces · ce qui s’affiche à l’écran</span><span class="r">'+pl(A.items.length,'annonce')+(off?', '+off+' masquée'+(off>1?'s':''):'')+' · clique sur un texte pour le corriger · dépose une image sur une annonce pour l’afficher</span></div><div class="annl">';
  A.items.forEach((a,i)=>{const v=a.img&&S.bgs.find(b=>b.id===a.img);
    h+='<div class="annc'+(a.off?' off':'')+'" data-a="'+i+'"><div class="atb"><span class="an">'+(i+1)+'</span><button data-do="haut" title="Avancer d’une place"'+(i?'':' disabled')+'>←</button><button data-do="bas" title="Reculer d’une place"'+(i<A.items.length-1?'':' disabled')+'>→</button><button data-do="off">'+(a.off?'Afficher':'Masquer')+'</button><button data-do="img">'+(v?'Changer le visuel':'+ Visuel')+'</button><button data-do="sup" class="sup" title="Supprimer cette annonce">×</button></div>'+
      '<div class="ah"><div class="atf" contenteditable="true" spellcheck="false" data-t="tFr" data-ph="Titre en français">'+esc(a.tFr)+'</div><div class="ate2" contenteditable="true" spellcheck="false" data-t="tEn" data-ph="Titre en anglais">'+esc(a.tEn)+'</div></div>';
    if(v)h+='<div class="avi"><img src="'+v.url+'"><div>Ce visuel passe en plein écran.<button data-do="txt">Revenir au texte</button></div></div>';
    else{h+='<div class="aks">';
    (a.keys||[]).forEach((k,j)=>h+='<div class="ak" data-k="'+j+'"><span class="aki">'+(ICO[k.ic]||ICO.info)+'</span><div class="akt"><div contenteditable="true" spellcheck="false" data-f="fr" data-ph="Français">'+esc(k.fr)+'</div><div contenteditable="true" spellcheck="false" data-f="en" class="e" data-ph="Anglais">'+esc(k.en)+'</div></div><button class="akx" title="Retirer">×</button></div>');
    if(!(a.keys||[]).length)h+='<div class="ak0">Pas de date ni de lieu : l’écran montre la première phrase du texte.</div>';
    h+='<div class="akb"><button class="aka" data-ic="date">+ Date</button><button class="aka" data-ic="heure">+ Heure</button><button class="aka" data-ic="lieu">+ Lieu</button><button class="aka" data-ic="info">+ Info</button></div></div>';}
    h+='<details class="atx"'+(a.ouv?' open':'')+'><summary>Texte lu (écran retour)</summary><div contenteditable="true" data-t="fr" data-ph="Texte en français">'+esc(a.fr)+'</div><div contenteditable="true" data-t="en" class="e" data-ph="Texte en anglais">'+esc(a.en)+'</div></details></div>';});
  P.innerHTML=h+'<button class="annp2" id="annPlus">+ Ajouter une annonce</button></div>';}
  $('#annPlus').onclick=()=>{annNeuve({});annMaj();if(!annPose())toast(ANN_SANS.trim());else{rebuild();render();}const t=P.querySelectorAll('.atf');t[t.length-1].focus();};
  const it=el=>A.items[+el.closest('.annc').dataset.a],upd=()=>{FIT.clear();rebuild();render();};
  P.querySelectorAll('[contenteditable]').forEach(el=>{
    el.addEventListener('paste',e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain').replace(/\s+/g,' '));});
    el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();el.blur();}});
    el.addEventListener('blur',()=>{const v=el.textContent.replace(/\s+/g,' ').trim(),a=it(el);let o=a,f=el.dataset.t;if(!f){o=a.keys[+el.closest('.ak').dataset.k];f=el.dataset.f;}
      if(!o||v===o[f])return;o[f]=v;if(o.ic==='web'&&f==='fr')o.en=v;upd();toast('Annonce corrigée.');});});
  P.querySelectorAll('details').forEach(d=>d.ontoggle=()=>{const a=it(d);if(a){if(d.open)a.ouv=1;else delete a.ouv;}});
  P.querySelectorAll('.akx').forEach(b=>b.onclick=()=>{it(b).keys.splice(+b.closest('.ak').dataset.k,1);annMaj();});
  P.querySelectorAll('.akb .aka').forEach(b=>b.onclick=()=>{const a=it(b),n=+b.closest('.annc').dataset.a;a.keys=a.keys||[];a.keys.push({ic:b.dataset.ic,fr:'',en:''});annMaj();
    const els=P.querySelectorAll('.annc')[n].querySelectorAll('.ak [data-f="fr"]');els[els.length-1].focus();});
  P.querySelectorAll('[data-do]').forEach(b=>b.onclick=async()=>{const a=it(b),i=A.items.indexOf(a),q=b.dataset.do;
    if(q==='haut'||q==='bas'){const j=i+(q==='haut'?-1:1);A.items.splice(i,1);A.items.splice(j,0,a);annMaj();}
    if(q==='off'){if(a.off)delete a.off;else a.off=1;annMaj();}
    if(q==='txt'){const v=a.img;delete a.img;annMaj();annJette(v);}
    if(q==='img'){const n=document.createElement('input');n.type='file';n.accept='image/png,image/jpeg,image/webp';n.onchange=()=>{if(n.files[0])annMet(a,n.files[0]);};n.click();}
    if(q==='sup'&&await askOk('Supprimer cette annonce ?','« '+(a.tFr||a.tEn||a.nom||'Annonce '+(i+1))+' » disparaît de ce culte. Pour la garder sans l’afficher, choisis plutôt Masquer.','Garder','Supprimer')){const k=A.items.indexOf(a);if(k>=0)A.items.splice(k,1);if(!A.items.length&&!A.close)C.annonces=null;annMaj();annJette(a.img);}});
}
function renderPrepHead(){const r=$('#trPanel .ph2 .r');if(r)r.textContent=S.reviewed.size+' / '+POINTS().length+' relus · cliquer sur l’anglais pour corriger';}
function revealLines(now){const ls=$$('#refsPanel .line');ls.forEach((l,i)=>{if(now){l.classList.add('in');return;}setTimeout(()=>l.classList.add('in'),60+i*55);});}
function fixRef(raw,v){C.enseignement.forEach(l=>{if(l.sec){if(l.refs)l.refs=splitRefs(l.refs).map(x=>x===raw?v:x).join(' / ');return;}
  const i=l.pt.lastIndexOf('–');l.pt=l.pt.slice(0,i+1)+' '+splitRefs(l.pt.slice(i+1)).map(x=>x===raw?v:x).join(' / ');});}
function bindActs(root){
  root.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{
    const a=b.dataset.act;
    if(a==='okref'){const r=WORD[+b.dataset.w].refs[+b.dataset.r];SR.addTeam(r.typed,r.book);toast('« '+r.typed.replace(/^(\d)/,'$1 ')+' » ajoutée aux abréviations de l’équipe.');refreshAll();}
    if(a==='editref'){const r=WORD[+b.dataset.w].refs[+b.dataset.r];askText('Corriger la référence',SR.refLabels(r.vs).fr).then(v=>{if(v){const nr=resolveRef(v);if(nr.ok){fixRef(r.raw,v);toast('Référence corrigée : '+SR.refLabels(nr.vs).fr);refreshAll();}else toast('Référence introuvable : '+v);}});}
    if(a==='hymn'){POPEN=true;renderProg();const t=$('#progPanel [data-f="txFr"]');t.scrollIntoView({block:'center'});t.focus();const i=t.value.search(/d.utilisat/i);t.setSelectionRange(i,i+14);}
    if(a==='addlib'){const m=S.live&&S.live.g.item!=null&&C.programme[S.live.g.item];bibAjoute(b.dataset.id,m&&m.type==='songs'?S.live.g.item:null);}
    if(a==='fixsong'){S.songFixed=true;toast('Coquille corrigée dans le chant.');refreshAll();}
    if(a==='keepsong'){S.songFixed=true;C.chants.able.texte=C.chants.able.texte.replace(/_/g,'');toast('Ligne gardée telle quelle.');refreshAll();}
  });
  root.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>showView(b.dataset.tab));
}
function refreshAll(){libMaj();rebuild();FIT.clear();renderPrep();revealLines(true);render();renderVmix();}

/* ---------- vMix ---------- */
// même rangement que l'équipe dans vMix : numéro qui repart à 1 à chaque partie, titre de la partie dans la barre,
// tout en majuscules, la ligne anglaise juste sous la française, puis les images du bandeau
const VTMAX=62,VLIG=57,VIMG0=['2a380f2e-ffb9-4e83-b405-56b577042f1c\\jk.PNG','6e30d52e-f10b-4c02-a3c3-f904ba355463\\Capture_d_écran_2026-01-02_195744-removebg-preview.png'];
const vNet=t=>String(t||'').replace(/[\u00a0\u202f]/g,' ').replace(/\s+/g,' ').trim(),vCap=t=>vNet(t).toUpperCase();
const VGEN=/^(introduction|conclusion)\W*$/i;
function vTitre(t,lg){
  t=vNet(t).replace(/^(?:s[ée]rie d.enseignements?|teaching series)\s*:\s*/i,'').replace(/^(?:semaine|week)\s*\d+\s*(?:\([^)]*\))?\s*:\s*/i,'').replace(/\s*\((?:partie|part)\s*\d+\)\s*$/i,'')
    .replace(/^(?:en outre|de plus|furthermore|moreover)\s*,\s*/i,'').replace(/\s*:\s*$/,'');
  if(t.length>VTMAX)t=t.replace(/^(?:comprendre comment|understanding)\s+/i,'');
  return lg==='fr'?t.replace(/\s*([?!])/g,' $1'):t;}
const vLignes=t=>{let n=1,l=0;vNet(t).split(' ').forEach(w=>{if(l&&l+1+w.length>VLIG){n++;l=w.length;}else l+=(l?1:0)+w.length;});return n;};
function bandeau(){ // [{i,fr,en,suite:[titres non repris],pts:[{n,k,fr,en}]}]
  const P=[];let cur=null,wait=[];
  WORD.forEach((w,i)=>{
    if(w.sec){wait.push({i,w});return;}
    if(wait.length||!cur){
      const ok=wait.filter(x=>{const o=S.vt[x.i];if(o&&o.fr!=null)return !!vNet(o.fr);return !VGEN.test(x.w.sec)&&!(/:\s*$/.test(x.w.sec)&&vTitre(x.w.sec,'fr').length>VTMAX);}),k=ok.pop()||(cur?null:wait[wait.length-1]);
      if(k||!cur){const o=S.vt[k?k.i:-1]||{},x=k?k.w:{sec:'',secEn:''};
        P.push(cur={i:k?k.i:-1,fr:o.fr!=null?vNet(o.fr):vTitre(x.sec,'fr'),en:o.en!=null?vNet(o.en):x.secEn&&x.secEn!==x.sec?vTitre(x.secEn,'en'):'',suite:[],pts:[]});}
      else cur.pts.push({suite:wait[wait.length-1]});
      wait=[];}
    const v=S.vx[w.n]||{};cur.pts.push({n:w.n,fr:vNet(v.fr!=null?v.fr:w.fr),en:vNet(v.en!=null?v.en:w.en)});
  });
  P.forEach(p=>{p.suite=p.pts.map((x,j)=>x.suite?{av:(p.pts[j+1]||{}).n,i:x.suite.i,t:x.suite.w.sec}:0).filter(Boolean);p.pts=p.pts.filter(x=>x.n);p.pts.forEach((x,k)=>x.k=k+1);});
  return P;}
const vLong=t=>vLignes(t)>3;
function vManque(){let court=0,en=0,ti=0;bandeau().forEach(p=>{['fr','en'].forEach(l=>{if(p[l].length>VTMAX)court++;});if(!p.fr)ti++;if(!p.en)en++;p.pts.forEach(x=>{if(vLong(x.fr))court++;if(vLong(x.en))court++;if(!x.en)en++;});});return {court,en,ti};}
function bandeauCsv(){
  const q=s=>'"'+String(s).replace(/"/g,'""')+'"',im=S.vimg||VIMG0,L=[];
  bandeau().forEach(p=>p.pts.forEach(x=>['fr','en'].forEach(l=>{if(x[l])L.push([x.k,vCap(x[l]),vCap(p[l]),...im].map(q).join(','));})));
  return L.length?L.join('\r\n')+'\r\n':'';}
function vMon(){
  let c0=null,p0=null;bandeau().forEach(p=>p.pts.forEach(x=>{if(!c0||x.n===S.vRow){c0=x;p0=p;}}));
  const l=S.vL==='en'&&c0&&c0.en?'en':'fr',m=$('#vmixMon');let c=m.querySelector('.cam1920');if(!c){c=document.createElement('div');c.className='cam1920';m.appendChild(c);}
  c.innerHTML='<img src="assets/chaire.jpg">'+(S.vOn&&c0?'<div class="lt"><div class="no">'+c0.k+'</div><div class="q"><span>'+esc(vCap(p0[l]))+'</span></div><div class="f"><span>'+esc(vCap(c0[l]))+'</span></div></div>':'');
  c.style.zoom=(m.clientWidth||1)/1920;}
function vTete(){const b=bandeau(),n=b.reduce((a,p)=>a+p.pts.length,0),m=vManque(),al=[];
  if(m.ti)al.push(m.ti>1?m.ti+' titres à écrire':'1 titre à écrire');if(m.court)al.push(m.court>1?m.court+' textes trop longs':'1 texte trop long');if(m.en)al.push(m.en>1?m.en+' textes anglais manquants':'1 texte anglais manquant');
  $('#vCount').innerHTML=n+' points · '+(bandeauCsv().split('\r\n').length-1)+' lignes'+(n?al.length?' · <b class="vw">'+al.join(' · ')+'</b>':' · <b class="vk">prêt</b>':'');}
function vMarque(){$$('#vRows [data-vt]').forEach(e=>{const t=vNet(e.textContent),ti=e.dataset.vt==='t';e.classList.toggle('ko',ti?!t||t.length>VTMAX:!t||vLong(t));});
  $$('#vRows tr[data-n]').forEach(r=>{r.classList.toggle('sel',+r.dataset.n===S.vRow);});vTete();vMon();
  $('#vOv').textContent=S.vOn?'Bandeau affiché':'Bandeau masqué';$('#vOv').className='vbtn '+(S.vOn?'o':'');}
function renderVmix(){
  const B=bandeau();if(B.length&&!B.some(p=>p.pts.some(x=>x.n===S.vRow)))S.vRow=B[0].pts[0].n;
  const ed=(kind,id,l,t,ph)=>'<div class="ve" contenteditable="true" spellcheck="false" data-vt="'+kind+'" data-id="'+id+'" data-l="'+l+'" data-ph="'+ph+'">'+esc(t)+'</div>';
  $('#vRows').innerHTML=B.map(p=>'<tr class="vp"><td></td><td>'+ed('t',p.i,'fr',p.fr,'Titre de la partie')+'</td><td>'+ed('t',p.i,'en',p.en,'Titre en anglais')+'</td></tr>'+
    p.pts.map(x=>{const s=p.suite.find(y=>y.av===x.n);return (s?'<tr class="vs"><td></td><td colspan="2">« '+esc(s.t)+' » continue la partie. <button data-part="'+s.i+'">En faire une partie</button></td></tr>':'')+
      '<tr data-n="'+x.n+'"><td class="n">'+x.k+'</td><td>'+ed('p',x.n,'fr',x.fr,'Texte')+'</td><td>'+ed('p',x.n,'en',x.en,'Anglais à écrire')+'</td></tr>';}).join('')).join('');
  $$('#vRows tr[data-n]').forEach(r=>r.onclick=e=>{const c=e.target.closest('[data-l]');S.vRow=+r.dataset.n;S.vL=c?c.dataset.l:'fr';vMarque();markDeroule();});
  $$('#vRows [data-part]').forEach(b=>b.onclick=()=>{const i=+b.dataset.part;S.vt[i]=Object.assign({},S.vt[i],{fr:vTitre(WORD[i].sec,'fr')});renderVmix();render();});
  $$('#vRows [data-vt]').forEach(e=>{
    e.onfocus=()=>{e._av=e.textContent;if(e.dataset.vt==='p'){S.vRow=+e.dataset.id;S.vL=e.dataset.l;vMarque();markDeroule();}};
    e.oninput=()=>{const O=e.dataset.vt==='t'?S.vt:S.vx,id=e.dataset.id;O[id]=Object.assign({},O[id],{[e.dataset.l]:vNet(e.textContent)});vMarque();};
    e.onkeydown=k=>{if(k.key==='Enter'||k.key==='Escape'){k.preventDefault();k.stopPropagation();if(k.key==='Escape'){e.textContent=e._av;e.oninput();}e.blur();}};
    e.onblur=()=>{if(e.textContent===e._av)return;
      if(e.dataset.vt==='p'&&!vNet(e.textContent)){const o=S.vx[e.dataset.id];if(o)delete o[e.dataset.l];} // texte vidé : on reprend celui du pasteur
      const f=document.activeElement;setTimeout(()=>{if(document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.vt){vMarque();return;}renderVmix();render();},0);};});
  vMarque();}
function vStep(d){ // français, anglais, point suivant : le même ordre que la liste dans vMix
  const L=bandeau().flatMap(p=>p.pts.flatMap(x=>x.en?[[x.n,'fr'],[x.n,'en']]:[[x.n,'fr']]));if(!L.length)return;
  const i=Math.max(0,L.findIndex(x=>x[0]===S.vRow&&x[1]===S.vL)),j=Math.max(0,Math.min(L.length-1,i+d));[S.vRow,S.vL]=L[j];vMarque();markDeroule();
  const tr=$('#vRows tr.sel');tr&&tr.scrollIntoView({block:'nearest'});}
function csv(){const v=bandeauCsv();if(!v){toast('Pas encore de points : dépose l’enseignement dans Préparer.');return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([v],{type:'text/csv'}));a.download='points '+(C.jour||'culte')+'.csv';a.click();
  toast('Fichier prêt à importer dans vMix.');}
async function vModele(f){ // un CSV exporté de vMix donne les images du bandeau actuel (colonnes 4 et suivantes)
  let t=await f.text();t=t.replace(/^\ufeff/,'');const L=[];let c='',q=false,row=[];
  for(const x of t+'\n'){if(x==='"'){q=!q;if(q&&c&&!/,$/.test(c))c+='"';continue;}if(!q&&x===','){row.push(c);c='';continue;}if(!q&&x==='\n'){row.push(c.replace(/\r$/,''));L.push(row);row=[];c='';continue;}c+=x;}
  const r=L.find(x=>x.length>=3&&x.slice(3).some(Boolean))||L.find(x=>x.length>=3);
  if(!r){toast('Ce fichier ne vient pas de la liste du bandeau : il faut au moins trois colonnes.');return;}
  S.vimg=r.slice(3);vMarque();toast(S.vimg.length?'Bandeau retenu : '+pl(S.vimg.length,'image')+' reprise'+(S.vimg.length>1?'s':'')+'.':'Bandeau retenu, sans image.');}

/* ---------- import des documents ---------- */
S.docs=S.docs||{};
async function unzipEntry(buf,name){
  const dv=new DataView(buf);let e=buf.byteLength-22;while(e>0&&dv.getUint32(e,true)!==0x06054b50)e--;
  let p=dv.getUint32(e+16,true);const n=dv.getUint16(e+10,true);
  for(let i=0;i<n;i++){
    const meth=dv.getUint16(p+10,true),csz=dv.getUint32(p+20,true),fl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true);
    const fn=new TextDecoder().decode(new Uint8Array(buf,p+46,fl));
    if(fn===name){const lf=dv.getUint16(off+26,true),lx=dv.getUint16(off+28,true);const data=new Uint8Array(buf,off+30+lf+lx,csz);
      if(meth===0)return new TextDecoder().decode(data);
      const ds=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return await new Response(ds).text();}
    p+=46+fl+xl+cl;}
  return null;
}
async function docxLines(file){
  const xml=await unzipEntry(await file.arrayBuffer(),'word/document.xml'); if(!xml) throw new Error('docx illisible');
  const d=new DOMParser().parseFromString(xml,'application/xml'); const W='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  const trs=[...d.getElementsByTagNameNS(W,'tr')],up=(n,k)=>{while(n&&n.localName!==k)n=n.parentNode;return n;};
  const cellOf=p=>{const tc=up(p,'tc');if(!tc)return {};const tr=up(tc,'tr');return {row:trs.indexOf(tr),col:[...tr.childNodes].filter(x=>x.localName==='tc').indexOf(tc)};};
  return [...d.getElementsByTagNameNS(W,'p')].map(p=>{let t='';p.querySelectorAll('*').forEach(x=>{if(x.localName==='t')t+=x.textContent;else if(x.localName==='tab')t+=' ';else if(x.localName==='br')t+='\n';});
    return {t:t.replace(/[  ]+/g,' ').trim(),bullet:!!p.getElementsByTagNameNS(W,'numPr').length,...cellOf(p)};});
}
// titre en capitales en tête d'annonce : « GOOD NEWS! SHILOH 2026: “FAR ABOVE”! Only… » -> « GOOD NEWS! SHILOH 2026: “FAR ABOVE”! »
function annSplit(t){
  const tok=t.split(/(\s+)/);let end=0;
  for(let i=0;i<tok.length;i++){const w=tok[i];if(!w.trim())continue;const L=w.replace(/[^\p{L}]/gu,'');
    if(!L){end=i+1;continue;}
    if(L!==L.toUpperCase())break;
    if(L.length<2){const nx=tok.slice(i+1).find(x=>x.trim());const nl=nx&&nx.replace(/[^\p{L}]/gu,'');if(!nl||nl!==nl.toUpperCase())break;}
    end=i+1;}
  const title=tok.slice(0,end).join('').trim().replace(/\s*[:]\s*$/,'').replace(/\s+([!:])/g,'$1').trim();
  return {title:title.replace(/[^\p{L}]/gu,'').length>=5?title:'',body:(title?tok.slice(end).join(''):t).trim()};}
const annLang=t=>{const w=(' '+t.toLowerCase()+' ').replace(/[^\p{L}' ]/gu,' ');
  const fr=(w.match(/ (le|la|les|des|du|nous|vous|est|une|et|pour|dans|sur|à|au|de) /g)||[]).length,en=(w.match(/ (the|and|of|to|is|you|we|our|will|for|on|in|be|with) /g)||[]).length;return fr>=en?'fr':'en';};
const ANN_HEAD=/^(les\s+)?(annonces?|announcements?)\b.{0,30}$/i;
const ANN_CLOSE=/^(j[ée]sus est seigneur|jesus is lord)/i;
function parseAnnonces(L){
  const raw=[],close={};let cur=null;
  const puce=L.some(l=>l.bullet),MK=/^\s*(?:[•●▪◦➢*-]|\d{1,2}[.)])\s+/,marq=!puce&&L.some(l=>MK.test(l.t)),tit=!puce&&!marq&&L.filter(l=>annSplit(l.t).title).length>1;let vide=true;
  L.forEach(l=>{let t=l.t.replace(/\s+\n/g,'\n').trim();if(!t){vide=true;return;}if(!puce&&ANN_HEAD.test(sansDeco(t)))return;
    const neuf=puce?l.bullet:marq?MK.test(t):tit?!!annSplit(t).title:vide;vide=false;if(marq)t=t.replace(MK,'');
    if(ANN_CLOSE.test(t)){close[annLang(t)]=t.replace(/\bto be announces?\b/i,'to be announced');cur=null;return;}
    if(neuf||!cur){cur={t};raw.push(cur);}else cur.t+='\n'+t;});
  const by={fr:[],en:[]};
  raw.forEach(r=>{const x=annSplit(r.t.replace(/[ \t]{2,}/g,'\n'));by[annLang(r.t)].push(x);});
  const n=Math.max(by.fr.length,by.en.length),items=[];
  for(let i=0;i<n;i++){const f=by.fr[i]||{},e=by.en[i]||{};const a={tFr:f.title||'',tEn:e.title||'',fr:f.body||'',en:e.body||''};a.keys=annKeys(a);items.push(annTitres(a));}
  return {items,close:(close.fr||close.en)?close:null};}
const ICO={
  date:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  heure:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  lieu:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  contact:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6"/></svg>',
  web:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18"/></svg>',
  info:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>'};
ICO.ev=ICO.date;
const firstSent=t=>{t=String(t||'').replace(/\s+/g,' ').trim();const m=t.slice(30).search(/[.!?](\s|$)/);let r=m<0?t:t.slice(0,31+m);if(r.length>190)r=r.slice(0,r.lastIndexOf(' ',185))+'…';return r;};
const MFR=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],MEN=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DFR=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],DEN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
// ---- lecture d'une annonce : dates, heures, lieux, rendez-vous réguliers, sujet ----
const annNet=t=>String(t||'').normalize('NFKC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(new RegExp('\\b(\\d{1,2})(?:er)? au (\\d{1,2}) ('+MFR.join('|')+')','gi'),'$1 $3 au $2 $3').trim();
const annRx=(L)=>L==='fr'?new RegExp('(?:(?:'+DFR.join('|')+')\\s+)?(\\d{1,2})(?:er)?\\s+('+MFR.join('|')+')(?:\\s+(\\d{4}))?','gi')
  :new RegExp('(?:(?:'+DEN.join('|')+'),?\\s+)?(?:(\\d{1,2})(?:st|nd|rd|th)?\\s+('+MEN.join('|')+')(?:,?\\s+(\\d{4}))?|('+MEN.join('|')+')\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s+(\\d{4}))?)','gi');
function annDates(t,L){
  const base=C.jour?dObj(C.jour):new Date(+((C.date||'').match(/\d{4}/)||[new Date().getFullYear()])[0],0,1),M=(L==='fr'?MFR:MEN).map(x=>x.toLowerCase());
  const ds=[...t.matchAll(annRx(L))].map(m=>{const d=+(m[1]||m[5]),mo=M.indexOf((m[2]||m[4]).toLowerCase());let y=+(m[3]||m[6])||0;
    if(!y){y=base.getFullYear();if(C.jour&&base-new Date(y,mo,d)>15e9)y++;}return {d,m:mo,y,s:m.index,e:m.index+m[0].length};}),R=[];
  for(let i=0;i<ds.length;i++){const x=ds[i],nx=ds[i+1];
    if(nx&&/^\s*,?\s*(?:au|jusqu'au|to|until|through|-|–)\s*(?:the\s+)?$/i.test(t.slice(x.e,nx.s))){R.push(Object.assign({},x,{b:nx,e:nx.e}));i++;}else R.push(x);}
  return R;}
const annJour=(x,L)=>{const w=new Date(x.y,x.m,x.d).getDay();return L==='fr'?DFR[w]+' '+(x.d===1?'1er':x.d)+' '+MFR[x.m]:DEN[w]+' '+x.d+' '+MEN[x.m];};
const annDate=(x,L)=>cap(x.b?annJour(x,L).replace(x.m===x.b.m?' '+(L==='fr'?MFR:MEN)[x.m]:'','')+' → '+annJour(x.b,L):annJour(x,L));
// heure en 24 h : [h,m] ou [h,m,h2,m2]
function annHeure(t,L){
  let m=t.match(/(?:^|[^\d:])(\d{1,2})\s*h(?:eures?)?(?![a-zà-ÿ])\s*(\d{2})?(?:\s*(?:à|-|–)\s*(\d{1,2})\s*h(?:eures?)?(?![a-zà-ÿ])\s*(\d{2})?)?/i)||t.match(/(?:^|[^\d:])(\d{1,2}):(\d{2})\s*(?:à|-|–)\s*(\d{1,2}):(\d{2})/);
  if(m&&+m[1]<24)return m[3]?[+m[1],m[2]||'00',+m[3],m[4]||'00']:[+m[1],m[2]||'00'];
  if(L!=='en')return null;
  const u='(\\d{1,2})(?:[:.](\\d{2}))?\\s*(?:([ap])\\.?m\\b\\.?)?';m=t.match(new RegExp(u+'\\s*(?:to|-|–)\\s*'+u.replace(')?$',')'),'i'));
  const h=(a,p)=>+a%12+(/p/i.test(p)?12:0);if(m&&m[6])return [h(m[1],m[3]||m[6]),m[2]||'00',h(m[4],m[6]),m[5]||'00'];
  m=t.match(/(\d{1,2})(?:[:.](\d{2}))?\s*([ap])\.?m\b/i);return m?[h(m[1],m[3]),m[2]||'00']:null;}
const hFR=(h,m)=>h+'h'+(m!=='00'?m:''),hEN=(h,m,s)=>(h%12||12)+(m!=='00'?':'+m:'')+(s?'':h<12?' am':' pm');
const annHr=(x,L)=>x.length<4?(L==='fr'?hFR:hEN)(x[0],x[1]):L==='fr'?hFR(x[0],x[1])+' – '+hFR(x[2],x[3]):hEN(x[0],x[1],x[0]<12===x[2]<12)+' – '+hEN(x[2],x[3]);
// nom d'un rendez-vous : le groupe de mots juste avant sa date
function annNom(p){
  p=p.replace(/[\s,]*(?:\b(?:le|du|ce|from|on|this|the|dès|to)\b\s*)*$/i,'');
  p=p.replace(/(?:[\s,]+(?:aura|auront|lieu|se|tiendra|tiendront|déroulera|dérouleront|sera|seront|tenu|tenue|prévu|prévue|exceptionnellement|will|shall|take|takes|place|be|held|is|are|exceptionally))+$/i,'');
  let k=0;for(const m of p.matchAll(/[.;!?:]\s+|,\s+|(?:^|\s)(?:pour|et)\s+(?=(?:le|la|les|notre|nos)\s|l')|(?:^|\s)(?:for|and)\s+(?=(?:the|our)\s)/gi))k=m.index+m[0].length;
  p=p.slice(k).replace(/^(?:et|and|enfin|finally)\s+/i,'').replace(/^(?:(?:le|la|les|notre|nos|the|our)\s+|l')/i,'').trim();
  return p.length>3&&p.length<64?cap(p):'';}
const annEv=(x,h,nom,L)=>[annDate(x,L),h?annHr(h,L):'',nom].filter(Boolean).join(' · ');
function annSuite(t,L){const D=annDates(t,L);return D.map((x,i)=>{const ap=t.slice(x.e,D[i+1]?D[i+1].s:t.length).slice(0,60),h=annHeure(ap,L),av=t.slice(i?D[i-1].fin:0,x.s);
  x.fin=x.e;if(h){const m=ap.match(/\d[\d\s:.hap]*(?:(?:à|to|-|–)\s*\d[\d\s:.h]*)?(?:eures?|[ap]\.?m\.?)?/i);if(m)x.fin=x.e+m.index+m[0].length;}
  return {x,h,nom:annNom(av)};});}
const JR='('+DFR.join('|')+')',JE='('+DEN.join('|')+')',jEN=j=>DEN[DFR.indexOf(j.toLowerCase())],jFR=j=>DFR[DEN.map(x=>x.toLowerCase()).indexOf(j.toLowerCase())];
const annPropre=t=>cap(t.replace(/^(?:la|le|the)\s+/i,'').replace(/^l'/i,'').toLowerCase().replace(/(^|[\s'-])(\p{L})(?=\p{L}{2})/gu,(m,a,b)=>a+b.toUpperCase()).replace(/ (Des|Les|The) /g,m=>m.toLowerCase()));
function annKeys(a){
  const fr=annNet(a.fr),en=annNet(a.en),src=fr||en,L=fr?'fr':'en',K=[];
  const F=annSuite(src,L),E=fr&&en?annSuite(en,'en'):F;
  if(F.length>1&&F.filter(e=>e.h).length>1){const ok=E.length===F.length;
    F.slice(0,6).forEach((e,i)=>K.push({ic:'ev',fr:annEv(e.x,e.h,fr?e.nom:'','fr'),en:annEv(e.x,e.h,ok?E[i].nom:'','en')}));}
  else{
    const vu=new Set();F.forEach(({x})=>{const k=x.d+'-'+x.m;if(vu.has(k)||vu.size>1)return;vu.add(k);K.push({ic:'date',fr:annDate(x,'fr'),en:annDate(x,'en')});});
    if(!F.length){
      const sf=[...fr.matchAll(new RegExp('([\\p{Lu}][^.:!]{3,70}?)\\s*:\\s*((?:\\d+(?:er|e|ème)|dernier)(?:\\s+et\\s+(?:\\d+(?:er|e|ème)|dernier))?\\s+(?:'+DFR.join('|')+')s?(?:\\s+du mois)?)','gu'))],
        se=[...en.matchAll(new RegExp('([A-Z][^.:!]{3,70}?)\\s*:\\s*((?:\\d+(?:st|nd|rd|th)|last)(?:\\s+and\\s+(?:\\d+(?:st|nd|rd|th)|last))?\\s+(?:'+DEN.join('|')+')s?(?:\\s+of the month)?)','g'))];
      (sf.length?sf:se).slice(0,4).forEach((m,i)=>{const e=sf.length?se[i]:m,t=x=>x?cap(x[2])+' · '+x[1]:'';K.push({ic:'ev',fr:sf.length?t(m):'',en:t(e)});});
      if(!K.length){let m=fr.match(new RegExp('\\bdu '+JR+'s? au '+JR,'i'));if(m)K.push({ic:'date',fr:'Du '+m[1].toLowerCase()+' au '+m[2].toLowerCase(),en:jEN(m[1])+' to '+jEN(m[2])});
        else if(m=fr.match(new RegExp('\\b(?:chaque|tous les) '+JR,'i')))K.push({ic:'date',fr:'Chaque '+m[1].toLowerCase(),en:'Every '+jEN(m[1])});
        else if(m=en.match(new RegExp('\\b'+JE+' to '+JE,'i')))K.push({ic:'date',fr:'Du '+jFR(m[1])+' au '+jFR(m[2]),en:cap(m[1])+' to '+cap(m[2])});
        else if(m=en.match(new RegExp('\\bevery '+JE,'i')))K.push({ic:'date',fr:'Chaque '+jFR(m[1]),en:'Every '+cap(m[1])});}}
    const h=annHeure(src,L);if(h)K.push({ic:'heure',fr:annHr(h,'fr'),en:annHr(h,'en')});}
  // lieu écrit en capitales, plateforme en ligne, point de rencontre
  const lf=fr.match(/(?:^|\s)à\s+((?:(?:LA|LE)\s+|L')?\p{Lu}{4,}(?:[\s-]+(?:DU|DE|DES|\p{Lu}{3,}))*)(?![\p{L}])/u),le=en.match(/\bat\s+((?:THE\s+)?[A-Z]{4,}(?:[\s-]+(?:OF|[A-Z]{3,}))*)(?![A-Za-z])/);
  if(lf||le)K.push({ic:'lieu',fr:annPropre((lf||le)[1]),en:annPropre((le||lf)[1])});
  const pl=src.match(/\b(Teams|Zoom|YouTube|Facebook|WhatsApp|Instagram)\b/);if(pl)K.push({ic:'lieu',fr:'En ligne sur '+pl[1],en:'Online on '+pl[1]});
  const rv=fr.match(/retrouver\p{L}*\s+à\s+l'église\s+à\s+([^;.,]+)/iu),re=en.match(/\bmeet\s+(?:in|at)\s+(?:the\s+)?church\s+at\s+([^,;]+)/i),rh=rv?annHeure(rv[1],'fr'):re?annHeure(re[1],'en'):null;
  if(rh)K.push({ic:'info',fr:"Rendez-vous à l'église à "+annHr(rh,'fr'),en:'Meet at church at '+annHr(rh,'en')});
  const xf=fr.match(/Exceptionnellement,?\s*(?:(?:cela|elle|il)\s+)?(?:se tiendra\s+|aura lieu\s+)?(du\s[^.,]{5,70})/i),xe=en.match(/Exceptionally,?\s*(?:it\s+)?(?:will\s+(?:take place|be held|hold)\s+)?(?:from\s+)?([^.,]{5,60}?)(?=\s+due to|[.,])/i);
  if(xf||xe&&!fr)K.push({ic:'info',fr:xf?'Exceptionnellement '+xf[1]:'',en:xe?'Exceptionally '+xe[1]:''});
  // contacts
  const T={'frère':['Fr.','Bro.'],'fr.':['Fr.','Bro.'],'sœur':['Sr.','Sis.'],'soeur':['Sr.','Sis.'],'sr.':['Sr.','Sis.'],'pasteur':['Pst','Pastor'],'pst':['Pst','Pastor'],'bro.':['Fr.','Bro.'],'sis.':['Sr.','Sis.'],'brother':['Fr.','Bro.'],'sister':['Sr.','Sis.'],'pastor':['Pst','Pastor']};
  const cs=[...src.matchAll(/(?<!\p{L})([Ff]rère|Fr\.|[Ss]œur|[Ss]oeur|Sr\.|[Pp]asteur|Pst|Bro\.|Sis\.|[Bb]rother|[Ss]ister|[Pp]astor)\s+(\p{Lu}[\p{L}-]+)/gu)].map(m=>[T[m[1].toLowerCase()],m[2]]).filter(c=>c[0]);
  if(cs.length&&/contact|joindre|adress|s'inscrire|inscri|auprès|renseign|information/i.test(src))K.push({ic:'contact',fr:'Contact : '+cs.map(c=>c[0][0]+' '+c[1]).join(' · '),en:'Contact: '+cs.map(c=>c[0][1]+' '+c[1]).join(' · ')});
  const u=src.match(/\b(?:https?:\/\/)?(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:org|com|be|net|fr|cd|tv|io)(?:\/[^\s]*)?/i);
  if(u){const w=u[0].replace(/[.,;:!?)»”]+$/,'');K.push({ic:'web',fr:w,en:w});}
  return K;}
// « BONNE NOUVELLE » ou « ANNONCE IMPORTANTE » ne dit pas de quoi on parle : le vrai sujet est dans le texte
const VAGUE=/^(?:(?:bonnes? nouvelles?|good news|annonces? (?:importante|sp[ée]ciale?)s?|(?:important|special) announcements?)[\s!.:–-]*)+/i;
function annSujet(t,L){t=annNet(t);const X="([^.!?;:,(]{4,80})",m=L==='fr'?t.match(new RegExp("\\b(?:sera|seront)\\s+(?:(?:notre|nos|le|la|les|une?)\\s+|l')"+X,'i'))||t.match(new RegExp("\\b(?:invit|convi)\\p{L}*\\s+(?:à|au)\\s+(?:(?:notre|nos|la|le|les|une?)\\s+|l')?"+X,'iu'))
    :t.match(new RegExp("\\b(?:will|shall)\\s+be\\s+(?:our|the|an?)\\s+"+X,'i'))||t.match(new RegExp("\\binvited?\\s+(?:you\\s+)?to\\s+(?:our|the|an?)\\s+"+X,'i'));
  if(m)return m[1].trim();const D=annSuite(t,L);return D.length?D[0].nom:'';}
const COQ=[[/\bCELULLE/g,'CELLULE'],[/\bPRIERE/g,'PRIÈRE'],[/\bTEMOIGNAGE/g,'TÉMOIGNAGE'],[/\bCELEBRATION DE NOËL A /g,'CÉLÉBRATION DE NOËL À ']];
function annTitres(a){const ev=a.keys.filter(k=>k.ic==='ev').length>1;
  for(const [k,x,L,def] of [['tFr','fr','fr','Prochains rendez-vous'],['tEn','en','en','Upcoming dates']]){if(!a[k]&&!a[x])continue;
    let t=a[k].replace(/\s+/g,' ').replace(VAGUE,'').replace(/[\s!:.]+$/,'').trim();if(t.replace(/[^\p{L}]/gu,'').length<4)t=ev&&a[x]?def:annSujet(a[x],L)||a[k].replace(/[\s!:.]+$/,'');
    t=t.toUpperCase();if(L==='fr')COQ.forEach(([r,v])=>t=t.replace(r,v));a[k]=t;}
  return a;}
const isAnnDoc=(L,name)=>/(^|[^a-z])(an\d|annonces?|announcements?)([^a-z]|$)/i.test(name)||L.filter(l=>l.bullet&&annSplit(l.t).title).length>=3;
const REFRX=/\d+\s*[:.]\s*\d+/;
const isRefsOnly=t=>t.length<80&&REFRX.test(t)&&splitRefs(t).every(r=>resolveRef(r).ok);
const isPoint=t=>{const i=Math.max(t.lastIndexOf('–'),t.lastIndexOf(' - '));return i>10&&REFRX.test(t.slice(i))&&splitRefs(t.slice(i+1).replace(/^[-\s]+/,'')).some(r=>resolveRef(r).ok);};
// plan où les versets sont écrits en entier sous chaque point : « Jean 3:16 «Car Dieu a tant aimé…» »
const sansDeco=t=>t.replace(/[*_]+/g,'').replace(/\s+/g,' ').trim();
const citation=t=>{const m=sansDeco(t).replace(/^[–—-]\s*/,'').match(/^([^«“"]{4,70}?)\s*[«“"]/);return m&&REFRX.test(m[1])&&resolveRef(m[1]).ok?m[1].trim():'';};
// point et versets recopiés sur la même ligne : « Le point. – Jean 3:16 «Car Dieu…» » -> le point d'un côté, chaque verset de l'autre
function decoupeCit(raw){
  const t=sansDeco(raw),C=[...t.matchAll(/(?:[123]\s?)?\p{Lu}[\p{L}.]{1,16}(?:\s+(?:des|de|of)\s+\p{L}+)?\s*\d{1,3}\s*[:.]\s*\d[\d\s:.,–-]*(?=[«“"])/gu)].filter(m=>citation(t.slice(m.index)));
  if(!C.length)return [raw];
  const av=t.slice(0,C[0].index).replace(/[\s–—(:-]+$/,'').trim();if(av.replace(/[^\p{L}]/gu,'').length<8)return [raw];
  return [av,...C.map((m,i)=>t.slice(m.index,C[i+1]?C[i+1].index:undefined).trim())];}
// références écrites dans la phrase ou entre parenthèses : « … (Jean 3:16 ; Luc 2:4) »
const INREF=/(?:[123]\s?)?\p{Lu}[\p{L}.]{1,16}\s*\d{1,3}\s*[:.]\s*\d{1,3}(?:\s*[-–]\s*\d{1,3})?(?:\s*(?:,|et|and)\s*\d{1,3}(?:\s*[-–]\s*\d{1,3})?(?!\s*[:.]\s*\d))*/gu;
const okRef=r=>{const x=resolveRef(r);return x.ok&&!x.flag;};
function lignePoint(raw){ // texte du point + ses références
  let t=sansDeco(raw).replace(/^(?:[•●▪◦➢✓-]|\d{1,2}[.)])\s+/,'').replace(/^\(?\s*dim(anche|\.)?\s+\d{1,2}\s+\S+\s+\d{4}\s*\)?\s*:\s*/i,'');
  if(isPoint(t)){const i=Math.max(t.lastIndexOf('–'),t.lastIndexOf(' - '));return {t:t.slice(0,i).trim(),refs:splitRefs(t.slice(i+1).replace(/^[-\s]+/,''))};}
  const refs=(t.match(INREF)||[]).map(x=>x.trim()).filter(okRef);
  if(refs.length){const p=t.match(/\s*[(\[]([^()\[\]]*)[)\]]\s*[.;]?\s*$/);if(p&&(p[1].match(INREF)||[]).some(okRef))t=t.slice(0,p.index).trim();
    else{const x=t.search(INREF),q=refs.reduce((a,b)=>a.replace(b,''),t.slice(x));if(x>2&&!/\p{L}{3}/u.test(q))t=t.slice(0,x).replace(/[\s:;,(–-]+$/,'').replace(/[\s.,;(]*\b(voir|cf\.?|lire|lisons|see|read)$/i,'').trim();}}
  return {t,refs};}
const enTitre=t=>/[A-ZÀ-Ý]{3}/.test(t)&&t===t.toUpperCase();
// rôle de chaque ligne : point, titre, ref (versets du point d'avant), suite (colle à la ligne d'avant), non
function rolesEns(L){
  const li=L.filter(l=>(l.t||'').trim()).flatMap(l=>decoupeCit(l.t).map(t=>({t,b:l.bullet}))),colle=li.length>L.filter(l=>(l.t||'').trim()).length+2,puces=colle&&li.filter(l=>l.b).length>=3; // colle : versets recopiés derrière les points
  const ls=li.map(l=>l.t),row=(raw,role)=>({raw,role}),nCit=ls.filter(citation).length,nPt=ls.filter(isPoint).length,out=[];
  if(nCit<3&&nPt>=3){ // forme habituelle : chaque point finit par ses références
    ls.forEach((t,i)=>{let j=i+1;if(ls[j]&&isRefsOnly(ls[j]))j++;
      out.push(row(t,isPoint(t)?'point':isRefsOnly(t)||citation(t)?(out.length&&out[out.length-1].role!=='non'?'ref':'non'):ls[j]&&isPoint(ls[j])?'titre':'non'));});
    return out;}
  let fin=false,ouv=false;
  const dite=i=>puces&&!li[i].b&&!(ls[i+1]&&citation(ls[i+1])); // ni puce ni verset : un titre si c'est court, sinon une phrase que le pasteur dit
  const parle=(i,t)=>colle&&!(ls[i+1]&&citation(ls[i+1]))&&!refsOf(t).length&&/(?<!\p{L})(?:vous|votre|vos|amen)(?!\p{L})/iu.test(t); // aucun verset et il s'adresse à l'assemblée : « attendez-vous à… »
  const entete=t=>/^(?:guide|plan|outlines?)\b.{0,12}(?:enseignement|teaching|pr[ée]dication)/i.test(t)||/^(?:\p{L}+\s+)?\d{1,2}(?:er)?\s+\p{L}+\s+\d{4}$/u.test(t);
  ls.forEach((raw,i)=>{const t=sansDeco(raw),c=citation(raw);
    if(ouv&&!c&&!enTitre(t)&&!isPoint(t)){out.push(row(raw,'suite'));ouv=!/»/.test(t);return;}ouv=!!c&&/«/.test(t)&&!/»/.test(t);if(/^notes?\s*:/i.test(t))fin=true;
    out.push(row(raw,fin||!/\p{L}{2}/u.test(t)||/living faith church|plan d.enseignement|^j[ée]sus est seigneur\W*$/i.test(t)||(colle&&(entete(t)||/^jesus is lord\W*$/i.test(t)))?'non':
      citation(raw)||isRefsOnly(t)?(out.some(x=>x.role==='point'||x.role==='titre')?'ref':'non'):isPoint(t)?'point':enTitre(t)||(t.length<90&&/:$/.test(t))||(dite(i)&&t.length<150&&!/\bamen\W*$/i.test(t))?'titre':dite(i)||parle(i,t)?'non':'point'));});
  return out;}
const refsOf=raw=>{const c=citation(raw);if(c)return [c];const t=sansDeco(raw);if(isRefsOnly(t))return splitRefs(t);return (t.match(INREF)||[]).map(x=>x.trim()).filter(okRef);};
function lireEns(rows){
  const out=[],lab=x=>{const v=resolveRef(x);return v.ok?verseGroup(v.vs).label:x;};let der=null,cit=false;
  const add=R=>R.forEach(x=>{if(!der.refs.some(y=>lab(y)===lab(x)))der.refs.push(x);});
  rows.forEach(w=>{if(w.role==='non')return;
    if(w.role==='ref'){cit=true;if(der)add(refsOf(w.raw));return;}if(w.role!=='suite')cit=false;
    const p=lignePoint(w.raw);
    if(w.role==='suite'&&der){if(!cit){der.t=(der.t+' '+p.t).trim();add(p.refs);}return;}
    out.push(der={t:p.t,titre:w.role==='titre',refs:[]});add(p.refs);});
  return out;}
function buildEns(rows){
  const nk=x=>SR.norm(x).replace(/\W+/g,''),oldPt={},oldSec={};
  C.enseignement.forEach(l=>{if(l.sec)oldSec[nk(l.sec)]=l.secEn;else oldPt[nk(l.pt.slice(0,l.pt.lastIndexOf('–')))]=l.en;});
  return lireEns(rows).map(x=>x.titre?{sec:x.t.replace(/\s*:\s*$/,' :'),secEn:oldSec[nk(x.t)]||x.t,refs:x.refs.join(' / ')||undefined}:{pt:x.t+' – '+x.refs.join(' / '),en:oldPt[nk(x.t)]||''});}
const ensLang=E=>annLang(E.map(x=>x.pt||x.sec||'').join(' '));
// même enseignement en deux langues : mêmes versets, dans le même ordre. Rend [point français -> point anglais] ou null
function paires(fr,en){
  const K=l=>splitRefs(l.pt.slice(l.pt.lastIndexOf('–')+1)).map(r=>resolveRef(r)).filter(r=>r.ok).map(r=>verseGroup(r.vs).label.replace(/:.*/,''));
  const F=fr.filter(l=>l.pt).map(K),E=en.filter(l=>l.pt).map(K),sim=(i,j)=>F[i].some(x=>E[j].includes(x));
  if(!F.length||!E.length)return null;
  if(F.length===E.length&&F.filter((x,i)=>sim(i,i)).length>=Math.max(2,F.length/2))return F.map((x,i)=>i);
  const T=Array.from({length:F.length+1},()=>Array(E.length+1).fill(0));
  for(let i=F.length-1;i>=0;i--)for(let j=E.length-1;j>=0;j--)T[i][j]=Math.max(T[i+1][j],T[i][j+1],sim(i,j)?1+T[i+1][j+1]:0);
  if(T[0][0]<Math.max(3,Math.min(F.length,E.length)/2))return null;
  const M=Array(F.length).fill(-1);let i=0,j=0;while(i<F.length&&j<E.length){if(sim(i,j)&&T[i][j]===1+T[i+1][j+1]){M[i++]=j++;}else if(T[i+1][j]>=T[i][j+1])i++;else j++;}
  return M;}
function metAnglais(fr,en,M,serie){
  const bloc=A=>{const o=[];let w=[];A.forEach(l=>{if(l.pt){o.push({l,ti:w});w=[];}else w.push(l);});return o;},F=bloc(fr),E=bloc(en);let n=0;
  F.forEach((f,i)=>{const e=E[M[i]];if(!e)return;f.l.en=e.l.pt.slice(0,e.l.pt.lastIndexOf('–')).trim();n++;
    for(let k=1;k<=Math.min(f.ti.length,e.ti.length);k++)f.ti[f.ti.length-k].secEn=e.ti[e.ti.length-k].sec;});
  const s=serie&&fr.find(l=>l.sec&&/^s[ée]rie d.enseignement/i.test(l.sec));if(s)s.secEn=serie;
  return n;}
const serieEn=rows=>(rows.map(w=>sansDeco(w.raw)).find(t=>/^teaching series\s*:/i.test(t))||'');
// prières sans tableau : une ligne = une prière, la suite et le verset s'y collent
function rolesPri(L){
  const ls=L.filter(l=>l.row==null).map(l=>l.t||'').filter(t=>t.trim()),num=ls.some(t=>PRH.test(sansDeco(t))),NU=/^\d{1,2}\s*[.)]\s+\S/,nu=!num&&ls.filter(t=>NU.test(sansDeco(t))).length>2;let on=false;
  return ls.map(raw=>{const t=sansDeco(raw);let role;
    if(num){if(PRH.test(t)){role='point';on=true;}else role=on&&!enTitre(t)?'suite':'non';}
    else if(citation(raw)||isRefsOnly(t))role=on?'suite':'non';
    else if(nu)role=NU.test(t)?(on=true,'point'):'non';
    else{role=t.length>25&&!enTitre(t)?'point':'non';if(role==='point')on=true;}
    return {raw,role};});}
function buildPri(rows){
  const g=[];rows.forEach(w=>{const t=sansDeco(w.raw);if(w.role==='point')g.push((t.match(PRH)||[,,,t])[3].replace(/^(?:[•●▪◦-]|\d{1,2}[.)])\s+/,''));else if(w.role==='suite'&&g.length)g[g.length-1]+=' '+t;});
  const by={fr:[],en:[]};g.forEach(t=>{const lg=annLang(t);by[lg].push(splitPrayer(t,lg));});
  return Array.from({length:Math.max(by.fr.length,by.en.length)},(_,i)=>{const f=by.fr[i],e=by.en[i],p=newPr();
    if(f)Object.assign(p,{fr:f.t,vFr:f.v,refFr:f.refFr,refEn:f.refEn});if(e){p.en=e.t;p.vEn=e.v;if(!p.refFr){p.refFr=e.refFr;p.refEn=e.refEn;}}return p;});}
function setPrieres(list){
  list.forEach((pr,i)=>{const its=C.programme.filter(p=>p.type==='prayer');if(its[i]){C.prieres[its[i].p]=pr;return;}
    C.prieres.push(pr);const it={t:'00:00',fin:'00:04',fr:'Prière '+(i+1),en:'Prayer '+(i+1),type:'prayer',p:C.prieres.length-1};
    editProg(P=>{let k=-1;P.forEach((p,j)=>{if(p.type==='prayer'||(k<0&&p.type==='hymn'))k=j;});P.splice(k<0?Math.min(1,P.length):k+1,0,it);});});}

const SONG_HEAD=/^\s*(?:song|chant|cantique|louange|adoration|worship)\s*\d*\s*[-–—:.)]\s*(.+?)\s*$/i;
// rubriques du message de la chorale -> moment du programme
const SECTS=[['worship',/^(worship|adoration)$/,'Worship'],['praise',/^(praise|louanges?)$/,'Praise'],['offrande',/^(offrandes?|offerings?)$/,'Offrande'],['chorale',/^(chorale|choir|choir ministration)$/,'Chorale'],['onction',/^(onction|anointing|victory praise|louange de victoire)$/,'Onction'],['cloture',/^(cloture|closing|fin du culte)$/,'Clôture']];
const sectOf=l=>{const k=SR.norm(l).replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim();return (SECTS.find(x=>x[1].test(k))||[])[0]||'';};
const sectName=k=>(SECTS.find(x=>x[0]===k)||[,,''])[2];
const SECTP={offrande:/offrande|offering/i,chorale:/chorale|choir/i,onction:/onction|anoint|victoire|victory/i,cloture:/cl[ôo]ture|closing/i};
// fautes de frappe sûres dans les chants français
const SFIX=[[/\b([Ll]e|[Dd]u|[Aa]u|mon|[Tt]on) seigneur\b/g,'$1 Seigneur'],[/\b(mon|notre|le) sauveur\b/g,'$1 Sauveur'],[/\bEternel/g,'Éternel'],[/\ballelu[iï]a\b/g,'alléluia'],[/\bAllelu[iï]a\b/g,'Alléluia'],[/\b([Tt]u) m'a (?=\p{L})/gu,"$1 m'as "],[/\btoutes tes bienfaits\b/g,'tous tes bienfaits'],[/\b([Jj]e) régnerais\b/g,'$1 régnerai'],[/\bpieds semblable\b/g,'pieds semblables'],[/\bNous son pouvoir\b/g,'Nous avons son pouvoir'],[/\bEmmanuel est roi\b/g,'Emmanuel est Roi'],[/^A (?=chaque|toi|Dieu|jamais|ton|ta|tes|la|cause)/,'À ']];
const songFix=(l,log)=>{const n=SFIX.reduce((t,[a,b])=>t.replace(a,b),l);if(n!==l&&log)log.push([l,n]);return n;};
function waClean(l){
  return l.replace(/^\s*\[\d{1,2}:\d{2}(?::\d{2})?,?\s+\d{1,2}\/\d{1,2}\/\d{2,4}\]\s*[^:]{1,40}:\s*/,'').replace(/^\s*[^:\n]{1,30}:\s*(?=(?:song|chant|cantique)\b)/i,'').replace(/^\s*\[\d{1,2}\/\d{1,2}\/\d{2,4},?\s+\d{1,2}:\d{2}(?::\d{2})?\]\s*[^:]{1,40}:\s*/,'')
    .replace(/^\s*\d{1,2}\/\d{1,2}\/\d{2,4},?\s+\d{1,2}:\d{2}\s+-\s+[^:]{1,40}:\s*/,'')
    .replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200B-\u200D\u2060]/gu,'')
    .replace(/(^|\s)[*_~]+(?=\S)/g,'$1').replace(/(\S)[*~]+(?=\s|$)/g,'$1').replace(/(\S)_+(?=\s|$)/g,'$1')
    .replace(/\u00a0/g,' ').replace(/[’‘]/g,"'").replace(/\s+([,.])/g,'$1').replace(/,(?=[^\s\d])/g,', ').replace(/\s{2,}/g,' ').trim();
}
// indications pour les chanteurs, jamais projetées : « [Refrain] », « Couplet 2 (x2) », « FRANÇAIS : », « bis »
const ETQ=/^[\[(]?\s*(?:refrain|r[ée]f|chorus|couplet|verset?|strophe|stanza|pont|bridge|intro(?:duction)?|outro|pr[ée]-?(?:chorus|refrain)|(?:version\s+)?(?:fran[çc]aise?|anglaise?)|(?:french|english)(?:\s+version)?)\s*\d*\s*[\])]?\s*[:.]?\s*(?:[\[(]?\s*(?:[x×]\s*\d+|\d+\s*[x×]|bis|ter)\s*[\])]?)?\s*[:.]?$/i;
const RPT=/^[\[(]?\s*(?:[x×]\s*\d+|\d+\s*(?:[x×]|fois|times)|bis|ter)\s*[\])]?$/i;
const sansRpt=l=>l.replace(/\s*[\[(]\s*(?:[x×]\s*\d+|\d+\s*(?:[x×]|fois|times)|bis|ter)\s*[\])]\s*$/i,'').replace(/\s+[x×]\s?\d$/i,'');
function parseWhatsApp(raw,defTitle){
  const songs=[];let cur=null,st=[],sect='';
  const end=()=>{if(st.length){cur.st.push(st);st=[];}};
  const start=t=>{if(cur)end();cur={titre:songFix(t),st:[],sect,corr:[]};songs.push(cur);};
  const RL=raw.replace(/\r\n?/g,'\n').replace(/[⬇👇➡⤵]\uFE0F?/gu,'\n').split('\n').map(waClean);
  RL.forEach((l,ri)=>{
    const sk=sectOf(l);if(sk){const nx=RL.slice(ri+1).find(Boolean);if(nx&&SONG_HEAD.test(nx)){if(cur)end();cur=null;st=[];sect=sk;return;}}
    const h=l.match(SONG_HEAD);
    if(h){start(h[1]);return;}
    if(ETQ.test(l)){if(cur)end();return;}if(RPT.test(l))return;
    const e=l.match(/^[\[(]?(?:refrain|r[ée]f|chorus|couplet|verse|strophe|pont|bridge)\s*\d*\s*[\])]?\s*:\s*(\S.*)$/i);if(e){if(cur)end();l=e[1];}l=sansRpt(l);
    if(!cur)start(''); if(!l)end(); else st.push(songFix(l,cur.corr));});
  if(cur)end();
  if(songs.length>1&&songs[0].titre===''&&songs.slice(1).every(x=>x.titre))songs.shift();
  return songs.filter(x=>x.st.length).map((x,i)=>({titre:x.titre||(defTitle&&i===0?defTitle:x.st[0][0]),texte:x.st.map(b=>b.join('\n')).join('\n\n'),sect:x.sect,corr:x.corr}));
}
const louange=()=>{let it=C.programme.find(p=>p.type==='songs'&&!/offrande|offering/i.test(p.fr+' '+p.en));
  if(!it)editProg(P=>{it={t:'00:00',fin:'00:12',fr:'Louange & Adoration',en:'Praise & Worship',type:'songs',songs:[]};P.splice(Math.min(1,P.length),0,it);});return it;};
// chaque chant va dans le moment de sa rubrique
function placeSongs(ids){ids.forEach(id=>{const rx=SECTP[C.chants[id].sect],x=rx&&C.programme.find(p=>['logo','title','songs'].includes(p.type)&&rx.test(p.fr+' '+p.en)),it=x||louange();
  it.type='songs';(it.songs=it.songs||[]).push(id);});}
function setSongs(songs){
  const pris=new Set(),ids=songs.map((x,i)=>{x.titre=MAJU(x.titre);x.texte=MAJU(x.texte);
    if(x.use&&x.m){let suf='';while(pris.has('b_'+x.m.c.id+suf))suf+='_';const id='b_'+x.m.c.id+suf;pris.add(id);C.chants[id]={titre:x.m.c.t,langue:'',texte:x.m.c.x,sect:x.sect||'',corr:[],bib:x.m.c.id};return id;}
    const id='c'+Date.now()+'_'+i;C.chants[id]={titre:x.titre,langue:'',texte:x.texte,sect:x.sect||'',corr:x.corr||[]};
    if(!x.m&&x.texte.split('\n').length>3){const b='n'+Date.now().toString(36)+i;bibSet(b,{t:x.titre,x:x.texte,r:0});C.chants[id].bib=b;}
    return id;});
  // un nouvel envoi remplace la même rubrique, pas les autres
  const se=new Set(songs.map(x=>x.sect||'')),ti=new Set(songs.map(x=>SR.norm(x.titre)));
  C.programme.forEach(p=>{if(p.songs)p.songs=p.songs.filter(id=>{const c=C.chants[id];return c&&!se.has(c.sect||'')&&!ti.has(SR.norm(c.titre));});});
  placeSongs(ids);
}
let CHOIX={};
function openPaste(txt){CHOIX={};
  let d=$('#pasteDlg');
  if(!d){d=document.createElement('div');d.id='pasteDlg';d.className='dlg';d.innerHTML='<div class="dlg-b"><div class="dlg-h"><b>Coller un texte</b><span>Chants de la chorale, enseignement, annonces, prières : colle le message tel quel, les heures, noms et émojis sont retirés. Pour les chants : Un titre par chant (« Song 1 - Titre », « Chant 2 : Titre »…), une ligne vide entre les strophes.</span></div><div class="dlg-c"><textarea id="pasteTa" spellcheck="false" placeholder="[06/12/2026 09:14] Chorale WCIB: *Song 1 - You are able*&#10;Creator of the universe&#10;What can\'t you do&#10;&#10;*Song 2 - …*"></textarea><div id="pastePv" class="pv"></div></div><div class="dlg-f"><button class="btn" id="pasteX">Annuler</button><button class="btn" id="pasteAu">Ce n’est pas un chant</button><button class="btn gold" id="pasteOk">Mettre dans le déroulé</button></div></div>';
    document.body.appendChild(d);
    const lg=()=>txtLines($('#pasteTa').value),autre=()=>{const L=lg(),[k]=detect(L,'');return $('#pasteTa').value.trim()&&k&&k!=='chant'?k:'';};
    const pv=()=>{const au=autre();$('#pasteAu').disabled=!$('#pasteTa').value.trim();if(au)$('#pasteOk').disabled=false;$('#pasteOk').textContent=au?'Vérifier':'Ajouter les chants';if(au){$('#pastePv').innerHTML='<div class="pvh">Ça ressemble à '+QUOI[au]+'</div><div class="pvs"><span>Clique sur « Vérifier » : tu verras ligne par ligne ce que l’appli a compris avant de l’ajouter.</span></div>';return;}const ss=bibLie(parseWhatsApp($('#pasteTa').value),CHOIX);$('#pastePv').innerHTML=ss.length?'<div class="pvh">'+ss.length+' chant'+(ss.length>1?'s':'')+' trouvé'+(ss.length>1?'s':'')+'</div>'+ss.map((x,i)=>(x.sect&&(!i||ss[i-1].sect!==x.sect)?'<div class="pvsec">'+sectName(x.sect)+'</div>':'')+'<div class="pvs"><b>'+esc(x.titre)+'</b><span>'+x.texte.split('\n\n').length+' strophe'+(x.texte.split('\n\n').length>1?'s':'')+' · '+esc(x.texte.split('\n')[0])+'…</span>'+x.corr.map(c=>'<span class="pvc">'+esc(c[0])+' → '+esc(c[1])+'</span>').join('')+bibLigne(x,i)+'</div>').join(''):'<div class="pvh" style="color:var(--mut)">Aperçu des chants trouvés ici.</div>';$('#pasteOk').disabled=!ss.length;$('#pastePv').querySelectorAll('[data-bu]').forEach(e=>e.onchange=()=>{CHOIX[e.dataset.bu]=e.checked;});};
    $('#pasteTa').oninput=pv; $('#pasteX').onclick=()=>d.classList.remove('on');
    d.onclick=e=>{if(e.target===d)d.classList.remove('on');};
    const verif=()=>{const L=lg();if(!L.some(l=>l.t))return;d.classList.remove('on');importFiles([{name:'Texte collé',date:null,L}]);};$('#pasteAu').onclick=verif;
    $('#pasteOk').onclick=async()=>{if(autre())return verif();const ss=bibLie(parseWhatsApp($('#pasteTa').value),CHOIX);if(!ss.length)return;if(await freshCulte('Les chants')===false)return;setSongs(ss);S.docs.wa=true;d.classList.remove('on');refreshAll();toast(ss.length+' chant'+(ss.length>1?'s':'')+' : '+[...new Set(ss.map(x=>x.sect))].map(k=>(sectName(k)||'Louange')+' '+ss.filter(x=>x.sect===k).length).join(', ')+'.');};
    d._pv=pv;}
  $('#pasteTa').value=txt||'';d._pv();d.classList.add('on');setTimeout(()=>$('#pasteTa').focus(),30);
}
/* ---------- lire n'importe quel document ---------- */
async function pptxLines(f){const b=await f.arrayBuffer(),L=[],A='http://schemas.openxmlformats.org/drawingml/2006/main';let rate=0;
  for(let i=1;i<400&&rate<5;i++){const x=await unzipEntry(b,'ppt/slides/slide'+i+'.xml');if(!x){rate++;continue;}
    [...new DOMParser().parseFromString(x,'application/xml').getElementsByTagNameNS(A,'p')].forEach(p=>{const t=[...p.getElementsByTagNameNS(A,'t')].map(e=>e.textContent).join('').replace(/\s+/g,' ').trim();if(t)L.push({t});});L.push({t:''});}
  return L;}
async function pdfLines(f){
  const pj=await import('./lib/pdf.js');globalThis.pdfjsWorker=await import('./lib/pdf.worker.js');
  const doc=await pj.getDocument({data:new Uint8Array(await f.arrayBuffer()),isEvalSupported:false,disableFontFace:true,verbosity:0}).promise,L=[];
  for(let n=1;n<=Math.min(doc.numPages,80);n++){const tc=await (await doc.getPage(n)).getTextContent(),G=[];let g=null;
    tc.items.forEach(it=>{if(!it.str)return;const x=it.transform[4],y=it.transform[5],h=Math.hypot(it.transform[2],it.transform[3])||it.height||10;
      if(!g||Math.abs(y-g.y)>h*.5){if(!it.str.trim())return;g={y,h,t:'',x1:x};G.push(g);}
      if(g.t&&x-g.x1>h*.15&&!/\s$/.test(g.t)&&!/^\s/.test(it.str))g.t+=' ';g.t+=it.str;g.x1=Math.max(g.x1,x+it.width);});
    const R=Math.max(0,...G.map(g=>g.x1));let p=null;
    // les paragraphes sont-ils séparés par un blanc ? alors une ligne pleine continue toujours
    const ec=G.slice(1).map((g,i)=>[G[i].y-g.y,G[i].x1>R*.82]).filter(x=>x[0]>0),pl_=ec.filter(x=>x[1]).map(x=>x[0]).sort((a,b)=>a-b),inter=pl_[Math.floor(pl_.length/4)]||0,blancs=inter&&ec.filter(x=>x[0]>inter*1.25).length>2;
    G.forEach(g=>{const t=g.t.replace(/\s+/g,' ').trim(),pu=/^[•●▪◦➢✓]\s*/.test(t);if(!t||/^\d{1,3}$/.test(t))return;
      const colle=blancs&&p&&p.y-g.y<=inter*1.12,plein=p&&(!blancs||colle)&&p.x1>R*(colle?.65:.82)&&p.y-g.y>0&&p.y-g.y<g.h*1.9&&Math.abs(p.h-g.h)<1.5&&!pu&&!/^\d{1,2}[.)]\s/.test(t)&&(colle||!(/[.!?:»]$/.test(p.o.t)&&/^[\p{Lu}\d«“"]/u.test(t)));
      if(plein)p.o.t+=(/\p{L}-$/u.test(p.o.t)?'':' ')+t;else{if(p&&p.y-g.y>g.h*2.2)L.push({t:''});p={o:{t:pu?t.replace(/^[•●▪◦➢✓]\s*/,''):t,bullet:pu}};L.push(p.o);}
      Object.assign(p,{y:g.y,h:g.h,x1:g.x1});});L.push({t:''});}
  return L;}
const WADATE=/^\s*\[?\d{1,2}[\/:.]\d{1,2}[\/:.]?\d{0,4},?\s+\d{1,2}[:\/]\d{1,2}/;
const txtLines=x=>{const L=x.replace(/^\uFEFF/,'').split(/\r?\n/),wa=L.filter(t=>WADATE.test(t)).length>0;return L.map(t=>({t:wa?waClean(t):t.trim()}));};
const docName=n=>n.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').trim();
// que contient ce document ? [type, sûr]
function detect(L,name){
  const table=L.some(l=>l.row!=null),nPts=L.filter(l=>isPoint(l.t)).length,nCit=table?0:L.filter(l=>citation(l.t||'')).length,np=parseProg(L).items.length,tx=L.map(l=>l.t).join('\n');
  if(nCit>=3)return ['ens',true];
  if(np>=3&&(table||nPts<3))return ['prog',true];
  if(nPts>=3)return ['ens',true];
  if(isAnnDoc(L,name)&&parseAnnonces(L).items.length)return ['ann',true];
  if(L.some(l=>SONG_HEAD.test(waClean(l.t||'')))&&!/hymn/i.test(name))return ['chant',true];
  if(!table&&(L.filter(l=>l.t).slice(0,3).some(l=>ANN_HEAD.test(sansDeco(l.t)))||(L.filter(l=>annSplit(l.t||'').title).length>=3&&!/pri[èe]re|prayer|hymn/i.test(name)&&(tx.match(INREF)||[]).filter(okRef).length<2)))return ['ann',false];
  if(/hymn|cantique/i.test(name+' '+L.slice(0,4).map(l=>l.t).join(' ')))return ['hymne',true];
  if(L.filter(l=>PRH.test(sansDeco(l.t||''))).length>=2||/pri[èe]re|prayer|intercession/i.test(name))return ['pri',false];
  if(/enseignement|pr[ée]dication|message|teaching|sermon|plan/i.test(name))return ['ens',false];
  if(/chant|song|louange|worship|praise|offrande|chorale|paroles|lyrics/i.test(name)||L.filter(l=>SONG_HEAD.test(waClean(l.t||''))).length||parseWhatsApp(tx).some(x=>x.sect))return ['chant',true];
  if((tx.match(INREF)||[]).filter(okRef).length>=3)return ['ens',false];
  return ['',false];}
const KINDS=[['ens','Enseignement'],['prog','Déroulé'],['pri','Prières'],['ann','Annonces'],['hymne','Hymne'],['chant','Chants']];
const QUOI={ens:'un enseignement',prog:'un déroulé',pri:'des prières',ann:'des annonces',hymne:'un hymne',chant:'des chants'};
// lignes du document qui ne se retrouvent nulle part dans ce que l'appli a compris
function reste(L,o){const w=t=>SR.norm(String(t).replace(TRX,' ')).replace(/[^a-z0-9]+/g,' ').split(' ').filter(x=>x.length>3),S1=new Set(w(JSON.stringify(o).replace(/\\n/g,' ')));
  const bruit=t=>/^\W*\d+\s*min/i.test(t)||(timeRange(t)&&t.replace(TRX,'').replace(/[^\p{L}]/gu,'').length<5)||/^[*\s]*(verse|couplet|refrain|chorus|chant|song)s?\b.{0,6}$/i.test(t)||/winners.{0,3} chapel|chapelle des vainqueurs|living faith|^j[ée]sus (est seigneur|is lord)/i.test(t)||(findDate(t)&&t.length<45);
  return [...new Set(L.filter(l=>l.row==null||w(l.t||'').length>2).map(l=>l.t||''))].filter(t=>{if(bruit(t))return false;const a=w(t);return a.length&&a.filter(x=>S1.has(x)).length<a.length*.6;});}
const pl=(n,s)=>n+' '+s.split(' ').map(x=>n>1?x+'s':x).join(' ');
// l'opérateur voit ce que l'appli a compris avant que ça entre dans le culte ; rend {k,…} ou null
function verifier(doc,i,n){return new Promise(res=>{
  const [g,sur]=detect(doc.L,doc.name),rows={},d=document.createElement('div');let k=g;d.className='dlg on';d.id='';
  d.innerHTML='<div class="dlg-b vf"><div class="dlg-h"><b>Vérifier avant d’ajouter'+(n>1?' · document '+(i+1)+' sur '+n:'')+'</b><span>« '+esc(doc.name)+' »'+(g?' : ça ressemble à '+QUOI[g]+(g==='ens'?ensLang(buildEns(rolesEns(doc.L)))==='en'?' en anglais':' en français':'')+'. Si ce n’est pas ça, change ici.':' : je n’ai pas reconnu ce document. Dis-moi ce que c’est.')+'</span></div>'+
    '<div class="vfk">'+KINDS.map(x=>'<button data-k="'+x[0]+'">'+x[1]+'</button>').join('')+'</div><div class="vfs"></div><div class="vfl" tabindex="-1"></div>'+
    '<div class="dlg-f"><span class="vfn"></span><button class="btn" data-x>Ne pas ajouter</button><button class="btn gold" data-ok>Ajouter au culte</button></div></div>';
  document.body.appendChild(d);const q=s=>d.querySelector(s),end=v=>{d.remove();res(v);},VCH={};let data=null;
  const ligne=(a,b,cls)=>'<div class="vfr '+(cls||'')+'"><span class="a">'+a+'</span><span class="b">'+b+'</span></div>';
  const perdu=o=>{const r=reste(doc.L,o);return r.length?'<div class="vfh warn">Pas repris : '+pl(r.length,'ligne')+' du document</div>'+r.map(t=>ligne('',esc(t),'non')).join(''):'';};
  const ROLES={ens:[['point','Point'],['titre','Titre'],['ref','Versets'],['suite','Suite de la ligne'],['non','Ignorer']],pri:[['point','Prière'],['suite','Suite de la ligne'],['non','Ignorer']]};
  function lignes(){const W=rows[k]=rows[k]||(k==='ens'?rolesEns(doc.L):rolesPri(doc.L));
    const chips=R=>R.map(x=>{const v=resolveRef(x);return '<i class="'+(v.ok?(v.flag?'fl':''):'ko')+'">'+esc(v.ok?verseGroup(v.vs).label+(v.flag?' ?':''):x+' ?')+'</i>';}).join('');
    return W.map((w,j)=>{const p=k==='ens'?(w.role==='ref'?{t:sansDeco(w.raw),refs:refsOf(w.raw)}:lignePoint(w.raw)):{t:sansDeco(w.raw),refs:[]};
      return ligne('<select data-j="'+j+'">'+ROLES[k].map(x=>'<option value="'+x[0]+'"'+(x[0]===w.role?' selected':'')+'>'+x[1]+'</option>').join('')+'</select>','<em>'+esc(w.role==='non'?sansDeco(w.raw):p.t)+'</em> '+(w.role==='non'?'':chips(p.refs)),w.role);}).join('');}
  function voir(garde){const l=q('.vfl'),y=l.scrollTop;let s='',h='',ok=false;data=null;
    d.querySelectorAll('.vfk button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
    if(!k){s='Choisis le type au-dessus. Voici le texte du document :';h=doc.L.filter(x=>x.t).map(x=>ligne('',esc(x.t))).join('');}
    if(k==='ens'){h=lignes();const E=lireEns(rows.ens),np=E.filter(x=>!x.titre).length,nr=E.reduce((a,x)=>a+x.refs.length,0),ni=rows.ens.filter(w=>w.role==='non').length;ok=np>0;data={rows:rows.ens};
      s=pl(np,'point')+' · '+pl(E.length-np,'titre')+' · '+pl(nr,'passage')+(ni?' · <b>'+pl(ni,'ligne ignorée')+'</b>':'')+'. Une ligne mal classée ? Change son type à gauche.';}
    if(k==='pri'){h=lignes();const P=buildPri(rows.pri);ok=P.length>0;data={P};s=pl(P.length,'prière')+(P.length?', '+(P.every(p=>p.fr&&p.en)?'en français et en anglais':P.every(p=>p.fr)?'en français seulement':P.every(p=>p.en)?'en anglais seulement':'langues à compléter dans Préparer'):'')+'. Une ligne mal classée ? Change son type à gauche.';}
    if(k==='prog'){const p=parseProg(doc.L);ok=p.items.length>0;data={prog:p};s=ok?pl(p.items.length,'moment')+(p.prieres.length?' · '+pl(p.prieres.length,'prière'):'')+'. Tout reste modifiable ensuite dans Préparer.':'Aucun horaire trouvé. Un déroulé a besoin d’heures, par exemple « 10:00 - 10:15 Louange ».';
      h=p.items.map(x=>ligne(x.t+' – '+x.fin,'<em>'+esc(x.fr)+'</em><u>'+esc(x.en||'')+'</u>'+(x.type==='prayer'&&p.prieres[x.p]?'<u>'+esc((p.prieres[x.p].fr||p.prieres[x.p].en).slice(0,140))+'</u>':''))).join('')+(ok?perdu(p):'');}
    if(k==='ann'){const A=parseAnnonces(doc.L);ok=A.items.length>0;data={A};s=pl(A.items.length,'annonce')+'. Les textes se corrigent ensuite dans Préparer.';
      h=A.items.map((a,j)=>ligne(j+1,'<em>'+esc(a.tFr||firstSent(a.fr)||a.tEn||firstSent(a.en))+'</em>'+(a.fr||a.tFr?'':'<u>français manquant</u>')+(a.en||a.tEn?'<u>'+esc(a.tEn||firstSent(a.en))+'</u>':'<u>anglais manquant</u>'))).join('')+perdu(A);}
    if(k==='hymne'){const H=parseHymn(doc.L);ok=!!(H.txFr||H.txEn);data={h:H};s=ok?(H.txFr&&H.txEn?'Paroles en français et en anglais.':H.txFr?'Paroles en français seulement.':'Paroles en anglais seulement.'):'Aucune parole trouvée.';
      h=[['FR',H.titreFr,H.txFr],['EN',H.titreEn,H.txEn]].filter(x=>x[2]).map(x=>ligne(x[0],'<em>'+esc(x[1])+'</em><pre>'+esc(x[2])+'</pre>')).join('')+perdu(H);}
    if(k==='chant'){const ss=bibLie(parseWhatsApp(doc.L.map(x=>x.t).join('\n'),docName(doc.name)),VCH);ok=ss.length>0;data={songs:ss};s=pl(ss.length,'chant')+'. Un titre par chant (« Chant 1 : Titre »), une ligne vide entre les strophes.';
      h=ss.map((x,j)=>ligne(j+1,'<em>'+esc(x.titre)+'</em>'+(x.sect?'<u>'+sectName(x.sect)+'</u>':'')+bibLigne(x,j)+'<pre>'+esc(x.texte)+'</pre>')).join('')+perdu(ss);}
    q('.vfs').innerHTML=s;l.innerHTML=h;l.scrollTop=garde?y:0;q('[data-ok]').disabled=!ok;
    const deja=k==='ens'&&C.enseignement.length?(()=>{const N=buildEns(rows.ens),a=ensLang(N),b=ensLang(C.enseignement);return a!==b&&(a==='en'?paires(C.enseignement,N):paires(N,C.enseignement))?(a==='en'?'L’anglais s’ajoute au français déjà présent.':'Le français prend l’anglais déjà reçu.'):'Remplace l’enseignement déjà présent.';})():k==='ann'&&C.annonces?'Remplace les annonces déjà présentes.':k==='hymne'&&C.programme.some(p=>p.type==='hymn'&&(p.txFr||p.txEn))?'Remplace l’hymne déjà présent.':k==='prog'&&S.docs.prog?'Remplace le déroulé actuel.':'';
    q('.vfn').textContent=ok?deja:'';
    l.querySelectorAll('[data-bu]').forEach(e=>e.onchange=()=>{VCH[e.dataset.bu]=e.checked;const x=(data.songs||[]).find((y,j)=>y.titre+'|'+j===e.dataset.bu);if(x)x.use=e.checked;});
    l.querySelectorAll('select').forEach(e=>e.onchange=()=>{rows[k][+e.dataset.j].role=e.value;const j=e.dataset.j;voir(true);const z=q('select[data-j="'+j+'"]');z&&z.focus();});}
  d.querySelectorAll('.vfk button').forEach(b=>b.onclick=()=>{k=b.dataset.k;voir();});
  q('[data-x]').onclick=()=>end(null);q('[data-ok]').onclick=()=>end(Object.assign({},doc,{k},data));
  d.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();end(null);}};
  voir();(k&&sur?q('[data-ok]'):q('.vfk button')).focus();});}
async function importFiles(files){
  const docs=[],msgs=[],lus=[];
  for(const f of files){if(f.L){lus.push(f);continue;}
    const ext=(f.name.split('.').pop()||'').toLowerCase();
    try{
      if(ext==='wcib'){await importCulte(f);continue;}
      const date=findDate(f.name);
      if(['jpg','jpeg','png','webp'].includes(ext)){docs.push({name:f.name,f,k:'img'});continue;}
      const L=ext==='docx'?await docxLines(f):ext==='pptx'?await pptxLines(f):ext==='pdf'?await pdfLines(f):ext==='txt'?txtLines(await f.text()):null;
      if(!L){msgs.push('L’appli ne lit pas ce type de fichier : '+f.name+'. Ouvre-le, copie tout le texte, puis « Coller un texte ».');continue;}
      if(L.map(l=>l.t).join('').replace(/\s/g,'').length<15){msgs.push('Aucun texte dans '+f.name+' : c’est sans doute une image ou un scan. Il faut demander le texte.');continue;}
      lus.push({name:f.name,date,L});
    }catch(err){msgs.push('Impossible de lire '+f.name+'. Ouvre-le, copie tout le texte, puis « Coller un texte ».');console.error(err);}
  }
  for(let i=0;i<lus.length;i++){const v=await verifier(lus[i],i,lus.length);if(v)docs.push(v);else msgs.push('« '+lus[i].name+' » n’a pas été ajouté.');}
  if(!docs.length){if(msgs.length)toast(msgs.join(' '));return;}
  // le lot va dans un seul culte : celui du programme, sinon la date la plus récente
  const pd=docs.find(d=>d.k==='prog'&&d.date),lead=pd||docs.filter(d=>d.date).sort((a,b)=>b.date.localeCompare(a.date))[0];
  if(lead){const ok=await goDate(lead.date,lead.name);if(ok===false){toast('Import annulé.');return;}if(typeof ok==='string')msgs.push(ok);}
  else{const ok=await freshCulte(docs[0].name);if(ok===false){toast('Import annulé.');return;}if(typeof ok==='string')msgs.push(ok);}
  let ensVu=false;docs.sort((a,b)=>(a.k==='img')-(b.k==='img'));
  for(const d of docs){const name=d.name;
    if(d.k==='img'){const id=await annImg(d.f);if(!id){msgs.push('Impossible de lire l’image '+name+'.');continue;}annNeuve({img:id,nom:name.replace(/\.\w+$/,'')});msgs.push('Visuel ajouté aux annonces : '+name+'.'+(annPose()?'':ANN_SANS));}
    if(d.k==='ann'){const av=C.annonces&&C.annonces.items||[];d.A.items.forEach(a=>{const x=av.find(v=>!v.man&&v.tFr===a.tFr&&v.tEn===a.tEn);if(x){if(x.img)a.img=x.img;if(x.off)a.off=1;}});
      d.A.items.push(...av.filter(v=>v.man));C.annonces=d.A;S.docs.ann={name,n:d.A.items.length};msgs.push(pl(d.A.items.length,'annonce')+'.'+(annPose()?'':ANN_SANS));}
    if(d.k==='ens'){const ens=buildEns(d.rows),lg=ensLang(ens),av=C.enseignement,lgAv=av.length?ensLang(av):'';
      if(lg==='en'&&lgAv==='fr'){const M=paires(av,ens);if(M){const n=metAnglais(av,ens,M,serieEn(d.rows)),np=av.filter(x=>x.pt).length;S.en={};for(const k in S.vx)delete S.vx[k].en;for(const k in S.vt)delete S.vt[k].en;
        S.reviewed=new Set(M.map((j,i)=>j<0?0:i+1).filter(Boolean));S.docs.ensEn={name};ensVu=true;continue;}
        if(!await askOk('Cet anglais ne va pas avec le français','« '+name+' » ne cite pas les mêmes versets que l’enseignement français de ce culte. C’est peut-être celui d’une autre semaine.','Garder le français','Remplacer par l’anglais')){msgs.push('« '+name+' » n’a pas été ajouté : le français est gardé.');continue;}}
      let deux=0;if(lg==='fr'&&lgAv==='en'){const M=paires(ens,av);if(M){deux=metAnglais(ens,av,M,C.serieEn);S.reviewed=new Set(M.map((j,i)=>j<0?0:i+1).filter(Boolean));S.docs.ensEn=S.docs.ens;}}
      C.serieEn=lg==='en'?serieEn(d.rows):'';C.enseignement=ens;S.en={};S.vx={};S.vt={};S.vRow=1;S.vL='fr';if(!deux){S.reviewed=new Set();delete S.docs.ensEn;}S.docs.ens={name};ensVu=true;}
    if(d.k==='pri'){setPrieres(d.P);S.docs.pri={name};msgs.push(pl(d.P.length,'prière')+' dans le déroulé.');}
    if(d.k==='hymne'){setHymn(d.h);S.docs.hym={name};msgs.push('Hymne : '+(d.h.titreFr||d.h.titreEn)+(d.h.txFr&&d.h.txEn?', paroles en français et en anglais.':'.'));}
    if(d.k==='chant'){setSongs(d.songs);msgs.push(d.songs.length+' chant'+(d.songs.length>1?'s':'')+' ajouté'+(d.songs.length>1?'s':'')+'.');}
    if(d.k==='prog'){if(C.modifie&&!await askOk('Remplacer le déroulé ?','Il a été modifié à la main. Le document Word remplacerait ces changements.','Garder le mien','Remplacer')){msgs.push('Déroulé gardé tel quel.');continue;}
      const ids=C.programme.flatMap(p=>p.songs||[]),hy=C.programme.find(p=>p.type==='hymn'&&(p.txFr||p.txEn)),ls=S.live&&S.live.g;
      C.programme=d.prog.items;C.prieres=d.prog.prieres;C.rappel=d.prog.rappel;C.modifie=false;
      placeSongs(ids.filter(id=>C.chants[id]));if(hy){const nh=C.programme.find(p=>p.type==='hymn'),nk=t=>SR.norm(t||'').replace(/\W/g,'').slice(0,14);
        if(nh&&(nh.titreFr||nh.titreEn)&&![nh.titreFr,nh.titreEn].some(t=>t&&[nk(hy.titreFr),nk(hy.titreEn)].includes(nk(t))))msgs.push('Attention : le programme annonce l’hymne « '+(nh.titreFr||nh.titreEn)+' », les paroles reçues sont « '+(hy.titreFr||hy.titreEn)+' ».');setHymn(hy);}
      if(d.prog.titre)C.titre=d.prog.titre.fr;
      S.docs.prog={name,n:d.prog.items.length};S.tm=RAZTM();GROUPS=[];S.nav=[];S.prev=null;if(ls)ls.item=null;S.hist.forEach(g=>g.item=null);
      msgs.push('Déroulé construit : '+d.prog.items.length+' moments'+(d.prog.prieres.length?', '+d.prog.prieres.length+' prières':'')+'.');}
    if(d.date&&C.jour&&d.date!==C.jour)msgs.push('Attention : « '+name+' » porte la date du '+shortDate(d.date)+'.');
  }
  if(ensVu){const P=C.enseignement.filter(x=>x.pt),n=P.filter(x=>x.en).length;
    msgs.unshift('Enseignement : '+pl(P.length,'point')+(ensLang(C.enseignement)==='en'?' en anglais. Dépose aussi le document français.':n===P.length?', en français et en anglais.':n?' en français, '+n+' en anglais. Complète le reste dans Préparer.':' en français. Dépose aussi le document anglais.'));}
  renderHead();refreshAll();if(!S.prev)selectNav(0);
  toast(msgs.join(' '));
}
function bindDrop(){
  const z=$('#dropz'),inp=$('#dropf');
  $('#dropb').onclick=()=>inp.click(); $('#waBtn').onclick=()=>openPaste(); $('#bibBtn').onclick=()=>openBib();
  document.addEventListener('paste',e=>{const a=document.activeElement;if(a&&(a.tagName==='TEXTAREA'||a.tagName==='INPUT'||a.isContentEditable))return;if(!$('#v-prep').classList.contains('on'))return;const t=e.clipboardData.getData('text');if(t&&t.trim()){e.preventDefault();openPaste(t);}}); inp.onchange=()=>{importFiles([...inp.files]);inp.value='';};
  let n=0;
  document.addEventListener('dragenter',e=>{if(![...(e.dataTransfer?.types||[])].includes('Files'))return;n++;if($('#v-culte').classList.contains('on')){$('#bgBox').classList.add('over');return;}showView('prep');z.classList.add('over');});
  document.addEventListener('dragleave',()=>{if(--n<=0){n=0;z.classList.remove('over');$('#bgBox').classList.remove('over');}});
  document.addEventListener('dragover',e=>e.preventDefault());
  document.addEventListener('drop',e=>{e.preventDefault();n=0;z.classList.remove('over');$('#bgBox').classList.remove('over');const fs=[...(e.dataTransfer?.files||[])];if(!fs.length)return;
    const carte=e.target.closest&&e.target.closest('.annc'),im=fs.find(isImg);if(carte&&im&&C.annonces){annMet(C.annonces.items[+carte.dataset.a],im);return;}
    const inCulte=$('#v-culte').classList.contains('on');
    const media=fs.filter(f=>isVid(f)||(inCulte&&isImg(f))),rest=fs.filter(f=>!media.includes(f));
    if(media.length)addBgs(media);
    if(rest.length){if(inCulte)showView('prep');importFiles(rest);}});
}

/* ---------- divers ---------- */
function toast(m){TOASTS.push({t:Date.now(),m});if(/impossible|ne marche pas|bloqu|erreur|introuvable/i.test(m))jLog('incident',{q:m});const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),Math.max(2600,m.length*55));}
function showView(v){$$('.tab').forEach(t=>t.classList.toggle('on',t.dataset.v===v));$$('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v));
  if(v==='prep'&&!S.prepShown){S.prepShown=true;revealLines();} if(v==='prep')revealLines(true&&S.prepShown&&false);
  if(v==='vmix')renderVmix(); rezoom();}
function clockLine(){
  const d=new Date();$('#clock').textContent=d.toTimeString().slice(0,8);
  const it=S.live&&S.live.g.item!=null?C.programme[S.live.g.item]:null;
  $('#clockS').innerHTML=it?esc(it.fr)+'<br>prévu '+it.t+' – '+it.fin:'Aucun moment<br>à l’antenne';
}
setInterval(clockLine,1000);

/* ---------- clavier ---------- */
document.addEventListener('keydown',e=>{
  if(e.key==='F2'){e.preventDefault();openCR();return;}
  if(e.key==='Escape'&&$('.dlg.on')){const D=[...document.querySelectorAll('.dlg.on')].pop();if(D.id==='styleDlg')closeStyle();else if(D.id)D.classList.remove('on');return;}
  if($('.dlg.on'))return;
  if(e.key==='F3'){e.preventDefault();if(!$('#v-culte').classList.contains('on'))showView('culte');const c=$('#qc');c.value='';if(document.activeElement===c)doChant();else c.focus();return;}
  if(e.ctrlKey!==e.altKey||e.metaKey)return; // Ctrl+C, Ctrl+L… ne commandent pas l'écran (Ctrl+Alt = AltGr)
  {const a=document.activeElement;if(a&&a!==$('#q')&&a!==$('#qc')&&(a.tagName==='TEXTAREA'||a.tagName==='INPUT'&&!/^(checkbox|range|radio|file)$/.test(a.type)))return;}
  const inQ=document.activeElement===$('#q'), inEd=document.activeElement&&document.activeElement.isContentEditable;
  if(inEd){ if(e.key==='Escape'||e.key==='Enter'){e.preventDefault();document.activeElement.blur();} return; }
  if(inQ&&(e.key==='v'||e.key==='V')&&VX.ent&&$('#q').value===VX.ent){e.preventDefault();if(!e.repeat){VX.touche=true;vxStart(false);}return;} // après une écoute ratée, V réécoute
  if(document.activeElement===$('#qc')){
    if(e.key==='ArrowDown'){e.preventDefault();bougeChant(1);}else if(e.key==='ArrowUp'){e.preventDefault();bougeChant(-1);}
    else if(e.key==='Enter'){e.preventDefault();if(!e.repeat)prendChant(CRES[crI]);}else if(e.key==='Escape')closeChant();
    return;}
  if(inQ){
    if(e.key==='Enter'&&!RES.length&&$('#q').value.trim())jLog('introuvable',{q:$('#q').value.trim()});
    if(e.key==='ArrowDown'){e.preventDefault();moveRes(1);} else if(e.key==='ArrowUp'){e.preventDefault();moveRes(-1);}
    else if(e.key==='Enter'){e.preventDefault();pick(resI);} else if(e.key==='Escape'){closeSearch();}
    return;
  }
  if(!$('#v-culte').classList.contains('on')){
    if($('#v-vmix').classList.contains('on')){ if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();vStep(1);} if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();vStep(-1);} }
    return; }
  const k=e.key;
  if((k==='v'||k==='V')&&!$('#vxBtn').hidden){e.preventDefault();if(!e.repeat){VX.touche=true;vxStart(false);}return;}
  if(k==='Escape'&&VX.etat){e.preventDefault();VX.touche=false;vxAnnule();return;}
  if(k==='/'){e.preventDefault();$('#q').focus();}
  else if(k==='Enter'){e.preventDefault();if(!e.repeat)send();}
  else if(k===' '||k==='PageDown'){e.preventDefault();if(!e.repeat)step(1);} // barre d'espace et télécommande de présentation
  else if(k==='PageUp'){e.preventDefault();if(!e.repeat)step(-1);}
  else if(k==='ArrowRight'){e.preventDefault();step(1);}
  else if(k==='ArrowLeft'){e.preventDefault();step(-1);}
  else if(k==='ArrowDown'){e.preventDefault();selectNav(Math.min(S.nav.length-1,S.navI+1));}
  else if(k==='ArrowUp'){e.preventDefault();selectNav(Math.max(0,S.navI-1));}
  else if(k==='b'||k==='B'){setMode('black');}
  else if(k==='l'||k==='L'){setMode('logo');}
  else if(k==='r'||k==='R'){refrain();}
  else if(k==='+'||k==='='){e.preventDefault();setSize(curKind(),0.1);}
  else if(k==='-'||k==='_'){e.preventDefault();setSize(curKind(),-0.1);}
  else if(k==='Escape'){S.live=null;S.mode=null;render();}
  else if(/^[1-9]$/.test(k)&&!atOf(S.prev||S.live)){keySlide(+k-1);}
  else if(k.length===1&&(/[a-zà-ÿ0-9]/i.test(k)||/[&"'(§!]/.test(k)&&atOf(S.prev||S.live))&&!e.metaKey&&!e.ctrlKey){e.preventDefault();const q=$('#q');q.focus();q.value+=k;doSearch();}
});
// une case, un curseur ou une liste ne garde pas le clavier après usage
document.addEventListener('change',e=>{const t=e.target;if(t.tagName==='SELECT'||/^(checkbox|range|radio)$/.test(t.type||''))t.blur();});
// clavier AZERTY sans la touche Maj : « jean "&é » ou « é& » valent « jean 312 » et « 21 »
const AZ={'&':1,'é':2,'"':3,"'":4,'(':5,'§':6,'è':7,'!':8,'ç':9,'à':0};
function azr(q){q=q.replace(/^&\s*(?=[a-z])/i,'1 ').replace(/^"\s*(?=[a-z])/i,'3 ').replace(/^é\s+(?=[a-z])/i,'2 ');const w=q.split(/\s+/),ok=t=>/^[&é"'(§è!çà\d]+$/.test(t)&&/[&é"'(§!]|[èçà].|.[èçà]/.test(t),m=t=>[...t].map(c=>c in AZ?AZ[c]:c).join('');
  let i=w.length;while(i>0&&(ok(w[i-1])||/^\d+$/.test(w[i-1])||i>1&&/^[èçà]$/.test(w[i-1])&&ok(w[i-2])))i--;
  return w.slice(0,i).concat(w.slice(i).map(m)).join(' ');}
// Le déroulé suit l'ordre visuel : on trie la navigation par position dans la page
function sortNav(){ /* l'ordre de construction suit déjà l'ordre visuel */ }

/* ---------- programme Word -> déroulé ---------- */
const TRX=/(\d{1,2})\s*[.:hH]\s*(\d{2})\s*(am|pm)?\s*[-–—]\s*(\d{1,2})\s*[.:hH]\s*(\d{2})\s*(am|pm)?/i;
const p2=n=>String(n).padStart(2,'0'), hm=m=>p2(Math.floor(m/60)%24)+':'+p2(m%60);
function timeRange(t){const m=String(t).match(TRX);if(!m)return null;
  let a=+m[1]*60+ +m[2],b=+m[4]*60+ +m[5];if(+m[1]>23||+m[4]>24||+m[2]>59||+m[5]>59)return null;
  if(/pm/i.test(m[6]||'')&&b<720){b+=720;if(/pm/i.test(m[3]||'')||a+720<=b)a+=720;}
  if(b<=a)b+=b+720>a&&a<720?720:1440; return [hm(a),hm(b)];}
const FRW=/^(priere|prieres|louange|louanges|temoignage|temoignages|offrande|offrandes|chorale|cloture|benediction|benedictions|parole|hymne|annonces|accueil|onction|administration|prophetiques|prophetique|victoire|chant|chants|culte|appel|sainte|cene|remise|grace|priere|mot|fin|le|la|les|des|du|de|et|au|d|l|par|pour|avec)$/;
const ENW=/^(prayer|prayers|praise|worship|testimony|testimonies|offering|offerings|choir|closing|word|hymn|announcement|announcements|welcome|anointing|ministration|prophetic|blessing|blessings|thanksgiving|victory|song|songs|service|call|holy|communion|altar|the|of|and|to|by|for|with)$/;
const wlang=w=>{const k=SR.norm(w).replace(/[^a-z]/g,'');return (/[éèêàâçùûîôœ]/i.test(w)||/^[dl]['’]/i.test(w)||FRW.test(k)?1:0)-(ENW.test(k)?1:0);};
const slang=t=>String(t).split(/\s+/).reduce((a,w)=>a+wlang(w),0); // >0 français, <0 anglais
const frFix=t=>t.replace(/(^|\s)([dl])\s+(?=[aeiouhéèêàâ])/gi,"$1$2'");
// moments courants écrits dans une seule langue
const DUO=[[/ouverture|opening/,"Prière d'ouverture",'Opening Prayer'],[/(louange|praise).*(ador|worship)/,'Louange & Adoration','Praise & Worship'],[/(temoignage|testimon).*(action|thanks)/,"Témoignages d'actions de grâces",'Thanksgiving Testimonies'],[/temoignage|testimon/,'Témoignages','Testimonies'],[/(offrande|offering).*(chor|choir)/,'Offrande & Chorale','Offering & Choir'],[/^(l.)?(offrandes?|offerings?)$/,'Offrande','Offering'],[/^(la )?(chorale|choir)$/,'Chorale','Choir'],[/(benediction|blessing).*(clot|clos)/,'Bénédictions & Clôture','Blessings & Closing'],[/^(cloture|closing)( prayer)?$/,'Clôture','Closing'],[/^exhortation$/,'Exhortation','Exhortation'],[/^(praise|louanges?)$/,'Louange','Praise']];
function biTitle(s){const b=biTitle0(s);if(b.fr===b.en){const k=SR.norm(b.fr).trim(),d=DUO.find(x=>x[0].test(k)&&k.length<48);if(d)return Object.assign({},b,{fr:d[1],en:d[2]});}return b;}
function biTitle0(s){
  s=s.replace(/\s+/g,' ').replace(/[\s:]+$/,'').trim();
  let a,b;const parts=s.split(/\s*\/+\s*/).filter(Boolean);
  if(parts.length>=2){a=parts[0];b=parts.slice(1).join(' / ');}
  else{const w=s.split(' '),v=w.map(wlang);let best=null;
    for(let i=1;i<w.length;i++){const x=v.slice(0,i).reduce((p,c)=>p+c,0),y=v.slice(i).reduce((p,c)=>p+c,0);if(x*y<0){const sc=Math.abs(x)+Math.abs(y);if(!best||sc>best[0])best=[sc,i];}}
    if(!best)return {fr:frFix(s),en:s};a=w.slice(0,best[1]).join(' ');b=w.slice(best[1]).join(' ');}
  return slang(a)>slang(b)?{fr:cap(frFix(a)),en:cap(b)}:{fr:cap(frFix(b)),en:cap(a)};
}
const PRH=/^\s*(prayer|pri[èe]re|intercession)\s*(?:point|n[°o])?\s*(\d{1,2})\s*[:.)–-]?\s+(\S.{14,})$/i;
const prFix=t=>t.replace(/([a-zà-ÿ])\1\1+/g,'$1$1').replace(/\bshiloh\b/g,'Shiloh').replace(/\bCanaan land\b/g,'Canaan Land').replace(/\s+/g,' ').trim();
function splitPrayer(t,lg){
  const rx=/(?:[1-3]\s?)?\p{Lu}\p{L}{1,14}\.?\s*\d{1,3}\s*[:.]\s*\d{1,3}(?:\s*-\s*\d{1,3})?/gu;let m;
  while((m=rx.exec(t))){if(m.index<12)continue;const r=resolveRef(m[0],lg);if(!r.ok||r.flag)continue;
    const l=SR.refLabels(r.vs);return {t:prFix(t.slice(0,m.index).replace(/[\s–—-]+$/,'')),refFr:l.fr,refEn:l.en,v:prFix(t.slice(m.index+m[0].length).replace(/^\s*\/\s*\d+/,'').replace(/^[\s:–—-]+/,''))};}
  return {t:prFix(t),refFr:'',refEn:'',v:''};
}
function putPrayer(pr,line){const m=line.match(PRH);if(!m)return false;
  const w=SR.norm(m[1]),lg=w==='prayer'?'en':w==='priere'?'fr':annLang(m[3]);const x=splitPrayer(m[3],lg),L=lg==='fr'?'Fr':'En';
  pr[lg]=x.t;pr['v'+L]=x.v;if(x.refFr){pr.refFr=pr.refFr||x.refFr;pr.refEn=pr.refEn||x.refEn;}return +m[2];}
const newPr=()=>({fr:'',en:'',refFr:'',refEn:'',vFr:'',vEn:''});
function parseProg(L){
  const rows=[];let cur=null;
  L.forEach(l=>{if(!l.t)return;
    if(l.row!=null){if(!cur||cur.id!==l.row){cur={id:l.row,cells:[]};rows.push(cur);}(cur.cells[l.col]=cur.cells[l.col]||[]).push(l.t);}
    else{cur=null;const m=l.t.match(TRX);if(m&&l.t.length<220)rows.push({cells:[[l.t.replace(m[0],' ').replace(/^[\s:–—-]+|[\s:–—-]+$/g,'')],[m[0]]]});}});
  let ev=[];
  rows.forEach(r=>{const cells=Array.from(r.cells,c=>c||[]);const ti=cells.findIndex(c=>timeRange(c.join(' ')));if(ti<0)return;
    const [t,fin]=timeRange(cells[ti].join(' '));
    const lines=cells.slice(0,ti).filter(c=>!/^\s*\d*\s*[.)]?\s*$/.test(c.join(' '))).flat();
    let k=ti+1;while(k<cells.length&&/^\s*\d+\s*min/i.test(cells[k].join(' ')))k++;
    ev.push({t,fin,lines,qui:(cells[k]||[]).join(' ').trim(),rest:cells.slice(ti+1).flat().join(' ')});});
  let rappel='';
  if(ev.length>2){const a=ev[0].t,z=Math.max(...ev.slice(0,-1).map(e=>mins(e.fin)));
    ev=ev.filter((e,i)=>{const tot=i>0&&e.t===a&&mins(e.fin)>=z;if(tot){const m=e.rest.match(/rappel[^:]*:\s*(.+)$/i);if(m){rappel=m[1].replace(/^svp\s*!?\s*/i,'').trim();if(rappel===rappel.toUpperCase())rappel=cap(rappel.toLowerCase())+'.';}}return !tot;});}
  const prieres=[],byN={};
  L.forEach(l=>{if(l.row!=null)return;const pr=newPr(),n=putPrayer(pr,l.t);if(n===false)return;byN[n]=Object.assign(byN[n]||newPr(),Object.fromEntries(Object.entries(pr).filter(([,v])=>v)));});
  const items=ev.filter(e=>e.lines.length).map(e=>{
    const s=e.lines.join(' ').replace(/\s+/g,' ').trim(),k=SR.norm(s),it={t:e.t,fin:e.fin};
    const after=(s.match(/:\s*(.+)$/)||[])[1]||'';
    const np=k.match(/^(prayer|priere|intercession)\b[^0-9]{0,24}(\d{1,2})/);
    if(np&&!/opening|ouverture|closing|cloture/.test(k.slice(0,40))){
      let pr=newPr(),own=false;e.lines.forEach(l=>{if(putPrayer(pr,l)!==false)own=true;});if(!own)pr=byN[+np[2]]||pr;
      prieres.push(pr);const I=np[1]==='intercession';
      return Object.assign(it,{fr:(I?'Intercession ':'Prière ')+np[2],en:(I?'Intercession ':'Prayer ')+np[2],type:'prayer',p:prieres.length-1});}
    if(/call to worship|appel a l'adoration/.test(k)){const ps=after.split(/\s*\/\s*/),two=ps[1]&&/^\d[\d\s:.,-]*$/.test(ps[1]);
      const r=ps[0]&&resolveRef(ps[0],two?'en':undefined);
      return Object.assign(it,{fr:"Appel à l'adoration",en:'Call to Worship',type:'ref',ref:r&&r.ok?ps[0].trim():'',lg:two?'en':''});}
    if(/hymn/.test(k)){let a=after.split(/\s*\/{1,2}\s*/).filter(Boolean);if(a.length===1)a=[a[0],''];
      const fr=a.length&&annLang(a[0])==='fr'&&!/\bi'm\b/i.test(a[0]);return Object.assign(it,{fr:'Hymne',en:'Congregational Hymn',type:'hymn',titreFr:(fr?a[0]:a[1])||'',titreEn:(fr?a[1]:a[0])||''});}
    const B=biTitle(s);
    if(/annonce|announce/.test(k))return Object.assign(it,{fr:'Annonces',en:'Announcements',type:'ann'});
    if(/^the word|\bparole\b|sermon|predication|\bmessage\b/.test(k))return Object.assign(it,{fr:'La Parole',en:'The Word',type:'word',qui:e.qui});
    if(/praise|louange/.test(k)&&!/anoint|onction|offering|offrande/.test(k))return Object.assign(it,B,{type:'songs',songs:[]});
    return Object.assign(it,B,{type:'logo'},e.qui?{qui:e.qui}:{});
  });
  const head=L.map(l=>l.t).find(t=>/\/.*(service|culte)|(service|culte).*\//i.test(t)&&t.length<160&&!timeRange(t));
  return {items,prieres,rappel,titre:head?biTitle(head.split('\n')[0]):null};
}

/* ---------- hymne bilingue : couplets et refrain appariés ---------- */
const HLG=/^[\[(]?\s*(?:(fran[çc]ais|french|version fran[çc]aise)|(anglais|english|english version))\s*[\])]?\s*:?$/i;
const HMK=/^[\[(]?(?:(verse|couplet|strophe|stanza)\s*(\d*)|(refrain|chorus|r[ée]f))[\])]?\s*(?:$|[:.)]\s*)(.*)$/i, HNU=/^(\d)\s*[.)]\s*(.*)$/;
const hClean=l=>waClean(l).replace(/[*_]/g,'').replace(/\s*([!?;:])\s*(?=\S)/g,' $1 ').replace(/\s+([.,])/g,'$1').replace(/\s+-(toi|moi|nous|vous|le|la|les)\b/g,'-$1').replace(/^TO (?=[A-Z][a-z])/,'To ').replace(/^I AM (?=[a-z])/,'I am ').replace(/\s+/g,' ').trim();
const hLang=t=>{const w=(' '+t.toLowerCase()+' ').replace(/[^\p{L}' ]/gu,' ').split(/\s+/),en=w.filter(x=>/^(the|that|he|him|his|he|hath|has|and|of|to|lord|god|who|us|we|i|my|thy|in|is|with|praise|jesus)$/.test(x)).length,fr=w.filter(x=>/^(le|la|les|de|des|du|un|une|et|à|dieu|son|sa|est|qui|que|nous|je|il|notre|seigneur|gloire|dans|pour)$/.test(x)||/[éèêàçùœ]/.test(x)).length;return en>fr?'en':'fr';};
const hFr=t=>t.replace(/\bJesus\b/g,'Jésus').replace(/chaussé la peur/g,'chassé la peur').replace(/\b(au|le|du) père\b/g,'$1 Père').replace(/\bTerre écoute\b/g,'Terre, écoute');
const hBad=()=>{const p=C.programme.find(p=>p.type==='hymn'&&/utilisateur|utilisatrice/i.test(p.txFr||''));return p?p.txFr.split('\n').find(l=>/utilisat/i.test(l)):null;};
function parseHymn(L){
  // une ligne à puce ouvre un couplet ; « FRANÇAIS : » ou « ENGLISH » fixe la langue de la suite
  const ls=L.flatMap(l=>l.t.split('\n').map((t,i)=>({l:hClean(t),pu:!!l.bullet&&!i}))),B=[];let cur=null,titre='',lgF='';
  ls.forEach(({l,pu})=>{if(!l){cur=null;return;}if(RPT.test(l))return;l=sansRpt(l);const g=l.match(HLG);if(g){lgF=g[1]?'fr':'en';cur=null;return;}
    const let_=l.replace(/[^\p{L}]/gu,''),m=l.match(HMK),n=l.match(HNU);
    if(m||n){cur={k:m?(m[3]?'R':'V'+(m[2]||'')):'V'+n[1],st:[],lg:lgF};B.push(cur);const rest=(m?m[4]:n[2]).trim();if(rest)cur.st.push(rest);return;}
    if(!B.length&&let_.length>3&&let_===let_.toUpperCase()){if(!/sunday|service|hymn|dimanche|culte|song/i.test(l))titre=l;return;}
    if(!cur||pu){cur={k:pu?'V':'',st:[],lg:lgF};B.push(cur);}cur.st.push(l);});
  const O={fr:[],en:[]};let lg=null;
  B.forEach(b=>{if(!b.st.length)return;const x=b.lg||hLang(b.st.join(' ')),P=O[x],last=P[P.length-1];
    if(x===lg&&!b.k&&last){last.st.push(b.st);return;}
    if(!b.k||b.k==='V')b.k='V'+(P.filter(p=>p.k!=='R').length+1);P.push({k:b.k,st:[b.st]});lg=x;});
  const tx=P=>P.map(p=>(p.k==='R'?'Refrain':'Couplet '+p.k.slice(1))+'\n'+p.st.map(s=>s.join('\n')).join('\n\n')).join('\n\n');
  const first=P=>P.length?P[0].st[0][0].replace(/[\s,.;!]+$/,''):'',low=titre&&cap(titre.toLowerCase()).replace(/\b(god|jesus|lord|christ|he|his|him|father)\b/g,cap);
  return {titreFr:low&&hLang(low)==='fr'?low:first(O.fr),titreEn:low&&hLang(low)==='en'?low:first(O.en),txFr:hFr(tx(O.fr)),txEn:tx(O.en).replace(/ ([!?;:])/g,'$1'),n:Math.max(O.fr.length,O.en.length)};
}
function hymnParts(tx){const P=[];let cur=null,st=null;String(tx||'').split('\n').forEach(r=>{const l=r.replace(/\s+/g,' ').trim();if(!l){st=null;return;}
  const m=l.match(HMK);if(m){cur={k:m[3]?'R':'V'+(m[2]||P.filter(p=>p.k!=='R').length+1),st:[]};P.push(cur);st=null;if(m[4])cur.st.push(st=[m[4]]);return;}
  if(!cur){cur={k:'V1',st:[]};P.push(cur);}if(!st)cur.st.push(st=[]);st.push(l);});return P.filter(p=>p.st.length);}
function hymnSlides(p){
  const F=hymnParts(p.txFr),E=hymnParts(p.txEn),get=(P,k)=>(P.find(x=>x.k===k)||{st:[]}).st;
  const vs=[...new Set(F.concat(E).map(x=>x.k).filter(k=>k!=='R'))].sort((a,b)=>a.slice(1)-b.slice(1)),hasR=F.concat(E).some(x=>x.k==='R');
  const ord=vs.flatMap(k=>hasR?[k,'R']:[k]);if(!ord.length&&hasR)ord.push('R');
  const cut=(st,n)=>{if(st.length===n)return st;const a=st.flat();return Array.from({length:n},(_,i)=>a.slice(Math.round(i*a.length/n),Math.round((i+1)*a.length/n)));};
  const fit=a=>{if(a.length===1&&a[0].length>52){const t=a[0],c=[...t.matchAll(/[,;!] /g)].map(m=>m.index+1).sort((x,y)=>Math.abs(x-t.length/2)-Math.abs(y-t.length/2))[0];return c?[t.slice(0,c).trim(),t.slice(c).trim()]:a;}
    if(a.length>2&&a.length%2===0){const h=a.length/2,g=[a.slice(0,h).join(' '),a.slice(h).join(' ')];if(Math.max(...g.map(x=>x.length))<=64)return g;}return a;};
  return ord.flatMap(k=>{const f=get(F,k),e=get(E,k),ne=e.flat().length,nf=f.flat().length;
    const n=Math.max(1,Math.min(Math.max(Math.ceil(ne/2)||Math.ceil(nf/(f.flat().join('').length/(nf||1)<30?4:2)),f.length),Math.max(ne,nf)));
    const a=cut(f,n),b=cut(e,n),nm=k==='R'?'Refrain':'Couplet '+k.slice(1);
    return a.map((x,i)=>({kind:'song',bi:1,song:'hymne',sec:nm,part:nm+(n>1?' · '+(i+1)+'/'+n:''),title:MAJU(p.titreFr||p.titreEn||'Hymne'),fr:fit(x).map(MAJU),en:(b[i]||[]).map(MAJU),lines:[]}));});
}
function setHymn(h){let it=C.programme.find(p=>p.type==='hymn');
  if(!it)editProg(P=>{it={t:'00:00',fin:'00:04',fr:'Hymne',en:'Congregational Hymn',type:'hymn'};P.splice(Math.min(2,P.length),0,it);});
  ['titreFr','titreEn','txFr','txEn'].forEach(k=>{if(h[k])it[k]=h[k];});}
// un document sans date, reçu après le culte ouvert, est pour le prochain dimanche
const nextSunday=()=>{const t=dObj(today());while(t.getDay())t.setDate(t.getDate()+1);return t.getFullYear()+'-'+p2(t.getMonth()+1)+'-'+p2(t.getDate());};
const freshCulte=name=>C.jour&&C.jour<today()?goDate(nextSunday(),name):Promise.resolve(true);

/* ---------- dates ---------- */
const isoOf=(y,m,d)=>{y=+y;if(y<100)y+=2000;const x=new Date(y,m-1,+d);return x.getMonth()===m-1&&x.getDate()===+d&&y>2019&&y<2100?y+'-'+p2(m)+'-'+p2(d):null;};
function findDate(t){t=String(t).normalize('NFC');let m=t.match(/(?:^|\D)(\d{1,2})[._\/-](\d{1,2})[._\/-](\d{4}|\d{2})(?!\d)/);if(m)return isoOf(m[3],+m[2],m[1]);
  m=t.match(/(\d{1,2})(?:er|st|nd|rd|th)?[\s_-]+(\p{L}{3,})[\s_-]+(\d{4})/u);if(m){const k=SR.norm(m[2]);let i=MFR.findIndex(x=>SR.norm(x)===k);if(i<0)i=MEN.findIndex(x=>x.toLowerCase()===k);if(i>=0)return isoOf(m[3],i+1,m[1]);}
  return null;}
const dObj=iso=>{const [y,m,d]=iso.split('-').map(Number);return new Date(y,m-1,d);};
const frDate=iso=>{const d=dObj(iso);return cap(DFR[d.getDay()])+' '+(d.getDate()===1?'1er':d.getDate())+' '+MFR[d.getMonth()]+' '+d.getFullYear();};
const shortDate=iso=>{const d=dObj(iso);return (d.getDate()===1?'1er':d.getDate())+' '+MFR[d.getMonth()];};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());};

/* ---------- modifier le déroulé ---------- */
const TYPES=[['logo','Logo à l’écran'],['title','Titre à l’écran'],['songs','Louange · chants'],['ref','Verset'],['hymn','Hymne'],['prayer','Prière'],['ann','Annonces'],['word','La Parole']];
const durOf=it=>{const d=mins(it.fin)-mins(it.t);return d<0?d+1440:d;};
let PKEEP=false,POPEN=false,SGED=null;
// les moments gardent leur identité : l'antenne et le minuteur suivent même si l'ordre change
function editProg(fn,keep){
  const P=C.programme,gs=new Set([S.prev,S.live].filter(Boolean).map(x=>x.g).concat(S.hist));
  const m=[...gs].map(g=>[g,g.item==null?null:P[g.item]]),tmo=S.tm.item==null?null:P[S.tm.item];
  let start=P.length?mins(P[0].t):600;const r=fn(P);if(typeof r==='number')start=r;
  P.forEach(it=>{const d=durOf(it);it.t=hm(start);start+=d;it.fin=hm(start);});
  C.modifie=true;
  const idx=o=>{const i=o?P.indexOf(o):-1;return i<0?null:i;};
  m.forEach(([g,o])=>{g.item=idx(o);});
  if(tmo){const i=idx(tmo);if(i==null)S.tm={item:null,start:0,dur:0,extra:0,paused:0};else{S.tm.item=i;S.tm.dur=durOf(tmo)*60;}}
  PKEEP=!!keep;refreshAll();PKEEP=false;tick();
}
function renderProg(){
  const P=$('#progPanel');if(!P)return;const A=C.programme;
  if(PKEEP){P.querySelectorAll('.pgr').forEach((r,i)=>{const x=r.querySelector('.pgt');if(x&&A[i]){if(x.tagName==='INPUT')x.value=A[i].t;else x.textContent=A[i].t;}});const s=P.querySelector('.pgsum');if(s)s.textContent=progSum();return;}
  let h='<div class="ph2"><span class="t">Déroulé du culte</span><span class="pgsum">'+esc(progSum())+'</span><button class="btn sm" id="pgTog" style="margin-left:auto">'+(POPEN?'Refermer':'Modifier le déroulé')+'</button></div>';
  if(C.rappel)h+='<div class="pgrap"><b>Rappel du programme</b> '+esc(C.rappel)+'</div>';
  if(POPEN){
    h+='<div class="pgtop"><label>Nom du culte<input data-c="titre" value="'+esc(C.titre)+'"></label><label>Date<input type="date" data-c="jour" value="'+esc(C.jour||'')+'"></label></div><div class="pgl">';
    A.forEach((it,i)=>{const on=S.live&&S.live.g.item===i;
      h+='<div class="pgr'+(on?' on':'')+'" data-i="'+i+'"><div class="pgm"><span class="pgh" draggable="true" title="Glisser pour déplacer">⠿</span>'+
        (i===0?'<input class="pgt" type="time" data-f="t" value="'+esc(it.t)+'" title="Heure de début du culte">':'<span class="pgt">'+esc(it.t)+'</span>')+
        '<label class="pgd"><input type="number" min="1" max="240" data-f="dur" value="'+durOf(it)+'">min</label>'+
        '<input class="pgf" data-f="fr" value="'+esc(it.fr)+'" placeholder="Nom du moment"><input class="pgf e" data-f="en" value="'+esc(it.en)+'" placeholder="Name in English">'+
        '<select data-f="type">'+TYPES.map(([k,n])=>'<option value="'+k+'"'+(k===it.type?' selected':'')+'>'+n+'</option>').join('')+'</select>'+
        '<span class="pgb"><button data-a="up" title="Monter"'+(i?'':' disabled')+'>↑</button><button data-a="dn" title="Descendre"'+(i<A.length-1?'':' disabled')+'>↓</button><button data-a="add" title="Ajouter un moment après">+</button><button data-a="del" title="Retirer ce moment">×</button></span></div>'+progDet(it)+'</div>';});
    h+='</div><button class="btn sm" id="pgAdd">+ Ajouter un moment à la fin</button>';
  }
  P.innerHTML=h;
  $('#pgTog').onclick=()=>{POPEN=!POPEN;renderProg();};
  if(!POPEN)return;
  const at=el=>+el.closest('.pgr').dataset.i, again=()=>renderProg();
  $('#pgAdd').onclick=()=>addMoment(A.length);
  P.querySelectorAll('[data-c]').forEach(el=>el.onchange=()=>{const k=el.dataset.c,v=el.value.trim();if(!v)return;C[k]=v;if(k==='jour')C.date=frDate(v);renderHead();PKEEP=true;refreshAll();PKEEP=false;});
  P.querySelectorAll('.pgr [data-f]').forEach(el=>el.onchange=()=>{const i=at(el),it=A[i],f=el.dataset.f,v=el.value;
    if(f==='type'){editProg(()=>setType(it,v));again();return;}
    editProg(()=>{
      if(f==='t'){if(!/^\d\d:\d\d$/.test(v))return;const d=durOf(it);it.t=v;it.fin=hm(mins(v)+d);return mins(v);}
      if(f==='dur'){const d=Math.max(1,Math.min(240,+v||1));el.value=d;it.fin=hm(mins(it.t)+d);return;}
      if(f==='ref'){const t=v.trim(),r=t&&resolveRef(t,it.lg);el.classList.toggle('bad',!!t&&!(r&&r.ok));it.ref=t;it.lg='';return;}
      if(f[0]==='p'&&f[1]==='.'){const pr=C.prieres[it.p],k=f.slice(2);
        if(k==='ref'){const t=v.trim(),r=t&&resolveRef(t);el.classList.toggle('bad',!!t&&!(r&&r.ok));const l=r&&r.ok?SR.refLabels(r.vs):{fr:'',en:''};pr.refFr=l.fr;pr.refEn=l.en;pr.vFr=pr.vEn='';}else pr[k]=v.trim();return;}
      it[f]=v.trim();
    },true);});
  P.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const i=at(b),a=b.dataset.a;
    if(a==='add'){addMoment(i+1);return;}
    if(a==='del'){const n=A[i].fr;if(A.length<2){toast('Le déroulé garde au moins un moment.');return;}editProg(p=>{p.splice(i,1);});toast('« '+n+' » retiré du déroulé.');}
    else{const j=a==='up'?i-1:i+1;editProg(p=>{p.splice(j,0,p.splice(i,1)[0]);});}
    again();});
  P.querySelectorAll('[data-song]').forEach(b=>b.onclick=()=>{const i=at(b);editProg(()=>{A[i].songs.splice(+b.dataset.song,1);});again();});
  P.querySelectorAll('[data-sged]').forEach(b=>b.onclick=()=>{SGED=SGED===b.dataset.sged?null:b.dataset.sged;again();});
  const sx=P.querySelector('[data-sgtx]'),sy=P.querySelector('[data-sgti]');
  if(sx){sx.onchange=()=>editSong('texte',sx.value.replace(/[ \t]+$/gm,'').trim());sy.onchange=()=>editSong('titre',sy.value.trim());}
  P.querySelectorAll('[data-bib]').forEach(b=>b.onclick=()=>openBib(at(b)));{const b=P.querySelector('[data-bibs]');if(b)b.onclick=()=>bibDeCulte(SGED);}
  P.querySelectorAll('[data-addsong]').forEach(s=>s.onchange=()=>{const i=at(s);if(!s.value)return;editProg(()=>{(A[i].songs=A[i].songs||[]).push(s.value);});again();});
  let from=null;
  P.querySelectorAll('.pgh').forEach(x=>{x.ondragstart=e=>{from=at(x);e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain','moment');e.dataTransfer.setDragImage(x.closest('.pgr'),12,12);};x.ondragend=()=>{from=null;P.querySelectorAll('.pgr').forEach(r=>r.classList.remove('dt','db'));};});
  P.querySelectorAll('.pgr').forEach(r=>{const low=e=>{const b=r.getBoundingClientRect();return e.clientY>b.top+b.height/2;};
    r.ondragover=e=>{if(from==null)return;e.preventDefault();const l=low(e);r.classList.toggle('db',l);r.classList.toggle('dt',!l);};
    r.ondragleave=()=>r.classList.remove('dt','db');
    r.ondrop=e=>{if(from==null)return;e.preventDefault();e.stopPropagation();let to=+r.dataset.i+(low(e)?1:0);const f=from;from=null;if(to>f)to--;if(to!==f)editProg(p=>{p.splice(to,0,p.splice(f,1)[0]);});again();};});
}
const progSum=()=>{const A=C.programme;return A.length+' moment'+(A.length>1?'s':'')+(A.length?' · '+A[0].t+' – '+A[A.length-1].fin:'');};
function progDet(it){
  if(it.type==='ref')return '<div class="pgx"><label>Verset<input data-f="ref" value="'+esc(it.ref||'')+'" placeholder="Psaume 47:2-10"></label></div>';
  if(it.type==='word')return '<div class="pgx"><label>Qui prêche<input data-f="qui" value="'+esc(it.qui||'')+'" placeholder="Nom"></label></div>';
  if(it.type==='hymn')return '<div class="pgx"><label>Titre français<input data-f="titreFr" value="'+esc(it.titreFr||'')+'"></label><label>Titre anglais<input data-f="titreEn" value="'+esc(it.titreEn||'')+'"></label></div><div class="pgx pr"><label>Paroles en français<textarea data-f="txFr" rows="9" placeholder="Couplet 1&#10;…&#10;&#10;Refrain&#10;…">'+esc(it.txFr||'')+'</textarea></label><label>Paroles en anglais<textarea data-f="txEn" rows="9">'+esc(it.txEn||'')+'</textarea></label></div>';
  if(it.type==='prayer'){const p=C.prieres[it.p]||newPr();return '<div class="pgx pr"><label>Prière en français<textarea data-f="p.fr" rows="3">'+esc(p.fr)+'</textarea></label><label>Prière en anglais<textarea data-f="p.en" rows="3">'+esc(p.en)+'</textarea></label><label class="rf">Verset<input data-f="p.ref" value="'+esc(p.refFr)+'" placeholder="Facultatif"></label></div>';}
  if(it.type==='songs'){const ids=(it.songs||[]).filter(id=>C.chants[id]),left=Object.keys(C.chants).filter(id=>!ids.includes(id));
    return '<div class="pgx sg">'+(ids.length?ids.map((id,k)=>'<span class="chip'+(SGED===id?' sgon':'')+'"><span data-sged="'+esc(id)+'" title="Corriger les paroles">'+esc(C.chants[id].titre)+'</span><button data-song="'+k+'" title="Retirer ce chant">×</button></span>').join(''):'<span class="pgn">Aucun chant : colle le message de la chorale plus haut, ou cherche dans la bibliothèque.</span>')+
      (left.length?'<select data-addsong><option value="">+ Remettre un chant reçu</option>'+left.map(id=>'<option value="'+esc(id)+'">'+esc(C.chants[id].titre)+'</option>').join('')+'</select>':'')+'<button class="btn sm" data-bib>+ Chant de la bibliothèque</button></div>'+
      (ids.includes(SGED)?'<div class="pgx pr"><label>Paroles · une ligne vide entre les strophes<textarea data-sgtx rows="12">'+esc(C.chants[SGED].texte)+'</textarea></label><label class="rf">Titre<input data-sgti value="'+esc(C.chants[SGED].titre)+'"></label>'+(()=>{const c=C.chants[SGED],b=c.bib&&bibGet(c.bib);return b&&b.x===c.texte&&b.t===c.titre?'<span class="pgn">Identique à la bibliothèque.</span>':'<button class="btn sm" data-bibs>'+(b?'Corriger aussi la bibliothèque':'Garder dans la bibliothèque')+'</button>';})()+'</div>':'');}
  if(it.type==='ann'&&!C.annonces)return '<div class="pgx"><span class="pgn">Annonces pas encore reçues.</span></div>';
  return '';
}
function editSong(k,v){if(!v||!C.chants[SGED])return;C.chants[SGED][k]=MAJU(v);refreshAll();toast('Chant corrigé pour ce culte.');}
function bibDeCulte(id){const c=C.chants[id];if(!c)return;if(!c.bib||!bibGet(c.bib))c.bib='n'+Date.now().toString(36);bibSet(c.bib,{t:c.titre,x:c.texte});renderProg();toast('« '+c.titre+' » est à jour dans la bibliothèque.');}
function setType(it,v){it.type=v;if(v==='songs')it.songs=it.songs||[];if(v==='prayer'&&!C.prieres[it.p])it.p=C.prieres.push(newPr())-1;}
function addMoment(i){editProg(p=>{const st=p.length?mins(p[0].t):600;p.splice(i,0,{t:'00:00',fin:'00:05',fr:'Nouveau moment',en:'New moment',type:'logo'});return st;});renderProg();
  const el=$('#progPanel .pgr[data-i="'+i+'"] [data-f="fr"]');if(el){el.focus();el.select();}}

/* ---------- sauvegarde : un enregistrement par culte, dans ce navigateur ---------- */
let DB=null,OWNER=false,LASTC='',LASTR='',SAVEKO=false;
const RAZTM=()=>({item:null,start:0,dur:0,extra:0,paused:0});
function dbOpen(){return new Promise((ok,ko)=>{const r=indexedDB.open('regie-entrainement',1);
  r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('kv');d.createObjectStore('cultes',{keyPath:'id'});d.createObjectStore('bgs',{keyPath:'id'});};
  r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error);});}
const dbx=(st,mode,fn)=>new Promise((ok,ko)=>{const t=DB.transaction(st,mode),q=fn(t.objectStore(st));t.oncomplete=()=>ok(q&&q.result);t.onerror=t.onabort=()=>ko(t.error);});
const snapC=()=>({id:C.id,c:C,s:{songFixed:S.songFixed,reviewed:[...S.reviewed],en:S.en,vx:S.vx,vt:S.vt,docs:S.docs,hl:S.hl,vRow:S.vRow}});
const snapR=()=>({theme:S.theme,logo:S.logo,dim:S.dim,size:S.size,vstyle:S.vstyle,sty:S.sty,looks:S.looks,ver:S.ver,vimg:S.vimg,team:SR.TEAM});
function saveSt(t,ko){const e=$('#saveSt');if(e){e.textContent=t;e.classList.toggle('ko',!!ko);}}
async function flush(){
  if(!DB||!OWNER)return;
  try{const c=JSON.stringify(snapC()),r=JSON.stringify(snapR());
    if(c!==LASTC){const p=LASTC;LASTC=c;try{await dbx('cultes','readwrite',s=>s.put(Object.assign(JSON.parse(c),{maj:Date.now()})));}catch(e){LASTC=p;throw e;}}
    if(r!==LASTR){const p=LASTR;LASTR=r;try{await dbx('kv','readwrite',s=>s.put(JSON.parse(r),'reglages'));}catch(e){LASTR=p;throw e;}}
    const b=JSON.stringify(BX);if(b!==LASTB){const p=LASTB;LASTB=b;try{await dbx('kv','readwrite',s=>s.put(JSON.parse(b),'chants'));}catch(e){LASTB=p;throw e;}}
    SAVEKO=false;saveSt('Enregistré');
  }catch(e){if(!SAVEKO)toast('L’enregistrement ne marche pas : télécharge le fichier du culte par sécurité.');SAVEKO=true;saveSt('Non enregistré',true);console.error(e);}
}
// où on en est dans le culte : écrit tout de suite, pour reprendre après un rechargement
const packPos=x=>{if(!x)return null;const g=x.g;if(g.lib)return {s:g.lib,i:x.i};if(GROUPS.includes(g))return {item:g.item,i:x.i};return g.kind==='verse'?{v:g.label,item:g.item,i:x.i,h:g.home&&g.home.label}:null;};
function savePos(){if(!OWNER)return;try{localStorage.setItem('ent-pos',JSON.stringify({id:C.id,at:Date.now(),mode:S.mode,prev:packPos(S.prev),live:packPos(S.live),tm:S.tm,cd:S.cd,msg:S.msg,hist:S.hist.map(g=>g.label),pw:!!(PW&&!PW.closed),rw:!!(RW&&!RW.closed)}));}catch(e){}}
function unpackPos(p){if(!p)return null;let g;
  if(p.s){if(!C.chants[p.s])return null;g=libGroup(p.s);}
  else if(p.v){g=(S.nav.find(n=>n.chip&&n.item===p.item&&n.g.label===p.v)||{}).g;if(!g){const r=resolveRef(p.v);if(!r.ok)return null;g=verseGroup(r.vs);g.item=p.item;if(p.h){const q=resolveRef(p.h);if(q.ok){g.home=verseGroup(q.vs);g.home.item=p.item;}}}}
  else g=GROUPS[p.item];
  return g?{g,i:Math.max(0,Math.min(p.i||0,g.slides.length-1))}:null;}
function loadPos(){let p;try{p=JSON.parse(localStorage.getItem('ent-pos'));}catch(e){}
  if(!p||p.id!==C.id)return false;
  S.prev=unpackPos(p.prev);const nk=S.nav.findIndex(n=>S.prev&&n.g===S.prev.g);S.navI=nk;
  S.hist=(p.hist||[]).map(l=>{const r=resolveRef(l);return r.ok?verseGroup(r.vs):null;}).filter(Boolean);
  if(Date.now()-p.at<4*3600e3){S.live=unpackPos(p.live);S.mode=p.mode;if(p.tm&&C.programme[p.tm.item])S.tm=p.tm;S.cd=p.cd||S.cd;if(S.mode==='cd'&&cdLeft()<=0)S.mode='logo';if(p.msg)setMsg(p.msg,true);
    if(p.pw)tryAdopt('entproj');if(p.rw)tryAdopt('entretour');}
  return !!S.prev||!!S.live;}
// après un rechargement, retrouve la fenêtre projecteur restée ouverte
function tryAdopt(name){if(RG){RG.has(name).then(h=>h?adopt(name):name==='entproj'?openProj():openRet());return;}adopt(name);}
function adopt(name){const w=window.open('',name,'popup,width=200,height=120');if(!w)return;
  const el=w.document.getElementById(name==='entproj'?'p':'r');if(!el){w.close();return;}
  if(name==='entproj'){el._v=null;el.innerHTML='';PW=w;hookProj();projDot();render();polTo(w.document).then(()=>{FIT.clear();render();});}else{RW=w;hookRet();retDot();pushRet(true);}}

function renderHead(){$('#titre').textContent=C.titre;$('#date').textContent=C.jour?cap(DFR[dObj(C.jour).getDay()]).slice(0,3)+'. '+shortDate(C.jour):C.date||'Date à choisir';}
function useCulte(rec){
  const r=JSON.parse(JSON.stringify(rec));Object.keys(C).forEach(k=>delete C[k]);Object.assign(C,r.c);C.id=r.id;
  C.programme=C.programme||[];C.prieres=C.prieres||[];C.enseignement=C.enseignement||[];C.chants=C.chants||{};
  Object.values(C.chants).forEach(c=>{c.titre=MAJU(c.titre);c.texte=MAJU(c.texte);});
  const s=r.s||{};S.songFixed=!!s.songFixed;S.reviewed=new Set(s.reviewed||[]);S.en=s.en||{};S.vx=s.vx||{};S.vt=s.vt||{};S.vL='fr';S.docs=s.docs||{};S.hl=s.hl||{};S.vRow=s.vRow||1;
  S.prev=S.live=S.mode=null;S.hist=[];S.navI=-1;S.tm=RAZTM();S.cd={end:0};GROUPS=[];
  FIT.clear();renderHead();refreshAll();
}
async function goCulte(rec){ // change de culte : l'ancien est d'abord enregistré
  await flush();useCulte(rec);LASTC='';
  const f=S.nav.findIndex(n=>!n.chip);selectNav(f<0?0:f);
  if(DB&&OWNER)try{await dbx('kv','readwrite',s=>s.put(C.id,'courant'));}catch(e){}
  await flush();savePos();}
const allCultes=async()=>DB?(await dbx('cultes','readonly',s=>s.getAll())).sort((a,b)=>(b.c.jour||'9').localeCompare(a.c.jour||'9')||b.maj-a.maj):[];
const airOK=async()=>!S.live||askOk('Changer de culte ?','Un contenu est à l’antenne en ce moment. Changer de culte l’enlève de l’écran.','Annuler','Changer de culte');
function blankCulte(iso){ // mêmes moments que le culte ouvert, sans son contenu
  const prieres=[];const P=C.programme.map(o=>{const it={t:o.t,fin:o.fin,fr:o.fr,en:o.en,type:o.type};
    if(o.type==='songs')it.songs=[];if(o.type==='ref')it.ref='';if(o.type==='prayer')it.p=prieres.push(newPr())-1;return it;});
  return {id:'c'+Date.now().toString(36),s:{},c:{jour:iso||'',date:iso?frDate(iso):'',titre:iso&&dObj(iso).getDay()===0?'Culte du dimanche':'Culte',programme:P,prieres,enseignement:[],chants:{}}};}
// le document dit à quel culte il appartient
async function goDate(iso,name){
  if(!iso||iso===C.jour)return true;
  if(!C.jour){C.jour=iso;C.date=frDate(iso);renderHead();return true;}
  if(iso<C.jour)return askOk('Ajouter au culte du '+shortDate(C.jour)+' ?','« '+name+' » porte la date du '+shortDate(iso)+', mais le culte ouvert est celui du '+shortDate(C.jour)+'.','Annuler','L’ajouter quand même');
  if(!await airOK())return false;
  const ex=(await allCultes()).find(r=>r.c.jour===iso);await goCulte(ex||blankCulte(iso));
  return ex?'Culte du '+shortDate(iso)+' ouvert.':'Nouveau culte créé pour le '+shortDate(iso)+'.';}

/* ---------- liste des cultes, fichier .wcib ---------- */
async function openCultes(){
  let d=$('#cultesDlg');if(!d){d=document.createElement('div');d.id='cultesDlg';d.className='dlg';document.body.appendChild(d);d.onclick=e=>{if(e.target===d)d.classList.remove('on');};}
  await flush();const A=await allCultes();
  const n=(k,s)=>k+' '+s+(k>1?'s':'');
  d.innerHTML='<div class="dlg-b cul"><div class="dlg-h"><b>Cultes enregistrés</b><span>Tout ce que tu prépares est gardé sur cet ordinateur. Pour passer sur un autre, télécharge le fichier du culte et ouvre-le là-bas avec « Ouvrir un fichier ».</span></div><div class="cull">'+
    (A.length?A.map(r=>{const c=r.c,on=r.id===C.id,m=new Date(r.maj),np=(c.enseignement||[]).filter(x=>x.pt).length,nc=c.programme.reduce((a,p)=>a+(p.songs||[]).length,0);
      return '<div class="cul1'+(on?' on':'')+'" data-id="'+esc(r.id)+'"><div class="cd1"><b>'+esc(c.date||'Sans date')+'</b><span>'+esc(c.titre)+'</span></div><div class="cd2">'+[n(c.programme.length,'moment'),np?n(np,'point'):'pas d’enseignement',nc?n(nc,'chant'):'pas de chant',c.annonces?n(c.annonces.items.length,'annonce'):'pas d’annonces'].join(' · ')+'<br>Modifié le '+m.getDate()+' '+MFR[m.getMonth()]+' à '+p2(m.getHours())+':'+p2(m.getMinutes())+'</div><div class="cd3">'+(on?'<span class="chip">Ouvert</span>':'<button class="btn sm pri" data-o>Ouvrir</button>')+'<button class="btn sm" data-x>Supprimer</button></div></div>';}).join(''):'<div class="pgn">L’enregistrement n’est pas disponible dans ce navigateur.</div>')+
    '</div><div class="dlg-f"><label class="btn">Ouvrir un fichier<input type="file" accept=".wcib" hidden id="culIn"></label><button class="btn" id="culDl">Télécharger ce culte</button><button class="btn" id="culNew">Nouveau culte</button><button class="btn gold" id="culX">Fermer</button></div></div>';
  d.classList.add('on');const close=()=>d.classList.remove('on');
  $('#culX').onclick=close;$('#culDl').onclick=exportCulte;
  $('#culIn').onchange=async e=>{const f=e.target.files[0];if(f&&await importCulte(f))close();};
  $('#culNew').onclick=async()=>{if(!await airOK())return;const t=dObj(C.jour&&C.jour>=today()?C.jour:today());if(C.jour&&C.jour>=today())t.setDate(t.getDate()+1);while(t.getDay())t.setDate(t.getDate()+1);
    const iso=t.getFullYear()+'-'+p2(t.getMonth()+1)+'-'+p2(t.getDate());await goCulte(blankCulte(iso));close();POPEN=true;renderProg();showView('prep');toast('Nouveau culte pour le '+shortDate(iso)+'. La date se change dans le déroulé.');};
  d.querySelectorAll('[data-o]').forEach(b=>b.onclick=async()=>{if(!await airOK())return;const r=A.find(x=>x.id===b.closest('.cul1').dataset.id);await goCulte(r);close();toast('Culte ouvert : '+(C.date||C.titre));});
  d.querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{const r=A.find(x=>x.id===b.closest('.cul1').dataset.id);
    if(!await askOk('Supprimer ce culte ?','« '+r.c.titre+' · '+(r.c.date||'sans date')+' ». Impossible à annuler, sauf si tu as téléchargé son fichier.','Garder','Supprimer'))return;
    if(r.id===C.id){if(!await airOK())return;const o=A.find(x=>x.id!==r.id);await goCulte(o||blankCulte(''));}
    await dbx('cultes','readwrite',s=>s.delete(r.id));openCultes();});
}
// WCIB1 \n taille du texte \n texte JSON, puis les photos et vidéos de fond à la suite
function packCulte(leger){
  const B=leger?[]:S.bgs.filter(b=>b.blob&&(!b.use||annImgs(C).includes(b.id))),F=leger?[]:S.polices,js=new TextEncoder().encode(JSON.stringify({chants:BX,culte:snapC(),reglages:snapR(),fonds:B.map(b=>({id:b.id,kind:b.kind,name:b.name,poster:b.poster||'',use:b.use||'',type:b.blob.type,size:b.blob.size})),polices:F.map(p=>({fam:p.fam,w:p.w,it:p.it,name:p.name,size:p.blob.size}))}));
  return new Blob(['WCIB1\n'+js.length+'\n',js,...B.map(b=>b.blob),...F.map(p=>p.blob)],{type:'application/octet-stream'});}
const mo=n=>n<1e6?Math.max(1,Math.round(n/1e3))+' Ko':(n/1e6).toFixed(n<1e7?1:0).replace('.',',')+' Mo';
function exportCulte(){const b=packCulte(),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='Culte '+(C.jour||'sans date')+'.wcib';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60e3);
  toast('Fichier du culte téléchargé ('+mo(b.size)+(S.bgs.length?', fonds compris':'')+').');}
async function importCulte(f){
  let M,off;
  try{const h=(await f.slice(0,40).text()).match(/^WCIB1\n(\d+)\n/);if(!h)throw 0;off=h[0].length;M=JSON.parse(await f.slice(off,off+ +h[1]).text());off+=+h[1];
    if(!M.culte||!/^[\w-]+$/.test(M.culte.id)||!Array.isArray(M.culte.c.programme))throw 0;}
  catch(e){toast('« '+f.name+' » n’est pas un fichier de culte lisible.');return false;}
  const ex=(await allCultes()).find(r=>r.id===M.culte.id);
  if(ex&&!await askOk('Remplacer le culte enregistré ?','« '+(ex.c.date||ex.c.titre)+' » existe déjà ici. Le fichier prendrait sa place.','Garder celui d’ici','Remplacer'))return false;
  if(!await airOK())return false;
  for(const b of M.fonds||[]){const blob=f.slice(off,off+b.size,b.type);off+=b.size;if(!/^[\w-]+$/.test(b.id)||S.bgs.some(x=>x.id===b.id))continue;
    const n={id:b.id,kind:b.kind==='video'?'video':'img',name:String(b.name),poster:/^data:image\//.test(b.poster)?b.poster:'',use:b.use==='ann'?'ann':'',blob:new Blob([await blob.arrayBuffer()],{type:b.type})};n.url=URL.createObjectURL(n.blob);S.bgs.push(n);await keepBg(n);}
  let np=0;for(const p of Array.isArray(M.polices)?M.polices:[]){const blob=f.slice(off,off+p.size);off+=p.size;const fam=famOK(p.fam);if(!fam||!/^\d{1,4}( \d{1,4})?$/.test(p.w)||S.polices.some(x=>x.fam===fam&&String(x.w)===String(p.w)&&x.it===!!p.it))continue;
    try{await addPol(blob,String(p.name),{fam,w:p.w,it:!!p.it});np++;}catch(e){}}
  if(np){await keepPol();await polSync();}
  if(M.culte.id===C.id)LASTC=JSON.stringify(snapC()); // ne réécrit pas l'ancien par-dessus
  bibFusion(M.chants);await useRegl(M.reglages);await goCulte(M.culte);renderThemes();const wf=warnFonts();toast('Culte ouvert depuis le fichier : '+(C.date||C.titre)+(wf?'. '+wf:''));return true;
}
async function keepBg(b){if(!DB||!OWNER)return;try{await dbx('bgs','readwrite',s=>s.put({id:b.id,kind:b.kind,name:b.name,poster:b.poster||'',use:b.use||'',blob:b.blob,at:Date.now()}));}
  catch(e){toast('« '+b.name+' » est trop lourd pour être gardé : il faudra le remettre après un rechargement.');}}
async function useRegl(r){if(!r)return;if(Array.isArray(r.vimg))S.vimg=r.vimg.map(String);
  Object.assign(SR.TEAM,r.team||{});Object.assign(S.size,r.size||{});S.sty=cleanSty(r.sty);S.vstyle=cleanV(r.vstyle,S.sty);
  (Array.isArray(r.looks)?r.looks:[]).forEach(l=>{if(!l||!/^[\w-]+$/.test(l.id)||!l.nom)return;const n={id:l.id,nom:String(l.nom).slice(0,40),sty:cleanSty(l.sty),theme:String(l.theme),dim:+l.dim||0,logo:l.logo!==false,size:{}};n.vstyle=cleanV(l.vstyle,n.sty);for(const k in S.size)n.size[k]=Math.max(.6,Math.min(1.6,+(l.size||{})[k]||1));
    const i=S.looks.findIndex(x=>x.id===n.id);if(i>=0)S.looks[i]=n;else S.looks.push(n);});S.logo=r.logo!==false;if(typeof r.dim==='number')S.dim=r.dim;
  S.theme=['bord','nuit','photo','noir'].includes(r.theme)||S.bgs.some(b=>b.id===r.theme)?r.theme:'bord';
  for(const lg of ['fr','en'])if(r.ver&&r.ver[lg]&&r.ver[lg]!==S.ver[lg])await setVer(lg,r.ver[lg],true);}

/* ---------- journal et compte rendu du culte ---------- */
// tout ce qui se passe le jour même est noté tout seul ; rien n'est envoyé nulle part
const RG=window.regie||null;
let J=null,JKEY='',JLAST='',JDIRTY=false;
const jDay=()=>today();
function jOpen(){const k='ent-journal-'+C.id+'-'+jDay();if(J&&k===JKEY)return;JKEY=k;JLAST='';
  try{J=JSON.parse(localStorage.getItem(k));}catch(e){J=null;}
  if(!J||!Array.isArray(J.ev))J={jour:jDay(),ev:[]};JLAST=J.last||'';}
function jLog(k,d){if(!C.id)return;jOpen();J.ev.push(Object.assign({t:Date.now(),k},d||{}));if(J.ev.length>6000)J.ev.splice(0,500);JDIRTY=true;
  if($('#crDlg.on'))renderCR();}
let JGO=false; // rien n'est noté avant la reprise de la position
function jLive(){if(!JGO||!C.id)return;jOpen();const x=S.live,s=x&&x.g.slides[x.i];
  const key=S.mode?'m:'+S.mode:x?x.g.kind+'|'+x.g.label+'|'+x.i:'';if(key===JLAST)return;if(!JLAST&&!key)return;J.last=JLAST=key;
  if(S.mode)jLog('ecran',{q:S.mode==='black'?'Écran noir':S.mode==='logo'?'Logo':'Compte à rebours',mode:S.mode});
  else if(!x)jLog('ecran',{q:'Écran vidé',mode:'vide'});
  else{const ch=s&&s.kind==='song'&&!s.bi&&s.song&&C.chants[s.song];
    jLog('ecran',{q:labOf(x),kind:s?s.kind:x.g.kind,chant:ch?ch.titre:s&&s.bi?s.title:undefined,verset:s&&s.kind==='verse'?x.g.label:undefined,cherche:!!x.g.searched,m:x.g.item!=null&&C.programme[x.g.item]?C.programme[x.g.item].fr:undefined});}}
function jSave(force){if(!J||(!JDIRTY&&!force))return;JDIRTY=false;
  try{localStorage.setItem(JKEY,JSON.stringify(J));}catch(e){}
  if(RG&&J.ev.some(e=>e.k==='moment'||e.k==='note'))RG.write('Comptes rendus/'+crName(),crHTML()).catch(()=>{});}
const hms=t=>new Date(t).toTimeString().slice(0,8),hmT=t=>new Date(t).toTimeString().slice(0,5);
const dureeT=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?h+' h '+p2(m):m?m+' min'+(s%60&&m<10?' '+p2(s%60):''):s+' s';};
const crName=()=>'Compte rendu '+J.jour+(C.jour&&C.jour!==J.jour?' (culte du '+C.jour+')':'')+'.html';
function crData(){
  const E=J.ev,M=[];let cur=null;
  E.forEach(e=>{if(e.k==='moment'){if(cur){cur.fin=e.t;}cur={n:e.n,prevu:e.prevu,dur:e.dur,t:e.t,fin:null};M.push(cur);}
    if(cur&&(e.k==='ecran'))cur.vu=e.t;});
  const last=E.length?E[E.length-1].t:Date.now();
  if(cur){const f=E.find((e,i)=>e.k==='fin'&&e.t>=cur.t&&!E.slice(i).some(x=>x.k==='ecran'));cur.fin=f?f.t:(S.live&&J.jour===today()?Date.now():Math.max(cur.vu||cur.t,cur.t));cur.encours=!f&&!!S.live;}
  const uniq=a=>{const m=new Map();a.forEach(x=>{if(!m.has(x.q))m.set(x.q,x);});return [...m.values()];};
  return {M,last,
    versets:uniq(E.filter(e=>e.k==='ecran'&&e.verset).map(e=>({q:e.verset,t:e.t,c:e.cherche}))),
    chants:uniq(E.filter(e=>e.k==='ecran'&&e.chant).map(e=>({q:e.chant,t:e.t}))),
    notes:E.filter(e=>e.k==='note'),rates:uniq(E.filter(e=>e.k==='introuvable')),msgs:E.filter(e=>e.k==='message'),
    tech:E.filter(e=>e.k==='incident'||e.k==='fenetre'||e.k==='demarrage')};
}
function crBody(){
  const D=crData(),h=[],li=(a,f)=>'<ul>'+a.map(x=>'<li>'+f(x)+'</li>').join('')+'</ul>',T=t=>'<time>'+hms(t)+'</time> ';
  const a=D.M[0],z=D.M[D.M.length-1];
  if(a){const reel=(z.fin-a.t)/1000,d0=new Date(a.t),pv=a.prevu?mins(a.prevu)*60:null,rt=pv==null?0:d0.getHours()*3600+d0.getMinutes()*60+d0.getSeconds()-pv;
    h.push('<p class="sum">Premier moment envoyé à <b>'+hmT(a.t)+'</b>'+(a.prevu?', prévu à '+a.prevu+(Math.abs(rt)<90?' : à l’heure':Math.abs(rt)<3*3600?' : '+dureeT(Math.abs(rt))+(rt>0?' de retard':' d’avance'):''):'')+'. '+(z.encours?'Culte en cours':'Dernier moment terminé à <b>'+hmT(z.fin)+'</b>')+', soit '+dureeT(reel)+'.</p>');}
  else h.push('<p class="sum">Rien n’a encore été envoyé à l’écran aujourd’hui.</p>');
  h.push('<h2>Notes</h2>'+(D.notes.length?li(D.notes,n=>T(n.t)+esc(n.q)+(n.ctx?' <i>('+esc(n.ctx)+')</i>':'')):'<p class="no">Aucune note.</p>'));
  if(D.M.length)h.push('<h2>Moments</h2><table><tr><th>Moment</th><th>Prévu</th><th>Réel</th><th>Durée prévue</th><th>Durée réelle</th><th>Écart</th></tr>'+D.M.map(m=>{const r=(m.fin-m.t)/1000,e=r-m.dur;
    return '<tr><td>'+esc(m.n)+'</td><td>'+esc(m.prevu||'')+'</td><td>'+hmT(m.t)+'</td><td>'+dureeT(m.dur)+'</td><td>'+dureeT(r)+(m.encours?' (en cours)':'')+'</td><td class="'+(e>60?'ko':'')+'">'+(Math.abs(e)<30?'à l’heure':(e>0?'+ ':'− ')+dureeT(Math.abs(e)))+'</td></tr>';}).join('')+'</table>');
  if(D.chants.length)h.push('<h2>Chants affichés</h2>'+li(D.chants,x=>T(x.t)+esc(x.q)));
  if(D.versets.length)h.push('<h2>Versets affichés</h2>'+li(D.versets,x=>T(x.t)+esc(x.q)+(x.c?' <i>(cherché en direct)</i>':'')));
  if(D.rates.length)h.push('<h2>Recherches sans résultat</h2>'+li(D.rates,x=>T(x.t)+'« '+esc(x.q)+' »'));
  if(D.msgs.length)h.push('<h2>Messages à la scène</h2>'+li(D.msgs,x=>T(x.t)+esc(x.q)));
  h.push('<h2>Technique</h2>'+(D.tech.length?li(D.tech,x=>T(x.t)+(x.k==='incident'?'<b class="ko">Incident</b> ':'')+esc(x.q)):'<p class="no">Rien à signaler.</p>'));
  return h.join('');
}
function crHTML(){
  const K={ecran:'À l’écran',moment:'Moment',note:'Note',message:'Scène',introuvable:'Recherche',incident:'Incident',fenetre:'Écrans',demarrage:'Appli',info:'Info',fin:'Fin'};
  return '<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Compte rendu · '+esc(frDate(J.jour))+'</title><style>body{font:15px/1.5 Georgia,serif;color:#2a1216;max-width:860px;margin:40px auto;padding:0 24px}h1{font-size:28px;font-weight:400;margin:0}h2{font-size:18px;margin:28px 0 6px;color:#6b0f1a}p{margin:6px 0}.sub{color:#80666a}table{border-collapse:collapse;width:100%;font-size:14px}th,td{text-align:left;padding:6px 8px;border-bottom:1px solid #e4d9d2}th{font-weight:400;color:#80666a}time{font:13px Consolas,Menlo,monospace;color:#80666a}ul{margin:0;padding-left:18px}.ko{color:#a3121f}.no{color:#80666a}summary{cursor:pointer;margin-top:28px;color:#6b0f1a;font-size:18px}details li{font-size:13px}</style></head><body><h1>'+esc(C.titre||'Culte')+'</h1><p class="sub">'+esc(frDate(J.jour))+(C.jour&&C.jour!==J.jour?' · culte préparé pour le '+esc(shortDate(C.jour)):'')+' · Régie du culte WCIB'+(RG?' '+esc(RG.version):' · démo')+'</p>'+crBody()+
    '<details><summary>Journal complet ('+J.ev.length+' lignes)</summary><ul>'+J.ev.map(e=>'<li><time>'+hms(e.t)+'</time> '+(K[e.k]||e.k)+' : '+esc(e.k==='moment'?e.n:e.q||'')+'</li>').join('')+'</ul></details></body></html>';}
function note(txt){txt=String(txt||'').trim();if(!txt)return;const x=S.live;jLog('note',{q:txt,ctx:x?labOf(x):''});jSave();toast('Noté à '+hmT(Date.now())+'.');}
function openCR(){
  jOpen();let d=$('#crDlg');
  if(!d){d=document.createElement('div');d.id='crDlg';d.className='dlg';document.body.appendChild(d);d.onclick=e=>{if(e.target===d)d.classList.remove('on');};
    d.innerHTML='<div class="dlg-b crb"><div class="dlg-h"><b>Compte rendu du culte</b><span>Les heures, les moments, les versets et les chants affichés sont notés tout seuls. Ajoute ce que l’appli ne peut pas voir.</span></div><div class="crn"><input id="crIn" placeholder="Noter un problème ou une idée… (Entrée)"><div>'+['Mauvaise diapo affichée','Faute dans le texte','Trop lent','Texte trop petit','Problème de son','Problème d’écran'].map(t=>'<button class="msgp">'+t+'</button>').join('')+'</div></div><div class="crv" id="crV"></div><div class="dlg-f"><button class="btn" id="crDl">Enregistrer le compte rendu</button><button class="btn gold" id="crX">Fermer</button></div></div>';
    $('#crIn').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){note(e.target.value);e.target.value='';}if(e.key==='Escape')d.classList.remove('on');};
    d.querySelectorAll('.msgp').forEach(b=>b.onclick=()=>note(b.textContent));
    $('#crX').onclick=()=>d.classList.remove('on');
    $('#crDl').onclick=async()=>{jSave(true);if(RG){await RG.write('Comptes rendus/'+crName(),crHTML());RG.openFolder('Comptes rendus');toast('Compte rendu enregistré dans Documents, dossier Régie WCIB.');}
      else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([crHTML()],{type:'text/html'}));a.download=crName();a.click();toast('Compte rendu téléchargé.');}};}
  d.classList.add('on');renderCR();setTimeout(()=>$('#crIn').focus(),30);
}
function renderCR(){const v=$('#crV');if(v)v.innerHTML=crBody();}
// petite question dans l'appli (la fenêtre « prompt » n'existe pas dans l'application Windows)
function askText(titre,val){return new Promise(res=>{const d=document.createElement('div');d.className='dlg on';
  d.innerHTML='<div class="dlg-b" style="width:min(460px,92vw)"><div class="dlg-h"><b>'+esc(titre)+'</b></div><div class="crn"><input value="'+esc(val||'')+'"></div><div class="dlg-f"><button class="btn">Annuler</button><button class="btn gold">Valider</button></div></div>';
  document.body.appendChild(d);const i=d.querySelector('input'),[x,o]=d.querySelectorAll('button'),end=v=>{d.remove();res(v);};
  x.onclick=()=>end(null);o.onclick=()=>end(i.value.trim());i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')end(i.value.trim());if(e.key==='Escape')end(null);};i.focus();i.select();});}

function askOk(titre,txt,non,oui){return new Promise(res=>{const d=document.createElement('div');d.className='dlg on';
  d.innerHTML='<div class="dlg-b" style="width:min(460px,92vw)"><div class="dlg-h"><b>'+esc(titre)+'</b><span>'+esc(txt)+'</span></div><div class="dlg-f"><button class="btn">'+esc(oui)+'</button><button class="btn gold">'+esc(non)+'</button></div></div>';
  document.body.appendChild(d);const [o,n]=d.querySelectorAll('button'),end=v=>{d.remove();res(v);};
  o.onclick=()=>end(true);n.onclick=()=>end(false);d.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')end(false);};n.focus();});}

/* ---------- application Windows : fichiers sur l'ordinateur ---------- */
let VMLAST='',VBLAST='',BKLAST='',BKAT=0;
function winSync(){if(!RG||!OWNER)return;
  const q=s=>'"'+String(s).replace(/"/g,'""')+'"',v='﻿Numero,FR,EN\r\n'+POINTS().map(p=>[p.n,q(p.fr),q(p.en)].join(',')).join('\r\n')+'\r\n';
  if(v!==VMLAST){VMLAST=v;RG.write('vMix/points-culte.csv',v).catch(()=>{});}
  const vb=bandeauCsv();if(vb&&vb!==VBLAST){VBLAST=vb;RG.write('vMix/points bandeau.csv',vb).catch(()=>{});}
  if(LASTC&&LASTC!==BKLAST&&Date.now()-BKAT>30e3){BKLAST=LASTC;BKAT=Date.now();packCulte(true).arrayBuffer().then(b=>RG.write('Cultes/Culte '+(C.jour||'sans date')+'.wcib',new Uint8Array(b))).catch(()=>{});}}
async function winSeed(){ // premier démarrage : ouvre le culte livré avec l'installateur
  if(!RG)return;try{const r=await fetch('demarrage.wcib');if(!r.ok)return;await importCulte(new File([await r.blob()],'demarrage.wcib'));}catch(e){console.error(e);}}

/* ---------- un seul onglet écrit à la fois ---------- */
function holdLock(steal){return new Promise(res=>{if(!navigator.locks){res(true);return;}
  navigator.locks.request('regie-entrainement',steal?{steal:true}:{ifAvailable:true},l=>{if(!l){res(false);return;}res(true);return new Promise(()=>{});})
    .catch(()=>{OWNER=false;showTwin();});});}
function showTwin(){let b=$('#twin');if(!b){b=document.createElement('div');b.id='twin';document.body.appendChild(b);}
  b.innerHTML='La régie est ouverte dans un autre onglet. Ici, rien n’est enregistré. <button class="btn sm pri">Utiliser cet onglet</button>';saveSt('Non enregistré',true);
  b.querySelector('button').onclick=async()=>{await holdLock(true);setTimeout(()=>location.reload(),900);};}

async function boot(){
  const demo={id:'demo-0612',c:JSON.parse(JSON.stringify(C)),s:{reviewed:[1,2,3],vRow:2}};
  let rec=null,regl=null;
  try{DB=await dbOpen();
    for(let i=0;i<5&&!OWNER;i++){OWNER=await holdLock();if(!OWNER)await new Promise(r=>setTimeout(r,250));}
    if(!OWNER)showTwin();
    regl=await dbx('kv','readonly',s=>s.get('reglages'));const id=await dbx('kv','readonly',s=>s.get('courant'));
    BX=(await dbx('kv','readonly',s=>s.get('chants')))||{};LASTB=JSON.stringify(BX);BIBC=null;
    if(id)rec=await dbx('cultes','readonly',s=>s.get(id));
    if(!rec)rec=(await allCultes())[0];
    S.polices=((await dbx('kv','readonly',s=>s.get('polices')))||[]).map(p=>Object.assign(p,{url:URL.createObjectURL(p.blob)}));await polTo(document);
    S.bgs=(await dbx('bgs','readonly',s=>s.getAll())).sort((a,b)=>a.at-b.at).map(b=>Object.assign(b,{url:URL.createObjectURL(b.blob)}));
    if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  }catch(e){console.error(e);DB=null;saveSt('Non enregistré',true);toast('Ce navigateur ne permet pas d’enregistrer.');}
  const neuf=!rec;useCulte(rec||demo);await useRegl(regl);if(neuf)await winSeed();
  if(DB&&OWNER&&neuf)await dbx('kv','readwrite',s=>s.put(C.id,'courant')).catch(()=>{});
  if(!loadPos()){const f=S.nav.findIndex(n=>n.chip&&n.g.label.startsWith('Ésaïe 55'));selectNav(f>=0?f:0);}
  renderThemes();render();tick();
  if(S.live)toast('Reprise là où tu en étais.');
  jLog('demarrage',{q:'Appli démarrée'+(S.live?', reprise en cours de culte':'')});JGO=true;jLive();
  await flush();setInterval(()=>{savePos();flush();winSync();},700);setInterval(()=>jSave(),3000);
  const bye=()=>{savePos();flush();jSave(true);};addEventListener('pagehide',bye);document.addEventListener('visibilitychange',()=>{if(document.hidden)bye();});
}

/* ---------- démarrage ---------- */
$('#culteBtn').onclick=openCultes;$('#crBtn').onclick=openCR;
addEventListener('error',e=>{if(e.message&&!/ResizeObserver/.test(e.message))jLog('incident',{q:'Erreur : '+e.message+' ('+String(e.filename||'').split('/').pop()+':'+e.lineno+')'});});
addEventListener('unhandledrejection',e=>jLog('incident',{q:'Erreur : '+String(e.reason&&e.reason.message||e.reason)}));
if(RG){document.title='Régie du culte WCIB';const n=$('#vOu');if(n)n.innerHTML='Le fichier est déjà prêt dans <b>Documents › Régie WCIB › vMix › points bandeau.csv</b> et suit tes corrections.';
  RG.on((k,v)=>{if(k==='note')openCR();if(k==='log')jLog(v.k,{q:v.q});if(k==='toast')toast(v);if(k==='fin'){jLog('fin',{q:'Appli fermée'});PW=RW=null;savePos();jSave(true);flush().finally(()=>RG.bye());}});}
$$('.tab').forEach(t=>t.onclick=()=>showView(t.dataset.v));
$('#q').addEventListener('input',doSearch);$('#q').addEventListener('focus',doSearch);
$('#qc').addEventListener('input',doChant);$('#qc').addEventListener('focus',()=>{$('#drop').classList.remove('on');doChant();});$('#q').addEventListener('focus',()=>$('#dropc').classList.remove('on'));$('#qc').addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==$('#qc'))$('#dropc').classList.remove('on');},120));
$('#q').addEventListener('blur',()=>setTimeout(()=>$('#drop').classList.remove('on'),120));
$('#send').onclick=send; $('#bPrev').onclick=()=>step(-1); $('#bNext').onclick=()=>step(1);
$('#bBlack').onclick=()=>setMode('black'); $('#bLogo').onclick=()=>setMode('logo'); $('#bClear').onclick=()=>{S.live=null;S.mode=null;render();};
// le même bouton ouvre et ferme ; si quelque chose est à l'antenne, on demande avant d'éteindre la salle
$('#openProj').onclick=async()=>{if(!PW||PW.closed)return openProj();
  if((S.live||S.mode)&&!await askOk('Fermer l’écran projecteur ?','Quelque chose est à l’antenne : la salle ne verra plus rien.','Garder ouvert','Fermer'))return;
  if(PW&&!PW.closed)PW.close();};
$('#vPrev').onclick=()=>vStep(-1); $('#vNext').onclick=()=>vStep(1); $('#vOv').onclick=()=>{S.vOn=!S.vOn;vMarque();}; $('#vCsv').onclick=csv;$('#vMod').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)vModele(f);};
/* ---------- versions de la Bible ---------- */
const VERS={fr:[['lsg','Louis Segond 1910',null],['darby','J.N. Darby','bible-darby.js']],en:[['kjv','King James Version',null],['web','World English Bible','bible-web.js']]};
const BASE={fr:BIBLE.fr,en:BIBLE.en}; S.ver={fr:'lsg',en:'kjv'};
const verName=(lg,id)=>(VERS[lg].find(v=>v[0]===id)||[])[1]||'';
const verFoot=()=>verName('fr',S.ver.fr)+' · '+verName('en',S.ver.en);
function loadVer(file,id){return new Promise((ok,ko)=>{if(window.BIBLE_ALT&&BIBLE_ALT[id])return ok();
  const sc=document.createElement('script');sc.src=file;sc.onload=()=>ok();sc.onerror=()=>ko();document.head.appendChild(sc);});}
async function setVer(lg,id,muet){
  const v=VERS[lg].find(x=>x[0]===id);if(!v)return;
  if(v[2]){if(!muet)toast('Chargement de la '+v[1]+'…');try{await loadVer(v[2],id);}catch(e){toast('Impossible de charger la '+v[1]+'.');renderVer();return;}}
  BIBLE[lg]=v[2]?BIBLE_ALT[id]:BASE[lg];S.ver[lg]=id;SR.resetIdx();FIT.clear();
  // les versets déjà affichés passent à la nouvelle version
  const re=g=>{if(!g||g.kind!=='verse')return g;const r=resolveRef(g.label);if(!r.ok)return g;const n=verseGroup(r.vs,g.src);n.item=g.item;n.searched=g.searched;if(g.home)n.home=re(g.home);return n;};
  ['prev','live'].forEach(k=>{const x=S[k];if(x&&x.g.kind==='verse'){const n=re(x.g);S[k]={g:n,i:Math.min(x.i,n.slides.length-1)};}});
  S.hist=S.hist.map(re);
  refreshAll();renderVer();if(!muet)toast((lg==='fr'?'Français : ':'Anglais : ')+v[1]+'.');
}
const SIGLE={lsg:'LSG',darby:'Darby',kjv:'KJV',web:'WEB'};
function renderVer(){
  $('#verSel').innerHTML=['fr','en'].map(lg=>'<label title="'+(lg==='fr'?'Version française':'Version anglaise')+'"><span>'+lg.toUpperCase()+'</span><b>'+SIGLE[S.ver[lg]]+'</b><select data-lg="'+lg+'" aria-label="'+(lg==='fr'?'Version française':'Version anglaise')+'">'+VERS[lg].map(([id,n])=>'<option value="'+id+'"'+(S.ver[lg]===id?' selected':'')+'>'+n+'</option>').join('')+'</select></label>').join('');
  $$('#verSel select').forEach(sel=>sel.onchange=()=>setVer(sel.dataset.lg,sel.value));
  if(RG&&!/Mac/.test(navigator.platform)){const z=$('.dz-b');if(z)z.textContent=z.textContent.replace('Cmd+V','Ctrl+V');}const b=$('#verBar');if(b)b.textContent=''+verFoot()+(RG?' · points vMix : fichier à jour':' · rien n’est envoyé à vMix');
}
renderVer();
bindDrop();
hwBind($('#monPrev')); hwBind($('#monLive')); $('#styBtn').onclick=()=>openStyle();
$('#bCd').onclick=toggleCd; $('#openRet').onclick=()=>{if(RW&&!RW.closed)RW.close();else openRet();};
$('#tPause').onclick=tmPause; $('#tPlus').onclick=()=>{if(S.tm.item==null)return;S.tm.extra+=60;tick();toast('Une minute de plus pour ce moment.');};
$('#tReset').onclick=()=>{if(S.tm.item!=null)tmStart(S.tm.item);};
$('#msgIn').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.value.trim()){setMsg(e.target.value.trim());e.target.value='';e.target.blur();}});
$$('.msgp').forEach(b=>b.onclick=()=>setMsg(b.textContent)); $('#msgClr').onclick=()=>setMsg('');
setMsg('');
boot();
if(document.fonts) document.fonts.ready.then(()=>{FIT.clear();render();renderVmix();});
setTimeout(()=>{const w=warnFonts();if(w)toast(w);},2500);
window.__S=S;

window.REGIE={S,C,SR,DOC:document,TOASTS,resolveRef,verseGroup,goCulte,bib,bibGet,bandeau,vLong,POINTS,refreshAll,render,renderThemes,packCulte,showView,setMsg,
 get GROUPS(){return GROUPS;},get PW(){return PW&&!PW.closed?PW:null;},get RW(){return RW&&!RW.closed?RW:null;},get J(){return J;},get D(){return D;},get JGO(){return JGO;},
 async raz(rec){D=null;document.querySelectorAll('.dlg').forEach(d=>{if(['bibDlg',''].includes(d.id))d.remove();else d.classList.remove('on');});closeSearch();closeChant();
  BX={};BIBC=null;POPEN=false;SGED=null;for(const k in SR.TEAM)delete SR.TEAM[k];setMsg('',true);S.vOn=true;S.looks=[];
  S.bgs=[];if(DB)await dbx('bgs','readwrite',s=>s.clear()).catch(()=>{});
  for(const k in S.size)S.size[k]=1;S.sty=STY0();S.vstyle=VST0();S.theme='bord';S.dim=.35;S.logo=true;
  for(const lg of ['fr','en']){const id=lg==='fr'?'lsg':'kjv';if(S.ver[lg]!==id)await setVer(lg,id,true);}
  await goCulte(rec);FIT.clear();renderThemes();showView('culte');render();document.querySelectorAll('#v-prep,#deroule').forEach(e=>e.scrollTop=0);document.getElementById('toast').classList.remove('on');},
 cultes:allCultes,async culte(id){return (await allCultes()).find(r=>r.id===id);},async oublie(id){if(DB)await dbx('cultes','readwrite',s=>s.delete(id));}};
})();
