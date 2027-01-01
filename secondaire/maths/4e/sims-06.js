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
var P = SFA.draw.palette, F = SFA.fmt, PI=Math.PI;
function gcd(a,b){ return b?gcd(b,a%b):a; }
function radStr(d){
  var n=Math.round(d/15);
  if(Math.abs(d-n*15)<1e-9){ var neg=n<0; n=Math.abs(n); if(n===0) return "0"; var g=gcd(n,12), num=n/g, den=12/g;
    return (neg?"−":"")+(num===1?"":num)+"π"+(den===1?"":"/"+den); }
  return F(d*PI/180,3)+" rad";
}
function quad(d){ var m=((d%360)+360)%360; if(m===0||m===90||m===180||m===270) return "sur un axe"; return m<90?"1er quadrant":(m<180?"2e quadrant":(m<270?"3e quadrant":"4e quadrant")); }
function arcAt(c,cx,cy,r,a0,a1,col,w){ var ctx=c.ctx; ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=w||2; ctx.beginPath(); ctx.arc(cx,cy,r,-a0,-a1,a1>a0); ctx.stroke(); ctx.restore(); }

/* <v8 m4-c06-cercle> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un anneau de rayon 1, une lampe au-dessus, une lampe sur le côté ; l'ombre au sol mesure cos θ, l'ombre au mur mesure sin θ */
var Q = D.Q, H = 620, PI = Math.PI, BL = "#1f5fbf", OR = "#d9650f", VE = "#1f7a4d", VI = "#6236c4";
function pgcd(a, b){ return b ? pgcd(b, a % b) : a; }
function rad(d){ var n = d / 15; if (Math.abs(n - Math.round(n)) > 1e-9) return null; n = Math.round(n); if (!n) return "0"; var g = pgcd(n, 12), u = n / g, v = 12 / g; return (u === 1 ? "" : u) + "π" + (v === 1 ? "" : "/" + v); }
function quad(d){ var m = ((d % 360) + 360) % 360; return m % 90 === 0 ? "sur un axe" : ["1er quadrant", "2e quadrant", "3e quadrant", "4e quadrant"][Math.floor(m / 90)]; }
SFA.sim({
  id:"m4-c06-cercle", ch:"c06", tag:"Classique",
  titre:"Le cercle trigonométrique : cos et sin sont des coordonnées",
  resume:"Une bille tourne sur un anneau de rayon 1 : son ombre au sol mesure cos θ, son ombre au mur mesure sin θ.",
  but:"Attrape la bille (sur l'anneau ou dans la carte du bas) et fais-la tourner. Lis cos θ au sol, sin θ au mur. Glisse dans le vide pour tourner la maquette. Quand sin θ vaut-il 1/2 ? Et cos θ ?",
  aRetenir:"Sur le cercle de rayon 1, le point d'angle θ a pour coordonnées (cos θ ; sin θ). Donc cos² θ + sin² θ = 1, et −1 ≤ cos θ, sin θ ≤ 1. La tangente tan θ = sin θ / cos θ se lit sur la droite x = 1.",
  piege:"cos est l'abscisse (horizontal) et sin l'ordonnée (vertical), pas l'inverse. tan θ n'existe pas pour θ = 90° et 270° (cos θ = 0).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), A0 = -1.38, A1 = 1.62, B0 = -0.62, B1 = 0.68, BC = -0.02, HC = 1.26, HM = 2.5;
    var th = k.slider("Angle θ", 0, 360, 1, 30, "°", stop), mg = k.toggle("Aimanter aux angles remarquables (multiples de 15°)", false, stop), tg = k.toggle("Montrer la tangente (droite x = 1)", false, stop);
    k.button("Angle remarquable suivant", function(){ var L = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360], v = +th.value; stop(); th.set(v >= 360 ? 0 : L.filter(function(z){ return z > v + 0.5; })[0]); }, true);
    var demo = D.demo(k, function(){ tg.set(false); orb.remet(); drive(0); }), ro = k.readouts(["θ en radians", "cos θ", "sin θ", "tan θ", "Quadrant", "cos² + sin²"]), nt = D.note(k), d = 0;
    function stop(){ if (demo.on){ var z = Math.round(d) % 360; demo.stop(); if (Math.abs(+th.value - d) < 1.01) th.set(z); } }
    function drive(t){ d = t < 10.2 ? 32 * t : t < 11.9 ? D.lerp(326.4, 390, 1 - Math.pow(1 - D.u(t, 10.2, 11.9), 1.8)) : t < 19.9 ? 390 : D.lerp(390, 720, D.lerp(D.u(t, 19.9, 26), D.ease(D.u(t, 19.9, 26)), 0.35)); d = d % 360; th.set(d); }
    var TI = [[0, "C'est quoi, cosinus et sinus ?", ""],
      [3.2, [["Ombre au sol : "], ["cosinus", BL]], "la lampe du haut éclaire la bille"],
      [6.7, [["Ombre au mur : "], ["sinus", OR]], "la lampe de droite éclaire la bille"],
      [10.2, "On s'arrête à 30°", ""],
      [11.9, [["Au sol "], ["0,87", BL], [", au mur "], ["0,5", OR]], "cos 30° ≈ 0,87 et sin 30° = 0,5"],
      [15.9, [["Les carrés : "], ["0,75", BL], [" + "], ["0,25", OR], [" = 1"]], "l'anneau a un rayon de 1 : c'est Pythagore"],
      [19.9, [["Cosinus au sol", BL], [", "], ["sinus au mur", OR]], "les deux coordonnées de la bille"]];
    function pose(x, y, P, ux, uy, vx, vy){ var e = ux * vy - uy * vx, dx = x - P[0], dy = y - P[1], a = Math.atan2((ux * dy - uy * dx) / e, (dx * vy - dy * vx) / e) * 180 / PI; if (a < 0) a += 360; a = mg.value ? Math.round(a / 15) * 15 : Math.round(a); th.set(a % 360); }
    c.pointer(function(type, q){ var p = V.pt(q), g = G, sur = null; if (!g.M) return; if (Math.hypot(p.x - g.M[0], p.y - g.M[1]) < 28) sur = "M"; else if (Math.hypot(p.x - g.cx, p.y - g.cy) < g.r + 18) sur = "c";
      if (orb.geste(type, p, sur || p.y > g.y0)) return; if (type === "move"){ c.cv.style.cursor = sur ? "pointer" : p.y < g.y0 ? "grab" : "default"; return; }
      if (type === "down" && sur){ stop(); drag = sur; } if (drag && (type === "down" || type === "drag")){ if (drag === "M") pose(p.x, p.y, g.O, g.U[0], g.U[1], g.Z[0], g.Z[1]); else pose(p.x, p.y, [g.cx, g.cy], 1, 0, 0, -1); } if (type === "up") drag = null; });
    /* vue : un peu tournée pour que l'anneau reste rond ; la maquette remplit la place libre */
    function vue(W, h0, h1, dk){ var ob = {a:D.clamp(orb.a - 0.24, -0.52, 0.55), e:orb.e}, L = [[A0, B0, HM + 0.06], [A1, B0, HM + 0.06], [A0, B1, HM + 0.06], [A0, B1, -0.18], [A1, B1, -0.18], [A1, B0, -0.18], [1.5, BC, HC + 1.15]], Y = Q.vue(100, 0, 0, dk, ob), a = 1e9, b = -1e9, u = 1e9, v = -1e9; L.forEach(function(p){ var q = Y.I(p[0], p[1], p[2]); a = Math.min(a, q[0]); b = Math.max(b, q[0]); u = Math.min(u, q[1]); v = Math.max(v, q[1]); }); var f = Math.min((W - 16) / (b - a), (h1 - h0) / (v - u)); return Q.vue(100 * f, W / 2 - (a + b) / 2 * f, (h0 + h1) / 2 - (u + v) / 2 * f, dk, ob); }
    function trait(ctx, P, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = dash ? "butt" : "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); P.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.stroke(); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), mob = W < 420, v = on ? d : +th.value, a = v * PI / 180, cs = Math.cos(a), sn = Math.sin(a); if (Math.abs(cs) < 1e-12) cs = 0; if (Math.abs(sn) < 1e-12) sn = 0;
      var fixe = !on || (t >= 11.9 && t < 19.9), sC = on ? (t < 3.2 ? 0.45 : t < 6.7 ? 1 : t < 10.2 ? 0.3 : 1) : 1, sS = on ? (t < 3.2 ? 0.45 : t < 6.7 ? 0.3 : 1) : 1, y0 = G.y0 = H - 150, blc = dk ? "#7db2ff" : BL, orc = dk ? "#ffa25c" : OR, vec = dk ? "#5fd39a" : VE, enc = dk ? "#e6eefa" : "#15243a";
      var ap = function(x){ return (D.sg(x, 3) === " = " ? " = " : " ≈ ") + D.nz(x, 3); };
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.25) : 1); else Q.head(ctx, W, [["cos θ" + ap(cs), BL], ["   "], ["sin θ" + ap(sn), OR]], "θ = " + D.nz(v, 0) + "°" + (rad(v) ? " = " + rad(v) : "") + " : ombre au sol, ombre au mur");
      var Y = vue(W, 84, y0 - 12, dk), I = Y.I, SS = Y.S, P = I(cs, BC, HC + sn), O = I(0, BC, HC), ux = I(1, BC, HC), uz = I(0, BC, HC + 1); G.M = P; G.O = O; G.U = [ux[0] - O[0], ux[1] - O[1]]; G.Z = [uz[0] - O[0], uz[1] - O[1]];
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d", function(x){ var i, tk = dk ? "#dfe9f7" : "#33445c"; Y.socle(x, A0, A1, B0, B1, {sol:"parquet", ep:0.14}); Y.murs(x, A0, A1, B0, B1, HM);
          /* règle posée au sol et règle fixée au mur, de −1 à 1 */
          Y.poly(x, [[-1.12, BC - 0.09, 0.004], [1.12, BC - 0.09, 0.004], [1.12, BC + 0.4, 0.004], [-1.12, BC + 0.4, 0.004]], dk ? "#22324c" : "#fbfcfe"); Y.poly(x, [[A0 + 0.004, BC - 0.09, HC - 1.12], [A0 + 0.004, BC + 0.4, HC - 1.12], [A0 + 0.004, BC + 0.4, HC + 1.12], [A0 + 0.004, BC - 0.09, HC + 1.12]], dk ? "#1b2940" : "#fdfefe");
          for (i = -10; i <= 10; i++){ var m = i / 10, l = i % 10 === 0 ? 0.13 : i % 5 === 0 ? 0.10 : 0.05; trait(x, [I(m, BC + 0.06, 0.004), I(m, BC + 0.06 + l, 0.004)], tk, i % 5 === 0 ? 1.5 : 0.9); trait(x, [I(A0, BC + 0.06, HC + m), I(A0, BC + 0.06 + l, HC + m)], tk, i % 5 === 0 ? 1.5 : 0.9); }
          [[-1, "−1"], [0, "0"], [1, "1"]].forEach(function(q){ Y.plan(x, [q[0], BC + 0.285, 0.004], [0.01, 0, 0], [0, 0.01, 0], function(z){ z.fillStyle = tk; z.font = "800 15px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillText(q[1], 0, 0); }); Y.plan(x, [A0, BC + 0.285, HC + q[0] * 0.985], [0, -0.01, 0], [0, 0, -0.01], function(z){ z.fillStyle = tk; z.font = "800 15px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillText(q[1], 0, 0); }); });
          /* pattes de fixation de l'anneau */
          [[0.7071, 0.7071], [-0.7071, 0.7071], [0.7071, -0.7071], [-0.7071, -0.7071]].forEach(function(q){ Y.tige(x, [q[0], B0, HC + q[1]], [q[0], BC, HC + q[1]], 0.03, dk ? "#8fa5c4" : "#8896a8"); }); }, Y.orb);
        /* nappes de lumière */
        Y.poly(ctx, [[-1.06, BC, HC + 1.2], [1.06, BC, HC + 1.2], [1.06, BC, 0], [-1.06, BC, 0]], "#ffd75e", (dk ? 0.07 : 0.10) * sC + (sC === 1 && on && t < 6.7 ? 0.07 : 0)); Y.poly(ctx, [[1.42, BC, HC - 1.06], [1.42, BC, HC + 1.06], [A0, BC, HC + 1.06], [A0, BC, HC - 1.06]], "#ffd75e", (dk ? 0.07 : 0.10) * sS + (sS === 1 && on && t < 10.2 ? 0.07 : 0));
        /* ombres : longueur mesurée, puis tache */
        ctx.save(); ctx.globalAlpha *= Math.min(1, sC + 0.1); Y.poly(ctx, [[0, BC - 0.045, 0.005], [cs, BC - 0.045, 0.005], [cs, BC + 0.045, 0.005], [0, BC + 0.045, 0.005]], blc); ctx.restore(); Y.disque(ctx, cs, BC, 0.006, 0.085, dk ? "#000814" : "#1a2436", 0.85);
        ctx.save(); ctx.globalAlpha *= Math.min(1, sS + 0.1); Y.poly(ctx, [[A0 + 0.005, BC - 0.065, HC], [A0 + 0.005, BC + 0.055, HC], [A0 + 0.005, BC + 0.055, HC + sn], [A0 + 0.005, BC - 0.065, HC + sn]], orc); ctx.restore(); Y.plan(ctx, [A0 + 0.006, BC, HC + sn], [0, 1, 0], [0, 0, 1], function(x){ x.globalAlpha = 0.85; x.fillStyle = dk ? "#000814" : "#1a2436"; x.beginPath(); x.arc(0, 0, 0.085, 0, 7); x.fill(); });
        /* axes de l'anneau, angle, rayon */
        trait(ctx, [I(-1, BC, HC), I(1, BC, HC)], dk ? "rgba(200,218,245,.45)" : "rgba(70,90,120,.5)", 1.2); trait(ctx, [I(0, BC, HC - 1), I(0, BC, HC + 1)], dk ? "rgba(200,218,245,.45)" : "rgba(70,90,120,.5)", 1.2);
        var i, L = [], n = Math.max(2, Math.ceil(v / 5)); L.push(O); for (i = 0; i <= n; i++){ var q = a * i / n; L.push(I(0.26 * Math.cos(q), BC, HC + 0.26 * Math.sin(q))); } ctx.save(); ctx.globalAlpha *= 0.3; ctx.fillStyle = vec; ctx.beginPath(); L.forEach(function(p, j){ ctx[j ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.fill(); ctx.restore(); trait(ctx, L.slice(1), vec, 2.4);
        if (fixe){ ctx.save(); ctx.globalAlpha *= 0.16; ctx.fillStyle = enc; ctx.beginPath(); [O, I(cs, BC, HC), P].forEach(function(p, j){ ctx[j ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.fill(); ctx.restore(); trait(ctx, [O, I(cs, BC, HC)], blc, 4); trait(ctx, [I(cs, BC, HC), P], orc, 4); }
        if (tg.value){ trait(ctx, [I(1, BC, HC - 1.18), I(1, BC, HC + 1.18)], dk ? "#b9a2ff" : VI, 1.6, [5, 4]); var tn = cs ? sn / cs : 9; if (Math.abs(tn) <= 1.18){ trait(ctx, [O, I(1, BC, HC + tn)], dk ? "#b9a2ff" : VI, 1.4, [3, 3]); trait(ctx, [ux, I(1, BC, HC + tn)], dk ? "#b9a2ff" : VI, 4.5); } }
        trait(ctx, [O, P], enc, 2.6);
        /* rayons lumineux qui passent par la bille */
        trait(ctx, [P, I(cs, BC, 0)], "rgba(" + (dk ? "125,178,255," : "31,95,191,") + sC + ")", 1.8, [5, 4]); trait(ctx, [P, I(A0, BC, HC + sn)], "rgba(" + (dk ? "255,162,92," : "217,101,15,") + sS + ")", 1.8, [5, 4]);
        /* anneau d'acier */
        var R = []; for (i = 0; i <= 72; i++) R.push(I(Math.cos(i * PI / 36), BC, HC + Math.sin(i * PI / 36))); var e = Math.max(5, SS * 0.07); trait(ctx, R, dk ? "#3c4f6c" : "#5d6c80", e); trait(ctx, R.map(function(p){ return [p[0] - e * 0.14, p[1] - e * 0.16]; }), dk ? "#9fb4d2" : "#dbe3ec", e * 0.34);
        for (i = 0; i < 12; i++){ var g = i * PI / 6; trait(ctx, [I(0.94 * Math.cos(g), BC, HC + 0.94 * Math.sin(g)), I(1.02 * Math.cos(g), BC, HC + 1.02 * Math.sin(g))], dk ? "#dfe9f7" : "#26344a", i % 3 ? 1 : 1.8); }
        D.disc(ctx, O[0], O[1], 4, enc);
        /* lampes : barre au-dessus, barre à droite */
        var al = dk ? "#4d6a93" : "#43536a"; Y.boite(ctx, -1.1, BC - 0.07, HC + 1.2, 2.2, 0.14, 0.07, al); Y.poly(ctx, [[-1.08, BC + 0.07, HC + 1.2], [1.08, BC + 0.07, HC + 1.2], [1.08, BC + 0.07, HC + 1.222], [-1.08, BC + 0.07, HC + 1.222]], sC > 0.9 ? "#ffe07a" : "#a99a66");
        Y.boite(ctx, 1.42, BC - 0.07, HC - 1.1, 0.07, 0.14, 2.2, al); Y.poly(ctx, [[1.42, BC + 0.07, HC - 1.08], [1.44, BC + 0.07, HC - 1.08], [1.44, BC + 0.07, HC + 1.08], [1.42, BC + 0.07, HC + 1.08]], sS > 0.9 ? "#ffe07a" : "#a99a66"); Y.boite(ctx, 1.36, BC - 0.13, 0, 0.19, 0.26, 0.05, al); Y.boite(ctx, 1.43, BC - 0.03, 0.05, 0.05, 0.06, HC - 1.15, al);
        Y.bille(ctx, cs, BC, HC + sn, 0.1, dk ? "#5fd39a" : "#2f9a66"); });
      if (!on && !drag) D.appel(ctx, P[0], P[1], SS * 0.12 + 2, VE, T0);
      /* étiquettes des deux ombres */
      var ts = 14.5, sol = I(cs, BC + 0.02, 0);
      if (!on || t >= 3.2 && (t < 6.7 || t >= 10.2)){ var av = I(cs, B1, 0), yt = Math.min(y0 - 24, Math.max(av[1] + 4, sol[1] + 42)); Q.tag(ctx, D.clamp((sol[0] + av[0]) / 2, 52, W - 52), yt, [["cosinus", BL, ts]], sol[0], sol[1] + 4, W); }
      if (!on || t >= 6.7){ var bm = I(A0, BC + 0.28, HM), haut = I(A0, BC, HC + 1.14); Q.tag(ctx, Math.max(46, bm[0]), Math.max(94, bm[1] - 15), [["sinus", OR, ts]], haut[0], haut[1], W); }
      if (!SFA.studio) orb.conseil(ctx, 92, y0 - 18, T0);
      /* carte : le même point vu de face */
      Q.carte(ctx, 14, y0, W - 28, H - y0 - 14); var r = G.r = 51, cx = G.cx = 14 + (mob ? 76 : 80), cy = G.cy = y0 + 68, px = cx + r * cs, py = cy - r * sn, gr = dk ? "rgba(160,185,225,.5)" : "#9aa6b6", tx = cx + r + (mob ? 30 : 34), nb = function(x, w){ return fixe ? ap(x) : " = ?"; };
      D.raw(ctx, function(){ trait(ctx, [[cx - r - 11, cy], [cx + r + 11, cy]], gr, 1.2); trait(ctx, [[cx, cy - r - 9], [cx, cy + r + 9]], gr, 1.2); ctx.strokeStyle = dk ? "#c9d6e8" : "#44546b"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.strokeStyle = vec; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, -a, true); ctx.stroke(); trait(ctx, [[cx, cy], [px, py]], enc, 1.6); trait(ctx, [[cx, cy], [px, cy]], blc, 4); trait(ctx, [[px, cy], [px, py]], orc, 4); D.disc(ctx, px, py, 7, dk ? "#16243a" : "#ffffff"); D.disc(ctx, px, py, 5.6, vec); });
      D.T(ctx, "1", cx + r + 7, cy + 12, {s:12.5, w:700, c:D.MUT}); var s1 = mob ? 16 : 18, rr = rad(v), car = on && t >= 15.9 && t < 19.9;
      D.T(ctx, fixe ? "θ = " + D.nz(v, 0) + "°" + (rr ? " = " + rr : "") : "θ tourne", tx, y0 + 30, {s:s1, w:800, c:VE, a:"left"});
      if (car){ D.T(ctx, "cos² θ = 0,75", tx, y0 + 60, {s:s1, w:800, c:BL, a:"left"}); D.T(ctx, "sin² θ = 0,25", tx, y0 + 88, {s:s1, w:800, c:OR, a:"left"}); D.T(ctx, "somme = 1", tx, y0 + 114, {s:s1, w:800, a:"left"}); }
      else { D.T(ctx, "cos θ" + (on && t < 3.2 ? " = ?" : nb(cs)), tx, y0 + 64, {s:s1 + 2, w:800, c:BL, a:"left"}); D.T(ctx, "sin θ" + (on && t < 6.7 ? " = ?" : nb(sn)), tx, y0 + 96, {s:s1 + 2, w:800, c:OR, a:"left"}); if (tg.value) D.T(ctx, cs === 0 || v % 180 === 90 ? "pas de tangente" : "tan θ" + ap(sn / cs), tx, y0 + 122, {s:mob ? 14.5 : 16, w:800, c:VI, a:"left"}); }
      /* place libre à droite : les deux ombres sur leurs règles */
      if (W > 440) [[cs, blc, y0 + 64, 3.2], [sn, orc, y0 + 96, 6.7]].forEach(function(q){ var l = W > 520 ? 52 : 44, m = W - l - 30, y = q[2], i; D.raw(ctx, function(){ trait(ctx, [[m - l, y], [m + l, y]], gr, 1.4); for (i = -2; i <= 2; i++) trait(ctx, [[m + i * l / 2, y - (i % 2 ? 3 : 5)], [m + i * l / 2, y + (i % 2 ? 3 : 5)]], gr, 1.2); if (!on || t >= q[3]){ trait(ctx, [[m, y], [m + l * q[0], y]], q[1], 5); D.disc(ctx, m + l * q[0], y, 5, enc); } }); });
      if (W > 440) [["−1", -1], ["0", 0], ["1", 1]].forEach(function(q){ var l = W > 520 ? 52 : 44; D.T(ctx, q[0], W - l - 30 + l * q[1], y0 + 116, {s:13, w:700, c:D.MUT}); });
      V.end();
      var z = function(x){ return fixe ? x : "?"; }; ro.set(0, z((rr ? rr + (v ? " ≈ " : " = ") : "≈ ") + D.nz(a, 3))); ro.set(1, z(ap(cs).replace(" = ", "").replace(/^ /, ""))); ro.set(2, z(ap(sn).replace(" = ", "").replace(/^ /, ""))); ro.set(3, z(cs === 0 || v % 180 === 90 ? "non définie" : ap(sn / cs).replace(" = ", "").replace(/^ /, ""))); ro.set(4, z(quad(v))); ro.set(5, on && t < 15.9 ? "?" : "1");
      nt(on ? "Le rayon de l'anneau est l'unité : chaque ombre se lit sur une règle graduée de −1 à 1." : v % 90 === 0 ? "Sur un axe : une des deux ombres est au zéro de sa règle, l'autre à une extrémité." : "cos θ est l'abscisse (bleu), sin θ l'ordonnée (orange). Le même sin θ revient pour θ = " + D.nz(((180 - v) % 360 + 360) % 360, 0) + "°, et le même cos θ pour θ = " + D.nz(360 - v, 0) + "°."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c06-cercle> */

/* ---------- enroulement ---------- */
/* <v8 m4-c06-enroulement> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré » : un disque de rayon 1 et un ruban gradué en rayons ; le ruban s'enroule, la longueur enroulée est l'angle en radians */
var H = 600, PI = Math.PI, TW = 2 * PI, BL = "#1a5fa8", VE = "#0f7a5c", OR = "#b85c00", BW = 19;
/* multiples de π/2 : « π », « 3π/2 »… ; sinon null */
function mpi(v){ var n = Math.round(v / (PI / 2)); if (Math.abs(v - n * PI / 2) > 1e-6) return null; if (!n) return "0"; var a = Math.abs(n), s = n < 0 ? "−" : ""; return s + (a % 2 ? (a === 1 ? "" : a) + "π/2" : (a === 2 ? "" : a / 2) + "π"); }
SFA.sim({
  id:"m4-c06-enroulement", ch:"c06", tag:"Animation",
  titre:"Enrouler la droite réelle autour du cercle",
  resume:"Un ruban gradué en rayons s'enroule sur un disque : la longueur enroulée, c'est l'angle en radians. Un tour : 2π ≈ 6,28 rayons.",
  but:"Glisse le point vert sur le disque ou sur la droite graduée du bas : le ruban s'enroule d'une longueur t. Quand fait-on un demi-tour ? Un tour complet ? Que se passe-t-il pour t négatif ? Le bouton « Dérouler / enrouler » remet le ruban droit, puis l'enroule.",
  aRetenir:"1 radian = angle qui intercepte un arc de longueur 1 sur le cercle de rayon 1. Un tour complet mesure 2π rad = 360°, donc π rad = 180° et 1 rad ≈ 57,3°. Le sens positif est antihoraire ; t et t + 2π désignent le même point.",
  piege:"π rad = 180°, pas 3,14°. Pour convertir : degrés = radians × 180/π. Ne confonds pas t = 2 (rad) avec un angle de 2°.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 21.8, T0 = 0, G = {}, drag = null, wake = 5, sens = 0;
    var tt = k.slider("Nombre t", -7, 14, 0.05, 4, "", stop), wr = k.slider("Enroulement", 0, 100, 1, 100, "%", function(){ stop(); sens = 0; });
    k.button("Dérouler / enrouler", function(){ stop(); sens = wr.value > 50 ? -1 : 1; }, true);
    [["t = π/2", PI / 2], ["t = π", PI], ["t = 2π", TW], ["t = −π", -PI]].forEach(function(q){ k.button(q[0], function(){ stop(); sens = 0; wr.set(100); tt.set(q[1]); }); });
    var demo = D.demo(k, function(){ sens = 0; drive(0); }), ro = k.readouts(["t (rad)", "Angle en degrés", "Nombre de tours", "Ramené entre 0 et 2π"]), nt = D.note(k);
    function stop(){ demo.stop(); wake = 3; }
    function drive(t){ wr.set(100); tt.set(t < 9 ? D.ease(D.u(t, 3.5, 5.5)) : t < 14.3 ? D.lerp(1, PI, D.ease(D.u(t, 9, 10.8))) : D.lerp(PI, TW, D.ease(D.u(t, 14.3, 16.5)))); }
    var TI = [[0, "Combien de rayons pour", "faire le tour ?", 1],
      [3.2, "On enroule un ruban", ["une graduation = un rayon du disque", "une graduation = un rayon"]],
      [5.6, [["Un rayon enroulé : "], ["1 radian", VE]], "un angle d'environ 57,3°"],
      [9, "On continue d'enrouler", ""],
      [10.9, [["Demi-tour : "], ["π ≈ 3,14", VE]], "π radians = 180°"],
      [14.3, "Encore un demi-tour", ""],
      [16.6, [["Le tour : "], ["2π ≈ 6,28", VE], [" rayons"]], "2π radians = 360°"]];
    c.pointer(function(type, q){ var p = V.pt(q), g = G, sur = null; if (!g.r) return; if (g.M && Math.hypot(p.x - g.M[0], p.y - g.M[1]) < 26) sur = "M"; else if (p.y > g.y0 + 34 && p.y < g.y0 + 92) sur = "L"; else if (Math.hypot(p.x - g.cx, p.y - g.cy) < g.r + 2 * BW && Math.hypot(p.x - g.cx, p.y - g.cy) > g.r * 0.5) sur = "D";
      if (type === "move"){ c.cv.style.cursor = sur === "L" ? "ew-resize" : sur ? "grab" : "default"; return; } if (type === "down" && sur){ stop(); sens = 0; drag = sur; if (sur !== "L") wr.set(100); }
      if (drag && (type === "down" || type === "drag")){ if (drag === "L") tt.set(D.clamp(Math.round(g.iv(p.x) * 20) / 20, -7, 14)); else { var a = Math.atan2(g.cy - p.y, p.x - g.cx), v = a + TW * Math.round((tt.value - a) / TW); tt.set(D.clamp(Math.round(v * 20) / 20, -7, 14)); } } if (type === "up") drag = null; render(); });
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), mob = W < 420, T = +tt.value, w = on ? 1 : wr.value / 100, u = T * w, tot = on ? TW : T, sg = tot < 0 ? -1 : 1, au = Math.abs(u), y0 = G.y0 = H - 118, r = G.r = Math.min(122, W / 2 - 60), cx = G.cx = W / 2, cy = G.cy = 92 + (y0 - 92) / 2 + 2, calme = !on || (t >= 5.6 && t < 9) || (t >= 10.9 && t < 14.3) || t >= 16.6, enc = dk ? "#e6eefa" : "#15243a", ve = dk ? "#5fd39a" : "#14805f", bl = dk ? "#7db2ff" : BL;
      var nT = D.nz(T, 2), pT = mpi(T), dg = T * 180 / PI, sd = Math.abs(dg * 10 - Math.round(dg * 10)) < 1e-6 ? "" : "≈ ", dgs = sd + D.nz(dg, 1) + "°";
      if (on && h[3]){ D.card(ctx, 10, 10, W - 20, 72); D.fit(ctx, h[1], 24, 34, W - 46, {s:mob ? 21 : 25, w:800, a:"left"}); D.fit(ctx, h[2], 24, 62, W - 46, {s:mob ? 21 : 25, w:800, a:"left"}); }
      else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.25));
      else if (w < 0.995) D.head(ctx, W, [["Enroulé : "], [D.nz(au, 2) + " rayon" + (au >= 2 ? "s" : ""), VE]], "sur un ruban de longueur " + D.nz(Math.abs(T), 2));
      else D.head(ctx, W, [["t = " + (pT && T ? pT : nT) + " : "], [dgs, VE]], (pT && T ? "t ≈ " + D.fx(T, 2) + " ; " : "") + (T < 0 ? "sens des aiguilles d'une montre" : T > TW + 1e-6 ? "plus d'un tour : le ruban repasse sur lui-même" : "longueur enroulée = angle en radians"));
      /* position d'une graduation s du ruban, à la distance off du disque */
      var aT = Math.abs(tot); function lay(s){ var a = Math.abs(s), v = 0, n; for (n = 1; n < 3; n++) if (aT > n * TW) v += D.ease(D.u(aT - n * TW, 0, 0.45)) * D.ease(D.u(a - n * TW, -0.55, 0.05)); return BW * v; }
      function pos(s, off){ var a = Math.abs(s), e = Math.min(a, au) * sg, R = r + lay(e) + off, x = cx + R * Math.cos(e), y = cy - R * Math.sin(e), d = Math.max(0, a - au) * r; return [x - Math.sin(e) * sg * d, y - Math.cos(e) * sg * d, e]; }
      D.raw(ctx, function(){
        /* droite des nombres, tangente au disque : rappel discret */
        ctx.save(); ctx.beginPath(); ctx.rect(-500, 88, W + 1000, y0 - 92); ctx.clip(); D.line(ctx, [[cx + r, 80], [cx + r, y0]], dk ? "rgba(160,185,225,.35)" : "rgba(95,110,135,.4)", 1.4, [5, 5]);
        /* disque */
        ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.6)" : "rgba(20,40,75,.28)"; ctx.shadowBlur = 22; ctx.shadowOffsetY = 9; D.disc(ctx, cx, cy, r, dk ? "#2b3c57" : "#dbe3ec"); ctx.restore();
        ctx.fillStyle = D.lin(ctx, cx - r, cy - r, cx + r, cy + r, dk ? [[0, "#4a6084"], [0.5, "#31445f"], [1, "#22324a"]] : [[0, "#ffffff"], [0.5, "#edf1f6"], [1, "#cdd7e3"]]); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TW); ctx.fill(); ctx.strokeStyle = dk ? "#8fa5c4" : "#7c8ba0"; ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = dk ? "rgba(200,218,245,.14)" : "rgba(90,110,140,.16)"; ctx.lineWidth = 1; [0.94, 0.52].forEach(function(z){ ctx.beginPath(); ctx.arc(cx, cy, r * z, 0, TW); ctx.stroke(); });
        /* angle balayé */
        if (au > 0.01){ var full = au >= TW; ctx.fillStyle = dk ? "rgba(95,211,154,.26)" : "rgba(20,128,95,.18)"; ctx.beginPath(); if (!full) ctx.moveTo(cx, cy); ctx.arc(cx, cy, r * 0.52, 0, full ? TW : -u, !full && sg > 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = ve; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(cx, cy, r * 0.52, 0, full ? TW : -u, !full && sg > 0); ctx.stroke(); }
        /* repères du disque */
        for (var i = 0; i < 4; i++){ var a = i * PI / 2; D.line(ctx, [[cx + r * 0.95 * Math.cos(a), cy - r * 0.95 * Math.sin(a)], [cx + (r - 1) * Math.cos(a), cy - (r - 1) * Math.sin(a)]], enc, 2); }
        /* ruban */
        var P = [], s, n = Math.max(1, Math.ceil(Math.min(au, aT) / 0.05)); for (i = 0; i <= n; i++) P.push(i / n * Math.min(au, aT)); if (aT > au + 1e-4) P.push(aT);
        if (aT > 0.005){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(60,45,0,.28)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; ctx.beginPath(); P.forEach(function(s, j){ var q = pos(s * sg, 0.5); ctx[j ? "lineTo" : "moveTo"](q[0], q[1]); }); P.slice().reverse().forEach(function(s){ var q = pos(s * sg, BW); ctx.lineTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = dk ? "#e2b23a" : "#ffd75e"; ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#8d6a14" : "#c0921c"; ctx.lineWidth = 1; ctx.stroke();
          for (i = 0; i <= Math.floor(aT * 10 + 1e-6); i++){ s = i / 10 * sg; if (i > au * 10 + 75) break; var ent = i % 10 === 0, l = ent ? 9 : i % 5 === 0 ? 8 : 5, p = pos(s, 1), q = pos(s, l); D.line(ctx, [[p[0], p[1]], [q[0], q[1]]], "#3a2c05", ent ? 1.9 : 1); if (ent && i){ var m = pos(s - 0.10 * sg, BW * 0.54); if (m[1] > 96 && m[1] < y0 - 12 && m[0] > 20 && m[0] < W - 20){ ctx.save(); ctx.translate(m[0], m[1]); ctx.rotate(-m[2] + PI / 2); ctx.font = "800 13px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#2b2003"; ctx.fillText(String(i / 10), 0, 0.5); ctx.restore(); } } }
          /* longueur enroulée, contre le disque */
          var A = []; for (i = 0; i <= n; i++){ var z = pos(i / n * au * sg, 0); A.push([z[0], z[1]]); } if (au > 0.01) D.line(ctx, A, ve, 4.5); }
        /* le rayon sert d'étalon : il pivote et se pose sur le ruban */
        if (on && t < 9){ var pv = D.ease(D.u(t, 0.9, 2.3)), e0; if (pv < 1){ var aa = PI - pv * PI / 2; D.line(ctx, [[cx + r, cy], [cx + r + r * Math.cos(aa), cy - r * Math.sin(aa)]], bl, 6); } else { var K = []; for (i = 0; i <= 24; i++){ e0 = pos(i / 24, BW + 3.5); K.push([e0[0], e0[1]]); } D.line(ctx, K, bl, 6); } }
        ctx.restore();
        D.line(ctx, [[cx, cy], [cx + r - 1, cy]], bl, 3.4); var E = pos(u, 0); if (au > 0.01) D.line(ctx, [[cx, cy], [E[0], E[1]]], enc, 2.2); D.disc(ctx, cx, cy, 8, dk ? "#c9d6e8" : "#5d6c80"); D.disc(ctx, cx, cy, 3, dk ? "#22324a" : "#ffffff");
        /* un point parcourt la longueur enroulée pendant les pauses */
        if (on && calme){ var gl = pos(u * ((t * 0.55) % 1), 0); D.disc(ctx, gl[0], gl[1], 6.5, "#ffffff"); D.disc(ctx, gl[0], gl[1], 4, ve); }
        G.M = null; var F = pos(tot, 0); if (on){ if (au > 0.01){ D.disc(ctx, E[0], E[1], 8, dk ? "#16243a" : "#ffffff"); D.disc(ctx, E[0], E[1], 5.6, ve); } } else { var vis = F[1] > 96 && F[1] < y0 - 10 && F[0] > 8 && F[0] < W - 8; if (vis){ if (w > 0.995) G.M = [F[0], F[1]]; D.disc(ctx, F[0], F[1], 9, ve); D.disc(ctx, F[0], F[1], 6, dk ? "#16243a" : "#ffffff"); } } });
      if (!on && G.M && !drag) D.appel(ctx, G.M[0], G.M[1], 10, VE, T0);
      /* textes du disque */
      [["0", 0], ["π/2", PI / 2], ["π", PI], ["3π/2", 3 * PI / 2]].forEach(function(q){ var a = q[1], g = q[1] ? sg : -sg, o = a % PI ? 17 : 13; D.T(ctx, q[0], cx + r * 0.82 * Math.cos(a) - Math.sin(a) * g * o, cy - r * 0.82 * Math.sin(a) - Math.cos(a) * g * o, {s:14, w:700, c:D.MUT}); });
      D.T(ctx, "rayon", cx + r * 0.42, cy + (sg > 0 ? 13 : -13) * (TW - au % TW > 0.05 && TW - au % TW < 0.75 && au > 1 ? -1 : 1), {s:14.5, w:800, c:BL});
      if (calme && au > 0.05){ var la = (pT && w > 0.995 ? pT : D.nz(u, 2)) + " rad", md, rl, mo = au % TW; if (au > 4.4){ rl = 0.29; md = [PI / 2, 3 * PI / 2, PI].filter(function(z){ return Math.abs(Math.atan2(Math.sin(z - mo), Math.cos(z - mo))) > 0.75; })[0]; } else if (au > 2.4){ rl = 0.30; md = au / 2; } else { rl = 0.75; md = au < 0.95 ? au + 0.33 : au / 2; }
        D.T(ctx, la, cx + r * rl * Math.cos(md * sg), cy - r * rl * Math.sin(md * sg), {s:mob ? 16 : 18, w:800, c:VE}); }
      /* carte du bas : la même longueur sur la droite graduée */
      D.card(ctx, 10, y0, W - 20, 106); var xa = 34, xb = W - 34, sc = (xb - xa) / 21, X = function(v){ return xa + (v + 7) * sc; }, yl = y0 + 62; G.iv = function(x){ return (x - xa) / sc - 7; };
      var L = calme ? [["t = " + (pT && T ? pT + " ≈ " + D.fx(T, 2) : nT), VE], ["   soit   "], [dgs], ["   soit   "], [(Math.abs(T / TW * 100 - Math.round(T / TW * 100)) < 1e-6 ? "" : "≈ ") + D.nz(T / TW, 2) + " tour" + (Math.abs(T / TW) >= 2 ? "s" : "")]] : [["longueur enroulée : t = ?", VE]]; var sz = mob ? 16 : 18; while (sz > 12.5 && D.segW(ctx, L, sz) > W - 44) sz -= 0.25; D.seg(ctx, L, W / 2, y0 + 23, sz, "center");
      D.raw(ctx, function(){ var v; D.line(ctx, [[xa - 8, yl], [xb + 8, yl]], dk ? "#8fa5c4" : "#5f6b7a", 1.6); for (v = -7; v <= 14; v++) D.line(ctx, [[X(v), yl - 4], [X(v), yl + 4]], dk ? "#8fa5c4" : "#5f6b7a", 1); [-2, -1, 1, 2, 3, 4].forEach(function(m){ D.line(ctx, [[X(m * PI), yl - 9], [X(m * PI), yl + 9]], dk ? "#ffa25c" : "#d9650f", 2.2); }); D.line(ctx, [[X(0), yl - 9], [X(0), yl + 9]], enc, 2); if (w < 0.995) D.line(ctx, [[X(0), yl], [X(T), yl]], dk ? "rgba(95,211,154,.35)" : "rgba(20,128,95,.3)", 6); D.line(ctx, [[X(0), yl], [X(u), yl]], ve, 6); });
      [[-2, "−2π"], [-1, "−π"], [0, "0"], [1, "π"], [2, "2π"], [3, "3π"], [4, "4π"]].forEach(function(m){ D.T(ctx, m[1], X(m[0] * PI), yl + 24, {s:14.5, w:800, c:m[0] ? OR : D.INK}); });
      if (!on && !drag) D.appel(ctx, X(T), yl, 9, VE, T0 + 0.6); D.dot(ctx, X(T), yl, VE, 8); V.end();
      var q = function(z){ return calme ? z : "?"; }, md2 = ((T % TW) + TW) % TW; if (TW - md2 < 1e-9) md2 = 0; var pm = mpi(md2);
      ro.set(0, q(pT && T ? pT + " ≈ " + D.fx(T, 2) : nT)); ro.set(1, q(dgs)); ro.set(2, q((Math.abs(T / TW * 100 - Math.round(T / TW * 100)) < 1e-6 ? "" : "≈ ") + D.nz(T / TW, 2))); ro.set(3, q(T >= 0 && T < TW && !pT ? nT : pm ? pm + (pm === "0" ? "" : " ≈ " + D.fx(md2, 2)) : "≈ " + D.fx(md2, 2)));
      nt(on ? "Le ruban est gradué avec le rayon du disque : la longueur enroulée est l'angle, en radians." : T < 0 ? "t négatif : on enroule dans l'autre sens, celui des aiguilles d'une montre." : T >= TW ? "Après 2π, le ruban repasse aux mêmes points : t et t − 2π donnent le même point du cercle." : "Degrés = radians × 180/π : ici " + D.nz(T, 2) + " × 180/π " + (sd ? "≈ " : "= ") + D.nz(dg, 1) + "°."); }
    k.draw(function(){ wake = Math.max(wake, 2); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); return; }
      if (sens){ var v = wr.value + sens * 42 * dt; if (v >= 100){ v = 100; sens = 0; } if (v <= 0){ v = 0; sens = 0; } wr.set(v); wake = Math.max(wake, 1); } if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c06-enroulement> */

/* ---------- angles associés ---------- */
/* <v8 m4-c06-angles-associes> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : une symétrie à la fois ; le triangle (cos x en bleu, sin x en orange) se replie et donne l'angle associé ; le signe moins est en rouge */
var M = D.M, H = 620, PI = Math.PI, RC = Math.SQRT1_2;
/* angle, nom, cos et sin en fonction de x, phrase */
var AS = {
  pm:{n:"π − *x*", s:"π − x", d:function(x){ return 180 - x; }, c:["−", "cos"], i:["", "sin"], p:["symétrie d'axe vertical : même sinus, cosinus opposés", "même sinus, cosinus opposés"]},
  pp:{n:"π + *x*", s:"π + x", d:function(x){ return 180 + x; }, c:["−", "cos"], i:["−", "sin"], p:["demi-tour autour du centre : cosinus et sinus opposés", "demi-tour : cosinus et sinus opposés"]},
  mm:{n:"−*x*", s:"−x", d:function(x){ return -x; }, c:["", "cos"], i:["−", "sin"], p:["symétrie d'axe horizontal : même cosinus, sinus opposés", "même cosinus, sinus opposés"]},
  co:{n:"π/2 − *x*", s:"π/2 − x", d:function(x){ return 90 - x; }, c:["", "sin"], i:["", "cos"], p:["symétrie d'axe *y* = *x* : cosinus et sinus s'échangent", "cosinus et sinus s'échangent"]}};
SFA.sim({
  id:"m4-c06-angles-associes", ch:"c06", tag:"Symétries",
  titre:"Angles associés : π − x, π + x, −x, π/2 − x",
  resume:"Un triangle se replie sur le cercle : à partir de cos x et sin x, on lit ceux de π − x, π + x, −x et π/2 − x, sans calculatrice.",
  but:"Choisis un angle associé : le triangle de x se replie et donne son cosinus et son sinus. Glisse le point x (entre 5° et 85°) : la relation reste vraie. Pour t'entraîner, active « Cacher les réponses », réponds, puis vérifie.",
  aRetenir:"cos(π − x) = −cos x et sin(π − x) = sin x ; cos(π + x) = −cos x et sin(π + x) = −sin x ; cos(−x) = cos x et sin(−x) = −sin x ; cos(π/2 − x) = sin x et sin(π/2 − x) = cos x.",
  piege:"sin(π − x) = + sin x (et pas −sin x) : les deux angles ont la même ordonnée. Et sin(π + x) = −sin x. Dessine toujours le point avant d'écrire le signe.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 21.2, T0 = 0, G = {}, drag = null, wake = 5, f = 1;
    var xs = k.slider("Angle x", 5, 85, 1, 30, "°", stop), md = k.seg("Angle associé", [["pm", "π − x"], ["pp", "π + x"], ["mm", "−x"], ["co", "π/2 − x"]], "pm", function(){ stop(); f = 0; }), to = k.toggle("Montrer les quatre images à la fois", false, stop), ca = k.toggle("Cacher les réponses pour t'entraîner", false, stop);
    k.button("Revoir le pliage", function(){ stop(); f = 0; }, true);
    var demo = D.demo(k, function(){ md.set("pm"); to.set(false); ca.set(false); drive(0); }), ro = k.readouts(["cos x", "sin x", "cos de l'angle associé", "sin de l'angle associé"]), nt = D.note(k);
    function stop(){ if (demo.on){ xs.set(Math.round(xs.value)); f = 1; } demo.stop(); wake = 3; }
    function drive(t){ f = D.ease(D.u(t, 6.1, 7.6)); xs.set(t < 11.7 ? 30 : t < 13.7 ? D.lerp(30, 68, D.ease(D.u(t, 11.7, 13.5))) : D.lerp(68, 30, D.ease(D.u(t, 13.8, 15.6)))); }
    var TI = [[0, "cos 150° sans calculatrice ?", ""],
      [3.2, "On connaît déjà 30°", ""],
      [6, "On replie le cercle en deux", ""],
      [7.8, [["Le cosinus "], ["change de signe", "RO"]], "le sinus reste le même"],
      [11.5, "C'est vrai pour tout angle *x*", "l'angle associé est π − *x*"],
      [15.8, [["cos 150° ≈ "], ["−0,866", "RO"]], "l'opposé de cos 30°, sans calculatrice"]];
    c.pointer(function(type, q){ var p = V.pt(q), g = G, sur = null, a; if (!g.r) return; if (g.P && Math.hypot(p.x - g.P[0], p.y - g.P[1]) < 28) sur = "M"; else if (g.Q && Math.hypot(p.x - g.Q[0], p.y - g.Q[1]) < 28) sur = "I";
      if (type === "move"){ c.cv.style.cursor = sur ? "grab" : "default"; return; } if (type === "down" && sur){ stop(); drag = sur; }
      if (type === "drag" && drag){ a = Math.atan2(g.cy - p.y, p.x - g.cx) * 180 / PI; if (drag === "I"){ var m = md.value; a = m === "pm" ? 180 - a : m === "pp" ? a - 180 : m === "mm" ? -a : 90 - a; } a = ((a + 180) % 360 + 360) % 360 - 180; if (a < -90) a = 85; xs.set(D.clamp(Math.round(a), 5, 85)); } if (type === "up") drag = null; render(); });
    function ap(v){ return (D.sg(v, 3) === " = " ? " = " : " ≈ ") + D.nz(v, 3); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, x = +xs.value, m = md.value, A = AS[m], a = x * PI / 180, cs = Math.cos(a), sn = Math.sin(a), ang = A.d(x), b = ang * PI / 180, C = Math.cos(b), I = Math.sin(b), r = G.r = Math.min(W / 2 - 52, 146), cx = G.cx = W / 2, cy = G.cy = 378 + 0.1 * r, fin = f > 0.97, cache = !on && ca.value;
      M.page(ctx, W, H); var dr = function(d){ return d === 180 ? "π" : D.nz(d, 0) + "°"; };
      if (on) M.head(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.25) : 1); else M.head(ctx, W, cache ? [[A.n + " = " + dr(ang) + " : à toi !"]] : [[A.n + " = "], [dr(ang), "RO"]], cache ? "trouve les signes, puis décoche pour vérifier" : A.p);
      /* les deux égalités */
      var gen = !on || (t >= 11.5 && t < 15.8), fl = Math.abs(x - Math.round(x)) < 1e-9, res = !cache && (on ? t >= 7.8 : fin), nx = gen ? "*x*" : "30°", nA = gen ? A.n : "150°", lg = function(nom, col, R, val){ var par = gen && m !== "xx"; var L = [[nom + (par ? "(" + nA + ")" : " " + nA), "EN"]]; if (!res) return L.concat([" = ?"]); L.push(" = "); if (R[0]) L.push(["−", "RO"]); L.push([R[1] + " " + nx, R[1] === "cos" ? "BL" : "OR"]); if (val) L.push([val, "EN"]); return L; };
      var E1, E2; if (on && t >= 3.2 && t < 7.8){ E1 = [["cos 30° ≈ 0,866", "BL"]]; E2 = [["sin 30° = 0,5", "OR"]]; } else { var v = !on || t >= 15.8; E1 = lg("cos", "BL", A.c, v ? ap(C) : ""); E2 = lg("sin", "OR", A.i, v ? ap(I) : ""); }
      var s = mob ? 29 : 32; while (s > 16 && Math.max(M.eqb(ctx, E1, s).w, M.eqb(ctx, E2, s).w) > W - 36) s -= 0.5; M.eq(ctx, E1, W / 2, 106, {s:s}); M.eq(ctx, E2, W / 2, 150, {s:s});
      /* cercle et axes */
      var PX = function(u, w){ return [cx + r * u, cy - r * w]; }; M.fl(ctx, cx - r * 1.16, cy, cx + r * 1.28, cy, "EN", 1.3, 9); M.fl(ctx, cx, cy + r * 1.16, cx, cy - r * 1.36, "EN", 1.3, 9); M.cercle(ctx, cx, cy, r, "EN", 2); M.T(ctx, "cos", cx + r * 1.28 - 8, cy + 13, {s:14.5, c:"GR", st:"i", a:"center"}); M.T(ctx, "sin", cx - 8, cy - r * 1.36 + 4, {s:14.5, c:"GR", st:"i", a:"right"});
      /* symétrie : le point (u ; w) se déplace avec f de 0 à 1 */
      function tr(u, w, g){ var z = 1 - 2 * g, p, q; if (m === "pm") return PX(u * z, w); if (m === "mm") return PX(u, w * z); if (m === "pp"){ q = PI * g; return PX(u * Math.cos(q) - w * Math.sin(q), u * Math.sin(q) + w * Math.cos(q)); } p = (u + w) * RC; q = (u - w) * RC * z; return PX((p + q) * RC, (p - q) * RC); }
      function tri(g, al){ var O = PX(0, 0), F = tr(cs, 0, g), P = tr(cs, sn, g), L = [], i; ctx.save(); ctx.globalAlpha *= al; M.zone(ctx, function(q){ q.moveTo(O[0], O[1]); q.lineTo(F[0], F[1]); q.lineTo(P[0], P[1]); q.closePath(); }, "VE", 0.09); for (i = 0; i <= 14; i++){ var e = a * i / 14, rr = 34 / r; L.push(tr(rr * Math.cos(e), rr * Math.sin(e), g)); } M.line(ctx, L, "VE", 2); M.line(ctx, [O, P], "EN", 1.8); M.line(ctx, [O, F], "BL", 4.2); M.line(ctx, [F, P], "OR", 4.2); ctx.restore(); return P; }
      var va = on ? D.u(t, 3.2, 3.6) : 1, vi = on ? (t >= 6.05 ? 1 : 0) : 1, anim = f > 0.01 && f < 0.99;
      /* axe de symétrie */
      if ((on ? t >= 6 && t < 11.5 : true) && !cache){ if (m === "pm") M.line(ctx, [[cx, cy - r * 1.24], [cx, cy + r * 1.1]], "RO", anim ? 2.6 : 1.6, [7, 5]); else if (m === "mm") M.line(ctx, [[cx - r * 1.1, cy], [cx + r * 1.14, cy]], "RO", anim ? 2.6 : 1.6, [7, 5]); else if (m === "co"){ if (anim) M.line(ctx, [PX(-0.78, -0.78), PX(0.86, 0.86)], "RO", 2.6, [7, 5]); else { M.line(ctx, [PX(-0.78, -0.78), PX(-0.05, -0.05)], "RO", 1.6, [7, 5]); if (x < 32) M.line(ctx, [PX(0.66, 0.66), PX(0.84, 0.84)], "RO", 1.6, [7, 5]); } } else if (anim){ var K = [], j; for (j = 0; j <= 30; j++){ var e = a + PI * f * j / 30; K.push(PX(0.5 * Math.cos(e), 0.5 * Math.sin(e))); } M.line(ctx, K, "RO", 2, [7, 5]); } }
      if (va > 0) tri(0, va); if (vi && f > 0.001) tri(f, 1); if (m === "pp" && !cache) M.pt(ctx, cx, cy, "RO", 4.5);
      /* les autres images, discrètes */
      if (!on && to.value) ["pm", "pp", "mm", "co"].forEach(function(z){ if (z === m) return; var d = AS[z].d(x), q = d * PI / 180; if (Math.abs(d - x) < 13 || Math.abs(d - ang) < 13) return; var p = PX(Math.cos(q), Math.sin(q)); M.line(ctx, [[cx, cy], p], "GR", 1, [3, 4]); M.pt(ctx, p[0], p[1], "GR", 5); nom(AS[z].n, d, "GR", 0); });
      /* nom d'un point, à l'extérieur du cercle, loin des axes et de l'autre nom */
      function nom(tx, d, col, ec){ var z = mob ? 18 : 20, e = ((d % 360) + 360) % 360, sh = Math.abs(Math.sin(e * PI / 180)) < 0.27 ? (Math.sin(e * PI / 180) >= 0 ? 1 : -1) * (Math.cos(e * PI / 180) >= 0 ? 1 : -1) * 12 : 0, q = e + sh + ec, w = M.w(ctx, tx, z), X, Y, dx, n = 0; while (1){ X = cx + (r + 11) * Math.cos(q * PI / 180); Y = cy - (r + 15) * Math.sin(q * PI / 180); dx = Math.cos(q * PI / 180) >= 0; if (++n > 20 || (dx ? X + w <= W - 12 : X - w >= 12)) break; q += (Math.sin(q * PI / 180) >= 0) === dx ? 2 : -2; } M.T(ctx, tx, X, Y, {s:z, c:col, a:dx ? "left" : "right"}); }
      var P0 = PX(cs, sn), P1 = tr(cs, sn, f), pr = m === "co" && Math.abs(2 * x - 90) < 26 ? (x <= 45 ? 1 : -1) * 13 : 0;
      /* longueurs : nombre contre son côté, hors du cercle si la place manque */
      function val(u, w, tu, tw, vert){ var z = mob ? 16 : 18, su = u < 0 ? -1 : 1, sw = w < 0 ? -1 : 1, aw = Math.abs(w), ww = M.w(ctx, tw, z), cob0 = m === "co" && u > 0, px = Math.abs(u) * r, rc = Math.sqrt(Math.max(0, r * r - w * w * r * r / 4)), X = cx + su * (cob0 && x < 27 ? 0.29 * r : Math.max(px / 2, 31)), Y = cy + (w < 0 ? -14 : 15), cob = m === "co" && u > 0;
        if (vert){ if (px < 60){ X = cx + Math.max(px + 8, 40) + M.w(ctx, tu, z) / 2; Y = cy - 14; } else if (aw < 0.37){ X = cx + 0.29 * r; Y = cy - (0.29 * r + 20) * aw / Math.abs(u) - 11; } else { Y = cy - 14; X = cx + Math.max(27, Math.min(px - 24, Math.max(px / 2, 24 * Math.abs(u) / aw + 22))); } } M.T(ctx, tu, X, Y, {s:z, c:"BL", a:"center"});
        if (cob && x < 27){ M.T(ctx, tw, cx + px - 5, cy + 15, {s:z, c:"OR", a:"right"}); return; } if (cob && x > 57){ M.T(ctx, tw, cx + px + 7, cy - w * r * 0.74, {s:z, c:"OR", a:"left"}); return; }
        if (rc - px > M.w(ctx, "−0,999", z) + 15 && !cob) M.T(ctx, tw, cx + su * (px + 7), cy - w * r / 2, {s:z, c:"OR", a:su > 0 ? "left" : "right"}); else if (aw >= 0.45 && cx + rc + 8 + ww < W - 8) M.T(ctx, tw, cx + su * (rc + 8), cy - w * r / 2, {s:z, c:"OR", a:su > 0 ? "left" : "right"}); else M.T(ctx, tw, cx + su * (px - 13 - aw * 34), cy - w * r - sw * (17 - 8 * aw), {s:z, c:"OR", a:su > 0 ? "right" : "left"}); }
      var nb = function(v){ return fl ? D.nz(v, 3) : ""; }, chif = on ? (t >= 3.5 && t < 11.5) || t >= 15.8 : true;
      if (chif) val(cs, sn, nb(cs), nb(sn), m === "mm" && fin);
      if (chif && !cache && (on ? t >= 7.8 : fin)){ if (m === "co"){ var z = mob ? 16.5 : 18; M.T(ctx, nb(cs), cx - 9, cy - Math.max(cs * r / 2, 22), {s:z, c:"BL", a:"right"}); if (x < 60) { var lo = sn * r > M.w(ctx, nb(sn), z) + 16; M.T(ctx, nb(sn), lo ? cx + sn * r * 0.42 : cx - 9, cy - cs * r + (x > 45 ? -12 : lo ? 14 : 20), {s:z, c:"OR", a:lo ? "center" : "right"}); } } else if (m === "mm") val(cs, -sn, "", nb(-sn)); else val(C, I, nb(C), nb(I)); }
      /* question du début : le point file jusqu'à 150° */
      if (on && t < 6.05){ var q0 = D.lerp(4, 150, D.ease(D.u(t, 0.3, 2.3))) * PI / 180, Z = []; for (var i = 0; i <= 40; i++) Z.push(PX(Math.cos(q0 * i / 40), Math.sin(q0 * i / 40))); ctx.save(); ctx.globalAlpha *= 1 - 0.75 * va; M.line(ctx, Z, "VE", 5); M.line(ctx, [[cx, cy], Z[40]], "EN", 1.8); ctx.restore(); M.poi(ctx, Z[40][0], Z[40][1], "RO", 8, t > 2.3 ? T0 : null); if (t > 2.3) nom("150° ?", 150, "RO", 0); }
      if (va > 0){ if (on) M.pt(ctx, P0[0], P0[1], "EN", 6.5); else M.poi(ctx, P0[0], P0[1], "VE", 8.5, drag ? null : T0); ctx.save(); ctx.globalAlpha *= va; nom(on && !gen ? "30°" : "*x*", x, "VE", -pr); ctx.restore(); }
      if (vi){ M.pt(ctx, P1[0], P1[1], "RO", 7); if (fin) nom(on && !gen ? "150°" : A.n, ang, "RO", pr); }
      G.P = on ? null : P0; G.Q = on || !fin ? null : P1;
      M.leg(ctx, W, H - 22, [["cosinus en abscisse", "BL"], ["sinus en ordonnée", "OR"], ["angle *x*", "VE"]], mob ? 15 : 16); V.end();
      var e = function(v){ return ap(v).replace(" = ", "").replace(" ≈ ", "≈ "); }, q9 = on && t < 3.2 || on && !fl; ro.set(0, q9 ? "?" : e(cs)); ro.set(1, q9 ? "?" : e(sn)); ro.set(2, !res || !fl ? "?" : A.s.length ? e(C) : ""); ro.set(3, !res || !fl ? "?" : e(I));
      if (on) nt("x = 30°, et π − x = 180° − 30° = 150°."); else { var T = "<table style='width:100%;border-collapse:collapse;font-size:12.5px;line-height:1.55'><tr style='text-align:left'><th>Angle</th><th>cosinus</th><th>sinus</th></tr>"; ["pm", "pp", "mm", "co"].forEach(function(z){ var B = AS[z], d = B.d(x) * PI / 180, g = z === m; T += "<tr" + (g ? " style='font-weight:800'" : "") + "><td>" + B.s + " = " + D.nz(B.d(x), 0) + "°</td><td>" + (cache ? "?" : B.c.join("") + " x" + ap(Math.cos(d))) + "</td><td>" + (cache ? "?" : B.i.join("") + " x" + ap(Math.sin(d))) + "</td></tr>"; }); nt(T + "</table>"); } }
    k.draw(function(){ wake = Math.max(wake, 2); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); return; } if (f < 1){ f = Math.min(1, f + dt / 1.1); wake = Math.max(wake, 0.3); } if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c06-angles-associes> */

/* ---------- sinusoïde ---------- */
SFA.sim({
  id:"m4-c06-sinusoide", ch:"c06", tag:"Animation",
  titre:"La sinusoïde naît du cercle",
  resume:"Une roue tourne : la hauteur de la bille trace la courbe de sin θ sur le papier. La période est 2π.",
  but:"Regarde la roue tourner (ou fais glisser la bille sur la roue, ou la plume sur le papier). La roue a un rayon 1 : la hauteur de la bille au-dessus de l'axe vaut sin θ, et la plume la reporte sur le papier en fonction de θ. Active cos pour comparer : même courbe, décalée.",
  aRetenir:"La courbe de sin θ se répète tous les 2π (période 2π) ; ses valeurs restent entre −1 et 1. cos a la même forme, décalée de π/2 : cos θ = sin(θ + π/2).",
  piege:"Ne confonds pas l'angle (axe horizontal du graphe, en radians) et la valeur sin θ (axe vertical). La période se lit sur l'axe des angles : 2π ≈ 6,28.",
  build:function(k,S){
    var M=window.M4, P=S.draw.palette, F=S.fmt, PI=Math.PI;
    var c=k.canvas(0,{ratio:.56,studio:true});
    /* palette de nuit (mode studio) : salle sombre, table et papier bleu nuit, socle en métal foncé */
    S.studioDark(c,{"#b98a5a":"#1c2433","#8a6038":"#111723","rgba(255,255,255,.25)":"rgba(150,180,230,.16)","#fffdf6":"#101a2b","s:#fffdf6":"#101a2b",
      "rgba(194,106,12,.12)":"rgba(140,170,215,.10)","#c9d3df":"#3a475b","#ffffff":"#5a6a82","#a3adba":"#2a3445","#5f6b7a":"#2a3446","#9aa7b5":"#4b5a72",
      "f:#4b5768":"#1f2836","s:#4b5768":"#8796ad","#3c4756":"#1a2230","rgba(95,107,122,.55)":"rgba(150,170,200,.38)"});
    var NARROW=.8, clock=0;
    var th=k.slider("Angle θ",0,720,1,40,"°");
    var tc=k.toggle("Afficher aussi cos θ (vert)",false);
    var lp=k.loop(function(dt){ clock+=dt; var v=th.value+55*dt; if(v>720) v=0; th.set(v); k.redraw(); });
    k.button("Animer / pause",function(){ if(lp.running) lp.pause(); else lp.play(); },true);
    var ro=k.readouts(["θ (rad)","sin θ","cos θ","Période"]);
    var geo={};
    M.grab(c,function(){ if(!geo.r) return []; var a=th.value*PI/180; return [{id:"c",x:geo.cx+geo.r*Math.cos(a),y:geo.cy-geo.r*Math.sin(a)},{id:"g",x:geo.G(a),y:geo.Y(Math.sin(a))}]; },
      function(id,px,py){ lp.pause(); var d;
        if(id==="c"){ var a=Math.atan2(-(py-geo.cy),px-geo.cx)*180/PI; if(a<0) a+=360; var cur=th.value; d=a+360*Math.round((cur-a)/360); }
        else d=(px-geo.gx0)/geo.gs*180/PI;
        th.set(M.clamp(Math.round(d),0,720)); k.redraw(); });
    function lin(ctx,x0,y0,x1,y1,st){ var g=ctx.createLinearGradient(x0,y0,x1,y1); st.forEach(function(q){ g.addColorStop(q[0],q[1]); }); return g; }
    k.draw(function(){
      if(M.adapt(c,NARROW,.56,520)) return;
      var d=th.value, a=d*PI/180, W=c.W,H=c.H, narrow=W<520, ctx=c.ctx;
      var tableY=H-(narrow?30:34), cy=Math.round((tableY-14)*0.52)+6;
      var r=Math.min(W*(narrow?.17:.15),(cy-26)/1.28,(tableY-cy-24)/1.2), cx=r*1.22+(narrow?12:22);
      var gx0=cx+r*1.5+(narrow?14:34), gx1=W-(narrow?14:22), gs=(gx1-gx0)/(4*PI), Y=function(v){return cy-v*r;}, G=function(u){return gx0+u*gs;};
      geo={r:r,cx:cx,cy:cy,gx0:gx0,gs:gs,Y:Y,G:G};
      c.clear();
      /* atelier : mur, plinthe, table en bois */
      ctx.fillStyle=lin(ctx,0,0,0,tableY,[[0,"#eef2f7"],[1,"#dde4ee"]]); ctx.fillRect(0,0,W,tableY);
      ctx.strokeStyle="rgba(140,155,175,.15)"; ctx.lineWidth=1; ctx.beginPath(); for(var bx=0;bx<W;bx+=46){ for(var by=(bx/46)%2?0:12;by<tableY;by+=24){ ctx.moveTo(bx,by); ctx.lineTo(bx+44,by); } } ctx.stroke();
      ctx.fillStyle=lin(ctx,0,tableY,0,H,[[0,"#b98a5a"],[1,"#8a6038"]]); ctx.fillRect(0,tableY,W,H-tableY);
      ctx.fillStyle="rgba(255,255,255,.25)"; ctx.fillRect(0,tableY,W,2);
      /* lampe : faisceau horizontal qui projette la hauteur de la bille sur le papier */
      var py=Y(Math.sin(a)), px=cx+r*Math.cos(a);
      ctx.save(); ctx.fillStyle=lin(ctx,px,0,gx1,0,[[0,"rgba(255,214,107,.35)"],[1,"rgba(255,214,107,.05)"]]); ctx.beginPath(); ctx.moveTo(px,py-7); ctx.lineTo(G(a),py-3); ctx.lineTo(G(a),py+3); ctx.lineTo(px,py+7); ctx.closePath(); ctx.fill(); ctx.restore();
      /* papier d'enregistrement (le graphique) avec ses deux rouleaux */
      var pT=Y(1.42), pB=Y(-1.42), pL=gx0-10, pR=gx1+6;
      ctx.save(); ctx.shadowColor="rgba(15,27,45,.18)"; ctx.shadowBlur=10; ctx.shadowOffsetY=3; ctx.fillStyle="#fffdf6"; ctx.fillRect(pL,pT,pR-pL,pB-pT); ctx.restore();
      ctx.strokeStyle="rgba(194,106,12,.12)"; ctx.lineWidth=1; ctx.beginPath(); for(var gxx=0;gxx<=4*PI+1e-6;gxx+=PI/8){ ctx.moveTo(G(gxx),pT); ctx.lineTo(G(gxx),pB); } for(var gyy=-1.4;gyy<=1.41;gyy+=0.1){ ctx.moveTo(pL,Y(gyy)); ctx.lineTo(pR,Y(gyy)); } ctx.stroke();
      [[pL-7,pT-6],[pR-3,pT-6]].forEach(function(q){ ctx.fillStyle=lin(ctx,q[0],0,q[0]+10,0,[[0,"#c9d3df"],[0.5,"#ffffff"],[1,"#a3adba"]]); S.draw.rrect(c,q[0],q[1],10,pB-pT+12,5); ctx.fill(); });
      for(var v=-1;v<=1;v+=0.5) S.draw.line(c,gx0,Y(v),gx1,Y(v),v===0?P.axis:"rgba(138,149,163,.35)",v===0?1.3:1);
      for(var m=1;m<=4;m++){ S.draw.line(c,G(m*PI),Y(1.3),G(m*PI),Y(-1.3),"rgba(138,149,163,.35)",1); }
      S.draw.line(c,gx0,Y(1.3),gx0,Y(-1.3),P.axis,1.3);
      [0,1,2,3,4].forEach(function(mm){ S.draw.text(c,mm===0?"0":(mm===1?"π":mm+"π"),G(mm*PI)+(mm===0?8:0),Y(-1.27)+2,{size:11,color:P.grey,math:true,halo:"#fffdf6"}); });
      S.draw.text(c,"1",gx0-9,Y(1),{size:11,color:P.grey}); S.draw.text(c,"−1",gx0-12,Y(-1),{size:11,color:P.grey});
      S.draw.text(c,"θ",gx1-2,cy-9,{size:12,color:P.grey,math:true,italic:true});
      /* période */
      var yb=Math.min(Y(-1.62),tableY-10); S.draw.line(c,G(0),yb,G(2*PI),yb,P.amber,1.6); S.draw.line(c,G(0),yb-4,G(0),yb+4,P.amber,1.6); S.draw.line(c,G(2*PI),yb-4,G(2*PI),yb+4,P.amber,1.6);
      S.draw.text(c,"période 2π",G(PI),yb+(narrow?11:12),{size:11,color:P.amber,math:true,bg:"rgba(255,255,255,.85)"});
      function plot(fn,col){ ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=2.8; ctx.lineJoin="round"; ctx.lineCap="round"; ctx.beginPath(); for(var u=0;u<=a+1e-9;u+=0.03){ var xx=G(u), yy=Y(fn(u)); u===0?ctx.moveTo(xx,yy):ctx.lineTo(xx,yy); } ctx.lineTo(G(a),Y(fn(a))); ctx.stroke(); ctx.restore(); }
      if(tc.value) plot(Math.cos,P.green);
      plot(Math.sin,P.red);
      /* support de la roue */
      ctx.fillStyle=lin(ctx,cx-14,0,cx+14,0,[[0,"#5f6b7a"],[0.5,"#9aa7b5"],[1,"#4b5768"]]);
      ctx.beginPath(); ctx.moveTo(cx-10,cy); ctx.lineTo(cx+10,cy); ctx.lineTo(cx+r*0.5,tableY); ctx.lineTo(cx-r*0.5,tableY); ctx.closePath(); ctx.fill();
      ctx.fillStyle="#3c4756"; S.draw.rrect(c,cx-r*0.62,tableY-8,r*1.24,10,4); ctx.fill();
      /* roue : jante, rayons qui tournent, secteur d'angle */
      ctx.save(); ctx.fillStyle="rgba(31,75,158,.06)"; ctx.beginPath(); ctx.arc(cx,cy,r,0,2*PI); ctx.fill(); ctx.restore();
      ctx.strokeStyle="rgba(95,107,122,.55)"; ctx.lineWidth=2; for(var s=0;s<8;s++){ var q=a+s*PI/4; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(q)*r,cy-Math.sin(q)*r); ctx.stroke(); }
      ctx.save(); ctx.strokeStyle=lin(ctx,cx-r,cy-r,cx+r,cy+r,[[0,"#6b8fd6"],[1,"#1f3a78"]]); ctx.lineWidth=Math.max(6,r*0.08); ctx.beginPath(); ctx.arc(cx,cy,r,0,2*PI); ctx.stroke(); ctx.restore();
      S.draw.line(c,cx-r*1.22,cy,cx+r*1.22,cy,P.axis,1.2); S.draw.line(c,cx,cy-r*1.22,cx,cy+r*1.18,P.axis,1.2);
      M.sector(c,cx,cy,r*.3,0,a%(2*PI),P.amber,.35);
      /* manivelle tournée par une main */
      var hx=cx+Math.cos(a+PI)*r*0.42, hy=cy-Math.sin(a+PI)*r*0.42;
      ctx.strokeStyle="#4b5768"; ctx.lineWidth=5; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(hx,hy); ctx.stroke();
      ctx.fillStyle="#13233a"; ctx.beginPath(); ctx.arc(cx,cy,6,0,2*PI); ctx.fill(); ctx.fillStyle="#c9d3df"; ctx.beginPath(); ctx.arc(cx,cy,2.5,0,2*PI); ctx.fill();
      ctx.fillStyle=lin(ctx,hx-5,hy-5,hx+5,hy+5,[[0,"#d9a066"],[1,"#8a5a2b"]]); ctx.beginPath(); ctx.arc(hx,hy,Math.max(5.5,r*0.075),0,2*PI); ctx.fill(); ctx.strokeStyle="rgba(15,27,45,.35)"; ctx.lineWidth=1; ctx.stroke();
      /* projection sur l'axe vertical puis lien horizontal vers la plume */
      S.draw.line(c,cx,cy,px,py,P.ink,1.6);
      S.draw.line(c,px,py,px,cy,"rgba(36,119,90,.55)",1.4,[3,3]);
      S.draw.line(c,cx,cy,cx,py,P.red,4);
      S.draw.line(c,px,py,G(a),py,P.red,1.4,[4,3]);
      if(tc.value) { S.draw.line(c,cx,cy,px,cy,P.green,4); S.draw.dot(c,G(a),Y(Math.cos(a)),5.5,P.green); }
      /* bille sur la jante */
      var gb=ctx.createRadialGradient(px-3,py-3,1,px,py,9); gb.addColorStop(0,"#ffb3a8"); gb.addColorStop(0.4,"#e0442c"); gb.addColorStop(1,"#8a1f10");
      S.draw.glow(c,px,py,18,"#ffd36b",0.45); ctx.fillStyle=gb; ctx.beginPath(); ctx.arc(px,py,8.5,0,2*PI); ctx.fill();
      /* plume qui écrit */
      var fx=G(a), fy=py; ctx.save(); ctx.translate(fx,fy); ctx.rotate(-0.7);
      ctx.fillStyle="#13233a"; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(4,-8); ctx.lineTo(-4,-8); ctx.closePath(); ctx.fill();
      ctx.fillStyle=lin(ctx,-5,0,5,0,[[0,"#c0321d"],[1,"#7d1d10"]]); S.draw.rrect(c,-5,-36,10,28,3); ctx.fill(); ctx.restore();
      M.handle(c,fx,fy,P.red,4.5);
      M.lab(c,"sin θ = "+F(Math.sin(a),2),G(a)+(a>PI*3.2?-60:62),py+(Math.sin(a)>=0?-20:20),P.red,{size:11});
      S.draw.label(c,"rayon 1",cx-r*0.85,cy-r*1.08,{size:10.5,color:P.acc});
      ro.set(0,F(a,2)); ro.set(1,F(Math.sin(a),3)); ro.set(2,F(Math.cos(a),3)); ro.set(3,"2π ≈ 6,283");
    });
    lp.play();
  }
});

/* ---------- manège ---------- */
/* <v8 m4-c06-manege> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une grande roue sur son socle rond ; l'angle, l'arc parcouru et la hauteur de la nacelle orange, et h(t) qui se trace dans la carte */
var Q = D.Q, H = 620, PI = Math.PI, R2 = Math.SQRT1_2;
/* titre en grand sur une ligne, ou sur deux si la largeur manque (ou si deux = vrai) ; L1, L2 = morceaux [[texte, couleur], …] */
function grand(ctx, W, L1, L2, deux){ var n = D.dk(ctx), s = W < 420 ? 26 : 30; function f(z){ return "900 " + z + "px Mulish, system-ui, sans-serif"; } function w(L){ return L.reduce(function(a, q){ return a + ctx.measureText(q[0]).width; }, 0); }
  function lig(L, y){ var x = (W - w(L)) / 2; L.forEach(function(q){ ctx.fillStyle = n ? (q[1] ? D.nt(ctx, q[1]) : "#ffffff") : q[1] || "#10305c"; ctx.fillText(q[0], x, y); x += ctx.measureText(q[0]).width; }); }
  D.raw(ctx, function(){ ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = f(s); var U = L1.concat([[" "]], L2); if (!deux && w(U) <= W - 32) lig(U, 38); else { while (Math.max(w(L1), w(L2)) > W - 32 && s > 15){ s -= 0.5; ctx.font = f(s); } lig(L1, 27); lig(L2, 57); } ctx.restore(); }); }
SFA.sim({
  id:"m4-c06-manege", ch:"c06", tag:"Niche",
  titre:"Manège : vitesse angulaire, arc et hauteur",
  resume:"Une grande roue tourne à ω rad/s : angle θ = ω·t, arc s = R·θ, hauteur h(t) = R(1 − cos θ).",
  but:"Attrape la nacelle orange et fais-la tourner, ou glisse sur la courbe. Glisse à côté de la roue pour tourner la maquette. À quel angle l'arc parcouru est-il égal au rayon ? À quelle hauteur es-tu après 2 s ?",
  aRetenir:"Angle θ = ω·t (en rad). Longueur de l'arc s = R·θ (θ en radians !) : pour 1 rad, l'arc est égal au rayon. Vitesse de la nacelle v = ω·R. Période T = 2π/ω. Hauteur au-dessus du point bas : h = R(1 − cos θ).",
  piege:"La formule s = R·θ n'est vraie qu'avec θ en radians. Avec θ en degrés, il faut d'abord convertir : s = R·θ·π/180.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), T0 = 0, G = {}, mem = {}, drag = null, run = true, orb = Q.orbite(c), tou = false;
    var w = k.slider("Vitesse angulaire ω", 0.2, 3, 0.1, 1, "rad/s", stop), R = k.slider("Rayon R", 2, 8, 1, 5, "m", stop), ts = k.slider("Temps t", 0, 20, 0.1, 0, "s", function(){ stop(); run = false; tm = +ts.value; });
    k.button("Lancer / pause", function(){ if (demo.on){ stop(); run = false; } else run = !run; }, true);
    var demo = D.demo(k, function(){ w.set(1); R.set(5); run = true; orb.remet(); tou = false; drive(0); }), ro = k.readouts(["θ = ωt", "Arc s = R·θ", "Vitesse v = ω·R", "Période T = 2π/ω", "Hauteur h"]), nt = D.note(k), tm = 0, FIN = 17.6, TF = FIN + 2 * PI - 3;
    function stop(){ if (demo.on) tm = D.clamp(tm, 0, 20); demo.stop(); }
    /* démo : ω = 1 rad/s, donc l'angle et le temps portent le même nombre ; la dernière image rejoint la première */
    function drive(t){ var g = function(a, b, x, y){ var u = D.u(t, a, b); return D.lerp(x, y, 0.5 * u + 0.5 * D.ease(u)); };
      tm = t < 3 ? t - 3 : t < 9.8 ? g(3, 5, 0, 1) : t < FIN ? g(9.8, 14.5, 1, 2 * PI) : 2 * PI + t - FIN; ts.set(Math.round(D.clamp(tm, 0, 20) * 10) / 10); }
    var VE = "#0f7a5c", BL = "#1a5fa8", OR = "#d9650f";
    var TI = [[0], [3],
      [6, [["1 radian : "], ["arc = rayon", VE]], ["5 m de rayon, 5 m parcourus sur le cercle", "5 m de rayon, 5 m parcourus"]],
      [9.8, "On finit le tour"],
      [14.5, [["Un tour : "], ["2π rad, donc 6,28 s", VE]], ["2π fois le rayon : 31,4 m parcourus"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, n = G.n, sn = n && Math.hypot(p.x - n[0], p.y - n[1] - 14) < 34, sg = A && p.y > 468; if (type === "down") tou = true; if (orb.geste(type, p, sn || sg)) return;
      if (type === "move"){ c.cv.style.cursor = sn ? "grab" : sg ? "ew-resize" : "grab"; return; }
      if (type === "down" && (sn || sg)){ stop(); run = false; drag = sn ? "n" : "g"; }
      if (drag === "g" && type !== "up") tm = D.clamp(A.ix(p.x), 0, Math.min(20, A.x1));
      if (drag === "n" && type === "drag"){ var e = (p.x - n[2]) / n[4], z = (e * n[5] - (p.y - n[3])) / n[6], a = Math.atan2(e, -z), th = +w.value * tm, d = ((a - th) % (2 * PI) + 3 * PI) % (2 * PI) - PI; tm = D.clamp((th + d) / +w.value, 0, 20); }
      if (type === "up") drag = null; if (drag) ts.set(Math.round(tm * 10) / 10); });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), Om = +w.value, Rr = +R.value, T = Math.max(0, tm), th = Om * tm, hh = Rr * (1 - Math.cos(th)), sc = 0.95 / Math.max(5, Rr), q = sc / 0.19, r = Rr * sc, cL = 0.37 * q, vu = !on || t >= 3, nbN = Rr < 3 ? 6 : 8;
      Q.fond(ctx, c.W, c.H); if (on && !h[0]) grand(ctx, W, [["Combien de temps"]], [["dure un tour ?"]]); else if (on && h[0] === 3) grand(ctx, W, [["La roue tourne"]], [["de "], ["1 radian par seconde", OR]]); else if (on) Q.head(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else Q.head(ctx, W, [["Hauteur : "], [D.nz(hh, 2) + " m", BL]], ["à t = " + D.nz(T, 1) + " s : θ" + D.sg(th, 2) + D.nz(th, 2) + " rad, arc" + D.sg(Rr * th, 2) + D.nz(Rr * th, 2) + " m", "t = " + D.nz(T, 1) + " s, θ" + D.sg(th, 2) + D.nz(th, 2) + " rad"]);
      var B0 = mob ? 1.24 : 1.36, pts = [0, 1, 2, 3, 4, 5, 6, 7].map(function(i){ return [B0 * Math.cos(i * PI / 4), B0 * Math.sin(i * PI / 4), -0.14]; }).concat([[0, 0, 2.3]]), SS = Math.min(W / 3.12, 116), Y = Q.cadre(SS, W / 2, 337, dk, orb, pts, W, 80, 466);
      /* repère de la roue : e le long du plan de la roue, n vers toi, z vers le haut */
      var NR = 0.16; function P(e, n, z){ n += NR; return Y.I((e + n) * R2, (n - e) * R2, z); }
      function poly(x, L, col, al){ x.save(); if (al != null) x.globalAlpha *= al; x.beginPath(); L.forEach(function(v, i){ var s = P(v[0], v[1], v[2]); x[i ? "lineTo" : "moveTo"](s[0], s[1]); }); x.closePath(); x.fillStyle = col; x.fill(); x.restore(); }
      function bx(x, e, n, z, E, N, C, col){ var g = orb.a > 0 ? e + E : e; poly(x, [[g, n, z], [g, n + N, z], [g, n + N, z + C], [g, n, z + C]], D.shade(col, orb.a > 0 ? -0.26 : -0.16)); poly(x, [[e, n + N, z], [e + E, n + N, z], [e + E, n + N, z + C], [e, n + N, z + C]], D.shade(col, -0.06)); poly(x, [[e, n, z + C], [e + E, n, z + C], [e + E, n + N, z + C], [e, n + N, z + C]], D.shade(col, 0.24)); }
      function li(x, a, b, wd, col){ D.line(x, [P(a[0], a[1], a[2]), P(b[0], b[1], b[2])], col, Math.max(0.9, wd * Y.S)); }
      function tube(x, a, b, wd, col){ li(x, a, b, wd, D.shade(col, -0.2)); if (wd * Y.S > 3){ var u = P(a[0], a[1], a[2]), v = P(b[0], b[1], b[2]), e = wd * Y.S * 0.16; D.line(x, [[u[0] - e, u[1]], [v[0] - e, v[1]]], D.shade(col, 0.3), wd * Y.S * 0.34); } }
      function rim(x, rr, n, wd, col, a0, a1){ var L = [], i, m = Math.max(2, Math.ceil((a1 - a0) / 0.07)); for (i = 0; i <= m; i++){ var a = D.lerp(a0, a1, i / m); L.push(P(rr * Math.sin(a), n, cL + r - rr * Math.cos(a))); } D.line(x, L, col, Math.max(1, wd * Y.S)); }
      var acier = dk ? "#7f9cc6" : "#40628f", fin = dk ? "#5f7ba3" : "#8ba0bd";
      function homme(x, e, n, z, s, col, assis){ var J = dk ? "#3a4f70" : "#2b3f5c"; if (!assis){ li(x, [e - 0.028 * s, n, z], [e - 0.016 * s, n, z + 0.15 * s], 0.036 * s, J); li(x, [e + 0.028 * s, n, z], [e + 0.016 * s, n, z + 0.15 * s], 0.036 * s, J); li(x, [e - 0.055 * s, n, z + 0.25 * s], [e - 0.062 * s, n, z + 0.14 * s], 0.024 * s, D.shade(col, -0.14)); li(x, [e + 0.055 * s, n, z + 0.25 * s], [e + 0.062 * s, n, z + 0.14 * s], 0.024 * s, D.shade(col, -0.14)); } li(x, [e, n, z + 0.17 * s], [e, n, z + 0.24 * s], 0.088 * s, col); var p = P(e, n, z + 0.335 * s), g = 0.038 * s * Y.S; D.disc(x, p[0], p[1], g, dk ? "#c99a72" : "#e6ba94"); x.fillStyle = dk ? "#2b2018" : "#4a3626"; x.beginPath(); x.arc(p[0], p[1] - g * 0.12, g * 1.04, PI * 1.02, -PI * 0.02); x.fill(); }
      function nacelle(x, a, suivie){ var e = r * Math.sin(a), z = cL + r - r * Math.cos(a), s = q * (Rr < 3 ? 0.8 : 1), E = 0.26 * s, N = 0.17 * s, col = suivie ? OR : dk ? "#54719c" : "#6f93c0", po = dk ? "#9db7d3" : "#5b6f8c", zb = z - 0.33 * s;
        bx(x, e - E / 2, -N / 2, zb, E, N, 0.02 * s, col); [[-1, -1], [1, -1]].forEach(function(j){ li(x, [e + j[0] * E * 0.46, j[1] * N * 0.46, zb], [e + j[0] * E * 0.46, j[1] * N * 0.46, zb + 0.27 * s], 0.014 * s, po); });
        if (suivie) homme(x, e, 0, zb - 0.07 * s, 0.66 * s, "#f4f7fb", 1);
        bx(x, e - E / 2, N / 2 - 0.02 * s, zb, E, 0.02 * s, 0.11 * s, col); [[-1, 1], [1, 1]].forEach(function(j){ li(x, [e + j[0] * E * 0.46, j[1] * N * 0.46, zb + 0.1 * s], [e + j[0] * E * 0.46, j[1] * N * 0.46, zb + 0.27 * s], 0.014 * s, po); });
        bx(x, e - E * 0.56, -N * 0.56, zb + 0.265 * s, E * 1.12, N * 1.12, 0.028 * s, suivie ? OR : dk ? "#6f8cb6" : "#86a7d0"); li(x, [e, 0, zb + 0.29 * s], [e, 0, z], 0.022 * s, acier); var p = P(e, 0, z); D.disc(x, p[0], p[1], 0.022 * Y.S * s, dk ? "#dbe8fa" : "#24405f"); }
      function pied(x, n){ [-1, 1].forEach(function(j){ tube(x, [j * 0.5 * Math.max(r, 0.5), n * 1.5, 0], [0, n, cL + r], 0.05 * q, acier); }); var z = (cL + r) * 0.42, e = 0.5 * Math.max(r, 0.5) * 0.58; tube(x, [-e, n * 1.29, z], [e, n * 1.29, z], 0.026 * q, acier); }
      var ph = th % (2 * PI);
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "s" + Rr, function(x){ var o = Y.I(0, 0, 0), b = Y.I(0, 0, -0.15), rx = B0 * Y.rx, ry = B0 * Y.ry;
          x.save(); x.filter = "blur(14px)"; x.fillStyle = dk ? "rgba(0,8,20,.6)" : "rgba(28,66,110,.38)"; x.beginPath(); x.ellipse(b[0] + 8, b[1] + 16, rx, ry, 0, 0, 6.2832); x.fill(); x.restore();
          x.fillStyle = D.lin(x, o[0] - rx, 0, o[0] + rx, 0, dk ? [[0, "#1b3558"], [0.35, "#31598c"], [1, "#16294a"]] : [[0, "#2c5d96"], [0.32, "#5b94d0"], [0.62, "#3a72b0"], [1, "#24508a"]]); x.beginPath(); x.ellipse(b[0], b[1], rx, ry, 0, 0, PI); x.lineTo(o[0] - rx, o[1]); x.ellipse(o[0], o[1], rx, ry, 0, PI, 0, true); x.closePath(); x.fill();
          [[1, dk ? "#4d6a93" : "#f4f8fc"], [0.975, dk ? "#3f5f3c" : "#a9d08a"], [0.80, dk ? "#33475f" : "#cfd8e2"], [0.785, dk ? "#3a4f6a" : "#e1e7ee"]].forEach(function(z){ x.beginPath(); x.ellipse(o[0], o[1], rx * z[0], ry * z[0], 0, 0, 6.2832); x.fillStyle = z[1]; x.fill(); });
          /* ombre de la roue au sol */
          x.save(); x.beginPath(); x.ellipse(o[0], o[1], rx * 0.975, ry * 0.975, 0, 0, 6.2832); x.clip(); x.globalAlpha = dk ? 0.3 : 0.16; x.strokeStyle = "#10233c"; x.lineWidth = Y.S * 0.05; x.beginPath(); for (var i = 0; i <= 60; i++){ var a = i / 60 * 2 * PI, z = cL + r - r * Math.cos(a), s = P(r * Math.sin(a) + z * 0.28, -z * 0.42, 0); x[i ? "lineTo" : "moveTo"](s[0], s[1]); } x.stroke(); x.restore();
          /* quai d'embarquement */
          bx(x, -0.30 * q, -0.16 * q, 0, 0.60 * q, 0.44 * q, 0.03 * q, dk ? "#7d5a35" : "#d3a06a"); });
        var ar = function(a, b, s){ return [a, b, function(){ Y.arbre(ctx, a, b, s, T0); }]; }, AB = function(e, n){ return [(e + n) * R2, (n - e) * R2]; }, L = [[-1.02, -0.42, 0.46], [-0.78, -0.78, 0.38], [0.98, -0.52, 0.42], [1.13, -0.18, 0.28]].map(function(z){ var v = AB(z[0] * B0 / 1.36, z[1] * B0 / 1.36); return ar(v[0], v[1], z[2] * Math.min(1, 0.5 + q / 2)); }); Y.trie(ctx, L);
        pied(ctx, -0.17 * q);
        /* la roue : deux jantes, des rayons, les nacelles */
        var nr = 0.085 * q, i; for (i = 0; i < nbN * 2; i++){ var a = th + i * PI / nbN; li(ctx, [0, -nr, cL + r], [r * Math.sin(a), -nr, cL + r - r * Math.cos(a)], 0.011, fin); } rim(ctx, r, -nr, 0.030 * q, D.shade(acier, 0.12), 0, 2 * PI); rim(ctx, r * 0.55, -nr, 0.014 * q, fin, 0, 2 * PI);
        for (i = nbN - 1; i >= 0; i--) if (i) nacelle(ctx, th + i * 2 * PI / nbN, false); nacelle(ctx, th, true);
        for (i = 0; i < nbN * 2; i++){ a = th + i * PI / nbN; li(ctx, [0, nr, cL + r], [r * Math.sin(a), nr, cL + r - r * Math.cos(a)], 0.013, fin); li(ctx, [r * Math.sin(a), -nr, cL + r - r * Math.cos(a)], [r * Math.sin(a), nr, cL + r - r * Math.cos(a)], 0.012, fin); } rim(ctx, r * 0.55, nr, 0.016 * q, fin, 0, 2 * PI); rim(ctx, r, nr, 0.040 * q, acier, 0, 2 * PI);
        /* angle balayé et arc parcouru */
        if (vu && th > 0.02){ var tot = Math.min(th, 2 * PI), m = [], rs = r * 0.36; m.push([0, nr, cL + r]); for (i = 0; i <= 40; i++){ a = tot * i / 40; m.push([rs * Math.sin(a), nr, cL + r - rs * Math.cos(a)]); } poly(ctx, m, OR, 0.30); rim(ctx, rs, nr, 0.022, dk ? "#ffa25c" : OR, 0, tot); rim(ctx, r, nr, 0.072 * q, dk ? "#3fc79b" : VE, 0, tot); var z1 = on && t > 6 && t < 9.8; li(ctx, [0, nr, cL + r], [0, nr, cL], z1 ? 0.045 : 0.026, z1 ? (dk ? "#3fc79b" : VE) : OR); li(ctx, [0, nr, cL + r], [r * Math.sin(th), nr, cL + r - r * Math.cos(th)], z1 ? 0.045 : 0.026, z1 ? (dk ? "#3fc79b" : VE) : OR); }
        pied(ctx, 0.17 * q); var hb = P(0, 0.17 * q, cL + r); D.disc(ctx, hb[0], hb[1], 0.085 * q * Y.S, D.shade(acier, -0.2)); D.disc(ctx, hb[0] - 1, hb[1] - 1.5, 0.060 * q * Y.S, D.shade(acier, 0.35));
        /* un visiteur de 1,70 m donne l'échelle */
        var vp = AB(-0.82, 0.36); Y.ombre(ctx, vp[0], vp[1], 0.07 * q, 0.25); homme(ctx, -0.82, 0.36 - NR, 0, 0.86 * q, dk ? "#5b86c4" : "#3f79b8"); });
      var Pn = P(r * Math.sin(th), 0, cL + r - r * Math.cos(th)), P0 = P(0, 0, cL + r), ue = P(1, 0, cL + r); G.n = [Pn[0], Pn[1], P0[0], P0[1], ue[0] - P0[0], ue[1] - P0[1], Y.vz];
      /* hauteur : du niveau le plus bas jusqu'à la nacelle */
      var aM = Math.min(th / 2, 1.05), aT = P((r + 0.30) * Math.sin(aM), nr2(), cL + r - (r + 0.30) * Math.cos(aM)); aT = [D.clamp(aT[0] + 34, 60, W - 60), aT[1] + 6];
      var vh = on ? 0 : 1, na = 0.09 * q; if (vh > 0){ ctx.save(); ctx.globalAlpha = vh; var eh = r * Math.sin(th) - (Math.sin(th) >= -1e-6 ? 1 : -1) * 0.20 * q, b0 = P(eh, na, cL), b1 = P(eh, na, cL + hh * sc), g0 = P(-r * 1.02, na, cL), g1 = P(r * 1.12, na, cL), cb = dk ? "#7db2ff" : BL; Q.scene(ctx, function(){ D.line(ctx, [g0, g1], cb, 1.6, [5, 4]); if (b0[1] - b1[1] > 16){ D.line(ctx, [b1, P(r * Math.sin(th), na, cL + hh * sc)], cb, 1.6, [5, 4]); D.arrow(ctx, (b0[0] + b1[0]) / 2, (b0[1] + b1[1]) / 2, b1[0], b1[1], cb, 3, 10); D.arrow(ctx, (b0[0] + b1[0]) / 2, (b0[1] + b1[1]) / 2, b0[0], b0[1], cb, 3, 10); } });
        var sg = Math.sin(th) >= -1e-6 ? 1 : -1, x0 = Pn[0] + sg * 78, xc = D.clamp(x0, 58, W - 58); var yc = Math.max(98, Math.abs(xc - x0) > 16 ? Pn[1] - 38 : Pn[1] + 4); if (th > 0.25 && Math.abs(xc - aT[0]) < 112 && Math.abs(yc - aT[1]) < 34) yc = aT[1] - 36; Q.tag(ctx, xc, yc, [["h" + D.sg(hh, 2) + D.nz(hh, 2) + " m", BL, 15]], Pn[0] + sg * 9, Pn[1], W); ctx.restore(); }
      /* arc et angle */
      /* θ dès que la roue s'arrête, puis l'arc quand le titre le dit ; deux cartes blanches, hors des pieds de la roue */
      if (vu && th > 0.25){ var fi = on ? D.u(t, 14.5, 14.8) * (1 - D.u(t, FIN, FIN + 0.3)) : 1, vq = on ? Math.max(fi, D.u(t, 5, 5.3) * (1 - D.u(t, 9.8, 10))) : 1, va = on ? Math.max(fi, D.u(t, 6, 6.3) * (1 - D.u(t, 9.8, 10))) : 1;
        if (va > 0){ ctx.save(); ctx.globalAlpha = va; var q0 = P(r * Math.sin(aM), nr2(), cL + r - r * Math.cos(aM)), ss = Rr * th; Q.tag(ctx, aT[0], aT[1], [["arc" + D.sg(ss, 2) + D.nz(ss, ss >= 20 ? 1 : 2) + " m", VE, 15]], q0[0], q0[1], W); if (on && t < 10){ var rm = P(r * 0.55 * Math.sin(1), nr2(), cL + r - r * 0.55 * Math.cos(1)); D.T(ctx, "R = 5 m", rm[0] + 6, rm[1] - 14, {s:15, w:800, c:VE, a:"left", halo:true}); } ctx.restore(); }
        if (vq > 0){ ctx.save(); ctx.globalAlpha = vq; var aq = Math.min(th, 2 * PI) > 2.6 ? 1.5 * PI : 0, qr = r * 0.36, tq = P(qr * Math.sin(aq) * (aq ? 1 : 0), nr2(), cL + r - (aq ? 0 : qr * 0.8)); var dr = !on && aq && Math.sin(th) < 0 ? -1 : 1; if (dr < 0) tq = P(qr, nr2(), cL + r); Q.tag(ctx, D.clamp(tq[0] - dr * (aq ? 62 : 74), 62, W - 62), tq[1] + (aq ? dr * 30 : 8), [["θ" + D.sg(th, 2) + D.nz(th, 2) + " rad", OR, 15]], tq[0], tq[1], W); ctx.restore(); } }
      function nr2(){ return 0.085 * q; }
      if (!on && !drag && !run) D.appel(ctx, Pn[0], Pn[1] + 14, 22, OR, T0); if (!SFA.studio && (!on || tou)) orb.conseil(ctx, 92, 450, T0);
      /* carte : h(t) */
      var cy = 470, x1 = T <= 10 ? 10 : 20, A; Q.carte(ctx, 14, cy, W - 28, H - cy - 12); A = D.plot(ctx, {L:54, R:W - 34, T:cy + 32, B:H - 38, x0:0, x1:x1, y0:0, y1:2 * Rr, xt:(x1 === 10 ? [0, 2, 4, 6, 8, 10] : [0, 5, 10, 15, 20]).map(function(z){ return [z, z ? String(z) : null]; }), yt:[[0, null], [Rr, D.nz(Rr, 0)], [2 * Rr, D.nz(2 * Rr, 0)]]}); A.x1 = x1; G.A = A;
      D.T(ctx, "0", A.L - 10, A.B + 10, {s:12.2, w:600, c:D.MUT}); D.T(ctx, "hauteur h (m)", 28, cy + 15, {s:14, w:800, c:BL, a:"left"}); D.T(ctx, "temps t (s)", W - 28, cy + 15, {s:14, w:700, c:D.MUT, a:"right"});
      function cv(a, b){ var K = [], i, m = Math.max(2, Math.ceil((b - a) / x1 * 240)); for (i = 0; i <= m; i++){ var u = D.lerp(a, b, i / m); K.push([A.X(u), A.Y(Rr * (1 - Math.cos(Om * u)))]); } return K; }
      if (!on) D.line(ctx, cv(0, x1), D.dk(ctx) ? "#33507a" : "#c3d5ea", 2); if (T > 0.01) D.line(ctx, cv(0, T), BL, 3.2);
      var Tp = 2 * PI / Om, vt = on ? D.u(t, 14.5, 14.8) : Tp <= x1 ? 1 : 0; if (vt > 0){ ctx.save(); ctx.globalAlpha = vt; var yt = A.Y(Rr), xa = A.X(0), xb = A.X(Tp); D.line(ctx, [[xb, A.B], [xb, yt - 8]], VE, 1.6, [4, 3]); D.arrow(ctx, (xa + xb) / 2, yt, xb, yt, VE, 2.2, 8); D.arrow(ctx, (xa + xb) / 2, yt, xa, yt, VE, 2.2, 8); if (xb - xa > 90) D.T(ctx, (mob ? "1 tour : " : "un tour : ") + D.nz(Tp, 2) + " s", (xa + xb) / 2, yt + 14, {s:mob ? 12.6 : 14, w:800, c:VE, halo:true}); ctx.restore(); }
      if (!on || t >= 3) D.dot(ctx, A.X(T), A.Y(T > 0 ? hh : 0), OR, 6.5); V.end();
      var ok = function(z, s){ return on && t < z ? "?" : s; }, n2 = function(v){ return D.nz(v, 2); };
      ro.set(0, ok(5, n2(Math.max(0, th)) + " rad")); ro.set(1, ok(6, n2(Math.max(0, Rr * th)) + " m")); ro.set(2, n2(Om * Rr) + " m/s"); ro.set(3, ok(14.5, n2(Tp) + " s")); ro.set(4, ok(14.5, n2(hh) + " m"));
      nt(on && t < 14.5 ? "La nacelle orange part du point le plus bas ; les distances se mesurent à l'accroche de la nacelle, sur la jante. Vitesse d'exemple : une vraie grande roue tourne moins vite." : "T = 2π/ω = 2π/" + D.nz(Om, 1) + D.sg(Tp, 2) + n2(Tp) + " s. La nacelle avance à v = ω·R = " + n2(Om * Rr) + " m/s et monte jusqu'à 2R = " + D.nz(2 * Rr, 0) + " m.", ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (run && !drag){ tm += dt; if (tm > 20) tm = 0; ts.set(Math.round(tm * 10) / 10); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c06-manege> */
})();
