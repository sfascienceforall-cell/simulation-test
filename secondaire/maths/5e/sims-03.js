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
/*@@H:m5-c03-indetermination*/
var ND = {
  a:{N:function(x){ return x*x - 9; }, D:function(x){ return x - 3; }, ln:"x² − 9", ld:"x − 3", op:"/"},
  b:{N:function(x){ return x*x - 5*x + 6; }, D:function(x){ return x*x - 4; }, ln:"x² − 5x + 6", ld:"x² − 4", op:"/"},
  c:{N:function(x){ return Math.sqrt(x + 4) - 2; }, D:function(x){ return x; }, ln:"√(x + 4) − 2", ld:"x", op:"/"},
  d:{N:function(x){ return 3*x*x - x + 1; }, D:function(x){ return 5*x*x + 2; }, ln:"3x² − x + 1", ld:"5x² + 2", op:"/"},
  e:{N:function(x){ return Math.sqrt(x*x + x); }, D:function(x){ return x; }, ln:"√(x² + x)", ld:"x", op:"−"},
  f:{N:function(x){ return x*x*x + 1; }, D:function(x){ return 2*x*x + x; }, ln:"x³ + 1", ld:"2x² + x", op:"/"}
};
function indG(v){ return !isFinite(v) ? "indéfini" : Math.abs(v) >= 1e6 ? SFA.sci(v, 2) : SFA.sci(v, 4); }
/*@@E:m5-c03-indetermination*/
function curve(c, ax, pt, t0, t1, col, dash, w){
  var ctx = c.ctx, n = 300; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip();
  ctx.strokeStyle = col; ctx.lineWidth = w || 2.6; if (dash) ctx.setLineDash(dash); ctx.beginPath();
  for (var i = 0; i <= n; i++){ var t = t0 + (t1 - t0) * i / n, p = pt(t); if (i) ctx.lineTo(ax.X(p[0]), ax.Y(p[1])); else ctx.moveTo(ax.X(p[0]), ax.Y(p[1])); }
  ctx.stroke(); ctx.restore();
}
function piece(c, ax, f, x0, x1, col){ curve(c, ax, function(t){ return [t, f(t)]; }, x0, x1, col); }
function hole(c, ax, x, y, col){ var ctx = c.ctx; ctx.beginPath(); ctx.arc(ax.X(x), ax.Y(y), 5.5, 0, 7); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); }
function inf(v){ return v === Infinity ? "+∞" : v === -Infinity ? "−∞" : F(v, 3); }

/* 1. Approche d'un point */
var AP = {
  a:{n:"(x² − 4)/(x − 2) en 2", f:function(x){ return Math.abs(x - 2) < 1e-12 ? NaN : (x*x - 4)/(x - 2); }, a:2, lg:4, ld:4, hole:true, fa:"n'existe pas (division 0/0)"},
  b:{n:"1/x en 0", f:function(x){ return x === 0 ? NaN : 1/x; }, a:0, lg:-Infinity, ld:Infinity, fa:"n'existe pas"},
  c:{n:"|x|/x en 0", f:function(x){ return x === 0 ? NaN : Math.abs(x)/x; }, a:0, lg:-1, ld:1, fa:"n'existe pas"},
  d:{n:"(√(x + 4) − 2)/x en 0", f:function(x){ return x === 0 ? NaN : (Math.sqrt(x + 4) - 2)/x; }, a:0, lg:0.25, ld:0.25, hole:true, fa:"n'existe pas (0/0)"},
  e:{n:"x² + 1 en 1", f:function(x){ return x*x + 1; }, a:1, lg:2, ld:2, fa:"2"},
  f:{n:"1/x² en 0", f:function(x){ return x === 0 ? NaN : 1/(x*x); }, a:0, lg:Infinity, ld:Infinity, fa:"n'existe pas"}
};
/* <v8 m5-c03-approche> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : deux points s'approchent de a, un par la gauche et un par la droite ; la loupe montre que le trou reste, le tableau se remplit */
var M = D.M, H = 620;
/* nom court, fonction, a, limites, fenêtre [x0, x1, y0, y1], graduations, décimales du tableau, formule, valeur en a */
var FO = {
  a:{n:"(x² − 4)/(x − 2) en 2", f:function(x){ return Math.abs(x - 2) < 1e-12 ? NaN : (x*x - 4)/(x - 2); }, a:2, lg:4, ld:4, w:[0, 4, 0, 6.6], xt:[1, 2, 3], yt:[2, 4, 6], d:2, eq:[{f:["*x*^{2} − 4", "*x* − 2"]}], fa:null, q:"0 divisé par 0"},
  b:{n:"1/x en 0", f:function(x){ return x === 0 ? NaN : 1/x; }, a:0, lg:-Infinity, ld:Infinity, w:[-2, 2, -12, 12], xt:[-2, -1, 1, 2], yt:[-10, -5, 5, 10], d:0, eq:[{f:["1", "*x*"]}], fa:null, q:"1 divisé par 0"},
  c:{n:"|x|/x en 0", f:function(x){ return x === 0 ? NaN : Math.abs(x)/x; }, a:0, lg:-1, ld:1, w:[-2, 2, -2, 2], xt:[-2, -1, 1, 2], yt:[-1, 1], d:0, eq:[{f:["|*x*|", "*x*"]}], fa:null, q:"0 divisé par 0"},
  d:{n:"(√(x + 4) − 2)/x en 0", f:function(x){ return x === 0 ? NaN : (Math.sqrt(x + 4) - 2)/x; }, a:0, lg:0.25, ld:0.25, w:[-2, 2, 0, 0.35], xt:[-2, -1, 1, 2], yt:[0.1, 0.2, 0.3], d:3, eq:[{f:[[{q:["*x* + 4"]}, " − 2"], "*x*"]}], fa:null, q:"0 divisé par 0"},
  e:{n:"x² + 1 en 1", f:function(x){ return x*x + 1; }, a:1, lg:2, ld:2, w:[-1, 3, 0, 3.4], xt:[-1, 1, 2, 3], yt:[1, 2, 3], d:2, eq:[" ", {p:["*x*^{2} + 1"]}], fa:2},
  f:{n:"1/x² en 0", f:function(x){ return x === 0 ? NaN : 1/(x*x); }, a:0, lg:Infinity, ld:Infinity, w:[-2, 2, 0, 12], xt:[-2, -1, 1, 2], yt:[5, 10], d:0, eq:[{f:["1", "*x*^{2}"]}], fa:null, q:"1 divisé par 0"}
};
function nf(v){ return v === Infinity ? "+∞" : v === -Infinity ? "−∞" : D.nz(v, 3); }
SFA.sim({
  id:"m5-c03-approche", ch:"c03", tag:"Classique",
  titre:"Approcher un point : à gauche, à droite",
  resume:"f(2) n'existe pas, mais juste à côté ? Deux points s'approchent, la loupe grossit, le tableau se remplit : les deux côtés visent 4.",
  but:"Glisse un des deux points vers a (ou règle z) : suis f(a − h) et f(a + h) dans le tableau et sous la loupe. Où vont-elles ? Sont-elles d'accord ? Change ensuite de fonction.",
  aRetenir:"La limite en a décrit ce que fait f(x) quand x s'approche de a, sans l'atteindre. Elle existe (finie ou infinie) quand les limites à gauche et à droite sont égales. La valeur f(a) n'a aucune influence.",
  piege:"« lim f(x) = f(a) » n'est vrai que si f est continue en a. Pour (x² − 4)/(x − 2), f(2) n'existe pas, et pourtant la limite en 2 vaut 4.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.5, T0 = 0, G = {}, drag = 0, hL = 2, hR = 2;
    var sel = k.select("Fonction", Object.keys(FO).map(function(q){ return [q, FO[q].n]; }), "a", function(){ stop(); }), side = k.seg("Côté", [["G", "Gauche"], ["D", "Droite"], ["B", "Les deux"]], "B", function(){ stop(); }), s = k.slider("Zoom z (h = 10^−z)", 0, 2.5, 0.1, 0, "", function(){ auto = 0; stop(); }), auto = 0;
    k.button("▶ Se rapprocher de a", function(){ stop(); s.set(0); auto = 1; }, true);
    var demo = D.demo(k, function(){ sel.set ? sel.set("a") : sel.value = "a"; side.set("B"); auto = 0; drive(0); }), ro = k.readouts(["f(a − h)", "f(a + h)", "Limite à gauche", "Limite à droite"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); } hL = hR = Math.pow(10, -s.value); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ var l2 = Math.log10(2); hL = Math.pow(10, va(t, [[0.3, l2], [2.9, 0], [3.5, 0], [5, -1], [5.5, -1], [7, -2], [15.2, -2], [17.6, -2.5]])); hR = Math.pow(10, va(t, [[0.3, l2], [2.9, 0], [7.9, 0], [9.3, -1], [9.8, -1], [11.2, -2], [15.2, -2], [17.6, -2.5]])); var z = D.clamp(Math.round(-Math.log10(Math.min(hL, hR)) * 10) / 10, 0, 2.5); if (Math.abs(s.value - z) > 0.01) s.set(z); }
    var TI = [[0, [["*x* = 2 est interdit. Et à côté ?"]]],
      [3.3, [["On s'approche "], ["par la gauche", "BL"]], "*f*(*x*) = 3, puis 3,9, puis 3,99"],
      [7.7, [["Puis "], ["par la droite", "OR"]], "*f*(*x*) = 5, puis 4,1, puis 4,01"],
      [11.6, [["Les deux côtés visent "], ["4", "RO"]], "4 est la limite de *f* en 2"],
      [15.2, "On grossit : le trou reste", ["0 divisé par 0 : *f*(2) n'existe pas"]],
      [19.2, [["Juste à côté de 2, "], ["*f*(*x*) ≈ 4", "RO"]], ["la limite regarde autour du point, jamais le point", "elle regarde autour du point"]]];
    c.pointer(function(type, z){ var p = V.pt(z), A = G.A, h = 0; if (!A) return; (G.h || []).forEach(function(q){ if (Math.hypot(p.x - q[1], p.y - q[2]) < 26) h = q[0]; }); if (!h && p.x > A.L && p.x < A.R && p.y > A.T - 10 && p.y < A.B + 20) h = p.x < A.X(G.a) ? -1 : 1;
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; } if (type === "down" && h){ stop(); auto = 0; drag = h; } if (drag && type === "drag"){ var e = D.clamp((A.ix(p.x) - G.a) * drag, 0.00317, 1); s.set(D.clamp(Math.round(-Math.log10(e) * 10) / 10, 0, 2.5)); hL = hR = Math.pow(10, -s.value); } if (type === "up") drag = 0; });
    function fmt(v, d){ return !isFinite(v) ? "?" : Math.abs(v) >= 9.95 ? D.nz(v, 0) : D.nz(v, d); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, d = FO[sel.value], a = d.a, sL = side.value !== "D", sR = side.value !== "G", eg = d.lg === d.ld, fin = isFinite(d.lg) && isFinite(d.ld), vu = !on || t >= 11.6, x0 = d.w[0], x1 = d.w[1], i; G.a = a;
      M.page(ctx, W, H); var un = sL && !sR ? "à gauche" : sR && !sL ? "à droite" : "", lim = un ? (sL ? d.lg : d.ld) : d.lg;
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (un) M.head(ctx, W, [["Limite " + un + " : "], [nf(lim), sL ? "BL" : "OR"]], "un seul côté ne suffit pas pour conclure"); else if (eg) M.head(ctx, W, [["Limite en " + a + " : "], [nf(d.lg), "RO"]], isFinite(d.lg) ? "les deux côtés visent la même valeur" : "des deux côtés, *f*(*x*) grandit sans borne"); else M.head(ctx, W, [["Pas de limite en " + a, "RO"]], nf(d.lg) + " à gauche, " + nf(d.ld) + " à droite");
      /* la formule : d'abord f(x), puis la limite */
      var E = vu ? [{g:"lim", b:"*x* → " + a + (un ? sL ? "^{−}" : "^{+}" : "")}].concat(d.eq, un ? [" = ", [nf(lim), sL ? "BL" : "OR"]] : eg ? [" = ", [nf(d.lg), "RO"]] : [["  n'existe pas", "RO"]]) : ["*f*(*x*) = "].concat(d.eq); M.eq(ctx, E, W / 2, 122, {s:mob ? 32 : 36, mx:W - 40});
      var A = G.A = M.axes(ctx, {L:mob ? 50 : 62, R:W - (mob ? 34 : 50), T:196, B:448, x0:x0, x1:x1, y0:d.w[2], y1:d.w[3], quad:true, xt:d.xt.map(function(z){ return [z, sel.value === "b" && z < 0 ? null : D.nz(z, 0)]; }), yt:d.yt.map(function(z){ return [z, null]; }), nx:"*x*"}), X = A.X, Y = A.Y, Xa = X(a), yc = function(v){ return D.clamp(Y(v), A.T - 2, A.B + 2); };
      M.T(ctx, "*f*(*x*)", A.ax + 11, A.T - 18, {s:17}); d.yt.forEach(function(z){ if (!(fin && eg && Math.abs(z - d.lg) < 1e-9)) M.T(ctx, D.nz(z, 1), A.L - 8, Y(z), {s:14.5, c:"GR", a:"right"}); });
      M.line(ctx, [[Xa, A.T], [Xa, A.B]], M.pale(ctx, "EN", 0.6), 1.3, [5, 5]);
      M.courbe(ctx, d.f, A, x0, a - 1e-4, "EN", 2.8); M.courbe(ctx, d.f, A, a + 1e-4, x1, "EN", 2.8);
      /* limites repérées sur l'axe vertical */
      var ax = A.X(D.clamp(0, x0, x1)); if (vu){ if (eg && fin && !un){ M.line(ctx, [[A.L, Y(d.lg)], [Xa - 11, Y(d.lg)]], "RO", 1.8, [6, 5]); } }
      if (fin && eg) M.T(ctx, vu ? nf(d.lg) : "", A.L - 8, Y(d.lg), {s:17, st:"b", c:"RO", a:"right"});
      /* les deux points, leurs traits de rappel */
      G.h = []; var P = []; if (sL) P.push([-1, hL, "BL"]); if (sR) P.push([1, hR, "OR"]);
      var lu = function(q){ return fin && eg ? D.u(q[1], 0.02, 0.05) : 1; }; P.forEach(function(q){ var x = a + q[0] * q[1], y = d.f(x), px = X(x), py = yc(y), out = Math.abs(py - Y(y)) > 1; if (!lu(q)) return; ctx.save(); ctx.globalAlpha *= lu(q); M.line(ctx, [[px, A.ay], [px, py]], q[2], 1.3, [4, 3]); if (!out && Math.abs(px - ax) > 3) M.line(ctx, [[ax, py], [px, py]], q[2], 1.3, [4, 3]); ctx.restore(); });
      if (d.fa != null) M.pt(ctx, Xa, Y(d.fa), "EN", 5); else if (fin && eg) M.cercle(ctx, Xa, Y(d.lg), 6, "EN", 2, true); else if (fin){ M.cercle(ctx, Xa, Y(d.lg), 6, "EN", 2, true); M.cercle(ctx, Xa, Y(d.ld), 6, "EN", 2, true); }
      P.forEach(function(q){ var x = a + q[0] * q[1], y = d.f(x), px = X(x), py = yc(y), out = Math.abs(py - Y(y)) > 1; if (out){ var u = py < (A.T + A.B) / 2 ? -1 : 1, xx = px + q[0] * 20; M.fl(ctx, xx, py - u * 34, xx, py - u * 2, q[2], 2.6, 11); M.T(ctx, "*f*(*x*)" + D.sg(y, 0) + fmt(y, 0), xx + q[0] * 8, py - u * 20, {s:16, c:q[2], a:q[0] < 0 ? "right" : "left"}); } if (lu(q)){ ctx.save(); ctx.globalAlpha *= lu(q); if (!on && q[1] > 0.06) M.poi(ctx, px, py, q[2], 8, T0); else M.pt(ctx, px, py, q[2], q[1] < 0.06 ? 5 : 7); ctx.restore(); } G.h.push([q[0], px, py]); });
      /* loupe : le voisinage de a, grossi pour que les points restent visibles */
      var hm = Math.min(sL ? hL : 9, sR ? hR : 9), U = (A.R - A.L) / (x1 - x0), Uy = (A.B - A.T) / (d.w[3] - d.w[2]), R = mob ? 54 : 60, pe = Math.abs((d.f(a + Math.min(hm, 1)) - d.lg) / Math.min(hm, 1)), gr = R * 0.60 / (hm * Math.hypot(U, fin && eg ? Uy * pe : 0)), o = fin && eg ? D.u(gr, 1.6, 3) : 0, cx = A.R - R - 2, cy = A.B - R - 14, ya = Y(d.lg);
      if (o > 0){ ctx.save(); ctx.globalAlpha *= o; var dx = cx - Xa, dy = cy - ya, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l; M.cercle(ctx, Xa, ya, 11, "GR", 1.3); [1, -1].forEach(function(z){ M.line(ctx, [[Xa + nx * 11 * z, ya + ny * 11 * z], [cx + nx * R * z, cy + ny * R * z]], "GR", 1); }); M.cercle(ctx, cx, cy, R, "GR", 2, true);
        D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R - 1.5, 0, 6.2832); ctx.clip(); }); var pg = Math.pow(10, Math.ceil(Math.log10(22 / (U * gr)))), j; for (j = -9; j <= 9; j++){ var gx = cx + j * pg * U * gr; if (Math.abs(gx - cx) < R) M.line(ctx, [[gx, cy - R], [gx, cy + R]], M.pale(ctx, "CL", 0.3), 1); }
        M.line(ctx, [[cx, cy - R], [cx, cy + R]], M.pale(ctx, "EN", 0.6), 1.2, [4, 4]); [-1, 1].forEach(function(z){ var L = []; for (j = 0; j <= 20; j++){ var e = (j || 0.001) / 20 * R / (U * gr) * 1.1; L.push([cx + z * e * U * gr, cy - (d.f(a + z * e) - d.lg) * Uy * gr]); } M.line(ctx, L, "EN", 3); });
        P.forEach(function(q){ var e = q[1] * U * gr; if (e < R * 1.2) M.pt(ctx, cx + q[0] * e, cy - (d.f(a + q[0] * q[1]) - d.lg) * Uy * gr, q[2], 6.5); }); if (d.fa != null) M.pt(ctx, cx, cy, "EN", 6); else M.cercle(ctx, cx, cy, 7, "EN", 2.2, true); ctx.restore(); M.cercle(ctx, cx, cy, R, "GR", 2);
        M.T(ctx, "loupe × " + D.fx(gr >= 100 ? Math.round(gr / 10) * 10 : Math.round(gr), 0), A.R + 14, cy - R - 13, {s:15, st:"i", c:"GR", a:"right"}); ctx.restore(); }
      /* tableau de valeurs : il se remplit de l'extérieur vers le milieu */
      var TL = 18, TR = W - 18, lb = 44, cw = (TR - TL - lb) / 7, y1 = 492, y2 = 522, yl = 560, mid = TL + lb + cw * 3.5, col = function(j){ return TL + lb + cw * (j + 0.5); }; [y1 - 17, y1 + 15, y2 + 16].forEach(function(y, j){ M.line(ctx, [[TL, y], [TR, y]], "EN", j === 1 ? 0.9 : 1.6); }); M.T(ctx, "*x*", TL + 6, y1, {s:17}); M.T(ctx, "*f*(*x*)", TL + 6, y2, {s:17});
      [[-1, [0, 1, 2], hL, "BL", sL], [1, [6, 5, 4], hR, "OR", sR]].forEach(function(q){ if (!q[4]) return; q[1].forEach(function(j, i){ var e = Math.pow(10, -i), x = a + q[0] * e; M.T(ctx, D.nz(x, 2), col(j), y1, {s:16, c:q[3], a:"center", mx:cw - 6}); if (q[2] <= e * 1.02) M.T(ctx, fmt(d.f(x), d.d), col(j), y2, {s:16, c:q[3], a:"center", mx:cw - 6}); else M.T(ctx, "?", col(j), y2, {s:16, c:"CL", a:"center"}); }); });
      M.T(ctx, String(a), mid, y1, {s:17, st:"b", a:"center"}); var fc = on && t < 15.2 ? "?" : d.fa != null ? D.nz(d.fa, 2) : "—"; M.T(ctx, fc, mid, y2, {s:17, c:fc === "?" ? "CL" : "EN", a:"center"});
      if (sL && hL < 0.35) M.fl(ctx, col(0), yl, D.lerp(col(0), mid - (eg ? 28 : 50), D.u(-Math.log10(hL), 0.3, 1.95)), yl, "BL", 2, 10); if (sR && hR < 0.35) M.fl(ctx, col(6), yl, D.lerp(col(6), mid + (eg ? 28 : 50), D.u(-Math.log10(hR), 0.3, 1.95)), yl, "OR", 2, 10);
      if (vu || !on){ if (eg && !un) M.T(ctx, nf(d.lg), mid, yl, {s:22, st:"b", c:"RO", a:"center"}); else { if (sL) M.T(ctx, nf(d.lg), un ? mid : mid - 28, yl, {s:19, st:"b", c:"BL", a:"center"}); if (sR) M.T(ctx, nf(d.ld), un ? mid : mid + 28, yl, {s:19, st:"b", c:"OR", a:"center"}); if (!un) M.T(ctx, "≠", mid, yl, {s:17, c:"RO", a:"center"}); } }
      M.leg(ctx, W, H - 24, [["à gauche de " + a, "BL"], ["à droite de " + a, "OR"], [eg || un ? "limite" : "désaccord", "RO"]], mob ? 15 : 16); V.end();
      /* cases */
      var fL = d.f(a - hL), fR = d.f(a + hR); ro.set(0, sL ? fmt4(fL) : "masqué"); ro.set(1, sR ? fmt4(fR) : "masqué"); ro.set(2, vu ? nf(d.lg) : "?"); ro.set(3, vu ? nf(d.ld) : "?");
      var fa = d.fa != null ? "f(" + a + ") = " + D.nz(d.fa, 2) + ", mais la limite n'en a pas besoin." : "f(" + a + ") n'existe pas : " + d.q + "."; nt(on ? "f(x) = (x² − 4)/(x − 2). Pour x ≠ 2, on simplifie : f(x) = x + 2. " + (vu ? "Près de 2, f(x) est donc proche de 4." : "") : "h = " + D.nz(Math.pow(10, -s.value), 3) + " : x va de " + D.nz(a - hL, 3) + " à " + D.nz(a + hR, 3) + ". " + fa + " " + (eg ? "Les deux côtés s'accordent : <b>limite " + nf(d.lg) + "</b>." : "Les deux côtés se contredisent : <b>pas de limite en " + a + "</b>."), !on && !eg ? "warn" : ""); }
    function fmt4(v){ var r = D.nz(v, 4); return (Math.abs(v - Math.round(v * 1e4) / 1e4) < 1e-9 ? "" : "≈ ") + r; }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (auto){ var z = Math.min(2.5, s.value + dt * 0.4); hz += dt * 0.4; z = Math.min(2.5, hz); s.set(Math.round(z * 10) / 10); hL = hR = Math.pow(10, -z); if (z >= 2.5) auto = 0; } if (!auto) hz = 0; render(); }).play(); var hz = 0; drive(0);
  }
});
})();
/* </v8 m5-c03-approche> */

