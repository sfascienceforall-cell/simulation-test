/* Chapitre 8 · Origine de la vie, classification et diversité */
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
  id: "b6-c08-miller", ch: "c08", tag: "Classique",
  titre: "L'expérience de Miller : quelles conditions fabriquent des molécules du vivant ?",
  resume: "Étincelles dans un mélange de gaz simulant l'atmosphère primitive : l'indice de production dépend fortement de la nature des gaz.",
  but: "Choisis les gaz (source de carbone, source d'azote, dihydrogène), l'énergie des étincelles et la durée. Les gaz circulent dans l'appareil, les éclairs frappent le ballon et le piège se colore à mesure que des molécules organiques s'accumulent. L'indice est un repère relatif (modèle qualitatif), pas un pourcentage réel.",
  aRetenir: "En 1953, Miller a soumis à des étincelles un mélange d'eau, de méthane, d'ammoniac et de dihydrogène : après quelques jours, il a obtenu des acides aminés. Cela montre que des molécules organiques peuvent se former à partir de molécules simples sans intervention du vivant. Les gaz réducteurs (CH₄, NH₃, H₂) donnent bien plus de molécules que le CO₂ et le N₂.",
  piege: "Miller n'a pas créé la vie : il a obtenu des briques (acides aminés), pas une cellule. On pense aujourd'hui que l'atmosphère primitive était moins réductrice que celle de Miller, mais des synthèses analogues sont possibles localement (volcans, fontaines hydrothermales) et des acides aminés existent aussi dans des météorites. Indice de la simulation : valeurs pédagogiques.",
  build: function(k, S){
    var c = k.canvas(470), P = S.draw.palette, T = 0;
    var cs = k.seg("Source de carbone", [["CH4", "Méthane CH₄"], ["CO2", "Dioxyde de carbone CO₂"]], "CH4");
    var ns = k.seg("Source d'azote", [["NH3", "Ammoniac NH₃"], ["N2", "Diazote N₂"]], "NH3");
    var h2 = k.toggle("Dihydrogène H₂ présent", true);
    var en = k.slider("Énergie des étincelles", 0, 10, 1, 5, "");
    var dj = k.slider("Durée", 0, 14, 1, 7, "jours");
    var lp = k.loop(function(dt, t){ T = t; k.redraw(); }); lp.play();
    var ro = k.readouts(["Indice de production (0 à 100)", "Molécules détectées"]);
    var note = k.note("", "");
    function Y(d){ var Cf = cs.value === "CH4" ? 1 : 0.04, Nf = ns.value === "NH3" ? 1 : 0.15, Hf = h2.value ? 1 : 0.4, E = en.value / (en.value + 2) * 1.2; return 100 * Cf * Nf * Hf * Math.min(1, E) * (1 - Math.exp(-d / 4)); }
    function bolt(ctx, x1, y1, x2, y2, seed, col){
      var n = 7, px = x1, py = y1, i; ctx.beginPath(); ctx.moveTo(x1, y1);
      for (i = 1; i < n; i++){ var f = i / n, r = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453; r = r - Math.floor(r) - 0.5; ctx.lineTo(x1 + (x2 - x1) * f + r * 22, y1 + (y2 - y1) * f + (Math.sin(seed + i * 3.1)) * 9); }
      ctx.lineTo(x2, y2); ctx.strokeStyle = col; ctx.stroke();
    }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, y = Y(dj.value), narrow = W < 440;
      var sx = W * 0.5, sy = 78, sr = Math.min(52, W * 0.12), fx = Math.max(54, W * 0.15), fy = 176, fr = 34, rx = W - 36;
      var path = [[fx, fy - fr + 2], [fx, 78], [sx - sr, 78], [sx + sr, 78], [rx, 78], [rx, 150], [rx, 178], [fx + fr - 6, 190]];
      var seg = [], tot = 0, i;
      for (i = 1; i < path.length; i++){ var dd = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); seg.push(dd); tot += dd; }
      function at(s){ s = ((s % tot) + tot) % tot; for (var j = 0; j < seg.length; j++){ if (s <= seg[j]){ var f = s / seg[j]; return [path[j][0] + (path[j + 1][0] - path[j][0]) * f, path[j][1] + (path[j + 1][1] - path[j][1]) * f, j]; } s -= seg[j]; } return path[path.length - 1].concat([0]); }
      /* tuyaux */
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
      [["#c9d3df", 11], ["#f6f9fc", 7]].forEach(function(st){ ctx.strokeStyle = st[0]; ctx.lineWidth = st[1]; ctx.beginPath(); ctx.moveTo(path[0][0], path[0][1]); for (var j = 1; j < path.length; j++) ctx.lineTo(path[j][0], path[j][1]); ctx.stroke(); });
      /* réfrigérant (manchon d'eau froide) */
      ctx.fillStyle = "rgba(120,180,230,.35)"; ctx.strokeStyle = "#7fa9cf"; ctx.lineWidth = 1.5; S.draw.rrect(c, rx - 13, 98, 26, 46, 6); ctx.fill(); ctx.stroke();
      /* piège : tube en U coloré */
      var cr = 215 - y * 1.0, cg = 225 - y * 1.5, cb = 245 - y * 2.2, tc = "rgba(" + Math.round(cr) + "," + Math.round(cg) + "," + Math.round(cb) + ",.95)";
      var lv = 12 + 16 * Math.min(1, y / 70); ctx.fillStyle = tc; S.draw.rrect(c, rx - 15, 186, 30, 30, 9); ctx.fill(); ctx.strokeStyle = "#7b8694"; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
      /* ballon des gaz + électrodes */
      var gl = ctx.createRadialGradient(sx - sr * .3, sy - sr * .3, 4, sx, sy, sr);
      gl.addColorStop(0, "#ffffff"); gl.addColorStop(1, y > 40 ? "#fbe9cf" : "#e8f1fa");
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, 6.2832); ctx.fillStyle = gl; ctx.fill(); ctx.strokeStyle = "#7b8694"; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.fillStyle = "#13233a"; ctx.fillRect(sx - sr * .55 - 3, sy - sr - 12, 6, sr * .55 + 12); ctx.fillRect(sx + sr * .55 - 3, sy - sr - 12, 6, sr * .55 + 12);
      var ex1 = sx - sr * .55, ex2 = sx + sr * .55, ey = sy - sr * .45;
      var on = en.value > 0 && Math.sin(T * 17) + Math.sin(T * 7.3) > 0.2;
      if (on){ S.draw.glow(c, sx, ey + 4, sr * (0.8 + en.value * 0.05), "#f4c542", 0.18 + en.value * 0.045); ctx.lineWidth = 1.5 + en.value * 0.25; bolt(ctx, ex1, ey, ex2, ey + 2, Math.floor(T * 17), "#d98a07"); ctx.lineWidth = 1; bolt(ctx, ex1, ey, ex2, ey + 2, Math.floor(T * 17) + 3, "#fff6c9"); }
      /* ballon d'eau + bulles */
      ctx.beginPath(); ctx.arc(fx, fy, fr, 0, 6.2832); ctx.fillStyle = "#f6f9fc"; ctx.fill(); ctx.save(); ctx.beginPath(); ctx.arc(fx, fy, fr - 1, 0, 6.2832); ctx.clip();
      ctx.fillStyle = "rgba(70,140,210,.55)"; ctx.fillRect(fx - fr, fy + 2, 2 * fr, fr); 
      for (i = 0; i < 6; i++){ var ph = (T * 0.9 + i * 0.37) % 1; ctx.beginPath(); ctx.arc(fx - 16 + i * 6.5, fy + 30 - ph * 32, 1.6 + (i % 3) * .8, 0, 6.2832); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fill(); }
      ctx.restore(); ctx.beginPath(); ctx.arc(fx, fy, fr, 0, 6.2832); ctx.strokeStyle = "#7b8694"; ctx.lineWidth = 2.4; ctx.stroke();
      /* flamme */
      var fl = 6 + Math.sin(T * 14) * 2; ctx.fillStyle = "#e07a1f"; ctx.beginPath(); ctx.moveTo(fx - 8, fy + fr + 16); ctx.quadraticCurveTo(fx, fy + fr + 16 - fl - 8, fx + 8, fy + fr + 16); ctx.fill();
      ctx.fillStyle = "#f4c542"; ctx.beginPath(); ctx.moveTo(fx - 4, fy + fr + 16); ctx.quadraticCurveTo(fx, fy + fr + 16 - fl, fx + 4, fy + fr + 16); ctx.fill();
      /* particules de gaz qui circulent ; elles se teintent quand le produit s'accumule */
      var np = 26, spd = 38 + en.value * 2;
      for (i = 0; i < np; i++){
        var s = i * tot / np + T * spd, p = at(s), prod = p[2] >= 5 ? Math.min(1, y / 60) : 0, col = i % 3 === 0 ? P.amber : i % 3 === 1 ? P.blue : P.grey;
        if (cs.value === "CO2" && i % 3 === 0) col = P.teal;
        if (prod > 0 && i % 2) col = P.violet;
        S.draw.dot(c, p[0], p[1], 3.2, col);
      }
      /* flèches de sens et étiquettes */
      S.draw.arrow(c, fx, 120, fx, 98, P.grey, 1.6);
      S.draw.label(c, "Eau chauffée (océan)", fx + 6, fy + fr + 44, {color: P.acc, size: 11});
      S.draw.label(c, cs.value === "CH4" ? "CH₄ · " + (ns.value === "NH3" ? "NH₃" : "N₂") + (h2.value ? " · H₂" : "") : "CO₂ · " + (ns.value === "NH3" ? "NH₃" : "N₂") + (h2.value ? " · H₂" : ""), sx, sy + sr + 16, {color: P.amber, size: 11});
      S.draw.label(c, "Étincelles", sx, sy - sr - 18, {color: P.orange, size: 11});
      S.draw.label(c, "Réfrigérant", rx - 20, 121, {color: P.teal, size: 11, align: "right"});
      S.draw.label(c, "Piège", rx, 236, {color: P.violet, size: 11});
      /* graphique */
      var ax = S.draw.axes(c, {x0: 0, x1: 14, y0: 0, y1: 100, stepX: 2, stepY: 25, t: 284, b: 32, xl: "jours", yl: "indice", l: 40});
      S.draw.area(c, ax, Y, 0, dj.value, P.violet, 0.14);
      S.draw.fn(c, ax, Y, P.acc, 2.8); S.draw.dot(c, ax.X(dj.value), ax.Y(y), 6.5, P.red);
      var th = [[3, "HCN, aldéhydes"], [10, "glycine"], [25, "alanine, autres acides aminés"], [45, "acide aspartique, acide glutamique"]], found = th.filter(function(t){ return y >= t[0]; }).map(function(t){ return t[1]; });
      ro.set(0, S.fmt(y, 0)); ro.set(1, found.length ? found.join(" ; ") : "aucune molécule organique notable");
      note.set(cs.value === "CO2" || ns.value === "N2" ? "Avec un gaz peu réducteur (CO₂ ou N₂), l'indice reste faible : les réactions qui forment les acides aminés sont bien moins efficaces." : y > 0 ? "Mélange réducteur : les étincelles (éclairs) transforment CH₄, NH₃ et H₂ en HCN et aldéhydes, qui réagissent dans l'eau (synthèse de Strecker) pour donner des acides aminés." : "Sans étincelles ou sans durée, rien ne se forme : règle l'énergie et la durée.", y > 25 ? "ok" : "warn");
    });
  }
});

