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
var P = SFA.draw.palette, F = SFA.fmt;
function term(v,sym,first){
  if(Math.abs(v)<1e-12) return "";
  var a=Math.abs(v), s = first ? (v<0?"−":"") : (v<0?" − ":" + ");
  var num = (a===1 && sym) ? "" : F(a,3);
  return s+num+sym;
}
function eq(a,b,c){ var s=term(a,"x²",true); s+=term(b,"x",s===""); s+=term(c,"",s===""); return s||"0"; }
/* tableau de signes : d = racines distinctes triées ; rows = [{label, sg:[signes des m+1 intervalles], at:[signes aux m racines]}] ; signe = 1, -1, 0, ou "|" (valeur interdite) */
function table(c, y0, h, d, rows, S){
  var ctx=c.ctx, W=c.W, L=Math.min(66,W*.2), m=d.length, cw=(W-L-8)/(m+1), rh=h/(rows.length+1);
  ctx.save();
  S.draw.line(c,4,y0,W-4,y0,P.ink,1.5);
  S.draw.text(c,"x",L/2,y0+rh/2,{size:13,color:P.grey});
  for(var i=0;i<m;i++){ S.draw.text(c,F(d[i],2),L+cw*(i+1),y0+rh/2,{size:13}); }
  rows.forEach(function(r,ri){
    var y=y0+rh*(ri+1);
    S.draw.line(c,4,y,W-4,y,P.light,1);
    S.draw.text(c,r.label,L/2,y+rh/2,{size:12,color:P.ink});
    for(var j=0;j<=m;j++){ var s=r.sg[j]; S.draw.text(c,s>0?"+":"−",L+cw*(j+.5),y+rh/2,{size:18,color:s>0?P.green:P.red}); }
    for(var i=0;i<m;i++){ var a=r.at[i]; var t=(a==="|")?"||":(a===0?"0":(a>0?"+":"−")); S.draw.text(c,t,L+cw*(i+1),y+rh/2,{size:14,color:a==="|"?P.red:P.ink}); }
  });
  S.draw.line(c,L,y0,L,y0+h,P.ink,1.5);
  ctx.restore();
}
function sg(v){ return v>1e-12?1:(v<-1e-12?-1:0); }

