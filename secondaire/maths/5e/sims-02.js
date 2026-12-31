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
SFA.sim({
  id:"m5-c02-escalier-boule", ch:"c02", tag:"Classique",
  titre:"L'escalier et la boule de neige",
  resume:"Suite arithmétique (on ajoute r) ou géométrique (on multiplie par q).",
  but:"Choisis le type de suite, u₀ et la raison. L'enfant monte l'escalier (chaque marche ajoute r) pendant que la boule de neige roule et grossit (son diamètre est multiplié par q à chaque tour) : les deux sont dessinés à la même échelle. Glisse dans la scène pour choisir n, ou glisse le premier point du graphique pour changer u₀.",
  aRetenir:"Arithmétique : uₙ = u₀ + n·r, somme de u₀ à u_N = (N + 1)(u₀ + u_N)/2. Géométrique : uₙ = u₀·qⁿ, somme = u₀(q^(N+1) − 1)/(q − 1) si q ≠ 1.",
  piege:"De u₀ à u_N il y a N + 1 termes mais seulement N raisons. « Augmente de 5 % » signifie q = 1,05, pas q = 5.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:0.62}), gc = k.canvas(0, {ratio:0.36});
    var type = k.seg("Suite", [["A", "Arithmétique"], ["G", "Géométrique"], ["B", "Les deux"]], "B", function(){ restart(); });
    var u0 = k.slider("u₀", 1, 10, 1, 3, "", function(){ restart(); });
    var r = k.slider("r (raison arithmétique)", -3, 5, 0.5, 2, "", function(){ restart(); });
    var q = k.slider("q (raison géométrique)", 0.5, 1.8, 0.05, 1.2, "", function(){ restart(); });
    var N = k.slider("N (dernier indice)", 3, 15, 1, 10, "", function(){ restart(); });
    var st = {prog:0, tt:0, hold:0, scrub:false}, SPEED = 1.25, HOLD = 2.4;
    function restart(){ st.prog = 0; st.hold = 0; if (!anim.running) anim.play(); }
    var anim = k.loop(function(dt){
      st.tt += dt;
      if (!st.scrub){
        if (st.prog < N.value) st.prog = Math.min(N.value, st.prog + dt * SPEED);
        else { st.hold += dt; if (st.hold > HOLD){ st.prog = 0; st.hold = 0; } }
      }
      k.redraw();
    });
    k.button("▶ Monter l'escalier / rouler la boule", function(){ st.prog = 0; st.hold = 0; anim.play(); }, true);
    k.button("❚❚ Pause", function(){ if (anim.running) anim.pause(); else anim.play(); });
    var ro = k.readouts(["u_N arithmétique", "Somme arith.", "u_N géométrique", "Somme géom."]);
    var nt = k.note("", "ok");
    function ua(n){ return u0.value + n * r.value; } function ug(n){ return u0.value * Math.pow(q.value, n); }
    function sa(n){ return (n + 1) * (u0.value + ua(n)) / 2; }
    function sg(n){ return Math.abs(q.value - 1) < 1e-9 ? (n + 1) * u0.value : u0.value * (Math.pow(q.value, n + 1) - 1) / (q.value - 1); }
    var ax = null, drag = false, geo = {};
    gc.pointer(function(type_, p){
      if (!ax) return;
      if (type_ === "down"){ var y = ax.Y(u0.value), x = ax.X(0); drag = Math.hypot(p.x - x, p.y - y) < 26; }
      if (type_ === "drag" && drag){ u0.set(Math.max(1, Math.min(10, Math.round(ax.iy(p.y))))); st.prog = 0; k.redraw(); }
      if (type_ === "up") drag = false;
    });
    /* glisser dans la scène : choisir n */
    c.pointer(function(t, p){
      if (!geo.w) return;
      if (t === "down" || t === "drag"){ st.scrub = true; st.prog = Math.max(0, Math.min(N.value, Math.round((p.x - geo.x0) / geo.w * N.value * 2) / 2)); st.hold = 0; k.redraw(); }
      if (t === "up"){ st.scrub = false; st.prog = Math.round(st.prog); st.hold = -3; }
    });
    function txt(s){ return String(s).replace(/<[^>]+>/g, ""); }
    k.draw(function(){
      var want = c.W < 520 ? 0.82 : 0.62; if (c.ratio !== want){ c.ratio = want; gc.ratio = c.W < 520 ? 0.62 : 0.36; c.resize(); gc.resize(); return; }
      var n = N.value, t = type.value, i, A = [], G = [], showA = t !== "G", showG = t !== "A";
      if (st.prog > n) st.prog = n;
      for (i = 0; i <= n; i++){ A.push(ua(i)); G.push(ug(i)); }
      var pr = st.prog, ni = Math.floor(pr + 1e-9), fr = pr - ni;
      /* ---------- scène ---------- */
      var W = c.W, H = c.H, ctx = c.ctx, phone = W < 520, top = phone ? 54 : 50, bot = H - (phone ? 26 : 24);
      var hi = 0, lo = 0;
      if (showA) A.forEach(function(v){ hi = Math.max(hi, v); lo = Math.min(lo, v); });
      if (showG) G.forEach(function(v){ hi = Math.max(hi, v); });
      var L = 34, split = showA && showG ? L + (W - L) * 0.5 : (showA ? W - 8 : L);
      var laneA = [L + 8, (showG ? split : W) - 10], laneG = [showA ? split + 10 : L + 8, W - 10];
      var s = (bot - top) / (hi - lo || 1);
      if (showG){ var mg = 0; G.forEach(function(v){ mg = Math.max(mg, v); }); s = Math.min(s, (laneG[1] - laneG[0]) * 0.86 / mg); }
      var yG = bot + lo * s, Y = function(v){ return yG - v * s; };
      if (lo >= 0) yG = bot;
      c.clear();
      ESB.sky(c, Math.min(yG, bot), st.tt);
      ESB.snowGround(c, Math.min(yG, bot));
      /* règle verticale commune (même échelle pour l'escalier et la boule) */
      var span = (bot - top) / s, stp = Math.pow(10, Math.floor(Math.log10(span / 5))), mm = span / 5 / stp; stp *= mm < 1.5 ? 1 : mm < 3.5 ? 2 : mm < 7.5 ? 5 : 10;
      ctx.save(); ctx.fillStyle = "rgba(255,255,255,.7)"; SFA.draw.rrect(c, 3, top - 22, L - 4, bot - top + 30, 7); ctx.fill();
      ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L - 3, Y(lo)); ctx.lineTo(L - 3, top - 4); ctx.stroke();
      ctx.font = "800 10px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#2c3a4e"; ctx.textAlign = "right"; ctx.textBaseline = "middle";
      for (var vv = Math.ceil(lo / stp) * stp; Y(vv) > top - 6; vv += stp){ if (Y(vv) > bot + 1) continue; ctx.beginPath(); ctx.moveTo(L - 8, Y(vv)); ctx.lineTo(L - 3, Y(vv)); ctx.stroke(); ctx.fillText(txt(F(vv, stp < 1 ? 1 : 0)), L - 10, Y(vv)); }
      ctx.textAlign = "center"; ctx.fillText("uₙ", L / 2, top - 14); ctx.restore();
      var kidH = 0, sw = 0, x0A = laneA[0];
      if (showA){
        sw = (laneA[1] - laneA[0]) / (n + 1);
        if (lo < 0){ ctx.fillStyle = "rgba(90,110,140,.35)"; ctx.fillRect(laneA[0], yG, laneA[1] - laneA[0], Y(lo) - yG + 4); }
        for (i = 0; i <= n; i++) ESB.step(c, x0A + i * sw, sw + 0.5, Y(A[i]), A[i] >= 0 ? yG : Y(lo) + 4, i === ni);
        if (sw > 17) for (i = 0; i <= n; i++){ if (i > ni) break; S.draw.text(c, txt(F(A[i], 1)), x0A + (i + 0.5) * sw, Math.min(Y(A[i]), yG) + 13, {size:sw < 24 ? 8.5 : 10, weight:800, color:"#ffffff"}); }
        /* l'enfant saute d'une marche à la suivante */
        kidH = Math.max(34, Math.min((bot - top) * 0.24, 76));
        var j = Math.min(n, ni + 1), e = ni >= n ? 0 : fr, ease = e * e * (3 - 2 * e);
        var kx = x0A + (ni + 0.5 + ease) * sw, ky = Y(A[ni]) + (Y(A[j]) - Y(A[ni])) * ease - Math.sin(e * Math.PI) * Math.max(8, Math.abs(r.value) * s * 0.6 + 8);
        ESB.kid(c, kx, ky - 2, kidH, e > 0 ? e * Math.PI * 2 : 0, e > 0);
        geo.x0 = x0A; geo.w = laneA[1] - laneA[0] - sw;
      }
      if (showG){
        var gx0 = laneG[0], gx1 = laneG[1], rB = ug(pr) * s / 2, rB0 = G[0] * s / 2, rBn = G[n] * s / 2;
        var cx = gx0 + rB0 + (gx1 - gx0 - rB0 - rBn) * (pr / n) + (rB - rB0) * 0;
        cx = Math.max(gx0 + rB, Math.min(gx1 - rB, cx));
        /* sillon laissé dans la neige */
        ctx.save(); ctx.strokeStyle = "rgba(150,175,205,.55)"; ctx.lineCap = "round"; ctx.lineWidth = Math.max(2, rB * 0.22); ctx.beginPath(); ctx.moveTo(gx0 + 4, yG + 2); ctx.lineTo(cx, yG + 2); ctx.stroke(); ctx.restore();
        /* anciennes tailles : contours en pointillé */
        ctx.save(); ctx.setLineDash([3, 4]); ctx.strokeStyle = "rgba(192,50,29,.35)"; ctx.lineWidth = 1.2;
        for (i = 0; i < ni && i <= n; i++){ var ri = G[i] * s / 2; ctx.beginPath(); ctx.arc(cx, yG - ri, ri, 0, 6.2832); ctx.stroke(); }
        ctx.restore();
        ESB.ball(c, cx, yG - rB, rB, (cx - gx0) / Math.max(4, rB));
        if (!showA){ geo.x0 = gx0; geo.w = gx1 - gx0; }
        /* cote du diamètre */
        var dx = Math.min(gx1 - 4, cx + rB + 10);
        if (rB > 5){ S.draw.line(c, dx, yG, dx, yG - 2 * rB, P.red, 1.5); S.draw.line(c, dx - 4, yG, dx + 4, yG, P.red, 1.5); S.draw.line(c, dx - 4, yG - 2 * rB, dx + 4, yG - 2 * rB, P.red, 1.5); }
      }
      /* niveaux comparés */
      if (showA){ var ya = Y(A[ni]); S.draw.line(c, L, ya, W - 6, ya, S.draw.tint(P.acc, 0.6), 1.3, [6, 5]); }
      if (showG){ var yg = Y(G[ni]); S.draw.line(c, L, yg, W - 6, yg, S.draw.tint(P.red, 0.6), 1.3, [6, 5]); }
      ESB.snowfall(c, st.tt);
      /* étiquettes */
      var labY = 16;
      S.draw.label(c, "n = " + ni, L + 8, labY, {color:P.ink, align:"left", size:phone ? 12 : 13.5});
      if (showA) S.draw.label(c, "escalier : u" + sub(ni) + " = " + txt(F(A[ni], 2)) + "  (+ " + txt(F(r.value, 1)) + ")", phone ? L + 60 : L + 70, labY, {color:P.acc, align:"left", size:phone ? 10.5 : 12});
      if (showG) S.draw.label(c, "boule : u" + sub(ni) + " = " + txt(F(G[ni], 2)) + "  (× " + txt(F(q.value, 2)) + ")", W - 8, showA ? labY + (phone ? 22 : 0) + (phone ? 0 : 0) : labY, {color:P.red, align:"right", size:phone ? 10.5 : 12});
      /* ---------- graphique ---------- */
      gc.clear(); var glo = 0, ghi = 0.5;
      for (i = 0; i <= n; i++){ if (showA){ glo = Math.min(glo, A[i]); ghi = Math.max(ghi, A[i]); } if (showG){ ghi = Math.max(ghi, G[i]); } }
      var pad = (ghi - glo) * 0.1 + 0.5;
      ax = S.draw.axes(gc, {x0:-0.7, x1:n + 0.7, y0:glo - pad, y1:ghi + pad, stepX:n > 10 ? 2 : 1, xl:"n", yl:"uₙ", t:12, b:30, l:42});
      for (i = 0; i <= n; i++){
        if (i > pr + 0.001) break;
        if (showA){ if (i) S.draw.line(gc, ax.X(i - 1), ax.Y(A[i - 1]), ax.X(i), ax.Y(A[i]), S.draw.tint(P.acc, 0.3), 1.6); S.draw.dot(gc, ax.X(i), ax.Y(A[i]), 5, P.acc); }
        if (showG){ if (i) S.draw.line(gc, ax.X(i - 1), ax.Y(G[i - 1]), ax.X(i), ax.Y(G[i]), S.draw.tint(P.red, 0.3), 1.6); S.draw.dot(gc, ax.X(i), ax.Y(G[i]), 5, P.red); }
      }
      S.draw.glow(gc, ax.X(0), ax.Y(u0.value), 16, P.amber, 0.4);
      S.draw.label(gc, "↕ glisse u₀", ax.X(0) + 12, ax.Y(u0.value) + 20, {color:P.amber, align:"left", size:11});
      ro.set(0, F(A[n], 2)); ro.set(1, F(sa(n), 2)); ro.set(2, F(G[n], 2)); ro.set(3, F(sg(n), 2));
      var msg = "Bleu : arithmétique (points alignés, marches de même hauteur). Rouge : géométrique (rapport constant : la boule grossit de plus en plus vite).";
      if (Math.abs(q.value - 1) < 1e-9) msg += " Avec q = 1, la suite géométrique est constante.";
      else if (q.value < 1 - 1e-9) msg += " Avec q < 1, la boule fond : la suite géométrique tend vers 0, elle converge.";
      if (r.value < 0) msg += " Avec r < 0, l'escalier descend.";
      nt.set(msg + " (" + (n + 1) + " termes de u₀ à u_" + n + ")", "ok");
    });
    function sub(n){ return String(n).split("").map(function(d){ return "₀₁₂₃₄₅₆₇₈₉"[+d]; }).join(""); }
  }
});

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
  aRetenir: "Avec une mensualité constante M et un taux mensuel i (taux annuel ÷ 12), la dette suit D_k = (1 + i) × D_{k−1} − M. Les intérêts se calculent sur ce qui reste dû : ils diminuent, donc la part de capital augmente. M = K × i / (1 − (1 + i)^(−N)) pour N mensualités.",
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
