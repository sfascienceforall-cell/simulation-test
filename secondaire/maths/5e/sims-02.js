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
/*@@H:m5-c02-escalier-boule*/
/* décor d'hiver : montagnes, sapins, flocons, escalier de pierre enneigé, enfant en anorak, boule de neige qui roule */
var ESB = (function(){
  var T = {}, seed = 3;
  function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  T.flakes = []; for (var i = 0; i < 70; i++) T.flakes.push({x:rnd(), y:rnd(), r:0.8 + rnd() * 1.8, v:0.03 + rnd() * 0.05, p:rnd() * 6.28});
  T.lumps = []; for (i = 0; i < 11; i++) T.lumps.push({a:rnd() * 6.28, d:0.25 + rnd() * 0.6, s:0.08 + rnd() * 0.1});
  T.trees = []; for (i = 0; i < 9; i++) T.trees.push({x:rnd(), s:0.7 + rnd() * 0.6});
  function lin(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; }
  T.lin = lin;
  T.sky = function(c, yG, tt){
    var ctx = c.ctx, W = c.W, H = c.H;
    ctx.fillStyle = lin(ctx, 0, 0, 0, yG, [[0, "#aecbea"], [1, "#eaf2fb"]]); ctx.fillRect(0, 0, W, yG);
    /* montagnes lointaines */
    [[0.55, "#c5d3e4", 0.0], [0.72, "#a9bdd4", 0.4]].forEach(function(m, k){
      ctx.fillStyle = m[1]; ctx.beginPath(); ctx.moveTo(0, yG);
      for (var x = 0; x <= W + 40; x += 40){ var h = (Math.sin(x * 0.011 + m[2] * 7) * 0.5 + Math.sin(x * 0.023 + k) * 0.3 + 0.8) * yG * (0.28 - k * 0.09); ctx.lineTo(x, yG * m[0] + yG * 0.18 - h * 0.7 + k * 12); }
      ctx.lineTo(W, yG); ctx.closePath(); ctx.fill();
    });
    /* sapins */
    T.trees.forEach(function(t){
      var x = t.x * W, s = t.s * Math.max(16, yG * 0.09), y = yG + 2;
      ctx.fillStyle = "#5b4a3a"; ctx.fillRect(x - s * 0.08, y - s * 0.35, s * 0.16, s * 0.35);
      for (var j = 0; j < 3; j++){ var yy = y - s * 0.3 - j * s * 0.38, w = s * (0.62 - j * 0.15);
        ctx.fillStyle = "#3f6f5a"; ctx.beginPath(); ctx.moveTo(x - w, yy); ctx.lineTo(x, yy - s * 0.62); ctx.lineTo(x + w, yy); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.beginPath(); ctx.moveTo(x - w * 0.45, yy - s * 0.33); ctx.lineTo(x, yy - s * 0.62); ctx.lineTo(x + w * 0.45, yy - s * 0.33); ctx.closePath(); ctx.fill(); }
    });
  };
  T.snowGround = function(c, yG){
    var ctx = c.ctx; ctx.fillStyle = lin(ctx, 0, yG, 0, c.H, [[0, "#ffffff"], [1, "#dbe6f2"]]); ctx.fillRect(0, yG, c.W, c.H - yG);
    ctx.fillStyle = "rgba(120,150,190,.25)"; ctx.fillRect(0, yG, c.W, 1.5);
  };
  T.snowfall = function(c, tt){
    var ctx = c.ctx; ctx.save(); ctx.fillStyle = "rgba(255,255,255,.9)";
    T.flakes.forEach(function(f){ var y = ((f.y + tt * f.v) % 1) * c.H, x = (f.x * c.W + Math.sin(tt * 0.8 + f.p) * 8 + c.W) % c.W; ctx.beginPath(); ctx.arc(x, y, f.r, 0, 6.2832); ctx.fill(); });
    ctx.restore();
  };
  /* marche de pierre enneigée : de yTop à yBot */
  T.step = function(c, x, w, yTop, yBot, hot){
    var ctx = c.ctx; if (Math.abs(yBot - yTop) < 0.5) yBot = yTop + 0.5;
    var a = Math.min(yTop, yBot), b = Math.max(yTop, yBot);
    ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, hot ? "#a6b6cf" : "#9aa7b8"], [1, hot ? "#8394b0" : "#7d8a9c"]]); ctx.fillRect(x, a, w, b - a);
    ctx.strokeStyle = "rgba(15,27,45,.25)"; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, a + 0.5, w - 1, b - a - 1);
    /* joints de pierre */
    ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.beginPath();
    for (var yy = a + 14; yy < b - 4; yy += 14){ ctx.moveTo(x + 2, yy); ctx.lineTo(x + w - 2, yy); }
    ctx.stroke();
    /* neige sur la marche */
    ctx.fillStyle = "#ffffff"; SFA.draw.rrect(c, x - 1, yTop - 4, w + 2, 6, 3); ctx.fill();
    ctx.fillStyle = "rgba(160,185,215,.45)"; ctx.fillRect(x, yTop + 2, w, 1.5);
  };
  /* enfant en anorak : (x, y) = pieds, h = taille en px, ph = phase de pas, jump = 0..1 */
  T.kid = function(c, x, y, h, ph, up){
    var ctx = c.ctx, u = h / 100; ctx.save(); ctx.translate(x, y); ctx.lineCap = "round"; ctx.lineJoin = "round";
    var s = Math.sin(ph);
    /* jambes */
    ctx.strokeStyle = "#1f3a68"; ctx.lineWidth = 11 * u;
    ctx.beginPath(); ctx.moveTo(-4 * u, -40 * u); ctx.lineTo((-4 - 9 * s) * u, (-4 - (up ? 8 : 0) * Math.max(0, s)) * u); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4 * u, -40 * u); ctx.lineTo((4 + 9 * s) * u, (-4 - (up ? 8 : 0) * Math.max(0, -s)) * u); ctx.stroke();
    ctx.fillStyle = "#3b2a1c";
    [[-4 - 9 * s, -(up ? 8 : 0) * Math.max(0, s)], [4 + 9 * s, -(up ? 8 : 0) * Math.max(0, -s)]].forEach(function(f){ ctx.beginPath(); ctx.ellipse((f[0] + 3) * u, (f[1] - 2) * u, 8 * u, 5 * u, 0, 0, 6.2832); ctx.fill(); });
    /* anorak */
    ctx.fillStyle = lin(ctx, -16 * u, 0, 16 * u, 0, [[0, "#e0662a"], [1, "#b8461a"]]); SFA.draw.rrect(c, -16 * u, -80 * u, 32 * u, 44 * u, 12 * u); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = 1.5 * u; ctx.beginPath(); ctx.moveTo(0, -76 * u); ctx.lineTo(0, -38 * u); ctx.stroke();
    /* bras */
    ctx.strokeStyle = "#c9531f"; ctx.lineWidth = 9 * u;
    ctx.beginPath(); ctx.moveTo(-12 * u, -72 * u); ctx.lineTo((-17 + 8 * s) * u, -48 * u); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12 * u, -72 * u); ctx.lineTo((17 - 8 * s) * u, -48 * u); ctx.stroke();
    ctx.fillStyle = "#24775a"; [[-17 + 8 * s], [17 - 8 * s]].forEach(function(m){ ctx.beginPath(); ctx.arc(m[0] * u, -46 * u, 4.5 * u, 0, 6.2832); ctx.fill(); });
    /* écharpe */
    ctx.fillStyle = "#24775a"; SFA.draw.rrect(c, -12 * u, -84 * u, 24 * u, 8 * u, 4 * u); ctx.fill(); ctx.fillRect(6 * u, -80 * u, 6 * u, 16 * u);
    /* tête et bonnet */
    ctx.fillStyle = "#f2cfa8"; ctx.beginPath(); ctx.arc(0, -95 * u, 11 * u, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "#e8807a"; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(6 * u, -92 * u, 3 * u, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1;
    ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(5 * u, -97 * u, 1.4 * u, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "#1f4b9e"; ctx.beginPath(); ctx.arc(0, -98 * u, 11.5 * u, Math.PI, 0); ctx.fill(); ctx.fillRect(-12 * u, -100 * u, 24 * u, 5 * u);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(-12.5 * u, -99 * u, 25 * u, 4 * u); ctx.beginPath(); ctx.arc(0, -111 * u, 4.5 * u, 0, 6.2832); ctx.fill();
    ctx.restore();
  };
  /* boule de neige : centre (x, y), rayon r, rotation a */
  T.ball = function(c, x, y, r, a){
    var ctx = c.ctx; if (r < 0.6) r = 0.6; ctx.save();
    ctx.fillStyle = "rgba(80,110,150,.25)"; ctx.beginPath(); ctx.ellipse(x + r * 0.15, y + r * 0.98, r * 1.05, Math.max(1.5, r * 0.16), 0, 0, 6.2832); ctx.fill();
    var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.08, x, y, r * 1.02);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.6, "#eef3fa"); g.addColorStop(1, "#b7c8de");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    if (r > 6){
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip();
      T.lumps.forEach(function(l){ var q = l.a + a, px = x + Math.cos(q) * l.d * r, py = y + Math.sin(q) * l.d * r;
        ctx.fillStyle = "rgba(150,175,205,.35)"; ctx.beginPath(); ctx.ellipse(px, py, l.s * r, l.s * r * 0.7, q, 0, 6.2832); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.beginPath(); ctx.ellipse(px - l.s * r * 0.3, py - l.s * r * 0.3, l.s * r * 0.5, l.s * r * 0.35, q, 0, 6.2832); ctx.fill(); });
      /* brindille prise dans la neige */
      var bq = a + 2.2; ctx.strokeStyle = "#6b4f36"; ctx.lineWidth = Math.max(1, r * 0.04); ctx.beginPath(); ctx.moveTo(x + Math.cos(bq) * r * 0.55, y + Math.sin(bq) * r * 0.55); ctx.lineTo(x + Math.cos(bq + 0.25) * r * 0.85, y + Math.sin(bq + 0.25) * r * 0.85); ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = "rgba(90,120,160,.5)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke();
    ctx.restore();
  };
  return T;
})();
/*@@E:m5-c02-escalier-boule*/
function money(x){ return F(Math.round(x * 100) / 100, 2).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }

