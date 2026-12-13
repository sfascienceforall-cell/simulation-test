/* Chapitre 8 · Ondes électromagnétiques, interférences, spectres */
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.LABC = window.LABC || (function(){
  var F = "Mulish, system-ui, sans-serif", X = {};
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.LINE = "#c9d1dc"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + F; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  /* hauteur du canevas selon sa largeur */
  X.adapt = function(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m0 = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m0) return [+m0[1], +m0[2], +m0[3]]; h = String(h); if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.hex = hex;
  /* palette de nuit du mode studio (k.canvas(h, {studio:true})) : X.dk(ctx) dit si elle est active ; X.raw(ctx, fn) dessine
     sans traduction automatique, pour les couleurs de décor choisies ici (cartes bleu nuit, métal sombre, écrans, ombres) */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)", m0:"#2c3849", m1:"#19212e", scr:"#0d1b15", txt:"#a6f0c0"};
  X.nhex = function(col){ var v = SFA.night(col, "f"), m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v); return m ? "#" + ((1 << 24) + (+m[1] << 16) + (+m[2] << 8) + +m[3]).toString(16).slice(1) : v; };
  X.shade = function(h, f){ var c = hex(h); return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  X.rgba = function(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; };
  X.rgb = function(v){ return "rgb(" + v.map(function(x){ return Math.round(255 * X.clamp(x, 0, 1)); }).join(",") + ")"; };
  /* fond clair du labo : dégradé très doux et quadrillage léger */
  X.bg = function(ctx, W, H, grid){
    if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); if (grid !== false) X.raw(ctx, function(){ ctx.strokeStyle = X.N.grid; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); }); return; }
    ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H);
    if (grid !== false){ ctx.strokeStyle = "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); } };
  /* fond blanc uni du schéma */
  X.paper = function(ctx, W, H){ if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); return; } ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H); };
  /* ombre portée douce, elliptique */
  X.shadow = function(ctx, x, y, rx, ry, a){ if (rx <= 0 || ry <= 0) return; if (X.dk(ctx) && !ctx._raw){ X.raw(ctx, function(){ X.shadow(ctx, x, y, rx, ry, Math.min(0.6, (a == null ? 0.25 : a) * 2.2)); }); return; } ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = X.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + (a == null ? 0.25 : a) + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.glow = function(ctx, x, y, r, col, a){ if (r <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = X.rad(ctx, x, y, 0, r, [[0, col], [1, X.rgba(col.charAt(0) === "#" ? col : "#ffffff", 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.ball = function(ctx, x, y, r, col){ if (r <= 0) return; if (X.dk(ctx) && !ctx._raw){ var cn = X.nhex(col); X.raw(ctx, function(){ X.ball(ctx, x, y, r, cn); }); return; } ctx.fillStyle = X.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.05, [[0, X.shade(col, 0.5)], [0.4, col], [1, X.shade(col, -0.45)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* boîtier d'instrument : face légèrement bombée, ombre portée */
  X.box = function(ctx, x, y, w, h, col, r){
    /* studio : métal sombre (boîtier gris) ou teinte de nuit assombrie (boîtier coloré), liseré fin */
    if (X.dk(ctx)){ var c0 = hex(col), gr = Math.max(c0[0], c0[1], c0[2]) - Math.min(c0[0], c0[1], c0[2]) < 40, cn = gr ? null : X.nhex(col);
      X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = gr ? X.lin(ctx, x, y, x, y + h, [[0, X.N.m0], [1, X.N.m1]]) : X.lin(ctx, x, y, x, y + h, [[0, X.shade(cn, -0.25)], [1, X.shade(cn, -0.5)]]); ctx.fill(); ctx.restore();
        X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = X.lin(ctx, x, y, x, y + h, [[0, X.shade(col, 0.18)], [1, X.shade(col, -0.12)]]); ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = "rgba(15,27,45,.18)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* écran d'afficheur */
  X.lcd = function(ctx, x, y, w, h, txt, s, col){
    if (X.dk(ctx)){ var tc = col ? SFA.night(col, "f") : X.N.txt; X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.N.scr; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:tc, a:"right"}); }); return; }
    X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.lin(ctx, 0, y, 0, y + h, [[0, "#1d2a24"], [1, "#26352d"]]); ctx.fill(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:col || "#9ff0b8", a:"right"}); };
  /* texte avec indices : « U_s », « R_{ch} » */
  function parts(t){ var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)/g, m, last = 0; t = String(t); while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push([m[1] != null ? m[1] : m[2], 1]); last = re.lastIndex; } if (last < t.length) out.push([t.slice(last), 0]); return out; }
  X.tw = function(ctx, t, s, w){ ctx.save(); var v = 0; parts(t).forEach(function(p){ ctx.font = X.font(p[1] ? s * 0.72 : s, w); v += ctx.measureText(p[0]).width; }); ctx.restore(); return v; };
  /* texte : o = {s, w, c, a (align), b (baseline), halo} */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle";
    P.forEach(function(p){ var ss = p[1] ? s * 0.72 : s, yy = y + (p[1] ? s * 0.28 : 0); ctx.font = X.font(ss, w);
      if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(p[0], x0, yy); }
      ctx.fillStyle = o.c || X.INK; ctx.fillText(p[0], x0, yy); x0 += ctx.measureText(p[0]).width; });
    ctx.restore(); return tw; };
  /* carte blanche ombrée */
  X.card = function(ctx, x, y, w, h, o){ o = o || {};
    /* studio : carte bleu nuit un peu plus claire que le fond, liseré fin, sans ombre */
    if (X.dk(ctx) && (!o.fill || /^#f{3}(f{3})?$|^rgba?\(255, ?255, ?255/i.test(o.fill))){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = X.N.card; ctx.fill(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sh == null ? 0.12 : o.sh) + ")"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = o.fill || "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* étiquette en pastille ; renvoie sa largeur. o = {s, w, c, bg, a, dot} */
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, tw = X.tw(ctx, t, s, o.w || 800), pad = 7, dw = o.dot ? 13 : 0, w = tw + pad * 2 + dw, h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    if (X.dk(ctx) && !o.bg) X.raw(ctx, function(){ ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = X.N.tag; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); });
    else { ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.94)"; ctx.fill(); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
    if (o.dot){ ctx.fillStyle = o.dot; ctx.beginPath(); ctx.arc(x0 + pad + 4, y, 4, 0, 6.2832); ctx.fill(); }
    X.T(ctx, t, x0 + pad + dw, y + 0.5, {s:s, w:o.w || 800, c:o.c || X.INK, a:"left"}); return w; };
  X.tagW = function(ctx, t, o){ o = o || {}; return X.tw(ctx, t, o.s || 12, o.w || 800) + 14 + (o.dot ? 13 : 0); };
  /* flèche : trait + pointe pleine */
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, hs, dash){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; hs = Math.min(hs || 9, L * 0.6); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * hs * 0.8, y1 - Math.sin(a) * hs * 0.8); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(a - 0.4) * hs, y1 - Math.sin(a - 0.4) * hs); ctx.lineTo(x1 - Math.cos(a + 0.4) * hs, y1 - Math.sin(a + 0.4) * hs); ctx.closePath(); ctx.fill(); ctx.restore(); };
  X.line = function(ctx, pts, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  /* point sur une polyligne, à la fraction f de sa longueur */
  X.along = function(pts, f){ var L = 0, seg = [], i; for (i = 1; i < pts.length; i++){ var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; } var d = ((f % 1) + 1) % 1 * L; for (i = 0; i < seg.length; i++){ if (d <= seg[i]){ var u = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } d -= seg[i]; } return pts[pts.length - 1]; };
  /* poignée à attraper (cercle blanc cerclé) */
  X.grip = function(ctx, x, y, col, r){ r = r || 7; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); };
  /* titre de la carte du haut : grande valeur + phrase sobre en minuscules */
  X.head = function(ctx, x, y, w, h, big, small, o){ o = o || {}; X.card(ctx, x, y, w, h); var bs = o.bs || 24; X.T(ctx, big, x + 16, y + (small ? h * 0.38 : h / 2), {s:bs, w:800, a:"left", c:o.c || X.INK}); if (small) X.T(ctx, small, x + 16, y + h * 0.74, {s:o.ss || 13, w:600, a:"left", c:o.sc || X.MUT}); };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, onStart){ var d = {on:true, t:0}; d.stop = function(){ d.on = false; }; d.btn = k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; if (onStart) onStart(); }); return d; };
  return X;
})();
SFA.sim({
  id: "p6-c08-spectre-em", ch: "c08", tag: "Classique",
  titre: "Le spectre électromagnétique : c = λ·f",
  resume: "De l'onde radio aux rayons γ : même nature, même vitesse c, longueurs d'onde très différentes et énergies de photon très différentes (E = h·ν).",
  but: "L'onde du haut change de longueur d'onde quand tu glisses le curseur sur l'échelle logarithmique (de 10⁻¹³ m à 10⁴ m), ou sur le zoom du visible. Lis la fréquence ν = c/λ, l'énergie du photon E = h·ν, le domaine et des exemples d'usage. Les repères rapides te placent sur des cas concrets.",
  aRetenir: "Toutes les ondes électromagnétiques se propagent dans le vide à la même vitesse c = 3,00·10⁸ m/s et vérifient c = λ·ν. De la radio aux rayons γ, la fréquence augmente quand la longueur d'onde diminue. La lumière visible n'occupe qu'un étroit domaine (≈ 400 à 800 nm). L'énergie d'un photon E = h·ν = h·c/λ (h = 6,63·10⁻³⁴ J·s) augmente avec la fréquence : les X et γ sont ionisants, pas les ondes radio.",
  piege: "Radio, micro-ondes, lumière, rayons X sont de même nature : seule la fréquence change. Et un four à micro-ondes n'émet pas de rayonnement ionisant : l'énergie du photon est trop faible. Les limites entre domaines sont conventionnelles (elles varient légèrement selon les sources). Une échelle logarithmique : chaque graduation multiplie λ par 10.",
  build: function(k, S){
    var D = LABC, c = k.canvas(500, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? 10 + 62 + 10 + 150 + 10 + 214 + 24 + 84 + 10 : 10 + 60 + 10 + 160 + 10 + 186 + 24 + 84 + 10; });
    var CL = 3.00e8, HP = 6.63e-34, EV = 1.60e-19;
    var LV0 = Math.log10(4e-7), LV1 = Math.log10(8e-7);
    var BANDS = [[-13, -11, "rayons γ", "γ", "#6d28d9"], [-11, -8, "rayons X", "X", "#7c3aed"], [-8, LV0, "ultraviolet", "UV", "#9b7be8"], [LV0, LV1, "lumière visible", "", "#16a34a"], [LV1, -3, "infrarouge", "IR", "#c8372d"], [-3, 0, "micro-ondes", "micro-ondes", "#e08a1e"], [0, 4, "ondes radio", "ondes radio", "#0e7490"]];
    var EX = [[-12.2, "radioactivité"], [-10, "radiographie"], [-6.5, "bronzage"], [-6.26, "visible (vision)"], [-5, "caméra IR"], [-0.92, "four, Wi-Fi"], [0.5, "radio FM"], [3.2, "grandes ondes"]];
    var SIZE = [[-13, "λ ≈ 100 fois la taille d'un noyau d'atome"], [-10, "λ ≈ taille d'un atome"], [-9, "λ ≈ taille d'une molécule"], [-7, "λ ≈ taille d'un virus"], [-6, "λ ≈ taille d'une bactérie"], [-5, "λ ≈ taille d'une cellule"], [-4, "λ ≈ épaisseur d'un cheveu"], [-3, "λ ≈ taille d'une puce"], [-2, "λ ≈ taille d'une pièce de monnaie"], [-1, "λ ≈ taille d'une main"], [0, "λ ≈ taille d'une personne"], [1, "λ ≈ taille d'une maison"], [2, "λ ≈ taille d'un terrain de football"], [3, "λ ≈ taille d'un village"], [4, "λ ≈ taille d'une ville"]];
    function stop(){ demo.stop(); }
    var x = k.slider("Exposant : λ = 10ˣ mètres", -13, 4, 0.01, -6.26, "", stop);
    k.select("Repère rapide", [["", "— choisir —"], ["-12", "Rayons γ d'un noyau (≈ 10⁻¹² m)"], ["-10", "Rayons X médicaux (≈ 0,1 nm)"], ["-6.52", "Ultraviolet (≈ 300 nm)"], ["-6.26", "Lumière verte (550 nm)"], ["-5", "Infrarouge du corps humain (≈ 10 µm)"], ["-0.92", "Four à micro-ondes et Wi-Fi (12 cm)"], ["0.5", "Radio FM (≈ 3 m)"], ["3.2", "Radio grandes ondes (≈ 1,6 km)"]], "", function(v){ if (v !== ""){ demo.stop(); x.set(parseFloat(v)); } });
    var demo = D.demo(k, function(){ st.di = 0; st.dt = 0; st.from = null; x.set(-6.26); });
    var NU = '<i style="font-family:\'STIX Two Text\',\'Times New Roman\',serif;font-size:1.12em">ν</i>';
    var ro = k.readouts(["Longueur d'onde λ", "Fréquence " + NU + " = c/λ", "Énergie du photon E = h·" + NU, "Domaine"]);
    var nt = k.note("", "");
    var st = {T:0, ph:0, di:0, dt:0, from:null, drag:null}, G = null;
    var SEQ = [-6.26, 0.5, -0.92, -5, -6.26, -6.5, -10, -12.2];
    function sup(n){ return String(n).replace("-", "⁻").replace(/\d/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]; }); }
    function sci(v, d){ var e = Math.floor(Math.log10(Math.abs(v)) + 1e-9), m = v / Math.pow(10, e); if (+m.toFixed(d) >= 10){ m /= 10; e++; } return S.fmt(m, d) + "·10" + sup(e); }
    function lam(l){ return l < 1e-9 ? S.fmt(l * 1e12, l < 1e-11 ? 2 : 0) + " pm" : l < 1e-6 ? S.fmt(l * 1e9, l < 1e-8 ? 2 : 0) + " nm" : l < 1e-3 ? S.fmt(l * 1e6, 1) + " µm" : l < 1 ? S.fmt(l * 1e3, 1) + " mm" : l < 1e3 ? S.fmt(l, 1) + " m" : S.fmt(l / 1e3, 1) + " km"; }
    function frq(f){ return f >= 1e18 ? sci(f, 2) + " Hz" : f >= 1e12 ? sci(f, 2) + " Hz" : f >= 1e9 ? S.fmt(f / 1e9, 2) + " GHz" : f >= 1e6 ? S.fmt(f / 1e6, 1) + " MHz" : S.fmt(f / 1e3, 1) + " kHz"; }
    function eV(E){ return E >= 1e3 ? sci(E, 2) + " eV" : E >= 0.01 ? S.fmt(E, 2) + " eV" : sci(E, 2) + " eV"; }
    /* texte où la lettre ν est dessinée en italique à empattements (sinon elle ressemble à un v) */
    function TN(ctx, t, x, y, s, w, col){ var parts = String(t).split("ν"), xx = x; parts.forEach(function(pt, i){ if (pt) xx += D.T(ctx, pt, xx, y, {s:s, w:w, c:col, a:"left"}); if (i < parts.length - 1){ ctx.save(); ctx.font = "italic " + (w > 650 ? 700 : 400) + " " + Math.round(s * 1.15) + "px 'STIX Two Text', 'Times New Roman', serif"; ctx.fillStyle = col; ctx.textBaseline = "middle"; ctx.fillText("ν", xx, y); xx += ctx.measureText("ν").width + 1; ctx.restore(); } }); return xx - x; }
    function band(v){ for (var i = 0; i < BANDS.length; i++) if (v >= BANDS[i][0] - 1e-9 && v < BANDS[i][1] + (i === BANDS.length - 1 ? 1e-9 : 0)) return BANDS[i]; return BANDS[BANDS.length - 1]; }
    function colOf(v){ var b = band(v); return b[2] === "lumière visible" ? P6.rgb(Math.pow(10, v) * 1e9) : b[4]; }
    c.pointer(function(tp, p){
      if (!G) return;
      var onB = p.y >= G.by && p.y <= G.by + G.bh, onZ = p.y >= G.zy && p.y <= G.zy + G.zh;
      if (tp === "move"){ c.cv.style.cursor = onB || onZ ? "ew-resize" : "default"; return; }
      if (tp === "down"){ st.drag = onB ? "b" : onZ ? "z" : null; if (st.drag) demo.stop(); }
      if ((tp === "down" || tp === "drag") && st.drag){
        if (st.drag === "b") x.set(Math.round(D.clamp(G.iX(p.x), -13, 4) * 100) / 100);
        else { var nm = 800 - D.clamp((p.x - G.z0) / (G.z1 - G.z0), 0, 1) * 400; x.set(Math.round(Math.log10(nm * 1e-9) * 1000) / 1000); }
        render(); }
      if (tp === "up") st.drag = null;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, v = x.value, l = Math.pow(10, v), f = CL / l, EJ = HP * f, E = EJ / EV, b = band(v), col = colOf(v), i;
      c.clear(); D.bg(ctx, W, H, 24);
      var ch = mob ? 62 : 60, wy = 10 + ch + 10, wh = mob ? 150 : 160, by = wy + wh + 10, bh = mob ? 214 : 186, zy = by + bh + 24, zh = H - zy - 10;
      /* ---- l'onde ---- */
      D.card(ctx, 10, wy, W - 20, wh);
      var wx0 = 24, wx1 = W - 24, wc = wy + wh * 0.46, amp = wh * 0.26, N = 1 + 0.9 * (4 - v), kx = N * 6.2832 / (wx1 - wx0);
      D.raw(ctx, function(){
        var cc = D.dk(ctx) ? D.shade(col, 0.25) : col;
        ctx.save(); ctx.beginPath(); ctx.rect(wx0, wy + 8, wx1 - wx0, wh - 16); ctx.clip();
        ctx.strokeStyle = D.rgba(cc, 0.1); ctx.lineWidth = 5; ctx.beginPath(); for (var q = wx0; q <= wx1; q += 1){ var yy = wc - amp * Math.sin(kx * (q - wx0) - st.ph); if (q === wx0) ctx.moveTo(q, yy); else ctx.lineTo(q, yy); } ctx.stroke();
        ctx.strokeStyle = cc; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
      });
      D.line(ctx, [[wx0, wc], [wx1, wc]], "rgba(95,107,122,.35)", 1, [4, 4]);
      /* une longueur d'onde repérée entre deux crêtes */
      var lamPx = (wx1 - wx0) / N, ph0 = ((st.ph / 6.2832) % 1 + 1) % 1, xc0 = wx0 + (0.25 + ph0) * lamPx; while (xc0 - lamPx > wx0) xc0 -= lamPx;
      var xm = (wx0 + wx1) / 2, xcA = xc0; while (xcA + lamPx < xm - lamPx * 0.5) xcA += lamPx;
      var ylab = wc + amp + 16;
      if (xcA + lamPx <= wx1){ ctx.strokeStyle = D.INK; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(xcA, wc - amp); ctx.lineTo(xcA, ylab); ctx.moveTo(xcA + lamPx, wc - amp); ctx.lineTo(xcA + lamPx, ylab); ctx.stroke();
        D.arrow(ctx, xcA + lamPx / 2, ylab, xcA + 1, ylab, D.INK, 1.4, Math.min(7, lamPx / 3)); D.arrow(ctx, xcA + lamPx / 2, ylab, xcA + lamPx - 1, ylab, D.INK, 1.4, Math.min(7, lamPx / 3));
        D.T(ctx, "λ", xcA + lamPx / 2, ylab + 13, {s:13, w:800, c:D.INK}); }
      var cmp = SIZE.reduce(function(a, q){ return Math.abs(q[0] - v) < Math.abs(a[0] - v) ? q : a; }, SIZE[0]);
      D.T(ctx, cmp[1], 22, wy + 16, {s:11, w:700, c:D.MUT, a:"left"});
      if (!mob) D.T(ctx, S.fmt(N, 1) + " périodes affichées · vitesse c = 3,00·10⁸ m/s", W - 22, wy + 16, {s:11, w:700, c:D.MUT, a:"right"}); else D.T(ctx, "vitesse c", W - 22, wy + 16, {s:11, w:700, c:D.MUT, a:"right"});
      /* ---- échelle logarithmique des domaines (bande du visible élargie à 14 px au moins) ---- */
      D.card(ctx, 10, by, W - 20, bh);
      var x0 = 24, x1 = W - 24, bandY = by + (mob ? 64 : 54), bandH = 34, fs = mob ? 11 : 12;
      function Xb(e){ return x1 - (e + 13) / 17 * (x1 - x0); }
      var va0 = Xb(LV1), vb0 = Xb(LV0), vcx = (va0 + vb0) / 2, VW = Math.max(14, vb0 - va0), xa = vcx - VW / 2, xb = vcx + VW / 2;
      function X(e){ return e >= LV1 ? xa - (e - LV1) / (4 - LV1) * (xa - x0) : e <= LV0 ? xb + (LV0 - e) / (LV0 + 13) * (x1 - xb) : xb - (e - LV0) / (LV1 - LV0) * (xb - xa); }
      function iX(px){ return px <= xa ? LV1 + (xa - px) / (xa - x0) * (4 - LV1) : px >= xb ? LV0 - (px - xb) / (x1 - xb) * (LV0 + 13) : LV0 + (xb - px) / (xb - xa) * (LV1 - LV0); }
      G = {by:by, bh:bh, zy:zy, zh:zh, iX:iX};
      /* axe des fréquences en haut */
      TN(ctx, "ν (Hz)", x0, by + 14, 11, 700, D.MUT);
      [6, 9, 12, 18, 21].forEach(function(ef){ var xf = X(Math.log10(CL) - ef); if (xf < x0 + 8 || xf > x1 - 4) return; D.T(ctx, "10" + sup(ef), D.clamp(xf, x0 + 10, x1 - 10), by + 32, {s:fs, w:700, c:D.MUT}); ctx.fillStyle = "rgba(95,107,122,.6)"; ctx.fillRect(xf - 0.5, bandY - 7, 1, 6); });
      /* deux traits qui ouvrent la bande du visible vers le zoom */
      var z0 = 24, z1 = W - 24, zs = zy + 12, zsh = zh - 52; G.z0 = z0; G.z1 = z1;
      /* (les traits « visible → zoom » partent sous la carte, plus bas) */
      D.raw(ctx, function(){
        BANDS.forEach(function(q){ var xl = X(q[1]), xr = X(q[0]);
          if (q[2] === "lumière visible"){ var g = ctx.createLinearGradient(xl, 0, xr, 0); for (var s2 = 0; s2 <= 10; s2++) g.addColorStop(s2 / 10, P6.rgb(800 - 400 * s2 / 10)); ctx.fillStyle = g; }
          else ctx.fillStyle = D.dk(ctx) ? D.shade(q[4], -0.15) : q[4];
          ctx.fillRect(xl, bandY, xr - xl + 0.5, bandH);
          var nm = mob && q[3] === "micro-ondes" ? "µ-ondes" : mob && q[3] === "ondes radio" ? "radio" : q[3];
          if (nm && xr - xl > D.tw(ctx, nm, fs, 800) + 4) D.T(ctx, nm, (xl + xr) / 2, bandY + bandH / 2 + 0.5, {s:fs, w:800, c:"#ffffff"}); });
      });
      ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, bandY + 0.5, x1 - x0 - 1, bandH - 1);
      /* accolade « visible » */
      ctx.strokeStyle = D.GREEN; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(xa, bandY - 2); ctx.lineTo(xa, bandY - 6); ctx.lineTo(vcx - 3, bandY - 6); ctx.lineTo(vcx, bandY - 10); ctx.lineTo(vcx + 3, bandY - 6); ctx.lineTo(xb, bandY - 6); ctx.lineTo(xb, bandY - 2); ctx.stroke();
      D.T(ctx, "visible", vcx, bandY - 19, {s:fs, w:800, c:D.GREEN, halo:"#ffffff"});
      /* axe des longueurs d'onde en bas */
      ctx.strokeStyle = D.INK; ctx.lineWidth = 1; ctx.beginPath(); for (i = -13; i <= 4; i++){ ctx.moveTo(Math.round(X(i)) + 0.5, bandY + bandH); ctx.lineTo(Math.round(X(i)) + 0.5, bandY + bandH + (i % 3 === 0 ? 7 : 4)); } ctx.stroke();
      for (i = -9; i <= 3; i += 3) D.T(ctx, "10" + sup(i), X(i), bandY + bandH + 18, {s:fs, w:700, c:D.MUT, halo:"#ffffff"});
      D.T(ctx, "λ (m)", x1, bandY + bandH + 18, {s:fs, w:700, c:D.MUT, a:"right", halo:"#ffffff"});
      D.T(ctx, mob ? "← λ grande" : "← grandes longueurs d'onde", x0, by + bh - 12, {s:11, w:700, c:D.MUT, a:"left", halo:"#ffffff"});
      D.T(ctx, mob ? "énergie grande →" : "photons plus énergétiques →", x1, by + bh - 12, {s:11, w:700, c:D.MUT, a:"right", halo:"#ffffff"});
      /* exemples d'usage, sur deux rangées (moins nombreux sur téléphone) */
      EX.forEach(function(q, j){ if (mob && (j === 1 || j === 4 || j === 7)) return; var xx = D.clamp(X(q[0]), x0 + 36, x1 - 36), row = mob ? j % 2 : [0, 1, 2, 1, 0, 1, 0, 1][j], yy = bandY + bandH + (mob ? 38 : 38) + row * 17, on = Math.abs(q[0] - v) < 0.4;
        ctx.fillStyle = "rgba(95,107,122,.45)"; ctx.fillRect(Math.round(X(q[0])) - 0.5, bandY + bandH + 9, 1, yy - bandY - bandH - 16);
        D.T(ctx, q[1], xx, yy, {s:fs, w:on ? 800 : 600, c:on ? D.INK : D.MUT, halo:"#ffffff"}); });
      /* curseur */
      var px = X(v);
      D.line(ctx, [[px, bandY - 3], [px, bandY + bandH + 3]], D.INK, 2.4);
      D.grip(ctx, px, bandY + bandH / 2, D.INK, 6.5);
      /* ---- zoom sur le visible : même sens que l'échelle (grandes λ à gauche), 400 à 800 nm, lumière qui s'éteint vers les bords ---- */
      /* deux traits qui ouvrent le visible vers le zoom, dans l'espace libre entre les deux cartes */
      D.card(ctx, 10, zy, W - 20, zh);
      ctx.fillStyle = "rgba(15,122,92,.10)"; ctx.beginPath(); ctx.moveTo(xa, by + bh); ctx.lineTo(xb, by + bh); ctx.lineTo(z1, zs); ctx.lineTo(z0, zs); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(15,122,92,.45)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(xa, by + bh); ctx.lineTo(z0, zs); ctx.moveTo(xb, by + bh); ctx.lineTo(z1, zs); ctx.stroke();
      ctx.fillStyle = D.GREEN; ctx.beginPath(); ctx.moveTo(vcx, by + bh - 1); ctx.lineTo(vcx - 5, by + bh - 7); ctx.lineTo(vcx + 5, by + bh - 7); ctx.closePath(); ctx.fill();
      function ZX(w){ return z0 + (800 - w) / 400 * (z1 - z0); }
      D.T(ctx, "zoom sur le visible (nm)", z0, zy + zh - 11, {s:fs, w:800, c:D.GREEN, a:"left"});
      D.raw(ctx, function(){ var g = ctx.createLinearGradient(z0, 0, z1, 0); for (var w2 = 800; w2 >= 400; w2 -= 5){ var cc = P6.rgb(Math.min(w2, 780)).match(/\d+/g).map(Number), fd = D.clamp((w2 - 400) / 35, 0, 1) * D.clamp((800 - w2) / 100, 0, 1); fd = fd * fd * (3 - 2 * fd); g.addColorStop((800 - w2) / 400, "rgb(" + cc.map(function(z){ return Math.round(z * fd); }).join(",") + ")"); } ctx.fillStyle = g; D.rr(ctx, z0, zs, z1 - z0, zsh, 3); ctx.fill(); });
      for (var wv = 400; wv <= 800; wv += 50){ if (mob && wv % 100) continue; D.T(ctx, String(wv), D.clamp(ZX(wv), z0 + 10, z1 - 10), zs + zsh + 11, {s:fs, w:700, c:D.MUT}); }
      var nmv = l * 1e9, vis = v >= LV0 - 1e-9 && v <= LV1 + 1e-9;
      if (vis){ var zx = ZX(nmv); D.line(ctx, [[zx, zs - 3], [zx, zs + zsh + 3]], D.INK, 2.4); D.grip(ctx, zx, zs + zsh / 2, D.INK, 5.5); }
      else D.T(ctx, mob ? "hors du visible" : v < LV0 ? "λ plus petite : hors du visible" : "λ plus grande : hors du visible", z1, zy + zh - 11, {s:11, w:700, c:D.MUT, a:"right"});
      /* ---- carte du haut ---- */
      D.head(ctx, 10, 10, W - 20, ch, "λ = " + lam(l), " ", {bs:mob ? 22 : 24}); TN(ctx, "ν = " + frq(f) + " · E = h·ν = " + eV(E), 26, 10 + ch * 0.74, mob ? 11.5 : 13, 600, D.MUT);
      D.raw(ctx, function(){ var cc = b[2] === "lumière visible" ? (D.dk(ctx) ? D.shade(col, 0.2) : D.shade(col, -0.25)) : D.dk(ctx) ? D.shade(col, 0.35) : col; D.T(ctx, b[2], W - 26, 10 + ch * 0.38, {s:mob ? 12 : 14, w:800, a:"right", c:cc}); });
      ro.set(0, lam(l)); ro.set(1, frq(f)); ro.set(2, sci(EJ, 2) + " J = " + eV(E)); ro.set(3, b[2]);
      var info = {"rayons γ": "Rayons γ : émis par des noyaux radioactifs ; très ionisants ; radiothérapie, stérilisation.", "rayons X": "Rayons X : radiographie, scanner ; ionisants.", "ultraviolet": "Ultraviolets : bronzage, coups de soleil ; les UV-C stérilisent. Les plus énergétiques sont ionisants.", "lumière visible": "Lumière visible : le seul domaine que l'œil perçoit. Violet ≈ 400 nm, rouge ≈ 700 nm.", "infrarouge": "Infrarouge : chaleur rayonnée par les corps, télécommandes, caméras thermiques.", "micro-ondes": "Micro-ondes : four (2,45 GHz), Wi-Fi, téléphones mobiles, radar.", "ondes radio": "Ondes radio : radio FM (≈ 100 MHz), télévision, communications."};
      nt.set(info[b[2]] + " Ici : " + NU + " = c/λ = 3,00·10⁸ / " + sci(l, 2) + " = " + frq(f) + " ; E = h·" + NU + " = 6,63·10⁻³⁴ × " + sci(f, 2) + " = " + sci(EJ, 2) + " J, soit " + eV(E) + " (1 eV = 1,60·10⁻¹⁹ J).", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.ph += dt * 3.2;
      if (demo.on){ st.dt += dt;
        if (st.dt > 4.4){ st.dt = 0; st.from = x.value; st.di = (st.di + 1) % SEQ.length; }
        if (st.from != null){ var u = D.ease(st.dt / 1.6); x.set(D.lerp(st.from, SEQ[st.di], u)); if (u >= 1) st.from = null; } }
      render();
    });
    lp.play();
  }
});


