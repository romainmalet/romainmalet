/* Langue du site : français si le navigateur est en français, espagnol s'il est en espagnol, anglais sinon.
   Choix manuel avec le petit menu FR / EN / ES (retenu pour les visites suivantes), ou ?lang=fr / en / es dans l'adresse.
   Les textes sont traduits ici, une fois pour toutes : le français du site reste la source. */
(function(){
var L="fr";
try{var q=/[?&]lang=(fr|en|es)\b/.exec(location.search);if(q){L=q[1];localStorage.setItem("rm_lang",L)}else{var s=localStorage.getItem("rm_lang");if(s==="fr"||s==="en"||s==="es")L=s;else{var nl=(navigator.languages&&navigator.languages[0])||navigator.language||"fr";L=/^fr\b/i.test(nl)?"fr":/^es\b/i.test(nl)?"es":"en"}}}catch(e){}
window.L=L;document.documentElement.lang=L;
/* changement de langue sans flash : la page s'efface, se recharge masquée, puis réapparaît au même endroit */
window.setLang=function(l){try{localStorage.setItem("rm_lang",l);sessionStorage.setItem("rm_sw",String(window.scrollY||0))}catch(e){}var H=document.documentElement;H.classList.add("lgout");
  setTimeout(function(){try{var u=new URL(location.href);u.searchParams.delete("lang");if(u.href===location.href)location.reload();else location.replace(u.href)}catch(e){location.reload()}},200)};
(function(){var H=document.documentElement;if(!H.classList.contains("lgsw"))return;var y=0;try{y=+sessionStorage.getItem("rm_sw")||0;sessionStorage.removeItem("rm_sw")}catch(e){}
  function rev(){if(y){try{window.scrollTo({top:y,left:0,behavior:"instant"})}catch(e){window.scrollTo(0,y)}}requestAnimationFrame(function(){H.classList.add("lgin");H.classList.remove("lgsw");setTimeout(function(){H.classList.remove("lgin")},600)})}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(rev,90)});else setTimeout(rev,90);setTimeout(function(){H.classList.remove("lgsw")},2500)})();

/* Choix de la langue : un bouton qui affiche la langue en cours ; chaque toucher passe à la suivante (FR → EN → ES → FR) */
var ORD=["fr","en","es"],NX=ORD[(ORD.indexOf(L)+1)%3],NAMES={fr:"Version française",en:"English version",es:"Versión en español"};
function addSwitch(){var r=document.querySelector("header .right");if(!r||r.querySelector(".lgb"))return;var bt=document.createElement("button");bt.type="button";bt.className="lgb";bt.textContent=L.toUpperCase();bt.setAttribute("aria-label",NAMES[NX]);bt.setAttribute("title",NAMES[NX]);r.insertBefore(bt,r.firstChild);var nv=document.getElementById("n");if(nv&&!nv.querySelector(".nl")){var d=document.createElement("div");d.className="nl";ORD.forEach(function(c){var b=document.createElement("button");b.type="button";b.textContent=c.toUpperCase();b.setAttribute("aria-label",NAMES[c]);if(c===L)b.className="on";b.onclick=function(e){e.stopPropagation();if(c!==L)window.setLang(c)};d.appendChild(b)});nv.appendChild(d)}}
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest(".lgb");if(t){e.preventDefault();window.setLang(NX)}});
addSwitch();
window.T=function(s){return s};
if(L==="fr")return;