/* <v8 m4-c05-parabole-signe> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : l'axe des x est le niveau de l'eau ; une bille suit la parabole, hors de l'eau f(x) > 0 (vert), sous l'eau f(x) < 0 (rouge) ; le tableau de signes se remplit juste dessous, colonne par colonne, à la même échelle */
var rond = function(v){ return Math.abs(v * 100 - Math.round(v * 100)) < 1e-7; }, nb = function(v){ return D.nz(v, 2); };
/* racines distinctes, triées */
function racines(a, b, c){ var de = b * b - 4 * a * c, r; if (Math.abs(de) < 1e-9) return [-b / (2 * a)]; if (de < 0) return []; r = Math.sqrt(de); return [(-b - r) / (2 * a), (-b + r) / (2 * a)].sort(function(p, q){ return p - q; }); }
function trinome(a, b, c){ var s = ""; [[a, "x^{2}"], [b, "x"], [c, ""]].forEach(function(z){ var v = +z[0].toFixed(1), m = Math.abs(v); if (!m) return; s += (s ? (v < 0 ? " − " : " + ") : v < 0 ? "−" : "") + (m === 1 && z[1] ? "" : D.nz(m, 1) + (z[1] ? "\u202f" : "")) + z[1]; }); return s || "0"; }
SFA.sim({
  id: "m4-c05-parabole-signe", ch: "c05", tag: "Classique",
  titre: "Le signe d'un trinôme se lit sur la parabole",
  resume: "L'axe des x est le niveau de l'eau : f(x) = x² − x − 6 est négatif sous l'eau, entre les racines −2 et 3, et positif partout ailleurs.",
  but: "Fais glisser la bille le long de la parabole et regarde quand elle passe sous l'eau. Puis attrape le sommet pour monter ou descendre la courbe, et change a, b et c : le tableau de signes suit.",
  aRetenir: "Un trinôme a le signe de a à l'extérieur des racines et le signe contraire de a entre les racines. Sans racine (Δ < 0), il garde partout le signe de a. Avec une racine double, il garde le signe de a, sauf en cette racine où il vaut 0.",
  piege: "Ne retiens pas « négatif entre les racines » : c'est vrai seulement si a > 0. Entre les racines, le signe est le contraire de celui de a. Regarde donc d'abord le signe de a.",
  build: function(k, S){
    var VH = 616, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 26;
    var st = {a: 1, b: -1, c: -6, x: -3.4, ph: 0, T: 0, hold: 0, HX: 5.5, HY: 9.4, drag: null, spl: [], sg: 1};
    var sa = k.slider("a", -3, 3, 0.5, 1, "", function(v){ stop(); if (v === 0) v = st.a > 0 ? -0.5 : 0.5; st.a = v; sa.set(v); });
    var sb = k.slider("b", -6, 6, 1, -1, "", function(v){ stop(); st.b = v; }), sc = k.slider("c", -8, 8, 1, -6, "", function(v){ stop(); st.c = v; });
    k.button("Retourner la parabole", function(){ stop(); st.a = -st.a; st.b = -st.b; st.c = -st.c; sync(); });
    var demo = D.demo(k, function(){ st.spl = []; drive(0); }), ro = k.readouts(["Racines", "Signe de a", "f(x) > 0 sur", "f(x) < 0 sur"]), nt = D.note(k);
    function sync(){ sa.set(st.a); sb.set(st.b); sc.set(st.c); }
    function stop(){ if (!demo.on) return; demo.stop(); var tt = demo.t; st.a = tt < 15.6 ? 1 : -1; st.b = -st.a; st.c = tt < 15.6 ? -6 : tt < 20.2 ? 6 : -2; sync(); st.hold = 0; phase(); }
    function f(x){ return st.a * x * x + st.b * x + st.c; }
    /* partie visible de la parabole : milieu m et demi-largeur h */
    function vis(){ var m = -st.b / (2 * st.a), kk = f(m), h = Math.sqrt(Math.max(0.05, (st.HY * 0.95 - kk * (st.a > 0 ? 1 : -1)) / Math.abs(st.a))); return {m: m, h: Math.min(h, st.HX * 0.94 - Math.abs(m)), k: kk}; }
    function phase(){ var q = vis(); st.ph = Math.acos(D.clamp((q.m - st.x) / Math.max(0.1, q.h), -1, 1)); st.sg = 1; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var K = [[0, -3.4], [1.5, -3.1], [4, -2], [5.4, -2], [9.2, 3], [10.8, 3], [13.2, 4.4], [17.3, 4.4], [19.8, 0.5], [22.2, 0.5], [25.6, -1.5]], i, s = 1 - 2 * D.ease(D.u(t, 15.6, 17.2)); if (Math.abs(s) < 0.02) s = s < 0 ? -0.02 : 0.02;
      for (i = 1; i < K.length; i++) if (t >= K[i - 1][0]) st.x = D.lerp(K[i - 1][1], K[i][1], K[i][1] === K[i - 1][1] ? 0 : D.ease(D.u(t, K[i - 1][0], K[i][0])) * 0.35 + D.u(t, K[i - 1][0], K[i][0]) * 0.65); st.a = s; st.b = -s; st.c = -6 * s - 8 * D.ease(D.u(t, 20.2, 22)); st.HX = 5.5; st.HY = 9.4; sync(); }
    function titre(t){ return D.titre(t, [[0, "Où f(x) est-il négatif ?", ["l'axe des x est le niveau de l'eau"]], [1.7, [["Hors de l'eau : f(x) > 0", D.GREEN]], ["la bille est au-dessus de l'axe des x"]], [4, "x = −2 : f(x) = 0", ["la parabole traverse la surface : c'est une racine", "elle traverse la surface : une racine"]],
        [5.6, [["Sous l'eau : f(x) < 0", D.RED]], ["la bille est au-dessous de l'axe des x"]], [9.2, "x = 3 : f(x) = 0", ["deuxième racine : la bille refait surface"]], [11, [["f(x) < 0 sur ]−2 ; 3[", D.RED]], ["entre les racines : le signe contraire de a", "entre les racines : signe contraire de a"]],
        [13.4, [["Dehors : le signe de a", D.GREEN]], ["a = 1 > 0, donc f(x) > 0 avant −2 et après 3", "a = 1 : f(x) > 0 avant −2 et après 3"]], [15.6, "Et si a est négatif ?", ["mêmes racines, mais la parabole se retourne"]], [17.4, [["a = −1 : f(x) > 0 sur ]−2 ; 3[", D.GREEN]], ["les signes s'inversent, la règle reste la même"]],
        [20.2, "Et s'il n'y a pas de racine ?", ["on abaisse la parabole : c passe de 6 à −2"]], [22.2, [["f(x) < 0 pour tout x", D.RED]], ["Δ = −7 : aucune racine, partout le signe de a", "Δ = −7 : partout le signe de a"]]]); }
    /* ---- gestes : la bille règle x, le sommet règle c ---- */
    c.pointer(function(type, q){ var p = V.pt(q), a = G.a; if (!a) return; var v = vis(), sx = a.X(v.m), sy = a.Y(v.k), zs = Math.hypot(p.x - sx, p.y - sy) < 20 && Math.hypot(p.x - a.X(st.x), p.y - a.Y(f(st.x))) > 15, z = p.x > a.L - 6 && p.x < a.R + 6 && p.y > a.T - 6 && p.y < a.B + 6;
      if (type === "move"){ c.cv.style.cursor = zs && !demo.on ? "ns-resize" : z ? "grab" : "default"; return; } if (type === "down" && z){ st.drag = zs && !demo.on ? "c" : "x"; stop(); st.c0 = st.c - a.iy(p.y); }
      if (st.drag === "c" && type !== "up"){ st.c = D.clamp(Math.round(st.c0 + a.iy(p.y)), -8, 8); sc.set(st.c); k.redraw(); } else if (st.drag === "x" && type !== "up"){ v = vis(); st.x = Math.round(D.clamp(a.ix(p.x), v.m - v.h, v.m + v.h) * 10) / 10; phase(); st.hold = 3.5; k.redraw(); } if (type === "up") st.drag = null; });
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, R = racines(st.a, st.b, st.c), n = R.length, sa1 = st.a > 0 ? 1 : -1, de = st.b * st.b - 4 * st.a * st.c, i, mor = on && (t > 15.6 && t < 17.2 || t > 20.2 && t < 22), ex = R.every(rond);
      function iv(s){ var e = ex ? nb : function(v){ return D.fx(v, 2); }, o; if (!n) return sa1 === s ? "ℝ" : "∅"; if (n === 1) return sa1 === s ? "]−∞ ; " + e(R[0]) + "[ ∪ ]" + e(R[0]) + " ; +∞[" : "∅"; o = sa1 === s ? "]−∞ ; " + e(R[0]) + "[ ∪ ]" + e(R[1]) + " ; +∞[" : "]" + e(R[0]) + " ; " + e(R[1]) + "["; return o; }
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (n === 2) D.head(ctx, W, [["f(x) " + (sa1 > 0 ? "< 0" : "> 0") + " sur " + (ex ? iv(-sa1) : "]x_{1} ; x_{2}["), sa1 > 0 ? D.RED : D.GREEN]], ex ? ["entre les racines : le signe contraire de a", "entre les racines : signe contraire de a"] : ["x_{1} ≈ " + D.fx(R[0], 2) + " et x_{2} ≈ " + D.fx(R[1], 2) + " : signe contraire de a", "x_{1} ≈ " + D.fx(R[0], 2) + " et x_{2} ≈ " + D.fx(R[1], 2)]);
      else if (n === 1) D.head(ctx, W, [["f(x) " + (sa1 > 0 ? "> 0" : "< 0") + " sauf en x " + (ex ? "= " + nb(R[0]) : "≈ " + D.fx(R[0], 2)), sa1 > 0 ? D.GREEN : D.RED]], ["Δ = 0 : la parabole effleure l'eau, racine double", "Δ = 0 : racine double"]);
      else D.head(ctx, W, [["f(x) " + (sa1 > 0 ? "> 0" : "< 0") + " pour tout x", sa1 > 0 ? D.GREEN : D.RED]], ["Δ = " + nb(de) + " : aucune racine, partout le signe de a", "Δ = " + nb(de) + " : partout le signe de a"]);
      /* ---- le bassin ---- */
      var y0 = 90, y1 = 490, L = mob ? 50 : 62, Rr = W - (mob ? 24 : 28); D.card(ctx, 10, y0, W - 20, y1 - y0); var a = G.a = {L: L, R: Rr, T: y0 + 40, B: y1 - 10}; a.X = function(x){ return L + (x + st.HX) / (2 * st.HX) * (Rr - L); }; a.Y = function(y){ return (a.T + a.B) / 2 - y / (2 * st.HY) * (a.B - a.T); }; a.ix = function(p){ return -st.HX + (p - L) / (Rr - L) * 2 * st.HX; }; a.iy = function(p){ return ((a.T + a.B) / 2 - p) / (a.B - a.T) * 2 * st.HY; };
      var ye = a.Y(0), wL = 11, wR = W - 11; ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, y1 - y0 - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, ye, dk ? [[0, "#18263e"], [1, "#1f3250"]] : [[0, "#ffffff"], [1, "#eef5fb"]]); ctx.fillRect(10, y0, W, ye - y0); ctx.fillStyle = D.lin(ctx, 0, ye, 0, y1, dk ? [[0, "#1c4a72"], [0.5, "#143656"], [1, "#0f2743"]] : [[0, "#bfe0f3"], [0.5, "#93c4e4"], [1, "#6ea9d2"]]);
        ctx.beginPath(); ctx.moveTo(wL, y1); for (i = wL; i <= wR; i += 6) ctx.lineTo(i, ye + 1.3 * Math.sin(i * 0.05 + st.T * 1.7)); ctx.lineTo(wR, y1); ctx.closePath(); ctx.fill(); ctx.strokeStyle = dk ? "rgba(255,255,255,.07)" : "rgba(255,255,255,.35)"; ctx.lineWidth = 2; for (var r = 1; r < 5; r++){ ctx.beginPath(); for (i = wL; i <= wR; i += 8){ var yy = ye + r * 38 + 3 * Math.sin(i * 0.03 + st.T * (0.8 + r * 0.1) + r * 2); if (i === wL) ctx.moveTo(i, yy); else ctx.lineTo(i, yy); } ctx.stroke(); } });
      var we = D.T(ctx, "f(x) = " + trinome(st.a, st.b, st.c), 24, y0 + 21, {s: mob ? 15.5 : 17, w: 800, a: "left"}), tn = D.pick(ctx, ["axe des x = niveau de l'eau", "axe des x = eau", ""], 13, 700, W - 60 - we); if (tn) D.T(ctx, tn, W - 24, y0 + 21, {s: 13, w: 700, a: "right", c: D.BLUE});
      /* règle graduée à x = 0 : hauteur au-dessus de l'eau */
      var xr = a.X(0), pas = D.nice(st.HY / 3.6), px = D.nice(st.HX / 4.5), y; D.raw(ctx, function(){ for (i = -Math.floor(st.HY / pas); i <= st.HY / pas; i++){ var u = Math.max(a.T - 6, a.Y((i + 1) * pas)), w = Math.min(a.B + 4, a.Y(i * pas)); if (w > u){ ctx.fillStyle = i % 2 ? (dk ? "#40557a" : "#ffffff") : (dk ? "#5a7098" : "#cfd8e3"); ctx.fillRect(xr - 4, u, 8, w - u); } } ctx.strokeStyle = dk ? "#7f93b5" : "#8b98a9"; ctx.lineWidth = 1; ctx.strokeRect(xr - 4, a.T - 6, 8, a.B - a.T + 10); });
      function croise(y){ var m = -st.b / (2 * st.a), q = (y - f(m)) / st.a; if (q < 0) return false; q = Math.sqrt(q); return [m - q, m + q].some(function(z){ return Math.abs(a.X(z) - xr + 16) < 17; }); }
      for (i = -Math.floor(st.HY / pas); i <= st.HY / pas; i++) if (i && Math.abs(i * pas) < st.HY * 0.97 && Math.abs(a.Y(f(a.ix(xr - 17))) - a.Y(i * pas)) > 17 && Math.abs(a.X(st.x) - xr + 10) > 22 && !croise(i * pas)) D.T(ctx, D.nz(i * pas, 1), xr - 9, a.Y(i * pas), {s: 12.4, w: 700, a: "right", c: i < 0 ? "#1d4468" : D.MUT});
      D.line(ctx, [[wL, ye], [wR, ye]], D.INK, 2); var tks = [["x", wR - 13, ye - 11, D.INK]];
      for (i = -Math.floor(st.HX / px); i <= st.HX / px; i++) if (i && a.X(i * px) > 20 && a.X(i * px) < W - 20 && !R.some(function(z){ return Math.abs(a.X(z) - a.X(i * px)) < 24 && Math.abs(z - i * px) > 1e-6; })){ var est = R.some(function(z){ return Math.abs(z - i * px) < 1e-6; }); D.line(ctx, [[a.X(i * px), ye], [a.X(i * px), ye + 5]], D.INK, 1.4); if (!est && Math.abs(a.Y(f(i * px)) - ye - 15) > 15) tks.push([D.nz(i * px, 1), a.X(i * px), ye + 15, "#1d4468"]); }
      /* la parabole : tube vert hors de l'eau, rouge sous l'eau */
      ctx.save(); ctx.beginPath(); ctx.rect(wL, y0 + 34, wR - wL, y1 - y0 - 34); ctx.clip(); var cu = [-st.HX * 1.1].concat(R, [st.HX * 1.1]); for (i = 0; i < cu.length - 1; i++){ var P = [], x0 = cu[i], x9 = cu[i + 1], q; for (q = 0; q <= 80; q++){ var xx = x0 + (x9 - x0) * q / 80, fy = f(xx); if (Math.abs(fy) < st.HY * 1.6) P.push([a.X(xx), a.Y(fy)]); } if (P.length > 1){ var col = f((x0 + x9) / 2) > 0 ? D.GREEN : D.RED; if (n === 1 || !n) col = sa1 > 0 ? D.GREEN : D.RED; D.line(ctx, P, D.dk(ctx) ? "#0b1524" : "#ffffff", 10); D.line(ctx, P, col, 6.5); D.raw(ctx, function(){ D.line(ctx, P.map(function(z){ return [z[0] - 1, z[1] - 1.2]; }), "rgba(255,255,255,.35)", 1.6); }); } } ctx.restore();
      R.forEach(function(z, j){ if (Math.abs(z) < st.HX){ D.raw(ctx, function(){ D.disc(ctx, a.X(z), ye, 7, dk ? "#0f1b2e" : "#ffffff"); }); ctx.strokeStyle = D.INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(a.X(z), ye, 6, 0, 6.2832); ctx.stroke(); } });
      /* éclaboussures quand la bille traverse la surface, bulles quand elle est immergée */
      var bx = a.X(st.x), fb = f(st.x), by = a.Y(fb), dess = Math.abs(fb) < 1e-6 ? 0 : fb > 0 ? 1 : -1, xq = Math.round(st.x * 10) / 10, fq = f(xq), cb = dess > 0 ? D.GREEN : dess < 0 ? D.RED : D.INK; R.forEach(function(z){ var dq = Math.abs(st.x - z) * (Rr - L) / (2 * st.HX); if (dq < 26){ ctx.save(); ctx.strokeStyle = D.rgba("#1a5fa8", 0.55 * (1 - dq / 26)); ctx.lineWidth = 2; [9, 17].forEach(function(e){ ctx.beginPath(); ctx.ellipse(a.X(z), ye, e + dq * 0.8 + 3 * Math.sin(st.T * 4), 2.5 + e * 0.12, 0, 0, 6.2832); ctx.stroke(); }); ctx.restore(); } });
      if (dess < 0 && by - ye > 24) D.raw(ctx, function(){ for (i = 0; i < 6; i++){ var ub = (st.T * 0.45 + i / 6) % 1, yy = by - 12 - ub * (by - ye - 16); ctx.strokeStyle = "rgba(255,255,255," + (0.75 * (1 - ub * 0.6)).toFixed(2) + ")"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(bx + 5 * Math.sin(ub * 9 + i * 2) + (i % 2 ? 6 : -6), yy, 1.8 + (i % 3) * 0.9, 0, 6.2832); ctx.stroke(); } });
      if (Math.abs(by - ye) > 24) D.arrow(ctx, bx, ye, bx, by + (dess > 0 ? 13 : -13), cb, 3, 10);
      D.raw(ctx, function(){ D.disc(ctx, bx, by, 11.5, dk ? "#0b1524" : "#ffffff"); D.disc(ctx, bx, by, 10, D.rad(ctx, bx - 3, by - 4, 1, 12, [[0, "#ffe9b0"], [0.5, "#f0a83a"], [1, "#b56a08"]])); }); if (!on && !st.drag) D.appel(ctx, bx, by, 12, "#b56a08", st.T);
      /* étiquette f(x), du côté libre de la flèche */
      var va = "f(" + D.nz(xq, 1) + ")" + (Math.abs(fq * 100 - Math.round(fq * 100)) < 1e-6 ? " = " : " ≈ ") + nb(fq), pr = n ? R.slice().sort(function(p, q){ return Math.abs(p - st.x) - Math.abs(q - st.x); })[0] : -st.b / (2 * st.a) + (st.x > 0 ? -1 : 1) * 99, cot = n ? (pr > st.x ? -1 : 1) : st.x > -st.b / (2 * st.a) ? 1 : -1, loin = Math.abs(by - ye) >= 64, ty = !dess ? ye - 30 : loin ? (by + ye) / 2 : by + dess * (n ? 7 : 24), wt = D.tagW(ctx, va, 14), room = cot < 0 ? bx - 30 : W - 30 - bx;
      if (dess && n === 2 && st.x > R[0] && st.x < R[1]){ var mv = -st.b / (2 * st.a), hw = Math.sqrt(Math.max(0, (a.iy(ty) - f(mv)) / st.a)); room = (cot < 0 ? bx - a.X(mv - hw) : a.X(mv + hw) - bx) - 26; }
      if (wt > room && dess){ va = (rond(fq) ? "" : "≈ ") + nb(fq); wt = D.tagW(ctx, va, 14); } var xt = D.clamp(bx + cot * ((n ? 15 : loin ? 12 : 16) + wt / 2), 14 + wt / 2, W - 14 - wt / 2); if (wt <= room + 8 || !dess) D.tag(ctx, va, xt, ty, {s: 14, c: cb}); else xt = -999; tks.forEach(function(z){ if (Math.abs(z[1] - xt) > wt / 2 + 13 || Math.abs(z[2] - ty) > 21) if (Math.hypot(z[1] - bx, z[2] - by) > 20) D.T(ctx, z[0], z[1], z[2], {s: z[0] === "x" ? 14 : 12.4, w: z[0] === "x" ? 800 : 700, c: z[3]}); });
      if (!on && st.drag !== "x"){ var v = vis(), sx = a.X(v.m), sy = a.Y(v.k); if (Math.hypot(sx - bx, sy - by) > 24){ D.dot(ctx, sx, sy, D.VI, 6.5); D.arrow(ctx, sx, sy + sa1 * 11, sx, sy + sa1 * 27, D.VI, 2.6, 8); } }
      ctx.restore();
      /* ---- tableau de signes, à la même échelle que le bassin ---- */
      var t0 = y1 + 8, th = VH - 10 - t0, r1 = t0 + 25, r2 = t0 + 74, ym = t0 + 47; D.card(ctx, 10, t0, W - 20, th); var C = R.map(function(z){ return a.X(z); }), gap = ex ? 54 : 66; if (n === 2 && C[1] - C[0] < gap){ var mi = (C[0] + C[1]) / 2; C = [mi - gap / 2, mi + gap / 2]; } C = C.map(function(z, j){ return D.clamp(z, L + (ex ? 50 : 62) + (n === 2 ? j * gap : 0), Rr - (ex ? 50 : 62) - (n === 2 ? (1 - j) * gap : 0)); });
      D.T(ctx, "x", mob ? 29 : 34, r1, {s: 15, w: 800}); D.T(ctx, "f(x)", mob ? 30 : 35, r2, {s: 15, w: 800}); D.line(ctx, [[16, ym], [W - 16, ym]], D.rgba("#5f6b7a", 0.5), 1.2); D.line(ctx, [[L - 1, t0 + 8], [L - 1, t0 + th - 8]], D.rgba("#5f6b7a", 0.5), 1.2); D.T(ctx, "−∞", L + 5, r1, {s: 14.5, w: 700, a: "left", c: D.MUT}); D.T(ctx, "+∞", Rr + 4, r1, {s: 14.5, w: 700, a: "right", c: D.MUT});
      var bo = [L].concat(C, [Rr + 6]), seen = on && t < 13.2, al = mor ? 0.25 : 1; ctx.save(); ctx.globalAlpha = al; for (i = 0; i <= n; i++){ var sgn = n === 2 && i === 1 ? -sa1 : sa1, vu = !seen || (i === 0 ? t > 1.7 : st.x > R[i - 1] + 0.05), cs = sgn > 0 ? D.GREEN : D.RED; if (!vu) continue; ctx.fillStyle = D.rgba(cs, 0.14); ctx.fillRect(bo[i] + 1, ym + 1, bo[i + 1] - bo[i] - 2, t0 + th - ym - 9); var cx = (bo[i] + bo[i + 1]) / 2; D.line(ctx, [[cx - 8, r2], [cx + 8, r2]], cs, 4); if (sgn > 0) D.line(ctx, [[cx, r2 - 8], [cx, r2 + 8]], cs, 4); }
      C.forEach(function(z, j){ var vu = !seen || st.x > R[j] - 0.02; D.line(ctx, [[z, ym], [z, t0 + th - 8]], D.rgba("#5f6b7a", 0.6), 1.4); if (!vu) return; D.T(ctx, (rond(R[j]) ? "" : "≈ ") + (rond(R[j]) ? nb(R[j]) : D.fx(R[j], 2)), z, r1, {s: 15, w: 800}); D.raw(ctx, function(){ D.disc(ctx, z, r2, 11, dk ? "#16243a" : "#ffffff"); }); D.T(ctx, "0", z, r2 + 0.5, {s: 17, w: 800}); }); ctx.restore();
      V.end();
      var f1 = !on || t >= 9.2 && t < 15.6 || t >= 17.4 && t < 20.2 || t >= 22.2, f2 = !on || t >= 13.4 && t < 15.6 || t >= 17.4 && t < 20.2 || t >= 22.2, f3 = f2 || t >= 11 && t < 15.6, pre = ex || n < 1 ? "" : "≈ ";
      ro.set(0, !f1 ? "?" : n ? R.map(function(z){ return (rond(z) ? "" : "≈ ") + (rond(z) ? nb(z) : D.fx(z, 2)); }).join(" et ") : "aucune"); ro.set(1, mor ? "?" : sa1 > 0 ? "a > 0" : "a < 0"); ro.set(2, f2 ? (iv(1).length > 1 ? pre : "") + iv(1) : "?"); ro.set(3, f3 ? (iv(-1).length > 1 ? pre : "") + iv(-1) : "?");
      if (on) nt(t < 13.4 ? "La bille suit la parabole. Sa hauteur au-dessus de l'eau est f(x) : positive dehors, négative dessous." : t < 20.2 ? "Au tableau de signes : le signe de a aux deux bouts, le signe contraire entre les racines." : "Quand la parabole ne touche pas l'axe des x, le tableau n'a qu'une seule colonne.");
      else nt(n === 2 ? "Δ = " + nb(de) + " > 0 : deux racines. f(x) a le signe de a (" + (sa1 > 0 ? "positif" : "négatif") + ") à l'extérieur, le signe contraire entre les racines." : n === 1 ? "Δ = 0 : une racine double. f(x) garde le signe de a (" + (sa1 > 0 ? "positif" : "négatif") + ") de chaque côté et vaut 0 en ce seul point." : "Δ = " + nb(de) + " < 0 : aucune racine. La parabole reste " + (sa1 > 0 ? "hors de l'eau" : "sous l'eau") + ", f(x) a partout le signe de a.");
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { var R = racines(st.a, st.b, st.c), mx = 0, m = -st.b / (2 * st.a), kk = Math.abs(f(m)), e = Math.min(1, dt * 6); R.forEach(function(z){ mx = Math.max(mx, Math.abs(z)); }); var X1 = Math.max(5.5, mx * 1.22 + 0.6, Math.abs(m) + 2.5), Y9 = Math.max(9.4, kk * 1.22 + 1.6); if (st.drag !== "c"){ st.HX += (X1 - st.HX) * e; st.HY += (Y9 - st.HY) * e; }
        if (st.hold > 0){ if (!st.drag) st.hold -= dt; } else if (st.drag !== "x"){ st.ph += dt * 0.75; var q = vis(); st.x = q.m - q.h * Math.cos(st.ph); } else { q = vis(); st.x = D.clamp(st.x, q.m - q.h, q.m + q.h); } }
      render(); }).play();
  }
});
})();
/* </v8 m4-c05-parabole-signe> */

