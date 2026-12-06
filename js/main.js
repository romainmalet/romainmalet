
var PH=[].slice.call(document.querySelectorAll(".ph"));PH.forEach(function(a){var i=a.querySelector("img"),r=i.getAttribute("width")/i.getAttribute("height"),L=r>=1.2;a.dataset.k=L?"L":"P";a.style.setProperty("--a",L?1.5:0.6667)});/* ordre aléatoire du portfolio à chaque ouverture de la page ; l'ordre d'origine reste noté dans data-i (utilisé par la boutique) */(function(){PH.forEach(function(a,i){a.dataset.i=i});for(var m=PH.length-1;m>0;m--){var q=Math.floor(Math.random()*(m+1)),z=PH[m];PH[m]=PH[q];PH[q]=z}})();var lp=0;function perRow(){return window.innerWidth<=600?2:3}function phoneRows(L,P){var L=L.slice(),P=P.slice(),rows=[],prev="",seed=11;function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
while(L.length||P.length){var o=[];if(L.length>=1)o.push(["L1",2]);if(L.length>=2)o.push(["LL",2]);if(P.length>=2)o.push(["PP",2]);if(P.length>=1&&L.length>=1)o.push(["PL",3]);if(P.length>=3)o.push(["PPP",1]);if(!o.length){rows.push(P.splice(0,1));continue}
var pr=P.length/(P.length+L.length);o=o.map(function(x){var n=x[0].replace(/[^P]/g,"").length,m=x[0].length;return[x[0],x[1]*(n===0?(1-pr)*2+.2:n===m?pr*2+.1:1+pr)]});var c=o.filter(function(x){return x[0]!==prev});if(!c.length)c=o;var t=0;c.forEach(function(x){t+=x[1]});var q=rnd()*t,k=c[0][0];for(var i=0;i<c.length;i++){q-=c[i][1];if(q<=0){k=c[i][0];break}}
var r=[];if(k==="L1")r=[L.shift()];else if(k==="LL")r=[L.shift(),L.shift()];else if(k==="PP")r=[P.shift(),P.shift()];else if(k==="PPP")r=[P.shift(),P.shift(),P.shift()];else{r=[P.shift(),L.shift()];if(rnd()<.5)r.reverse()}
prev=k;rows.push(r)}return rows}
function layout(){var per=perRow(),g=document.querySelector(".grid"),L=[],P=[],rows=[],f=0;lp=per;PH.forEach(function(a){if(a.classList.contains("off"))return;(a.dataset.k==="L"?L:P).push(a)});if(per===2)rows=phoneRows(L,P);else while(L.length||P.length){var r=[],i;for(i=0;i<per-1&&L.length;i++)r.push(L.shift());if(P.length)r.push(P.shift());while(r.length<per&&(L.length||P.length))r.push(L.length?L.shift():P.shift());var ps=r.filter(function(a){return a.dataset.k==="P"});if(ps.length===1){r.splice(r.indexOf(ps[0]),1);r.splice(f%r.length,0,ps[0])}f++;rows.push(r)}g.innerHTML="";rows.forEach(function(r){var d=document.createElement("div");d.className="row"+((per===2?(r.length===1&&r[0].dataset.k==="P"):r.length<per)?" part":"");r.forEach(function(x){d.appendChild(x)});g.appendChild(d)})}window.addEventListener("resize",function(){if(perRow()!==lp)layout()});var b=document.getElementById("b"),n=document.getElementById("n");
function t(){if(sp)so(false);b.classList.toggle("open");n.classList.toggle("open")}
b.onclick=t;document.addEventListener("click",function(e){if(n.classList.contains("open")&&!n.contains(e.target)&&!b.contains(e.target))t()});n.querySelectorAll("a").forEach(function(a){a.addEventListener("click",t)});
var lb=document.getElementById("lb"),li=lb.querySelector("img");
var cur;function items(){return [].filter.call(document.querySelectorAll(".ph"),function(a){return !a.classList.contains("off")})}function sz(a){var i=a.querySelector("img"),r=(+i.getAttribute("width")||i.naturalWidth||3)/(+i.getAttribute("height")||i.naturalHeight||2),av=innerHeight<500?innerHeight-28:innerHeight-175-(window.matchMedia&&matchMedia("(pointer:coarse)").matches?28:0),aw=innerWidth-(innerWidth<700?44:(window.matchMedia&&matchMedia("(pointer:coarse)").matches?48:184)),w;if(innerWidth<700)w=Math.min(aw,av*r);else{var L=Math.min(aw,av*1.5);w=r>=1?Math.min(L,av*r):r*Math.min(L,av)}w=Math.min(w,+i.getAttribute("width")||99999)*.952;if(innerWidth<700&&innerHeight>=500){var f=(innerWidth-40)/(w+.05*Math.max(w,w/r));if(f<1||r>=1)w=Math.min(w*f,(+i.getAttribute("width")||99999));}w=Math.max(120,Math.round(w));return[w,Math.round(w/r)]}function fitLb(){if(!cur)return;var s=sz(cur);li.style.width=s[0]+"px";li.style.height=s[1]+"px";li.style.maxHeight="none";li.style.maxWidth="none";li.style.objectFit="contain";var mm=Math.round(.025*Math.max(s[0],s[1]));li.style.padding=mm+"px";lb.style.setProperty("--m",mm+"px");ctr()}function ctr(){var r=li.getBoundingClientRect();if(!r.height)return;if(LH)LH.style.top=Math.max(4,Math.round(r.top-12-LH.offsetHeight))+"px";var y=Math.round(r.top+r.height/2)+"px";["lp","ln"].forEach(function(k){var e=document.getElementById(k);if(e)e.style.top=y})}li.addEventListener("load",ctr);window.addEventListener("resize",fitLb);function openAt(a){var fresh=!lb.classList.contains("open");cur=a;var u=a.querySelector("img").src,p=new Image(),d=false;function sw(){if(d||cur!==a)return;d=true;fitLb();li.src=u;li.style.visibility="visible";ctr();pw(a);if(fresh)hint()}document.getElementById("lt").textContent=a.dataset.t;p.onload=p.onerror=sw;p.src=u;if(!p.complete)li.style.visibility="hidden";lb.classList.add("open");if(p.complete)sw()}var LH=null,LT=0,LD=0;function hint(){if(innerHeight<500||!window.matchMedia||!matchMedia("(pointer:coarse)").matches)return;if(!LH){LH=document.createElement("div");LH.id="lh";LH.innerHTML='<svg viewBox="0 0 120 60" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><g class="la"><path d="M30 12H8M14 6l-6 6 6 6"/></g><g class="lb2"><path d="M90 12h22M106 6l6 6-6 6"/></g><g class="lh2"><path d="M49.1 12.5A12 12 0 0169.9 12.5"/><path d="M55 36V18.5a4.5 4.5 0 019 0V34a3 3 0 016 0v1a3 3 0 016 0v11.5c0 5-3 8.5-8 8.5h-4c-4 0-7-1.5-9-5l-8.6-14.8a3 3 0 014.6-3.7L55 36"/></g></svg>';lb.appendChild(LH)}ctr();LH.classList.add("on");clearTimeout(LT);LT=setTimeout(function(){LH.classList.remove("on")},4000)}var PW=[];function pw(a){var l=items(),i=l.indexOf(a);PW=[];[-1,1,2,-2].forEach(function(d){if(l.length<2)return;var n=l[(i+d+l.length*3)%l.length],m=new Image();m.src=n.querySelector("img").src;if(m.decode)m.decode().catch(function(){});PW.push(m)})}function step(d){var l=items(),i=l.indexOf(cur);if(l.length)openAt(l[(i+d+l.length)%l.length])}document.querySelectorAll(".ph").forEach(function(a){a.onclick=function(e){e.preventDefault();openAt(a)}});document.getElementById("lp").onclick=function(e){e.stopPropagation();step(-1)};document.getElementById("ln").onclick=function(e){e.stopPropagation();step(1)};document.addEventListener("keydown",function(e){if(!lb.classList.contains("open"))return;if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)});
lb.onclick=function(e){if(!e.target.closest(".buy"))lb.classList.remove("open")};
/* Glisser du doigt : change simplement la photo, sans aucune transition */
(function(){var x0=0,y0=0,t0=0,dx=0,on=false,hz=false;
lb.addEventListener("touchstart",function(e){window.__sw=false;if(e.touches.length!==1){on=false;return}on=true;hz=false;dx=0;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now()},{passive:true,capture:true});
lb.addEventListener("touchmove",function(e){if(!on||e.touches.length!==1)return;var mx=e.touches[0].clientX-x0,my=e.touches[0].clientY-y0;if(!hz){if(Math.abs(mx)>10&&Math.abs(mx)>Math.abs(my)*1.2){hz=true;window.__sw=true;if(window.hideLoupe)window.hideLoupe()}else if(Math.abs(my)>10){on=false;return}}if(hz)dx=mx},{passive:true,capture:true});
function end(){if(!on)return;on=false;if(!hz)return;var v=dx/Math.max(1,Date.now()-t0);if(Math.abs(dx)>50||(Math.abs(v)>.4&&Math.abs(dx)>24))step(dx<0?1:-1);window.__sw=false}
lb.addEventListener("touchend",function(e){if(hz&&Math.abs(dx)>10)e.preventDefault();end()},{capture:true});lb.addEventListener("touchcancel",function(){on=false;window.__sw=false},{capture:true})})();
document.addEventListener("keydown",function(e){if(e.key==="Escape"){lb.classList.remove("open");so(false)}});var sp=document.getElementById("sp"),si=document.getElementById("si"),sb=document.getElementById("sb"),fl=document.getElementById("flt");function nz(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}function filt(q,label,ex){q=nz(q.trim());var T=q.split(/\s+/).filter(Boolean).map(function(w){return w.length>3?w.replace(/[sx]$/,""):w});var c=0;PH.forEach(function(a){var m=!q||(ex?a.dataset.c===q:T.every(function(w){return nz(a.dataset.c+" "+a.dataset.t+" "+(a.dataset.kw||"")).indexOf(w)>-1}));a.classList.toggle("off",!m);if(m)c++});layout();document.body.classList.toggle("sr",!!q);if(q){if(document.body.classList.contains("cp")||document.body.classList.contains("ap")){var pl=document.querySelector('.links a[href="#portfolio"]');if(pl)pl.click()}if(window.sh)window.sh();window.scrollTo(0,0);fl.classList.add("on");document.getElementById("ft").textContent=(label||q)+" \u2014 "+c+" photo"+(c>1?"s":"")}else fl.classList.remove("on")}function so(o){setTimeout(sc,0);sp.classList.toggle("open",o);document.querySelector(".sw").classList.toggle("open",o);if(o){n.classList.remove("open");b.classList.remove("open");setTimeout(function(){si.focus()},60)}}sb.onclick=function(){so(!sp.classList.contains("open"))};si.oninput=function(){filt(si.value)};si.onkeydown=function(e){if(e.key==="Enter")so(false)};sp.querySelectorAll(".sg").forEach(function(g){var l=g.textContent;g.onclick=function(){si.value=l;filt(g.dataset.q,l,true);so(false);window.scrollTo({top:document.getElementById("portfolio").offsetTop-46})}});document.getElementById("fr").onclick=function(){si.value="";filt("");sc()};var shown=false;function sc(){var y=window.scrollY||document.documentElement.scrollTop,f=document.getElementById("flt").classList.contains("on");var was=shown;if(y>=40||f)shown=true;if(shown&&!was){var bd=document.body;if(y>0){bd.classList.add("nt","sh");setTimeout(function(){bd.classList.remove("nt")},50)}else bd.classList.add("sh")}document.body.classList.toggle("scr",y>=40&&!window.__pf);var h=!shown;document.body.classList.toggle("hid",h);if(h){sp.classList.remove("open");document.querySelector(".sw").classList.remove("open");n.classList.remove("open");b.classList.remove("open")}}window.sh=function(){if(!shown){shown=true;document.body.classList.add("sh")}sc()};window.addEventListener("scroll",sc,{passive:true});sc();document.addEventListener("click",function(e){if(sp.classList.contains("open")&&!sp.contains(e.target)&&!sb.contains(e.target)&&!document.getElementById("sf").contains(e.target))so(false)});
layout();(function(){var h=document.querySelector("header"),c=h.cloneNode(true);c.classList.add("bt");var lg=c.querySelector(".logo");lg.removeAttribute("href");lg.innerHTML="\u00a9 2026 Romain Malet<br>Tous droits r\u00e9serv\u00e9s";lg.className="rights";c.querySelector("#sf").classList.add("sf");c.querySelector("#sp").classList.add("sp");c.querySelector("#si").classList.add("si");c.querySelectorAll("[id]").forEach(function(e){e.removeAttribute("id")});var sw=c.querySelector(".sw"),si2=c.querySelector(".si"),sp2=c.querySelector(".sp");function o2(o){sw.classList.toggle("open",o);if(o)setTimeout(function(){si2.focus()},60)}sw.querySelector("button").onclick=function(){o2(!sw.classList.contains("open"))};si2.oninput=function(){si.value=si2.value;filt(si2.value)};si2.onkeydown=function(e){if(e.key==="Enter")o2(false)};sp2.querySelectorAll(".sg").forEach(function(g){var l=g.textContent;g.onclick=function(){si.value=si2.value=l;filt(g.dataset.q,l,true);o2(false);window.scrollTo({top:document.getElementById("portfolio").offsetTop-46})}});document.addEventListener("click",function(e){if(sw.classList.contains("open")&&!sw.contains(e.target))o2(false)});window.addEventListener("scroll",function(){if(!document.body.classList.contains("atb"))sw.classList.remove("open")},{passive:true});var bg=c.querySelector(".burger");if(bg)bg.onclick=function(){window.scrollBy(0,-160);setTimeout(function(){b.click()},60)};document.body.appendChild(c)})();function bt(){var d=document.documentElement;document.body.classList.toggle("atb",window.innerHeight+(window.scrollY||d.scrollTop)>=d.scrollHeight-40&&(window.scrollY||d.scrollTop)>40)}window.addEventListener("scroll",bt,{passive:true});window.addEventListener("resize",bt);bt();(function(){var k=document.getElementById("pk"),H=document.querySelector("header");k.onclick=function(e){e.stopPropagation();window.sh()};setTimeout(function(){window.sh()},0);function cl(){document.body.classList.remove("peek")}document.addEventListener("click",function(e){if(!H.contains(e.target)&&e.target!==k)cl()});document.addEventListener("keydown",function(e){if(e.key==="Escape")cl()});window.addEventListener("scroll",function(){if((window.scrollY||document.documentElement.scrollTop)>=40)cl()},{passive:true})})();window.setCart=function(n){var e=document.getElementById("cn");e.textContent=n>99?"99+":n;e.classList.toggle("on",n>0)};window.setCart(0);document.addEventListener("input",function(){window.__ti=Date.now()},true);(function(){var ly=window.scrollY||document.documentElement.scrollTop;window.addEventListener("scroll",function(){var y=window.scrollY||document.documentElement.scrollTop,d=Math.abs(y-ly);ly=y;if(d<1||Date.now()-(window.__ti||0)<700)return;document.querySelectorAll(".sw.open").forEach(function(e){e.classList.remove("open")});var a=document.activeElement;if(a&&a.tagName==="INPUT")a.blur()},{passive:true})})();
;
(function(){var T=0,arr=false,tm;function rel(){window.__pf=false;document.body.classList.remove("pf");if(window.sc)window.sc();else window.dispatchEvent(new Event("scroll"))}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href="#portfolio"]');if(!a)return;e.preventDefault();if(window.__ps)window.__ps();var n=document.getElementById("n");if(n)n.classList.remove("open");var bb=document.getElementById("b");if(bb)bb.classList.remove("open");T=document.getElementById("portfolio").offsetTop-72;window.__pf=true;arr=false;window.__blink&&window.__blink();document.body.classList.add("pf");window.dispatchEvent(new Event("scroll"));function live(){return document.getElementById("portfolio").getBoundingClientRect().top+(window.scrollY||0)-70}var y0=scrollY,dist=T-y0,dur=Math.min(2200,Math.max(1400,Math.abs(dist)*1.6)),t0=null,stop=false;window.__ps=function(){stop=true};function ez(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function stp(ts){if(stop)return;if(t0===null)t0=ts;var k=Math.min(1,(ts-t0)/dur);T=live();window.scrollTo({top:y0+(T-y0)*ez(k),behavior:"instant"});if(k<1)requestAnimationFrame(stp);else{arr=true}}requestAnimationFrame(stp);["wheel","touchstart","keydown"].forEach(function(ev){window.addEventListener(ev,function h(){stop=true;arr=true;window.removeEventListener(ev,h)},{passive:true,once:true})})});
window.addEventListener("scroll",function(){if(!window.__pf)return;var d=Math.abs(scrollY-T);if(d<=3)arr=true;if(arr&&d>24)rel()},{passive:true})})()
;
(function(){var g=document.getElementById("ig"),cv=document.createElement("canvas"),cx=cv.getContext("2d",{willReadFrequently:true}),busy=0;cv.width=cv.height=1;function lum(i,x,y){var r=i.getBoundingClientRect(),nw=i.naturalWidth,nh=i.naturalHeight;if(!nw||!r.width)return null;var cs=getComputedStyle(i).objectPosition.split(" "),px=parseFloat(cs[0])/100,py=parseFloat(cs[1])/100,sc=Math.max(r.width/nw,r.height/nh),ox=(nw*sc-r.width)*px,oy=(nh*sc-r.height)*py,sx=(x-r.left+ox)/sc,sy=(y-r.top+oy)/sc,w=Math.max(2,10/sc);try{cx.drawImage(i,sx-w/2,sy-w/2,w,w,0,0,1,1);var d=cx.getImageData(0,0,1,1).data;return(.2126*d[0]+.7152*d[1]+.0722*d[2])/255}catch(e){return null}}function run(){busy=0;var r=g.getBoundingClientRect(),cx0=r.left+r.width/2,cy0=r.top+r.height/2,pts=[[0,0],[-18,0],[18,0],[0,-18],[0,18]],t=0,n=0;pts.forEach(function(q){var x=cx0+q[0],y=cy0+q[1],l=document.elementsFromPoint(x,y),v=.9;for(var k=0;k<l.length;k++){if(l[k]===g||g.contains(l[k]))continue;if(l[k].tagName==="IMG"){var z=lum(l[k],x,y);if(z!==null)v=z}else if(l[k].tagName==="HEADER"&&l[k].classList.contains("bt")){v=.95}break}t+=v;n++});g.classList.toggle("dk",t/n<.5)}function q(){if(!busy){busy=1;requestAnimationFrame(run)}}window.addEventListener("scroll",q,{passive:true});window.addEventListener("resize",q);setInterval(q,400);q()})()
;
(function(){var busy=false,inG=false;window.__blink=function(){if(busy)return;busy=true;document.querySelectorAll(".sw button").forEach(function(x){x.classList.remove("lp");void x.offsetWidth;x.classList.add("lp")});setTimeout(function(){document.querySelectorAll(".sw button").forEach(function(x){x.classList.remove("lp")});busy=false},9400)};
function chk(){var g=document.getElementById("portfolio");if(!g)return;var t=g.getBoundingClientRect().top;if(!inG&&t<innerHeight*.5){inG=true;window.__blink()}else if(inG&&t>innerHeight*.9)inG=false}
window.addEventListener("scroll",chk,{passive:true});chk();setTimeout(function(){window.__blink()},900)})()
;
(function(){var h=document.getElementById("hero"),im=h&&h.querySelector("img");if(!im)return;var NW=2200,NH=1650,FX=.531,FY=.42,TX=.5,TY=.40,M=1.1;function sp(k,v){im.style.setProperty(k,v,"important")}function fit(){var W=h.clientWidth,H=h.clientHeight;if(!W||!H)return;var sc=Math.max(W/NW,H/NH)*M,Iw=NW*sc,Ih=NH*sc,l=TX*W-FX*Iw,t=TY*H-FY*Ih;l=Math.min(0,Math.max(W-Iw,l));t=Math.min(0,Math.max(H-Ih,t));sp("position","absolute");sp("inset","auto");sp("width",Iw+"px");sp("height",Ih+"px");sp("max-width","none");sp("object-fit","fill");sp("left",l+"px");sp("top",t+"px");sp("transform","none")}
fit();window.addEventListener("resize",fit);window.addEventListener("orientationchange",fit);if(window.ResizeObserver)new ResizeObserver(fit).observe(h)})()
;
(function(){var b=document.body,c=document.getElementById("contact");
function on(k){b.classList.remove("cp","ap");b.classList.add(k);window.__pf=false;b.classList.remove("pf","scr","hid","atb");window.scrollTo(0,0);c.classList.remove("v");setTimeout(function(){c.classList.add("v");if(k==="ap"&&window.__capmap)window.__capmap()},60)}
function off(){try{if(location.hash==="#contact"||location.hash==="#materiel"||location.hash==="#apropos")history.replaceState(null,"",location.pathname+location.search)}catch(x){}b.classList.remove("cp","ap");c.classList.remove("v");window.__pf=false}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var h=a.getAttribute("href");
if(h==="#materiel"||h==="#apropos"){e.preventDefault();e.stopImmediatePropagation();on(h==="#materiel"?"cp":"ap");try{history.replaceState(null,"",h)}catch(x){}
var n=document.getElementById("n");if(n)n.classList.remove("o");b.classList.remove("no","open","mo")}
else if((b.classList.contains("cp")||b.classList.contains("ap"))&&(h==="#portfolio"||h==="#top"||h==="#"||h==="#boutique")){off();try{if(h==="#portfolio"||h==="#top")history.replaceState(null,"",h)}catch(x){}}},true);
if(location.hash==="#contact"){try{history.replaceState(null,"",location.pathname+location.search)}catch(x){}}else if(location.hash==="#materiel")on("cp");else if(location.hash==="#apropos")on("ap")})()
;
(function(){var f=document.getElementById("cform");if(!f)return;
/* Adresse qui reçoit les messages : à modifier ici */
var TO="romain.malet@gmail.com";
var q=document.getElementById("cq1"),st=document.getElementById("cst"),btn=document.getElementById("cbtn"),A,t0=Date.now();
function newQ(){var a=2+Math.floor(Math.random()*8),b=2+Math.floor(Math.random()*8);A=a+b;q.textContent=a+" + "+b+" = ?";document.getElementById("ca1").value=""}
newQ();
function say(m,c){st.textContent=m;st.className="st "+(c||"")}
function v(id){return document.getElementById(id).value.trim()}
function mark(id,bad){document.getElementById(id).classList.toggle("bad",!!bad)}
f.addEventListener("input",function(e){e.target.classList&&e.target.classList.remove("bad")});
f.addEventListener("submit",function(e){e.preventDefault();
["cn1","ce1","cm1","ca1"].forEach(function(i){mark(i,false)});
if(v("ch1")){say("Merci, message envoyé.","ok");f.reset();newQ();return}
var name=v("cn1"),mail=v("ce1"),sub=v("cs1"),msg=v("cm1"),ans=v("ca1"),bad=0;
if(name.length<2){mark("cn1",1);bad=1}
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)){mark("ce1",1);bad=1}
if(msg.length<10){mark("cm1",1);bad=1}
if(parseInt(ans,10)!==A){mark("ca1",1);bad=1}
if(bad){say(parseInt(ans,10)!==A&&name.length>=2&&msg.length>=10?"La vérification est incorrecte, réessaie.":"Merci de compléter correctement les champs en rouge.","er");if(parseInt(ans,10)!==A)newQ();return}
if(Date.now()-t0<4000){say("Un instant… relis ton message puis renvoie-le.","er");return}
if((msg.match(/https?:\/\/|www\./gi)||[]).length>2){say("Trop de liens dans le message : merci d'en mettre 2 au maximum.","er");return}
var last=0;try{last=+localStorage.getItem("rm_cf")||0}catch(x){}
if(Date.now()-last<60000){say("Merci de patienter une minute avant un nouvel envoi.","er");return}
btn.disabled=true;say("Envoi en cours…","");
var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){ctl&&ctl.abort()},15000);
fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({access_key:"30ab2660-7a87-4e30-9b94-b8340687012c",name:name,email:mail,replyto:mail,subject:sub||"Message depuis romainmalet.com",from_name:"romainmalet.com",message:msg}),signal:ctl?ctl.signal:undefined})
.then(function(r){return r.json().catch(function(){return{}})})
.then(function(d){clearTimeout(tm);if(d&&(d.success===true||d.success==="true")){try{localStorage.setItem("rm_cf",String(Date.now()))}catch(x){}say("Merci, ton message est bien envoyé. Je te réponds dès que possible.","ok");f.reset();newQ();t0=Date.now()}else{console.warn("Web3Forms",d);say("L'envoi a échoué ("+((d&&d.message)||"réponse inattendue")+"). Tu peux réessayer dans un instant ou m'écrire directement à "+TO+".","er")}})
.catch(function(err){clearTimeout(tm);console.warn("Web3Forms",err);say("L'envoi a échoué ("+((err&&err.name)||"erreur réseau")+"). Tu peux réessayer dans un instant ou m'écrire directement à "+TO+".","er")})
.then(function(){btn.disabled=false});});
})()
;
(function(){
/* ============ RÉGLAGES DE LA BOUTIQUE : prix et liens Stripe ============
   Pour chaque produit, colle dans "lien" l'URL du Payment Link Stripe
   (ex. "https://buy.stripe.com/abc123"). Tant qu'un lien est vide,
   le bouton prépare une commande par e-mail à la place.            */
var SHOP={
  email:"romain.malet@gmail.com",
  tirages:[
    {id:"a4",   type:"tirage", label:"Tirage A4 (21 × 29,7 cm)", court:"A4 · 21 × 29,7 cm",  prix:69, w:210,h:297,marge:15,min:3000, lien:"https://buy.stripe.com/test_3cI5kw0bvgcdekW04m1VK00"},
    {id:"a3",   type:"tirage", label:"Tirage A3 (29,7 × 42 cm)", court:"A3 · 29,7 × 42 cm",  prix:90, w:297,h:420,marge:30,min:4300, lien:""},
    {id:"a2",   type:"tirage", label:"Tirage A2 (42 × 59,4 cm)", court:"A2 · 42 × 59,4 cm",  prix:139, w:420,h:594,marge:30,min:4500, lien:""}
  ],
  numerique:[
    {id:"hd",type:"numerique", label:"Téléchargement HD (haute définition)", court:"↓ Fichier HD", prix:null}
  ]
};
/* ======================================================================= */
var b=document.body,v=document.getElementById("bqv"),cur="tout";
function slug(s){return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function eur(p){return p==null?"Sur devis":(p%1?p.toFixed(2).replace(".",","):p)+" €"}
function ptxt(o){return o.prix==null?"Sur demande":eur(o.prix)}
function mat(o,ar){if(!o||!o.marge)return null;var sw=ar>=1?o.h:o.w,r=o.marge/sw;return{p:r*100,k:2*r+(1-2*r)/ar}}
function photos(){return [].map.call(document.querySelectorAll("#portfolio .ph, .grid .ph"),function(a){return{i:+a.dataset.i||0,id:slug(a.dataset.tfr||a.dataset.t),px:+a.dataset.px||0,t:a.dataset.t,src:a.querySelector("img").src,nw:+a.querySelector("img").getAttribute("width")||99999,ar:(+a.querySelector("img").getAttribute("width")||3)/(+a.querySelector("img").getAttribute("height")||2)}}).filter(function(p,i,l){return l.findIndex(function(q){return q.id===p.id})===i}).sort(function(a,b){return a.i-b.i})}
var stripeP=null,ckout=null;
function closePay(){var m=document.getElementById("pay");if(m)m.classList.remove("on");document.body.style.overflow="";if(ckout){try{ckout.destroy()}catch(x){}ckout=null}var e=document.getElementById("payc");if(e)e.innerHTML=""}
function payModal(){var m=document.getElementById("pay");if(m)return m;m=document.createElement("div");m.id="pay";m.innerHTML='<div class="pb"><button type="button" class="px" aria-label="Fermer">×</button><div id="payc"></div></div>';document.body.appendChild(m);m.addEventListener("click",function(e){if(e.target===m)closePay()});m.querySelector(".px").onclick=closePay;document.addEventListener("keydown",function(e){if(e.key==="Escape")closePay()});return m}
function loadStripe(){return stripeP||(stripeP=new Promise(function(ok,ko){if(window.Stripe)return ok();var s=document.createElement("script");s.src="https://js.stripe.com/v3/";s.onload=ok;s.onerror=ko;document.head.appendChild(s)}))}
function embedded(items){
  return fetch("/api/config",{cache:"no-store"}).then(function(r){return r.ok?r.json():{}}).then(function(c){
    if(!c.publishableKey)throw 0;
    return loadStripe().then(function(){
      var stripe=window.Stripe(c.publishableKey);
      var m=payModal();m.classList.add("on");document.body.style.overflow="hidden";document.getElementById("payc").innerHTML="";
      return stripe.initEmbeddedCheckout({fetchClientSecret:function(){return fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({items:items,lang:window.L||"fr"})}).then(function(r){return r.json()}).then(function(d){if(!d.clientSecret)throw new Error(d.error||"checkout");return d.clientSecret})}}).then(function(co){ckout=co;co.mount("#payc")});
    });
  });
}
function item(photo,opt,q){return{produit:opt.id,photo:photo.id,titre:photo.t,image:photo.src,qty:q||1}}
function buy(kind,photo,opt){
  if(opt.prix!=null&&opt.id){embedded([item(photo,opt)]).catch(function(){closePay();buyFallback(kind,photo,opt)});return}
  buyFallback(kind,photo,opt)
}
/* ---------- Panier ---------- */
var CART=[];try{CART=JSON.parse(localStorage.getItem("rm_cart")||"[]")}catch(x){}
if(!Array.isArray(CART))CART=[];
function allOpts(){return SHOP.tirages.concat(SHOP.numerique)}
function optById(id){return allOpts().filter(function(o){return o.id===id})[0]}
CART=CART.filter(function(i){return i&&optById(i.produit)&&optById(i.produit).prix!=null});
function saveCart(){try{localStorage.setItem("rm_cart",JSON.stringify(CART))}catch(x){}var n=CART.reduce(function(s,i){return s+i.qty},0),e=document.getElementById("cn");if(e){e.textContent=n;e.classList.toggle("on",n>0)}document.querySelectorAll("#boutique .pc").forEach(function(c){if(c._ub)c._ub()});var l=document.getElementById("ig");if(l){l.setAttribute("aria-label","Panier"+(n?" ("+n+")":""));l.classList.toggle("has",n>0)}}
function flyToCart(src){var l=document.getElementById("ig");if(!l||!src||!src.getBoundingClientRect||!src.src||!l.animate||matchMedia("(prefers-reduced-motion:reduce)").matches)return false;var a=src.getBoundingClientRect(),b=l.getBoundingClientRect();if(!a.width||!b.width)return false;
  var sz=Math.min(150,Math.max(70,Math.min(a.width,a.height))),sx=a.left+a.width/2-sz/2,sy=a.top+a.height/2-sz/2,ex=b.left+b.width/2-sz/2,ey=b.top+b.height/2-sz/2,dx=ex-sx,dy=ey-sy;
  var f=document.createElement("div");f.setAttribute("aria-hidden","true");f.style.cssText="position:fixed;left:"+sx+"px;top:"+sy+"px;width:"+sz+"px;height:"+sz+"px;border-radius:14px;background:#fff url('"+src.src+"') center/cover no-repeat;box-shadow:0 14px 40px rgba(0,0,0,.35);z-index:2147483000;pointer-events:none;will-change:transform,opacity";document.body.appendChild(f);
  var up=Math.min(140,Math.abs(dy)*.35+60);
  var an=f.animate([{transform:"translate(0,0) scale(1) rotate(0deg)",opacity:1,offset:0},{transform:"translate("+dx*.45+"px,"+(dy*.45-up)+"px) scale(.62) rotate(-6deg)",opacity:1,offset:.45},{transform:"translate("+dx+"px,"+dy+"px) scale(.16) rotate(8deg)",opacity:.35,offset:1}],{duration:760,easing:"cubic-bezier(.5,.05,.7,.9)",fill:"forwards"});
  an.onfinish=function(){f.remove();l.classList.remove("bump");void l.offsetWidth;l.classList.add("bump")};an.oncancel=function(){f.remove()};return true}
  function addCart(photo,opt,src){var f=CART.filter(function(i){return i.produit===opt.id&&i.photo===photo.id})[0];if(f)f.qty=Math.min(10,f.qty+1);else CART.push(item(photo,opt));saveCart();if(!flyToCart(src)){var l=document.getElementById("ig");if(l){l.classList.remove("bump");void l.offsetWidth;l.classList.add("bump")}}}
function cartTotal(){return CART.reduce(function(s,i){return s+optById(i.produit).prix*i.qty},0)}
function openCart(){
  var mo=payModal(),c=document.getElementById("payc");mo.classList.add("on");document.body.style.overflow="hidden";c.innerHTML="";
  var w=document.createElement("div");w.className="crt";c.appendChild(w);
  function draw(){
    w.innerHTML="<h3>Panier</h3>";
    if(!CART.length){var p=document.createElement("p");p.className="ce";p.textContent="Ton panier est vide.";w.appendChild(p);var bb=document.createElement("button");bb.type="button";bb.className="cg";bb.textContent="Voir la boutique";bb.onclick=function(){closePay();open()};w.appendChild(bb);return}
    CART.forEach(function(i,k){
      var o=optById(i.produit),r=document.createElement("div");r.className="cr";
      r.innerHTML='<img alt=""><div class="ci"><b></b><span></span></div><div class="cq"><button type="button" aria-label="Moins">−</button><i></i><button type="button" aria-label="Plus">+</button></div><div class="cp"></div><button type="button" class="cx" aria-label="Retirer">×</button>';
      r.querySelector("img").src=i.image;r.querySelector("b").textContent=i.titre;r.querySelector("span").textContent=o.label;r.querySelector("i").textContent=i.qty;r.querySelector(".cp").textContent=eur(o.prix*i.qty);
      var bs=r.querySelectorAll(".cq button");
      bs[0].onclick=function(){i.qty--;if(i.qty<1)CART.splice(k,1);saveCart();draw()};
      bs[1].onclick=function(){i.qty=Math.min(10,i.qty+1);saveCart();draw()};
      r.querySelector(".cx").onclick=function(){CART.splice(k,1);saveCart();draw()};
      w.appendChild(r)});
    var t=document.createElement("div");t.className="ctt";t.innerHTML="<span>Total</span><b></b>";t.querySelector("b").textContent=eur(cartTotal());w.appendChild(t);
    if(CART.some(function(i){return optById(i.produit).type==="tirage"})){var s=document.createElement("p");s.className="cs";s.textContent="Livraison incluse UE pour les tirages.";w.appendChild(s)}
    var pb=document.createElement("button");pb.type="button";pb.className="cg";pb.textContent="Payer";
    pb.onclick=function(){embedded(CART.map(function(i){return{produit:i.produit,photo:i.photo,titre:i.titre,image:i.image,qty:i.qty}})).catch(function(){closePay();cartMail()})};
    w.appendChild(pb);
    var lk=document.createElement("button");lk.type="button";lk.className="cl";lk.textContent="Continuer mes achats";lk.onclick=function(){closePay();open()};w.appendChild(lk);
  }
  draw();
}
/* E-mails de secours, dans la langue du visiteur (français, anglais ou espagnol) */
function M(fr,en,es){var l=window.L;return l==="en"?en:l==="es"?es:fr}
function cartMail(){
  var what=CART.map(function(i){var o=optById(i.produit);return "- "+i.titre+" — "+window.T(o.label)+" × "+i.qty+" ("+eur(o.prix*i.qty)+")"}).join("\n");
  var a=document.createElement("a");a.href="mailto:"+SHOP.email+"?subject="+encodeURIComponent(M("Commande — panier","Order — cart","Pedido — carrito"))+"&body="+encodeURIComponent(M("Bonjour Romain,\n\nJe souhaite commander :\n\n"+what+"\n\nTotal : "+eur(cartTotal())+"\n\nNom :\nAdresse de livraison :\n\nMerci !","Hello Romain,\n\nI would like to order:\n\n"+what+"\n\nTotal: "+eur(cartTotal())+"\n\nName:\nDelivery address:\n\nThank you!","Hola Romain:\n\nMe gustaría pedir:\n\n"+what+"\n\nTotal: "+eur(cartTotal())+"\n\nNombre:\nDirección de entrega:\n\n¡Gracias!"));a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()
}
function buyFallback(kind,photo,opt){
  var ref=(kind+"__"+opt.id+(photo?"__"+photo.id:"")).slice(0,200);
  if(opt.lien){var u=opt.lien+(opt.lien.indexOf("?")>-1?"&":"?")+"client_reference_id="+encodeURIComponent(ref);window.open(u,"_blank","noopener");return}
  if(opt.prix==null){
    var mb=M("Bonjour Romain,\n\nJe souhaite recevoir le fichier HD de la photo suivante :\n\n"+(photo?"Photo : "+photo.t+"\n":"")+"Référence : "+ref+"\n\nUsage prévu (merci de cocher) :\n[ ] Personnel et non commercial (impression pour moi, fond d'écran, partage sans but commercial)\n[ ] Professionnel / commercial\n\nMes informations :\nNom et prénom :\nTéléphone :\n\nSi usage professionnel :\nSociété :\nAdresse de la société :\nN° SIRET ou de TVA :\nUtilisation prévue (site, publicité, édition, produit à vendre…) :\nDurée et pays souhaités :\n\nJe comprends que le fichier est fourni sous licence, selon les conditions décrites sur "+location.origin+"/conditions (un contrat sera à signer pour un usage professionnel).\n\nMerci de me communiquer les modalités.\n\nCordialement,",
      "Hello Romain,\n\nI would like to receive the HD file of the following photo:\n\n"+(photo?"Photo: "+photo.t+"\n":"")+"Reference: "+ref+"\n\nIntended use (please tick):\n[ ] Personal and non-commercial (print for myself, wallpaper, non-commercial sharing)\n[ ] Professional / commercial\n\nMy details:\nFull name:\nPhone:\n\nIf professional use:\nCompany:\nCompany address:\nCompany registration or VAT number:\nIntended use (website, advertising, publishing, product for sale…):\nDuration and countries:\n\nI understand that the file is provided under licence, according to the terms described on "+location.origin+"/conditions (a contract will need to be signed for professional use).\n\nPlease let me know the terms.\n\nKind regards,",
      "Hola Romain:\n\nMe gustaría recibir el archivo HD de la siguiente foto:\n\n"+(photo?"Foto: "+photo.t+"\n":"")+"Referencia: "+ref+"\n\nUso previsto (marca una opción):\n[ ] Personal y no comercial (impresión para mí, fondo de pantalla, uso compartido sin fines comerciales)\n[ ] Profesional / comercial\n\nMis datos:\nNombre y apellidos:\nTeléfono:\n\nSi es para uso profesional:\nEmpresa:\nDirección de la empresa:\nNIF o número de IVA:\nUso previsto (web, publicidad, edición, producto a la venta…):\nDuración y países:\n\nEntiendo que el archivo se entrega bajo licencia, según las condiciones descritas en "+location.origin+"/conditions (para un uso profesional habrá que firmar un contrato).\n\nGracias por indicarme las condiciones.\n\nUn saludo,");
    var am=document.createElement("a");am.href="mailto:"+SHOP.email+"?subject="+encodeURIComponent(M("Demande de fichier HD — ","HD file request — ","Solicitud de archivo HD — ")+(photo?photo.t:window.T(opt.label)))+"&body="+encodeURIComponent(mb);am.target="_blank";am.rel="noopener";document.body.appendChild(am);am.click();am.remove();return
  }
  var pr=window.T(opt.titre||opt.label),what=(photo?M("Photo : ","Photo: ","Foto: ")+photo.t+"\n":"")+M("Produit : ","Product: ","Producto: ")+pr+M("\nPrix : ","\nPrice: ","\nPrecio: ")+eur(opt.prix)+M("\nRéférence : ","\nReference: ","\nReferencia: ")+ref;
  var sub=opt.prix==null?M("Demande de devis — ","Quote request — ","Solicitud de presupuesto — ")+(photo?photo.t:pr):M("Commande — ","Order — ","Pedido — ")+(photo?photo.t:pr);
  var body=M("Bonjour Romain,\n\nJe souhaite commander :\n\n"+what+"\n\nNom :\nAdresse de livraison :\n\nMerci !","Hello Romain,\n\nI would like to order:\n\n"+what+"\n\nName:\nDelivery address:\n\nThank you!","Hola Romain:\n\nMe gustaría pedir:\n\n"+what+"\n\nNombre:\nDirección de entrega:\n\n¡Gracias!");
  var a=document.createElement("a");a.href="mailto:"+SHOP.email+"?subject="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body);a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();
}
var BAG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=\"1.2\" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="12" height="13" rx="2"/><path d="M9.5 11V6.5a2.5 2.5 0 015 0V11"/></svg>',OK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function preview(photo,o,opts,add){
  var p=document.getElementById("pv");if(p)p.remove();
  p=document.createElement("div");p.id="pv";
  p.innerHTML='<button type="button" class="vx" aria-label="Fermer">×</button><div class="vs"><div class="vf"><img alt=""></div></div><div class="vb"><div class="vt"><b></b></div><button type="button" class="vr">Voir en situation</button><div class="vc"><select class="vsel" aria-label="Format"></select><button type="button" class="va" aria-label="Ajouter au panier" title="Ajouter au panier">'+BAG+'</button></div></div>';
  var im=p.querySelector("img"),vf=p.querySelector(".vf"),mt=mat(o,photo.ar);im.src=photo.src;im.dataset.zoom=photo.src.replace("/assets/img/","/assets/img/zoom/");im.alt=photo.t;p.querySelector("b").textContent=photo.t;
  var vs=p.querySelector(".vs"),vr=p.querySelector(".vr"),sc=false,rm=document.createElement("div");rm.className="rm";var ri=document.createElement("img");ri.alt=photo.t+" — mise en situation";ri.src=photo.src.replace("/assets/img/","/assets/img/situ/")+"?v=2";rm.appendChild(ri);
  /* Mises en situation : A2 au mur du salon, A3 et A4 posés sur un meuble (cadre incliné). Cadre paysage ou portrait selon la photo. */
  var LND=photo.ar>=1,SIT={},MKS={
    a2:{f:"salon-cadre-",q:LND?[[37.52,25.325],[62.481,25.325],[62.481,49.506],[37.52,49.506]]:[[42.083,20.853],[57.762,20.853],[57.762,53.77],[42.083,53.77]]},
    a3:{f:"meuble-cadre-",q:LND?[[42.98,37.197],[62.945,37.618],[60.874,59.355],[40.788,57.145]]:[[47.313,32.356],[58.456,32.392],[55.811,58.861],[44.606,57.598]]},
    a4:{f:"petit-meuble-cadre-",q:LND?[[45.008,45.814],[56.903,46.583],[55.722,59.043],[43.701,57.676]]:[[46.962,38.643],[55.495,38.991],[53.67,58.554],[44.969,57.577]]}};
  Object.keys(MKS).forEach(function(id){var m=MKS[id],el=document.createElement("div");el.className="rm mk";var bg=document.createElement("img");bg.alt="";bg.setAttribute("aria-hidden","true");bg.src="assets/img/mockup/"+m.f+(LND?"paysage":"portrait")+".jpg";var ins=document.createElement("div");ins.className="ins";var pi=document.createElement("img");pi.src=photo.src;pi.alt=photo.t+" — tirage "+id.toUpperCase()+" encadré, mise en situation";ins.appendChild(pi);el.appendChild(bg);el.appendChild(ins);el._q=m.q;el._i=ins;SIT[id]=el});
  /* place la photo dans l'ouverture du cadre (perspective) pour une largeur W */
  function place(el,W){var H=W*.75,q=el._q.map(function(c){return[c[0]*W/100,c[1]*H/100]}),D=function(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])},iw=(D(q[0],q[1])+D(q[3],q[2]))/2,ih=(D(q[0],q[3])+D(q[1],q[2]))/2,
    x0=q[0][0],y0=q[0][1],x1=q[1][0],y1=q[1][1],x2=q[2][0],y2=q[2][1],x3=q[3][0],y3=q[3][1],dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,dn=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/dn,h=(dx1*dy3-dx3*dy1)/dn,
    a=x1-x0+g*x1,b=x3-x0+h*x3,d=y1-y0+g*y1,e=y3-y0+h*y3,ins=el._i;
    ins.style.width=iw+"px";ins.style.height=ih+"px";ins.style.transform="matrix3d("+[a/iw,d/iw,0,g/iw,b/ih,e/ih,0,h/ih,0,0,1,0,x0,y0,0,1].join(",")+")"}
  function fit(){var aw=innerWidth-(innerWidth<700?24:96),ah=innerHeight-150,k=mt?mt.k:1/photo.ar,w=Math.min(aw,ah/k,photo.nw/(mt?1-2*mt.p/100:1));var vb=p.querySelector(".vb");if(sc){var se=sitEl(),ra=se!==rm?4/3:photo.ar>=1?1.5:2/3,rw=Math.round(Math.max(200,Math.min(aw,(ah-24)*ra)));se.style.width=rw+"px";if(se._q)place(se,rw);vb.style.width=rw+"px";return}w=Math.max(120,Math.round(w));vf.style.width=w+"px";vb.style.width=w+"px";vf.style.padding=mt?(w*mt.p/100).toFixed(1)+"px":""}
  if(mt){vf.classList.add("mat")}
  var va=p.querySelector(".va"),sel=p.querySelector(".vsel"),buyOpts=opts.filter(function(x){return x.prix!=null});
  buyOpts.forEach(function(x,i){var e=document.createElement("option");e.value=i;e.textContent=((x.court||x.label).replace(/ × /g,"×")+" · "+eur(x.prix)).replace(/ /g,"\u00a0");sel.appendChild(e)});
  sel.value=Math.max(0,buyOpts.indexOf(o));
  function close(){p.remove();document.removeEventListener("keydown",key);removeEventListener("resize",fit);document.body.style.overflow=""}
  function key(e){if(e.key==="Escape")close()}
  p.addEventListener("click",function(e){if(e.target===p||e.target.classList.contains("vx")||e.target.classList.contains("vs"))close()});
  /* Panier : ajoute le format choisi dans la liste, puis retour à la galerie de la boutique */
  va.onclick=function(){add(buyOpts[+sel.value]);va.innerHTML=OK;setTimeout(close,700)};
  function sitEl(){return SIT[buyOpts[+sel.value].id]||rm}
  var rw2=document.createElement("div");rw2.className="rw";var rcap=document.createElement("p");rcap.className="rcap";rcap.textContent="Photo générée par IA · dimensions d’impression approximatives";
  function show(){if(sc){rw2.replaceChildren(sitEl(),rcap);vs.replaceChildren(rw2);vr.textContent="Voir la photo"}else{vs.replaceChildren(vf);vr.textContent="Voir en situation"}fit()}
  vr.onclick=function(){sc=!sc;show()};
  var noSit=false;ri.onerror=function(){noSit=true;setFmt()};
  function setFmt(){var x=buyOpts[+sel.value],A=!!SIT[x.id];mt=mat(x,photo.ar);vf.classList.toggle("mat",!!mt);var t=x.type==="tirage"&&(A||!noSit);vr.style.display=t?"":"none";if(!t)sc=false;show()}
  sel.onchange=setFmt;
  setFmt();addEventListener("resize",fit);
  document.addEventListener("keydown",key);document.body.appendChild(p);document.body.style.overflow="hidden";
  /* Indice tactile (iPad / mobile) : rester appuyé sur la photo fait apparaître la loupe. Même trait que l'indice « glisser » de la galerie. */
  if(window.matchMedia&&matchMedia("(pointer:coarse)").matches&&innerHeight>=500){var vh=document.createElement("div");vh.className="vh";vh.setAttribute("aria-hidden","true");
    vh.innerHTML='<svg viewBox="0 0 120 60" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle class="hw" cx="59.5" cy="15" r="9"/><circle class="hr" cx="59.5" cy="15" r="10.5" pathLength="1" transform="rotate(-90 59.5 15)"/><g class="hp"><path d="M55 36V18.5a4.5 4.5 0 019 0V34a3 3 0 016 0v1a3 3 0 016 0v11.5c0 5-3 8.5-8 8.5h-4c-4 0-7-1.5-9-5l-8.6-14.8a3 3 0 014.6-3.7L55 36"/></g><g class="hl"><circle cx="91" cy="14" r="6.5"/><path d="M95.8 18.8l5.2 5.2M88 14h6M91 11v6"/></g></svg>';
    p.appendChild(vh);
    /* juste au-dessus de la photo, comme dans la galerie */
    var vp=function(){var r=vf.getBoundingClientRect();if(r.height)vh.style.top=Math.max(4,Math.round(r.top-12-vh.offsetHeight))+"px"};vp();im.addEventListener("load",vp);addEventListener("resize",vp);requestAnimationFrame(function(){vp();vh.classList.add("on")});var vt=setTimeout(function(){vh.classList.remove("on")},5200);
    var hh=function(){clearTimeout(vt);vh.classList.remove("on")};p.addEventListener("touchstart",hh,{passive:true,once:true})}
}
function card(photo,opts,kind,desc){
  var c=document.createElement("article");c.className="pc";c.dataset.id=photo.id;
  c.innerHTML='<div class="im"><div class="fr"><img alt="" loading="lazy"></div></div><div class="bd"><h3></h3>'+(desc?'<p class="ds"></p>':'')+(opts.length>1?'<select aria-label="Format"></select>':'')+'<div class="ft"><span class="pr"></span><span class="bs"><button type="button" class="ad" aria-label="Ajouter au panier" title="Ajouter au panier">'+BAG+'</button><button type="button" class="by"></button></span></div></div>';
  c.querySelector("img").src=photo.src;c.querySelector("img").alt=photo.t;c.querySelector("h3").textContent=photo.t;if(desc)c.querySelector(".ds").textContent=desc;
  var sel=c.querySelector("select"),pr=c.querySelector(".pr"),bt=c.querySelector(".ft .by"),ad=c.querySelector(".ft .ad");
  if(sel)opts.forEach(function(o,i){var e=document.createElement("option");e.value=i;e.textContent=o.court||o.label;sel.appendChild(e)});
  function o(){return opts[sel?+sel.value:0]}
  function up(){pr.textContent=ptxt(o());var sm=null;if(o().type==="tirage"&&o().prix!=null){sm=document.createElement("small");sm.textContent="livraison incluse UE";pr.appendChild(sm)}else if(o().prix==null){sm=document.createElement("small");sm.textContent="envoyé par e-mail après ta demande";pr.appendChild(sm)}if(o().prix==null){bt.innerHTML='<svg class="dl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 19.5h14"/></svg>Demander'}else bt.textContent="Acheter";ad.style.display=o().prix==null?"none":""}
  function ub(){var n=CART.reduce(function(s,i){return s+(i.photo===photo.id?i.qty:0)},0);ad.innerHTML=BAG+(n?'<i class="n">'+n+'</i>':'')}
  c._ub=ub;ub();
  if(sel)sel.onchange=up;up();
  bt.onclick=function(){buy(o().type||kind,photo,o())};
  var imw=c.querySelector(".im");imw.style.cursor="zoom-in";imw.onclick=function(){preview(photo,o(),opts,function(x){addCart(photo,x,document.querySelector("#pv .vf img")||document.querySelector("#pv .rm img"))})};
  ad.onclick=function(){addCart(photo,o(),c.querySelector(".im img"))};
  return c;
}
function render(){
  v.innerHTML="";var g=document.createElement("div");g.className="pg";var P=photos();
  P.forEach(function(p){var T=SHOP.tirages.filter(function(t){return p.px>=t.min});if(!T.length)return;g.appendChild(card(p,T.concat(SHOP.numerique),"tirage"))});
  v.appendChild(g);
}
function open(focusId){
  b.classList.remove("cp","ap","pf","scr","hid","atb","sr");b.classList.add("bq");window.__pf=false;
  var c=document.getElementById("contact");if(c){c.classList.remove("v");setTimeout(function(){c.classList.add("v")},60)}
  var n=document.getElementById("n"),bg=document.getElementById("b");if(n)n.classList.remove("open");if(bg)bg.classList.remove("open");
  if(!v.firstChild)render();
  try{history.replaceState(null,"","#boutique")}catch(x){}
  if(focusId){var e=v.querySelector('.pc[data-id="'+focusId+'"]');if(e){v.querySelectorAll(".pc.hl").forEach(function(x){x.classList.remove("hl")});e.classList.add("hl");setTimeout(function(){var y=e.getBoundingClientRect().top+(window.scrollY||0)-110;window.scrollTo({top:y,behavior:"smooth"})},80);setTimeout(function(){e.classList.remove("hl")},3500);return}}
  window.scrollTo(0,0);
  if(!focusId&&!window.__bqInit){window.__bqInit=1;var z=function(){if(b.classList.contains("bq")&&!window.__bqTouched&&(window.scrollY||0)>0)window.scrollTo(0,0)};
    addEventListener("wheel",function(){window.__bqTouched=1},{once:true,passive:true});addEventListener("touchstart",function(){window.__bqTouched=1},{once:true,passive:true});
    [0,150,500,1200].forEach(function(t){setTimeout(z,t)});addEventListener("load",function(){setTimeout(z,0);setTimeout(z,300)},{once:true})}
}
window.openShop=open;
window.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;if(a.id==="ig"){e.preventDefault();e.stopPropagation();openCart();return}var h=a.getAttribute("href");
  if(h==="#boutique"){e.preventDefault();open()}else if(b.classList.contains("bq")){b.classList.remove("bq");if(h==="#portfolio"||h==="#top"||h==="#"){try{history.replaceState(null,"",h==="#"?" ":h)}catch(x){}}}},true);
