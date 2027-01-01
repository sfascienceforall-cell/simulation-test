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
var P = SFA.draw.palette, F = SFA.fmt, PI=Math.PI, D2R=PI/180;
function gcd(a,b){ return b?gcd(b,a%b):a; }
function radStr(d){
  var n=Math.round(d/15);
  if(Math.abs(d-n*15)<1e-7){ var neg=n<0; n=Math.abs(n); if(n===0) return "0"; var g=gcd(n,12), num=n/g, den=12/g;
    return (neg?"−":"")+(num===1?"":num)+"π"+(den===1?"":"/"+den); }
  return F(d*D2R,3)+" rad";
}
function arcAt(c,cx,cy,r,a0,a1,col,w){ var ctx=c.ctx; ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=w||2; ctx.beginPath(); ctx.arc(cx,cy,r,-a0,-a1,a1>a0); ctx.stroke(); ctx.restore(); }

/* ---------- triangle quelconque ---------- */
/* <v8 m4-c07-triangle> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : deux côtés fixes, l'angle s'ouvre, le troisième côté suit ; Pythagore corrigé par le terme 2bc·cos A, montré en barres. Deuxième page : loi des sinus et cercle circonscrit */
var M = D.M, H = 620, PI = Math.PI, RD = PI / 180, n2 = function(v){ return D.nz(v, 2); };
SFA.sim({
  id:"m4-c07-triangle", ch:"c07", tag:"Classique",
  titre:"Un triangle quelconque : lois des sinus et des cosinus",
  resume:"Ouvre l'angle A : le côté opposé s'allonge, et la loi des cosinus donne sa longueur.",
  but:"Attrape un sommet et déplace-le. Compare a² avec b² + c² : que se passe-t-il quand l'angle A est droit, aigu, obtus ? Passe ensuite à la loi des sinus : les trois rapports restent égaux.",
  aRetenir:"Loi des cosinus (ou d'Al-Kashi) : a² = b² + c² − 2bc·cos A. Pour A = 90°, cos A = 0 et on retrouve Pythagore. Loi des sinus : a/sin A = b/sin B = c/sin C, le diamètre du cercle circonscrit. Aire = ½·b·c·sin A.",
  piege:"Si A est obtus, cos A est négatif : « − 2bc·cos A » s'ajoute au lieu de se retrancher. Dans la loi des sinus, chaque côté est divisé par le sinus de l'angle OPPOSÉ (a avec A).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24, T0 = 0, G = {h:[]}, drag = null, wake = 5;
    var loi = k.seg("Loi à regarder", [["cos", "Loi des cosinus"], ["sin", "Loi des sinus"]], "cos", function(){ stop(); });
    function dep(a){ return [{x:3, y:0.5}, {x:11, y:0.5}, {x:3 + 5 * Math.cos(a * RD), y:0.5 + 5 * Math.sin(a * RD)}]; }
    var P = dep(60), ang = 60;
    k.button("Angle droit en A", function(){ stop(); P = [{x:2, y:0.5}, {x:10, y:0.5}, {x:2, y:5.5}]; wake = 2; }); k.button("Triangle équilatéral", function(){ stop(); P = [{x:2.5, y:0.5}, {x:8.5, y:0.5}, {x:5.5, y:0.5 + 3 * Math.sqrt(3)}]; wake = 2; }); k.button("Remettre a = 7, b = 5, c = 8", function(){ stop(); P = dep(60); wake = 2; });
    var demo = D.demo(k, function(){ loi.set("cos"); drive(0); }), ro = k.readouts(["Côtés a ; b ; c", "Angles A ; B ; C", "a² et b² + c² − 2bc·cos A", "a/sin A ; b/sin B ; c/sin C", "Aire ½·b·c·sin A"]), nt = D.note(k);
    function stop(){ if (demo.on){ ang = ang < 75 ? 60 : ang < 105 ? 90 : 120; P = dep(ang); } demo.stop(); wake = 2; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ ang = va(t, [[0, 60], [2.6, 90], [6.6, 90], [8.4, 60], [13, 60], [15.2, 120], [19.4, 120], [21, 60]]); P = dep(ang); }
    var TI = [[0, "Deux côtés, un angle : et le troisième ?"],
      [3, [["Angle droit : "], ["Pythagore", "RO"]], ["*a*^{2} = 25 + 64 = 89, donc *a* ≈ 9,43"]],
      [6.5, "On ferme l'angle"],
      [8.6, [["À 60° : "], ["*a* = 7", "RO"]], ["on retire 2*bc*·cos *A* = 40 : il reste *a*^{2} = 49", "on retire 40 : il reste *a*^{2} = 49"]],
      [13, "On ouvre l'angle"],
      [15.3, [["À 120° : "], ["*a* ≈ 11,36", "RO"]], ["cos 120° est négatif : on ajoute 40, *a*^{2} = 129", "cos *A* < 0 : on ajoute 40, *a*^{2} = 129"]],
      [19.3, [["Deux côtés et l'angle "], ["suffisent", "RO"]], ["si l'angle est entre les deux côtés : loi d'Al-Kashi", "l'angle entre eux : loi d'Al-Kashi"]]];
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 30; wake = 6; G.h.forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best != null ? "grab" : "default"; return; } if (type === "down" && best != null){ stop(); drag = best; }
      if (type === "drag" && drag != null){ var x = D.clamp(Math.round((p.x - G.ox) / G.U * 2) / 2, 0.5, 11), y = D.clamp(Math.round((G.oy - p.y) / G.U * 2) / 2, 0.5, 6), o = [0, 1, 2].filter(function(i){ return i !== drag; }).map(function(i){ return P[i]; }), ar = Math.abs((o[1].x - o[0].x) * (y - o[0].y) - (x - o[0].x) * (o[1].y - o[0].y)); if (ar >= 2) P[drag] = {x:x, y:y}; }
      if (type === "up") drag = null; render(); });
    function bloc(ctx, x, y, w, h, col, t, mob){ if (w < 1) return; M.zone(ctx, function(g){ g.rect(x, y, w, h); }, col, 0.20); M.line(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], col, 1.5); if (t && M.w(ctx, t, mob ? 15 : 17) < w - 8) M.T(ctx, t, x + w / 2, y + h / 2, {s:mob ? 15 : 17, c:col, a:"center"}); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, sin = loi.value === "sin", A = P[0], B = P[1], C = P[2], ds = function(p, q){ return Math.hypot(p.x - q.x, p.y - q.y); }, a = ds(B, C), b = ds(A, C), cc = ds(A, B), cA = (b * b + cc * cc - a * a) / (2 * b * cc), cB = (a * a + cc * cc - b * b) / (2 * a * cc), Ar = Math.acos(D.clamp(cA, -1, 1)), Br = Math.acos(D.clamp(cB, -1, 1)), Cr = PI - Ar - Br, cor = 2 * b * cc * cA, K = a / Math.sin(Ar), dr = Math.abs(cA) < 1e-6, eg = function(v){ return D.sg(v, 2) + n2(v); };
      var fixe = !on || (t >= 3 && t < 6.5) || (t >= 8.5 && t < 13) || (t >= 15.3 && t < 19.3) || t >= 21;
      M.page(ctx, W, H); if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (sin) M.head(ctx, W, [["Trois rapports égaux : "], [n2(K), "RO"]], ["c'est le diamètre du cercle qui passe par *A*, *B* et *C*", "le diamètre du cercle circonscrit"]); else M.head(ctx, W, [["*A*" + eg(Ar / RD) + "° : "], ["*a*" + eg(a), "RO"]], dr ? ["angle droit en *A* : c'est le théorème de Pythagore"] : cA > 0 ? ["*A* est aigu : on retire 2*bc*·cos *A*"] : ["*A* est obtus : cos *A* est négatif, on ajoute", "*A* est obtus : on ajoute"]);
      /* l'égalité, puis les nombres */
      if (sin) M.eq(ctx, [{f:["*a*", "sin *A*"], c:"RO"}, " = ", {f:["*b*", "sin *B*"], c:"VE"}, " = ", {f:["*c*", "sin *C*"], c:"BL"}], W / 2, 122, {s:mob ? 30 : 34, mx:W - 36});
      else { M.eq(ctx, [["*a*^{2}", "RO"], " = ", ["*b*^{2}", "VE"], " + ", ["*c*^{2}", "BL"], [" − 2*bc*·cos *A*", "OR"]], W / 2, 112, {s:mob ? 32 : 38, mx:W - 32}); var vn = function(v){ return fixe ? n2(Math.round(v * 100) / 100) : "?"; }; M.eq(ctx, [[vn(a * a), "RO"], " = ", [n2(b * b), "VE"], " + ", [n2(cc * cc), "BL"], [!fixe ? " − ?" : dr ? " − 0" : cor > 0 ? " − " + vn(cor) : " + " + vn(-cor), "OR"]], W / 2, 154, {s:mob ? 20 : 23, mx:W - 32}); }
      /* figure */
      var U = Math.min((W - 66) / 10.8, 42.5), y0 = 178, y1 = 460, oh = Math.max(0, (y1 - y0 - 38 - 6 * U) / 2), ox = G.ox = W / 2 - 5.75 * U, oy = G.oy = y1 - 28 - oh + 0.5 * U; G.U = U; var X = function(p){ return ox + p.x * U; }, Y = function(p){ return oy - p.y * U; }, cen = {x:(A.x + B.x + C.x) / 3, y:(A.y + B.y + C.y) / 3};
      function tri(p, q, r){ return function(g){ g.moveTo(X(p), Y(p)); g.lineTo(X(q), Y(q)); g.lineTo(X(r), Y(r)); g.closePath(); }; }
      if (on){ var L = [], i; for (i = 57; i <= 123; i += 3) L.push([X(A) + b * U * Math.cos(i * RD), Y(A) - b * U * Math.sin(i * RD)]); M.line(ctx, L, M.pale(ctx, "VE", 0.45), 1.3, [3, 5]); }
      if (sin){ var dd = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y)), s2 = function(p){ return p.x * p.x + p.y * p.y; }, O = {x:(s2(A) * (B.y - C.y) + s2(B) * (C.y - A.y) + s2(C) * (A.y - B.y)) / dd, y:(s2(A) * (C.x - B.x) + s2(B) * (A.x - C.x) + s2(C) * (B.x - A.x)) / dd}; ctx.save(); ctx.beginPath(); ctx.rect(0, y0 - 4, W, y1 - y0 + 8); ctx.clip(); M.cercle(ctx, X(O), Y(O), K / 2 * U, M.pale(ctx, "EN", 0.45), 1.5); ctx.restore(); }
      M.zone(ctx, tri(A, B, C), "EN", 0.045);
      /* angles */
      [[A, B, C, Ar, "OR", "*A*"], [B, C, A, Br, "VE", "*B*"], [C, A, B, Cr, "BL", "*C*"]].forEach(function(z, i){ if (i && !sin) return; var p = z[0], a1 = Math.atan2(Y(z[1]) - Y(p), X(z[1]) - X(p)), a2 = Math.atan2(Y(z[2]) - Y(p), X(z[2]) - X(p)), d = a2 - a1, r = sin ? 24 : mob ? 30 : 38, col = sin && !i ? "RO" : z[4]; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI;
        if (Math.abs(z[3] - PI / 2) < 1e-3){ var s = 15, u = [Math.cos(a1) * s, Math.sin(a1) * s], v = [Math.cos(a2) * s, Math.sin(a2) * s]; M.line(ctx, [[X(p) + u[0], Y(p) + u[1]], [X(p) + u[0] + v[0], Y(p) + u[1] + v[1]], [X(p) + v[0], Y(p) + v[1]]], col, 1.8); } else { M.zone(ctx, function(g){ g.moveTo(X(p), Y(p)); g.arc(X(p), Y(p), r, a1, a1 + d, d < 0); g.closePath(); }, col, 0.22); M.angle(ctx, X(p), Y(p), r, a1, a1 + d, col); }
        var m = a1 + d / 2, rt = r + (sin ? 21 : 24) + Math.max(0, 14 - z[3] * 14), tx = (on && !fixe ? "" : D.nz(z[3] / RD, 1) + "°"); if (tx) M.T(ctx, tx, X(p) + Math.cos(m) * rt, Y(p) + Math.sin(m) * rt * 0.92, {s:sin ? 15 : 18, c:col, a:"center"}); });
      /* côtés */
      [[B, C, "*a*", a, "RO", A], [A, C, "*b*", b, "VE", B], [A, B, "*c*", cc, "BL", C]].forEach(function(z, i){ var p = z[0], q = z[1], mx = (X(p) + X(q)) / 2, my = (Y(p) + Y(q)) / 2, nx = Y(q) - Y(p), ny = X(p) - X(q), l = Math.hypot(nx, ny); nx /= l; ny /= l; if ((X(z[5]) - mx) * nx + (Y(z[5]) - my) * ny > 0){ nx = -nx; ny = -ny; } if (sin){ nx = -nx; ny = -ny; } M.line(ctx, [[X(p), Y(p)], [X(q), Y(q)]], z[4], i ? 3.2 : 4);
        var s = (mob ? 18 : 21) - (sin ? 3 : 0), tt = z[2] + (sin && mob ? "" : i || fixe ? eg(z[3]) : " = ?"), w = M.w(ctx, tt, s), of = 7 + Math.abs(nx) * w / 2 + Math.abs(ny) * s * 0.62, px = D.clamp(mx + nx * of, w / 2 + 6, W - w / 2 - 6); M.T(ctx, tt, px, my + ny * of, {s:s, c:z[4], a:"center"}); });
      G.h = []; P.forEach(function(p, i){ var dx = X(p) - X(cen), dy = Y(p) - Y(cen), l = Math.hypot(dx, dy) || 1; if (on) M.pt(ctx, X(p), Y(p), "EN", 4.5); else M.poi(ctx, X(p), Y(p), "EN", 7.5, i === 2 && !drag ? T0 : null); G.h.push([i, X(p), Y(p)]); M.T(ctx, "*" + "ABC"[i] + "*", X(p) + dx / l * 19, Y(p) + dy / l * 19, {s:20, a:"center"}); });
      /* barres, ou les trois rapports */
      var bx = 20, bw = W - 40, hb = 30, r1 = 482, r2 = 530;
      if (sin) [["*a*", "*A*", a, Ar, "RO"], ["*b*", "*B*", b, Br, "VE"], ["*c*", "*C*", cc, Cr, "BL"]].forEach(function(z, i){ M.T(ctx, z[0] + "/sin " + z[1] + " ≈ " + n2(z[2]) + "/" + D.fx(Math.sin(z[3]), 3) + " ≈ " + D.fx(K, 2), W / 2, 486 + i * 32, {s:mob ? 19 : 21, c:z[4], a:"center"}); });
      else { var mxx = on ? 131 : Math.max(b * b + cc * cc, a * a) * 1.02, u = bw / mxx, e = (b * b + cc * cc) * u, fin = a * a * u; bloc(ctx, bx, r1, b * b * u, hb, "VE", ["*b*^{2} = " + n2(b * b)][0], mob); var vc = cc * cc * u - Math.max(0, cor * u), tc = "*c*^{2} = " + n2(cc * cc), sv = mob ? 15 : 17; bloc(ctx, bx + b * b * u, r1, cc * cc * u, hb, "BL", "", mob); if (M.w(ctx, tc, sv) < vc - 6) M.T(ctx, tc, bx + b * b * u + vc / 2, r1 + hb / 2, {s:sv, c:"BL", a:"center"});
        if (Math.abs(cor) > 0.02){ var ox0 = cor > 0 ? bx + e - cor * u : bx + e, ow = Math.abs(cor) * u, path = function(g){ g.rect(ox0, r1, ow, hb); }; M.hach(ctx, path, "OR", 7, [ox0 - 2, r1, ox0 + ow + 2, r1 + hb]); M.line(ctx, [[ox0, r1], [ox0 + ow, r1], [ox0 + ow, r1 + hb], [ox0, r1 + hb], [ox0, r1]], "OR", 1.5); if (fixe){ var to = (cor > 0 ? "on retire " : "on ajoute ") + n2(Math.round(Math.abs(cor) * 100) / 100), wo = M.w(ctx, to, 16); M.T(ctx, to, D.clamp(ox0 + ow / 2, bx + wo / 2, bx + bw - wo / 2), r1 - 12, {s:16, c:"OR", a:"center"}); } }
        M.line(ctx, [[bx + fin, r1 + hb + 1], [bx + fin, r2]], "RO", 1.4, [4, 3]); bloc(ctx, bx, r2, fin, hb, "RO", fixe ? "*a*^{2} = " + n2(Math.round(a * a * 100) / 100) : "*a*^{2} = ?", mob); }
      M.leg(ctx, W, H - 26, sin ? [["*a* face à *A*", "RO"], ["*b* face à *B*", "VE"], ["*c* face à *C*", "BL"]] : [["*b* et *c* : côtés de l'angle *A*", "VE"], ["*a* : côté opposé", "RO"]], mob ? 14.5 : 16); V.end();
      var d1 = function(v){ return D.nz(v / RD, 1) + "°"; }, q = fixe ? null : "?"; ro.set(0, (q || n2(a)) + " ; " + n2(b) + " ; " + n2(cc)); ro.set(1, q || d1(Ar) + " ; " + d1(Br) + " ; " + d1(Cr)); ro.set(2, q || n2(a * a) + " et " + n2(b * b + cc * cc - cor)); ro.set(3, q || D.fx(a / Math.sin(Ar), 2) + " ; " + D.fx(b / Math.sin(Br), 2) + " ; " + D.fx(cc / Math.sin(Cr), 2)); ro.set(4, q || n2(0.5 * b * cc * Math.sin(Ar)));
      nt(on ? "b = 5 et c = 8 ne changent pas : seul l'angle A s'ouvre et se ferme. Longueurs dans la même unité." : dr ? "A = 90° : cos A = 0, la loi des cosinus redonne le théorème de Pythagore." : cA > 0 ? "A est aigu : cos A > 0, donc a² est plus petit que b² + c²." : "A est obtus : cos A < 0, donc a² est plus grand que b² + c².", !on && dr ? "ok" : ""); }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag != null) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c07-triangle> */

