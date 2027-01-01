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
function sorted(a){ return a.slice().sort(function(x,y){return x-y;}); }
function med(a){ var n=a.length; if(!n) return NaN; return n%2 ? a[(n-1)/2] : (a[n/2-1]+a[n/2])/2; }
function quart(a){ var n=a.length; if(n<2) return [a[0],a[0]]; return [med(a.slice(0,Math.floor(n/2))), med(a.slice(Math.ceil(n/2)))]; }
function mean(a){ var s=0; a.forEach(function(v){s+=v;}); return s/a.length; }
function sd(a){ var m=mean(a),s=0; a.forEach(function(v){s+=(v-m)*(v-m);}); return Math.sqrt(s/a.length); }
function rng(seed){ return function(){ seed|=0; seed=seed+0x6D2B79F5|0; var t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }

/* ---------- histogramme interactif ---------- */
var PRE = {
  sym:[0,1,2,4,6,8,6,4,2,1,0],
  droite:[0,6,9,8,6,4,2,1,1,0,0],
  deux:[0,3,6,8,5,2,2,5,8,6,3],
  haut:[0,0,0,1,2,3,5,8,10,8,4]
};
/* <v8 m4-c10-histogramme> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : une bille par note, dans onze tubes ; douze billes passent à 10, la moyenne les suit, la médiane ne bouge pas ; la boîte à moustaches se lit sous les tubes */
var H = 620, RO = D.RED, VE = D.GREEN, BL = "#2a6fb8", OR = "#e08a1e", f2 = function(v){ return D.nz(v, 2); }, PR = {sym:[0, 1, 2, 4, 6, 8, 6, 4, 2, 1, 0], droite:[0, 6, 9, 8, 6, 4, 2, 1, 1, 0, 0], deux:[0, 3, 6, 8, 5, 2, 2, 5, 8, 6, 3], haut:[0, 0, 0, 1, 2, 3, 5, 8, 10, 8, 4]}, FIN = [0, 1, 2, 4, 6, 8, 1, 0, 0, 0, 12];
SFA.sim({
  id:"m4-c10-histogramme", ch:"c10", tag:"Classique",
  titre:"Construire une série et lire ses paramètres",
  resume:"Une bille par note, onze tubes de 0 à 10 : moyenne, médiane, quartiles et écart-type se recalculent à chaque bille.",
  but:"Touche un tube, ou glisse de bas en haut, pour choisir combien d'élèves ont cette note. Suis la moyenne (repère rouge), la médiane (repère vert) et l'écart-type. Essaie d'obtenir une moyenne égale à la médiane, puis très différente.",
  aRetenir:"Moyenne = somme des valeurs / effectif. Médiane : valeur du milieu de la série ordonnée. Quartile Q₁ : plus petite valeur de la série telle qu'au moins 25 % des données lui soient inférieures ou égales ; Q₃ : pareil avec 75 %. Écart interquartile = Q₃ − Q₁. Écart-type σ = √(moyenne des carrés des écarts à la moyenne) : il mesure la dispersion.",
  piege:"L'écart-type n'est pas la moyenne des écarts : on élève les écarts au carré avant de faire la moyenne, puis on prend la racine. Et pour la médiane, on ordonne d'abord la série.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = false, vu = false, sur = null, cnt = PR.sym.slice(), B = [];
    [["Symétrique", "sym"], ["Étalée à droite", "droite"], ["Deux bosses", "deux"], ["Beaucoup de bonnes notes", "haut"]].forEach(function(b){ k.button(b[0], function(){ demo.stop(); cnt = PR[b[1]].slice(); verse(); }); }); k.button("Tout vider", function(){ demo.stop(); cnt = cnt.map(function(){ return 0; }); B = []; });
    var demo = D.demo(k, function(){ vu = false; }), ro = k.readouts(["Effectif n", "Moyenne", "Médiane", "Mode", "Q₁ ; Q₃", "Étendue", "Écart interquartile", "Écart-type σ"]), nt = D.note(k);
    /* ---- billes de la démo : tout vient du temps ---- */
    var SQ = [], MIG = []; (function(){ var L = [], q = PR.sym.map(function(){ return 0; }); PR.sym.forEach(function(n, i){ for (var j = 0; j < n; j++) L.push(i); }); L = L.map(function(v, i){ return [v, (i * 0.61803 + 0.13) % 1]; }).sort(function(a, b){ return a[1] - b[1]; }); L.forEach(function(z, j){ SQ.push({c:z[0], r:q[z[0]]++, s:-2.1 + j * 0.2, m:-1}); });
      [[9, 0], [8, 1], [8, 0], [7, 3], [7, 2], [7, 1], [7, 0], [6, 5], [6, 4], [6, 3], [6, 2], [6, 1]].forEach(function(z, i){ SQ.forEach(function(b){ if (b.c === z[0] && b.r === z[1]) b.m = i; }); }); })();
    function demoPos(t){ var y0 = G.yT - G.d * 0.62; return SQ.map(function(b){ var u = (t - b.s) / 0.5, y = G.yr(b.r), x = b.c, m; if (u < 0) return null; if (u < 1) y = D.lerp(y0, y, u * u); if (b.m >= 0){ m = (t - 11.5 - b.m * 0.19) / 0.7; if (m >= 1){ x = 10; y = G.yr(b.m); } else if (m > 0){ if (m < 0.32) y = D.lerp(G.yr(b.r), y0, D.ease(m / 0.32)); else if (m < 0.68){ x = D.lerp(b.c, 10, D.ease((m - 0.32) / 0.36)); y = y0; } else { x = 10; y = D.lerp(y0, G.yr(b.m), Math.pow((m - 0.68) / 0.32, 2)); } } } return [x, y]; }); }
    /* ---- billes de l'élève : chute libre dans le tube ---- */
    function verse(){ B = []; cnt.forEach(function(n, i){ for (var j = 0; j < n; j++) B.push({c:i, r:j, y:null, v:0, w:j * 0.06 + ((i * 7) % 11) * 0.03}); }); }
    function pose(i, n){ cnt[i] = n; B = B.filter(function(b){ return b.c !== i || b.r < n; }); var h = B.filter(function(b){ return b.c === i; }).length; for (var j = h; j < n; j++) B.push({c:i, r:j, y:null, v:0, w:(j - h) * 0.05}); }
    function prends(){ var t = demo.t; demo.stop(); cnt = (t < 11.5 ? PR.sym : t >= 14.3 ? FIN : SQ.reduce(function(a, b){ a[b.m >= 0 && t > 11.5 + b.m * 0.19 ? 10 : b.c]++; return a; }, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])).slice(); B = []; cnt.forEach(function(n, i){ for (var j = 0; j < n; j++) B.push({c:i, r:j, y:-1, v:0, w:0}); }); }
    c.pointer(function(type, q){ var p = V.pt(q); if (!G.d) return; var i = Math.round((p.x - G.x0) / G.pas), ok = i >= 0 && i <= 10 && p.y > G.yT - 12 && p.y < G.yB + 26, n = D.clamp(Math.ceil((G.yB - 8 - p.y) / G.d), 0, 12); sur = ok && !demo.on ? [i, n] : null; if (type === "move"){ c.cv.style.cursor = ok ? "pointer" : "default"; return; }
      if (type === "down" && ok){ drag = true; if (demo.on) prends(); vu = true; } if (drag && type !== "up" && i >= 0 && i <= 10){ sur = [i, n]; if (cnt[i] !== n) pose(i, n); } if (type === "up"){ drag = false; sur = null; } });
    function calc(q){ var v = [], i, j, n, m, s = 0, md; q.forEach(function(z, i){ for (j = 0; j < z; j++) v.push(i); }); n = v.length; if (!n) return null; m = v.reduce(function(a, b){ return a + b; }, 0) / n; v.forEach(function(z){ s += (z - m) * (z - m); }); md = n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2; var mx = Math.max.apply(null, q), mo = []; q.forEach(function(z, i){ if (z === mx) mo.push(i); }); return {n:n, m:m, md:md, s:Math.sqrt(s / n), q1:v[Math.ceil(n / 4) - 1], q3:v[Math.ceil(3 * n / 4) - 1], a:v[0], b:v[n - 1], mo:mo}; }
    function tete(ctx, W, big, small, al){ var mob = W < 420, s = mob ? 24 : 29; if (typeof big === "string") big = [[big]]; D.card(ctx, 10, 10, W - 20, 72); while (s > 15 && D.segW(ctx, big, s) > W - 48) s -= 0.5; ctx.save(); if (al != null) ctx.globalAlpha *= al; D.seg(ctx, big, 24, small ? 37.5 : 47, s, "left"); if (small) D.fit(ctx, small, 24, 65, W - 46, {s:mob ? 14 : 15.5, w:700, a:"left", c:D.MUT}); ctx.restore(); }
    var TI = [[0, "Moyenne = médiane, toujours ?"], [3.6, "34 notes, une bille par note"], [7, [["Série symétrique : "], ["5", RO], [" et "], ["5", VE]]], [11.4, "Douze notes montent à 10"], [14.4, [["Moyenne 6,1", RO], [", "], ["médiane 5", VE]]], [18.6, [["Médiane", VE], [" : "], ["17 avant", D.BLUE], [", "], ["17 après", D.OTX]]], [22.6, [["Non : "], ["la moyenne", RO], [" suit les extrêmes"]]]];
    function bille(ctx, x, y, r, col){ ctx.fillStyle = D.rad(ctx, x - r * 0.34, y - r * 0.38, r * 0.08, r * 1.25, [[0, D.shade(col, 0.62)], [0.45, col], [1, D.shade(col, -0.30)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); D.disc(ctx, x - r * 0.36, y - r * 0.40, r * 0.17, "rgba(255,255,255,.85)"); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), i, j, pas = G.pas = (W - 28 - (mob ? 20 : 26)) / 11, d = G.d = Math.min(pas - 7, 24.5), x0 = G.x0 = W / 2 - 5 * pas, yT = G.yT = 92 + d + 13, yB = G.yB = yT + 12 * d + 8, X = function(v){ return x0 + v * pas; }, r = d / 2 - 0.4; G.yr = function(j){ return yB - 5 - d / 2 - j * d; };
      var bouge = on && t > 11.4 && t < 14.4, avant = on && t < 7, q = on ? (t < 14.3 ? PR.sym : FIN) : cnt, Z = calc(q), L = on ? demoPos(t) : null, mv = Z ? Z.m : 0; if (bouge) mv = L.reduce(function(a, b){ return a + b[0]; }, 0) / 34;
      if (on) tete(ctx, W, h[1], null, D.u(t, h[0], h[0] + 0.25)); else if (!Z) tete(ctx, W, "Aucune note", "touche un tube pour y mettre des billes"); else tete(ctx, W, [["Moyenne " + f2(Z.m), RO], [", "], ["médiane " + f2(Z.md), VE]], Math.abs(Z.m - Z.md) < 1e-9 ? "elles sont au même endroit" : Z.m > Z.md ? ["la moyenne est tirée vers les notes hautes", "moyenne tirée vers le haut"] : ["la moyenne est tirée vers les notes basses", "moyenne tirée vers le bas"]);
      var y1 = yB + 17, y2 = y1 + (mob ? 25 : 22), y3 = y2 + (mob ? 25 : 22), yc = y3 + 16; D.card(ctx, 14, 92, W - 28, yc - 92);
      /* onze tubes de verre */
      D.raw(ctx, function(){ for (i = 0; i <= 10; i++){ var a = X(i) - d / 2 - 2.6, w = d + 5.2, hv = sur && sur[0] === i; ctx.beginPath(); ctx.moveTo(a, yT); ctx.lineTo(a, yB - w * 0.42); ctx.quadraticCurveTo(a, yB, a + w / 2, yB); ctx.quadraticCurveTo(a + w, yB, a + w, yB - w * 0.42); ctx.lineTo(a + w, yT); ctx.fillStyle = D.lin(ctx, a, 0, a + w, 0, dk ? [[0, "rgba(150,185,235,.20)"], [0.3, "rgba(150,185,235,.06)"], [1, "rgba(150,185,235,.16)"]] : [[0, "rgba(120,150,190,.24)"], [0.3, "rgba(190,210,235,.16)"], [1, "rgba(120,150,190,.20)"]]); ctx.fill(); ctx.strokeStyle = hv ? (dk ? "#7db2ff" : "#1a5fa8") : dk ? "rgba(170,200,240,.45)" : "rgba(90,120,160,.45)"; ctx.lineWidth = hv ? 2 : 1.2; ctx.stroke(); D.line(ctx, [[a - 2, yT], [a + w + 2, yT]], ctx.strokeStyle, 2); } });
      if (Z && !on && !bouge && sur){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 0.5; if (sur[1] > 0 && sur[1] > cnt[sur[0]]){ ctx.setLineDash([3, 3]); ctx.strokeStyle = dk ? "#7db2ff" : "#1a5fa8"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X(sur[0]), G.yr(sur[1] - 1), r, 0, 6.2832); ctx.stroke(); } ctx.restore(); }); }
      /* billes ; au moment du partage, la première moitié de la série reste bleue, la seconde passe en orange */
      var pt = on ? D.u(t, 18.6, 19.2) * (1 - D.u(t, 22.4, 22.9)) : 0; D.raw(ctx, function(){ var R = []; if (on) L.forEach(function(b){ if (b) R.push([b[0], b[1]]); }); else B.forEach(function(b){ if (b.y === -1) b.y = G.yr(b.r); if (b.w > 0){ b.w -= dt; return; } if (b.y === null) b.y = yT - d * 0.6; var g = G.yr(b.r); b.v += 2600 * dt; b.y += b.v * dt; if (b.y >= g){ b.y = g; b.v = b.v > 260 ? -b.v * 0.22 : 0; } R.push([b.c, b.y]); });
        if (pt > 0) R.sort(function(a, b){ return a[0] - b[0] || b[1] - a[1]; }); R.forEach(function(b, n){ bille(ctx, X(b[0]), b[1], r, pt > 0 && n >= R.length / 2 ? D.mix(BL, OR, pt) : dk ? "#4b8fd8" : BL); }); });
      /* graduation et repères */
      for (i = 0; i <= 10; i++) D.T(ctx, String(i), X(i), y1, {s:mob ? 14 : 15.5, w:800, c:D.INK});
      var rep = function(v, y, nom, val, cc, al){ if (al <= 0) return; ctx.save(); ctx.globalAlpha *= al; var x = X(v), tx = nom + (val ? " " + val : ""), w = D.tw(ctx, tx, 15, 800), dr = x + 13 + w < W - 24; ctx.fillStyle = cc; ctx.beginPath(); ctx.moveTo(x, y - 9); ctx.lineTo(x - 7.5, y + 5); ctx.lineTo(x + 7.5, y + 5); ctx.closePath(); ctx.fill(); D.T(ctx, tx, dr ? x + 13 : x - 13, y - 1, {s:15, w:800, c:cc, a:dr ? "left" : "right"}); ctx.restore(); }, ap = on ? D.u(t, 7, 7.5) * (1 - D.u(t, 26.6, 27)) : 1;
      if (Z){ if (on && t > 22.6 && t < 26.6) D.appel(ctx, X(mv), y2 - 1, 7, RO, T0); rep(mv, y2, "moyenne", bouge ? "" : f2(on ? Math.round(mv * 10) / 10 : mv), RO, ap); rep(Z.md, y3, "médiane", bouge ? "" : f2(Z.md), VE, ap); if (on && t < 7){ ctx.save(); ctx.globalAlpha = 1 - D.u(t, 6.6, 7); D.T(ctx, "note sur 10", W / 2, (y2 + y3) / 2, {s:15, w:700, c:D.MUT}); ctx.restore(); } }
      if (!on && !vu && Z){ var i0 = Z.mo[0]; D.raw(ctx, function(){ D.appel(ctx, X(i0), G.yr(cnt[i0] - 1), r + 1, dk ? "#cfe0f6" : "#10305c", T0); }); }
      /* boîte à moustaches, dans l'alignement des tubes */
      var c0 = yc + 10, hc = H - c0 - 14, yb = c0 + hc * 0.36, yt = c0 + hc * 0.79, e = mob ? 13 : 14; D.card(ctx, 14, c0, W - 28, hc); var ab = bouge || avant ? 0 : on ? D.u(t, t < 11 ? 7.2 : 14.4, t < 11 ? 7.9 : 15) * ap : 1;
      if (Z && ab > 0){ ctx.save(); ctx.globalAlpha *= ab; D.line(ctx, [[X(Z.a), yb], [X(Z.q1), yb]], D.INK, 2.4); D.line(ctx, [[X(Z.q3), yb], [X(Z.b), yb]], D.INK, 2.4); [Z.a, Z.b].forEach(function(v){ D.line(ctx, [[X(v), yb - 8], [X(v), yb + 8]], D.INK, 2.4); }); var bw = Math.max(4, X(Z.q3) - X(Z.q1)), bx = (X(Z.q1) + X(Z.q3)) / 2 - bw / 2; D.raw(ctx, function(){ D.rr(ctx, bx, yb - e, bw, 2 * e, 4); ctx.fillStyle = D.lin(ctx, 0, yb - e, 0, yb + e, dk ? [[0, "#3d6ea8"], [1, "#274a78"]] : [[0, "#e4eefa"], [1, "#b9d2ee"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8fbcf5" : "#1a5fa8"; ctx.lineWidth = 2; ctx.stroke(); }); D.line(ctx, [[X(Z.md), yb - e], [X(Z.md), yb + e]], VE, 4);
        D.fit(ctx, ["au moins la moitié des notes : de Q_{1} = " + Z.q1 + " à Q_{3} = " + Z.q3, "au moins la moitié : de Q_{1} = " + Z.q1 + " à Q_{3} = " + Z.q3, "de Q_{1} = " + Z.q1 + " à Q_{3} = " + Z.q3], W / 2, yt, W - 56, {s:mob ? 14.5 : 15.5, w:800, c:D.BLUE}); ctx.restore(); }
      else D.T(ctx, !Z ? "pas encore de série" : bouge ? "la série change" : "notes d'exemple, sur 10", W / 2, c0 + hc / 2, {s:16, w:700, c:D.MUT}); V.end();
      var vals = !Z ? ["0", "—", "—", "—", "—", "—", "—", "—"] : avant ? [t < 3.6 ? "?" : "34", "?", "?", "?", "?", "?", "?", "?"] : bouge ? ["34", "…", "…", "…", "…", "…", "…", "…"] : [String(Z.n), f2(Z.m), f2(Z.md), Z.mo.length > 3 ? "plusieurs" : Z.mo.join(" ; "), Z.q1 + " ; " + Z.q3, String(Z.b - Z.a), String(Z.q3 - Z.q1), f2(Z.s)]; vals.forEach(function(v, n){ ro.set(n, v); });
      nt(!Z ? "Touche un tube : chaque bille est la note d'un élève." : on ? (t < 7 ? "Notes d'exemple, sur 10. Chaque bille est la note d'un élève, rangée dans le tube de sa note." : t < 11.4 ? "Série symétrique autour de 5 : la moyenne et la médiane tombent au même endroit." : t < 14.4 ? "On remplace douze bonnes notes par des 10, sans toucher aux autres." : "Le milieu de la série rangée n'a pas changé : la médiane reste 5. La somme des notes, elle, a grandi.") : "Moyenne = somme des notes ÷ " + Z.n + D.sg(Z.m, 2) + f2(Z.m) + ". Médiane : milieu de la série rangée. Q₁ : au moins 25 % des notes ; Q₃ : au moins 75 %.", ""); }
    verse(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } render(Math.min(dt, 0.033)); }).play();
  }
});
})();
/* </v8 m4-c10-histogramme> */