var lbuy=document.getElementById("lbuy");if(lbuy)lbuy.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();var t=document.getElementById("lt").textContent;document.getElementById("lb").classList.remove("open");open(slug(t))},true);
saveCart();
if(location.hash==="#boutique")open();
})()
;(function(){if(!/[?&]paiement=ok/.test(location.search))return;try{localStorage.removeItem("rm_cart")}catch(x){}var d=document.createElement("div");d.id="thx";d.innerHTML="<b>Merci pour ta commande !</b> Tu vas recevoir un e-mail de confirmation de Stripe.<button type=\"button\" aria-label=\"Fermer\">×</button>";document.body.appendChild(d);d.querySelector("button").onclick=function(){d.remove()};try{history.replaceState(null,"",location.pathname+location.hash)}catch(x){}setTimeout(function(){d.remove()},12000)})();
;(function(){/* Protection légère : pas de menu clic droit, de glisser-déposer ni d'appui long « enregistrer l'image » sur les photos */
function isImg(e){var t=e.target;return t&&t.closest&&t.closest("img,.ph,.im,#lb,#pv,.fr")}
document.addEventListener("contextmenu",function(e){if(isImg(e))e.preventDefault()},true);
document.addEventListener("dragstart",function(e){if(e.target&&e.target.tagName==="IMG")e.preventDefault()},true);
})();

