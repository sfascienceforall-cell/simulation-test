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
function d3(x){ return Math.abs(x*1000-Math.round(x*1000))<1e-9; }
function pv(v,d){ return v<0 ? "("+SFA.fmt(v,d===undefined?3:d)+")" : SFA.fmt(v,d===undefined?3:d); }
function term(v,sym,first){
  if(Math.abs(v)<1e-12) return "";
  var a=Math.abs(v), s = first ? (v<0?"−":"") : (v<0?" − ":" + ");
  var num = (a===1 && sym) ? "" : SFA.fmt(a,3);
  return s+num+sym;
}
function eq(a,b,c){ var s=term(a,"x²",true); s+=term(b,"x",s===""); s+=term(c,"",s===""); return (s||"0")+" = 0"; }

/* <v8 m4-c04-delta> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : un fil d'acier plié en parabole descend dans une cuve ; la surface de l'eau est l'axe des x, les points de contact sont les solutions, la jauge donne Δ */
var H = 620, OR = D.OTX, VE = D.GREEN, RO = D.RED, BL = D.BLUE, MU = D.MUT, nz = function(v, d){ return D.nz(v, d == null ? 2 : d); };
/* bandeau : question en grand (deux lignes si l'écran est étroit) ; titre de passage sans sous-titre, centré en hauteur */
function question(ctx, W, L){ var s = 28, j = L.join(" "); D.card(ctx, 10, 10, W - 20, 72); if (D.tw(ctx, j, s, 800) <= W - 44) D.T(ctx, j, W / 2, 46, {s:s, w:800}); else { s = 26; while (Math.max(D.tw(ctx, L[0], s, 800), D.tw(ctx, L[1], s, 800)) > W - 44) s -= 0.5; D.T(ctx, L[0], W / 2, 32, {s:s, w:800}); D.T(ctx, L[1], W / 2, 61, {s:s, w:800}); } }
function passage(ctx, W, P, al){ var s = W < 420 ? 24 : 28; while (s > 18 && D.segW(ctx, P, s) > W - 48) s -= 0.5; D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= al; D.seg(ctx, P, 24, 46, s, "left"); ctx.restore(); }
SFA.sim({
  id:"m4-c04-delta", ch:"c04", tag:"Classique",
  titre:"Δ, le nombre de solutions et la parabole",
  resume:"Un fil plié en parabole descend dans une cuve : il coupe l'eau deux fois, l'effleure ou ne la touche pas. Δ change de signe au même moment.",
  but:"Attrape le fil (ou la poignée orange) et monte-le ou descends-le : tu changes c. Compte les points de contact avec l'eau, qui joue le rôle de l'axe des x, et surveille Δ = b² − 4ac. Trouve la hauteur qui donne Δ = 0, puis change a et b.",
  aRetenir:"Δ > 0 : deux solutions (la parabole coupe l'axe des x deux fois). Δ = 0 : une seule solution, dite double (le sommet est sur l'axe). Δ < 0 : aucune solution réelle (la parabole ne touche pas l'axe). En Seconde, on lit ce nombre sur la courbe ; la formule de Δ est au programme de Première.",
  piege:"Dans Δ = b² − 4ac, b² n'est jamais négatif : (−3)² = 9, et non −9. Fais attention au signe de c et de a dans le produit 4ac.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = null, vu = false, U = 0, dt = 0.05, v = {a:1, b:-2, c:-3};
    var a = k.slider("a", -3, 3, 0.5, 1, "", stop), b = k.slider("b", -6, 6, 1, -2, "", stop), cc = k.slider("c", -8, 8, 0.5, -3, "", stop);
    var demo = D.demo(k, function(){ a.set(1); b.set(-2); drive(0); }), ro = k.readouts(["Équation", "Δ = b² − 4ac", "Nombre de solutions", "Solutions"]), nt = D.note(k);
    function lire(){ v = {a:+a.value, b:+b.value, c:+cc.value}; }
    function stop(){ if (demo.on) cc.set(Math.round(v.c * 2) / 2); demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* le fil finit la boucle là où il la commence (c = −3) ; il descend une dernière fois sous la conclusion pour montrer les trois cas */
    var PC = [[0.1, -3], [1.6, -1], [3.1, -3], [7.2, -3], [10.3, 1], [14.3, 1], [16.5, 3], [20.8, 3], [24.8, -3], [27, -3]];
    function bouge(t){ return PC.some(function(p, i){ return i && t > PC[i - 1][0] && t < p[0] && p[1] !== PC[i - 1][1]; }); }
    function drive(t){ v = {a:1, b:-2, c:va(t, PC)}; cc.set(Math.round(v.c * 2) / 2); }
    var TI = [[0, ["x² − 2x + c = 0 :", "combien de solutions ?"]],
      [3.1, [["Deux solutions : "], ["−1 et 3", VE]], ["Δ, c'est b² − 4ac : ici 16, positif"]],
      [7.2, "On remonte le fil"],
      [10.3, [["Une seule solution : "], ["1", VE]], ["Δ = 0 : le fil effleure l'eau"]],
      [14.3, "On remonte encore"],
      [16.5, [["Aucune solution", RO]], ["Δ = −8 est négatif : le fil ne touche plus l'eau", "Δ = −8 est négatif"]],
      [20.8, "Le signe de Δ dit combien", ["positif : deux ; nul : une ; négatif : aucune"]]];
    /* ---- gestes : le fil ou la poignée, de haut en bas ---- */
    c.pointer(function(type, q){ var p = V.pt(q), on = G.po && (Math.hypot(p.x - G.po[0], p.y - G.po[1]) < 30 || (G.fil || []).some(function(z){ return Math.hypot(p.x - z[0], p.y - z[1]) < 20; })); if (type === "move"){ c.cv.style.cursor = on ? "ns-resize" : "default"; return; }
      if (type === "down" && on){ stop(); drag = {y:p.y, c:v.c}; vu = true; } if (type === "drag" && drag){ cc.set(D.clamp(Math.round((drag.c - (p.y - drag.y) / U) * 2) / 2, -8, 8)); lire(); } if (type === "up") drag = null; });
    function poly(A, B, C){ var s = "", p = [[A, "x²"], [B, "x"], [C, ""]]; p.forEach(function(q){ var z = Math.abs(q[0]); if (z < 1e-9) return; s += (s ? q[0] < 0 ? " − " : " + " : q[0] < 0 ? "−" : "") + (z === 1 && q[1] ? "" : nz(z)) + q[1]; }); return s || "0"; }
    function pa(z){ return z < 0 ? "(" + nz(z) + ")" : nz(z); }
    /* fil d'acier : trois traits superposés */
    function acier(ctx, L, w, dk){ D.raw(ctx, function(){ D.line(ctx, L, dk ? "#3f5068" : "#4d5d73", w); D.line(ctx, L, dk ? "#8296b0" : "#93a4b8", w * 0.66); D.line(ctx, L.map(function(p){ return [p[0] - w * 0.12, p[1] - w * 0.14]; }), dk ? "#d3e0f0" : "#f4f8fc", w * 0.22); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, ti = D.titre(t, TI), dk = D.dk(ctx), A = v.a, B = v.b, C = v.c, cr = Math.round(C * 2) / 2, tr = on && bouge(t), d = B * B - 4 * A * (tr ? C : cr), lin = A === 0, i;
      if (Math.abs(d) < 0.06 * (on ? 1 : 0)) d = 0; if (!on) d = Math.round(d * 1e6) / 1e6; var xs = lin ? 0 : -B / (2 * A), ys = lin ? 0 : C - B * B / (4 * A), sol = lin ? (B ? [-C / B] : []) : d > 0 ? [(-B - Math.sqrt(d)) / (2 * A), (-B + Math.sqrt(d)) / (2 * A)].sort(function(p, q){ return p - q; }) : d === 0 ? [xs] : [], ok = !on || t >= 3.1 && t < 7.2 || t >= 10.3 && t < 14.3;
      var ex = function(z){ return Math.abs(z * 100 - Math.round(z * 100)) < 1e-6 ? "" : "≈ "; }, no = sol.map(function(z){ return ex(z) + nz(z); });
      var alt = 0.5 + 0.5 * D.u(t, ti[0], ti[0] + 0.25); if (on && !ti[0]) question(ctx, W, ti[1]); else if (on && !ti[2]) passage(ctx, W, [[ti[1]]], alt); else if (on) D.head(ctx, W, ti[1], ti[2], null, alt); else if (lin) D.head(ctx, W, "a = 0 : plus de parabole", ["l'équation " + poly(0, B, C) + " = 0 est du premier degré", "équation du premier degré"]); else D.head(ctx, W, d > 0 ? [["Deux solutions : "], [no.join(" et "), VE]] : d === 0 ? [["Une seule solution : "], [no[0], VE]] : [["Aucune solution", RO]], d > 0 ? ["Δ = " + nz(d) + " est positif : le fil coupe l'eau deux fois", "Δ = " + nz(d) + " est positif"] : d === 0 ? "Δ = 0 : le fil effleure l'eau" : ["Δ = " + nz(d) + " est négatif : le fil ne touche pas l'eau", "Δ = " + nz(d) + " est négatif"]);
      /* échelle : tout le fil utile dans le cadre */
      var Y0 = 316, TB = 450, XL = 18, XR = W - (mob ? 58 : 76), X0 = (XL + XR) / 2, ht, lo, hi, far = sol.length ? Math.max(Math.abs(sol[0]), Math.abs(sol[sol.length - 1])) : 0; if (lin){ lo = -2; hi = 2; } else if (A > 0){ lo = ys; hi = Math.max(ys + 3.9, 0.7); } else { hi = ys; lo = ys < 0 ? ys - 3 : Math.min(ys - 3.9, -1); }
      var cible = Math.min((XR - XL - 24) / 2 / Math.max(4.6, far + 1, Math.abs(xs) + 1.5), (Y0 - 146) / Math.max(5.9, hi), (TB - Y0 - 13) / Math.max(4.1, -lo)); if (!U || on) U = cible; else U += (cible - U) * (drag ? 0 : Math.min(1, dt * 7)); var X = function(x){ return X0 + x * U; }, Y = function(y){ return Y0 - y * U; };
      /* paillasse, règle graduée */
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#1a2a44" : "#dfe5ec"; ctx.fillRect(-400, 479, W + 800, 4); ctx.save(); ctx.shadowColor = "rgba(15,27,45,.20)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; D.rr(ctx, XL, TB + 5, XR - XL, 25, 4); ctx.fillStyle = dk ? "#22344f" : "#fdfdfb"; ctx.fill(); ctx.restore(); });
      var hx = (XR - XL) / 2 / U - 0.35, pas = Math.max(1, D.nice(27 / U)), ti0 = Math.max(1, Math.ceil(7 / U)); for (i = -Math.floor(hx); i <= hx; i++){ if (i % ti0 && i % pas) continue; D.line(ctx, [[X(i), TB + 5], [X(i), TB + (i % pas ? 9 : 12)]], MU, 1.1); if (i % pas === 0) D.T(ctx, nz(i), X(i), TB + 21.5, {s:12.5, w:700, c:MU}); }
      /* cuve : fond de verre, eau derrière */
      var TT = Y0 - 30; D.raw(ctx, function(){ D.rr(ctx, XL, TT, XR - XL, TB - TT, 9); ctx.fillStyle = dk ? "rgba(140,180,230,.08)" : "rgba(255,255,255,.55)"; ctx.fill(); ctx.fillStyle = dk ? "#1f4a78" : "#bfe0f4"; ctx.fillRect(XL + 4, Y0 - 9, XR - XL - 8, 9); });
      /* potence : colonne, chariot, bras, pince */
      var xc = W - (mob ? 26 : 36), gy = lin ? 2.6 : A > 0 ? hi : Math.max(ys, 1.6), ya = D.clamp(Y(gy), 140, Y0 + 60), xg = lin ? 0 : xs; D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, xc - 6, 0, xc + 6, 0, dk ? [[0, "#33475f"], [0.4, "#8ca0ba"], [1, "#2b3d55"]] : [[0, "#8d9bad"], [0.4, "#eef3f8"], [1, "#7c8b9e"]]); ctx.fillRect(xc - 5.5, 92, 11, 384); D.rr(ctx, xc - 24, 473, 48, 8, 3); ctx.fillStyle = dk ? "#2b3d55" : "#5f6f84"; ctx.fill(); for (i = 0; i < 37; i++){ ctx.fillStyle = dk ? "rgba(10,20,35,.5)" : "rgba(40,55,75,.35)"; ctx.fillRect(xc + 1, 100 + i * 10, 4, 1); } });
      /* le fil, entier, puis l'eau par-dessus */
      var L = [], j, w = lin ? 5 : Math.sqrt(Math.abs((A > 0 ? hi - ys : ys - lo) / A)), f = function(x){ return (A * x + B) * x + C; }; for (j = 0; j <= 120; j++){ var x = lin ? D.lerp(-hx, hx, j / 120) : xs + D.lerp(-w, w, j / 120); L.push([X(x), Y(f(x))]); } L = lin ? L.filter(function(p){ return p[1] > 136 && p[1] < TB - 4; }) : L; G.fil = L;
      ctx.save(); ctx.beginPath(); ctx.rect(-400, 86, W + 800, TB - 88); ctx.clip(); var bw = mob ? 6.5 : 8; D.raw(ctx, function(){ var xe = !lin && A > 0 ? X(xs + w) : X(xg); D.line(ctx, [[xc, ya], [xe, ya]], dk ? "#3f5068" : "#66778d", 7); D.line(ctx, [[xc, ya - 1.2], [xe, ya - 1.2]], dk ? "#8ca0ba" : "#dfe7f0", 2.2); }); if (!lin && A < 0 && ys < gy - 0.01) acier(ctx, [[X(xg), ya], [X(xg), Y(ys)]], 4.5, dk); if (lin) acier(ctx, [[X(0), ya], [X(0), Y(C)]], 4.5, dk); if (!lin && A > 0) acier(ctx, [L[0], L[120]], 4.5, dk); if (L.length > 1) acier(ctx, L, bw, dk); ctx.restore();
      D.raw(ctx, function(){ var g = D.lin(ctx, 0, Y0, 0, TB, dk ? [[0, "rgba(52,120,190,.50)"], [1, "rgba(24,62,110,.66)"]] : [[0, "rgba(120,194,236,.46)"], [1, "rgba(58,140,200,.58)"]]); ctx.fillStyle = g; D.rr(ctx, XL + 4, Y0, XR - XL - 8, TB - Y0 - 4, 6); ctx.fill(); ctx.strokeStyle = dk ? "#9fd0ff" : "#3a8cc8"; ctx.lineWidth = 2.4; ctx.beginPath(); for (i = 0; i <= 60; i++){ var q = XL + 4 + (XR - XL - 8) * i / 60; ctx[i ? "lineTo" : "moveTo"](q, Y0 + Math.sin(q * 0.07 + T0 * 2) * 0.8); } ctx.stroke();
        /* rides au contact */
        sol.forEach(function(z){ [0, 0.5].forEach(function(o){ var u = (T0 * 0.55 + o) % 1; ctx.strokeStyle = dk ? "rgba(190,225,255," + 0.6 * (1 - u) + ")" : "rgba(30,110,170," + 0.55 * (1 - u) + ")"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(X(z), Y0, 8 + 24 * u, (8 + 24 * u) * 0.24, 0, 0, 6.2832); ctx.stroke(); }); });
        D.rr(ctx, XL, TT, XR - XL, TB - TT, 9); ctx.strokeStyle = dk ? "rgba(190,215,245,.65)" : "rgba(70,100,135,.60)"; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = dk ? "rgba(255,255,255,.10)" : "rgba(255,255,255,.55)"; D.rr(ctx, XL + 9, TT + 10, 5, TB - TT - 24, 2.5); ctx.fill(); });
      D.T(ctx, "axe des x", xs < 0 ? XR - 14 : XL + 22, A < 0 ? Y0 + 16 : TT + 15, {s:12.5, w:700, c:BL, a:xs < 0 ? "right" : "left"});
      /* c : hauteur du fil en x = 0 */
      var yc0 = Y(C), cv = !lin && (A > 0 ? C <= hi + 0.01 : C >= lo - 0.01) && Math.abs(C) * U > 16 && yc0 > 96 && yc0 < TB - 8; var sc = (xs >= 0 ? 1 : -1) * (A * C < 0 ? 1 : -1); var tc = "c = " + nz(cr), pl = A * C >= 0 || sol.length < 2 || Math.abs(sol[sc > 0 ? 1 : 0]) * U > D.tw(ctx, tc, 16.5, 800) + 26; if (cv){ D.arrow(ctx, X(0), Y0, X(0), yc0, D.ORANGE, 2.6, 9); if (pl || tr) D.T(ctx, tr ? "c" : "c = " + nz(cr), X(0) + sc * 10, (Y0 + yc0) / 2 + (A * C < 0 ? (C < 0 ? -6 : 6) : 0), {s:mob ? 15 : 16.5, w:800, c:OR, a:sc < 0 ? "right" : "left", halo:dk ? "#16304f" : "rgba(255,255,255,.8)"}); }
      /* solutions : du contact à la règle */
      if (sol.length){ sol.forEach(function(z, i){ var x = X(z); if (ok) D.line(ctx, [[x, Y0 + 8], [x, TB + 5]], VE, 1.8, [5, 4]); D.raw(ctx, function(){ D.disc(ctx, x, Y0, 8, "#ffffff"); D.disc(ctx, x, Y0, 5.8, dk ? "#35c79a" : VE); }); });
        if (ok) sol.forEach(function(z, i){ var x = X(z), s = sol.length < 2 ? (x > X0 ? -1 : 1) : i ? 1 : -1, tx = (sol.length < 2 ? "x" : i ? "x_{2}" : "x_{1}") + (ex(z) ? " ≈ " : " = ") + nz(z); var tw = D.tagW(ctx, tx, 14); D.tag(ctx, tx, D.clamp(x + s * (14 + tw / 2), XL + 6 + tw / 2, XR - 6 - tw / 2), A < 0 ? Y0 - 18 : Y0 + 24 + (sol.length > 1 && X(sol[1]) - X(sol[0]) < 30 && i ? 26 : 0), {s:14, c:VE}); }); }
      /* chariot et poignée */
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; D.rr(ctx, xc - 15, ya - 13, 30, 26, 6); ctx.fillStyle = dk ? "#4d6a93" : "#45597a"; ctx.fill(); ctx.restore(); D.disc(ctx, xc, ya, 9.5, "#ffffff"); D.disc(ctx, xc, ya, 7, D.ORANGE); }); G.po = [xc, ya]; if (!on && !vu) D.appel(ctx, xc, ya, 13, D.ORANGE, T0); if (!on || tr){ if (ya > 134) D.arrow(ctx, xc, ya - 18, xc, ya - 33, D.ORANGE, 2.6, 8); if (ya < 410) D.arrow(ctx, xc, ya + 18, xc, ya + 33, D.ORANGE, 2.6, 8); }
      /* l'équation, au-dessus du fil : c en orange, comme sa flèche */
      if (!on || t >= 3.1){ var ab = poly(A, B, 0), pc = tr ? "c" : nz(Math.abs(cr)), eqs = A || B ? [[ab]].concat(tr || cr ? [[(!tr && cr < 0 ? " − " : " + ") + pc, OR]] : []) : [[(!tr && cr < 0 ? "−" : "") + pc, OR]]; eqs.push([" = 0"]); D.seg(ctx, eqs, 20, 110, mob ? 21 : 24, "left", 900); }
      /* carte : calcul de Δ et jauge */
      var yk = 492, x0 = 12, w0 = W - 24; D.card(ctx, x0, yk, w0, H - yk - 10); var de = nz(d), cq = on && t < 3.1; if (lin) D.fit(ctx, ["Δ n'a pas de sens ici : il faut a ≠ 0", "il faut a ≠ 0"], x0 + 16, yk + 21, w0 - 32, {s:16, w:800, c:MU, a:"left"});
      else D.fit(ctx, cq || tr ? "Δ = b² − 4ac = ?" : ["Δ = b² − 4ac = " + pa(B) + "² − 4 × " + pa(A) + " × " + pa(cr) + " = " + de, "Δ = " + pa(B) + "² − 4 × " + pa(A) + " × " + pa(cr) + " = " + de], x0 + 16, yk + 21, w0 - 32, {s:mob ? 16 : 19, w:800, c:D.INK, a:"left"});
      var gL = x0 + 20, gR = x0 + w0 - 20, gm = (gL + gR) / 2, yg = yk + 70, DM = 24, gx = function(z){ return gm + D.clamp(z / DM, -1, 1) * (gR - gL) / 2; }; D.raw(ctx, function(){ ctx.save(); D.rr(ctx, gL - 8, yg - 9, gR - gL + 16, 18, 9); ctx.clip(); ctx.fillStyle = dk ? "#4a2630" : "#f7dcd9"; ctx.fillRect(gL - 8, yg - 9, gm - gL + 8, 18); ctx.fillStyle = dk ? "#1a4d40" : "#cdebdf"; ctx.fillRect(gm, yg - 9, gR - gm + 8, 18); ctx.restore(); });
      var s0 = mob ? 14 : 15.5, mq = !lin && !cq; [[(gL + gm) / 2, mob ? "aucune" : "aucune solution", RO, d < 0], [gm, "une", D.INK, d === 0], [(gR + gm) / 2, mob ? "deux" : "deux solutions", VE, d > 0]].forEach(function(z){ ctx.save(); ctx.globalAlpha *= mq && z[3] ? 1 : 0.5; D.T(ctx, z[1], z[0], yg - 23, {s:s0, w:800, c:z[2]}); ctx.restore(); }); D.line(ctx, [[gm, yg - 13], [gm, yg + 13]], D.INK, 3);
      [-20, -10, 0, 10, 20].forEach(function(z){ D.line(ctx, [[gx(z), yg + 11], [gx(z), yg + 15]], MU, 1.3); D.T(ctx, nz(z), gx(z), yg + 25, {s:13, w:700, c:z ? MU : D.INK}); }); D.T(ctx, "Δ", gR + 4, yg + 25, {s:15, w:900, c:D.INK});
      if (mq){ var xg2 = gx(d), co = d > 0 ? VE : d === 0 ? D.INK : RO; D.raw(ctx, function(){ D.disc(ctx, xg2, yg, 12, "#ffffff"); D.disc(ctx, xg2, yg, 9, D.nt(ctx, co)); }); }
      V.end();
      var eqt = (cq || tr ? poly(A, B, 0) + " + c" : poly(A, B, cr)) + " = 0"; ro.set(0, eqt); ro.set(1, lin ? "—" : cq || tr ? "?" : de); ro.set(2, lin ? "—" : cq || tr ? "?" : d > 0 ? "2 (Δ > 0)" : d === 0 ? "1, double (Δ = 0)" : "0 (Δ < 0)"); ro.set(3, cq || tr ? "?" : lin ? (B ? "x = " + no[0] + " (1er degré)" : C ? "aucune" : "tout réel") : d > 0 ? no[0] + " et " + no[1] : d === 0 ? "x = " + no[0] : "aucune dans ℝ");
      nt(lin ? "Pour a = 0, on n'a plus une équation du second degré : bx + c = 0." : on ? "Le fil a la forme de y = x² − 2x + c ; la surface de l'eau est l'axe des x." : d > 0 ? "Δ > 0 : les abscisses des deux points de contact sont les solutions, symétriques par rapport au sommet (x = " + nz(xs) + ")." : d === 0 ? "Δ = 0 : la parabole touche l'axe des x en son sommet, x = " + nz(xs) + "." : "Δ < 0 : " + (A > 0 ? "le sommet reste au-dessus de l'axe des x." : "le sommet reste sous l'axe des x."), lin ? "warn" : ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 m4-c04-delta> */

/* ---------- balayage de formule ---------- */
/* <v8 m4-c04-formule> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la formule se lit sur la courbe ; vert = le milieu −b/(2a), orange = l'écart √Δ/(2a), rouge = les solutions */
var M = D.M, H = 620;
var z2 = function(v){ return D.nz(Math.abs(v) < 5e-9 ? 0 : v, 2); }, par = function(v){ return v < 0 ? "(" + z2(v) + ")" : z2(v); }, sg = function(v){ return D.sg(v, 2); }, ap = function(v){ return sg(v).replace(" = ", "").replace(" ≈ ", "≈ ") + z2(v); };
SFA.sim({
  id:"m4-c04-formule", ch:"c04", tag:"Méthode",
  titre:"La formule pas à pas, avec tes valeurs",
  resume:"On remplace a, b et c, puis tout se lit sur la courbe : un milieu, un écart de chaque côté, deux solutions.",
  but:"Glisse le point bleu de la courbe (c) ou le point vert du milieu (b), ou règle a, b et c. Lis les étapes sous la figure : Δ, puis √Δ, puis les deux solutions et leur vérification.",
  aRetenir:"x = (−b ± √Δ) / (2a) avec Δ = b² − 4ac. On calcule Δ d'abord, puis √Δ, puis les deux solutions. Sur la courbe, −b/(2a) est le milieu des deux solutions, et √Δ/(2|a|) l'écart entre ce milieu et chacune. On vérifie toujours en remplaçant dans l'équation.",
  piege:"Le dénominateur est 2a pour TOUT le numérateur, pas seulement pour √Δ. Et −b change le signe de b : si b = −3, alors −b = 3.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 19.6, T0 = 0, G = {}, drag = null, wake = 5, vx = 4, vy = 8;
    var a = k.slider("a", -4, 4, 1, 2, "", stop), b = k.slider("b", -9, 9, 1, -3, "", stop), cc = k.slider("c", -9, 9, 1, -5, "", stop);
    var demo = D.demo(k, function(){ depart(); }), ro = k.readouts(["Δ = b² − 4ac", "Milieu −b/(2a)", "Écart √Δ/(2|a|)", "Solutions"]), nt = D.note(k);
    function depart(){ a.set(2); b.set(-3); cc.set(-5); vx = 4; vy = 8; }
    function stop(){ demo.stop(); wake = 3; }
    var TI = [[0, "Où la courbe coupe-t-elle l'axe ?", ""],
      [3.2, "On remplace *a*, *b* et *c*", ""],
      [5.8, [["Sous la racine : "], ["49", "OR"]], "9 + 40 = 49"],
      [8.2, [["Le milieu : "], ["0,75", "VE"]], "3 ÷ 4"],
      [10.8, [["L'écart : "], ["1,75", "OR"]], "7 ÷ 4, de chaque côté"],
      [13.4, [["Elle coupe l'axe en "], ["−1", "RO"], [" et "], ["2,5", "RO"]], ["le milieu, moins l'écart puis plus l'écart"]]];
    /* ---- gestes : c sur l'axe vertical, le milieu sur l'axe horizontal ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null, bd = 26; if (!A) return; wake = 4;
      (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best === "c" ? "ns-resize" : best ? "ew-resize" : "default"; return; }
      if (type === "down" && best){ stop(); drag = best; G.D = {x:vx, y:vy}; }
      if (type === "drag" && drag){ if (drag === "c") cc.set(D.clamp(Math.round(A.iy(p.y)), -9, 9)); else if (+a.value) b.set(D.clamp(Math.round(-2 * a.value * A.ix(p.x)), -9, 9)); }
      if (type === "up") drag = null; render(); });
    function trinome(A, B, C){ var s = "", f = 1; [[A, "*x*^{2}"], [B, "*x*"], [C, ""]].forEach(function(t){ var m = Math.abs(t[0]); if (!m) return; s += (f ? (t[0] < 0 ? "−" : "") : (t[0] < 0 ? " − " : " + ")) + (t[1] && m === 1 ? "" : z2(m)) + t[1]; f = 0; }); return s || "0"; }
    function nu(s){ return s.replace(/\*/g, "").replace("^{2}", "²"); }
    /* fenêtre du graphique : assez large pour les solutions et le sommet, glisse doucement d'une échelle à l'autre */
    function cadre(dt){ var A = +a.value, B = +b.value, C = +cc.value, mx = 0, my = Math.abs(C), dl = B * B - 4 * A * C; if (A){ mx = Math.abs(B / (2 * A)) + (dl > 0 ? Math.sqrt(dl) / (2 * Math.abs(A)) : 0); my = Math.max(my, Math.abs(C - B * B / (4 * A))); } else if (B) mx = Math.abs(C / B);
      var tx = [4, 6, 8, 12].filter(function(z){ return z >= mx + 0.7; })[0] || 12, ty = [8, 12, 20, 32].filter(function(z){ return z >= my * 1.12 + 0.6; })[0] || 32, u = Math.min(1, dt * 7); if (drag === "b") tx = Math.max(tx, G.D.x > 8 ? 12 : G.D.x > 6 ? 8 : G.D.x > 4 ? 6 : 4); vx += (tx - vx) * u; vy += (ty - vy) * u; if (Math.abs(tx - vx) < 0.01) vx = tx; if (Math.abs(ty - vy) < 0.02) vy = ty; G.tx = tx; G.ty = ty; }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = on ? demo.t : 99, h = D.titre(t, TI), mob = W < 420, A = +a.value, B = +b.value, C = +cc.value, nul = !A, dl = B * B - 4 * A * C, r = dl > 0 ? Math.sqrt(dl) : 0, s = nul ? 0 : -B / (2 * A), e = nul ? 0 : r / (2 * Math.abs(A)), x1 = nul ? 0 : (-B - r) / (2 * A), x2 = nul ? 0 : (-B + r) / (2 * A), ys = C - (nul ? 0 : B * B / (4 * A)), fn = function(x){ return A * x * x + B * x + C; }, up = A > 0, e1 = Math.round(r) === r;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.25) : 1);
      else if (nul) M.head(ctx, W, B ? "*a* = 0 : une droite" : "*a* = 0 et *b* = 0", "ce n'est plus une équation du second degré");
      else if (dl < 0) M.head(ctx, W, [["Aucun point sur l'axe", "RO"]], "Δ = " + z2(dl) + " : pas de racine carrée d'un nombre négatif");
      else if (!dl) M.head(ctx, W, [["Un seul point : "], [z2(s), "RO"]], "Δ = 0 : l'écart est nul, la courbe touche l'axe");
      else M.head(ctx, W, [["Elle coupe l'axe en "], [ap(Math.min(x1, x2)), "RO"], [" et "], [ap(Math.max(x1, x2)), "RO"]], "milieu" + sg(s).replace(" = ", " ") + z2(s) + ", écart" + sg(e).replace(" = ", " ") + z2(e));
      /* l'équation, puis la formule qui se remplit : toujours au même endroit */
      var f1 = mob ? 24 : 27, f2 = mob ? 30 : 35, mx = W - 36, va = t >= 3.9, vb = t >= 4.4, vc = t >= 4.9, L, m2 = z2(2 * A), nb = z2(-B);
      M.eq(ctx, [trinome(A, B, C) + " = 0"], W / 2, 101, {s:f1, mx:mx});
      if (nul) L = B ? [["*x* = "], {f:[["−*c*"], ["*b*"]]}, " = ", {f:[[z2(-C)], [z2(B)]]}, [(B ? sg(-C / B) : "") + z2(-C / B), "RO"]] : ["pas de *x* dans l'équation"];
      else if (on && t < 5.8) L = ["*x* = ", {f:[[[vb ? "−" + par(B) : "−*b*", "VE"], " ± ", {q:[vb ? par(B) + "^{2}" : "*b*^{2}", " − 4", va ? " × " + par(A) : "*a*", vc ? " × " + par(C) : "*c*"], c:"OR"}], [va ? "2 × " + par(A) : "2*a*"]]}];
      else if (on && t < 8.2) L = ["*x* = ", {f:[[[nb, "VE"], " ± ", {q:[z2(dl)], c:"OR"}], [m2]]}];
      else if (on && t < 10.8) L = ["*x* = ", {f:[[nb], [m2]], c:"VE"}, " ± ", {f:[[{q:[z2(dl)]}], [m2]], c:"OR"}];
      else if (dl < 0) L = ["*x* = ", {f:[[[nb, "VE"], " ± ", {q:[z2(dl)], c:"RO"}], [m2]]}];
      else L = ["*x* = ", {f:[[[nb, "VE"], " ± ", {q:[z2(dl)], c:"OR"}], [m2]]}, (Math.abs(s * 100 - Math.round(s * 100)) < 1e-7 && Math.abs(e * 100 - Math.round(e * 100)) < 1e-7 ? " = " : " ≈ "), [z2(s), "VE"], " ± ", [z2(e), "OR"]];
      M.eq(ctx, L, W / 2, 161, {s:f2, mx:mx});
      var fini = t >= 13.4, L3 = nul ? null : dl < 0 ? [["pas de solution réelle", "RO"]] : !fini ? [["*x*_{1} = ?      *x*_{2} = ?", "GR"]] : !dl ? [["*x*_{1} = *x*_{2}" + sg(s) + z2(s), "RO"]] : [["*x*_{1}" + sg(x1) + z2(x1) + "      *x*_{2}" + sg(x2) + z2(x2), "RO"]];
      if (L3) M.eq(ctx, L3, W / 2, 218, {s:mob ? 22 : 24, mx:mx});
      /* graphique : l'axe des x et la courbe */
      var w2 = Math.min(W / 2 - 26, 262), st = vx > 9 ? 4 : vx > 4.5 ? 2 : 1, yq = vy > 24 ? 16 : vy > 14 ? 10 : vy > 9 ? 6 : 4, xt = [], j, lb = [], ax0 = function(x){ return W / 2 + x / vx * w2; };
      if (!nul && dl >= 0) (dl ? [[Math.min(x1, x2), -1], [Math.max(x1, x2), 1]] : [[s, 1]]).forEach(function(q){ var tx = fini ? z2(q[0]) : "?", ww = M.w(ctx, tx, 19) / 2, X = ax0(q[0]) + q[1] * (ww + 9); X = D.clamp(X, 20 + ww, W - 24 - ww); lb.push([tx, X, ww]); });
      for (j = -12; j <= 12; j += st) if (j && Math.abs(j) < vx - 0.15){ var xx = ax0(j), ok = !lb.some(function(l){ return Math.abs(l[1] - xx) < l[2] + 13; }) && (nul || t < 8.2 || Math.abs(xx - ax0(s)) > (on ? 6 : 15)) && !(dl >= 0 && !nul && [x1, x2].some(function(z){ return Math.abs(ax0(z) - xx) < 11; })); xt.push([j, ok ? D.fx(j, 0) : null]); }
      var P = G.A = M.axes(ctx, {L:W / 2 - w2, R:W / 2 + w2, T:262, B:H - 52, x0:-vx, x1:vx, y0:-vy, y1:vy, xt:xt, yt:[-yq, yq].map(function(z){ var i, x, d = 99, py = function(v){ return v / vy * (H - 52 - 262) / 2; }; for (i = 0; i <= 8; i++){ x = -(8 + 3 * i) / w2 * vx; d = Math.min(d, Math.abs(py(fn(x) - z))); if (i && (fn(x) - z) * (fn(x + 3 / w2 * vx) - z) < 0) d = 0; } return [z, d < 13 || Math.abs(py(C - z)) < 16 ? null : D.fx(z, 0)]; }), nx:"*x*", ny:"*y*", nxb:!up}), Y0 = P.Y(0), Xs = P.X(s), Xe = P.X(s + e) - Xs; G.h = [];
      M.courbe(ctx, fn, P, -vx, vx, "BL", 3.2);
      /* le milieu */
      if (!nul && t >= 8.2){ ctx.save(); ctx.globalAlpha *= on ? D.u(t, 8.2, 8.45) : 1; M.line(ctx, [[Xs, P.T], [Xs, P.B]], "VE", 1.5, [6, 5]); var tl = "milieu" + sg(s).replace(" = ", " ") + z2(s), gd = s >= 0 ? 1 : -1, yl = up ? P.B - 4 : P.T + 6; M.T(ctx, tl, Xs + gd * 9, yl, {s:gd < 0 && Xs - 9 - M.w(ctx, tl, 17) < 18 ? 14.5 : 17, c:"VE", a:gd > 0 ? "left" : "right"}); ctx.restore(); }
      /* l'écart, de chaque côté */
      if (!nul && dl > 0 && t >= 10.8){ var we = M.w(ctx, z2(e), 17) / 2, place = function(d){ var L = [0.5, 0.62, 0.38, 0.70, 0.745, 0.30, 0.25, 0.5], i; for (i = 0; i < 8; i++) if (Math.abs(Xs + d * Xe * L[i] - P.X(0)) > we + 2.5) return L[i]; return 0.5; }, g = on ? D.ease(D.u(t, 10.8, 11.5)) : 1, ya = Y0 + (up ? -27 : 42); [-1, 1].forEach(function(d){ M.fl(ctx, Xs, ya, Xs + d * Xe * g, ya, "OR", 2.6, 10); if (g > 0.98) M.line(ctx, [[Xs + d * Xe, ya + (up ? 6 : -6)], [Xs + d * Xe, Y0]], "OR", 1.2, [3, 3]); if (Xe > 34) M.T(ctx, z2(e), Xs + d * Xe * place(d), ya + (up ? -14 : 15), {s:17, c:"OR", a:"center"}); }); }
      /* passages sur l'axe */
      if (!nul && dl >= 0) (dl ? [x1, x2] : [s]).forEach(function(x, i){ var X = P.X(x); if (fini) M.pt(ctx, X, Y0, "RO", 7); else M.poi(ctx, X, Y0, "RO", 7, t < 8.2 ? T0 : null); });
      lb.forEach(function(l){ M.T(ctx, l[0], l[1], Y0 + (up ? 20 : -19), {s:fini ? 19 : 23, c:"RO", a:"center", st:"b"}); });
      if (nul && B && Math.abs(C / B) < vx) M.pt(ctx, P.X(-C / B), Y0, "RO", 7);
      /* un point parcourt la courbe (démo) */
      if (on && (t < 8.2 || t > 14)){ var ht = Math.sqrt((vy * 0.94 - ys) / A), u = ((t > 14 ? t - 14 : t) / 3.6) % 2, xb = s - ht + 2 * ht * D.ease(u > 1 ? 2 - u : u), yb = fn(xb); M.pt(ctx, P.X(xb), P.Y(yb), "BL", 6.5); }
      /* poignées */
      if (!on){ M.poi(ctx, P.X(0), P.Y(C), "BL", 8.5, T0); G.h.push(["c", P.X(0), P.Y(C)]); if (!nul && Math.abs(s) < vx){ var cl = Math.abs(Xs - P.X(0)) < 20 && Math.abs(P.Y(C) - Y0) < 20; if (!cl){ M.poi(ctx, Xs, Y0, "VE", 8); G.h.push(["b", Xs, Y0]); } } }
      M.leg(ctx, W, H - 20, [["milieu −*b*/(2*a*)", "VE"], ["écart √Δ/(2|*a*|)", "OR"], ["solutions", "RO"]], mob ? 14 : 16); V.end();
      /* cases et étapes : « ? » tant que la démo ne les a pas données */
      var q = function(t0, v){ return t >= t0 ? v : "?"; };
      ro.set(0, q(5.8, z2(dl))); ro.set(1, nul ? "aucun (a = 0)" : q(8.2, ap(s))); ro.set(2, nul || dl < 0 ? "aucun" : q(10.8, ap(e))); ro.set(3, nul ? (B ? ap(-C / B) : C ? "aucune" : "tout ℝ") : dl < 0 ? "aucune" : q(13.4, !dl ? ap(s) + " (double)" : ap(x1) + " et " + ap(x2)));
      if (on) nt("Exemple : " + nu(trinome(A, B, C)) + " = 0, donc a = 2, b = −3 et c = −5."); else if (nul) nt("a = 0 n'est pas permis pour une équation du second degré. Choisis a ≠ 0.", "warn");
      else { var n = "<b>1.</b> Δ = " + par(B) + "² − 4 × " + par(A) + " × " + par(C) + " = " + z2(B * B) + " − " + par(4 * A * C) + " = <b>" + z2(dl) + "</b><br>";
        if (dl < 0) n += "<b>2.</b> Δ &lt; 0 : pas de racine carrée, donc <b>aucune solution réelle</b>.";
        else if (!dl) n += "<b>2.</b> Δ = 0 : x = −b/(2a) = " + nb + "/" + par(2 * A) + sg(s) + "<b>" + z2(s) + "</b> (solution double).";
        else { n += "<b>2.</b> √Δ" + sg(r) + z2(r) + "<br><b>3.</b> x₁ = (" + nb + " − " + z2(r) + ")/" + par(2 * A) + (e1 ? sg(x1) : " ≈ ") + "<b>" + z2(x1) + "</b><br><b>4.</b> x₂ = (" + nb + " + " + z2(r) + ")/" + par(2 * A) + (e1 ? sg(x2) : " ≈ ") + "<b>" + z2(x2) + "</b><br>";
          var t1 = A * x1 * x1, t2 = B * x1, ex = [t1, t2, x1].every(function(z){ return Math.abs(z * 100 - Math.round(z * 100)) < 1e-7; }); n += "Vérification avec x₁ : a·x₁² + b·x₁ + c " + (ex ? "= " : "≈ ") + z2(t1) + " + " + par(t2) + " + " + par(C) + (Math.abs(+t1.toFixed(2) + +t2.toFixed(2) + C) < 0.004 && ex ? " = 0." : " ≈ 0."); }
        nt(n, dl > 0 ? "ok" : "warn"); } }
    k.draw(function(){ wake = Math.max(wake, 2); cadre(0); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; cadre(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; render(); } else if ((wake -= dt) > 0 || drag || vx !== G.tx || vy !== G.ty) render(); }).play(); depart(); render();
  }
});
})();
/* </v8 m4-c04-formule> */

