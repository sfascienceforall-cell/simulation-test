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
/*@@H:m5-c04-continuite*/
function pencil(c, S, x, y, lifted, col){
  var ctx = c.ctx, ang = -0.95, L = 34, dx = Math.cos(ang) * L, dy = Math.sin(ang) * L, ox = lifted ? -4 : 0, oy = lifted ? -16 : 0;
  ctx.save(); ctx.translate(x + ox, y + oy); ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(15,27,45,.18)"; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(2, 3); ctx.lineTo(dx + 2, dy + 3); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(dx * 0.2, dy * 0.2); ctx.lineTo(dx, dy); ctx.stroke();
  ctx.strokeStyle = "#f3d9b1"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dx * 0.2, dy * 0.2); ctx.stroke();
  ctx.fillStyle = "#0f1b2d"; ctx.beginPath(); ctx.arc(0, 0, 1.8, 0, 7); ctx.fill(); ctx.restore();
}
/*@@E:m5-c04-continuite*/
function curve(c, ax, pt, t0, t1, col, dash, w){
  var ctx = c.ctx, n = 300; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip();
  ctx.strokeStyle = col; ctx.lineWidth = w || 2.6; if (dash) ctx.setLineDash(dash); ctx.beginPath();
  for (var i = 0; i <= n; i++){ var t = t0 + (t1 - t0) * i / n, p = pt(t); if (i) ctx.lineTo(ax.X(p[0]), ax.Y(p[1])); else ctx.moveTo(ax.X(p[0]), ax.Y(p[1])); }
  ctx.stroke(); ctx.restore();
}
function piece(c, ax, f, x0, x1, col){ curve(c, ax, function(t){ return [t, f(t)]; }, x0, x1, col); }
function hole(c, ax, x, y, col){ var ctx = c.ctx; ctx.beginPath(); ctx.arc(ax.X(x), ax.Y(y), 5.5, 0, 7); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); }
function inf(v){ return v === Infinity ? "+∞" : v === -Infinity ? "−∞" : F(v, 3); }
function sg(r){ return r < 0 ? " − " + F(-r, 1) : " + " + F(r, 1); }
function xp(p){ return p === 0 ? "x" : "x " + (p < 0 ? "+ " : "− ") + F(Math.abs(p), 0); }
function lin(a, b){ return (a === 1 ? "" : a === -1 ? "−" : F(a, 0)) + "x" + (b === 0 ? "" : (b < 0 ? " − " : " + ") + F(Math.abs(b), 0)); }
function poly(a, b, c){ var s = ""; if (a) s += (a === 1 ? "" : a === -1 ? "−" : F(a, 0)) + "x²"; if (b) s += (s ? (b > 0 ? " + " : " − ") : (b < 0 ? "−" : "")) + (Math.abs(b) === 1 ? "" : F(Math.abs(b), 0)) + "x"; if (c || !s) s += (s ? (c >= 0 ? " + " : " − ") : (c < 0 ? "−" : "")) + F(Math.abs(c), 0); return s; }

