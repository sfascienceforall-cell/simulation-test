/* Biologie BA1 · chapitre 2 : cellule, organites et techniques d'observation */

SFA.sim({
  id:"ub-c02-microscopie", ch:"c02", tag:"Observation · classique",
  titre:"Échelles, grossissement et résolution",
  resume:"Regarde un vrai tissu à travers l'oculaire : le grossissement agrandit, mais seule la résolution 0,61·λ/NA révèle les détails.",
  but:"Choisis la technique, λ, l'ouverture numérique et le grossissement, puis glisse dans le champ pour te déplacer dans le tissu. Le profil d'intensité de deux billes voisines montre si elles sont séparées (critère de Rayleigh).",
  aRetenir:"Résolution optique : d ≈ 0,61·λ / NA (≈ 0,2-0,3 µm en lumière visible). Le grossissement ne crée pas de détails : au-delà de la résolution, c'est du « grossissement vide ». Taille sur l'image = taille réelle × grossissement. La microscopie électronique (λ d'électron très petite) résout la fraction de nanomètre à quelques nm en biologie.",
  piege:"Résolution ≠ grossissement. Un ribosome (≈ 25 nm) ne se voit pas en microscopie optique, même à ×10 000 : il se voit en microscopie électronique à transmission.",
  build:function(k,S){
    var P=S.draw.palette, B=S.bio, c=k.canvas(580);
    var mode=k.seg("Technique",[["opt","Optique (λ, NA)"],["tem","Électronique à transmission"]],"opt");
    var lam=k.slider("Longueur d'onde λ",400,700,10,550,"nm");
    var na=k.slider("Ouverture numérique NA",0.1,1.4,0.05,0.65,"");
    var G=k.select("Grossissement",[[40,"× 40"],[100,"× 100"],[400,"× 400"],[1000,"× 1 000"],[10000,"× 10 000"],[50000,"× 50 000"]],400);
    var ro=k.readouts(["Résolution d","Champ observé (diamètre)","Mitochondrie (1 µm) sur l'image","Billes voisines séparées ?"]);
    var nt=k.note("","");
    var cx=3, cy=5.2, fw=50, drag=null, off=document.createElement("canvas"), oc=off.getContext("2d"), sep=250, t=0;
    function h(i,j,s){ var x=Math.sin(i*127.1+j*311.7+s*74.7)*43758.5453; return x-Math.floor(x); }
    var DEF=[function(){ sep=[180,200,230,260][Math.floor(Math.random()*4)]; return {id:1,txt:"au microscope optique, sépare les deux billes distantes de "+sep+" nm (règle λ et NA)"}; },
      function(){ return {id:2,txt:"fais apparaître les ribosomes (25 nm) le long du réticulum"}; },
      function(){ return {id:3,txt:"grossissement minimal pour qu'une mitochondrie (1 µm) mesure au moins 5 mm sur l'image"}; }];
    function res(){ return mode.value==="opt"?0.61*lam.value/na.value:0.5; }
    var df=B.defi(k,function(n){ return DEF[n%3](); },function(d){ var dd=res(), g=+G.value;
      if(d.id===1) return {ok:mode.value==="opt"&&dd<=sep};
      if(d.id===2) return {ok:dd<=12&&25e-3*(2*Rp/fw)>=1.5};
      return {ok:g===10000}; });
    var Rp=100;
    k.button("Recentrer",function(){ cx=3; cy=5.2; });
    c.pointer(function(tp,p){ if(tp==="down") drag=Math.hypot(p.x-drag0.x,p.y-drag0.y)<Rp?{x:p.x,y:p.y}:null;
      else if(tp==="drag"&&drag){ var um=fw/(2*Rp); cx-=(p.x-drag.x)*um; cy-=(p.y-drag.y)*um; drag={x:p.x,y:p.y}; }
      else if(tp==="up") drag=null; });
    var drag0={x:0,y:0};
    function specimen(ctx,R,tem){
      /* coordonnées : µm, centre du champ (cx,cy), échelle R/(fw/2) px/µm */
      var s=R/(fw/2), cell=25, i0=Math.floor((cx-fw/2)/cell)-1, i1=Math.floor((cx+fw/2)/cell)+1, j0=Math.floor((cy-fw/2)/cell)-1, j1=Math.floor((cy+fw/2)/cell)+1;
      function X(x){ return R+(x-cx)*s; } function Y(y){ return R+(y-cy)*s; }
      ctx.fillStyle=tem?"#c9c9c9":"#f3dbe6"; ctx.fillRect(0,0,2*R,2*R);
      for(var i=i0;i<=i1;i++) for(var j=j0;j<=j1;j++){
        if(Math.abs(i)>14||Math.abs(j)>14) continue;
        var ox=i*cell+(i||j?(h(i,j,1)-.5)*3:0), oy=j*cell+(i||j?(h(i,j,2)-.5)*3:0);
        /* membrane plasmique */
        ctx.strokeStyle=tem?"#555":"#c27aa0"; ctx.lineWidth=Math.max(.6,0.008*s); ctx.beginPath(); ctx.rect(X(ox-cell/2+.3),Y(oy-cell/2+.3),(cell-.6)*s,(cell-.6)*s); ctx.stroke();
        /* noyau + nucléole */
        ctx.fillStyle=tem?"#8d8d8d":"#7c5aa8"; ctx.beginPath(); ctx.arc(X(ox-3),Y(oy-2),4.2*s,0,6.2832); ctx.fill();
        ctx.fillStyle=tem?"#5a5a5a":"#4b2f7a"; ctx.beginPath(); ctx.arc(X(ox-2.2),Y(oy-1.4),1.1*s,0,6.2832); ctx.fill();
        if(s>3){ ctx.strokeStyle=tem?"#6b6b6b":"#6a4b98"; ctx.lineWidth=Math.max(.5,.01*s); ctx.beginPath(); ctx.arc(X(ox-3),Y(oy-2),4.2*s,0,6.2832); ctx.stroke(); }
        /* mitochondries (1 µm × 0,45 µm) avec crêtes */
        for(var m=0;m<14;m++){ var mx=ox+(h(i,j,10+m)-.5)*20, my=oy+(h(i,j,40+m)-.5)*20; if(Math.hypot(mx-ox+3,my-oy+2)<5.2) continue; var a=h(i,j,70+m)*3.14;
          ctx.save(); ctx.translate(X(mx),Y(my)); ctx.rotate(a); ctx.fillStyle=tem?"#9a9a9a":"#c8577a"; ctx.beginPath(); ctx.ellipse(0,0,.5*s,.22*s,0,0,6.2832); ctx.fill();
          if(s>20){ ctx.strokeStyle=tem?"#4a4a4a":"#8e2f52"; ctx.lineWidth=Math.max(.5,.012*s); ctx.beginPath(); for(var q=-3;q<=3;q++){ ctx.moveTo(q*.12*s,-.2*s); ctx.lineTo(q*.12*s,(q%2?.05:-.02)*s); } ctx.stroke(); }
          ctx.restore(); }
        /* réticulum rugueux : citernes + ribosomes de 25 nm */
        for(var r=0;r<3;r++){ var ry=oy+5+r*.35, rx0=ox+1, rx1=ox+8; ctx.strokeStyle=tem?"#6f6f6f":"#b06b97"; ctx.lineWidth=Math.max(.4,.03*s); ctx.beginPath(); ctx.moveTo(X(rx0),Y(ry)); ctx.lineTo(X(rx1),Y(ry)); ctx.stroke();
          if(.025*s>=.6){ ctx.fillStyle=tem?"#2b2b2b":"#7a3d6a"; for(var x=rx0;x<rx1;x+=.06){ if(X(x)<-5||X(x)>2*R+5) continue; ctx.beginPath(); ctx.arc(X(x),Y(ry-.05),.0125*s,0,6.2832); ctx.fill(); } } }
      }
      /* virus (100 nm) dans la cellule centrale et paire de billes fluorescentes */
      ctx.fillStyle=tem?"#3a3a3a":"#5b2d6b"; for(var v=0;v<9;v++){ ctx.beginPath(); ctx.arc(X(3.55+(v%3)*.13+.004*Math.sin(t+v)),Y(4.62+Math.floor(v/3)*.13),.05*s,0,6.2832); ctx.fill(); }
      ctx.fillStyle=tem?"#111":"#1d6b3a"; [-sep/2000,sep/2000].forEach(function(d){ ctx.beginPath(); ctx.arc(X(3+d),Y(5.17),Math.max(.6,.02*s),0,6.2832); ctx.fill(); });
    }
    function frame(dt){
      t+=dt; var ctx=c.ctx, W=c.W, L=B.split(c,.58), D=L.d, tem=mode.value==="tem", g=+G.value, d=res();
      var target=20000/g; fw+=(target-fw)*Math.min(1,dt*4+(dt===0?1:0));
      c.clear(); B.bg(c,"#f6f8fb","#e9eef5");
      Rp=Math.min(D.w*.36,(D.h-70)/2); var fx=D.x+(L.wide?D.w/2:W*.42), fy=D.y+44+Rp; drag0={x:fx,y:fy};
      var dpr=window.devicePixelRatio||1, sz=Math.ceil(2*Rp*dpr); if(off.width!==sz){ off.width=sz; off.height=sz; }
      oc.setTransform(dpr,0,0,dpr,0,0); oc.clearRect(0,0,2*Rp,2*Rp); specimen(oc,Rp,tem);
      var sig=Math.min(40,0.34*d*(2*Rp/(fw*1000)));
      ctx.save(); ctx.beginPath(); ctx.arc(fx,fy,Rp,0,6.2832); ctx.clip(); ctx.filter=sig>0.3?"blur("+sig.toFixed(2)+"px)":"none"; ctx.drawImage(off,fx-Rp,fy-Rp,2*Rp,2*Rp); ctx.filter="none";
      var vg=ctx.createRadialGradient(fx,fy,Rp*.7,fx,fy,Rp); vg.addColorStop(0,"rgba(0,0,0,0)"); vg.addColorStop(1,"rgba(0,0,0,.35)"); ctx.fillStyle=vg; ctx.fillRect(fx-Rp,fy-Rp,2*Rp,2*Rp); ctx.restore();
      ctx.save(); ctx.lineWidth=7; ctx.strokeStyle="#1e2a3a"; ctx.beginPath(); ctx.arc(fx,fy,Rp+3,0,6.2832); ctx.stroke(); ctx.restore();
      /* barre d'échelle */
      var um=fw*.25, e=Math.pow(10,Math.floor(Math.log10(um))), nice=um/e>=5?5*e:um/e>=2?2*e:e, bl=nice/fw*2*Rp;
      S.draw.line(c,fx-bl/2,fy+Rp-18,fx+bl/2,fy+Rp-18,"#fff",4); S.draw.text(c,nice>=1?S.fmt(nice,1)+" µm":S.fmt(nice*1000,0)+" nm",fx,fy+Rp-30,{size:10.5,color:"#fff",halo:"rgba(0,0,0,.6)"});
      /* légende à droite */
      var lx=fx+Rp+16, ly=fy-Rp+10, lw=W-lx-6;
      if(lw>70){ [["noyau",tem?"#8d8d8d":"#7c5aa8","8 µm"],["mitochondrie",tem?"#9a9a9a":"#c8577a","1 µm"],["virus",tem?"#3a3a3a":"#5b2d6b","100 nm"],["ribosome",tem?"#2b2b2b":"#7a3d6a","25 nm"],["2 billes",tem?"#111":"#1d6b3a",sep+" nm"]].forEach(function(o,i){
          B.ball(c,lx+6,ly+i*30,5,o[1]); S.draw.text(c,o[0],lx+16,ly+i*30-5,{size:10,color:P.ink,align:"left"}); S.draw.text(c,o[2],lx+16,ly+i*30+8,{size:9.5,color:P.grey,align:"left"}); }); }
      S.draw.text(c,(tem?"MET":"optique")+" × "+S.fmt(g,0)+" · glisse pour te déplacer",fx,fy+Rp+16,{size:10,color:P.grey});
      /* profil d'intensité des deux billes */
      var Rg=Math.max(1.7*sep,3.2*d), sg=Math.max(d/0.61*0.21,Rg/120);
      var ax=B.axes(c,L.g,{frame:true,t:24,b:36,l:40,x0:-Rg,x1:Rg,y0:0,y1:1.25,stepX:Rg>800?500:Rg>300?100:Rg>60?20:2,stepY:.25,xl:"position (nm)",yl:"intensité"});
      function I1(x,x0){ var u=(x-x0)/sg; return Math.exp(-u*u/2); }
      function I(x){ return I1(x,-sep/2)+I1(x,sep/2); }
      var mx=0; for(var x=-Rg;x<=Rg;x+=Rg/200) mx=Math.max(mx,I(x));
      S.draw.fn(c,ax,function(x){ return I1(x,-sep/2)/mx; },"#9aa6b6",1.2,[4,3]); S.draw.fn(c,ax,function(x){ return I1(x,sep/2)/mx; },"#9aa6b6",1.2,[4,3]);
      S.draw.fn(c,ax,function(x){ return I(x)/mx; },P.green,2.6);
      var dip=1-I(0)/mx, ok=sep>=d;
      S.draw.text(c,ok?"creux de "+S.fmt(dip*100,0)+" % : deux taches distinctes":"une seule tache : non résolues",ax.X(0),ax.T+8,{size:10.5,color:ok?P.green:P.red,halo:true});
      S.draw.line(c,ax.X(-d/2),ax.B-6,ax.X(d/2),ax.B-6,P.red,2.5); S.draw.text(c,"d = "+(d<10?S.fmt(d,1):S.fmt(d,0))+" nm",ax.X(d/2)+4,ax.B-14,{size:9.5,color:P.red,align:"left",halo:true});
      var dd=df.banner(c,13);
      ro.set(0,d<10?S.fmt(d,2)+" nm":S.fmt(d,0)+" nm"); ro.set(1,target>=1?S.fmt(target,target<10?1:0)+" µm":S.fmt(target*1000,0)+" nm"); ro.set(2,S.fmt(g/1000,g<1000?2:0)+" mm"); ro.set(3,(ok?"oui":"non")+" ("+sep+" nm)");
      nt.set((dd&&dd.ok?"<b>Défi réussi.</b> ":"")+(g>=10000&&!tem&&d>100?"Grossissement vide : l'image est plus grande, mais pas plus nette (d = "+S.fmt(d,0)+" nm). ":"")+"Flou calculé à partir de d (tache d'Airy assimilée à une gaussienne). Champ = 20 mm / grossissement. MET : 0,5 nm indicatif pour des coupes biologiques (limité par la préparation, pas par λ). Le tissu est schématique, mais ses dimensions sont à l'échelle.",dd&&dd.ok?"ok":(g>=10000&&!tem&&d>100)?"warn":"ok");
    }
    k.draw(function(){ frame(0); });
    var lp=k.loop(function(dt){ frame(dt); }); lp.play();
  }
});

