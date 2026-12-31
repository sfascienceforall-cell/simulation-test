/* Physique 4e · chapitre 8 · Réflexion de la lumière */
(function(){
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
var D2R = Math.PI / 180, R2D = 180 / Math.PI;

/* nombre d'images par deux miroirs plans (exploration par réflexions successives) ; sert aussi aux tests */
function mirrorImages(thetaDeg, ox, oy){
  var th = thetaDeg * D2R, n1 = [0, 1], n2 = [Math.sin(th), -Math.cos(th)];
  function refl(p, n){ var d = p[0] * n[0] + p[1] * n[1]; return [p[0] - 2 * d * n[0], p[1] - 2 * d * n[1]]; }   /* miroirs passant par l'origine */
  function front(p, n){ return p[0] * n[0] + p[1] * n[1] > 1e-9; }
  /* a = « mât » du fanion, b = côté du fanion : permettent de montrer qu'une réflexion inverse l'orientation */
  var O = [ox, oy], imgs = [], queue = [{p:O, last:-1, n:0, a:[0.2, 0.98], b:[-0.98, 0.2]}], guard = 0;
  function known(p){ if (Math.hypot(p[0] - O[0], p[1] - O[1]) < 1e-6) return true; return imgs.some(function(q){ return Math.hypot(p[0] - q.p[0], p[1] - q.p[1]) < 1e-6; }); }
  while (queue.length && guard++ < 400){
    var cur = queue.shift();
    [[n1, 0], [n2, 1]].forEach(function(m){
      if (m[1] === cur.last) return;
      if (!front(cur.p, m[0])) return;
      var q = refl(cur.p, m[0]);
      if (!known(q)){ var it = {p:q, last:m[1], n:cur.n + 1, a:refl(cur.a, m[0]), b:refl(cur.b, m[0]), par:cur}; imgs.push(it); queue.push(it); }
    });
  }
  return imgs;
}
window.P4mir = {images:mirrorImages};

SFA.sim({
  id:"p4-c08-loi-reflexion", ch:"c08", tag:"Classique",
  titre:"La loi de la réflexion et le miroir qui tourne",
  resume:"L'angle de réflexion est égal à l'angle d'incidence, mesurés par rapport à la normale.",
  but:"Glisse l'extrémité du rayon incident pour l'incliner. Choisis la direction du rayon incident et incline le miroir. Compare un miroir lisse (réflexion spéculaire) et une surface rugueuse (réflexion diffuse).",
  aRetenir:"Les angles se mesurent par rapport à la NORMALE (perpendiculaire à la surface). Loi : r = i, et les trois (rayon incident, normale, rayon réfléchi) sont dans un même plan. Si on tourne le miroir de δ, le rayon réfléchi tourne de 2δ.",
  piege:"Ne mesure pas les angles par rapport à la surface : l'angle d'incidence est i = 90° − (angle avec la surface). Une surface rugueuse respecte la loi en chaque petit point, mais les normales diffèrent : la lumière part dans tous les sens (réflexion diffuse).",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.72, 1.0), Gm = {x:null}, st = {s:0, hint:true};
    var mode = k.seg("Affichage", [["1","Un rayon"],["l","Faisceau – miroir lisse"],["g","Faisceau – surface rugueuse"]], "1");
    var i0 = k.slider("Direction du rayon (écart à la verticale)", -75, 75, 5, 40, "°", function(){ st.hint = false; });
    var dl = k.slider("Rotation du miroir δ", -30, 30, 1, 0, "°");
    var ro = k.readouts(["Angle d'incidence i", "Angle de réflexion r", "Angle rayon–surface", "Rotation du rayon réfléchi"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ st.s = (st.s + dt * 0.8) % 1; k.redraw(); }); lp.play();
    PX.drag(k, c, function(){ return Gm.x == null ? [] : [{x:Gm.x, y:Gm.y, r:14, set:function(px, py){ st.hint = false; i0.set(Math.max(-75, Math.min(75, Math.round(Math.atan2(-(px - Gm.cx), -(py - Gm.cy)) * R2D / 5) * 5))); }}]; });
    var TILT = [-24, 11, -7, 27, -15, 6, 20];
    function pulses(x1, y1, x2, y2, col, n){ for (var j = 0; j < n; j++){ var f = (st.s + j / n) % 1; S.draw.glow(c, x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, 9, col, 0.9); } }
    function beam(x1, y1, x2, y2, col, w){ S.draw.line(c, x1, y1, x2, y2, col.replace("1)", ".28)"), w * 3); S.draw.line(c, x1, y1, x2, y2, col, w); }
    function arc(cx, cy, R, a1, a2, col, lab){
      var diff = a2 - a1; while (diff > Math.PI) diff -= 2 * Math.PI; while (diff < -Math.PI) diff += 2 * Math.PI;
      var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(cx, cy, R, a1, a1 + diff, diff < 0); ctx.stroke(); ctx.restore();
      var am = a1 + diff / 2; S.draw.label(c, lab, cx + (R + 16) * Math.cos(am), cy + (R + 16) * Math.sin(am), {color:col, size:PX.fs(c, 11.5), fill:"rgba(255,255,255,.92)"});
    }
    k.draw(function(){
      var I0 = i0.value * D2R, dd = dl.value * D2R, cx = c.W / 2, cy = c.H * 0.64, L = Math.min(c.W * 0.46, c.H * 0.52), ph = PX.phone(c), ctx = c.ctx;
      var AMB = "rgba(255,170,40,1)", RED = "rgba(255,90,70,1)";
      c.clear(); PX.bg(c, "#10172a", "#1d2742"); Gm.x = null;
      var d = [Math.sin(I0), Math.cos(I0)], n = [-Math.sin(dd), -Math.cos(dd)], tt = [Math.cos(dd), -Math.sin(dd)];
      var dn = d[0] * n[0] + d[1] * n[1], cosI = -dn, ok = cosI > 0.0001, r = [d[0] - 2 * dn * n[0], d[1] - 2 * dn * n[1]];
      function reflect(dv, nv){ var q = dv[0] * nv[0] + dv[1] * nv[1]; return [dv[0] - 2 * q * nv[0], dv[1] - 2 * q * nv[1]]; }
      var hw = L * 1.3;
      function mirror(rough){
        var x1 = cx - tt[0] * hw, y1 = cy - tt[1] * hw, x2 = cx + tt[0] * hw, y2 = cy + tt[1] * hw;
        ctx.fillStyle = "#3a4560"; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x2 - n[0] * 14, y2 - n[1] * 14); ctx.lineTo(x1 - n[0] * 14, y1 - n[1] * 14); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.lineWidth = 1; ctx.beginPath(); for (var q = 0; q < 2 * hw; q += 9){ var px = x1 + tt[0] * q, py = y1 + tt[1] * q; ctx.moveTo(px, py); ctx.lineTo(px - n[0] * 12 - tt[0] * 6, py - n[1] * 12 - tt[1] * 6); } ctx.stroke();
        S.draw.line(c, x1, y1, x2, y2, rough ? "#9aa5b8" : "#e6f2ff", rough ? 3 : 4.5);
      }
      if (mode.value === "1"){
        mirror(false);
        S.draw.line(c, cx, cy, cx + n[0] * L, cy + n[1] * L, "rgba(200,210,235,.55)", 1.4, [5, 4]); S.draw.label(c, "normale", cx + n[0] * (L + 14), cy + n[1] * (L + 14), {color:"#c9d3df", fill:"rgba(255,255,255,.12)", size:PX.fs(c, 11)});
        Gm.x = cx - d[0] * L; Gm.y = cy - d[1] * L; Gm.cx = cx; Gm.cy = cy;
        var an = Math.atan2(n[1], n[0]);
        beam(Gm.x, Gm.y, cx, cy, AMB, 2.4); pulses(Gm.x, Gm.y, cx, cy, "#ffd24a", 3);
        if (ok){
          beam(cx, cy, cx + r[0] * L, cy + r[1] * L, RED, 2.4); pulses(cx, cy, cx + r[0] * L, cy + r[1] * L, "#ff9a85", 3);
          var Rr = Math.min(48, L * 0.4);
          arc(cx, cy, Rr, an, Math.atan2(-d[1], -d[0]), P.amber, "i"); arc(cx, cy, Rr + 14, an, Math.atan2(r[1], r[0]), P.red, "r");
        } else S.draw.label(c, "le rayon arrive par l'arrière du miroir", cx, 18, {color:P.red, fill:"rgba(255,255,255,.92)", size:12});
        ctx.save(); ctx.translate(Gm.x, Gm.y); ctx.rotate(-I0); ctx.fillStyle = "#8a95a3"; PX.rr(ctx, -10, -30, 20, 30, 4); ctx.fill(); ctx.fillStyle = "#c0321d"; ctx.fillRect(-3, -2, 6, 4); ctx.restore();
        PX.grip(c, Gm.x, Gm.y, P.amber, st.hint ? "glisse le laser" : null, 7);
        var I = ok ? Math.acos(cosI) * R2D : NaN;
        ro.set(0, ok ? S.fmt(I, 1) + " °" : "—"); ro.set(1, ok ? S.fmt(I, 1) + " °" : "—"); ro.set(2, ok ? S.fmt(90 - I, 1) + " °" : "—"); ro.set(3, ok ? S.fmt(2 * dl.value, 0) + " °" : "—");
        nt.set(ok ? "r = i = " + S.fmt(I, 1) + " °. L'angle avec la surface (" + S.fmt(90 - I, 1) + " °) n'est PAS l'angle d'incidence. Tourne le miroir de " + S.fmt(dl.value, 0) + " ° : le rayon réfléchi tourne de " + S.fmt(2 * dl.value, 0) + " °." : "Le miroir est vu de dos : aucune réflexion utile.", ok ? "" : "warn");
      } else {
        var rough = mode.value === "g", NS = 7, W = 2 * L, base = cy, j, xc, tl, hl, nj, tj, rv, okj;
        ctx.fillStyle = "#3a4560"; ctx.fillRect(cx - W / 2 - 10, base, W + 20, 14);
        for (j = 0; j < NS; j++){
          xc = cx - W / 2 + (j + 0.5) * W / NS; tl = rough ? TILT[j] * D2R : 0; hl = W / NS / 2 * 0.95;
          nj = [-Math.sin(tl), -Math.cos(tl)]; tj = [Math.cos(tl), -Math.sin(tl)];
          S.draw.line(c, xc - tj[0] * hl, base - tj[1] * hl, xc + tj[0] * hl, base + tj[1] * hl, rough ? "#b4bfd2" : "#e6f2ff", 4);
          rv = reflect(d, nj); okj = -(d[0] * nj[0] + d[1] * nj[1]) > 0.0001;
          beam(xc - d[0] * 120, base - d[1] * 120, xc, base, AMB, 1.6);
          if (okj){ beam(xc, base, xc + rv[0] * 120, base + rv[1] * 120, RED, 1.6); pulses(xc, base, xc + rv[0] * 120, base + rv[1] * 120, "#ff9a85", 2); }
          if (rough) S.draw.line(c, xc, base, xc + nj[0] * 26, base + nj[1] * 26, "rgba(200,210,235,.6)", 1, [3, 3]);
        }
        ro.set(0, "variable"); ro.set(1, "= i en chaque point"); ro.set(2, "—"); ro.set(3, "—");
        nt.set(rough ? "Surface rugueuse : chaque petit morceau est un petit miroir avec sa propre normale (pointillés). La loi r = i est vraie partout, mais les rayons repartent dans des directions variées : réflexion diffuse. C'est ce qui permet de voir une feuille de papier de n'importe où." : "Miroir lisse : toutes les normales sont parallèles, donc le faisceau parallèle reste parallèle : réflexion spéculaire. On ne voit l'image que depuis une direction.", "");
      }
    });
  }
});

