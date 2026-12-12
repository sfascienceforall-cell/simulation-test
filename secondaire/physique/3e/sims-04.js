/* Chapitre 4 · Résistance et loi d'Ohm */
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
function rr(pts){ return pts; }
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
function drag(c,items,hit,onMove,onEnd){ /* gestion simple d'un glisser : items() -> liste de points ; hit(p,item) */ }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
var META_PATCH = {};
function SIM(id,fn){ var m=META[id]; if(!m) throw new Error("meta "+id); m.build=fn; SFA.sim(m); }

var META={};
META["p3-c04-caracteristique"]={
  id:"p3-c04-caracteristique", ch:"c04", tag:"Classique",
  titre:"Caractéristique d'un conducteur ohmique",
  resume:"Mesure plusieurs points (I, U) : ils s'alignent sur une droite dont la pente est la résistance.",
  but:"Choisis une résistance, règle la tension, ajoute des points de mesure. Change de résistance et compare les pentes.",
  aRetenir:"Pour un conducteur ohmique, U = R·I : la caractéristique U = f(I) est une droite passant par l'origine, de pente R (en Ω = V/A). Le rapport U/I est constant, la résistance ne dépend ni de U ni de I.",
  piege:"Si on double la tension, l'intensité double aussi, mais R reste la même. Une résistance plus grande donne une droite plus raide (pente plus forte), pas plus plate.",};
META["p3-c04-fil"]={
  id:"p3-c04-fil", ch:"c04", tag:"Défi",
  titre:"La résistance d'un fil : longueur, section, matériau",
  resume:"Règle le fil pour atteindre une résistance cible. R = ρ·L / S.",
  but:"L'ohmmètre mesure la résistance d'un fil tendu en méandre sur une planchette (2 m par passage). Choisis le matériau (pastilles ou menu), règle la longueur L (glisse le long du fil) et la section S (tire le bord du disque de section). Relève ensuite un défi : atteins la résistance demandée à 5 % près.",
  aRetenir:"La résistance d'un fil est proportionnelle à sa longueur, inversement proportionnelle à sa section, et dépend du matériau (résistivité ρ) : R = ρ·L / S. Un fil long et fin résiste beaucoup ; un fil gros et court, très peu.",
  piege:"La résistance diminue quand la section augmente (comme un tuyau plus large). Doubler le diamètre multiplie la section par 4, pas par 2.",};
META["p3-c04-code-couleur"]={
  id:"p3-c04-code-couleur", ch:"c04", tag:"Défi",
  titre:"Lire le code couleur d'une résistance",
  resume:"Choisis les 4 bagues : lis la valeur et la tolérance, ou relève le défi.",
  but:"Choisis la couleur de chaque bague. Les deux premières donnent les chiffres, la troisième le multiplicateur, la quatrième la tolérance. Relève le défi : reproduis la valeur demandée.",
  aRetenir:"Valeur = (chiffre 1, chiffre 2) × multiplicateur. Ex. : marron-noir-rouge = 10 × 100 = 1 000 Ω = 1 kΩ. La tolérance (or = ±5 %) donne l'intervalle dans lequel se trouve la vraie valeur.",
  piege:"La troisième bague n'est pas un chiffre : c'est le nombre de zéros (multiplicateur). Rouge en 3e position = ×100, pas « + 2 ».",};
META["p3-c04-lampe-resistance"]={
  id:"p3-c04-lampe-resistance", ch:"c04", tag:"Comparaison",
  titre:"Résistance ou lampe : qui est ohmique ?",
  resume:"Compare la caractéristique d'une résistance (droite) et celle d'une lampe à filament (courbe).",
  but:"Le générateur alimente en dérivation une lampe et une résistance de 12 Ω, chacune avec son ampèremètre. Augmente la tension de 0 à 6 V (curseur, bouton du générateur ou graphique) : le filament rougit puis éclaire. Compare les courbes et le rapport U/I de chaque dipôle.",
  aRetenir:"Un dipôle est ohmique si sa caractéristique est une droite passant par l'origine : R constante. Le filament d'une lampe n'est pas ohmique : en chauffant (jusqu'à plus de 2 000 °C), sa résistance augmente, la courbe s'incurve.",
  piege:"Calculer « R = U/I » pour une lampe donne une valeur qui dépend de la tension : ce n'est pas une constante du dipôle. (Modèle simplifié : R passe d'environ 1,2 Ω à froid à 12 Ω sous 6 V.)",};
