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
function comp(x,y){ return "("+F(x,2)+" ; "+F(y,2)+")"; }
function snap(v,lo,hi){ return Math.max(lo,Math.min(hi,Math.round(v))); }

/* <v8 m4-c08-somme> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : u et v mis bout à bout, l'égalité en colonnes se complète, les longueurs se comparent */
var M = D.M, H = 620;
SFA.sim({
  id:"m4-c08-somme", ch:"c08", tag:"Manipuler",
  titre:"Somme de deux vecteurs",
  resume:"On place v au bout de u : la somme va du départ à l'arrivée, et ses coordonnées s'additionnent.",
  but:"Attrape la pointe de u (bleu) ou de v (orange) et regarde l'égalité du haut : les coordonnées s'additionnent une à une. Compare ensuite les deux longueurs du bas : elles ne sont égales que si u et v vont dans le même sens.",
  aRetenir:"Si u(a ; b) et v(c ; d), alors u + v a pour coordonnées (a + c ; b + d). Bout à bout : on place l'origine de v à la pointe de u ; la somme va de l'origine de u à la pointe de v. C'est aussi la diagonale du parallélogramme construit sur u et v.",
  piege:"Les normes ne s'additionnent pas : ‖u + v‖ ≤ ‖u‖ + ‖v‖, avec égalité seulement si u et v ont le même sens (ou si l'un des deux est nul).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, drag = null, u = {x:3, y:1}, v = {x:1, y:3}, vue = null;
    var mode = k.seg("Construction", [["par", "Parallélogramme"], ["bab", "Bout à bout"]], "par", stop), cp = k.toggle("Montrer les coordonnées de la somme", true, stop);
    k.button("Même sens", function(){ stop(); u = {x:2, y:1}; v = {x:4, y:2}; }); k.button("Vecteurs opposés", function(){ stop(); u = {x:3, y:2}; v = {x:-3, y:-2}; });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["u", "v", "u + v", "‖u‖ ; ‖v‖", "‖u + v‖", "‖u‖ + ‖v‖"]), nt = D.note(k);
    function stop(){ demo.stop(); } function drive(){ u = {x:3, y:1}; v = {x:1, y:3}; vue = null; }
    var TI = [[0, "Additionner deux vecteurs ?", ""], [3.2, [["On met "], ["*v*", "OR"], [" au bout de "], ["*u*", "BL"]], ""], [6.2, [["La somme : "], ["(4 ; 4)", "RO"]], ["on additionne les coordonnées : 3 + 1 et 1 + 3", "3 + 1 = 4 et 1 + 3 = 4"]], [11, [["On met "], ["*u*", "BL"], [" au bout de "], ["*v*", "OR"]], ""], [13.4, "On arrive au même point", ["la somme est la diagonale du parallélogramme", "la diagonale du parallélogramme"]],
      [16.6, [["Longueur : "], ["5,66", "RO"], [", pas 6,32"]], ["aller tout droit est plus court que faire le détour", "tout droit, c'est plus court"]], [21.2, "On les met bout à bout", "et on additionne les coordonnées une à une"]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null, bd = 28; if (!A) return; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if (type === "drag" && drag){ var x = A.ix(p.x), y = A.iy(p.y), b = G.bab && drag === "v", z = {x:D.clamp(Math.round(x - (b ? u.x : 0)), -5, 5), y:D.clamp(Math.round(y - (b ? u.y : 0)), -5, 5)}; if (drag === "u") u = z; else v = z; } if (type === "up") drag = null; });
    /* colonne de coordonnées entre parenthèses ; renvoie sa largeur */
    function colonne(ctx, a, b, x, y, s, col, on){ var z = s * 0.8, w = Math.max(M.w(ctx, a, z), M.w(ctx, b, z), s * 0.4), q = s * 0.3, h = s * 0.98; if (on){ M.T(ctx, a, x + q + w / 2, y - s * 0.46, {s:z, c:col, a:"center"}); M.T(ctx, b, x + q + w / 2, y + s * 0.46, {s:z, c:col, a:"center"}); D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = Math.max(1.5, s * 0.055); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + q * 0.8, y - h); ctx.quadraticCurveTo(x - q * 0.35, y, x + q * 0.8, y + h); ctx.moveTo(x + q * 1.2 + w, y - h); ctx.quadraticCurveTo(x + q * 2.35 + w, y, x + q * 1.2 + w, y + h); ctx.stroke(); ctx.restore(); }); } return w + 2 * q; }
    function egalite(ctx, L, cx, y, s, mx){ function go(x, on){ var x0 = x; L.forEach(function(q){ if (q.k) x += colonne(ctx, q.k[0], q.k[1], x, y, s, q.c, on); else { var w = M.eqb(ctx, [q], s).w; if (on) M.eq(ctx, [q], x, y, {s:s, a:"left"}); x += w; } }); return x - x0; } var w = go(0, 0); while (w > mx && s > 16){ s -= 0.5; w = go(0, 0); } go(cx - w / 2, 1); }
    /* fenêtre du repère : tous les points, sans bouger pendant qu'on glisse */
    function cadre(W, T, B){ var s = {x:u.x + v.x, y:u.y + v.y}, P = [{x:0, y:0}, u, v, s], L = W - 52, h = B - T, a = Math.min.apply(0, P.map(function(p){ return p.x; })) - 1, b = Math.max.apply(0, P.map(function(p){ return p.x; })) + 1.3, d = Math.min.apply(0, P.map(function(p){ return p.y; })) - 1, e = Math.max.apply(0, P.map(function(p){ return p.y; })) + 0.7, U = Math.min(L / (b - a), h / (e - d), 62); return {x:(a + b) / 2, y:(d + e) / 2, U:U}; }
    /* titre où les vecteurs u et v portent leur flèche */
    function tete(ctx, W, big, small, al){ M.head(ctx, W, big, small, al); if (typeof big === "string") return; var s = W < 420 ? 25 : 29, x = 20, tw = function(){ return big.reduce(function(a, p){ return a + M.w(ctx, p[0], s, "b"); }, 0); }; while (s > 17 && tw() > W - 40) s -= 0.5; ctx.save(); if (al != null) ctx.globalAlpha *= al; big.forEach(function(p){ var w = M.w(ctx, p[0], s, "b"); if (/^\*[uv]\*$/.test(p[0])) M.fl(ctx, x + 1, 34 - s * 0.5, x + w + 2, 34 - s * 0.5, p[1], Math.max(1.3, s * 0.07), s * 0.32); x += w; }); ctx.restore(); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), sx = u.x + v.x, sy = u.y + v.y, nu = Math.hypot(u.x, u.y), nv = Math.hypot(v.x, v.y), ns = Math.hypot(sx, sy), nul = !sx && !sy, meme = Math.abs(nu + nv - ns) < 1e-9, n0 = function(z){ return D.fx(z, 0); }, ent = function(z){ return Math.abs(z - Math.round(z * 100) / 100) < 1e-9; }, f2 = function(z){ return ent(z) ? D.nz(z, 2) : D.fx(z, 2); }, plat = nu > 0 && nv > 0 && u.x * v.y === u.y * v.x, contre = plat && u.x * v.x + u.y * v.y < 0; if (!drag) G.bab = mode.value === "bab" || plat;
      var q1 = on ? D.ease(D.u(t, 3.4, 4.8)) : 1, qs = on ? D.ease(D.u(t, 4.9, 6.1)) : 1, kS = !on || t >= 6.2, qp = on ? D.ease(D.u(t, 11.5, 13.3)) : 1, kN = !on || t >= 16.6, par = on ? t >= 11.3 : !G.bab, ou = function(a){ return a ? "= " : "≈ "; };
      M.page(ctx, W, H);
      if (on) tete(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, nul ? "La somme est le vecteur nul" : [["La somme : "], ["(" + n0(sx) + " ; " + n0(sy) + ")", "RO"]], nul ? "vecteurs opposés : on revient au départ" : meme ? ["même sens : ici, les longueurs s'additionnent", "même sens : les longueurs s'ajoutent"] : ["tout droit, c'est plus court que les deux vecteurs bout à bout", "plus courte que le détour"]);
      egalite(ctx, [{v:"u", c:"BL"}, " + ", {v:"v", c:"OR"}, " = ", {k:[n0(u.x), n0(u.y)], c:"BL"}, " + ", {k:[n0(v.x), n0(v.y)], c:"OR"}, " = ", {k:kS ? [n0(sx), n0(sy)] : ["?", "?"], c:"RO"}], W / 2, 124, mob ? 31 : 36, W - 36);
      var T = 176, B = H - 126, C = cadre(W, T, B); if (!vue) vue = C; else if (!drag){ var z = Math.min(1, (dt || 0.016) * 7); vue = {x:D.lerp(vue.x, C.x, z), y:D.lerp(vue.y, C.y, z), U:D.lerp(vue.U, C.U, z)}; }
      var U = vue.U, hx = (W - 52) / 2 / U, hy = (B - T) / 2 / U, pas = U < 26 ? 2 : 1, xt = [], yt = [], i; for (i = Math.ceil(vue.x - hx); i <= vue.x + hx - 0.25; i++) if (i % pas === 0) xt.push([i, i ? n0(i) : null]); for (i = Math.ceil(vue.y - hy); i <= vue.y + hy - 0.2; i++) if (i % pas === 0) yt.push([i, i ? n0(i) : null]);
      var A = G.A = M.axes(ctx, {L:26, R:W - 26, T:T, B:B, x0:vue.x - hx, x1:vue.x + hx, y0:vue.y - hy, y1:vue.y + hy, xt:xt, yt:yt, quad:true, s:13.5}), P = function(x, y){ return [A.X(x), A.Y(y)]; }, O = P(0, 0), pU = P(u.x, u.y), pV = P(v.x, v.y), pS = P(sx, sy), mid = P(sx / 2, sy / 2);
      function part(a, f){ if (a > 0.01){ ctx.save(); ctx.globalAlpha *= a; f(); ctx.restore(); } }
      function cote(p, q, fr, dehors){ var l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / l, ny = (q[0] - p[0]) / l, e = (D.lerp(p[0], q[0], fr) - dehors[0]) * nx + (D.lerp(p[1], q[1], fr) - dehors[1]) * ny; return (Math.abs(e) < 2 ? ny > 0 : e < 0) ? [-nx, -ny] : [nx, ny]; }
      function nom(p, q, L, s, dehors, loin){ var fr = L.length > 1 ? 0.5 : 0.74, mx = D.lerp(p[0], q[0], fr), my = D.lerp(p[1], q[1], fr), l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 8) return; var n = cote(p, q, fr, dehors), nx = n[0], ny = n[1]; if (loin){ mx += nx * 4; my += ny * 20; } M.eq(ctx, L, mx + nx * (L.length > 1 ? 20 + Math.abs(nx) * 28 : 18), my + ny * (L.length > 1 ? 25 : 20) + 3, {s:s, a:"center"}); }
      var ss = mob ? 20 : 23, NU = [{v:"u", c:"BL"}], NV = [{v:"v", c:"OR"}], NS = [{v:"u", c:"RO"}, ["+", "RO"], {v:"v", c:"RO"}];
      if (par) part(on ? qp : 1, function(){ M.zone(ctx, function(x){ x.moveTo(O[0], O[1]); x.lineTo(pU[0], pU[1]); x.lineTo(pS[0], pS[1]); x.lineTo(pV[0], pV[1]); }, "RO", 0.07); });
      /* coordonnées : 3 puis 1 sur l'horizontale, 1 puis 3 sur la verticale */
      var refS = par ? [mid[0] + (pU[0] - pV[0]) / 40, mid[1] + (pU[1] - pV[1]) / 40] : pU, cS = cote(O, pS, 0.5, refS), platX = !nul && !plat && Math.abs(pS[1] - O[1]) < 44 && cS[1] * (sy >= 0 ? 1 : -1) > 0.3, platY = !nul && !plat && Math.abs(pS[0] - O[0]) < 44 && cS[0] * (sx >= 0 ? 1 : -1) > 0.3;
      if (cp.value && !nul) part(on ? D.u(t, 6.4, 7) * (1 - D.u(t, 11, 11.3)) : 1, function(){ var bas = sy >= 0 ? 1 : -1, yb = O[1] + (bas > 0 ? 35 : -20) + (platX ? 40 * bas : 0), dr = sx >= 0 ? 1 : -1, xb = pS[0] + (24 + (platY ? 58 : 0) + (G.bab && Math.abs(pS[0] - pU[0]) < 26 ? 22 : 0)) * dr, ox = u.x * v.x < 0 ? 19 * bas : 0, oy = u.y * v.y < 0 ? 26 * dr : 0;
        M.line(ctx, [[pS[0], O[1]], [pS[0], yb]], M.pale(ctx, "EN", 0.6), 1, [3, 4]); M.line(ctx, [[pS[0], pS[1]], [xb, pS[1]]], M.pale(ctx, "EN", 0.6), 1, [3, 4]);
        if (u.x) M.cote(ctx, O[0], yb, pU[0], yb, n0(u.x), "BL", 15); if (v.x) M.cote(ctx, pU[0], yb + ox, pS[0], yb + ox, n0(v.x), "OR", 15); if (u.y) M.cote(ctx, xb, O[1], xb, pU[1], n0(u.y), "BL", 15); if (v.y) M.cote(ctx, xb + oy, pU[1], xb + oy, pS[1], n0(v.y), "OR", 15); });
      /* vecteurs : ceux qui partent de O, puis leurs copies glissées */
      var dx = (pU[0] - O[0]) * q1, dy = (pU[1] - O[1]) * q1, ex = (pV[0] - O[0]) * qp, ey = (pV[1] - O[1]) * qp, bab = !on && G.bab; G.h = [];
      /* vecteurs alignés : la somme, et v s'il revient en arrière, sont décalés d'un trait pour rester visibles */
      var nx = 0, ny = 0; if (plat && bab){ nx = (pU[1] - O[1]) / nu / U; ny = -(pU[0] - O[0]) / nu / U; if (ny > 0 || (!ny && nx < 0)){ nx = -nx; ny = -ny; } } var vo = contre ? 9 : 0, pA = function(p, e){ return [p[0] + nx * e, p[1] + ny * e]; }, Uv = pA(pU, vo), Sv = pA(pS, vo), Os = pA(O, -11), Ss = pA(pS, -11), haut = pA(O, -1e4), bas0 = pA(O, 1e4);
      if (!bab && nv) M.fl(ctx, O[0], O[1], pV[0], pV[1], on && q1 > 0.02 && !par ? M.pale(ctx, "OR", 0.55) : "OR", 3); if (nu) M.fl(ctx, O[0], O[1], pU[0], pU[1], "BL", 3);
      if (plat && bab) M.fl(ctx, Uv[0], Uv[1], Sv[0], Sv[1], "OR", 3); else if ((on ? q1 > 0.02 : 1) && nv) M.fl(ctx, O[0] + dx, O[1] + dy, pV[0] + dx, pV[1] + dy, par && !on ? M.pale(ctx, "OR", 0.35) : "OR", par && !on ? 2 : 3); if (par && nu && (on ? qp > 0.02 : 1)) M.fl(ctx, O[0] + ex, O[1] + ey, pU[0] + ex, pU[1] + ey, on ? "BL" : M.pale(ctx, "BL", 0.35), on ? 3 : 2);
      if (plat && bab && !nul) M.fl(ctx, Os[0], Os[1], Ss[0], Ss[1], "RO", 4); else if (!nul && qs > 0.01) M.fl(ctx, O[0], O[1], D.lerp(O[0], pS[0], qs), D.lerp(O[1], pS[1], qs), "RO", 4);
      M.pt(ctx, O[0], O[1], "EN", 4);
      if (on && t < 3.2){ var g = D.ease((t * 0.55) % 1); M.pt(ctx, D.lerp(O[0], pU[0], g), D.lerp(O[1], pU[1], g), "BL", 5); M.pt(ctx, D.lerp(O[0], pV[0], g), D.lerp(O[1], pV[1], g), "OR", 5); }
      /* marcheur : u puis v, et tout droit */
      if (on && t > 16.8 && t < 21){ var w = D.u(t, 17, 20.4) * (nu + nv), a = w < nu ? D.lerp(0, 1, w / nu) : 1, b = w < nu ? 0 : (w - nu) / nv, r = Math.min(1, w / ns); M.pt(ctx, A.X(u.x * a + v.x * b), A.Y(u.y * a + v.y * b), b ? "OR" : "BL", 7); M.pt(ctx, A.X(sx * r), A.Y(sy * r), "RO", 7); }
      if (plat && bab){ nom(O, pU, NU, ss, contre ? bas0 : haut); nom(Uv, Sv, NV, ss, haut); if (!nul) nom(Os, Ss, NS, ss, bas0); } else { if (nu) nom(O, pU, NU, ss, mid); if (nv) (on ? q1 > 0.97 && !par : bab) ? nom(pU, pS, NV, ss, mid) : on && q1 > 0.02 && q1 <= 0.97 ? nom([O[0] + dx, O[1] + dy], [pV[0] + dx, pV[1] + dy], NV, ss, [-1e4, O[1]]) : nom(O, pV, NV, ss, mid);
      if (!nul && qs > 0.97) nom(O, pS, NS, ss, refS, platX); }
      if (!on){ M.poi(ctx, pU[0], pU[1], "BL", 8, drag ? null : T0); var pv = plat && bab ? Sv : bab ? pS : pV; M.poi(ctx, pv[0], pv[1], "OR", 8, drag ? null : T0 + 0.6); G.h = [["u", pU[0], pU[1]], ["v", pv[0], pv[1]]]; }
      /* longueurs : u puis v mis à plat, et la somme */
      var y1 = H - 89, y2 = H - 58, xl = mob ? 98 : 118, xr = W - 76, e = (xr - xl) / Math.max(6.4, nu + nv), sb = mob ? 16 : 17.5; M.eq(ctx, ["‖", {v:"u"}, "‖ + ‖", {v:"v"}, "‖"], 20, y1, {s:sb, a:"left"}); M.eq(ctx, ["‖", {v:"u"}, " + ", {v:"v"}, "‖"], 20, y2, {s:sb, a:"left", c:"RO"});
      function seg(a, b, y, col){ if (b - a < 1) return; M.line(ctx, [[a, y], [b, y]], col, 4); [a, b].forEach(function(x){ M.line(ctx, [[x, y - 6], [x, y + 6]], col, 2); }); } seg(xl, xl + nu * e, y1, "BL"); seg(xl + nu * e, xl + (nu + nv) * e, y1, "OR"); if (!on || qs > 0.97) seg(xl, xl + ns * e, y2, "RO");
      M.T(ctx, kN ? ou(ent(nu + nv)) + f2(nu + nv) : "?", W - 20, y1, {s:sb, a:"right"}); M.T(ctx, kN ? ou(ent(ns)) + f2(ns) : "?", W - 20, y2, {s:sb, a:"right", c:"RO"});
      M.leg(ctx, W, H - 24, [[mob ? "premier" : "premier vecteur", "BL"], [mob ? "second" : "second vecteur", "OR"], ["leur somme", "RO"]], mob ? 14 : 15.5); V.end();
      var co = function(a, b){ return "(" + n0(a) + " ; " + n0(b) + ")"; }; ro.set(0, co(u.x, u.y)); ro.set(1, co(v.x, v.y)); ro.set(2, kS ? co(sx, sy) : "?"); ro.set(3, f2(nu) + " ; " + f2(nv)); ro.set(4, kN ? f2(ns) : "?"); ro.set(5, kN ? f2(nu + nv) : "?");
      nt(!kS ? "L'origine de v vient se placer à la pointe de u, sans tourner : c'est toujours le même vecteur." : !kN ? "On additionne les coordonnées une à une : (" + n0(u.x) + " + " + (v.x < 0 ? "(" + n0(v.x) + ")" : n0(v.x)) + " ; " + n0(u.y) + " + " + (v.y < 0 ? "(" + n0(v.y) + ")" : n0(v.y)) + ") = " + co(sx, sy) + "." : nu === 0 || nv === 0 ? "Un des deux vecteurs est nul : la somme est l'autre vecteur." : meme ? "Égalité ‖u + v‖ = ‖u‖ + ‖v‖ : u et v ont la même direction et le même sens." : nul ? "v = −u : la somme est le vecteur nul, alors que ‖u‖ + ‖v‖ ne l'est pas." : "‖u + v‖ < ‖u‖ + ‖v‖ : u et v n'ont pas le même sens. Aligne-les pour que les deux longueurs soient égales.", meme && kN ? "ok" : ""); }
    k.draw(function(){ render(); }); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c08-somme> */