/* ---------- tableau de signes d'un produit ---------- */
/* <v8 m4-c05-tableau-produit> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : l'axe des x est une voie ferrée ; chaque facteur est un signal planté à sa racine, rouge « − » avant le passage du train, vert « + » après ; le tableau de signes se remplit colonne par colonne à la même échelle, puis la dernière ligne donne la solution */
var fac = function(r){ return !r ? "x" : r > 0 ? "x − " + D.nz(r, 1) : "x + " + D.nz(-r, 1); }, sgn = function(v){ return Math.abs(v) < 1e-9 ? 0 : v > 0 ? 1 : -1; };
SFA.sim({
  id: "m4-c05-tableau-produit", ch: "c05", tag: "Méthode",
  titre: "Construire le tableau de signes d'un produit",
  resume: "Un train passe trois signaux : à chaque racine, un facteur change de signe. (x + 2)(x − 1)(x − 3) > 0 sur ]−2 ; 1[ ∪ ]3 ; +∞[.",
  but: "Fais avancer le train : quel facteur change de signe à chaque signal ? Déplace ensuite les signaux (les racines), même deux au même endroit, et prévois le signe du produit avant de le lire.",
  aRetenir: "Chaque facteur x − r est négatif avant r, nul en r, positif après. Dans chaque colonne, on multiplie les signes : un nombre impair de signes − donne −, un nombre pair donne +. On lit la solution sur la dernière ligne : crochets fermés aux racines pour ≥ et ≤, ouverts pour > et <.",
  piege: "Une racine double ne change pas le signe du produit : deux facteurs changent de signe en même temps. Et pour ≥ 0 ou ≤ 0, les racines sont des solutions : crochets fermés.",
  build: function(k, S){
    var VH = 620, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28, X0 = 5.4;
    var st = {r: [-2, 1, 3], op: ">", x: -5, dir: 1, T: 0, hold: 0, drag: null, roue: 0, fl: [0, 0, 0]};
    var sl = [0, 1, 2].map(function(i){ return k.slider("Racine r" + "₁₂₃".charAt(i) + " du facteur (x − r" + "₁₂₃".charAt(i) + ")", -4, 4, 1, st.r[i], "", function(v){ stop(); st.r[i] = v; }); });
    var so = k.seg("Inéquation", [[">", "P(x) > 0"], ["≥", "≥ 0"], ["<", "< 0"], ["≤", "≤ 0"]], ">", function(v){ stop(); st.op = v; });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Position du train", "P(x)", "Signes − dans la colonne", "Solutions"]), nt = D.note(k);
    function stop(){ if (!demo.on) return; st.r[2] = demo.t < 18.6 ? 3 : 1; demo.stop(); sl.forEach(function(s, i){ s.set(st.r[i]); }); so.set(st.op); st.hold = 2; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var K = [[0, -5], [4, -2], [5, -2], [7.2, 1], [8, 1], [9.8, 3], [10.5, 3], [12.8, 5], [18.6, 5], [18.7, -5], [20.2, -5], [22.3, 1], [23.4, 1], [25.6, 5]], i; for (i = 1; i < K.length; i++) if (t >= K[i - 1][0]) st.x = D.lerp(K[i - 1][1], K[i][1], K[i][1] === K[i - 1][1] ? 0 : D.u(t, K[i - 1][0], K[i][0]));
      st.r = [-2, 1, D.lerp(3, 1, D.ease(D.u(t, 18.8, 20)))]; st.op = t >= 14.5 && t < 18.6 ? "≥" : ">"; sl.forEach(function(s, j){ s.set(st.r[j]); }); if (so.value !== st.op) so.set(st.op); st.dir = 1; }
    function titre(t){ return D.titre(t, [[0, "Où (x + 2)(x − 1)(x − 3) > 0 ?", ["trois facteurs, trois signaux plantés à leurs racines", "un signal à la racine de chaque facteur"]], [1.8, [["À gauche : trois signes −", D.RED]], ["(−) × (−) × (−) : le produit est négatif"]], [4, "x = −2 : x + 2 change de signe", ["le produit vaut 0, puis change de signe aussi"]],
        [5.6, [["Deux signes − : produit positif", D.GREEN]], ["(+) × (−) × (−) = +, entre −2 et 1"]], [7.2, "x = 1 : x − 1 change de signe", ["il ne reste qu'un signe − : produit négatif"]], [9.8, "x = 3 : x − 3 change de signe", ["plus aucun signe − : produit positif"]],
        [11.3, [["P(x) > 0 sur ]−2 ; 1[ ∪ ]3 ; +∞[", D.GREEN]], ["on lit les colonnes + de la dernière ligne"]], [14.5, "Et pour P(x) ≥ 0 ?", ["les racines donnent P(x) = 0 : elles comptent aussi"]], [16.1, [["P(x) ≥ 0 sur [−2 ; 1] ∪ [3 ; +∞[", D.GREEN]], ["aux racines, les crochets sont fermés"]],
        [18.7, "Et deux racines égales ?", ["le signal de x − 3 passe en 1 : P(x) = (x + 2)(x − 1)²", "P(x) = (x + 2)(x − 1)^{2}"]], [22.3, "x = 1 : deux signaux changent", ["deux signes − en moins d'un coup : même signe"]], [24.4, [["P(x) > 0 sur ]−2 ; 1[ ∪ ]1 ; +∞[", D.GREEN]], ["racine double en 1 : le signe ne change pas"]]]); }
    /* ---- solutions : alternance intervalle (pair) et racine (impair) ---- */
    function etude(){ var d = st.r.slice().sort(function(p, q){ return p - q; }).filter(function(v, i, A){ return !i || v - A[i - 1] > 1e-6; }), m = d.length, P = [], F = [[], [], []], j, i, inc = [], g = [], pos = st.op === ">" || st.op === "≥", ferme = st.op === "≥" || st.op === "≤"; for (j = 0; j <= m; j++){ var z = j === 0 ? d[0] - 1 : j === m ? d[m - 1] + 1 : (d[j - 1] + d[j]) / 2, p = 1; for (i = 0; i < 3; i++){ F[i][j] = sgn(z - st.r[i]); p *= F[i][j]; } P[j] = p; }
      for (j = 0; j <= m; j++){ inc.push(pos ? P[j] > 0 : P[j] < 0); if (j < m) inc.push(ferme); } for (i = 0; i < inc.length; i++) if (inc[i]){ var s = i; while (inc[i + 1]) i++; g.push([s, i]); }
      var N = function(v){ return D.nz(v, 1); }, txt = g.map(function(q){ var a = q[0], b = q[1], e = inc.length - 1; if (a === b && a % 2) return "{" + N(d[(a - 1) / 2]) + "}"; return (a % 2 ? "[" + N(d[(a - 1) / 2]) : a ? "]" + N(d[a / 2 - 1]) : "]−∞") + " ; " + (b % 2 ? N(d[(b - 1) / 2]) + "]" : b < e ? N(d[b / 2]) + "[" : "+∞["); }).join(" ∪ "); return {d: d, P: P, F: F, g: g, txt: txt}; }
    /* ---- gestes : le train règle x, chaque signal règle sa racine ---- */
    function tete(i){ return {x: G.X(st.r[i]), y: G.hy[i]}; }
    c.pointer(function(type, q){ var p = V.pt(q), s = -1, i; if (!G.X) return; for (i = 0; i < 3; i++){ var h = tete(i); if (Math.hypot(p.x - h.x, p.y - h.y) < 20) s = i; } var z = p.y > G.y0 + 100 && p.y < G.y1; if (type === "move"){ c.cv.style.cursor = s >= 0 || z ? "ew-resize" : "default"; return; }
      if (type === "down" && (s >= 0 || z)){ stop(); st.drag = s >= 0 ? s : "x"; } if (st.drag !== null && type !== "up"){ var v = G.ix(p.x); if (st.drag === "x"){ st.x = Math.round(D.clamp(v, -5, 5) * 10) / 10; st.hold = 4; } else { st.r[st.drag] = Math.round(D.clamp(v, -4, 4)); sl[st.drag].set(st.r[st.drag]); } k.redraw(); } if (type === "up") st.drag = null; });
    /* ---- dessins ---- */
    function signe(ctx, x, y, s, col, e, w){ D.line(ctx, [[x - e, y], [x + e, y]], col, w); if (s > 0) D.line(ctx, [[x, y - e], [x, y + e]], col, w); }
    function train(ctx, x, y, L){ D.raw(ctx, function(){ var dk = D.dk(ctx), h = L * 0.46, x0 = x - L / 2, r = L * 0.075, i; ctx.save(); ctx.beginPath(); ctx.ellipse(x, y + 2, L * 0.52, 3.4, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(0,0,0,.45)" : "rgba(15,27,45,.24)"; ctx.fill();
        [-0.36, -0.2, 0.2, 0.36].forEach(function(o){ var xx = x + o * L; D.disc(ctx, xx, y - r, r, "#2a313c"); D.disc(ctx, xx, y - r, r * 0.62, "#aeb8c5"); for (i = 0; i < 3; i++){ var a = st.roue + i * 1.047; D.line(ctx, [[xx - Math.cos(a) * r * 0.55, y - r - Math.sin(a) * r * 0.55], [xx + Math.cos(a) * r * 0.55, y - r + Math.sin(a) * r * 0.55]], "#5b6675", 1); } });
        ctx.beginPath(); ctx.moveTo(x0 + 6, y - r * 1.1); ctx.lineTo(x0, y - r * 1.8); ctx.lineTo(x0, y - h + 7); ctx.quadraticCurveTo(x0, y - h, x0 + 7, y - h); ctx.lineTo(x + L * 0.22, y - h); ctx.quadraticCurveTo(x + L * 0.42, y - h, x + L * 0.5, y - h * 0.42); ctx.quadraticCurveTo(x + L * 0.52, y - r * 1.1, x + L * 0.46, y - r * 1.1); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, y - h, 0, y - r, [[0, "#fdfefe"], [0.45, "#d9e1ea"], [1, "#97a5b7"]]); ctx.fill(); ctx.strokeStyle = "rgba(30,45,70,.45)"; ctx.lineWidth = 1; ctx.stroke(); ctx.save(); ctx.clip(); ctx.fillStyle = "#1a5fa8"; ctx.fillRect(x0, y - h * 0.44, L * 1.1, h * 0.13); ctx.fillStyle = "#0f3e73"; ctx.fillRect(x0, y - h * 0.31, L * 1.1, h * 0.05);
        ctx.beginPath(); ctx.moveTo(x + L * 0.24, y - h * 0.88); ctx.quadraticCurveTo(x + L * 0.38, y - h * 0.86, x + L * 0.45, y - h * 0.5); ctx.lineTo(x + L * 0.24, y - h * 0.5); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, y - h, 0, y - h * 0.5, [[0, "#4b6484"], [1, "#1d2f48"]]); ctx.fill(); [-0.42, -0.26, 0.09].forEach(function(o){ D.rr(ctx, x + o * L, y - h * 0.86, L * 0.11, h * 0.34, 3); ctx.fill(); }); ctx.restore(); D.disc(ctx, x + L * 0.475, y - h * 0.3, 2.6, "#fff1c4");
        D.rr(ctx, x - L * 0.1, y - h * 0.88, L * 0.12, h * 0.74, 3); ctx.fillStyle = "rgba(30,45,70,.28)"; ctx.fill(); D.rr(ctx, x - L * 0.08, y - h * 0.82, L * 0.08, h * 0.3, 2); ctx.fillStyle = "#2f4766"; ctx.fill(); ctx.restore(); }); }
    /* signal : tête ronde rouge « − », verte « + », blanche « 0 » ; étiquette du facteur à côté */
    function signal(ctx, x, y, yr, i, s, lab, cot){ D.raw(ctx, function(){ var dk = D.dk(ctx); ctx.fillStyle = D.lin(ctx, x - 2.5, 0, x + 2.5, 0, [[0, "#6c7889"], [0.5, "#c9d1db"], [1, "#5b6675"]]); ctx.fillRect(x - 2.2, y, 4.4, yr - y); D.rr(ctx, x - 9, yr - 5, 18, 6, 2); ctx.fillStyle = "#4a5668"; ctx.fill(); ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } D.disc(ctx, x, y, 16, "#1b2430"); ctx.restore(); var cl = s > 0 ? "#17a06f" : s < 0 ? "#dc3b2e" : "#e8edf3"; D.disc(ctx, x, y, 12.4, D.rad(ctx, x - 3, y - 4, 1, 14, [[0, D.shade(cl, 0.45)], [0.55, cl], [1, D.shade(cl, -0.2)]])); if (s) signe(ctx, x, y, s, "#ffffff", 5.5, 3); else D.T(ctx, "0", x, y + 0.5, {s: 15, w: 800, c: "#13233a"}); });
      D.tag(ctx, lab, x + cot * 21, y, {s: 14, a: cot > 0 ? "left" : "right", c: s > 0 ? D.GREEN : s < 0 ? D.RED : D.INK}); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, E = etude(), d = E.d, m = d.length, i, j, xq = Math.round(st.x * 10) / 10, mor0 = on && t > 18.7 && t < 20.1, s = st.r.map(function(r){ return sgn(mor0 && Math.abs(st.x - r) < 0.03 ? 0 : (mor0 ? st.x : xq) - r); }), sp = s[0] * s[1] * s[2], mor = on && t > 18.7 && t < 20.1, neg = s.filter(function(v){ return v < 0; }).length, pos = st.op === ">" || st.op === "≥", ferme = st.op === "≥" || st.op === "≤";
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); } else D.head(ctx, W, [["P(x) " + st.op + " 0 sur " + E.txt, pos ? D.GREEN : D.RED]], ferme ? ["on lit les colonnes " + (pos ? "+" : "−") + " et les 0 : crochets fermés"] : ["on lit les colonnes " + (pos ? "+" : "−") + " : crochets ouverts aux racines", "colonnes " + (pos ? "+" : "−") + " : crochets ouverts aux racines"]);
      /* ---- la voie et les signaux ---- */
      var y0 = 90, y1 = 376, L = mob ? 62 : 80, R = W - 24, ry = y1 - 58; G.y0 = y0; G.y1 = y1; G.X = function(v){ return L + (v + X0) / (2 * X0) * (R - L); }; G.ix = function(p){ return (p - L) / (R - L) * 2 * X0 - X0; }; G.hy = [y0 + 60, y0 + 98, y0 + 136]; var X = G.X; D.card(ctx, 10, y0, W - 20, y1 - y0); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, y1 - y0 - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, ry, dk ? [[0, "#17243b"], [1, "#22344e"]] : [[0, "#e9f1f9"], [1, "#f7fafc"]]); ctx.fillRect(10, y0, W, ry - y0); ctx.fillStyle = dk ? "#1d2f49" : "#dbe5e6"; ctx.beginPath(); ctx.moveTo(10, ry + 4); ctx.lineTo(10, ry - 26); ctx.bezierCurveTo(W * 0.3, ry - 60, W * 0.5, ry - 12, W * 0.7, ry - 34); ctx.bezierCurveTo(W * 0.85, ry - 50, W * 0.95, ry - 30, W, ry - 36); ctx.lineTo(W, ry + 4); ctx.closePath(); ctx.fill();
        ctx.fillStyle = D.lin(ctx, 0, ry - 2, 0, ry + 14, dk ? [[0, "#3a4860"], [1, "#2a364a"]] : [[0, "#c9c3ba"], [1, "#b3aca2"]]); ctx.fillRect(10, ry - 1, W, 13); for (i = 0; i < 60; i++){ ctx.fillStyle = dk ? "#5a4a3c" : "#8a7462"; ctx.fillRect(12 + i * 13, ry + 2.5, 7, 4.5); } ctx.fillStyle = dk ? "#a9b6c9" : "#5e6a7a"; ctx.fillRect(10, ry, W, 2.6); ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(10, ry + 12, W, 60); });
      for (i = -5; i <= 5; i++){ var rac = d.some(function(z){ return Math.abs(z - i) < 1e-6; }); D.line(ctx, [[X(i), ry + 12], [X(i), ry + 17]], rac ? D.INK : D.MUT, rac ? 2.4 : 1.2); D.T(ctx, D.nz(i, 0), X(i), ry + 27, {s: rac ? 15 : 12.4, w: rac ? 800 : 600, c: rac ? D.INK : D.MUT}); }
      for (i = 0; i < 3; i++){ var lx = X(st.r[i]), cot = lx + 21 + D.tagW(ctx, fac(st.r[i]), 14) > W - 18 || i === 1 && d.length > 1 && st.r[1] > st.r[2] ? -1 : 1; if (lx - 21 - D.tagW(ctx, fac(st.r[i]), 14) < 18) cot = 1; signal(ctx, lx, G.hy[i], ry + 1, i, s[i], on && mor && i === 2 ? "x − ?" : fac(st.r[i]), cot); if (!on && st.drag === null) D.appel(ctx, lx, G.hy[i], 17, D.VI, st.T + i * 0.4); }
      var LT = mob ? 98 : 140, xt = X(st.x); train(ctx, xt - LT * 0.505, ry + 1, LT); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#e8eef8" : "#13233a"; ctx.beginPath(); ctx.moveTo(xt, ry + 9); ctx.lineTo(xt - 6, ry + 19); ctx.lineTo(xt + 6, ry + 19); ctx.closePath(); ctx.fill(); });
      D.T(ctx, "x = " + D.nz(xq, 1), D.clamp(xt, 46, W - 46), ry + 45, {s: 15, w: 800, c: D.INK});
      /* calcul du signe, au-dessus de la voie */
      var sg = function(v){ return v > 0 ? "(+)" : v < 0 ? "(−)" : "0"; }, cc = function(v){ return v > 0 ? D.GREEN : v < 0 ? D.RED : D.INK; }, SP = [[mob ? "signe : " : "signe de P(x) :  ", D.MUT], [sg(s[0]), cc(s[0])], [" × ", D.MUT], [sg(s[1]), cc(s[1])], [" × ", D.MUT], [sg(s[2]), cc(s[2])], ["  =  ", D.MUT], [sp > 0 ? "+" : sp < 0 ? "−" : "0", cc(sp)]]; D.seg(ctx, SP, 24, y0 + 22, mob ? 15 : 17, "left"); ctx.restore();
      /* ---- tableau de signes, à la même échelle que la voie ---- */
      var t0 = y1 + 8, th = VH - 10 - t0; D.card(ctx, 10, t0, W - 20, th); var C = d.map(X), gap = 40, hx = 28, hf = 33, hp = 38, Y = [t0 + 4 + hx / 2], yl = [t0 + 4 + hx]; for (i = 0; i < 3; i++){ Y.push(yl[i] + hf / 2); yl.push(yl[i] + hf); } Y.push(yl[3] + hp / 2); yl.push(yl[3] + hp); for (j = 0; j < m; j++) C[j] = Math.max(C[j], L + 42 + j * gap); for (j = 1; j < m; j++) C[j] = Math.max(C[j], C[j - 1] + gap); for (j = m - 1; j >= 0; j--) C[j] = Math.min(C[j], j === m - 1 ? R - 40 : C[j + 1] - gap);
      var bo = [L].concat(C, [R + 4]), seen = on && (t < 12.8 || t >= 20.1 && t < 25.6), x = st.x, al = mor ? 0.12 : 1; ctx.fillStyle = D.rgba("#1a5fa8", 0.07); ctx.fillRect(14, yl[3], W - 28, hp);
      ["x", fac(st.r[0]), fac(st.r[1]), mor ? "x − ?" : fac(st.r[2]), "P(x)"].forEach(function(z, q){ D.T(ctx, z, (12 + L) / 2 + 1, Y[q], {s: q === 4 ? 16 : 14.5, w: 800, c: q ? D.INK : D.MUT}); }); for (i = 0; i < 4; i++) D.line(ctx, [[16, yl[i]], [W - 16, yl[i]]], D.rgba("#5f6b7a", i === 0 || i === 3 ? 0.55 : 0.22), i === 0 || i === 3 ? 1.4 : 1); D.line(ctx, [[L, t0 + 8], [L, yl[4]]], D.rgba("#5f6b7a", 0.55), 1.4); D.T(ctx, "−∞", L + 5, Y[0], {s: 14, w: 700, a: "left", c: D.MUT}); D.T(ctx, "+∞", R + 2, Y[0], {s: 14, w: 700, a: "right", c: D.MUT});
      ctx.save(); ctx.globalAlpha = al; for (j = 0; j <= m; j++){ var vu = !seen || (j === 0 ? on && t > 1.8 || x > d[0] - 0.02 : x > d[j - 1] + 0.12); if (seen && t >= 20.1 && j === 0) vu = x > -4.6; if (!vu) continue; var mx = (bo[j] + bo[j + 1]) / 2, ici = j === 0 ? x < d[0] : j === m ? x > d[m - 1] : x > d[j - 1] && x < d[j]; if (ici) D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(244,197,66,.13)" : "rgba(224,138,30,.12)"; ctx.fillRect(bo[j] + 1, yl[0] + 1, bo[j + 1] - bo[j] - 2, yl[4] - yl[0] - 2); });
        for (i = 0; i < 3; i++) signe(ctx, mx, Y[i + 1], E.F[i][j], E.F[i][j] > 0 ? D.GREEN : D.RED, 6, 3); var cp = E.P[j] > 0 ? D.GREEN : D.RED; ctx.fillStyle = D.rgba(cp, 0.2); ctx.fillRect(bo[j] + 1, yl[3] + 1, bo[j + 1] - bo[j] - 2, hp - 2); signe(ctx, mx, Y[4], E.P[j], cp, 8, 4.2); }
      function zero(a, b, z){ D.raw(ctx, function(){ D.disc(ctx, a, b, z ? 10.5 : 9, dk ? "#16243a" : "#ffffff"); }); D.T(ctx, "0", a, b + 0.5, {s: z ? 17 : 15, w: 800}); }
      for (j = 0; j < m; j++){ D.line(ctx, [[C[j], yl[0]], [C[j], yl[4]]], D.rgba("#5f6b7a", 0.45), 1.2); if (!mor) D.T(ctx, D.nz(d[j], 1), C[j], Y[0], {s: 15, w: 800}); if (seen && x < d[j] - 0.02) continue; for (i = 0; i < 3; i++) if (Math.abs(st.r[i] - d[j]) < 1e-6) zero(C[j], Y[i + 1]); zero(C[j], Y[4], 1); } ctx.restore();
      /* solution : segments épais et crochets */
      var ys = yl[4] + (t0 + th - yl[4]) / 2 + 1, sol = !on || t >= 11.3 && t < 14.5 || t >= 16.1 && t < 18.7 || t >= 24.4, cs = pos ? D.GREEN : D.RED; D.fit(ctx, ["P(x) " + st.op + " 0"], (12 + L) / 2 + 1, ys, L - 14, {s: 13.5, w: 800, c: sol ? cs : D.MUT}); D.arrow(ctx, L + 4, ys, R + 6, ys, D.rgba("#5f6b7a", 0.7), 1.6, 8);
      if (sol) E.g.forEach(function(q){ var A = q[0] % 2 ? C[(q[0] - 1) / 2] : bo[q[0] / 2], B = q[1] % 2 ? C[(q[1] - 1) / 2] : bo[q[1] / 2 + 1], e = 9, u = 6; if (q[0] === q[1] && q[0] % 2){ D.disc(ctx, A, ys, 6.5, cs); return; } var a0 = q[0] === 0 ? L + 6 : A, b0 = q[1] === 2 * m ? R - 6 : B; D.line(ctx, [[a0, ys], [b0, ys]], cs, 6); function cr(z, dir){ D.line(ctx, [[z + dir * u, ys - e], [z, ys - e], [z, ys + e], [z + dir * u, ys + e]], cs, 3); } if (q[0] > 0) cr(A, q[0] % 2 ? 1 : -1); if (q[1] < 2 * m) cr(B, q[1] % 2 ? -1 : 1); });
      else D.T(ctx, "?", (L + R) / 2, ys, {s: 17, w: 800, c: D.MUT, halo: true, hw: 8});
      V.end();
      var pv = (xq - st.r[0]) * (xq - st.r[1]) * (xq - st.r[2]); ro.set(0, "x = " + D.nz(xq, 1)); ro.set(1, mor || on && t < 1.8 ? "?" : D.nz(pv, 3)); ro.set(2, mor || on && t < 1.8 ? "?" : sp === 0 ? "racine : P(x) = 0" : String(neg) + (neg % 2 ? " (impair)" : " (pair)")); ro.set(3, sol ? E.txt : "?");
      if (on) nt(t < 14.5 ? "Avant sa racine, un facteur est négatif ; après, il est positif. L'avant du train donne la valeur de x." : t < 18.7 ? "Pour ≥ 0, on garde aussi les valeurs où le produit est nul." : "Racine double : deux facteurs changent de signe en même temps, le produit garde son signe.");
      else { var db = m < 3; nt("P(x) = " + d.map(function(r){ var q = st.r.filter(function(z){ return z === r; }).length; return (!r ? "x" : "(" + fac(r) + ")") + ["", "", "²", "³"][q]; }).join("") + ". " + (m === 1 ? "Racine triple : les trois facteurs changent de signe ensemble, le produit aussi." : db ? "Racine double en " + D.nz(st.r[0] === st.r[1] || st.r[0] === st.r[2] ? st.r[0] : st.r[1], 0) + " : le produit n'y change pas de signe." : "Trois racines distinctes : le produit change de signe à chacune.") + " Fais glisser le train ou un signal."); }
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(), xa = st.x; st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.hold > 0){ if (st.drag === null) st.hold -= dt; } else if (st.drag !== "x"){ st.x += st.dir * dt * 1.5; if (st.x > 5){ st.x = 5; st.dir = -1; st.hold = 0.6; } if (st.x < -5){ st.x = -5; st.dir = 1; st.hold = 0.6; } }
      if (Math.abs(st.x - xa) < 2) st.roue += (st.x - xa) * 5; render(); }).play();
  }
});
})();
/* </v8 m4-c05-tableau-produit> */

