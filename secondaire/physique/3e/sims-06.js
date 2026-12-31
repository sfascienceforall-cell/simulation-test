/* Chapitre 6 · Puissance, énergie et sécurité */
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
/* flèche de force : de (x,y) vers (x2,y2), avec étiquette */
function fArrow(c,x,y,x2,y2,col,txt,o){ o=o||{}; if(Math.hypot(x2-x,y2-y)<3) return; D.arrow(c,x,y,x2,y2,col,o.w||3.4); if(txt){ var a=Math.atan2(y2-y,x2-x); chip(c,txt,x2+Math.cos(a)*(o.dx==null?16:o.dx),y2+Math.sin(a)*(o.dy==null?12:o.dy),col,{size:o.size}); } }
function grad(c,x,y,w,h,a,b){ var g=c.ctx, gr=g.createLinearGradient(0,y,0,y+h); gr.addColorStop(0,a); gr.addColorStop(1,b); g.fillStyle=gr; g.fillRect(x,y,w,h); }
function spring(c,x,y0,y1,n,amp,col,lw){ var g=c.ctx; g.save(); g.strokeStyle=col||"#5d6b82"; g.lineWidth=lw||2.4; g.lineJoin="round"; g.lineCap="round"; g.beginPath(); g.moveTo(x,y0); var s=y1-y0; g.lineTo(x,y0+s*0.08);
  for(var i=0;i<n*2;i++){ var t=0.08+0.84*(i+0.5)/(n*2); g.lineTo(x+(i%2?-amp:amp),y0+s*t); } g.lineTo(x,y0+s*0.92); g.lineTo(x,y1); g.stroke(); g.restore(); }

var META={};
META["p3-c06-facture"]={
  id:"p3-c06-facture", ch:"c06", tag:"Classique",
  titre:"Du watt au kWh : calcule ta facture d'électricité",
  resume:"Règle le temps d'utilisation de chaque appareil : lis l'énergie du mois et le coût.",
  but:"Une journée défile heure par heure : chaque ligne montre quand un appareil fonctionne, et le compteur affiche la puissance appelée. Règle la durée d'utilisation de chaque appareil (curseurs, ou glisse le long de sa ligne). Observe quels appareils pèsent le plus sur l'énergie du mois et sur la facture.",
  aRetenir:"Énergie E = P × t. Avec P en kW et t en h, E s'exprime en kWh (1 kWh = 1 kW pendant 1 h = 3,6 MJ). Un appareil puissant utilisé peu de temps peut consommer autant qu'un petit appareil utilisé longtemps.",
  piege:"Le watt est une puissance (un rythme) ; le kWh est une énergie (une quantité) : le compteur mesure des kWh, pas des kW. Prix du kWh réglable : valeur d'exemple, à vérifier sur ta facture."};
META["p3-c06-disjoncteur"]={
  id:"p3-c06-disjoncteur", ch:"c06", tag:"Sécurité",
  titre:"Surcharge d'une prise : le disjoncteur déclenche",
  resume:"Branche des appareils sur une multiprise : l'intensité dans le câble monte, et au-delà du calibre le disjoncteur coupe.",
  but:"Clique un appareil pour brancher ou débrancher sa fiche sur la multiprise (ou utilise les cases). Lis l'intensité dans le câble sur le cadran et compare-la au calibre du disjoncteur. En cas de surcharge, le bilame chauffe et se courbe pendant quelques secondes, puis le levier bascule : débranche un appareil et clique le levier pour réarmer.",
  aRetenir:"Les appareils branchés sur une multiprise sont en dérivation sous 230 V : leurs intensités s'additionnent, I = P / U pour chacun. Un circuit protégé par un disjoncteur de 16 A supporte au maximum 230 × 16 = 3 680 W. Au-delà, le disjoncteur coupe pour éviter un échauffement dangereux des fils.",
  piege:"Une multiprise n'augmente pas le courant disponible : sur une multiprise ou sur plusieurs prises d'un même circuit, l'intensité totale est la même. Ne jamais remplacer un fusible par un calibre plus grand ou par un fil : les câbles chaufferaient sans protection. (Temps de coupure accéléré dans la simulation.)"};
META["p3-c06-joule"]={
  id:"p3-c06-joule", ch:"c06", tag:"Chaleur",
  titre:"L'effet Joule : un fil qui chauffe",
  resume:"Fais varier l'intensité, la résistance et le temps : la température du fil monte.",
  but:"Règle l'intensité I, la résistance R du fil et la durée. Observe la puissance dissipée P = R·I², l'énergie et l'échauffement d'un fil de cuivre de 10 g.",
  aRetenir:"Un courant dans un conducteur dégage de la chaleur : P = R·I² (effet Joule), E = R·I²·t. Doubler l'intensité multiplie la chaleur par 4. C'est utile (bouilloire, grille-pain) mais dangereux dans un câble trop fin ou surchargé.",
  piege:"La chaleur dépend du carré de I : 20 A chauffent 4 fois plus que 10 A, pas 2 fois. Modèle simplifié : toute la chaleur reste dans le fil (aucune perte vers l'air), valable seulement quelques secondes."};
META["p3-c06-terre"]={
  id:"p3-c06-terre", ch:"c06", tag:"Pour aller plus loin",
  titre:"Défaut d'isolement : terre et différentiel",
  resume:"Un fil de phase touche le boîtier métallique d'un appareil : que se passe-t-il selon la protection ?",
  but:"Sur le schéma, un défaut d'isolement met le boîtier métallique d'un appareil sous tension. Relie ou non le boîtier à la terre, fais-le toucher ou non par une personne (clique les interrupteurs), ajoute le disjoncteur différentiel 30 mA (clique-le). Suis le courant de défaut : tension du boîtier, courant dans le corps, déclenchement.",
  aRetenir:"Le fil de terre relie le boîtier au sol : en cas de défaut, un courant de fuite s'écoule par la terre et le disjoncteur différentiel (30 mA), qui compare le courant de la phase à celui du neutre, le détecte et coupe en moins de 0,3 s. Avec une prise de terre ordinaire (quelques dizaines d'ohms), ni fusible ni disjoncteur classique ne déclenchent : seul le différentiel protège. Plus de 30 mA dans le corps humain est dangereux.",
  piege:"Le fil de terre seul ne coupe pas l'alimentation : le boîtier peut rester dangereusement sous tension. Un fusible ou disjoncteur classique (16 A) ne protège pas des personnes : une fuite de 0,1 A ne le fait pas déclencher. (Modèle simplifié d'une installation domestique ; valeurs d'ordre de grandeur.)"};
