/* Chapitre 2 · Dihybridisme et indépendance des gènes */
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
function sortG(a, b){ return a <= b ? a + b : b + a; }
function frac(n, d){ var g = B.gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : n + "/" + d; }

SFA.sim({
  id: "b6-c02-dihybride", ch: "c02", tag: "Classique",
  titre: "Croisement dihybride : l'échiquier 4 × 4",
  resume: "Deux gènes indépendants (forme et couleur des graines) : choisis les parents et fais apparaître 9 : 3 : 3 : 1.",
  but: "Chez le pois, rond (A) domine ridé (a) et jaune (B) domine vert (b). Choisis les génotypes des parents ; l'échiquier de 16 cases se remplit. Surligne un phénotype pour compter ses cases.",
  aRetenir: "Un dihybride AaBb produit 4 types de gamètes en proportions égales (AB, Ab, aB, ab) car les deux gènes, sur des chromosomes différents, se séparent indépendamment. AaBb × AaBb donne 9 : 3 : 3 : 1 ; AaBb × aabb (test-cross) donne 1 : 1 : 1 : 1.",
  piege: "Les gamètes ne contiennent qu'un allèle de chaque gène : AB, Ab, aB ou ab, jamais « Aa » ni « AaBb ». Et 9 : 3 : 3 : 1 suppose des gènes indépendants (sur des chromosomes différents).",
  build: function(k, S){
    var c = k.canvas(440), P = S.draw.palette;
    var gl = ["AaBb", "AABB", "AABb", "AaBB", "AAbb", "aaBB", "Aabb", "aaBb", "aabb"];
    var opts = gl.map(function(g){ return [g, g]; });
    var p1 = k.select("Parent 1", opts, "AaBb"), p2 = k.select("Parent 2", opts, "AaBb");
    var hi = k.select("Surligner un phénotype", [["-", "(aucun)"], ["0", "rond jaune (A–B–)"], ["1", "rond vert (A–bb)"], ["2", "ridé jaune (aaB–)"], ["3", "ridé vert (aabb)"]], "-");
    var ro = k.readouts(["Rapport phénotypique", "Gamètes du parent 1", "Gamètes du parent 2"]);
    var cols = ["#e0b21c", "#5aa05a", "#f4e3a1", "#bfe0bf"], names = ["rond jaune", "rond vert", "ridé jaune", "ridé vert"];
    function gam(g){ var a = [g[0], g[1]], b = [g[2], g[3]], r = []; a.forEach(function(x){ b.forEach(function(y){ r.push(x + y); }); }); return r; }
    function ph(g){ return (g.indexOf("A") >= 0 ? 0 : 2) + (g.indexOf("B") >= 0 ? 0 : 1); }
    function seed(ctx, x, y, r, round, col){
      ctx.fillStyle = col; ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = 1; ctx.beginPath();
      if (round) ctx.arc(x, y, r, 0, 6.2832); else for (var i = 0; i < 10; i++){ var a = i / 10 * 6.2832, rr = r * (i % 2 ? 0.72 : 1.05); ctx.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); }
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, G1 = gam(p1.value), G2 = gam(p2.value);
      var cell = Math.min(66, Math.floor((c.W - 56) / 4)), ox = 40, oy = 52, cnt = [0, 0, 0, 0], h = hi.value === "-" ? -1 : +hi.value;
      S.draw.text(c, "Gamètes du parent 1 →", ox + 2 * cell, 12, {size: 12, color: P.acc});
      S.draw.text(c, "Parent 2", 22, oy - 18, {size: 12, color: P.red});
      for (var i = 0; i < 4; i++){
        S.draw.text(c, G1[i], ox + cell * (i + 0.5), oy - 12, {size: 13, color: P.acc});
        S.draw.text(c, G2[i], ox - 16, oy + cell * (i + 0.5), {size: 13, color: P.red});
        for (var j = 0; j < 4; j++){
          var g = sortG(G1[j][0], G2[i][0]) + sortG(G1[j][1], G2[i][1]), q = ph(g); cnt[q]++;
          var x = ox + j * cell, y = oy + i * cell; ctx.globalAlpha = (h < 0 || h === q) ? 1 : 0.22;
          ctx.fillStyle = cols[q]; ctx.fillRect(x, y, cell - 2, cell - 2);
          seed(ctx, x + cell / 2 - 1, y + cell / 2 - 10, 8, q < 2, "rgba(255,255,255,.35)");
          S.draw.text(c, g, x + cell / 2 - 1, y + cell - 14, {size: 12, color: P.ink});
          ctx.globalAlpha = 1;
        }
      }
      var items = cnt.map(function(v, q){ return {l: names[q].replace(" ", "\n"), v: v, c: cols[q]}; });
      var by = oy + 4 * cell + 28;
      S.draw.text(c, "Nombre de cases (sur 16)", c.W / 2, by - 8, {size: 12, color: P.grey});
      items.forEach(function(it){ it.l = it.l.split("\n")[0].slice(0, 5) + "."; });
      B.bars(c, S, items.map(function(it, q){ return {l: ["R.J.", "R.V.", "r.J.", "r.V."][q], v: it.v, c: it.c}; }), 20, by + 4, c.W - 40, 70, 16, function(v){ return v; });
      var gg = 0; cnt.forEach(function(v){ gg = B.gcd(gg, v); });
      ro.set(0, cnt.filter(function(v){ return v > 0; }).map(function(v){ return v / gg; }).join(" : "));
      var u = function(a){ var s = {}; a.forEach(function(x){ s[x] = 1; }); return Object.keys(s).join(" "); };
      ro.set(1, u(G1)); ro.set(2, u(G2));
    });
  }
});

