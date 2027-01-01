/* <v8 aides> */
/* aides de dessin des simulations refaites en vague 8 (31/12/2026) : style « schéma 2D » et « labo épuré », nuit comprise (mode cinéma) ; servies par SFA.LX8, une seule fois par page */
(function(){
if (SFA.LX8) return;
var LX = (function(){
  var X = {}, FNT = "Mulish, system-ui, sans-serif";
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e"; X.OTX = "#a85a00";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + FNT; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  X.u = function(t, a, b){ return X.clamp((t - a) / (b - a), 0, 1); };
  X.inBox = function(R, p, m){ m = m || 0; return !!R && p.x >= R[0] - m && p.x <= R[2] + m && p.y >= R[1] - m && p.y <= R[3] + m; };
  /* cadre logique de hauteur VH : largeur bornée à [335 ; 600]. Sous 335 px on réduit l'ensemble, au-delà de 600 px on centre.
     begin() renvoie la largeur logique, end() referme, pt(p) convertit la position du pointeur */
  X.view = function(c, VH){
    var v = {sc:1, ox:0, W:335, H:VH};
    function dims(w){ v.sc = Math.min(1, w / 335); v.W = Math.min(600, w / v.sc); v.ox = (w / v.sc - v.W) / 2; return Math.round(VH * v.sc); }
    Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return dims(w) / w; }}); c.resize();
    v.begin = function(){ var ctx = c.ctx; dims(c.W); c.clear(); X.bg(ctx, c.W, c.H, 24); ctx.save(); ctx.scale(v.sc, v.sc); ctx.translate(v.ox, 0); return v.W; };
    v.end = function(){ c.ctx.restore(); };
    v.pt = function(p){ return {x:p.x / v.sc - v.ox, y:p.y / v.sc}; };
    return v; };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m) return [+m[1], +m[2], +m[3]]; var n = parseInt(String(h).slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.rgba = function(h, a){ var q = hex(h); return "rgba(" + q[0] + "," + q[1] + "," + q[2] + "," + a + ")"; };
  X.shade = function(h, f){ return "rgb(" + hex(h).map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  /* mode studio : dk dit si la palette de nuit est active ; raw dessine sans traduction des couleurs ; nt = couleur traduite, à employer dans raw */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.nt = function(ctx, col){ return X.dk(ctx) ? SFA.night(col, "f") : col; };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)"};
  X.bg = function(ctx, W, H, s){ var i, dk = X.dk(ctx); if (dk) ctx.clearRect(0, 0, W, H); else { ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H); }
    X.raw(ctx, function(){ ctx.strokeStyle = dk ? X.N.grid : "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = s; i < W; i += s){ ctx.moveTo(i + 0.5, 0); ctx.lineTo(i + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, i + 0.5); ctx.lineTo(W, i + 0.5); } ctx.stroke(); }); };
  X.card = function(ctx, x, y, w, h, r){ var dk = X.dk(ctx); r = r || 12;
    X.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.12)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; } X.rr(ctx, x, y, w, h, r); ctx.fillStyle = dk ? X.N.card : "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r); ctx.strokeStyle = dk ? X.N.edge : "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); }); };
  X.halo = function(ctx){ return X.dk(ctx) ? X.N.card : "rgba(255,255,255,.95)"; };
  X.line = function(ctx, P, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = dash ? "butt" : "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  X.disc = function(ctx, x, y, r, col){ if (r <= 0) return; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* point d'une courbe, poignée à glisser : cercle blanc cerclé */
  X.dot = function(ctx, x, y, col, r){ X.raw(ctx, function(){ X.disc(ctx, x, y, r || 6.5, "#ffffff"); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.stroke(); };
  /* textes : indices « p_{12} », exposants « 10^{4} », écrits avec les vrais chiffres de la police, abaissés ou surélevés */
  var KS = [1, 0.72, 0.74, 1], KY = [0, 0.27, -0.36, 0], RW = 0.62, PC = {}, PN = 0;
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}|√\{([^}]*)\}/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : m[2] != null ? [m[2], 2] : [m[3], 3]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++PN > 3000){ PC = {}; PN = 0; } return (PC[t] = out); }
  X.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = X.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width + (p[1] === 3 ? s * (RW + 0.12) : 0); }); ctx.font = f0; return v; };
  /* racine « √{25} » : signe et barre dessinés */
  function radical(ctx, x, y, s, w){ ctx.beginPath(); ctx.moveTo(x + s * 0.06, y + s * 0.06); ctx.lineTo(x + s * 0.17, y - s * 0.02); ctx.lineTo(x + s * 0.32, y + s * 0.4); ctx.lineTo(x + s * 0.5, y - s * 0.52); ctx.lineTo(x + s * (RW + 0.06) + w, y - s * 0.52); ctx.stroke(); }
  /* o = {s (corps), w (graisse), c (couleur), a (left, right, center), halo, hw} ; renvoie la largeur */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = X.font(s * KS[p[1]], w); if (p[1] === 3){ var wr = ctx.measureText(p[0]).width; ctx.save(); if (!st) ctx.strokeStyle = o.c || X.INK; ctx.lineWidth = Math.max(1.3, s * 0.1) + (st ? (o.hw || 4) : 0); radical(ctx, xx, yy, s, wr); ctx.restore(); xx += s * RW; } if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width + (p[1] === 3 ? s * 0.12 : 0); }); }
    if (o.halo) X.raw(ctx, function(){ ctx.lineWidth = o.hw || 4; ctx.strokeStyle = o.halo === true ? X.halo(ctx) : o.halo; pass(1); }); ctx.fillStyle = o.c || X.INK; pass(0); ctx.restore(); return tw; };
  /* la plus longue version qui tient dans la largeur mx (de la plus longue à la plus courte) */
  X.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (X.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  /* texte ajusté : version la plus longue possible, puis corps réduit jusqu'à 12,2 */
  X.fit = function(ctx, L, x, y, mx, o){ o = o || {}; var s = o.s || 13, t = X.pick(ctx, L, s, o.w || 700, mx), q = {}, k; for (k in o) q[k] = o[k]; while (s > 12.2 && X.tw(ctx, t, s, o.w || 700) > mx) s -= 0.2; q.s = s; return X.T(ctx, t, x, y, q); };
  X.segW = function(ctx, P, s, w){ var v = 0; P.forEach(function(p){ v += X.tw(ctx, p[0], s, w || 800); }); return v; };
  X.seg = function(ctx, P, x, y, s, a, w){ var tw = X.segW(ctx, P, s, w), x0 = a === "right" ? x - tw : a === "center" ? x - tw / 2 : x; P.forEach(function(p){ x0 += X.T(ctx, p[0], x0, y, {s:s, w:w || 800, a:"left", c:p[1]}); }); return tw; };
  /* pastille : fond clair cerclé (ou bg plein) */
  X.tagW = function(ctx, t, s){ return X.tw(ctx, t, s || 12.5, 800) + 16; };
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12.5, w = X.tagW(ctx, t, s), h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, col = o.c || X.INK;
    X.raw(ctx, function(){ X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || (X.dk(ctx) ? X.N.tag : "rgba(255,255,255,.95)"); ctx.fill(); }); if (!o.bg){ ctx.strokeStyle = col; ctx.lineWidth = 1.2; X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.stroke(); }
    if (o.bg) X.raw(ctx, function(){ X.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:800, c:"#ffffff", a:"left"}); }); else X.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:800, c:col, a:"left"}); return w; };
  /* bandeau du haut : grande valeur (segments [texte, couleur]), phrase, pastille à droite (chip.t : un texte, ou plusieurs du plus long au plus court) ; al estompe la valeur et la phrase, pas la pastille : si la place manque, c'est alors l'ancienne valeur qui s'efface */
  X.head = function(ctx, W, big, small, chip, al, sc){ var mob = W < 420, s = mob ? 23 : 27, cs = mob ? 12.5 : 13.5, ct = chip ? [].concat(chip.t) : [], cw = 0, ss = mob ? 13.5 : 15; if (typeof big === "string") big = [[big]];
    X.card(ctx, 10, 10, W - 20, 72); var tb = X.segW(ctx, big, 19), t = ct.filter(function(z){ return tb + X.tagW(ctx, z, cs) + 10 <= W - 50; })[0]; if (chip && !t && al < 1){ t = ct[0]; big = []; } if (t) cw = X.tagW(ctx, t, cs) + 10;
    while (s > 15 && X.segW(ctx, big, s) + cw > W - 50) s -= 0.5; if (t) X.tag(ctx, t, W - 22, 37.5, {s:cs, a:"right", c:chip.c || X.MUT});
    ctx.save(); if (al != null) ctx.globalAlpha *= al; X.seg(ctx, big, 24, 37.5, s, "left"); X.fit(ctx, small, 24, 65, W - 46, {s:ss, w:700, a:"left", c:sc}); ctx.restore(); };
  /* formule en ligne. Morceaux : "texte" ou ["texte", couleur] ; {f:[haut, bas]} fraction avec barre ; {p:[morceaux], e:"12"} parenthèses et exposant ; {q:[morceaux]} racine carrée ; {l:"n → ∞"} limite. y = axe des barres de fraction */
  function eqGo(ctx, L, x, y, s, col, on){ var x0 = x; (Array.isArray(L) ? L : [L]).forEach(function(q){
      if (typeof q === "string" || Array.isArray(q)){ var t = typeof q === "string" ? q : q[0], c = typeof q === "string" ? col : q[1]; if (on) X.T(ctx, t, x, y, {s:s, w:800, c:c, a:"left"}); x += X.tw(ctx, t, s, 800); return; }
      var cc = q.c || col, w, a, b, g, i0;
      if (q.f){ a = eqGo(ctx, q.f[0], 0, 0, s, cc, 0); b = eqGo(ctx, q.f[1], 0, 0, s, cc, 0); w = Math.max(a, b) + 5; g = s * 0.64;
        if (on){ eqGo(ctx, q.f[0], x + 1 + (w - a) / 2, y - g - 0.5, s, cc, 1); eqGo(ctx, q.f[1], x + 1 + (w - b) / 2, y + g + 1.5, s, cc, 1); X.line(ctx, [[x + 2, y], [x + w, y]], cc, Math.max(1.3, s * 0.1)); } x += w + 2; return; }
      if (q.l){ a = X.tw(ctx, "lim", s, 800); g = Math.max(12.2, s * 0.72); b = X.tw(ctx, q.l, g, 700); w = Math.max(a, b); if (on){ X.T(ctx, "lim", x + w / 2, y, {s:s, w:800, c:cc}); X.T(ctx, q.l, x + w / 2, y + s * 0.98, {s:g, w:700, c:cc}); } x += w + 5; return; }   /* limite : « lim », et dessous « n → ∞ » */
      var tall = q.tall || (q.p || q.q).some(function(z){ return z && z.f; }), h = s * (tall ? 1.28 : 0.66);
      if (q.p){ a = eqGo(ctx, q.p, 0, 0, s, cc, 0); i0 = s * 0.42;
        if (on){ ctx.save(); ctx.strokeStyle = cc; ctx.lineWidth = Math.max(1.4, s * 0.12); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + i0, y - h); ctx.quadraticCurveTo(x - i0 * 0.1, y, x + i0, y + h); ctx.moveTo(x + i0 + a + 3, y - h); ctx.quadraticCurveTo(x + i0 * 2.1 + a + 3, y, x + i0 + a + 3, y + h); ctx.stroke(); ctx.restore(); eqGo(ctx, q.p, x + i0 + 1.5, y, s, cc, 1); }
        x += a + i0 * 2 + 4; if (q.e){ if (on) X.T(ctx, q.e, x, y - h + s * 0.32, {s:s * 0.82, w:800, c:q.ec || cc, a:"left"}); x += X.tw(ctx, q.e, s * 0.82, 800) + 2; } return; }
      a = eqGo(ctx, q.q, 0, 0, s, cc, 0); i0 = s * 0.62; h *= 1.14; x += 2; if (on){ X.line(ctx, [[x + 1, y + h * 0.1], [x + i0 * 0.35, y], [x + i0 * 0.66, y + h * 0.92], [x + i0, y - h], [x + i0 + a + 3, y - h]], cc, Math.max(1.3, s * 0.1)); eqGo(ctx, q.q, x + i0 + 2, y, s, cc, 1); } x += i0 + a + 7; }); return x - x0; }
  X.eqW = function(ctx, L, s){ return eqGo(ctx, L, 0, 0, s, X.INK, 0); };
  /* o = {s, c, a, mx} : corps réduit pour tenir dans mx */
  X.eq = function(ctx, L, x, y, o){ var s = o.s; while (s > 12.2 && o.mx && X.eqW(ctx, L, s) > o.mx) s -= 0.2; var w = X.eqW(ctx, L, s); eqGo(ctx, L, o.a === "right" ? x - w : o.a === "center" ? x - w / 2 : x, y, s, o.c || X.INK, 1); return w; };
  /* graphe : quadrillage léger, axes, graduations [[valeur, texte], …] ; renvoie {X, Y, ix, iy, L, R, T, B} */
  X.plot = function(ctx, o){ var L = o.L, R = o.R, T = o.T, B = o.B, dk = X.dk(ctx), a = {L:L, R:R, T:T, B:B}, g = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)";
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); }; a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    X.raw(ctx, function(){ o.xt.forEach(function(t){ X.line(ctx, [[a.X(t[0]), T], [a.X(t[0]), B]], g, 1); }); o.yt.forEach(function(t){ X.line(ctx, [[L, a.Y(t[0])], [R, a.Y(t[0])]], g, 1); }); });
    o.xt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], a.X(t[0]), B + 11, {s:12.2, w:600, c:X.MUT}); }); o.yt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], L - 9, a.Y(t[0]), {s:12.2, w:600, c:X.MUT, a:"right"}); });
    X.raw(ctx, function(){ X.line(ctx, [[L, T - 4], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); return a; };
  /* nombres : d décimales, milliers séparés par une espace fine */
  X.fx = function(v, d){ var s = Math.abs(v).toFixed(d).split("."), n = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); return (v < 0 && +s.join(".") !== 0 ? "−" : "") + n + (s[1] ? "," + s[1] : ""); };
  X.pc = function(v, d){ return X.fx(v * 100, d == null ? 1 : d) + "\u00a0%"; };
  /* pas « rond » (1, 2 ou 5 fois une puissance de dix) */
  X.nice = function(z){ var d = Math.pow(10, Math.floor(Math.log10(z) + 1e-9)), m = z / d; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * d; };
  /* horloge réelle : la démo garde son rythme même si la page dessine lentement */
  X.clock = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, start){ var d = {on:true, t:0, stop:function(){ d.on = false; }}; k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; start(); }); return d; };
  return X;
})();
/* aides propres à la statistique : personnes, flèches, titres de démo, accolades, poignées */
(function(X){
  X.VI = "#6236c4";
  /* silhouette sobre : tête et épaules ; (x, y) = centre de la tête, r = rayon de la tête ; hauteur totale 3,5 r, largeur 3,5 r */
  X.perso = function(ctx, x, y, r, col, o){ o = o || {}; var cn = X.nt(ctx, col), cd = X.dk(ctx) ? X.N.card : "#ffffff"; X.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al;
      ctx.beginPath(); ctx.moveTo(x - r * 1.75, y + r * 2.5); ctx.bezierCurveTo(x - r * 1.75, y + r * 0.95, x - r * 0.9, y + r * 0.9, x, y + r * 0.9); ctx.bezierCurveTo(x + r * 0.9, y + r * 0.9, x + r * 1.75, y + r * 0.95, x + r * 1.75, y + r * 2.5); ctx.closePath();
      if (!o.nu){ ctx.lineJoin = "round"; ctx.strokeStyle = o.bord || cd; ctx.lineWidth = Math.min(2.4, r * 0.34); ctx.stroke(); } ctx.fillStyle = X.lin(ctx, 0, y + r * 0.9, 0, y + r * 2.5, [[0, X.shade(cn, 0.12)], [1, X.shade(cn, -0.14)]]); ctx.fill();
      if (!o.nu) X.disc(ctx, x, y, r + Math.min(1.2, r * 0.17), o.bord || cd); X.disc(ctx, x, y, r, X.shade(cn, 0.2)); if (r > 5) X.disc(ctx, x - r * 0.3, y - r * 0.32, r * 0.34, "rgba(255,255,255,.22)"); ctx.restore(); }); };
  X.TONS = ["#5b6f8c", "#7186a3", "#4c6180", "#8497b0"];
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, h){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); h = Math.min(h || 9, L); if (L < 0.5) return; X.line(ctx, [[x0, y0], [x1 - Math.cos(a) * h * 0.8, y1 - Math.sin(a) * h * 0.8]], col, w || 2.4); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  /* barre d'erreur horizontale, avec embouts ; hors du cadre [L ; R], une flèche remplace l'embout */
  X.barre = function(ctx, x0, x1, y, L, R, col, w, e){ var a = Math.max(L, x0), b = Math.min(R, x1); e = e || 7; X.line(ctx, [[a, y], [b, y]], col, w || 5); if (x0 >= L) X.line(ctx, [[a, y - e], [a, y + e]], col, 3); else X.arrow(ctx, a + 14, y, a - 6, y, col, w || 5, 13); if (x1 <= R) X.line(ctx, [[b, y - e], [b, y + e]], col, 3); else X.arrow(ctx, b - 14, y, b + 6, y, col, w || 5, 13); };
  /* accolade horizontale sous une pile : de x0 à x1, pointe vers le bas */
  X.accolade = function(ctx, x0, x1, y, h, col, w){ var m = (x0 + x1) / 2, r = Math.min(h / 2, (x1 - x0) / 4); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo(x0, y + h / 2, x0 + r, y + h / 2); ctx.lineTo(m - r, y + h / 2); ctx.quadraticCurveTo(m, y + h / 2, m, y + h); ctx.quadraticCurveTo(m, y + h / 2, m + r, y + h / 2); ctx.lineTo(x1 - r, y + h / 2); ctx.quadraticCurveTo(x1, y + h / 2, x1, y); ctx.stroke(); ctx.restore(); };
  /* titres d'une démo : [[début, grand, petit, options], …] ; le dernier commencé au temps t */
  X.titre = function(t, L){ var h = L[0]; L.forEach(function(z){ if (t >= z[0]) h = z; }); return h; };
  X.note = function(k){ var n = k.note("", ""), v = ""; return function(h, kd){ kd = kd || ""; if (v !== h + kd){ v = h + kd; n.set(h, kd); } }; };
  X.sg = function(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9 ? " = " : " ≈ "; };
  /* nombre sans zéro inutile */
  X.nz = function(v, d){ var s = X.fx(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };
  /* anneau qui signale un objet à attraper */
  X.appel = function(ctx, x, y, r, col, T){ var u = (T * 0.8) % 1; ctx.save(); ctx.strokeStyle = X.rgba(col, 0.6 * (1 - u)); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, r + 6 * u, 0, 6.2832); ctx.stroke(); ctx.restore(); };
  X.mix = function(a, b, u){ function h(z){ var n = parseInt(z.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; } var p = h(a), q = h(b); u = X.clamp(u, 0, 1); return "#" + p.map(function(v, i){ return ("0" + Math.round(v + (q[i] - v) * u).toString(16)).slice(-2); }).join(""); };
})(LX);
SFA.LX8 = LX;
})();
/* </v8 aides> */
/* <v10 styles> */
/* styles « page de manuel » (X.M) et « maquette isométrique » (X.Q), choisis par Enzo le 01/01/2027 ; X = SFA.LX8. Écrits à la main, sans ressource externe. */
(function(X){
if (!X || (X.M && X.M.v >= 3)) return;
var TAU = 6.283185307, M = {v:3}, Q = {v:3}, SE = '"SFA Math","STIX Two Text",Cambria,Georgia,serif';
/* ---------- police mathématique : fichiers du site (kit/fonts), chargés une fois ---------- */
(function(){ if (!window.FontFace || window.SFA_MATH) return; window.SFA_MATH = 1; var s = [].slice.call(document.scripts).map(function(e){ return e.src || ""; }).filter(function(u){ return /\/(kit|secondaire|universite)\//.test(u); })[0]; if (!s) return;
  var b = s.replace(/\/(kit|secondaire|universite)\/.*$/, "/kit/fonts/stix-two-"), L = []; function ch(f, w, st, r){ var g = new FontFace("SFA Math", "url(" + b + f + ".woff2)", {weight:w, style:st, unicodeRange:r}); document.fonts.add(g); L.push(g.load()["catch"](function(){})); }
  [["latin", "U+0000-00FF,U+2000-206F,U+20AC,U+2212"], ["greek", "U+0370-03FF"]].forEach(function(r){ [["500", "normal"], ["500", "italic"], ["600", "normal"]].forEach(function(f){ ch("text-" + r[0] + "-" + f[0] + "-" + f[1], f[0], f[1], r[1]); }); });
  [["500", "normal"], ["500", "italic"], ["600", "normal"]].forEach(function(f){ ch("math-symboles", f[0], f[1], "U+207A-207B,U+2100-214F,U+2190-2211,U+2213-22FF,U+25B3,U+25E6,U+27E8-27E9,U+27F6"); });
  Promise.all(L).then(function(){ window.dispatchEvent(new Event("resize")); }); })();
function cl(v, a, b){ return v < a ? a : v > b ? b : v; }
/* =====================================================  M : page de manuel  ===================================================== */
/* couleurs par leur nom : EN encre, BL bleu, OR orange, VE vert, RO rouge, GR gris, CL gris clair ; une autre couleur (#rrggbb) passe telle quelle */
var JOUR = {EN:"#15191f", BL:"#1f5fbf", OR:"#d9650f", VE:"#1f7a4d", RO:"#c22f2f", GR:"#6d7480", CL:"#d5dae1", FD:"#ffffff"}, NUIT = {EN:"#eef2f8", BL:"#7db2ff", OR:"#ffa25c", VE:"#5fd39a", RO:"#ff8a80", GR:"#a3aec0", CL:"#3a475c", FD:"#101a2b"};
M.col = function(ctx, c){ c = c || "EN"; if (c[0] === "=") return c.slice(1); var n = X.dk(ctx); return (n ? NUIT : JOUR)[c] || (n ? X.nt(ctx, c) : c); };
M.pale = function(ctx, c, k){ return "=" + X.mix(M.col(ctx, c).slice(0, 7), M.col(ctx, "FD"), k == null ? 0.5 : k); };
if (!X.mix) X.mix = function(a, b, u){ function h(z){ var n = parseInt(z.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; } var p = h(a), q = h(b); return "#" + p.map(function(v, i){ return ("0" + Math.round(v + (q[i] - v) * u).toString(16)).slice(-2); }).join(""); };
M.font = function(s, st){ st = st || ""; return (st.indexOf("i") >= 0 ? "italic " : "") + (st.indexOf("b") >= 0 && st.indexOf("i") < 0 ? 600 : 500) + " " + s + "px " + SE; };
M.page = function(ctx, W, H){ X.raw(ctx, function(){ if (X.dk(ctx)) ctx.clearRect(-400, -400, W + 1600, H + 1600); else { ctx.fillStyle = "#ffffff"; ctx.fillRect(-400, -400, W + 1600, H + 1600); } }); };
/* texte : *x* met en italique (toutes les variables, aussi dans un texte déjà en italique), _{12} indice, ^{2} exposant. o = {s corps, c couleur, a left|center|right, st "b" gras, "i" tout en italique, mx largeur à ne pas dépasser} ; renvoie la largeur */
var PC = {}, PN = 0;
function mots(t, it){ var k = t + (it ? "|i" : ""); if (PC[k]) return PC[k]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}|\*([^*]+)\*/g, m, l = 0;
  function add(s, n, i){ if (s) out.push([s, n, i]); } function sous(s, n){ s.split(/\*([^*]+)\*/).forEach(function(q, j){ add(q, n, it || j % 2); }); }
  while ((m = re.exec(t))){ add(t.slice(l, m.index), 0, !!it); if (m[1] != null) sous(m[1], 1); else if (m[2] != null) sous(m[2], 2); else add(m[3], 0, 1); l = re.lastIndex; }
  add(t.slice(l), 0, !!it); if (++PN > 2000){ PC = {}; PN = 0; } return (PC[k] = out); }
var KS = [1, 0.70, 0.70], KY = [0, 0.27, -0.38];
function larg(ctx, t, s, st){ var w = 0, b = (st || "").indexOf("b") >= 0 ? "b" : ""; mots(String(t), (st || "").indexOf("i") >= 0).forEach(function(p){ ctx.font = M.font(s * KS[p[1]], p[2] ? "i" : b); w += ctx.measureText(p[0]).width; }); return w; }
M.w = function(ctx, t, s, st){ ctx.save(); var w = larg(ctx, t, s, st); ctx.restore(); return w; };
M.T = function(ctx, t, x, y, o){ o = o || {}; t = String(t); var s = o.s || 16, st = o.st || "", b = st.indexOf("b") >= 0 ? "b" : "", w; ctx.save(); w = larg(ctx, t, s, st); if (o.mx) while (w > o.mx && s > 12.2){ s -= 0.25; w = larg(ctx, t, s, st); }
  var x0 = o.a === "center" ? x - w / 2 : o.a === "right" ? x - w : x; X.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, o.c); ctx.textAlign = "left"; ctx.textBaseline = "middle"; if (o.fond){ var pc = ctx.fillStyle; ctx.fillStyle = M.col(ctx, "FD"); ctx.fillRect(x0 - 4, y - s * 0.62, w + 8, s * 1.24); ctx.fillStyle = pc; }
    mots(t, st.indexOf("i") >= 0).forEach(function(p){ ctx.font = M.font(s * KS[p[1]], p[2] ? "i" : b); ctx.fillText(p[0], x0, y + s * KY[p[1]] + s * 0.04); x0 += ctx.measureText(p[0]).width; }); }); ctx.restore(); return w; };
/* la plus longue version qui tient */
M.pick = function(ctx, L, s, st, mx){ L = [].concat(L); for (var i = 0; i < L.length; i++) if (M.w(ctx, L[i], s, st) <= mx) return L[i]; return L[L.length - 1]; };
/* titre de la page : grand = texte ou segments [[texte, couleur], …] ; petit = texte, ou versions de la plus longue à la plus courte ; occupe y de 0 à 78 */
M.head = function(ctx, W, big, small, al, sc){ var P = typeof big === "string" ? [[big]] : big, s = W < 420 ? 25 : 29, ss = W < 420 ? 16 : 17.5; function tw(){ return P.reduce(function(a, p){ return a + M.w(ctx, p[0], s, "b"); }, 0); } while (s > 17 && tw() > W - 40) s -= 0.5;
  ctx.save(); if (al != null) ctx.globalAlpha *= al; var x = 20; P.forEach(function(p){ x += M.T(ctx, p[0], x, 34, {s:s, st:"b", c:p[1]}); }); if (small) M.T(ctx, M.pick(ctx, small, ss, "i", W - 40), 20, 62, {s:ss, st:"i", c:sc || "GR", mx:W - 40}); ctx.restore(); };
M.line = function(ctx, P, c, w, dash){ X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = w || 1.6; ctx.lineJoin = "round"; ctx.lineCap = dash ? "butt" : "round"; if (dash) ctx.setLineDash(dash === true ? [5, 4] : dash); ctx.beginPath(); P.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.stroke(); ctx.restore(); }); };
function tete(ctx, x, y, a, h, l){ ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(a) * h - Math.sin(a) * l, y - Math.sin(a) * h + Math.cos(a) * l); ctx.lineTo(x - Math.cos(a) * h * 0.78, y - Math.sin(a) * h * 0.78); ctx.lineTo(x - Math.cos(a) * h + Math.sin(a) * l, y - Math.sin(a) * h - Math.cos(a) * l); ctx.closePath(); ctx.fill(); }
/* flèche (vecteur, sens) ; M.vec ajoute le nom du vecteur (notation SFA : flèche au lycée, barre à l'université, choisie d'après l'adresse de la page) : nom "F", o.i indice, o.dx, o.dy décalage du nom */
M.fl = function(ctx, x0, y0, x1, y1, c, w, h){ var L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); if (L < 1) return; w = w || 2; h = Math.min(h || 6 + w * 2.6, L); X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = ctx.fillStyle = M.col(ctx, c); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * h * 0.75, y1 - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, x1, y1, a, h, h * 0.40); ctx.restore(); }); };
M.nomvec = function(ctx, n, i, x, y, s, c, a){ var w = M.w(ctx, "*" + n + "*", s), wi = i ? M.w(ctx, "_{" + i + "}", s) : 0, x0 = a === "center" ? x - (w + wi) / 2 : a === "right" ? x - w - wi : x; M.T(ctx, "*" + n + "*" + (i ? "_{" + i + "}" : ""), x0, y, {s:s, c:c}); if (/\/secondaire\//.test(location.pathname)) M.fl(ctx, x0 + 1, y - s * 0.56, x0 + w + 1, y - s * 0.56, c, Math.max(1, s * 0.07), s * 0.32); else X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = Math.max(1.1, s * 0.075); ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(x0 + 1, y - s * 0.55); ctx.lineTo(x0 + w + 2, y - s * 0.55); ctx.stroke(); ctx.restore(); }); return w + wi; };
M.vec = function(ctx, x0, y0, x1, y1, c, n, o){ o = o || {}; M.fl(ctx, x0, y0, x1, y1, c, o.w || 2.4); if (!n) return; var a = Math.atan2(y1 - y0, x1 - x0), s = o.s || 19; M.nomvec(ctx, n, o.i, (o.m ? (x0 + x1) / 2 : x1) + (o.dx != null ? o.dx : Math.cos(a) * 14), (o.m ? (y0 + y1) / 2 : y1) + (o.dy != null ? o.dy : Math.sin(a) * 16), s, c, o.a || "center"); };
/* cote d'une longueur : trait interrompu autour du texte, deux pointes */
M.cote = function(ctx, x0, y0, x1, y1, t, c, s){ s = s || 16; var L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, w = t ? M.w(ctx, t, s) : 0, g = t ? Math.min(Math.abs(ux) > 1e-3 ? (w / 2 + 5) / Math.abs(ux) : 1e9, Math.abs(uy) > 1e-3 ? (s * 0.68) / Math.abs(uy) : 1e9) : 0, h = L / 2 - g;
  if (h > 7){ M.fl(ctx, mx - ux * g, my - uy * g, x0, y0, c, 1.2, 7); M.fl(ctx, mx + ux * g, my + uy * g, x1, y1, c, 1.2, 7); if (t) M.T(ctx, t, mx, my, {s:s, c:c, a:"center"}); }
  else { M.fl(ctx, x0 - ux * 14, y0 - uy * 14, x0, y0, c, 1.2, 7); M.fl(ctx, x1 + ux * 14, y1 + uy * 14, x1, y1, c, 1.2, 7); if (t) M.T(ctx, t, mx + (Math.abs(uy) > 0.5 ? w / 2 + 9 : 0), my - (Math.abs(uy) > 0.5 ? 0 : s * 0.95), {s:s, c:c, a:"center"}); } };
/* appui hachuré : les hachures sont à gauche du sens (x0, y0) → (x1, y1) ; M.sol = sol de gauche à droite, hachures dessous */
M.appui = function(ctx, x0, y0, x1, y1, c){ var L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, i; M.line(ctx, [[x0, y0], [x1, y1]], c, 2.2); for (i = 4; i < L; i += 8.5) M.line(ctx, [[x0 + ux * i, y0 + uy * i], [x0 + ux * (i - 6) + uy * 8, y0 + uy * (i - 6) - ux * 8]], c, 0.9); };
M.sol = function(ctx, x0, x1, y, c){ M.appui(ctx, x1, y, x0, y, c); };
/* hachures d'une zone : chemin = fonction qui trace le contour */
M.hach = function(ctx, chemin, c, pas, B){ X.raw(ctx, function(){ ctx.save(); ctx.beginPath(); chemin(ctx); ctx.clip(); ctx.strokeStyle = M.col(ctx, c); ctx.globalAlpha *= 0.55; ctx.lineWidth = 1; var i, b = B || [0, 0, 700, 700], h = b[3] - b[1]; ctx.beginPath(); for (i = b[0] - h; i < b[2]; i += pas || 7){ ctx.moveTo(i, b[3]); ctx.lineTo(i + h, b[1]); } ctx.stroke(); ctx.restore(); }); };
M.zone = function(ctx, chemin, c, al){ X.raw(ctx, function(){ ctx.save(); ctx.beginPath(); chemin(ctx); ctx.globalAlpha *= al == null ? 0.16 : al; ctx.fillStyle = M.col(ctx, c); ctx.fill(); ctx.restore(); }); };
/* point plein cerclé de blanc ; M.poi = poignée à glisser (anneau) ; M.cercle = contour */
M.pt = function(ctx, x, y, c, r){ X.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, (r || 6) + 1.6, 0, TAU); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); ctx.beginPath(); ctx.arc(x, y, r || 6, 0, TAU); ctx.fillStyle = M.col(ctx, c); ctx.fill(); }); };
M.poi = function(ctx, x, y, c, r, T){ r = r || 8; X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, c); if (T != null){ var u = (T * 0.8) % 1; ctx.globalAlpha *= 0.55 * (1 - u); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r + 3 + 8 * u, 0, TAU); ctx.stroke(); ctx.restore(); ctx.save(); ctx.strokeStyle = M.col(ctx, c); } ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }); };
M.cercle = function(ctx, x, y, r, c, w, fond){ X.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (fond){ ctx.fillStyle = M.col(ctx, fond === true ? "FD" : fond); ctx.fill(); } ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = w || 1.6; ctx.stroke(); }); };
/* angle marqué de a0 à a1 (radians, y vers le bas), nom au milieu */
M.angle = function(ctx, x, y, r, a0, a1, c, t, s){ X.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, r, a0, a1, a1 < a0); ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = 1.5; ctx.stroke(); }); if (t){ var m = (a0 + a1) / 2; s = s || 17; M.T(ctx, t, x + Math.cos(m) * (r + s * 0.8), y + Math.sin(m) * (r + s * 0.72), {s:s, c:c, a:"center"}); } };
/* axes fléchés qui passent par zéro s'il est visible. o = {L, R, T, B, x0, x1, y0, y1, xt:[[valeur, texte]…], yt, nx, ny, quad:true} ; renvoie {X, Y, ix, iy, L, R, T, B} */
M.axes = function(ctx, o){ var a = {L:o.L, R:o.R, T:o.T, B:o.B}; a.X = function(v){ return o.L + (v - o.x0) / (o.x1 - o.x0) * (o.R - o.L); }; a.Y = function(v){ return o.B - (v - o.y0) / (o.y1 - o.y0) * (o.B - o.T); }; a.ix = function(p){ return o.x0 + (p - o.L) / (o.R - o.L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (o.B - p) / (o.B - o.T) * (o.y1 - o.y0); };
  var ax = a.X(cl(0, o.x0, o.x1)), ay = a.Y(cl(0, o.y0, o.y1)), s = o.s || 14.5; a.ax = ax; a.ay = ay;
  if (o.quad){ (o.xt || []).forEach(function(t){ M.line(ctx, [[a.X(t[0]), o.T], [a.X(t[0]), o.B]], M.pale(ctx, "CL", 0.45), 1); }); (o.yt || []).forEach(function(t){ M.line(ctx, [[o.L, a.Y(t[0])], [o.R, a.Y(t[0])]], M.pale(ctx, "CL", 0.45), 1); }); }
  M.fl(ctx, o.L - 4, ay, o.R + 12, ay, "EN", 1.3, 9); M.fl(ctx, ax, o.B + 4, ax, o.T - 12, "EN", 1.3, 9);
  (o.xt || []).forEach(function(t){ var x = a.X(t[0]); if (Math.abs(x - ax) > 2 || o.x0 === t[0]) M.line(ctx, [[x, ay - 3.5], [x, ay + 3.5]], "EN", 1.2); if (t[1]) M.T(ctx, t[1], x, ay + 15, {s:s, c:"GR", a:"center"}); });
  (o.yt || []).forEach(function(t){ var y = a.Y(t[0]); if (Math.abs(y - ay) > 2 || o.y0 === t[0]) M.line(ctx, [[ax - 3.5, y], [ax + 3.5, y]], "EN", 1.2); if (t[1]) M.T(ctx, t[1], ax - 9, y, {s:s, c:"GR", a:"right"}); });
  if (o.nx) M.T(ctx, o.nx, o.R + 12, ay + (o.nxb ? 16 : -14), {s:17, a:"right"}); if (o.ny) M.T(ctx, o.ny, ax + 10, o.T - 8, {s:17}); return a; };
/* courbe de f de x0 à x1 dans les axes a, coupée au cadre */
M.courbe = function(ctx, f, a, x0, x1, c, w, dash, n){ var P = [], i, x, y; n = n || 160; X.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(a.L - 2, a.T - 2, a.R - a.L + 4, a.B - a.T + 4); ctx.clip(); }); for (i = 0; i <= n; i++){ x = x0 + (x1 - x0) * i / n; y = f(x); if (isFinite(y)) P.push([a.X(x), cl(a.Y(y), a.T - 400, a.B + 400)]); else if (P.length){ M.line(ctx, P, c, w || 2.6, dash); P = []; } } if (P.length > 1) M.line(ctx, P, c, w || 2.6, dash); ctx.restore(); };
/* ---- grande formule. Morceaux : "texte" (mêmes signes que M.T) ou ["texte", couleur] ; {f:[haut, bas]} fraction ; {q:[…]} racine ; {p:[…], e:"2"} parenthèses et exposant ; {v:"F", i:"12"} vecteur ;
   {g:"∑" | "∫" | "lim", b:"dessous", h:"dessus"} ; c = couleur du morceau. M.eq(ctx, L, x, y, {s, c, a, mx}), y = axe de la formule ---- */