/* 2. Limite en l'infini */
var IN = {
  a:{n:"(2x + 1)/(x − 1)", f:function(x){ return Math.abs(x - 1) < 1e-12 ? NaN : (2*x + 1)/(x - 1); }, lp:2, lm:2, y0:-2, y1:6},
  b:{n:"(3x² + x)/(x² + 4)", f:function(x){ return (3*x*x + x)/(x*x + 4); }, lp:3, lm:3, y0:-1, y1:5},
  c:{n:"5x/(x² + 1)", f:function(x){ return 5*x/(x*x + 1); }, lp:0, lm:0, y0:-3, y1:3},
  d:{n:"x² − 5x", f:function(x){ return x*x - 5*x; }, lp:Infinity, lm:Infinity, y0:-10, y1:60},
  e:{n:"√(x² + 1) − x", f:function(x){ return Math.sqrt(x*x + 1) - x; }, lp:0, lm:Infinity, y0:-1, y1:6}
};
var EPS = [0.5, 0.2, 0.1, 0.05, 0.02, 0.01, 0.005, 0.001];
/* <v8 m5-c03-infini> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un drone vole à la hauteur f(x) ; le couloir L ± ε dit à partir de quel x il n'en sort plus */
var Q = D.Q, H = 620, BL = "#1a5fa8", VE = "#0f7a5c", OR = "#c2560a";
var IN = {
  a:{n:"(2x + 1)/(x − 1)", f:function(x){ return Math.abs(x - 1) < 1e-12 ? NaN : (2*x + 1)/(x - 1); }, lp:2, lm:2},
  b:{n:"(3x² + x)/(x² + 4)", f:function(x){ return (3*x*x + x)/(x*x + 4); }, lp:3, lm:3},
  c:{n:"5x/(x² + 1)", f:function(x){ return 5*x/(x*x + 1); }, lp:0, lm:0},
  d:{n:"x² − 5x", f:function(x){ return x*x - 5*x; }, lp:Infinity, lm:Infinity},
  e:{n:"√(x² + 1) − x", f:function(x){ return x > 1e4 ? 0.5 / x : Math.sqrt(x*x + 1) - x; }, lp:0, lm:Infinity}
}, EPS = [0.5, 0.2, 0.1, 0.05, 0.02, 0.01, 0.005, 0.001];
function nf(v){ return v === Infinity ? "+∞" : v === -Infinity ? "−∞" : D.nz(v, 3); }
/* plus petit u à partir duquel |g(u) − L| < ε pour toujours : on revient de l'infini, puis on affine */
function seuil(g, L, e){ var j, a, b, m, i; for (j = 2800; j >= 0; j--){ a = Math.pow(10, j / 400); if (!(Math.abs(g(a) - L) < e)){ b = Math.pow(10, (j + 1) / 400); for (i = 0; i < 40; i++){ m = (a + b) / 2; if (Math.abs(g(m) - L) < e) b = m; else a = m; } return b; } } for (j = 200; j >= 0; j--){ a = j / 200; if (!(Math.abs(g(a) - L) < e)){ b = a + 0.005; for (i = 0; i < 30; i++){ m = (a + b) / 2; if (Math.abs(g(m) - L) < e) b = m; else a = m; } return b; } } return 0; }
SFA.sim({
  id:"m5-c03-infini", ch:"c03", tag:"Classique",
  titre:"Vers l'infini : la courbe s'aplatit-elle ?",
  resume:"Un drone vole à la hauteur f(x). Atteindra-t-il la hauteur 2 ? Jamais, mais il finit par rester dans un couloir aussi fin qu'on veut autour de 2.",
  but:"Glisse le drone pour le faire avancer, glisse le bord vert du couloir (dans la carte) pour changer ε, ou glisse la maquette pour la tourner. À partir de quel x le drone reste-t-il dans le couloir L ± ε ? Essaie aussi vers −∞.",
  aRetenir:"lim f(x) = L en +∞ signifie que f(x) s'approche de L autant qu'on veut pour x assez grand ; la droite y = L est alors asymptote horizontale. Les limites en +∞ et en −∞ peuvent être différentes.",
  piege:"Une fraction rationnelle n'a pas toujours pour limite le rapport des coefficients : cela dépend des degrés. deg num < deg den : limite 0 ; égaux : rapport des coefficients dominants ; deg num > deg den : infinie.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.5, T0 = 0, G = {}, drag = "", orb = Q.orbite(c), vue = {a:0, e:0}, uP = 20, vol = 0, zoom = 0, eV = 0.05, XV = 20, cou = 1, memo = {};
    var sel = k.select("Fonction", Object.keys(IN).map(function(q){ return [q, IN[q].n]; }), "a", function(){ stop(); vol = 1; uP = 0; }), sens = k.seg("Sens", [["P", "vers +∞"], ["M", "vers −∞"]], "P", function(){ stop(); vol = 1; uP = 0; });
    var X = k.slider("X (fenêtre [−X ; X])", 5, 200, 5, 20, "", function(){ stop(); zoom = 0; vol = 0; uP = X.value; }), ei = k.slider("Finesse de ε (0 grand … 7 minuscule)", 0, 7, 1, 3, "", function(){ stop(); });
    k.button("▶ Zoom arrière (x → ∞)", function(){ stop(); X.set(5); XV = 5; uP = 5; vol = 0; zoom = 1; }, true);
    var demo = D.demo(k, function(){ sel.set("a"); sens.set("P"); zoom = 0; orb.remet(); drive(0); }), ro = k.readouts(["f(X)", "f(−X)", "ε", "Dans le couloir dès"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); cou = 1; uP = Math.min(uP, X.value); } }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ cou = D.ease(D.u(t, 7.2, 8.4)); eV = Math.pow(10, va(t, [[12.9, Math.log10(0.5)], [14.6, Math.log10(0.05)]])); XV = va(t, [[13.2, 20], [15, 100]]); uP = t < 7.2 ? D.lerp(3.6, 20, D.ease(D.u(t, 0.2, 7)) * 0.55 + 0.45 * D.u(t, 0.2, 7)) : va(t, [[14.2, 20], [16.6, 100]]); var x = Math.round(XV / 5) * 5, b = 0; if (X.value !== x) X.set(x); EPS.forEach(function(v, i){ if (Math.abs(Math.log(v / eV)) < Math.abs(Math.log(EPS[b] / eV))) b = i; }); if (ei.value !== b) ei.set(b); }
    var TI = [[0, [["Atteindra-t-il la hauteur "], ["2", VE], [" ?"]]],
      [3.3, "Il descend de moins en moins vite", ["sa hauteur : f(x) = (2x + 1)/(x − 1)"]],
      [7.1, [["On place un "], ["couloir", VE], [" autour de 2"]]],
      [9.4, [["Dès "], ["x = 7", OR], [", il n'en sort plus"]], ["il reste entre 1,5 et 2,5 pour toujours", "entre 1,5 et 2,5 pour toujours"]],
      [12.8, "Couloir dix fois plus fin"],
      [16.8, [["Il y entre aussi, "], ["dès x = 61", OR]], ["il reste entre 1,95 et 2,05 pour toujours", "entre 1,95 et 2,05 pour toujours"]],
      [20.4, [["Jamais "], ["2", VE], [", mais aussi près qu'on veut"]], ["la limite de f(x) en +∞ est 2"]]];
    /* ---- gestes ---- */
    function pres(p){ var A = G.A; if (G.d && Math.hypot(p.x - G.d[0], p.y - G.d[1]) < 30) return "d"; if (A && p.y > 412){ if (G.L != null && p.x > A.L - 6 && p.x < A.R + 6 && Math.min(Math.abs(p.y - A.Y(G.L + G.e)), Math.abs(p.y - A.Y(G.L - G.e))) < 13) return "e"; return p.x > A.L - 8 && p.x < A.R + 8 && p.y > A.T - 10 ? "g" : ""; } return ""; }
    c.pointer(function(ty, z){ var p = V.pt(z), h = drag || pres(p); if (orb.geste(ty, p, h || p.y > 412)) return; if (ty === "move"){ c.cv.style.cursor = h === "e" ? "ns-resize" : h ? "ew-resize" : p.y < 412 ? "grab" : "default"; return; }
      if (ty === "down" && h){ stop(); drag = h; vol = zoom = 0; G.y0 = p.y; G.e0 = EPS[ei.value]; } if (drag && ty === "drag"){ var A = G.A, d, b = 0, e; if (drag === "e"){ e = D.clamp(G.e0 * Math.exp((p.y - G.y0) * G.sg / 45), 0.0008, 0.6); EPS.forEach(function(v, i){ if (Math.abs(Math.log(v / e)) < Math.abs(Math.log(EPS[b] / e))) b = i; }); ei.set(b); } else if (drag === "g") uP = D.clamp(A.ix(p.x), 0.2, X.value); else { d = [G.v[1][0] - G.v[0][0], G.v[1][1] - G.v[0][1]]; uP = D.clamp(((p.x - G.v[0][0]) * d[0] + (p.y - G.v[0][1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]) * X.value, 0.2, X.value); } }
      if (ty === "down" && drag === "e") G.sg = Math.abs(p.y - G.A.Y(G.L + G.e)) < Math.abs(p.y - G.A.Y(G.L - G.e)) ? -1 : 1; if (ty === "up") drag = ""; });
    /* drone : quatre bras, quatre hélices, un corps */
    function drone(x, Y, a, b, z0, k){ var n = Y.n, r = 0.125 * k, z = z0 - 0.031 * k, br = [[-r, -r], [r, -r], [-r, r], [r, r]]; Y.trie(x, br.map(function(q){ return [q[0], q[1], function(){ Y.tige(x, [a, b, z + 0.03 * k], [a + q[0], b + q[1], z + 0.045 * k], 0.026 * k, n ? "#9db2d0" : "#3a4f6e"); Y.cyl(x, a + q[0], b + q[1], z + 0.03 * k, 0.02 * k, 0.04 * k, n ? "#7f97ba" : "#22344f"); Y.disque(x, a + q[0], b + q[1], z + 0.075 * k, 0.088 * k, n ? "#cfe0f6" : "#5f7fa8", 0.30); var an = T0 * 17 + q[0] * 9, c1 = Math.cos(an) * 0.085 * k, s1 = Math.sin(an) * 0.085 * k; D.line(x, [Y.I(a + q[0] - c1, b + q[1] - s1, z + 0.075 * k), Y.I(a + q[0] + c1, b + q[1] + s1, z + 0.075 * k)], n ? "#eaf2ff" : "#22344f", 1.6); }]; })); Y.boite(x, a - 0.062 * k, b - 0.052 * k, z, 0.124 * k, 0.104 * k, 0.062 * k, n ? ["#8fc0ff", "#3f7fca", "#2f6db5"] : ["#4b93e0", "#1f63b0", "#174f8c"]); Y.boite(x, a + 0.03 * k, b - 0.03 * k, z + 0.062 * k, 0.022 * k, 0.06 * k, 0.016 * k, "#eaf2fb"); }
    function sapin(x, Y, a, b, h){ var n = Y.n ? ["#3d8a68", "#2a6b50", "#1a4636"] : ["#5fba87", "#379663", "#1f6a47"]; Y.ombre(x, a, b, h * 0.24, 0.2); Y.tige(x, [a, b, 0], [a, b, h * 0.25], h * 0.08, Y.n ? "#5a4230" : "#8a5f3b"); [[0.16, 0.6, 0.27], [0.4, 0.82, 0.21], [0.62, 1, 0.14]].forEach(function(e){ var p = Y.I(a, b, e[0] * h), t = Y.I(a, b, e[1] * h), rx = e[2] * h * Y.rx, ry = e[2] * h * Y.ry; x.beginPath(); x.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); x.lineTo(t[0], t[1]); x.closePath(); x.fillStyle = D.lin(x, p[0] - rx, 0, p[0] + rx, 0, [[0, n[0]], [0.45, n[1]], [1, n[2]]]); x.fill(); }); }
    function pasx(m){ return D.nice(m / 4.2); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), d = IN[sel.value], sg = sens.value === "P" ? 1 : -1, g = function(u){ return d.f(sg * u); }, L = sg > 0 ? d.lp : d.lm, fin = isFinite(L), XX = XV, e = eV, u = D.clamp(uP, 0.05, XX), i, cle = sel.value + sg + e.toFixed(9), u0 = fin ? (memo.k === cle ? memo.v : (memo.k = cle, memo.v = seuil(g, L, e))) : 0, inf = sg > 0 ? "+∞" : "−∞";
      /* hauteurs montrées : autour de L, ou de 0 à f(X) si la limite est infinie */
      var y0, y1; if (fin){ y0 = L - 1; y1 = L + 1.15; } else { var mx = g(XX), mn = sel.value === "d" && sg > 0 ? -6.25 : 0; y0 = Math.min(mn, -0.02 * mx); y1 = Math.max(mx * 1.04, 1); }
      var SS = Math.min(W / 3.95, 130), CY = 390 - 0.8 * SS, HZ = D.clamp((CY - 0.378 * SS - 108) / SS, 0.9, 1.85), A0 = -1.42, AL = 2.70, ga = function(u){ return A0 + AL * u / XX; }, gz = function(y){ return (y - y0) / (y1 - y0) * HZ; }, ub = 0;   /* début visible du vol : la dernière entrée dans la fenêtre de hauteurs */
      if (fin) ub = seuil(g, L + 0.075, 1.0749); if (ub > XX) ub = XX; if (u < ub) u = ub; var hv = g(u);
      Q.fond(ctx, c.W, c.H); var ux = function(v){ return D.nz(sg * v, v < 10 ? 2 : v < 100 ? 1 : 0); }, ue = function(v){ return "x " + (Math.abs(v - Math.round(v * 100) / 100) < 1e-5 && (v < 10 || Math.abs(v - Math.round(v)) < 1e-5) ? "= " : "≈ ") + ux(v); }, hors = fin && u0 > XX;
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (!fin) Q.head(ctx, W, [["Limite en " + inf + " : "], ["+∞", OR]], "le drone monte sans fin : aucun couloir ne le retient"); else Q.head(ctx, W, hors ? [["Pas encore dans le couloir"]] : [["Dans le couloir "], ["dès " + ue(u0), OR]], hors ? ["il y entre à " + ue(u0) + " : agrandis la fenêtre X", "il faut aller jusqu'à " + ue(u0)] : ["limite en " + inf + " : " + nf(L) + ", à " + D.nz(e, 3) + " près", "limite " + nf(L) + ", à " + D.nz(e, 3) + " près"]);
      vue.a = D.clamp(orb.a - 0.42, -0.74, 0.7); vue.e = orb.e; var CX = W / 2, PX = [[-1.5, 0, HZ + 0.05], [1.5, 0, HZ + 0.05], [-1.62, 0, 0.5], [-1.5, 0.42, -0.14], [1.5, 0.42, -0.14], [-1.5, 0.42, 0], [1.5, -0.42, 0]], Y = Q.cadre(SS, CX, CY, dk, vue, PX, W, 92, 404, 10), I = Y.I, z = gz(hv), a = ga(u), kd = D.clamp(Math.pow(20 / XX, 0.38), 0.5, 1.15);
      Q.scene(ctx, function(){ Y.socle(ctx, -1.5, 1.5, -0.42, 0.42, {sol:"herbe", ep:0.14, pas:0.21});
        /* graduations de x au sol */
        var px = pasx(XX); for (i = 0; i <= XX + 1e-6; i += px) (function(i){ var q = ga(i), fi = i > XX * 0.97, tx = (i ? "" : "x = ") + D.nz(sg * i, 0), lt = tx.length * 0.088 + 0.05, qs = ga(u0); D.line(ctx, [I(q, 0.25, 0), I(q, 0.42, 0)], dk ? "#8fb39a" : "#4f7d3c", 1.6); if (fin && !(u0 > XX) && cou > 0.01 && qs > (fi ? q - lt : q - 0.02) && qs < (fi ? q + 0.02 : q + lt)) return; if (!fi && i + px > XX * 0.97 && tx.length > 3 && px * AL / XX < 0.75) return; Y.plan(ctx, [q + 0.02, 0.325, 0], [1 / 100, 0, 0], [0, 1 / 100, 0], function(x){ x.font = D.font(14.5, 800); x.textAlign = fi ? "right" : "left"; x.textBaseline = "middle"; x.fillStyle = dk ? "#cfe6d4" : "#2d5220"; x.fillText(tx, fi ? -5 : 2, 1); }); })(i);
        var ht = 0.21 * D.clamp(Math.pow(20 / XX, 0.3), 0.55, 1.15); Y.trie(ctx, [[-1.3, -0.25], [-0.62, -0.29], [0.24, -0.27], [1.05, -0.29]].map(function(q, j){ return [q[0], q[1], function(){ sapin(ctx, Y, q[0], q[1], ht * (j % 2 ? 1.1 : 0.9)); }]; }));
        /* deux mâts gradués ; le fil vert est tendu à la hauteur L, dans le plan du vol */
        var mat = function(a){ Y.ombre(ctx, a, 0, 0.03, 0.25); Y.tige(ctx, [a, 0, 0], [a, 0, HZ + 0.05], 0.022, dk ? "#9db2d0" : "#5f7088"); }; mat(A0); mat(1.45); var py = fin ? 1 : D.nice((y1 - y0) / 3.2), v; for (v = Math.ceil((fin ? y0 + 0.01 : 0) / py) * py; v < y1; v += py){ var s = fin && Math.abs(v - L) < 1e-9, p = I(A0, 0, gz(v)), p2 = I(1.45, 0, gz(v)); D.line(ctx, [[p[0] - 5, p[1]], [p[0] + 5, p[1]]], dk ? "#cfe0f6" : "#2c3f5c", 2); D.line(ctx, [[p2[0] - 5, p2[1]], [p2[0] + 5, p2[1]]], dk ? "#cfe0f6" : "#2c3f5c", 2); if (s) D.line(ctx, [p, p2], dk ? "#5fd39a" : VE, 2, [7, 4]); if (fin || v) D.T(ctx, D.nz(v, 1), fin ? p[0] - 9 : p[0] + 9, p[1], {s:s ? 18 : 14, w:800, c:s ? (dk ? "#5fd39a" : VE) : dk ? "#a3aec0" : "#48617f", a:fin ? "right" : "left"}); }
        /* couloir de verre : fond, vol, devant */
        var vc = fin && !hors && cou > 0.01, c0 = ga(D.clamp(u0, 0, XX)), c1 = 1.5, z0 = gz(L - e), z1 = gz(L + e), B = 0.19, gl = dk ? "#3fd39a" : "#1f9d72", j, zc = (z0 + z1) / 2; z0 = zc + (z0 - zc) * cou; z1 = zc + (z1 - zc) * cou; var ar = function(L2, w){ D.line(ctx, L2.map(function(q){ return I(q[0], q[1], q[2]); }), D.rgba(gl, 0.85 * cou), w); };
        if (vc){ Y.poly(ctx, [[c0, -B, z0], [c1, -B, z0], [c1, B, z0], [c0, B, z0]], gl, 0.20 * cou); Y.poly(ctx, [[c0, -B, z0], [c1, -B, z0], [c1, -B, z1], [c0, -B, z1]], gl, 0.22 * cou); ar([[c0, B, z0], [c0, -B, z0], [c0, -B, z1], [c0, B, z1]], 1.6); ar([[c0, -B, z1], [c1, -B, z1]], 1.2); ar([[c0, -B, z0], [c1, -B, z0]], 1.2); }
        /* ombre, fil à plomb, chemin parcouru */
        Y.disque(ctx, a + 0.02, 0.02, 0.002, 0.13 * kd, dk ? "#04101f" : "#274517", 0.30); D.line(ctx, [I(a, 0, 0.01), I(a, 0, z)], dk ? "#9db7dc" : "#48617f", 1.3, [3, 4]); var P = [], n = 150; for (i = 0; i <= n; i++){ v = ub + (XX - ub) * Math.pow(i / n, 1.6); var q = I(ga(v), 0, gz(g(v))); P.push([q, v]); } D.line(ctx, P.map(function(q){ return q[0]; }), D.rgba(dk ? "#7db2ff" : BL, 0.32), 2, [5, 4]); var PP = P.filter(function(q){ return q[1] < u; }).map(function(q){ return q[0]; }); PP.push(I(a, 0, z)); if (PP.length > 1) D.line(ctx, PP, dk ? "#7db2ff" : BL, 3.4);
        drone(ctx, Y, a, 0, z, kd);
        if (vc){ Y.poly(ctx, [[c0, B, z0], [c1, B, z0], [c1, B, z1], [c0, B, z1]], gl, 0.17 * cou); Y.poly(ctx, [[c0, -B, z1], [c1, -B, z1], [c1, B, z1], [c0, B, z1]], gl, 0.12 * cou); ar([[c0, B, z0], [c0, B, z1]], 2); ar([[c0, B, z1], [c1, B, z1]], 1.8); ar([[c0, B, z0], [c1, B, z0]], 1.8); ar([[c1, -B, z1], [c1, B, z1], [c1, B, z0]], 1.6); for (j = c0 + 0.36; j < c1 - 0.1; j += 0.36) ar([[j, B, z0], [j, B, z1], [j, -B, z1]], 1); }
        G.d = I(a, 0, z); G.v = [I(ga(0), 0, z), I(ga(XX), 0, z)]; G.c0 = vc ? I(c0, B, 0) : null; if (vc){ D.line(ctx, [I(c0, B, z0), I(c0, B, 0)], dk ? "#ffa25c" : OR, 2, [5, 4]); D.line(ctx, [I(c0, -0.1, 0.003), I(c0, 0.42, 0.003)], dk ? "#ffa25c" : OR, 3); } });
      if (!on && !drag) D.appel(ctx, G.d[0], G.d[1], 24, BL, T0);
      /* étiquettes : hauteur du drone, seuil */
      var oc = D.nz(hv, Math.abs(hv) >= 100 ? 0 : 3); Q.tag(ctx, fin ? G.d[0] + 26 : Math.max(G.d[0] + 26, I(A0, 0, 0)[0] + 118), Math.max(100, G.d[1] - 62), [["f(x) " + (Math.abs(hv - D.clamp(+hv.toFixed(Math.abs(hv) >= 100 ? 0 : 3), -1e9, 1e9)) < 1e-9 ? "= " : "≈ ") + oc, BL, 15.5]], G.d[0], G.d[1] - 14 * kd, W);
      if (G.c0 && (on ? t >= 9.4 && (t < 12.8 || t >= 16.8) : true)) { var s0 = I(ga(u0), 0.42, 0); Q.tag(ctx, D.clamp(s0[0] - 54, 60, W - 60), Math.min(396, s0[1] + 30), [[ue(u0), OR, 15.5]], s0[0], s0[1] + 1, W); }
      if (!SFA.studio && !(G.c0 && I(ga(u0), 0.42, 0)[1] > 340 && I(ga(u0), 0.42, 0)[0] < 320)) orb.conseil(ctx, 96, 398, T0);
      /* carte : la même courbe, grossie autour de L */
      var yc = 418, x0 = 14, hr = fin ? 3.1 * (on ? e : e) : 0, T = yc + 40, Bb = H - 46, ya = fin ? L - hr : y0, yb = fin ? L + hr : y1, yt, xt = []; Q.carte(ctx, x0, yc, W - 28, H - yc - 14); for (i = 0; i <= XX + 1e-6; i += pasx(XX)) xt.push([i, D.nz(sg * i, 0)]);
      if (fin) yt = [[L - e, D.nz(L - e, 3)], [L, D.nz(L, 3)], [L + e, D.nz(L + e, 3)]]; else { yt = []; var py2 = D.nice((y1 - y0) / 3); for (i = 0; i < y1; i += py2) yt.push([i, D.nz(i, 1)]); } var fl = on && e < 0.499 && e > 0.0501; if (fl) yt = [[L, D.nz(L, 3)]];
      var A = G.A = D.plot(ctx, {L:x0 + 58, R:W - 34, T:T, B:Bb, x0:0, x1:XX, y0:ya, y1:yb, xt:xt, yt:yt}); G.L = fin && cou > 0.5 ? L : null; G.e = e; D.T(ctx, "x", A.R + 12, Bb - 9, {s:14, w:800, c:D.MUT});
      var op = fin ? cou : 0; D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T - 2, A.R - A.L, A.B - A.T + 2); ctx.clip(); if (fin){ ctx.globalAlpha = op; ctx.fillStyle = D.rgba(dk ? "#3fd39a" : "#1f9d72", 0.17); ctx.fillRect(A.L, A.Y(L + e), A.R - A.L, A.Y(L - e) - A.Y(L + e)); D.line(ctx, [[A.L, A.Y(L + e)], [A.R, A.Y(L + e)]], dk ? "#5fd39a" : VE, 1.6); D.line(ctx, [[A.L, A.Y(L - e)], [A.R, A.Y(L - e)]], dk ? "#5fd39a" : VE, 1.6); ctx.globalAlpha = 1; D.line(ctx, [[A.L, A.Y(L)], [A.R, A.Y(L)]], dk ? "#5fd39a" : VE, 1.5, [6, 5]); }
        var P = [], v, w; for (i = 0; i <= 260; i++){ v = XX * Math.pow(i / 260, 1.7); if (v > u) break; w = g(v); if (isFinite(w) && v >= (fin ? ub * 0.5 : 0)) P.push([A.X(v), D.clamp(A.Y(w), -900, 1500)]); } P.push([A.X(u), D.clamp(A.Y(hv), -900, 1500)]); D.line(ctx, P, dk ? "#7db2ff" : BL, 3); if (fin && !hors && op > 0.5 && (on ? t >= 9.4 && (t < 12.8 || t >= 16.8) : true)) D.line(ctx, [[A.X(u0), A.T], [A.X(u0), A.B]], dk ? "#ffa25c" : OR, 2, [5, 4]); ctx.restore(); });
      if (A.Y(hv) > A.T - 4 && A.Y(hv) < A.B + 1) D.dot(ctx, A.X(u), A.Y(hv), BL, 6); D.T(ctx, fin ? "loupe autour de " + nf(L) : "hauteur f(x)", x0 + 16, yc + 19, {s:14.5, w:800, c:BL, a:"left"}); if (op > 0.9 && !fl) D.T(ctx, (on ? "" : "↕ ") + "couloir " + nf(L) + " ± " + D.nz(e, 3), W - 32, yc + 19, {s:14.5, w:800, c:VE, a:"right"}); V.end();
      /* cases et note */
      var XS = X.value, eS = EPS[ei.value], ok = !on || (t >= 9.4 && (t < 12.8 || t >= 16.8)), v4 = function(v){ var q = D.nz(v, 4); return (Math.abs(v - +v.toFixed(4)) < 1e-9 ? "" : "≈ ") + q; }, st = fin ? (on ? u0 : seuil(g, L, eS)) : 0; ro.set(0, v4(d.f(XS))); ro.set(1, v4(d.f(-XS))); ro.set(2, on && cou < 0.9 ? "?" : fl ? "?" : D.nz(eS, 3)); ro.set(3, !ok ? "?" : fin ? (st <= 0 ? "toujours" : ue(st)) : "jamais");
      nt(on ? "f(x) = (2x + 1)/(x − 1) = 2 + 3/(x − 1). L'écart à 2 vaut 3/(x − 1) : il diminue sans jamais s'annuler." : "Limite en +∞ : <b>" + nf(d.lp) + "</b> · limite en −∞ : <b>" + nf(d.lm) + "</b>. " + (fin ? "Le couloir va de " + D.nz(L - eS, 3) + " à " + D.nz(L + eS, 3) + " : f(x) y reste " + (sg > 0 ? "après" : "avant") + " " + ue(st) + "." : "Pas de limite finie en " + inf + " : aucun couloir ne peut contenir la courbe.")); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { if (zoom){ XV = Math.min(200, XV + dt * 32); uP = XV; X.set(Math.round(XV / 5) * 5); if (XV >= 200) zoom = 0; } else { XV += (X.value - XV) * Math.min(1, dt * 7); if (Math.abs(XV - X.value) < 0.02) XV = X.value; if (vol){ uP += dt * X.value / 5; if (uP >= X.value){ uP = X.value; vol = 0; } } } eV = Math.exp(D.lerp(Math.log(eV), Math.log(EPS[ei.value]), Math.min(1, dt * 8))); if (Math.abs(eV / EPS[ei.value] - 1) < 0.004) eV = EPS[ei.value]; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c03-infini> */

/* 3. Lever l'indétermination */
var CASES = {
  a:{n:"0/0 : (x² − 9)/(x − 3), x → 3", f:function(x){ return Math.abs(x - 3) < 1e-12 ? NaN : (x*x - 9)/(x - 3); }, a:3, L:6, win:[0, 6, 0, 10],
     st:["On remplace x par 3 : numérateur 0 et dénominateur 0. C'est la forme <b>0/0</b> : on ne peut pas conclure.", "On factorise : x² − 9 = (x − 3)(x + 3).", "On simplifie par (x − 3) : c'est permis car x tend vers 3 sans jamais valoir 3. Il reste f(x) = x + 3.", "On remplace : lim = 3 + 3 = <b>6</b>."]},
  b:{n:"0/0 : (x² − 5x + 6)/(x² − 4), x → 2", f:function(x){ return Math.abs(x - 2) < 1e-12 ? NaN : (x*x - 5*x + 6)/(x*x - 4); }, a:2, L:-0.25, win:[0, 5, -2, 1],
     st:["Pour x = 2 : numérateur 4 − 10 + 6 = 0, dénominateur 4 − 4 = 0 : forme <b>0/0</b>.", "On factorise : x² − 5x + 6 = (x − 2)(x − 3) et x² − 4 = (x − 2)(x + 2).", "On simplifie par (x − 2) : f(x) = (x − 3)/(x + 2).", "On remplace : lim = (2 − 3)/(2 + 2) = <b>−1/4</b>."]},
  c:{n:"0/0 avec racine : (√(x + 4) − 2)/x, x → 0", f:function(x){ return Math.abs(x) < 1e-12 ? NaN : (Math.sqrt(x + 4) - 2)/x; }, a:0, L:0.25, win:[-3, 6, 0, 0.6],
     st:["Pour x = 0 : (2 − 2)/0 = 0/0, forme <b>0/0</b>.", "On multiplie numérateur et dénominateur par le conjugué √(x + 4) + 2.", "Au numérateur : (√(x + 4) − 2)(√(x + 4) + 2) = (x + 4) − 4 = x. Donc f(x) = x / (x·(√(x + 4) + 2)) = 1/(√(x + 4) + 2).", "On remplace : lim = 1/(2 + 2) = <b>1/4</b>."]},
  d:{n:"∞/∞ : (3x² − x + 1)/(5x² + 2), x → +∞", f:function(x){ return (3*x*x - x + 1)/(5*x*x + 2); }, a:Infinity, L:0.6, win:[0, 30, 0, 1],
     st:["Quand x → +∞, le numérateur et le dénominateur tendent vers +∞ : forme <b>∞/∞</b>.", "On met x² (plus haut degré) en facteur : f(x) = x²(3 − 1/x + 1/x²) / (x²(5 + 2/x²)).", "On simplifie par x² : f(x) = (3 − 1/x + 1/x²)/(5 + 2/x²).", "Quand x → +∞, 1/x et 1/x² tendent vers 0 : lim = <b>3/5</b>."]},
  e:{n:"∞ − ∞ : √(x² + x) − x, x → +∞", f:function(x){ return Math.sqrt(x*x + x) - x; }, a:Infinity, L:0.5, win:[0, 30, 0, 0.7],
     st:["√(x² + x) → +∞ et x → +∞ : forme <b>∞ − ∞</b> (ce n'est pas 0 !).", "On multiplie par le conjugué √(x² + x) + x : le numérateur devient (x² + x) − x² = x.", "f(x) = x / (√(x² + x) + x). Pour x > 0, √(x² + x) = x·√(1 + 1/x), donc f(x) = 1/(√(1 + 1/x) + 1).", "Quand x → +∞, 1/x → 0 : lim = 1/(1 + 1) = <b>1/2</b>."]},
  f:{n:"∞/∞ : (x³ + 1)/(2x² + x), x → +∞", f:function(x){ return Math.abs(2*x*x + x) < 1e-12 ? NaN : (x*x*x + 1)/(2*x*x + x); }, a:Infinity, L:Infinity, win:[0, 10, 0, 6],
     st:["Numérateur et dénominateur tendent vers +∞ : forme <b>∞/∞</b>.", "On met le plus haut degré en facteur : f(x) = x³(1 + 1/x³) / (x²(2 + 1/x)).", "On simplifie : f(x) = x·(1 + 1/x³)/(2 + 1/x). La fraction (1 + 1/x³)/(2 + 1/x) tend vers 1/2.", "Donc f(x) se comporte comme x/2 : lim = <b>+∞</b>. (Degré du numérateur plus grand : limite infinie.)"]}
};
/* <v8 m5-c03-indetermination> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : le haut et le bas de la fraction tendent vers 0 (ou +∞), on compte combien de fois le bas tient dans le haut, puis on lève la forme étape par étape */
var M = D.M, H = 620, B = "BL", O = "OR", RA = function(t, c){ return {q:[t], c:c}; }, LI = function(b){ return {g:"lim", b:"*x* → " + b}; };
var x4 = "*x* + 4", xx = "*x*^{2} + *x*";
var C = {
  a:{n:"0/0 : (x² − 9)/(x − 3), x → 3", N:function(x){ return x*x - 9; }, K:function(x){ return x - 3; }, a:3, L:6, lt:"6", fo:"0/0", ln:"*x*^{2} − 9", ld:"*x* − 3",
     E:[[LI("3"), {f:[["*x*^{2} − 9", B], ["*x* − 3", O]]}], [LI("3"), {f:[[["(*x* − 3)", B], ["(*x* + 3)", B]], [["*x* − 3", O]]]}], [LI("3"), {f:[[["(*x* − 3)", B], ["(*x* + 3)", B]], [["*x* − 3", O]]]}, " = ", LI("3"), " (*x* + 3)"], [LI("3"), " (*x* + 3) = ", ["6", "RO"]]], cap:["on factorise le haut", "on simplifie par *x* − 3, permis car *x* ≠ 3", "on remplace *x* par 3"], ba:[2, 1, 0, 0],
     st:["On remplace x par 3 : numérateur 0 et dénominateur 0. C'est la forme <b>0/0</b> : on ne peut pas conclure.", "On factorise : x² − 9 = (x − 3)(x + 3).", "On simplifie par (x − 3) : c'est permis car x tend vers 3 sans jamais valoir 3. Il reste f(x) = x + 3.", "On remplace : lim = 3 + 3 = <b>6</b>."]},
  b:{n:"0/0 : (x² − 5x + 6)/(x² − 4), x → 2", N:function(x){ return x*x - 5*x + 6; }, K:function(x){ return x*x - 4; }, a:2, L:-0.25, lt:"−1/4", fo:"0/0", ln:"*x*^{2} − 5*x* + 6", ld:"*x*^{2} − 4",
     E:[[LI("2"), {f:[["*x*^{2} − 5*x* + 6", B], ["*x*^{2} − 4", O]]}], [LI("2"), {f:[[["(*x* − 2)", B], ["(*x* − 3)", B]], [["(*x* − 2)", O], ["(*x* + 2)", O]]]}], [LI("2"), {f:[[["(*x* − 2)", B], ["(*x* − 3)", B]], [["(*x* − 2)", O], ["(*x* + 2)", O]]]}, " = ", LI("2"), {f:[["*x* − 3", B], ["*x* + 2", O]]}], [LI("2"), {f:[["*x* − 3", B], ["*x* + 2", O]]}, " = ", ["−", "RO"], {f:["1", "4"], c:"RO"}]], cap:["on factorise en haut et en bas", "on simplifie par *x* − 2, permis car *x* ≠ 2", "on remplace *x* par 2"], ba:[2, 1, 0, 0],
     st:["Pour x = 2 : numérateur 4 − 10 + 6 = 0, dénominateur 4 − 4 = 0 : forme <b>0/0</b>.", "On factorise : x² − 5x + 6 = (x − 2)(x − 3) et x² − 4 = (x − 2)(x + 2).", "On simplifie par (x − 2) : f(x) = (x − 3)/(x + 2).", "On remplace : lim = (2 − 3)/(2 + 2) = <b>−1/4</b>."]},
  c:{n:"0/0 avec racine : (√(x + 4) − 2)/x, x → 0", N:function(x){ return x / (Math.sqrt(x + 4) + 2); }, K:function(x){ return x; }, a:0, L:0.25, lt:"1/4", fo:"0/0", ln:"√(*x* + 4) − 2", ld:"*x*",
     E:[[LI("0"), {f:[[RA(x4, B), [" − 2", B]], ["*x*", O]]}], [LI("0"), {f:[[["(", B], RA(x4, B), [" − 2)(", B], RA(x4, B), [" + 2)", B]], [["*x* (", O], RA(x4, O), [" + 2)", O]]]}], [LI("0"), {f:[[["*x*", B]], [["*x*", O], [" (", O], RA(x4, O), [" + 2)", O]]]}, " = ", LI("0"), {f:[["1", B], [RA(x4, O), [" + 2", O]]]}], [LI("0"), {f:[["1", B], [RA(x4, O), [" + 2", O]]]}, " = ", {f:["1", "4"], c:"RO"}]], cap:["on multiplie en haut et en bas par le conjugué", "en haut il reste (*x* + 4) − 4 = *x*", "on remplace *x* par 0"], ba:[2, 1, 0, 0],
     st:["Pour x = 0 : (2 − 2)/0 = 0/0, forme <b>0/0</b>.", "On multiplie numérateur et dénominateur par le conjugué √(x + 4) + 2.", "Au numérateur : (√(x + 4) − 2)(√(x + 4) + 2) = (x + 4) − 4 = x. Donc f(x) = x / (x·(√(x + 4) + 2)) = 1/(√(x + 4) + 2).", "On remplace : lim = 1/(2 + 2) = <b>1/4</b>."]},
  d:{n:"∞/∞ : (3x² − x + 1)/(5x² + 2), x → +∞", N:function(x){ return 3*x*x - x + 1; }, K:function(x){ return 5*x*x + 2; }, a:Infinity, L:0.6, lt:"3/5", fo:"∞/∞", ln:"3*x*^{2} − *x* + 1", ld:"5*x*^{2} + 2",
     E:[[LI("+∞"), {f:[["3*x*^{2} − *x* + 1", B], ["5*x*^{2} + 2", O]]}], [LI("+∞"), {f:[[["*x*^{2}", B], [" (3 − 1/*x* + 1/*x*^{2})", B]], [["*x*^{2}", O], [" (5 + 2/*x*^{2})", O]]]}], [LI("+∞"), {f:[[["*x*^{2}", B], [" (3 − 1/*x* + 1/*x*^{2})", B]], [["*x*^{2}", O], [" (5 + 2/*x*^{2})", O]]]}], [LI("+∞"), {f:[["3 − 1/*x* + 1/*x*^{2}", B], ["5 + 2/*x*^{2}", O]]}, " = ", {f:["3", "5"], c:"RO"}]], cap:["on met *x*^{2} en facteur en haut et en bas", "on simplifie par *x*^{2}", "1/*x* et 1/*x*^{2} tendent vers 0"], ba:[2, 1, 0, 0],
     st:["Quand x → +∞, le numérateur et le dénominateur tendent vers +∞ : forme <b>∞/∞</b>.", "On met x² (plus haut degré) en facteur : f(x) = x²(3 − 1/x + 1/x²) / (x²(5 + 2/x²)).", "On simplifie par x² : f(x) = (3 − 1/x + 1/x²)/(5 + 2/x²).", "Quand x → +∞, 1/x et 1/x² tendent vers 0 : lim = <b>3/5</b>."]},
  e:{n:"∞ − ∞ : √(x² + x) − x, x → +∞", N:function(x){ return Math.sqrt(x*x + x); }, K:function(x){ return x; }, dif:1, a:Infinity, L:0.5, lt:"1/2", fo:"∞ − ∞", ln:"√(*x*^{2} + *x*)", ld:"*x*",
     E:[[LI("+∞"), " ", {p:[RA(xx, B), " − ", ["*x*", O]]}], [LI("+∞"), {f:[["(", RA(xx, B), " − ", ["*x*", O], ")(", RA(xx, B), " + ", ["*x*", O], ")"], [RA(xx, B), " + ", ["*x*", O]]]}], [LI("+∞"), {f:["*x*", [RA(xx, B), " + ", ["*x*", O]]]}, " = ", LI("+∞"), {f:["1", [RA("1 + 1/*x*"), " + 1"]]}], [LI("+∞"), {f:["1", [RA("1 + 1/*x*"), " + 1"]]}, " = ", {f:["1", "2"], c:"RO"}]], cap:["on multiplie et on divise par le conjugué", "en haut il reste (*x*^{2} + *x*) − *x*^{2} = *x*", "1/*x* tend vers 0"],
     st:["√(x² + x) → +∞ et x → +∞ : forme <b>∞ − ∞</b> (ce n'est pas 0 !).", "On multiplie par le conjugué √(x² + x) + x : le numérateur devient (x² + x) − x² = x.", "f(x) = x / (√(x² + x) + x). Pour x > 0, √(x² + x) = x·√(1 + 1/x), donc f(x) = 1/(√(1 + 1/x) + 1).", "Quand x → +∞, 1/x → 0 : lim = 1/(1 + 1) = <b>1/2</b>."]},
  f:{n:"∞/∞ : (x³ + 1)/(2x² + x), x → +∞", N:function(x){ return x*x*x + 1; }, K:function(x){ return 2*x*x + x; }, a:Infinity, L:Infinity, lt:"+∞", fo:"∞/∞", ln:"*x*^{3} + 1", ld:"2*x*^{2} + *x*",
     E:[[LI("+∞"), {f:[["*x*^{3} + 1", B], ["2*x*^{2} + *x*", O]]}], [LI("+∞"), {f:[[["*x*^{3}", B], [" (1 + 1/*x*^{3})", B]], [["*x*^{2}", O], [" (2 + 1/*x*)", O]]]}], [LI("+∞"), " ", ["*x*", B], " × ", {f:[["1 + 1/*x*^{3}", B], ["2 + 1/*x*", O]]}], [LI("+∞"), " ", ["*x*", B], " × ", {f:[["1 + 1/*x*^{3}", B], ["2 + 1/*x*", O]]}, " = ", ["+∞", "RO"]]], cap:["on met le plus haut degré en facteur", "on simplifie par *x*^{2}", "*x* tend vers +∞, la fraction vers 1/2"],
     st:["Numérateur et dénominateur tendent vers +∞ : forme <b>∞/∞</b>.", "On met le plus haut degré en facteur : f(x) = x³(1 + 1/x³) / (x²(2 + 1/x)).", "On simplifie : f(x) = x·(1 + 1/x³)/(2 + 1/x). La fraction (1 + 1/x³)/(2 + 1/x) tend vers 1/2.", "Donc f(x) se comporte comme x/2 : lim = <b>+∞</b>. (Degré du numérateur plus grand : limite infinie.)"]}
};
/* nombre lisible : chiffres significatifs, puissance de dix au-delà */
function nb(v, h){ var a = Math.abs(v), e; if (a < 1e-12) return "0"; if (a >= 1e-3 && a < 1e6){ e = Math.max(0, Math.min(6, 3 - Math.floor(Math.log10(a)))); return D.nz(v, e); } e = Math.floor(Math.log10(a) + 1e-9); if (Math.round(a / Math.pow(10, e) * 100) >= 1000) e++; var m = D.nz(v / Math.pow(10, e), 2), p = (e < 0 ? "−" : "") + Math.abs(e); return (m === "1" ? "10" : m === "−1" ? "−10" : m + " × 10") + (h ? "<sup>" + p + "</sup>" : "^{" + p + "}"); }
SFA.sim({
  id:"m5-c03-indetermination", ch:"c03", tag:"Méthode",
  titre:"Lever une forme indéterminée, pas à pas",
  resume:"0 divisé par 0, ça fait combien ? On compte combien de fois le bas tient dans le haut, puis on factorise, on conjugue ou on met le plus haut degré en facteur.",
  but:"Choisis une limite. Glisse le point sur l'axe vers la valeur visée (ou règle z) : le haut et le bas partent tous deux vers 0 (ou +∞), pourtant leur quotient se stabilise. Avance ensuite dans le calcul étape par étape.",
  aRetenir:"0/0 : factoriser (ou conjuguer) et simplifier. ∞/∞ : mettre en facteur le terme de plus haut degré. ∞ − ∞ : multiplier par le conjugué, ou mettre en facteur. Une forme indéterminée n'est jamais « égale à 0 », « égale à 1 » ou « égale à ∞ ».",
  piege:"∞ − ∞ ≠ 0 : √(x² + x) − x tend vers 1/2, pas vers 0. De même 0/0 ≠ 0 et ∞/∞ ≠ 1.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, drag = false, zz = 1, w = 0.16, et = 1;
    var sel = k.select("Limite", Object.keys(C).map(function(q){ return [q, C[q].n]; }), "a", function(){ stop(); zs.set(1); zz = 1; w = cible(); }), zs = k.slider("z : on se rapproche (h = 10^−z, ou x = 10^z)", 0, 5, 0.1, 1, "", function(){ stop(); zz = zs.value; }), st = k.slider("Étape du calcul", 1, 4, 1, 1, "/ 4", function(){ stop(); });
    k.button("Étape suivante", function(){ stop(); st.set(st.value >= 4 ? 1 : st.value + 1); }, true);
    var demo = D.demo(k, function(){ sel.set("a"); drive(0); }), ro = k.readouts(["x", "Numérateur", "Dénominateur", "Quotient (ou différence)"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); zs.set(Math.round(D.clamp(zz, 0, 5) * 10) / 10); zz = zs.value; } }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* w : demi-largeur de la fenêtre (0/0) ; la loupe suit h avec retard, pour qu'on voie d'abord les barres rétrécir */
    function cible(){ return 1.6 * Math.pow(10, -zz); }
    function drive(t){ zz = va(t, [[0.3, 0], [3, 0.26], [3.4, 0.26], [6.4, 1], [8.7, 1], [10.1, 2]]); w = t < 8.7 ? Math.pow(10, va(t, [[7, Math.log10(1.6)], [8.5, Math.log10(0.16)]])) : cible(); et = t < 14.7 ? 1 : t < 17 ? 2 : t < 19.6 ? 3 : 4; var z = Math.round(zz * 10) / 10; if (zs.value !== z) zs.set(z); if (st.value !== et) st.set(et); }
    var TI = [[0, "0 divisé par 0, ça fait combien ?"],
      [3.4, [["Le "], ["haut", B], [" et le "], ["bas", O], [" tendent vers 0"]]],
      [7, "On grossit, puis on compare"],
      [10.2, {l:[[["Le "], ["haut", B], [" vaut environ"]], [["6 fois", "RO"], [" le "], ["bas", O]]]}],
      [14.7, "La preuve : on factorise, on simplifie"],
      [19.6, [["0 sur 0 : ici, la limite est "], ["6", "RO"]], ["il reste *x* + 3, et 3 + 3 = 6"]]];
    function xOf(d){ return isFinite(d.a) ? d.a + Math.pow(10, -zz) : Math.pow(10, zz); }
    c.pointer(function(type, q){ var p = V.pt(q), d = C[sel.value], ok = G.X && p.y > 186 && p.y < 424; if (type === "move"){ c.cv.style.cursor = ok ? "ew-resize" : "default"; return; } if (type === "down" && ok){ stop(); drag = true; } if (drag && (type === "drag" || type === "down")){ var v = G.ix(p.x), z; if (isFinite(d.a)) z = -Math.log10(Math.max(1e-5, v - d.a)); else if (d.dif) z = zz + (p.x - (G.px || p.x)) * 0.008; else z = Math.log10(Math.max(1, v)); if (type === "drag"){ zz = D.clamp(z, 0, 5); zs.set(Math.round(zz * 10) / 10); } G.px = p.x; } if (type === "up"){ if (drag) zz = zs.value; drag = false; } });
    /* traits rouges sur le facteur commun de la fraction n° i de l'équation */
    function barres(ctx, E, i, ja, jb, W, y, e, u){ var s = e.s, k2 = s * 0.84, F = E[i].f, x0 = W / 2 - e.w / 2 + M.eqb(ctx, E.slice(0, i), s).w, a = M.eqb(ctx, F[0], k2), b = M.eqb(ctx, F[1], k2), w = Math.max(a.w, b.w) + s * 0.28; [[F[0], a, ja, y - s * 0.12 - a.d], [F[1], b, jb, y + s * 0.14 + b.h]].forEach(function(q, j){ var v = D.u(u, j * 0.45, 0.55 + j * 0.45), x1 = x0 + s * 0.08 + (w - q[1].w) / 2 + (q[2] ? M.eqb(ctx, q[0].slice(0, q[2]), k2).w : 0), l = M.eqb(ctx, [q[0][q[2]]], k2).w; if (v > 0) M.line(ctx, [[x1, q[3] + k2 * 0.38], [x1 + l * v, q[3] + k2 * (0.38 - 0.80 * v)]], "RO", 2.2); }); }
    /* titre : sans sous-titre, il est écrit en grand, sur deux lignes s'il le faut (ou {l:[ligne 1, ligne 2]}) */
    function bandeau(ctx, W, big, small, al){ var s = W < 420 ? 25 : 29, m = W - 40, L, i, a, b, w, best = 1e9, N; if (small && small.length){ M.head(ctx, W, big, small, al); return; } function lg(z){ return z.reduce(function(q, p){ return q + M.w(ctx, p[0], s, "b"); }, 0); }
      if (big.l) L = big.l; else if (typeof big === "string" && M.w(ctx, big, s, "b") > m){ N = big.replace(/ ([?:])/g, "\u00a0$1").split(" "); i = big.indexOf(" : ") + 2; if (i < 2) i = big.indexOf(", ") + 1; if (i > 1 && M.w(ctx, big.slice(i + 1), s, "b") <= m) L = [big.slice(0, i), big.slice(i + 1)]; else for (i = 1; i < N.length; i++){ a = N.slice(0, i).join(" "); b = N.slice(i).join(" "); w = Math.max(M.w(ctx, a, s, "b"), M.w(ctx, b, s, "b")); if (w < best){ best = w; L = [a, b]; } } } else L = [big];
      L = L.map(function(z){ return typeof z === "string" ? [[z]] : z; }); while (s > 15 && L.some(function(z){ return lg(z) > m; })) s -= 0.5; ctx.save(); if (al != null) ctx.globalAlpha *= al; L.forEach(function(z, j){ var x = 20; z.forEach(function(p){ x += M.T(ctx, p[0], x, L.length > 1 ? 28 + j * 32 : 42, {s:s, st:"b", c:p[1]}); }); }); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, d = C[sel.value], fin = isFinite(d.a), x = xOf(d), N = d.N(x), K = d.K(x), q = d.dif ? N - K : N / K, i, et0 = on ? et : st.value; if (d.dif) q = x / (Math.sqrt(x * x + x) + x); var vu = !on || t >= 10.2; M.page(ctx, W, H);
      if (on) bandeau(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else if (et0 === 4) M.head(ctx, W, [["La limite est "], [d.lt, "RO"]], "étape 4 sur 4 : la forme est levée"); else M.head(ctx, W, ["Forme indéterminée " + d.fo, "", ""][0], ["étape " + et0 + " sur 4 : " + (et0 === 1 ? "on ne peut pas encore conclure" : et0 === 2 ? "on change l'écriture" : "on simplifie"), "étape " + et0 + " sur 4"]);
      /* l'équation de l'étape et sa légende */
      var E = d.E[et0 - 1], ye = 122; if (et0 === 3 && E.length > 3 && M.eqb(ctx, E, 24).w > W - 36) E = E.slice(0, 2); var e = M.eq(ctx, E, W / 2, ye, {s:mob ? 32 : 36, mx:W - 36}); if (et0 === 3 && d.ba) barres(ctx, E, d.ba[1], d.ba[2], d.ba[3], W, ye, e, on ? D.u(t, 17.3, 18.4) : 1); M.T(ctx, et0 === 1 ? "forme indéterminée " + d.fo : d.cap[et0 - 2], W / 2, 180, {s:16.5, st:"i", c:et0 === 1 ? "RO" : "GR", a:"center", mx:W - 36});
      /* graphe : les deux courbes et, en x, les deux hauteurs à comparer */
      var L = 26, R = W - 26, T = 212, Bo = 392, x0, x1, y0, y1, f2 = fin ? w : 0; if (fin){ x0 = d.a - 0.28 * f2; x1 = d.a + 1.25 * f2; } else if (d.dif){ x0 = x - 1.5; x1 = x + 1; } else { x0 = 0; x1 = 1.22 * x; }
      if (d.dif){ y0 = x - 1.3; y1 = x + 1.3; } else { var m = 0, mi = 0, v; for (i = 0; i <= 12; i++){ v = D.lerp(fin ? d.a : x0, x1, i / 12); m = Math.max(m, d.N(v), d.K(v)); mi = Math.min(mi, d.N(v), d.K(v)); } y1 = m * 1.03; y0 = mi - (m - mi) * (fin ? 0.10 : 0.02); }
      var X = G.X = function(v){ return L + (v - x0) / (x1 - x0) * (R - L); }, Y = function(v){ return Bo - (v - y0) / (y1 - y0) * (Bo - T); }; G.ix = function(p){ return x0 + (p - L) / (R - L) * (x1 - x0); }; var ya = d.dif ? Bo : Y(0), A = {L:L, R:R, T:T, B:Bo, X:X, Y:Y}, px = X(x), sN = N < 0 ? -1 : 1;
      M.fl(ctx, L - 6, ya, R + 10, ya, "EN", 1.4, 9); M.T(ctx, "*x*", R + 8, ya - 13, {s:17, a:"right"});
      M.courbe(ctx, d.N, A, d.dif ? Math.max(0, x0) : x0, x1, M.pale(ctx, B, 0.25), 2.4); M.courbe(ctx, d.K, A, d.dif ? Math.max(0, x0) : x0, x1, M.pale(ctx, O, 0.25), 2.4);
      if (fin){ M.line(ctx, [[X(d.a), T - 6], [X(d.a), Bo + 2]], "GR", 1.2, [5, 5]); M.T(ctx, String(d.a), X(d.a), ya + (sN < 0 ? -13 : 17), {s:16.5, st:"b", a:sN < 0 ? "right" : "center"}); }
      if (d.dif){ M.line(ctx, [[px, Y(K)], [px, ya]], "GR", 1.2, [4, 4]); M.line(ctx, [[px, Y(K)], [px, Y(N)]], "RO", 5); M.T(ctx, "écart " + (vu ? "≈ " + D.nz(q, 4) : ""), px + 12, Y(K) + 24, {s:16, c:"RO"}); M.pt(ctx, px, Y(N), B, 5); M.pt(ctx, px, Y(K), O, 5); }
      else { var lb = 9, o = lb / 2 + 1; [[N, B, -o], [K, O, o]].forEach(function(z){ bar(ctx, px + z[2] - lb / 2, Math.min(ya, Y(z[0])), lb, Math.max(1.5, Math.abs(Y(z[0]) - ya)), z[1]); }); }
      var pro = fin && px - X(d.a) < 52 && sN > 0, lx = pro ? X(d.a) + 15 : D.clamp(px, L + 40, R - 46), la = pro ? "left" : "center"; if (!on) M.poi(ctx, px, ya, "EN", 7, T0); else M.pt(ctx, px, ya, "EN", 4); M.T(ctx, "*x* " + (fin ? (Math.abs(x - +x.toFixed(Math.max(2, Math.ceil(zz)))) < 1e-9 ? "= " : "≈ ") + D.nz(x, Math.max(2, Math.ceil(zz))) : (Math.abs(x - Math.round(x)) < 1e-6 || x > 1e5 ? "= " : "≈ ") + nb(x)), lx, sN < 0 && !d.dif ? D.clamp(Y(N) + 17, ya + 17, Bo + 16) : ya + 17, {s:16, a:la});
      /* noms des courbes, au bord droit */
      if (sel.value === "a"){ var vn = D.lerp(x0, x1, 0.80); M.T(ctx, d.ln, X(vn) - 14, Y(d.N(vn)) - 9, {s:17, c:B, a:"right"}); M.T(ctx, d.ld, R - 2, Y(d.K(x1)) - 15, {s:17, c:O, a:"right"}); }
      else { var xl = fin ? X(d.a) + 14 : L + 2, NL = [[d.ln, B], [d.ld, O]]; if (!d.dif && Math.abs(d.K(x1)) > Math.abs(d.N(x1))) NL.reverse(); NL.forEach(function(z, j){ M.line(ctx, [[xl, T + 4 + j * 24], [xl + 20, T + 4 + j * 24]], M.pale(ctx, z[1], 0.25), 2.6); M.T(ctx, z[0], xl + 27, T + 4 + j * 24, {s:17, c:z[1]}); }); }
      if (fin && 1.6 / w > 1.5) M.T(ctx, "loupe × " + D.fx(1.6 / w >= 99.5 ? Math.round(1.6 / w / 10) * 10 : Math.round(1.6 / w), 0), R + 8, sN < 0 ? T - 8 : Bo + 20 > 400 ? T - 10 : T, {s:15, st:"i", c:"GR", a:"right"});
      /* bande du bas : combien de fois le bas dans le haut ? */
      var bl = 20, bw = W - 40, y2 = 456, y3 = 508, hb = 15, sg = function(v){ return Math.abs(v) < 1e-12 ? " = " : Math.abs(+nbv(v) - v) < (Math.abs(v) >= 1e6 ? 1e-16 : 1e-9) * Math.abs(v) ? " = " : " ≈ "; };
      M.T(ctx, d.ln + sg(N) + nb(N), bl, y2 - 15, {s:16, c:B}); M.T(ctx, d.ld + sg(K) + nb(K), bl, y3 - 15, {s:16, c:O});
      if (d.dif){ var xe = bl + bw * 0.62, u = bw * 0.5; [[y2, xe + q * u, B], [y3, xe, O]].forEach(function(z){ bar(ctx, bl, z[0], z[1] - bl, hb, z[2]); M.line(ctx, [[bl + bw * 0.2 - 3, z[0] + hb + 4], [bl + bw * 0.2 + 5, z[0] - 4]], "FD", 4); }); M.line(ctx, [[xe, y2 - 4], [xe, y3 + hb + 4]], "GR", 1.2, [4, 3]); M.fl(ctx, xe + 1, y3 + hb / 2, xe + q * u, y3 + hb / 2, "RO", 2.2, 9); M.line(ctx, [[xe + q * u, y2], [xe + q * u, y3 + hb + 2]], "RO", 1.2, [4, 3]); }
      else { var aq = Math.abs(q), un = bw / Math.max(aq * 1.02, 1.02), lN = aq * un, n = Math.floor(aq + 1e-9); bar(ctx, bl, y2, lN, hb, B); bar(ctx, bl, y3, un, hb, O); if (aq > 1.0001 && n <= 30) for (i = 1; i <= n; i++) if (i * un < lN - 1) M.line(ctx, [[bl + i * un, y2], [bl + i * un, y2 + hb]], "FD", 2); if (aq > 1.0001 && n <= 30) for (i = 1; i < n; i++) cadre(ctx, bl + i * un, y3, un, hb, O); if (aq < 0.9999) for (i = 1; i * lN < un - 1 && i < 30; i++) M.line(ctx, [[bl + i * lN, y3], [bl + i * lN, y3 + hb]], "FD", 2); }
      var rq = Math.abs(q) >= 1000 ? nb(q) : D.nz(q, 4), si = Math.abs(q - Math.round(q * 1e4) / 1e4) < 1e-9 ? " = " : " ≈ "; M.eq(ctx, [[nb(N), B], d.dif ? " − " : " ÷ ", [K < 0 ? "(" + nb(K) + ")" : nb(K), O], vu ? si : " = ", [vu ? rq : "?", "RO"]], W / 2, 552, {s:mob ? 23 : 26, mx:W - 36});
      M.leg(ctx, W, H - 22, d.dif ? [["premier terme", B], ["second terme", O], ["différence", "RO"]] : [["en haut", B], ["en bas", O], ["quotient", "RO"]], mob ? 15 : 16); V.end();
      /* cases et note */
      ro.set(0, fin ? (Math.abs(x - +x.toFixed(5)) < 1e-9 ? "" : "≈ ") + D.nz(x, 5) : (x > 1e5 - 1 || Math.abs(x - Math.round(x)) < 1e-6 ? "" : "≈ ") + nb(x, 1)); ro.set(1, nb(N, 1)); ro.set(2, nb(K, 1)); ro.set(3, vu ? (Math.abs(q) >= 1000 ? nb(q, 1) : D.nz(q, 4)) : "?");
      var s = ""; for (i = 0; i < et0; i++) s += "<b>" + (i + 1) + ".</b> " + d.st[i] + (i < et0 - 1 ? "<br>" : ""); nt(s, et0 === 4 ? "ok" : ""); }
    function nbv(v){ var a = Math.abs(v), e; if (a >= 1e-3 && a < 1e6){ e = Math.max(0, Math.min(6, 3 - Math.floor(Math.log10(a)))); return v.toFixed(e); } e = Math.floor(Math.log10(a) + 1e-9); return String(+(v / Math.pow(10, e)).toFixed(2) * Math.pow(10, e)); }
    function bar(ctx, x, y, w, h, col){ M.zone(ctx, function(z){ z.rect(x, y, Math.max(1, w), h); }, col, 0.92); }
    function cadre(ctx, x, y, w, h, col){ M.line(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], M.pale(ctx, col, 0.45), 1.2, [3, 3]); }
    k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag){ var g = cible(); w = Math.exp(D.lerp(Math.log(w), Math.log(g), Math.min(1, dt * 2.6))); if (Math.abs(w / g - 1) < 0.01) w = g; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c03-indetermination> */

/* 4. Saut et divergence */
/* <v8 m5-c03-saut> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : deux rails sur un banc, deux billes poussées vers x = 2 ; elles arrivent à la même hauteur, ou pas */
var H = 594, BL = "#1a5fa8", OR = "#c2560a", VE = "#0f7a5c", RO = "#c8372d";
function nf(v){ return v === Infinity ? "+∞" : v === -Infinity ? "−∞" : D.nz(v, 1); }
SFA.sim({
  id:"m5-c03-saut", ch:"c03", tag:"Pour aller plus loin",
  titre:"Saut ou divergence : quand la limite n'existe pas",
  resume:"Deux billes avancent vers x = 2, une par la gauche, une par la droite. Même hauteur à l'arrivée : la limite existe. Sinon, c'est un saut.",
  but:"Glisse les billes vers x = 2. Attrape le rail de droite (poignée orange) pour le raccorder à celui de gauche, et le point vert pour changer f(2). Dans les modes fraction, change le signe de s et regarde où partent les billes.",
  aRetenir:"La limite en a existe si lim à gauche = lim à droite. Avec un dénominateur qui s'annule, on étudie le signe de chaque côté : 1/(x − 2) tend vers −∞ à gauche et +∞ à droite, 1/(x − 2)² vers +∞ des deux côtés.",
  piege:"« 1/0 = ∞ » sans regarder le signe : 1/(x − 2) n'a pas de limite en 2, alors que 1/(x − 2)² a pour limite +∞.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.6, T0 = 0, suite = 0, TM = 0, G = {}, drag = "", de = 2.3, libre = false, st = {m:1, p:0, v:3, y0:-1, y1:6.4};
    var mode = k.seg("Mode", [["S", "Saut"], ["H", "s/(x − 2)"], ["Q", "s/(x − 2)²"]], "S", function(){ stop(); TM = 0; libre = false; });
    var m = k.slider("m (rail de droite : m·x + p)", -2, 2, 0.5, 1, "", stop), p = k.slider("p", -3, 5, 0.5, 0, "", stop), v = k.slider("v = f(2) (mode Saut)", -3, 6, 0.5, 3, "", stop), s = k.slider("s (modes fraction)", -3, 3, 1, 1, "", stop);
    k.button("▶ Pousser les billes vers 2", function(){ stop(); libre = false; TM = 0; }, true);
    var demo = D.demo(k, function(){ mode.set("S"); m.set(1); s.set(1); libre = false; suite = 0; drive(0); }), ro = k.readouts(["Limite à gauche", "Limite à droite", "f(2)", "Limite en 2"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); p.set(Math.round(st.p * 2) / 2); v.set(Math.round(st.v * 2) / 2); TM = 0; } }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    var DM = 0.08;
    function drive(t){ de = va(t, suite ? [[0, DM], [0.9, 2.5], [3.3, DM], [7.2, DM], [8.2, 1.5], [8.7, 1.5], [10.1, DM], [15.2, DM], [16.3, 1.3], [17.9, DM]] : [[0.2, 2.5], [3.3, DM], [7.2, DM], [8.2, 1.5], [8.7, 1.5], [10.1, DM], [15.2, DM], [16.3, 1.3], [17.9, DM]]); /* après une boucle, les rails et le point reviennent en place sous la question */ var r0 = suite ? 1 - D.ease(D.u(t, 0.05, 0.9)) : 0; st.p = t < 1 ? r0 : va(t, [[7.3, 0], [8.7, 1]]); st.v = t < 1 ? 3 + 2 * r0 : va(t, [[13.9, 3], [15, 5]]); st.m = 1; var a = Math.round(st.p * 2) / 2, b = Math.round(st.v * 2) / 2; if (p.value !== a) p.set(a); if (v.value !== b) v.set(b); }
    var TI = [[0, "Les billes se rejoindront-elles ?"],
      [3.3, [["Non : "], ["3 à gauche", BL], [", "], ["2 à droite", OR]]],
      [7.2, [["On remonte le "], ["rail de droite", OR]]],
      [10.2, "Même hauteur : la limite est 3"],
      [13.4, [["On déplace le "], ["point vert", VE]]],
      [15.1, [["f(2) = 5", VE], [", la limite reste 3"]]],
      [19.4, {l:["Limite : même hauteur", "des deux côtés"]}]];
    /* ---- gestes ---- */
    c.pointer(function(type, z){ var q = V.pt(z), A = G.A, best = "", bd = 30; if (!A) return; (G.h || []).forEach(function(h){ var d = Math.hypot(q.x - h[1], q.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best === "g" || best === "d" ? "ew-resize" : best ? "ns-resize" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if (drag && type === "drag"){ var y = Math.round(A.iy(q.y) * 2) / 2; if (drag === "p") p.set(Math.round((A.iy(q.y - 7) - 3.7 * m.value) * 2) / 2); if (drag === "v") v.set(y); if (drag === "g" || drag === "d"){ libre = true; de = D.clamp((A.ix(q.x) - 2) * (drag === "g" ? -1 : 1), DM, 2.6); } } if (type === "up") drag = ""; });
    /* ---- objets du banc ---- */
    function rail(ctx, P, col, e, axe){ D.raw(ctx, function(){ var n = D.dk(ctx), q = P.map(function(z, i){ var a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; if (axe) return z; return [z[0] - (b[1] - a[1]) / l * (e / 2 + 0.5), z[1] + (b[0] - a[0]) / l * (e / 2 + 0.5)]; }); ctx.save(); ctx.globalAlpha = 0.20; D.line(ctx, q.map(function(z){ return [z[0] + 3, z[1] + 7]; }), n ? "#000814" : "#22344f", e); ctx.restore(); D.line(ctx, q, D.shade(col, -0.34), e); D.line(ctx, q, D.shade(col, n ? 0.14 : 0.02), e - 3); D.line(ctx, q.map(function(z){ return [z[0], z[1] - e * 0.20]; }), D.shade(col, 0.46), e * 0.20); }); }
    function colonne(ctx, x, yh, yb, tel){ D.raw(ctx, function(){ var n = D.dk(ctx), a = n ? ["#5b7092", "#8fa5c4", "#40536f"] : ["#8d9bb0", "#e3e9f1", "#77869c"], g = function(l){ return D.lin(ctx, x - l, 0, x + l, 0, [[0, a[0]], [0.35, a[1]], [1, a[2]]]); }, h = yb - yh; if (h < 4) return; ctx.fillStyle = g(tel ? 3.5 : 5); ctx.fillRect(x - (tel ? 3.5 : 5), yh, tel ? 7 : 10, h); if (tel){ var f = Math.min(h, 62); D.rr(ctx, x - 7, yb - f, 14, f, 3); ctx.fillStyle = g(7); ctx.fill(); D.rr(ctx, x - 9, yb - f - 3, 18, 6, 2); ctx.fillStyle = a[2]; ctx.fill(); } D.rr(ctx, x - 13, yb - 5, 26, 6, 2); ctx.fillStyle = a[2]; ctx.fill(); }); }
    function bille(ctx, x, y, r, col){ D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.25, [[0, D.shade(col, 0.82)], [0.35, D.shade(col, 0.28)], [0.8, col], [1, D.shade(col, -0.35)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }); }
    function poi(ctx, x, y, col, haut){ D.appel(ctx, x, y, 11, col, T0); D.dot(ctx, x, y, col, 9); D.raw(ctx, function(){ var q = D.nt(ctx, col); D.line(ctx, [[x - 3, y - 2], [x, y - 5], [x + 3, y - 2]], q, 1.8); D.line(ctx, [[x - 3, y + 2], [x, y + 5], [x + 3, y + 2]], q, 1.8); }); }
    /* bandeau : sans sous-titre, le titre est écrit en grand, sur deux lignes s'il le faut (ou {l:[ligne 1, ligne 2]}) */
    function bandeau(ctx, W, big, small, al){ var s = W < 420 ? 23 : 27, m = W - 46, L, i, a, b, w, best = 1e9, M; if (small && small.length){ D.head(ctx, W, big, small, null, al); return; } D.head(ctx, W, "", "");
      if (big.l) L = big.l; else if (typeof big === "string" && D.tw(ctx, big, s, 800) > m){ M = big.replace(/ ([?:])/g, "\u00a0$1").split(" "); i = big.indexOf(" : ") + 2; if (i < 2) i = big.indexOf(", ") + 1; if (i > 1 && D.tw(ctx, big.slice(i + 1), s, 800) <= m) L = [big.slice(0, i), big.slice(i + 1)]; else for (i = 1; i < M.length; i++){ a = M.slice(0, i).join(" "); b = M.slice(i).join(" "); w = Math.max(D.tw(ctx, a, s, 800), D.tw(ctx, b, s, 800)); if (w < best){ best = w; L = [a, b]; } } } else L = [big];
      L = L.map(function(z){ return typeof z === "string" ? [[z]] : z; }); while (s > 15 && L.some(function(z){ return D.segW(ctx, z, s) > m; })) s -= 0.5; ctx.save(); if (al != null) ctx.globalAlpha *= al; L.forEach(function(z, j){ D.seg(ctx, z, 24, L.length > 1 ? 32 + j * 29 : 46.5, s, "left"); }); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), md = mode.value, sa = md === "S", M = st.m, Pp = st.p, ss = s.value, qq = md === "H" ? 1 : 2, i, fL, fR, lg, ld, f2;
      if (sa){ fL = function(x){ return x + 1; }; fR = function(x){ return M * x + Pp; }; lg = 3; ld = 2 * m.value + p.value; f2 = v.value; } else { fL = fR = function(x){ return ss / Math.pow(x - 2, qq); }; lg = ss === 0 ? 0 : md === "H" ? -ss * Infinity : ss * Infinity; ld = ss === 0 ? 0 : ss * Infinity; f2 = NaN; }
      var eg = lg === ld, fin = isFinite(lg) && isFinite(ld), ec = Math.abs(ld - lg);
      if (on) bandeau(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else if (!eg) D.head(ctx, W, [["Pas de limite en 2", RO]], [nf(lg) + " à gauche, " + nf(ld) + " à droite" + (fin ? " : un saut de " + nf(ec) : "")]); else D.head(ctx, W, "Limite en 2 : " + nf(lg), sa ? (f2 === lg ? "et f(2) = " + nf(f2) + " : la fonction est continue en 2" : ["f(2) = " + nf(f2) + " ne change rien à la limite"]) : ss === 0 ? "s = 0 : la fonction vaut 0 des deux côtés" : ["les deux billes partent du même côté"]);
      D.card(ctx, 10, 90, W - 20, 346, 12); var yb = 404, A = G.A = D.plot(ctx, {L:44, R:W - 24, T:108, B:yb, x0:-1, x1:5, y0:st.y0, y1:st.y1, xt:[-1, 0, 1, 2, 3, 4, 5].map(function(z){ return [z, D.nz(z, 0)]; }), yt:ticks(st.y0, st.y1)}), X = A.X, Y = A.Y, X2 = X(2), e = sa ? (mob ? 8 : 9.5) : mob ? 11 : 13, r = sa ? (mob ? 4.9 : 6.2) : mob ? 9 : 11; if (st.y0 < 0) D.line(ctx, [[A.L, Y(0)], [A.R, Y(0)]], D.MUT, 1);
      D.line(ctx, [[X2, A.T - 4], [X2, yb]], D.MUT, 1.6, [6, 5]); D.T(ctx, "x", A.R + 4, yb - 11, {s:14, w:800, c:D.MUT});
      /* banc et colonnes ; celles de droite coulissent */
      if (sa){ colonne(ctx, X(-0.5), Y(fL(-0.5)) + e * 0.6, yb, 0); colonne(ctx, X(1.05), Y(fL(1.05)) + e * 0.6, yb, 0); [2.85, 4.5].forEach(function(x){ colonne(ctx, X(x), Y(fR(x)) + e * 0.6, yb, 1); }); }
      /* rails */
      ctx.save(); ctx.beginPath(); ctx.rect(A.L - 2, A.T - 10, A.R - A.L + 8, yb - A.T + 11); ctx.clip();
      function rsa(){ [[-1, fL, 1, BL], [1, fR, M, OR]].forEach(function(z){ var k2 = (Y(0) - Y(1)) / (X(1) - X(0)) * z[2], n = k2 / Math.hypot(1, k2) * e / 2, xa = z[0] < 0 ? X(-1) + 4 : X2 + 1 + e / 2 - n, xb = z[0] < 0 ? X2 - 1 - e / 2 - n : X(5) - 6; rail(ctx, [[xa, Y(z[1](A.ix(xa)))], [xb, Y(z[1](A.ix(xb)))]], z[3], e); }); } if (sa) rsa();
      else [[-1, BL], [1, OR]].forEach(function(z){ var P = []; for (i = 0; i <= 120; i++){ var d = 0.02 + (3 - 0.02) * Math.pow(i / 120, 1.7), y = Y(fL(2 + z[0] * d)); if (y < A.T - 60 || y > yb + 60) continue; P.push([X(2 + z[0] * d), D.clamp(y, A.T - 60, yb + 60)]); } rail(ctx, P, z[1], e - 3, 1); }); ctx.restore();
      /* billes : hauteur de contact = f(x) */
      var lim = 0.82, dl = de, dm = DM; if (!sa && ss){ dm = Math.pow(Math.abs(ss) / (Math.abs(ss) > 0 ? st.y1 * lim : 1), 1 / qq); dl = Math.max(dm, de); } if (!sa) dl = Math.max(dl, dm); var hL = fL(2 - dl), hR = fR(2 + dl), bL = ball(-1, hL, fL), bR = ball(1, hR, fR);
      function ball(sg, y, f){ var x = 2 + sg * dl, px = X(x), py = Y(y), pa = Math.atan2(Y(f(x + 0.01)) - Y(f(x - 0.01)), X(0.02) - X(0)); return sa ? [px + Math.sin(pa) * r, py - Math.cos(pa) * r, px, py] : [px, py, px, py]; }
      if (sa || ss === 0) [[bL, BL], [bR, OR]].forEach(function(z){ D.line(ctx, [[z[0][2], z[0][3]], [X2, z[0][3]]], z[1], 1.6, [4, 3]); });
      var pres = dl < dm + 0.06, vL = !on || (t >= 3.3), vR = !on || (t >= 3.3 && t < 7.2) || t >= 10.2;
      /* saut : écart entre les deux arrivées */
      if (sa && !eg && pres && vL && vR){ var ya = Y(lg), yc = Y(ld), yt = Math.max(ya, yc); D.line(ctx, [[X2, ya], [X2, yc]], RO, 3.2); D.line(ctx, [[X2 - 7, ya], [X2 + 7, ya]], RO, 2.4); D.line(ctx, [[X2 - 7, yc], [X2 + 7, yc]], RO, 2.4); if (ec > 2.2) D.tag(ctx, "saut de " + nf(ec), X2 + (ld > lg ? 12 : -12), D.lerp(ya, yc, ld > lg ? 0.7 : 0.5), {s:14, c:RO, a:ld > lg ? "left" : "right"}); else D.tag(ctx, "saut de " + nf(ec), X2, Math.min(yb - 14, yt + e + 20), {s:14, c:RO}); }
      bille(ctx, bL[0], bL[1], r, BL); bille(ctx, bR[0], bR[1], r, OR); if (!on && dl > 0.5) [[bL, BL], [bR, OR]].forEach(function(z){ D.appel(ctx, z[0][0], z[0][1], r + 3, z[1], T0); }); G.h = [["g", bL[0], bL[1]], ["d", bR[0], bR[1]]];
      if (!sa && ss && pres) [[bL, lg, -1], [bR, ld, 1]].forEach(function(z){ var u = z[1] > 0 ? -1 : 1; D.arrow(ctx, z[0][0], z[0][1] + u * (r + 2), z[0][0], z[0][1] + u * (r + 20), z[2] < 0 ? BL : OR, 3, 10); D.T(ctx, nf(z[1]), z[0][0] + z[2] * (r + 7), z[0][1] + u * 4, {s:18, w:800, c:z[2] < 0 ? BL : OR, a:z[2] < 0 ? "right" : "left", halo:true}); });
      /* f(2) : point vert */
      if (sa){ var yv = Y(st.v), tv = !on || t >= 13.4 || (suite && t < 0.9); /* pendant la démo, le point vert n'arrive qu'avec son titre */ if (tv){ ctx.save(); if (on) ctx.globalAlpha *= t < 1 ? 1 - D.u(t, 0.4, 0.9) : D.u(t, 13.4, 13.7); D.raw(ctx, function(){ D.disc(ctx, X2, yv, 8, "#ffffff"); }); D.disc(ctx, X2, yv, 6, VE); var up = yv - 42 > A.T ? -1 : 1, yy = yv + up * (Math.abs(st.v - 3) < 1.1 || Math.abs(st.v - ld) < 1.1 ? 46 : 26); D.line(ctx, [[X2, yv + up * 8], [X2, yy]], VE, 1.6); D.tag(ctx, "f(2) = " + nf(Math.round(st.v * 2) / 2), X2, yy, {s:14.5, c:VE}); ctx.restore(); } if (!on){ G.h.push(["v", X2, yv]); var xh = X(3.7), yh = Y(fR(3.7)) + e * 0.6; poi(ctx, xh, yh, OR); G.h.push(["p", xh, yh]); } }
      /* loupe sur x = 2, quand les deux billes arrivent à la même hauteur */
      var LR = mob ? 41 : 50, LX = A.L + (mob ? 8 : 16) + LR, LY = A.T + 2 + LR, ZL = 2.3, al = sa && eg && Y(fL(A.ix(LX + LR * 0.7))) > LY + LR + 26 ? 1 - D.u(dl, 0.22, 0.42) : 0; if (al > 0){ var yl = Y(lg) + 1, rp = LR / ZL; ctx.save(); ctx.globalAlpha *= al;
        D.raw(ctx, function(){ var gr = dk ? "#9db4d6" : "#7a889b"; ctx.strokeStyle = gr; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(X2, yl, rp, 0, 6.2832); ctx.stroke(); var aa = Math.atan2(yl - LY, X2 - LX); D.line(ctx, [[LX + Math.cos(aa) * LR, LY + Math.sin(aa) * LR], [X2 - Math.cos(aa) * rp, yl - Math.sin(aa) * rp]], gr, 1.3);
          ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; D.disc(ctx, LX, LY, LR, dk ? D.N.card : "#ffffff"); ctx.restore(); });
        ctx.save(); ctx.beginPath(); ctx.arc(LX, LY, LR - 1, 0, 6.2832); ctx.clip(); ctx.translate(LX, LY); ctx.scale(ZL, ZL); ctx.translate(-X2, -yl); D.line(ctx, [[X2, yl - 30], [X2, yl + 30]], D.MUT, 0.6, [2.4, 2]); rsa(); bille(ctx, bL[0], bL[1], r, BL); bille(ctx, bR[0], bR[1], r, OR); if (tv) D.disc(ctx, X2, yv, 3.4, VE); ctx.restore();
        D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#9db4d6" : "#5f6b7a"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(LX, LY, LR, 0, 6.2832); ctx.stroke(); }); D.T(ctx, "loupe", LX, LY + LR + 13, {s:13, w:700, c:D.MUT}); ctx.restore(); }
      /* bas : les deux hauteurs d'arrivée et la conclusion */
      var y0 = 446, g = mob ? 24 : 30, tw = (W - 20 - 2 * g - (sa ? 0 : 0)) / 3, xx = 10, vu = vL && vR; [[["à gauche de 2", "à gauche"], BL, vL ? nf(lg) : "?", nl(hL)], [["à droite de 2", "à droite"], OR, vR ? nf(ld) : "?", nl(hR)], ["limite en 2", eg || !vu ? D.INK : RO, !vu ? "?" : eg ? nf(lg) : "aucune", ""]].forEach(function(z, j){ D.card(ctx, xx, y0, tw, 92, 10); var cx = xx + tw / 2; D.fit(ctx, z[0], cx, y0 + 18, tw - 14, {s:13.5, w:700, c:z[1]}); var s = z[2].length > 4 ? (mob ? 19 : 24) : 30; D.T(ctx, z[2], cx, y0 + 48, {s:s, w:800, c:z[1]}); D.fit(ctx, z[3] ? ["en ce moment : " + z[3], "ici : " + z[3]] : vu ? (eg ? fin ? ["même hauteur", "égales"] : ["même sens"] : fin ? ["hauteurs différentes", "différentes"] : ["sens opposés"]) : [" "], cx, y0 + 77, tw - 12, {s:13, w:600, c:D.MUT}); xx += tw + g; });
      D.T(ctx, vu ? (eg ? "=" : "≠") : "?", 10 + tw + g / 2, y0 + 46, {s:24, w:800, c:vu && !eg ? RO : D.INK}); D.T(ctx, "→", 10 + 2 * tw + g * 1.5, y0 + 46, {s:20, w:800, c:D.MUT});
      var vf = !on || t < 13.4 || t >= 15.1, ct = sa && vu && vf && !(on && eg && t < 13.4); if (ct) D.fit(ctx, !eg ? ["saut en 2 : la fonction n'est pas continue"] : f2 === lg ? ["f(2) = " + nf(f2) + ", comme la limite : la fonction est continue en 2", "f(2) = " + nf(f2) + " = limite : continue en 2"] : ["f(2) = " + nf(f2) + ", différent de la limite : pas continue en 2", "f(2) = " + nf(f2) + " ≠ limite : pas continue en 2"], W / 2, 566, W - 36, {s:15, w:800, c:VE}); else if (!sa) D.fit(ctx, ss === 0 ? ["f(2) n'existe pas, mais la limite vaut 0"] : md === "H" ? ["x − 2 change de signe en 2 : négatif à gauche, positif à droite", "x − 2 change de signe en 2"] : ["(x − 2)² est positif des deux côtés de 2"], W / 2, 566, W - 36, {s:15, w:800, c:D.INK}); V.end();
      /* cases et note */
      ro.set(0, vL ? nf(lg) : "?"); ro.set(1, vR ? nf(ld) : "?"); ro.set(2, sa ? (!on || t >= 15.1 ? nf(f2) : "?") : "n'existe pas"); ro.set(3, !vu ? "?" : eg ? nf(lg) : "n'existe pas");
      if (on) nt("Rail bleu : f(x) = x + 1 pour x < 2. Rail orange : f(x) = x + p pour x > 2. Point vert : f(2)."); else if (sa) nt(eg ? (f2 === lg ? "Raccord parfait : limite à gauche = limite à droite = f(2) = " + nf(lg) + ". La fonction est continue en 2." : "Les limites à gauche et à droite valent " + nf(lg) + " mais f(2) = " + nf(f2) + " : la limite existe, la fonction est discontinue en 2.") : "Limite à gauche " + nf(lg) + " ≠ limite à droite " + nf(ld) + " : saut de " + nf(ec) + ", pas de limite en 2.", eg ? "" : "warn");
      else nt(ss === 0 ? "s = 0 : f est la fonction nulle (sauf en 2), limite 0." : (md === "H" ? "Le dénominateur x − 2 change de signe en 2 : négatif à gauche, positif à droite. " : "Le dénominateur (x − 2)² est positif des deux côtés. ") + "Limite à gauche : " + nf(lg) + ", à droite : " + nf(ld) + (eg ? ". On écrit limite " + nf(lg) + " ; la droite x = 2 est une asymptote verticale." : " : pas de limite en 2. La droite x = 2 est une asymptote verticale."), eg ? "" : "warn"); }
    function nl(v){ return D.fx(v, 2); }
    function ticks(a, b){ var st = (b - a) > 16 ? 5 : (b - a) > 9 ? 2 : 1, L = [], i; for (i = Math.ceil(a / st) * st; i <= b; i += st) L.push([i, D.nz(i, 0)]); return L; }
    k.draw(render);
    k.loop(function(){ var dt = tick(), a, b; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; suite = 1; } drive(demo.t); } else { var r = Math.min(1, dt * 9); st.m += (m.value - st.m) * r; st.p += (p.value - st.p) * r; st.v += (v.value - st.v) * r; if (Math.abs(st.m - m.value) + Math.abs(st.p - p.value) + Math.abs(st.v - v.value) < 0.004){ st.m = m.value; st.p = p.value; st.v = v.value; }
        if (!libre && !drag){ TM += dt; var u = TM % 6.5; de = va(u, [[0, 2.3], [2.6, 0.02], [5.4, 0.02], [6.4, 2.3]]); if (mode.value === "S") de = Math.max(DM, de); } }
      if (mode.value === "S"){ a = Math.min(-1, 2 * m.value + p.value - 0.7, 5 * m.value + p.value - 0.9, v.value - 0.9); b = Math.max(6.4, 2 * m.value + p.value + 1.2, 5 * m.value + p.value + 0.8, v.value + 1.4); } else { a = -8; b = 8; } if (drag !== "p" && drag !== "m" && drag !== "v" || demo.on){ r = Math.min(1, dt * 6); st.y0 += (a - st.y0) * r; st.y1 += (b - st.y1) * r; if (Math.abs(a - st.y0) + Math.abs(b - st.y1) < 0.02){ st.y0 = a; st.y1 = b; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c03-saut> */
})();