SFA.sim({
  id: "b6-c02-produit", ch: "c02", tag: "Calcul",
  titre: "La règle du produit : calculer sans échiquier",
  resume: "Pour des gènes indépendants, on multiplie les probabilités de chaque gène : bien plus rapide qu'un échiquier de 256 cases.",
  but: "Dans la serre, les 256 pois du bac sont les 256 cases de l'échiquier du croisement AaBbCcRr × AaBbCcRr (quatre gènes supposés indépendants : couleur des fleurs, taille de la tige, couleur des gousses, forme des graines). Choisis ce que tu cherches pour chaque gène (menus, ou touche une étiquette en haut) : le tri se fait gène par gène et la fraction restante est le produit des probabilités. Touche un pois pour lire son génotype.",
  aRetenir: "Pour un gène : P(phénotype dominant) = 3/4, P(récessif) = 1/4, P(AA) = 1/4, P(Aa) = 1/2. Pour plusieurs gènes indépendants, on multiplie. Exemple : dominant pour A et B, récessif pour C : 3/4 × 3/4 × 1/4 = 9/64, soit 36 cases sur 256.",
  piege: "On ne multiplie que si les gènes sont indépendants. Et ne confonds pas « génotype Aa » (1/2) et « phénotype dominant » (3/4) : ce dernier regroupe AA et Aa.",
  build: function(k, S){
    var D = window.B6S, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 1.45 : 0.98});
    var T5 = [["d", "Phénotype dominant (3/4)", 3, 4], ["r", "Phénotype récessif (1/4)", 1, 4], ["h", "Génotype hétérozygote (1/2)", 1, 2], ["o", "Génotype homozygote dominant (1/4)", 1, 4], ["x", "Peu importe (1)", 1, 1]];
    var GN = [["A", "couleur des fleurs", "pourpre", "blanche"], ["B", "taille de la tige", "haute", "naine"], ["C", "couleur des gousses", "verte", "jaune"], ["R", "forme des graines", "lisse", "ridée"]];
    var def = ["d", "d", "r", "x"];
    var sels = GN.map(function(g, i){ return k.select("Gène " + g[0] + " (" + g[1] + ")", T5.map(function(t){ return [t[0], t[1]]; }), def[i], function(){ restart(); }); });
    var ro = k.readouts(["Produit", "Pourcentage", "Cases retenues sur 256", "Sur 1 000 descendants"]);
    var note = k.note("", "");
    var T = 0, ph = 0, chips = [], cells = [], tip = null;
    function restart(){ ph = 0; }
    function frac(n, d){ var g = B.gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : n + "/" + d; }
    function cond(i){ var v = sels[i].value; return T5.filter(function(t){ return t[0] === v; })[0]; }
    /* génotype de la case (ligne = gamète du parent 1, colonne = gamète du parent 2) : nombre d'allèles dominants par gène (0, 1, 2) */
    function nDom(r, q, g){ return ((r >> (3 - g)) & 1) + ((q >> (3 - g)) & 1); }
    function ok(nd, v){ return v === "d" ? nd > 0 : v === "r" ? nd === 0 : v === "h" ? nd === 1 : v === "o" ? nd === 2 : true; }
    function gam(r){ return GN.map(function(g, i){ return (r >> (3 - i)) & 1 ? g[0] : g[0].toLowerCase(); }).join(""); }
    function gt(r, q){ return GN.map(function(g, i){ var n = nDom(r, q, i); return n === 2 ? g[0] + g[0] : n === 1 ? g[0] + g[0].toLowerCase() : g[0].toLowerCase() + g[0].toLowerCase(); }).join(""); }
    c.pointer(function(t, p){ if (t !== "down") return;
      for (var i = 0; i < chips.length; i++){ var ch = chips[i]; if (p.x > ch.x && p.x < ch.x + ch.w && p.y > ch.y && p.y < ch.y + ch.h){ var o = ["d", "r", "h", "o", "x"], v = sels[i].value; sels[i].set(o[(o.indexOf(v) + 1) % 5]); restart(); k.redraw(); return; } }
      var best = null, bd = 1e9; cells.forEach(function(cl){ var d = Math.pow(cl.x - p.x, 2) + Math.pow(cl.y - p.y, 2) * 0.6; if (d < bd){ bd = d; best = cl; } });
      tip = best && bd < 900 ? {r: best.r, q: best.q, x: best.x, y: best.y, at: T} : null; });
    /* un plant de pois en pot (empty : pot vide, terre seule) */
    function plant(ctx, x, y, s, r, q, empty, glow){
      var A = nDom(r, q, 0) > 0, Bt = nDom(r, q, 1) > 0, C = nDom(r, q, 2) > 0, Dd = nDom(r, q, 3) > 0;
      if (glow) S.draw.glow(c, x, y - s * 0.6, s * 1.0, "#ffe08a", 0.4);
      D.shadow(ctx, x + s * 0.05, y + s * 0.02, s * 0.36, s * 0.09, 0.35);
      var pw = s * 0.5, ph2 = s * 0.34, gp = ctx.createLinearGradient(x - pw / 2, 0, x + pw / 2, 0); gp.addColorStop(0, "#de9468"); gp.addColorStop(0.45, "#c06a3e"); gp.addColorStop(1, "#7e3f22");
      ctx.fillStyle = gp; ctx.beginPath(); ctx.moveTo(x - pw / 2, y - ph2); ctx.lineTo(x + pw / 2, y - ph2); ctx.lineTo(x + pw * 0.36, y); ctx.lineTo(x - pw * 0.36, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#3e2a1c"; ctx.beginPath(); ctx.ellipse(x, y - ph2, pw / 2, pw * 0.15, 0, 0, 6.2832); ctx.fill();
      if (empty) return;
      var hgt = s * (Bt ? 1.25 : 0.62), top = y - ph2 - hgt;
      D.cap(ctx, x, y - ph2, x + Math.sin(T * 1.3 + r + q) * s * 0.04, top, Math.max(1.2, s * 0.09), "#3f8a3a");
      for (var l = 0; l < 2; l++){ var ly = y - ph2 - hgt * (0.3 + l * 0.3), sd = l % 2 ? 1 : -1, gl2 = ctx.createLinearGradient(x, ly - s * 0.08, x, ly + s * 0.08); gl2.addColorStop(0, "#7cc35f"); gl2.addColorStop(1, "#3c8a35"); ctx.fillStyle = gl2; ctx.beginPath(); ctx.ellipse(x + sd * s * 0.17, ly, s * 0.17, s * 0.075, sd * 0.45, 0, 6.2832); ctx.fill(); }
      var gx = x + s * 0.17, gy = y - ph2 - hgt * 0.55;
      ctx.fillStyle = C ? "#5c9e3a" : "#e2c13a"; ctx.beginPath();
      ctx.ellipse(gx, gy, s * 0.07, s * 0.17, 0.25, 0, 6.2832); ctx.fill();
      /* une graine posée sur le pot : lisse (R) ou ridée (rr) */
      var sx0 = x - s * 0.13, sy0 = y - ph2 - s * 0.03, sr = Math.max(1.6, s * 0.075);
      if (Dd) D.ball(ctx, sx0, sy0, sr, "#c9c25a"); else { ctx.fillStyle = "#a9a24a"; ctx.beginPath(); for (var z = 0; z < 10; z++){ var az = z / 10 * 6.2832, rz = sr * (z % 2 ? 0.72 : 1.1); ctx.lineTo(sx0 + Math.cos(az) * rz, sy0 + Math.sin(az) * rz); } ctx.closePath(); ctx.fill(); }
      var fc = A ? "#8e3fa8" : "#f6f2ea";
      for (var pt = 0; pt < 3; pt++){ var gfl = ctx.createRadialGradient(x - s * 0.05, top - s * 0.1, 0, x, top - s * 0.04, s * 0.2); gfl.addColorStop(0, D.sh(fc, 0.35)); gfl.addColorStop(1, D.sh(fc, -0.15)); ctx.fillStyle = gfl; ctx.beginPath(); ctx.ellipse(x + (pt - 1) * s * 0.11, top - s * 0.05, s * 0.12, s * 0.16, (pt - 1) * 0.6, 0, 6.2832); ctx.fill(); }
      if (!A){ ctx.strokeStyle = "rgba(120,110,100,.5)"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.arc(x, top - s * 0.04, s * 0.14, 0, 6.2832); ctx.stroke(); }
    }
    var SW = 0.9, CD = 1.0, PH = SW + CD, HOLD = 3.2;
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, i, j;
      var cs = [0, 1, 2, 3].map(cond), num = 1, den = 1; cs.forEach(function(t){ num *= t[2]; den *= t[3]; });
      var irr = frac(num, den) === Math.round(256 * num / den) + "/256", P = num / den, keep = Math.round(256 * P), res = frac(num, den);
      var phase = Math.min(4, Math.floor(ph / PH)), tph = ph - phase * PH, u = Math.min(1, tph / SW), showing = phase < 4 && tph >= SW;
      /* effectifs après chaque gène (comptés dans l'échiquier) */
      var after = [256, 0, 0, 0, 0];
      for (var gq = 0; gq < 4; gq++){ var nn = 0; for (var r0 = 0; r0 < 16; r0++) for (var q0 = 0; q0 < 16; q0++){ var okk = true; for (var g2 = 0; g2 <= gq; g2++) if (!ok(nDom(r0, q0, g2), cs[g2][0])) okk = false; if (okk) nn++; } after[gq + 1] = nn; }
      c.clear();
      /* serre */
      var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e9ef"); g.addColorStop(0.55, "#eef4ef"); g.addColorStop(1, "#cdd6cc"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.filter = "blur(2px)"; ctx.strokeStyle = "rgba(110,130,140,.22)"; ctx.lineWidth = 3;
      for (i = 0; i <= 6; i++){ var xx = W * i / 6; ctx.beginPath(); ctx.moveTo(xx, 0); ctx.lineTo(W / 2 + (xx - W / 2) * 1.5, H * 0.34); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(0, H * 0.17); ctx.lineTo(W, H * 0.17); ctx.stroke(); ctx.restore();
      var sun = ctx.createRadialGradient(W * 0.85, -20, 10, W * 0.85, -20, W * 0.7); sun.addColorStop(0, "rgba(255,244,210,.6)"); sun.addColorStop(1, "rgba(255,244,210,0)"); ctx.fillStyle = sun; ctx.fillRect(0, 0, W, H);
      /* étiquettes des gènes (cliquables) */
      chips = []; var cw = mob ? (W - 26) / 4 : (W - 140) / 4, chh = 46, cy = 10, x0 = 10;
      for (i = 0; i < 4; i++){
        var t = cs[i], gn = GN[i], v = t[0], act = phase === i, past = phase > i, cx = x0 + i * (cw + 2);
        var txt = v === "d" ? gn[2] : v === "r" ? gn[3] : v === "h" ? gn[0] + gn[0].toLowerCase() : v === "o" ? gn[0] + gn[0] : "peu importe";
        D.card(ctx, cx, cy, cw - 4, chh, {r: 8, fill: act ? "#fff6d8" : "rgba(255,255,255,.92)", stroke: false});
        D.T(ctx, "Gène " + gn[0], cx + 8, cy + 13, {s: 11, w: 800, c: "#5f6b7a", a: "left"});
        D.T(ctx, t[2] + "/" + t[3], cx + cw - 11, cy + 13, {s: act ? (mob ? 13 : 15) : 12, w: 800, c: past || act ? "#1f4b9e" : "#8a95a3", a: "right", mono: true});
        D.T(ctx, txt, cx + (mob ? 6 : 8), cy + 33, {s: mob ? 11 : 12, w: 800, c: "#13233a", a: "left"});
        chips.push({x: cx, y: cy, w: cw - 4, h: chh});
      }
      if (!mob){ var rx = x0 + 4 * (cw + 2) + 4; D.card(ctx, rx, cy, W - rx - 10, chh, {r: 8, fill: "#13233a", stroke: false}); D.T(ctx, "= " + res, rx + (W - rx - 10) / 2, cy + chh / 2 + 1, {s: 18, w: 800, c: "#fff", mono: true}); }
      else { D.card(ctx, 10, cy + chh + 6, W - 20, 30, {r: 8, fill: "#13233a", stroke: false}); D.T(ctx, cs.map(function(q){ return q[2] + "/" + q[3]; }).join(" × ") + " = " + res, W / 2, cy + chh + 21.5, {s: 13, w: 800, c: "#fff", mono: true}); }
      /* bac de 16 × 16 pois en perspective */
      var topY = mob ? 180 : 144, botY = H - (mob ? 50 : 54), bL = W * 0.2, bR = W * 0.8, fL = W * 0.02, fR = W * 0.98;
      function pt(a, b){ var bb = b * (0.62 + 0.38 * b), yy = topY + (botY - topY) * bb, L = bL + (fL - bL) * bb, R = bR + (fR - bR) * bb; return [L + (R - L) * a, yy, (R - L) / 16]; }
      var c0 = pt(0, 0), c1 = pt(1, 0), c2 = pt(1, 1), c3 = pt(0, 1);
      D.shadow(ctx, W / 2 + 6, c3[1] + 28, W * 0.58, 20, 0.6);
      ctx.fillStyle = "#2c2f2a"; ctx.beginPath(); ctx.moveTo(c0[0] - 4, c0[1] - 6); ctx.lineTo(c1[0] + 4, c1[1] - 6); ctx.lineTo(c2[0] + 4, c2[1] + 4); ctx.lineTo(c3[0] - 4, c3[1] + 4); ctx.closePath(); ctx.fill();
      var gs = ctx.createLinearGradient(0, c0[1], 0, c3[1]); gs.addColorStop(0, "#6b4a32"); gs.addColorStop(1, "#8a6040"); ctx.fillStyle = gs; ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(c1[0], c1[1]); ctx.lineTo(c2[0], c2[1]); ctx.lineTo(c3[0], c3[1]); ctx.closePath(); ctx.fill();
      var gf = ctx.createLinearGradient(0, c3[1], 0, c3[1] + 22); gf.addColorStop(0, "#3a3d37"); gf.addColorStop(1, "#1d1f1b"); ctx.fillStyle = gf; ctx.fillRect(c3[0] - 4, c3[1] + 4, c2[0] - c3[0] + 8, 18);
      if (phase < 4 && !showing){ var sx = c3[0] + (c2[0] - c3[0]) * u, bx = c0[0] + (c1[0] - c0[0]) * u; ctx.save(); var gl = ctx.createLinearGradient(sx - 18, 0, sx + 18, 0); gl.addColorStop(0, "rgba(255,230,140,0)"); gl.addColorStop(0.5, "rgba(255,230,140,.38)"); gl.addColorStop(1, "rgba(255,230,140,0)"); ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(bx - 9, c0[1]); ctx.lineTo(bx + 9, c0[1]); ctx.lineTo(sx + 18, c3[1]); ctx.lineTo(sx - 18, c3[1]); ctx.closePath(); ctx.fill(); ctx.restore(); }
      var fin = phase === 4, list = []; cells = [];
      for (j = 0; j < 16; j++) for (i = 0; i < 16; i++){
        var bj = 0.09 + 0.91 * (j + 0.5) / 16, p = pt((i + 0.5) / 16, bj), r = j, q = i, pass = true; p = [p[0], p[1], p[2] * (0.72 + 0.32 * bj)];
        for (gq = 0; gq < 4; gq++){ var applied = gq < phase || (gq === phase && (i + 0.5) / 16 < u); if (applied && !ok(nDom(r, q, gq), cs[gq][0])) pass = false; }
        list.push([p, r, q, pass]); cells.push({x: p[0], y: p[1] - p[2] * 0.3, r: r, q: q});
      }
      list.forEach(function(it){ if (!it[3]) plant(ctx, it[0][0], it[0][1] + it[0][2] * 0.22, it[0][2] * 1.1, it[1], it[2], true, false); });
      if (fin){ ctx.fillStyle = "rgba(10,12,8,.4)"; ctx.beginPath(); ctx.moveTo(c0[0] - 4, c0[1] - 6); ctx.lineTo(c1[0] + 4, c1[1] - 6); ctx.lineTo(c2[0] + 4, c2[1] + 22); ctx.lineTo(c3[0] - 4, c3[1] + 22); ctx.closePath(); ctx.fill(); }
      var grow = fin ? 1 + 0.15 * D.ease((ph - 4 * PH) / 0.5) : 1;
      list.forEach(function(it){ if (it[3]) plant(ctx, it[0][0], it[0][1] + it[0][2] * 0.22, it[0][2] * 1.1 * grow, it[1], it[2], false, fin); });
      /* le nombre restant, en grand, à chaque étape */
      var big = null, small = null;
      if (showing){ big = String(after[phase + 1]); small = "pois après le gène " + GN[phase][0] + " (× " + cs[phase][2] + "/" + cs[phase][3] + ")"; }
      else if (fin){ big = keep + " / 256"; small = irr ? "des descendants" : "= " + res; }
      /* encart au-dessus du bac, hors des plantes : toujours le nombre de pois restants */
      if (!big){ var alive0 = list.filter(function(it){ return it[3]; }).length; big = String(alive0); small = "pois restent · tri selon le gène " + GN[phase][0]; }
      var cyb = mob ? 124 : 88, wb2 = D.tw(ctx, big, 30, 800), ws2 = D.tw(ctx, small, 12, 800), bw2 = wb2 + ws2 + 40;
      D.card(ctx, W / 2 - bw2 / 2, cyb - 24, bw2, 48, {r: 14, fill: fin ? "#13233a" : "rgba(255,255,255,.94)", stroke: false});
      D.T(ctx, big, W / 2 - bw2 / 2 + 16, cyb + 1, {s: 30, w: 800, c: fin ? "#fff" : "#13233a", a: "left"}); D.T(ctx, small, W / 2 - bw2 / 2 + 26 + wb2, cyb + 2, {s: 12, w: 800, c: fin ? "#f4c542" : "#1f4b9e", a: "left"});
      /* légende du bas : suit l'étape affichée */
      var tx = fin ? keep + " pois sur 256" + (irr ? "" : " = " + res) : showing ? "Après le gène " + GN[phase][0] + " : " + after[phase + 1] + " pois" : "Tri selon le gène " + GN[phase][0] + " (" + after[phase] + " pois avant)";
      var tw0 = D.tw(ctx, tx, 12, 800) + 30;
      D.card(ctx, W / 2 - tw0 / 2, H - (mob ? 38 : 42), tw0, 30, {r: 15, fill: fin ? "#13233a" : "rgba(255,255,255,.92)", stroke: false});
      D.T(ctx, tx, W / 2, H - (mob ? 23 : 27), {s: 12, w: 800, c: fin ? "#fff" : "#13233a"});
      /* info-bulle */
      if (tip && T - tip.at < 5){ var tg = gt(tip.r, tip.q), l1 = gam(tip.r) + " × " + gam(tip.q) + " → " + tg, okAll = [0, 1, 2, 3].every(function(gq2){ return ok(nDom(tip.r, tip.q, gq2), cs[gq2][0]); });
        var l2 = GN.map(function(gg, gq2){ return nDom(tip.r, tip.q, gq2) > 0 ? gg[2] : gg[3]; }).join(", ");
        var tw2 = Math.min(W - 12, Math.max(D.tw(ctx, l1, 11, 800), D.tw(ctx, l2, 11, 700)) + 20), tx2 = D.cl(tip.x - tw2 / 2, 6, W - tw2 - 6), ty2 = Math.max(6, tip.y - 70);
        D.card(ctx, tx2, ty2, tw2, 50, {r: 8, fill: "#13233a", stroke: false});
        D.T(ctx, l1, tx2 + 10, ty2 + 16, {s: 11, w: 800, c: "#fff", a: "left", mono: true}); D.T(ctx, l2, tx2 + 10, ty2 + 35, {s: 11, w: 700, c: okAll ? "#f4c542" : "#c9d3df", a: "left"});
      } else tip = null;
      ro.set(0, res); ro.set(1, S.fmt(P * 100, 2) + " %"); ro.set(2, keep + " sur 256"); ro.set(3, "≈ " + S.fmt(1000 * P, 0));
      note.set("Le bac contient l'échiquier complet : 16 types de gamètes par parent, 16 × 16 = 256 cases. Compter les cases retenues donne " + keep + "/256" + (irr ? "" : " = " + res) + " ; la règle du produit donne le même résultat sans échiquier : " + cs.map(function(q){ return q[2] + "/" + q[3]; }).join(" × ") + " = " + res + ".", fin ? "ok" : "");
    }
    k.draw(render);
    var L = k.loop(function(dt){ T += dt; ph += dt; if (ph > PH * 4 + HOLD) ph = 0; render(); });
    L.play();
  }
});

