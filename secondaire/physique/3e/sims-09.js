/* Chapitre 9 · Pression */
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
/* flèche de force : de (x,y) vers (x2,y2), avec étiquette */
function fArrow(c,x,y,x2,y2,col,txt,o){ o=o||{}; if(Math.hypot(x2-x,y2-y)<3) return; D.arrow(c,x,y,x2,y2,col,o.w||3.4); if(txt){ var a=Math.atan2(y2-y,x2-x); chip(c,txt,x2+Math.cos(a)*(o.dx==null?16:o.dx),y2+Math.sin(a)*(o.dy==null?12:o.dy),col,{size:o.size}); } }
function grad(c,x,y,w,h,a,b){ var g=c.ctx, gr=g.createLinearGradient(0,y,0,y+h); gr.addColorStop(0,a); gr.addColorStop(1,b); g.fillStyle=gr; g.fillRect(x,y,w,h); }
function spring(c,x,y0,y1,n,amp,col,lw){ var g=c.ctx; g.save(); g.strokeStyle=col||"#5d6b82"; g.lineWidth=lw||2.4; g.lineJoin="round"; g.lineCap="round"; g.beginPath(); g.moveTo(x,y0); var s=y1-y0; g.lineTo(x,y0+s*0.08);
  for(var i=0;i<n*2;i++){ var t=0.08+0.84*(i+0.5)/(n*2); g.lineTo(x+(i%2?-amp:amp),y0+s*t); } g.lineTo(x,y0+s*0.92); g.lineTo(x,y1); g.stroke(); g.restore(); }

var META={};
META["p3-c09-brique"]={
  id:"p3-c09-brique", ch:"c09", tag:"Classique",
  titre:"Brique sur le sable : force, surface, pression",
  resume:"Trois briques identiques posées sur leurs trois faces dans le sable : même force, surfaces différentes, enfoncements différents.",
  but:"Les trois briques (20 × 10 × 5 cm) sont posées sur le sable, chacune sur une face différente. Change la masse et le nombre de briques empilées ; clique une brique pour la reposer et la mettre en avant. Compare la force, la surface de contact (dessinée à l'échelle sous chaque bac), la pression et l'enfoncement.",
  aRetenir:"La pression est la force pressante par unité de surface : p = F / S. Avec F en newtons et S en m², p est en pascals (1 Pa = 1 N/m²). À force égale, plus la surface est petite, plus la pression est grande : on s'enfonce avec des talons aiguilles, pas avec des skis.",
  piege:"Le poids de la brique est le même, quelle que soit la face posée : ce n'est pas la force qui change, mais la surface sur laquelle elle se répartit. 1 cm² = 0,0001 m² (pas 0,01 m²). (Enfoncement : modèle qualitatif, presque proportionnel à la pression pour les faibles charges ; dessiné 4 fois plus grand.)"};
META["p3-c09-liquide"]={
  id:"p3-c09-liquide", ch:"c09", tag:"Interaction",
  titre:"Pression dans un liquide : profondeur et jets",
  resume:"Plonge une sonde dans un bidon percé : la pression augmente avec la profondeur, pas avec la forme.",
  but:"Descends la sonde de pression. Compare les liquides. Observe la portée des trois jets du bidon percé.",
  aRetenir:"Dans un liquide au repos, la pression augmente avec la profondeur h et avec la masse volumique ρ du liquide : Δp = ρ·g·h. Elle s'exerce dans toutes les directions et ne dépend pas de la forme du récipient. La pression totale s'obtient en ajoutant la pression atmosphérique.",
  piege:"La pression ne dépend ni de la quantité de liquide, ni de la largeur du récipient, seulement de la profondeur. Les jets ont la même portée quel que soit le liquide : leur vitesse ne dépend que de la profondeur du trou."};
META["p3-c09-presse"]={
  id:"p3-c09-presse", ch:"c09", tag:"Pascal",
  titre:"La presse hydraulique : multiplier une force",
  resume:"Un petit piston que l'on pousse, un grand piston qui soulève : la force est multipliée, la course divisée.",
  but:"Appuie sur la poignée du levier pour pomper : à chaque coup, le petit piston descend de d₁ et la palette de sacs monte de d₂ = d₁ × S₁ / S₂. Règle les surfaces des pistons, la force sur le petit piston et la masse à soulever ; compare F₂ au poids de la charge.",
  aRetenir:"Principe de Pascal : une pression exercée sur un liquide enfermé se transmet intégralement dans tout le liquide. Donc F₁/S₁ = F₂/S₂, soit F₂ = F₁·S₂/S₁. Mais le liquide est incompressible : le grand piston monte moins que le petit ne descend, d₂ = d₁·S₁/S₂ : le travail reste le même (F₁d₁ = F₂d₂).",
  piege:"La presse ne « crée » pas d'énergie : on gagne en force mais on perd en distance. Modèle idéal (sans frottement ni fuite)."};
META["p3-c09-atmosphere"]={
  id:"p3-c09-atmosphere", ch:"c09", tag:"Expérience",
  titre:"Le baromètre de Torricelli et l'altitude",
  resume:"Monte en altitude : la colonne de mercure descend. Avec de l'eau, il faudrait un tube de plus de 10 m !",
  but:"Règle l'altitude et la pression au niveau de la mer (météo). Lis la hauteur de la colonne de mercure ou d'eau.",
  aRetenir:"L'air a un poids : il exerce une pression, environ 101 300 Pa (1 013 hPa) au niveau de la mer. Ce n'est pas le vide qui « aspire » le mercure : la pression de l'air sur la cuvette pousse le liquide dans le tube, jusqu'à ce que ρ·g·h équilibre la pression atmosphérique : 760 mm de mercure ou 10,3 m d'eau. La pression diminue avec l'altitude.",
  piege:"1 013 hPa, ce sont environ 10 tonnes sur chaque m² ! On ne les sent pas car la pression s'exerce dans toutes les directions et de l'intérieur de notre corps. (Pression de l'air calculée avec un modèle d'atmosphère standard.)"};
function fp(p){ return p>=1e5 ? F(p/1e3,0)+" kPa" : p>=1e3 ? F(p/1e3,2)+" kPa" : F(p,0)+" Pa"; }
function sandGrains(c,x0,y0,x1,y1,n,seed){ var g=c.ctx; g.save(); for(var i=0;i<n;i++){ var a=Math.sin(seed*17+i*12.9898)*43758.5453; a-=Math.floor(a); var b=Math.sin(seed*31+i*78.233)*12345.678; b-=Math.floor(b); g.fillStyle=(i%3?"rgba(176,140,80,.35)":"rgba(255,245,220,.5)"); g.fillRect(x0+a*(x1-x0),y0+b*(y1-y0),2,2); } g.restore(); }