/* refonte vague 7 (29/12/2026) : la cellule coupée en deux grandit à l'échelle ; le soluté diffuse vraiment dedans (solution exacte de la sphère), seul puis dans 64 petites cellules de même volume */
(function(){
var D = BIOX, PI = Math.PI, FR = [0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8, 10, 15, 20, 30, 40, 60], MARK = [[1, "bactérie"], [12, "hépatocyte"], [60, "ovocyte"]];
/* concentration relative à la distance x·a du centre d'une sphère de rayon a plongée dans un milieu constant ; tau = D·t/a² */
function conc(x, tau){ if (tau <= 0) return x >= 1 ? 1 : 0; if (tau < 0.012){ var z = (1 - x) / (2 * Math.sqrt(tau)); return Math.min(1, erfc(z) / Math.max(x, 0.02)); } var s = 0, n, e; for (n = 1; n < 40; n++){ e = Math.exp(-n * n * PI * PI * tau); if (e < 1e-7) break; s += (n % 2 ? -1 : 1) * e * (x < 1e-3 ? 1 : Math.sin(n * PI * x) / (n * PI * x)); } return D.clamp(1 + 2 * s, 0, 1); }
function erfc(z){ var t = 1 / (1 + 0.3275911 * z); return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z); }
function mel(a, b, u){ var p = a, q = b; return "rgb(" + [0, 1, 2].map(function(i){ return Math.round(p[i] + (q[i] - p[i]) * u); }).join(",") + ")"; }
var VID = [238, 243, 248], PLEIN = [38, 132, 190];
SFA.sim({
  id:"ub-c02-surface-volume", ch:"c02", tag:"Taille cellulaire",
  titre:"Rapport surface/volume : pourquoi les cellules sont petites",
  resume:"Une cellule grandit : son volume augmente plus vite que sa surface, et son centre se retrouve loin de tout. Découpe-la en 64 : même volume, mais tout est servi.",
  but:"Tire le bord de la cellule (ou le curseur) pour la faire grandir, découpe-la en 8 ou en 64 petites cellules de même volume total, ajoute des microvillosités. Clique dans la cellule pour relancer la diffusion et compare les temps.",
  aRetenir:"Sphère : S = 4πr², V = 4/3·πr³, S/V = 3/r. Doubler r divise S/V par 2 mais multiplie le temps de diffusion par 4 (t ≈ r²/6D). À volume donné, la sphère a la plus petite surface ; les microvillosités multiplient la surface d'échange sans changer beaucoup le volume.",
  piege:"Une grande cellule n'est pas « impossible » : elle compense (cytoplasme en mouvement, multinucléation, forme aplatie ou allongée, repliements membranaires).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), GE = {}, st = {T: 0, t: 0, F: 20, z: 20, y1: 0.9, n: 1, un: 1, u2: 0, drag: null, tr: []};
    var r = k.slider("Rayon de la cellule sphérique", 0.5, 60, 0.5, 10, "µm", function(){ stop(); st.t = 0; });
    var np = k.seg("Même volume total, en", [[1, "1 cellule"], [8, "8 cellules"], [64, "64 cellules"]], 1, function(){ stop(); st.t = 0; });
    var mv = k.slider("Facteur de microvillosités (surface ×)", 1, 30, 1, 1, "", function(){ stop(); });
    var Df = k.slider("Coefficient de diffusion D", 10, 1000, 10, 100, "µm²/s", function(){ stop(); st.t = 0; });
    var gr = k.seg("Graphique", [["sv", "S/V selon le rayon"], ["t", "Concentration au centre"]], "sv", function(){ stop(); });
    k.button("Rejouer la diffusion", function(){ stop(); st.t = 0; gr.set("t"); }, true);
    var demo = D.demo(k, prep), ro = k.readouts(["Surface S (totale)", "Volume V (total)", "S/V", "S/V du cube de même volume", "Temps de diffusion t = r²/6D"]), nt = D.note(k);
    function stop(){ st.drag = null; if (demo.on){ demo.stop(); st.duo = 0; st.F = cadre(r.value); } }
    function cadre(v){ for (var i = 0; i < FR.length; i++) if (v <= FR[i] * 1.0001) return FR[i]; return 60; }
    function prep(){ r.set(5); np.set(1); mv.set(1); Df.set(100); gr.set("sv"); st.F = st.z = 20; st.t = 0; st.tr = []; st.un = 1; st.n = 1; st.u2 = 0; st.y1 = 0.9; drive(0); }
    /* ---- démo : la taille, le temps, le découpage, les replis ---- */
    var TA = 4.5, TB = 7.2, TP = 9.6, TG = 13.4, TC = 16.2, TQ = 19.7, TD = 22.5, TR = 25, TF = 28.6;
    function drive(t){
      if (t < TB){ np.set(1); mv.set(1); gr.set("sv"); r.set(t < TA ? Math.min(19.9, Math.floor(10 * D.lerp(5, 20, D.e(t, 0.7, TA)) + 1e-9) / 10) : 20); st.t = 0; st.duo = 0; st.F = 20; }
      else if (t < TC){ np.set(1); gr.set("t"); r.set(20); st.duo = Math.min(D.e(t, TB, TB + 0.6), 1 - D.e(t, TC - 0.4, TC)); st.t = t < TP ? D.lerp(0, 1 / 24, D.u(t, 7.7, TP)) : D.lerp(1 / 24, 2 / 3, D.keys(t, [[11.3, 0], [12.2, 0.2], [TG, 1]])); }
      else if (t < TD){ np.set(64); gr.set("sv"); r.set(20); st.duo = 0; st.t = D.lerp(0, 1 / 24, D.u(t, 18.2, TQ)); }
      else { np.set(1); gr.set("sv"); r.set(10); st.F = 10; st.duo = 0; mv.set(1 + Math.floor(19 * D.e(t, 23.4, TR) + 1e-9)); st.t = 0.0001 + D.lerp(0, 0.4, D.u(t, TR, 28.4)); }
      return t > TF; }
    function temps(rs){ return rs * rs / (6 * Df.value); }
    function dms(v){ return v < 0.00000995 ? 4 : v < 0.0000995 ? 3 : 2; }
    function ms(v){ return v < 0.000995 ? D.fx(v * 1000, dms(v)) + " ms" : v < 0.00995 ? D.fx(v * 1000, 1) + " ms" : v < 0.9995 ? D.fx(v * 1000, 0) + " ms" : D.fx(v, 2) + " s"; }
    D.ptr(c, V, function(ty, p){ var g = GE.g, onE = false, inC = false, inG = D.inBox(GE.plot, p, 4); if (g && np.value == 1){ var d = Math.hypot(p.x - g.x, p.y - g.y); onE = Math.abs(d - g.R) < 15; inC = d < g.R; }
      if (ty === "move"){ c.cv.style.cursor = onE ? "ew-resize" : inC ? "pointer" : inG ? "ew-resize" : "default"; return; }
      if (ty === "down"){ if (onE){ stop(); st.drag = {k: "r", d: Math.hypot(p.x - g.x, p.y - g.y) - g.R}; } else if (inG){ stop(); st.drag = {k: "g"}; } else if (D.inBox(GE.sc, p)){ stop(); st.t = 0; } }
      if (ty !== "up" && st.drag){ if (st.drag.k === "r"){ var v = (Math.hypot(p.x - g.x, p.y - g.y) - st.drag.d) / g.s; r.set(Math.round(D.clamp(v, 0.5, Math.min(60, st.F * 1.15)) * 2) / 2); st.t = 0; } else if (gr.value === "sv") r.set(Math.round(D.clamp(GE.ax.ix(p.x), 0.5, Math.min(60, GE.ax.ix(GE.ax.R))) * 2) / 2); else st.t = Math.max(0, GE.ax.ix(p.x)); }
      if (ty === "up"){ st.drag = null; } });
    /* ---- une cellule coupée en deux : dôme extérieur en bas, face de coupe tournée vers nous ---- */
    var TI = 0.88, MI = [[0.52, -0.5, 0.5], [-0.6, 0.32, 1.2], [0.3, 0.6, 2.4], [-0.35, -0.66, 0.2], [0.72, -0.26, 1.7], [-0.72, -0.2, 0.9], [0.05, 0.78, 0.1], [0.2, -0.78, 2.9], [-0.42, 0.68, 2.1], [0.6, 0.56, 0.8], [-0.08, -0.6, 1.4], [-0.8, 0.02, 2.2]];
    function cellule(ctx, x, y, R, rs, tau, o){ var i, a, dk = D.dk(ctx), m0 = dk ? "#a9793c" : "#d9b06a", px = R / rs; o = o || {};
      if (o.mv > 1) villi(ctx, x, y, R, px, o.mv, m0);
      /* dôme */
      ctx.beginPath(); ctx.arc(x, y, R, 0, PI); ctx.ellipse(x, y, R, R * TI, 0, PI, 2 * PI); ctx.closePath(); ctx.fillStyle = D.rad(ctx, x - R * 0.3, y + R * 0.2, R * 0.2, R * 1.15, [[0, D.shade(m0, 0.35)], [0.6, m0], [1, D.shade(m0, -0.38)]]); ctx.fill();
      /* face de coupe */
      ctx.save(); ctx.translate(x, y); ctx.scale(1, TI); var ri = Math.max(0.3, R - Math.max(1.6, R * 0.028)), G = ctx.createRadialGradient(0, 0, 0, 0, 0, ri), ns = o.ns || 14; for (i = 0; i <= ns; i++) G.addColorStop(i / ns, mel(VID, PLEIN, 0.94 * conc(i / ns, tau))); D.disc(ctx, 0, 0, R, D.shade(m0, 0.52)); D.disc(ctx, 0, 0, ri + Math.max(0.5, R * 0.006), D.shade(m0, -0.25)); D.disc(ctx, 0, 0, ri, G);
      if (!o.petit){ if (rs >= 2.6){ /* noyau : environ 6 µm, moins dans une petite cellule */ var rn = Math.min(3, rs * 0.42) * px, nx = -rs * 0.12 * px, ny = -rs * 0.06 * px, nl = Math.min(12, Math.round(3 + rs * 0.55)); ctx.save(); ctx.globalAlpha *= 0.92; ctx.fillStyle = D.rad(ctx, nx - rn * 0.3, ny - rn * 0.3, rn * 0.1, rn, [[0, "#b9a5de"], [0.75, "#8d74c0"], [1, "#6a50a4"]]); ctx.beginPath(); ctx.arc(nx, ny, rn, 0, 7); ctx.fill(); ctx.strokeStyle = "#54408a"; ctx.lineWidth = Math.max(1, 0.12 * px); ctx.stroke(); D.disc(ctx, nx + rn * 0.28, ny + rn * 0.2, rn * 0.24, "#54408a"); ctx.restore();
          for (i = 0; i < nl; i++){ var q = MI[i], w = Math.min(1.3 * px, R * 0.17), h = w * 0.42, qx = q[0] * R * 0.97, qy = q[1] * R * 0.97; ctx.save(); ctx.translate(qx, qy); ctx.rotate(q[2] + 0.12 * Math.sin(st.T * 0.8 + i)); ctx.fillStyle = "#c4573f"; D.rr(ctx, -w / 2 - 0.5, -h / 2 - 0.5, w + 1, h + 1, h / 2); ctx.fill(); if (h > 3.4){ ctx.fillStyle = "#f0b39e"; D.rr(ctx, -w / 2 + 1, -h / 2 + 1, w - 2, h - 2, h / 2); ctx.fill(); ctx.strokeStyle = "#c4573f"; ctx.lineWidth = Math.max(0.8, h * 0.1); ctx.beginPath(); for (a = 1; a < 5; a++){ var X = -w / 2 + w * a / 5; ctx.moveTo(X, (a % 2 ? -1 : 1) * (h / 2 - 1)); ctx.lineTo(X, (a % 2 ? 1 : -1) * h * 0.08); } ctx.stroke(); } ctx.restore(); } }
        else { /* bactérie : ADN replié sans noyau, ribosomes */ ctx.strokeStyle = "#6a50a4"; ctx.lineWidth = Math.max(1.2, R * 0.022); ctx.beginPath(); for (i = 0; i <= 90; i++){ a = i / 90 * 2 * PI; var ra = R * (0.3 + 0.14 * Math.sin(5 * a + 0.4) + 0.05 * Math.sin(11 * a)); ctx.lineTo(ra * Math.cos(a) * 1.15, ra * Math.sin(a)); } ctx.stroke(); for (i = 0; i < 46; i++){ a = i * 2.39996; var rb = R * (0.5 + 0.42 * Math.sqrt((i + 0.5) / 46)); D.disc(ctx, rb * Math.cos(a), rb * Math.sin(a), Math.max(1, Math.min(3, 0.0125 * px)), "#7b6a52"); } } }
      ctx.restore(); }
    /* microvillosités : 1 µm de long, 0,1 µm de diamètre, d'autant plus serrées que la surface augmente */
    function villi(ctx, x, y, R, px, f, col){ var L = D.clamp(px, 3, 16), es = Math.max(2.3, px / Math.sqrt((f - 1) / 0.314)), n = Math.round(2 * PI * R / es), i, a, C, N; ctx.save(); ctx.lineCap = "round"; [[D.shade(col, -0.3), Math.max(1.5, 0.14 * px)], [D.shade(col, 0.25), Math.max(0.8, 0.07 * px)]].forEach(function(z){ ctx.strokeStyle = z[0]; ctx.lineWidth = z[1]; ctx.beginPath(); for (i = 0; i < n; i++){ a = i / n * 2 * PI; C = Math.cos(a); N = Math.sin(a) * (Math.sin(a) < 0 ? TI : 1); ctx.moveTo(x + C * (R - 1), y + N * (R - 1)); ctx.lineTo(x + C * (R + L), y + N * (R + L)); } ctx.stroke(); }); ctx.restore(); }
    /* molécules du soluté dehors : elles dérivent ; à l'intérieur, c'est la couleur qui compte */
var HZ = D.rng(77), PZ = []; for (var iz = 0; iz < 95; iz++) PZ.push([HZ(), HZ(), HZ(), HZ()]);
    function solute(ctx, x0, y0, w, h, F, B){ PZ.forEach(function(q, i){ var T = st.T * 0.55, x = x0 + 5 + ((q[0] + 0.05 * Math.sin(T * (1 + q[2]) + i) + 0.02 * Math.sin(T * 2.7 + i * 3) + 1) % 1) * (w - 10), y = y0 + 5 + ((q[1] + 0.06 * Math.cos(T * (1.2 + q[3]) + i * 2) + 0.02 * Math.sin(T * 3.1 + i) + 1) % 1) * (h - 10); if (F.some(function(z){ return Math.hypot(x - z[0], y - z[1]) < z[2] + 4; }) || B.some(function(b){ return x > b[0] - 5 && x < b[2] + 5 && y > b[1] - 5 && y < b[3] + 5; })) return; D.ball(ctx, x, y, 3.1, "#2684be", 1); }); }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), n = +np.value, t = demo.on ? demo.t : -1, R0 = r.value, rs = R0 / Math.cbrt(n), f = mv.value, S1 = n * 4 * PI * rs * rs * f, Vo = 4 / 3 * PI * R0 * R0 * R0, sv = 3 / rs * f, td = temps(rs), i, big, sm, ha = D.halo(ctx);
      if (!st.drag && !demo.on) st.F = n > 1 ? R0 : cadre(R0); var e = 1 - Math.exp(-dt / 0.22); st.z = dt ? Math.exp(D.lerp(Math.log(st.z), Math.log(st.F), e)) : st.z; if (n === 1 && !demo.on) st.z = Math.max(st.z, R0 / 1.12); st.u2 = D.clamp(st.u2 + (n > 1 ? dt : -dt) / 0.9, 0, 1); if (n > 1) st.n = n; if (st.un !== n){ st.un = n; }
      if (!demo.on){ st.t += dt * td * 0.42; if (st.t > td * 2.6 && !st.drag) st.t = 0; }
      /* ---- bandeau ---- */
      if (demo.on){ var H = D.at(t, [[0, "Pourquoi des cellules si petites ?", ["la plupart mesurent de 1 à 100 µm"]], [1.6, "La cellule grandit : r × 4", ["de 5 à 20 µm de rayon"]], [TA, "Surface × 16, volume × 64", ["S/V tombe de 0,60 à 0,15 µm^{−1}"], "R"], [TB, "Le centre est-il servi ?", ["une petite molécule entre par diffusion", "un soluté entre par diffusion"]], [TP, "Petite cellule : 42 ms", ["r = 5 µm : son centre est à 62 % du dehors"], "G"], [11.3, "La grande attend encore", ["même molécule, mais 4 fois plus loin"]], [TG, "Grande cellule : 667 ms", ["rayon × 4 : temps × 16 (t = r²/6D)"], "R"], [TC, "On la découpe en 64", ["même volume total, r = 5 µm chacune"]], [TQ, "Surface × 4, centre en 42 ms", ["S/V remonte de 0,15 à 0,60 µm^{−1}"], "G"], [TD, "Une autre cellule, r = 10 µm", ["sa membrane se plisse : microvillosités de 1 µm"]], [TR, "Surface × 20, presque même volume", ["S/V : 0,30 → 6,0 µm^{−1} si toute la surface est plissée", "S/V : de 0,30 à 6,0 µm^{−1}"], "G"]]);
        big = [[H[1], H[3] === "G" ? D.GREEN : H[3] === "R" ? D.RED : D.INK]]; sm = H[2]; }
      else { big = [["S/V = " + D.sg(sv, 2) + " µm^{−1}", D.BLUE]]; sm = [(n > 1 ? n + " cellules de rayon " : "r = ") + D.tr(rs, 3) + " µm" + (f > 1 ? ", surface × " + f : "") + " : centre à 62 % en " + ms(td), (n > 1 ? n + " × r = " : "r = ") + D.tr(rs, 3) + " µm : centre en " + ms(td)]; }
      D.head(ctx, W, big, sm, null);
      /* ---- scène ---- */
      var X0 = 10, w = W - 20, Y1 = 90, H1 = 322, Y2 = 420, H2 = 190; D.card(ctx, X0, Y1, w, H1); D.card(ctx, X0, Y2, w, H2); GE.sc = [X0, Y1, X0 + w, Y1 + H1];
      var u2 = D.ease(st.u2), duo = st.duo || 0, Rm = Math.min(116, w * 0.36) * (1 - (mob ? 0.2 : 0.13) * u2) * (1 - (mob ? 0.17 : 0) * duo), s = Rm / st.z, cx = W / 2 - duo * (mob ? 52 : 66), cy = Y1 + H1 / 2 + 2 + (mob ? 12 : 0) * u2, Rp = R0 * s, FX = [];
      GE.g = {x: cx, y: cy, R: Rp, s: s};
      if (duo > 0.01){ var xd = D.lerp(W + 50, W - 30 - 5 * s * 1.25, duo), yd = cy + 34; FX.push([xd, yd, 5 * s]); }
      if (u2 < 1) FX.push([cx, cy, Rp + (f > 1 ? D.clamp(s, 3, 16) : 0)]);
      var P3 = []; if (u2 > 0){ var m = Math.round(Math.cbrt(st.n)), rq = R0 / m, ec = 2 * rq * 1.06, ya = 0.33 + 0.12 * Math.sin(st.T * 0.45), a, b; for (i = 0; i < st.n; i++){ var v = [(i % m - (m - 1) / 2) * ec, (Math.floor(i / m) % m - (m - 1) / 2) * ec, (Math.floor(i / m / m) - (m - 1) / 2) * ec]; v = D.rx(D.ry(v, ya), 0.22); var pf = 1 / (1 - v[2] / (R0 * 11)); P3.push([cx + v[0] * u2 * s * pf, cy + v[1] * u2 * s * pf, v[2], rq * s * pf]); } P3.sort(function(p, q){ return p[2] - q[2]; }); P3.forEach(function(q){ FX.push([q[0], q[1], q[3]]); }); }
      D.clip(ctx, X0 + 1, Y1 + 1, w - 2, H1 - 2, 12, function(){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "#13263a" : "#f3f8fc"; ctx.fillRect(X0, Y1, w, H1); solute(ctx, X0, Y1, w, H1, FX, [[X0, Y1, X0 + w, Y1 + 32], [X0, Y1 + 30, X0 + 78, Y1 + 56], [X0 + w - 90, Y1 + 30, X0 + w, Y1 + 56], [X0, Y1 + H1 - 40, X0 + 110, Y1 + H1], [X0 + w - 120, Y1 + H1 - 40, X0 + w, Y1 + H1]].concat(duo > 0.3 ? [[cx - 42, cy - Rp * TI - 24, cx + 42, cy - Rp * TI], [xd - 40, yd - 5 * s - 24, xd + 40, yd]] : u2 < 0.02 ? [[cx + Rp, cy - 12, cx + Rp + 105, cy + 12], [cx - 46, cy - Rp * TI - 42, cx + 46, cy - Rp * TI]] : []));
        if (u2 < 1){ ctx.save(); ctx.globalAlpha *= 1 - D.u(u2, 0.3, 0.62); D.shadow2(ctx, cx, cy + Rp * 1.02, Rp * 0.8, 9); cellule(ctx, cx, cy, Rp, R0, Df.value * st.t / (R0 * R0), {mv: f}); ctx.restore(); }
        if (duo > 0.01) cellule(ctx, xd, yd, 5 * s, 5, Df.value * st.t / 25, {});
        if (u2 > 0){ var tp2 = Df.value * st.t / (rq * rq), al = D.u(u2, 0.3, 0.62); P3.forEach(function(q){ ctx.save(); ctx.globalAlpha *= al; cellule(ctx, q[0], q[1], q[3], rq, tp2, {petit: st.n > 8, ns: st.n > 8 ? 7 : 12, mv: f}); if (st.n > 8 && rq >= 1.5){ D.ball(ctx, q[0] - q[3] * 0.1, q[1] - q[3] * 0.06, q[3] * 0.36, "#8d74c0"); } var om = D.clamp(0.16 - 0.2 * q[2] / R0 * 0.8, 0, 0.36); if (om > 0.02){ ctx.globalAlpha *= om; D.disc(ctx, q[0], q[1], q[3], dk ? "#0d1421" : "#dfe8f1"); } ctx.restore(); }); }
        /* rayon et poignée */
        if (u2 < 0.02 && !duo){ var ga = 0.32 + 0.16 * Math.sin(st.T * 3); D.line(ctx, [[cx, cy], [cx + Rp, cy]], "#13233a", 1.8, [5, 3]); ctx.save(); ctx.globalAlpha *= demo.on ? 0 : ga; D.disc(ctx, cx + Rp, cy, 14, "#e08a1e"); ctx.restore(); if (!demo.on) D.dot(ctx, cx + Rp, cy, "#c06f10", 7); } }); });
      /* textes de la scène : bandes libres en haut et en bas */
      var ps = mob ? 13.5 : 15, cS = D.GREEN, dcm = function(x){ return x < 9.995 ? 2 : x < 999.5 ? 0 : 0; }, m0 = demo.on && t < TB;
      var tait = demo.on && t >= TC && t < TQ; D.T(ctx, tait ? "S = ?" : "S = " + D.fx(S1, dcm(S1)) + " µm²", 24, Y1 + 19, {s: ps, w: 800, c: cS, a: "left", halo: ha}); D.T(ctx, "V = " + D.fx(Vo, dcm(Vo)) + " µm³", W - 24, Y1 + 19, {s: ps, w: 800, c: D.OTX, a: "right", halo: ha});
      if (demo.on && t >= TA && t < TB){ D.tag(ctx, "× 16", 24, Y1 + 42, {s: ps, a: "left", c: cS}); D.tag(ctx, "× 64", W - 24, Y1 + 42, {s: ps, a: "right", c: D.OTX}); }
      if (demo.on && t >= TQ && t < TD){ D.tag(ctx, "× 4", 24, Y1 + 42, {s: ps, a: "left", c: cS}); D.tag(ctx, "inchangé", W - 24, Y1 + 42, {s: ps, a: "right", c: D.OTX}); }
      if (demo.on && t >= TR){ D.tag(ctx, "× 20", 24, Y1 + 42, {s: ps, a: "left", c: cS}); }
      /* barre d'échelle */
      var bL = D.nice(58 / s), bp = bL * s; if (bp > 84){ bL /= 2; bp /= 2; } D.line(ctx, [[24, Y1 + H1 - 14], [24 + bp, Y1 + H1 - 14]], D.INK, 3); D.T(ctx, D.sg(bL, bL === 0.25 || bL === 2.5 || bL === 25 ? 2 : 1) + " µm", 24, Y1 + H1 - 28, {s: 13.5, w: 700, a: "left", halo: ha});
      var tr0 = "r = " + D.tr(R0, 1) + " µm", wr = D.tw(ctx, tr0, ps, 800), haut = demo.on && t < TB || !(wr < 0.72 * Rp) && cx + Rp + 34 + wr > W - 16, din = !haut && wr < 0.72 * Rp;
      if (duo > 0.93){ D.T(ctx, "r = 20 µm", cx, cy - Rp * TI - 13, {s: ps, w: 800, halo: ha}); D.T(ctx, "r = 5 µm", xd, yd - 5 * s - 13, {s: ps, w: 800, halo: ha}); }
      else if (u2 < 0.02 && !(duo > 0.02)) (din ? D.raw : function(c0, fn){ fn(); })(ctx, function(){ D.T(ctx, tr0, haut ? cx : din ? cx + Rp * 0.6 : cx + Rp + 18 + (f > 1 ? 12 : 0), haut ? cy - Rp * TI - 13 - (f > 1 ? D.clamp(s, 3, 16) : 0) : din ? cy + 16 : cy, {s: ps, w: 800, a: haut || din ? "center" : "left", halo: din ? "#ffffff" : ha, c: din ? "#13233a" : D.INK}) });
      if (!demo.on || t >= TB && t < TD && !(t >= TC && t < 18.2)){ var lt = demo.on || st.t < 1 ? D.fx(st.t * 1000, !demo.on && td < 0.000995 ? dms(td) : st.t < 0.00995 ? 1 : 0) + " ms" : D.fx(st.t, 2) + " s"; chrono(ctx, W - 24, Y1 + H1 - 21, lt, ps); }
      /* ---- graphique ---- */
      if (gr.value === "sv") gSV(ctx, W, Y2, H2, mob, dt, tait ? 3 / R0 : sv, tait ? R0 : rs, f, tait ? 1 : n); else gT(ctx, W, Y2, H2, mob, rs, td, n);
      V.end();
      ro.set(0, tait ? "?" : D.fx(S1, dcm(S1)) + " µm²"); ro.set(1, D.fx(Vo, dcm(Vo)) + " µm³"); ro.set(2, tait ? "?" : D.sg(sv, 3) + " µm⁻¹"); ro.set(3, D.sg(6 / Math.cbrt(Vo), 3) + " µm⁻¹"); ro.set(4, tait ? "?" : ms(td));
      nt("Le bleu montre la concentration du soluté, calculée dans une sphère dont le bord reste à la concentration du dehors ; la membrane ne freine pas et la cellule ne consomme rien. À t = r²/6D, le centre est à 62 % de la concentration du dehors : on le dit « servi ». La cellule est à l'échelle de la barre ; noyau d'environ 6 µm. À volume égal, un cube a 24 % de surface en plus qu'une sphère." + (n > 1 ? " On suppose que le liquide circule entre les petites cellules." : "") + (rs < 0.2 ? " <b>Ces cellules seraient à la limite des plus petites bactéries connues.</b>" : ""), ""); }
    D.shadow2 = D.shadow2 || function(ctx, x, y, a, b){ ctx.save(); ctx.translate(x, y); ctx.scale(1, b / a); ctx.fillStyle = D.rad(ctx, 0, 0, 0, a, [[0, "rgba(15,27,45,.28)"], [1, "rgba(15,27,45,0)"]]); ctx.beginPath(); ctx.arc(0, 0, a, 0, 7); ctx.fill(); ctx.restore(); };
    function chrono(ctx, x, y, t, s){ var w = D.tw(ctx, t, s, 800) + 34; D.raw(ctx, function(){ D.rr(ctx, x - w, y - 13, w, 26, 7); ctx.fillStyle = "#1c2b26"; ctx.fill(); ctx.strokeStyle = "#8ff0b4"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x - w + 14, y + 0.5, 5.6, 0, 7); ctx.moveTo(x - w + 14, y + 0.5); ctx.lineTo(x - w + 14, y - 3); ctx.stroke(); D.T(ctx, t, x - 8, y + 0.5, {s: s, w: 800, c: "#a6f0c0", a: "right"}); }); }
    /* S/V selon r */
    function gSV(ctx, W, Y, H, mob, dt, sv, rs, f, n){ var x1 = st.F * 1.5 > 60 ? 66 : st.F * 1.5, yb = Math.max(18 / st.F, sv > 18 / st.F ? sv * 1.2 : 0); if (!st.drag) st.y1 = dt ? Math.exp(D.lerp(Math.log(st.y1), Math.log(yb), 1 - Math.exp(-dt / 0.2)))  : st.y1; if (sv > st.y1 / 1.15 && !st.drag) st.y1 = sv * 1.15; st.x1 = st.x1 == null || !dt ? x1 : Math.exp(D.lerp(Math.log(st.x1), Math.log(x1), 1 - Math.exp(-dt / 0.2)));
      var y1 = st.y1, sx = D.nice(st.x1 / 4.2), sy = D.nice(y1 / 3.4), xt = [], yt = [], i, v, lim = 1 - 64 / (W - 100), d1 = Math.max(0, -Math.floor(Math.log10(sx) + 1e-9)), d2 = Math.max(0, -Math.floor(Math.log10(sy) + 1e-9)); for (i = 0; i * sx <= st.x1 * 1.0001; i++) xt.push([i * sx, i * sx > st.x1 * lim ? null : i ? D.fx(i * sx, d1) : "0"]); for (i = 0; i * sy <= y1 * 1.0001; i++) yt.push([i * sy, i ? D.fx(i * sy, d2) : "0"]);
      var L = 24 + Math.max(34, D.tw(ctx, yt[yt.length - 1][1], 12.2, 600) + 14), a = D.plot(ctx, {L: L, R: W - 26, T: Y + 34, B: Y + H - 26, x0: 0, x1: st.x1, y0: 0, y1: y1, xt: xt, yt: yt}), ha = D.halo(ctx), P = [], Q = [], x; GE.ax = a; GE.plot = [a.L, a.T, a.R, a.B];
      D.T(ctx, "S/V (µm^{−1})", 24, Y + 17, {s: 14, w: 800, a: "left"}); D.T(ctx, "r (µm)", a.R, a.B + 12, {s: 13.5, w: 800, a: "right"});
      function cv(m, lim){ var P = []; for (i = 0; i <= 160; i++){ x = 3 * m / y1 + (st.x1 - 3 * m / y1) * i / 160; if (x > lim) break; P.push([a.X(x), a.Y(3 * m / x)]); } return P; }
      D.line(ctx, cv(1, 1e9), D.BLUE, 2.6); if (f > 1) D.line(ctx, cv(f, 1e9), D.GREEN, 2.6);
      /* étiquettes : première place libre, loin des courbes et du point */
      var X = a.X(rs), Yp = a.Y(sv), OB = [[X - 9, Yp - 9, X + 9, Yp + 9]]; [1, f].forEach(function(m){ cv(m, 1e9).forEach(function(q){ OB.push([q[0] - 2, q[1] - 2, q[0] + 2, q[1] + 2]); }); });
      function pose(t, C, o){ var L = D.tw(ctx, t, o.s, 800), b0 = null, bc = 1e9; C.forEach(function(q, i){ var x0 = q[2] === "right" ? q[0] - L : q[0], b = [x0 - 3, q[1] - o.s * 0.55, x0 + L + 3, q[1] + o.s * 0.5], c = i * 0.2; if (b[0] < a.L + 2 || b[2] > a.R + 2 || b[1] < a.T - 4 || b[3] > a.B - 2) c += 1000; OB.forEach(function(z){ if (Math.min(b[2], z[2]) > Math.max(b[0], z[0]) && Math.min(b[3], z[3]) > Math.max(b[1], z[1])) c += z[4] ? 300 : 4; }); if (c < bc){ bc = c; b0 = [q, b]; } }); b0[1].push(1); OB.push(b0[1]); D.T(ctx, t, b0[0][0], b0[0][1], {s: o.s, w: 800, c: o.c, a: b0[0][2], halo: ha}); }
      MARK.forEach(function(q){ if (q[0] < st.x1 * 0.93 && q[0] > st.x1 * 0.045) D.line(ctx, [[a.X(q[0]), a.B], [a.X(q[0]), a.T + 6]], "#aab6c6", 1.2, [3, 4]); });
      if (n > 1){ var rb = r.value; if (rb <= st.x1){ D.line(ctx, [[a.X(rb), a.Y(3 / rb)], [a.X(rs), a.Y(sv)]], D.MUT, 1.4, [4, 4]); D.disc(ctx, a.X(rb), a.Y(Math.min(y1, 3 / rb)), 4, D.MUT); } }
      D.dot(ctx, X, Yp, D.RED, 6.5); pose(D.sg(sv, 2), [[X + 12, Yp - 14, "left"], [X + 14, Yp, "left"], [X - 12, Yp + 15, "right"], [X + 12, Yp + 17, "left"], [X - 13, Yp, "right"], [X - 12, Yp - 15, "right"], [X + 14, Yp - 26, "left"]], {s: 15, c: D.RED});
      MARK.forEach(function(q){ if (q[0] < st.x1 * 0.93 && q[0] > st.x1 * 0.045){ var x = a.X(q[0]), C = []; [a.T + 10, a.T + 30, a.T + 52, a.T + 74, a.B - 14].forEach(function(y){ C.push([x + 6, y, "left"], [x - 6, y, "right"]); }); pose(q[1], C, {s: 13, c: D.MUT}); } });
      if (f > 1) D.T(ctx, "surface × " + f, a.R, Y + 17, {s: 13.5, w: 800, a: "right", c: D.GREEN}); else D.T(ctx, "S/V = 3/r", a.R, Y + 17, {s: 13.5, w: 800, a: "right", c: D.BLUE}); }
    /* concentration au centre selon t */
    function gT(ctx, W, Y, H, mob, rs, td, n){ var duo = demo.on, tm = duo ? 0.8 : td * 2.6, ud = tm > 1 ? 1 : 1000, sx = D.nice(tm * ud / 4.4), xt = [], i, lim = 1 - 60 / (W - 96), dx = Math.max(0, -Math.floor(Math.log10(sx) + 1e-9)); for (i = 0; i * sx <= tm * ud * 1.0001; i++) xt.push([i * sx / ud, i * sx > tm * ud * lim ? null : i ? D.fx(i * sx, dx) : "0"]);
      var a = D.plot(ctx, {L: 70, R: W - 26, T: Y + 34, B: Y + H - 26, x0: 0, x1: tm, y0: 0, y1: 1.08, xt: xt, yt: [[0, "0 %"], [0.5, "50 %"], [1, "100 %"]]}), ha = D.halo(ctx); GE.ax = a; GE.plot = [a.L, a.T, a.R, a.B];
      D.T(ctx, mob ? "concentration au centre" : "concentration au centre (% du dehors)", 24, Y + 17, {s: 14, w: 800, a: "left"}); D.T(ctx, ud === 1 ? "t (s)" : "t (ms)", a.R, a.B + 12, {s: 13.5, w: 800, a: "right"});
      function cb(ra, col, lim){ var P = [], i, x; for (i = 0; i <= 150; i++){ x = tm * i / 150; if (x > lim) x = lim; P.push([a.X(x), a.Y(conc(0, Df.value * x / (ra * ra)))]); if (x >= lim) break; } D.line(ctx, P, col, 2.8); return P[P.length - 1]; }
      D.line(ctx, [[a.L, a.Y(0.617)], [a.R, a.Y(0.617)]], "#8a97aa", 1.5, [4, 4]); var t62 = mob ? "servi : 62 %" : "centre servi : 62 %";
      if (duo){ var p1 = cb(5, D.GREEN, st.t), p2 = cb(20, D.RED, st.t); [[5, D.GREEN, "42 ms"], [20, D.RED, "667 ms"]].forEach(function(q){ var tq = q[0] * q[0] / 600; if (st.t >= tq * 0.999){ var X = a.X(tq); D.line(ctx, [[X, a.B], [X, a.Y(0.617)]], q[1], 1.4, [3, 3]); D.disc(ctx, X, a.Y(0.617), 4, q[1]); D.T(ctx, q[2], X + (q[0] === 5 ? 9 : -9), a.Y(0.617) + (q[0] === 5 ? 15 : -13), {s: 14, w: 800, c: q[1], a: q[0] === 5 ? "left" : "right", halo: ha}); } }); if (a.X(st.t) > a.L + 13){ D.dot(ctx, p1[0], p1[1], D.GREEN, 5.5); D.dot(ctx, p2[0], p2[1], D.RED, 5.5); } D.T(ctx, t62, a.X(0.085), a.Y(0.617) - 11, {s: 13.5, w: 800, c: D.INK, a: "left", halo: ha}); if (st.t > 0.1) D.T(ctx, "r = 5 µm", a.X(0.2), a.Y(1) + 15, {s: 14, w: 800, c: D.GREEN, a: "left", halo: ha}); if (st.t > 0.3) D.T(ctx, "r = 20 µm", a.X(2 / 3) - 7, a.B - 11, {s: 14, w: 800, c: D.RED, a: "right", halo: ha}); }
      else { var PO = D.poser(ctx, [a.L, a.T - 8, a.R + 2, a.B]), p = cb(rs, D.BLUE, Math.min(st.t, tm)), X = a.X(td), F = [], i; ctx.save(); ctx.globalAlpha *= 0.28; cb(rs, D.BLUE, 1e9); ctx.restore(); for (i = 0; i <= 60; i++) F.push([a.X(tm * i / 60), a.Y(conc(0, Df.value * tm * i / 60 / (rs * rs)))]); PO.line(F, 3); PO.dot(p[0], p[1], 9); PO.line([[X, a.B], [X, a.Y(0.617)]], 3); if (n > 1){ ctx.save(); ctx.globalAlpha *= 0.7; cb(r.value, D.MUT, 1e9); ctx.restore(); F = []; for (i = 0; i <= 40; i++) F.push([a.X(tm * i / 40), a.Y(conc(0, Df.value * tm * i / 40 / (r.value * r.value)))]); PO.line(F, 2.5); }
        D.line(ctx, [[X, a.B], [X, a.Y(0.617)]], D.BLUE, 1.4, [3, 3]); D.disc(ctx, X, a.Y(0.617), 4, D.BLUE); if (p[0] > a.L + 13) D.dot(ctx, p[0], p[1], D.BLUE, 6); PO.line([[a.L, a.Y(0.617)], [a.R, a.Y(0.617)]], 2); PO.put("r²/6D = " + ms(td), [[X + 11, a.Y(0.617) + 16], [X + 11, a.Y(0.617) + 28]], {s: 14, c: D.BLUE}); PO.put(t62, [[a.R - 4, a.Y(0.617) - 10, "right"], [a.R - 4, a.Y(0.617) + 12, "right"], [a.R - 4, a.Y(0.617) + 26, "right"], [a.R - 4, a.Y(0.32), "right"]], {s: 13.5, c: D.INK}); if (n > 1) PO.put(mob ? "1 cellule" : "une seule cellule", (function(){ var yc = a.Y(conc(0, Df.value * tm / (r.value * r.value))), C = []; [[-10, a.R - 4], [-14, a.R - 4], [-18, a.R - 4], [12, a.R - 4], [16, a.R - 4], [-22, a.R - 4], [-10, a.R - 30], [-16, a.R - 30], [-30, a.R - 4]].forEach(function(q){ C.push([q[1], Math.min(yc, a.B) + q[0], "right"]); }); C.push([X + 8, a.B - 13], [X + 8, a.B - 17], [X + 20, a.B - 17]); return C; })(), {s: 13, c: D.MUT}); } }
    prep(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; prep(); } } render(dt); }).play();
  }
});
})();