SFA.sim({
  id: "b6-c02-khi2", ch: "c02", tag: "Statistique",
  titre: "Le test du khi-deux : l'écart est-il dû au hasard ?",
  resume: "Compare des effectifs observés aux proportions attendues : le khi-deux (χ²) et la probabilité de l'écart décident.",
  but: "Choisis un jeu de données (Mendel, Morgan…) ou modifie toi-même les effectifs observés : fais glisser le sommet d'une barre à la souris ou au doigt. Le simulateur calcule χ² = Σ (observé − attendu)² / attendu et le place sur la courbe de la loi du χ², face au seuil de 5 %.",
  aRetenir: "Si χ² est inférieur au seuil (3,84 pour 1 degré de liberté, 7,81 pour 3), l'écart est compatible avec le hasard : on ne rejette pas le modèle. Au-dessus, le modèle est rejeté. Pour les données de Morgan, un χ² énorme signale que les gènes ne sont pas indépendants : ils sont liés.",
  piege: "« Ne pas rejeter » ne veut pas dire « prouver » : on dit que les données sont compatibles avec le modèle. Le test exige des effectifs attendus d'au moins 5 par classe.",
  build: function(k, S){
    var c = k.canvas(window.innerWidth < 760 ? 440 : 430), P = S.draw.palette, vfix = null, drag = -1, bars = [];
    var DATA = {
      pois: {m: "d", v: [315, 108, 101, 32], t: "Pois de Mendel (rond/ridé, jaune/vert)"},
      mois: {m: "t", v: [787, 277, 0, 0], t: "Pois de Mendel (tige haute/naine)"},
      dros: {m: "u", v: [965, 944, 206, 185], t: "Drosophile, test-cross de Morgan"},
      perso: {m: "d", v: [90, 30, 30, 10], t: "Données personnalisées"}
    };
    var pre = k.select("Jeu de données", Object.keys(DATA).map(function(x){ return [x, DATA[x].t]; }), "pois", function(v){ var d = DATA[v]; model.value = d.m; model.set(d.m); for (var i = 0; i < 4; i++) sl[i].set(d.v[i]); vfix = null; });
    var model = k.seg("Modèle attendu", [["d", "9:3:3:1"], ["u", "1:1:1:1"], ["t", "3:1"]], "d");
    var sl = [0, 1, 2, 3].map(function(i){ return k.slider("Effectif de la classe " + (i + 1), 0, 1000, 1, DATA.pois.v[i], ""); });
    var ro = k.readouts(["Total", "χ²", "Degrés de liberté", "Probabilité (p)"]);
    var note = k.note("", "");
    var FR = {d: [9 / 16, 3 / 16, 3 / 16, 1 / 16], u: [0.25, 0.25, 0.25, 0.25], t: [0.75, 0.25]};
    c.pointer(function(t, p){
      if (t === "down"){ drag = -1; bars.forEach(function(b, i){ if (p.x >= b.x0 - 6 && p.x <= b.x1 + 6 && p.y >= b.top - 14 && p.y <= b.base + 8) drag = i; }); if (drag >= 0){ vfix = bars.vmax; } }
      if ((t === "down" || t === "drag") && drag >= 0){ var b = bars[drag], v = Math.round((b.base - p.y) / (b.base - b.ytop) * vfix); sl[drag].set(Math.max(0, Math.min(1000, v))); }
      if (t === "up"){ drag = -1; vfix = null; }
    });
    k.draw(function(){
      c.clear(); var fr = FR[model.value], nc = fr.length, O = [], N = 0, i, ctx = c.ctx, W = c.W;
      for (i = 0; i < nc; i++){ O.push(sl[i].value); N += sl[i].value; }
      var E = fr.map(function(f){ return f * N; }), chi = 0, small = false;
      if (N > 0) for (i = 0; i < nc; i++){ chi += E[i] > 0 ? Math.pow(O[i] - E[i], 2) / E[i] : 0; if (E[i] < 5) small = true; }
      var df = nc - 1, p = df === 1 ? B.erfc(Math.sqrt(chi / 2)) : B.erfc(Math.sqrt(chi / 2)) + Math.sqrt(2 * chi / Math.PI) * Math.exp(-chi / 2);
      if (N === 0) p = 1;
      var crit = df === 1 ? 3.84 : 7.81, vmax = vfix || Math.max(20, Math.max.apply(null, O.concat(E))) * 1.18;
      /* barres (le sommet se glisse) */
      var x0 = 40, w = W - 56, base = 196, ytop = 34, bw = Math.min(64, w / nc * 0.62); bars = []; bars.vmax = vmax;
      S.draw.text(c, "Effectifs observés (glisse un sommet) et attendus (pointillés)", W / 2, 12, {size: 12, color: P.grey});
      ctx.strokeStyle = "#a3adba"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0 - 8, base); ctx.lineTo(x0 + w, base); ctx.stroke();
      var cols = ["#1f4b9e", "#24775a", "#c26a0c", "#6236c4"];
      O.forEach(function(v, q){
        var cx = x0 + w * (q + 0.5) / nc, bh = (base - ytop) * Math.min(1, v / vmax), eh = (base - ytop) * Math.min(1, E[q] / vmax);
        var g = ctx.createLinearGradient(0, base - bh, 0, base); g.addColorStop(0, cols[q]); g.addColorStop(1, S.draw.tint(cols[q], 0.7));
        ctx.fillStyle = g; S.draw.rrect(c, cx - bw / 2, base - bh, bw, bh, 5); ctx.fill();
        ctx.strokeStyle = P.ink; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(cx - bw / 2 - 5, base - eh); ctx.lineTo(cx + bw / 2 + 5, base - eh); ctx.stroke(); ctx.setLineDash([]);
        /* poignée */
        S.draw.dot(c, cx, base - bh, 7, drag === q ? P.red : "#fff"); ctx.beginPath(); ctx.arc(cx, base - bh, 7, 0, 6.2832); ctx.lineWidth = 2.2; ctx.strokeStyle = cols[q]; ctx.stroke();
        S.draw.text(c, S.fmt(v, 0), cx, base - bh - 18, {size: 12.5});
        S.draw.text(c, "classe " + (q + 1), cx, base + 12, {size: 11.5, weight: 600});
        S.draw.text(c, "att. " + S.fmt(E[q], 1), cx, base + 26, {size: 10.5, color: P.grey, weight: 600});
        bars.push({x0: cx - bw / 2, x1: cx + bw / 2, top: base - bh, base: base, ytop: ytop});
      });
      /* loi du khi-deux */
      var gy = 250, ax = S.draw.axes(c, {x0: 0, x1: 14, y0: 0, y1: 0.5, t: gy, b: 28, l: 40, r: 14, stepX: 2, stepY: 0.25, xl: "χ²", grid: true});
      var f = df === 1 ? function(x){ return Math.min(0.5, Math.exp(-x / 2) / Math.sqrt(2 * Math.PI * Math.max(x, 1e-4))); } : function(x){ return Math.sqrt(x) * Math.exp(-x / 2) / 2.5066; };
      S.draw.area(c, ax, f, crit, 14, P.red, 0.28); S.draw.area(c, ax, f, 0, crit, P.green, 0.12);
      S.draw.fn(c, ax, f, P.ink, 2);
      S.draw.line(c, ax.X(crit), ax.T, ax.X(crit), ax.B, P.red, 1.6, [5, 4]);
      S.draw.text(c, "seuil 5 % : " + S.fmt(crit, 2), ax.X(crit) + 5, ax.T + 8, {align: "left", size: 11, color: P.red});
      S.draw.text(c, "loi du χ² (" + df + " ddl)", ax.R - 4, ax.T + 8, {align: "right", size: 11, color: P.grey});
      var cc = Math.min(13.6, chi), yy = Math.min(0.46, f(Math.max(cc, 0.15)));
      if (N > 0){ S.draw.line(c, ax.X(cc), ax.B, ax.X(cc), ax.Y(yy), chi > crit ? P.red : P.green, 2); S.draw.dot(c, ax.X(cc), ax.Y(yy), 6.5, chi > crit ? P.red : P.green); S.draw.label(c, "χ² = " + S.fmt(chi, 2) + (chi > 13.6 ? " →" : ""), Math.min(W - 60, Math.max(60, ax.X(cc))), ax.B - 14, {color: chi > crit ? P.red : P.green, size: 11.5}); }
      ro.set(0, N); ro.set(1, S.fmt(chi, 2)); ro.set(2, df); ro.set(3, p < 0.001 ? "< 0,001" : S.fmt(p, 3));
      if (N === 0) note.set("Aucun effectif : règle les curseurs ou glisse les barres.", "warn");
      else if (chi > crit) note.set("χ² = " + S.fmt(chi, 2) + " &gt; seuil " + S.fmt(crit, 2) + " : l'écart est trop grand pour être dû au seul hasard (p &lt; 5 %). <b>On rejette le modèle</b>." + (model.value === "u" ? " Pour un test-cross dihybride, cela signale des gènes liés." : ""), "warn");
      else note.set("χ² = " + S.fmt(chi, 2) + " ≤ seuil " + S.fmt(crit, 2) + " : l'écart est compatible avec le hasard. <b>Le modèle n'est pas rejeté.</b>", "ok");
      if (model.value === "t" && N > 0) note.set(note.el.innerHTML + " <i>Modèle 3 : 1 : seules les classes 1 et 2 comptent ; les curseurs 3 et 4 sont ignorés.</i>", chi > crit ? "warn" : "ok");
      if (small && N > 0) note.set(note.el.innerHTML + " <i>Attention : un effectif attendu est inférieur à 5, le test est peu fiable.</i>", "warn");
    });
  }
});