/* 1. Escalier et boule de neige */
/* <v8 m5-c02-escalier-boule> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un escalier enneigé (on ajoute r) et une boule de neige qui roule (on multiplie par q), à la même échelle */
var Q = D.Q, H = 620, BL = "#1a5fa8", OR = "#c2560a";
SFA.sim({
  id:"m5-c02-escalier-boule", ch:"c02", tag:"Classique",
  titre:"L'escalier et la boule de neige",
  resume:"Ajouter 2 à chaque marche ou multiplier par 1,2 à chaque tour : l'escalier mène longtemps, puis la boule de neige passe devant.",
  but:"Attrape la boule (ou le marcheur) et fais avancer les deux suites en même temps. Change u₀, la raison r de l'escalier, la raison q de la boule et le dernier rang N. Glisse la maquette pour la tourner. Sur le graphique, glisse le premier point pour changer u₀.",
  aRetenir:"Arithmétique : uₙ = u₀ + n·r, somme de u₀ à u_N = (N + 1)(u₀ + u_N)/2. Géométrique : uₙ = u₀·qⁿ, somme = u₀(q^(N+1) − 1)/(q − 1) si q ≠ 1. Avec q > 1 et u₀ > 0, la suite géométrique finit toujours par dépasser la suite arithmétique.",
  piege:"De u₀ à u_N il y a N + 1 termes mais seulement N raisons. « Augmente de 5 % » signifie q = 1,05, pas q = 5.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = "", orb = Q.orbite(c);
    var type = k.seg("Suite", [["A", "Arithmétique"], ["G", "Géométrique"], ["B", "Les deux"]], "B", stop);
    var u0 = k.slider("u₀", 1, 10, 1, 3, "", stop), r = k.slider("r (raison de l'escalier)", -3, 5, 0.5, 2, "", stop), q = k.slider("q (raison de la boule)", 0.5, 1.8, 0.05, 1.2, "", stop), N = k.slider("N (dernier rang)", 3, 15, 1, 10, "", function(){ stop(); cible = N.value; });
    var prog = 0, cible = 10, Nf = 10;
    k.button("Recommencer à n = 0", function(){ stop(); prog = 0; cible = N.value; }, true);
    var demo = D.demo(k, function(){ type.set("B"); u0.set(3); r.set(2); q.set(1.2); orb.remet(); drive(0); });
    var ro = k.readouts(["Escalier, rang atteint", "Somme de ses termes", "Boule, rang atteint", "Somme de ses termes "]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); cible = N.value; } }
    function lin(t, L){ var i, v = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) v = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return v; }
    function drive(t){ prog = lin(t, [[0.5, 0], [9, 10], [14.4, 10], [16.7, 13], [20, 13], [21.8, 15]]); Nf = D.lerp(10, 15, D.ease(D.u(t, 12.8, 14.2))); var n = t < 12.8 ? 10 : 15; if (N.value !== n) N.set(n); }
    var TI = [[0, [["+ 2", BL], [" ou "], ["× 1,2", OR], [" : qui gagne ?"]]],
      [3.2, [["L'escalier : "], ["+ 2 par marche", BL]], ["3, puis 5, puis 7… c'est une suite arithmétique", "3, 5, 7… suite arithmétique"]],
      [6.3, [["La boule : "], ["× 1,2 par tour", OR]], ["3, puis 3,6, puis 4,32… c'est une suite géométrique", "3 ; 3,6 ; 4,32… suite géométrique"]],
      [9.3, [["10 marches : "], ["23", BL], [" contre "], ["18,6", OR]], "l'escalier est plus haut que la boule"],
      [12.8, "Et si on continue ?"],
      [16.8, [["13 marches : "], ["la boule passe", OR]], "32,1 pour la boule, 29 pour l'escalier"],
      [20, [["Multiplier", OR], [" finit par gagner"]], ["+ 2 reste + 2, mais × 1,2 ajoute de plus en plus", "× 1,2 ajoute de plus en plus"]]];
    function ua(n){ return u0.value + n * r.value; } function ug(n){ return u0.value * Math.pow(q.value, n); }
    function sa(n){ return (n + 1) * (u0.value + ua(n)) / 2; } function sg(n){ return Math.abs(q.value - 1) < 1e-9 ? (n + 1) * u0.value : u0.value * (Math.pow(q.value, n + 1) - 1) / (q.value - 1); }
    function ct(v){ return D.nz(v, Math.abs(v) >= 1000 ? 0 : Math.abs(v) >= 9.95 ? 1 : pt(v)); } function pt(v){ return Math.abs(v) > 1e-9 && Math.abs(v) < 0.05 ? 4 : 2; } function ind(n){ return String(n).split("").map(function(d){ return "₀₁₂₃₄₅₆₇₈₉"[+d]; }).join(""); }
    /* ---- gestes : boule, marcheur, graphique ; ailleurs, on tourne la maquette ---- */
    function pres(p){ var A = G.A; if (A && p.y > 412){ if (type.value !== "X" && Math.hypot(p.x - A.X(0), p.y - A.Y(u0.value)) < 20) return "u0"; return p.x > A.L - 12 && p.x < A.R + 12 && p.y > A.T - 12 ? "g" : ""; } if (G.b && Math.hypot(p.x - G.b[0], p.y - G.b[1]) < Math.max(22, G.b[2] + 6)) return "l"; if (G.m && Math.hypot(p.x - G.m[0], p.y - G.m[1]) < 24) return "l"; return ""; }
    c.pointer(function(ty, z){ var p = V.pt(z), h = drag || pres(p); if (orb.geste(ty, p, h || p.y > 412)) return; if (ty === "move"){ c.cv.style.cursor = h ? "grab" : p.y < 412 ? "grab" : "default"; return; }
      if (ty === "down" && h){ stop(); drag = h; } if (drag && (ty === "down" || ty === "drag")){ var A = G.A, n = N.value, P = G.voie, d;
        if (drag === "u0") u0.set(D.clamp(Math.round(A.iy(p.y)), 1, 10)); else if (drag === "g") prog = cible = D.clamp(Math.round(A.ix(p.x)), 0, n); else if (ty === "drag"){ d = [P[1][0] - P[0][0], P[1][1] - P[0][1]]; prog = cible = D.clamp(((p.x - P[0][0]) * d[0] + (p.y - P[0][1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]) * n, 0, n); } }
      if (ty === "up"){ if (drag === "l") cible = Math.round(prog); drag = ""; } });
    /* ---- objets ---- */
    function sapin(x, Y, a, b, z, h){ var n = Y.n ? ["#3d8a68", "#2a6b50", "#1a4636"] : ["#5fba87", "#379663", "#1f6a47"]; Y.disque(x, a + 0.03, b + 0.03, z, h * 0.26, "#4a6a94", 0.22); Y.tige(x, [a, b, z], [a, b, z + h * 0.25], h * 0.08, Y.n ? "#5a4230" : "#8a5f3b"); [[0.16, 0.6, 0.27], [0.4, 0.82, 0.21], [0.62, 1, 0.14]].forEach(function(e){ var p = Y.I(a, b, z + e[0] * h), t = Y.I(a, b, z + e[1] * h), rx = e[2] * h * Y.rx, ry = e[2] * h * Y.ry; x.beginPath(); x.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); x.lineTo(t[0], t[1]); x.closePath(); x.fillStyle = D.lin(x, p[0] - rx, 0, p[0] + rx, 0, [[0, n[0]], [0.45, n[1]], [1, n[2]]]); x.fill(); x.beginPath(); x.moveTo(t[0], t[1]); x.lineTo(t[0] - rx * 0.46, t[1] + (p[1] - t[1]) * 0.46); x.quadraticCurveTo(t[0], t[1] + (p[1] - t[1]) * 0.30, t[0] + rx * 0.46, t[1] + (p[1] - t[1]) * 0.46); x.closePath(); x.fillStyle = Y.n ? "#b9cbe4" : "#ffffff"; x.fill(); }); }
    function marcheur(x, Y, a, b, z, h, ph){ var p = Y.I(a, b, z), s = h * Y.vz, w = Math.sin(ph), J = Y.n ? "#9db7dc" : "#22344f"; x.save(); x.translate(p[0], p[1]); x.lineCap = "round"; x.lineWidth = s * 0.115; x.strokeStyle = J; x.beginPath(); x.moveTo(-s * 0.05, -s * 0.44); x.lineTo(-s * (0.05 + 0.13 * w), -s * 0.05); x.moveTo(s * 0.05, -s * 0.44); x.lineTo(s * (0.05 + 0.13 * w), -s * 0.05); x.stroke(); D.rr(x, -s * 0.145, -s * 0.82, s * 0.29, s * 0.44, s * 0.11); x.fillStyle = D.lin(x, -s * 0.15, 0, s * 0.15, 0, [[0, "#3f86d6"], [1, "#1a5fa8"]]); x.fill(); x.strokeStyle = Y.n ? "#cfe0f6" : "#ffffff"; x.lineWidth = 1; x.stroke(); x.strokeStyle = "#174f8c"; x.lineWidth = s * 0.085; x.beginPath(); x.moveTo(-s * 0.15, -s * 0.74); x.lineTo(-s * (0.19 - 0.08 * w), -s * 0.48); x.moveTo(s * 0.15, -s * 0.74); x.lineTo(s * (0.19 - 0.08 * w), -s * 0.48); x.stroke(); D.disc(x, 0, -s * 0.94, s * 0.125, "#e6ba94"); x.fillStyle = "#22344f"; x.beginPath(); x.arc(0, -s * 0.955, s * 0.132, Math.PI, 0); x.closePath(); x.fill(); x.restore(); }
    /* boule : taches posées sur la sphère, qui tournent avec elle */
    var TA = []; (function(){ var s = 7, i, rn = function(){ s = s * 16807 % 2147483647; return s / 2147483647; }; for (i = 0; i < 26; i++){ var z = 2 * rn() - 1, f = rn() * 6.2832, e = Math.sqrt(1 - z * z); TA.push([z, e * Math.cos(f), e * Math.sin(f), 0.09 + 0.10 * rn()]); } })();
    function boule(x, Y, a, b, z, R, ang){ var o = Y.orb || {a:0, e:0}, al = Math.PI / 4 + o.a, ep = 0.6154797 + o.e, p = Y.I(a, b, z), n = Y.n, cy = p[1] - R, ca = Math.cos(ang), si = Math.sin(ang); Y.disque(x, a + R / Y.rx * 0.35, b + R / Y.rx * 0.1, z, R / Y.rx * 0.95, n ? "#04101f" : "#4a6a94", 0.30);
      x.save(); x.beginPath(); x.arc(p[0], cy, R, 0, 6.2832); x.fillStyle = D.rad(x, p[0] - R * 0.36, cy - R * 0.42, R * 0.05, R * 1.25, n ? [[0, "#eaf2ff"], [0.55, "#b4c6e0"], [1, "#6f87ab"]] : [[0, "#ffffff"], [0.5, "#f0f5fb"], [0.82, "#cbd9ea"], [1, "#a4b9d3"]]); x.fill(); x.clip();
      if (R > 7) TA.forEach(function(t){ var A = t[0], B = t[1] * ca - t[2] * si, C = t[1] * si + t[2] * ca, h = A * Math.sin(al) + B * Math.cos(al), d = h * Math.cos(ep) + C * Math.sin(ep); if (d < 0.05) return; var X = A * Math.cos(al) - B * Math.sin(al), Z = h * Math.sin(ep) - C * Math.cos(ep); x.save(); x.globalAlpha = 0.34 * Math.min(1, d * 2); x.translate(p[0] + X * R, cy + Z * R); x.rotate(Math.atan2(Z, X)); x.beginPath(); x.ellipse(0, 0, Math.max(0.5, t[3] * R * d), t[3] * R, 0, 0, 6.2832); x.fillStyle = n ? "#7e96ba" : "#a9bfda"; x.fill(); x.restore(); });
      x.restore(); x.strokeStyle = n ? "#dce8fa" : "#7f9abd"; x.lineWidth = 1.2; x.beginPath(); x.arc(p[0], cy, R, 0, 6.2832); x.stroke(); }
    var FL = []; (function(){ var s = 11, i, rn = function(){ s = s * 16807 % 2147483647; return s / 2147483647; }; for (i = 0; i < 34; i++) FL.push([rn(), rn(), 1 + rn() * 1.3, 0.035 + 0.04 * rn(), rn() * 6.28]); })();
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), ty = type.value, sA = ty !== "G", sG = ty !== "A", n = Nf, pr = Math.min(prog, n), ni = Math.floor(pr + 1e-6), fr = pr - ni, i, hi = 0, lo = 0;
      if (fr < 1e-3) fr = 0; if (sA){ hi = Math.max(hi, ua(0), ua(n)); lo = Math.min(lo, ua(n)); } if (sG) hi = Math.max(hi, ug(0), ug(n));
      var A1 = ua(ni), G1 = ug(pr), Gi = ug(ni);
      Q.fond(ctx, c.W, c.H);
      D.raw(ctx, function(){ FL.forEach(function(f){ var y = ((f[1] + T0 * f[3]) % 1) * 400, x = (f[0] * W + Math.sin(T0 * 0.8 + f[4]) * 9 + W) % W; ctx.globalAlpha = 0.85 * Math.min(1, y / 90); D.disc(ctx, x, Math.max(2, y), f[2], "#ffffff"); }); ctx.globalAlpha = 1; });
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else titre(ctx, W, ni, sA, sG);
      var SS = Math.min(W / 3.78, 106), CX = W * 0.5 + 0.08 * SS, CY = 282, PX = [[-0.86, 1.36, -0.15], [-0.86, -1.36, 0], [0.64, 1.36, -0.15], [0.64, -1.36, 0], [-0.4, -0.9, 0.95], [0.35, -1.25, 1.2]], Y = Q.cadre(SS, CX, CY, dk, orb, PX, W, 108, 410), s = 0.86 / (hi - lo), Z0 = -lo * s, w = 2.46 / (n + 1), b0 = 1.22, LA = -0.37, L = [];
      var rb = function(v){ return v * s / 2 * Y.vz / Y.rx; }, bs = b0 - 0.04 - rb(ug(0)), be = b0 - 2.46 + rb(ug(n)), bb = D.lerp(bs, be, n ? pr / n : 0);
      Q.scene(ctx, function(){
        Y.socle(ctx, -0.86, 0.64, -1.36, 1.36, {sol:dk ? "#8fa9cf" : "#f3f7fc", ep:0.15}); var ne = dk ? "#4b5f80" : "#fbfdff";
        if (Z0 > 0.01) Y.boite(ctx, -0.86, -1.36, 0, 1.0, 2.72, Z0, [dk ? "#4b5f80" : "#f7fafd", dk ? "#33476a" : "#c9d7e8", dk ? "#2b3d5d" : "#b4c6dc"]);
        /* trace laissée par la boule : elle s'élargit avec elle */
        if (sG){ var T1 = [], T2 = []; for (i = 0; i <= 24; i++){ var m = pr * i / 24, v = Math.sqrt(rb(ug(m))) * 0.20, y = D.lerp(bs, be, n ? m / n : 0); T1.push([LA - v, y, Z0]); T2.unshift([LA + v, y, Z0]); } if (pr > 0.02) Y.poly(ctx, T1.concat(T2), dk ? "#3a4d6e" : "#d3e0ef"); }
        [[-0.72, 1.12, 0.30], [-0.70, 0.74, 0.38], [-0.74, 0.36, 0.27]].forEach(function(a){ L.push([a[0], a[1], function(){ sapin(ctx, Y, a[0], a[1], Z0, a[2]); }]); });
        if (sA) for (i = 0; i <= Math.ceil(n - 1e-6); i++) (function(i){ var bA = b0 - i * w, B = Math.min(w, bA - (b0 - 2.46)), z = Math.max(0.006, Z0 + ua(i) * s), ok = i <= ni; if (B < 0.004) return; L.push([0.35, bA - B / 2, function(){ var f = ok ? (dk ? ["#3f6fae", "#335c94"] : ["#3f7fca", "#2b66ab"]) : dk ? ["#3b4f70", "#31435f"] : ["#b3c6dd", "#9bb2cd"]; Y.boite(ctx, 0.18, bA - B, 0, 0.34, B, z, [ne, f[0], f[1]]); Y.boite(ctx, 0.172, bA - B, z, 0.356, B, 0.017, [dk ? "#c3d3ea" : "#ffffff", dk ? "#a8bcda" : "#e9f0f8", dk ? "#94aacb" : "#dbe6f2"]);
            if (B * Y.S > 19 && z * Y.S > 21 && ok && M_W(ctx, D.nz(ua(i), 1)) < B * Y.S - 3 && Y.orb && Math.abs(Y.orb.a) < 0.3) Y.plan(ctx, [0.52, bA, z], [0, -1 / Y.S, 0], [0, 0, -1 / Y.S], function(x){ x.font = D.font(12.6, 800); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#ffffff"; x.fillText(D.nz(ua(i), 1), B * Y.S / 2, 12); }); }]); })(i);
        /* marcheur : un pas par marche */
        if (sA){ var e = D.ease(fr), za = Z0 + ua(ni) * s, zb = Z0 + ua(Math.min(ni + 1, Math.ceil(n))) * s, zz = D.lerp(za, zb, e) + 0.017 + Math.sin(Math.PI * e) * (0.05 + Math.max(0, zb - za) * 0.5), bm = b0 - (ni + 0.5 + e) * w; L.push([0.37, bm + w * 0.52, function(){ marcheur(ctx, Y, 0.35, bm, zz, 0.25, fr ? e * Math.PI : 0); }]); var pm = Y.I(0.35, bm, zz); G.m = [pm[0], pm[1] - 0.13 * Y.vz]; G.mt = [pm[0], pm[1] - 0.27 * Y.vz]; } else G.m = null;
        if (sG){ var R = Math.max(1.5, G1 * s / 2 * Y.vz), lq = Math.log(q.value), vr = n ? (bs - be) / n : 0, an = vr / rb(u0.value) * (Math.abs(lq) < 1e-6 ? pr : (1 - Math.pow(q.value, -pr)) / lq); L.push([LA, bb, function(){ boule(ctx, Y, LA, bb, Z0, R, an); }]); var pb = Y.I(LA, bb, Z0); G.b = [pb[0], pb[1] - R, R]; } else G.b = null;
        Y.trie(ctx, L); G.voie = sG ? [Y.I(LA, bs, Z0), Y.I(LA, be, Z0)] : [Y.I(0.35, b0 - w / 2, 0), Y.I(0.35, b0 - 2.46 + w / 2, 0)];
        /* diamètre de la boule : cote verticale */
        if (sG && G.b[2] > 5){ var xc = G.b[0] - G.b[2] - 7, yb = G.b[1] + G.b[2], yh = G.b[1] - G.b[2], co = dk ? "#ffa25c" : OR; D.line(ctx, [[xc, yb], [xc, yh]], co, 2); D.line(ctx, [[xc - 4, yb], [xc + 4, yb]], co, 2); D.line(ctx, [[xc - 4, yh], [xc + 4, yh]], co, 2); }
      });
      if (!on && !drag){ if (sG) D.appel(ctx, G.b[0], G.b[1], Math.max(10, G.b[2]), OR, T0); else if (sA) D.appel(ctx, G.m[0], G.m[1], 16, BL, T0); }
      if (sG){ var xb = G.b[0] - G.b[2] - 62, yt = Math.max(104, G.b[1] - G.b[2] - 20 - 30 * (1 - D.clamp(pr / 2.5, 0, 1))); Q.tag(ctx, xb, yt, [["boule : " + ct(Gi), OR, 15.5]], G.b[0] - G.b[2] * 0.72, G.b[1] - G.b[2] * 0.72, W); }
      if (sA) Q.tag(ctx, G.mt[0] + 14, Math.max(100, G.mt[1] - 26), [["escalier : " + ct(A1), BL, 15.5]], G.mt[0], G.mt[1], W);
      if (!SFA.studio) orb.conseil(ctx, 96, 398, T0);
      /* carte : les deux suites, point par point */
      var y0 = 418, x0 = 14, pas = D.nice((hi - lo) / 3.2), yt2 = [], v0; Q.carte(ctx, x0, y0, W - 28, H - y0 - 14); for (v0 = Math.ceil(lo / pas - 1e-9) * pas; v0 <= hi * 1.06 + 1e-9; v0 += pas) yt2.push([v0, D.nz(v0, pas < 1 ? 1 : 0)]); var xt = []; for (i = 0; i <= n + 1e-6; i += n > 11 ? 3 : n > 6 ? 2 : 1) xt.push([i, i === 0 && !on && u0.value < (hi - lo) * 0.08 ? null : String(i)]);
      var A = G.A = D.plot(ctx, {L:x0 + 24 + 8 * Math.max.apply(null, yt2.map(function(z){ return z[1].length; })), R:W - 36, T:y0 + 40, B:H - 46, x0:0, x1:n + 0.35, y0:lo, y1:hi * 1.06 || 1, xt:xt, yt:yt2}); D.T(ctx, "rang n", A.R + 6, A.B + 24, {s:13, w:700, c:D.MUT, a:"right"});
      if (lo < 0) D.line(ctx, [[A.L, A.Y(0)], [A.R, A.Y(0)]], D.MUT, 1.3); var xl = x0 + 16; if (sA) xl += D.T(ctx, "escalier : " + (r.value < 0 ? "− " : "+ ") + D.nz(Math.abs(r.value), 1), xl, y0 + 19, {s:14.5, w:800, c:BL, a:"left"}) + 18; if (sG) D.T(ctx, "boule : × " + D.nz(q.value, 2), xl, y0 + 19, {s:14.5, w:800, c:OR, a:"left"});
      [[sA, ua, BL], [sG, ug, OR]].forEach(function(z){ if (!z[0]) return; var P = []; for (i = 0; i <= ni; i++) P.push([A.X(i), A.Y(z[1](i))]); if (P.length > 1) D.line(ctx, P, D.rgba(z[2], 0.4), 1.8); P.forEach(function(p, j){ D.disc(ctx, p[0], p[1], j === ni ? 5.6 : 3.9, z[2]); }); });
      if (!on) D.dot(ctx, A.X(0), A.Y(u0.value), D.GREEN, 7); V.end();
      /* cases et note : toujours au rang atteint */
      var eg = function(v, d){ return Math.abs(v * Math.pow(10, d) - Math.round(v * Math.pow(10, d))) < 1e-6 ? " = " : " ≈ "; }, u = "u" + ind(ni); ro.set(0, sA ? u + " = " + D.nz(A1, 1) : "masqué"); ro.set(1, sA ? D.nz(sa(ni), 1) : "masqué"); ro.set(2, sG ? u + eg(Gi, pt(Gi)) + D.nz(Gi, pt(Gi)) : "masqué"); ro.set(3, sG ? (eg(sg(ni), 2) === " ≈ " ? "≈ " : "") + D.nz(sg(ni), 2) : "masqué"); dire(ni, sA, sG); }
    function M_W(ctx, t){ return D.tw(ctx, t, 12.6, 800); }
    function rangs(){ var m, d = -1; if (q.value <= 1) return -1; for (m = 0; m < 3000; m++) if (!(ug(m) > ua(m) + 1e-9)) d = m; return d + 1; }
    function titre(ctx, W, n, sA, sG){ var a = ua(n), g = ug(n), x = Math.abs(a - g) < 1e-9; if (sA && sG) Q.head(ctx, W, [["Rang " + n + " : "], [ct(a), BL], [" contre "], [ct(g), OR]], x ? "égalité entre l'escalier et la boule" : a > g ? "l'escalier est devant" : "la boule est devant"); else if (sA) Q.head(ctx, W, [["Rang " + n + " : "], [ct(a), BL]], r.value === 0 ? "r = 0 : toutes les marches ont la même hauteur" : r.value > 0 ? "chaque marche ajoute " + D.nz(r.value, 1) : "chaque marche enlève " + D.nz(-r.value, 1)); else Q.head(ctx, W, [["Rang " + n + " : "], [ct(g), OR]], Math.abs(q.value - 1) < 1e-9 ? "q = 1 : la boule garde sa taille" : q.value < 1 ? "q < 1 : la boule fond à chaque tour" : "chaque tour multiplie par " + D.nz(q.value, 2)); }
    function dire(n, sA, sG){ var m = []; if (demo.on){ nt("Les marches et le diamètre de la boule sont dessinés à la même échelle. Bleu : on ajoute 2. Orange : on multiplie par 1,2."); return; }
      if (sA) m.push("Escalier : suite arithmétique, u₀ = " + u0.value + " et r = " + D.nz(r.value, 1) + "."); if (sG) m.push("Boule : suite géométrique, u₀ = " + u0.value + " et q = " + D.nz(q.value, 2) + (q.value < 1 - 1e-9 ? " : elle fond, uₙ tend vers 0." : "."));
      if (sA && sG){ var d = rangs(); m.push(d >= 0 ? "La boule est devant pour de bon à partir du rang " + (d === 0 ? "0" : d) + "." : q.value <= 1 ? "Avec q ≤ 1, la boule ne grossit pas." : ""); } m.push("De u₀ à u" + ind(n) + " : " + (n + 1) + " terme" + (n ? "s." : ".")); nt(m.join(" ")); }
    k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { Nf += (N.value - Nf) * Math.min(1, dt * 7); if (Math.abs(Nf - N.value) < 0.01) Nf = N.value; cible = Math.min(cible, N.value); if (!drag) prog = prog < cible ? Math.min(cible, prog + dt * 1.6) : Math.max(cible, prog - dt * 6); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c02-escalier-boule> */

/* 2. Intérêts simples et composés : deux bocaux de pièces sur une étagère */
var JAR = (function(){
  var T = {};
  function lin(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; }
  T.lin = lin;
  /* pièces empilées dans un bocal : couches [montant, couleur] de bas en haut ; renvoie le haut en px */
  T.coins = function(c, x, w, yB, s, layers){
    var ctx = c.ctx, th = 5, cols = Math.max(2, Math.floor(w / 30)), cw = w / cols, y = yB, acc = 0;
    layers.forEach(function(L){
      var h = L[0] * s, yTop = y - h;
      for (var yy = y; yy > yTop + 0.01; yy -= th){
        var hh = Math.min(th, yy - yTop);
        for (var k = 0; k < cols; k++){
          var cx = x + cw * (k + 0.5) + ((Math.round(yy / th) + k) % 2 ? 1.5 : -1.5);
          ctx.fillStyle = shade(L[1], -0.28); ctx.beginPath(); ctx.ellipse(cx, yy - hh * 0.5, cw * 0.47, 3.2, 0, 0, 6.2832); ctx.fill();
          ctx.fillStyle = L[1]; ctx.beginPath(); ctx.ellipse(cx, yy - hh, cw * 0.47, 3.2, 0, 0, 6.2832); ctx.fill();
        }
      }
      /* reflet du dessus */
      if (h > 1){ for (var k2 = 0; k2 < cols; k2++){ var cx2 = x + cw * (k2 + 0.5); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx2, yTop, cw * 0.32, 1.8, 0, 0, 6.2832); ctx.stroke(); } }
      y = yTop; acc += h;
    });
    return y;
  };
  T.coin = function(c, x, y, r, a){
    var ctx = c.ctx; ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(0.15, Math.abs(Math.cos(a))), 1);
    var g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, "#fff2b3"); g.addColorStop(0.5, "#f0c94a"); g.addColorStop(1, "#b8860b");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#9a6f08"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "#9a6f08"; ctx.font = "800 " + Math.round(r * 1.1) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("€", 0, 0.5);
    ctx.restore();
  };
  /* bocal en verre (devant les pièces : reflets) */
  T.jarBack = function(c, x, yT, w, h){
    var ctx = c.ctx; ctx.save();
    ctx.fillStyle = "rgba(15,27,45,.18)"; ctx.beginPath(); ctx.ellipse(x + w / 2, yT + h + 4, w * 0.55, 7, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "rgba(220,235,248,.35)"; SFA.draw.rrect(c, x, yT, w, h, 16); ctx.fill();
    ctx.restore();
  };
  T.jarFront = function(c, x, yT, w, h, col, title){
    var ctx = c.ctx; ctx.save();
    ctx.strokeStyle = "rgba(120,150,180,.75)"; ctx.lineWidth = 2.2; SFA.draw.rrect(c, x, yT, w, h, 16); ctx.stroke();
    ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, "rgba(255,255,255,.0)"], [0.12, "rgba(255,255,255,.45)"], [0.2, "rgba(255,255,255,.05)"], [0.85, "rgba(255,255,255,.0)"], [0.93, "rgba(255,255,255,.25)"], [1, "rgba(255,255,255,0)"]]);
    SFA.draw.rrect(c, x, yT, w, h, 16); ctx.fill();
    /* couvercle */
    ctx.fillStyle = lin(ctx, 0, yT - 14, 0, yT, [[0, shade(col, 0.15)], [1, shade(col, -0.25)]]); SFA.draw.rrect(c, x - 6, yT - 14, w + 12, 14, 5); ctx.fill();
    ctx.fillStyle = "#13233a"; SFA.draw.rrect(c, x + w / 2 - 16, yT - 10, 32, 4, 2); ctx.fill();   /* fente */
    /* étiquette */
    var lw = Math.min(w - 16, 112), ly = yT + h * 0.1;
    ctx.fillStyle = "rgba(255,253,245,.95)"; SFA.draw.rrect(c, x + w / 2 - lw / 2, ly, lw, 22, 5); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = col; ctx.font = "800 11px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(title, x + w / 2, ly + 11.5);
    ctx.restore();
  };
  function hex(h){ var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [128, 128, 128]; }
  function shade(col, f){ return "rgb(" + hex(col).map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; }
  T.shade = shade;
  /* décor : mur, fenêtre, étagère en bois */
  T.room = function(c, yShelf, tt){
    var ctx = c.ctx, W = c.W, H = c.H;
    ctx.fillStyle = lin(ctx, 0, 0, 0, yShelf, [[0, "#f3ede2"], [1, "#e6dccb"]]); ctx.fillRect(0, 0, W, yShelf);
    ctx.strokeStyle = "rgba(170,150,120,.18)"; ctx.lineWidth = 1; ctx.beginPath(); for (var x = 12; x < W; x += 24){ ctx.moveTo(x, 0); ctx.lineTo(x, yShelf); } ctx.stroke();
    /* fenêtre */
    if (W < 520) { ctx.fillStyle = lin(ctx, 0, yShelf, 0, yShelf + 16, [[0, "#b07a45"], [1, "#7e5330"]]); ctx.fillRect(0, yShelf, W, 16); ctx.fillStyle = lin(ctx, 0, yShelf + 16, 0, H, [[0, "#d9cdb8"], [1, "#cbbda5"]]); ctx.fillRect(0, yShelf + 16, W, H - yShelf - 16); return; }
    var fw = Math.min(140, W * 0.18), fx = W * 0.5 - fw / 2, fy = 10, fh = Math.min(yShelf * 0.3, 78);
    ctx.fillStyle = "#ffffff"; SFA.draw.rrect(c, fx - 6, fy - 6, fw + 12, fh + 12, 6); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, fy, 0, fy + fh, [[0, "#8fc0ec"], [1, "#d6e9f8"]]); ctx.fillRect(fx, fy, fw, fh);
    ctx.fillStyle = "#9fb4c9"; for (var b = 0; b < 6; b++){ var bh = fh * (0.25 + ((b * 37) % 5) * 0.08); ctx.fillRect(fx + b * fw / 6 + 2, fy + fh - bh, fw / 6 - 4, bh); }
    ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(fx + ((tt * 6) % (fw + 40)) - 20, fy + 18, 7, 0, 6.2832); ctx.arc(fx + ((tt * 6) % (fw + 40)) - 10, fy + 15, 9, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.fillRect(fx + fw / 2 - 2, fy, 4, fh); ctx.fillRect(fx, fy + fh / 2 - 2, fw, 4);
    /* étagère */
    ctx.fillStyle = lin(ctx, 0, yShelf, 0, yShelf + 16, [[0, "#b07a45"], [1, "#7e5330"]]); ctx.fillRect(0, yShelf, W, 16);
    ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(0, yShelf, W, 2);
    ctx.fillStyle = lin(ctx, 0, yShelf + 16, 0, H, [[0, "#d9cdb8"], [1, "#cbbda5"]]); ctx.fillRect(0, yShelf + 16, W, H - yShelf - 16);
  };
  return T;
})();
SFA.sim({
  id:"m5-c02-interets", ch:"c02", tag:"Classique",
  titre:"Intérêts simples ou composés ?",
  resume:"Deux bocaux, le même capital : chaque année les pièces tombent, un seul bocal s'emballe.",
  but:"Règle le capital, le taux et la durée, puis fais passer les années : chaque année, les intérêts tombent dans les bocaux (pièces dessinées à la même échelle). Dans le bocal « composé », la couche rouge, ce sont les intérêts des intérêts. Fais en sorte que le capital double : combien d'années en simple ? en composé ?",
  aRetenir:"Simple : Cₙ = C₀(1 + t·n), suite arithmétique. Composé : Cₙ = C₀(1 + t)ⁿ, suite géométrique de raison 1 + t. Le composé gagne parce que les intérêts rapportent eux-mêmes des intérêts.",
  piege:"Un taux de 3 % par an ne donne pas 3 % × 5 = 15 % de gain en 5 ans avec des intérêts composés : 1,03⁵ ≈ 1,1593, soit 15,93 %.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:0.56}), g = k.canvas(0, {ratio:0.36});
    var cap = k.slider("Capital C₀", 100, 5000, 100, 1000, "€", function(){ restart(); });
    var tx = k.slider("Taux annuel t", 1, 10, 0.5, 4, "%", function(){ restart(); });
    var dur = k.slider("Durée n", 0, 40, 1, 20, "ans", function(){ restart(); });
    var st = {y:0, hold:0, tt:0};
    function restart(){ st.y = 0; st.hold = 0; if (!lp.running) lp.play(); }
    var lp = k.loop(function(dt){
      st.tt += dt; var n = dur.value, sp = Math.max(1.6, n / 9);
      if (st.y < n) st.y = Math.min(n, st.y + dt * sp); else { st.hold += dt; if (st.hold > 2.6){ st.y = 0; st.hold = 0; } }
      k.redraw();
    });
    k.button("▶ Faire passer les années", function(){ st.y = 0; st.hold = 0; lp.play(); }, true);
    k.button("❚❚ Pause", function(){ if (lp.running) lp.pause(); else lp.play(); });
    var ro = k.readouts(["Simple Cₙ", "Composé Cₙ", "Écart", "Doublement"]);
    var nt = k.note("", "ok"), axi = null;
    g.pointer(function(t, p){ if ((t === "down" || t === "drag") && axi){ dur.set(Math.round(Math.max(0, Math.min(40, axi.ix(p.x))))); st.y = dur.value; st.hold = 0; k.redraw(); } });
    lp.play();
    function txt(s){ return String(s).replace(/<[^>]+>/g, ""); }
    k.draw(function(){
      var want = c.W < 520 ? 0.9 : 0.56; if (c.ratio !== want){ c.ratio = want; g.ratio = c.W < 520 ? 0.6 : 0.36; c.resize(); g.resize(); return; }
      var C0 = cap.value, t = tx.value / 100, n = dur.value;
      var cs = function(x){ return C0 * (1 + t * x); }, cc = function(x){ return C0 * Math.pow(1 + t, x); };
      var yr = Math.min(n, st.y), yi = Math.floor(yr + 1e-9), fr = yr - yi;
      /* ---------- scène ---------- */
      var W = c.W, H = c.H, ctx = c.ctx, phone = W < 520, yShelf = H - (phone ? 30 : 34);
      c.clear(); JAR.room(c, yShelf, st.tt);
      var jw = Math.min(phone ? W * 0.36 : W * 0.25, 190), jh = yShelf - (phone ? 104 : 96), jT = yShelf - jh;
      var xS = W * (phone ? 0.27 : 0.25) - jw / 2, xC = W * (phone ? 0.73 : 0.75) - jw / 2;
      var inner = jh - 34, sc = inner / Math.max(cc(n), cs(n), C0);
      /* ligne « capital doublé » */
      var y2 = yShelf - 4 - 2 * C0 * sc;
      JAR.jarBack(c, xS, jT, jw, jh); JAR.jarBack(c, xC, jT, jw, jh);
      var GOLD = "#c9951c", INT = "#f0c94a", II = "#e0704a";
      var vS = cs(yi), vC = cc(yi);
      JAR.coins(c, xS + 8, jw - 16, yShelf - 4, sc, [[C0, GOLD], [vS - C0, INT]]);
      JAR.coins(c, xC + 8, jw - 16, yShelf - 4, sc, [[C0, GOLD], [vS - C0, INT], [vC - vS, II]]);
      /* pièces qui tombent pendant l'année en cours */
      if (yi < n && fr > 0){
        [[xS, cs(yi + 1) - vS, vS], [xC, cc(yi + 1) - vC, vC]].forEach(function(q, j){
          var m = Math.max(1, Math.min(5, Math.round(q[1] / (C0 * t) * 2))), topY = yShelf - 4 - q[2] * sc;
          for (var i = 0; i < m; i++){ var f = Math.min(1, Math.max(0, fr * 1.4 - i * 0.12)); if (f <= 0 || f >= 1) continue; var yy = jT - 10 + (topY - jT + 4) * f * f; JAR.coin(c, q[0] + jw / 2 + (i - (m - 1) / 2) * 13, yy, 8, st.tt * 9 + i + j); }
        });
      }
      JAR.jarFront(c, xS, jT, jw, jh, P.acc, phone ? "SIMPLES" : "INTÉRÊTS SIMPLES"); JAR.jarFront(c, xC, jT, jw, jh, P.red, phone ? "COMPOSÉS" : "INTÉRÊTS COMPOSÉS");
      if (y2 > jT + 30){
        S.draw.line(c, 8, y2, W - 8, y2, "rgba(36,119,90,.8)", 1.4, [6, 5]);
        S.draw.text(c, "2 × C₀", W / 2, y2 - 9, {size:10, weight:800, color:P.green, bg:"rgba(255,255,255,.9)"}); if (!phone) S.draw.text(c, money(2 * C0) + " €", W / 2, y2 + 10, {size:10, weight:800, color:P.green, bg:"rgba(255,255,255,.9)"});
      }
      /* montants au-dessus des bocaux */
      [[xS, vS, P.acc, cs(yi + 1) - vS], [xC, vC, P.red, cc(yi + 1) - vC]].forEach(function(q){
        S.draw.text(c, money(q[1]) + " €", q[0] + jw / 2, jT - (phone ? 52 : 42), {size:phone ? 13 : 16, weight:800, color:q[2], bg:"rgba(255,255,255,.95)"});
        if (yi < n) S.draw.text(c, "+ " + money(q[3]) + " € cette année", q[0] + jw / 2, jT - (phone ? 30 : 22), {size:phone ? 9.5 : 10.5, weight:700, color:"#5f6b7a"});
      });
      /* calendrier */
      var cw = 72, cx = W / 2 - cw / 2, cy = jT + jh * 0.42;
      if (phone) S.draw.label(c, "Année " + yi + " sur " + n, W / 2, 14, {color:P.ink, size:12.5});
      else {
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 6; ctx.fillStyle = "#ffffff"; SFA.draw.rrect(c, cx, cy, cw, cw * 0.95, 6); ctx.fill(); ctx.restore();
      ctx.fillStyle = P.red; SFA.draw.rrect(c, cx, cy, cw, 16, 6); ctx.fill(); ctx.fillRect(cx, cy + 8, cw, 8);
      S.draw.text(c, "ANNÉE", cx + cw / 2, cy + 8.5, {size:9, weight:800, color:"#ffffff"});
      S.draw.text(c, String(yi), cx + cw / 2, cy + cw * 0.55, {size:phone ? 22 : 27, weight:800, color:P.ink, mono:true});
      S.draw.text(c, "sur " + n, cx + cw / 2, cy + cw * 0.83, {size:9.5, weight:700, color:"#5f6b7a"});
      }
      /* légende */
      var lg = [[GOLD, "capital C₀"], [INT, "intérêts (même montant chaque année en simple)"], [II, "intérêts des intérêts"]];
      if (phone) lg[1][1] = "intérêts";
      var lx = 10, ly = yShelf + 9 + (phone ? 4 : 6);
      ctx.save(); ctx.font = "700 " + (phone ? 9.5 : 11) + "px Mulish, system-ui, sans-serif"; ctx.textBaseline = "middle"; ctx.textAlign = "left";
      lg.forEach(function(L){ ctx.fillStyle = L[0]; ctx.beginPath(); ctx.ellipse(lx + 6, ly, 6, 3.5, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#3c2a14"; ctx.fillText(L[1], lx + 16, ly); lx += ctx.measureText(L[1]).width + 30; });
      ctx.restore();
      /* ---------- graphique ---------- */
      g.clear();
      var ax = axi = S.draw.axes(g, {x0:0, x1:40, y0:0, y1:Math.max(cs(40), cc(40)) * 1.05, l:58, xl:"années", stepX:5});
      S.draw.fn(g, ax, cs, P.acc, 2.4); S.draw.fn(g, ax, cc, P.red, 2.4);
      S.draw.line(g, ax.L, ax.Y(2 * C0), ax.R, ax.Y(2 * C0), P.green, 1, [4, 4]);
      S.draw.line(g, ax.X(n), ax.B, ax.X(n), ax.Y(cc(n)), P.grey, 1, [3, 3]);
      S.draw.dot(g, ax.X(yi), ax.Y(cs(yi)), 6, P.acc); S.draw.glow(g, ax.X(yi), ax.Y(cc(yi)), 16, P.red, 0.4); S.draw.dot(g, ax.X(yi), ax.Y(cc(yi)), 6.5, P.red);
      S.draw.label(g, "↔ glisse n = " + n, ax.X(n) + 10, ax.B - 14, {color:P.ink, align:ax.X(n) > ax.R - 110 ? "right" : "left", size:11});
      var dS = 1 / t, dC = Math.log(2) / Math.log(1 + t);
      ro.set(0, money(cs(n)) + " €"); ro.set(1, money(cc(n)) + " €"); ro.set(2, money(cc(n) - cs(n)) + " €");
      ro.set(3, F(dS, 1) + " / " + F(dC, 1) + " ans");
      nt.set("Bleu : simple (droite, +" + money(C0 * t) + " € par an). Rouge : composé (×" + F(1 + t, 3) + " par an). Le capital double après " + F(dS, 1) + " ans en simple, après " + F(dC, 1) + " ans en composé." + (n === 0 ? " À n = 0, les deux valent C₀." : ""), "ok");
    });
  }
});

/* 3. Somme de Gauss généralisée */
SFA.sim({
  id:"m5-c02-gauss", ch:"c02", tag:"Preuve visuelle",
  titre:"La somme de Gauss en rectangle",
  resume:"Deux copies de la suite forment un rectangle : S = n(u₁ + uₙ)/2.",
  but:"Choisis u₁, la raison et n : la suite (bleu) et sa copie retournée (orange) forment un rectangle de hauteur constante u₁ + uₙ.",
  aRetenir:"Chaque colonne du rectangle vaut u₁ + uₙ, il y a n colonnes : 2S = n(u₁ + uₙ), donc S = n(u₁ + uₙ)/2. Pour 1 + 2 + … + n, cela donne n(n + 1)/2.",
  piege:"On divise par 2 parce qu'on a compté la somme deux fois. Et n est le nombre de termes, pas le dernier indice si la suite commence à u₀.",
  build:function(k, S){
    var c = k.canvas(420);
    var u1 = k.slider("u₁ (premier terme)", 1, 10, 1, 1, "");
    var r = k.slider("r (raison)", 0, 4, 1, 1, "");
    var n = k.slider("n (nombre de termes)", 2, 12, 1, 8, "");
    var mode = k.seg("Mode", [["L", "Libre"], ["D", "Défi : S = 60"]], "L");
    var ro = k.readouts(["uₙ", "u₁ + uₙ", "Somme S"]);
    var nt = k.note("", "ok");
    var fl = 1, anim = k.loop(function(dt){ fl += dt * 0.7; if (fl >= 1){ fl = 1; anim.pause(); } k.redraw(); });
    k.button("▶ Retourner la copie", function(){ fl = 0; anim.play(); }, true);
    c.pointer(function(t, q){ if (t === "up") return; var Lm = 40, w = (c.W - Lm - 16) / n.value; n.set(Math.max(2, Math.min(12, Math.floor((q.x - Lm) / w) + 1))); k.redraw(); });
    k.draw(function(){
      c.clear(); var N = n.value, a = u1.value, d = r.value, un = a + (N - 1) * d, h = a + un;
      var ctx = c.ctx, L = 40, Rr = 16, T = 34, B = 30, w = (c.W - L - Rr) / N, hm = fl < 1 ? Math.max(h, 2 * Math.max(a, un)) : h, sc = (c.H - T - B) / hm, i;
      for (i = 1; i <= N; i++){
        var v = a + (i - 1) * d, x = L + (i - 1) * w, y0 = c.H - B, o = (1 - fl) * v + fl * (h - v);
        ctx.fillStyle = "rgba(30,63,143,.85)"; ctx.fillRect(x + 1, y0 - v * sc, w - 2, v * sc);
        ctx.fillStyle = "rgba(180,83,9,.8)"; ctx.fillRect(x + 1, y0 - v * sc - o * sc, w - 2, o * sc);
        if (w > 18){ S.draw.text(c, F(v, 0), x + w/2, y0 - v * sc/2, {color:"#fff", size:12}); if (o * sc > 14) S.draw.text(c, F(o, 0), x + w/2, y0 - v * sc - o * sc/2, {color:"#fff", size:12}); }
        S.draw.text(c, String(i), x + w/2, y0 + 14, {size:12, color:P.grey});
      }
      if (fl >= 1){ ctx.save(); ctx.strokeStyle = P.ink; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5; ctx.strokeRect(L + 0.5, c.H - B - h * sc, c.W - L - Rr, h * sc); ctx.restore(); }
      S.draw.text(c, fl < 1 ? "la copie orange se retourne…" : "u₁ + uₙ = " + F(h, 0) + " par colonne · touche pour changer n", L, 14, {align:"left", size:12, color:P.amber});
      ro.set(0, F(un, 0)); ro.set(1, F(h, 0)); ro.set(2, F(N * h / 2, 1));
      var s = 0; for (i = 1; i <= N; i++) s += a + (i - 1) * d;
      if (mode.value === "D"){ var ok60 = Math.abs(N * h / 2 - 60) < 1e-9; nt.set(ok60 ? "<b>Bravo : S = " + F(N, 0) + " × " + F(h, 0) + " / 2 = 60.</b> Il y a plusieurs solutions : en trouves-tu une autre ?" : "Défi : règle u₁, r et n pour que la somme vale exactement 60. Pour l'instant S = " + F(N * h / 2, 1) + ".", ok60 ? "ok" : "warn"); return; }
      nt.set("Rectangle : " + N + " × " + F(h, 0) + " = " + F(N * h, 0) + " cases, soit deux fois la somme. S = " + F(N * h, 0) + " / 2 = " + F(N * h / 2, 1) + ". Vérification en additionnant terme à terme : " + F(s, 0) + ".", "ok");
    });
  }
});

/* 4. Crédit et amortissement */
/* <v8 m5-c02-credit> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une maison achetée à crédit. Chaque mensualité est une pile de pièces de hauteur constante : le rouge part à la banque (intérêts), le vert rembourse ; la maison se colore à mesure que la dette fond, et le partage de chaque mois se trace dessous */
var e0 = function(v){ return D.fx(v, 0) + " €"; }, e2 = function(v){ return D.fx(v, 2) + " €"; }, GOLD = "#e0a83a", ROUGE = "#cf4a3c", VERT = "#1f9a73", NP = 16;
/* tableau d'amortissement : mensualité M, intérêts I[m], dette d[m] après m paiements, cumul des intérêts c[m] */
function amort(K, tx, n){ var N = 12 * n, i = tx / 1200, M = i ? K * i / (1 - Math.pow(1 + i, -N)) : K / N, d = [K], I = [0], c = [0], m; for (m = 1; m <= N; m++){ I[m] = d[m - 1] * i; d[m] = Math.max(0, d[m - 1] + I[m] - M); if (d[m] < 1e-5) d[m] = 0; c[m] = c[m - 1] + I[m]; } return {K: K, tx: tx, n: n, N: N, i: i, M: M, d: d, I: I, c: c}; }
SFA.sim({
  id: "m5-c02-credit", ch: "c02", tag: "Finance",
  titre: "Rembourser un crédit : où vont les paiements ?",
  resume: "200 000 € à 3 % sur 20 ans : chaque mois 1 109,20 €, dont 500 € d'intérêts le premier mois. Puis la part d'intérêts fond.",
  but: "Fais glisser le point du graphique, ou paie mois après mois : la pile de pièces garde la même hauteur, mais sa part rouge (intérêts) diminue et la maison se colore. Change ensuite la durée : que deviennent la mensualité et le coût total ?",
  aRetenir: "Avec une mensualité constante M et un taux mensuel i (taux annuel ÷ 12), la dette suit Dₖ = (1 + i) × Dₖ₋₁ − M. Les intérêts se calculent sur ce qui reste dû : ils diminuent, donc la part de capital augmente. M = K × i / (1 − (1 + i)⁻ᴺ) pour N mensualités.",
  piege: "Payer la moitié du temps ne rembourse pas la moitié de la dette : à 3 % sur 20 ans, il reste encore 57 % à payer après 10 ans. Et un crédit plus long a une mensualité plus faible, mais un coût total plus élevé.",
  build: function(k, S){
    var VH = 600, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 22.6;
    var st = {k: 0, T: 0, wake: 5, drag: false, pose: 1, col: 1, fr: 0, fg: 0, re: 1, pay: 9}, A = null, key = "";
    var sK = k.slider("Capital emprunté", 50000, 400000, 10000, 200000, "€", stop), sT = k.slider("Taux annuel", 0, 8, 0.1, 3, "%", stop), sN = k.slider("Durée", 5, 30, 1, 20, "ans", function(){ stop(); lire(); st.k = Math.min(st.k, A.N); sM.set(st.k); });
    var sM = k.slider("Mensualité n°", 1, 360, 1, 1, "", function(v){ stop(); lire(); st.k = Math.min(v, A.N); sM.set(st.k); });
    k.button("Payer la mensualité suivante", function(){ stop(); lire(); if (st.k < A.N){ st.k += 1; sM.set(st.k); st.pay = 0; } }, true);
    var demo = D.demo(k, function(){ sK.set(200000); sT.set(3); sN.set(20); drive(0); }), ro = k.readouts(["Mensualité", "Dont intérêts", "Dont capital", "Dette restante", "Intérêts au total"]), nt = D.note(k);
    function lire(){ var q = [sK.value, sT.value, sN.value].join(); if (q !== key){ key = q; A = amort(sK.value, sT.value, sN.value); } return A; }
    function stop(){ if (demo.on){ lire(); st.k = Math.max(1, Math.min(A.N, Math.round(st.k))); sM.set(st.k); st.pose = st.col = st.re = 1; st.fr = st.fg = 0; st.pay = 9; } demo.stop(); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ lire(); st.pose = D.u(t, 0.1, 1.4); st.col = D.ease(D.u(t, 2.6, 3.1)); st.fr = t < 7 ? D.u(t, 3.2, 4.7) : 0; st.fg = t < 7 ? D.u(t, 4.9, 6.6) : 0; st.re = t < 7 ? 1 : D.ease(D.u(t, 7, 7.4));
      st.k = t < 7.4 ? D.u(t, 5, 6.5) : Math.round(t < 13 ? Math.max(1, 120 * D.ease(D.u(t, 7.4, 11.4))) : 120 + 120 * D.ease(D.u(t, 14.6, 18))); st.pay = 9; sM.set(Math.max(1, Math.round(st.k))); }
    function titre(t){ return D.titre(t, [[0, "Où va ta mensualité ?", ["200 000 € empruntés à 3 % par an, sur 20 ans", "200 000 € à 3 % par an, sur 20 ans"]], [1.5, "1 109,20 € chaque mois", ["la même somme pendant 20 ans, soit 240 mois", "la même somme pendant 240 mois"]],
        [3, [["1^{er} mois : 500 € d'intérêts", D.RED]], ["200 000 € × 3 % ÷ 12 : c'est pour la banque", "200 000 × 3 % ÷ 12, pour la banque"]], [4.8, [["609,20 € remboursent la maison", D.GREEN]], ["la dette ne descend que de 609,20 €", "la dette descend de 609,20 €"]],
        [7.3, "Moins de dette, moins d'intérêts", ["mois après mois, le rouge fond et le vert grandit", "le rouge fond, le vert grandit"]], [11.5, "À mi-parcours : 57 % encore dus", ["10 ans payés sur 20, il reste 114 870 € à rembourser", "10 ans payés, il reste 114 870 €"]],
        [14.6, "La pile garde sa hauteur", ["ce que les intérêts perdent, le capital le gagne"]], [18, [["Coût du crédit : 66 207 €", D.RED]], ["l'aire rouge : 266 207 € versés pour 200 000 € empruntés", "266 207 € versés pour 200 000 €"]]]); }
    /* ---- gestes : glisser le point, ou n'importe où sur le graphique ---- */
    c.pointer(function(type, q){ var p = V.pt(q), a = G.a, z = a && p.x > a.L - 14 && p.x < a.R + 14 && p.y > a.T - 10 && p.y < a.B + 22; if (type === "move"){ c.cv.style.cursor = z ? "ew-resize" : "default"; return; }
      if (type === "down" && z){ stop(); st.drag = true; } if (st.drag && type !== "up"){ st.pay = 9; st.k = Math.round(D.clamp(a.ix(p.x) * 12, 1, A.N)); sM.set(st.k); k.redraw(); } if (type === "up") st.drag = false; });
    /* ---- pièce : (x, y) = centre de la face du dessus ---- */
    function piece(ctx, x, y, rx, th, col, al, eur){ if (al <= 0) return; var ry = rx * 0.27, i; ctx.save(); ctx.globalAlpha *= al; ctx.beginPath(); ctx.moveTo(x - rx, y); ctx.lineTo(x - rx, y + th); ctx.ellipse(x, y + th, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(x + rx, y); ctx.closePath();
      ctx.fillStyle = D.lin(ctx, x - rx, 0, x + rx, 0, [[0, D.shade(col, -0.34)], [0.28, D.shade(col, 0.3)], [0.55, D.shade(col, -0.06)], [1, D.shade(col, -0.46)]]); ctx.fill(); ctx.strokeStyle = "rgba(20,20,30,.16)"; ctx.lineWidth = 0.8; ctx.beginPath(); for (i = -5; i <= 5; i++){ var u = i / 6, xx = x + u * rx, yy = y + ry * Math.sqrt(1 - u * u); ctx.moveTo(xx, yy + 0.6); ctx.lineTo(xx, yy + th - 0.4); } ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 6.2832); ctx.fillStyle = D.lin(ctx, x - rx, y - ry, x + rx, y + ry, [[0, D.shade(col, 0.52)], [0.5, D.shade(col, 0.2)], [1, D.shade(col, -0.1)]]); ctx.fill(); ctx.strokeStyle = D.shade(col, -0.3); ctx.lineWidth = 0.9; ctx.stroke();
      if (eur){ ctx.beginPath(); ctx.ellipse(x, y, rx * 0.76, ry * 0.74, 0, 0, 6.2832); ctx.strokeStyle = D.rgba(D.shade(col, -0.35), 0.55); ctx.stroke(); ctx.translate(x, y); ctx.scale(1, 0.36); D.T(ctx, "€", 0, 0, {s: rx * 0.95, w: 800, c: D.shade(col, -0.45)}); } ctx.restore(); }
    /* ---- maison de face : x, y = coin bas gauche, w = largeur ; plan = 1 : simple tracé d'architecte (ce qui reste à payer) ---- */
    function maison(ctx, x, y, w, plan, dk){ var i, j; function X(u){ return x + u * w; } function Y(v){ return y - v * w; } function sty(f, lw){ if (plan){ ctx.fillStyle = dk ? "rgba(120,150,200,.10)" : "rgba(255,255,255,.75)"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(170,195,235,.75)" : "#8093ad"; ctx.lineWidth = 1.3; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]); } else { ctx.fillStyle = f; ctx.fill(); if (lw){ ctx.strokeStyle = "rgba(30,25,25,.28)"; ctx.lineWidth = lw; ctx.stroke(); } } }
      function box(u0, v0, u1, v1, f, r, lw){ D.rr(ctx, X(u0), Y(v1), (u1 - u0) * w, (v1 - v0) * w, r || 0); sty(f, lw); }
      box(0.7, 0.66, 0.79, 0.93, D.lin(ctx, X(0.7), 0, X(0.79), 0, [[0, "#c98a6a"], [1, "#9c5f45"]]), 1, 0.8); box(0.685, 0.905, 0.805, 0.945, "#7d4c38", 1, 0.8);
      box(0.06, 0, 0.94, 0.52, D.lin(ctx, X(0), 0, X(1), 0, [[0, "#fbf3e2"], [0.6, "#f2e4c8"], [1, "#dfcba6"]]), 0, 0.8); if (!plan){ ctx.fillStyle = D.lin(ctx, 0, Y(0.52), 0, Y(0.43), [[0, "rgba(60,35,20,.30)"], [1, "rgba(60,35,20,0)"]]); ctx.fillRect(X(0.06), Y(0.52), 0.88 * w, 0.09 * w); }
      box(0.06, 0, 0.94, 0.06, D.lin(ctx, 0, Y(0.06), 0, Y(0), [[0, "#b9b2a6"], [1, "#948c80"]]), 0, 0);
      ctx.beginPath(); ctx.moveTo(X(-0.02), Y(0.5)); ctx.lineTo(X(0.13), Y(0.84)); ctx.lineTo(X(0.87), Y(0.84)); ctx.lineTo(X(1.02), Y(0.5)); ctx.closePath(); sty(D.lin(ctx, 0, Y(0.84), 0, Y(0.5), [[0, "#cf6d4e"], [1, "#a4452c"]]), 0.8);
      if (!plan){ ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(80,25,10,.28)"; ctx.lineWidth = 1; for (j = 1; j < 7; j++){ var yy = Y(0.84 - j * 0.0486); ctx.beginPath(); ctx.moveTo(X(-0.05), yy); ctx.lineTo(X(1.05), yy); ctx.stroke(); for (i = 0; i < 26; i++){ var xx = X(-0.03 + (i + (j % 2) / 2) * 0.042); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy - 0.0486 * w); ctx.stroke(); } } ctx.restore(); }
      box(-0.03, 0.485, 1.03, 0.515, D.lin(ctx, 0, Y(0.515), 0, Y(0.485), [[0, "#ffffff"], [1, "#c9ced6"]]), 1.5, 0.6);
      [[0.14, 0.34], [0.66, 0.86]].forEach(function(q){ box(q[0] - 0.012, 0.15, q[1] + 0.012, 0.175, "#ffffff", 1, 0.6); box(q[0], 0.175, q[1], 0.40, "#ffffff", 1, 0.8); if (!plan){ ctx.fillStyle = D.lin(ctx, X(q[0]), Y(0.4), X(q[1]), Y(0.18), [[0, "#bfe0f5"], [0.5, "#7fb3d6"], [1, "#4f86ad"]]); [0, 1].forEach(function(a){ [0, 1].forEach(function(b){ ctx.fillRect(X(q[0] + 0.014 + a * 0.092), Y(0.386 - b * 0.102), 0.08 * w, 0.09 * w); }); }); } else D.line(ctx, [[X((q[0] + q[1]) / 2), Y(0.4)], [X((q[0] + q[1]) / 2), Y(0.175)]], dk ? "rgba(160,185,225,.45)" : "#b9c4d3", 1); });
      box(0.41, 0, 0.59, 0.39, "#ffffff", 1, 0.8); box(0.427, 0, 0.573, 0.375, D.lin(ctx, X(0.42), 0, X(0.58), 0, [[0, "#2f7f6a"], [1, "#1c5a4a"]]), 1, 0); if (!plan){ ctx.fillStyle = "#cfe6f4"; ctx.fillRect(X(0.455), Y(0.34), 0.09 * w, 0.09 * w); D.disc(ctx, X(0.553), Y(0.17), Math.max(1.4, w * 0.011), "#f3d37a"); } }
    /* petite banque : fronton et colonnes */
    function banque(ctx, x, y, w, dk){ var i, c0 = dk ? "#c3d0e4" : "#6b7a90", g = D.lin(ctx, 0, y - w, 0, y, dk ? [[0, "#dfe8f5"], [1, "#8fa3c0"]] : [[0, "#8b99ad"], [1, "#56647a"]]); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w * 0.06, y - w * 0.56); ctx.lineTo(x + w / 2, y - w * 0.92); ctx.lineTo(x + w * 1.06, y - w * 0.56); ctx.closePath(); ctx.fill(); ctx.fillRect(x, y - w * 0.54, w, w * 0.07); for (i = 0; i < 4; i++) ctx.fillRect(x + w * (0.07 + i * 0.245), y - w * 0.45, w * 0.12, w * 0.33); ctx.fillRect(x - w * 0.02, y - w * 0.1, w * 1.04, w * 0.1); D.T(ctx, "€", x + w / 2, y - w * 0.68, {s: w * 0.25, w: 800, c: dk ? "#16243a" : "#ffffff"}); }
    /* ---- image complète ---- */
    function render(){ lire(); var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, kk = st.k, m = Math.max(1, Math.min(A.N, Math.ceil(kk - 1e-6))), kf = Math.floor(kk + 1e-6), I = A.I[m], C = A.M - I, sh = A.M ? I / A.M : 0, dt = A.d[kf], dl = kf < A.N ? D.lerp(A.d[kf], A.d[kf + 1], kk - kf) : 0, tot = A.c[A.N], fin = kf === A.N, i, j;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (fin) D.head(ctx, W, [["Crédit remboursé : ", D.INK], [e0(tot) + " d'intérêts", D.RED]], [e0(A.M * A.N) + " versés en " + A.N + " mois pour " + e0(A.K) + " empruntés", e0(A.M * A.N) + " versés pour " + e0(A.K)]);
      else D.head(ctx, W, [["Mois " + m + " : ", D.INK], [e2(I) + " d'intérêts", D.RED]], [e2(C) + " remboursent la dette, il reste " + e0(dt) + " à payer", e2(C) + " remboursés, reste " + e0(dt)]);
      /* ---- la scène : maison, pile, banque ---- */
      var y0 = 90, hs = 264, sol = y0 + 214, hw = mob ? 128 : Math.min(186, W * 0.33), hx = mob ? 22 : W * 0.075, px = mob ? 192 : W * 0.55, rx = mob ? 25 : 33, th = 7.4, lx = px + rx + (mob ? 9 : 16), bw = mob ? 40 : 54, bx = mob ? W - 24 - bw : Math.min(W - 40 - bw, lx + 100), by = y0 + (mob ? 56 : 66); D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, sol - 5, 0, sol + 12, dk ? [[0, "#2f4d48"], [1, "#22383a"]] : [[0, "#cfe3d3"], [1, "#b3d0ba"]]); ctx.fillRect(10, sol - 5, W, 15); ctx.fillStyle = dk ? "rgba(255,255,255,.04)" : "rgba(19,35,58,.035)"; ctx.fillRect(10, sol + 10, W, 60);
        ctx.beginPath(); ctx.ellipse(hx + hw / 2, sol + 1, hw * 0.55, 5, 0, 0, 6.2832); ctx.ellipse(px, sol + 1, rx * 1.25, 5, 0, 0, 6.2832); ctx.fillStyle = "rgba(15,27,45,.20)"; ctx.fill();
        var lv = 1 - dl / A.K, yl = sol - lv * hw * 0.945; maison(ctx, hx, sol, hw, 1, dk); ctx.save(); ctx.beginPath(); ctx.rect(hx - 20, yl, hw + 40, sol - yl + 4); ctx.clip(); maison(ctx, hx, sol, hw, 0, dk); ctx.restore(); if (on && t < 2.4){ ctx.save(); ctx.globalAlpha = 1 - D.ease(D.u(t, 1.3, 2.4)); maison(ctx, hx, sol, hw, 0, dk); ctx.restore(); }
        if (lv > 0.004 && lv < 0.996) D.line(ctx, [[hx - 9, yl], [hx + hw + 9, yl]], dk ? "#5fd3ab" : VERT, 2.4); banque(ctx, bx, by, bw, dk);
        /* pile : NP pièces ; rouge en haut, vert en bas */
        var nr = NP * sh, gap = 9 * st.col * (nr > 0.05 && nr < NP - 0.05 ? 1 : 0), fly = [];
        function pc(j){ var r = D.clamp(nr - (NP - 1 - j), 0, 1); return D.mix(GOLD, D.mix(VERT, ROUGE, r), st.col); } var jr = Math.round(NP - nr), pr = st.pay < 9 ? D.u(st.pay, 0.1, 0.95) : st.fr, pg = st.pay < 9 ? D.u(st.pay, 0.6, 1.6) : st.fg, re = st.pay < 9 ? (st.pay > 1.7 ? D.ease(D.u(st.pay, 1.7, 2.1)) : 1) : st.re, refait = st.pay < 9 && st.pay > 1.7; if (refait) pr = pg = 0;
        for (j = 0; j < NP; j++){ var red = j >= jr, y = sol - 4 - (j + 1) * th - (red ? gap : 0), n1 = red ? NP - jr : jr, q = red ? NP - 1 - j : jr - 1 - j, p = red ? pr : pg, w0 = 0.45, u = D.clamp((p - (n1 > 1 ? q / (n1 - 1) : 0) * (1 - w0)) / w0, 0, 1), ch = D.u(st.pose, j / NP * 0.8, j / NP * 0.8 + 0.2), cl = pc(j);
          if (ch <= 0) continue; if (u > 0){ if (u < 1) fly.push([red, y, u, cl]); ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = D.rgba(cl, 0.35); ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(px, y + th, rx, rx * 0.27, 0, 0, Math.PI); ctx.stroke(); ctx.restore(); continue; }
          piece(ctx, px, y - 60 * (1 - ch) * (1 - ch) - 12 * (1 - re), rx, th, cl, Math.min(1, ch * 3) * re, j === NP - 1); }
        /* en marche rapide : un courant de pièces, en proportion du partage */
        if (on && ((t > 7.6 && t < 11.3) || (t > 14.8 && t < 17.9))) for (j = 0; j < 7; j++) fly.push([(j * 3 % 7 + 0.5) / 7 < sh, sol - 4 - ((j * 3 % 7 + 0.5) / 7 < sh ? NP * th + gap : NP * th * (1 - sh)), (t * 0.9 + j / 7) % 1, (j * 3 % 7 + 0.5) / 7 < sh ? ROUGE : VERT]);
        fly.forEach(function(f){ var u = f[2], v = u * u * (3 - 2 * u), x1 = f[0] ? bx + bw / 2 : hx + hw * 0.5, y1 = f[0] ? by - 6 : D.clamp(yl, y0 + 60, sol - 16), xm = f[0] ? D.lerp(px, x1, 0.2) : (px + x1) / 2, ym = f[0] ? by - 4 : Math.min(f[1], y1) - 46, a = (1 - v) * (1 - v), b = 2 * v * (1 - v), e = v * v; piece(ctx, a * px + b * xm + e * x1, a * f[1] + b * ym + e * y1, rx * D.lerp(1, 0.42, v), th * D.lerp(1, 0.6, v), f[3], u > 0.85 ? (1 - u) / 0.15 : 1, 1); }); });
      /* textes de la scène */
      D.T(ctx, (mob ? "à payer : " : "reste à payer : ") + (dl > 0.994 * A.K && dl < A.K ? D.fx(Math.min(99.9, dl / A.K * 100), 1) : D.fx(dl / A.K * 100, 0)) + " %", hx, y0 + 18, {s: 13, a: "left", c: D.MUT}); D.T(ctx, e0(dt), hx, y0 + 39, {s: mob ? 18 : 22, w: 800, a: "left"}); var yr = Math.max(sol - 4 - NP * th - 9 * st.col + NP * th * sh / 2, sol + 12 - NP * th), yg = sol - 4 - NP * th * (1 - sh) / 2, ls = mob ? 16 : 20;
      if (!on || t >= 1.5){ D.T(ctx, "mensualité", px, y0 + 18, {s: 13, c: D.MUT}); D.T(ctx, e2(A.M), px, y0 + 39, {s: mob ? 15 : 20, w: 800}); }
      if (!on || t >= 3){ D.T(ctx, "intérêts", lx, yr - 9, {s: 13, a: "left", c: D.RED, halo: true}); D.T(ctx, e2(I), lx, yr + 9, {s: ls, w: 800, a: "left", c: D.RED, halo: true}); }
      if (!on || t >= 4.8){ D.T(ctx, mob ? "capital" : "capital remboursé", lx, yg - 9, {s: 13, a: "left", c: D.GREEN, halo: true}); D.T(ctx, e2(C), lx, yg + 9, {s: ls, w: 800, a: "left", c: D.GREEN, halo: true}); }
      /* la suite, avec les nombres du mois */
      if (!on || t >= 6.6){ var L = null, f, q; [["mois " + m + " :  ", 2], ["", 2], ["", 0]].some(function(z){ f = function(v){ return D.fx(v, z[1]); }; L = [[z[0], D.MUT], [f(A.d[m - 1]), D.INK], [" + " + f(I), D.RED], [" − " + f(A.M), D.OTX], [(Math.abs(A.M - +A.M.toFixed(z[1])) + Math.abs(I - +I.toFixed(z[1])) < 1e-6 ? " = " : " ≈ ") + f(A.d[m]) + " €", D.INK]]; q = mob ? 14 : 16.5; while (q > 13.4 && D.segW(ctx, L, q) > W - 44) q -= 0.2; return D.segW(ctx, L, q) <= W - 44; }); D.seg(ctx, L, W / 2, sol + 25, q, "center"); D.fit(ctx, ["nouvelle dette = ancienne dette + intérêts − mensualité", "dette + intérêts − mensualité = nouvelle dette"], W / 2, sol + 41, W - 44, {s: 12.6, c: D.MUT}); }
      else if (t >= 1.5) D.fit(ctx, ["une pile de pièces = une mensualité"], W / 2, sol + 31, W - 44, {s: 14, c: D.MUT}); ctx.restore();
      /* ---- graphique : partage de chaque mensualité ---- */
      var y1 = y0 + hs + 8, hb = VH - 10 - y1; D.card(ctx, 10, y1, W - 20, hb); var ci = A.c[kf], cc = A.K - dt, B = VH - 44, T0 = y1 + 40, yM = A.M * 1.08, sy = D.nice(A.M / 3.2), yt = [], xt = [], sx = A.n <= 10 ? 1 : A.n <= 20 && !mob ? 2 : 5; for (i = 0; i * sy <= yM; i++) yt.push([i * sy, D.fx(i * sy, 0)]); for (i = 0; i <= A.n; i += sx) xt.push([i, String(i)]);
      var LS = [[(W < 460 ? "" : "versé en " + kf + " mois :  "), D.MUT], ["intérêts " + e0(ci), D.RED], [mob ? "  ·  " : "   ·   ", D.MUT], ["capital " + e0(cc), D.GREEN]], qs = mob ? 14 : 15.5; while (qs > 12.4 && D.segW(ctx, LS, qs) > W - 44) qs -= 0.2; D.seg(ctx, LS, 22, y1 + 19, qs, "left");
      var a = G.a = D.plot(ctx, {L: mob ? 54 : 60, R: W - 30, T: T0, B: B, x0: 0, x1: A.n, y0: 0, y1: yM, xt: xt, yt: yt}), yt1 = a.Y(A.M);
      function aire(k1, al){ if (k1 < 0.02) return; ctx.save(); ctx.globalAlpha = al; var P = [], n = Math.ceil(k1 - 1e-6), i; for (i = 1; i <= n; i++){ var xa = a.X((i - 1) / 12), xb = a.X(Math.min(i, k1) / 12), yy = a.Y(A.M - A.I[i]); P.push([xa, yy], [xb, yy]); } var xe = P[P.length - 1][0]; function zone(yb, c1, c2){ ctx.beginPath(); ctx.moveTo(a.X(0), yb); P.forEach(function(p){ ctx.lineTo(p[0], p[1]); }); ctx.lineTo(xe, yb); ctx.closePath(); D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, a.T, 0, a.B, [[0, c1], [1, c2]]); ctx.fill(); }); } zone(a.B, "#35b088", "#168060"); if (A.i) zone(yt1, "#dc5c4e", "#c43c30"); D.raw(ctx, function(){ D.line(ctx, P, dk ? "#16243a" : "#ffffff", 1.6); }); ctx.restore(); }
      if (!on || t >= 1.5) D.line(ctx, [[a.L, yt1], [a.R, yt1]], D.OTX, 1.6, [5, 4]); if (!on) aire(A.N, 0.22); aire(on ? kk : kf, 0.95); D.T(ctx, "€ par mois", a.L + 7, T0 - 5, {s: 12.6, w: 800, a: "left", c: D.INK, halo: true}); D.T(ctx, "années", a.R + 6, B + 27, {s: 13, w: 800, a: "right", c: D.INK});
      if (on && t < 7.4){ ctx.save(); ctx.globalAlpha = D.u(t, 0.2, 0.8) * (1 - D.u(t, 7, 7.4)); D.fit(ctx, ["ici, le partage de chaque mensualité, mois après mois", "le partage de chaque mensualité"], (a.L + a.R) / 2, (yt1 + a.B) / 2, a.R - a.L - 30, {s: 15, c: D.MUT}); ctx.restore(); }
      var cx = a.X(kk / 12), cy = a.Y(A.M - A.I[m]); if (!on || t > 6.6){ D.line(ctx, [[cx, yt1], [cx, a.B]], D.INK, 1.6); D.dot(ctx, cx, cy, D.INK, 7); if (!on && !st.drag) D.appel(ctx, cx, cy, 9, D.INK, st.T); }
      V.end();
      ro.set(0, on && t < 1.5 ? "?" : e2(A.M)); ro.set(1, on && t < 3 ? "?" : e2(I)); ro.set(2, on && t < 4.8 ? "?" : e2(C)); ro.set(3, e0(dt)); ro.set(4, on && t < 18 ? "?" : e0(tot));
      if (on && t < 18) nt("Exemple hors assurance et frais : 200 000 € à 3 % par an, soit 0,25 % par mois, pendant 240 mois.");
      else { var n2 = A.n <= 25 ? A.n + 5 : A.n - 5, Z = amort(A.K, A.tx, n2), z2 = Z.c[Z.N]; nt("Tu verses " + e0(A.M * A.N) + " au total pour " + e0(A.K) + " empruntés. Sur " + n2 + " ans au lieu de " + A.n + ", la mensualité serait de " + e0(Z.M) + " et les intérêts de " + e0(z2) + (A.i ? n2 > A.n ? " : moins par mois, plus au total." : " : plus par mois, moins au total." : ".") + " Hors assurance et frais.", "ok"); }
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var d = tick(); st.T += d; if (demo.on){ demo.t += d; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.pay < 9){ st.pay += d; st.wake = 5; if (st.pay > 2.2) st.pay = 9; } if (demo.on || (st.wake -= d) > 0) render(); }).play();
  }
});
})();
/* </v8 m5-c02-credit> */
})();
