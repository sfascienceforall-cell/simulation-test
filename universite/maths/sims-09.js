/* aides de dessin (vague 7) */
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
/* MC69 : aides de dessin des chapitres 6, 8 et 9 de maths BA1 (vague 7, 28/12/2026) : textes avec vrais exposants, formules (fractions, racines, matrices), repère à échelle égale, étiquettes qui évitent les traits, démo ; même bloc dans les trois fichiers, le premier chargé sert */
window.MC69 = window.MC69 || (function(){
  var M = {}, D = M.D = Object.create(window.LABC), PI = Math.PI, MIN = 12.5;
  M.BL = "#1f4b9e"; M.GR = "#24775a"; M.RD = "#c0321d"; M.AM = "#b45309"; M.VI = "#6236c4"; M.INK = D.INK; M.MUT = D.MUT;
  /* ---- textes : « x^{10} », « f_{0} », « eˣ » et « 10⁻³ » : exposants et indices dessinés avec les vrais chiffres de la police ---- */
  var UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", DN = "₀₁₂₃₄₅₆₇₈₉", KS = [1, 0.72, 0.72], KY = [0, 0.27, -0.38], PC = {}, NC = 0;
  function up(s){ return s.replace(/./g, function(c){ return c === "⁻" ? "−" : c === "⁺" ? "+" : c === "ˣ" ? "x" : c === "ⁿ" ? "n" : UP.indexOf(c); }); }
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ˣⁿ]+)|([₀₁₂₃₄₅₆₇₈₉]+)/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : m[2] != null ? [m[2], 2] : m[3] != null ? [up(m[3]), 2] : [m[4].replace(/./g, function(c){ return DN.indexOf(c); }), 1]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++NC > 4000){ PC = {}; NC = 0; } return (PC[t] = out); }
  D.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = D.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width + (p[1] ? s * 0.03 : 0); }); ctx.font = f0; return v; };
  D.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 14, w = o.w || 700, P = parts(t), tw = D.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = D.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width + (p[1] ? s * 0.03 : 0); }); }
    if (o.halo) D.raw(ctx, function(){ ctx.lineWidth = o.hw || 4; ctx.strokeStyle = o.halo; pass(1); }); if (o.raw) D.raw(ctx, function(){ ctx.fillStyle = o.c; pass(0); }); else { ctx.fillStyle = o.c || D.INK; pass(0); } ctx.restore(); return tw; };
  D.tagW = function(ctx, t, o){ o = o || {}; return D.tw(ctx, t, o.s || 13, o.w || 800) + 16; };
  D.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = D.tagW(ctx, t, o), h = s + 10, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, nk = D.dk(ctx) && !o.bg;
    D.raw(ctx, function(){ D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = nk ? D.N.tag : o.bg || "rgba(255,255,255,.95)"; ctx.fill(); }); ctx.strokeStyle = nk && !o.stroke ? D.N.edge : o.stroke || "rgba(15,27,45,.14)"; ctx.lineWidth = 1.2; D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.stroke();
    D.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:o.w || 800, c:o.c || D.INK, a:"left"}); return w; };
  M.halo = function(ctx){ return D.dk(ctx) ? D.N.card : "#ffffff"; };
  M.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (D.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  /* texte qui choisit sa version courte d'après la largeur mesurée, puis rétrécit ; renvoie sa largeur */
  /* « √5 » et « √(4² + 3²) » : racines dessinées avec leur barre, partout où un texte en contient */
  M.rad = function(t){ var out = [], i = 0, b = "", q, j, d, m; while (i < t.length){ if (t.charAt(i) !== "√"){ b += t.charAt(i++); continue; } if (b){ out.push(b); b = ""; } i++; if (t.charAt(i) === "("){ d = 1; j = i + 1; while (j < t.length && d > 0){ if (t.charAt(j) === "(") d++; if (t.charAt(j) === ")") d--; j++; } q = t.slice(i + 1, j - 1); i = j; } else { m = /^\d+(,\d+)?|^./.exec(t.slice(i)); q = m ? m[0] : ""; i += q.length; } out.push({r:[q]}); } if (b) out.push(b); return out; };
  M.wd = function(ctx, t, s, w){ return t.indexOf("√") < 0 ? D.tw(ctx, t, s, w) : M.lay(ctx, t, s, w).w; };
  M.txt = function(ctx, L, x, y, s, mw, o){ o = o || {}; var w = o.w || 800, t, i, q; L = Array.isArray(L) ? L : [L]; for (i = 0; i < L.length; i++) if (M.wd(ctx, L[i], Math.max(MIN, s - 1.5), w) <= mw) break; t = L[Math.min(i, L.length - 1)]; while (s > MIN && M.wd(ctx, t, s, w) > mw) s -= 0.5;
    if (t.indexOf("√") < 0) return D.T(ctx, t, x, y, {s:s, w:w, c:o.c, a:o.a, halo:o.halo, hw:o.hw}); q = M.lay(ctx, t, s, w); q.f(o.a === "left" ? x : o.a === "right" ? x - q.w : x - q.w / 2, y, o.c || D.INK, o.halo); return q.w; };
  /* ---- formules : liste de « texte », {t, c} texte coloré, {n, d} fraction, {r, i} racine, {l} limite, {hl, c} encadré teinté ---- */
  function arr(L){ return Array.isArray(L) ? L : [L]; }
  function atom(ctx, it, s, w){
    if (typeof it === "string") it = {t:it};
    if (it.t != null && it.t.indexOf("√") >= 0){ var QR = M.lay(ctx, M.rad(it.t).map(function(z){ return typeof z === "string" ? {t:z, k:it.k} : z; }), s, w); return {w:QR.w, u:QR.u, d:QR.d, f:function(x, y, c, h){ QR.f(x, y, it.c || c, h); }}; }
    if (it.t != null){ var q = it.k ? s * it.k : s, tw = D.tw(ctx, it.t, q, w); return {w:tw, u:q * (/\^\{|[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]/.test(it.t) ? 0.72 : 0.5), d:q * 0.42, f:function(x, y, c, h){ D.T(ctx, it.t, x, y, {s:q, w:w, a:"left", c:it.c || c, halo:h}); }}; }
    if (it.n){ var ss = Math.max(MIN, s * 0.8), A = M.lay(ctx, it.n, ss, w), B = M.lay(ctx, it.d, ss, w), W = Math.max(A.w, B.w) + s * 0.3, g = s * 0.14;
      return {w:W + s * 0.12, u:A.u + A.d + g, d:B.u + B.d + g, f:function(x, y, c, h){ A.f(x + s * 0.06 + (W - A.w) / 2, y - g - A.d, it.c || c, h); B.f(x + s * 0.06 + (W - B.w) / 2, y + g + B.u, it.c || c, h); if (h) D.raw(ctx, function(){ D.line(ctx, [[x + s * 0.06, y], [x + s * 0.06 + W, y]], h, 5); }); D.line(ctx, [[x + s * 0.06, y], [x + s * 0.06 + W, y]], it.c || c || D.INK, Math.max(1.4, s * 0.075)); }}; }
    if (it.r){ var R = M.lay(ctx, it.r, s, w), k = s * 0.5 + (it.i ? s * 0.12 : 0), tp = R.u + s * 0.1; return {w:k + R.w + s * 0.12, u:tp + s * 0.05, d:Math.max(R.d, s * 0.4), f:function(x, y, c, h){ var P = [[x + k - s * 0.46, y + s * 0.08], [x + k - s * 0.34, y - s * 0.02], [x + k - s * 0.2, y + s * 0.42], [x + k - s * 0.02, y - tp], [x + k + R.w + s * 0.08, y - tp]]; if (h) D.raw(ctx, function(){ D.line(ctx, P, h, 5); }); R.f(x + k + s * 0.02, y, it.c || c, h); D.line(ctx, P, it.c || c || D.INK, Math.max(1.4, s * 0.075)); if (it.i) D.T(ctx, it.i, x + s * 0.02, y - s * 0.3, {s:s * 0.58, w:w, a:"left", c:it.c || c}); }}; }
    if (it.l){ var sl = Math.max(MIN, s * 0.6), a = D.tw(ctx, "lim", s, w), b = D.tw(ctx, it.l, sl, w), z = Math.max(a, b); return {w:z + s * 0.3, u:s * 0.5, d:s * 0.42 + sl * 0.95, f:function(x, y, c, h){ D.T(ctx, "lim", x + z / 2, y, {s:s, w:w, c:it.c || c, halo:h}); D.T(ctx, it.l, x + z / 2, y + s * 0.42 + sl * 0.45, {s:sl, w:w, c:it.c || c, halo:h}); }}; }
    /* intégrale dessinée : {I:1, a:"a", b:"b"} (bornes facultatives) */
    if (it.I){ var sb = Math.max(12, s * 0.62), wb = Math.max(it.a != null ? D.tw(ctx, it.a, sb, w) : 0, it.b != null ? D.tw(ctx, it.b, sb, w) + s * 0.16 : 0), bn = it.a != null || it.b != null; return {w:s * 0.62 + wb + s * 0.12, u:s * (bn ? 0.92 : 0.8), d:s * (bn ? 0.92 : 0.8), f:function(x, y, c, h){ var X0 = x + s * 0.3, z = s * 0.82; function tr(col, lw){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(X0 + s * 0.3, y - z * 0.86); ctx.bezierCurveTo(X0 + s * 0.24, y - z * 1.06, X0 + s * 0.08, y - z * 1.02, X0 + s * 0.05, y - z * 0.6); ctx.lineTo(X0 - s * 0.05, y + z * 0.6); ctx.bezierCurveTo(X0 - s * 0.08, y + z * 1.02, X0 - s * 0.24, y + z * 1.06, X0 - s * 0.3, y + z * 0.86); ctx.stroke(); ctx.restore(); }
      if (h) D.raw(ctx, function(){ tr(h, 6); }); tr(it.c || c || D.INK, Math.max(1.6, s * 0.1)); if (it.b != null) D.T(ctx, it.b, x + s * 0.66, y - s * 0.62, {s:sb, w:w, a:"left", c:it.bc || it.c || c, halo:h}); if (it.a != null) D.T(ctx, it.a, x + s * 0.48, y + s * 0.66, {s:sb, w:w, a:"left", c:it.ac || it.c || c, halo:h}); }}; }
    if (it.hl){ var H = M.lay(ctx, it.hl, s, w), p = s * 0.13; return {w:H.w + 2 * p, u:H.u + 3, d:H.d + 3, f:function(x, y, c){ var on = it.on; if (on){ D.raw(ctx, function(){ D.rr(ctx, x, y - s * 0.66, H.w + 2 * p, s * 1.3, 5); ctx.fillStyle = D.rgba(it.c, D.dk(ctx) ? 0.55 : 0.16); ctx.fill(); }); ctx.strokeStyle = it.c; ctx.lineWidth = 1.6; D.rr(ctx, x, y - s * 0.66, H.w + 2 * p, s * 1.3, 5); ctx.stroke(); } H.f(x + p, y, D.dk(ctx) && on ? "#0f1b2d" : it.c); }}; }
    /* matrice entre crochets : {m:[[…],[…]], sep: colonne avant laquelle on trace la barre du système augmenté} */
    if (it.m){ var Q = it.m.map(function(r){ return r.map(function(z){ return M.lay(ctx, z, s, w); }); }), n = Q[0].length, cw = [], rh = 0, gp = it.g || s * 0.62, br = s * 0.26, pd = s * 0.24, i, j, WT = 0;
      for (j = 0; j < n; j++){ cw[j] = it.cw || 0; for (i = 0; i < Q.length; i++){ cw[j] = Math.max(cw[j], Q[i][j].w); rh = Math.max(rh, Q[i][j].u + Q[i][j].d + s * 0.26); } WT += cw[j] + (j ? gp : 0) + (it.sep === j ? s * 0.4 : 0); } var HT = rh * Q.length;
      return {w:WT + 2 * (br + pd) + s * 0.08, u:HT / 2 + 1, d:HT / 2 + 1, f:function(x, y, c, h){ var cl = it.c || c || D.INK, T = y - HT / 2, B = y + HT / 2, x0 = x + s * 0.04, x1 = x0 + WT + 2 * (br + pd), lw = Math.max(1.5, s * 0.1);
        D.line(ctx, [[x0 + br, T], [x0, T], [x0, B], [x0 + br, B]], cl, lw); D.line(ctx, [[x1 - br, T], [x1, T], [x1, B], [x1 - br, B]], cl, lw); var X = x0 + br + pd; for (j = 0; j < n; j++){ if (j) X += gp; if (it.sep === j){ X += s * 0.4; D.line(ctx, [[X - (gp + s * 0.4) / 2, T + 2], [X - (gp + s * 0.4) / 2, B - 2]], D.MUT, 1.2); } for (i = 0; i < Q.length; i++){ var q = Q[i][j]; q.f(X + (cw[j] - q.w) / 2, T + rh * (i + 0.5) + (q.u - q.d) / 2, cl, h); } X += cw[j]; } }}; }
    /* lettre surmontée d'une barre (conjugué) */
    if (it.b){ var zb = M.lay(ctx, it.b, s, w); return {w:zb.w, u:s * 0.62, d:zb.d, f:function(x, y, c, h){ zb.f(x, y, it.c || c, h); D.line(ctx, [[x + s * 0.06, y - s * 0.45], [x + zb.w - s * 0.06, y - s * 0.45]], it.c || c || D.INK, Math.max(1.4, s * 0.085)); }}; }
    return {w:0, u:0, d:0, f:function(){}};
  }
  M.lay = function(ctx, L, s, w){ w = w || 800; var A = arr(L).map(function(it){ return atom(ctx, it, s, w); }), o = {w:0, u:0, d:0}; A.forEach(function(a){ o.w += a.w; o.u = Math.max(o.u, a.u); o.d = Math.max(o.d, a.d); }); o.f = function(x, y, c, h){ A.forEach(function(a){ a.f(x, y, c, h); x += a.w; }); }; return o; };
  /* o = {a, c, mw largeur maximale, halo, w} ; renvoie la mise en page (w, u, d) */
  M.F = function(ctx, L, x, y, s, o){ o = o || {}; var q = M.lay(ctx, L, s, o.w); while (o.mw && s > MIN && q.w > o.mw){ s -= 0.5; q = M.lay(ctx, L, s, o.w); } q.f(o.a === "left" ? x : o.a === "right" ? x - q.w : x - q.w / 2, y, o.c || D.INK, o.halo); q.s = s; return q; };
  /* ---- nombres ---- */
  M.nf = function(v, d){ var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? "−" : "") + s.replace(".", ","); };
  M.n = function(v, d){ var s = M.nf(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };   /* sans zéros inutiles */
  M.ex = function(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9; };   /* l'écriture à d décimales est-elle exacte ? */
  M.eq = function(v, d){ return M.ex(v, d) ? "=" : "≈"; };
  M.th = function(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); };
  M.sup = function(n){ return "^{" + String(n).replace("-", "−") + "}"; };
  M.sci = function(x, n){ if (!x) return "0"; var p = Number(x).toExponential(n - 1).split("e"), m = p[0].replace("-", "").replace(".", ","); return (x < 0 ? "−" : "") + (+p[1] === 0 ? m : m + "·10" + M.sup(+p[1])); };
  /* n chiffres significatifs : écriture décimale tant qu'elle reste lisible, puissance de dix sinon */
  M.sg = function(x, n, lo, hi){ if (!x) return "0"; var r = +Number(x).toPrecision(n), e = Math.floor(Math.log10(Math.abs(r)) + 1e-12); if (e < (lo == null ? -3 : lo) || e > (hi == null ? 5 : hi)) return M.sci(x, n); return e >= 4 ? M.th(r) : M.nf(r, Math.max(0, n - 1 - e)); };
  M.htm = function(s){ return String(s).replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>").replace(/_\{([^}]*)\}/g, "<sub>$1</sub>"); };
  M.sgn = function(v, d){ return v < 0 ? " − " + M.n(-v, d) : " + " + M.n(v, d); };
  /* ---- temps ---- */
  M.u = function(t, a, b){ return D.clamp((t - a) / (b - a), 0, 1); };
  M.e = function(t, a, b){ return D.ease(M.u(t, a, b)); };
  M.keys = function(t, K){ for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
  M.clock = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  /* démo automatique : A = [{d: durée, f: function(t){ règle tout l'état d'après t }}, …], en boucle ; toute action de l'élève appelle stop() */
  M.demo = function(k, A, start){ var d = {on:true, i:0, t:0}; d.stop = function(){ d.on = false; };
    d.btn = k.button("▶ Relancer la démo", function(){ d.on = true; d.i = 0; d.t = 0; if (start) start(); A[0].f(0); });
    d.step = function(dt){ if (!d.on) return; d.t += dt; if (d.t > A[d.i].d){ d.i = (d.i + 1) % A.length; d.t = 0; if (start) start(); } A[d.i].f(d.t); }; return d; };
  M.note = function(k){ var n = k.note("", ""), v = ""; return function(h, kd){ if (v !== h + kd){ v = h + kd; n.set(h, kd); } }; };
  /* ---- canevas : sous 340 px, dessiné pour 340 px puis réduit (souris comprise) ---- */
  M.stage = function(k, H){ var c = k.canvas(H, {studio:true}); D.adapt(c, function(w){ return Math.round(H * Math.min(1, w / 340)); }); function s(){ return Math.min(1, c.W / 340); }
    c.go = function(fn){ var q = s(), ctx = c.ctx; c.clear(); ctx.save(); ctx.scale(q, q); D.bg(ctx, c.W / q, H, 24); fn(ctx, c.W / q, H); ctx.restore(); };
    c.ptr = function(fn){ c.pointer(function(t, p){ var q = s(); fn(t, {x:p.x / q, y:p.y / q}); }); }; return c; };
  /* bandeau du haut : grande réponse (formule), phrase, pastille ; renvoie le y suivant. big ou {alt:[…]} de la plus longue à la plus courte */
  M.head = function(ctx, W, big, small, chip, o){ o = o || {}; var hh = 74, fr = (big && big.alt ? big.alt[0] : big).some(function(z){ return z && (z.n || z.I); }), s0 = fr ? 22 : W < 420 ? 23 : 27, cs = W < 420 ? 12.5 : 13.5, cw = chip ? D.tagW(ctx, chip.t, {s:cs}) + 10 : 0, B = big && big.alt ? big.alt : [big], q, s, i;
    D.card(ctx, 10, 10, W - 20, hh);
    for (i = 0; i < B.length; i++){ s = s0; q = M.lay(ctx, B[i], s); while (s > 19 && q.w + cw > W - 46){ s -= 0.5; q = M.lay(ctx, B[i], s); } if (q.w + cw <= W - 46) break; }
    if (q.w + cw > W - 46){ cw = 0; s = s0; while (s > 15 && q.w > W - 46){ s -= 0.5; q = M.lay(ctx, B[B.length - 1], s); } }
    q.f(23, 10 + hh * 0.37, o.c || D.INK); if (cw) D.tag(ctx, chip.t, W - 21, 10 + hh * 0.35, {s:cs, a:"right", c:chip.c, stroke:chip.c});
    M.txt(ctx, small, 23, 10 + hh * 0.77, W < 420 ? 14 : 15.5, W - 46, {a:"left", w:700, c:o.sc || D.INK}); return 10 + hh + 8; };
  M.dotline = function(ctx, x0, y0, x1, y1, col, w, dash){ D.line(ctx, [[x0, y0], [x1, y1]], col, w || 1.6, dash || [5, 4]); };
  /* ---- repère : graduations hors du cadre (jamais sous une courbe), axes par l'origine s'ils sont visibles ---- */
  M.step = function(r){ var d = Math.pow(10, Math.floor(Math.log10(r) + 1e-9)), m = r / d; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * d; };
  M.ticks = function(a, b, st){ var T = [], i = Math.ceil(a / st - 1e-6), n = 0; for (; i * st <= b + st * 1e-6 && n < 400; i++, n++) T.push(i ? +(i * st).toPrecision(12) : 0); return T; };
  M.tk = function(v, d){ return !v ? "0" : Math.abs(v) >= 1000 ? (v < 0 ? "−" : "") + M.th(Math.abs(v)) : M.nf(v, d); };
  M.dec = function(st){ return Math.max(0, -Math.floor(Math.log10(st) + 1e-9)); };
  M.axes = function(ctx, o){ var dk = D.dk(ctx), L = o.L, R = o.R, T = o.T, B = o.B, a = {L:L, R:R, T:T, B:B, x0:o.x0, x1:o.x1, y0:o.y0, y1:o.y1}, s = o.s || 13;
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); }; a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    var sx = o.sx || M.step((o.x1 - o.x0) * (o.px || 44) / (R - L)), sy = o.sy || M.step((o.y1 - o.y0) * (o.py || 40) / (B - T)), xt = o.xt || M.ticks(o.x0, o.x1, sx).map(function(v){ return [v, M.tk(v, M.dec(sx))]; }), yt = o.yt || M.ticks(o.y0, o.y1, sy).map(function(v){ return [v, M.tk(v, M.dec(sy))]; });
    D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(13,20,33,.35)" : "#fbfcfe"; ctx.fillRect(L, T, R - L, B - T); ctx.strokeStyle = dk ? "rgba(130,160,210,.15)" : "rgba(19,35,58,.075)"; ctx.lineWidth = 1; ctx.beginPath(); xt.forEach(function(t){ var p = Math.round(a.X(t[0])) + 0.5; ctx.moveTo(p, T); ctx.lineTo(p, B); }); yt.forEach(function(t){ var p = Math.round(a.Y(t[0])) + 0.5; ctx.moveTo(L, p); ctx.lineTo(R, p); }); ctx.stroke();
      ctx.strokeStyle = dk ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.18)"; ctx.strokeRect(L + 0.5, T + 0.5, R - L - 1, B - T - 1); });
    var ax = dk ? "#8a97aa" : "#7a8696"; D.raw(ctx, function(){ if (o.y0 < 0 && o.y1 > 0) D.line(ctx, [[L, a.Y(0)], [R, a.Y(0)]], ax, 1.6); var zx = o.zx || 0; if (o.x0 < zx && o.x1 > zx) D.line(ctx, [[a.X(zx), T], [a.X(zx), B]], ax, 1.6); });
    /* étiquettes : on en saute si elles se touchent, en gardant le zéro */
    var xe = o.xl ? R + 4 - D.tw(ctx, o.xl, s + 1, 800) - 6 : R + 14, last = -1e9, wm = 0; xt.forEach(function(t){ wm = Math.max(wm, D.tw(ctx, t[1] || "", s, 600)); }); var gp = xt.length > 1 ? a.X(xt[1][0]) - a.X(xt[0][0]) : 1e9, ke = o.ke || Math.max(1, Math.ceil((wm + 9) / gp)), i0 = 0; xt.forEach(function(t, i){ if (t[0] === 0) i0 = i; });
    if (o.nx !== false) xt.forEach(function(t, i){ if (!t[1] || (i - i0) % ke) return; var w = D.tw(ctx, t[1], s, 600), x = a.X(t[0]); if (x - w / 2 < last + 6 || x + w / 2 > xe || x - w / 2 < 12) return; last = x + w / 2; D.T(ctx, t[1], x, B + 13, {s:s, w:600, c:t[2] || D.MUT}); });
    if (o.xl) D.T(ctx, o.xl, R + 4, B + 13, {s:s + 1, w:800, c:o.xc || D.INK, a:"right"});
    var ly = 1e9, ky = 1; if (o.ny !== false) yt.forEach(function(t){ if (!t[1]) return; var y = a.Y(t[0]); if (y > ly - s - 3 || (o.yl && y < T + 20)) return; ly = y; D.T(ctx, t[1], L - 6, y, {s:s, w:600, c:t[2] || D.MUT, a:"right"}); });
    if (o.yl) D.T(ctx, o.yl, L - 6, T + 6, {s:s + 1, w:800, c:o.yc || D.INK, a:"right"}); return a; };
  M.clip = function(ctx, a, fn){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L, a.B - a.T); ctx.clip(); fn(); ctx.restore(); };
  /* courbe y = f(x) sur des morceaux [[x0, x1], …] (un par intervalle de définition) ; mp(x, y) → point à dessiner, pour les transformations */
  M.curve = function(ctx, a, f, P, col, w, o){ o = o || {}; var H = a.B - a.T, n0 = o.n || Math.max(200, Math.round((a.R - a.L) * 1.3)); M.clip(ctx, a, function(){ ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.lineJoin = "round"; ctx.lineCap = o.dash ? "butt" : "round"; if (o.dash) ctx.setLineDash(o.dash); if (o.al != null) ctx.globalAlpha *= o.al;
      P.forEach(function(q){ if (!(q[1] > q[0])) return; var st = false, i, x, y, z; ctx.beginPath(); for (i = 0; i <= n0; i++){ x = q[0] + (q[1] - q[0]) * i / n0; y = f(x); if (!isFinite(y)){ st = false; continue; } z = o.mp ? o.mp(x, y) : [x, y]; var px = a.X(z[0]), py = D.clamp(a.Y(z[1]), a.T - 3 * H, a.B + 3 * H); if (st) ctx.lineTo(px, py); else ctx.moveTo(px, py); st = true; } ctx.stroke(); }); }); };
  M.dot = function(ctx, x, y, col, r){ r = r || 6.5; D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? "#0d1421" : "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r + 2.4, 0, 7); ctx.fill(); }); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
  M.hole = function(ctx, x, y, col, r){ r = r || 6; D.raw(ctx, function(){ ctx.fillStyle = M.halo(ctx); ctx.beginPath(); ctx.arc(x, y, r + 1, 0, 7); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); };
  /* poignée à attraper : point plein, anneau qui respire et flèches (h, v ou les deux) */
  M.grab = function(ctx, x, y, col, T, ax){ var r = 8, i, A = ax === "h" ? [0, PI] : ax === "v" ? [-PI / 2, PI / 2] : ax === "2" ? [0, PI / 2, PI, -PI / 2] : []; ctx.save(); ctx.globalAlpha *= 0.28 + 0.14 * Math.sin((T || 0) * 3); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r + 7, 0, 7); ctx.fill(); ctx.restore();
    A.forEach(function(g){ var q = r + 12, c = Math.cos(g), s = Math.sin(g); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + c * (q + 6), y + s * (q + 6)); ctx.lineTo(x + c * q - s * 5, y + s * q + c * 5); ctx.lineTo(x + c * q + s * 5, y + s * q - c * 5); ctx.closePath(); ctx.fill(); }); M.dot(ctx, x, y, col, r); };
  /* jeton : pastille pleine avec une valeur */
  M.pillW = function(ctx, t, s){ return Math.max((s || 15) * 2, D.tw(ctx, t, s || 15, 800) + 18); };
  M.pill = function(ctx, t, x, y, col, s, al){ s = s || 15; var w = M.pillW(ctx, t, s), h = s * 1.85, dk = D.dk(ctx), q = dk ? D.nhex(col) : col; if (al != null && al <= 0.01) return w; ctx.save(); if (al != null) ctx.globalAlpha *= al; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; D.rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = D.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, D.shade(q, 0.18)], [1, D.shade(q, -0.08)]]); ctx.fill(); ctx.restore(); }); D.T(ctx, t, x, y + 0.5, {s:s, w:800, c:dk ? "#0d1421" : "#ffffff", raw:true}); ctx.restore(); return w; };
  /* coche ou croix dessinées */
  M.mark = function(ctx, x, y, r, ok, col){ col = col || (ok ? M.GR : M.RD); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); D.raw(ctx, function(){ var c = D.dk(ctx) ? "#0d1421" : "#ffffff"; if (ok) D.line(ctx, [[x - r * 0.45, y + r * 0.02], [x - r * 0.12, y + r * 0.38], [x + r * 0.48, y - r * 0.34]], c, r * 0.24); else { D.line(ctx, [[x - r * 0.36, y - r * 0.36], [x + r * 0.36, y + r * 0.36]], c, r * 0.24); D.line(ctx, [[x + r * 0.36, y - r * 0.36], [x - r * 0.36, y + r * 0.36]], c, r * 0.24); } }); };
  /* poignée dont l’anneau et les flèches restent dans le cadre du repère */
  M.grabIn = function(ctx, a, x, y, col, T, ax){ if (x < a.L - 1 || x > a.R + 1 || y < a.T - 1 || y > a.B + 1) return; ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L, a.B - a.T); ctx.clip(); M.grab(ctx, x, y, col, T, ax); ctx.restore(); M.dot(ctx, x, y, col, 8); };
  /* aire entre y = f(x) et y = g(x) (0 par défaut), de x0 à x1 */
  M.area = function(ctx, a, f, g, x0, x1, fill, n){ if (!(x1 > x0)) return; n = n || Math.max(24, Math.round((a.X(x1) - a.X(x0)) / 2)); var i, x, H = a.B - a.T; function py(v){ return D.clamp(a.Y(v), a.T - 2 * H, a.B + 2 * H); } M.clip(ctx, a, function(){ ctx.fillStyle = fill; ctx.beginPath(); for (i = 0; i <= n; i++){ x = x0 + (x1 - x0) * i / n; ctx.lineTo(a.X(x), py(f(x))); } for (i = n; i >= 0; i--){ x = x0 + (x1 - x0) * i / n; ctx.lineTo(a.X(x), g ? py(g(x)) : a.Y(0)); } ctx.closePath(); ctx.fill(); }); };
  /* arrondis « vers zéro » : une borne annoncée est vraiment tenue */
  M.fl = function(v, d){ var q = Math.pow(10, d); return (v < 0 ? -1 : 1) * Math.floor(Math.abs(v) * q + 1e-9) / q; };
  M.dans = function(a, x, y){ return x > a.L - 2 && x < a.R + 2 && y > a.T - 2 && y < a.B + 2; };   /* point du repère encore visible */
  /* valeur qui rejoint doucement sa cible (hauteurs de cartes) */
  M.vers = function(st, cle, but, dt, v){ var q = st[cle]; if (q == null) q = but; q += (but - q) * (1 - Math.exp(-(dt || 0.02) * (v || 7))); if (Math.abs(but - q) < 0.3) q = but; return (st[cle] = q); };
  M.near = function(p, x, y, r){ return Math.hypot(p.x - x, p.y - y) < (r || 24); };
  M.inBox = function(p, b, m){ m = m || 0; return !!b && p.x >= b[0] - m && p.x <= b[2] + m && p.y >= b[1] - m && p.y <= b[3] + m; };
  M.show = function(o, on){ var e = o && (o.el || o); while (e && !(e.classList && e.classList.contains("ctl"))) e = e.parentNode; if (e){ var v = on ? "" : "none"; if (e.style.display !== v) e.style.display = v; } };
  M.last = function(k){ return k.ctrl.lastElementChild; };
  /* ---- lot MC ---- */
  /* formule : la plus longue version qui tient dans mw, puis réduction */
  M.FA = function(ctx, A, x, y, s, o){ o = o || {}; for (var i = 0; i < A.length; i++) if (!o.mw || M.lay(ctx, A[i], i === A.length - 1 ? s : Math.max(MIN + 0.5, s - 2.5), o.w).w <= o.mw) break; return M.F(ctx, A[Math.min(i, A.length - 1)], x, y, s, o); };
  /* repère à échelle égale : centre (cx ; cy) et u pixels par unité */
  M.plane = function(ctx, o){ var hw = (o.R - o.L) / 2 / o.u, hh = (o.B - o.T) / 2 / o.u, s = o.st || (o.u >= 15 && o.u <= 75 ? 1 : M.step(16 / o.u)), q = {L:o.L, R:o.R, T:o.T, B:o.B, x0:o.cx - hw, x1:o.cx + hw, y0:o.cy - hh, y1:o.cy + hh, sx:s, sy:s, xl:o.xl, yl:o.yl, nx:o.nx, ny:o.ny, s:o.s}, a; if (o.pos){ var pf = function(v){ return v >= 0; }, pm = function(v){ return [v, M.tk(v, M.dec(s))]; }; q.xt = M.ticks(q.x0, q.x1, s).filter(pf).map(pm); q.yt = M.ticks(q.y0, q.y1, s).filter(pf).map(pm); } if (o.sans){ var lab = function(k){ return function(v){ return [v, Math.abs(v - o.sans[k]) < 0.45 * Math.max(1, s) ? "" : M.tk(v, M.dec(s))]; }; }; q.xt = M.ticks(q.x0, q.x1, s).map(lab(0)); q.yt = M.ticks(q.y0, q.y1, s).map(lab(1)); } a = M.axes(ctx, q); a.u = o.u; return a; };
  /* vue qui rejoint doucement sa cible {cx, cy, u} */
  M.vue = function(st, g, dt, figee){ var v = st.v; if (!v){ st.v = {cx:g.cx, cy:g.cy, u:g.u}; return st.v; } if (figee) return v; var q = 1 - Math.exp(-(dt || 0.02) * 5); v.cx += (g.cx - v.cx) * q; v.cy += (g.cy - v.cy) * q; v.u *= Math.pow(g.u / v.u, q); if (Math.abs(g.u / v.u - 1) < 0.002){ v.u = g.u; v.cx = g.cx; v.cy = g.cy; } return v; };
  M.poly = function(ctx, P, fill, stroke, w, dash){ ctx.save(); ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = w || 1.6; ctx.lineJoin = "round"; if (dash) ctx.setLineDash(dash); ctx.stroke(); } ctx.restore(); };
  /* arc d'angle a0 → a1 (radians, sens trigonométrique), pointe à l'arrivée */
  M.arc = function(ctx, x, y, r, a0, a1, col, w, tip, dash){ if (Math.abs(a1 - a0) < 0.004 || r < 2) return; var z = tip ? Math.min(Math.abs(a1 - a0) * 0.7, 9 / r) * (a1 > a0 ? 1 : -1) : 0; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2.4; ctx.lineCap = dash ? "butt" : "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(x, y, r, -a0, -(a1 - z), a1 > a0); ctx.stroke(); ctx.restore();
    if (tip){ var h = Math.min(11, r * Math.abs(a1 - a0)), sg = a1 > a0 ? 1 : -1, px = x + r * Math.cos(a1), py = y - r * Math.sin(a1), b = a1 - sg * h / r, qx = x + r * Math.cos(b), qy = y - r * Math.sin(b), nx = Math.cos(b), ny = -Math.sin(b); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(qx + nx * h * 0.5, qy + ny * h * 0.5); ctx.lineTo(qx - nx * h * 0.5, qy - ny * h * 0.5); ctx.closePath(); ctx.fill(); } };
  /* vecteur dont la pointe s'arrête au bord d'un point de rayon e */
  M.vec = function(ctx, x0, y0, x1, y1, col, w, hs, e){ var L = Math.hypot(x1 - x0, y1 - y0), q = L > (e || 0) + 4 ? 1 - (e || 0) / L : 0; if (q > 0) D.arrow(ctx, x0, y0, x0 + (x1 - x0) * q, y0 + (y1 - y0) * q, col, w || 3, hs || 12); };
  M.ring = function(ctx, x, y, r, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 1.6; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, 6.2832); ctx.stroke(); ctx.restore(); };
  /* emplacement encore vide */
  M.vide = function(ctx, x, y, w, h){ D.raw(ctx, function(){ D.rr(ctx, x, y - h / 2, w, h, Math.min(5, h / 2)); ctx.fillStyle = D.dk(ctx) ? "rgba(150,180,230,.10)" : "rgba(19,35,58,.06)"; ctx.fill(); }); };
  M.bande = function(ctx, x, y, w, h, col, a){ D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, 7); ctx.fillStyle = col ? D.rgba(D.dk(ctx) ? D.nhex(col) : col, a || (D.dk(ctx) ? 0.2 : 0.1)) : D.dk(ctx) ? "rgba(150,180,230,.07)" : "rgba(19,35,58,.035)"; ctx.fill(); }); };
  /* étiquettes : on déclare les traits (seg, poly) et les objets (box), puis put() cherche autour du point la place la plus libre ; mem garde la place d'une image à l'autre */
  M.placer = function(){ var P = {S:[], B:[], mem:{}, a:null};
    P.start = function(a){ P.S = []; P.B = []; P.a = a; if (a && a.X){ if (a.y0 < 0 && a.y1 > 0) P.seg(a.L, a.Y(0), a.R, a.Y(0), 0.6); if (a.x0 < 0 && a.x1 > 0) P.seg(a.X(0), a.T, a.X(0), a.B, 0.6); } };
    P.seg = function(x0, y0, x1, y1, w){ P.S.push([x0, y0, x1, y1, w || 1]); }; P.line = function(L, w){ for (var i = 1; i < L.length; i++) P.seg(L[i - 1][0], L[i - 1][1], L[i][0], L[i][1], w); };
    P.box = function(x0, y0, x1, y1){ P.B.push([x0, y0, x1, y1]); }; P.disc = function(x, y, r){ P.box(x - r, y - r, x + r, y + r); };
    /* poignée : le point et ses flèches */
    P.grab = function(x, y, ax){ P.disc(x, y, 12); if (ax === "h" || ax === "2"){ P.disc(x - 23, y, 5); P.disc(x + 23, y, 5); } if (ax === "v" || ax === "2"){ P.disc(x, y - 23, 5); P.disc(x, y + 23, 5); } };
    function cut(s, R){ var x0 = s[0], y0 = s[1], dx = s[2] - x0, dy = s[3] - y0, t0 = 0, t1 = 1, E = [[-dx, x0 - R[0]], [dx, R[2] - x0], [-dy, y0 - R[1]], [dy, R[3] - y0]], i, r; for (i = 0; i < 4; i++){ if (Math.abs(E[i][0]) < 1e-9){ if (E[i][1] < 0) return 0; } else { r = E[i][1] / E[i][0]; if (E[i][0] < 0){ if (r > t1) return 0; if (r > t0) t0 = r; } else { if (r < t0) return 0; if (r < t1) t1 = r; } } } return Math.max(1, (t1 - t0) * Math.hypot(dx, dy)); }
    function cost(R, F){ var v = 0, a = F || P.a, o = Math.max(0, a.L + 3 - R[0]) + Math.max(0, R[2] - a.R + 3) + Math.max(0, a.T + 3 - R[1]) + Math.max(0, R[3] - a.B + 3); if (o > 0) v += 60 + 5 * o; P.S.forEach(function(s){ var q = cut(s, [R[0] - 5, R[1] - 4, R[2] + 5, R[3] + 4]); if (q) v += s[4] * (9 + 0.35 * Math.min(60, q)); }); P.B.forEach(function(b){ var ox = Math.min(R[2] + 5, b[2]) - Math.max(R[0] - 5, b[0]), oy = Math.min(R[3] + 3, b[3]) - Math.max(R[1] - 3, b[1]); if (ox > 0 && oy > 0) v += 25 + Math.min(ox, oy); }); return v; }
    /* o = {s, c, r distance minimale, g angle préféré (radians, repère mathématique), f cadre {L, R, T, B}, al} */
    P.put = function(ctx, id, t, x, y, o){ o = o || {}; var fr = o.f || P.a; if (!(x > fr.L - 24 && x < fr.R + 24 && y > fr.T - 24 && y < fr.B + 24)) return; var s = o.s || 15, w = D.tw(ctx, t, s, 800) / 2 + (o.tag ? 8 : 0), h = s * 0.5 + (o.tag ? 5 : 0), r0 = o.r || 11, g = o.g == null ? PI / 4 : o.g, best = null, bv = Infinity, i, j, m = P.mem[id];
      function at(an, r){ var ca = Math.cos(an), sa = -Math.sin(an), q = Math.min(Math.abs(ca) > 1e-6 ? w / Math.abs(ca) : 1e9, Math.abs(sa) > 1e-6 ? h / Math.abs(sa) : 1e9); return [ca * (r + q), sa * (r + q)]; }
      function val(d, an, r){ return cost([x + d[0] - w, y + d[1] - h, x + d[0] + w, y + d[1] + h], o.f) + 4 * (1 - Math.cos(an - g)) + 0.2 * (r - r0); }
      for (j = 0; j < 6; j++) for (i = 0; i < 24; i++){ var an = g + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * PI / 12, r = r0 + j * 7, d = at(an, r), v = val(d, an, r); if (v < bv - 1e-9){ bv = v; best = [an, r, d]; } }
      if (o.max != null && bv > o.max) return; if (m && m.fr > performance.now() - 400){ var dm = at(m.an, m.r); if (val(dm, m.an, m.r) <= bv + 1.6) best = [m.an, m.r, dm]; var vt = cost([x + m.x - w, y + m.y - h, x + m.x + w, y + m.y + h], o.f) > 7 ? 0.6 : 0.3; m.x += (best[2][0] - m.x) * vt; m.y += (best[2][1] - m.y) * vt; if (Math.hypot(best[2][0] - m.x, best[2][1] - m.y) < 0.7){ m.x = best[2][0]; m.y = best[2][1]; } } else m = P.mem[id] = {x:best[2][0], y:best[2][1]};
      m.an = best[0]; m.r = best[1]; m.fr = performance.now(); ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; if (o.tag) D.tag(ctx, t, x + m.x, y + m.y, {s:s, c:o.c}); else D.T(ctx, t, x + m.x, y + m.y, {s:s, w:800, c:o.c, halo:M.halo(ctx), hw:4}); ctx.restore(); P.box(x + m.x - w, y + m.y - h, x + m.x + w, y + m.y + h); };
    return P; };
  /* droite a·x + b·y = c dans le repère r : ses deux extrémités dans le cadre, ou null */
  M.dte = function(r, a, b, c){ var P = [], e = 1e-9; function add(x, y){ if (x < r.x0 - e || x > r.x1 + e || y < r.y0 - e || y > r.y1 + e) return; if (P.every(function(q){ return Math.hypot(q[0] - x, q[1] - y) > 1e-7 * (r.x1 - r.x0); })) P.push([x, y]); } if (Math.abs(b) > 1e-12){ add(r.x0, (c - a * r.x0) / b); add(r.x1, (c - a * r.x1) / b); } if (Math.abs(a) > 1e-12){ add((c - b * r.y0) / a, r.y0); add((c - b * r.y1) / a, r.y1); } return P.length < 2 ? null : [[r.X(P[0][0]), r.Y(P[0][1])], [r.X(P[1][0]), r.Y(P[1][1])]]; };
  /* complexe a + bi écrit sans zéros inutiles ; d décimales */
  M.cx = function(a, b, d){ var A = M.n(a, d), B = M.n(Math.abs(b), d), i = B === "1" ? "i" : B + "i"; if (B === "0") return A; if (A === "0") return (b < 0 ? "−" : "") + i; return A + (b < 0 ? " − " : " + ") + i; };
  M.par = function(v, d){ var s = M.n(v, d); return s.charAt(0) === "−" ? "(" + s + ")" : s; };   /* négatif entre parenthèses */
  /* « x + 2y − z = 3 » ; coefficients déjà écrits */
  M.lin = function(C, N, rhs){ var s = ""; C.forEach(function(q, i){ if (q === "0") return; var neg = q.charAt(0) === "−", v = neg ? q.slice(1) : q; if (v === "1") v = ""; else if (v.indexOf("/") > 0) v = "(" + v + ")"; s += (s ? (neg ? " − " : " + ") : neg ? "−" : "") + v + N[i]; }); return (s || "0") + " = " + rhs; };
  M.range = function(s, a, b){ s.el.min = a; s.el.max = b; if (s.value < a || s.value > b) s.set(D.clamp(s.value, a, b)); else s.set(s.value); };
  return M;
})();
/* Mathématiques BA1 · outils communs des simulations (2D, 3D tournable, glisser-déposer) */
(function(){
var D = SFA.draw, F = SFA.fmt;
var C = {blue:"#1e3f8f", red:"#b42318", green:"#2e6b55", violet:"#5B21B6", amber:"#B45309", teal:"#0e7490", grey:"#8a95a3", ink:"#0f1b2d", light:"#e3e7ed", pink:"#be185d"};
function fx(x, d){ return F(x, d == null ? 2 : d); }
function rgba(h, a){ var n = parseInt(h.slice(1), 16); return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")"; }
function cstr(a, b, d){ d = d == null ? 2 : d; var sa = fx(a, d), sb = fx(Math.abs(b), d); if (Math.abs(b) < 5e-10) return sa; if (Math.abs(a) < 5e-10) return (b < 0 ? "−" : "") + (Math.abs(Math.abs(b) - 1) < 5e-10 ? "" : sb) + "i"; return sa + (b < 0 ? " − " : " + ") + (Math.abs(Math.abs(b) - 1) < 5e-10 ? "" : sb) + "i"; }
/* panneau carré à échelle égale dans un canvas : {X,Y,ix,iy,k} ; grille et axes ; r = demi-étendue */
function Pane(c, bx, by, bw, bh, rx, ry, o){
  o = o || {}; ry = ry || rx; var ctx = c.ctx, k = Math.min(bw / (2 * rx), bh / (2 * ry)), cx = bx + bw / 2 + (o.dx || 0) * k, cy = by + bh / 2 + (o.dy || 0) * k;
  var p = {k:k, cx:cx, cy:cy, bx:bx, by:by, bw:bw, bh:bh}; var sx = o.step || (rx > 12 ? 5 : rx > 6 ? 2 : 1);
  p.X = function(x){ return cx + x * k; }; p.Y = function(y){ return cy - y * k; }; p.ix = function(px){ return (px - cx) / k; }; p.iy = function(py){ return (cy - py) / k; };
  ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
  if (o.bg !== false && !(c.dark && c.dark())){ ctx.fillStyle = o.bg || "#fff"; ctx.fillRect(bx, by, bw, bh); }   /* palette de nuit : panneau transparent */
  ctx.lineWidth = 1; ctx.strokeStyle = "#edf0f4"; ctx.beginPath();
  var x0 = Math.floor(p.ix(bx) / sx) * sx, x1 = Math.ceil(p.ix(bx + bw) / sx) * sx, y0 = Math.floor(p.iy(by + bh) / sx) * sx, y1 = Math.ceil(p.iy(by) / sx) * sx, v;
  if (o.grid !== false){ for (v = x0; v <= x1 + 1e-9; v += sx){ ctx.moveTo(p.X(v), by); ctx.lineTo(p.X(v), by + bh); } for (v = y0; v <= y1 + 1e-9; v += sx){ ctx.moveTo(bx, p.Y(v)); ctx.lineTo(bx + bw, p.Y(v)); } ctx.stroke(); }
  ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(bx, cy); ctx.lineTo(bx + bw, cy); ctx.moveTo(cx, by); ctx.lineTo(cx, by + bh); ctx.stroke();
  ctx.fillStyle = "#5f6b7a"; ctx.font = "600 11px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "top";
  if (o.ticks !== false){ for (v = x0; v <= x1 + 1e-9; v += sx){ if (Math.abs(v) < 1e-9) continue; var tx = p.X(v); if (tx > bx + 8 && tx < bx + bw - 8) ctx.fillText(F(v, 0), tx, Math.min(by + bh - 14, Math.max(by + 2, cy + 4))); }
    ctx.textAlign = "right"; ctx.textBaseline = "middle"; for (v = y0; v <= y1 + 1e-9; v += sx){ if (Math.abs(v) < 1e-9) continue; var ty = p.Y(v); if (ty > by + 8 && ty < by + bh - 8) ctx.fillText(F(v, 0), Math.max(bx + 22, Math.min(bx + bw - 4, cx - 5)), ty); } }
  ctx.restore(); if (o.xl){ D.text(c, o.xl, bx + bw - 8, Math.min(by + bh - 10, Math.max(by + 12, cy - 12)), {size:12, align:"right", color:"#2c3a4e"}); } if (o.yl){ D.text(c, o.yl, Math.max(bx + 10, Math.min(bx + bw - 30, cx + 8)), by + 12, {size:12, align:"left", color:"#2c3a4e"}); }
  p.clip = function(){ ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip(); }; p.unclip = function(){ ctx.restore(); };
  return p;
}
function vec(c, p, x0, y0, x1, y1, col, w, lab){ D.arrow(c, p.X(x0), p.Y(y0), p.X(x1), p.Y(y1), col, w || 2.4); if (lab){ var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1; D.text(c, lab, p.X(x1) + dx / L * 14 * 1 + (dx >= 0 ? 4 : -4), p.Y(y1) - dy / L * 14 - (dy >= 0 ? 4 : -4), {size:13, color:col}); } }
function pt(c, p, x, y, col, lab, r, dx, dy){ D.dot(c, p.X(x), p.Y(y), r || 5, col); if (lab) D.text(c, lab, p.X(x) + (dx == null ? 12 : dx), p.Y(y) + (dy == null ? -12 : dy), {size:13, color:col}); }
function seg(c, p, x0, y0, x1, y1, col, w, dash){ D.line(c, p.X(x0), p.Y(y0), p.X(x1), p.Y(y1), col, w || 1.6, dash); }
function arc(c, p, x, y, r, a0, a1, col, w){ var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.beginPath(); ctx.arc(p.X(x), p.Y(y), r, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore(); }
function circ(c, p, x, y, r, col, w, dash){ var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 1.5; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(p.X(x), p.Y(y), r * p.k, 0, 7); ctx.stroke(); ctx.restore(); }
/* points déplaçables : pts = [{x,y}] (coordonnées mathématiques), getP() → panneau courant ; on(i) après déplacement */
function dragPts(k, c, getP, pts, on, snap){
  var cur = -1; c.cv.style.touchAction = "none";
  function near(pp){ var P = getP(); if (!P) return -1; var b = 20, r = -1; pts.forEach(function(q, i){ if (q.fixed) return; var d = Math.hypot(P.X(q.x) - pp.x, P.Y(q.y) - pp.y); if (d < b){ b = d; r = i; } }); return r; }
  c.pointer(function(t, pp){
    if (t === "down"){ cur = near(pp); if (cur >= 0) c.cv.style.cursor = "grabbing"; }
    else if (t === "move"){ c.cv.style.cursor = near(pp) >= 0 ? "grab" : "default"; }
    else if (t === "drag" && cur >= 0){ var P = getP(), x = P.ix(pp.x), y = P.iy(pp.y); var s = snap && snap(); if (s){ x = Math.round(x / s) * s; y = Math.round(y / s) * s; } var q = pts[cur]; var lim = q.lim || 1e9; x = Math.max(-lim, Math.min(lim, x)); y = Math.max(-lim, Math.min(lim, y)); q.x = x; q.y = y; if (on) on(cur); k.redraw(); }
    else if (t === "up"){ cur = -1; c.cv.style.cursor = "default"; }
  });
}
/* vue 3D orthographique tournable à la souris (z vers le haut, repère direct) */
function View3(k, c, o){
  o = o || {}; var v = {az:o.az != null ? o.az : 0.75, el:o.el != null ? o.el : 0.5, s:40, ox:o.ox || 0, oy:o.oy || 0, oz:o.oz || 0, range:o.range || 5, yoff:o.yoff || 0, xoff:o.xoff || 0, bx:0, bw:0, handles:[]};
  /* téléphone : le dessin 3D est carré, pour rester lisible */
  var base = c.ratio || 0.72, r0 = c.resize;
  c.resize = function(){ c.ratio = (c.cv.parentNode && c.cv.parentNode.clientWidth < 560) ? 1 : base; r0(); }; c.resize();
  v.fit = function(){ v.s = Math.min(c.W * 0.5, c.H * 0.6) / v.range; };
  v.p = function(x, y, z){ x -= v.ox; y -= v.oy; z -= v.oz; var ca = Math.cos(v.az), sa = Math.sin(v.az), ce = Math.cos(v.el), se = Math.sin(v.el), X = x * ca - y * sa, Y = x * sa + y * ca; return {x:c.W / 2 + v.xoff + X * v.s, y:c.H / 2 + v.yoff - (z * ce + Y * se) * v.s, d:Y * ce - z * se}; };
  /* écran → point de l'espace à la hauteur z (pour glisser un point dans un plan horizontal) */
  v.inv = function(px, py, z){ var ca = Math.cos(v.az), sa = Math.sin(v.az), ce = Math.cos(v.el), se = Math.max(0.2, Math.sin(v.el)), X = (px - c.W / 2 - v.xoff) / v.s, Y = ((c.H / 2 + v.yoff - py) / v.s - (z - v.oz) * ce) / se; return [X * ca + Y * sa + v.ox, -X * sa + Y * ca + v.oy]; };
  /* poignées : v.handles.push({get:function(){return [x,y,z];}, set:function(x, y){…}, col:"#…"}) ; v.hand() les dessine */
  v.hand = function(){ v.handles.forEach(function(h){ var q = h.get(), A = v.p(q[0], q[1], q[2]), ctx = c.ctx; ctx.save(); ctx.strokeStyle = h.col || "#0f1b2d"; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.6; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(A.x, A.y, 11, 0, 7); ctx.stroke(); ctx.restore(); }); };
  function nearH(pp){ var best = null, bd = 20; v.handles.forEach(function(h){ var q = h.get(), A = v.p(q[0], q[1], q[2]), d = Math.hypot(A.x - pp.x, A.y - pp.y); if (d < bd){ bd = d; best = h; } }); return best; }
  v.attach = function(hook){
    var last = null, own = false, hd = null; c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    c.pointer(function(t, pp){
      if (t === "down"){ hd = nearH(pp); if (hd){ c.cv.style.cursor = "grabbing"; last = pp; return; } own = !!(hook && hook("down", pp)); last = pp; }
      else if (t === "drag"){ if (hd){ var q = hd.get(), xy = v.inv(pp.x, pp.y, q[2]); hd.set(xy[0], xy[1]); k.redraw(); return; } if (own){ hook("drag", pp); k.redraw(); return; } if (last){ v.az += (pp.x - last.x) * 0.01; v.el = Math.max(0.03, Math.min(1.5, v.el + (pp.y - last.y) * 0.01)); last = pp; k.redraw(); } }
      else if (t === "up"){ if (own && hook) hook("up", pp); own = false; last = null; hd = null; c.cv.style.cursor = "grab"; }
      else if (t === "move"){ c.cv.style.cursor = nearH(pp) ? "pointer" : "grab"; if (hook) hook("move", pp); }
    });
  };
  var HL = "rgba(255,255,255,.9)";
  v.line = function(a, b, col, w, dash){ var A = v.p(a[0], a[1], a[2]), B = v.p(b[0], b[1], b[2]); D.line(c, A.x, A.y, B.x, B.y, col, w || 1.6, dash); };
  v.arrow = function(a, b, col, w, lab){ var A = v.p(a[0], a[1], a[2]), B = v.p(b[0], b[1], b[2]); if (Math.hypot(B.x - A.x, B.y - A.y) < 3) return; D.arrow(c, A.x, A.y, B.x, B.y, col, w || 2.6); if (lab){ var L = Math.hypot(B.x - A.x, B.y - A.y) || 1; D.text(c, lab, B.x + (B.x - A.x) / L * 14, B.y + (B.y - A.y) / L * 14, {size:14, color:col, halo:HL, math:true, weight:700}); } };
  v.dot = function(q, r, col, lab, dx, dy){ var A = v.p(q[0], q[1], q[2]); D.dot(c, A.x, A.y, r || 4.5, col); if (lab) D.text(c, lab, A.x + (dx == null ? 11 : dx), A.y + (dy == null ? -11 : dy), {size:13, color:col, halo:HL, math:true}); return A; };
  v.text = function(q, s, col, size){ var A = v.p(q[0], q[1], q[2]); D.text(c, s, A.x, A.y, {size:size || 13, color:col || C.ink, halo:HL, math:true}); };
  v.poly = function(pts, fill, stroke, w){ var ctx = c.ctx; ctx.beginPath(); pts.forEach(function(q, i){ var A = v.p(q[0], q[1], q[2]); if (i) ctx.lineTo(A.x, A.y); else ctx.moveTo(A.x, A.y); }); ctx.closePath(); if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = w || 1.2; ctx.stroke(); } };
  v.axes = function(L, names, o2){ o2 = o2 || {}; var nm = names || ["x", "y", "z"]; var Lx = o2.Lx || L, Ly = o2.Ly || L, Lz = o2.Lz || L;
    if (o2.floor !== false){ var st = o2.step || 1; v.poly([[-Lx, -Ly, 0], [Lx, -Ly, 0], [Lx, Ly, 0], [-Lx, Ly, 0]], "rgba(31,75,158,.035)", null);
      for (var g = -Math.floor(Lx / st) * st; g <= Lx + 1e-9; g += st) v.line([g, -Ly, 0], [g, Ly, 0], "#e4e9f0", 1); for (g = -Math.floor(Ly / st) * st; g <= Ly + 1e-9; g += st) v.line([-Lx, g, 0], [Lx, g, 0], "#e4e9f0", 1); }
    v.arrow([-Lx, 0, 0], [Lx, 0, 0], "#5f6b7a", 1.4, nm[0]); v.arrow([0, -Ly, 0], [0, Ly, 0], "#5f6b7a", 1.4, nm[1]); v.arrow([0, 0, -Lz], [0, 0, Lz], "#5f6b7a", 1.4, nm[2]); };
  return v;
}
function dot3(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function cross3(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function norm3(a){ return Math.sqrt(dot3(a, a)); }
function add3(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
function sub3(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function mul3(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
function v3s(a, d){ return "(" + fx(a[0], d) + " ; " + fx(a[1], d) + " ; " + fx(a[2], d) + ")"; }
function rng(seed){ var s = seed >>> 0; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function autoRatio(c, wide, tall, thr){ var r0 = c.resize; c.resize = function(){ c.ratio = (c.cv.parentNode && c.cv.parentNode.clientWidth < (thr || 560)) ? tall : wide; r0(); }; c.resize(); }
var UM = {autoRatio:autoRatio, C:C, fx:fx, rgba:rgba, cstr:cstr, Pane:Pane, vec:vec, pt:pt, seg:seg, arc:arc, circ:circ, dragPts:dragPts, View3:View3, dot3:dot3, cross3:cross3, norm3:norm3, add3:add3, sub3:sub3, mul3:mul3, v3s:v3s, rng:rng};
window.UMB = UM;
})();

(function(){
var U = UMB, C = U.C, fx = U.fx, rgba = U.rgba, D = SFA.draw, F = SFA.fmt;
var PRE = {
  id:{a:1, b:0, c:0, d:1}, rot:{a:Math.round(Math.cos(Math.PI / 4) * 1000) / 1000, b:-Math.round(Math.sin(Math.PI / 4) * 1000) / 1000, c:Math.round(Math.sin(Math.PI / 4) * 1000) / 1000, d:Math.round(Math.cos(Math.PI / 4) * 1000) / 1000},
  dil:{a:2, b:0, c:0, d:0.5}, she:{a:1, b:1, c:0, d:1}, proj:{a:1, b:0, c:0, d:0}, ref:{a:1, b:0, c:0, d:-1}, sym:{a:2, b:1, c:1, d:2}, rotdil:{a:1, b:-1, c:1, d:1}, sing:{a:1, b:2, c:0.5, d:1}
};
/* valeurs propres réelles d'une matrice 2×2, vecteurs propres unitaires */
function eig(a, b, c, d){
  var T = a + d, Dt = a * d - b * c, dis = T * T - 4 * Dt, r = {T:T, D:Dt, dis:dis, real:dis >= -1e-12, vals:[], vecs:[]};
  if (!r.real) return r; var s = Math.sqrt(Math.max(0, dis)), l1 = (T + s) / 2, l2 = (T - s) / 2; r.vals = [l1, l2];
  r.scalar = Math.abs(b) < 1e-12 && Math.abs(c) < 1e-12 && Math.abs(a - d) < 1e-12;
  [l1, l2].forEach(function(l, i){ var v;
    if (r.scalar) v = i === 0 ? [1, 0] : [0, 1];
    else if (Math.abs(b) > 1e-12) v = [b, l - a]; else if (Math.abs(c) > 1e-12) v = [l - d, c]; else v = Math.abs(l - a) < 1e-12 ? [1, 0] : [0, 1];
    var n = Math.hypot(v[0], v[1]) || 1; r.vecs.push([v[0] / n, v[1] / n]); });
  return r;
}
function mat(a, b, c, d){ return "[[" + fx(a, 2) + " ; " + fx(b, 2) + "] ; [" + fx(c, 2) + " ; " + fx(d, 2) + "]]"; }
function clipPane(c, P, fn){ var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.rect(P.bx, P.by, P.bw, P.bh); ctx.clip(); fn(ctx); ctx.restore(); }
var FSH = [[0.15, 0.05], [0.4, 0.05], [0.4, 0.4], [0.7, 0.4], [0.7, 0.6], [0.4, 0.6], [0.4, 0.8], [0.85, 0.8], [0.85, 0.95], [0.15, 0.95]];
function polyM(c, P, pts, a, b, cc, d, fill, stroke, w){ var ctx = c.ctx; ctx.beginPath(); pts.forEach(function(q, i){ var x = a * q[0] + b * q[1], y = cc * q[0] + d * q[1]; if (i) ctx.lineTo(P.X(x), P.Y(y)); else ctx.moveTo(P.X(x), P.Y(y)); }); ctx.closePath(); if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = w || 1.6; ctx.stroke(); } }

/* ---------- 1. une matrice déforme le plan ---------- */
SFA.sim({
  id:"um-c09-transformation-grille", ch:"c09", titre:"Une matrice déforme le plan : la grille, le carré, la lettre F", tag:"Applications linéaires",
  resume:"Les colonnes de A sont les images de e₁ et e₂ : déplace-les et vois toute la grille suivre, l'aire se multiplier par det A.",
  but:"Règle les quatre coefficients, choisis une transformation type ou fais glisser à la souris les pointes des flèches bleue (image de e₁) et violette (image de e₂). Le curseur t déroule la transformation de l'identité jusqu'à A. La lettre F montre l'orientation : elle est retournée quand det A < 0.",
  aRetenir:"Une application linéaire est entièrement déterminée par les images de e₁ et e₂ : ce sont les colonnes de A. Le carré unité devient un parallélogramme d'aire |det A|. Si det A = 0, le plan est écrasé sur une droite (ou un point).",
  piege:"« Les droites parallèles restent parallèles » et « l'origine reste fixe » sont vraies pour toute application linéaire ; une translation (x ↦ x + b) n'est donc pas linéaire.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:0.8, studio:true}), P = null, ma = k.slider("a (ligne 1, col. 1)", -3, 3, 0.1, 1.5, ""), mb = k.slider("b (ligne 1, col. 2)", -3, 3, 0.1, 0.6, ""), mc = k.slider("c (ligne 2, col. 1)", -3, 3, 0.1, 0.4, ""), md = k.slider("d (ligne 2, col. 2)", -3, 3, 0.1, 1.2, "");
    var tt = k.slider("t : de l'identité (0) à A (1)", 0, 1, 0.01, 1, "");
    var pts = [{x:1.5, y:0.4, lim:3.6}, {x:0.6, y:1.2, lim:3.6}];
    k.select("Transformation type", [["", "— choisir —"], ["id", "Identité"], ["rot", "Rotation de 45°"], ["dil", "Dilatation (×2 sur x, ×½ sur y)"], ["she", "Cisaillement horizontal"], ["proj", "Projection sur l'axe x"], ["ref", "Réflexion d'axe x"], ["sym", "Symétrique [[2 ; 1] ; [1 ; 2]]"], ["rotdil", "Rotation-dilatation (√2 ; 45°)"], ["sing", "Matrice singulière (det = 0)"]], "", function(v){ var p = PRE[v]; if (!p) return; ma.set(p.a); mb.set(p.b); mc.set(p.c); md.set(p.d); tt.set(1); });
    var lp = k.loop(function(dt){ var v = tt.value + 0.5 * dt; if (v > 1) v = 0; tt.set(v); k.redraw(); });
    k.button("▶ Dérouler la transformation", function(){ if (lp.running) lp.pause(); else { if (tt.value >= 0.99) tt.set(0); lp.play(); } }, true);
    var tg = k.toggle("Montrer la grille image", true), tf = k.toggle("Montrer la lettre F", true);
    var ro = k.readouts(["Matrice A(t)", "det", "Aire du carré unité", "Trace", "Orientation"]); var nt = k.note("", "ok");
    dragPts(k, c, function(){ return P; }, pts, function(i){ var T = Math.max(tt.value, 0.001); void T; if (i === 0){ ma.set(Math.round(pts[0].x * 10) / 10); mc.set(Math.round(pts[0].y * 10) / 10); } else { mb.set(Math.round(pts[1].x * 10) / 10); md.set(Math.round(pts[1].y * 10) / 10); } tt.set(1); }, function(){ return 0.1; });
    function dragPts(k2, c2, getP, pp, on, snap){ var cur = -1; c2.cv.style.touchAction = "none";
      function near(q){ var Pq = getP(); if (!Pq) return -1; var b = 22, r = -1; pp.forEach(function(w, i){ var d = Math.hypot(Pq.X(w.x) - q.x, Pq.Y(w.y) - q.y); if (d < b){ b = d; r = i; } }); return r; }
      c2.pointer(function(t, q){ if (t === "down"){ cur = near(q); if (cur >= 0) c2.cv.style.cursor = "grabbing"; } else if (t === "move"){ c2.cv.style.cursor = near(q) >= 0 ? "grab" : "default"; }
        else if (t === "drag" && cur >= 0){ var Pq = getP(), x = Pq.ix(q.x), y = Pq.iy(q.y), s = snap(); x = Math.round(x / s) * s; y = Math.round(y / s) * s; x = Math.max(-3, Math.min(3, x)); y = Math.max(-3, Math.min(3, y)); pp[cur].x = x; pp[cur].y = y; on(cur); k2.redraw(); } else if (t === "up"){ cur = -1; c2.cv.style.cursor = "default"; } }); }
    k.draw(function(){
      c.clear(); var t = tt.value, a = 1 + t * (ma.value - 1), b = t * mb.value, cc = t * mc.value, d = 1 + t * (md.value - 1), ctx = c.ctx;
      P = U.Pane(c, 0, 0, c.W, c.H, 4.6 * c.W / c.H, 4.6, {step:1, ticks:true});
      var n = 12; pts[0].x = ma.value; pts[0].y = mc.value; pts[1].x = mb.value; pts[1].y = md.value;
      clipPane(c, P, function(){
        polyM(c, P, [[0, 0], [1, 0], [1, 1], [0, 1]], 1, 0, 0, 1, "rgba(138,149,163,.10)", "rgba(138,149,163,.55)", 1.2);
        if (tf.value) polyM(c, P, FSH, 1, 0, 0, 1, "rgba(138,149,163,.28)", "rgba(95,107,122,.8)", 1.2);
        if (tg.value){ ctx.lineWidth = 1.1; for (var i = -n; i <= n; i++){ ctx.strokeStyle = i === 0 ? "rgba(30,63,143,.9)" : "rgba(30,63,143,.28)"; ctx.beginPath(); ctx.moveTo(P.X(a * -n + b * i), P.Y(cc * -n + d * i)); ctx.lineTo(P.X(a * n + b * i), P.Y(cc * n + d * i)); ctx.stroke();
            ctx.strokeStyle = i === 0 ? "rgba(91,33,182,.9)" : "rgba(91,33,182,.28)"; ctx.beginPath(); ctx.moveTo(P.X(a * i - b * n), P.Y(cc * i - d * n)); ctx.lineTo(P.X(a * i + b * n), P.Y(cc * i + d * n)); ctx.stroke(); } }
        var det = a * d - b * cc, pos = det >= 0;
        polyM(c, P, [[0, 0], [1, 0], [1, 1], [0, 1]], a, b, cc, d, rgba(pos ? C.amber : C.red, 0.2), pos ? C.amber : C.red, 2.2);
        if (tf.value) polyM(c, P, FSH, a, b, cc, d, rgba(pos ? C.green : C.red, 0.55), pos ? C.green : C.red, 1.6);
        U.vec(c, P, 0, 0, a, cc, C.blue, 3.2); U.vec(c, P, 0, 0, b, d, C.violet, 3.2); U.vec(c, P, 0, 0, 1, 0, rgba(C.blue, .35), 1.6); U.vec(c, P, 0, 0, 0, 1, rgba(C.violet, .35), 1.6);
      });
      var det2 = a * d - b * cc; D.dot(c, P.X(a), P.Y(cc), 7, C.blue); D.dot(c, P.X(b), P.Y(d), 7, C.violet);
      D.text(c, "A e₁ = (" + fx(a, 1) + " ; " + fx(cc, 1) + ")", P.X(a) + 12, P.Y(cc) + 16, {size:12, color:C.blue, align:"left", bg:"rgba(255,255,255,.8)"}); D.text(c, "A e₂ = (" + fx(b, 1) + " ; " + fx(d, 1) + ")", P.X(b) + 12, P.Y(d) - 14, {size:12, color:C.violet, align:"left", bg:"rgba(255,255,255,.8)"});
      ro.set(0, mat(a, b, cc, d)); ro.set(1, fx(det2, 3)); ro.set(2, fx(Math.abs(det2), 3)); ro.set(3, fx(a + d, 2)); ro.set(4, Math.abs(det2) < 1e-6 ? "écrasé" : det2 > 0 ? "conservée" : "retournée");
      if (Math.abs(det2) < 1e-3) nt.set("det = 0 : le plan est écrasé sur une droite. La matrice n'est pas inversible : on ne peut pas retrouver le point de départ.", "warn");
      else if (det2 < 0) nt.set("det < 0 : l'orientation est inversée (la lettre F est vue dans un miroir). L'aire est multipliée par |det| = " + fx(Math.abs(det2), 2) + ".", "ok");
      else nt.set("det > 0 : l'orientation est conservée ; toutes les aires sont multipliées par " + fx(det2, 2) + ".", "ok");
    });
  }
});

/* ---------- 2. vecteurs propres : directions conservées ---------- */
SFA.sim({
  id:"um-c09-vecteurs-propres", ch:"c09", titre:"Vecteurs propres : les directions que la matrice ne fait pas tourner", tag:"Valeurs et vecteurs propres",
  resume:"Fais tourner un vecteur v : sauf pour quelques directions, Av n'est pas aligné avec v. Les directions alignées sont les vecteurs propres.",
  but:"Fais tourner v (curseur θ ou animation). Le graphe de droite donne le sinus de l'angle entre v et Av : il s'annule exactement aux directions propres. L'ellipse est l'image du cercle unité. Quand v est propre, Av = λv : le rapport ‖Av‖/‖v‖ vaut |λ|.",
  aRetenir:"Av = λv avec v ≠ 0 : v est un vecteur propre, λ la valeur propre associée. Les valeurs propres sont les racines de det(A − λI) = 0. Si la matrice est une rotation (sans direction conservée), les valeurs propres sont complexes.",
  piege:"Un vecteur propre est une direction : tout multiple non nul de v est encore propre. Le vecteur nul n'est jamais un vecteur propre.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:1.02}), P = null;
    var ma = k.slider("a", -3, 3, 0.1, 2, ""), mb = k.slider("b", -3, 3, 0.1, 1, ""), mc = k.slider("c", -3, 3, 0.1, 1, ""), md = k.slider("d", -3, 3, 0.1, 2, ""), th = k.slider("Direction de v : θ", 0, 360, 1, 20, "°");
    k.select("Matrice type", [["", "— choisir —"], ["sym", "Symétrique [[2 ; 1] ; [1 ; 2]]"], ["dil", "Dilatation [[2 ; 0] ; [0 ; 0,5]]"], ["she", "Cisaillement [[1 ; 1] ; [0 ; 1]]"], ["rot", "Rotation de 45° (aucune direction propre)"], ["ref", "Réflexion [[1 ; 0] ; [0 ; −1]]"], ["sing", "Singulière [[1 ; 2] ; [0,5 ; 1]]"]], "", function(v){ var p = PRE[v]; if (p){ ma.set(p.a); mb.set(p.b); mc.set(p.c); md.set(p.d); } });
    var lp = k.loop(function(dt){ var v = th.value + 30 * dt; if (v > 360) v -= 360; th.set(v); k.redraw(); }); k.button("▶ Faire tourner v", function(){ if (lp.running) lp.pause(); else lp.play(); }, true);
    var tl = k.toggle("Montrer les droites propres", true), te = k.toggle("Montrer l'image du cercle unité", true);
    var ro = k.readouts(["Valeurs propres", "Angle entre v et Av", "‖Av‖ / ‖v‖", "Av = λv ?"]); var nt = k.note("", "ok");
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, a = ma.value, b = mb.value, cc = mc.value, d = md.value, E = eig(a, b, cc, d), w1 = Math.round(H * 0.6);
      P = U.Pane(c, 0, 0, W, w1, 4.4 * W / w1, 4.4, {step:1}); var al = th.value * Math.PI / 180, v = [Math.cos(al) * 2, Math.sin(al) * 2], Av = [a * v[0] + b * v[1], cc * v[0] + d * v[1]];
      clipPane(c, P, function(){
        if (tl.value && E.real && !E.scalar) E.vecs.forEach(function(e, i){ U.seg(c, P, -e[0] * 9, -e[1] * 9, e[0] * 9, e[1] * 9, rgba(i ? C.teal : C.green, .55), 2.2, [7, 5]); });
        if (te.value){ ctx.strokeStyle = rgba(C.grey, .6); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(P.X(0), P.Y(0), P.k, 0, 7); ctx.stroke(); ctx.strokeStyle = rgba(C.amber, .8); ctx.lineWidth = 2; ctx.beginPath(); for (var i = 0; i <= 120; i++){ var q = i / 120 * 2 * Math.PI, x = Math.cos(q), y = Math.sin(q); var X = P.X(a * x + b * y), Y = P.Y(cc * x + d * y); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); } ctx.stroke(); }
        U.vec(c, P, 0, 0, v[0], v[1], C.blue, 3.2); U.vec(c, P, 0, 0, Av[0], Av[1], C.red, 3.2);
      });
      D.text(c, "v", P.X(v[0]) + 12, P.Y(v[1]) - 10, {size:14, color:C.blue}); D.text(c, "Av", P.X(Av[0]) + 14, P.Y(Av[1]) - 10, {size:14, color:C.red});
      var nv = Math.hypot(v[0], v[1]), nA = Math.hypot(Av[0], Av[1]), sn = nA < 1e-9 ? 0 : (v[0] * Av[1] - v[1] * Av[0]) / (nv * nA), cs = nA < 1e-9 ? 1 : (v[0] * Av[0] + v[1] * Av[1]) / (nv * nA), ang = Math.atan2(sn, cs);
      /* graphe de sin(angle) en fonction de θ */
      var gx = 14, gw = W - 28, gy = w1 + (H - w1) * 0.5 + 4, gh = (H - w1) * 0.28; ctx.save(); ctx.strokeStyle = C.light; ctx.lineWidth = 1; ctx.strokeRect(gx, gy - gh, gw, 2 * gh); ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.strokeStyle = C.grey; ctx.stroke();
      ctx.strokeStyle = C.violet; ctx.lineWidth = 2.2; ctx.beginPath(); for (var j = 0; j <= 360; j += 2){ var q2 = j * Math.PI / 180, vx = Math.cos(q2), vy = Math.sin(q2), ax = a * vx + b * vy, ay = cc * vx + d * vy, na = Math.hypot(ax, ay), s2 = na < 1e-9 ? 0 : (vx * ay - vy * ax) / na; var X2 = gx + j / 360 * gw, Y2 = gy - s2 * gh; if (j) ctx.lineTo(X2, Y2); else ctx.moveTo(X2, Y2); } ctx.stroke();
      if (E.real && !E.scalar) E.vecs.forEach(function(e, i){ [0, 180].forEach(function(o){ var dg = (Math.atan2(e[1], e[0]) * 180 / Math.PI + o + 360) % 360; D.dot(c, gx + dg / 360 * gw, gy, 5.5, i ? C.teal : C.green); }); });
      ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(gx + th.value / 360 * gw, gy - sn * gh, 5, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(C.red, .3); ctx.beginPath(); ctx.moveTo(gx + th.value / 360 * gw, gy - gh); ctx.lineTo(gx + th.value / 360 * gw, gy + gh); ctx.stroke(); ctx.restore();
      D.text(c, "sin(angle entre v et Av) selon θ", gx + gw / 2, gy - gh - 9, {size:12, color:C.violet}); D.text(c, "0°", gx + 8, gy + gh + 12, {size:11, color:C.grey}); D.text(c, "360°", gx + gw - 10, gy + gh + 12, {size:11, color:C.grey}); D.text(c, "points = directions propres (θ et θ + 180°)", gx + gw / 2, gy + gh + 12, {size:11, color:C.green});
      var aligned = nA > 1e-9 && Math.abs(sn) < 0.02;
      ro.set(0, E.real ? (E.scalar || Math.abs(E.vals[0] - E.vals[1]) < 1e-9 ? "λ = " + fx(E.vals[0], 3) + " (double)" : fx(E.vals[0], 3) + " et " + fx(E.vals[1], 3)) : "complexes : " + fx(E.T / 2, 2) + " ± " + fx(Math.sqrt(-E.dis) / 2, 2) + " i");
      ro.set(1, nA < 1e-9 ? "Av = 0" : fx(ang * 180 / Math.PI, 1) + "°"); ro.set(2, nA < 1e-9 ? "0" : fx(nA / nv, 3)); ro.set(3, aligned ? (cs > 0 ? "oui, λ ≈ " + fx(nA / nv, 2) : "oui, λ ≈ " + fx(-nA / nv, 2)) : "non");
      if (!E.real) nt.set("Δ = " + fx(E.dis, 2) + " < 0 : aucune direction réelle n'est conservée (le graphe ne coupe jamais l'axe). Les valeurs propres sont complexes conjuguées.", "warn");
      else if (E.scalar) nt.set("Matrice scalaire : toutes les directions sont propres, λ = " + fx(E.vals[0], 2) + ".", "ok");
      else if (aligned) nt.set("v est un vecteur propre : Av est sur la même droite que v, étiré du facteur λ.", "ok");
      else nt.set("Pour cette direction, Av tourne par rapport à v. Cherche les points verts/bleus du graphe : ce sont les directions propres.", "ok");
    });
  }
});

(function(){
"use strict";
var M = window.MC69, D = M.D;
/* ---------- 3. polynôme caractéristique (refonte vague 7, 28/12/2026) : on cherche les λ pour lesquels A − λI écrase le plan ; l'aire det(A − λI) se trace en dessous ; trace et déterminant ---------- */
SFA.sim({
  id:"um-c09-polynome-caracteristique", ch:"c09", titre:"Polynôme caractéristique, trace et déterminant", tag:"Valeurs et vecteurs propres",
  resume:"On fait varier λ : le plan transformé par A − λI rétrécit, s'écrase, se retourne. Les valeurs de λ où il s'écrase sont les valeurs propres ; la direction écrasée est celle des vecteurs propres.",
  but:"Glisse λ sur le graphe (ou avec le curseur). En haut, le carré unité transformé par A − λI ; en bas, son aire signée det(A − λI). Trouve les λ où l'aire est nulle, puis regarde quelle direction est tombée sur 0. Essaie ensuite une rotation : l'aire ne s'annule jamais.",
  aRetenir:"λ est valeur propre de A ⇔ det(A − λI) = 0. En 2 × 2 : det(A − λI) = λ² − (tr A)λ + det A. Δ = (tr A)² − 4 det A : Δ > 0, deux valeurs propres réelles ; Δ = 0, une double ; Δ < 0, deux complexes conjuguées. λ₁ + λ₂ = tr A et λ₁λ₂ = det A.",
  piege:"Les valeurs propres ne se lisent sur la diagonale que si la matrice est triangulaire (ou diagonale). Et un vecteur propre n'est jamais nul : c'est toute une direction, v ou 2v ou −v.",
  build:function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, hd:null, drag:null, run:false, lo:null, hi:null, v:null, b:null, td:null, av:0, vus:[], def:null}, G = {}, tick = M.clock(), LB = M.placer(), LG = M.placer(), C1 = M.GR, C2 = M.VI, CP = M.BL, CN = M.RD, CT = "#0e7490";
    var EX = {sym:["symétrique : [[2 ; 1] ; [1 ; 2]]", [2, 1, 1, 2]], tri:["triangulaire : [[3 ; 2] ; [0 ; −1]]", [3, 2, 0, -1]], sel:["det A < 0 : [[1 ; 2] ; [3 ; 0]]", [1, 2, 3, 0]], dbl:["valeur propre double : [[2 ; 1] ; [−1 ; 4]]", [2, 1, -1, 4]], rot:["quart de tour : [[0 ; −1] ; [1 ; 0]]", [0, -1, 1, 0]], cpl:["complexes : [[2 ; 1] ; [−1 ; 3]]", [2, 1, -1, 3]]};
    var se = k.select("Matrice A", Object.keys(EX).map(function(q){ return [q, EX[q][0]]; }).concat([["l", "autre : règle a, b, c, d"]]), "sym", function(v){ stop(); st.def = null; if (EX[v]) pose(EX[v][1]); neuf(); });
    var sA = [["a", 2, 4], ["b", 1, 4], ["c", 1, 9], ["d", 2, 6]].map(function(q){ return k.slider(q[0], -q[2], q[2], 0.5, q[1], "", function(){ stop(); nom(); neuf(); }); });
    var sl = k.slider("λ", -5, 7, 0.05, 0, "", function(){ stop(); });
    k.button("Balayer λ", function(){ stop(); var b = bornes(); if (sl.value >= b[1] - 0.05 || sl.value < b[0]) sl.set(b[0]); st.run = true; }, true);
    var demo = M.demo(k, [{d:30.2, f:acte}], function(){ st.run = false; st.def = null; neuf(); });
    k.button("Défi : valeurs propres imposées", function(){ stop(); var L = [[1, 4], [-1, 2], [2, 3]]; st.id = ((st.id == null ? -1 : st.id) + 1) % L.length; st.def = L[st.id]; gv.set("t"); pose([0, 1, 1, 0]); nom(); neuf(); });
    var gv = k.seg("En bas", [["p", "courbe det(A − λI)"], ["t", "plan (trace ; dét)"]], "p", stop);
    var ro = k.readouts(["Trace T", "Déterminant D", "Δ = T² − 4D", "Valeurs propres", "det(A − λI)"]), note = M.note(k);
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; st.av = 0; st.en = 0; st.mute = false; } }
    function neuf(){ st.lo = st.hi = null; } function val(){ return sA.map(function(s){ return s.value; }); } function pose(m){ m.forEach(function(v, i){ sA[i].set(v); }); }
    function nom(){ var m = val(), f = "l"; Object.keys(EX).forEach(function(q){ if (EX[q][1].every(function(v, i){ return v === m[i]; })) f = q; }); se.set(f); }
    function propre(m){ var T = m[0] + m[3], Dt = m[0] * m[3] - m[1] * m[2], d = T * T - 4 * Dt; if (Math.abs(d) < 1e-9) d = 0; var o = {T:T, D:Dt, d:d, L:[], V:[]}; if (d >= 0){ var r = Math.sqrt(d); o.L = d ? [(T - r) / 2, (T + r) / 2] : [T / 2]; o.scal = m[1] === 0 && m[2] === 0 && m[0] === m[3]; o.L.forEach(function(l){ var a = [m[0] - l, m[1]], b = [m[2], m[3] - l], q = Math.hypot(a[0], a[1]) >= Math.hypot(b[0], b[1]) ? a : b, v = [-q[1], q[0]], n = Math.max(Math.abs(v[0]), Math.abs(v[1])); if (n < 1e-9) v = [1, 0]; else { v = [v[0] / n, v[1] / n]; if (v[0] < -1e-9 || Math.abs(v[0]) < 1e-9 && v[1] < 0) v = [-v[0], -v[1]]; } o.V.push(v); }); } return o; }
    function bornes(){ var e = propre(val()), a = e.d >= 0 ? [e.L[0], e.L[e.L.length - 1]] : [e.T / 2, e.T / 2]; return [Math.max(-5, a[0] - (e.d >= 0 ? 1 : 2)), Math.min(7, a[1] + (e.d >= 0 ? 0.8 : 2))]; }
    function r2(v){ return Math.round(v * 20) / 20; }
    /* direction propre écrite avec de petits entiers quand c'est possible */
    function vec(v){ for (var q = 1; q <= 6; q++) if (M.ex(v[0] * q, 6) && M.ex(v[1] * q, 6) && Math.abs(v[0] * q - Math.round(v[0] * q)) < 1e-6 && Math.abs(v[1] * q - Math.round(v[1] * q)) < 1e-6) return "(" + M.n(v[0] * q, 0) + " ; " + M.n(v[1] * q, 0) + ")"; return "≈ (" + M.n(v[0], 2) + " ; " + M.n(v[1], 2) + ")"; }
    function acte(t){ gv.set("p"); st.av = 0; st.mute = false; st.en = t >= 13.3 && t < 15.8 ? (t < 14.5 ? 1 : 2) : 0; var l, lam = function(){ return {t:(Math.abs(l - Math.round(l)) < 1e-9 ? "λ = " : "λ ≈ ") + M.n(l, 1), c:D.INK}; };
      if (t < 20){ if (se.value !== "sym"){ se.set("sym"); pose(EX.sym[1]); neuf(); } if (t < 0.1) neuf(); l = M.keys(t, [[0, 0], [1.4, 0], [4.6, 1], [7.2, 1], [10.4, 3], [15.8, 3]]); if (t > 15.8) l = 0; sl.set(l); st.av = t > 15.8 ? Math.max(0.001, M.e(t, 16.2, 17.9)) : t < 0.9 ? Math.max(0.001, M.e(t, 0, 0.9)) : 0;
        st.hd = t < 1.8 ? [["Quand A − λI écrase-t-elle le plan ?"], ["on augmente λ, on surveille l’aire du carré transformé", "on augmente λ, on surveille l’aire"]] : t < 4.6 ? [["L’aire ", {t:"diminue", c:CP}], ["det(A − λI) est l’aire du carré transformé", "det(A − λI) = aire du carré transformé"], lam()] : t < 7.2 ? [[{t:"λ = 1", c:C1}, " : le plan s’écrase"], ["la direction (1 ; −1) tombe sur 0 : Av = 1·v"], {t:"aire 0", c:M.AM}] : t < 10.4 ? [["Le carré ", {t:"se retourne", c:CN}], ["det(A − λI) < 0 : aire comptée négativement"], lam()] :
          t < 13.2 ? [[{t:"λ = 3", c:C2}, " : écrasé encore"], ["la direction (1 ; 1) tombe sur 0 : Av = 3·v"], {t:"aire 0", c:M.AM}] : t < 14.5 ? [[{t:"2 + 2", c:M.AM}, " = 4 = ", {t:"1", c:C1}, " + ", {t:"3", c:C2}], ["la trace de A est la somme des valeurs propres", "trace de A = somme des valeurs propres"]] : t < 15.8 ? [[{t:"2·2", c:M.AM}, " − ", {t:"1·1", c:CT}, " = 3 = ", {t:"1", c:C1}, " × ", {t:"3", c:C2}], ["det A est le produit des valeurs propres"]] : t < 17.9 ? [["Et A toute seule ?"], ["on applique A au plan, sans λ"]] : [[{t:"v₁ → v₁", c:C1}, ",  ", {t:"v₂ → 3v₂", c:C2}], ["les vecteurs propres gardent leur direction, pas u", "les vecteurs propres gardent leur direction"]]; }
      else { if (se.value !== "rot"){ se.set("rot"); pose(EX.rot[1]); neuf(); } l = t < 21.3 ? 0 : M.keys(t, [[21.3, 0], [22.3, -2], [22.5, -2], [26.8, 2]]); sl.set(l); st.av = t < 21.3 ? Math.max(0.001, M.e(t, 20.1, 21)) : 0; st.mute = t < 22.3; if (st.mute) neuf(); st.hd = t < 21.3 ? [["Et si A est un quart de tour ?"], ["tous les vecteurs tournent de 90°"]] : t < 26.8 ? [["On essaie tous les λ"], ["l’aire va-t-elle toucher 0 ?"]].concat(st.mute ? [] : [lam()]) : [[{t:"Jamais écrasé", c:CN}, " : λ² + 1 ≥ 1"], ["aucune valeur propre réelle : aucune direction n’est gardée", "aucune valeur propre réelle"]]; } }
    c.ptr(function(t, p){ var g = G.g; if (!g) return; var hit = p.y > g.T - 6 && p.y < g.B + 14 && p.x > g.L - 8 && p.x < g.R + 8; if (t === "move") c.cv.style.cursor = hit ? (gv.value === "p" ? "ew-resize" : "grab") : "default"; if (t === "down" && hit){ stop(); st.drag = gv.value; } if (t === "up") st.drag = null;
      if (st.drag && (t === "down" || t === "drag")){ if (st.drag === "p"){ var e = propre(val()), l = D.clamp(g.ix(p.x), -5, 7), n = r2(l); e.L.forEach(function(q){ if (Math.abs(q - l) * (g.R - g.L) / (g.x1 - g.x0) < 7) n = q; }); sl.set(n); } else { var T = D.clamp(Math.round(g.ix(p.x) * 2) / 2, -6, 6), q = D.clamp(Math.round(g.iy(p.y) * 2) / 2, -9, 9); pose([0, 1, -q, T]); nom(); neuf(); } k.redraw(); } });
    function render(ctx, W){
      var m = val(), l = sl.value, E = propre(m), dk = D.dk(ctx), hd = st.hd, av = st.av, N = av > 0 && E.d < 0 ? [Math.cos(av * Math.PI / 2), -Math.sin(av * Math.PI / 2), Math.sin(av * Math.PI / 2), Math.cos(av * Math.PI / 2)] : av > 0 ? [1 + av * (m[0] - 1), av * m[1], av * m[2], 1 + av * (m[3] - 1)] : [m[0] - l, m[1], m[2], m[3] - l], dN = N[0] * N[3] - N[1] * N[2], p = l * l - E.T * l + E.D, i, j, nul = false, qui = -1, de = st.def, okd = de && E.d > 0 && Math.abs(E.L[0] - de[0]) < 1e-9 && Math.abs(E.L[1] - de[1]) < 1e-9, tab = gv.value;
      E.L.forEach(function(q, w){ if (Math.abs(q - l) < 0.011 && !av){ nul = true; qui = w; } }); if (nul){ p = 0; l = E.L[qui]; N = [m[0] - l, m[1], m[2], m[3] - l]; dN = 0; } if (Math.abs(p) < 1e-9) p = 0; var mv = !nul && (st.run || demo.on && Math.abs(l - Math.round(l)) > 1e-9), eqa = mv ? "≈ " + M.nf(p, 1) : (M.ex(p, 2) ? "= " : "≈ ") + M.n(p, 2);   /* λ est calé sur la racine quand le plan s'écrase */
      if (tab === "p" && !st.mute){ st.lo = st.lo === null ? l : Math.min(st.lo, l); st.hi = st.hi === null ? l : Math.max(st.hi, l); }
      var pol = "λ²" + (E.T === 0 ? "" : (E.T > 0 ? " − " : " + ") + (Math.abs(E.T) === 1 ? "" : M.n(Math.abs(E.T), 1)) + "λ") + (E.D === 0 ? "" : M.sgn(E.D, 2)), ll = function(q){ return M.n(q, 2); }, le = function(q){ return (M.ex(q, 2) ? "= " : "≈ ") + ll(q); }, cl = [C1, C2];
      if (!hd){
        if (de) hd = okd ? [[{t:"Réussi : ", c:M.GR}, pol + " = 0"], ["trace " + M.n(E.T, 1) + " = somme, déterminant " + M.n(E.D, 1) + " = produit"], {t:"λ = " + ll(de[0]) + " ou " + ll(de[1]), c:M.GR}] : [["Défi : λ = " + ll(de[0]) + " et λ = " + ll(de[1])], ["glisse le point : quelle trace, quel déterminant ?"]];
        else if (tab === "t") hd = [E.d < 0 ? ["λ = " + (E.T === 0 ? "" : M.n(E.T / 2, 2) + " "), "± i", {r:[M.n(-E.d, 2)]}, "/2"] : E.L.length < 2 ? ["λ " + le(E.L[0]) + ", double"] : ["λ " + (M.ex(E.L[0], 2) && M.ex(E.L[1], 2) ? "= " : "≈ "), {t:ll(E.L[0]), c:C1}, " ou ", {t:ll(E.L[1]), c:C2}], ["Δ = T² − 4D = " + M.n(E.d, 2) + (E.d < 0 ? " : deux valeurs propres complexes" : E.d > 0 ? " : deux valeurs propres réelles" : " : une valeur propre double"), "Δ = T² − 4D = " + M.n(E.d, 2)]];
        else if (nul) hd = [[{t:"λ " + le(l), c:cl[qui]}, " : le plan s’écrase"], E.scal ? ["A = λI : toutes les directions sont propres"] : ["vecteur propre v " + (vec(E.V[qui]).charAt(0) === "≈" ? "" : "= ") + vec(E.V[qui]) + " : A v = λv"], {t:"aire 0", c:M.AM}];
        else hd = [["det(A − λI) ", {t:eqa, c:p > 0 ? CP : CN}], [E.d < 0 ? "l’aire ne s’annule pour aucun λ réel" : p > 0 ? "aire du carré transformé, orientation conservée" : "aire négative : le carré est retourné"], {t:mv ? "λ ≈ " + M.nf(l, 1) : "λ " + le(l), c:D.INK}]; }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]), yb = 396; D.card(ctx, 10, y0, W - 20, yb - y0);
      /* ---- le plan transformé par A − λI ---- */
      M.F(ctx, ["A = ", {m:[[M.n(m[0], 1), M.n(m[1], 1)], [M.n(m[2], 1), M.n(m[3], 1)]], g:14}], W - 24, y0 + 24, 16.5, {a:"right"}); /* trace : la diagonale ; déterminant : les deux produits en croix */ if (st.en){ var sM = 16.5, cM = [Math.max(D.tw(ctx, M.n(m[0], 1), sM, 800), D.tw(ctx, M.n(m[2], 1), sM, 800)), Math.max(D.tw(ctx, M.n(m[1], 1), sM, 800), D.tw(ctx, M.n(m[3], 1), sM, 800))], xM = W - 24 - 0.54 * sM - cM[1] / 2 - 0.04 * sM, xm0 = xM - cM[1] / 2 - 14 - cM[0] / 2, hM = 0.59 * sM, eA = M.e(demo.t, 13.3, 13.7), eB = M.e(demo.t, 14.6, 15); [[xm0, -hM, M.AM, eA], [xM, hM, M.AM, eA], [xM, -hM, CT, eB], [xm0, hM, CT, eB]].forEach(function(o){ if (o[3] > 0){ ctx.save(); ctx.globalAlpha *= o[3]; M.ring(ctx, o[0], y0 + 24 + o[1], 8.4 + 5 * (1 - o[3]), o[2], 2); ctx.restore(); } }); }
      M.txt(ctx, demo.on && demo.t >= 15.8 && demo.t < 21.3 || av > 0 && !demo.on ? ["Par A :"] : ["Le plan transformé par A − λI :", "Par A − λI :"], 24, y0 + 24, 15, W - 160, {a:"left", c:D.MUT});
      var L = 44, R = W - 22, T = y0 + 48, B = yb - 24, ty = demo.on ? 3.35 : D.clamp(Math.max(Math.abs(N[2]) + Math.abs(N[3]), Math.abs(N[0]) + Math.abs(N[1]), Math.abs(m[2]) + 1) * 1.08 + 0.4, 2.6, 12), v = M.vue(st, {cx:0, cy:0, u:Math.min((B - T) / 2 / ty, (R - L) / 2 / Math.min(ty, 3.6))}, st.dt, !!st.drag), A = G.A = M.plane(ctx, {L:L, R:R, T:T, B:B, cx:0, cy:0, u:v.u}); LB.start(A);
      function pj(q){ return [A.X(N[0] * q[0] + N[1] * q[1]), A.Y(N[2] * q[0] + N[3] * q[1])]; } var K = 4, cc = dN > 1e-9 ? CP : dN < -1e-9 ? CN : M.AM, ch = dk ? D.nhex(cc) : cc;
      M.clip(ctx, A, function(){ D.raw(ctx, function(){ for (i = -K; i < K; i++) for (j = -K; j < K; j++) if ((i + j) % 2) M.poly(ctx, [pj([i, j]), pj([i + 1, j]), pj([i + 1, j + 1]), pj([i, j + 1])], D.rgba(ch, dk ? 0.15 : 0.09)); ctx.strokeStyle = D.rgba(ch, dk ? 0.4 : 0.28); ctx.lineWidth = 1; ctx.beginPath(); for (i = -K; i <= K; i++){ var e = pj([i, -K]), f = pj([i, K]); ctx.moveTo(e[0], e[1]); ctx.lineTo(f[0], f[1]); e = pj([-K, i]); f = pj([K, i]); ctx.moveTo(e[0], e[1]); ctx.lineTo(f[0], f[1]); } ctx.stroke(); M.poly(ctx, [pj([0, 0]), pj([1, 0]), pj([1, 1]), pj([0, 1])], D.rgba(ch, dk ? 0.6 : 0.42), ch, 2.4); });
        if (nul && !E.scal){ var F = M.dte(A, Math.abs(N[0]) + Math.abs(N[2]) > 1e-9 ? N[2] : N[3], -(Math.abs(N[0]) + Math.abs(N[2]) > 1e-9 ? N[0] : N[1]), 0); if (F) D.line(ctx, F, M.AM, 5); } });
      var O = [A.X(0), A.Y(0)]; var k1 = pj([1, 0]), k2 = pj([1, 1]), k3 = pj([0, 1]); LB.line([O, k1, k2, k3, O], 0.9);
      /* directions propres : l'image de v reste sur sa droite ; elle tombe sur 0 quand λ est la valeur propre */
      var vu0 = E.d < 0 || av > 0 && !(demo.on && demo.t < 2); var u0 = E.d < 0 ? [0, 1.42] : [-1.42, 0]; if (vu0){ var zu = pj(u0); LB.seg(O[0], O[1], zu[0], zu[1], 1.4); LB.disc(A.X(u0[0]), A.Y(u0[1]), 7); }
      E.V.forEach(function(w, q){ if (E.scal && q) return; var n = Math.hypot(w[0], w[1]), sc = Math.min(1.42 / n, 1.42), a = [w[0] * sc, w[1] * sc], F = M.dte(A, w[1], -w[0], 0), z = pj(a), a0 = [A.X(a[0]), A.Y(a[1])]; LB.seg(O[0], O[1], z[0], z[1], 1.2); if (F){ M.clip(ctx, A, function(){ D.line(ctx, F, D.rgba(dk ? D.nhex(cl[q]) : cl[q], 0.75), 1.6, [7, 6]); }); LB.seg(F[0][0], F[0][1], F[1][0], F[1][1], 0.8); } if (M.dans(A, a0[0], a0[1])) M.hole(ctx, a0[0], a0[1], cl[q], 4.5); LB.disc(a0[0], a0[1], 7); if (Math.hypot(z[0] - O[0], z[1] - O[1]) > 3){ M.clip(ctx, A, function(){ M.vec(ctx, O[0], O[1], z[0], z[1], cl[q], 5, 15); }); } else M.dot(ctx, O[0], O[1], cl[q], 7); }); E.V.forEach(function(w, q){ if (E.scal && q) return; var n = Math.hypot(w[0], w[1]), sc = Math.min(1.42 / n, 1.42), a = [w[0] * sc, w[1] * sc], a0 = [A.X(a[0]), A.Y(a[1])]; LB.put(ctx, "v" + q, q ? "v₂" : E.L.length > 1 ? "v₁" : "v", a0[0], a0[1], {s:18, c:cl[q], g:Math.atan2(a[1], a[0]) + (q ? 1.1 : -1.1), r:12}); });
      if (vu0){ /* un vecteur quelconque, lui, change de direction */ var z1 = pj(u0), zz = [A.X(u0[0]), A.Y(u0[1])]; if (M.dans(A, zz[0], zz[1])) M.hole(ctx, zz[0], zz[1], D.MUT, 4.5); M.clip(ctx, A, function(){ M.vec(ctx, O[0], O[1], z1[0], z1[1], D.INK, 3.4, 12); }); LB.seg(O[0], O[1], z1[0], z1[1]); if (av > 0.98 || E.d < 0 && !av) LB.put(ctx, "u", av > 0 ? "A u" : "image de u", z1[0], z1[1], {s:15, c:D.INK, g:av > 0 ? -1.8 : 0, r:12}); if (av > 0.98 && E.d > 0){ var z3 = pj([E.V[1][0] * 1.004, E.V[1][1] * 1.004]); LB.put(ctx, "kv", M.n(E.L[1], 2) + "v₂", z3[0], z3[1], {s:17, c:C2, g:-0.6, r:10}); } LB.put(ctx, "u0", "u", zz[0], zz[1], {s:16, c:D.MUT, g:E.d < 0 ? 0.3 : 1.6, r:9}); }
      /* ---- en bas ---- */
      var yc = yb + 8, hc = H - 10 - yc; D.card(ctx, 10, yc, W - 20, hc); var gL = 44, gR = W - 22, gT = yc + 36, gB = yc + hc - 24, g, fa = function(v){ return v === 0 ? "(−λ)" : "(" + M.n(v, 1) + " − λ)"; };
      if (tab === "p"){ M.FA(ctx, [["det(A − λI) = " + fa(m[0]) + fa(m[3]) + (m[1] * m[2] === 0 ? "" : M.sgn(-m[1] * m[2], 2)) + " = ", {t:pol, c:CP}], ["det(A − λI) = ", {t:pol, c:CP}]], W / 2, yc + 19, 15.5, {mw:W - 50});
        var bo = bornes(), x0 = Math.min(bo[0], demo.on ? 9 : l) - 0.25, x1 = Math.max(bo[1], demo.on ? -9 : l) + 0.5; if (demo.on && se.value === "sym"){ x0 = -0.6; x1 = 4.1; } if (demo.on && se.value === "rot"){ x0 = -2.4; x1 = 2.6; } var f = function(x){ return x * x - E.T * x + E.D; }, mi = E.D - E.T * E.T / 4, td = Math.max(f(Math.max(x0, Math.min(bo[0], l))), f(Math.max(bo[1], l)), mi + 2, 0.7) + 0.6, tb = {a:x0, b:x1, c:Math.min(-0.9, mi - Math.max(0.8, 0.2 * (td - mi))), d:td}; if (!st.b) st.b = tb; else if (!st.drag){ var kq = 1 - Math.exp(-(st.dt || 0.02) * 6); ["a", "b", "c", "d"].forEach(function(q){ st.b[q] += (tb[q] - st.b[q]) * kq; }); }
        g = G.g = M.axes(ctx, {L:gL, R:gR, T:gT, B:gB, x0:st.b.a, x1:st.b.b, y0:st.b.c, y1:st.b.d, xl:"λ", sx:1, py:26}); LG.start(g);
        if (!demo.on || st.hi >= 2.99 || se.value === "rot" && demo.t >= 26.8) M.curve(ctx, g, f, [[g.x0, g.x1]], CP, 1.8, {al:0.3, dash:[5, 5]});   /* dans la démo, la suite de la courbe n'est pas montrée d'avance */ M.curve(ctx, g, f, [[Math.max(g.x0, st.lo), Math.min(g.x1, st.hi)]], CP, 3.8);
        var xl = g.X(l), yl = D.clamp(g.Y(p), gT, gB), LL = [], hal = 60, tout = !demo.on || st.hi >= 2.99 || se.value === "rot" && demo.t >= 26.8, l0 = tout ? g.x0 : Math.max(g.x0, st.lo), l1 = tout ? g.x1 : Math.min(g.x1, st.hi); LG.seg(gL, g.Y(0), gR, g.Y(0), 1); for (i = 0; i <= hal; i++){ var xx = l0 + (l1 - l0) * i / hal; LL.push([g.X(xx), D.clamp(g.Y(f(xx)), gT - 40, gB + 40)]); } LG.line(LL, 1.2);
        if (!av && !st.mute){ if (Math.abs(g.Y(0) - yl) > 2) D.line(ctx, [[xl, g.Y(0)], [xl, yl]], ch === cc ? cc : cc, 6); LG.seg(xl, g.Y(0), xl, yl, 1); }
        E.L.forEach(function(q, w){ var vu = st.lo <= q + 0.011 && st.hi >= q - 0.011 || demo.on && false; if (!vu || q < g.x0 || q > g.x1) return; M.dot(ctx, g.X(q), g.Y(0), cl[w], 6.5); LG.disc(g.X(q), g.Y(0), 8); });
        if (!av && !st.mute){ if (demo.on || nul) M.dot(ctx, xl, yl, nul ? cl[qui] : cc, 7.5); else M.grabIn(ctx, g, xl, yl, cc, st.T, "h"); if (demo.on || nul) LG.disc(xl, yl, 10); else LG.grab(xl, yl, "h"); }
        E.L.forEach(function(q, w){ var vu = st.lo <= q + 0.011 && st.hi >= q - 0.011; if (vu && !(tab === "p" && !av && Math.abs(q - l) < 0.35 * (g.x1 - g.x0) / 6 && !nul) && q > g.x0 && q < g.x1) LG.put(ctx, "l" + w, "λ" + (E.L.length > 1 ? (w ? "₂" : "₁") : "") + " " + le(q), g.X(q), g.Y(0), {s:15, c:cl[w], g:Math.PI / 2 + (w ? -0.5 : 0.5), r:11}); });
        if (st.en) E.L.forEach(function(q, w){ var e = M.e(demo.t, 13.8, 14.2); if (e > 0) M.ring(ctx, g.X(q), g.Y(0), 8 + 6 * e + (demo.t > 14.5 ? 1.5 * Math.sin((demo.t - 14.5) * 5) : 0), cl[w], 2.4); });
        if (!av && !nul && !st.mute) LG.put(ctx, "ai", "aire " + eqa, xl, yl, {s:15, c:cc, g:p > 0 ? Math.PI / 2 : -Math.PI / 2, r:12, max:16}); }
      else { D.T(ctx, "T = tr A = " + M.n(E.T, 1), 24, yc + 19, {s:15.5, w:800, a:"left"}); D.T(ctx, "D = det A = " + M.n(E.D, 2), W - 24, yc + 19, {s:15.5, w:800, a:"right"});
        g = G.g = M.axes(ctx, {L:gL, R:gR, T:gT, B:gB, x0:-6.4, x1:6.9, y0:-9.4, y1:10, xl:"T", yl:"D", sx:1, py:30}); LG.start(g); M.area(ctx, g, function(){ return 10; }, function(x){ return x * x / 4; }, -Math.sqrt(40), Math.sqrt(40), D.rgba(dk ? D.nhex(CN) : CN, dk ? 0.16 : 0.09)); M.curve(ctx, g, function(x){ return x * x / 4; }, [[-6.4, 6.9]], C2, 3); LL = []; for (i = 0; i <= 40; i++){ xx = -6.4 + 13.3 * i / 40; LL.push([g.X(xx), g.Y(Math.min(xx * xx / 4, 12))]); } LG.line(LL, 1.4);
        var px = g.X(D.clamp(E.T, -6.4, 6.9)), py = g.Y(D.clamp(E.D, -9.4, 10)), cp = E.d < 0 ? CN : E.d === 0 ? C2 : C1; if (de) M.ring(ctx, g.X(de[0] + de[1]), g.Y(de[0] * de[1]), okd ? 14 : 0.1, okd ? M.GR : "rgba(0,0,0,0)", 2.6); M.grabIn(ctx, g, px, py, cp, st.T, "2"); LG.grab(px, py, "2");
        LG.put(ctx, "z1", "Δ < 0 : complexes", g.X(0), g.Y(7), {s:14, c:CN, g:0, r:6}); LG.put(ctx, "z2", "Δ > 0 : deux réelles", g.X(0), g.Y(-6), {s:14, c:C1, g:0, r:6}); LG.put(ctx, "z3", "Δ = 0", g.X(-5), g.Y(6.25), {s:14, c:C2, g:Math.PI, r:8}); }
      ro.set(0, M.n(E.T, 2)); ro.set(1, M.n(E.D, 2)); ro.set(2, M.n(E.d, 2)); var ca = !demo.on || se.value === "rot" && st.hd && E.d < 0 || st.hi >= 2.99, l3 = function(q){ return M.n(q, 3); }; ro.set(3, !ca ? "?" : E.d < 0 ? (M.ex(E.T / 2, 3) && M.ex(Math.sqrt(-E.d) / 2, 3) ? "" : "≈ ") + (E.T === 0 ? "" : l3(E.T / 2) + " ") + "± " + (l3(Math.sqrt(-E.d) / 2) === "1" ? "" : l3(Math.sqrt(-E.d) / 2)) + "i" : E.L.length < 2 ? l3(E.L[0]) + " (double)" : (E.L.every(function(q){ return M.ex(q, 3); }) ? "" : "≈ ") + l3(E.L[0]) + " ; " + l3(E.L[1])); ro.set(4, av ? "—" : (M.ex(p, 3) ? "" : "≈ ") + M.n(p, 3));
      note(E.d < 0 ? "Δ < 0 : aucune valeur propre réelle, A ne garde aucune direction. Les deux valeurs propres sont complexes conjuguées ; leur module est √(det A)." : E.d === 0 ? (E.scal ? "A = λI : toutes les directions sont propres." : "Δ = 0 : une seule valeur propre, double, et ici une seule direction propre. A n'est pas diagonalisable.") : E.D < 0 ? "det A < 0 : les deux valeurs propres sont de signes contraires." : "Chaque vecteur propre reste sur sa droite : son image par A − λI est (λ₁ − λ)v₁, elle s'annule quand λ = λ₁.", E.d <= 0 ? "warn" : "");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; demo.step(dt); if (st.run){ var b = bornes(), v = sl.value + dt * (b[1] - b[0]) / 9; if (v >= b[1]){ v = b[1]; st.run = false; } sl.set(v); } paint(); }).play();
  }
});
})();