SFA.sim({
  id:"p4-c08-image-miroir", ch:"c08", tag:"Construction",
  titre:"L'image d'un objet dans un miroir plan",
  resume:"Un objet AB devant un miroir plan : son image A′B′ est symétrique de AB par rapport au miroir, derrière lui. L'œil la voit grâce aux rayons réfléchis.",
  but:"Glisse l'objet AB (flèche rouge) et l'œil. Des rayons partent de A et de B, se réfléchissent sur le miroir et entrent dans l'œil : rayon incident en noir, rayon réfléchi en vert pointillé, prolongement en gris. Les prolongements se croisent en A′ et B′. Change la longueur du miroir : l'œil voit-il encore toute l'image ?",
  aRetenir:"L'image d'un objet dans un miroir plan est symétrique de l'objet par rapport au plan du miroir : même distance derrière le miroir que l'objet devant, même taille, même sens (pas renversée). C'est une image VIRTUELLE : les rayons réfléchis ne s'y croisent pas vraiment, seuls leurs prolongements (en gris) s'y croisent.",
  piege:"L'image n'est pas « sur » le miroir ni dans le verre : elle est derrière, à la même distance que l'objet devant. On ne pourrait pas la recueillir sur un écran placé là. Et pour voir un point de l'image, il faut que le rayon réfléchi qui va vers l'œil touche réellement le miroir.",
  build:function(k,S){
    var D = LABC, c = k.canvas(380, {studio:true});   /* palette de nuit en mode studio */
    var XL = 2.5, YT = 3.45, YB = -0.05, HO = 1.0, MC = 1.7;
    /* ordinateur : hauteur proportionnelle à la largeur (en studio, la page choisit alors une largeur moyenne et agrandit : textes lisibles) */
    D.adapt(c, function(w){ var sc = (w - 24) / (2 * XL); return w < 460 ? Math.round(10 + 76 + 8 + (YT - YB) * sc + 84) : Math.round(w * 0.86); });
    function stop(){ demo.stop(); }
    function fitR(a, as, b, bs2, lab){ var x = c.ctx; return Math.max(D.tw(x, a, as, 800), D.tw(x, b, bs2, 600)) + D.tw(x, lab, 13, 800) + 80 < c.W; }   /* étiquette de droite de l'en-tête : seulement si elle a la place */
    var len = k.slider("Longueur du miroir", 0.4, 3.4, 0.1, 2, "m", stop);
    var demo = D.demo(k, function(){ st.T = 0; st.dt = 0; st.ex = -2.4; st.ey = 2.9; st.xo = -2; st.yo = 0.5; len.set(2); });
    var ro = k.readouts(["Distance objet – miroir", "Distance image – miroir", "Taille de l'objet / de l'image", "L'œil voit l'image ?"]);
    var nt = k.note("", "");
    var st = {xo:-2, yo:0.5, ex:-2.4, ey:2.9, T:0, dt:0, drag:null, hint:true, ox:0, oy:0}, V = null;
    var RAYG = "#0f8a5c", PRO = "rgba(95,107,122,.9)";
    function view(){
      var W = c.W, H = c.H, mob = W < 460, ch = mob ? 76 : 60, top = 10 + ch + 8, sc = (W - 24) / (2 * XL); if (!mob) sc = Math.min(sc, (H - top - 62) / (YT - YB));
      return {W:W, H:H, mob:mob, ch:ch, top:top, sc:sc, X:function(x){ return W / 2 + x * sc; }, Y:function(y){ return top + (YT - y) * sc; },
        ix:function(px){ return (px - W / 2) / sc; }, iy:function(py){ return YT - (py - top) / sc; }};
    }
    function segDist(p, a, b){ var dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy, u = L2 ? D.clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2, 0, 1) : 0; return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dy); }
    c.pointer(function(type, p){
      if (!V) return;
      var A = [V.X(st.xo), V.Y(st.yo)], B = [V.X(st.xo), V.Y(st.yo + HO)], E = [V.X(st.ex), V.Y(st.ey)];
      var onO = segDist([p.x, p.y], A, B) < 22, onE = Math.hypot(p.x - E[0], p.y - E[1]) < 26;
      if (type === "move"){ c.cv.style.cursor = onO || onE ? "grab" : "default"; return; }
      if (type === "down"){ st.drag = onE ? "e" : onO ? "o" : null; if (st.drag){ demo.stop(); st.hint = false; st.ox = V.ix(p.x) - (st.drag === "o" ? st.xo : st.ex); st.oy = V.iy(p.y) - (st.drag === "o" ? st.yo : st.ey); } }
      if ((type === "down" || type === "drag") && st.drag){
        var x = V.ix(p.x) - st.ox, y = V.iy(p.y) - st.oy;
        if (st.drag === "o"){ st.xo = Math.round(D.clamp(x, -2.3, -0.3) * 20) / 20; st.yo = Math.round(D.clamp(y, 0, 2) * 20) / 20; }
        else { st.ex = Math.round(D.clamp(x, -2.45, -0.3) * 20) / 20; st.ey = Math.round(D.clamp(y, 0.1, 3.3) * 20) / 20; }
        render(); }
      if (type === "up") st.drag = null;
    });
    /* point de réflexion du rayon qui va de l'objet P vers l'œil : intersection de (œil, image P′) avec le plan du miroir */
    /* démo : objet à 1 m (pause), puis à 2 m (pause), puis le miroir raccourcit : l'œil ne voit plus le haut de l'image */
    var TRK = [[0, -2, 2], [0.8, -2, 2], [2, -1, 2], [4.2, -1, 2], [5.4, -2, 2], [7.6, -2, 2], [9.4, -2, 0.6], [12.6, -2, 0.6], [13.8, -2, 2], [14.4, -2, 2]];
    function track(t){ t = t % TRK[TRK.length - 1][0]; for (var i = 1; i < TRK.length; i++) if (t <= TRK[i][0]){ var u = D.ease((t - TRK[i - 1][0]) / (TRK[i][0] - TRK[i - 1][0])); return [D.lerp(TRK[i - 1][1], TRK[i][1], u), D.lerp(TRK[i - 1][2], TRK[i][2], u)]; } return [-2, 2]; }
    function hitY(Pi){ return st.ey + (0 - st.ex) * (Pi[1] - st.ey) / (Pi[0] - st.ex); }
    function render(){
      var ctx = c.ctx; V = view(); var W = V.W, H = V.H, X = V.X, Y = V.Y, sc = V.sc, mob = V.mob, L = len.value, m0 = MC - L / 2, m1 = MC + L / 2, i;
      c.clear(); D.bg(ctx, W, H, 22);
      var yTop = Y(YT), yBot = Y(YB);
      /* côté virtuel : derrière le miroir */
      ctx.fillStyle = D.lin(ctx, 0, yTop, 0, yBot + 4, [[0, "rgba(26,95,168,.08)"], [0.75, "rgba(26,95,168,.05)"], [1, "rgba(26,95,168,0)"]]); ctx.fillRect(X(0), yTop, W - X(0), yBot + 4 - yTop);
      D.T(ctx, mob ? "derrière le miroir" : "derrière le miroir : image virtuelle", W - 12, yTop + 12, {s:11, w:700, c:D.BLUE, a:"right"});
      if (!mob) D.T(ctx, "devant le miroir : monde réel", 12, yTop + 12, {s:11, w:700, c:D.MUT, a:"left"});
      D.line(ctx, [[X(0), yTop], [X(0), yBot]], "rgba(95,107,122,.45)", 1.2, [4, 5]);
      var A = [st.xo, st.yo], B = [st.xo, st.yo + HO], A2 = [-st.xo, st.yo], B2 = [-st.xo, st.yo + HO], E = [st.ex, st.ey];
      /* perpendiculaires objet → image (symétrie) */
      [[B, B2], [A, A2]].forEach(function(q){ D.line(ctx, [[X(q[0][0]), Y(q[0][1])], [X(q[1][0]), Y(q[1][1])]], "rgba(95,107,122,.42)", 1.2, [2, 4]); });
      var ra = 7; ctx.strokeStyle = "rgba(95,107,122,.75)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X(0) - ra, Y(B[1])); ctx.lineTo(X(0) - ra, Y(B[1]) - ra); ctx.lineTo(X(0), Y(B[1]) - ra); ctx.stroke();
      /* champ de vision à travers le miroir : de l'œil vers les deux bords du miroir, prolongé derrière */
      (function(){ var xe = XL + 0.2, ya1 = st.ey + (m1 - st.ey) * (xe - st.ex) / (0 - st.ex), ya0 = st.ey + (m0 - st.ey) * (xe - st.ex) / (0 - st.ex);
        ctx.save(); ctx.beginPath(); ctx.rect(X(0), yTop, W - X(0), yBot - yTop); ctx.clip(); ctx.fillStyle = "rgba(15,138,92,.07)"; ctx.beginPath(); ctx.moveTo(X(0), Y(m1)); ctx.lineTo(X(xe), Y(ya1)); ctx.lineTo(X(xe), Y(ya0)); ctx.lineTo(X(0), Y(m0)); ctx.closePath(); ctx.fill(); ctx.restore();
        D.line(ctx, [[X(st.ex), Y(st.ey)], [X(0), Y(m1)]], "rgba(15,138,92,.22)", 1, [2, 4]); D.line(ctx, [[X(st.ex), Y(st.ey)], [X(0), Y(m0)]], "rgba(15,138,92,.22)", 1, [2, 4]); })();
      /* image A′B′ en pointillés : en rouge la partie que l'œil voit, en gris la partie qu'il ne voit pas */
      var tt = -st.ex / (-st.xo - st.ex), ys0 = st.ey + (m0 - st.ey) / tt, ys1 = st.ey + (m1 - st.ey) / tt, vlo = Math.max(A2[1], ys0), vhi = Math.min(B2[1], ys1), topSeen = vhi >= B2[1] - 1e-6;
      D.line(ctx, [[X(A2[0]), Y(A2[1])], [X(B2[0]), Y(B2[1]) + 10]], "rgba(150,160,175,.8)", 4, [7, 5]);
      if (vhi > vlo) D.line(ctx, [[X(A2[0]), Y(vlo)], [X(B2[0]), Math.max(Y(vhi), Y(B2[1]) + 10)]], D.rgba(D.RED, 0.75), 4, [7, 5]);
      ctx.save(); ctx.fillStyle = topSeen ? D.rgba(D.RED, 0.75) : "rgba(150,160,175,.85)"; ctx.beginPath(); ctx.moveTo(X(B2[0]), Y(B2[1])); ctx.lineTo(X(B2[0]) - 6.5, Y(B2[1]) + 13); ctx.lineTo(X(B2[0]) + 6.5, Y(B2[1]) + 13); ctx.closePath(); ctx.fill(); ctx.restore();
      D.T(ctx, "B′", X(B2[0]) + 10, Y(B2[1]) + 2, {s:13, w:800, c:D.RED, a:"left", halo:"rgba(255,255,255,.9)"});
      D.T(ctx, "A′", X(A2[0]) + 10, Y(A2[1]), {s:13, w:800, c:D.RED, a:"left", halo:"rgba(255,255,255,.9)"});
      D.T(ctx, "image", X(A2[0]), Y(B2[1]) - 17, {s:12, w:800, c:D.RED, halo:"rgba(255,255,255,.9)"});
      /* miroir : face réfléchissante vers l'objet, hachures au dos */
      var ya = Y(m1), yb = Y(m0);
      ctx.strokeStyle = "rgba(19,35,58,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); for (var q = ya + 4; q < yb; q += 8){ ctx.moveTo(X(0) + 3, q); ctx.lineTo(X(0) + 10, q + 6); } ctx.stroke();
      ctx.lineCap = "round"; ctx.strokeStyle = "#5a6b80"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(X(0), ya); ctx.lineTo(X(0), yb); ctx.stroke();
      ctx.strokeStyle = "#dfe8f2"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(X(0) - 1.4, ya); ctx.lineTo(X(0) - 1.4, yb); ctx.stroke(); ctx.lineCap = "butt";
      if (m0 >= 0.4) D.T(ctx, "miroir", X(0), yb + 13, {s:12, w:800, c:"#3a4a5e", halo:"rgba(255,255,255,.9)"}); else if (ya - 11 > V.top + 4) D.T(ctx, "miroir", X(0), ya - 11, {s:12, w:800, c:"#3a4a5e", halo:"rgba(255,255,255,.9)"}); else D.T(ctx, "miroir", X(0) + 14, Y(MC), {s:12, w:800, c:"#3a4a5e", a:"left", halo:"rgba(255,255,255,.9)"});
      /* rayons : de B et de A vers l'œil */
      var res = [];
      function head(x, y, a, col){ ctx.save(); ctx.fillStyle = col; ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-5, -5); ctx.lineTo(-5, 5); ctx.closePath(); ctx.fill(); ctx.restore(); }
      function ray(p, q2, col, w, dash){ D.line(ctx, [p, q2], col, w, dash); var a = Math.atan2(q2[1] - p[1], q2[0] - p[0]); head(p[0] + (q2[0] - p[0]) * 0.55, p[1] + (q2[1] - p[1]) * 0.55, a, col); }
      [[B, B2], [A, A2]].forEach(function(pp, j){
        var yh = hitY(pp[1]), ok = yh >= m0 - 1e-9 && yh <= m1 + 1e-9, I = [X(0), Y(yh)], Pp = [X(pp[0][0]), Y(pp[0][1])], Ip = [X(pp[1][0]), Y(pp[1][1])], Es = [X(E[0]), Y(E[1])];
        var de = Math.hypot(Es[0] - I[0], Es[1] - I[1]) || 1, Ee = [Es[0] + (I[0] - Es[0]) / de * 14, Es[1] + (I[1] - Es[1]) / de * 14];
        if (ok){
          D.line(ctx, [I, Ip], PRO, 1.6, [2, 4]);
          ray(Pp, I, D.INK, 2.2); ray(I, Ee, RAYG, 2.4, [7, 5]);
          if (j === 0){ var u = (st.T * 0.35) % 1, pts = [Pp, I, Ee], pq = D.along(pts, u); D.glow(ctx, pq[0], pq[1], 9, "#ffd27a", 0.9); }
        } else if (yh > YB - 2 && yh < YT + 2){
          D.line(ctx, [Ee, [X(0), Y(D.clamp(yh, YB, YT))]], "rgba(150,160,175,.7)", 1.4, [4, 5]);
          var xc = X(0), yc = Y(D.clamp(yh, YB, YT)); ctx.strokeStyle = D.RED; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xc - 5, yc - 5); ctx.lineTo(xc + 5, yc + 5); ctx.moveTo(xc + 5, yc - 5); ctx.lineTo(xc - 5, yc + 5); ctx.stroke();
        }
        res.push({ok:ok, y:yh});
      });
      /* objet AB */
      D.arrow(ctx, X(A[0]), Y(A[1]), X(B[0]), Y(B[1]), D.RED, 4.5, 15);
      D.ball(ctx, X(A[0]), Y(A[1]), 4.5, D.RED);
      D.T(ctx, "B", X(B[0]) - 10, Y(B[1]) + 2, {s:13, w:800, c:D.RED, a:"right", halo:"rgba(255,255,255,.9)"});
      D.T(ctx, "A", X(A[0]) - 10, Y(A[1]), {s:13, w:800, c:D.RED, a:"right", halo:"rgba(255,255,255,.9)"});
      D.T(ctx, "objet", X(A[0]), Y(B[1]) - 17, {s:12, w:800, c:D.RED, halo:"rgba(255,255,255,.9)"});
      /* œil, tourné vers le miroir */
      ctx.save(); ctx.translate(X(E[0]), Y(E[1])); ctx.rotate(Math.atan2(Y(MC) - Y(E[1]), X(0) - X(E[0])) * 0.35); ctx.fillStyle = "#ffffff"; ctx.strokeStyle = D.INK; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-13, 0); ctx.quadraticCurveTo(0, -11, 13, 0); ctx.quadraticCurveTo(0, 11, -13, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = D.INK; ctx.beginPath(); ctx.arc(4, 0, 4.6, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(5.4, -1.5, 1.3, 0, 6.2832); ctx.fill(); ctx.restore();
      D.T(ctx, "œil", X(E[0]), Y(E[1]) - 19 < V.top + 8 ? Y(E[1]) + 19 : Y(E[1]) - 19, {s:12, w:800, c:D.INK, halo:"rgba(255,255,255,.9)"});
      /* cotes : même distance de part et d'autre */
      var d = -st.xo, cy = yBot + 14;
      function cote(x0, x1, txt){ ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(x1, cy); ctx.moveTo(x0, cy - 5); ctx.lineTo(x0, cy + 5); ctx.moveTo(x1, cy - 5); ctx.lineTo(x1, cy + 5); ctx.stroke();
        var mx = (x0 + x1) / 2; ctx.beginPath(); ctx.moveTo(mx - 4, cy + 4); ctx.lineTo(mx, cy - 4); ctx.moveTo(mx, cy + 4); ctx.lineTo(mx + 4, cy - 4); ctx.stroke();
        var tw2 = D.tw(ctx, txt, 12, 800); if (Math.abs(x1 - x0) > tw2 + 6) D.T(ctx, txt, mx, cy + 15, {s:12, w:800, c:D.INK}); else D.T(ctx, txt, x0 < X(0) - 1 ? x0 - 4 : x1 + 4, cy + 15, {s:12, w:800, c:D.INK, a:x0 < X(0) - 1 ? "right" : "left"}); }
      var dTxt = S.fmt(d, demo.on ? 1 : 2) + " m";
      cote(X(-d), X(0), dTxt); cote(X(0), X(d), dTxt);
      /* légende */
      var ly = H - (mob ? 32 : 14), lx = 14;
      function leg(x, y, kind, txt){ D.line(ctx, [[x, y], [x + 20, y]], kind === "inc" ? D.INK : kind === "ref" ? RAYG : PRO, kind === "pro" ? 1.6 : 2.2, kind === "ref" ? [5, 4] : kind === "pro" ? [2, 3] : null);
        return 24 + D.T(ctx, txt, x + 25, y, {s:11, w:700, c:D.MUT, a:"left"}) + 14; }
      var x = lx; x += leg(x, ly, "inc", "rayon incident"); x += leg(x, ly, "ref", "rayon réfléchi"); if (mob){ x = lx; ly += 20; } leg(x, ly, "pro", "prolongement (vers l'image)");
      /* carte du haut */
      /* ce que l'œil voit vraiment de l'image : la partie [vlo ; vhi] (même calcul que le tracé rouge) */
      var full = res[0].ok && res[1].ok, nOk = full ? 2 : vhi > vlo + 0.005 ? 1 : 0;
      var subL = "objet à " + dTxt + " devant · même taille · image virtuelle", subS = "objet à " + dTxt + " devant · même taille", stT0 = nOk === 2 ? "l'œil voit toute l'image" : nOk === 1 ? "l'œil ne voit qu'une partie" : "l'œil ne voit pas l'image", subH = fitR("image à " + dTxt + " derrière", 24, subL, 13, stT0) ? subL : subS;
      if (!mob) D.head(ctx, 10, 10, W - 20, V.ch, "image à " + dTxt + " derrière", subH, {bs:24, ss:13});
      var stTxt = nOk === 2 ? "l'œil voit toute l'image" : nOk === 1 ? (mob ? "l'œil ne voit qu'une partie de l'image" : "l'œil ne voit qu'une partie") : "l'œil ne voit pas l'image", stCol = nOk === 2 ? D.GREEN : nOk === 1 ? "#a85d00" : D.RED;
      if (!mob && fitR("image à " + dTxt + " derrière", 24, subH, 13, stTxt)) D.T(ctx, stTxt, W - 26, 10 + V.ch * (st.hint && !demo.on ? 0.36 : 0.5), {s:13, w:800, a:"right", c:stCol});
      if (!mob && st.hint && !demo.on) D.T(ctx, "glisse l'objet ou l'œil", W - 26, 10 + V.ch * 0.72, {s:11, w:700, a:"right", c:D.MUT});
      if (mob){ D.card(ctx, 10, 10, W - 20, V.ch); D.T(ctx, "image à " + dTxt + " derrière", 26, 10 + 20, {s:20, w:800, a:"left"}); D.T(ctx, "objet à " + dTxt + " devant · même taille", 26, 10 + 42, {s:11.5, w:600, a:"left", c:D.MUT}); D.T(ctx, stTxt, 26, 10 + 60, {s:11.5, w:800, a:"left", c:stCol}); }
      ro.set(0, S.fmt(d, 2) + " m"); ro.set(1, S.fmt(d, 2) + " m (derrière)"); ro.set(2, S.fmt(HO, 1) + " m / " + S.fmt(HO, 1) + " m");
      ro.set(3, nOk === 2 ? "oui, toute l'image" : nOk === 1 ? "en partie (de " + S.fmt(vlo, 2) + " à " + S.fmt(vhi, 2) + " m de haut)" : "non");
      nt.set(nOk === 2 ? "Les rayons réfléchis touchent le miroir à " + S.fmt(res[0].y, 2) + " m (venant de B) et " + S.fmt(res[1].y, 2) + " m (venant de A) de hauteur : l'œil voit toute l'image. Leurs prolongements en gris se croisent en B′ et A′, symétriques de B et A : " + dTxt + " de chaque côté."
        : nOk === 1 ? "L'œil ne voit que la partie de l'image située entre " + S.fmt(vlo, 2) + " et " + S.fmt(vhi, 2) + " m de hauteur (en rouge) : pour les autres points, le rayon qui irait vers l'œil passerait à côté du miroir (zone de vision en vert clair). Rallonge le miroir ou déplace l'œil."
        : "Les rayons qui iraient de l'image à l'œil passent à côté du miroir : l'œil ne voit pas l'image. L'image existe quand même, derrière le miroir.", nOk === 2 ? "" : "warn");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt; var q = track(st.dt); st.xo = q[0]; st.yo = 0.5; len.set(Math.round(q[1] * 100) / 100); }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"p4-c08-deux-miroirs", ch:"c08", tag:"Kaléidoscope",
  titre:"Deux miroirs à angle : combien d'images ?",
  resume:"Deux miroirs vus de dessus, avec un objet en forme de lettre F entre eux : plus l'angle entre eux est petit, plus il y a d'images. N = 360°/θ − 1.",
  but:"Vue de dessus : deux miroirs verticaux réunis par une charnière, un objet en forme de lettre F entre eux. Choisis l'angle θ et compte les images. Glisse le F : le nombre d'images ne change pas. Glisse l'œil, ou touche une image, pour voir le trajet de la lumière qui la fait voir : rayon incident en noir, rayons réfléchis en vert pointillé. Le F est retourné (écrit à l'envers) après un nombre impair de réflexions, remis à l'endroit après un nombre pair.",
  aRetenir:"Pour deux miroirs plans faisant un angle θ avec 360°/θ entier pair, il se forme N = 360°/θ − 1 images, quelle que soit la position de l'objet. θ = 90° : 3 images ; 60° : 5 ; 45° : 7. Parallèles (θ → 0) : une infinité d'images. À θ = 180° (un seul miroir plan) : 1 image.",
  piege:"Chaque image est l'image d'une image : elle est obtenue par réflexions successives. Si 360°/θ est impair (120°, 72°…), le nombre d'images dépend de la position de l'objet. Les images « de rang élevé » sont retournées ou non : une réflexion inverse la gauche et la droite (le F est écrit à l'envers), deux la rétablissent. Toutes les images et l'objet sont sur un même cercle centré sur l'arête des miroirs. Le schéma montre où se trouvent les images, derrière les miroirs ; l'œil les voit dans les miroirs.",
  build:function(k,S){
    var D = LABC, c = k.canvas(470, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(580, Math.round(w * 1.36)) : Math.round(w * 0.92); });
    var th = k.select("Angle θ entre les miroirs", [[180,"180° (un seul miroir)"],[90,"90°"],[60,"60°"],[45,"45°"],[36,"36°"],[30,"30°"]], 90, function(){ demo.stop(); });
    var demo = D.demo(k, function(){ st.di = 0; st.dt = 0; th.set(90); });
    var ro = k.readouts(["Angle θ", "Images comptées", "360°/θ − 1"]);
    var nt = k.note("", "");
    var st = {r:0.72, af:0.5, ta:90, er:0.9, ea:0.5, T:0, drag:null, di:0, dt:0, hi:0, ht:0, pick:false, hint:true}, SEQ = [90, 60, 45, 36, 30, 180], LM = 1.08, geo = null;
    var ODD = "#1a5fa8", EVEN = "#b4530a", RAYG = "#0f8a5c";
    function view(){
      var W = c.W, H = c.H, mob = W < 460, top = 10 + (mob ? 62 : 60) + 6, bot = mob ? 62 : 32, sc = Math.min((W - 20) / 2.0, (H - top - bot) / 2.06);
      return {W:W, H:H, mob:mob, top:top, bot:bot, sc:sc, cx:W / 2, cy:top + (H - top - bot) * 0.49};
    }
    function phi(T){ return -Math.PI / 2 - T / 2 * D2R; }
    /* plan des miroirs (u, v) → écran ; miroir 1 le long de u, miroir 2 à l'angle T, ouverture vers le bas */
    function P(V, u, v, T){ var f = phi(T), cf = Math.cos(f), sf = Math.sin(f); return [V.cx + (u * cf - v * sf) * V.sc, V.cy - (u * sf + v * cf) * V.sc]; }
    function unP(V, x, y, T){ var f = -phi(T), X = (x - V.cx) / V.sc, Y = (V.cy - y) / V.sc; return [X * Math.cos(f) - Y * Math.sin(f), X * Math.sin(f) + Y * Math.cos(f)]; }
    function polar(V, x, y, T){ var q = unP(V, x, y, T); return [Math.hypot(q[0], q[1]), Math.atan2(q[1], q[0])]; }
    c.pointer(function(type, p){
      var V = view(), T = st.ta;
      if (!geo) return;
      function near(q, r){ return q && Math.hypot(p.x - q[0], p.y - q[1]) < r; }
      if (type === "move"){ c.cv.style.cursor = near(geo.o, 26) || near(geo.e, 26) ? "grab" : geo.imgs.some(function(q){ return near(q.s, 18); }) ? "pointer" : "default"; return; }
      if (type === "down"){ demo.stop(); st.hint = false;
        if (near(geo.o, 26)) st.drag = "o"; else if (near(geo.e, 26)) st.drag = "e";
        else { var hitI = -1; geo.imgs.forEach(function(q, j){ if (near(q.s, 18)) hitI = j; }); if (hitI >= 0){ st.hi = hitI; st.pick = true; st.ht = 0; render(); } return; } }
      if ((type === "down" || type === "drag") && st.drag){ var pr = polar(V, p.x, p.y, T), Tr = T * D2R, ang = pr[1];
        if (ang < -Math.PI / 2) ang += 2 * Math.PI;
        if (st.drag === "o"){ st.af = D.clamp(ang / Tr, 0.1, 0.9); st.r = D.clamp(pr[0], 0.25, 0.86); }
        else { st.ea = D.clamp(ang / Tr, 0.08, 0.92); st.er = D.clamp(pr[0], 0.4, 0.98); }
        render(); }
      if (type === "up") st.drag = null;
    });
    /* objet en forme de F : jambage selon A, barres selon B (vecteurs écran unitaires). Le passage plan → écran retourne l'axe vertical : on passe −b pour que l'objet soit un F lisible ; une réflexion l'écrit à l'envers */
    function glyphF(ctx, x, y, A, B, s, col, ring, rw){
      var h = 24 * s, cx = x - B[0] * h * 0.2, cy = y - B[1] * h * 0.2;
      function pt(u, v){ return [cx + A[0] * u * h + B[0] * v * h, cy + A[1] * u * h + B[1] * v * h]; }
      if (ring){ ctx.strokeStyle = ring; ctx.lineWidth = rw || 1.5; ctx.beginPath(); ctx.arc(x, y, 18 * s, 0, 6.2832); ctx.stroke(); }
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3.6 * s; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
      var p0 = pt(-0.5, 0), p1 = pt(0.5, 0), p2 = pt(0.5, 0.55), p3 = pt(0.02, 0), p4 = pt(0.02, 0.42);
      ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.moveTo(p3[0], p3[1]); ctx.lineTo(p4[0], p4[1]); ctx.stroke(); ctx.restore();
    }
    function unit(v){ var l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; }
    function eye(ctx, x, y, ang){ ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = "#ffffff"; ctx.strokeStyle = D.INK; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.quadraticCurveTo(0, -10, 12, 0); ctx.quadraticCurveTo(0, 10, -12, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = D.INK; ctx.beginPath(); ctx.arc(3.5, 0, 4.2, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(4.8, -1.4, 1.2, 0, 6.2832); ctx.fill(); ctx.restore(); }
    /* trajet réel de la lumière pour une image : de l'œil vers l'image, on « déplie » les réflexions */
    function rayPath(q, E, O, T){
      var Tr = T * D2R, chain = [], cur = q; while (cur && cur.par){ chain.push(cur); cur = cur.par; }
      var pts = [E], from = E;
      for (var j = 0; j < chain.length; j++){
        var I = chain[j], m = I.last, n = m === 0 ? [0, 1] : [Math.sin(Tr), -Math.cos(Tr)], dm = m === 0 ? [1, 0] : [Math.cos(Tr), Math.sin(Tr)];
        var dx = I.p[0] - from[0], dy = I.p[1] - from[1], den = dx * n[0] + dy * n[1]; if (Math.abs(den) < 1e-9) return null;
        var s = -(from[0] * n[0] + from[1] * n[1]) / den; if (s <= 1e-6 || s >= 1) return null;
        var Pm = [from[0] + s * dx, from[1] + s * dy], along = Pm[0] * dm[0] + Pm[1] * dm[1]; if (along < 0.02 || along > LM) return null;
        pts.push(Pm); from = Pm;
      }
      pts.push(O); return pts.reverse();   /* objet → miroirs → œil */
    }
    function render(){
      var ctx = c.ctx, V = view(), W = V.W, H = V.H, T = st.ta, Tr = T * D2R, i;
      var oa = st.af * Tr, ox = st.r * Math.cos(oa), oy = st.r * Math.sin(oa), raw = mirrorImages(T, ox, oy), imgs = [], settled = st.ta === +th.value;
      var tol = 0.05 * st.r; raw.forEach(function(q){ if (Math.hypot(q.p[0] - ox, q.p[1] - oy) < tol) return; if (!imgs.some(function(z){ return Math.hypot(z.p[0] - q.p[0], z.p[1] - q.p[1]) < tol; })) imgs.push(q); });
      var Nf = 360 / +th.value - 1, f = phi(T), s = D.clamp(Math.sqrt(5 / (imgs.length + 2)), 0.62, 1.05) * Math.min(1.45, V.sc / 125);
      function rot(v){ return [v[0] * Math.cos(f) - v[1] * Math.sin(f), -(v[0] * Math.sin(f) + v[1] * Math.cos(f))]; }
      c.clear(); D.bg(ctx, W, H, 22);
      var O = P(V, 0, 0, T);
      /* espace réel (entre les miroirs) légèrement teinté */
      ctx.fillStyle = "rgba(255,248,232,.85)"; ctx.beginPath(); ctx.moveTo(O[0], O[1]); for (i = 0; i <= 30; i++){ var qa = P(V, LM * Math.cos(Tr * i / 30), LM * Math.sin(Tr * i / 30), T); ctx.lineTo(qa[0], qa[1]); } ctx.closePath(); ctx.fill();
      /* cercle des images */
      ctx.strokeStyle = "rgba(95,107,122,.55)"; ctx.lineWidth = 1.2; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(O[0], O[1], st.r * V.sc, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]);
      /* images */
      geo = {imgs:[], o:null, e:null};
      if (st.hi >= imgs.length) st.hi = 0;
      imgs.forEach(function(q, n){ var sp = P(V, q.p[0], q.p[1], T), col = q.n % 2 ? ODD : EVEN;
        var bq = unit(rot(q.b)); glyphF(ctx, sp[0], sp[1], unit(rot(q.a)), [-bq[0], -bq[1]], s, col, col, n === st.hi && settled ? 3 : 1.5);
        var rr = Math.hypot(q.p[0], q.p[1]) || 1, e = P(V, q.p[0] / rr * (st.r + 0.2), q.p[1] / rr * (st.r + 0.2), T);
        D.T(ctx, String(q.n), e[0], e[1] + 0.5, {s:13, w:800, c:col, halo:"rgba(255,255,255,.9)"});
        geo.imgs.push({s:sp, q:q}); });
      /* miroirs : face réfléchissante vers l'intérieur, hachures au dos */
      [0, Tr].forEach(function(am, j){
        var A = P(V, 0, 0, T), B = P(V, LM * Math.cos(am), LM * Math.sin(am), T), nIn = j === 0 ? [0, 1] : [Math.sin(Tr), -Math.cos(Tr)];
        var back = rot([-nIn[0], -nIn[1]]), bl = Math.hypot(back[0], back[1]) || 1, bx = back[0] / bl, by = back[1] / bl, L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L;
        ctx.strokeStyle = "rgba(19,35,58,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); for (var q = 8; q < L; q += 8){ var px = A[0] + ux * q, py = A[1] + uy * q; ctx.moveTo(px + bx * 2, py + by * 2); ctx.lineTo(px + bx * 9 - ux * 5, py + by * 9 - uy * 5); } ctx.stroke();
        ctx.lineCap = "round"; ctx.strokeStyle = "#5a6b80"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
        ctx.strokeStyle = "#dfe8f2"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(A[0] - bx * 1.2, A[1] - by * 1.2); ctx.lineTo(B[0] - bx * 1.2, B[1] - by * 1.2); ctx.stroke(); ctx.lineCap = "butt";
      });
      D.ball(ctx, O[0], O[1], 5, "#3a4656");
      /* angle θ */
      if (T < 179){ ctx.strokeStyle = D.ORANGE; ctx.lineWidth = 2; ctx.beginPath(); for (i = 0; i <= 24; i++){ var qq = P(V, 0.16 * Math.cos(Tr * i / 24), 0.16 * Math.sin(Tr * i / 24), T); if (i) ctx.lineTo(qq[0], qq[1]); else ctx.moveTo(qq[0], qq[1]); } ctx.stroke();
        var ql = P(V, 0.29 * Math.cos(Tr / 2), 0.29 * Math.sin(Tr / 2), T); D.T(ctx, "θ = " + Math.round(T) + "°", ql[0], ql[1], {s:13, w:800, c:"#a85d00", halo:"rgba(255,248,232,.95)"}); }
      /* objet et œil */
      var oS = P(V, ox, oy, T), fo = rot([-0.98, 0.2]), fl = Math.hypot(fo[0], fo[1]);
      var eu = st.er * Math.cos(st.ea * Tr), ev = st.er * Math.sin(st.ea * Tr), eS = P(V, eu, ev, T);
      /* trajet de la lumière pour l'image choisie */
      var sel = imgs[st.hi], path = sel && settled ? rayPath(sel, [eu, ev], [ox, oy], T) : null;
      if (!path && !st.pick && settled && imgs.length > 1) st.ht = Math.max(st.ht, 2.1);
      var bo = unit(rot([-0.98, 0.2])); glyphF(ctx, oS[0], oS[1], unit(rot([0.2, 0.98])), [-bo[0], -bo[1]], s, D.INK, "#c9a26a", 1.5); geo.o = oS;
      if (path){
        var sp2 = path.map(function(q){ return P(V, q[0], q[1], T); }), Isc = P(V, sel.p[0], sel.p[1], T), last = sp2[sp2.length - 2];
        var d0 = unit([sp2[1][0] - sp2[0][0], sp2[1][1] - sp2[0][1]]), st0 = [sp2[0][0] + d0[0] * 18 * s, sp2[0][1] + d0[1] * 18 * s];
        var dI = unit([Isc[0] - last[0], Isc[1] - last[1]]);
        D.line(ctx, [last, [Isc[0] - dI[0] * 18 * s, Isc[1] - dI[1] * 18 * s]], "rgba(95,107,122,.95)", 2, [5, 4]);
        D.arrow(ctx, st0[0], st0[1], sp2[1][0], sp2[1][1], D.INK, 2.4, 10);
        for (i = 1; i < sp2.length - 1; i++){ var en = sp2[i + 1]; if (i === sp2.length - 2){ var de = unit([en[0] - sp2[i][0], en[1] - sp2[i][1]]); en = [en[0] - de[0] * 13, en[1] - de[1] * 13]; } D.arrow(ctx, sp2[i][0], sp2[i][1], en[0], en[1], RAYG, 2.4, 10, [7, 5]); }
        var u = (st.T * 0.45) % 1; var pp = D.along(sp2, u); D.glow(ctx, pp[0], pp[1], 9, "#ffd27a", 0.9);
      }
      var oe = Math.atan2(O[1] - eS[1], O[0] - eS[0]); eye(ctx, eS[0], eS[1], oe); geo.e = eS;
      D.T(ctx, "objet", oS[0] + 18 * s + 6, oS[1] + 18 * s, {s:12, w:800, c:"#8a4a10", a:"left", halo:"rgba(255,248,232,.95)"});
      D.T(ctx, "œil", eS[0], eS[1] + 18, {s:12, w:800, c:D.INK, halo:"rgba(255,255,255,.9)"});
      /* carte : le nombre d'images en grand */
      var N = Nf, cnt = settled && Math.abs(Math.round(N) - N) < 1e-9 ? N : imgs.length, ch = V.mob ? 62 : 60;
      if (settled) D.head(ctx, 10, 10, W - 20, ch, cnt + (cnt > 1 ? " images" : " image"), "N = 360° / " + th.value + "° − 1 = " + S.fmt(N, 0), {bs:V.mob ? 22 : 24});
      else D.head(ctx, 10, 10, W - 20, ch, "θ = " + Math.round(T) + "°", "les miroirs tournent autour de la charnière", {bs:V.mob ? 22 : 24});
      var hintOn = st.hint && !demo.on;
      if (path) D.T(ctx, "trajet vers l'image " + sel.n + (V.mob ? "" : sel.n > 1 ? " (" + sel.n + " réflexions)" : " (1 réflexion)"), W - 24, 10 + (hintOn ? ch * 0.36 : ch / 2), {s:V.mob ? 11 : 12, w:800, a:"right", c:sel.n % 2 ? ODD : EVEN});
      if (hintOn) D.T(ctx, V.mob ? "glisse le F ou l'œil" : "glisse le F ou l'œil · touche une image", W - 24, 10 + ch * 0.7, {s:11, w:700, a:"right", c:D.MUT});
      /* légende */
      var ly = H - (V.mob ? 46 : 16), lx = 14;
      function leg(x, y, kind, txt){ if (kind === "dot1" || kind === "dot2"){ ctx.fillStyle = kind === "dot1" ? ODD : EVEN; ctx.beginPath(); ctx.arc(x + 9, y, 5, 0, 6.2832); ctx.fill(); }
        else D.line(ctx, [[x, y], [x + 18, y]], kind === "inc" ? D.INK : kind === "ref" ? RAYG : "rgba(95,107,122,.9)", kind === "pro" ? 1.4 : 2.2, kind === "ref" ? [5, 4] : kind === "pro" ? [2, 3] : null);
        return 22 + D.T(ctx, txt, x + 23, y, {s:11, w:700, c:D.MUT, a:"left"}) + 12; }
      var x = lx; x += leg(x, ly, "inc", "incident"); x += leg(x, ly, "ref", "réfléchi"); x += leg(x, ly, "pro", "prolongement");
      if (V.mob){ x = lx; ly += 22; }
      x += leg(x, ly, "dot1", "impair : inversée"); leg(x, ly, "dot2", "pair : rétablie");
      ro.set(0, th.value + " °"); ro.set(1, N + " image" + (N > 1 ? "s" : "")); ro.set(2, S.fmt(N, 0));
      nt.set(settled && cnt === N ? "Le nombre d'images (" + cnt + ") est bien 360°/" + th.value + "° − 1 = " + N + ". Déplace le F : il ne change pas. Les images sont toutes sur le cercle pointillé." + (path ? " La lumière qui fait voir l'image " + sel.n + " s'est réfléchie " + sel.n + " fois avant d'arriver à l'œil." : sel ? " Depuis cette position, l'œil ne voit pas l'image " + sel.n + " : déplace l'œil." : "") : "Les miroirs tournent sur leur charnière : compte les images quand ils s'arrêtent.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.ht += dt;
      if (demo.on){ st.dt += dt; if (st.dt > 5.2){ st.dt = 0; st.di = (st.di + 1) % SEQ.length; th.set(SEQ[st.di]); }
        st.af = 0.5 + 0.14 * Math.sin(st.T * 0.5); }
      if (!st.pick && st.ht > 2.2){ st.ht = 0; st.hi++; }
      var tg = +th.value; if (Math.abs(st.ta - tg) > 0.05){ st.ta += (tg - st.ta) * Math.min(1, dt * 5); if (Math.abs(st.ta - tg) < 0.25) st.ta = tg; }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"p4-c08-se-voir-entier", ch:"c08", tag:"Pour aller plus loin",
  titre:"Se voir en entier : quelle taille de miroir ?",
  resume:"Pour se voir de la tête aux pieds, il suffit d'un miroir de la moitié de sa taille, quelle que soit la distance.",
  but:"Règle la taille du miroir et la hauteur de son bord bas (glisse ses deux bords). Les parties de ton corps visibles sont en vert. Recule ou avance (glisse la personne) : rien ne change !",
  aRetenir:"Pour voir tout son corps, la hauteur du miroir doit être au moins la moitié de la taille de la personne, et son bord bas doit être à au plus la moitié de la hauteur des yeux. La distance au miroir n'intervient pas : l'image s'éloigne en même temps que toi.",
  piege:"Beaucoup pensent qu'en reculant, on voit plus de son corps. Faux : la partie visible ne dépend pas de la distance (la taille apparente de l'image diminue, mais la portion de corps vue est la même).",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.58, 0.8), st = {hint:true}, G0 = {};
    var hp = k.slider("Ta taille", 1.4, 2, 0.05, 1.7, "m");
    var hm = k.slider("Hauteur du miroir", 0.2, 1.8, 0.05, 0.6, "m");
    var bm = k.slider("Bord bas du miroir (au-dessus du sol)", 0, 1.2, 0.05, 0.6, "m");
    var dist = k.slider("Distance au miroir", 0.5, 4, 0.1, 1.5, "m");
    var ro = k.readouts(["Parties visibles (hauteurs)", "Miroir minimal", "Bord bas maximal"]);
    var nt = k.note("", "");
    var q5 = function(v){ return Math.round(v / 0.05) * 0.05; };
    PX.drag(k, c, function(){ return [
      {x:G0.mx, y:G0.yTop, r:9, set:function(px, py){ st.hint = false; var top = (G0.y0 - py) / G0.sc; hm.set(Math.max(0.2, Math.min(1.8, q5(top - bm.value)))); }},
      {x:G0.mx, y:G0.yBot, r:9, set:function(px, py){ st.hint = false; var top = bm.value + hm.value, b = Math.max(0, Math.min(1.2, q5((G0.y0 - py) / G0.sc))); var nb = Math.min(b, top - 0.2); bm.set(nb); hm.set(Math.max(0.2, Math.min(1.8, q5(top - nb)))); }},
      {x:G0.px, y:G0.y0 - hp.value * G0.sc * 0.5, r:22, set:function(px){ st.hint = false; dist.set(Math.max(0.5, Math.min(4, Math.round((G0.mx - px) / G0.sc * 10) / 10))); }}
    ]; });
    k.draw(function(){
      var Hp = hp.value, ye = Hp - 0.1, Hm = hm.value, b = bm.value, d = dist.value, top = b + Hm, ph = PX.phone(c);
      var sc = Math.min((c.W - 40) / 5.4, (c.H - 34) / 2.15), y0 = c.H - 18, mx = 24 + 4.6 * sc, X = function(x){ return mx + x * sc; }, Y = function(y){ return y0 - y * sc; };
      G0.sc = sc; G0.y0 = y0; G0.mx = mx; G0.yTop = Y(top); G0.yBot = Y(b); G0.px = X(-d);
      c.clear(); var ctx = c.ctx;
      PX.bg(c, "#f4efe8", "#e9e2d8"); ctx.fillStyle = "#c9b9a2"; ctx.fillRect(0, y0, c.W, c.H - y0);
      ctx.fillStyle = "rgba(15,27,45,.07)"; ctx.fillRect(mx, 0, c.W - mx, y0);
      /* miroir */
      ctx.fillStyle = PX.lin(c, mx - 7, 0, mx + 7, 0, [[0, "#cfe3f2"], [0.5, "#f4fbff"], [1, "#a9c4d8"]]); ctx.fillRect(mx - 5, Y(top), 10, Y(b) - Y(top));
      ctx.strokeStyle = "#5a4a38"; ctx.lineWidth = 2.5; ctx.strokeRect(mx - 5, Y(top), 10, Y(b) - Y(top));
      S.draw.label(c, "miroir " + S.fmt(Hm, 2) + " m", mx + 8, Y(top) - 12, {color:"#5a4a38", align:"left", size:11});
      var lo = Math.max(0, 2 * b - ye), hi = Math.min(Hp, 2 * top - ye), vis = hi > lo, xp = X(-d);
      /* rayons œil → miroir → pieds / tête */
      [[0, "pieds"], [Hp, "tête"]].forEach(function(q){
        var ym = (q[0] + ye) / 2, inM = ym >= b - 1e-9 && ym <= top + 1e-9, col = inM ? P.amber : "#a3adba";
        S.draw.line(c, xp + 4, Y(ye), mx, Y(ym), col, 1.8, inM ? null : [4, 4]);
        if (inM) S.draw.line(c, mx, Y(ym), xp, Y(q[0]), col, 1.8);
        else S.draw.line(c, mx, Y(ym), mx + Math.min(60, c.W - mx - 4), Y(ym) + (Y(q[0]) - Y(ye)) * 0.0 - (Y(ye) - Y(ym)) * 0.5, "rgba(163,173,186,.6)", 1.3, [3, 3]);
        if (inM) S.draw.line(c, mx, Y(ym), mx + Math.min(70, c.W - mx - 6), Y(ym) + (Y(ym) - Y(q[0])) * 0.25 * 0, "rgba(244,170,40,.0)", 1);
      });
      /* personne */
      var h = Hp * sc;
      PX.person(c, xp, y0, h, {col:P.acc, armX:5, armY:-50});
      S.draw.line(c, xp + 12 * (h / 100) + 6, Y(lo), xp + 12 * (h / 100) + 6, Y(Hp), "rgba(160,170,185,.7)", 5);
      if (vis) S.draw.line(c, xp + 12 * (h / 100) + 6, Y(lo), xp + 12 * (h / 100) + 6, Y(hi), P.green, 5);
      S.draw.dot(c, xp + 3, Y(ye), 3.4, "#fff");
      S.draw.label(c, "d = " + S.fmt(d, 1) + " m", (xp + mx) / 2, y0 - 6 - 0, {color:P.grey, size:11});
      S.draw.line(c, xp, y0 + 8, mx, y0 + 8, "#8a95a3", 1.2);
      if (vis) S.draw.label(c, "tu vois : " + S.fmt(lo, 2) + " à " + S.fmt(hi, 2) + " m", xp - 6, Y(Hp) - 14, {color:P.green, align:"left", size:ph ? 10.5 : 11.5});
      PX.grip(c, mx, Y(top), "#5a4a38", st.hint ? "tire" : null, 6); PX.grip(c, mx, Y(b), "#5a4a38", null, 6);
      var full = lo <= 1e-9 && hi >= Hp - 1e-9;
      if (full) S.draw.label(c, "tu te vois en entier", c.W / 2, 16, {color:P.green, size:12.5});
      ro.set(0, vis ? S.fmt(lo, 2) + " m à " + S.fmt(hi, 2) + " m (sur " + S.fmt(Hp, 2) + " m)" : "rien"); ro.set(1, S.fmt(Hp / 2, 2) + " m"); ro.set(2, S.fmt(ye / 2, 2) + " m");
      nt.set(full ? "Tu te vois en entier. La distance (" + S.fmt(d, 1) + " m) ne change pas ce résultat." : vis ? "Tu ne te vois pas en entier : il manque " + (lo > 1e-9 ? "le bas du corps (jusqu'à " + S.fmt(lo, 2) + " m) " : "") + (hi < Hp - 1e-9 ? "le haut du corps (au-dessus de " + S.fmt(hi, 2) + " m)" : "") + ". Agrandis le miroir ou baisse son bord." : "Le miroir est trop haut ou trop bas : tu ne vois rien de ton corps.", full ? "" : "warn");
    });
  }
});
})();
