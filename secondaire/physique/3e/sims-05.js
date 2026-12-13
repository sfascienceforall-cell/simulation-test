/* Chapitre 5 · Circuits en série et en dérivation */
(function(){
/* aides de dessin communes à ce chapitre (nov. 2026) : palette SFA, fond, composants de circuit, tracés animés */
var D = SFA.draw, P = D.palette, T = D.text, F = SFA.fmt, PI2 = 6.2832, G = 9.81;
var BG = "#f6f8fc", WC = "#34445c";
function rect(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect&&r) g.roundRect(x,y,w,h,r); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); }
function circ(c,x,y,r,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.arc(x,y,r,0,PI2); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke();} }
function ln(c,a,b,col,w,dash){ D.line(c,a[0],a[1],b[0],b[1],col||WC,w||3,dash); }
/* canvas à hauteur proportionnelle : rd (grand écran), rm (téléphone) */
function mkc(k,rd,rm){ var c=k.canvas(300), b=c.resize; c.resize=function(){ c.ratio=(c.cv.parentNode&&c.cv.parentNode.clientWidth<500)?(rm||rd):rd; b(); }; c.resize(); return c; }
function paper(c,top,bot){ var g=c.ctx; if(top){ var gr=g.createLinearGradient(0,0,0,c.H); gr.addColorStop(0,top); gr.addColorStop(1,bot||top); g.fillStyle=gr; } else g.fillStyle=BG; g.fillRect(0,0,c.W,c.H); }
function fs(c){ return c.W<430?11.5:12.5; }
function lab(c,s,x,y,col,o){ o=o||{}; o.color=col||P.ink; o.size=o.size||fs(c); T(c,s,x,y,o); }
function chip(c,s,x,y,col,o){ o=o||{}; o.color=col||P.ink; o.size=o.size||fs(c); D.label(c,s,x,y,o); }
/* fil (polyligne) et déplacement le long d'un chemin */
function wire(c,pts,col,w){ var g=c.ctx; g.save(); g.strokeStyle=col||WC; g.lineWidth=w||3; g.lineJoin="round"; g.lineCap="round"; g.beginPath(); pts.forEach(function(p,i){ if(i) g.lineTo(p[0],p[1]); else g.moveTo(p[0],p[1]); }); g.stroke(); g.restore(); }
function plen(pts){ var s=0; for(var i=1;i<pts.length;i++) s+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); return s; }
function ppos(pts,s){ for(var i=1;i<pts.length;i++){ var dx=pts[i][0]-pts[i-1][0],dy=pts[i][1]-pts[i-1][1],l=Math.hypot(dx,dy)||1e-6; if(s<=l||i===pts.length-1){ var u=Math.min(1,s/l); return [pts[i-1][0]+dx*u,pts[i-1][1]+dy*u,Math.atan2(dy,dx)]; } s-=l; } return [pts[0][0],pts[0][1],0]; }
function flow(c,pts,ph,n,col,r){ var L=plen(pts); for(var i=0;i<n;i++){ var u=(((i/n+ph)%1)+1)%1, p=ppos(pts,u*L); circ(c,p[0],p[1],r||3,col); } }
/* lampe (symbole normalisé) : b = éclat 0..1,3 */
function lamp(c,x,y,r,b,burn){ b=Math.max(0,Math.min(b||0,1.4)); var g=c.ctx, a=Math.min(1,b);
  if(b>0.03) D.glow(c,x,y,r*(2+b*1.6),"#ffc933",Math.min(0.9,0.2+0.5*b));
  var gr=g.createRadialGradient(x-r*0.3,y-r*0.3,r*0.1,x,y,r); gr.addColorStop(0,"rgb(255,"+Math.round(255-4*a)+","+Math.round(255-95*a)+")"); gr.addColorStop(1,"rgb("+Math.round(236+19*a)+","+Math.round(240-34*a)+","+Math.round(246-150*a)+")");
  circ(c,x,y,r,gr,burn?P.red:"#26364d",2.2);
  g.save(); g.strokeStyle=burn?P.red:"#26364d"; g.lineWidth=1.8; g.lineCap="round"; var d=r*0.68; g.beginPath(); g.moveTo(x-d,y-d); g.lineTo(x+d,y+d); g.moveTo(x+d,y-d); g.lineTo(x-d,y+d); g.stroke(); g.restore(); }
/* pile : le trait long (+) est du côté de l'angle 0 ; ang tourne le symbole */
function pile(c,x,y,ang,show){ var g=c.ctx; g.save(); g.translate(x,y); g.rotate(ang||0); rect(c,-16,-22,32,44,BG);
  g.strokeStyle=WC; g.lineCap="round"; g.lineWidth=2.6; g.beginPath(); g.moveTo(5,-16); g.lineTo(5,16); g.stroke();
  g.lineWidth=6; g.beginPath(); g.moveTo(-5,-9); g.lineTo(-5,9); g.stroke(); g.lineWidth=3; g.beginPath(); g.moveTo(-26,0); g.lineTo(-5,0); g.moveTo(5,0); g.lineTo(26,0); g.stroke(); g.restore();
  var ca=Math.cos(ang||0), sa=Math.sin(ang||0); if(show!==false) T(c,"+",x+ca*14+sa*14,y+sa*14-ca*14,{size:14,color:P.red}); }
function meter(c,x,y,sym,col,r){ circ(c,x,y,r||16,"#fff",col||P.ink,2.6); T(c,sym,x,y+1,{size:(r||16)*0.95,color:col||P.ink}); }
/* interrupteur horizontal centré en (x,y) */
function sw(c,x,y,closed,w){ w=w||44; rect(c,x-w/2,y-12,w,24,BG); ln(c,[x-w/2,y],[x-w*0.3,y]); ln(c,[x+w*0.3,y],[x+w/2,y]);
  if(closed) ln(c,[x-w*0.3,y],[x+w*0.3,y]); else ln(c,[x-w*0.3,y],[x+w*0.22,y-w*0.3]); circ(c,x-w*0.3,y,3.4,"#fff",WC,2); circ(c,x+w*0.3,y,3.4,"#fff",WC,2); }
function resis(c,x,y,w,txt,col){ rect(c,x-w/2,y-9,w,18,"#fff",col||WC,2.4,3); if(txt) T(c,txt,x,y+1,{size:11.5,color:col||WC}); }
/* appareil de mesure rectangulaire (afficheur) */
function lcd(c,s,x,y,w,h,col,cap){ D.display(c,s,x,y,{w:w,h:h,color:col||"#13233a",caption:cap}); }
function bar(c,x,y,w,h,u,col,bg){ rect(c,x,y,w,h,bg||"#e4e9f1",null,0,h/2); if(u>0) rect(c,x,y,Math.max(h,w*Math.min(1,u)),h,col||P.acc,null,0,h/2); }
function at(c,x,y,ang,fn){ var g=c.ctx; g.save(); g.translate(x,y); g.rotate(ang); fn(); g.restore(); }
function rectPath(x0,y0,x1,y1){ return [[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]]; }
function arrowAt(c,x,y,ang,col,sz){ var g=c.ctx; g.save(); g.translate(x,y); g.rotate(ang); g.fillStyle=col||P.ink; g.beginPath(); g.moveTo(sz||9,0); g.lineTo(-(sz||9)*0.6,-(sz||9)*0.62); g.lineTo(-(sz||9)*0.6,(sz||9)*0.62); g.closePath(); g.fill(); g.restore(); }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function SIM(id,fn){ var m=META[id]; if(!m) throw new Error("meta "+id); m.build=fn; SFA.sim(m); }
/* ===== EL : composants de circuit du style « labo épuré » (lot D, 13/12/2026), dessinés avec P3A =====
   Copié à l'identique dans sims-04, sims-05 et sims-06 (chaque fichier est autonome). */
