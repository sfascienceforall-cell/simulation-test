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
var P = SFA.draw.palette, F = SFA.fmt;
/*@@H:m5-c01-composee*/
function mcRow(c, S, y, name1, name2, vals, col, prog, lblA, lblB){
  /* une rangée : x → [machine 1] → u → [machine 2] → v ; le jeton avance avec prog (0..1) */
  var ctx = c.ctx, P = S.draw.palette, pad = 12, W = c.W - 2 * pad, slot = W / 5, cx = [0.5, 1.5, 2.5, 3.5, 4.5].map(function(q){ return pad + q * slot; });
  var bw = Math.min(74, slot * 0.86), bh = 40, nw = Math.min(58, slot * 0.8), nh = 30;
  function fmtv(v){ return isFinite(v) ? S.fmt(v, 2) : "×"; }
  var reach = [0, 0.22, 0.45, 0.72, 1];
  S.draw.line(c, cx[0], y, cx[4], y, S.draw.tint(col, 0.25), 6);
  for (var i = 0; i < 4; i++) S.draw.arrow(c, cx[i] + (i % 2 ? bw / 2 : nw / 2) + 1, y, cx[i + 1] - (i % 2 ? nw / 2 : bw / 2) - 3, y, col, 1.6);
  [name1, name2].forEach(function(nm, j){
    var X = cx[1 + 2 * j], on = prog >= reach[1 + 2 * j] - 0.001;
    S.draw.panel(c, X - bw / 2, y - bh / 2, bw, bh, {fill:"#fff", stroke:"#fff", radius:9, shadow:false});
    S.draw.panel(c, X - bw / 2, y - bh / 2, bw, bh, {fill:S.draw.tint(col, on ? 0.14 : 0.06), stroke:col, radius:9, shadow:false});
    S.draw.text(c, nm, X, y + 1, {size:nm.length > 6 ? 12 : 14, color:col, math:true, weight:700});
    S.draw.text(c, j ? lblB : lblA, X, y - bh / 2 - 8, {size:11, color:P.grey, weight:800});
  });
  [0, 2, 4].forEach(function(i, j){
    var shown = prog >= reach[i] - 0.001, v = vals[j], bad = shown && !isFinite(v);
    S.draw.panel(c, cx[i] - nw / 2, y - nh / 2, nw, nh, {fill:bad ? "#fdecea" : shown ? "#fff" : "#f3f5f8", stroke:bad ? P.red : shown ? col : P.light, radius:15, shadow:false});
    S.draw.text(c, shown ? fmtv(v) : "?", cx[i], y + 1, {size:13, color:bad ? P.red : shown ? P.ink : P.grey, mono:true, weight:600});
  });
  if (prog > 0 && prog < 1){
    var px = cx[0] + prog * (cx[4] - cx[0]); S.draw.glow(c, px, y, 22, col, 0.5); S.draw.dot(c, px, y, 7, col);
  }
}
/*@@E:m5-c01-composee*/
function wrap(u){ return /[ +−\/·√]/.test(u) ? "(" + u + ")" : u; }
function sqAxes(c, R, step){
  var L = 46, Rr = 16, T = 16, B = 34, ph = c.H - T - B, pw = c.W - L - Rr, hx = R * pw / ph;
  return SFA.draw.axes(c, {x0:-hx, x1:hx, y0:-R, y1:R, stepX:step, stepY:step, xl:"x", yl:"y"});
}
function curve(c, ax, pt, t0, t1, col, dash, w){
  var ctx = c.ctx, n = 300; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip();
  ctx.strokeStyle = col; ctx.lineWidth = w || 2.4; if (dash) ctx.setLineDash(dash); ctx.beginPath();
  for (var i = 0; i <= n; i++){ var t = t0 + (t1 - t0) * i / n, p = pt(t); if (i) ctx.lineTo(ax.X(p[0]), ax.Y(p[1])); else ctx.moveTo(ax.X(p[0]), ax.Y(p[1])); }
  ctx.stroke(); ctx.restore();
}
function clipRect(c, ax, fn){ var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip(); fn(); ctx.restore(); }

/* 1. Machine composée */
var LIB = {
  a:{n:"2x + 1", f:function(x){ return 2*x + 1; }, s:function(u){ return "2·" + wrap(u) + " + 1"; }},
  b:{n:"x²", f:function(x){ return x*x; }, s:function(u){ return wrap(u) + "²"; }},
  c:{n:"√x", f:function(x){ return x >= 0 ? Math.sqrt(x) : NaN; }, s:function(u){ return "√" + (u === "x" ? "x" : "(" + u + ")"); }},
  d:{n:"1/x", f:function(x){ return x !== 0 ? 1/x : NaN; }, s:function(u){ return "1/" + wrap(u); }},
  e:{n:"x − 3", f:function(x){ return x - 3; }, s:function(u){ return u + " − 3"; }},
  g:{n:"3 − x", f:function(x){ return 3 - x; }, s:function(u){ return "3 − " + wrap(u); }}
};
var OPTS = Object.keys(LIB).map(function(k){ return [k, LIB[k].n]; });
/* <v8 m5-c01-composee> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une ligne de production, deux machines sur un tapis ; on échange les machines et le nombre qui sort change */
var Q = D.Q, H = 620, CG = "#0f7a5c", CF = "#a85a00", CX = "#1a5fa8", CR = "#c8372d";
var NUM = {a:function(u){ return "2×" + par(u) + "+1"; }, b:function(u){ return par(u) + "²"; }, c:function(u){ return "√" + (/−/.test(u) ? "(" + u + ")" : u); }, d:function(u){ return "1/" + par(u); }, e:function(u){ return u + " − 3"; }, g:function(u){ return "3 − " + par(u); }};
function par(u){ return /−/.test(u) ? "(" + u + ")" : u; }
function dec(v){ var a = Math.abs(v); return a >= 1000 ? 0 : a >= 100 ? 1 : 2; }
function n2(v){ return isFinite(v) ? D.nz(v, dec(v)) : "×"; }
function sy(q, u){ return q === "b" && /²/.test(u) ? "(" + u + ")²" : LIB[q].s(u); }
function ap(v){ return (eg(v) === " ≈ " ? "≈ " : "") + n2(v); }
function eg(v){ return isFinite(v) ? D.sg(v, dec(v)) : " "; }
/* titre en grand sur une ligne, ou sur deux si la largeur manque (ou si deux = vrai) ; L1, L2 = morceaux [[texte, couleur], …] */
function grand(ctx, W, L1, L2, deux){ var n = D.dk(ctx), s = W < 420 ? 26 : 29; function f(z){ return "900 " + z + "px Mulish, system-ui, sans-serif"; } function w(L){ return L.reduce(function(a, q){ return a + ctx.measureText(q[0]).width; }, 0); }
  function lig(L, y){ var x = (W - w(L)) / 2; L.forEach(function(q){ ctx.fillStyle = n ? (q[1] ? D.nt(ctx, q[1]) : "#ffffff") : q[1] || "#10305c"; ctx.fillText(q[0], x, y); x += ctx.measureText(q[0]).width; }); }
  D.raw(ctx, function(){ ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = f(s); var U = L1.concat([[" "]], L2); if (!deux && w(U) <= W - 32) lig(U, 38); else { while (Math.max(w(L1), w(L2)) > W - 32 && s > 15){ s -= 0.5; ctx.font = f(s); } lig(L1, 27); lig(L2, 56); } ctx.restore(); }); }
