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
function snap(v,lo,hi,st){ st=st||1; return Math.max(lo,Math.min(hi,Math.round(v/st)*st)); }
function sg(v,s){ return (v<0?" + ":" − ")+F(Math.abs(v),2); } /* "(x − h)" avec h : v=−h */
function sq(name,h){ return h===0 ? name+"²" : "("+name+(h>0?" − "+F(h,2):" + "+F(-h,2))+")²"; }

/* ---------- médiatrice ---------- */
SFA.sim({
  id:"m4-c09-mediatrice", ch:"c09", tag:"Classique",
  titre:"La médiatrice, lieu des points équidistants",
  resume:"Place un point M : il est équidistant de A et B seulement s'il est sur la médiatrice.",
  but:"Déplace M (ou A et B). Marque plusieurs points M pour lesquels MA = MB : ils s'alignent sur une droite, la médiatrice de [AB]. Les marques vertes sont équidistantes, les rouges non.",
  aRetenir:"La médiatrice de [AB] est le lieu des points M tels que MA = MB. C'est la droite perpendiculaire à [AB] passant par son milieu. Tout point de cette droite est équidistant de A et B, et réciproquement.",
  piege:"Un lieu, c'est TOUS les points qui vérifient la condition (une droite entière), pas seulement quelques points. Et la médiatrice n'est pas la médiane : elle est perpendiculaire à [AB].",
  build:function(k,S){
    var M4=window.M4, c=k.canvas(0,{ratio:.85});
    var A={x:-3,y:-2},B={x:5,y:2},M={x:1,y:5}, marks=[], ax=null, sel=-1;
    k.button("Marquer M",function(){ marks.push({x:M.x,y:M.y}); if(marks.length>60) marks.shift(); },true);
    k.button("Effacer les marques",function(){ marks=[]; });
    var ro=k.readouts(["MA","MB","|MA − MB|","M est…"]);
    var nt=k.note("","");
    var pts=[A,B,M];
    c.pointer(function(t,p){ if(!ax)return;
      if(t==="down"){ var b=-1,bd=1200; pts.forEach(function(q,i){ var d=Math.pow(ax.X(q.x)-p.x,2)+Math.pow(ax.Y(q.y)-p.y,2); if(d<bd){bd=d;b=i;} }); sel=b; }
      if((t==="down"||t==="drag")&&sel>=0){ var st=sel===2?0.5:1; pts[sel].x=snap(ax.ix(p.x),-9,9,st); pts[sel].y=snap(ax.iy(p.y),-9,9,st); k.redraw(); }
      if(t==="up") sel=-1; });
    function eq(P1){ return Math.abs(Math.pow(P1.x-A.x,2)+Math.pow(P1.y-A.y,2)-Math.pow(P1.x-B.x,2)-Math.pow(P1.y-B.y,2))<1e-9; }
    k.draw(function(){
      c.clear(); ax=S.draw.axes(c,{x0:-10,x1:10,y0:-10,y1:10,stepX:2,stepY:2,equal:true});
      var degen=(A.x===B.x&&A.y===B.y), ctx=c.ctx, u=ax.X(1)-ax.X(0);
      var ma0=Math.hypot(M.x-A.x,M.y-A.y), mb0=Math.hypot(M.x-B.x,M.y-B.y);
      if(!degen){ var mx=(A.x+B.x)/2,my=(A.y+B.y)/2, dx=-(B.y-A.y),dy=B.x-A.x, n=Math.hypot(dx,dy); dx/=n; dy/=n;
        ctx.save(); ctx.beginPath(); ctx.rect(ax.L,ax.T,ax.R-ax.L,ax.B-ax.T); ctx.clip();
        /* demi-plans : du côté de A (orange), du côté de B (bleu-vert) */
        [[A,P.amber],[B,P.teal]].forEach(function(q){ var sg0=((q[0].x-mx)*(-dy)+(q[0].y-my)*dx)>=0?1:-1; ctx.beginPath();
          ctx.moveTo(ax.X(mx-dx*40),ax.Y(my-dy*40)); ctx.lineTo(ax.X(mx+dx*40),ax.Y(my+dy*40));
          ctx.lineTo(ax.X(mx+dx*40+(-dy)*sg0*40),ax.Y(my+dy*40+dx*sg0*40)); ctx.lineTo(ax.X(mx-dx*40+(-dy)*sg0*40),ax.Y(my-dy*40+dx*sg0*40)); ctx.closePath();
          ctx.fillStyle=S.draw.tint(q[1],.07); ctx.fill(); });
        /* cercles centrés en A et B passant par M */
        ctx.setLineDash([2,4]); ctx.lineWidth=1.4; ctx.strokeStyle=S.draw.tint(P.amber,.8); ctx.beginPath(); ctx.arc(ax.X(A.x),ax.Y(A.y),ma0*u,0,7); ctx.stroke();
        ctx.strokeStyle=S.draw.tint(P.teal,.8); ctx.beginPath(); ctx.arc(ax.X(B.x),ax.Y(B.y),mb0*u,0,7); ctx.stroke(); ctx.setLineDash([]);
        S.draw.line(c,ax.X(mx-dx*30),ax.Y(my-dy*30),ax.X(mx+dx*30),ax.Y(my+dy*30),P.violet,3,[8,5]); ctx.restore();
        S.draw.dot(c,ax.X(mx),ax.Y(my),5,P.violet); M4.lab(c,"milieu I",ax.X(mx)+(dx>=0?-34:34),ax.Y(my)+(dy>=0?14:-14),P.violet,{size:10.5});
        var q2=11, ux=(B.x-A.x)/Math.hypot(B.x-A.x,B.y-A.y), uy=(B.y-A.y)/Math.hypot(B.x-A.x,B.y-A.y);
        ctx.save(); ctx.strokeStyle=P.violet; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(ax.X(mx)+ux*q2,ax.Y(my)-uy*q2); ctx.lineTo(ax.X(mx)+(ux+dx)*q2,ax.Y(my)-(uy+dy)*q2); ctx.lineTo(ax.X(mx)+dx*q2,ax.Y(my)-dy*q2); ctx.stroke(); ctx.restore(); }
      S.draw.line(c,ax.X(A.x),ax.Y(A.y),ax.X(B.x),ax.Y(B.y),P.ink,2.2);
      marks.forEach(function(q){ S.draw.dot(c,ax.X(q.x),ax.Y(q.y),5,eq(q)?P.green:P.red); });
      S.draw.line(c,ax.X(M.x),ax.Y(M.y),ax.X(A.x),ax.Y(A.y),P.amber,2.2); S.draw.line(c,ax.X(M.x),ax.Y(M.y),ax.X(B.x),ax.Y(B.y),P.teal,2.2);
      M4.handle(c,ax.X(A.x),ax.Y(A.y),P.ink,7); M4.handle(c,ax.X(B.x),ax.Y(B.y),P.ink,7); M4.handle(c,ax.X(M.x),ax.Y(M.y),eq(M)?P.green:P.acc,8);
      M4.lab(c,"A",ax.X(A.x)-14,ax.Y(A.y)+14,P.ink,{size:12}); M4.lab(c,"B",ax.X(B.x)+14,ax.Y(B.y)-14,P.ink,{size:12}); M4.lab(c,"M",ax.X(M.x)+14,ax.Y(M.y)-14,eq(M)?P.green:P.acc,{size:12});
      M4.lab(c,"MA = "+F(ma0,2),(ax.X(M.x)+ax.X(A.x))/2,(ax.Y(M.y)+ax.Y(A.y))/2-12,P.amber,{size:10.5}); M4.lab(c,"MB = "+F(mb0,2),(ax.X(M.x)+ax.X(B.x))/2,(ax.Y(M.y)+ax.Y(B.y))/2+12,P.teal,{size:10.5});
      var ma=Math.hypot(M.x-A.x,M.y-A.y), mb=Math.hypot(M.x-B.x,M.y-B.y);
      ro.set(0,F(ma,3)); ro.set(1,F(mb,3)); ro.set(2,F(Math.abs(ma-mb),3)); ro.set(3,degen?"—":(eq(M)?"sur la médiatrice":(ma<mb?"plus près de A":"plus près de B")));
      nt.set(degen?"A et B sont confondus : il n'y a pas de médiatrice. Sépare-les.":(eq(M)?"MA = MB : M est sur la médiatrice de [AB].":"M n'est pas sur la médiatrice : MA ≠ MB. Du côté de "+(ma<mb?"A":"B")+" de la médiatrice."),degen?"warn":(eq(M)?"ok":""));
    });
  }
});