var EL = (function(){
  function P(){ return window.P3A; }
  /* globe d'ampoule à filament : centre (x, y), rayon r, éclat g (0..1) ; broken : filament grillé (coupé, verre terni) */
  function bulb(ctx,x,y,r,g,broken){ var X=P(), hot=broken?0:X.cl(g,0,1);
    if (hot>0.04){ var hr=r*(1.3+0.9*hot), hg=ctx.createRadialGradient(x,y,r*0.4,x,y,hr); hg.addColorStop(0,"rgba(255,206,110,"+(0.42*hot+0.06)+")"); hg.addColorStop(1,"rgba(255,206,110,0)"); ctx.fillStyle=hg; ctx.beginPath(); ctx.arc(x,y,hr,0,6.283); ctx.fill(); }
    var nb=r*0.52, by0=y+r*0.82, bh=r*0.5;
    for (var i=0;i<4;i++){ ctx.fillStyle=X.lg(ctx,x-nb/2,0,x+nb/2,0,[[0,"#8d939b"],[0.45,"#eef1f4"],[1,"#7a8089"]]); X.rr(ctx,x-nb/2-(i%2?0:1.2),by0+i*bh/4,nb+(i%2?0:2.4),bh/4+0.5,2); ctx.fill(); }
    ctx.save(); ctx.beginPath(); ctx.arc(x,y,r,Math.PI*0.7,Math.PI*2.3); ctx.lineTo(x+nb/2,by0+1); ctx.lineTo(x-nb/2,by0+1); ctx.closePath();
    var gg=ctx.createRadialGradient(x-r*0.35,y-r*0.4,r*0.05,x,y,r*1.1); gg.addColorStop(0,"rgba(255,255,255,.95)");
    gg.addColorStop(0.65,broken?"rgba(200,204,210,.6)":hot>0.05?"rgba(255,238,196,"+(0.3+0.6*hot)+")":"rgba(226,234,243,.55)"); gg.addColorStop(1,broken?"rgba(150,156,166,.7)":hot>0.05?"rgba(255,206,130,"+(0.3+0.5*hot)+")":"rgba(180,196,212,.6)");
    var night=X.dk(ctx)&&hot>0.05;
    if (night) X.raw(ctx,function(){ var gn=ctx.createRadialGradient(x-r*0.3,y-r*0.3,r*0.05,x,y,r*1.1); gn.addColorStop(0,"rgba(255,255,245,"+(0.45+0.55*hot)+")"); gn.addColorStop(0.6,"rgba(255,240,180,"+(0.25+0.7*hot)+")"); gn.addColorStop(1,"rgba(255,205,110,"+(0.2+0.65*hot)+")"); ctx.fillStyle=gn; ctx.fill(); ctx.strokeStyle="rgba(255,230,170,.7)"; ctx.lineWidth=1.2; ctx.stroke(); });
    else { ctx.fillStyle=gg; ctx.fill(); ctx.strokeStyle="rgba(90,105,125,.6)"; ctx.lineWidth=1.2; ctx.stroke(); }
    ctx.restore();
    var fy=y-r*0.05, fw=r*0.6; ctx.strokeStyle="#6c737d"; ctx.lineWidth=1.1; ctx.beginPath(); ctx.moveTo(x-fw/2,fy); ctx.lineTo(x-nb*0.25,by0); ctx.moveTo(x+fw/2,fy); ctx.lineTo(x+nb*0.25,by0); ctx.stroke();
    var fc = hot<0.05?"#4a4f57": hot<0.35?"rgb("+Math.round(120+300*hot)+","+Math.round(50+60*hot)+",30)" : "rgb(255,"+Math.round(150+105*Math.min(1,(hot-0.35)/0.65))+","+Math.round(60+170*Math.max(0,(hot-0.5)/0.5))+")";
    function fil(){ ctx.strokeStyle=night?"rgb(255,"+Math.round(225+30*hot)+","+Math.round(150+100*hot)+")":fc; ctx.lineWidth=night?1.6+0.8*hot:1.6; ctx.beginPath(); var pen=false;
      for (var j=0;j<=40;j++){ var u=j/40, xx=x-fw/2+fw*u, yy=fy+Math.sin(u*Math.PI*12)*r*0.06; if (broken && u>0.44 && u<0.6){ pen=false; continue; } if (broken && u>=0.6) yy+=r*0.12*(u-0.6)/0.4; pen?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy); pen=true; } ctx.stroke(); }
    if (night) X.raw(ctx,fil); else fil();
    ctx.strokeStyle="rgba(255,255,255,.7)"; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(x,y,r*0.76,3.6,4.3); ctx.stroke(); }
  /* hauteur totale de la lampe au-dessus du fil (pour la mise en page) */
  function lampH(r){ return Math.max(10,r*0.52)/2+3+r*2.32; }
  /* lampe sur sa douille : (x, y) = milieu de la douille, posée sur le fil ; o.lift (0..1) : ampoule dévissée ; o.broken : grillée */
  function lamp(ctx,x,y,r,g,o){ o=o||{}; var X=P(), lift=X.cl(o.lift||0,0,1), sw=r*1.8, shh=Math.max(10,r*0.52);
    ctx.save(); ctx.shadowColor="rgba(15,27,45,.18)"; ctx.shadowBlur=4; ctx.shadowOffsetY=1.5;
    ctx.fillStyle=X.lg(ctx,0,y-shh/2,0,y+shh/2,[[0,"#5d6672"],[1,"#2f353e"]]); X.rr(ctx,x-sw/2,y-shh/2,sw,shh,4); ctx.fill(); ctx.restore();
    [-1,1].forEach(function(s){ ctx.fillStyle="#c9ced6"; ctx.beginPath(); ctx.arc(x+s*(sw/2-4.5),y,2.4,0,6.283); ctx.fill(); });
    var nb=r*0.56, top=y-shh/2;
    ctx.fillStyle=X.lg(ctx,x-nb/2-3,0,x+nb/2+3,0,[[0,"#6b737e"],[0.5,"#a3abb5"],[1,"#5a626c"]]); X.rr(ctx,x-nb/2-3,top-4,nb+6,5,1.5); ctx.fill();
    /* dévissage : l'ampoule monte en tournant, puis se couche à droite de sa douille */
    var u1=X.cl(lift/0.35,0,1), u2=X.ease((lift-0.35)/0.65), bx=x+u2*(r*0.9+5), by=top-3-u1*r*0.55*(1-u2)-u2*r*0.45, ang=u2*1.35+Math.sin(u1*Math.PI*3)*0.04*(1-u2);
    if (lift>0.02 && u2<0.6){ ctx.strokeStyle="rgba(40,50,64,.35)"; ctx.lineWidth=1; for (var i=0;i<3;i++){ ctx.beginPath(); ctx.moveTo(x-nb/2,top-4-i*2.2); ctx.lineTo(x+nb/2,top-5-i*2.2); ctx.stroke(); } }
    ctx.save(); ctx.translate(bx,by); ctx.rotate(ang); ctx.translate(-bx,-by); bulb(ctx,bx,by-r*1.32,r,g,o.broken); ctx.restore(); }
  /* résistance (corps beige, bagues de couleur) centrée en (x, y), le long de l'axe ang (0 : horizontale) */
  function resistor(ctx,x,y,len,th,ang,bands){ var X=P(); ctx.save(); ctx.translate(x,y); ctx.rotate(ang||0);
    ctx.save(); ctx.shadowColor="rgba(15,27,45,.15)"; ctx.shadowBlur=4; ctx.shadowOffsetY=1; ctx.fillStyle=X.lg(ctx,0,-th/2,0,th/2,[[0,"#f1e2bf"],[0.5,"#e0c891"],[1,"#bc9b60"]]); X.rr(ctx,-len/2,-th/2,len,th,th*0.45); ctx.fill(); ctx.restore();
    (bands||[["#7b4a20",0.24],["#d1342b",0.38],["#161616",0.52],["#cda434",0.8]]).forEach(function(b){ ctx.fillStyle=b[0]; ctx.fillRect(-len/2+len*b[1]-th*0.13,-th/2+1,th*0.26,th-2); }); ctx.restore(); }
  /* boîtier d'instrument clair (générateur) : coin (x0, y0), w × h */
  function box(ctx,x0,y0,w,h){ var X=P(); X.shadow(ctx,x0+w/2,y0+h+3,w*0.5,4,0.18);
    ctx.fillStyle=X.lg(ctx,0,y0,0,y0+h,[[0,"#f4f6f9"],[1,"#d4dbe3"]]); X.rr(ctx,x0,y0,w,h,9); ctx.fill(); ctx.strokeStyle="#b9c1cc"; ctx.lineWidth=1; ctx.stroke(); }
  /* borne : + rouge, − noire */
  function term(ctx,x,y,plus,o){ o=o||{}; var X=P(), col=plus?"#c0321d":"#20252d"; ctx.fillStyle="#2a3038"; ctx.beginPath(); ctx.arc(x,y,6,0,6.283); ctx.fill(); ctx.fillStyle=col; ctx.beginPath(); ctx.arc(x,y,3.8,0,6.283); ctx.fill();
    if (o.lab!==false) X.T(ctx,plus?"+":"−",x+(o.dx==null?10:o.dx),y+(o.dy==null?-11:o.dy),{s:14,w:800,c:col}); }
  /* générateur de tension continue : boîtier, afficheur, bornes + (yP) et − (yM) sur le bord droit ; o.knob : réglage 0..1 */
  function gen(ctx,x0,y0,w,h,txt,yP,yM,o){ o=o||{}; var X=P(), C=X.C; box(ctx,x0,y0,w,h);
    X.lcd(ctx,txt,x0+w/2,y0+22,w-14,30,{s:o.s||15}); if (o.cap!==false) X.T(ctx,o.cap||"générateur",x0+w/2,y0-11,{s:13,w:800,c:C.ink2});
    var kn=null; if (o.knob!=null && h>86){ var kx=x0+w*0.42, ky=(y0+40+y0+h)/2, kr=Math.min(w*0.18,15,(h-48)*0.3);
      ctx.fillStyle="#cfd5dd"; ctx.beginPath(); ctx.arc(kx,ky,kr*1.2,0,6.283); ctx.fill();
      var gk=ctx.createRadialGradient(kx-kr*0.3,ky-kr*0.3,1,kx,ky,kr); gk.addColorStop(0,"#6b7584"); gk.addColorStop(1,"#2e3540"); ctx.fillStyle=gk; ctx.beginPath(); ctx.arc(kx,ky,kr,0,6.283); ctx.fill();
      var an=-2.4+4.8*X.cl(o.knob,0,1); ctx.strokeStyle="#fff"; ctx.lineWidth=2.4; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(kx+Math.sin(an)*kr*0.3,ky-Math.cos(an)*kr*0.3); ctx.lineTo(kx+Math.sin(an)*kr*0.85,ky-Math.cos(an)*kr*0.85); ctx.stroke(); kn=[kx,ky,kr]; }
    term(ctx,x0+w-11,yP,true); term(ctx,x0+w-11,yM,false,{dy:12}); return {p:[x0+w-11,yP], m:[x0+w-11,yM], knob:kn}; }
  /* générateur compact (afficheur, bornes) centré entre les fils yT (haut) et yB (bas) ; renvoie les chemins des fils vers (xc, yT) et (xc, yB) */
  function genC(ctx,x0,w,yT,yB,txt,o){ o=o||{}; var X=P(), C=X.C, h=o.h||92, y0=(o.cy!=null?o.cy:(yT+yB)/2)-h/2, xc=x0+w+(o.gap||8);
    var g=gen(ctx,x0,y0,w,h,txt,y0+50,y0+h-14,{s:o.s,cap:o.cap===undefined?false:o.cap});
    var up=[g.p,[xc,g.p[1]],[xc,yT]], dn=[[xc,yB],[xc,g.m[1]],g.m];
    X.wire(ctx,up,C.line,2.4); X.wire(ctx,dn,C.line,2.4); return {xc:xc, up:up, dn:dn, p:g.p, m:g.m}; }
  /* appareil de mesure branché sur un fil (ampèremètre, voltmètre) : centre (x, y) ; o.sym « A » ou « V », o.cap légende */
  function meter(ctx,x,y,w,h,txt,o){ o=o||{}; var X=P(), C=X.C; X.shadow(ctx,x,y+h/2+3,w*0.5,4,0.18);
    ctx.fillStyle=X.lg(ctx,0,y-h/2,0,y+h/2,[[0,"#f4f6f9"],[1,"#d8dee6"]]); X.rr(ctx,x-w/2,y-h/2,w,h,7); ctx.fill(); ctx.strokeStyle=o.bd||"#b9c1cc"; ctx.lineWidth=o.bd?1.6:1; ctx.stroke();
    var pad=o.sym?h*0.72:7; ctx.fillStyle="#2a313b"; X.rr(ctx,x-w/2+pad,y-h/2+6,w-pad-7,h-12,4); ctx.fill(); ctx.fillStyle=o.scr||"#e9f3ea"; X.rr(ctx,x-w/2+pad+3,y-h/2+9,w-pad-13,h-18,3); ctx.fill();
    var fs=X.fit(ctx,txt,o.s||15,w-pad-20,600,11,true); ctx.save(); ctx.font="600 "+fs+"px 'JetBrains Mono', ui-monospace, monospace"; ctx.fillStyle=o.tc||"#15301c"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(txt,x+(pad-7)/2,y+1); ctx.restore();
    if (o.sym){ var sx=x-w/2+pad/2+1, sr=Math.min(h*0.26,10); ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(sx,y,sr,0,6.283); ctx.fill(); ctx.strokeStyle=o.symc||C.ink2; ctx.lineWidth=1.6; ctx.stroke(); X.T(ctx,o.sym,sx,y+0.5,{s:11,w:800,c:o.symc||C.ink2}); }
    if (o.cap) X.T(ctx,o.cap,x,y-h/2-10,{s:11,w:700,c:C.muted}); }
  /* nœud de connexion */
  function node(ctx,x,y){ ctx.fillStyle=P().C.line; ctx.beginPath(); ctx.arc(x,y,3.8,0,6.283); ctx.fill(); }
  /* interrupteur à levier sur socle, centré en (x, y) sur le fil */
  function sw(ctx,x,y,w,closed){ var X=P(), h=Math.max(10,w*0.26);
    ctx.save(); ctx.shadowColor="rgba(15,27,45,.16)"; ctx.shadowBlur=4; ctx.shadowOffsetY=1.5; ctx.fillStyle=X.lg(ctx,0,y-h/2,0,y+h/2,[[0,"#5d6672"],[1,"#2f353e"]]); X.rr(ctx,x-w/2,y-h/2,w,h,4); ctx.fill(); ctx.restore();
    var a=x-w*0.3, b=x+w*0.3; [a,b].forEach(function(px){ ctx.fillStyle="#c9ced6"; ctx.beginPath(); ctx.arc(px,y-h/2,3,0,6.283); ctx.fill(); });
    var ang=closed?0:-0.55, L=b-a; ctx.save(); ctx.translate(a,y-h/2); ctx.rotate(ang); ctx.strokeStyle="#b8bec7"; ctx.lineWidth=4; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(L,0); ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,.6)"; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(2,-1); ctx.lineTo(L-2,-1); ctx.stroke(); ctx.fillStyle="#20252d"; X.rr(ctx,L*0.55,-5,L*0.3,6,2); ctx.fill(); ctx.restore(); }
  /* phase des points de courant : avance de dt × I × v (pixels) */
  function adv(ph,key,dt,I,v){ ph[key]=(ph[key]||0)+dt*I*(v||70); return ph[key]; }
  return {genC:genC, bulb:bulb, lamp:lamp, lampH:lampH, resistor:resistor, box:box, term:term, gen:gen, meter:meter, node:node, sw:sw, adv:adv, DOT:"#e9a21b"};
})();