/* ---------- valeur extrême ---------- */
var BASE=[1.8,2.0,2.1,2.2,2.3,2.4,2.6,2.8,3.0];
SFA.sim({
  id:"m4-c10-extreme", ch:"c10", tag:"Manipuler",
  titre:"Une valeur extrême : qui bouge, moyenne ou médiane ?",
  resume:"Neuf salaires mensuels (en milliers d'euros) et un dixième qui s'envole : compare moyenne et médiane.",
  but:"Fais glisser le 10e salaire (le point orange, ou le curseur). Observe comment la moyenne (rouge) se laisse entraîner alors que la médiane (verte) bouge à peine. Que deviennent l'étendue et l'écart-type ?",
  aRetenir:"La moyenne est sensible aux valeurs extrêmes ; la médiane est « robuste ». Pour une série avec une valeur aberrante, la médiane décrit mieux la valeur typique. L'écart-type et l'étendue, eux, explosent.",
  piege:"Une moyenne n'est pas un « individu typique » : avec un 10e salaire de 30 k€, la moyenne (5,12 k€) dépasse 9 des 10 salaires. Compare toujours moyenne et médiane avant de conclure.",
  build:function(k,S){
    var M=window.M4, P=S.draw.palette, F=S.fmt;
    var c=k.canvas(0,{ratio:.56});
    var xv=k.slider("Valeur du 10e salaire (k€)",1.5,30,0.5,3.5,"k€");
    var ad=k.toggle("Inclure ce 10e salaire",true);
    var ro=k.readouts(["Moyenne","Médiane","Étendue","Écart-type σ"]);
    var nt=k.note("","");
    var geo={};
    k.button("Un patron à 30 k€",function(){ xv.set(30); ad.set&&ad.set(true); });
    k.button("Un salaire comme les autres",function(){ xv.set(2.5); });
    M.grab(c,function(){ return geo.X&&ad.value?[{id:"x",x:geo.X(xv.value),y:geo.y0-22,r:9999}]:[]; },
      function(id,px){ xv.set(M.clamp(Math.round(((px-geo.L)/(geo.W-geo.L-geo.R)*32)*2)/2,1.5,30)); k.redraw(); });
    k.draw(function(){
      M.adapt(c,.8,.56,520);
      c.clear(); var W=c.W,H=c.H,L=26,R=16, X=function(v){return L+v/32*(W-L-R);}, y0=H*0.7, ctx=c.ctx;
      geo={X:X,y0:y0,L:L,R:R,W:W};
      var data=BASE.slice(); if(ad.value) data.push(xv.value);
      var s=sorted(data), m=mean(s), md=med(s), m0=mean(BASE), md0=med(sorted(BASE));
      var gg=ctx.createLinearGradient(0,0,0,H); gg.addColorStop(0,"#ffffff"); gg.addColorStop(1,"#f3f6fb"); ctx.fillStyle=gg; ctx.fillRect(0,0,W,H);
      /* planche (balance) */
      ctx.save(); ctx.fillStyle="#e7ecf4"; ctx.fillRect(L-6,y0,W-L-R+12,7); ctx.strokeStyle="#c8d1de"; ctx.strokeRect(L-6,y0,W-L-R+12,7); ctx.restore();
      for(var v=0;v<=30;v+=5){ S.draw.line(c,X(v),y0+7,X(v),y0+13,P.ink,1.4); S.draw.text(c,String(v),X(v),y0+26,{size:11.5,color:P.grey,weight:700}); }
      S.draw.text(c,"salaire mensuel (k€)",W-R,y0+44,{size:11,color:P.grey,align:"right"});
      /* points empilés */
      var placed=[]; data.forEach(function(v,i){ var isNew=ad.value&&i===data.length-1, lvl=0;
        if(!isNew){ var near=placed.filter(function(q){ return Math.abs(X(q.v)-X(v))<15; }).length; lvl=near; placed.push({v:v}); }
        if(isNew){ S.draw.glow(c,X(v),y0-12,22,P.amber,.5); S.draw.dot(c,X(v),y0-12,8,P.amber); M.lab(c,"10e",X(v),y0-34,P.amber,{size:10.5}); }
        else S.draw.dot(c,X(v),y0-8-lvl*15,6.5,P.acc); });
      /* repères d'origine (sans le 10e) en creux */
      var ghost=function(x,col){ ctx.save(); ctx.strokeStyle=col; ctx.setLineDash([2,3]); ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(x,y0-86); ctx.lineTo(x,y0); ctx.stroke(); ctx.restore(); };
      if(ad.value){ ghost(X(m0),P.red); }
      /* fulcre = moyenne ; drapeau = médiane */
      var fx=X(m); ctx.save(); ctx.fillStyle=P.red; ctx.beginPath(); ctx.moveTo(fx,y0+8); ctx.lineTo(fx-13,y0+36); ctx.lineTo(fx+13,y0+36); ctx.closePath(); ctx.fill(); ctx.restore();
      S.draw.line(c,fx,y0-86,fx,y0,P.red,2.6);
      S.draw.line(c,X(md),y0-112,X(md),y0,P.green,2.6,[6,4]);
      var top=H*.08, medL=X(md)<=X(m);
      M.lab(c,"médiane "+F(md,2)+" k€",Math.max(70,Math.min(W-70,X(md)+(medL?-8:8))),top+4,P.green,{size:11.5});
      M.lab(c,"moyenne "+F(m,2)+" k€ (point d'équilibre)",Math.max(100,Math.min(W-100,X(m))),top+30,P.red,{size:11.5});
      if(ad.value&&Math.abs(X(m)-X(m0))>40){ var yb=y0-70; S.draw.arrow(c,X(m0),yb,X(m),yb,P.red,2); M.lab(c,"+"+F(m-m0,2)+" k€",Math.max(40,Math.min(W-40,(X(m0)+X(m))/2)),yb-14,P.red,{size:10.5}); }
      ro.set(0,F(m,2)+" k€"); ro.set(1,F(md,2)+" k€"); ro.set(2,F(s[s.length-1]-s[0],2)+" k€"); ro.set(3,F(sd(s),2)+" k€");
      nt.set(ad.value?"Sans le 10e salaire : moyenne "+F(m0,2)+" et médiane "+F(md0,2)+". Avec lui : la moyenne varie de "+F(m-m0,2)+" k€, la médiane de "+F(md-md0,2)+" k€.":"Série de 9 salaires : moyenne "+F(m0,2)+" et médiane "+F(md0,2)+" (proches).","");
    });
  }
});


