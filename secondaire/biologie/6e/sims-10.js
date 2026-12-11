/* Chapitre 10 · Écosystèmes, cycles biogéochimiques et enjeux globaux */
/*B6S-LIB : petites aides de dessin des scènes (lot refonte Terminale), identiques dans chaque fichier qui les utilise */
window.B6S = window.B6S || (function(){
  var D = {}, F = "Mulish, system-ui, -apple-system, 'Segoe UI', sans-serif";
  D.F = F;
  D.cl = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  D.ease = function(t){ t = D.cl(t, 0, 1); return t * t * (3 - 2 * t); };
  D.rgb = function(h){ if (h.indexOf("rgb") === 0) return h.replace(/[^0-9.,]/g, "").split(",").map(Number); h = h.replace("#", ""); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; };
  /* éclaircit (f > 0) ou assombrit (f < 0) une couleur hex */
  D.sh = function(h, f, a){ var c = D.rgb(h), t = f > 0 ? 255 : 0, k = Math.abs(f); return "rgba(" + Math.round(c[0] + (t - c[0]) * k) + "," + Math.round(c[1] + (t - c[1]) * k) + "," + Math.round(c[2] + (t - c[2]) * k) + "," + (a == null ? 1 : a) + ")"; };
  D.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  /* texte : o = {s: taille, w: graisse, c: couleur, a: alignement, b: ligne de base, halo: couleur, mono, it} */
  D.T = function(ctx, s, x, y, o){
    o = o || {}; ctx.save(); var sz = Math.max(11, o.s || 12);
    ctx.font = (o.it ? "italic " : "") + (o.w || 700) + " " + sz + "px " + (o.mono ? "'JetBrains Mono', ui-monospace, monospace" : F);
    ctx.textAlign = o.a || "center"; ctx.textBaseline = o.b || "middle";
    if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(s, x, y); }
    ctx.fillStyle = o.c || "#0f1b2d"; ctx.fillText(s, x, y); ctx.restore();
  };
  D.tw = function(ctx, s, size, w){ ctx.save(); ctx.font = (w || 700) + " " + Math.max(11, size) + "px " + F; var m = ctx.measureText(s).width; ctx.restore(); return m; };
  /* étiquette sobre : texte sombre sur blanc 85 %, sans liseré ; renvoie la largeur */
  D.tag = function(ctx, txt, x, y, o){
    o = o || {}; var sz = Math.max(11, o.s || 11.5), w = D.tw(ctx, txt, sz, o.w || 800) + 14, h = sz + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    ctx.save(); D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.85)"; ctx.fill(); ctx.restore();
    D.T(ctx, txt, x0 + w / 2, y + 0.5, {s: sz, w: o.w || 800, c: o.c || "#1d2a3a"}); return w;
  };
  /* cartouche blanc avec ombre portée */
  D.card = function(ctx, x, y, w, h, o){
    o = o || {}; ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sa == null ? 0.18 : o.sa) + ")"; ctx.shadowBlur = o.blur == null ? 12 : o.blur; ctx.shadowOffsetY = 3;
    D.rr(ctx, x, y, w, h, o.r == null ? 10 : o.r); ctx.fillStyle = o.fill || "rgba(255,255,255,.95)"; ctx.fill();
    ctx.shadowColor = "transparent"; if (o.stroke !== false){ ctx.lineWidth = o.lw || 1; ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.stroke(); }
    ctx.restore();
  };
  D.shadow = function(ctx, x, y, rx, ry, a){ ctx.save(); var g = ctx.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, "rgba(15,27,45," + (a == null ? 0.28 : a) + ")"); g.addColorStop(1, "rgba(15,27,45,0)"); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.translate(-x, -y); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  /* sphère ombrée */
  D.ball = function(ctx, x, y, r, col, a){
    ctx.save(); if (a != null) ctx.globalAlpha = a;
    var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r); g.addColorStop(0, D.sh(col, 0.6)); g.addColorStop(0.55, col); g.addColorStop(1, D.sh(col, -0.42));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore();
  };
  D.cap = function(ctx, x1, y1, x2, y2, w, col){ ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); };
  /* personnage debout, pieds en (x, y), hauteur h, lumière venant de la gauche. o = {shirt, pants, skin, hair, long, child, grey, alpha} */
  D.person = function(ctx, x, y, h, o){
    o = o || {}; ctx.save(); if (o.alpha != null) ctx.globalAlpha = o.alpha;
    var ch = !!o.child, hr = h * (ch ? 0.106 : 0.072), legH = h * (ch ? 0.33 : 0.46), torH = h * (ch ? 0.31 : 0.3), sw = h * (ch ? 0.135 : 0.115);
    var hip = y - legH, sho = hip - torH, hy = sho - hr * 1.12, skin = o.skin || "#e8b996", shirt = o.shirt || "#3d6fb6", pants = o.pants || "#2d3a4f";
    D.shadow(ctx, x + h * 0.03, y, h * 0.2, h * 0.035, 0.34);
    /* jambes et chaussures */
    var lw = sw * 0.6, gp = ctx.createLinearGradient(x - sw, 0, x + sw, 0); gp.addColorStop(0, D.sh(pants, 0.2)); gp.addColorStop(0.55, pants); gp.addColorStop(1, D.sh(pants, -0.35));
    D.cap(ctx, x - sw * 0.36, hip + lw * 0.3, x - sw * 0.4, y - lw * 0.45, lw, gp); D.cap(ctx, x + sw * 0.36, hip + lw * 0.3, x + sw * 0.4, y - lw * 0.45, lw, gp);
    ctx.fillStyle = "#2a221d"; ctx.beginPath(); ctx.ellipse(x - sw * 0.46, y - lw * 0.22, lw * 0.64, lw * 0.3, 0, 0, 6.2832); ctx.ellipse(x + sw * 0.46, y - lw * 0.22, lw * 0.64, lw * 0.3, 0, 0, 6.2832); ctx.fill();
    /* bras, mains */
    var aw = sw * 0.44, gs = ctx.createLinearGradient(x - sw * 1.3, 0, x + sw * 1.3, 0); gs.addColorStop(0, D.sh(shirt, 0.22)); gs.addColorStop(0.5, shirt); gs.addColorStop(1, D.sh(shirt, -0.38));
    D.cap(ctx, x - sw * 0.84, sho + sw * 0.42, x - sw * 1.0, hip - torH * 0.02, aw, gs); D.cap(ctx, x + sw * 0.84, sho + sw * 0.42, x + sw * 1.0, hip - torH * 0.02, aw, gs);
    var gk = function(px){ var g = ctx.createRadialGradient(px - aw * 0.2, hip - aw * 0.1, 0, px, hip + aw * 0.1, aw * 0.6); g.addColorStop(0, D.sh(skin, 0.15)); g.addColorStop(1, D.sh(skin, -0.25)); return g; };
    ctx.fillStyle = gk(x - sw * 1.02); ctx.beginPath(); ctx.ellipse(x - sw * 1.02, hip + aw * 0.15, aw * 0.42, aw * 0.55, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = gk(x + sw * 1.02); ctx.beginPath(); ctx.ellipse(x + sw * 1.02, hip + aw * 0.15, aw * 0.42, aw * 0.55, 0, 0, 6.2832); ctx.fill();
    /* torse aux épaules arrondies */
    ctx.beginPath(); ctx.moveTo(x - sw * 0.3, sho); ctx.quadraticCurveTo(x - sw * 1.02, sho - sw * 0.02, x - sw * 1.0, sho + sw * 0.5);
    ctx.lineTo(x - sw * 0.84, hip + 2); ctx.quadraticCurveTo(x, hip + sw * 0.2, x + sw * 0.84, hip + 2); ctx.lineTo(x + sw * 1.0, sho + sw * 0.5); ctx.quadraticCurveTo(x + sw * 1.02, sho - sw * 0.02, x + sw * 0.3, sho); ctx.closePath();
    ctx.fillStyle = gs; ctx.fill();
    ctx.strokeStyle = D.sh(shirt, -0.3, 0.6); ctx.lineWidth = Math.max(0.8, sw * 0.05); ctx.beginPath(); ctx.moveTo(x - sw * 0.3, sho + 1); ctx.quadraticCurveTo(x, sho + sw * 0.32, x + sw * 0.3, sho + 1); ctx.stroke();
    /* cou */
    var gn = ctx.createLinearGradient(x - hr * 0.35, 0, x + hr * 0.35, 0); gn.addColorStop(0, D.sh(skin, -0.05)); gn.addColorStop(1, D.sh(skin, -0.35)); ctx.fillStyle = gn; D.rr(ctx, x - hr * 0.33, hy + hr * 0.6, hr * 0.66, sho - hy - hr * 0.45, hr * 0.15); ctx.fill();
    /* tête */
    var gh = ctx.createRadialGradient(x - hr * 0.4, hy - hr * 0.35, hr * 0.1, x + hr * 0.1, hy, hr * 1.15); gh.addColorStop(0, D.sh(skin, 0.28)); gh.addColorStop(0.6, skin); gh.addColorStop(1, D.sh(skin, -0.3));
    ctx.fillStyle = gh; ctx.beginPath(); ctx.ellipse(x, hy, hr * 0.84, hr, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = D.sh(skin, -0.15); ctx.beginPath(); ctx.ellipse(x + hr * 0.84, hy + hr * 0.1, hr * 0.14, hr * 0.22, 0, 0, 6.2832); ctx.ellipse(x - hr * 0.84, hy + hr * 0.1, hr * 0.14, hr * 0.22, 0, 0, 6.2832); ctx.fill();
    /* cheveux en volume */
    var hc = o.grey ? "#b9b4ad" : (o.hair || "#3b2a20"), ghc = ctx.createRadialGradient(x - hr * 0.35, hy - hr * 0.9, hr * 0.05, x, hy - hr * 0.3, hr * 1.2); ghc.addColorStop(0, D.sh(hc, 0.35)); ghc.addColorStop(0.5, hc); ghc.addColorStop(1, D.sh(hc, -0.4));
    ctx.fillStyle = ghc;
    if (o.long){ ctx.beginPath(); ctx.moveTo(x - hr * 0.95, hy + hr * 1.3); ctx.quadraticCurveTo(x - hr * 1.15, hy - hr * 0.4, x - hr * 0.6, hy - hr * 0.95); ctx.quadraticCurveTo(x, hy - hr * 1.3, x + hr * 0.6, hy - hr * 0.95); ctx.quadraticCurveTo(x + hr * 1.15, hy - hr * 0.4, x + hr * 0.95, hy + hr * 1.3); ctx.lineTo(x + hr * 0.62, hy + hr * 1.3); ctx.quadraticCurveTo(x + hr * 0.75, hy - hr * 0.2, x + hr * 0.2, hy - hr * 0.5); ctx.quadraticCurveTo(x - hr * 0.5, hy - hr * 0.35, x - hr * 0.62, hy + hr * 1.3); ctx.closePath(); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(x - hr * 0.86, hy + hr * 0.05); ctx.quadraticCurveTo(x - hr * 0.98, hy - hr * 1.15, x + hr * 0.1, hy - hr * 1.08); ctx.quadraticCurveTo(x + hr * 0.98, hy - hr * 0.95, x + hr * 0.86, hy + hr * 0.05); ctx.quadraticCurveTo(x + hr * 0.6, hy - hr * 0.45, x - hr * 0.1, hy - hr * 0.5); ctx.quadraticCurveTo(x - hr * 0.6, hy - hr * 0.4, x - hr * 0.86, hy + hr * 0.05); ctx.closePath(); ctx.fill(); }
    /* visage */
    ctx.fillStyle = "#1d2430"; ctx.beginPath(); ctx.arc(x - hr * 0.3, hy + hr * 0.1, Math.max(0.8, hr * 0.085), 0, 6.2832); ctx.arc(x + hr * 0.3, hy + hr * 0.1, Math.max(0.8, hr * 0.085), 0, 6.2832); ctx.fill();
    if (hr > 5){ ctx.strokeStyle = D.sh(skin, -0.45); ctx.lineWidth = Math.max(0.8, hr * 0.07); ctx.beginPath(); ctx.arc(x, hy + hr * 0.32, hr * 0.24, 0.6, 2.54); ctx.stroke(); }
    ctx.restore();
    return {head: hy - hr, top: hy - hr * 1.15, hr: hr, sw: sw, chest: sho + torH * 0.35};
  };
  return D;
})();
/*B6S-LIB-END*/
(function(){
var B = window.B6;

SFA.sim({
  id: "b6-c10-chaine", ch: "c10", tag: "Classique",
  titre: "Chaîne alimentaire : l'énergie s'amenuise, les polluants s'accumulent",
  resume: "À chaque maillon, environ 10 % de l'énergie passe au niveau suivant ; un polluant persistant, lui, se concentre.",
  but: "Règle l'énergie fixée par les producteurs et le rendement de transfert entre niveaux : la pyramide d'énergie se construit et on voit ce qui part en chaleur à chaque étape. Règle aussi la concentration d'un polluant persistant (type DDT) chez les producteurs et son facteur de concentration par maillon : les gouttelettes se tassent vers le sommet.",
  aRetenir: "L'énergie d'un niveau trophique est seulement une fraction (en moyenne environ 10 %) de celle du niveau précédent : le reste est dépensé par la respiration, la chaleur, les parties non consommées. C'est pourquoi les chaînes sont courtes et que les grands prédateurs sont rares. Les polluants non dégradables et liposolubles s'accumulent au fil des maillons (bioamplification) : les prédateurs sont les plus exposés.",
  piege: "L'énergie ne « recircule » pas (elle est dissipée en chaleur), alors que la matière est recyclée. Et la bioamplification n'est pas une perte d'énergie : le polluant s'accumule parce qu'il n'est ni éliminé ni dégradé, alors que l'énergie diminue. Rendement de 10 % : valeur moyenne, variable (de 5 à 20 %).",
  build: function(k, S){
    var c = k.canvas(window.innerWidth < 760 ? 500 : 480), P = S.draw.palette, T = 0, pick = -1, rows = [];
    var E0 = k.slider("Énergie fixée par les producteurs", 5000, 50000, 1000, 20000, "kJ/m²/an");
    var eff = k.slider("Rendement de transfert entre niveaux", 5, 20, 1, 10, "%");
    var c0 = k.slider("Polluant chez les producteurs", 0.01, 1, 0.01, 0.05, "mg/kg");
    var f = k.slider("Facteur de concentration par maillon", 1, 10, 0.5, 5, "×");
    var lg = k.toggle("Échelle logarithmique des largeurs", false);
    var ro = k.readouts(["Énergie au sommet (kJ/m²/an)", "Part de l'énergie initiale au sommet", "Polluant chez le dernier prédateur", "Facteur sommet / producteurs"]);
    var note = k.note("", "");
    var lp = k.loop(function(dt, t){ T = t; k.redraw(); }); lp.play();
    var NAMES = ["Producteurs", "Herbivores", "Carnivores 1", "Carnivores 2", "Carnivores 3"], EX = ["herbes", "criquets", "grenouilles", "serpents", "rapaces"];
    var COL = ["#4aa564", "#8dbb4a", "#d9b23a", "#e08a2b", "#c0321d"];
    function fm(v){ return v >= 100 ? S.fmt(Math.round(v), 0).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : S.fmt(v, 1); }
    c.pointer(function(t, p){ if (t !== "down") return; pick = -1; rows.forEach(function(r){ if (p.y >= r.y && p.y <= r.y + r.h) pick = r.i; }); k.redraw(); });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, e = eff.value / 100, i, j; rows = [];
      var En = [], Cn = []; for (i = 0; i < 5; i++){ En.push(E0.value * Math.pow(e, i)); Cn.push(c0.value * Math.pow(f.value, i)); }
      function width(v, vmin, vmax, maxW){ if (lg.value) return Math.max(6, (Math.log10(v) - Math.log10(vmin) + 0.3) / (Math.log10(vmax) - Math.log10(vmin) + 0.3) * maxW); return Math.max(4, v / vmax * maxW); }
      var lw = 92, maxW = W - lw - 14, cx = lw + maxW / 2;
      S.draw.text(c, "Pyramide d'énergie (kJ/m²/an) · touche un niveau", 10, 12, {align: "left", size: 12.5});
      for (i = 0; i < 5; i++){
        var y = 28 + (4 - i) * 36, w = width(En[i], En[4], En[0], maxW), wn = i < 4 ? width(En[i + 1], En[4], En[0], maxW) : w * 0.5;
        rows.push({i: i, y: y, h: 32});
        var g = ctx.createLinearGradient(0, y, 0, y + 32); g.addColorStop(0, COL[i]); g.addColorStop(1, S.draw.tint(COL[i], 0.8));
        ctx.beginPath(); ctx.moveTo(cx - wn / 2, y); ctx.lineTo(cx + wn / 2, y); ctx.lineTo(cx + w / 2, y + 32); ctx.lineTo(cx - w / 2, y + 32); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
        if (pick === i){ ctx.lineWidth = 2.5; ctx.strokeStyle = P.ink; ctx.stroke(); }
        S.draw.text(c, NAMES[i], 8, y + 12, {align: "left", size: 12, color: P.ink}); S.draw.text(c, EX[i], 8, y + 26, {align: "left", size: 10, color: P.grey, weight: 600});
        S.draw.text(c, fm(En[i]), cx, y + 16, {size: 12.5, color: w > 56 ? "#fff" : P.ink, bg: w > 56 ? null : "rgba(255,255,255,.85)"});
        if (i < 4){ var ph = (T * 0.8 + i * 0.3) % 1; S.draw.arrow(c, cx + w / 2 + 6, y + 34 - ph * 8, cx + w / 2 + 6 + Math.min(22, W * .05), y + 24 - ph * 8, "rgba(224,122,31," + (1 - ph) + ")", 1.6); }
      }
      S.draw.text(c, "↗ chaleur perdue à chaque transfert : " + (100 - eff.value) + " %", W - 8, 214, {align: "right", size: 11, color: P.orange});
      /* polluant : gouttelettes qui se tassent */
      var y0 = 246; S.draw.text(c, "Polluant persistant dans les tissus (mg/kg)", 10, y0, {align: "left", size: 12.5});
      for (i = 0; i < 5; i++){
        var yy = y0 + 14 + i * 36, ww = width(Cn[i], Cn[0], Cn[4], maxW), ratio = Cn[i] / Cn[0];
        rows.push({i: i, y: yy, h: 32});
        S.draw.text(c, NAMES[i], 8, yy + 16, {align: "left", size: 12});
        ctx.fillStyle = "#f1f3f7"; S.draw.rrect(c, lw, yy, maxW, 30, 6); ctx.fill();
        ctx.fillStyle = S.draw.tint("#b3341f", 0.18 + 0.1 * i); S.draw.rrect(c, lw, yy, Math.max(4, ww), 30, 6); ctx.fill();
        var nd = Math.min(70, Math.round(2 + 5 * Math.sqrt(ratio)));
        for (j = 0; j < nd; j++){ var rx = Math.sin(j * 12.9898 + i * 4.1) * 43758.5; rx -= Math.floor(rx); var ry = Math.sin(j * 78.233 + i * 2.3) * 12543.7; ry -= Math.floor(ry);
          ctx.beginPath(); ctx.arc(lw + 6 + rx * Math.max(0, ww - 12), yy + 5 + ry * 20 + Math.sin(T * 2 + j) * 0.8, 2.2, 0, 6.2832); ctx.fillStyle = "#8a1f12"; ctx.fill(); }
        var inside = ww > maxW * 0.72; S.draw.text(c, S.fmt(Cn[i], Cn[i] < 1 ? 2 : 1) + " mg/kg", inside ? lw + ww - 6 : lw + Math.max(4, ww) + 6, yy + 16, {align: inside ? "right" : "left", size: 12, color: P.ink, bg: "rgba(255,255,255,.88)"});
      }
      if (pick >= 0){ var lost = pick < 4 ? En[pick] - En[pick + 1] : 0; S.draw.label(c, NAMES[pick] + " : " + fm(En[pick]) + " kJ" + (pick < 4 ? " dont " + fm(lost) + " perdus en chaleur et déchets" : " (sommet : rien ne sert plus de nourriture)"), W / 2, c.H - 12, {color: COL[pick], size: 11.5}); }
      ro.set(0, S.fmt(En[4], En[4] < 10 ? 2 : 1)); ro.set(1, S.fmt(En[4] / En[0] * 100, 3) + " %"); ro.set(2, S.fmt(Cn[4], 2) + " mg/kg"); ro.set(3, "× " + S.fmt(Cn[4] / Cn[0], 0));
      note.set("Avec " + eff.value + " % de rendement, le 5e niveau reçoit " + S.fmt(En[4] / En[0] * 100, 3) + " % de l'énergie des producteurs : au-delà de 4 ou 5 maillons, il n'en reste presque rien. À l'inverse, le polluant est multiplié par " + S.fmt(Cn[4] / Cn[0], 0) + " entre le début et la fin de la chaîne.", "");
    });
  }
});



