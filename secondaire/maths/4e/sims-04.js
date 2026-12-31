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

SFA.sim({
  id:"m4-c04-delta", ch:"c04", tag:"Classique",
  titre:"Δ, le nombre de solutions et la parabole",
  resume:"Fais monter ou descendre la parabole : Δ change de signe en même temps que le nombre de points sur l'axe x.",
  but:"Fais varier c (et essaie a, b). Observe Δ = b² − 4ac, le nombre de solutions et les points d'intersection avec l'axe x. Défi : règle c pour obtenir Δ = 0.",
  aRetenir:"Δ > 0 : deux solutions (la parabole coupe l'axe x deux fois). Δ = 0 : une solution double (le sommet est sur l'axe x). Δ < 0 : aucune solution réelle (la parabole ne touche pas l'axe).",
  piege:"Dans Δ = b² − 4ac, b² est toujours positif : (−3)² = 9, et non −9. Fais attention au signe de c et de a dans le produit 4ac.",
  build:function(k,S){
    var c=k.canvas(0,{ratio:.78});
    var a=k.slider("a",-3,3,0.5,1,"");
    var b=k.slider("b",-6,6,1,-2,"");
    var cc=k.slider("c",-8,8,0.5,-3,"");
    var ro=k.readouts(["Équation","Δ = b² − 4ac","Nombre de solutions","Solutions"]);
    var nt=k.note("","");
    var M=window.M4, geo={};
    M.grab(c,function(){ return geo.ax?[{id:"c",x:geo.ax.X(0),y:geo.ax.Y(cc.value),r:30}]:[]; },
      function(id,px,py){ cc.set(M.clamp(Math.round(geo.ax.iy(py)*2)/2,-8,8)); k.redraw(); });
    k.draw(function(){
      var A=a.value,B=b.value,C=cc.value;
      c.clear();
      var ax=geo.ax=S.draw.axes(c,{x0:-8,x1:8,y0:-8,y1:8,xl:"x",yl:"y",stepX:2,stepY:2});
      var f=function(x){return A*x*x+B*x+C;};
      S.draw.fn(c,ax,f,P.acc,3); M.handle(c,ax.X(0),ax.Y(C),P.amber,6); M.lab(c,"c = "+S.fmt(C,1),ax.X(0)+34,ax.Y(C)+(A>0?-16:16),P.amber,{size:10.5});
      ro.set(0,"y = "+eq(A,B,C).replace(" = 0",""));
      if(A===0){ ro.set(1,"—"); ro.set(2,"—"); ro.set(3,"a = 0 : équation du 1er degré"); nt.set("Pour a = 0, on n'a plus une équation du 2e degré : bx + c = 0.","warn"); return; }
      var D=B*B-4*A*C;
      ro.set(1,S.fmt(D,2));
      if(D>0){ var r=Math.sqrt(D), x1=(-B-r)/(2*A), x2=(-B+r)/(2*A); [x1,x2].forEach(function(x){ if(Math.abs(x)<=8){ S.draw.dot(c,ax.X(x),ax.Y(0),7,P.green); M.lab(c,S.fmt(x,2),ax.X(x),ax.Y(0)+(A>0?17:-17),P.green,{size:10.5}); } });
        ro.set(2,"2 (Δ > 0)"); ro.set(3,S.fmt(Math.min(x1,x2),3)+" et "+S.fmt(Math.max(x1,x2),3)); nt.set("Δ > 0 : la parabole coupe l'axe x en deux points."+(Math.abs(x1)>8||Math.abs(x2)>8?" (Un des points est hors du cadre du graphique.)":""),"ok"); }
      else if(D===0){ var x0=-B/(2*A); if(Math.abs(x0)<=8){ S.draw.dot(c,ax.X(x0),ax.Y(0),8,P.amber); M.lab(c,"Δ = 0 : "+S.fmt(x0,2),ax.X(x0),ax.Y(0)+(A>0?-18:18),P.amber,{size:10.5}); } ro.set(2,"1 (solution double)"); ro.set(3,"x = "+S.fmt(x0,3)); nt.set("Δ = 0 : la parabole touche l'axe x en son sommet.","warn"); }
      else { ro.set(2,"0 (Δ < 0)"); ro.set(3,"aucune dans ℝ"); nt.set("Δ < 0 : la parabole ne rencontre pas l'axe x.","warn"); }
    });
  }
});