(function(){
"use strict";
var M = window.MC69, D = M.D;
/* ---------- 4. puissances et diagonalisation (refonte vague 7, 28/12/2026) : des clients passent d'une offre à l'autre chaque mois ; xₙ = Aⁿx₀ s'aligne sur la direction propre dominante ; PDⁿP⁻¹ ---------- */
SFA.sim({
  id:"um-c09-puissances-diagonalisation", ch:"c09", titre:"Diagonaliser, c'est calculer Aⁿ sans effort", tag:"Diagonalisation",
  resume:"Chaque mois, 30 % des clients de X passent chez Y et 20 % de ceux de Y passent chez X. On applique la même matrice encore et encore : le vecteur s'aligne sur une direction propre. Diagonaliser donne le mois 10 d'un seul coup.",
  but:"Fais avancer les mois et regarde le vecteur xₙ tourner vers la direction propre v₁. Affiche ses deux composantes : à chaque étape, chacune est seulement multipliée par sa valeur propre. Glisse le point de départ x₀, puis essaie d'autres matrices.",
  aRetenir:"Si A = PDP⁻¹ avec D = diag(λ₁ ; λ₂), alors Aⁿ = PDⁿP⁻¹ et Dⁿ = diag(λ₁ⁿ ; λ₂ⁿ). Pour x₀ = c₁v₁ + c₂v₂ : Aⁿx₀ = c₁λ₁ⁿv₁ + c₂λ₂ⁿv₂. Si |λ₁| > |λ₂| et c₁ ≠ 0, la direction de xₙ se rapproche de celle de v₁.",
  piege:"On n'élève pas une matrice à la puissance n coefficient par coefficient : ce n'est vrai que pour une matrice diagonale. Et toutes les matrices ne sont pas diagonalisables : [[1 ; 1] ; [0 ; 1]] n'a qu'une direction propre.",
  build:function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, hd:null, drag:null, run:false, x0:[320, 0], n:0, de:0, v:null, saut:0, dv1:0, dir:null}, G = {}, tick = M.clock(), LB = M.placer(), C1 = M.GR, C2 = M.AM, CX = M.BL;
    var EX = {cli:{o:"clients entre deux offres (λ = 1 et 0,5)", m:[0.7, 0.2, 0.3, 0.8], x:[320, 0], mx:640}, cro:{o:"croissance (λ = 1,2 et 0,6)", m:[0.8, 0.2, 0.4, 1], x:[3, -2]}, zer:{o:"tout s'éteint (λ = 0,8 et 0,3)", m:[0.6, 0.3, 0.2, 0.5], x:[5, 1]}, sel:{o:"selle (λ = 1,5 et 0,5)", m:[1, 0.5, 0.5, 1], x:[-3, 4]}, alt:{o:"une valeur propre négative (λ = 1 et −0,5)", m:[0.1, 0.9, 0.6, 0.4], x:[6, 1]}, non:{o:"non diagonalisable : [[1 ; 1] ; [0 ; 1]]", m:[1, 1, 0, 1], x:[-3, 1]}, cpl:{o:"valeurs propres complexes : ça tourne", m:[0.8, -0.5, 0.5, 0.8], x:[4, 0]}};
    var se = k.select("Matrice A", Object.keys(EX).map(function(q){ return [q, EX[q].o]; }).concat([["l", "autre : règle a, b, c, d"]]), "cli", function(v){ stop(); if (EX[v]) charge(v); });
    var sn = k.slider("Nombre d'étapes n", 0, 20, 1, 0, "", function(){ stop(); st.n = sn.value; });
    k.button("Étape suivante ▶", function(){ stop(); if (sn.value < 20) sn.set(Math.floor(sn.value) + 1); else sn.set(0); }, true); k.button("Défiler", function(){ stop(); if (sn.value >= 20) sn.set(0); st.n = sn.value; st.run = true; });
    var demo = M.demo(k, [{d:28.4, f:acte}], function(){ st.run = false; });
    var td = k.toggle("Montrer les deux composantes propres", true, function(v){ stop(); td.set(v); }), sf = k.seg("Calcul affiché", [["c", "composantes"], ["p", "P·D<sup>n</sup>·P<sup>−1</sup>"]], "c", stop);
    var sA = [["a", 0.7], ["b", 0.2], ["c", 0.3], ["d", 0.8]].map(function(q){ return k.slider(q[0], -1.5, 1.5, 0.1, q[1], "", function(){ stop(); se.set(nom()); if (se.value !== "cli" && Math.max(Math.abs(st.x0[0]), Math.abs(st.x0[1])) > 20) st.x0 = [3, 1]; }); });
    var ro = k.readouts(["Valeurs propres", "c<sub>1</sub> et c<sub>2</sub>", "x<sub>n</sub> = A<sup>n</sup>x<sub>0</sub>", "Longueur de x<sub>n</sub>"]), note = M.note(k);
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; st.de = 1; st.dv1 = 1; td.set(true); sn.set(Math.round(sn.value)); st.n = sn.value; } }
    function val(){ return sA.map(function(s){ return s.value; }); } function charge(v){ EX[v].m.forEach(function(q, i){ sA[i].set(q); }); st.x0 = EX[v].x.slice(); sn.set(0); st.n = 0; se.set(v); }
    function nom(){ var m = val(), f = "l"; Object.keys(EX).forEach(function(q){ if (EX[q].m.every(function(v, i){ return Math.abs(v - m[i]) < 1e-9; })) f = q; }); return f; }
    function app(m, p){ return [m[0] * p[0] + m[1] * p[1], m[2] * p[0] + m[3] * p[1]]; }
    /* valeurs propres (la plus grande en module d'abord) et vecteurs propres à petits entiers quand c'est possible */
    function propre(m){ var T = m[0] + m[3], q = m[0] * m[3] - m[1] * m[2], d = T * T - 4 * q; if (Math.abs(d) < 1e-9) d = 0; var o = {d:d, T:T, D:q, L:[], V:[], ok:false, scal:Math.abs(m[1]) < 1e-9 && Math.abs(m[2]) < 1e-9 && Math.abs(m[0] - m[3]) < 1e-9}; if (d < 0) return o; var r = Math.sqrt(d); o.L = d ? [(T + r) / 2, (T - r) / 2] : [T / 2]; if (d && Math.abs(o.L[1]) > Math.abs(o.L[0]) + 1e-9) o.L.reverse(); o.L = o.L.map(function(l){ var z = Math.round(l * 1e9) / 1e9; return z === 0 ? 0 : z; });
      o.L.forEach(function(l){ var a = [m[0] - l, m[1]], b = [m[2], m[3] - l], w = Math.hypot(a[0], a[1]) >= Math.hypot(b[0], b[1]) ? a : b, v = [-w[1], w[0]], n = Math.max(Math.abs(v[0]), Math.abs(v[1])), g, i; if (n < 1e-9) v = [1, 0]; else { v = [v[0] / n, v[1] / n]; if (v[0] < -1e-9 || Math.abs(v[0]) < 1e-9 && v[1] < 0) v = [-v[0], -v[1]]; for (i = 1; i <= 9; i++) if (Math.abs(v[0] * i - Math.round(v[0] * i)) < 1e-6 && Math.abs(v[1] * i - Math.round(v[1] * i)) < 1e-6){ v = [Math.round(v[0] * i), Math.round(v[1] * i)]; o.ent = (o.ent || 0) + 1; break; } if (i > 9){ g = Math.hypot(v[0], v[1]); v = [v[0] / g, v[1] / g]; } } v = [v[0] === 0 ? 0 : v[0], v[1] === 0 ? 0 : v[1]]; o.V.push(v); }); o.ok = d > 0; if (o.ok) o.dt = o.V[0][0] * o.V[1][1] - o.V[1][0] * o.V[0][1]; return o; }
    /* tout change à l'arrivée du point : étiquette, titre, réservoirs, tableau et formule lisent le même n arrivé */
    function va(t, T, d){ for (var i = 0; i < T.length; i++) if (t < T[i]){ var e = M.e(t, T[i] - d, T[i]); return i + (e > 0.96 ? 1 : e); } return T.length; }
    function acte(t){ if (se.value !== "cli" || st.x0[0] !== 320 || st.x0[1] !== 0) charge("cli"); st.saut = 0; var n, M1 = [1.2, 2.8, 4.4, 6, 7.6, 9.2], M2 = [16.6, 18.1, 19.6];
      if (t < 13.2){ n = va(t, M1, 0.9); st.de = 0; sf.set("c"); } else if (t < 21.4){ n = va(t, M2, 0.9); st.de = M.e(t, 13.3, 14.3); sf.set("c"); } else { n = t < 23.8 ? 0 : 10 * M.e(t, 23.8, 24.8); if (n > 9.6) n = 10; st.saut = 1; st.de = 1; sf.set("p"); }
      st.dv1 = M.e(t, 10.7, 11.3); st.n = n; sn.set(st.saut ? (n >= 10 ? 10 : 0) : Math.floor(n + 1e-6)); td.set(st.de > 0);
      st.hd = t < 1.2 ? [["320 clients chez X : et après ?"], ["chaque mois, 30 % quittent X et 20 % quittent Y"]] : t < 10.7 ? null : t < 13.2 ? [["Il s’aligne sur ", {t:"(2 ; 3)", c:C1}], ["direction propre de λ = 1 : 40 % chez X, 60 % chez Y", "λ = 1 : 40 % chez X, 60 % chez Y"]] :
        t < 15.4 ? [["Pourquoi ? On ", {t:"décompose", c:C2}], ["x₀ = 64·(2 ; 3) + 192·(1 ; −1), deux vecteurs propres", "x₀ = 64·(2 ; 3) + 192·(1 ; −1)"]] : t < 21.4 ? [[{t:"v₁ : × 1", c:C1}, ",   ", {t:"v₂ : × 0,5", c:C2}], t < 18.1 ? ["chaque part est multipliée par sa valeur propre"] : ["la part selon v₂ est divisée par 2 chaque mois", "la part de v₂ : divisée par 2 chaque mois"]] :
        n < 10 ? [["Le mois 10, d’un seul coup ?"], ["A = PDP⁻¹, donc A^{10} = PD^{10}P⁻¹ : seul D change"]] : [["x_{10} ≈ (", {t:"128,2", c:CX}, " ; ", {t:"191,8", c:M.VI}, ")"], ["0,5^{10} ≈ 0,001 : il ne reste presque que la direction v₁", "0,5^{10} ≈ 0,001 : il reste surtout v₁"]]; }
    c.ptr(function(t, p){ var A = G.A; if (!A) return; var hit = G.x0 && M.near(p, G.x0[0], G.x0[1], 30); if (t === "move") c.cv.style.cursor = hit ? "grab" : "default"; if (t === "down" && hit){ stop(); st.drag = true; sn.set(0); st.n = 0; } if (t === "up") st.drag = null;
      if (t === "drag" && st.drag){ var cli = se.value === "cli", q = cli ? 32 : 0.5, x = Math.round(A.ix(p.x) / q) * q, y = Math.round(A.iy(p.y) / q) * q; st.x0 = cli ? [D.clamp(x, 0, 448), D.clamp(y, 0, 448)] : [D.clamp(x, -6, 6), D.clamp(y, -6, 6)]; k.redraw(); } });
    function render(ctx, W){
      var m = val(), E = propre(m), x0 = st.x0, nr = st.n, n = Math.floor(nr + 1e-6), fr = nr - n, cli = se.value === "cli", dk = D.dk(ctx), hd = st.hd, dt = st.dt || 0.02, i, OR = [x0.slice()], mb = W < 420, sa = st.saut; for (i = 0; i < 20; i++) OR.push(app(m, OR[i])); if (sa && n < 10){ n = 0; } var xa = OR[n], xb = OR[Math.min(20, n + 1)], X = [xa[0] + (xb[0] - xa[0]) * fr, xa[1] + (xb[1] - xa[1]) * fr], c1 = 0, c2 = 0, dv = cli ? 1 : 2;
      if (E.ok){ c1 = (x0[0] * E.V[1][1] - x0[1] * E.V[1][0]) / E.dt; c2 = (E.V[0][0] * x0[1] - E.V[0][1] * x0[0]) / E.dt; } /* du mois 0 au mois 10 d'un seul geste : trajet en ligne droite, à vitesse régulière */ if (sa && E.ok){ var l2 = 1 + (Math.pow(E.L[1], 10) - 1) * nr / 10, l1 = 1 + (Math.pow(E.L[0], 10) - 1) * nr / 10; X = [c1 * l1 * E.V[0][0] + c2 * l2 * E.V[1][0], c1 * l1 * E.V[0][1] + c2 * l2 * E.V[1][1]]; }
      function nx(v){ return Math.abs(v) >= 99999.5 ? M.sci(v, 3) : M.n(v, dv); } function te(v){ return Math.abs(v) >= 9999.5 ? M.sci(v, 2) : Math.abs(v) >= 999.5 ? M.n(v, 0) : nx(v); } function ve(v){ return "(" + M.n(v[0], 2) + " ; " + M.n(v[1], 2) + ")"; } function exa(p){ return Math.abs(p[0]) < 99999 && Math.abs(p[1]) < 99999 && M.ex(p[0], dv) && M.ex(p[1], dv); } var nn = "x_{" + n + "}", tot = x0[0] + x0[1], ap = exa(xa) ? "" : "≈ ";
      if (!hd){ if (cli) hd = [["Mois " + n + " : ", {t:ap + nx(xa[0]), c:CX}, " chez X, ", {t:ap + nx(xa[1]), c:M.VI}, " chez Y"], [n < 3 ? "chaque mois, 30 % quittent X et 20 % quittent Y" : "les changements sont deux fois plus petits à chaque mois", n < 3 ? "30 % quittent X, 20 % quittent Y" : "changements divisés par 2 chaque mois"]];
        else hd = [[nn + (ap ? " ≈ " : " = "), {t:"(" + nx(xa[0]) + " ; " + nx(xa[1]) + ")", c:CX}], [E.d < 0 ? "valeurs propres complexes : le vecteur tourne sans s’aligner" : !E.ok ? (E.scal ? "A = λI : la direction ne change jamais" : "une seule direction propre : A n’est pas diagonalisable") : Math.abs(Math.abs(E.L[0]) - Math.abs(E.L[1])) < 1e-9 ? "deux valeurs propres de même module : aucune ne domine" : Math.abs(c1) < 1e-9 ? "c₁ = 0 : x₀ est sur l’autre direction propre, il y reste" : Math.abs(c2) < 1e-9 ? "c₂ = 0 : x₀ est déjà sur la direction v₁, il y reste" : "λ₁ " + M.eq(E.L[0], 2) + " " + M.n(E.L[0], 2) + " domine : xₙ se rapproche de la direction v₁", E.d < 0 ? "valeurs propres complexes : ça tourne" : !E.ok ? (E.scal ? "A = λI : même direction" : "A n’est pas diagonalisable") : Math.abs(Math.abs(E.L[0]) - Math.abs(E.L[1])) < 1e-9 ? "modules égaux : aucune ne domine" : Math.abs(c1) < 1e-9 ? "c₁ = 0 : x₀ reste sur v₂" : "xₙ se rapproche de la direction v₁"], {t:"n = " + n, c:D.INK}]; }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]), yT = y0, pd = sf.value === "p" && E.ok, yF = H - 10 - (pd ? 96 : 78);
      /* ---- les clients : deux réservoirs et les passages de l'un à l'autre ---- */
      if (cli){ var hs = mb ? 82 : 100; D.card(ctx, 10, y0, W - 20, hs); yT = y0 + hs + 8; st.res = st.res || xa.slice(); [0, 1].forEach(function(q){ st.res[q] += (xa[q] - st.res[q]) * (1 - Math.exp(-dt * 14)); }); var bw = Math.min(150, (W - 20) * 0.29), bb = y0 + hs - 12, bt = y0 + 32, mxb = Math.max(320, tot), xs = [26, W - 26 - bw], F2 = [0.3 * st.res[0], 0.2 * st.res[1]];
        [["X", 0, CX], ["Y", 1, M.VI]].forEach(function(o, q){ var h = (bb - bt) * D.clamp(st.res[q] / mxb, 0, 1), x = xs[q], cc = dk ? D.nhex(o[2]) : o[2]; M.bande(ctx, x, bt, bw, bb - bt); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x, bt, bw, bb - bt, 7); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, bb - h, 0, bb, [[0, D.shade(cc, 0.22)], [1, cc]]); ctx.fillRect(x, bb - h, bw, h); ctx.restore(); }); D.T(ctx, o[0], q ? x + bw : x, y0 + 18, {s:17, w:800, c:o[2], a:q ? "right" : "left"}); D.T(ctx, ap + nx(xa[q]), q ? x : x + bw, y0 + 18, {s:16, w:800, c:D.INK, a:q ? "left" : "right"}); });
        var a0 = xs[0] + bw + 10, a1 = xs[1] - 10, ym = (bt + bb) / 2; [[ym - (mb ? 8 : 13), F2[0], CX, "30 % passent", 1], [ym + (mb ? 23 : 24), F2[1], M.VI, "20 % passent", 0]].forEach(function(o){ var w = 1.6 + 8 * D.clamp(o[1] / 96, 0, 1), x1 = o[4] ? a0 : a1, x2 = o[4] ? a1 : a0; if (o[1] < 0.5) M.dotline(ctx, a0, o[0], a1, o[0], D.MUT, 1.4); else { D.arrow(ctx, x1, o[0], x2, o[0], o[2], w, 8 + w); if (w > 3.4) for (var j = 0; j < 4; j++){ var u = (st.T * 0.55 + j * 0.25) % 1; D.raw(ctx, function(){ ctx.fillStyle = dk ? "#0d1421" : "#ffffff"; ctx.beginPath(); ctx.arc(x1 + (x2 - x1) * u * (1 - 14 / (a1 - a0)), o[0], w * 0.27, 0, 7); ctx.fill(); }); } } M.txt(ctx, [o[3], o[3].slice(0, 4)], (a0 + a1) / 2, o[0] - 12 - w / 4, 13.5, a1 - a0, {c:o[2]}); }); }
      /* ---- le plan : xₙ, sa trajectoire, les directions propres ; étroit : carré sur toute la largeur, les quatre derniers mois dessous ---- */
      D.card(ctx, 10, yT, W - 20, yF - 8 - yT); var tw = mb ? 0 : 150, ht = mb ? 62 : 0, vm = 0, bx, grd = 0, ga = 44, T = yT + 12, B = yF - 34 - ht;
      if (cli){ var mt = Math.max(tot, 320); bx = [-mt * 0.05, -mt * 0.05, mt * 1.07, mt * 1.07]; } else { for (i = 0; i <= Math.max(n + (fr > 0 ? 1 : 0), 2); i++) vm = Math.max(vm, Math.abs(OR[i][0]), Math.abs(OR[i][1])); vm = Math.max(2, vm) * 1.18; grd = vm > 9000; var ech = Math.max(vm, st.v ? 170 / st.v.u : 0); ga = ech > 85 && !grd ? (ech > 850 ? 60 : 52) : 44; bx = [-vm, -vm, vm, vm]; }
      var L = ga, R = W - 22 - tw, uu = Math.min((R - L) / (bx[2] - bx[0]), (B - T) / (bx[3] - bx[1])), sv = M.vue(st, {cx:cli ? bx[0] + (R - L) / 2 / uu : 0, cy:cli ? bx[1] + (B - T) / 2 / uu : 0, u:uu}, dt, !!st.drag), stp = M.step(26 / sv.u), A = G.A = M.plane(ctx, {L:L, R:R, T:T, B:B, cx:sv.cx, cy:sv.cy, u:sv.u, st:cli ? Math.max(100, stp) : stp, xl:"x", yl:"y", nx:!grd, ny:!grd, pos:cli}), O = [A.X(0), A.Y(0)], PX = [A.X(X[0]), A.Y(X[1])], de = demo.on ? st.de : td.value ? 1 : 0, q1 = O, vis = [demo.on ? st.dv1 : 1, cli ? 0 : 1]; LB.start(A);
      if (cli && tot > 0){ var F0 = M.dte(A, 1, 1, tot); if (F0){ M.dotline(ctx, F0[0][0], F0[0][1], F0[1][0], F0[1][1], D.MUT, 1.4, [3, 4]); LB.seg(F0[0][0], F0[0][1], F0[1][0], F0[1][1], 0.7); } }
      if (E.d >= 0) E.V.forEach(function(v, q){ var F = M.dte(A, v[1], -v[0], 0); if (!F || vis[q] < 0.01) return; ctx.save(); ctx.globalAlpha *= vis[q]; D.line(ctx, F, D.rgba(dk ? D.nhex(q ? C2 : C1) : q ? C2 : C1, q ? 0.5 : 0.55), q ? 2 : 6, q ? [7, 6] : null); ctx.restore(); LB.seg(F[0][0], F[0][1], F[1][0], F[1][1], 1.2); });
      if (!sa) M.clip(ctx, A, function(){ for (i = 0; i < n; i++) D.line(ctx, [[A.X(OR[i][0]), A.Y(OR[i][1])], [A.X(OR[i + 1][0]), A.Y(OR[i + 1][1])]], D.MUT, 1.2, [3, 3]); for (i = 0; i <= n; i++){ ctx.save(); ctx.globalAlpha *= 0.2 + 0.3 * i / Math.max(1, n); D.arrow(ctx, O[0], O[1], A.X(OR[i][0]), A.Y(OR[i][1]), CX, 2, 9); ctx.restore(); } });
      /* deux parts propres, bout à bout */
      if (E.ok && de > 0){ var p1 = sa ? c1 * l1 : c1 * Math.pow(E.L[0], n) * (1 + fr * (E.L[0] - 1)), q2; q1 = [A.X(p1 * E.V[0][0]), A.Y(p1 * E.V[0][1])]; q2 = [q1[0] + (PX[0] - q1[0]) * de, q1[1] + (PX[1] - q1[1]) * de]; M.clip(ctx, A, function(){ D.arrow(ctx, O[0], O[1], O[0] + (q1[0] - O[0]) * de, O[1] + (q1[1] - O[1]) * de, C1, 5, 14); if (Math.hypot(PX[0] - q1[0], PX[1] - q1[1]) > 3) D.arrow(ctx, q1[0], q1[1], q2[0], q2[1], C2, 5, 14); }); LB.seg(q1[0], q1[1], q2[0], q2[1]); LB.seg(O[0], O[1], q1[0], q1[1]); }
      M.clip(ctx, A, function(){ M.vec(ctx, O[0], O[1], PX[0], PX[1], CX, 4, 14, 8); }); LB.seg(O[0], O[1], PX[0], PX[1]); if (!sa) for (i = Math.max(0, n - 2); i < n; i++) LB.seg(A.X(OR[i][0]), A.Y(OR[i][1]), A.X(OR[i + 1][0]), A.Y(OR[i + 1][1]), 0.7);
      G.x0 = !demo.on ? [A.X(x0[0]), A.Y(x0[1])] : null; if (!demo.on && n > 0 && M.dans(A, G.x0[0], G.x0[1])) M.hole(ctx, G.x0[0], G.x0[1], CX, 6); if (n === 0 && !demo.on){ M.grabIn(ctx, A, PX[0], PX[1], CX, st.T, "2"); LB.grab(PX[0], PX[1], "2"); } else { if (M.dans(A, PX[0], PX[1])) M.dot(ctx, PX[0], PX[1], CX, 7.5); LB.disc(PX[0], PX[1], 11); } if (n > 0 && G.x0) LB.disc(G.x0[0], G.x0[1], 9);
      if (cli && de > 0.9 && E.ok && Math.hypot(PX[0] - q1[0], PX[1] - q1[1]) > 34) LB.put(ctx, "v1c", "v₂", (q1[0] + PX[0]) / 2, (q1[1] + PX[1]) / 2, {s:18, c:C2, g:0.7, r:10});
      if (sa ? nr < 0.01 || nr >= 10 : fr < 0.02) LB.put(ctx, "xn", nn, PX[0], PX[1], {s:19, c:CX, g:Math.atan2(X[1], X[0]), r:13}); if (n > 0 && !demo.on) LB.put(ctx, "x0", "x_{0}", G.x0[0], G.x0[1], {s:16, c:CX, g:0.5, r:10});
      if (E.d >= 0) E.V.forEach(function(v, q){ var F = M.dte(A, v[1], -v[0], 0); if (!F || vis[q] < 0.5) return; var e = F[0][1] < F[1][1] ? F[0] : F[1], o = F[0][1] < F[1][1] ? F[1] : F[0], w = q ? 0.2 : 0.12; LB.put(ctx, "v" + q, E.L.length < 2 ? "v" : q ? "v₂" : "v₁", e[0] + (o[0] - e[0]) * w, e[1] + (o[1] - e[1]) * w, {s:18, c:q ? C2 : C1, g:Math.PI * 0.75, r:10}); });
      /* ---- les valeurs, une par étape faite ---- */
      var LG = []; if (sa) LG = n >= 10 ? [0, 10] : [0]; else for (i = 0; i <= n; i++) LG.push(i);
      if (mb){ LG = LG.slice(-4); var tx = 24, cw = (W - 48 - 38) / 4, y1 = B + 32; D.T(ctx, cli ? "mois" : "n", tx, y1, {s:13, w:700, c:D.MUT, a:"left"}); D.T(ctx, "x", tx, y1 + 19, {s:15, w:800, c:CX, a:"left"}); D.T(ctx, "y", tx, y1 + 38, {s:15, w:800, c:M.VI, a:"left"}); LG.forEach(function(w, j){ var xx = tx + 38 + cw * (j + 0.5); if (w === n) M.bande(ctx, xx - cw / 2 + 1, y1 - 10, cw - 2, 58, CX); D.T(ctx, String(w), xx, y1, {s:13, w:700, c:w === n ? CX : D.MUT}); M.txt(ctx, [te(OR[w][0])], xx, y1 + 19, 14.5, cw - 6, {c:D.INK}); M.txt(ctx, [te(OR[w][1])], xx, y1 + 38, 14.5, cw - 6, {c:D.INK}); }); }
      else { var tx2 = R + 14, tl = W - 22 - tx2, nb = Math.min(11, Math.floor((B - T - 8) / 25)), k0 = tx2 + 14, k1 = tx2 + tl * 0.58, k2 = tx2 + tl - 4; LG = LG.slice(-nb); D.T(ctx, cli ? "mois" : "n", k0 + (cli ? 4 : 0), T + 7, {s:13, w:800, c:D.MUT}); D.T(ctx, "x", k1, T + 7, {s:15, w:800, c:CX, a:"right"}); D.T(ctx, "y", k2, T + 7, {s:15, w:800, c:M.VI, a:"right"}); LG.forEach(function(w, j){ var yy = T + 32 + 25 * j; M.bande(ctx, tx2 - 2, yy - 12, tl + 4, 24, w === n ? CX : null); D.T(ctx, String(w), k0, yy, {s:14, w:700, c:w === n ? CX : D.MUT}); M.txt(ctx, [te(OR[w][0])], k1, yy, 15, tl * 0.4, {a:"right", c:D.INK}); M.txt(ctx, [te(OR[w][1])], k2, yy, 15, tl * 0.4, {a:"right", c:D.INK}); }); }
      /* ---- calcul ---- */
      var hc = H - 10 - yF; D.card(ctx, 10, yF, W - 20, hc); var yc = yF + hc / 2, N = String(sa ? 10 : n), sup = "^{" + N + "}", col = function(v, cc){ return {m:[[v[0]], [v[1]]], c:cc}; }, l0 = function(l){ var s = M.n(l, 4); return l < 0 ? "(" + s + ")" : s; }, z2 = function(v){ return [M.n(v[0], 2), M.n(v[1], 2)]; }, nt = function(v){ return [te(v[0]), te(v[1])]; }, MA = {m:[[M.n(m[0], 1), M.n(m[1], 1)], [M.n(m[2], 1), M.n(m[3], 1)]]}, exl = E.L.every(function(l){ return M.ex(l, 4); });
      if (!E.ok){ M.txt(ctx, [E.d < 0 ? "pas de vecteur propre réel : pas de PDP⁻¹ avec des réels" : E.scal ? "A = λI est déjà diagonale : Aⁿ = λⁿI" : "une seule direction propre : pas de P inversible, pas de PDP⁻¹", E.d < 0 ? "pas de vecteur propre réel" : E.scal ? "A = λI : Aⁿ = λⁿI" : "pas de matrice P inversible"], W / 2, yc - 13, 15.5, W - 48, {c:M.RD}); M.txt(ctx, [E.d < 0 ? "chaque étape combine une rotation et un facteur √(det A)" : "on calcule Aⁿ autrement (ici par produits successifs)", E.d < 0 ? "rotation et facteur √(det A)" : "calcul par produits successifs"], W / 2, yc + 14, 14, W - 48, {c:D.MUT}); }
      else if (sf.value === "c" && !(de > 0)) M.FA(ctx, n === 0 ? [["x_{0} = ", col(nt(x0), CX), ",    A = ", MA]] : [[nn + " = A" + (n > 1 ? "x_{" + (n - 1) + "}" : "x_{0}") + " = ", MA, " ", col(nt(OR[n - 1]), CX), ap || !exa(OR[n - 1]) ? " ≈ " : " = ", col(nt(xa), CX)], [nn + " = ", MA, " ", col(nt(OR[n - 1]), CX), ap || !exa(OR[n - 1]) ? " ≈ " : " = ", col(nt(xa), CX)]], W / 2, yc, 21, {mw:W - 40});
      else if (sf.value === "c"){ var w1 = z2([c1 * E.V[0][0], c1 * E.V[0][1]]), w2 = z2([c2 * E.V[1][0], c2 * E.V[1][1]]), exc = E.ent === 2 && exl && [c1 * E.V[0][0], c1 * E.V[0][1], c2 * E.V[1][0], c2 * E.V[1][1]].every(function(v){ return M.ex(v, 2); }), P1 = [{t:l0(E.L[0]) + sup, c:C1}, " · ", col(w1, C1), " + ", {t:l0(E.L[1]) + sup, c:C2}, " · ", col(w2, C2)]; M.FA(ctx, [[nn + (exc ? " = " : " ≈ ")].concat(P1), P1, [nn + " = ", {t:"c₁λ₁" + sup + "v₁", c:C1}, " + ", {t:"c₂λ₂" + sup + "v₂", c:C2}]], W / 2, yc, 21, {mw:W - 40}); }
      else { var P = E.V, dtt = E.dt, pI = [[M.n(P[1][1], 2), M.n(-P[1][0], 2)], [M.n(-P[0][1], 2), M.n(P[0][0], 2)]], ds = M.n(dtt, 2); if (dtt < 0){ pI = [[M.n(-P[1][1], 2), M.n(P[1][0], 2)], [M.n(P[0][1], 2), M.n(-P[0][0], 2)]]; ds = M.n(-dtt, 2); }
        /* λ écrit avec 4 décimales avant la puissance ; pour n = 0 la diagonale vaut (1 ; 1) */
        var pu = function(l){ return N === "0" || l === 1 ? "1" : l === 0 ? "0" : l0(l) + sup; }, blocs = [[[{t:"A" + sup, c:D.INK}, E.ent === 2 && exl ? " = " : " ≈ "], ""], [[{m:[[{t:M.n(P[0][0], 2), c:C1}, {t:M.n(P[1][0], 2), c:C2}], [{t:M.n(P[0][1], 2), c:C1}, {t:M.n(P[1][1], 2), c:C2}]], c:CX}], "P"], [[{m:[[{t:pu(E.L[0]), c:C1}, "0"], ["0", {t:pu(E.L[1]), c:C2}]]}], "D" + sup], [(ds === "1" ? [] : [{n:["1"], d:[ds]}, " "]).concat([{m:pI, c:CX}]), "P⁻¹"]], sz = 21, lar, gp = 7; do { lar = blocs.map(function(b){ return M.lay(ctx, b[0], sz).w; }); sz -= 0.5; } while (sz > 12.5 && lar.reduce(function(a, b){ return a + b; }, 0) + 3 * gp > W - 40); sz += 0.5; var large = lar.reduce(function(a, b){ return a + b; }, 0) + 3 * gp > W - 38;
        var xx = W / 2 - (lar.reduce(function(a, b){ return a + b; }, 0) + 3 * gp) / 2; if (large){ var sg = E.ent === 2 && exl ? " = " : " ≈ "; M.FA(ctx, [["P" + sg].concat(blocs[1][0], ["   D" + sup + sg], blocs[2][0])], W / 2, yc - 11, 19, {mw:W - 44}); M.F(ctx, ["A" + sup + " = P·D" + sup + "·P⁻¹"], W / 2, yF + hc - 14, 16.5, {mw:W - 44}); } else blocs.forEach(function(b, j){ M.lay(ctx, b[0], sz).f(xx, yc - 9, D.INK); if (b[1]) D.T(ctx, b[1], xx + lar[j] / 2, yF + hc - 13, {s:15, w:800, c:j === 2 ? D.INK : CX}); xx += lar[j] + gp; }); }
      var ln = Math.hypot(xa[0], xa[1]); var su = !demo.on || demo.t >= 10.7, sc = !demo.on || demo.t >= 13.3; ro.set(0, !su ? "?" : E.d < 0 ? "complexes, module " + (M.ex(Math.sqrt(E.D), 3) ? "" : "≈ ") + M.n(Math.sqrt(E.D), 3) : E.L.map(function(l){ return (M.ex(l, 3) ? "" : "≈ ") + M.n(l, 3); }).join(" ; ")); ro.set(1, !sc ? "?" : E.ok ? (M.ex(c1, 3) ? "" : "≈ ") + M.n(c1, 3) + " ; " + (M.ex(c2, 3) ? "" : "≈ ") + M.n(c2, 3) : "—"); function n3(v){ return Math.abs(v) > 99999 ? M.htm(M.sci(v, 4)) : M.n(v, 3); } ro.set(2, (M.ex(xa[0], 3) && M.ex(xa[1], 3) ? "" : "≈ ") + "(" + n3(xa[0]) + " ; " + n3(xa[1]) + ")"); ro.set(3, (M.ex(ln, 3) ? "" : "≈ ") + n3(ln));
      note(cli ? "Modèle simplifié : les pourcentages ne changent pas et personne ne part ni n'arrive. Un nombre de clients non entier est une moyenne. À la fin, 30 % de X et 20 % de Y font le même nombre : départs et arrivées se compensent." : E.d < 0 ? "Les valeurs propres sont complexes : chaque étape combine une rotation et un facteur √(det A)" + (M.ex(Math.sqrt(E.D), 2) ? " = " : " ≈ ") + M.n(Math.sqrt(E.D), 2) + "." : !E.ok ? (E.scal ? "Toutes les directions sont propres." : "Une valeur propre double avec une seule direction propre : on ne peut pas former P inversible.") : "x₀ = c₁v₁ + c₂v₂ avec v₁ = " + (E.ent === 2 ? "" : "environ ") + ve(E.V[0]) + " et v₂ = " + (E.ent === 2 ? "" : "environ ") + ve(E.V[1]) + ". Après n étapes, il reste c₁λ₁ⁿv₁ + c₂λ₂ⁿv₂.", E.ok ? "" : "warn");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; demo.step(dt); if (!demo.on){ if (st.run){ st.ti = (st.ti || 0) + dt; if (st.ti > 1){ st.ti = 0; if (sn.value >= 20) st.run = false; else sn.set(sn.value + 1); } } var g = sn.value; if (Math.abs(st.n - g) > 1.5) st.n = g; else if (st.n < g) st.n = Math.min(g, st.n + dt / 0.8); else if (st.n > g) st.n = Math.max(g, st.n - dt / 0.4); } paint(); }).play();
  }
});
})();

