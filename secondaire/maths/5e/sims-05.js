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
/*@@H:m5-c05-regles*/
function rgTiles(c, S, y, items, w){
  /* items : [[etiquette, valeur, couleur]] ou "op" (chaîne) ; tuiles de calcul alignées */
  var P = S.draw.palette, nT = items.filter(function(i){ return typeof i !== "string"; }).length, nO = items.length - nT, pad = 8;
  var opw = 15, tw = Math.min(86, (w - 2 * pad - nO * opw) / nT), x = pad + (w - 2 * pad - nO * opw - nT * tw) / 2;
  items.forEach(function(it){
    if (typeof it === "string"){ S.draw.text(c, it, x + opw / 2, y + 22, {size:15, color:P.grey}); x += opw; return; }
    S.draw.panel(c, x, y, tw, 46, {fill:S.draw.tint(it[2], 0.08), stroke:S.draw.tint(it[2], 0.6), radius:9, shadow:false});
    S.draw.text(c, it[0], x + tw / 2, y + 12, {size:11, color:it[2], weight:800, math:true});
    S.draw.text(c, it[1], x + tw / 2, y + 31, {size:tw < 56 ? 12 : 14, color:P.ink, mono:true, weight:600});
    x += tw;
  });
}
/*@@E:m5-c05-regles*/
function line(c, ax, x0, y0, m, col, dash, w){ var L = ax.x0, R = ax.x1; SFA.draw.line(c, ax.X(L), ax.Y(y0 + m * (L - x0)), ax.X(R), ax.Y(y0 + m * (R - x0)), col, w || 2, dash); }
function clipped(c, ax, fn){ var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip(); fn(); ctx.restore(); }

/* 1. Sécante -> tangente */
var FN = {
  a:{n:"f(x) = x²", f:function(x){ return x*x; }, d:function(x){ return 2*x; }, lo:-2, hi:2, a:1, w:[-3, 3, -1, 9]},
  b:{n:"f(x) = x³ − 2x", f:function(x){ return x*x*x - 2*x; }, d:function(x){ return 3*x*x - 2; }, lo:-2, hi:2, a:1, w:[-3, 3, -6, 6]},
  c:{n:"f(x) = 1/x", f:function(x){ return 1/x; }, d:function(x){ return -1/(x*x); }, lo:2.1, hi:5, a:3, w:[0, 7, -1, 4]},
  d:{n:"f(x) = √x", f:function(x){ return Math.sqrt(x); }, d:function(x){ return 0.5/Math.sqrt(x); }, lo:2.1, hi:6, a:3, w:[0, 8, -0.5, 3.5]}
};
SFA.sim({
  id:"m5-c05-secante", ch:"c05", tag:"Classique",
  titre:"La sécante devient tangente",
  resume:"Rapproche le deuxième point : la pente de la sécante tend vers f′(a).",
  but:"Fixe a, puis fais diminuer h : regarde la sécante (rouge) se coucher sur la tangente (verte) et le taux d'accroissement tendre vers f′(a).",
  aRetenir:"Le taux d'accroissement (f(a + h) − f(a))/h est la pente de la sécante. Sa limite quand h → 0 est le nombre dérivé f′(a), pente de la tangente : f′(a) = lim (f(a + h) − f(a))/h.",
  piege:"Sécante ≠ tangente : la tangente est la position limite des sécantes. Et le nombre dérivé est la pente de la tangente, pas la valeur f(a).",
  build:function(k, S){
    var c = k.canvas(430, {studio:true});
    var sel = k.select("Fonction", Object.keys(FN).map(function(q){ return [q, FN[q].n]; }), "a", function(){ var d = FN[sel.value]; a.el.min = d.lo; a.el.max = d.hi; a.set(d.a); });
    var a = k.slider("a", -2, 2, 0.1, 1, "");
    var z = k.slider("Rapprochement z (h = 10^−z)", -0.3, 3, 0.1, 0, "");
    var sg = k.seg("Côté du 2e point", [["1", "À droite (h > 0)"], ["-1", "À gauche (h < 0)"]], "1");
    var ro = k.readouts(["h", "Pente de la sécante", "f′(a) (tangente)", "Écart"]);
    var nt = k.note("", "ok"), axs = null;
    c.pointer(function(t, p){ if ((t === "down" || t === "drag") && axs){ var h = axs.ix(p.x) - a.value; if (Math.abs(h) < 1e-3) h = 1e-3; sg.set(h > 0 ? "1" : "-1"); z.set(Math.max(-0.3, Math.min(3, -Math.log10(Math.abs(h))))); k.redraw(); } });
    k.draw(function(){
      var d = FN[sel.value], w = d.w; c.clear();
      var ax = axs = S.draw.axes(c, {x0:w[0], x1:w[1], y0:w[2], y1:w[3], xl:"x", yl:"y"});
      var A = a.value, h = Number(sg.value) * Math.pow(10, -z.value), B = A + h;
      S.draw.fn(c, ax, d.f, P.acc, 2.6);
      var fa = d.f(A), fb = d.f(B);
      if (!isFinite(fb) || !isFinite(fa)){ nt.set("a + h sort du domaine de f : choisis une autre valeur.", "warn"); return; }
      var slope = (fb - fa) / h, t = d.d(A);
      clipped(c, ax, function(){ line(c, ax, A, fa, t, P.green, [6, 5], 2); line(c, ax, A, fa, slope, P.red, null, 2); });
      S.draw.dot(c, ax.X(A), ax.Y(fa), 6, P.acc); S.draw.glow(c, ax.X(B), ax.Y(fb), 16, P.red, 0.4); S.draw.dot(c, ax.X(B), ax.Y(fb), 7, P.red); S.draw.label(c, "↔ glisse B vers A", ax.X(B) + (ax.X(B) > ax.R - 140 ? -12 : 12), ax.Y(fb) + 22, {color:P.red, align:ax.X(B) > ax.R - 140 ? "right" : "left", size:11});
      S.draw.text(c, "A", ax.X(A) - 10, ax.Y(fa) - 10, {color:P.acc}); S.draw.text(c, "B", ax.X(B) + 10, ax.Y(fb) - 10, {color:P.red});
      ro.set(0, F(h, 4)); ro.set(1, F(slope, 4)); ro.set(2, F(t, 4)); ro.set(3, F(slope - t, 4));
      nt.set("Sécante AB : pente (f(" + F(B, 3) + ") − f(" + F(A, 2) + ")) / " + F(h, 4) + " = <b>" + F(slope, 4) + "</b>. Tangente : f′(" + F(A, 2) + ") = <b>" + F(t, 4) + "</b>. Équation de la tangente : y = " + F(t, 3) + "·(" + (A === 0 ? "x" : A < 0 ? "x + " + F(-A, 2) : "x − " + F(A, 2)) + ")" + (fa < 0 ? " − " + F(-fa, 3) : " + " + F(fa, 3)) + ".", "ok");
    });
    sel.el.dispatchEvent(new Event("change"));
  }
});