/* ---------- valeurs interdites ---------- */
SFA.sim({
  id:"m4-c05-valeur-interdite", ch:"c05", tag:"Manipuler",
  titre:"Approcher une valeur interdite",
  resume:"f(x) = (x − p)/(x − q) : fais glisser x vers q et regarde le quotient exploser, avec changement de signe.",
  but:"Fais varier x pour t'approcher de q par la gauche puis par la droite. Que devient f(x) ? Que se passe-t-il pour x = q ?",
  aRetenir:"On ne divise jamais par 0 : x = q est une valeur interdite, il faut l'exclure du domaine. Près de q, |f(x)| devient immense et le signe change de part et d'autre (ici, de signe opposé). Le quotient s'annule en x = p.",
  piege:"Le quotient n'est pas défini en x = q : le crochet doit rester OUVERT sur q, même pour une inéquation ≥ 0. Et on ne multiplie pas « en croix » sans connaître le signe du dénominateur.",
  build:function(k,S){
    var M=window.M4, c=k.canvas(0,{ratio:.78}), geo={};
    var p=k.slider("p (numérateur x − p)",-4,4,1,1,"");
    var q=k.slider("q (dénominateur x − q)",-4,4,1,-2,"");
    var x=k.slider("x",-6,6,0.05,0,"");
    var ro=k.readouts(["x","x − p","x − q","f(x)"]);
    var nt=k.note("","");
    M.grab(c,function(){ return geo.ax?[{id:"x",x:geo.ax.X(x.value),y:geo.ax.Y(0),r:9999}]:[]; },
      function(id,px){ x.set(M.clamp(Math.round(geo.ax.ix(px)*20)/20,-6,6)); k.redraw(); });
    k.draw(function(){
      var Pp=p.value,Q=q.value,X=Math.round(x.value*100)/100, ctx=c.ctx;
      c.clear();
      var ax=geo.ax=S.draw.axes(c,{x0:-6,x1:6,y0:-8,y1:8,xl:"x",yl:"y",stepX:2,stepY:4});
      var f=function(t){ return Math.abs(t-Q)<1e-9?NaN:(t-Pp)/(t-Q); };
      /* bandes de signe sur l'axe x */
      var lo=Math.min(Pp,Q), hi=Math.max(Pp,Q), yy=ax.Y(0);
      function band(x1,x2,col){ var a1=Math.max(x1,-6), a2=Math.min(x2,6); if(a2>a1){ ctx.fillStyle=S.draw.tint(col,.22); ctx.fillRect(ax.X(a1),yy-5,ax.X(a2)-ax.X(a1),10); } }
      if(Pp===Q){ band(-6,6,P.green); } else { band(-6,lo,P.green); band(lo,hi,P.red); band(hi,6,P.green); }
      /* zone interdite */
      ctx.save(); ctx.fillStyle=S.draw.tint(P.red,.12); ctx.fillRect(ax.X(Q)-5,ax.T,10,ax.B-ax.T); ctx.restore();
      S.draw.line(c,ax.X(Q),ax.T,ax.X(Q),ax.B,P.red,1.8,[5,4]);
      M.lab(c,"x = "+F(Q,0)+" interdit",ax.X(Q)+(Q>2?-56:56),ax.T+14,P.red,{size:10.5});
      S.draw.fn(c,ax,function(t){ return Math.abs(t-Q)<0.03?NaN:(t-Pp)/(t-Q); },P.acc,3.2);
      /* zéro du numérateur */
      if(Pp!==Q){ S.draw.dot(c,ax.X(Pp),ax.Y(0),5.5,P.ink); M.lab(c,"f = 0",ax.X(Pp),ax.Y(0)+(Pp<Q?-16:16),P.ink,{size:10}); }
      else { ctx.save(); ctx.beginPath(); ctx.arc(ax.X(Q),ax.Y(1),5,0,7); ctx.fillStyle="#fff"; ctx.fill(); ctx.strokeStyle=P.acc; ctx.lineWidth=2; ctx.stroke(); ctx.restore(); }
      var den=X-Q, forb=Math.abs(den)<1e-9;
      ro.set(0,F(X,2)); ro.set(1,F(X-Pp,2)); ro.set(2,F(den,2));
      var shown;
      if(forb){ shown="ERREUR"; ro.set(3,"non défini"); nt.set("x = "+F(Q)+" : le dénominateur vaut 0. Division par zéro impossible : valeur interdite.","warn");
        M.handle(c,ax.X(X),ax.Y(0),P.red,7); }
      else {
        var y=f(X); shown=Math.abs(y)>=1000?F(y,0):F(y,2); ro.set(3,Math.abs(y)>=1000?F(y,0):F(y,3));
        var col=y>=0?P.green:P.red, py=Math.max(ax.T+6,Math.min(ax.B-6,ax.Y(y)));
        S.draw.line(c,ax.X(X),ax.Y(0),ax.X(X),py,col,1.6,[4,3]);
        M.handle(c,ax.X(X),py,col,7); S.draw.dot(c,ax.X(X),ax.Y(0),3.5,P.grey);
        var txt;
        if(Pp===Q) txt="Ici p = q : f(x) = 1 pour tout x ≠ "+F(Q)+" (la valeur q reste interdite : trou en ("+F(Q)+" ; 1)).";
        else { txt = Math.abs(den)<0.3 ? "Tu es tout près de la valeur interdite : |f(x)| devient très grand, et le signe change de côté." : "f(x) > 0 sur ]−∞ ; "+F(lo)+"[ ∪ ]"+F(hi)+" ; +∞[ ; f(x) < 0 entre "+F(lo)+" et "+F(hi)+" ; f(x) = 0 en x = "+F(Pp)+" ; x = "+F(Q)+" est exclu."; }
        nt.set(txt,"");
      }
      S.draw.display(c,shown,ax.R-60,ax.B-36,{w:110,h:50,caption:"f(x)",color:forb?"#b3261e":"#13233a",size:forb?14:20});
    });
  }
});