/* ---------- balayage de formule ---------- */
SFA.sim({
  id:"m4-c04-formule", ch:"c04", tag:"Méthode",
  titre:"La formule pas à pas, avec tes valeurs",
  resume:"Change a, b, c : chaque étape (Δ, √Δ, x₁, x₂, vérification) se recalcule.",
  but:"Choisis a, b et c. Lis les étapes de résolution : elles montrent où se glissent les erreurs de signe. Vérifie que les solutions annulent bien le trinôme.",
  aRetenir:"x = (−b ± √Δ) / (2a) avec Δ = b² − 4ac. On calcule Δ d'abord, puis √Δ, puis les deux solutions. On vérifie toujours en remplaçant dans l'équation.",
  piege:"Le dénominateur est 2a pour TOUT le numérateur, pas seulement pour √Δ. Et −b change le signe de b : si b = −3, alors −b = 3.",
  build:function(k,S){
    var M=window.M4, c=k.canvas(0,{ratio:.62}), geo={};
    var a=k.slider("a",-4,4,1,2,"");
    var b=k.slider("b",-9,9,1,-3,"");
    var cc=k.slider("c",-9,9,1,-5,"");
    var nt=k.note("","");
    M.grab(c,function(){ return geo.ax?[{id:"c",x:geo.ax.X(0),y:geo.ax.Y(cc.value),r:30}]:[]; },
      function(id,px,py){ cc.set(M.clamp(Math.round(geo.ax.iy(py)),-9,9)); k.redraw(); });
    k.draw(function(){
      var A=a.value,B=b.value,C=cc.value;
      c.clear();
      var ax=geo.ax=S.draw.axes(c,{x0:-6,x1:6,y0:-10,y1:10,xl:"x",yl:"y",stepX:2,stepY:5});
      if(A===0){ nt.set("a = 0 n'est pas permis pour une équation du 2e degré. Choisis a ≠ 0.","warn"); S.draw.fn(c,ax,function(x){return B*x+C;},P.acc,3); return; }
      S.draw.fn(c,ax,function(x){return A*x*x+B*x+C;},P.acc,3.2);
      M.handle(c,ax.X(0),ax.Y(C),P.amber,6); M.lab(c,"c = "+S.fmt(C,0),ax.X(0)+36,ax.Y(C)+(A>0?-16:16),P.amber,{size:10.5});
      S.draw.legend(c,[[P.green,"solutions x₁, x₂"],[P.amber,"c : glisse ce point"]],ax.R-8,ax.T+6,{align:"right"});
      var D=B*B-4*A*C, h="<b>Équation : "+eq(A,B,C)+"</b><br>";
      h+="<b>1.</b> Δ = b² − 4ac = "+pv(B)+"² − 4×"+pv(A)+"×"+pv(C)+" = "+S.fmt(B*B)+" − ("+S.fmt(4*A*C)+") = <b>"+S.fmt(D)+"</b><br>";
      var kind="ok";
      if(D<0){ h+="<b>2.</b> Δ < 0 : pas de racine carrée dans ℝ, donc <b>aucune solution réelle</b>."; kind="warn"; }
      else {
        var r=Math.sqrt(D), exact=Number.isInteger(r), x1=(-B-r)/(2*A), x2=(-B+r)/(2*A);
        h+="<b>2.</b> √Δ "+(exact?"= ":"≈ ")+S.fmt(r,3)+"<br>";
        if(D===0){ h+="<b>3.</b> Δ = 0 : x = −b/(2a) = "+S.fmt(-B)+"/"+S.fmt(2*A)+" = <b>"+S.fmt(x1,3)+"</b> (solution double)."; kind="warn"; if(Math.abs(x1)<=6) S.draw.dot(c,ax.X(x1),ax.Y(0),7,P.amber); }
        else {
          h+="<b>3.</b> x₁ = (−b − √Δ)/(2a) = ("+S.fmt(-B)+" − "+S.fmt(r,3)+")/"+S.fmt(2*A)+" "+(exact?"= ":"≈ ")+"<b>"+S.fmt(x1,3)+"</b><br>";
          h+="<b>4.</b> x₂ = (−b + √Δ)/(2a) = ("+S.fmt(-B)+" + "+S.fmt(r,3)+")/"+S.fmt(2*A)+" "+(exact?"= ":"≈ ")+"<b>"+S.fmt(x2,3)+"</b><br>";
          var v1=A*x1*x1+B*x1+C, v2=A*x2*x2+B*x2+C;
          h+="Vérification : a·x₁² + b·x₁ + c ≈ "+S.fmt(Math.abs(v1)<1e-9?0:v1,3)+" et a·x₂² + b·x₂ + c ≈ "+S.fmt(Math.abs(v2)<1e-9?0:v2,3)+".";
          [x1,x2].forEach(function(x,i){ if(Math.abs(x)<=6){ S.draw.dot(c,ax.X(x),ax.Y(0),7,P.green); M.lab(c,"x"+(i?"₂":"₁")+" = "+S.fmt(x,2),ax.X(x),ax.Y(0)+(A>0?18:-18),P.green,{size:10.5}); } });
          if(Math.abs(x1)>6||Math.abs(x2)>6) h+="<br><i>(Une solution est hors du cadre du graphique.)</i>";
        }
      }
      nt.set(h,kind);
    });
  }
});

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
/* refonte vague 8 (31/12/2026) : X = x² est l'aire d'un carré de côté |x| ; un point parcourt la parabole en X, deux points jumeaux parcourent la courbe en W à la même hauteur ; chaque X positif donne deux x, X = 0 en donne un, X négatif aucun */
var nz = function(v, d){ return D.nz(v, d == null ? 2 : d); }, sgn = function(v){ return v < 0 ? " − " : " + "; };
var poly = function(b, c, h, m){ var s = h; if (b) s += sgn(b) + (Math.abs(b) === 1 ? "" : nz(Math.abs(b), 1)) + m; if (c) s += sgn(c) + nz(Math.abs(c), 1); return s; };
SFA.sim({
  id: "m4-c04-bicarree", ch: "c04", tag: "Pour aller plus loin",
  titre: "Équation bicarrée : x⁴ + bx² + c = 0",
  resume: "On pose X = x², l'aire d'un carré : x⁴ − 5x² + 4 = 0 devient X² − 5X + 4 = 0, et chaque X positif donne deux solutions.",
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
      [6.2, "Le carré grandit encore", ["les deux points bleus s'écartent de 0"]], [8.4, [["X = 4 : x = 2 ou x = −2", D.GREEN]], ["une autre valeur de X, deux autres solutions"]], [10.6, [["4 solutions : −2, −1, 1 et 2", D.GREEN]], ["chaque X positif donne deux x opposés"]],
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
        !R.length ? ["Δ < 0 : aucune valeur de X, la parabole ne touche pas l'axe", "Δ < 0 : aucune valeur de X"] : rej.length === R.length ? ["les valeurs de X sont négatives : toutes rejetées", "toutes les valeurs de X sont négatives"] : rej.length ? [(D.sg(rej[0], 2) === " ≈ " ? "X ≈ " : "X = ") + nz(rej[0]) + " est rejeté : un carré n'est jamais négatif", "X négatif rejeté : x^{2} n'est jamais négatif"] : [ap ? "valeurs arrondies à 0,01 près, deux x par valeur de X" : R[0] === 0 && R.length === 1 ? "X = 0 ne donne qu'un seul x" : R[0] === 0 ? "X = 0 donne un seul x, l'autre valeur de X en donne deux" : "chaque X positif donne deux x opposés", ap ? "valeurs arrondies à 0,01 près" : "deux x par X positif, un seul pour X = 0"]);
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
SFA.sim({
  id:"m4-c04-nombre-or", ch:"c04", tag:"Manipuler",
  titre:"Le rectangle d'or et une équation du 2e degré",
  resume:"Retire un carré d'un rectangle : à quel rapport a/b le petit rectangle restant est-il semblable au grand ?",
  but:"Règle le rapport r = a/b (curseur, ou tire le bord droit du rectangle, ou le repère de la règle). On retire un carré de côté b : il reste un rectangle de rapport 1/(r − 1). Cherche r pour que ce rapport soit égal à r (rectangle d'or).",
  aRetenir:"Le rectangle restant est semblable au premier si r = 1/(r − 1), soit r² − r − 1 = 0. Δ = 5 et r = (1 + √5)/2 ≈ 1,618 (nombre d'or φ). L'autre solution (1 − √5)/2 ≈ −0,618 est négative : rejetée pour un rapport de longueurs.",
  piege:"Une équation du 2e degré peut avoir une solution sans signification géométrique : un rapport de longueurs est positif, donc on rejette (1 − √5)/2.",
  build:function(k,S){
    var M=window.M4, P=S.draw.palette, F=S.fmt;
    var c=k.canvas(0,{ratio:.7});
    var r=k.slider("Rapport r = a/b",1.2,2.2,0.001,1.4,"");
    var ro=k.readouts(["Rapport du petit rectangle","r² − r − 1","Écart"]);
    var nt=k.note("","");
    var PHI=(1+Math.sqrt(5))/2, geo={};
    M.grab(c,function(){ return geo.h?[{id:"e",x:geo.x+geo.w,y:geo.y+geo.h/2,r:30},{id:"g",x:geo.G(r.value),y:geo.gy,r:26}]:[]; },
      function(id,px,py){ var v=id==="e"?(px-geo.x)/geo.h:geo.iG(px); r.set(M.clamp(Math.round(v*1000)/1000,1.2,2.2)); k.redraw(); });
    k.draw(function(){
      M.adapt(c,.9,.7,520);
      var R=r.value, W=c.W,H=c.H, ctx=c.ctx; c.clear();
      var stripH=80, h=Math.min((H-stripH-30)*.98,(W-40)/2.2), w=h*R, x=(W-w)/2-0, y=14+((H-stripH-30)-h)/2;
      var ok=Math.abs(R-PHI)<0.0015, rp=1/(R-1), g=R*R-R-1;
      geo.h=h; geo.w=w; geo.x=x; geo.y=y;
      /* carrés retirés successivement */
      var cols=[P.acc,P.amber,P.green,P.violet], X=x,Y=y,Wd=w,Ht=h;
      for(var i=0;i<6;i++){
        var s=Math.min(Wd,Ht); if(s<5) break; var sx,sy,k4=i%4;
        if(k4===0){ sx=X; sy=Y; X+=s; Wd-=s; } else if(k4===1){ sx=X; sy=Y; Y+=s; Ht-=s; } else if(k4===2){ sx=X+Wd-s; sy=Y; Wd-=s; } else { sx=X; sy=Y+Ht-s; Ht-=s; }
        ctx.fillStyle=S.draw.tint(cols[k4],i===0?.20:.22); ctx.fillRect(sx,sy,s,s); ctx.strokeStyle=P.ink; ctx.lineWidth=1.1; ctx.strokeRect(sx,sy,s,s);
        if(i===0) S.draw.text(c,"carré b × b",sx+s/2,sy+s/2,{size:Math.max(11,Math.min(15,s/8)),color:P.ink,weight:700});
      }
      /* petit rectangle restant (pointillés) */
      ctx.save(); ctx.strokeStyle=ok?P.green:P.red; ctx.lineWidth=3; ctx.setLineDash([7,5]); ctx.strokeRect(x+h,y,w-h,h); ctx.restore();
      ctx.strokeStyle=P.ink; ctx.lineWidth=2.2; ctx.strokeRect(x,y,w,h);
      M.lab(c,"a = "+F(R,3)+" b",x+w/2,y-12,P.ink,{size:11.5}); M.lab(c,"b",x-14,y+h/2,P.ink,{size:11.5});
      M.lab(c,"b × (a − b)",x+h+(w-h)/2,y+h+14,ok?P.green:P.red,{size:11});
      M.handle(c,x+w,y+h/2,P.acc,7);
      if(ok) S.draw.glow(c,x+w/2,y+h/2,Math.max(w,h)*.7,P.yellow,.28);
      /* règle du rapport */
      var gx0=26,gx1=W-26,gy=H-26, G=function(v){return gx0+(v-1.2)/1.0*(gx1-gx0);}; geo.G=G; geo.gy=gy; geo.iG=function(px){return 1.2+(px-gx0)/(gx1-gx0)*1.0;};
      S.draw.panel(c,6,H-stripH+6,W-12,stripH-10,{shadow:false});
      S.draw.text(c,"r (rapport a/b)  —  rapport du petit rectangle = "+F(rp,3),14,H-stripH+19,{size:11,color:P.grey,align:"left"});
      S.draw.line(c,gx0,gy,gx1,gy,P.axis,2);
      for(var v=1.2;v<=2.2001;v+=0.2){ S.draw.line(c,G(v),gy-4,G(v),gy+4,P.axis,1); S.draw.text(c,F(v,1),G(v),gy+15,{size:10.5,color:P.grey}); }
      ctx.save(); ctx.fillStyle=P.amber; ctx.beginPath(); ctx.moveTo(G(PHI),gy-9); ctx.lineTo(G(PHI)+7,gy); ctx.lineTo(G(PHI),gy+9); ctx.lineTo(G(PHI)-7,gy); ctx.closePath(); ctx.fill(); ctx.restore();
      S.draw.text(c,"φ",G(PHI),gy-19,{size:12,color:P.amber,math:true});
      M.handle(c,G(R),gy,ok?P.green:P.red,6.5);
      ro.set(0,F(rp,3)+" (grand : "+F(R,3)+")"); ro.set(1,F(g,4)); ro.set(2,F(Math.abs(R-PHI),4));
      nt.set(ok ? "Rectangle d'or : r ≈ 1,618 ! Le petit rectangle (pointillés) est semblable au grand, et le motif se répète à l'infini." : (R<PHI?"r trop petit : le petit rectangle est trop allongé (son rapport dépasse r).":"r trop grand : le petit rectangle est trop trapu (son rapport est inférieur à r)."), ok?"ok":"");
    });
  }
});
})();