/* ---------- 1 · Compteur et facture (schéma 2D plat : la journée heure par heure, E = P × t) ---------- */
var APP=[["Ampoule LED",9,5,"#f4c542"],["Ampoule à incandescence",60,0,"#e8a33a"],["Télévision",100,3,"#6a7a95"],["Ordinateur portable",50,4,"#5b8dd6"],["Bouilloire",2000,0.3,"#c0321d"],["Sèche-cheveux",1800,0.1,"#c43a7a"]];
var APPS=[18,19,19.5,14,7.5,7.1];   /* heure de mise en marche (dessin de la journée) */
var APPN=["LED","incandescence","télévision","ordinateur","bouilloire","sèche-cheveux"], APPK=["LED","incand.","TV","PC","bouilloire","sèche-ch."];
var APPC=["#d9a520","#d9822b","#5b6f93","#4f86c9","#c0392b","#b0457e"];
SIM("p3-c06-facture", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*0.95); }, function(w){ return Math.round(w*1.42); });
  var st = {t:0, h:7.1, sel:5, rows:null, drag:null, eday:0, cmp:0, hold:0, big:false};
  var sl = APP.map(function(a,i){ return k.slider(a[0]+" ("+F(a[1],0)+" W)", 0, a[1]>=1000?3:12, a[1]>=1000?0.1:0.5, a[2], "h/jour", function(){ dm.stop(); st.sel=i; }); });
  var pr = k.slider("Prix du kWh (exemple)", 0.15, 0.50, 0.01, 0.30, "€", function(){ dm.stop(); });
  var ro = k.readouts(["Énergie par mois","Coût par mois"]);
  var dm = X.demo(k, function(){ st.h=7.1; st.eday=0; st.cmp=0; st.hold=0; st.big=false; });
  var nt = k.note("","");
  function onAt(i,h){ var d=sl[i].value; if (d<=0) return false; var x=((h-APPS[i])%24+24)%24; return x<d; }
  function power(h){ var p=0; for (var i=0;i<APP.length;i++) if (onAt(i,h)) p+=APP[i][1]; return p; }
  function stepDur(i){ return APP[i][1]>=1000?0.1:0.5; }
  function maxDur(i){ return APP[i][1]>=1000?3:12; }
  function rowAt(p){ var R=st.rows; if (!R) return -1; for (var i=0;i<R.y.length;i++) if (p.y>R.y[i]-R.h/2 && p.y<R.y[i]+R.h/2 && p.x>4 && p.x<R.x1+8) return i; return -1; }
  function setFromX(i,x){ var R=st.rows, d=(x-R.x0)/(R.x1-R.x0)*24-APPS[i]; if (d<0) d+=24; var s=stepDur(i); sl[i].set(Math.round(X.cl(d,0,maxDur(i))/s)*s); }
  c.pointer(function(ty,p){
    if (ty==="down"){ var i=rowAt(p); if (i>=0){ dm.stop(); st.cmp=0; st.sel=i; if (p.x>st.rows.x0){ st.drag={i:i}; setFromX(i,p.x); } k.redraw(); } }
    else if (ty==="drag" && st.drag){ setFromX(st.drag.i,p.x); k.redraw(); }
    else if (ty==="up") st.drag=null;
    if (ty==="move"){ var j=rowAt(p); c.cv.style.cursor=j>=0?(p.x>st.rows.x0?"ew-resize":"pointer"):"default"; } });
  var lp = k.loop(function(dt){ st.t+=dt;
    if (st.cmp>0){ st.cmp-=dt; if (st.cmp<=0){ st.h=7.1; st.eday=0; } k.redraw(); return; }
    var P=power(st.h);
    if (dm.on){ /* démo : on saute les heures sans consommation (le compteur ne reste jamais à 0 W) ; arrêt de 1 s au début d'un gros appareil */
      if (P===0){ var dmin=99; for (var j=0;j<APP.length;j++) if (sl[j].value>0){ var dd=((APPS[j]-st.h)%24+24)%24; if (dd<dmin) dmin=dd; } if (st.h+dmin>=24 || dmin===99){ st.cmp=4; st.h=23.99; k.redraw(); return; } st.h+=dmin+1e-4; P=power(st.h); }
      var big=P>1000; if (big && !st.big) st.hold=1; st.big=big; if (st.hold>0){ st.hold-=dt; k.redraw(); return; } }
    var rate=P>1000?0.15:P===0?3:1; /* 24 h en 24 s ; ralenti quand un gros appareil marche, accéléré ×3 quand rien ne consomme */
    var nh=st.h+dt*rate; if (nh>=24){ nh-=24; if (dm.on){ st.cmp=4; st.h=23.99; k.redraw(); return; } st.eday=0; } st.eday+=P*(dt*rate)/1000; st.h=nh;
    if (dm.on){ var best=-1, bp=0; for (var i=0;i<APP.length;i++) if (onAt(i,st.h) && APP[i][1]>bp){ bp=APP[i][1]; best=i; } if (best>=0) st.sel=best; }
    k.redraw(); }); lp.play();
  /* pictogrammes plats (taille s, centre x, y) */
  function icon(ctx,i,x,y,s,on){ var col=on?APPC[i]:"#8a94a1", fill=on?X.sh(APPC[i],0.75):"#fff"; ctx.save(); ctx.strokeStyle=col; ctx.fillStyle=fill; ctx.lineWidth=1.8; ctx.lineJoin="round"; ctx.lineCap="round";
    if (i<=1){ ctx.beginPath(); ctx.arc(x,y-s*0.12,s*0.32,Math.PI*0.78,Math.PI*2.22); ctx.lineTo(x+s*0.14,y+s*0.3); ctx.lineTo(x-s*0.14,y+s*0.3); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x-s*0.13,y+s*0.4); ctx.lineTo(x+s*0.13,y+s*0.4); ctx.stroke();
      if (i===1){ ctx.beginPath(); ctx.moveTo(x-s*0.12,y-s*0.08); for (var j=1;j<=6;j++) ctx.lineTo(x-s*0.12+j*s*0.04,y-s*0.08+(j%2?-s*0.06:0)); ctx.stroke(); } else { ctx.beginPath(); ctx.moveTo(x-s*0.1,y-s*0.1); ctx.lineTo(x+s*0.1,y-s*0.1); ctx.stroke(); } }
    else if (i===2){ X.rr(ctx,x-s*0.42,y-s*0.32,s*0.84,s*0.52,2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x,y+s*0.2); ctx.lineTo(x,y+s*0.34); ctx.moveTo(x-s*0.18,y+s*0.36); ctx.lineTo(x+s*0.18,y+s*0.36); ctx.stroke(); }
    else if (i===3){ X.rr(ctx,x-s*0.3,y-s*0.3,s*0.6,s*0.42,2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x-s*0.44,y+s*0.24); ctx.lineTo(x+s*0.44,y+s*0.24); ctx.lineTo(x+s*0.34,y+s*0.14); ctx.lineTo(x-s*0.34,y+s*0.14); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else if (i===4){ ctx.beginPath(); ctx.moveTo(x-s*0.28,y+s*0.34); ctx.lineTo(x-s*0.2,y-s*0.24); ctx.quadraticCurveTo(x,y-s*0.34,x+s*0.2,y-s*0.24); ctx.lineTo(x+s*0.28,y+s*0.34); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x+s*0.22,y-s*0.16); ctx.quadraticCurveTo(x+s*0.46,y-s*0.06,x+s*0.26,y+s*0.18); ctx.moveTo(x-s*0.22,y-s*0.14); ctx.lineTo(x-s*0.4,y-s*0.26); ctx.stroke(); }
    else { ctx.beginPath(); X.rr(ctx,x-s*0.36,y-s*0.28,s*0.56,s*0.3,s*0.15); ctx.fill(); ctx.stroke(); ctx.beginPath(); X.rr(ctx,x-s*0.18,y,s*0.15,s*0.38,3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x+s*0.2,y-s*0.24); ctx.lineTo(x+s*0.36,y-s*0.3); ctx.lineTo(x+s*0.36,y-s*0.02); ctx.lineTo(x+s*0.2,y-s*0.08); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.restore(); }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, h=st.h;
    var E=APP.map(function(a,i){ return a[1]*sl[i].value*30/1000; }), tot=E.reduce(function(a,b){return a+b;},0), cost=Math.round(tot*pr.value*100+1e-6)/100, P=power(h);
    var on=APP.map(function(a,i){ return onAt(i,h); }); if (st.cmp>0){ on=[true,true,false,false,false,false]; }
    X.flatBg(ctx,W,H);
    /* en-tête : énergie et coût du mois ; calcul de l'appareil choisi */
    var hh = mob? 66 : 70, i0=st.sel, a0=APP[i0];
    var sub = st.cmp>0 ? "LED : même lumière avec "+X.fx(60/9,1)+" fois moins d'énergie que l'incandescence" : APPN[i0]+" : "+X.fx(a0[1],0)+" W × "+F(sl[i0].value,1)+" h × 30 j = "+X.fx(E[i0],1)+" kWh";
    X.head(ctx,10,8,W-20,hh,X.fx(tot,2)+" kWh par mois",sub,{right:[X.fx(cost,2)+" €",C.red],s:mob?22:26});
    /* compteur : heure, puissance appelée, énergie du jour */
    var my = hh+(mob?40:38), hr=Math.floor(h), mn=Math.floor((h-hr)*60/10)*10, slow=P>1000;
    X.T(ctx,hr+" h "+(mn<10?"0":"")+mn,14,my,{s:mob?18:20,w:800,c:C.ink,a:"left"});
    X.T(ctx,slow?"ralenti":P===0?"accéléré":"",14,my+19,{s:11,w:700,c:C.muted,a:"left"});
    var lw = mob? 108 : 132, lxc = mob? W*0.52 : W/2; X.lcd(ctx,st.cmp>0?"9 W | 60 W":X.fx(P,0)+" W",lxc,my,lw,mob?34:36,{s:mob?17:19,c:P>1000&&st.cmp<=0?"#c0321d":"#15301c"});
    if (!mob) X.T(ctx,"puissance appelée",lxc-lw/2-8,my,{s:12,w:700,c:C.muted,a:"right"}); else X.T(ctx,"puissance appelée",lxc,my-25,{s:11,w:700,c:C.muted});
    X.T(ctx,X.fx(st.eday,2)+" kWh",W-14,my-7,{s:mob?14:15,w:800,c:C.ink,a:"right"}); X.T(ctx,"aujourd'hui",W-14,my+11,{s:11,w:700,c:C.muted,a:"right"});
    /* frise de la journée : une ligne par appareil */
    var lx0 = 10, x0 = mob? 104 : 150, vw = mob? 58 : 78, x1 = W-10-vw, gy0 = my+(mob?46:46), rh = mob? 40 : 40, yb = gy0+rh*APP.length;
    st.rows={x0:x0,x1:x1,h:rh,y:[]};
    function HX(t){ return x0+(x1-x0)*t/24; }
    /* fond : nuit / jour, graduations */
    ctx.fillStyle="#f3f5f9"; ctx.fillRect(x0,gy0-4,HX(7)-x0,yb-gy0+4); ctx.fillRect(HX(20),gy0-4,x1-HX(20),yb-gy0+4);
    ctx.strokeStyle=C.grid; ctx.lineWidth=1; ctx.beginPath(); for (var t=0;t<=24;t+=3){ ctx.moveTo(Math.round(HX(t))+0.5,gy0-4); ctx.lineTo(Math.round(HX(t))+0.5,yb); } ctx.stroke();
    for (t=0;t<=24;t+=6) X.T(ctx,t+" h",HX(t),yb+11,{s:11,w:600,c:C.muted});
    X.T(ctx,"par mois",x1+vw,gy0-4,{s:11,w:700,c:C.muted,a:"right"}); X.T(ctx,mob?"aire = énergie":"hauteur : puissance · largeur : durée · aire : énergie",x0,gy0-17,{s:11,w:700,c:C.muted,a:"left"});
    APP.forEach(function(a,i){ var y=gy0+rh*(i+0.5), d=sl[i].value, sel=i===st.sel, isOn=on[i]; st.rows.y.push(y);
      if (sel){ ctx.fillStyle=X.sh(APPC[i],0.9); X.rr(ctx,lx0-4,y-rh/2+2,W-12,rh-4,7); ctx.fill(); }
      icon(ctx,i,lx0+12,y,mob?22:24,isOn);
      var nm = mob? APPK[i] : APPN[i];
      X.T(ctx,nm,lx0+28,y-(mob?7:6),{s:12,w:isOn||sel?800:700,c:C.ink2,a:"left"}); X.T(ctx,X.fx(a[1],0)+" W",lx0+28,y+(mob?8:8),{s:11,w:600,c:C.muted,a:"left"});
      /* plage d'utilisation (sur 24 h, elle peut passer minuit) */
      /* bande : largeur = durée, hauteur = puissance (2 000 W = toute la ligne) : son aire est l'énergie */
      var yb0=y+rh/2-5, bh=Math.max(2,(rh-9)*a[1]/2000), s0=APPS[i], e0=s0+d;
      ctx.fillStyle="#d5dbe3"; ctx.fillRect(x0,yb0,x1-x0,1);
      if (d>0){ var segs=e0<=24?[[s0,e0]]:[[s0,24],[0,e0-24]]; segs.forEach(function(sg){ var xa=HX(sg[0]), xb=Math.max(HX(sg[1]),xa+2.5); ctx.fillStyle=isOn?APPC[i]:X.sh(APPC[i],0.3); ctx.fillRect(xa,yb0-bh,xb-xa,bh); });
        var xe=HX(e0>24?e0-24:e0); if (sel){ ctx.fillStyle="#fff"; ctx.strokeStyle=APPC[i]; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(Math.max(xe,HX(s0)+3),yb0,5,0,6.283); ctx.fill(); ctx.stroke(); } }
      var dl = d>0 ? F(d,1)+" h" : "0 h"; if (sel || d>0){ var dx=d>0?HX(Math.min(e0,24))+8:HX(s0)+8; if (dx+30>x1){ dx=HX(s0)-6; X.T(ctx,dl,dx,yb0-8,{s:11,w:700,c:C.muted,a:"right",halo:true}); } else X.T(ctx,dl,dx,yb0-8,{s:11,w:700,c:C.muted,a:"left",halo:true}); }
      /* énergie du mois et part du total */
      X.T(ctx,X.fx(E[i],E[i]<10?2:1)+" kWh",x1+vw,y,{s:12,w:800,c:isOn?APPC[i]:C.ink2,a:"right"});
    });
    /* curseur de l'heure */
    var hx=HX(h); ctx.save(); ctx.strokeStyle=C.ink; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(hx,gy0-6); ctx.lineTo(hx,yb); ctx.stroke(); ctx.fillStyle=C.ink; ctx.beginPath(); ctx.moveTo(hx,gy0-2); ctx.lineTo(hx-5,gy0-10); ctx.lineTo(hx+5,gy0-10); ctx.closePath(); ctx.fill(); ctx.restore();
    /* répartition du mois */
    var by=yb+(mob?30:28), bh2=30, bxa=10, bwa=W-20, leg=[];
    X.T(ctx,"ce mois (30 jours) : "+X.fx(tot,2)+" kWh × "+X.fx(pr.value,2)+" € = "+X.fx(cost,2)+" €",bxa,by,{s:12,w:700,c:C.ink2,a:"left"});
    var xx=bxa, sy0=by+10; ctx.fillStyle="#e9edf2"; X.rr(ctx,bxa,sy0,bwa,bh2,6); ctx.fill();
    ctx.save(); X.rr(ctx,bxa,sy0,bwa,bh2,6); ctx.clip();
    if (tot>0) APP.forEach(function(a,i){ var w=bwa*E[i]/tot; if (w<=0) return; ctx.fillStyle=APPC[i]; ctx.fillRect(xx,sy0,w,bh2); ctx.fillStyle="rgba(255,255,255,.8)"; ctx.fillRect(xx+w-1,sy0,1,bh2);
      var pc=F(E[i]/tot*100,0)+" %", t1=APPK[i]+" "+pc;
      if (X.tw(ctx,t1,11.5,800)+8<w) X.T(ctx,t1,xx+w/2,sy0+bh2/2+0.5,{s:11.5,w:800,c:"#fff"});
      else if (Math.max(X.tw(ctx,APPK[i],11,800),X.tw(ctx,pc,11,800))+6<w){ X.T(ctx,APPK[i],xx+w/2,sy0+bh2/2-6,{s:11,w:800,c:"#fff"}); X.T(ctx,pc,xx+w/2,sy0+bh2/2+7,{s:11,w:800,c:"#fff"}); }
      else leg.push([i,t1]); xx+=w; });
    ctx.restore();
    var ly=sy0+bh2+12, lxx=bxa; leg.forEach(function(q){ ctx.fillStyle=APPC[q[0]]; ctx.fillRect(lxx,ly-5,10,10); lxx+=14+X.T(ctx,q[1],lxx+14,ly,{s:11,w:700,c:C.ink2,a:"left"})+12; });
    if (leg.length) sy0+=16;
    if (!dm.on && sy0+bh2+16<H) X.T(ctx,"glisse le long d'une ligne pour régler la durée",W/2,sy0+bh2+14,{s:12,w:600,c:C.muted});
    ro.set(0,X.fx(tot,2)+" kWh"); ro.set(1,X.fx(cost,2)+" €");
    var im=E.indexOf(Math.max.apply(null,E));
    nt.set(tot>0?"E = P × t : "+APPN[i0]+" : "+F(a0[1]/1000,3)+" kW × "+F(sl[i0].value,1)+" h × 30 = <b>"+X.fx(E[i0],1)+" kWh</b>, soit "+X.fx(Math.round(E[i0]*pr.value*100+1e-6)/100,2)+" €. Total : <b>"+X.fx(tot,2)+" kWh</b> → "+X.fx(tot,2)+" × "+X.fx(pr.value,2)+" € ≈ <b>"+X.fx(cost,2)+" €</b>. Plus gros poste : "+APPN[im]+" ("+F(E[im]/tot*100,0)+" %).":"Règle au moins une durée.","ok");
  });
});