SFA.sim({
  id: "p6-c08-young-reseau", ch: "c08", tag: "Interférences",
  titre: "Fentes d'Young et réseau de diffraction",
  resume: "i = λ·D/a pour deux fentes ; sin θ = m·λ/d pour un réseau : la lumière interfère.",
  but: "Choisis les fentes d'Young (nombre de fentes réglable) ou le réseau. Change la longueur d'onde (la couleur du laser) et les distances : la figure d'interférence change en direct.",
  aRetenir: "Deux fentes éclairées par la même lumière donnent des franges alternativement brillantes et sombres, d'interfrange i = λ·D/a (petits angles) : plus λ est grande, plus les franges sont larges. Avec N fentes, les maxima restent à la même place mais s'affinent. Un réseau (grand N, pas d = 1/n) disperse la lumière : maxima à sin θ = m·λ/d. La lumière blanche donne des spectres colorés (violet le moins dévié, rouge le plus).",
  piege: "Rouge, vert, bleu n'ont pas le même interfrange : λ intervient. L'interfrange diminue quand on rapproche l'écran (D) mais augmente si on rapproche les fentes l'une de l'autre (a plus petit). Modèle : fentes infiniment fines, lumière monochromatique cohérente, écran lointain.",
  build: function(k, S){
    var c = k.canvas(440), P = S.draw.palette;
    var mode = k.seg("Dispositif", [["y", "Fentes d'Young"], ["g", "Réseau"]], "y");
    var lam = k.slider("Longueur d'onde λ", 400, 700, 10, 600, "nm");
    var white = k.toggle("Lumière blanche (mode réseau)", false);
    var a = k.slider("Écart a entre fentes (Young)", 0.1, 1, 0.05, 0.5, "mm");
    var D = k.slider("Distance fentes–écran D (Young)", 1, 4, 0.5, 2, "m");
    var N = k.slider("Nombre de fentes N (Young)", 2, 10, 1, 2, "");
    var n = k.slider("Traits par mm (réseau)", 50, 600, 10, 300, "/mm");
    var ro = k.readouts(["Interfrange i = λD/a", "Pas du réseau d", "Angle de l'ordre 1", "Ordre maximal"]);
    var nt = k.note("", "ok");
    function scene(oy){
      var ctx = c.ctx, W = c.W, cy = oy / 2 - 2, xp = W * 0.4, xs = W - 22, g = mode.value === "g", colA = P6.rgb(lam.value);
      ctx.fillStyle = "#eef3fa"; S.draw.rrect(c, 8, 6, W - 16, oy - 12, 10); ctx.fill();
      PH6.metal(c, 14, cy - 11, 34, 22, 4, "#5b6678"); S.draw.dot(c, 50, cy, 3, colA); S.draw.text(c, "laser", 31, cy + 24, {size: 10.5, color: "#5f6b7a"});
      ctx.fillStyle = colA; ctx.globalAlpha = 0.55; ctx.fillRect(50, cy - 2, xp - 50, 4); ctx.globalAlpha = 1;
      var nS = g ? 9 : N.value, pitch = g ? 3 + 220 / n.value * 0.4 / 0.4 * 0.04 : 4 + a.value * 30;
      pitch = g ? Math.max(3.2, 70 / (n.value / 50)) / 4.2 : pitch; var tot = (nS - 1) * pitch;
      ctx.fillStyle = "#394456"; ctx.fillRect(xp - 3, 12, 6, oy - 24);
      var ys = []; for (var q = 0; q < nS; q++){ var yy = cy - tot / 2 + q * pitch; ys.push(yy); ctx.fillStyle = "#eef3fa"; ctx.fillRect(xp - 3, yy - 1.2, 6, 2.4); }
      ctx.fillStyle = "#4b5565"; ctx.fillRect(xs, 12, 6, oy - 24);
      for (var r2 = -2; r2 <= 2; r2++){ var ye = cy + r2 * (oy - 44) / 5; ctx.beginPath(); ctx.moveTo(xp, cy); var spread = g ? 1 : 1; ctx.strokeStyle = r2 === 0 ? colA : colA; ctx.globalAlpha = r2 === 0 ? 0.75 : 0.4; ctx.lineWidth = r2 === 0 ? 2.2 : 1.4; ctx.lineTo(xs, ye); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = colA; ctx.fillRect(xs - 1, ye - 3, 4, 6); }
      S.draw.line(c, xp, oy - 14, xs, oy - 14, "#5f6b7a", 1.2); S.draw.line(c, xp, oy - 19, xp, oy - 9, "#5f6b7a", 1.2); S.draw.line(c, xs, oy - 19, xs, oy - 9, "#5f6b7a", 1.2);
      S.draw.text(c, g ? "réseau : " + n.value + " traits/mm" : "D = " + S.fmt(D.value, 1) + " m", (xp + xs) / 2, oy - 24, {size: 11, color: "#2c3a4e", bg: "#eef3fa"});
      S.draw.text(c, g ? "réseau" : (N.value + " fentes"), xp, 8, {size: 10.5, color: "#5f6b7a", base: "top"});
      if (!g){ S.draw.line(c, xp - 14, ys[0], xp - 14, ys[ys.length - 1] === ys[0] ? ys[0] + 1 : ys[ys.length - 1], P.amber, 2); S.draw.text(c, "a", xp - 24, cy, {size: 12, color: P.amber, math: true}); }
      S.draw.text(c, "écran", xs, 8, {size: 10.5, color: "#5f6b7a", base: "top", align: "right"});
    }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, l = lam.value * 1e-9, oy = 112, colL = P6.rgb(lam.value);
      scene(oy);
      if (mode.value === "y"){
        var i = l * D.value / (a.value * 1e-3), half = 5 * i, ax;
        /* bande image */
        var sh = 90, x0 = 46, x1 = W - 16, col = P6.rgb(lam.value), rgb = col.match(/\d+/g).map(Number);
        function I(x){ var ph = Math.PI * (a.value * 1e-3) * x / (l * D.value), s = Math.sin(ph); if (Math.abs(s) < 1e-9) return 1; var r = Math.sin(N.value * ph) / (N.value * s); return r * r; }
        for (var px = x0; px <= x1; px++){ var xx = (px - (x0 + x1) / 2) / ((x1 - x0) / 2) * half, v = Math.pow(I(xx), 0.8); ctx.fillStyle = "rgb(" + Math.round(rgb[0] * v) + "," + Math.round(rgb[1] * v) + "," + Math.round(rgb[2] * v) + ")"; ctx.fillRect(px, oy + 14, 1.5, sh); }
        ctx.strokeStyle = P.ink; ctx.lineWidth = 1; ctx.strokeRect(x0, oy + 14, x1 - x0, sh);
        ax = S.draw.axes(c, {x0: -half * 1000, x1: half * 1000, y0: 0, y1: 1.1, xl: "x (mm)", yl: "I", l: x0, r: 16, t: oy + sh + 22, b: 34, stepY: 0.5});
        S.draw.fn(c, ax, function(xm){ return I(xm / 1000); }, P.red, 2.4);
        S.draw.line(c, ax.X(0), oy + 14 + sh, ax.X(0), ax.B, "#c7cdd6", 1, [3, 3]);
        S.draw.line(c, ax.X(0), ax.Y(1.07), ax.X(i * 1000), ax.Y(1.07), P.amber, 3); S.draw.label(c, "i = " + S.fmt(i * 1000, 2) + " mm", (ax.X(0) + ax.X(i * 1000)) / 2 + 30, ax.Y(1.07) - 12, {color: P.amber, size: 11.5});S.draw.text(c, "", 0, 0, {size: 13, color: P.amber, math: true});
        ro.set(0, S.fmt(i * 1000, 2) + " mm"); ro.set(1, "—"); ro.set(2, "—"); ro.set(3, "—");
        nt.set("Interfrange mesurée sur l'écran : i = " + S.fmt(i * 1000, 2) + " mm. Avec N = " + N.value + " fentes, il y a " + (N.value - 2) + " petit(s) maximum(s) secondaire(s) entre deux maxima principaux.", "ok");
      } else {
        var d = 1e-3 / n.value, mmax = Math.floor(d / (white.value ? 400e-9 : l));
        var ax2 = S.draw.axes(c, {x0: -90, x1: 90, y0: 0, y1: 1, xl: "angle θ (°)", yl: "", l: 20, r: 20, t: oy + 22, b: 40, stepX: 30, stepY: 1, grid: false});
        ctx.fillStyle = "#0f1b2d"; ctx.fillRect(ax2.L, oy + 22, ax2.R - ax2.L, ax2.B - oy - 22 - 1);
        
        for (var m = -mmax; m <= mmax; m++){
          if (white.value){
            if (m === 0){ ctx.fillStyle = "#fff"; ctx.fillRect(ax2.X(0) - 3, oy + 22, 6, ax2.B - oy - 22); continue; }
            for (var w = 400; w <= 700; w += 5){ var s = m * w * 1e-9 / d; if (Math.abs(s) < 1){ var th = Math.asin(s) * 180 / Math.PI; ctx.fillStyle = P6.rgb(w); ctx.fillRect(ax2.X(th) - 1.6, oy + 22, 3.2, ax2.B - oy - 22); } }
          } else {
            var s2 = m * l / d; if (Math.abs(s2) <= 1){ var th2 = Math.asin(s2) * 180 / Math.PI; var rgb2 = P6.rgb(lam.value); ctx.fillStyle = rgb2; ctx.fillRect(ax2.X(th2) - 2.5, oy + 22, 5, ax2.B - oy - 22); S.draw.text(c, "m = " + m, ax2.X(th2), oy + 12, {size: 12, color: P.ink}); }
          }
        }
        var th1 = (l / d <= 1) ? Math.asin(l / d) * 180 / Math.PI : NaN;
        ro.set(0, "—"); ro.set(1, S.fmt(d * 1e6, 2) + " µm"); ro.set(2, isNaN(th1) ? "pas d'ordre 1" : S.fmt(th1, 1) + " °"); ro.set(3, white.value ? "m = " + Math.floor(d / 700e-9) + " (rouge) à " + mmax + " (violet)" : "m = " + mmax);
        nt.set(white.value ? "Lumière blanche : l'ordre 0 reste blanc, les autres sont étalés en spectres (violet près du centre, rouge à l'extérieur)." : "sin θ = m·λ/d : un réseau plus fin (plus de traits par mm) écarte davantage les ordres.", "ok");
      }
    });
  }
});