SFA.sim({
  id:"m5-c01-composee", ch:"c01", tag:"Classique",
  titre:"La machine à composer f∘g",
  resume:"Un nombre passe dans deux machines, g puis f. Échange les machines : le résultat change.",
  but:"Regarde le nombre traverser les deux machines, puis échange-les : le même nombre de départ ressort différent. Change x avec le curseur ou en glissant le rond bleu de la carte, choisis f et g, touche une machine pour les échanger. Glisse la maquette pour la tourner.",
  aRetenir:"f∘g(x) = f(g(x)) : on applique g d'abord, puis f. En général f∘g ≠ g∘f. Pour calculer f(g(x)), x doit être dans l'ensemble de définition de g, et g(x) dans celui de f.",
  piege:"« f∘g = g∘f » est faux en général. Exemple : f(x) = x² et g(x) = x − 3 donnent (x − 3)² d'un côté, x² − 3 de l'autre. Autre piège : dans f∘g, c'est g, écrite en second, qui s'applique en premier.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.2, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), tap = null, rt = 0, dom = {k:""}, tou = false;
    var sg = k.select("g (machine verte)", OPTS, "e", stop), sf = k.select("f (machine orange)", OPTS, "c", stop), x = k.slider("x", -6, 6, 0.25, 4, "", stop), ordre = k.seg("Ordre des machines", [["gf", "g puis f"], ["fg", "f puis g"]], "gf", stop);
    var demo = D.demo(k, function(){ sg.set("e"); sf.set("c"); x.set(4); orb.remet(); tou = false; drive(0); }), ro = k.readouts(["f(g(x))", "g(f(x))", "Même résultat ?"]), nt = D.note(k), Z = {p:-1.27, al:1, e:0, w:0, sw:0, n:0}, swu = 0;
    function stop(){ if (demo.on){ swu = Z.sw > 0.5 ? 1 : 0; if (arguments.length === 0 || this !== ordre) ordre.set(swu ? "fg" : "gf"); } demo.stop(); rt = 0; }
    function F(v){ return LIB[sf.value].f(v); } function Gg(v){ return LIB[sg.value].f(v); }
    /* passage d'un cube : position, étape (0 : avant, 1 : après la 1re machine, 2 : après la 2e), machine au travail */
    var KP = [[0, -1.27], [0.8, -1.27], [2.5, -0.60], [3.2, -0.60], [4.2, -0.02], [5.4, -0.02], [6.4, 0.60], [7.1, 0.60], [8.1, 1.27]];
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function passe(u){ return {p:va(u, KP), e:u < 2.9 ? 0 : u < 6.8 ? 1 : 2, w:u > 2.1 && u < 3.7 ? 1 : u > 6 && u < 7.6 ? 2 : 0}; }
    /* après le premier passage, la boucle repart à t = −1,7 : sous la question, le cube s'efface et les machines reprennent leur place */
    function drive(t){ var q = t < -1.35 ? {p:1.27, e:2, w:0} : t < 0 ? {p:-1.27, e:0, w:0} : t < 10.9 ? passe(t) : t < 13.6 ? {p:t < 12.4 ? 1.27 : -1.27, e:t < 12.4 ? 2 : 0, w:0} : passe(t - 13.6); Z.p = q.p; Z.e = q.e; Z.w = q.w; Z.al = t < -1.35 ? 1 - D.u(t, -1.7, -1.4) : t < 0 ? D.u(t, -0.35, 0) : t < 10.9 ? 1 : t < 11.5 ? 1 - D.u(t, 10.9, 11.5) : t < 13.1 ? 0 : t < 13.6 ? D.u(t, 13.1, 13.6) : 1;
      Z.sw = t < 0 ? 1 - D.u(t, -1.6, -0.1) : D.u(t, 10.9, 13.5); var o = Z.sw < 0.5 ? "gf" : "fg"; if (ordre.value !== o) ordre.set(o); }
    var TI = [[0],
      [4.0, [["g d'abord : "], ["4 − 3 = 1", CG]], "la machine verte enlève 3"],
      [7.9, [["Puis f : "], ["√1 = 1", CF]], "donc f(g(4)) = 1"],
      [10.9, "On échange les deux machines", "le même 4 va repasser"],
      [17.6, [["f d'abord : "], ["√4 = 2", CF]], "la machine orange est la première"],
      [21.5, [["Puis g : "], ["2 − 3 = −1", CG]], "donc g(f(4)) = −1"],
      [24, [["Oui : 4 donne "], ["1", CX], [" ou "], ["−1", CX]], ["f(g(4)) = 1 mais g(f(4)) = −1"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 16 && p.x < A.R + 16 && p.y > A.T - 8 && p.y < A.B + 24, m = (G.mach || []).some(function(b){ return D.inBox(b, p, 2); });
      if (type === "down") tou = true; if (type === "down") tap = [p.x, p.y, m]; if (type === "up" && tap && tap[2] && Math.hypot(p.x - tap[0], p.y - tap[1]) < 7){ orb.geste(type, p, false); tap = null; stop(); ordre.set(ordre.value === "gf" ? "fg" : "gf"); return; }
      if (orb.geste(type, p, h || p.y > 434)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : m ? "pointer" : p.y < 434 ? "grab" : "default"; return; }
      if (type === "down" && h) drag = true; if (drag && (type === "down" || type === "drag")){ stop(); x.set(D.clamp(Math.round(A.ix(p.x) * 4) / 4, -6, 6)); } if (type === "up") drag = false; });
    /* ---- dessin ---- */
    function face(ctx, Y, o, u, v, l, h, fn){ Y.plan(ctx, o, u, v, function(z){ z.scale(1 / l, 1 / h); fn(z, l, h); }); }
    function mot(z, t, l, h, s, col){ z.save(); z.textAlign = "center"; z.textBaseline = "middle"; z.font = "900 " + s + "px Mulish, system-ui, sans-serif"; var w = z.measureText(t).width; if (w > l - 5){ s *= (l - 5) / w; z.font = "900 " + s + "px Mulish, system-ui, sans-serif"; } z.fillStyle = col; z.fillText(t, l / 2, h / 2 + s * 0.05); z.restore(); }
    var HB = 0.15, MA = 0.28, MB = 0.27, MH = 0.50, CB = 0.145;   /* hauteur du tapis, demi-côtés et hauteur d'une machine, demi-côté du cube */
    function tapis(ctx, Y, a0, a1, n, av){ if (a1 - a0 < 0.01) return; var w = 0.20; Y.boite(ctx, a0, -w, 0.04, a1 - a0, 2 * w, HB - 0.04, n ? ["#4d6a93", "#31496d", "#263b5b"] : ["#cfd8e3", "#a9b7c8", "#8d9db1"]); Y.poly(ctx, [[a0, -w + 0.035, HB + 0.002], [a1, -w + 0.035, HB + 0.002], [a1, w - 0.035, HB + 0.002], [a0, w - 0.035, HB + 0.002]], n ? "#17243b" : "#3d4a5c");
      for (var i = Math.floor((a0 - av) / 0.16); i < (a1 - av) / 0.16 + 1; i++){ var z = i * 0.16 + av, u = z, e = z + 0.022; if (u > a0 && e < a1) Y.poly(ctx, [[u, -w + 0.035, HB + 0.004], [e, -w + 0.035, HB + 0.004], [e, w - 0.035, HB + 0.004], [u, w - 0.035, HB + 0.004]], n ? "#2a3b58" : "#56647a"); }
      for (i = Math.ceil((a0 - 0.02) / 0.12); i * 0.12 < a1 - 0.02; i++){ var b = i * 0.12; if (b > a0 + 0.02) Y.plan(ctx, [b, w, HB - 0.055], [1, 0, 0], [0, 0, -1], function(z){ z.fillStyle = n ? "#8fa5c4" : "#f4f8fc"; z.beginPath(); z.arc(0, 0, 0.022, 0, 6.2832); z.fill(); }); } }
    function machine(ctx, Y, a, z, nom, op, col, on, rouge, n, tr){ var j = on && !rouge ? Math.sin(T0 * 46) * 0.004 : 0, k0 = n ? D.shade(col, -0.25) : col, top = D.shade(k0, 0.30), fr = D.shade(k0, 0.06), dr = D.shade(k0, -0.18), A0 = a - MA, B1 = MB, zz = z + j, v;
      if (z < 0.02) Y.poly(ctx, [[A0 - 0.03, B1 + 0.04, 0.001], [a + MA + 0.05, B1 + 0.04, 0.001], [a + MA + 0.05, -MB, 0.001], [A0 - 0.03, -MB, 0.001]], n ? "#000814" : "#1c2f4a", 0.2);
      Y.boite(ctx, A0, -MB, zz, 2 * MA, 2 * MB, MH, [top, fr, dr]);
      Y.boite(ctx, A0 - 0.015, -MB - 0.015, zz + MH, 2 * MA + 0.03, 2 * MB + 0.03, 0.035, n ? ["#6c86ab", "#3a5580", "#2c4468"] : ["#ffffff", "#dbe4ee", "#c2cedd"]);
      /* sortie du tunnel, à lanières */
      v = 0.19; Y.poly(ctx, [[a + MA + 0.001, -v, zz + HB], [a + MA + 0.001, v, zz + HB], [a + MA + 0.001, v, zz + HB + 0.30], [a + MA + 0.001, -v, zz + HB + 0.30]], n ? "#0a1426" : "#1d2a3c"); for (var i = 0; i < 5; i++) if (!tr) Y.poly(ctx, [[a + MA + 0.002, -v + 0.01 + i * 0.076, zz + HB + 0.02], [a + MA + 0.002, -v + 0.072 + i * 0.076, zz + HB + 0.02], [a + MA + 0.002, -v + 0.072 + i * 0.076, zz + HB + 0.30], [a + MA + 0.002, -v + 0.01 + i * 0.076, zz + HB + 0.30]], n ? "#22344f" : "#41536b");
      /* façade : écran avec le calcul, lettre, engrenage */
      face(ctx, Y, [A0 + 0.035, B1 + 0.001, zz + MH - 0.035], [2 * MA - 0.07, 0, 0], [0, 0, -0.235], 49, 23.5, function(q, l, h){ q.fillStyle = n ? "#050c18" : "#12233a"; D.rr(q, 0, 0, l, h, 2.5); q.fill(); mot(q, op, l, h, 14.5, rouge ? "#ff9d92" : on ? "#ffe27a" : "#eaf4ff"); });
      face(ctx, Y, [A0 + 0.05, -MB + 0.05, zz + MH + 0.036], [2 * MA - 0.10, 0, 0], [0, 2 * MB - 0.10, 0], 46, 44, function(q, l, h){ q.fillStyle = D.shade(k0, n ? -0.1 : 0.72); D.rr(q, 0, 0, l, h, 4); q.fill(); mot(q, nom, l, h, 38, n ? "#ffffff" : D.shade(col, -0.2)); });
      face(ctx, Y, [A0 + 0.05, B1 + 0.001, zz + 0.195], [0.17, 0, 0], [0, 0, -0.17], 17, 17, function(q){ q.translate(8.5, 8.5); q.rotate(on && !rouge ? T0 * 3.4 : 0.2); q.fillStyle = D.shade(k0, -0.42); q.beginPath(); for (var g = 0; g < 32; g++){ var r = g % 4 < 2 ? 8 : 6.2, an = g / 32 * 6.2832; q[g ? "lineTo" : "moveTo"](r * Math.cos(an), r * Math.sin(an)); } q.closePath(); q.fill(); q.fillStyle = D.shade(k0, 0.35); q.beginPath(); q.arc(0, 0, 2.6, 0, 6.2832); q.fill(); });
      for (i = 0; i < 4; i++) Y.poly(ctx, [[A0 + 0.27, B1 + 0.001, zz + 0.05 + i * 0.033], [A0 + 0.40, B1 + 0.001, zz + 0.05 + i * 0.033], [A0 + 0.40, B1 + 0.001, zz + 0.066 + i * 0.033], [A0 + 0.27, B1 + 0.001, zz + 0.066 + i * 0.033]], D.shade(k0, -0.42));
      face(ctx, Y, [A0 + 0.45, B1 + 0.001, zz + 0.155], [0.08, 0, 0], [0, 0, -0.08], 8, 8, function(q){ q.fillStyle = D.shade(k0, -0.42); q.beginPath(); q.arc(4, 4, 4, 0, 6.2832); q.fill(); q.fillStyle = rouge ? "#ff4a36" : on ? "#ffd23c" : "#dfe7f0"; q.beginPath(); q.arc(4, 4, 2.7, 0, 6.2832); q.fill(); }); }
    /* cube : seule la partie hors des machines est dessinée */
    function cube(ctx, Y, a, u0, u1, t, al, bad){ var col = bad ? CR : CX, z = HB + 0.004, d = 2 * CB; if (u1 - u0 < 0.006) return; ctx.save(); ctx.globalAlpha *= al; Y.boite(ctx, u0, -CB, z, u1 - u0, d, d, [D.shade(col, 0.42), D.shade(col, 0.10), D.shade(col, -0.16)]);
      var L = [[u0, CB, z], [u1, CB, z], [u1, CB, z + d], [u0, CB, z + d]].map(function(p){ return Y.I(p[0], p[1], p[2]); }); ctx.save(); ctx.beginPath(); L.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.clip(); face(ctx, Y, [a - CB, CB, z + d], [d, 0, 0], [0, 0, -d], 29, 29, function(q, l, h){ mot(q, t, l, h, 23, "#ffffff"); }); ctx.restore(); ctx.restore(); }
    function domaine(){ var ky = sf.value + sg.value, i, d; if (dom.k === ky) return dom; dom = {k:ky, gf:[], fg:[], t:[], eg:1}; [["gf", function(v){ return F(Gg(v)); }], ["fg", function(v){ return Gg(F(v)); }]].forEach(function(o){ for (i = -600; i <= 600; i++) dom[o[0]].push(isFinite(o[1](i / 100))); }); for (i = -600; i <= 600; i++){ var a = F(Gg(i / 100)), b = Gg(F(i / 100)); if (isFinite(a) !== isFinite(b) || (isFinite(a) && Math.abs(a - b) > 1e-9)) dom.eg = 0; } return dom; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), n = D.dk(ctx), X = +x.value, gx = Gg(X), fg = F(gx), fx = F(X), gf = Gg(fx), o = ordre.value;
      if (!on){ var r = passe(rt); Z.p = r.p; Z.e = r.e; Z.w = r.w; Z.al = 1 - D.u(rt, 10.2, 10.7); Z.sw = swu; if (Z.sw > 0.001 && Z.sw < 0.999){ Z.al = 0; Z.w = 0; } }
      var pre = Z.sw < 0.5, v1 = pre ? gx : fx, v2 = pre ? fg : gf, b1 = !isFinite(v1), b2 = !b1 && !isFinite(v2), refus = 0; if (b1 && Z.p > -1.19){ Z.p = -1.19; refus = 1; Z.e = 0; } if (b2 && Z.p > 0.02){ Z.p = 0.02; refus = 2; Z.e = 1; } if (refus) Z.w = refus;
      Q.fond(ctx, c.W, c.H);
      var tx = n2(X), nom1 = pre ? "f(g(" + tx + "))" : "g(f(" + tx + "))", res = pre ? fg : gf;
      if (on && !h[0]) grand(ctx, W, [["L'ordre des machines"]], [["change le résultat ?"]]); else if (on) Q.head(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else if (!isFinite(res)) Q.head(ctx, W, [[nom1 + " "], ["n'existe pas", CR]], b1 ? (pre ? "g" : "f") + " refuse " + tx + " : calcul impossible" : (pre ? "f" : "g") + " refuse " + n2(v1) + " : calcul impossible");
      else Q.head(ctx, W, [[nom1 + eg(res)], [n2(res), CX]], [(pre ? "g" : "f") + " d'abord : " + tx + " devient " + ap(v1) + ", puis " + (pre ? "f" : "g") + " donne " + ap(res), (pre ? "g" : "f") + " d'abord, puis " + (pre ? "f" : "g")]);
      var SS = Math.min(W / 3.60, 106), pts = [[-1.55, -0.5, -0.4], [1.55, -0.5, -0.4], [1.55, 0.5, -0.4], [-1.55, 0.5, -0.4], [-1.44, 0.07, 1.17], [1.44, -0.4, 1.17], [-1.44, -0.4, 1.17]], Y = Q.cadre(SS, W * 0.5, mob ? 303 : 306, n, orb, pts, W, 80, 436);
      /* échange : la machine verte passe au-dessus, l'orange glisse dessous */
      var s = Z.sw, lev = 0.56 * (D.ease(D.u(s, 0, 0.25)) - D.ease(D.u(s, 0.75, 1))), dx = D.ease(D.u(s, 0.25, 0.75)), ag = D.lerp(-0.60, 0.60, dx), af = D.lerp(0.60, -0.60, dx), av = Z.p;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d", function(q){ Y.socle(q, -1.5, 1.5, -0.48, 0.48, {sol:"beton", ep:0.14, pas:0.24});
          var g = n ? "#8a6a2a" : "#f0b63a"; [-0.40, 0.385].forEach(function(b){ Y.poly(q, [[-1.5, b, 0.001], [1.5, b, 0.001], [1.5, b + 0.02, 0.001], [-1.5, b + 0.02, 0.001]], g); });
          [-1.42, 1.42].forEach(function(a){ Y.boite(q, a - 0.075, -0.44, 0, 0.15, 0.15, 0.03, n ? "#31496d" : "#a9b7c8"); Y.boite(q, a - 0.035, -0.40, 0.03, 0.07, 0.07, 1.07, n ? "#4a628a" : "#6f86a5"); }); });
        var M = [[ag, 0], [af, 1]].map(function(m){ return {a:m[0], f:m[1], z:m[1] ? 0 : lev}; }), sol = M.filter(function(m){ return m.z < 0.16; }).sort(function(p, q){ return p.a - q.a; }), L = [], cur = -1.48, P0 = Z.p - CB, P1 = Z.p + CB, val = Z.e === 0 ? X : Z.e === 1 ? v1 : v2;
        function dm(m){ var pos = m.a < 0 ? 1 : 2, tr = Z.w === pos && s % 1 === 0, e0 = pos === 1 ? X : v1, nm = m.f ? "f" : "g", key = m.f ? sf.value : sg.value, rg = refus === pos; machine(ctx, Y, m.a, m.z, nm, tr && isFinite(e0) ? NUM[key](n2(e0)) : LIB[key].n, m.f ? "#d98324" : "#1f9d78", tr, rg, n, P1 > m.a + MA && P0 < m.a + MA && Z.al > 0.5); }
        function bout(a0, a1){ tapis(ctx, Y, a0, a1, n, ((av % 0.16) + 0.16) % 0.16); if (Z.al > 0.01) cube(ctx, Y, Z.p, Math.max(P0, a0), Math.min(P1, a1), n2(val), Z.al, !!refus); }
        sol.forEach(function(m){ bout(cur, m.a - MA); dm(m); cur = m.a + MA; }); bout(cur, 1.48); M.forEach(function(m){ if (m.z >= 0.16) dm(m); });
        /* portique et palan */
        var ac = n ? "#4a628a" : "#6f86a5", hg = lev + MH + 0.035; [[-0.14, 0], [0.14, 0]].forEach(function(d){ Y.tige(ctx, [ag + d[0] * 0.5, 0, 1.13], [ag + d[0], 0, hg], 0.014, n ? "#c6d6ec" : "#33455e"); });
        [-1.42, 1.42].forEach(function(a){ Y.boite(ctx, a - 0.035, -0.40, 1.10, 0.07, 0.47, 0.06, ac); }); Y.boite(ctx, ag - 0.11, -0.07, 1.065, 0.22, 0.14, 0.045, n ? "#8a6a2a" : "#f0b63a"); Y.boite(ctx, -1.42, -0.035, 1.10, 2.84, 0.07, 0.06, n ? "#5b76a2" : "#8ba1bd"); });
      G.mach = [ag, af].map(function(a, i){ var P = [[-MA, -MB, 0], [MA, -MB, 0], [MA, MB, 0], [-MA, MB, 0], [-MA, -MB, MH], [MA, -MB, MH], [MA, MB, MH], [-MA, MB, MH]].map(function(q){ return Y.I(a + q[0], q[1], q[2] + (i ? 0 : lev)); }), xs = P.map(function(q){ return q[0]; }), ys = P.map(function(q){ return q[1]; }); return [Math.min.apply(0, xs) + 8, Math.min.apply(0, ys) + 8, Math.max.apply(0, xs) - 8, Math.max.apply(0, ys) - 8]; });
      /* noms des machines, droits et contre elles */
      if (s < 0.001 || s > 0.999) [[ag, "g", sg.value, CG], [af, "f", sf.value, CF]].forEach(function(m){ var p = Y.I(m[0], MB, 0.03), i = m[0] < 0 ? 0 : 1, d = Y.I(m[0], 0.48, -0.14); Q.tag(ctx, p[0] - (i ? 44 : 40), Math.min(418, d[1] + (mob ? 24 : 26)), [[m[1] + "(x) = " + LIB[m[2]].n, m[3], mob ? 15 : 16]], p[0] - 4, p[1], W); });
      if (!SFA.studio && (!on || tou)) orb.conseil(ctx, W - 92, mob ? 100 : 104, T0);
      /* carte : les deux ordres, en grand pendant la démo ; les x acceptés dessous, en manipulation */
      var x0 = 14, y0 = 440, w0 = W - 28, xl = x0 + 14, kg = on ? (mob ? 1.2 : 1.32) : 1, xa = xl + (mob ? 66 : 84) * (on ? (mob ? 1.1 : 1.22) : 1), xb = x0 + w0 - 22; Q.carte(ctx, x0, y0, w0, H - y0 - 12);
      var p1 = on ? t : 99, L2 = [[1, "g puis f", [X, gx, fg], [sg.value, CG], [sf.value, CF], p1 > 3.4, p1 > 7.5], [2, "f puis g", [X, fx, gf], [sf.value, CF], [sg.value, CG], p1 > 17, p1 > 21.1]];
      var ks = kg; function vt(l, j){ var v = l[2][j]; return j && !l[4 + j] ? "?" : j === 2 && !isFinite(v) && !isFinite(l[2][1]) ? "–" : n2(v); } function lw(l, j){ return D.tw(ctx, vt(l, j), (j === 2 ? 20 : 17) * ks, 900); }
      var gx0 = xa + (mob ? 2 : 6), cw, gap; function col(){ cw = [0, 1, 2].map(function(j){ return Math.max(25 * kg, lw(L2[0], j), lw(L2[1], j)); }); gap = (xb + 9 - gx0 - cw[0] - cw[1] - cw[2]) / 2; } col(); if (gap < 52){ ks = 0.84 * kg; col(); } var cx = [gx0 + cw[0] / 2, gx0 + cw[0] + gap + cw[1] / 2, xb + 9 - cw[2] / 2];
      L2.forEach(function(l, i){ var y = on ? y0 + 45 + i * 76 : y0 + 23 + i * 36, hr = on ? 30 : 17, act = (i === 0) === pre; if (act) D.raw(ctx, function(){ D.rr(ctx, x0 + 6, y + 1 - hr, w0 - 12, 2 * hr, 9); ctx.fillStyle = n ? "#1f3454" : "#eaf2fb"; ctx.fill(); });
        D.T(ctx, l[1], xl, y + 1, {s:(mob ? 14.5 : 16) * (on ? (mob ? 1.1 : 1.22) : 1), w:800, c:D.INK, a:"left"});
        [0, 1].forEach(function(j){ var q = l[3 + j], m = (cx[j] + cw[j] / 2 + cx[j + 1] - cw[j + 1] / 2) / 2; D.arrow(ctx, m - gap / 2 + 6, y + 8 * kg, m + gap / 2 - 5, y + 8 * kg, q[1], 2.2 * kg, 8 * kg); D.T(ctx, LIB[q[0]].n, m, y - 5 * kg, {s:14 * kg, w:800, c:q[1]}); });
        l[2].forEach(function(v, j){ var vu = j === 0 || l[4 + j], b = vu && !isFinite(v), mort = b && j === 2 && !isFinite(l[2][1]); D.T(ctx, vt(l, j), cx[j], y + 1, {s:(j === 2 ? 20 : 17) * ks, w:900, c:!vu || mort ? D.MUT : b ? CR : CX}); }); });
      var okx = isFinite(res), yt = y0 + 92, A = G.A = on ? null : {L:xa, R:xb, T:yt + 8, B:yt + 50, X:function(v){ return xa + (v + 6) / 12 * (xb - xa); }, ix:function(p){ return (p - xa) / (xb - xa) * 12 - 6; }}, dd = domaine();
      if (A){ D.T(ctx, mob ? "les x de départ acceptés" : "les x de départ acceptés par les deux machines", xl, yt - 1, {s:13.5, w:700, c:D.MUT, a:"left"});
      [["gf", "g puis f"], ["fg", "f puis g"]].forEach(function(d, i){ var y = yt + 18 + i * 19, j, a = -1, V0 = dd[d[0]]; D.T(ctx, d[1], xl, y, {s:mob ? 13 : 14, w:800, c:D.INK, a:"left"}); D.raw(ctx, function(){ ctx.fillStyle = n ? "#2b3c58" : "#e3e8ef"; D.rr(ctx, A.L, y - 5, A.R - A.L, 10, 5); ctx.fill(); ctx.save(); D.rr(ctx, A.L, y - 5, A.R - A.L, 10, 5); ctx.clip(); ctx.fillStyle = n ? "#4f86c6" : "#7fb0e0"; for (j = 0; j <= 1201; j++){ var ok = j <= 1200 && V0[j]; if (ok && a < 0) a = j; if (!ok && a >= 0){ var g = A.X(a / 100 - 6), e = A.X((j - 1) / 100 - 6); ctx.fillRect(a && !V0[a - 1] && a > 1 && V0[a - 2] ? g + 2 : g, y - 5, Math.max(1.5, e - g - (j < 1200 && V0[j + 1] ? 2 : 0)), 10); a = -1; } } ctx.restore(); }); });
      [-6, -3, 0, 3, 6].forEach(function(v){ D.T(ctx, D.fx(v, 0), A.X(v), yt + 58, {s:12.6, w:700, c:D.MUT}); });
      var px = A.X(X); D.line(ctx, [[px, yt + 9], [px, yt + 46]], okx ? CX : CR, 2.6); if (!on) D.appel(ctx, px, yt + 27.5, 8, CX, T0); D.dot(ctx, px, yt + 27.5, okx ? CX : CR, 7.5); }
      V.end();
      /* cases et note */
      var v1ok = p1 > 7.5, v2ok = p1 > 21.1, se = function(v){ return isFinite(v) ? ap(v) : "impossible"; }; ro.set(0, v1ok ? se(fg) : "?"); ro.set(1, v2ok ? se(gf) : "?"); ro.set(2, !(v1ok && v2ok) ? "?" : !isFinite(fg) && !isFinite(gf) ? "aucun des deux n'existe" : isFinite(fg) && isFinite(gf) && Math.abs(fg - gf) < 1e-9 ? "oui, pour ce x" : "non");
      var e1 = "f(g(x)) = " + sy(sf.value, sy(sg.value, "x")), e2 = "g(f(x)) = " + sy(sg.value, sy(sf.value, "x")); nt(!(v1ok && v2ok) ? "Suis le cube bleu : chaque machine transforme le nombre qu'il porte." : "<b>" + e1 + "</b> et <b>" + e2 + "</b>. " + (dd.eg ? "Ici, les deux ordres donnent le même résultat pour tous les x." : "Les deux ordres ne donnent pas la même fonction."), v1ok && v2ok && !isFinite(res) ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(), b = ordre.value === "fg" ? 1 : 0; T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = -1.7; drive(demo.t); } else if (swu !== b){ swu = b > swu ? Math.min(b, swu + dt / 2) : Math.max(b, swu - dt / 2); rt = 0; } else { rt += dt; if (rt > 10.9) rt = 0; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c01-composee> */

/* 2. Symétrie des réciproques */
var RC = {
  a:{n:"f(x) = 2x − 3", f:function(x){ return 2*x - 3; }, g:function(x){ return (x + 3)/2; }, gs:"f⁻¹(x) = (x + 3)/2", lo:-1.5, hi:4.5},
  b:{n:"f(x) = x³", f:function(x){ return x*x*x; }, g:function(x){ return x < 0 ? -Math.pow(-x, 1/3) : Math.pow(x, 1/3); }, gs:"f⁻¹(x) = ∛x", lo:-1.8, hi:1.8},
  c:{n:"f(x) = √x", f:function(x){ return x >= 0 ? Math.sqrt(x) : NaN; }, g:function(x){ return x >= 0 ? x*x : NaN; }, gs:"f⁻¹(x) = x² (x ≥ 0)", lo:0, hi:6},
  d:{n:"f(x) = x² + 1 (x ≥ 0)", f:function(x){ return x >= 0 ? x*x + 1 : NaN; }, g:function(x){ return x >= 1 ? Math.sqrt(x - 1) : NaN; }, gs:"f⁻¹(x) = √(x − 1)", lo:0, hi:2.2},
  e:{n:"f(x) = 1/x", f:function(x){ return x !== 0 ? 1/x : NaN; }, g:function(x){ return x !== 0 ? 1/x : NaN; }, gs:"f⁻¹(x) = 1/x (f est sa propre réciproque)", lo:-6, hi:6}
};
/* <v8 m5-c01-symetrie-reciproque> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : on lit la courbe dans un sens puis dans l'autre, et le rectangle (a ; b) bascule autour de la droite y = x */
var M = D.M, H = 620;
/* repère et écriture de chaque couple : xa, xb bornes du cadre ; F et G formules dessinées */
var RX = {a:{xa:-6, xb:6, F:["2*x* − 3"], G:[{f:["*x* + 3", "2"]}], d:2}, b:{xa:-6, xb:6, F:["*x*^{3}"], G:["^{3}", {q:["*x*"]}], d:1.5}, c:{xa:-1, xb:6.5, F:[{q:["*x*"]}], G:["*x*^{2}"], cg:"*x* ≥ 0", d:4}, d:{xa:-1, xb:6.5, F:["*x*^{2} + 1"], cf:"*x* ≥ 0", G:[{q:["*x* − 1"]}], d:2}, e:{xa:-6, xb:6, F:[{f:["1", "*x*"]}], G:[{f:["1", "*x*"]}], d:2}};
SFA.sim({
  id:"m5-c01-symetrie-reciproque", ch:"c01", tag:"Classique",
  titre:"La réciproque, symétrique par rapport à y = x",
  resume:"f envoie 2 sur 5, sa réciproque ramène 5 sur 2 : on échange les deux nombres, et la courbe bascule autour de la droite y = x.",
  but:"Glisse le point P sur la courbe de f (ou le point Q sur la courbe verte) : les coordonnées de Q sont celles de P, échangées. Change de fonction avec la liste.",
  aRetenir:"Si (a ; b) est sur la courbe de f, alors (b ; a) est sur celle de f⁻¹ : les deux courbes sont symétriques par rapport à la droite y = x. En calcul : on pose y = f(x), on isole x, puis on échange les lettres.",
  piege:"f⁻¹(x) n'est pas 1/f(x). Par exemple, pour f(x) = 2x − 3, f⁻¹(5) = 4 alors que 1/f(5) = 1/7.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.8, T0 = 0, G = {}, drag = null, wake = 5, av = 2;
    var sel = k.select("Fonction", Object.keys(RC).map(function(q){ return [q, RC[q].n]; }), "d", function(){ demo.stop(); borne(); a.set(RX[sel.value].d); av = +a.value; }), a = k.slider("a (abscisse de P)", 0, 2.2, 0.05, 2, "", function(){ stop(); });
    var demo = D.demo(k, function(){ sel.set("d"); borne(); a.set(2); drive(0); }), ro = k.readouts(["P sur la courbe de f", "Q sur la courbe de f⁻¹", "f⁻¹(f(a))"]), nt = D.note(k);
    function borne(){ var r = RC[sel.value]; a.el.min = r.lo; a.el.max = r.hi; }
    function stop(){ demo.stop(); wake = 2; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ av = va(t, [[18.5, 2], [20.3, 0], [22.7, 2.2], [23.4, 2]]); av = Math.round(av * 100) / 100; a.set(Math.round(av * 20) / 20); }
    var TI = [[0, "Comment défaire une fonction ?", null],
      [3.2, [["Avec "], ["*f*", "EN"], [", "], ["2", "BL"], [" devient "], ["5", "OR"]], ""],
      [6.4, [["Retour : on part de "], ["5", "OR"]], ""],
      [8.4, [["Retour : "], ["5", "OR"], [" redonne "], ["2", "BL"]], "la réciproque : elle revient en arrière"],
      [11.4, [["On bascule autour de *y* = *x*"]], ""],
      [15.3, [["*P*("], ["2", "BL"], [" ; "], ["5", "OR"], [") devient *Q*("], ["5", "OR"], [" ; "], ["2", "BL"], [")"]], ""],
      [18.4, "Chaque point a son reflet", ""],
      [23.5, "Pour défaire *f*, échange *x* et *y*", "les deux courbes sont symétriques"]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null, bd = 30; if (!A) return; wake = 6; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down"){ if (!best && p.y > A.T && p.y < A.B) best = "P"; if (best){ stop(); drag = best; } }
      if (drag && (type === "down" || type === "drag")){ var r = RC[sel.value], v = drag === "P" ? A.ix(p.x) : A.iy(p.y); a.set(D.clamp(Math.round(v * 20) / 20, r.lo, r.hi)); av = +a.value; } if (type === "up") drag = null; render(); });
    function n2(v){ return D.nz(v, 2); }
    /* titre : sans sous-titre, il est écrit en grand, sur deux lignes s'il le faut (ou {l:[ligne 1, ligne 2]}) */
    function bandeau(ctx, W, big, small, al){ var s = W < 420 ? 25 : 29, m = W - 40, L, i, a, b, w, best = 1e9, N; if (small && small.length){ M.head(ctx, W, big, small, al); return; } function lg(z){ return z.reduce(function(q, p){ return q + M.w(ctx, p[0], s, "b"); }, 0); }
      if (big.l) L = big.l; else if (typeof big === "string" && M.w(ctx, big, s, "b") > m){ N = big.replace(/ ([?:])/g, "\u00a0$1").split(" "); i = big.indexOf(" : ") + 2; if (i > 1 && M.w(ctx, big.slice(i + 1), s, "b") <= m) L = [big.slice(0, i), big.slice(i + 1)]; else for (i = 1; i < N.length; i++){ a = N.slice(0, i).join(" "); b = N.slice(i).join(" "); w = Math.max(M.w(ctx, a, s, "b"), M.w(ctx, b, s, "b")); if (w < best){ best = w; L = [a, b]; } } } else L = [big];
      L = L.map(function(z){ return typeof z === "string" ? [[z]] : z; }); while (s > 15 && L.some(function(z){ return lg(z) > m; })) s -= 0.5; ctx.save(); if (al != null) ctx.globalAlpha *= al; L.forEach(function(z, j){ var x = 20; z.forEach(function(p){ x += M.T(ctx, p[0], x, L.length > 1 ? 28 + j * 32 : 42, {s:s, st:"b", c:p[1]}); }); }); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), r = RC[sel.value], R = RX[sel.value], x = av, y = r.f(x), ok = isFinite(y), e = ok ? D.sg(y, 2) : " = ", Yt = ok ? n2(y) : "?", Xt = n2(x);
      M.page(ctx, W, H); var B5 = ["(", "EN"], F5 = [") = ", "EN"];
      if (on) bandeau(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else if (!ok) M.head(ctx, W, "0 n'a pas d'image", "on ne peut pas diviser par 0"); else if (Math.abs(x - y) < 0.005) M.head(ctx, W, [["*P* et *Q* sont confondus"]], "*P* est sur la droite *y* = *x* : il est son propre reflet"); else M.head(ctx, W, [["*P*("], [Xt, "BL"], [" ; "], [Yt, "OR"], [") et *Q*("], [Yt, "OR"], [" ; "], [Xt, "BL"], [")"]], ["symétriques par rapport à la droite *y* = *x*", "reflets autour de la droite *y* = *x*"]);
      /* la ligne de calcul, toujours au même endroit */
      var ab = [["*f* (", "EN"], [Xt, "BL"], [")" + e, "EN"], [Yt, "OR"]], ba = [["*f*^{−1}(", "VE"], [Yt, "OR"], [")" + e, "VE"], [Xt, "BL"]], ya = mob ? 110 : 113, sq = mob ? 29 : 34, deux = ab.concat([["   donc   ", "GR"]], ba);
      if (on && t >= 18.4 && t < 23.5) deux = [["*f* (", "EN"], ["*a*", "BL"], [") = ", "EN"], ["*b*", "OR"], ["   donc   ", "GR"], ["*f*^{−1}(", "VE"], ["*b*", "OR"], [") = ", "VE"], ["*a*", "BL"]];
      if (!ok) M.eq(ctx, [["*f* (", "EN"], ["0", "BL"], [") n'existe pas", "RO"]], W / 2, ya, {s:sq - 4, mx:W - 40});
      else if (!on || t >= 8.4) M.eq(ctx, deux, W / 2, ya, {s:on ? sq : mob ? 23 : 32, mx:W - 36}); else M.eq(ctx, t < 3.2 ? [["*f* (", "EN"], ["2", "BL"], [") = ?", "EN"]] : ab, W / 2, ya, {s:sq});
      /* repère orthonormé */
      var sd = Math.min(W - (mob ? 58 : 64), mob ? 340 : 388), T = mob ? 152 : 150, L = (W - sd) / 2 + (R.xa < -2 ? 0 : 4), st = R.xa < -2 ? 2 : 1, tk = [], i; for (i = Math.ceil(R.xa / st) * st; i <= R.xb; i += st) if (i && i !== -1) tk.push(i); function gr(l, yy){ return tk.map(function(v){ return [v, yy && [r.f(v), r.g(v)].some(function(z){ return z > -0.16 * st * 4.4 && z < -0.02; }) ? null : l.some(function(z){ return Math.abs(z - v) < st * 0.62; }) ? null : D.fx(v, 0)]; }); }
      var q1 = on ? D.ease(D.u(t, 0.7, 1.7)) : 1, q2 = on ? D.ease(D.u(t, 1.9, 2.9)) : 1, rt = on && t > 6.4 && t < 11.4, b1 = D.ease(D.u(t, 6.6, 7.5)), b2 = D.ease(D.u(t, 7.5, 8.3)), fl = on ? D.ease(D.u(t, 11.7, 15.1)) : 1, vq = !on || t >= 15.3, sw = on ? D.u(t, 18.4, 18.7) : 1, vP = ok && Math.abs(x) <= 6.5 && y >= R.xa && y <= R.xb, by = on && t < 3.2 ? null : y;
      var lx = [x], ly = by == null ? [] : [y]; if (vq && ok){ lx.push(y); ly.push(x); }
      var A = G.A = M.axes(ctx, {L:L, R:L + sd, T:T, B:T + sd, x0:R.xa, x1:R.xb, y0:R.xa, y1:R.xb, quad:true, xt:gr(lx), yt:gr(ly, 1), nx:"*x*", ny:"*y*"}), PX = A.X, PY = A.Y;
      function trace(fn, t0, t1, col, w, dash){ var P = [], j, n = 220, z; D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(A.L - 2, A.T - 2, sd + 4, sd + 4); ctx.clip(); }); for (j = 0; j <= n; j++){ z = fn(t0 + (t1 - t0) * j / n); if (isFinite(z[0]) && isFinite(z[1]) && Math.abs(z[0]) < 40 && Math.abs(z[1]) < 40) P.push([PX(z[0]), PY(z[1])]); else if (P.length){ M.line(ctx, P, col, w, dash); P = []; } } if (P.length > 1) M.line(ctx, P, col, w, dash); ctx.restore(); }
      function couple(s, col, w, t0, t1){ var f0 = s ? function(u){ return [r.f(u), u]; } : function(u){ return [u, r.f(u)]; }; if (sel.value === "e"){ trace(f0, -6.5, -0.02, col, w); trace(f0, 0.02, 6.5, col, w); } else trace(f0, t0, t1, col, w); }
      /* droite y = x */
      var dy = on ? D.u(t, 11.4, 11.9) : 1; if (dy > 0){ ctx.save(); ctx.globalAlpha *= dy; M.line(ctx, [[PX(R.xa), PY(R.xa)], [PX(R.xb), PY(R.xb)]], "GR", 1.5, [7, 5]); M.T(ctx, "*y* = *x*", PX(R.xb) - 8, PY(R.xb) - 11, {s:17, c:"GR", a:"right"}); ctx.restore(); }
      var ps = 0.16 * (R.xb - R.xa) / 7.5, t0 = Math.max(R.xa, r.lo < 0 ? -8 : r.lo), t1 = 8;
      couple(0, "EN", 2.8, t0, t1);
      if (on && fl > 0 && t < 23.4) trace(function(u){ return bascule([u, r.f(u)], fl); }, t0, t1, M.pale(ctx, "VE", 0.55), 2.2);
      if (sw > 0){ if (!on) couple(1, "VE", 2.8, t0, t1); else if (t < 22.7){ var u0 = t < 20.3 ? av : 0, u1 = t < 20.3 ? 2 : Math.max(2, av); couple(1, "VE", 3.2, u0, u1); } else { couple(1, "VE", 2.8, t0, t1 * D.ease(D.u(t, 22.7, 23.4)) + 2.2 * (1 - D.ease(D.u(t, 22.7, 23.4)))); } }
      /* nom des courbes */
      var nf = {a:[3.15, 3.75, "right"], b:[1.45, 5.2, "right"], c:[5.9, 1.95, "center"], d:[0.98, 2.5, "right"], e:[0.55, 4.6, "left"]}[sel.value]; ctx.save(); /* le nom s'efface pendant que la courbe verte passe dessus */ if (on) ctx.globalAlpha *= 1 - D.u(t, 11.4, 11.8) * (1 - D.u(t, 13.3, 13.8)); M.T(ctx, "*f*", PX(nf[0]), PY(nf[1]), {s:22, c:"EN", a:nf[2]}); ctx.restore(); if (!on || t > 23.4){ if (sel.value !== "e") M.T(ctx, "*f*^{−1}", PX(nf[1]) + (sel.value === "c" ? -10 : 0), PY(nf[0]) + (sel.value === "c" ? 0 : sel.value === "d" ? 10 : 20), {s:22, c:"VE", a:sel.value === "c" ? "right" : "center"}); }
      /* lecture : le côté bleu mesure a, le côté orange mesure f(a) */
      function bascule(p, u){ var m = (p[0] + p[1]) / 2, d = (p[0] - p[1]) / 2 * Math.cos(Math.PI * u); return [m + d, m - d]; }
      function seg(p, q, col, w, fle){ var s = [PX(p[0]), PY(p[1])], z = [PX(q[0]), PY(q[1])]; if (fle){ var dl = Math.hypot(z[0] - s[0], z[1] - s[1]), rc = Math.abs(q[0] - x) + Math.abs(q[1] - y) < 0.01 && dl > 14 ? 9 / dl : 0; M.fl(ctx, s[0], s[1], z[0] - (z[0] - s[0]) * rc, z[1] - (z[1] - s[1]) * rc, col, w, 11); } else M.line(ctx, [s, z], col, w); }
      function ent(p, q, u){ return [D.lerp(p[0], q[0], u), D.lerp(p[1], q[1], u)]; }
      G.h = []; if (ok){ D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(A.L - 30, A.T - 14, sd + 60, sd + 28); ctx.clip(); }); var X0 = [x, 0], P = [x, y], Y0 = [0, y], pale = on && rt ? 0.30 : 1;
        if (q2 > 0.99 && vP) M.zone(ctx, function(g){ [[0, 0], X0, P, Y0].forEach(function(p, j){ g[j ? "lineTo" : "moveTo"](PX(p[0]), PY(p[1])); }); g.closePath(); }, "GR", 0.10);
        if (fl > 0 && vP){ M.zone(ctx, function(g){ [[0, 0], X0, P, Y0].map(function(p){ return bascule(p, fl); }).forEach(function(p, j){ g[j ? "lineTo" : "moveTo"](PX(p[0]), PY(p[1])); }); g.closePath(); }, "VE", 0.10); var qa = [X0, P, Y0].map(function(p){ return bascule(p, fl); }); seg(qa[0], qa[1], "OR", 2.4, fl === 1 ? 0 : 0); seg(qa[1], qa[2], "BL", 2.4); }
        ctx.save(); ctx.globalAlpha *= pale; if (q1 > 0.01) seg(X0, ent(X0, P, q1), "OR", 2.8, q1 < 0.98 || (on && t < 6.4)); if (q2 > 0.01) seg(P, ent(P, Y0, q2), "BL", 2.8, q2 < 0.98 || (on && t < 6.4)); ctx.restore();
        if (rt){ if (b1 > 0.01) seg(Y0, ent(Y0, P, b1), "BL", 3, 1); if (b2 > 0.01) seg(P, ent(P, X0, b2), "OR", 3, 1); } ctx.restore();
        function lettre(n, X, Y, dx, dy, col){ var z = X + dx - PX(0); if (Math.abs(z) < 34 && z * (X - PX(0) || 1) <= 0 || X + dx > W - 20 || X + dx < 20){ if (sel.value === "d" && n === "*P*"){ dx = 6; dy = -21; } else dx = -dx; } else if (Math.abs(z) < 12) dx = -dx; if (Y + dy < A.T - 2) dy = 16; M.T(ctx, n, X + dx, Y + dy, {s:21, c:col, a:"center"}); }
        /* les deux nombres, près des axes */
        function nom(v, txt, col, axe, o){ if (v < R.xa || v > R.xb || Math.abs(v) < 0.045) return; var s = mob ? 18 : 20; if (axe) M.T(ctx, txt, PX(0) + (o < 0 ? 9 : -9), PY(v), {s:s, c:col, a:o < 0 ? "left" : "right", st:"b"}); else M.T(ctx, txt, PX(v), PY(0) + (o < 0 ? -15 : 18), {s:s, c:col, a:"center", st:"b"}); }
        nom(x, Xt, "BL", 0, y); if (by != null) nom(y, Yt, "OR", 1, x); if (vq && (!on || t < 18.4 || t > 23.4) && Math.abs(x - y) > st * 0.5){ nom(y, Yt, "OR", 0, x); nom(x, Xt, "BL", 1, y); }
        if (vP){ var Q = bascule(P, fl); if (on){ M.pt(ctx, PX(x), PY(y), "EN", 6.5); if (fl > 0) M.pt(ctx, PX(Q[0]), PY(Q[1]), "VE", 6.5); } else { M.poi(ctx, PX(y), PY(x), "VE", 7.5); M.poi(ctx, PX(x), PY(y), "EN", 8, T0); G.h = [["P", PX(x), PY(y)], ["Q", PX(y), PY(x)]]; }
          var hp = y >= x ? -1 : 1; lettre("*P*", PX(x), PY(y), 15 * hp, 14 * hp, "EN"); if (vq && Math.abs(x - y) > 0.04) lettre("*Q*", PX(y), PY(x), -15 * hp, -14 * hp, "VE"); } }
      /* les deux formules, sous la figure */
      function form(n, L0, cd, col){ return [["*f*" + n + "(*x*) = ", col]].concat(L0).concat(cd ? [["  (" + cd + ")", "GR"]] : []); } var yb = T + sd, vf = !on || t >= 23.5, E1 = form(" ", R.F, R.cf, "EN"), E2 = vf ? form("^{−1}", R.G, R.cg, "VE") : [["*f*^{−1}(*x*) = ?", "VE"]], s2 = mob ? 22 : 22;
      if (mob){ var z = (H - 40 - yb); M.eq(ctx, E1, W / 2, yb + 10 + z * 0.22, {s:s2}); M.eq(ctx, E2, W / 2, yb + 10 + z * 0.66, {s:s2, c:"VE"}); } else { M.eq(ctx, E1, W * 0.27, yb + 30, {s:s2, mx:W * 0.46}); M.eq(ctx, E2, W * 0.74, yb + 30, {s:s2, c:"VE", mx:W * 0.46}); }
      M.leg(ctx, W, H - 20, [["bleu : *a*, l'antécédent", "BL"], ["orange : *f* (*a*), l'image", "OR"]], mob ? 14.5 : 16); V.end();
      /* cases et note */
      ro.set(0, ok ? "(" + Xt + " ; " + (on && t < 3.2 ? "?" : Yt) + ")" : "n'existe pas"); ro.set(1, !ok ? "n'existe pas" : vq ? "(" + Yt + " ; " + Xt + ")" : "?"); ro.set(2, !ok ? "–" : !on || t >= 8.4 ? Xt : "?");
      nt(!ok ? "a = 0 est interdit pour 1/x : f n'est pas définie en 0." : on ? "Un point de la courbe de f, lu dans les deux sens." : !vP ? "<b>" + r.gs + "</b>. P et Q sortent du cadre : rapproche P de l'origine pour les voir." : "<b>" + r.gs + "</b>. " + (Math.abs(x - y) < 0.005 ? "Ici P est sur la droite y = x : il est son propre reflet." : "Le segment [PQ] est perpendiculaire à la droite y = x, et son milieu est sur cette droite."), ok ? "" : "warn"); }
    k.draw(function(){ if (!demo.on) av = +a.value; wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag) render(); }).play(); borne(); drive(0);
  }
});
})();
/* </v8 m5-c01-symetrie-reciproque> */