/* ---------- angle inscrit ---------- */
/* <v8 m4-c09-angle-inscrit> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : M glisse sur le cercle, son angle ne bouge pas ; l'égalité se complète quand l'angle au centre est lu */
var M = D.M, H = 620, RD = Math.PI / 180, nz = function(v){ return D.nz(v, 1) + "°"; };
SFA.sim({
  id:"m4-c09-angle-inscrit", ch:"c09", tag:"Classique",
  titre:"Angle inscrit et angle au centre",
  resume:"M parcourt le cercle : l'angle AMB ne change pas, c'est la moitié de l'angle au centre AOB.",
  but:"Attrape M et promène-le sur le cercle : que fait l'angle AMB ? Glisse ensuite A ou B pour changer l'angle au centre AOB. Que se passe-t-il quand M passe de l'autre côté de [AB] ? Et quand [AB] est un diamètre ?",
  aRetenir:"Un angle inscrit vaut la moitié de l'angle au centre qui intercepte le même arc : AMB = ½·AOB. Tous les angles inscrits interceptant le même arc sont égaux. Si [AB] est un diamètre (AOB = 180°), l'angle inscrit vaut 90°.",
  piege:"L'angle inscrit n'est PAS égal à l'angle au centre, il en est la moitié. Et de l'autre côté de [AB], on obtient 180° − ½·AOB (les deux angles sont supplémentaires).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, drag = null, wake = 5, a = 100, m = 270;
    var al = k.slider("Angle au centre AOB", 20, 180, 5, 100, "°", stop), ms = k.slider("Position de M sur le cercle", 0, 359, 1, 270, "°", stop);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Angle au centre AOB", "Angle inscrit AMB", "Moitié de AOB", "Position de M"]), nt = D.note(k);
    function lire(){ a = +al.value; m = +ms.value; }
    function stop(){ demo.stop(); lire(); wake = 3; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ a = Math.round(va(t, [[12.2, 100], [14, 180], [18.6, 180], [20.2, 100]]) / 2) * 2; m = 270 + 54 * Math.sin(t / TF * 3 * 2 * Math.PI); al.set(Math.round(a / 5) * 5); ms.set(Math.round(m)); }
    var TI = [[0, "L'angle en *M* change-t-il ?"], [3.4, [["Non : en *M*, "], ["toujours 50°", "BL"]]], [7.8, [["Au centre : "], ["100°, le double", "OR"]]], [12.2, "On écarte *A* et *B*"], [14.2, [["Diamètre : "], ["angle droit en *M*", "BL"]]], [18.6, "On rapproche *A* et *B*"], [20.4, [["En *M*, "], ["toujours la moitié", "BL"]], "de l'angle au centre"]];
    c.pointer(function(type, q){ var p = V.pt(q), b = null, bd = 32; if (!G.r) return; wake = 6; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]) + (h[0] === "M" ? 0 : 3); if (d < bd){ bd = d; b = h[0]; } }); if (!b && Math.abs(Math.hypot(p.x - G.x, p.y - G.y) - G.r) < 22) b = "M";
      if (type === "move"){ c.cv.style.cursor = b ? "grab" : "default"; return; } if (type === "down" && b){ stop(); drag = b; }
      if (drag && type !== "up"){ var g = Math.atan2(G.y - p.y, p.x - G.x) / RD; if (drag === "M") ms.set((Math.round(g) + 360) % 360); else { var e = drag === "A" ? g - 90 : 90 - g; e = ((e + 540) % 360) - 180; al.set(D.clamp(Math.round(2 * (e < -90 ? 180 : e) / 5) * 5, 20, 180)); } lire(); } if (type === "up") drag = null; render(); });
    /* ---- égalité avec de vrais angles coiffés : "texte" ou ["texte", couleur] ; {h:"AMB", c} ; {f:[haut, bas]} ---- */
    function lg(ctx, q, s){ if (q.f) return Math.max(lg(ctx, q.f[0], s * 0.86), lg(ctx, q.f[1], s * 0.86)) + s * 0.34; return M.w(ctx, q.h || (Array.isArray(q) ? q[0] : q), s); }
    function pose(ctx, q, x, y, s){ var w = lg(ctx, q, s), z; if (q.f){ z = s * 0.86; M.line(ctx, [[x + s * 0.07, y], [x + w - s * 0.07, y]], "EN", 1.6); pose(ctx, q.f[0], x + (w - lg(ctx, q.f[0], z)) / 2, y - s * 0.54, z); pose(ctx, q.f[1], x + (w - lg(ctx, q.f[1], z)) / 2, y + s * 0.58, z); return w; }
      if (q.h){ M.T(ctx, q.h, x, y, {s:s, c:q.c}); M.line(ctx, [[x + 2, y - s * 0.46], [x + w / 2, y - s * 0.66], [x + w - 2, y - s * 0.46]], q.c, Math.max(1.4, s * 0.052)); return w; }
      M.T(ctx, Array.isArray(q) ? q[0] : q, x, y, {s:s, c:Array.isArray(q) ? q[1] : "EN"}); return w; }
    function egal(ctx, L, W, y, s){ var t = function(){ return L.reduce(function(v, q){ return v + lg(ctx, q, s); }, 0); }; while (t() > W - 36 && s > 16) s -= 0.5; var x = (W - t()) / 2; L.forEach(function(q){ x += pose(ctx, q, x, y, s); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), r = Math.min(W / 2 - 38, 182), cx = W / 2, cy = mob ? 356 : 370, pt = function(g, z){ return [cx + (z || r) * Math.cos(g * RD), cy - (z || r) * Math.sin(g * RD)]; };
      G.x = cx; G.y = cy; G.r = r; M.page(ctx, W, H);
      var gA = 90 + a / 2, gB = 90 - a / 2, A = pt(gA), B = pt(gB), P = pt(m), dB = ((m - gB) % 360 + 360) % 360, nul = Math.min(dB, 360 - dB, Math.abs(dB - a)) < 0.6, petit = !nul && dB < a && a < 180, an = petit ? 180 - a / 2 : a / 2, droit = !nul && a === 180;
      var sM = !on || t >= 3.4, sO = !on || t >= 7.8, cM = petit ? "RO" : "BL";
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.25)); else M.head(ctx, W, nul ? "*M* est sur un bout de l'arc" : [["Angle en *M* : "], [nz(an), cM]], nul ? "il n'y a plus d'angle : déplace *M*" : droit ? ["[*AB*] est un diamètre : le triangle est rectangle en *M*", "[*AB*] est un diamètre : angle droit"] : petit ? ["*M* est passé de l'autre côté de [*AB*] : 180° moins la moitié", "de l'autre côté : 180° moins la moitié"] : ["la moitié de l'angle au centre, partout sur ce côté de [*AB*]", "la moitié de l'angle au centre"]);
      /* l'égalité, toujours centrée à la même place */
      var hM = {h:"AMB", c:cM}, hO = {h:"AOB", c:"OR"}; egal(ctx, nul || !sM ? [hM, " = ", "?"] : !sO ? [hM, " = ", [nz(an), cM]] : petit ? [hM, " = 180° − ", {f:[[nz(a), "OR"], "2"]}, " = ", [nz(an), cM]] : [hM, " = ", {f:[hO, "2"]}, " = ", {f:[[nz(a), "OR"], "2"]}, " = ", [nz(an), cM]], W, 116, mob ? 30 : 34);
      /* cercle, arc AB vu par les deux angles */
      M.cercle(ctx, cx, cy, r, "EN", 1.8); D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "VE"); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, r, -gA * RD, -gB * RD, dB < a && !nul); ctx.stroke(); ctx.restore(); });
      /* positions précédentes de M, en pâle : même angle */
      var fa = on ? Math.min(D.u(t, 3.4, 4), 1 - D.u(t, 7.5, 7.8)) : 0; if (fa > 0) [203, 337].forEach(function(g){ var q = pt(g), u = Math.atan2(A[1] - q[1], A[0] - q[0]), v = Math.atan2(B[1] - q[1], B[0] - q[0]), cp = M.pale(ctx, "BL", 0.66); ctx.save(); ctx.globalAlpha *= fa; M.line(ctx, [A, q, B], cp, 1.5); if (v < u - Math.PI) v += 2 * Math.PI; if (v > u + Math.PI) v -= 2 * Math.PI; M.angle(ctx, q[0], q[1], 34, u, v, cp); M.pt(ctx, q[0], q[1], cp, 4.5); ctx.restore(); });
      /* angle au centre */
      var fo = on ? D.lerp(0.3, 1, D.u(t, 7.8, 8.3) * (1 - D.u(t, 24.6, 25))) : 1, O = [cx, cy], rO = a < 45 ? 60 : 38; ctx.save(); ctx.globalAlpha *= fo; M.zone(ctx, function(x){ x.moveTo(cx, cy); x.arc(cx, cy, rO, -gA * RD, -gB * RD); x.closePath(); }, "OR", 0.18); M.line(ctx, [A, O, B], "OR", 2.4); M.angle(ctx, cx, cy, rO, -gA * RD, -gB * RD, "OR"); ctx.restore();
      if (sO){ var dO = D.clamp(23 / Math.tan(Math.min(89, a / 2) * RD), rO + 18, r * 0.74), loin = function(d, Z){ var l = Math.hypot(Z[0] - P[0], Z[1] - P[1]) || 1; return Math.abs((Z[0] - P[0]) * (cy - d - P[1]) - (Z[1] - P[1]) * (cx - P[0])) / l; }, d1 = dO; while (!nul && d1 < r - 16 && Math.min(loin(d1, A), loin(d1, B)) < 17) d1 += 2; if (d1 < r - 16) dO = d1; M.T(ctx, nz(a), cx, cy - dO, {s:21, c:"OR", a:"center"}); }
      /* angle inscrit */
      var ux = P[0] - cx, uy = P[1] - cy; ux /= r; uy /= r;
      if (!nul){ var u = Math.atan2(A[1] - P[1], A[0] - P[0]), v = Math.atan2(B[1] - P[1], B[0] - P[0]), rM = Math.min(an < 28 ? 76 : petit ? 27 : 44, 0.5 * Math.min(Math.hypot(A[0] - P[0], A[1] - P[1]), Math.hypot(B[0] - P[0], B[1] - P[1]))), q = []; if (v < u - Math.PI) v += 2 * Math.PI; if (v > u + Math.PI) v -= 2 * Math.PI;
        M.zone(ctx, function(x){ x.moveTo(P[0], P[1]); if (droit){ var e = Math.min(20, rM); x.lineTo(P[0] + e * Math.cos(u), P[1] + e * Math.sin(u)); x.lineTo(P[0] + e * (Math.cos(u) + Math.cos(v)), P[1] + e * (Math.sin(u) + Math.sin(v))); x.lineTo(P[0] + e * Math.cos(v), P[1] + e * Math.sin(v)); } else x.arc(P[0], P[1], rM, u, v, v < u); x.closePath(); }, cM, 0.18); M.line(ctx, [A, P, B], cM, 2.4);
        if (droit){ var e = Math.min(20, rM); M.line(ctx, [[P[0] + e * Math.cos(u), P[1] + e * Math.sin(u)], [P[0] + e * (Math.cos(u) + Math.cos(v)), P[1] + e * (Math.sin(u) + Math.sin(v))], [P[0] + e * Math.cos(v), P[1] + e * Math.sin(v)]], cM, 1.6); } else M.angle(ctx, P[0], P[1], rM, u, v, cM);
        if (an >= 28){ var w = (u + v) / 2, d = D.clamp(26 / Math.tan(Math.min(89, an / 2) * RD), rM + 17, 112); M.T(ctx, sM ? nz(an) : "?", P[0] + d * Math.cos(w), P[1] + d * Math.sin(w), {s:22, c:cM, a:"center"}); } }
      /* points et noms */
      M.pt(ctx, cx, cy, "EN", 4); 
      /* nom de O : du côté le plus dégagé, en glissant */
      var dist = function(q, z){ var lx = z[0] - q[0], ly = z[1] - q[1], f = D.clamp(((cx + z[2] - q[0]) * lx + (cy + z[3] - q[1]) * ly) / (lx * lx + ly * ly || 1), 0, 1); return Math.hypot(cx + z[2] - q[0] - f * lx, cy + z[3] - q[1] - f * ly); }, best = null, bv = -1; [[0, 21], [-16, 18], [16, 18], [-21, 5], [21, 5]].forEach(function(z, i){ var v = Math.min.apply(null, [[P, A], [P, B], [O, A], [O, B]].map(function(l){ return dist(l[0], [l[1][0], l[1][1], z[0], z[1]]); })) + (i === G.io ? 3 : 0) + (i ? 0 : 1.5); if (v > bv){ bv = v; best = i; G.zo = z; } }); G.io = best; if (!G.o) G.o = G.zo.slice(); G.o = [D.lerp(G.o[0], G.zo[0], 0.2), D.lerp(G.o[1], G.zo[1], 0.2)];
      M.T(ctx, "*O*", cx + G.o[0], cy + G.o[1], {s:19, a:"center"}); var ext = function(g, n, cc, t2){ var z = pt(g, r + (n[1] === "M" ? 25 : 19)), q = Math.cos(g * RD); M.T(ctx, n, D.clamp(z[0] + (t2 ? q * M.w(ctx, n, 20) * 0.4 : 0), 14 + M.w(ctx, n, 20) / 2, W - 14 - M.w(ctx, n, 20) / 2), z[1], {s:20, a:"center", c:cc}); };
      G.h = [["M", P[0], P[1]], ["A", A[0], A[1]], ["B", B[0], B[1]]]; if (on){ M.pt(ctx, A[0], A[1], "EN", 5.5); M.pt(ctx, B[0], B[1], "EN", 5.5); } else { M.poi(ctx, A[0], A[1], "OR", 6.5); M.poi(ctx, B[0], B[1], "OR", 6.5); } M.poi(ctx, P[0], P[1], cM, 8.5, T0); ext(gA, "*A*"); ext(gB, "*B*"); if (!nul) ext(m, "*M*" + (an < 28 ? " : " + nz(an) : ""), cM, an < 28);
      M.leg(ctx, W, H - (mob ? 30 : 24), [["angle inscrit, en *M*", cM], ["angle au centre, en *O*", "OR"], ["arc *AB*", "VE"]], mob ? 15 : 16.5); V.end();
      ro.set(0, nz(a)); ro.set(1, nul ? "—" : sM ? nz(an) : "?"); ro.set(2, sO ? nz(a / 2) : "?"); ro.set(3, Math.round(m) % 360 + "°" + (nul ? "" : petit ? " (petit arc AB)" : " (grand arc AB)"));
      nt(nul ? "M est confondu avec A ou B : l'angle AMB n'est pas défini. Déplace M." : on && t < 7.8 ? "A et B ne bougent pas, seul M se promène sur le cercle." : droit ? "[AB] est un diamètre : l'angle inscrit vaut 90° pour tout M du cercle (A et B exclus)." : petit ? "M est sur le petit arc : AMB = 180° − " + nz(a / 2) + " = " + nz(an) + ". Les deux angles inscrits sont supplémentaires." : "M est sur le grand arc : AMB = ½ × " + nz(a) + " = " + nz(an) + ", quelle que soit la position de M.", nul ? "warn" : petit ? "warn" : ""); }
    k.draw(function(){ if (!demo.on) lire(); wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m4-c09-angle-inscrit> */

/* ---------- lieu d'un point mobile ---------- */
/* <v8 m4-c09-lieu> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : une manivelle tire un élastique fixé à un clou, le stylo accroché au milieu dessine le lieu sur du papier quadrillé */
var H = 620, RD = Math.PI / 180, BL = D.BLUE, OR = "#d9650f", VE = D.GREEN, R0 = 3, nz = function(v){ return D.nz(v, 2); };
SFA.sim({
  id:"m4-c09-lieu", ch:"c09", tag:"Manipuler",
  titre:"Le lieu d'un point mobile",
  resume:"Un point P tourne sur un cercle ; M est construit à partir de P : quel chemin M parcourt-il ?",
  but:"Tourne la manivelle : P fait le tour de O, et le stylo M, accroché au milieu de l'élastique [AP], laisse une trace. Déplace le clou A, puis change la construction. Pour chaque courbe, donne son centre et son rayon.",
  aRetenir:"Le lieu de M est l'ensemble de toutes les positions de M quand P parcourt son cercle. Ici : milieu de [AP] → cercle de rayon R/2 ; M = symétrique de A par rapport à P → cercle de rayon 2R ; pied de la perpendiculaire → cercle de diamètre [OA] (angle droit : Thalès).",
  piege:"Un lieu se décrit complètement : « cercle de centre … et de rayon … », pas juste « une courbe ronde ». Et il faut parfois préciser quelle partie du cercle est atteinte.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {n:{}}, drag = null, vu = false, th = 40, d = 3, ty = "mil";
    var cs = k.select("Construction de M", [["mil", "M milieu de [AP]"], ["sym", "M symétrique de A par rapport à P"], ["pied", "M pied de la perpendiculaire à (AP) issue de O"]], "mil", stop), ts = k.slider("Position de P sur le cercle", 0, 359, 1, 40, "°", stop), ds = k.slider("Distance OA", 1, 5, 0.5, 3, "", stop);
    var tr = k.toggle("Afficher la trace de M", true, stop), pr = k.toggle("Afficher le cercle annoncé (pointillés)", false, stop), demo = D.demo(k, function(){ cs.set && cs.set("mil"); tr.set && tr.set(true); pr.set && pr.set(false); drive(0); }), ro = k.readouts(["Lieu de M", "Centre", "Rayon"]), nt = D.note(k);
    function lire(){ th = +ts.value; d = +ds.value; ty = cs.value; }
    function stop(){ if (demo.on) demo.stop(); lire(); }
    function va(t, P){ var i, r = P[0][1]; for (i = 1; i < P.length; i++) if (t > P[i - 1][0]) r = D.lerp(P[i - 1][1], P[i][1], D.ease(D.u(t, P[i - 1][0], P[i][0]))); return r; }
    function drive(t){ ty = "mil"; th = 40 + 40 * t; d = va(t, [[17, 3], [18.7, 5], [26, 5], [27, 3]]); ts.set(Math.round(th) % 360); ds.set(Math.round(d * 2) / 2); }
    var TI = [[0, "Où va le milieu de l'élastique ?"], [3.4, "La manivelle fait un tour"], [9.1, [["Le milieu dessine "], ["un cercle", VE]]], [12.8, [["Rayon "], ["divisé par 2", VE]]], [17, [["On déplace "], ["le clou A", OR]]], [18.8, [["Même rayon", VE], [" : le centre a glissé"]]], [22.6, [["Un cercle, "], ["deux fois plus petit", VE]]]];
    function Mde(g, A){ var x = R0 * Math.cos(g * RD), y = R0 * Math.sin(g * RD); if (ty === "mil") return [(x + A) / 2, y / 2]; if (ty === "sym") return [2 * x - A, 2 * y]; var ux = x - A, n2 = ux * ux + y * y; if (n2 < 1e-9) return [A, 0]; var s = -A * ux / n2; return [A + s * ux, s * y]; }
    c.pointer(function(type, q){ var p = V.pt(q); if (!G.u) return; var dP = Math.hypot(p.x - G.P[0], p.y - G.P[1]), dA = Math.hypot(p.x - G.A[0], p.y - G.A[1]), b = dP < 30 && dP <= dA ? "P" : dA < 26 ? "A" : D.inBox(G.F, p) ? "F" : null; if (type === "move"){ c.cv.style.cursor = b ? "grab" : "default"; return; }
      if (type === "down") drag = b; if (drag && type !== "up" && (type === "drag" || drag === "F")){ stop(); vu = true; if (drag === "A") ds.set(D.clamp(Math.round((p.x - G.O[0]) / G.u * 2) / 2, 1, 5)); else ts.set((Math.round(Math.atan2(G.O[1] - p.y, p.x - G.O[0]) / RD) + 360) % 360); lire(); } if (type === "up") drag = null; });
    function tete(ctx, W, big, small, al){ var mob = W < 420, s = mob ? 24 : 29; if (typeof big === "string") big = [[big]]; D.card(ctx, 10, 10, W - 20, 72); while (s > 15 && D.segW(ctx, big, s) > W - 48) s -= 0.5; ctx.save(); if (al != null) ctx.globalAlpha *= al; D.seg(ctx, big, 24, small ? 37.5 : 47, s, "left"); if (small) D.fit(ctx, small, 24, 65, W - 46, {s:mob ? 14 : 15.5, w:700, a:"left", c:D.MUT}); ctx.restore(); }
    /* ---- pièces du montage ---- */
    function barre(ctx, a, b, w, cl, cf){ var L = Math.hypot(b[0] - a[0], b[1] - a[1]), g = Math.atan2(b[1] - a[1], b[0] - a[0]); D.raw(ctx, function(){ ctx.save(); ctx.translate(a[0] + 3, a[1] + 5); ctx.rotate(g); D.rr(ctx, -w / 2, -w / 2, L + w, w, w / 2); ctx.fillStyle = "rgba(20,35,60,.16)"; ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(g); D.rr(ctx, -w / 2, -w / 2, L + w, w, w / 2); ctx.fillStyle = D.lin(ctx, 0, -w / 2, 0, w / 2, [[0, D.shade(cl, 0.45)], [0.4, cl], [1, cf]]); ctx.fill(); ctx.strokeStyle = D.rgba(cf, 0.9); ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }); }
    function rond(ctx, p, r, cl){ D.raw(ctx, function(){ D.disc(ctx, p[0] + 2, p[1] + 3.5, r, "rgba(20,35,60,.20)"); ctx.fillStyle = D.rad(ctx, p[0] - r * 0.35, p[1] - r * 0.4, r * 0.1, r * 1.25, [[0, D.shade(cl, 0.65)], [0.5, cl], [1, D.shade(cl, -0.35)]]); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 6.2832); ctx.fill(); }); }
    function stylo(ctx, p, col){ var g = -58 * RD; D.raw(ctx, function(){ ctx.save(); ctx.translate(p[0] + 8, p[1] + 9); ctx.rotate(g + 0.34); D.rr(ctx, 4, -4, 50, 8, 4); ctx.fillStyle = "rgba(20,35,60,.14)"; ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(g); ctx.fillStyle = D.lin(ctx, 0, -5, 0, 5, [[0, "#f2f5f9"], [1, "#8c98a9"]]); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(13, -4.5); ctx.lineTo(13, 4.5); ctx.closePath(); ctx.fill(); D.rr(ctx, 12, -5.5, 42, 11, 4); ctx.fillStyle = D.lin(ctx, 0, -5.5, 0, 5.5, [[0, D.shade(col, 0.5)], [0.45, col], [1, D.shade(col, -0.3)]]); ctx.fill(); ctx.fillStyle = D.shade(col, -0.35); ctx.fillRect(44, -5.5, 2.5, 11); ctx.restore(); D.disc(ctx, p[0], p[1], 3.4, D.shade(col, -0.2)); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), M = Mde(th, d), I = ty === "sym" ? [-d, 0] : [d / 2, 0], r = ty === "mil" ? R0 / 2 : ty === "sym" ? 2 * R0 : d / 2, part = ty === "pied" && d > R0, s1 = !on || t >= 9.1, s2 = !on || t >= 12.8, cen = ty === "sym" ? "symétrique de A par rapport à O" : "milieu de [OA]";
      if (on) tete(ctx, W, h[1], null, D.u(t, h[0], h[0] + 0.25)); else tete(ctx, W, [["Lieu de M : "], [part ? "un arc de cercle" : "un cercle", VE]], ["rayon " + nz(r) + ", centre I(" + nz(I[0]) + " ; 0) : " + cen, "rayon " + nz(r) + ", centre I(" + nz(I[0]) + " ; 0)"]);
      /* feuille quadrillée : un carreau = une unité */
      var yc = mob ? 428 : 486, F = G.F = [14, 92, W - 14, yc - 12], x0 = ty === "sym" ? -d - 6.5 : -3.55, x1 = ty === "sym" ? Math.max(3, d) + 1.1 : 5.5, y1 = ty === "sym" ? 7.3 : 3.5, u = G.u = Math.min((F[2] - F[0] - 14) / (x1 - x0), (F[3] - F[1] - 8) / (2 * y1)), O = G.O = [(F[0] + F[2]) / 2 - u * (x0 + x1) / 2, (F[1] + F[3]) / 2], X = function(v){ return O[0] + v * u; }, Y = function(v){ return O[1] - v * u; }, i, cv = dk ? "#4fd0a4" : VE;
      D.card(ctx, F[0], F[1], F[2] - F[0], F[3] - F[1], 12); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, F[0], F[1], F[2] - F[0], F[3] - F[1], 12); ctx.clip(); ctx.strokeStyle = dk ? "rgba(130,160,210,.16)" : "rgba(40,95,165,.13)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = Math.ceil((F[0] - O[0]) / u); X(i) < F[2]; i++){ ctx.moveTo(X(i), F[1]); ctx.lineTo(X(i), F[3]); } for (i = Math.ceil((O[1] - F[3]) / u); Y(i) > F[1]; i++){ ctx.moveTo(F[0], Y(i)); ctx.lineTo(F[2], Y(i)); } ctx.stroke(); ctx.restore(); });
      var P = G.P = [X(R0 * Math.cos(th * RD)), Y(R0 * Math.sin(th * RD))], A = G.A = [X(d), Y(0)], m = [X(M[0]), Y(M[1])], c0 = [X(I[0]), Y(0)];
      /* cercle de P, gravé en pointillés */
      ctx.save(); ctx.setLineDash([3, 6]); ctx.strokeStyle = D.rgba(BL, 0.55); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(O[0], O[1], R0 * u, 0, 6.2832); ctx.stroke(); ctx.restore();
      /* trace de M */
      if (on || tr.value){ var pas = on && t < 9, K = [], n = pas ? Math.max(2, Math.ceil((th - 40) / 3)) : 180; for (i = 0; i <= n; i++){ var g = pas ? D.lerp(40, th, i / n) : 2 * i, z = Mde(g, d); if (ty !== "pied" || Math.abs(d - R0) > 1e-9 || g % 360) K.push([X(z[0]), Y(z[1])]); } ctx.save(); if (on) ctx.globalAlpha *= 1 - D.u(t, 26, 26.9); if (!pas && !part){ ctx.fillStyle = D.rgba(VE, 0.08); ctx.beginPath(); ctx.arc(c0[0], c0[1], r * u, 0, 6.2832); ctx.fill(); } D.line(ctx, K, VE, 4); ctx.restore(); }
      if (on && t > 17 && t < 26){ ctx.save(); ctx.globalAlpha = 0.45 * Math.min(D.u(t, 17, 17.5), 1 - D.u(t, 25.4, 26)); ctx.setLineDash([5, 5]); ctx.strokeStyle = VE; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(1.5), O[1], 1.5 * u, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      if (!on && pr.value){ ctx.save(); ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.setLineDash([7, 6]); ctx.beginPath(); ctx.arc(c0[0], c0[1], r * u, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      /* le triangle qui explique : O, A, P et le centre I */
      var ex = on ? D.u(t, 12.6, 13.1) * (1 - D.u(t, 26, 26.6)) : 1; if (ex > 0){ ctx.save(); ctx.globalAlpha *= ex; D.line(ctx, [O, [X(ty === "sym" ? -d : d), O[1]], A], D.MUT, 1.8, [6, 5]); ctx.restore(); }
      /* manivelle, élastique (ou tige), clou, stylo */
      barre(ctx, O, P, mob ? 11 : 15, "#b7c3d3", "#7d8ca1"); rond(ctx, O, mob ? 7 : 9, "#8795aa");
      var ela = function(a, b, w){ D.raw(ctx, function(){ D.line(ctx, [[a[0] + 2, a[1] + 4], [b[0] + 2, b[1] + 4]], "rgba(20,35,60,.14)", w); D.line(ctx, [a, b], dk ? "#e8843a" : OR, w); D.line(ctx, [[a[0], a[1] - w * 0.18], [b[0], b[1] - w * 0.18]], dk ? "#ffc59a" : "#f5a566", w * 0.34); }); }, lg = Math.hypot(P[0] - A[0], P[1] - A[1]) / u;
      if (ty === "pied"){ var ux = Math.cos(Math.atan2(P[1] - A[1], P[0] - A[0])), uy = Math.sin(Math.atan2(P[1] - A[1], P[0] - A[0])), far = lg < 0.05 ? [A[0], A[1] - 1] : null, q0 = (m[0] - A[0]) * ux + (m[1] - A[1]) * uy, a0 = Math.min(0, q0) - 26, a1 = Math.max(lg * u, q0) + 26; if (!far) D.line(ctx, [[A[0] + ux * a0, A[1] + uy * a0], [A[0] + ux * a1, A[1] + uy * a1]], OR, 2.4); D.line(ctx, [O, m], VE, 2.6); var om = Math.hypot(m[0] - O[0], m[1] - O[1]), am = Math.hypot(m[0] - A[0], m[1] - A[1]); if (om > 18 && am > 18){ var v1 = [(O[0] - m[0]) / om * 12, (O[1] - m[1]) / om * 12], v2 = [(A[0] - m[0]) / am * 12, (A[1] - m[1]) / am * 12]; D.line(ctx, [[m[0] + v1[0], m[1] + v1[1]], [m[0] + v1[0] + v2[0], m[1] + v1[1] + v2[1]], [m[0] + v2[0], m[1] + v2[1]]], D.INK, 1.8); } }
      else ela(A, ty === "sym" ? m : P, D.clamp(8 - lg * 0.7, 4, 7));
      if (ex > 0 && ty !== "pied"){ ctx.save(); ctx.globalAlpha *= ex; D.line(ctx, [c0, m], VE, mob ? 3.4 : 4.2); ctx.restore(); }
      rond(ctx, A, mob ? 6.5 : 8, "#c9783a"); rond(ctx, P, mob ? 9 : 11, dk ? "#4f95dd" : "#2a6fb8"); if (!on && !vu) D.appel(ctx, P[0], P[1], mob ? 11 : 13, BL, T0); if (ex > 0){ ctx.save(); ctx.globalAlpha *= ex; D.dot(ctx, c0[0], c0[1], VE, 5); ctx.restore(); } stylo(ctx, m, cv);
      /* noms : chacun glisse vers la place la plus dégagée autour de son point */
      var fs = mob ? 16 : 18, ray = mob ? 19 : 23, T = function(tx, x, y, cc){ D.T(ctx, tx, x, y, {s:fs, w:800, c:cc, halo:true}); }, SG = [[O, P], [A, ty === "sym" ? m : P], [m, [m[0] + 30, m[1] - 48]]]; if (ex > 0.5) SG.push([c0, m], [O, [X(ty === "sym" ? -d : d), O[1]]]); if (ty === "sym") SG.push([O, A]);
      function dsg(x, y, l){ var ax = l[1][0] - l[0][0], ay = l[1][1] - l[0][1], f = D.clamp(((x - l[0][0]) * ax + (y - l[0][1]) * ay) / (ax * ax + ay * ay || 1), 0, 1); return Math.hypot(x - l[0][0] - f * ax, y - l[0][1] - f * ay); }
      function nom(tx, p, cc){ var q = G.n[tx] || (G.n[tx] = {k:-1}), bv = -1, bi = 0, i, e; for (i = 0; i < 12; i++){ var g = i * 30 * RD, x = p[0] + ray * Math.cos(g), y = p[1] + ray * Math.sin(g); e = Math.min.apply(null, SG.map(function(l){ return dsg(x, y, l); })); e = Math.min(e, Math.abs(Math.hypot(x - c0[0], y - c0[1]) - r * u), x - F[0] - 12, F[2] - x - 12); PL.forEach(function(z){ e = Math.min(e, Math.hypot(x - z[0], y - z[1]) * 0.6); }); e += i === q.k ? 3.5 : 0; if (e > bv + 1e-6){ bv = e; bi = i; } } q.k = bi; var tx0 = ray * Math.cos(bi * 30 * RD), ty0 = ray * Math.sin(bi * 30 * RD); if (q.x == null){ q.x = tx0; q.y = ty0; } q.x = D.lerp(q.x, tx0, 0.16); q.y = D.lerp(q.y, ty0, 0.16); PL.push([p[0] + tx0, p[1] + ty0]); T(tx, p[0] + q.x, p[1] + q.y, cc); }
      var PL = [[P[0] + Math.cos(th * RD) * (ray + 2), P[1] - Math.sin(th * RD) * (ray + 1)]]; tas = !on && Math.hypot(P[0] - A[0], P[1] - A[1]) < 16; if (tas) D.T(ctx, "A = P = M", Math.min(A[0] + 15, F[2] - 14 - D.tw(ctx, "A = P = M", fs - 2, 800)), A[1] + 19, {s:fs - 2, w:800, c:OR, a:"left", halo:true}); else { T("P", PL[0][0], PL[0][1], BL); nom("M", m, VE); nom("A", A, OR); } nom("O", O, D.INK); if (ex > 0.5 && Math.abs(c0[0] - O[0]) > 26) nom("I", c0, VE);
      /* carte : les deux longueurs à la même échelle */
      var hc = H - yc - 14; D.card(ctx, 14, yc, W - 28, hc); var lx = 28, bx = mob ? 138 : 196, ub = (W - 14 - 58 - bx) / 6, y2 = yc + hc * 0.24, y3 = yc + hc * 0.52, hb = mob ? 20 : 19, ba = function(y, nom, v, cc, sait){ D.T(ctx, nom, lx, y, {s:mob ? 14 : 15.5, w:800, c:cc, a:"left"}); D.raw(ctx, function(){ D.rr(ctx, bx, y - hb / 2, 6 * ub, hb, 6); ctx.fillStyle = dk ? "rgba(140,170,220,.12)" : "rgba(19,35,58,.06)"; ctx.fill(); }); if (sait){ D.rr(ctx, bx, y - hb / 2, v * ub, hb, 6); ctx.fillStyle = cc; ctx.fill(); } D.T(ctx, sait ? nz(v) : "?", bx + (sait ? v * ub : 0) + 9, y, {s:16, w:800, c:cc, a:"left"}); };
      ba(y2, mob ? "manivelle OP" : "manivelle OP = R", R0, BL, true); ba(y3, mob ? "rayon de M" : "rayon du cercle de M", r, VE, s2); D.T(ctx, s2 ? (mob ? "centre I : " + (ty === "sym" ? "symétrique de A" : "milieu de [OA]") : "centre I(" + nz(on ? Math.round(I[0] * 10) / 10 : I[0]) + " ; 0), " + cen) : s1 ? "centre : ?" : "un carreau = une unité", W / 2, yc + hc * 0.81, {s:mob ? 15 : 16.5, w:800, c:s2 ? VE : D.MUT}); V.end();
      var gl = on && (t > 17 && t < 18.7 || t > 26); ro.set(0, s1 ? (ty === "mil" ? (s2 ? "cercle de rayon R/2" : "cercle") : ty === "sym" ? "cercle de rayon 2R" : "cercle de diamètre [OA]" + (part ? " (un arc seulement)" : "")) : "?"); ro.set(1, s2 ? gl ? "…" : "(" + nz(I[0]) + " ; 0)" : "?"); ro.set(2, s2 ? nz(r) : "?");
      nt(on && t < 12.8 ? "A est un clou, P le bout de la manivelle (OP = 3). Le stylo M est accroché au milieu de l'élastique." : ty === "mil" ? "Dans le triangle OAP, I est le milieu de [OA] et M celui de [AP] : IM = OP/2 = 1,5, quelle que soit la position de P." : ty === "sym" ? "Dans le triangle IAM, O est le milieu de [AI] et P celui de [AM] : IM = 2 × OP = 6, quelle que soit la position de P." : "L'angle OMA est droit : M reste sur le cercle de diamètre [OA]." + (part ? " Comme OA > R, la droite (AP) ne prend pas toutes les directions : seul un arc est atteint." : ""), ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 m4-c09-lieu> */

/* ---------- tangentes ---------- */
SFA.sim({
  id:"m4-c09-tangentes", ch:"c09", tag:"Manipuler",
  titre:"Tangentes à un cercle depuis un point extérieur",
  resume:"Déplace P : les deux tangentes ont toujours la même longueur et sont perpendiculaires aux rayons.",
  but:"Fais glisser P (ou règle le cercle). Compare les longueurs PT₁ et PT₂, vérifie que le rayon OT est perpendiculaire à la tangente PT, et lis l'équation du cercle.",
  aRetenir:"La tangente en T est perpendiculaire au rayon OT. Depuis un point P extérieur (OP > R), il y a deux tangentes de même longueur √(OP² − R²) (Pythagore dans le triangle OTP rectangle en T). L'équation du cercle de centre (h ; k) et de rayon R est (x − h)² + (y − k)² = R².",
  piege:"Si P est sur le cercle, il n'y a qu'une tangente ; si P est à l'intérieur, il n'y en a aucune. Et le signe de h et k dans l'équation est inversé : centre (2 ; −1) donne (x − 2)² + (y + 1)².",
  build:function(k,S){
    var c=k.canvas(0,{ratio:.85});
    var R=k.slider("Rayon R",1,5,0.5,3,"");
    var h=k.slider("Centre : h",-3,3,1,0,"");
    var kk=k.slider("Centre : k",-3,3,1,0,"");
    var Pp={x:7,y:3}, ax=null;
    var ro=k.readouts(["Équation du cercle","OP","Longueur PT₁ = PT₂","Angle T₁PT₂"]);
    var nt=k.note("","");
    c.pointer(function(t,p){ if(!ax||t==="move")return; Pp.x=snap(ax.ix(p.x),-9,9,0.5); Pp.y=snap(ax.iy(p.y),-9,9,0.5); k.redraw(); });
    var M4=window.M4;
    k.draw(function(){
      c.clear(); ax=S.draw.axes(c,{x0:-10,x1:10,y0:-10,y1:10,stepX:2,stepY:2,equal:true}); var ctx=c.ctx;
      var H=h.value,K=kk.value,Rr=R.value, u=ax.X(1)-ax.X(0);
      ctx.save(); ctx.beginPath(); ctx.arc(ax.X(H),ax.Y(K),Rr*u,0,2*PI); ctx.fillStyle=S.draw.tint(P.acc,.08); ctx.fill(); ctx.strokeStyle=P.acc; ctx.lineWidth=2.8; ctx.stroke(); ctx.restore();
      S.draw.dot(c,ax.X(H),ax.Y(K),4.5,P.ink); M4.lab(c,"O",ax.X(H)-12,ax.Y(K)+13,P.ink,{size:11});
      var dx=Pp.x-H, dy=Pp.y-K, d=Math.hypot(dx,dy);
      M4.handle(c,ax.X(Pp.x),ax.Y(Pp.y),P.red,8); M4.lab(c,"P",ax.X(Pp.x)+14,ax.Y(Pp.y)-13,P.red,{size:12});
      ro.set(0,sq("x",H)+" + "+sq("y",K)+" = "+F(Rr*Rr,2)); ro.set(1,F(d,3));
      if(d<Rr-1e-9){ ro.set(2,"—"); ro.set(3,"—"); nt.set("P est à l'intérieur du cercle (OP < R) : aucune tangente.","warn"); return; }
      if(d<1e-9){ return; }
      if(Math.abs(d-Rr)<1e-9){ ro.set(2,"0"); ro.set(3,"180°"); nt.set("P est sur le cercle : une seule tangente, perpendiculaire à OP en P.","warn"); return; }
      var phi=Math.atan2(dy,dx), beta=Math.acos(Rr/d), L=Math.sqrt(d*d-Rr*Rr), T=[[H+Rr*Math.cos(phi+beta),K+Rr*Math.sin(phi+beta)],[H+Rr*Math.cos(phi-beta),K+Rr*Math.sin(phi-beta)]];
      T.forEach(function(q,i){ S.draw.line(c,ax.X(Pp.x),ax.Y(Pp.y),ax.X(q[0]),ax.Y(q[1]),P.green,2.5); S.draw.line(c,ax.X(H),ax.Y(K),ax.X(q[0]),ax.Y(q[1]),P.amber,2,[4,3]); S.draw.dot(c,ax.X(q[0]),ax.Y(q[1]),6,P.green); M4.lab(c,"T"+(i+1),ax.X(q[0])+(q[0]>=H?18:-18),ax.Y(q[1])+(q[1]>=K?-14:14),P.green,{size:11});
        var rx=(H-q[0])/Rr, ry=(K-q[1])/Rr, tx=(Pp.x-q[0])/L, ty=(Pp.y-q[1])/L, s2=11, X0=ax.X(q[0]), Y0=ax.Y(q[1]);
        ctx.save(); ctx.strokeStyle=P.ink; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(X0+rx*s2,Y0-ry*s2); ctx.lineTo(X0+(rx+tx)*s2,Y0-(ry+ty)*s2); ctx.lineTo(X0+tx*s2,Y0-ty*s2); ctx.stroke(); ctx.restore(); });
      S.draw.line(c,ax.X(H),ax.Y(K),ax.X(Pp.x),ax.Y(Pp.y),P.grey,1,[2,4]);
      ro.set(2,F(L,3)); ro.set(3,F(2*Math.asin(Rr/d)/D2R,1)+"°");
      nt.set("Les deux tangentes mesurent "+F(L,3)+" = √("+F(d*d,2)+" − "+F(Rr*Rr,2)+"). Les rayons OT sont perpendiculaires aux tangentes (triangle OTP rectangle en T).","ok");
    });
  }
});

/* ---------- ellipse ---------- */
/* <v8 m4-c09-ellipse> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un carré de pelouse, deux piquets, une ficelle ; le plantoir creuse son sillon, et la carte montre la vraie forme, vue du dessus */
var Q = D.Q, H = 620, RD = Math.PI / 180, BL = "#1a5fa8", OR = "#d9650f", VE = "#0f7a5c", TE = "#8a5428", nz = function(v, d){ return D.nz(v, d == null ? 1 : d); };
SFA.sim({
  id:"m4-c09-ellipse", ch:"c09", tag:"Prolongement",
  titre:"Le jardinier et sa ficelle : l'ellipse",
  resume:"Deux piquets (foyers), une ficelle de longueur fixe : le point M trace une ellipse. Prolongement : les coniques ne sont pas au programme du lycée ; on les retrouve dans le supérieur.",
  but:"Attrape le plantoir M et fais-lui faire le tour, ficelle tendue : la somme MF₁ + MF₂ reste égale à la longueur de la ficelle. Glisse un piquet pour les écarter ou les rapprocher. Que devient l'ellipse quand les deux piquets se touchent ? Glisse la maquette pour la tourner.",
  aRetenir:"L'ellipse est le lieu des points M tels que MF₁ + MF₂ = L (constante). Avec foyers (±c ; 0) et L = 2a : b² = a² − c², équation x²/a² + y²/b² = 1. Si c = 0, c'est un cercle de rayon a.",
  piege:"Il faut L > F₁F₂ pour que la ficelle puisse être tendue. Si L = F₁F₂, le lieu est le segment [F₁F₂] ; si L est plus petit, il n'y a aucun point.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, mem = {}, drag = null, vu = false, orb = Q.orbite(c), L = 10, F = 6, th = 50;
    var Ls = k.slider("Longueur de la ficelle L = MF₁ + MF₂", 6, 18, 0.5, 10, "m", stop), fs = k.slider("Distance entre les piquets F₁F₂ = 2c", 0, 12, 0.5, 6, "m", stop), ts = k.slider("Position de M", 0, 359, 1, 50, "°", stop);
    var demo = D.demo(k, function(){ Ls.set(10); fs.el.max = 10; orb.remet(); drive(0); }), ro = k.readouts(["MF₁", "MF₂", "MF₁ + MF₂", "Équation", "Excentricité e = c/a"]), nt = D.note(k);
    function lire(){ L = +Ls.value; fs.el.max = Math.min(12, L); if (+fs.value > L) fs.set(L); F = +fs.value; th = +ts.value; }
    function stop(){ demo.stop(); lire(); }
    function va(t, P){ var i, r = P[0][1]; for (i = 1; i < P.length; i++) if (t > P[i - 1][0]) r = D.lerp(P[i - 1][1], P[i][1], D.ease(D.u(t, P[i - 1][0], P[i][0]))); return r; }
    function drive(t){ L = 10; F = va(t, [[13, 6], [15, 0], [19.4, 0], [21.2, 6]]); th = 50 + 40 * t; fs.set(Math.round(F * 2) / 2); ts.set(Math.round(th) % 360); }
    var TI = [[0, "Que dessine cette ficelle ?"], [3.4, [["Les deux brins : "], ["toujours 10 m", VE]]], [9.1, [["C'est une "], ["ellipse", TE]]], [13, "On rapproche les piquets"], [15.1, [["Piquets réunis : "], ["un cercle", TE]]], [19.4, "On les écarte à nouveau"], [21.4, [["Elle dessine "], ["une ellipse", TE]]]];
    /* ---- monde : grand axe le long de a ; le point (x ; y) du plan est en (x·u ; −y·u) ---- */
    var A1 = 1.3, ZF = 0.34, ZM = 0.50, ZR = 0.13;
    function cadre(W, nuit, y0, y1){ var U = Q.vue(1, 0, 0, nuit, orb), B = [1e9, 1e9, -1e9, -1e9]; [[-A1, -A1, 0], [A1, -A1, 0], [A1, A1, -0.2], [-A1, A1, -0.2], [-A1, A1, 0], [A1, -A1, -0.2], [A1, A1, 0], [-A1, -A1, 0.34], [-0.85, -0.7, ZM + 0.34]].forEach(function(q){ var p = U.I(q[0], q[1], q[2]); B = [Math.min(B[0], p[0]), Math.min(B[1], p[1]), Math.max(B[2], p[0]), Math.max(B[3], p[1])]; }); var s = Math.min((W - 20) / (B[2] - B[0]), (y1 - y0) / (B[3] - B[1]), 122); return Q.vue(s, W / 2 - s * (B[0] + B[2]) / 2, (y0 + y1) / 2 - s * (B[1] + B[3]) / 2, nuit, orb); }
    c.pointer(function(type, q){ var p = V.pt(q), Y = G.Y, b = null, bd = 30; if (!Y) return; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]) + (h[0] === "M" ? 0 : 4); if (d < bd){ bd = d; b = h[0]; } });
      var plan = !b && G.P && Math.hypot(p.x - G.P[0], p.y - G.P[1]) < G.P[2] * G.P[3] + 22; if (orb.geste(type, p, b || p.y > G.yc)) return; if (type === "move"){ c.cv.style.cursor = b || plan ? "grab" : p.y < G.yc ? "grab" : "default"; return; } if (type === "down") drag = b || (plan ? "P" : null);
      if (drag && type !== "up" && (type === "drag" || drag === "P")){ demo.stop(); vu = true; lire(); var g = L / 2, h = Math.sqrt(Math.max(0, g * g - F * F / 4)), w, x, y; if (drag === "P"){ x = (p.x - G.P[0]) / G.P[2]; y = (G.P[1] - p.y) / G.P[2]; } else { w = Y.inv(p.x, p.y, drag === "M" ? ZM : ZF); x = w[0] / G.u; y = -w[1] / G.u; } if (drag === "M" || drag === "P"){ if (Math.hypot(x, y) > 0.3) ts.set((Math.round(Math.atan2(y / Math.max(h, 0.5), x / g) / RD) + 360) % 360); } else fs.set(D.clamp(Math.round(Math.max(0, drag === "F1" ? -x : x) * 4) / 2, 0, Math.min(12, L))); lire(); } if (type === "up") drag = null; });
    /* piquet de bois taillé en pointe, avec son étiquette de jardin */
    function piquet(x, Y, a, nom, col, am){ var n = Y.n, bo = n ? "#a07a4c" : "#d9a566"; Y.ombre(x, a, 0, 0.07, 0.3); Y.cyl(x, a, 0, 0, 0.036, ZF, bo); Y.cyl(x, a, 0, ZR - 0.022, 0.044, 0.044, col); if (nom) etiq(x, Y, a, nom, col, am); }
    /* étiquette d'un piquet ; elle s'efface quand le plantoir passe devant */
    function etiq(x, Y, a, nom, col, am){ var p = Y.I(a, 0, ZF), d = Math.min.apply(null, [0, 27].map(function(z){ return Math.max(Math.abs(p[0] - am[0]) / 1.15, Math.abs(p[1] - 17 - am[1] + z)); })), al = D.u(d, 24, 36); if (al <= 0) return; x.save(); x.globalAlpha *= al; Q.tag(x, p[0], p[1] - 17, [[nom, col, 15]], p[0], p[1] - 1); x.restore(); }
    function plantoir(x, Y, a, b){ var n = Y.n, bo = n ? "#b98a52" : "#c98f4e"; Y.ombre(x, a, b, 0.075, 0.3); Y.tige(x, [a, b, 0], [a, b, 0.12], 0.030, n ? "#9fb0c8" : "#7c8898"); Y.tige(x, [a, b, 0.10], [a, b, ZM], 0.058, bo); Y.tige(x, [a, b, ZR - 0.02], [a, b, ZR + 0.03], 0.075, n ? "#e8d9bd" : "#f3e7cf"); }
    function arrosoir(x, Y, a, b){ var n = Y.n, z = n ? "#4f7f9f" : "#5b9fc4"; Y.ombre(x, a, b, 0.13, 0.25); Y.tige(x, [a + 0.06, b, 0.05], [a + 0.24, b, 0.22], 0.03, z); Y.cyl(x, a + 0.25, b, 0.20, 0.038, 0.025, z); Y.cyl(x, a, b, 0, 0.095, 0.18, z, {haut:n ? "#20384c" : "#2f5f7c"}); var P = [], i; for (i = 0; i <= 12; i++){ var g = Math.PI * i / 12; P.push(Y.I(a - 0.09 * Math.cos(g), b, 0.18 + 0.12 * Math.sin(g))); } D.line(x, P, D.shade(z, -0.2), Math.max(2, Y.S * 0.026)); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), ag = L / 2, cf = F / 2, bp = Math.sqrt(Math.max(0, ag * ag - cf * cf)), seg = bp < 1e-6, x = ag * Math.cos(th * RD), y = bp * Math.sin(th * RD), d1 = Math.hypot(x + cf, y), d2 = Math.hypot(x - cf, y), r1 = Math.round(d1 * 10) / 10, r2 = Math.round((L - r1) * 10) / 10, s1 = !on || t >= 3.4, s2 = !on || t >= 9.1;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], null, D.u(t, h[0], h[0] + 0.25)); else Q.head(ctx, W, seg ? "Ficelle trop juste : un segment" : F < 1e-6 ? [["Un cercle", TE], [" de " + nz(ag, 2) + " m de rayon"]] : [["Ellipse", TE], [" : " + nz(L) + " m sur " + nz(2 * bp) + " m"]], seg ? ["ficelle aussi longue que l'écart des piquets", "ficelle = écart des piquets"] : ["les deux brins font toujours " + nz(L) + " m à eux deux", "les deux brins : toujours " + nz(L) + " m"]);
      var yc = G.yc = mob ? 338 : 420, Y = G.Y = cadre(W, dk, 62, yc - 10), I = Y.I, am = Math.max(ag, 5), u = G.u = 1.12 / am, Ma = x * u, Mb = -y * u, cB = dk ? "#6fb0ff" : "#2a73c9", cO = dk ? "#ff9d52" : "#e0702a";
      function arc(g0, g1, n){ var P = [], i; for (i = 0; i <= n; i++){ var g = D.lerp(g0, g1, i / n) * RD; P.push(I(ag * Math.cos(g) * u, -bp * Math.sin(g) * u, 0.002)); } return P; }
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "j" + Math.round(Y.S * 10) + yc, function(q){ Y.socle(q, -A1, A1, -A1, A1, {sol:"herbe", ep:0.15, pas:0.26}); });
        /* terre retournée, une fois le tour fini ; sillon creusé jusqu'à M */
        var fin = on ? t >= 9 : true, ft = on ? D.u(t, 9, 9.9) * (1 - D.u(t, 26.2, 27)) : 1; if (ft > 0 && !seg){ ctx.save(); ctx.globalAlpha *= 0.55 * ft; ctx.fillStyle = dk ? "#5b3d22" : "#b98556"; ctx.beginPath(); arc(0, 360, 90).forEach(function(q, i){ ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.fill(); ctx.restore(); }
        var sg = fin ? arc(0, 360, 120) : arc(50, th, Math.max(2, Math.ceil((th - 50) / 3))); ctx.save(); if (on && t > 26.2) ctx.globalAlpha *= 1 - 0.9 * D.u(t, 26.2, 27); D.line(ctx, sg, dk ? "#3b2512" : "#6b3f1c", Math.max(4, Y.S * 0.062)); D.line(ctx, sg.map(function(q){ return [q[0], q[1] + Y.S * 0.012]; }), dk ? "#8a6238" : "#b07a47", Math.max(1.5, Y.S * 0.024)); ctx.restore();
        var ec = 0.022 * (1 - D.u(F, 0, 1.5)), LI = [[-1.06, -1.08, function(){ Y.arbre(ctx, -1.06, -1.08, 0.46, T0); }], [-1.12, 1.10, function(){ Y.arbre(ctx, -1.12, 1.10, 0.30, T0 + 2); }], [1.10, -1.12, function(){ Y.arbre(ctx, 1.10, -1.12, 0.34, T0 + 4); }], [1.0, 1.06, function(){ arrosoir(ctx, Y, 0.98, 1.08); }],
          [(-cf * u + Ma) / 2, Mb / 2, function(){ Y.tige(ctx, [-cf * u, 0, ZR + ec], [Ma, Mb, ZR + ec], 0.038, cB); }], [(cf * u + Ma) / 2, Mb / 2, function(){ Y.tige(ctx, [cf * u, 0, ZR - ec], [Ma, Mb, ZR - ec], 0.038, cO); }], [Ma, Mb, function(){ plantoir(ctx, Y, Ma, Mb); }]];
        var pa = I(Ma, Mb, ZM), ecr = Math.hypot(I(cf * u, 0, 0)[0] - I(-cf * u, 0, 0)[0], I(cf * u, 0, 0)[1] - I(-cf * u, 0, 0)[1]), pres = ecr < 52; if (F > 0.2){ LI.push([-cf * u, 0, function(){ piquet(ctx, Y, -cf * u, pres ? "" : "F₁", BL, pa); }], [cf * u, 0, function(){ piquet(ctx, Y, cf * u, pres ? "" : "F₂", OR, pa); }]); if (pres) LI.push([cf * u + 0.01, 0.01, function(){ etiq(ctx, Y, 0, "F₁ et F₂", "#10305c", pa); }]); } else LI.push([0, 0, function(){ piquet(ctx, Y, 0, "F₁ = F₂", "#10305c", pa); }]);
        Y.trie(ctx, LI); });
      var pm = I(Ma, Mb, ZM), q1 = I(-cf * u, 0, ZF), q2 = I(cf * u, 0, ZF); G.h = [["M", pm[0], pm[1]], ["F1", q1[0], q1[1]], ["F2", q2[0], q2[1]]]; D.raw(ctx, function(){ if (!on && !vu) D.appel(ctx, pm[0], pm[1], 11, dk ? "#9ff0cf" : VE, T0); D.disc(ctx, pm[0], pm[1], 9.5, "#ffffff"); ctx.strokeStyle = VE; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(pm[0], pm[1], 8, 0, 6.2832); ctx.stroke(); }); Q.tag(ctx, pm[0], pm[1] - 27, [["M", VE, 15]], pm[0], pm[1] - 11, W);
      /* carte : la ficelle posée à plat, puis le jardin vu du dessus */
      var x0 = 14, w0 = W - 28; Q.carte(ctx, x0, yc, w0, H - yc - 14); var bx = mob ? x0 + 16 : x0 + 232, bw = x0 + w0 - 18 - bx, yb = yc + (mob ? 32 : 42), hb = 24, w1 = bw * d1 / L;
      D.T(ctx, "la ficelle, posée à plat", bx, yb - 14, {s:13.5, w:700, c:D.MUT, a:"left"}); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx, yb, bw, hb, 8); ctx.clip(); ctx.fillStyle = dk ? "#3a78c2" : "#2a6fb8"; ctx.fillRect(bx, yb, bw, hb); ctx.fillStyle = dk ? "#c9692a" : "#e0702a"; ctx.fillRect(bx + w1, yb, bw, hb); ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fillRect(bx + w1 - 1, yb, 2, hb); ctx.restore(); [[w1 / 2, w1, r1], [w1 + (bw - w1) / 2, bw - w1, r2]].forEach(function(z){ var tx = nz(z[2]) + " m"; if (z[1] > D.tw(ctx, tx, 14.5, 800) + 8) D.T(ctx, tx, bx + z[0], yb + hb / 2 + 0.5, {s:14.5, w:800, c:"#ffffff"}); }); });
      var ye = yb + hb + (mob ? 22 : 28), se = mob ? 19 : 22; D.seg(ctx, [[nz(r1), BL], [" + ", D.INK], [nz(r2), OR], [" = ", D.INK], s1 ? [nz(L) + " m", VE] : ["?", D.INK]], bx + bw / 2, ye, se, "center");
      var ps = mob ? 70 / am : 71 / am, px = mob ? W / 2 : x0 + 116, py = mob ? yc + 176 : yc + 104, X = function(v){ return px + v * ps; }, Z = function(v){ return py - v * ps; }, cu = dk ? "#d9a566" : TE, K = [], i; G.P = [px, py, ps, am]; for (i = 0; i <= 120; i++){ var g = (on && t < 9 ? D.lerp(50, th, i / 120) : 3 * i) * RD; K.push([X(ag * Math.cos(g)), Z(bp * Math.sin(g))]); }
      D.T(ctx, "vu du dessus", mob ? x0 + 16 : x0 + 16, mob ? yc + 102 : yc + 17, {s:13.5, w:700, c:D.MUT, a:"left"}); D.raw(ctx, function(){ if (!(on && t < 9)){ ctx.fillStyle = D.rgba(cu, 0.13); ctx.beginPath(); K.forEach(function(q, i){ ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.fill(); } D.line(ctx, K, cu, 3); }); var ep = 1.6 * (1 - D.u(F, 0, 1.5)), nx = -Math.sin(th * RD) * ep, ny = -Math.cos(th * RD) * ep; D.line(ctx, [[X(-cf) + nx, py + ny], [X(x) + nx, Z(y) + ny]], BL, 2.6); D.line(ctx, [[X(cf) - nx, py - ny], [X(x) - nx, Z(y) - ny]], OR, 2.6); D.disc(ctx, X(-cf), py, 4.5, BL); D.disc(ctx, X(cf), py, 4.5, OR); D.dot(ctx, X(x), Z(y), VE, 5.5);
      /* dimensions de la courbe */
      var ca = s2 ? [["longueur ", D.MUT], [nz(L) + " m", D.INK]] : [["longueur ", D.MUT], ["?", D.INK]], cb = s2 ? [["largeur ", D.MUT], [nz(2 * bp) + " m", D.INK]] : [["largeur ", D.MUT], ["?", D.INK]]; if (mob){ D.seg(ctx, ca, x0 + 16, H - 30, 14.5, "left"); D.seg(ctx, cb, x0 + w0 - 16, H - 30, 14.5, "right"); } else { D.seg(ctx, ca, bx + bw / 2, ye + 34, 16.5, "center"); D.seg(ctx, cb, bx + bw / 2, ye + 58, 16.5, "center"); }
      if (!SFA.studio) orb.conseil(ctx, W - 92, yc - 18, T0); V.end();
      ro.set(0, nz(d1, 2) + " m"); ro.set(1, nz(d2, 2) + " m"); ro.set(2, s1 ? nz(L) + " m = L" : "?"); ro.set(3, seg ? "—" : s2 ? on && (t > 13 && t < 15 || t > 19.4 && t < 21.2) ? "…" : "x²/" + nz(ag * ag, 4) + " + y²/" + nz(bp * bp, 4) + " = 1" : "?"); ro.set(4, s2 ? nz(cf / ag, 3) : "?");
      nt(seg ? "L = F₁F₂ : la ficelle est tendue en ligne droite, le lieu est le segment [F₁F₂]. Il faut L > F₁F₂ pour dessiner une ellipse." : on && t < 9 ? "Une ficelle de 10 m, attachée à deux piquets distants de 6 m ; le plantoir la garde tendue." : on && (t > 13 && t < 15 || t > 19.4 && t < 21.2) ? "La ficelle garde ses 10 m, seul l'écart entre les piquets change." : F < 1e-6 ? "Piquets confondus : chaque brin mesure " + nz(ag, 2) + " m, M reste à la même distance du centre. C'est un cercle." : "b² = a² − c² = " + nz(ag * ag, 4) + " − " + nz(cf * cf, 4) + " = " + nz(bp * bp, 4) + " ; longueur 2a = " + nz(L) + " m, largeur 2b" + D.sg(2 * bp, 1) + nz(2 * bp) + " m.", seg ? "warn" : ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 m4-c09-ellipse> */
})();