;(function(){/* Loupe haute qualité sur les photos de la lightbox et de l'aperçu boutique */
var lens=null,L=240;
function mk(){if(lens)return lens;lens=document.createElement("div");lens.className="lupe";document.body.appendChild(lens);return lens}
function hide(){if(lens)lens.style.display="none"}
var ZC={};
function zoomOf(img){var u=img.dataset.zoom;if(!u)return null;var c=ZC[u];if(!c){c=ZC[u]={url:u,ok:false,im:new Image()};c.im.onload=function(){c.ok=true};c.im.onerror=function(){c.ok=false};c.im.src=u}return c}
function show(img,cx,cy,touch){
  var r=img.getBoundingClientRect();if(!r.width||!img.naturalWidth)return;var pd=parseFloat(getComputedStyle(img).paddingLeft)||0;if(pd)r={left:r.left+pd,top:r.top+pd,right:r.right-pd,bottom:r.bottom-pd,width:r.width-2*pd,height:r.height-2*pd};
  if(cx<r.left||cx>r.right||cy<r.top||cy>r.bottom){hide();return}
  var Z=zoomOf(img),nw=Z&&Z.ok?Z.im.naturalWidth:img.naturalWidth;
  var l=mk(),s=innerWidth<700?170:L,z=Math.max(2.2,nw/r.width),x=cx-r.left,y=cy-r.top,ly=touch?cy-s-26:cy-s/2;
  var src=Z&&Z.ok?Z.url:(img.currentSrc||img.src);if(l._src!==src){l._src=src;l.style.backgroundImage="url('"+src+"')";var pre=new Image();pre.src=src}
  l.style.display="block";l.style.width=l.style.height=s+"px";l.style.left=(cx-s/2)+"px";l.style.top=ly+"px";l.style.backgroundSize=(r.width*z)+"px "+(r.height*z)+"px";l.style.backgroundPosition=Math.min(0,Math.max(s-r.width*z,s/2-x*z))+"px "+Math.min(0,Math.max(s-r.height*z,s/2-y*z))+"px";
}
window.attachLoupe=function(img){
  if(img._lp)return;img._lp=1;
  img.addEventListener("mousemove",function(e){show(img,e.clientX,e.clientY);img.style.cursor="none"});
  img.addEventListener("mouseleave",hide);
  img.addEventListener("touchstart",function(e){var t=e.touches[0];show(img,t.clientX,t.clientY,1)},{passive:true});
  img.addEventListener("touchmove",function(e){if(window.__sw)return;var t=e.touches[0];show(img,t.clientX,t.clientY,1)},{passive:true});
  img.addEventListener("touchend",hide);img.addEventListener("touchcancel",hide);
};
window.hideLoupe=hide;
document.addEventListener("keydown",function(e){if(e.key==="Escape")hide()});
new MutationObserver(function(){var lb=document.getElementById("lb");if(lb&&!lb.classList.contains("open"))hide();var p=document.getElementById("pv");if(p){var i=p.querySelector(".vf img");if(i)attachLoupe(i)}else if(!document.getElementById("pv"))hide()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
})();
;(function(){/* Flèche « faire défiler » en bas des pages à grande photo (Accueil, À propos, Matériel) : disparaît en fondu au défilement */
var d=document.createElement("button");d.type="button";d.id="sd";d.setAttribute("aria-label","Faire défiler vers le bas");
d.innerHTML='<i class="rp"></i><svg viewBox="0 0 24 40" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path class="c1" d="M5 14l7 7 7-7"/></svg>';
document.body.appendChild(d);
function upd(){var b=document.body,on=!b.classList.contains("sr");
  var o=on?Math.max(0,1-scrollY/(innerHeight*.22)):0;d.style.opacity=o;d.style.visibility=o>0.01?"visible":"hidden";d.style.pointerEvents=o>0.3?"auto":"none"}
addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);addEventListener("hashchange",function(){setTimeout(upd,60)});
new MutationObserver(upd).observe(document.body,{attributes:true,attributeFilter:["class"]});
d.addEventListener("click",function(){scrollTo({top:innerHeight-40,behavior:"smooth"})});
upd();
})();

;(function(){/* Barre de recherche : exemples tapés lettre par lettre dans le champ (montagne, cerf, rapace, soleil) */
var W=window.L==="en"?["mountain","deer","bird","sunset"]:window.L==="es"?["montaña","ciervo","ave","atardecer"]:["montagne","cerf","rapace","soleil"],wi=0,ci=0,del=false;
function ins(){return [].slice.call(document.querySelectorAll("#si,.si"))}
function set(t){ins().forEach(function(e){e.setAttribute("placeholder",t||" ")})}
ins().forEach(function(e){e.setAttribute("aria-label","Rechercher")});
if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches){set("Rechercher");return}
function tick(){
  if(document.hidden||!document.querySelector(".sw.open")){ci=0;del=false;wi=0;set("");setTimeout(tick,300);return}
  var w=W[wi],d;
  if(!del){ci++;set(w.slice(0,ci));if(ci>=w.length){del=true;d=1500}else d=100+Math.random()*70}
  else{ci--;set(w.slice(0,ci));if(ci<=0){del=false;wi=(wi+1)%W.length;d=450}else d=45}
  setTimeout(tick,d)
}
tick()
})();