/* ---------- boîtes à moustaches : comparer deux séries ---------- */
var Z=[-2,-1.5,-1.2,-0.8,-0.5,-0.3,-0.1,0,0.1,0.3,0.5,0.8,1.2,1.5,2];
/* <v8 m4-c10-boites> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux classes de 15 élèves posés sur leur note ; on écarte aux deux bouts pour trouver la médiane, puis les quartiles, et la boîte se dessine sous les élèves. Chaque élève se glisse */
var DEV = [-4, -3, -2, -2, -1, -1, 0, 0, 0, 1, 1, 2, 2, 3, 4], CA = D.BLUE, CB = D.VI, N = 15;
var arr = function(v){ return v < 0 ? -Math.round(-v) : Math.round(v); }, serie = function(m, f){ return DEV.map(function(z){ return D.clamp(m + arr(z * f), 0, 20); }); };
SFA.sim({
  id: "m4-c10-boites", ch: "c10", tag: "Comparer",
  titre: "Comparer deux séries avec des boîtes à moustaches",
  resume: "Deux classes de 15 élèves, 10 de moyenne et 10 de médiane chacune : pourtant la boîte de B est deux fois plus longue que celle de A.",
  but: "Glisse un élève sur l'axe des notes : la boîte se redessine. Puis décale toute la classe B, ou étale-la, et regarde ce qui change : la position de la boîte ou sa longueur ?",
  aRetenir: "Une boîte à moustaches résume une série par cinq valeurs : minimum, Q1, médiane, Q3, maximum. La longueur de la boîte est l'écart interquartile Q3 − Q1 : elle mesure la dispersion. Décaler toutes les notes déplace la boîte sans changer sa longueur.",
  piege: "Deux séries de même moyenne peuvent être très différentes. Et une longue boîte ne veut pas dire plus d'élèves : elle contient toujours au moins la moitié des notes, seulement plus espacées.",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {p: []}, TF = 28;
    var st = {val: [serie(10, 1), serie(10, 2)], cur: null, m: 0, f: 2, op: 1, elim: 0, eq: 0, med: 1, qu: 1, bo: 1, mo: 1, ec: 1, sel: null, calme: 1, T: 0, wake: 5, drag: null};
    var s1 = k.slider("Décaler toute la classe B", -4, 4, 1, 0, "points", function(v){ stop(); st.m = v; st.sel = null; st.val[1] = serie(10 + v, st.f); }), s2 = k.slider("Étaler la classe B (écarts multipliés)", 0.5, 2.5, 0.25, 2, "× ceux de A", function(v){ stop(); st.f = v; st.sel = null; st.val[1] = serie(10 + st.m, v); });
    k.button("Notes de départ", function(){ stop(); st.m = 0; st.f = 2; st.sel = null; st.val = [serie(10, 1), serie(10, 2)]; s1.set(0); s2.set(2); }, true);
    var demo = D.demo(k, function(){ st.sel = null; drive(0); }), ro = k.readouts(["A : Q1 ; médiane ; Q3", "B : Q1 ; médiane ; Q3", "A : moyenne ; écart-type", "B : moyenne ; écart-type"]), nt = D.note(k);
    function stop(){ if (demo.on){ var F = film(demo.t); st.val = [K[0].val[0].slice(), F.val[1].slice()]; st.m = F.m; st.f = F.f; s1.set(st.m); s2.set(st.f); st.op = st.med = st.qu = st.bo = st.mo = st.ec = st.calme = 1; st.elim = st.eq = 0; st.sel = null; } demo.stop(); st.wake = 5; }
    /* rang et étage de chaque élève : à note égale, on empile */
    function ranger(v, dv){ var o = v.map(function(z, i){ return i; }).sort(function(a, b){ return v[a] - v[b] || a - b; }), P = [], g = {}; o.forEach(function(i, r){ (g[v[i]] = g[v[i]] || []).push([i, r + 1]); }); for (var q in g) g[q].sort(function(a, b){ return (a[0] === dv ? 0 : 1) - (b[0] === dv ? 0 : 1) || (a[1] % 4 ? 1 : 0) - (b[1] % 4 ? 1 : 0) || a[1] - b[1]; }).forEach(function(z, e){ P[z[0]] = {v: v[z[0]], l: e, r: z[1]}; }); return P; }
    function stats(v){ var s = v.slice().sort(function(a, b){ return a - b; }), m = s.reduce(function(a, b){ return a + b; }, 0) / N; return {mn: s[0], q1: s[3], md: s[7], q3: s[11], mx: s[14], m: m, s: Math.sqrt(s.reduce(function(a, b){ return a + (b - m) * (b - m); }, 0) / N)}; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var B3 = serie(14, 1); B3[0] = 2; var K = [[0, serie(10, 2), 0, 2], [14.1, serie(10, 1), 0, 1], [17.7, serie(14, 1), 4, 1], [22.1, B3, 4, 1]].map(function(z){ return {t: z[0], val: [serie(10, 1), z[1]], m: z[2], f: z[3]}; }), DT = 1.6;
    function film(t){ var h = K[0]; K.forEach(function(z){ if (t >= z.t) h = z; }); return h; }
    function mel(a, b, u){ return a.map(function(p, i){ return {v: D.lerp(p.v, b[i].v, u), l: D.lerp(p.l, b[i].l, u), r: b[i].r}; }); }
    function drive(t){ var F = film(t), n = K.indexOf(F), A = n ? K[n - 1] : F, u = D.ease(D.u(t, F.t, F.t + DT)); st.val = F.val; st.cur = [ranger(F.val[0]), mel(ranger(A.val[1]), ranger(F.val[1]), n ? u : 1)]; st.m = F.m; st.f = F.f; s1.set(D.lerp(A.m, F.m, u)); s2.set(D.lerp(A.f, F.f, u)); st.calme = n ? (u >= 1 ? 1 : 0) : 1;
      st.op = D.u(t, 0.05, 1.7); st.elim = t < 6.2 ? D.clamp((t - 2.1) / 0.24, 0, 7) : 0; st.med = D.ease(D.u(t, 3.8, 4.2)); st.eq = t >= 6.2 && t < 8.3 ? D.clamp((t - 6.5) / 0.34, 0, 3) : 0; st.qu = D.ease(D.u(t, 7.5, 7.9)); st.bo = D.ease(D.u(t, 8.4, 9.2)); st.mo = D.ease(D.u(t, 9.2, 10)); st.ec = D.ease(D.u(t, 10.4, 10.9)); st.sel = n === 3 ? [1, 0] : null; }
    function titre(t){ return D.titre(t, [[0, "Même moyenne, mêmes classes ?", ["A et B ont toutes les deux 10 sur 20 de moyenne", "A et B : 10 sur 20 de moyenne"]], [1.9, "On cherche l'élève du milieu", ["on écarte une note à chaque bout, sept fois de suite", "une note écartée à chaque bout"]], [4.1, [["Médiane : 10 dans les deux classes", D.GREEN]], ["c'est la 8e note sur 15, une fois les notes rangées", "la 8e note sur 15, notes rangées"]],
        [6.2, "Puis le quart et les trois quarts", ["au moins 25 % des notes, puis au moins 75 %", "au moins 25 %, puis au moins 75 %"]], [7.7, [["Q1 et Q3 : 4e et 12e notes", D.OTX]], ["8 et 12 pour A, 6 et 14 pour B"]], [9.2, "Moustaches : jusqu'aux extrêmes", ["de la plus petite à la plus grande note"]],
        [10.7, [["Non : B est deux fois plus étalée", D.VI]], ["longueur de la boîte : 8 points pour B, 4 pour A", "boîte : 8 points pour B, 4 pour A"]], [14.1, "On resserre la classe B", ["chacun se rapproche de 10, la boîte rétrécit"]], [15.8, [["Mêmes boîtes, même dispersion", D.GREEN]], ["Q3 − Q1 = 4 points pour A et pour B"]],
        [17.7, "Chaque élève de B gagne 4 points", ["toute la classe se décale, la boîte aussi"]], [19.4, [["Médiane 14, même longueur de boîte", D.GREEN]], ["décaler les notes ne change pas la dispersion"]], [22.1, "Un seul élève de B tombe à 2", ["que devient la boîte ?"]], [23.8, [["La moustache s'étire, pas la boîte", D.RED]], ["la médiane reste à 14, la moyenne descend à ≈ 13,5", "médiane 14, moyenne ≈ 13,5"]]]); }
    /* ---- gestes : glisser un élève sur l'axe ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = null, bd = 14; G.p.forEach(function(z){ var d = Math.hypot(p.x - z[0], (p.y - z[1]) * 0.4); if (d <= bd){ bd = d; h = [z[2], z[3]]; } });
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; } if (type === "down" && h){ var vi = Math.round(G.ix(p.x)); stop(); st.drag = h; st.sel = h; }
      if (type === "drag" && st.drag){ st.val[st.drag[0]] = st.val[st.drag[0]].slice(); st.val[st.drag[0]][st.drag[1]] = D.clamp(Math.round(G.ix(p.x)), 0, 20); } if (type === "up") st.drag = null; k.redraw(); });
    function debout(ctx, x, y, h, col, al){ D.raw(ctx, function(){ var cn = D.nt(ctx, col), cd = D.dk(ctx) ? D.N.card : "#ffffff", r = h * 0.095, e = h * 0.142, y1 = y - h + r * 2 + h * 0.02, ym = y - h * 0.44; ctx.save(); ctx.lineJoin = "round";
        function corps(){ ctx.beginPath(); ctx.moveTo(x - e, y1 + h * 0.07); ctx.quadraticCurveTo(x - e, y1, x - e * 0.5, y1); ctx.lineTo(x + e * 0.5, y1); ctx.quadraticCurveTo(x + e, y1, x + e, y1 + h * 0.07); ctx.lineTo(x + e * 0.92, ym + h * 0.03); ctx.lineTo(x + e * 0.66, ym + h * 0.02); ctx.lineTo(x + e * 0.62, y); ctx.lineTo(x + e * 0.08, y); ctx.lineTo(x, ym + h * 0.1); ctx.lineTo(x - e * 0.08, y); ctx.lineTo(x - e * 0.62, y); ctx.lineTo(x - e * 0.66, ym + h * 0.02); ctx.lineTo(x - e * 0.92, ym + h * 0.03); ctx.closePath(); }
        corps(); ctx.fillStyle = cd; ctx.strokeStyle = cd; ctx.lineWidth = 2.4; ctx.globalAlpha *= Math.min(1, al * 3); ctx.stroke(); ctx.fill(); D.disc(ctx, x, y - h + r, r + 1.2, cd); ctx.globalAlpha *= al / Math.min(1, al * 3); ctx.fillStyle = D.lin(ctx, 0, y - h, 0, y, [[0, D.shade(cn, 0.12)], [1, D.shade(cn, -0.18)]]); corps(); ctx.fill(); D.disc(ctx, x, y - h + r, r, D.shade(cn, 0.18)); if (al > 0.5) D.disc(ctx, x - r * 0.3, y - h + r * 0.7, r * 0.32, "rgba(255,255,255,.25)"); ctx.restore(); }); }
    function dq(x, d){ return (D.sg(x, d) === " ≈ " ? "≈ " : "") + D.nz(x, d); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, SA = stats(st.val[0]), SB = stats(st.val[1]), ea = SA.q3 - SA.q1, eb = SB.q3 - SB.q1, pts = function(v){ return v + (v > 1 ? " points" : " point"); };
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, [["Boîte A : " + pts(ea), CA], [" · ", D.MUT], ["B : " + pts(eb), CB]], [(ea === eb ? "même dispersion au centre" : (eb > ea ? "B" : "A") + " est plus dispersée au centre") + (SA.md === SB.md ? ", même médiane" : ", médiane " + (SB.md > SA.md ? "+ " : "− ") + Math.abs(SB.md - SA.md) + " pour B"), "médianes : " + SA.md + " et " + SB.md]);
      var L = mob ? 30 : 38, R = W - L, ec = (R - L) / 20, X = function(v){ return L + v * ec; }; G.ix = function(q){ return (q - L) / ec; }; G.p = []; var hc = 252, ca = [quin(st.cur[0]), quin(st.cur[1])];
      [0, 1].forEach(function(z){ D.card(ctx, 10, 90 + z * (hc + 8), W - 20, hc); });
      /* la boîte de A, projetée jusqu'à celle de B */
      if (st.ec > 0){ var BD = [[90 + 132 + 78, 90 + hc], [90 + hc + 54, 90 + hc + 8 + 132 + 78]]; ctx.save(); ctx.globalAlpha = st.ec; D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(110,165,235,.10)" : "rgba(26,95,168,.07)"; BD.forEach(function(b){ ctx.fillRect(X(ca[0].q1), b[0], X(ca[0].q3) - X(ca[0].q1), b[1] - b[0]); }); }); ["q1", "q3"].forEach(function(n){ BD.forEach(function(b){ D.line(ctx, [[X(ca[0][n]), b[0]], [X(ca[0][n]), b[1]]], D.rgba(CA, 0.45), 1.3, [4, 4]); }); }); ctx.restore(); }
      [0, 1].forEach(function(z){ var y = 90 + z * (hc + 8), yg = y + 132, yb = yg + 58, col = z ? CB : CA, s = ca[z], S0 = z ? SB : SA, i, cur = st.cur[z];
        D.T(ctx, z ? "Classe B" : "Classe A", 22, y + 18, {s: 15.5, w: 800, a: "left", c: col}); D.T(ctx, "moyenne " + (on && !st.calme && z ? "?" : dq(S0.m, 1)), 22, y + 37, {s: 13, w: 800, a: "left", c: D.RED});
        var E = []; if (st.qu > 0.5) E.push(["Q1 = " + Math.round(s.q1), D.OTX]); if (st.med > 0.5){ if (E.length) E.push(["  ", D.MUT]); E.push([(mob ? "méd. = " : "médiane = ") + Math.round(s.md), D.GREEN]); } if (st.qu > 0.5) E.push(["  Q3 = " + Math.round(s.q3), D.OTX]); if (E.length) D.seg(ctx, E, W - 22, y + 18, mob ? 13.2 : 14.5, "right");
        /* axe des notes */
        D.raw(ctx, function(){ D.line(ctx, [[L - 8, yg + 1], [R + 8, yg + 1]], dk ? "#8a97aa" : "#5f6b7a", 2); for (i = 0; i <= 20; i++) D.line(ctx, [[X(i), yg + 1], [X(i), yg + (i % 2 ? 4 : 7)]], dk ? "#8a97aa" : "#5f6b7a", 1.2); }); for (i = 0; i <= 20; i += 2) D.T(ctx, i, X(i), yg + 16, {s: 12.6, w: 600, c: D.MUT, halo: true});
        /* des élèves repères à la boîte */
        [["q1", D.ORANGE, st.qu], ["md", D.GREEN, st.med], ["q3", D.ORANGE, st.qu]].forEach(function(q){ if (q[2] > 0) D.line(ctx, [[X(s[q[0]]), yg + 25], [X(s[q[0]]), D.lerp(yg + 25, yb - 20, q[2])]], q[1], 2.2, [3, 3]); });
        /* on écarte aux deux bouts : combien d'élèves de chaque côté */
        if (on && t > 2.1 && st.bo <= 0){ var so = cur.map(function(p){ return p.v; }).sort(function(a, b){ return a - b; }), ph2 = t >= 6.2, n1 = Math.floor(st.elim), n2 = Math.floor(st.eq), SG = ph2 ? [[0, n2, 1], [6, n2, -1], [8, n2, 1], [14, n2, -1]] : [[0, n1, 1], [14, n1, -1]];
          SG.forEach(function(q, j){ if (q[1] < 1) return; var v0 = so[q[0]], v1 = so[q[0] + q[2] * (q[1] - 1)], x0 = X(v0) - q[2] * 7, x1 = X(v1) + q[2] * 5; if (ph2){ var qz = X(j < 2 ? s.q1 : s.q3); x1 = q[2] > 0 ? Math.min(x1, qz - 5) : Math.max(x1, qz + 5); if (j === 1) x0 = Math.min(x0, X(s.md) - 5); if (j === 2) x0 = Math.max(x0, X(s.md) + 5); } else x1 = q[2] > 0 ? Math.min(x1, X(s.md) - 6) : Math.max(x1, X(s.md) + 6); D.line(ctx, [[x0, yb], [x1, yb]], "#9aa8ba", 9); if (!ph2 || q[1] >= 3) D.fit(ctx, ph2 ? [q[1] + ""] : [q[1] + (q[1] > 1 ? " écartés" : " écarté")], ph2 ? (x0 + x1) / 2 : q[2] > 0 ? Math.min((x0 + x1) / 2, X(s.md) - 44) : Math.max((x0 + x1) / 2, X(s.md) + 44), yb + 19, 90, {s: 14, w: 800, c: D.MUT}); });
          if (ph2 && st.qu > 0) ["q1", "q3"].forEach(function(n){ D.line(ctx, [[X(s[n]), yb - 20 * st.qu], [X(s[n]), yb + 20 * st.qu]], D.ORANGE, 4.5); }); }
        /* boîte et moustaches */
        if (st.mo > 0){ [[s.q1, s.mn], [s.q3, s.mx]].forEach(function(q){ var e = D.lerp(q[0], q[1], st.mo); if (Math.abs(q[0] - q[1]) > 0.02) D.line(ctx, [[X(q[0]), yb], [X(e), yb]], col, 3); D.line(ctx, [[X(e), yb - 11], [X(e), yb + 11]], col, 3); }); }
        if (st.bo > 0){ var xa = X(D.lerp(s.md, s.q1, st.bo)), xb = X(D.lerp(s.md, s.q3, st.bo)); D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; } D.rr(ctx, xa, yb - 20, Math.max(2, xb - xa), 40, 4); ctx.fillStyle = dk ? D.lin(ctx, 0, yb - 20, 0, yb + 20, [[0, D.mix("#16243a", z ? "#8f6ae8" : "#3f86d8", 0.5)], [1, D.mix("#16243a", z ? "#8f6ae8" : "#3f86d8", 0.34)]]) : D.lin(ctx, 0, yb - 20, 0, yb + 20, z ? [[0, "#e9e0fb"], [1, "#cdbcf3"]] : [[0, "#dcebfa"], [1, "#b3d0ee"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = cn; ctx.lineWidth = 2.6; D.rr(ctx, xa, yb - 20, Math.max(2, xb - xa), 40, 4); ctx.stroke(); }); }
        if (st.med > 0) D.line(ctx, [[X(s.md), yb - 20 * st.med], [X(s.md), yb + 20 * st.med]], D.GREEN, 4.5);
        if (st.bo > 0.95){ ctx.save(); ctx.translate(X(s.m), yb); ctx.rotate(Math.PI / 4); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fillRect(-5, -5, 10, 10); }); ctx.strokeStyle = D.RED; ctx.lineWidth = 2.4; ctx.strokeRect(-5, -5, 10, 10); ctx.restore(); }
        if (st.ec > 0){ ctx.save(); ctx.globalAlpha = st.ec; var u0 = X(s.q1), u1 = X(s.q3), ye = yb + 30, tx = "Q3 − Q1 = " + Math.round(s.q3 - s.q1), wx = D.tw(ctx, tx, 14.5, 800) / 2; if (u1 - u0 > 16){ D.arrow(ctx, (u0 + u1) / 2, ye, u0 + 1, ye, D.OTX, 2, 7); D.arrow(ctx, (u0 + u1) / 2, ye, u1 - 1, ye, D.OTX, 2, 7); } D.T(ctx, tx, D.clamp((u0 + u1) / 2, 22 + wx, W - 22 - wx), ye + 16, {s: 14.5, w: 800, c: D.OTX, halo: true}); ctx.restore(); }
        /* les quinze élèves */
        var mxl = 1; cur.forEach(function(p){ mxl = Math.max(mxl, p.l + 1); }); var hp = 58, lh = Math.min(14, 28 / Math.max(1, mxl - 1)), O = []; for (i = 0; i < N; i++) O.push(i); O.sort(function(a, b){ return cur[b].l - cur[a].l || cur[a].v - cur[b].v; });
        O.forEach(function(i){ var p = cur[i], u = D.clamp(st.op * 2.2 - 1.2 * (p.r - 1) / 14, 0, 1); if (u <= 0) return; var x = X(p.v), yy = yg - p.l * lh - 40 * (1 - u * u), g = p.r, al = 1, me = g === 8 && st.med > 0.4, qa = (g === 4 || g === 12) && st.qu > 0.4;
          if (st.elim > 0 && g !== 8 && Math.min(g, 16 - g) <= st.elim) al = 0.2; if (st.eq > 0 && g !== 8){ var g2 = g < 8 ? g : g - 8; if (g2 !== 4 && Math.min(g2, 8 - g2) <= st.eq) al = 0.2; }
          var se = st.sel && st.sel[0] === z && st.sel[1] === i; debout(ctx, x, yy, hp, se ? D.RED : me ? D.GREEN : qa ? D.ORANGE : z ? "#8a6fcb" : "#5486bd", al * Math.min(1, u * 3)); G.p.push([x, yy - hp * 0.62, z, i]); });
        if (st.sel && st.sel[0] === z){ var ps = cur[st.sel[1]]; D.tag(ctx, String(Math.round(ps.v)), D.clamp(X(ps.v), 30, W - 30), Math.max(y + 50, yg - ps.l * lh - hp - 14), {s: 13.5, c: D.RED}); }
        if (!on && z && !st.sel){ var pq = cur[14]; D.appel(ctx, X(pq.v), yg - hp * 0.6 - pq.l * lh, 15, D.RED, st.T); } });
      D.T(ctx, "notes sur 20", W - 22, 90 + 37, {s: 12.6, w: 700, a: "right", c: D.MUT});
      V.end();
      /* ---- cases et note ---- */
      var q3 = function(s, z){ return on && (t < 7.7 || !st.calme && z) ? "?" : s.q1 + " ; " + s.md + " ; " + s.q3; }, me = function(s, z){ return on && !st.calme && z ? "?" : dq(s.m, 2) + " ; " + (on && t < 10.7 ? "?" : dq(s.s, 2)); }; ro.set(0, q3(SA, 0)); ro.set(1, q3(SB, 1)); ro.set(2, me(SA, 0)); ro.set(3, me(SB, 1));
      var bq = !on && (10 + st.m + 4 * st.f > 20 || 10 + st.m - 4 * st.f < 0) ? " Les notes restent entre 0 et 20 : certaines sont bloquées au bord." : "", ds = SB.s - SA.s;
      if (on && t < 10.7) nt("Notes d'exemple, 15 élèves par classe. Q1 est la 4e note : la plus petite telle qu'au moins 25 % des notes lui soient inférieures ou égales. Q3 est la 12e, avec au moins 75 %.");
      else if (on && !st.calme) nt("Regarde ce qui change : la position de la boîte, ou sa longueur ? Notes d'exemple.");
      else nt((ea === eb ? "Les deux boîtes ont la même longueur (" + pts(ea) + ")" : "La boîte de " + (eb > ea ? "B" : "A") + " est la plus longue : " + pts(Math.max(ea, eb)) + " contre " + Math.min(ea, eb)) + (SA.md === SB.md ? ", les médianes sont égales" : ", mais les médianes diffèrent : " + SA.md + " et " + SB.md) + ". Écarts-types : " + dq(SA.s, 2) + " et " + dq(SB.s, 2) + "." + (Math.abs(SA.m - SB.m) < 1e-9 && Math.abs(ds) > 0.05 ? " Même moyenne, dispersions différentes : la moyenne seule ne suffit pas." : "") + " Losange rouge : la moyenne." + bq + " Notes d'exemple.", ea === eb ? "ok" : "");
    }
    function quin(C){ var s = C.map(function(p){ return p.v; }).sort(function(a, b){ return a - b; }); return {mn: s[0], q1: s[3], md: s[7], q3: s[11], mx: s[14], m: s.reduce(function(a, b){ return a + b; }, 0) / N}; }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(), d = 0; st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { [0, 1].forEach(function(z){ var R = ranger(st.val[z], st.sel && st.sel[0] === z ? st.sel[1] : -1); R.forEach(function(p, i){ d = Math.max(d, Math.abs(p.v - st.cur[z][i].v) + Math.abs(p.l - st.cur[z][i].l)); }); st.cur[z] = d < 0.004 ? R : mel(st.cur[z], R, Math.min(1, dt * 9)); }); if (d > 0.004) st.wake = Math.max(st.wake, 0.5); } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m4-c10-boites> */

/* ---------- classes de largeurs ---------- */
var DUR=(function(){ var r=rng(20261104), a=[]; for(var i=0;i<80;i++){ var u=Math.max(1e-6,r()); a.push(Math.min(99.5,Math.round((4+(-Math.log(u))*17)*10)/10)); } return a; })();
/* <v8 m4-c10-classes> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : quarante élèves alignés par taille se rangent dans des classes ; une case = un élève. On change la largeur, on glisse les bornes : l'histogramme change, les élèves non */
var TA = [152, 153, 156, 157, 157, 158, 159, 160, 161, 161, 162, 162, 163, 163, 164, 164, 166, 167, 167, 169, 171, 172, 173, 174, 175, 176, 176, 177, 177, 178, 178, 179, 181, 182, 183, 183, 184, 185, 187, 188], NB = TA.length, A0 = 150, A1 = 190;
var egales = function(w){ var L = []; for (var v = A0; v <= A1; v += w) L.push(v); return L; }, INEG = [150, 160, 165, 170, 190];
var iv = function(q){ return "[" + q.a + " ; " + q.b + "["; };
SFA.sim({
  id: "m4-c10-classes", ch: "c10", tag: "Piège",
  titre: "Largeur des classes : un histogramme peut mentir",
  resume: "Les mêmes 40 élèves donnent une bosse avec des classes de 10 cm, deux bosses avec des classes de 5 cm, et plus rien avec des classes de 20 cm.",
  but: "Change la largeur des classes, ou glisse une borne sur l'axe : les élèves se rangent autrement. Avec des classes inégales, active le piège « hauteur = effectif » et compare la part des élèves avec la part de la surface.",
  aRetenir: "Dans un histogramme, c'est l'aire d'une barre qui est proportionnelle à l'effectif. Classes de même largeur : on peut lire l'effectif sur la hauteur. Classes inégales : hauteur = effectif ÷ largeur. La moyenne calculée avec les centres des classes n'est qu'une estimation.",
  piege: "Si on prend l'effectif comme hauteur, une classe large paraît bien trop importante. Et le choix de la largeur peut cacher une bosse : regarde toujours les classes avant de conclure.",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 29;
    var st = {E: egales(10), nv: false, sel: -1, cur: null, mx: 10.4, op: 1, calme: 1, T: 0, wake: 5, drag: -1};
    var sg = k.seg("Largeur des classes", [["2", "2 cm"], ["5", "5 cm"], ["10", "10 cm"], ["20", "20 cm"], ["i", "inégales"]], "10", function(v){ stop(); st.sel = -1; st.E = v === "i" ? INEG.slice() : egales(+v); });
    var tg = k.toggle("Piège : prendre l'effectif comme hauteur", false, function(v){ stop(); st.nv = v; });
    var demo = D.demo(k, function(){ st.sel = -1; drive(0); }), ro = k.readouts(["Nombre de classes", "Classe modale", "Moyenne des 40 tailles", "Moyenne par les centres"]), nt = D.note(k);
    function stop(){ if (demo.on){ var F = film(demo.t); st.E = F.E.slice(); st.nv = F.nv; st.sel = -1; st.op = 1; sync(); } demo.stop(); st.wake = 5; }
    function largeur(E){ var w = E[1] - E[0]; for (var i = 1; i < E.length; i++) if (E[i] - E[i - 1] !== w) return 0; return w; }
    function sync(){ var w = largeur(st.E), s = w === 2 || w === 5 || w === 10 || w === 20 ? String(w) : "i"; if (sg.value !== s) sg.set(s); if (tg.value !== st.nv) tg.set(st.nv); }
    /* ---- rangement : une case par élève ; unité = 5 cm × 1 rang. Piège : une case par rang, étirée sur toute la classe ---- */
    function ranger(E, nv){ var P = [], C = [], i, j = 0, mx = 0, pleines = 0, sw = 0;
      for (i = 0; i < E.length - 1; i++){ var q = {a: E[i], b: E[i + 1], n: 0, i0: j}; while (j < NB && TA[j] < q.b){ q.n++; j++; } q.w = q.b - q.a; q.h = nv ? q.n : q.n * 5 / q.w; if (q.n) pleines++; sw += q.n * q.w; mx = Math.max(mx, q.h); C.push(q); }
      var gap = pleines > 1 ? Math.min(0.022, 0.13 / (pleines - 1)) : 0, pas = (1 - gap * (pleines - 1)) / NB, x = 0;
      C.forEach(function(q){ if (!q.n) return; var nc = nv ? 1 : Math.max(1, Math.round(q.w / 5)), nr = Math.max(1, Math.floor(q.n / nc)), m, r, o, yy = 0, id = q.i0; q.part = nv ? q.n * q.w / sw : q.n / NB;
        for (r = 0; r < nr; r++){ m = Math.floor(q.n / nr) + (r < q.n % nr ? 1 : 0); var hr = nv ? 1 : m * 5 / q.w; for (o = 0; o < m; o++) P[id++] = {x: q.a + o * q.w / m, y: yy, w: q.w / m, h: hr}; yy += hr; }
        for (o = 0; o < q.n; o++) P[q.i0 + o].s = x + (o + 0.5) * pas; x += q.n * pas + gap; });
      return {P: P, C: C, mx: Math.max(10.4, mx * 1.04)}; }
    function moy(){ return TA.reduce(function(a, b){ return a + b; }, 0) / NB; }
    function centres(C){ return C.reduce(function(s, q){ return s + q.n * (q.a + q.b) / 2; }, 0) / NB; }
    function modale(C){ var m = Math.max.apply(null, C.map(function(q){ return q.n / q.w; })), L = C.filter(function(q){ return Math.abs(q.n / q.w - m) < 1e-9; }); return L; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var K = [[0, egales(10), false], [6.4, egales(5), false], [11, egales(20), false], [14.5, egales(2), false], [18, INEG, true], [23.6, INEG, false]].map(function(z){ return {t: z[0], E: z[1], nv: z[2], R: ranger(z[1], z[2])}; }), DT = 1.35;
    function film(t){ var h = K[0]; K.forEach(function(z){ if (t >= z.t) h = z; }); return h; }
    function mel(a, b, u){ return {x: D.lerp(a.x, b.x, u), y: D.lerp(a.y, b.y, u), w: D.lerp(a.w, b.w, u), h: D.lerp(a.h, b.h, u), s: D.lerp(a.s, b.s, u)}; }
    function drive(t){ var F = film(t), n = K.indexOf(F), A = n ? K[n - 1] : F, i; st.E = F.E; st.nv = F.nv; st.cur = [];
      for (i = 0; i < NB; i++) st.cur.push(mel(A.R.P[i], F.R.P[i], D.ease(D.u(t, F.t + 0.4 * i / NB, F.t + 0.9 + 0.4 * i / NB)))); st.mx = D.lerp(A.R.mx, F.R.mx, D.ease(D.u(t, F.t, F.t + 1))); st.op = D.u(t, 0.5, 3.3); st.calme = n ? D.u(t, F.t + DT, F.t + DT + 0.3) : D.u(t, 3.4, 3.7); st.sel = n >= 4 && t > F.t + DT ? 3 : -1; sync(); }
    function titre(t){ return D.titre(t, [[0, "Combien de bosses ?", ["40 élèves, à ranger par classes de taille"]], [1.6, "On range par classes de 10 cm", ["chaque élève tombe dans sa classe"]],
        [3.6, [["Classes de 10 cm : une bosse", D.BLUE]], ["classe la plus fournie : [160 ; 170[, avec 13 élèves", "[160 ; 170[ : 13 élèves, le maximum"]], [6.4, "Et par classes de 5 cm ?", ["les mêmes 40 élèves se rangent autrement"]],
        [8, [["Classes de 5 cm : deux bosses", D.GREEN]], ["9 et 8 élèves, avec un creux entre les deux"]], [11, "Et par classes de 20 cm ?", ["toujours les mêmes 40 élèves"]], [12.5, [["Classes de 20 cm : aucune bosse", D.OTX]], ["20 élèves et 20 élèves : trop large, la forme disparaît", "trop large : la forme disparaît"]],
        [14.5, "Et par classes de 2 cm ?", ["toujours les mêmes 40 élèves"]], [16, [["Classes de 2 cm : dents de scie", D.OTX]], ["trop étroit : des trous et des pics, plus de forme nette", "trop étroit : des trous et des pics"]], [18, "Classes inégales : le piège", ["on prend l'effectif comme hauteur"]],
        [19.7, [["50 % des élèves, ≈ 75 % de la surface", D.RED]], ["chaque élève de [170 ; 190[ est étiré : l'image ment", "les élèves de [170 ; 190[ sont étirés"]], [23.6, "On redonne à chacun la même aire", ["hauteur = effectif ÷ largeur de la classe"]],
        [25.1, [["50 % des élèves, 50 % de la surface", D.GREEN]], ["[170 ; 190[ : 20 élèves ÷ 20 cm = 1 élève par cm", "20 élèves ÷ 20 cm = 1 élève par cm"]]]); }
    /* ---- gestes : glisser une borne, cliquer une barre ---- */
    c.pointer(function(type, q){ var p = V.pt(q), a = G.a, i, h = -1, bd = 13, E = st.E; if (!a) return; if (type !== "move") st.wake = 5;
      if (E.length < 14 && p.y > G.T - 10 && p.y < a.B + 32) for (i = 1; i < E.length - 1; i++){ var d = Math.abs(p.x - a.X(E[i])); if (d < bd && (p.y > a.B - 24 || d < 6)){ bd = d; h = i; } }
      var g = -1; if (p.x > a.L && p.x < a.R && p.y > G.T && p.y < a.B) E.forEach(function(v, j){ if (a.ix(p.x) >= v && j < E.length - 1) g = j; });
      if (type === "move"){ c.cv.style.cursor = h > 0 ? "ew-resize" : g >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (h > 0){ stop(); st.E = st.E.slice(); st.drag = h; st.sel = -1; } else if (g >= 0){ var v0 = a.ix(p.x); stop(); st.sel = -1; st.E.forEach(function(v, j){ if (v0 >= v && j < st.E.length - 1) st.sel = j; }); } }
      if (type === "drag" && st.drag > 0){ i = st.drag; st.E[i] = D.clamp(Math.round(a.ix(p.x)), st.E[i - 1] + 2, st.E[i + 1] - 2); sync(); }
      if (type === "up") st.drag = -1; k.redraw(); });
    /* ---- dessins ---- */
    var CA = "#17857f", CB = "#2a67b5", CC = "#6a45bd", COL = TA.map(function(v){ var u = (v - A0) / (A1 - A0); return u < 0.5 ? D.mix(CA, CB, u * 2) : D.mix(CB, CC, u * 2 - 1); });
    function debout(ctx, x, y, h, col){ D.raw(ctx, function(){ var cn = D.nt(ctx, col), cd = D.dk(ctx) ? D.N.card : "#ffffff", r = h * 0.083, e = h * 0.125, y1 = y - h + r * 2 + h * 0.025, ym = y - h * 0.45; ctx.save(); ctx.lineJoin = "round";
        ctx.beginPath(); ctx.moveTo(x - e, y1 + h * 0.06); ctx.quadraticCurveTo(x - e, y1, x - e * 0.5, y1); ctx.lineTo(x + e * 0.5, y1); ctx.quadraticCurveTo(x + e, y1, x + e, y1 + h * 0.06); ctx.lineTo(x + e * 0.92, ym + h * 0.03); ctx.lineTo(x + e * 0.66, ym + h * 0.02); ctx.lineTo(x + e * 0.62, y); ctx.lineTo(x + e * 0.08, y); ctx.lineTo(x, ym + h * 0.1); ctx.lineTo(x - e * 0.08, y); ctx.lineTo(x - e * 0.62, y); ctx.lineTo(x - e * 0.66, ym + h * 0.02); ctx.lineTo(x - e * 0.92, ym + h * 0.03); ctx.closePath();
        ctx.strokeStyle = cd; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = D.lin(ctx, 0, y - h, 0, y, [[0, D.shade(cn, 0.1)], [1, D.shade(cn, -0.2)]]); ctx.fill(); D.disc(ctx, x, y - h + r, r + 1.1, cd); D.disc(ctx, x, y - h + r, r, D.shade(cn, 0.2)); ctx.restore(); }); }
    function kase(ctx, x, y, w, h, col, base, sx){ var dk = D.dk(ctx), g = Math.min(1.1, w * 0.06); if (w < 1 || h < 1) return; D.raw(ctx, function(){ var cn = D.nt(ctx, col); D.rr(ctx, x + g, y + 0.8, w - 2 * g, Math.max(0.6, h - 1.6), Math.min(4, h * 0.25)); ctx.fillStyle = dk ? D.rgba(cn, 0.24) : D.rgba(cn, 0.17); ctx.fill(); ctx.strokeStyle = D.rgba(cn, 0.45); ctx.lineWidth = 0.8; ctx.stroke(); });
      var r = Math.min(Math.min(w, base) / 4.1, h / 4.1, 8.5); if (r < 1.2) return; ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(sx, 1); D.perso(ctx, 0, -0.75 * r, r, col, {nu: 1}); ctx.restore(); }
    function pct(v){ return (Math.abs(v * 100 - Math.round(v * 100)) < 1e-9 ? "" : "≈ ") + D.fx(v * 100, 0) + " %"; }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, R = ranger(st.E, st.nv), C = R.C, w = largeur(st.E), eg = w > 0, i, vu = !on || st.calme > 0.5, sel = st.sel >= 0 && st.sel < C.length ? st.sel : -1;
      if (!on && sel < 0 && !eg){ var bo = -1; C.forEach(function(q, j){ var z = q.n ? (st.nv ? q.part - q.n / NB : q.n / q.w) : -1; if (z > bo + 1e-9){ bo = z; sel = j; } }); }
      var s = sel >= 0 ? C[sel] : null, plus = function(n){ return n + (n > 1 ? " élèves" : " élève"); };
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (st.nv && !eg && s) D.head(ctx, W, [[D.fx(100 * s.n / NB, 1).replace(",0", "") + " % des élèves, " + pct(s.part) + " de la surface", Math.abs(s.part - s.n / NB) > 0.005 ? D.RED : D.GREEN]], [iv(s) + " : " + plus(s.n) + ", l'effectif pris comme hauteur", iv(s) + " : " + plus(s.n) + ", hauteur = effectif"]);
      else if (s) D.head(ctx, W, [[iv(s) + " : " + plus(s.n), D.BLUE]], st.nv ? ["classes de même largeur : prendre l'effectif ne trompe pas", "largeurs égales : aucun piège ici"] : [plus(s.n) + " ÷ " + s.w + " cm = " + D.nz(s.n / s.w, 2) + " élève" + (s.n / s.w >= 2 ? "s" : "") + " par cm", s.n + " ÷ " + s.w + " = " + D.nz(s.n / s.w, 2) + " par cm"]);
      else { var M = {2: ["dents de scie", D.OTX, ["trop étroit : des trous et des pics"]], 5: ["deux bosses", D.GREEN, ["9 et 8 élèves, avec un creux entre les deux"]], 10: ["une bosse", D.BLUE, ["[160 ; 170[ : 13 élèves, le maximum"]], 20: ["aucune bosse", D.OTX, ["20 élèves et 20 élèves : la forme disparaît"]]}[w] || [C.length + " classes", D.BLUE, ["toutes de la même largeur"]]; D.head(ctx, W, [["Classes de " + w + " cm : " + M[0], M[1]]], st.nv ? ["largeurs égales : l'effectif comme hauteur ne trompe pas", "largeurs égales : aucun piège ici"] : M[2]); }
      /* ---- les quarante élèves, du plus petit au plus grand : ils ne changent jamais ---- */
      var y0 = 90, hs = 122, sol = y0 + hs - 12, xs = function(f){ return 30 + f * (W - 60); }, px = 78 / 190; D.card(ctx, 10, y0, W - 20, hs); D.fit(ctx, ["les 40 élèves, de 152 à 188 cm : eux ne changent pas", "les 40 élèves : eux ne changent pas"], 22, y0 + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      D.raw(ctx, function(){ D.line(ctx, [[20, sol + 0.5], [W - 20, sol + 0.5]], dk ? "#3a4c6b" : "#b9c6d6", 2); });
      for (i = 0; i < NB; i++) debout(ctx, xs(st.cur[i].s), sol, TA[i] * px, COL[i]);
      if (s && vu && s.n){ var xa = xs(R.P[s.i0].s) - 9, xb = xs(R.P[s.i0 + s.n - 1].s) + 9; ctx.strokeStyle = D.ORANGE; ctx.lineWidth = 2.4; D.rr(ctx, xa, sol - 83, xb - xa, 88, 7); ctx.stroke(); }
      /* ---- histogramme ---- */
      var y1 = y0 + hs + 8, L = mob ? 24 : 34, Rr = W - L, T = G.T = y1 + 40, B = VH - 58, rg = (B - T) / st.mx, a = G.a = {L: L, R: Rr, B: B, X: function(v){ return L + (v - A0) / (A1 - A0) * (Rr - L); }, ix: function(p){ return A0 + (p - L) / (Rr - L) * (A1 - A0); }}, base = a.X(155) - a.X(150), faux = st.nv && !eg; D.card(ctx, 10, y1, W - 20, VH - 10 - y1);
      D.raw(ctx, function(){ for (i = 0; i < C.length; i++) if (i % 2 === 0){ ctx.fillStyle = dk ? "rgba(130,160,210,.07)" : "rgba(19,35,58,.035)"; ctx.fillRect(a.X(C[i].a), T - 8, a.X(C[i].b) - a.X(C[i].a), B - T + 8); } });
      for (i = 0; i < NB; i++){ var q = st.cur[i], X = a.X(q.x), Y = B - (q.y + q.h) * rg, wq = q.w / 5 * base, hq = q.h * rg; if (st.op < 1){ var u = D.clamp(st.op * 1.9 - 0.9 * i / NB, 0, 1); if (u <= 0) continue; u = u * u * (1.6 - 0.6 * u); var hp = TA[i] * px; X = D.lerp(xs(q.s) - hp * 0.12, X, u); Y = D.lerp(sol - hp, Y, u); wq = D.lerp(hp * 0.24, wq, u); hq = D.lerp(hp, hq, u); } kase(ctx, X, Y, wq, hq, COL[i], base, st.op < 1 ? 1 : Math.max(1, q.w / 5 * q.h)); }
      D.fit(ctx, faux ? ["hauteur = effectif : les cases n'ont plus la même aire", "les cases n'ont plus la même aire"] : ["histogramme : une case = un élève, toutes de même aire", "une case = un élève, même aire"], 22, y1 + 17, W - 44, {s: 13.5, w: 800, a: "left", c: faux ? D.RED : D.INK, halo: true});
      ctx.save(); ctx.globalAlpha = on ? st.calme : 1; C.forEach(function(q, j){ if (!q.n) return; var X = a.X(q.a), wq = a.X(q.b) - X, Y = B - q.h * rg, or = j === sel; ctx.strokeStyle = or ? D.ORANGE : D.INK; ctx.lineWidth = or ? 3 : 1.7; ctx.lineJoin = "round"; ctx.strokeRect(X, Y, wq, B - Y); }); C.forEach(function(q, j){ if (q.n) D.T(ctx, q.n, (a.X(q.a) + a.X(q.b)) / 2, B - q.h * rg - 11, {s: mob && q.w < 3 ? 13.5 : 16, w: 800, c: j === sel ? D.OTX : D.INK, halo: true}); }); ctx.restore();
      D.line(ctx, [[L - 6, B], [Rr + 6, B]], D.INK, 2.2);
      var lx = -99; st.E.forEach(function(v, j){ var x = a.X(v), fin = j === st.E.length - 1, lib = st.E.length < 14 && j && !fin; D.line(ctx, [[x, B], [x, B + 5]], D.INK, 1.6); if (lib) D.dot(ctx, x, B, st.drag === j ? D.ORANGE : D.INK, 5.5); if (st.E.length > 14 && v % 10) return; if (x - lx >= 27 && (fin || a.X(A1) - x >= 27)){ D.T(ctx, v, x, B + 18, {s: 13, w: 700, c: st.drag === j ? D.OTX : D.MUT}); lx = x; } });
      if (!on && st.E.length < 14 && st.drag < 0){ i = Math.floor(st.E.length / 2); D.appel(ctx, a.X(st.E[i]), B, 7, D.ORANGE, st.T); }
      D.T(ctx, "taille (cm)", Rr + 6, B + 38, {s: 13, w: 800, a: "right"}); D.fit(ctx, st.E.length < 14 ? ["↔ glisse une borne pour changer les classes", "↔ glisse une borne"] : ["20 classes de 2 cm"], 24, B + 38, W - 140, {s: 13, w: 700, a: "left", c: D.MUT});
      V.end();
      /* ---- cases et note ---- */
      var md = modale(C), m0 = moy(), mc = centres(C); ro.set(0, on && t < 1.6 ? "?" : String(C.length)); ro.set(1, !vu ? "?" : md.length > 1 ? md.length + " à égalité" : iv(md[0])); ro.set(2, D.nz(m0, 2) + " cm"); ro.set(3, !vu ? "?" : (D.sg(mc, 2) === " ≈ " ? "≈ " : "") + D.nz(mc, 2) + " cm");
      var fin = " Tailles d'exemple.", ec = Math.abs(mc - m0), est = ec < 0.005 ? " Avec les centres des classes, la moyenne estimée tombe juste ici : " + D.nz(m0, 2) + " cm." : " Avec les centres des classes, la moyenne est estimée à " + (D.sg(mc, 2) === " ≈ " ? "≈ " : "") + D.nz(mc, 2) + " cm au lieu de " + D.nz(m0, 2) + " cm.";
      if (!vu) nt("Les 40 élèves restent les mêmes : seules les classes changent." + fin);
      else if (st.nv && !eg && s) nt("Piège : la hauteur est l'effectif, donc les classes larges prennent trop de surface et les autres pas assez. " + iv(s) + " : " + plus(s.n) + " sur 40, soit " + D.nz(100 * s.n / NB, 1) + " %, et " + pct(s.part) + " de la surface coloriée. Il faut diviser l'effectif par la largeur." + fin, "warn");
      else if (st.nv) nt("Toutes les classes ont la même largeur : prendre l'effectif comme hauteur garde des aires proportionnelles aux effectifs. Le piège n'existe qu'avec des classes inégales." + fin, "ok");
      else if (!eg) nt("Classes inégales : hauteur = effectif ÷ largeur, donc chaque élève garde la même aire. " + (md.length > 1 ? "Plusieurs classes ont la même densité, la plus grande." : "La classe modale est la plus dense : " + iv(md[0]) + ", " + D.nz(md[0].n / md[0].w, 2) + " élève" + (md[0].n / md[0].w >= 2 ? "s" : "") + " par cm.") + est + fin, "ok");
      else nt((w === 2 ? "Classes trop étroites : l'histogramme montre le hasard de chaque taille." : w === 20 ? "Classes trop larges : les deux barres sont égales, on ne voit plus rien." : w === 10 ? "Avec 10 cm, le creux autour de 170 cm est caché : une seule bosse." : w === 5 ? "Avec 5 cm, on découvre deux groupes, séparés par un creux entre 165 et 175 cm." : "Classes de même largeur : la hauteur suit l'effectif.") + est + fin);
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(), i; st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var R = ranger(st.E, st.nv), e = Math.min(1, dt * 7), d = 0; for (i = 0; i < NB; i++){ st.cur[i] = mel(st.cur[i], R.P[i], e); d = Math.max(d, Math.abs(st.cur[i].y - R.P[i].y) + Math.abs(st.cur[i].x - R.P[i].x)); } st.mx = D.lerp(st.mx, R.mx, e); if (d > 0.005) st.wake = Math.max(st.wake, 0.5); } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m4-c10-classes> */

/* ---------- graphiques trompeurs et Simpson ---------- */
/* <v8 m4-c10-trompeur> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une affiche ne montre que le haut des barres (axe tronqué) ; on tire le cadre jusqu'à 0. Puis le paradoxe de Simpson : deux paquets de 100 exercices, faciles et difficiles */
var A25 = 102, A26 = 108, YM = 112, XE = 0.95, XH = 0.45, YE = 0.9, YH = 0.4, VX = D.BLUE, VY = D.VI;
SFA.sim({
  id: "m4-c10-trompeur", ch: "c10", tag: "Esprit critique",
  titre: "Graphiques trompeurs : axe tronqué et paradoxe de Simpson",
  resume: "102 puis 108 abonnés : sur l'affiche, la seconde barre est 4 fois plus haute. En vrai, la hausse est d'environ 5,9 %. Et une méthode meilleure partout peut perdre au total.",
  but: "Mode « axe tronqué » : tire le bas du cadre orange jusqu'à 0 et regarde l'affiche changer, sans que les données bougent. Mode « Simpson » : glisse la limite entre exercices faciles et difficiles de la méthode X et cherche quand le classement s'inverse.",
  aRetenir: "Un axe vertical qui ne commence pas à 0 exagère les écarts entre les barres. Paradoxe de Simpson : une méthode peut être meilleure dans chaque sous-groupe et pourtant moins bonne au total, quand les groupes n'ont pas la même composition.",
  piege: "Avant de comparer deux barres, lis où commence l'axe. Avant de comparer deux pourcentages globaux, regarde la composition des groupes : le total est une moyenne pondérée.",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 32;
    var st = {md: "axe", y0: 100, h: 80, ht: 80, pousse: 1, vue: 1, six: 1, rt: 1, re: 1, rh: 1, foc: 0, T: 0, wake: 5, drag: ""};
    var mode = k.seg("Le piège", [["axe", "Axe tronqué"], ["simp", "Paradoxe de Simpson"]], "axe", function(v){ stop(); st.md = v; cases(); });
    var s0 = k.slider("Début de l'axe vertical", 0, 100, 1, 100, "", function(v){ stop(); st.y0 = v; }), s1 = k.slider("Exercices difficiles tentés avec X (sur 100)", 20, 80, 20, 80, "", function(v){ stop(); st.ht = v; });
    var demo = D.demo(k, function(){ st.md = "axe"; st.ht = 80; drive(0); }), ra = k.readouts(["Début de l'axe", "Barre 2026 / barre 2025", "Hausse réelle"]), rs = k.readouts(["Réussite totale de X", "Réussite totale de Y", "Difficiles : X et Y"]), nt = D.note(k), vumd = "";
    function cases(){ if (vumd === st.md) return; vumd = st.md; var a = st.md === "axe"; if (mode.value !== st.md) mode.set(st.md); s0.el.parentNode.style.display = a ? "" : "none"; s1.el.parentNode.style.display = a ? "none" : ""; ra.el.style.display = a ? "" : "none"; rs.el.style.display = a ? "none" : ""; }
    function stop(){ if (demo.on){ st.y0 = Math.round(st.y0); s0.set(st.y0); s1.set(st.ht); st.pousse = st.vue = st.six = st.rt = st.re = st.rh = 1; st.foc = 0; } demo.stop(); st.wake = 5; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var K = [[5.2, 100], [9, 0], [12, 0], [13.2, 100]], i, y = 100; for (i = 1; i < K.length; i++) if (t >= K[i - 1][0]) y = D.lerp(K[i - 1][1], K[i][1], D.ease(D.u(t, K[i - 1][0], K[i][0])));
      st.md = t < 14.8 ? "axe" : "simp"; st.y0 = y; s0.set(Math.round(y)); st.pousse = D.ease(D.u(t, 0.2, 1.5)); st.vue = D.ease(D.u(t, 2.4, 3.2)); st.six = D.u(t, 9.1, 10); st.ht = t < 28.2 ? 80 : 20; st.h = D.lerp(80, 20, D.ease(D.u(t, 28.2, 29.4))); s1.set(st.ht);
      st.rt = t < 28.2 ? D.ease(D.u(t, 16.6, 17.4)) : 1; st.re = D.ease(D.u(t, 20.2, 21)); st.rh = D.ease(D.u(t, 22.9, 23.7)); st.foc = t < 20.2 || t >= 25.6 ? 0 : t < 22.9 ? 1 : 2; cases(); }
    function titre(t){ return D.titre(t, [[0, "Les abonnés ont quadruplé ?", ["l'affiche d'un club, de 2025 à 2026"]], [2.4, "L'affiche ne montre que le haut", ["son axe commence à 100, pas à 0"]], [5.2, "On descend l'axe jusqu'à 0", ["les données ne changent pas : 102 et 108"]],
        [9.2, [["En vrai : ≈ + 5,9 %", D.GREEN]], ["6 abonnés de plus pour 102, et c'est tout"]], [12, [["Axe tronqué : barre 4 fois plus haute", D.RED]], ["les mêmes données, une tout autre impression", "mêmes données, autre impression"]],
        [14.8, "Méthode X ou méthode Y ?", ["100 exercices avec chacune : laquelle réussit le mieux ?", "100 exercices avec chacune"]], [16.7, [["Au total, Y gagne : 80 % contre 55 %", VY]], ["on choisit donc Y ? Regarde de quoi les paquets sont faits", "on choisit donc Y ?"]],
        [20.3, [["Faciles : X gagne, 95 % contre 90 %", VX]], ["19 réussis sur 20 avec X, 72 sur 80 avec Y", "19 sur 20 avec X, 72 sur 80 avec Y"]], [23, [["Difficiles : X gagne, 45 % contre 40 %", VX]], ["X est meilleure dans les deux groupes !"]],
        [25.6, [["X a pris 80 exercices difficiles", D.RED]], ["et Y seulement 20 : les deux totaux ne se comparent pas", "Y seulement 20 : totaux incomparables"]], [28.4, [["Même mélange : X 85 %, Y 80 %", D.GREEN]], ["20 difficiles pour chacune : X gagne aussi au total", "20 difficiles pour chacune : X gagne"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), z = ""; if (st.md === "axe" && G.iy && p.x > 10 && p.x < G.xw + 8 && p.y > G.T - 10 && p.y < G.B + 14) z = "y"; if (st.md === "simp" && G.gx && p.x > G.gx[0] - 6 && p.x < G.gx[1] + 6 && p.y > G.gy - 24 && p.y < G.gb + 6) z = "h";
      if (type === "move"){ c.cv.style.cursor = z ? "ns-resize" : "default"; return; } if (type === "down" && z){ stop(); st.drag = z; }
      if (type !== "up" && st.drag === "y"){ st.y0 = Math.round(D.clamp(G.iy(p.y), 0, 100)); s0.set(st.y0); } if (type !== "up" && st.drag === "h"){ st.ht = 100 - 10 * D.clamp(2 * Math.round((p.y - G.gy - 12) / G.th / 2), 2, 8); s1.set(st.ht); }
      if (type === "up") st.drag = ""; k.redraw(); });
    function bar3(ctx, x, y, w, h, col, dp){ if (h < 0.5) return; D.raw(ctx, function(){ var cn = D.nt(ctx, col), e = dp * 0.6; ctx.fillStyle = D.shade(cn, -0.3); ctx.beginPath(); ctx.moveTo(x + w, y); ctx.lineTo(x + w + dp, y - e); ctx.lineTo(x + w + dp, y + h - e); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill(); ctx.fillStyle = D.shade(cn, 0.34); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dp, y - e); ctx.lineTo(x + w + dp, y - e); ctx.lineTo(x + w, y); ctx.closePath(); ctx.fill(); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, [[0, D.shade(cn, 0.16)], [1, D.shade(cn, -0.08)]]); ctx.fillRect(x, y, w, h); }); }
    var C25 = "#5b7ea8", C26 = "#d2503c";
    /* ---- mode 1 : l'affiche et les barres entières ---- */
    function axe(ctx, W, mob, dk, on, t){ var y0 = st.y0, r = (A26 - y0) / (A25 - y0), i, rs2 = D.sg(r, 2) === " ≈ " ? "≈ " : "", ya = 90, hb = 424, T = G.T = ya + 44, B = G.B = ya + hb - 40;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); } else D.head(ctx, W, y0 ? [["Axe à " + y0 + " : barre " + rs2 + D.nz(r, 2) + " fois plus haute", r > 1.15 ? D.RED : D.OTX]] : [["Axe à 0 : l'image dit vrai", D.GREEN]], y0 ? ["en vrai, la hausse est d'environ 5,9 % environ : 102 → 108", "en vrai : ≈ + 5,9 %"] : ["102 → 108 abonnés : ≈ + 5,9 %, une barre à peine plus haute", "102 → 108 abonnés : ≈ + 5,9 %"]);
      D.card(ctx, 10, ya, W - 20, hb);
      /* à gauche : les barres entières, de 0 à 112, et le cadre de l'affiche */
      var x0 = mob ? 50 : 56, bw = mob ? 22 : 34, x1 = x0 + 8, x2 = x1 + bw + 8, xw = G.xw = x2 + bw + 8, Y = function(v){ return B - v / YM * (B - T); }; G.iy = function(p){ return (B - p) / (B - T) * YM; };
      ctx.save(); ctx.globalAlpha = st.vue; D.T(ctx, mob ? "en entier" : "barres entières", (x0 + xw) / 2 - 8, ya + 20, {s: 13.5, w: 800});
      for (i = 0; i <= 100; i += 20) if (Math.abs(i - y0) > 5.5) D.T(ctx, i, x0 - 7, Y(i), {s: 12.4, w: 600, a: "right", c: D.MUT});
      [[x1, A25, C25, "2025"], [x2, A26, C26, "2026"]].forEach(function(q){ D.raw(ctx, function(){ var cn = D.nt(ctx, q[2]); ctx.fillStyle = D.lin(ctx, q[0], 0, q[0] + bw, 0, [[0, D.shade(cn, 0.16)], [1, D.shade(cn, -0.08)]]); ctx.fillRect(q[0], Y(q[1]), bw, B - Y(q[1])); }); D.T(ctx, mob ? "’" + q[3].slice(2) : q[3], q[0] + bw / 2, B + 23, {s: 12.6, w: 700, c: D.MUT}); });
      if (y0 > 0) D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(22,36,58,.72)" : "rgba(255,255,255,.74)"; ctx.fillRect(x0 + 1, Y(y0), xw - x0 + 2, B - Y(y0)); }); D.line(ctx, [[x0, T - 4], [x0, B], [xw + 4, B]], D.MUT, 1.6);
      if (y0 > 14) D.T(ctx, "caché", (x0 + xw) / 2, (Y(y0) + B) / 2, {s: 14, w: 800, c: D.MUT, halo: true});
      /* l'affiche */
      var xr = D.lerp(24, xw + (mob ? 26 : 40), st.vue), wr = W - 24 - xr, pT = ya + 14, pB = ya + hb - 14, Tp = pT + 62, Bp = pB - 28, la = xr + 34;
      if (st.vue > 0.95) D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(xw + 4, Y(YM)); ctx.lineTo(xr, Tp); ctx.lineTo(xr, Bp); ctx.lineTo(xw + 4, Y(y0)); ctx.closePath(); ctx.fillStyle = dk ? "rgba(244,170,80,.16)" : "rgba(224,138,30,.15)"; ctx.fill(); }); if (st.vue > 0.95){ D.line(ctx, [[xw + 4, Y(YM)], [xr, Tp]], D.rgba(D.ORANGE, 0.7), 1.4, [5, 4]); D.line(ctx, [[xw + 4, Y(y0)], [xr, Bp]], D.rgba(D.ORANGE, 0.7), 1.4, [5, 4]); }
      ctx.strokeStyle = D.ORANGE; ctx.lineWidth = 3; D.rr(ctx, x0 - 2, Y(YM), xw + 6 - x0, Y(y0) - Y(YM), 3); ctx.stroke(); D.tag(ctx, String(Math.round(y0)), x0 - 5, Y(y0), {s: 12.6, a: "right", bg: "#a85a00"});
      var hx = (x0 + xw) / 2 + 1, hy = Y(y0); if (!on && !st.drag) D.appel(ctx, hx, hy, 12, D.ORANGE, st.T); D.raw(ctx, function(){ D.disc(ctx, hx, hy, 11.5, "#ffffff"); D.disc(ctx, hx, hy, 9.5, "#e08a1e"); ctx.fillStyle = "#ffffff"; [-1, 1].forEach(function(s){ ctx.beginPath(); ctx.moveTo(hx, hy + s * 6.6); ctx.lineTo(hx - 3.8, hy + s * 1.8); ctx.lineTo(hx + 3.8, hy + s * 1.8); ctx.closePath(); ctx.fill(); }); }); ctx.restore();
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; D.rr(ctx, xr, pT, wr, pB - pT, 6); ctx.fillStyle = dk ? "#1f3150" : "#fdf8ee"; ctx.fill(); ctx.restore(); ctx.save(); D.rr(ctx, xr, pT, wr, pB - pT, 6); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, pT, 0, pT + 36, [[0, "#d2503c"], [1, "#b23a2a"]]); ctx.fillRect(xr, pT, wr, 36); ctx.restore(); D.fit(ctx, ["NOS ABONNÉS S'ENVOLENT !", "ÇA S'ENVOLE !"], xr + wr / 2, pT + 18.5, wr - 20, {s: 17, w: 800, c: "#ffffff"}); });
      var P = function(v){ return Bp - (v - y0) / (YM - y0) * (Bp - Tp); }, rg = YM - y0, pas = rg >= 60 ? 20 : rg >= 30 ? 10 : rg >= 14 ? 5 : 2, v; for (v = Math.ceil((y0 + pas * 0.42) / pas) * pas; v <= YM; v += pas){ D.line(ctx, [[la, P(v)], [xr + wr - 10, P(v)]], D.rgba("#7186a3", 0.25), 1); D.T(ctx, v, la - 6, P(v), {s: 12.4, w: 600, a: "right", c: D.MUT}); }
      D.T(ctx, Math.round(y0), la - 6, Bp, {s: 14, w: 800, a: "right", c: D.OTX});
      var dp = mob ? 7 : 11, wb = (xr + wr - 12 - la - dp) * 0.36, g = (xr + wr - 12 - la - dp - 2 * wb) / 3, b1 = la + g, b2 = la + 2 * g + wb, h1 = (Bp - P(A25)) * st.pousse, h2 = (Bp - P(A26)) * st.pousse; bar3(ctx, b1, Bp - h1, wb, h1, C25, dp); bar3(ctx, b2, Bp - h2, wb, h2, C26, dp);
      /* la barre de 2025 reportée sur celle de 2026 : on compte combien de fois elle y entre */
      if (st.pousse > 0.98) for (i = 1; i * h1 <= h2 + 0.5; i++){ if (i * h1 < h2 - 2) D.raw(ctx, function(){ D.line(ctx, [[b2 + 2, Bp - i * h1], [b2 + wb - 2, Bp - i * h1]], "rgba(255,255,255,.85)", 1.6, [5, 4]); }); if (h1 > 26 && r >= 1.9) D.raw(ctx, function(){ D.T(ctx, "× " + i, b2 + wb / 2, Bp - (i - 0.5) * h1, {s: 14, w: 800, c: "#ffffff"}); }); }
      D.line(ctx, [[la, Tp - 8], [la, Bp], [xr + wr - 10, Bp]], D.INK, 1.8); if (y0 > 0) D.raw(ctx, function(){ var cz = D.nt(ctx, D.INK), cf = dk ? "#1f3150" : "#fdf8ee"; D.line(ctx, [[la - 5, Bp - 9], [la + 5, Bp - 14]], cf, 5); D.line(ctx, [[la - 5, Bp - 7], [la + 5, Bp - 12]], cz, 1.6); D.line(ctx, [[la - 5, Bp - 12], [la + 5, Bp - 17]], cz, 1.6); });
      D.T(ctx, A25, b1 + wb / 2 + dp / 2, Bp - h1 - 17, {s: 19, w: 800}); D.T(ctx, A26, b2 + wb / 2 + dp / 2, Bp - h2 - 17, {s: 19, w: 800, c: D.RED}); D.T(ctx, "2025", b1 + wb / 2, Bp + 14, {s: 14, w: 800}); D.T(ctx, "2026", b2 + wb / 2, Bp + 14, {s: 14, w: 800});
      /* les abonnés, un par un */
      var y2 = ya + hb + 8, hp = VH - 10 - y2; D.card(ctx, 10, y2, W - 20, hp); D.fit(ctx, st.six > 0 ? ["les abonnés un par un : 102 en 2025, et 6 de plus en 2026", "102 abonnés en 2025, puis 6 de plus"] : ["les abonnés un par un : 102 en 2025", "102 abonnés en 2025"], 22, y2 + 14, W - 44, {s: 13.5, w: 800, a: "left"});
      var pa = (W - 48) / 36, rp = Math.min(3.9, pa / 3.1); for (i = 0; i < 108; i++){ var nv = i >= 102, al = nv ? D.clamp(st.six * 6 - (i - 102), 0, 1) : 1; if (al <= 0) continue; D.perso(ctx, 24 + (i % 36 + 0.5) * pa, y2 + 31 + Math.floor(i / 36) * 16.5 - (nv ? 6 * (1 - al) : 0), rp, nv ? C26 : D.TONS[i % 4], {al: al, nu: 1}); }
      V.end();
      ra.set(0, String(Math.round(y0))); ra.set(1, on && t < 1.6 ? "?" : rs2 + D.nz(r, 2) + " fois"); ra.set(2, on && t < 9.2 ? "?" : "≈ + 5,9 %");
      if (on && t < 9.2) nt("Données d'exemple. Regarde où commence l'axe de l'affiche : à " + Math.round(y0) + ". Les deux barres sont coupées sous cette valeur."); else if (y0 <= 0) nt("L'axe commence à 0 : les hauteurs sont proportionnelles aux valeurs, 108 ÷ 102 ≈ 1,06. Données d'exemple.", "ok");
      else nt("L'axe commence à " + Math.round(y0) + " : les barres mesurent " + D.nz(A25 - y0, 0) + " et " + D.nz(A26 - y0, 0) + " unités au lieu de 102 et 108. La seconde paraît " + rs2 + D.nz(r, 2) + " fois plus haute, alors que la hausse réelle est de 5,9 % environ (6 ÷ 102). Données d'exemple.", "warn"); }
    /* ---- mode 2 : cent exercices par méthode ---- */
    function simp(ctx, W, mob, dk, on, t){ var ht = st.ht, e = 100 - ht, xs = Math.round(XE * e + XH * ht), ys = 80, m = [{n: "méthode X", c: VX, h: st.h, ht: ht, pe: XE, ph: XH, s: xs}, {n: "méthode Y", c: VY, h: 20, ht: 20, pe: YE, ph: YH, s: ys}], i, j, ya = 90;
      var gg = xs > ys ? "X" : "Y"; if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); } else D.head(ctx, W, [["Au total, " + gg + " gagne : " + Math.max(xs, ys) + " % contre " + Math.min(xs, ys) + " %", gg === "X" ? VX : VY]], gg === "Y" ? ["pourtant X gagne chez les faciles et chez les difficiles", "pourtant X gagne dans chaque groupe"] : ["même mélange pour les deux : X gagne partout", "même mélange : X gagne partout"]);
      var hg = 338, th = G.th = 22, et = 24, gw = (W - 44 - (mob ? 14 : 26)) / 2, y1 = ya + 40, gy = G.gy = y1 + et; D.card(ctx, 10, ya, W - 20, hg);
      m.forEach(function(q, a){ var x0 = 22 + a * (gw + (mob ? 14 : 26)), re = (100 - q.h) / 10, tw = gw / 10, vt = st.rt > 0.5, yh = y1 + et + re * th + 7; if (!a){ G.gx = [x0, x0 + gw]; G.gb = gy + 10 * th + et + 7; }
        D.T(ctx, q.n, x0, ya + 21, {s: mob ? 15 : 17, w: 800, c: q.c, a: "left"}); D.T(ctx, vt ? q.s + " %" : "?", x0 + gw, ya + 21, {s: mob ? 17 : 21, w: 800, c: q.c, a: "right"});
        var f1 = st.foc === 2 ? 0.28 : 1, f2 = st.foc === 1 ? 0.28 : 1;
        D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = f1; D.rr(ctx, x0 - 4, y1, gw + 8, et + re * th + 2, 6); ctx.fillStyle = dk ? "rgba(120,200,170,.10)" : "rgba(15,122,92,.07)"; ctx.fill(); ctx.globalAlpha = f2; D.rr(ctx, x0 - 4, yh, gw + 8, et + (10 - re) * th + 2, 6); ctx.fillStyle = dk ? "rgba(130,160,210,.17)" : "rgba(19,35,58,.10)"; ctx.fill(); ctx.restore(); });
        var ne = Math.round(100 - q.h), ph = function(p, ok){ return ok > 0.5 && q.h === q.ht ? " : " + Math.round(p * 100) + " %" : ""; }; ctx.save(); ctx.globalAlpha = f1; D.fit(ctx, [ne + " faciles" + ph(q.pe, st.re)], x0 + 2, y1 + 12.5, gw - 2, {s: mob ? 13 : 14, w: 800, a: "left", c: D.GREEN}); ctx.globalAlpha = f2; D.fit(ctx, [(100 - ne) + " difficiles" + ph(q.ph, st.rh)], x0 + 2, yh + 12.5, gw - (a ? 2 : 24), {s: mob ? 13 : 14, w: 800, a: "left"}); ctx.restore();
        for (i = 0; i < 100; i++){ var r = Math.floor(i / 10), u = D.clamp(re - r, 0, 1), fa = u > 0.5, y = y1 + (fa ? et : 2 * et + 7) + r * th, x = x0 + (i % 10) * tw, n0 = Math.round(re) * 10, ok = fa ? i < Math.round(n0 * q.pe) : i - n0 < Math.round((100 - n0) * q.ph), al = fa ? f1 : f2, ap = on && t < 16.5 ? D.u(t, 14.8 + i * 0.012, 15 + i * 0.012) : 1; feuille(ctx, x + 1.2, y + 1.2, tw - 2.4, th - 2.4, ok, al * ap, dk); }
        if (!a){ var gx = x0 + gw - 11, gy2 = yh + 12; if (!on && !st.drag) D.appel(ctx, gx, gy2, 10, D.ORANGE, st.T); D.raw(ctx, function(){ D.disc(ctx, gx, gy2, 10, "#ffffff"); D.disc(ctx, gx, gy2, 8.4, "#e08a1e"); ctx.fillStyle = "#ffffff"; [-1, 1].forEach(function(s){ ctx.beginPath(); ctx.moveTo(gx, gy2 + s * 6); ctx.lineTo(gx - 3.4, gy2 + s * 1.6); ctx.lineTo(gx + 3.4, gy2 + s * 1.6); ctx.closePath(); ctx.fill(); }); }); } });
      /* taux de réussite comparés */
      var y2 = ya + hg + 8, hb = VH - 10 - y2; D.card(ctx, 10, y2, W - 20, hb); D.fit(ctx, ["taux de réussite : X et Y, groupe par groupe", "taux de réussite"], 22, y2 + 16, W - 44, {s: 13.5, w: 800, a: "left"}); var L = mob ? 98 : 116, R = W - (mob ? 62 : 72), ec = (R - L) / 100;
      [["faciles", XE * 100, YE * 100, st.re, 1], ["difficiles", XH * 100, YH * 100, st.rh, 2], ["total", xs, ys, st.rt, 0]].forEach(function(q, n){ var y = y2 + 31 + n * 41, g = q[1] > q[2]; D.T(ctx, q[0], 22, y + 14, {s: 14, w: 800, a: "left", c: st.foc && st.foc !== q[4] ? D.MUT : D.INK}); if (n === 2) D.line(ctx, [[22, y - 5], [W - 22, y - 5]], D.rgba("#7186a3", 0.4), 1);
        [[q[1], VX, "X"], [q[2], VY, "Y"]].forEach(function(b, s){ var yb = y + s * 15.5, on2 = q[3], win = s ? !g : g; D.raw(ctx, function(){ var cn = D.nt(ctx, b[1]); D.rr(ctx, L, yb, R - L, 12.5, 3); ctx.fillStyle = dk ? "rgba(130,160,210,.10)" : "rgba(19,35,58,.05)"; ctx.fill(); if (on2 > 0){ D.rr(ctx, L, yb, Math.max(2, b[0] * ec * on2), 12.5, 3); ctx.fillStyle = D.lin(ctx, 0, yb, 0, yb + 12.5, [[0, D.shade(cn, 0.22)], [1, cn]]); ctx.fill(); } });
          D.T(ctx, b[2], L - 7, yb + 6.5, {s: 12.6, w: 800, a: "right", c: b[1]}); D.T(ctx, on2 > 0.5 ? D.nz(b[0], 0) + " %" : "?", R + 7, yb + 6.5, {s: win && on2 > 0.5 ? 14 : 12.6, w: win ? 800 : 600, a: "left", c: on2 > 0.5 ? b[1] : D.MUT}); }); });
      V.end();
      rs.set(0, st.rt > 0.5 ? xs + " %" : "?"); rs.set(1, st.rt > 0.5 ? ys + " %" : "?"); rs.set(2, ht + " et 20");
      if (on && t < 16.7) nt("Données d'exemple. Une case = un exercice : coche verte s'il est réussi, case vide sinon."); else if (on && t < 25.6) nt("Une case = un exercice : coche verte s'il est réussi, case vide sinon. Compare d'abord les totaux, puis chaque groupe. Données d'exemple.");
      else { var pd = function(v){ return D.nz(v / 100, 2); }, cx = "Total de X : " + pd(e) + " × 95 % + " + pd(ht) + " × 45 % = " + xs + " %. Total de Y : 0,8 × 90 % + 0,2 × 40 % = 80 %. "; nt(cx + (gg === "Y" ? "X est meilleure dans chaque groupe, mais elle a tenté plus d'exercices difficiles : c'est le paradoxe de Simpson." : "Avec la même composition (20 difficiles chacune), le total suit les groupes : X gagne.") + " Données d'exemple.", gg === "Y" ? "warn" : "ok"); } }
    function feuille(ctx, x, y, w, h, ok, al, dk){ if (al <= 0) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; D.rr(ctx, x, y, w, h, 2.5); ctx.fillStyle = ok ? (dk ? "#1f6b55" : "#cfeadf") : dk ? "#1a2942" : "#ffffff"; ctx.fill(); ctx.strokeStyle = ok ? (dk ? "#58c9a4" : "#58a88e") : dk ? "#4a5d7e" : "#b4bfcd"; ctx.lineWidth = 1; ctx.stroke(); if (ok){ var m = Math.min(w, h), cx = x + w / 2, cy = y + h / 2; D.line(ctx, [[cx - m * 0.26, cy + m * 0.02], [cx - m * 0.06, cy + m * 0.22], [cx + m * 0.28, cy - m * 0.22]], dk ? "#c9f5e4" : "#0f7a5c", 2); } ctx.restore(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420; (st.md === "axe" ? axe : simp)(ctx, W, mob, D.dk(ctx), demo.on, demo.t); }
    drive(0); k.draw(function(){ st.wake = 5; cases(); render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.h !== st.ht){ var d = st.ht - st.h; st.h = Math.abs(d) < 0.6 ? st.ht : st.h + d * Math.min(1, dt * 7); st.wake = 5; } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m4-c10-trompeur> */
})();