/* 3. Restriction de domaine */
/* <v8 m5-c01-restriction> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré » : une perle sur un fil en forme de parabole ; un laser donne la hauteur, un volet ferme un côté */
var H = 620, CO = "#d9650f", CB = "#1a5fa8", CV = "#0f7a5c", CR = "#c8372d";
SFA.sim({
  id:"m5-c01-restriction", ch:"c01", tag:"Réciproque",
  titre:"Restreindre pour pouvoir inverser",
  resume:"Une perle glisse sur un fil en forme de parabole. À une hauteur donnée, elle peut être de deux côtés ; si on ferme un côté, il n'y a plus qu'une réponse.",
  but:"Connaître la hauteur suffit-il pour retrouver la position ? Glisse le laser orange (la hauteur c) ou la perle, puis ferme un côté avec le volet : la réciproque apparaît dans la carte du bas. Le curseur h déplace le creux du fil.",
  aRetenir:"f admet une réciproque seulement si chaque valeur est atteinte au plus une fois. Pour la parabole f(x) = (x − h)², on garde un seul côté : x ≥ h donne f⁻¹(x) = h + √x ; x ≤ h donne f⁻¹(x) = h − √x.",
  piege:"« La réciproque de x² est √x » n'est vrai que sur [0 ; +∞[. Sur ]−∞ ; 0], c'est −√x. Sans restriction, il n'y a pas de réciproque : une même hauteur a deux antécédents.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.8, T0 = 0, suite = 0, G = {}, drag = null, Z = {x:2, c:4, g:0, d:0, tr:1}, sens = 1;
    var h = k.slider("h (creux du fil en x = h)", -3, 3, 0.5, 0, "", stop), dom = k.seg("Ensemble de départ de f", [["R", "ℝ entier"], ["p", "x ≥ h"], ["m", "x ≤ h"]], "R", stop), cc = k.slider("c (hauteur du laser)", -1, 8, 0.25, 4, "", stop);
    var demo = D.demo(k, function(){ h.set(0); suite = 0; drive(0); }), ro = k.readouts(["Solutions de f(x) = c", "Une réciproque ?", "f⁻¹(c)"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ var s8 = 2.8; /* après une boucle, le volet s'ouvre sous la question et la perle repart de −2 */ Z.x = t < 3.2 ? (suite ? -2 * Math.cos(3.14159 * 3 * D.u(t, 0.8, 3.2)) : 2 * Math.cos(6.28319 * t / 3.2)) : va(t, [[4.1, 2], [5.3, -2], [6.0, -2], [7.2, 2], [13.4, 2], [14.6, 0], [17.2, s8], [18.1, 2], [19.1, 2], [20.3, -2]]); if (t > 13.4 && t < 18.1) Z.x = Math.round(Z.x * 100) / 100; Z.c = t > 13.4 && t < 18.1 ? Z.x * Z.x : 4;
      Z.g = t < 20 ? D.ease(D.u(t, 7.6, 9.1)) - D.ease(D.u(t, 18.4, 19.2)) : 0; Z.d = suite && t < 1 ? 1 - D.ease(D.u(t, 0.1, 0.9)) : D.ease(D.u(t, 19.9, 20.9)); Z.tr = t;
      var o = t < 7.6 ? "R" : t < 19.3 ? "p" : "m"; if (dom.value !== o) dom.set(o); cc.set(Math.round(Z.c * 4) / 4); }
    var TI = [[0, "Hauteur 4 : où est la perle ?", ""],
      [3.2, [["Deux réponses : "], ["−2 et 2", CR]], ""],
      [7.5, "On ferme le côté gauche", ""],
      [9.4, [["Une seule réponse : "], ["2", CB]], ["la hauteur suffit : 2 = √4", "2 = √4"]],
      [13.3, "La réciproque se dessine", ""],
      [17.2, [["La réciproque : "], ["√x", CV]], ""],
      [18.4, "On ferme l'autre côté", ""],
      [21, [["Un côté : "], ["une réponse", CV]], ["à droite √4 = 2, à gauche −√4 = −2"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null; if (!A) return; if (Math.abs(p.y - A.Y(Z.c)) < 20 && p.y < 372) best = "c"; if (Math.hypot(p.x - G.px, p.y - G.py) < 22) best = "x"; if (G.P && p.y > G.P.T - 6 && p.x > G.P.L - 10) best = "g";
      if (type === "move"){ c.cv.style.cursor = best === "g" ? "ew-resize" : best ? "ns-resize" : "default"; return; } if (type === "down" && best){ demo.stop(); drag = best; }
      if (drag && (type === "down" || type === "drag")){ var v = drag === "c" ? A.iy(p.y) : drag === "g" ? G.P.ix(p.x) : 0; if (drag === "x"){ var d = A.ix(p.x) - +h.value, o = dom.value; if (o === "p") d = Math.max(0, d); if (o === "m") d = Math.min(0, d); sens = d < 0 ? -1 : 1; v = d * d; } cc.set(D.clamp(Math.round(v * 4) / 4, -1, 8)); } if (type === "up") drag = null; render(); });
    /* ---- dessin ---- */
    /* bandeau : sans sous-titre, le titre est écrit en grand, sur deux lignes s'il le faut (ou {l:[ligne 1, ligne 2]}) */
    function bandeau(ctx, W, big, small, al){ var s = W < 420 ? 23 : 27, m = W - 46, L, i, a, b, w, best = 1e9, M; if (small && small.length){ D.head(ctx, W, big, small, null, al); return; } D.head(ctx, W, "", "");
      if (big.l) L = big.l; else if (typeof big === "string" && D.tw(ctx, big, s, 800) > m){ M = big.replace(/ ([?:])/g, "\u00a0$1").split(" "); i = big.indexOf(" : ") + 2; if (i > 1 && D.tw(ctx, big.slice(i + 1), s, 800) <= m) L = [big.slice(0, i), big.slice(i + 1)]; else for (i = 1; i < M.length; i++){ a = M.slice(0, i).join(" "); b = M.slice(i).join(" "); w = Math.max(D.tw(ctx, a, s, 800), D.tw(ctx, b, s, 800)); if (w < best){ best = w; L = [a, b]; } } } else L = [big];
      L = L.map(function(z){ return typeof z === "string" ? [[z]] : z; }); while (s > 15 && L.some(function(z){ return D.segW(ctx, z, s) > m; })) s -= 0.5; ctx.save(); if (al != null) ctx.globalAlpha *= al; L.forEach(function(z, j){ D.seg(ctx, z, 24, L.length > 1 ? 32 + j * 29 : 46.5, s, "left"); }); ctx.restore(); }
    function tube(ctx, P, w){ D.raw(ctx, function(){ var n = D.dk(ctx); [[w, n ? "#5d7496" : "#4b5c72"], [w * 0.68, n ? "#9db4d6" : "#8fa2ba"], [w * 0.26, n ? "#e6effc" : "#eef4fb"]].forEach(function(s, i){ ctx.save(); if (i) ctx.translate(-i * 0.5, -i * 0.7); D.line(ctx, P, s[1], s[0]); ctx.restore(); }); }); }
    function perle(ctx, x, y, r, al){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; D.disc(ctx, x, y, r, "#2c5e94"); ctx.restore(); D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.25, [[0, "#a9d0f5"], [0.45, "#3d7fc4"], [1, "#184474"]])); D.disc(ctx, x - r * 0.34, y - r * 0.4, r * 0.24, "rgba(255,255,255,.85)"); ctx.restore(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, ti = D.titre(t, TI), n = D.dk(ctx), h0 = +h.value, o = dom.value, C = Z.c, rc = C >= 0 ? Math.sqrt(C) : 0, sol = C < 0 ? [] : o === "p" ? [h0 + rc] : o === "m" ? [h0 - rc] : C === 0 ? [h0] : [h0 - rc, h0 + rc];
      function n2(v){ return D.nz(v, 2); } function ap(v){ return (D.sg(v, 2) === " ≈ " ? "≈ " : "") + n2(v); } function eg(v){ return D.sg(v, 2) + n2(v); }
      var ct = n2(C), rac = C === 0 ? "0" : "√" + ct, pre = h0 ? n2(h0) : "", fp = function(s){ return pre ? pre + (s > 0 ? " + " : " − ") + rac : (s > 0 ? "" : "−") + rac; };
      if (on) bandeau(ctx, W, ti[1], ti[2], 0.5 + 0.5 * D.u(t, ti[0], ti[0] + 0.25)); else if (!sol.length) D.head(ctx, W, "Hauteur " + ct + " : aucune réponse", "le fil ne descend jamais sous la hauteur 0", null, 1);
      else if (sol.length === 2) D.head(ctx, W, [["Hauteur " + ct + " : "], [ap(sol[0]) + " ou " + n2(sol[1]), CR]], ["deux antécédents : pas de réciproque sur ℝ entier", "deux antécédents, pas de réciproque"], null, 1);
      else D.head(ctx, W, [["Hauteur " + ct + " : "], ["x" + eg(sol[0]), CB]], o === "R" ? ["le point le plus bas : le seul cas où il n'y a qu'une réponse", "au creux, une seule réponse"] : ["une seule réponse : f⁻¹(" + ct + ") = " + fp(o === "p" ? 1 : -1) + (C === 0 ? "" : D.sg(sol[0], 2) + n2(sol[0]))], null, 1);
      /* montage : fil, règle des positions, colonne des hauteurs */
      var L = 62, R = W - 20, Y0 = 322, U = 23.4, A = G.A = {X:function(v){ return L + (v - h0 + 3.45) / 6.9 * (R - L); }, ix:function(p){ return (p - L) / (R - L) * 6.9 + h0 - 3.45; }, Y:function(v){ return Y0 - v * U; }, iy:function(p){ return (Y0 - p) / U; }}, X = A.X, Y = A.Y, P = [], i, v;
      D.raw(ctx, function(){ /* quadrillage de fond */ for (v = 0; v <= 9; v++) D.line(ctx, [[L - 4, Y(v)], [R, Y(v)]], n ? "rgba(130,160,210,.13)" : "rgba(60,85,120,.09)", 1);
        /* socle et pieds */ ctx.save(); if (!n){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; } D.rr(ctx, L - 12, 350, R - L + 20, 27, 5); ctx.fillStyle = D.lin(ctx, 0, 350, 0, 377, n ? [[0, "#33486a"], [1, "#22334f"]] : [[0, "#ffffff"], [1, "#dde4ec"]]); ctx.fill(); ctx.restore(); D.rr(ctx, L - 11.5, 350.5, R - L + 19, 26, 5); ctx.strokeStyle = n ? "#5a7299" : "#b7c3d1"; ctx.lineWidth = 1; ctx.stroke();
        [-3, 0, 3].forEach(function(u){ var x = X(h0 + u), y = Y(u * u) + 5; ctx.fillStyle = D.lin(ctx, x - 4, 0, x + 4, 0, n ? [[0, "#4a6084"], [0.4, "#8ba1c4"], [1, "#3a4e6e"]] : [[0, "#aab7c7"], [0.4, "#f4f7fb"], [1, "#93a3b6"]]); ctx.fillRect(x - 4, y, 8, 350 - y); D.rr(ctx, x - 11, 345, 22, 6, 2); ctx.fillStyle = n ? "#5a7299" : "#8d9db1"; ctx.fill(); });
        for (v = Math.ceil((h0 - 3.45) * 2) / 2; v <= h0 + 3.45; v += 0.5) D.line(ctx, [[X(v), 351], [X(v), v % 1 ? 355 : 358]], n ? "#a9bcd8" : "#5f6b7a", 1.2);
        /* colonne */ D.rr(ctx, 15, 101, 32, 276, 6); ctx.fillStyle = D.lin(ctx, 15, 0, 47, 0, n ? [[0, "#22334f"], [0.4, "#3a5076"], [1, "#22334f"]] : [[0, "#d5dde7"], [0.35, "#ffffff"], [1, "#cdd6e1"]]); ctx.fill(); ctx.strokeStyle = n ? "#5a7299" : "#b7c3d1"; ctx.stroke(); for (v = 0; v <= 9; v++) D.line(ctx, [[47, Y(v)], [v % 2 ? 43 : 40, Y(v)]], n ? "#a9bcd8" : "#5f6b7a", 1.2); });
      [0, 2, 4, 6, 8].forEach(function(u){ if (Math.abs(u - C) > 0.95) D.T(ctx, D.fx(u, 0), 28, Y(u), {s:13, w:700, c:D.MUT}); }); /* nom de la règle, à sa droite ; il laisse passer le laser */ var ha = D.clamp((Math.abs(C - 6.9) - 1.15) / 0.5, 0, 1); [[6.9, ha], [1.8, 1 - ha]].forEach(function(z){ if (z[1] <= 0.02) return; ctx.save(); ctx.globalAlpha *= z[1]; ctx.translate(55, Y(z[0])); ctx.rotate(-1.5708); D.T(ctx, "hauteur", 0, 0, {s:13.5, w:800, c:CO}); ctx.restore(); });
      for (v = Math.ceil(h0 - 3.45); v <= h0 + 3.45; v++) if (!sol.some(function(z){ return Math.abs(z - v) < (mob ? 0.95 : 0.75); }) || (on && t < 3.2)) D.T(ctx, D.fx(v, 0), X(v), 367, {s:13, w:700, c:D.MUT});
      for (i = -60; i <= 60; i++) P.push([X(h0 + i / 20), Y(i * i / 400)]); tube(ctx, P, 9);
      /* laser */
      var yl = Y(C), vu = !on || t >= 3.2; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = CO; ctx.shadowBlur = 9; D.line(ctx, [[54, yl], [R + 4, yl]], n ? "#ff9a52" : CO, 2.2); ctx.restore(); D.rr(ctx, 12, yl - 12, 42, 24, 6); ctx.fillStyle = D.lin(ctx, 0, yl - 12, 0, yl + 12, [[0, "#f08a3c"], [1, "#c4560a"]]); ctx.fill(); ctx.fillStyle = "#ffd9b8"; ctx.fillRect(52, yl - 4, 5, 8); D.T(ctx, ct, 32, yl + 0.5, {s:15, w:900, c:"#ffffff"}); });
      /* volets */
      function volet(a, b, cote){ if (b - a < 0.01) return; var x0 = X(a), x1 = X(b); D.raw(ctx, function(){ ctx.save(); if (!n){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 10; ctx.shadowOffsetX = cote * -2; } ctx.fillStyle = n ? "rgba(30,46,72,.90)" : "rgba(226,232,240,.90)"; ctx.fillRect(x0, 99, x1 - x0, 249); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(x0, 99, x1 - x0, 249); ctx.clip(); ctx.strokeStyle = n ? "rgba(140,165,205,.20)" : "rgba(95,115,140,.20)"; ctx.lineWidth = 1.4; ctx.beginPath(); for (var j = -260; j < 620; j += 16){ ctx.moveTo(x0 + j, 348); ctx.lineTo(x0 + j + 256, 92); } ctx.stroke(); ctx.restore(); ctx.fillStyle = n ? "#8ba1c4" : "#6f7f95"; ctx.fillRect(cote < 0 ? x1 - 4 : x0, 99, 4, 249); }); if (b - a > 2.6) D.T(ctx, "côté fermé", (x0 + x1) / 2, 215, {s:mob ? 14.5 : 17, w:800, c:D.MUT, halo:n ? "#1e2e48" : "#e2e8f0", hw:6}); }
      var vg = on ? Z.g : o === "p" ? 1 : 0, vd = on ? Z.d : o === "m" ? 1 : 0, bx = X(h0) ; volet(h0 - 3.45, h0 - 3.45 + 3.38 * vg, -1); volet(h0 + 3.45 - 3.38 * vd, h0 + 3.45, 1);
      /* antécédents : points sur le fil, positions sur la règle */
      if (vu && !(on && ((t > 7.5 && t < 9.4) || (t > 18.4 && t < 21)))) sol.forEach(function(z){ D.raw(ctx, function(){ D.line(ctx, [[X(z), yl + 9], [X(z), 352]], n ? "#7db2ff" : CB, 2, [5, 4]); }); D.disc(ctx, X(z), yl, 12, D.rgba(CO, 0.25)); D.dot(ctx, X(z), yl, CO, 6.5); D.tag(ctx, n2(z), X(z), 364, {s:15, bg:CB}); });
      var bxx = Z.x + h0, by = (bxx - h0) * (bxx - h0); if (C >= 0 || on) perle(ctx, G.px = X(bxx), G.py = Y(by), 11, 1); else G.px = G.py = -99;
      if (!on){ D.appel(ctx, 33, yl, 16, CO, T0); }
      var fx = "f(x) = " + (h0 ? "(x " + (h0 < 0 ? "+ " : "− ") + n2(Math.abs(h0)) + ")²" : "x²"), uf = vg > 0.5 ? 1.35 : vd > 0.5 ? -1.35 : 0; if (!(on && ((t > 7.5 && t < 9.1) || (t > 18.4 && t < 20.9) || (suite && t < 0.9)))) D.fit(ctx, fx, X(h0 + (uf ? (uf > 0 ? 1.38 : -1.38) : 0)), 110, uf ? X(h0 + 2.72) - X(h0) - 8 : 300, {s:mob ? 16 : 19, w:800, c:D.INK, halo:true});
      /* carte : de la hauteur à la position */
      var x0 = 10, y0 = 388, w0 = W - 20; D.card(ctx, x0, y0, w0, H - y0 - 10); var Pl = G.P = D.plot(ctx, {L:x0 + 50, R:W - 30, T:y0 + 38, B:H - 46, x0:0, x1:9, y0:h0 - 3.2, y1:h0 + 3.2, xt:[0, 2, 4, 6, 8].map(function(z){ return [z, Math.abs(z - C) < 0.9 && vu ? null : D.fx(z, 0)]; }), yt:[-2, 0, 2].map(function(z){ return [h0 + z, sol.some(function(s){ return vu && Math.abs(s - h0 - z) < 0.75; }) ? null : n2(h0 + z)]; })});
      D.T(ctx, "position", x0 + 14, y0 + 19, {s:14, w:800, c:CB, a:"left"}); D.T(ctx, "hauteur", Pl.R + 4, Pl.B + 27, {s:14, w:800, c:CO, a:"right"});
      function br(s, z1, col, w, al, dash){ if (z1 <= 0 || al <= 0) return; var Q = [], j; for (j = 0; j <= 90; j++){ var q = Math.sqrt(z1) * j / 90; Q.push([Pl.X(q * q), Pl.Y(h0 + s * q)]); } ctx.save(); ctx.globalAlpha *= al; D.line(ctx, Q, col, w, dash); ctx.restore(); }
      function nomb(s, col, al){ ctx.save(); ctx.globalAlpha *= al; D.T(ctx, (pre ? pre + (s > 0 ? " + " : " − ") : s > 0 ? "" : "−") + "√{x}", Pl.R - 2, Pl.Y(h0 + s * 1.75), {s:18, w:800, c:col, a:"right"}); ctx.restore(); }
      if (on){ if (t < 3.2) D.T(ctx, "?", (Pl.L + Pl.R) / 2, (Pl.T + Pl.B) / 2, {s:38, w:800, c:D.MUT}); else if (t < 7.5){ var q = D.ease(D.u(t, 3.3, 4.4)); br(1, 9 * q, CR, 3, 1); br(-1, 9 * q, CR, 3, 1); D.T(ctx, mob ? "deux positions" : "deux positions pour une hauteur", W - 26, y0 + 19, {s:14, w:800, c:CR, a:"right"}); }
        else if (t < 9.2){ var fu = 1 - D.u(t, 7.5, 9.1); br(1, 9, CR, 3, fu); br(-1, 9, CR, 3, fu); }
        else if (t < 21){ br(1, t < 14.6 ? 0 : t < 17.2 ? Z.x * Z.x : 9, CV, 3.4, t > 18.4 ? 0.3 : 1); if (t > 17.2) nomb(1, CV, t > 18.4 ? 0.4 : 1); } else { br(1, 9, CV, 3, 0.3); nomb(1, CV, 0.4); var q2 = D.ease(D.u(t, 21, 22.1)); br(-1, 9 * q2, CV, 3.4, 1); if (q2 === 1) nomb(-1, CV, 1); } }
      else { if (o === "R"){ br(1, 9, CR, 3, 1); br(-1, 9, CR, 3, 1); if (C > 0) D.T(ctx, mob ? "deux positions" : "deux positions pour une hauteur", W - 26, y0 + 19, {s:14, w:800, c:CR, a:"right"}); } else { br(1, 9, CV, o === "p" ? 3.4 : 2, o === "p" ? 1 : 0.28, o === "p" ? null : [5, 5]); br(-1, 9, CV, o === "m" ? 3.4 : 2, o === "m" ? 1 : 0.28, o === "m" ? null : [5, 5]); nomb(o === "p" ? 1 : -1, CV, 1); D.T(ctx, mob ? "courbe de f⁻¹" : "la courbe de la réciproque f⁻¹", W - 26, y0 + 19, {s:14, w:800, c:CV, a:"right"}); } }
      if (vu && C >= 0 && !(on && ((t > 7.5 && t < 9.4) || (t > 18.4 && t < 21)))){ var gx = Pl.X(C); D.line(ctx, [[gx, Pl.T], [gx, Pl.B]], CO, 1.8, [5, 4]); D.T(ctx, ct, gx, Pl.B + 11, {s:14.5, w:900, c:CO}); sol.forEach(function(z){ D.line(ctx, [[Pl.L, Pl.Y(z)], [gx, Pl.Y(z)]], CB, 1.8, [5, 4]); D.dot(ctx, gx, Pl.Y(z), CB, 6); D.T(ctx, n2(z), Pl.L - 8, Pl.Y(z), {s:14.5, w:900, c:CB, a:"right"}); }); }
      V.end();
      /* cases et note */
      var cache = on && (t < 3.2 || (t > 7.5 && t < 9.4) || (t > 18.4 && t < 21)); ro.set(0, cache ? "?" : String(sol.length)); ro.set(1, cache ? "?" : o === "R" ? "non, pas sur ℝ entier" : "oui"); ro.set(2, cache ? "?" : o === "R" || !sol.length ? "–" : ap(sol[0]));
      nt(cache ? "Le laser donne la hauteur ; la règle du bas donne la position." : o === "R" ? (C > 0 ? "La droite y = " + ct + " coupe la parabole <b>deux fois</b> : la hauteur ne dit pas de quel côté est la perle." : C === 0 ? "Au creux du fil, une seule position ; mais à toute hauteur c > 0, il y en a deux." : "f(x) est un carré : jamais négatif, donc aucun antécédent.") : "Un côté fermé : <b>f⁻¹(x) = " + (pre ? pre + " " : "") + (o === "p" ? (pre ? "+ " : "") : (pre ? "− " : "−")) + "√x</b>, définie pour x ≥ 0." + (C < 0 ? " Ici c < 0 : aucun antécédent." : ""), on ? "" : o === "R" || C < 0 ? "warn" : "ok"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; suite = 1; } drive(demo.t); } else { Z.c = +cc.value; var o = dom.value, r = Math.sqrt(Math.max(0, Z.c)), w = o === "R" ? r * (drag === "x" ? sens : Math.cos(T0 * 2)) : o === "p" ? r : -r; Z.x += (w - Z.x) * (o === "R" && !drag ? Math.min(1, dt * 8) : Math.min(1, dt * 14)); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c01-restriction> */

/* 4. Homographique */
/* <v8 m5-c01-homographique> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : l'hyperbole, les deux valeurs qu'elle n'atteint jamais, et son centre de symétrie */
var M = D.M, H = 620;
function pg(a, b){ a = Math.abs(a); b = Math.abs(b); while (b){ var r = a % b; a = b; b = r; } return a || 1; }
/* fraction n/m réduite, écrite en ligne ; morceau dessiné (barre de fraction) */
function frt(n, m){ var g = pg(n, m), N = n / g, K = m / g; if (K < 0){ N = -N; K = -K; } return (N < 0 ? "−" : "") + Math.abs(N) + (K === 1 ? "" : "/" + K); }
function frd(n, m, col){ var g = pg(n, m), N = Math.abs(n / g), K = Math.abs(m / g); return K === 1 ? [String(N), col] : {f:[String(N), String(K)], c:col}; }
function lin(a, b){ var s = a === 0 ? "" : (a < 0 ? "−" : "") + (Math.abs(a) === 1 ? "" : Math.abs(a)) + "*x*"; if (b || !s) s += (s ? (b < 0 ? " − " : " + ") : b < 0 ? "−" : "") + Math.abs(b); return s; }
SFA.sim({
  id:"m5-c01-homographique", ch:"c01", tag:"Pour aller plus loin",
  titre:"La fonction homographique f(x) = (ax + b)/(cx + d)",
  resume:"Une courbe en deux morceaux : une valeur de x interdite, une hauteur jamais atteinte, et un centre de symétrie.",
  but:"Glisse le point P : son symétrique P′ par rapport au centre est encore sur la courbe. Attrape le centre vert pour déplacer les deux asymptotes, ou change a, b, c, d avec les curseurs.",
  aRetenir:"Pour c ≠ 0 et ad − bc ≠ 0 : asymptote verticale x = −d/c (le dénominateur s'annule), asymptote horizontale y = a/c, centre de symétrie à leur croisement. Si ad − bc > 0, chaque branche monte ; si ad − bc < 0, chaque branche descend.",
  piege:"Si ad − bc = 0, la fraction se simplifie : f est constante (avec un trou en x = −d/c), il n'y a plus d'asymptote. Et même si chaque branche descend, f n'est pas décroissante sur tout son ensemble de définition : elle saute au passage de −d/c.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, drag = null, wake = 5, mx = 2, mu = 2;
    var a = k.slider("a", -5, 5, 1, 2, "", stop), b = k.slider("b", -5, 5, 1, 1, "", stop), cc = k.slider("c", -5, 5, 1, 1, "", stop), d = k.slider("d", -5, 5, 1, -1, "", stop), u = k.slider("u (P est à la distance u de l'asymptote verticale)", -6, 6, 0.25, 2, "", stop);
    var demo = D.demo(k, function(){ [[a, 2], [b, 1], [cc, 1], [d, -1], [u, 2]].forEach(function(q){ q[0].set(q[1]); }); drive(0); }), ro = k.readouts(["Asymptote verticale", "Asymptote horizontale", "ad − bc", "Sens de chaque branche", "P et P′"]), nt = D.note(k);
    function stop(){ demo.stop(); wake = 2; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* démo : f(x) = (2x + 1)/(x − 1) ; M suit la courbe, puis P et P′ */
    function drive(t){ mx = t < 9 ? va(t, [[0, 1.65], [3, 6], [4.3, 6], [7, 2.1], [7.4, 2.1], [8.9, 1.28]]) : t < 11.2 ? va(t, [[9, -2.5], [11, 0.76]]) : va(t, [[11.2, 1.7], [12.2, 1.7], [15, 7.9]]); mx = Math.round(mx * 100) / 100; mu = va(t, [[15.3, 2], [16.2, 2], [18.1, 4.8], [20, 2]]); mu = Math.round(mu * 100) / 100; }
    var TI = [[0, "Où la courbe ne va-t-elle jamais ?", null],
      [3.3, [["Jamais en "], ["*x* = 1", "OR"]], ["le dénominateur *x* − 1 vaudrait 0 : division impossible", "*x* − 1 vaudrait 0 : impossible"]],
      [7.3, [["Près de "], ["1", "OR"], [", la courbe s'envole"]], ["*f* (1,01) = 302 et *f* (0,99) = −298"]],
      [11.3, [["Très loin, elle s'approche de "], ["2", "BL"]], ["*f* (100) ≈ 2,03 et *f* (1000) ≈ 2,003"]],
      [15.3, [["Un centre de symétrie : "], ["(1 ; 2)", "VE"]], ["les deux droites se croisent là"]],
      [20.4, [["Jamais en "], ["*x* = 1", "OR"], [", ni à "], ["*y* = 2", "BL"]], ["ces deux droites sont ses asymptotes"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null, bd = 28; if (!A) return; wake = 6; (G.h || []).forEach(function(h){ var e = Math.hypot(p.x - h[1], p.y - h[2]); if (e < bd){ bd = e; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if (type === "drag" && drag){ var C = +cc.value, X = A.ix(p.x), Y = A.iy(p.y), v; if (drag === "P" || drag === "Q"){ v = (X + +d.value / C) * (drag === "Q" ? -1 : 1); v = Math.round(v * 4) / 4; if (v === 0) v = +u.value > 0 ? 0.25 : -0.25; u.set(D.clamp(v, -6, 6)); } if (drag === "O"){ d.set(D.clamp(Math.round(-C * X), -5, 5)); a.set(D.clamp(Math.round(C * Y), -5, 5)); } }
      if (type === "up") drag = null; render(); });
    function n2(v){ return D.nz(v, 2); } function eg(v){ return D.sg(v, 2); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), A0 = +a.value, B0 = +b.value, C0 = +cc.value, D0 = +d.value, det = A0 * D0 - B0 * C0, hyp = C0 !== 0 && det !== 0, xc = C0 ? -D0 / C0 : 0, yc = C0 ? A0 / C0 : 0, f = function(x){ var q = C0 * x + D0; return Math.abs(q) < 1e-9 ? NaN : (A0 * x + B0) / q; };
      M.page(ctx, W, H); var sx = "*x* = " + frt(-D0, C0 || 1), sy = "*y* = " + frt(A0, C0 || 1);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (!C0) M.head(ctx, W, D0 ? "*c* = 0 : une simple droite" : "*c* = 0 et *d* = 0", D0 ? "plus de *x* au dénominateur : *f* est une fonction affine" : "le dénominateur est toujours nul : *f* n'existe pas"); else if (!det) M.head(ctx, W, [["*ad* − *bc* = 0 : "], ["une constante", "RO"]], ["la fraction se simplifie ; il reste un trou en " + sx, "un trou en " + sx + ", pas d'asymptote"]);
      else M.head(ctx, W, [["Jamais en "], [sx, "OR"], [", ni à "], [sy, "BL"]], det < 0 ? ["*ad* − *bc* = " + D.fx(det, 0) + " est négatif : chaque branche descend", "*ad* − *bc* < 0 : chaque branche descend"] : ["*ad* − *bc* = " + D.fx(det, 0) + " est positif : chaque branche monte", "*ad* − *bc* > 0 : chaque branche monte"]);
      /* la fonction, toujours au même endroit : dénominateur orange dès qu'on en parle */
      var vd = !on || t >= 3.3, vh = !on || t >= 11.3, vc = !on || t >= 15.3; M.eq(ctx, [["*f* (*x*) = ", "EN"], {f:[[[lin(A0, B0), "EN"]], [[lin(C0, D0), vd ? "OR" : "EN"]]]}], W / 2, 118, {s:mob ? 32 : 36});
      var A = G.A = M.axes(ctx, {L:mob ? 30 : 34, R:W - (mob ? 34 : 40), T:170, B:H - 88, x0:-8, x1:8, y0:-8, y1:8, quad:true, xt:[-6, -4, -2, 2, 4, 6].map(function(z){ return [z, hyp && vd && Math.abs(z - xc) < 1.3 ? null : D.fx(z, 0)]; }), yt:[-6, -4, -2, 2, 4, 6].map(function(z){ return [z, hyp && (vh && Math.abs(z - yc) < 1.3 || Math.abs(D0 * z - B0) < 1.6 * Math.abs(A0 - C0 * z) && (B0 - D0 * z) / (C0 * z - A0) < 0.1) ? null : D.fx(z, 0)]; }), nx:"*x*", ny:"*y*"}), X = A.X, Y = A.Y; G.h = [];
      function part(o, fx){ if (o <= 0.01) return; ctx.save(); ctx.globalAlpha *= Math.min(1, o); fx(); ctx.restore(); }
      if (!C0){ if (D0) M.courbe(ctx, f, A, -8, 8, "EN", 3); }
      else if (!det){ M.line(ctx, [[A.L, Y(yc)], [A.R, Y(yc)]], "EN", 3); M.cercle(ctx, X(xc), Y(yc), 7, "RO", 2.6, true); M.T(ctx, "trou", X(xc), Y(yc) - 22, {s:18, c:"RO", a:"center"}); }
      else {
        /* asymptotes */
        var q1 = on ? D.ease(D.u(t, 3.3, 4.3)) : 1, q2 = on ? D.ease(D.u(t, 11.3, 12.2)) : 1; if (q1 > 0) M.line(ctx, [[X(xc), A.B], [X(xc), D.lerp(A.B, A.T, q1)]], "OR", 2.2, [8, 5]); if (q2 > 0) M.line(ctx, [[A.L, Y(yc)], [D.lerp(A.L, A.R, q2), Y(yc)]], "BL", 2.2, [8, 5]);
        M.courbe(ctx, f, A, -8, xc - 0.012, "EN", 3, null, 400); M.courbe(ctx, f, A, xc + 0.012, 8, "EN", 3, null, 400);
        /* noms des asymptotes, au bord, du côté libre : la verticale en bas, l'horizontale à gauche ou à droite */
        var desc = det < 0, cote = desc ? 1 : -1; part(q1, function(){ var ws = M.w(ctx, sx, 19) + 12, xs = X(xc), co = cote, bas = 1; if (cote > 0 ? xs < A.ax - 2 && xs + ws > A.ax - 4 : xs > A.ax + 2 && xs - ws < A.ax + 4){ co = -cote; bas = 0; } M.T(ctx, sx, xs + 9 * co, bas ? A.B - 10 : A.T + 10, {s:19, c:"OR", a:co > 0 ? "left" : "right"}); }); part(D.u(q2, 0.6, 1), function(){ M.T(ctx, sy, desc ? A.L + 2 : A.R - 18, Y(yc) - 14, {s:19, c:"BL", a:desc ? "left" : "right"}); });
        /* M parcourt la courbe (démo) */
        if (on && t < 15.3){ var y = f(mx), yy = D.clamp(y, -8, 8), sort = Math.abs(y) > 8; if (!sort){ if (t < 11.3 && t > 4.2 && mx > 1.05) M.fl(ctx, X(mx), Y(yy), X(xc) + 3, Y(yy), "OR", 1.5, 8); if (t > 11.9) M.line(ctx, [[X(mx), Y(yc)], [X(mx), Y(yy)]], "VE", 3.2); M.pt(ctx, X(mx), Y(yy), "EN", 7); } else M.fl(ctx, X(xc) + (mx > xc ? 36 : -36), y > 0 ? A.T + 26 : A.B - 26, X(xc) + (mx > xc ? 36 : -36), y > 0 ? A.T - 2 : A.B + 2, "EN", 3, 12); }
        /* centre, P et son symétrique */
        if (vc) part(on ? D.u(t, 15.3, 15.7) : 1, function(){ var uu = on ? mu : +u.value, x1 = xc + uu, x2 = xc - uu, y1 = f(x1), y2 = f(x2), ok = Math.abs(uu) > 1e-9, i1 = ok && Math.abs(x1) <= 8 && Math.abs(y1) <= 8, i2 = ok && Math.abs(x2) <= 8 && Math.abs(y2) <= 8;
          if (ok){ D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(A.L - 4, A.T - 4, A.R - A.L + 8, A.B - A.T + 8); ctx.clip(); }); M.line(ctx, [[X(x1), Y(y1)], [X(x2), Y(y2)]], "VE", 1.8); ctx.restore(); }
          M.pt(ctx, X(xc), Y(yc), "VE", on ? 6.5 : 5); if (!on){ M.poi(ctx, X(xc), Y(yc), "VE", 7.5); G.h.push(["O", X(xc), Y(yc)]); }
          /* place du nom : parmi huit positions, celle qui recouvre le moins de choses (axes, graduations, courbe, asymptotes, segment) */
          function nom(n, x, y, col){ if (on){ var gq = n.length > 3; M.T(ctx, n, X(x) + (gq ? -17 : 14), Y(y) + (gq ? -1 + 17 * D.clamp(mu - 2, 0, 1) : -15), {s:21, c:col, a:gq ? "right" : "left"}); return; } var w = M.w(ctx, n, 21), px = X(x), py = Y(y), best = null, bp = 1e9; [[14, -15, 0], [14, 15, 0], [-14, -15, 1], [-14, 15, 1], [18, 0, 0], [-18, 0, 1], [0, -25, 0.5], [0, 25, 0.5], [14, -34, 0], [-14, 34, 1], [14, 34, 0], [-14, -34, 1]].forEach(function(q, i){ var g = px + q[0] - w * q[2], e = g + w, m = py + q[1], h0 = m - 9, h1 = m + 9, z = i * 0.3 + (i > 8 ? 4 : 0), v, yv; function cr(a0, a1, b0, b1, k){ if (g < a1 && e > a0 && h0 < b1 && h1 > b0) z += k; }
              if (g < 14 || e > W - 14 || h0 < A.T - 6 || h1 > A.B - 20) z += 60; cr(A.L, A.R + 14, A.ay - 2, A.ay + 24, 7); cr(A.ax - 26, A.ax + 2, A.T, A.B, 5); cr(X(xc) - 2, X(xc) + 2, A.T, A.B, 8); cr(A.L, A.R, Y(yc) - 2, Y(yc) + 2, 8); if (desc) cr(A.L, A.L + 54, Y(yc) - 24, Y(yc), 12); else cr(A.R - 72, A.R, Y(yc) - 24, Y(yc), 12);
              for (v = g - 2; v <= e + 2; v += 3){ yv = Y(f(A.ix(v))); if (yv > h0 - 2 && yv < h1 + 2) z += 2.5; yv = Y(y + (A.ix(v) - x) * (y - yc) / (x - xc)); if ((v - px) * (X(xc) - px) > 0 && yv > h0 && yv < h1) z += 1.5; } if (z < bp){ bp = z; best = [g, m]; } }); M.T(ctx, n, best[0], best[1], {s:21, c:col}); }
          if (i2){ if (on) M.pt(ctx, X(x2), Y(y2), "VE", 7); else { M.poi(ctx, X(x2), Y(y2), "VE", 6.5); G.h.push(["Q", X(x2), Y(y2)]); } nom("*P*′", x2, y2, "VE"); }
          if (i1){ if (on) M.pt(ctx, X(x1), Y(y1), "EN", 7); else { M.poi(ctx, X(x1), Y(y1), "EN", 8, T0); G.h.push(["P", X(x1), Y(y1)]); } nom("*P*", x1, y1, "EN"); } }); }
      /* ligne du bas : la valeur en direct, puis l'écriture qui sépare a/c */
      var yb = H - 36, sb = mob ? 24 : 27; if (on && t < 11.3){ var z = f(mx); M.eq(ctx, [["*f* (", "EN"], [n2(mx), "OR"], [")" + eg(z), "EN"], [n2(z), "EN"]], W / 2, yb, {s:sb}); } else if (on && t < 15.3) M.eq(ctx, [["*f* (" + n2(mx) + ") ≈ ", "EN"], ["2", "BL"], [" + ", "EN"], [D.fx(3 / (mx - 1), 2), "VE"]], W / 2, yb, {s:sb});
      else if (hyp){ var N = -det, K = N / C0, ent = Math.abs(K - Math.round(K)) < 1e-9, neg = K < 0, den = lin(C0, D0), L = [["*f* (*x*) = ", "EN"]]; if (A0){ L.push([A0 / C0 < 0 ? "−" : "", "BL"]); L.push(frd(A0, C0, "BL")); L.push([neg ? " − " : " + ", "EN"]); } else if (neg) L.push(["−", "EN"]); L.push({f:[[[String(Math.abs(ent ? Math.round(K) : N)), "VE"]], [[ent ? den : Math.abs(C0) + "(" + den + ")", "OR"]]]}); M.eq(ctx, L, W / 2, yb, {s:sb}); }
      else if (!C0 && D0){ var q = [["*f* (*x*) = ", "EN"]]; q.push([pente(A0, B0, D0), "EN"]); M.eq(ctx, q, W / 2, yb, {s:sb}); } else if (C0) M.eq(ctx, [["*f* (*x*) = ", "EN"], [A0 / C0 < 0 ? "−" : "", "BL"], frd(A0, C0, "BL"), ["  pour  ", "GR"], ["*x* ≠ " + frt(-D0, C0), "OR"]], W / 2, yb, {s:sb, mx:W - 36});
      V.end();
      /* cases et note */
      function val(n, m, l){ var s = frt(n, m); return l + " = " + s + (s.indexOf("/") > 0 ? eg(n / m) + n2(n / m) : ""); } ro.set(0, !hyp ? "aucune" : vd ? val(-D0, C0, "x") : "?"); ro.set(1, !hyp ? "aucune" : vh ? val(A0, C0, "y") : "?"); ro.set(2, on && t < 20.4 ? "?" : D.fx(det, 0)); ro.set(3, !hyp ? "–" : on && t < 20.4 ? "?" : det > 0 ? "elle monte" : "elle descend");
      var uv = on ? mu : +u.value, xa = xc + uv, xb = xc - uv; ro.set(4, !hyp || !uv ? "–" : on && t < 15.3 ? "?" : "(" + n2(xa) + " ; " + n2(f(xa)) + ") et (" + n2(xb) + " ; " + n2(f(xb)) + ")");
      nt(!C0 ? (D0 ? "c = 0 : il n'y a plus de x au dénominateur, f est une fonction affine." : "c = 0 et d = 0 : on diviserait toujours par 0, f n'est pas définie.") : !det ? "ad − bc = 0 : numérateur et dénominateur sont proportionnels. f(x) = " + frt(A0, C0) + " pour tout x ≠ " + frt(-D0, C0) + " : une droite avec un trou, pas d'asymptote." : on && t < 15.3 ? "Suis le point noir : sa valeur s'affiche sous la courbe." : uv === 0 && !on ? "u = 0 : P serait sur l'asymptote verticale, où f n'est pas définie. Choisis u ≠ 0." : on ? "Le centre de symétrie est au croisement des deux asymptotes." : "Centre (" + frt(-D0, C0) + " ; " + frt(A0, C0) + "). f(" + n2(xa) + ")" + eg(f(xa)) + n2(f(xa)) + " et f(" + n2(xb) + ")" + eg(f(xb)) + n2(f(xb)) + " : la moyenne des deux vaut " + frt(A0, C0) + ".", !hyp || (uv === 0 && !on) ? "warn" : ""); }
    function pente(A, B, d0){ var s = A === 0 ? "" : (A / d0 < 0 ? "−" : "") + (Math.abs(A / d0) === 1 ? "" : frt(Math.abs(A), Math.abs(d0)).replace(/^(.*\/.*)$/, "($1)")) + "*x*", e = B / d0; if (B || !s) s += (s ? (e < 0 ? " − " : " + ") : e < 0 ? "−" : "") + frt(Math.abs(B), Math.abs(d0)); return s; }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c01-homographique> */
})();