SFA.sim({
  id: "b6-c10-azote", ch: "c10", tag: "Environnement",
  titre: "Engrais azotés : rendement, surplus et nitrates dans l'eau",
  resume: "Au-delà d'une certaine dose, l'engrais en plus n'augmente presque plus la récolte mais fait grimper les nitrates qui rejoignent l'eau.",
  but: "Règle la dose d'azote apportée par hectare, la présence de légumineuses (qui fixent l'azote de l'air) et une zone tampon. Le graphe relie dose, rendement et concentration de nitrates dans l'eau de drainage (norme de potabilité : 50 mg/L).",
  aRetenir: "Le rendement croît puis plafonne (loi des rendements décroissants) alors que le surplus d'azote non absorbé par la culture est lessivé sous forme de nitrates. Les nitrates et phosphates qui parviennent aux cours d'eau favorisent la prolifération d'algues (eutrophisation) ; leur décomposition consomme le dioxygène et peut asphyxier les poissons. Les légumineuses, grâce à des bactéries symbiotiques, fixent l'azote atmosphérique.",
  piege: "Plus d'engrais ne donne pas toujours plus de récolte. Le surplus ne disparaît pas : il va dans les eaux souterraines et de surface. Et en eau douce, c'est souvent le phosphore (et pas l'azote) qui limite la croissance des algues. Modèle très simplifié (valeurs d'ordre de grandeur).",
  build: function(k, S){
    var c = k.canvas(window.innerWidth < 760 ? 540 : 520), P = S.draw.palette, Tt = 0, gx = null;
    var fe = k.slider("Dose d'azote apportée", 0, 300, 10, 150, "kg N/ha/an");
    var lg = k.toggle("Légumineuses dans la rotation (+40 kg N/ha fixés)", false);
    var bf = k.slider("Zone tampon (part des nitrates retenue)", 0, 80, 5, 0, "%");
    var ro = k.readouts(["Rendement", "Azote en surplus", "Nitrates dans l'eau (mg/L)", "Dose sans surplus"]);
    var note = k.note("", "");
    var SOIL = 60;
    var lp = k.loop(function(dt, t){ Tt = t; k.redraw(); }); lp.play();
    c.pointer(function(t, p){ if ((t === "down" || t === "drag") && gx && p.y > gx.T - 10){ fe.set(Math.max(0, Math.min(300, Math.round((p.x - gx.L) / (gx.R - gx.L) * 300 / 10) * 10))); } });
    function model(F){ var fix = lg.value ? 40 : 0, avail = F + fix + SOIL, Y = 10 * (1 - Math.exp(-avail / 120)), U = 22 * Y, sur = Math.max(0, avail - U), L = 0.6 * sur * (1 - bf.value / 100); return {Y: Y, sur: sur, C: L * 1.477}; }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, m = model(fe.value), L = 50, R = c.W - 48, T = 192, Bm = c.H - 40, i, W = c.W;
      gx = {L: L, R: R, T: T};
      var X = function(F){ return L + F / 300 * (R - L); }, YY = function(y){ return Bm - y / 10 * (Bm - T); }, YC = function(cn){ return Bm - cn / 200 * (Bm - T); };

      /* scène : champ, racines, nappe phréatique */
      var gy = 70, sh = 86;
      var sky = ctx.createLinearGradient(0, 0, 0, gy); sky.addColorStop(0, "#e6f3fb"); sky.addColorStop(1, "#f6fbff"); ctx.fillStyle = sky; S.draw.rrect(c, 6, 6, W - 12, gy - 6, 8); ctx.fill();
      ctx.fillStyle = "#8a6a45"; ctx.fillRect(6, gy, W - 12, 52); ctx.fillStyle = "#6f8fbf"; ctx.fillRect(6, gy + 52, W - 12, 28);
      S.draw.text(c, "sol cultivé", 12, gy + 12, {align: "left", size: 10.5, color: "#fff"}); S.draw.text(c, "nappe phréatique · " + S.fmt(m.C, 0) + " mg/L de nitrates", 12, gy + 66, {align: "left", size: 10.5, color: "#fff"});
      var stalks = Math.max(8, Math.floor((W - 40) / 16)), hgt = 6 + 48 * (m.Y / 10);
      for (i = 0; i < stalks; i++){ var sx = 20 + i * ((W - 40) / (stalks - 1)), sw = Math.sin(Tt * 1.6 + i * .7) * 2; ctx.strokeStyle = "#4aa564"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, gy); ctx.quadraticCurveTo(sx + sw * .4, gy - hgt / 2, sx + sw, gy - hgt); ctx.stroke(); ctx.fillStyle = "#d9b23a"; if (m.Y > 6) { ctx.beginPath(); ctx.ellipse(sx + sw, gy - hgt - 3, 2.4, 5, 0, 0, 6.2832); ctx.fill(); } }
      var nd = Math.min(40, Math.round(m.sur / 4)), dropCol = m.C > 50 ? "#c0321d" : "#2f7fd1";
      for (i = 0; i < nd; i++){ var rx = Math.sin(i * 12.9898) * 43758.5; rx -= Math.floor(rx); var ph = (Tt * 0.5 + i * 0.173) % 1; ctx.beginPath(); ctx.arc(14 + rx * (W - 28), gy + 4 + ph * 48, 2.3, 0, 6.2832); ctx.fillStyle = S.draw.tint(dropCol, 1 - ph * 0.6); ctx.fill(); }
      if (bf.value > 0){ ctx.fillStyle = "rgba(36,119,90,.8)"; ctx.fillRect(6, gy - 6, 26, 8); S.draw.text(c, "tampon", 40, gy - 4, {align: "left", size: 9.5, color: P.green}); }
      ctx.strokeStyle = "#edf0f4"; ctx.font = "600 12px Mulish, sans-serif"; ctx.fillStyle = "#5f6b7a"; ctx.textAlign = "center";
      for (i = 0; i <= 300; i += 50){ ctx.beginPath(); ctx.moveTo(X(i), T); ctx.lineTo(X(i), Bm); ctx.stroke(); ctx.fillText(i, X(i), Bm + 12); }
      ctx.textAlign = "right"; for (i = 0; i <= 10; i += 2){ ctx.fillStyle = P.green; ctx.fillText(i, L - 4, YY(i)); } ctx.textAlign = "left"; for (i = 0; i <= 200; i += 50){ ctx.fillStyle = P.red; ctx.fillText(i, R + 4, YC(i)); }
      ctx.strokeStyle = "#8a95a3"; ctx.strokeRect(L, T, R - L, Bm - T);
      S.draw.text(c, "dose d'azote (kg N/ha/an) · touche le graphique pour la changer", (L + R) / 2, Bm + 28, {size: 12, color: P.grey}); S.draw.text(c, "rendement (t/ha)", L + 2, T - 8, {size: 12, color: P.green, align: "left"}); S.draw.text(c, "nitrates (mg/L)", R + 8, T - 8, {size: 12, color: P.red, align: "right"});
      S.draw.line(c, L, YC(50), R, YC(50), P.red, 1.4, [5, 4]); S.draw.text(c, "norme 50 mg/L", L + 6, YC(50) - 8, {size: 12, color: P.red, align: "left"});
      [[function(F){ return model(F).Y; }, YY, P.green], [function(F){ return model(F).C; }, YC, P.red]].forEach(function(s){ ctx.strokeStyle = s[2]; ctx.lineWidth = 2.8; ctx.beginPath(); for (var F = 0; F <= 300; F += 5){ var xx = X(F), yy = s[1](Math.min(s[0](F), 200)); if (F === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } ctx.stroke(); });
      S.draw.dot(c, X(fe.value), YY(m.Y), 6, P.green); S.draw.dot(c, X(fe.value), YC(Math.min(m.C, 200)), 6, P.red);
      var lo = 0, hi = 300; for (i = 0; i < 50; i++){ var mid = (lo + hi) / 2; if (model(mid).sur > 0.5) hi = mid; else lo = mid; }
      var ideal = model(0).sur > 0.5 ? 0 : lo;
      ro.set(0, S.fmt(m.Y, 1) + " t/ha"); ro.set(1, S.fmt(m.sur, 0) + " kg N/ha"); ro.set(2, S.fmt(m.C, 0)); ro.set(3, "≈ " + S.fmt(ideal, 0) + " kg N/ha");
      note.set(m.C > 50 ? "Nitrates de l'eau : " + S.fmt(m.C, 0) + " mg/L, au-dessus de la norme de potabilité (50 mg/L). Le surplus d'azote (" + S.fmt(m.sur, 0) + " kg/ha) n'est plus absorbé par la culture." : m.sur > 0.5 ? "Un surplus d'azote apparaît, mais la concentration reste sous la norme." : "L'azote apporté est entièrement absorbé : pas de surplus à lessiver.", m.C > 50 ? "warn" : "ok");
    });
  }
});