/* ---------- domaine avec racine ---------- */
/* <v8 m4-c05-domaine-racine> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (01/01/2027) : une machine à racine carrée reçoit des nombres x sur un tapis, calcule le contenu ax² + bx + c, laisse passer si le contenu est permis et rejette sinon ; chaque essai se reporte sur l'axe, puis tout l'ensemble de définition se colorie */
var trin = function(a, b, c){ var s = ""; [[a, "x²"], [b, "x"], [c, ""]].forEach(function(z){ var m = Math.abs(z[0]); if (!m) return; s += (s ? (z[0] < 0 ? " − " : " + ") : z[0] < 0 ? "−" : "") + (m === 1 && z[1] ? "" : D.nz(m, 1)) + z[1]; }); return s || "0"; };
var juste = function(v){ return Math.abs(v * 100 - Math.round(v * 100)) < 1e-7; }, val = function(v){ return D.nz(v, 2); };
SFA.sim({
  id: "m4-c05-domaine-racine", ch: "c05", tag: "Domaine",
  titre: "Domaine de √(ax² + bx + c) et de 1/√(ax² + bx + c)",
  resume: "Une machine refuse les nombres qui rendent le contenu de la racine négatif : √(x² − 2x − 3) est définie sur ]−∞ ; −1] ∪ [3 ; +∞[.",
  but: "Envoie des nombres x dans la machine : clique sur l'axe ou bouge le curseur. Lesquels sont refusés ? Passe ensuite à 1/√ : que deviennent les racines du trinôme ?",
  aRetenir: "√A existe si A ≥ 0. 1/√A existe si A > 0, car on ne divise pas par 0. L'ensemble de définition (ou domaine) se lit donc sur le signe du trinôme A : le signe de a à l'extérieur des racines, le signe contraire entre les racines.",
  piege: "Pour √A, les racines du trinôme sont comprises (crochets fermés) ; pour 1/√A, elles sont exclues (crochets ouverts). Si Δ < 0 et a < 0, aucun nombre n'est accepté : l'ensemble de définition est vide.",
  build: function(k, S){
    var VH = 620, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28, DP = 2.6;
    var st = {a: 1, b: -2, c: -3, ty: "r", x: 4, p: 0, cv: 99, dom: 1, pts: [], T: 0, hold: 0, HX: 6, Y9: 6, drag: false, bal: false, tapis: 0};
    var sx = k.slider("Nombre x envoyé", -8, 8, 0.5, 4, "", function(v){ stop(); st.x = v; pose(); }), sa = k.seg("a", [[1, "1"], [-1, "−1"], [2, "2"], [-2, "−2"]], 1, function(v){ stop(); st.a = +v; pose(); }), sb = k.slider("b", -8, 8, 1, -2, "", function(v){ stop(); st.b = v; pose(); }), sc = k.slider("c", -12, 12, 1, -3, "", function(v){ stop(); st.c = v; pose(); });
    var sy = k.seg("Fonction", [["r", "√(trinôme)"], ["i", "1/√(trinôme)"]], "r", function(v){ stop(); st.ty = v; pose(); });
    k.button("Envoyer x dans la machine", function(){ stop(); st.p = 0; st.hold = 0; }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Contenu de la racine", "f(x)", "Racines du trinôme", "Ensemble de définition"]), nt = D.note(k);
    function pose(){ st.p = 1; st.hold = 0; }
    function stop(){ if (!demo.on) return; demo.stop(); st.x = Math.round(st.x * 2) / 2; st.bal = false; st.cv = 99; st.dom = 1; st.pts = []; sync(); pose(); }
    function sync(){ sx.set(st.x); if (+sa.value !== st.a) sa.set(st.a); sb.set(st.b); sc.set(st.c); if (sy.value !== st.ty) sy.set(st.ty); }
    function A(x){ return st.a * x * x + st.b * x + st.c; }
    function ok(x){ var v = A(x); return st.ty === "r" ? v > -1e-9 : v > 1e-9; }
    function F(x){ var v = Math.sqrt(Math.max(0, A(x))); return st.ty === "r" ? v : 1 / v; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var e = t < 4.2 ? [1.2, 4] : t < 7.1 ? [4.2, 1] : t < 14.4 ? [7.1, 3] : t < 21.2 ? [15, 3] : [21.4, 1], n = t >= 21.2; st.a = n ? -1 : 1; st.b = n ? 2 : -2; st.c = n ? 3 : -3; st.ty = t >= 14.4 && t < 21.2 ? "i" : "r"; st.x = e[1]; st.p = D.u(t, e[0], e[0] + DP); st.bal = t >= 9.9 && t < 11.4; if (st.bal){ st.x = D.lerp(-6, 6, D.u(t, 9.9, 11.4)); st.p = 0.5; }
      st.cv = t < 9.9 ? -99 : t < 11.4 ? st.x : t < 14.4 ? 99 : t < 16.9 ? -99 : t < 21.2 ? -6 + 12.1 * D.u(t, 16.9, 18.3) : t < 23.2 ? -99 : -6 + 12.1 * D.u(t, 23.2, 24.4); st.dom = t < 11.4 ? 0 : t < 14.4 ? 1 : t < 18.3 ? 0 : t < 21.2 ? 1 : t < 24.4 ? 0 : 1; st.pts = []; if (t >= 4.2 && t < 14.4) st.pts.push(4); if (t >= 7.1 && t < 14.4) st.pts.push(1); if (t >= 9.9 && t < 14.4) st.pts.push(3); st.HX = 6; st.Y9 = 6; sync(); }
    function titre(t){ return D.titre(t, [[0, "Quels x cette racine accepte-t-elle ?", ["f(x) = √{x² − 2x − 3}"]], [1.4, "On essaie x = 4", ["la machine calcule d'abord le contenu de la racine", "elle calcule d'abord le contenu"]], [2.75, [["x = 4 : accepté", D.GREEN]], ["contenu 5 ≥ 0, donc f(4) = √{5} ≈ 2,24"]], [4.2, "On essaie x = 1", ["le contenu sera-t-il positif ?"]], [5.75, [["x = 1 : refusé", D.RED]], ["contenu −4 < 0 : pas de racine carrée"]],
        [7.1, "On essaie x = 3", ["le contenu sera-t-il positif ?"]], [8.6, [["x = 3 : accepté", D.GREEN]], ["contenu 0, et √{0} = 0 existe"]], [9.9, "On essaie tous les x", ["vert : accepté ; rouge : refusé"]], [11.4, [["D = ]−∞ ; −1] ∪ [3 ; +∞[", D.GREEN]], ["ensemble de définition : x² − 2x − 3 ≥ 0"]],
        [14.4, "Et avec 1/√ : même domaine ?", ["on renvoie x = 3 dans la machine"]], [16.5, [["x = 3 : refusé", D.RED]], ["√{0} = 0, et on ne divise pas par 0"]], [18.3, [["D = ]−∞ ; −1[ ∪ ]3 ; +∞[", D.GREEN]], ["contenu strictement positif : crochets ouverts"]],
        [21.2, "Et si a est négatif ?", ["f(x) = √{−x² + 2x + 3}, on essaie x = 1"]], [22.9, [["x = 1 : accepté", D.GREEN]], ["contenu 4 ≥ 0, donc f(1) = √{4} = 2"]], [24.4, [["D = [−1 ; 3]", D.GREEN]], ["a < 0 : le contenu est positif entre les racines"]]]); }
    /* ---- racines et ensemble de définition : liste de morceaux [borne gauche, fermée ?, borne droite, fermée ?] ---- */
    function etude(){ var de = st.b * st.b - 4 * st.a * st.c, R = [], M = [], f = st.ty === "r", I = Infinity; if (de > 0) R = [(-st.b - Math.sqrt(de)) / (2 * st.a), (-st.b + Math.sqrt(de)) / (2 * st.a)].sort(function(p, q){ return p - q; }); else if (de === 0) R = [-st.b / (2 * st.a) + 0];
      if (st.a > 0) M = R.length === 2 ? [[-I, 0, R[0], f], [R[1], f, I, 0]] : R.length && !f ? [[-I, 0, R[0], 0], [R[0], 0, I, 0]] : [[-I, 0, I, 0]]; else if (R.length === 2) M = [[R[0], f, R[1], f]]; else if (R.length && f) M = [[R[0], 1, R[0], 1]]; return {de: de, R: R, M: M, ex: R.every(juste)}; }
    function ecrit(E, nom){ if (!E.M.length) return "∅"; var N = function(v){ if (nom && !E.ex) return v === E.R[0] ? "x_{1}" : "x_{2}"; return E.ex ? val(v) : D.fx(v, 2); }; return E.M.map(function(q){ if (q[0] === q[2]) return "{" + N(q[0]) + "}"; if (q[0] === -Infinity && q[2] === Infinity) return "ℝ"; return (q[0] === -Infinity ? "]−∞" : (q[1] ? "[" : "]") + N(q[0])) + " ; " + (q[2] === Infinity ? "+∞[" : N(q[2]) + (q[3] ? "]" : "[")); }).join(" ∪ "); }
    /* ---- gestes : cliquer ou glisser sur le graphique choisit x ; toucher la machine renvoie x ---- */
    c.pointer(function(type, q){ var p = V.pt(q), a = G.a, z = a && p.y > G.y1 && p.x > a.L - 8 && p.x < a.R + 8, m = D.inBox(G.M, p); if (type === "move"){ c.cv.style.cursor = z ? "ew-resize" : m ? "pointer" : "default"; return; } if (type === "down" && m){ stop(); st.p = 0; st.hold = 0; } if (type === "down" && z){ stop(); st.drag = true; }
      if (st.drag && type !== "up"){ st.x = D.clamp(Math.round(a.ix(p.x) * 2) / 2, -8, 8); sx.set(st.x); pose(); k.redraw(); } if (type === "up" && st.drag){ st.drag = false; st.p = 0; } });
    /* ---- dessins ---- */
    function boule(ctx, x, y, r, col, tx){ D.raw(ctx, function(){ D.disc(ctx, x, y, r + 1.5, "rgba(10,25,45,.28)"); D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.3, y - r * 0.4, r * 0.1, r * 1.15, [[0, D.shade(col, 0.5)], [0.5, col], [1, D.shade(col, -0.28)]])); var s = 16; while (s > 12.2 && D.tw(ctx, tx, s, 800) > 2 * r - 7) s -= 0.3; if (x > 24) D.T(ctx, tx, x, y + 0.5, {s: s, w: 800, c: "#ffffff"}); }); }
    function tapis(ctx, x0, x1, y){ D.raw(ctx, function(){ var i, w = x1 - x0; D.rr(ctx, x0, y, w, 13, 6.5); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + 13, [[0, "#4c596b"], [1, "#28323f"]]); ctx.fill(); ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(255,255,255,.22)"; ctx.lineWidth = 2; for (i = -1; i < w / 14 + 1; i++){ var q = x0 + ((i * 14 + st.tapis) % (w + 28)); ctx.beginPath(); ctx.moveTo(q, y); ctx.lineTo(q - 4, y + 13); ctx.stroke(); } ctx.restore(); for (i = x0 + 9; i < x1; i += 20) D.disc(ctx, i, y + 6.5, 3, "#aab5c3"); }); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, E = etude(), R = E.R, n = R.length, x = st.bal ? Math.round(st.x * 10) / 10 : st.x, v = A(x), o = ok(x), su = st.p >= 0.5, i, inv = st.ty === "i", T0 = trin(st.a, st.b, st.c);
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, [[E.M.length ? "D = " + ecrit(E, 1) : "D est vide", E.M.length ? D.GREEN : D.RED]], !E.M.length ? ["contenu " + (E.de < 0 ? "toujours < 0" : "jamais > 0") + " : aucun x n'est accepté"] : n === 2 && !E.ex ? ["x_{1} ≈ " + D.fx(R[0], 2) + " et x_{2} ≈ " + D.fx(R[1], 2)] : n && (n === 2 || !E.ex || inv || st.a < 0) ? [n === 1 && inv ? "contenu nul en " + val(R[0]) + " : 1/0 impossible" : "ensemble de définition : " + T0 + (inv ? " > 0" : " ≥ 0"), T0 + (inv ? " > 0" : " ≥ 0")] : ["contenu " + (E.de < 0 ? "toujours > 0" : "jamais négatif") + " : tous les x sont acceptés"]);
      /* ---- la machine ---- */
      var y0 = 90, y1 = 348, mw = mob ? 168 : 232, mx = W / 2, xa = mx - mw / 2, xb = mx + mw / 2, ym = y0 + 58, hm = 116, yt = y0 + 148, r = mob ? 17 : 19, yb = yt - r; G.y1 = y1; G.M = [xa, ym, xb, ym + hm]; D.card(ctx, 10, y0, W - 20, y1 - y0); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, y1 - y0 - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, y1, dk ? [[0, "#17243b"], [1, "#1d2e48"]] : [[0, "#f4f8fc"], [1, "#e2eaf3"]]); ctx.fillRect(10, y0, W, y1 - y0); ctx.fillStyle = dk ? "#22324b" : "#cfd9e5"; ctx.fillRect(10, y1 - 16, W, 16); });
      var rad = {q: [T0]}; D.eq(ctx, ["f(x) = ", inv ? {f: [["1"], [rad]]} : rad], 24, y0 + 29, {s: mob ? 16 : 18, a: "left", mx: W - 60});
      /* bac des refusés, pieds, tapis */
      var bw = mob ? 92 : 108, by = y1 - 50; D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, ym + hm, 0, by, [[0, "#8a97a8"], [1, "#b9c3cf"]]); ctx.beginPath(); ctx.moveTo(mx - 34, ym + hm - 2); ctx.lineTo(mx + 34, ym + hm - 2); ctx.lineTo(mx + 26, by - 4); ctx.lineTo(mx - 26, by - 4); ctx.closePath(); ctx.globalAlpha = 0.45; ctx.fill(); ctx.globalAlpha = 1; [xa + 16, xb - 24].forEach(function(z){ ctx.fillStyle = D.lin(ctx, z, 0, z + 8, 0, [[0, "#66748a"], [0.5, "#c5ceda"], [1, "#5a687c"]]); ctx.fillRect(z, ym + hm - 4, 8, y1 - 14 - ym - hm + 4); }); [15, W - 21].forEach(function(z){ ctx.fillStyle = "#7b899c"; ctx.fillRect(z, yt + 8, 6, y1 - 14 - yt - 8); }); });
      tapis(ctx, 14, xa + 6, yt); tapis(ctx, xb - 6, W - 14, yt);
      /* la boule : tapis d'entrée, machine, puis sortie à droite ou chute dans le bac */
      var p = st.p, xe = W - (mob ? 42 : 58), bx, bY = yb, tx = D.nz(x, 1), col = "#4a627f", e; if (p < 0.38) bx = D.lerp(-r, mx - 20, p / 0.38); else if (p < 0.55) bx = mx - 20 + 20 * (p - 0.38) / 0.17; else { e = (p - 0.55) / 0.45; if (o){ bx = D.lerp(mx, xe, D.ease(e)); col = "#12805d"; tx = val(F(x)); } else { bx = mx; var ef = Math.min(1, e * 1.35); bY = yb + (by - 5 - yb) * ef * ef; col = "#c2352a"; } }
      var cache = bY < ym + hm && bx > xa + r + 4 && bx < xb - r - 6; if (!st.bal && !cache && !(p >= 0.55 && !o)) boule(ctx, bx, bY, o && p >= 0.55 ? r + 3 : r, col, tx); if (o && p >= 0.55 && !st.bal) bY -= 3;
      if (!st.bal && !cache && p >= 0.55 && !o) boule(ctx, bx, bY, r, col, tx);
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, by, 0, y1 - 14, [[0, "#d65a4d"], [1, "#a5322a"]]); D.rr(ctx, mx - bw / 2, by + 8, bw, y1 - 14 - by - 8, 4); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.fillRect(mx - bw / 2 + 4, by + 11, bw - 8, 2); D.T(ctx, "refusés", mx, by + 25, {s: 14, w: 800, c: "#ffffff"}); });
      D.T(ctx, "acceptés", (xb + W - 14) / 2 - (mob ? 3 : 1), yt + 30, {s: mob ? 13 : 14, w: 800, c: D.GREEN}); D.T(ctx, mob ? "essai" : "x à tester", (14 + xa) / 2 + 3, yt + 30, {s: 14, w: 800, c: D.MUT});
      /* corps et écran */
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.32)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; } D.rr(ctx, xa, ym, mw, hm, 14); ctx.fillStyle = D.lin(ctx, 0, ym, 0, ym + hm, dk ? [[0, "#5a6f93"], [0.5, "#445779"], [1, "#2f3f5b"]] : [[0, "#f7f9fc"], [0.45, "#d3dce7"], [1, "#a3b1c3"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "rgba(40,60,90,.35)"; ctx.lineWidth = 1; D.rr(ctx, xa + 0.5, ym + 0.5, mw - 1, hm - 1, 14); ctx.stroke();
        [xa, xb - 9].forEach(function(z){ D.rr(ctx, z, yt - 2 * r - 7, 9, 2 * r + 14, 4); ctx.fillStyle = "#33425a"; ctx.fill(); }); D.rr(ctx, xa + 16, ym + 10, mw - 32, hm - 34, 8); ctx.fillStyle = D.lin(ctx, 0, ym, 0, ym + hm, [[0, "#0d2138"], [1, "#15324f"]]); ctx.fill();
        var lg = su && o, lr = su && !o; [[mx - 17, "#dc3b2e", lr], [mx + 17, "#17a06f", lg]].forEach(function(z){ if (z[2]) D.disc(ctx, z[0], ym + hm - 12, 15, D.rad(ctx, z[0], ym + hm - 12, 2, 15, [[0, D.rgba(z[1], 0.7)], [1, D.rgba(z[1], 0)]])); D.disc(ctx, z[0], ym + hm - 12, 7, "#1b2430"); D.disc(ctx, z[0], ym + hm - 12, 5.4, z[2] ? D.shade(z[1], 0.25) : D.shade(z[1], -0.55)); });
        var wS = mw - 42, yS = ym + 24, cR = "#ff9a8d", cG = "#7fe3b9"; D.fit(ctx, ["contenu pour x = " + D.nz(x, 1), "x = " + D.nz(x, 1)], mx, yS, wS, {s: 13.5, w: 700, c: "#a9c0dc"}); D.fit(ctx, [su ? (juste(v) ? "" : "≈ ") + val(v) : p > 0.36 ? "…" : "?"], mx, yS + 24, wS, {s: 25, w: 800, c: su ? (o ? cG : cR) : "#ffffff"});
        D.fit(ctx, [!su ? "≥ 0 ou < 0 ?" : inv && Math.abs(v) < 1e-9 ? "√{0} = 0 : 1/0 refusé" : o ? (inv ? "> 0 : accepté" : "≥ 0 : accepté") : "< 0 : refusé"], mx, yS + 48, wS, {s: 14.5, w: 800, c: !su ? "#a9c0dc" : o ? cG : cR}); }); ctx.restore();
      /* ---- le graphique : contenu en pointillé, f en trait plein, ensemble de définition sur l'axe ---- */
      var yc = y1 + 8; D.card(ctx, 10, yc, W - 20, VH - 10 - yc); var a = G.a = {L: 24, R: W - 24, T: yc + 34, B: VH - 18}, H = st.HX, y9 = st.Y9, yn = -y9 * 0.77, py = D.nice(y9 / 3.1); a.X = function(z){ return a.L + (z + H) / (2 * H) * (a.R - a.L); }; a.ix = function(z){ return (z - a.L) / (a.R - a.L) * 2 * H - H; }; a.Y = function(z){ return a.B - (z - yn) / (y9 - yn) * (a.B - a.T); }; var ye = a.Y(0), px = D.nice(H / 5), cvx = Math.min(H, st.cv);
      D.line(ctx, [[24, yc + 18], [42, yc + 18]], D.BLUE, 3.4); var wl = D.T(ctx, "f(x)", 48, yc + 18, {s: 14, w: 800, a: "left", c: D.BLUE}); D.line(ctx, [[62 + wl, yc + 18], [84 + wl, yc + 18]], "#6236c4", 2, [3, 4]); D.fit(ctx, ["contenu : " + T0, "contenu"], 90 + wl, yc + 18, W - 172 - wl, {s: 14, w: 800, a: "left", c: "#6236c4"}); D.T(ctx, "D", W - 26, yc + 18, {s: 15, w: 800, c: D.GREEN, a: "right"}); D.line(ctx, [[W - 66, yc + 18], [W - 44, yc + 18]], D.GREEN, 6);
      ctx.save(); ctx.beginPath(); ctx.rect(a.L - 6, a.T - 6, a.R - a.L + 12, a.B - a.T + 12); ctx.clip(); D.raw(ctx, function(){ var g = dk ? "rgba(130,160,210,.14)" : "rgba(19,35,58,.07)"; for (i = -Math.floor(H / px); i <= H / px; i++) D.line(ctx, [[a.X(i * px), a.T - 4], [a.X(i * px), a.B + 4]], g, 1); for (i = Math.ceil(yn / py); i <= y9 / py; i++) D.line(ctx, [[a.L, a.Y(i * py)], [a.R, a.Y(i * py)]], g, 1); });
      /* zones refusées puis acceptées, jusqu'où l'on a testé */
      if (cvx > -H){ var cu = [-H].concat(R.filter(function(z){ return z > -H && z < H; }), [H]); for (i = 0; i < cu.length - 1; i++){ var z0 = cu[i], z1 = Math.min(cu[i + 1], cvx); if (z1 <= z0) continue; var acc = ok((cu[i] + cu[i + 1]) / 2); ctx.fillStyle = D.rgba(acc ? D.GREEN : D.RED, acc ? 0.07 : 0.1); ctx.fillRect(a.X(z0), a.T - 4, a.X(z1) - a.X(z0), a.B - a.T + 8); } }
      D.line(ctx, [[a.L - 4, ye], [a.R + 4, ye]], D.INK, 1.6); D.line(ctx, [[a.X(0), a.T - 4], [a.X(0), a.B + 4]], D.INK, 1.3);
      function courbe(g, cl, w, da, fin){ var P = [], z, u; for (i = 0; i <= 400; i++){ z = -H + 2 * H * i / 400; if (z > cvx) break; u = g(z); if (u === null || u > y9 * 1.5 || u < -y9 * 1.5){ if (P.length > 1) D.line(ctx, P, cl, w, da); P = []; } else P.push([a.X(z), a.Y(u)]); } if (P.length > 1) D.line(ctx, P, cl, w, da); }
      courbe(A, "#6236c4", 1.8, [3, 5]); var cur = cvx > -H; if (cur) E.M.forEach(function(q){ var u0 = Math.max(-H, q[0]), u1 = Math.min(cvx, q[2]), P = []; if (u1 < u0) return; if (u0 === u1){ D.disc(ctx, a.X(u0), ye, 5, D.BLUE); return; } for (i = 0; i <= 160; i++){ var w0 = (1 - Math.cos(Math.PI * i / 160)) / 2, z = u0 + (u1 - u0) * w0, vv = A(z); if (inv && vv < 1e-6) continue; P.push([a.X(z), a.Y(Math.min(y9 * 2, F(z)))]); } if (P.length > 1) D.line(ctx, P, D.BLUE, 3.4); }); ctx.restore();
      D.T(ctx, "x", a.R + 1, ye - 12, {s: 14, w: 800, a: "right"}); [py, 2 * py, -py, -2 * py].forEach(function(z){ if (z > yn && z < y9 * 0.97) D.T(ctx, D.nz(z, 0), a.X(0) - 7, a.Y(z), {s: 12.4, w: 600, a: "right", c: D.MUT, halo: true}); });
      var tr = R.filter(function(z){ return Math.abs(z) < H && st.dom; }), ecar = function(j){ return n === 2 && a.X(R[1]) - a.X(R[0]) < 56 ? (j ? 1 : -1) * (E.ex ? 9 : 20) : 0; }, xl = a.X(st.x), lab = !st.bal && (!on || p > 0.9); for (i = -Math.floor(H / px); i <= H / px; i++){ var X = a.X(i * px); if (!i || tr.some(function(z, j){ return Math.abs(a.X(z) + ecar(j) - X) < (E.ex ? 20 : 33); }) || X > a.R - 14 || X < a.L + 13) continue; D.line(ctx, [[X, ye], [X, ye + 5]], D.INK, 1.3); D.T(ctx, D.nz(i * px, 0), X, ye + 16, {s: 12.4, w: 600, c: D.MUT, halo: true}); }
      /* ensemble de définition : trait épais et crochets */
      if (st.dom){ E.M.forEach(function(q){ if (q[0] === q[2]){ D.disc(ctx, a.X(q[0]), ye, 7, D.GREEN); return; } var u0 = Math.max(-H, q[0]), u1 = Math.min(H, q[2]); D.line(ctx, [[a.X(u0), ye], [a.X(u1), ye]], D.GREEN, 6); function cr(z, d){ D.line(ctx, [[z + d * 7, ye - 11], [z, ye - 11], [z, ye + 11], [z + d * 7, ye + 11]], D.GREEN, 3.4); } if (q[0] > -H) cr(a.X(q[0]), q[1] ? 1 : -1); if (q[2] < H) cr(a.X(q[2]), q[3] ? -1 : 1); }); }
      tr.forEach(function(z, j){ var xz = a.X(z), dx = ecar(j); D.T(ctx, E.ex ? val(z) : D.fx(z, 2), xz + dx, ye + 23, {s: 14.5, w: 800, c: D.GREEN, halo: true}); });
      /* essais reportés : point sur la courbe si accepté, croix sur l'axe si refusé */
      function essai(z, big){ var xx = a.X(z); if (xx < a.L - 2 || xx > a.R + 2) return; if (ok(z)){ var yy = a.Y(Math.min(y9 * 0.985, F(z))); if (big) D.line(ctx, [[xx, ye], [xx, yy]], D.rgba("#7186a3", 0.9), 1.6, [4, 4]); D.dot(ctx, xx, yy, D.GREEN, big ? 7 : 5.5); } else { var q = big ? 7 : 6; D.line(ctx, [[xx - q, ye - q], [xx + q, ye + q]], D.RED, 4); D.line(ctx, [[xx - q, ye + q], [xx + q, ye - q]], D.RED, 4); } }
      st.pts.forEach(function(z){ if (z !== st.x || p < 0.9) essai(z); }); if (lab) essai(st.x, true); else if (!st.bal) { D.arrow(ctx, xl, ye - 34, xl, ye - 9, D.INK, 2.4, 8); D.T(ctx, "x", xl, ye - 43, {s: 14, w: 800, halo: true}); } else { D.line(ctx, [[xl, a.T], [xl, a.B]], ok(st.x) ? D.GREEN : D.RED, 2.4); }
      if (!on && !st.drag) D.appel(ctx, xl, lab && o ? a.Y(Math.min(y9 * 0.985, F(st.x))) : ye, 10, o ? D.GREEN : D.RED, st.T);
      V.end();
      var see = !on || su && !st.bal, eD = ecrit(E), sD = !on || st.dom, ap = !E.ex && n ? "≈ " : ""; ro.set(0, see ? (juste(v) ? "" : "≈ ") + val(v) : "?"); ro.set(1, see ? (o ? (juste(F(x)) ? "" : "≈ ") + val(F(x)) : "n'existe pas") : "?"); ro.set(2, on && !sD ? "?" : n ? R.map(function(z){ return (juste(z) ? "" : "≈ ") + (juste(z) ? val(z) : D.fx(z, 2)); }).join(" et ") : "aucune"); ro.set(3, sD ? (eD === "ℝ" || eD === "∅" ? "" : ap) + eD : "?");
      if (on) nt(t < 14.4 ? "Règle de la machine : le contenu d'une racine carrée ne peut pas être négatif." : t < 21.2 ? "Avec 1/√, il y a deux interdits : un contenu négatif, et un contenu nul (division par 0)." : "Si a < 0, le trinôme est positif entre ses racines : c'est là que la fonction existe.");
      else nt((o ? "x = " + D.nz(x, 1) + " est accepté : le contenu vaut " + (juste(v) ? "" : "environ ") + val(v) + "." : "x = " + D.nz(x, 1) + " est refusé : " + (inv && Math.abs(v) < 1e-9 ? "le contenu est nul, il faudrait diviser par 0." : "le contenu vaut " + (juste(v) ? "" : "environ ") + val(v) + ", il est négatif.")) + " " + (inv ? "Il faut un contenu strictement positif." : "Il faut un contenu positif ou nul."), o ? "ok" : "warn");
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (st.p < 1 || demo.on) st.tapis = (st.tapis + dt * 40) % 14; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { if (st.p < 1) st.p = Math.min(1, st.p + dt / DP); else if (!st.drag){ st.hold += dt; if (st.hold > 3.2){ st.p = 0; st.hold = 0; } } var mR = Math.abs(st.x) * 1.08; etude().R.forEach(function(z){ mR = Math.max(mR, Math.abs(z) * 1.22 + 0.6); }); if (!st.drag){ var X1 = Math.max(6, mR); st.HX += (X1 - st.HX) * Math.min(1, dt * 7); if (Math.abs(X1 - st.HX) < 0.02) st.HX = X1; var Y1 = Math.max(6, ok(st.x) ? F(st.x) * 1.16 : 0); st.Y9 += (Y1 - st.Y9) * Math.min(1, dt * 7); if (Math.abs(Y1 - st.Y9) < 0.02) st.Y9 = Y1; } } render(); }).play();
  }
});
})();
/* </v8 m4-c05-domaine-racine> */

