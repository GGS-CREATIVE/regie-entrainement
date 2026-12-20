// Livres, abréviations, lecture des références et recherche tolérante
(function(){
const B=[
// [fr, en, abréviations…]
['Genèse','Genesis','gen','ge','gn'],['Exode','Exodus','ex','exo','exod'],['Lévitique','Leviticus','lev','lv','le'],
['Nombres','Numbers','nb','nom','num','nu'],['Deutéronome','Deuteronomy','deut','dt','deu'],['Josué','Joshua','jos','josh'],
['Juges','Judges','jug','jg','judg','jdg'],['Ruth','Ruth','rt','ru'],['1 Samuel','1 Samuel','1sam','1s','1sa','1 sm'],
['2 Samuel','2 Samuel','2sam','2s','2sa'],['1 Rois','1 Kings','1r','1ro','1rois','1kgs','1ki','1kings'],
['2 Rois','2 Kings','2r','2ro','2rois','2kgs','2ki','2kings'],['1 Chroniques','1 Chronicles','1ch','1chr','1chron'],
['2 Chroniques','2 Chronicles','2ch','2chr','2chron'],['Esdras','Ezra','esd','ezr'],['Néhémie','Nehemiah','neh','ne'],
['Esther','Esther','est','esth'],['Job','Job','jb'],['Psaumes','Psalms','ps','psa','psaume','psalm','pss','psm'],
['Proverbes','Proverbs','pr','prov','pro','prv'],['Ecclésiaste','Ecclesiastes','ecc','eccl','qo','ec'],
['Cantique des Cantiques','Song of Solomon','ct','cant','cantique','song','sng','sos'],['Ésaïe','Isaiah','es','esa','is','isa','esaie'],
['Jérémie','Jeremiah','jer','jr','je'],['Lamentations','Lamentations','lam','la'],['Ézéchiel','Ezekiel','ez','eze','ezek','ezech'],
['Daniel','Daniel','dan','dn','da'],['Osée','Hosea','os','hos','ho'],['Joël','Joel','jl','joe'],['Amos','Amos','am'],
['Abdias','Obadiah','ab','abd','obad','ob'],['Jonas','Jonah','jon','jnh'],['Michée','Micah','mi','mic','mich'],
['Nahum','Nahum','na','nah'],['Habacuc','Habakkuk','ha','hab'],['Sophonie','Zephaniah','so','soph','zeph','zep'],
['Aggée','Haggai','ag','agg','hag'],['Zacharie','Zechariah','za','zac','zach','zech','zec'],['Malachie','Malachi','mal','ml'],
['Matthieu','Matthew','mt','mat','matt'],['Marc','Mark','mc','mr','mrk','mk'],['Luc','Luke','lc','lu','lk','luk'],
['Jean','John','jn','jhn','joh','jean'],['Actes','Acts','ac','act','actes'],['Romains','Romans','rm','ro','rom'],
['1 Corinthiens','1 Corinthians','1co','1cor','1corinthiens'],['2 Corinthiens','2 Corinthians','2co','2cor'],
['Galates','Galatians','ga','gal'],['Éphésiens','Ephesians','ep','eph','ephes'],['Philippiens','Philippians','ph','phil','php'],
['Colossiens','Colossians','col','cl'],['1 Thessaloniciens','1 Thessalonians','1th','1thes','1thess'],
['2 Thessaloniciens','2 Thessalonians','2th','2thes','2thess'],['1 Timothée','1 Timothy','1tm','1ti','1tim'],
['2 Timothée','2 Timothy','2tm','2ti','2tim'],['Tite','Titus','tt','tit'],['Philémon','Philemon','phm','philem','phlm'],
['Hébreux','Hebrews','he','heb','hb'],['Jacques','James','jc','jac','jas','jm'],['1 Pierre','1 Peter','1p','1pi','1pe','1pet','1pt'],
['2 Pierre','2 Peter','2p','2pi','2pe','2pet','2pt'],['1 Jean','1 John','1jn','1j','1jean','1jhn'],['2 Jean','2 John','2jn','2j'],
['3 Jean','3 John','3jn','3j'],['Jude','Jude','jud','jd'],['Apocalypse','Revelation','ap','apo','apoc','rev','re','revelations','rv']
];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’']/g,"'");
const key=s=>norm(s).replace(/[^a-z0-9]/g,'');
// abréviations ajoutées par l'équipe (démo : « 1 Cort » ajoutée après la correction)
const TEAM={};
const ALIAS={};   // clé -> [index livre]
function addAlias(k,i){k=key(k);if(!k)return;(ALIAS[k]=ALIAS[k]||[]);if(!ALIAS[k].includes(i))ALIAS[k].push(i);}
B.forEach((b,i)=>{b.forEach(a=>addAlias(a,i));});
// popularité, pour départager « jo 3 »
const POP=[42,18,44,39,45,22,0,19,40,57];
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array(n+1).fill(0).map((_,j)=>j);
 for(let i=1;i<=m;i++){let c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]==b[j-1]?0:1));p=c;}return p[n];}