function fmtR(r){ return r>=1e6 ? F(r/1e6,2)+" MΩ" : r>=1e3 ? F(r/1e3,2)+" kΩ" : F(r,2)+" Ω"; }
/* projection perspective « maison » : rotation lacet (yaw) puis tangage (pitch) */
function rot3(p,ya,pi){ var x=p[0],y=p[1],z=p[2],c=Math.cos(ya),s=Math.sin(ya); var x1=x*c+z*s, z1=-x*s+z*c; var c2=Math.cos(pi),s2=Math.sin(pi); return [x1, y*c2-z1*s2, y*s2+z1*c2]; }
function pr3(p,ya,pi,cx,cy,dist){ var q=rot3(p,ya,pi), f=dist/(dist+q[2]); return [cx+q[0]*f, cy-q[1]*f, q[2], f]; }
function shade(hex,k){ var m=/^#(..)(..)(..)$/.exec(hex); if(!m) return hex; var r=parseInt(m[1],16),g=parseInt(m[2],16),b=parseInt(m[3],16); function a(v){ return Math.max(0,Math.min(255,Math.round(v*k))); } return "rgb("+a(r)+","+a(g)+","+a(b)+")"; }

/* ---------- 1 · Caractéristique d'un conducteur ohmique ---------- */
SIM("p3-c04-caracteristique", function(k,S){
  var c = mkc(k,0.9,1.05);
  var R = k.slider("Résistance du dipôle (ta droite)", 20, 200, 10, 60, "Ω");
  var U = k.slider("Tension appliquée", 0, 12, 0.5, 6, "V");
  var pen = k.toggle("Montrer le triangle de pente", false);
  var ro = k.readouts(["Intensité I","Rapport U / I","Pente de la droite"]);
  var nt = k.note("","");
  var pts = [], cols=[P.acc,P.red,P.green,P.violet,P.amber,P.teal,P.grey,"#8a2a1a"], mystery=null, ax=null;
  function Rtrue(){ return mystery ? mystery : R.value; }
  k.button("Ajouter le point de mesure", function(){ if (U.value>0) pts.push({U:U.value,I:U.value/Rtrue(),R:Rtrue(),m:!!mystery}); }, true);
  k.button("Effacer les points", function(){ pts=[]; });
  k.button("Défi : résistance mystère", function(){ mystery=[30,50,70,90,110,130,150,170][Math.floor(Math.random()*8)]; pts=[]; });
  k.button("Quitter le défi", function(){ mystery=null; pts=[]; });
  c.pointer(function(t,p){ if((t==="down"||t==="drag")&&ax){ var u=Math.round(clamp(ax.iy(p.y),0,12)*2)/2; U.set(u); k.redraw(); } });
  k.draw(function(){
    paper(c); var W=c.W,H=c.H,f=fs(c);
    ax = D.axes(c,{x0:0,x1:0.6,y0:0,y1:12,xl:"I (A)",yl:"U (V)",stepX:0.1,stepY:2,l:46,r:14,t:26,b:38});
    var r=R.value, rt=Rtrue();
    D.fn(c,ax,function(i){ return r*i; },mystery?P.violet:P.acc,3);
    pts.forEach(function(p){ var ci=p.m?P.red:cols[Math.round(p.R/10)%cols.length]; circ(c,ax.X(p.I),ax.Y(p.U),5.5,ci,"#fff",1.6); });
    var I=U.value/rt, Il=Math.min(0.6,I);
    var X=ax.X(I), Y=ax.Y(U.value);
    D.line(c,X,Y,X,ax.Y(0),P.red,1.4,[4,3]); D.line(c,X,Y,ax.X(0),Y,P.red,1.4,[4,3]);
    circ(c,X,Y,9,"#fff",P.red,3.4); circ(c,X,Y,3,P.red);
    if (pen.value){ var i1=Math.min(0.3,10.5/r), i0=i1/3, y0=r*i0, y1=r*i1;
      D.line(c,ax.X(i0),ax.Y(y0),ax.X(i1),ax.Y(y0),P.green,2.4); D.line(c,ax.X(i1),ax.Y(y0),ax.X(i1),ax.Y(y1),P.green,2.4);
      chip(c,"ΔI = "+F(i1-i0,2)+" A",ax.X((i0+i1)/2),ax.Y(y0)+16,P.green,{size:f-1}); chip(c,"ΔU = "+F(y1-y0,1)+" V",Math.min(W-50,ax.X(i1)+42),ax.Y((y0+y1)/2),P.green,{size:f-1}); }
    var iL=Math.min(0.55,10.5/r); chip(c,(mystery?"ta droite : ":"")+"R = "+F(r,0)+" Ω",clamp(ax.X(iL)+(W<430?-30:-44),70,W-60),ax.Y(r*iL)-18,mystery?P.violet:P.acc);
    lcd(c,F(U.value,1)+" V",ax.X(0.27),ax.Y(1.6),84,36,"#13233a","tension"); lcd(c,F(I*1000,0)+" mA",ax.X(0.27)+92,ax.Y(1.6),88,36,"#13233a","intensité");
    chip(c,"glisse le point",ax.X(0.5),ax.Y(11.3),P.grey,{size:f-1.5});
    ro.set(0,F(I*1000,0)+" mA"); ro.set(1,U.value>0?(mystery?"?":F(U.value/I,0)+" Ω"):"—"); ro.set(2,F(r,0)+" V/A");
    if (mystery){ var good=Math.abs(r-mystery)<=mystery*0.05 && pts.length>=2;
      nt.set(good?"<b>Réussi !</b> Ta droite (R = "+F(r,0)+" Ω) passe par les points : la résistance mystère vaut "+F(mystery,0)+" Ω.":"<b>Défi :</b> ajoute 2 points de mesure (change la tension), puis règle « Résistance » pour que ta droite passe par les points rouges. R = U / I pour chaque point.",good?"ok":"warn"); }
    else nt.set(pts.length>1?"Tous les points d'une même résistance sont alignés avec l'origine : U/I = "+F(r,0)+" Ω. Les couleurs distinguent les résistances.":"Ajoute plusieurs points avec des tensions différentes, puis change la résistance.","ok");
  });
});

/* ---------- 2 · La résistance d'un fil (labo épuré : fil sur planchette, ohmmètre) ---------- */
var MATF=[["cuivre","Cuivre",0.0172,"#c8733a"],["alu","Aluminium",0.0282,"#b9c0c9"],["fer","Fer",0.10,"#7f8893"],["const","Constantan",0.49,"#c2a272"],["nich","Nichrome",1.10,"#9a9fa8"]];
function fmtOhm(r){ var X=window.P3A; return X.fx(r, r<0.1?4:r<1?3:r<10?2:r<100?1:0); }
SIM("p3-c04-fil", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*0.92); }, function(w){ return Math.round(w*1.5); });
  S.studioDark(c, {"s:#1d2229":"#3a4455", "s:#2a3038":"#76839a"});   /* studio : cordon COM en câble sombre (et non blanc) */
  function user(){ dm.stop(); }
  var m = k.select("Matériau",MATF.map(function(x){return [x[0],x[1]+" (ρ = "+F(x[2],4)+" Ω·mm²/m)"];}),"cuivre",user);
  var L = k.slider("Longueur L",1,20,1,5,"m",user);
  var Sx = k.slider("Section S",0.1,4,0.1,1,"mm²",user);
  var ro = k.readouts(["Résistance du fil","Par rapport à 1 m de cuivre de 1 mm²"]);
  var tg = {v:0};
  function newTarget(){ var l=[1,2,5,10,20,50]; tg.v=l[Math.floor(Math.random()*l.length)]*(1+Math.floor(Math.random()*2)*0.5); }
  newTarget();
  k.button("Nouveau défi", function(){ user(); newTarget(); });
  var dm = X.demo(k, function(){ m.set("cuivre"); L.set(5); Sx.set(1); });
  var nt = k.note("","");
  var st = {t:0, drag:null, chips:[], board:null, sec:null, ph:0};
  var CAP = ["départ : 5 m de cuivre, 1 mm²","L × 2 → R × 2","S × 2 → R ÷ 2","nichrome : ρ × 64 → R × 64","retour au départ"];
  function demoStep(t){ /* 0-3 s départ, 3-7 L 5→10, 7-11 S 1→2, 11-15 nichrome, 15-17 retour */
    if (t<3) return 0; if (t<7){ L.set(Math.min(10,5+Math.floor((t-3)/0.45))); return 1; }
    if (t<11){ L.set(10); Sx.set(Math.min(2,Math.round((1+Math.floor((t-7)/0.3)*0.1)*10)/10)); return 2; }
    if (t<15.5){ m.set("nich"); return 3; } m.set("cuivre"); L.set(5); Sx.set(1); return 4; }
  /* longueur lue sous le pointeur, le long du fil en méandre (2 m par passage) */
  function lenAt(p){ var b=st.board; if (!b) return null; var r=X.cl(Math.round((p.y-b.y0)/b.dy),0,9), u=X.cl((b.x1-p.x)/(b.x1-b.x0),0,1); if (r%2) u=1-u; return X.cl(Math.round(r*2+u*2),1,20); }
  function inB(p){ var b=st.board; return b && p.x>b.x0-20&&p.x<b.x1+20&&p.y>b.y0-16&&p.y<b.y0+9*b.dy+16; }
  function inS(p){ var s=st.sec; return s && Math.hypot(p.x-s[0],p.y-s[1])<s[2]+14; }
  c.pointer(function(ty,p){
    if (ty==="down"){ for (var i=0;i<st.chips.length;i++){ var q=st.chips[i]; if (p.x>q[0]&&p.x<q[0]+q[2]&&p.y>q[1]&&p.y<q[1]+q[3]){ user(); m.set(MATF[i][0]); k.redraw(); return; } }
      if (inB(p)){ user(); st.drag={b:1}; L.set(lenAt(p)); }
      else if (inS(p)){ user(); st.drag={s:1}; } }
    if (ty==="drag" && st.drag){ if (st.drag.b) L.set(lenAt(p)); else { var s=st.sec, r=Math.hypot(p.x-s[0],p.y-s[1]), v=Math.pow(Math.max(0,(r-s[3])/s[4]),2); Sx.set(Math.round(X.cl(v,0.1,4)*10)/10); } k.redraw(); }
    if (ty==="up") st.drag=null;
    if (ty==="move"){ var on=st.chips.some(function(q){ return p.x>q[0]&&p.x<q[0]+q[2]&&p.y>q[1]&&p.y<q[1]+q[3]; }); c.cv.style.cursor=on?"pointer":inB(p)?"ew-resize":inS(p)?"nwse-resize":"default"; }
  });
  var step = 0;
  var lp = k.loop(function(dt){ st.t+=dt; st.ph+=dt*34/Math.sqrt(Sx.value); if (dm.on){ dm.t+=dt; if (dm.t>17.5) dm.t=0; step=demoStep(dm.t); } k.redraw(); }); lp.play();
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, mat=MATF.filter(function(x){return x[0]===m.value;})[0], rho=mat[2], r=rho*L.value/Sx.value, col=mat[3];
    X.labBg(ctx,W,H);
    /* en-tête */
    var hh = mob? 66 : 70, d=Math.abs(r-tg.v)/tg.v, ok=d<=0.05;
    var sub = dm.on ? CAP[step] : (ok?"défi réussi : ":"défi : atteins ")+F(tg.v,1)+" Ω à 5 % près";
    X.head(ctx,10,8,W-20,hh,"R = "+fmtOhm(r)+" Ω",sub,{s:mob?26:30,c:C.blue,subc:(!dm.on&&ok)?C.green:C.muted});
    /* matériaux */
    var cy = hh+(mob?30:32), fs = mob? 11 : 12, gap = mob? 5 : 8, ws = MATF.map(function(q){ return X.tw(ctx,q[1].replace("Aluminium","alu").toLowerCase(),fs,700)+24; }), tot = ws.reduce(function(a,b){ return a+b; },0)+gap*4, cx = (W-tot)/2;
    st.chips=[]; MATF.forEach(function(q,i){ var on=q[0]===m.value, w=ws[i];
      ctx.save(); ctx.fillStyle=on?"#ffffff":"rgba(255,255,255,.6)"; ctx.strokeStyle=on?C.blue:"#cfd6df"; ctx.lineWidth=on?1.6:1; X.rr(ctx,cx,cy-12,w,24,12); ctx.fill(); ctx.stroke(); ctx.restore();
      X.ball(ctx,cx+11,cy,5,q[3],{flat:true}); X.T(ctx,q[1].replace("Aluminium","alu").toLowerCase(),cx+19,cy+0.5,{s:fs,w:on?800:700,c:on?C.blue:C.ink2,a:"left"});
      st.chips.push([cx,cy-12,w,24]); cx+=w+gap; });
    /* planchette et fil en méandre : 2 m par passage */
    var bx0 = mob? 46 : 56, bx1 = mob? W-46 : W*0.66, by0 = cy+(mob?56:58), dy = mob? 17 : 18, rows = 10;
    st.board={x0:bx0,x1:bx1,y0:by0,dy:dy};
    var pl=bx0-22, pr=bx1+18, pt=by0-18, pb=by0+(rows-1)*dy+18;
    X.shadow(ctx,(pl+pr)/2,pb+4,(pr-pl)*0.5,6,0.18);
    ctx.fillStyle=X.lg(ctx,0,pt,0,pb,[[0,"#ffffff"],[1,"#eef1f5"]]); X.rr(ctx,pl,pt,pr-pl,pb-pt,8); ctx.fill(); ctx.strokeStyle="#d3d9e1"; ctx.lineWidth=1; ctx.stroke();
    for (var ri=0;ri<rows;ri++){ var yy=by0+ri*dy; [bx0-8,bx1+8].forEach(function(xp){ ctx.fillStyle="#c9cfd8"; ctx.beginPath(); ctx.arc(xp,yy+dy/2,2.2,0,6.283); ctx.fill(); }); }
    for (var mI=2;mI<=20;mI+=2){ var yk=by0+(mI/2-1)*dy; X.T(ctx,mob?String(mI):mI+" m",pl-4,yk+dy/2,{s:11,w:600,c:mI<=L.value?C.ink2:"#a3acb8",a:"right"}); } if (mob) X.T(ctx,"m",pl-4,pt+6,{s:11,w:700,c:C.muted,a:"right"});
    var pts=[], Lm=L.value, full=Math.floor(Lm/2), frac=(Lm-full*2)/2;
    pts.push([bx1,by0]);
    for (var rr=0;rr<full;rr++){ var y=by0+rr*dy, right=rr%2===1, xe=right?bx1:bx0; pts.push([xe,y]);
      if (rr<full-1 || frac>0){ for (var a=1;a<=8;a++){ var an=-Math.PI/2+Math.PI*a/8; pts.push([xe+(right?1:-1)*Math.cos(an)*dy/2, y+dy/2+Math.sin(an)*dy/2]); } } }
    if (frac>0){ var yl=by0+full*dy, rt=full%2===1; pts.push([rt?bx0+(bx1-bx0)*frac:bx1-(bx1-bx0)*frac,yl]); }
    var lw = 2.4+3.6*Math.sqrt(Sx.value);
    ctx.save(); ctx.lineJoin="round"; ctx.lineCap="round"; ctx.beginPath(); pts.forEach(function(q,i){ i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]); });
    ctx.strokeStyle=X.sh(col,-0.45); ctx.lineWidth=lw+1.6; ctx.stroke(); ctx.strokeStyle=col; ctx.lineWidth=lw; ctx.stroke(); ctx.translate(0,-lw*0.22); ctx.strokeStyle="rgba(255,255,255,.4)"; ctx.lineWidth=Math.max(1,lw*0.25); ctx.stroke(); ctx.restore();
    X.dots(ctx,pts,st.ph,"rgba(255,255,255,.85)",22,Math.max(1.4,lw*0.18));
    var pE=pts[pts.length-1];
    /* ohmmètre */
    var mw = mob? 124 : 150, mh = mob? 92 : 100, mx = mob? W-22-mw/2 : W*0.66-6, myc = mob? pb+28+mh/2 : pb+30+mh/2;
    if (!mob){ mx = Math.min(W-mw/2-12, (W*0.66+W)/2+6); myc = H-mh/2-40; }
    var mx0=mx-mw/2, my0=myc-mh/2;
    X.shadow(ctx,mx,my0+mh+4,mw*0.5,5,0.2);
    ctx.fillStyle=X.lg(ctx,0,my0,0,my0+mh,[[0,"#f3f5f8"],[1,"#d6dce4"]]); X.rr(ctx,mx0,my0,mw,mh,10); ctx.fill(); ctx.strokeStyle="#b9c1cc"; ctx.lineWidth=1; ctx.stroke();
    X.lcd(ctx,fmtOhm(r)+" Ω",mx,my0+mh*0.38,mw-20,mh*0.46,{s:mob?18:20});
    var jy=my0+mh*0.82, jC=[mx+mw*0.22,jy], jO=[mx-mw*0.22,jy];
    [[jC,"#1d2229","COM"],[jO,"#c0321d","Ω"]].forEach(function(q){ ctx.fillStyle="#2a3038"; ctx.beginPath(); ctx.arc(q[0][0],q[0][1],6,0,6.283); ctx.fill(); ctx.fillStyle=q[1]; ctx.beginPath(); ctx.arc(q[0][0],q[0][1],3.8,0,6.283); ctx.fill(); X.T(ctx,q[2],q[0][0],q[0][1]-13,{s:11,w:800,c:C.muted}); });
    X.T(ctx,"ohmmètre",mx,my0-10,{s:12,w:700,c:C.muted});
    /* cordons : borne de départ et pince mobile */
    function cord(a,p1,p2,b,colc){ ctx.save(); ctx.lineCap="round"; ctx.strokeStyle=X.sh(colc,-0.3); ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.bezierCurveTo(p1[0],p1[1],p2[0],p2[1],b[0],b[1]); ctx.stroke(); ctx.strokeStyle=colc; ctx.lineWidth=2.6; ctx.stroke(); ctx.restore(); }
    var post=[bx1+14,by0];
    var xr=mob?W-11:W-10; ctx.save(); ctx.lineCap="round"; ctx.lineJoin="round"; ctx.beginPath(); ctx.moveTo(post[0]+4,post[1]+4); ctx.quadraticCurveTo(xr,post[1]+4,xr,post[1]+40); ctx.lineTo(xr,jC[1]+16); ctx.quadraticCurveTo(xr,jC[1]+34,jC[0],jC[1]); ctx.strokeStyle="#1d2229"; ctx.lineWidth=4; ctx.stroke(); ctx.strokeStyle="#2a3038"; ctx.lineWidth=2.6; ctx.stroke(); ctx.restore(); cord([pE[0],pE[1]+8],[pE[0]-6,pb+10],[jO[0]+10,jO[1]+40],jO,"#c0321d");
    ctx.fillStyle=X.lg(ctx,post[0]-6,0,post[0]+6,0,[[0,"#2a3038"],[0.5,"#6b7480"],[1,"#2a3038"]]); X.rr(ctx,post[0]-6,post[1]-8,12,16,3); ctx.fill();
    ctx.save(); ctx.translate(pE[0],pE[1]); var pul=st.drag&&st.drag.b?1:0.5+0.5*Math.sin(st.t*4); ctx.strokeStyle="rgba(31,95,168,"+(0.25+0.4*pul)+")"; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(0,0,12,0,6.283); ctx.stroke();
    ctx.fillStyle=X.lg(ctx,0,-6,0,6,[[0,"#e2584a"],[1,"#a32a1d"]]); X.rr(ctx,-5,-5,10,14,3); ctx.fill(); ctx.restore();
    /* section agrandie */
    var sR = 6+15*Math.sqrt(Sx.value), scx, scy;
    if (mob){ scx = 12+60; scy = myc+12; } else { scx = (W*0.66+W)/2+6; scy = by0+(rows-1)*dy/2-6; }
    st.sec=[scx,scy,sR,6,15];
    ctx.save(); ctx.setLineDash([3,4]); ctx.strokeStyle="rgba(95,107,122,.5)"; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(scx,scy,6+15*2,0,6.283); ctx.stroke(); ctx.restore();
    var gS=ctx.createRadialGradient(scx-sR*0.35,scy-sR*0.35,1,scx,scy,sR); gS.addColorStop(0,X.sh(col,0.55)); gS.addColorStop(1,X.sh(col,-0.25)); ctx.fillStyle=gS; ctx.beginPath(); ctx.arc(scx,scy,sR,0,6.283); ctx.fill(); ctx.strokeStyle=X.sh(col,-0.45); ctx.lineWidth=1.2; ctx.stroke();
    X.T(ctx,"section",scx,scy-38-8,{s:12,w:700,c:C.muted}); X.T(ctx,"S = "+F(Sx.value,1)+" mm²",scx,scy+38+10,{s:13,w:800,c:C.ink2});
    /* formule avec les valeurs */
    var fy = mob? H-14 : H-14, ftxt = "R = ρ × L / S = "+F(rho,4)+" × "+F(L.value,0)+" / "+F(Sx.value,1);
    X.say(ctx,ftxt,mob?W/2:(bx0+bx1)/2-10,fy,{s:mob?14:15,w:800,c:C.ink2,max:mob?W-20:bx1-bx0+40});
    X.T(ctx,"L = "+F(L.value,0)+" m de "+mat[1].toLowerCase().replace("aluminium","alu"),pl+2,pt-10,{s:13,w:800,c:C.ink2,a:"left"});
    ro.set(0,fmtOhm(r)+" Ω"); ro.set(1,"× "+X.sig(r/0.0172,3));
    if (dm.on) nt.set("<b>Démo :</b> "+CAP[step]+". R = "+F(rho,4)+" × "+F(L.value,0)+" / "+F(Sx.value,1)+" = <b>"+fmtOhm(r)+" Ω</b>. Touche une commande pour prendre la main.","");
    else nt.set("<b>Défi :</b> atteins R = "+F(tg.v,1)+" Ω (±5 %). "+(ok?"<b>Réussi !</b> R = "+fmtOhm(r)+" Ω.":"Pour l'instant R = "+fmtOhm(r)+" Ω ("+(r<tg.v?"trop petite : allonge ou affine le fil, ou change de matériau":"trop grande : raccourcis ou épaissis le fil, ou change de matériau")+")."),ok?"ok":"warn");
  });
});

