/* Langue du site : français par défaut, anglais pour les visiteurs dont le navigateur n'est pas en français.
   Choix manuel avec le bouton FR / EN du menu (retenu pour les visites suivantes), ou ?lang=en / ?lang=fr dans l'adresse.
   Les textes sont traduits ici, une fois pour toutes : le français du site reste la source. */
(function(){
var L="fr";
try{var q=/[?&]lang=(fr|en)\b/.exec(location.search);if(q){L=q[1];localStorage.setItem("rm_lang",L)}else{var s=localStorage.getItem("rm_lang");if(s==="fr"||s==="en")L=s;else{var nl=(navigator.languages&&navigator.languages[0])||navigator.language||"fr";L=/^fr\b/i.test(nl)?"fr":"en"}}}catch(e){}
window.L=L;document.documentElement.lang=L;
window.setLang=function(l){try{localStorage.setItem("rm_lang",l)}catch(e){}try{var u=new URL(location.href);u.searchParams.delete("lang");if(u.href===location.href)location.reload();else location.replace(u.href)}catch(e){location.reload()}};

/* Bouton FR / EN, à côté de l'icône Instagram */
function addSwitch(){var r=document.querySelector("header .right");if(!r||r.querySelector(".lgb"))return;var bt=document.createElement("button");bt.type="button";bt.className="lgb";bt.textContent=L==="fr"?"EN":"FR";bt.setAttribute("aria-label",L==="fr"?"English version":"Version française");bt.setAttribute("lang",L==="fr"?"en":"fr");r.insertBefore(bt,r.firstChild)}
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest(".lgb");if(t){e.preventDefault();window.setLang(L==="fr"?"en":"fr")}});
addSwitch();
window.T=function(s){return s};
if(L!=="en")return;

var D={
/* Titre, menus, accueil */
"Romain Malet — Photographe de nature et animalier | Pyrénées, Capcir":"Romain Malet — Nature and wildlife photographer | Pyrenees, Capcir",
"Portfolio":"Portfolio","Boutique":"Shop","À propos":"About","Contact":"Contact","Menu":"Menu","Panier":"Cart","Rechercher":"Search","Fermer le filtre":"Clear filter","Accueil":"Home",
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
"Merci pour ta commande !":"Thank you for your order!","Tu vas recevoir un e-mail de confirmation de Stripe.":"You will receive a confirmation email from Stripe."
};
/* Formes composées : remplacement par motif */
var R=[
[/^(.+) — photographie de nature, Romain Malet$/,function(m,a){return tr(a)+" — nature photography, Romain Malet"}],
[/^(.+) — tirage (A\d) encadré, mise en situation$/,function(m,a,b){return tr(a)+" — framed "+b+" print, shown in a room"}],
[/^(.+) — mise en situation$/,function(m,a){return tr(a)+" — shown in a room"}],
[/^Portrait de (.+)$/,function(m,a){return "Portrait of "+a}],
[/^(.+) : site officiel$/,function(m,a){return a+": official website"}],
[/^Panier \((\d+)\)$/,function(m,a){return "Cart ("+a+")"}],
[/^(.+) — (\d+) photos?$/,function(m,a,n){return tr(a)+" — "+n+" photo"+(n>1?"s":"")}],
[/^L'envoi a échoué \((.*)\)\. Tu peux réessayer dans un instant ou m'écrire directement à ?(.*)$/,function(m,a,b){return "Sending failed ("+(a==="réponse inattendue"?"unexpected response":a==="erreur réseau"?"network error":a)+"). You can try again in a moment or write to me directly at "+b}]
];
function tr(k){if(D[k]!=null)return D[k];for(var i=0;i<R.length;i++){if(R[i][0].test(k))return k.replace(R[i][0],R[i][1])}
  if(/\d,\d/.test(k)&&/cm|€/.test(k)){var o=k.replace(/(\d),(\d)/g,"$1.$2").replace(/Tirage (A\d)/g,"$1 print").replace("↓ Fichier HD","↓ HD file").replace("Sur demande","On request").replace("Sur devis","On quote");return o}
  if(/Fichier HD|Sur demande|Sur devis/.test(k))return k.replace("↓ Fichier HD","↓ HD file").replace("Sur demande","On request").replace("Sur devis","On quote");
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
var md=document.querySelector('meta[name="description"]');if(md)md.setAttribute("content","Romain Malet, nature and wildlife photographer in the Pyrénées-Orientales (Capcir, Cerdagne): red deer, roe deer, birds of prey, landscapes and astrophotography. Fine art prints in the shop.");
var KW={animalier:"wildlife animal animals bird birds deer",montagne:"mountain mountains peak landscape",marin:"sea ocean coast beach marine",astrophotographie:"astrophotography night sky stars moon milky way",urbain:"urban city town"};
[].forEach.call(document.querySelectorAll("[data-t]"),function(a){var t=a.getAttribute("data-t");a.setAttribute("data-tfr",t);if(D[t])a.setAttribute("data-t",D[t]);a.setAttribute("data-kw",(a.getAttribute("data-kw")||"")+" "+(KW[a.getAttribute("data-c")]||""))});
walk(document.body);
new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==="childList")[].forEach.call(m.addedNodes,walk);else if(m.type==="characterData")tText(m.target);else if(m.type==="attributes")tAttr(m.target)})}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
})();