/* 1. Asymptotes d'une fraction rationnelle */
/* <v8 m5-c04-asymptotes> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : x s'approche de p, le quotient explose (droite orange) ; x part très loin et on dézoome, la courbe se couche sur la droite verte */
var M = D.M, H = 620;
SFA.sim({
  id:"m5-c04-asymptotes", ch:"c04", tag:"Classique",
  titre:"Les asymptotes d'un quotient : verticale, horizontale, oblique",
  resume:"f(x) = (bx + c)/(x − p) : une droite près de p, une autre très loin. En plus : l'oblique.",
  but:"Fais glisser le point M : approche-le de la droite orange, puis envoie-le très loin. Regarde la courbe de près, puis dix fois plus large. Tu peux aussi attraper les deux droites.",
  aRetenir:"Asymptote verticale x = p : quand x s'approche de p, le dénominateur s'approche de 0 et f(x) devient immense (le numérateur, lui, ne s'annule pas en p). Asymptote horizontale y = b : quand x devient très grand, (bx + c)/(x − p) s'approche de b, le quotient des coefficients de x. Pour aller plus loin : avec un terme ax² au numérateur, la droite devient oblique.",
  piege:"Si le numérateur s'annule aussi en p, il n'y a pas d'asymptote verticale : la fraction se simplifie et la courbe a seulement un trou.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.4, T0 = 0, G = {}, drag = null, wake = 5, st = {x:3, z:1};
    var b = k.slider("b", -5, 5, 1, 1, "", stop), cc = k.slider("c", -6, 6, 1, 3, "", stop), p = k.slider("p", -4, 4, 1, 1, "", stop), a = k.slider("a (pour aller plus loin)", -3, 3, 1, 0, "", stop);
    var vue = k.seg("Largeur de la vue", [["1", "de près"], ["10", "de loin (10 fois plus large)"]], "1", function(){ stop(); });
    var demo = D.demo(k, function(){ b.set(1); cc.set(3); p.set(1); a.set(0); drive(0); }), ro = k.readouts(["Asymptote verticale", "Asymptote horizontale", "Asymptote oblique"]), nt = D.note(k);
    function stop(){ demo.stop(); wake = 3; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo ---- */
    function drive(t){ var d; if (t < 3.2) st.x = va(t, [[0, 7], [3, 3.5]]); else if (t < 12) { d = Math.exp(va(t, [[3.4, Math.log(2.5)], [7, Math.log(0.01)], [11, Math.log(0.01)], [12, Math.log(1)]])); st.x = 1 + d; } else st.x = t < 23 ? Math.exp(va(t, [[12, Math.log(2)], [16.6, Math.log(70)], [21.6, Math.log(70)], [23, Math.log(7)]])) : va(t, [[23, 7], [25, 5], [28.4, 7]]); st.z = Math.exp(va(t, [[13.2, 0], [16.6, Math.log(10)], [21.6, Math.log(10)], [23, 0]])); }
    var TI = [[0, "Où va cette courbe ?"],
      [3.2, [["On approche "], ["*x*", "BL"], [" de "], ["1", "OR"]]],
      [7.1, [["Première droite : "], ["*x* = 1", "OR"]], ["4,01 divisé par 0,01 : la courbe s'envole", "4,01 ÷ 0,01 : elle s'envole"]],
      [12, [["On envoie "], ["*x*", "BL"], [" très loin"]]],
      [16.8, [["Deuxième droite : "], ["*y* = 1", "VE"]], ["73 ÷ 69 ≈ 1,06 : la courbe se couche dessus", "73 ÷ 69 ≈ 1,06 : elle s'y couche"]],
      [22, [["On revient de près"]]],
      [23.4, [["Vers "], ["*x* = 1", "OR"], [" et "], ["*y* = 1", "VE"]], ["deux droites : ce sont ses asymptotes"]]];
    /* ---- écritures ---- */
    function n0(v){ return D.fx(Math.abs(v), 0); }
    function po(A, B, C){ var s = ""; if (A) s += (A === 1 ? "" : A === -1 ? "−" : (A < 0 ? "−" : "") + n0(A)) + "*x*^{2}"; if (B) s += (s ? (B > 0 ? " + " : " − ") : (B < 0 ? "−" : "")) + (Math.abs(B) === 1 ? "" : n0(B)) + "*x*"; if (C || !s) s += (s ? (C >= 0 ? " + " : " − ") : (C < 0 ? "−" : "")) + n0(C); return s; }
    function pl(s){ return s.replace(/\*/g, "").replace("^{2}", "²"); }
    function nb(v){ var z = Math.abs(v); return D.nz(v, z >= 100 ? 0 : z >= 10 ? 1 : 2); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var P = V.pt(q), A = G.A, best = null, bd = 24; if (!A) return; wake = 6;
      var inn = P.y > A.T - 12 && P.y < A.B + 24; if (inn){ if (G.M && Math.hypot(P.x - G.M[0], P.y - G.M[1]) < 26) best = "m"; else { if (G.hp && Math.abs(P.x - G.hp[0]) < 14 && Math.abs(P.y - G.hp[1]) < 30) best = "p"; if (G.hb && Math.hypot(P.x - G.hb[0], P.y - G.hb[1]) < bd) best = "b"; if (!best) best = "m"; } }
      if (type === "move"){ c.cv.style.cursor = best === "p" ? "ew-resize" : best === "b" ? "ns-resize" : best ? "pointer" : "default"; return; }
      if (type === "down" && best){ if (demo.on){ st.z = st.z > 3 ? 10 : 1; vue.set(String(st.z)); } stop(); drag = best; }
      if ((type === "down" || type === "drag") && drag){ var x = A.ix(P.x), y = A.iy(P.y); if (drag === "p") p.set(D.clamp(Math.round(x), -4, 4)); else if (drag === "b") b.set(D.clamp(Math.round(y), -5, 5)); else { var s = 20 / (+vue.value); st.x = D.clamp(Math.round(x * s) / s, -7.9 * vue.value, 7.9 * vue.value); } }
      if (type === "up") drag = null; render(); });
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, mob = W < 420, h = D.titre(t, TI), A = +a.value, B = +b.value, C = +cc.value, Pp = +p.value;
      var num = function(x){ return A * x * x + B * x + C; }, rem = num(Pp), vert = Math.abs(rem) > 1e-9, qb = B + A * Pp, f = function(x){ return A * x + qb + (vert ? rem / (x - Pp) : 0); }, z = on ? st.z : (st.z += (+vue.value - st.z) * 0.2, Math.abs(st.z - vue.value) < 0.01 ? (st.z = +vue.value) : (wake = Math.max(wake, 0.3), st.z)), R = 8 * z;
      if (!on && Math.abs(st.x - Pp) < 1e-9 && vert) st.x = Pp + 0.05 * vue.value; if (!on && Math.abs(st.x) > 7.9 * vue.value) st.x = (st.x < 0 ? -1 : 1) * 7 * vue.value;
      var vV = on ? D.u(t, 7.1, 7.6) : 1, vH = on ? D.u(t, 16.8, 17.3) : 1;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (!vert) M.head(ctx, W, [["Un trou en "], ["*x* = " + D.fx(Pp, 0), "RO"], [", pas d'asymptote"]], ["le haut s'annule aussi en " + D.fx(Pp, 0) + " : la fraction se simplifie", "la fraction se simplifie"]);
      else M.head(ctx, W, [["*x* = " + D.fx(Pp, 0), "OR"], [" et "], ["*y* = " + pz(A, qb), "VE"], [" : asymptotes"]], A ? "la seconde est oblique : pour aller plus loin" : "la courbe s'en approche autant qu'on veut");
      /* la fraction, puis le calcul pour la valeur de x suivie */
      var de = Pp === 0 ? "*x*" : "*x* " + (Pp > 0 ? "− " : "+ ") + n0(Pp);
      M.eq(ctx, ["*f*(*x*) = ", {f:[po(A, B, C), [de, "OR"]]}], W / 2, 118, {s:mob ? 32 : 36, mx:W - 40});
      var dx = Math.abs(st.x - Pp), rd = dx < 0.1 ? 100 : dx < 1 ? 100 : Math.abs(st.x) > 12 ? 1 : 10, xr = Math.round(st.x * rd) / rd; if (Math.abs(xr - Pp) < 1e-9) xr = Pp + 1 / rd; var y = f(xr), nu = num(xr), ok = Math.abs(xr - Pp) > 1e-9, ap = Math.abs(y - Math.round(y * 100) / 100) < 1e-9 && Math.abs(y) < 100 || Math.abs(y - Math.round(y)) < 1e-7 ? " = " : " ≈ ";
      M.eq(ctx, [["*x* = " + nb(xr), "BL"], " :  ", ok ? nb2(nu) + " ÷ " : "", ok ? [xr - Pp < 0 ? "(" + nb2(xr - Pp) + ")" : nb2(xr - Pp), "OR"] : "", ok ? [ap + nb(y), "BL"] : ["pas d'image", "RO"]], W / 2, 176, {s:mob ? 20 : 22, mx:W - 36});
      /* repère */
      var L = 26, Rt = W - 30, T = 218, Bt = H - 62, sy = 8, sp = D.nice(R / 4.01), xt = [], yt = [], i; for (i = -Math.floor(R / sp); i * sp < R * 0.97; i++) if (i && i * sp > -R * 0.97){ xt.push([i * sp, D.fx(i * sp, 0)]); } [-6, -4, -2, 2, 4, 6].forEach(function(v){ yt.push([v, D.fx(v, 0)]); });
      var KX = function(v){ return L + (v + R) / (2 * R) * (Rt - L); }, KY = function(v){ return Bt - (v + sy) / (2 * sy) * (Bt - T); }, PT = [], BX = [];
      for (i = 0; i <= 400; i++){ var u0 = -R + 2 * R * i / 400, v0 = f(u0); if (Math.abs(v0) < sy * 1.1) PT.push([KX(u0), KY(v0)]); if (rem && Math.abs(A) < 1e-9){ v0 = -sy + 2 * sy * i / 400; u0 = Pp + rem / (v0 - qb); if (Math.abs(u0) < R) PT.push([KX(u0), KY(v0)]); } }
      if (vert) for (i = 0; i <= 120; i++){ if (vV > 0.1) PT.push([KX(Pp), D.lerp(T, Bt, i / 120)]); var w0 = A * (-R + 2 * R * i / 120) + qb; if (vH > 0.1 && Math.abs(w0) < sy) PT.push([KX(-R + 2 * R * i / 120), KY(w0)]); }
      function gene(q){ var n = 0; PT.forEach(function(z){ if (z[0] > q[0] - 2 && z[0] < q[2] + 2 && z[1] > q[1] - 2 && z[1] < q[3] + 2) n++; }); BX.forEach(function(z){ if (z[0] < q[2] + 3 && z[2] > q[0] - 3 && z[1] < q[3] + 1 && z[3] > q[1] - 1) n += 40; }); if (q[0] < 14 || q[2] > W - 14 || q[1] < T - 4 || q[3] > Bt + 4) n += 60; return n; }
      /* pose un texte à la place la plus libre parmi L = [[x, y, côté], …] */
      function pose(t9, s9, co, L9){ var w = M.w(ctx, t9, s9), best = null, bn = 1e9; L9.forEach(function(q, j){ var x = q[2] === "right" ? q[0] - w : q[2] === "center" ? q[0] - w / 2 : q[0], B9 = [x, q[1] - s9 * 0.45, x + w, q[1] + s9 * 0.45], g9 = gene(B9) + j * 0.01; if (KY(0) > B9[1] && KY(0) < B9[3]) g9 += 6; if (KX(0) > B9[0] && KX(0) < B9[2]) g9 += 6; if (g9 < bn){ bn = g9; best = B9; } }); BX.push(best); M.T(ctx, t9, best[0], (best[1] + best[3]) / 2, {s:s9, c:co}); }
      xt = xt.map(function(q){ var w = M.w(ctx, q[1], 14.5) / 2, q9 = [KX(q[0]) - w, KY(0) + 9, KX(q[0]) + w, KY(0) + 21]; if (gene(q9)) return [q[0], null]; BX.push(q9); return q; }); yt = yt.map(function(q){ var q9 = [KX(0) - 9 - M.w(ctx, q[1], 14.5), KY(q[0]) - 6, KX(0) - 9, KY(q[0]) + 6]; if (gene(q9)) return [q[0], null]; BX.push(q9); return q; }); BX.push([Rt - 2, KY(0) + 6, Rt + 14, KY(0) + 24], [KX(0) + 6, T - 18, KX(0) + 22, T + 2]);
      var X = G.A = M.axes(ctx, {L:L, R:Rt, T:T, B:Bt, x0:-R, x1:R, y0:-sy, y1:sy, quad:true, xt:xt, yt:yt, nx:"*x*", nxb:true, ny:"*y*"}), px = X.X(Pp);
      G.hp = G.hb = null; function clip(fn){ ctx.save(); ctx.beginPath(); ctx.rect(L - 1, T - 1, Rt - L + 2, Bt - T + 2); ctx.clip(); fn(); ctx.restore(); }
      function al(o, fn){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= o; fn(); ctx.restore(); } }
      if (vert) al(vV, function(){ M.line(ctx, [[px, T], [px, Bt]], "OR", 2.2, [8, 6]); });
      if (vert || A === 0) al(vH * (vert ? 1 : 0), function(){ clip(function(){ M.line(ctx, [[L, X.Y(-A * R + qb)], [Rt, X.Y(A * R + qb)]], "VE", 2.2, [8, 6]); }); });
      /* la courbe : deux branches, échantillonnées finement près de p */
      clip(function(){ function br(s){ var P = [], u, lim = s > 0 ? R - Pp : R + Pp, e0 = Math.log(Math.max(1e-6, 1e-4 * R)), e1 = Math.log(lim); for (i = 0; i <= 220; i++){ u = Pp + s * Math.exp(D.lerp(e0, e1, i / 220)); P.push([X.X(u), D.clamp(X.Y(f(u)), T - 300, Bt + 300)]); } M.line(ctx, P, "BL", 3); } if (vert){ br(1); br(-1); } else M.line(ctx, [[L, X.Y(f(-R))], [Rt, X.Y(f(R))]], "BL", 3); });
      if (!vert) M.cercle(ctx, px, X.Y(f(Pp)), 6, "RO", 2.6, true);
      /* le point M et ses distances aux deux droites */
      var mx = X.X(st.x), my = X.Y(f(st.x)), dans = my > T - 2 && my < Bt + 2, ms = D.clamp(my, T + 4, Bt - 4), lie = vert && Math.abs(f(st.x)) < sy * 0.98;
      if (lie){ var g = on ? D.u(t, 3.4, 3.8) * (1 - D.u(t, 11, 11.6)) : 1, g2 = on ? D.u(t, 12.2, 12.8) * (1 - D.u(t, 21.8, 22.4)) : 1; al(g, function(){ M.line(ctx, [[px, my], [mx, my]], "OR", 3); }); al(g2, function(){ M.line(ctx, [[mx, my], [mx, X.Y(A * st.x + qb)]], "VE", 3); }); }
      G.M = [mx, ms]; var LM = 0; if (ok || on){ if (dans){ if (on) M.pt(ctx, mx, my, "BL", 7); else M.poi(ctx, mx, my, "BL", 8, T0); BX.push([mx - 9, my - 9, mx + 9, my + 9]); LM = 1; } else { var up = my < T, yy = up ? T + 2 : Bt - 2; M.fl(ctx, mx, yy + (up ? 26 : -26), mx, yy, "BL", 2.6, 11); var xc = X.X(D.clamp(Pp + rem / ((up ? 1 : -1) * 0.78 * sy - qb - A * Pp), -R, R)), dr = st.x > Pp; BX.push([mx - 6, Math.min(yy, yy + (up ? 26 : -26)), mx + 6, Math.max(yy, yy + (up ? 26 : -26))]); var yl = yy + (up ? 14 : -14); pose("*M* : " + nb(y), 17, "BL", dr ? [[Math.max(mx + 12, xc + 12), yl, "left"], [mx - 12, yl, "right"], [mx + 12, yl, "left"], [mx, yy + (up ? 40 : -40), "center"], [mx, yy + (up ? 62 : -62), "center"]] : [[Math.min(mx - 12, xc - 12), yl, "right"], [mx + 12, yl, "left"], [mx - 12, yl, "right"]]); } }
      /* noms des droites */
      if (vert) al(vV, function(){ pose("*x* = " + D.fx(Pp, 0), 19, "OR", [[px + 10, Bt - 14, "left"], [px - 10, Bt - 14, "right"], [px + 10, T + 14, "left"], [px - 10, T + 14, "right"], [px + 10, Bt - 40, "left"], [px - 10, Bt - 40, "right"], [px + 10, T + 40, "left"], [px - 10, T + 40, "right"]]); if (!on && z < 1.2){ M.poi(ctx, px, Bt - 44, "OR", 7); G.hp = [px, Bt - 44]; } else G.hp = null; });
      if (vert) al(vH, function(){ if (!A){ var g9 = rem > 0, yh = X.Y(qb); pose("*y* = " + D.fx(qb, 0), 19, "VE", [[L + 6, yh - 15, "left"], [Rt - 4, yh - 15, "right"], [L + 6, yh + 15, "left"], [Rt - 4, yh + 15, "right"]]); if (!on && z < 1.2){ var hx = g9 ? Rt - 22 : L + 22; if (Math.abs(hx - mx) < 34) hx = mx + (g9 ? -46 : 46); M.poi(ctx, hx, yh, "VE", 7); G.hb = [hx, yh]; } } else { var L8 = [], e8; for (e8 = -0.9; e8 < 0.95; e8 += 0.1){ var ye = e8 * sy, xe = (ye - qb) / A; if (Math.abs(xe) < R * 0.97) [["left", 12], ["right", -12]].forEach(function(q){ L8.push([X.X(xe) + q[1], X.Y(ye) + 8, q[0]], [X.X(xe) + q[1], X.Y(ye) - 8, q[0]]); }); } if (L8.length) pose("*y* = " + po(0, A, qb), 19, "VE", L8); } });
      if (LM) pose("*M*", 19, "BL", [[mx + 17, my - 15, "center"], [mx - 17, my - 15, "center"], [mx + 17, my + 15, "center"], [mx - 17, my + 15, "center"], [mx, my - 22, "center"], [mx, my + 22, "center"], [mx + 24, my, "center"], [mx - 24, my, "center"]]);
      M.leg(ctx, W, H - 22, [["courbe de *f*", "BL"]].concat(vert && vV > 0.5 ? [["verticale", "OR"]] : [], vert && vH > 0.5 ? [[A ? "oblique" : "horizontale", "VE"]] : []), mob ? 15 : 16); V.end();
      /* cases */
      var q1 = on && t < 7.1, q2 = on && t < 16.8; ro.set(0, q1 ? "?" : vert ? "x = " + D.fx(Pp, 0) : "aucune (trou)"); ro.set(1, q2 ? "?" : A ? "aucune" : vert ? "y = " + D.fx(qb, 0) : "aucune (f constante)"); ro.set(2, q2 ? "?" : A && vert ? "y = " + pl(po(0, A, qb)) : "aucune");
      if (on) nt(t < 7.1 ? "Le point M suit la courbe. Sous la fraction, le calcul pour sa valeur de x." : t < 16.8 ? "Plus x s'approche de 1, plus le dénominateur x − 1 est petit, et plus le quotient est grand." : "f(x) = 1 + 4/(x − 1) : quand x devient très grand, 4/(x − 1) s'approche de 0, et f(x) s'approche de 1.");
      else if (!vert) nt("Le numérateur s'annule aussi en " + D.fx(Pp, 0) + ". Après simplification, f(x) = " + pl(A ? po(0, A, qb) : D.fx(qb, 0)) + " pour x ≠ " + D.fx(Pp, 0) + " : une droite avec un trou en (" + D.fx(Pp, 0) + " ; " + D.fx(f(Pp), 0) + ").", "warn");
      else nt("f(x) = " + pl(A ? po(0, A, qb) : D.fx(qb, 0)) + (rem > 0 ? " + " : " − ") + n0(rem) + "/" + (Pp === 0 ? "x" : "(" + pl(de) + ")") + ". Loin de " + D.fx(Pp, 0) + ", le dernier terme s'approche de 0 : il reste la droite verte. Près de " + D.fx(Pp, 0) + ", il devient immense.", "ok"); }
    function pz(A, q){ return A ? po(0, A, q) : D.fx(q, 0); }
    function nb2(v){ return D.nz(v, 2); }
    k.draw(function(){ wake = Math.max(wake, 2); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > -1e9) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c04-asymptotes> */

/* 2. Courbe qui traverse son asymptote */
/* <v8 m5-c04-croise> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » qu'on tourne au doigt : un drone vise la ligne des 2 m (l'asymptote y = 2) ; il la coupe une fois, monte trop haut, puis revient vers elle */
var Q = D.Q, H = 620, HC = 424, A0 = -1.35, UA = 0.225, LIG = "#0f8a5f", BLE = "#1a5fa8", ORA = "#c2640a", ENC = "#10305c";
SFA.sim({
  id:"m5-c04-croise", ch:"c04", tag:"Idée reçue",
  titre:"Une courbe peut croiser son asymptote horizontale",
  resume:"Un drone vise 2 m : sa hauteur f(x) = (2x² + kx)/(x² + 1) coupe la droite y = 2, puis s'en approche.",
  but:"Fais glisser le drone (ou le point du graphe) et surveille l'écart avec la ligne des 2 m. Change k : où a lieu le croisement ? Glisse la maquette pour la tourner.",
  aRetenir:"Une asymptote horizontale dit ce que fait la courbe très loin, pas ce qui se passe avant. f(x) = 2 ⇔ kx = 2 ⇔ x = 2/k : la courbe coupe y = 2 une seule fois, puis s'en rapproche sans la recouper.",
  piege:"« Une courbe ne coupe jamais son asymptote » est faux pour une asymptote horizontale. C'est vrai pour une asymptote verticale x = a quand f n'est pas définie en a.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.4, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), X = 0;
    var kk = k.slider("k : pente au départ", 0, 6, 0.5, 3, "", stop), sx = k.slider("Distance parcourue x", 0, 12, 0.05, 1, "m", stop);
    var demo = D.demo(k, function(){ kk.set(3); orb.remet(); drive(0); }), ro = k.readouts(["Hauteur f(x)", "Écart f(x) − 2", "Position", "Croisement en x = 2/k"]), nt = D.note(k);
    function stop(){ demo.stop(); X = +sx.value; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    var XP = (2 + Math.sqrt(13)) / 3;   /* sommet pour k = 3 */
    function drive(t){ X = va(t, [[0.5, 0], [3.1, 2 / 3], [6.2, 2 / 3], [8.2, XP], [11, XP], [15.2, 12]]); sx.set(X); }
    var TI = [[0, "Il vise 2 m : va-t-il dépasser ?"],
      [3.2, [["Oui : il "], ["coupe la ligne", LIG]], ["après 2/3 de mètre parcouru, il est pile à 2 m", "après 0,67 m, il est pile à 2 m"]],
      [6.2, "Il continue de monter"],
      [8.3, [["Au plus haut : "], ["2,80 m", ORA]], "0,80 m de trop"],
      [11, "Puis il redescend"],
      [15.3, [["Après 12 m : "], ["0,23 m", ORA], [" de trop"]], ["il reste au-dessus et l'écart diminue toujours", "l'écart diminue toujours"]],
      [20, [["Il dépasse "], ["une fois", LIG], [", puis revient"]], ["la courbe coupe son asymptote y = 2, puis s'en approche", "la courbe coupe l'asymptote y = 2"]]];
    function f(x){ return (2 * x * x + kk.value * x) / (x * x + 1); } function haut(){ var z = +kk.value; return z > 0 ? 1 + Math.sqrt(1 + z * z / 4) : 2; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, Y = G.Y, g = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 20 && p.y < A.B + 20, d = Y && p.y < HC - 4 && G.P && Math.hypot(p.x - G.P[0], p.y - G.P[1]) < 34;
      if (!drag && orb.geste(type, p, g || d || p.y > HC - 4)) return; if (type === "move"){ c.cv.style.cursor = g || d ? "ew-resize" : p.y < HC - 4 ? "grab" : "default"; return; }
      if (type === "down" && (g || d)){ drag = g ? "g" : "d"; stop(); } if (drag && (type === "down" || type === "drag")){ var o = Y.I(0, 0, 0)[0], u = Y.I(1, 0, 0)[0] - o; X = D.clamp(drag === "g" ? A.ix(p.x) : ((p.x - o) / u - A0) / UA, 0, 12); X = Math.round(X * 20) / 20; sx.set(X); } if (type === "up") drag = false; });
    /* ---- maquette ---- */
    var a0 = -1.55, a1 = 1.55, b0 = -0.52, b1 = 0.46; function ga(x){ return A0 + x * UA; }
    function decor(x, Y){ var n = Y.n, i, m = n ? "#8fa4c4" : "#ffffff", e = n ? "#c5d4ea" : "#2c5d3a"; Y.socle(x, a0, a1, b0, b1, {sol:"herbe", pas:0.31});
      Y.poly(x, [[ga(0), -0.07, 0.002], [ga(12), -0.07, 0.002], [ga(12), 0.07, 0.002], [ga(0), 0.07, 0.002]], n ? "#33425c" : "#cfd6de"); for (i = 0; i < 12; i += 2) Y.poly(x, [[ga(i + 0.4), -0.008, 0.004], [ga(i + 1.5), -0.008, 0.004], [ga(i + 1.5), 0.008, 0.004], [ga(i + 0.4), 0.008, 0.004]], m);
      for (i = 0; i <= 12; i++) Y.poly(x, [[ga(i) - 0.005, 0.07, 0.003], [ga(i) + 0.005, 0.07, 0.003], [ga(i) + 0.005, i % 2 ? 0.11 : 0.15, 0.003], [ga(i) - 0.005, i % 2 ? 0.11 : 0.15, 0.003]], e);
      [0, 4, 8, 12].forEach(function(v){ Y.plan(x, [ga(v), 0.24, 0.003], [0.01, 0, 0], [0, 0.01, 0], function(z){ z.fillStyle = e; z.font = "800 14px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillText(v + (v === 12 ? " m" : ""), 0, 0); }); });
      /* aire de départ */
      Y.disque(x, ga(0), 0, 0.005, 0.17, n ? "#52688c" : "#f4f7fb"); Y.disque(x, ga(0), 0, 0.006, 0.145, n ? "#2a3d5e" : "#3f6fa8"); Y.disque(x, ga(0), 0, 0.007, 0.115, n ? "#3a5380" : "#6f9ccc"); Y.poly(x, [[ga(0) - 0.05, -0.05, 0.008], [ga(0) - 0.03, -0.05, 0.008], [ga(0) - 0.03, 0.05, 0.008], [ga(0) - 0.05, 0.05, 0.008]], m); Y.poly(x, [[ga(0) + 0.03, -0.05, 0.008], [ga(0) + 0.05, -0.05, 0.008], [ga(0) + 0.05, 0.05, 0.008], [ga(0) + 0.03, 0.05, 0.008]], m); Y.poly(x, [[ga(0) - 0.03, -0.01, 0.008], [ga(0) + 0.03, -0.01, 0.008], [ga(0) + 0.03, 0.01, 0.008], [ga(0) - 0.03, 0.01, 0.008]], m); }
    function poteau(x, Y, a, hu){ var n = Y.n, z = 2 * hu, h = z + 0.1, i; Y.ombre(x, a, 0, 0.05, 0.25); Y.cyl(x, a, 0, 0, 0.045, 0.03, n ? "#4d6a93" : "#7f8fa6"); Y.tige(x, [a, 0, 0.02], [a, 0, h], 0.028, n ? "#8fa2bf" : "#dfe6ee"); for (i = 1; i < 2.01; i++) Y.tige(x, [a - 0.028, 0, i * hu], [a + 0.028, 0, i * hu], 0.012, n ? "#1b3558" : "#44597a"); Y.boite(x, a - 0.035, -0.035, z - 0.035, 0.07, 0.07, 0.07, n ? ["#2d8b67", "#1b6b4d", "#14543c"] : ["#35c08c", "#15996a", "#0f7a55"]); }
    function drone(x, Y, a, c0, t, tourne){ var n = Y.n, r = 0.125, z = c0 + 0.07, i, br = n ? "#5b6f90" : "#2b3d5c", L = [[-1, -1], [1, -1], [-1, 1], [1, 1]]; L = L.map(function(q){ return [q[0], q[1], Y.prof(a + q[0] * r, q[1] * r)]; }).sort(function(p, q){ return p[2] - q[2]; });
      [[-0.05], [0.05]].forEach(function(q){ Y.tige(x, [a + q[0], -0.05, z - 0.01], [a + q[0] * 1.5, -0.06, c0 + 0.006], 0.012, br); Y.tige(x, [a + q[0], 0.05, z - 0.01], [a + q[0] * 1.5, 0.06, c0 + 0.006], 0.012, br); Y.tige(x, [a + q[0] * 1.5, -0.08, c0 + 0.006], [a + q[0] * 1.5, 0.08, c0 + 0.006], 0.013, br); });
      function rotor(q){ var A = a + q[0] * r, B = q[1] * r, p = Y.I(A, B, z + 0.045), R = 0.082; Y.tige(x, [a, 0, z + 0.01], [A, B, z + 0.01], 0.026, br); Y.cyl(x, A, B, z - 0.008, 0.018, 0.045, n ? "#93a6c4" : "#c9d3e0"); x.save(); x.beginPath(); x.ellipse(p[0], p[1], R * Y.rx, R * Y.ry, 0, 0, 6.2832); x.fillStyle = n ? "rgba(190,210,240,.28)" : "rgba(60,85,120,.20)"; x.fill(); x.strokeStyle = n ? "rgba(200,220,250,.6)" : "rgba(40,65,105,.45)"; x.lineWidth = 1; x.stroke(); var g = tourne ? t * 34 * (q[0] * q[1]) : 0.6; [0, 3.1416].forEach(function(o){ var s = Y.I(A + Math.cos(g + o) * R * 0.95, B + Math.sin(g + o) * R * 0.95, z + 0.045); D.line(x, [p, s], n ? "#dbe6f6" : "#22324d", 2); }); x.restore(); }
      rotor(L[0]); rotor(L[1]); Y.boite(x, a - 0.062, -0.045, z - 0.02, 0.124, 0.09, 0.05, n ? ["#ffb765", "#d9822b", "#b0641a"] : ["#ffb765", "#ee8f2e", "#cf7118"]); Y.boite(x, a - 0.03, -0.028, z + 0.03, 0.06, 0.056, 0.018, n ? "#31425e" : "#2b3d5c"); rotor(L[2]); rotor(L[3]); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), K = +kk.value, y = f(X), ec = y - 2, x0 = K ? 2 / K : 99, fm = haut(), hu = Math.min(0.37, 1.05 / fm), sur = Math.abs(ec) < 0.005, sgn = ec > 0 ? "au-dessus" : "en dessous", n2 = function(v){ return D.fx(v, 2); }, xt = D.nz(X, 2);
      Q.fond(ctx, c.W, c.H);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, X < 0.005 ? [["Au sol : "], ["2 m", ORA], [" en dessous"]] : sur ? [["Pile sur la ligne des "], ["2 m", LIG]] : [["Écart : "], [n2(Math.abs(ec)) + " m", ORA], [" " + sgn]], !K ? "k = 0 : il ne coupe jamais la ligne" : X < x0 - 0.005 ? "il coupera la ligne en x = 2/k ≈ ".replace("≈", Math.abs(x0 * 100 - Math.round(x0 * 100)) < 1e-9 ? "=" : "≈") + D.nz(x0, 2) + " m" : ["une seule coupe, en x = 2/k" + D.sg(x0, 2) + D.nz(x0, 2) + " m", "coupée en x" + D.sg(x0, 2) + D.nz(x0, 2) + " m"]);
      var s0 = Math.min((W - 30) / 3.55, 110), ext = [[a0, b0, -0.2], [a1, b0, -0.2], [a1, b1, -0.3], [a0, b1, -0.3], [ga(1.2), 0, fm * hu + 0.3], [ga(3), 0, fm * hu + 0.3], [a0, b0, 0], [a1, 0, 2 * hu + 0.15]], Y = G.Y = Q.cadre(s0, W / 2 - 0.03 * s0, HC - 16 - 1.2 * s0, dk, orb, ext, W, 92, HC - 12), I3 = Y.I, a = ga(X), cz = y * hu, lz = 2 * hu, P = G.P = I3(a, 0, cz + 0.07), i, PT = [], u;
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "s", function(x){ decor(x, Y); });
        Y.trie(ctx, [[-0.5, -0.4, function(){ Y.arbre(ctx, -0.5, -0.4, 0.42, T0); }], [0.95, -0.38, function(){ Y.arbre(ctx, 0.95, -0.38, 0.5, T0); }], [1.3, -0.42, function(){ Y.arbre(ctx, 1.3, -0.42, 0.36, T0); }]]);
        poteau(ctx, Y, a0 + 0.06, hu);
        /* rideau entre la courbe et la ligne : l'écart */
        for (i = 0; i <= 140; i++){ u = X * i / 140; PT.push([ga(u), 0, f(u) * hu]); } for (i = 0; i < 140; i++){ var p = PT[i], q = PT[i + 1]; Y.poly(ctx, [p, q, [q[0], 0, lz], [p[0], 0, lz]], "#f39a3d", dk ? 0.42 : 0.34); }
        /* ligne des 2 m */
        D.line(ctx, [I3(a0 + 0.06, 0, lz), I3(a1 - 0.06, 0, lz)], "rgba(40,200,140,.30)", 8); D.line(ctx, [I3(a0 + 0.06, 0, lz), I3(a1 - 0.06, 0, lz)], dk ? "#3ddc97" : LIG, 3);
        if (!on){ var F = []; for (i = 0; i <= 140; i++) F.push(I3(ga(12 * i / 140), 0, f(12 * i / 140) * hu)); D.line(ctx, F, dk ? "rgba(125,178,255,.45)" : "rgba(26,95,168,.32)", 2, [6, 5]); }
        D.line(ctx, PT.map(function(p){ return I3(p[0], p[1], p[2]); }), dk ? "#7db2ff" : BLE, mob ? 3.6 : 4.4);
        poteau(ctx, Y, a1 - 0.06, hu);
        /* point de croisement, fil à plomb, ombre, drone */
        if (K && X >= x0 - 0.005){ var z = I3(ga(x0), 0, lz); D.disc(ctx, z[0], z[1], 7, "#ffffff"); D.disc(ctx, z[0], z[1], 5, LIG); }
        Y.disque(ctx, a, 0, 0.009, 0.11, "#0b2038", 0.26 - 0.05 * Math.min(2, y)); if (y > 0.1) D.line(ctx, [I3(a, 0, 0), I3(a, 0, cz)], dk ? "#dbe6f6" : "#44597a", 1.4, [3, 4]); drone(ctx, Y, a, cz, T0, !on || t > 0.15); });
      if (!on && !drag) D.appel(ctx, P[0], P[1], 20, ORA, T0);
      /* étiquettes */
      var ts = mob ? 14 : 15, e2 = I3(a1 - 0.06, 0, lz + 0.05), ht = D.fx(y, 2) + " m", q1 = on && ((t > 6.2 && t < 8.3) || (t > 11 && t < 15.3) || t < 3.2); var pr = X > 8.6, bas = I3(a0 + 0.06, 0, lz + 0.07);
      if (pr && bas[1] > 124) Q.tag(ctx, bas[0] - 6, bas[1] - 30, [["y = 2 m", LIG, ts]], bas[0], bas[1] - 2, W); else if (pr) Q.tag(ctx, bas[0] - 50, bas[1] + 34, [["y = 2 m", LIG, ts]], bas[0] - 5, bas[1] + 10, W); else Q.tag(ctx, Math.min(e2[0] + 4, W - 40), e2[1] - 28, [["y = 2 m", LIG, ts]], e2[0], e2[1] - 2, W);
      if (pr) Q.tag(ctx, P[0] + 14, P[1] - 52, [[q1 ? "?" : ht, ENC, ts + 1]], P[0], P[1] - 14, W); else if (!(on && t < 0.6)) Q.tag(ctx, P[0] + 74, P[1] - 12, [[q1 ? "?" : ht, ENC, ts + 1]], P[0] + 30, P[1] - 4, W);
      if (!SFA.studio) orb.conseil(ctx, 98, HC - 18, T0);
      /* ---- carte : le graphe ---- */
      Q.carte(ctx, 14, HC, W - 28, H - HC - 14); var ym = Math.max(3.3, fm * 1.14), yt = []; for (i = 0; i <= ym; i++) yt.push([i, null]);
      var A = G.A = D.plot(ctx, {L:50, R:W - 34, T:HC + 38, B:H - 46, x0:0, x1:12, y0:0, y1:ym, xt:[0, 2, 4, 6, 8, 10, 12].map(function(v){ return [v, null]; }), yt:yt}); [0, 2, 4, 6, 8, 10, 12].forEach(function(v){ D.T(ctx, "" + v, A.X(v), A.B + 12, {s:14, w:600, c:D.MUT}); }); for (i = 0; i <= ym; i++) D.T(ctx, "" + i, 40, A.Y(i), {s:14, w:i === 2 ? 900 : 600, c:i === 2 ? LIG : D.MUT, a:"right"});
      D.T(ctx, "hauteur f(x) en m", 28, HC + 18, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "x en m", A.R + 8, H - 20 - 4 + 1, {s:14, w:700, c:D.MUT, a:"right"});
      var g = [], full = [], x9; for (i = 0; i <= 160; i++){ x9 = 12 * i / 160; full.push([A.X(x9), A.Y(f(x9))]); x9 = X * i / 160; g.push([A.X(x9), A.Y(f(x9))]); } if (!on) D.raw(ctx, function(){ D.line(ctx, full, dk ? "#3d5a86" : "#bcd0e8", 2.4); });
      D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= dk ? 0.4 : 0.32; ctx.fillStyle = "#f39a3d"; ctx.beginPath(); ctx.moveTo(A.X(0), A.Y(2)); g.forEach(function(p){ ctx.lineTo(p[0], p[1]); }); ctx.lineTo(A.X(X), A.Y(2)); ctx.closePath(); ctx.fill(); ctx.restore(); }); D.line(ctx, [[A.L, A.Y(2)], [A.R, A.Y(2)]], LIG, 2.4, [8, 5]); D.line(ctx, g, BLE, 3.4);
      if (K && X >= x0 - 0.005) D.dot(ctx, A.X(x0), A.Y(2), LIG, 5); D.eq(ctx, ["f(x) = ", {f:[K ? "2x² + " + D.nz(K, 1).replace(/^1$/, "") + "x" : "2x²", "x² + 1"]}], A.R - 6, A.Y(0.85), {s:mob ? 15 : 17, a:"right", c:BLE}); if (!on) D.appel(ctx, A.X(X), A.Y(y), 8, BLE, T0); D.dot(ctx, A.X(X), A.Y(y), BLE, 6.5); V.end();
      /* ---- cases ---- */
      ro.set(0, q1 ? "?" : ht); ro.set(1, q1 ? "?" : (sur ? "0" : (ec > 0 ? "+" : "−") + n2(Math.abs(ec))) + " m"); ro.set(2, q1 ? "?" : sur ? "sur la ligne" : sgn); ro.set(3, on && t < 3.2 ? "?" : K ? (D.sg(x0, 2) === " ≈ " ? "≈ " : "") + D.nz(x0, 2) + " m" : "aucun");
      nt(on && t < 3.2 ? "Le drone avance et monte. Sa hauteur est f(x), x étant la distance parcourue (valeurs d'exemple)." : !K ? "k = 0 : f(x) − 2 = −2/(x² + 1) est toujours négatif. La courbe s'approche de y = 2 par en dessous, sans la couper." : "f(x) − 2 = (" + D.nz(K, 1).replace(/^1$/, "") + "x − 2)/(x² + 1) : négatif avant x = 2/k, positif après, et de plus en plus petit quand x devient grand. Une seule coupe, puis la courbe revient vers y = 2.", on && t < 3.2 ? "" : "ok"); }
    k.draw(function(){ if (!demo.on) X = +sx.value; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c04-croise> */

/* 3. Continuité : le crayon */
var SC = {
  a:{n:"Continue : f(x) = x + 1", fL:function(x){ return x + 1; }, fR:function(x){ return x + 1; }, f2:3, lg:3, ld:3},
  b:{n:"Trou : f(2) n'existe pas", fL:function(x){ return x + 1; }, fR:function(x){ return x + 1; }, f2:NaN, lg:3, ld:3},
  c:{n:"Point déplacé : f(2) = 1", fL:function(x){ return x + 1; }, fR:function(x){ return x + 1; }, f2:1, lg:3, ld:3},
  d:{n:"Saut : 3 à gauche, 4 à droite", fL:function(x){ return x + 1; }, fR:function(x){ return x + 2; }, f2:3, lg:3, ld:4},
  e:{n:"Asymptote verticale : 3 + 1/(x − 2)", fL:function(x){ return 3 + 1/(x - 2); }, fR:function(x){ return 3 + 1/(x - 2); }, f2:NaN, lg:-Infinity, ld:Infinity}
};
/* <v8 m5-c04-continuite> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : une table traçante dessine la courbe ; le crayon reste posé, ou doit se lever en x = 2 ; trois voyants donnent le critère */
var H = 604, LV = 19, X1 = function(x){ return x + 1; }, X2 = function(x){ return x + 2; }, XE = function(x){ return 3 + 1 / (x - 2); };
var CAS = {
  a:{n:"Continue : f(x) = x + 1", L:X1, R:X1, f2:3, g:3, d:3},
  b:{n:"Trou : f(2) n'existe pas", L:X1, R:X1, f2:null, g:3, d:3},
  c:{n:"Point déplacé : f(2) = 1", L:X1, R:X1, f2:1, g:3, d:3},
  d:{n:"Saut : 3 à gauche, 4 à droite", L:X1, R:X2, f2:3, g:3, d:4},
  e:{n:"Asymptote verticale : 3 + 1/(x − 2)", L:XE, R:XE, f2:null, g:-Infinity, d:Infinity}
};
SFA.sim({
  id:"m5-c04-continuite", ch:"c04", tag:"Critère",
  titre:"Continue en 2 ? Le crayon et le critère",
  resume:"Une machine trace la courbe. Le crayon doit-il se lever en x = 2 ? Trois voyants donnent la réponse.",
  but:"Choisis une courbe, puis glisse le crayon sur la feuille : passe-t-il en x = 2 sans se lever ? Compare avec les trois voyants du critère.",
  aRetenir:"f est continue en a si (1) f(a) existe, (2) lim f(x) existe (limites à gauche et à droite égales), (3) lim f(x) = f(a). Si l'une des trois conditions échoue, f n'est pas continue en a.",
  piege:"« On peut tracer sans lever le crayon » est une image, pas un critère. La fonction 1/x est continue en tout x ≠ 0, et pourtant sa courbe a deux morceaux : elle n'est pas définie en 0.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 30.6, T0 = 0, st = {x:0, u:0, k:"a", sh:1, av:"a"}, drag = false, jeu = -1, G = {};
    var sel = k.select("Courbe", Object.keys(CAS).map(function(q){ return [q, CAS[q].n]; }), "a", function(){ stop(1); });
    var sx = k.slider("Position du crayon x", 0, 4, 0.05, 0.8, "", function(){ stop(); });
    k.button("✎ Tracer la courbe", function(){ stop(); jeu = 0; st.x = 0; st.u = 0; }, true);
    var demo = D.demo(k, function(){ jeu = -1; drive(0); }), ro = k.readouts(["① f(2) existe ?", "② limite en 2 ?", "③ limite = f(2) ?", "Continue en 2 ?"]), nt = D.note(k);
    function stop(q){ if (demo.on){ if (!q && sel.value !== st.k) sel.set(st.k); } demo.stop(); jeu = -1; st.k = sel.value; st.sh = 1; st.x = sx.value; st.u = 0.5; }
    function ok(d){ return d.f2 !== null && d.g === d.d && isFinite(d.g) && d.f2 === d.g; }
    /* un tracé : de t0 à t1 on va de 0 à 2, pause en 2 (crayon levé) jusqu'à t2, puis de 2 à 4 jusqu'à t3 */
    function trace(t, t0, t1, t2, t3){ if (t <= t1){ st.x = 2 * D.u(t, t0, t1); st.u = 0; } else if (t < t2){ st.x = 2; st.u = (t - t1) / (t2 - t1); } else { st.x = 2 + 2 * D.u(t, t2, t3); st.u = 1; } }
    function drive(t){ var q = t < 8 ? "a" : t < 16.6 ? "b" : t < 25.2 ? "d" : "a"; st.av = t < 8 ? "a" : t < 16.6 ? "a" : t < 25.2 ? "b" : "d"; st.k = q; st.sh = t < 8 ? 1 : D.ease(D.u(t, t < 16.6 ? 8 : t < 25.2 ? 16.6 : 25.2, (t < 16.6 ? 8 : t < 25.2 ? 16.6 : 25.2) + 0.7));
      if (q === "a" && t < 8) trace(t, 0.2, 2.4, 2.4, 4.6); else if (q === "b") trace(t, 8.9, 10.7, 12.1, 13.9); else if (q === "d") trace(t, 17.5, 19.3, 20.8, 22.6); else trace(t, 26, 27.3, 27.3, 28.6); }
    var TI = [[0, "Faut-il lever le crayon en 2 ?"],
      [3.3, [["Ici, non : "], ["continue en 2", D.GREEN]], ["f(2) = 3, et la courbe y arrive des deux côtés", "la courbe arrive à f(2) = 3 des deux côtés"]],
      [8, "On retire un seul point"],
      [12.1, [["Un trou : "], ["le crayon se lève", D.RED]], ["f(2) n'existe pas : pas continue en 2"]],
      [16.6, "On décale le côté droit"],
      [20.8, [["Un saut : "], ["le crayon se lève", D.RED]], ["3 à gauche, 4 à droite : pas continue en 2"]],
      [25.2, [["Continue : "], ["le crayon reste posé", D.GREEN]], ["f(2) existe, la limite aussi, et elles sont égales"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var inn = p.y > A.T - 50 && p.y < A.B + 20; if (type === "move"){ c.cv.style.cursor = inn ? "grab" : "default"; return; } if (type === "down" && inn){ stop(); drag = true; } if (drag && (type === "down" || type === "drag")){ var x = D.clamp(A.ix(p.x), 0, 4); if (Math.abs(x - 2) < 0.07) x = 2; sx.set(Math.round(x * 20) / 20); st.x = sx.value; st.u = 0.5; } if (type === "up") drag = false; render(); });
    /* ---- dessin de la machine ---- */
    function metal(ctx, x0, y0, x1, y1, v, dk){ return D.lin(ctx, x0, y0, x1, y1, dk ? [[0, D.shade("#3a4c6a", 0.10 * v)], [0.5, "#31425e"], [1, "#22304a"]] : [[0, "#fbfcfe"], [0.45, "#dfe5ed"], [1, "#b9c3d1"]]); }
    function boitier(ctx, W, y0, y1, dk){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(20,40,70,.25)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; D.rr(ctx, 10, y0, W - 20, y1 - y0, 16); ctx.fillStyle = dk ? "#1c2a42" : "#cfd7e2"; ctx.fill(); ctx.restore(); D.rr(ctx, 10, y0, W - 20, y1 - y0, 16); ctx.fillStyle = metal(ctx, 0, y0, 0, y1, 1, dk); ctx.fill(); D.rr(ctx, 17, y0 + 7, W - 34, y1 - y0 - 14, 11); ctx.fillStyle = dk ? "#121d31" : "#aeb9c8"; ctx.fill(); }
    function rail(ctx, x0, x1, y, dk){ D.rr(ctx, x0, y - 3.5, x1 - x0, 7, 3.5); ctx.fillStyle = D.lin(ctx, 0, y - 3.5, 0, y + 3.5, dk ? [[0, "#93a6c4"], [0.4, "#5d7090"], [1, "#2c3b56"]] : [[0, "#ffffff"], [0.35, "#e8edf4"], [1, "#77859a"]]); ctx.fill(); }
    function feuille(ctx, A, q, x, u, W, yA, yB, dk, complet){ var d = CAS[q], i; /* papier, quadrillage, axes, modèle pâle, trait déjà tracé */
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#1e2d48" : "#ffffff"; ctx.fillRect(24, yA, W - 48, yB - yA); var g = dk ? "rgba(140,170,220,.13)" : "rgba(26,95,168,.10)"; for (i = 0; i <= 8; i++) D.line(ctx, [[A.X(i / 2), A.T], [A.X(i / 2), A.B]], g, 1); for (i = -1; i <= 7; i++) D.line(ctx, [[A.L, A.Y(i)], [A.R, A.Y(i)]], g, 1); });
      D.arrow(ctx, A.L - 6, A.Y(0), A.R + 14, A.Y(0), D.MUT, 1.5, 8); D.arrow(ctx, A.L, A.B + 2, A.L, A.T - 10, D.MUT, 1.5, 8); for (i = 1; i <= 4; i++) D.T(ctx, "" + i, A.X(i), A.Y(0) + 13, {s:i === 2 ? 16 : 13, w:i === 2 ? 900 : 600, c:i === 2 ? D.INK : D.MUT}); [1, 2, 3, 4, 5, 6].forEach(function(v){ D.T(ctx, "" + v, A.L - 9, A.Y(v), {s:13, w:600, c:D.MUT, a:"right"}); });
      D.line(ctx, [[A.X(2), A.T], [A.X(2), A.Y(0)]], D.MUT, 1.3, [4, 5]);
      function arc(f, a, b, col, w){ var P = [], z, y; for (i = 0; i <= 90; i++){ z = a + (b - a) * i / 90; y = f(z); if (y > -1.02 && y < 7.02) P.push([A.X(z), A.Y(y)]); } if (P.length > 1) D.line(ctx, P, col, w); }
      var pale = dk ? "#3d5478" : "#c9d6e6"; D.raw(ctx, function(){ arc(d.L, 0, 2 - 1e-6, pale, 2.4); arc(d.R, 2 + 1e-6, 4, pale, 2.4); });
      arc(d.L, 0, Math.min(x, 2 - 1e-6), D.BLUE, 4); if (x > 2) arc(d.R, 2 + 1e-6, x, D.BLUE, 4);
      var vu = x > 2 || (x === 2 && u > 0.02), rond = function(v, plein){ D.raw(ctx, function(){ D.disc(ctx, A.X(2), A.Y(v), 7, dk ? "#1e2d48" : "#ffffff"); }); if (plein) D.disc(ctx, A.X(2), A.Y(v), 6.5, D.BLUE); else { ctx.strokeStyle = vu ? D.BLUE : D.MUT; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(A.X(2), A.Y(v), 6, 0, 6.2832); ctx.stroke(); } };
      if (isFinite(d.g) && !ok(d)){ if (d.f2 !== d.g) rond(d.g); if (d.d !== d.g) rond(d.d); if (d.f2 !== null && (vu || q === "d" ? vu : false)) rond(d.f2, 1); }
      if (q === "a" && (x > 2 || complet)) D.disc(ctx, A.X(2), A.Y(3), 6, D.BLUE); }
    function crayon(ctx, x, y, lev, dk){ var h = LV * lev, pe = dk ? "#ffb04a" : "#e08a1e"; /* pointe en (x, y) quand il est posé */
      ctx.save(); ctx.globalAlpha *= 0.34 - 0.12 * lev; ctx.fillStyle = "#000c1c"; ctx.beginPath(); ctx.ellipse(x + 5 + h * 0.8, y + 2 + h * 0.45, 9 + h * 0.25, 3.6 + h * 0.1, 0, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(x, y - h); ctx.scale(1.34, 1.34);
      ctx.fillStyle = "#26364f"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-2, -5); ctx.lineTo(2, -5); ctx.closePath(); ctx.fill(); ctx.fillStyle = D.lin(ctx, -6, 0, 6, 0, [[0, "#fbe3bd"], [1, "#d3ab74"]]); ctx.beginPath(); ctx.moveTo(-2, -5); ctx.lineTo(2, -5); ctx.lineTo(6, -16); ctx.lineTo(-6, -16); ctx.closePath(); ctx.fill();
      [[-6, 4, 0.28], [-2, 4, 0], [2, 4, -0.24]].forEach(function(q){ ctx.fillStyle = D.shade(pe, q[2]); ctx.beginPath(); ctx.moveTo(q[0], -15.5); ctx.quadraticCurveTo(q[0] + 2, -18.5, q[0] + 4.1, -15.5); ctx.lineTo(q[0] + 4.1, -46); ctx.lineTo(q[0], -46); ctx.closePath(); ctx.fill(); }); ctx.fillStyle = D.lin(ctx, -6, 0, 6, 0, [[0, "#e6ebf2"], [1, "#8290a5"]]); ctx.fillRect(-6, -50, 12, 4); D.rr(ctx, -6, -56, 12, 6.4, 2.6); ctx.fillStyle = D.lin(ctx, -6, 0, 6, 0, [[0, "#ee9aa0"], [1, "#c05a63"]]); ctx.fill(); ctx.restore(); }
    function pont(ctx, bx, y, lev, W, y0, y1, dk){ /* bras vertical, ses deux patins et le chariot qui tient le crayon */ var h = LV * lev;
      ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.55)" : "rgba(20,40,70,.35)"; ctx.shadowBlur = 9; ctx.shadowOffsetX = 5; ctx.shadowOffsetY = 3; D.rr(ctx, bx - 7, y0, 14, y1 - y0, 5); ctx.fillStyle = D.lin(ctx, bx - 7, 0, bx + 7, 0, dk ? [[0, "#9db0cd"], [0.5, "#64789a"], [1, "#33435f"]] : [[0, "#ffffff"], [0.45, "#dde4ed"], [1, "#98a5b8"]]); ctx.fill(); ctx.restore();
      [y0, y1].forEach(function(z){ D.rr(ctx, bx - 15, z - 9, 30, 18, 5); ctx.fillStyle = D.lin(ctx, 0, z - 9, 0, z + 9, [[0, "#4b6184"], [1, "#22324d"]]); ctx.fill(); });
      ctx.save(); ctx.shadowColor = "rgba(10,25,50,.35)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; D.rr(ctx, bx - 37, y - 54 - h, 49, 25, 6); ctx.fillStyle = D.lin(ctx, 0, y - 54 - h, 0, y - 29 - h, [[0, "#3f6fa8"], [1, "#1c4473"]]); ctx.fill(); ctx.restore(); D.disc(ctx, bx + 2, y - 41.5 - h, 5.2, lev > 0.3 ? "#ff5a4d" : "#3ddc97"); D.disc(ctx, bx + 0.6, y - 43.2 - h, 1.7, "rgba(255,255,255,.8)"); }
    function voyant(ctx, x, y, e, dk){ /* e : 1 vert, 0 rouge, null éteint */ var co = e === null ? (dk ? "#51627f" : "#b4bfcd") : e ? "#1fa672" : "#d8402f"; if (e !== null){ ctx.save(); ctx.globalAlpha *= 0.28; D.disc(ctx, x, y, 17, co); ctx.restore(); } D.disc(ctx, x, y, 12.5, dk ? "#0d1729" : "#8b97a8"); D.disc(ctx, x, y, 10.5, co); ctx.fillStyle = D.rad(ctx, x - 3, y - 4, 0, 11, [[0, "rgba(255,255,255,.75)"], [0.5, "rgba(255,255,255,.12)"], [1, "rgba(0,0,0,.18)"]]); ctx.beginPath(); ctx.arc(x, y, 10.5, 0, 6.2832); ctx.fill(); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), on = demo.on, t = demo.t, mob = W < 420, q = st.k, d = CAS[q], x = st.x, u = st.u, K = ok(d), h = D.titre(t, TI), nb = function(v){ return v === Infinity ? "+∞" : v === -Infinity ? "−∞" : D.fx(v, 0); };
      if (on) D.head(ctx, W, h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, K ? [["Continue en 2", D.GREEN]] : [["Pas continue en 2", D.RED]], {a:"le crayon passe en 2 sans se lever", b:"f(2) n'existe pas : il reste un trou", c:["la courbe arrive à 3, mais f(2) = 1"], d:["3 à gauche, 4 à droite : la courbe saute"], e:["la courbe s'échappe : f(2) n'existe pas"]}[q]);
      var y0 = 94, y1 = 444, A = G.A = {L:60, R:W - 76, T:134, B:410}; A.X = function(v){ return A.L + v / 4 * (A.R - A.L); }; A.Y = function(v){ return A.B - (v + 1) / 8 * (A.B - A.T); }; A.ix = function(p){ return (p - A.L) / (A.R - A.L) * 4; };
      D.raw(ctx, function(){ boitier(ctx, W, y0, y1, dk); });
      /* feuilles : la neuve pousse l'ancienne */
      var pa = y0 + 22, pb = y1 - 22, hp = pb - pa; ctx.save(); ctx.beginPath(); ctx.rect(24, pa, W - 48, hp); ctx.clip(); if (st.sh < 1){ ctx.save(); ctx.translate(0, -st.sh * hp); feuille(ctx, A, st.av, 4, 1, W, pa, pb, dk, 1); ctx.restore(); ctx.save(); ctx.translate(0, (1 - st.sh) * hp); feuille(ctx, A, q, 0, 0, W, pa, pb, dk); ctx.restore(); D.line(ctx, [[24, pa + (1 - st.sh) * hp], [W - 24, pa + (1 - st.sh) * hp]], D.MUT, 1); } else feuille(ctx, A, q, x, u, W, pa, pb, dk); ctx.restore();
      /* position et hauteur du crayon */
      var y, lev = 0, v; if (x < 2) y = d.L(x); else if (x > 2) y = d.R(x); else if (K) y = 3; else if (q === "b") y = 3; else if (q === "c") y = u < 0.5 ? D.lerp(3, 1, D.ease(D.u(u, 0.1, 0.42))) : D.lerp(1, 3, D.ease(D.u(u, 0.58, 0.9))); else if (q === "d") y = D.lerp(3, 4, D.ease(D.u(u, 0.2, 0.8))); else y = D.lerp(-1, 7, D.ease(u));
      if (!K){ if (x === 2){ v = Math.min(D.u(u, 0, 0.18), 1 - D.u(u, 0.82, 1)); if (q === "c") v = Math.min(v, D.clamp(Math.abs(u - 0.5) * 8 - 0.1, 0, 1)); lev = D.ease(v); } else if (!on && jeu < 0 && x > 2) lev = 0; } if (y < -1){ y = -1; lev = 1; } if (y > 5.6 && q === "e"){ y = 5.6; lev = 1; } if (st.sh < 1) lev = Math.max(lev, 1);
      var px = A.X(st.sh < 1 ? 4 * (1 - st.sh) : x), py = A.Y(st.sh < 1 ? D.lerp(st.av === "d" ? 6 : 5, 1, st.sh) : y);
      /* ce que le trait montre en 2 */
      var fini = x > 2 || (!on && jeu < 0), X2 = A.X(2), mont = st.sh === 1 && !K && fini && (px - 14 > X2 + 64 || px + 46 < X2 - 46);
      if (mont){ if (q === "d"){ D.arrow(ctx, X2 + 16, A.Y(3) - 1, X2 + 16, A.Y(4) + 1, D.RED, 2.6, 10); D.T(ctx, "saut", X2 + 26, A.Y(3.18), {s:16, w:800, c:D.RED, a:"left"}); D.T(ctx, "3", X2 + 11, A.Y(3) + 19, {s:16, w:800, c:D.BLUE}); D.T(ctx, "4", X2 - 12, A.Y(4) - 17, {s:16, w:800, c:D.BLUE}); } else if (q === "b") D.T(ctx, "trou", X2 + 16, A.Y(3) + 16, {s:16, w:800, c:D.RED, a:"left"}); else if (q === "c"){ D.T(ctx, "limite : 3", X2 + 16, A.Y(3) + 16, {s:15, w:800, c:D.BLUE, a:"left"}); D.T(ctx, "f(2) = 1", X2 + 14, A.Y(1), {s:15, w:800, c:D.RED, a:"left"}); } else { D.T(ctx, "vers −∞", X2 - 14, A.Y(0.75), {s:14.5, w:800, c:D.RED, a:"right"}); D.T(ctx, "vers +∞", X2 + 42, A.Y(6.3), {s:14.5, w:800, c:D.RED, a:"left"}); } }
      D.raw(ctx, function(){ rail(ctx, 22, W - 22, y0 + 13, dk); rail(ctx, 22, W - 22, y1 - 13, dk); pont(ctx, px + 27, py, lev, W, y0 + 13, y1 - 13, dk); crayon(ctx, px, py, lev, dk); });
      if (!on && !drag && jeu < 0) D.appel(ctx, px, py, 9, D.OTX, T0);
      if (lev > 0.6 && st.sh === 1 && x === 2){ D.tag(ctx, "crayon levé", px, Math.max(y0 + 36, py - 114), {s:14.5, bg:"#c8372d"}); }
      /* voyants */
      var vis = !on || (t >= 3.3 && t < 8) || (t >= 12.1 && t < 16.6) || (t >= 20.8 && t < 25.2) || t >= 25.9, e1 = d.f2 !== null, e2 = d.g === d.d && isFinite(d.g), yc = 456, hc = H - yc - 12; D.card(ctx, 10, yc, W - 20, hc);
      [[mob ? "f(2) existe" : "f(2) existe", e1, e1 ? "f(2) = " + nb(d.f2) : "non"], [mob ? (q === "e" ? "limite en 2" : "même limite des 2 côtés") : "même limite des deux côtés", e2, e2 ? nb(d.g) + " et " + nb(d.d) : nb(d.g) + " et " + nb(d.d)], ["limite = f(2)", e1 && e2 && d.g === d.f2, e1 && e2 ? nb(d.g) + (d.g === d.f2 ? " = " : " ≠ ") + nb(d.f2) : "non"]].forEach(function(z, i){ var y = yc + hc * (i + 0.5) / 3, e = !vis ? null : z[1]; D.raw(ctx, function(){ voyant(ctx, 36, y, e, dk); }); D.T(ctx, "①②③"[i] + " " + z[0], 58, y + 0.5, {s:mob ? 15 : 16.5, w:700, a:"left"}); D.T(ctx, vis ? z[2] : "?", W - 28, y + 0.5, {s:mob ? 16 : 18, w:800, c:!vis ? D.MUT : z[1] ? D.GREEN : D.RED, a:"right"}); });
      V.end();
      ro.set(0, !vis ? "?" : e1 ? "oui : f(2) = " + nb(d.f2) : "non"); ro.set(1, !vis ? "?" : e2 ? "oui : " + nb(d.g) : "non (" + nb(d.g) + " et " + nb(d.d) + ")"); ro.set(2, !vis ? "?" : e1 && e2 && d.g === d.f2 ? "oui" : "non"); ro.set(3, !vis ? "?" : K ? "oui" : "non");
      if (!vis) nt("La machine trace la courbe de gauche à droite. Surveille le crayon quand il arrive en x = 2."); else nt(K ? "Les trois voyants sont verts : f est continue en 2, le crayon passe sans se lever." : {b:"f(2) n'existe pas : le point manque, même si la courbe s'approche de 3 des deux côtés.", c:"f(2) existe et la limite aussi, mais la limite vaut 3 et f(2) vaut 1 : le point est à côté.", d:"À gauche la courbe arrive à 3, à droite elle repart de 4 : il n'y a pas une seule limite en 2.", e:"La courbe descend sans fin à gauche de 2 et remonte sans fin à droite : ni f(2), ni limite finie."}[q], K ? "ok" : "warn"); }
    k.draw(function(){ if (!demo.on && jeu < 0){ st.k = sel.value; st.x = sx.value; st.u = 0.5; } render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); if (st.sh === 1 && Math.abs(sx.value - st.x) > 0.04) sx.set(Math.round(st.x * 20) / 20); if (sel.value !== st.k) sel.set(st.k); } else if (jeu >= 0){ jeu += dt; var K = ok(CAS[st.k]); trace(jeu, 0.1, 2.3, K ? 2.3 : 4, K ? 4.5 : 6.2); sx.set(Math.round(st.x * 20) / 20); if (jeu > (K ? 4.5 : 6.2)) jeu = -1; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c04-continuite> */

/* 4. Prolongement par continuité */
/* <v8 m5-c04-prolongement> */
(function(){
var D = SFA.LX8;
/* refonte du 02/01/2027, style « maquette » qu'on tourne au doigt : un pont suit la droite de f, il lui manque la plaque en x = a ; une grue la présente à la hauteur c ; la bille ne passe que si c est la limite */
var Q = D.Q, H = 620, HC = 408, BLE = "#1a5fa8", VER = "#0f7a5c", ROU = "#c8372d", ENC = "#10305c", U = 0.56, HZ = 0.2, Z0 = 0.58, GP = 0.21, LB = 0.96, WD = 0.19, RB = 0.088, BS = 0.86, V1 = 0.22, AC = 0.15;
/* durée pour rouler d'une longueur q */
function dur(q){ return (-V1 + Math.sqrt(V1 * V1 + 4 * AC * q)) / (2 * AC); }
SFA.sim({
  id:"m5-c04-prolongement", ch:"c04", tag:"À toi de jouer",
  titre:"Boucher le trou : prolongement par continuité",
  resume:"Un pont suit la courbe, mais la plaque en x = a manque. À quelle hauteur la poser pour que la bille passe ?",
  but:"Pour f(x) = (x² − a²)/(x − a), glisse la plaque vers le haut ou vers le bas pour choisir la valeur c en x = a : la bille doit passer. Essaie ensuite |x − a|/(x − a). Glisse la maquette pour la tourner.",
  aRetenir:"f n'est pas définie en a, mais si f(x) s'approche d'un même nombre L des deux côtés de a, on pose f(a) = L : on a prolongé f par continuité. Si les limites à gauche et à droite sont différentes, aucune valeur ne convient.",
  piege:"On ne peut pas « boucher » un saut ni une asymptote verticale : il n'existe aucune valeur c qui convienne.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), C = 0, tb = 0, suite = 0, touche = false;
    var ty = k.seg("Fonction", [["A", "(x² − a²)/(x − a)"], ["B", "|x − a|/(x − a)"]], "A", function(){ stop(); borne(); });
    var a = k.slider("a", -3, 3, 0.5, 1, "", function(){ stop(); borne(); }), v = k.slider("Hauteur c de la plaque en x = a", -8, 8, 0.5, 0, "", function(){ stop(); borne(); });
    k.button("● Lancer la bille", function(){ stop(); tb = 0; }, true);
    var demo = D.demo(k, function(){ ty.set("A"); a.set(1); v.set(0); orb.remet(); suite = 0; touche = false; drive(0); }), ro = k.readouts(["Limite en a", "Valeur choisie c", "Continue en a ?"]), nt = D.note(k);
    function stop(){ if (demo.on) tb = 0; demo.stop(); C = +v.value; } function off(){ return ty.value === "B" ? 0 : 2 * a.value; }
    function borne(){ var o = off(), w = D.clamp(+v.value, o - 2.5, o + 2.5); if (w !== +v.value) v.set(w); C = w; }
    function drive(t){ C = suite && t < 1 ? 2 - 2 * D.ease(D.u(t, 0.05, 0.9)) : D.lerp(0, 2, D.ease(D.u(t, 14.2, 16.2))); v.set(Math.round(C * 2) / 2); }
    var TI = [[0, "Que mettre dans ce trou ?"],
      [3.1, [["Plaque à 0 : "], ["la bille tombe", ROU]]],
      [7, "On calcule juste à côté"],
      [10.6, [["Des deux côtés, on arrive à "], ["2", VER]]],
      [14, "On monte la plaque"],
      [18.6, [["Posée à "], ["2", VER], [" : la bille passe"]]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ if (type === "down") touche = true; var p = V.pt(q), A = G.A, Y = G.Y, g = A && p.x > A.L - 12 && p.x < A.R + 12 && p.y > A.T - 14 && p.y < A.B + 14, d = Y && p.y < HC - 4 && G.P && Math.abs(p.x - G.P[0]) < 34 && Math.abs(p.y - G.P[1]) < 28;
      if (!drag && orb.geste(type, p, g || d || p.y > HC - 4)) return; if (type === "move"){ c.cv.style.cursor = g || d ? "ns-resize" : p.y < HC - 4 ? "grab" : "default"; return; }
      if (type === "down" && (g || d)){ drag = g ? "g" : "d"; stop(); } if (drag && (type === "down" || type === "drag")){ var o = off(), y = drag === "g" ? A.iy(p.y) : o + ((Y.I(0, 0, 0)[1] - p.y) / Y.vz - Z0) / HZ, w = D.clamp(Math.round(y * 2) / 2, o - 2.5, o + 2.5); if (w !== +v.value){ v.set(w); tb = 0; } C = w; } if (type === "up") drag = false; });
    /* ---- géométrie : b décroît quand x croît ; le centre du trou est en b = 0 ---- */
    function zd(b, B){ return B ? Z0 + (b > 0 ? -1 : 1) * HZ : Z0 - b / U * HZ; }
    /* bille, s secondes après le départ : {b, z, cle} */
    function bille(s, B){ var b = -BS + V1 * s + AC * s * s, zc = Z0 + (C - off()) * HZ, e = zc - zd(-GP * 0.01, B), z, m, tg = dur(BS - GP - RB * 0.6), d = s - tg; if (s <= 0) return {b:-BS, z:zd(-BS, B), cle:-0.56};
      if (d <= 0) return {b:b, z:zd(b, B), cle:b + 0.26}; if (e > 0.02) return {b:-GP - RB * 0.9 - 0.10 * Math.abs(Math.sin(Math.min(d * 3, Math.PI))) * Math.exp(-d), z:zd(-GP - RB, B), cle:0.02, mur:1};
      if (e < -0.02){ m = Math.min(-e, 0.9); var tf = Math.sqrt(2 * m / 2.6), r = d - tf; z = r < 0 ? zc + m - 1.3 * d * d : zc + 0.10 * Math.exp(-3 * r) * Math.abs(Math.sin(r * 9)); return {b:D.lerp(-GP, 0, D.u(d, 0, 0.35)), z:z, cle:0.02, bas:1}; }
      if (!B) return {b:Math.min(b, BS), z:zd(Math.min(b, BS), B), cle:b + 0.26, ok:1}; if (b < GP) return {b:b, z:zc, cle:0.3}; var t2 = d - dur(BS + GP) + tg, h2 = 2 * HZ; z = zc - 1.3 * t2 * t2; return {b:Math.min(GP + 0.07 + t2 * 0.3, 0.55), z:z > zc - h2 ? z : zc - h2 + 0.06 * Math.exp(-3 * t2) * Math.abs(Math.sin(t2 * 8)), cle:0.9, saut:1}; }
    /* ---- maquette ---- */
    var a0 = -0.74, a1 = 0.44, b0 = -1.08, b1 = 1.08;
    function decor(x, Y){ var n = Y.n, i; Y.socle(x, a0, a1, b0, b1, {sol:"herbe", pas:0.26}); Y.poly(x, [[a0, -0.36, 0.002], [a1, -0.36, 0.002], [a1, 0.36, 0.002], [a0, 0.36, 0.002]], n ? "#8a7a52" : "#e6d3a3"); Y.poly(x, [[a0, -0.30, 0.003], [a1, -0.30, 0.003], [a1, 0.30, 0.003], [a0, 0.30, 0.003]], n ? "#1c5f92" : "#66b9e4");
      Y.poly(x, [[-WD + 0.05, -LB, 0.002], [WD + 0.1, -LB, 0.002], [WD + 0.1, LB, 0.002], [-WD + 0.05, LB, 0.002]], n ? "#000814" : "#2b3d1f", n ? 0.3 : 0.16); }
    function vagues(x, Y){ for (var i = 0; i < 9; i++){ var u = (i * 0.618 + T0 * 0.035) % 1, w = ((i * 0.382 + 0.1) % 1 - 0.5) * 0.46, aa = a0 + 0.06 + u * (a1 - a0 - 0.24), P = [], j; for (j = 0; j <= 8; j++) P.push(Y.I(aa + j * 0.016, w + 0.008 * Math.sin(j * 1.5 + T0 * 2), 0.004)); D.line(x, P, "rgba(255,255,255," + 0.65 * Math.sin(u * 3.1416) + ")", 1.5); } }
    function pile(x, Y, b, B){ var z = zd(b, B) - 0.05, k0 = Y.n ? "#6f84a5" : "#c3ccd8"; [-0.11, 0.06].forEach(function(p){ Y.boite(x, p, b - 0.025, 0, 0.05, 0.05, z, k0); }); Y.boite(x, -WD + 0.02, b - 0.035, z - 0.04, 2 * WD - 0.04, 0.07, 0.04, k0); }
    /* morceau de tablier entre deux b, avec le ruban bleu de la courbe */
    function plaque(x, Y, p, q, z1, z2, col, fin, ruban){ var e = 0.05, K = Y.col(col), m = 0.035; Y.poly(x, [[-WD, p, z1], [WD, p, z1], [WD, q, z2], [-WD, q, z2]], K[0]); Y.poly(x, [[WD, p, z1], [WD, q, z2], [WD, q, z2 - e], [WD, p, z1 - e]], K[2]); if (fin) Y.poly(x, [[-WD, q, z2], [WD, q, z2], [WD, q, z2 - e], [-WD, q, z2 - e]], K[1]); Y.poly(x, [[-m, p, z1 + 0.002], [m, p, z1 + 0.002], [m, q, z2 + 0.002], [-m, q, z2 + 0.002]], ruban); }
    function tour(x, Y, o){ var n = Y.n, A = -0.55, w = 0.05, z, j = n ? "#c98a2a" : "#f0a92e", zt = 1.25, i; Y.ombre(x, A, 0, 0.13, 0.25); Y.boite(x, A - 0.11, -0.11, 0, 0.22, 0.22, 0.06, n ? "#64789a" : "#b6c0cd"); [[-w, -w], [w, -w], [-w, w], [w, w]].forEach(function(q){ Y.tige(x, [A + q[0], q[1], 0.06], [A + q[0], q[1], zt], 0.02, j); }); for (i = 0; i < 8; i++){ z = 0.06 + i * 0.146; Y.tige(x, [A + w, -w, z], [A + w, w, z + 0.146], 0.011, j); Y.tige(x, [A - w, w, z], [A + w, w, z + 0.146], 0.011, j); }
      Y.boite(x, A - 0.07, -0.07, zt, 0.14, 0.14, 0.05, j); Y.tige(x, [A - 0.18, 0, zt + 0.075], [0.06, 0, zt + 0.075], 0.035, j); Y.boite(x, A - 0.24, -0.05, zt + 0.01, 0.10, 0.10, 0.10, n ? "#64789a" : "#8895a7"); Y.tige(x, [A, 0, zt + 0.19], [0.04, 0, zt + 0.08], 0.011, j); Y.tige(x, [A, 0, zt + 0.05], [A, 0, zt + 0.19], 0.018, j); Y.tige(x, [A, 0, zt + 0.19], [A - 0.18, 0, zt + 0.08], 0.011, j); }
    function f(x, B){ return B ? (x > +a.value ? 1 : -1) : x + (+a.value); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), B = ty.value === "B", Aa = +a.value, o = off(), L = B ? null : o, win = !B && Math.abs(C - o) < 1e-6, n1 = function(z){ return D.nz(z, 1); }, n2 = function(z){ return D.nz(z, 2); }, i;
      Q.fond(ctx, c.W, c.H); var ec = C - o;
      if (on) Q.head(ctx, W, h[1], "", 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else if (B) Q.head(ctx, W, [["Un saut : "], ["aucune plaque ne va", ROU]], "−1 à gauche et +1 à droite : deux limites différentes"); else Q.head(ctx, W, win ? [["c = " + n1(C) + " : "], ["la bille passe", VER]] : [["c = " + n1(C) + " : "], [ec < 0 ? "trop bas" : "trop haut", ROU]], win ? ["on a posé f(a) = 2a : f est continue en a"] : ["des deux côtés, la courbe arrive à " + n1(o), "la courbe arrive à " + n1(o)]);
      var s0 = Math.min((W - 20) / 2.98, on ? 117 : 111), ext = [[a0, b0, -0.2], [a1, b0, -0.2], [a1, b1, -0.3], [a0, b1, -0.3], [0, -LB, Z0 + 0.55], [-0.79, 0, 1.42], [-0.55, 0, 1.46], [0.05, 0, 1.36]], Y = G.Y = Q.cadre(s0, W / 2 + 0.13 * s0, HC - 10 - 1.07 * s0, dk, orb, ext, W, on ? 64 : 82, HC - 10), I3 = Y.I, zc = Z0 + ec * HZ, P = G.P = I3(0, 0, zc), tab = dk ? "#8b9dbb" : "#eef2f7", rub = dk ? "#7db2ff" : BLE;
      var tg0 = dur(BS - GP - RB * 0.6), s = on ? (t < 3.05 ? (t - 0.4) * tg0 / 2.65 : t < 7 ? tg0 + t - 3.05 : t < 16.5 ? -1 : t < 21 ? t - 16.6 : t - 21.1) : tb, E = bille(s, B), N = 3, be = GP + RB * 0.6;
      /* « juste à côté » : une bille avance jusqu'au bord de gauche, puis une autre jusqu'au bord de droite */
      var u1 = on && t >= 7 && t < 16.5 ? D.ease(D.u(t, 7.1, 8.6)) * (1 - D.ease(D.u(t, 14.1, 15.3))) : 0, u2 = on && t >= 7 && t < 16.5 ? D.ease(D.u(t, 8.8, 10.3)) * (1 - D.ease(D.u(t, 14.1, 15.5))) : 0, v1 = on && t >= 7 && t < 15.4; if (on && t >= 7 && t < 16.5) E = {b:-D.lerp(BS, be, u2), z:zd(-D.lerp(BS, be, u2), B), cle:-D.lerp(BS, be, u2) + 0.3}; var b1x = D.lerp(BS, be, u1), obj = [], cote = on ? D.u(t, 10.6, 11.1) : 1;
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "s", function(x){ decor(x, Y); }); vagues(ctx, Y);
        obj.push([-0.55, -0.02, function(){ tour(ctx, Y, o); }]);
        [-0.84, -0.44, 0.44, 0.84].forEach(function(b){ obj.push([0, b < 0 ? -1.5 + b * 0.01 : 0.03 + b * 0.01, function(){ pile(ctx, Y, b, B); }]); });
        for (i = 0; i < N; i++) [-1, 1].forEach(function(g){ var p = GP + (LB - GP) * i / N, q = GP + (LB - GP) * (i + 1) / N, b2 = g < 0 ? [-q, -p] : [p, q]; obj.push([0, (b2[0] + b2[1]) / 2 + 0.03, function(){ plaque(ctx, Y, b2[0], b2[1], zd(b2[0], B), zd(b2[1], B), tab, (g < 0 && !i) || (g > 0 && i === N - 1), rub); }]); });
        /* butée et plaque suspendue */
        var cp = win ? (dk ? "#3aa87f" : "#8fd9bb") : (dk ? "#b5614f" : "#f3a596"), e = GP - 0.012, d1 = B ? 0 : e / U * HZ; obj.push([0, 0.0, function(){ plaque(ctx, Y, -e, e, zc + d1, zc - d1, cp, 1, win ? VER : ROU); }]);
        obj.push([0, E.cle, function(){ var R = RB; if (E.b > -5){ Y.disque(ctx, 0, E.b, E.z + 0.004, R * 0.8, "#0b2038", 0.25); Y.bille(ctx, 0, E.b, E.z + R, R, "#f2a21e"); } }]); if (v1) obj.push([0, b1x + 0.3, function(){ ctx.save(); ctx.globalAlpha *= Math.min(D.u(t, 7, 7.3), 1 - D.u(t, 15, 15.4)); Y.disque(ctx, 0, b1x, zd(b1x, B) + 0.004, RB * 0.8, "#0b2038", 0.25); Y.bille(ctx, 0, b1x, zd(b1x, B) + RB, RB, "#f2a21e"); ctx.restore(); }]);
        Y.trie(ctx, obj);
        /* câbles, crochet, chariot : toujours au-dessus du pont */
        var zh = zc + 0.22, zj = 1.31; D.line(ctx, [I3(0, 0, zj), I3(0, 0, zh)], dk ? "#dbe6f6" : "#44597a", 1.6); [[-WD, 0], [WD, 0]].forEach(function(q){ D.line(ctx, [I3(0, 0, zh), I3(q[0], q[1], zc)], dk ? "#dbe6f6" : "#44597a", 1.4); }); Y.boite(ctx, -0.025, -0.025, zh, 0.05, 0.05, 0.05, "#44597a");
        /* niveau commun des deux côtés */
        if (!B && cote > 0.01){ ctx.save(); ctx.globalAlpha *= cote; D.line(ctx, [I3(WD + 0.02, GP + 0.02, Z0), I3(WD + 0.02, -GP - 0.02, Z0)], dk ? "#5fd39a" : VER, 3, [5, 4]); ctx.restore(); }
        else if (B){ [1, -1].forEach(function(g){ var z = Z0 - g * HZ; D.line(ctx, [I3(WD + 0.02, g * 0.05, z), I3(WD + 0.02, g * (GP + 0.05), z)], dk ? "#5fd39a" : VER, 3); }); } });
      /* échelle des hauteurs, à gauche de la grue */
      var ts = mob ? 14 : 15; D.raw(ctx, function(){ for (i = Math.ceil(o - 2.5); i <= o + 2.5; i++){ var z = Z0 + (i - o) * HZ, p = I3(-0.60, 0.05, z); D.line(ctx, [[p[0] - 9, p[1]], [p[0] - 1, p[1]]], dk ? "#dbe6f6" : ENC, 1.8); if ((i - Math.round(o)) % 2 === 0 || !mob) D.T(ctx, D.fx(i, 0), p[0] - 13, p[1], {s:14, w:800, c:dk ? "#dbe6f6" : ENC, a:"right"}); } var p2 = I3(-0.60, 0.05, zc), cc = win ? (dk ? "#5fd39a" : VER) : (dk ? "#ff8a80" : ROU); ctx.fillStyle = cc; ctx.beginPath(); ctx.moveTo(p2[0] - 1, p2[1]); ctx.lineTo(p2[0] + 9, p2[1] - 6); ctx.lineTo(p2[0] + 9, p2[1] + 6); ctx.closePath(); ctx.fill(); });
      /* étiquette sur le ciel, à gauche de la règle, à la hauteur de la plaque */ var pr = I3(-0.60, 0.05, zc); Q.tag(ctx, pr[0] - (mob ? 74 : 92), pr[1], [["plaque", null, ts], ["c = " + (Math.abs(C * 2 - Math.round(C * 2)) < 0.02 ? n1(C) : D.fx(C, 1)), win ? VER : ROU, ts + 2]], pr[0] - 27, pr[1], W);
      if (!on && !drag) D.appel(ctx, P[0], P[1], 14, win ? VER : ROU, T0);
      if (!SFA.studio && (!on || touche)) orb.conseil(ctx, W - 98, HC - 18, T0);
      /* ---- carte : formule, graphe, valeurs juste à côté ---- */
      Q.carte(ctx, 12, HC, W - 24, H - HC - 12); var am = D.nz(Math.abs(Aa), 1), ca = D.nz(Aa * Aa, 2), de = Aa === 0 ? "x" : "x" + (Aa > 0 ? " − " : " + ") + am, gw = Math.round((W - 24) * (mob ? 0.52 : 0.56)), fs = mob ? 15 : 17;
      var wq = D.eq(ctx, ["f(x) = ", {f:[B ? "|" + de + "|" : Aa === 0 ? "x²" : "x² − " + ca, de]}], 28, HC + 27, {s:fs, a:"left", c:BLE}); if (!B && (!on || t > 10.6)){ ctx.save(); ctx.globalAlpha *= on ? D.u(t, 10.6, 11.1) : 1; D.T(ctx, "= x" + (Aa === 0 ? "" : (Aa > 0 ? " + " : " − ") + am) + "  si x ≠ " + n1(Aa), 28 + wq + 6, HC + 27, {s:fs, w:800, c:BLE, a:"left"}); ctx.restore(); } if (B) D.T(ctx, "= −1 ou +1", 28 + wq + 6, HC + 27, {s:fs, w:800, c:BLE, a:"left"});
      var A = G.A = D.plot(ctx, {L:54, R:12 + gw - 14, T:HC + 62, B:H - 42, x0:Aa - 2.5, x1:Aa + 2.5, y0:o - 2.7, y1:o + 2.7, xt:[-2, -1, 0, 1, 2].map(function(z){ return [Aa + z, null]; }), yt:[-2, -1, 0, 1, 2].map(function(z){ return [o + z, null]; })});
      [-2, 0, 2].forEach(function(z){ D.T(ctx, n1(Aa + z), A.X(Aa + z), A.B + 15, {s:14, w:z ? 600 : 900, c:z ? D.MUT : D.INK}); D.T(ctx, n1(o + z), A.L - 8, A.Y(o + z), {s:14, w:600, c:D.MUT, a:"right"}); });
      D.line(ctx, [[A.X(Aa), A.T], [A.X(Aa), A.B]], D.MUT, 1.2, [4, 4]); D.line(ctx, [[A.X(Aa - 2.5), A.Y(f(Aa - 2.5, B))], [A.X(Aa), A.Y(B ? -1 : o)]], BLE, 3.2); D.line(ctx, [[A.X(Aa), A.Y(B ? 1 : o)], [A.X(Aa + 2.5), A.Y(f(Aa + 2.5, B))]], BLE, 3.2); (B ? [-1, 1] : [o]).forEach(function(z){ D.raw(ctx, function(){ D.disc(ctx, A.X(Aa), A.Y(z), 6.5, dk ? "#16243a" : "#ffffff"); }); ctx.strokeStyle = BLE; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(A.X(Aa), A.Y(z), 5.6, 0, 6.2832); ctx.stroke(); });
      var cw = win ? VER : ROU; if (on && t >= 7 && t < 14.1) [[D.lerp(Aa - 2.2, Aa - 0.05, u1), D.u(t, 7, 7.3)], [D.lerp(Aa + 2.2, Aa + 0.05, u2), D.u(t, 8.7, 9)]].forEach(function(z){ if (z[1] <= 0) return; ctx.save(); ctx.globalAlpha *= z[1]; D.disc(ctx, A.X(z[0]), A.Y(f(z[0], B)), 5, "#e08a1e"); ctx.restore(); }); if (!on) D.appel(ctx, A.X(Aa), A.Y(C), 8, cw, T0); D.disc(ctx, A.X(Aa), A.Y(C), 5.4, cw);
      /* tableau */
      var X0 = 12 + gw + 4, X1 = W - 26, xm = (X0 + X1) / 2 + 4, R = [-0.1, -0.01, 0, 0.01, 0.1], dl = [7.8, 8.6, 0, 10.2, 9.4], yt = HC + 62, hr = (H - 30 - yt) / 6; D.T(ctx, "x", xm - 14, yt, {s:15, w:800, c:D.MUT, a:"right"}); D.T(ctx, "f(x)", X1 - 2, yt, {s:15, w:800, c:D.MUT, a:"right"}); D.line(ctx, [[X0, yt + hr * 0.52], [X1, yt + hr * 0.52]], dk ? "#8a97aa" : "#b9c3d1", 1.2);
      R.forEach(function(e, j){ var y = yt + hr * (j + 1.08), mid = !e, al = on && !mid ? D.u(t, dl[j], dl[j] + 0.3) : 1, xv = Aa + e; if (mid) D.raw(ctx, function(){ D.rr(ctx, X0 - 2, y - hr * 0.5, X1 - X0 + 4, hr, 6); ctx.fillStyle = win ? (dk ? "#16412f" : "#dff3ea") : (dk ? "#472326" : "#fbe5e2"); ctx.fill(); });
        D.T(ctx, n2(xv), xm - 14, y, {s:15, w:mid ? 900 : 700, a:"right"}); if (al < 1){ ctx.save(); ctx.globalAlpha *= 1 - al; D.T(ctx, "?", X1 - 2, y, {s:15, w:700, c:D.MUT, a:"right"}); ctx.restore(); } if (al > 0){ ctx.save(); ctx.globalAlpha *= al; D.T(ctx, mid ? (on && t < 3.1 ? "?" : "c = " + n1(Math.round(C * 2) / 2)) : n2(f(xv, B)), X1 - 2, y, {s:15, w:800, c:mid ? cw : BLE, a:"right"}); ctx.restore(); } });
      V.end();
      var q1 = on && t < 10.6; ro.set(0, q1 ? "?" : B ? "n'existe pas (−1 et +1)" : n1(o)); ro.set(1, n1(Math.round(C * 2) / 2)); ro.set(2, win ? "oui" : "non");
      nt(q1 ? "Le pont suit la courbe de f. En x = 1, la formule donne 0 ÷ 0 : f n'a pas de valeur. Le trou est dessiné en large, mais c'est un seul point." : B ? "À gauche de a, f vaut −1 ; à droite, +1. Une seule plaque ne peut pas être aux deux hauteurs : pas de prolongement possible." : win ? "x² − a² = (x − a)(x + a), donc f(x) = x + a pour x ≠ a. On pose f(a) = 2a = " + n1(o) + " : la droite est complète." : "Pour x ≠ a, f(x) = x + a : des deux côtés, f(x) s'approche de 2a = " + n1(o) + ". Avec c = " + n1(Math.round(C * 2) / 2) + ", le point reste à part.", q1 ? "" : win ? "ok" : "warn"); }
    k.draw(function(){ if (!demo.on) borne(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; suite = 1; } drive(demo.t); } else { tb += dt; if (tb > 5) tb = -0.4; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c04-prolongement> */
})();