var META={};
META["p3-c05-serie-derivation"]={
  id:"p3-c05-serie-derivation", ch:"c05", tag:"Classique",
  titre:"Série ou dérivation : ajoute des lampes",
  resume:"Les deux montages côte à côte, avec les mêmes lampes : compare l'éclat, la tension de chaque lampe et l'intensité débitée par le générateur.",
  but:"Les deux montages sont alimentés par un générateur de 6 V. Ajoute ou enlève des lampes (curseur, ou boutons − et + du montage en série) : observe l'éclat des lampes, la tension affichée au-dessus de chacune et l'intensité lue par l'ampèremètre. Clique un montage pour le mettre en avant.",
  aRetenir:"En série : loi d'unicité de l'intensité (la même partout) et loi d'additivité des tensions (U = U₁ + U₂ + …) : plus on ajoute de lampes, moins chacune brille. En dérivation : loi d'unicité des tensions (la même aux bornes de chaque branche) et loi des nœuds, ou additivité des intensités (I = I₁ + I₂ + …) : chaque lampe brille comme si elle était seule, mais le générateur débite davantage.",
  piege:"En dérivation, la tension n'est pas divisée : chaque lampe reçoit toute la tension du générateur. Et l'intensité ne se partage « moitié-moitié » que si les branches sont identiques. (Générateur idéal de 6 V ; lampes modélisées par une résistance fixe de 10 Ω.)",};
META["p3-c05-devisser"]={
  id:"p3-c05-devisser", ch:"c05", tag:"Interactif",
  titre:"Dévisser une lampe : les autres s'éteignent-elles ?",
  resume:"Dévisse une lampe dans un circuit en série et dans un circuit en dérivation : lesquelles s'éteignent ?",
  but:"Les deux circuits ont trois lampes identiques et un générateur de 6 V. Clique une lampe (ou coche une case) pour la dévisser : elle est dévissée dans les deux circuits à la fois. Compare les lampes qui restent allumées et l'intensité lue par chaque ampèremètre.",
  aRetenir:"En série, une lampe dévissée ouvre la seule boucle : plus de courant, tout s'éteint. En dérivation, chaque branche est indépendante : les autres lampes continuent de briller (c'est le montage des prises et des lampes d'une maison).",
  piege:"En dérivation, quand on dévisse une lampe, les autres ne brillent ni plus ni moins : leur tension est inchangée. Seule l'intensité débitée par le générateur diminue. (Générateur idéal.)",};
META["p3-c05-equivalente"]={
  id:"p3-c05-equivalente", ch:"c05", tag:"Graphique",
  titre:"Résistance équivalente de deux résistances",
  resume:"Deux résistances branchées sur 12 V, en série ou en dérivation : lis la résistance équivalente, l'intensité, et la courbe selon R₂.",
  but:"Règle R₁ et R₂, choisis le montage (ou clique le circuit) : les résistances se déplacent d'un montage à l'autre. Lis la résistance équivalente et l'intensité sous 12 V. Glisse sur le graphique pour changer R₂.",
  aRetenir:"En série : R = R₁ + R₂ (toujours plus grande que chacune). En dérivation : 1/R = 1/R₁ + 1/R₂, soit R = R₁R₂ / (R₁ + R₂) : toujours plus petite que la plus petite des deux. (Hors programme de 3e, pour aller plus loin.)",
  piege:"En dérivation, la résistance équivalente diminue quand on ajoute une branche, même si cette branche a une très grande résistance : on ajoute un chemin de plus pour le courant.",};
META["p3-c05-panne"]={
  id:"p3-c05-panne", ch:"c05", tag:"Jeu d'enquête",
  titre:"Chasse à la panne : trouve la coupure en peu de mesures",
  resume:"Un circuit en série ne marche pas : une lampe est grillée, un fil coupé ou un contact défectueux. Trouve la panne avec un voltmètre.",
  but:"Un élément du circuit est coupé, mais on ne le voit pas. Glisse les sondes du voltmètre sur deux points (ou clique les points, ou utilise les menus) : chaque nouvelle mesure est notée dans le carnet. Trouve la panne avec le moins de mesures possible, puis propose ton diagnostic : l'élément est remplacé et le courant passe.",
  aRetenir:"Dans une boucle en série interrompue, la tension du générateur apparaît entièrement aux bornes de la coupure et nulle part ailleurs (les éléments sains ne sont parcourus par aucun courant, donc pas de tension à leurs bornes). Un voltmètre qui affiche 6 V entoure donc la panne : on coupe le circuit en deux à chaque mesure.",
  piege:"Un élément sain en circuit coupé affiche 0 V : ce n'est pas lui qui est en cause. Ne conclus pas sur la lampe qui ne brille pas : aucune lampe ne brille quand la boucle est coupée. Si les sondes sont inversées, le voltmètre affiche −6 V.",};
var E=6, RL=10, PN=0.6;
function bri(I){ return Math.min(1.3, I*I*RL/PN); }
/* socle de lampe : sert à montrer une lampe dévissée */
function socket(c,x,y,open){ rect(c,x-12,y-8,24,16,"#d5dbe5","#7c8aa0",1.6,3); if(open){ circ(c,x-12,y,3,"#fff",WC,1.8); circ(c,x+12,y,3,"#fff",WC,1.8); } }

