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
SFA.sim({
  id:"m4-c07-triangle", ch:"c07", tag:"Classique",
  titre:"Un triangle quelconque : lois des sinus et des cosinus",
  resume:"Déplace les sommets : côtés, angles, aire et vérification numérique des deux lois.",
  but:"Fais glisser A, B ou C. Observe que a/sin A = b/sin B = c/sin C reste constant (loi des sinus) et que a² = b² + c² − 2bc·cos A (loi des cosinus) est toujours vraie. Quand A = 90°, retrouves-tu Pythagore ?",
  aRetenir:"Loi des sinus : a/sin A = b/sin B = c/sin C. Loi des cosinus : a² = b² + c² − 2bc·cos A. Aire = ½·b·c·sin A. Pour A = 90°, cos A = 0 et la loi des cosinus devient a² = b² + c².",
  piege:"Dans la loi des sinus, chaque côté est divisé par le sinus de l'angle OPPOSÉ (a ↔ A). Et un angle obtus a un sinus positif : sin(180° − A) = sin A.",
  build:function(k,S){
    var M=window.M4, c=k.canvas(0,{ratio:.9});
    var pts=[{x:1,y:1.5},{x:10,y:2},{x:4,y:7.5}], ax=null, geo={};
    k.button("Triangle rectangle en A",function(){ pts=[{x:2,y:1.5},{x:9,y:1.5},{x:2,y:6}]; });
    k.button("Triangle équilatéral",function(){ pts=[{x:2,y:1.5},{x:10,y:1.5},{x:6,y:1.5+4*Math.sqrt(3)}]; });
    k.button("Remettre",function(){ pts=[{x:1,y:1.5},{x:10,y:2},{x:4,y:7.5}]; });
    var ro=k.readouts(["Côtés a ; b ; c","Angles A ; B ; C","Aire","a/sin A ; b/sin B ; c/sin C","a² et b² + c² − 2bc·cos A"]);
    var nt=k.note("","");
    M.grab(c,function(){ return ax?pts.map(function(q,i){ return {id:i,x:ax.X(q.x),y:ax.Y(q.y),r:32}; }):[]; },
      function(i,px,py){ pts[i].x=M.clamp(Math.round(ax.ix(px)*2)/2,0.5,11.5); pts[i].y=M.clamp(Math.round(ax.iy(py)*2)/2,0.5,9); k.redraw(); });
    k.draw(function(){
      c.clear();
      ax=S.draw.axes(c,{x0:0,x1:12,y0:0,y1:10.8,stepX:2,stepY:2,equal:true});
      var A=pts[0],B=pts[1],C=pts[2], X=ax.X, Y=ax.Y, ctx=c.ctx;
      var a=Math.hypot(B.x-C.x,B.y-C.y), b=Math.hypot(A.x-C.x,A.y-C.y), cc=Math.hypot(A.x-B.x,A.y-B.y);
      M.poly(c,[[X(A.x),Y(A.y)],[X(B.x),Y(B.y)],[X(C.x),Y(C.y)]],S.draw.tint(P.acc,.1));
      S.draw.line(c,X(B.x),Y(B.y),X(C.x),Y(C.y),P.red,3); S.draw.line(c,X(A.x),Y(A.y),X(C.x),Y(C.y),P.green,3); S.draw.line(c,X(A.x),Y(A.y),X(B.x),Y(B.y),P.amber,3);
      var degen = a<1e-9||b<1e-9||cc<1e-9;
      var area2=Math.abs((B.x-A.x)*(C.y-A.y)-(C.x-A.x)*(B.y-A.y));
      var cen={x:(A.x+B.x+C.x)/3,y:(A.y+B.y+C.y)/3};
      function out(P0,k0){ var dx=P0.x-cen.x, dy=P0.y-cen.y, n=Math.hypot(dx,dy)||1; return [X(P0.x)+dx/n*k0, Y(P0.y)-dy/n*k0]; }
      if(degen||area2<1e-9){ pts.forEach(function(q,i){ M.handle(c,X(q.x),Y(q.y),P.acc,7.5); }); ro.set(0,F(a,2)+" ; "+F(b,2)+" ; "+F(cc,2)); ro.set(1,"—"); ro.set(2,"0 (sommets alignés)"); ro.set(3,"—"); ro.set(4,"—"); nt.set("Les trois points sont alignés : le triangle est aplati (aire nulle).","warn"); return; }
      var cosA=(b*b+cc*cc-a*a)/(2*b*cc), cosB=(a*a+cc*cc-b*b)/(2*a*cc), Ar=Math.acos(cosA), Br=Math.acos(cosB), Cr=PI-Ar-Br;
      /* arcs d'angle aux sommets */
      [[A,B,C,Ar],[B,C,A,Br],[C,A,B,Cr]].forEach(function(t,i){
        var P0=t[0],Q=t[1],R=t[2], a1=Math.atan2(Q.y-P0.y,Q.x-P0.x), a2=Math.atan2(R.y-P0.y,R.x-P0.x), d=a2-a1; while(d>PI)d-=2*PI; while(d<-PI)d+=2*PI;
        var lo=d>0?a1:a2, hi=lo+Math.abs(d), rr=22;
        if(Math.abs(t[3]-PI/2)<0.012){ var u=[Math.cos(a1),-Math.sin(a1)], v=[Math.cos(a2),-Math.sin(a2)], px=X(P0.x), py=Y(P0.y), s=13;
          ctx.save(); ctx.strokeStyle=P.ink; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(px+u[0]*s,py+u[1]*s); ctx.lineTo(px+(u[0]+v[0])*s,py+(u[1]+v[1])*s); ctx.lineTo(px+v[0]*s,py+v[1]*s); ctx.stroke(); ctx.restore(); }
        else { M.sector(c,X(P0.x),Y(P0.y),rr,lo,hi,P.violet,.25); M.arc(c,X(P0.x),Y(P0.y),rr,lo,hi,P.violet,2); }
        var mid=lo+(hi-lo)/2; S.draw.text(c,F(t[3]/D2R,1)+"°",X(P0.x)+Math.cos(mid)*40,Y(P0.y)-Math.sin(mid)*40,{size:11,weight:800,color:P.violet,halo:true}); });
      /* noms des côtés (à l'opposé du sommet) */
      var mids=[[B,C,"a = "+F(a,2),P.red,A],[A,C,"b = "+F(b,2),P.green,B],[A,B,"c = "+F(cc,2),P.amber,C]];
      mids.forEach(function(m){ var mx=(m[0].x+m[1].x)/2, my=(m[0].y+m[1].y)/2, dx=mx-m[4].x, dy=my-m[4].y, n=Math.hypot(dx,dy)||1; M.lab(c,m[2],X(mx)+dx/n*26,Y(my)-dy/n*26,m[3],{size:11}); });
      pts.forEach(function(q,i){ var o=out(q,24); M.handle(c,X(q.x),Y(q.y),P.acc,7.5); S.draw.text(c,["A","B","C"][i],o[0],o[1],{size:14,weight:800,color:P.acc}); });
      var area=0.5*b*cc*Math.sin(Ar), kk=a/Math.sin(Ar);
      S.draw.panel(c,8,8,c.W<420?150:176,56,{shadow:false});
      S.draw.text(c,"a/sin A = "+F(a/Math.sin(Ar),2),16,22,{size:11,weight:700,color:P.red,align:"left"});
      S.draw.text(c,"b/sin B = "+F(b/Math.sin(Br),2),16,36,{size:11,weight:700,color:P.green,align:"left"});
      S.draw.text(c,"c/sin C = "+F(cc/Math.sin(Cr),2),16,50,{size:11,weight:700,color:P.amber,align:"left"});
      ro.set(0,F(a,2)+" ; "+F(b,2)+" ; "+F(cc,2));
      ro.set(1,F(Ar/D2R,1)+"° ; "+F(Br/D2R,1)+"° ; "+F(Cr/D2R,1)+"°");
      ro.set(2,F(area,2)+" u²");
      ro.set(3,F(a/Math.sin(Ar),3)+" ; "+F(b/Math.sin(Br),3)+" ; "+F(cc/Math.sin(Cr),3));
      ro.set(4,F(a*a,2)+" et "+F(b*b+cc*cc-2*b*cc*cosA,2));
      var rect=Math.abs(Ar/D2R-90)<0.05||Math.abs(Br/D2R-90)<0.05||Math.abs(Cr/D2R-90)<0.05;
      nt.set(rect ? "Triangle rectangle : la loi des cosinus se réduit au théorème de Pythagore." : (Math.max(Ar,Br,Cr)>PI/2+1e-6 ? "Un angle est obtus (> 90°) : cos négatif, donc le terme −2bc·cos A est positif." : "Les trois angles sont aigus. Les trois rapports a/sin A, b/sin B, c/sin C sont égaux : c'est le diamètre du cercle circonscrit."), rect?"ok":"");
    });
  }
});