SFA.sim({
  id: "b6-c10-climat", ch: "c10", tag: "Quantitatif",
  titre: "Émissions de CO₂ et réchauffement : un modèle simplifié",
  resume: "À partir des émissions annuelles, on suit le CO₂ atmosphérique et la température sur un siècle.",
  but: "Choisis un scénario d'évolution des émissions (point de départ : 10 milliards de tonnes de carbone par an en 2025, CO₂ à 425 ppm, +1,3 °C), la part du CO₂ qui reste dans l'atmosphère et la sensibilité du climat. Lis le CO₂, la température et l'année du dépassement de +2 °C.",
  aRetenir: "Le CO₂ est un gaz à effet de serre : il retient une partie du rayonnement infrarouge émis par la Terre. Tant que les émissions dépassent ce que l'océan et la végétation absorbent, sa concentration augmente. Seule une forte baisse des émissions stabilise la concentration ; l'inertie thermique des océans retarde la réponse de la température.",
  piege: "Modèle volontairement très simplifié (une seule boîte atmosphère, une boîte océan, part retenue constante, pas d'aérosols ni de rétroactions) : ses résultats sont des ordres de grandeur, pas des prévisions. La température ne baisse pas quand les émissions diminuent, seulement quand le CO₂ lui-même baisse : stabiliser les émissions ne stabilise pas le CO₂.",
  build: function(k, S){
    var c = k.canvas(440), P = S.draw.palette;
    var sc = k.select("Scénario d'émissions", [["a", "Émissions constantes"], ["b", "Hausse de 1 % par an"], ["c", "Baisse de 3 % par an"], ["d", "Baisse linéaire jusqu'à zéro en 2050"], ["e", "Baisse linéaire jusqu'à zéro en 2075"]], "a");
    var af = k.slider("Part du CO₂ émis qui reste dans l'atmosphère", 0.3, 0.6, 0.05, 0.45, "");
    var lam = k.slider("Sensibilité du climat (K par W/m²)", 0.5, 1.2, 0.1, 0.8, "");
    var ro = k.readouts(["CO₂ en 2100", "Température en 2100 (au-dessus de l'ère préindustrielle)", "Année du dépassement de +2 °C"]);
    var note = k.note("", "");
    function run(){
      var C = 425, T = 1.3, E0 = 10, out = [], y;
      for (y = 2025; y <= 2125; y++){
        out.push([y, C, T]);
        var t = y - 2025, E = sc.value === "a" ? E0 : sc.value === "b" ? E0 * Math.pow(1.01, t) : sc.value === "c" ? E0 * Math.pow(0.97, t) : sc.value === "d" ? Math.max(0, E0 * (1 - t / 25)) : Math.max(0, E0 * (1 - t / 50));
        C += af.value * E / 2.12;
        var Teq = lam.value * 5.35 * Math.log(C / 280); T += (Teq - T) / 30;
      }
      return out;
    }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, d = run(), i;
      var cmax = Math.max(700, Math.ceil(Math.max.apply(null, d.map(function(p){ return p[1]; })) / 100) * 100);
      var ax1 = S.draw.axes(c, {x0: 2025, x1: 2125, y0: 250, y1: cmax, stepX: 25, stepY: 100, t: 14, b: c.H - 190, yl: "CO₂ (ppm)", l: 48});
      S.draw.line(c, ax1.L, ax1.Y(280), ax1.R, ax1.Y(280), P.green, 1.3, [4, 4]); S.draw.text(c, "280 ppm (préindustriel)", ax1.L + 4, ax1.Y(280) - 8, {size: 12, color: P.green, align: "left"});
      ctx.strokeStyle = P.acc; ctx.lineWidth = 2.8; ctx.beginPath(); d.forEach(function(p, q){ if (q === 0) ctx.moveTo(ax1.X(p[0]), ax1.Y(p[1])); else ctx.lineTo(ax1.X(p[0]), ax1.Y(p[1])); }); ctx.stroke();
      var tmax = Math.max(4, Math.ceil(Math.max.apply(null, d.map(function(p){ return p[2]; })) + 0.3));
      var ax2 = S.draw.axes(c, {x0: 2025, x1: 2125, y0: 0, y1: tmax, stepX: 25, stepY: 1, t: ax1.B + 40, b: 30, xl: "année", yl: "ΔT (°C)", l: 48});
      [[1.5, "+1,5 °C"], [2, "+2 °C"]].forEach(function(l){ S.draw.line(c, ax2.L, ax2.Y(l[0]), ax2.R, ax2.Y(l[0]), P.red, 1.2, [4, 4]); S.draw.text(c, l[1], ax2.R - 4, ax2.Y(l[0]) - 8, {size: 12, color: P.red, align: "right"}); });
      ctx.strokeStyle = P.red; ctx.lineWidth = 2.8; ctx.beginPath(); d.forEach(function(p, q){ if (q === 0) ctx.moveTo(ax2.X(p[0]), ax2.Y(p[2])); else ctx.lineTo(ax2.X(p[0]), ax2.Y(p[2])); }); ctx.stroke();
      var y2100 = d[75], cross = null; for (i = 0; i < d.length; i++) if (d[i][2] >= 2){ cross = d[i][0]; break; }
      ro.set(0, S.fmt(y2100[1], 0) + " ppm"); ro.set(1, "+" + S.fmt(y2100[2], 1) + " °C"); ro.set(2, cross ? String(cross) : "pas avant 2125");
      var peak = Math.max.apply(null, d.map(function(p){ return p[1]; })), last = d[d.length - 1][1];
      var nz = sc.value === "d" ? 2050 : 2075;
      note.set(sc.value === "a" ? "Même avec des émissions constantes, le CO₂ continue de monter d'environ " + S.fmt(af.value * 10 / 2.12, 1) + " ppm par an : on ajoute du CO₂ plus vite qu'il n'est retiré." : sc.value === "b" ? "Les émissions augmentent de 1 % par an : le CO₂ monte de plus en plus vite et la température suit, avec retard." : sc.value === "c" ? "Les émissions diminuent mais ne sont jamais nulles : le CO₂ continue d'augmenter, de plus en plus lentement." : "Les émissions s'annulent en " + nz + " : la hausse du CO₂ s'arrête alors (" + S.fmt(peak, 0) + " ppm). Dans ce modèle simplifié, sans absorption supplémentaire par l'océan, il ne redescend pas ; la température se stabilise ensuite à un niveau élevé.", "");
    });
  }
});