/* ---------- 2 · Disjoncteur : clique les appareils ---------- */
var APP2=[["Lampe",60,"#f4c542"],["Téléviseur",120,"#6a7a95"],["Aspirateur",1000,"#2f7fd1"],["Bouilloire",2200,"#c0321d"],["Radiateur",2000,"#e07a1f"],["Four",2500,"#8b5cf6"]];
SIM("p3-c06-disjoncteur", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*1.02); }, function(w){ return Math.round(w*1.5); });
  S.studioDark(c, {"#5b636e":"#55606f", "#20262d":"#2a313b", "#353c46":"#0d1117", "#e3e7ec":"#2c3646", "#fbfcfd":"#3a4657", "#d5dae1":"#253041", "s:#b3bcc8":"#55657c"});   /* studio : module en plastique sombre, levier gris */
  function user(){ dm.stop(); }
  var tg = APP2.map(function(a,i){ return k.toggle(a[0]+" ("+F(a[1],0)+" W)", i<2, function(){ user(); }); });
  var cal = k.seg("Calibre du disjoncteur", [["10","10 A"],["16","16 A"],["20","20 A"]], "16", user);
  var ro = k.readouts(["Puissance totale","Intensité totale","Seuil de coupure"]);
  k.button("Réarmer le disjoncteur", function(){ user(); rearm(); }, true);
  var dm = X.demo(k, function(){ st.seq=-1; st.tripped=false; st.heat=0; });
  var nt = k.note("","");
  var st = {t:0, heat:0, tripped:false, tripI:0, tripC:16, lev:0, needle:0, plug:APP2.map(function(a,i){ return i<2?1:0; }), phc:0, pha:[0,0,0,0,0,0], seq:-1, rows:[], lever:null};
  function rearm(){ st.tripped=false; st.heat=Math.min(st.heat,0.4); }
  function demand(){ var P=0; APP2.forEach(function(a,i){ if (tg[i].value) P+=a[1]; }); return P; }
  function inR(q,p){ return q && p.x>q[0]&&p.x<q[0]+q[2]&&p.y>q[1]&&p.y<q[1]+q[3]; }
  c.pointer(function(ty,p){
    if (ty==="down"){ if (inR(st.lever,p)){ user(); rearm(); k.redraw(); return; }
      for (var i=0;i<st.rows.length;i++) if (inR(st.rows[i],p)){ user(); tg[i].set(!tg[i].value); k.redraw(); return; } }
    if (ty==="move") c.cv.style.cursor=(inR(st.lever,p)||st.rows.some(function(r){ return inR(r,p); }))?"pointer":"default"; });
  /* démo : on branche les appareils un à un ; au-delà de 16 A le bilame chauffe (environ 2,5 s) puis le disjoncteur coupe */
  var PLAN=[[0,[1,1,0,0,0,0]],[2.5,[1,1,1,0,0,0]],[5,[1,1,1,1,0,0]],[7.5,[1,1,1,1,1,0]],[13,[1,1,0,1,0,0]],[14.2,"r"],[17.8,[1,1,0,0,0,0]]];
  var lp = k.loop(function(dt){ st.t+=dt;
    if (dm.on){ dm.t+=dt; var T0=dm.t%21, sq=-1; PLAN.forEach(function(q,i){ if (T0>=q[0]) sq=i; });
      if (sq!==st.seq){ st.seq=sq; cal.set("16"); var q=PLAN[sq][1]; if (q==="r") rearm(); else q.forEach(function(v,i){ tg[i].set(!!v); }); if (sq===0){ st.tripped=false; st.heat=0; } } }
    var I=demand()/230, Cc=+cal.value;
    if (!st.tripped){ if (I>Cc) st.heat+=dt*Math.min(0.5,0.3+(I/Cc-1)*0.2); else st.heat=Math.max(0,st.heat-dt*0.4); if (st.heat>=1){ st.tripped=true; st.heat=1; st.tripI=I; st.tripC=Cc; } }
    else st.heat=Math.max(0,st.heat-dt*0.2);
    st.lev+=X.cl((st.tripped?1:0)-st.lev,-dt*7,dt*7);
    var Ia=st.tripped?0:I; st.needle+=(Ia-st.needle)*Math.min(1,dt*6);
    st.phc+=dt*Ia*12; APP2.forEach(function(a,i){ st.plug[i]+=X.cl((tg[i].value?1:0)-st.plug[i],-dt*4,dt*4); st.pha[i]+=dt*(tg[i].value&&!st.tripped?a[1]/230:0)*12; });
    k.redraw(); }); lp.play();
  /* pictogrammes au trait (dessinés sur 24 unités) */
  function icon(ctx,i,x,y,s,col){ ctx.save(); ctx.translate(x,y); ctx.scale(s/24,s/24); ctx.strokeStyle=col; ctx.lineWidth=2; ctx.lineJoin="round"; ctx.lineCap="round"; ctx.beginPath();
    if (i===0){ ctx.arc(12,9,6,Math.PI*0.8,Math.PI*2.2); ctx.lineTo(14.5,17); ctx.lineTo(9.5,17); ctx.closePath(); ctx.moveTo(9.5,20); ctx.lineTo(14.5,20); }
    else if (i===1){ X.rr(ctx,2,4,20,13,2); ctx.moveTo(8,21); ctx.lineTo(16,21); ctx.moveTo(12,17); ctx.lineTo(12,21); }
    else if (i===2){ ctx.arc(9,16,5,0,6.283); ctx.moveTo(13,13); ctx.lineTo(20,3); ctx.moveTo(4,21); ctx.lineTo(14,21); }
    else if (i===3){ ctx.moveTo(6,8); ctx.lineTo(17,8); ctx.lineTo(18,21); ctx.lineTo(5,21); ctx.closePath(); ctx.moveTo(17,10); ctx.quadraticCurveTo(22,12,18,17); ctx.moveTo(9,5); ctx.lineTo(14,5); }
    else if (i===4){ for (var j=0;j<4;j++){ X.rr(ctx,3+j*5,4,4,15,1.5); } ctx.moveTo(4,22); ctx.lineTo(20,22); }
    else { X.rr(ctx,3,3,18,18,2); ctx.moveTo(6,8); ctx.lineTo(18,8); X.rr(ctx,6,11,12,7,1); }
    ctx.stroke(); ctx.restore(); }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, Cc=+cal.value, Pd=demand(), Ireq=Pd/230, I=st.tripped?0:Ireq, over=Ireq>Cc, near=Ireq>=0.8*Cc, fs=mob?12:14;
    var icol=over?C.red:near?"#c76a00":C.ink;
    X.labBg(ctx,W,H);
    var hh=mob?66:72, yA=8+hh+12, hA=mob?190:214, tw=Math.round(W*(mob?0.42:0.4)), tx=10;
    /* ---- tableau : disjoncteur modulaire sur son rail ---- */
    X.card(ctx,tx,yA,tw,hA); X.T(ctx,"disjoncteur "+Cc+" A",tx+tw/2,yA+17,{s:15,w:800,c:C.ink2});
    var mw=Math.min(tw*0.62,mob?84:124), mh=hA-52, mx=tx+(tw-mw)/2, my=yA+36;
    X.rail(ctx,tx+10,tx+tw-10,my+mh*0.42,mob?14:16);
    X.shadow(ctx,mx+mw/2,my+mh+3,mw*0.55,5,0.22);
    ctx.fillStyle=X.lg(ctx,mx,0,mx+mw,0,[[0,"#e3e7ec"],[0.5,"#fbfcfd"],[1,"#d5dae1"]]); X.rr(ctx,mx,my,mw,mh,7); ctx.fill(); ctx.strokeStyle="#b3bcc8"; ctx.lineWidth=1.2; ctx.stroke();
    [my+10].forEach(function(yy){ ctx.fillStyle="#9aa3ae"; ctx.beginPath(); ctx.arc(mx+mw/2,yy,5,0,6.283); ctx.fill(); ctx.strokeStyle="#6d7681"; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(mx+mw/2-3,yy); ctx.lineTo(mx+mw/2+3,yy); ctx.stroke(); });
    /* levier : en haut = en marche, en bas = coupé */
    var wx=mx+mw*0.24, ww=mw*0.52, wy=my+22, wh=mh*0.44; ctx.fillStyle="#353c46"; X.rr(ctx,wx,wy,ww,wh,5); ctx.fill();
    var lh=wh*0.5, ly=X.lerp(wy+3,wy+wh-3-lh,st.lev); ctx.fillStyle=X.lg(ctx,0,ly,0,ly+lh,[[0,"#5b636e"],[1,"#20262d"]]); X.rr(ctx,wx+3,ly,ww-6,lh,4); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.25)"; ctx.fillRect(wx+6,ly+3,ww-12,2);
    X.T(ctx,"I",mx+mw*0.12,wy+9,{s:13,w:800,c:C.ink2}); X.T(ctx,"O",mx+mw*0.12,wy+wh-9,{s:13,w:800,c:C.ink2});
    ctx.fillStyle=st.tripped?C.red:C.green; X.rr(ctx,mx+mw*0.8,wy+wh/2-7,mw*0.1,14,3); ctx.fill();
    if (st.tripped && !dm.on){ var pu=0.5+0.5*Math.sin(st.t*4); ctx.strokeStyle="rgba(200,64,46,"+(0.3+0.4*pu)+")"; ctx.lineWidth=2.4; X.rr(ctx,wx-5,wy-5,ww+10,wh+10,8); ctx.stroke(); }
    st.lever=[mx,wy-8,mw,wh+16];
    /* bilame : lame qui se courbe et rougit quand elle chauffe */
    var by=wy+wh+(mob?16:20), bx0=mx+10, bx1=mx+mw-10, ht=X.cl(st.heat,0,1), bc=ht<0.05?"#9aa3ae":"rgb("+Math.round(150+105*ht)+","+Math.round(150-90*ht)+","+Math.round(160-130*ht)+")";
    ctx.lineCap="round"; ctx.strokeStyle=bc; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(bx0,by); ctx.quadraticCurveTo((bx0+bx1)/2,by-ht*12,bx1,by-ht*16); ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,.5)"; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(bx0,by-1.5); ctx.quadraticCurveTo((bx0+bx1)/2,by-1.5-ht*12,bx1,by-1.5-ht*16); ctx.stroke();
    X.T(ctx,"bilame",mx+mw/2,by+14,{s:mob?12:13,w:800,c:ht>0.05?C.red:C.muted});
    /* ---- cadran de l'intensité ---- */
    var dx0=tx+tw+10, dw=W-10-dx0; X.card(ctx,dx0,yA,dw,hA); X.T(ctx,"intensité dans le câble",dx0+dw/2,yA+17,{s:mob?13:15,w:800,c:C.ink2});
    var Imax=Math.max(25,Cc*1.25), R=Math.min(dw/2-(mob?30:40),hA*0.45,hA-(mob?118:114)), cx=dx0+dw/2, cy=yA+hA-(mob?52:58);
    function ang(v){ return Math.PI*(1+X.cl(v/Imax,0,1)); }
    ctx.save(); ctx.lineWidth=mob?12:15; ctx.lineCap="butt";
    [[0,0.8*Cc,"#3a9b6e"],[0.8*Cc,Cc,"#e0a020"],[Cc,Imax,"#c8402e"]].forEach(function(z){ ctx.strokeStyle=z[2]; ctx.beginPath(); ctx.arc(cx,cy,R,ang(z[0]),ang(z[1])); ctx.stroke(); }); ctx.restore();
    for (var v=0;v<=Imax+1e-9;v+=5){ var a1=ang(v); ctx.strokeStyle=C.line; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(cx+Math.cos(a1)*(R+9),cy+Math.sin(a1)*(R+9)); ctx.lineTo(cx+Math.cos(a1)*(R+14),cy+Math.sin(a1)*(R+14)); ctx.stroke(); X.T(ctx,String(v),cx+Math.cos(a1)*(R+(mob?21:25)),cy+Math.sin(a1)*(R+(mob?21:25)),{s:mob?11:13,w:700,c:C.muted}); }
    var an=ang(st.needle); ctx.strokeStyle=C.ink; ctx.lineWidth=3.4; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(an)*(R-6),cy+Math.sin(an)*(R-6)); ctx.stroke(); ctx.fillStyle=C.ink; ctx.beginPath(); ctx.arc(cx,cy,6,0,6.283); ctx.fill();
    X.T(ctx,X.fx(I,1)+" A",cx,cy+(mob?24:28),{s:mob?20:24,w:800,c:st.tripped?C.muted:icol});
    /* ---- appareils et multiprise ---- */
    var r0=yA+hA+24, rH=(H-10-r0)/6, pw=mob?40:46, px=W-10-pw, cw=px-(mob?36:50)-10;
    ctx.save(); ctx.shadowColor="rgba(15,27,45,.16)"; ctx.shadowBlur=6; ctx.shadowOffsetY=2; ctx.fillStyle=X.lg(ctx,px,0,px+pw,0,[[0,"#f7f8fa"],[1,"#d9dee5"]]); X.rr(ctx,px,r0+4,pw,H-14-r0,8); ctx.fill(); ctx.restore(); ctx.strokeStyle="#b9c1cc"; ctx.lineWidth=1; X.rr(ctx,px,r0+4,pw,H-14-r0,8); ctx.stroke();
    /* câble arrondi du disjoncteur à la multiprise ; il vire à l'orangé (discret) quand il chauffe trop */
    var c0=[mx+mw/2,my+mh], c1=[px+pw/2,r0+4], hot=ht, cc=hot>0.05?"rgb("+Math.round(58+132*hot)+","+Math.round(64+50*hot)+","+Math.round(75-25*hot)+")":"#3a414b";
    var ym=yA+hA+12, cab=[c0,[c0[0],ym],[c1[0],ym],[c1[0],c1[1]+6]];
    function cpath(dx){ ctx.beginPath(); ctx.moveTo(cab[0][0]+dx,cab[0][1]); ctx.arcTo(cab[1][0]+dx,cab[1][1]+dx,cab[2][0],cab[2][1]+dx,12); ctx.arcTo(cab[2][0]+dx,cab[2][1]+dx,cab[3][0]+dx,cab[3][1],12); ctx.lineTo(cab[3][0]+dx,cab[3][1]); }
    ctx.lineCap="round"; ctx.lineJoin="round"; ctx.strokeStyle=cc; ctx.lineWidth=7; cpath(0); ctx.stroke(); ctx.strokeStyle="rgba(255,255,255,.25)"; ctx.lineWidth=1.6; cpath(-1.6); ctx.stroke();
    if (I>0) X.dots(ctx,cab,st.phc,EL.DOT,16,2.6);
    st.rows=[];
    APP2.forEach(function(a,i){ var y=r0+rH*(i+0.5), on=tg[i].value, pwd=on&&!st.tripped, u=X.ease(st.plug[i]), ia=a[1]/230;
      ctx.fillStyle="#e9ecf0"; ctx.beginPath(); ctx.arc(px+pw/2,y,pw*0.34,0,6.283); ctx.fill(); ctx.strokeStyle="#c3cad4"; ctx.stroke(); ctx.fillStyle="#3a414b"; [-1,1].forEach(function(s){ ctx.beginPath(); ctx.arc(px+pw/2+s*pw*0.13,y,2.2,0,6.283); ctx.fill(); });
      var fx=X.lerp(10+cw+12,px+pw/2-pw*0.34-8,u);
      ctx.strokeStyle="#3a414b"; ctx.lineWidth=2.4; ctx.beginPath(); ctx.moveTo(10+cw,y); ctx.quadraticCurveTo((10+cw+fx)/2,y+(1-u)*8+3,fx,y); ctx.stroke();
      ctx.fillStyle=X.lg(ctx,0,y-8,0,y+8,[[0,"#4a525d"],[1,"#262c34"]]); X.rr(ctx,fx-2,y-8,14,16,4); ctx.fill();
      if (pwd && u>0.98) X.dots(ctx,[[fx,y],[10+cw,y]],st.pha[i],EL.DOT,14,2.2);
      var chh=Math.min(rH-6,40); X.card(ctx,10,y-chh/2,cw,chh,{bd:"#cfd6df",bw:1,r:9});
      icon(ctx,i,18,y-15,30,pwd?C.ink2:"#a3abb5");
      X.T(ctx,a[0],56,y-(mob?0:0),{s:fs,w:800,c:pwd?C.ink:C.muted,a:"left"});
      if (!mob) X.T(ctx,X.fx(a[1],0)+" W",56+X.tw(ctx,a[0],fs,800)+10,y,{s:13,w:600,c:C.muted,a:"left"});
      var s2=!on?"débranché":st.tripped?"coupé":X.fx(ia,1)+" A"; X.T(ctx,s2,10+cw-10,y,{s:on&&!st.tripped?(mob?14:16):fs,w:800,c:!on?"#9aa3ae":st.tripped?C.red:ia>=8?"#b8432e":ia>=4?"#c76a00":C.ink2,a:"right"});
      st.rows.push([10,y-chh/2,cw+40,chh]); });
    /* ---- en-tête ---- */
    var big=st.tripped?"disjoncteur déclenché":"I = "+X.fx(Ireq,1)+" A";
    var sub=st.tripped?"il a coupé à "+X.fx(st.tripI,1)+" A > "+st.tripC+" A"+(dm.on?" : plus de courant":" ; débranche, puis clique le levier"):over?"surcharge : "+X.fx(Ireq,1)+" A > "+Cc+" A, le bilame chauffe":near?"proche du calibre : "+X.fx(Pd,0)+" W / 230 V = "+X.fx(Ireq,1)+" A":"I = P / U = "+X.fx(Pd,0)+" W / 230 V";
    X.head(ctx,10,8,W-20,hh,big,sub,{right:["calibre "+Cc+" A",over?C.red:C.ink2],s:mob?22:27,c:st.tripped?C.red:icol,rs:mob?15:18,ss:14,subc:over?"#9b2c1e":C.muted});
    ro.set(0,X.fx(Pd,0)+" W"); ro.set(1,X.fx(Ireq,1)+" A"); ro.set(2,X.fx(230*Cc,0)+" W");
    if (st.tripped) nt.set("<b>Surcharge :</b> "+X.fx(st.tripI,1)+" A &gt; "+st.tripC+" A, le bilame a chauffé et le disjoncteur a <b>coupé</b>. "+(Ireq>Cc?"Débranche des appareils (il reste "+X.fx(Ireq,1)+" A), puis réarme.":"Il reste "+X.fx(Ireq,1)+" A, sous le calibre : tu peux réarmer.")+" (Temps accéléré : un vrai disjoncteur met de quelques secondes à quelques minutes selon le dépassement.)","warn");
    else if (over) nt.set("<b>Surcharge !</b> "+X.fx(Ireq,1)+" A &gt; "+Cc+" A : les fils chauffent, le bilame se courbe, le disjoncteur va couper.","warn");
    else nt.set("I = P / U = "+X.fx(Pd,0)+" W / 230 V = <b>"+X.fx(Ireq,1)+" A</b>, inférieure à "+Cc+" A : le circuit fonctionne. Les appareils sont en dérivation : leurs intensités s'additionnent.","ok");
  });
});