/* ---------- 1 · Série ou dérivation ---------- */
SIM("p3-c05-serie-derivation", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*0.975); }, function(w){ return Math.round(w*1.42); });
  function user(){ dm.stop(); }
  var n = k.slider("Nombre de lampes", 1, 5, 1, 2, "", user);
  var mt = k.seg("Montage mis en avant", [["s","En série"],["p","En dérivation"]], "s", user);
  var ro = k.readouts(["Intensité dans la branche principale","Tension par lampe","Intensité par lampe","Puissance reçue par lampe (U/6)²"]);
  var dm = X.demo(k, function(){ st.seq=-1; });
  var nt = k.note("","");
  var st = {t:0, last:0, ph:{}, seq:-1, hit:[], pan:[]};
  c.pointer(function(ty,p){
    if (ty==="down"){ for (var i=0;i<st.hit.length;i++){ var h=st.hit[i]; if (Math.hypot(p.x-h[0],p.y-h[1])<h[2]+6){ user(); n.set(X.cl(n.value+h[3],1,5)); k.redraw(); return; } }
      for (var j=0;j<st.pan.length;j++){ var q=st.pan[j]; if (p.y>q[1]&&p.y<q[1]+q[2]){ user(); mt.set(q[0]); k.redraw(); return; } } }
    if (ty==="move"){ var on=st.hit.some(function(h){ return Math.hypot(p.x-h[0],p.y-h[1])<h[2]+6; }); c.cv.style.cursor=on?"pointer":"default"; } });
  /* démo : 2, 3, 4, 5 lampes en série, puis les mêmes en dérivation (3,5 s par état) */
  var lp = k.loop(function(dt){ st.t+=dt;
    if (dm.on){ dm.t+=dt; var sq=Math.floor(dm.t/3.5)%8; if (sq!==st.seq){ st.seq=sq; n.set(sq%4+2); mt.set(sq<4?"s":"p"); } }
    k.redraw(); }); lp.play();
  function vals(N,ser){ var I=ser?E/(RL*N):N*E/RL, Il=ser?I:E/RL, Ul=ser?E/N:E; return {I:I, Il:Il, Ul:Ul, b:Ul*Ul/(E*E)}; }
  function stepBtn(ctx,x,y,r,s,on){ ctx.fillStyle=on?"#ffffff":"#eef1f5"; ctx.beginPath(); ctx.arc(x,y,r,0,6.283); ctx.fill(); ctx.strokeStyle=on?C.blue:"#c3cad4"; ctx.lineWidth=1.6; ctx.stroke(); X.T(ctx,s,x,y+0.5,{s:16,w:800,c:on?C.blue:"#9aa3ae"}); }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, N=n.value, sel=mt.value, dtp=st.t-st.last; st.last=st.t;
    var vs=vals(N,true), vp=vals(N,false), v=sel==="s"?vs:vp, fs=mob?12:14;
    X.labBg(ctx,W,H);
    var hh=mob?66:72, gw=mob?66:78, gx=18, yA=8+hh+10, rS=mob?20:26, xR=W-24, xc=gx+gw+8, xs0=xc+12;
    /* ---- en série ---- */
    var sp=(xR-10-xs0)/N, rr=Math.min(rS,sp*0.3), LHs=EL.lampH(rr);
    var y1=yA, hsP=Math.round(30+22+EL.lampH(rS)+62), yT=y1+30+22+EL.lampH(rS), yB=y1+hsP-22;
    st.hit=[]; st.pan=[["s",y1,hsP]];
    X.card(ctx,10,y1,W-20,hsP,{bd:sel==="s"?C.blue:null,bw:2});
    X.T(ctx,"en série",22,y1+17,{s:15,w:800,c:sel==="s"?C.blue:C.ink2,a:"left"});
    var bx=W-32, by=y1+17; stepBtn(ctx,bx,by,12,"+",N<5); stepBtn(ctx,bx-96,by,12,"−",N>1); X.T(ctx,N+" lampe"+(N>1?"s":""),bx-48,by,{s:14,w:800,c:C.ink2});
    st.hit.push([bx,by,12,1],[bx-96,by,12,-1]);
    var g1=EL.genC(ctx,gx,gw,yT,yB,"6,0 V",{h:84,s:mob?14:16,cy:y1+hsP/2+4});
    var pT=g1.up.concat([[xR,yT],[xR,yB]]).concat(g1.dn);
    X.wire(ctx,[[xc,yT],[xR,yT],[xR,yB],[xc,yB]],C.line,2.4);
    X.dots(ctx,pT,EL.adv(st.ph,"s",dtp,vs.I),EL.DOT,16,2.6);
    for (var i=0;i<N;i++){ var lx=xs0+sp*(i+0.5); EL.lamp(ctx,lx,yT,rr,Math.pow(vs.Ul/E,2)); X.T(ctx,X.fx(vs.Ul,1)+" V",lx,yT-LHs-10,{s:fs,w:800,c:"#8a5a00",halo:true}); }
    EL.meter(ctx,(xs0+xR)/2,yB,mob?104:118,30,X.fx(vs.I,2)+" A",{sym:"A",s:mob?14:16});
    /* ---- en dérivation : une branche verticale par lampe ---- */
    var spd=(xR-xs0)/N, rd=Math.min(rS,(spd-18)/2.4), LHd=EL.lampH(rd);
    var y2=y1+hsP+12, yTop=y2+34, ys=yTop+34+LHd, yBot=ys+36, yAm=yBot+34, hdP=yAm+22-y2;
    st.pan.push(["p",y2,hdP]);
    X.card(ctx,10,y2,W-20,hdP,{bd:sel==="p"?C.blue:null,bw:2});
    X.T(ctx,"en dérivation",22,y2+17,{s:15,w:800,c:sel==="p"?C.blue:C.ink2,a:"left"});
    var g2=EL.genC(ctx,gx,gw,yTop,yAm,"6,0 V",{h:84,s:mob?14:16});
    var xs=[], xa=[], xb=[]; for (i=0;i<N;i++){ xs.push(xs0+spd*(i+0.5)); xa.push(xs[i]-rd-7); xb.push(xs[i]+rd+7); }
    X.wire(ctx,[[xc,yTop],[xa[N-1],yTop]],C.line,2.4); X.wire(ctx,[[xb[0],yBot],[xb[N-1],yBot],[xb[N-1],yAm],[xc,yAm]],C.line,2.4);
    for (i=0;i<N;i++) X.wire(ctx,[[xa[i],yTop],[xa[i],ys],[xs[i],ys],[xb[i],ys],[xb[i],yBot]],C.line,2.4);
    /* points de courant : chaque fil porte la somme des branches qu'il alimente */
    X.dots(ctx,g2.up.concat([[xa[0],yTop]]),EL.adv(st.ph,"pm",dtp,vp.I),EL.DOT,16,2.6);
    for (i=0;i<N-1;i++){ X.dots(ctx,[[xa[i],yTop],[xa[i+1],yTop]],EL.adv(st.ph,"pa"+i,dtp,(N-1-i)*vp.Il),EL.DOT,16,2.6); X.dots(ctx,[[xb[i],yBot],[xb[i+1],yBot]],EL.adv(st.ph,"pb"+i,dtp,(i+1)*vp.Il),EL.DOT,16,2.6); }
    for (i=0;i<N;i++) X.dots(ctx,[[xa[i],yTop],[xa[i],ys],[xb[i],ys],[xb[i],yBot]],EL.adv(st.ph,"pw"+i,dtp,vp.Il),EL.DOT,16,2.6);
    X.dots(ctx,[[xb[N-1],yBot],[xb[N-1],yAm],[xc,yAm]].concat(g2.dn),EL.adv(st.ph,"pr",dtp,vp.I),EL.DOT,16,2.6);
    for (i=0;i<N;i++){ EL.lamp(ctx,xs[i],ys,rd,1); X.T(ctx,"6,0 V",xs[i],ys-LHd-12,{s:fs,w:800,c:"#8a5a00",halo:true}); X.T(ctx,X.fx(vp.Il,2)+" A",xs[i],ys+19,{s:fs,w:800,c:C.ink2,halo:true}); }
    if (N>1) for (i=0;i<N;i++){ if (i<N-1) EL.node(ctx,xa[i],yTop); if (i>0) EL.node(ctx,xb[i],yBot); }
    EL.meter(ctx,(xs0+xR)/2,yAm,mob?104:118,30,X.fx(vp.I,2)+" A",{sym:"A",s:mob?14:16});
    /* ---- en-tête ---- */
    var big=(sel==="s"?"série : ":"dérivation : ")+X.fx(v.Ul,1)+(mob?" V":" V par lampe");
    var sub=sel==="s"?(N>1?"même intensité partout, les 6 V se partagent entre "+N+" lampes":"une seule lampe : elle reçoit les 6 V"):(N>1?"chaque lampe a les 6 V, les intensités s'additionnent : "+N+" × 0,60 A":"une seule lampe : elle reçoit les 6 V");
    X.head(ctx,10,8,W-20,hh,big,sub,{right:["I = "+X.fx(v.I,2)+" A",C.blue],s:mob?22:27,rs:mob?15:19,ss:14});
    ro.set(0,X.fx(v.I,2)+" A"); ro.set(1,X.fx(v.Ul,2)+" V"); ro.set(2,X.fx(v.Il,2)+" A"); ro.set(3,F(v.b*100,0)+" %");
    nt.set(sel==="s"?"En série avec "+N+" lampe"+(N>1?"s":"")+" : chacune reçoit 6 / "+N+" = "+X.fx(vs.Ul,2)+" V et la même intensité "+X.fx(vs.I,2)+" A. Puissance reçue par lampe, rapportée à celle sous 6 V : (U/6)² = "+F(vs.b*100,0)+" %. (Générateur idéal de 6 V ; lampes modélisées par une résistance fixe de 10 Ω.)":"En dérivation : chaque lampe reçoit les 6 V, donc reçoit 100 % de la puissance qu'elle aurait seule, mais le générateur fournit "+N+" × 0,60 = "+X.fx(vp.I,2)+" A (loi des nœuds). (Générateur idéal de 6 V ; lampes modélisées par une résistance fixe de 10 Ω.)","ok");
  });
});

