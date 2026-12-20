// Documents d'exercice, fabriqués dans le navigateur : ils portent toujours la date du prochain dimanche.
(function(){
const MF=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
const p2=n=>String(n).padStart(2,'0');
const dim=(plus=0)=>{const d=new Date();while(d.getDay())d.setDate(d.getDate()+1);d.setDate(d.getDate()+plus);return d;};
const pt=d=>p2(d.getDate())+'.'+p2(d.getMonth()+1)+'.'+d.getFullYear(),fr=d=>(d.getDate()===1?'1er':d.getDate())+' '+MF[d.getMonth()]+' '+d.getFullYear(),en=d=>d.getDate()+' '+ME[d.getMonth()]+' '+d.getFullYear();
const iso=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
/* --- un vrai .docx, sans compression --- */
const TC=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0;});
const crc=b=>{let c=~0;for(const x of b)c=TC[(c^x)&255]^(c>>>8);return ~c>>>0;};
function zip(F){const E=new TextEncoder(),L=[],D=[];let off=0;
  for(const [n,t] of F){const nb=E.encode(n),b=E.encode(t),c=crc(b);
    const h=(sig,ex)=>{const v=new DataView(new ArrayBuffer(ex?46:30));let o=0;const s=(x,k)=>{k===4?v.setUint32(o,x,true):v.setUint16(o,x,true);o+=k;};
      s(sig,4);if(ex)s(20,2);s(20,2);s(0x800,2);s(0,2);s(0,2);s(0x5A21,2);s(c,4);s(b.length,4);s(b.length,4);s(nb.length,2);s(0,2);if(ex){s(0,2);s(0,2);s(0,2);s(0,4);s(off,4);}return new Uint8Array(v.buffer);};
    const l=h(0x04034b50,false);D.push(h(0x02014b50,true),nb);L.push(l,nb,b);off+=l.length+nb.length+b.length;}
  const ds=D.reduce((a,x)=>a+x.length,0),v=new DataView(new ArrayBuffer(22));v.setUint32(0,0x06054b50,true);v.setUint16(8,F.length,true);v.setUint16(10,F.length,true);v.setUint32(12,ds,true);v.setUint32(16,off,true);
  return [...L,...D,new Uint8Array(v.buffer)];}