/* ---------- translation ---------- */
/* <v8 m4-c08-translation> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : un portique à deux axes déplace une plaque sans la tourner ; p et q sont ses deux courses */
var H = 620, F = function(z){ return D.fx(z, 0); }, CO = function(a, b){ return "(" + F(a) + " ; " + F(b) + ")"; }, BL = "#1f5fbf", VE = "#0f7a5c", OR = "#c2570a";
/* bandeau : question en grand (deux lignes si l'écran est étroit) ; titre de passage sans sous-titre, centré en hauteur */
function question(ctx, W, L){ var s = 28, j = L.join(" "); D.card(ctx, 10, 10, W - 20, 72); if (D.tw(ctx, j, s, 800) <= W - 44) D.T(ctx, j, W / 2, 46, {s:s, w:800}); else { s = 26; while (Math.max(D.tw(ctx, L[0], s, 800), D.tw(ctx, L[1], s, 800)) > W - 44) s -= 0.5; D.T(ctx, L[0], W / 2, 32, {s:s, w:800}); D.T(ctx, L[1], W / 2, 61, {s:s, w:800}); } }
function passage(ctx, W, P, al){ var s = W < 420 ? 24 : 28; while (s > 18 && D.segW(ctx, P, s) > W - 48) s -= 0.5; D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= al; D.seg(ctx, P, 24, 46, s, "left"); ctx.restore(); }
/* vecteur t : comme D.M.nomvec, avec la flèche 3 px plus haut et un peu plus longue, pour ne pas lire « f » */
function nomT(ctx, x, y, s, c){ var M = D.M, w = M.w(ctx, "*t*", s), h = y - s * 0.56 - 3; M.T(ctx, "*t*", x, y, {s:s, c:c}); M.fl(ctx, x - 1, h, x + w + 5, h, c, Math.max(1.2, s * 0.075), s * 0.34); return w; }
SFA.sim({
  id:"m4-c08-translation", ch:"c08", tag:"Manipuler",
  titre:"Translation de vecteur t",
  resume:"Une machine fait glisser une plaque triangulaire : chaque point se déplace du même vecteur.",
  but:"Attrape la plaque verte et glisse-la, ou règle p et q : ce sont les deux courses de la machine. Compare le départ (bleu) et l'arrivée (vert) de chaque sommet dans le tableau. Le bouton « Nouvelle cible » te donne une position à atteindre : lis ensuite le vecteur t.",
  aRetenir:"La translation de vecteur t(p ; q) envoie M(x ; y) sur M'(x + p ; y + q), c'est-à-dire que le vecteur MM' est égal au vecteur t. Tous les points ont le même déplacement : ABB'A' est un parallélogramme. Les longueurs et les angles sont conservés, la figure ne tourne pas.",
  piege:"Le vecteur MM' se calcule dans l'ordre arrivée moins départ : (xM' − xM ; yM' − yM). Dans l'autre ordre, tu trouves l'opposé du vecteur t, le chemin du retour.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, drag = null, P = [["A", -5, -2], ["B", -2, 1], ["C", -4, -4]], gx = -11 / 3, gy = -5 / 3, cur = {p:0, q:0}, hd = {x:3.4, y:4.2};
    var p = k.slider("p (déplacement horizontal)", -2, 6, 1, 2, "", stop), q = k.slider("q (déplacement vertical)", -2, 4, 1, 1, "", stop), cibles = [[5, 3], [-1, 4], [6, -2], [3, 2], [2, -1]], ci = -1;
    k.button("Nouvelle cible", function(){ stop(); do { ci = (ci + 1) % cibles.length; } while (cibles[ci][0] === +p.value && cibles[ci][1] === +q.value); }, true); k.button("Revenir au départ", function(){ stop(); p.set(0); q.set(0); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Vecteur t", "A → A'", "B → B'", "C → C'", "Longueur ‖t‖", "AB ; A'B'"]), nt = D.note(k), MV = [3.1, 5.8];
    function stop(){ demo.stop(); }
    function drive(t){ ci = -1; var u = D.ease(D.u(t, MV[0], MV[1])), a = D.ease(D.u(t, 0.3, 2.5)); cur = {p:5 * u, q:3 * u}; hd = {x:D.lerp(3.4, gx, a) + cur.p, y:D.lerp(4.2, gy, a) + cur.q}; p.set(Math.round(cur.p)); q.set(Math.round(cur.q)); }
    var TI = [[0, ["Que fait", "une translation ?"]], [3.1, "La plaque glisse sans tourner"], [5.9, [["Chaque point : "], ["+5 et +3", OR]], ["C (−4 ; −4) arrive en C' (1 ; −1)"]], [11, [["ABB'A' : "], ["un parallélogramme", OR]], ["les vecteurs AA' et BB' sont égaux"]], [15.4, "Même forme, même taille", ["AB et A'B' mesurent environ 4,24"]], [20, [["Elle déplace tout de "], ["(5 ; 3)", OR]], ["le même vecteur pour tous les points de la plaque", "le même vecteur pour tous les points"]]];
    function dedans(z){ var L = P.map(function(m){ return [G.X(m[1] + cur.p), G.Y(m[2] + cur.q)]; }), s = 0, i, a, b, d = 1e9; for (i = 0; i < 3; i++){ a = L[i]; b = L[(i + 1) % 3]; s += (b[0] - a[0]) * (z.y - a[1]) - (b[1] - a[1]) * (z.x - a[0]) > 0 ? 1 : -1; d = Math.min(d, Math.hypot(z.x - a[0], z.y - a[1])); } return Math.abs(s) === 3 || d < 24; }
    c.pointer(function(type, e){ if (!G.X) return; var z = V.pt(e), h = dedans(z); if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; } if (type === "down" && h){ stop(); drag = {x:z.x, y:z.y, p:+p.value, q:+q.value}; c.cv.style.cursor = "grabbing"; } if (type === "drag" && drag){ p.set(D.clamp(Math.round(drag.p + (z.x - drag.x) / G.U), -2, 6)); q.set(D.clamp(Math.round(drag.q - (z.y - drag.y) / G.U), -2, 4)); } if (type === "up") drag = null; });
    function tri(ctx, L){ ctx.beginPath(); L.forEach(function(z, i){ ctx[i ? "lineTo" : "moveTo"](z[0], z[1]); }); ctx.closePath(); }
    /* profilé d'aluminium, chariot : toujours en D.raw */
    function profil(ctx, x, y, w, h, dk){ var v = h > w, a = dk ? ["#5b6d8a", "#8a9cb8", "#3d4d68"] : ["#c3ccd8", "#f6f8fb", "#9fabbb"]; D.rr(ctx, x, y, w, h, 4); ctx.fillStyle = v ? D.lin(ctx, x, 0, x + w, 0, [[0, a[0]], [0.35, a[1]], [1, a[2]]]) : D.lin(ctx, 0, y, 0, y + h, [[0, a[0]], [0.35, a[1]], [1, a[2]]]); ctx.fill(); ctx.strokeStyle = dk ? "rgba(0,0,0,.35)" : "rgba(40,60,90,.28)"; ctx.lineWidth = 0.8; ctx.stroke(); }
    function bloc(ctx, x, y, w, h, dk){ ctx.save(); ctx.shadowColor = "rgba(10,25,50,.35)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; D.rr(ctx, x - w / 2, y - h / 2, w, h, 5); ctx.fillStyle = D.lin(ctx, 0, y - h / 2, 0, y + h / 2, dk ? [[0, "#4d6a93"], [1, "#263b5b"]] : [[0, "#54657f"], [1, "#2b3950"]]); ctx.fill(); ctx.restore(); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), tp = +p.value, tq = +q.value, i;
      if (!on){ var z = Math.min(1, (dt || 0.016) * 12); cur.p = D.lerp(cur.p, tp, z); cur.q = D.lerp(cur.q, tq, z); if (Math.abs(cur.p - tp) + Math.abs(cur.q - tq) < 0.01) cur = {p:tp, q:tq}; hd = {x:gx + cur.p, y:gy + cur.q}; }
      var kT = !on || t >= 5.9, cib = !on && ci >= 0 ? cibles[ci] : null, hit = cib && cib[0] === tp && cib[1] === tq, L = Math.hypot(tp, tq), l2 = Math.abs(L - Math.round(L)) < 1e-9 ? F(L) : D.fx(L, 2);
      var alt = 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25); if (on && !h[0]) question(ctx, W, h[1]); else if (on && !h[2]) passage(ctx, W, [[h[1]]], alt); else if (on) D.head(ctx, W, h[1], h[2], null, alt); else D.head(ctx, W, hit ? [["Cible atteinte : "], [CO(tp, tq), VE]] : [["Vecteur t : "], [CO(tp, tq), OR]], tp || tq ? "chaque point se déplace du même vecteur" : "vecteur nul : la plaque ne bouge pas");
      /* plan de travail */
      var x0 = -8.1, x1 = 4.9, y0 = -6.6, y1 = 5.6, U = G.U = Math.min((W - 56) / (x1 - x0), (mob ? 318 : 360) / (y1 - y0)), pw = U * (x1 - x0), ph = U * (y1 - y0), L0 = (W - pw) / 2 + 11, Tt = 106, X = G.X = function(v){ return L0 + (v - x0) * U; }, Y = G.Y = function(v){ return Tt + (y1 - v) * U; };
      D.card(ctx, 10, 90, W - 20, ph + 50, 14);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#111d31" : D.lin(ctx, 0, Tt, 0, Tt + ph, [[0, "#f3f6fa"], [1, "#e7ecf3"]]); ctx.fillRect(L0, Tt, pw, ph); var g = dk ? "rgba(150,180,230,.13)" : "rgba(40,70,120,.11)"; for (i = -8; i <= 4; i++) D.line(ctx, [[X(i), Tt], [X(i), Tt + ph]], g, 1); for (i = -6; i <= 5; i++) D.line(ctx, [[L0, Y(i)], [L0 + pw, Y(i)]], g, 1); });
      D.line(ctx, [[X(0), Tt + 4], [X(0), Tt + ph - 4]], dk ? "#7f8da3" : "#8b98aa", 1.4); D.line(ctx, [[L0 + 4, Y(0)], [L0 + pw - 4, Y(0)]], dk ? "#7f8da3" : "#8b98aa", 1.4);
      for (i = -8; i <= 4; i++) if (!mob || i % 2 === 0) D.T(ctx, F(i), X(i), Tt + ph + 22, {s:12.5, w:700, c:D.MUT}); for (i = -6; i <= 5; i++) if (!mob || i % 2 === 0) D.T(ctx, F(i), L0 - 15, Y(i), {s:12.5, w:700, c:D.MUT});
      var A0 = P.map(function(m){ return [X(m[1]), Y(m[2])]; }), I = P.map(function(m){ return [X(m[1] + cur.p), Y(m[2] + cur.q)]; }), part = function(a, f){ if (a > 0.01){ ctx.save(); ctx.globalAlpha *= a; f(); ctx.restore(); } }, bouge = Math.abs(cur.p) + Math.abs(cur.q) > 0.02, al = function(a, b){ return on ? Math.min(D.u(t, a, a + 0.5), 1 - D.u(t, b - 0.3, b)) : 0; };
      /* cible */
      if (cib){ var C = P.map(function(m){ return [X(m[1] + cib[0]), Y(m[2] + cib[1])]; }); ctx.save(); ctx.setLineDash([7, 5]); ctx.lineWidth = 2.4; ctx.strokeStyle = hit ? VE : D.MUT; tri(ctx, C); ctx.stroke(); ctx.restore(); if (!hit) D.T(ctx, "cible", (C[0][0] + C[1][0] + C[2][0]) / 3, (C[0][1] + C[1][1] + C[2][1]) / 3, {s:13.5, c:D.MUT, halo:true}); }
      /* départ : empreinte bleue */
      ctx.save(); ctx.fillStyle = D.rgba(D.nt(ctx, BL), 0.16); ctx.strokeStyle = BL; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); tri(ctx, A0); D.raw(ctx, function(){ ctx.fill(); }); ctx.stroke(); ctx.restore();
      part(al(11, 15.4), function(){ ctx.save(); ctx.fillStyle = D.rgba(D.nt(ctx, OR), 0.22); tri(ctx, [A0[0], A0[1], I[1]].concat([I[0]])); D.raw(ctx, function(){ ctx.fill(); }); ctx.strokeStyle = OR; ctx.lineWidth = 2.4; tri(ctx, [A0[0], A0[1], I[1], I[0]]); ctx.stroke(); ctx.restore(); });
      /* portique : sous la plaque, ses montants à moitié transparents */
      var bx = X(D.clamp(hd.x, x0 + 0.5, x1 - 0.5)), by = Y(hd.y); D.raw(ctx, function(){ profil(ctx, L0 - 4, Tt - 10, pw + 8, 10, dk); profil(ctx, L0 - 4, Tt + ph, pw + 8, 10, dk); ctx.save(); ctx.globalAlpha *= 0.5; profil(ctx, bx - 8, Tt - 6, 5, ph + 12, dk); profil(ctx, bx + 3, Tt - 6, 5, ph + 12, dk); ctx.restore(); bloc(ctx, bx, Tt - 5, 30, 16, dk); bloc(ctx, bx, Tt + ph + 5, 30, 16, dk); var g = mob ? 0.72 : 0.84; bloc(ctx, bx, by, 30 * g, 27 * g, dk); D.disc(ctx, bx, by, 8.5 * g, dk ? "#101a2b" : "#1b2740"); D.disc(ctx, bx, by, 6 * g, "#e8a23a"); D.disc(ctx, bx - 1.8 * g, by - 2 * g, 2 * g, "rgba(255,255,255,.75)"); });
      /* la plaque : soulevée pendant le mouvement, posée ensuite */
      var lift = on ? D.u(t, 3, 3.4) * (1 - D.u(t, 5.8, 6.2)) : drag || Math.abs(cur.p - tp) + Math.abs(cur.q - tq) > 0.02 ? 1 : 0; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.6)" : "rgba(15,40,60," + (0.28 - 0.06 * lift) + ")"; ctx.shadowBlur = 7 + 12 * lift; ctx.shadowOffsetX = 2 + 7 * lift; ctx.shadowOffsetY = 3 + 10 * lift; var a = I[1], b = I[2]; ctx.fillStyle = D.lin(ctx, a[0], a[1], b[0], b[1], dk ? [[0, "#3fae8a"], [0.5, "#23785d"], [1, "#1b6049"]] : [[0, "#8fdcc0"], [0.48, "#45b28e"], [1, "#2a9273"]]); ctx.globalAlpha *= 0.94; tri(ctx, I); ctx.fill(); ctx.restore(); ctx.save(); tri(ctx, I); ctx.clip(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 5; tri(ctx, I.map(function(z){ return [z[0] + 1, z[1] + 2]; })); ctx.stroke(); ctx.restore(); ctx.strokeStyle = dk ? "#7fe0bd" : "#0f7a5c"; ctx.lineWidth = 2; ctx.lineJoin = "round"; tri(ctx, I); ctx.stroke(); });
      /* vecteurs */
      if (bouge) [0, 1, 2].forEach(function(j){ part(on && t > 15.4 && t < 20 ? 0.28 : 1, function(){ D.raw(ctx, function(){ D.arrow(ctx, A0[j][0], A0[j][1], I[j][0], I[j][1], dk ? "rgba(13,22,38,.8)" : "rgba(255,255,255,.85)", 6.4, 15); }); D.arrow(ctx, A0[j][0], A0[j][1], I[j][0], I[j][1], OR, 3, 12); }); });
      /* courses horizontale et verticale, sur le sommet du bas */
      if (bouge) part(on ? al(5.9, 11) : 1, function(){ var a = A0[2], b = I[2], s = mob ? 14 : 15.5, v = tq >= 0 ? 1 : -1; if (!tp || !tq) return; D.line(ctx, [a, [b[0], a[1]], b], OR, 1.8, [5, 4]); D.T(ctx, (tp > 0 ? "+" : "") + F(tp), (a[0] + b[0]) / 2, a[1] + 13 * v, {s:s, w:800, c:OR, halo:true}); D.T(ctx, (tq > 0 ? "+" : "") + F(tq), b[0] + (tp > 0 ? 9 : -9), (a[1] + b[1]) / 2, {s:s, w:800, c:OR, a:tp > 0 ? "left" : "right", halo:true}); });
      /* côté AB et son image */
      part(al(15.4, 20), function(){ [[A0, BL, "AB = ", -1], [I, VE, "A'B' = ", -1]].forEach(function(z){ var a = z[0][0], b = z[0][1]; D.line(ctx, [a, b], z[1], 5); D.tag(ctx, "4,24", (a[0] + b[0]) / 2 - 24, (a[1] + b[1]) / 2 - 14, {s:mob ? 13 : 14, c:z[1]}); }); });
      /* nom d'un sommet : dans la direction la plus libre (côtés, vecteur, courses évités) */
      function loin(L, j, d, sens){ var z = L[j], ev = [L[(j + 1) % 3], L[(j + 2) % 3]].map(function(e){ return Math.atan2(e[1] - z[1], e[0] - z[0]); }), best = 0, bs = -1, a, m; if (tp || tq){ ev.push(Math.atan2(-tq * sens, tp * sens)); if (j === 2 && tp && tq) ev.push(sens > 0 ? (tp > 0 ? 0 : Math.PI) : (tq > 0 ? Math.PI / 2 : -Math.PI / 2)); } for (a = 0; a < 6.28; a += 0.13){ m = 9; ev.forEach(function(e){ var q = Math.abs(a - e) % 6.2832; m = Math.min(m, q > Math.PI ? 6.2832 - q : q); }); if (m > bs + 1e-6){ bs = m; best = a; } } return [z[0] + Math.cos(best) * d, z[1] + Math.sin(best) * d]; }
      P.forEach(function(m, j){ D.dot(ctx, A0[j][0], A0[j][1], BL, 4.5); if (bouge || !on) D.dot(ctx, I[j][0], I[j][1], VE, on ? 4.5 : 6); var a = loin(A0, j, 16, 1), b = loin(I, j, 18, -1); D.T(ctx, m[0], a[0], a[1], {s:mob ? 15 : 17, w:800, c:BL, halo:true}); if (bouge && (on ? t >= MV[1] : Math.hypot(cur.p, cur.q) >= 1)) D.T(ctx, m[0] + "'", b[0], b[1], {s:mob ? 15 : 17, w:800, c:VE, halo:true}); });
      if (!on && !drag) I.forEach(function(z, j){ D.appel(ctx, z[0], z[1], 8, VE, T0 + j * 0.3); });
      if (bouge && kT && !(on && t > 15.4 && t < 20)){ var m0 = (A0[1][0] + I[1][0]) / 2, m1 = (A0[1][1] + I[1][1]) / 2, ll = Math.hypot(I[1][0] - A0[1][0], I[1][1] - A0[1][1]) || 1, nx = (I[1][1] - A0[1][1]) / ll, ny = -(I[1][0] - A0[1][0]) / ll; if (ny > 0){ nx = -nx; ny = -ny; } var ec = ll < 120 ? 20 : 0; if (ll > 20){ var st = mob ? 13 : 14.5, tx = D.clamp(m0 + nx * (48 + ec), L0 + 54, L0 + pw - 54), ty = Math.max(Tt + 16, m1 + ny * (25 + ec)), sv = st + 5, vide = new Array(Math.ceil((D.tw(ctx, CO(tp, tq), st, 800) + st * 1.2) / sv) + 1).join("\u2003"), lw = D.tag(ctx, vide, tx, ty, {s:sv, c:OR}); nomT(ctx, tx - lw / 2 + 11, ty + 3, st + 5, "#c2570a"); D.T(ctx, CO(tp, tq), tx + lw / 2 - 10, ty + 1, {s:st, w:800, c:OR, a:"right"}); } }
      /* tableau : départ + t = arrivée */
      var yt = 90 + ph + 60, ht = H - yt - 12, cx = [0.33, 0.58, 0.83].map(function(f){ return 10 + (W - 20) * f; }), ry = [0.22, 0.5, 0.78].map(function(f){ return yt + ht * f; }), s = mob ? 14.5 : 16; D.card(ctx, 10, yt, W - 20, ht, 12); [["départ", BL], [mob ? "+" : "+ vecteur", OR], ["arrivée", VE]].forEach(function(z, j){ D.T(ctx, z[0], 22, ry[j], {s:mob ? 13 : 14, w:700, c:z[1], a:"left"}); });
      nomT(ctx, 22 + D.tw(ctx, mob ? "+" : "+ vecteur", mob ? 13 : 14, 700) + 6, ry[1] + 1, 18, "#c2570a");
      D.raw(ctx, function(){ D.line(ctx, [[22, (ry[1] + ry[2]) / 2], [W - 22, (ry[1] + ry[2]) / 2]], dk ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.18)", 1.2); });
      var vu = [!on || t >= 7.6, !on || t >= 8.8, !on || t >= 5.9]; P.forEach(function(m, j){ var o = {s:s, w:800}; o.c = BL; D.T(ctx, m[0] + " " + CO(m[1], m[2]), cx[j], ry[0], o); o.c = OR; D.T(ctx, kT ? CO(tp, tq) : "?", cx[j], ry[1], o); o.c = VE; D.T(ctx, m[0] + "' " + (vu[j] ? CO(m[1] + tp, m[2] + tq) : "?"), cx[j], ry[2], o); });
      V.end();
      ro.set(0, kT ? CO(tp, tq) : "?"); P.forEach(function(m, j){ ro.set(j + 1, CO(m[1], m[2]) + " → " + (vu[j] ? CO(m[1] + tp, m[2] + tq) : "?")); }); ro.set(4, kT ? l2 : "?"); ro.set(5, !on || t >= 15.4 ? "4,24 ; 4,24" : "4,24 ; ?");
      nt(!kT ? "Le portique avance de p sur ses rails et de q le long de la poutre : la plaque glisse sans tourner." : hit ? "Cible atteinte : chaque sommet a été déplacé de " + F(tp) + " en x et de " + F(tq) + " en y." : cib ? "Il manque " + CO(cib[0] - tp, cib[1] - tq) + " pour atteindre la cible." : tp || tq ? "Les vecteurs AA', BB' et CC' sont égaux : arrivée moins départ donne " + CO(tp, tq) + " pour chaque sommet." : "Vecteur nul (0 ; 0) : chaque point est sa propre image.", hit ? "ok" : ""); }
    k.draw(function(){ render(); }); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c08-translation> */

/* ---------- Chasles ---------- */
/* <v8 m4-c08-chasles> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un drone passe par B et C, un autre va tout droit ; les coordonnées des vecteurs s'additionnent dans la carte */
var Q = D.Q, M = D.M, H = 620, K = 0.2, F = function(z){ return D.fx(z, 0); }, CO = function(v){ return "(" + F(v[0]) + " ; " + F(v[1]) + ")"; };
/* titre en grand sur une ligne, ou sur deux si la largeur manque (ou si deux = vrai) ; L1, L2 = morceaux [[texte, couleur], …] */
function grand(ctx, W, L1, L2, deux){ var n = D.dk(ctx), s = W < 420 ? 26 : 30; function f(z){ return "900 " + z + "px Mulish, system-ui, sans-serif"; } function w(L){ return L.reduce(function(a, q){ return a + ctx.measureText(q[0]).width; }, 0); }
  function lig(L, y){ var x = (W - w(L)) / 2; L.forEach(function(q){ ctx.fillStyle = n ? (q[1] ? D.nt(ctx, q[1]) : "#ffffff") : q[1] || "#10305c"; ctx.fillText(q[0], x, y); x += ctx.measureText(q[0]).width; }); }
  D.raw(ctx, function(){ ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = f(s); var U = L1.concat([[" "]], L2); if (!deux && w(U) <= W - 32) lig(U, 38); else { while (Math.max(w(L1), w(L2)) > W - 32 && s > 15){ s -= 0.5; ctx.font = f(s); } lig(L1, 28); lig(L2, 60); } ctx.restore(); }); }
SFA.sim({
  id:"m4-c08-chasles", ch:"c08", tag:"Manipuler",
  titre:"La relation de Chasles : AB + BC + CD = AD",
  resume:"Un drone passe par B et C, un autre vole tout droit de A à D : leurs déplacements sont égaux.",
  but:"Glisse les balises A, B, C, D sur les champs. Le drone qui passe par toutes les balises et celui qui va tout droit ont toujours le même déplacement total. Essaie aussi « Piège » : le vecteur AB suivi du vecteur CB ne donne pas AC. Glisse la maquette pour la tourner.",
  aRetenir:"Relation de Chasles, avec des vecteurs : AB + BC = AC, et plus généralement AB + BC + CD = AD. Les coordonnées de AB sont (xB − xA ; yB − yA) : arrivée moins départ. BA = −AB.",
  piege:"Les vecteurs doivent s'enchaîner : la fin de l'un est le début du suivant. AB + CB n'est pas égal à AC : il faut AB + BC. Et attention, l'égalité porte sur les vecteurs, pas sur les longueurs : le détour reste plus long.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, TL = 0, G = {}, mem = {}, drag = -1, orb = Q.orbite(c), nm = ["A", "B", "C", "D"], tou = false;
    var init = function(){ return [{x:-5, y:-2}, {x:-1, y:4}, {x:3, y:2}, {x:5, y:-4}]; }, pts = init();
    var mode = k.seg("Chaîne", [["3", "AB + BC + CD"], ["2", "AB + BC"], ["trap", "Piège AB + CB"]], "3", function(){ stop(); TL = 0; });
    k.button("Remettre les balises", function(){ stop(); pts = init(); });
    var demo = D.demo(k, function(){ orb.remet(); tou = false; mode.set && mode.set("3"); drive(0); }), ro = k.readouts(["1er vecteur", "2e vecteur", "3e vecteur", "Somme", "Vecteur direct", "Verdict"]), nt = D.note(k);
    function stop(){ if (demo.on){ pts.forEach(function(q){ q.x = Math.round(q.x); q.y = Math.round(q.y); }); TL = 0; } demo.stop(); }
    /* étapes de la démo : trois vols, le vol direct, puis B qui se déplace */
    var E = [[3.1, 4.9], [5.1, 6.6], [6.8, 8.9]], DI = [9.7, 12.2], MB = [17.3, 19.3];
    function drive(t){ var u = D.ease(D.u(t, MB[0], MB[1])); pts = init(); pts[1] = {x:-1 + 3 * u, y:4 + u}; }
    var TI = [[0], [3.1, "De A à B, puis C, puis D"], [9.5, "Un autre drone va tout droit"], [12.2, [["Même total : "], ["(10 ; −2)", "#c8372d"]], ["4 + 4 + 2 = 10 et 6 − 2 − 6 = −2"]], [17.3, "On déplace B"], [19.3, "Le total ne change pas", ["seuls les deux premiers vecteurs ont changé", "seuls deux vecteurs ont changé"]], [22.2, "Trois vols en valent un seul", "de A à D : c'est la relation de Chasles"]];
    c.pointer(function(type, e){ var p = V.pt(e), best = -1, bd = 26; (G.h || []).forEach(function(h, i){ var d = Math.hypot(p.x - h[0], p.y - h[1]); if (d < bd){ bd = d; best = i; } });
      if (type === "down") tou = true; if (orb.geste(type, p, best >= 0 || drag >= 0 || p.y > 408)) return; if (type === "move"){ c.cv.style.cursor = best >= 0 ? "pointer" : p.y < 408 ? "grab" : "default"; return; } if (type === "down" && best >= 0){ stop(); drag = best; }
      if (type === "drag" && drag >= 0 && G.Y){ var w = G.Y.inv(p.x, p.y, 0); pts[drag] = {x:D.clamp(Math.round(w[0] / K), -6, 6), y:D.clamp(Math.round(-w[1] / K), -6, 6)}; } if (type === "up") drag = -1; });
    function colonne(ctx, a, b, cx, y, s, col){ var z = s * 0.82, w = Math.max(M.w(ctx, a, z), M.w(ctx, b, z), s * 0.4), q = s * 0.3, h = s * 0.98, x = cx - w / 2 - q; M.T(ctx, a, cx, y - s * 0.46, {s:z, c:col, a:"center"}); M.T(ctx, b, cx, y + s * 0.46, {s:z, c:col, a:"center"}); D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = Math.max(1.5, s * 0.055); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + q * 0.8, y - h); ctx.quadraticCurveTo(x - q * 0.35, y, x + q * 0.8, y + h); ctx.moveTo(x + q * 1.2 + w, y - h); ctx.quadraticCurveTo(x + q * 2.35 + w, y, x + q * 1.2 + w, y + h); ctx.stroke(); ctx.restore(); }); }
    /* drone à quatre rotors, à l'altitude z */
    function drone(x, Y, a, b, z, col, T){ var n = Y.n, g = n ? "#6f83a3" : "#2f3b4f", r = 0.17, i, L = [], w; Y.ombre(x, a, b, 0.17, 0.30 - 0.3 * z); z += 0.06; for (i = 0; i < 4; i++){ w = Math.PI / 4 + i * Math.PI / 2; L.push([a + r * Math.cos(w), b + r * Math.sin(w), i]); }
      function bras(p){ Y.tige(x, [a, b, z + 0.03], [p[0], p[1], z + 0.05], 0.034, g); Y.cyl(x, p[0], p[1], z + 0.035, 0.022, 0.045, n ? "#cfe0f6" : "#55657f"); }
      function helice(p){ Y.disque(x, p[0], p[1], z + 0.085, 0.108, n ? "#cfe0f6" : "#ffffff", 0.42); var q = Y.I(p[0], p[1], z + 0.085), s = T * 19 + p[2] * 1.3, u = 0.104; x.strokeStyle = n ? "rgba(207,224,246,.75)" : "rgba(47,59,79,.55)"; x.lineWidth = 1; x.beginPath(); x.ellipse(q[0], q[1], 0.108 * Y.rx, 0.108 * Y.ry, 0, 0, 6.2832); x.stroke(); Y.tige(x, [p[0] - u * Math.cos(s), p[1] - u * Math.sin(s), z + 0.09], [p[0] + u * Math.cos(s), p[1] + u * Math.sin(s), z + 0.09], 0.016, g); }
      L.sort(function(p, q){ return Y.prof(p[0], p[1]) - Y.prof(q[0], q[1]); }); L.slice(0, 2).forEach(bras); L.slice(0, 2).forEach(helice); Y.cyl(x, a, b, z - 0.055, 0.04, 0.05, n ? "#93a4bd" : "#3a475c"); Y.boite(x, a - 0.075, b - 0.06, z, 0.15, 0.12, 0.075, col); Y.boite(x, a - 0.045, b - 0.035, z + 0.075, 0.09, 0.07, 0.02, D.shade(col, 0.35)); L.slice(2).forEach(bras); L.slice(2).forEach(helice); }
    function champs(x, Y){ var n = Y.n, f = function(h){ return n ? D.shade(h, -0.55) : h; }, a = 1.32; Y.socle(x, -a, a, -a, a, {sol:"#a9cf86", ep:0.14});
      [[-1.24, -1.24, -0.42, -0.30, "#e6d48c"], [-0.36, -1.24, 0.46, -0.46, "#b9d98f"], [0.52, -1.24, 1.24, -0.16, "#d9c38a"], [-1.24, -0.24, -0.62, 0.62, "#9cc777"], [-0.56, -0.40, 0.46, 0.34, "#c8e0a0"], [0.52, -0.10, 1.24, 0.66, "#a5cf84"], [-1.24, 0.68, -0.10, 1.24, "#d8cf95"], [-0.04, 0.40, 0.46, 1.24, "#a9d18c"], [0.52, 0.72, 1.24, 1.24, "#e3d08a"]].forEach(function(r){ Y.poly(x, [[r[0], r[1], 0], [r[2], r[1], 0], [r[2], r[3], 0], [r[0], r[3], 0]], f(r[4])); });
      for (var i = -6; i <= 6; i++) [[[i * K, -1.2], [i * K, 1.2]], [[-1.2, i * K], [1.2, i * K]]].forEach(function(l){ D.line(x, [Y.I(l[0][0], l[0][1], 0), Y.I(l[1][0], l[1][1], 0)], n ? "rgba(190,215,245," + (i ? 0.16 : 0.55) + ")" : "rgba(255,255,255," + (i ? 0.42 : 0.95) + ")", i ? 1 : 2.2); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), m = on ? "3" : mode.value, n = m === "3" ? 3 : 2, A = pts[0], B = pts[1], C = pts[2], DD = pts[3];
      var vec = function(a, b){ return [b.x - a.x, b.y - a.y]; }, seg = m === "3" ? [[A, B], [B, C], [C, DD]] : m === "2" ? [[A, B], [B, C]] : [[A, B], [C, B]], fin = m === "3" ? DD : C, VS = seg.map(function(s){ return vec(s[0], s[1]); }), so = VS.reduce(function(a, v){ return [a[0] + v[0], a[1] + v[1]]; }, [0, 0]), di = vec(A, fin), ok = Math.abs(so[0] - di[0]) + Math.abs(so[1] - di[1]) < 1e-6, flou = on && t > MB[0] && t < MB[1];
      var NS = m === "3" ? ["AB", "BC", "CD", "AD"] : m === "2" ? ["AB", "BC", "AC"] : ["AB", "CB", "AC"], CJ = ["#1f5fbf", "#c2570a", "#6236c4"], CN = ["#7db2ff", "#ffa25c", "#b79bff"], cs = function(i){ return i === n ? (dk ? "#ff8a80" : "#c8372d") : (dk ? CN : CJ)[i]; };
      /* avancement : vu[i] = part dessinée du vecteur i, vd = vecteur direct */
      var fl = function(a){ return D.ease(D.u(t, a[0], a[1])); }, vu = seg.map(function(s, i){ return on ? fl(E[i]) : 1; }), vd = on ? fl(DI) : 1, kn = seg.map(function(s, i){ return !on || (t >= E[i][1] && !(flou && i < 2)); }), kd = !on || t >= DI[1], kt = !on || t >= DI[1];
      Q.fond(ctx, c.W, c.H);
      if (on && !h[0]) grand(ctx, W, [["Trois vols ou un seul :"]], [["même arrivée ?"]]); else if (on) Q.head(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else if (m === "trap" && !ok) Q.head(ctx, W, [["La chaîne est cassée", "#c8372d"]], ["le premier vecteur finit en B, le second commence en C", "l'un finit en B, l'autre commence en C"]); else Q.head(ctx, W, [["Même total : "], [CO(di), "#c8372d"]], m === "trap" ? "ici B et C sont au même endroit" : n === 3 ? "par B et C, ou tout droit de A à D" : "par B, ou tout droit de A à C");
      var SS = Math.min(W / 4.66, 112), a1 = 1.32, Y = G.Y = Q.cadre(SS, W * 0.5, mob ? 238 : 246, dk, orb, [[-a1, -a1, 0.3], [a1, -a1, 0.3], [a1, a1, -0.14], [-a1, a1, -0.14]], W, 84, 404), g3 = function(p, z){ return [p.x * K, -p.y * K, z || 0]; };
      function trait(p, q, u, col){ var a = g3(p), b = g3(q), l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.1 || u * l < 0.14) return; var e = 0.1 / l, s = [D.lerp(a[0], b[0], e), D.lerp(a[1], b[1], e), 0.004], f = Math.min(u, 1 - e * 0.9), r = [D.lerp(a[0], b[0], f), D.lerp(a[1], b[1], f), 0.004]; D.line(ctx, [Y.I(s[0], s[1], s[2]), Y.I(r[0], r[1], r[2])], dk ? "rgba(10,20,36,.8)" : "rgba(255,255,255,.9)", mob ? 6.6 : 8); Y.fleche(ctx, s, r, mob ? 3.6 : 4.4, col); }
      /* position des drones */
      /* côte à côte quand ils sont ensemble (à l'arrivée, et au départ du second vol) : bleu décalé vers la droite de l'écran, rouge vers la gauche, posés au sol */
      var route, direct = null, alr = 1, ECA = 0.19, hau = 0.20, bosse = function(u){ return Math.min(1, u / 0.1, (1 - u) / 0.1); }, long = function(L, u){ var z = Math.min(L.length - 1e-6, u * L.length), i = Math.floor(z), f = D.ease(z - i); return {x:D.lerp(L[i][0].x, L[i][1].x, f), y:D.lerp(L[i][0].y, L[i][1].y, f)}; }, ecart = function(p, e, bas){ return {x:p.x + (bas ? 0.55 : 1) * e / K, y:p.y + (bas ? 1.55 : 1) * e / K}; };
      if (on && t < 18.3){ var j = t < E[1][0] ? 0 : t < E[2][0] ? 1 : 2, f = vu[j], po = D.ease(D.u(t, E[2][0] + 1.1, E[2][1])), pd = D.ease(D.u(t, DI[1] - 0.8, DI[1])); route = [ecart({x:D.lerp(seg[j][0].x, seg[j][1].x, f), y:D.lerp(seg[j][0].y, seg[j][1].y, f)}, ECA * po), t < E[0][0] ? hau * (0.8 + 0.12 * Math.sin(T0 * 2.4)) : hau * (1 - po)]; if (t >= 9.5) direct = [ecart({x:D.lerp(A.x, fin.x, vd), y:D.lerp(A.y, fin.y, vd)}, -ECA * pd, 1), hau * D.u(t, 9.5, 9.9) * (1 - pd)]; if (t > MB[0]) alr = 1 - D.u(t, MB[0] + 0.3, 18.2); }
      else { var u = on ? D.u(t, 22.3, 25.6) : D.u(TL % 7.5, 0.6, 6.4), cot = function(u){ return 1 - D.ease(Math.min(1, u / 0.12, (1 - u) / 0.12)); }; if (on) alr = D.u(t, 18.5, 19.2); if (m === "trap" && !ok){ var u1 = Math.min(1, u * 2); route = [ecart(long([seg[0]], u1), ECA * (1 - D.ease(Math.min(1, u / 0.12)))), hau * bosse(u1)]; } else route = [ecart(long(seg, u), ECA * cot(u)), hau * bosse(u)]; direct = [ecart(long([[A, fin]], u), -ECA * cot(u), u > 0.5), hau * bosse(u)]; }
      var bal = n === 3 ? pts : pts.slice(0, 3);
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d", function(x){ champs(x, Y); });
        [["x", 6.5, 0.45], ["y", 0.5, 6.35]].forEach(function(z){ if (on && t > MB[0] && z[0] === "y") return; var q = Y.I(z[1] * K, -z[2] * K, 0); ctx.save(); ctx.font = "italic 700 15px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = dk ? "#cfe0f6" : "#3d5a34"; ctx.fillText(z[0], q[0], q[1]); ctx.restore(); });
        bal.forEach(function(q){ var p = g3(q); Y.disque(ctx, p[0], p[1], 0.002, 0.115, dk ? "#0c1830" : "#ffffff"); Y.disque(ctx, p[0], p[1], 0.003, 0.09, dk ? "#9db7d3" : "#10305c"); Y.disque(ctx, p[0], p[1], 0.004, 0.055, dk ? "#0c1830" : "#ffffff"); });
        trait(A, fin, vd, cs(n)); seg.forEach(function(s, i){ trait(s[0], s[1], vu[i], cs(i)); });
        var L = [[-1.22, -1.20, 0.26], [-0.96, -1.26, 0.18], [1.26, -1.25, 0.24], [-1.26, 1.18, 0.2], [0.49, -1.27, 0.17]].map(function(z){ return [z[0], z[1], function(){ Y.arbre(ctx, z[0], z[1], z[2], T0); }]; });
        Y.trie(ctx, L); var ds = [[route, dk ? "#4f7fc4" : "#2f6fd0"]]; if (direct) ds.push([direct, dk ? "#c4564e" : "#d8463a"]); Y.trie(ctx, ds.map(function(d, i){ var p = g3(d[0][0]); return [p[0], p[1] + i * 0.001, function(){ if (alr < 0.02) return; ctx.save(); ctx.globalAlpha *= alr; drone(ctx, Y, p[0], p[1], D.clamp(d[0][1], 0, Math.max(0.1, (Y.I(p[0], p[1], 0)[1] - 112) / Y.vz)), d[1], T0); ctx.restore(); }]; })); });
      /* noms des balises, vers l'extérieur du trajet */
      var P2 = bal.map(function(q){ var p = g3(q); return Y.I(p[0], p[1], 0); }), mx = 0, my = 0; P2.forEach(function(p){ mx += p[0] / P2.length; my += p[1] / P2.length; }); G.h = P2; if (!on) P2.forEach(function(p, i){ D.appel(ctx, p[0], p[1], 10, dk ? "#cfe0f6" : "#10305c", T0 + i * 0.25); });
      var ET = P2.map(function(p, i){ var dx = p[0] - mx, dy = (p[1] - my) * 1.3, l = Math.hypot(dx, dy) || 1, mv = on && i === 1 && flou, tx = nm[i] + (mv ? "" : " " + CO([bal[i].x, bal[i].y])), s = mob ? 13 : 14.5, w = tx.length * s * 0.28 + 10; if (l < 2){ dx = 0; dy = -1; l = 1; } var gx = D.clamp(p[0] + dx / l * (24 + w), w + 6, W - w - 6), serre = Math.abs(gx - p[0]) < w + 10, sg = dy < -l * 0.5 ? -1 : 1; return {p:p, x:gx, y:p[1] + (serre ? (sg < 0 ? -36 : 33) : dy / l * 34), w:w, t:tx, s:s, px:serre ? 0 : dx / l * 11, py:serre ? 9 * sg : dy / l * 8}; });
      /* deux noms qui se touchent : celui du point le plus haut passe au-dessus */
      ET.forEach(function(e, i){ ET.forEach(function(f, j){ if (j > i && Math.abs(e.x - f.x) < e.w + f.w && Math.abs(e.y - f.y) < 27){ var q = e.p[1] < f.p[1] ? e : f, r = q === e ? f : e; q.y = q.p[1] - 36; q.px = 0; q.py = -9; if (Math.abs(q.y - r.y) < 27){ r.y = r.p[1] + 33; r.px = 0; r.py = 9; } } }); });
      ET.forEach(function(e){ Q.tag(ctx, e.x, D.clamp(e.y, 92, 398), [[e.t, 0, e.s]], e.p[0] + e.px, e.p[1] + e.py, W); });
      if (!SFA.studio && (!on || tou)) orb.conseil(ctx, 92, 398, T0);
      /* carte : vecteurs, puis leurs coordonnées en colonnes */
      var x0 = 14, y0 = 414, w0 = W - 28, cx = function(i){ return x0 + w0 * (n === 3 ? 0.125 + 0.25 * i : 0.17 + 0.33 * i); }, s1 = mob ? 24 : 27, s2 = mob ? 25 : 28, op = function(i){ return i < n - 1 ? "+" : ok || !kt ? "=" : "≠"; }, yA = y0 + 38, yB = y0 + 105; Q.carte(ctx, x0, y0, w0, H - y0 - 14);
      for (var i = 0; i <= n; i++){ var co = cs(i), v = i < n ? VS[i] : di, kk = i < n ? kn[i] : kd; M.eq(ctx, [{v:NS[i], c:co}], cx(i), yA, {s:s1}); colonne(ctx, kk ? F(v[0]) : "?", kk ? F(v[1]) : "?", cx(i), yB, s2, co); if (i < n){ var xo = (cx(i) + cx(i + 1)) / 2, cc = op(i) === "≠" ? "RO" : "EN"; M.T(ctx, op(i), xo, yA, {s:s1, a:"center", c:cc}); M.T(ctx, op(i), xo, yB, {s:s2, a:"center", c:cc}); } }
      var som = function(j){ return VS.map(function(v, i){ var z = v[j]; return i ? (z < 0 ? " − " : " + ") + F(Math.abs(z)) : F(z); }).join("") + " = " + F(so[j]); }, ligne = flou ? "B se déplace" : !kt ? "arrivée moins départ" : som(0) + "     " + som(1); D.T(ctx, ligne, W / 2, y0 + 167, {s:kt && !flou ? (mob ? 15.5 : 17) : 14.5, w:kt && !flou ? 800 : 700, c:kt && !flou ? (ok ? D.INK : D.RED) : D.MUT});
      V.end();
      for (i = 0; i < 3; i++) ro.set(i, i >= n ? "—" : NS[i] + " " + (kn[i] ? CO(VS[i]) : "?")); ro.set(3, kt && !flou ? CO(so) : "?"); ro.set(4, NS[n] + " " + (kd ? CO(di) : "?")); ro.set(5, !kt || flou ? "?" : ok ? "égaux" : "différents");
      nt(!kt ? "Chaque vecteur se lit « arrivée moins départ » : pour le vecteur AB, on fait (xB − xA ; yB − yA)." : m === "trap" ? (ok ? "Ici l'égalité n'est vraie que parce que B et C coïncident. Déplace une balise : en général, elle est fausse." : "Avec ces vecteurs, AB + CB donne " + CO(so) + ", et AC vaut " + CO(di) + " : la fin de AB (le point B) n'est pas le début de CB (le point C). Il faut écrire AB + BC.") : "Le drone qui fait le détour vole plus longtemps, mais son déplacement total est le même vecteur, où que soient les balises.", kt && m === "trap" ? (ok ? "warn" : "bad") : kt ? "ok" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; TL += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c08-chasles> */

/* ---------- colinéarité ---------- */
/* <v8 m4-c08-colinearite> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 3 « schéma plat animé » : un cadre articulé bâti sur u et v ; il se replie quand les deux vecteurs ont la même direction, et le déterminant tombe à 0 */
var H = 620, F = function(z){ return D.fx(z, 0); }, br = function(z){ return z < 0 ? "(" + F(z) + ")" : F(z); }, CO = function(a, b){ return "(" + F(a) + " ; " + F(b) + ")"; }, BL = "#1f5fbf", OR = "#c2570a", VE = "#0f7a5c";
SFA.sim({
  id:"m4-c08-colinearite", ch:"c08", tag:"Manipuler",
  titre:"Vecteurs colinéaires : le déterminant s'annule",
  resume:"Un cadre articulé bâti sur deux vecteurs se replie quand ils ont la même direction : son aire, |a·d − b·c|, tombe à 0.",
  but:"Glisse la pointe de u (bleu) ou de v (orange). Le cadre a une aire, et le calcul du bas la donne. Cherche plusieurs vecteurs v qui replient complètement le cadre : plus longs, plus courts, de sens contraire.",
  aRetenir:"u(a ; b) et v(c ; d) sont colinéaires ⇔ a·d − b·c = 0 ⇔ leurs coordonnées sont proportionnelles (v = k·u, ou u = 0). L'aire du parallélogramme vaut |a·d − b·c| : elle est nulle quand les deux vecteurs ont la même direction.",
  piege:"Colinéaires ne veut pas dire égaux : v = 2u ou v = −u sont colinéaires à u mais différents. Le sens peut même être opposé (k < 0).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.5, T0 = 0, G = {}, drag = null, vue = null, u = {x:2, y:1}, v = {x:1, y:2.6}, ki = 0;
    var a = k.slider("a (1re coordonnée de u)", -5, 5, 1, 2, "", stop), b = k.slider("b (2e coordonnée de u)", -5, 5, 1, 1, "", stop), cx = k.slider("c (1re coordonnée de v)", -5, 5, 1, -1, "", stop), d = k.slider("d (2e coordonnée de v)", -5, 5, 1, 3, "", stop);
    k.button("Replier le cadre", function(){ stop(); var L = [2, -1, 3, -2, 0.5, 1], i, z, x, y; if (!+a.value && !+b.value) return; for (i = 0; i < L.length; i++){ z = L[ki++ % L.length]; x = z * a.value; y = z * b.value; if (x % 1 === 0 && y % 1 === 0 && Math.abs(x) <= 5 && Math.abs(y) <= 5 && !(x === +cx.value && y === +d.value)){ cx.set(x); d.set(y); break; } } }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["u", "v", "a·d − b·c", "Colinéaires ?"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function drive(t){ var e = function(p, q){ return D.ease(D.u(t, p, q)); }, w; u = {x:2, y:1}; vue = null; if (t < 7.4){ w = e(0.2, 2.5); v = {x:D.lerp(1, -1, w), y:D.lerp(2.6, 3, w)}; } else if (t < 15){ w = e(7.4, 10.2); v = {x:D.lerp(-1, 4, w), y:D.lerp(3, 2, w)}; } else { w = e(15.2, 17.9); var g = 0.4636476 + Math.PI * w, r = D.lerp(4.472136, 2.236068, w); v = {x:r * Math.cos(g), y:r * Math.sin(g)}; }
      a.set(2); b.set(1); cx.set(Math.round(v.x)); d.set(Math.round(v.y)); }
    /* repos : quand le cadre est immobile, les nombres s'affichent */
    var TI = [[0, "Même direction ou pas ?", ""], [3.1, [["Le cadre a une aire de "], ["7", VE]], "2 × 3 − 1 × (−1) = 7"], [7.3, "On referme le cadre", ""], [10.4, [["Aire 0 : "], ["même direction", VE]], "ici, le vecteur orange est le double du bleu"], [15, "On retourne le vecteur orange", ""], [18.1, [["Sens contraire : "], ["encore 0", VE]], "2 × (−1) − 1 × (−2) = 0"], [21.6, [["Même direction : "], ["on trouve 0", VE]], ["ces vecteurs sont colinéaires, leur déterminant est nul", "vecteurs colinéaires : déterminant nul"]]];
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 30; (G.h || []).forEach(function(h){ var e = Math.hypot(p.x - h[1], p.y - h[2]); if (e < bd){ bd = e; best = h[0]; } }); if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; } if (type === "drag" && drag){ var x = D.clamp(Math.round(G.ix(p.x)), -5, 5), y = D.clamp(Math.round(G.iy(p.y)), -5, 5); if (drag === "u"){ a.set(x); b.set(y); } else { cx.set(x); d.set(y); } } if (type === "up") drag = null; });
    function cadre(pw, ph){ if (demo.on){ var t = demo.t, B3 = [[-2, 3.3, -0.9, 4.7], [-0.9, 6.5, -1.3, 4.2], [-2.8, 2.9, -1.6, 4.6]], w = D.ease(D.u(t, 7.4, 10)), r = D.ease(D.u(t, 15.1, 16.4)), q = B3[0].map(function(z, i){ return D.lerp(D.lerp(z, B3[1][i], w), B3[2][i], r); }); return {x:(q[0] + q[1]) / 2, y:(q[2] + q[3]) / 2, U:Math.min(pw / (q[1] - q[0]), ph / (q[3] - q[2]), 60)}; } var A = +a.value, B = +b.value, C = +cx.value, E = +d.value, X = [Math.min(0, A, C, A + C) - 1, Math.max(0, A, C, A + C) + 1], Y = [Math.min(0, B, E, B + E) - 1, Math.max(0, B, E, B + E) + 1]; return {x:(X[0] + X[1]) / 2, y:(Y[0] + Y[1]) / 2, U:Math.min(pw / (X[1] - X[0]), ph / (Y[1] - Y[0]), 60)}; }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), A = +a.value, B = +b.value, C = +cx.value, E = +d.value, det = A * E - B * C, z, i;
      if (!on){ z = Math.min(1, (dt || 0.016) * 13); u = {x:D.lerp(u.x, A, z), y:D.lerp(u.y, B, z)}; v = {x:D.lerp(v.x, C, z), y:D.lerp(v.y, E, z)}; if (Math.abs(u.x - A) + Math.abs(u.y - B) < 0.01) u = {x:A, y:B}; if (Math.abs(v.x - C) + Math.abs(v.y - E) < 0.01) v = {x:C, y:E}; }
      var fixe = !on || t >= 2.7 && t < 7.3 || t >= 10.3 && t < 15 || t >= 18, su = !on || t >= 3.1 && fixe, uz = !A && !B, vz = !C && !E, kk = uz || vz ? null : A ? C / A : E / B, kt = kk === null ? "" : Math.abs(kk * 100 - Math.round(kk * 100)) < 1e-9 ? D.nz(kk, 2) : C * (A ? 1 : 0) + E * (A ? 0 : 1) + "/" + (A || B);
      if (kt.indexOf("/") > 0){ var nu = A ? C : E, de = A || B; if (de < 0){ nu = -nu; de = -de; } for (i = Math.min(Math.abs(nu), de); i > 1; i--) if (nu % i === 0 && de % i === 0){ nu /= i; de /= i; } kt = (nu < 0 ? "−" : "") + Math.abs(nu) + "/" + de; }
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else if (det) D.head(ctx, W, [["Non colinéaires : "], ["aire " + F(Math.abs(det)), VE]], ["déterminant " + F(det) + " : le cadre reste ouvert"]); else D.head(ctx, W, [["Colinéaires : "], ["déterminant 0", VE]], uz || vz ? "un vecteur nul est colinéaire à tous les vecteurs" : kk === 1 ? "les deux vecteurs sont égaux" : "l'orange vaut " + kt + " fois le bleu" + (kk < 0 ? " : sens contraire" : ""));
      /* repère */
      var x0 = 10, y0 = 90, pw = W - 20, ph = 346; D.card(ctx, x0, y0, pw, ph, 14); var Cd = cadre(pw - 24, ph - 24); if (!vue) vue = Cd; else if (!drag){ z = Math.min(1, (dt || 0.016) * 7); vue = {x:D.lerp(vue.x, Cd.x, z), y:D.lerp(vue.y, Cd.y, z), U:D.lerp(vue.U, Cd.U, z)}; }
      var U = vue.U, mx = x0 + pw / 2, my = y0 + ph / 2, X = function(q){ return mx + (q - vue.x) * U; }, Y = function(q){ return my - (q - vue.y) * U; }; G.ix = function(q){ return vue.x + (q - mx) / U; }; G.iy = function(q){ return vue.y - (q - my) / U; };
      ctx.save(); D.rr(ctx, x0 + 1, y0 + 1, pw - 2, ph - 2, 13); ctx.clip();
      D.raw(ctx, function(){ for (i = Math.ceil(G.ix(x0)); i <= G.ix(x0 + pw); i++) D.line(ctx, [[X(i), y0], [X(i), y0 + ph]], i ? (dk ? "rgba(150,180,230,.11)" : "rgba(40,70,120,.10)") : (dk ? "#5d7196" : "#a9b4c3"), i ? 1 : 1.5); for (i = Math.ceil(G.iy(y0 + ph)); i <= G.iy(y0); i++) D.line(ctx, [[x0, Y(i)], [x0 + pw, Y(i)]], i ? (dk ? "rgba(150,180,230,.11)" : "rgba(40,70,120,.10)") : (dk ? "#5d7196" : "#a9b4c3"), i ? 1 : 1.5); });
      var O = [X(0), Y(0)], PU = [X(u.x), Y(u.y)], PV = [X(v.x), Y(v.y)], PS = [X(u.x + v.x), Y(u.y + v.y)], ar = Math.abs(u.x * v.y - u.y * v.x), plat = ar < 0.06, mi = [(O[0] + PS[0]) / 2, (O[1] + PS[1]) / 2], nuU = Math.hypot(u.x, u.y), nuV = Math.hypot(v.x, v.y), P = function(s, r){ return [O[0] + (PU[0] - O[0]) * s + (PV[0] - O[0]) * r, O[1] + (PU[1] - O[1]) * s + (PV[1] - O[1]) * r]; };
      /* droite qui porte u */
      if (nuU > 0.1){ var l = 30 / nuU; ctx.save(); ctx.setLineDash([8, 7]); var nulle = su && !det; if (nulle) ctx.lineDashOffset = -T0 * 22; ctx.lineWidth = nulle ? 2.6 : 1.6; D.raw(ctx, function(){ ctx.strokeStyle = nulle ? D.rgba(D.nt(ctx, VE), 0.75) : D.rgba(D.nt(ctx, BL), 0.35); ctx.beginPath(); ctx.moveTo(O[0] - (PU[0] - O[0]) * l, O[1] - (PU[1] - O[1]) * l); ctx.lineTo(O[0] + (PU[0] - O[0]) * l, O[1] + (PU[1] - O[1]) * l); ctx.stroke(); }); ctx.restore(); }
      /* toile tendue dans le cadre, avec son maillage */
      var ve = D.nt(ctx, VE); D.raw(ctx, function(){ ctx.beginPath(); [O, PU, PS, PV].forEach(function(q, j){ ctx[j ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = D.rgba(ve, dk ? 0.26 : 0.18); ctx.fill(); for (i = 1; i < 6; i++){ D.line(ctx, [P(i / 6, 0), P(i / 6, 1)], D.rgba(ve, 0.34), 1.1); D.line(ctx, [P(0, i / 6), P(1, i / 6)], D.rgba(ve, 0.34), 1.1); } });
      /* barres opposées, puis les deux vecteurs */
      if (!(plat && u.x * v.x + u.y * v.y < 0)){ D.line(ctx, [PU, PS], dk ? "#8a5a33" : "#edbd94", plat ? 9 : 5); D.line(ctx, [PV, PS], dk ? "#41639a" : "#a9c4ea", plat ? 3 : 5); }
      var gV = plat ? 10 : 5.5; if (nuV > 0.1) D.arrow(ctx, O[0], O[1], PV[0], PV[1], OR, gV, plat ? 22 : 17); if (nuU > 0.1){ if (plat) D.raw(ctx, function(){ D.line(ctx, [O, P(0.97, 0)], dk ? "#0c1830" : "#ffffff", 7.5); }); D.arrow(ctx, O[0], O[1], PU[0], PU[1], BL, plat ? 4.4 : 5.5, plat ? 15 : 17); }
      [PS, O].forEach(function(q){ D.raw(ctx, function(){ D.disc(ctx, q[0], q[1], 7, dk ? "#cfe0f6" : "#2b3950"); D.disc(ctx, q[0], q[1], 2.6, dk ? "#22324c" : "#dfe6ef"); }); });
      if (!on){ G.h = [["u", PU[0], PU[1]], ["v", PV[0], PV[1]]]; D.appel(ctx, PV[0], PV[1], 11, OR, drag ? 0 : T0); D.dot(ctx, PV[0], PV[1], OR, 8); D.appel(ctx, PU[0], PU[1], 10, BL, drag ? 0 : T0 + 0.5); D.dot(ctx, PU[0], PU[1], BL, 7); } else G.h = [["u", PU[0], PU[1]], ["v", PV[0], PV[1]]];
      /* noms */
      function nom(Q1, f, n, col, sens){ var ex = Q1[0] - O[0], ey = Q1[1] - O[1], l = Math.hypot(ex, ey); if (l < 24) return; var nx = -ey / l, ny = ex / l, px = O[0] + ex * f, py = O[1] + ey * f; if (sens ? ny * sens < 0 : (px - mi[0]) * nx + (py - mi[1]) * ny < 0){ nx = -nx; ny = -ny; } D.M.nomvec(ctx, n, "", px + nx * 23, py + ny * 24 + 3, 25, col, "center"); }
      var serre = ar / Math.max(0.1, nuU * nuV) < 0.35; nom(PU, serre ? 0.62 : 0.6, "u", BL, serre ? -1 : 0); nom(PV, serre ? (kk !== null && kk < 0 ? 0.62 : 0.86) : 0.6, "v", OR, serre ? 1 : 0);
      if (su && det && !plat && ar * U * U > 2600) D.T(ctx, "aire " + F(Math.abs(det)), mi[0], mi[1], {s:mob ? 17 : 20, w:800, c:VE, halo:true, hw:6}); ctx.restore();
      /* calcul : tableau à deux colonnes, produits en croix */
      var y1 = y0 + ph + 10, hc = H - y1 - 10, lx = x0 + (mob ? 62 : 92), ly = y1 + 64, ec = mob ? 27 : 32, el = mob ? 25 : 27, s = mob ? 21 : 24, pa = on && t >= 3.1 && t < 7.3 ? D.u(t, 3.3, 4) : 1; D.card(ctx, x0, y1, pw, hc, 12);
      D.M.nomvec(ctx, "u", "", lx - ec, y1 + 25, 21, "#1f5fbf", "center"); D.M.nomvec(ctx, "v", "", lx + ec, y1 + 25, 21, "#c2570a", "center");
      D.line(ctx, [[lx - ec - 22, ly - 21], [lx - ec - 22, ly + 2 * el + 15]], D.INK, 2); D.line(ctx, [[lx + ec + 22, ly - 21], [lx + ec + 22, ly + 2 * el + 15]], D.INK, 2);
      if (fixe){ ctx.save(); ctx.globalAlpha *= pa; D.line(ctx, [[lx - ec + 13, ly + 9], [lx + ec - 13, ly + 2 * el - 9]], VE, 2.4); D.line(ctx, [[lx - ec + 13, ly + 2 * el - 9], [lx + ec - 13, ly + 9]], D.MUT, 2.4, [5, 4]); ctx.restore(); }
      var q = function(n){ return fixe ? F(n) : "?"; }; D.T(ctx, F(A), lx - ec, ly, {s:s, w:800, c:BL}); D.T(ctx, F(B), lx - ec, ly + 2 * el, {s:s, w:800, c:BL}); D.T(ctx, q(C), lx + ec, ly, {s:s, w:800, c:OR}); D.T(ctx, q(E), lx + ec, ly + 2 * el, {s:s, w:800, c:OR});
      var rx = x0 + pw * (mob ? 0.43 : 0.45), s2 = mob ? 15.5 : 18, yy = [y1 + 35, y1 + 72, y1 + 119]; D.line(ctx, [[rx, yy[0]], [rx + 16, yy[0]]], VE, 3); D.T(ctx, fixe ? F(A) + " × " + br(E) + " = " + F(A * E) : "a × d = ?", rx + 26, yy[0], {s:s2, w:800, a:"left"}); D.line(ctx, [[rx, yy[1]], [rx + 16, yy[1]]], D.MUT, 3, [5, 4]); D.T(ctx, fixe ? F(B) + " × " + br(C) + " = " + F(B * C) : "b × c = ?", rx + 26, yy[1], {s:s2, w:800, a:"left"});
      D.raw(ctx, function(){ D.line(ctx, [[rx, y1 + 94], [x0 + pw - 16, y1 + 94]], dk ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.18)", 1.2); }); D.T(ctx, su ? F(A * E) + " − " + br(B * C) + " = " : "différence = ", rx, yy[2], {s:s2, w:800, a:"left"}); D.T(ctx, su ? F(det) : "?", rx + D.tw(ctx, su ? F(A * E) + " − " + br(B * C) + " =" : "différence =", s2, 800) + 9, yy[2] - 0.5, {s:mob ? 23 : 28, w:900, a:"left", c:VE});
      V.end();
      ro.set(0, CO(A, B)); ro.set(1, fixe ? CO(C, E) : "?"); ro.set(2, su ? F(A) + "×" + br(E) + " − " + br(B) + "×" + br(C) + " = " + F(det) : "?"); ro.set(3, su ? (det ? "non" : "oui") : "?");
      nt(!su ? "On multiplie en croix les coordonnées des deux vecteurs, puis on soustrait : c'est le déterminant." : det ? "Déterminant non nul : les vecteurs ne sont pas colinéaires, le parallélogramme a une aire de " + F(Math.abs(det)) + "." : uz || vz ? "Le vecteur nul est colinéaire à tous les vecteurs." : kk === 1 ? "Les deux vecteurs sont égaux, donc colinéaires. Cherche un vecteur v colinéaire à u mais différent." : "Colinéaires : v = " + kt + "·u. Les coordonnées sont proportionnelles" + (kk < 0 ? ", le sens est opposé." : "."), su && !det ? "ok" : ""); }
    k.draw(function(){ render(); }); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c08-colinearite> */

/* ---------- navigation : traversée d'un large fleuve ---------- */
SFA.sim({
  id:"m4-c08-navigation", ch:"c08", tag:"Défi",
  titre:"Bateau et courant : vitesse propre + courant = vitesse sol",
  resume:"Traverse le fleuve : la route réelle du bateau est la somme de sa vitesse propre et du courant.",
  but:"Un bateau part de la bouée, au milieu d'un large fleuve, et avance à vitesse propre vₚ dans la direction de son cap. Le courant le pousse. Défi : avec un courant vers l'est, règle le cap (glisse la pointe rouge) pour que la route réelle soit plein nord, vers le quai d'en face, malgré la dérive. La traversée (1 h) se rejoue en boucle.",
  aRetenir:"Vitesse par rapport au sol = vitesse propre + vitesse du courant (somme de vecteurs). Pour un cap θ mesuré depuis le nord vers l'est : composantes (v·sin θ ; v·cos θ). La route est la direction de la vitesse sol ; la dérive est l'écart entre route et cap.",
  piege:"Le bateau ne va pas dans la direction où il pointe : le courant le déporte (regarde l'avant du bateau et son sillage). On ne soustrait ni n'additionne les normes : on additionne les composantes.",
  build:function(k,S){
    var M=window.M4, P=S.draw.palette, F=S.fmt, D2R=Math.PI/180;
    var c=k.canvas(0,{ratio:1.16});
    var vp=k.slider("Vitesse propre vₚ",4,12,1,8,"km/h",function(){ prog=0; });
    var cap=k.slider("Cap (depuis le nord, sens horaire)",0,359,1,40,"°",function(){ prog=0; });
    var vc=k.slider("Vitesse du courant",0,8,1,3,"km/h",function(){ prog=0; });
    var dc=k.slider("Direction du courant (vers…)",0,355,5,90,"°",function(){ prog=0; });
    var prog=0, clock=0, flow=0, geo={}, sail=true;
    var lp=k.loop(function(dt){ clock+=dt; flow+=dt*vc.value*0.9; if(sail){ prog+=dt*0.25; if(prog>=1.45) prog=0; } k.redraw(); });
    k.button("Lancer la traversée",function(){ prog=0; sail=true; lp.play(); },true);
    var ro=k.readouts(["Vitesse propre","Courant","Vitesse sol","Route (depuis le nord)","Dérive"]);
    var nt=k.note("","");
    lp.play();
    function vec(n,a){ return [n*Math.sin(a*D2R), n*Math.cos(a*D2R)]; }
    M.grab(c,function(){ if(!geo.X) return []; var V=vec(vp.value,cap.value), C=vec(vc.value,dc.value);
        return [{id:"v",x:geo.X(V[0]),y:geo.Y(V[1])},{id:"c",x:geo.X(V[0]+C[0]),y:geo.Y(V[1]+C[1])}]; },
      function(id,px,py){ var x=geo.ix(px), y=geo.iy(py);
        if(id==="v"){ var n=Math.hypot(x,y); vp.set(M.clamp(Math.round(n),4,12)); if(n>0.5) cap.set(Math.round(((Math.atan2(x,y)/D2R)+360)%360)%360); }
        else { var V=vec(vp.value,cap.value), cx=x-V[0], cy=y-V[1], n2=Math.hypot(cx,cy); vc.set(M.clamp(Math.round(n2),0,8)); if(n2>0.8) dc.set(Math.round(((Math.atan2(cx,cy)/D2R)+360)%360/5)*5%360); }
        prog=0; k.redraw(); });
    function lin(ctx,x0,y0,x1,y1,st){ var g=ctx.createLinearGradient(x0,y0,x1,y1); st.forEach(function(q){ g.addColorStop(q[0],q[1]); }); return g; }
    var TREES=[], HOUSES=[], seed=5; function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
    for(var i0=0;i0<26;i0++) TREES.push([rnd(),rnd(),0.7+rnd()*0.6,rnd()<0.5]);
    for(i0=0;i0<6;i0++) HOUSES.push([rnd(),rnd()<0.5,["#c0321d","#8a4b2a","#5f6b7a"][i0%3],rnd()]);
    /* rive : bande de terre (haut ou bas) avec herbe, sable, arbres et maisons vues d'en haut */
    function bank(ctx,W,y0,y1,north){
      var edge=north?y1:y0, inner=north?y0:y1;
      ctx.fillStyle=lin(ctx,0,inner,0,edge,[[0,"#8fbf6a"],[1,"#a6cf80"]]); ctx.fillRect(0,Math.min(y0,y1),W,Math.abs(y1-y0));
      /* route le long de la rive */
      var ry=north?y0+(y1-y0)*0.3:y1-(y1-y0)*0.3; ctx.fillStyle="#c9c3b5"; ctx.fillRect(0,ry-5,W,10); ctx.strokeStyle="rgba(255,255,255,.8)"; ctx.setLineDash([10,10]); ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(0,ry); ctx.lineTo(W,ry); ctx.stroke(); ctx.setLineDash([]);
      /* sable de la berge */
      ctx.fillStyle="#e9d9ae"; ctx.beginPath(); ctx.moveTo(0,edge); for(var x=0;x<=W;x+=16) ctx.lineTo(x,edge+(north?-1:1)*(6+Math.sin(x*0.05+(north?1:3))*3)); ctx.lineTo(W,edge); ctx.closePath(); ctx.fill();
      HOUSES.forEach(function(h){ if(h[1]!==north) return; var hx=h[0]*W, hy=north?y0+(y1-y0)*0.08:y1-(y1-y0)*0.08-14; if(Math.abs(y1-y0)<40) return; ctx.fillStyle="rgba(15,27,45,.18)"; ctx.fillRect(hx+3,hy+3,24,16); ctx.fillStyle=h[2]; ctx.fillRect(hx,hy,24,16); ctx.strokeStyle="rgba(0,0,0,.25)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(hx,hy+8); ctx.lineTo(hx+24,hy+8); ctx.stroke(); });
      TREES.forEach(function(t){ if(t[3]!==north) return; var tx=t[0]*W, ty=north?y0+(y1-y0)*(0.45+t[1]*0.4):y0+(y1-y0)*(0.1+t[1]*0.4), r=9*t[2];
        ctx.fillStyle="rgba(15,27,45,.18)"; ctx.beginPath(); ctx.arc(tx+3,ty+3,r,0,6.2832); ctx.fill();
        var g=ctx.createRadialGradient(tx-r*0.3,ty-r*0.3,1,tx,ty,r); g.addColorStop(0,"#7fbf5a"); g.addColorStop(1,"#3f7a3a"); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(tx,ty,r,0,6.2832); ctx.fill(); });
    }
    /* bateau à moteur vu d'en haut, orienté selon le cap */
    function boat(ctx,x,y,ang,L,moving,tt){
      ctx.save(); ctx.translate(x,y); ctx.rotate(ang); var u=L/40;
      if(moving){ ctx.strokeStyle="rgba(255,255,255,.75)"; ctx.lineWidth=2.2; for(var w=0;w<3;w++){ var s=((tt*1.6+w/3)%1); ctx.globalAlpha=1-s; ctx.beginPath(); ctx.moveTo(-6*u-s*14*u,18*u+s*30*u); ctx.lineTo(0,16*u); ctx.lineTo(6*u+s*14*u,18*u+s*30*u); ctx.stroke(); } ctx.globalAlpha=1;
        ctx.fillStyle="rgba(255,255,255,.6)"; ctx.beginPath(); ctx.ellipse(0,24*u,3.5*u,8*u,0,0,6.2832); ctx.fill(); }
      ctx.fillStyle="rgba(15,27,45,.25)"; ctx.beginPath(); ctx.ellipse(2*u,3*u,9.5*u,20*u,0,0,6.2832); ctx.fill();
      ctx.fillStyle=lin(ctx,-9*u,0,9*u,0,[[0,"#d9dee6"],[0.5,"#ffffff"],[1,"#c9d3df"]]);
      ctx.beginPath(); ctx.moveTo(0,-20*u); ctx.bezierCurveTo(9*u,-10*u,9*u,6*u,8*u,16*u); ctx.lineTo(-8*u,16*u); ctx.bezierCurveTo(-9*u,6*u,-9*u,-10*u,0,-20*u); ctx.closePath(); ctx.fill(); ctx.strokeStyle="#13233a"; ctx.lineWidth=1.2; ctx.stroke();
      ctx.fillStyle="#c0321d"; ctx.beginPath(); ctx.moveTo(0,-20*u); ctx.bezierCurveTo(9*u,-10*u,9*u,6*u,8*u,16*u); ctx.lineTo(6.5*u,16*u); ctx.bezierCurveTo(7.5*u,6*u,7.5*u,-9*u,0,-18*u); ctx.bezierCurveTo(-7.5*u,-9*u,-7.5*u,6*u,-6.5*u,16*u); ctx.lineTo(-8*u,16*u); ctx.bezierCurveTo(-9*u,6*u,-9*u,-10*u,0,-20*u); ctx.fill();
      ctx.fillStyle="#9fc4e8"; ctx.beginPath(); ctx.moveTo(-5.5*u,-4*u); ctx.quadraticCurveTo(0,-9*u,5.5*u,-4*u); ctx.lineTo(5*u,-1*u); ctx.quadraticCurveTo(0,-5*u,-5*u,-1*u); ctx.closePath(); ctx.fill();
      ctx.fillStyle="#e3e7ed"; S.draw.rrect(c,-5*u,-1*u,10*u,9*u,2*u); ctx.fill();
      ctx.fillStyle="#13233a"; S.draw.rrect(c,-3*u,15*u,6*u,6*u,1.5*u); ctx.fill();
      ctx.restore();
    }
    k.draw(function(){
      var V=vec(vp.value,cap.value), Cc=vec(vc.value,dc.value), G=[V[0]+Cc[0],V[1]+Cc[1]], ng=Math.hypot(G[0],G[1]);
      c.clear(); var W=c.W,H=c.H,ctx=c.ctx;
      var R=Math.max(12,Math.ceil((Math.max(Math.hypot(V[0],V[1]),Math.hypot(G[0],G[1]),Math.abs(V[0]+Cc[0]),Math.abs(V[1]+Cc[1]))+3)/2)*2);
      var bankH=Math.max(34,(H-W)/2+26), sc=Math.min(W/2-16,(H-2*bankH)/2-6)/R, ox=W/2, oy=H/2;
      geo.X=function(x){return ox+x*sc;}; geo.Y=function(y){return oy-y*sc;}; geo.ix=function(px){return (px-ox)/sc;}; geo.iy=function(py){return (oy-py)/sc;};
      var X=geo.X,Y=geo.Y, wT=bankH, wB=H-bankH;
      /* eau du fleuve */
      ctx.fillStyle=lin(ctx,0,wT,0,wB,[[0,"#4f9cc9"],[0.5,"#3d8dbf"],[1,"#4f9cc9"]]); ctx.fillRect(0,wT-8,W,wB-wT+16);
      /* reflets et stries du courant (elles avancent avec le courant) */
      ctx.save(); ctx.beginPath(); ctx.rect(0,wT,W,wB-wT); ctx.clip();
      if(vc.value>0){ var ux=Cc[0]/vc.value, uy=Cc[1]/vc.value, sp=sc*1; ctx.strokeStyle="rgba(255,255,255,.35)"; ctx.lineWidth=2; ctx.lineCap="round";
        for(var i=0;i<46;i++){ var bx=((i*137)%W), by=wT+((i*89)%(wB-wT)), d=((flow*sp+i*23)%(W+H)); var tx=bx+ux*d, ty=by-uy*d; tx=((tx%W)+W)%W; ty=wT+(((ty-wT)%(wB-wT))+(wB-wT))%(wB-wT); ctx.beginPath(); ctx.moveTo(tx,ty); ctx.lineTo(tx+ux*(8+vc.value*2.5),ty-uy*(8+vc.value*2.5)); ctx.stroke(); } }
      else { ctx.strokeStyle="rgba(255,255,255,.22)"; ctx.lineWidth=1.5; for(var i2=0;i2<20;i2++){ var qx=(i2*97)%W, qy=wT+(i2*61)%(wB-wT); ctx.beginPath(); ctx.arc(qx,qy,6+3*Math.sin(clock*2+i2),0.2,2.9); ctx.stroke(); } }
      ctx.restore();
      /* berges */
      bank(ctx,W,0,wT,true); bank(ctx,W,wB,H,false);
      /* quai visé, plein nord */
      var route0=ng<0.01?NaN:((Math.atan2(G[0],G[1])/D2R)+360)%360, north=!isNaN(route0)&&(route0<1.5||route0>358.5);
      ctx.fillStyle="#8a6b47"; ctx.fillRect(ox-16,wT-10,32,22); ctx.strokeStyle="rgba(0,0,0,.25)"; ctx.lineWidth=1; for(var p=-12;p<=12;p+=6){ ctx.beginPath(); ctx.moveTo(ox+p,wT-10); ctx.lineTo(ox+p,wT+12); ctx.stroke(); }
      S.draw.glow(c,ox,wT-22,26,north?P.yellow:"#ffffff",north?.95:.45);
      ctx.fillStyle="#ffffff"; ctx.beginPath(); ctx.arc(ox,wT-22,9,0,6.2832); ctx.fill(); ctx.strokeStyle=P.red; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(ox,wT-22,6.5,0,6.2832); ctx.stroke(); ctx.fillStyle="#f4c542"; ctx.beginPath(); ctx.arc(ox,wT-22,3,0,6.2832); ctx.fill();
      S.draw.text(c,"quai visé",ox+16,wT-22,{size:11,weight:800,color:"#13233a",align:"left",bg:"rgba(255,255,255,.85)"});
      /* route voulue : plein nord */
      S.draw.line(c,ox,oy,ox,wT+10,"rgba(255,255,255,.75)",1.6,[6,5]);
      /* rose des vents */
      var rx=W-40, ry=wB+Math.min(34,(H-wB)/2);
      ctx.save(); ctx.fillStyle="rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(rx,ry,17,0,6.2832); ctx.fill(); ctx.fillStyle=P.red; ctx.beginPath(); ctx.moveTo(rx,ry-14); ctx.lineTo(rx+4,ry); ctx.lineTo(rx-4,ry); ctx.closePath(); ctx.fill(); ctx.fillStyle="#13233a"; ctx.beginPath(); ctx.moveTo(rx,ry+14); ctx.lineTo(rx+4,ry); ctx.lineTo(rx-4,ry); ctx.closePath(); ctx.fill(); ctx.restore();
      S.draw.text(c,"N",rx,ry-24,{size:11,weight:800,color:P.red,halo:"#a6cf80"}); S.draw.text(c,"E",rx+24,ry,{size:10.5,weight:800,color:"#13233a"});
      /* bouée de départ */
      ctx.fillStyle="#f4c542"; ctx.beginPath(); ctx.arc(ox,oy,7,0,6.2832); ctx.fill(); ctx.strokeStyle="#c26a0c"; ctx.lineWidth=2; ctx.stroke();
      /* vecteurs */
      S.draw.arrow(c,X(0),Y(0),X(V[0]),Y(V[1]),"#ff5a3c",3.4);
      if(vc.value>0) S.draw.arrow(c,X(V[0]),Y(V[1]),X(G[0]),Y(G[1]),"#7ff0e0",3.4);
      if(ng>0.01) S.draw.arrow(c,X(0),Y(0),X(G[0]),Y(G[1]),"#13233a",4.4);
      /* trajet + bateau (pointé selon le cap, il glisse selon la route) */
      /* le bateau suit sa route jusqu'à une berge (ou au bord de la carte) */
      var tEnd=0; if(ng>0.01){ tEnd=1e9; if(G[1]>1e-9) tEnd=Math.min(tEnd,geo.iy(wT+6)/G[1]); if(G[1]<-1e-9) tEnd=Math.min(tEnd,geo.iy(wB-6)/G[1]); if(G[0]>1e-9) tEnd=Math.min(tEnd,geo.ix(W-12)/G[0]); if(G[0]<-1e-9) tEnd=Math.min(tEnd,geo.ix(12)/G[0]); }
      var f=Math.min(1,prog)*tEnd, bp=[G[0]*f,G[1]*f], landed=prog>=1&&ng>0.01, hitN=landed&&G[1]>1e-9&&Math.abs(geo.iy(wT+6)/G[1]-tEnd)<1e-9;
      if(prog>0){ S.draw.line(c,X(0),Y(0),X(bp[0]),Y(bp[1]),"rgba(255,255,255,.95)",4); S.draw.line(c,X(0),Y(0),X(bp[0]),Y(bp[1]),"#13233a",1.6,[2,4]); }
      var bob=Math.sin(clock*2.2)*0.04;
      boat(ctx,X(bp[0]),Y(bp[1]),cap.value*D2R+bob,Math.max(42,Math.min(62,W*0.1)),prog>0&&prog<1&&ng>0.01,clock);
      if(landed){ var msg2=hitN?(north?"Arrivé au quai visé !":(X(bp[0])>ox?"Accosté à l'est du quai":"Accosté à l'ouest du quai")):"Emporté loin du quai"; S.draw.text(c,msg2,M.clamp(X(bp[0]),80,W-80),hitN?wT+30:M.clamp(Y(bp[1])+30,wT+20,wB-20),{size:12.5,weight:800,color:north&&hitN?P.green:P.red,bg:"rgba(255,255,255,.94)"}); }
      S.draw.text(c,"vₚ = "+F(vp.value,0),X(V[0]/2)-(V[0]>=0?32:-32),Y(V[1]/2),{size:11,weight:800,color:P.red,bg:"rgba(255,255,255,.92)"});
      if(vc.value>0) S.draw.text(c,"courant "+F(vc.value,0),X(V[0]+Cc[0]/2)+(Cc[0]>=0?36:-36),Y(V[1]+Cc[1]/2)-12,{size:11,weight:800,color:P.teal,bg:"rgba(255,255,255,.92)"});
      M.handle(c,X(V[0]),Y(V[1]),P.red,6.5); M.handle(c,X(G[0]),Y(G[1]),P.teal,6.5);
      /* légende */
      S.draw.legend(c,[["#ff5a3c","vitesse propre (cap)"],["#3fc9b8","courant"],["#13233a","vitesse sol (route)"]],8,wB-66,{});
      /* lectures */
      var route=ng<0.01?NaN:((Math.atan2(G[0],G[1])/D2R)+360)%360, der=isNaN(route)?NaN:(((route-cap.value+540)%360)-180);
      ro.set(0,F(vp.value,0)+" km/h, cap "+F(cap.value,0)+"°"); ro.set(1,F(vc.value,0)+" km/h vers "+F(dc.value,0)+"°");
      ro.set(2,F(ng,2)+" km/h"); ro.set(3,isNaN(route)?"—":F(route,1)+"°"); ro.set(4,isNaN(der)?"—":F(der,1)+"°");
      var ok=!isNaN(route)&&(route<1.5||route>358.5);
      nt.set(isNaN(route)?"Vitesse sol nulle : le bateau fait du sur-place.":(ok?(vc.value===0?"Pas de courant : la route est égale au cap, plein nord.":"Route plein nord ! Le cap compense le courant : la composante vers l'est de la vitesse sol est nulle ("+F(G[0],2)+" km/h). Lance la traversée."):"Pour aller plein nord, la composante vers l'est de la vitesse sol doit être nulle : vₚ·sin θ + (courant vers l'est) = 0."+(vc.value>vp.value&&(dc.value===90||dc.value===270)?" Ici le courant est plus fort que la vitesse propre : aucun cap ne permet d'aller plein nord.":"")),ok?"ok":"");
    });
  }
});
})();