/* ---------- 2 · Dévisser une lampe ---------- */
SIM("p3-c05-devisser", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*0.955); }, function(w){ return Math.round(w*1.3); });
  function user(){ dm.stop(); }
  var st = {t:0, last:0, ph:{}, d:[false,false,false], lift:[0,0,0], seq:-1, hit:[]};
  var tg = [0,1,2].map(function(i){ return k.toggle("Lampe L"+(i+1)+" dévissée", false, function(v){ user(); st.d[i]=v; }); });
  var ro = k.readouts(["Série : intensité","Série : lampes allumées","Dérivation : intensité principale","Dérivation : lampes allumées"]);
  var dm = X.demo(k, function(){ st.seq=-1; });
  var nt = k.note("","");
  function setD(i,v){ st.d[i]=v; tg[i].set(v); }
  c.pointer(function(ty,p){
    if (ty==="down"){ for (var i=0;i<st.hit.length;i++){ var h=st.hit[i]; if (p.x>h[0]&&p.x<h[0]+h[2]&&p.y>h[1]&&p.y<h[1]+h[3]){ user(); setD(h[4],!st.d[h[4]]); k.redraw(); return; } } }
    if (ty==="move"){ var on=st.hit.some(function(h){ return p.x>h[0]&&p.x<h[0]+h[2]&&p.y>h[1]&&p.y<h[1]+h[3]; }); c.cv.style.cursor=on?"pointer":"default"; } });
  var SEQ=[[],[1],[],[0],[0,2],[]];
  var lp = k.loop(function(dt){ st.t+=dt;
    if (dm.on){ dm.t+=dt; var sq=Math.floor(dm.t/3.2)%SEQ.length; if (sq!==st.seq){ st.seq=sq; for (var i=0;i<3;i++) setD(i,SEQ[sq].indexOf(i)>=0); } }
    for (var j=0;j<3;j++){ var tgt=st.d[j]?1:0; st.lift[j]+=X.cl(tgt-st.lift[j],-dt*1.8,dt*1.8); }
    k.redraw(); }); lp.play();
  /* une lampe est hors circuit dès qu'elle quitte le contact du culot */
  function open(i){ return st.lift[i]>0.12; }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, dtp=st.t-st.last; st.last=st.t; var fs=mob?12:14;
    var op=[0,1,2].map(open), nOpen=op.filter(Boolean).length, Is=nOpen?0:E/(3*RL), Us=nOpen?0:E/3, onS=nOpen?0:3, onP=3-nOpen, Ip=onP*E/RL;
    X.labBg(ctx,W,H);
    var hh=mob?66:72, gw=mob?66:78, gx=18, yA=8+hh+10, xR=W-24, xc=gx+gw+8, xs0=xc+12, sp=(xR-xs0)/3, r=Math.min(mob?20:26,(sp-14)/(mob?4.6:3.6)), LH=EL.lampH(r);
    st.hit=[];
    function status(y,on){ X.T(ctx,on+" lampe"+(on>1?"s":"")+" allumée"+(on>1?"s":""),W-24,y+17,{s:14,w:800,c:on?C.green:C.red,a:"right"}); }
    function lampAt(x,y,i,g,vt,side){ EL.lamp(ctx,x,y,r,g,{lift:st.lift[i]});
      if (side){ var lx2=x+r+13, mw2=sp-2*(r+7)-10; X.T(ctx,"L"+(i+1),lx2,y-LH-4,{s:fs,w:800,c:op[i]?C.red:C.ink2,a:"left",halo:true}); var t2=op[i]?(mob?"":"dévissée"):(mob?vt.replace(",0",""):vt); if (t2 && X.tw(ctx,t2,11,800)<=mw2) X.T(ctx,t2,lx2,y-LH-2+fs+2,{s:X.fit(ctx,t2,fs,mw2,800,11),w:800,c:op[i]?C.red:"#8a5a00",a:"left",halo:true}); }
      else X.T(ctx,op[i]?"L"+(i+1)+" dévissée":"L"+(i+1)+" · "+vt,x,y-LH-10,{s:fs,w:800,c:op[i]?C.red:"#8a5a00",halo:true});
      st.hit.push([x-r*1.2,y-LH-20,r*2.4+(st.lift[i]>0.5?r*2:0),LH+30,i]); }
    /* ---- série ---- */
    var y1=yA, hsP=Math.round(30+22+LH+62), yT=y1+30+22+LH, yB=y1+hsP-22;
    X.card(ctx,10,y1,W-20,hsP); X.T(ctx,"en série",22,y1+17,{s:15,w:800,c:C.ink2,a:"left"}); status(y1,onS);
    var g1=EL.genC(ctx,gx,gw,yT,yB,"6,0 V",{h:84,s:mob?14:16,cy:y1+hsP/2+4});
    X.wire(ctx,[[xc,yT],[xR,yT],[xR,yB],[xc,yB]],C.line,2.4);
    if (Is>0) X.dots(ctx,g1.up.concat([[xR,yT],[xR,yB]]).concat(g1.dn),EL.adv(st.ph,"s",dtp,Is),EL.DOT,16,2.6);
    for (var i=0;i<3;i++) lampAt(xs0+sp*(i+0.4),yT,i,op[i]?0:Math.pow(Us/E,2),X.fx(Us,1)+" V");
    EL.meter(ctx,(xs0+xR)/2,yB,mob?104:118,30,X.fx(Is,2)+" A",{sym:"A",s:mob?14:16});
    /* ---- dérivation : une branche verticale par lampe ---- */
    var y2=y1+hsP+12, yTop=y2+34, ys=yTop+20+LH, yBot=ys+36, yAm=yBot+34, hdP=yAm+22-y2;
    X.card(ctx,10,y2,W-20,hdP); X.T(ctx,"en dérivation",22,y2+17,{s:15,w:800,c:C.ink2,a:"left"}); status(y2,onP);
    var g2=EL.genC(ctx,gx,gw,yTop,yAm,"6,0 V",{h:84,s:mob?14:16});
    var xs=[], xa=[], xb=[]; for (i=0;i<3;i++){ xs.push(xs0+sp*(i+0.4)); xa.push(xs[i]-r-7); xb.push(xs[i]+r+7); }
    X.wire(ctx,[[xc,yTop],[xa[2],yTop]],C.line,2.4); X.wire(ctx,[[xb[0],yBot],[xb[2],yBot],[xb[2],yAm],[xc,yAm]],C.line,2.4);
    for (i=0;i<3;i++) X.wire(ctx,[[xa[i],yTop],[xa[i],ys],[xs[i],ys],[xb[i],ys],[xb[i],yBot]],C.line,2.4);
    var Ib=[0,1,2].map(function(j){ return op[j]?0:E/RL; });
    if (Ip>0){ X.dots(ctx,g2.up.concat([[xa[0],yTop]]),EL.adv(st.ph,"pm",dtp,Ip),EL.DOT,16,2.6); X.dots(ctx,[[xb[2],yBot],[xb[2],yAm],[xc,yAm]].concat(g2.dn),EL.adv(st.ph,"pr",dtp,Ip),EL.DOT,16,2.6); }
    for (i=0;i<2;i++){ var ia=Ib[i+1]+(i===0?Ib[2]:0), ib=Ib[0]+(i===1?Ib[1]:0);
      if (ia>0) X.dots(ctx,[[xa[i],yTop],[xa[i+1],yTop]],EL.adv(st.ph,"pa"+i,dtp,ia),EL.DOT,16,2.6); if (ib>0) X.dots(ctx,[[xb[i],yBot],[xb[i+1],yBot]],EL.adv(st.ph,"pb"+i,dtp,ib),EL.DOT,16,2.6); }
    for (i=0;i<3;i++) if (Ib[i]>0) X.dots(ctx,[[xa[i],yTop],[xa[i],ys],[xb[i],ys],[xb[i],yBot]],EL.adv(st.ph,"pw"+i,dtp,Ib[i]),EL.DOT,16,2.6);
    for (i=0;i<3;i++){ lampAt(xs[i],ys,i,op[i]?0:1,"6,0 V",true); X.T(ctx,op[i]?"0 A":"0,60 A",xs[i],ys+19,{s:fs,w:800,c:op[i]?C.red:C.ink2,halo:true}); }
    EL.node(ctx,xa[0],yTop); EL.node(ctx,xa[1],yTop); EL.node(ctx,xb[1],yBot); EL.node(ctx,xb[2],yBot);
    EL.meter(ctx,(xs0+xR)/2,yAm,mob?104:118,30,X.fx(Ip,2)+" A",{sym:"A",s:mob?14:16});
    /* ---- en-tête (d'après l'état réel des lampes) ---- */
    var names=[0,1,2].filter(function(j){ return op[j]; }).map(function(j){ return "L"+(j+1); });
    var big=names.length?(names.join(" et ")+" dévissée"+(names.length>1?"s":"")):"les 3 lampes vissées";
    var sub=nOpen?(onP?"série : la boucle est coupée, tout s'éteint ; dérivation : les autres brillent":"plus aucune lampe vissée en dérivation : plus de courant"):"série : 2 V par lampe ; dérivation : 6 V par lampe";
    X.head(ctx,10,8,W-20,hh,big,sub,{right:mob?null:["série "+onS+"/3 · dérivation "+onP+"/3",nOpen?C.red:C.green],s:mob?22:26,rs:17,ss:14});
    ro.set(0,X.fx(Is,2)+" A"); ro.set(1,onS+" sur 3"); ro.set(2,X.fx(Ip,2)+" A"); ro.set(3,onP+" sur 3");
    nt.set(nOpen?"<b>En série</b>, la lampe dévissée ouvre la seule boucle : plus aucun courant, toutes les lampes s'éteignent. <b>En dérivation</b>, chaque branche est indépendante : les lampes encore vissées gardent leurs 6 V et brillent autant ; le générateur ne débite plus que "+onP+" × 0,60 = "+X.fx(Ip,2)+" A.":"Les 3 lampes vissées. En série, elles se partagent les 6 V (2 V chacune) et brillent peu ; en dérivation, chacune reçoit 6 V. Clique une lampe pour la dévisser.","ok");
  });
});