/* ---------- équations trigonométriques ---------- */
SFA.sim({
  id:"m4-c07-equation-trigo", ch:"c07", tag:"Manipuler",
  titre:"Résoudre sin x = a, cos x = a ou tan x = a",
  resume:"Une droite horizontale coupe la courbe : les abscisses des intersections sont les solutions.",
  but:"Choisis la fonction, puis fais glisser la droite rouge (ou le curseur a). Les solutions dans [0 ; 2π[ sont les points rouges sur la courbe et sur le cercle. Combien y en a-t-il ? Quand n'y en a-t-il qu'une ? Aucune ?",
  aRetenir:"sin x = a : deux solutions x₁ et π − x₁ dans [0 ; 2π[ (une seule pour a = ±1, aucune si |a| > 1). cos x = a : x₁ et 2π − x₁. tan x = a : x₁ et x₁ + π. Avec la période, on ajoute 2kπ (ou kπ pour tan).",
  piege:"La calculatrice (arcsin) ne donne qu'UNE solution, l'angle aigu ou négatif. Il faut chercher l'autre sur le cercle. Et mets la calculatrice en radians ou en degrés selon l'unité voulue !",
  build:function(k,S){
    var M=window.M4, P=S.draw.palette, F=S.fmt, PI=Math.PI, D2R=PI/180;
    function gcd(a,b){ return b?gcd(b,a%b):a; }
    function radStr(d){ var n=Math.round(d/15); if(Math.abs(d-n*15)<1e-7){ var neg=n<0; n=Math.abs(n); if(n===0) return "0"; var g=gcd(n,12), num=n/g, den=12/g; return (neg?"−":"")+(num===1?"":num)+"π"+(den===1?"":"/"+den); } return F(d*D2R,3)+" rad"; }
    var c=k.canvas(0,{ratio:.62});
    var fn=k.seg("Équation",[["sin","sin x = a"],["cos","cos x = a"],["tan","tan x = a"]],"sin");
    var a=k.slider("Valeur a",-1.5,1.5,0.05,0.5,"");
    var ro=k.readouts(["Équation","Solution x₁","Solution x₂","Solutions dans ℝ"]);
    var nt=k.note("","");
    var geo={};
    M.grab(c,function(){ if(!geo.Y) return []; return [{id:"g",x:geo.gx1-14,y:geo.Y(Math.max(-1.5,Math.min(1.5,a.value))),r:28}]; },
      function(id,px,py){ var v=geo.iy(py); a.set(M.clamp(Math.round(v*20)/20,-1.5,1.5)); k.redraw(); });
    k.draw(function(){
      M.adapt(c,1.22,.62,560);
      var A=Math.round(a.value*100)/100, f=fn.value, W=c.W,H=c.H, narrow=W<560, ctx=c.ctx; c.clear();
      var r,cx,cy,gx0,gx1,gy0,gy1;
      if(!narrow){ r=Math.min(W*.14,H*.32); cx=r+26; cy=H/2; gx0=cx+r*1.6+26; gx1=W-12; gy0=12; gy1=H-30; }
      else { r=Math.min(W*.2,H*.17); cx=W/2; cy=r+16; gx0=40; gx1=W-12; gy0=cy+r+30; gy1=H-26; }
      var gcy=(gy0+gy1)/2, yR=f==="tan"?3:1.5, ys=(gy1-gy0)/2/yR, gs=(gx1-gx0)/(2*PI);
      var Y=function(v){return gcy-v*ys;}, G=function(u){return gx0+u*gs;};
      geo={Y:Y,cx:cx,cy:cy,r:r,gx1:gx1,iy:function(py){return (gcy-py)/ys;}};
      /* cercle */
      ctx.save(); ctx.fillStyle="rgba(30,63,143,.05)"; ctx.beginPath(); ctx.arc(cx,cy,r,0,2*PI); ctx.fill(); ctx.strokeStyle=P.acc; ctx.lineWidth=2.2; ctx.stroke(); ctx.restore();
      S.draw.line(c,cx-r*1.3,cy,cx+r*1.3,cy,P.axis,1.2); S.draw.line(c,cx,cy-r*1.3,cx,cy+r*1.3,P.axis,1.2);
      /* graphe */
      for(var v=-Math.floor(yR);v<=Math.floor(yR);v+=(f==="tan"?1:0.5)) S.draw.line(c,gx0,Y(v),gx1,Y(v),v===0?P.axis:P.grid,v===0?1.3:1);
      for(var m=1;m<=4;m++) S.draw.line(c,G(m*PI/2),gy0,G(m*PI/2),gy1,P.grid,1);
      S.draw.line(c,gx0,gy0,gx0,gy1,P.axis,1.3);
      var labs=["0","π/2","π","3π/2","2π"]; for(var m2=0;m2<=4;m2++) S.draw.text(c,labs[m2],G(m2*PI/2),gy1+13,{size:11,color:P.grey,math:true});
      var ticks=f==="tan"?[-3,-2,-1,1,2,3]:[-1,1]; ticks.forEach(function(v){ S.draw.text(c,F(v,0),gx0-9,Y(v),{size:11,color:P.grey}); });
      var fx=function(u){ return f==="sin"?Math.sin(u):(f==="cos"?Math.cos(u):Math.tan(u)); };
      ctx.save(); ctx.beginPath(); ctx.rect(gx0,gy0,gx1-gx0,gy1-gy0); ctx.clip(); ctx.strokeStyle=P.acc; ctx.lineWidth=2.8; ctx.lineJoin="round"; ctx.beginPath(); var st=false;
      for(var u=0;u<=2*PI+1e-9;u+=0.01){ if(f==="tan"&&Math.abs(Math.cos(u))<0.02){ st=false; continue; } var vv=fx(u); if(!st){ctx.moveTo(G(u),Y(vv));st=true;} else ctx.lineTo(G(u),Y(vv)); } ctx.stroke(); ctx.restore();
      var yl=Math.max(-yR*1.02,Math.min(yR*1.02,A));
      S.draw.line(c,gx0,Y(yl),gx1,Y(yl),P.red,2,[6,4]);
      M.handle(c,gx1-14,Y(yl),P.red,7); M.lab(c,"a = "+F(A,2),gx1-52,Y(yl)+(A>=0?15:-15),P.red,{size:11});
      /* solutions */
      var sols=[], x1;
      if(f==="sin"){ if(Math.abs(A)<=1){ x1=Math.asin(A); sols=[x1,PI-x1]; } }
      else if(f==="cos"){ if(Math.abs(A)<=1){ x1=Math.acos(A); sols=[x1,2*PI-x1]; } }
      else { x1=Math.atan(A); sols=[x1,x1+PI]; }
      sols=sols.map(function(s){ return ((s%(2*PI))+2*PI)%(2*PI); }).sort(function(p,q){return p-q;});
      var uniq=[]; sols.forEach(function(s){ if(!uniq.length||Math.abs(s-uniq[uniq.length-1])>1e-7) uniq.push(s); });
      if(uniq.length>1&&Math.abs(uniq[0]+2*PI-uniq[uniq.length-1])<1e-7) uniq.pop();
      /* repères sur le cercle */
      if(f==="sin") S.draw.line(c,cx-r*1.15,cy-A*r,cx+r*1.15,cy-A*r,S.draw.tint(P.red,.6),1.5,[4,3]);
      else if(f==="cos") S.draw.line(c,cx+A*r,cy-r*1.15,cx+A*r,cy+r*1.15,S.draw.tint(P.red,.6),1.5,[4,3]);
      else { S.draw.line(c,cx+r,cy-r*1.3,cx+r,cy+r*1.3,P.violet,1.3,[4,3]); if(Math.abs(A)<1.3) S.draw.dot(c,cx+r,cy-A*r,4.5,P.violet); }
      uniq.forEach(function(s,i){ var px=cx+r*Math.cos(s), py=cy-r*Math.sin(s);
        S.draw.line(c,cx,cy,px,py,P.red,1.6,[3,3]); S.draw.dot(c,px,py,6,P.red); M.arc(c,cx,cy,r*.3+i*7,0,s,P.amber,1.8);
        S.draw.dot(c,G(s),Y(fx(s)),7,P.red); S.draw.line(c,G(s),Y(fx(s)),G(s),gcy,S.draw.tint(P.red,.5),1.3,[3,3]);
        M.lab(c,"x"+(i?"₂":"₁")+" = "+radStr(s/D2R),G(s),Y(fx(s))+(fx(s)>=0?-17:17),P.red,{size:11}); });
      ro.set(0,f+" x = "+F(A,2));
      ro.set(1,uniq.length?F(uniq[0]/D2R,1)+"° = "+radStr(uniq[0]/D2R):"aucune");
      ro.set(2,uniq.length>1?F(uniq[1]/D2R,1)+"° = "+radStr(uniq[1]/D2R):(uniq.length?"(identique)":"aucune"));
      var per=f==="tan"?"kπ":"2kπ";
      ro.set(3,uniq.length?(uniq.length>1?"x₁ + "+per+" ou x₂ + "+per:"x₁ + "+per):"aucune");
      nt.set(uniq.length===0?"|a| > 1 : la droite ne coupe jamais la courbe, aucune solution réelle.":("Dans [0 ; 2π[ : "+uniq.length+" solution"+(uniq.length>1?"s":"")+(uniq.length===1&&f!=="tan"?" (a = ±1 : le point est tangent à la droite)":"")+"."),uniq.length?"":"warn");
    });
  }
});