SFA.sim({
  id: "b6-c10-perturbation", ch: "c10", tag: "Biodiversité",
  titre: "Perturbations et biodiversité : l'hypothèse des perturbations intermédiaires",
  resume: "Une forêt gérée par coupes : trop peu de perturbations et la forêt mature domine, trop de perturbations et il ne reste que des pionnières.",
  but: "La maquette montre 144 parcelles de forêt qui vieillissent année après année ; des perturbations (coupe, tempête, incendie) remettent des parcelles à zéro au hasard. Règle la fréquence des perturbations : la succession écologique repart de zéro sur chaque parcelle touchée, et les espèces présentes dépendent des stades (âges) disponibles. Glisse pour tourner la maquette, touche une parcelle pour la couper toi-même.",
  aRetenir: "La succession écologique est la suite ordonnée de communautés qui remplace une communauté après une perturbation : herbes, arbustes, arbres pionniers, forêt mature. Chaque espèce est adaptée à certains stades. Selon l'hypothèse des perturbations intermédiaires, à fréquence de perturbation intermédiaire, une mosaïque de stades existe et la diversité est maximale ; trop peu ou trop souvent, la mosaïque disparaît.",
  piege: "La perturbation n'est pas toujours mauvaise pour la biodiversité : sans aucune perturbation, les espèces des stades jeunes disparaissent. Mais elle n'est bonne que dans une certaine gamme : au-delà, les stades matures sont perdus. Modèle simplifié : 10 espèces choisies, une espèce persiste si au moins 2 % de la surface offre son stade (calcul à l'équilibre).",
  build: function(k, S){
    var D = window.B6S, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 1.36 : 0.98});
    var dd = k.slider("Perturbation (part de la surface remise à zéro chaque année)", 0.2, 40, 0.2, 3, "%", function(){ demo = null; sample(); });
    var seed = 1; k.button("Nouveau paysage", function(){ demo = null; seed++; sample(); });
    /* démonstration à l'ouverture : rare (0,2 %) → moyen (3 %) → fréquent (30 %) → retour à 3 % */
    var demo = {t: 0, ph: 0}, DEMO = [[0, 0.2], [3.4, 3], [6.8, 30], [10.2, 3]];
    var ro = k.readouts(["Espèces présentes", "Âge moyen d'une parcelle", "Surface de forêt mature (> 80 ans)"]);
    var note = k.note("", "");
    var SP = [["Herbes pionnières", 0, 4, "#d8c24a"], ["Insectes des clairières", 0, 10, "#e0913a"], ["Grandes herbes, ronces", 2, 12, "#9b6bb5"], ["Oiseaux de lisière", 5, 30, "#4f8fc0"], ["Arbustes (saule, noisetier)", 6, 30, "#7fae4a"], ["Bouleau, tremble", 10, 50, "#b9c96a"], ["Chênes", 30, 150, "#5c8a3a"], ["Plantes de sous-bois", 50, 1e9, "#3f7a5a"], ["Hêtre", 80, 1e9, "#2f5e3b"], ["Mousses, bois mort", 120, 1e9, "#6f7d3a"]];
    var SHORT = ["Herbes", "Insectes", "Ronces", "Oiseaux", "Arbustes", "Bouleau", "Chênes", "Sous-bois", "Hêtre", "Mousses"];
    function frac(d, a, b){ return Math.exp(-d * a) - (b < 1e8 ? Math.exp(-d * b) : 0); }
    function rich(d){ var n = 0; SP.forEach(function(s){ if (frac(d, s[1], s[2]) >= 0.02) n++; }); return n; }
    var G = 12, P = [], yaw = 0.62, T = 0, year = 0, drag = null, rng = Math.random;
    function sample(){ var r = B.rng(seed * 1237 + Math.round(dd.value * 5)), d = dd.value / 100; P = []; for (var i = 0; i < G * G; i++) P.push({a: -Math.log(1 - r()) / d, ev: Math.floor(r() * 3), v: r()}); year = 0; }
    sample();
    c.pointer(function(t, p){
      if (t === "down"){ drag = {x: p.x, y: p.y, x0: p.x, moved: false, yaw: yaw}; if (demo){ demo = null; dd.set(3); sample(); } }
      else if (t === "drag" && drag){ if (Math.abs(p.x - drag.x0) > 5) drag.moved = true; yaw = drag.yaw + (p.x - drag.x0) * 0.008; }
      else if (t === "up" && drag){ if (!drag.moved && geo){ var best = -1, bd = 1e9; geo.forEach(function(g, i){ var dd2 = Math.pow(g.x - p.x, 2) + Math.pow(g.y - p.y, 2); if (dd2 < bd){ bd = dd2; best = i; } }); if (best >= 0 && bd < 900){ P[best].a = 0; P[best].ev = 0; } } drag = null; }
    });
    var geo = null;
    function tree(ctx, x, y, h, kind, s){
      /* kind 0 : herbes, 1 : arbuste, 2 : bouleau, 3 : chêne/hêtre (forêt mature) */
      if (kind === 0){ ctx.strokeStyle = "#8db04a"; ctx.lineWidth = 1; for (var i = -2; i <= 2; i++){ ctx.beginPath(); ctx.moveTo(x + i * s * 0.12, y); ctx.lineTo(x + i * s * 0.16 + Math.sin(T * 2 + i) * 1.2, y - h); ctx.stroke(); } return; }
      D.shadow(ctx, x + s * 0.12, y + s * 0.02, s * (kind === 3 ? 0.5 : 0.36), s * 0.13, 0.38);
      if (kind === 1){ ctx.fillStyle = "#4f8a35"; ctx.beginPath(); ctx.arc(x, y - h * 0.45, h * 0.55, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#79b252"; ctx.beginPath(); ctx.arc(x - h * 0.15, y - h * 0.6, h * 0.32, 0, 6.2832); ctx.fill(); return; }
      if (kind === 2){ D.cap(ctx, x, y, x, y - h, Math.max(1.5, s * 0.07), "#e9e6dc"); ctx.fillStyle = "#8fbf4e"; ctx.beginPath(); ctx.ellipse(x, y - h * 0.78, s * 0.24, h * 0.34, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#b5d873"; ctx.beginPath(); ctx.ellipse(x - s * 0.07, y - h * 0.88, s * 0.12, h * 0.18, 0, 0, 6.2832); ctx.fill(); return; }
      D.cap(ctx, x, y, x, y - h * 0.5, Math.max(2, s * 0.12), "#5b4030");
      ctx.fillStyle = "#24502f"; ctx.beginPath(); ctx.arc(x, y - h * 0.68, s * 0.46, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.arc(x - s * 0.2, y - h * 0.56, s * 0.3, 0, 6.2832); ctx.arc(x + s * 0.22, y - h * 0.58, s * 0.3, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "#3d7444"; ctx.beginPath(); ctx.arc(x - s * 0.12, y - h * 0.8, s * 0.24, 0, 6.2832); ctx.fill();
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, d = dd.value / 100, i, j;
      c.clear();
      var sky = ctx.createLinearGradient(0, 0, 0, H * 0.7); sky.addColorStop(0, "#bcd8ec"); sky.addColorStop(1, "#eef3ea"); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      /* collines au loin */
      /* montagnes en deux plans : perspective atmosphérique */
      ctx.fillStyle = "rgba(150,175,195,.45)"; ctx.beginPath(); ctx.moveTo(0, H); for (i = 0; i <= 24; i++) ctx.lineTo(W * i / 24, H * (0.2 + 0.05 * Math.sin(i * 0.9 + 1) + 0.025 * Math.cos(i * 2.3))); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      var gm = ctx.createLinearGradient(0, H * 0.24, 0, H * 0.5); gm.addColorStop(0, "rgba(108,138,120,.75)"); gm.addColorStop(1, "rgba(150,175,150,.4)"); ctx.fillStyle = gm; ctx.beginPath(); ctx.moveTo(0, H); for (i = 0; i <= 16; i++) ctx.lineTo(W * i / 16, H * (0.3 + 0.035 * Math.sin(i * 1.4 + 2) + 0.02 * Math.cos(i * 3.1))); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      var haze = ctx.createLinearGradient(0, H * 0.2, 0, H * 0.45); haze.addColorStop(0, "rgba(238,243,234,0)"); haze.addColorStop(1, "rgba(238,243,234,.55)"); ctx.fillStyle = haze; ctx.fillRect(0, H * 0.2, W, H * 0.3);
      var spH = 100, cx = W / 2, cy = mob ? H * 0.47 : (40 + H - spH - 20) / 2 + 10, sc = Math.min(W * 0.94 / (G * 1.42), (H - spH - 70) / (G * 1.42 * 0.56 + 1.6)), sinP = 0.56, cosY = Math.cos(yaw), sinY = Math.sin(yaw);
      function proj(X, Z, Y){ var x2 = X * cosY - Z * sinY, z2 = X * sinY + Z * cosY; return [cx + x2 * sc, cy + z2 * sc * sinP - (Y || 0) * sc, z2]; }
      /* socle de la maquette */
      var h0 = G / 2, cs = [proj(-h0, -h0), proj(h0, -h0), proj(h0, h0), proj(-h0, h0)], th = 16;
      var order = [0, 1, 2, 3].map(function(q){ return [q, cs[q][2] + cs[(q + 1) % 4][2]]; }).sort(function(a, b){ return a[1] - b[1]; });
      D.shadow(ctx, cx, cy + G * 0.35 * sc * sinP + 30, G * 0.75 * sc, G * 0.18 * sc, 0.35);
      order.forEach(function(o){ var a = cs[o[0]], b = cs[(o[0] + 1) % 4]; if (o[1] < 0) return; var gsd = ctx.createLinearGradient(0, Math.min(a[1], b[1]), 0, Math.max(a[1], b[1]) + th); gsd.addColorStop(0, "#7a5a3a"); gsd.addColorStop(1, "#4a3422"); ctx.fillStyle = gsd; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(b[0], b[1] + th); ctx.lineTo(a[0], a[1] + th); ctx.closePath(); ctx.fill(); });
      /* parcelles */
      var tiles = []; geo = [];
      for (j = 0; j < G; j++) for (i = 0; i < G; i++){ var X = i - h0 + 0.5, Z = j - h0 + 0.5, pc = proj(X, Z); tiles.push({i: j * G + i, X: X, Z: Z, z: pc[2], x: pc[0], y: pc[1]}); geo[j * G + i] = {x: pc[0], y: pc[1]}; }
      tiles.sort(function(a, b){ return a.z - b.z; });
      var CG = ["#cfd77a", "#a7c86a", "#7fae55", "#4d8a45"];
      tiles.forEach(function(t){ var p = P[t.i], a = p.a, st = a < 5 ? 0 : a < 30 ? 1 : a < 80 ? 2 : 3, q = [proj(t.X - 0.5, t.Z - 0.5), proj(t.X + 0.5, t.Z - 0.5), proj(t.X + 0.5, t.Z + 0.5), proj(t.X - 0.5, t.Z + 0.5)];
        var col = CG[st]; if (a < 3 && p.ev === 2) col = "#4a4038"; else if (a < 3) col = "#b9a06a";
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); for (var z = 1; z < 4; z++) ctx.lineTo(q[z][0], q[z][1]); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(40,50,30,.12)"; ctx.lineWidth = 0.6; ctx.stroke(); });
      tiles.forEach(function(t){ var p = P[t.i], a = p.a, s = sc, hgt = sc * 2.2 * (1 - Math.exp(-a / 45));
        if (a < 3){ if (p.ev === 2 && a < 1.6){ var fa = 1 - a / 1.6; S.draw.glow(c, t.x, t.y - s * 0.3, s * 1.4, "#ff7a1a", 0.55 * fa);
            for (var sm = 0; sm < 4; sm++){ var ph2 = (T * 0.8 + sm * 0.25 + p.v) % 1, sy = t.y - s * 0.6 - ph2 * s * 2.2, sxx = t.x + Math.sin(ph2 * 5 + sm) * s * 0.25 + ph2 * s * 0.4; ctx.fillStyle = "rgba(110,110,115," + (0.32 * (1 - ph2) * fa) + ")"; ctx.beginPath(); ctx.arc(sxx, sy, s * (0.15 + ph2 * 0.35), 0, 6.2832); ctx.fill(); }
            for (var f = 0; f < 4; f++){ var fx = t.x + (f - 1.5) * s * 0.2, fh = s * (0.45 + 0.2 * Math.abs(Math.sin(T * 8 + f * 1.7))) * fa, fw = s * 0.13, fb = t.y - s * 0.05;
              var gfl = ctx.createLinearGradient(0, fb, 0, fb - fh); gfl.addColorStop(0, "rgba(255,200,60,.95)"); gfl.addColorStop(0.5, "rgba(255,120,30,.9)"); gfl.addColorStop(1, "rgba(220,50,20,.2)");
              ctx.fillStyle = gfl; ctx.beginPath(); ctx.moveTo(fx - fw, fb); ctx.quadraticCurveTo(fx - fw * 1.1, fb - fh * 0.5, fx + Math.sin(T * 6 + f) * fw * 0.6, fb - fh); ctx.quadraticCurveTo(fx + fw * 1.1, fb - fh * 0.5, fx + fw, fb); ctx.closePath(); ctx.fill(); } }
          else if (p.ev === 1){ D.cap(ctx, t.x - s * 0.35, t.y + s * 0.05, t.x + s * 0.3, t.y - s * 0.12, Math.max(2, s * 0.14), "#6b4a2e"); }
          else if (p.ev === 0){ ctx.fillStyle = "#8b6a44"; for (var st2 = -1; st2 <= 1; st2 += 2){ ctx.beginPath(); ctx.ellipse(t.x + st2 * s * 0.2, t.y, s * 0.1, s * 0.05, 0, 0, 6.2832); ctx.fill(); } }
          return; }
        if (a < 5) tree(ctx, t.x, t.y, Math.max(3, s * 0.3 * a / 5 + 3), 0, s);
        else if (a < 30) tree(ctx, t.x + (p.v - 0.5) * s * 0.3, t.y, s * (0.35 + 0.5 * (a - 5) / 25), 1, s);
        else if (a < 80) tree(ctx, t.x + (p.v - 0.5) * s * 0.3, t.y, Math.max(s * 1.1, hgt), 2, s);
        else tree(ctx, t.x, t.y, Math.max(s * 1.5, hgt), 3, s * 1.15);
      });
      /* cartouche : le nombre d'espèces en grand, et la forêt mature (maquette et modèle) */
      var nm = P.filter(function(p){ return p.a > 80; }).length, cnt = rich(d), mature = Math.exp(-d * 80) * 100;
      var cwc = mob ? 188 : 212; D.card(ctx, 10, 10, cwc, 84, {r: 10, stroke: false});
      D.T(ctx, cnt + " espèces sur 10", 20, 30, {s: mob ? 20 : 22, w: 800, c: cnt >= 9 ? "#24775a" : "#b4432f", a: "left"});
      D.T(ctx, "année " + Math.floor(year), 20, 58, {s: 12, w: 800, c: "#3b4757", a: "left"});
      D.T(ctx, "perturbation : " + S.fmt(dd.value, dd.value < 1 ? 1 : 0) + " % par an", 20, 76, {s: 11, w: 700, c: "#5f6b7a", a: "left"});
      /* courbe : nombre d'espèces selon la perturbation */
      var gw = mob ? W - cwc - 26 : 196, gh2 = 100, gx = W - gw - 10, gy = 10;
      D.card(ctx, gx, gy, gw, gh2, {r: 10, stroke: false});
      D.T(ctx, "nombre d'espèces", gx + 9, gy + 13, {s: 11, w: 800, c: "#5f6b7a", a: "left"});
      var L = gx + 12, R = gx + gw - 10, Tt = gy + 42, Bb = gy + gh2 - 20, lx = function(v){ return L + (Math.log(v) - Math.log(0.002)) / (Math.log(0.4) - Math.log(0.002)) * (R - L); }, ly = function(n){ return Bb - n / 10 * (Bb - Tt); };
      ctx.strokeStyle = "#dfe4ea"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Bb); ctx.lineTo(R, Bb); ctx.stroke();
      ctx.strokeStyle = "#24775a"; ctx.lineWidth = 2; ctx.beginPath(); var xmax0 = null, xmax1 = null; for (i = 0; i <= 60; i++){ var dv = Math.exp(Math.log(0.002) + (Math.log(0.4) - Math.log(0.002)) * i / 60), rv = rich(dv); if (rv === 10){ if (xmax0 === null) xmax0 = lx(dv); xmax1 = lx(dv); } if (i) ctx.lineTo(lx(dv), ly(rv)); else ctx.moveTo(lx(dv), ly(rv)); } ctx.stroke();
      if (xmax0 !== null) D.T(ctx, "maximum", (xmax0 + xmax1) / 2, ly(10) + 15, {s: 11, w: 800, c: "#24775a"});
      S.draw.glow(c, lx(d), ly(cnt), 12, "#c0321d", 0.4); D.ball(ctx, lx(d), ly(cnt), 4.5, "#c0321d");
      D.T(ctx, "rare", L, Bb + 10, {s: 11, w: 700, c: "#8a95a3", a: "left"}); D.T(ctx, "fréquente", R, Bb + 10, {s: 11, w: 700, c: "#8a95a3", a: "right"});
      /* espèces : légende compacte en deux colonnes, barres d'abondance */
      var sy0 = H - spH - 6, cols = 2, rows = 5, cw = (W - 20) / cols, chh = (spH - 6) / rows;
      D.card(ctx, 10, sy0, W - 20, spH, {r: 10, fill: "rgba(255,255,255,.9)", stroke: false});
      SP.forEach(function(s, q){ var f = frac(d, s[1], s[2]), on = f >= 0.02, x = 10 + Math.floor(q / rows) * cw, y = sy0 + 3 + (q % rows) * chh + chh / 2;
        D.ball(ctx, x + 14, y, 5, on ? s[3] : "#c3cad2");
        var name = mob ? SHORT[q] : (q === 4 ? "Saule, noisetier" : s[0]), bwx = mob ? 48 : 70;
        D.T(ctx, name, x + 25, y, {s: 11, w: 800, c: on ? "#13233a" : "#9aa6b5", a: "left"});
        if (!on) D.cap(ctx, x + 23, y, x + 27 + D.tw(ctx, name, 11, 800), y, 1.2, "rgba(150,160,170,.85)");
        ctx.fillStyle = "#e3e7ed"; D.rr(ctx, x + cw - bwx - 12, y - 3.5, bwx, 7, 3.5); ctx.fill(); ctx.fillStyle = on ? "#3f8a5a" : "#c9d0d8"; D.rr(ctx, x + cw - bwx - 12, y - 3.5, Math.max(3, bwx * Math.min(1, f / 0.6)), 7, 3.5); ctx.fill();
      });
      if (T < 7) D.tag(ctx, mob ? "Glisse : tourner · touche : couper" : "Glisse pour tourner · touche une parcelle pour la couper", W / 2, sy0 - 14, {s: 11});
      var meanA = 1 / d;
      ro.set(0, cnt + " sur " + SP.length); ro.set(1, S.fmt(meanA, 0) + " ans"); ro.set(2, S.fmt(mature, 0) + " %");
      var expl = " Forêt de plus de 80 ans : " + Math.round(nm / 1.44) + " % des parcelles sur cette maquette (tirage au hasard), " + S.fmt(mature, 0) + " % en moyenne d'après le modèle.";
      note.set((cnt >= 9 ? "Perturbations intermédiaires : toutes les classes d'âge sont représentées en assez grande surface, la richesse en espèces est maximale." : mature < 30 ? "Perturbations fréquentes : très peu de parcelles dépassent 80 ans, les espèces des forêts matures se raréfient ou disparaissent." : "Perturbations très rares : la forêt mature domine, les espèces des milieux ouverts et des jeunes stades disparaissent.") + expl, cnt >= 9 ? "ok" : "warn");
    }
    k.draw(render);
    dd.set(0.2); sample();
    var Lp = k.loop(function(dt){ T += dt;
      if (demo){ demo.t += dt; var nx = demo.ph + 1;
        if (nx < DEMO.length && demo.t >= DEMO[nx][0] - 0.9){ var u = D.ease((demo.t - DEMO[nx][0] + 0.9) / 0.9), a0 = Math.log(DEMO[demo.ph][1]), a1 = Math.log(DEMO[nx][1]); dd.set(Math.exp(a0 + (a1 - a0) * u)); if (u >= 1){ demo.ph = nx; dd.set(DEMO[nx][1]); sample(); if (nx === DEMO.length - 1) demo = null; } } }
      var yrs = dt * 2, d = dd.value / 100; year += yrs;
      P.forEach(function(p){ p.a += yrs; if (rng() < d * yrs){ p.a = 0; p.ev = Math.floor(rng() * 3); } });
      if (!drag) yaw += dt * 0.05; render(); });
    Lp.play();
  }
});

})();