/* ---------- 3 · Effet Joule : fil qui rougit, animé ---------- */
SIM("p3-c06-joule", function(k,S){
  var c = mkc(k,0.62,0.9);
  var I = k.slider("Intensité", 0, 20, 0.5, 10, "A");
  var R = k.slider("Résistance du fil", 0.1, 5, 0.1, 1, "Ω");
  var t = k.slider("Durée", 0, 60, 1, 10, "s");
  var ro = k.readouts(["Puissance dissipée","Énergie dissipée","Température du fil"]);
  var nt = k.note("","");
  var ph=0, lp=k.loop(function(dt){ ph+=dt; k.redraw(); }); lp.play();
  function heat(Tc){ return Tc<300?"#8a95a3":Tc<550?"#a46a62":Tc<750?"#b4302a":Tc<950?"#ee6a1f":"#ffc83d"; }
  c.pointer(function(ty,p){ if(ty==="down"||ty==="drag"){ if(p.y>c.H*0.62){ var u=clamp((p.x-20)/(c.W-40),0,1); t.set(Math.round(u*60)); k.redraw(); } else { I.set(Math.round(clamp(20*(1-(p.y-c.H*0.1)/(c.H*0.5)),0,20)*2)/2); k.redraw(); } } });
  k.draw(function(){
    paper(c,"#f9fafd","#eef2f8"); var W=c.W,H=c.H,f=fs(c), g=c.ctx;
    var Pw=R.value*I.value*I.value, Q=Pw*t.value, dT=Q/(0.010*385), Tf=20+dT, melt=Tf>=1085, Tc=Math.min(Tf,1085);
    var y=H*0.34, x0=36, x1=W-36, col=heat(Tc);
    if(Tc>400){ var a=Math.min(0.55,(Tc-400)/1200); D.glow(c,W/2,y,W*0.5,"#ff8a3d",a); }
    /* bornes */
    rect(c,x0-24,y-18,24,36,"#cfd7e3","#7c8aa0",1.8,4); rect(c,x1,y-18,24,36,"#cfd7e3","#7c8aa0",1.8,4);
    g.save(); g.strokeStyle=col; g.lineWidth=8; g.lineCap="round"; g.lineJoin="round"; g.beginPath();
    var amp=9, n=36;
    if(melt){ g.moveTo(x0,y); for(var i=0;i<=16;i++){ var xx=x0+(x1-x0)*0.47*i/16; g.lineTo(xx,y+Math.sin(i*1.0)*amp); } g.moveTo(x1-(x1-x0)*0.47,y+14); for(i=0;i<=16;i++){ xx=x1-(x1-x0)*0.47+(x1-x0)*0.47*i/16; g.lineTo(xx,y+14+Math.sin(i*1.0)*amp); } }
    else { for(i=0;i<=n;i++){ xx=x0+(x1-x0)*i/n; var yy=y+Math.sin(i*0.9)*amp; i?g.lineTo(xx,yy):g.moveTo(xx,yy); } }
    g.stroke(); g.restore();
    /* électrons qui circulent (plus rapides si I grand) */
    if(!melt&&I.value>0){ var m=Math.round(8+I.value); for(i=0;i<m;i++){ var u=(((i/m+ph*(0.1+I.value*0.04))%1)+1)%1; circ(c,x0+(x1-x0)*u,y+Math.sin(u*n*0.9)*amp,3,"#3d78e0","#fff",1); } }
    if(melt){ for(i=0;i<6;i++){ var sp=(ph*1.4+i*0.37)%1; circ(c,W/2+Math.sin(i*2.1)*18,y+16+sp*40,2.6,"#ffc83d"); } chip(c,"le fil a fondu",W/2,y-34,P.red,{size:f+1}); }
    else if(Tc>550) chip(c,"le fil rougit",W/2,y-34,P.red,{size:f});
    /* thermomètre horizontal */
    var ty=H*0.7, tw=W-40; rect(c,20,ty,tw,16,"#e2e7ef",null,0,8);
    var gr=g.createLinearGradient(20,0,20+tw,0); gr.addColorStop(0,"#8a95a3"); gr.addColorStop(0.35,"#b4302a"); gr.addColorStop(0.7,"#ee6a1f"); gr.addColorStop(1,"#ffc83d");
    g.save(); g.beginPath(); g.rect(20,ty,tw*Math.min(1,Tc/1085),16); g.clip(); rect(c,20,ty,tw,16,gr,null,0,8); g.restore();
    circ(c,20+tw*Math.min(1,Tc/1085),ty+8,11,"#fff",P.ink,2.4);
    lab(c,"20 °C",20,ty+30,P.grey,{align:"left",size:f-1}); lab(c,"1 085 °C : fusion du cuivre",20+tw,ty+30,P.red,{align:"right",size:f-1});
    lab(c,melt?"≥ 1 085 °C":F(Tf,0)+" °C",clamp(20+tw*Math.min(1,Tc/1085),50,W-50),ty-14,P.ink,{size:f+1});
    lab(c,"Tire en haut : I · tire en bas : durée",W/2,H-10,P.grey,{size:f-1.5});
    ro.set(0,F(Pw,0)+" W"); ro.set(1,F(Q,0)+" J"); ro.set(2,melt?"≥ 1 085 °C":F(Tf,0)+" °C");
    nt.set(Pw===0?"Aucun courant, aucune chaleur.":"E = R·I²·t = "+F(R.value,1)+" × "+F(I.value,1)+"² × "+F(t.value,0)+" = "+F(Q,0)+" J. Pour 10 g de cuivre (385 J/kg/K) : ΔT = E / (m·c) "+(melt?"dépasserait 1 000 °C : le cuivre atteint 1 085 °C et fond (calcul invalide après). Un fusible fonctionne ainsi.":"= "+F(dT,0)+" °C. Double I : la chaleur est multipliée par 4."),melt?"warn":"ok");
  });
});