// livres candidats pour un nom tapé
function findBooks(raw){
  const k=key(raw); if(!k) return {list:[],how:''};
  if(TEAM[k]!==undefined) return {list:[TEAM[k]],how:'team'};
  if(ALIAS[k]) return {list:ALIAS[k].slice(),how:'exact'};
  const num=(k.match(/^[123]/)||[''])[0];
  // préfixe d'un nom complet ou d'une abréviation
  const pre=new Set();
  Object.keys(ALIAS).forEach(a=>{ if(a.startsWith(k)&&k.length>=2) ALIAS[a].forEach(i=>pre.add(i)); });
  if(pre.size){const l=[...pre].sort((x,y)=>rank(x)-rank(y));return {list:l,how:l.length>1?'ambigu':'prefix'};}
  // faute de frappe : distance d'édition sur les noms
  let best=[];B.forEach((b,i)=>{b.forEach(a=>{const ak=key(a);if(num&&ak[0]!==num)return;
    const d=lev(k,ak.slice(0,Math.max(k.length,ak.length>k.length+2?k.length+1:ak.length)));
    const lim=k.length<=3?1:k.length<=6?2:3; if(d<=lim) best.push([d,i]);});});
  best.sort((a,b)=>a[0]-b[0]||rank(a[1])-rank(b[1]));
  const seen=[];best.forEach(([d,i])=>{if(!seen.includes(i))seen.push(i);});
  return {list:seen,how:seen.length?'typo':''};
}
function rank(i){const p=POP.indexOf(i);return p<0?100+i:p;}

// nombre de versets FR/EN et décalage des Psaumes (titres numérotés en français)
function psOffset(b,c){ if(b!==18) return 0; const f=BIBLE.fr[b][c-1],e=BIBLE.en[b][c-1]; if(!f||!e) return 0; return Math.max(0,f.length-e.length); }