/* ---------- 1 · Brique sur le sable ---------- */
var FACES=[["200","Grande face (200 cm²)"],["100","Face moyenne (100 cm²)"],["50","Petite face (50 cm²)"]];
SIM("p3-c09-brique", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*0.9); }, function(w){ return Math.round(w*1.24); });
  S.studioDark(c, {"#ead9ae":"#bba36e", "#d8c28c":"#a8915f", "#cdb47a":"#9c8657", "#efe2bd":"#d0bb8a", "#e0784e":"#f2925f", "rgba(205,180,122,.35)":"rgba(220,195,140,.3)", "rgba(150,120,60,.35)":"rgba(220,190,130,.25)", "rgba(255,248,225,.55)":"rgba(255,240,200,.18)", "#dd8a66":"#d27a55", "#c96c48":"#bb6340", "#8f3d22":"#6e2e19", "#7a321b":"#5a2513", "#c4603c":"#a9502f", "#a84a2a":"#8a3d21"});
  function user(){ dm.stop(); }
  var face = k.select("Face posée sur le sable (mise en avant)",FACES,"200",function(){ user(); });
  var mb = k.slider("Masse d'une brique",1,3,0.5,2,"kg",user);
  var nb = k.slider("Nombre de briques empilées",1,4,1,1,"",function(){ user(); drop(); });
  var ro = k.readouts(["Force F = poids","Surface S","Pression (force ÷ surface)","Enfoncement (modèle)"]);
  var dm = X.demo(k, function(){ st.seq=-1; });
  var nt = k.note("","");
  /* trois briques identiques (20 × 10 × 5 cm) : [face, largeur vue de face, profondeur, hauteur] en cm */
  var BR=[["200",20,10,5],["100",20,5,10],["50",10,5,20]], g=9.8, EX=4;
  var st = {t:0, y:[0,0,0], vy:[0,0,0], d:[0,0,0], seq:-1, cols:[]};
  function drop(){ for (var i=0;i<3;i++){ st.y[i]=-60; st.vy[i]=0; st.d[i]=0; } }
  drop();
  /* enfoncement (modèle qualitatif) : presque proportionnel à la pression pour les petites charges, puis le sable tassé résiste de plus en plus */
  function depth(p){ return 40*(1-Math.exp(-p/12000)); }
  c.pointer(function(ty,p){ if (ty==="down"){ for (var i=0;i<st.cols.length;i++){ var q=st.cols[i]; if (p.x>q[0]&&p.x<q[0]+q[2]&&p.y>q[1]&&p.y<q[1]+q[3]){ user(); face.set(BR[i][0]); st.y[i]=-60; st.vy[i]=0; st.d[i]=0; k.redraw(); return; } } }
    if (ty==="move"){ var on=st.cols.some(function(q){ return p.x>q[0]&&p.x<q[0]+q[2]&&p.y>q[1]&&p.y<q[1]+q[3]; }); c.cv.style.cursor=on?"pointer":"default"; } });
  var DS=[[1,"200"],[1,"50"],[2,"50"],[2,"200"]];
  var lp = k.loop(function(dt){ st.t+=dt;
    if (dm.on){ dm.t+=dt; var sq=Math.floor(dm.t/4.5)%DS.length; if (sq!==st.seq){ var prev=st.seq; st.seq=sq; mb.set(2); face.set(DS[sq][1]); if (prev<0 || DS[sq][0]!==nb.value){ nb.set(DS[sq][0]); drop(); } } }
    var Fn=mb.value*nb.value*g;
    for (var i=0;i<3;i++){ if (st.y[i]<0){ st.vy[i]+=900*dt; st.y[i]=Math.min(0,st.y[i]+st.vy[i]*dt); }
      else { var p=Fn/(BR[i][1]*BR[i][2]*1e-4), tg=depth(p); st.d[i]+=(tg-st.d[i])*Math.min(1,dt*3.5); } }
    k.redraw(); }); lp.play();
  /* brique en perspective cavalière : coin avant-bas-gauche (x, y), dimensions en px (w largeur, h hauteur, z profondeur) */
  function brick(ctx,x,y,w,h,z,hl){ var ox=z*0.42, oy=-z*0.3;
    ctx.fillStyle=X.lg(ctx,x,y-h+oy,x+ox,y-h,[[0,"#dd8a66"],[1,"#c96c48"]]); ctx.beginPath(); ctx.moveTo(x,y-h); ctx.lineTo(x+ox,y-h+oy); ctx.lineTo(x+w+ox,y-h+oy); ctx.lineTo(x+w,y-h); ctx.closePath(); ctx.fill();
    ctx.fillStyle=X.lg(ctx,x+w,0,x+w+ox,0,[[0,"#8f3d22"],[1,"#7a321b"]]); ctx.beginPath(); ctx.moveTo(x+w,y); ctx.lineTo(x+w+ox,y+oy); ctx.lineTo(x+w+ox,y-h+oy); ctx.lineTo(x+w,y-h); ctx.closePath(); ctx.fill();
    ctx.fillStyle=X.lg(ctx,0,y-h,0,y,[[0,"#c4603c"],[1,"#a84a2a"]]); ctx.fillRect(x,y-h,w,h);
    ctx.strokeStyle=hl?"#5c2412":"rgba(92,36,18,.75)"; ctx.lineWidth=1; ctx.strokeRect(x+0.5,y-h+0.5,w-1,h-1);
    ctx.strokeStyle="rgba(255,255,255,.18)"; ctx.beginPath(); ctx.moveTo(x+2,y-h+2); ctx.lineTo(x+w-2,y-h+2); ctx.stroke(); }
  function grains(ctx,x0,y0,x1,y1,n,seed){ var r=X.rnd(seed); for (var i=0;i<n;i++){ ctx.fillStyle=i%3?"rgba(150,120,60,.35)":"rgba(255,248,225,.55)"; ctx.fillRect(x0+r()*(x1-x0),y0+r()*(y1-y0),1.6,1.6); } }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, N=nb.value, Fn=mb.value*N*g, sel=+face.value;
    X.labBg(ctx,W,H);
    var hh=mob?66:70, gap=8, cw=(W-20-2*gap)/3, fpH=mob?118:112, sandH=mob?56:66, yS=H-10-fpH-12-sandH, top=8+hh+(mob?54:58);
    var u=Math.min((cw-8)/(20+10*0.42), (yS-top)/(20*N+2));
    st.cols=[]; var pmax=0;
    BR.forEach(function(b,i){ var x0=10+i*(cw+gap), S2=b[1]*b[2], Sm=S2*1e-4, p=Fn/Sm, isSel=+b[0]===sel; pmax=Math.max(pmax,p);
      var w=b[1]*u, h=b[3]*u, z=b[2]*u, bx=x0+(cw-w-z*0.42)/2, dpx=st.d[i]*0.1*u*EX, by=yS+dpx+st.y[i];
      /* bac de sable vu en coupe : surface du dessus, puis la brique, puis la face coupée (on voit la partie enterrée) */
      var bh=Math.min(5,dpx*0.3+1.5), land=st.y[i]>=0;
      ctx.fillStyle="#efe2bd"; ctx.beginPath(); ctx.moveTo(x0,yS); ctx.lineTo(x0+10,yS-7); ctx.lineTo(x0+cw-2,yS-7); ctx.lineTo(x0+cw,yS); ctx.closePath(); ctx.fill();
      X.shadow(ctx,bx+w/2+z*0.2,yS+2,w*0.6,5,land?0.22:0.12);
      for (var j=0;j<N;j++) brick(ctx,bx,by-j*h,w,h,z,isSel);
      ctx.save(); ctx.beginPath(); X.rr(ctx,x0,yS,cw,sandH,6); if (land && dpx>0.5) ctx.rect(bx+w,yS,-w,dpx); ctx.clip("evenodd");
      ctx.fillStyle=X.lg(ctx,0,yS,0,yS+sandH,[[0,"#ead9ae"],[1,"#cdb47a"]]); ctx.fillRect(x0,yS,cw,sandH); grains(ctx,x0+3,yS+3,x0+cw-3,yS+sandH-3,mob?50:80,i+3); ctx.restore();
      if (land && dpx>0.5){ ctx.fillStyle="rgba(205,180,122,.35)"; ctx.fillRect(bx,yS,w,dpx); ctx.save(); ctx.setLineDash([3,2]); ctx.strokeStyle="rgba(92,36,18,.9)"; ctx.lineWidth=1.2; ctx.strokeRect(bx+0.5,yS+0.5,w-1,dpx-1); ctx.restore();
        /* bourrelets de sable chassé de chaque côté */
        ctx.fillStyle="#d8c28c"; [[bx-14,bx],[bx+w,bx+w+14]].forEach(function(q){ ctx.beginPath(); ctx.moveTo(q[0],yS+0.5); ctx.quadraticCurveTo((q[0]+q[1])/2,yS-bh*2,q[1],yS+0.5); ctx.closePath(); ctx.fill(); }); }
      if (isSel){ ctx.strokeStyle=C.blue; ctx.lineWidth=2.2; X.rr(ctx,x0-1,yS-8,cw+2,sandH+9,7); ctx.stroke(); }
      /* niveau d'origine du sable (pointillé) et cote de l'enfoncement */
      ctx.save(); ctx.setLineDash([5,3]); ctx.strokeStyle="rgba(90,65,25,.9)"; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(x0+4,yS); ctx.lineTo(x0+cw-4,yS); ctx.stroke(); ctx.restore();
      if (land){ var dmm=st.d[i]; if (dpx>7){ var cx2=bx+Math.min(14,w*0.25); X.arrow(ctx,cx2,yS+dpx/2,cx2,yS+dpx,"#5c2412",1.6); X.arrow(ctx,cx2,yS+dpx/2,cx2,yS,"#5c2412",1.6); }
        var dtx="≈ "+X.fx(dmm,0)+" mm (modèle)", dsz=mob?13:15; if (X.tw(ctx,dtx,dsz,800)>cw-12) dtx="≈ "+X.fx(dmm,0)+" mm"; if (X.dk(ctx)) X.raw(ctx,function(){ X.T(ctx,dtx,x0+cw/2,yS+sandH-13,{s:mob?13:15,w:800,c:"#2b1c06"}); }); else X.T(ctx,dtx,x0+cw/2,yS+sandH-13,{s:mob?13:15,w:800,c:"#5a3e14"}); }
      /* force sur le sommet de la pile : même flèche pour les trois */
      var tyy=by-N*h+z*-0.3, fx=bx+w/2+z*0.21, fl=Math.min(46,10+Fn*0.9);
      X.arrow(ctx,fx,tyy-fl-4,fx,tyy-3,C.red,3);
      /* valeur de la force : seulement une fois la pile posée (pendant la chute, elle traverserait l'en-tête), jamais au-dessus de la ligne de note */
      if ((i===0||!mob) && land) X.T(ctx,"F = "+X.fx(Fn,1)+" N",fx+7,Math.max(8+hh+32,tyy-fl+4),{s:mob?12:14,w:800,c:C.red,a:"left",halo:true});
      st.cols.push([x0,top-40,cw,H-10-top+40]);
      /* carte : surface de contact à l'échelle et pression */
      var fy=H-10-fpH; X.card(ctx,x0,fy,cw,fpH,{bd:isSel?C.blue:null,bw:2});
      X.T(ctx,b[0]==="200"?"grande face":b[0]==="100"?"face moyenne":"petite face",x0+cw/2,fy+14,{s:mob?12:14,w:800,c:isSel?C.blue:C.ink2});
      var f=Math.min((cw-24)/20,mob?3.4:4), rw=b[1]*f, rh=b[2]*f, rx=x0+(cw-rw)/2, ry=fy+28+(10*f-rh)/2, a=X.cl(p/12000,0.2,0.9);
      ctx.save(); ctx.globalAlpha=X.dk(ctx)?Math.max(0.65,a):a; ctx.fillStyle="#e0784e"; ctx.fillRect(rx,ry,rw,rh); ctx.restore(); ctx.strokeStyle="#8f3d22"; ctx.lineWidth=1.2; ctx.strokeRect(rx+0.5,ry+0.5,rw-1,rh-1);
      X.T(ctx,"S = "+S2+" cm²",x0+cw/2,fy+fpH-36,{s:mob?12:14,w:700,c:C.ink2});
      var ptx="p = "+X.fx(p,0)+" Pa"; X.T(ctx,ptx,x0+cw/2,fy+fpH-15,{s:X.fit(ctx,ptx,mob?13:15,cw-8,800,11),w:800,c:C.red});
    });
    X.T(ctx,"enfoncements dessinés 4 fois plus grands",14,8+hh+16,{s:mob?12:13,w:700,c:C.muted,a:"left"});
    /* en-tête */
    var B=BR.filter(function(b){ return +b[0]===sel; })[0], Ss=B[1]*B[2], ps=Fn/(Ss*1e-4), ratio=200/Ss;
    var sub=Ss===200?"même force sur les 3 faces : plus la surface est petite, plus on s'enfonce":"surface "+F(ratio,0)+" fois plus petite que la grande face : pression "+F(ratio,0)+" fois plus grande";
    X.head(ctx,10,8,W-20,hh,"p = "+X.fx(ps,0)+" Pa",sub,{right:["F = "+X.fx(Fn,1)+" N",C.red],s:mob?24:28,c:C.ink,rs:mob?14:17});
    ro.set(0,X.fx(Fn,1)+" N"); ro.set(1,Ss+" cm² = "+X.fx(Ss*1e-4,4)+" m²"); ro.set(2,X.fx(ps,0)+" Pa"); ro.set(3,"≈ "+X.fx(depth(ps),0)+" mm (modèle)");
    nt.set("p = F / S = "+X.fx(Fn,1)+" N / "+X.fx(Ss*1e-4,4)+" m² = <b>"+X.fx(ps,0)+" Pa</b>. Le poids est le même sur les trois faces (F = m × g = "+X.fx(mb.value*N,1)+" × 9,8) : seule la surface change. "+(Ss===200?"La petite face (50 cm²) donne une pression 4 fois plus grande.":"Par rapport à la grande face (200 cm²), la surface est "+F(ratio,0)+" fois plus petite : la pression est "+F(ratio,0)+" fois plus grande.")+" (Enfoncement : modèle qualitatif.)","ok");
  });
});