SFA.sim({
  id: "b6-c02-explosion", ch: "c02", tag: "Niche utile",
  titre: "Combien de gènes ? L'explosion des combinaisons",
  resume: "Avec n gènes hétérozygotes, les gamètes différents sont 2ⁿ et les cases d'un échiquier 4ⁿ : obtenir un double récessif devient vite improbable.",
  but: "À l'ouverture, n monte de 1 à 23 paires de chromosomes (le cas humain) : le nombre de génotypes, 3ⁿ, dépasse la population de la France puis celle de la Terre ; 2ⁿ, le nombre de gamètes différents, atteint 8,4 millions. Ensuite la cellule reprend sa méiose : chaque paire (bleu = chromosome reçu du père, bordeaux = reçu de la mère) s'oriente au hasard ; la méiose I donne deux cellules aux combinaisons complémentaires, puis la méiose II donne 4 gamètes (2 de chaque type) qui rejoignent la collection. Touche une paire pour la retourner, règle n et compte les gamètes différents obtenus.",
  aRetenir: "Pour n gènes hétérozygotes indépendants : 2ⁿ gamètes différents, 3ⁿ génotypes possibles, 2ⁿ phénotypes (dominance complète), 4ⁿ cases d'échiquier, et P(tout récessif) = (1/4)ⁿ. Chez l'humain (23 paires), 2²³ ≈ 8,4 millions de gamètes différents par le seul brassage interchromosomique, avant même le crossing-over.",
  piege: "Ces calculs supposent des gènes indépendants (sur des chromosomes différents) et tous hétérozygotes. Les gènes liés (même chromosome) ne se combinent pas librement, et la plupart des gènes ne sont pas hétérozygotes chez un individu donné.",
  build: function(k, S){
    var D = window.B6S, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 2.0 : 1.32});
    var n = k.slider("Gènes hétérozygotes indépendants (n)", 1, 23, 1, 4, "", function(){ demo = null; resetAll(); prime(); });
    var m = k.slider("Descendants obtenus", 1, 200, 1, 16, "", function(){ demo = null; });
    k.button("+ 100 gamètes d'un coup", function(){ demo = null; for (var i = 0; i < 25; i++){ var o = randO(), oc = (~o) & ((1 << n.value) - 1); addG(o); addG(o); addG(oc); addG(oc); } });
    k.button("Revoir l'explosion (1 → 23)", function(){ demo = {t: 0}; });
    var ro = k.readouts(["Gamètes différents 2ⁿ", "Génotypes 3ⁿ", "Cases de l'échiquier 4ⁿ", "P(tout récessif)", "P(au moins un) parmi les descendants", "Descendants pour 95 % de chances"]);
    var note = k.note("", "");
    var CP = "#4f6d8f", CMo = "#8e3b52", T = 0, ph = 0.8, ori = 0, nori = 0, dom = 0, seen = {}, nSeen = 0, made = 0, gal = [], fly = [], pairs = [], rnd = Math.random, sent = false, demo = {t: 0};
    var UP = "ABCDEFGHIJKLMNOPQRSTUVW", LO = UP.toLowerCase();
    function grp(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    function sup(v){ return String(v).split("").map(function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; }).join(""); }
    function randO(){ var o = 0; for (var i = 0; i < n.value; i++) if (rnd() < 0.5) o |= 1 << i; return o; }
    /* un gamète = pour chaque paire, le chromosome qui part à droite : bit = 1 → chromosome paternel */
    function addG(o){ var key = o & ((1 << n.value) - 1); made++; if (!seen[key]){ seen[key] = 1; nSeen++; } gal.push(key); if (gal.length > 40) gal.shift(); }
    function resetAll(){ sent = false; var r = B.rng(5 + n.value * 17); dom = 0; for (var i = 0; i < n.value; i++) if (r() < 0.5) dom |= 1 << i; ori = randO(); nori = ori; seen = {}; nSeen = 0; made = 0; gal = []; fly = []; ph = 0; }
    /* démarrage : deux méioses déjà faites (huit gamètes, deux de chaque type par méiose), pour que la collection ne soit pas vide */
    function prime(){ for (var q = 0; q < 2; q++){ var o = randO(), oc = (~o) & ((1 << n.value) - 1); addG(o); addG(o); addG(oc); addG(oc); } }
    function letters(key){ var s = ""; for (var i = 0; i < (n.value > 8 ? 4 : n.value); i++){ var pat = (key >> i) & 1; s += ((dom >> i) & 1) === pat ? UP[i] : LO[i]; } return s; }
    c.pointer(function(t, p){ if (t !== "down") return; demo = null; pairs.forEach(function(pp){ if (Math.abs(p.y - pp.y) < pp.h / 2 + 2 && Math.abs(p.x - pp.x) < pp.h * 1.4){ nori ^= 1 << pp.i; if (ph > 0.6){ ph = 0; sent = false; } } }); });
    /* chromosome répliqué : deux chromatides sœurs, centromère pincé */
    function chromo(ctx, x, y, h, col, lab){
      var w = Math.max(2, h * 0.17), cy = y - h * 0.1, half = w * 0.55;
      [-1, 1].forEach(function(sd){ var xc = x + sd * half, g = ctx.createLinearGradient(xc - w / 2, 0, xc + w / 2, 0); g.addColorStop(0, D.sh(col, 0.35)); g.addColorStop(0.5, col); g.addColorStop(1, D.sh(col, -0.35));
        D.cap(ctx, xc, y - h / 2 + w / 2, xc + sd * w * 0.08, cy - w * 0.35, w, g); D.cap(ctx, xc + sd * w * 0.08, cy + w * 0.35, xc + sd * w * 0.2, y + h / 2 - w / 2, w, g); });
      ctx.fillStyle = D.sh(col, -0.4); ctx.beginPath(); ctx.ellipse(x, cy, w * 0.95, w * 0.42, 0, 0, 6.2832); ctx.fill();
      if (lab && h >= 22) D.T(ctx, lab, x, y + h * 0.22, {s: 11, w: 800, c: "#fff", halo: "rgba(20,25,35,.85)", hw: 3});
    }
    function gameteCell(ctx, x, y, r, key, nn){
      D.shadow(ctx, x, y + r * 0.98, r * 0.9, r * 0.22, 0.3);
      var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, "rgba(255,250,240,.75)"); g.addColorStop(0.75, "rgba(236,222,200,.45)"); g.addColorStop(1, "rgba(200,180,150,.55)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(240,225,200,.8)"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "rgba(170,150,210,.35)"; ctx.beginPath(); ctx.ellipse(x, y + r * 0.05, r * 0.6, r * 0.5, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(150,130,200,.6)"; ctx.lineWidth = 0.8; ctx.stroke();
      var k2 = Math.min(nn, 12), bw = Math.min(3.4, r * 1.0 / k2 * 1.1);
      for (var i = 0; i < k2; i++){ var pat = (key >> i) & 1, xx = x - (k2 - 1) * bw * 0.65 + i * bw * 1.3; D.cap(ctx, xx, y - r * 0.26, xx, y + r * 0.3, bw, pat ? CP : CMo); }
      ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(x - r * 0.4, y - r * 0.5, r * 0.25, r * 0.12, -0.6, 0, 6.2832); ctx.fill();
    }
    var grain = []; (function(){ var r = B.rng(11); for (var i = 0; i < 90; i++) grain.push([r() * 2 - 1, r() * 2 - 1, 0.6 + r() * 1.2]); })();
    /* champ du microscope (tissu flou), dessiné une fois par taille de canevas */
    var fieldCv = null, fieldKey = "";
    function field(W, H, fx, fy, Rf){
      var dpr = c.cv.width / W, key = W + "x" + H + "x" + Math.round(Rf);
      if (fieldKey === key) return fieldCv;
      fieldCv = document.createElement("canvas"); fieldCv.width = Math.round(W * dpr); fieldCv.height = Math.round(H * dpr); fieldKey = key;
      var g = fieldCv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.fillStyle = "#07090d"; g.fillRect(0, 0, W, H);
      g.save(); g.beginPath(); g.arc(fx, fy, Rf, 0, 6.2832); g.clip();
      var bgf = g.createRadialGradient(fx - Rf * 0.2, fy - Rf * 0.3, Rf * 0.1, fx, fy, Rf); bgf.addColorStop(0, "#f3e4ee"); bgf.addColorStop(1, "#d9bfd3"); g.fillStyle = bgf; g.fillRect(fx - Rf, fy - Rf, 2 * Rf, 2 * Rf);
      /* coupe de tube séminifère floue : cellules voisines (cytoplasme rose, noyaux violets) */
      g.filter = "blur(5px)"; var r = B.rng(29);
      for (var i = 0; i < 46; i++){ var a = r() * 6.2832, d = Math.sqrt(r()) * Rf * 1.05, x = fx + Math.cos(a) * d, y = fy + Math.sin(a) * d, s = Rf * (0.09 + r() * 0.08);
        g.fillStyle = "rgba(214,150,190,.55)"; g.beginPath(); g.ellipse(x, y, s * 1.2, s, a, 0, 6.2832); g.fill();
        g.fillStyle = "rgba(110,70,150,.55)"; g.beginPath(); g.arc(x + s * 0.1, y, s * 0.45, 0, 6.2832); g.fill(); }
      g.filter = "none";
      var vig = g.createRadialGradient(fx, fy, Rf * 0.72, fx, fy, Rf); vig.addColorStop(0, "rgba(0,0,0,0)"); vig.addColorStop(1, "rgba(0,0,0,.55)"); g.fillStyle = vig; g.fillRect(fx - Rf, fy - Rf, 2 * Rf, 2 * Rf);
      g.restore();
      g.strokeStyle = "rgba(160,170,185,.35)"; g.lineWidth = 3; g.beginPath(); g.arc(fx, fy, Rf + 1.5, 0, 6.2832); g.stroke();
      return fieldCv;
    }
    function sig3(p){ return p >= 1e-3 ? p.toPrecision(3).replace(".", ",") : S.sci(p, 2); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, N = n.value, i, tot = Math.pow(2, N);
      c.clear();
      /* mise en page : la cellule (objet principal) occupe la moitié du cadre */
      var titleH = mob ? 56 : 48, rx = W * (mob ? 0.44 : 0.42), ry = H * (mob ? 0.285 : 0.3), cx = W / 2, cy = titleH + 4 + ry, Rf = Math.max(W * 0.49, ry * 1.05);
      ctx.drawImage(field(W, H, cx, cy, Rf), 0, 0, W, H);
      /* le chiffre-chute : 2ⁿ en grand */
      var big = "2" + sup(N) + " = " + grp(tot), wb = D.tw(ctx, big, 24, 800);
      D.T(ctx, big, 14, 24, {s: 24, w: 800, c: "#ffffff", a: "left", halo: "rgba(7,9,13,.8)", hw: 4});
      if (!mob) D.T(ctx, "gamètes différents", 26 + wb, 27, {s: 12, w: 800, c: "#cdd9e5", a: "left", halo: "rgba(7,9,13,.8)"});
      else D.T(ctx, "gamètes différents", 14, 46, {s: 12, w: 800, c: "#cdd9e5", a: "left", halo: "rgba(7,9,13,.8)"});
      /* barre d'échelle : la cellule (spermatocyte en division) mesure environ 20 µm de long */
      var bar = 5 * (2 * rx) / 20; D.cap(ctx, W - 14 - bar, 30, W - 14, 30, 3, "#ffffff"); D.T(ctx, "5 µm", W - 14 - bar / 2, 17, {s: 11, w: 800, c: "#ffffff", halo: "rgba(7,9,13,.8)"});
      /* cellule en méiose */
      var m2 = D.ease((ph - 2.45) / 0.5); ctx.save(); ctx.globalAlpha = 1 - m2;
      var ana = D.ease((ph - 1.0) / 0.7), pinch = D.ease((ph - 1.55) / 0.45) * 0.45;
      function cellPath(sc){ ctx.beginPath(); for (var q = 0; q <= 64; q++){ var a = q / 64 * 6.2832, sx = Math.cos(a), sy = Math.sin(a), pk = 1 - pinch * Math.exp(-sx * sx * 18); ctx.lineTo(cx + rx * sc * sx, cy + ry * sc * sy * pk); } ctx.closePath(); }
      D.shadow(ctx, cx + 6, cy + ry * 0.92, rx * 0.95, ry * 0.18, 0.25);
      var gcell = ctx.createRadialGradient(cx - rx * 0.3, cy - ry * 0.4, 10, cx, cy, rx); gcell.addColorStop(0, "#fdf8fb"); gcell.addColorStop(0.75, "#eadbe7"); gcell.addColorStop(1, "#cdb0c9");
      cellPath(1); ctx.fillStyle = gcell; ctx.fill();
      ctx.save(); cellPath(0.985); ctx.clip(); grain.forEach(function(gq){ ctx.fillStyle = "rgba(120,80,120,.13)"; ctx.beginPath(); ctx.arc(cx + gq[0] * rx * 0.95, cy + gq[1] * ry * 0.95, gq[2] * 1.3, 0, 6.2832); ctx.fill(); }); ctx.restore();
      cellPath(1); ctx.lineWidth = 2.4; ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.stroke(); cellPath(0.975); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(150,110,150,.55)"; ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.9, ry * 0.88, 0, 3.6, 4.4); ctx.stroke();
      /* fuseau */
      var pL = cx - rx * 0.84, pR = cx + rx * 0.84; [pL, pR].forEach(function(px){ S.draw.glow(c, px, cy, 20, "#ffcf5a", 0.5); D.ball(ctx, px, cy, 4.5, "#e0a030"); });
      var ND = N > 8 ? 4 : N, top = cy - ry * (N > 8 ? 0.66 : 0.8), bot = cy + ry * (N > 8 ? 0.56 : 0.8), sp = (bot - top) / ND, hC = Math.min(mob ? 60 : 62, sp * 0.84), dX = Math.max(hC * 0.36, 6);
      pairs = [];
      var spread = dX + ana * (rx * 0.55 - dX);
      ctx.save(); ctx.strokeStyle = "rgba(120,100,130,.3)"; ctx.lineWidth = 0.9;
      for (i = 0; i < ND; i++){ var yy = top + sp * (i + 0.5); ctx.beginPath(); ctx.moveTo(pL, cy); ctx.lineTo(cx - spread, yy); ctx.moveTo(pR, cy); ctx.lineTo(cx + spread, yy); ctx.stroke(); }
      ctx.restore();
      if (ph < 1.0){ ctx.save(); ctx.setLineDash([4, 5]); ctx.strokeStyle = "rgba(90,70,110,.3)"; ctx.beginPath(); ctx.moveTo(cx, top - 8); ctx.lineTo(cx, bot + 8); ctx.stroke(); ctx.restore(); }
      var sw = D.ease(ph / 0.6);
      for (i = 0; i < ND; i++){
        var y = top + sp * (i + 0.5), o0 = (ori >> i) & 1, o1 = (nori >> i) & 1, s0 = o0 ? 1 : -1, s1 = o1 ? 1 : -1;
        var sgn = ph < 0.6 ? s0 + (s1 - s0) * sw : s1, lift = ph < 0.6 && o0 !== o1 ? Math.sin(sw * Math.PI) * hC * 0.5 : 0;
        var xP = cx + sgn * spread, xM = cx - sgn * spread, dP = ((dom >> i) & 1) === 1;
        chromo(ctx, xP, y - lift, hC, CP, dP ? UP[i] : LO[i]); chromo(ctx, xM, y + lift, hC, CMo, dP ? LO[i] : UP[i]);
        pairs.push({i: i, x: cx, y: y, h: Math.max(hC, 12)});
      }
      ctx.restore();
      /* méiose II : quatre cellules, deux de chaque type */
      var cells4 = [[cx + rx * 0.5, cy - ry * 0.45, 1], [cx + rx * 0.5, cy + ry * 0.45, 1], [cx - rx * 0.5, cy - ry * 0.45, 0], [cx - rx * 0.5, cy + ry * 0.45, 0]], r4 = Math.min(rx * 0.32, ry * 0.46);
      if (m2 > 0){ ctx.save(); ctx.globalAlpha = m2; cells4.forEach(function(q4){ var ox = cx + (q4[0] - cx) * (0.6 + 0.4 * m2), oy = cy + (q4[1] - cy) * m2;
          var g4 = ctx.createRadialGradient(ox - r4 * 0.3, oy - r4 * 0.4, 2, ox, oy, r4); g4.addColorStop(0, "#fdf8fb"); g4.addColorStop(0.8, "#eadbe7"); g4.addColorStop(1, "#cdb0c9");
          ctx.fillStyle = g4; ctx.beginPath(); ctx.arc(ox, oy, r4, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 2; ctx.stroke();
          var bw4 = Math.min(7, r4 * 1.2 / ND / 1.4); for (var i4 = 0; i4 < ND; i4++){ var right = ((nori >> i4) & 1) === 1, col4 = (q4[2] ? right : !right) ? CP : CMo, xx4 = ox - (ND - 1) * bw4 * 0.75 + i4 * bw4 * 1.5; D.cap(ctx, xx4, oy - r4 * 0.42, xx4, oy + r4 * 0.42, bw4, col4); } });
        ctx.restore(); }
      if (N > 8 && m2 < 0.5) D.tag(ctx, "+ " + (N - 4) + " autres paires", cx, bot + 16, {s: 12});
      var stage = demo ? "Le nombre de paires augmente…" : ph < 0.6 ? "Chaque paire s'oriente au hasard" : ph < 1.05 ? "Métaphase I : paires alignées à l'équateur" : ph < 1.75 ? "Anaphase I : chaque chromosome part vers un pôle" : ph < 2.45 ? "Fin de méiose I : deux cellules aux combinaisons complémentaires" : "Méiose II : 4 gamètes, 2 de chaque type";
      var sub = ph >= 1.75 && ph < 2.45 && !demo ? "(après la méiose II : 4 gamètes, 2 de chaque type)" : "";
      var lines = [[stage, 12, 800, "#ffffff"]];
      if (D.tw(ctx, stage, 12, 800) > W - 20){ var cut = stage.lastIndexOf(" ", Math.floor(stage.length * 0.55)); lines = [[stage.slice(0, cut), 12, 800, "#ffffff"], [stage.slice(cut + 1), 12, 800, "#ffffff"]]; }
      if (sub) lines.push([sub, 11, 700, "#e6d6e6"]);
      var ly0 = cy + ry + 14;
      lines.forEach(function(ln, q){ D.T(ctx, ln[0], W / 2, ly0 + q * 15, {s: ln[1], w: ln[2], c: ln[3], halo: "rgba(7,9,13,.85)", hw: 4}); });
      /* collection de gamètes : une rangée basse */
      var gy0 = ly0 + (mob ? 40 : 26), gh = 70;
      D.card(ctx, 10, gy0, W - 20, gh, {r: 10, fill: "rgba(12,16,24,.82)", stroke: false, sa: 0.3});
      D.T(ctx, N <= 6 ? "Gamètes produits : " + made + " · types vus : " + nSeen + " sur " + tot : "Tu vois " + nSeen + " types de gamètes sur " + grp(tot) + " possibles", 20, gy0 + 13, {s: 11, w: 800, c: "#e8f1f7", a: "left"});
      var K = mob ? 6 : 8, gr = Math.min(15, (W - 40) / K / 2.8), shown = gal.slice(-K), gyy = gy0 + 36;
      for (i = 0; i < shown.length; i++){ var gx = 10 + (W - 20) * (i + 0.5) / K; gameteCell(ctx, gx, gyy, gr, shown[i], ND); D.T(ctx, letters(shown[i]) + (N > 8 ? "…" : ""), gx, gyy + gr + 10, {s: 11, w: 800, c: "#e8f1f7", mono: true}); }
      fly.forEach(function(f){ if (T < f.t) return; var u = D.ease((T - f.t) / 0.7), q4 = cells4[f.c], x0 = q4[0], y0f = q4[1], x1 = 10 + (W - 20) * (K - 0.5) / K; gameteCell(ctx, x0 + (x1 - x0) * u, y0f + (gyy - y0f) * u - Math.sin(u * Math.PI) * 30, gr * (1.6 - 0.6 * u), f.key, ND); });
      /* encart : courbes 2ⁿ, 3ⁿ, 4ⁿ (échelle logarithmique) */
      var sy0 = gy0 + gh + 6, sh = H - sy0 - 8;
      D.card(ctx, 10, sy0, W - 20, sh, {r: 10, fill: "rgba(255,255,255,.95)", stroke: false});
      var L = 38, R = W - (mob ? 40 : 46), Tt = sy0 + 10, Bb = sy0 + sh - 18, X = function(v){ return L + (v - 1) / 22 * (R - L); }, Y = function(e){ return Bb - e / 14 * (Bb - Tt); };
      D.T(ctx, "n = 1", X(1), Bb + 10, {s: 11, w: 700, c: "#8a95a3", a: "left"}); D.T(ctx, "n = 23", X(23), Bb + 10, {s: 11, w: 700, c: "#8a95a3", a: "right"});
      D.T(ctx, "10" + sup(14), L - 4, Tt + 4, {s: 11, w: 700, c: "#8a95a3", a: "right"}); D.T(ctx, "1", L - 4, Bb, {s: 11, w: 700, c: "#8a95a3", a: "right"});
      [[Math.log10(6.8e7), "France"], [Math.log10(8.1e9), "Terre"]].forEach(function(rf){ ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "#9aa6b5"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Y(rf[0])); ctx.lineTo(R, Y(rf[0])); ctx.stroke(); ctx.restore(); D.T(ctx, rf[1], L + 4, Y(rf[0]) + (rf[1] === "France" ? 8 : -7), {s: 11, w: 800, c: "#5f6b7a", a: "left"}); });
      [[2, "2ⁿ", "#3f6fa6"], [3, "3ⁿ", "#c58a1c"], [4, "4ⁿ", "#8e3b52"]].forEach(function(q){
        ctx.strokeStyle = q[2]; ctx.lineWidth = 2; ctx.beginPath(); for (var v = 1; v <= 23; v += 0.25){ var e = Math.min(14, v * Math.log10(q[0])); if (v === 1) ctx.moveTo(X(v), Y(e)); else ctx.lineTo(X(v), Y(e)); } ctx.stroke();
        var e2 = N * Math.log10(q[0]); if (e2 <= 14){ S.draw.glow(c, X(N), Y(e2), 11, q[2], 0.4); D.ball(ctx, X(N), Y(e2), 4.5, q[2]); }
        var ve = Math.min(23, 14 / Math.log10(q[0])); D.T(ctx, q[1], X(ve) + 6, Y(Math.min(14, ve * Math.log10(q[0]))), {s: 11, w: 800, c: q[2], a: "left"}); });
      var eT = Math.log10(8.1e9), v3 = eT / Math.log10(3); if (N >= v3){ S.draw.glow(c, X(v3), Y(eT), 14, "#c58a1c", 0.55); D.ball(ctx, X(v3), Y(eT), 6, "#c58a1c"); D.tag(ctx, "3" + sup(N) + " dépasse la Terre", X(v3) - 10, Y(eT) + 16, {s: 11, a: "right"}); }
      var p = Math.pow(0.25, N), M = m.value, pa = -Math.expm1(M * Math.log1p(-p)), need = Math.log(0.05) / Math.log1p(-p), pct = pa * 100, c4 = Math.pow(4, N);
      ro.set(0, S.sci(Math.pow(2, N), 3)); ro.set(1, S.sci(Math.pow(3, N), 3)); ro.set(2, S.sci(c4, 3));
      ro.set(3, "1/" + (c4 < 1e6 ? grp(c4) : S.sci(c4, 3)) + " ≈ " + sig3(p));
      ro.set(4, (pct >= 0.01 ? S.fmt(pct, pct >= 10 ? 1 : 2) : S.sci(pct, 2)) + " %");
      ro.set(5, need >= 1e6 ? "≈ " + S.sci(need, 2) : grp(Math.ceil(need - 1e-9)));
      note.set(N <= 6 ? "Avec " + N + " paire" + (N > 1 ? "s" : "") + ", il n'existe que " + tot + " gamètes différents : produis-en beaucoup (+ 100) et tu les verras tous apparaître. Un descendant entièrement récessif a la probabilité (1/4)<sup>" + N + "</sup> = 1/" + grp(c4) + "." : "Avec " + N + " paires, 2<sup>" + N + "</sup> = " + (tot < 1e6 ? grp(tot) : S.sci(tot, 3)) + " gamètes différents" + (N >= 12 ? " : presque chaque gamète produit est nouveau" : "") + ". Il faudrait environ " + (need >= 1e6 ? S.sci(need, 2) : grp(Math.ceil(need))) + " descendants pour avoir 95 % de chances d'obtenir un seul individu entièrement récessif.", "");
    }
    resetAll(); prime();
    k.draw(render);
    var Lp = k.loop(function(dt){ T += dt;
      if (demo){ demo.t += dt; var nv = Math.min(23, 1 + Math.floor(demo.t / 0.32)); if (nv !== n.value){ n.set(nv); resetAll(); prime(); } ph = 0.8; if (demo.t > 9.5){ demo = null; n.set(4); resetAll(); prime(); ph = 0; } render(); return; }
      ph += dt;
      if (ph >= 3.0 && !sent){ sent = true; var kR = nori & ((1 << n.value) - 1), kL = (~nori) & ((1 << n.value) - 1); [kR, kR, kL, kL].forEach(function(kk, q){ fly.push({t: T + q * 0.12, c: q, key: kk}); }); }
      fly = fly.filter(function(f){ if (T - f.t > 0.7 && T >= f.t){ addG(f.key); return false; } return true; });
      if (ph > 3.8){ ph = 0; ori = nori; nori = randO(); sent = false; }
      render(); });
    Lp.play();
  }
});
})();