function boite(ctx, L, s, col){ var K = (Array.isArray(L) && !(L.length === 2 && typeof L[0] === "string" && typeof L[1] === "string" && /^(EN|BL|OR|VE|RO|GR|CL|#.{6})$/.test(L[1])) ? L : [L]).map(function(q){ return noeud(ctx, q, s, col); }), w = 0, h = 0, d = 0; K.forEach(function(n){ n.x = w; w += n.w; h = Math.max(h, n.h); d = Math.max(d, n.d); }); return {w:w, h:h, d:d, go:function(x, y){ K.forEach(function(n){ n.go(x + n.x, y); }); }}; }
function noeud(ctx, q, s, col){ var a, b, w;
  if (typeof q === "string" || Array.isArray(q)){ var t = typeof q === "string" ? q : q[0], c = typeof q === "string" ? col : q[1]; w = M.w(ctx, t, s); var ex = /\^\{/.test(t), su = /_\{/.test(t); return {w:w, h:s * (ex ? 0.66 : 0.44), d:s * (su ? 0.52 : 0.36), go:function(x, y){ M.T(ctx, t, x, y, {s:s, c:c}); }}; }
  var cc = q.c || col;
  if (q.f){ var k = s * 0.84; a = boite(ctx, q.f[0], k, cc); b = boite(ctx, q.f[1], k, cc); w = Math.max(a.w, b.w) + s * 0.28; return {w:w + s * 0.16, h:a.h + a.d + s * 0.16, d:b.h + b.d + s * 0.16, go:function(x, y){ x += s * 0.08; a.go(x + (w - a.w) / 2, y - s * 0.12 - a.d); b.go(x + (w - b.w) / 2, y + s * 0.14 + b.h); M.line(ctx, [[x, y], [x + w, y]], cc, Math.max(1.3, s * 0.045)); }}; }
  if (q.q){ a = boite(ctx, q.q, s, cc); var H = a.h + s * 0.14, D = a.d + s * 0.04, g = s * 0.52 + (H + D) * 0.06; return {w:a.w + g + s * 0.14, h:H + s * 0.05, d:D, go:function(x, y){ M.line(ctx, [[x + s * 0.03, y + D * 0.30], [x + s * 0.13, y + D * 0.16], [x + g * 0.52, y + D], [x + g * 0.92, y - H], [x + g + a.w + s * 0.10, y - H]], cc, Math.max(1.4, s * 0.05)); a.go(x + g + s * 0.04, y); }}; }
  if (q.p){ a = boite(ctx, q.p, s, cc); var hh = Math.max(a.h, a.d) + s * 0.06, pw = s * 0.30, ew = q.e ? M.w(ctx, q.e, s * 0.68) + 2 : 0; return {w:a.w + pw * 2 + ew, h:hh + (q.e ? s * 0.2 : 0), d:hh, go:function(x, y){ X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, cc); ctx.lineWidth = Math.max(1.4, s * 0.055); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + pw * 0.8, y - hh); ctx.quadraticCurveTo(x - pw * 0.25, y, x + pw * 0.8, y + hh); var z = x + pw * 2 + a.w; ctx.moveTo(z - pw * 0.8, y - hh); ctx.quadraticCurveTo(z + pw * 0.25, y, z - pw * 0.8, y + hh); ctx.stroke(); ctx.restore(); }); a.go(x + pw, y); if (q.e) M.T(ctx, q.e, x + a.w + pw * 2 + 1, y - hh + s * 0.08, {s:s * 0.68, c:cc}); }}; }
  if (q.v){ w = M.w(ctx, "*" + q.v + "*" + (q.i ? "_{" + q.i + "}" : ""), s); return {w:w + 2, h:s * 0.72, d:s * 0.45, go:function(x, y){ M.nomvec(ctx, q.v, q.i, x, y, s, cc); }}; }
  if (q.g){ var lim = q.g.length > 1, bs = lim ? s : s * 1.5, e = s * 0.56, wb = q.b ? M.w(ctx, q.b, e) : 0, wh = q.h ? M.w(ctx, q.h, e) : 0; a = M.w(ctx, q.g, bs); w = Math.max(a, wb, wh) + s * 0.14; return {w:w, h:(lim ? s * 0.44 : s * 0.8) + (q.h ? e * 1.15 : 0), d:(lim ? s * 0.4 : s * 0.72) + (q.b ? e * 1.2 : 0), go:function(x, y){ M.T(ctx, q.g, x + w / 2, y, {s:bs, c:cc, a:"center"}); if (q.b) M.T(ctx, q.b, x + w / 2, y + (lim ? s * 0.72 : s * 1.16), {s:e, c:cc, a:"center"}); if (q.h) M.T(ctx, q.h, x + w / 2, y - (lim ? s * 0.74 : s * 1.12), {s:e, c:cc, a:"center"}); }}; }
  return {w:0, h:0, d:0, go:function(){}}; }
M.eqb = function(ctx, L, s){ var b = boite(ctx, L, s, "EN"); return {w:b.w, h:b.h, d:b.d}; };
M.eq = function(ctx, L, x, y, o){ o = o || {}; var s = o.s || 30, b = boite(ctx, L, s, o.c || "EN"); while (o.mx && b.w > o.mx && s > 13){ s -= 0.5; b = boite(ctx, L, s, o.c || "EN"); } b.go(o.a === "left" ? x : o.a === "right" ? x - b.w : x - b.w / 2, y); return {w:b.w, h:b.h, d:b.d, s:s}; };
/* légende centrée : [["*T* : période", couleur], …], sur une ou deux lignes */
M.leg = function(ctx, W, y, L, s){ s = s || 15.5; var g = 22, w = L.map(function(l){ return M.w(ctx, l[0], s, "i"); }), R = [[]], t = 0; L.forEach(function(l, i){ if (t && t + w[i] + g > W - 32){ R.push([]); t = 0; } R[R.length - 1].push(i); t += w[i] + g; }); R.forEach(function(r, j){ var tt = r.reduce(function(a, i){ return a + w[i]; }, 0) + g * (r.length - 1), x = (W - tt) / 2; r.forEach(function(i){ M.T(ctx, L[i][0], x, y + (j - (R.length - 1) / 2) * s * 1.4, {s:s, st:"i", c:L[i][1]}); x += w[i] + g; }); }); };
/* =====================================================  Q : maquette isométrique  ===================================================== */
/* a va vers la droite et vers toi, b vers la gauche et vers toi, c vers le haut. Dessiner du fond (petits a + b) vers l'avant. Toujours dans Q.scene : les couleurs y gardent leur valeur la nuit. */
Q.scene = function(ctx, fn){ X.raw(ctx, fn); };
Q.fond = function(ctx, W, H){ X.raw(ctx, function(){ if (X.dk(ctx)) ctx.clearRect(-400, -400, W + 1600, H + 1600); else { ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#d3e6f8"], [1, "#aecdeb"]]); ctx.fillRect(-400, -400, W + 1600, H + 1600); } }); };
Q.head = function(ctx, W, big, small, al, sc){ var P = typeof big === "string" ? [[big]] : big, n = X.dk(ctx), s = W < 420 ? 25 : 29, f = function(z, w){ return w + " " + z + "px Mulish, system-ui, sans-serif"; }, ss = W < 420 ? 15 : 16.5, tw, x; X.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.textBaseline = "middle"; ctx.textAlign = "left";
    do { ctx.font = f(s, 900); tw = P.reduce(function(a, p){ return a + ctx.measureText(p[0]).width; }, 0); s -= 0.5; } while (tw > W - 32 && s > 15); x = (W - tw) / 2; P.forEach(function(p){ ctx.fillStyle = n ? (p[1] ? X.nt(ctx, p[1]) : "#ffffff") : p[1] || "#10305c"; ctx.fillText(p[0], x, 32); x += ctx.measureText(p[0]).width; });
    if (small){ var L = [].concat(small), t = L[L.length - 1], i; for (i = L.length - 1; i >= 0; i--){ ctx.font = f(ss, 700); if (ctx.measureText(L[i]).width <= W - 32) t = L[i]; } while (ss > 12.2 && (ctx.font = f(ss, 700), ctx.measureText(t).width > W - 32)) ss -= 0.25; ctx.textAlign = "center"; ctx.fillStyle = n ? (sc ? X.nt(ctx, sc) : "#b9cdea") : sc || "#2c5d96"; ctx.fillText(t, W / 2, 60); } ctx.restore(); }); };
/* calque gardé en mémoire : Q.calque(mem, ctx, W, H, clé, function(x){ … }), à appeler après Q.vue ; redessiné seulement si la taille, la clé, la nuit ou la vue change */
Q.calque = function(mem, ctx, W, H, cle, fn, orb){ orb = orb || Q._orb; var r = ctx.getTransform().a, k = [Math.round(W), Math.round(H), r.toFixed(3), cle, X.dk(ctx), orb ? orb.a.toFixed(3) + "/" + orb.e.toFixed(3) : ""].join(); if (mem.k !== k){ mem.k = k; mem.cv = document.createElement("canvas"); mem.cv.width = Math.max(1, Math.round(W * r)); mem.cv.height = Math.max(1, Math.round(H * r)); mem.cv._night = ctx.canvas._night; var x = mem.cv.getContext("2d"); x._raw = true; x.scale(r, r); fn(x); } X.raw(ctx, function(){ ctx.drawImage(mem.cv, 0, 0, W, H); }); };
/* vue : S pixels par unité, (CX, CY) = position à l'écran du point (0, 0, 0) ; orb = orbite (Q.orbite) pour que l'élève tourne la maquette.
   V.rx, V.ry : demi-axes à l'écran d'un cercle horizontal de rayon 1 ; V.vz : hauteur à l'écran d'une unité verticale. À employer pour tout dessin fait à la main. */
Q.vue = function(S, CX, CY, nuit, orb){ Q._orb = orb || null; var V = {S:S, CX:CX, CY:CY, n:!!nuit, orb:orb}, al = Math.PI / 4 + (orb ? orb.a : 0), ep = 0.6154797 + (orb ? orb.e : 0), K = 1.2247449, ca = Math.cos(al) * K * S, sa = Math.sin(al) * K * S, se = Math.sin(ep), vz = V.vz = Math.cos(ep) * K * S; V.rx = K * S; V.ry = K * S * se;
  function I(a, b, c){ return [CX + a * ca - b * sa, CY + (a * sa + b * ca) * se - (c || 0) * vz]; } V.I = I;
  /* point du plan horizontal de hauteur c sous le pointeur */
  V.inv = function(x, y, c){ var u = (x - CX) / (K * K * S * S), v = (y - CY + (c || 0) * vz) / (se * K * K * S * S); return [u * ca + v * sa, v * ca - u * sa]; };
  /* profondeur d'un point : dessiner du plus petit au plus grand ; V.trie(ctx, [[a, b, fn], …]) le fait tout seul, quelle que soit la vue */
  V.prof = function(a, b){ return a * sa + b * ca; }; V.trie = function(ctx, L){ L.map(function(o){ return [V.prof(o[0], o[1]), o[2]]; }).sort(function(p, q){ return p[0] - q[0]; }).forEach(function(o){ o[1](ctx); }); };
  function P(ctx, L){ ctx.beginPath(); L.forEach(function(p, i){ var q = I(p[0], p[1], p[2]); ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); }
  V.poly = function(ctx, L, c, al){ ctx.save(); if (al != null) ctx.globalAlpha *= al; P(ctx, L); ctx.fillStyle = c; ctx.fill(); if (al == null){ ctx.strokeStyle = c; ctx.lineWidth = 0.7; ctx.lineJoin = "round"; ctx.stroke(); } ctx.restore(); };
  V.col = function(c){ return Array.isArray(c) ? c : [X.shade(c, 0.22), X.shade(c, -0.10), X.shade(c, -0.27)]; };
  /* boîte : coin (a, b, c), côtés A, B, C ; couleur unique (ombrée seule) ou [dessus, face gauche, face droite] */
  V.boite = function(ctx, a, b, c, A, B, C, col){ var k = V.col(col); V.poly(ctx, [[a, b, c + C], [a + A, b, c + C], [a + A, b + B, c + C], [a, b + B, c + C]], k[0]); V.poly(ctx, [[a, b + B, c], [a + A, b + B, c], [a + A, b + B, c + C], [a, b + B, c + C]], k[1]); V.poly(ctx, [[a + A, b, c], [a + A, b + B, c], [a + A, b + B, c + C], [a + A, b, c + C]], k[2]); };
  /* dessin à plat : sur un plan d'origine o et de côtés u, v (vecteurs) ; fn(ctx) dessine dans le carré [0 ; 1] × [0 ; 1] */
  V.plan = function(ctx, o, u, v, fn){ var p = I(o[0], o[1], o[2]), q = I(o[0] + u[0], o[1] + u[1], o[2] + u[2]), r = I(o[0] + v[0], o[1] + v[1], o[2] + v[2]); ctx.save(); ctx.transform(q[0] - p[0], q[1] - p[1], r[0] - p[0], r[1] - p[1], p[0], p[1]); fn(ctx); ctx.restore(); };
  /* disque posé à plat (ombre, flaque, cible) */
  V.disque = function(ctx, a, b, c, r, col, al){ V.plan(ctx, [a, b, c], [1, 0, 0], [0, 1, 0], function(x){ x.globalAlpha *= al == null ? 1 : al; x.fillStyle = col; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fill(); }); };
  V.ombre = function(ctx, a, b, r, al){ V.disque(ctx, a + r * 0.25, b + r * 0.25, 0, r, V.n ? "#000814" : "#3b2a17", al == null ? 0.22 : al); };
  /* cylindre vertical ; o.haut couleur du dessus, o.al transparence (verre) */
  V.cyl = function(ctx, a, b, c, r, h, col, o){ o = o || {}; var p = I(a, b, c), q = I(a, b, c + h), rx = r * V.rx, ry = r * V.ry; ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.fillStyle = X.lin(ctx, p[0] - rx, 0, p[0] + rx, 0, [[0, X.shade(col, -0.08)], [0.32, X.shade(col, 0.28)], [0.6, X.shade(col, -0.04)], [1, X.shade(col, -0.32)]]); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.lineTo(q[0] - rx, q[1]); ctx.ellipse(q[0], q[1], rx, ry, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.ellipse(q[0], q[1], rx, ry, 0, 0, TAU); ctx.fillStyle = o.haut || X.shade(col, 0.34); ctx.fill(); ctx.restore(); };
  /* bille : trois tons et un reflet */
  V.bille = function(ctx, a, b, c, r, col){ var p = I(a, b, c), R = r * S * 1.1; ctx.save(); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.fillStyle = X.shade(col, -0.26); ctx.fill(); ctx.clip(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p[0] - R * 0.2, p[1] - R * 0.24, R * 0.98, 0, TAU); ctx.fill(); ctx.fillStyle = X.shade(col, 0.42); ctx.beginPath(); ctx.arc(p[0] - R * 0.34, p[1] - R * 0.42, R * 0.5, 0, TAU); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(p[0] - R * 0.4, p[1] - R * 0.48, R * 0.17, 0, TAU); ctx.fill(); ctx.restore(); };
  /* barre, tuyau, câble entre deux points ; w en unités ; reflet si plus de 3 px */
  V.tige = function(ctx, p, q, w, col){ var A = I(p[0], p[1], p[2]), B = I(q[0], q[1], q[2]), e = Math.max(0.8, w * S); ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = X.shade(col, -0.18); ctx.lineWidth = e; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); if (e > 3){ ctx.strokeStyle = X.shade(col, 0.26); ctx.lineWidth = e * 0.36; ctx.beginPath(); ctx.moveTo(A[0] - e * 0.14, A[1] - e * 0.14); ctx.lineTo(B[0] - e * 0.14, B[1] - e * 0.14); ctx.stroke(); } ctx.restore(); };
  V.fleche = function(ctx, p, q, w, col){ var A = I(p[0], p[1], p[2]), B = I(q[0], q[1], q[2]), L = Math.hypot(B[0] - A[0], B[1] - A[1]), a = Math.atan2(B[1] - A[1], B[0] - A[0]), h = Math.min(L, 7 + w * 2.4); if (L < 2) return; ctx.save(); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0] - Math.cos(a) * h * 0.75, B[1] - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, B[0], B[1], a, h, h * 0.45); ctx.restore(); };
  /* socle de la maquette, avec son ombre : rectangle [a0 ; a1] × [b0 ; b1], dessus à c = 0. o = {sol : parquet, carrelage, herbe, beton, eau ou une couleur ; ep épaisseur ; tranche couleur} */
  V.socle = function(ctx, a0, a1, b0, b1, o){ o = o || {}; var e = o.ep || 0.16, m = 0.05, n = V.n, sol = o.sol || "parquet", i, k, N;
    ctx.save(); ctx.filter = "blur(" + Math.max(4, S * 0.14).toFixed(1) + "px)"; V.poly(ctx, [[a0 + 0.08, b0 + 0.08, -e - 0.26], [a1 + 0.24, b0 + 0.08, -e - 0.26], [a1 + 0.24, b1 + 0.24, -e - 0.26], [a0 + 0.08, b1 + 0.24, -e - 0.26]], n ? "#000814" : "#1c426e", n ? 0.6 : 0.36); ctx.restore();
    V.boite(ctx, a0 - m, b0 - m, -e, a1 - a0 + 2 * m, b1 - b0 + 2 * m, e, o.tranche || (n ? ["#4d6a93", "#1b3558", "#264a78"] : ["#f4f8fc", "#2c5d96", "#3f79b8"]));
    var C = {parquet:["#e9cda6", "#e4c498", "#ecd2ae"], carrelage:["#eef3f8", "#dfe8f1"], herbe:["#a9d08a", "#9fc87f"], beton:["#d9dee5", "#d3d9e1"], eau:["#7fc4e8", "#76bde4"]}[sol] || [sol, sol]; if (n) C = C.map(function(c){ return X.shade(c, -0.52); });
    if (sol === "parquet"){ N = Math.max(3, Math.round((b1 - b0) / 0.14)); for (i = 0; i < N; i++){ var u = b0 + (b1 - b0) * i / N, v = b0 + (b1 - b0) * (i + 1) / N; V.poly(ctx, [[a0, u, 0], [a1, u, 0], [a1, v, 0], [a0, v, 0]], C[i % 3]); ctx.strokeStyle = X.shade(C[1], -0.14); ctx.lineWidth = 0.8; for (k = 0; k < (a1 - a0) / 0.8; k++){ var z = a0 + (k * 0.8 + i * 0.37) % (a1 - a0), p = I(z, u), q = I(z, v); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } } }
    else { V.poly(ctx, [[a0, b0, 0], [a1, b0, 0], [a1, b1, 0], [a0, b1, 0]], C[0]); if (sol === "carrelage" || sol === "herbe" || sol === "beton"){ var t = o.pas || 0.25, na = Math.ceil((a1 - a0) / t - 1e-6), nb = Math.ceil((b1 - b0) / t - 1e-6); for (i = 0; i < na; i++) for (k = 0; k < nb; k++) if ((i + k) % 2) V.poly(ctx, [[a0 + i * t, b0 + k * t, 0], [Math.min(a1, a0 + (i + 1) * t), b0 + k * t, 0], [Math.min(a1, a0 + (i + 1) * t), Math.min(b1, b0 + (k + 1) * t), 0], [a0 + i * t, Math.min(b1, b0 + (k + 1) * t), 0]], C[1]); } } };
  /* deux murs du fond, hauteur h : mur A (le long de a, à b = b0, regarde vers la gauche de l'écran) et mur B (le long de b, à a = a0) */
  V.murs = function(ctx, a0, a1, b0, b1, h, o){ o = o || {}; var n = V.n, cA = o.cA || (n ? "#31496d" : "#f7fafd"), cB = o.cB || (n ? "#263b5b" : "#dfeaf5"), pl = o.plinthe || (n ? ["#1b3558", "#16294a"] : ["#3f79b8", "#2c5d96"]), cr = n ? ["#4d6a93", "#3a5580", "#2c4468"] : ["#ffffff", "#e3edf7", "#cfdfef"];
    V.poly(ctx, [[a0, b0, 0], [a1, b0, 0], [a1, b0, h], [a0, b0, h]], cA); V.poly(ctx, [[a0, b0, 0], [a0, b1, 0], [a0, b1, h], [a0, b0, h]], cB); V.poly(ctx, [[a0, b0, 0], [a1, b0, 0], [a1, b0, 0.09], [a0, b0, 0.09]], pl[0]); V.poly(ctx, [[a0, b0, 0], [a0, b1, 0], [a0, b1, 0.09], [a0, b0, 0.09]], pl[1]);
    V.boite(ctx, a0 - 0.06, b0 - 0.06, h, a1 - a0 + 0.06, 0.06, 0.03, cr); V.boite(ctx, a0 - 0.06, b0 - 0.06, h, 0.06, b1 - b0 + 0.06, 0.03, cr); V.poly(ctx, [[a1, b0 - 0.06, 0], [a1, b0, 0], [a1, b0, h + 0.03], [a1, b0 - 0.06, h + 0.03]], cr[2]); V.poly(ctx, [[a0 - 0.06, b1, 0], [a0, b1, 0], [a0, b1, h + 0.03], [a0 - 0.06, b1, h + 0.03]], cr[2]); };
  /* fenêtre sur le mur B (a = a0), de b = u à u + L, de c = v à v + H */
  V.fenetre = function(ctx, a0, u, v, L, H){ function r(x0, y0, x1, y1, c){ V.poly(ctx, [[a0, u + x0, v + y0], [a0, u + x1, v + y0], [a0, u + x1, v + y1], [a0, u + x0, v + y1]], c); } var n = V.n, e = 0.04; r(0, 0, L, H, n ? "#5d7aa3" : "#ffffff"); r(e, e, L - e, H - e, n ? "#0c1830" : "#8fd0f5"); V.poly(ctx, [[a0, u + e, v + e], [a0, u + L - e, v + e], [a0, u + L - e, v + H * 0.24], [a0, u + e, v + H * 0.36]], n ? "#14324a" : "#7cc79a"); r(L / 2 - 0.018, e, L / 2 + 0.018, H - e, n ? "#5d7aa3" : "#ffffff"); r(e, H / 2 - 0.018, L - e, H / 2 + 0.018, n ? "#5d7aa3" : "#ffffff"); V.boite(ctx, a0, u - 0.04, v - 0.04, 0.06, L + 0.08, 0.03, n ? "#5d7aa3" : ["#ffffff", "#d6e3f0", "#c4d8ec"]); };
  /* tableau sur le mur A (b = b0), coin haut gauche en a = u, c = v ; fn(ctx, l, h) écrit dans un cadre de l × h pixels ; formules : M.eq avec c "#f4f8f2" */
  V.tableau = function(ctx, b0, u, v, L, H, fn, vert){ var e = 0.04; V.poly(ctx, [[u - e, b0, v - H - e], [u + L + e, b0, v - H - e], [u + L + e, b0, v + e], [u - e, b0, v + e]], V.n ? "#7d5a35" : "#c58b4e"); V.poly(ctx, [[u, b0, v - H], [u + L, b0, v - H], [u + L, b0, v], [u, b0, v]], vert || "#1d4f46"); V.plan(ctx, [u, b0, v], [L, 0, 0], [0, 0, -H], function(x){ var l = 100 * L, h = 100 * H; x.scale(1 / l, 1 / h); fn(x, l, h); }); };
  /* table : plateau de A × B à la hauteur h, quatre pieds */
  V.table = function(ctx, a, b, A, B, h, col){ col = col || (V.n ? "#6f5638" : "#d9a066"); var p = 0.05, k = X.shade(col, -0.2); [[a + 0.03, b + 0.03], [a + A - 0.08, b + 0.03], [a + 0.03, b + B - 0.08], [a + A - 0.08, b + B - 0.08]].forEach(function(z){ V.boite(ctx, z[0], z[1], 0, p, p, h - 0.05, k); }); V.boite(ctx, a, b, h - 0.05, A, B, 0.05, col); };
  /* récipient en verre de rayon r et hauteur h, rempli jusqu'à nv ; fn(ctx) dessine ce qui est dedans */
  V.verre = function(ctx, a, b, c, r, h, nv, liq, fn){ var p = I(a, b, c), q = I(a, b, c + h), rx = r * V.rx, ry = r * V.ry; ctx.save(); ctx.fillStyle = V.n ? "rgba(160,200,240,.10)" : "rgba(255,255,255,.42)"; ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.lineTo(q[0] - rx, q[1]); ctx.ellipse(q[0], q[1], rx, ry, 0, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.restore(); if (nv > 0.002) V.cyl(ctx, a, b, c, r * 0.94, nv, liq || "#5bb4e6", {al:0.78}); if (fn) fn(ctx);
    ctx.save(); ctx.strokeStyle = V.n ? "rgba(190,215,245,.75)" : "rgba(60,100,140,.75)"; ctx.lineWidth = Math.max(1.2, S * 0.012); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.moveTo(p[0] - rx, p[1]); ctx.lineTo(q[0] - rx, q[1]); ctx.moveTo(p[0] + rx, p[1]); ctx.lineTo(q[0] + rx, q[1]); ctx.stroke(); ctx.beginPath(); ctx.ellipse(q[0], q[1], rx, ry, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = Math.max(1.5, S * 0.022); ctx.beginPath(); ctx.moveTo(p[0] - rx * 0.66, p[1] + ry * 0.55); ctx.lineTo(q[0] - rx * 0.66, q[1] + ry + S * 0.03); ctx.stroke(); ctx.restore(); };
  V.arbre = function(ctx, a, b, h, t){ var n = V.n, c = n ? ["#1d4a3a", "#26604a", "#32785b"] : ["#3c9163", "#4fa975", "#6cc08d"], p = I(a, b, h * 0.62), R = h * 0.34 * S, w = t ? Math.sin(t * 1.3 + a * 5) * R * 0.04 : 0; V.ombre(ctx, a, b, h * 0.26, 0.2); V.tige(ctx, [a, b, 0], [a, b, h * 0.45], h * 0.09, n ? "#4b3826" : "#8a5f3b"); [[0, 0, 1, 0], [-0.16, -0.18, 0.78, 1], [-0.26, -0.32, 0.44, 2]].forEach(function(q){ ctx.fillStyle = c[q[3]]; ctx.beginPath(); ctx.arc(p[0] + q[0] * R + w, p[1] + q[1] * R, R * q[2], 0, TAU); ctx.fill(); }); };
  V.plante = function(ctx, a, b, k){ k = k || 1; V.boite(ctx, a - 0.07 * k, b - 0.07 * k, 0, 0.14 * k, 0.14 * k, 0.15 * k, V.n ? "#8a4a28" : ["#7a4a2b", "#e07a3f", "#bf5f2b"]); var c = V.n ? ["#26604a", "#32785b", "#1d4a3a"] : ["#3f9e68", "#57b57e", "#2f8456"]; for (var i = 0; i < 9; i++){ var g = i / 9 * TAU, p = I(a, b, 0.15 * k), q = I(a + 0.15 * k * Math.cos(g), b + 0.15 * k * Math.sin(g), (0.35 + 0.09 * Math.sin(i * 2.1)) * k), x = (p[0] + q[0]) / 2 + (q[1] - p[1]) * 0.18 * (i % 2 ? 1 : -1), y = (p[1] + q[1]) / 2 - S * 0.045 * k, e = S * 0.04 * k; ctx.fillStyle = c[i % 3]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(x - e, y, q[0], q[1]); ctx.quadraticCurveTo(x + e, y, p[0], p[1]); ctx.fill(); } };
  /* bâtiment : base (a, b), côtés A × B, hauteur h ; toit "plat" ou "pente" ; lum = part des fenêtres allumées [0 ; 1] ; ne, nf = étages et fenêtres par étage */
  V.maison = function(ctx, a, b, A, B, h, col, o){ o = o || {}; var n = V.n, ne = o.ne || Math.max(1, Math.round(h / 0.2)), nf = o.nf || Math.max(1, Math.round(A / 0.16)), nb = Math.max(1, Math.round(B / 0.16)), i, j, kk = 0; if (n) col = X.shade(col, -0.45); V.boite(ctx, a, b, 0, A, B, h, col);
    function allume(){ kk++; return (kk * 0.618) % 1 < (o.lum == null ? (n ? 0.7 : 0) : o.lum); } var on = "#ffd75e", off = n ? "#20324f" : "#9db7d3";
    for (i = 0; i < ne; i++){ var z = h * (i + 0.28) / ne, hz = h / ne * 0.46; for (j = 0; j < nf; j++){ var u = a + A * (j + 0.24) / nf, du = A / nf * 0.52; V.poly(ctx, [[u, b + B, z], [u + du, b + B, z], [u + du, b + B, z + hz], [u, b + B, z + hz]], allume() ? on : off); } for (j = 0; j < nb; j++){ var v = b + B * (j + 0.24) / nb, dv = B / nb * 0.52; V.poly(ctx, [[a + A, v, z], [a + A, v + dv, z], [a + A, v + dv, z + hz], [a + A, v, z + hz]], allume() ? on : X.shade(off, -0.12)); } }
    if (o.toit === "pente"){ var t = o.ct || (n ? "#6b3324" : "#d8603c"), e = 0.03, H = Math.min(A, B) * 0.5; V.poly(ctx, [[a - e, b + B / 2, h + H], [a + A + e, b + B / 2, h + H], [a + A + e, b - e, h], [a - e, b - e, h]], X.shade(t, 0.1)); V.poly(ctx, [[a + A, b, h], [a + A, b + B, h], [a + A, b + B / 2, h + H]], V.col(col)[2]); V.poly(ctx, [[a - e, b + B + e, h - 0.01], [a + A + e, b + B + e, h - 0.01], [a + A + e, b + B / 2, h + H], [a - e, b + B / 2, h + H]], t); } };
  return V; };
/* vue qui tient toujours dans le cadre : comme Q.vue, mais réduite et recentrée si la maquette, une fois tournée, dépassait. L = points extrêmes [[a, b, c], …] (coins du socle, haut des objets), W largeur, h0 et h1 = haut et bas permis (en px) */
Q.cadre = function(S, CX, CY, n, orb, L, W, h0, h1, mx){ var Y = Q.vue(S, CX, CY, n, orb), a = 1e9, b = -1e9, u = 1e9, v = -1e9, f, m = mx == null ? 6 : mx; if (!orb || (!orb.a && !orb.e)) return Y; L.forEach(function(p){ var q = Y.I(p[0], p[1], p[2] || 0); a = Math.min(a, q[0]); b = Math.max(b, q[0]); u = Math.min(u, q[1]); v = Math.max(v, q[1]); }); f = Math.min(1, (W - 2 * m) / (b - a), (h1 - h0) / (v - u)); a = CX + (a - CX) * f; b = CX + (b - CX) * f; u = CY + (u - CY) * f; v = CY + (v - CY) * f; return Q.vue(S * f, CX + Math.max(0, m - a) - Math.max(0, b - W + m), CY + Math.max(0, h0 - u) - Math.max(0, v - h1), n, orb); };
/* orbite : orb = Q.orbite(c, redessine) ; la maquette tourne quand on glisse dans le vide (± 40° autour de la vue de départ, penchée de − 20° à + 22°), au doigt comme à la souris, sans arrêter la démo ; double-clic ou double tape : vue de départ.
   Dans le gestionnaire de c.pointer, appeler en premier : if (orb.geste(type, p, pris)) return; où pris = vrai si le doigt est sur une poignée, une courbe ou un objet à glisser. Passer orb à Q.vue (5e argument). orb.conseil(ctx, x, y) dessine « glisse pour tourner » tant que personne ne l'a fait. */
Q.orbite = function(c, redessine){ var o = {a:0, e:0, va:0, ve:0, tient:false, fait:false}, x0, y0, t0 = 0, xt = 0, yt = 0; if (c && c.cv) c.cv.style.touchAction = "pan-y";
  function pose(a, e){ o.a = cl(a, -0.70, 0.70); o.e = cl(e, -0.35, 0.38); }
  o.geste = function(type, p, pris){ var n; if (type === "down"){ if (pris) return false; n = performance.now(); if (n - t0 < 330 && Math.hypot(p.x - xt, p.y - yt) < 24){ o.retour = true; t0 = 0; } else { t0 = n; o.retour = false; } xt = p.x; yt = p.y; o.tient = true; x0 = p.x; y0 = p.y; if (c && c.cv) c.cv.style.cursor = "grabbing"; return true; }
    if (type === "drag" && o.tient){ var dx = p.x - x0, dy = p.y - y0; if (Math.abs(dx) + Math.abs(dy) > 1) o.fait = true; if (o.fait) o.retour = false; pose(o.a - dx * 0.0075, o.e + dy * 0.0055); x0 = p.x; y0 = p.y; if (redessine) redessine(); return true; }
    if (type === "up" && o.tient){ o.tient = false; if (c && c.cv) c.cv.style.cursor = "grab"; if (redessine) redessine(); return true; } return false; };
  /* à appeler à chaque image avec dt : retour en douceur à la vue de départ après un double-clic */
  o.pas = function(dt){ if (!o.retour) return false; var k = Math.min(1, dt * 6); o.a += -o.a * k; o.e += -o.e * k; if (Math.abs(o.a) + Math.abs(o.e) < 0.004){ o.a = o.e = 0; o.retour = false; } return true; };
  o.remet = function(){ o.retour = true; };
  o.conseil = function(ctx, x, y, T){ if (o.fait) return; X.raw(ctx, function(){ ctx.save(); var n = X.dk(ctx), u = Math.sin((T || 0) * 2.2) * 3; ctx.globalAlpha *= 0.9; ctx.font = "800 12.5px Mulish, system-ui, sans-serif"; var t = "glisse pour tourner", w = ctx.measureText(t).width + 50; ctx.fillStyle = n ? "rgba(27,44,71,.92)" : "rgba(255,255,255,.88)"; X.rr(ctx, x - w / 2, y - 12, w, 24, 12); ctx.fill(); ctx.fillStyle = ctx.strokeStyle = n ? "#cfe0f6" : "#2c5d96"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(t, x - w / 2 + 38, y + 0.5); ctx.lineWidth = 2; ctx.lineCap = "round"; var z = x - w / 2 + 17 + u; ctx.beginPath(); ctx.ellipse(z, y, 8, 3.6, 0, 0.5, 5.6); ctx.stroke(); tete(ctx, z + 7.6, y + 3.2, 1.9, 6, 3); ctx.restore(); }); };
  return o; };
/* étiquette blanche : lignes [[texte, couleur, corps], …], pointe vers (px, py) si donné ; (x, y) = milieu de l'étiquette ; renvoie [x0, y0, x1, y1] */
Q.tag = function(ctx, x, y, L, px, py, W){ var n = X.dk(ctx), R; X.raw(ctx, function(){ ctx.save(); L = L.map(function(l){ return typeof l === "string" ? [l] : l; }); var w = 0, h = 9; L.forEach(function(l){ ctx.font = "800 " + (l[2] || 14.5) + "px Mulish, system-ui, sans-serif"; w = Math.max(w, ctx.measureText(l[0]).width); h += (l[2] || 14.5) * 1.28; }); w += 20; if (W) x = cl(x, w / 2 + 8, W - w / 2 - 8); var f = n ? "#1b2c47" : "#ffffff";
    ctx.shadowColor = n ? "rgba(0,0,0,.5)" : "rgba(20,60,110,.28)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = f; X.rr(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.fill(); ctx.shadowColor = "transparent"; if (px != null){ var hz = Math.abs(px - x) / w > Math.abs(py - y) / h, s; ctx.beginPath(); if (hz){ s = px > x ? 1 : -1; ctx.moveTo(x + s * (w / 2 - 1), y - 6); ctx.lineTo(px, py); ctx.lineTo(x + s * (w / 2 - 1), y + 6); } else { s = py > y ? 1 : -1; var bx = cl(px, x - w / 2 + 16, x + w / 2 - 16); ctx.moveTo(bx - 6, y + s * (h / 2 - 1)); ctx.lineTo(px, py); ctx.lineTo(bx + 6, y + s * (h / 2 - 1)); } ctx.fill(); }
    var yy = y - h / 2 + 4.5; ctx.textAlign = "center"; ctx.textBaseline = "middle"; L.forEach(function(l){ var s = l[2] || 14.5; ctx.font = "800 " + s + "px Mulish, system-ui, sans-serif"; ctx.fillStyle = n ? (l[1] ? X.nt(ctx, l[1]) : "#ffffff") : l[1] || "#10305c"; ctx.fillText(l[0], x, yy + s * 0.68); yy += s * 1.28; }); R = [x - w / 2, y - h / 2, x + w / 2, y + h / 2]; ctx.restore(); }); return R; };
/* carte blanche pour un graphe ou des barres sous la maquette : même allure que Q.tag */
Q.carte = function(ctx, x, y, w, h){ X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = X.dk(ctx) ? "rgba(0,0,0,.45)" : "rgba(20,60,110,.22)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; ctx.fillStyle = X.dk(ctx) ? "#16243a" : "#ffffff"; X.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.restore(); }); };
X.M = M; X.Q = Q;
})(window.SFA && SFA.LX8);
/* </v10 styles> */
(function(){
var P = SFA.draw.palette;
function term(v,sym,first){ /* v coefficient, sym "x²" ou "x" ou "" */
  if(Math.abs(v)<1e-12) return "";
  var a=Math.abs(v), s = first ? (v<0?"−":"") : (v<0?" − ":" + ");
  var num = (a===1 && sym) ? "" : SFA.fmt(a,3);
  return s+num+sym;
}
function eq(a,b,c){ var s=term(a,"x²",true); s+=term(b,"x",s===""); s+=term(c,"",s===""); return s||"0"; }

/* <v8 m4-c03-abc> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : trois lettres, trois couleurs ; c fait glisser la courbe, a l'ouvre ou la retourne, b déplace le sommet */
var M = D.M, H = 620, f2 = function(v){ return D.nz(v, 2); };
SFA.sim({
  id:"m4-c03-abc", ch:"c03", tag:"Classique",
  titre:"La parabole y = ax² + bx + c : à quoi servent a, b, c ?",
  resume:"Trois lettres, trois couleurs, une parabole : c la fait monter, a l'ouvre ou la retourne, b déplace son sommet.",
  but:"Attrape le point orange (c), le sommet rouge (b) ou la poignée bleue (a) et regarde ce qui change dans l'équation. Un seul nombre change à la fois.",
  aRetenir:"Le signe de a donne l'ouverture (a > 0 vers le haut, a < 0 vers le bas), c est l'ordonnée à l'origine (la courbe coupe l'axe y en (0 ; c)). Le sommet est en x = −b/(2a) ; l'axe de symétrie est la droite x = −b/(2a).",
  piege:"Le sommet n'est pas le point d'ordonnée c, et son abscisse est −b/(2a), pas −b/a. Si a = 0, ce n'est plus une parabole mais une droite.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = null, wake = 5;
    var a = k.slider("a", -3, 3, 0.25, 1, "", function(){ stop("a"); }), b = k.slider("b", -6, 6, 0.5, -2, "", function(){ stop("b"); }), cc = k.slider("c", -6, 6, 0.5, -3, "", function(){ stop("c"); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Équation", "Sommet", "Axe de symétrie", "Zéros (Δ = b² − 4ac)"]), nt = D.note(k), v = {a:1, b:-2, c:-3};
    function stop(q){ if (demo.on){ if (q !== "a") a.set(Math.round(v.a * 4) / 4); if (q !== "b") b.set(Math.round(v.b * 2) / 2); if (q !== "c") cc.set(Math.round(v.c * 2) / 2); } demo.stop(); lire(); wake = 2; }
    function lire(){ v = {a:+a.value, b:+b.value, c:+cc.value}; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ v = {c:va(t, [[3, -3], [5, 2], [6.6, 2], [8.2, -3]]), a:va(t, [[9.4, 1], [10.9, 3], [11.9, 3], [13.4, 0.5], [14.4, 0.5], [15.6, 1]].concat([[17.4, 1]])), b:va(t, [[18, -2], [20.2, 3], [21.4, 3], [23, -2]])};
      if (t > 15.6 && t < 18){ v.a = t < 16.6 ? D.lerp(1, -1, D.ease(D.u(t, 15.6, 16.5))) : D.lerp(-1, 1, D.ease(D.u(t, 17.3, 18))); } a.set(Math.round(v.a * 4) / 4); b.set(Math.round(v.b * 2) / 2); cc.set(Math.round(v.c * 2) / 2); }
    var TI = [[0, [["À quoi servent "], ["*a*", "BL"], [", "], ["*b*", "VE"], [", "], ["*c*", "OR"], [" ?"]], ["trois nombres suffisent pour dessiner la courbe", "trois nombres dessinent la courbe"]],
      [3, [["*c*", "OR"], [" fait monter la courbe"]], ["elle coupe l'axe vertical à la hauteur *c*"]],
      [9.2, [["*a*", "BL"], [" règle l'ouverture"]], ["à 1 du sommet, la courbe a monté de *a*"]],
      [15.6, [["*a*", "BL"], [" négatif : elle se retourne"]], ["le sommet devient un maximum"]],
      [18, [["*b*", "VE"], [" déplace le sommet"]], ["la courbe garde la même forme et passe toujours par *c*", "même forme, et toujours par *c*"]],
      [23.2, [["Sommet en "], ["*x* = −*b*/(2*a*)", "RO"]], ["ici 2/(2 × 1) = 1 : c'est aussi l'axe de symétrie"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null, bd = 26; if (!A) return; wake = 6;
      (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if (type === "drag" && drag){ var y = A.iy(p.y), x = A.ix(p.x), s = v.a ? -v.b / (2 * v.a) : 0; if (drag === "c") cc.set(D.clamp(Math.round(y * 2) / 2, -6, 6)); if (drag === "b" && v.a) b.set(D.clamp(Math.round(-4 * v.a * x) / 2, -6, 6)); if (drag === "a"){ var n = D.clamp(Math.round((y - (v.a * s * s + v.b * s + v.c)) * 4) / 4, -3, 3); if (n === 0) n = v.a > 0 ? 0.25 : -0.25; var c2 = v.c; a.set(n); b.set(D.clamp(Math.round(-4 * n * s) / 2, -6, 6)); cc.set(c2); } lire(); }
      if (type === "up") drag = null; render(); });
    function eq(){ var z = function(q, l, n){ if (Math.abs(q) < 1e-9) return null; var m = Math.abs(q); return [(n ? (q < 0 ? "−" : "") : (q < 0 ? " − " : " + ")) + (l && Math.abs(m - 1) < 1e-9 ? "" : f2(m)) + l]; }, r = function(q, n){ return Math.round(q * n) / n; }, A = r(v.a, 4), B = r(v.b, 2), C = r(v.c, 2), L = [["*y* = ", "EN"]], n = 1; [[A, "*x*^{2}", "BL"], [B, "*x*", "VE"], [C, "", "OR"]].forEach(function(t){ var s = z(t[0], t[1], n); if (s){ L.push([s[0], t[2]]); n = 0; } }); if (n) L.push(["0", "EN"]); return L; }
    function plat(L){ return L.map(function(q){ return q[0]; }).join("").replace(/\*/g, "").replace("^{2}", "²"); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, nul = Math.abs(v.a) < 0.02, s = nul ? 0 : -v.b / (2 * v.a), ys = v.a * s * s + v.b * s + v.c, fn = function(x){ return v.a * x * x + v.b * x + v.c; };
      M.page(ctx, W, H); var e = eq(), dl = v.b * v.b - 4 * v.a * v.c;
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, nul ? "*a* = 0 : une droite" : [["Sommet "], ["(" + f2(s) + " ; " + f2(ys) + ")", "RO"]], nul ? "sans le terme en *x*^{2}, plus de parabole" : v.a > 0 ? ["*a* > 0 : ouverte vers le haut, le sommet est un minimum", "ouverte vers le haut"] : ["*a* < 0 : ouverte vers le bas, le sommet est un maximum", "ouverte vers le bas"]);
      /* l'équation, avec ses trois couleurs */
      M.eq(ctx, e, W / 2, 116, {s:mob ? 35 : 41, mx:W - 36});
      var U = Math.min((W - 48) / 12, 31), A = G.A = M.axes(ctx, {L:W / 2 - 6 * U, R:W / 2 + 6 * U, T:172, B:mob ? H - 72 : H - 58, x0:-6, x1:6, y0:-6.2, y1:6.2, quad:true, xt:[-4, -2, 2, 4].map(function(z){ return [z, D.fx(z, 0)]; }), yt:[-4, -2, 2, 4].map(function(z){ return [z, Math.abs(z - v.c) < 0.8 || Math.abs(z - ys) < 0.8 ? null : D.fx(z, 0)]; }), nx:"*x*", ny:"*y*"});
      G.h = []; var q = on ? D.ease(D.u(t, 0.1, 2.2)) : 1, x0 = -6, x1 = x0 + 12 * q, vis = function(y){ return y > -6.3 && y < 6.3; }, bt = t >= 18 && t < 23.2, al = function(a0, a1, z0, z1){ return on ? Math.min(D.u(t, a0, a1), 1 - D.u(t, z0, z1)) : 1; }, part = function(o, fx){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= o; fx(); ctx.restore(); } };
      /* axe de symétrie */
      if (!nul && Math.abs(s) < 6) part(on ? Math.max(al(18, 18.4, 26.6, 27), 0) : 1, function(){ M.line(ctx, [[A.X(s), A.T], [A.X(s), A.B]], "RO", 1.4, [6, 5]); });
      /* mémoire de la courbe de départ */
      if (on && t > 3 && t < 23) M.courbe(ctx, function(x){ return x * x - 2 * x - 3; }, A, -6, 6, M.pale(ctx, "EN", 0.72), 1.5, [3, 4]);
      M.courbe(ctx, fn, A, x0, x1, "EN", 3);
      if (on && q < 1 && vis(fn(x1))) M.pt(ctx, A.X(x1), A.Y(fn(x1)), "EN", 5);
      /* a : un pas à droite du sommet, a vers le haut */
      if (!nul && vis(ys) && Math.abs(s + 1) < 6) part(on ? al(9.2, 9.6, 17.6, 18) : 1, function(){ var X0 = A.X(s), X1 = A.X(s + 1), Y0 = A.Y(ys), Y1 = A.Y(ys + v.a), yv = D.clamp(Y1, A.T, A.B); M.fl(ctx, X0, Y0, X1, Y0, "GR", 1.8, 8); M.T(ctx, "1", (X0 + X1) / 2, Y0 + (v.a > 0 ? 13 : -13), {s:16, c:"GR", a:"center"}); M.fl(ctx, X1, Y0, X1, yv, "BL", 3, 11); M.T(ctx, "*a* = " + f2(Math.round(v.a * 4) / 4), X1 + 9, (Y0 + yv) / 2, {s:18, c:"BL", fond:1}); if (!on){ M.poi(ctx, X1, yv, "BL", 7); G.h.push(["a", X1, yv]); } });
      /* c : hauteur au passage de l'axe vertical */
      if (vis(v.c)) part(on ? Math.max(al(3, 3.3, 9, 9.3), al(18, 18.3, 23, 23.3)) : 1, function(){ var X = A.X(0), Y = A.Y(v.c); M.line(ctx, [[X, A.Y(0)], [X, Y]], "OR", 4); if (on) M.pt(ctx, X, Y, "OR", 7); else { M.poi(ctx, X, Y, "OR", 8); G.h.push(["c", X, Y]); } M.T(ctx, "*c* = " + f2(Math.round(v.c * 2) / 2), X + (s > 0 ? -16 : 16), Y, {s:18, c:"OR", a:s > 0 ? "right" : "left", fond:1}); });
      /* sommet */
      if (!nul && vis(ys) && Math.abs(s) < 6) part(on ? al(15.8, 16.2, 26.6, 27) : 1, function(){ var X = A.X(s), Y = A.Y(ys); if (on) M.pt(ctx, X, Y, "RO", 7); else { M.poi(ctx, X, Y, "RO", 8, demo.on ? null : T0); G.h.push(["b", X, Y]); } if (!on || t > 18) M.T(ctx, "*S*", X - 17, Y + (v.a > 0 ? 15 : -15), {s:19, c:"RO", a:"center", fond:1}); });
      /* zéros : croix sur l'axe */
      if (!on && dl >= 0 && !nul) [-1, 1].forEach(function(g){ var z = (-v.b + g * Math.sqrt(dl)) / (2 * v.a); if (Math.abs(z) < 6) M.pt(ctx, A.X(z), A.Y(0), "EN", 4.5); });
      M.leg(ctx, W, H - 24, [["*a* : ouverture", "BL"], ["*b* : côté du sommet", "VE"], ["*c* : départ sur l'axe *y*", "OR"]], mob ? 14.5 : 16); V.end();
      /* cases */
      var R = function(z){ return D.nz(z, 2); }; ro.set(0, plat(e)); ro.set(1, nul ? "pas de sommet" : "(" + R(s) + " ; " + R(ys) + ")"); ro.set(2, nul ? "aucun" : "x = " + R(s)); var dd = Math.round(dl * 100) / 100;
      ro.set(3, nul ? (v.b ? "x = " + R(-v.c / v.b) : v.c ? "aucun" : "tout ℝ") : dd < 0 ? "aucun (Δ = " + R(dd) + ")" : dd === 0 ? "x = " + R(s) + " (Δ = 0)" : R((-v.b - Math.sqrt(dl)) / (2 * v.a) * 1) + " et " + R((-v.b + Math.sqrt(dl)) / (2 * v.a)) + " (Δ = " + R(dd) + ")");
      nt(nul ? "a = 0 : l'équation est celle d'une droite, plus d'une parabole." : on ? "Une lettre change à la fois ; la courbe de départ reste en pointillés." : (v.a > 0 ? "a > 0 : ouverte vers le haut, le sommet est un minimum (" : "a < 0 : ouverte vers le bas, le sommet est un maximum (") + R(ys) + "). Zéros : points noirs sur l'axe des x.", nul ? "warn" : ""); }
    k.draw(function(){ if (!demo.on) lire(); wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c03-abc> */

/* ---------- forme canonique ---------- */
/* <v8 m4-c03-canonique> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : h en orange sur l'axe des x, k en vert sur l'axe des y, a en bleu ; le sommet se lit dans l'équation */
var M = D.M, H = 620, nz = function(v){ return D.nz(v, 2); };
SFA.sim({
  id:"m4-c03-canonique", ch:"c03", tag:"Classique",
  titre:"Forme canonique : place le sommet, lis les coefficients",
  resume:"Place le sommet (h ; k) et l'ouverture a : l'équation s'écrit toute seule, sous sa forme canonique et sous sa forme développée.",
  but:"Attrape le sommet rouge pour changer h et k, la poignée bleue pour changer a. Regarde l'équation y = a(x − h)² + k, puis b = −2ah et c = ah² + k de la forme développée y = ax² + bx + c.",
  aRetenir:"a(x − h)² + k = ax² − 2ah·x + (ah² + k). Le sommet est (h ; k). Inversement, h = −b/(2a) et k = f(h). Beaucoup de livres notent α et β au lieu de h et k : a(x − α)² + β.",
  piege:"Dans a(x − h)², l'abscisse du sommet est h : on change le signe du nombre écrit dans la parenthèse. (x + 3)² a son sommet en x = −3. Et (x − h)² = x² − 2hx + h², pas x² + h².",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {dt:0.05}, drag = null, vu = false, wake = 5, win = null, v = {};
    var a = k.slider("a", -3, 3, 0.5, 1, "", stop), h = k.slider("h (abscisse du sommet)", -5, 5, 0.5, 2, "", stop), kk = k.slider("k (ordonnée du sommet)", -6, 6, 0.5, -1, "", stop);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Forme canonique", "Forme développée", "b = −2ah", "c = ah² + k"]), nt = D.note(k);
    function lire(){ v = {a:+a.value, h:+h.value, k:+kk.value}; }
    function stop(){ demo.stop(); lire(); wake = 2; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ; une seule lettre bouge à la fois ---- */
    function drive(t){ v = {a:va(t, [[18.2, 1], [19.5, 3], [20.9, 3], [22.5, 0.5]]), h:va(t, [[0.7, 0], [2.8, 2], [13, 2], [15.2, -3]]), k:va(t, [[4.9, 0], [6.2, -1]])}; a.set(Math.round(v.a * 2) / 2); h.set(Math.round(v.h * 2) / 2); kk.set(Math.round(v.k * 2) / 2); }
    var TI = [[0, "Lire le sommet sans calcul ?"],
      /* un titre qui donne un résultat n'arrive qu'une fois la courbe arrêtée */
      [3.1, [["(*x* − 2)^{2}", "OR"], [" : 2 à droite"]]],
      [6.3, [["Le sommet est "], ["(2 ; −1)", "RO"]], ["il est écrit dans l'équation"]],
      [9.6, "On développe : même courbe"],
      [12.8, [["Et avec "], ["(*x* + 3)^{2}", "OR"], [" ?"]]],
      [15.4, [["(*x* + 3)^{2}", "OR"], [" : 3 à gauche !"]], ["*x* + 3 = *x* − (−3)"]],
      [19.7, [["*a*", "BL"], [" resserre ou ouvre"]], ["*h* et *k* donnent toujours le sommet"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null, bd = 28; if (!A) return; wake = 4;
      (G.p || []).forEach(function(z){ var d = Math.hypot(p.x - z[1], p.y - z[2]); if (d < bd){ bd = d; best = z[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; vu = true; }
      if (type === "drag" && drag){ if (drag === "s"){ h.set(D.clamp(Math.round(A.ix(p.x) * 2) / 2, -5, 5)); kk.set(D.clamp(Math.round(A.iy(p.y) * 2) / 2, -6, 6)); } else { var n = D.clamp(Math.round((A.iy(p.y) - v.k) * 2) / 2, -3, 3); a.set(n === 0 ? v.a > 0 ? 0.5 : -0.5 : n); } lire(); }
      if (type === "up"){ drag = null; wake = 2; } render(); });
    /* ---- les deux écritures ---- */
    function sgn(z){ return z < 0 ? " − " : " + "; }
    function cano(A, HH, K){ var L = ["*y* = "]; if (!A){ L.push([nz(K), "VE"]); return L; } if (A !== 1) L.push([A === -1 ? "−" : nz(A), "BL"]); if (!HH) L.push("*x*^{2}"); else L.push({p:["*x*", [(HH > 0 ? " − " : " + ") + nz(Math.abs(HH)), "OR"]], e:"2"}); if (K) L.push([sgn(K) + nz(Math.abs(K)), "VE"]); return L; }
    function dev(A, B, C){ var t = A ? (A === 1 ? "" : A === -1 ? "−" : nz(A)) + "*x*^{2}" : ""; if (B) t += (t ? sgn(B) : B < 0 ? "−" : "") + (Math.abs(B) === 1 ? "" : nz(Math.abs(B))) + "*x*"; if (C || !t) t += t ? sgn(C) + nz(Math.abs(C)) : nz(C); return t; }
    function plat(L){ return L.map(function(q){ return typeof q === "string" ? q : q.p ? "(" + plat(q.p) + ")²" : q[0]; }).join("").replace(/\*/g, "").replace("^{2}", "²"); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, ti = D.titre(t, TI), mob = W < 420, r = function(z, n){ return Math.round(z * n) / n; }, al = on ? Math.min(D.u(t, 0, 0.25), 1 - D.u(t, 25.5, 25.9)) : 1;
      var A0 = on ? r(v.a, 10) : v.a, H0 = on ? r(v.h, 10) : v.h, K0 = on ? r(v.k, 10) : v.k, B = r(-2 * A0 * H0, 1000), C = r(A0 * H0 * H0 + K0, 1000), nul = !A0, f = function(x){ return v.a * (x - v.h) * (x - v.h) + v.k; }, bas = v.a > 0;
      M.page(ctx, W, H); if (on) M.head(ctx, W, ti[1], ti[2], D.u(t, ti[0], ti[0] + 0.3)); else M.head(ctx, W, nul ? "*a* = 0 : une droite horizontale" : [["Le sommet est "], ["(" + nz(H0) + " ; " + nz(K0) + ")", "RO"]], nul ? "sans le terme en *x*^{2}, plus de parabole" : bas ? ["*a* > 0 : ouverte vers le haut, *k* est le minimum"] : ["*a* < 0 : ouverte vers le bas, *k* est le maximum"]);
      /* forme canonique en grand ; dessous, la forme générale ou la forme développée */
      var s = mob ? 33 : 40, gen = ["*y* = ", ["*a*", "BL"], {p:["*x* − ", ["*h*", "OR"]], e:"2"}, " + ", ["*k*", "VE"]], L1 = on && t < 3.1 ? gen : cano(A0, H0, K0), ec = !on || t >= 9.6 && t < 12.8; ctx.save(); ctx.globalAlpha *= al;
      if (on) M.eq(ctx, L1, W / 2 - M.eqb(ctx, t < 3.1 ? gen : cano(1, 2, -1), s).w / 2 - s * 0.5 * D.u(t, 18.2, 18.6), 114, {s:s, a:"left"}); else M.eq(ctx, L1, W / 2, 114, {s:s, mx:W - 36});
      ctx.save(); if (on) ctx.globalAlpha *= ec ? D.u(t, 9.7, 10.2) * (1 - D.u(t, 12.4, 12.8)) : D.u(t, 3.2, 3.6); if (ec) M.eq(ctx, nul ? [["la forme canonique n'existe que si *a* ≠ 0", "GR"]] : [["développée : ", "GR"], "*y* = " + dev(A0, B, C)], W / 2, 156, {s:mob ? 20 : 23, mx:W - 36}); else if (t >= 3.1) M.eq(ctx, gen, W / 2, 156, {s:mob ? 20 : 23}); ctx.restore();
      /* repère à la même échelle sur les deux axes ; il suit le sommet s'il s'éloigne, et reste figé pendant qu'on glisse */
      var T = 196, Bt = H - 60, L = 24, R = W - 30, n0 = Math.min(-1.2, bas ? v.k - 1.2 : v.k - 3.4), n1 = Math.max(1.2, bas ? v.k + 3.4 : v.k + 1.2), hi = Math.max(6.4, n1), lo = Math.min(-3, n0); if (hi > 6.4) lo = Math.min(n0, hi - 9.4); else if (lo < -3) hi = Math.max(n1, lo + 9.4);
      var U = Math.min((Bt - T) / (hi - lo), (R - L) / 8.8), hx = (R - L) / U / 2, mg = 1 + (mob ? 92 : 102) / U, xm = on ? -Math.max(0, 3 + mg - hx) * D.ease(D.u(t, 13, 15.2)) : v.h >= 0 ? Math.max(0, v.h + mg - hx) : Math.min(0, v.h - mg + hx), g = [U, (hi + lo) / 2, xm]; if (!win || on) win = g; else if (!drag) win = win.map(function(z, i){ var d = (g[i] - z) * Math.min(1, G.dt * 9); return Math.abs(d) < 0.001 ? g[i] : z + d; });
      U = win[0]; var ym = win[1]; xm = win[2]; hx = (R - L) / U / 2; var hy = (Bt - T) / U / 2, px = function(x){ return (L + R) / 2 + (x - xm) * U; }, py = function(y){ return (T + Bt) / 2 - (y - ym) * U; }, X0 = px(0), Y0 = py(0), sx = px(v.h), sy = py(v.k), cd = v.h < 0 ? -1 : 1;
      /* étiquettes d'abord, pour effacer les graduations qui les toucheraient */
      var ls = mob ? 17.5 : 19, tS = "*S*(" + nz(H0) + " ; " + nz(K0) + ")", tH = "*h* = " + nz(H0), tK = "*k* = " + nz(K0), tA = "*a* = " + nz(A0), wS = M.w(ctx, tS, ls), wH = M.w(ctx, tH, ls), wK = M.w(ctx, tK, ls), wA = M.w(ctx, tA, ls), yS = !on && Math.abs(Y0 - sy) < 45 && (bas ? v.k >= 0 : v.k <= 0) ? Y0 + (bas ? 41 : -41) : sy + (bas ? 21 : -21), yH = Y0 + (on ? t < 5.5 ? 20 : -19 : v.k > 0 || (v.k === 0 && bas) ? 20 : -19), aH = on ? Math.max(1 - D.u(t, 4.8, 5), D.u(t, 6, 6.3)) : 1, xH = (bas ? v.k < 0 : v.k > 0) && Math.abs(sx - X0) > wH + 30 ? D.lerp(sx, (X0 + sx) / 2, D.ease(D.u(Math.abs(v.a), 1.2, 1.9))) : sx, xK = X0 - cd * 14, vh = (on ? Math.abs(v.h) > 0.25 && t > 3.1 : v.h !== 0) && !nul, vk = (on ? Math.abs(v.k) > 0.1 && t > 4.9 : v.k !== 0) && !nul, xA = px(v.h + cd), yA = py(v.k + v.a), vA = !nul && (!on || t >= 18.2);
      /* « h = … » : au-dessus de son segment ou à côté de la courbe, jamais dessus */
      if (vh && (!on || t >= 12.8)){ var gene = function(x, y){ var g = 0, e = wH / 2 + 5, j, p, q = null; if (v.a) for (j = 0; j <= 10; j++){ p = py(f((x - e + 2 * e * j / 10 - X0) / U)) - y; if (Math.abs(p) < 11.5 || q !== null && p * q < 0) g = 6; q = p; } if (Math.abs(x - X0) < e) g += 3; if (Math.abs(x - sx) < (wH + wS) / 2 + 4 && Math.abs(y - yS) < 23) g += 5; if (vk && x + e > (cd > 0 ? xK - wK : xK) && x - e < (cd > 0 ? xK : xK + wK) && Math.abs(y - sy) < 23) g += 5; if (vA && x + e > Math.min(sx, xA) && x - e < Math.max(sx, xA) && cd * (x - sx) > 4 && y > Math.min(sy, yA) - 10 && y < Math.max(sy, yA) + 10) g += 4; if (vA && Math.abs(x - xA - cd * (12 + wA / 2)) < (wA + wH) / 2 + 6 && Math.abs(y - D.lerp(sy, D.clamp(yA, T, Bt), 0.55)) < 23) g += 5; if (x - e < L || x + e > R) g += 5; return g; }, bj = [sx, yH], bg = 1e9, hk = 0;
        [yH, 2 * Y0 - yH + (yH > Y0 ? 1 : -1)].forEach(function(y){ var d = Math.max(0, ((Y0 - y) / U + 13 / U - v.k) / v.a, ((Y0 - y) / U - 13 / U - v.k) / v.a), b = Math.sqrt(d) * U + 4; [sx, D.lerp(sx - cd * b, X0, 0.5), (sx + X0) / 2, X0 - cd * (wH / 2 + 9), sx - cd * (b + wH / 2 + 8), sx + cd * (b + wH / 2 + 8)].forEach(function(x){ var g = gene(x, y) + hk++ * 0.1; if (g < bg){ bg = g; bj = [x, y]; } }); }); xH = bj[0]; yH = bj[1]; }
      var BO = [[sx - wS / 2, yS - 12, sx + wS / 2, yS + 12]]; if (vh) BO.push([xH - wH / 2, yH - 12, xH + wH / 2, yH + 12], [sx - 3, Math.min(Y0, sy), sx + 3, Math.max(Y0, sy)]); if (vk) BO.push(cd > 0 ? [xK - wK, sy - 12, xK, sy + 12] : [xK, sy - 12, xK + wK, sy + 12]); if (vA) BO.push(cd > 0 ? [xA - 4, Math.min(sy, yA) - 14, xA + 12 + wA, Math.max(sy, yA) + 8] : [xA - 12 - wA, Math.min(sy, yA) - 14, xA + 4, Math.max(sy, yA) + 8]);
      var pas = U < 24 ? 2 : 1, lab = function(i, x, y){ if (!i || i % 2) return null; if (x < L + 14) return null; var z = (x - px(0)) / U, d = nul ? 99 : Math.min(Math.abs(f(z) - (py(0) - y) / U) * U / Math.sqrt(1 + Math.pow(2 * v.a * (z - v.h), 2)), 99); if (d < 12) return null; return BO.some(function(q){ return x + 14 > q[0] && x - 14 < q[2] && y + 9 > q[1] && y - 9 < q[3]; }) ? null : D.fx(i, 0); }, gx = [], gy = [], i;
      for (i = Math.ceil((xm - hx) / pas) * pas; i <= xm + hx; i += pas) gx.push([i, lab(i, px(i), Y0 + 15)]); for (i = Math.ceil((ym - hy) / pas) * pas; i <= ym + hy; i += pas) gy.push([i, lab(i, X0 - 17, py(i))]);
      var A = G.A = M.axes(ctx, {L:L, R:R, T:T, B:Bt, x0:xm - hx, x1:xm + hx, y0:ym - hy, y1:ym + hy, quad:true, xt:gx, yt:gy, nx:"*x*", ny:"*y*"});
      /* parabole de départ y = ax², l'axe de symétrie, puis la parabole */
      if (!nul && (v.h || v.k)) M.courbe(ctx, function(x){ return v.a * x * x; }, A, xm - hx, xm + hx, M.pale(ctx, "EN", 0.68), 1.5, [3, 4]);
      if (!nul && (!on || t >= 6.3)) { var tr = vh && aH > 0.02 && Math.abs(xH - sx) < wH / 2 + 3 ? [[T, yH - 12], [yH + 12, Bt]] : [[T, Bt]]; tr.forEach(function(z){ M.line(ctx, [[sx, z[0]], [sx, z[1]]], M.pale(ctx, "RO", 0.35), 1.2, [6, 5]); }); }
      var q = on ? D.ease(D.u(t, 0, 0.7)) : 1; if (q < 1) M.courbe(ctx, f, A, xm - hx, xm + hx, M.pale(ctx, "EN", 0.72), 3); M.courbe(ctx, f, A, xm - hx, xm - hx + 2 * hx * q, "EN", 3);
      /* h sur l'axe des x, k sur l'axe des y, rabattus sur le sommet */
      if (vk && (vh || on)){ M.line(ctx, [[sx, Y0], [sx, sy]], "GR", 1.3, [4, 4]); M.line(ctx, [[X0, sy], [sx, sy]], "GR", 1.3, [4, 4]); }
      if (vh){ M.line(ctx, [[X0, Y0], [sx, Y0]], "OR", 4.5); M.pt(ctx, sx, Y0, "OR", 5.5); ctx.save(); ctx.globalAlpha *= aH; M.T(ctx, tH, xH, yH, {s:ls, c:"OR", a:"center"}); ctx.restore(); }
      if (vk){ M.line(ctx, [[X0, Y0], [X0, sy]], "VE", 4.5); M.pt(ctx, X0, sy, "VE", 5.5); M.T(ctx, tK, xK, sy, {s:ls, c:"VE", a:cd > 0 ? "right" : "left", fond:1}); }
      /* c : là où la courbe coupe l'axe vertical */
      var yc = py(C), vc = !nul && ec && yc > T + 8 && yc < Bt - 8 && Math.abs(yc - sy) > 26 && Math.abs(yc - Y0) > 14; if (vc){ ctx.save(); if (on) ctx.globalAlpha *= D.u(t, 9.9, 10.4); M.pt(ctx, X0, yc, "EN", 5); M.T(ctx, "*c* = " + nz(C), X0 - cd * 14, yc, {s:ls - 1, a:cd > 0 ? "right" : "left", fond:1}); ctx.restore(); }
      /* a : un pas à côté du sommet, la courbe a monté de a */
      G.p = []; if (vA){ var ya = D.clamp(yA, T, Bt); ctx.save(); if (on) ctx.globalAlpha *= D.u(t, 18.2, 18.5); M.fl(ctx, sx, sy, xA, sy, "GR", 1.6, 8); M.fl(ctx, xA, sy, xA, ya, "BL", 3, 11); M.T(ctx, tA, xA + cd * 12, D.lerp(sy, ya, 0.55), {s:ls, c:"BL", a:cd > 0 ? "left" : "right", fond:1}); if (!on){ M.poi(ctx, xA, ya, "BL", 7); G.p.push(["a", xA, ya]); } ctx.restore(); }
      if (!nul){ if (on) M.pt(ctx, sx, sy, "RO", 7); else { M.poi(ctx, sx, sy, "RO", 8.5, vu ? null : T0); } if (!on || t >= 6.3) M.T(ctx, tS, sx, yS, {s:ls, c:"RO", a:"center", fond:1}); } if (!on && !nul) G.p.push(["s", sx, sy]);
      ctx.restore(); M.leg(ctx, W, H - 22, [["*a* : ouverture", "BL"], ["*h* : abscisse", "OR"], ["*k* : ordonnée", "VE"]], mob ? 14 : 16.5); V.end();
      /* cases */
      var P = function(z){ return z < 0 ? "(" + nz(z) + ")" : nz(z); }; ro.set(0, nul ? "y = " + nz(K0) : plat(cano(A0, H0, K0))); ro.set(1, nul ? "droite horizontale" : "y = " + plat([dev(A0, B, C)])); ro.set(2, nul ? "—" : "−2 × " + P(A0) + " × " + P(H0) + " = " + nz(B)); ro.set(3, nul ? "—" : nz(A0) + " × " + P(H0) + "²" + sgn(K0) + nz(Math.abs(K0)) + " = " + nz(C));
      nt(nul ? "a = 0 : plus de parabole, la courbe est la droite y = " + nz(K0) + "." : on ? "En pointillés, la parabole de départ y = ax², de sommet (0 ; 0)." : "Vérification : en x = 0, y = " + nz(C) + " (c) ; en x = " + nz(H0) + ", y = " + nz(K0) + " (k).", nul ? "warn" : ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); wake = 2; render(); });
    k.loop(function(){ var dt = tick(); G.dt = dt; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || !vu || drag) render(); }).play();
  }
});
})();
/* </v8 m4-c03-canonique> */

/* ---------- parabole par trois points ---------- */
/* <v8 m4-c03-trois-points> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un tir au panier photographié trois fois ; par A, B et C passe une seule parabole, qui dit si le ballon entre. Distances réelles : ligne de lancer franc à 4,60 m du panneau, cercle à 3,05 m de haut. */
var Q = D.Q, H = 620, OR = "#d9650f", VE = "#0f7a5c", BL = "#1a5fa8", RO = "#c8372d", nz = function(v, d){ return D.nz(v, d == null ? 2 : d); };
var XR = 4.2, YR = 3.05, RR = 0.225, XB = 4.6, RB = 0.12;
SFA.sim({
  id:"m4-c03-trois-points", ch:"c03", tag:"Manipuler",
  titre:"Une parabole par trois points",
  resume:"Trois photos d'un ballon de basket, trois points : une seule parabole passe par eux, et elle dit si le tir entre.",
  but:"Fais glisser A, B ou C, dans la maquette ou sur le graphe : la parabole qui passe par les trois points se recalcule, et le ballon la suit. Essaie de marquer, puis aligne les trois points, ou mets-en deux à la même abscisse. Glisse la maquette pour la tourner.",
  aRetenir:"Trois points d'abscisses différentes et non alignés définissent une seule parabole y = ax² + bx + c : on résout un système de trois équations à trois inconnues.",
  piege:"Si les trois points sont alignés, a = 0 : c'est une droite. Si deux points ont la même abscisse, aucune fonction ne passe par eux (une abscisse = une seule image).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, mem = {}, drag = null, vu = false, orb = Q.orbite(c), TV = 0;
    var P1 = [[0, 2], [1, 3], [2, 3.5]], P2 = [[0, 2], [1, 3.05], [2, 3.6]], NM = ["A", "B", "C"], pts = P1.map(function(q){ return q.slice(); });
    function pose(L){ demo.stop(); pts = L.map(function(q){ return q.slice(); }); TV = 0; }
    k.button("Aligner A, B, C", function(){ pose([[0, 2], [1, 2.5], [2, 3]]); }); k.button("Panier réussi", function(){ pose(P2); }, true); k.button("Remettre", function(){ pose(P1); });
    var demo = D.demo(k, function(){ orb.remet(); drive(0); }), ro = k.readouts(["Points", "a ; b ; c", "Équation", "Sommet"]), nt = D.note(k);
    /* ---- parabole par trois points, puis vol du ballon (temps réel, chocs sur le cercle et le panneau) ---- */
    function coef(p){ var x1 = p[0][0], y1 = p[0][1], x2 = p[1][0], y2 = p[1][1], x3 = p[2][0], y3 = p[2][1]; if (x1 === x2 || x1 === x3 || x2 === x3) return null; var d = (y2 - y1) / (x2 - x1), e = (y3 - y1) / (x3 - x1), a = (e - d) / (x3 - x2); if (Math.abs(a) < 1e-9) a = 0; var b = d - a * (x1 + x2); return {a:a, b:b, c:y1 - b * x1 - a * x1 * x1, f:function(x){ return (a * x + b) * x + this.c; }}; }
    function issue(K){ if (!K || K.a >= 0) return ""; var d = K.b * K.b - 4 * K.a * (K.c - YR); if (d < 0) return "court"; var xd = (-K.b - Math.sqrt(d)) / (2 * K.a); return xd < XR - 0.12 ? "court" : xd > XR + 0.12 ? "long" : "entre"; }
    var VC = {k:""}; function vol(K, x0){ var cle = K ? [K.a, K.b, K.c, x0].join() : ""; if (VC.k === cle) return VC; VC = {k:cle, L:[], tc:0}; if (!K) return VC; var L = VC.L, h = 0.004, t = 0, x = x0, y = K.f(x0), vx, vy, g = 9.81, ent = issue(K) === "entre", etat = 0, hit = 0, nb = 0;
      if (K.a >= -0.012){ for (; x <= 5.4 && y > 0.1 && y < 6 && t < 4; t += 0.01){ L.push([t, x, y]); x = x0 + 3.5 * t; y = K.f(x); } VC.fin = t; return VC; }
      vx = Math.sqrt(-g / (2 * K.a)); vy = (2 * K.a * x0 + K.b) * vx; for (; t < 3.2; t += h){ L.push([t, x, y]); if (etat === 0 && ent && vy < 0 && y <= YR){ etat = 1; vx = (XR - x) * 3; vy = Math.max(vy, -2.6); } if (etat === 1 && y < 2.55) vx *= 0.96; vy -= g * h; x += vx * h; y += vy * h;
        if (etat === 0 && !ent){ [[XR - RR, YR], [XR + RR, YR]].forEach(function(r){ var dx = x - r[0], dy = y - r[1], q = Math.hypot(dx, dy); if (q < RB && hit < 4){ var n = [dx / q, dy / q], s = vx * n[0] + vy * n[1]; if (s < 0){ vx -= 1.55 * s * n[0]; vy -= 1.55 * s * n[1]; hit++; } } }); if (x > XB - RB && x < XB + 0.1 && y > 2.85 && y < 4 && vx > 0){ vx *= -0.55; hit++; } }
        if (y < RB && vy < 0){ vy *= -0.55; vx *= 0.7; y = RB; if (++nb > 2) break; } if (x > 5.3 || x < -1) { x = D.clamp(x, -1, 5.3); vx *= -0.3; } } VC.fin = t; return VC; }
    function lieu(v, t){ var L = v.L; if (!L.length) return null; var i = D.clamp(Math.round(t / (L[1] ? L[1][0] - L[0][0] : 1)), 0, L.length - 1); return L[i]; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    var tC = 2 / Math.sqrt(9.81 / 0.5);
    function drive(t){ var u = D.ease(D.u(t, 14.6, 16)); pts = P1.map(function(q, i){ return [q[0], D.lerp(q[1], P2[i][1], u)]; }); TV = t < 10.6 ? tC * D.u(t, 0.2, 2.4) : t < 14.2 ? tC + D.u(t, 10.6, 13.9) * 1.25 : t < 16.4 ? 0 : D.u(t, 16.4, 18.5) * 0.95 + D.u(t, 18.5, 22) * 1.3; }
    var TI = [[0, "Ce ballon va-t-il entrer ?", null],
      [3.2, [["Trois photos : "], ["A, B, C", OR]], ["le ballon tous les mètres, à partir du tireur", "le ballon tous les mètres"]],
      [6.3, [["Une seule "], ["parabole", BL], [" y passe"]], ["on la prolonge jusqu'au panier"]],
      [10.4, [["Trop court : "], ["2,84 m", RO]], ["le cercle est à 3,05 m de haut"]],
      [14.2, "On lève B et C", ["5 cm pour B, 10 cm pour C"]],
      [18.5, [["Il entre : "], ["3,05 m", VE]], ["juste la hauteur du cercle"]],
      [22.4, "Trois points donnent tout le tir", ["une seule parabole passe par A, B et C"]]];
    /* ---- gestes : A, B, C dans la maquette (plan vertical du tir) ou sur le graphe ---- */
    function pres(p){ var b = null, bd = 26; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; b = h; } }); return b; }
    c.pointer(function(type, q){ var p = V.pt(q), h = G.Y && pres(p), A = G.A; if (!A) return; if (orb.geste(type, p, !!h || p.y > G.yc)) return; if (type === "move"){ c.cv.style.cursor = h ? "grab" : p.y > G.yc ? "default" : "grab"; return; }
      if (type === "down" && h){ demo.stop(); pts = pts.map(function(z){ return [z[0], Math.round(z[1] * 20) / 20]; }); drag = h; vu = true; }
      if (type === "drag" && drag){ var i = drag[0], x, y; if (drag[3]){ x = A.ix(p.x); y = A.iy(p.y); } else { var O = G.P(0, 0, 0), X = G.P(1, 0, 0), Z = G.P(0, 0, 1); x = Math.abs(X[0] - O[0]) < 14 ? pts[i][0] : (p.x - O[0]) / (X[0] - O[0]); y = (p.y - O[1] - x * (X[1] - O[1])) / (Z[1] - O[1]); } pts[i] = [D.clamp(Math.round(x * 10) / 10, 0, 3.6), D.clamp(Math.round(y * 20) / 20, 0.5, 3.75)]; TV = 0; } if (type === "up") drag = null; });
    /* ---- maquette : 1 m = q unités, x le long de a, le tir dans le plan b = 0 ---- */
    var q = 0.5, X0 = -1.05, X1 = 6.0, B0 = -1.35, B1 = 1.55, VU = {a:0, e:0};
    function cadre(W, nuit, y0, y1){ var mob0 = W < 420; VU.a = D.clamp(orb.a - 0.34, -0.7, 0.7); VU.e = D.clamp(orb.e - 0.10, -0.35, 0.38); var U = Q.vue(1, 0, 0, nuit, VU), B = [1e9, 1e9, -1e9, -1e9]; [[X0, B0, -0.4], [X0, B1, -0.4], [X1, B0, -0.4], [X1, B1, -0.4], [X0, B0, 0], [X0, B1, 0], [X1, B0, 0], [2.5, 0, mob0 ? 4.5 : 4.42], [XB, -0.9, 4.05], [XB, 0.9, 4.05]].forEach(function(z){ var p = U.I((z[0] - 2.5) * q, z[1] * q, z[2] * q); B = [Math.min(B[0], p[0]), Math.min(B[1], p[1]), Math.max(B[2], p[0]), Math.max(B[3], p[1])]; });
      var s = Math.min((W - 16) / (B[2] - B[0]), (y1 - y0) / (B[3] - B[1]), 140); return Q.vue(s, W / 2 - s * (B[0] + B[2]) / 2, (y0 + y1) / 2 - s * (B[1] + B[3]) / 2, nuit, VU); }
    function tireur(x, Y, n){ var U = function(a, b, h){ return [(a - 2.5) * q, b * q, h * q]; }, pe = n ? "#a87e62" : "#d9a27c", ma = n ? "#2d558a" : "#2f5d93", sh = n ? "#23324a" : "#22344f", g = function(a, b, w, col){ Y.tige(x, U.apply(null, a), U.apply(null, b), w * q, col); }; Y.ombre(x, (-0.5 - 2.5) * q, 0, 0.3 * q, 0.28);
      [-1, 1].forEach(function(s){ g([-0.5, s * 0.13, 0.08], [-0.47, s * 0.12, 0.5], 0.12, pe); g([-0.47, s * 0.12, 0.5], [-0.5, s * 0.10, 0.92], 0.16, pe); g([-0.53, s * 0.13, 0.05], [-0.36, s * 0.14, 0.05], 0.11, n ? "#c9d4e6" : "#f4f6f9"); }); g([-0.5, -0.09, 0.88], [-0.49, -0.11, 0.62], 0.21, sh); g([-0.5, 0.09, 0.88], [-0.49, 0.11, 0.62], 0.21, sh);
      g([-0.44, -0.19, 1.42], [-0.22, -0.17, 1.56], 0.10, pe); g([-0.22, -0.17, 1.56], [-0.08, -0.08, 1.86], 0.085, pe); g([-0.5, 0, 0.98], [-0.47, 0, 1.36], 0.36, ma); g([-0.47, 0, 1.45], [-0.45, 0, 1.58], 0.11, pe); var t = Y.I.apply(null, U(-0.43, 0, 1.70)), R = 0.125 * q * Y.S * 1.05; D.disc(x, t[0], t[1], R, pe); x.fillStyle = n ? "#1a2334" : "#3a2b22"; x.beginPath(); x.arc(t[0], t[1], R * 1.04, Math.PI * 0.86, Math.PI * 1.92); x.closePath(); x.fill(); g([-0.44, 0.19, 1.42], [-0.20, 0.17, 1.55], 0.10, pe); g([-0.20, 0.17, 1.55], [-0.06, 0.09, 1.85], 0.085, pe); }
    function balle(x, p, R, al, rot){ x.save(); x.globalAlpha *= al; x.beginPath(); x.arc(p[0], p[1], R, 0, 6.2832); x.fillStyle = D.rad(x, p[0] - R * 0.35, p[1] - R * 0.4, R * 0.1, R * 1.25, [[0, "#ffb36b"], [0.55, "#e07b2a"], [1, "#a94f12"]]); x.fill(); x.clip(); x.translate(p[0], p[1]); x.rotate(rot); x.strokeStyle = "rgba(70,30,8,.75)"; x.lineWidth = Math.max(0.9, R * 0.11); x.beginPath(); x.moveTo(-R, 0); x.lineTo(R, 0); x.moveTo(0, -R); x.lineTo(0, R); x.moveTo(-R * 0.75, -R); x.quadraticCurveTo(-R * 0.15, 0, -R * 0.75, R); x.moveTo(R * 0.75, -R); x.quadraticCurveTo(R * 0.15, 0, R * 0.75, R); x.stroke(); x.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, ti = D.titre(t, TI), dk = D.dk(ctx), K = coef(pts), is = issue(K), yr = K ? K.f(XR) : 0, xm = Math.min(pts[0][0], pts[1][0], pts[2][0]), v = vol(K, xm), i;
      var vq = on ? t >= 9.8 && t < 14.2 || t >= 18.4 : !!K, eqv = on ? t >= 8.4 && (t < 14.6 || t >= 16.05) : !!K, fx = is === "long" || K && K.a >= 0 ? XB - 0.05 : XR, cx = on && t < 9.8 ? t < 6.3 ? 0 : D.lerp(0, fx, D.ease(D.u(t, 6.3, 9.5))) : fx;
      Q.fond(ctx, c.W, c.H); var al = pts.map(function(z){ return z[0]; }), bad = !K;
      if (on) Q.head(ctx, W, ti[1], ti[2], D.u(t, ti[0] - 0.05, ti[0] + 0.25));
      else if (bad) Q.head(ctx, W, [["Aucune fonction", RO]], ["deux points ont la même abscisse"]); else if (K.a === 0) Q.head(ctx, W, [["Alignés : "], ["une droite", RO]], ["a = 0 : un vrai ballon ne vole pas comme ça"]); else if (K.a > 0) Q.head(ctx, W, [["a > 0 : "], ["ouverte vers le haut", RO]], ["aucun ballon lancé ne vole comme ça"]); else if (yr <= 0) Q.head(ctx, W, [["Trop court", RO]], ["le ballon touche le sol avant le panier"]); else Q.head(ctx, W, is === "entre" ? [["Il entre : "], [nz(yr) + " m", VE]] : [[is === "court" ? "Trop court : " : "Trop long : "], [nz(yr) + " m", RO]], ["hauteur du ballon en x = 4,2 m ; le cercle est à 3,05 m", "le cercle est à 3,05 m de haut"]);
      var yc = G.yc = mob ? 356 : 402, Y = G.Y = cadre(W, dk, 84, yc - 8), P = G.P = function(a, b, h){ return Y.I((a - 2.5) * q, b * q, h * q); }, RBq = 0.165 * q * Y.S * 1.15; G.h = [];
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "b" + Math.round(Y.S * 10) + yc, function(x){ Y.socle(x, (X0 - 2.5) * q, (X1 - 2.5) * q, B0 * q, B1 * q, {sol:"parquet", ep:0.13});
          var po = function(L, col, a){ Y.poly(x, L.map(function(z){ return [(z[0] - 2.5) * q, z[1] * q, 0.001]; }), col, a); }; po([[0, B0], [5.8, B0], [5.8, B1], [0, B1]], dk ? "#27507c" : "#93c1e6", 0.95);
          var li = function(a, b, a2, b2, w){ D.line(x, [P(a, b, 0), P(a2, b2, 0)], dk ? "#dfe9f6" : "#ffffff", w || 2.4); }; li(0, B0, 0, B1, 3.2); li(5.8, B0, 5.8, B1, 3.2); li(0, 1.1, 5, 1.1, 1.6); for (var j = 0; j <= 5; j++){ li(j, 1.1, j, 1.22, 2); var z = P(j, 1.38, 0); D.T(x, String(j), z[0], z[1], {s:mob ? 12.5 : 13.5, w:800, c:dk ? "#eaf2fc" : "#16345a"}); } });
        tireur(ctx, Y, dk);
        /* hauteurs de A, B, C : fils jusqu'au sol */
        var np = on ? [0.2, 1.3, 2.4].map(function(z){ return D.u(t, z - 0.05, z + 0.2); }) : [1, 1, 1];
        pts.forEach(function(z, i){ if (np[i] <= 0) return; ctx.save(); ctx.globalAlpha *= np[i] * 0.8; D.line(ctx, [P(z[0], 0, 0), P(z[0], 0, z[1])], dk ? "#ffb27a" : OR, 1.4, [4, 4]); ctx.restore(); });
        D.line(ctx, [P(XR, 0, 0), P(XR, 0, 2.6)], dk ? "#62d3ab" : VE, 1.4, [4, 4]);
        /* panier : cercle arrière, puis ballon, cercle avant, filet, panneau de verre, mât */
        var an = function(a0, a1, r, h, col, w, dx){ var L = [], j; for (j = 0; j <= 20; j++){ var a = a0 + (a1 - a0) * j / 20; L.push(P(XR + r * Math.cos(a) + (dx || 0), r * Math.sin(a), h)); } D.line(ctx, L, col, w); }, cc = dk ? "#ff8a5c" : "#d8502f", wr = Math.max(2.6, Y.S * 0.030);
        var bo = null, tv = TV; if (K) bo = lieu(v, tv); var swi = bo && is === "entre" && bo[1] > 4 && bo[2] < 3.05 && bo[2] > 2.3 ? 0.05 : 0;
        an(Math.PI, 2 * Math.PI, RR, YR, D.shade(cc, -0.22), wr);
        /* la parabole, tracée jusqu'au panneau */
        if (K && (!on || cx > 0)){ var C = [], j, x0 = Math.min(0, xm); for (j = 0; j <= 90; j++){ var x = D.lerp(0, cx, j / 90), y = K.f(x); if (y < 0 || y > 4.15){ if (C.length > 1) break; C = []; continue; } C.push(P(x, 0, y)); } if (C.length > 1){ D.line(ctx, C, dk ? "#0f1c30" : "#ffffff", 5.5); D.line(ctx, C, dk ? "#8cc4ff" : BL, 3); } }
        if (vq && K && yr > 0 && yr < 4.15){ var pv = P(XR, 0, yr); D.disc(ctx, pv[0], pv[1], 6, "#ffffff"); D.disc(ctx, pv[0], pv[1], 4.5, is === "entre" ? VE : RO); }
        pts.forEach(function(z, i){ if (np[i] <= 0) return; var p = P(z[0], 0, z[1]); balle(ctx, p, RBq, np[i] * 0.55, i); });
        if (bo && bo[2] > 4.15) bo = null; if (bo){ var sb = P(bo[1], 0, 0), s0 = Y.S * 0.07; ctx.save(); ctx.globalAlpha *= 0.25; ctx.fillStyle = "#1a1206"; ctx.beginPath(); ctx.ellipse(sb[0], sb[1], s0, s0 * 0.5, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
        var avant = bo && bo[1] < XB && !(is === "entre" && bo[2] < YR && bo[1] > 4); if (bo && !(is === "entre" && bo[2] < YR && bo[1] > 4)) balle(ctx, P(bo[1], 0, bo[2]), RBq, 1, tv * 7); else if (bo) balle(ctx, P(bo[1], 0, bo[2]), RBq * 0.94, 1, tv * 7);
        for (j = 0; j < 9; j++){ var a = j / 9 * 6.2832; D.line(ctx, [P(XR + RR * Math.cos(a), RR * Math.sin(a), YR), P(XR + 0.15 * Math.cos(a + 0.35), 0.15 * Math.sin(a + 0.35), 2.82 - swi), P(XR + 0.125 * Math.cos(a), 0.125 * Math.sin(a), 2.62 - swi * 2)], dk ? "rgba(225,235,250,.75)" : "rgba(255,255,255,.95)", 1.3); D.line(ctx, [P(XR + RR * Math.cos(a + 0.7), RR * Math.sin(a + 0.7), YR), P(XR + 0.15 * Math.cos(a + 0.35), 0.15 * Math.sin(a + 0.35), 2.82 - swi)], dk ? "rgba(225,235,250,.75)" : "rgba(255,255,255,.95)", 1.3); } an(0, 6.2832, 0.15, 2.82 - swi, dk ? "rgba(225,235,250,.6)" : "rgba(120,140,165,.55)", 1);
        an(0, Math.PI, RR, YR, cc, wr);
        var pa = function(b0, b1, h0, h1, f, s, w){ var L = [P(XB, b0, h0), P(XB, b1, h0), P(XB, b1, h1), P(XB, b0, h1)]; if (f){ ctx.fillStyle = f; ctx.beginPath(); L.forEach(function(z, j){ ctx[j ? "lineTo" : "moveTo"](z[0], z[1]); }); ctx.closePath(); ctx.fill(); } D.line(ctx, L.concat([L[0]]), s, w); }; pa(-0.9, 0.9, 2.9, 3.95, dk ? "rgba(150,190,235,.22)" : "rgba(235,246,255,.58)", dk ? "#c9d9ee" : "#ffffff", 3.4); pa(-0.9, 0.9, 2.9, 3.95, null, dk ? "#5d7aa3" : "#3f6d9c", 1.2); pa(-0.3, 0.3, 3.05, 3.5, null, cc, 2);
        var mt = dk ? "#3b5578" : "#4a6c94", Uq = function(a, b, h){ return [(a - 2.5) * q, b * q, h * q]; }; Y.tige(ctx, Uq(XB + 0.03, 0, 3.05), Uq(5.5, 0, 2.55), 0.055, mt); Y.tige(ctx, Uq(XB + 0.03, 0, 3.6), Uq(5.5, 0, 2.95), 0.04, mt); Y.boite(ctx, (5.42 - 2.5) * q, -0.09 * q, 0, 0.18 * q, 0.18 * q, 3.0 * q, mt); Y.boite(ctx, (5.3 - 2.5) * q, -0.24 * q, 0, 0.42 * q, 0.48 * q, 0.9 * q, dk ? "#8a3b26" : "#d8603c");
        pts.forEach(function(z, i){ if (np[i] <= 0) return; var p = P(z[0], 0, z[1]); G.h.push([i, p[0], p[1], 0]); ctx.save(); ctx.globalAlpha *= np[i]; if (!on){ ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(p[0], p[1], RBq + 3, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = OR; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(p[0], p[1], RBq + 3, 0, 6.2832); ctx.stroke(); if (!vu) D.appel(ctx, p[0], p[1], RBq + 4, OR, T0 + i * 0.3); }
          var lx = p[0] - 2, ly = p[1] - RBq - 16; if (ly < 80){ lx = p[0] - RBq - 16; ly = Math.max(88, p[1] - 2); } D.disc(ctx, lx, ly, 11, OR); D.T(ctx, NM[i], lx, ly + 0.5, {s:14, w:900, c:"#ffffff"}); ctx.restore(); }); });
      /* étiquette au cercle */
      var pc = P(XR, 0, YR), L = [["cercle : 3,05 m", VE, mob ? 13.5 : 14.5]]; if (vq && K && yr > 0 && K.a <= 0) L.push(["ballon : " + nz(yr) + " m", is === "entre" ? VE : RO, mob ? 13.5 : 14.5]); Q.tag(ctx, pc[0] - (mob ? 62 : 96), pc[1] + (mob ? 48 : 62), L, pc[0] - 4, pc[1] + 2, W);
      /* carte : les trois points, l'équation, puis le graphe à l'échelle */
      var x0 = 14, w0 = W - 28, es = eqv && K ? eq(K) : "y = ?"; Q.carte(ctx, x0, yc, w0, H - yc - 14); var ex = eqv && K && [K.a, K.b, K.c].some(function(z){ return Math.abs(z * 1000 - Math.round(z * 1000)) > 1e-5; });
      var ps = pts.map(function(z, i){ return NM[i] + "(" + nz(z[0], 1) + " ; " + nz(z[1]) + ")"; }), vp = on ? [0.2, 1.3, 2.4].filter(function(z){ return t >= z; }).length : 3; D.fit(ctx, ps.slice(0, vp).join("   "), x0 + 16, yc + 19, w0 - 32, {s:mob ? 14.5 : 16, w:800, c:OR, a:"left"}); D.fit(ctx, bad ? "aucune courbe y = f(x)" : ex ? es.replace("y =", "y ≈") : es, x0 + 16, yc + 43, w0 - 32, {s:mob ? 17 : 20, w:900, c:bad ? RO : BL, a:"left"});
      var A = G.A = D.plot(ctx, {L:x0 + 42, R:x0 + w0 - 22, T:yc + 74, B:H - 48, x0:0, x1:5, y0:0, y1:4.5, xt:[0, 1, 2, 3, 4, 5].map(function(z){ return [z, String(z)]; }), yt:(mob ? [0, 1, 2, 3, 4] : [0, 2, 4]).map(function(z){ return [z, String(z)]; })}); D.T(ctx, "hauteur y (m)", x0 + 16, yc + 64, {s:12.5, w:700, c:D.MUT, a:"left"}); D.T(ctx, "distance x (m)", A.R, A.B + 25, {s:12.5, w:700, c:D.MUT, a:"right"});
      D.line(ctx, [[A.X(XB), A.Y(2.9)], [A.X(XB), A.Y(3.95)]], D.MUT, 3.5); D.line(ctx, [[A.X(XR - RR), A.Y(YR)], [A.X(XR + RR), A.Y(YR)]], VE, 5);
      if (K && cx > 0){ var C2 = []; for (i = 0; i <= 120; i++){ var xx = D.lerp(0, cx, i / 120), yy = K.f(xx); if (yy < 0 || yy > 4.5){ if (C2.length > 1) break; C2 = []; continue; } C2.push([A.X(xx), A.Y(yy)]); } if (C2.length > 1) D.line(ctx, C2, BL, 3); }
      if (vq && K && yr > 0 && yr < 4.5) D.disc(ctx, A.X(XR), A.Y(yr), 5, is === "entre" ? VE : RO);
      pts.slice(0, vp).forEach(function(z, i){ var gx = A.X(z[0]), gy = A.Y(z[1]); if (on) D.disc(ctx, gx, gy, 6, OR); else D.dot(ctx, gx, gy, OR, 7); G.h.push([i, gx, gy, 1]); D.T(ctx, NM[i], gx + (z[0] < 0.15 ? 13 : 0), gy + (z[0] < 0.15 ? 9 : gy > A.B - 26 ? -17 : 17), {s:14, w:900, c:OR}); });
      if (!SFA.studio) orb.conseil(ctx, 94, yc - 16, T0); V.end();
      /* cases et note */
      var n3 = function(z){ return nz(z, 3); }, vis = on ? eqv : true; ro.set(0, ps.slice(0, vp).join(" ")); ro.set(1, !vis ? "?" : bad ? "—" : n3(K.a) + " ; " + n3(K.b) + " ; " + n3(K.c)); ro.set(2, !vis ? "?" : bad ? "impossible" : ex ? es.replace("y =", "y ≈") : es); ro.set(3, !vis ? "?" : bad ? "—" : K.a === 0 ? "aucun (droite)" : "(" + nz(-K.b / (2 * K.a)) + " ; " + nz(K.f(-K.b / (2 * K.a))) + ")");
      nt(bad ? "Deux points ont la même abscisse : une abscisse n'a qu'une image, aucune fonction ne passe par les trois." : on ? "Le ballon est vu au ralenti. Distances en mètres, mesurées depuis la ligne de lancer franc." : K.a === 0 ? "Les trois points sont alignés : a = 0, la « parabole » est une droite." : (yr <= 0 ? "La parabole coupe le sol avant x = 4,2 m" : "En x = 4,2 m, y = " + nz(yr) + " m") + (is === "entre" ? " : le ballon tombe dans le cercle." : " ; il faut passer à 3,05 m en descendant. Quelques centimètres sur B ou C changent tout à l'arrivée."), bad || !on && K.a === 0 ? "warn" : !on && is === "entre" ? "ok" : ""); }
    function eq(K){ var n = function(z){ return nz(Math.abs(z), 3); }, r = function(z){ return Math.abs(z) < 5e-4 ? 0 : z; }, a = r(K.a), b = r(K.b), d = r(K.c), s = ""; if (a) s += (a < 0 ? "−" : "") + (Math.abs(Math.abs(a) - 1) < 1e-9 ? "" : n(a)) + "x²"; if (b) s += (s ? b < 0 ? " − " : " + " : b < 0 ? "−" : "") + (Math.abs(Math.abs(b) - 1) < 1e-9 ? "" : n(b)) + "x"; if (d || !s) s += (s ? d < 0 ? " − " : " + " : d < 0 ? "−" : "") + n(d); return "y = " + s; }
    drive(0); k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag){ TV += dt * 0.55; if (TV > (VC.fin || 1) + 0.5) TV = 0; } render(); }).play();
  }
});
})();
/* </v8 m4-c03-trois-points> */

/* ---------- optimisation de clôture ---------- */
/* <v8 m4-c03-cloture> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un pré contre un mur, 80 m de grillage ; on recule la clôture, la longueur fond deux fois plus vite, et l'aire se lit sur la parabole */
var Q = D.Q, H = 620, OR = "#d9650f", VE = "#0f7a5c", BL = "#1a5fa8", RO = "#c8372d", nz = function(v, d){ return D.nz(v, d == null ? 1 : d); };
SFA.sim({
  id:"m4-c03-cloture", ch:"c03", tag:"Optimisation",
  titre:"Enclos d'aire maximale",
  resume:"Une longueur de grillage fixée, un mur : quel rectangle a la plus grande aire ?",
  but:"Un enclos rectangulaire s'appuie sur un mur (3 côtés à clôturer). Glisse la clôture de devant, ou le point de la courbe, pour choisir la largeur x : la longueur est F − 2x. Trouve la largeur qui donne l'aire maximale. Glisse la maquette pour la tourner.",
  aRetenir:"L'aire A(x) = x(F − 2x) = −2x² + Fx est une fonction du second degré avec a = −2 < 0 : elle a un maximum au sommet, en x = F/4, qui vaut F²/8.",
  piege:"Le rectangle d'aire maximale n'est pas un carré : contre un mur, la longueur vaut le double de la largeur. Et le maximum est un sommet de parabole, pas un zéro de la fonction.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 21.6, T0 = 0, G = {}, mem = {}, drag = null, vu = false, orb = Q.orbite(c), X = 10;
    var Fs = k.slider("Grillage disponible F", 40, 120, 10, 80, "m", stop), xs = k.slider("Largeur x", 0, 60, 0.5, 10, "m", stop);
    var demo = D.demo(k, function(){ Fs.set(80); orb.remet(); drive(0); }), ro = k.readouts(["Longueur F − 2x", "Aire A(x)", "Aire maximale", "Largeur optimale"]), nt = D.note(k);
    function lire(){ X = Math.min(+xs.value, +Fs.value / 2); }
    function stop(){ demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ X = va(t, [[0.3, 10], [1.5, 12], [2.7, 10], [5.9, 10], [10.5, 30], [13.7, 30], [15.2, 20]]); xs.set(Math.round(X * 2) / 2); }
    /* TM : le maximum est trouvé */
    var TM = 15.4, TI = [[0, "Le plus grand enclos ?"],
      [3, [["10 m de large : "], ["600 m²", VE]]],
      [5.8, "On élargit : l'aire grandit"],
      [8.2, "Trop large : l'aire diminue"],
      [10.5, [["30 m de large : "], ["600 m²", VE]], ["autant qu'avec 10 m"]],
      [13.6, "Et entre les deux ?"],
      [TM, [["Maximum : "], ["800 m²", VE]], ["40 m de long, le double de la largeur"]]];
    /* ---- monde : mur le long de a, face avant en b = BW ; 1 m = u ; un carreau d'herbe = 5 m quand F = 80 m. La pelouse contient les enclos de 10 à 30 m de large ; au-delà, l'échelle se resserre (ech) ---- */
    var t5 = 0.19, A1 = 6.5 * t5, B0 = -0.68, BW = B0 + t5, B1 = BW + 6 * t5 + 0.09, HM = 0.27, AR = [[-0.98, B0 + 0.07, 0.42], [0.08, B0 + 0.06, 0.36], [0.36, B0 + 0.07, 0.44], [1.02, B0 + 0.06, 0.38]];
    function ech0(F){ return t5 / 5 * 80 / Math.max(F, 80); } function ech(F, x){ return Math.min(ech0(F), 12 * t5 / Math.max(1, F - 2 * x), 6 * t5 / Math.max(1, x)); }
    function cadre(W, nuit, y0, y1){ var U = Q.vue(1, 0, 0, nuit, orb), B = [1e9, 1e9, -1e9, -1e9]; [[-A1, B0, 0], [A1, B0, 0], [A1, B1, -0.17], [-A1, B1, -0.17], [-A1, B1, 0], [A1, B0, -0.17], [A1, B0, HM]].concat(AR.map(function(a){ return [a[0], a[1], a[2] * 1.02]; })).forEach(function(q){ var p = U.I(q[0] + D.clamp(q[0], -0.05, 0.05), q[1] + D.clamp(q[1], -0.05, 0.05), q[2]); B = [Math.min(B[0], p[0]), Math.min(B[1], p[1]), Math.max(B[2], p[0]), Math.max(B[3], p[1])]; });
      var s = Math.min((W - 14) / (B[2] - B[0]), (y1 - y0) / (B[3] - B[1]), 150); return Q.vue(s, W / 2 - s * (B[0] + B[2]) / 2, (y0 + y1) / 2 - s * (B[1] + B[3]) / 2, nuit, orb); }
    c.pointer(function(type, q){ var p = V.pt(q), Y = G.Y, A = G.A; if (!Y || !A) return; var hc = G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 30, hg = p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 20 && p.y < A.B + 24; if (orb.geste(type, p, hc || p.y > G.yc)) return;
      if (type === "move"){ c.cv.style.cursor = hg ? "ew-resize" : p.y < G.yc ? "grab" : "default"; return; } if (type === "down") drag = hc ? "c" : hg ? "g" : null;
      if (drag && (type === "drag" || type === "down" && drag === "g")){ var F = +Fs.value, x = drag === "g" ? A.ix(p.x) : (Y.inv(p.x, p.y, 0.07)[1] - BW) / ech0(F); demo.stop(); vu = true; xs.set(D.clamp(Math.round(x * 2) / 2, 0, F / 2)); lire(); } if (type === "up") drag = null; });
    /* mur de pierre : face avant appareillée, chaperon */
    function mur(x, Y){ var n = Y.n, a0 = -A1 + 0.05, a1 = A1 - 0.05, i, j, N = 4, hz = HM / N, co = n ? ["#4a566b", "#3c475a", "#313b4c"] : ["#e9dfcf", "#d8c9b2", "#bfae94"], jo = n ? "rgba(10,18,32,.55)" : "rgba(120,98,70,.42)"; Y.poly(x, [[a0, BW, 0.001], [a1, BW, 0.001], [a1, BW + 0.09, 0.001], [a0, BW + 0.09, 0.001]], n ? "#000814" : "#2c4a24", 0.22); Y.boite(x, a0, BW - 0.08, 0, a1 - a0, 0.08, HM, co); x.strokeStyle = jo; x.lineWidth = Math.max(0.7, Y.S * 0.007); x.beginPath(); function tr(p, q){ var P = Y.I.apply(null, p), R = Y.I.apply(null, q); x.moveTo(P[0], P[1]); x.lineTo(R[0], R[1]); }
      for (i = 1; i < N; i++) tr([a0, BW, i * hz], [a1, BW, i * hz]); for (i = 0; i < N; i++) for (j = 0; j * 0.165 < a1 - a0; j++){ var z = a0 + j * 0.165 + (i % 2 ? 0.082 : 0) + 0.03 * Math.sin(j * 2.3 + i * 1.7); if (z > a0 + 0.02 && z < a1 - 0.02) tr([z, BW, i * hz], [z, BW, (i + 1) * hz]); } x.stroke(); Y.boite(x, a0 - 0.02, BW - 0.095, HM, a1 - a0 + 0.04, 0.11, 0.028, n ? ["#67768f", "#505d73", "#414c60"] : ["#fbf6ec", "#e6dac6", "#cdbda4"]); }
    /* une travée de grillage entre deux points du sol, avec son piquet */
    function travee(x, Y, p, q, col, fin){ var h = 0.135, n = Y.n, pc = n ? "#c9d4e6" : "#fffaf0"; Y.poly(x, [[p[0], p[1], 0.012], [q[0], q[1], 0.012], [q[0], q[1], h], [p[0], p[1], h]], col, 0.20); [0.045, 0.09].forEach(function(z){ Y.tige(x, [p[0], p[1], z], [q[0], q[1], z], 0.006, col); }); Y.tige(x, [p[0], p[1], h], [q[0], q[1], h], 0.019, col); [p].concat(fin ? [q] : []).forEach(function(z){ Y.boite(x, z[0] - 0.011, z[1] - 0.011, 0, 0.022, 0.022, h + 0.03, pc); }); }
    function cote(Y, x, p, q, col, pas, L){ var l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.ceil(l / pas - 1e-6)), i; for (i = 0; i < n; i++) (function(i){ var f = Math.min(1, i * pas / l), g = Math.min(1, (i + 1) * pas / l), P = [D.lerp(p[0], q[0], f), D.lerp(p[1], q[1], f)], R = [D.lerp(p[0], q[0], g), D.lerp(p[1], q[1], g)]; L.push([(P[0] + R[0]) / 2, (P[1] + R[1]) / 2, function(){ travee(x, Y, P, R, col, i === n - 1); }]); })(i); }
    function mouton(x, Y, a, b, i, al){ var r = 0.047 * Y.S, p = Y.I(a, b, 0.055), s = i % 2 ? 1 : -1, n = Y.n, br = Math.sin(T0 * 0.9 + i * 2.1) > 0.25 ? 0.5 : 0, kl = n ? "#8b93a3" : "#5a5147"; x.save(); x.globalAlpha *= al; Y.disque(x, a + 0.015, b + 0.015, 0.002, 0.052, n ? "#000814" : "#2c4a24", 0.28); x.strokeStyle = kl; x.lineWidth = Math.max(1, r * 0.24); x.lineCap = "round"; x.beginPath(); [-0.7, -0.35, 0.35, 0.7].forEach(function(z){ x.moveTo(p[0] + z * r, p[1] + r * 0.5); x.lineTo(p[0] + z * r, p[1] + r * 1.25); }); x.stroke();
      x.fillStyle = n ? "#aab4c6" : "#dcd5c6"; x.beginPath(); x.ellipse(p[0], p[1] + r * 0.08, r * 1.22, r * 0.88, 0, 0, 6.2832); x.fill(); x.fillStyle = n ? "#d5dcea" : "#fdfaf3"; x.beginPath(); x.ellipse(p[0] - r * 0.1, p[1] - r * 0.14, r * 1.05, r * 0.68, 0, 0, 6.2832); x.fill(); x.fillStyle = kl; x.beginPath(); x.ellipse(p[0] + s * r * 1.22, p[1] - r * 0.16 + br * r, r * 0.40, r * 0.34, s * 0.5, 0, 6.2832); x.fill(); x.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), F = +Fs.value, L = F - 2 * X, A = X * L, Am = F * F / 8, xo = F / 4, top = Math.abs(X - xo) < 1e-9, da = on ? 0 : 1, dm = +xs.value > F / 2;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, A < 1e-9 ? [["Aire : "], ["0 m²", RO]] : [[top ? "Maximum : " : "L'aire vaut "], [nz(A) + " m²", VE]], A < 1e-9 ? X ? "tout le grillage est parti dans les deux largeurs" : "largeur 0 m : il n'y a pas d'enclos" : top ? ["largeur " + nz(X) + " m, longueur " + nz(L) + " m : le double", nz(X) + " m de large, " + nz(L) + " m de long"] : nz(X) + " m de large et " + nz(L) + " m de long");
      var yc = G.yc = mob ? 366 : 418, Y = G.Y = cadre(W, dk, 84, yc - 8), I = Y.I, u = ech(F, X), a2 = L * u / 2, b2 = BW + X * u, pas = 5 * u;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "s" + Math.round(Y.S * 10) + yc, function(x){ Y.socle(x, -A1, A1, B0, B1, {sol:"herbe", ep:0.14, pas:t5}); Y.trie(x, AR.map(function(a){ return [a[0], a[1], function(){ Y.arbre(x, a[0], a[1], a[2], 0); }]; })); mur(x, Y); });
        /* sol de l'enclos, carreaux de 5 m sur 5 m */
        if (A > 0.01){ Y.poly(ctx, [[-a2, BW, 0.001], [a2, BW, 0.001], [a2, b2, 0.001], [-a2, b2, 0.001]], dk ? "#7fae62" : "#d6f0b0", dk ? 0.45 : 0.72); ctx.strokeStyle = dk ? "rgba(220,240,200,.20)" : "rgba(70,120,50,.26)"; ctx.lineWidth = 1; ctx.beginPath(); var g, P, R; for (g = -a2 + pas; g < a2 - 0.004; g += pas){ P = I(g, BW, 0); R = I(g, b2, 0); ctx.moveTo(P[0], P[1]); ctx.lineTo(R[0], R[1]); } for (g = BW + pas; g < b2 - 0.004; g += pas){ P = I(-a2, g, 0); R = I(a2, g, 0); ctx.moveTo(P[0], P[1]); ctx.lineTo(R[0], R[1]); } ctx.stroke(); }
        /* au sol, en pointillés : l'enclos auquel on compare */
        var gh = function(z, al){ if (al <= 0) return; var q = (F - 2 * z) * u / 2, e = BW + z * u; ctx.save(); ctx.globalAlpha *= al; D.line(ctx, [I(-q, BW, 0), I(-q, e, 0), I(q, e, 0), I(q, BW, 0)], dk ? "#e8f1ff" : "#ffffff", 2.6, [7, 6]); ctx.restore(); };
        if (on) gh(10, D.u(t, 6, 6.4)); else if (!top) gh(xo, 1);
        /* clôture et moutons (un pour 50 m²), rangés du fond vers l'avant */
        var LI = []; cote(Y, ctx, [-a2, BW + 0.012], [-a2, b2], OR, pas, LI); cote(Y, ctx, [a2, BW + 0.012], [a2, b2], OR, pas, LI); if (a2 > 0.01) cote(Y, ctx, [-a2, b2], [a2, b2], BL, pas, LI);
        for (var i = 0; i < A / 50; i++) (function(i){ var al = D.clamp((A / 50 - i - 0.6) / 0.4, 0, 1); if (al <= 0) return; var ma = Math.min(0.085, a2 * 0.9), mb = Math.min(0.07, (b2 - BW) * 0.45), a = D.lerp(-a2 + ma, a2 - ma, (0.5 + i * 0.7549) % 1) + 0.012 * Math.sin(T0 * 0.35 + i), b = D.lerp(BW + mb, b2 - mb, (0.5 + i * 0.5698) % 1); LI.push([a, b, function(){ mouton(ctx, Y, a, b, i, al); }]); })(i);
        Y.trie(ctx, LI);
        /* poignée de la clôture avant, qui avance et recule */
        var p0 = G.h = I(0, b2, 0.07), f = function(s){ Y.fleche(ctx, [0, b2 + s * 0.10, 0.07], [0, b2 + s * 0.27, 0.07], 3, dk ? "#ffffff" : "#10305c"); }; if (!on || t < 3){ if (X * u > 0.3 || !X) f(-1); f(1); } if (!on && !vu) D.appel(ctx, p0[0], p0[1], 11, BL, T0); D.disc(ctx, p0[0], p0[1], 10.5, "#ffffff"); ctx.strokeStyle = BL; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(p0[0], p0[1], 9, 0, 6.2832); ctx.stroke(); });
      var fs = mob ? 14 : 15.5, m1 = I(-a2, (BW + b2) / 2, 0.10), m2 = I(a2 * 0.5, b2, 0.02); Q.tag(ctx, m1[0] - (mob ? 34 : 48), m1[1] - (mob ? 40 : 46), [["x = " + nz(X) + " m", OR, fs]], m1[0], m1[1], W); Q.tag(ctx, m2[0] - (mob ? 40 : 54), Math.min(yc - 20, m2[1] + (mob ? 40 : 48)), [["L = " + nz(L) + " m", BL, fs]], m2[0], m2[1] + 2, W);
      /* carte : le grillage partagé en trois, puis l'aire selon x */
      var x0 = 14, w0 = W - 28, bx = x0 + 16, bw = w0 - 32, yb = yc + 13, hb = 22; Q.carte(ctx, x0, yc, w0, H - yc - 14); 
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx, yb, bw, hb, 7); ctx.clip(); var w1 = bw * X / F, w2 = bw * L / F; ctx.fillStyle = dk ? "#c9692a" : "#e27a2b"; ctx.fillRect(bx, yb, bw, hb); ctx.fillStyle = dk ? "#3a78c2" : "#2a6fb8"; ctx.fillRect(bx + w1, yb, w2, hb); ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fillRect(bx + w1 - 1, yb, 2, hb); ctx.fillRect(bx + w1 + w2 - 1, yb, 2, hb); ctx.restore();
        [[w1 / 2, w1, X], [w1 + w2 / 2, w2, L], [w1 + w2 + w1 / 2, w1, X]].forEach(function(z){ var tx = nz(z[2]) + (z[1] > 58 ? " m" : ""); if (z[1] > 92) tx = (z[0] > w1 && z[0] < w1 + w2 ? "L = " : "x = ") + tx; if (z[1] > D.tw(ctx, tx, 14, 800) + 8) D.T(ctx, tx, bx + z[0], yb + hb / 2 + 0.5, {s:14, w:800, c:"#ffffff"}); }); });
      var ym = Am * 1.16, sy = D.nice(Am / 4.01), sx = D.nice(F / 9), yt = [], xt = [], j; for (j = 0; j <= ym; j += sy) yt.push([j, !j && X < F * 0.03 ? null : D.fx(j, 0)]); for (j = 0; j <= F / 2; j += sx) xt.push([j, Math.abs(j - X) < F * 0.03 && A < Am * 0.25 ? null : D.fx(j, 0)]);
      var f1 = function(q){ return [q[0]]; }, P = G.A = D.plot(ctx, {L:bx + 40, R:bx + bw - 10, T:yb + hb + 34, B:H - 55, x0:0, x1:F / 2, y0:0, y1:ym, xt:xt.map(f1), yt:yt.map(f1)}), ai = function(z){ return z * (F - 2 * z); }; xt.forEach(function(q){ if (q[1] != null) D.T(ctx, q[1], P.X(q[0]), P.B + 13, {s:14, w:600, c:D.MUT}); }); yt.forEach(function(q){ if (q[1] != null) D.T(ctx, q[1], P.L - 9, P.Y(q[0]), {s:14, w:600, c:D.MUT, a:"right"}); }); D.T(ctx, "aire (m²)", bx, yb + hb + 15, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "grillage : x + L + x = " + nz(F, 0) + " m", bx + bw, yb + hb + 15, {s:14, w:800, c:D.INK, a:"right"}); D.T(ctx, "largeur x (m)", P.R, P.B + 29, {s:14, w:700, c:D.MUT, a:"right"});
      /* pendant la démo, la courbe se trace à mesure qu'on élargit ; entière dès que le maximum est trouvé */
      var tr = function(z0, z1, col, w, ds){ var K = [], n; for (n = 0; n <= 80; n++){ var z = D.lerp(z0, z1, n / 80); K.push([P.X(z), P.Y(ai(z))]); } D.line(ctx, K, col, w, ds); }, ent = !on || t >= TM; if (ent) tr(0, F / 2, VE, 3); else tr(10, t < 10.5 ? Math.max(10.01, X) : 30, VE, 3);
      var px = P.X(X), py = P.Y(A), mxx = P.X(xo), mxy = P.Y(Am); if (ent){ D.line(ctx, [[mxx, mxy], [mxx, P.B]], D.MUT, 1.5, [4, 4]); D.disc(ctx, mxx, mxy, 5, RO); if (on) D.appel(ctx, mxx, mxy, 9, VE, T0); if (!top) D.T(ctx, "max " + nz(Am) + " m²", mxx, mxy - 14, {s:14, w:800, c:RO, halo:true}); }
      D.line(ctx, [[px, P.B], [px, py]], OR, 1.8, [4, 4]); if (!on && !vu) D.appel(ctx, px, py, 9, VE, T0); D.dot(ctx, px, py, VE, 7.5); if (!ent || Math.abs(X - xo) > F * 0.10){ var dr = X > F * 0.36 || on && t > 8.2; D.T(ctx, nz(A, da) + " m²", px + (dr ? -14 : 14), py > P.B - 18 ? P.B - 20 : py + (Math.abs(X - xo) > F * 0.03 ? 13 : 20), {s:15, w:800, c:VE, a:dr ? "right" : "left", halo:true}); }
      if (!SFA.studio) orb.conseil(ctx, 96, yc - 17, T0); V.end();
      ro.set(0, nz(L) + " m"); ro.set(1, nz(A, da) + " m²"); ro.set(2, on && t < TM ? "?" : nz(Am) + " m²"); ro.set(3, on && t < TM ? "?" : nz(xo) + " m");
      nt(!on && dm ? "Avec ce grillage, la largeur ne peut pas dépasser F/2 = " + nz(F / 2) + " m : on limite x." : on && t < TM ? "Le mur ferme un côté : x + L + x = 80 m. Un mouton pour 50 m²." : !on && top ? "Maximum atteint ! Largeur " + nz(xo) + " m, longueur " + nz(L) + " m (le double), aire " + nz(Am) + " m²." : on ? "A(x) = x(80 − 2x) : une parabole tournée vers le bas, de sommet (20 ; 800)." : "A = " + nz(X) + " × " + nz(L) + " = " + nz(A) + " m². Rapproche-toi du sommet de la parabole pour agrandir l'aire.", !on && dm ? "warn" : !on && top ? "ok" : ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 m4-c03-cloture> */

/* ---------- trajectoire : un coup franc dans un stade ---------- */
/* dessins du stade (aplats + légers dégradés) */
var TJ = (function(){
  var T = {}, seed = 7;
  function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var COLS = ["#c0321d","#1f4b9e","#f4c542","#ffffff","#24775a","#e07a1f","#6236c4","#13233a","#c43a7a","#2f7fd1"];
  T.crowd = []; for (var i = 0; i < 230; i++) T.crowd.push({u:rnd(), v:rnd(), c:COLS[Math.floor(rnd() * COLS.length)], s:0.8 + rnd() * 0.4, p:rnd() * 6.28});
  T.clouds = [[0.12, 0.12, 1.1], [0.47, 0.07, 0.8], [0.78, 0.16, 1.0]];
  function lin(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; }
  T.lin = lin;
  T.cloud = function(ctx, x, y, s){
    ctx.save(); ctx.fillStyle = "rgba(255,255,255,.88)";
    [[0, 0, 14], [15, -7, 17], [33, 0, 13], [17, 5, 14]].forEach(function(p){ ctx.beginPath(); ctx.arc(x + p[0] * s, y + p[1] * s, p[2] * s, 0, 6.2832); ctx.fill(); });
    ctx.restore();
  };
  /* tribunes, toit, projecteurs et panneaux publicitaires (repère écran) */
  T.stadium = function(c, yG, tt, cheer){
    var ctx = c.ctx, W = c.W, top = yG - Math.max(62, c.H * 0.2), bot = yG - 14;
    ctx.save();
    /* projecteurs */
    [[W * 0.06, -1], [W * 0.94, 1]].forEach(function(q){
      var x = q[0], y0 = top - Math.max(40, c.H * 0.16);
      ctx.fillStyle = "#7b8694"; ctx.fillRect(x - 2.5, y0, 5, top - y0 + 4);
      ctx.fillStyle = "#3c4756"; SFA.draw.rrect(c, x - 17, y0 - 13, 34, 16, 3); ctx.fill();
      ctx.fillStyle = "#fff6cf"; for (var i = 0; i < 4; i++){ ctx.beginPath(); ctx.arc(x - 11 + i * 7.3, y0 - 5, 2.6, 0, 6.2832); ctx.fill(); }
      SFA.draw.glow(c, x, y0 - 5, 34, "#fff3b0", 0.45);
    });
    /* toit */
    ctx.fillStyle = lin(ctx, 0, top - 16, 0, top, [[0, "#4b5768"], [1, "#2c3a4e"]]);
    ctx.beginPath(); ctx.moveTo(0, top - 4); ctx.lineTo(W, top - 4); ctx.lineTo(W, top + 2); ctx.lineTo(0, top + 2); ctx.closePath(); ctx.fill();
    ctx.fillRect(0, top - 12, W, 9);
    /* gradins */
    ctx.fillStyle = lin(ctx, 0, top, 0, bot, [[0, "#8c9bb0"], [1, "#b7c3d3"]]); ctx.fillRect(0, top + 2, W, bot - top - 2);
    ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.beginPath();
    for (var r = 1; r < 6; r++){ var yy = top + 2 + (bot - top - 2) * r / 6; ctx.moveTo(0, yy); ctx.lineTo(W, yy); } ctx.stroke();
    /* spectateurs (petites silhouettes) */
    var hH = bot - top - 10;
    T.crowd.forEach(function(p){
      var x = p.u * W, y = top + 10 + p.v * hH, s = p.s * Math.max(1, c.H / 420);
      var j = cheer ? Math.max(0, Math.sin(tt * 9 + p.p)) * 3 * s : Math.sin(tt * 1.3 + p.p) * 0.5;
      ctx.fillStyle = p.c; ctx.globalAlpha = 0.85; SFA.draw.rrect(c, x - 3 * s, y - j, 6 * s, 7 * s, 2.4 * s); ctx.fill();
      ctx.fillStyle = "#e7c09a"; ctx.beginPath(); ctx.arc(x, y - j - 2.6 * s, 2.4 * s, 0, 6.2832); ctx.fill();
      if (cheer){ ctx.strokeStyle = p.c; ctx.lineWidth = 1.4 * s; ctx.beginPath(); ctx.moveTo(x - 2.6 * s, y - j); ctx.lineTo(x - 4 * s, y - j - 6 * s); ctx.moveTo(x + 2.6 * s, y - j); ctx.lineTo(x + 4 * s, y - j - 6 * s); ctx.stroke(); }
    });
    ctx.globalAlpha = 1;
    /* brume légère : la scène reste lisible derrière la trajectoire */
    ctx.fillStyle = "rgba(225,238,250,.42)"; ctx.fillRect(0, top - 12, W, bot - top + 12);
    /* panneaux publicitaires */
    var n = Math.ceil(W / 120);
    for (var b = 0; b < n; b++){
      var bx = b * 120;
      ctx.fillStyle = b % 2 ? "#1f4b9e" : "#13233a"; ctx.fillRect(bx, bot, 120, 14);
      ctx.fillStyle = b % 2 ? "#f4c542" : "#ffffff"; ctx.font = "800 9.5px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(b % 2 ? "SFA · MATHS" : "y = ax² + bx + c", bx + 60, bot + 7.5);
    }
    ctx.restore();
  };
  /* pelouse tondue en bandes de 5 m (repère du monde) */
  T.pitch = function(c, yG, X, x0, x1){
    var ctx = c.ctx; ctx.save();
    ctx.fillStyle = "#5e9f4c"; ctx.fillRect(0, yG, c.W, c.H - yG);
    for (var m = Math.floor(x0 / 5) * 5; m < x1; m += 5){ if (Math.round(m / 5) % 2 === 0) continue; ctx.fillStyle = "#68ab55"; ctx.fillRect(X(m), yG, X(m + 5) - X(m), c.H - yG); }
    ctx.fillStyle = lin(ctx, 0, yG, 0, c.H, [[0, "rgba(255,255,255,.10)"], [1, "rgba(15,27,45,.20)"]]); ctx.fillRect(0, yG, c.W, c.H - yG);
    ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.fillRect(0, yG, c.W, 2);
    ctx.restore();
  };
  /* ballon de football : sphère blanche, pièces noires qui tournent */
  T.ball = function(c, x, y, r, rot, alpha, tint){
    var ctx = c.ctx; ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
    var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.05);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.55, tint || "#f4f6f8"); g.addColorStop(1, "#9aa7b5");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = "#1b2433";
    function pent(px, py, s, a){ ctx.beginPath(); for (var i = 0; i < 5; i++){ var q = a + i * 1.2566; i ? ctx.lineTo(px + Math.cos(q) * s, py + Math.sin(q) * s) : ctx.moveTo(px + Math.cos(q) * s, py + Math.sin(q) * s); } ctx.closePath(); ctx.fill(); }
    pent(x + Math.cos(rot) * r * 0.15, y + Math.sin(rot) * r * 0.15, r * 0.34, rot);
    for (var i = 0; i < 5; i++){ var a = rot + 0.63 + i * 1.2566; pent(x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95, r * 0.3, a); }
    ctx.restore();
    ctx.lineWidth = 1; ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke();
    ctx.restore();
  };
  /* footballeur : (x, y) = pieds, h = taille en px ; o = {shirt, shorts, num, dir, kick (−1 → 1), run (phase), arms (0 → 1 bras levés)} */
  T.player = function(c, x, y, h, o){
    var ctx = c.ctx, u = h / 100, dir = o.dir || 1; ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.fillStyle = "rgba(15,27,45,.22)"; ctx.beginPath(); ctx.ellipse(0, 0, 20 * u, 4.5 * u, 0, 0, 6.2832); ctx.fill();
    var hipY = -47 * u, Ls = 23.5 * u;
    function leg(a, bend, back){
      var kx = Math.sin(a) * Ls, ky = hipY + Math.cos(a) * Ls, fx = kx + Math.sin(a - bend) * Ls, fy = ky + Math.cos(a - bend) * Ls;
      ctx.strokeStyle = back ? "#d8b18c" : "#efc8a0"; ctx.lineWidth = 9 * u;
      ctx.beginPath(); ctx.moveTo(0, hipY); ctx.lineTo(kx, ky); ctx.stroke();
      ctx.strokeStyle = back ? S2(o.socks, 0.82) : o.socks; ctx.lineWidth = 8.5 * u;
      ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();
      ctx.fillStyle = "#13233a"; ctx.save(); ctx.translate(fx, fy); ctx.rotate(-(a - bend)); ctx.beginPath(); ctx.ellipse(3.5 * u, -1 * u, 7.5 * u, 3.6 * u, 0, 0, 6.2832); ctx.fill(); ctx.restore();
    }
    var aF, aB, bF, bB;
    if (o.kick != null){ aB = -0.08; bB = 0.05; aF = o.kick * 1.15; bF = o.kick < 0.4 ? 1.1 * (1 - Math.max(0, o.kick)) + 0.2 : 0.1; }
    else if (o.run != null){ var s = Math.sin(o.run); aF = 0.65 * s; aB = -0.65 * s; bF = 0.25 + 0.9 * Math.max(0, -Math.cos(o.run)); bB = 0.25 + 0.9 * Math.max(0, Math.cos(o.run)); }
    else { aF = 0.1; aB = -0.1; bF = bB = 0.05; }
    leg(aB, bB, true);
    /* bras arrière */
    var arm = o.arms || 0, sw = o.run != null ? Math.sin(o.run) : (o.kick != null ? -o.kick : 0);
    function armd(sgn, back){
      var sx = 0, sy = -80 * u, ang = arm > 0 ? Math.PI - 0.35 * sgn : 0.35 * sgn * sw + (back ? -0.15 : 0.15), L1 = 26 * u;
      var ex = sx + Math.sin(ang) * L1 * (arm > 0 ? 1 : 1), ey = sy + Math.cos(ang) * L1;
      ctx.strokeStyle = back ? S2(o.shirt, 0.8) : o.shirt; ctx.lineWidth = 8 * u; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + (ex - sx) * 0.45, sy + (ey - sy) * 0.45); ctx.stroke();
      ctx.strokeStyle = back ? "#d8b18c" : "#efc8a0"; ctx.lineWidth = 6.5 * u; ctx.beginPath(); ctx.moveTo(sx + (ex - sx) * 0.45, sy + (ey - sy) * 0.45); ctx.lineTo(ex, ey); ctx.stroke();
    }
    armd(-1, true);
    /* short et maillot */
    ctx.fillStyle = o.shorts; SFA.draw.rrect(c, -12 * u, -56 * u, 24 * u, 15 * u, 4 * u); ctx.fill();
    leg(aF, bF, false);
    ctx.fillStyle = o.shirt; SFA.draw.rrect(c, -13 * u, -86 * u, 26 * u, 34 * u, 8 * u); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.18)"; SFA.draw.rrect(c, -13 * u, -86 * u, 9 * u, 34 * u, 6 * u); ctx.fill();
    if (h > 34){ ctx.fillStyle = "#ffffff"; ctx.font = "800 " + Math.round(13 * u) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.save(); ctx.scale(dir, 1); ctx.fillText(o.num || "10", 0, -70 * u); ctx.restore(); }
    armd(1, false);
    /* tête */
    ctx.fillStyle = "#efc8a0"; ctx.fillRect(-3.5 * u, -92 * u, 7 * u, 7 * u);
    ctx.beginPath(); ctx.arc(1 * u, -96 * u, 9.5 * u, 0, 6.2832); ctx.fill();
    ctx.fillStyle = o.hair || "#3b2a1c"; ctx.beginPath(); ctx.arc(0, -98 * u, 9.8 * u, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
    ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(6 * u, -96 * u, 1.3 * u, 0, 6.2832); ctx.fill();
    ctx.restore();
  };
  function S2(col, f){ var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(col); if (!m) return col; return "rgb(" + [m[1], m[2], m[3]].map(function(h){ return Math.round(parseInt(h, 16) * f); }).join(",") + ")"; }
  return T;
})();

