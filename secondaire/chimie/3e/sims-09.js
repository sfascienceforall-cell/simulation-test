/* Chapitre 9 · Dissociation ionique et conductibilité des solutions */
(function(){
var D = SFA.draw, P = D.palette, T = D.text, F = SFA.fmt;
function rr(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect) g.roundRect(x,y,w,h,r||6); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); }
function circ(c,x,y,r,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.arc(x,y,r,0,6.2832); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1;g.stroke();} }
function rng(seed){ var a=seed>>>0; return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function water(c,x,y,a,r){ var g=c.ctx; r=r||6; var hx1=x+Math.cos(a+Math.PI-0.9)*r*1.05, hy1=y+Math.sin(a+Math.PI-0.9)*r*1.05, hx2=x+Math.cos(a+Math.PI+0.9)*r*1.05, hy2=y+Math.sin(a+Math.PI+0.9)*r*1.05;
  g.save(); g.strokeStyle="#98a6b8"; g.lineWidth=1; g.beginPath(); g.moveTo(x,y); g.lineTo(hx1,hy1); g.moveTo(x,y); g.lineTo(hx2,hy2); g.stroke(); g.restore();
  circ(c,hx1,hy1,r*0.5,"#fff","#98a6b8",1); circ(c,hx2,hy2,r*0.5,"#fff","#98a6b8",1); circ(c,x,y,r*0.85,"#f2a79c","#c97b70",1); }

/* ---------- 1 · Conductimètre ---------- */
var CS = {
  nacl:{n:"Chlorure de sodium NaCl", k:2.0, eq:"NaCl → Na⁺ + Cl⁻", ions:[["+",1],["−",1]], el:true},
  kno3:{n:"Nitrate de potassium KNO₃", k:1.25, eq:"KNO₃ → K⁺ + NO₃⁻", ions:[["+",1],["−",1]], el:true},
  cacl2:{n:"Chlorure de calcium CaCl₂", k:2.2, eq:"CaCl₂ → Ca²⁺ + 2 Cl⁻", ions:[["+",1],["−",2]], el:true},
  naoh:{n:"Hydroxyde de sodium NaOH", k:6.2, eq:"NaOH → Na⁺ + OH⁻", ions:[["+",1],["−",1]], el:true},
  suc:{n:"Sucre (saccharose) C₁₂H₂₂O₁₁", k:0, eq:"C₁₂H₂₂O₁₁ (dissolution : les molécules restent entières)", ions:[], el:false},
  eth:{n:"Éthanol C₂H₅OH", k:0, eq:"C₂H₅OH (dissolution : les molécules restent entières)", ions:[], el:false}
};
function sigma(key,c){ var s=CS[key]; return 0.002+s.k*c*(1-0.0135*c); }
SFA.sim({
  id:"c3-c09-conductimetre", ch:"c09", tag:"Classique",
  titre:"Conductimètre : quels solutés rendent l'eau conductrice ?",
  resume:"Dissous différentes substances et mesure la conductibilité : seuls les ions libres font passer le courant.",
  but:"Choisis un soluté et sa concentration. Regarde les ions se déplacer vers les électrodes, la luminosité de la lampe et la conductibilité mesurée. Compare un composé ionique et un composé moléculaire.",
  aRetenir:"Un courant électrique dans une solution est un déplacement d'ions : les cations vont vers l'électrode négative, les anions vers l'électrode positive. Une solution conduit s'il y a des ions libres : composés ioniques dissous (NaCl, KNO₃…). Le sucre et l'éthanol, formés de molécules, se dissolvent sans former d'ions : la solution ne conduit pas. Plus il y a d'ions (concentration), plus la conductibilité est grande.",
  piege:"« L'eau conduit le courant » est faux pour l'eau pure : c'est l'eau salée qui conduit (ions dissous). Et l'eau du robinet conduit parce qu'elle contient des ions. Valeurs en mS/cm : ordres de grandeur pour des solutions diluées à 25 °C (proportionnelles à la concentration jusqu'à 10 g/L environ, avec un léger tassement).",
  build:function(k,S){
    var c = k.canvas(360);
    var so = k.select("Soluté", Object.keys(CS).map(function(i){return [i,CS[i].n];}), "nacl");
    var cc = k.slider("Concentration", 0, 10, 0.5, 4, "g/L");
    var ro = k.readouts(["Conductibilité","Ions libres ?","Équation de dissolution"]);
    var nt = k.note("","");
    var R=rng(17), ps=[]; for(var i=0;i<80;i++) ps.push({x:R(),y:R(),vx:(R()-0.5),vy:(R()-0.5),t:i%2});
    var lp = k.loop(function(dt){ var s=CS[so.value], g=cc.value; ps.forEach(function(p){ var drift=s.el?0.13:0; p.vx+=(R()-0.5)*dt*3; p.vy+=(R()-0.5)*dt*3; p.vx=Math.max(-0.12,Math.min(0.12,p.vx)); p.vy=Math.max(-0.12,Math.min(0.12,p.vy));
      var dir = p.t===0?1:-1; /* t=0 : cation → vers la droite (électrode négative) */
      p.x+=(p.vx*0.5+dir*drift*(s.el?1:0)*0.45)*dt; p.y+=p.vy*0.5*dt; if(p.x>1) p.x-=1; if(p.x<0) p.x+=1; if(p.y<0){p.y=0;p.vy=Math.abs(p.vy);} if(p.y>1){p.y=1;p.vy=-Math.abs(p.vy);} }); k.redraw(); });
    k.draw(function(){
      c.clear(); var W=c.W,H=c.H,g=c.ctx, s=CS[so.value], conc=cc.value, sg=sigma(so.value,conc); CH.bg(c);
      var bx=W*0.1, bw=W*0.8, by=100, bh=H-150, lvl=by+bh*0.14;
      var br=Math.max(0,Math.min(1,(sg-0.02)/6));
      var ex1=bx+bw*0.2, ex2=bx+bw*0.8;
      D.line(c,ex1,by-18,ex1,by+10,"#5b6677",3); D.line(c,ex2,by-18,ex2,by+10,"#5b6677",3); D.line(c,ex1,by-18,W/2-24,by-18,"#5b6677",3); D.line(c,ex2,by-18,W/2+24,by-18,"#5b6677",3);
      if(br>0.05){ var ph=(Date.now()/500)%1; for(var q=0;q<4;q++){ var u=(ph+q/4)%1; if(u<.5) CH.circ(c,ex1+(W/2-24-ex1)*u*2,by-18,2.6,P.amber); else CH.circ(c,ex2-(ex2-(W/2+24))*(u-.5)*2,by-18,2.6,P.amber); } }
      D.glow(c,W/2,by-34,56,"#ffe678",0.9*br);
      CH.ball(c,W/2,by-34,19,br>0.05?"#ffe064":"#dfe5ee","",{lw:2,stroke:"#5b6677"});
      D.text(c,"+",ex1-13,by-8,{size:16,color:P.red}); D.text(c,"−",ex2+13,by-8,{size:16,color:P.acc});
      D.label(c,"lampe "+(br>0.05?"allumée":"éteinte"),W/2,12,{size:10.5,color:br>0.05?P.amber:P.grey});
      CH.glass(c,bx,by,bw,bh,0.86,"rgba(130,180,230,0.55)",{round:10});
      CH.rr(c,ex1-4,by-12,8,bh*0.74,"#c3cbd6","#6b7686",1.5,3); CH.rr(c,ex2-4,by-12,8,bh*0.74,"#8b95a5","#6b7686",1.5,3);
      var n=Math.min(70,Math.round(conc*7));
      var x0=bx+bw*0.24, x1=bx+bw*0.76, y0=lvl+10, y1=by+bh-12;
      for(var i=0;i<n;i++){ var p=ps[i], px=x0+p.x*(x1-x0), py=y0+p.y*(y1-y0);
        if(s.el){ var cat=p.t===0; CH.ball(c,px,py,cat?5:6.6,cat?P.acc:P.green,cat?"+":"−",{size:10,lw:.8}); }
        else { CH.rr(c,px-4,py-4,8,8,"#d8c08e","#b99a5a",1,3); } }
      D.display(c,F(sg,3)+" mS/cm",W/2,H-24,{w:Math.min(190,W*0.55),h:40,caption:"conductibilité σ",size:15});
      ro.set(0,F(sg,3)+" mS/cm"); ro.set(1,s.el?"oui : cations + anions":"non : molécules entières"); ro.set(2,s.eq);
      nt.set(s.el?(conc===0?"Eau pure : presque pas d'ions, la lampe reste éteinte.":"Les cations (bleu) se dirigent vers l'électrode négative, les anions (vert) vers la positive : c'est le courant dans la solution. Concentration × 2 → conductibilité ≈ × 2."):"Pas d'ions libres : les molécules (carrés) restent neutres, aucun courant ne passe. La conductibilité reste celle de l'eau pure (≈ 0,002 mS/cm).", s.el?"ok":"warn");
    });
    lp.play();
  }
});

/* ---------- 2 · Dissolution à l'échelle ionique ---------- */
var DS = {
  nacl:{n:"Chlorure de sodium NaCl", eq:"NaCl(s) → Na⁺(aq) + Cl⁻(aq)"},
  cacl2:{n:"Chlorure de calcium CaCl₂", eq:"CaCl₂(s) → Ca²⁺(aq) + 2 Cl⁻(aq)"},
  suc:{n:"Sucre (saccharose)", eq:"C₁₂H₂₂O₁₁(s) → C₁₂H₂₂O₁₁(aq)  (molécules entières, pas d'ions)"}
};
SFA.sim({
  id:"c3-c09-dissociation", ch:"c09", tag:"Animation",
  titre:"La dissociation à l'échelle des particules",
  resume:"Un cristal plongé dans l'eau : les molécules d'eau arrachent les ions un à un et les entourent.",
  but:"Choisis un soluté et plonge le cristal. Observe comment les molécules d'eau s'orientent autour des ions (O vers un cation, H vers un anion) et comparer avec le sucre.",
  aRetenir:"La molécule d'eau est polaire : son oxygène est légèrement négatif et ses hydrogènes légèrement positifs. Elle s'oriente autour des ions (l'O vers un cation, les H vers un anion), les arrache au cristal (dissociation) et les entoure (ions hydratés). Les ions libres conduisent le courant. Le sucre, lui, se disperse en molécules entières : pas d'ions.",
  piege:"L'eau ne « fond » pas le sel : le sel ne fond qu'à 801 °C. Il se dissocie. Le cristal ne disparaît pas non plus : ses ions sont dispersés. Les tailles et les distances sont schématiques ; les ions Na⁺ et Cl⁻ sont à peu près de la même taille sur le dessin, alors que Cl⁻ est en réalité nettement plus gros.",
  build:function(k,S){
    var c = k.canvas(340);
    var so = k.select("Soluté", Object.keys(DS).map(function(i){return [i,DS[i].n];}), "nacl", function(){ init(); go=false; });
    var tp = k.slider("Température de l'eau", 5, 60, 5, 20, "°C");
    var ro = k.readouts(["Ions / molécules libres","Charges de la solution"]);
    var nt = k.note("","");
    var R=rng(3), parts, waters, t=0, go=false;
    function init(){
      var key=so.value, W=c.W, H=c.H, cx=W/2, cy=H/2, sp=22; parts=[]; t=0;
      var cols=key==="cacl2"?6:(key==="suc"?3:5), rows=key==="cacl2"?4:(key==="suc"?3:5);
      for(var j=0;j<rows;j++) for(var i=0;i<cols;i++){
        var type, x=cx+(i-(cols-1)/2)*sp*(key==="suc"?1.5:1), y=cy+(j-(rows-1)/2)*sp*(key==="suc"?1.5:1);
        if(key==="nacl") type=(i+j)%2===0?"na":"cl"; else if(key==="cacl2") type=(i%3===1)?"ca":"cl"; else type="su";
        var d=Math.min(i,j,cols-1-i,rows-1-j); parts.push({type:type,x:x,y:y,x0:x,y0:y,free:false,t:1+d*1.4+R()*1.2,vx:R()-0.5,vy:R()-0.5}); }
      waters=[]; for(var w=0;w<24;w++) waters.push({x:R()*W,y:R()*H,a:R()*6.28,vx:R()-0.5,vy:R()-0.5});
    }
    var lp = k.loop(function(dt){ if(go) t+=dt*(0.5+tp.value/30); var W=c.W,H=c.H, sp2=20+tp.value*1.2;
      parts.forEach(function(p){ if(!p.free&&t>p.t) p.free=true; if(p.free){ p.vx+=(R()-0.5)*dt*6; p.vy+=(R()-0.5)*dt*6; var m=Math.hypot(p.vx,p.vy)||1; var s=Math.min(m,1); p.vx=p.vx/m*s; p.vy=p.vy/m*s; p.x+=p.vx*sp2*dt; p.y+=p.vy*sp2*dt; if(p.x<14){p.x=14;p.vx=Math.abs(p.vx);} if(p.x>W-14){p.x=W-14;p.vx=-Math.abs(p.vx);} if(p.y<14){p.y=14;p.vy=Math.abs(p.vy);} if(p.y>H-30){p.y=H-30;p.vy=-Math.abs(p.vy);} } });
      waters.forEach(function(w){ w.vx+=(R()-0.5)*dt*8; w.vy+=(R()-0.5)*dt*8; var m=Math.hypot(w.vx,w.vy)||1; w.vx/=m; w.vy/=m; w.x+=w.vx*sp2*1.3*dt; w.y+=w.vy*sp2*1.3*dt; w.a+=(R()-0.5)*dt*4; if(w.x<8){w.x=8;w.vx=Math.abs(w.vx);} if(w.x>W-8){w.x=W-8;w.vx=-Math.abs(w.vx);} if(w.y<8){w.y=8;w.vy=Math.abs(w.vy);} if(w.y>H-24){w.y=H-24;w.vy=-Math.abs(w.vy);}
        var bb=null; for(var i=0;i<parts.length;i++){ var p=parts[i]; if(!p.free&&Math.abs(w.x-p.x0)<14&&Math.abs(w.y-p.y0)<14){ bb=p; break; } } if(bb){ var ang=Math.atan2(w.y-bb.y0,w.x-bb.x0); w.x+=Math.cos(ang)*60*dt; w.y+=Math.sin(ang)*60*dt; } });
      k.redraw(); });
    k.button("Plonger le cristal", function(){ init(); go=true; }, true);
    k.draw(function(){
      if(!parts){ init(); }
      c.clear(); var W=c.W,H=c.H,g=c.ctx, key=so.value;
      g.fillStyle="rgba(130,180,230,0.15)"; g.fillRect(0,0,W,H-18);
      waters.forEach(function(w){ water(c,w.x,w.y,w.a,6); });
      var nfree=0, tot=parts.length;
      parts.forEach(function(p){
        if(p.free){ nfree++;
          if(p.type==="na"||p.type==="ca"||p.type==="cl"){ var cat=p.type!=="cl"; for(var q=0;q<4;q++){ var a=q*1.57+0.5+p.x*0.01, rx=p.x+Math.cos(a)*(cat?20:21), ry=p.y+Math.sin(a)*(cat?20:21); water(c,rx,ry,cat?a+Math.PI:a,5.5); } }
          else { /* sucre : pas d'orientation particulière */ for(q=0;q<3;q++){ var a2=q*2.1+p.x*0.02; water(c,p.x+Math.cos(a2)*26,p.y+Math.sin(a2)*26,a2*3,5); } } }
        var rad=p.type==="cl"?9.5:(p.type==="ca"?8.5:7.5);
        if(p.type==="su"){ rr(c,p.x-13,p.y-9,26,18,"#f1d9a8","#b99a5a",1.5,6); T(c,"C₁₂…",p.x,p.y,{size:11,color:"#6b5420"}); }
        else { circ(c,p.x,p.y,rad,p.type==="cl"?"#6fcf9a":"#7ea6e6","#fff",1.2); T(c,p.type==="cl"?"−":(p.type==="ca"?"2+":"+"),p.x,p.y,{size:p.type==="ca"?10:12,color:"#fff"}); } });
      T(c,DS[key].eq,W/2,H-8,{size:12,color:P.ink});
      ro.set(0,nfree+" / "+tot+(key==="suc"?" molécules":" ions")); ro.set(1,key==="suc"?"molécules neutres : charge nulle":"cations + et anions − : solution neutre au total");
      nt.set(key==="suc"?"Le sucre se dissout en molécules entières entourées d'eau : aucun ion, donc la solution ne conduit pas.":(nfree===0?"Appuie sur « Plonger le cristal » et regarde les molécules d'eau s'orienter : l'O (rose) vers les cations, les H (blancs) vers les anions.":"Chaque ion libéré est entouré de molécules d'eau (ion hydraté) : O du côté des cations (+), H du côté des anions (−)."),"");
    });
    lp.play();
  }
});

/* ---------- 3 · Étalonnage : concentration et conductibilité ---------- */
SFA.sim({
  id:"c3-c09-etalonnage", ch:"c09", tag:"Défi",
  titre:"Conductibilité et concentration : retrouver la concentration d'une solution",
  resume:"Lis la conductibilité sur la courbe d'étalonnage de l'eau salée pour trouver la concentration inconnue.",
  but:"Observe la courbe σ = f(c) de l'eau salée. En mode défi, un échantillon inconnu a une conductibilité mesurée : déplace le curseur de concentration jusqu'à ce que la courbe passe par cette valeur.",
  aRetenir:"Pour des solutions diluées, la conductibilité est proportionnelle à la concentration en ions : si on double la concentration, on double σ (dilution ÷ 2 → σ ÷ 2). Une courbe d'étalonnage permet de retrouver la concentration d'une solution inconnue à partir de sa conductibilité.",
  piege:"La proportionnalité n'est valable que pour des solutions diluées : à forte concentration, la courbe se tasse (les ions se gênent). Lis toujours sur la courbe expérimentale, pas sur la droite théorique. Les valeurs sont celles d'un modèle d'eau salée à 25 °C (ordre de grandeur).",
  build:function(k,S){
    var c = k.canvas(310);
    var md = k.seg("Mode", [["libre","Libre"],["defi","Échantillon inconnu"]], "libre", function(){ if(md.value==="defi") newSample(); });
    var cc = k.slider("Concentration en NaCl", 0, 10, 0.25, 4, "g/L");
    var rd = k.toggle("Montrer la droite de proportionnalité", false);
    var ro = k.readouts(["σ à cette concentration","σ de l'échantillon","Écart"]);
    var nt = k.note("","");
    var truth=5;
    function newSample(){ truth=Math.round((1.5+Math.random()*7)*4)/4; if(Math.abs(truth-cc.value)<0.5) truth+=1; }
    k.button("Nouvel échantillon", function(){ md.set("defi"); newSample(); }, true);
    function sg(x){ return sigma("nacl",x); }
    var axr=null; c.pointer(function(type,pt){ if(type==="up"||!axr) return; cc.set(Math.round(axr.ix(pt.x)*4)/4); k.redraw(); });
    k.draw(function(){
      c.clear(); var conc=cc.value, defi=md.value==="defi", sx=sg(truth);
      var ax=D.axes(c,{x0:0,x1:10,y0:0,y1:20,xl:"c (g/L)",yl:"σ (mS/cm)",stepX:2,stepY:5,l:50});
      axr=ax; if(rd.value) D.fn(c,ax,function(x){ return 0.002+2.0*x; },P.grey,1.6,[5,4]);
      D.fn(c,ax,sg,P.acc,3);
      for(var s0=0;s0<=10;s0+=2){ D.dot(c,ax.X(s0),ax.Y(sg(s0)),4,P.acc); }
      var v=sg(conc);
      if(defi){ D.line(c,ax.L,ax.Y(sx),ax.R,ax.Y(sx),P.amber,2,[6,4]); T(c,"σ échantillon = "+F(sx,2),ax.R-6,ax.Y(sx)-10,{size:12,color:P.amber,align:"right"}); }
      D.line(c,ax.X(conc),ax.Y(0),ax.X(conc),ax.Y(v),P.red,1.5,[4,3]); D.dot(c,ax.X(conc),ax.Y(v),8,P.red); D.label(c,F(conc,2)+" g/L, "+F(v,1)+" mS/cm",Math.min(ax.R-70,ax.X(conc)+56),ax.B-36,{size:11,color:P.red}); D.label(c,"glisse le point",ax.R-56,ax.B-14,{size:10.5,color:P.grey});
      ro.set(0,F(v,2)+" mS/cm"); ro.set(1,defi?F(sx,2)+" mS/cm":"—"); ro.set(2,defi?F(v-sx,2)+" mS/cm":"—");
      if(defi){ var ok=Math.abs(conc-truth)<=0.3; nt.set(ok?"✓ Trouvé : la concentration de l'échantillon est d'environ <b>"+F(truth,2)+" g/L</b> (σ = "+F(sx,2)+" mS/cm). Vérifie : "+F(truth,2)+" g/L × 2,0 mS/cm par g/L ≈ "+F(2*truth,1)+" mS/cm, un peu moins à cause du tassement.":"Fais glisser la concentration jusqu'à ce que le point rouge atteigne la ligne orange.", ok?"ok":"warn"); }
      else nt.set("σ ≈ 2,0 mS/cm par g/L : "+F(conc,2)+" g/L → "+F(v,2)+" mS/cm. À "+F(conc/2,2)+" g/L (solution diluée 2 fois) : σ = "+F(sg(conc/2),2)+" mS/cm, presque la moitié.","");
    });
  }
});

/* ---------- petite 3D faite main sur canevas 2D (refonte décembre 2026, même outil que le cours de Seconde) ---------- */
function rnd3(seed){ var s = seed || 1; return function(){ s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function adaptH(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); }
function ease(t){ t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
var V3 = (function(){
  function rot(p, a, b){ var ca = Math.cos(a), sa = Math.sin(a), x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1], cb = Math.cos(b), sb = Math.sin(b); return [x, y * cb - z * sb, y * sb + z * cb]; }
  function proj(p, v, sc, cx, cy){ var r = rot(p, v.a, v.b), s = 1 / (1 - r[2] * (v.k == null ? 0.05 : v.k)); return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s}; }
  function hex(h){ var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function shade(h, f){ var c = hex(h); function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); } return "rgb(" + q(c[0]) + "," + q(c[1]) + "," + q(c[2]) + ")"; }
  function rgba(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
  /* sphère en volume : dégradé, bord sombre, reflet */
  function ball(ctx, x, y, r, col, alpha){
    if (!(r > 0.3)) return;
    ctx.save(); if (alpha != null) ctx.globalAlpha = alpha;
    var g = ctx.createRadialGradient(x - r * .38, y - r * .42, r * .06, x, y, r * 1.04);
    g.addColorStop(0, shade(col, .72)); g.addColorStop(.42, col); g.addColorStop(1, shade(col, -.5));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(x - r * .36, y - r * .44, r * .2, r * .13, -0.6, 0, 6.2832); ctx.fill();
    ctx.restore();
  }
  /* liaison : petit cylindre (trait sombre + trait clair) */
  function bond(ctx, a, b, w, col){
    ctx.save(); ctx.lineCap = "round";
    ctx.strokeStyle = col || "#7d8a9c"; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = Math.max(1, w * .35); ctx.beginPath(); ctx.moveTo(a.x - w * .15, a.y - w * .15); ctx.lineTo(b.x - w * .15, b.y - w * .15); ctx.stroke();
    ctx.restore();
  }
  function shadow(ctx, x, y, rx, ry, a){
    ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, "rgba(15,27,45," + (a == null ? .28 : a) + ")"); g.addColorStop(1, "rgba(15,27,45,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore();
  }
  /* rotation de la vue à la souris : à appeler depuis c.pointer */
  function orbit(v, type, p){
    if (type === "down"){ v.lx = p.x; v.ly = p.y; }
    else if (type === "drag" && v.lx != null){ v.a += (p.x - v.lx) * .012; v.b = Math.max(v.bmin == null ? -1.2 : v.bmin, Math.min(v.bmax == null ? 1.2 : v.bmax, v.b + (p.y - v.ly) * .01)); v.lx = p.x; v.ly = p.y; v.user = 3; }
    else if (type === "up") v.lx = null;
  }
  var s3 = 1 / Math.sqrt(3);
  var TET = [[s3, s3, s3], [s3, -s3, -s3], [-s3, s3, -s3], [-s3, -s3, s3]];
  var TRI = [[0, 0, 1], [Math.sin(2.0944), 0, Math.cos(2.0944)], [Math.sin(4.1888), 0, Math.cos(4.1888)]];
  var PYR = [[0, -.33, .94], [.816, -.33, -.47], [-.816, -.33, -.47]];
  /* couleurs (proches des conventions CPK) et rayons d'affichage (Å, échelle du modèle) */
  var COL = {H:"#eef2f6", C:"#4a5568", N:"#3358cc", O:"#d6392f", S:"#e2b11a", P:"#e8862a", Cl:"#38a852", F:"#8fd16a", Br:"#9a2a1c",
    Na:"#8a4fd0", K:"#a061e0", Li:"#c08cf0", Ag:"#b9c0cb", Mg:"#5f9e3a", Ca:"#4f86b0", Zn:"#7d84b8", Ba:"#2fb8a8", Cu:"#c87a35", Fe:"#d0662f", Al:"#a3adbd", Pb:"#5d6270", NH4:"#3358cc"};
  var RION = {Na:.9, K:1.08, Li:.72, Ag:.98, H:.38, Mg:.74, Ca:.92, Zn:.74, Ba:1.1, Cu:.74, Fe:.72, Al:.64, Pb:1.02, Cl:1.15, O:.95, S:1.15, F:.9, Br:1.22};
  var RAT = {H:.3, C:.5, N:.52, O:.56, S:.6, P:.62, Cl:.66};
  function hAt(o, L){ var n = Math.sqrt(o[0] * o[0] + o[1] * o[1] + o[2] * o[2]), u = [o[0] / n, o[1] / n, o[2] / n], rf = Math.abs(u[1]) > .9 ? [1, 0, 0] : [0, 1, 0], dd = rf[0] * u[0] + rf[1] * u[1] + rf[2] * u[2], v = [rf[0] - dd * u[0], rf[1] - dd * u[1], rf[2] - dd * u[2]], m = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); v = [v[0] / m, v[1] / m, v[2] / m]; /* angle X–O–H = 105° */ var ca = .2588, sa = .9659; return [o[0] + (ca * u[0] + sa * v[0]) * L, o[1] + (ca * u[1] + sa * v[1]) * L, o[2] + (ca * u[2] + sa * v[2]) * L]; }
  function grp(center, dirs, out, d, hOn, dbl){
    var atoms = [{p:[0, 0, 0], el:center}], bonds = [];
    dirs.forEach(function(u, i){ atoms.push({p:[u[0] * d, u[1] * d, u[2] * d], el:out}); bonds.push([0, i + 1, (dbl || []).indexOf(i) >= 0 ? 2 : 1]); });
    (hOn || []).forEach(function(i){ atoms.push({p:hAt(atoms[i + 1].p, .95), el:"H"}); bonds.push([i + 1, atoms.length - 1]); });
    return {atoms:atoms, bonds:bonds};
  }
  /* un ion (entrée de C4.CAT ou C4.AN) → atomes et liaisons autour de son centre */
  function ion(it){
    var s = it.s, g;
    if (s === "SO4") g = grp("S", TET, "O", 1.3, null, [2, 3]);
    else if (s === "PO4") g = grp("P", TET, "O", 1.32, null, [3]);
    else if (s === "SO3") g = grp("S", PYR, "O", 1.3, null, [0]);
    else if (s === "NO3") g = grp("N", TRI, "O", 1.18, null, [0]);
    else if (s === "CO3") g = grp("C", TRI, "O", 1.2, null, [0]);
    else if (s === "HCO3") g = grp("C", TRI, "O", 1.2, [1], [0]);
    else if (s === "NH4") g = grp("N", TET, "H", .95);
    else if (s === "OH") g = {atoms:[{p:[0, 0, 0], el:"O"}, {p:[.55, .7, 0], el:"H"}], bonds:[[0, 1]]};
    else if (s === "S2") g = {atoms:[{p:[-.95, 0, 0], el:"S"}, {p:[.95, 0, 0], el:"S"}], bonds:[[0, 1]]};
    else if (s === "ClO") g = {atoms:[{p:[-.55, 0, 0], el:"Cl"}, {p:[.95, .2, 0], el:"O"}], bonds:[[0, 1]]};
    else if (it.mol) g = {atoms:it.mol.atoms.map(function(a){ return {p:a.p, el:a.el}; }), bonds:it.mol.bonds};
    else g = {atoms:[{p:[0, 0, 0], el:s, ion:true}], bonds:[]};
    var R = 0;
    g.atoms.forEach(function(a){ a.r = a.ion ? (RION[a.el] || .8) : (RAT[a.el] || .45); a.col = COL[a.el] || "#8a95a3"; R = Math.max(R, Math.sqrt(a.p[0] * a.p[0] + a.p[1] * a.p[1] + a.p[2] * a.p[2]) + a.r); });
    g.R = R; g.poly = g.atoms.length > 1; return g;
  }
  /* positions d'équilibre d'un petit amas d'ions : attraction / répulsion de Coulomb + contact dur */
  function relax(list, seed){
    var n = list.length, P = [], V = [], rnd = rnd3(seed || 11), i, j, it;
    if (n === 1) return [[0, 0, 0]];
    for (i = 0; i < n; i++){ P.push([(rnd() - .5) * 4, (rnd() - .5) * 4, (rnd() - .5) * 4]); V.push([0, 0, 0]); }
    for (it = 0; it < 700; it++){
      var F = P.map(function(p){ return [-.04 * p[0], -.04 * p[1], -.04 * p[2]]; });
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++){
        var d = [P[j][0] - P[i][0], P[j][1] - P[i][1], P[j][2] - P[i][2]], r = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) || .01;
        var r0 = list[i].R + list[j].R + .02, f = 3 * list[i].q * list[j].q / (r * r) + (r < r0 ? 40 * (r0 - r) : 0);
        for (var a = 0; a < 3; a++){ var u = d[a] / r * f; F[i][a] -= u; F[j][a] += u; }
      }
      for (i = 0; i < n; i++) for (var b = 0; b < 3; b++){ V[i][b] = (V[i][b] + F[i][b] * .02) * .86; P[i][b] += Math.max(-.2, Math.min(.2, V[i][b])); }
    }
    var cg = [0, 0, 0]; P.forEach(function(p){ cg[0] += p[0] / n; cg[1] += p[1] / n; cg[2] += p[2] / n; });
    return P.map(function(p){ return [p[0] - cg[0], p[1] - cg[1], p[2] - cg[2]]; });
  }
  /* rotation fixe (orientation propre de chaque ion polyatomique) */
  function spin(p, a, b){ return rot(p, a, b); }
  /* garde-fou : un rayon négatif (taille transitoire) ne doit jamais lever d'erreur */
  function safe(ctx){ if (ctx.__safeR) return ctx; ctx.__safeR = true;
    var a = ctx.arc, e = ctx.ellipse, t = ctx.arcTo;
    ctx.arc = function(x, y, r, s, f, ccw){ return a.call(ctx, x, y, Math.max(0, r || 0), s, f, ccw); };
    if (e) ctx.ellipse = function(x, y, rx, ry, rot, s, f, ccw){ return e.call(ctx, x, y, Math.max(0, rx || 0), Math.max(0, ry || 0), rot, s, f, ccw); };
    if (t) ctx.arcTo = function(x1, y1, x2, y2, r){ return t.call(ctx, x1, y1, x2, y2, Math.max(0, r || 0)); };
    return ctx; }
  return {safe:safe, hAt:hAt, rot:rot, proj:proj, shade:shade, rgba:rgba, ball:ball, bond:bond, shadow:shadow, orbit:orbit, ion:ion, relax:relax, spin:spin, COL:COL, RAT:RAT, RION:RION, TET:TET, TRI:TRI, PYR:PYR};
})();
function C4rr(ctx, x, y, w, h, r){ ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
function C4lerp(a, b, t){ return a + (b - a) * t; }
/* ---------- 4 · Eaux du quotidien, échelle logarithmique : le conductimètre qu'on plonge ---------- */
var EAUX = [
  {n:"Eau distillée (ou déminéralisée)", l:["distillée"], s:0.002, ions:"presque aucun ion", col:"#eef6fc"},
  {n:"Eau de pluie", l:["pluie"], s:0.02, ions:"très peu d'ions (CO₂ dissous, traces)", col:"#e6f1fa"},
  {n:"Eau minérale peu minéralisée", l:["minérale", "faible"], s:0.05, ions:"quelques ions Ca²⁺, HCO₃⁻, Na⁺…", col:"#dfeefa"},
  {n:"Eau du robinet (ordre de grandeur)", l:["robinet"], s:0.5, ions:"Ca²⁺, Mg²⁺, HCO₃⁻, Cl⁻, SO₄²⁻, Na⁺…", col:"#d6e9f7"},
  {n:"Eau minérale très minéralisée", l:["minérale", "forte"], s:2, ions:"beaucoup de Ca²⁺, Mg²⁺, SO₄²⁻, HCO₃⁻", col:"#cfe4f5"},
  {n:"Eau de mer (≈ 35 g/L de sels)", l:["mer"], s:50, ions:"Na⁺, Cl⁻, Mg²⁺, SO₄²⁻, Ca²⁺, K⁺…", col:"#b9dbe6"},
  {n:"Eau de mer diluée", l:["mer", "diluée"], s:null, ions:"les mêmes ions que l'eau de mer, en plus petite quantité", col:"#cfe8ee"}
];
SFA.sim({
  id:"c3-c09-eaux", ch:"c09", tag:"Échelle log",
  titre:"Des eaux très différentes : la conductibilité sur une échelle logarithmique",
  resume:"Plonge la sonde du conductimètre dans sept eaux, de l'eau distillée à l'eau de mer : 25 000 fois plus de conductibilité. Où se place l'eau de mer diluée ?",
  but:"Attrape la sonde du conductimètre et plonge-la dans un bécher (ou clique sur un bécher). L'afficheur donne la conductibilité σ et le curseur rouge se place sur la règle logarithmique, où chaque graduation multiplie par 10. Dilue l'eau de mer du dernier bécher pour voir à partir de quel facteur elle ressemble à l'eau du robinet.",
  aRetenir:"La conductibilité mesure la quantité d'ions dissous : eau distillée ≈ 0,002 mS/cm, eau du robinet ≈ 0,5 mS/cm, eau de mer ≈ 50 mS/cm (soit 5 S/m). Elle dépend aussi de la nature des ions et de la température (on compare à 25 °C). Sur une échelle logarithmique, chaque graduation multiplie par 10. Diluer 100 fois divise σ par environ 100 (modèle proportionnel ; pour une eau aussi concentrée que l'eau de mer, la vraie baisse est un peu moindre) : l'eau de mer diluée 100 fois a une conductibilité proche de celle de l'eau du robinet.",
  piege:"Sur une échelle logarithmique, deux repères voisins peuvent représenter des valeurs très différentes (×10 par graduation). Ces valeurs sont des ordres de grandeur : elles varient selon la région et la marque. Une eau « pure » à boire n'existe pas : une eau sans ions n'est pas une eau potable. Les points dans les béchers (autant de cations rouges que d'anions bleus) ne sont pas un comptage : leur nombre croît comme log σ, chaque facteur 10 sur σ ajoutant le même nombre de points.",
  build:function(k, S){
    var c = k.canvas(470); V3.safe(c.ctx);
    adaptH(c, function(w){ return w < 460 ? 590 : 470; });
    var dl = k.slider("Dilution de l'eau de mer", 0, 4, 0.1, 2, "");
    var tourT = k.toggle("Visite automatique de la sonde", true, function(v){ st.auto = v; st.tt = 0; });
    var ro = k.readouts(["Eau mesurée", "Conductibilité σ", "Comparée à l'eau du robinet"]);
    var nt = k.note("", "");
    var st = {auto:true, tt:2.4, t:0, at:-1, probe:null, from:null, ft:1, carry:false, disp:0.001, target:-1, lastAt:-1, dip:0};
    function sig(i){ return i === 6 ? 50 / Math.pow(10, dl.value) : EAUX[i].s; }
    function lay(){
      var W = c.W, H = c.H, mob = W < 460, rows = mob ? 2 : 1, per = mob ? 4 : 7, slot = W / per, bw = Math.min(66, slot * .72), bh = mob ? 100 : 136;
      var meter = {x:12, y:10, w:mob ? 190 : 210, h:mob ? 80 : 90}, top0 = mob ? 120 : 172, benchGap = mob ? 146 : 0;
      var beak = EAUX.map(function(e, i){ var r = Math.floor(i / per), j = i % per, n = r === 0 ? Math.min(per, 7) : 7 - per, off = (W - n * slot) / 2; var yb = top0 + r * benchGap + bh; return {x:off + j * slot + (slot - bw) / 2, y:yb - bh, w:bw, h:bh, yb:yb, cx:off + j * slot + slot / 2}; });
      var lastBench = beak[6].yb, ruler = {x0:30, x1:W - 22, y:lastBench + 84};
      return {W:W, H:H, mob:mob, beak:beak, meter:meter, ruler:ruler, rest:mob ? {x:W - 30, y:112} : {x:meter.x + meter.w + 40, y:meter.y + meter.h + 70}, benches:mob ? [beak[0].yb, beak[4].yb] : [beak[0].yb]};
    }
    function tipIn(i, L){ var b = L.beak[i]; return {x:b.cx, y:b.y + b.h * .78}; }
    function moveTo(i, L){ var cur = st.probe || L.rest; st.from = {x:cur.x, y:cur.y}; st.target = i; st.ft = 0; }
    function which(p, L){ for (var i = 0; i < 7; i++){ var b = L.beak[i]; if (p.x > b.x - 10 && p.x < b.x + b.w + 10 && p.y > b.y - 30 && p.y < b.yb + 30) return i; } return -1; }
    c.pointer(function(type, p){
      var L = lay(), pr = st.probe || L.rest;
      if (type === "move"){ var nearP = Math.abs(p.x - pr.x) < 22 && p.y > pr.y - 120 && p.y < pr.y + 10; c.cv.style.cursor = nearP ? "grab" : which(p, L) >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){
        st.auto = false; tourT.set(false);
        if (Math.abs(p.x - pr.x) < 26 && p.y > pr.y - 130 && p.y < pr.y + 14){ st.carry = true; st.at = -1; st.ft = 1; st.probe = {x:p.x, y:p.y + 10}; return; }
        var w = which(p, L); if (w >= 0) moveTo(w, L); return;
      }
      if (type === "drag" && st.carry){ st.probe = {x:Math.max(8, Math.min(L.W - 8, p.x)), y:Math.max(130, Math.min(L.H - 120, p.y + 10))}; st.at = -1; L.beak.forEach(function(b, i){ if (st.probe.x > b.x && st.probe.x < b.x + b.w && st.probe.y > b.y + b.h * .25 && st.probe.y < b.yb) st.at = i; }); return; }
      if (type === "up" && st.carry){ st.carry = false; var w2 = which(st.probe, L); if (w2 >= 0) moveTo(w2, L); else { st.target = -2; st.from = {x:st.probe.x, y:st.probe.y}; st.ft = 0; } }
    });
    var lp = k.loop(function(dt){
      var L = lay(); st.t += dt;
      if (st.auto){ st.tt += dt; if (st.tt > 2.7){ st.tt = 0; moveTo((st.at + 1 + 7) % 7, L); } }
      if (st.ft < 1){ st.ft = Math.min(1, st.ft + dt * 1.4); var e = ease(st.ft), dest = st.target >= 0 ? tipIn(st.target, L) : L.rest; st.probe = {x:C4lerp(st.from.x, dest.x, e), y:C4lerp(st.from.y, dest.y, e) - Math.sin(e * Math.PI) * (L.mob ? 14 : 70)}; st.at = st.ft >= 1 && st.target >= 0 ? st.target : -1; }
      else if (!st.carry && st.target >= 0){ st.probe = tipIn(st.target, L); st.at = st.target; }
      if (st.at !== st.lastAt){ st.lastAt = st.at; st.disp = 0.001; st.dip = 0; }
      if (st.at >= 0){ st.dip += dt; st.disp = Math.pow(10, Math.log10(st.disp) + (Math.log10(sig(st.at)) - Math.log10(st.disp)) * Math.min(1, dt * 7)); if (Math.abs(Math.log10(st.disp / sig(st.at))) < .004) st.disp = sig(st.at); }
      k.redraw();
    });
    function fmtS(s){ return s < 0.0095 ? F(s, 4) : s < 0.095 ? F(s, 3) : s < 9.5 ? F(s, 2) : F(s, 1); }
    function beaker(ctx, b, e, i){
      var x = b.x, y = b.y, w = b.w, h = b.h, lvl = y + h * .3;
      ctx.save();
      var sh = ctx.createRadialGradient(b.cx, b.yb, 2, b.cx, b.yb, w * .7); sh.addColorStop(0, "rgba(15,27,45,.25)"); sh.addColorStop(1, "rgba(15,27,45,0)"); ctx.fillStyle = sh; ctx.fillRect(b.cx - w, b.yb - 8, 2 * w, 14);
      ctx.fillStyle = "rgba(235,243,250,.5)"; ctx.fillRect(x, y, w, h);
      var gl = ctx.createLinearGradient(0, lvl, 0, b.yb); gl.addColorStop(0, e.col); gl.addColorStop(1, V3.shade(e.col, -.12)); ctx.fillStyle = gl; ctx.fillRect(x + 2, lvl, w - 4, b.yb - lvl - 5);
      ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(x + 2, lvl, w - 4, 1.5);
      var s = sig(i), n = 2 * Math.max(1, Math.round(1.1 * (Math.log10(s) + 3.3))), r = rnd3(i * 31 + 7);
      for (var j = 0; j < n; j++){ var px = x + 8 + r() * (w - 16), py = lvl + 9 + r() * (b.yb - lvl - 20), ph = st.t * (1 + r()) + j; px += Math.sin(ph) * 3; py += Math.cos(ph * 1.3) * 2; V3.ball(ctx, px, py, 3.4, j % 2 ? "#2f7fd1" : "#d6392f"); }
      /* verre : fond épais, rebord, bec verseur, reflets */
      ctx.fillStyle = "rgba(190,205,222,.85)"; ctx.fillRect(x + 1, b.yb - 5, w - 2, 5);
      ctx.strokeStyle = "rgba(70,86,108,.9)"; ctx.lineWidth = 2.2; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x - 6, y - 4); ctx.quadraticCurveTo(x - 2, y - 1, x, y + 4); ctx.lineTo(x, b.yb - 3); ctx.quadraticCurveTo(x, b.yb, x + 3, b.yb); ctx.lineTo(x + w - 3, b.yb); ctx.quadraticCurveTo(x + w, b.yb, x + w, b.yb - 3); ctx.lineTo(x + w, y + 2); ctx.lineTo(x + w + 2, y); ctx.stroke();
      ctx.strokeStyle = "rgba(70,86,108,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x + w / 2, y + 1, w / 2, 2.5, 0, 0, 6.2832); ctx.stroke();
      var gr2 = ctx.createLinearGradient(x + 3, 0, x + 13, 0); gr2.addColorStop(0, "rgba(255,255,255,0)"); gr2.addColorStop(.5, "rgba(255,255,255,.8)"); gr2.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = gr2; ctx.fillRect(x + 3, y + 8, 10, h - 20);
      ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fillRect(x + w - 7, y + 12, 2.5, h - 30);
      ctx.strokeStyle = "rgba(70,86,108,.5)"; ctx.lineWidth = 1; for (var t2 = 1; t2 <= 3; t2++){ ctx.beginPath(); ctx.moveTo(x + w - 9, b.yb - h * t2 / 4.4); ctx.lineTo(x + w, b.yb - h * t2 / 4.4); ctx.stroke(); }
      ctx.restore();
      var on = st.at === i;
      if (i === 6) T(c, "÷ " + F(Math.pow(10, dl.value), dl.value >= 2 ? 0 : 1), b.cx, b.y + 13, {size:12, color:"#1e3f8f", bg:"rgba(255,255,255,.9)"});
    }
    k.draw(function(){
      var L = lay(), ctx = c.ctx, W = L.W, H = L.H;
      c.clear();
      var gw = ctx.createLinearGradient(0, 0, 0, H); gw.addColorStop(0, "#f3f7fb"); gw.addColorStop(1, "#dde6ef"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(120,140,165,.1)"; ctx.lineWidth = 1; for (var yy = 18; yy < H; yy += 32){ ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); }
      L.benches.forEach(function(yb){ var g = ctx.createLinearGradient(0, yb, 0, yb + 44); g.addColorStop(0, "#5b6778"); g.addColorStop(.25, "#3f4a5b"); g.addColorStop(1, "#2a3342"); ctx.fillStyle = g; ctx.fillRect(0, yb, W, 44); ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(0, yb, W, 1.5); });
      /* règle logarithmique */
      var R = L.ruler, lo = -3, hi = 2, X = function(s){ return R.x0 + (Math.log10(s) - lo) / (hi - lo) * (R.x1 - R.x0); };
      D.panel(c, 10, R.y - 42, W - 20, 96, {fill:"rgba(255,255,255,.94)"});
      var gr = ctx.createLinearGradient(R.x0, 0, R.x1, 0); gr.addColorStop(0, "#e9f3fb"); gr.addColorStop(1, "#1e3f8f"); ctx.fillStyle = gr; C4rr(ctx, R.x0, R.y - 6, R.x1 - R.x0, 12, 6); ctx.fill();
      for (var e2 = lo; e2 <= hi; e2++){ var xx = X(Math.pow(10, e2)); D.line(c, xx, R.y - 12, xx, R.y + 12, "#2c3a4e", 1.6); T(c, e2 >= 0 ? String(Math.pow(10, e2)) : "0," + "0".repeat(-e2 - 1) + "1", xx, R.y + 24, {size:12, color:"#2c3a4e"}); if (e2 < hi) for (var mI = 2; mI <= 9; mI++){ var xm = X(mI * Math.pow(10, e2)); D.line(c, xm, R.y - 5, xm, R.y + 5, "rgba(44,58,78,.45)", 1); } }
      EAUX.forEach(function(e, i){ if (st.at === i) return; var xx = X(sig(i)); ctx.fillStyle = "rgba(44,58,78,.45)"; ctx.beginPath(); ctx.moveTo(xx, R.y - 8); ctx.lineTo(xx - 4, R.y - 15); ctx.lineTo(xx + 4, R.y - 15); ctx.closePath(); ctx.fill(); });
      var stable = st.at >= 0 && st.disp === sig(st.at);
      if (st.at >= 0) V3.ball(ctx, X(Math.max(.001, Math.min(100, st.disp))), R.y, 10, "#c0321d");
      if (stable){ var xf = X(sig(st.at)), xs = xf; ctx.fillStyle = "#c0321d"; ctx.beginPath(); ctx.moveTo(xf, R.y - 9); ctx.lineTo(xf - 7, R.y - 20); ctx.lineTo(xf + 7, R.y - 20); ctx.closePath(); ctx.fill(); T(c, EAUX[st.at].l.join(" ") + " : " + fmtS(sig(st.at)) + " mS/cm", Math.max(100, Math.min(W - 100, xf)), R.y - 30, {size:13, color:"#c0321d", bg:"rgba(255,255,255,.96)", weight:800}); }
      T(c, "σ en mS/cm · chaque graduation × 10", W / 2, R.y + 44, {size:12, color:"#5f6b7a"});
      EAUX.forEach(function(e, i){ beaker(ctx, L.beak[i], e, i); });
      /* les étiquettes sous les béchers sont sur la paillasse sombre : on les redessine en clair */
      EAUX.forEach(function(e, i){ var b = L.beak[i], on = st.at === i; e.l.forEach(function(s2, li){ T(c, s2, b.cx, b.yb + 14 + li * 14, {size:12, color:on ? "#ffb4a8" : "#e6edf5", weight:on ? 800 : 700}); }); });
      var m = L.meter, pr = st.probe || L.rest;
      /* câble et sonde */
      var topP = {x:pr.x, y:pr.y - 108};
      ctx.save(); ctx.strokeStyle = "#1f2733"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(m.x + m.w - 20, m.y + m.h); ctx.bezierCurveTo(m.x + m.w, m.y + m.h + 90, topP.x - 10, topP.y - 70, topP.x, topP.y); ctx.stroke(); ctx.restore();
      var gp = ctx.createLinearGradient(pr.x - 6, 0, pr.x + 6, 0); gp.addColorStop(0, "#1a1f27"); gp.addColorStop(.45, "#5e6878"); gp.addColorStop(1, "#14181e");
      ctx.fillStyle = gp; C4rr(ctx, pr.x - 6, topP.y, 12, 92, 5); ctx.fill();
      ctx.fillStyle = "rgba(220,230,240,.6)"; ctx.fillRect(pr.x - 6, pr.y - 18, 12, 18); ctx.strokeStyle = "rgba(30,40,55,.6)"; ctx.lineWidth = 1; ctx.strokeRect(pr.x - 6, pr.y - 18, 12, 18);
      var gpt = ctx.createLinearGradient(0, pr.y - 15, 0, pr.y - 2); gpt.addColorStop(0, "#e9edf2"); gpt.addColorStop(1, "#8d97a5"); ctx.fillStyle = gpt; ctx.fillRect(pr.x - 4.5, pr.y - 15, 3, 13); ctx.fillRect(pr.x + 1.5, pr.y - 15, 3, 13);
      if (st.at >= 0 && st.dip < 2.2) for (var bI = 0; bI < 6; bI++){ var bp = (st.dip * 1.2 + bI / 6) % 1, ba = bI * 1.05; ctx.strokeStyle = "rgba(255,255,255," + (.9 * (1 - bp)) + ")"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(pr.x + Math.cos(ba) * (9 + 4 * bp), pr.y - 6 - bp * 22, 1.6 + bp * 1.4, 0, 6.2832); ctx.stroke(); }
      /* conductimètre */
      var m = L.meter, pr = st.probe || L.rest;
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; var gm = ctx.createLinearGradient(m.x, m.y, m.x, m.y + m.h); gm.addColorStop(0, "#2f6fb0"); gm.addColorStop(1, "#1c4677"); ctx.fillStyle = gm; C4rr(ctx, m.x, m.y, m.w, m.h, 12); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#d9ead2"; C4rr(ctx, m.x + 8, m.y + 8, m.w - 16, m.h - 30, 6); ctx.fill();
      var dv = st.at >= 0 ? fmtS(st.disp) : "– – –", scY = m.y + 8 + (m.h - 30) / 2;
      if (st.at >= 0) T(c, EAUX[st.at].l.join(" "), m.x + 16, m.y + 19, {size:12, color:"#2c4a33", align:"left", weight:800});
      T(c, dv, m.x + m.w - 62, scY + (st.at >= 0 ? 7 : 1), {size:L.mob ? 21 : 24, color:"#13233a", mono:true, weight:600, align:"right"});
      T(c, "mS/cm", m.x + m.w - 14, scY + (st.at >= 0 ? 8 : 2), {size:12, color:"#13233a", align:"right"});
      T(c, "CONDUCTIMÈTRE", m.x + m.w / 2, m.y + m.h - 11, {size:12, color:"#cfe0f2", weight:800});
      /* valeurs */
      var cur = st.at >= 0 ? st.at : -1, sd = sig(6), tap = 0.5;
      ro.set(0, cur >= 0 ? EAUX[cur].n.split(" (")[0] : "sonde hors de l'eau");
      ro.set(1, cur >= 0 ? (stable ? fmtS(sig(cur)) + " mS/cm" : "mesure…") : "—");
      var outEl = dl.el.parentNode.querySelector("output"); if (outEl) outEl.innerHTML = "÷ " + F(Math.pow(10, dl.value), dl.value >= 2 ? 0 : 1);
      var rat = cur >= 0 ? sig(cur) / tap : NaN;
      ro.set(2, cur < 0 || !stable ? "—" : Math.abs(Math.log10(rat)) < .02 ? "la même" : rat >= 1 ? "× " + F(rat, rat >= 10 ? 0 : 1) : "÷ " + F(1 / rat, 1 / rat >= 10 ? 0 : 1));
      nt.set((cur >= 0 ? "<b>" + EAUX[cur].n + "</b> : " + EAUX[cur].ions + (/…$/.test(EAUX[cur].ions) ? " " : ". ") : "Plonge la sonde dans un bécher. ") + "Eau de mer diluée " + F(Math.pow(10, dl.value), dl.value >= 2 ? 0 : 1) + " fois : σ = 50 ÷ " + F(Math.pow(10, dl.value), dl.value >= 2 ? 0 : 1) + " = " + fmtS(sd) + " mS/cm" + (Math.abs(Math.log10(sd / tap)) < .15 ? ", comme l'eau du robinet." : ".") + " De l'eau distillée à l'eau de mer : 0,002 → 50 mS/cm (soit 5 S/m), × 25 000.", "");
    });
    lp.play();
  }
});
})();