/* ---------- 3 · Résistance équivalente ---------- */
SIM("p3-c05-equivalente", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*1.1); }, function(w){ return Math.round(w*1.6); });
  function user(){ dm.stop(); }
  var r1 = k.slider("R₁", 1, 100, 1, 30, "Ω", user);
  var r2 = k.slider("R₂", 1, 100, 1, 60, "Ω", user);
  var mt = k.seg("Montage", [["s","En série"],["p","En dérivation"]], "p", user);
  var ro = k.readouts(["Résistance équivalente","Intensité sous 12 V","Plus petite des deux"]);
  var dm = X.demo(k, function(){ r1.set(30); r2.set(60); mt.set("p"); });
  var nt = k.note("","");
  var st = {t:0, last:0, ph:{}, m:1, ax:null, drag:false, circ:null};
  function req(a,b,ser){ return ser?a+b:a*b/(a+b); }
  c.pointer(function(ty,p){ var A=st.ax;
    if (ty==="down"){ if (A && p.x>A.L-12 && p.x<A.R+12 && p.y>A.T-12 && p.y<A.B+12){ user(); st.drag=true; }
      else if (st.circ && p.y>st.circ[0] && p.y<st.circ[1]){ user(); mt.set(mt.value==="s"?"p":"s"); k.redraw(); return; } }
    if ((ty==="down"||ty==="drag") && st.drag && A){ r2.set(Math.round(X.cl((p.x-A.L)/(A.R-A.L)*100,1,100))); k.redraw(); }
    if (ty==="up") st.drag=false;
    if (ty==="move"){ var on=(A&&p.x>A.L&&p.x<A.R&&p.y>A.T&&p.y<A.B)||(st.circ&&p.y>st.circ[0]&&p.y<st.circ[1]); c.cv.style.cursor=on?"pointer":"default"; } });
  var lp = k.loop(function(dt){ st.t+=dt;
    if (dm.on){ dm.t+=dt; var T0=dm.t%18, ser=T0>=9, u=ser?T0-9:T0; mt.set(ser?"s":"p"); r1.set(30); r2.set(u<4?60:Math.round(60+40*Math.sin(2*Math.PI*(u-4)/5))); }
    var tgt=mt.value==="p"?1:0; st.m+=X.cl(tgt-st.m,-dt*1.8,dt*1.8);
    k.redraw(); }); lp.play();
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, dtp=st.t-st.last; st.last=st.t;
    var a=r1.value, b=r2.value, ser=mt.value==="s", R=req(a,b,ser), I=12/R, m=X.ease(st.m), col=ser?C.blue:C.red;
    X.labBg(ctx,W,H);
    var hh=mob?66:72, gw=mob?66:78, gx=18, fs=mob?12:14;
    /* ---- montage ---- */
    var cy0=8+hh+12, chh=mob?214:222; X.card(ctx,10,cy0,W-20,chh); st.circ=[cy0,cy0+chh];
    X.T(ctx,ser?"deux résistances en série":"deux résistances en dérivation",22,cy0+17,{s:15,w:800,c:col,a:"left"});
    
    var yT=cy0+90, yB=cy0+chh-26, xJ1=gx+gw+34, xJ2=W-40, xR=W-26, dy=mob?30:32, yU=yT-dy, yL=yT+dy;
    var g=EL.genC(ctx,gx,gw,yT,yB,"12 V",{h:84,s:mob?14:16}), xc=g.xc;
    var len=mob?54:68, th=mob?17:19, xA=xJ1+(xJ2-xJ1)*0.3, xB=xJ1+(xJ2-xJ1)*0.72, xM=(xJ1+xJ2)/2;
    var p1=[X.lerp(xA,xM,m),X.lerp(yT,yU,m)], p2=[X.lerp(xB,xM,m),X.lerp(yT,yL,m)];
    X.wire(ctx,[[xc,yT],[xJ1,yT]],C.line,2.4); X.wire(ctx,[[xJ2,yT],[xR,yT],[xR,yB],[xc,yB]],C.line,2.4);
    var aS=1-X.cl(st.m*2,0,1), aP=X.cl(st.m*2-1,0,1);
    if (aS>0){ ctx.save(); ctx.globalAlpha=aS; X.wire(ctx,[[xJ1,yT],[xJ2,yT]],C.line,2.4); ctx.restore(); }
    if (aP>0){ ctx.save(); ctx.globalAlpha=aP; X.wire(ctx,[[xJ1,yT],[xJ1,yU],[xJ2,yU],[xJ2,yT]],C.line,2.4); X.wire(ctx,[[xJ1,yT],[xJ1,yL],[xJ2,yL],[xJ2,yT]],C.line,2.4); ctx.restore(); }
    /* points de courant (montage stabilisé) : I dans les fils communs, I₁ et I₂ dans les branches */
    var main=g.up.concat([[xJ1,yT]]), back=[[xJ2,yT],[xR,yT],[xR,yB],[xc,yB]].concat(g.dn);
    if (st.m<0.01||st.m>0.99){ X.dots(ctx,main,EL.adv(st.ph,"a",dtp,I,60),EL.DOT,16,2.4); X.dots(ctx,back,EL.adv(st.ph,"b",dtp,I,60),EL.DOT,16,2.4);
      if (st.m<0.01) X.dots(ctx,[[xJ1,yT],[xJ2,yT]],EL.adv(st.ph,"c",dtp,I,60),EL.DOT,16,2.4);
      else { X.dots(ctx,[[xJ1,yT],[xJ1,yU],[xJ2,yU],[xJ2,yT]],EL.adv(st.ph,"u",dtp,12/a,60),EL.DOT,16,2.4); X.dots(ctx,[[xJ1,yT],[xJ1,yL],[xJ2,yL],[xJ2,yT]],EL.adv(st.ph,"l",dtp,12/b,60),EL.DOT,16,2.4); } }
    EL.resistor(ctx,p1[0],p1[1],len,th,0,[["#c8402e",0.2],["#c8402e",0.34]]); EL.resistor(ctx,p2[0],p2[1],len,th,0,[["#1f5fa8",0.2],["#1f5fa8",0.34]]);
    var tgy=function(p,up){ return p[1]+(up?-1:1)*(th/2+14); };
    X.tag(ctx,"R₁ = "+F(a,0)+" Ω",p1[0],tgy(p1,true),{s:fs,c:C.red,w:800}); X.tag(ctx,"R₂ = "+F(b,0)+" Ω",p2[0],tgy(p2,m<0.5),{s:fs,c:C.blue,w:800});
    if (st.m>0.99){ EL.node(ctx,xJ1,yT); EL.node(ctx,xJ2,yT); }
    EL.meter(ctx,(xJ1+xR)/2,yB,mob?104:118,30,X.fx(I,2)+" A",{sym:"A",s:mob?14:15});
    /* ---- graphique R équivalente selon R₂ ---- */
    var gy0=cy0+chh+12, gh=H-10-gy0; X.panel(ctx,10,gy0,W-20,gh,""); X.T(ctx,"R équivalente selon R₂ (en Ω)",22,gy0+16,{s:14,w:800,c:C.ink2,a:"left"});
    var ym=Math.max(40,Math.ceil((a+100)/20)*20), ysx=ym<=60?10:20;
    var A={L:56,R:W-26,T:gy0+42,B:gy0+gh-26}; st.ax=A;
    var G=X.axes(ctx,A,{xmax:100,ymax:ym,xs:10,ys:ysx,xlab:mob?50:20,ylab:ysx*2,yl:"R (Ω)",ls:mob?12:13});
    ctx.save(); ctx.beginPath(); ctx.rect(A.L,A.T-4,A.R-A.L,A.B-A.T+4); ctx.clip();
    ctx.setLineDash([6,5]); ctx.lineWidth=1.6; ctx.strokeStyle="rgba(200,64,46,.75)"; ctx.beginPath(); ctx.moveTo(A.L,G.Y(a)); ctx.lineTo(A.R,G.Y(a)); ctx.stroke();
    ctx.strokeStyle="rgba(31,95,168,.75)"; ctx.beginPath(); ctx.moveTo(G.X(0),G.Y(0)); ctx.lineTo(G.X(Math.min(100,ym)),G.Y(Math.min(100,ym))); ctx.stroke(); ctx.setLineDash([]);
    [[true,C.blue],[false,C.red]].forEach(function(q){ ctx.strokeStyle=q[1]; ctx.lineWidth=q[0]===ser?3.2:2; ctx.globalAlpha=q[0]===ser?1:0.6; ctx.beginPath(); for (var x=1;x<=100;x+=1){ var y=req(a,x,q[0]); x>1?ctx.lineTo(G.X(x),G.Y(y)):ctx.moveTo(G.X(x),G.Y(y)); } ctx.stroke(); ctx.globalAlpha=1; });
    ctx.restore();
    X.T(ctx,"R₁",A.L+8,G.Y(a)-11,{s:fs,w:800,c:C.red,a:"left",halo:true});
    var x2=Math.min(100,ym)*0.86; X.T(ctx,"R₂",G.X(x2)-10,G.Y(x2)-4,{s:fs,w:800,c:C.blue,a:"right",halo:true});
    X.T(ctx,"série",A.R-4,Math.max(A.T+8,G.Y(a+96)-13),{s:fs,w:800,c:C.blue,a:"right",halo:true});
    var yd=G.Y(req(a,90,false)), below=A.B-yd>30; X.T(ctx,"dérivation",G.X(90),below?yd+15:yd-14,{s:fs,w:800,c:C.red,a:"right",halo:true});
    var px=G.X(b), py=G.Y(Math.min(ym,R));
    ctx.save(); ctx.setLineDash([3,3]); ctx.strokeStyle="rgba(38,48,61,.45)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(px,A.B); ctx.moveTo(px,py); ctx.lineTo(A.L,py); ctx.stroke(); ctx.restore();
    X.ball(ctx,px,py,7,col,{stroke:"#fff",lw:1.6,flat:true});
    
    /* ---- en-tête ---- */
    var sub=ser?"série : R = R₁ + R₂ = "+F(a,0)+" + "+F(b,0)+", plus grande que chacune":"dérivation : R = R₁ × R₂ / (R₁ + R₂), plus petite que chacune";
    X.head(ctx,10,8,W-20,hh,"R = "+X.fx(R,1)+" Ω",sub,{right:["I = "+X.fx(I,2)+" A",C.ink2],s:mob?24:28,c:col,rs:mob?15:19,ss:14});
    ro.set(0,X.fx(R,1)+" Ω"); ro.set(1,X.fx(I,2)+" A"); ro.set(2,F(Math.min(a,b),0)+" Ω");
    nt.set(ser?"Série : "+F(a,0)+" + "+F(b,0)+" = <b>"+X.fx(R,1)+" Ω</b>, plus grande que chacune. Sous 12 V : I = 12 / "+X.fx(R,1)+" = "+X.fx(I,2)+" A.":"Dérivation : "+F(a,0)+" × "+F(b,0)+" / ("+F(a,0)+" + "+F(b,0)+") = <b>"+X.fx(R,1)+" Ω</b>, plus petite que "+F(Math.min(a,b),0)+" Ω. Sous 12 V : I = "+X.fx(I,2)+" A. Si R₁ = R₂, on obtient la moitié.","ok");
  });
});