/* ---------- 2 · Pression dans un liquide ---------- */
var LIQ=[["1000","Eau douce (1 000 kg/m³)"],["1030","Eau de mer (1 030 kg/m³)"],["920","Huile d'olive (920 kg/m³)"],["13600","Mercure (13 600 kg/m³)"]];
SIM("p3-c09-liquide", function(k,S){
  var c = mkc(k,1.05,1.2);
  var lq = k.select("Liquide",LIQ,"1000");
  var h = k.slider("Profondeur de la sonde",0,40,1,20,"cm");
  var ro = k.readouts(["Pression due au liquide","Pression totale (avec l'air)","Pression en plus à 5 m de profondeur"]);
  var nt = k.note("","");
  var ph=0, geo={}, drag=false, lp=k.loop(function(dt){ ph+=dt; k.redraw(); }); lp.play();
  c.pointer(function(ty,p){ if(ty==="down") drag=Math.abs(p.x-geo.sx)<44&&p.y>geo.by-30; if((ty==="down"||ty==="drag")&&drag){ h.set(Math.round(clamp((p.y-geo.by)/geo.sc,0,40))); k.redraw(); } if(ty==="up") drag=false; });
  k.draw(function(){
    paper(c,"#f9fafd","#eef2f8"); var W=c.W,H=c.H,f=fs(c), g=c.ctx, rho=+lq.value, hm=h.value/100, dp=rho*G*hm, pt=101325+dp;
    var Dc=40, bx=W*0.05, bw=W*0.4, sc=Math.min(5.6,(H-96)/Dc), gy=H-34, by=gy-Dc*sc; geo={sx:bx+bw*0.5,by:by,sc:sc};
    var cl=rho>5000?["#cfd5de","#9aa5b5"]:rho<950?["#f6e58a","#e4c850"]:rho>1020?["#9cc0ee","#4b7fc4"]:["#b4d6f8","#4f8fd8"];
    var gr=g.createLinearGradient(0,by,0,gy); gr.addColorStop(0,cl[0]); gr.addColorStop(1,cl[1]); g.fillStyle=gr; g.fillRect(bx,by,bw,Dc*sc);
    ln(c,[bx,by-10],[bx,gy],P.ink,3); ln(c,[bx+bw,by-10],[bx+bw,gy],P.ink,3); ln(c,[bx,gy],[bx+bw,gy],P.ink,3); chip(c,"niveau "+Dc+" cm",bx+bw/2,by-16,P.grey,{size:f-2});
    rect(c,0,gy,W,H-gy,"#d9c9a6"); ln(c,[0,gy],[W,gy],"#8a6d3b",3);
    /* jets */
    [5,15,30].forEach(function(hh){ var yy=by+hh*sc; circ(c,bx+bw,yy,3.4,P.ink); var xr=2*Math.sqrt(hh*(Dc-hh));
      g.save(); g.strokeStyle=cl[1]; g.lineWidth=3; g.lineCap="round"; g.beginPath(); g.moveTo(bx+bw,yy); for(var s=0;s<=xr+0.01;s+=0.5){ g.lineTo(bx+bw+s*sc*0.8,yy+s*s/(4*hh)*sc); } g.stroke(); g.restore();
      for(var i=0;i<4;i++){ var s2=((i/4+ph*0.7)%1)*xr; circ(c,bx+bw+s2*sc*0.8,yy+s2*s2/(4*hh)*sc,2.4,"rgba(255,255,255,.85)"); }
      chip(c,F(xr,0)+" cm",bx+bw+xr*sc*0.8-2,gy+(hh===15?-16:-4),P.acc,{size:f-2.5,align:"right"}); lab(c,hh+" cm",bx+bw+8,yy-8,P.grey,{size:f-3,align:"left",bg:false}); });
    chip(c,"portées",W-8,H-6,P.grey,{size:f-3,align:"right"});
    /* sonde (glissable) */
    var sx=bx+bw*0.45, py=by+h.value*sc; ln(c,[sx,by-24],[sx,py],P.ink,2.5); circ(c,sx,py,10,"#fff",P.red,3.4);
    var L=Math.min(30,6+dp/1500*30); [[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]].forEach(function(d){ D.arrow(c,sx+d[0]*13,py+d[1]*13,sx+d[0]*(13+L),py+d[1]*(13+L),P.red,2); });
    chip(c,"h = "+h.value+" cm",sx+34,py-16,P.red,{size:f-1,align:"left"});
    /* manomètre */
    D.display(c,fp(dp),W*0.76,32,{w:Math.min(120,W*0.34),h:46,caption:"MANOMÈTRE"});
    chip(c,"tire la sonde ↕",bx+bw/2,gy-8,P.ink,{size:f-2.5});
    ro.set(0,fp(dp)); ro.set(1,fp(pt)); ro.set(2,fp(rho*G*5));
    nt.set("Δp = ρ·g·h = "+F(rho,0)+" × 9,81 × "+F(hm,2)+" = <b>"+fp(dp)+"</b>. "+(rho>5000?"Le mercure est 13,6 fois plus dense que l'eau : même profondeur, pression 13,6 fois plus grande. ":"")+"La pression s'exerce dans toutes les directions et ne dépend que de la profondeur. Les trois jets ont la même portée quel que soit le liquide.","ok");
  });
});