/* ---------- sécurité routière ---------- */
/* <v8 m4-c05-distance-arret> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une voiture voit un obstacle ; la distance de réaction (orange) puis de freinage (bleu) se déroule sous la route et monte en même temps dans le graphe d(v) ; l'inéquation d(v) ≤ D donne la vitesse à ne pas dépasser */
var ROUTE = {7: "route sèche", 4: "route mouillée", 2: "route enneigée"};
var dReac = function(v, t){ return v * t / 3.6; }, dFr = function(v, a){ return v * v / (25.92 * a); }, dArr = function(v, t, a){ return dReac(v, t) + dFr(v, a); };
var vMax = function(D0, t, a){ var q = 1 / (25.92 * a), l = t / 3.6; return (-l + Math.sqrt(l * l + 4 * q * D0)) / (2 * q); };
/* mouvement : tau = temps depuis l'instant où l'obstacle est vu ; renvoie x (pare-chocs avant), vitesse en m/s, phase et choc éventuel */
function mouv(v, t, a, D0, tau){ var u = v / 3.6, r = u * t, d = r + u * u / (2 * a), ch = d > D0 + 1e-9, w2 = Math.max(0, u * u - 2 * a * (D0 - r)), vc = !ch ? 0 : r >= D0 ? u : Math.sqrt(w2), T = !ch ? t + u / a : r >= D0 ? D0 / u : t + (u - vc) / a, o = {T: T, choc: ch, vc: vc * 3.6, r: r, d: d};
  if (tau >= T){ o.x = ch ? D0 : d; o.u = 0; o.ph = 3; } else if (tau <= t){ o.x = u * tau; o.u = u; o.ph = tau < 0 ? 0 : 1; } else { var s = tau - t; o.x = r + u * s - a * s * s / 2; o.u = u - a * s; o.ph = 2; } return o; }