SFA.sim({
  id:"ub-c02-centrifugation", ch:"c02", tag:"Technique · fractionnement",
  titre:"Centrifugation différentielle : qui sédimente à quelle vitesse ?",
  resume:"Fais tourner le rotor, regarde les organites descendre dans le tube et enchaîne les centrifugations pour purifier les mitochondries.",
  but:"Choisis l'accélération et la durée (curseur ou trait vertical du graphique), lance la centrifugation, puis garde le surnageant pour une nouvelle étape. Modèle de Stokes dans du saccharose 0,25 M (ρ = 1,03 g/mL, η = 2,0 mPa·s), tube de 6 cm.",
  aRetenir:"Vitesse de sédimentation (Stokes) : v = 2r²(ρ<sub>p</sub> − ρ<sub>m</sub>)·a / 9η, avec a = RCF × 9,81. Elle croît avec le carré du rayon : noyaux d'abord (≈ 1 000 g), puis mitochondries (≈ 10 000-20 000 g), puis microsomes (≈ 100 000 g), enfin ribosomes (> 100 000 g, plusieurs heures). Chaque étape garde le SURNAGEANT pour l'étape suivante ; le surnageant final contient le cytosol.",
  piege:"Une seule centrifugation ne purifie pas : un culot contient tout ce qui a eu le temps de descendre, y compris une partie des particules plus petites parties du bas du tube (ici les lysosomes avec les mitochondries). Le modèle suppose des particules sphériques isolées et une accélération constante dans le tube.",
  build:function(k,S){
    var P=S.draw.palette, B=S.bio, c=k.canvas(600);
    var g=k.select("Accélération relative (RCF)",[[1000,"1 000 g"],[5000,"5 000 g"],[10000,"10 000 g"],[20000,"20 000 g"],[100000,"100 000 g"],[150000,"150 000 g"]],1000);
    var tm=k.slider("Durée",0.5,60,0.5,5,"min");
    var ro=k.readouts(["Culot (dernière centrifugation)","Pureté en mitochondries","Rendement en mitochondries","Étape"]);
    var nt=k.note("","");
    var O=[["Noyaux",3,1.30,"#6236c4",7],["Mitochondries",0.4,1.19,"#c0321d",5],["Lysosomes",0.25,1.12,"#c26a0c",4],["Microsomes",0.05,1.15,"#0e7f96",3],["Ribosomes",0.0125,1.60,"#24775a",2]];
    var amt, pel, parts, run=null, step, ang=0, ax=null, drag=false, rnd=B.rng(21);
    function vcm(i){ var o=O[i], a=parseFloat(g.value)*9.81; return 2*Math.pow(o[1]*1e-6,2)*(o[2]*1000-1030)*a/(9*2.0e-3)*100*60; } /* cm/min */
    function fr(i,T){ return Math.min(1,vcm(i)*T/6); }
    function fill(){ parts=[]; O.forEach(function(o,i){ var n=Math.round(10*amt[i]); for(var q=0;q<n;q++) parts.push({i:i,z0:rnd(),x:rnd(),z:0}); }); parts.forEach(function(p){ p.z=p.z0; }); }
    function reset(){ amt=[1,1,1,1,1]; pel=null; step=1; run=null; fill(); }
    reset();
    k.button("▶ Centrifuger",function(){ if(run) return; pel=null; parts.forEach(function(p){ p.z0=rnd(); p.z=p.z0; }); run={u:0,T:tm.value,a:g.value}; },true);
    k.button("Garder le surnageant",function(){ if(!pel||run) return; amt=amt.map(function(a,i){ return a-pel[i]; }); pel=null; step++; fill(); });
    k.button("Recommencer (homogénat)",function(){ reset(); });
    var df=B.defi(k,function(n){ return [{id:1,txt:"obtiens un culot à au moins 75 % de mitochondries, en gardant 80 % d'entre elles"},{id:2,txt:"en une seule centrifugation, fais culotter tous les noyaux sans perdre plus de 5 % des mitochondries"},{id:3,txt:"fais sédimenter au moins la moitié des microsomes (ultracentrifugation)"}][n%3]; },
      function(d){ if(!pel) return {ok:false}; var tot=pel.reduce(function(a,b){ return a+b; },0);
        if(d.id===1) return {ok:pel[1]/tot>=0.75&&pel[1]>=0.8};
        if(d.id===2) return {ok:step===1&&pel[0]>=0.999&&pel[1]<=0.05};
        return {ok:pel[3]>=0.5}; });
    c.pointer(function(tp,p){ if(!ax) return; if(tp==="down") drag=ax.has(p,8);
      if((tp==="down"||tp==="drag")&&drag){ tm.set(Math.round(Math.max(0.5,Math.min(60,ax.ix(p.x)))*2)/2); k.redraw(); } if(tp==="up") drag=false; });
    function frame(dt){
      var ctx=c.ctx, W=c.W, L=B.split(c,.5), D=L.d;
      if(run){ run.u+=dt/2.6; var T=run.T; parts.forEach(function(p){ p.z=p.z0+vcm(p.i)*T/6*Math.min(1,run.u); });
        if(run.u>=1){ pel=amt.map(function(a,i){ return a*fr(i,T); }); run=null; } }
      ang+=dt*(run?Math.min(30,4+Math.log10(parseFloat(g.value))*5):0);
      c.clear(); B.bg(c,"#fbfdff","#eef3f9");
      var top=D.y+44, ry=top+(D.h-60)/2, rx=D.x+(L.wide?D.w*.3:W*.3), rr=Math.min(70,(D.h-70)/2,W*.2);
      /* rotor vu de dessus */
      ctx.save(); ctx.translate(rx,ry); var gr=ctx.createRadialGradient(-rr*.3,-rr*.3,4,0,0,rr); gr.addColorStop(0,"#eef1f5"); gr.addColorStop(1,"#a3adba"); ctx.fillStyle=gr; ctx.beginPath(); ctx.arc(0,0,rr,0,6.2832); ctx.fill(); ctx.strokeStyle="#7b8694"; ctx.lineWidth=2; ctx.stroke();
      ctx.rotate(ang); for(var q=0;q<6;q++){ ctx.save(); ctx.rotate(q*Math.PI/3); ctx.fillStyle=q===0?"#f6e7c8":"#dfe5ec"; ctx.strokeStyle="#7b8694"; ctx.lineWidth=1.3; ctx.beginPath(); ctx.arc(rr*.62,0,rr*.17,0,6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); }
      if(run){ ctx.strokeStyle="rgba(123,134,148,.35)"; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(0,0,rr*.85,-.8,0); ctx.stroke(); }
      ctx.fillStyle="#4b5563"; ctx.beginPath(); ctx.arc(0,0,rr*.12,0,6.2832); ctx.fill(); ctx.restore();
      S.draw.text(c,run?"rotor en marche : "+S.fmt(parseFloat(run.a),0)+" g":"rotor ("+S.fmt(parseFloat(g.value),0)+" g)",rx,ry+rr+14,{size:10.5,color:P.grey});
      S.draw.text(c,"étape "+step+(step>1?" : surnageant précédent":" : homogénat"),rx,ry+rr+30,{size:10.5,color:P.ink});
      /* tube agrandi */
      var tw=Math.min(64,W*.15), tx=D.x+(L.wide?D.w*.66:W*.62), ty0=top, th=D.y+D.h-top-26;
      function tube(){ ctx.beginPath(); ctx.moveTo(tx-tw/2,ty0); ctx.lineTo(tx-tw/2,ty0+th-tw/2); ctx.arc(tx,ty0+th-tw/2,tw/2,Math.PI,0,true); ctx.lineTo(tx+tw/2,ty0); }
      ctx.save(); tube();
      ctx.fillStyle="rgba(240,226,200,.55)"; ctx.fill(); ctx.save(); ctx.clip();
      var bot=ty0+th, pt=0; if(pel){ O.forEach(function(o,i){ var hh=pel[i]*9; if(hh<.5) return; ctx.fillStyle=o[3]; ctx.fillRect(tx-tw/2,bot-pt-hh,tw,hh); pt+=hh; }); }
      parts.forEach(function(p){ var z=Math.min(1,p.z); if(p.z>=1&&!run) return; var y=ty0+8+z*(th-14-pt), x=tx-tw/2+5+p.x*(tw-10); B.ball(c,x,y,O[p.i][4]*.75,O[p.i][3]); });
      ctx.restore(); tube(); ctx.strokeStyle="#7b8694"; ctx.lineWidth=2; ctx.stroke(); ctx.restore();
      S.draw.text(c,pel?"culot":"",tx,bot+10,{size:10,color:P.ink}); S.draw.text(c,"surnageant",tx+tw/2+6,ty0+14,{size:10,color:P.grey,align:"left"});
      if(tx-tw/2-rx-rr>44){ S.draw.line(c,tx-tw/2-8,ty0,tx-tw/2-8,bot,"#9aa6b6",1); S.draw.text(c,"6 cm",tx-tw/2-12,ty0+th/2,{size:9.5,color:P.grey,align:"right"}); }
      var lx=tx+tw/2+8; if(W-lx>80) O.forEach(function(o,i){ B.ball(c,lx+5,ty0+40+i*20,4.5,o[3]); S.draw.text(c,o[0]+(amt[i]<.995?" ("+S.fmt(amt[i]*100,0)+" %)":""),lx+13,ty0+40+i*20,{size:9.5,color:P.ink,align:"left"}); });
      /* graphique : fraction sédimentée en fonction du temps */
      ax=B.axes(c,L.g,{frame:true,t:24,b:36,l:40,x0:0,x1:60,y0:0,y1:100,stepX:10,stepY:25,xl:"durée (min)",yl:"% sédimenté à "+S.fmt(parseFloat(g.value),0)+" g"});
      O.forEach(function(o,i){ S.draw.fn(c,ax,function(T){ return 100*fr(i,T); },o[3],2.2); var y=100*fr(i,tm.value); S.draw.dot(c,ax.X(tm.value),ax.Y(y),4.5,o[3]); });
      S.draw.line(c,ax.X(tm.value),ax.T,ax.X(tm.value),ax.B,P.ink,1.4,[4,3]); S.draw.label(c,S.fmt(tm.value,1)+" min",Math.min(ax.R-26,ax.X(tm.value)+4),ax.T+8,{color:P.ink,align:"left",size:10});
      var d=df.banner(c,13);
      if(pel){ var tot=pel.reduce(function(a,b){ return a+b; },0), comp=O.map(function(o,i){ return [o[0],pel[i]/tot]; }).filter(function(x){ return x[1]>=0.01; }).map(function(x){ return x[0]+" "+S.fmt(x[1]*100,0)+" %"; });
        ro.set(0,tot>0.001?comp.join(" · "):"rien"); ro.set(1,tot>0.001?S.fmt(pel[1]/tot*100,0)+" %":"—"); ro.set(2,S.fmt(pel[1]*100,0)+" %"); }
      else { ro.set(0,run?"centrifugation…":"lance la centrifugation"); ro.set(1,"—"); ro.set(2,"—"); }
      ro.set(3,String(step));
      nt.set((d&&d.ok?"<b>Défi réussi.</b> ":"")+"Trait vertical du graphique = durée choisie (glisse-le). Une courbe atteint 100 % quand l'organite parcourt les 6 cm du tube en ce temps. Valeurs de l'exercice : noyau r = 3 µm, ρ = 1,30 ; mitochondrie 0,4 µm, 1,19 ; lysosome 0,25 µm, 1,12 ; microsome 50 nm, 1,15 ; ribosome 12,5 nm, 1,60 g/mL (ordres de grandeur). Chaque centrifugation repart d'un tube bien mélangé.",d&&d.ok?"ok":"ok");
    }
    k.draw(function(){ frame(0); });
    var lp=k.loop(function(dt){ frame(dt); }); lp.play();
  }
});