/* ---------- 3 · Code couleur ---------- */
var CHIF=[["noir","#161616",0],["marron","#7b4a20",1],["rouge","#d1342b",2],["orange","#f08a1c",3],["jaune","#f2d21b",4],["vert","#3aa655",5],["bleu","#2f62d6",6],["violet","#8a3fc4",7],["gris","#8e949c",8],["blanc","#fafafa",9]];
var MULT=[["noir","#161616",1],["marron","#7b4a20",10],["rouge","#d1342b",100],["orange","#f08a1c",1e3],["jaune","#f2d21b",1e4],["vert","#3aa655",1e5],["bleu","#2f62d6",1e6],["or","#cda434",0.1],["argent","#c3c7cc",0.01]];
var TOL=[["marron","#7b4a20",1],["rouge","#d1342b",2],["or","#cda434",5],["argent","#c3c7cc",10]];
SIM("p3-c04-code-couleur", function(k,S){
  var c = mkc(k,0.8,1.12);
  var opt=function(a){ return a.map(function(x,i){ return [i,x[0]]; }); };
  var bs=[k.select("Bague 1 (chiffre)",opt(CHIF),1), k.select("Bague 2 (chiffre)",opt(CHIF),0), k.select("Bague 3 (multiplicateur)",opt(MULT),2), k.select("Bague 4 (tolérance)",opt(TOL),2)];
  var ro=k.readouts(["Valeur","Tolérance","Intervalle","Défis réussis"]);
  var nt=k.note("","");
  var tg=null, sel=0, score=0, tries=0, hits=[], chips=[], done=false;
  function newT(){ var d1=1+Math.floor(Math.random()*9), d2=Math.floor(Math.random()*10), mi=Math.floor(Math.random()*7); tg={v:(d1*10+d2)*MULT[mi][2]}; done=false; }
  k.button("Défi : nouvelle valeur à reproduire", function(){ newT(); }, true);
  k.button("Quitter le défi", function(){ tg=null; });
  var TAB=[CHIF,CHIF,MULT,TOL];
  c.pointer(function(t,p){ if(t!=="down") return; hits.forEach(function(h){ if(Math.abs(p.x-h[0])<h[2]&&p.y>h[1]&&p.y<h[3]) sel=h[4]; });
    chips.forEach(function(q){ if(Math.hypot(p.x-q[0],p.y-q[1])<q[2]){ bs[sel].set(q[3]); } }); k.redraw(); });
  k.draw(function(){
    paper(c); var W=c.W,H=c.H,f=fs(c), g=c.ctx;
    var vals=bs.map(function(b){ return +b.value; });
    var v=(CHIF[vals[0]][2]*10+CHIF[vals[1]][2])*MULT[vals[2]][2], t=TOL[vals[3]][2];
    /* résistance */
    var bw=Math.min(W*0.78,360), bh=Math.min(62,W*0.14), x0=W/2-bw/2, cy=H*0.2;
    ln(c,[8,cy],[x0+10,cy],"#98a3b3",5); ln(c,[x0+bw-10,cy],[W-8,cy],"#98a3b3",5);
    var body=g.createLinearGradient(0,cy-bh/2,0,cy+bh/2); body.addColorStop(0,"#f6e3bd"); body.addColorStop(0.5,"#e8cc94"); body.addColorStop(1,"#c9a465");
    g.save(); g.beginPath(); g.moveTo(x0+bh*0.25,cy-bh*0.35); g.lineTo(x0+bw-bh*0.25,cy-bh*0.35); g.quadraticCurveTo(x0+bw+bh*0.1,cy-bh*0.35,x0+bw+bh*0.1,cy-bh*0.1); g.quadraticCurveTo(x0+bw+bh*0.1,cy,x0+bw-bh*0.25,cy);
    g.restore(); rect(c,x0,cy-bh/2,bw,bh,body,"#a58645",2,bh*0.42);
    var pos=[0.16,0.31,0.46,0.8]; hits=[];
    pos.forEach(function(q,i){ var col=TAB[i][vals[i]][1], bx=x0+bw*q-6, on=i===sel; rect(c,bx,cy-bh/2+1,13,bh-2,col,"rgba(0,0,0,.45)",1,2); if(on){ rect(c,bx-5,cy-bh/2-6,23,bh+12,null,P.acc,3,8); }
      hits.push([bx+6.5,cy-bh/2-8,Math.max(18,bw*0.07),cy+bh/2+8,i]);
      lab(c,["1er chiffre","2e chiffre","multiplicateur","tolérance"][i],bx+6.5,cy+bh/2+(i%2?26:15),on?P.acc:P.grey,{size:f-2,weight:on?800:600}); });
    /* palette de la bague choisie */
    var tab=TAB[sel], nn=tab.length, py=H*0.46; chips=[];
    lab(c,"Bague "+(sel+1)+" : "+tab[vals[sel]][0]+(sel<2?" = "+tab[vals[sel]][2]:sel===2?" = × "+S.sci(tab[vals[sel]][2],3):" = ± "+tab[vals[sel]][2]+" %"),W/2,py-30,P.ink,{size:f+0.5,weight:800});
    var rr0=Math.min(18,(W-24)/nn/2-2), stp=Math.min(46,(W-24)/nn);
    tab.forEach(function(q,i){ var X=W/2+(i-(nn-1)/2)*stp, on=i===vals[sel]; circ(c,X,py,rr0,q[1],on?P.acc:"rgba(0,0,0,.35)",on?3.5:1.3); chips.push([X,py,rr0+2,i]); if(sel<2) lab(c,String(q[2]),X,py+rr0+13,P.grey,{size:f-1.5,weight:700}); });
    chip(c,"Clique une bague, puis une couleur",W/2,py+rr0+(sel<2?36:20),P.grey,{size:f-1.5});
    /* lecture */
    var ry=H*0.7; rect(c,W/2-Math.min(W*0.44,200),ry-34,Math.min(W*0.88,400),68,"#fff","#d4dbe6",1.5,14);
    lab(c,"("+CHIF[vals[0]][2]+" "+CHIF[vals[1]][2]+") × "+S.sci(MULT[vals[2]][2],3)+" = ",W/2-6,ry-14,P.grey,{size:f,weight:700});
    lab(c,fmtR(v)+"  ± "+t+" %",W/2,ry+10,P.ink,{size:f+7,weight:800});
    /* défi */
    var ok=false;
    if (tg){ ok=Math.abs(v-tg.v)<tg.v*1e-6; if(ok&&!done){ done=true; score++; } if(!ok) done=false;
      chip(c,"Défi : reproduis "+fmtR(tg.v)+(ok?"   ✓":""),W/2,H*0.9,ok?P.green:P.violet,{size:f+1}); }
    else chip(c,"Mode libre : lis la valeur, ou lance un défi",W/2,H*0.9,P.grey,{size:f-0.5});
    ro.set(0,fmtR(v)); ro.set(1,"± "+t+" %"); ro.set(2,fmtR(v*(1-t/100))+" à "+fmtR(v*(1+t/100))); ro.set(3,String(score));
    var msg="Lecture : ("+CHIF[vals[0]][2]+CHIF[vals[1]][2]+") × "+S.sci(MULT[vals[2]][2],3)+" = "+fmtR(v)+".";
    if (tg) msg="<b>Défi :</b> reproduis "+fmtR(tg.v)+". "+(ok?"<b>Réussi !</b> ":"Ta valeur : "+fmtR(v)+". ")+msg;
    nt.set(msg,ok?"ok":"");
  });
});