var DEN={
/* Titre, menus, accueil */
"Romain Malet — Photographe de nature et animalier | Pyrénées, Capcir":"Romain Malet — Nature and wildlife photographer | Pyrenees, Capcir",
"Portfolio":"Portfolio","Boutique":"Shop","À propos":"About","Contact":"Contact","Matériel":"Gear","Mes tirages d'art":"My fine art prints","Sans maîtrise,":"Without mastery,","le matériel n'est rien":"gear is nothing","Imprimante professionnelle au format A2 pour des tirages d'art de qualité galerie. Ses encres pigmentaires offrent des noirs profonds et une précision colorimétrique exceptionnelle.":"Professional A2 printer for gallery-quality art prints. Its pigment inks deliver deep blacks and exceptional colour accuracy.","La lunette de vision thermique Hawkeye GTGUARD Ai 15 est vraiment pratique sur le terrain, surtout à l'aube dans la pénombre, et pour éviter de déranger les animaux.":"Hawkeye GTGUARD Ai 15 thermal imaging goggles are really practical in the field, especially in the early morning twilight, and for avoiding disturbing animals.","Une bonne paire de jumelles 10x42 étanches, idéale pour les affûts. Un peu lourdes et encombrantes, je les garde à la hanche grâce à mon harnais Cotton Carrier, toujours à portée de main.":"A good pair of waterproof 10x42 binoculars, ideal for hides. A little heavy and bulky, I keep them on my hip with my Cotton Carrier harness, always within reach.","Sans aucun doute l'achat le plus pratique pour la randonnée, je ne peux plus m'en passer : j'ai les mains libres, avec un accès rapide à mon appareil photo et à mes jumelles sur la hanche.":"No doubt, the most practical purchase for hiking, I can no longer do without it, having my hands free with quick access to my camera and binoculars on my hip.","J'ai choisi l'équerre en L LEOFOTO car c'est la même marque que mon trépied, que j'apprécie beaucoup. J'avais déjà un trépied de cette marque et je ne vois pas pourquoi payer plus cher. J'apprécie aussi la sangle à fixation rapide.":"I chose the L-Bracket LEOFOTO, because it's the same brand as my tripod, which I really like. I already owned a tripod and I don't see why I should pay more. I also appreciate the quick-release strap.","Rotule hybride photo et vidéo, très légère et très pratique pour les panoramas. Je l'utilise avec mon trépied LEOFOTO.":"A hybrid photo and video head, very light and very practical for panoramas. I use it with my Leofoto tripod.","Trépied en carbone d'environ 900 g, idéal pour les sorties légères. Compact et léger, il se glisse facilement dans le sac pour les longues marches, tout en offrant la stabilité nécessaire à la photo de paysage.":"Carbon tripod weighing around 900 g, ideal for light outings. Compact and lightweight, it slips easily into the pack for long walks while still providing the stability needed for landscape photography.","Mon sac de randonnée pour la photo de paysage, ultra léger : environ 1 kg à vide. Il offre un accès par le dos à un petit ICU, ainsi qu'un grand compartiment principal, idéal pour les sorties en bivouac.":"My ultralight hiking pack for landscape photography, weighing around 1 kg empty. It offers back access to a small ICU, plus a large main compartment, ideal for bivouac outings.","Excellent trépied, robuste, avec un très bon rapport poids/stabilité. Polyvalent pour la photo comme pour la vidéo, avec niveau à bulle intégré. Je mesure 1,82 m et, une fois déplié, l'appareil se trouve parfaitement à hauteur d'yeux sans que j'aie à me pencher.":"Excellent, sturdy tripod with a very good weight-to-stability ratio. Versatile for both photo and video, with a built-in level. I'm 1.82m tall, and once unfolded, the camera is perfectly level with my eye without me having to bend over.","Le sac de 33 L est la version mini du Tilopa. Sa taille est idéale pour les voyages, les courtes sorties ou les escapades improvisées. Une excellente solution avec l'ICU Small Pro : avec le matériel OM System, il n'y a aucun problème de place.":"The 33L pack is the mini version of the Tilopa. It's the ideal size for travel, short outings, or spontaneous trips. An excellent solution when used with the ICU Small Pro; with OM System gear, there's no problem with space.","Sac de trekking 100 L":"100L trekking pack","Mon sac de 100 L est parfait pour les longues randonnées et l'observation de la faune. Rien de mieux qu'un vrai sac de trekking pour les charges lourdes. J'adore sa grande ouverture frontale, qui donne un accès facile au compartiment intérieur avec mon matériel photo.":"My 100L pack is perfect for long hikes and wildlife observation. There's nothing better than a proper trekking pack for heavy loads. I love the large front opening of this pack for easy access to the inner compartment with my camera gear.","Sac à dos f-stop":"f-stop backpack","Excellent sac à dos principal, successeur de mon Shimoda Action X. J'adorais la modularité du Shimoda, mais j'ai été déçu par la durabilité de la mousse et de la boucle de ceinture ; je préfère le confort du f-stop.":"Excellent main backpack, successor to my Shimoda Action X. I loved the modularity of the Shimoda, but was disappointed by the durability of the foam and the belt clip; I prefer the comfort of the FSTOP.","Bientôt dans mon sac : je vais prochainement l'acquérir.":"Coming soon to my bag: I'm getting it shortly.","Mon objectif préféré pour les portraits ou les photos prises en camping dans une très faible lumière. Équivalent d'un 90 mm f/1.2 plein format, il offre une belle agilité en basse lumière et, surtout, le plus beau bokeh de l'écosystème OM System.":"My favorite lens for portraits or photos taken while camping in very low light. Equivalent to a full-frame 90mm f/1.2, it offers good agility in low light and, above all, the most beautiful bokeh in the OM System ecosystem.","L'équivalent plein format d'un 80-300 mm f/4. Compact, léger (moins de 400 g) et à ouverture constante, c'est le complément idéal du 12-40 mm : à eux deux, ils couvrent de 24 à 300 mm pour mes sorties de randonnée légères.":"A full-frame equivalent of an 80-300mm f/4. Compact, lightweight (under 400g) and with a constant aperture, it's the ideal companion to the 12-40mm: together they cover 24 to 300mm for my lightweight hiking outings.","L'équivalent plein format d'un 24-80 mm f/2.8. Idéal pour les paysages et un peu d'astrophotographie, parfait pour les sorties légères en montagne, l'objectif polyvalent par excellence. J'adore son format compact associé à la stabilisation de l'OM-1 : le combo parfait pour se passer de trépied.":"A full-frame equivalent of a 24-80mm f/2.8. Ideal for landscapes and some astrophotography, perfect for lightweight mountain outings, the ultimate all-purpose lens. I love its compact size combined with the OM1's image stabilization – the perfect tripod-free combo","Un objectif PRO à ouverture constante de F4.5. Un choix évident en terrain montagneux. Une focale de 300 à 800 mm (équivalent plein format) et, grâce au téléconvertisseur 1,2x intégré, jusqu'à 1000 mm, le tout pour seulement 1,8 kg. Idéal pour les sorties en terrain accidenté et la randonnée, je l'adore.":"A constant F4.5 PRO lens. An obvious choice in mountainous terrain. A focal length of 300 to 800mm (FF equivalent) and with a built-in 1.2x teleconverter offering 1000mm, all for only 1.8kg. Ideal for rugged outings and hiking, I love it.","Je suis passé du Canon R5 à l'OM-1, principalement pour son poids et son encombrement. Passionné de montagne, le poids de mon matériel est crucial pour les longues approches. Avec la meilleure stabilisation du marché, je peux laisser le trépied à la maison et profiter de la vue.":"I switched from the Canon R5 to the OM-1, mainly because of its weight and bulk. As a passionate mountaineer, the weight of my gear is crucial for long approaches. With the best stabilization on the market, I can leave the tripod at home and enjoy the view.","Boîtier":"Camera body","Objectif":"Lens","Trépied":"Tripod","Accessoire":"Accessory","Photo à ajouter":"Photo to add","Description du matériel.":"Gear description.","Les outils qui m'accompagnent sur le terrain.":"The tools that come with me in the field.","Boîtiers":"Camera bodies","Objectifs":"Lenses","Trépieds & supports":"Tripods & supports","Accessoires":"Accessories","À compléter":"To be completed","Modèle et usage":"Model and use","Focale et usage":"Focal length and use","Menu":"Menu","Panier":"Cart","Rechercher":"Search","Fermer le filtre":"Clear filter","Accueil":"Home",
"Animalier":"Wildlife","Montagne":"Mountains","Marin":"Sea","Astrophotographie":"Astrophotography","Urbain":"Urban",
"Nature Photographie":"Nature Photography","Coucher de soleil sur les montagnes":"Sunset over the mountains",
"Fermer":"Close","Précédente":"Previous","Suivante":"Next","Tous droits réservés":"All rights reserved","Faire défiler vers le bas":"Scroll down",
/* Titres des photos */
"Pic du Madrès, coucher de soleil rose":"Pic du Madrès, pink sunset",
"Cerf dans la forêt, vallée de la Lladure":"Red deer in the forest, Lladure valley",
"Lac des Bouillouses, brouillard hivernal":"Lac des Bouillouses, winter fog",
"Chevrette dans les herbes hautes":"Roe doe in tall grass",
"Voie lactée, Les Angles":"Milky Way, Les Angles",
"Cambre d'Aze, lever de soleil rouge":"Cambre d'Aze, red sunrise",
"Chevreuil mâle en lisière de forêt":"Roe buck at the forest edge",
"Flamant rose en vol, coucher de soleil":"Flamingo in flight at sunset",
"Forêt enneigée du Capcir, Cambre d'Aze dans la brume":"Snowy Capcir forest, Cambre d'Aze in the mist",
"Barcelone, lever de soleil sur la Torre Glòries":"Barcelona, sunrise over the Torre Glòries",
"Jeune cerf élaphe, portrait en forêt":"Young red deer, forest portrait",
"Chapelle romane de La Llagonne":"Romanesque chapel of La Llagonne",
"Voie lactée, horizon orange":"Milky Way, orange horizon",
"Port de plaisance, mâts de voiliers au coucher du soleil":"Marina, sailboat masts at sunset",
"Refuge des Bouillouses dans la brume":"Bouillouses mountain hut in the mist",
"Lac de Matemale, coucher de soleil":"Lac de Matemale, sunset",
"Les Angles, lever de soleil sur la crête":"Les Angles, sunrise over the ridge",
"Goéland leucophée en vol":"Yellow-legged gull in flight",
"Cerdagne, aube rose sur les Pyrénées":"Cerdagne, pink dawn over the Pyrenees",
"Chemin du Soula, tempête de neige":"Chemin du Soula, snowstorm",
"Bages et le massif du Canigou enneigé":"Bages and the snow-capped Canigou massif",
"Envol de flamants roses":"Flamingos taking flight",
"Deux flamants roses en lumière dorée":"Two flamingos in golden light",
"Barcelone, skyline au lever du soleil":"Barcelona, skyline at sunrise",
"Lac des Bouillouses, pose longue et nuages":"Lac des Bouillouses, long exposure and clouds",
"Bec-croisé des sapins sur une cime de pin":"Red crossbill on a pine treetop",
"Lynx, portrait en ambiance sombre":"Lynx, dark mood portrait",
"Groupe de cervidés en marche, lumière hivernale":"Herd of deer on the move, winter light",
"Ibiza, Portinatx, ciel rose et phare":"Ibiza, Portinatx, pink sky and lighthouse",
"Ibiza, Portinatx, coucher de soleil sur les falaises":"Ibiza, Portinatx, sunset over the cliffs",
"Cambre d'Aze, coucher de soleil et cumulus":"Cambre d'Aze, sunset and cumulus clouds",
"Pissenlit, graines en gros plan":"Dandelion seeds, close-up",
"Lune de jour dans le ciel bleu":"Daytime moon in a blue sky",
"Bec-croisé des sapins sur une branche enneigée":"Red crossbill on a snowy branch",
"Corbeau en vol, pins en noir et blanc":"Raven in flight, pines in black and white",
"Croissant de lune, ciel nocturne":"Crescent moon, night sky",
"Barcelone, vue aérienne de la Sagrada Família":"Barcelona, aerial view of the Sagrada Família",
"Lac de Balcère, brume matinale":"Lac de Balcère, morning mist",
"Forêt de Matemale dans la brume, noir et blanc":"Matemale forest in the mist, black and white",
"Barcelone, lever de soleil sur la Méditerranée":"Barcelona, sunrise over the Mediterranean",
"Gruissan, lever de soleil effet aquarelle":"Gruissan, watercolour sunrise",
"Gruissan, barque de pêche au lever du soleil":"Gruissan, fishing boat at sunrise",
"Lune gibbeuse, Les Angles":"Gibbous moon, Les Angles",
"Barcelone, cheminées de Sant Adrià au lever du soleil":"Barcelona, Sant Adrià chimneys at sunrise",
"Vautour fauve en vol":"Griffon vulture in flight",
"Grande aigrette en vol":"Great egret in flight",
"Jeune cervidé, regard de face en forêt":"Young deer looking straight ahead in the forest",
"Lac des Bouillouses et sommets enneigés":"Lac des Bouillouses and snowy peaks",
"Deux chevreuils dans la brume matinale":"Two roe deer in the morning mist",
"Jeune cerf élaphe de profil":"Young red deer in profile",
"Circaète Jean-le-Blanc en vol":"Short-toed snake eagle in flight",
"Mésange noire en vol":"Coal tit in flight",
"Venturon montagnard en contre-jour":"Citril finch, backlit",
"Passereau sur une branche, lumière rose":"Songbird on a branch, pink light",
"Chevreuil mâle et ses bois dans la prairie":"Roe buck and his antlers in the meadow",
"Chevreuil mâle, regard de face":"Roe buck looking straight ahead",
"Chevreuil dans la forêt du Capcir":"Roe deer in the Capcir forest",
"Lune, premier quartier":"Moon, first quarter",
/* À propos */
"Portrait du photographe Romain Malet en capuche camouflage":"Portrait of photographer Romain Malet in a camouflage hood",
"“La vie n'a de sens que si elle est partagée,":"“Life only has meaning when it is shared,",
"Alors vivons l'instant et partageons‑le”":"So let's live the moment and share it”",
"Mon approche":"My approach",
"« On m'affirme souvent, que la qualité principale d'un photographe animalier doit être la patience. Cette qualité nécessaire ne faisant pas partie de mon arbres de compétences, J'y réponds que la passion y est plus importante.":"« People often tell me that the main quality of a wildlife photographer must be patience. Since this necessary quality isn't part of my skill set, I reply that passion matters more.",
"Il faut prendre conscience qu'en se promenant dans la nature, on a parfois l'impression de se sentir seul au monde. Mais si on prend le temps de s'arrêter, de s'immobiliser quelques minutes, alors le moment devient propice aux rencontres. Les animaux de toutes espèces, effrayés par les humains, sortent de leurs terriers, de leurs nids ou de leurs cachettes.":"You have to realise that when you walk in nature, you sometimes feel alone in the world. But if you take the time to stop and stay still for a few minutes, the moment becomes right for encounters. Animals of every species, frightened by humans, come out of their burrows, their nests or their hiding places.",
"La photographie de nature a une influence apaisante, on peut appeler cette pratique ; la photothérapie. Apprendre à vivre l'instant présent, apprendre à respirer, prendre le temps de la contemplation.":"Nature photography has a soothing influence; you could call this practice phototherapy. Learning to live in the present moment, learning to breathe, taking time to contemplate.",
"À l’ère des réseaux sociaux et à la surenchère de l'exceptionnel, certains photographes ont perdu de vue l’essentiel de la Photographie. Le plus important n’étant pas la photo en soi, mais plutôt l'expérience intimement vécue.":"In the age of social media and the race for the exceptional, some photographers have lost sight of what truly matters in Photography. The most important thing is not the photo itself, but the experience lived deeply.",
"Quant à la révolution de l'intelligence artificielle qui fait tant débat, elle est peut-être capable de transformer ou de créer une photo, mais elle ne pourra jamais remplacer l'émerveillement ressenti face à un lever de soleil »":"As for the artificial intelligence revolution that sparks so much debate, it may be able to transform or create a photo, but it will never replace the wonder you feel in front of a sunrise »",
"Le Capcir":"The Capcir","Ouvrir le Capcir sur OpenStreetMap":"Open the Capcir on OpenStreetMap",
"Carte du Capcir : Les Angles, Formiguères, Matemale, lac de Matemale":"Map of the Capcir: Les Angles, Formiguères, Matemale, Lac de Matemale",
"Les photographes qui m’inspirent":"Photographers who inspire me",
/* Contact */
"Me contacter":"Get in touch",
"Un projet, une question, un tirage ? Écris-moi, je réponds dès que possible.":"A project, a question, a print? Write to me and I'll reply as soon as possible.",
"Nom":"Name","E-mail":"Email","Sujet":"Subject","Message":"Message","Ne pas remplir":"Leave empty","Vérification :":"Check:","Envoyer":"Send",
"Merci, message envoyé.":"Thanks, message sent.",
"La vérification est incorrecte, réessaie.":"The check is incorrect, please try again.",
"Merci de compléter correctement les champs en rouge.":"Please fill in the fields in red correctly.",
"Un instant… relis ton message puis renvoie-le.":"One moment… read your message again, then resend it.",
"Trop de liens dans le message : merci d'en mettre 2 au maximum.":"Too many links in the message: please include 2 at most.",
"Merci de patienter une minute avant un nouvel envoi.":"Please wait a minute before sending again.",
"Envoi en cours…":"Sending…",
"Merci, ton message est bien envoyé. Je te réponds dès que possible.":"Thanks, your message has been sent. I'll get back to you as soon as possible.",
/* Boutique */
"Tirages d'art et fichiers numériques. Choisis tes photos et un format pour chacune, ajoute-les au panier, puis règle le tout en une fois : le paiement se fait en toute sécurité avec Stripe.":"Fine art prints and digital files. Choose your photos and a size for each, add them to your cart, then pay for everything at once: payment is handled securely by Stripe.",
"Paiement sécurisé par Stripe · Carte bancaire, Apple Pay, Google Pay":"Secure payment by Stripe · Card, Apple Pay, Google Pay",
"Une question sur une commande ?":"A question about an order?","Écris-moi":"Write to me",
"Tirage A4 (21 × 29,7 cm)":"A4 print (21 × 29.7 cm)","Tirage A3 (29,7 × 42 cm)":"A3 print (29.7 × 42 cm)","Tirage A2 (42 × 59,4 cm)":"A2 print (42 × 59.4 cm)",
"Téléchargement HD (haute définition)":"HD download (high resolution)","↓ Fichier HD":"↓ HD file",
"Sur devis":"On quote","Sur demande":"On request","Format":"Size",
"Ton panier est vide.":"Your cart is empty.","Voir la boutique":"Visit the shop","Moins":"Fewer","Plus":"More","Retirer":"Remove","Total":"Total",
"Livraison incluse UE pour les tirages.":"EU delivery included for prints.","Payer":"Pay","Continuer mes achats":"Continue shopping",
"Ajouter au panier":"Add to cart","Acheter":"Buy","Demander":"Request",
"Voir la photo":"View the photo","Voir en situation":"View in a room",
"Photo générée par IA · dimensions d’impression approximatives":"AI-generated image · approximate print dimensions",
"livraison incluse UE":"EU delivery included","envoyé par e-mail après ta demande":"sent by email after your request",
"« Je suis d'ici », en occitan":"“I'm from here”, in Occitan",
"Merci pour ta commande !":"Thank you for your order!","Tu vas recevoir un e-mail de confirmation de Stripe.":"You will receive a confirmation email from Stripe."
};
var DES={
"Romain Malet — Photographe de nature et animalier | Pyrénées, Capcir":"Romain Malet — Fotógrafo de naturaleza y fauna | Pirineos, Capcir",
"Portfolio":"Portafolio","Boutique":"Tienda","À propos":"Sobre mí","Contact":"Contacto","Matériel":"Equipo","Mes tirages d'art":"Mis impresiones de arte","Sans maîtrise,":"Sin dominio,","le matériel n'est rien":"el equipo no es nada","Imprimante professionnelle au format A2 pour des tirages d'art de qualité galerie. Ses encres pigmentaires offrent des noirs profonds et une précision colorimétrique exceptionnelle.":"Impresora profesional de formato A2 para impresiones artísticas de calidad de galería. Sus tintas pigmentadas ofrecen negros profundos y una precisión cromática excepcional.","La lunette de vision thermique Hawkeye GTGUARD Ai 15 est vraiment pratique sur le terrain, surtout à l'aube dans la pénombre, et pour éviter de déranger les animaux.":"Las gafas de visión térmica Hawkeye GTGUARD Ai 15 son muy prácticas sobre el terreno, sobre todo al amanecer con poca luz, y para evitar molestar a los animales.","Une bonne paire de jumelles 10x42 étanches, idéale pour les affûts. Un peu lourdes et encombrantes, je les garde à la hanche grâce à mon harnais Cotton Carrier, toujours à portée de main.":"Unos buenos prismáticos 10x42 estancos, ideales para hides. Algo pesados y voluminosos, los llevo en la cadera con mi arnés Cotton Carrier, siempre al alcance.","Sans aucun doute l'achat le plus pratique pour la randonnée, je ne peux plus m'en passer : j'ai les mains libres, avec un accès rapide à mon appareil photo et à mes jumelles sur la hanche.":"Sin duda, la compra más práctica para el senderismo; ya no puedo prescindir de él: tengo las manos libres y acceso rápido a mi cámara y a mis prismáticos en la cadera.","J'ai choisi l'équerre en L LEOFOTO car c'est la même marque que mon trépied, que j'apprécie beaucoup. J'avais déjà un trépied de cette marque et je ne vois pas pourquoi payer plus cher. J'apprécie aussi la sangle à fixation rapide.":"Elegí la placa en L de LEOFOTO porque es la misma marca que mi trípode, que me gusta mucho. Ya tenía un trípode de esta marca y no veo por qué pagar más. También aprecio la correa de liberación rápida.","Rotule hybride photo et vidéo, très légère et très pratique pour les panoramas. Je l'utilise avec mon trépied LEOFOTO.":"Rótula híbrida para foto y vídeo, muy ligera y muy práctica para panorámicas. La uso con mi trípode Leofoto.","Trépied en carbone d'environ 900 g, idéal pour les sorties légères. Compact et léger, il se glisse facilement dans le sac pour les longues marches, tout en offrant la stabilité nécessaire à la photo de paysage.":"Trípode de carbono de unos 900 g, ideal para salidas ligeras. Compacto y ligero, se guarda fácilmente en la mochila para las caminatas largas, sin renunciar a la estabilidad que necesita la fotografía de paisaje.","Mon sac de randonnée pour la photo de paysage, ultra léger : environ 1 kg à vide. Il offre un accès par le dos à un petit ICU, ainsi qu'un grand compartiment principal, idéal pour les sorties en bivouac.":"Mi mochila de senderismo para fotografía de paisaje, ultraligera: alrededor de 1 kg en vacío. Ofrece acceso por la espalda a una pequeña ICU, además de un gran compartimento principal, ideal para salidas de vivac.","Excellent trépied, robuste, avec un très bon rapport poids/stabilité. Polyvalent pour la photo comme pour la vidéo, avec niveau à bulle intégré. Je mesure 1,82 m et, une fois déplié, l'appareil se trouve parfaitement à hauteur d'yeux sans que j'aie à me pencher.":"Excelente trípode, robusto, con una muy buena relación peso/estabilidad. Versátil tanto para foto como para vídeo, con nivel integrado. Mido 1,82 m y, una vez desplegado, la cámara queda perfectamente a la altura de los ojos sin que tenga que agacharme.","Le sac de 33 L est la version mini du Tilopa. Sa taille est idéale pour les voyages, les courtes sorties ou les escapades improvisées. Une excellente solution avec l'ICU Small Pro : avec le matériel OM System, il n'y a aucun problème de place.":"La mochila de 33 L es la versión mini de la Tilopa. Es el tamaño ideal para viajes, salidas cortas o escapadas espontáneas. Una excelente solución con la ICU Small Pro: con el equipo OM System, no hay ningún problema de espacio.","Sac de trekking 100 L":"Mochila de trekking de 100 L","Mon sac de 100 L est parfait pour les longues randonnées et l'observation de la faune. Rien de mieux qu'un vrai sac de trekking pour les charges lourdes. J'adore sa grande ouverture frontale, qui donne un accès facile au compartiment intérieur avec mon matériel photo.":"Mi mochila de 100 L es perfecta para largas caminatas y la observación de fauna. No hay nada mejor que una verdadera mochila de trekking para cargas pesadas. Me encanta su gran apertura frontal, que da fácil acceso al compartimento interior con mi equipo fotográfico.","Sac à dos f-stop":"Mochila f-stop","Excellent sac à dos principal, successeur de mon Shimoda Action X. J'adorais la modularité du Shimoda, mais j'ai été déçu par la durabilité de la mousse et de la boucle de ceinture ; je préfère le confort du f-stop.":"Excelente mochila principal, sucesora de mi Shimoda Action X. Me encantaba la modularidad de la Shimoda, pero me decepcionó la durabilidad de la espuma y del cierre del cinturón; prefiero la comodidad de la f-stop.","Bientôt dans mon sac : je vais prochainement l'acquérir.":"Pronto en mi mochila: voy a adquirirlo próximamente.","Mon objectif préféré pour les portraits ou les photos prises en camping dans une très faible lumière. Équivalent d'un 90 mm f/1.2 plein format, il offre une belle agilité en basse lumière et, surtout, le plus beau bokeh de l'écosystème OM System.":"Mi objetivo favorito para retratos o fotos tomadas de acampada con muy poca luz. Equivalente a un 90 mm f/1.2 de pleno formato, ofrece una gran agilidad con poca luz y, sobre todo, el bokeh más bonito del ecosistema OM System.","L'équivalent plein format d'un 80-300 mm f/4. Compact, léger (moins de 400 g) et à ouverture constante, c'est le complément idéal du 12-40 mm : à eux deux, ils couvrent de 24 à 300 mm pour mes sorties de randonnée légères.":"El equivalente en pleno formato de un 80-300 mm f/4. Compacto, ligero (menos de 400 g) y de apertura constante, es el complemento ideal del 12-40 mm: juntos cubren de 24 a 300 mm en mis salidas de senderismo ligeras.","L'équivalent plein format d'un 24-80 mm f/2.8. Idéal pour les paysages et un peu d'astrophotographie, parfait pour les sorties légères en montagne, l'objectif polyvalent par excellence. J'adore son format compact associé à la stabilisation de l'OM-1 : le combo parfait pour se passer de trépied.":"El equivalente en pleno formato de un 24-80 mm f/2.8. Ideal para paisajes y algo de astrofotografía, perfecto para salidas ligeras por la montaña, el objetivo todoterreno por excelencia. Me encanta su tamaño compacto combinado con la estabilización de la OM-1: el combo perfecto para prescindir del trípode.","Un objectif PRO à ouverture constante de F4.5. Un choix évident en terrain montagneux. Une focale de 300 à 800 mm (équivalent plein format) et, grâce au téléconvertisseur 1,2x intégré, jusqu'à 1000 mm, le tout pour seulement 1,8 kg. Idéal pour les sorties en terrain accidenté et la randonnée, je l'adore.":"Un objetivo PRO de apertura constante F4.5. Una elección evidente en terreno de montaña. Una focal de 300 a 800 mm (equivalente a pleno formato) y, con el teleconversor 1,2x integrado, hasta 1000 mm, todo por solo 1,8 kg. Ideal para salidas por terreno accidentado y senderismo, me encanta.","Je suis passé du Canon R5 à l'OM-1, principalement pour son poids et son encombrement. Passionné de montagne, le poids de mon matériel est crucial pour les longues approches. Avec la meilleure stabilisation du marché, je peux laisser le trépied à la maison et profiter de la vue.":"Pasé de la Canon R5 a la OM-1, principalmente por su peso y volumen. Como apasionado de la montaña, el peso de mi equipo es crucial en las largas aproximaciones. Con la mejor estabilización del mercado, puedo dejar el trípode en casa y disfrutar de las vistas.","Boîtier":"Cuerpo de cámara","Objectif":"Objetivo","Trépied":"Trípode","Accessoire":"Accesorio","Photo à ajouter":"Foto por añadir","Description du matériel.":"Descripción del equipo.","Les outils qui m'accompagnent sur le terrain.":"Las herramientas que me acompañan sobre el terreno.","Boîtiers":"Cuerpos de cámara","Objectifs":"Objetivos","Trépieds & supports":"Trípodes y soportes","Accessoires":"Accesorios","À compléter":"Por completar","Modèle et usage":"Modelo y uso","Focale et usage":"Focal y uso","Menu":"Menú","Panier":"Carrito","Rechercher":"Buscar","Fermer le filtre":"Quitar el filtro","Accueil":"Inicio",
"Animalier":"Fauna","Montagne":"Montaña","Marin":"Mar","Astrophotographie":"Astrofotografía","Urbain":"Urbano",
"Nature Photographie":"Fotografía de Naturaleza","Coucher de soleil sur les montagnes":"Puesta de sol sobre las montañas",
"Fermer":"Cerrar","Précédente":"Anterior","Suivante":"Siguiente","Tous droits réservés":"Todos los derechos reservados","Faire défiler vers le bas":"Desplazarse hacia abajo",
"Pic du Madrès, coucher de soleil rose":"Pic du Madrès, puesta de sol rosa",
"Cerf dans la forêt, vallée de la Lladure":"Ciervo en el bosque, valle de la Lladure",
"Lac des Bouillouses, brouillard hivernal":"Lac des Bouillouses, niebla invernal",
"Chevrette dans les herbes hautes":"Corza entre la hierba alta",
"Voie lactée, Les Angles":"Vía Láctea, Les Angles",
"Cambre d'Aze, lever de soleil rouge":"Cambre d'Aze, amanecer rojo",
"Chevreuil mâle en lisière de forêt":"Corzo macho en el linde del bosque",
"Flamant rose en vol, coucher de soleil":"Flamenco en vuelo al atardecer",
"Forêt enneigée du Capcir, Cambre d'Aze dans la brume":"Bosque nevado del Capcir, Cambre d'Aze entre la bruma",
"Barcelone, lever de soleil sur la Torre Glòries":"Barcelona, amanecer sobre la Torre Glòries",
"Jeune cerf élaphe, portrait en forêt":"Joven ciervo común, retrato en el bosque",
"Chapelle romane de La Llagonne":"Capilla románica de La Llagonne",
"Voie lactée, horizon orange":"Vía Láctea, horizonte naranja",
"Port de plaisance, mâts de voiliers au coucher du soleil":"Puerto deportivo, mástiles de veleros al atardecer",
"Refuge des Bouillouses dans la brume":"Refugio de Les Bouillouses entre la bruma",
"Lac de Matemale, coucher de soleil":"Lac de Matemale, puesta de sol",
"Les Angles, lever de soleil sur la crête":"Les Angles, amanecer sobre la cresta",
"Goéland leucophée en vol":"Gaviota patiamarilla en vuelo",
"Cerdagne, aube rose sur les Pyrénées":"Cerdaña, alba rosa sobre los Pirineos",
"Chemin du Soula, tempête de neige":"Chemin du Soula, tormenta de nieve",
"Bages et le massif du Canigou enneigé":"Bages y el macizo del Canigó nevado",
"Envol de flamants roses":"Flamencos alzando el vuelo",
"Deux flamants roses en lumière dorée":"Dos flamencos en luz dorada",
"Barcelone, skyline au lever du soleil":"Barcelona, skyline al amanecer",
"Lac des Bouillouses, pose longue et nuages":"Lac des Bouillouses, larga exposición y nubes",
"Bec-croisé des sapins sur une cime de pin":"Piquituerto común en la copa de un pino",
"Lynx, portrait en ambiance sombre":"Lince, retrato en ambiente oscuro",
"Groupe de cervidés en marche, lumière hivernale":"Grupo de ciervos en marcha, luz invernal",
"Ibiza, Portinatx, ciel rose et phare":"Ibiza, Portinatx, cielo rosa y faro",
"Ibiza, Portinatx, coucher de soleil sur les falaises":"Ibiza, Portinatx, puesta de sol sobre los acantilados",
"Cambre d'Aze, coucher de soleil et cumulus":"Cambre d'Aze, puesta de sol y cúmulos",
"Pissenlit, graines en gros plan":"Diente de león, semillas en primer plano",
"Lune de jour dans le ciel bleu":"Luna diurna en el cielo azul",
"Bec-croisé des sapins sur une branche enneigée":"Piquituerto común en una rama nevada",
"Corbeau en vol, pins en noir et blanc":"Cuervo en vuelo, pinos en blanco y negro",
"Croissant de lune, ciel nocturne":"Luna creciente, cielo nocturno",
"Barcelone, vue aérienne de la Sagrada Família":"Barcelona, vista aérea de la Sagrada Família",
"Lac de Balcère, brume matinale":"Lac de Balcère, bruma matinal",
"Forêt de Matemale dans la brume, noir et blanc":"Bosque de Matemale entre la bruma, blanco y negro",
"Barcelone, lever de soleil sur la Méditerranée":"Barcelona, amanecer sobre el Mediterráneo",
"Gruissan, lever de soleil effet aquarelle":"Gruissan, amanecer efecto acuarela",
"Gruissan, barque de pêche au lever du soleil":"Gruissan, barca de pesca al amanecer",
"Lune gibbeuse, Les Angles":"Luna gibosa, Les Angles",
"Barcelone, cheminées de Sant Adrià au lever du soleil":"Barcelona, chimeneas de Sant Adrià al amanecer",
"Vautour fauve en vol":"Buitre leonado en vuelo",
"Grande aigrette en vol":"Garceta grande en vuelo",
"Jeune cervidé, regard de face en forêt":"Joven cérvido mirando de frente en el bosque",
"Lac des Bouillouses et sommets enneigés":"Lac des Bouillouses y cumbres nevadas",
"Deux chevreuils dans la brume matinale":"Dos corzos en la bruma matinal",
"Jeune cerf élaphe de profil":"Joven ciervo común de perfil",
"Circaète Jean-le-Blanc en vol":"Culebrera europea en vuelo",
"Mésange noire en vol":"Carbonero garrapinos en vuelo",
"Venturon montagnard en contre-jour":"Verderón serrano a contraluz",
"Passereau sur une branche, lumière rose":"Pájaro en una rama, luz rosa",
"Chevreuil mâle et ses bois dans la prairie":"Corzo macho con su cornamenta en el prado",
"Chevreuil mâle, regard de face":"Corzo macho mirando de frente",
"Chevreuil dans la forêt du Capcir":"Corzo en el bosque del Capcir",
"Lune, premier quartier":"Luna, cuarto creciente",
"Portrait du photographe Romain Malet en capuche camouflage":"Retrato del fotógrafo Romain Malet con capucha de camuflaje",
"“La vie n'a de sens que si elle est partagée,":"“La vida solo tiene sentido si se comparte,",
"Alors vivons l'instant et partageons‑le”":"Así que vivamos el instante y compartámoslo”",
"Mon approche":"Mi enfoque",
"« On m'affirme souvent, que la qualité principale d'un photographe animalier doit être la patience. Cette qualité nécessaire ne faisant pas partie de mon arbres de compétences, J'y réponds que la passion y est plus importante.":"« A menudo me dicen que la principal cualidad de un fotógrafo de fauna debe ser la paciencia. Como esa cualidad necesaria no forma parte de mi árbol de habilidades, respondo que la pasión importa más.",
"Il faut prendre conscience qu'en se promenant dans la nature, on a parfois l'impression de se sentir seul au monde. Mais si on prend le temps de s'arrêter, de s'immobiliser quelques minutes, alors le moment devient propice aux rencontres. Les animaux de toutes espèces, effrayés par les humains, sortent de leurs terriers, de leurs nids ou de leurs cachettes.":"Hay que darse cuenta de que, al pasear por la naturaleza, a veces uno tiene la impresión de estar solo en el mundo. Pero si nos tomamos el tiempo de detenernos, de quedarnos inmóviles unos minutos, el momento se vuelve propicio para los encuentros. Los animales de todas las especies, asustados por los humanos, salen de sus madrigueras, de sus nidos o de sus escondites.",
"La photographie de nature a une influence apaisante, on peut appeler cette pratique ; la photothérapie. Apprendre à vivre l'instant présent, apprendre à respirer, prendre le temps de la contemplation.":"La fotografía de naturaleza tiene un efecto apaciguador; se podría llamar a esta práctica fototerapia. Aprender a vivir el momento presente, aprender a respirar, tomarse el tiempo de contemplar.",
"À l’ère des réseaux sociaux et à la surenchère de l'exceptionnel, certains photographes ont perdu de vue l’essentiel de la Photographie. Le plus important n’étant pas la photo en soi, mais plutôt l'expérience intimement vécue.":"En la era de las redes sociales y de la carrera por lo excepcional, algunos fotógrafos han perdido de vista lo esencial de la Fotografía. Lo más importante no es la foto en sí, sino la experiencia vivida en lo más íntimo.",
"Quant à la révolution de l'intelligence artificielle qui fait tant débat, elle est peut-être capable de transformer ou de créer une photo, mais elle ne pourra jamais remplacer l'émerveillement ressenti face à un lever de soleil »":"En cuanto a la revolución de la inteligencia artificial, que tanto debate suscita, quizá sea capaz de transformar o crear una foto, pero nunca podrá sustituir el asombro que se siente ante un amanecer »",
"Le Capcir":"El Capcir","Ouvrir le Capcir sur OpenStreetMap":"Abrir el Capcir en OpenStreetMap",
"Carte du Capcir : Les Angles, Formiguères, Matemale, lac de Matemale":"Mapa del Capcir: Les Angles, Formiguères, Matemale, lago de Matemale",
"Les photographes qui m’inspirent":"Los fotógrafos que me inspiran",
"« Je suis d'ici », en occitan":"«Soy de aquí», en occitano",
"Me contacter":"Escríbeme",
"Un projet, une question, un tirage ? Écris-moi, je réponds dès que possible.":"¿Un proyecto, una pregunta, una copia? Escríbeme y te responderé lo antes posible.",
"Nom":"Nombre","E-mail":"Correo electrónico","Sujet":"Asunto","Message":"Mensaje","Ne pas remplir":"No rellenar","Vérification :":"Verificación:","Envoyer":"Enviar",
"Merci, message envoyé.":"Gracias, mensaje enviado.",
"La vérification est incorrecte, réessaie.":"La verificación no es correcta, inténtalo de nuevo.",
"Merci de compléter correctement les champs en rouge.":"Rellena correctamente los campos en rojo, por favor.",
"Un instant… relis ton message puis renvoie-le.":"Un momento… vuelve a leer tu mensaje y envíalo de nuevo.",
"Trop de liens dans le message : merci d'en mettre 2 au maximum.":"Demasiados enlaces en el mensaje: pon 2 como máximo, por favor.",
"Merci de patienter une minute avant un nouvel envoi.":"Espera un minuto antes de volver a enviar, por favor.",
"Envoi en cours…":"Enviando…",
"Merci, ton message est bien envoyé. Je te réponds dès que possible.":"Gracias, tu mensaje se ha enviado. Te responderé lo antes posible.",
"Tirages d'art et fichiers numériques. Choisis tes photos et un format pour chacune, ajoute-les au panier, puis règle le tout en une fois : le paiement se fait en toute sécurité avec Stripe.":"Copias artísticas y archivos digitales. Elige tus fotos y un formato para cada una, añádelas al carrito y paga todo de una vez: el pago se realiza de forma segura con Stripe.",
"Paiement sécurisé par Stripe · Carte bancaire, Apple Pay, Google Pay":"Pago seguro con Stripe · Tarjeta bancaria, Apple Pay, Google Pay",
"Une question sur une commande ?":"¿Una pregunta sobre un pedido?","Écris-moi":"Escríbeme",
"Tirage A4 (21 × 29,7 cm)":"Copia A4 (21 × 29,7 cm)","Tirage A3 (29,7 × 42 cm)":"Copia A3 (29,7 × 42 cm)","Tirage A2 (42 × 59,4 cm)":"Copia A2 (42 × 59,4 cm)",
"Téléchargement HD (haute définition)":"Descarga HD (alta definición)","↓ Fichier HD":"↓ Archivo HD",
"Sur devis":"Bajo presupuesto","Sur demande":"Bajo petición","Format":"Formato",
"Ton panier est vide.":"Tu carrito está vacío.","Voir la boutique":"Ver la tienda","Moins":"Menos","Plus":"Más","Retirer":"Quitar","Total":"Total",
"Livraison incluse UE pour les tirages.":"Envío incluido en la UE para las copias.","Payer":"Pagar","Continuer mes achats":"Seguir comprando",
"Ajouter au panier":"Añadir al carrito","Acheter":"Comprar","Demander":"Solicitar",
"Voir la photo":"Ver la foto","Voir en situation":"Ver en un interior",
"Photo générée par IA · dimensions d’impression approximatives":"Imagen generada por IA · dimensiones de impresión aproximadas",
"livraison incluse UE":"envío incluido UE","envoyé par e-mail après ta demande":"enviado por correo tras tu solicitud",
"Merci pour ta commande !":"¡Gracias por tu pedido!","Tu vas recevoir un e-mail de confirmation de Stripe.":"Recibirás un correo de confirmación de Stripe."
};
var D=L==="es"?DES:DEN;
/* Formes composées : remplacement par motif */
var REN=[
[/^(.+) — photographie de nature, Romain Malet$/,function(m,a){return tr(a)+" — nature photography, Romain Malet"}],
[/^(.+) — tirage (A\d) encadré, mise en situation$/,function(m,a,b){return tr(a)+" — framed "+b+" print, shown in a room"}],
[/^(.+) — mise en situation$/,function(m,a){return tr(a)+" — shown in a room"}],
[/^Portrait de (.+)$/,function(m,a){return "Portrait of "+a}],
[/^(.+) : site officiel$/,function(m,a){return a+": official website"}],
[/^Panier \((\d+)\)$/,function(m,a){return "Cart ("+a+")"}],
[/^(.+) — (\d+) photos?$/,function(m,a,n){return tr(a)+" — "+n+" photo"+(n>1?"s":"")}],
[/^L'envoi a échoué \((.*)\)\. Tu peux réessayer dans un instant ou m'écrire directement à ?(.*)$/,function(m,a,b){return "Sending failed ("+(a==="réponse inattendue"?"unexpected response":a==="erreur réseau"?"network error":a)+"). You can try again in a moment or write to me directly at "+b}]
];
var RES=[
[/^(.+) — photographie de nature, Romain Malet$/,function(m,a){return tr(a)+" — fotografía de naturaleza, Romain Malet"}],
[/^(.+) — tirage (A\d) encadré, mise en situation$/,function(m,a,b){return tr(a)+" — copia "+b+" enmarcada, ambientada en un interior"}],
[/^(.+) — mise en situation$/,function(m,a){return tr(a)+" — ambientada en un interior"}],
[/^Portrait de (.+)$/,function(m,a){return "Retrato de "+a}],
[/^(.+) : site officiel$/,function(m,a){return a+": sitio oficial"}],
[/^Panier \((\d+)\)$/,function(m,a){return "Carrito ("+a+")"}],
[/^(.+) — (\d+) photos?$/,function(m,a,n){return tr(a)+" — "+n+" foto"+(n>1?"s":"")}],
[/^L'envoi a échoué \((.*)\)\. Tu peux réessayer dans un instant ou m'écrire directement à ?(.*)$/,function(m,a,b){return "El envío ha fallado ("+(a==="réponse inattendue"?"respuesta inesperada":a==="erreur réseau"?"error de red":a)+"). Puedes volver a intentarlo en un momento o escribirme directamente a "+b}]
];
var R=L==="es"?RES:REN;
function tr(k){if(D[k]!=null)return D[k];for(var i=0;i<R.length;i++){if(R[i][0].test(k))return k.replace(R[i][0],R[i][1])}
  var o=k;if(L==="en"&&/\d,\d/.test(k)&&/cm|€/.test(k))o=o.replace(/(\d),(\d)/g,"$1.$2");
  o=o.replace(/Tirage (A\d)/g,L==="es"?"Copia $1":"$1 print").replace("↓ Fichier HD",D["↓ Fichier HD"]).replace("Sur demande",D["Sur demande"]).replace("Sur devis",D["Sur devis"]);
  if(o!==k)return o;
  return null}