/* ---------- cas ambigu ---------- */
SFA.sim({
  id:"m4-c07-cas-ambigu", ch:"c07", tag:"Piège",
  titre:"Le cas ambigu CCA : 0, 1 ou 2 triangles ?",
  resume:"On connaît b, l'angle A et le côté a : combien de triangles existent ?",
  but:"Fixe l'angle A et le côté b, puis fais varier le côté a (curseur, ou glisse le point du cercle, ou le repère sur la règle du bas). Le côté a est un « balancier » centré en C : il coupe la droite de base 0, 1 ou 2 fois. Trouve la valeur de a qui donne exactement un triangle rectangle.",
  aRetenir:"Avec A aigu et h = b·sin A : a < h → aucun triangle ; a = h → un triangle rectangle ; h < a < b → DEUX triangles ; a ≥ b → un seul triangle. Avec A obtus ou droit : un triangle si a > b, sinon aucun.",
  piege:"Sans l'angle compris entre les deux côtés connus, la loi des sinus donne sin B, donc B ou 180° − B : il faut tester si 180° − B est aussi possible.",
  build:function(k,S){
    var M=window.M4, P=S.draw.palette, F=S.fmt, D2R=Math.PI/180;
    var c=k.canvas(0,{ratio:.8});
    var Aa=k.slider("Angle A",20,150,1,30,"°");
    var b=k.slider("Côté b = AC",3,8,0.5,5,"");
    var a=k.slider("Côté a = BC",1,10,0.1,3.5,"");
    var ro=k.readouts(["Hauteur h = b·sin A","Nombre de triangles","Angle(s) B possible(s)"]);
    var nt=k.note("","");
    var geo={};
    M.grab(c,function(){ if(!geo.sc) return []; var Av=Aa.value*D2R, Cx=b.value*Math.cos(Av), Cy=b.value*Math.sin(Av);
        return [{id:"C",x:geo.X(Cx),y:geo.Y(Cy),r:24},{id:"a",x:geo.X(Cx+a.value*Math.cos(-.5)),y:geo.Y(Cy+a.value*Math.sin(-.5)),r:22},{id:"r",x:geo.RX(a.value),y:geo.ry,r:24}]; },
      function(id,px,py){
        if(id==="C"){ var x=geo.ix(px), y=geo.iy(py); var ang=Math.atan2(y,x)/D2R; Aa.set(M.clamp(Math.round(ang),20,150)); b.set(M.clamp(Math.round(Math.hypot(x,y)*2)/2,3,8)); }
        else if(id==="a"){ var Av=Aa.value*D2R, Cx=b.value*Math.cos(Av), Cy=b.value*Math.sin(Av); a.set(M.clamp(Math.round(Math.hypot(geo.ix(px)-Cx,geo.iy(py)-Cy)*10)/10,1,10)); }
        else a.set(M.clamp(Math.round((px-geo.rx0)/geo.rs*10*10)/10,1,10));
        k.redraw(); });
    k.draw(function(){
      M.adapt(c,.95,.78,520);
      var Av=Aa.value*D2R, bv=b.value, av=Math.round(a.value*10)/10, W=c.W,H=c.H, ctx=c.ctx; c.clear();
      var stripH=54, top=8, sc=Math.min((W-24)/13,(H-stripH-top-8)/9.6);
      var ox=12+1.5*sc, oy=H-stripH-14-1.2*sc;
      geo.sc=sc; geo.X=function(x){return ox+x*sc;}; geo.Y=function(y){return oy-y*sc;}; geo.ix=function(px){return (px-ox)/sc;}; geo.iy=function(py){return (oy-py)/sc;};
      var X=geo.X,Y=geo.Y, Cx=bv*Math.cos(Av), Cy=bv*Math.sin(Av), h=bv*Math.sin(Av);
      /* fond léger */
      S.draw.line(c,X(-1.4),Y(0),X(11.2),Y(0),P.axis,1.6);
      var sols=[], disc=av*av-h*h; if(Math.abs(disc)<1e-9) disc=0;
      if(disc>=0){ var rt=Math.sqrt(disc); [Cx-rt,Cx+rt].forEach(function(x,i){ if(x>1e-9 && !(i===1&&rt<1e-9)) sols.push(x); }); }
      var cols=[P.red,P.teal];
      /* triangles solutions */
      sols.forEach(function(x,i){ M.poly(c,[[X(0),Y(0)],[X(Cx),Y(Cy)],[X(x),Y(0)]],S.draw.tint(cols[i],.10)); });
      /* cercle de rayon a (balancier) */
      ctx.save(); ctx.beginPath(); ctx.rect(0,0,W,Y(0)+10); ctx.clip(); ctx.strokeStyle=P.violet; ctx.lineWidth=1.6; ctx.setLineDash([6,5]); ctx.beginPath(); ctx.arc(X(Cx),Y(Cy),av*sc,0,2*Math.PI); ctx.stroke(); ctx.restore();
      /* hauteur */
      S.draw.line(c,X(Cx),Y(Cy),X(Cx),Y(0),P.grey,1.3,[3,3]); if(h>.6) M.lab(c,"h = "+F(h,2),X(Cx)+(Cx>10?-36:34),Y(h/2),P.grey,{size:11});
      S.draw.line(c,X(0),Y(0),X(Cx),Y(Cy),P.green,3.4);
      M.arc(c,X(0),Y(0),26,0,Av,P.amber,2.6); S.draw.text(c,"A = "+F(Aa.value,0)+"°",X(0)+(Aa.value>100?-4:50),Y(0)-(Aa.value>100?36:12),{size:11.5,color:P.amber});
      M.lab(c,"b = "+F(bv,1),(X(0)+X(Cx))/2-(Aa.value<60?18:-0)-14,(Y(0)+Y(Cy))/2-12,P.green,{size:11});
      sols.forEach(function(x,i){ S.draw.line(c,X(Cx),Y(Cy),X(x),Y(0),cols[i],2.8); S.draw.line(c,X(0),Y(0),X(x),Y(0),cols[i],4); S.draw.dot(c,X(x),Y(0),6.5,cols[i]); });
      var Bs=sols.map(function(x){ var cosB=(av*av+x*x-bv*bv)/(2*av*x); return Math.acos(Math.max(-1,Math.min(1,cosB)))/D2R; });
      sols.forEach(function(x,i){ M.lab(c,"B"+(sols.length>1?(i?"₂":"₁"):"")+" "+F(Bs[i],1)+"°",X(x),Y(0)+(i?30:17),cols[i],{size:11}); });
      S.draw.dot(c,X(0),Y(0),6,P.ink); S.draw.text(c,"A",X(0)-12,Y(0)+13,{size:13,color:P.ink});
      M.handle(c,X(Cx),Y(Cy),P.green,8); S.draw.text(c,"C",X(Cx)+(Cx<5?-13:13),Y(Cy)-11,{size:13,color:P.ink});
      M.handle(c,X(Cx+av*Math.cos(-.5)),Y(Cy+av*Math.sin(-.5)),P.violet,6.5);
      M.lab(c,"a = "+F(av,1),X(Cx+av*Math.cos(-.5))+22,Y(Cy+av*Math.sin(-.5))+2,P.violet,{size:11});
      /* règle des régimes */
      var rx0=16, rs=(W-32)/10, ry=H-24, RX=function(v){return rx0+v*rs;}; geo.rx0=rx0-rs*0; geo.rs=rs; geo.RX=function(v){return rx0+v*rs;}; geo.ry=ry;
      geo.rx0=rx0; var obtus=Aa.value>=90;
      var zones=obtus?[[0,bv,P.red,"aucun"],[bv,10,P.blue,"1"]]:[[0,h,P.red,"aucun"],[h,bv,P.green,"2"],[bv,10,P.blue,"1"]];
      zones.forEach(function(z){ var x0=RX(Math.max(0,z[0])),x1=RX(Math.min(10,z[1])); if(x1>x0){ ctx.fillStyle=S.draw.tint(z[2],.28); ctx.fillRect(x0,ry-7,x1-x0,14); S.draw.text(c,z[3],(x0+x1)/2,ry,{size:10.5,color:z[2]}); } });
      S.draw.text(c,"a  →  nombre de triangles",rx0,ry-19,{size:10.5,color:P.grey,align:"left"});
      for(var v=0;v<=10;v+=2) S.draw.text(c,String(v),RX(v),ry+15,{size:10,color:P.grey});
      if(!obtus&&Math.abs(av-h)<.05) { S.draw.dot(c,RX(h),ry,3.5,P.ink); }
      M.handle(c,RX(av),ry,P.violet,7);
      ro.set(0,F(h,3)); ro.set(1,String(sols.length));
      ro.set(2,Bs.length?Bs.map(function(v,i){return "B"+(Bs.length>1?(i?"₂":"₁"):"")+" ≈ "+F(v,1)+"°";}).join(" ; "):"—");
      var msg,kind="";
      if(Aa.value<90){
        if(Math.abs(av-h)<1e-9){ msg="a = h : un seul triangle, rectangle en B (le cercle est tangent à la base)."; kind="ok"; }
        else if(av<h){ msg="a < h : le cercle de rayon a ne touche pas la base : aucun triangle."; kind="warn"; }
        else if(av<bv){ msg="h < a < b : le cercle coupe la base en deux points : DEUX triangles (cas ambigu). Les angles B valent B et 180° − B."; kind="ok"; }
        else { msg="a ≥ b : un seul triangle (l'autre point serait derrière A)."; kind="ok"; }
      } else { msg = av>bv ? "A obtus : un seul triangle est possible (a > b)." : "A obtus et a ≤ b : aucun triangle (le plus grand côté est opposé au plus grand angle)."; kind=av>bv?"ok":"warn"; }
      nt.set(msg,kind);
    });
  }
});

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
SFA.sim({
  id:"m4-c07-forces", ch:"c07", tag:"Manipuler",
  titre:"Deux forces, une résultante : tir à la corde",
  resume:"Deux forces F₁ et F₂ avec un angle φ entre elles : la résultante se calcule avec la loi des cosinus.",
  but:"Glisse la pointe de F₂ pour changer l'angle φ (et sa force), la pointe de F₁ pour changer F₁. Observe la résultante R (diagonale du parallélogramme) et la courbe R(φ) à côté. Pour quel angle R est-elle maximale ? Minimale ? Nulle ?",
  aRetenir:"R² = F₁² + F₂² + 2·F₁·F₂·cos φ (loi des cosinus dans le triangle des forces, où l'angle opposé à R vaut 180° − φ). R est maximale (F₁ + F₂) pour φ = 0° et minimale (|F₁ − F₂|) pour φ = 180°. Pour φ = 90°, c'est Pythagore.",
  piege:"R n'est pas F₁ + F₂ sauf si les forces sont alignées (φ = 0°). On additionne des vecteurs, pas des normes.",
  build:function(k,S){
    var M=window.M4, P=S.draw.palette, F=S.fmt, D2R=Math.PI/180;
    var c=k.canvas(0,{ratio:.62});
    var f1=k.slider("Force F₁",50,500,10,300,"N");
    var f2=k.slider("Force F₂",50,500,10,400,"N");
    var ph=k.slider("Angle φ entre F₁ et F₂",0,180,1,60,"°");
    var ro=k.readouts(["R = √(F₁² + F₂² + 2F₁F₂cos φ)","Angle de R avec F₁","F₁ + F₂ (somme des normes)"]);
    var nt=k.note("","");
    var geo={};
    function Rf(A,B,p){ return Math.sqrt(Math.max(0,A*A+B*B+2*A*B*Math.cos(p*D2R))); }
    M.grab(c,function(){ if(!geo.sc) return []; var A=f1.value,B=f2.value,p=ph.value*D2R;
        return [{id:"f1",x:geo.ox+A*geo.sc,y:geo.oy,r:26},{id:"f2",x:geo.ox+B*geo.sc*Math.cos(p),y:geo.oy-B*geo.sc*Math.sin(p),r:26},{id:"g",x:geo.G(ph.value),y:geo.Y(Rf(f1.value,f2.value,ph.value)),r:24}]; },
      function(id,px,py){
        if(id==="f1") f1.set(M.clamp(Math.round((px-geo.ox)/geo.sc/10)*10,50,500));
        else if(id==="f2"){ var dx=px-geo.ox, dy=geo.oy-py; var ang=Math.atan2(dy,dx)/D2R; ph.set(M.clamp(Math.round(ang),0,180)); f2.set(M.clamp(Math.round(Math.hypot(dx,dy)/geo.sc/10)*10,50,500)); }
        else ph.set(M.clamp(Math.round((px-geo.gx0)/geo.gs),0,180));
        k.redraw(); });
    k.draw(function(){
      M.adapt(c,1.25,.62,560);
      var A=f1.value,B=f2.value,p=ph.value*D2R, W=c.W,H=c.H, narrow=W<560, ctx=c.ctx; c.clear();
      var dx0=0, dw=narrow?W:W*.6, dy0=0, dh=narrow?H*.56:H;
      var Rx=A+B*Math.cos(p), Ry=B*Math.sin(p), R=Math.hypot(Rx,Ry);
      var xmin=Math.min(0,B*Math.cos(p)), xmax=Math.max(A,Rx), ymax=Math.max(Ry,40);
      var sc=Math.min((dw-70)/(xmax-xmin),(dh-86)/ymax); sc=Math.min(sc,0.5);
      var ox=34-xmin*sc, oy=dh-34;
      geo.sc=sc; geo.ox=ox; geo.oy=oy;
      /* parallélogramme */
      var f1p=[ox+A*sc,oy], f2p=[ox+B*sc*Math.cos(p),oy-B*sc*Math.sin(p)], rp=[ox+Rx*sc,oy-Ry*sc];
      M.poly(c,[[ox,oy],f1p,rp,f2p],S.draw.tint(P.acc,.07));
      S.draw.line(c,f1p[0],f1p[1],rp[0],rp[1],P.grey,1.3,[4,4]); S.draw.line(c,f2p[0],f2p[1],rp[0],rp[1],P.grey,1.3,[4,4]);
      S.draw.arrow(c,ox,oy,f1p[0],f1p[1],P.red,3.4); S.draw.arrow(c,ox,oy,f2p[0],f2p[1],P.green,3.4);
      if(R>1e-6) S.draw.arrow(c,ox,oy,rp[0],rp[1],P.acc,4.8);
      S.draw.dot(c,ox,oy,4.5,P.ink);
      M.arc(c,ox,oy,30,0,p,P.amber,2.2); S.draw.text(c,"φ",ox+44*Math.cos(p/2),oy-44*Math.sin(p/2)-2,{size:13,color:P.amber});
      M.handle(c,f1p[0],f1p[1],P.red,7); M.handle(c,f2p[0],f2p[1],P.green,7);
      M.lab(c,"F₁ = "+F(A,0)+" N",f1p[0]-8,f1p[1]+22,P.red,{size:11.5}); M.lab(c,"F₂ = "+F(B,0)+" N",f2p[0]-(Math.cos(p)<0.2?0:0),f2p[1]-20,P.green,{size:11.5});
      if(R>1e-6) M.lab(c,"R",rp[0]+14,rp[1]-14,P.acc,{size:13});
      /* dynamomètre */
      S.draw.display(c,F(R,0),dw-62,dh-48,{w:104,h:50,caption:"R (newtons)"});
      /* courbe R(φ) */
      var gx0,gx1,gy0,gy1;
      if(!narrow){ gx0=dw+36; gx1=W-14; gy0=26; gy1=H-44; } else { gx0=44; gx1=W-14; gy0=dh+22; gy1=H-36; }
      var ymaxG=A+B, Y=function(v){return gy1-(v/ymaxG)*(gy1-gy0);}, gs=(gx1-gx0)/180, G=function(d){return gx0+d*gs;};
      geo.G=G; geo.Y=Y; geo.gx0=gx0; geo.gs=gs;
      S.draw.panel(c,gx0-34,gy0-22,gx1-gx0+46,gy1-gy0+58,{shadow:false});
      S.draw.text(c,"R en fonction de φ",gx0-26,gy0-10,{size:11,color:P.grey,align:"left"});
      S.draw.line(c,gx0,gy1,gx1,gy1,P.axis,1.3); S.draw.line(c,gx0,gy0,gx0,gy1,P.axis,1.3);
      [0,45,90,135,180].forEach(function(d){ S.draw.line(c,G(d),gy1-3,G(d),gy1+3,P.axis,1); S.draw.text(c,d+"°",G(d),gy1+14,{size:10.5,color:P.grey}); });
      S.draw.text(c,F(A+B,0),gx0-6,Y(A+B),{size:10.5,color:P.grey,align:"right"}); S.draw.text(c,F(Math.abs(A-B),0),gx0-6,Y(Math.abs(A-B)),{size:10.5,color:P.grey,align:"right"});
      S.draw.line(c,gx0,Y(A+B),gx1,Y(A+B),P.grid,1,[3,3]); S.draw.line(c,gx0,Y(Math.abs(A-B)),gx1,Y(Math.abs(A-B)),P.grid,1,[3,3]);
      ctx.save(); ctx.strokeStyle=P.acc; ctx.lineWidth=2.6; ctx.beginPath(); for(var d=0;d<=180;d+=2){ var yy=Y(Rf(A,B,d)); d?ctx.lineTo(G(d),yy):ctx.moveTo(G(d),yy); } ctx.stroke(); ctx.restore();
      S.draw.line(c,G(ph.value),Y(R),G(ph.value),gy1,S.draw.tint(P.amber,.7),1.3,[3,3]);
      M.handle(c,G(ph.value),Y(R),P.red,7);
      var ang=Math.atan2(Ry,Rx)/D2R;
      ro.set(0,F(R,1)+" N"); ro.set(1,R<1e-6?"—":F(ang,1)+"°"); ro.set(2,F(A+B,0)+" N");
      var msg;
      if(ph.value===0) msg="φ = 0° : forces alignées dans le même sens. R = F₁ + F₂, c'est le tir à la corde d'une même équipe.";
      else if(ph.value===180) msg="φ = 180° : forces opposées. R = |F₁ − F₂| = "+F(Math.abs(A-B),0)+" N"+(A===B?" : équilibre, R = 0.":" : l'équipe la plus forte l'emporte.");
      else if(ph.value===90) msg="φ = 90° : R² = F₁² + F₂² (théorème de Pythagore).";
      else msg="R < F₁ + F₂ : les forces « se gênent » dès qu'elles ne sont pas alignées.";
      nt.set(msg,ph.value===0?"ok":"");
    });
  }
});
})();