const x=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const W='http://schemas.openxmlformats.org/wordprocessingml/2006/main',NS='http://schemas.openxmlformats.org/package/2006/';
const run=(t,b)=>'<w:r>'+(b?'<w:rPr><w:b/></w:rPr>':'')+'<w:t xml:space="preserve">'+x(t)+'</w:t></w:r>';
const P=(t,o={})=>'<w:p><w:pPr>'+(o.puce?'<w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr>':'')+'<w:spacing w:after="120"/></w:pPr>'+run(t,o.gras)+'</w:p>';
const T=(rows)=>'<w:tbl><w:tblPr><w:tblW w:w="9400" w:type="dxa"/><w:tblBorders>'+['top','left','bottom','right','insideH','insideV'].map(k=>'<w:'+k+' w:val="single" w:sz="4" w:space="0" w:color="999999"/>').join('')+'</w:tblBorders></w:tblPr><w:tblGrid>'+[600,4600,1700,1000,1500].map(w=>'<w:gridCol w:w="'+w+'"/>').join('')+'</w:tblGrid>'+rows.map((r,i)=>'<w:tr>'+r.map((c,j)=>'<w:tc><w:tcPr><w:tcW w:w="'+[600,4600,1700,1000,1500][j]+'" w:type="dxa"/></w:tcPr>'+[].concat(c).map(t=>P(t,{gras:!i})).join('')+'</w:tc>').join('')+'</w:tr>').join('')+'</w:tbl>';
const DX='application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const docx=(nom,corps)=>new File(zip([
 ['[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="'+NS+'content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/></Types>'],
 ['_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="'+NS+'relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
 ['word/_rels/document.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="'+NS+'relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/></Relationships>'],
 ['word/numbering.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:numbering xmlns:w="'+W+'"><w:abstractNum w:abstractNumId="0"><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="720" w:hanging="360"/></w:pPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>'],
 ['word/document.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="'+W+'"><w:body>'+corps+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1100" w:right="1200" w:bottom="1100" w:left="1200" w:header="600" w:footer="600" w:gutter="0"/></w:sectPr></w:body></w:document>']]),nom,{type:DX});
/* --- contenus --- */
const ENS=['LA PRIÈRE QUI TIENT DANS LA DURÉE',
 'La prière commence par un cœur sincère. – Psaume 51:19 / Matthieu 6:6',
 'Elle s’appuie sur ce que Dieu a déjà dit. – 1 Jean 5:14-15 / Ésaïe 55:11',
 'CE QUI GARDE LA PRIÈRE VIVANTE',
 'Se lever tôt pour chercher Dieu. – Marc 1:35 / Psaume 5:4',
 'S’humilier et revenir à lui. – 2 Croniques 7:14 / Jacques 4:10',
 'Prier ensemble, d’un même cœur. – Actes 1:14 / Matthieu 18:19-20',
 'À lire debout avec toute l’assemblée – Psaume 100:4',
 'CE QUE DIEU FAIT QUAND ON PRIE',
 'Il donne sa paix. – Philippiens 4:6-7 / Jean 14:27',
 'Il ouvre une route là où il n’y en avait pas. – Ésaïe 43:19 / Actes 12:5-7'];
const ENSEN=['PRAYER THAT LASTS',
 'Prayer begins with a sincere heart. – Psalm 51:17 / Matthew 6:6',
 'It stands on what God has already said. – 1 John 5:14-15 / Isaiah 55:11',
 'WHAT KEEPS PRAYER ALIVE',
 'Rise early to seek God. – Mark 1:35 / Psalm 5:3',
 'Humble yourself and return to Him. – 2 Chronicles 7:14 / James 4:10',
 'Pray together with one heart. – Acts 1:14 / Matthew 18:19-20',
 'WHAT GOD DOES WHEN WE PRAY',
 'He gives His peace. – Philippians 4:6-7 / John 14:27',
 'He opens a way where there was none. – Isaiah 43:19 / Acts 12:5-7'];
const titre=l=>l===l.toUpperCase();
const img=(nom,fn)=>new Promise(ok=>{const c=document.createElement('canvas');c.width=1920;c.height=1080;fn(c.getContext('2d'));c.toBlob(b=>ok(new File([b],nom,{type:'image/png'})),'image/png');});
const D={
 prog:{titre:'Programme',nom:()=>'Programme du culte '+pt(dim())+'.docx',f(){return docx(this.nom(),P('SUNDAY SERVICE / CULTE DU DIMANCHE',{gras:1})+T([
  ['N°','Activité','Heure','Durée','Responsable'],
  ['1','Opening Prayer / Prière d’ouverture','10:00 – 10:05','5 min','Équipe de prière'],
  ['2','Call to Worship / Appel à l’adoration : Psaume 95:1-3','10:05 – 10:10','5 min',''],
  ['3','Hymn / Hymne : Thine Be the Glory // À toi la gloire','10:10 – 10:15','5 min',''],
  ['4','Praise & Worship / Louange & Adoration','10:15 – 10:40','25 min','Chorale'],
  ['5',['Prayer 1 : Father, we thank You for the week You have given us.','Prière 1 : Père, nous te remercions pour la semaine que tu nous as donnée.'],'10:40 – 10:45','5 min',''],
  ['6','Announcements / Annonces','10:45 – 10:52','7 min','Accueil'],
  ['7','Offering / Offrandes','10:52 – 11:00','8 min',''],
  ['8','The Word / La Parole','11:00 – 11:45','45 min','Pasteur invité'],
  ['9','Closing Prayer / Prière de clôture','11:45 – 11:50','5 min','']]));}},
 ens:{titre:'Enseignement français',nom:()=>'Enseignement du dimanche '+fr(dim())+'.docx',f(){return docx(this.nom(),ENS.map(l=>P(l,{gras:titre(l)})).join(''));}},
 ensen:{titre:'Enseignement anglais',nom:()=>'Teaching Sunday '+en(dim())+'.docx',f(){return docx(this.nom(),ENSEN.map(l=>P(l,{gras:titre(l)})).join(''));}},
 ann:{titre:'Annonces',nom:()=>'Annonces du dimanche '+pt(dim())+'.docx',f(){return docx(this.nom(),[
  'JOURNÉE PORTES OUVERTES ! Samedi prochain, l’église ouvre ses portes au quartier de 10h00 à 16h00. Invitez vos voisins.',
  'COLLECTE DE VÊTEMENTS ! Déposez vos vêtements chauds à l’accueil chaque dimanche avant le culte.',
  'RÉUNION DES JEUNES ! Les jeunes se retrouvent vendredi à 18h30 pour un temps de partage.',
  'OPEN DAY! Next Saturday the church opens its doors to the neighbourhood from 10:00 am to 4:00 pm. Invite your neighbours.',
  'CLOTHES DRIVE! Leave your warm clothes at the welcome desk every Sunday before the service.',
  'YOUTH MEETING! The youth will meet on Friday at 6:30 pm for a time of sharing.'].map(l=>P(l,{puce:1})).join(''));}},
 pri:{titre:'Prières',nom:()=>'Prières du culte '+pt(dim())+'.docx',f(){return docx(this.nom(),[
  'Prière 1 : Père, nous prions pour les malades de notre assemblée, donne-leur la force. Psaume 103:2-3',
  'Prière 2 : Seigneur, ouvre des portes de travail à ceux qui cherchent. Psaume 90:17',
  'Prayer 1: Father, we pray for the sick in our church, give them strength. Psalm 103:2-3',
  'Prayer 2: Lord, open doors of employment for those who are searching. Psalm 90:17'].map(l=>P(l)).join(''));}},
 hym:{titre:'Hymne',nom:()=>'Hymne À toi la gloire.docx',f(){return docx(this.nom(),['FRANÇAIS :','Couplet 1','Brillant de lumière, l’ange est descendu,','Il roule la pierre du tombeau vaincu.','','Refrain','À toi la gloire, ô Ressuscité !','À toi la victoire pour l’éternité !','','Couplet 2','Vois-le paraître : c’est lui, c’est Jésus,','Ton Sauveur, ton Maître, oh ! ne doute plus !','','ENGLISH :','Verse 1','Angels in bright raiment rolled the stone away,','Kept the folded grave clothes where Thy body lay.','','Chorus','Thine be the glory, risen, conquering Son;','Endless is the victory Thou o’er death hast won.','','Verse 2','Lo! Jesus meets us, risen from the tomb;','Lovingly He greets us, scatters fear and gloom.'].map(l=>P(l)).join(''));}},
 plus:{titre:'Programme d’une autre semaine',date:()=>iso(dim(21)),nom:()=>'Programme du culte '+pt(dim(21))+'.docx',f(){return docx(this.nom(),T([
  ['N°','Activité','Heure','Durée','Responsable'],['1','Opening Prayer / Prière d’ouverture','09:30 – 09:40','10 min',''],['2','Praise & Worship / Louange & Adoration','09:40 – 10:10','30 min',''],['3','The Word / La Parole','10:10 – 11:00','50 min','Pasteur invité'],['4','Closing Prayer / Prière de clôture','11:00 – 11:05','5 min','']]));}},
 note:{titre:'Liste de courses (pas pour le culte)',nom:()=>'Liste pour le repas.docx',f(){return docx(this.nom(),['Du pain pour quarante personnes','Trois sacs de riz','Des assiettes et des serviettes','Demander la clé de la cuisine'].map(l=>P(l)).join(''));}},
 fond:{titre:'Photo de fond',nom:()=>'Photo de fond.png',f(){return img(this.nom(),c=>{let g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#1c3a5e');g.addColorStop(.55,'#d98e5f');g.addColorStop(1,'#2b1a2c');c.fillStyle=g;c.fillRect(0,0,1920,1080);c.fillStyle='#ffe9c4';c.beginPath();c.arc(1350,560,90,0,7);c.fill();
   [['#4a3550',640,130,.004],['#33243d',760,110,.006],['#1b1224',880,90,.008]].forEach(([k,y,a,f])=>{c.fillStyle=k;c.beginPath();c.moveTo(0,1080);for(let x=0;x<=1920;x+=8)c.lineTo(x,y+Math.sin(x*f+y)*a*.6+Math.sin(x*f*2.7)*a*.3);c.lineTo(1920,1080);c.fill();});});}},
 visuel:{titre:'Visuel d’annonce',nom:()=>'Visuel soirée de prière.png',f(){return img(this.nom(),c=>{c.fillStyle='#F3E6C6';c.fillRect(0,0,1920,1080);c.fillStyle='#5E0B15';c.fillRect(0,0,1920,40);c.fillRect(0,1040,1920,40);c.textAlign='center';c.font='400 150px Fraunces,Georgia,serif';c.fillText('Soirée de prière',960,480);c.font='italic 300 84px Fraunces,Georgia,serif';c.fillStyle='#8E1220';c.fillText('Prayer night',960,610);c.font='500 64px "IBM Plex Sans",Arial,sans-serif';c.fillStyle='#5E0B15';c.fillText('Vendredi · 19h00',960,800);});}},
 wa:{titre:'Message WhatsApp de la chorale',copie:`[18:32, 12/10/2026] Chorale: Bonsoir l'équipe 🙏
Worship
Chant 1 : Amazing Grace

Amazing grace, how sweet the sound
That saved a wretch like me!

I once was lost, but now am found,
Was blind, but now I see.

Chant 2 : Chaque matin
[Couplet]
Chaque matin tu es là
Chaque matin tu m'attends

[Refrain]
Je veux chanter ta joie
Je veux chanter longtemps (x2)

Offrande
Chant 3 : Tout vient de toi

Tout vient de toi, tout est à toi
Reçois l'offrande de nos mains

Tu as donné bien plus que nous
Tu donnes encore demain`},
 waens:{titre:'Points reçus par message',copie:`GARDER LA JOIE
La joie vient de la présence de Dieu. – Psaume 16:11
Elle nous donne de la force. – Néhémie 8:10
Elle se partage avec les autres. – Romains 12:15`}};
window.DOCS={D,dim,iso,async fichier(k,R){if(k==='wcib'){const b=R.packCulte(true);return new File([b],'Culte '+R.C.jour+'.wcib');}return D[k].f();}};
})();