SFA.sim({
  id:"ub-c02-voie-secretion", ch:"c02", tag:"Endomembranes · niche",
  titre:"Voie de sécrétion : où va ma protéine ? (et si ça casse)",
  resume:"Suis une protéine du ribosome à sa destination et teste une mutation ou un inhibiteur.",
  but:"Choisis la protéine et une perturbation, puis avance étape par étape. Le trajet affiché s'arrête là où la protéine reste bloquée.",
  aRetenir:"Les protéines sécrétées, membranaires et lysosomales sont synthétisées sur le RE rugueux (peptide signal), puis Golgi (maturation, adressage), puis vésicules. Les protéines cytosoliques, mitochondriales et nucléaires sont synthétisées par des ribosomes libres ; les deux dernières sont importées après traduction grâce à un signal (présequence, signal de localisation nucléaire).",
  piege:"Une mutation du peptide signal d'une protéine sécrétée la laisse dans le cytosol (dégradée), pas dans le RE. L'absence de mannose-6-phosphate ne bloque pas l'enzyme lysosomale : elle est sécrétée par défaut.",
  build:function(k,S){
    var P=S.draw.palette, c=k.canvas(0,{ratio:.66});
    var prot=k.select("Protéine",[["sec","Hormone sécrétée (ex. insuline)"],["mem","Protéine de la membrane plasmique"],["lyso","Enzyme lysosomale"],["cyt","Enzyme cytosolique"],["mit","Protéine mitochondriale"],["nuc","Protéine nucléaire"]],"sec");
    var per=k.select("Perturbation",[["none","Aucune"],["bfa","Inhibiteur du transport RE → Golgi (brefeldine A)"],["sig","Mutation du signal d'adressage"],["m6p","Absence de l'étiquette mannose-6-phosphate"]],"none");
    var st=k.slider("Étape",0,4,1,0,"");
    var B=S.bio, an=0, tgt=0;
    var ro=k.readouts(["Compartiment actuel","Destination finale"]);
    var nt=k.note("","");
    var NODE={cyt:["Ribosome libre\net cytosol",0,0],rer:["RE rugueux",1,0],gol:["Golgi",2,0],ves:["Vésicule\nde sécrétion",3,0],ext:["Membrane /\nextérieur",4,0],end:["Endosome\ntardif",3,1],lys:["Lysosome",4,1],mit:["Mitochondrie",1,2],nuc:["Noyau",2,2],deg:["Protéasome\n(dégradation)",0,1]};
    var TXT={cyt:"Traduction : si un peptide signal du RE apparaît, le ribosome est amené sur le RE (cotraductionnel).",rer:"Translocation dans le RE rugueux ; repliement, glycosylation initiale.",gol:"Maturation dans le Golgi ; triage, ajout de mannose-6-phosphate pour les enzymes lysosomales.",ves:"Bourgeonnement de vésicules de sécrétion.",ext:"Exocytose (ou insertion dans la membrane).",end:"Fusion avec l'endosome tardif (pH plus acide).",lys:"Lysosome : hydrolases actives (pH ≈ 5).",mit:"Import post-traductionnel par les translocases des membranes mitochondriales.",nuc:"Entrée par les pores nucléaires (signal de localisation nucléaire).",deg:"Protéine mal adressée : ubiquitinée puis dégradée par le protéasome."};
    function route(){
      var p=prot.value, q=per.value, r;
      var base={sec:["cyt","rer","gol","ves","ext"],mem:["cyt","rer","gol","ves","ext"],lyso:["cyt","rer","gol","end","lys"],cyt:["cyt"],mit:["cyt","mit"],nuc:["cyt","nuc"]}[p].slice(), note="";
      var dest={sec:"sécrétée dans le milieu extracellulaire",mem:"insérée dans la membrane plasmique",lyso:"dans la lumière du lysosome",cyt:"reste dans le cytosol",mit:"importée dans la mitochondrie",nuc:"importée dans le noyau"}[p];
      if(q==="bfa" && (p==="sec"||p==="mem"||p==="lyso")){ base=["cyt","rer"]; dest="bloquée dans le RE (le Golgi se désorganise, le transport antérograde cesse)"; note="Conséquence : accumulation dans le RE, plus de sécrétion."; }
      else if(q==="sig" && p!=="cyt"){ base=["cyt","deg"]; dest="restée dans le cytosol puis dégradée (signal d'adressage absent)"; note="Sans signal, la protéine n'est pas adressée au bon compartiment."; }
      else if(q==="m6p" && p==="lyso"){ base=["cyt","rer","gol","ves","ext"]; dest="sécrétée hors de la cellule (voie par défaut) : le lysosome en manque"; note="Absence d'étiquette M6P : les enzymes lysosomales sont sécrétées ; les lysosomes se chargent de substrats non digérés (type maladie à inclusions)."; }
      else if(q!=="none"){ note="Cette perturbation n'affecte pas cette protéine : trajet inchangé."; }
      return {path:base,dest:dest,note:note};
    }

    var POS={cyt:[.12,.30],rer:[.30,.52],gol:[.50,.46],ves:[.66,.30],ext:[.92,.22],end:[.66,.66],lys:[.78,.74],mit:[.22,.78],nuc:[.40,.74],deg:[.10,.60]};
    var LAB={cyt:"Ribosome libre",rer:"RE rugueux",gol:"Golgi",ves:"Vésicule de sécrétion",ext:"Extérieur",end:"Endosome tardif",lys:"Lysosome",mit:"Mitochondrie",nuc:"Noyau",deg:"Protéasome"};
    var lastKey="";
    function P2(id){ return [POS[id][0]*c.W, POS[id][1]*c.H]; }
    function organelle(id,hot,done){
      var ctx=c.ctx,p=P2(id),u=Math.min(c.W,c.H*1.4)/560, col=hot?P.acc:(done?"#6d94dc":"#9aa6b6"), fillc=hot?"#dbe6fb":"#f4f7fb";
      ctx.save(); ctx.translate(p[0],p[1]); ctx.lineWidth=2; ctx.strokeStyle=col; ctx.fillStyle=fillc;
      if(id==="nuc"){ ctx.beginPath(); ctx.ellipse(0,0,52*u,38*u,0,0,7); ctx.fill(); ctx.stroke(); ctx.fillStyle=B.mix("#6236c4",.4); ctx.beginPath(); ctx.arc(8*u,2*u,11*u,0,7); ctx.fill(); }
      else if(id==="mit"){ ctx.beginPath(); S.draw.rrect(c,-38*u,-20*u,76*u,40*u,20*u); ctx.fillStyle=hot?"#fbd9d4":"#fbeeea"; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.strokeStyle=B.mix(P.red,.3); ctx.lineWidth=1.5; for(var q=-24;q<=24;q+=12){ ctx.moveTo(q*u,-14*u); ctx.lineTo(q*u,-2*u); ctx.moveTo((q+6)*u,14*u); ctx.lineTo((q+6)*u,2*u);} ctx.stroke(); }
      else if(id==="gol"){ for(var s=0;s<4;s++){ ctx.beginPath(); ctx.moveTo(-34*u,(-15+s*10)*u); ctx.quadraticCurveTo(0,(-24+s*10)*u,34*u,(-15+s*10)*u); ctx.lineWidth=5*u; ctx.strokeStyle=hot?P.acc:B.mix(P.amber,s*.1); ctx.lineCap="round"; ctx.stroke(); } }
      else if(id==="rer"){ for(var s2=0;s2<3;s2++){ ctx.beginPath(); ctx.moveTo(-44*u,(s2*12-12)*u); ctx.bezierCurveTo(-20*u,(s2*12-26)*u,20*u,(s2*12+2)*u,44*u,(s2*12-12)*u); ctx.lineWidth=5*u; ctx.strokeStyle=hot?P.acc:"#5b86c9"; ctx.stroke(); ctx.fillStyle=P.ink; for(var d=-36;d<=36;d+=12){ ctx.beginPath(); ctx.arc(d*u,(s2*12-12+(d*d/150)-4*(s2?0:0))*u-5*u,1.8*u,0,7); ctx.fill(); } } }
      else if(id==="ves"){ B.ball(c,0,0,13*u,hot?P.acc:P.amber); B.ball(c,-24*u,10*u,7*u,P.amber); B.ball(c,22*u,14*u,6*u,P.amber); }
      else if(id==="end"){ ctx.beginPath(); ctx.arc(0,0,14*u,0,7); ctx.fillStyle=hot?"#dbe6fb":"#e6f2ee"; ctx.fill(); ctx.stroke(); }
      else if(id==="lys"){ B.ball(c,0,0,18*u,hot?P.acc:P.green); S.draw.text(c,"pH 5",0,0,{size:9*u+3,color:"#fff"}); }
      else if(id==="deg"){ ctx.beginPath(); S.draw.rrect(c,-16*u,-12*u,32*u,24*u,6*u); ctx.fillStyle=hot?"#fbd9d4":"#f1f3f6"; ctx.fill(); ctx.strokeStyle=hot?P.red:"#9aa6b6"; ctx.stroke(); S.draw.text(c,"✂",0,0,{size:14*u+2,color:hot?P.red:P.grey}); }
      else if(id==="cyt"){ for(var r=0;r<3;r++) B.ball(c,(r-1)*11*u,(r%2)*7*u,6*u,hot?P.acc:"#7b8694"); }
      else if(id==="ext"){ ctx.setLineDash([4,4]); ctx.beginPath(); ctx.arc(8*u,0,22*u,0,7); ctx.stroke(); ctx.setLineDash([]); }
      ctx.restore();
      S.draw.label(c,LAB[id],Math.max(50,Math.min(c.W-50,p[0])),p[1]+(id==="nuc"?50:38)*u+ (id==="ext"?4:0),{size:Math.max(9.5,Math.min(11.5,c.W/60)),color:hot?P.acc:P.grey});
    }
    function frame(dt){
      var ctx=c.ctx, R=route(), W=c.W, H=c.H;
      st.el.max=Math.max(0,R.path.length-1); if(st.value>st.el.max) st.set(st.el.max);
      var key=prot.value+per.value; if(key!==lastKey){ lastKey=key; an=0; }
      tgt=st.value; an+=(tgt-an)*Math.min(1,dt*4.5); if(Math.abs(tgt-an)<.003) an=tgt;
      c.clear(); B.bg(c,"#fbfcfe","#eef3fa");
      /* cellule */
      ctx.save(); S.draw.rrect(c,10,8,W*.84,H-16,Math.min(70,H*.25)); ctx.fillStyle="#f7fbf6"; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle="#c7a96b"; ctx.stroke(); ctx.restore();
      S.draw.text(c,"cytosol",W*.16,H-26,{size:10,color:P.grey,italic:true});
      var cp=R.path.slice(0,Math.floor(an)+1);
      var i; for(i=0;i<R.path.length-1;i++){ var a=P2(R.path[i]), b=P2(R.path[i+1]), on=i<an; ctx.save(); ctx.setLineDash(on?[]:[5,5]); ctx.strokeStyle=on?P.acc:"#c3ccd8"; ctx.lineWidth=on?3:2; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.stroke(); ctx.restore(); }
      var on2={}; R.path.forEach(function(id,j){ on2[id]=j; });
      Object.keys(POS).forEach(function(id){ var j=on2[id]; organelle(id,j!==undefined&&Math.abs(j-an)<.5,j!==undefined&&j<an); });
      /* protéine mobile */
      var f=Math.min(Math.floor(an),R.path.length-1), g=Math.min(f+1,R.path.length-1), t=an-f, A=P2(R.path[f]), Bq=P2(R.path[g]);
      var px=A[0]+(Bq[0]-A[0])*t, py=A[1]+(Bq[1]-A[1])*t;
      B.glow? 0:0; S.draw.glow(c,px,py,26,P.red,.5); B.ball(c,px,py,7,P.red);
      var cur=R.path[st.value]; ro.set(0,LAB[cur]); ro.set(1,st.value===R.path.length-1?R.dest:"…");
      nt.set(TXT[cur]+(st.value===R.path.length-1&&R.note?" <b>"+R.note+"</b>":""),st.value===R.path.length-1&&R.note?"warn":"ok");
    }
    k.button("▶ Suivre la protéine",function(){ st.set(0); var s=0,m=route().path.length-1; (function go(){ if(!k._alive) return; if(s<m){ s++; st.set(s); setTimeout(go,850);} })(); },true);
    k.draw(function(){ frame(0); });
    var lp=k.loop(function(dt){ frame(dt); }); lp.play();
  }
});

