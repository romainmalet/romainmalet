/* Mises en situation : la photo encadrée, à l'échelle, dans une pièce (SVG dessiné). 4 unités = 1 cm, mur de 4 m. */
(function(){
var THEME={montagne:"chalet",animalier:"chalet",astrophotographie:"moderne",urbain:"moderne",marin:"marine"};
function planks(id,base,line,h,vertical){return '<pattern id="'+id+'" width="400" height="'+h*2+'" patternUnits="userSpaceOnUse"><rect width="400" height="'+h+'" fill="'+base+'"/><rect y="'+h+'" width="400" height="'+h+'" fill="'+base+'" opacity=".9"/><rect y="0" width="400" height="2" fill="'+line+'"/><rect y="'+h+'" width="400" height="2" fill="'+line+'"/><rect x="130" width="2" height="'+h+'" fill="'+line+'" opacity=".6"/><rect x="310" y="'+h+'" width="2" height="'+h+'" fill="'+line+'" opacity=".6"/></pattern>'}
function cushion(x,y,w,h,fill,rot){return '<g transform="rotate('+rot+' '+(x+w/2)+' '+(y+h/2)+')"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="14" fill="'+fill+'"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="14" fill="url(#sh)"/></g>'}
function leaf(cx,cy,rx,ry,rot,c){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" transform="rotate('+rot+' '+cx+' '+cy+')" fill="'+c+'"/>'}
var T={
chalet:{frame:"#4a3321",edge:"#2d1d11",t:9,
 bg:function(){return '<defs>'+planks("pw","#c28b57","#9c6a3b",52)+planks("fl","#6a4427","#4b2f1a",40)+'<pattern id="tt" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#a3262a"/><rect width="40" height="8" y="8" fill="#e8d9b5" opacity=".55"/><rect width="8" height="40" x="8" fill="#1f2a24" opacity=".45"/></pattern><radialGradient id="gl" cx=".25" cy=".45" r=".5"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ec3e0"/><stop offset="1" stop-color="#e9f1f6"/></linearGradient></defs>'
 +'<rect width="1600" height="800" fill="url(#pw)"/><rect y="0" width="1600" height="46" fill="#5b3a22"/><rect y="46" width="1600" height="8" fill="#000" opacity=".18"/>'
 +'<rect y="800" width="1600" height="200" fill="url(#fl)"/><rect y="786" width="1600" height="16" fill="#4a2f1a"/>'
 // fenêtre
 +'<rect x="1300" y="210" width="240" height="320" fill="#3a2514"/><rect x="1314" y="224" width="212" height="292" fill="url(#sk)"/><path d="M1314 440 L1390 330 L1430 385 L1470 320 L1526 420 L1526 516 L1314 516Z" fill="#6f8aa3"/><path d="M1390 330 L1372 356 L1408 356Z M1470 320 L1450 352 L1488 352Z" fill="#fff"/><path d="M1314 470 L1526 470 L1526 516 L1314 516Z" fill="#2f5a3d"/><rect x="1416" y="224" width="8" height="292" fill="#3a2514"/><rect x="1314" y="366" width="212" height="8" fill="#3a2514"/>'
 +'<ellipse cx="800" cy="520" rx="900" ry="420" fill="url(#gl)"/>'
 // tapis
 +'<path d="M470 860 L1130 860 L1190 975 L410 975Z" fill="#8b2e2a"/><path d="M500 876 L1100 876 L1148 962 L452 962Z" fill="none" stroke="#e8d9b5" stroke-width="5"/>'
 // lampadaire
 +'<rect x="299" y="430" width="5" height="372" fill="#2b2b2b"/><ellipse cx="301" cy="800" rx="34" ry="8" fill="#2b2b2b"/><path d="M262 438 L340 438 L324 372 L278 372Z" fill="#f4e2b4"/><ellipse cx="301" cy="440" rx="40" ry="10" fill="#ffe9b8" opacity=".6"/>'
 // canapé
 +'<ellipse cx="800" cy="802" rx="440" ry="14" fill="#000" opacity=".25"/>'
 +'<rect x="430" y="474" width="740" height="210" rx="34" fill="#6f4226"/><rect x="394" y="560" width="82" height="228" rx="26" fill="#7d4b2b"/><rect x="1124" y="560" width="82" height="228" rx="26" fill="#7d4b2b"/><rect x="440" y="650" width="720" height="130" rx="24" fill="#8a5632"/><rect x="440" y="650" width="720" height="14" rx="7" fill="#fff" opacity=".12"/><rect x="420" y="778" width="20" height="24" fill="#2a1a0e"/><rect x="1160" y="778" width="20" height="24" fill="#2a1a0e"/>'
 +'<g transform="rotate(-6 560 600)"><rect x="500" y="540" width="130" height="118" rx="14" fill="url(#tt)"/></g><g transform="rotate(5 1060 600)"><rect x="990" y="548" width="124" height="112" rx="14" fill="#e8d9b5"/></g><path d="M1124 575 Q1160 560 1200 580 L1210 700 Q1165 715 1125 700Z" fill="url(#tt)" opacity=".95"/>'
 // bûches
 +'<rect x="1210" y="705" width="230" height="95" fill="#3a2514" opacity=".5"/>'+[0,1,2,3,4].map(function(i){return '<circle cx="'+(1236+i*44)+'" cy="772" r="22" fill="#7a4e2c"/><circle cx="'+(1236+i*44)+'" cy="772" r="13" fill="#d8b27c"/>'}).join('')+[0,1,2,3].map(function(i){return '<circle cx="'+(1258+i*44)+'" cy="730" r="22" fill="#7a4e2c"/><circle cx="'+(1258+i*44)+'" cy="730" r="13" fill="#d8b27c"/>'}).join('')}},
moderne:{frame:"#161616",edge:"#000",t:6,
 bg:function(){return '<defs><linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dcdad5"/><stop offset=".5" stop-color="#efede9"/><stop offset="1" stop-color="#dedcd7"/></linearGradient>'+planks("fl","#cfae80","#b99363",44)+'</defs>'
 +'<rect width="1600" height="800" fill="url(#wl)"/><rect y="800" width="1600" height="200" fill="url(#fl)"/><rect y="792" width="1600" height="10" fill="#fff"/>'
 +'<rect x="470" y="850" width="660" height="120" rx="6" fill="#dedbd4"/><rect x="500" y="872" width="600" height="76" rx="4" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>'
 +'<ellipse cx="800" cy="804" rx="420" ry="12" fill="#000" opacity=".22"/>'
 +'<rect x="450" y="520" width="700" height="170" rx="18" fill="#7f868d"/><rect x="420" y="600" width="64" height="190" rx="14" fill="#8d949b"/><rect x="1116" y="600" width="64" height="190" rx="14" fill="#8d949b"/><rect x="476" y="640" width="648" height="140" rx="14" fill="#989fa6"/><rect x="476" y="640" width="648" height="10" rx="5" fill="#fff" opacity=".18"/><rect x="450" y="780" width="12" height="24" fill="#111"/><rect x="1138" y="780" width="12" height="24" fill="#111"/>'
 +cushion(520,568,110,104,"#d7a33a",-4)+cushion(985,572,110,100,"#2f5b63",5)+cushion(640,590,100,86,"#f1efea",2)
 // lampadaire arc
 +'<path d="M1290 800 L1290 640 Q1290 380 1060 380" fill="none" stroke="#161616" stroke-width="7"/><path d="M1020 382 A44 44 0 0 1 1100 382Z" fill="#161616"/><ellipse cx="1290" cy="800" rx="44" ry="9" fill="#161616"/>'
 // table + vase
 +'<ellipse cx="300" cy="650" rx="64" ry="12" fill="#1c1c1c"/><rect x="296" y="650" width="8" height="152" fill="#1c1c1c"/><ellipse cx="300" cy="802" rx="50" ry="8" fill="#1c1c1c"/><path d="M284 650 L284 600 Q284 580 300 580 Q316 580 316 600 L316 650Z" fill="#e7e2d8"/><path d="M300 580 Q290 520 270 480 M300 580 Q310 510 332 470 M300 580 Q300 500 296 450" stroke="#4f5d3a" stroke-width="3" fill="none"/>'
 // plante
 +'<path d="M1424 740 L1496 740 L1486 802 L1434 802Z" fill="#222"/>'+leaf(1440,690,18,62,-28,"#3f6a3a")+leaf(1480,684,18,66,22,"#4b7a42")+leaf(1460,660,16,72,2,"#365d33")+leaf(1425,712,14,50,-50,"#4b7a42")+leaf(1496,708,14,52,48,"#3f6a3a")}},
marine:{frame:"#f2efe8",edge:"#c9c1ae",t:9,
 bg:function(){return '<defs>'+planks("fl","#d8ccb6","#bfb29a",44)+'<pattern id="bd" width="30" height="100" patternUnits="userSpaceOnUse"><rect width="30" height="100" fill="#f8fafa"/><rect width="2" height="100" fill="#cfd9db"/></pattern><pattern id="st" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#fdfdfb"/><rect width="28" height="12" fill="#1f3a5c"/></pattern><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3eef0"/><stop offset="1" stop-color="#d4e4e8"/></linearGradient></defs>'
 +'<rect width="1600" height="800" fill="url(#wl)"/><rect y="560" width="1600" height="240" fill="url(#bd)"/><rect y="552" width="1600" height="14" fill="#fff"/><rect y="566" width="1600" height="6" fill="#000" opacity=".08"/>'
 +'<rect y="800" width="1600" height="200" fill="url(#fl)"/><rect y="788" width="1600" height="14" fill="#fff"/>'
 +'<ellipse cx="800" cy="905" rx="380" ry="74" fill="#cdb68a"/><ellipse cx="800" cy="905" rx="320" ry="58" fill="none" stroke="#b79d6c" stroke-width="5"/><ellipse cx="800" cy="905" rx="250" ry="44" fill="none" stroke="#b79d6c" stroke-width="5"/>'
 +'<ellipse cx="800" cy="804" rx="430" ry="12" fill="#000" opacity=".15"/>'
 +'<rect x="440" y="494" width="720" height="190" rx="30" fill="#f1ede4"/><rect x="404" y="580" width="78" height="212" rx="26" fill="#ebe6da"/><rect x="1118" y="580" width="78" height="212" rx="26" fill="#ebe6da"/><rect x="450" y="650" width="700" height="130" rx="22" fill="#f6f2ea"/><rect x="450" y="650" width="700" height="10" rx="5" fill="#000" opacity=".05"/><rect x="430" y="778" width="18" height="24" fill="#b79d6c"/><rect x="1152" y="778" width="18" height="24" fill="#b79d6c"/>'
 +'<g transform="rotate(-5 570 600)"><rect x="510" y="548" width="120" height="112" rx="12" fill="url(#st)"/></g><g transform="rotate(4 1040 600)"><rect x="980" y="552" width="118" height="108" rx="12" fill="#1f3a5c"/></g><rect x="660" y="588" width="96" height="78" rx="12" fill="#cfe0e4"/>'
 // hublot
 +'<circle cx="1340" cy="300" r="82" fill="#1f3a5c"/><circle cx="1340" cy="300" r="66" fill="#cfe3ea"/><clipPath id="hb"><circle cx="1340" cy="300" r="66"/></clipPath><path clip-path="url(#hb)" d="M1274 322 Q1310 292 1340 314 Q1372 334 1406 302 L1406 370 L1274 370Z" fill="#7fa8bd"/><circle cx="1340" cy="300" r="66" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>'
 // table rotin + lanterne
 +'<ellipse cx="300" cy="650" rx="62" ry="12" fill="#b79d6c"/><path d="M250 650 L260 800 L340 800 L350 650Z" fill="#c8ad7a"/><path d="M262 700 L338 700 M258 750 L342 750" stroke="#9c8250" stroke-width="3"/><rect x="278" y="586" width="44" height="62" rx="4" fill="#fff" opacity=".9" stroke="#1f3a5c" stroke-width="4"/><path d="M286 586 Q300 566 314 586" fill="none" stroke="#1f3a5c" stroke-width="4"/><circle cx="300" cy="620" r="9" fill="#ffd98a"/>'
 // panier
 +'<path d="M1250 720 L1450 720 L1436 800 L1264 800Z" fill="#c8ad7a"/><path d="M1256 750 L1444 750 M1260 778 L1440 778" stroke="#9c8250" stroke-width="3"/><path d="M1270 722 Q1300 676 1350 700 Q1400 676 1430 722Z" fill="url(#st)"/>'}}
};
window.roomScene=function(o){
  var th=T[THEME[o.cat]||"chalet"],t=th.t,pw=o.paperW*4,ph=o.paperH*4,W=pw+2*t,H=ph+2*t,cx=800,cy=Math.max(290,H/2+70),fx=cx-W/2,fy=cy-H/2,m=o.margin*.4;
  var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" role="img" aria-label="'+o.alt.replace(/"/g,"&quot;")+' — mise en situation">'+th.bg()
   +'<defs><linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient><filter id="ds" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="4" dy="9" stdDeviation="7" flood-color="#000" flood-opacity=".38"/></filter><clipPath id="pc"><rect x="'+(fx+t+m)+'" y="'+(fy+t+m)+'" width="'+(pw-2*m)+'" height="'+(ph-2*m)+'"/></clipPath></defs>'
   +'<g filter="url(#ds)"><rect x="'+fx+'" y="'+fy+'" width="'+W+'" height="'+H+'" fill="'+th.frame+'" stroke="'+th.edge+'" stroke-width="1.5"/><rect x="'+(fx+t)+'" y="'+(fy+t)+'" width="'+pw+'" height="'+ph+'" fill="#fff"/></g>'
   +'<image href="'+o.src+'" x="'+(fx+t+m)+'" y="'+(fy+t+m)+'" width="'+(pw-2*m)+'" height="'+(ph-2*m)+'" preserveAspectRatio="xMidYMid slice" clip-path="url(#pc)"/>'
   +'<rect x="'+(fx+t+m)+'" y="'+(fy+t+m)+'" width="'+(pw-2*m)+'" height="'+(ph-2*m)+'" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="1.5"/>';
  return s+'</svg>';
};
})();