/* 2. Courbe de la dérivée */
var DF = {
  a:{n:"f(x) = x³/3 − x", f:function(x){ return x*x*x/3 - x; }, d:function(x){ return x*x - 1; }, wf:[-3.5, 3.5], wd:[-2, 6.5], ds:"f′(x) = x² − 1"},
  b:{n:"f(x) = x⁴/4 − x²", f:function(x){ return Math.pow(x, 4)/4 - x*x; }, d:function(x){ return x*x*x - 2*x; }, wf:[-2.5, 5], wd:[-14, 14], ds:"f′(x) = x³ − 2x"},
  c:{n:"f(x) = |x|", f:function(x){ return Math.abs(x); }, d:function(x){ return Math.abs(x) < 1e-9 ? NaN : (x > 0 ? 1 : -1); }, wf:[-0.5, 3], wd:[-1.5, 1.5], ds:"f′(x) = −1 si x < 0, +1 si x > 0, n'existe pas en 0"},
  d:{n:"f(x) = 2/x (x > 0)", f:function(x){ return x > 0 ? 2/x : NaN; }, d:function(x){ return x > 0 ? -2/(x*x) : NaN; }, wf:[-0.5, 6], wd:[-6, 1], ds:"f′(x) = −2/x²", lo:0.6}
};
SFA.sim({
  id:"m5-c05-courbe-derivee", ch:"c05", tag:"Classique",
  titre:"La courbe de f′ se dessine pendant que tu glisses",
  resume:"Un point sur f, sa tangente ; en dessous, le point (x ; f′(x)).",
  but:"Glisse le point sur la courbe de f (souris, doigt, curseur). En bas, le point (x ; f′(x)) trace la courbe dérivée. Où f′ s'annule-t-elle ? Que voit-on sur f ?",
  aRetenir:"f′(x) est la pente de la tangente en x. Quand la tangente est horizontale, f′ = 0. Quand f monte, f′ > 0 ; quand f descend, f′ < 0. Une pointe comme |x| en 0 : pas de tangente, f′ n'existe pas.",
  piege:"Une fonction continue n'est pas toujours dérivable : |x| est continue en 0 mais n'a pas de tangente (pointe).",
  build:function(k, S){
    var c1 = k.canvas(250, {studio:true}), c2 = k.canvas(220, {studio:true});
    var sel = k.select("Fonction", Object.keys(DF).map(function(q){ return [q, DF[q].n]; }), "a", function(){ x.el.min = DF[sel.value].lo || -2.5; x.set(1); });
    var x = k.slider("Abscisse x", -2.5, 2.5, 0.05, 1, "");
    var ro = k.readouts(["f(x)", "f′(x)", "Tangente"]);
    var nt = k.note("", "ok"), ax1, ax2;
    function drag(type, p){ if (type === "down" || type === "drag"){ var v = Math.round(ax1.ix(p.x) / 0.05) * 0.05, d = DF[sel.value]; x.set(Math.max(d.lo || -2.5, Math.min(2.5, v))); k.redraw(); } }
    c1.pointer(drag); c2.pointer(function(t, p){ if (t === "down" || t === "drag"){ drag(t, {x:p.x}); } });
    k.draw(function(){
      var d = DF[sel.value], X = Math.max(d.lo || -2.5, x.value); c1.clear(); c2.clear();
      var dom = d.lo ? d.lo : d.wf[0];
      ax1 = S.draw.axes(c1, {x0:-3, x1:3, y0:d.wf[0], y1:d.wf[1], xl:"x", yl:"f", stepX:1, b:26});
      ax2 = S.draw.axes(c2, {x0:-3, x1:3, y0:d.wd[0], y1:d.wd[1], xl:"x", yl:"f′", stepX:1, b:26});
      S.draw.fn(c1, ax1, d.f, P.acc, 2.6); S.draw.fn(c2, ax2, d.d, "rgba(180,35,24,.35)", 2.2);
      var y = d.f(X), m = d.d(X);
      S.draw.line(c1, ax1.X(X), ax1.T, ax1.X(X), ax1.B, P.light, 1, [3, 3]); S.draw.line(c2, ax2.X(X), ax2.T, ax2.X(X), ax2.B, P.light, 1, [3, 3]);
      if (isFinite(m)){ clipped(c1, ax1, function(){ line(c1, ax1, X, y, m, P.green, null, 2); }); S.draw.dot(c2, ax2.X(X), ax2.Y(m), 6, P.red); }
      else S.draw.text(c2, "f′(0) n'existe pas", ax2.X(X) + 8, ax2.Y(0) - 12, {align:"left", color:P.red});
      S.draw.dot(c1, ax1.X(X), ax1.Y(y), 6, P.acc);
      if (isFinite(m)) S.draw.line(c2, ax2.X(X), ax2.Y(0), ax2.X(X), ax2.Y(m), P.red, 1.5);
      ro.set(0, F(y, 3)); ro.set(1, isFinite(m) ? F(m, 3) : "n'existe pas");
      ro.set(2, !isFinite(m) ? "pointe : aucune" : Math.abs(m) < 0.03 ? "horizontale" : m > 0 ? "monte" : "descend");
      nt.set(d.ds + ". En x = " + F(X, 2) + " : pente " + (isFinite(m) ? F(m, 3) : "indéfinie") + (isFinite(m) && Math.abs(m) < 0.03 ? " : tangente horizontale, f′ s'annule." : "."), "ok");
    });
    sel.el.dispatchEvent(new Event("change"));
  }
});