/* ---------- équations trigonométriques ---------- */
/* <v8 m4-c07-equation-trigo> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : l'équation en grand, le cercle et la courbe coupés par la même droite ; un point fait le tour et trouve les solutions */
var M = D.M, H = 620, PI = Math.PI;
/* question de départ en grand : une ligne si elle tient, sinon deux */
function question(ctx, W, L){ var s = W < 420 ? 27 : 30, j = L.join(" "); if (M.w(ctx, j, s, "b") <= W - 40) M.T(ctx, j, 20, 40, {s:s, st:"b"}); else { while (Math.max(M.w(ctx, L[0], s, "b"), M.w(ctx, L[1], s, "b")) > W - 40) s -= 0.5; M.T(ctx, L[0], 20, 27, {s:s, st:"b"}); M.T(ctx, L[1], 20, 59, {s:s, st:"b"}); } }
SFA.sim({
  id:"m4-c07-equation-trigo", ch:"c07", tag:"Manipuler",
  titre:"Résoudre sin x = a, cos x = a ou tan x = a",
  resume:"La même droite coupe le cercle et la courbe : chaque point d'intersection donne une solution.",
  but:"Attrape la poignée orange et monte ou descends la droite. Combien de points rouges sur un tour ? Trouve la hauteur qui n'en laisse qu'un, puis celle qui n'en laisse aucun. Essaie aussi cos x = a et tan x = a.",
  aRetenir:"Sur un tour : sin x = a a deux solutions, x₁ et π − x₁ (une seule pour a = ±1, aucune si |a| > 1). cos x = a : x₁ et 2π − x₁. tan x = a : x₁ et x₁ + π. On ajoute ensuite 2kπ (ou kπ pour tan), avec k entier.",
  piege:"La calculatrice ne donne qu'UNE solution. Il faut chercher l'autre sur le cercle. Et mets la calculatrice en radians ou en degrés selon l'unité voulue !",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {h:[]}, drag = null, a = 0.5, xm = 0;
    var fn = k.seg("Équation", [["sin", "sin x = a"], ["cos", "cos x = a"], ["tan", "tan x = a"]], "sin", stop), as = k.slider("Valeur a", -1.5, 1.5, 0.05, 0.5, "", function(){ stop(); a = +as.value; });
    function exact(v){ return function(){ stop(); if (fn.value === "tan") fn.set("sin"); as.set(Math.round(v * 20) / 20); a = v; }; }
    k.button("a = √2/2", exact(Math.SQRT1_2)); k.button("a = √3/2", exact(Math.sqrt(3) / 2));
    var demo = D.demo(k, function(){ fn.set("sin"); drive(0); }), ro = k.readouts(["Équation", "Solution x₁", "Solution x₂", "Solutions dans ℝ"]), nt = D.note(k);
    function stop(){ if (demo.on){ a = Math.round(a * 20) / 20; as.set(a); } demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ a = va(t, [[0, 0.5], [12.6, 0.5], [14.5, 1], [17.5, 1], [18.3, 1.3], [20.8, 1.3], [21.6, 0.5]]); as.set(Math.round(a * 20) / 20);
      xm = t < 2.5 ? 2 * PI * t / 2.5 : va(t, [[2.5, 0], [3.5, PI / 6], [7.4, PI / 6], [9.2, 5 * PI / 6]]); }
    var TI = [[0, ["Combien d'angles", "ont 0,5 pour sinus ?"]],
      [3.5, [["Premier angle : "], ["*x* = π/6", "RO"]], "c'est celui de la calculatrice"],
      [7.4, [["Deuxième angle : "], ["*x* = ?", "GR"]], "on continue le tour"],
      [9.2, [["Deuxième angle : "], ["*x* = 5π/6", "RO"]], ["même hauteur, de l'autre côté : π − π/6 = 5π/6", "de l'autre côté : π − π/6 = 5π/6"]],
      [12.6, "On monte la droite"],
      [14.5, [["Hauteur 1 : "], ["un seul angle", "RO"]], "tout en haut du cercle"],
      [17.5, [["Hauteur 1,3 : "], ["aucun angle", "RO"]], ["la droite passe au-dessus du cercle"]],
      [20.8, [["Deux angles", "RO"], [" par tour"]], "*x* = π/6 et *x* = 5π/6 ont la même hauteur, 0,5"]];
    c.pointer(function(type, q){ var p = V.pt(q), b = null, bd = 30; G.h.forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; b = h[0]; } }); if (!b && G.A && p.x > G.A.L && Math.abs(p.y - G.A.Y(a)) < 14 && p.y > G.A.T - 14) b = "g";
      if (type === "move"){ c.cv.style.cursor = b ? "grab" : "default"; return; } if (type === "down" && b){ stop(); drag = b; }
      if (type === "drag" && drag){ var v = drag === "g" ? G.A.iy(p.y) : drag === "v" ? (p.x - G.cx) / G.r : (G.cy - p.y) / G.r; a = D.clamp(Math.round(v * 20) / 20, -1.5, 1.5); as.set(a); } if (type === "up") drag = null; });
    function pgcd(x, y){ return y ? pgcd(y, x % y) : x; }
    function rad(x, mode){ var n = Math.round(x / PI * 12); if (Math.abs(x - n * PI / 12) < 1e-6){ if (!n) return "0"; var g = pgcd(n, 12), u = (n / g === 1 ? "" : n / g) + "π", d = 12 / g; return d === 1 ? u : mode ? {f:[u, String(d)]} : u + "/" + d; } return D.fx(x, 3); }
    function exa(x){ return Math.abs(x / PI * 12 - Math.round(x / PI * 12)) < 1e-6; }
    function sols(f){ var L = [], x; if (f === "tan"){ x = Math.atan(a); L = [x, x + PI]; } else if (Math.abs(a) <= 1 + 1e-12){ x = f === "sin" ? Math.asin(D.clamp(a, -1, 1)) : Math.acos(D.clamp(a, -1, 1)); L = f === "sin" ? [x, PI - x] : [x, 2 * PI - x]; }
      L = L.map(function(s){ s = (s % (2 * PI) + 2 * PI) % (2 * PI); return 2 * PI - s < 1e-9 ? 0 : s; }).sort(function(p, q){ return p - q; }); return L.length === 2 && Math.abs(L[0] - L[1]) < 1e-9 ? [L[0]] : L; }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, hd = D.titre(t, TI), mob = W < 420, f = fn.value, tan = f === "tan", L = sols(f), nb = L.length, F = function(x){ return f === "sin" ? Math.sin(x) : f === "cos" ? Math.cos(x) : Math.tan(x); }, r2 = Math.abs(Math.abs(a) - Math.SQRT1_2) < 1e-9 ? "2" : Math.abs(Math.abs(a) - Math.sqrt(3) / 2) < 1e-9 ? "3" : null, sa = r2 ? (a < 0 ? "−" : "") + "√" + r2 + "/2" : D.nz(a, 2), mv = on && ((t > 12.6 && t < 14.5) || (t > 17.5 && t < 18.3) || (t > 20.8 && t < 21.6));
      M.page(ctx, W, H); var sy = f === "sin" ? ["même hauteur : *x*_{1} et π − *x*_{1}"] : f === "cos" ? ["même abscisse : *x*_{1} et 2π − *x*_{1}"] : ["face à face sur le cercle : *x*_{1} et *x*_{1} + π", "*x*_{1} et *x*_{1} + π"];
      if (on && !hd[0]) question(ctx, W, hd[1]); else if (on) M.head(ctx, W, hd[1], hd[2], 0.5 + 0.5 * D.u(t, hd[0], hd[0] + 0.25)); else M.head(ctx, W, [[nb === 2 ? "Deux solutions" : nb ? "Une seule solution" : "Aucune solution", "RO"], [" sur un tour"]], nb === 2 ? sy : nb ? ["la droite touche le cercle en un seul point"] : [(f === "sin" ? "un sinus" : "un cosinus") + " reste toujours entre −1 et 1"]);
      M.eq(ctx, [f + " ", ["*x*", "BL"], " = ", r2 ? {f:[[(a < 0 ? "−" : ""), {q:[r2]}], "2"], c:"OR"} : [sa, "OR"]], W / 2, 108, {s:mob ? 36 : 42});
      /* cercle trigonométrique */
      var r = G.r = Math.min(W * 0.25, 94), cx = G.cx = mob ? r + 34 : r + 52, cy = G.cy = mob ? 268 : 273, px = function(x, k){ return cx + r * (k || 1) * Math.cos(x); }, py = function(x, k){ return cy - r * (k || 1) * Math.sin(x); }, vu = [!on || t >= 3.5, !on || t >= 9.2]; G.h = [];
      M.fl(ctx, cx - r - 18, cy, cx + r + 24, cy, "EN", 1.2, 8); M.fl(ctx, cx, cy + r + 14, cx, cy - r - 24, "EN", 1.2, 8); M.cercle(ctx, cx, cy, r, "EN", 1.8);
      var ya = cy - a * r, xa = cx + a * r;
      if (f === "sin"){ M.line(ctx, [[cx - r - 22, ya], [cx + r + 22, ya]], "OR", 2.2); } else if (f === "cos") M.line(ctx, [[xa, cy - r - 18], [xa, cy + r + 18]], "OR", 2.2); else { M.line(ctx, [[cx + r, cy - r * 1.5 - 4], [cx + r, cy + r * 1.5 + 4]], "GR", 1.3, [5, 4]); var q = Math.atan(a); M.line(ctx, [[px(q + PI, 1.15), py(q + PI, 1.15)], [cx + r, ya]], "GR", 1.3, [5, 4]); M.line(ctx, [[cx + r, cy], [cx + r, ya]], "OR", 3); }
      /* point qui fait le tour */
      var pm = on ? xm : (T0 * 0.8) % (2 * PI), sm = !on || t < 9.2; if (sm){ M.line(ctx, [[cx, cy], [px(pm), py(pm)]], "GR", 1.3); M.pt(ctx, px(pm), py(pm), "EN", 5); }
      /* solutions : rayons, angles, points */
      var CO = ["BL", "VE"]; L.forEach(function(x, i){ if (!vu[i]) return; var ra = r * (i ? 0.44 : 0.28); M.line(ctx, [[cx, cy], [px(x), py(x)]], CO[i], 1.8); if (x > 0.02){ M.angle(ctx, cx, cy, ra, 0, -x, CO[i]); var e = -x, m = 7; M.fl(ctx, cx + ra * Math.cos(-x + 0.16), cy + ra * Math.sin(-x + 0.16), cx + ra * Math.cos(e), cy + ra * Math.sin(e), CO[i], 1.6, m); } });
      L.forEach(function(x, i){ if (!vu[i]) return; M.pt(ctx, px(x), py(x), "RO", 6.5); var kx = 1.20, xd = tan ? x + 0.27 : x, xx = px(xd, kx) + (f === "cos" ? (a >= 0 ? 15 : -15) : Math.abs(Math.cos(x)) < 0.12 ? 17 : 0), yy = py(xd, kx); if (!tan && Math.abs(Math.sin(x)) < 0.12) yy += (x > 6 || x < 0.2 ? -14 : 14); M.T(ctx, "*x*" + (nb > 1 ? "_{" + (i + 1) + "}" : ""), xx, yy + (f === "sin" && Math.abs(Math.abs(a) - Math.abs(Math.sin(x)) ) < 1e-6 && Math.abs(Math.sin(x)) >= 0.12 ? (a >= 0 ? -9 : 9) : 0), {s:19, c:nb > 1 ? CO[i] : "BL", a:"center"}); });
      if (!on){ var hp = f === "sin" ? ["h", cx + r + 22, ya] : f === "cos" ? ["v", xa, cy + r + 18] : ["h", cx + r, ya]; M.poi(ctx, hp[1], hp[2], "OR", 7); G.h.push(hp); }
      /* les solutions écrites */
      var X0 = mob ? cx + r + 42 : cx + r + 66, s = mob ? 24 : 31, dy = mob ? 62 : 70, yy0 = cy - dy / 2; if (!nb) M.T(ctx, mob ? "aucune" : "aucune solution", X0, cy, {s:mob ? 20 : 22, c:"RO", mx:W - X0 - 14}); else for (var i = 0; i < (on && t < 12.6 ? 2 : nb); i++){ var x = L[i], known = vu[i] && !mv, nom = "*x*" + (nb > 1 ? "_{" + (i + 1) + "}" : ""); M.eq(ctx, [[nom, nb > 1 ? CO[i] : "BL"], known && !exa(x) ? " ≈ " : " = ", known ? (function(z){ return typeof z === "string" ? [z, "RO"] : {f:z.f, c:"RO"}; })(rad(x, 1)) : ["?", "GR"]], X0, nb > 1 ? yy0 + i * dy : cy, {s:s, a:"left", mx:W - X0 - 10}); }
      if (nb){ var kp = tan ? "+ *k*π" : "+ 2*k*π", ss = mob ? 17 : 18; M.T(ctx, M.pick(ctx, [(tan ? "et tous les demi-tours : " : "et tous les tours : ") + kp, kp + " (*k* entier)", kp], ss, "", W - X0 - 14), X0, cy + dy + (mob ? 8 : 8), {s:ss, c:"GR"}); }
      /* courbe, coupée par la même droite */
      var yM = tan ? 3 : 1.5, A = G.A = M.axes(ctx, {L:44, R:W - 40, T:426, B:560, x0:0, x1:2 * PI, y0:-yM, y1:yM, xt:[[PI / 2, "π/2"], [PI, "π"], [3 * PI / 2, "3π/2"], [2 * PI, "2π"]].map(function(z){ return [z[0], a < 0 || on && t < 2.5 && z[0] > 6 && xm > 5.5 || L.some(function(x, i){ return vu[i] && Math.abs(x - z[0]) <= 0.6; }) ? null : z[1]]; }), yt:tan ? [[-2, "−2"], [2, "2"]] : [[-1, "−1"], [1, "1"]], nx:null}), np = on && t < 2.5 ? xm : 2 * PI;
      M.T(ctx, "*x*", A.R + 21, A.ay, {s:17, a:"center"});
      if (tan) [PI / 2, 3 * PI / 2].forEach(function(z){ M.line(ctx, [[A.X(z), A.T], [A.X(z), A.B]], "CL", 1.3, [4, 4]); }); if (tan) [[0, 1.55], [1.59, 4.69], [4.735, 2 * PI]].forEach(function(z){ M.courbe(ctx, F, A, z[0], z[1], "EN", 2.6); }); else { if (np < 2 * PI) M.courbe(ctx, F, A, 0, 2 * PI, "CL", 2); M.courbe(ctx, F, A, 0, np, "EN", 2.6); }
      M.T(ctx, "*y* = " + f + " *x*", tan ? A.X(PI / 2) + 8 : f === "sin" ? A.X(PI * 1.5) : A.X(PI) , tan ? A.T + 4 : a < -0.9 ? A.Y(0.8) : A.Y(-1) + 15, {s:16, c:"EN", a:tan ? "left" : "center"});
      if (a < 0) [[PI / 2, "π/2"], [PI, "π"], [3 * PI / 2, "3π/2"], [2 * PI, "2π"]].forEach(function(z){ if (!L.some(function(x){ return Math.abs(x - z[0]) <= 0.6; })) M.T(ctx, z[1], A.X(z[0]), A.ay - 14, {s:14.5, c:"GR", a:"center"}); });
      M.line(ctx, [[A.L, A.Y(a)], [A.R, A.Y(a)]], "OR", 2.2); var lx = f === "sin" ? (a >= 0 ? 1.56 : 0.42) : f === "cos" ? (a >= 0 ? 1 : 0.2) : a >= 0 ? 0.76 : 0.26; M.T(ctx, "*a* = " + (mv ? D.nz(a, 1) : sa), A.X(lx * PI), A.Y(a) + ((a >= 0 && !(tan && a > 1)) || (!tan && a < -1.15) ? -13 : 14), {s:17, c:"OR", a:"center"});
      if (sm && (!tan || Math.abs(Math.tan(pm)) < 3)) M.pt(ctx, A.X(pm), A.Y(F(pm)), "EN", 5);
      L.forEach(function(x, i){ if (!vu[i]) return; var X = A.X(x), Y = A.Y(tan ? a : F(x)), co = nb > 1 ? CO[i] : "BL"; if (Math.abs(Y - A.ay) > 3) M.line(ctx, [[X, Y], [X, A.ay]], co, 1.8, [4, 3]); M.pt(ctx, X, Y, "RO", 6.5); if (!mv) M.T(ctx, rad(x), D.clamp(X, 30, W - 30), A.ay + (a >= 0 ? 17 : -16), {s:16, c:co, a:"center"}); });
      if (!on){ M.poi(ctx, A.R, A.Y(a), "OR", 8, drag ? null : T0); G.h.push(["g", A.R, A.Y(a)]); }
      M.leg(ctx, W, H - 24, [["*x* : angle, en radians", "BL"], [tan ? "*a* : valeur cherchée" : f === "sin" ? "*a* : hauteur de la droite" : "*a* : abscisse cherchée", "OR"]], mob ? 14.5 : 16); V.end();
      var tx = function(i){ var x = L[i]; if (!vu[i] && nb > i) return "?"; if (x == null) return nb ? "(la même)" : "aucune"; var d = x * 180 / PI; return rad(x) + (exa(x) ? "" : " rad") + " = " + D.nz(d, 1) + "°"; }; var ap = function(s){ return s.indexOf(",") >= 0 ? "≈ " + s.replace(" = ", " ≈ ") : s; };
      ro.set(0, f + " x = " + (mv ? D.nz(a, 1) : sa)); ro.set(1, ap(tx(0))); ro.set(2, ap(tx(1))); var per = tan ? "kπ" : "2kπ"; ro.set(3, on && t < 9.2 ? "?" : !nb ? "aucune" : tan ? "x₁ + kπ" : nb > 1 ? "x₁ + 2kπ ou x₂ + 2kπ" : "x₁ + 2kπ");
      nt(on && t < 9.2 ? "Le point noir fait un tour : on note chaque passage sur la droite orange." : !nb ? "|a| > 1 : la droite ne touche ni le cercle ni la courbe. Aucune solution." : nb === 1 ? "a = " + sa + " : la droite touche le cercle en un seul point." : "Sur un tour, [0 ; 2π[, deux points sont à la bonne " + (f === "sin" ? "hauteur." : f === "cos" ? "abscisse." : "pente.") + " Ajouter " + (tan ? "un demi-tour" : "un tour complet") + " redonne une solution.", nb ? "" : "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c07-equation-trigo> */

/* ---------- cas ambigu ---------- */
/* <v8 m4-c07-cas-ambigu> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 3 « schéma plat animé » : un panneau solaire incliné et sa béquille ; selon sa longueur, le pied se pose à zéro, un ou deux endroits. Construction au compas, sans loi des sinus */
var H = 620, RD = Math.PI / 180;
SFA.sim({
  id:"m4-c07-cas-ambigu", ch:"c07", tag:"Piège",
  titre:"Le cas ambigu CCA : 0, 1 ou 2 triangles ?",
  resume:"Un panneau solaire incliné, une béquille de longueur connue : son pied peut se poser à zéro, un ou deux endroits.",
  but:"Le panneau (côté b) fait l'angle A avec le sol ; la béquille (côté a) pend de son sommet C. Glisse le pied de la béquille, ou le curseur de la règle, pour changer sa longueur. Pour quelle longueur la béquille est-elle perpendiculaire au sol ?",
  aRetenir:"Avec A aigu et h = b·sin A, la hauteur de C : a < h → aucun triangle ; a = h → un triangle rectangle ; h < a < b → DEUX triangles ; a ≥ b → un seul triangle. Avec A obtus ou droit : un triangle si a > b, sinon aucun.",
  piege:"Deux côtés et un angle ne suffisent pas toujours : si l'angle connu n'est pas entre les deux côtés, il peut y avoir deux triangles différents. Leurs angles en B s'ajoutent pour faire 180°. Trace l'arc de cercle de centre C avant de répondre.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, drag = null, a = 2;
    var As = k.slider("Angle A", 20, 150, 1, 30, "°", stop), bs = k.slider("Côté b = AC (panneau)", 3, 8, 0.5, 5, "m", stop), al = k.slider("Côté a = BC (béquille)", 1, 10, 0.1, 3.5, "m", function(){ stop(); });
    var demo = D.demo(k, function(){ As.set(30); bs.set(5); drive(0); }), ro = k.readouts(["Hauteur h = b·sin A", "Nombre de triangles", "Angle(s) B possible(s)"]), nt = D.note(k);
    function stop(){ demo.stop(); a = +al.value; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ a = va(t, [[0, 2], [6.2, 2], [7.4, 2.5], [10.5, 2.5], [12, 3.5], [17.2, 3.5], [19.2, 6], [21.4, 6], [24, 2]]); al.set(Math.round(a * 10) / 10); }
    var BL = D.BLUE, VE = D.GREEN, OR = D.OTX;
    var TI = [[0, "Combien de places pour la béquille ?", ""],
      [3, [["2 m : "], ["trop courte", D.RED]], ["le sommet du panneau est à 2,5 m du sol", "le sommet est à 2,5 m du sol"]],
      [6.1, "On l'allonge", ""],
      [7.5, [["2,5 m : "], ["une seule place", BL]], ["juste sous le sommet, à angle droit avec le sol", "juste sous le sommet, à angle droit"]],
      [10.5, "On l'allonge encore", ""],
      [12.1, [["3,5 m : "], ["deux places", BL]], ["même panneau, même béquille, deux triangles différents", "même béquille, deux triangles différents"]],
      [17.2, [["Aucune, une ou deux places", BL]], ["tout dépend de sa longueur ; dès 5 m, il n'en reste qu'une", "selon sa longueur ; dès 5 m, une seule"]]];
    function geo(){ var A = +As.value * RD, b = +bs.value, cx = b * Math.cos(A), hh = b * Math.sin(A), q = a * a - hh * hh, L = []; if (Math.abs(q) < 1e-7) q = 0; if (q === 0){ if (cx > 1e-9) L.push([cx, 0]); } else if (q > 0){ var r = Math.sqrt(q); if (cx - r > 1e-7) L.push([cx - r, -1]); if (cx + r > 1e-7) L.push([cx + r, 1]); }
      return {A:A, b:b, cx:cx, h:hh, L:L}; }
    function angB(x, g){ return Math.atan2(g.h, g.cx - x); }
    c.pointer(function(type, q){ var p = V.pt(q), w = null, d; if (!G.C) return; if (Math.hypot(p.x - G.C[0], p.y - G.C[1]) < 24) w = "C"; (G.F || []).forEach(function(f){ if (Math.hypot(p.x - f[0], p.y - f[1]) < 30) w = "F"; }); if (p.y > G.ry - 36 && p.y < G.ry + 30) w = "r";
      if (type === "move"){ c.cv.style.cursor = w ? "grab" : "default"; return; } if (type === "down" && w){ stop(); drag = w; if (w !== "r") G.gel = G.U; }
      if (drag && type !== "up"){ if (drag === "r") al.set(D.clamp(Math.round((p.x - G.rx) / G.ru * 10) / 10, 1, 10)); else if (type === "drag"){ var x = (p.x - G.ox) / G.U, y = (G.yG - p.y) / G.U; if (drag === "F"){ var g = geo(); al.set(D.clamp(Math.round(Math.hypot(x - g.cx, y - g.h) * 10) / 10, 1, 10)); } else { As.set(D.clamp(Math.round(Math.atan2(y, x) / RD), 20, 150)); bs.set(D.clamp(Math.round(Math.hypot(x, y) * 2) / 2, 3, 8)); } } a = +al.value; }
      if (type === "up"){ drag = null; G.gel = 0; } });
    /* béquille télescopique de C vers un point F */
    function bequille(ctx, C, F, mob, pose, dk){ var L = Math.hypot(F[0] - C[0], F[1] - C[1]), u = Math.min(1, 78 / L), m = [D.lerp(C[0], F[0], u), D.lerp(C[1], F[1], u)], n = [-(F[1] - C[1]) / L, (F[0] - C[0]) / L], w = mob ? 9 : 11; D.raw(ctx, function(){ function tube(p, q, e, k0, k1){ D.line(ctx, [p, q], k0, e); D.line(ctx, [[p[0] - n[0] * e * 0.2, p[1] - n[1] * e * 0.2], [q[0] - n[0] * e * 0.2, q[1] - n[1] * e * 0.2]], k1, e * 0.3); } tube(C, F, w * 0.6, dk ? "#8fb6e8" : "#5b93cf", dk ? "#d5e6fb" : "#b9d6f2"); tube(C, m, w, dk ? "#4f8fdb" : BL, dk ? "#a9cdf7" : "#6fa8de");
        if (pose){ ctx.fillStyle = dk ? "#4f8fdb" : "#164f8c"; D.rr(ctx, F[0] - 13, F[1] - 5, 26, 6, 2); ctx.fill(); } D.disc(ctx, F[0], F[1] - (pose ? 4 : 0), w * 0.56, dk ? "#4f8fdb" : "#164f8c"); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, hd = D.titre(t, TI), mob = W < 420, dk = D.dk(ctx), g = geo(), nb = g.L.length, obt = g.A >= Math.PI / 2 - 1e-9, eq = nb === 1 && g.L[0][1] === 0, n2 = function(v){ return D.nz(v, 2); };
      var nbm = ["Aucune place", "Une seule place", "Deux places"][nb]; if (on) D.head(ctx, W, hd[1], hd[2], null, D.u(t, hd[0], hd[0] + 0.3)); else D.head(ctx, W, [[D.nz(a, 1) + " m : "], [nbm.toLowerCase(), nb ? BL : D.RED]], obt ? (nb ? ["la béquille est plus longue que le panneau : un triangle", "plus longue que le panneau : un triangle"] : a >= g.h ? ["le pied tomberait de l'autre côté de A : ce n'est plus l'angle A", "le pied tomberait de l'autre côté de A"] : ["trop courte : elle ne touche pas le sol"]) : eq ? ["pile la hauteur du sommet : triangle rectangle"] : !nb ? ["il faut au moins h" + D.sg(g.h, 2) + n2(g.h) + " m"] : nb === 2 ? ["plus que la hauteur, moins que le panneau : deux triangles", "deux triangles différents"] : ["aussi longue que le panneau ou plus : à droite seulement", "à droite seulement"]);
      /* cadre de la scène : l'échelle suit les points extrêmes */
      var y0 = 92, yG = mob ? 312 : 342, ys = yG + 30, xr = g.cx + Math.sqrt(Math.max(0, a * a - g.h * g.h)), xa = Math.min(-0.75, g.cx - 0.8, g.cx - (obt && !nb ? 2.2 : 0.55 * Math.min(a, g.h))), xb = Math.max(on ? 7.35 : 0, xr + 0.75, g.cx + (nb || obt ? 1.3 : 3.1), 1.3), U = Math.min((W - 44) / (xb - xa), (yG - y0 - 44) / g.h); if (drag && G.gel) U = G.gel; var ox = drag && G.gel ? G.ox : W / 2 - (xa + xb) / 2 * U, X = function(x){ return ox + x * U; }, Y = function(y){ return yG - y * U; }, C = [X(g.cx), Y(g.h)], A = [X(0), yG]; G.U = U; G.ox = ox; G.yG = yG; G.C = C;
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "transparent" : "rgba(15,27,45,.12)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; D.rr(ctx, 10, y0, W - 20, ys - y0, 12); ctx.fillStyle = D.lin(ctx, 0, y0, 0, yG, dk ? [[0, "#13243d"], [1, "#1b3350"]] : [[0, "#dcebf8"], [1, "#f6fafd"]]); ctx.fill(); ctx.restore(); ctx.save(); D.rr(ctx, 10, y0, W - 20, ys - y0, 12); ctx.clip();
        /* soleil, sol */
        var sg = obt ? -1 : 1, nX = -Math.sin(g.A) * sg, nY = -Math.cos(g.A) * sg, pm = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], sy = y0 + 36, sx = D.clamp(pm[0] + nX * (pm[1] - sy) / Math.max(0.2, -nY), 48, W - 48), jr = dk ? "rgba(255,214,110,.55)" : "rgba(236,160,20,.75)"; for (var j = 1; j < 9; j++){ if (Math.abs(j - 4.5) < 1.6 || (j < 4 && j > 1 && g.b * U < 235)) continue; var f0 = j / 9, q0 = [D.lerp(A[0], C[0], f0), D.lerp(A[1], C[1], f0)], ph = (T0 * 0.5 + j * 0.37) % 1, lo = 74, a0 = 20 + lo * (1 - ph) * 0.35; D.arrow(ctx, q0[0] + nX * (a0 + 34), q0[1] + nY * (a0 + 34), q0[0] + nX * a0, q0[1] + nY * a0, jr, 1.8, 7); } D.disc(ctx, sx, sy, 27, dk ? "rgba(255,214,110,.16)" : "rgba(255,205,80,.30)"); D.disc(ctx, sx, sy, 17, dk ? "#e9c463" : "#fbc83f"); ctx.fillStyle = dk ? "#3b5a3d" : "#a5c98b"; ctx.fillRect(10, yG, W - 20, 9); ctx.fillStyle = dk ? "#3b3227" : "#cdb596"; ctx.fillRect(10, yG + 9, W - 20, 30); });
      /* arc de compas : tous les points à la distance a de C */
      if (!on || t > 2.6){ ctx.save(); ctx.globalAlpha = on ? D.u(t, 2.6, 3) : 1; D.raw(ctx, function(){ ctx.strokeStyle = D.nt(ctx, BL); ctx.globalAlpha *= 0.7; ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(C[0], C[1], a * U, 0.02 * Math.PI, 0.98 * Math.PI); ctx.stroke(); }); ctx.restore(); }
      /* triangles possibles */
      g.L.forEach(function(z){ ctx.fillStyle = D.rgba(BL, z[1] < 0 ? 0.20 : 0.10); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(C[0], C[1]); ctx.lineTo(X(z[0]), yG); ctx.closePath(); ctx.fill(); });
      /* hauteur */
      var vh = on ? D.u(t, 3, 3.4) * (1 - D.u(t, 17.2, 17.6)) : 1; if (vh > 0 && !eq){ ctx.save(); ctx.globalAlpha = vh; D.line(ctx, [C, [C[0], yG]], VE, 1.8, [5, 4]); var th = "h" + D.sg(g.h, 2) + n2(g.h) + " m", wh = D.tw(ctx, th, 15, 800), hl = nb > 0 || obt || a >= g.h, hx = hl ? C[0] : obt ? Math.max(24 + wh, C[0] - 20 - 0.62 * Math.min(a, 2) * U) : Math.min(W - 30 - wh, C[0] + 24 + 0.24 * a * U + D.tw(ctx, "a = 2,2 m", 17, 800)), hv = !hl || obt || Math.abs(xr - g.cx) * U * 0.84 > wh + 22; if (!hl){ D.arrow(ctx, hx, (C[1] + yG) / 2, hx, C[1], VE, 2, 8); D.arrow(ctx, hx, (C[1] + yG) / 2, hx, yG, VE, 2, 8); } if (hv) D.T(ctx, th, hx + (obt ? -8 : 8), yG - 20, {s:15, w:800, c:VE, a:obt ? "right" : "left", halo:dk ? "#1b3350" : "#eef5fb"}); ctx.restore(); }
      /* béquille(s) */
      G.F = []; if (nb){ g.L.forEach(function(z){ ctx.save(); if (z[1] < 0) ctx.globalAlpha = D.clamp(z[0] / 0.35, 0, 1); var F = [X(z[0]), yG]; bequille(ctx, C, F, mob, 1, dk); ctx.restore(); G.F.push(F); }); }
      else { var amp = 0.5 * D.clamp(Math.abs(g.h - a) / 0.45, 0, 1), f = obt && a >= g.h ? Math.acos(D.clamp(g.h / a, -1, 1)) : amp * Math.sin((on ? t : T0) * 2 * Math.PI * 9 / 25); var F0 = [C[0] + a * U * Math.sin(f) , C[1] + a * U * Math.cos(f)]; ctx.save(); if (obt && a >= g.h) ctx.globalAlpha = 0.5; bequille(ctx, C, F0, mob, obt && a >= g.h ? 1 : 0, dk); ctx.restore(); G.F.push(F0); }
      /* panneau vu par la tranche */
      D.raw(ctx, function(){ var L = Math.hypot(C[0] - A[0], C[1] - A[1]), i, e = mob ? 11 : 14; ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(Math.atan2(C[1] - A[1], C[0] - A[0])); var s = obt ? 1 : -1; D.rr(ctx, -4, -e / 2, L + 12, e, 3); ctx.fillStyle = D.lin(ctx, 0, -e / 2, 0, e / 2, dk ? [[0, "#c9d6e6"], [1, "#7f92ab"]] : [[0, "#eef2f7"], [1, "#9aabc0"]]); ctx.fill(); ctx.strokeStyle = dk ? "#5d7390" : "#7d8fa6"; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = D.lin(ctx, 0, 0, L, 0, [[0, "#173a6d"], [0.5, "#2b5b9c"], [1, "#173a6d"]]); ctx.fillRect(0, s < 0 ? -e / 2 - 4 : e / 2 - 3, L + 4, 7); ctx.fillStyle = "rgba(255,255,255,.55)"; for (i = 1; i < g.b * 2; i++) ctx.fillRect(i * U / 2, s < 0 ? -e / 2 - 4 : e / 2 - 3, 1.2, 7); ctx.restore();
        ctx.fillStyle = dk ? "#8a99ad" : "#8c9aac"; ctx.beginPath(); ctx.moveTo(A[0] - 17, yG + 1); ctx.lineTo(A[0] - 9, yG - 14); ctx.lineTo(A[0] + 9, yG - 14); ctx.lineTo(A[0] + 17, yG + 1); ctx.closePath(); ctx.fill(); D.disc(ctx, A[0], A[1] - 7, 5, "#ffffff"); D.disc(ctx, A[0], A[1] - 7, 2.6, "#33475f"); });
      /* angle A */
      var ra = mob ? 44 : 56; D.raw(ctx, function(){ ctx.strokeStyle = D.nt(ctx, D.ORANGE); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(A[0], A[1], ra, 0, -g.A, true); ctx.stroke(); }); var Cb = {halo:dk ? "#1b3350" : "#eef5fb"}, tl = function(s, x, y, col, an){ D.T(ctx, s, x, y, {s:mob ? 15 : 17, w:800, c:col, a:an || "center", halo:Cb.halo}); }; tl(D.nz(+As.value, 0) + "°", A[0] + Math.cos(g.A / 2) * (ra + 22), yG - Math.max(13, Math.sin(g.A / 2) * (ra + 17)), OR);
      var nx = Math.sin(g.A), ny = Math.cos(g.A), bg = nb && -g.cx * 0.7 * U > 80, lb = D.tw(ctx, "b = " + D.nz(g.b, 1) + " m", mob ? 15 : 17, 800); tl("b = " + D.nz(g.b, 1) + " m", obt ? (bg ? D.lerp(A[0], C[0], 0.3) - 16 : Math.max((A[0] + C[0]) / 2 + nx * 26, nb ? 0 : C[0] + 0.5 * a * U + 14)) : Math.max(20 + lb, (A[0] + C[0]) / 2 - nx * 30 - 6), obt && bg ? D.lerp(A[1], C[1], 0.3) : (A[1] + C[1]) / 2 - ny * 30, D.INK, obt && !bg ? "left" : "right");
      var fl = G.F[G.F.length - 1], ma = [(C[0] + fl[0]) / 2, (C[1] + fl[1]) / 2]; var wa = D.tw(ctx, "a = " + D.nz(a, 1) + " m", mob ? 15 : 17, 800); if (obt && !nb && C[0] - 14 - wa > 20) tl("a = " + D.nz(a, 1) + " m", C[0] - 14, ma[1], BL, "right"); else tl("a = " + D.nz(a, 1) + " m", D.clamp(ma[0] + 16, 20, W - (mob ? 92 : 104)), ma[1] - (nb ? 12 : -2), BL, "left");
      tl("C", C[0] + (obt ? -4 : 2), C[1] - 24, D.INK); D.raw(ctx, function(){ var o = {s:15, w:800, c:dk ? "#e9f0fa" : "#3a2b19"}; D.T(ctx, "A", A[0], yG + 20, o); g.L.forEach(function(z){ if (z[0] * U > 24) D.T(ctx, "B", X(z[0]), yG + 20, o); }); });
      if (!on){ D.dot(ctx, C[0], C[1], D.INK, 7); G.F.forEach(function(f){ D.dot(ctx, f[0], f[1] - (nb ? 4 : 0), BL, 7.5); }); var ff = G.F[G.F.length - 1]; if (!drag) D.appel(ctx, ff[0], ff[1] - 4, 9, BL, T0); } else if (nb) G.F.forEach(function(f){ D.disc(ctx, f[0], f[1] - 4, 4, "#ffffff"); });
      ctx.restore();
      /* carte : la règle des longueurs */
      var cy = ys + 12, ry = G.ry = cy + 60, rx = G.rx = 30, ru = G.ru = (W - 60) / 10, RX = function(v){ return rx + v * ru; }; D.card(ctx, 10, cy, W - 20, H - cy - 10); D.fit(ctx, ["longueur de la béquille (m) et nombre de places", "longueur (m) et nombre de places"], 24, cy + 16, W - 48, {s:14, w:700, c:D.MUT, a:"left"});
      var Z = obt ? [[0, g.b, D.RED, "aucune"], [g.b, 10, BL, "une"]] : [[0, Math.min(10, g.h), D.RED, "aucune"], [g.h, g.b, VE, "deux"], [g.b, 10, BL, "une"]], vu = [!on || t >= 3, !on || t >= 12.1, !on || t >= 18.9]; if (obt) vu[1] = true;
      Z.forEach(function(z, i){ var u = RX(z[0]), v = RX(Math.min(10, z[1])); if (v - u < 1) return; D.raw(ctx, function(){ ctx.fillStyle = vu[i] ? D.rgba(D.nt(ctx, z[2]), dk ? 0.34 : 0.22) : dk ? "#24344d" : "#e9edf2"; ctx.fillRect(u, ry - 13, v - u, 26); }); var tx = vu[i] ? z[3] : "?"; if (v - u > D.tw(ctx, tx, 14, 800) + 4) D.T(ctx, tx, (u + v) / 2, ry, {s:14, w:800, c:vu[i] ? z[2] : D.MUT}); });
      [0, 2, 4, 6, 8, 10].forEach(function(v){ D.T(ctx, String(v), RX(v), ry + 24, {s:12.5, w:600, c:D.MUT}); }); (obt ? [g.b] : [g.h, g.b]).forEach(function(v, i){ if ((!on || t >= (i ? 18.9 : 7.5)) && v < 10) D.line(ctx, [[RX(v), ry - 15], [RX(v), ry + 15]], D.INK, 2); });
      D.raw(ctx, function(){ var x = RX(a), z = ry - 23; ctx.fillStyle = dk ? "#4f8fdb" : BL; ctx.beginPath(); ctx.moveTo(x, ry - 11); ctx.lineTo(x - 6.5, z + 3); ctx.lineTo(x + 6.5, z + 3); ctx.closePath(); ctx.fill(); D.disc(ctx, x, z, 8, dk ? "#4f8fdb" : BL); D.disc(ctx, x, z, 3, "#ffffff"); }); if (!on && !drag) D.appel(ctx, RX(a), ry - 23, 9, BL, T0);
      /* carte : le ou les triangles obtenus, mis à part */
      var ty = ry + 40, by = H - 42, cw = (W - 20) / (nb === 2 ? 2 : 1), vr = !on || (t >= 7.5 && t < 10.5) || t >= 12.1; D.line(ctx, [[24, ty - 6], [W - 24, ty - 6]], dk ? "#2b3d59" : "#e3e8ee", 1);
      if (!nb || !vr) D.T(ctx, !vr ? (t < 3 ? "?" : nb ? "…" : "aucun triangle") : "aucun triangle", W / 2, (ty + H - 12) / 2, {s:vr || (t >= 3 && !nb) ? 17 : 24, w:800, c:!vr && t < 3 || nb ? D.MUT : D.RED});
      else { var q = Math.min((by - ty - 22) / g.h, (cw - 48) / (Math.max(xr, g.cx, 0) - Math.min(0, g.cx))); g.L.forEach(function(z, i){ var w0 = Math.min(0, g.cx), w1 = Math.max(z[0], g.cx, 0), mx = 10 + cw * (i + 0.5), px = function(x){ return mx + (x - (w0 + w1) / 2) * q; }, p = [px(0), by - 8], r = [px(g.cx), by - 8 - g.h * q], s = [px(z[0]), by - 8], an = angB(z[0], g), ai = Math.PI - an; an = ai; ctx.fillStyle = D.rgba(BL, 0.14); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(r[0], r[1]); ctx.lineTo(s[0], s[1]); ctx.closePath(); ctx.fill(); D.line(ctx, [s, p], D.INK, 2); D.line(ctx, [p, r], D.INK, 2.6); D.line(ctx, [r, s], BL, 3.2);
          D.raw(ctx, function(){ ctx.strokeStyle = D.nt(ctx, D.ORANGE); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p[0], p[1], 15, 0, -g.A, true); ctx.stroke(); ctx.strokeStyle = D.nt(ctx, BL); ctx.beginPath(); ctx.arc(s[0], s[1], 12, -Math.PI, -Math.PI + an); ctx.stroke(); });
          var bd = an / RD, at = "angle B" + D.sg(bd, 1) + D.nz(bd, 1) + "°"; D.fit(ctx, [at + " ; AB" + D.sg(z[0], 2) + n2(z[0]) + " m", at], mx, by + 14, cw - 14, {s:mob ? 14 : 15, w:800, c:BL}); }); }
      V.end();
      var Bs = g.L.map(function(z){ var v = (Math.PI - angB(z[0], g)) / RD; return (Math.abs(v - Math.round(v * 10) / 10) < 1e-9 ? "" : "≈ ") + D.nz(v, 1) + "°"; }), m = on && !vr; ro.set(0, on && t < 3 ? "?" : D.nz(g.h, 3) + " m"); ro.set(1, m && t < 3 ? "?" : String(nb)); ro.set(2, m ? (nb ? "?" : "aucun") : Bs.length ? Bs.join(" ou ") : "aucun");
      nt(on && t < 3 ? "La béquille est accrochée au sommet C du panneau ; son pied doit toucher le sol." : obt ? (nb ? "A est obtus ou droit et a > b : un seul triangle." : "A est obtus ou droit et a ≤ b : aucun triangle, car le plus grand côté fait toujours face au plus grand angle.") : eq ? "a = h : un seul triangle, rectangle en B. Le cercle de centre C touche le sol en un seul point." : !nb ? "a < h : le cercle de centre C et de rayon a ne touche pas le sol." : nb === 2 ? "h < a < b : le cercle coupe le sol en deux points. Les deux angles B s'ajoutent pour faire 180°." : "a ≥ b : à gauche, le pied tomberait en A ou derrière A ; il reste un seul triangle.", nb ? "" : "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c07-cas-ambigu> */

/* ---------- triangulation ---------- */
/* <v8 m4-c07-triangulation> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : deux théodolites sur une rive, l'arbre sur l'autre ; une couleur par paire angle + côté opposé (loi des sinus) */
var Q = D.Q, H = 620, BL = "#1f5fbf", OR = "#c2570a", VE = "#1f7a4d", RO = "#c8372d", R2 = Math.PI / 180;
SFA.sim({
  id:"m4-c07-triangulation", ch:"c07", tag:"Topographie",
  titre:"Mesurer une distance inaccessible",
  resume:"Un arbre est de l'autre côté de la rivière : une longueur sur ta rive et deux angles suffisent pour calculer sa distance.",
  but:"Glisse l'arbre sur l'autre rive, ou les deux théodolites A et B le long de la berge. Les angles α et β se mesurent depuis ta rive ; la loi des sinus calcule AT et BT. Glisse la maquette pour la tourner. Ajoute ensuite une erreur de visée sur α : la croix rouge montre où tu crois que l'arbre se trouve.",
  aRetenir:"Dans le triangle ABT, le troisième angle vaut γ = 180° − α − β. Loi des sinus : AB / sin γ = AT / sin β = BT / sin α (chaque côté avec l'angle opposé). Donc AT = AB × sin β / sin γ. Seule la base AB se mesure au mètre ; le reste vient des angles.",
  piege:"Une petite erreur d'angle peut donner une grosse erreur de distance, surtout quand γ est petit (arbre loin et base courte). Une base trop courte est un mauvais choix.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.5, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), F = D.fx;
    var d = k.slider("Base AB", 40, 200, 10, 100, "m", stop), er = k.slider("Erreur de visée sur α", -3, 3, 0.5, 0, "°", stop), T = {x:25, y:90};
    k.button("Essayer une base trop courte", function(){ stop(); d.set(40); er.set(1); T = {x:25, y:115}; });
    var demo = D.demo(k, function(){ orb.remet(); drive(0); }), ro = k.readouts(["α (en A) ; β (en B)", "γ = 180° − α − β", "AT calculé", "BT calculé", "AT réel", "Erreur sur AT"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function drive(){ d.set(100); er.set(0); T = {x:25, y:90}; }
    /* vrai pendant la démo dès que l'étape est faite : tm = ruban, ta et tb = visées, tg = troisième angle, tr = résultat */
    var tm = [3.3, 5.0], ta = [5.9, 7.3], tb = [8.2, 9.6], tg = 10.6, tr = 13.4;
    var TI = [[0, "Mesurer sans traverser ?", ""], [3.1, "On mesure AB sur notre rive", ""], [5.7, "Depuis A, on vise l'arbre", ""], [8, "Depuis B, on le vise aussi", ""],
      [10.6, [["Troisième angle : "], ["55,3°", VE]], "180° − 50,2° − 74,5°"], [13.4, [["L'arbre est à "], ["117,2 m de A", BL]], "loi des sinus : 100 × sin 74,5° ÷ sin 55,3°"], [18.6, [["Oui : ", VE], ["un côté et deux angles"]], "personne n'a traversé la rivière"]];
    /* monde : 1 unité = 100 m ; x le long de la rive, y vers l'autre rive */
    var a1 = 1.06, b1 = 0.73, BX = 0.565, K = 0.01; function wa(x){ return x * K; } function wb(y){ return BX - y * K; }
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 30; (G.h || []).forEach(function(h){ var e = Math.hypot(p.x - h[1], p.y - h[2]); if (e < bd){ bd = e; best = h[0]; } });
      if (orb.geste(type, p, !!best || !!drag || p.y > 408)) return; if (type === "move"){ c.cv.style.cursor = best ? "pointer" : p.y < 408 ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if (drag && type === "drag" && G.Y){ var w = G.Y.inv(p.x, p.y, 0), x = w[0] / K, y = (BX - w[1]) / K; if (drag === "T"){ T = {x:D.clamp(Math.round(x / 5) * 5, -95, 95), y:D.clamp(Math.round(y / 5) * 5, 40, 115)}; } else d.set(D.clamp(Math.round(Math.abs(x) * 2 / 10) * 10, 40, 200)); }
      if (type === "up") drag = null; });
    /* théodolite : trépied, embase, lunette qui vise dans la direction (ux, uy) du sol */
    function theo(x, Y, a, b, ux, uy, col){ var h = 0.28, n = Y.n, j = n ? "#b9a24a" : "#e8b93a"; Y.ombre(x, a, b, 0.09, 0.22); [0.4, 2.5, 4.6].forEach(function(g){ Y.tige(x, [a + 0.085 * Math.cos(g), b + 0.085 * Math.sin(g), 0], [a, b, h - 0.03], 0.018, n ? "#8a7a52" : "#c79a5b"); }); Y.cyl(x, a, b, h - 0.035, 0.036, 0.03, n ? "#33415a" : "#3a475c"); Y.cyl(x, a, b, h - 0.005, 0.028, 0.05, j); Y.tige(x, [a - ux * 0.055, b - uy * 0.055, h + 0.07], [a + ux * 0.085, b + uy * 0.085, h + 0.07], 0.046, n ? "#4a5d7c" : "#55657f"); Y.tige(x, [a + ux * 0.07, b + uy * 0.07, h + 0.07], [a + ux * 0.095, b + uy * 0.095, h + 0.07], 0.054, col); }
    function secteur(x, Y, a, b, r, g0, g1, col){ var L = [[a, b, 0]], i; for (i = 0; i <= 18; i++){ var g = g0 + (g1 - g0) * i / 18; L.push([a + r * Math.cos(g), b - r * Math.sin(g), 0]); } Y.poly(x, L, col, 0.3); D.line(x, L.slice(1).map(function(p){ return Y.I(p[0], p[1], 0); }), col, 2.6); }
    function trait(x, Y, p, q, col, w, dash){ D.line(x, [Y.I(p[0], p[1], 0), Y.I(q[0], q[1], 0)], col, w, dash); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), dv = +d.value, e = +er.value, xA = -dv / 2, xB = dv / 2;
      var al = Math.atan2(T.y, T.x - xA) / R2, be = 180 - Math.atan2(T.y, T.x - xB) / R2, am = al + e, gm = 180 - am - be, vrai = Math.hypot(T.x - xA, T.y), ok = gm > 0.05 && am > 0.05, at = ok ? dv * Math.sin(be * R2) / Math.sin(gm * R2) : 0, bt = ok ? dv * Math.sin(am * R2) / Math.sin(gm * R2) : 0, faux = Math.abs(e) > 1e-9;
      var uM = on ? D.ease(D.u(t, tm[0], tm[1])) : 1, uA = on ? D.ease(D.u(t, ta[0], ta[1])) : 1, uB = on ? D.ease(D.u(t, tb[0], tb[1])) : 1, kM = !on || t >= tm[1], kA = !on || t >= ta[1], kB = !on || t >= tb[1], kG = !on || t >= tg, kR = !on || t >= tr;
      Q.fond(ctx, c.W, c.H); var A1 = function(v){ return F(v, 1); };
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (!ok) Q.head(ctx, W, [["Mesure ", 0], ["impossible", RO]], "avec cette erreur, les deux visées ne se croisent plus");
      else if (faux) Q.head(ctx, W, [["Calculé : "], [A1(at) + " m", RO]], [A1(Math.abs(at - vrai)) + " m d'écart pour " + D.nz(Math.abs(e), 1) + "° d'erreur : l'arbre est à " + A1(vrai) + " m", A1(Math.abs(at - vrai)) + " m d'écart ; l'arbre est à " + A1(vrai) + " m"]);
      else Q.head(ctx, W, [["L'arbre est à "], [A1(at) + " m de A", BL]], [dv + " × sin " + A1(be) + "° ÷ sin " + A1(gm) + "°"]);
      var SS = Math.min(W / 3.16, 168), CY = mob ? 246 : 252, L = [[-a1, -b1, 0], [a1, -b1, 0], [a1, b1, -0.15], [-a1, b1, -0.15], [wa(T.x), wb(T.y), 0.56]], Y = G.Y = Q.cadre(SS, W * 0.5, CY, dk, orb, L, W, 84, 404), I3 = Y.I, pA = [wa(xA), wb(0)], pB = [wa(xB), wb(0)], pT = [wa(T.x), wb(T.y)], r0 = wb(6), r1 = wb(31);
      var gA = on ? al * uA : am, gB = on ? be * uB : be, uax = Math.cos(gA * R2), uay = -Math.sin(gA * R2), ubx = -Math.cos(gB * R2), uby = -Math.sin(gB * R2);
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d", function(x){ var B = Y.boite; Y.socle(x, -a1, a1, -b1, b1, {sol:"herbe", ep:0.15, pas:0.21}); var ter = dk ? "#4b3b28" : "#b58a5a", eau = dk ? "#1f5b86" : "#58b2e2", zE = -0.045;
          /* rivière en creux : eau, berge du fond, tranche visible sur le côté */
          Y.poly(x, [[a1 + 0.05, r1, -0.15], [a1 + 0.05, r0, -0.15], [a1 + 0.05, r0, zE], [a1 + 0.05, r1, zE]], dk ? "#17456a" : "#3f97cc"); Y.poly(x, [[a1 + 0.05, r1, zE], [a1 + 0.05, r0, zE], [a1 + 0.05, r0, 0.002], [a1 + 0.05, r1, 0.002]], dk ? "#0c1830" : "#c4dcf2");
          x.save(); x.beginPath(); [[-a1, r1], [a1 + 0.05, r1], [a1 + 0.05, r0], [-a1, r0]].forEach(function(p, i){ var q = I3(p[0], p[1], 0); x[i ? "lineTo" : "moveTo"](q[0], q[1]); }); x.closePath(); x.clip(); Y.poly(x, [[-a1 - 0.1, r1, zE], [a1 + 0.05, r1, zE], [a1 + 0.05, r0 + 0.1, zE], [-a1 - 0.1, r0 + 0.1, zE]], eau); Y.poly(x, [[-a1, r1, 0], [a1 + 0.05, r1, 0], [a1 + 0.05, r1, zE], [-a1, r1, zE]], ter); x.restore();
          [[r1 - 0.022, r1], [r0, r0 + 0.022]].forEach(function(z){ Y.poly(x, [[-a1, z[0], 0], [a1, z[0], 0], [a1, z[1], 0], [-a1, z[1], 0]], dk ? "#5d5236" : "#e3d2a0"); }); });
        /* reflets qui descendent le courant */
        ctx.save(); ctx.beginPath(); [[-a1, r1], [a1, r1], [a1, r0], [-a1, r0]].forEach(function(p, i){ var q = I3(p[0], p[1], -0.03); ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.clip(); for (var i = 0; i < 16; i++){ var u = ((i * 0.618 + T0 * (0.035 + 0.01 * (i % 3))) % 1), bb = D.lerp(r1 + 0.05, r0 - 0.02, (i * 0.37) % 1), aa = -a1 - 0.15 + u * (2 * a1 + 0.3), l = 0.10 + 0.05 * (i % 3); D.line(ctx, [I3(aa, bb, -0.045), I3(aa + l, bb, -0.045)], "rgba(255,255,255," + (dk ? 0.28 : 0.62) + ")", 2); } ctx.restore();
        /* triangle au sol */
        if (kB && ok && !faux) Y.poly(ctx, [[pA[0], pA[1], 0], [pB[0], pB[1], 0], [pT[0], pT[1], 0]], dk ? "#dbe8ff" : "#ffffff", 0.34);
        if (uA > 0.01) secteur(ctx, Y, pA[0], pA[1], 0.24, 0, gA * R2, dk ? "#ffa25c" : OR); if (uB > 0.01) secteur(ctx, Y, pB[0], pB[1], 0.24, Math.PI, Math.PI - gB * R2, dk ? "#7db2ff" : BL);
        if (kG && ok && !faux) secteur(ctx, Y, pT[0], pT[1], 0.24, -Math.PI + al * R2, -be * R2, dk ? "#5fd39a" : VE);
        if (uM > 0.01) trait(ctx, Y, pA, [D.lerp(pA[0], pB[0], uM), pA[1]], dk ? "#5fd39a" : VE, 5);
        var La = vrai * K, Lb = Math.hypot(T.x - xB, T.y) * K; if (uA > 0.01) trait(ctx, Y, pA, kA && !faux ? pT : [pA[0] + uax * La, pA[1] + uay * La], dk ? "#7db2ff" : BL, kA ? 3.2 : 2.2, kA && !faux ? null : [7, 5]); if (uB > 0.01) trait(ctx, Y, pB, kB ? pT : [pB[0] + ubx * Lb, pB[1] + uby * Lb], dk ? "#ffa25c" : OR, kB ? 3.2 : 2.2, kB ? null : [7, 5]);
        /* arbre estimé quand la visée est fausse */
        var ex = ok ? xA + at * Math.cos(am * R2) : 0, ey = ok ? at * Math.sin(am * R2) : 0, dans = ok && Math.abs(wa(ex)) < a1 && wb(ey) > -b1; if (faux && dans){ trait(ctx, Y, pT, [wa(ex), wb(ey)], RO, 2, [4, 4]); [[1, 1], [1, -1]].forEach(function(s){ trait(ctx, Y, [wa(ex) - 0.045 * s[0], wb(ey) - 0.045 * s[1]], [wa(ex) + 0.045 * s[0], wb(ey) + 0.045 * s[1]], RO, 4); }); }
        var deco = [[-0.96, -0.62, 0.20], [-0.62, -0.66, 0.15], [0.94, -0.64, 0.19], [-0.98, 0.66, 0.14]];
        Y.trie(ctx, deco.map(function(z){ return [z[0], z[1], function(){ Y.arbre(ctx, z[0], z[1], z[2], T0); }]; }).concat([[pA[0], pA[1], function(){ theo(ctx, Y, pA[0], pA[1], uax, uay, OR); }], [pB[0], pB[1], function(){ theo(ctx, Y, pB[0], pB[1], ubx, uby, BL); }], [pT[0], pT[1], function(){ Y.arbre(ctx, pT[0], pT[1], 0.50, T0); }]]));
      });
      var sA = I3(pA[0], pA[1], 0), sB = I3(pB[0], pB[1], 0), sT = I3(pT[0], pT[1], 0), cr = I3(pT[0], pT[1], 0.44), fs = mob ? 14 : 15.5; G.h = [["T", sT[0], sT[1]], ["T", cr[0], cr[1]], ["A", sA[0], sA[1] - 14], ["B", sB[0], sB[1] - 14]];
      if (!on) D.appel(ctx, sT[0], sT[1], 9, VE, T0); if (!on) [sA, sB].forEach(function(z){ D.appel(ctx, z[0], z[1], 9, VE, T0); });
      /* étiquettes */
      var tA = I3(pA[0], pA[1], 0.38), mi = I3((pA[0] + pB[0]) / 2, pA[1], 0), q; 
      Q.tag(ctx, tA[0] - (mob ? 4 : 12), Math.max(kA ? 110 : 100, tA[1] - (kA ? 40 : 30)), kA ? [["A", 0, fs], ["α = " + A1(am) + "°", OR, fs]] : [["A", 0, fs]], tA[0], tA[1] - 6, W);
      q = I3(pB[0], pB[1], 0); Q.tag(ctx, q[0] + (mob ? 42 : 52), Math.min(q[1] + (mob ? 38 : 46), 384), kB ? [["B", 0, fs], ["β = " + A1(be) + "°", BL, fs]] : [["B", 0, fs]], q[0] + 3, q[1] + 5, W);
      if (uM > 0.01) Q.tag(ctx, mi[0] - (mob ? 46 : 62), mi[1] + (mob ? 40 : 48), [["AB = " + (kM ? dv + " m" : "?"), VE, fs]], mi[0], mi[1] + 2, W);
      var tt = I3(pT[0], pT[1], 0.58), ty = Math.max(tt[1] - 30, 104), g = kG && ok ? ["γ = " + A1(gm) + "°", VE, fs] : null; Q.tag(ctx, tt[0] + (mob ? 30 : 46), ty, [kR && ok ? ["AT ≈ " + A1(at) + " m", faux ? RO : BL, fs + 1] : ["T : l'arbre", 0, fs]].concat(g ? [g] : []), tt[0], tt[1] + 8, W);
      if (!SFA.studio) orb.conseil(ctx, 92, 398, T0);
      /* carte : loi des sinus, lettres puis nombres */
      var x0 = 14, y0 = 416, w0 = W - 28, mx = W / 2, cs = [x0 + w0 * 0.18, mx, x0 + w0 * 0.82], Z = [["AB", "sin γ", VE, kM ? dv + "" : "?", kG && ok ? "sin " + A1(gm) + "°" : "sin ?", "base et γ"], ["AT", "sin β", BL, kR && ok ? A1(at) : "?", kB ? "sin " + A1(be) + "°" : "sin ?", "AT et β"], ["BT", "sin α", OR, kR && ok ? A1(bt) : "?", kA ? "sin " + A1(am) + "°" : "sin ?", "BT et α"]]; Q.carte(ctx, x0, y0, w0, H - y0 - 14);
      D.T(ctx, mob ? "loi des sinus : un côté, l'angle opposé" : "loi des sinus : chaque côté avec l'angle opposé", mx, y0 + 18, {s:14, w:700, c:D.MUT}); Z.forEach(function(z, i){ var s = mob ? 18 : 21; D.eq(ctx, [{f:[[[z[0], z[2]]], [[z[1], z[2]]]], c:z[2]}], cs[i], y0 + 62, {s:s, a:"center"}); D.eq(ctx, [{f:[[[z[3], z[2]]], [[z[4], z[2]]]], c:z[2]}], cs[i], y0 + 127, {s:s - 1, a:"center"}); if (i < 2){ D.T(ctx, "=", (cs[i] + cs[i + 1]) / 2, y0 + 62, {s:20, w:800}); D.T(ctx, kR && ok ? "≈" : "=", (cs[i] + cs[i + 1]) / 2, y0 + 127, {s:20, w:800}); } });
      D.raw(ctx, function(){ D.line(ctx, [[x0 + 18, y0 + 94.5], [x0 + w0 - 18, y0 + 94.5]], dk ? "rgba(150,180,230,.22)" : "rgba(19,35,58,.10)", 1); });
      D.T(ctx, !kR ? "longueurs en mètres" : ok ? "AT ≈ " + A1(at) + " m     BT ≈ " + A1(bt) + " m" : "γ doit être positif", mx, y0 + 172, {s:kR ? (mob ? 16 : 17.5) : 14, w:kR ? 800 : 700, c:kR ? (ok ? (faux ? RO : D.INK) : RO) : D.MUT});
      V.end();
      ro.set(0, (kA ? A1(am) + "°" : "?") + " ; " + (kB ? A1(be) + "°" : "?")); ro.set(1, !kG ? "?" : ok ? A1(gm) + "°" : "—"); ro.set(2, !kR ? "?" : ok ? A1(at) + " m" : "—"); ro.set(3, !kR ? "?" : ok ? A1(bt) + " m" : "—"); ro.set(4, kR ? A1(vrai) + " m" : "?"); ro.set(5, !kR ? "?" : ok ? F(at - vrai, 1) + " m (" + F(100 * (at - vrai) / vrai, 1) + " %)" : "—");
      nt(!kR ? "Même couleur pour un angle et le côté en face : vert pour AB et γ, bleu pour AT et β, orange pour BT et α." : !ok ? "Avec cette erreur, les deux visées ne se croisent plus : mesure impossible." : !faux ? "Sans erreur de visée, la loi des sinus redonne exactement la distance réelle AT." : gm < 25 ? "γ est petit : la mesure est très sensible à l'erreur de visée. Allonge la base AB." : "Une erreur de " + D.nz(Math.abs(e), 1) + "° sur α fausse AT de " + A1(Math.abs(at - vrai)) + " m.", !kR ? "" : !ok ? "bad" : !faux ? "ok" : "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c07-triangulation> */

/* ---------- forces concourantes ---------- */
/* <v8 m4-c07-forces> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : deux personnes tirent une caisse avec deux cordes ; les forces, le parallélogramme et la résultante sont peints au sol, R(φ) se trace dans la carte */
var Q = D.Q, H = 620, PI = Math.PI, RD = PI / 180, R2 = Math.SQRT1_2;
SFA.sim({
  id:"m4-c07-forces", ch:"c07", tag:"Manipuler",
  titre:"Deux forces, une résultante : tir à la corde",
  resume:"Deux personnes tirent la même caisse : plus leurs cordes s'écartent, plus la force totale diminue.",
  but:"Attrape une personne et écarte les deux cordes, ou tire sur la pointe d'une flèche pour changer une force. Glisse à côté pour tourner la maquette. Pour quel angle φ la résultante R est-elle maximale ? Minimale ? Nulle ?",
  aRetenir:"On additionne les forces comme des vecteurs : R est la diagonale du parallélogramme, R² = F₁² + F₂² + 2·F₁·F₂·cos φ. R est maximale (F₁ + F₂) pour φ = 0° et minimale (|F₁ − F₂|) pour φ = 180°. Pour φ = 90°, c'est Pythagore.",
  piege:"R n'est pas F₁ + F₂, sauf si les deux forces ont la même direction et le même sens (φ = 0°). On additionne des vecteurs, pas leurs valeurs.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 20, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), fi = 60;
    var f1 = k.slider("Force F₁", 50, 500, 10, 300, "N", stop), f2 = k.slider("Force F₂", 50, 500, 10, 400, "N", stop), ph = k.slider("Angle φ entre F₁ et F₂", 0, 180, 1, 60, "°", function(){ stop(); fi = +ph.value; });
    var demo = D.demo(k, function(){ f1.set(300); f2.set(400); orb.remet(); drive(0); }), ro = k.readouts(["R = √(F₁² + F₂² + 2F₁F₂cos φ)", "Angle de R avec F₁", "F₁ + F₂ (somme des valeurs)"]), nt = D.note(k);
    function stop(){ if (demo.on){ fi = Math.round(fi); ph.set(fi); } demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ fi = va(t, [[0.1, 0], [2.4, 60], [7, 60], [8.6, 90], [12.4, 90], [14.7, 0]]); ph.set(Math.round(fi)); }
    var B1 = "#1a5fa8", O2 = "#c65a0c", RG = "#c8372d", VE = "#0f7a5c";
    var TI = [[0, "300 N et 400 N : toujours 700 N ?"],
      [3.1, [["À 60° : "], ["608 N", RG]], ["les deux cordes ne tirent pas dans la même direction", "ils ne tirent pas dans la même direction"]],
      [6.9, "Ils s'écartent"],
      [8.7, [["À angle droit : "], ["500 N", RG]], ["Pythagore : 300² + 400² = 500²"]],
      [12.3, "Ils se rapprochent"],
      [14.8, [["700 N : "], ["seulement côte à côte", RG]], ["dès que les cordes s'écartent, la force totale diminue", "cordes écartées : la force totale diminue"]]];
    var E0 = -0.74, DP = 1.14;   /* anneau de la caisse ; distance des personnes */
    function Rf(A, B, d){ return Math.sqrt(Math.max(0, A * A + B * B + 2 * A * B * Math.cos(d * RD))); }
    c.pointer(function(type, q){ var p = V.pt(q), w = null, bd = 30, Y = G.Y; if (!Y) return; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; w = h[0]; } }); if (!w && p.y > G.cy + 8) w = "g"; if (orb.geste(type, p, !!w)) return;
      if (type === "move"){ c.cv.style.cursor = w === "g" ? "ew-resize" : "grab"; return; } if (type === "down" && w){ stop(); drag = w; G.gel = G.sc; }
      if (drag && type !== "up"){ if (drag === "g") ph.set(D.clamp(Math.round(G.A.ix(p.x)), 0, 180)); else if (type === "drag"){ var v = Y.inv(p.x, p.y + (drag[0] === "p" ? 0.2 * Y.vz : 0), 0), e = (v[0] - v[1]) * R2 - E0, n = (v[0] + v[1]) * R2, an = Math.atan2(drag[1] === "1" ? n : -n, e) / RD; if (an < -90) an = 180; ph.set(D.clamp(Math.round(2 * an), 0, 180)); if (drag[0] === "f") (drag[1] === "1" ? f1 : f2).set(D.clamp(Math.round(Math.hypot(e, n) / G.gel / 10) * 10, 50, 500)); } fi = +ph.value; }
      if (type === "up"){ drag = null; G.gel = 0; } });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, hd = D.titre(t, TI), dk = D.dk(ctx), F1 = +f1.value, F2 = +f2.value, p = fi * RD, Rx = (F1 + F2) * Math.cos(p / 2), Rn = (F1 - F2) * Math.sin(p / 2), R = Math.hypot(Rx, Rn), som = F1 + F2, rs = D.fx(R, 0), sR = D.sg(R, 0), vu = !on || t >= 3.05, fixe = !on || (t >= 3.05 && t < 6.9) || (t >= 8.65 && t < 12.35) || t >= 14.75;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, hd[1], hd[2], D.u(t, hd[0], hd[0] + 0.3)); else Q.head(ctx, W, [["À " + D.nz(fi, 0) + "° : "], ["R" + sR + rs + " N", RG]], fi === 0 ? ["même direction, même sens : les valeurs s'ajoutent", "même sens : les valeurs s'ajoutent"] : fi === 180 ? (F1 === F2 ? ["deux forces opposées de même valeur : elles s'annulent", "forces opposées : elles s'annulent"] : ["sens opposés : " + Math.max(F1, F2) + " − " + Math.min(F1, F2) + " = " + D.fx(R, 0) + " N"]) : fi === 90 ? ["angle droit : R² = " + F1 + "² + " + F2 + "²"] : ["moins que " + F1 + " + " + F2 + " = " + som + " N : des vecteurs, pas des nombres", "moins que " + F1 + " + " + F2 + " = " + som + " N"]);
      var B0 = 1.5, cy = G.cy = mob ? 398 : 440, pts = [], i; for (i = 0; i < 12; i++){ pts.push([B0 * Math.cos(i * PI / 6), B0 * Math.sin(i * PI / 6), -0.15]); pts.push([1.1 * Math.cos(i * PI / 6), 1.1 * Math.sin(i * PI / 6), 0.62]); }
      var SS = Math.min((W - 22) / 3.674, 126), Y = G.Y = Q.cadre(SS, W / 2, mob ? 262 : 286, dk, orb, pts, W, 82, cy - 4), sc = G.sc = drag && G.gel ? G.gel : 1.16 / som;
      function P(e, n, z){ return Y.I((e + n) * R2, (n - e) * R2, z || 0); } function AB(e, n){ return [(e + n) * R2, (n - e) * R2]; }
      function poly(x, L, col, al){ x.save(); if (al != null) x.globalAlpha *= al; x.beginPath(); L.forEach(function(v, j){ x[j ? "lineTo" : "moveTo"](v[0], v[1]); }); x.closePath(); x.fillStyle = col; x.fill(); x.restore(); }
      function bx(x, e, n, z, E, N, C, col){ var g = orb.a > 0 ? e + E : e; poly(x, [P(g, n, z), P(g, n + N, z), P(g, n + N, z + C), P(g, n, z + C)], D.shade(col, orb.a > 0 ? -0.28 : -0.16)); poly(x, [P(e, n + N, z), P(e + E, n + N, z), P(e + E, n + N, z + C), P(e, n + N, z + C)], D.shade(col, -0.08)); poly(x, [P(e, n, z + C), P(e + E, n, z + C), P(e + E, n + N, z + C), P(e, n + N, z + C)], D.shade(col, 0.2)); }
      function li(x, a, b, wd, col){ D.line(x, [a, b], col, Math.max(1, wd * Y.S)); }
      /* flèche peinte au sol : d = direction (radians, vers toi si > 0), décalage latéral o */
      function fleche(x, d, L, wd, col, o){ if (L < 0.02) return; var cs = Math.cos(d), sn = Math.sin(d), hL = Math.min(L * 0.5, wd * 3.1), hw = wd * 1.35, w = wd / 2, ce = E0 - sn * (o || 0), cn = cs * (o || 0), T = function(u, v){ return P(ce + u * cs - v * sn, cn + u * sn + v * cs, 0.004); }; var K = [T(0, -w), T(L - hL, -w), T(L - hL, -hw), T(L, 0), T(L - hL, hw), T(L - hL, w), T(0, w)]; poly(x, K.map(function(z){ return [z[0] + 1, z[1] + 2.5]; }), "#0c1c30", 0.22); poly(x, K, col); return T(L, 0); }
      var d1 = p / 2, d2 = -p / 2, of = 0.085 * (1 - D.clamp(fi / 26, 0, 1)), L1 = F1 * sc, L2 = F2 * sc, dR = Math.atan2(Rn, Rx), LR = R * sc, t1, t2, tR;
      var c1 = dk ? "#5b9be6" : B1, c2 = dk ? "#f0944a" : O2, cR = dk ? "#f0655a" : RG;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "s", function(x){ var o = Y.I(0, 0, 0), b = Y.I(0, 0, -0.14), rx = B0 * Y.rx, ry = B0 * Y.ry, j;
          x.save(); x.filter = "blur(14px)"; x.fillStyle = dk ? "rgba(0,8,20,.6)" : "rgba(28,66,110,.38)"; x.beginPath(); x.ellipse(b[0] + 8, b[1] + 15, rx, ry, 0, 0, 6.2832); x.fill(); x.restore();
          x.fillStyle = D.lin(x, o[0] - rx, 0, o[0] + rx, 0, dk ? [[0, "#1b3558"], [0.35, "#31598c"], [1, "#16294a"]] : [[0, "#2c5d96"], [0.32, "#5b94d0"], [0.62, "#3a72b0"], [1, "#24508a"]]); x.beginPath(); x.ellipse(b[0], b[1], rx, ry, 0, 0, PI); x.lineTo(o[0] - rx, o[1]); x.ellipse(o[0], o[1], rx, ry, 0, PI, 0, true); x.closePath(); x.fill();
          [[1, dk ? "#4d6a93" : "#f4f8fc"], [0.98, dk ? "#33475f" : "#dfe5ec"]].forEach(function(z){ x.beginPath(); x.ellipse(o[0], o[1], rx * z[0], ry * z[0], 0, 0, 6.2832); x.fillStyle = z[1]; x.fill(); });
          /* rapporteur peint au sol, centré sur l'anneau : un rayon tous les 15° */
          x.save(); x.beginPath(); x.ellipse(o[0], o[1], rx * 0.98, ry * 0.98, 0, 0, 6.2832); x.clip(); var tr = dk ? "#4a617f" : "#c3ccd8"; for (j = -6; j <= 6; j++){ var g = j * 15 * RD, f = j % 2 ? 0.93 : 0.30; D.line(x, [P(E0 + f * Math.cos(g), f * Math.sin(g)), P(E0 + 1.0 * Math.cos(g), 1.0 * Math.sin(g))], tr, j % 2 ? 1.1 : 1.3); } [0.93, 1.0].forEach(function(r){ var L = []; for (j = -90; j <= 90; j += 3) L.push(P(E0 + r * Math.cos(j * RD), r * Math.sin(j * RD))); D.line(x, L, tr, 1.3); }); x.restore(); });
        /* parallélogramme et flèches */
        var u1 = [E0 + L1 * Math.cos(d1), L1 * Math.sin(d1)], u2 = [E0 + L2 * Math.cos(d2), L2 * Math.sin(d2)], ur = [E0 + LR * Math.cos(dR), LR * Math.sin(dR)], av = on ? D.u(t, 2.5, 3) : 1;
        if (av > 0){ ctx.save(); ctx.globalAlpha = av; if (fi > 3 && fi < 177){ poly(ctx, [P(E0, 0), P(u1[0], u1[1]), P(ur[0], ur[1]), P(u2[0], u2[1])], dk ? "#f0655a" : "#e8796f", 0.16); D.line(ctx, [P(u1[0], u1[1]), P(ur[0], ur[1])], c2, 1.8, [6, 5]); D.line(ctx, [P(u2[0], u2[1]), P(ur[0], ur[1])], c1, 1.8, [6, 5]); } if (fi <= 150) tR = fleche(ctx, dR, LR, 0.072, cR, 0); ctx.restore(); }
        t1 = fleche(ctx, d1, L1, 0.050, c1, of); t2 = fleche(ctx, d2, L2, 0.050, c2, -of); var oR = (Rn > 0 ? -1 : 1) * 0.085 * D.u(fi, 150, 172); if (fi > 150 && av > 0) tR = fleche(ctx, dR, LR, 0.072, cR, oR);
        if (fi > 14){ var LA = [], ra = 0.24; for (i = 0; i <= 24; i++){ var g = D.lerp(d2, d1, i / 24); LA.push(P(E0 + ra * Math.cos(g), ra * Math.sin(g), 0.004)); } D.line(ctx, LA, dk ? "#3fc79b" : VE, 2.6); }
        /* caisse, cordes, personnes : rangées du fond vers l'avant */
        function tireur(d, lat, col, k){ var cs = Math.cos(d), sn = Math.sin(d), sw = 0.014 * Math.sin(T0 * 3.1 + k * 1.7), T = function(u, v, z){ return P(E0 + u * cs - (v + lat) * sn, u * sn + (v + lat) * cs, z); }, J = dk ? "#3a4f70" : "#2b3f5c", pe = dk ? "#c99a72" : "#e6ba94", b = AB(E0 + (DP + 0.07) * cs - lat * sn, (DP + 0.07) * sn + lat * cs), q = DP; Y.ombre(ctx, b[0], b[1], 0.13, 0.28); var hip = T(q + 0.10 + sw, 0, 0.215), sh = T(q + 0.19 + sw * 2, 0, 0.385), ma = T(q - 0.03, 0, 0.285);
          [[-0.045, -0.04], [0.045, 0.03]].forEach(function(f){ var ge = T(q + 0.045, f[0], 0.115), fo = T(q - 0.02 + f[1], f[0], 0.012); li(ctx, hip, ge, 0.056, J); li(ctx, ge, fo, 0.048, J); li(ctx, fo, T(q - 0.06 + f[1], f[0], 0.012), 0.04, dk ? "#1f2c42" : "#1d2b40"); });
          li(ctx, hip, sh, 0.108, D.shade(col, -0.16)); li(ctx, [hip[0] - 1, hip[1] - 1], [sh[0] - 1, sh[1] - 1], 0.07, col); [-0.05, 0.05].forEach(function(f){ var s2 = T(q + 0.18 + sw * 2, f, 0.37), co = T(q + 0.06, f * 1.1, 0.30); li(ctx, s2, co, 0.036, D.shade(col, -0.22)); li(ctx, co, ma, 0.032, pe); });
          var tt = T(q + 0.235 + sw * 2.4, 0, 0.475), g = 0.054 * Y.S; D.disc(ctx, tt[0], tt[1], g, pe); ctx.fillStyle = dk ? "#2b2018" : "#4a3626"; ctx.beginPath(); ctx.arc(tt[0], tt[1] - g * 0.1, g * 1.05, PI * 1.0, 0); ctx.fill(); return [ma, tt, T(q + 0.05, 0, 0)]; }
        function corde(ma){ var a = P(E0 - 0.02, 0, 0.17); D.line(ctx, [a, ma], dk ? "#8b6a3c" : "#8a6434", 3.2); D.line(ctx, [[a[0], a[1] - 0.7], [ma[0], ma[1] - 0.7]], dk ? "#d9b57c" : "#d8b37a", 1.3); }
        var q1, q2, lat = 0.15 * (1 - D.clamp(fi / 40, 0, 1)), a1 = AB(E0 + DP * Math.cos(d1), DP * Math.sin(d1) + lat), a2 = AB(E0 + DP * Math.cos(d2), DP * Math.sin(d2) - lat), ac = AB(E0 - 0.26, 0);
        Y.trie(ctx, [[ac[0], ac[1], function(){ var w = dk ? "#9a7443" : "#cf9d61", v = dk ? "#7d5c34" : "#b17f45", e0 = E0 - 0.48, j; Y.ombre(ctx, ac[0], ac[1], 0.26, 0.3); bx(ctx, e0, -0.24, 0, 0.44, 0.48, 0.34, w);
            for (j = 1; j < 4; j++) D.line(ctx, [P(e0, 0.24, 0.085 * j), P(e0 + 0.44, 0.24, 0.085 * j)], v, 1.1); for (j = 1; j < 4; j++) D.line(ctx, [P(e0, -0.24 + 0.12 * j, 0.34), P(e0 + 0.44, -0.24 + 0.12 * j, 0.34)], v, 1.1); [0, 0.39].forEach(function(u){ poly(ctx, [P(e0 + u, 0.243, 0), P(e0 + u + 0.05, 0.243, 0), P(e0 + u + 0.05, 0.243, 0.34), P(e0 + u, 0.243, 0.34)], D.shade(w, -0.22)); }); D.line(ctx, [P(e0 + 0.05, 0.243, 0.03), P(e0 + 0.39, 0.243, 0.31)], D.shade(w, -0.22), 0.035 * Y.S);
            var an = P(E0 - 0.035, 0, 0.17); ctx.strokeStyle = dk ? "#b9c7da" : "#5f6f86"; ctx.lineWidth = Math.max(2, 0.022 * Y.S); ctx.beginPath(); ctx.arc(an[0], an[1], 0.045 * Y.S, 0, 6.2832); ctx.stroke(); }],
          [a2[0], a2[1], function(){ q2 = tireur(d2, -lat, c2, 2); corde(q2[0]); }], [a1[0], a1[1], function(){ q1 = tireur(d1, lat, c1, 1); corde(q1[0]); }]]);
        G.q = [q1, q2]; });
      /* étiquettes : les deux forces, l'angle, la résultante */
      var q1 = G.q[0], q2 = G.q[1], sT = mob ? 14 : 15; Q.tag(ctx, q2[1][0], Math.max(92, q2[1][1] - 34), [["F₂ = " + F2 + " N", O2, sT]], q2[1][0], q2[1][1] - 9, W); var uT = D.ease(D.u(fi, 12, 42)), dx = mob ? 74 : 84; Q.tag(ctx, D.lerp(q1[2][0] + dx, q1[2][0] + 20, uT), Math.min(cy - 18, D.lerp(q1[2][1] - 18, q1[2][1] + 32, uT)), [["F₁ = " + F1 + " N", B1, sT]], q1[2][0] + D.lerp(22, 4, uT), q1[2][1] + D.lerp(-20, 6, uT), W);
      if (fi > 14){ var mi = d1 + 0.52, pa = P(E0 + 0.42 * Math.cos(mi), 0.42 * Math.sin(mi)); D.T(ctx, D.nz(fi, 0) + "°", pa[0], pa[1], {s:15, w:800, c:VE, halo:dk ? "#33475f" : "#e9eef4"}); }
      if (vu && tR && R > 0.5){ var mR = P(E0 + LR * Math.cos(dR) + (fi > 150 ? 0.085 * D.u(fi, 150, 172) : 0), LR * Math.sin(dR)), uR = D.ease(D.u(fi, 8, 26)), tx = fi > 150 ? mR[0] + 84 : mR[0] + D.lerp(-34, mob ? 80 : 96, uR), ty = fi > 150 ? mR[1] : mR[1] + D.lerp(50, mob ? -20 : -25, uR); Q.tag(ctx, tx, ty, [[fixe ? "R" + sR + rs + " N" : "R = ?", RG, mob ? 15 : 17]], mR[0] + 4 * uR, mR[1] + 4 * (1 - uR), W); }
      if (!on){ G.h = [["p1", q1[1][0], q1[1][1] + 30], ["p2", q2[1][0], q2[1][1] + 30], ["f1", t1[0], t1[1]], ["f2", t2[0], t2[1]]]; D.dot(ctx, t1[0], t1[1], c1, 6); D.dot(ctx, t2[0], t2[1], c2, 6); if (!drag) D.appel(ctx, q1[1][0], q1[1][1] + 24, 30, B1, T0); } else G.h = [["p1", q1[1][0], q1[1][1] + 30], ["p2", q2[1][0], q2[1][1] + 30]];
      if (!SFA.studio) orb.conseil(ctx, W - 92, cy - 15, T0);
      /* carte : R en fonction de l'angle */
      Q.carte(ctx, 14, cy, W - 28, H - cy - 12); var pas = D.nice(som / 4), yt = [], y; for (y = 0; y <= som; y += pas) yt.push([y, y ? D.fx(y, 0) : "0"]); var A = G.A = D.plot(ctx, {L:62, R:W - 36, T:cy + 46, B:H - 40, x0:0, x1:180, y0:0, y1:som, xt:(mob ? [0, 60, 120, 180] : [0, 30, 60, 90, 120, 150, 180]).map(function(z){ return [z, z + "°"]; }), yt:yt});
      D.T(ctx, mob ? "R (N)" : "force totale R (N)", 28, cy + 16, {s:14, w:800, c:RG, a:"left"}); D.T(ctx, mob ? "angle entre les cordes" : "angle φ entre les deux cordes", W - 28, cy + 16, {s:14, w:700, c:D.MUT, a:"right"});
      D.line(ctx, [[A.L, A.Y(som)], [A.R, A.Y(som)]], D.MUT, 1.5, [5, 4]); D.T(ctx, F1 + " + " + F2 + " = " + som + " N", A.R, A.Y(som) - 11, {s:13.5, w:800, c:D.MUT, a:"right", halo:true});
      function cv(a, b){ var K = [], m = Math.max(2, Math.ceil((b - a) / 2)), j; for (j = 0; j <= m; j++){ var d = D.lerp(a, b, j / m); K.push([A.X(d), A.Y(Rf(F1, F2, d))]); } return K; }
      if (!on) D.line(ctx, cv(0, 180), RG, 3); else if (t > 3.05){ var lo = t < 12.3 ? 60 : Math.min(60, fi), hi = t < 12.3 ? Math.max(60, fi) : 90; if (hi - lo > 0.5) D.line(ctx, cv(lo, hi), RG, 3); }
      if (on) [[60, 3.05, 608], [90, 8.65, 500], [0, 14.75, 700]].forEach(function(z){ if (t < z[1] || Math.abs(fi - z[0]) < 0.5) return; D.disc(ctx, A.X(z[0]), A.Y(Rf(F1, F2, z[0])), 4.5, RG); });
      if (vu){ var X = A.X(fi), yy = A.Y(R); D.line(ctx, [[X, A.B], [X, yy]], VE, 1.6, [4, 4]); if (!on && !drag) D.appel(ctx, X, yy, 9, RG, T0); D.dot(ctx, X, yy, RG, 7); if (fixe) D.T(ctx, rs + " N", X + (fi <= 140 ? 12 : A.B - yy < 36 ? 8 : -12), yy + (fi > 140 ? (A.B - yy < 36 ? -21 : 17) : R > som * 0.6 && (fi <= 92 || R > som * 0.8) ? 19 : -11), {s:15, w:800, c:RG, a:fi > 140 ? "right" : "left", halo:true}); } else D.T(ctx, "?", (A.L + A.R) / 2, (A.T + A.B) / 2 + 8, {s:24, w:800, c:D.MUT});
      V.end(); var an = Math.atan2(F2 * Math.sin(p), F1 + F2 * Math.cos(p)) / RD, iR = Math.abs(R - Math.round(R * 10) / 10) < 1e-6;
      ro.set(0, fixe ? (iR ? "" : "≈ ") + D.nz(R, 1) + " N" : "?"); ro.set(1, !fixe ? "?" : R < 1e-6 ? "aucun" : D.nz(an, 1) + "°"); ro.set(2, som + " N");
      nt(!fixe ? "Le frottement retient la caisse : elle ne bouge pas pendant la mesure." : fi === 0 ? "φ = 0° : les deux forces ont le même sens, R = F₁ + F₂ = " + som + " N, le maximum." : fi === 180 ? "φ = 180° : sens opposés, R = |F₁ − F₂| = " + D.fx(R, 0) + " N, le minimum." + (F1 === F2 ? " Les deux forces se compensent." : "") : fi === 90 ? "φ = 90° : cos φ = 0, R² = F₁² + F₂² (Pythagore)." : "R² = " + F1 + "² + " + F2 + "² + 2 × " + F1 + " × " + F2 + " × cos " + D.nz(fi, 0) + "°, donc R" + (iR ? " = " : " ≈ ") + D.nz(R, 1) + " N.", fixe && (fi === 0 || fi === 90) ? "ok" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c07-forces> */
})();