/* ---------- somme et produit ---------- */
SFA.sim({
  id:"m4-c04-somme-produit", ch:"c04", tag:"Manipuler",
  titre:"Somme et produit des racines",
  resume:"Place deux racines sur l'axe : la somme S, le produit P et l'équation x² − Sx + P = 0 en découlent.",
  but:"Déplace les racines r₁ et r₂ (curseurs ou en touchant l'axe). Vérifie que S = r₁ + r₂ = −b/a et P = r₁·r₂ = c/a. Défi : trouve deux nombres de somme 5 et de produit 6.",
  aRetenir:"Si r₁ et r₂ sont les racines de ax² + bx + c = 0 : r₁ + r₂ = −b/a et r₁ · r₂ = c/a. Inversement, x² − Sx + P = 0 admet les racines de somme S et de produit P.",
  piege:"La somme vaut −b/a (avec le signe moins) : pour x² − 7x + 10 = 0, S = +7 et P = +10, pas −7.",
  build:function(k,S){
    var c=k.canvas(0,{ratio:.72});
    var r1=k.slider("racine r₁",-6,6,0.5,-1,"");
    var r2=k.slider("racine r₂",-6,6,0.5,4,"");
    var am=k.seg("Coefficient a",[[1,"1"],[2,"2"],[-1,"−1"],[3,"3"]],1);
    var ro=k.readouts(["Somme S","Produit P","Équation (a)(x² − Sx + P) = 0"]);
    var nt=k.note("","");
    var ax=null, sel=0;
    c.pointer(function(t,p){ if(!ax)return; var x=Math.max(-6,Math.min(6,Math.round(ax.ix(p.x)*2)/2));
      if(t==="down"){ sel = Math.abs(x-r1.value)<=Math.abs(x-r2.value)?0:1; }
      if(t==="down"||t==="drag"){ (sel===0?r1:r2).set(x); k.redraw(); } });
    k.draw(function(){
      var R1=r1.value,R2=r2.value,A=Number(am.value), Ss=R1+R2, Pp=R1*R2;
      c.clear();
      ax=S.draw.axes(c,{x0:-8,x1:8,y0:-10,y1:20,xl:"x",yl:"y",stepX:2,stepY:5});
      S.draw.fn(c,ax,function(x){return A*(x-R1)*(x-R2);},P.acc,3);
      S.draw.dot(c,ax.X(R1),ax.Y(0),8,P.red); S.draw.dot(c,ax.X(R2),ax.Y(0),8,P.green);
      window.M4.lab(c,"r₁ = "+S.fmt(R1,1),ax.X(R1)-(R1<=R2?20:-20),ax.Y(0)+(A>0?18:-18),P.red,{size:11}); window.M4.lab(c,"r₂ = "+S.fmt(R2,1),ax.X(R2)+(R1<=R2?20:-20),ax.Y(0)+(A>0?18:-18),P.green,{size:11});
      ro.set(0,S.fmt(Ss,2)+" = −b/a = "+S.fmt(-(-A*Ss)/A,2)); ro.set(1,S.fmt(Pp,2)+" = c/a = "+S.fmt(A*Pp/A,2));
      ro.set(2,eq(A,-A*Ss,A*Pp));
      nt.set(Ss===5&&Pp===6?"Défi réussi : S = 5 et P = 6 donnent x² − 5x + 6 = 0, de racines 2 et 3.":"Défi : trouve deux nombres de somme 5 et de produit 6.",Ss===5&&Pp===6?"ok":"");
    });
  }
});