SFA.sim({
  id: "p6-c08-spectres", ch: "c08", tag: "Spectres · Défi",
  titre: "Spectres de raies : émission, absorption et étoile mystère",
  resume: "Un spectroscope à prisme : chaque gaz a sa signature, les mêmes raies en émission (brillantes) et en absorption (sombres).",
  but: "La lumière de la source traverse une fente puis un prisme, qui l'étale sur l'écran. Choisis des gaz et le type de spectre : lampe à décharge (émission), lampe blanche à travers le gaz froid (absorption) ou lampe seule (continu). Puis relève le défi : l'étoile mystère contient 2 ou 3 de ces gaz ; compare son spectre d'absorption au tien et trouve sa composition.",
  aRetenir: "Un gaz chaud sous faible pression émet des raies brillantes à des longueurs d'onde bien précises (spectre d'émission) ; le même gaz froid, traversé par une lumière blanche, absorbe exactement ces longueurs d'onde (raies noires sur fond coloré). Les raies d'un élément sont sa « carte d'identité » : c'est ainsi qu'on connaît la composition du Soleil ou d'une étoile lointaine. Un solide chaud (filament) donne un spectre continu.",
  piege: "Un spectre d'absorption n'est pas le « négatif » d'un autre élément : les raies noires d'un gaz sont exactement aux λ de ses raies brillantes. Deux gaz présents ensemble ajoutent leurs raies. Le prisme dévie davantage le violet que le rouge (dispersion exagérée sur le schéma pour bien voir l'étalement). L'étoile mystère ne contient que des éléments présents dans les étoiles (H, He, Na). Longueurs d'onde (nm) tirées des tables usuelles ; les intensités sont schématiques.",
  build: function(k, S){
    var D = LABC, c = k.canvas(500, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? 10 + 62 + 10 + 176 + 10 + 124 + 10 + 100 + 10 : 10 + 60 + 10 + 190 + 10 + 132 + 10 + 98 + 10; });
    var GAS = {
      H: {n: "Hydrogène", s: "H", tube: "#ff7ab8", l: [[410.2, .5], [434.0, .6], [486.1, .8], [656.3, 1]]},
      He: {n: "Hélium", s: "He", tube: "#ffb48c", l: [[447.1, .6], [471.3, .4], [492.2, .4], [501.6, .8], [587.6, 1], [667.8, .5]]},
      Na: {n: "Sodium", s: "Na", tube: "#ffb21e", l: [[568.8, .4], [589.0, 1], [589.6, 1], [615.4, .4]]},
      Hg: {n: "Mercure", s: "Hg", tube: "#a8b6ff", l: [[404.7, .6], [435.8, .9], [546.1, 1], [577.0, .7], [579.1, .7]]},
      Ne: {n: "Néon", s: "Ne", tube: "#ff5a2c", l: [[585.2, .8], [588.2, .6], [603.0, .5], [607.4, .6], [614.3, .8], [626.6, .6], [640.2, .9], [650.7, .7]]}
    };
    var KEYS = ["H", "He", "Na", "Hg", "Ne"], STAR = ["H", "He", "Na"], on = {};
    function stop(){ demo.stop(); }
    function fitR(a, as, b, bs2, lab){ var x = c.ctx; return Math.max(D.tw(x, a, as, 800), D.tw(x, b, bs2, 600)) + D.tw(x, lab, 13, 800) + 80 < c.W; }   /* étiquette de droite de l'en-tête : seulement si elle a la place */
    var mode = k.seg("Type de spectre", [["em", "Émission"], ["ab", "Absorption"], ["co", "Continu (lampe)"]], "em", stop);
    KEYS.forEach(function(g){ on[g] = k.toggle(GAS[g].n, g === "H", stop); });
    var myst = null, shown = false;
    function newStar(){ var n = 2 + Math.floor(Math.random() * 2), pool = STAR.slice(), pick = []; while (pick.length < n) pick.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]); myst = pick.sort(function(a, b){ return KEYS.indexOf(a) - KEYS.indexOf(b); }); shown = false; }
    k.button("Nouvelle étoile mystère", function(){ demo.stop(); newStar(); }, true);
    k.button("Révéler la composition", function(){ shown = true; });
    var demo = D.demo(k, function(){ st.di = 0; st.dt = 0; apply(SEQ[0]); });
    var ro = k.readouts(["Raies affichées (nm)", "Étoile mystère"]);
    var nt = k.note("", "");
    var st = {T:0, di:0, dt:0, cur:null}, L0 = 400, L1 = 700, OFF = document.createElement("canvas"), G = null;
    /* démo ; le dernier temps choisit les gaz de l'étoile : ses raies tombent sur celles de l'étoile, puis la composition s'affiche */
    var SEQ = [["em", ["H"]], ["em", ["Na"]], ["ab", ["H"]], ["co", []], ["ab", "*"]];
    function apply(q){ var g2 = q[1] === "*" ? myst : q[1]; mode.set(q[0]); KEYS.forEach(function(g){ on[g].set(g2.indexOf(g) >= 0); }); }
    newStar();
    function sel(){ return KEYS.filter(function(g){ return on[g].value; }); }
    function lines(list){ var out = []; list.forEach(function(g){ GAS[g].l.forEach(function(q){ out.push([q[0], q[1], g]); }); }); return out.sort(function(a, b){ return a[0] - b[0]; }); }
    /* raies distinctes : deux raies à moins de 1 nm (doublet du sodium) comptent pour une */
    function distinct(lns){ var out = []; lns.forEach(function(q){ if (out.length && q[0] - out[out.length - 1][0] < 1) return; out.push(q); }); return out; }
    function mix(list){ if (!list.length) return "#fff6dc"; var r = 0, g2 = 0, b = 0; list.forEach(function(g){ var h = D.hex(GAS[g].tube); r += h[0]; g2 += h[1]; b += h[2]; }); var n = list.length; return "rgb(" + Math.round(r / n) + "," + Math.round(g2 / n) + "," + Math.round(b / n) + ")"; }
    /* couleur d'une raie : celle de λ, éclaircie pour que les raies violettes restent visibles */
    function lcol(w){ var c3 = P6.rgb(w).match(/\d+/g).map(Number), mx = Math.max(c3[0], c3[1], c3[2]), k2 = mx < 190 ? 190 / Math.max(1, mx) : 1; return "rgb(" + c3.map(function(z){ return Math.min(255, Math.round(z * k2)); }).join(",") + ")"; }
    function rainbow(ctx, xa, ya, xb, yb){ var g = ctx.createLinearGradient(xa, ya, xb, yb); for (var w = L0; w <= L1; w += 10) g.addColorStop((w - L0) / (L1 - L0), P6.rgb(w)); return g; }
    /* bande spectrale : x0..x1 ↔ 400..700 nm, dégradé continu */
    function strip(ctx, x0, x1, y, h, lns, kind){
      var X = function(w){ return x0 + (w - L0) / (L1 - L0) * (x1 - x0); };
      D.raw(ctx, function(){
        if (kind === "em"){ ctx.fillStyle = "#05080f"; ctx.fillRect(x0, y, x1 - x0, h); lns.forEach(function(q){ var xx = X(q[0]), cl = lcol(q[0]); ctx.globalAlpha = 0.3 + 0.2 * q[1]; ctx.fillStyle = cl; ctx.fillRect(xx - 4, y, 8, h); ctx.globalAlpha = 0.7 + 0.3 * q[1]; ctx.fillRect(xx - 1.5, y, 3, h); ctx.globalAlpha = 1; }); }
        else { ctx.fillStyle = rainbow(ctx, x0, 0, x1, 0); ctx.fillRect(x0, y, x1 - x0, h);
          if (kind === "ab") lns.forEach(function(q){ ctx.fillStyle = "rgba(5,8,15," + (0.62 + 0.36 * q[1]) + ")"; ctx.fillRect(X(q[0]) - 1.8, y, 3.6, h); }); }
        ctx.strokeStyle = "rgba(19,35,58,.45)"; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y + 0.5, x1 - x0 - 1, h - 1);
      });
      return X;
    }
    function axis(ctx, X, x0, x1, y, mob){ for (var wv = 400; wv <= 700; wv += 50){ ctx.fillStyle = "rgba(19,35,58,.6)"; ctx.fillRect(Math.round(X(wv)) - 0.5, y, 1, 5); if (!mob || wv % 100 === 0) D.T(ctx, String(wv), D.clamp(X(wv), x0 + 10, x1 - 10), y + 12, {s:11, w:700, c:D.MUT}); } }
    /* réfraction (Snell-Descartes) : d unitaire, nrm unitaire tournée vers la lumière incidente */
    function refract(d, nrm, n1, n2){ var ci = -(d[0] * nrm[0] + d[1] * nrm[1]), et = n1 / n2, kk = 1 - et * et * (1 - ci * ci); if (kk < 0) return null; var cf = et * ci - Math.sqrt(kk); return [et * d[0] + cf * nrm[0], et * d[1] + cf * nrm[1]]; }
    function hitLine(P, d, A, B){ var ex = B[0] - A[0], ey = B[1] - A[1], den = d[0] * ey - d[1] * ex; if (Math.abs(den) < 1e-9) return null; var t = ((A[0] - P[0]) * ey - (A[1] - P[1]) * ex) / den; return [P[0] + d[0] * t, P[1] + d[1] * t]; }
    function nGlass(w){ return 1.3566 + 0.02614 / Math.pow(w / 1000, 2); }   /* dispersion exagérée pour bien voir l'étalement */
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, m = mode.value, list = sel(), lns = m === "co" ? [] : lines(list), dl = distinct(lns), i;
      c.clear(); D.bg(ctx, W, H, 24);
      var ch = mob ? 62 : 60, by = 10 + ch + 10, bh = mob ? 176 : 190, sy = by + bh + 10, sh = mob ? 124 : 132, my = sy + sh + 10, mh = H - my - 10;
      /* ---- le spectroscope : prisme équilatéral, faisceau au minimum de déviation pour 550 nm ---- */
      D.card(ctx, 10, by, W - 20, bh, {fill:"rgba(255,255,255,.92)"});
      var ps = mob ? 36 : 48, xP = 10 + (W - 20) * (mob ? 0.5 : 0.5), yP = by + bh * 0.44, hg = 2 * ps * Math.sqrt(3) / 2;
      var pA = [xP, yP - 2 / 3 * hg], pB = [xP - ps, yP + hg / 3], pC = [xP + ps, yP + hg / 3];
      var aIn = Math.asin(nGlass(550) * 0.5) - Math.PI / 6, d0 = [Math.cos(aIn), -Math.sin(aIn)];
      var P1 = [D.lerp(pA[0], pB[0], 0.5), D.lerp(pA[1], pB[1], 0.5)];
      function outN(A, B){ var ex = B[0] - A[0], ey = B[1] - A[1], L = Math.hypot(ex, ey), nx = ey / L, ny = -ex / L, mx = (A[0] + B[0]) / 2 - xP, my2 = (A[1] + B[1]) / 2 - yP; if (nx * mx + ny * my2 < 0){ nx = -nx; ny = -ny; } return [nx, ny]; }
      var nL = outN(pA, pB), nR = outN(pA, pC);
      function trace(w){ var d1 = refract(d0, nL, 1, nGlass(w)); if (!d1) return null; var P2 = hitLine(P1, d1, pA, pC); var d2 = refract(d1, [-nR[0], -nR[1]], nGlass(w), 1); if (!d2) return null; return {P2:P2, d2:d2}; }
      var tm = trace(550), xScrC = W - (mob ? 54 : 70), Ls = (xScrC - tm.P2[0]) / tm.d2[0], Sc = [tm.P2[0] + tm.d2[0] * Ls, tm.P2[1] + tm.d2[1] * Ls], su = [-tm.d2[1], tm.d2[0]];
      function onScr(w){ var t = trace(w); if (!t) return null; return {P2:t.P2, S:hitLine(t.P2, t.d2, Sc, [Sc[0] + su[0], Sc[1] + su[1]])}; }
      var e400 = onScr(L0).S, e700 = onScr(L1).S, sA = [e700[0] - (e400[0] - e700[0]) * 0.18, e700[1] - (e400[1] - e700[1]) * 0.18], sB = [e400[0] + (e400[0] - e700[0]) * 0.18, e400[1] + (e400[1] - e700[1]) * 0.18];
      var xSl = P1[0] - (mob ? 54 : 78), Ssl = [xSl, P1[1] - d0[1] / d0[0] * (P1[0] - xSl)];
      var srcX = 10 + (mob ? 46 : 62), TW = mob ? 56 : 74, lineY = function(x){ return P1[1] - d0[1] / d0[0] * (P1[0] - x); }, bx0 = m === "em" ? srcX + TW / 2 + 15 : srcX + 12, srcY = lineY(bx0);
      var fl = 0.92 + 0.08 * Math.sin(st.T * 23) * Math.sin(st.T * 7.3);
      /* source */
      if (m === "em"){
        var tc = mix(list), tw = TW, tx = srcX - tw / 2, ty = srcY - 4;
        D.raw(ctx, function(){
          if (list.length) D.glow(ctx, srcX, srcY, tw * 0.55, tc, 0.28 * fl);
          ctx.strokeStyle = "#5d6773"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(tx - 9, srcY); ctx.lineTo(tx - 15, srcY); ctx.moveTo(tx + tw + 9, srcY); ctx.lineTo(tx + tw + 15, srcY); ctx.stroke();
          ctx.fillStyle = D.lin(ctx, 0, srcY - 7, 0, srcY + 7, [[0, "#9aa3ad"], [0.5, "#e1e6eb"], [1, "#6f7883"]]); D.rr(ctx, tx - 9, srcY - 7, 10, 14, 3); ctx.fill(); D.rr(ctx, tx + tw - 1, srcY - 7, 10, 14, 3); ctx.fill();
          D.rr(ctx, tx, ty, tw, 8, 4); ctx.fillStyle = list.length ? D.lin(ctx, 0, ty, 0, ty + 8, [[0, "rgba(255,255,255,.85)"], [0.45, tc], [1, D.shade(tc, -0.15)]]) : D.lin(ctx, 0, ty, 0, ty + 8, [[0, "#eef2f6"], [1, "#c6ced8"]]); ctx.globalAlpha = list.length ? fl : 1; ctx.fill(); ctx.globalAlpha = 1;
          ctx.strokeStyle = "rgba(60,80,100,.45)"; ctx.lineWidth = 0.8; ctx.stroke();
        });
        D.T(ctx, list.length ? "tube à " + list.map(function(g){ return GAS[g].s; }).join(" + ") : "tube éteint", srcX, srcY - 18, {s:11, w:800, c:D.INK, halo:"#ffffff"});
      } else {
        D.raw(ctx, function(){ D.glow(ctx, srcX, srcY, 26, "#fff3c8", 0.55 * fl); ctx.fillStyle = D.rad(ctx, srcX - 3, srcY - 3, 1, 12, [[0, "#ffffff"], [0.6, "#fff1b8"], [1, "#f2d27a"]]); ctx.beginPath(); ctx.arc(srcX, srcY, 11, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#8a929c"; ctx.fillRect(srcX - 15, srcY - 5, 5, 10); });
        D.T(ctx, "lampe", srcX, srcY - 22, {s:11, w:800, c:D.INK, halo:"#ffffff"});
        if (m === "ab"){ var cxm = (srcX + xSl) / 2 + 4, cym = P1[1] - d0[1] / d0[0] * (P1[0] - cxm), cw = mob ? 26 : 34, tc2 = mix(list);
          D.raw(ctx, function(){ D.rr(ctx, cxm - cw / 2, cym - 17, cw, 34, 5); ctx.fillStyle = list.length ? D.rgba(D.shade(tc2, 0.2), 0.32) : "rgba(230,236,242,.5)"; ctx.fill(); ctx.strokeStyle = "rgba(60,80,100,.55)"; ctx.lineWidth = 1.2; ctx.stroke(); });
          D.T(ctx, list.length ? "gaz froid" : "cuve vide", cxm, cym + 28, {s:11, w:800, c:D.INK, halo:"#ffffff"}); }
      }
      /* faisceau : source → fente → prisme */
      var beamCol = m === "em" ? mix(list) : "#fff3c8", lit = m !== "em" || list.length;
      /* faisceau fin (léger halo) : bout du tube (ou lampe) → fente → milieu de la face gauche du prisme */
      if (lit) D.raw(ctx, function(){ ctx.lineCap = "round"; ctx.strokeStyle = D.rgba(beamCol, 0.22); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(bx0, srcY); ctx.lineTo(P1[0], P1[1]); ctx.stroke();
        ctx.strokeStyle = D.rgba(D.shade(beamCol, -0.1), 0.95); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx0, srcY); ctx.lineTo(P1[0], P1[1]); ctx.stroke(); ctx.lineCap = "butt"; });
      /* fente */
      ctx.save(); ctx.translate(Ssl[0], Ssl[1]); ctx.rotate(-aIn); ctx.fillStyle = "#3a4656"; ctx.fillRect(-2, -24, 4, 21); ctx.fillRect(-2, 3, 4, 21); ctx.restore(); D.T(ctx, "fente", Ssl[0], Ssl[1] - 34, {s:11, w:800, c:D.MUT, halo:"#ffffff"});
      /* lumière dans le verre puis vers l'écran : dessinée opaque hors champ, puis posée en transparence (pas de coutures) */
      var dpr = ctx.getTransform().a || 1; OFF.width = Math.ceil(W * dpr); OFF.height = Math.ceil(H * dpr); var o = OFF.getContext("2d"); o.setTransform(dpr, 0, 0, dpr, 0, 0); o.clearRect(0, 0, W, H);
      if (lit){
        if (m === "em"){ o.lineWidth = 2; dl.forEach(function(q){ var r = onScr(q[0]); if (!r) return; o.strokeStyle = lcol(q[0]); o.globalAlpha = 0.75 + 0.25 * q[1]; o.beginPath(); o.moveTo(P1[0], P1[1]); o.lineTo(r.P2[0], r.P2[1]); o.lineTo(r.S[0], r.S[1]); o.stroke(); }); o.globalAlpha = 1; }
        else { var prev = onScr(L0); for (var w2 = L0 + 4; w2 <= L1; w2 += 4){ var cur = onScr(w2); o.fillStyle = P6.rgb(w2 - 2); o.beginPath(); o.moveTo(P1[0], P1[1]); o.lineTo(prev.P2[0], prev.P2[1]); o.lineTo(prev.S[0], prev.S[1]); o.lineTo(cur.S[0], cur.S[1]); o.lineTo(cur.P2[0], cur.P2[1]); o.closePath(); o.fill(); o.strokeStyle = o.fillStyle; o.lineWidth = 0.8; o.stroke(); prev = cur; }
          if (m === "ab") dl.forEach(function(q){ var r = onScr(q[0]); o.globalCompositeOperation = "destination-out"; o.strokeStyle = "rgba(0,0,0,1)"; o.lineWidth = 1.8; o.beginPath(); o.moveTo(r.P2[0] + (r.S[0] - r.P2[0]) * 0.3, r.P2[1] + (r.S[1] - r.P2[1]) * 0.3); o.lineTo(r.S[0], r.S[1]); o.stroke(); }); }
      }
      o.globalCompositeOperation = "source-over";
      ctx.save(); ctx.globalAlpha = 0.6; ctx.drawImage(OFF, 0, 0, W, H); ctx.restore();
      /* verre du prisme */
      D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(pB[0], pB[1]); ctx.lineTo(pC[0], pC[1]); ctx.closePath();
        ctx.fillStyle = D.lin(ctx, pB[0], 0, pC[0], 0, [[0, "rgba(170,205,235,.42)"], [0.5, "rgba(235,246,255,.55)"], [1, "rgba(150,190,225,.42)"]]); ctx.fill(); ctx.strokeStyle = D.dk(ctx) ? "rgba(170,200,235,.75)" : "#2c4a6a"; ctx.lineWidth = 1.5; ctx.stroke(); });
      D.T(ctx, mob ? "prisme" : "prisme (dispersion exagérée)", xP, pB[1] + 13, {s:11, w:800, c:D.MUT, halo:"#ffffff"});
      /* écran incliné, face à la lumière, avec le spectre qui s'y dessine */
      D.raw(ctx, function(){
        ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = D.dk(ctx) ? "#2a3646" : "#e7ebf0"; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(sA[0], sA[1]); ctx.lineTo(sB[0], sB[1]); ctx.stroke(); ctx.restore();
        if (m === "em") dl.forEach(function(q){ var r = onScr(q[0]); ctx.fillStyle = lcol(q[0]); ctx.beginPath(); ctx.arc(r.S[0] + tm.d2[0] * 2, r.S[1] + tm.d2[1] * 2, 3, 0, 6.2832); ctx.fill(); });
        else { ctx.strokeStyle = (function(){ var g = ctx.createLinearGradient(e700[0], e700[1], e400[0], e400[1]); for (var w = L1; w >= L0; w -= 10){ var r = onScr(w).S, t = ((r[0] - e700[0]) * (e400[0] - e700[0]) + (r[1] - e700[1]) * (e400[1] - e700[1])) / (Math.pow(e400[0] - e700[0], 2) + Math.pow(e400[1] - e700[1], 2)); g.addColorStop(D.clamp(t, 0, 1), P6.rgb(w)); } return g; })(); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(e700[0] + tm.d2[0] * 2, e700[1] + tm.d2[1] * 2); ctx.lineTo(e400[0] + tm.d2[0] * 2, e400[1] + tm.d2[1] * 2); ctx.stroke();
          if (m === "ab") dl.forEach(function(q){ var r = onScr(q[0]).S; ctx.strokeStyle = "#05080f"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(r[0] + tm.d2[0] * 2 - su[0] * 4, r[1] + tm.d2[1] * 2 - su[1] * 4); ctx.lineTo(r[0] + tm.d2[0] * 2 + su[0] * 4, r[1] + tm.d2[1] * 2 + su[1] * 4); ctx.stroke(); }); }
      });
      D.T(ctx, "écran", sA[0] + 4, sA[1] - 14, {s:11, w:800, c:D.MUT, halo:"#ffffff"});
      D.T(ctx, "rouge", e700[0] + 12, e700[1] - 2, {s:11, w:700, c:D.MUT, a:"left", halo:"#ffffff"}); D.T(ctx, "violet", e400[0] + 12, e400[1] + 2, {s:11, w:700, c:D.MUT, a:"left", halo:"#ffffff"});
      if (lit){ for (i = 0; i < 3; i++){ var u = (st.T * 0.5 + i / 3) % 1; D.glow(ctx, D.lerp(Ssl[0], P1[0], u), D.lerp(Ssl[1], P1[1], u), 6, "#ffe9a8", 0.8); } }
      /* ---- bande du spectre obtenu ---- */
      D.card(ctx, 10, sy, W - 20, sh);
      var x0 = 24, x1 = W - 24, stY = sy + 48, stH = mob ? 40 : 44;
      var kindTxt = m === "em" ? "spectre d'émission" : m === "ab" ? "spectre d'absorption" : "spectre continu";
      D.T(ctx, kindTxt + (m !== "co" && list.length ? " de " + list.map(function(g){ return GAS[g].s; }).join(" + ") : ""), x0, sy + 13, {s:12, w:800, c:D.INK, a:"left"});
      var X = strip(ctx, x0, x1, stY, stH, lns, m);
      var labs = [], lastX = -99, row = 0;
      /* étiquettes de λ : sur deux rangées ; une étiquette qui toucherait ses voisines dans les deux rangées n'est pas écrite (le curseur la donne) */
      var rowEnd = [-1e9, -1e9];
      dl.forEach(function(q){ var xx = D.clamp(X(q[0]), x0 + 10, x1 - 10), t = S.fmt(q[0], 0), hw = D.tw(ctx, t, 11, 700) / 2 + 3;
        for (var r2 = 0; r2 < 2; r2++) if (xx - hw > rowEnd[r2]){ rowEnd[r2] = xx + hw; labs.push([xx, t, r2]); break; } });
      labs.forEach(function(q){ D.T(ctx, q[1], q[0], stY - 7 - q[2] * 12, {s:11, w:700, c:D.INK}); });
      axis(ctx, X, x0, x1, stY + stH, mob);
      /* ---- étoile mystère : axe aligné, et repères de tes raies au-dessus de sa bande ---- */
      D.card(ctx, 10, my, W - 20, mh);
      var ml = myst ? lines(myst) : [], same = myst && m === "ab" && list.length === myst.length && list.every(function(g){ return myst.indexOf(g) >= 0; });
      var mt = "étoile mystère (absorption)" + (shown || same ? " : " + myst.map(function(g){ return GAS[g].n; }).join(" + ") : " : 2 ou 3 gaz ?"), mtw = x1 - x0 - (m !== "co" && dl.length && !mob ? 80 : 0);
      if (D.tw(ctx, mt, 12, 800) > mtw) mt = (mob ? "étoile" : "étoile mystère") + (shown || same ? " : " + myst.map(function(g){ return GAS[g].s; }).join(" + ") : " : 2 ou 3 gaz ?");
      D.T(ctx, mt, x0, my + 13, {s:12, w:800, c:same ? D.GREEN : "#8a4a10", a:"left"});
      var mY = my + 34, mH = mh - 58, X2 = strip(ctx, x0, x1, mY, mH, ml, "ab");
      if (m !== "co" && dl.length) D.raw(ctx, function(){ dl.forEach(function(q){ var xx = X2(q[0]); ctx.fillStyle = D.dk(ctx) ? "#e8eef8" : "#13233a"; ctx.beginPath(); ctx.moveTo(xx, mY - 1); ctx.lineTo(xx - 4, mY - 8); ctx.lineTo(xx + 4, mY - 8); ctx.closePath(); ctx.fill(); }); });
      if (m !== "co" && dl.length && !mob) D.T(ctx, "▾ tes raies", x1, my + 13, {s:11, w:700, c:D.MUT, a:"right"});
      axis(ctx, X2, x0, x1, mY + mH, mob);
      /* curseur λ : on vise une raie sur l'une des deux bandes (mêmes axes) */
      G = {x0:x0, x1:x1, b:[[stY - 4, stY + stH + 4], [mY - 10, mY + mH + 4]]};
      var curTxt = null;
      if (st.cur != null && !demo.on){
        var near = null; lns.concat(ml).forEach(function(q){ if (Math.abs(q[0] - st.cur) <= 1.6 && (!near || Math.abs(q[0] - st.cur) < Math.abs(near[0] - st.cur))) near = q; });
        var lam = near ? near[0] : st.cur, xc = X(lam);
        [[stY, stH], [mY, mH]].forEach(function(b2){ D.line(ctx, [[xc, b2[0] - 4], [xc, b2[0] + b2[1] + 4]], "rgba(255,255,255,.9)", 4); D.line(ctx, [[xc, b2[0] - 4], [xc, b2[0] + b2[1] + 4]], D.dk(ctx) ? "#e8eef8" : D.INK, 1.6); });
        curTxt = "λ = " + S.fmt(lam, near ? 1 : 0) + " nm" + (near ? " · raie de " + GAS[near[2]].s : "");
      }
      D.T(ctx, curTxt || (mob ? "λ (nm)" : "vise une raie : λ (nm)"), x1, sy + 13, {s:11, w:curTxt ? 800 : 700, c:curTxt ? D.INK : D.MUT, a:"right"});
      /* ---- carte du haut ---- */
      var nD = dl.length, hasNa = list.indexOf("Na") >= 0 && m !== "co";
      var big = m === "co" ? "spectre continu" : !list.length ? "aucun gaz choisi" : (list.length === 1 ? GAS[list[0]].n.toLowerCase() : list.length + " gaz") + " : " + nD + " raie" + (nD > 1 ? "s" : "");
      var small = m === "co" ? "un solide chaud émet toutes les couleurs" : !list.length ? "coche au moins un gaz" : (m === "em" ? "raies brillantes sur fond noir" : "raies noires aux mêmes λ que l'émission") + (hasNa && !mob ? " · 589 nm : doublet" : "");
      if (same){ big = "étoile = " + myst.map(function(g){ return GAS[g].s; }).join(" + "); small = mob ? "mêmes raies noires : composition trouvée" : "mêmes raies noires que ton gaz froid : composition trouvée"; }
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 20 : 24, ss:mob ? 11.5 : 13, c:same ? D.GREEN : D.INK});
      if (!mob && fitR(big, 24, small, 13, kindTxt)) D.T(ctx, kindTxt, W - 26, 10 + ch / 2, {s:13, w:800, a:"right", c:m === "em" ? "#8a4a10" : m === "ab" ? D.BLUE : D.MUT});
      ro.set(0, m === "co" ? "aucune (continu)" : lns.length ? lns.map(function(q){ return S.fmt(q[0], 1); }).join(" · ") : "—");
      ro.set(1, shown || same ? myst.map(function(g){ return GAS[g].s; }).join(" + ") : "? (" + myst.length + " gaz)");
      nt.set(same ? "Bravo : ton spectre d'absorption a exactement les mêmes raies que l'étoile mystère. Elle contient " + myst.map(function(g){ return GAS[g].n.toLowerCase(); }).join(", ") + "."
        : m === "co" ? "Lampe à filament seule : toutes les longueurs d'onde du visible sont présentes ; le prisme dévie davantage le violet que le rouge et les étale en arc-en-ciel."
        : m === "em" ? "Le gaz chaud n'émet que quelques longueurs d'onde : le prisme (réfraction à l'entrée et à la sortie) les envoie à des endroits différents de l'écran, le violet plus dévié que le rouge." + (hasNa ? " La raie jaune du sodium est un doublet : 589,0 et 589,6 nm, trop proches pour être séparées ici." : "")
        : "La lumière blanche traverse le gaz froid : il absorbe exactement les longueurs d'onde qu'il émettrait chaud. Pour le défi, compare tes raies (repères ▾) à celles de l'étoile mystère.", same ? "ok" : "");
    }
    c.pointer(function(type, p){
      if (!G) return;
      var inB = p.x >= G.x0 - 6 && p.x <= G.x1 + 6 && G.b.some(function(b2){ return p.y >= b2[0] && p.y <= b2[1]; });
      if (type === "move"){ c.cv.style.cursor = inB ? "crosshair" : "default"; if (inB && !demo.on){ st.cur = L0 + D.clamp((p.x - G.x0) / (G.x1 - G.x0), 0, 1) * (L1 - L0); render(); } return; }
      if ((type === "down" || type === "drag") && inB){ demo.stop(); st.cur = L0 + D.clamp((p.x - G.x0) / (G.x1 - G.x0), 0, 1) * (L1 - L0); render(); }
    });
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt; if (st.dt > (st.di === SEQ.length - 1 ? 5.5 : 2.5)){ st.dt = 0; st.di = (st.di + 1) % SEQ.length; if (st.di === 0) newStar(); apply(SEQ[st.di]); } }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "p6-c08-polariseurs", ch: "c08", tag: "Polarisation",
  titre: "Polariseurs : la loi de Malus et le troisième polariseur",
  resume: "I = I₀·cos²θ : deux polariseurs croisés éteignent la lumière, un troisième entre eux la rallume. Tourne les filtres à la main.",
  but: "La lumière traverse un polariseur P₁ (axe vertical), éventuellement un polariseur intermédiaire, puis un analyseur. Attrape un filtre et fais-le tourner avec la souris ou le doigt (ou règle l'angle au curseur). Les flèches indiquent la direction de polarisation du champ électrique ; l'écran affiche l'intensité.",
  aRetenir: "La lumière est une onde transversale : elle peut être polarisée. Un polariseur ne laisse passer que la composante du champ parallèle à son axe. Loi de Malus : une lumière polarisée traverse un analyseur à l'angle θ avec l'intensité I = I₀·cos²θ. Une lumière naturelle perd la moitié de son intensité au premier polariseur. Les écrans LCD utilisent des cristaux liquides qui tournent la polarisation entre deux polariseurs croisés.",
  piege: "Deux polariseurs croisés (90°) arrêtent tout, mais en intercalant un troisième à 45° entre eux, la lumière repasse (jusqu'à 12,5 % de l'intensité naturelle) : un polariseur ne « filtre » pas, il projette la polarisation sur son axe. La loi de Malus est cos² (pas cos).",
  build: function(k, S){
    var c = k.canvas(260), g = k.canvas(190), P = S.draw.palette, Pm = window.PH6;
    var src = k.seg("Lumière incidente", [["n", "Naturelle"], ["p", "Polarisée verticalement"]], "n");
    var al = k.slider("Angle de l'analyseur (par rapport à P₁)", 0, 180, 5, 90, "°");
    var mid = k.toggle("Insérer un polariseur intermédiaire", false);
    var be = k.slider("Angle du polariseur intermédiaire", 0, 90, 5, 45, "°");
    var ro = k.readouts(["Après P₁", "Après l'intermédiaire", "Après l'analyseur"]);
    var nt = k.note("", "ok"), geo = {}, sel = null, t = 0;
    var lp = k.loop(function(dt){ t += dt; if (src.value === "n") k.redraw(); }); lp.play();
    function chain(a, b, useMid, natural){
      var r = natural ? 0.5 : 1, i1 = r, i2 = i1, ar = a * Math.PI / 180, br = b * Math.PI / 180;
      if (useMid){ i2 = i1 * Math.pow(Math.cos(br), 2); return {i1: i1, i2: i2, i3: i2 * Math.pow(Math.cos(ar - br), 2)}; }
      return {i1: i1, i2: i1, i3: i1 * Math.pow(Math.cos(ar), 2)};
    }
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    c.pointer(function(tp, p){
      if (!geo.xs) return;
      if (tp === "down"){ var best = null, bd = 1e9; [["a", geo.xs[3]], ["m", geo.xs[2]]].forEach(function(q){ if (q[0] === "m" && !mid.value) return; var dd = Math.abs(p.x - q[1]); if (dd < bd){ bd = dd; best = q; } }); sel = best ? best[0] : null; }
      if ((tp === "down" || tp === "drag") && sel){
        var cx = sel === "a" ? geo.xs[3] : geo.xs[2], ang = Math.atan2(p.x - cx, -(p.y - geo.cy)) * 180 / Math.PI; ang = ((ang % 180) + 180) % 180; ang = Math.round(ang / 5) * 5; if (ang >= 180) ang = 0;
        if (sel === "a") al.set(ang); else { be.set(ang > 135 ? 0 : Math.min(90, ang)); }
      }
      if (tp === "up") sel = null;
    });
    k.draw(function(){
      c.clear(); g.clear(); Pm.bg(c); var ctx = c.ctx, W = c.W, H = c.H, cy = 98, nat = src.value === "n", u = chain(al.value, be.value, mid.value, nat), R = Math.min(34, W * 0.085);
      var xs = [W * 0.1, W * 0.3, W * 0.5, W * 0.7, W * 0.9]; geo.xs = xs; geo.cy = cy;
      function beam(xa, xb, I){ var gr = ctx.createLinearGradient(0, cy - R, 0, cy + R); var a = Math.max(0.05, Math.min(1, I)); gr.addColorStop(0, "rgba(244,197,66," + a * 0.55 + ")"); gr.addColorStop(0.5, "rgba(255,226,120," + a + ")"); gr.addColorStop(1, "rgba(244,197,66," + a * 0.55 + ")"); ctx.fillStyle = gr; ctx.fillRect(xa, cy - R * 0.8, xb - xa, R * 1.6); }
      var I1 = nat ? 1 : 1;
      beam(xs[0], xs[1], 1); beam(xs[1], xs[2], u.i1); beam(xs[2], xs[3], u.i2); beam(xs[3], xs[4], u.i3);
      /* source */
      Pm.bulb(c, xs[0], cy, 15, 1, ""); S.draw.text(c, "source", xs[0], cy + R + 14, {size: 11, color: P.grey});
      function disc(x, ang, label, col, faded, hot){
        ctx.save(); ctx.translate(x, cy); ctx.globalAlpha = faded ? 0.35 : 1;
        ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fill(); ctx.lineWidth = hot ? 4 : 3; ctx.strokeStyle = col; ctx.setLineDash(faded ? [4, 4] : []); ctx.stroke(); ctx.setLineDash([]);
        ctx.rotate(ang * Math.PI / 180); ctx.beginPath(); ctx.rect(-R, -R, 2 * R, 2 * R); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R - 2, 0, 7); ctx.clip();
        ctx.strokeStyle = col; ctx.lineWidth = 1.6; for (var q = -R + 5; q < R; q += 7){ ctx.beginPath(); ctx.moveTo(q, -R); ctx.lineTo(q, R); ctx.stroke(); } ctx.restore();
        S.draw.arrow({ctx: ctx}, 0, 10, 0, -R - 10, col, 2.6); ctx.restore();
        S.draw.text(c, label, x, cy + R + 14, {size: 11, color: faded ? P.grey : col});
      }
      disc(xs[1], 0, "P₁ (0°)", P.acc, false, false);
      disc(xs[2], be.value, mid.value ? "inter. " + be.value + "°" : "(absent)", P.green, !mid.value, sel === "m");
      disc(xs[3], al.value, "analyseur " + al.value + "°", P.red, false, sel === "a");
      /* écran */
      var lum = u.i3; S.draw.glow(c, xs[4], cy, R * (1.2 + 1.3 * lum), "#ffe27a", 0.7 * lum + 0.05);
      ctx.beginPath(); ctx.arc(xs[4], cy, R * 0.8, 0, 7); var sg = Math.round(235 * Math.min(1, lum * 1.8) + 20); ctx.fillStyle = "rgb(" + sg + "," + sg + "," + Math.round(sg * 0.9) + ")"; ctx.fill(); ctx.strokeStyle = "#13233a"; ctx.lineWidth = 2; ctx.stroke();
      S.draw.text(c, "écran", xs[4], cy + R + 14, {size: 11, color: P.grey});
      S.draw.label(c, S.fmt(u.i3 * 100, 1) + " %", xs[4], cy - R - 14, {color: P.ink, size: 13});
      /* indicateurs de polarisation du champ électrique */
      function efield(x, I, angDeg, natural){
        var ry = cy + R + 50, rr = 19; ctx.beginPath(); ctx.arc(x, ry, rr, 0, 7); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fill(); ctx.strokeStyle = "#cfd6e1"; ctx.lineWidth = 1.2; ctx.stroke();
        if (natural){ for (var q = 0; q < 6; q++){ var an = q * Math.PI / 6 + Math.floor(t * 9 + q * 3.1) * 1.7, a = an; S.draw.line(c, x - Math.sin(a) * rr * 0.8, ry + Math.cos(a) * rr * 0.8, x + Math.sin(a) * rr * 0.8, ry - Math.cos(a) * rr * 0.8, "rgba(194,106,12,.5)", 1.6); } }
        else if (I > 0.002){ var a2 = angDeg * Math.PI / 180, L = rr * 0.9 * Math.sqrt(I) * (src.value === "p" ? 1 : 1.41); L = Math.min(rr * 0.92, L); S.draw.line(c, x - Math.sin(a2) * L, ry + Math.cos(a2) * L, x + Math.sin(a2) * L, ry - Math.cos(a2) * L, P.amber, 3); S.draw.arrow(c, x, ry, x + Math.sin(a2) * L, ry - Math.cos(a2) * L, P.amber, 3); S.draw.arrow(c, x, ry, x - Math.sin(a2) * L, ry + Math.cos(a2) * L, P.amber, 3); }
        else S.draw.text(c, "0", x, ry, {size: 13, color: P.grey});
      }
      efield((xs[0] + xs[1]) / 2, 1, 0, nat); if (!nat) {} 
      efield((xs[1] + xs[2]) / 2, u.i1, 0, false); efield((xs[2] + xs[3]) / 2, u.i2, mid.value ? be.value : 0, false); efield((xs[3] + xs[4]) / 2, u.i3, al.value, false);
      S.draw.text(c, "champ électrique E (vue de face)", W / 2, H - 12, {size: 11, color: P.grey, weight: 600});
      S.draw.label(c, "tourne les filtres rouge et vert à la main", W / 2, 14, {color: P.ink, size: 11});
      var f = function(a){ return chain(a, be.value, mid.value, nat).i3; };
      var ax = S.draw.axes(g, {x0: 0, x1: 180, y0: 0, y1: 1, xl: "angle de l'analyseur (°)", yl: "I / I₀", l: 46, t: 16, stepX: 30, stepY: 0.25});
      S.draw.fn(g, ax, function(a){ return f(a); }, P.red, 2.8); S.draw.dot(g, ax.X(al.value), ax.Y(u.i3), 7, P.ink);
      ro.set(0, S.fmt(u.i1 * 100, 1) + " % de I₀"); ro.set(1, mid.value ? S.fmt(u.i2 * 100, 1) + " % de I₀" : "(absent)"); ro.set(2, S.fmt(u.i3 * 100, 1) + " % de I₀");
      nt.set(al.value === 90 && !mid.value ? "Polariseurs croisés : plus de lumière. Insère maintenant le polariseur intermédiaire à 45°." : u.i3 < 0.001 ? "Extinction (analyseur ⟂ à la polarisation entrante)." : "Loi de Malus appliquée à chaque polariseur successif.", "ok");
    });
  }
});