/* ---------- 4 · Terre et différentiel (schéma 2D plat du circuit de défaut) ---------- */
SIM("p3-c06-terre", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*0.98); }, function(w){ return Math.round(w*1.62); });
  function user(){ dm.stop(); }
  var terre = k.toggle("Fil de terre relié au boîtier", true, user);
  var diff = k.toggle("Disjoncteur différentiel 30 mA", false, user);
  var touch = k.toggle("Une personne touche le boîtier", true, user);
  var peau = k.seg("Peau", [["3000","Sèche (≈ 3 kΩ)"],["1000","Mouillée (≈ 1 kΩ)"]], "3000", user);
  var ra = k.slider("Résistance de la prise de terre", 5, 100, 5, 30, "Ω", user);
  var ro = k.readouts(["Tension du boîtier","Courant dans le corps","Courant de fuite total","Différentiel"]);
  var dm = X.demo(k, function(){ terre.set(false); diff.set(false); touch.set(false); peau.set("3000"); ra.set(30); });
  var nt = k.note("","");
  var U=230, RB=2, RN=10, st={t:0, lev:[0,0], sw:[1,1], flash:0, wasCut:false, hits:{}, phT:0, phA:0, phB:0};
  var CAPS=["défaut : le boîtier est sous tension","sans terre : le courant passe par le corps","avec la terre : encore dangereux, rien ne coupe","terre + différentiel : ça coupe"];
  var cap=0;
  function demoRun(t){ var T0=t%16;
    if (T0<1){ terre.set(false); diff.set(false); touch.set(false); cap=0; }
    else if (T0<6){ terre.set(false); diff.set(false); touch.set(true); cap=1; }
    else if (T0<9){ terre.set(true); diff.set(false); touch.set(true); cap=2; }
    else { terre.set(true); diff.set(true); touch.set(true); cap=3; } }
  if (dm.on){ terre.set(false); diff.set(false); touch.set(false); }
  function model(){ var Rb=+peau.value, Ra=ra.value, t=touch.value, e=terre.value, Rpar, Itot, Uc, Ib;
    /* le courant de défaut revient au transformateur par la terre : défaut RB + prise de terre du poste RN + (Ra et/ou corps) */
    if(e&&t){ Rpar=Ra*Rb/(Ra+Rb); Itot=U/(RB+RN+Rpar); Uc=Itot*Rpar; Ib=Uc/Rb; }
    else if(e){ Itot=U/(RB+RN+Ra); Uc=Itot*Ra; Ib=0; }
    else if(t){ Itot=U/(RB+RN+Rb); Uc=Itot*Rb; Ib=Itot; }
    else { Itot=0; Uc=U; Ib=0; }
    var tripD=diff.value&&Itot>=0.03, tripF=Itot>16; return {Rb:Rb,Ra:Ra,t:t,e:e,Itot:Itot,Uc:Uc,Ib:Ib,Ia:e?Uc/Ra:0,tripD:tripD,tripF:tripF,cut:tripD||tripF}; }
  function inR(p,r){ return r && p.x>r[0]&&p.x<r[0]+r[2]&&p.y>r[1]&&p.y<r[1]+r[3]; }
  c.pointer(function(ty,p){ var h=st.hits;
    if (ty==="down"){ if (inR(p,h.body)){ user(); touch.set(!touch.value); k.redraw(); }
      else if (inR(p,h.diff)){ user(); diff.set(!diff.value); k.redraw(); }
      else if (inR(p,h.earth)){ user(); terre.set(!terre.value); k.redraw(); } }
    if (ty==="move"){ c.cv.style.cursor=(inR(p,h.body)||inR(p,h.diff)||inR(p,h.earth))?"pointer":"default"; } });
  function spd(I){ return I>0 ? 26+48*Math.log10(1+I*100) : 0; }
  var lp = k.loop(function(dt){ st.t+=dt; if (dm.on){ dm.t+=dt; demoRun(dm.t); }
    var M=model(), z=Math.min(1,dt*12);
    st.lev[0]+=((M.tripD?1:0)-st.lev[0])*z; st.lev[1]+=((M.tripF?1:0)-st.lev[1])*z;
    st.sw[0]+=((M.e?1:0)-st.sw[0])*z; st.sw[1]+=((M.t?1:0)-st.sw[1])*z;
    if (M.cut && !st.wasCut) st.flash=1; st.wasCut=M.cut; st.flash=Math.max(0,st.flash-dt*1.5);
    if (!M.cut){ st.phT+=dt*spd(M.Itot); st.phA+=dt*spd(M.Ia); st.phB+=dt*spd(M.Ib); }
    k.redraw(); }); lp.play();
  /* interrupteur (lame qui pivote) entre a et b ; u = 1 fermé, 0 ouvert ; vertical ou horizontal */
  function swt(ctx,a,b,u,col){ var dx=b[0]-a[0], dy=b[1]-a[1], L=Math.hypot(dx,dy), an=Math.atan2(dy,dx)-(1-u)*0.6;
    ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=2.6; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(a[0]+Math.cos(an)*L*0.96,a[1]+Math.sin(an)*L*0.96); ctx.stroke(); ctx.restore();
    [a,b].forEach(function(q){ ctx.fillStyle="#fff"; ctx.strokeStyle=col; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(q[0],q[1],3.4,0,6.283); ctx.fill(); ctx.stroke(); }); }
  /* résistance (rectangle normalisé) centrée en (x, y), verticale */
  function res(ctx,x,y,w,h,col,fill){ ctx.save(); ctx.fillStyle=fill||"#fff"; ctx.strokeStyle=col; ctx.lineWidth=2.4; ctx.beginPath(); ctx.rect(x-w/2,y-h/2,w,h); ctx.fill(); ctx.stroke(); ctx.restore(); }
  /* boîtier de protection : rectangle avec interrupteur ; lev 0 fermé → 1 ouvert */
  function breaker(ctx,x,y,w,h,lev,on,lab,lab2){ ctx.save(); ctx.fillStyle=on?"#fff":"#f2f4f7"; ctx.strokeStyle=on?C.line:"#b8c0cb"; ctx.lineWidth=1.6; if(!on) ctx.setLineDash([4,3]); X.rr(ctx,x-w/2,y-h/2,w,h,6); ctx.fill(); ctx.stroke(); ctx.restore();
    if (on) swt(ctx,[x-w*0.3,y],[x+w*0.3,y],1-lev,lev>0.5?C.green:C.line);
    else { ctx.strokeStyle=C.line; ctx.lineWidth=2.6; ctx.beginPath(); ctx.moveTo(x-w/2,y); ctx.lineTo(x+w/2,y); ctx.stroke(); }
    X.T(ctx,lab,x,y-h/2-11,{s:12,w:800,c:on?C.ink2:C.muted}); if (lab2) X.T(ctx,lab2,x,y+h/2+11,{s:12,w:700,c:lev>0.5?C.green:C.muted}); }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, M=model(), live=!M.cut && M.Uc>1;
    X.flatBg(ctx,W,H);
    /* en-tête */
    var hh = mob? 66 : 70, bodyI=(!M.cut&&M.t)?M.Ib:0, mA=bodyI*1000, leak=M.Itot>1?X.fx(M.Itot,1)+" A":F(M.Itot*1000,0)+" mA";
    var sub = dm.on ? CAPS[cap] : M.tripD ? "le différentiel détecte la fuite et coupe en moins de 0,3 s" : M.tripF ? "le disjoncteur 16 A coupe" : mA>30 ? "danger : plus de 30 mA dans le corps, rien ne coupe" : (!M.t ? (M.e ? "fuite par la terre, boîtier toujours sous tension" : "le danger est caché : il frappe au premier contact") : "moins de 30 mA dans le corps");
    X.head(ctx,10,8,W-20,hh,F(mA,0)+" mA dans le corps",sub,{right:[live?"boîtier : "+F(M.Uc,0)+" V":"boîtier : 0 V",C.muted],rs:mob?13:14,s:mob?22:26,c:mA>30?"#b02a1c":mA>0?"#a0520c":C.green,subc:M.cut?C.green:mA>30?"#9b2c1e":C.muted});
    /* repères */
    var yT = hh+(mob?62:58), yG = H-(mob?40:36), xS = mob? 26 : 40;
    var cx0 = mob? W*0.43 : W*0.45, cx1 = mob? W*0.74 : W*0.69, cy0 = yT+28, cy1 = cy0+(mob?118:120);
    var xE = cx0+(cx1-cx0)*0.28, xT = mob? W-42 : W*0.86, xB = xT-(mob?34:38), ySw = cy1+(yG-cy1)*0.3, yRs = cy1+(yG-cy1)*0.66;
    var rH = mob? 50 : 56, rW = mob? 18 : 20;
    var col = C.line, colE = M.e?"#2a8a43":"#9fb8a6";
    /* sol (terre) */
    ctx.save(); ctx.fillStyle="#f5efe6"; ctx.fillRect(0,yG,W,H-yG); ctx.restore();
    X.hatch(ctx,6,W-6,yG,{down:true,c:"#6b5a44"});
    X.T(ctx,"terre (sol)",W-10,yG+16,{s:12,w:700,c:"#6b5a44",a:"right"});
    /* source 230 V et terre du poste */
    var yS = (yT+yG)/2-20, rS = mob? 16 : 18;
    X.wire(ctx,[[xS,yS-rS],[xS,yT],[cx0+18,yT],[cx0+18,cy0]],col,2.5);
    X.wire(ctx,[[xS,yS+rS],[xS,yRs-rH/2]],col,2.5); X.wire(ctx,[[xS,yRs+rH/2],[xS,yG]],col,2.5);
    ctx.fillStyle="#fff"; ctx.strokeStyle=col; ctx.lineWidth=2.4; ctx.beginPath(); ctx.arc(xS,yS,rS,0,6.283); ctx.fill(); ctx.stroke();
    ctx.beginPath(); for (var u=0;u<=20;u++){ var xx=xS-rS*0.55+rS*1.1*u/20, yy=yS-Math.sin(u/20*6.283)*rS*0.28; u?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy); } ctx.stroke();
    X.T(ctx,"230 V",xS+rS+6,yS,{s:13,w:800,c:C.ink2,a:"left"});
    res(ctx,xS,yRs,rW,rH,col); X.T(ctx,"10 Ω",xS+rW/2+6,yRs-8,{s:12,w:800,c:C.ink2,a:"left"}); X.T(ctx,"terre du poste",xS+rW/2+6,yRs+8,{s:12,w:600,c:C.muted,a:"left"});
    /* protections sur la phase */
    var bw = mob? 50 : 64, bh = mob? 30 : 32, bx1 = mob? xS+64 : xS+92, bx2 = bx1+bw+(mob?18:34);
    ctx.fillStyle="#fff"; ctx.fillRect(bx1-bw/2-2,yT-bh/2,bx2+bw*0.4-bx1+bw/2+4,bh);
    breaker(ctx,bx1,yT,bw,bh,st.lev[0],diff.value,mob?"diff. 30 mA":"différentiel 30 mA",diff.value?(M.tripD?"a coupé":"en service"):"absent");
    breaker(ctx,bx2,yT,bw*0.8,bh,st.lev[1],true,"16 A",M.tripF?"a coupé":"");
    st.hits.diff=[bx1-bw/2-6,yT-bh/2-22,bw+12,bh+44];
    if (st.flash>0){ ctx.save(); ctx.globalAlpha=st.flash; ctx.strokeStyle=C.green; ctx.lineWidth=3; X.rr(ctx,bx1-bw/2-5,yT-bh/2-5,bw+10,bh+10,8); ctx.stroke(); ctx.restore(); }
    /* boîtier métallique de l'appareil */
    ctx.save(); ctx.fillStyle=live?"rgba(200,64,46,.07)":"#f6f7f9"; ctx.strokeStyle=live?"#b4441c":"#7d8794"; ctx.lineWidth=4; X.rr(ctx,cx0,cy0,cx1-cx0,cy1-cy0,6); ctx.fill(); ctx.stroke(); ctx.restore();
    /* contour sobre du lave-linge : bandeau de commande et hublot */
    var mc="#a3acb8", hr0=Math.min((cx1-cx0)*0.2,(cy1-cy0)*0.2), hcx=cx1-hr0-12, hcy=cy0+(cy1-cy0)*0.64;
    ctx.save(); ctx.strokeStyle=mc; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(cx0+6,cy0+30); ctx.lineTo(cx1-6,cy0+30); ctx.stroke();
    ctx.beginPath(); ctx.arc(hcx,hcy,hr0,0,6.283); ctx.stroke(); ctx.beginPath(); ctx.arc(hcx,hcy,hr0*0.7,0,6.283); ctx.stroke(); ctx.restore();
    /* conducteur de phase interne et défaut d'isolement (2 Ω) */
    var fy = cy0+(cy1-cy0)*0.42; X.wire(ctx,[[cx0+18,cy0],[cx0+18,fy-12]],col,2.5);
    ctx.save(); ctx.strokeStyle=C.orange; ctx.lineWidth=2.4; ctx.lineJoin="round"; ctx.beginPath(); ctx.moveTo(cx0+18,fy-12); var zz=[[cx0+12,fy-6],[cx0+24,fy],[cx0+12,fy+6],[cx0+18,fy+12]]; zz.forEach(function(q){ ctx.lineTo(q[0],q[1]); }); ctx.lineTo(cx0+2,fy+12); ctx.stroke(); ctx.restore();
    X.T(ctx,"défaut",cx0+30,fy-2,{s:12,w:800,c:"#a05a0c",a:"left"});
    X.T(ctx,"boîtier",cx0+8,cy1-28,{s:12,w:700,c:C.muted,a:"left"}); X.T(ctx,"métallique",cx0+8,cy1-14,{s:12,w:700,c:C.muted,a:"left"});
    /* branche terre : boîtier → interrupteur → prise de terre Ra → sol */
    var pE=[[xE,cy1],[xE,ySw-14]], pE2=[[xE,ySw+14],[xE,yRs-rH/2]], pE3=[[xE,yRs+rH/2],[xE,yG]];
    [pE,pE2,pE3].forEach(function(p){ X.wire(ctx,p,colE,3); ctx.save(); ctx.setLineDash([6,6]); X.wire(ctx,p,M.e?"#f0cf3a":"#e6dcaa",3); ctx.restore(); });
    swt(ctx,[xE,ySw-14],[xE,ySw+14],st.sw[0],colE);
    res(ctx,xE,yRs,rW,rH,colE);
    X.T(ctx,"fil de terre",xE-rW/2-6,ySw,{s:12,w:800,c:M.e?"#1f6b34":C.muted,a:"right"});
    X.T(ctx,F(M.Ra,0)+" Ω",xE-rW/2-6,yRs-8,{s:12,w:800,c:C.ink2,a:"right"}); X.T(ctx,mob?"prise":"prise de terre",xE-rW/2-6,yRs+8,{s:12,w:600,c:C.muted,a:"right"});
    st.hits.earth=[xE-50,ySw-24,70,48];
    /* branche corps : boîtier → contact → main ; pictogramme neutre dont le tronc est la résistance du corps */
    var yBo = cy0+(cy1-cy0)*0.62, hY = ySw+30, shY = hY+24, hipY = shY+Math.max(40,(yG-shY)*0.46), tw2 = mob? 24 : 28;
    var pB=[[cx1,yBo],[xB,yBo],[xB,ySw-14]], pB2=[[xB,ySw+14],[xB,hY]];
    var colB = M.t?C.line:"#b8c0cb", pgc = "#7d8794";
    X.wire(ctx,pB,colB,2.5); X.wire(ctx,pB2,colB,2.5);
    swt(ctx,[xB,ySw-14],[xB,ySw+14],st.sw[1],colB);
    var u1=st.sw[1], hand=[X.lerp(xB+8,xB,u1),X.lerp(hY+34,hY,u1)], sh1=[xT-tw2/2+3,shY+5];
    ctx.save(); ctx.strokeStyle=pgc; ctx.lineWidth=2.6; ctx.lineCap="round"; ctx.lineJoin="round";
    ctx.beginPath(); ctx.moveTo(sh1[0],sh1[1]); ctx.lineTo(hand[0],hand[1]); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(xT+tw2/2-3,shY+5); ctx.lineTo(xT+tw2/2+7,shY+36); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(xT,shY-6); ctx.lineTo(xT,shY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(xT-6,hipY); ctx.lineTo(xT-12,yG); ctx.moveTo(xT+6,hipY); ctx.lineTo(xT+12,yG); ctx.stroke();
    ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(xT,shY-17,11,0,6.283); ctx.fill(); ctx.stroke(); ctx.restore();
    res(ctx,xT,(shY+hipY)/2,tw2,hipY-shY,pgc,bodyI>0.03?"#fde8e4":"#fff");
    X.T(ctx,"contact",xB-rW/2-8,ySw,{s:12,w:800,c:M.t?C.ink2:C.muted,a:"right"});
    X.T(ctx,"corps",xT-tw2/2-6,(shY+hipY)/2+4,{s:12,w:800,c:C.ink2,a:"right"}); X.T(ctx,F(M.Rb/1000,0)+" kΩ",xT-tw2/2-6,(shY+hipY)/2+20,{s:12,w:700,c:C.muted,a:"right"});
    st.hits.body=[xB-50,ySw-24,xT+tw2-xB+50,yG-ySw+24];
    var pBody=pB.concat(pB2,[[sh1[0],sh1[1]],[xT,shY+8],[xT,hipY],[xT-6,hipY],[xT-12,yG]]);
    /* courants qui circulent */
    if (!M.cut && M.Itot>0){ var pT=[[xS,yS-rS],[xS,yT],[cx0+18,yT],[cx0+18,fy+12],[cx0+2,fy+12]]; var dc="#2563eb"; X.dots(ctx,pT,st.phT,dc,26,2.2);
      X.dots(ctx,[[xS,yG],[xS,yRs+rH/2]],st.phT,dc,26,2.2); X.dots(ctx,[[xS,yRs-rH/2],[xS,yS+rS]],st.phT,dc,26,2.2);
      var xr = M.t?xT-12:xE; X.dots(ctx,[[xr,yG-3],[xS,yG-3]],st.phT,dc,26,2.2);
      if (M.e) X.dots(ctx,pE.concat(pE2,pE3),st.phA,dc,26,2.2);
      if (M.t) X.dots(ctx,pBody,st.phB,bodyI>0.03?"#d0301e":"#e07a1a",22,2.6); }
    /* valeurs */
    X.T(ctx,live?F(M.Uc,0)+" V":"0 V",cx1-12,cy0+20,{s:mob?18:20,w:800,c:live?"#b02a1c":C.green,a:"right"});
    if (!M.cut && M.Itot>0) X.T(ctx,"fuite "+leak,xS+rS+6,yS+18,{s:12,w:800,c:"#a0520c",a:"left"});
    if (!M.cut && M.e) X.T(ctx,(M.Ia>1?X.fx(M.Ia,1)+" A":F(M.Ia*1000,0)+" mA"),xE+rW/2+6,yRs+rH/2+10,{s:12,w:800,c:"#1f6b34",a:"left"});
    if (bodyI>0){ var bs=mob?17:19; X.T(ctx,F(mA,0)+" mA",xT-20,yG-16,{s:bs,w:800,c:mA>30?"#b02a1c":"#a0520c",a:"right",halo:true}); }
    if (!dm.on) X.T(ctx,"clique un interrupteur ou le différentiel",W/2,H-(mob?9:10),{s:12,w:600,c:"#6b5a44"});
    ro.set(0,M.cut?"coupé":F(M.Uc,0)+" V"); ro.set(1,bodyI>0?F(bodyI*1000,0)+" mA":"0 mA"); ro.set(2,M.cut?"coupé ("+leak+" avant)":M.Itot>0?leak:"0"); ro.set(3,diff.value?(M.tripD?"déclenche":"ne déclenche pas"):"absent");
    var msg,kind;
    if(M.tripD){ msg="Le différentiel détecte une fuite de "+leak+" (≥ 30 mA) et <b>coupe</b> en moins de 0,3 s : la personne est protégée."; kind="ok"; }
    else if(M.tripF){ msg="Le courant de défaut ("+X.fx(M.Itot,1)+" A) dépasse 16 A : le disjoncteur ordinaire coupe aussi."; kind="ok"; }
    else if(M.Ib>0.03){ msg="<b>Danger de mort :</b> "+F(M.Ib*1000,0)+" mA traversent le corps (&gt; 30 mA) et rien ne coupe"+(M.e?" : le fil de terre dérive une partie du courant, mais le boîtier reste à "+F(M.Uc,0)+" V et le courant de défaut ("+X.fx(M.Itot,1)+" A) est inférieur à 16 A.":"."); kind="warn"; }
    else if(!M.t&&!M.e){ msg="Le boîtier est à 230 V mais aucun courant ne circule : le danger est <b>caché</b>, il frappera au premier contact."; kind="warn"; }
    else if(!M.t&&M.e){ msg="Un courant de défaut de "+X.fx(M.Itot,1)+" A passe par la terre, le boîtier reste à "+F(M.Uc,0)+" V, et le disjoncteur ordinaire (16 A) ne coupe pas. Il faut un différentiel."; kind="warn"; }
    else { msg="Courant dans le corps : "+F(M.Ib*1000,0)+" mA (moins de 30 mA)."; kind="warn"; }
    nt.set(msg,kind);
  });
});

})();
