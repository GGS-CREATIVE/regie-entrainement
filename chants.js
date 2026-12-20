// Petite bibliothèque d'entraînement : hymnes du domaine public et trois chants inventés.
window.CHANTS=[
['t1','Amazing Grace',1,`Amazing grace, how sweet the sound
That saved a wretch like me!

I once was lost, but now am found,
Was blind, but now I see.

'Twas grace that taught my heart to fear,
And grace my fears relieved;

How precious did that grace appear
The hour I first believed!`],
['t2','À toi la gloire',1,window.CULTE.chants.gloire.texte],
['t3','Holy, Holy, Holy',1,`Holy, holy, holy! Lord God Almighty!
Early in the morning our song shall rise to Thee;

Holy, holy, holy! Merciful and mighty!
God in three Persons, blessed Trinity!`],
['t4','Blessed Assurance',1,`Blessed assurance, Jesus is mine!
Oh, what a foretaste of glory divine!

Heir of salvation, purchase of God,
Born of His Spirit, washed in His blood.

This is my story, this is my song,
Praising my Savior all the day long.

Perfect submission, perfect delight,
Visions of rapture now burst on my sight;

This is my story, this is my song,
Praising my Savior all the day long.`],
['t5','It Is Well with My Soul',1,`When peace, like a river, attendeth my way,
When sorrows like sea billows roll;

Whatever my lot, Thou hast taught me to say,
It is well, it is well with my soul.`],
['t6','Joy to the World',1,`Joy to the world! The Lord is come;
Let earth receive her King;

Let every heart prepare Him room,
And heaven and nature sing.`],
['t7','Les anges dans nos campagnes',1,`Les anges dans nos campagnes
Ont entonné l'hymne des cieux,

Et l'écho de nos montagnes
Redit ce chant mélodieux :

Gloria in excelsis Deo
Gloria in excelsis Deo

Bergers, pour qui cette fête ?
Quel est l'objet de tous ces chants ?

Quel vainqueur, quelle conquête
Mérite ces cris triomphants ?

Gloria in excelsis Deo
Gloria in excelsis Deo`],
['t8','Il est né, le divin Enfant',1,`Il est né, le divin Enfant,
Jouez, hautbois, résonnez, musettes ;

Il est né, le divin Enfant,
Chantons tous son avènement !

Depuis plus de quatre mille ans,
Nous le promettaient les prophètes ;

Depuis plus de quatre mille ans,
Nous attendions cet heureux temps.`],
['t9','Rock of Ages',1,`Rock of Ages, cleft for me,
Let me hide myself in Thee;

Let the water and the blood,
From Thy wounded side which flowed.`],
['t10','When I Survey the Wondrous Cross',1,`When I survey the wondrous cross
On which the Prince of glory died,

My richest gain I count but loss,
And pour contempt on all my pride.`],
['t11','Tu restes fidèle',0,`Tu restes fidèle quand vient la nuit
Ta lampe éclaire encore ma vie

Je n'ai plus peur du lendemain
Tu tiens mes jours entre tes mains

Tu restes fidèle quand vient la nuit
Ta lampe éclaire encore ma vie`],
['t12','Je marche dans ta lumière',0,`Je marche dans ta lumiere
Je marche dans ta vérité

Ta voix me guide sur la terre
Ton amour m'a relevé`,[['change','« lumiere » : il manque sans doute un accent.']]],
['t13','Nous venons devant toi',1,`Nous venons devant toi
D'un seul cœur, d'une seule voix

Nous venons t'adorer
Nous venons nous rassembler`]
].map(([id,t,r,x,q])=>Object.assign({id,t:t.toUpperCase(),x:x.toUpperCase(),r},q?{q}:{}));