;(function(){/* Page À propos : la citation s'écrit lettre par lettre, comme à la main */
[].forEach.call(document.querySelectorAll("#contact h2"),function(h){
h.setAttribute("aria-label",[].map.call(h.children,function(x){return x.textContent}).join(" "));
var n=0;[].forEach.call(h.children,function(sp){var t=sp.textContent;sp.textContent="";sp.setAttribute("aria-hidden","true");
  Array.from(t).forEach(function(ch){var l=document.createElement("span");l.className="l";l.style.setProperty("--i",n++);l.textContent=ch;sp.appendChild(l)})})})
})();
;(function(){window.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("#n a");if(!a)return;setTimeout(function(){var n=document.getElementById("n"),bg=document.getElementById("b");if(n)n.classList.remove("open");if(bg)bg.classList.remove("open")},0)},true)})();
;(function(){/* Loupe flottante en verre, en haut à droite, pendant le défilement de la galerie : remplace la loupe de la barre, comme le panier en bas à droite */
var q=document.createElement("button");q.type="button";q.id="iq";q.setAttribute("aria-label","Rechercher");q.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.05" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>';document.body.appendChild(q);
var H=document.querySelector("header:not(.bt)"),P=document.getElementById("portfolio"),B=document.body,LB=document.getElementById("lb");
function up(){var y=window.scrollY||document.documentElement.scrollTop,r=P&&P.getBoundingClientRect(),sw=H&&H.querySelector(".sw"),on=!!(H&&r&&y>=40&&r.top<innerHeight*.5&&r.bottom>innerHeight*.5&&!B.classList.contains("bq")&&!B.classList.contains("cp")&&!B.classList.contains("ap")&&!B.classList.contains("atb")&&!(sw&&sw.classList.contains("open"))&&!(LB&&LB.classList.contains("open")));var was=B.classList.contains("gq");if(on)q.style.top=Math.round(Math.max(H.getBoundingClientRect().bottom,0)+14)+"px";if(on!==was){B.classList.toggle("gq",on);fly(on)}}
/* la loupe voyage lentement entre la barre et sa place en haut à droite  */
function fly(on){var sb=document.getElementById("sb");if(!sb||!q.animate||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  if(q._raf){cancelAnimationFrame(q._raf);q._raf=0;q.style.transform=q.style.opacity="";sb.style.opacity="";sb.style.transition=""}if(q._an)q._an.cancel();
  var b=q.getBoundingClientRect();if(!b.width)return;
  if(on){var a=sb.getBoundingClientRect();if(!a.width)return;var T="translate("+Math.round(a.left+a.width/2-b.left-b.width/2)+"px,"+Math.round(a.top+a.height/2-b.top-b.height/2)+"px) scale("+Math.max(.3,a.width/b.width).toFixed(3)+")";
    q._an=q.animate([{transform:T,opacity:1},{transform:"none",opacity:1}],{duration:1700,easing:"cubic-bezier(.45,.05,.25,1)"});return}
  /* retour : la loupe rapetisse jusqu'à la taille exacte de celle du menu, en suivant sa place pendant que la barre change de taille, puis les deux se fondent l'une dans l'autre */
  var gi=q.querySelector("svg"),gs=gi.getBoundingClientRect().width||38,cx=b.left+b.width/2,cy=b.top+b.height/2,t0=performance.now(),D=1300,ez=function(k){return (1-Math.cos(Math.PI*k))/2},cl=function(x){return x<0?0:x>1?1:x};
  sb.style.transition="none";sb.style.opacity="0";
  (function st(now){var k=cl((now-t0)/D),e=ez(k),sv=sb.querySelector("svg")||sb,a=sv.getBoundingClientRect(),s=a.width?a.width/gs:.5,tx=(a.left+a.width/2-cx)*e,ty=(a.top+a.height/2-cy)*e;
    q.style.transform="translate("+tx.toFixed(1)+"px,"+ty.toFixed(1)+"px) scale("+(1+(s-1)*e).toFixed(3)+")";q.style.opacity=String(1-cl((k-.55)/.4));sb.style.opacity=String(cl((k-.6)/.4));
    if(k<1)q._raf=requestAnimationFrame(st);else{q._raf=0;q.style.transform=q.style.opacity="";sb.style.opacity="";requestAnimationFrame(function(){sb.style.transition=""})}})(t0)}
q.onclick=function(e){e.stopPropagation();B.classList.remove("gq");fly(false);if(window.sh)window.sh();var sb=document.getElementById("sb");if(sb)sb.click()};
window.addEventListener("scroll",up,{passive:true});window.addEventListener("resize",up);setInterval(up,500);up()})();


;(function(){var c=document.getElementById("contact");if(!c)return;var cur=0,run=0;
function tg(){var h=window.innerHeight,p=Math.max(0,Math.min(1,(window.scrollY||0)/(h*.7)));return p*p*(3-2*p)*h*.5}
function st(){var g=tg();cur+=(g-cur)*.14;if(Math.abs(g-cur)<.4)cur=g;c.style.setProperty("--fz",cur.toFixed(1)+"px");if(cur!==g)run=requestAnimationFrame(st);else run=0}
function go(){if(!run)run=requestAnimationFrame(st)}
window.addEventListener("scroll",go,{passive:true});window.addEventListener("resize",go);go()})();

;(function(){/* Page Matériel : gouttes qui tombent sur le matériel et les cailloux de la photo d'accueil, en perspective (vue plongeante : les gouttes convergent vers le centre, les impacts proches de l'objectif sont plus grands). Canvas léger, s'arrête hors écran */
var c=document.getElementById("contact"),ct=c&&c.querySelector(".ct.gm");if(!c||!ct)return;
if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var cv=document.createElement("canvas");cv.id="rain";cv.setAttribute("aria-hidden","true");c.insertBefore(cv,ct);
var x=cv.getContext("2d"),W=0,H=0,D=1,ev=[],raf=0,last=0,acc=0,CX=0,CY=0,TAU=6.2832;
function size(){var r=c.getBoundingClientRect();W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));D=Math.min(window.devicePixelRatio||1,2);cv.width=Math.round(W*D);cv.height=Math.round(H*D);x.setTransform(D,0,0,D,0,0);CX=W*.5;CY=H*.56}
function vis(){return document.body.classList.contains("cp")&&!document.hidden&&(window.scrollY||0)<innerHeight*1.05}
function spawn(){var ty=H*(.16+Math.random()*.72),tx=W*(.03+Math.random()*.94),dep=ty/H,s=(.55+dep*.95)*(.8+Math.random()*.4);
  ev.push({tx:tx,ty:ty,s:s,t:0,ft:.14+Math.random()*.07,imp:false,p:[],asp:.55+dep*.22})}
function splash(e){e.imp=true;var n=5+Math.round(Math.random()*4);for(var i=0;i<n;i++){var a=Math.random()*TAU,v=(40+Math.random()*85)*e.s;e.p.push({a:a,v:v,h:(30+Math.random()*60)*e.s,r:.5+Math.random()*.6})}}
function frame(t){raf=0;if(!vis()){x.clearRect(0,0,W,H);ev.length=0;return}
  var dt=Math.min(.05,(t-last)/1000||.016);last=t;x.clearRect(0,0,W,H);
  acc+=dt*(W*H>900000?5:3.2);while(acc>=1){acc-=1;if(ev.length<44)spawn()}
  for(var i=ev.length-1;i>=0;i--){var e=ev[i];e.t+=dt;
    if(!e.imp){var k=e.t/e.ft;if(k>=1){splash(e);e.t=0;continue}
      /* la goutte s'éloigne de l'objectif : elle glisse vers le centre en rapetissant */
      var off=.26*(1-k*k),px=e.tx+(e.tx-CX)*off,py=e.ty+(e.ty-CY)*off,qx=e.tx+(e.tx-CX)*(off+.05),qy=e.ty+(e.ty-CY)*(off+.05),sc=.55+.45*k;
      x.strokeStyle="rgba(228,235,243,"+(.12+.5*k).toFixed(3)+")";x.lineWidth=(.7+1.1*sc)*e.s*.9;x.lineCap="round";x.beginPath();x.moveTo(qx,qy);x.lineTo(px,py);x.stroke();
      x.fillStyle="rgba(244,248,252,"+(.25+.55*k).toFixed(3)+")";x.beginPath();x.arc(px,py,(.9+.9*sc)*e.s*.8,0,TAU);x.fill();continue}
    var T=e.t,life=.7;if(T>life){ev.splice(i,1);continue}
    var q=T/life,e1=1-Math.pow(1-q,2.2),ra=(3+25*e1)*e.s;
    x.lineWidth=(1.15-.5*q)*Math.max(.7,e.s*.8);x.strokeStyle="rgba(232,238,246,"+((1-q)*(1-q)*.7).toFixed(3)+")";x.beginPath();x.ellipse(e.tx,e.ty,ra,ra*e.asp,0,0,TAU);x.stroke();
    if(q>.12){var r2=ra*.6;x.strokeStyle="rgba(232,238,246,"+((1-q)*.38).toFixed(3)+")";x.lineWidth=.7;x.beginPath();x.ellipse(e.tx,e.ty,r2,r2*e.asp,0,0,TAU);x.stroke()}
    if(T<.2){var g=1-T/.2;x.fillStyle="rgba(255,255,255,"+(.75*g).toFixed(3)+")";x.beginPath();x.ellipse(e.tx,e.ty,(1.2+2.2*g)*e.s,(1.2+2.2*g)*e.s*e.asp,0,0,TAU);x.fill();
      var gl=x.createRadialGradient(e.tx,e.ty,0,e.tx,e.ty,12*e.s);gl.addColorStop(0,"rgba(255,255,255,"+(.28*g).toFixed(3)+")");gl.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=gl;x.beginPath();x.arc(e.tx,e.ty,12*e.s,0,TAU);x.fill()}
    /* gouttelettes : elles montent vers l'objectif (donc vers le bord de l'image en s'écartant) avant de retomber */
    for(var j=0;j<e.p.length;j++){var d=e.p[j],tt=Math.min(T,.5),rr=d.v*tt*.55,hh=d.h*tt-380*tt*tt*e.s*.5;if(hh<0&&tt>.1)continue;var al=Math.max(0,1-T/.5)*.85;if(al<=0)continue;
      var dx=Math.cos(d.a)*rr,dy=Math.sin(d.a)*rr*e.asp-Math.max(0,hh)*.55;x.fillStyle="rgba(236,242,249,"+al.toFixed(3)+")";x.beginPath();x.arc(e.tx+dx,e.ty+dy,d.r*e.s*.9+.2,0,TAU);x.fill()}
  }
  raf=requestAnimationFrame(frame)}
function go(){if(vis()){var r=c.getBoundingClientRect();if(!W||Math.abs(r.width-W)>2||Math.abs(r.height-H)>2)size();if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}}
addEventListener("resize",function(){W=0;go()});addEventListener("scroll",go,{passive:true});document.addEventListener("visibilitychange",go);
new MutationObserver(go).observe(document.body,{attributes:true,attributeFilter:["class"]});setInterval(go,700);go()})();