/* 3. Règles de dérivation */
var LB = {
  a:{n:"x²", f:function(x){ return x*x; }, d:function(x){ return 2*x; }, s:"2x"},
  b:{n:"x³", f:function(x){ return x*x*x; }, d:function(x){ return 3*x*x; }, s:"3x²"},
  c:{n:"√x", f:function(x){ return Math.sqrt(x); }, d:function(x){ return 0.5/Math.sqrt(x); }, s:"1/(2√x)"},
  d:{n:"1/x", f:function(x){ return 1/x; }, d:function(x){ return -1/(x*x); }, s:"−1/x²"},
  e:{n:"2x + 1", f:function(x){ return 2*x + 1; }, d:function(x){ return 2; }, s:"2"}
};
/* <v8 m5-c05-regles> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un rectangle dont les deux côtés grandissent quand x avance de h. L'aire gagnée fait deux bandes (u′v et uv′) et un petit coin qui disparaît quand h tend vers 0 ; la sécante de la courbe devient tangente en même temps. Quotient : même rectangle, d'aire u et de hauteur v. Composée : deux loupes l'une derrière l'autre */
var FU = {a: {n: "x²", f: function(x){ return x * x; }, d: function(x){ return 2 * x; }}, b: {n: "x³", f: function(x){ return x * x * x; }, d: function(x){ return 3 * x * x; }}, c: {n: "√x", f: function(x){ return Math.sqrt(x); }, d: function(x){ return 0.5 / Math.sqrt(x); }}, i: {n: "x", f: function(x){ return x; }, d: function(){ return 1; }}, e: {n: "2x + 1", f: function(x){ return 2 * x + 1; }, d: function(){ return 2; }}};
var LF = Object.keys(FU).map(function(q){ return [q, FU[q].n]; }), VERT = "#1f9a73", VIOL = "#7a4fd0", ROUGE = "#d2453a", BLEU = "#2f74b8";
/* au plus 2 décimales, 3 sous 1 ; signe d'égalité adapté */
var dc = function(v){ return Math.abs(v) < 1 ? 3 : 2; }, nb = function(v){ return Math.abs(v) >= 1000 ? D.fx(v, 0) : D.nz(v, dc(v)); }, ex = function(L){ return L.every(function(v){ return Math.abs(v - +v.toFixed(Math.abs(v) >= 1000 ? 0 : dc(v))) < 1e-7 + 1e-10 * Math.abs(v); }); };
SFA.sim({
  id: "m5-c05-regles", ch: "c05", tag: "Vérification",
  titre: "Produit, quotient, composée : la bonne règle et la fausse",
  resume: "Un rectangle de côtés u et v grandit : deux bandes, u′v et uv′, et un petit coin qui disparaît. Voilà pourquoi (uv)′ n'est pas u′ × v′.",
  but: "Tire le coin du rectangle vers l'intérieur : quand h tend vers 0, le coin rouge disparaît et il reste deux bandes. Déplace ensuite le point sur la courbe, change u et v, puis passe au quotient et à la composée.",
  aRetenir: "(uv)′ = u′v + uv′ · (u/v)′ = (u′v − uv′)/v² (là où v ne s'annule pas) · (v∘u)′(x) = v′(u(x)) × u′(x) : on n'oublie pas la dérivée intérieure (composée : en Terminale). Pour la somme, la règle « naïve » est juste : (u + v)′ = u′ + v′.",
  piege: "(uv)′ ≠ u′ × v′ et (u/v)′ ≠ u′ ÷ v′. Pour une composée, dériver seulement « l'extérieur » oublie le facteur u′(x).",
  build: function(k, S){
    var VH = 610, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 25.6;
    var st = {x: 2, h: 0, T: 0, wake: 5, drag: null, go: 9};
    var op = k.seg("Opération", [["P", "u × v"], ["Q", "u ÷ v"], ["C", "v(u(x))"]], "P", function(){ stop(); if (st.h < 0.3){ st.h = 0.5; sh.set(0.5); } st.go = 0; });
    var su = k.select("u(x)", LF, "a", stop), sv = k.select("v(x)", LF, "e", stop), sx = k.slider("x", 0.5, 3, 0.1, 2, "", function(v){ stop(); st.x = v; }), sh = k.slider("h (accroissement de x)", 0.01, 1, 0.01, 0.5, "", function(v){ stop(); st.h = v; });
    var demo = D.demo(k, function(){ op.set("P"); su.set("a"); sv.set("e"); drive(0); }), ro = k.readouts(["x et h", "Pente de la sécante", "Dérivée exacte", "Règle naïve (fausse)"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.x = Math.round(st.x * 10) / 10; st.h = st.h < 0.1 && demo.t < 5 ? 0.5 : Math.max(0.01, Math.round(st.h * 100) / 100); sx.set(st.x); sh.set(st.h); } demo.stop(); }
    /* ---- démo (produit, u = x², v = 2x + 1) : tout l'état se déduit du temps t ---- */
    function drive(t){ st.go = 9; st.x = t < 19 ? D.lerp(0.8, 2, D.ease(D.u(t, 0.2, 1.6))) : t < 21 ? D.lerp(2, 0.7, D.ease(D.u(t, 19.3, 21))) : D.lerp(0.7, 2, D.ease(D.u(t, 21, 23.6)));
      st.h = t < 7.4 ? 0.5 * D.ease(D.u(t, 3.3, 4.6)) : t < 24 ? Math.max(0.01, 0.5 * Math.pow(0.02, D.ease(D.u(t, 7.4, 10.4)))) : 0.01; sx.set(st.x); sh.set(Math.max(0.01, st.h)); }
    function titre(t){ return D.titre(t, [[0, "Dériver u × v : comment ?", ["un rectangle de côtés u(x) = x² et v(x) = 2x + 1", "côtés u(x) = x² et v(x) = 2x + 1"]], [1.65, "Son aire, c'est u × v", ["en x = 2 : 4 × 5 = 20"]], [3.3, "x avance de h = 0,5", ["les deux côtés grandissent en même temps"]],
        [5, "Deux bandes et un coin", ["aire gagnée : 11,25 + 4 + 2,25 = 17,5"]], [7.4, "Divise par h, puis h → 0", ["dans la barre, le coin disparaît, les bandes restent", "le coin disparaît, les bandes restent"]], [10.5, [["(uv)′ = u′v + uv′", D.GREEN]], ["en x = 2 : 4 × 5 + 4 × 2 = 28, la pente de la tangente", "en x = 2 : 4 × 5 + 4 × 2 = 28"]],
        [14.8, [["Et u′ × v′ ? Faux", D.RED]], ["4 × 2 = 8 : la courbe monte bien plus vite", "4 × 2 = 8, loin de 28"]], [19, "Vrai pour chaque x", ["u′v + uv′ suit la pente de la courbe, point par point", "u′v + uv′ suit la pente de la courbe"]]]); }
    /* ---- gestes : x au point de la courbe ; h au second point ou au coin du rectangle ---- */
    c.pointer(function(type, q){ var p = V.pt(q), a = G.a, z = null, d1, d2; if (a && type !== "up"){ if (G.co && Math.hypot(p.x - G.co[0], p.y - G.co[1]) < 24) z = "coin"; else if (p.x > a.L - 12 && p.x < a.R + 12 && p.y > a.T - 14 && p.y < a.B + 20){ d1 = Math.hypot(p.x - G.p1[0], p.y - G.p1[1]); d2 = Math.hypot(p.x - G.p2[0], p.y - G.p2[1]); z = d2 < d1 && d2 < 22 && G.p2[0] - G.p1[0] > 12 ? "h" : "x"; } }
      if (type === "move"){ c.cv.style.cursor = z ? (z === "coin" ? "grab" : "ew-resize") : "default"; return; } if (type === "down" && z){ stop(); st.go = 9; st.drag = z; st.ref = G.ref; }
      if (st.drag && type !== "up"){ if (st.drag === "x"){ st.x = D.clamp(Math.round(a.ix(p.x) * 10) / 10, 0.5, 3); sx.set(st.x); } else { var h = st.h, i; if (st.drag === "h") h = a.ix(p.x) - st.x; else { var f = FU[(G.qx ? sv : su).value].f, w = G.qx ? (G.R.b - p.y) / G.R.sy : (p.x - G.R.x) / G.R.sx, lo = 0, hi = 1; for (i = 0; i < 24; i++){ h = (lo + hi) / 2; if (f(st.x + h) < w) lo = h; else hi = h; } } st.h = D.clamp(Math.round(h * 100) / 100, 0.01, 1); sh.set(st.h); } k.redraw(); }
      if (type === "up") st.drag = null; });
    /* bande pleine (gagnée) ou hachurée (à retirer) */
    function bande(ctx, x, y, w, h, col, moins){ if (Math.abs(w) < 0.3 || Math.abs(h) < 0.3) return; if (w < 0){ x += w; w = -w; } if (h < 0){ y += h; h = -h; } D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.fillStyle = moins ? D.rgba(col, 0.16) : D.lin(ctx, x, y, x + w, y + h, [[0, D.shade(col, 0.26)], [1, col]]); ctx.fill(); if (moins){ ctx.clip(); ctx.strokeStyle = D.rgba(col, 0.75); ctx.lineWidth = 2; ctx.beginPath(); for (var i = -h; i < w; i += 8){ ctx.moveTo(x + i, y + h); ctx.lineTo(x + i + h, y); } ctx.stroke(); } ctx.restore(); if (w > 3 && h > 3){ ctx.strokeStyle = D.shade(col, -0.18); ctx.lineWidth = 1.3; ctx.strokeRect(x, y, w, h); } }); }
    /* dalle bleue quadrillée : un carreau = une unité d'aire (ou un pas rond) */
    function dalle(ctx, x, b, w, h, ux, uy, px, py, dk){ D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; } ctx.fillStyle = D.lin(ctx, x, b - h, x + w, b, dk ? [[0, "#3b6ea6"], [1, "#24507f"]] : [[0, "#d3e5f8"], [1, "#a5c8ea"]]); ctx.fillRect(x, b - h, w, h); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(x, b - h, w, h); ctx.clip(); ctx.strokeStyle = dk ? "rgba(255,255,255,.22)" : "rgba(255,255,255,.9)"; ctx.lineWidth = 1.4; ctx.beginPath(); for (var i = px; i < w; i += px){ ctx.moveTo(x + i, b); ctx.lineTo(x + i, b - h); } for (i = py; i < h; i += py){ ctx.moveTo(x, b - i); ctx.lineTo(x + w, b - i); } ctx.stroke(); ctx.restore(); ctx.strokeStyle = dk ? "#8fbbea" : BLEU; ctx.lineWidth = 1.8; ctx.strokeRect(x, b - h, w, h); }); }
    /* ligne de légende : pavé de couleur, nom, valeur */
    function item(ctx, x, y, mx, col, nom, val, moins){ if (col){ D.raw(ctx, function(){ D.rr(ctx, x, y - 7, 13, 13, 3); ctx.fillStyle = moins ? D.rgba(col, 0.3) : col; ctx.fill(); if (moins){ ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke(); } }); } D.fit(ctx, [].concat(nom), x + (col ? 19 : 0), y, mx - (col ? 19 : 0), {s: 14, w: 700, a: "left", c: D.MUT}); D.fit(ctx, [val], x + (col ? 19 : 0), y + 19, mx - (col ? 19 : 0), {s: 17, w: 800, a: "left", c: col ? (col === VERT ? D.GREEN : col === VIOL ? D.VI : D.RED) : D.INK}); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, o = op.value, fu = FU[su.value], fv = FU[sv.value], x = st.x, H = st.h * (st.go < 9 ? D.ease(D.u(st.go, 0.1, 1)) : 1), i, y0 = 90, hs = 304, y1 = y0 + hs + 8;
      var u = fu.f(x), v = o === "C" ? fv.f(u) : fv.f(x), du = fu.d(x), dv = o === "C" ? fv.d(u) : fv.d(x), u2 = fu.f(x + H), v2 = o === "C" ? fv.f(u2) : fv.f(x + H), Du = u2 - u, Dv = v2 - v;
      var F = o === "P" ? function(z){ return fu.f(z) * fv.f(z); } : o === "Q" ? function(z){ return fu.f(z) / fv.f(z); } : function(z){ return fv.f(fu.f(z)); }, good = o === "P" ? du * v + u * dv : o === "Q" ? (du * v - u * dv) / (v * v) : dv * du, bad = o === "P" ? du * dv : o === "Q" ? du / dv : dv, fx = F(x), sec = H > 1e-9 ? (F(x + H) - fx) / H : good, egal = Math.abs(good - bad) < 1e-9;
      var nm = o === "P" ? "(uv)′" : o === "Q" ? "(u/v)′" : "(v∘u)′", bn = o === "P" ? "u′ × v′" : o === "Q" ? "u′ ÷ v′" : "v′(u) seul", sg = ex([good]) ? " = " : " ≈ ";
      if (on){ var hd = titre(t); D.head(ctx, W, hd[1], hd[2]); }
      else D.head(ctx, W, [[nm + sg + nb(good), D.GREEN], [" en x = " + nb(x), D.INK]], o === "P" ? ["u′v + uv′" + (ex([du, u, v, dv, good]) ? " = " : " ≈ ") + nb(du) + " × " + nb(v) + " + " + nb(u) + " × " + nb(dv)] : o === "Q" ? ["(u′v − uv′) ÷ v²" + (ex([du, u, v, dv, good]) ? " = " : " ≈ ") + "(" + nb(du) + " × " + nb(v) + " − " + nb(u) + " × " + nb(dv) + ") ÷ " + nb(v) + "²", "(" + nb(du) + " × " + nb(v) + " − " + nb(u) + " × " + nb(dv) + ") ÷ " + nb(v) + "²"] : ["v′(u) × u′(x)" + (ex([du, dv, good]) ? " = " : " ≈ ") + nb(dv) + " × " + nb(du) + " : l'extérieur, puis l'intérieur", "v′(u) × u′(x)" + (ex([du, dv, good]) ? " = " : " ≈ ") + nb(dv) + " × " + nb(du)]);
      D.card(ctx, 10, y0, W - 20, hs); var yb = y0 + 240; D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip(); ctx.fillStyle = dk ? "rgba(255,255,255,.04)" : "rgba(19,35,58,.035)"; ctx.fillRect(10, yb, W, 80); ctx.restore(); }); G.co = null; G.qx = o === "Q";
      var ref = Math.max(x + Math.max(st.h, 0.5), on ? 2.5 : 1.5); if (st.drag === "coin" && st.ref) ref = st.ref; G.ref = ref;
      if (o !== "C"){ /* ---- rectangle ---- */
        var cw = o === "P" ? u : u / v, cw2 = o === "P" ? u2 : u2 / v2, Rw = o === "P" ? fu.f(ref) : 0, Rh = fv.f(ref); if (o === "Q") for (i = 0; i <= 20; i++) Rw = Math.max(Rw, F(x + (ref - x) * i / 20)); var x0 = mob ? 62 : 72, b = y0 + 208, wM = mob ? 138 : Math.min(290, W - x0 - 176), hM = 184, SX = wM / Rw, SY = hM / Rh; G.R = {x: x0, b: b, sx: SX, sy: SY};
        var w0 = cw * SX, h0 = v * SY, dw = (cw2 - cw) * SX, dh = Dv * SY, px = D.nice(18 / SX), py = D.nice(18 / SY); dalle(ctx, x0, b, w0, h0, 0, 0, px * SX, py * SY, dk);
        if (o === "P"){ bande(ctx, x0 + w0, b - h0, dw, h0, VERT); bande(ctx, x0, b - h0 - dh, w0, dh, VIOL); bande(ctx, x0 + w0, b - h0 - dh, dw, dh, ROUGE); } else { bande(ctx, x0, b - h0 - dh, w0, dh, VIOL); bande(ctx, x0 + w0, b - h0 - dh, dw, h0 + dh, dw < 0 ? ROUGE : VERT, dw < 0); }
        if (w0 > 44 && h0 > 26) D.raw(ctx, function(){ D.fit(ctx, o === "P" ? ["u × v = " + nb(u * v), nb(u * v)] : ["aire u = " + nb(u), "u = " + nb(u), nb(u)], x0 + w0 / 2, b - h0 / 2, w0 - 10, {s: 17, w: 800, c: dk ? "#ffffff" : "#123c66", halo: dk ? "rgba(36,80,127,.9)" : "rgba(200,222,245,.95)"}); });
        /* côtés */
        var lu = (o === "P" ? "u = " : "u ÷ v = ") + nb(cw); D.T(ctx, lu, Math.max(x0 + w0 / 2, 24 + D.tw(ctx, lu, 14.5, 800) / 2), b + 16, {s: 14.5, w: 800}); var yv = Math.min(b - h0 / 2, b - 16); D.T(ctx, "v", x0 - 9, yv - 9, {s: 14.5, w: 800, a: "right"}); D.T(ctx, nb(v), x0 - 9, yv + 9, {s: 14.5, w: 800, a: "right"});
        /* poignée */
        if (H > 0){ var gx = x0 + w0 + dw, gy = b - h0 - dh; G.co = [gx, gy]; D.dot(ctx, gx, gy, D.INK, 7); if (!on && !st.drag) D.appel(ctx, gx, gy, 9, D.INK, st.T); }
        var xc = Math.max(x0 + Rw * SX + (mob ? 14 : 26), mob ? 216 : W * 0.6), mx = W - 20 - xc; if (H <= 0){ item(ctx, xc, y0 + 50, mx, null, "u(x) = " + fu.n, nb(u)); item(ctx, xc, y0 + 108, mx, null, "v(x) = " + fv.n, nb(v)); }
        else { D.T(ctx, "h = " + nb(H), xc, y0 + 30, {s: 18, w: 800, a: "left"}); if (o === "P"){ item(ctx, xc, y0 + 66, mx, VERT, "Δu × v", nb(Du * v)); item(ctx, xc, y0 + 118, mx, VIOL, "u × Δv", nb(u * Dv)); item(ctx, xc, y0 + 170, mx, ROUGE, ["le coin Δu × Δv", "Δu × Δv"], nb(Du * Dv)); }
          else { item(ctx, xc, y0 + 66, mx, null, "aire en plus : Δu".slice(mob ? 15 : 0), nb(Du)); item(ctx, xc, y0 + 118, mx, VIOL, ["prise en hauteur", "en hauteur"], nb(u / v * Dv)); item(ctx, xc, y0 + 170, mx, dw < 0 ? ROUGE : VERT, dw < 0 ? ["à retirer en largeur", "à retirer"] : ["reste en largeur", "en largeur"], nb(Math.abs((cw2 - cw) * v2)), dw < 0); } } }
      else { /* ---- composée : deux loupes ---- */
        var Hh = Math.max(H, 1e-4), r1 = Du / H || du, r2 = Dv / Du || dv, L = [1, r1, r1 * r2], mxL = Math.max(L[0], L[1], L[2]), mnL = Math.min(L[0], L[1], L[2]), gm = Math.min(1, Math.log(14) / Math.log(Math.max(14, mxL / mnL))), wm = mob ? 128 : 220, cx = mob ? 160 : W * 0.47, ys = [y0 + 40, y0 + 124, y0 + 208], lw = L.map(function(z){ return Math.max(5, wm * Math.pow(z / mxL, gm)) * (st.go < 9 ? 0.3 + 0.7 * D.ease(D.u(st.go, 0.1, 1)) : 1); }), cl = [BLEU, VERT, VIOL];
        D.raw(ctx, function(){ for (i = 0; i < 2; i++){ var ya = ys[i] + 8, yz = ys[i + 1] - 8, ym = (ya + yz) / 2, wl = Math.min((mob ? W - 20 : W - 26) - (mob ? 76 : 88) - 14 - cx, Math.max(46, Math.max(lw[i], lw[i + 1]) * 0.5 + 24)); ctx.beginPath(); ctx.moveTo(cx - lw[i] / 2, ya); ctx.lineTo(cx + lw[i] / 2, ya); ctx.lineTo(cx + lw[i + 1] / 2, yz); ctx.lineTo(cx - lw[i + 1] / 2, yz); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, ya, 0, yz, [[0, D.rgba(cl[i], 0.34)], [1, D.rgba(cl[i + 1], 0.34)]]); ctx.fill();
            ctx.beginPath(); ctx.ellipse(cx, ym, wl, 9, 0, 0, 6.2832); ctx.fillStyle = D.lin(ctx, 0, ym - 9, 0, ym + 9, dk ? [[0, "rgba(210,230,255,.55)"], [1, "rgba(120,160,215,.30)"]] : [[0, "rgba(255,255,255,.95)"], [0.5, "rgba(196,221,243,.75)"], [1, "rgba(140,180,216,.80)"]]); ctx.fill(); ctx.strokeStyle = dk ? "#a9c6ea" : "#5d86ad"; ctx.lineWidth = 1.8; ctx.stroke(); D.rr(ctx, cx + wl - 2, ym - 3.5, 14, 7, 3); ctx.fillStyle = dk ? "#8296b3" : "#4c6180"; ctx.fill(); D.rr(ctx, cx - wl - 12, ym - 3.5, 14, 7, 3); ctx.fill(); }
          for (i = 0; i < 3; i++){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; D.rr(ctx, cx - lw[i] / 2, ys[i] - 8, lw[i], 16, 4); ctx.fillStyle = D.lin(ctx, 0, ys[i] - 8, 0, ys[i] + 8, [[0, D.shade(cl[i], 0.4)], [1, cl[i]]]); ctx.fill(); ctx.restore(); } });
        [["x", x, x + H], ["u", u, u2], ["v(u)", v, v2]].forEach(function(z, j){ var cc = [D.BLUE, D.GREEN, D.VI][j]; D.T(ctx, z[0], 22, ys[j] - 9, {s: 16, w: 800, a: "left", c: cc}); D.fit(ctx, [nb(z[1]) + " → " + nb(z[2]), nb(z[1])], 22, ys[j] + 9, cx - lw[j] / 2 - 28, {s: 13.5, a: "left"}); }); var xf = mob ? W - 20 : W - 26;
        [[r1, "u′(x)", du, D.GREEN], [r2, "v′(u)", dv, D.VI]].forEach(function(z, j){ var ym = (ys[j] + ys[j + 1]) / 2; D.T(ctx, "× " + nb(z[0]), xf, ym - 9, {s: 18, w: 800, a: "right", c: z[3]}); D.fit(ctx, [z[1] + (ex([z[2]]) ? " = " : " ≈ ") + nb(z[2]), nb(z[2])], xf, ym + 10, mob ? 78 : 120, {s: 13.5, a: "right", c: D.MUT}); }); D.T(ctx, "h = " + nb(H), xf, ys[0] - 9, {s: 16, w: 800, a: "right"}); if (gm < 1) D.fit(ctx, ["largeurs resserrées", "resserré"], xf, ys[2] + 8, mob ? 68 : 140, {s: 12.4, a: "right", c: D.MUT}); }
      /* ---- bande du bas : tout est divisé par h ---- */
      var XB = 22, WB = W - 44, yc = yb + 17, A1, A2, A3;
      if (o === "P"){ if (H <= 0) D.fit(ctx, ["aire = u × v" + (ex([u * v]) ? " = " : " ≈ ") + nb(u * v)], W / 2, yb + 31, WB, {s: 18, w: 800}); else { A1 = Du * v / H; A2 = u * Dv / H; A3 = Du * Dv / H; var hr = Math.max(st.h, 0.5), xr = on ? Math.max(x, 2) : x, bm = (fu.f(xr + hr) * fv.f(xr + hr) - fu.f(xr) * fv.f(xr)) / hr, sc = (WB - 4) / Math.max(bm, sec); D.seg(ctx, [["aire gagnée ÷ h", D.INK], [(ex([sec]) ? " = " : " ≈ ") + nb(sec), D.INK]], XB, yc, mob ? 15 : 17, "left"); if (!on || t >= 14.8) D.T(ctx, "u′v′" + (ex([bad]) ? " = " : " ≈ ") + nb(bad), W - 22, yc, {s: mob ? 14 : 15.5, w: 800, a: "right", c: D.RED});
          var xx = XB, yy = yb + 30, xm = !on || t >= 14.8 ? XB + bad * sc : -99; [[A1, VERT], [A2, VIOL], [A3, ROUGE]].forEach(function(z){ var w = z[0] * sc; bande(ctx, xx, yy, w, 26, z[1]); var tx = nb(z[0]); lw = D.tw(ctx, tx, 15, 800), xt0 = xx + w / 2; if (Math.abs(xm - xt0) < lw / 2 + 6) xt0 = xm > xt0 ? xm - lw / 2 - 8 : xm + lw / 2 + 8; if (w > lw + 6 && xt0 - lw / 2 > xx && xt0 + lw / 2 < xx + w) D.raw(ctx, function(){ D.T(ctx, tx, xt0, yy + 13.5, {s: 15, w: 800, c: "#ffffff"}); }); xx += w; });
          if (xm > 0 && xm < W - 22){ D.line(ctx, [[xm, yy - 4], [xm, yy + 30]], D.halo(ctx), 6); D.line(ctx, [[xm, yy - 4], [xm, yy + 30]], D.RED, 3); } } }
      else if (o === "Q"){ A1 = Du * v / H || 0; A2 = u * Dv / H || 0; A3 = v * v2; var se = Math.max(A1, A2, 1e-9), s2 = WB * (mob ? 0.62 : 0.66) / se, r = ex([A1, A2, A3, sec]) ? " = " : " ≈ "; D.fit(ctx, ["largeur gagnée ÷ h = (Δu × v − u × Δv) ÷ h ÷ (v × v agrandi)", "(" + nb(A1) + " − " + nb(A2) + ") ÷ " + nb(A3) + r + nb(sec)].slice(1), XB, yc, WB, {s: mob ? 15 : 17, w: 800, a: "left"}); [[A1, VERT, "Δu × v ÷ h"], [A2, VIOL, "u × Δv ÷ h"]].forEach(function(z, j){ var w = z[0] * s2, yy = yb + 29 + j * 15; bande(ctx, XB, yy, w, 12, z[1]); D.fit(ctx, [z[2] + (ex([z[0]]) ? " = " : " ≈ ") + nb(z[0]), nb(z[0])], XB + w + 8, yy + 6.5, W - 22 - (XB + w + 8), {s: 13, w: 800, a: "left", c: j ? D.VI : D.GREEN}); }); }
      else { D.fit(ctx, ["agrandissement total : " + nb(r1) + " × " + nb(r2) + (ex([r1, r2, sec]) ? " = " : " ≈ ") + nb(sec), nb(r1) + " × " + nb(r2) + (ex([r1, r2, sec]) ? " = " : " ≈ ") + nb(sec)], W / 2, yb + 21, WB, {s: 17, w: 800}); D.fit(ctx, ["les deux dérivées se multiplient ; oublier u′(x), c'est oublier une loupe", "oublier u′(x), c'est oublier une loupe"], W / 2, yb + 45, WB, {s: 13.5, c: D.MUT}); }
      /* ---- la courbe : sécante, tangente, fausse tangente ---- */
      D.card(ctx, 10, y1, W - 20, VH - 10 - y1); var xM = Math.max(3, x + Math.max(H, st.h)), yM = 0, xt = [], yt = [], sy; if (st.drag === "h" && G.xM) xM = Math.max(xM, G.xM); G.xM = xM; for (i = 0; i <= 40; i++) yM = Math.max(yM, F(0.5 + (xM - 0.5) * i / 40)); yM *= 1.06; sy = D.nice(yM / 3.4); for (i = 0; i <= xM + 1e-9; i++) xt.push([i, String(i)]); for (i = 0; i * sy <= yM; i++) yt.push([i * sy, D.nz(i * sy, 3)]);
      var a = G.a = D.plot(ctx, {L: mob ? 54 : 62, R: W - 30, T: y1 + 42, B: VH - 40, x0: 0, x1: xM, y0: 0, y1: yM, xt: xt, yt: yt}), X = a.X(x), Y = a.Y(fx), tS = !on ? H > 0 : t >= 3.4 && t < 10.5, tT = !on || t >= 10.5, tB = !on || (t >= 14.8 && t < 19);
      ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T - 6, a.R - a.L, a.B - a.T + 6); ctx.clip(); function droite(m, col, w, dash){ D.line(ctx, [[a.X(0), a.Y(fx - m * x)], [a.X(xM), a.Y(fx + m * (xM - x))]], col, w, dash); } var P = [], x9 = on && t < 3.3 ? x : xM, x8 = 0.02; for (i = 0; i <= 90; i++){ var z = x8 + (x9 - x8) * i / 90, q = F(z); if (isFinite(q)) P.push([a.X(z), D.clamp(a.Y(q), a.T - 400, a.B + 400)]); }
      D.line(ctx, P, D.BLUE, 3.4); if (tB && !egal) droite(bad, D.RED, 2.4, [8, 6]); if (tS) droite(sec, D.OTX, 2.2, [3, 4]); if (tT) droite(good, D.GREEN, 3); ctx.restore();
      var LS = [[["courbe de " + (o === "P" ? "u × v" : o === "Q" ? "u ÷ v" : "v(u(x))"), D.BLUE]]]; if (tT) LS.push([["tangente " + nb(good), D.GREEN]]); if (tS) LS.push([["sécante " + nb(sec), D.OTX]]); if (tB) LS.push([[bn + " : " + nb(bad), D.RED]]); if (tT && tS) LS.shift(); if (tT && !on) LS[0][0][0] = "pente : " + LS[0][0][0]; var LL = []; LS.forEach(function(z, j){ if (j) LL.push(["  ·  ", D.MUT]); LL.push(z[0]); }); var qs = mob ? 14 : 15.5; while (qs > 12.3 && D.segW(ctx, LL, qs) > W - 44) qs -= 0.2; if (D.segW(ctx, LL, qs) > W - 44 && tT && !on) LL[0][0] = LL[0][0].replace("pente : ", ""); D.seg(ctx, LL, 22, y1 + 20, qs, "left"); D.T(ctx, "x", a.R + 8, a.B + 24, {s: 14, w: 800, c: D.INK});
      G.p1 = [X, Y]; G.p2 = [a.X(x + H), a.Y(F(x + H))]; if (tS && G.p2[0] - X > 5) D.dot(ctx, G.p2[0], G.p2[1], D.OTX, 6); D.dot(ctx, X, Y, D.INK, 7); if (!on && !st.drag) D.appel(ctx, X, Y, 9, D.INK, st.T);
      V.end();
      ro.set(0, nb(x) + (H > 0 ? " et " + nb(H) : " et 0")); ro.set(1, on && t < 7.4 ? "?" : nb(sec)); ro.set(2, on && t < 10.5 ? "?" : nb(good)); ro.set(3, on && t < 14.8 ? "?" : nb(bad));
      if (on && t < 10.5) nt("Δu et Δv sont les accroissements de u et de v quand x passe à x + h. Un carreau du rectangle vaut 1 unité d'aire.");
      else if (egal) nt(o === "C" && su.value === "i" ? "Ici u(x) = x, donc u′(x) = 1 : le facteur oublié vaut 1, les deux règles donnent le même nombre pour tout x. Prends un autre u pour voir l'erreur." : "Ici la règle naïve " + bn + " donne la même valeur que la bonne règle : c'est un hasard. Change x ou les fonctions, elle devient fausse.");
      else if (o === "P") nt("Le coin vaut Δu × Δv : divisé par h, il tend vers 0. La règle naïve u′ × v′ oublie les deux bandes, qui sont justement ce qui reste.", "ok");
      else if (o === "Q") nt("Le rectangle a pour aire u et pour hauteur v, donc sa largeur est u ÷ v. L'aire ajoutée remplit d'abord la hauteur gagnée ; le reste " + (Math.abs(good) < 1e-9 ? "est nul : la largeur ne change pas." : good < 0 ? "manque : la largeur diminue." : "élargit le rectangle.") + " À la limite : (u′v − uv′) ÷ v².", "ok");
      else nt("Une petite variation h est multipliée par u′(x), puis par v′(u(x)). Les deux agrandissements se multiplient : (v∘u)′(x) = v′(u(x)) × u′(x).", "ok");
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var d = tick(); st.T += d; if (demo.on){ demo.t += d; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.go < 9){ st.go += d; st.wake = 5; if (st.go > 1.1) st.go = 9; } if (demo.on || (st.wake -= d) > 0) render(); }).play();
  }
});
})();
/* </v8 m5-c05-regles> */