/* ---------- 5. modèle de Leslie ---------- */
SFA.sim({
  id:"um-c09-leslie", ch:"c09", titre:"Une population par classes d'âge : le modèle de Leslie", tag:"Applications",
  resume:"Trois classes d'âge évoluent par une matrice de Leslie ; la valeur propre dominante donne le taux de croissance, son vecteur propre la répartition stable.",
  but:"Règle la fécondité et la survie de chaque classe, puis lance la simulation. La population totale finit par croître (ou décroître) à un taux constant λ, et les proportions des trois classes se stabilisent, quelle que soit la population de départ. Modèle simplifié : pas de variations aléatoires, ressources illimitées.",
  aRetenir:"Nₙ₊₁ = L·Nₙ avec L = [[0 ; f₂ ; f₃] ; [s₁ ; 0 ; 0] ; [0 ; s₂ ; 0]]. À long terme, Nₙ ≈ c·λⁿ·v où λ est la valeur propre dominante et v le vecteur propre associé (répartition stable). λ > 1 : croissance ; λ < 1 : extinction ; λ = 1 : équilibre.",
  piege:"Une fécondité élevée ne garantit pas la croissance : c'est la survie jusqu'à l'âge adulte (s₁, s₂) qui compte autant. Le taux de croissance est λ − 1, pas le nombre moyen de petits par femelle.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:0.98}), GM = 40, P = D.palette;
    U.autoRatio(c, 0.98, 1.75);
    var f2 = k.slider("Fécondité des adultes f₂", 0, 5, 0.1, 3, "jeunes/adulte"), f3 = k.slider("Fécondité des âgés f₃", 0, 5, 0.1, 2, "jeunes/âgé"), s1 = k.slider("Survie jeune → adulte s₁", 0, 1, 0.05, 0.5, ""), s2 = k.slider("Survie adulte → âgé s₂", 0, 1, 0.05, 0.4, "");
    var n0a = k.slider("Départ : jeunes", 0, 200, 5, 20, ""), n0b = k.slider("Départ : adultes", 0, 200, 5, 20, ""), n0c = k.slider("Départ : âgés", 0, 200, 5, 160, "");
    var gs = k.slider("Génération affichée n", 0, GM, 1, 0, ""), acc = 0;
    var lp = k.loop(function(dt){ acc += dt; if (acc > 0.4){ acc = 0; var v = gs.value + 1; if (v > GM) v = 0; gs.set(v); k.redraw(); } });
    k.button("▶ Lancer / pause", function(){ if (lp.running) lp.pause(); else lp.play(); }, true); k.button("↺ Revenir à n = 0", function(){ gs.set(0); lp.pause(); });
    k.select("Scénario", [["", "— choisir —"], ["a", "Population en croissance"], ["b", "Population en déclin"], ["c", "Équilibre (λ = 1)"], ["d", "Survie des jeunes faible"]], "", function(v){ var m = {a:[3, 2, 0.5, 0.4], b:[1.5, 1, 0.4, 0.3], c:[1.2, 1.6, 0.5, 0.5], d:[4, 3, 0.1, 0.5]}[v]; if (m){ f2.set(m[0]); f3.set(m[1]); s1.set(m[2]); s2.set(m[3]); gs.set(0); } });
    var ro = k.readouts(["Génération n", "Population totale", "λ dominante", "Croissance par génération", "Répartition stable", "Répartition actuelle"]); var nt = k.note("", "ok");
    function lam(){ var a = f2.value * s1.value, b = f3.value * s1.value * s2.value, lo = 0, hi = 1 + Math.max(a, b) + 1, i; for (i = 0; i < 80; i++){ var m = (lo + hi) / 2; if (m * m * m - a * m - b < 0) lo = m; else hi = m; } return (lo + hi) / 2; }
    function orbit(){ var h = [[n0a.value, n0b.value, n0c.value]]; for (var i = 1; i <= GM; i++){ var q = h[i - 1]; h.push([f2.value * q[1] + f3.value * q[2], s1.value * q[0], s2.value * q[1]]); } return h; }
    function carrow(ctx, x0, y0, cx, cy, x1, y1, col, w){ ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke(); var a = Math.atan2(y1 - cy, x1 - cx), h = 8 + w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.4), y1 - h * Math.sin(a - 0.4)); ctx.lineTo(x1 - h * Math.cos(a + 0.4), y1 - h * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); ctx.restore(); }
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){ if ((t === "down" || t === "drag") && p.y > c.H * 0.36){ var gx = 44, gw = c.W - gx - 14; gs.set(Math.max(0, Math.min(GM, Math.round((p.x - gx) / gw * GM)))); k.redraw(); } });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, hist = orbit(), g = Math.round(gs.value), cur = hist[g], tot = cur[0] + cur[1] + cur[2], L = lam(), v1 = 1, v2 = s1.value / L, v3 = s1.value * s2.value / (L * L), sv = v1 + v2 + v3, cols = [P.green, P.blue, P.violet], nm = ["Jeunes", "Adultes", "Âgés"], i, j;
      var ht = H * 0.38, cy = ht * 0.7, R0 = Math.min(W * 0.115, ht * 0.21), mx = Math.max(60, cur[0], cur[1], cur[2]), xs = [W * 0.2, W * 0.5, W * 0.8], rr = cur.map(function(n){ return Math.max(R0 * 0.35, R0 * Math.sqrt(n / mx)); });
      /* cycle de vie : cercles (surface ∝ effectif), flèches de survie et de fécondité */
      var fs = [f2.value, f3.value];
      carrow(ctx, xs[1] - rr[1] * 0.5, cy - rr[1] * 0.85, (xs[1] + xs[0]) / 2, cy - R0 * 3.0, xs[0] + rr[0] * 0.5, cy - rr[0] * 0.85, D.tint(P.blue, 0.75), 1 + fs[0] * 1.2);
      carrow(ctx, xs[2] - rr[2] * 0.4, cy - rr[2] * 0.9, xs[1], cy - R0 * 4.7, xs[0] - rr[0] * 0.1, cy - rr[0] * 1.02, D.tint(P.violet, 0.75), 1 + fs[1] * 1.2);
      D.label(c, "f₂ = " + fx(f2.value, 1), (xs[0] + xs[1]) / 2, cy - R0 * 1.75, {color:P.blue, size:10.5}); D.label(c, "f₃ = " + fx(f3.value, 1), xs[1], cy - R0 * 2.5, {color:P.violet, size:10.5});
      carrow(ctx, xs[0] + rr[0] + 4, cy, (xs[0] + xs[1]) / 2, cy, xs[1] - rr[1] - 6, cy, D.tint(P.grey, 0.8), 1 + s1.value * 6); carrow(ctx, xs[1] + rr[1] + 4, cy, (xs[1] + xs[2]) / 2, cy, xs[2] - rr[2] - 6, cy, D.tint(P.grey, 0.8), 1 + s2.value * 6);
      D.label(c, "s₁ = " + fx(s1.value, 2), (xs[0] + xs[1]) / 2, cy + R0 + 12, {color:P.grey, size:10.5}); D.label(c, "s₂ = " + fx(s2.value, 2), (xs[1] + xs[2]) / 2, cy + R0 + 12, {color:P.grey, size:10.5});
      for (i = 0; i < 3; i++){ D.glow(c, xs[i], cy, rr[i] * 1.35, cols[i], 0.2); ctx.beginPath(); ctx.arc(xs[i], cy, rr[i], 0, 7); ctx.fillStyle = D.tint(cols[i], 0.88); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#fff"; ctx.stroke(); D.text(c, F(cur[i], 0), xs[i], cy, {size:Math.min(15, 9 + rr[i] / 3.5), color:"#fff"}); D.text(c, nm[i], xs[i], cy + R0 + 34, {size:12, color:cols[i]}); }
      D.label(c, "n = " + g, 10, 10, {color:P.mat, align:"left", base:"top", size:12});
      /* proportions : aire empilée à 100 % */
      var gx = 44, gw = W - gx - 14, y1 = ht + 30, h1 = (H - ht - 118) * 0.5, y2 = y1 + h1 + 44, h2 = h1;
      D.text(c, "Répartition par âge (100 %)", gx, y1 - 14, {size:11.5, color:P.ink, align:"left"});
      ctx.save(); ctx.beginPath(); ctx.rect(gx, y1, gw, h1); ctx.clip();
      for (i = 0; i < 3; i++){ ctx.beginPath(); for (j = 0; j <= GM; j++){ var t = hist[j][0] + hist[j][1] + hist[j][2] || 1, lo = 0; for (var q = 0; q < i; q++) lo += hist[j][q] / t; var X = gx + j / GM * gw, Y = y1 + h1 - (lo + hist[j][i] / t) * h1; if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
        for (j = GM; j >= 0; j--){ var t2 = hist[j][0] + hist[j][1] + hist[j][2] || 1, lo2 = 0; for (q = 0; q < i; q++) lo2 += hist[j][q] / t2; ctx.lineTo(gx + j / GM * gw, y1 + h1 - lo2 * h1); } ctx.closePath(); ctx.fillStyle = D.tint(cols[i], 0.62); ctx.fill(); }
      ctx.restore(); ctx.strokeStyle = "#fff"; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.4; var cum = 0; for (i = 0; i < 2; i++){ cum += [v1, v2, v3][i] / sv; ctx.beginPath(); ctx.moveTo(gx, y1 + h1 - cum * h1); ctx.lineTo(gx + gw, y1 + h1 - cum * h1); ctx.stroke(); } ctx.setLineDash([]);
      D.text(c, "- - - répartition stable", gx + gw - 4, y1 + 10, {size:10, color:"#fff", align:"right"});
      /* total (échelle log) */
      var tots = hist.map(function(h){ return Math.max(1e-9, h[0] + h[1] + h[2]); }), lmax = Math.log10(Math.max.apply(null, tots)) + 0.15, lmin = Math.log10(Math.max(1e-9, Math.min.apply(null, tots))) - 0.15; if (lmax - lmin < 0.6){ lmax += 0.3; lmin -= 0.3; }
      D.text(c, "Population totale (échelle log)", gx, y2 - 14, {size:11.5, color:P.ink, align:"left"});
      ctx.strokeStyle = P.light; ctx.lineWidth = 1; ctx.strokeRect(gx + .5, y2 + .5, gw, h2);
      var Yl = function(v){ return y2 + h2 - (Math.log10(Math.max(v, 1e-9)) - lmin) / (lmax - lmin) * h2; };
      ctx.save(); ctx.beginPath(); ctx.rect(gx, y2, gw, h2); ctx.clip(); ctx.setLineDash([5, 4]); ctx.strokeStyle = P.grey; ctx.lineWidth = 1.6; ctx.beginPath(); for (j = 0; j <= GM; j++){ var yv = Yl(tots[GM] * Math.pow(L, j - GM)); if (j) ctx.lineTo(gx + j / GM * gw, yv); else ctx.moveTo(gx + j / GM * gw, yv); } ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = P.red; ctx.lineWidth = 2.6; ctx.beginPath(); tots.forEach(function(tv, jj){ var X = gx + jj / GM * gw; if (jj) ctx.lineTo(X, Yl(tv)); else ctx.moveTo(X, Yl(tv)); }); ctx.stroke(); ctx.restore();
      D.text(c, "rouge : réel ; gris : λⁿ", gx + gw - 4, y2 + h2 - 10, {size:10, color:P.grey, align:"right"});
      [[y1, h1], [y2, h2]].forEach(function(r){ ctx.strokeStyle = D.tint(P.ink, 0.5); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(gx + g / GM * gw, r[0]); ctx.lineTo(gx + g / GM * gw, r[0] + r[1]); ctx.stroke(); });
      D.dot(c, gx + g / GM * gw, Yl(tots[g]), 5, P.red);
      for (j = 0; j <= GM; j += 10) D.text(c, String(j), gx + j / GM * gw, y2 + h2 + 11, {size:10, color:P.grey}); D.text(c, "génération n (glisse pour parcourir)", gx + gw / 2, y2 + h2 + 26, {size:10.5, color:P.grey});
      ro.set(0, String(g)); ro.set(1, F(tot, 0)); ro.set(2, fx(L, 3)); ro.set(3, (L >= 1 ? "+" : "−") + fx(Math.abs(L - 1) * 100, 1) + " %"); ro.set(4, fx(v1 / sv * 100, 0) + " / " + fx(v2 / sv * 100, 0) + " / " + fx(v3 / sv * 100, 0) + " %"); ro.set(5, tot > 1e-9 ? fx(cur[0] / tot * 100, 0) + " / " + fx(cur[1] / tot * 100, 0) + " / " + fx(cur[2] / tot * 100, 0) + " %" : "—");
      if (L > 1.005) nt.set("λ = " + fx(L, 3) + " > 1 : la population finit par croître d'environ " + fx((L - 1) * 100, 1) + " % par génération. Regarde les couleurs se figer : la répartition stable.", "ok"); else if (L < 0.995) nt.set("λ = " + fx(L, 3) + " < 1 : la population décroît (" + fx((1 - L) * 100, 1) + " % de moins par génération) et finit par s'éteindre.", "warn"); else nt.set("λ ≈ 1 : la population est (presque) stationnaire.", "ok");
    });
  }
});
})();