/* ---------- 3 · Presse hydraulique (labo épuré : vue en coupe) ---------- */
SIM("p3-c09-presse", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*0.98); }, function(w){ return Math.round(w*1.38); });
  function user(){ dm.stop(); if (typeof st!=="undefined"){ st.R=0; st.n=0; st.yh=0; st.wasDown=false; } }
  var s1 = k.slider("Surface du petit piston S₁",1,10,1,2,"cm²",user);
  var s2 = k.slider("Surface du grand piston S₂",10,200,10,100,"cm²",user);
  var f1 = k.slider("Force sur le petit piston F₁",10,200,10,100,"N",user);
  var d1 = k.slider("Enfoncement du petit piston d₁",0,20,1,10,"cm",user);
  var mc = k.slider("Masse à soulever",100,3000,100,300,"kg",user);
  var ro = k.readouts(["Pression dans le liquide","Force sur le grand piston","Montée du grand piston","Travail : petit piston = grand piston"]);
  k.button("Ouvrir la vanne : redescendre", function(){ dm.stop(); st.release=true; });
  var dm = X.demo(k, function(){ st.R=0; st.n=0; st.yh=0; st.release=false; });
  var nt = k.note("","");
  var st={t:0, yh:0, R:0, n:0, release:false, drag:null, handle:null, wasDown:false, flow:0};
  var RMAX=12;
  function lifts(){ return f1.value*s2.value/s1.value >= mc.value*G; }
  /* yh : enfoncement actuel du petit piston (cm) ; la charge ne monte que pendant la descente (clapet anti-retour) */
  function moveHandle(ny){ ny=X.cl(ny,0,d1.value); var dy=ny-st.yh;
    if (dy>0){ if (lifts() && st.R<RMAX){ st.R=Math.min(RMAX,st.R+dy*s1.value/s2.value); st.yh=ny; st.flow=1; } }
    else st.yh=ny;
    if (d1.value>0 && st.yh>=d1.value*0.9 && !st.wasDown){ st.wasDown=true; if (lifts()&&st.R<RMAX) st.n++; } if (st.yh<=d1.value*0.1) st.wasDown=false; }
  function onHandle(p){ var h=st.handle; return h && Math.hypot(p.x-h[0],p.y-h[1])<h[2]; }
  c.pointer(function(ty,p){
    if (ty==="down" && onHandle(p)){ dm.stop(); st.drag={y:p.y,y0:st.yh}; }
    else if (ty==="drag" && st.drag){ moveHandle(st.drag.y0+(p.y-st.drag.y)/(st.sc*(st.lev||3))); k.redraw(); }
    else if (ty==="up") st.drag=null;
    if (ty==="move") c.cv.style.cursor=onHandle(p)?"ns-resize":"default"; });
  var lp = k.loop(function(dt){ st.t+=dt; st.flow=Math.max(0,st.flow-dt*2.5);
    if (st.release){ st.R=Math.max(0,st.R-dt*3); st.yh=Math.max(0,st.yh-dt*20); if (st.R<=0){ st.release=false; st.n=0; } }
    else if (dm.on){ dm.t+=dt; var cyc=0.7, T0=dm.t%30; if (T0>26){ st.release=true; dm.t=0; } else { var u=(T0%cyc)/cyc, tgt=u<0.5?X.ease(u*2)*d1.value:(1-X.ease((u-0.5)*2))*d1.value; moveHandle(tgt); } }
    k.redraw(); }); lp.play();
  var OIL=[[0,"#f3b553"],[0.5,"#e39a2c"],[1,"#c97d17"]];
  /* cylindre en coupe : parois d'acier, alésage clair, huile jusqu'à pistonY (haut de l'huile) */
  function cylinder(ctx,x,y0,yb,w,pistonY){ var t=Math.max(5,w*0.09);
    X.shadow(ctx,x,yb+3,w*0.75+t,5,0.25);
    ctx.fillStyle="#f4f6f9"; ctx.fillRect(x-w/2,y0,w,yb-y0);
    ctx.fillStyle=X.lg(ctx,x-w/2,0,x+w/2,0,OIL); ctx.fillRect(x-w/2,pistonY,w,yb-pistonY);
    ctx.fillStyle="rgba(255,255,255,.22)"; ctx.fillRect(x-w/2+w*0.14,pistonY+4,Math.max(2,w*0.08),yb-pistonY-6);
    /* piston */
    ctx.fillStyle=X.lg(ctx,0,pistonY-11,0,pistonY,[[0,"#c4cad2"],[1,"#7f8893"]]); ctx.fillRect(x-w/2,pistonY-11,w,11);
    ctx.fillStyle="#3e4652"; ctx.fillRect(x-w/2,pistonY-3,w,1.5);
    /* parois */
    var steel=function(a){ return X.lg(ctx,a,0,a+t,0,[[0,"#7c8591"],[0.45,"#dfe3e8"],[1,"#8a939e"]]); };
    ctx.fillStyle=steel(x-w/2-t); ctx.fillRect(x-w/2-t,y0,t,yb-y0+t); ctx.fillStyle=steel(x+w/2); ctx.fillRect(x+w/2,y0,t,yb-y0+t);
    ctx.fillStyle="#8a939e"; ctx.fillRect(x-w/2-t,yb,w+2*t,t);
    ctx.fillStyle="#5d6672"; ctx.fillRect(x-w/2-t-2,y0-3,t+4,4); ctx.fillRect(x+w/2-2,y0-3,t+4,4); }
  function rodV(ctx,x,yt,yb,rw){ ctx.fillStyle=X.lg(ctx,x-rw/2,0,x+rw/2,0,[[0,"#8d96a1"],[0.45,"#f1f3f6"],[1,"#7a838e"]]); ctx.fillRect(x-rw/2,yt,rw,yb-yt); }
  /* palette de sacs de 25 kg, dessin sobre ; base en (x, y), largeur w */
  function pallet(ctx,x,y,w,n,bh){ var ph=Math.max(9,bh*0.5);
    ctx.fillStyle="#c9a77a"; ctx.fillRect(x-w/2,y-ph*0.3,w,ph*0.3); ctx.fillRect(x-w/2,y-ph,w,ph*0.34);
    ctx.fillStyle="#a8865a"; [-0.42,0,0.42].forEach(function(o){ ctx.fillRect(x+o*w-w*0.05,y-ph*0.66,w*0.1,ph*0.36); });
    var per=3, rows=Math.ceil(n/per), vis=Math.min(rows,4), bw=w/per, yb=y-ph;
    for (var r=0;r<vis;r++){ var cnt=r<vis-1?per:Math.min(per,n-(vis-1)*per); if (rows>vis && r===vis-1) cnt=per; var off=(r%2)*bw*0.06;
      for (var j=0;j<cnt;j++){ var bx=x-w/2+j*bw+off+1, by=yb-(r+1)*bh;
        ctx.fillStyle=X.lg(ctx,0,by,0,by+bh,[[0,"#f1ead9"],[1,"#d8ccb0"]]); X.rr(ctx,bx,by+1,bw-3,bh-2,bh*0.3); ctx.fill(); ctx.strokeStyle="rgba(120,104,70,.4)"; ctx.lineWidth=1; ctx.stroke(); } }
    return yb-vis*bh; }
  function gauge(ctx,x,y,r,p){ X.shadow(ctx,x,y+r+4,r*0.9,3,0.2); ctx.fillStyle=X.lg(ctx,0,y-r-3,0,y+r+3,[[0,"#e3e7ec"],[1,"#9aa3ae"]]); ctx.beginPath(); ctx.arc(x,y,r+3,0,6.283); ctx.fill(); ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(x,y,r,0,6.283); ctx.fill();
    for (var ti=0;ti<=8;ti++){ var ta=Math.PI*0.75+ti/8*Math.PI*1.5; ctx.strokeStyle="#4a5566"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(x+Math.cos(ta)*r*0.74,y+Math.sin(ta)*r*0.74); ctx.lineTo(x+Math.cos(ta)*r*0.92,y+Math.sin(ta)*r*0.92); ctx.stroke(); }
    var na=Math.PI*0.75+Math.min(1,p/2e6)*Math.PI*1.5; ctx.strokeStyle=C.red; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+Math.cos(na)*r*0.78,y+Math.sin(na)*r*0.78); ctx.stroke(); ctx.fillStyle=C.line; ctx.beginPath(); ctx.arc(x,y,2.5,0,6.283); ctx.fill(); }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, F2=f1.value*s2.value/s1.value, p=f1.value/(s1.value*1e-4), d2=d1.value*s1.value/s2.value, W1=f1.value*d1.value/100, W2=F2*d2/100, ok=lifts(), Pw=mc.value*G, ratio=s2.value/s1.value;
    X.labBg(ctx,W,H);
    /* en-tête */
    var hh = mob? 66 : 70, Rshow=st.n*d2;
    var sub = !ok ? "F₂ < poids de la charge ("+X.fx(Pw,0)+" N) : elle ne monte pas" : st.R>=RMAX-1e-6 ? "course maximale : ouvre la vanne pour redescendre" : st.n>0 ? st.n+(st.n>1?" coups":" coup")+" × "+X.fx(d2,2)+" cm = "+X.fx(Rshow,1)+" cm de montée" : "F₂ > poids de la charge ("+X.fx(Pw,0)+" N) : elle peut monter";
    X.head(ctx,10,8,W-20,hh,"F₂ = F₁ × "+X.fx(ratio,ratio%1?1:0)+" = "+X.fx(F2,0)+" N",sub,{s:mob?22:26,c:"#0f5c45",subc:ok?C.muted:"#9b2c1e"});
    /* géométrie */
    var base = H-(mob?44:42), top = hh+24, sc = X.cl((base-top)/60,5,mob?6.4:7); st.sc=sc;
    var x1 = mob? W*0.36 : W*0.31, x2 = mob? W*0.74 : W*0.72, pipeH = mob? 16 : 18;
    var w1 = Math.max(16, Math.sqrt(s1.value*4/Math.PI)*sc), w2 = Math.sqrt(s2.value*4/Math.PI)*sc;
    var c1top = base-34*sc, c2top = base-26*sc;
    var R=st.R, yh=st.yh;
    var p1 = c1top+6*sc+yh*sc, p2 = c2top+7.5*sc-R*sc;
    /* socle */
    X.rail(ctx,x1-w1/2-26,x2+w2/2+26,base+6,10);
    /* canalisation (en coupe) */
    var pyT=base-pipeH-2, pL=x1+w1/2, pR=x2-w2/2;
    ctx.fillStyle="#9aa3ae"; ctx.fillRect(pL,pyT-4,pR-pL,pipeH+8);
    ctx.fillStyle=X.lg(ctx,0,pyT,0,pyT+pipeH,OIL); ctx.fillRect(pL,pyT,pR-pL,pipeH);
    if (st.flow>0.05 || st.drag){ var ph2=(st.t*1.4)%1, a0=st.flow>0?Math.min(1,st.flow*1.5):0.4; ctx.fillStyle="rgba(255,255,255,"+(0.8*a0)+")"; for (var ai=0;ai<5;ai++){ var axp=pL+8+(pR-pL-16)*((ai+ph2)/5), ayp=pyT+pipeH/2; ctx.beginPath(); ctx.moveTo(axp+5,ayp); ctx.lineTo(axp-3,ayp-4); ctx.lineTo(axp-3,ayp+4); ctx.closePath(); ctx.fill(); } }
    cylinder(ctx,x1,c1top,base,w1,p1); cylinder(ctx,x2,c2top,base,w2,p2);
    /* petit piston : tige et levier de pompe (pivot sur un montant) */
    var rodTop = p1-11-8.5*sc, piv=[x1+6.5*sc, rodTop-6];
    rodV(ctx,x1,rodTop,p1-10,Math.max(6,w1*0.32));
    ctx.fillStyle=X.lg(ctx,piv[0]-4,0,piv[0]+4,0,[[0,"#6c7581"],[0.5,"#d5dae0"],[1,"#5f6874"]]); ctx.fillRect(piv[0]-4,piv[1],8,base-piv[1]);
    var ang=Math.atan2(rodTop-piv[1],x1-piv[0]), Lb= Math.min(20*sc,x1+6.5*sc-16), hEnd=[piv[0]+Math.cos(ang)*Lb, piv[1]+Math.sin(ang)*Lb];
    ctx.save(); ctx.lineCap="round"; ctx.strokeStyle="#4a525e"; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(piv[0],piv[1]); ctx.lineTo(hEnd[0],hEnd[1]); ctx.stroke(); ctx.strokeStyle="rgba(255,255,255,.3)"; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(piv[0],piv[1]-2); ctx.lineTo(hEnd[0],hEnd[1]-2); ctx.stroke(); ctx.restore();
    X.ball(ctx,piv[0],piv[1],5,"#9aa3ae"); X.ball(ctx,x1,rodTop,4,"#9aa3ae");
    /* poignée : la prendre à la souris */
    var pul = st.drag ? 1 : 0.5+0.5*Math.sin(st.t*4);
    ctx.save(); ctx.strokeStyle="rgba(31,95,168,"+(0.25+0.35*pul)+")"; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(hEnd[0],hEnd[1],15,0,6.283); ctx.stroke(); ctx.restore();
    X.ball(ctx,hEnd[0],hEnd[1],9,"#2c3440");
    st.handle=[hEnd[0],hEnd[1],30]; st.lev=Lb/(6.5*sc);
    /* plateau et palette sur le grand piston */
    var rw2=Math.max(12,w2*0.36), platY=p2-11-8.5*sc;
    rodV(ctx,x2,platY,p2-10,rw2);
    var plw = mob? Math.min(W*0.4,148) : Math.min(W*0.34,184), bh = 3.6*sc;
    X.shadow(ctx,x2,platY+3,plw*0.5,4,0.2);
    ctx.fillStyle=X.lg(ctx,0,platY-8,0,platY+3,[[0,"#d3d8de"],[1,"#7d8691"]]); ctx.fillRect(x2-plw/2,platY-8,plw,11);
    var nb=Math.max(1,Math.round(mc.value/25)), topP=pallet(ctx,x2,platY-8,plw*0.9,nb,bh);
    var plt=nb+" sacs de 25 kg = "+X.fx(mc.value,0)+" kg"; X.T(ctx,plt,Math.min(x2,W-8-X.tw(ctx,plt,13,700)/2),topP-12,{s:13,w:700,c:C.ink2,halo:true});
    /* départ du plateau et montée */
    var plat0=c2top+7.5*sc-11-8.5*sc-8;
    /* montée : sous le plateau, à gauche de la tige */
    var mxA=x2-rw2/2-7, p0=plat0+8;
    if (R>0.05){ ctx.save(); ctx.setLineDash([4,4]); ctx.strokeStyle="rgba(18,122,90,.6)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(mxA-18,p0); ctx.lineTo(x2-rw2/2,p0); ctx.stroke(); ctx.restore();
      X.arrow(ctx,mxA,p0,mxA,platY+3,C.green,1.8); }
    if (Rshow>0.05) X.T(ctx,"+"+X.fx(Rshow,1)+" cm",mxA-6,Math.min(p0-6,(p0+platY)/2+4),{s:13,w:800,c:C.green,a:"right",halo:true});
    /* forces */
    var fa = Math.min(56,22+f1.value*0.2), fxa = x1-w1/2-14;
    X.arrow(ctx,fxa,p1-11-fa,fxa,p1-11,C.red,3.4); X.T(ctx,"F₁",fxa-8,p1-11-fa*0.55,{s:15,w:800,c:C.red,a:"right",halo:true});
    var f2a = Math.min(70,26+Math.sqrt(F2)*0.45), fx2 = x2+w2/2+18;
    X.arrow(ctx,fx2,p2-6,fx2,p2-6-f2a,C.green,3.4); X.T(ctx,"F₂",fx2+8,p2-6-f2a*0.5,{s:15,w:800,c:C.green,a:"left",halo:true});
    /* course du petit piston */
    var by1=c1top+6*sc-11, by2=by1+d1.value*sc, bxl=fxa-(mob?22:30);
    X.dim(ctx,bxl,by1,bxl,by2,"",{}); if (mob) X.T(ctx,"d₁ = "+F(d1.value,0)+" cm",bxl,by2+14,{s:13,w:800,c:C.ink2,halo:true}); else X.T(ctx,"d₁ = "+F(d1.value,0)+" cm",bxl-6,(by1+by2)/2,{s:13,w:800,c:C.ink2,a:"right",halo:true});
    /* manomètre */
    var tw2=Math.max(5,w2*0.09), gx=(piv[0]+4+pR-tw2)/2, gr=mob?15:19, gy=pyT-gr-(mob?30:38);
    ctx.fillStyle="#8a939e"; ctx.fillRect(gx-2.5,gy+gr,5,pyT-gy-gr);
    var pShow = (yh>0.05||st.drag||dm.on) ? p : 0; gauge(ctx,gx,gy,gr,pShow);
    if (mob){ var pv=fp(p), sp=pv.lastIndexOf(" "); X.T(ctx,"p =",gx,gy-gr-40,{s:12,w:800,c:C.blue}); X.T(ctx,pv.slice(0,sp),gx,gy-gr-26,{s:12,w:800,c:C.blue}); X.T(ctx,pv.slice(sp+1),gx,gy-gr-12,{s:12,w:800,c:C.blue}); } else X.T(ctx,"p = "+fp(p),gx,gy-gr-13,{s:13,w:800,c:C.blue,halo:true});
    /* surfaces */
    X.T(ctx,"S₁ = "+F(s1.value,0)+" cm²",x1,base+30,{s:13,w:800,c:C.ink2});
    X.T(ctx,"S₂ = "+F(s2.value,0)+" cm²",x2,base+30,{s:13,w:800,c:C.ink2});
    if (!dm.on && !st.drag) X.T(ctx,"appuie sur la poignée pour pomper",14,hh+24,{s:12,w:600,c:C.muted,a:"left",halo:true});
    ro.set(0,fp(p)); ro.set(1,X.fx(F2,0)+" N"); ro.set(2,X.fx(d2,2)+" cm"); ro.set(3,X.fx(W1,1)+" J = "+X.fx(W2,1)+" J");
    nt.set("F₂ = F₁ × S₂/S₁ = "+F(f1.value,0)+" × "+F(s2.value/s1.value,1)+" = <b>"+X.fx(F2,0)+" N</b>. Poids de la charge : "+X.fx(Pw,0)+" N : "+(ok?"la charge est soulevée. Mais pour la monter de "+X.fx(d2,2)+" cm, il faut descendre le petit piston de "+F(d1.value,0)+" cm : le travail est conservé ("+X.fx(W1,1)+" J).":"la force est insuffisante, elle ne bouge pas. Pour monter de 1 cm, il faudrait descendre le petit piston de "+F(s2.value/s1.value,1)+" cm."),ok?"ok":"warn");
  });
});