/* 4. Vitesse instantanée */
SFA.sim({
  id:"m5-c05-vitesse", ch:"c05", tag:"Animation",
  titre:"Vitesse moyenne, vitesse instantanée",
  resume:"Une bille tombe : s(t) = 4,9·t². Rétrécis l'intervalle de temps.",
  but:"Lance la chute (▶). Puis glisse le point bleu (t₀) et tire le point rouge vers lui (Δt → 0) : la vitesse moyenne sur [t₀ ; t₀ + Δt] tend vers la vitesse instantanée s′(t₀).",
  aRetenir:"Vitesse moyenne = Δs/Δt = pente de la sécante. Vitesse instantanée = s′(t₀) = limite de la vitesse moyenne quand Δt → 0 : pente de la tangente à la courbe s(t). Ici s′(t) = 9,8·t (m/s), sans frottements.",
  piege:"La vitesse moyenne entre 0 et t₀ (s(t₀)/t₀ = 4,9·t₀) vaut la moitié de la vitesse instantanée à t₀, car la bille accélère.",
  build:function(k, S){
    var c = k.canvas(430);
    var t0 = k.slider("t₀", 0.5, 3, 0.1, 2, "s");
    var z = k.slider("Rapprochement z (Δt = 10^−z s)", -0.3, 3, 0.1, 0, "");
    var ro = k.readouts(["Vitesse moyenne", "Vitesse instantanée", "Écart", "Vit. moy. [0 ; t₀]"]);
    var tt = 0, axv = null, dm = "";
    c.pointer(function(ty, q){
      if (!axv) return;
      if (ty === "down"){ var T0 = t0.value, dT = Math.pow(10, -z.value); dm = Math.hypot(q.x - axv.X(T0 + dT), q.y - axv.Y(4.9 * (T0 + dT) * (T0 + dT))) < 26 && dT > 0.02 ? "z" : "t"; }
      if ((ty === "down" || ty === "drag") && dm === "z"){ var dd = Math.max(0.001, axv.ix(q.x) - t0.value); z.set(Math.max(-0.3, Math.min(3, -Math.log10(dd)))); k.redraw(); }
      else if ((ty === "down" || ty === "drag") && dm === "t"){ t0.set(Math.max(0.5, Math.min(3, Math.round(axv.ix(q.x) * 10) / 10))); k.redraw(); }
      if (ty === "up") dm = "";
    });
    var anim = k.loop(function(dt){ tt += dt * 0.8; if (tt > 3.2){ tt = 3.2; anim.pause(); } k.redraw(); });
    k.button("▶ Lancer la chute", function(){ tt = 0; anim.play(); }, true);
    k.button("Arrêter", function(){ anim.pause(); });
    k.draw(function(){
      c.clear(); var s = function(t){ return 4.9 * t * t; }, T0 = t0.value, dT = Math.pow(10, -z.value);
      var ax = axv = S.draw.axes(c, {x0:0, x1:3.5, y0:0, y1:60, l:46, r:116, xl:"t (s)", yl:"s (m)", stepX:0.5, stepY:10});
      S.draw.fn(c, ax, s, P.acc, 2.6);
      var vm = (s(T0 + dT) - s(T0)) / dT, vi = 9.8 * T0;
      clipped(c, ax, function(){ line(c, ax, T0, s(T0), vm, P.red, null, 2); line(c, ax, T0, s(T0), vi, P.green, [6, 5], 2); });
      S.draw.dot(c, ax.X(T0), ax.Y(s(T0)), 6, P.acc); clipped(c, ax, function(){ S.draw.dot(c, ax.X(T0 + dT), ax.Y(s(T0 + dT)), 5.5, P.red); });
      S.draw.label(c, "t₀ = " + F(T0, 1) + " s", ax.X(T0) - 10, ax.Y(s(T0)) - 14, {color:P.acc, align:"right", size:11});
      if (dT > 0.02) S.draw.label(c, "↔ Δt = " + F(dT, 2) + " s", Math.min(ax.R - 6, ax.X(T0 + dT) + 10), Math.min(ax.B - 14, ax.Y(s(T0 + dT)) + 22), {color:P.red, align:ax.X(T0 + dT) + 100 > ax.R ? "right" : "left", size:11});
      var cx = c.W - 58, top = ax.T + 6, bot = ax.B - 6;
      S.draw.line(c, cx, top, cx, bot, P.light, 3);
      var yy = top + (bot - top) * (s(tt) / 60);
      S.draw.dot(c, cx, yy, 9, P.amber); S.draw.dot(c, ax.X(tt), ax.Y(s(tt)), 4, P.amber);
      S.draw.text(c, "t = " + F(tt, 2) + " s", cx, bot + 4, {size:12, base:"top"});
      ro.set(0, F(vm, 3) + " m/s"); ro.set(1, F(vi, 3) + " m/s"); ro.set(2, F(vm - vi, 3) + " m/s"); ro.set(3, F(4.9 * T0, 2) + " m/s (moy.)");
    });
  }
});
})();