// lit « Jean 3:16 », « 1 Cort. 2:14 », « Ps 119:97-100 », « 1 Tm 4:13 et 15 », « jhon 3 16 »
const RX=/^\s*([123]\s*)?([a-zA-ZÀ-ÿ’'.]+(?:\s+(?:des|of)\s+[a-zA-ZÀ-ÿ]+)?)\.?\s*(\d+)?(?:\s*[:.,\s]\s*(\d+))?(?:\s*[-–]\s*(\d+))?((?:\s*(?:et|and|,)\s*\d+)*)\s*[;.]?\s*$/;
function parseRef(q, lang){
  // « 14-16, 18-20 » ou « 14-16 et 18-20 » : la suite devient une liste de versets
  q=q.replace(/(,|\bet|\band)\s*(\d+)\s*[-–]\s*(\d+)/g,(m,s,a,z)=>+z>+a&&z-a<60?s+' '+Array.from({length:z-a+1},(_,i)=>+a+i).join(', '):m);
  const m=q.replace(/\s+/g,' ').match(RX); if(!m) return null;
  const bookTxt=(m[1]||'').replace(/\s/g,'')+m[2].replace(/\.$/,'');
  const fb=findBooks(bookTxt); if(!fb.list.length) return {books:[],typed:bookTxt};
  const ch=m[3]?+m[3]:null, v1=m[4]?+m[4]:null, v2=m[5]?+m[5]:null;
  const extra=(m[6]||'').match(/\d+/g)||[];
  const tk=key(bookTxt), b0=fb.list[0];
  const en=lang==='en'||['psalm','psalms','psa','pss','psm'].includes(tk)||(tk===key(B[b0][1])&&tk!==key(B[b0][0]));
  return {books:fb.list,how:fb.how,typed:bookTxt,ch,v1,v2,extra:extra.map(Number),enNum:!!en};
}
// construit le passage : liste de versets {b,c,vf,ve}
function passage(b,ch,v1,v2,extra,enNum){ extra=extra||[];
  const fr=BIBLE.fr[b],en=BIBLE.en[b]; if(!fr||!fr[ch-1]) return null;
  const off=psOffset(b,ch);
  let list=[];
  const n=fr[ch-1].length;
  if(!v1){ for(let v=1+off;v<=n;v++) list.push(v); }
  else { let a=v1,z=v2||v1; if(enNum){a+=off;z+=off;} for(let v=a;v<=Math.min(z,n);v++) list.push(v);
    extra.forEach(x=>{const y=enNum?x+off:x; if(y<=n&&!list.includes(y)) list.push(y);}); }
  if(!list.length) return null;
  return list.map(vf=>({b,c:ch,vf,ve:vf-off,fr:fr[ch-1][vf-1],en:(en[ch-1]||[])[vf-off-1]||''}));
}
function label(b,ch,a,z,lang,extra){const n=lang==='fr'?B[b][0]:B[b][1];if(!a)return n+' '+ch;let s=n+' '+ch+':'+a+(z&&z!==a?'-'+z:'');(extra||[]).forEach(x=>s+=lang==='fr'?' et '+x:', '+x);return s;}
function refLabels(vs){ if(!vs||!vs.length) return null;
  const mk=(lang,k)=>{ const n=lang==='fr'?B[vs[0].b][0]:B[vs[0].b][1]; const nums=vs.map(v=>v[k]);
    const groups=[];nums.forEach(x=>{const g=groups[groups.length-1]; if(g&&x===g[1]+1) g[1]=x; else groups.push([x,x]);});
    return n+' '+vs[0].c+':'+groups.map(g=>g[0]===g[1]?g[0]:g[0]+'-'+g[1]).join(', ').replace(/, ([^,]+)$/,lang==='fr'?' et $1':', $1'); };
  return {fr:mk('fr','vf'),en:mk('en','ve')}; }
// recherche dans le texte (mots), français et anglais
let IDX=null;
function buildIdx(){ IDX=[]; BIBLE.fr.forEach((bk,b)=>bk.forEach((ch,c)=>ch.forEach((t,v)=>{
  const off=psOffset(b,c+1); const e=(BIBLE.en[b][c]||[])[v-off]||'';
  IDX.push([b,c+1,v+1,' '+norm(t).replace(/[^a-z0-9 ]/g,' ')+' ',' '+norm(e).replace(/[^a-z0-9 ]/g,' ')+' ']);})));}
function textSearch(q,max){
  if(!IDX) buildIdx();
  const stop=new Set(['le','la','les','de','des','du','un','une','et','a','au','the','of','and','to','in','que','qui','il','he','it','que','en','est']);
  const words=norm(q).replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>1&&!stop.has(w));
  if(!words.length) return [];
  const stems=words.map(w=>w.length>4?w.slice(0,w.length-(w.length>6?2:1)):w);
  const res=[];
  for(const r of IDX){ let sf=0,se=0;
    for(const s of stems){ if(r[3].includes(' '+s)) sf++; if(r[4].includes(' '+s)) se++; }
    const sc=Math.max(sf,se); if(sc>=Math.max(1,stems.length-1)){
      // bonus phrase exacte
      const ph=' '+norm(q).replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim(); const bonus=(r[3].includes(ph)||r[4].includes(ph))?5:(r[3].includes(' '+words.join(' '))?2:0);
      res.push([sc+bonus+(sc===stems.length?2:0),r]); }
  }
  res.sort((a,b)=>b[0]-a[0]);
  return res.slice(0,max||8).map(([s,r])=>{const vs=passage(r[0],r[1],r[2]);return {vs,score:s,words:stems};});
}

/* ---------- références dites à voix haute : « première aux Corinthiens chapitre treize versets quatre à sept » ---------- */
const U={zero:0,un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,onze:11,douze:12,treize:13,quatorze:14,quinze:15,seize:16,
  one:1,two:2,three:3,four:4,five:5,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19};
const TENS={vingt:20,vingts:20,trente:30,quarante:40,cinquante:50,soixante:60,septante:70,huitante:80,nonante:90,twenty:20,thirty:30,forty:40,fourty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
const ORD={premier:1,premiere:1,'1er':1,'1ere':1,'1re':1,first:1,'1st':1,i:1,deuxieme:2,second:2,seconde:2,'2e':2,'2eme':2,'2nd':2,'2nde':2,ii:2,troisieme:3,third:3,'3e':3,'3eme':3,'3rd':3,iii:3};
const FRW=new Set(['vingt','vingts','trente','quarante','cinquante','soixante','septante','huitante','nonante']);
// nombres en lettres -> chiffres ; « trois seize » reste deux nombres, « cent dix-neuf » n'en fait qu'un
function nums(T){const o=[];for(let i=0;i<T.length;){const t=T[i];
  if(/^\d+$/.test(t)){o.push({n:+t,d:1});i++;continue;}
  let v=null,j=i;
  const h=t==='cent'||t==='hundred'?1:(T[i+1]==='hundred'||T[i+1]==='cent')&&(t==='one'||t==='a'||t==='un')?2:0;
  if(h){v=100;j=i+h;if(T[j]==='and'&&(U[T[j+1]]!==undefined||TENS[T[j+1]]))j++;}
  const a=T[j];
  if(a==='quatre'&&/^vingts?$/.test(T[j+1]||'')){v=(v||0)+80;j+=2;const x=U[T[j]];if(x>=1&&x<=16&&x!==undefined){v+=x;j++;if(x===10&&U[T[j]]>=7&&U[T[j]]<=9)v+=U[T[j++]];}}
  else if(TENS[a]){let b=TENS[a];j++;v=(v||0)+b;const et=T[j]==='et'&&(T[j+1]==='un'||T[j+1]==='une'||b===60&&T[j+1]==='onze')?1:0,x=U[T[j+et]];
    if(x>=1&&(x<=9||b===60&&FRW.has(a)&&x<=16)){v+=x;j+=et+1;if(x===10&&b===60&&U[T[j]]>=7&&U[T[j]]<=9)v+=U[T[j++]];}}
  else if(U[a]!==undefined&&(v===null||U[a]>0)){const x=U[a];v=(v||0)+x;j++;if(x===10&&a==='dix'&&U[T[j]]>=7&&U[T[j]]<=9)v+=U[T[j++]];}
  if(v!==null&&j>i){o.push({n:v});i=j;}else{o.push(t);i++;}}
  return o;}
// noms entiers seulement, plus quelques façons de dire ou d'entendre
const SAY=[];{const add=(s,i,en)=>SAY.push([norm(s).replace(/[^a-z0-9]+/g,' ').trim().split(' '),i,en]);
  B.forEach((b,i)=>{const f=b[0].replace(/^[123] /,''),e=b[1].replace(/^[123] /,'');add(f,i,0);if(e!==f)add(e,i,1);});
  const ix=n=>B.findIndex(b=>b[0]===n);
  [['psaume','Psaumes'],['proverbe','Proverbes'],['acte','Actes'],['cantique','Cantique des Cantiques'],['cantiques des cantiques','Cantique des Cantiques'],['acte des apotres','Actes'],['actes des apotres','Actes'],['mathieu','Matthieu'],['esaie','Ésaïe'],['isaie','Ésaïe'],['isaïe','Ésaïe'],['romain','Romains'],['galate','Galates'],['hebreu','Hébreux'],['ephesien','Éphésiens'],['philippien','Philippiens'],['filipiens','Philippiens'],['colossien','Colossiens'],['habakuk','Habacuc'],['rute','Ruth'],['ose','Osée'],['oze','Osée'],['esra','Esdras'],['job','Job'],['jobe','Job'],['tit','Tite'],['mark','Marc'],['agee','Aggée'],['ecclesiastes','Ecclésiaste'],['nombre','Nombres'],['juge','Juges'],['lamentation','Lamentations'],['revelations','Apocalypse',1],['psalm','Psaumes',1],['proverb','Proverbes',1],['song of songs','Cantique des Cantiques',1]].forEach(([s,n,e])=>add(s,ix(n),e||0));
  [['corinthien',[45,46]],['thessalonicien',[51,52]],['timothe',[53,54]],['chronique',[12,13]],['roi',[10,11]]].forEach(([s,l])=>l.forEach(i=>add(s,i,0)));
  SAY.sort((a,b)=>b[0].length-a[0].length);}
const MOU=new Set('le la les l du de des d au aux a livre livres lettre epitre evangile selon saint st chapitre chapitres chapter chapters book of the letter epistle to paul apotre in dans partir from'.split(' '));
const VS=new Set('verset versets verse verses v vs vers'.split(' ')),JUSQ=new Set('a au jusqu jusque to through until till'.split(' ')),ET=new Set('et and puis'.split(' '));
const isN=x=>x&&typeof x==='object';
// ce que le micro croit entendre : « somme 91 », « Esailles 55 », « J'en 3 16 », « correntien »
const phon=w=>w.replace(/^ps/,'s').replace(/ph/g,'f').replace(/th/g,'t').replace(/(ch|sch|sh)/g,'S').replace(/qu|q|ck|k/g,'k').replace(/c(?=[eiy])/g,'s').replace(/c/g,'k').replace(/g(?=[eiy])/g,'j').replace(/h/g,'')
  .replace(/eau|au/g,'o').replace(/(ean|en|an|em|am)(?![aeiouynm])/g,'A').replace(/(ien)(?![aeiouynm])/g,'iE').replace(/(ain|ein|in|un|im|yn)(?![aeiouynm])/g,'E').replace(/ill?e?s?$/,'i').replace(/ai|ei|ay/g,'e').replace(/y/g,'i').replace(/z/g,'s').replace(/(.)\1+/g,'$1').replace(/(?<=..)(es|e|s|t|d|x|r)$/,'');
let PH=null;
function oreille(T,i,o){if(!PH)PH=SAY.map(([w,b,en])=>[phon(w.join('')),b,en,w.length]);let best=null;
  for(let n=1;n<=3;n++){const W=T.slice(i,i+n);if(W.length<n||W.some(x=>typeof x!=='string'))break;if(n>1&&(MOU.has(W[0])||VS.has(W[n-1])||/^chap/.test(W[n-1])))continue;
    let q=i+n;while(typeof T[q]==='string'&&(MOU.has(T[q])||VS.has(T[q])))q++;if(!isN(T[q]))continue;
    const k=phon(W.join(''));if(k.length<2||MOU.has(W.join(''))||VS.has(W.join('')))continue;
    for(const [p,b,en] of PH){const m=Math.max(p.length,k.length),d=lev(k,p)/m,num=+(B[b][0].match(/^[123]/)||[0])[0];if(d>(o&&num===o?.5:m<=3?0:m<=4?.25:.34))continue;const c=d-(o&&num===o?.12:0)+(num&&num!==o?.1:0);
      if(!best||c<best.c-1e-9)best={len:n,d:1,c,l:[[b,en]]};else if(Math.abs(c-best.c)<1e-9&&n===best.len)best.l.push([b,en]);}}
  return best;}
function spoken(txt,strict){
  let s=norm(String(txt).replace(/\b(?=[IVXL]{2,})(X{0,3}L?X{0,3})(IX|IV|V?I{0,3})\b/g,(m)=>{const V={I:1,V:5,X:10,L:50};let t=0;for(let i=0;i<m.length;i++)t+=V[m[i]]<(V[m[i+1]]||0)?-V[m[i]]:V[m[i]];return t?' '+t+' ':m;}))
    .replace(/\b(2|deux|de)[\s.]*th?[a-z]{0,2}r+[eo]n?om(es?)?\b/g,'deuteronome').replace(/\b[jg][ea]a?n[\s-]?v(ier|erc?s?e?t?)\b/g,'jean verset').replace(/\bverce\b/g,'verset').replace(/\bchapitres?,?\s+(en|an|hein|in)\s+(?=vers)/g,'chapitre 1 ').replace(/\bchapitres?,?\s+(inver[sc]e?r?s?|traversee?s?|versets?)\b/g,'chapitre 1 verset').replace(/\bcapitain\b/g,'chapitre 1').replace(/\bvers(er|ez|es?|ets?)?\s+(ses|ces|c'est)\b|\bvers(er|ez|ait|ay)\b|\bvarset\b/g,'verset').replace(/\bchap(y|i|itr|itres?|ilre|etre)\b/g,'chapitre').replace(/\bgen\b/g,'jean').replace(/(\d)\s*h\s*(\d)/g,'$1 $2').replace(/(\d)\s*[-–—]\s*(?=\d)/g,'$1 a ').replace(/[:;,.!?«»"()'’\-–—]/g,' ');
  const T0=nums(s.split(/\s+/).filter(Boolean)),T=[];
  // « 40 et 1 verset 13 » = 41
  for(let i=0;i<T0.length;i++){const a=T0[i],b=T0[i+2];if(isN(a)&&a.n>=20&&a.n%10===0&&T0[i+1]==='et'&&isN(b)&&b.n===1&&VS.has(T0[i+3])){T.push({n:a.n+1});i+=2;}else T.push(a);}
  const R=[],pris=new Set();let vu=0;
  const at=(i,fl)=>{let best=null;for(const [w,b,en] of SAY){let ok=true,d=0;for(let k=0;k<w.length&&ok;k++){const t=T[i+k];if(typeof t!=='string'){ok=false;break;}if(t!==w[k]){const e=fl&&w[k].length>=5&&t.length>=4?lev(t,w[k]):9;if(e<=(w[k].length>=8?2:1))d+=e;else ok=false;}}
    if(ok&&(!best||d<best.d||d===best.d&&w.length===best.len))best=best&&best.d===d&&best.len===w.length?{...best,l:[...best.l,[b,en]]}:{len:w.length,d,l:[[b,en]]};if(best&&!best.d&&w.length<best.len)break;}return best;};
  for(let i=0;i<T.length;i++){
    if(isN(T[i]))continue;let m=at(i,false);if(!m&&!strict&&i>=vu){let j=i-1;while(j>=0&&i-j<5&&typeof T[j]==='string'&&ORD[T[j]]===undefined&&MOU.has(T[j]))j--;const t=T[j],o=j<0||pris.has(j)?0:isN(t)?(t.n<=3?t.n:0):ORD[t]||0;if(!MOU.has(T[i])&&!VS.has(T[i])&&ORD[T[i]]===undefined)m=oreille(T,i,o);}if(!m)m=at(i,true);if(!m)continue;
    // « 1 », « premier livre des », « deuxième épître de Paul aux »
    let j=i-1,o=0;while(j>=0&&i-j<8&&typeof T[j]==='string'&&ORD[T[j]]===undefined&&MOU.has(T[j]))j--;
    if(j>=0&&!pris.has(j)){const t=T[j];o=isN(t)?(t.n<=3?t.n:0):ORD[t]||0;}
    const numd=x=>+(B[x][0].match(/^[123]/)||[0])[0];
    let L=m.l,avec=L.filter(x=>numd(x[0])===o),sans=L.filter(x=>!numd(x[0]));
    if(o&&avec.length)L=avec;else{o=0;if(sans.length)L=sans;}
    const en=L.every(x=>x[1]);L=[...new Set(L.map(x=>x[0]))];
    const deb=o?j:i;let k=i+m.len;const saute=(F)=>{const z=k;while(typeof T[k]==='string'&&F.has(T[k]))k++;return k>z;};
    // « Timothée de 13 » = deux treize ; « Nahum en verset 7 » = un
    if(!strict&&(T[k]==='de'||T[k]==='d')&&isN(T[k+1])&&!isN(T[k+2]))T[k]={n:2};else if(!strict&&/^(en|hein|an|ans)$/.test(T[k]||'')&&(VS.has(T[k+1])||isN(T[k+1])&&!isN(T[k+2])&&!VS.has(T[k+2])))T[k]={n:1};
    saute(MOU);let dv=saute(VS);saute(MOU);
    if(!isN(T[k]))continue;
    let dev0=false,ch=T[k].n;pris.add(k);k++;let v1=null,v2=null,ex=[];
    const libre=()=>{ // ce nombre ouvre-t-il la référence suivante (« et 1 Jean ») ?
      if(!isN(T[k])||T[k].n>3)return isN(T[k]);let q=k+1;while(typeof T[q]==='string'&&MOU.has(T[q])&&q-k<7)q++;return !(typeof T[q]==='string'&&(at(q,false)||{l:[]}).l.some(x=>numd(x[0])===T[k].n));};
    const NC=b=>BIBLE.fr[b].length,NV=(b,c)=>(BIBLE.fr[b][c-1]||[]).length;
    if(L.every(b=>NC(b)===1)&&(dv||!(()=>{let q=k;while(typeof T[q]==='string'&&(VS.has(T[q])||MOU.has(T[q])))q++;return isN(T[q]);})())){v1=ch;ch=1;if(v1===1&&!dv)v1=null;}
    else if(dv&&!strict&&!isN(T[k])&&!VS.has(T[k])){v1=ch;ch=1;dev0=true;}
    else{const r=k;if(T[k]==='et'){let q=k+1;while(MOU.has(T[q]))q++;if(VS.has(T[q]))k++;}saute(MOU);saute(VS);saute(MOU);if(libre()){v1=T[k].n;pris.add(k);k++;}else k=r;}
    // « Jean 316 » : le micro colle souvent chapitre et verset
    let alt=[],dev=dev0;const va=(c,v)=>L.some(x=>c>=1&&c<=NC(x)&&v>=1&&v<=NV(x,c));
    if(!strict&&ch===100&&v1!==null&&!va(ch,v1)&&va(5,v1)){ch=5;dev=true;} // « cinq verset » s'entend « cent verset »
    if(v1===null&&L.every(b=>ch>NC(b))){const t=String(ch),O=[];for(let c=1;c<t.length;c++)if(t[c]!=='0'&&va(+t.slice(0,c),+t.slice(c)))O.push([+t.slice(0,c),+t.slice(c)]);
      if(!strict&&ch>100&&ch<200&&va(5,ch-100))O.push([5,ch-100]);if(!strict&&O.length)for(const [a,b] of [[1,ch],[Math.floor(ch/10),20+ch%10]])if(ch<100&&ch%10&&va(a,b)&&!O.some(x=>x[0]===a&&x[1]===b))O.push([a,b]);if(O.length){[ch,v1]=O[0];alt=O.slice(1,4);}}
    if(!strict&&v1!==null&&!va(ch,v1)){const w={30:13,40:14,50:15,60:16,100:5}[v1];if(w&&va(ch,w)){v1=w;dev=true;}} // treize / trente
    if(v1!==null)for(let g=0;g<30;g++){const r=k;if(v2===null&&!ex.length){if(saute(JUSQ)){saute(MOU);saute(JUSQ);saute(VS);if(libre()&&T[k].n>v1){v2=T[k].n;pris.add(k);k++;continue;}}}k=r;
      if(saute(ET)){saute(MOU);saute(VS);}if(libre()&&T[k].n>(ex.length?ex[ex.length-1]:v2||v1)&&(k>r||true)){if(v2===null&&!ex.length&&k>r&&T[k].n===v1+1)v2=T[k].n;else ex.push(T[k].n);pris.add(k);k++;continue;}k=r;break;}
    const bon=L.filter(b=>ch>=1&&ch<=NC(b)&&(v1===null||v1<=NV(b,ch)));
    if(strict&&(T.slice(0,deb).some(x=>isN(x)||!MOU.has(x))||k<T.length))return [];
    if(bon.length)R.push({books:bon,how:bon.length>1?'ambigu':m.d||dev?'voix~':'voix',alt:alt.filter(([c,v])=>c<=NC(bon[0])&&v<=NV(bon[0],c)),typed:'',ch,v1,v2,extra:ex,enNum:en});
    else R.push({books:[],faux:B[L[0]][0]+' '+ch+(v1?':'+v1:'')});
    i=k-1;}
  // « verset 21 » tout seul : dans le chapitre affiché
  if(!R.length){const r=T.filter(x=>isN(x)||!MOU.has(x));if(r.length>1&&VS.has(r[0])&&isN(r[1])&&(r.length===2||r.length===4&&JUSQ.has(r[2])&&isN(r[3])))return [{seul:r[1].n+(r[3]?'-'+r[3].n:'')}];
    const q=T.filter(x=>isN(x)||!MOU.has(x)||x==='a'||x==='au');if(q.length>=4&&VS.has(q[0])&&isN(q[1])&&JUSQ.has(q[2])){const y=q.slice(3).find(isN);if(y)return [{seul:q[1].n+'-'+y.n}];}}
  return R;}

window.Search={spoken,B,norm,key,findBooks,parseRef,passage,refLabels,textSearch,TEAM,addTeam:(k,i)=>{TEAM[key(k)]=i;},psOffset,resetIdx:()=>{IDX=null;}};
})();