function key(s){return s.replace(/ /g," ").replace(/\s+/g," ").trim()}
window.T=function(s){var r=tr(key(s));return r==null?s:r};
function tText(n){var v=n.nodeValue;if(!v||!/[A-Za-zÀ-ÿ]/.test(v))return;var k=key(v);if(!k)return;var r=tr(k);if(r==null||r===k)return;var lead=v.match(/^\s*/)[0],trail=v.match(/\s*$/)[0];var nv=lead+r+trail;if(nv!==v)n.nodeValue=nv}
var AT=["alt","aria-label","placeholder","title"];
function tAttr(el){for(var i=0;i<AT.length;i++){var a=AT[i],v=el.getAttribute(a);if(!v)continue;var r=tr(key(v));if(r!=null&&r!==v)el.setAttribute(a,r)}}
function walk(root){if(root.nodeType===3){var p=root.parentNode;if(p&&p.nodeName!=="SCRIPT"&&p.nodeName!=="STYLE")tText(root);return}if(root.nodeType!==1||root.nodeName==="SCRIPT"||root.nodeName==="STYLE")return;tAttr(root);
  var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.nodeType===3?n.parentNode:n;return p&&(p.nodeName==="SCRIPT"||p.nodeName==="STYLE")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),n;while((n=w.nextNode())){if(n.nodeType===3)tText(n);else tAttr(n)}}