/* ---------- 4 · Chasse à la panne ---------- */
var ELEM=["Lampe 1","Interrupteur","Lampe 2","Fil de liaison","Lampe 3"], ELA=["la lampe 1","l'interrupteur","la lampe 2","le fil de liaison","la lampe 3"];
SIM("p3-c05-panne", function(k,S){
  var X = window.P3A, C = X.C;
  var DESC=["filament grillé","contact défectueux","filament grillé","fil coupé à l'intérieur","filament grillé"];
  var c = X.canvas(k, function(w){ return Math.round(w*1.03); }, function(w){ return Math.round(w*1.5); });
  var opt=[0,1,2,3,4,5].map(function(i){ return [i,"Point "+i]; });
  var a = k.select("Sonde rouge (V) sur",opt,0,function(v){ user(); st.pr[0]=+v; measure(); });
  var b = k.select("Sonde noire (COM) sur",opt,5,function(v){ user(); st.pr[1]=+v; measure(); });
  var res = k.note("","");
  var dg = k.select("Mon diagnostic : l'élément coupé est…",ELEM.map(function(e,i){return [i,e];}),0,function(){ user(); });
  var ro = k.readouts(["Mesures effectuées","Dernière lecture"]);
  k.button("Mesurer entre les deux points", function(){ user(); measure(true); }, true);
  k.button("Proposer ce diagnostic", function(){ user(); propose(); });
  k.button("Nouvelle panne", function(){ user(); fresh(); });
  var dm = X.demo(k, function(){ demoInit(); });
  /* fault : élément coupé ; fixed : circuit réparé ; pr : points des sondes [rouge, noire] ; pp : positions animées */
  var st = {t:0, last:0, ph:{}, fault:2, fixed:false, solved:false, reveal:false, fixT:-1, ok:false, n:0, log:[], lastKey:"", pr:[0,5], pp:null, drag:null, pts:[], elems:[], seq:-1, dfault:0, msg:""};
  function pot(p){ if (st.fixed){ var v=E; for (var i=0;i<p;i++) if (i%2===0) v-=E/3; return v; } return p<=st.fault?E:0; }
  function volt(){ return pot(st.pr[0])-pot(st.pr[1]); }
  function measure(force){ var i=st.pr[0], j=st.pr[1], key=Math.min(i,j)+"-"+Math.max(i,j); if (i===j) return; if (!force && key===st.lastKey) return; st.lastKey=key;
    if (!dm.on){ st.n++; st.log.push("n°"+st.n+" : "+i+" (rouge) – "+j+" (noire) → "+X.fx(volt(),1)+" V"); } }
  function fresh(){ st.fault=Math.floor(Math.random()*5); st.fixed=false; st.solved=false; st.reveal=false; st.fixT=-1; st.n=0; st.log=[]; st.lastKey=""; st.pr=[0,5]; a.set(0); b.set(5); }
  function propose(){ if (st.solved) return; st.solved=true; st.reveal=true; st.ok=+dg.value===st.fault; st.fixT=st.t; }
  function user(){ if (dm.on){ dm.stop(); fresh(); } }
  /* démo : on vérifie le générateur (0–5), puis on coupe la partie suspecte en deux à chaque mesure (dichotomie) ; panne révélée puis réparée */
  var DF=[2,3,0,4,1], PLAN={0:[[0,5],[0,2],[0,1]],1:[[0,5],[0,2],[0,1]],2:[[0,5],[0,2],[2,3]],3:[[0,5],[0,2],[2,3],[3,4]],4:[[0,5],[0,2],[2,3],[3,4]]}, TL=[], TD=2.6;
  DF.forEach(function(f){ PLAN[f].forEach(function(pr,j2){ TL.push({f:f,k:"m",pr:pr,j:j2,L:PLAN[f].length}); }); TL.push({f:f,k:"r"}); TL.push({f:f,k:"x"}); });
  function demoInit(){ st.seq=-1; st.dlog=[]; st.fault=DF[0]; st.fixed=false; st.solved=false; st.reveal=false; st.n=0; st.log=[]; st.pp=null; }
  demoInit();
  function nm(f){ return ["L1","l'interrupteur","L2","le fil de liaison","L3"][f]; }
  function demoStep(){ var idx=Math.floor(dm.t/TD)%TL.length; if (idx===st.seq) return; st.seq=idx; var q=TL[idx], f=q.f; st.fault=f;
    if (q.k==="m"){ if (q.j===0) st.dlog=[]; st.fixed=false; st.reveal=false; st.pr=q.pr.slice(); a.set(st.pr[0]); b.set(st.pr[1]); var v=volt(), i=st.pr[0], j=st.pr[1], last=q.j===q.L-1, line;
      if (q.j===0){ line="0 – 5 → 6,0 V : le générateur marche, il y a une coupure"; st.msg="on vérifie le générateur : 6 V entre 0 et 5"; }
      else if (v!==0){ line=i+" – "+j+" → 6,0 V : la coupure est entre "+i+" et "+j; st.msg=last?"6 V entre "+i+" et "+j+" : c'est "+nm(f):"6 V : la coupure est entre "+i+" et "+j; }
      else { line=i+" – "+j+" → 0,0 V : pas de coupure entre "+i+" et "+j; st.msg=last?"0 V entre "+i+" et "+j+" : c'est donc "+nm(f):"0 V : pas de coupure entre "+i+" et "+j; }
      st.dlog.push(line); }
    else if (q.k==="r"){ st.reveal=true; st.msg=ELEM[f]+" : "+DESC[f]; }
    else { st.reveal=true; st.fixed=true; var lp2={0:[0,1],1:[0,1],2:[2,3],3:[4,5],4:[4,5]}[f]; st.pr=lp2.slice(); a.set(st.pr[0]); b.set(st.pr[1]); st.msg="réparé : le courant passe, "+X.fx(volt(),1)+" V aux bornes de "+(lp2[0]===0?"L1":lp2[0]===2?"L2":"L3"); st.dlog.push(st.msg); } }
  c.pointer(function(ty,p){
    var hitP=function(q){ for (var i=0;i<st.pts.length;i++) if (Math.hypot(p.x-st.pts[i][0],p.y-st.pts[i][1])<20) return i; return -1; };
    if (ty==="down"){ for (var s=0;s<2;s++){ var tp=st.pp&&st.pp[s]; if (tp && Math.hypot(p.x-tp[0],p.y-tp[1])<18){ user(); st.drag={s:s,x:p.x,y:p.y}; return; } }
      var hi=hitP(p); if (hi>=0){ user(); var s2=st.pr[0]===hi?0:st.pr[1]===hi?1:(st.nextS||0); st.pr[s2]=hi; st.nextS=1-s2; (s2?b:a).set(hi); measure(); k.redraw(); return; }
      for (var e=0;e<st.elems.length;e++){ var q=st.elems[e]; if (p.x>q[0]&&p.x<q[0]+q[2]&&p.y>q[1]&&p.y<q[1]+q[3]){ user(); dg.set(e); k.redraw(); return; } } }
    if (ty==="drag" && st.drag){ st.drag.x=p.x; st.drag.y=p.y; k.redraw(); }
    if (ty==="up" && st.drag){ var h=hitP(p); if (h>=0){ st.pr[st.drag.s]=h; (st.drag.s?b:a).set(h); measure(); } st.drag=null; k.redraw(); }
    if (ty==="move"){ var on=hitP(p)>=0 || (st.pp && st.pp.some(function(t){ return Math.hypot(p.x-t[0],p.y-t[1])<18; })); c.cv.style.cursor=on?"pointer":"default"; } });
  var lp = k.loop(function(dt){ st.t+=dt; if (dm.on){ dm.t+=dt; demoStep(); }
    if (!dm.on && st.solved && !st.fixed && st.t-st.fixT>1.8) st.fixed=true;
    k.redraw(); }); lp.play();
  function pdir(tip,jack){ var dx=jack[0]-tip[0], dy=jack[1]-tip[1], L=Math.hypot(dx,dy)||1; return [dx/L,dy/L]; }
  function lead(ctx,tip,jack,col){ var u=pdir(tip,jack), e=[tip[0]+u[0]*30,tip[1]+u[1]*30];
    ctx.strokeStyle=col; ctx.lineWidth=2.6; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(e[0],e[1]); ctx.bezierCurveTo(e[0]+u[0]*40,e[1]+u[1]*40+30,jack[0],jack[1]+50,jack[0],jack[1]); ctx.stroke(); }
  function probe(ctx,tip,jack,col){ var u=pdir(tip,jack), ux=u[0], uy=u[1], e=[tip[0]+ux*30,tip[1]+uy*30];
    ctx.strokeStyle="#b9c0c9"; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(tip[0],tip[1]); ctx.lineTo(tip[0]+ux*8,tip[1]+uy*8); ctx.stroke();
    ctx.strokeStyle=col; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(tip[0]+ux*9,tip[1]+uy*9); ctx.lineTo(e[0],e[1]); ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,.35)"; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(tip[0]+ux*11-uy*1.5,tip[1]+uy*11+ux*1.5); ctx.lineTo(e[0]-uy*1.5,e[1]+ux*1.5); ctx.stroke(); }
  /* câble de liaison (élément 3) : vertical de y0 à y1, coupé à l'intérieur si cut */
  /* câble de liaison (élément 3) : horizontal, centré en (x, y), longueur L, fiches aux deux bouts ; coupé à l'intérieur si cut */
  function cable(ctx,x,y,L,cut){ var a2=x-L/2, b2=x+L/2;
    function seg(u,v){ ctx.strokeStyle="#3a414b"; ctx.lineWidth=5; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(u,y); ctx.lineTo(v,y); ctx.stroke(); ctx.strokeStyle="rgba(255,255,255,.28)"; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(u,y-1.4); ctx.lineTo(v,y-1.4); ctx.stroke(); }
    if (cut){ seg(a2+8,x-6); seg(x+6,b2-8); ctx.strokeStyle="#c8733a"; ctx.lineWidth=1.3; [-2,0,2].forEach(function(d){ ctx.beginPath(); ctx.moveTo(x-6,y+d); ctx.lineTo(x-2,y+d*1.8); ctx.moveTo(x+6,y+d); ctx.lineTo(x+2,y+d*1.8); ctx.stroke(); }); } else seg(a2+8,b2-8);
    [a2+5,b2-5].forEach(function(xx){ ctx.fillStyle="#1d2229"; X.rr(ctx,xx-6,y-5,12,10,3); ctx.fill(); }); }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, dtp=st.t-st.last; st.last=st.t;
    X.labBg(ctx,W,H);
    var hh=mob?66:72, gw=mob?68:78, gx=12, r=mob?18:24, fs=mob?12:14, LH=EL.lampH(r);
    var logH=mob?78:84, yT=8+hh+50+LH, yB=H-10-logH-62, xR=W-26, x0=gx+gw+18, step=(xR-x0)/3, xm=x0+(xR-x0)*0.55;
    var I=st.fixed?E/(3*RL):0, Ul=st.fixed?E/3:0;
    /* points du circuit (3 en haut à droite ; le fil 3–4 est en bas à droite) */
    var P=[[x0,yT],[x0+step,yT],[x0+2*step,yT],[xR,yT],[xm,yB],[x0,yB]]; st.pts=P;
    var NODE=[P[0],P[1],P[2],P[3],[xR,yB],P[4],P[5]], NI=[0,1,2,3,5,6];
    var gy0=(yT+yB)/2-46, xc=gx+gw+7, g=EL.gen(ctx,gx,gy0,gw,92,"6,0 V",gy0+50,gy0+78,{s:mob?14:16,cap:false});
    var loop=[g.p,[xc,g.p[1]],[xc,yT]].concat(NODE).concat([[xc,yB],[xc,g.m[1]],g.m]);
    X.wire(ctx,[g.p,[xc,g.p[1]],[xc,yT],P[3],[xR,yB],P[4]],C.line,2.4); X.wire(ctx,[P[4],P[5],[xc,yB],[xc,g.m[1]],g.m],C.line,2.4);
    /* bande de la portion mesurée entre les deux sondes (elle « respire » doucement : la scène bouge toujours) */
    var U=volt(), a0=Math.min(st.pr[0],st.pr[1]), a1=Math.max(st.pr[0],st.pr[1]);
    if (a0!==a1){ var seg=NODE.slice(NI[a0],NI[a1]+1), hot=Math.abs(U)>0.01; ctx.save(); ctx.lineJoin="round"; ctx.lineCap="round"; var pu=0.5+0.5*Math.sin(st.t*3.4); ctx.strokeStyle=hot?"rgba(200,64,46,"+(0.14+0.14*pu).toFixed(3)+")":"rgba(95,107,122,"+(0.1+0.1*pu).toFixed(3)+")"; ctx.lineWidth=16; ctx.beginPath(); seg.forEach(function(q,i){ i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]); }); ctx.stroke(); ctx.restore(); }
    if (I>0) X.dots(ctx,loop,EL.adv(st.ph,"l",dtp,I),EL.DOT,16,2.6);
    var rv=function(i){ return st.reveal && st.fault===i && !st.fixed; };
    /* éléments */
    var mids=[(P[0][0]+P[1][0])/2,(P[1][0]+P[2][0])/2,(P[2][0]+P[3][0])/2], xl3=(x0+xm)/2, xf=(xm+xR)/2, swW=Math.min(56,step*0.6), cbL=Math.min(70,(xR-xm)*0.55);
    EL.lamp(ctx,mids[0],yT,r,Math.pow(Ul/E,2),{broken:rv(0)}); EL.sw(ctx,mids[1],yT,swW,!rv(1)); EL.lamp(ctx,mids[2],yT,r,Math.pow(Ul/E,2),{broken:rv(2)});
    cable(ctx,xf,yB,cbL,rv(3)); EL.lamp(ctx,xl3,yB,r,Math.pow(Ul/E,2),{broken:rv(4)});
    /* boîtes : [x, y, w, h] ; obs = tout ce que l'étiquette de tension ne doit pas recouvrir */
    function bx(x,y,w,h){ return [x,y,w,h]; } function cbox(x,y,w,h){ return [x-w/2,y-h/2,w,h]; }
    function hitB(A,B){ return A[0]<B[0]+B[2] && B[0]<A[0]+A[2] && A[1]<B[1]+B[3] && B[1]<A[1]+A[3]; }
    function uni(A,B){ var x1=Math.min(A[0],B[0]), y1=Math.min(A[1],B[1]); return [x1,y1,Math.max(A[0]+A[2],B[0]+B[2])-x1,Math.max(A[1]+A[3],B[1]+B[3])-y1]; }
    var shh=Math.max(10,r*0.52), body=[bx(mids[0]-r*1.05,yT-LH,r*2.1,LH+shh/2+1), bx(mids[1]-swW/2,yT-swW*0.13-swW*0.33,swW,swW*0.46+shh), bx(mids[2]-r*1.05,yT-LH,r*2.1,LH+shh/2+1), bx(xf-cbL/2,yB-6,cbL,12), bx(xl3-r*1.05,yB-LH,r*2.1,LH+shh/2+1)];
    /* noms des éléments, toujours à l'extérieur de la boucle : lampes du haut au-dessus du globe, interrupteur au-dessus du levier, fil et L3 sous le fil.
       Panne révélée : une étiquette s'ajoute au-dessus du nom (en haut) ou en dessous (en bas). */
    var labs=["L1","interrupteur","L2","fil","L3"], dsel=+dg.value, lfs=mob?12:14, sfs=W<400?11:lfs, obs=[], elems=[];
    var NP=[[mids[0],yT-LH-10],[mids[1],yT-36],[mids[2],yT-LH-10],[xf,yB+18],[xl3,yB+18]];
    var revTxt=st.reveal?(st.fixed?(st.fault===1||st.fault===3?"remplacé : ça marche":"remplacée : ça marche"):DESC[st.fault]):"";
    labs.forEach(function(nmE,i){ var q=NP[i], fz=i===1?sfs:lfs, col=st.reveal&&st.fault===i?(st.fixed?C.green:C.red):C.ink2, lb;
      X.T(ctx,nmE,q[0],q[1],{s:fz,w:800,c:col,halo:true}); lb=cbox(q[0],q[1],X.tw(ctx,nmE,fz,800)+4,fz+2);
      obs.push(lb, body[i]); var u=uni(body[i],lb); elems.push(u);
      if (!dm.on && dsel===i && !st.solved){ ctx.save(); ctx.setLineDash([4,3]); ctx.strokeStyle=C.blue; ctx.lineWidth=1.4; X.rr(ctx,u[0]-5,u[1]-4,u[2]+10,u[3]+8,6); ctx.stroke(); ctx.restore(); } });
    st.elems=elems;
    /* panne révélée : étiquette au-dessus du nom (en haut) ou sous le nom (en bas), jamais dans la boucle */
    if (st.reveal){ var q2=NP[st.fault], ry=st.fault>=3?yB+44:yT-LH-30, tw2=X.tw(ctx,revTxt,lfs,800)+10, cx2=X.cl(q2[0],8+tw2/2,W-8-tw2/2), col2=st.fixed?C.green:C.red;
      X.tag(ctx,revTxt,cx2,ry,{s:lfs,w:800,c:col2,bd:col2}); obs.push(cbox(cx2,ry,tw2,lfs+8)); }
    /* bornes numérotées : au-dessus des points du haut, sous les points du bas */
    P.forEach(function(q,i){ var on=st.pr[0]===i||st.pr[1]===i; ctx.fillStyle="#2a3038"; ctx.beginPath(); ctx.arc(q[0],q[1],7,0,6.283); ctx.fill(); ctx.fillStyle=on?"#e3c25a":"#c9ced6"; ctx.beginPath(); ctx.arc(q[0],q[1],4.4,0,6.283); ctx.fill();
      var ly=i>=4?q[1]+18:q[1]-16; X.T(ctx,String(i),q[0],ly,{s:15,w:800,c:C.ink,halo:true}); obs.push(cbox(q[0],ly,14,17), cbox(q[0],q[1],16,16)); });
    /* voltmètre (multimètre) au centre de la boucle */
    var vw=mob?108:128, vh=mob?92:100, vx=(x0+xR)/2+(mob?4:10), vy=yT+(yB-yT)/2-6;
    var jy=vy+vh*0.3, jc=[vx-vw*0.2,jy], jv=[vx+vw*0.2,jy];
    obs.push(bx(vx-vw/2-6,vy-vh/2-6,vw+12,vh+12), bx(gx,gy0-4,gw+14,100), bx(0,0,W,8+hh+4), bx(0,H-10-logH-4,W,logH+14));
    if (!st.pp) st.pp=dm.on?[[jv[0]+10,jv[1]-40],[jc[0]-10,jc[1]-40]]:[P[st.pr[0]].slice(),P[st.pr[1]].slice()];
    for (var s=0;s<2;s++){ var tg=st.drag&&st.drag.s===s?[st.drag.x,st.drag.y]:P[st.pr[s]], cp=st.pp[s], kk=Math.min(1,dtp*(dm.on&&dm.t<TD?2.6:8)); cp[0]+=(tg[0]-cp[0])*(st.drag&&st.drag.s===s?1:kk); cp[1]+=(tg[1]-cp[1])*(st.drag&&st.drag.s===s?1:kk);
      /* corps de sonde (position d'arrivée, pour que l'étiquette ne saute pas pendant le trajet) */
      var tq=P[st.pr[s]], ud=pdir(tq,s?jc:jv); for (var e2=0;e2<=36;e2+=12) obs.push(cbox(tq[0]+ud[0]*e2,tq[1]+ud[1]*e2,16,16)); }
    lead(ctx,st.pp[1],jc,"#20252d"); lead(ctx,st.pp[0],jv,"#c0321d");
    X.shadow(ctx,vx,vy+vh/2+4,vw*0.5,5,0.2); ctx.fillStyle=X.lg(ctx,0,vy-vh/2,0,vy+vh/2,[[0,"#f2c94c"],[1,"#d9a925"]]); X.rr(ctx,vx-vw/2,vy-vh/2,vw,vh,10); ctx.fill();
    ctx.fillStyle="#2b2f36"; X.rr(ctx,vx-vw/2+5,vy-vh/2+5,vw-10,vh-10,7); ctx.fill();
    X.lcd(ctx,(a0===a1?"0,0":X.fx(U,1))+" V",vx,vy-vh*0.14,vw-20,vh*0.44,{s:mob?18:22,c:Math.abs(U)>0.01&&!st.fixed?"#8a1f12":null});
    [[jc,"#20252d","COM"],[jv,"#c0321d","V"]].forEach(function(q){ ctx.fillStyle="#0e1014"; ctx.beginPath(); ctx.arc(q[0][0],q[0][1],5.5,0,6.283); ctx.fill(); ctx.strokeStyle=q[1]==="#20252d"?"#8a929e":q[1]; ctx.lineWidth=2; ctx.stroke(); ctx.fillStyle=q[1]; ctx.beginPath(); ctx.arc(q[0][0],q[0][1],3,0,6.283); ctx.fill(); X.T(ctx,q[2],q[0][0],q[0][1]-13,{s:11,w:800,c:"#e8eef8"}); });
    probe(ctx,st.pp[1],jc,"#20252d"); probe(ctx,st.pp[0],jv,"#c0321d");
    /* étiquette de tension de la portion mesurée : première place libre le long de la portion (côté intérieur, puis extérieur), jamais sur un nom, un numéro, une lampe ou le voltmètre */
    if (a0!==a1){ var sg=NODE.slice(NI[a0],NI[a1]+1), Ls=[0], i2; for (i2=1;i2<sg.length;i2++) Ls.push(Ls[i2-1]+Math.hypot(sg[i2][0]-sg[i2-1][0],sg[i2][1]-sg[i2-1][1]));
      var utx=X.fx(U,1)+" V", tsz=mob?14:15, tW=X.tw(ctx,utx,tsz,800)+10, tH=tsz+8, cxL=(x0+xR)/2, cyL=(yT+yB)/2, best=null;
      var FR=[0.5,0.4,0.6,0.3,0.7,0.2,0.8,0.1,0.9];
      for (var pass=0;pass<4&&!best;pass++){ var inside=pass%2===0, dd=pass<2?24:36;
        for (var fi=0;fi<FR.length&&!best;fi++){ var dl=FR[fi]*Ls[Ls.length-1];
          for (i2=1;i2<sg.length;i2++) if (dl<=Ls[i2]+1e-6) break; i2=Math.min(i2,sg.length-1);
          var l2=Ls[i2]-Ls[i2-1]||1, uu=(dl-Ls[i2-1])/l2, mx=X.lerp(sg[i2-1][0],sg[i2][0],uu), my=X.lerp(sg[i2-1][1],sg[i2][1],uu);
          var tx2=(sg[i2][0]-sg[i2-1][0])/l2, ty2=(sg[i2][1]-sg[i2-1][1])/l2, nx=-ty2, ny=tx2; if ((cxL-mx)*nx+(cyL-my)*ny<0){ nx=-nx; ny=-ny; } if (!inside){ nx=-nx; ny=-ny; }
          var cx3=mx+nx*(dd+(Math.abs(nx)>0.5?tW/2-12:0)), cy3=my+ny*dd, R3=cbox(cx3,cy3,tW+8,tH+6); /* marge de 4 px autour de l'étiquette */
          if (R3[0]<4||R3[0]+R3[2]>W-4||R3[1]<4||R3[1]+R3[3]>H-4) continue;
          if (!obs.some(function(o){ return hitB(R3,o); })) best=[cx3,cy3]; } }
      if (!best) best=[vx,vy-vh/2-16];
      X.tag(ctx,utx,best[0],best[1],{s:tsz,w:800,c:Math.abs(U)>0.01?C.red:C.muted,bd:Math.abs(U)>0.01?C.red:"#b9c1cc"}); }
    /* carnet de mesures : les 3 dernières, la plus récente en gras */
    var ly0=H-10-logH; X.panel(ctx,10,ly0,W-20,logH,"");
    var lines=(dm.on?st.dlog:st.log).slice(-3); if (!lines.length||!lines[0]) lines=["glisse les sondes : 6 V entoure la coupure"];
    lines.forEach(function(s2,i){ if (X.tw(ctx,s2,11,800)>W-44 && s2.indexOf(" : ")>0) s2=s2.slice(0,s2.indexOf(" : ")); var last=i===lines.length-1, sz=X.fit(ctx,s2,mob?13:15,W-44,last?800:600,11); X.T(ctx,s2,22,ly0+18+i*(mob?21:23),{s:sz,w:last?800:600,c:last?C.ink:C.muted,a:"left"}); });
    /* en-tête */
    var same=st.pr[0]===st.pr[1], big=same?"place les deux sondes":"U = "+X.fx(U,1)+" V entre "+st.pr[0]+" et "+st.pr[1];
    var sub=dm.on?st.msg:st.fixed?"circuit réparé : 0,20 A, chaque lampe a 2 V":same?"une sonde par point":Math.abs(U)>0.01?"6 V : la coupure est entre ces deux points":"0 V : pas de coupure entre ces deux points";
    if (!dm.on && st.fixed) sub="circuit réparé : "+X.fx(I,2)+" A, "+X.fx(Math.abs(U),1)+" V entre ces points";
    X.head(ctx,10,8,W-20,hh,big,sub,{right:dm.on?null:["mesures : "+st.n,C.blue],s:mob?20:26,rs:mob?14:17,ss:14,c:Math.abs(U)>0.01&&!st.fixed?"#8a1f12":C.ink});
    ro.set(0,String(st.n)); ro.set(1,same?"—":X.fx(U,1)+" V");
    var verdict="";
    if (st.solved){ verdict="<br>"+(st.ok?"<b>Bien joué : "+ELA[st.fault]+" était coupé"+(st.fault===1||st.fault===3?"":"e")+".</b> "+(st.n<=3?"Trouvé en "+st.n+" mesure"+(st.n>1?"s":"")+" : bravo.":"Trouvé en "+st.n+" mesures (3 suffisent en coupant le circuit en deux).")+" On le remplace : le courant passe.":"<b>Ce n'est pas "+ELA[+dg.value]+".</b> La coupure était dans "+ELA[st.fault]+". Rejoue avec « Nouvelle panne »."); }
    res.set(dm.on?"Démo : on cherche la coupure en coupant le circuit en deux. Touche une commande pour jouer.":(st.log.length?st.log.slice(-4).join("<br>"):"Aucune mesure pour l'instant.")+verdict, st.solved?(st.ok?"ok":"warn"):"");
  });
});

})();