/* ---------- Quel domaine ? ---------- */
var FEAT = [["noyau", "Noyau délimité par une membrane", {B: "non", A: "non", E: "oui"}], ["paroi", "Peptidoglycane dans la paroi", {B: "oui", A: "non", E: "non"}], ["ribo", "Ribosomes", {B: "70S", A: "70S", E: "80S"}], ["lip", "Liaison des lipides de membrane", {B: "ester", A: "éther", E: "ester"}], ["hist", "Histones associées à l'ADN", {B: "non", A: "oui", E: "oui"}], ["adn", "Chromosome", {B: "circulaire", A: "circulaire", E: "linéaires"}], ["mito", "Mitochondries", {B: "non", A: "non", E: "oui"}]];
var DOMN = {B: "Bactéries", A: "Archées", E: "Eucaryotes"};
var MYST = [["B", "Une cellule de 2 µm vivant dans l'intestin, capable de doubler toutes les 20 minutes."], ["A", "Une cellule vivant dans la vase sans oxygène, produisant du méthane."], ["E", "Une cellule de 8 µm qui fait lever la pâte à pain."], ["A", "Une cellule vivant dans un lac saturé de sel."], ["B", "Une cellule en chaînes, qui réalise la photosynthèse."], ["E", "Une cellule de 100 µm qui se déplace en émettant des pseudopodes."]];
SFA.sim({
  id: "b6-c08-domaine", ch: "c08", tag: "Défi",
  titre: "Cellule mystère : bactérie, archée ou eucaryote ?",
  resume: "Révèle les critères un par un, élimine des domaines et identifie la cellule avec le moins d'indices possible.",
  but: "Une cellule mystère est sous le microscope. Touche un « ? » sur la cellule (ou le bouton) pour révéler un critère : son résultat s'affiche et les domaines incompatibles sont barrés à droite. Dès que tu penses savoir, donne ta réponse (bouton ou carte du domaine). Essaie d'utiliser le moins d'indices possible.",
  aRetenir: "Les trois domaines du vivant : Bactéries, Archées (procaryotes sans noyau) et Eucaryotes (cellules à noyau). Les archées ressemblent aux bactéries par l'organisation (pas de noyau, chromosome circulaire) mais aux eucaryotes par certains processus moléculaires (histones, machinerie de lecture de l'ADN). Les critères les plus décisifs : le noyau, la paroi, les ribosomes et les lipides.",
  piege: "Un critère isolé est rarement suffisant : « pas de noyau » ne départage pas bactéries et archées. « Procaryote » n'est pas un groupe de parenté : archées et eucaryotes sont plus proches entre eux que chacun ne l'est des bactéries. Tableau simplifié : il existe des exceptions (par exemple, certaines parois ou membranes atypiques).",
  build: function(k, S){
    var D = window.B6S, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 1.62 : 0.98});
    var demo = {t: 0, step: 0}, seed = 1, shown = [], done = false, msg = "", ok = true, spots = [], cards = [], best = null, T = 0;
    var SHORT = {noyau: "Noyau", paroi: "Peptidoglycane", ribo: "Ribosomes", lip: "Lipides", hist: "Histones", adn: "Chromosome", mito: "Mitochondries"};
    var SHAPE = ["rod", "stub", "oval", "square", "chain", "amoeba"], LEN = [2, 2, 8, 4, 4, 100]; /* taille réelle (µm) de la longueur dessinée 2a */
    function order(){ var o = FEAT.map(function(f, i){ return i; }), r = B.rng(seed * 31 + 7); for (var i = o.length - 1; i > 0; i--){ var j = Math.floor(r() * (i + 1)), t = o[i]; o[i] = o[j]; o[j] = t; } return o.filter(function(q){ return shown.indexOf(q) < 0; }); }
    function cur(){ return MYST[(seed - 1) % MYST.length]; }
    function fidx(key){ for (var i = 0; i < FEAT.length; i++) if (FEAT[i][0] === key) return i; return -1; }
    function reveal(fi){ if (done || shown.indexOf(fi) >= 0) return; shown.push(fi); }
    function answer(v){ if (done) return; var m = cur();
      if (v === m[0] && demo){ done = true; msg = "Démonstration : un seul indice suffit ici, le peptidoglycane de la paroi n'existe que chez les bactéries. À toi de jouer avec la cellule suivante !"; return; }
      if (v === m[0]){ done = true; msg = "Bravo : c'est " + (v === "E" ? "un eucaryote" : v === "A" ? "une archée" : "une bactérie") + ", trouvé" + (v === "E" ? "" : "e") + " avec " + shown.length + " indice" + (shown.length > 1 ? "s" : "") + "." + (shown.length <= 2 ? " Excellent : très peu d'indices !" : ""); ok = true; if (best === null || shown.length < best) best = shown.length; }
      else { msg = "Non : ce n'est pas " + (v === "E" ? "un eucaryote" : v === "A" ? "une archée" : "une bactérie") + ". Révèle un critère de plus ou réfléchis."; ok = false; } }
    var guess = k.seg("Ma réponse", [["B", "Bactérie"], ["A", "Archée"], ["E", "Eucaryote"]], "", function(v){ stopDemo(); answer(v); });
    function stopDemo(){ if (!demo) return; demo = null; }
    k.button("Révéler un critère", function(){ stopDemo(); if (shown.length < FEAT.length && !done) reveal(order()[0]); }, true);
    k.button("Nouvelle cellule", function(){ stopDemo(); seed++; shown = []; done = false; msg = ""; ok = true; guess.set(""); });
    var ro = k.readouts(["Indices révélés", "Domaines encore possibles", "Record"]);
    var note = k.note("", "");
    c.pointer(function(t, p){ if (t !== "down") return; stopDemo();
      for (var i = 0; i < spots.length; i++){ if (Math.hypot(p.x - spots[i].x, p.y - spots[i].y) < 22){ reveal(spots[i].i); k.redraw(); return; } }
      cards.forEach(function(cd){ if (p.x > cd.x && p.x < cd.x + cd.w && p.y > cd.y && p.y < cd.y + cd.h){ guess.set(cd.d); answer(cd.d); k.redraw(); } }); });
    function rnd(i){ var r = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453; return r - Math.floor(r); }
    /* contour de la cellule selon sa forme */
    function outline(ctx, sh, x, y, a, b, t){
      ctx.beginPath();
      if (sh === "rod" || sh === "stub"){ var rr = b; D.rr(ctx, x - a, y - b, 2 * a, 2 * b, rr); }
      else if (sh === "square"){ D.rr(ctx, x - a, y - a * 0.92, 2 * a, 1.84 * a, a * 0.16); }
      else if (sh === "oval"){ ctx.ellipse(x, y, a, b, 0, 0, 6.2832); }
      else if (sh === "chain"){ ctx.arc(x, y, a, 0, 6.2832); }
      else { for (var i = 0; i <= 72; i++){ var th = i / 72 * 6.2832, r2 = 1 + 0.16 * Math.sin(3 * th + t * 0.9) + 0.1 * Math.sin(5 * th - t * 1.3) + 0.22 * Math.max(0, Math.cos(th - 0.3 - Math.sin(t * 0.5))) ; ctx.lineTo(x + Math.cos(th) * a * r2, y + Math.sin(th) * b * r2); } ctx.closePath(); }
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, m = cur(), d = m[0], idx = (seed - 1) % MYST.length, sh = SHAPE[idx], keys = ["B", "A", "E"], i, j;
      var isE = d === "E", has = function(key){ return shown.indexOf(fidx(key)) >= 0; };
      c.clear(); spots = []; cards = [];
      ctx.fillStyle = "#0d1118"; ctx.fillRect(0, 0, W, H);
      /* la question en grand, puis l'énoncé */
      var dw = W - 20, words = m[1].split(" "), line = "", lines = [];
      words.forEach(function(w){ var tt = line ? line + " " + w : w; if (D.tw(ctx, tt, 12, 700) > dw - 24){ lines.push(line); line = w; } else line = tt; }); lines.push(line);
      var qh = 36 + lines.length * 16; D.card(ctx, 10, 8, dw, qh, {r: 10, fill: "rgba(255,255,255,.96)", stroke: false});
      D.T(ctx, "Bactérie, archée ou eucaryote ?", 22, 26, {s: mob ? 18 : 20, w: 800, c: "#13233a", a: "left"});
      lines.slice(0, 2).forEach(function(l, q){ D.T(ctx, l, 22, 50 + q * 16, {s: 12, w: 700, c: "#3b4757", a: "left"}); });
      /* champ du microscope */
      var top = qh + 18, R = mob ? (W - 24) / 2 : Math.min((H - top - 14) / 2, (W - 152) / 2), fx = mob ? W / 2 : 12 + R, fy = top + R + 2;
      var rim = ctx.createRadialGradient(fx, fy, R * 0.9, fx, fy, R + 12); rim.addColorStop(0, "#5a6270"); rim.addColorStop(0.5, "#c3c9d1"); rim.addColorStop(1, "#2b3038");
      ctx.fillStyle = rim; ctx.beginPath(); ctx.arc(fx, fy, R + 9, 0, 6.2832); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(fx, fy, R, 0, 6.2832); ctx.clip();
      var fld = ctx.createRadialGradient(fx - R * 0.2, fy - R * 0.25, R * 0.1, fx, fy, R); fld.addColorStop(0, "#f7fbf6"); fld.addColorStop(0.75, "#e3eee8"); fld.addColorStop(1, "#b8c7c0"); ctx.fillStyle = fld; ctx.fillRect(fx - R, fy - R, 2 * R, 2 * R);
      ctx.save(); ctx.filter = "blur(2px)"; for (i = 0; i < 18; i++){ var px = fx + (rnd(i) - 0.5) * 2 * R + Math.sin(T * 0.3 + i) * 10, py = fy + (rnd(i + 40) - 0.5) * 2 * R + Math.cos(T * 0.25 + i) * 10; ctx.fillStyle = "rgba(90,110,100," + (0.06 + rnd(i + 9) * 0.1) + ")"; ctx.beginPath(); ctx.arc(px, py, 2 + rnd(i + 3) * 9, 0, 6.2832); ctx.fill(); } ctx.restore();
      /* la cellule */
      var cx = fx + Math.sin(T * 0.23) * R * 0.05, cy = fy + Math.cos(T * 0.19) * R * 0.045, a = R * (sh === "rod" ? 0.6 : sh === "stub" ? 0.46 : sh === "square" ? 0.48 : sh === "chain" ? 0.36 : 0.52), b = R * (sh === "rod" || sh === "stub" ? 0.3 : sh === "oval" ? 0.42 : sh === "chain" ? 0.36 : 0.44);
      if (sh === "chain") for (j = -2; j <= 2; j += 4) for (var s2 = -1; s2 <= 1; s2 += 2){ var nx2 = cx + j * a * 0.5 + s2 * 0, k2 = Math.abs(j) === 2 ? 1 : 0; var ox = cx + (s2 < 0 ? -1 : 1) * (a * 1.95 + (j > 0 ? a * 1.9 : 0)); var gN = ctx.createRadialGradient(ox - a * 0.3, cy - a * 0.3, 2, ox, cy, a); gN.addColorStop(0, "#d9efc9"); gN.addColorStop(1, "#7fae6a"); ctx.fillStyle = gN; ctx.beginPath(); ctx.arc(ox, cy, a * 0.95, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(60,90,50,.5)"; ctx.lineWidth = 1.5; ctx.stroke(); }
      D.shadow(ctx, cx + 6, cy + b * 0.9, a * 1.1, b * 0.35, 0.18);
      /* flagelles ancrés sur la membrane (dessinés derrière la cellule) */
      if (sh === "rod" || sh === "stub"){ var nfl = sh === "rod" ? 3 : 2, Lf = 2 * a * 1.5;
        for (var j2 = 0; j2 < nfl; j2++){ var off = (j2 - (nfl - 1) / 2) * b * 0.42, ang = Math.PI + (j2 - (nfl - 1) / 2) * 0.28, bx0 = cx - a + b * (1 - Math.cos(Math.asin(Math.min(0.95, Math.abs(off) / b)))), by0 = cy + off, ux = Math.cos(ang), uy = Math.sin(ang), prev = [bx0, by0];
          for (var q = 1; q <= 36; q++){ var tq = q / 36, amp = Math.sin(tq * 11 - T * 7 + j2 * 1.9) * b * 0.32 * Math.min(1, tq * 2.5), xx = bx0 + ux * Lf * tq - uy * amp, yy = by0 + uy * Lf * tq + ux * amp;
            ctx.strokeStyle = "rgba(60,70,80," + (0.75 - 0.35 * tq) + ")"; ctx.lineWidth = 3.2 - 2.4 * tq; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(xx, yy); ctx.stroke(); prev = [xx, yy]; } } }
      var cyto = sh === "chain" ? ["#e3f3d4", "#9cc584"] : isE ? ["#fdf8ec", "#e2d6b8"] : d === "A" && sh === "square" ? ["#fde9e4", "#e8b8ac"] : ["#f2f6fb", "#c8d4e3"];
      var gc = ctx.createRadialGradient(cx - a * 0.35, cy - b * 0.45, a * 0.05, cx, cy, Math.max(a, b) * 1.1); gc.addColorStop(0, cyto[0]); gc.addColorStop(1, cyto[1]);
      outline(ctx, sh, cx, cy, a, b, T); ctx.fillStyle = gc; ctx.fill();
      /* paroi (si révélée) */
      if (has("paroi")){ outline(ctx, sh, cx, cy, a, b, T);
        if (d === "B"){ ctx.lineWidth = Math.max(5, R * 0.035); ctx.strokeStyle = "#d9a23c"; ctx.stroke(); outline(ctx, sh, cx, cy, a, b, T); ctx.lineWidth = 1.2; ctx.strokeStyle = "#7a5a1c"; ctx.stroke(); }
        else if (d === "A" || sh === "oval"){ ctx.lineWidth = 3; ctx.setLineDash([2, 3]); ctx.strokeStyle = sh === "oval" ? "#8fa06a" : "#8a95a3"; ctx.stroke(); ctx.setLineDash([]); outline(ctx, sh, cx, cy, a, b, T); ctx.lineWidth = 1.4; ctx.strokeStyle = "#5f6b7a"; ctx.stroke(); }
        else { ctx.lineWidth = 1.6; ctx.strokeStyle = "#7b8694"; ctx.stroke(); } }
      else { outline(ctx, sh, cx, cy, a, b, T); ctx.lineWidth = 2; ctx.strokeStyle = "rgba(80,95,110,.7)"; ctx.stroke(); }
      if (sh === "oval"){ var bud = ctx.createRadialGradient(cx + a * 0.95, cy - b * 0.75, 2, cx + a * 0.95, cy - b * 0.7, a * 0.3); bud.addColorStop(0, cyto[0]); bud.addColorStop(1, cyto[1]); ctx.fillStyle = bud; ctx.beginPath(); ctx.arc(cx + a * 0.92, cy - b * 0.72, a * 0.26, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(80,95,110,.6)"; ctx.lineWidth = 1.5; ctx.stroke(); }
      /* granules (toujours) */
      for (i = 0; i < 14; i++){ var ga = rnd(i + 70) * 6.2832, gr = Math.sqrt(rnd(i + 90)) * 0.7; ctx.fillStyle = "rgba(120,110,90,.18)"; ctx.beginPath(); ctx.arc(cx + Math.cos(ga) * a * gr + Math.sin(T + i) * 1.5, cy + Math.sin(ga) * b * gr, 2.2, 0, 6.2832); ctx.fill(); }
      /* noyau / nucléoïde */
      var nx = cx - a * 0.12, ny = cy + b * 0.04, nr = isE ? Math.min(a, b) * 0.5 : Math.min(a, b) * 0.55;
      if (has("noyau")){
        if (isE){ var gn = ctx.createRadialGradient(nx - nr * 0.3, ny - nr * 0.35, 2, nx, ny, nr); gn.addColorStop(0, "#e9e2fb"); gn.addColorStop(1, "#b7a6e6"); ctx.fillStyle = gn; ctx.beginPath(); ctx.arc(nx, ny, nr, 0, 6.2832); ctx.fill(); ctx.lineWidth = 2.2; ctx.strokeStyle = "#5a46a8"; ctx.stroke(); ctx.beginPath(); ctx.arc(nx, ny, nr + 3, 0, 6.2832); ctx.lineWidth = 1; ctx.stroke(); D.ball(ctx, nx + nr * 0.3, ny - nr * 0.25, nr * 0.2, "#7a5fc0"); }
        else { ctx.fillStyle = "rgba(98,54,196,.1)"; ctx.beginPath(); ctx.ellipse(nx, ny, nr, nr * 0.7, 0.3, 0, 6.2832); ctx.fill(); }
      }
      if (has("adn")){ ctx.lineWidth = 2; ctx.strokeStyle = "#6236c4";
        if (isE){ ctx.lineWidth = 1.6; ctx.lineCap = "round"; for (j = 0; j < 4; j++){ var ca = j * 1.57 + 0.4, ox2 = nx + Math.cos(ca) * nr * 0.35, oy2 = ny + Math.sin(ca) * nr * 0.35; ctx.beginPath(); for (q = 0; q <= 24; q++){ var tq = q / 24 - 0.5, px3 = ox2 + Math.cos(ca + 1.3) * nr * 0.7 * tq + Math.sin(tq * 14 + j) * nr * 0.06, py3 = oy2 + Math.sin(ca + 1.3) * nr * 0.7 * tq + Math.cos(tq * 12 + j) * nr * 0.06; if (q) ctx.lineTo(px3, py3); else ctx.moveTo(px3, py3); } ctx.stroke(); } }
        else { ctx.beginPath(); for (i = 0; i <= 80; i++){ var th = i / 80 * 6.2832, rr2 = nr * (0.75 + 0.18 * Math.sin(th * 7 + 1)); ctx.lineTo(nx + Math.cos(th) * rr2, ny + Math.sin(th) * rr2 * 0.65); } ctx.closePath(); ctx.stroke(); } }
      if (has("hist") && d !== "B"){ for (j = 0; j < 9; j++){ var hth = j / 9 * 6.2832; D.ball(ctx, nx + Math.cos(hth) * nr * (isE ? 0.6 : 0.78), ny + Math.sin(hth) * nr * (isE ? 0.6 : 0.5), Math.max(2.5, R * 0.018), "#d0492f"); } }
      if (has("ribo")){ var rs = isE ? R * 0.014 : R * 0.009; for (i = 0; i < 40; i++){ var ra = rnd(i) * 6.2832, rd = 0.25 + Math.sqrt(rnd(i + 50)) * 0.62, px2 = cx + Math.cos(ra) * a * rd, py2 = cy + Math.sin(ra) * b * rd; if (Math.hypot(px2 - nx, py2 - ny) < nr + 4) continue; D.ball(ctx, px2, py2, Math.max(1.6, rs), "#c26a0c"); } }
      if (has("mito") && isE){ [[cx + a * 0.5, cy - b * 0.35, 0.4], [cx + a * 0.48, cy + b * 0.4, -0.5], [cx - a * 0.55, cy + b * 0.45, 0.2]].forEach(function(mt){ ctx.save(); ctx.translate(mt[0], mt[1]); ctx.rotate(mt[2]); var mw = a * 0.2, mh = a * 0.1; var gm = ctx.createLinearGradient(0, -mh, 0, mh); gm.addColorStop(0, "#f8d6c6"); gm.addColorStop(1, "#e0907a"); ctx.fillStyle = gm; ctx.beginPath(); ctx.ellipse(0, 0, mw, mh, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#b1452f"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-mw * 0.7, 0); for (var z = 1; z <= 6; z++) ctx.lineTo(-mw * 0.7 + z * mw * 0.23, (z % 2 ? -1 : 1) * mh * 0.55); ctx.stroke(); ctx.restore(); }); }
      if (sh === "square"){ for (i = 0; i < 6; i++){ ctx.fillStyle = "rgba(255,255,255,.55)"; D.rr(ctx, cx - a * 0.6 + rnd(i + 5) * a * 1.1, cy - a * 0.6 + rnd(i + 15) * a * 1.1, a * 0.16, a * 0.07, 3); ctx.fill(); } }
      /* zoom sur la membrane (lipides) */
      if (has("lip")){ var zx = cx + a * 0.95, zy = cy - b * 0.95, zr = R * 0.15; ctx.save(); ctx.beginPath(); ctx.arc(zx, zy, zr, 0, 6.2832); ctx.fillStyle = "#fff"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#0e7f96"; ctx.stroke(); ctx.clip();
        var eth = d === "A", nl = 5; for (j = 0; j < nl; j++){ var lx = zx - zr * 0.8 + j * zr * 0.4; D.ball(ctx, lx, zy - zr * 0.55, zr * 0.13, "#0e7f96"); if (eth){ /* bicouche de lipides diéthers : chaînes ramifiées (isoprénoïdes) dans chaque feuillet */ ctx.strokeStyle = "#0e7f96"; ctx.lineWidth = 1.3; [-1, 1].forEach(function(sg){ [-2, 2].forEach(function(dx){ ctx.beginPath(); for (q = 0; q <= 4; q++){ var yq = zy + sg * (zr * 0.45 - q * zr * 0.1); ctx.lineTo(lx + dx + (q % 2 ? 1.5 : -1.5), yq); } ctx.stroke(); for (q = 1; q <= 3; q += 2){ var yb = zy + sg * (zr * 0.45 - q * zr * 0.1); ctx.beginPath(); ctx.moveTo(lx + dx + 1.5, yb); ctx.lineTo(lx + dx + (dx > 0 ? 4 : -4), yb + sg * 1.5); ctx.stroke(); } }); }); D.ball(ctx, lx, zy + zr * 0.55, zr * 0.13, "#0e7f96"); }
          else { D.cap(ctx, lx - 2, zy - zr * 0.45, lx - 2, zy - zr * 0.05, 1.6, "#0e7f96"); D.cap(ctx, lx + 2, zy - zr * 0.45, lx + 2, zy - zr * 0.05, 1.6, "#0e7f96"); D.cap(ctx, lx - 2, zy + zr * 0.45, lx - 2, zy + zr * 0.05, 1.6, "#0e7f96"); D.cap(ctx, lx + 2, zy + zr * 0.45, lx + 2, zy + zr * 0.05, 1.6, "#0e7f96"); D.ball(ctx, lx, zy + zr * 0.55, zr * 0.13, "#0e7f96"); } }
        ctx.restore(); }
      /* « ? » cliquables */
      var anchors = {noyau: [nx, ny], paroi: [cx + a * 0.1, cy - (sh === "square" ? a * 0.92 : b) + 2], ribo: [cx + a * 0.5, cy + b * 0.05], lip: [cx + a * 0.88, cy - b * 0.75], hist: [nx - nr * 0.15, ny - nr * 0.85], adn: [nx + nr * 0.1, ny + nr * 0.85], mito: [cx - a * 0.6, cy - b * 0.4]};
      var pulse = 0.5 + 0.5 * Math.sin(T * 3.5), nxt = done ? -1 : (demo ? DEMO[demo.step] : order()[0]);
      FEAT.forEach(function(f, q){ if (shown.indexOf(q) >= 0 || done) return; var an = anchors[f[0]], hot = q === nxt; spots.push({x: an[0], y: an[1], i: q});
        S.draw.glow(c, an[0], an[1], (hot ? 18 : 11) + 4 * pulse, "#ffffff", hot ? 0.75 : 0.45);
        ctx.strokeStyle = "rgba(255,255,255," + (hot ? 0.95 : 0.7) + ")"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(an[0], an[1], 7 + 2 * pulse, 0, 6.2832); ctx.stroke();
        ctx.fillStyle = hot ? "#ffffff" : "rgba(255,255,255,.8)"; ctx.beginPath(); ctx.arc(an[0], an[1], 2.4, 0, 6.2832); ctx.fill(); });
      /* étiquettes des critères révélés */
      var ang = {noyau: 3.4, paroi: -1.75, ribo: 0.25, lip: -0.75, hist: -2.45, adn: 2.3, mito: 2.95};
      shown.forEach(function(q){ var f = FEAT[q], an = anchors[f[0]], th = ang[f[0]], lx2 = fx + Math.cos(th) * R * 0.8, ly2 = fy + Math.sin(th) * R * 0.8, val = f[2][d], txt = SHORT[f[0]] + " : " + val, tw = D.tw(ctx, txt, 11, 800) + 14;
        var by2 = D.cl(ly2 - 10, fy - R * 0.85, fy + R * 0.8 - 20), dyc = Math.max(Math.abs(by2 - fy), Math.abs(by2 + 20 - fy)), hc = Math.sqrt(Math.max(0, R * R - dyc * dyc)) - 8, bx2 = D.cl(lx2 - tw / 2, fx - hc, fx + hc - tw);
        ctx.strokeStyle = "rgba(19,35,58,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(an[0], an[1]); ctx.lineTo(bx2 + tw / 2, by2 + 10); ctx.stroke(); D.ball(ctx, an[0], an[1], 2.5, "#13233a");
        D.card(ctx, bx2, by2, tw, 20, {r: 10, fill: "#13233a", stroke: false, sa: 0.25, blur: 6}); D.T(ctx, txt, bx2 + tw / 2, by2 + 10.5, {s: 11, w: 800, c: "#fff"}); });
      /* barre d'échelle */
      /* barre d'échelle calculée d'après la cellule dessinée : 2a px = LEN µm */
      var ppu = 2 * a / LEN[idx], bv = 0.5; [0.5, 1, 2, 5, 10, 20, 50].forEach(function(v){ if (v * ppu <= 125) bv = v; }); var sbw = bv * ppu;
      D.cap(ctx, fx - sbw / 2, fy + R * 0.86, fx + sbw / 2, fy + R * 0.86, 3, "#13233a"); D.T(ctx, S.fmt(bv, bv < 1 ? 1 : 0) + " µm", fx, fy + R * 0.86 - 10, {s: 11, w: 800, c: "#13233a"});
      var vig = ctx.createRadialGradient(fx, fy, R * 0.7, fx, fy, R); vig.addColorStop(0, "rgba(0,0,0,0)"); vig.addColorStop(1, "rgba(0,0,0,.35)"); ctx.fillStyle = vig; ctx.fillRect(fx - R, fy - R, 2 * R, 2 * R);
      ctx.restore();
      /* cartes des trois domaines */
      var alive = {B: 1, A: 1, E: 1}, why = {};
      shown.forEach(function(q){ keys.forEach(function(dd){ if (FEAT[q][2][dd] !== FEAT[q][2][d] && alive[dd]){ alive[dd] = 0; why[dd] = SHORT[FEAT[q][0]]; } }); });
      var cwid = mob ? (W - 28) / 3 : W - (fx + R + 22) - 10, chgt = mob ? 86 : 104, cx0 = mob ? 10 : fx + R + 22, cy0 = mob ? fy + R + 18 : fy - 1.5 * chgt - 12;
      keys.forEach(function(dd, q){ var x = mob ? cx0 + q * (cwid + 4) : cx0, y = mob ? cy0 : cy0 + q * (chgt + 12), win = done && dd === d, on = alive[dd];
        D.card(ctx, x, y, cwid, chgt, {r: 10, fill: win ? "#e3f5ea" : "#ffffff", stroke: false});
        var ix = x + cwid / 2, iy = y + chgt * 0.3, ir = mob ? 12 : 15;
        if (dd === "E"){ var ge = ctx.createRadialGradient(ix - ir * 0.4, iy - ir * 0.4, 1, ix, iy, ir * 1.2); ge.addColorStop(0, "#fffaf0"); ge.addColorStop(1, "#d9c9a2"); ctx.fillStyle = ge; ctx.beginPath(); ctx.ellipse(ix, iy, ir * 1.3, ir, 0, 0, 6.2832); ctx.fill(); D.ball(ctx, ix - ir * 0.25, iy, ir * 0.45, "#9c88d8"); }
        else { var gbac = ctx.createLinearGradient(0, iy - ir * 0.6, 0, iy + ir * 0.6); gbac.addColorStop(0, dd === "B" ? "#f4d9a0" : "#e3e8ee"); gbac.addColorStop(0.5, dd === "B" ? "#fbf3e0" : "#f6f8fa"); gbac.addColorStop(1, dd === "B" ? "#c99a4a" : "#aeb8c4");
          ctx.fillStyle = gbac; D.rr(ctx, ix - ir * 1.45, iy - ir * 0.62, ir * 2.9, ir * 1.24, ir * 0.62); ctx.fill(); ctx.strokeStyle = dd === "B" ? "#b8862e" : "#8a95a3"; ctx.lineWidth = 1.6; ctx.stroke();
          ctx.strokeStyle = "#7a5ac8"; ctx.lineWidth = 1; ctx.beginPath(); for (var z = 0; z <= 24; z++){ var th2 = z / 24 * 6.2832; ctx.lineTo(ix + Math.cos(th2) * ir * (0.5 + 0.12 * Math.sin(th2 * 5)), iy + Math.sin(th2) * ir * 0.3); } ctx.stroke();
          for (z = 0; z < 7; z++){ ctx.fillStyle = "#c26a0c"; ctx.beginPath(); ctx.arc(ix - ir * 1.05 + z * ir * 0.35, iy + (z % 2 ? 0.38 : -0.38) * ir, 1.1, 0, 6.2832); ctx.fill(); } }
        D.T(ctx, DOMN[dd], ix, y + chgt * (mob ? 0.53 : 0.58), {s: 12, w: 800, c: "#13233a"});
        if (win) D.T(ctx, dd === "E" ? "trouvé !" : "trouvée !", ix, y + chgt * 0.8, {s: 11, w: 800, c: "#24775a"});
        else if (on) D.T(ctx, "possible", ix, y + chgt * 0.8, {s: 11, w: 800, c: "#24775a"});
        else { ctx.fillStyle = "rgba(13,17,24,.35)"; D.rr(ctx, x, y, cwid, chgt, 10); ctx.fill(); D.T(ctx, "exclu :", ix, y + chgt * (mob ? 0.71 : 0.74), {s: 11, w: 800, c: "#ffffff", halo: "rgba(40,45,55,.8)", hw: 3}); D.T(ctx, why[dd].toLowerCase(), ix, y + chgt * 0.89, {s: 11, w: 800, c: "#ffffff", halo: "rgba(40,45,55,.8)", hw: 3}); }
        cards.push({x: x, y: y, w: cwid, h: chgt, d: dd}); });
      if (!mob){ D.T(ctx, "Touche une carte", cx0 + cwid / 2, cy0 + 3 * (chgt + 12) + 4, {s: 11, w: 700, c: "rgba(207,227,241,.7)"}); D.T(ctx, "pour répondre", cx0 + cwid / 2, cy0 + 3 * (chgt + 12) + 19, {s: 11, w: 700, c: "rgba(207,227,241,.7)"}); }
      else D.T(ctx, "Touche un point lumineux pour un indice", W / 2, cy0 + chgt + 16, {s: 11, w: 700, c: "rgba(207,227,241,.75)"});
      /* fin de la démonstration */
      if (demo && done){ var bw3 = 210, byc = fy + R * 0.86 - 92; D.card(ctx, fx - bw3 / 2, byc, bw3, 64, {r: 16, fill: "rgba(255,255,255,.95)", stroke: false}); D.T(ctx, "Bactérie !", fx, byc + 26, {s: 28, w: 800, c: "#24775a"}); D.T(ctx, "1 indice suffit : peptidoglycane", fx, byc + 50, {s: 12, w: 800, c: "#3b4757"}); }
      var left = keys.filter(function(dd){ return alive[dd]; });
      ro.set(0, shown.length + " / " + FEAT.length); ro.set(1, left.map(function(dd){ return DOMN[dd]; }).join(", ")); ro.set(2, best === null ? "—" : best + " indice" + (best > 1 ? "s" : ""));
      note.set(msg || (shown.length === 0 ? "Touche un « ? » sur la cellule ou le bouton « Révéler un critère »." : left.length === 1 ? "Un seul domaine reste possible : tu peux répondre." : left.length + " domaines restent possibles : continue."), done ? "ok" : ok ? "" : "warn");
    }
    /* démonstration à l'ouverture : un indice toutes les 1,5 s, puis la réponse ; ensuite l'élève joue avec la cellule suivante */
    var DEMO = [fidx("paroi")];
    k.draw(render);
    var L = k.loop(function(dt){ T += dt;
      if (demo){ demo.t += dt; if (demo.step < DEMO.length && demo.t > 1.5 * (demo.step + 1)){ reveal(DEMO[demo.step]); demo.step++; }
        if (demo.step === DEMO.length && !done && demo.t > 3.3){ guess.set("B"); answer("B"); }
        if (demo.t > 7.5){ demo = null; seed++; shown = []; done = false; msg = ""; ok = true; guess.set(""); } }
      render(); });
    L.play();
  }
});



/* ---------- hominisation ---------- */
var HOM = [
  ["Sahelanthropus", 7.0, 360, 7, 6, 0], ["Ardipithecus ramidus", 4.4, 325, 5.8, 4.4, 0], ["A. afarensis", 3.2, 450, 3.9, 2.9, 0], ["A. africanus", 2.5, 460, 3.3, 2.1, 0],
  ["P. boisei", 2.0, 520, 2.3, 1.2, 1], ["H. habilis", 1.9, 610, 2.4, 1.4, 2], ["H. erectus", 1.2, 950, 1.9, 0.1, 2], ["H. naledi", 0.3, 560, 0.335, 0.236, 2],
  ["H. heidelbergensis", 0.4, 1200, 0.7, 0.3, 2], ["H. neanderthalensis", 0.08, 1500, 0.4, 0.04, 2], ["H. floresiensis", 0.06, 420, 0.1, 0.05, 2], ["H. sapiens", 0.01, 1350, 0.3, 0, 2]
];
SFA.sim({
  id: "b6-c08-hominisation", ch: "c08", tag: "Données",
  titre: "Hominisation : volume crânien et buisson des hominidés",
  resume: "Volume crânien en fonction de l'âge, et espèces qui coexistaient : l'évolution humaine n'est pas une file indienne.",
  but: "Chaque point est une espèce d'hominine (valeurs moyennes arrondies, ordres de grandeur). Filtre les genres, touche un point pour lire ses données, active la droite de tendance pour le genre Homo. Le curseur de temps montre combien d'espèces coexistaient.",
  aRetenir: "En moyenne, le volume crânien augmente quand on se rapproche du présent, surtout dans le genre Homo (environ 450 cm³ chez les australopithèques à plus de 1 300 cm³ chez Homo sapiens et Neandertal). Mais à presque toutes les époques, plusieurs espèces d'hominines coexistaient : l'évolution humaine ressemble à un buisson ramifié, pas à une file indienne.",
  piege: "Une droite de tendance résume une tendance moyenne, pas une loi : Homo floresiensis, très récente, avait un petit cerveau ; Neandertal avait un cerveau en moyenne aussi grand que le nôtre. Et l'espèce humaine ne descend pas d'un chimpanzé actuel : humains et chimpanzés ont un ancêtre commun.",
  build: function(k, S){
    var c = k.canvas(470), P = S.draw.palette, pick = null;
    var fl = k.seg("Espèces affichées", [["a", "Toutes"], ["h", "Genre Homo"], ["o", "Autres"]], "a");
    var tr = k.toggle("Droite de tendance (genre Homo)", false);
    var tm = k.slider("Il y a… (temps)", 0, 7, 0.1, 2, "Ma");
    var ro = k.readouts(["Espèce touchée", "Espèces qui coexistaient à cette date", "Pente de la droite (Homo)"]);
    var note = k.note("", ""), pts = [];
    var col = ["#8a95a3", "#b45309", "#1e3f8f"];
    c.pointer(function(t, p){ if (t !== "down") return; var best = null, bd = 400; pts.forEach(function(q){ var d = Math.pow(q.x - p.x, 2) + Math.pow(q.y - p.y, 2); if (d < bd){ bd = d; best = q.i; } }); pick = best; k.redraw(); });
    k.draw(function(){
      c.clear(); var ctx = c.ctx;
      var ax = S.draw.axes(c, {x0: 7.5, x1: -0.3, y0: 200, y1: 1700, stepX: 1, stepY: 300, t: 14, b: 214, yl: "volume crânien (cm³)", l: 54});
      /* axes X inversés : ax.X est correct car x0 > x1 */
      for (var tk = 0; tk <= 7; tk++){ S.draw.line(c, ax.X(tk), ax.T, ax.X(tk), ax.B, "#edf0f4", 1); S.draw.text(c, String(tk), ax.X(tk), ax.B + 12, {size: 12, color: "#5f6b7a", weight: 600}); }
      pts = []; var hx = [], hy = [];
      HOM.forEach(function(h, i){ var show = fl.value === "a" || (fl.value === "h" && h[5] === 2) || (fl.value === "o" && h[5] !== 2); if (h[5] === 2){ hx.push(h[1]); hy.push(h[2]); } if (!show) return; var X = ax.X(h[1]), Y = ax.Y(h[2]); pts.push({x: X, y: Y, i: i}); S.draw.dot(c, X, Y, pick === i ? 8 : 5.5, col[h[5]]); if (pick === i) S.draw.text(c, h[0], Math.min(c.W - 70, Math.max(70, X)), Y - 16, {size: 12, color: P.ink, bg: "rgba(255,255,255,.85)"}); });
      var sl = 0;
      if (tr.value){ var n = hx.length, mx = hx.reduce(function(a, b){ return a + b; }, 0) / n, my = hy.reduce(function(a, b){ return a + b; }, 0) / n, sxy = 0, sxx = 0; for (var i = 0; i < n; i++){ sxy += (hx[i] - mx) * (hy[i] - my); sxx += Math.pow(hx[i] - mx, 2); } sl = sxy / sxx; var b0 = my - sl * mx; S.draw.line(c, ax.X(2.3), ax.Y(b0 + sl * 2.3), ax.X(0), ax.Y(b0), P.red, 2, [6, 4]); }
      S.draw.line(c, ax.X(tm.value), ax.T, ax.X(tm.value), ax.B, P.green, 1.6, [4, 3]);
      /* chronologie des espèces */
      var by = ax.B + 40, rh = 13; S.draw.text(c, "Barres : périodes d'existence (Ma)", c.W / 2, by - 8, {size: 12, color: P.grey});
      var alive = [];
      HOM.forEach(function(h, i){ var y = by + 4 + i * rh, x1 = ax.X(h[3]), x2 = ax.X(Math.max(h[4], 0)); ctx.fillStyle = col[h[5]]; ctx.globalAlpha = 0.85; ctx.fillRect(x1, y, Math.max(3, x2 - x1), rh - 3); ctx.globalAlpha = 1; if (tm.value <= h[3] && tm.value >= h[4]) alive.push(h[0]); });
      S.draw.line(c, ax.X(tm.value), by, ax.X(tm.value), by + 4 + HOM.length * rh, P.green, 1.6, [4, 3]);
      ro.set(0, pick !== null ? HOM[pick][0] + " : ≈ " + HOM[pick][2] + " cm³, ≈ " + (HOM[pick][1] < 0.05 ? "actuel" : S.fmt(HOM[pick][1], HOM[pick][1] < 1 ? 2 : 1) + " Ma") : "Touche un point");
      ro.set(1, alive.length + (alive.length ? " : " + alive.join(", ") : "")); ro.set(2, tr.value ? S.fmt(-sl, 0) + " cm³ de plus par million d'années" : "—");
      note.set(alive.length > 1 ? "À cette date, " + alive.length + " espèces d'hominines coexistaient : un buisson, pas une file." : alive.length === 1 ? "À cette date, une seule espèce de la liste est connue." : "Aucune espèce de la liste n'est connue à cette date.", "");
    });
  }
});

/* ---------- Horloge de la Terre ---------- */
var EV = [["Formation de la Terre", 4.54], ["Premiers océans (≈)", 4.3], ["Premières traces de vie", 3.5], ["Photosynthèse (O₂)", 2.7], ["Oxygène dans l'atmosphère", 2.4], ["Premiers eucaryotes", 1.8], ["Animaux pluricellulaires", 0.57], ["Explosion cambrienne", 0.54], ["Plantes terrestres", 0.47], ["Vertébrés terrestres", 0.37], ["Premiers dinosaures", 0.23], ["Fin des dinosaures non aviens", 0.066], ["Genre Homo", 0.0028], ["Homo sapiens", 0.0003]];
SFA.sim({
  id: "b6-c08-horloge", ch: "c08", tag: "Échelle",
  titre: "L'histoire de la Terre ramenée à une année",
  resume: "4,54 milliards d'années en 365 jours : à quelle date apparaissent les eucaryotes, les dinosaures, l'espèce humaine ?",
  but: "Fais glisser le curseur pour remonter dans le temps : l'aiguille tourne sur le calendrier de l'année terrestre et les événements déjà survenus s'allument. Compare l'horloge annuelle (échelle linéaire, où presque tout est écrasé en fin d'année) et la frise logarithmique (où chaque événement est lisible). Touche un événement pour le lire.",
  aRetenir: "Sur une échelle linéaire ramenée à une année, la vie existe depuis le printemps, mais les animaux pluricellulaires n'apparaissent que vers la mi-novembre, les dinosaures vers la mi-décembre et Homo sapiens environ une demi-heure avant la fin de l'année. L'histoire de la vie est surtout une histoire de micro-organismes. Les dates sont des ordres de grandeur, parfois discutées.",
  piege: "Les dates anciennes sont incertaines (les premiers océans, les premières traces de vie : certains indices sont encore débattus). Et une échelle de temps réduite à une année ne dit pas que l'évolution est « allée vers » l'espèce humaine : elle n'a pas de but.",
  build: function(k, S){
    var c = k.canvas(window.innerWidth < 760 ? 610 : 480), P = S.draw.palette, pick = -1, hit = [];
    var sc = k.seg("Échelle du temps", [["l", "Horloge annuelle"], ["g", "Frise logarithmique"]], "l");
    var ag = k.slider("Il y a…", 0, 4.54, 0.01, 0, "Ga");
    var ro = k.readouts(["Date dans l'année terrestre", "Événements déjà survenus"]);
    var note = k.note("", "");
    var MON = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    var MS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
    function dateOf(a){ var d = Math.min(365 - 1e-6, (4.54 - a) / 4.54 * 365), day = Math.floor(d), m = 0; while (m < 11 && day >= ML[m]){ day -= ML[m]; m++; } var hh = (d - Math.floor(d)) * 24, h = Math.floor(hh), mn = Math.floor((hh - h) * 60); return (day + 1) + " " + MON[m] + (a < 0.02 ? ", " + h + " h " + (mn < 10 ? "0" : "") + mn : ""); }
    c.pointer(function(t, p){ if (t !== "down") return; var b = -1, bd = 22 * 22; hit.forEach(function(q){ var d = Math.pow(q.x - p.x, 2) + Math.pow(q.y - p.y, 2); if (d < bd){ bd = d; b = q.i; } }); pick = b; k.redraw(); });
    var COL = ["#8a95a3", "#2f7fd1", "#24775a", "#24775a", "#0e7f96", "#6236c4", "#c26a0c", "#c26a0c", "#24775a", "#c26a0c", "#c0321d", "#c0321d", "#1f4b9e", "#1f4b9e"];
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, a0 = ag.value, past = 0; hit = [];
      var n = EV.length;
      if (sc.value === "l"){
        var R = Math.min(W * 0.28, 112), cx = W / 2, cy = R + 44, r0 = R - 20, i, mo = 0, ang0 = -Math.PI / 2;
        function A(a){ return ang0 + (4.54 - a) / 4.54 * 2 * Math.PI; }
        /* anneau des mois */
        var acc = 0; for (i = 0; i < 12; i++){
          var a1 = ang0 + acc / 365 * 2 * Math.PI, a2 = ang0 + (acc + ML[i]) / 365 * 2 * Math.PI; acc += ML[i];
          ctx.beginPath(); ctx.arc(cx, cy, R, a1, a2); ctx.arc(cx, cy, r0, a2, a1, true); ctx.closePath();
          ctx.fillStyle = i % 2 ? "#eef2f7" : "#e3e9f1"; ctx.fill();
          var am = (a1 + a2) / 2; S.draw.text(c, MS[i], cx + Math.cos(am) * (R - 10), cy + Math.sin(am) * (R - 10), {size: 11, color: "#5f6b7a"});
        }
        /* portion écoulée */
        var ae = A(a0); ctx.beginPath(); ctx.arc(cx, cy, R, ang0, ae); ctx.arc(cx, cy, r0, ae, ang0, true); ctx.closePath(); ctx.fillStyle = S.draw.tint(P.green, 0.28); ctx.fill();
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.strokeStyle = "#b8c2cf"; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, r0, 0, 6.2832); ctx.stroke();
        S.draw.text(c, "1ᵉʳ janvier", cx, cy - R - 32, {size: 10.5, color: P.grey});
        /* événements numérotés (un rayon alterné pour les dates voisines) */
        var angs = EV.map(function(e){ return A(e[1]); }), pl = angs.slice(), gap = 0.2;
        for (i = n - 2; i >= 0; i--){ if (pl[i] > pl[i + 1] - gap) pl[i] = pl[i + 1] - gap; }
        EV.forEach(function(e, j){
          var happened = e[1] >= a0 - 1e-9; if (happened) past++;
          var rr = j === 0 ? r0 - 14 : R + 17; if (j === 0) pl[j] = angs[j]; var x = cx + Math.cos(pl[j]) * rr, y = cy + Math.sin(pl[j]) * rr, xr = cx + Math.cos(angs[j]) * r0, yr = cy + Math.sin(angs[j]) * r0;
          S.draw.line(c, xr, yr, cx + Math.cos(pl[j]) * (R + 8), cy + Math.sin(pl[j]) * (R + 8), happened ? COL[j] : "#c3cbd5", 1.2);
          S.draw.dot(c, xr, yr, 3, happened ? COL[j] : "#c3cbd5");
          ctx.beginPath(); ctx.arc(x, y, 9, 0, 6.2832); ctx.fillStyle = happened ? COL[j] : "#d3dae3"; ctx.fill(); if (pick === j){ ctx.lineWidth = 2.5; ctx.strokeStyle = P.ink; ctx.stroke(); }
          S.draw.text(c, String(j + 1), x, y + 0.5, {size: 10, color: "#fff"}); hit.push({x: x, y: y, i: j});
        });
        /* aiguille */
        S.draw.line(c, cx, cy, cx + Math.cos(ae) * (R + 2), cy + Math.sin(ae) * (R + 2), P.red, 2.4);
        S.draw.dot(c, cx, cy, 5, P.red);
        S.draw.text(c, a0 < 0.001 ? "aujourd'hui" : S.fmt(a0, 2) + " Ga", cx, cy + 22, {size: 12, color: P.ink});
        /* liste */
        var ly = cy + R + 28, col2 = W >= 440, rh = 19, half = col2 ? Math.ceil(n / 2) : n;
        EV.forEach(function(e, j){
          var happened = e[1] >= a0 - 1e-9, cc = col2 ? Math.floor(j / half) : 0, rr2 = col2 ? j % half : j, x = 8 + cc * (W / 2), y = ly + rr2 * rh;
          if (pick === j){ ctx.fillStyle = "rgba(15,27,45,.07)"; S.draw.rrect(c, x - 4, y - 9, W / (col2 ? 2 : 1) - 10, rh - 1, 5); ctx.fill(); }
          ctx.beginPath(); ctx.arc(x + 7, y, 7, 0, 6.2832); ctx.fillStyle = happened ? COL[j] : "#d3dae3"; ctx.fill();
          S.draw.text(c, String(j + 1), x + 7, y + 0.5, {size: 9, color: "#fff"});
          S.draw.text(c, e[0].replace(" non aviens", ""), x + 19, y, {align: "left", size: 11, color: happened ? P.ink : "#a0aab6", weight: happened ? 700 : 600});
          if (col2 || pick === j) S.draw.text(c, dateOf(e[1]).replace(/, .*/, ""), x + W / (col2 ? 2 : 1) - 18, y, {align: "right", size: 10.5, color: happened ? P.grey : "#b5bdc8", weight: 600});
        });
        c.canvas && (c.canvas.style.height = "");
      } else {
        var lx = 8, L = W - 14, w = L - lx, rh2 = 24, top = 52, i2, lo = Math.log10(0.0002), hi = Math.log10(4.54);
        function pos(a){ return lx + (hi - Math.log10(Math.max(a, 0.0002))) / (hi - lo) * w; }
        [4, 3, 2, 1, 0.1, 0.01, 0.001].forEach(function(g){ var x = pos(g); S.draw.line(c, x, top - 12, x, top + n * rh2 - 8, "#e6eaf0", 1); S.draw.text(c, g >= 1 ? g + " Ga" : g === 0.1 ? "100 Ma" : g === 0.01 ? "10 Ma" : "1 Ma", x, top - 22, {size: 10, color: P.grey}); });
        EV.forEach(function(e, j){
          var y = top + j * rh2, happened = e[1] >= a0 - 1e-9; if (happened) past++;
          var x = pos(e[1]);
          S.draw.dot(c, x, y, pick === j ? 8 : 6, happened ? COL[j] : "#c3cbd5"); hit.push({x: x, y: y, i: j});
          var left = x > W * 0.55; S.draw.text(c, e[0], left ? x - 12 : x + 12, y, {align: left ? "right" : "left", size: 11, color: happened ? P.ink : "#a0aab6", weight: 700});
        });
        var xc = pos(Math.max(a0, 0.0002)); S.draw.line(c, xc, top - 12, xc, top + n * rh2 - 8, P.green, 2, [5, 3]);
        S.draw.text(c, "← il y a longtemps          échelle logarithmique          récent →", W / 2, top + n * rh2 + 14, {size: 11, color: P.grey});
      }
      if (pick >= 0){ var e0 = EV[pick]; S.draw.label(c, e0[0] + " : " + dateOf(e0[1]), W / 2, c.H - 14, {color: P.acc, size: 12}); }
      ro.set(0, dateOf(a0)); ro.set(1, past + " sur " + n);
      note.set(sc.value === "l" ? "Horloge annuelle : la vie apparaît au printemps, les dinosaures en décembre, Homo sapiens quelques minutes avant minuit le 31 décembre. Touche un numéro pour lire sa date." : "Échelle logarithmique : chaque événement est lisible, mais les intervalles de temps ne sont plus proportionnels : ne compare pas les distances.", "");
    });
  }
});

})();