/* ---------- 4 · Torricelli ---------- */
function patm(p0,h){ return p0*Math.pow(1-2.25577e-5*h,5.25588); }
SIM("p3-c09-atmosphere", function(k,S){
  var c = mkc(k,1.0,1.2);
  var alt = k.slider("Altitude",0,9000,100,0,"m");
  var p0 = k.slider("Pression au niveau de la mer (météo)",980,1040,1,1013,"hPa");
  var lq = k.seg("Liquide du baromètre",[["13595","Mercure"],["1000","Eau"]],"13595");
  var ro = k.readouts(["Pression atmosphérique","Hauteur de la colonne","Force de l'air sur 1 dm²"]);
  var nt = k.note("","");
  k.button("Botrange (≈ 700 m)",function(){ alt.set(700); }); k.button("Mont Blanc (≈ 4 800 m)",function(){ alt.set(4800); }); k.button("Everest (≈ 8 800 m)",function(){ alt.set(8800); });
  var geo={}, drag=false, ph=0, lp=k.loop(function(dt){ ph+=dt; k.redraw(); }); lp.play();
  c.pointer(function(ty,p){ if(ty==="down") drag=p.x>c.W*0.5; if((ty==="down"||ty==="drag")&&drag){ alt.set(Math.round(clamp((geo.y1-p.y)/(geo.y1-geo.y0),0,1)*9000/100)*100); k.redraw(); } if(ty==="up") drag=false; });
  k.draw(function(){
    paper(c,"#f9fafd","#eef2f8"); var W=c.W,H=c.H,f=fs(c), g=c.ctx, rho=+lq.value, p=patm(p0.value*100,alt.value), col=p/(rho*9.80665), merc=rho>5000;
    /* montagne à droite : on la gravit en glissant */
    var mx0=W*0.5, y0=36, y1=H-36; geo={y0:y0,y1:y1};
    var sky=g.createLinearGradient(0,0,0,H); sky.addColorStop(0,"#d9ecff"); sky.addColorStop(1,"#f1f7ff"); g.fillStyle=sky; g.fillRect(mx0,0,W-mx0,H);
    g.fillStyle="#7f8aa0"; g.beginPath(); g.moveTo(mx0,y1); g.lineTo(mx0+(W-mx0)*0.55,y0+6); g.lineTo(W,y1); g.closePath(); g.fill(); g.fillStyle="#fff"; g.beginPath(); g.moveTo(mx0+(W-mx0)*0.55,y0+6); g.lineTo(mx0+(W-mx0)*0.43,y0+(y1-y0)*0.2); g.lineTo(mx0+(W-mx0)*0.55,y0+(y1-y0)*0.15); g.lineTo(mx0+(W-mx0)*0.65,y0+(y1-y0)*0.22); g.closePath(); g.fill();
    g.fillStyle="#6c9a5a"; g.fillRect(mx0,y1,W-mx0,H-y1);
    var tt=alt.value/9000, sx0=mx0+(W-mx0)*0.55, ay=y1-(y1-y0-6)*tt, px=mx0+(sx0-mx0)*tt;
    /* densité de l'air : points */
    var dens=p/101325; for(var i=0;i<46;i++){ var xx=mx0+8+((i*57)%(W-mx0-16)), yy=8+((i*89)%(H-16)); if(((i*37)%100)/100<dens*0.8) circ(c,xx,yy,1.5,"rgba(60,90,140,.35)"); }
    circ(c,px,ay,8,"#fff",P.acc,3.2); chip(c,F(alt.value,0)+" m",px+14,ay-4,P.acc,{size:f-1,align:"left"}); geo.px=px; chip(c,"glisse pour monter",(mx0+W)/2,H-10,P.grey,{size:f-3});
    /* baromètre */
    var Hmax=merc?1.0:12, top=26, bot=H-70, scl=(bot-top)/Hmax, cx=W*0.22, tw=Math.min(24,W*0.07), liqc=merc?"#aeb7c4":"#5a9be0";
    rect(c,cx-52,bot,104,34,merc?"rgba(150,160,175,.65)":"rgba(90,160,240,.4)",P.ink,2.4,8);
    rect(c,cx-tw/2,top,tw,bot-top+10,"rgba(255,255,255,.5)",P.ink,2.6,6);
    g.fillStyle=liqc; g.fillRect(cx-tw/2+1.5,bot-col*scl,tw-3,col*scl+10); g.fillStyle="rgba(255,255,255,.5)"; g.fillRect(cx-tw/2+3,bot-col*scl,3,col*scl+6);
    lab(c,"vide",cx,top+Math.max(12,(bot-col*scl-top)/2),P.grey,{size:f-1,bg:false});
    [-34,34].forEach(function(dx){ D.arrow(c,cx+dx,bot-34,cx+dx,bot-6,P.red,2.6); });
    ln(c,[cx+tw/2,bot-col*scl],[cx+tw/2+16,bot-col*scl],P.green,1.6,[4,3]); chip(c,"h = "+(col<2?F(col*1000,0)+" mm":F(col,2)+" m"),cx+tw/2+18,bot-col*scl,P.green,{size:f-1,align:"left"});
    chip(c,F(p/100,0)+" hPa",cx,H-14,P.ink,{size:f-0.5});
    ro.set(0,F(p/100,0)+" hPa"); ro.set(1,col<2?F(col*1000,0)+" mm":F(col,2)+" m"); ro.set(2,F(p*0.01,0)+" N");
    nt.set("p = ρ·g·h : h = "+F(p,0)+" / ("+F(rho,0)+" × 9,81) = <b>"+(col<2?F(col*1000,0)+" mm":F(col,2)+" m")+"</b> de "+(merc?"mercure":"eau")+"."+(lq.value==="1000"?" Un tube de plus de 10 m serait nécessaire : c'est pourquoi on utilise le mercure, 13,6 fois plus dense.":" La colonne est plus basse en altitude : il y a moins d'air au-dessus de toi.")+" (Atmosphère standard.)","ok");
  });
});

})();