/* Page : titre, description, photos (le titre français reste la référence interne) */
document.title=D[document.title]||document.title;
var md=document.querySelector('meta[name="description"]');if(md)md.setAttribute("content",L==="es"?"Romain Malet, fotógrafo de naturaleza y fauna en los Pirineos Orientales (Capcir, Cerdaña): ciervos, corzos, rapaces, paisajes y astrofotografía. Copias artísticas en la tienda.":"Romain Malet, nature and wildlife photographer in the Pyrénées-Orientales (Capcir, Cerdagne): red deer, roe deer, birds of prey, landscapes and astrophotography. Fine art prints in the shop.");
var KW=L==="es"?{animalier:"fauna animal animales ave aves ciervo corzo",montagne:"montaña montañas cumbre paisaje",marin:"mar océano costa playa",astrophotographie:"astrofotografía noche cielo estrellas luna vía láctea",urbain:"urbano ciudad"}:{animalier:"wildlife animal animals bird birds deer",montagne:"mountain mountains peak landscape",marin:"sea ocean coast beach marine",astrophotographie:"astrophotography night sky stars moon milky way",urbain:"urban city town"};
[].forEach.call(document.querySelectorAll("[data-t]"),function(a){var t=a.getAttribute("data-t");a.setAttribute("data-tfr",t);if(D[t])a.setAttribute("data-t",D[t]);a.setAttribute("data-kw",(a.getAttribute("data-kw")||"")+" "+(KW[a.getAttribute("data-c")]||""))});
walk(document.body);
new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==="childList")[].forEach.call(m.addedNodes,walk);else if(m.type==="characterData")tText(m.target);else if(m.type==="attributes")tAttr(m.target)})}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
})();