SFA.sim({
  id:"m4-c03-trajectoire", ch:"c03", tag:"Niche",
  titre:"La trajectoire d'un ballon est une parabole",
  resume:"Un coup franc tiré du sol : règle la vitesse et l'angle, regarde la parabole se dessiner sous le ballon.",
  but:"Tire un coup franc (le ballon part du sol). Change la vitesse v et l'angle θ, ou tire la flèche rouge. Le ballon laisse sa trace (une position toutes les 0,2 s) et la parabole se dessine dessous. Active l'angle complémentaire (90° − θ) : que remarques-tu sur la portée ? Quel angle donne la portée maximale ?",
  aRetenir:"Sans frottement, y = x·tan θ − g·x² / (2v²·cos²θ) : c'est une fonction du 2e degré en x avec a < 0. Portée = v²·sin(2θ)/g, hauteur maximale = v²·sin²θ/(2g) au milieu de la portée. θ et 90° − θ donnent la même portée ; le maximum est à 45°.",
  piege:"Modèle simplifié : lancer depuis le sol, g = 9,81 m/s², sans résistance de l'air (en vrai, la portée est plus courte et la courbe n'est plus une parabole exacte). Le ballon et les joueurs sont dessinés un peu plus gros que l'échelle pour rester visibles.",
  build:function(k,S){
    var c=k.canvas(0,{ratio:.66});
    var v=k.slider("Vitesse initiale v",5,25,1,20,"m/s",function(){ kick(); });
    var th=k.slider("Angle de lancer θ",10,80,1,45,"°",function(){ kick(); });
    var tg=k.toggle("Montrer aussi l'angle complémentaire (90° − θ)",true,function(){ kick(); });
    var ro=k.readouts(["Équation y(x)","Portée","Hauteur maximale","Durée du vol"]);
    var g=9.81, M=window.M4, geo={}, st={tt:-0.7, clock:0, s:0};
    var D=Math.PI/180, RUN=0.7, HOLD=2.2;
    function kick(){ st.tt=-RUN; }
    var lp=k.loop(function(dt){
      st.clock+=dt; st.tt+=dt;
      var r=th.value*D, Tf=2*v.value*Math.sin(r)/g, Tc=2*v.value*Math.cos(r)/g, Tm=tg.value?Math.max(Tf,Tc):Tf;
      if(st.tt>Tm+HOLD) st.tt=-RUN;
      if(geo.sT) st.s+=(geo.sT-st.s)*Math.min(1,dt*3.5);
      k.redraw();
    });
    M.grab(c,function(){ return geo.tip?[{id:"v",x:geo.tip[0],y:geo.tip[1],r:30}]:[]; },
      function(id,px,py){ var dx=px-geo.ox, dy=geo.yG-py; th.set(M.clamp(Math.round(Math.atan2(dy,dx)/D),10,80)); v.set(M.clamp(Math.round(Math.hypot(dx,dy)/geo.kpx),5,25)); kick(); if(!lp.running) lp.play(); k.redraw(); });
    k.button("⚽ Tirer le coup franc",function(){ kick(); lp.play(); },true);
    k.button("❚❚ Pause",function(){ if(lp.running) lp.pause(); else lp.play(); });
    lp.play();
    function traj(V,T){ var r=T*D; return function(x){ return x*Math.tan(r)-g*x*x/(2*V*V*Math.cos(r)*Math.cos(r)); }; }
    function txt(s){ return String(s).replace(/<[^>]+>/g,""); }
    k.draw(function(){
      if(M.adapt(c,.95,.66,520)) return;
      var V=v.value, T=th.value, r=T*D, comp=tg.value&&T!==45, Tc_=90-T, rc=Tc_*D;
      var R=V*V*Math.sin(2*r)/g, Hm=V*V*Math.sin(r)*Math.sin(r)/(2*g), Tf=2*V*Math.sin(r)/g;
      var Hc=V*V*Math.sin(rc)*Math.sin(rc)/(2*g), Tc=2*V*Math.sin(rc)/g;
      var W=c.W, H=c.H, ctx=c.ctx, phone=W<520;
      var yG=Math.round(H*(phone?0.84:0.85)), L=40, ox=L+(phone?30:46), top=phone?48:56;
      /* échelle : même échelle en x et en y, le cadre suit les trajectoires */
      var xr=Math.max(20,(comp?Math.max(R,V*V/g*Math.sin(2*rc)):R)*1.1+2), yr=Math.max(6,(comp?Math.max(Hm,Hc):Hm)*1.15+2.5);
      var sT=Math.min((W-ox-14)/xr,(yG-top)/yr); geo.sT=sT; if(!(st.s>0)) st.s=sT;
      var s=st.s, X=function(x){ return ox+x*s; }, Y=function(y){ return yG-y*s; };
      geo.ox=ox; geo.yG=yG;
      c.clear();
      /* ciel, nuages, stade, pelouse */
      ctx.fillStyle=TJ.lin(ctx,0,0,0,yG,[[0,"#8fc0ec"],[1,"#dcecf9"]]); ctx.fillRect(0,0,W,yG);
      TJ.clouds.forEach(function(q){ var cx=((q[0]*W+st.clock*8*q[2])%(W+120))-60; TJ.cloud(ctx,cx,q[1]*H+10,q[2]*(phone?0.7:1)); });
      var tFly=Math.max(0,st.tt), landed=tFly>=Tf;
      TJ.stadium(c,yG,st.clock,landed&&st.tt>=0);
      TJ.pitch(c,yG,X,-ox/s,(W-ox)/s);
      /* règles graduées : sol (x) et verticale (y) */
      var span=(W-ox)/s, stp = span/ (phone?5:9) <= 2 ? 2 : span/(phone?5:9) <= 5 ? 5 : 10;
      ctx.save(); ctx.font="800 10.5px Mulish, system-ui, sans-serif"; ctx.textAlign="center"; ctx.textBaseline="top";
      for(var m=0;X(m)<W-8;m+=stp){ ctx.fillStyle="rgba(255,255,255,.95)"; ctx.fillRect(X(m)-1,yG,2,7); ctx.fillStyle="#ffffff"; ctx.fillText(S.fmt(m,0)+(m===0?"":""),X(m),yG+10); }
      ctx.textAlign="right"; ctx.fillText("x (m)",W-8,yG+(phone?24:26));
      ctx.restore();
      var ys=(yG-top)/s/(phone?4:6); ys = ys<=1?1:ys<=2?2:ys<=5?5:10;
      ctx.save(); ctx.fillStyle="rgba(255,255,255,.6)"; SFA.draw.rrect(c,4,top-20,L-6,yG-top+20,7); ctx.fill();
      ctx.strokeStyle="#5f6b7a"; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(L-4,yG); ctx.lineTo(L-4,top-6); ctx.stroke();
      ctx.font="800 10.5px Mulish, system-ui, sans-serif"; ctx.fillStyle="#2c3a4e"; ctx.textAlign="right"; ctx.textBaseline="middle";
      for(var yv=ys;Y(yv)>top-4;yv+=ys){ ctx.beginPath(); ctx.moveTo(L-9,Y(yv)); ctx.lineTo(L-4,Y(yv)); ctx.stroke(); ctx.fillText(S.fmt(yv,0),L-11,Y(yv)); }
      ctx.textAlign="center"; ctx.fillText("y (m)",L/2+1,top-12);
      ctx.restore();
      /* tailles dessinées */
      var hp=Math.min(Math.max(1.8*s,phone?40:52),(yG-top)*0.42), rb=Math.max(phone?6:7.5,Math.min(12,0.22*s));
      /* trajectoire prévue (pâle) */
      function curve(f,x1,col,w,dash,alpha){
        if(!(x1>0)) return; ctx.save(); ctx.globalAlpha=alpha==null?1:alpha; ctx.strokeStyle=col; ctx.lineWidth=w; ctx.lineJoin="round"; ctx.lineCap="round"; ctx.setLineDash(dash||[]);
        ctx.beginPath(); for(var i=0;i<=160;i++){ var x=x1*i/160, y=Math.max(0,f(x)); i?ctx.lineTo(X(x),Y(y)-0):ctx.moveTo(X(x),Y(y)); } ctx.stroke(); ctx.restore();
      }
      var f1=traj(V,T), f2=traj(V,Tc_), Rc=V*V*Math.sin(2*rc)/g;
      curve(f1,R,"#ffffff",2,[3,6],0.75);
      if(comp) curve(f2,Rc,"#fff3d6",2,[3,6],0.6);
      /* trace + parabole qui se dessine */
      function flight(Th,Tfl,col,ghost,lab){
        var rr_=Th*D, vx=V*Math.cos(rr_), vy=V*Math.sin(rr_), t=Math.min(tFly,Tfl), xb=vx*t;
        curve(traj(V,Th),xb,col,3.4,lab?[]:[8,5]);
        ctx.save();
        for(var q=0.2;q<t-1e-6;q+=0.2){ var gx=vx*q, gy=vy*q-g*q*q/2; ctx.globalAlpha=0.55; ctx.fillStyle=ghost; ctx.strokeStyle="rgba(15,27,45,.35)"; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(X(gx),Y(gy)-rb*0.6,rb*0.62,0,6.2832); ctx.fill(); ctx.stroke(); }
        ctx.restore();
        var yb=Math.max(0,vy*t-g*t*t/2), bx=X(xb), by=Y(yb)-rb;
        /* ombre au sol */
        ctx.save(); ctx.fillStyle="rgba(15,27,45,"+(0.28-Math.min(0.2,yb*s/900))+")"; ctx.beginPath(); ctx.ellipse(bx,yG+2,rb*(1.1-Math.min(.5,yb*s/1200)),rb*0.3,0,0,6.2832); ctx.fill(); ctx.restore();
        if(st.tt>0&&t<Tfl){ ctx.save(); ctx.strokeStyle="rgba(255,255,255,.7)"; ctx.lineWidth=rb*0.9; ctx.lineCap="round"; var tb=Math.max(0,t-0.08); ctx.globalAlpha=0.45; ctx.beginPath(); ctx.moveTo(X(vx*tb),Y(vy*tb-g*tb*tb/2)-rb); ctx.lineTo(bx,by); ctx.stroke(); ctx.restore(); }
        TJ.ball(c,bx,by,rb,-xb*0.9/Math.max(rb/s,0.11)*0.12,1,lab?null:"#ffe2b8");
        return {x:xb,t:t,done:tFly>=Tfl&&st.tt>0};
      }
      /* joueurs */
      var ph=st.tt<0?(st.tt+RUN)/RUN:1;   /* 0 → 1 pendant l'élan */
      var kx=ox-rb-hp*0.34-(1-ph)*hp*0.55;
      var kickA=st.tt<0?(ph<0.55?Math.sin(ph/0.55*Math.PI*2)*0.3:-1+(ph-0.55)/0.45*1.9):Math.max(0.05,0.9-Math.max(0,st.tt)*1.6);
      var Tmax=comp?Math.max(Tf,Tc):Tf, both=tFly>=Tmax&&st.tt>0;
      if(st.tt<0&&ph<0.55) TJ.player(c,kx,yG+1,hp,{shirt:"#c0321d",shorts:"#ffffff",socks:"#c0321d",num:"10",run:ph*9});
      else TJ.player(c,kx,yG+1,hp,{shirt:"#c0321d",shorts:"#ffffff",socks:"#c0321d",num:"10",kick:kickA,arms:both?1:0});
      /* coéquipier qui court vers le point de chute */
      var rx0=R+Math.max(5,hp*1.2/s), rt=Math.min(1,tFly/Math.max(Tf,0.3)), rxx=rx0-(rx0-(R+hp*0.3/s))*rt;
      if(X(rxx)<W+hp) TJ.player(c,X(rxx),yG+1,hp*0.97,{shirt:"#c0321d",shorts:"#ffffff",socks:"#c0321d",num:"9",dir:-1,hair:"#a86b2d",run:rt<1&&st.tt>0?st.clock*11:null,arms:both&&!comp?1:0});
      var b2=comp?flight(Tc_,Tc,P.amber,"#ffd9a3",false):null;
      var b1=flight(T,Tf,P.acc,"#ffffff",true);
      /* repères : sommet, portée, équation */
      if(tFly>=Tf/2&&st.tt>0){ S.draw.dot(c,X(R/2),Y(Hm),5,P.red); M.lab(c,"sommet "+S.fmt(Hm,1)+" m",X(R/2),Y(Hm)-rb*2-14,P.red,{size:11}); ctx.save(); ctx.setLineDash([4,4]); ctx.strokeStyle="rgba(192,50,29,.6)"; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(X(R/2),Y(Hm)); ctx.lineTo(X(R/2),yG); ctx.stroke(); ctx.restore(); }
      if(b1.done){
        var yd=yG+(phone?30:34);
        ctx.save(); ctx.strokeStyle="#ffffff"; ctx.fillStyle="#ffffff"; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(X(0),yd); ctx.lineTo(X(R),yd); ctx.stroke(); ctx.restore();
        S.draw.arrow(c,X(R/2),yd,X(R),yd,"#ffffff",1.6); S.draw.arrow(c,X(R/2),yd,X(0),yd,"#ffffff",1.6);
        S.draw.text(c,"portée "+txt(S.fmt(R,1))+" m",X(R/2),yd+(phone?13:12),{size:11.5,weight:800,color:P.green,bg:"rgba(255,255,255,.95)"});
        S.draw.dot(c,X(R),yG,5,P.green);
        var bs=txt(S.fmt(Math.tan(r),3)), eqs="y = "+txt(S.fmt(-g/(2*V*V*Math.cos(r)*Math.cos(r)),4))+"x² + "+(bs==="1"?"":bs)+"x";
        S.draw.text(c,eqs,X(R*0.5),Math.max(top+8,Y(Hm)-rb*2-40),{size:phone?12.5:14.5,weight:800,color:P.acc,bg:"rgba(255,255,255,.93)",math:true});
      }
      if(comp&&both) M.lab(c,"θ = "+T+"° et 90° − θ = "+Tc_+"° : même portée !",W/2,top-30,P.green,{size:phone?10.5:12});
      /* flèche de vitesse (déplaçable) */
      var kpx=Math.min(W-ox-30,yG-top)*0.5/25; geo.kpx=kpx;
      var tip=[ox+V*kpx*Math.cos(r),yG-rb-V*kpx*Math.sin(r)]; geo.tip=tip;
      if(st.tt<0.25){ S.draw.arrow(c,ox,yG-rb,tip[0],tip[1],P.red,3); M.handle(c,tip[0],tip[1],P.red,6.5); M.lab(c,"v = "+S.fmt(V,0)+" m/s ; "+S.fmt(T,0)+"°",tip[0]+10,tip[1]-18,P.red,{size:11}); }
      else { ctx.save(); ctx.globalAlpha=0.55; S.draw.arrow(c,ox,yG-rb,tip[0],tip[1],P.red,2.4); ctx.restore(); M.handle(c,tip[0],tip[1],P.red,5.5); }
      if(st.tt<0) TJ.ball(c,ox,yG-rb,rb,0,1);
      /* chrono */
      S.draw.display(c,S.fmt(Math.min(tFly,Tmax),2)+" s",W-(phone?50:62),phone?26:32,{w:phone?82:100,h:phone?36:42,caption:"CHRONO",size:phone?14:17});
      var a=-g/(2*V*V*Math.cos(r)*Math.cos(r)), b=Math.tan(r);
      var bstr=txt(S.fmt(b,3));
      ro.set(0,"y = "+S.fmt(a,4)+"x² + "+(bstr==="1"?"":S.fmt(b,3))+"x");
      ro.set(1,S.fmt(R,1)+" m"); ro.set(2,S.fmt(Hm,1)+" m"); ro.set(3,S.fmt(Tf,2)+" s");
    });
  }
});
})();