/* ---------- bicarrée ---------- */
/* <v8 m4-c04-bicarree> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : X = x² est l'aire d'un carré de côté |x| ; un point parcourt la parabole en X, deux points jumeaux parcourent la courbe en W à la même hauteur ; chaque X > 0 donne deux x, X = 0 en donne un, X négatif aucun */
var nz = function(v, d){ return D.nz(v, d == null ? 2 : d); }, sgn = function(v){ return v < 0 ? " − " : " + "; };
var poly = function(b, c, h, m){ var s = h; if (b) s += sgn(b) + (Math.abs(b) === 1 ? "" : nz(Math.abs(b), 1)) + m; if (c) s += sgn(c) + nz(Math.abs(c), 1); return s; };
SFA.sim({
  id: "m4-c04-bicarree", ch: "c04", tag: "Pour aller plus loin",
  titre: "Équation bicarrée : x⁴ + bx² + c = 0",
  resume: "On pose X = x², l'aire d'un carré : x⁴ − 5x² + 4 = 0 devient X² − 5X + 4 = 0, et chaque X > 0 donne deux solutions.",
  but: "Glisse le point sur la parabole (à gauche) ou un des deux points bleus (à droite) : le carré d'aire X grandit et les deux courbes restent à la même hauteur. Change b et c, puis compte les solutions : 0, 1, 2, 3 ou 4.",
  aRetenir: "On pose X = x² (donc X ≥ 0) et on résout X² + bX + c = 0. Chaque X > 0 donne deux solutions x = √X et x = −√X, X = 0 donne x = 0, et X < 0 est rejeté.",
  piege: "Ne t'arrête pas aux valeurs de X : il faut revenir à x, et rejeter les X négatifs. Une équation bicarrée peut avoir 0, 1, 2, 3 ou 4 solutions.",
  build: function(k, S){
    var VH = 608, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28, CX = D.OTX, CW = D.BLUE;
    var st = {b: -5, c: 4, X: 0, T: 0, wake: 5, drag: null, run: false}, SL = {};
    SL.b = k.slider("b", -10, 10, 1, -5, "", function(v){ stop(); st.b = v; viser(); }); SL.c = k.slider("c", -12, 12, 1, 4, "", function(v){ stop(); st.c = v; viser(); });
    k.button("Faire grandir le carré", function(){ stop(); st.X = 0; st.run = true; }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Équation en X", "Discriminant Δ", "Valeurs de X", "Solutions x"]), nt = D.note(k);
    function sync(){ ["b", "c"].forEach(function(q){ var v = Math.round(st[q]); if (SL[q].value !== v) SL[q].set(v); }); }
    function stop(){ if (demo.on){ st.b = Math.round(st.b); st.c = Math.round(st.c); sync(); borne(); } demo.stop(); st.run = false; }
    function pX(X){ return X * X + st.b * X + st.c; }
    function rac(y){ var d = st.b * st.b - 4 * (st.c - y); return d > 1e-7 ? [(-st.b - Math.sqrt(d)) / 2, (-st.b + Math.sqrt(d)) / 2] : d > -1e-7 ? [-st.b / 2] : []; }
    /* fenêtre : la parabole remplit le cadre de gauche, la courbe en W celui de droite, sur la même échelle verticale */
    function cadre(){ var y1 = Math.max(6, st.c + 3), y0 = -Math.max(3, 1.12 * (st.b * st.b / 4 - st.c) + 0.6), H = rac(y1), X1 = Math.max(4, H[1] + 0.3); return {y0: y0, y1: y1, X0: Math.min(-1.6, H[0] - 0.3), X1: X1, R: Math.sqrt(X1) + 0.32, lo: H[0], hi: H[1]}; }
    function borne(){ var F = cadre(); st.X = D.clamp(st.X, F.lo, F.hi); }
    /* après un réglage, le point se place sur la plus grande valeur de X qui donne des solutions */
    function viser(){ var L = rac(0).filter(function(r){ return r > -1e-9; }); st.X = L.length ? Math.max(0, L[L.length - 1]) : 1; borne(); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function cle(t, K, e){ for (var i = 1; i < K.length; i++) if (t < K[i][0]){ var u = D.u(t, K[i - 1][0], K[i][0]); return D.lerp(K[i - 1][1], K[i][1], e ? D.ease(u) : u); } return K[K.length - 1][1]; }
    function drive(t){ st.run = false; st.b = cle(t, [[14.1, -5], [16.2, -4], [19.1, -4], [21, -3]], 1); st.c = -16 - 4 * st.b; st.X = t < 14.1 ? cle(t, [[0.3, 0], [3.6, 1], [6.2, 1], [8.4, 4], [12.4, 4], [13.6, 1]], 1) : t < 24.2 ? st.c / 4 : cle(t, [[24.2, -1], [25.6, 4]], 1); sync(); }
    function titre(t){ return D.titre(t, [[0, "x^{4} − 5x^{2} + 4 = 0 ?", ["degré 4 : on cherche tous les x qui conviennent"]], [1.6, [["On pose ", D.INK], ["X = x^{2}", CX]], ["X est l'aire d'un carré de côté |x|, et x^{4} = X^{2}", "X : aire d'un carré de côté |x|"]], [3.7, [["X = 1 : x = 1 ou x = −1", D.GREEN]], ["les deux courbes passent par 0 en même temps"]],
      [6.2, "Le carré grandit encore", ["les deux points bleus s'écartent de 0"]], [8.4, [["X = 4 : x = 2 ou x = −2", D.GREEN]], ["une autre valeur de X, deux autres solutions"]], [10.6, [["4 solutions : −2, −1, 1 et 2", D.GREEN]], ["chaque X > 0 donne deux x opposés"]],
      [13.9, "Et si on change b et c ?", ["la petite valeur de X descend vers 0"]], [16.2, [["X = 0 : un seul x, x = 0", CX]], ["x^{4} − 4x^{2} = 0 a 3 solutions : −2, 0 et 2"]],
      [19.1, "Et si X devient négatif ?", ["la petite valeur de X passe sous 0"]], [21, [["X = −1 est rejeté", D.RED]], ["un carré n'a jamais une aire négative"]], [24.2, [["2 solutions : −2 et 2", D.GREEN]], ["pour x^{4} − 3x^{2} − 4 = 0, seul X = 4 donne des x", "seul X = 4 donne des x"]]]); }
    /* ---- gestes : à gauche on glisse X, à droite on glisse x ---- */
    c.pointer(function(type, e){ var p = V.pt(e), z = null, a = G.a, w = G.w; if (!a) return; if (p.y > a.T - 14 && p.y < a.B + 20) z = p.x > a.L - 12 && p.x < a.R + 6 ? "X" : p.x > w.L - 6 && p.x < w.R + 12 ? "x" : null;
      if (type === "move"){ c.cv.style.cursor = z ? "ew-resize" : "default"; return; } if (type === "down" && z){ stop(); st.drag = z; } if (type === "up"){ st.drag = null; k.redraw(); return; } if (!st.drag) return;
      var F = cadre(), x = w.ix(p.x), v = st.drag === "X" ? a.ix(p.x) : x * x, q = Math.round(v * 10) / 10, tol = st.drag === "X" ? 0.13 : 0.24; rac(0).concat([0]).forEach(function(r){ if (Math.abs(r - v) < tol * Math.max(1, (F.X1 - F.X0) / 7.5)) q = r; }); st.X = D.clamp(q, F.lo, F.hi); k.redraw(); });
    function croix(ctx, x, y, r, col){ D.line(ctx, [[x - r, y - r], [x + r, y + r]], col, 3); D.line(ctx, [[x - r, y + r], [x + r, y - r]], col, 3); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, B = Math.round(st.b * 10) / 10 || 0, C = Math.round(st.c * 10) / 10 || 0, F = cadre(), R = rac(0).map(function(r){ return Math.abs(r) < 1e-6 ? 0 : r; }), X = st.X, Xd = Math.round(X * 10) / 10 || 0, i, morph = on && (t > 14.1 && t < 16.2 || t > 19.1 && t < 21);
      R.forEach(function(r){ if (Math.abs(r - X) < 0.004) Xd = r; }); var y = pX(X), zero = R.some(function(r){ return Math.abs(r - X) < 0.004; }), neg = X < -1e-9, xs = []; R.forEach(function(r){ if (r > 0) xs.push(-Math.sqrt(r), Math.sqrt(r)); else if (r === 0) xs.push(0); }); xs.sort(function(p, q){ return p - q; });
      var n = xs.length, ap = xs.some(function(v){ return D.sg(v, 2) === " ≈ "; }), ls = xs.map(function(v){ return nz(v); }), lst = n > 1 ? ls.slice(0, -1).join(", ").replace(/, /g, ap ? " ; " : ", ") + " et " + ls[n - 1] : ls[0], rej = R.filter(function(r){ return r < 0; });
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, n ? [[n + " solution" + (n > 1 ? "s" : "") + " : " + (ap && n > 2 ? "≈ ± " + nz(xs[n - 1]) + (n === 4 ? " et ± " + nz(xs[2]) : " et 0") : (ap && n === 2 ? "≈ ± " + nz(xs[1]) : lst)), D.GREEN]] : [["Aucune solution", D.RED]],
        !R.length ? ["Δ < 0 : aucune valeur de X, la parabole ne touche pas l'axe", "Δ < 0 : aucune valeur de X"] : rej.length === R.length ? ["les valeurs de X sont négatives : toutes rejetées", "toutes les valeurs de X sont négatives"] : rej.length ? [(D.sg(rej[0], 2) === " ≈ " ? "X ≈ " : "X = ") + nz(rej[0]) + " est rejeté : un carré n'est jamais négatif", "X négatif rejeté : x^{2} n'est jamais négatif"] : [ap ? "valeurs arrondies à 0,01 près, deux x par valeur de X" : R[0] === 0 && R.length === 1 ? "X = 0 ne donne qu'un seul x" : R[0] === 0 ? "X = 0 donne un seul x, l'autre valeur de X en donne deux" : "chaque X > 0 donne deux x opposés", ap ? "valeurs arrondies à 0,01 près" : "deux x par X positif, un seul pour X = 0"]);
      /* ---- les deux graphiques, même échelle verticale ---- */
      var y0 = 90, hs = 334, T = y0 + 48, Bt = y0 + hs - 32, m = Math.round(W * 0.455), pyy = D.nice((F.y1 - F.y0) / 6), a, w, xt = [], yt = [], xt2 = []; D.card(ctx, 10, y0, W - 20, hs);
      function gr(lo, hi, pas){ var o = []; for (var v = Math.ceil(lo / pas - 1e-9) * pas; v <= hi + 1e-9; v += pas) o.push(Math.round(v * 100) / 100 || 0); return o; }
      function repere(L, Rr, x0, x1, px){ var q = {L: L, R: Rr, T: T, B: Bt}; q.X = function(v){ return L + (v - x0) / (x1 - x0) * (Rr - L); }; q.Y = function(v){ return Bt - (v - F.y0) / (F.y1 - F.y0) * (Bt - T); }; q.ix = function(p){ return x0 + (p - L) / (Rr - L) * (x1 - x0); };
        D.raw(ctx, function(){ var g = dk ? "rgba(130,160,210,.15)" : "rgba(19,35,58,.075)"; gr(x0, x1, px).forEach(function(v){ D.line(ctx, [[q.X(v), T], [q.X(v), Bt]], g, 1); }); gr(F.y0, F.y1, pyy).forEach(function(v){ D.line(ctx, [[L, q.Y(v)], [Rr, q.Y(v)]], g, 1); }); }); return q; }
      var pas = Math.max(1, D.nice((F.X1 - F.X0) / (mob ? 5 : 7))); a = G.a = repere(mob ? 42 : 50, m, F.X0, F.X1, pas); w = G.w = repere(m + (mob ? 16 : 24), W - 24, -F.R, F.R, 1);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(240,120,105,.13)" : "rgba(200,55,45,.075)"; ctx.fillRect(a.L, T, a.X(0) - a.L, Bt - T); });
      [[a, pas, "X"], [w, 1, "x"]].forEach(function(z){ var q = z[0]; D.arrow(ctx, q.L, q.Y(0), q.R + 8, q.Y(0), D.INK, 1.6, 8); D.arrow(ctx, q.X(0), Bt, q.X(0), T - 8, D.INK, 1.6, 8); });
      gr(F.X0, F.X1, pas).forEach(function(v){ D.T(ctx, nz(v), a.X(v), Bt + 13, {s: 12.4, w: 700, c: D.MUT}); }); gr(-F.R, F.R, 1).forEach(function(v){ D.T(ctx, nz(v), w.X(v), Bt + 13, {s: 12.4, w: 700, c: D.MUT}); }); gr(F.y0, F.y1, pyy).forEach(function(v){ D.T(ctx, nz(v), a.L - 6, a.Y(v), {s: 12.4, w: 700, c: D.MUT, a: "right"}); });
      D.T(ctx, poly(B, C, "X^{2}", "X"), a.L - 18, y0 + 19, {s: mob ? 14.5 : 17, w: 800, c: CX, a: "left"}); D.T(ctx, poly(B, C, "x^{4}", "x^{2}"), W - 24, y0 + 19, {s: mob ? 14.5 : 17, w: 800, c: CW, a: "right"});
      /* courbes */
      function courbe(q, fn, x0, x1, col, lw, al){ if (x1 - x0 < 1e-6) return; ctx.save(); ctx.beginPath(); ctx.rect(q.L - 1, T - 3, q.R - q.L + 2, Bt - T + 6); ctx.clip(); ctx.globalAlpha = al; var P = []; for (i = 0; i <= 160; i++){ var v = x0 + (x1 - x0) * i / 160; P.push([q.X(v), q.Y(Math.min(fn(v), F.y1 * 3 + 20))]); } D.line(ctx, P, col, lw); ctx.restore(); }
      var fW = function(v){ return pX(v * v); }, rx = Math.sqrt(Math.max(0, X)), tr = on && t < 8.5; courbe(a, pX, F.X0, F.X1, CX, 3, tr ? 0.3 : 1); courbe(w, fW, -F.R, F.R, CW, 3, tr ? 0.3 : 1); if (tr){ courbe(a, pX, 0, X, CX, 4, 1); courbe(w, fW, -rx, rx, CW, 4, 1); }
      D.T(ctx, "X", a.R + 1, a.Y(0) - 14, {s: 15, w: 800, c: CX, halo: true}); D.T(ctx, "x", w.R + 1, w.Y(0) - 14, {s: 15, w: 800, c: CW, halo: true}); if (a.X(0) - a.L > (mob ? 54 : 60)) D.T(ctx, "X < 0", (a.L + a.X(0)) / 2, Bt - 12, {s: 13, w: 800, c: D.RED});
      /* solutions déjà trouvées */
      function vu(r){ return !on || t > 13.9 ? !morph : r < 2 ? t >= 3.7 : t >= 8.4; }
      R.forEach(function(r, j){ if (!vu(r)) return; var px = a.X(r), py = a.Y(0), bad = r < 0, col = bad ? D.RED : D.GREEN; if (bad) croix(ctx, px, py, 5.5, col); else { D.raw(ctx, function(){ D.disc(ctx, px, py, 8, dk ? D.N.card : "#ffffff"); }); D.disc(ctx, px, py, 5.8, col); } var g = j === 0 && R.length === 2, tw = D.tw(ctx, nz(r), 14.5, 800); D.T(ctx, nz(r), D.clamp(R.length === 1 ? px - tw / 2 : g ? px - 7 - tw : px + 7, 16, m + 4 - tw), py + 18, {s: 14.5, w: 800, c: col, a: "left", halo: true}); });
      xs.forEach(function(v, j){ if (!vu(v * v)) return; var px = w.X(v), py = w.Y(0), s = v < 0 ? -1 : 1, inn = n === 4 && (j === 1 || j === 2), dy = inn ? -16 : n === 3 && j === 1 ? -16 : 18; D.raw(ctx, function(){ D.disc(ctx, px, py, 8, dk ? D.N.card : "#ffffff"); }); D.disc(ctx, px, py, 5.8, D.GREEN); var tl = nz(v), tw = D.tw(ctx, tl, 14.5, 800), lx = v === 0 ? px + (n === 3 ? 10 : 0) : px + s * (inn ? 10 : 9); lx = D.clamp(lx, m + 9 + tw / 2, W - 16 - tw / 2); D.T(ctx, tl, lx, py + dy, {s: 14.5, w: 800, c: D.GREEN, halo: true}); });
      /* le niveau commun : un point à gauche, deux points jumeaux à droite */
      var pa = [a.X(X), a.Y(y)], col = neg ? D.RED : D.INK; if (y <= F.y1 + 1e-6){ if (!neg) D.line(ctx, [[pa[0], pa[1]], [w.X(rx), pa[1]]], D.rgba("#13233a", dk ? 1 : 0.6), 1.7, [5, 4]); else D.line(ctx, [pa, [m + 4, pa[1]]], D.RED, 1.7, [5, 4]); D.line(ctx, [[pa[0], a.Y(0)], pa], CX, 1.6, [3, 3]);
        D.dot(ctx, pa[0], pa[1], neg ? D.RED : CX, 7.5); if (neg) croix(ctx, m + (mob ? 8 : 12), pa[1], 5, D.RED); else (rx > 1e-6 ? [-rx, rx] : [0]).forEach(function(v){ D.dot(ctx, w.X(v), pa[1], CW, 7.5); }); if (!on && !st.drag && !st.run){ D.appel(ctx, pa[0], pa[1], 8.5, neg ? D.RED : CX, st.T); if (!neg) D.appel(ctx, w.X(rx), pa[1], 8.5, CW, st.T + 0.5); } }
      /* ---- le carré d'aire X, et le retour à x ---- */
      var y1 = y0 + hs + 8, hb = VH - 10 - y1, cs = mob ? 116 : 128, sc = cs / Math.sqrt(F.X1), sd = Math.sqrt(Math.abs(X)) * sc, sx = 28, sy = VH - 24; D.card(ctx, 10, y1, W - 20, hb);
      D.raw(ctx, function(){ ctx.save(); var cn = D.nt(ctx, D.ORANGE); ctx.strokeStyle = dk ? "rgba(130,160,210,.2)" : "rgba(19,35,58,.1)"; ctx.lineWidth = 1; for (i = 0; i <= Math.sqrt(F.X1) + 0.01; i++){ ctx.beginPath(); ctx.moveTo(sx + i * sc, sy - cs); ctx.lineTo(sx + i * sc, sy); ctx.moveTo(sx, sy - i * sc); ctx.lineTo(sx + cs, sy - i * sc); ctx.stroke(); }
        if (!neg && sd > 0.5){ if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } ctx.fillStyle = D.lin(ctx, sx, sy - sd, sx + sd, sy, [[0, D.shade(cn, 0.42)], [1, D.shade(cn, 0.12)]]); ctx.fillRect(sx, sy - sd, sd, sd); ctx.shadowColor = "transparent"; ctx.strokeStyle = "rgba(255,255,255,.5)"; for (i = 1; i * sc < sd - 1; i++){ ctx.beginPath(); ctx.moveTo(sx + i * sc, sy - sd); ctx.lineTo(sx + i * sc, sy); ctx.moveTo(sx, sy - i * sc); ctx.lineTo(sx + sd, sy - i * sc); ctx.stroke(); } ctx.strokeStyle = cn; ctx.lineWidth = 2; ctx.strokeRect(sx, sy - sd, sd, sd); }
        ctx.restore(); });
      if (neg){ ctx.save(); ctx.strokeStyle = D.RED; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.strokeRect(sx, sy - cs * 0.62, cs * 0.62, cs * 0.62); ctx.restore(); croix(ctx, sx + cs * 0.31, sy - cs * 0.31, 15, D.RED); } else { D.line(ctx, [[sx, sy + 1], [sx + sd, sy + 1]], CW, 4); var lc = "X" + D.sg(Xd, 2) + nz(Xd, 2), tc = sd > 74 ? 16 : 13; if (D.tw(ctx, lc, tc, 800) < sd - 6) D.raw(ctx, function(){ D.T(ctx, lc, sx + sd / 2, sy - sd / 2, {s: tc, w: 800, c: "#4a2600", halo: dk ? "rgba(247,190,118,.95)" : "rgba(247,214,166,.95)"}); }); }
      var x2 = sx + cs + (mob ? 14 : 30), mx = W - 24 - x2, s1 = mob ? 15 : 17.5, sX = D.sg(Xd, 2), qd = Math.sqrt(Math.max(0, Xd)), sq = sX === " ≈ " ? " ≈ " : D.sg(qd, 2), dyl = 32, yl = y1 + 30, yd = pX(zero ? X : Xd), g0 = morph;
      if (g0){ yd = 0; }
      if (neg && g0){ D.fit(ctx, ["X" + sX + nz(Xd)], x2, yl, mx, {s: s1, w: 800, c: D.RED, a: "left"}); D.fit(ctx, ["une aire négative ?"], x2, yl + dyl, mx, {s: s1, w: 800, c: D.INK, a: "left"}); D.fit(ctx, ["quel côté x lui correspond ?", "et pour x ?"], x2, yl + 2 * dyl, mx, {s: s1, w: 700, c: D.INK, a: "left"}); }
      else { D.fit(ctx, neg ? ["aire X" + sX + nz(Xd) + " : impossible", "X" + sX + nz(Xd) + " : impossible"] : ["aire du carré : X" + sX + nz(Xd), "aire : X" + sX + nz(Xd)], x2, yl, mx, {s: s1, w: 800, c: neg ? D.RED : CX, a: "left"});
      if (neg){ D.fit(ctx, ["un carré n'a jamais une aire négative", "x^{2} n'est jamais négatif"], x2, yl + dyl, mx, {s: s1 - 1, w: 700, c: D.INK, a: "left"}); D.fit(ctx, ["on rejette : aucun x", "rejeté : aucun x"], x2, yl + 2 * dyl, mx, {s: s1, w: 800, c: D.RED, a: "left"}); }
      else { D.fit(ctx, ["côté : √{" + nz(Xd) + "}" + sq + nz(qd)], x2, yl + dyl, mx, {s: s1, w: 800, c: CW, a: "left"}); D.fit(ctx, Xd <= 0 ? ["un seul x : x = 0"] : ["x" + sq + nz(qd) + "  ou  x" + sq + nz(-qd), "x" + sq + "± " + nz(qd)], x2, yl + 2 * dyl, mx, {s: s1 + 1, w: 800, c: zero ? D.GREEN : CW, a: "left"}); }
      var sy2 = D.sg(yd, 2); D.fit(ctx, zero || g0 ? (neg ? ["hauteur 0, mais pas de solution", "0, mais pas de x"] : Xd > 0 ? ["hauteur 0 : deux solutions", "hauteur 0 : solutions"] : ["hauteur 0 : c'est une solution", "hauteur 0 : solution"]) : ["hauteur" + sy2 + nz(yd) + " : pas 0, on continue", "hauteur" + sy2 + nz(yd) + ", pas 0"], x2, yl + 3 * dyl, mx, {s: s1 - 1, w: 700, c: zero || g0 ? (neg ? D.RED : D.GREEN) : D.MUT, a: "left"}); }
      V.end();
      /* ---- cases et note ---- */
      var De = B * B - 4 * C, ca = on && (t < 10.6 || t > 13.9 && t < 16.2 || t > 19.1 && t < 21), cs2 = on && (t < 10.6 || t > 13.9 && t < 16.2 || t > 19.1 && t < 24.2);
      ro.set(0, on && t < 1.6 ? "?" : poly(B, C, "X²", "X") + " = 0"); ro.set(1, ca ? "?" : nz(De)); ro.set(2, ca ? "?" : R.length ? R.map(function(r){ return (D.sg(r, 2) === " ≈ " ? "≈ " : "") + nz(r) + (r < 0 ? " (rejeté)" : ""); }).join(" et ") : "aucune (Δ < 0)"); ro.set(3, cs2 ? "?" : n ? (ap ? xs.map(function(v){ return (D.sg(v, 2) === " ≈ " ? "≈ " : "") + nz(v); }).join(" ; ") : lst) : "aucune");
      if (on) nt(t < 10.6 ? "Comme X = x², on a x⁴ = X² : la hauteur est la même sur la parabole (en X) et sur la courbe en W (en x)." : t < 13.9 ? "X² − 5X + 4 = 0 a pour solutions X = 1 et X = 4. On revient à x : ± 1 et ± 2." : t < 16.2 ? "b et c changent ensemble : l'une des valeurs de X descend, que deviennent les deux x qu'elle donnait ?" : t < 19.1 ? "X² − 4X = 0 : X = 0 ou X = 4. Les deux points du milieu se sont rejoints en x = 0." : t < 21 ? "La zone rouge de la parabole correspond à X < 0 : que trouve-t-on en face ?" : t < 24.2 ? "X² − 3X − 4 = 0 a pour solutions −1 et 4, mais x² = −1 n'a aucune solution." : "Il reste X = 4, donc x = 2 ou x = −2. Glisse les points pour essayer.");
      else if (!R.length) nt("Δ = " + nz(De) + " est négatif : l'équation en X n'a pas de solution, donc l'équation en x non plus.", "warn");
      else if (!n) nt("Les valeurs de X sont négatives : x² ne peut pas les atteindre. Aucune solution, même si Δ " + (De > 0 ? "> 0." : "= 0."), "warn");
      else nt(neg ? "Tu es dans la zone rouge, X < 0 : la parabole existe, mais aucun x ne correspond." : zero ? "Hauteur 0 des deux côtés : X" + sX + nz(Xd) + " donne " + (Xd > 0 ? "deux solutions opposées." : "la seule solution x = 0.") : "Le point de la parabole et les deux points bleus sont à la même hauteur. Amène-les sur l'axe pour trouver les solutions.", neg ? "warn" : zero ? "ok" : "");
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.run){ var F = cadre(); st.X += dt * Math.max(0.8, F.hi / 6); if (st.X >= F.hi){ st.X = F.hi; st.run = false; } st.wake = 5; } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m4-c04-bicarree> */

/* ---------- rectangle d'or ---------- */
/* <v8 m4-c04-nombre-or> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré » : une plaque sur un banc gradué ; on coupe le carré, on tourne le reste, on le pose dans le coin : même forme si les deux diagonales se superposent */
var H = 530, PHI = (1 + Math.sqrt(5)) / 2, BLE = "#1a5fa8", ORA = "#b85c00", VER = "#0f7a5c", ROU = "#c8372d";
/* titre de passage sans sous-titre, centré en hauteur */
function passage(ctx, W, P, al){ var s = W < 420 ? 24 : 28; while (s > 18 && D.segW(ctx, P, s) > W - 48) s -= 0.5; D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= al; D.seg(ctx, P, 24, 46, s, "left"); ctx.restore(); }
SFA.sim({
  id:"m4-c04-nombre-or", ch:"c04", tag:"Manipuler",
  titre:"Le rectangle d'or et une équation du 2e degré",
  resume:"Coupe un carré dans un rectangle, tourne le reste et pose-le dans le coin : pour un seul rapport, il a la même forme que le grand.",
  but:"Tire le bord droit de la plaque (ou le curseur) pour changer le rapport r = a/b. Le reste, de côtés b et a − b, est posé dans le coin : cherche r pour que les deux diagonales se superposent. Essaie aussi « coupes à la suite ».",
  aRetenir:"Le rectangle restant est semblable au premier si r = 1/(r − 1), soit r² − r − 1 = 0. Δ = 5 et r = (1 + √5)/2 ≈ 1,618 (nombre d'or φ). L'autre solution (1 − √5)/2 ≈ −0,618 est négative : rejetée pour un rapport de longueurs.",
  piege:"Une équation du 2e degré peut avoir une solution sans signification géométrique : un rapport de longueurs est positif, donc on rejette (1 − √5)/2.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 23, T0 = 0, G = {}, drag = false, wake = 5, po = 1;
    var r = k.slider("Rapport r = a/b", 1.2, 2.2, 0.001, 1.4, "", stop), vue = k.seg("Le rectangle restant", [["pose", "posé dans le coin"], ["suite", "coupes à la suite"]], "pose", stop);
    var demo = D.demo(k, function(){ vue.set("pose"); drive(0); }), ro = k.readouts(["Grand rectangle : a/b", "Reste : b/(a − b)", "Écart entre les deux", "r² − r − 1"]), nt = D.note(k);
    function stop(){ if (demo.on){ if (Math.abs(r.value - PHI) > 1e-9) r.set(Math.round(r.value * 1000) / 1000); } demo.stop(); wake = 3; }
    function drive(t){ r.set(D.lerp(1.4, PHI, D.ease(D.u(t, 10.9, 12.8)))); vue.set(t >= 16.7 ? "suite" : "pose"); po = t < 16.7 ? D.ease(D.u(t, 3.2, 6)) : 1 - D.ease(D.u(t, 16.7, 17.7)); }
    var TI = [[0, "Un rectangle moins un carré :", "même forme ?"],
      [3.2, "On tourne le reste", "et on le pose dans le coin"],
      [6.9, [["Rapport 1,4 : "], ["pas la même forme", ROU]], "le reste a un rapport de 2,5"],
      [10.9, "On allonge le rectangle"],
      [12.8, [["Rapport ≈ 1,618 : "], ["même forme", VER]], "les deux diagonales se superposent"],
      [16.7, [["Oui : ≈ 1,618, "], ["le nombre d'or", VER]], "on peut recommencer sans fin"]];
    c.pointer(function(type, q){ var p = V.pt(q), on = G.xa && Math.abs(p.x - G.xa) < 24 && p.y > G.yt - 20 && p.y < G.yb + 74; if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ stop(); drag = true; G.dx = p.x - G.xa; } if (type === "drag" && drag){ var v = (p.x - G.dx - G.x0) / G.B; if (v > 1.75) v = D.clamp(v, 1.2, 2.2); r.set(D.clamp(Math.round(v * 200) / 200 === 1.62 ? PHI : Math.round(v * 200) / 200, 1.2, 2.2)); } if (type === "up") drag = false; render(); });
    /* plaque : rectangle de centre (x, y), tourné de an, avec chant et ombre ; lev = hauteur au-dessus du banc */
    function plaque(ctx, x, y, w, h, col, an, lev, dk, al){ D.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.translate(x, y); ctx.rotate(an || 0); ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.6)" : "rgba(20,40,75," + (0.28 - 0.1 * lev) + ")"; ctx.shadowBlur = 7 + 18 * lev; ctx.shadowOffsetX = 2 + 8 * lev; ctx.shadowOffsetY = 4 + 15 * lev; ctx.fillStyle = D.shade(col, -0.3); ctx.fillRect(-w / 2, -h / 2, w, h); ctx.restore();
      var g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); [[0, 0.26], [0.45, 0.05], [0.55, 0.12], [1, -0.08]].forEach(function(s){ g.addColorStop(s[0], D.shade(col, s[1])); }); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = D.shade(col, -0.34); ctx.lineWidth = 1.2; ctx.strokeRect(-w / 2 + 0.6, -h / 2 + 0.6, w - 1.2, h - 1.2); ctx.strokeStyle = "rgba(255,255,255," + (dk ? 0.16 : 0.5) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-w / 2 + 2, h / 2 - 2); ctx.lineTo(-w / 2 + 2, -h / 2 + 2); ctx.lineTo(w / 2 - 2, -h / 2 + 2); ctx.stroke(); ctx.restore(); }); }
    /* molette de coupe */
    function molette(ctx, x, y, dk){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.rotate(1.25); ctx.fillStyle = D.lin(ctx, -7, 0, 7, 0, [[0, "#4b5a70"], [0.4, "#8b9bb2"], [1, "#39465a"]]); D.rr(ctx, -6.5, -52, 13, 44, 6); ctx.fill(); ctx.restore(); D.disc(ctx, x, y, 12, dk ? "#c9d6e8" : "#aab6c6"); D.disc(ctx, x - 1.5, y - 1.5, 10, "#e9eef5"); D.disc(ctx, x, y, 3.2, "#4b5a70"); }); }
    function regle(ctx, x0, y, B, W, dk){ var x1 = W - 14, i, X; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(20,40,75,.2)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; D.rr(ctx, x0 - 14, y, x1 - x0 + 14, 27, 4); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + 27, dk ? [[0, "#4a5d78"], [1, "#2c3b52"]] : [[0, "#fdfefe"], [0.5, "#e6ebf2"], [1, "#cfd8e4"]]); ctx.fill(); ctx.restore(); });
      for (i = 0; x0 + i * B / 10 < x1 - 6; i++){ X = x0 + i * B / 10; D.raw(ctx, function(){ D.line(ctx, [[X, y + 1], [X, y + (i % 10 === 0 ? 11 : i % 5 === 0 ? 9 : 6)]], dk ? "#cfdcee" : "#3d4a5d", i % 5 === 0 ? 1.5 : 1); }); if (i % 5 === 0 && X < x1 - 14 && Math.abs(X - G.xa) > 22) D.raw(ctx, function(){ D.T(ctx, D.nz(i / 10, 1), X, y + 19, {s:12.5, w:800, c:dk ? "#e6eefa" : "#2a3648"}); }); } }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), R = +r.value, B = Math.min(232, (W - 62) / Math.max(1.68, R)), a = R * B, x0 = Math.max(38, (W - 1.66 * B) / 2), yt = Math.max(90 + (H - 92 - 90 - B - 68) / 2, 98 + (R - 2) * B), yb = yt + B, rp = 1 / (R - 1), ok = Math.abs(R - PHI) < 0.0015, suite = vue.value === "suite", mob = W < 420, cb = dk ? "#3f6ea8" : "#a9c5e6", co = dk ? "#b06a25" : "#f2b878";
      if (x0 + a > W - 22) x0 = Math.max(34, W - 22 - a); G = {x0:x0, xa:x0 + a, yt:yt, yb:yb, B:B, dx:G.dx || 0};
      var alt = 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25), sq = mob ? 25 : 27; if (on && !h[0]){ while (sq > 18 && D.tw(ctx, h[1], sq, 800) > W - 44) sq -= 0.5; D.card(ctx, 10, 10, W - 20, 72); D.T(ctx, h[1], W / 2, 32, {s:sq, w:800}); D.T(ctx, h[2], W / 2, 61, {s:sq, w:800}); }
      else if (on && !h[2]) passage(ctx, W, [[h[1]]], alt);
      else if (on) D.head(ctx, W, h[1], h[2], null, alt);
      else D.head(ctx, W, ok ? [["Rapport ≈ 1,618 : "], ["même forme", VER]] : [["Rapport " + D.nz(R, 3) + " : "], ["pas la même forme", ROU]], ok ? ["rectangle d'or : r² − r − 1 = 0, donc r = (1 + √{5})/2", "r² − r − 1 = 0, donc r = (1 + √{5})/2"] : R > 2.0005 ? "reste trop haut : son rapport est " + D.nz(rp, 3) : Math.abs(R - 2) < 0.0005 ? "le reste est un carré : rapport 1" : "reste trop " + (R < PHI ? "allongé" : "trapu") + " : son rapport est " + D.nz(rp, 3));
      regle(ctx, x0, yb + 15, B, W, dk);
      var cut = on ? D.u(t, 0.5, 1.8) : 1, sep = on ? (t < 16.7 ? D.ease(D.u(t, 1.9, 2.6)) * (1 - po) : 0) * 12 : 0, w = a - B;
      if (suite && po < 0.02){ /* carrés retirés l'un après l'autre */
        var nb = on ? Math.floor(1 + (t - 17.7) / 0.42) : 9, X = x0, Y = yt, Wd = a, Ht = B, i, tons = dk ? ["#3f6ea8", "#36608f", "#4b7bb5", "#2f5581"] : ["#a9c5e6", "#bcd2ec", "#9dbbe0", "#cbdcf0"]; plaque(ctx, x0 + a / 2, yt + B / 2, a, B, co, 0, 0, dk);
        for (i = 0; i < Math.min(9, nb + 1); i++){ var s = Math.min(Wd, Ht), k4 = i % 4, sx, sy; if (s < 5) break; if (k4 === 0){ sx = X; sy = Y; X += s; Wd -= s; } else if (k4 === 1){ sx = X; sy = Y; Y += s; Ht -= s; } else if (k4 === 2){ sx = X + Wd - s; sy = Y; Wd -= s; } else { sx = X; sy = Y + Ht - s; Ht -= s; } var q = on && i === nb && i ? D.u((t - 17.7) / 0.42 % 1, 0, 0.6) : 1; (function(sx, sy, s, i, q){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= q; ctx.fillStyle = D.lin(ctx, sx, sy, sx + s, sy + s, [[0, D.shade(tons[i % 4], 0.2)], [1, tons[i % 4]]]); ctx.fillRect(sx, sy, s, s); ctx.strokeStyle = D.shade(tons[0], -0.4); ctx.lineWidth = 1.1; ctx.strokeRect(sx + 0.5, sy + 0.5, s - 1, s - 1); ctx.restore(); }); })(sx, sy, s, i, q); if (Wd < 1 || Ht < 1) break; }
        D.T(ctx, "carré", x0 + B / 2, yt + B / 2, {s:16, w:800, c:BLE}); }
      else { if (cut < 1) plaque(ctx, x0 + a / 2, yt + B / 2, a, B, cb, 0, 0, dk);
        else { plaque(ctx, x0 + B / 2, yt + B / 2, B, B, cb, 0, 0, dk);
          if (po > 0.02) D.raw(ctx, function(){ D.rr(ctx, x0 + B + 1, yt + 1, w - 2, B - 2, 2); ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = dk ? "#8fa9cc" : "#7f93ad"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore(); });
          
          var X0 = x0 + B + w / 2 + sep, Y0 = yt + B / 2, X1 = x0 + B / 2, Y1 = yb - w / 2, lev = Math.sin(Math.PI * po); plaque(ctx, D.lerp(X0, X1, po), D.lerp(Y0, Y1, po) - 26 * lev, w, B, co, -Math.PI / 2 * po, lev, dk); }
        if (on && t < 3.2) D.T(ctx, "carré", x0 + B / 2, yt + B / 2, {s:17, w:800, c:BLE}); if (cut < 1){ var yc = D.lerp(yt - 8, yb + 2, cut); D.raw(ctx, function(){ D.line(ctx, [[x0 + B, yt], [x0 + B, yb]], dk ? "rgba(230,240,255,.5)" : "rgba(25,50,90,.45)", 1.4, [5, 5]); if (cut > 0.05) D.line(ctx, [[x0 + B, yt], [x0 + B, Math.min(yc, yb)]], dk ? "#0c1524" : "#ffffff", 3); }); molette(ctx, x0 + B, yc, dk); }
        /* les deux diagonales, depuis le coin du bas à gauche */
        var dg = on ? D.ease(D.u(t, 6.9, 7.7)) : suite ? 0 : po; if (dg > 0.01 && po > 0.98){ var xa = x0 + a * dg, yA = yb - B * dg, yR = yb - a * (R - 1) * dg, tt = yR < yb - 1.24 * B ? 1.24 * B / (yb - yR) : 1, xr = x0 + a * dg * tt; yR = yb - (yb - yR) * tt;
          if (!ok) D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(x0, yb); ctx.lineTo(xa, yA); ctx.lineTo(xr, yR); ctx.closePath(); ctx.fillStyle = dk ? "rgba(255,120,105,.28)" : "rgba(200,55,45,.20)"; ctx.fill(); });
          D.line(ctx, [[x0, yb], [xa, yA]], ok ? VER : BLE, ok ? 5 : 3.4); if (!ok){ var ui = Math.min(1, B * dg / (xr - x0)); D.line(ctx, [[x0, yb], [x0 + (xr - x0) * ui, yb - (yb - yR) * ui]], ORA, 3.4); if (ui < 1) D.line(ctx, [[x0 + (xr - x0) * ui, yb - (yb - yR) * ui], [xr, yR]], ORA, 2.4, [7, 5]); }
          else if (on && t < 16.7){ var gl = (t * 0.9) % 1; D.raw(ctx, function(){ D.disc(ctx, x0 + a * gl, yb - B * gl, 5.5, dk ? "#b6f2d8" : "#ffffff"); }); ctx.strokeStyle = VER; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x0 + a * gl, yb - B * gl, 5.5, 0, 6.3); ctx.stroke(); } } }
      /* repères : b à gauche, a sous la règle, poignée au bord droit */
      D.raw(ctx, function(){ D.arrow(ctx, x0 - 11, yt + B / 2 - 14, x0 - 11, yt, dk ? "#a3b6d2" : "#5f6b7a", 1.5, 7); D.arrow(ctx, x0 - 11, yt + B / 2 + 14, x0 - 11, yb, dk ? "#a3b6d2" : "#5f6b7a", 1.5, 7); }); D.T(ctx, "b", x0 - 11, yt + B / 2, {s:17, w:800});
      D.line(ctx, [[x0 + a, sep > 0.5 || (on && t > 3.2 && t < 6) ? yb + 4 : yt], [x0 + a, yb + 28]], BLE, 1.8); if (!on && !drag) D.appel(ctx, x0 + a, yb + 28, 9, BLE, T0); D.dot(ctx, x0 + a, yb + 28, BLE, 8.5); var ta = "a = " + D.nz(R, 3) + " × b"; if (ok) ta = "a ≈ 1,618 × b"; if (on && t >= 10.9 && t < 12.8) ta = "a"; D.T(ctx, ta, D.clamp(x0 + a, 20 + D.tw(ctx, ta, 15, 800) / 2, W - 16 - D.tw(ctx, ta, 15, 800) / 2), yb + 57, {s:15, w:800, c:BLE});
      /* carte du bas : les deux rapports,  */
      var y0 = H - 82; D.card(ctx, 10, y0, W - 20, 70); var q0 = !on || t >= 6.9, sg = ok ? " ≈ " : " = ", sr = ok ? " ≈ " : Math.abs(rp * 1000 - Math.round(rp * 1000)) < 1e-6 ? " = " : " ≈ ", bo = !on || t < 10.9 || t >= 12.8, L = [[mob ? "" : "grand ", BLE], {f:[["a"], ["b"]], c:BLE}, [sg + D.nz(R, 3), BLE], ["    "], [mob ? "" : "reste ", ORA], {f:[["b"], ["a − b"]], c:ORA}, [q0 && bo ? sr + D.nz(rp, 3) : " = ?", ORA]];
      if (on && !bo) L[2] = [" = ?", BLE]; D.eq(ctx, L, W / 2, y0 + 35, {s:mob ? 19.5 : 22, a:"center", mx:W - 44}); V.end();
      var qq = function(v){ return q0 && bo ? v : "?"; }; ro.set(0, bo ? (ok ? "≈ 1,618" : D.nz(R, 3)) : "?"); ro.set(1, qq((sr === " ≈ " ? "≈ " : "") + D.nz(rp, 3))); ro.set(2, qq(ok ? "≈ 0" : D.nz(Math.abs(R - rp), 3))); var g = R * R - R - 1; ro.set(3, qq(ok ? "≈ 0" : D.nz(g, 3)));
      nt(on ? "On retire un carré de côté b : il reste un rectangle de côtés b et a − b." : ok ? "Rectangle d'or : le reste a la même forme que le grand. On peut recommencer sans fin." : R < PHI ? "r est trop petit : le reste est plus allongé que le grand. Allonge la plaque." : "r est trop grand : le reste est moins allongé que le grand. Raccourcis la plaque.", ok && !on ? "ok" : ""); }
    k.draw(function(){ wake = Math.max(wake, 2); render(); });
    k.loop(function(){ var dt = tick(), cible = vue.value === "suite" ? 0 : 1; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else { if (po !== cible){ po += D.clamp(cible - po, -dt * 1.3, dt * 1.3); wake = Math.max(wake, 0.1); } if ((wake -= dt) > 0 || drag) render(); } }).play(); drive(0);
  }
});
})();
/* </v8 m4-c04-nombre-or> */
})();