SFA.sim({
  id: "m4-c05-distance-arret", ch: "c05", tag: "Sécurité routière",
  titre: "Distance d'arrêt et vitesse maximale",
  resume: "Un obstacle à 40 m, 1 s de réaction : sur route sèche, il faut rouler à environ 63,6 km/h au plus ; sur route mouillée, à environ 51,6 km/h.",
  but: "Fais glisser la barrière (ou le curseur D) et le point du graphe (la vitesse). Cherche la plus grande vitesse qui évite le choc, puis change l'état de la route : de combien faut-il ralentir ?",
  aRetenir: "Distance d'arrêt = distance de réaction + distance de freinage : d(v) = v·t/3,6 + v²/(25,92·a), avec v en km/h, t le temps de réaction en s et a la décélération en m/s². S'arrêter avant l'obstacle, c'est résoudre l'inéquation du second degré d(v) ≤ D : les solutions sont les vitesses de 0 à la vitesse maximale.",
  piege: "Quand la vitesse double, la distance de réaction double, mais la distance de freinage est multipliée par 4 (terme en v²). Modèle simplifié : freinage constant, route plane, même temps de réaction pour tous.",
  build: function(k, S){
    var VH = 620, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 27;
    var st = {v: 50, D: 40, tr: 1, a: 7, af: 7, tau: -1.7, cv: 200, sol: 1, pts: [], T: 0, hold: 0, drag: null, R: 60, Y: 90};
    var sv = k.slider("Ta vitesse v", 10, 130, 1, 50, "km/h", function(v){ st.v = v; stop(); });
    var sd = k.slider("Distance de l'obstacle D", 10, 100, 1, 40, "m", function(v){ stop(); st.D = v; });
    var sr = k.slider("Temps de réaction t", 0.5, 2, 0.1, 1, "s", function(v){ stop(); st.tr = v; });
    var sg = k.seg("État de la route", [[7, "sèche"], [4, "mouillée"], [2, "enneigée"]], 7, function(v){ stop(); st.a = +v; });
    k.button("Relancer la voiture", function(){ stop(); st.tau = -0.9; st.hold = 0; }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Distance d'arrêt d(v)", "Vitesse à ne pas dépasser", "Distance de réaction", "Distance de freinage"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.v = Math.round(st.v); st.tr = 1; st.sol = 1; st.cv = 200; st.pts = []; } demo.stop(); sv.set(st.v); sd.set(st.D); sg.set(st.a); st.tau = 99; st.hold = 0; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var W4 = t >= 16; st.D = 40; st.tr = 1; st.a = W4 ? 4 : 7; st.af = D.lerp(7, 4, D.ease(D.u(t, 16, 17.2)));
      if (t < 6.4){ st.v = 50; st.tau = t - 1.7; } else if (t < 10){ st.v = 90; st.tau = t - 7; } else if (t < 16){ st.v = 63; st.tau = t - 11.7; } else { st.v = 50; st.tau = t - 17; }
      st.cv = t < 10 ? 0 : 130 * D.u(t, 10, 11.3); st.sol = t < 16 ? D.u(t, 11.4, 11.9) : t < 23 ? 1 - D.u(t, 16, 16.3) : D.u(t, 23, 23.5);
      st.pts = []; if (t >= 6.4 && t < 16.2) st.pts.push(50); if (t >= 10 && t < 16.2) st.pts.push(90); sv.set(st.v); sd.set(40); sr.set(1); if (+sg.value !== st.a) sg.set(st.a); }
    function titre(t){ return D.titre(t, [[0, "Obstacle à 40 m : quelle vitesse ?", ["on veut s'arrêter avant de le toucher"]], [1.7, [["1 s de réaction : 13,9 m", D.OTX]], ["à 50 km/h, la voiture avance avant que tu freines", "la voiture avance avant que tu freines"]],
        [2.95, [["Puis le freinage : 13,8 m", D.BLUE]], ["la vitesse tombe de 50 km/h à 0"]], [4.7, [["À 50 km/h : 27,7 m, ça passe", D.GREEN]], ["la voiture s'arrête 12,3 m avant l'obstacle"]],
        [6.4, "Et à 90 km/h ?", ["même obstacle, même conducteur, route sèche"]], [8.7, [["À 90 km/h : choc à 73 km/h", D.RED]], ["il faudrait 69,6 m pour s'arrêter"]], [10, "Quelle vitesse, au plus ?", ["on trace d(v), puis on résout d(v) ≤ 40"]],
        [11.4, [["Au plus ≈ 63,6 km/h", D.GREEN]], ["d(v) ≤ 40 : v va de 0 à environ 63,6 km/h", "d(v) ≤ 40 : v de 0 à ≈ 63,6"]], [16, "Et sur route mouillée ?", ["le freinage est moins efficace : la courbe monte", "on freine moins bien : la courbe monte"]],
        [21.5, "À 50 km/h : 38 m, de justesse", ["24,1 m de freinage au lieu de 13,8 m"]], [23, [["Sous la pluie : ≈ 51,6 km/h", D.GREEN]], ["12 km/h de moins que sur route sèche"]]]); }
    /* ---- gestes : la barrière règle D, le graphe règle v ---- */
    c.pointer(function(type, q){ var p = V.pt(q), a = G.a, zo = G.px && p.y > 90 && p.y < 300 && p.x > G.x0 + 10, zg = a && p.x > a.L - 12 && p.x < a.R + 12 && p.y > a.T - 14 && p.y < a.B + 26;
      if (type === "move"){ c.cv.style.cursor = zo || zg ? "ew-resize" : "default"; return; } if (type === "down" && (zo || zg)){ stop(); st.drag = zo ? "D" : "v"; st.Rd = st.R; }
      if (st.drag && type !== "up"){ if (st.drag === "D") st.D = Math.round(D.clamp((p.x - G.x0) / G.px, 10, Math.min(100, st.Rd * 0.88))); else st.v = Math.round(D.clamp(a.ix(p.x), 10, 130)); stop(); k.redraw(); } if (type === "up") st.drag = null; });
    /* ---- voiture de profil : x = milieu, y = sol, L = longueur ; fr = feux de freinage ---- */
    function voiture(ctx, x, y, L, rot, fr, pit){ D.raw(ctx, function(){ var dk = D.dk(ctx), r = L * 0.082, j; function p(a, b){ return [x + a * L, y + b * L]; } function tr(P){ ctx.beginPath(); P.forEach(function(q, n){ var a = p(q[0], q[1]); if (!n) ctx.moveTo(a[0], a[1]); else if (q.length > 2){ var b = p(q[2], q[3]); ctx.quadraticCurveTo(a[0], a[1], b[0], b[1]); } else ctx.lineTo(a[0], a[1]); }); ctx.closePath(); }
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, y + 1, L * 0.5, L * 0.03, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(0,0,0,.45)" : "rgba(15,27,45,.25)"; ctx.fill();
      ctx.save(); ctx.translate(x, y - L * 0.1); ctx.rotate(pit || 0); ctx.translate(-x, -y + L * 0.1);
      tr([[-0.485, -0.075], [-0.5, -0.2, -0.47, -0.235], [-0.4, -0.25], [-0.3, -0.385, -0.17, -0.392], [0.02, -0.395], [0.1, -0.395, 0.24, -0.25], [0.41, -0.222, 0.47, -0.18], [0.505, -0.15, 0.49, -0.075]]); ctx.fillStyle = D.lin(ctx, 0, y - L * 0.4, 0, y - L * 0.06, [[0, "#f3f6fa"], [0.45, "#c9d2de"], [1, "#8593a6"]]); ctx.fill(); ctx.strokeStyle = "rgba(40,55,80,.35)"; ctx.lineWidth = 1; ctx.stroke();
      tr([[-0.345, -0.253], [-0.27, -0.355, -0.17, -0.362], [-0.07, -0.363], [-0.07, -0.253]]); ctx.fillStyle = D.lin(ctx, 0, y - L * 0.36, 0, y - L * 0.25, [[0, "#4b6484"], [1, "#223550"]]); ctx.fill(); tr([[-0.045, -0.253], [-0.045, -0.363], [0.02, -0.364], [0.08, -0.362, 0.185, -0.253]]); ctx.fill();
      ctx.strokeStyle = "rgba(20,35,60,.4)"; ctx.lineWidth = Math.max(1, L * 0.007); ctx.beginPath(); ctx.moveTo(p(-0.058, 0)[0], y - L * 0.25); ctx.lineTo(p(-0.058, 0)[0], y - L * 0.1); ctx.moveTo(p(0.175, 0)[0], y - L * 0.245); ctx.quadraticCurveTo(p(0.2, 0)[0], y - L * 0.17, p(0.16, 0)[0], y - L * 0.1); ctx.stroke(); D.rr(ctx, x - L * 0.12, y - L * 0.222, L * 0.045, L * 0.013, 2); ctx.fillStyle = "rgba(20,35,60,.55)"; ctx.fill();
      D.rr(ctx, x + L * 0.43, y - L * 0.185, L * 0.05, L * 0.032, 3); ctx.fillStyle = "#fff1c4"; ctx.fill(); if (fr) D.disc(ctx, x - L * 0.48, y - L * 0.18, L * 0.1, D.rad(ctx, x - L * 0.48, y - L * 0.18, 0, L * 0.1, [[0, "rgba(255,50,30,.75)"], [1, "rgba(255,50,30,0)"]])); D.rr(ctx, x - L * 0.492, y - L * 0.205, L * 0.03, L * 0.05, 2); ctx.fillStyle = fr ? "#ff2d1c" : "#a8362c"; ctx.fill(); D.rr(ctx, x - L * 0.49, y - L * 0.095, L * 0.98, L * 0.03, 3); ctx.fillStyle = "#3a4658"; ctx.fill(); ctx.restore();
      [-0.295, 0.305].forEach(function(o){ var xx = x + o * L, yy = y - r; D.disc(ctx, xx, yy, r * 1.17, "#2a3444"); D.disc(ctx, xx, yy, r, "#1d2128"); D.disc(ctx, xx, yy, r * 0.62, D.rad(ctx, xx - r * 0.2, yy - r * 0.2, 0, r * 0.7, [[0, "#f3f5f8"], [1, "#a9b3c0"]])); ctx.strokeStyle = "#6d7784"; ctx.lineWidth = Math.max(1, r * 0.13); for (j = 0; j < 5; j++){ var a = rot + j * 1.2566; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + Math.cos(a) * r * 0.55, yy + Math.sin(a) * r * 0.55); ctx.stroke(); } D.disc(ctx, xx, yy, r * 0.14, "#4b5563"); }); ctx.restore(); }); }
    /* ---- barrière de chantier : la face avant est en x ; bas = inclinaison après un choc ---- */
    function barriere(ctx, x, y, h, bas){ D.raw(ctx, function(){ var w = h * 0.5, i, j, dk = D.dk(ctx); ctx.save(); ctx.beginPath(); ctx.ellipse(x + w * 0.55, y + 1, w * 0.8, 3, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(0,0,0,.45)" : "rgba(15,27,45,.25)"; ctx.fill(); ctx.translate(x + w, y); ctx.rotate(bas); ctx.translate(-w, 0);
        [[0.06, 0], [0.82, -3]].forEach(function(s){ ctx.fillStyle = D.lin(ctx, w * s[0], 0, w * s[0] + 5, 0, [[0, "#8693a5"], [0.5, "#dfe5ec"], [1, "#6c7889"]]); ctx.fillRect(w * s[0], -h * 0.94 + s[1], 4.5, h * 0.94); D.rr(ctx, w * s[0] - 4, -4 + s[1], 13, 5, 2); ctx.fillStyle = "#39465a"; ctx.fill(); });
        for (j = 0; j < 2; j++){ var yt = -h * (0.92 - j * 0.4), bh = h * 0.25, sk = -4; ctx.save(); ctx.beginPath(); ctx.moveTo(0, yt); ctx.lineTo(w, yt + sk); ctx.lineTo(w, yt + sk + bh); ctx.lineTo(0, yt + bh); ctx.closePath(); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = "rgba(60,20,20,.5)"; ctx.lineWidth = 1; ctx.stroke(); ctx.clip(); ctx.fillStyle = "#d23a2e"; for (i = -1; i < 4; i++){ var q = w * 0.4; ctx.beginPath(); ctx.moveTo(i * q, yt + bh + 2); ctx.lineTo(i * q + q * 0.5, yt + bh + 2); ctx.lineTo(i * q + q, yt - 6); ctx.lineTo(i * q + q * 0.5, yt - 6); ctx.closePath(); ctx.fill(); } ctx.restore(); }
        var bl = 0.5 + 0.5 * Math.sin(st.T * 5); D.disc(ctx, w * 0.12 + 1.5, -h * 0.94 - 5, 11, D.rad(ctx, w * 0.12 + 1.5, -h * 0.94 - 5, 0, 11, [[0, "rgba(255,170,30," + (0.7 * bl).toFixed(2) + ")"], [1, "rgba(255,170,30,0)"]])); D.disc(ctx, w * 0.12 + 1.5, -h * 0.94 - 5, 4.4, "#f0a024"); ctx.restore(); }); }
    function arbre(ctx, x, y, h, dk){ ctx.fillStyle = dk ? "#2c3a4f" : "#a99c8c"; ctx.fillRect(x - h * 0.03, y - h * 0.4, h * 0.06, h * 0.4); [[0, 0.68, 0.3], [-0.17, 0.52, 0.2], [0.18, 0.53, 0.21]].forEach(function(z){ D.disc(ctx, x + z[0] * h, y - z[1] * h, z[2] * h, dk ? "#28405a" : "#b5cbbb"); }); }
    /* compteur de vitesse : arc de 0 à 130 km/h */
    function compteur(ctx, x, y, r, km, col){ var a0 = 2.356, a1 = a0 + 4.712; D.card(ctx, x - r, y - r, 2 * r, 2 * r, r); function arc(b, cl, w){ ctx.save(); ctx.strokeStyle = cl; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(x, y, r - 7, a0, b); ctx.stroke(); ctx.restore(); } D.raw(ctx, function(){ arc(a1, D.dk(ctx) ? "#2c3d5b" : "#dbe2ea", 5); }); if (km > 0.5) arc(a0 + 4.712 * Math.min(1, km / 130), col, 5); D.T(ctx, D.fx(km, 0), x, y - 4, {s: r > 30 ? 21 : 18, w: 800}); D.T(ctx, "km/h", x, y + 13, {s: 12.2, w: 700, c: D.MUT}); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, v = st.v, D0 = st.D, m = mouv(v, st.tr, st.a, D0, st.tau), vm = vMax(D0, st.tr, st.a), i, wet = st.a === 4, ice = st.a === 2;
      var rr = dReac(v, st.tr), ff = dFr(v, st.a), dd = rr + ff, reste = D0 - dd, live = on && m.ph < 3;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (!m.choc) D.head(ctx, W, [[v + " km/h : ", D.INK], ["arrêt en " + D.fx(dd, 1) + " m", D.GREEN]], reste < 0.05 ? ["juste devant l'obstacle, à " + D0 + " m"] : ["la voiture s'arrête " + D.fx(reste, 1) + " m avant l'obstacle", "arrêt " + D.fx(reste, 1) + " m avant l'obstacle"]);
      else D.head(ctx, W, [[v + " km/h : ", D.INK], ["choc à " + D.fx(Math.max(1, m.vc), 0) + " km/h", D.RED]], rr >= D0 ? ["l'obstacle est touché avant même le freinage", "touché avant même le freinage"] : dd - D0 < 0.05 ? ["il manque quelques centimètres"] : ["il faudrait " + D.fx(dd, 1) + " m, l'obstacle est à " + D0 + " m"]);
      /* ---- la scène ---- */
      var y0 = 90, hs = 236, sol = y0 + 146, L = mob ? 104 : 150, x0 = 10 + L + (mob ? 6 : 12), px = (W - 26 - x0) / st.R, X = function(d){ return x0 + d * px; }; G.x0 = x0; G.px = px; D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, sol, dk ? [[0, "#17243b"], [1, "#24364f"]] : wet ? [[0, "#cfd8e2"], [1, "#e3e9ef"]] : ice ? [[0, "#dfeaf5"], [1, "#f3f8fc"]] : [[0, "#e3eef8"], [1, "#f5f8fb"]]); ctx.fillRect(10, y0, W, sol - y0);
        ctx.fillStyle = dk ? "#1d2f49" : wet ? "#c9d3dc" : "#d6e2e4"; ctx.beginPath(); ctx.moveTo(10, sol); ctx.lineTo(10, sol - 38); ctx.bezierCurveTo(W * 0.25, sol - 74, W * 0.4, sol - 20, W * 0.6, sol - 42); ctx.bezierCurveTo(W * 0.8, sol - 66, W * 0.9, sol - 40, W, sol - 48); ctx.lineTo(W, sol); ctx.closePath(); ctx.fill();
        [[0.3, 46], [0.47, 38], [0.71, 50], [0.93, 40]].forEach(function(z){ arbre(ctx, W * z[0], sol - 10, z[1], dk); });
        ctx.fillStyle = D.lin(ctx, 0, sol - 14, 0, sol + 16, dk ? [[0, "#33415a"], [1, "#263247"]] : wet ? [[0, "#6d7a8b"], [1, "#57636f"]] : ice ? [[0, "#c3d8ea"], [1, "#a9c4db"]] : [[0, "#939eac"], [1, "#7c8896"]]); ctx.fillRect(10, sol - 14, W, 30); ctx.fillStyle = dk ? "rgba(255,255,255,.3)" : "rgba(255,255,255,.85)"; for (i = 0; i < 12; i++) ctx.fillRect(18 + i * 56, sol + 9, 28, 2.4); ctx.fillStyle = dk ? "#4a5b78" : "#c4ccd6"; ctx.fillRect(10, sol - 16, W, 2.4);
        if (ice){ ctx.fillStyle = "rgba(255,255,255,.55)"; for (i = 0; i < 7; i++){ ctx.beginPath(); ctx.ellipse(W * (0.1 + i * 0.145), sol - 3 + (i % 3) * 5, 22, 2.4, 0, 0, 6.2832); ctx.fill(); } }
        if (wet){ ctx.fillStyle = "rgba(220,235,250,.28)"; for (i = 0; i < 6; i++){ ctx.beginPath(); ctx.ellipse(W * (0.12 + i * 0.17), sol + (i % 2) * 6 - 2, 26, 2.6, 0, 0, 6.2832); ctx.fill(); } } });
      /* départ : l'obstacle est vu à 0 m */
      D.line(ctx, [[x0, sol - 62], [x0, sol + 40]], D.rgba("#5f6b7a", 0.8), 1.4, [4, 4]);
      var xc = Math.max(-L, X(m.x) - L / 2), xo = X(D0), hit = m.choc && m.ph === 3, hb = mob ? 44 : 54; barriere(ctx, xo, sol + 3, hb, hit ? 0.3 : 0); voiture(ctx, xc, sol + 3, L, m.x * px / (L * 0.082), m.ph === 2 || m.ph === 3 && !(on && t < 1), m.ph === 2 ? 0.02 : 0);
      if (hit) D.raw(ctx, function(){ for (i = 0; i < 7; i++){ var an = -2.7 + i * 0.4; D.line(ctx, [[xo + Math.cos(an) * 12, sol - 22 + Math.sin(an) * 12], [xo + Math.cos(an) * (22 + 5 * (i % 2)), sol - 22 + Math.sin(an) * (22 + 5 * (i % 2))]], dk ? "#ff8a7a" : "#c8372d", 2.6); } });
      if (wet) D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(150,190,240,.4)" : "rgba(60,95,140,.38)"; ctx.lineWidth = 1.2; ctx.beginPath(); for (i = 0; i < 60; i++){ var h1 = Math.abs(Math.sin(i * 12.99 + 1) * 4375.85) % 1, h2 = Math.abs(Math.sin(i * 78.23 + 2) * 2417.31) % 1, gx = (h1 * (W + 40) - st.T * 60) % (W + 40), gy = (h2 * 700 + st.T * 330) % (sol - y0 + 10); if (gx < 0) gx += W + 40; ctx.moveTo(gx, y0 + gy); ctx.lineTo(gx - 3, y0 + gy + 13); } ctx.stroke(); });
      /* bande des distances sous la route */
      var yb = sol + 22, bh = 17, xe = Math.min(m.x, D0), aR = Math.max(0, Math.min(xe, rr)), lim = W - 14; D.raw(ctx, function(){ ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(10, sol + 16, W, hs); });
      function band(a, b, col, al){ var u = X(a), w = Math.min(lim, X(b)) - u; if (w <= 0) return; ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.fillStyle = D.lin(ctx, 0, yb, 0, yb + bh, [[0, D.shade(cn, 0.25)], [1, cn]]); ctx.fillRect(u, yb, w, bh); }); ctx.restore(); }
      var full = !on || m.ph === 3; if (full){ band(0, rr, D.ORANGE, 0.3); band(rr, dd, D.BLUE, 0.3); } band(0, aR, D.ORANGE, 1); if (xe > rr) band(rr, xe, D.BLUE, 1);
      if (full && X(dd) > lim) D.arrow(ctx, lim - 16, yb + bh / 2, lim - 1, yb + bh / 2, D.BLUE, 3, 10); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#e8eef8" : "#13233a"; ctx.fillRect(x0 - 1, yb + bh, W - 26 - x0 + 2, 1.6); }); D.line(ctx, [[xo, sol + 16], [xo, yb + bh + 5]], D.RED, 2.4);
      var stp = st.R > 90 ? 20 : mob && st.R > 50 || st.R > 70 ? 20 : 10, xoT = D.tw(ctx, D0 + " m", 13, 800) / 2; for (i = 0; i <= st.R + 0.01; i += stp){ var xx = X(i); D.line(ctx, [[xx, yb + bh], [xx, yb + bh + 4]], D.MUT, 1.3); if (Math.abs(xx - xo) > xoT + 15 && xx < W - 24) D.T(ctx, i ? String(i) : "0 m", xx, yb + bh + 12, {s: 12.2, w: 600, c: D.MUT}); } D.T(ctx, D0 + " m", D.clamp(xo, 0, W - 18 - xoT), yb + bh + 12.5, {s: 13, w: 800, c: D.RED});
      var rA = live ? aR : rr, fA = live ? Math.max(0, xe - rr) : ff, tot = live ? D.fx(rA + fA, 1) : D.fx(dd, 1), P = [["réaction " + (live && m.ph < 1 ? "?" : D.fx(rA, 1) + " m"), D.OTX], [" + ", D.MUT], ["freinage " + (live && m.ph < 2 ? "?" : D.fx(fA, 1) + " m"), D.BLUE], [live ? "" : (D.sg(dd, 1) + tot + " m"), D.INK]], s = 16; while (s > 12.2 && D.segW(ctx, P, s) > W - 44) s -= 0.2; D.seg(ctx, P, 24, y0 + hs - 14, s, "left");
      ctx.restore(); var rc = mob ? 31 : 34; compteur(ctx, 20 + rc, y0 + 10 + rc, rc, m.u * 3.6, hit ? D.RED : m.ph === 2 ? D.BLUE : D.ORANGE); D.tag(ctx, ROUTE[st.a], W - 20, y0 + 21, {s: 13, a: "right", c: wet ? D.BLUE : ice ? "#0e7490" : D.MUT});
      if (!on && !st.drag) D.appel(ctx, xo + hb * 0.25, sol - hb * 0.5, hb * 0.62, D.RED, st.T);
      /* ---- le graphe de la distance d'arrêt ---- */
      var y1 = y0 + hs + 8, hg = VH - 10 - y1; D.card(ctx, 10, y1, W - 20, hg); var qa = 25.92 * st.a, tv = Math.abs(st.tr - 1) < 1e-9 ? "v" : D.nz(st.tr, 1) + " v"; D.eq(ctx, ["d(v) = ", {f: [[tv], ["3,6"]], c: D.OTX}, " + ", {f: [["v^{2}"], [D.fx(qa, 2)]], c: D.BLUE}], 24, y1 + 25, {s: 15}); D.T(ctx, "v en km/h, d en m", W - 24, y1 + 25, {s: 12.4, w: 600, c: D.MUT, a: "right"});
      var Y1 = st.Y, ys = Y1 > 100 ? 40 : 20, xt = [], yt = []; for (i = 0; i <= 120; i += 20) xt.push([i, st.sol > 0.5 && Math.abs(i - vm) * (W - 78) / 130 < (i > 99 ? 32 : 27) ? null : String(i)]); for (i = 0; i <= Y1; i += ys) if (Math.abs(i - D0) > ys * 0.45 || i === 0) yt.push([i, String(i)]); else yt.push([i, null]);
      var a = G.a = D.plot(ctx, {L: 50, R: W - 28, T: y1 + 54, B: VH - 34, x0: 0, x1: 130, y0: 0, y1: Y1, xt: xt, yt: yt}), dc = function(x){ return dArr(x, st.tr, st.af); };
      ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T - 4, a.R - a.L + 2, a.B - a.T + 6); ctx.clip(); var x1 = Math.min(130, st.cv);
      if (x1 > 0.5){ var C1 = [], C2 = [], n = 60; for (i = 0; i <= n; i++){ var z = x1 * i / n; C1.push([a.X(z), a.Y(dReac(z, st.tr))]); C2.push([a.X(z), a.Y(dc(z))]); } ctx.beginPath(); ctx.moveTo(a.X(0), a.Y(0)); C1.forEach(function(q){ ctx.lineTo(q[0], q[1]); }); ctx.lineTo(a.X(x1), a.Y(0)); ctx.closePath(); ctx.fillStyle = D.rgba(D.ORANGE, 0.16); ctx.fill(); ctx.beginPath(); C1.forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); C2.slice().reverse().forEach(function(q){ ctx.lineTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = D.rgba(D.BLUE, 0.12); ctx.fill(); D.line(ctx, C1, D.rgba(D.ORANGE, 0.8), 1.6); D.line(ctx, C2, D.INK, 3); } ctx.restore();
      D.line(ctx, [[a.L, a.Y(D0)], [a.R, a.Y(D0)]], D.RED, 2, [7, 5]); D.T(ctx, D0 + "", a.L - 9, a.Y(D0), {s: 13, w: 800, c: D.RED, a: "right"}); D.T(ctx, mob ? "obstacle" : "obstacle : D = " + D0 + " m", D0 < 26 && st.sol > 0 ? a.R - 4 : a.L + 8, a.Y(D0) - 11, {s: 13, w: 800, c: D.RED, a: D0 < 26 && st.sol > 0 ? "right" : "left", halo: true});
      if (st.sol > 0){ ctx.save(); ctx.globalAlpha = st.sol; var xm = a.X(vm); ctx.fillStyle = D.rgba(D.GREEN, 0.09); ctx.fillRect(a.L, a.Y(D0), xm - a.L, a.B - a.Y(D0)); D.line(ctx, [[xm, a.Y(D0)], [xm, a.B]], D.GREEN, 2.2, [5, 4]); D.line(ctx, [[a.L, a.B], [xm, a.B]], D.GREEN, 6); D.line(ctx, [[xm - 5, a.B - 9], [xm, a.B - 9], [xm, a.B + 3]], D.GREEN, 2.6); D.disc(ctx, xm, a.Y(D0), 5, D.GREEN); ctx.restore(); }
      /* barre à la vitesse choisie : elle monte avec la voiture */
      var xv = a.X(v), bw = 6, yo = function(d){ return a.Y(Math.min(d, Y1)); }; function pil(d0, d1, col, al){ if (d1 <= d0) return; ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ ctx.fillStyle = D.nt(ctx, col); ctx.fillRect(xv - bw, yo(d1), 2 * bw, yo(d0) - yo(d1)); }); ctx.restore(); }
      if (full){ pil(0, rr, D.ORANGE, 0.35); pil(rr, dd, D.BLUE, 0.35); } pil(0, aR, D.ORANGE, 1); pil(rr, xe, D.BLUE, 1);
      st.pts.forEach(function(q){ var dq = dArr(q, 1, 7); if (q !== v) D.dot(ctx, a.X(q), a.Y(dq), dq > D0 ? D.RED : D.GREEN, 5); });
      if (full){ var col = m.choc ? D.RED : D.GREEN, yp = yo(dd); if (dd > Y1) D.arrow(ctx, xv, a.T + 16, xv, a.T - 5, col, 3.4, 11); else D.dot(ctx, xv, yp, col, 7); if (!on && !st.drag) D.appel(ctx, xv, dd > Y1 ? a.T + 8 : yp, 10, col, st.T); var tx = D.fx(dd, 1) + " m", wt = D.tw(ctx, tx, 14.5, 800), dr = xv + 13 + wt < a.R + 6; D.T(ctx, tx, dr ? xv + 13 : xv - 13, D.clamp(yp + (dr ? 9 : -9), a.T + 8, a.B - 12) - (Math.abs(yp - a.Y(D0)) < 22 && yp > a.Y(D0) - 4 ? -9 : 0), {s: 14.5, w: 800, c: col, a: dr ? "left" : "right", halo: true}); }
      if (st.sol > 0.5) D.T(ctx, D.fx(vm, 1), a.X(vm), a.B + 14, {s: 14, w: 800, c: D.GREEN});
      V.end();
      var fin = t >= 4.7 && t < 6.4 || t >= 8.7 && t < 10 || t >= 15.3 && t < 16 || t >= 21.5, k1 = !on || fin, k2 = !on || fin || t >= 1.7 && t < 4.7, k4 = !on || fin || t >= 2.95 && t < 4.7, k3 = !on || t >= 11.4 && t < 16 || t >= 23;
      ro.set(0, k1 ? D.fx(dd, 1) + " m" : "?"); ro.set(1, k3 ? D.sg(vm, 1).trim().replace("=", "") + (D.sg(vm, 1) === " ≈ " ? " " : "") + D.fx(vm, 1) + " km/h" : "?"); ro.set(2, k2 ? D.fx(rr, 1) + " m" : "?"); ro.set(3, k4 ? D.fx(ff, 1) + " m" : "?");
      if (on) nt("Valeurs d'exemple : 1 s de réaction, décélération de " + st.a + " m/s² sur " + ROUTE[st.a] + ". La voiture est agrandie ; les distances se lisent à son pare-chocs avant.");
      else nt("Sur " + ROUTE[st.a] + " (décélération d'exemple : " + st.a + " m/s²), d(v) ≤ " + D0 + " a pour solutions les vitesses de 0 à environ " + D.fx(vm, 1) + " km/h : " + (m.choc ? v + " km/h n'en fait pas partie, ralentis." : v + " km/h en fait partie."), m.choc ? "warn" : "ok");
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { var T = mouv(st.v, st.tr, st.a, st.D, 0).T, f = Math.max(1, T / 4.5); if (st.tau >= T){ st.tau = T; st.hold += dt; if (st.hold > 3 && !st.drag){ st.tau = -0.9 * f; st.hold = 0; } } else st.tau = Math.min(T, st.tau + dt * f); st.af += (st.a - st.af) * Math.min(1, dt * 7); }
      var R1 = st.D <= 24 ? 34 : st.D <= 48 ? 60 : st.D <= 78 ? 95 : 125, Y2 = st.D <= 24 ? 60 : st.D <= 48 ? 90 : st.D <= 78 ? 140 : 180; if (demo.on){ st.R = 60; st.Y = 90; } else if (!st.drag){ st.R += (R1 - st.R) * Math.min(1, dt * 7); st.Y += (Y2 - st.Y) * Math.min(1, dt * 7); if (Math.abs(st.R - R1) < 0.05) st.R = R1; if (Math.abs(st.Y - Y2) < 0.05) st.Y = Y2; } render(); }).play();
  }
});
})();
/* </v8 m4-c05-distance-arret> */
})();
