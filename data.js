// Culte d'exemple de l'entraînement. Textes inventés, noms fictifs, hymnes du domaine public.
(function(){
const p2=n=>String(n).padStart(2,'0'),M=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const d=new Date();while(d.getDay())d.setDate(d.getDate()+1);
const jour=d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const GRACE=`Amazing grace, how sweet the sound
That saved a wretch like me!
I once was lost, but now am found,
Was blind, but now I see.

'Twas grace that taught my heart to fear,
And grace my fears relieved;
How precious did that grace appear
The hour I first believed!

Through many dangers, toils and snares,
I have already come;
'Tis grace hath brought me safe thus far,
And grace will lead me home.`;
const GLOIRE=`À toi la gloire, ô Ressuscité !
À toi la victoire pour l'éternité !

Brillant de lumière, l'ange est descendu,
Il roule la pierre du tombeau vaincu.

À toi la gloire, ô Ressuscité !
À toi la victoire pour l'éternité !

Vois-le paraître : c'est lui, c'est Jésus,
Ton Sauveur, ton Maître, oh ! ne doute plus !

À toi la gloire, ô Ressuscité !
À toi la victoire pour l'éternité !

Craindrais-je encore ? Il vit à jamais,
Celui que j'adore, le Prince de paix.

À toi la gloire, ô Ressuscité !
À toi la victoire pour l'éternité !`;
const MERCI=`Merci pour ce matin
Merci pour ta bonté

Nous levons les mains
Nous voulons chanter

Merci pour ce matin
Merci pour ta bonté

Tu nous tiens la main
Tu nous fais marcher`;
window.CULTE={titre:'Culte d’entraînement',jour,date:'Dimanche '+(d.getDate()===1?'1er':d.getDate())+' '+M[d.getMonth()]+' '+d.getFullYear(),
programme:[
 {t:'10:00',fin:'10:05',fr:'Accueil',en:'Welcome',type:'logo'},
 {t:'10:05',fin:'10:10',fr:'Appel à l’adoration',en:'Call to Worship',type:'ref',ref:'Psaume 100:1-5',lg:''},
 {t:'10:10',fin:'10:15',fr:'Hymne',en:'Congregational Hymn',type:'hymn',titreFr:'Quel ami fidèle et tendre',titreEn:'What a Friend We Have in Jesus',
  txFr:`Couplet 1
Quel ami fidèle et tendre
Nous avons en Jésus-Christ,
Toujours prêt à nous entendre,
À répondre à notre cri !

Couplet 2
Quel ami fidèle et tendre
Nous avons en Jésus-Christ,
Toujours prêt à nous comprendre
Quand nous sommes en souci !`,
  txEn:`Couplet 1
What a friend we have in Jesus,
All our sins and griefs to bear!
What a privilege to carry
Everything to God in prayer!

Couplet 2
Have we trials and temptations?
Is there trouble anywhere?
We should never be discouraged,
Take it to the Lord in prayer.`},
 {t:'10:15',fin:'10:35',fr:'Louange & Adoration',en:'Praise & Worship',type:'songs',songs:['grace','gloire','merci']},
 {t:'10:35',fin:'10:39',fr:'Prière 1',en:'Prayer 1',type:'prayer',p:0},
 {t:'10:39',fin:'10:43',fr:'Prière 2',en:'Prayer 2',type:'prayer',p:1},
 {t:'10:43',fin:'10:50',fr:'Témoignages',en:'Testimonies',type:'title'},
 {t:'10:50',fin:'10:57',fr:'Annonces',en:'Announcements',type:'ann'},
 {t:'10:57',fin:'11:05',fr:'Offrandes',en:'Offering',type:'title'},
 {t:'11:05',fin:'11:45',fr:'La Parole',en:'The Word',type:'word',qui:'Pasteur invité'},
 {t:'11:45',fin:'11:50',fr:'Prière de clôture',en:'Closing Prayer',type:'title'}],
prieres:[
 {fr:'Père, merci de nous avoir réunis ce matin. Ouvre nos cœurs à ta Parole.',en:'Father, thank You for bringing us together this morning. Open our hearts to Your Word.',refFr:'Psaume 118:24',refEn:'Psalm 118:24',vFr:'',vEn:''},
 {fr:'Seigneur, fortifie chaque famille de notre assemblée et donne-lui ta paix.',en:'Lord, strengthen every family in our church and give them Your peace.',refFr:'Jean 14:27',refEn:'John 14:27',vFr:'',vEn:''}],
enseignement:[
 {sec:'La foi commence par l’écoute',secEn:'Faith begins with listening'},
 {pt:'La foi vient quand on écoute la Parole. – Romains 10:17 / Josué 1:8',en:'Faith comes when we listen to the Word.'},
 {pt:'Dieu parle à celui qui prend le temps de s’arrêter. – 1 Samuel 3:10 / Psaume 46:11',en:'God speaks to those who take time to stop.'},
 {sec:'Comment la foi grandit',secEn:'How faith grows'},
 {pt:'Elle grandit quand on met la Parole en pratique. – Jacques 1:22 / Matthieu 7:24-25',en:'It grows when we put the Word into practice.'},
 {pt:'Elle grandit dans la prière et la reconnaissance. – Philippiens 4:6-7 / 1 Thessaloniciens 5:16-18',en:'It grows through prayer and thanksgiving.'},
 {pt:'Elle grandit quand on marche avec les autres. – Hébreux 10:24-25 / Proverbes 27:17',en:''},
 {sec:'Ce que la foi produit dans la vie de celui qui choisit de faire confiance à Dieu chaque jour',secEn:'What faith produces'},
 {pt:'La foi donne le courage de faire le premier pas. – Josué 1:9 / Matthieu 14:29',en:'Faith gives the courage to take the first step.'},
 {pt:'La foi garde la paix au milieu de la tempête. – Ésaïe 26:3 / Marc 4:39',en:'Faith keeps its peace in the storm.'},
 {pt:'La foi ne regarde pas seulement ce qui manque aujourd’hui, elle se souvient de tout ce que Dieu a déjà fait et elle avance avec confiance vers ce qu’il a promis de faire demain, pour chaque famille et pour toute l’assemblée. – Hébreux 11:1 / Philippiens 1:6',en:'Faith remembers what God has done and walks towards what He has promised.'}],
annonces:{items:[
 {tFr:'SOIRÉE DE PRIÈRE',tEn:'PRAYER NIGHT',fr:'Nous nous retrouvons vendredi pour une soirée de prière. Venez avec vos sujets.',en:'We meet on Friday for a prayer night. Bring your requests.',keys:[{ic:'date',fr:'Vendredi',en:'Friday'},{ic:'heure',fr:'19h00',en:'7:00 pm'},{ic:'lieu',fr:'Salle principale',en:'Main hall'}]},
 {tFr:'RÉPÉTITON DE LA CHORALE',tEn:'CHOIR REHEARSAL',fr:'La chorale répète samedi après-midi.',en:'The choir rehearses on Saturday afternoon.',keys:[{ic:'date',fr:'Samedi',en:'Saturday'},{ic:'heure',fr:'15h00',en:'3:00 pm'}]},
 {tFr:'REPAS FRATERNEL',tEn:'FELLOWSHIP MEAL',fr:'Chacun apporte un plat à partager après le culte.',en:'Everyone brings a dish to share after the service.',keys:[{ic:'info',fr:'Apporter un plat',en:'Bring a dish'}]},
 {tFr:'COURS DE BAPTÊME',tEn:'BAPTISM CLASS',fr:'Les inscriptions sont ouvertes à l’accueil.',en:'Registration is open at the welcome desk.',keys:[]}],
 close:null},
chants:{grace:{titre:'Amazing Grace',langue:'en',texte:GRACE},gloire:{titre:'À toi la gloire',langue:'fr',texte:GLOIRE},merci:{titre:'Merci pour ce matin',langue:'fr',texte:MERCI}}};
window.CULTE0=JSON.parse(JSON.stringify(window.CULTE));
})();