/* ---------- 4 · Lampe ou résistance : qui est ohmique ? (labo épuré : montage en dérivation + caractéristiques) ---------- */
function lampR(U){ return 1.2+10.8*Math.pow(U/6,0.45); }
SIM("p3-c04-lampe-resistance", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*1.04); }, function(w){ return Math.round(w*1.52); });
  /* studio : écrans des ampèremètres comme les afficheurs (noir-vert), bouton du générateur en métal sombre à repère clair */
  S.studioDark(c, {"#2a313b":"#3a4658", "#e9f3ea":"#0d1b15", "#15301c":"#a6f0c0", "#6b7584":"#5a687e", "#2e3540":"#283242", "s:#fff":"#e8eef8"});
  function user(){ dm.stop(); }
  var U = k.slider("Tension appliquée",0,6,0.1,3,"V",user);
  var ro = k.readouts(["Résistance fixe 12 Ω : I","Lampe : I","Lampe : U / I"]);
  var dm = X.demo(k, function(){ U.set(0); st.tr=[]; });
  var nt = k.note("","");
  var st = {t:0, ph1:0, ph2:0, ax:null, knob:null, drag:null, dph:0, tr:[]};
  c.pointer(function(ty,p){
    if (ty==="down"){ st.drag=null; var kn=st.knob; if (kn && Math.hypot(p.x-kn[0],p.y-kn[1])<kn[2]+14){ st.drag={k:1,y:p.y,x:p.x,u:U.value}; user(); return; }
      var a=st.ax; if (a && p.x>a.L-10 && p.x<a.R+10 && p.y>a.T-10 && p.y<a.B+10){ st.drag={g:1}; user(); } }
    if ((ty==="down"||ty==="drag") && st.drag){ if (st.drag.g){ var a2=st.ax; U.set(Math.round(X.cl((a2.B-p.y)/(a2.B-a2.T)*6,0,6)*10)/10); }
      else U.set(Math.round(X.cl(st.drag.u+((st.drag.y-p.y)+(p.x-st.drag.x))/60,0,6)*10)/10); k.redraw(); }
    if (ty==="up") st.drag=null;
    if (ty==="move"){ var kn2=st.knob, a3=st.ax, on=(kn2&&Math.hypot(p.x-kn2[0],p.y-kn2[1])<kn2[2]+14)||(a3&&p.x>a3.L&&p.x<a3.R&&p.y>a3.T&&p.y<a3.B); c.cv.style.cursor=on?"pointer":"default"; } });
  var lp = k.loop(function(dt){ st.t+=dt;
    if (dm.on){ dm.t+=dt; var T0=dm.t%14.5, u = T0<1?0 : T0<2.5?(T0-1)/1.5*2 : T0<5.5?2 : T0<8.5?2+(T0-5.5)/3*4 : T0<11?6 : T0<14?6*(1-(T0-11)/3) : 0; st.dph = T0<1?0 : T0<2.5?1 : T0<5.5?2 : T0<8.5?1 : T0<11?3 : 4; if (T0<1) st.tr=[]; U.set(Math.round(u*10)/10); }
    var u2=U.value; if (!st.tr.some(function(v){ return Math.abs(v-u2)<0.05; })) st.tr.push(u2);
    st.ph1+=dt*(u2/12)*110; st.ph2+=dt*(u2>0?u2/lampR(u2):0)*110; k.redraw(); }); lp.play();
  /* ampoule à filament, sobre : centre du globe (x, y), rayon r, éclat g (0..1) */
  function bulb(ctx,x,y,r,g){ var hot=X.cl(g,0,1);
    if (hot>0.05){ var hg=ctx.createRadialGradient(x,y,0,x,y,r*(1.5+2*hot)); hg.addColorStop(0,"rgba(255,206,110,"+(0.5*hot+0.08)+")"); hg.addColorStop(1,"rgba(255,206,110,0)"); ctx.fillStyle=hg; ctx.beginPath(); ctx.arc(x,y,r*(1.5+2*hot),0,6.283); ctx.fill(); }
    var nb=r*0.52, by0=y+r*0.82, bh=r*0.5;
    for (var i=0;i<4;i++){ ctx.fillStyle=X.lg(ctx,x-nb/2,0,x+nb/2,0,[[0,"#8d939b"],[0.45,"#eef1f4"],[1,"#7a8089"]]); X.rr(ctx,x-nb/2-(i%2?0:1.2),by0+i*bh/4,nb+(i%2?0:2.4),bh/4+0.5,2); ctx.fill(); }
    ctx.save(); ctx.beginPath(); ctx.arc(x,y,r,Math.PI*0.7,Math.PI*2.3); ctx.lineTo(x+nb/2,by0+1); ctx.lineTo(x-nb/2,by0+1); ctx.closePath();
    var gg=ctx.createRadialGradient(x-r*0.35,y-r*0.4,r*0.05,x,y,r*1.1); gg.addColorStop(0,"rgba(255,255,255,.95)"); gg.addColorStop(0.65,hot>0.05?"rgba(255,238,196,"+(0.3+0.6*hot)+")":"rgba(226,234,243,.55)"); gg.addColorStop(1,hot>0.05?"rgba(255,206,130,"+(0.3+0.5*hot)+")":"rgba(180,196,212,.6)");
    ctx.fillStyle=gg; ctx.fill(); ctx.strokeStyle="rgba(90,105,125,.6)"; ctx.lineWidth=1.2; ctx.stroke(); ctx.restore();
    var fy=y-r*0.05, fw=r*0.6; ctx.strokeStyle="#6c737d"; ctx.lineWidth=1.1; ctx.beginPath(); ctx.moveTo(x-fw/2,fy); ctx.lineTo(x-nb*0.25,by0); ctx.moveTo(x+fw/2,fy); ctx.lineTo(x+nb*0.25,by0); ctx.stroke();
    var fc = hot<0.05?"#4a4f57": hot<0.35?"rgb("+Math.round(120+300*hot)+","+Math.round(50+60*hot)+",30)" : "rgb(255,"+Math.round(150+105*Math.min(1,(hot-0.35)/0.65))+","+Math.round(60+170*Math.max(0,(hot-0.5)/0.5))+")";
    ctx.strokeStyle=fc; ctx.lineWidth=1.6; ctx.beginPath(); for (var j=0;j<=40;j++){ var u=j/40, xx=x-fw/2+fw*u, yy=fy+Math.sin(u*Math.PI*12)*r*0.06; j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy); } ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,.7)"; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(x,y,r*0.76,3.6,4.3); ctx.stroke(); }
  function resistor(ctx,x,y,len,th){ ctx.save(); ctx.shadowColor="rgba(15,27,45,.15)"; ctx.shadowBlur=4; ctx.shadowOffsetY=1; ctx.fillStyle=X.lg(ctx,0,y-th/2,0,y+th/2,[[0,"#f1e2bf"],[0.5,"#e0c891"],[1,"#bc9b60"]]); X.rr(ctx,x-len/2,y-th/2,len,th,th*0.45); ctx.fill(); ctx.restore();
    [["#7b4a20",0.24],["#d1342b",0.38],["#161616",0.52],["#cda434",0.8]].forEach(function(b){ ctx.fillStyle=b[0]; ctx.fillRect(x-len/2+len*b[1]-th*0.13,y-th/2+1,th*0.26,th-2); }); }
  /* instrument à afficheur (générateur ou ampèremètre) : boîtier clair, écran, bornes */
  function meterBox(ctx,x,y,w,h,txt,o){ o=o||{}; X.shadow(ctx,x,y+h/2+3,w*0.5,4,0.18);
    ctx.fillStyle=X.lg(ctx,0,y-h/2,0,y+h/2,[[0,"#f4f6f9"],[1,"#d8dee6"]]); X.rr(ctx,x-w/2,y-h/2,w,h,7); ctx.fill(); ctx.strokeStyle="#b9c1cc"; ctx.lineWidth=1; ctx.stroke();
    var sh=o.sh||h-14; ctx.fillStyle="#2a313b"; X.rr(ctx,x-w/2+o.pad,y-h/2+7,w-2*o.pad,sh,4); ctx.fill(); ctx.fillStyle="#e9f3ea"; X.rr(ctx,x-w/2+o.pad+3,y-h/2+10,w-2*o.pad-6,sh-6,3); ctx.fill();
    var fs=X.fit(ctx,txt,o.s||16,w-2*o.pad-14,600); ctx.save(); ctx.font="600 "+fs+"px 'JetBrains Mono', ui-monospace, monospace"; ctx.fillStyle="#15301c"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(txt,x,y-h/2+7+sh/2+1); ctx.restore(); }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, u=U.value, Ir=u/12, Rl=lampR(Math.max(u,0.001)), Il=u>0?u/Rl:0;
    X.labBg(ctx,W,H);
    var hh = mob? 66 : 70;
    /* montage */
    var cy0 = hh+(mob?24:26), yR1 = cy0+(mob?74:82), yR2 = yR1+(mob?62:70), yBus = yR2+(mob?32:34);
    var gw = mob? 78 : 96, g0 = 12, gy0 = yR1-46, gh = yBus+10-gy0;
    var xJ = g0+gw+(mob?14:18), xE = W-14, aw = mob? 82 : 96, ah = 34, xA = mob? xJ+20+aw/2 : W*0.44, xD = mob? W-58 : W*0.78;
    /* générateur */
    X.shadow(ctx,g0+gw/2,gy0+gh+3,gw*0.5,4,0.18);
    ctx.fillStyle=X.lg(ctx,0,gy0,0,gy0+gh,[[0,"#f4f6f9"],[1,"#d4dbe3"]]); X.rr(ctx,g0,gy0,gw,gh,9); ctx.fill(); ctx.strokeStyle="#b9c1cc"; ctx.lineWidth=1; ctx.stroke();
    X.lcd(ctx,X.fx(u,2)+" V",g0+gw/2,gy0+24,gw-14,32,{s:mob?15:17});
    X.T(ctx,"générateur",g0+gw/2,gy0-10,{s:11,w:700,c:C.muted});
    var kx=g0+gw*0.4, ky=(gy0+42+gy0+gh)/2, kr=Math.min(gw*0.19,16);
    ctx.fillStyle="#cfd5dd"; ctx.beginPath(); ctx.arc(kx,ky,kr*1.2,0,6.283); ctx.fill();
    var gk=ctx.createRadialGradient(kx-kr*0.3,ky-kr*0.3,1,kx,ky,kr); gk.addColorStop(0,"#6b7584"); gk.addColorStop(1,"#2e3540"); ctx.fillStyle=gk; ctx.beginPath(); ctx.arc(kx,ky,kr,0,6.283); ctx.fill();
    var an=-2.4+4.8*u/6; ctx.strokeStyle="#fff"; ctx.lineWidth=2.4; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(kx+Math.sin(an)*kr*0.3,ky-Math.cos(an)*kr*0.3); ctx.lineTo(kx+Math.sin(an)*kr*0.85,ky-Math.cos(an)*kr*0.85); ctx.stroke();
    if (!dm.on){ var pul=0.5+0.5*Math.sin(st.t*4); ctx.strokeStyle="rgba(31,95,168,"+(0.2+0.35*pul)+")"; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(kx,ky,kr+6,0,6.283); ctx.stroke(); }
    st.knob=[kx,ky,kr];
    var tP=[g0+gw-12,yR1], tM=[g0+gw-12,yBus];
    /* fils (à angles droits) */
    var pT=[tP,[xJ,yR1]], pL=[[xJ,yR1],[xA-aw/2,yR1]], pL2=[[xA+aw/2,yR1],[xD-22,yR1]], pL3=[[xD+22,yR1],[xE,yR1],[xE,yR2]], pR=[[xJ,yR1],[xJ,yR2],[xA-aw/2,yR2]], pR2=[[xA+aw/2,yR2],[xD-26,yR2]], pR3=[[xD+26,yR2],[xE,yR2]], pB=[[xE,yR2],[xE,yBus],tM];
    [pT,pL,pL2,pL3,pR,pR2,pR3,pB].forEach(function(p){ X.wire(ctx,p,C.line,2.4); });
    [[xJ,yR1],[xE,yR2]].forEach(function(p){ ctx.fillStyle=C.line; ctx.beginPath(); ctx.arc(p[0],p[1],3.8,0,6.283); ctx.fill(); });
    if (u>0){ var dc="#e9a21b"; X.dots(ctx,pT,st.ph1+st.ph2,dc,16,2.4); X.dots(ctx,pB,st.ph1+st.ph2,dc,16,2.4); [pL,pL2,pL3].forEach(function(p){ X.dots(ctx,p,st.ph2,dc,16,2.4); }); [pR,pR2,pR3].forEach(function(p){ X.dots(ctx,p,st.ph1,dc,16,2.4); }); }
    [[tP,"#c0321d","+"],[tM,"#20252d","−"]].forEach(function(q){ ctx.fillStyle="#2a3038"; ctx.beginPath(); ctx.arc(q[0][0],q[0][1],6,0,6.283); ctx.fill(); ctx.fillStyle=q[1]; ctx.beginPath(); ctx.arc(q[0][0],q[0][1],3.8,0,6.283); ctx.fill(); X.T(ctx,q[2],q[0][0]+10,q[0][1]-11,{s:14,w:800,c:q[1]}); });
    /* ampèremètres */
    meterBox(ctx,xA,yR1,aw,ah,X.fx(Il,3)+" A",{pad:8,s:mob?14:16}); meterBox(ctx,xA,yR2,aw,ah,X.fx(Ir,3)+" A",{pad:8,s:mob?14:16});
    X.T(ctx,"ampèremètre",xA,yR1-ah/2-10,{s:11,w:700,c:C.muted}); X.T(ctx,"ampèremètre",xA,yR2-ah/2-10,{s:11,w:700,c:C.muted});
    /* lampe sur sa douille, résistance */
    var glow=X.cl(Math.pow(u/6,1.25),0,1), br = mob? 22 : 26;
    ctx.fillStyle=X.lg(ctx,0,yR1-8,0,yR1+8,[[0,"#59616d"],[1,"#2e343d"]]); X.rr(ctx,xD-22,yR1-7,44,14,4); ctx.fill();
    bulb(ctx,xD,yR1-7-br*1.36,br,glow);
    resistor(ctx,xD,yR2,52,mob?14:15);
    X.T(ctx,"lampe",xD-br-8,yR1-br*1.5,{s:12,w:800,c:"#8a3a14",a:"right"});
    X.T(ctx,"12 Ω",xD,yR2+18,{s:12,w:800,c:C.blue});
    /* caractéristiques U = f(I), tracées pendant que la tension varie */
    var gx0=10, gy0b=yBus+(mob?30:28), gwd=W-20, ghh=H-gy0b-10;
    X.panel(ctx,gx0,gy0b,gwd,ghh,"caractéristiques U = f(I)");
    var a={L:gx0+38,R:gx0+gwd-16,T:gy0b+36,B:gy0b+ghh-26}; st.ax=a;
    var G=X.axes(ctx,a,{xmax:0.6,ymax:6,xs:0.1,ys:1,xlab:0.2,ylab:2,xd:1,yl:"U (V)",xl:"I (A)"});
    ctx.save(); ctx.beginPath(); ctx.rect(a.L,a.T-4,a.R-a.L,a.B-a.T+4); ctx.clip(); ctx.lineCap="round"; ctx.lineJoin="round";
    ctx.setLineDash([3,5]); ctx.lineWidth=1.3; ctx.strokeStyle="rgba(31,95,168,.35)"; ctx.beginPath(); ctx.moveTo(G.X(0),G.Y(0)); ctx.lineTo(G.X(0.5),G.Y(6)); ctx.stroke();
    ctx.strokeStyle="rgba(194,84,28,.35)"; ctx.beginPath(); for (var uu=0;uu<=6.001;uu+=0.1){ var ii=uu/lampR(Math.max(uu,0.001)); uu?ctx.lineTo(G.X(ii),G.Y(uu)):ctx.moveTo(G.X(ii),G.Y(uu)); } ctx.stroke(); ctx.setLineDash([]);
    var umax=st.tr.length?Math.max.apply(null,st.tr):0;
    if (umax>0){ ctx.lineWidth=2.8; ctx.strokeStyle=C.blue; ctx.beginPath(); ctx.moveTo(G.X(0),G.Y(0)); ctx.lineTo(G.X(umax/12),G.Y(umax)); ctx.stroke();
      ctx.strokeStyle="#c2541c"; ctx.beginPath(); for (uu=0;uu<=umax+1e-6;uu+=0.05){ var i2=uu/lampR(Math.max(uu,0.001)); uu?ctx.lineTo(G.X(i2),G.Y(uu)):ctx.moveTo(G.X(i2),G.Y(uu)); } ctx.stroke(); }
    ctx.restore();
    if (u>0){ ctx.save(); ctx.setLineDash([3,3]); ctx.strokeStyle="rgba(38,48,61,.45)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(a.L,G.Y(u)); ctx.lineTo(G.X(Math.max(Il,Ir)),G.Y(u)); ctx.moveTo(G.X(Il),G.Y(u)); ctx.lineTo(G.X(Il),a.B); ctx.moveTo(G.X(Ir),G.Y(u)); ctx.lineTo(G.X(Ir),a.B); ctx.stroke(); ctx.restore(); }
    X.ball(ctx,G.X(Il),G.Y(u),6,"#d0612a",{stroke:"#fff",lw:1.5,flat:true}); X.ball(ctx,G.X(Ir),G.Y(u),6,C.blue,{stroke:"#fff",lw:1.5,flat:true});
    X.T(ctx,"résistance : droite",G.X(0.02),G.Y(5.2),{s:13,w:800,c:C.blue,a:"left",halo:true});
    X.T(ctx,"lampe : courbe",G.X(0.585),G.Y(1.3),{s:13,w:800,c:"#a3461a",a:"right",halo:true});
    if (!dm.on && !mob) X.T(ctx,"tourne le bouton ou glisse sur le graphique",gx0+gwd-12,gy0b+15,{s:11,w:600,c:C.muted,a:"right"});
    /* en-tête */
    var sub = dm.on ? (st.dph===2 ? "à 2 V : la lampe vaut "+X.fx(lampR(2),1)+" Ω, la résistance 12 Ω" : st.dph===3 ? "à 6 V : la lampe vaut 12 Ω, son rapport U/I a changé" : st.dph===4 ? "retour à 0 V" : "la tension monte : le filament chauffe") : (u>0 ? "la droite : rapport constant ; la courbe : rapport qui change" : "tension nulle : aucun courant");
    X.head(ctx,10,8,W-20,hh,"lampe : "+(u>0?X.fx(Rl,1)+" Ω":"—"),sub,{right:["résistance : 12 Ω",C.blue],s:mob?22:26,c:"#a3461a",rs:mob?14:17});
    ro.set(0,F(Ir*1000,0)+" mA"); ro.set(1,F(Il*1000,0)+" mA"); ro.set(2,u>0?X.fx(Rl,1)+" Ω":"—");
    nt.set(u>0?"À "+F(u,1)+" V : la résistance fixe vaut toujours 12 Ω ; la lampe vaut <b>"+X.fx(Rl,1)+" Ω</b> : plus la tension est grande, plus le filament est chaud et plus sa résistance est grande. (Modèle simplifié de lampe 6 V.)":"Tension nulle : aucun courant, le filament est froid. Monte la tension.","ok");
  });
});

})();