/* BIO3D-BEGIN:s_c02_cellule.js */
(function(){
var P = function(S){ return S.draw.palette; };
/* --- moteur 3D maison (projection perspective, tri en profondeur, rotation à la souris) --- */
function hx(h){ var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function sh(h, f, a){ var q = hx(h); return "rgba(" + q.map(function(v){ return Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f); }).join(",") + "," + (a === undefined ? 1 : a) + ")"; }
function V3(c, S, o){
  o = o || {};
  var v = {yaw:o.yaw === undefined ? 0.5 : o.yaw, pit:o.pit === undefined ? 0.3 : o.pit, D:o.D || 8, sc:o.sc || 60, ox:0, oy:0, auto:o.auto !== false, q:[], moved:false}, last = null, d0 = null;
  c.pointer(function(t, p){
    if (t === "down"){ last = p; d0 = p; v.auto = false; v.moved = false; }
    else if (t === "drag" && last){ if (Math.abs(p.x - d0.x) + Math.abs(p.y - d0.y) > 5) v.moved = true; v.yaw += (p.x - last.x) * 0.01; v.pit = Math.max(-1.45, Math.min(1.45, v.pit + (p.y - last.y) * 0.01)); last = p; }
    else if (t === "up"){ last = null; if (!v.moved && v.onclick) v.onclick(p); }
  });
  v.P = function(x, y, z){
    var cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), cp = Math.cos(v.pit), sp = Math.sin(v.pit);
    var X = x * cy + z * sy, Z = -x * sy + z * cy, Y = y * cp - Z * sp; Z = y * sp + Z * cp;
    var f = v.D / (v.D - Z);
    return {x:c.W / 2 + v.ox + X * f * v.sc, y:c.H / 2 + v.oy - Y * f * v.sc, z:Z, f:f};
  };
  v.add = function(z, fn){ v.q.push([z, fn]); };
  v.flush = function(){ v.q.sort(function(a, b){ return a[0] - b[0]; }); for (var i = 0; i < v.q.length; i++) v.q[i][1](); v.q = []; };
  v.ball = function(x, y, z, r, col, al){
    var p = v.P(x, y, z), R = Math.max(1, r * p.f * v.sc);
    v.add(p.z, function(){
      var g = c.ctx.createRadialGradient(p.x - R * 0.35, p.y - R * 0.35, R * 0.1, p.x, p.y, R);
      g.addColorStop(0, sh(col, 0.55, al)); g.addColorStop(0.55, sh(col, 0, al)); g.addColorStop(1, sh(col, -0.4, al));
      c.ctx.fillStyle = g; c.ctx.beginPath(); c.ctx.arc(p.x, p.y, R, 0, 6.2832); c.ctx.fill();
    });
    p.R = R; return p;
  };
  v.seg = function(a, b, w, col, al, dash){
    var p = v.P(a[0], a[1], a[2]), q = v.P(b[0], b[1], b[2]);
    v.add((p.z + q.z) / 2 - 0.001, function(){
      var x = c.ctx; x.lineCap = "round"; x.strokeStyle = sh(col, 0, al); x.lineWidth = Math.max(1, w * (p.f + q.f) / 2 * v.sc);
      if (dash) x.setLineDash(dash);
      x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke();
      if (!dash && w * v.sc > 6){ x.strokeStyle = sh(col, 0.5, al); x.lineWidth = x.lineWidth * 0.35; x.beginPath(); x.moveTo(p.x - 1, p.y - 1); x.lineTo(q.x - 1, q.y - 1); x.stroke(); }
      if (dash) x.setLineDash([]);
    });
  };
  v.label = function(txt, x, y, z, col, size, bg){
    var p = v.P(x, y, z);
    v.add(p.z + 50, function(){ S.draw.text(c, txt, p.x, p.y, {size:size || 11, color:col || "#0f1b2d", weight:700, bg:bg}); });
  };
  v.spin = function(dt){ if (v.auto) v.yaw += dt * 0.35; };
  return v;
}

SFA.sim({
  id:"ub-c02-3d-cellule-organites", ch:"c02", tag:"Cellule · 3D",
  titre:"Visite en 3D d'une cellule eucaryote",
  resume:"Une cellule en coupe qui tourne : repère le noyau, les mitochondries, le RE, le Golgi… et suis une vésicule de sécrétion.",
  but:"Fais pivoter la cellule à la souris, clique sur un organite (ou choisis-le dans la liste) pour lire sa fonction et sa taille. Lance le mode quiz pour t'entraîner à les reconnaître.",
  aRetenir:"Le noyau (5 à 10 µm) contient l'ADN ; les mitochondries (≈ 1 à 2 µm) font l'ATP ; le RE rugueux (ribosomes) fabrique les protéines destinées à la sécrétion ou aux membranes ; l'appareil de Golgi les modifie, les trie et les emballe en vésicules ; les lysosomes (pH ≈ 5) digèrent. La voie de sécrétion : RE → vésicule → Golgi (cis → trans) → vésicule → membrane plasmique (exocytose).",
  piege:"Le Golgi n'est pas un « RE de plus » : c'est un empilement de saccules aplatis, avec un côté d'entrée (cis, vers le RE) et un côté de sortie (trans). Et la mitochondrie n'est pas un sac de ribosomes : elle a sa membrane interne en crêtes et son propre ADN circulaire. Les proportions sont schématiques : une vraie cellule contient des centaines de mitochondries.",
  build:function(k,S){
    var c = k.canvas(380), pal = P(S), v = V3(c, S, {yaw:0.5, pit:0.35, D:10, sc:62});
    var sel = "noyau";
    var info = k.note("Clique sur un organite.", "ok");
    var memb = k.toggle("Membrane plasmique (grillage)", true);
    var sec = k.toggle("Animer la voie de sécrétion", true);
    var ro = k.readouts(["Organite", "Taille typique", "Rôle"]);
    var quiz = {on:false, target:null, ok:0, tot:0};
    var O = {
      noyau:{n:"Noyau", col:"#1e3f8f", size:"5 à 10 µm", role:"ADN, transcription", txt:"Noyau : enveloppe double percée de pores, chromatine, nucléole (fabrique les sous-unités des ribosomes). Il contient l'ADN et on y fait la transcription."},
      mito:{n:"Mitochondrie", col:"#b42318", size:"1 à 2 µm", role:"ATP (respiration)", txt:"Mitochondries : double membrane, crêtes de la membrane interne (chaîne respiratoire, ATP synthase), matrice (cycle de Krebs), ADN propre : héritage de l'endosymbiose."},
      re:{n:"Réticulum endoplasmique", col:"#0e7490", size:"réseau (plusieurs µm)", role:"Synthèse protéique / lipides", txt:"RE : réseau de saccules continu avec l'enveloppe nucléaire. Rugueux (ribosomes) : protéines sécrétées et membranaires ; lisse : lipides, détoxication, stockage du Ca²⁺."},
      golgi:{n:"Appareil de Golgi", col:"#B45309", size:"1 à 3 µm (piles)", role:"Modification, tri", txt:"Golgi : pile de saccules aplatis, face cis (réception depuis le RE) et face trans (expédition). Glycosylation, tri, empaquetage en vésicules."},
      lyso:{n:"Lysosome", col:"#8a6d00", size:"0,1 à 1 µm", role:"Digestion (pH ≈ 5)", txt:"Lysosomes : vésicules acides (pH ≈ 5) pleines d'hydrolases ; digèrent les macromolécules, les organites usés et ce qui est phagocyté."},
      ves:{n:"Vésicule de sécrétion", col:"#5B21B6", size:"50 à 200 nm", role:"Transport vers la membrane", txt:"Vésicules : bourgeonnent d'un compartiment et fusionnent avec le suivant (RE → Golgi → membrane plasmique : exocytose)."}
    };
    var items = [["noyau","Noyau"],["mito","Mitochondries"],["re","Réticulum"],["golgi","Golgi"],["lyso","Lysosomes"],["ves","Vésicules"]];
    var s1 = k.select("Organite à étudier", items, "noyau", function(x){ sel = x; upd(); });
    var mit = [[1.2,-0.9,1.0,0.5],[1.4,0.9,-0.4,2.3],[-1.0,-1.2,-1.2,1.0],[0.2,1.5,1.2,3.6],[-1.5,0.5,1.0,0.2]];
    var lys = [[0.6,-1.6,0.2],[-1.8,-0.2,-0.5],[1.7,0.1,1.2],[-0.6,1.6,-1.4]];
    var tt = 0, pick = [];
    function upd(){
      var o = O[sel]; info.set(o.txt, "ok"); ro.set(0, o.n); ro.set(1, o.size); ro.set(2, o.role);
    }
    function hi(id){ return sel === id; }
    function colr(id, base){ return hi(id) ? "#f4c542" : base; }
    function ring(cx, cy, cz, r, plane, col, w, al, N){
      for (var i = 0; i < N; i++){
        var a = i / N * 6.2832, b = (i + 1) / N * 6.2832, p, q;
        if (plane === 0){ p = [cx + r * Math.cos(a), cy + r * Math.sin(a), cz]; q = [cx + r * Math.cos(b), cy + r * Math.sin(b), cz]; }
        else if (plane === 1){ p = [cx + r * Math.cos(a), cy, cz + r * Math.sin(a)]; q = [cx + r * Math.cos(b), cy, cz + r * Math.sin(b)]; }
        else { p = [cx, cy + r * Math.cos(a), cz + r * Math.sin(a)]; q = [cx, cy + r * Math.cos(b), cz + r * Math.sin(b)]; }
        v.seg(p, q, w, col, al);
      }
    }
    function mitoDraw(m, i){
      var a = [m[0] - 0.35 * Math.cos(m[3]), m[1], m[2] - 0.35 * Math.sin(m[3])], b = [m[0] + 0.35 * Math.cos(m[3]), m[1], m[2] + 0.35 * Math.sin(m[3])];
      v.seg(a, b, 0.34, colr("mito", "#b42318"), 1);
      v.seg(a, b, 0.2, colr("mito", "#e08a80"), 1);
      for (var j = -2; j <= 2; j++){ var f = j / 2 * 0.28; var cx = m[0] + f * Math.cos(m[3]), cz = m[2] + f * Math.sin(m[3]); v.seg([cx, m[1] - 0.12, cz], [cx, m[1] + 0.12, cz], 0.05, "#7a1a12", 0.85); }
      var p = v.P(m[0], m[1], m[2]); pick.push(["mito", p.x, p.y, 28 * p.f]);
    }
    function R(){
      c.clear(); pick = [];
      var Rc = 2.5;
      if (memb.value){
        var latY = [-1.6, -0.8, 0, 0.8, 1.6];
        latY.forEach(function(y){ ring(0, y, 0, Math.sqrt(Rc * Rc - y * y), 1, "#16a34a", 0.022, 0.3, 30); });
        for (i = 0; i < 6; i++){ var ph = i / 6 * 3.1416; for (j = 0; j < 30; j++){ var a = j / 30 * 6.2832, b = (j + 1) / 30 * 6.2832; v.seg([Rc * Math.cos(a) * Math.cos(ph), Rc * Math.sin(a), Rc * Math.cos(a) * Math.sin(ph)], [Rc * Math.cos(b) * Math.cos(ph), Rc * Math.sin(b), Rc * Math.cos(b) * Math.sin(ph)], 0.022, "#16a34a", 0.3); } }
      }
      /* noyau + nucléole + pores */
      var np = v.ball(-0.5, 0.15, 0, 0.95, colr("noyau", "#3b5fc0"), 0.55); pick.push(["noyau", np.x, np.y, np.R]);
      v.ball(-0.35, 0.3, 0.2, 0.3, colr("noyau", "#0f2a66"));
      /* mitochondries */
      mit.forEach(mitoDraw);
      /* RE : feuillets autour du noyau */
      for (var i = 0; i < 4; i++){
        var rr = 1.15 + i * 0.13, w0 = i * 0.9 + 0.3;
        for (var j = 0; j < 14; j++){
          var a1 = w0 + j * 0.14, a2 = a1 + 0.14;
          v.seg([-0.5 + rr * Math.cos(a1) * 1.0, 0.15 - 0.3 + 0.12 * i, rr * Math.sin(a1)], [-0.5 + rr * Math.cos(a2), 0.15 - 0.3 + 0.12 * i, rr * Math.sin(a2)], 0.1, colr("re", "#0e7490"), 0.95);
        }
        var q = v.P(-0.5 + rr * Math.cos(w0 + 1), 0.15 - 0.3 + 0.12 * i, rr * Math.sin(w0 + 1)); pick.push(["re", q.x, q.y, 14 * q.f]);
      }
      /* Golgi : 5 saccules empilés */
      for (i = 0; i < 5; i++){
        for (j = 0; j < 10; j++){
          var t1 = -0.6 + j * 0.13, t2 = t1 + 0.13;
          v.seg([1.0 + i * 0.16 + 0.35 * t1 * t1, 0.5 + t1 * 0.9 - 1.1, -0.5 - i * 0.12], [1.0 + i * 0.16 + 0.35 * t2 * t2, 0.5 + t2 * 0.9 - 1.1, -0.5 - i * 0.12], 0.09 - i * 0.004, colr("golgi", "#B45309"), 1);
        }
      }
      var gp = v.P(1.35, -0.8, -0.85); pick.push(["golgi", gp.x, gp.y, 26 * gp.f]);
      /* lysosomes */
      lys.forEach(function(l){ var p = v.ball(l[0], l[1], l[2], 0.17, colr("lyso", "#d4a017")); pick.push(["lyso", p.x, p.y, p.R + 3]); });
      /* vésicules de sécrétion : RE (-0.5+1.2,-0.15,0.2) -> Golgi cis -> trans -> membrane */
      if (sec.value){
        for (i = 0; i < 4; i++){
          var u = (tt * 0.12 + i / 4) % 1, pos;
          var A = [0.55, -0.15, 0.1], B = [1.0, -1.1, -0.5], C = [1.9, -1.0, -1.0], D = [2.2, -0.2, -1.1];
          var s = u * 3, f2;
          if (s < 1){ f2 = s; pos = [A[0] + (B[0] - A[0]) * f2, A[1] + (B[1] - A[1]) * f2, A[2] + (B[2] - A[2]) * f2]; }
          else if (s < 2){ f2 = s - 1; pos = [B[0] + (C[0] - B[0]) * f2, B[1] + (C[1] - B[1]) * f2, B[2] + (C[2] - B[2]) * f2]; }
          else { f2 = s - 2; pos = [C[0] + (D[0] - C[0]) * f2, C[1] + (D[1] - C[1]) * f2, C[2] + (D[2] - C[2]) * f2]; }
          var p2 = v.ball(pos[0], pos[1], pos[2], 0.1, colr("ves", "#7c3aed")); pick.push(["ves", p2.x, p2.y, p2.R + 4]);
        }
      }
      v.flush();
      /* étiquette de l'organite choisi */
      pick.forEach(function(q){ if (q[0] === sel){ } });
      var best = null; pick.forEach(function(q){ if (q[0] === sel && (!best || q[3] > best[3])) best = q; });
      if (best) S.draw.text(c, O[sel].n, c.W / 2, 16, {size:13, color:pal.ink, bg:"#fff7d6"});
      if (quiz.on) S.draw.text(c, "Quiz : clique sur « " + O[quiz.target].n + " »   (" + quiz.ok + "/" + quiz.tot + ")", c.W / 2, c.H - 14, {size:12, color:pal.acc, bg:"#e8eefc"});
    }
    v.onclick = function(p){
      var best = null, bd = 1e9;
      pick.forEach(function(q){ var d = Math.hypot(p.x - q[1], p.y - q[2]); if (d < q[3] + 6 && d < bd){ bd = d; best = q; } });
      if (!best) return;
      if (quiz.on){
        quiz.tot++;
        if (best[0] === quiz.target){ quiz.ok++; info.set("Bravo : c'est bien « " + O[best[0]].n + " ». " + O[best[0]].txt, "ok"); }
        else info.set("Non, tu as cliqué sur « " + O[best[0]].n + " ». Cherche « " + O[quiz.target].n + " » : " + O[quiz.target].role + ".", "bad");
        quiz.target = items[Math.floor(Math.random() * items.length)][0];
      } else { sel = best[0]; s1.set(sel); upd(); }
    };
    k.button("Mode quiz : on / off", function(){
      quiz.on = !quiz.on; quiz.ok = 0; quiz.tot = 0; quiz.target = items[Math.floor(Math.random() * items.length)][0];
      if (!quiz.on) upd();
    }, true);
    upd();
    k.draw(R);
    var lp = k.loop(function(dt){ tt += dt; v.spin(dt); R(); }); lp.play();
  }
});

})();
/* BIO3D-END:s_c02_cellule.js */
