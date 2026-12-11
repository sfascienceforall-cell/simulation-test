/* Chapitre 4 · Génétique humaine, mutations et maladies génétiques */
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
  id: "b6-c04-risque", ch: "c04", tag: "Classique",
  titre: "Mucoviscidose : parents porteurs, fratrie, population",
  resume: "Trois situations, trois risques très différents : deux porteurs, la sœur saine d'un malade, un couple au hasard.",
  but: "La mucoviscidose est une maladie autosomique récessive (N : allèle normal, m : allèle de la maladie). « Deux porteurs » : les enfants naissent l'un après l'autre, chaque parent transmet un allèle au hasard ; les familles déjà nées s'accrochent au mur et le compteur cumule les enfants atteints. « Fratrie saine » : la sœur saine d'un enfant malade est-elle porteuse ? « Au hasard » : des couples sont tirés dans une foule. Touche une personne pour lire son génotype.",
  aRetenir: "Deux porteurs (Nm × Nm) : 1/4 d'enfants atteints à chaque naissance. Un enfant sain de parents porteurs est porteur avec la probabilité 2/3 (et non 1/2), car mm est exclu. Dans la population, le risque pour un couple pris au hasard est f²/4 si f est la proportion de porteurs : très faible, mais pas nul.",
  piege: "« 1/4 » est un risque pour chaque enfant, pas une garantie sur la fratrie : une famille de 4 enfants peut très bien n'avoir aucun enfant atteint (probabilité (3/4)⁴ ≈ 32 %) ou en avoir deux. Et être porteur ne rend pas malade.",
  build: function(k, S){
    var D = window.B6S, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 1.48 : 0.98});
    var mode = k.seg("Situation", [["p", "Deux porteurs"], ["s", "Fratrie saine"], ["g", "Au hasard"]], "p", function(){ restart(); });
    var F = k.slider("Porteurs dans la population : 1 personne sur", 10, 100, 1, 30, "", function(){ crowdMake(); });
    var n = k.slider("Enfants par famille (mode « Deux porteurs »)", 1, 6, 1, 4, "", function(){ restart(); });
    k.button("Nouvelle série", function(){ seed++; restart(); crowdMake(); });
    var ro = k.readouts(["Risque pour un enfant", "Soit 1 sur", "Familles avec au moins 1 enfant atteint"]);
    var note = k.note("", "");
    var CN = "#2f9e6e", CM = "#d9503a", seed = 4, fam = 0, tF = 0, kids = [], prevKids = null, hist = [], tot = {f: 0, a: 0, k: 0, m: 0}, hits = [], tip = null, T = 0, T0 = 0;
    var crowd = [], pick = null, tP = 0, picks = 0, both = 0, ST = 0.6, DT = 1.25;
    var SHIRT = ["#4c78b5", "#c6683d", "#5b9a6e", "#8c5fb0", "#d0a040", "#3f8e9c", "#b84b6b"], HAIR = ["#3b2a20", "#6b4a2e", "#1f1a17", "#a5743f", "#2a211c"], SKIN = ["#eac2a0", "#d9a27c", "#b07a55", "#f0cfb0", "#8d5a3c"];
    var KSH = ["#7d8fa6", "#a7826a", "#7f9a83", "#9a8aa8", "#b39a6a", "#6f8f94", "#a87a82", "#8c8f7a"], KPA = ["#3d4656", "#4a4038", "#2f3a46", "#5a5048", "#384a4a"];
    function newFam(){ var r = B.rng(seed * 7919 + fam * 131 + n.value); kids = []; for (var j = 0; j < n.value; j++) kids.push({a: r() < 0.5 ? "N" : "m", b: r() < 0.5 ? "N" : "m", sh: KSH[Math.floor(r() * 8)], pa: KPA[Math.floor(r() * 5)], hr: HAIR[Math.floor(r() * 5)], g: r() < 0.5}); }
    function archive(){ hist.push(kids); if (hist.length > 12) hist.shift(); tot.f++; var am = kids.filter(function(z){ return z.a === "m" && z.b === "m"; }).length; tot.k += kids.length; tot.m += am; if (am) tot.a++; fam++; }
    /* démarrage : trois familles déjà nées (vrais tirages), la quatrième commence */
    function preFill(){ for (var q = 0; q < 3; q++){ newFam(); archive(); } prevKids = kids; newFam(); tF = ST + DT * 1.1; }
    function restart(){ fam = 0; tF = 0; hist = []; tot = {f: 0, a: 0, k: 0, m: 0}; tip = null; prevKids = null; newFam(); preFill(); }
    function crowdMake(){ var r = B.rng(seed * 104729 + F.value); crowd = []; for (var i = 0; i < 60; i++) crowd.push({car: r() < 1 / F.value, sh: SHIRT[Math.floor(r() * 7)], hr: HAIR[Math.floor(r() * 5)], sk: SKIN[Math.floor(r() * 5)], g: r() < 0.5, h: 0.9 + r() * 0.2}); picks = 0; both = 0; pick = null; tP = 0; }
    function grp(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    function geno(a, b){ return a === "m" && b === "N" ? "Nm" : a + b; }
    /* étiquette génotype sobre, centrée sous les pieds */
    function badge(ctx, x, y, g, txt){ D.tag(ctx, txt || g, x, y, {s: 12, c: g === "mm" ? "#a3281a" : "#1d2a3a"}); }
    function gamete(ctx, x, y, al, egg, t){
      var col = al === "N" ? CN : CM, r = egg ? 12 : 9;
      if (!egg){ ctx.save(); ctx.strokeStyle = D.sh(col, -0.2, 0.8); ctx.lineWidth = 1.6; ctx.beginPath(); for (var q = 0; q < 12; q++){ var xx = x - r - q * 1.8, yy = y + Math.sin(t * 18 + q * 0.9) * 2.2 * q / 12; if (q) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); }
      S.draw.glow(c, x, y, r * 2.4, col, 0.35); D.ball(c.ctx, x, y, r, col); D.T(ctx, al, x, y + 0.5, {s: 12, w: 800, c: "#fff"});
    }
    /* échelle logarithmique des trois risques */
    function riskStrip(ctx, W, rr, cur){
      var x0 = 10, w = W - 20, y = 8, h = 46; D.card(ctx, x0, y, w, h, {r: 9, stroke: false});
      var hint = false;
      D.T(ctx, mob ? "Risque (échelle log.)" : "Risque pour un enfant (échelle log.)", x0 + 10, y + 12, {s: 11, w: 800, c: "#5f6b7a", a: "left"});
      var L = x0 + 60, R = x0 + w - 50, ay = y + 32, X = function(p){ return L + (D.cl(Math.log10(p), -5, 0) + 5) / 5 * (R - L); };
      D.T(ctx, "0,001 %", L - 8, ay, {s: 11, w: 700, c: "#8a95a3", a: "right"}); D.T(ctx, "100 %", R + 8, ay, {s: 11, w: 700, c: "#8a95a3", a: "left"});
      ctx.strokeStyle = "#d3d9e0"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(L, ay); ctx.lineTo(R, ay); ctx.stroke();
      [1e-4, 1e-3, 1e-2, 1e-1].forEach(function(t){ D.cap(ctx, X(t), ay - 3, X(t), ay + 3, 1.2, "#b3bcc7"); });
      rr.forEach(function(q){ var on = q[2] === cur, x = X(q[0]); if (on){ S.draw.glow(c, x, ay, 16, CM, 0.35); if (!hint || !mob) D.T(ctx, q[1], x0 + w - 10, y + 12, {s: 11, w: 800, c: "#a3281a", a: "right"}); } D.ball(ctx, x, ay, on ? 6.5 : 4.5, on ? CM : "#8a97a8"); });
    }
    function famPhoto(ctx, x, y, w, h, ks){
      var gfr = ctx.createLinearGradient(x, y, x + w, y + h); gfr.addColorStop(0, "#c9a458"); gfr.addColorStop(0.5, "#8b6a2c"); gfr.addColorStop(1, "#c9a458");
      ctx.save(); ctx.shadowColor = "rgba(40,25,10,.3)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; ctx.fillStyle = gfr; ctx.fillRect(x, y, w, h); ctx.restore();
      var gi = ctx.createLinearGradient(0, y, 0, y + h); gi.addColorStop(0, "#eaf1f6"); gi.addColorStop(0.6, "#f3ecdf"); gi.addColorStop(1, "#c9b08a"); ctx.fillStyle = gi; ctx.fillRect(x + 4, y + 4, w - 8, h - 8);
      var m = ks.length, any = false; ctx.save(); ctx.beginPath(); ctx.rect(x + 4, y + 4, w - 8, h - 8); ctx.clip();
      ks.forEach(function(kk, j){ var g = geno(kk.a, kk.b), xx = x + 4 + (w - 8) * (j + 0.5) / m, ph = (h - 10) * 0.92; if (g === "mm") any = true;
        D.person(ctx, xx, y + h - 6, ph, {child: true, shirt: kk.sh, pants: kk.pa, hair: kk.hr, long: kk.g});
        if (g === "mm") D.ball(ctx, xx, y + h - 6 - ph - 3, 2.6, CM); });
      ctx.restore();
      if (any){ ctx.strokeStyle = CM; ctx.lineWidth = 2; ctx.strokeRect(x - 2.5, y - 2.5, w + 5, h + 5); }
    }
    function room(ctx, W, H, fy){
      var g = ctx.createLinearGradient(0, 0, 0, fy); g.addColorStop(0, "#f6efe4"); g.addColorStop(1, "#e7d9c5"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, fy);
      for (var x = 14; x < W; x += 28){ ctx.fillStyle = "rgba(160,130,95,.07)"; ctx.fillRect(x, 0, 8, fy); }
      var gf = ctx.createLinearGradient(0, fy, 0, H); gf.addColorStop(0, "#b98a5e"); gf.addColorStop(1, "#d6ab7d"); ctx.fillStyle = gf; ctx.fillRect(0, fy, W, H - fy);
      ctx.strokeStyle = "rgba(90,55,30,.22)"; ctx.lineWidth = 1; var vx = W / 2, vy = fy - (H - fy) * 1.6;
      for (var i = -12; i <= 12; i++){ var xb = W / 2 + i * W / 9; ctx.beginPath(); ctx.moveTo(vx + (xb - vx) * (fy - vy) / (H - vy), fy); ctx.lineTo(xb, H); ctx.stroke(); }
      ctx.fillStyle = "#f8f3ea"; ctx.fillRect(0, fy - 7, W, 7); ctx.fillStyle = "rgba(90,60,30,.25)"; ctx.fillRect(0, fy, W, 2);
      var gs = ctx.createLinearGradient(0, fy, 0, fy + 40); gs.addColorStop(0, "rgba(60,35,15,.22)"); gs.addColorStop(1, "rgba(60,35,15,0)"); ctx.fillStyle = gs; ctx.fillRect(0, fy + 2, W, 40);
    }
    function decor(ctx, W, H, fy){
      var ry = H - (mob ? 60 : 64), g = ctx.createRadialGradient(W / 2, ry, 10, W / 2, ry, W * 0.48); g.addColorStop(0, "rgba(150,62,52,.55)"); g.addColorStop(0.8, "rgba(130,52,45,.45)"); g.addColorStop(1, "rgba(130,52,45,0)");
      ctx.save(); ctx.translate(W / 2, ry); ctx.scale(1, 0.16); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, W * 0.46, 0, 6.2832); ctx.fill(); ctx.restore();
      var lx = mob ? 16 : 24, ly = fy + 30; D.shadow(ctx, lx, ly, 18, 4, 0.3); D.cap(ctx, lx, ly, lx, ly - fy * 0.42, 3, "#3a3a3a");
      var gl = ctx.createLinearGradient(lx - 16, 0, lx + 16, 0); gl.addColorStop(0, "#f7e7c4"); gl.addColorStop(1, "#d8c095"); ctx.fillStyle = gl; ctx.beginPath(); var lt = ly - fy * 0.42; ctx.moveTo(lx - 10, lt - 22); ctx.lineTo(lx + 10, lt - 22); ctx.lineTo(lx + 17, lt + 4); ctx.lineTo(lx - 17, lt + 4); ctx.closePath(); ctx.fill();
      S.draw.glow(c, lx, lt + 6, 40, "#ffd98a", 0.35);
      var px = W - (mob ? 22 : 30), py = fy + 34; D.shadow(ctx, px, py, 20, 5, 0.3);
      for (var i = 0; i < 9; i++){ var a = -1.57 + (i - 4) * 0.32, L = 30 + (i % 3) * 8; ctx.save(); ctx.translate(px, py - 24); ctx.rotate(a + 1.57); ctx.fillStyle = i % 2 ? "#3f7d4a" : "#2f6a3c"; ctx.beginPath(); ctx.ellipse(0, -L / 2, 5, L / 2, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
      var gp = ctx.createLinearGradient(px - 13, 0, px + 13, 0); gp.addColorStop(0, "#c77a4e"); gp.addColorStop(1, "#8e4f2f"); ctx.fillStyle = gp; ctx.beginPath(); ctx.moveTo(px - 14, py - 26); ctx.lineTo(px + 14, py - 26); ctx.lineTo(px + 10, py); ctx.lineTo(px - 10, py); ctx.closePath(); ctx.fill();
    }
    function square(ctx, W, H, fy){
      var g = ctx.createLinearGradient(0, 0, 0, fy); g.addColorStop(0, "#cfe3f3"); g.addColorStop(1, "#eef4f8"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, fy);
      var bx = 0, r = B.rng(77), cols = ["#d8c3a5", "#c9b79c", "#e3d3bb", "#bfa98c", "#d4bfa3"];
      while (bx < W){ var bw = 60 + r() * 70, bh = fy * (0.45 + r() * 0.4), col = cols[Math.floor(r() * 5)], gb = ctx.createLinearGradient(bx, 0, bx + bw, 0); gb.addColorStop(0, D.sh(col, 0.12)); gb.addColorStop(1, D.sh(col, -0.12)); ctx.fillStyle = gb; ctx.fillRect(bx, fy - bh, bw - 2, bh);
        ctx.fillStyle = "rgba(60,80,110,.42)"; for (var wy = fy - bh + 12; wy < fy - 22; wy += 24) for (var wx = bx + 9; wx < bx + bw - 16; wx += 18) ctx.fillRect(wx, wy, 9, 13); bx += bw; }
      var gf = ctx.createLinearGradient(0, fy, 0, H); gf.addColorStop(0, "#b9b6ae"); gf.addColorStop(1, "#dedbd3"); ctx.fillStyle = gf; ctx.fillRect(0, fy, W, H - fy);
      ctx.strokeStyle = "rgba(80,80,80,.12)"; for (var y = fy + 8, s = 8; y < H; s *= 1.25, y += s){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    }
    function cradle(ctx, x, y, s, t){
      D.shadow(ctx, x, y + 4 * s, 34 * s, 7 * s, 0.3);
      var g = ctx.createLinearGradient(x - 30 * s, 0, x + 30 * s, 0); g.addColorStop(0, "#e9dcc8"); g.addColorStop(1, "#b9a587");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 32 * s, y - 34 * s); ctx.quadraticCurveTo(x - 30 * s, y, x, y); ctx.quadraticCurveTo(x + 30 * s, y, x + 32 * s, y - 34 * s); ctx.closePath(); ctx.fill();
      var gh = ctx.createRadialGradient(x - 3 * s, y - 40 * s, 1, x, y - 37 * s, 10 * s); gh.addColorStop(0, "#f6d8bd"); gh.addColorStop(1, "#d7a985"); ctx.fillStyle = gh; ctx.beginPath(); ctx.arc(x - 8 * s, y - 38 * s + Math.sin(t * 2) * 0.8, 8 * s, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "#f3eee6"; D.rr(ctx, x - 26 * s, y - 36 * s, 52 * s, 14 * s, 7 * s); ctx.fill(); ctx.strokeStyle = "rgba(120,100,70,.4)"; ctx.lineWidth = 1; ctx.stroke();
    }
    c.pointer(function(t, p){ if (t !== "down") return; var best = null, bd = 1e9; hits.forEach(function(h){ if (p.x > h.x - h.w && p.x < h.x + h.w && p.y > h.y0 && p.y < h.y1){ var d = Math.abs(p.x - h.x); if (d < bd){ bd = d; best = h; } } }); tip = best ? {x: best.x, y: best.y0, txt: best.txt, at: T} : null; });
    var bubOn = false;
    function hit(x, y0, y1, w, g, txt){ hits.push({x: x, y0: y0, y1: y1, w: w, g: g, txt: txt}); }

    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, m = mode.value, f = 1 / F.value, i, j;
      var rP = 0.25, rS = 2 / 3 * f * 0.25, rG = f * f * 0.25, risk = m === "p" ? rP : m === "s" ? rS : rG;
      hits = []; c.clear(); bubOn = false;
      var fy = m === "g" ? H * (mob ? 0.33 : 0.36) : H * (mob ? 0.42 : 0.46);
      if (m === "g") square(ctx, W, H, fy); else { room(ctx, W, H, fy); decor(ctx, W, H, fy); }
      riskStrip(ctx, W, [[rP, "deux porteurs : 25 %", "p"], [rS, "sœur saine : " + S.fmt(rS * 100, rS < 0.01 ? 3 : 2) + " %", "s"], [rG, "couple au hasard : " + S.fmt(rG * 100, 3) + " %", "g"]], m);
      var top = 64;
      if (m === "p"){
        /* affiche : l'échiquier */
        var pw = mob ? 104 : 134, ph = fy - top - 14, px = W - pw - 12, py = top;
        D.card(ctx, px, py, pw, ph, {r: 4, fill: "#fffdf8", stroke: false});
        D.T(ctx, "Nm × Nm", px + pw / 2, py + 13, {s: 11, w: 800, c: "#5f6b7a"});
        var cs = Math.min((pw - 36) / 2, (ph - 54) / 2), gx = px + (pw - 2 * cs) / 2 + 8, gy = py + 33, gam = ["N", "m"];
        for (i = 0; i < 2; i++){ D.T(ctx, gam[i], gx + cs * (i + 0.5), gy - 9, {s: 11, w: 800, c: "#5f6b7a"}); D.T(ctx, gam[i], gx - 9, gy + cs * (i + 0.5), {s: 11, w: 800, c: "#5f6b7a"});
          for (j = 0; j < 2; j++){ var gg = geno(gam[i], gam[j]), col = gg === "mm" ? "#c7503d" : gg === "NN" ? "#5b9c7c" : "#c99a3c"; var gr = ctx.createLinearGradient(0, gy + i * cs, 0, gy + (i + 1) * cs); gr.addColorStop(0, D.sh(col, 0.2)); gr.addColorStop(1, col); ctx.fillStyle = gr; D.rr(ctx, gx + j * cs + 1, gy + i * cs + 1, cs - 2, cs - 2, 3); ctx.fill(); D.T(ctx, gg, gx + j * cs + cs / 2, gy + i * cs + cs / 2, {s: 12, w: 800, c: "#fff"}); } }
        D.T(ctx, "1/4 atteint (mm)", px + pw / 2, gy + 2 * cs + 12, {s: 11, w: 800, c: "#a3281a"});
        /* photos des familles déjà nées */
        var fw = mob ? 62 : 74, fh = mob ? 50 : 58, gap = mob ? 8 : 10, nPh = Math.max(1, Math.floor((px - 20) / (fw + gap))), shown = hist.slice(-nPh);
        for (i = 0; i < shown.length; i++) famPhoto(ctx, 12 + i * (fw + gap), top + (i % 2) * 4, fw, fh, shown[i]);
        /* naissances déjà faites dans la famille en cours (pour le compteur) */
        var pre = {b: 0, m: 0}; kids.forEach(function(z, q){ if ((tF - ST - q * DT) / 0.75 >= 1){ pre.b++; if (z.a === "m" && z.b === "m") pre.m++; } });
        /* compteur cumulé (loi des grands nombres) */
        var ck = tot.k + pre.b, cm = tot.m + pre.m, pct = ck ? cm / ck * 100 : 0;
        /* compteur en grand, au-dessus des têtes des parents */
        var lab = "atteints : ", fr0 = cm + " / " + ck, pc0 = "≈ " + S.fmt(pct, 0) + " %", fz = mob ? 18 : 20, wl = D.tw(ctx, lab, 12, 800), wf = D.tw(ctx, fr0, fz, 800), wq = D.tw(ctx, pc0, fz, 800), cxw = wl + wf + wq + 40;
        var cxx = D.cl(W * 0.52 - cxw / 2, 12, px - 10 - cxw), cyy = mob ? 128 : 130;
        D.card(ctx, cxx, cyy, cxw, 36, {r: 18, fill: "rgba(255,255,255,.92)", stroke: false});
        D.T(ctx, lab, cxx + 14, cyy + 19, {s: 12, w: 800, c: "#5f6b7a", a: "left"}); D.T(ctx, fr0, cxx + 14 + wl, cyy + 18, {s: fz, w: 800, c: "#13233a", a: "left"}); D.T(ctx, pc0, cxx + cxw - 14, cyy + 18, {s: fz, w: 800, c: "#a3281a", a: "right"});
        /* parents */
        var hp = H * (mob ? 0.27 : 0.31), pfy = fy + (H - fy) * 0.3, xF = W * (mob ? 0.42 : 0.42), xM = W * (mob ? 0.63 : 0.62);
        var pF = D.person(ctx, xF, pfy, hp, {shirt: "#4f6f9a", pants: "#2e3442", hair: "#3b2a20"}), pM = D.person(ctx, xM, pfy, hp * 0.95, {shirt: "#b5536a", pants: "#3a3046", hair: "#5a3a26", long: true});
        D.tag(ctx, "Nm", xF - pF.sw - 8, pfy - hp * 0.18, {s: 12, a: "right"}); D.tag(ctx, "Nm", xM + pF.sw + 8, pfy - hp * 0.18, {s: 12, a: "left"});
        hit(xF, pF.top, pfy, pF.sw * 1.3, "Nm", "père : porteur sain (Nm)"); hit(xM, pM.top, pfy, pF.sw * 1.3, "Nm", "mère : porteuse saine (Nm)");
        /* enfants, centrés sous les parents */
        var bub = null, N = kids.length, hc = H * (mob ? 0.21 : 0.23), cfy = H - (mob ? 32 : 34), born = 0, bornM = 0, mid = (xF + xM) / 2, sp = Math.min(mob ? 58 : 86, (W - 30) / N);
        var x0k = D.cl(mid - (N - 1) * sp / 2, 15 + sp / 2 - sp / 2 + 18, W - 18 - (N - 1) * sp);
        for (j = 0; j < N; j++){
          var kx = x0k + j * sp, kk = kids[j], g = geno(kk.a, kk.b), t0 = ST + j * DT, tt = (tF - t0) / 0.75, pk = prevKids && prevKids[j];
          if (tt < 1 && pk){ var al = tt < 0 ? 1 : 1 - D.ease(tt); D.person(ctx, kx, cfy, hc, {child: true, shirt: pk.sh, pants: pk.pa, hair: pk.hr, long: pk.g, alpha: al}); if (al > 0.5) badge(ctx, kx, cfy + 18, geno(pk.a, pk.b)); }
          if (tt < 0) continue;
          if (tt > 0.65 && tt < 1.8) S.draw.glow(c, kx, cfy - hc * 0.5, hc * 0.7, "#ffe6a0", 0.5 * (1 - Math.abs(tt - 1.1) / 0.7));
          if (tt < 1){
            var e = D.ease(tt), tx = kx, ty = cfy - hc * 0.75;
            gamete(ctx, xF + (tx - xF) * e, pF.chest + (ty - pF.chest) * e - Math.sin(e * Math.PI) * 40, kk.a, false, T);
            gamete(ctx, xM + (tx - xM) * e, pM.chest + (ty - pM.chest) * e - Math.sin(e * Math.PI) * 40, kk.b, true, T); continue;
          }
          born++; if (g === "mm") bornM++;
          var ap = D.cl((tt - 1) * 3, 0, 1);
          if (g === "mm"){ ctx.save(); ctx.globalAlpha = ap; var hg = ctx.createRadialGradient(kx, cfy, 2, kx, cfy, hc * 0.36); hg.addColorStop(0, "rgba(230,90,70,.5)"); hg.addColorStop(1, "rgba(230,90,70,0)"); ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(kx, cfy, hc * 0.36, hc * 0.09, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
          var pc = D.person(ctx, kx, cfy, hc * (0.7 + 0.3 * D.ease(ap)), {child: true, shirt: kk.sh, pants: kk.pa, hair: kk.hr, long: kk.g, alpha: 0.3 + 0.7 * ap});
          if (ap > 0.5) badge(ctx, kx, cfy + 18, g);
          hit(kx, pc.top, cfy + 28, Math.max(18, hc * 0.18), g, g === "mm" ? "enfant atteint (mm)" : g === "NN" ? "enfant sain, non porteur (NN)" : "enfant porteur sain (Nm)");
          var since = (tF - t0 - 0.75);
          if (g === "mm" && since < 2.2) bub = {x: kx, y: pc.top + hc * 0.12, s: since};
        }
        bubOn = !!bub; if (bub){ var bx = D.cl(bub.x - 62, 6, W - 130), by = bub.y - hc * 0.12 - 20; ctx.save(); ctx.globalAlpha = D.cl(bub.s * 4, 0, 1) * D.cl((2.2 - bub.s) * 3, 0, 1); D.card(ctx, bx, by - 15, 124, 30, {r: 15, fill: "rgba(255,255,255,.95)", stroke: false}); ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.beginPath(); ctx.moveTo(bub.x - 6, by + 14); ctx.lineTo(bub.x, by + 22); ctx.lineTo(bub.x + 6, by + 14); ctx.fill(); D.T(ctx, "1 chance sur 4", bx + 62, by, {s: 13, w: 800, c: "#a3281a"}); ctx.restore(); }
        ro.set(2, tot.a + " sur " + tot.f + " (attendu " + S.fmt((1 - Math.pow(0.75, n.value)) * 100, 0) + " %)");
        note.set("Famille n° " + (tot.f + 1) + " en cours. Depuis le début : " + cm + " enfant" + (cm > 1 ? "s" : "") + " atteint" + (cm > 1 ? "s" : "") + " sur " + ck + " (" + S.fmt(pct, 0) + " %) : plus il y a de naissances, plus on se rapproche de 25 %. Chaque naissance est un nouveau tirage : 1 chance sur 4 d'être mm. Sur " + n.value + " enfant" + (n.value > 1 ? "s" : "") + ", la probabilité qu'au moins un soit atteint est 1 − (3/4)<sup>" + n.value + "</sup> = " + S.fmt((1 - Math.pow(0.75, n.value)) * 100, 1) + " %.", "");
      } else if (m === "s"){
        /* ardoise : le calcul en grand */
        var cw2 = mob ? W - 24 : W * 0.52, chh = 78;
        D.card(ctx, 12, top, cw2, chh, {r: 6, fill: "#26443a", stroke: "#6b4a2e", lw: 3});
        D.T(ctx, "Risque pour l'enfant du couple :", 22, top + 15, {s: 11, w: 700, c: "#cfe3d8", a: "left"});
        D.T(ctx, "2/3 × 1/" + F.value + " × 1/4 = 1/" + grp(1 / rS), 22, top + 40, {s: 18, w: 800, c: "#fff", a: "left", mono: true});
        D.T(ctx, mob ? "porteuse × porteur × enfant mm" : "sœur porteuse × conjoint porteur × mm", 22, top + 63, {s: 11, w: 700, c: "#a9cbbb", a: "left"});
        var hp2 = H * (mob ? 0.25 : 0.29), pfy2 = fy + (H - fy) * 0.2, xF2 = W * (mob ? 0.14 : 0.22), xM2 = W * (mob ? 0.31 : 0.42);
        var a1 = D.person(ctx, xF2, pfy2, hp2, {shirt: "#4f6f9a", grey: true}), a2 = D.person(ctx, xM2, pfy2, hp2 * 0.95, {shirt: "#9b5a77", grey: true, long: true});
        badge(ctx, xF2, pfy2 + 16, "Nm"); badge(ctx, xM2, pfy2 + 16, "Nm");
        hit(xF2, a1.top, pfy2, a1.sw * 1.3, "Nm", "parent : porteur sain (il a un enfant malade)"); hit(xM2, a2.top, pfy2, a2.sw * 1.3, "Nm", "parent : porteuse saine");
        var ha = H * (mob ? 0.31 : 0.36), afy = H - 36, xs = [W * 0.13, W * 0.37, W * 0.62, W * 0.87];
        var br = D.person(ctx, xs[0], afy, ha, {shirt: "#5b7f62", hair: "#3b2a20"}); badge(ctx, xs[0], afy + 19, "mm", mob ? "mm" : "mm · atteint");
        hit(xs[0], br.top, afy + 28, br.sw * 1.3, "mm", "frère atteint de mucoviscidose");
        var pulse = 0.5 + 0.5 * Math.sin(T * 3);
        S.draw.glow(c, xs[1], afy - ha * 0.5, ha * 0.55, "#f0c040", 0.16 + 0.1 * pulse);
        var si = D.person(ctx, xs[1], afy, ha * 0.96, {shirt: "#d0a040", hair: "#6b4a2e", long: true});
        var cyc = Math.floor(T / 0.9) % 3;
        badge(ctx, xs[1], afy + 19, "Nm", mob ? "Nm ?" : "Nm ? (2 sur 3)");
        hit(xs[1], si.top, afy + 28, si.sw * 1.3, "?", "sœur saine : NN (1/3) ou porteuse Nm (2/3)");
        var pa = D.person(ctx, xs[2], afy, ha, {shirt: "#3f6fa0", hair: "#1f1a17"}); badge(ctx, xs[2], afy + 19, "N?", mob ? "N ?" : "N ? (1 sur " + F.value + ")");
        hit(xs[2], pa.top, afy + 28, pa.sw * 1.3, "N?", "conjoint pris au hasard : porteur avec la probabilité 1/" + F.value);
        cradle(ctx, xs[3], afy, mob ? 0.8 : 1, T); D.tag(ctx, S.fmt(rS * 100, 2) + " %", xs[3], afy + 19, {s: 12, c: "#a3281a"});
        hit(xs[3], afy - 50, afy + 28, 30, "?", "futur enfant : atteint avec la probabilité 2/3 × 1/" + F.value + " × 1/4");
        /* bulle : les génotypes possibles de la sœur */
        var bw = 212, bh = 72, bxx = W - bw - 12, byy = mob ? top + chh + 10 : top;
        D.card(ctx, bxx, byy, bw, bh, {r: 14, stroke: false});
        for (i = 1; i <= 3; i++){ var tq = i / 4, qx = bxx + 30 + (xs[1] + si.hr * 1.6 - bxx - 30) * tq, qy = byy + bh + (si.top - 4 - byy - bh) * tq; D.card(ctx, qx - 6 + i, qy - 6 + i, 12 - 2 * i, 12 - 2 * i, {r: 6, sa: 0.12, blur: 4, stroke: false}); }
        D.T(ctx, "Sœur saine : quels génotypes ?", bxx + bw / 2, byy + 13, {s: 11, w: 800, c: "#5f6b7a"});
        var all = ["NN", "Nm", "mN", "mm"], cw3 = (bw - 20) / 4;
        all.forEach(function(gg, q){ var x0 = bxx + 10 + q * cw3, on = q < 3 && q === cyc, col = gg === "NN" ? "#5b9c7c" : "#c99a3c";
          ctx.fillStyle = q === 3 ? "#eceff3" : on ? col : D.sh(col, 0.72); D.rr(ctx, x0 + 2, byy + 25, cw3 - 4, 24, 5); ctx.fill();
          D.T(ctx, gg, x0 + cw3 / 2, byy + 37.5, {s: 12, w: 800, c: q === 3 ? "#9aa6b5" : on ? "#fff" : "#13233a"});
          if (q === 3) D.cap(ctx, x0 + 6, byy + 47, x0 + cw3 - 6, byy + 27, 2, CM); });
        D.T(ctx, "mm exclu → porteuse 2 fois sur 3", bxx + bw / 2, byy + 61, {s: 11, w: 800, c: "#9a6a0c"});
        ro.set(2, "—");
        note.set("La sœur est saine : mm est exclu, il reste NN, Nm et mN, trois cas également probables, dont deux porteurs → 2/3. Avec un conjoint pris au hasard (porteur 1 fois sur " + F.value + ") : 2/3 × 1/" + F.value + " × 1/4 = 1/" + grp(1 / rS) + ", soit environ " + S.fmt(rS / rG, 0) + " fois le risque d'un couple pris au hasard.", "");
      } else {
        /* foule sur une place */
        var rows = 5, per = 12, carriers = 0;
        if (tP > 1.6 || !pick){ tP = 0; var a = Math.floor(Math.random() * 60), b2 = Math.floor(Math.random() * 59); if (b2 >= a) b2++; pick = [a, b2]; picks++; if (crowd[a].car && crowd[b2].car) both++; }
        var pos = [];
        for (var rI = 0; rI < rows; rI++){ var dep = rI / (rows - 1), yy2 = fy + 22 + (H - fy - 50) * Math.pow(dep, 0.9), hh2 = (mob ? 34 : 44) + dep * (mob ? 40 : 54);
          for (var q = 0; q < per; q++){ var idx = rI * per + q, pp = crowd[idx]; pos[idx] = [W * (q + 0.5 + (rI % 2 ? 0.25 : -0.15)) / per, yy2, hh2 * pp.h]; } }
        if (pick){ var A = pos[pick[0]], Bq = pos[pick[1]]; ctx.save(); ctx.strokeStyle = "rgba(31,75,158,.55)"; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(A[0], A[1] - A[2] - 6); ctx.quadraticCurveTo((A[0] + Bq[0]) / 2, Math.min(A[1] - A[2], Bq[1] - Bq[2]) - 50, Bq[0], Bq[1] - Bq[2] - 6); ctx.stroke(); ctx.restore(); }
        for (i = 0; i < 60; i++){ var cp = crowd[i], ps = pos[i], sel = pick && (pick[0] === i || pick[1] === i);
          if (cp.car) carriers++;
          if (sel) S.draw.glow(c, ps[0], ps[1] - ps[2] * 0.5, ps[2] * 0.6, "#1f4b9e", 0.25);
          var pr = D.person(ctx, ps[0], ps[1], ps[2], {shirt: cp.sh, hair: cp.hr, skin: cp.sk, long: cp.g});
          if (cp.car) D.ball(ctx, ps[0], pr.top - 7, 4.2, "#e08a1c");
          hit(ps[0], pr.top - 10, ps[1], Math.max(8, pr.sw * 1.1), cp.car ? "Nm" : "NN", cp.car ? "porteur sain (il l'ignore souvent)" : "non porteur"); }
        var lw2 = mob ? W - 24 : 330; D.card(ctx, 12, top, lw2, 82, {r: 10, fill: "rgba(255,255,255,.92)", stroke: false});
        D.T(ctx, "Risque pour un enfant :", 24, top + 16, {s: 11, w: 800, c: "#5f6b7a", a: "left"});
        D.T(ctx, "1 sur " + grp(1 / rG), 24, top + 39, {s: 22, w: 800, c: "#a3281a", a: "left"});
        D.ball(ctx, 28, top + 65, 4.5, "#e08a1c"); D.T(ctx, carriers + " porteur" + (carriers > 1 ? "s" : "") + " sur 60 · " + picks + " couple" + (picks > 1 ? "s" : "") + ", " + both + " à risque", 38, top + 65, {s: 11, w: 700, c: "#13233a", a: "left"});
        ro.set(2, "—");
        note.set("Pour un couple pris au hasard, il faut que les deux soient porteurs (1/" + F.value + " × 1/" + F.value + ") puis que l'enfant reçoive m des deux (1/4) : (1/" + F.value + ")² × 1/4 = 1/" + grp(1 / rG) + ". Dans la foule, les porteurs (point orange) sont tirés au hasard : " + carriers + " sur 60 ici, " + S.fmt(60 / F.value, 1) + " attendus. Ordre de grandeur réel en Europe : environ 1 personne sur 25 à 30 est porteuse, soit une naissance atteinte sur 2 500 à 3 600 environ.", "");
      }
      if (T - T0 < 5 && !tip && !bubOn && m !== "s"){ ctx.save(); ctx.globalAlpha = D.cl((5 - (T - T0)) * 2, 0, 1); D.tag(ctx, "Touche une personne pour lire son génotype", W / 2, m === "p" ? H * (mob ? 0.66 : 0.68) : m === "s" ? top + (mob ? 168 : 96) : H - 18, {s: 12, c: "#1f4b9e"}); ctx.restore(); }
      /* info-bulle */
      if (tip && T - tip.at < 4){ var tw = D.tw(ctx, tip.txt, 12, 800) + 20, tx2 = D.cl(tip.x - tw / 2, 6, W - tw - 6), ty2 = Math.max(6, tip.y - 34);
        D.card(ctx, tx2, ty2, tw, 28, {r: 8, fill: "#13233a", stroke: false}); D.T(ctx, tip.txt, tx2 + tw / 2, ty2 + 14.5, {s: 12, w: 800, c: "#fff"}); }
      else tip = null;
      ro.set(0, S.fmt(risk * 100, risk < 0.01 ? 3 : 2) + " %"); ro.set(1, grp(1 / risk));
    }
    crowdMake(); restart();
    k.draw(render);
    var L = k.loop(function(dt){ T += dt; tF += dt; tP += dt; if (mode.value === "p" && tF > ST + kids.length * DT + 2.4){ archive(); prevKids = kids; newFam(); tF = 0; } render(); });
    L.play();
  }
});

var CODON = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG", BASES = "UCAG";
var AA3 = {F: "Phe", L: "Leu", S: "Ser", Y: "Tyr", "*": "Stop", C: "Cys", W: "Trp", P: "Pro", H: "His", Q: "Gln", R: "Arg", I: "Ile", M: "Met", T: "Thr", N: "Asn", K: "Lys", V: "Val", A: "Ala", D: "Asp", E: "Glu", G: "Gly"};
function translate(rna){
  var out = [];
  for (var i = 0; i + 3 <= rna.length; i += 3){
    var c = rna.substr(i, 3), idx = BASES.indexOf(c[0]) * 16 + BASES.indexOf(c[1]) * 4 + BASES.indexOf(c[2]);
    out.push({c: c, a: AA3[CODON[idx]]});
    if (CODON[idx] === "*") break;
  }
  return out;
}

SFA.sim({
  id: "b6-c04-mutation", ch: "c04", tag: "Originale",
  titre: "Une mutation, une protéine : de l'ADN à la drépanocytose",
  resume: "Change une lettre de l'ADN, insère ou supprime une base : lis l'effet sur la suite des acides aminés.",
  but: "Début du gène de la chaîne β de l'hémoglobine (30 nucléotides, brin codant). Touche une base de l'ADN du haut pour choisir la position (ou utilise le curseur), puis le type de mutation et la nouvelle base. Les perles en rouge sont les acides aminés qui changent. Le bouton reproduit la mutation de la drépanocytose.",
  aRetenir: "Une substitution peut être silencieuse (même acide aminé), faux-sens (autre acide aminé) ou non-sens (codon stop prématuré). Une insertion ou une délétion d'un nombre de bases non multiple de 3 décale tout le cadre de lecture : tous les acides aminés suivants changent. Dans la drépanocytose, un seul changement GAG → GTG remplace Glu par Val (6e acide aminé de la chaîne β, 7e codon avec l'AUG initial).",
  piege: "Une mutation ne change pas toujours la protéine (code redondant) et un seul acide aminé modifié peut suffire à provoquer une maladie. Une mutation n'est pas forcément héréditaire : seules celles des cellules de la lignée germinale se transmettent.",
  build: function(k, S){
    var c = k.canvas(window.innerWidth < 760 ? 400 : 390), P = S.draw.palette;
    var SEQ = "ATGGTGCACCTGACTCCTGAGGAGAAGTCT";
    var type = k.seg("Mutation", [["s", "Substitution"], ["i", "Insertion"], ["d", "Délétion"]], "s");
    var pos = k.slider("Position dans la séquence (1 à 30)", 1, 30, 1, 20, "");
    var nb = k.select("Nouvelle base", ["A", "C", "G", "T"], "T");
    k.button("Drépanocytose (A → T en position 20)", function(){ type.set("s"); pos.set(20); nb.set("T"); });
    var ro = k.readouts(["Type de mutation", "Acides aminés modifiés"]);
    var note = k.note("", "");
    var BC = {A: "#2f7fd1", T: "#e07a1f", G: "#24775a", C: "#c43a7a"};
    function rna(s){ return s.replace(/T/g, "U"); }
    c.pointer(function(t, p){ if (t !== "down" && t !== "drag") return; if (c._hit){ c._hit.forEach(function(h){ if (p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h) pos.set(h.i + 1); }); } });
    k.draw(function(){
      c.clear(); var t = type.value, p = pos.value - 1, b = nb.value, mut = SEQ, ctx = c.ctx, W = c.W, i;
      if (t === "s") mut = SEQ.slice(0, p) + b + SEQ.slice(p + 1); else if (t === "i") mut = SEQ.slice(0, p) + b + SEQ.slice(p); else mut = SEQ.slice(0, p) + SEQ.slice(p + 1);
      var o = translate(rna(SEQ)), m = translate(rna(mut)), mo = rna(SEQ), mm = rna(mut), changed = 0;
      var bs = (W - 20) / 15, bh = Math.min(22, bs - 2); c._hit = [];
      S.draw.text(c, "ADN (brin codant) : touche une base", 10, 10, {align: "left", size: 12.5, color: P.acc});
      for (var line = 0; line < 2; line++){
        var yn = 24 + line * 62, ym = yn + 27;
        for (i = 0; i < 15; i++){
          var gi = line * 15 + i, x = 10 + i * bs, base = SEQ[gi], isSel = gi === p;
          ctx.fillStyle = BC[base]; S.draw.rrect(c, x + 1, yn, bs - 2, bh, 4); ctx.fill();
          if (isSel){ ctx.lineWidth = 2.4; ctx.strokeStyle = P.ink; S.draw.rrect(c, x - 1, yn - 2, bs + 2, bh + 4, 5); ctx.stroke(); }
          S.draw.text(c, base, x + bs / 2, yn + bh / 2 + 0.5, {size: 12, color: "#fff"});
          c._hit.push({x: x, y: yn - 4, w: bs, h: bh + 8, i: gi});
          if (gi % 3 === 0) S.draw.line(c, x + 0.5, yn - 4, x + 0.5, yn - 1, "#7b8694", 1);
        }
        /* version mutée alignée sous la ligne */
        for (i = 0; i < 15; i++){
          var gj = line * 15 + i, x2 = 10 + i * bs, mb, hl = false;
          if (t === "s"){ mb = mut[gj]; hl = gj === p && mut[gj] !== SEQ[gj]; }
          else if (t === "i"){ if (gj < p) mb = mut[gj]; else if (gj === p){ mb = mut[gj]; hl = true; } else mb = mut[gj]; }
          else { mb = mut[gj]; if (gj === p) hl = true; }
          if (!mb) continue;
          var shifted = t !== "s" && gj >= p;
          ctx.fillStyle = hl ? BC[mb] : S.draw.tint(BC[mb], shifted ? 0.45 : 0.28); S.draw.rrect(c, x2 + 1, ym, bs - 2, bh, 4); ctx.fill();
          if (hl){ ctx.lineWidth = 2.2; ctx.strokeStyle = P.red; S.draw.rrect(c, x2 - 1, ym - 2, bs + 2, bh + 4, 5); ctx.stroke(); }
          S.draw.text(c, mb, x2 + bs / 2, ym + bh / 2 + 0.5, {size: 12, color: hl ? "#fff" : BC[mb]});
        }
        S.draw.text(c, "muté", 10, ym + bh + 8, {align: "left", size: 9.5, color: P.grey});
      }
      /* protéines : chaînes de perles */
      var py0 = 160, pr = Math.min(19, (W - 20) / 10 / 2 - 2), step = (W - 20) / 10;
      function chain(list, y, title, cmp){
        S.draw.text(c, title, 10, y - 24, {align: "left", size: 12.5, color: P.acc});
        ctx.strokeStyle = "#c3cbd5"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(10 + step / 2, y); ctx.lineTo(10 + step * (Math.max(list.length, 1) - 0.5), y); ctx.stroke();
        for (var q = 0; q < 10; q++){
          var x = 10 + step * (q + 0.5);
          if (q >= list.length){ ctx.beginPath(); ctx.arc(x, y, pr * 0.55, 0, 6.2832); ctx.fillStyle = "#eef1f5"; ctx.fill(); continue; }
          var diff = cmp && (!cmp[q] || cmp[q].a !== list[q].a), stop = list[q].a === "Stop";
          if (diff) S.draw.glow(c, x, y, pr * 2, P.red, 0.35);
          ctx.beginPath(); ctx.arc(x, y, pr, 0, 6.2832); ctx.fillStyle = stop ? "#13233a" : diff ? "#e0594a" : "#3a9c78"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.stroke();
          S.draw.text(c, list[q].a.slice(0, 3), x, y + 0.5, {size: pr > 15 ? 10.5 : 9, color: "#fff"});
          S.draw.text(c, mo2(q, list === o ? mo : mm), x, y + pr + 11, {size: 9.5, color: diff ? P.red : P.grey, weight: 600});
        }
      }
      function mo2(q, rn){ return rn.slice(q * 3, q * 3 + 3); }
      chain(o, py0 + 30, "Protéine normale (ARNm → acides aminés)", null);
      chain(m, py0 + 112, "Protéine mutée", o);
      for (i = 0; i < 10; i++) if (!m[i] || !o[i] || m[i].a !== o[i].a) if (o[i]) changed++;
      /* globule rouge si drépanocytose */
      var sick = t === "s" && m[6] && m[6].a === "Val" && o[6].a === "Glu";
      var ry = 328, rcx = 60;
      if (sick){
        ctx.beginPath(); ctx.arc(rcx, ry, 18, 0, 6.2832); ctx.fillStyle = "#d65248"; ctx.fill(); ctx.beginPath(); ctx.arc(rcx, ry, 7, 0, 6.2832); ctx.fillStyle = "rgba(120,20,20,.25)"; ctx.fill();
        S.draw.text(c, "globule normal", rcx, ry + 30, {size: 10.5, color: P.grey});
        S.draw.arrow(c, rcx + 28, ry, rcx + 70, ry, P.grey, 2);
        var sx = rcx + 130; ctx.beginPath(); ctx.moveTo(sx - 26, ry + 10); ctx.quadraticCurveTo(sx, ry - 28, sx + 26, ry + 10); ctx.quadraticCurveTo(sx, ry - 10, sx - 26, ry + 10); ctx.fillStyle = "#b02e25"; ctx.fill();
        S.draw.text(c, "globule en faucille", sx, ry + 30, {size: 10.5, color: P.red});
        S.draw.text(c, "Glu → Val : l'hémoglobine S forme des fibres", Math.min(W - 10, sx + 60), ry - 10, {align: "left", size: 11, color: P.red});
      }
      var kind;
      if (t !== "s") kind = "décalage du cadre de lecture";
      else { var q2 = Math.floor(p / 3); kind = q2 === 0 && mut !== SEQ ? "mutation du codon d'initiation AUG (la traduction ne démarre plus normalement)" : m[q2] && o[q2] && m[q2].a === o[q2].a ? (mut === SEQ ? "aucun changement (même base)" : "silencieuse") : (m[q2] && m[q2].a === "Stop" ? "non-sens (codon stop)" : "faux-sens"); }
      ro.set(0, kind); ro.set(1, changed + " sur 10");
      var extra = "";
      if (t === "s" && p === 19 && b === "T") extra = " C'est la mutation de la drépanocytose : Glu (acide glutamique) devient Val (valine) en position 6 de la chaîne β de l'hémoglobine (7e codon si l'on compte l'AUG initial) ; l'hémoglobine S forme des fibres qui déforment les globules rouges.";
      note.set("Résultat : <b>" + kind + "</b>. " + (t === "s" ? "" : "Tous les codons situés après la mutation sont lus autrement. ") + (m.length < 10 && m[m.length - 1] && m[m.length - 1].a === "Stop" ? "La traduction s'arrête prématurément (protéine tronquée). " : "") + extra, kind === "silencieuse" || kind === "aucun changement (même base)" ? "ok" : "warn");
    });
  }
});


var LEN = {1: 248, 2: 242, 3: 198, 4: 190, 5: 181, 6: 171, 7: 159, 8: 145, 9: 138, 10: 134, 11: 135, 12: 133, 13: 114, 14: 107, 15: 102, 16: 90, 17: 83, 18: 80, 19: 59, 20: 64, 21: 47, 22: 51, X: 156, Y: 57};
var KAR = {
  xx: ["46,XX : femme normale", {}, "XX", "Caryotype normal féminin."],
  xy: ["46,XY : homme normal", {}, "XY", "Caryotype normal masculin."],
  t21: ["47,XX,+21 : trisomie 21", {21: 3}, "XX", "Trois chromosomes 21 (syndrome de Down). L'âge de la mère augmente le risque d'une non-disjonction."],
  t18: ["47,XX,+18 : trisomie 18", {18: 3}, "XX", "Trois chromosomes 18 (syndrome d'Edwards), très grave."],
  t13: ["47,XY,+13 : trisomie 13", {13: 3}, "XY", "Trois chromosomes 13 (syndrome de Patau), très grave."],
  tu: ["45,X : syndrome de Turner", {}, "X", "Un seul chromosome X : femme de petite taille, souvent stérile."],
  kl: ["47,XXY : syndrome de Klinefelter", {}, "XXY", "Homme avec un chromosome X de plus ; souvent diagnostiqué à l'adolescence ou à l'âge adulte."],
  xxx: ["47,XXX : triple X", {}, "XXX", "Femme avec un X supplémentaire ; souvent peu ou pas de signes."],
  xyy: ["47,XYY", {}, "XYY", "Homme avec un Y supplémentaire ; souvent peu de signes."]
};
SFA.sim({
  id: "b6-c04-caryotype", ch: "c04", tag: "Classique",
  titre: "Lire un caryotype et comprendre la non-disjonction",
  resume: "Compte les chromosomes, repère l'anomalie, puis vois comment une erreur de méiose la produit.",
  but: "Choisis un caryotype : les chromosomes sont dessinés à une taille proportionnelle à leur longueur ; ceux dont le nombre est anormal sont entourés. Dans la partie basse, simule une erreur de méiose sur une paire de chromosomes et lis le contenu des quatre gamètes.",
  aRetenir: "Un caryotype normal compte 46 chromosomes : 22 paires d'autosomes et 2 chromosomes sexuels. Une trisomie (3 exemplaires) ou une monosomie (1 exemplaire) vient le plus souvent d'une non-disjonction pendant la méiose : une cellule reçoit un chromosome de trop et l'autre un de moins. Après la fécondation par un gamète normal : 47 ou 45 chromosomes.",
  piege: "Une anomalie de nombre ne vient pas d'un « gène défectueux » mais d'un mauvais partage des chromosomes. Et la majorité des trisomies et monosomies (autres que 21, 18, 13, X, Y) ne permettent pas le développement jusqu'à la naissance.",
  build: function(k, S){
    var c = k.canvas(500), P = S.draw.palette;
    var sel = k.select("Caryotype", Object.keys(KAR).map(function(x){ return [x, KAR[x][0]]; }), "t21");
    var err = k.seg("Erreur de méiose", [["0", "Aucune"], ["1", "Méiose I"], ["2", "Méiose II"]], "1");
    var ro = k.readouts(["Nombre de chromosomes", "Anomalie"]);
    var note = k.note("", "");
    k.draw(function(){
      c.clear(); var ctx = c.ctx, K = KAR[sel.value], cnt = {}, i, tot = 0, abn = [], key;
      for (i = 1; i <= 22; i++) cnt[i] = 2 + ((K[1][i] || 2) - 2);
      var sx = K[2]; cnt.X = (sx.match(/X/g) || []).length; cnt.Y = (sx.match(/Y/g) || []).length;
      var list = []; for (i = 1; i <= 22; i++) list.push(i); list.push("X"); list.push("Y");
      var cw = (c.W - 12) / 8, maxH = 70;
      list.forEach(function(ch, q){
        var x0 = 6 + (q % 8) * cw, y0 = 8 + Math.floor(q / 8) * 96, n = cnt[ch], norm = ch === "X" ? (sx === "XY" || sx === "X" ? 1 : 2) : ch === "Y" ? 0 : 2;
        if (ch === "X") norm = (sx === "XX" || sx === "XXY" || sx === "XXX" || sx === "XYY" ? 2 : 1); /* affichage : écart par rapport à un caryotype normal selon le sexe */
        var expected = ch === "X" ? (sx.indexOf("Y") >= 0 ? 1 : 2) : ch === "Y" ? (sx.indexOf("Y") >= 0 ? 1 : 0) : 2;
        var bad = n !== expected; if (bad) abn.push(ch); tot += n;
        if (n === 0) return;
        var h = LEN[ch] / 248 * maxH + 8, bw = 7, gap = 3, tw = n * bw + (n - 1) * gap, xs = x0 + (cw - tw) / 2;
        if (bad){ ctx.strokeStyle = P.red; ctx.lineWidth = 2; ctx.strokeRect(x0 + 1, y0 - 2, cw - 4, maxH + 36); }
        for (var j = 0; j < n; j++){ ctx.fillStyle = ch === "X" ? P.violet : ch === "Y" ? P.teal : (bad && j === 2 ? P.red : P.acc); ctx.beginPath(); ctx.roundRect ? ctx.roundRect(xs + j * (bw + gap), y0 + (maxH + 8 - h), bw, h, 3) : ctx.rect(xs + j * (bw + gap), y0 + (maxH + 8 - h), bw, h); ctx.fill(); }
        S.draw.text(c, ch, x0 + cw / 2, y0 + maxH + 22, {size: 12, color: bad ? P.red : P.grey, weight: 700});
      });
      ro.set(0, tot); ro.set(1, abn.length ? "chromosome " + abn.join(", ") : "aucune");
      /* méiose */
      var my = 322; S.draw.text(c, "Les 4 gamètes après une erreur (paire n° 21)", c.W / 2, my, {size: 12, color: P.grey});
      var g = err.value === "0" ? [1, 1, 1, 1] : err.value === "1" ? [2, 2, 0, 0] : [2, 0, 1, 1];
      g.forEach(function(v, q){
        var x = 14 + q * ((c.W - 28) / 4), w = (c.W - 28) / 4 - 8, ab = v !== 1;
        ctx.fillStyle = ab ? "#fde8e6" : "#eef6f1"; ctx.fillRect(x, my + 16, w, 50); ctx.strokeStyle = ab ? P.red : "#b8c4cf"; ctx.strokeRect(x, my + 16, w, 50);
        for (var j = 0; j < v; j++){ ctx.fillStyle = ab ? P.red : P.acc; ctx.fillRect(x + w / 2 - v * 6 + j * 12 + 1, my + 22, 8, 22); }
        S.draw.text(c, v + (v > 1 ? " copies" : " copie"), x + w / 2, my + 56, {size: 12, color: ab ? P.red : P.ink});
      });
      var nab = g.filter(function(v){ return v !== 1; }).length;
      S.draw.text(c, "Fécondation par un gamète normal (1 exemplaire) :", c.W / 2, my + 86, {size: 12, color: P.grey});
      var zy = g.map(function(v){ return v + 1; }).filter(function(v, q, a){ return a.indexOf(v) === q; }).sort(function(a, b){ return b - a; });
      S.draw.text(c, zy.map(function(v){ return v === 3 ? "trisomie (3)" : v === 1 ? "monosomie (1)" : "normal (2)"; }).join(" · "), c.W / 2, my + 106, {size: 13});
      S.draw.text(c, nab + " gamète" + (nab > 1 ? "s anormaux" : " anormal") + " sur 4", c.W / 2, my + 128, {size: 13, color: nab ? P.red : P.green});
      note.set(K[3], abn.length ? "warn" : "ok");
    });
  }
});

SFA.sim({
  id: "b6-c04-depistage", ch: "c04", tag: "Niche utile",
  titre: "Dépistage prénatal : que vaut un test positif ?",
  resume: "Âge de la mère, sensibilité et spécificité : calcule combien de tests positifs correspondent vraiment à une trisomie 21.",
  but: "Au laboratoire, les prises de sang de 100 000 femmes enceintes défilent dans l'analyseur : c'est un dépistage de la trisomie 21 sur l'ADN fœtal libre circulant dans le sang maternel (DPNI), réglé par défaut à 99 % de sensibilité et 99,9 % de spécificité. Chaque test positif rejoint le portoir du premier plan, puis le caryotype fœtal (après amniocentèse) dit s'il s'agit vraiment d'une trisomie 21. Règle l'âge de la mère, la sensibilité et la spécificité ; touche un tube du portoir pour voir son caryotype. À comparer : le dépistage combiné du 1er trimestre (prise de sang et échographie), avec environ 5 % de faux positifs, a une VPP de quelques % seulement (règle la spécificité à 95 %).",
  aRetenir: "Sensibilité : part des fœtus atteints que le test détecte. Spécificité : part des fœtus non atteints que le test déclare négatifs. La valeur prédictive positive (VPP) = vrais positifs / tous les positifs dépend de la fréquence de la maladie : quand la maladie est rare, même un très bon test donne une proportion notable de faux positifs.",
  piege: "Un test de dépistage positif n'est pas un diagnostic : il doit être confirmé par un caryotype fœtal (après amniocentèse, par exemple). Et la VPP n'est pas égale à la sensibilité : avec 99 % de sensibilité et 99,9 % de spécificité, la VPP n'est que d'environ 50 % chez une femme de 30 ans. Les fréquences selon l'âge sont des ordres de grandeur.",
  build: function(k, S){
    var D = window.B6S, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 1.45 : 0.98});
    var age = k.slider("Âge de la mère", 20, 45, 1, 30, "ans", function(){ reset(); });
    var se = k.slider("Sensibilité du test", 80, 100, 0.5, 99, "%", function(){ reset(); });
    var sp = k.slider("Spécificité du test", 95, 100, 0.1, 99.9, "%", function(){ reset(); });
    var ro = k.readouts(["Fréquence de la trisomie 21", "Vrais positifs", "Faux positifs", "Valeur prédictive positive"]);
    var note = k.note("", "");
    var AG = [20, 25, 30, 35, 40, 45], OD = [1667, 1250, 950, 380, 105, 30];
    function prev(a){ for (var i = 0; i < AG.length - 1; i++) if (a <= AG[i + 1]){ var t = (a - AG[i]) / (AG[i + 1] - AG[i]); return Math.exp(Math.log(1 / OD[i]) * (1 - t) + Math.log(1 / OD[i + 1]) * t); } return 1 / OD[5]; }
    function ppv(a){ var pv = prev(a), tp = pv * se.value / 100, fp = (1 - pv) * (1 - sp.value / 100); return tp / (tp + fp); }
    var T = 0, done = 0, oT = 0, oF = 0, rack = [], fly = [], sel = -1, hold = 0, belt = 0, slots = [], rng = B.rng(97), slideT = -9, gone = null, lastFly = -9;
    function reset(){ done = 0; oT = 0; oF = 0; rack = []; fly = []; sel = -1; hold = 0;
      /* démarrage : les premières grossesses sont analysées d'un coup, pour que le portoir ne soit pas vide */
      var pv = prev(age.value), pT = pv * se.value / 100, pF = (1 - pv) * (1 - sp.value / 100);
      while (rack.length < 8 && done < 60000){ var e = pois(1000 * pT), f = pois(1000 * pF); done += 1000; for (var q = 0; q < e + f; q++){ var v = q < e; if (v) oT++; else oF++; if (rack.length >= 10) rack.shift(); rack.push({v: v, t: T - 2}); } } }
    /* un tube arrive au portoir : le plus ancien sort à gauche */
    function land(v, pend){ if (rack.length >= 10){ gone = rack.shift(); if (sel >= 0) sel--; } slideT = T; var o = {v: v, t: T, pend: !!pend}; rack.push(o); return o; }
    function pois(l){ if (l > 30) return Math.max(0, Math.round(l + Math.sqrt(l) * (rng() + rng() + rng() - 1.5) * 2)); var L = Math.exp(-l), kk = 0, p = 1; do { kk++; p *= rng(); } while (p > L); return kk - 1; }
    var CV = "#6d5a8c", CF = "#7b8796";
    function gp(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); }
    function tube(ctx, x, yb, h, w, cap, a, tag){
      ctx.save(); if (a != null) ctx.globalAlpha = a;
      var r = w / 2, top = yb - h;
      D.rr(ctx, x - r, top + h * 0.12, w, h * 0.88, r); ctx.save(); ctx.clip();
      var gb = ctx.createLinearGradient(x - r, 0, x + r, 0); gb.addColorStop(0, "#5a0f14"); gb.addColorStop(0.35, "#a3222a"); gb.addColorStop(1, "#4a0a0e"); ctx.fillStyle = gb; ctx.fillRect(x - r, top + h * 0.45, w, h);
      ctx.fillStyle = "rgba(240,215,150,.85)"; ctx.fillRect(x - r, top + h * 0.38, w, h * 0.08);
      ctx.restore();
      var gg = ctx.createLinearGradient(x - r, 0, x + r, 0); gg.addColorStop(0, "rgba(255,255,255,.55)"); gg.addColorStop(0.3, "rgba(255,255,255,.08)"); gg.addColorStop(1, "rgba(160,180,200,.35)");
      D.rr(ctx, x - r, top + h * 0.12, w, h * 0.88, r); ctx.fillStyle = gg; ctx.fill(); ctx.strokeStyle = "rgba(90,110,130,.55)"; ctx.lineWidth = 1; ctx.stroke();
      D.cap(ctx, x - r * 0.45, top + h * 0.2, x - r * 0.45, yb - r, Math.max(1, w * 0.12), "rgba(255,255,255,.7)");
      var gc = ctx.createLinearGradient(x - r, 0, x + r, 0); gc.addColorStop(0, D.sh(cap, 0.3)); gc.addColorStop(1, D.sh(cap, -0.35)); ctx.fillStyle = gc; D.rr(ctx, x - r - 1.5, top, w + 3, h * 0.16, 2.5); ctx.fill();
      if (tag){ /* étiquette collée sur le tube */ var tw = Math.max(w + 4, D.tw(ctx, tag, 11, 800) + 6), ty = top + h * 0.5, gl = ctx.createLinearGradient(x - tw / 2, 0, x + tw / 2, 0), vt = tag === "T21";
        gl.addColorStop(0, vt ? D.sh(CV, 0.15) : "#ffffff"); gl.addColorStop(0.7, vt ? CV : "#f1f3f5"); gl.addColorStop(1, vt ? D.sh(CV, -0.3) : "#c9ced5");
        ctx.fillStyle = gl; D.rr(ctx, x - tw / 2, ty, tw, 18, 2); ctx.fill(); D.T(ctx, tag, x, ty + 9.5, {s: 11, w: 800, c: vt ? "#fff" : "#5f6b7a"}); }
      ctx.restore();
    }
    function chromo(ctx, x, y, h, col){ var w = h * 0.28; D.cap(ctx, x - w * 0.5, y - h / 2, x + w * 0.3, y + h / 2, w, col); D.cap(ctx, x + w * 0.5, y - h / 2, x - w * 0.3, y + h / 2, w, col); ctx.fillStyle = D.sh(col, -0.3); ctx.beginPath(); ctx.arc(x, y - h * 0.12, w * 0.45, 0, 6.2832); ctx.fill(); }
    c.pointer(function(t, p){ if (t !== "down") return; var b = -1; slots.forEach(function(s, i){ if (s && Math.abs(p.x - s.x) < s.w && p.y > s.y0 && p.y < s.y1) b = i; }); sel = b === sel ? -1 : b; });

    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, i, N = 100000, pv = prev(age.value), sick = pv * N, tp = sick * se.value / 100, fn = sick - tp, fp = (N - sick) * (1 - sp.value / 100), V = tp / (tp + fp); var tpR = Math.round(tp), fpR = Math.round(fp), Vd = tpR + fpR > 0 ? tpR / (tpR + fpR) : V;
      c.clear();
      /* mur carrelé et paillasse */
      var by = H * (mob ? 0.42 : 0.4);
      var gw = ctx.createLinearGradient(0, 0, 0, by); gw.addColorStop(0, "#eef3f7"); gw.addColorStop(1, "#dde6ee"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, by);
      ctx.strokeStyle = "rgba(140,160,180,.22)"; ctx.lineWidth = 1; for (var ty = 0; ty < by; ty += 26){ ctx.beginPath(); ctx.moveTo(0, ty); ctx.lineTo(W, ty); ctx.stroke(); for (var tx = (ty / 26 % 2) * 13; tx < W; tx += 26){ ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, ty + 26); ctx.stroke(); } }
      var gt = ctx.createLinearGradient(0, by, 0, H); gt.addColorStop(0, "#c9d3dc"); gt.addColorStop(0.08, "#f4f7f9"); gt.addColorStop(1, "#e2e8ee"); ctx.fillStyle = gt; ctx.fillRect(0, by, W, H - by);
      /* tapis roulant */
      var yb = by + 6, bh = 12, ax0 = W * (mob ? 0.3 : 0.34), ax1 = W * (mob ? 0.66 : 0.62);
      D.shadow(ctx, W / 2, yb + bh + 8, W * 0.6, 8, 0.25);
      ctx.fillStyle = "#2b3138"; D.rr(ctx, -10, yb, W + 20, bh, 5); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.12)"; ctx.lineWidth = 2;
      for (var sx = (belt * 40) % 18 - 18; sx < W; sx += 18){ ctx.beginPath(); ctx.moveTo(sx, yb + 2); ctx.lineTo(sx + 6, yb + bh - 2); ctx.stroke(); }
      ctx.fillStyle = "#59636e"; ctx.fillRect(-10, yb + bh, W + 20, 5);
      var th = mob ? 34 : 42, tw = mob ? 10 : 12, sp2 = mob ? 26 : 30, off = (belt * 40) % sp2;
      for (var x = off - sp2; x < W + sp2; x += sp2){ if (x > ax0 - 6 && x < ax1 + 6) continue; tube(ctx, x, yb + 2, th, tw, x > ax1 ? "#3f9e6e" : "#5b7fa8"); }
      D.T(ctx, "tests négatifs →", W - 10, yb + bh + 18, {s: 11, w: 800, c: "#2a7a52", a: "right"}); D.T(ctx, "prises de sang", 10, yb - th - 12, {s: 11, w: 800, c: "#41618a", a: "left"});
      /* analyseur */
      var aw = ax1 - ax0, ah = 112, ay = yb + bh + 4 - ah;
      D.shadow(ctx, ax0 + aw / 2, yb + bh + 6, aw * 0.65, 9, 0.4);
      ctx.save(); ctx.shadowColor = "rgba(20,30,45,.28)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
      var ga = ctx.createLinearGradient(ax0, 0, ax1, 0); ga.addColorStop(0, "#fbfcfd"); ga.addColorStop(0.6, "#e4e9ee"); ga.addColorStop(1, "#c3ccd5"); ctx.fillStyle = ga; D.rr(ctx, ax0, ay, aw, ah, 10); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#1b2430"; D.rr(ctx, ax0 + 10, ay + 10, aw - 20, 34, 6); ctx.fill();
      var cnt = gp(Math.min(N, done)) + " / " + gp(N); D.T(ctx, cnt, ax0 + aw / 2, ay + 27.5, {s: Math.min(15, (aw - 30) / cnt.length * 1.62), w: 600, c: "#bdf5d4", mono: true});
      D.T(ctx, "grossesses testées", ax0 + aw / 2, ay + 56, {s: 11, w: 800, c: "#5f6b7a"});
      ctx.fillStyle = "#151b22"; D.rr(ctx, ax0 + 14, yb - 30, aw - 28, 34, 5); ctx.fill();
      var scan = 0.5 + 0.5 * Math.sin(T * 9); S.draw.glow(c, ax0 + aw / 2, yb - 13, 30, "#ff3b3b", 0.25 + 0.3 * scan); D.cap(ctx, ax0 + 22, yb - 13, ax1 - 22, yb - 13, 1.6, "rgba(255,80,80," + (0.5 + 0.5 * scan) + ")");
      /* carte : fréquences naturelles */
      var cw = mob ? W * 0.5 - 14 : W * 0.3, ch = mob ? 112 : 120, cx0 = 10, cy0 = 10;
      D.card(ctx, cx0, cy0, cw, ch, {r: 10, stroke: false});
      D.T(ctx, "Sur 100 000 grossesses", cx0 + 10, cy0 + 14, {s: 11, w: 800, c: "#5f6b7a", a: "left"});
      var Lr = [["trisomies 21", sick, "#13233a"], ["vrais positifs", tp, CV], ["faux positifs", fp, "#5f6b7a"], ["cas manqués", fn, "#9b3a2a"]];
      Lr.forEach(function(l, q){ var yy = cy0 + 35 + q * (mob ? 19 : 21); D.T(ctx, gp(l[1]), cx0 + (mob ? 50 : 56), yy, {s: mob ? 12 : 13, w: 800, c: l[2], a: "right", mono: true}); D.T(ctx, l[0], cx0 + (mob ? 56 : 62), yy, {s: 11, w: 700, c: l[2], a: "left"}); });
      /* carte : VPP selon l'âge */
      var vw = mob ? W * 0.5 - 14 : W * 0.3, vx = W - vw - 10, vy = 10, vh = ch;
      D.card(ctx, vx, vy, vw, vh, {r: 10, stroke: false});
      D.T(ctx, "VPP selon l'âge", vx + 10, vy + 14, {s: 11, w: 800, c: "#5f6b7a", a: "left"});
      var gx0 = vx + 40, gx1 = vx + vw - 14, gy0 = vy + 30, gy1 = vy + vh - 24, X = function(a){ return gx0 + 10 + (a - 20) / 25 * (gx1 - gx0 - 10); }, Y = function(v){ return gy1 - v * (gy1 - gy0); };
      ctx.strokeStyle = "#e3e7ec"; ctx.lineWidth = 1; [0, 1].forEach(function(v){ ctx.beginPath(); ctx.moveTo(gx0, Y(v)); ctx.lineTo(gx1, Y(v)); ctx.stroke(); D.T(ctx, v * 100 + " %", gx0 - 4, Y(v), {s: 11, w: 700, c: "#8a95a3", a: "right"}); });
      [20, 45].forEach(function(a){ D.T(ctx, a + " ans", X(a), gy1 + 12, {s: 11, w: 700, c: "#8a95a3", a: a === 20 ? "left" : "right"}); });
      ctx.strokeStyle = CV; ctx.lineWidth = 2.2; ctx.beginPath(); for (i = 0; i <= 50; i++){ var aa = 20 + i / 2; if (i) ctx.lineTo(X(aa), Y(ppv(aa))); else ctx.moveTo(X(aa), Y(ppv(aa))); } ctx.stroke();
      S.draw.glow(c, X(age.value), Y(V), 12, CV, 0.4); D.ball(ctx, X(age.value), Y(V), 4.5, CV);
      /* portoir des tests positifs : une rangée de 10 tubes */
      /* le plus récent à gauche ; le plus ancien sort à droite par le haut */
      var big = mob ? 108 : 132, bw = mob ? 22 : 30, ry = H - (mob ? 100 : 100), rx0 = 18, rw = W - 36, sw = rw / 10;
      D.shadow(ctx, W / 2, ry + 12, rw * 0.56, 12, 0.35);
      var gr = ctx.createLinearGradient(0, ry - 20, 0, ry + 10); gr.addColorStop(0, "#e3e7ec"); gr.addColorStop(1, "#97a2ae"); ctx.fillStyle = gr; D.rr(ctx, rx0 - 6, ry - 18, rw + 12, 28, 5); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(rx0 - 4, ry - 17, rw + 8, 2);
      for (i = 0; i < 10; i++){ ctx.fillStyle = "rgba(40,50,60,.45)"; ctx.beginPath(); ctx.ellipse(rx0 + sw * (i + 0.5), ry - 12, bw * 0.55, 4, 0, 0, 6.2832); ctx.fill(); }
      var sl = 1 - D.ease((T - slideT) / 0.45), offx = -sl * sw;
      if (gone && sl > 0){ tube(ctx, rx0 + sw * 9.5, ry - 6, big * (0.85 + 0.15 * sl), bw, "#d23b3b", sl * sl, gone.v ? "T21" : "46"); }
      slots = [];
      for (i = 0; i < rack.length; i++){ var r = rack[i], pos = rack.length - 1 - i, xs = rx0 + sw * (pos + 0.5) + offx; if (r.pend) continue;
        if (pos === 0 && sl > 0) xs = rx0 + sw * 0.5; var tag = T - r.t > 0.9 ? (r.v ? "T21" : "46") : null;
        
        if (sel === i) S.draw.glow(c, xs, ry - big * 0.5, big * 0.7, r.v ? CV : "#1f4b9e", 0.35);
        tube(ctx, xs, ry - 6, big, bw, "#d23b3b", 1, tag);
        slots[i] = {x: xs, w: sw * 0.5, y0: ry - big - 6, y1: ry + 6}; }
      /* tubes en vol vers la première place libre */
      fly.forEach(function(f){ if (T < f.t) return; var u = D.ease((T - f.t) / 0.8), x0 = ax0 + aw * 0.3, y0 = yb + bh + 2, tx2 = rx0 + sw * 0.5, ty2 = ry - 6;
        tube(ctx, x0 + (tx2 - x0) * u, y0 + (ty2 - y0) * u - Math.sin(u * Math.PI) * 50, th + (big - th) * u, tw + (bw - tw) * u, "#d23b3b"); });
      /* le chiffre-chute : part des vrais positifs */
      var ly = ry + 34, pct = S.fmt(Vd * 100, 0) + " %", wp = D.tw(ctx, pct, 28, 800);
      D.T(ctx, pct, 12, ly, {s: 28, w: 800, c: CV, a: "left"});
      D.T(ctx, mob ? "des positifs sont de vraies T21" : "des tests positifs sont de vraies trisomies 21", 20 + wp, ly + 2, {s: mob ? 11.5 : 13, w: 800, c: "#3b4757", a: "left"});
      var bx = 12, bwid = W - 24, byy = ly + 20, bhh = 26, vw2 = Math.max(2, bwid * V);
      ctx.save(); ctx.shadowColor = "rgba(20,30,45,.2)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; D.rr(ctx, bx, byy, bwid, bhh, 6); ctx.fillStyle = "#d9dee4"; ctx.fill(); ctx.restore();
      ctx.save(); D.rr(ctx, bx, byy, bwid, bhh, 6); ctx.clip(); var gv = ctx.createLinearGradient(0, byy, 0, byy + bhh); gv.addColorStop(0, D.sh(CV, 0.2)); gv.addColorStop(1, CV); ctx.fillStyle = gv; ctx.fillRect(bx, byy, vw2, bhh); ctx.restore();
      if (vw2 > 70) D.T(ctx, "vraies T21", bx + 10, byy + bhh / 2, {s: 11.5, w: 800, c: "#fff", a: "left"});
      if (bwid - vw2 > 110) D.T(ctx, "fausses alertes", bx + bwid - 10, byy + bhh / 2, {s: 11.5, w: 800, c: "#4b5766", a: "right"});
      /* caryotype du tube touché */
      if (sel >= 0 && rack[sel] && slots[sel]){
        var rr = rack[sel], pw = mob ? 230 : 250, ph = 90, px = D.cl(slots[sel].x - pw / 2, 8, W - pw - 8), py = slots[sel].y0 - ph - 10;
        D.card(ctx, px, py, pw, ph, {r: 10, stroke: false});
        D.T(ctx, "Caryotype fœtal : paire 21", px + pw / 2, py + 14, {s: 11, w: 800, c: "#5f6b7a"});
        var nC = rr.v ? 3 : 2; for (i = 0; i < nC; i++) chromo(ctx, px + pw / 2 + (i - (nC - 1) / 2) * 20, py + 42, 26, rr.v && i === 2 ? CV : "#4a6fa5");
        D.T(ctx, rr.v ? "47 chromosomes : trisomie 21 confirmée" : "46 chromosomes : faux positif", px + pw / 2, py + 74, {s: 11.5, w: 800, c: rr.v ? CV : "#3b4757"});
      } else D.T(ctx, "Touche un tube du portoir", W - 12, ry - big - 16, {s: 11, w: 700, c: "#7b8796", a: "right"});
      ro.set(0, "1 sur " + S.fmt(Math.round(1 / pv), 0)); ro.set(1, gp(tpR)); ro.set(2, gp(fpR)); ro.set(3, S.fmt(Vd * 100, 0) + " %");
      var ob = oT + oF;
      note.set("Calcul sur 100 000 grossesses : " + gp(tpR) + " vrais positifs et " + gp(fpR) + " faux positifs, soit " + gp(tpR + fpR) + " tests positifs ; VPP = " + gp(tpR) + " / " + gp(tpR + fpR) + " ≈ " + S.fmt(tpR / (tpR + fpR) * 100, 0) + " %." + (ob ? " Dans l'analyseur (tirage au hasard) : " + ob + " positif" + (ob > 1 ? "s" : "") + ", dont " + oT + " vraie" + (oT > 1 ? "s" : "") + " trisomie" + (oT > 1 ? "s" : "") + " 21 (" + S.fmt(oT / ob * 100, 0) + " %)." : "") + (V < 0.5 ? " <b>Plus de la moitié des tests positifs sont de fausses alertes.</b>" : ""), V < 0.5 ? "warn" : "");
    }
    reset();
    k.draw(render);
    var Lp = k.loop(function(dt){
      T += dt; belt += dt;
      var pv = prev(age.value), pT = pv * se.value / 100, pF = (1 - pv) * (1 - sp.value / 100), rate = Math.min(1000, 1.6 / (pT + pF));
      if (done < 100000){ var nn = Math.min(100000 - done, rate * dt); done += nn; var e = pois(nn * pT), f = pois(nn * pF), q;
        for (q = 0; q < e + f; q++){ var v = q < e; if (v) oT++; else oF++; fly.push({t: Math.max(T, lastFly + 0.45) + q * 0.45, v: v}); lastFly = fly[fly.length - 1].t; } }
      else { hold += dt; if (hold > 3){ done = 0; oT = 0; oF = 0; hold = 0; } }
      fly.forEach(function(f){ if (!f.r && T >= f.t + 0.35) f.r = land(f.v, true); });
      fly = fly.filter(function(f){ if (T - f.t >= 0.8){ if (f.r){ f.r.pend = false; f.r.t = T; } else land(f.v); return false; } return true; });
      render();
    });
    Lp.play();
  }
});

})();
