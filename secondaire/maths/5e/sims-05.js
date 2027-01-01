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
/* <v8 m5-c05-secante> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : le triangle h × (f(a + h) − f(a)) se referme sur A, la sécante bleue se couche sur la tangente rouge ; l'équation suit */
var M = D.M, H = 620, Z3 = function(v){ return D.nz(v, 3); }, r3 = function(v){ return Math.round(v * 1000) / 1000; };
var FS = {
  a:{n:"f(x) = x²", t:"*f*(*x*) = *x*^{2}", f:function(x){ return x * x; }, d:function(x){ return 2 * x; }, lo:-2, hi:2, a:1, w:[-1.5, 3, -1.2, 6]},
  b:{n:"f(x) = x³ − 2x", t:"*f*(*x*) = *x*^{3} − 2*x*", f:function(x){ return x * x * x - 2 * x; }, d:function(x){ return 3 * x * x - 2; }, lo:-2, hi:2, a:1, w:[-2, 2.8, -3, 6]},
  c:{n:"f(x) = 1/x", t:["*f*(*x*) = ", {f:["1", "*x*"]}], f:function(x){ return 1 / x; }, d:function(x){ return -1 / (x * x); }, lo:0.5, hi:4, a:1, m:0.2, w:[-0.5, 4, -0.5, 3]},
  d:{n:"f(x) = √x", t:["*f*(*x*) = ", {q:["*x*"]}], f:function(x){ return Math.sqrt(x); }, d:function(x){ return 0.5 / Math.sqrt(x); }, lo:0.5, hi:4, a:1, m:0, w:[-0.5, 4, -0.5, 2.6]}
};
SFA.sim({
  id:"m5-c05-secante", ch:"c05", tag:"Classique",
  titre:"La sécante devient tangente",
  resume:"Rapproche le deuxième point : la pente de la sécante tend vers le nombre dérivé f′(a).",
  but:"Attrape le point B et rapproche-le de A : la sécante bleue tourne et se couche sur la tangente rouge. Divise h par 10, puis zoome autour de A. Tu peux aussi déplacer A.",
  aRetenir:"Le taux de variation (ou taux d'accroissement) (f(a + h) − f(a))/h est la pente de la sécante (AB). Sa limite quand h → 0 est le nombre dérivé f′(a), pente de la tangente en A : f′(a) = lim (f(a + h) − f(a))/h. Près de A, la courbe se confond presque avec sa tangente.",
  piege:"On ne peut pas remplacer h par 0 : on obtiendrait 0/0. La tangente est la position limite des sécantes, et f′(a) est sa pente, pas la valeur f(a).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.8, DT = 1.6, T0 = 0, lwE = 0, POS = {}, G = {}, drag = null, wake = 5, go = null, win = null, zm = 0;
    var sel = k.select("Fonction", Object.keys(FS).map(function(q){ return [q, FS[q].n]; }), "a", function(){ demo.stop(); choix(sel.value); hs.set(borne(1)); zo.set(false); lire(); });
    var as = k.slider("Abscisse a du point A", -2, 2, 0.1, 1, "", stop), hs = k.slider("Écart h entre A et B", -2, 2, 0.01, 1, "", stop), zo = k.toggle("Zoom × 10 autour de A", false, function(){ stop(1); });
    k.button("h ÷ 10", function(){ stop(); var b = Math.round(v.h * 10) / 100; if (Math.abs(b) < 0.01) b = v.h < 0 ? -0.01 : 0.01; go = {a:v.h || 0.01, b:b, t:0}; }, true);
    var demo = D.demo(k, function(){ sel.set("a"); choix("a"); zo.set(false); go = null; win = null; drive(0); }), ro = k.readouts(["h", "Pente de la sécante", "f′(a), pente de la tangente", "Écart"]), nt = D.note(k), v = {a:1, h:1};
    function choix(q){ var d = FS[q]; as.el.min = d.lo; as.el.max = d.hi; as.set(d.a); win = null; }
    function borne(h){ var d = FS[sel.value]; if (d.m != null && as.value + h < d.m) h = d.m - as.value; return Math.round(D.clamp(h, -2, 2) * 100) / 100; }
    function lire(){ v = {a:Math.round(as.value * 10) / 10, h:borne(hs.value)}; if (Math.abs(v.h - hs.value) > 1e-9) hs.set(v.h); wake = 2.5; }
    function stop(z){ if (demo.on){ if (z !== 1) zo.set(zm > 0.5); } demo.stop(); if (go && z === 1) hs.set(borne(go.b)); go = null; lire(); }
    /* ---- démo ---- */
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ t -= DT; var h = va(t, [[4.9, 1], [8.5, 0.1], [9, 0.1], [9.8, 0.01], [12.6, 0.01], [13.2, 0.1], [15.6, 0.1], [17.2, 0.02], [18, 0.02], [19.3, -1], [20.6, -1], [23, -0.01]]); h = Math.round(h * 100) / 100; if (!h) h = 0.01; v = {a:1, h:h}; zm = va(t, [[12.9, 0], [14.2, 1], [18, 1], [19, 0]]); hs.set(h); }
    var TI = [[-2, "Quelle est la pente en *A* ?"],
      [1.6, [["Sécante (*AB*) : "], ["pente 3", "BL"]], "elle passe par *A* et *B*"],
      [4.8, [["On rapproche "], ["*B*", "BL"], [" de *A*"]]],
      [9, [["Limite : "], ["pente 2", "RO"]], "la sécante devient la tangente"],
      [12.6, "Zoom × 10 : presque une droite"],
      [18, "Et par la gauche ?"],
      [22.8, [["Pente en *A* :  "], ["*f*′(1) = 2", "RO"]], "même limite à gauche et à droite"]];
    /* place d'une lettre à côté de son point : la plus dégagée des huit, gardée tant qu'elle reste bonne */
    function place(nom, x, y, L, B){ function note(q){ var X = x + q[0], Y = y + q[1]; if (X < B[0] || X > B[2] || Y < B[1] || Y > B[3]) return -1; return L.reduce(function(m, z){ return Math.min(m, Math.hypot(z[0] - X, (z[1] - Y) * 0.9)); }, 17); } var b = POS[nom], n0 = b ? note(b) : -1, i, q, n; if (n0 > 13) return b; for (i = 0; i < 16; i++){ q = [Math.cos(i * 0.3927 + 3.9) * 20, Math.sin(i * 0.3927 + 3.9) * 20]; n = note(q); if (n > n0 + 2){ n0 = n; b = q; } } return (POS[nom] = b || [-15, -15]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null, bd = 30; if (!A) return; wake = 4;
      (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } }); var ici = p.x > A.L - 8 && p.x < A.R + 8 && p.y > A.T - 8 && p.y < A.B + 8;
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; }
      if (type === "down" && (best || ici)){ stop(); drag = best || "B"; }
      if ((type === "drag" || (type === "down" && !best)) && drag){ var x = A.ix(p.x); if (drag === "A") as.set(Math.round(x * 10) / 10); else { var h = borne(x - v.a); if (!h) h = x < v.a ? -0.01 : 0.01; hs.set(h); } lire(); }
      if (type === "up") drag = null; render(); });
    /* fenêtre du repère : celle de la fonction, élargie pour garder A et B visibles ; le zoom garde A à sa place */
    function cible(){ var d = FS[sel.value], w = d.w, b = v.a + v.h, ya = d.f(v.a), yb = d.f(b), L = [Math.min(w[0], v.a - 1, b - 0.7), Math.max(w[1], v.a + 1.2, b + 0.8), Math.min(w[2], ya, yb), Math.max(w[3], ya, yb)], m = (L[3] - L[2]) * 0.1; if (L[2] < w[2] + 0.01) L[2] = Math.min(w[2], Math.min(ya, yb) - m); L[3] = Math.max(w[3], Math.max(ya, yb) + m); return L; }
    function dy(x){ return D.nz(x, Math.abs(x) < 0.05 ? 5 : 4); }
    function exact(x, n){ return Math.abs(x - +x.toFixed(n)) < 1e-9; }
    function egal(L){ return L.every(function(z){ return exact(z[0], z[1]); }) ? " = " : " ≈ "; }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t - DT, hd = D.titre(t, TI), mob = W < 420, d = FS[sel.value], a = v.a, h = v.h, b = a + h, fa = d.f(a), fb = d.f(b), nul = Math.abs(h) < 1e-9, de = fb - fa, s = nul ? 0 : de / h, ta = d.d(a), sg = h < 0 ? -1 : 1;
      M.page(ctx, W, H); var tx = Z3(s), te = egal([[s, 3]]), tt = Z3(ta), tg = egal([[ta, 3]]), an = Z3(a);
      if (on) M.head(ctx, W, hd[1], hd[2], D.u(t, hd[0], hd[0] + 0.3)); else M.head(ctx, W, nul ? [["*h* = 0 : "], ["0/0 n'existe pas", "RO"]] : [["Sécante : pente" + (te === " ≈ " ? " ≈ " : " ")], [tx, "BL"]], nul ? ["*A* et *B* sont confondus : seule la limite a un sens", "seule la limite a un sens"] : ["tangente en *A* : pente *f*′(" + an + ")" + tg + tt, "tangente : pente" + tg + tt], null);
      /* ---- l'équation ---- */
      var ye = 122, sE = mob ? 36 : 40, sym = {f:[[["*f*(*a* + ", "VE"], ["*h*", "OR"], [") − *f*(*a*)_{}", "VE"]], ["*h*", "OR"]]}, ph = on ? t : 99, lim = on && ((t >= 9 && t < 12.6) || t >= 22.8), L, tp, al = 1;
      if (on && t >= 1.6) al = D.u(t, 1.6, 1.9); if (on && t >= 9 && t < 9.4) al = D.u(t, 9, 9.3); if (on && t >= 12.6 && t < 13) al = D.u(t, 12.6, 12.9); if (on && t >= 22.8) al = D.u(t, 22.8, 23.1);
      ctx.save(); ctx.globalAlpha *= al;
      if (on && t < 1.6) M.eq(ctx, d.t, W / 2, ye, {s:sE, mx:W - 36});
      else if (lim) M.eq(ctx, [{g:"lim", b:"*h* → 0"}, sym, " = ", ["2", "RO"]], W / 2, ye, {s:sE, mx:W - 36});
      else if (nul) M.eq(ctx, [sym, " = ", {f:["0", "0"], c:"RO"}, " ?"], W / 2, ye, {s:sE, mx:W - 36});
      else { var fixe = on && Math.abs(Math.abs(h) - 1) > 0.004 && !((t > 8.5 && t < 9) || (t > 9.8 && t < 12.6) || (t > 13.2 && t < 15.6) || (t > 17.2 && t < 18)), num = {f:[[fixe ? D.fx(de, 4) : dy(de), "VE"], [fixe ? D.fx(h, 2) : D.nz(h, 2), "OR"]]}, tz = fixe ? D.fx(s, 2) : tx; L = mob ? [sym, te, [tz, "BL"]] : [sym, egal([[de, Math.abs(de) < 0.05 ? 5 : 4]]), num, te, [tz, "BL"]];
        /* toujours centrée ; le centrage suit en douceur pendant que les nombres changent */
        var sz = Math.min(sE, sE * (W - 36) / M.eqb(ctx, on && !mob ? [sym, " = ", {f:[t > 18 ? "−0,0000" : "0,0000", "0,00"]}, " = ", "0,00"] : L, sE).w), q0 = M.eqb(ctx, L, sz).w; if (!lwE || (on && t < 1.95) || Math.abs(q0 - lwE) > 160) lwE = q0; lwE += (q0 - lwE) * 0.14; M.eq(ctx, L, Math.max(14, Math.min((W - lwE) / 2, W - 15 - q0)), ye, {s:sz, a:"left"}); }
      ctx.restore();
      /* ---- le repère ---- */
      var w = on ? d.w : cible(), i, zk = on ? zm : (zm += ((zo.value ? 1 : 0) - zm) * 0.16), Z; if (!on){ if (!win) win = w.slice(); for (i = 0; i < 4; i++) win[i] += (w[i] - win[i]) * 0.2; w = win; if (Math.abs((zo.value ? 1 : 0) - zm) < 0.004) zm = zo.value ? 1 : 0; }
      Z = Math.pow(10, zk); w = [a - (a - w[0]) / Z, a + (w[1] - a) / Z, fa - (fa - w[2]) / Z, fa + (w[3] - fa) / Z];
      function grad(u0, u1, n){ var p = D.nice((u1 - u0) / n), dc = Math.max(0, -Math.floor(Math.log10(p) + 1e-9)), R = [], z; for (z = Math.ceil(u0 / p + 0.25) * p; z < u1 - p * 0.2; z += p) if (Math.abs(z) > p / 2) R.push([z, D.fx(z, dc)]); return R; }
      /* place des textes de la figure, pour cacher les graduations qu'ils toucheraient */
      function libre(L, ver){ var ax = fX(D.clamp(0, w[0], w[1])), ay = fY(D.clamp(0, w[2], w[3])); return L.map(function(z){ var lw = z[1].length * 7.5, x = ver ? ax - 9 - lw / 2 : fX(z[0]), y = ver ? fY(z[0]) : ay + 15; return oc.some(function(o){ return Math.abs(o[0] - x) < (o[2] + lw) / 2 + 2 && Math.abs(o[1] - y) < (o[3] + 14) / 2; }) || LL.some(function(o){ return Math.abs(o[0] - x) < lw / 2 + 2 && Math.abs(o[1] - y) < 8; }) ? [z[0], null] : z; }); }
      var Lx = mob ? 44 : 50, RX = W - (mob ? 32 : 36), BY = mob ? H - 86 : H - 70, fX = function(u){ return Lx + (u - w[0]) / (w[1] - w[0]) * (RX - Lx); }, fY = function(u){ return BY - (u - w[2]) / (w[3] - w[2]) * (BY - 190); }, oc = [], LL = [], tvu = !on || t < 5 || (t > 13.2 && t < 15.7) || (t > 19.3 && t < 20.7), lim2 = on ? Math.max(D.u(t, 9.9, 10.5) * (1 - D.u(t, 12.6, 12.9)), D.u(t, 23.1, 23.7)) : 0, tH, wH, tV, wV, xH, yH, xV, yV, drt, up = de >= 0 ? 1 : -1, PA = [0, 0], PB = [0, 0], A;
      (function(){ var xa = fX(a), ya = fY(fa), xb = fX(b), yb = fY(fb); tH = lim ? "*h* → 0" : "*h* = " + D.nz(h, 2); wH = M.w(ctx, tH, 18); tV = dy(de); wV = M.w(ctx, tV, 18); xH = D.clamp(xa + sg * Math.max(Math.abs(xb - xa) / 2, wH / 2 + 4), Lx + wH / 2, RX - wH / 2); yH = D.clamp(ya + up * 18, 200, BY - 12); var LG = [], j, zx, zy, cad = [Lx - 6, 200, RX + 4, BY - 8], lxa = function(m, x0, x1){ for (j = 0; j <= 60; j++){ zx = x0 + (x1 - x0) * j / 60; zy = fa + m * (zx - a); LG.push([fX(zx), fY(zy)]); } }; for (j = -60; j <= 60; j++){ zx = a + (w[1] - w[0]) * j / 90; zy = d.f(zx); if (isFinite(zy) && (d.m == null || zx > 0)) LG.push([fX(zx), fY(zy)]); }
        if (!on || t >= 9) lxa(ta, w[0], w[1]); if (!nul) lxa(s, w[0], w[1]); for (j = 0; j <= 20; j++){ LG.push([D.lerp(xa, xb, j / 20), ya], [xb, D.lerp(ya, yb, j / 20)], [xH + wH * (j / 20 - 0.5), yH]); } if (!on) LL = LG.slice(); for (j = 0; j <= 50; j++) LG.push([D.lerp(Lx, RX, j / 50), fY(D.clamp(0, w[2], w[3]))], [fX(D.clamp(0, w[0], w[1])), D.lerp(190, BY, j / 50)]);
        PA = place("A", xa, ya, LG.concat([[xb, yb]]), cad); var lx = PA[0], ly = PA[1]; drt = sg > 0 ? xb + 11 + wV < W - 12 : xb - 11 - wV < 12 || Math.abs(xb - 11 - wV / 2 - fX(D.clamp(0, w[0], w[1]))) < wV / 2 + 26 && xb > fX(0) + 4; if (drt && sg < 0 && xb + 11 + wV > xa + lx - 12 && xb - 11 - wV > 12) drt = false; if (drt && sg > 0 && Math.abs(xb + 11 + wV / 2 - xa - lx) < wV / 2 + 10 && Math.abs((ya + yb) / 2 - ya - ly) < 20) drt = false; xV = xb + (drt ? 11 : -11); yV = D.lerp(ya, yb, sg < 0 ? 0.34 : 0.5); if (Math.abs(yb - ya) > 24 && tvu) for (j = 0; j <= 10; j++) LG.push([xV + (drt ? wV : -wV) * j / 10, yV - 5], [xV + (drt ? wV : -wV) * j / 10, yV + 5]); LG.push([xa, ya], [xa + lx, ya + ly]); PB = place("B", xb, yb, LG, cad); oc.push([xa + lx, ya + ly, 18, 20]); if (!nul) oc.push([xH, yH, wH, 20], [xb + PB[0], yb + PB[1], 18, 20], [xV + (drt ? wV : -wV) / 2, D.clamp(yV, 200, BY - 12), wV, 20], [xb, yb, 18, 18]); if (!nul && Math.abs(yb - ya) > 3) oc.push([(xa + xb) / 2, ya, Math.abs(xb - xa), 4], [xb, (ya + yb) / 2, 4, Math.abs(yb - ya)]); oc.push([xa, ya, 18, 18]); })();
      A = G.A = M.axes(ctx, {L:Lx, R:RX, T:190, B:BY, x0:w[0], x1:w[1], y0:w[2], y1:w[3], quad:true, xt:libre(grad(w[0], w[1], mob ? 5 : 6)), yt:libre(grad(w[2], w[3], 8), 1), nx:"*x*", ny:"*y*"}), XA = A.X(a), YA = A.Y(fa), XB = A.X(b), YB = A.Y(fb);
      var qc = 1, x0 = d.m != null ? Math.max(w[0], d.m === 0 ? 0 : 0.02) : w[0], aS = on ? D.u(t, 1.9, 2.4) : 1, aH = on ? D.u(t, 2.3, 2.8) : 1, aV = on ? D.u(t, 2.8, 3.3) : 1, aT = on ? D.u(t, 9, 9.8) : 1, aB = on ? D.u(t, 1.6, 1.9) : 1, lg = Math.hypot(XB - XA, YB - YA), droite = function(m, col, lw, o, dash){ if (o <= 0.01) return; ctx.save(); ctx.globalAlpha *= o; M.courbe(ctx, function(x){ return fa + m * (x - a); }, A, w[0], w[1], col, lw, dash, 12); ctx.restore(); };
      if (d.m === 0.2 && w[0] < 0) M.courbe(ctx, d.f, A, w[0], -0.02, "EN", 3); M.courbe(ctx, d.f, A, x0, D.lerp(x0, w[1], qc), "EN", 3, null, d.m === 0 ? 400 : 160);
      if (on && t < 1.9){ var bal = 2 - 1.25 * Math.cos(demo.t * 2.1); droite(bal, "GR", 2.2, 1 - D.u(t, 1.6, 1.9), [7, 6]); ctx.save(); ctx.globalAlpha *= 1 - D.u(t, 1.6, 1.9); M.T(ctx, "pente ?", A.X(1) + 46, A.Y(1) + 20, {s:19, st:"i", c:"GR"}); ctx.restore(); }
      droite(ta, "RO", 2.6, aT); if (!nul) droite(s, "BL", 2.6, aS * (1 - lim2));
      /* le triangle : h à l'horizontale, f(a + h) − f(a) à la verticale */
      if (!nul){ ctx.save(); ctx.globalAlpha *= aB; M.zone(ctx, function(x){ x.moveTo(XA, YA); x.lineTo(XB, YA); x.lineTo(XB, YB); x.closePath(); }, "BL", 0.09 * Math.min(1, aV + 0.01)); ctx.restore();
        if (aH > 0.01){ M.line(ctx, [[XA, YA], [D.lerp(XA, XB, aH), YA]], "OR", 3.4); if (aH > 0.6) M.T(ctx, tH, xH, yH, {s:18, c:"OR", a:"center"}); }
        if (aV > 0.01){ M.line(ctx, [[XB, YA], [XB, D.clamp(D.lerp(YA, YB, aV), A.T - 6, A.B + 6)]], "VE", 3.4); if (aV > 0.6 && Math.abs(YB - YA) > 24 && tvu) if (Math.abs(xV + (drt ? wV : -wV) / 2 - XA - PA[0]) > wV / 2 + 9 || Math.abs(yV - YA - PA[1]) > 18) M.T(ctx, tV, xV, D.clamp(yV, A.T + 10, A.B - 12), {s:18, c:"VE", a:drt ? "left" : "right", fond:drt === (sg > 0) ? 0 : 1}); } }
      /* les points */
      G.h = []; var aA = 1, vu = function(y){ return y > A.T - 8 && y < A.B + 8; };
      if (!nul && aB > 0.01 && vu(YB)){ ctx.save(); ctx.globalAlpha *= aB; if (on) M.pt(ctx, XB, YB, "BL", 7); else { M.poi(ctx, XB, YB, "BL", 8.5, T0); G.h.push(["B", XB, YB]); } ctx.globalAlpha *= D.u(lg, 26, 44); if (ctx.globalAlpha > 0.02) M.T(ctx, "*B*", XB + PB[0], YB + PB[1], {s:20, c:"BL", a:"center"}); ctx.restore(); }
      if (aA > 0.01 && vu(YA)){ ctx.save(); ctx.globalAlpha *= aA; if (on || lg < 15) M.pt(ctx, XA, YA, "EN", 7); else M.poi(ctx, XA, YA, "EN", 8); if (!on) G.h.push(["A", XA, YA]); M.T(ctx, "*A*", XA + PA[0], YA + PA[1], {s:20, a:"center"}); ctx.restore(); }
      if (Z > 1.5){ ctx.save(); ctx.globalAlpha *= D.u(zk, 0.3, 0.9); M.T(ctx, "zoom × 10", ta < 0 ? A.L + 12 : A.R, A.B - 34, {s:16, st:"i", c:"GR", a:ta < 0 ? "left" : "right"}); ctx.restore(); }
      var lg2 = [["*h* : écart de *A* à *B*", "OR"], ["*f*(*a* + *h*) − *f*(*a*)", "VE"], ["sécante (*AB*)", "BL"], ["tangente", "RO"]]; if (mob){ M.leg(ctx, W, H - 45, lg2.slice(0, 2), 15); M.leg(ctx, W, H - 22, lg2.slice(2), 15); } else { lg2[0][0] = "*h* : écart"; M.leg(ctx, W, H - 26, lg2, 15.5); } V.end();
      /* ---- cases et note : rien avant la réponse de la démo ---- */
      var su = on && t < 9, e0 = on && t < 1.6, ec = r3(s) - r3(ta); ro.set(0, e0 ? "?" : D.nz(h, 2)); ro.set(1, e0 ? "?" : nul ? "0/0" : (te === " ≈ " ? "≈ " : "") + tx); ro.set(2, su ? "?" : (tg === " ≈ " ? "≈ " : "") + tt); ro.set(3, su || nul ? (nul ? "aucune sécante" : "?") : (te === " = " && tg === " = " ? "" : "≈ ") + Z3(ec));
      var or = fa - ta * a, eqt = "y" + egal([[ta, 3], [or, 3]]) + (Math.abs(r3(ta)) < 1e-9 ? "" : r3(ta) === 1 ? "x" : r3(ta) === -1 ? "−x" : tt + "x") + (Math.abs(r3(or)) < 1e-9 ? (Math.abs(r3(ta)) < 1e-9 ? "0" : "") : Math.abs(r3(ta)) < 1e-9 ? Z3(or) : (or < 0 ? " − " : " + ") + Z3(Math.abs(or)));
      nt(e0 ? "Une courbe n'a pas la même pente partout : que vaut-elle au point A ?" : nul ? "Pour h = 0, le quotient serait 0/0 : on ne remplace pas h par 0, on cherche la limite. Ici elle vaut f′(" + an + ")" + tg + tt + "." : "Pente de la sécante : (f(" + D.nz(b, 2) + ") − f(" + an + "))/" + (h < 0 ? "(" + D.nz(h, 2) + ")" : D.nz(h, 2)) + te + tx + "." + (su ? "" : " Tangente en A : " + eqt + "."), nul ? "warn" : ""); }
    k.draw(function(){ if (!demo.on) lire(); wake = 2.5; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); return; }
      if (go){ go.t += dt; var u = D.ease(D.u(go.t, 0, 0.9)), g = go.a < 0 ? -1 : 1; hs.set(borne(g * Math.exp(D.lerp(Math.log(Math.abs(go.a)), Math.log(Math.abs(go.b)), u)))); if (go.t >= 0.9) go = null; lire(); }
      if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c05-secante> */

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
/* <v8 m5-c05-vitesse> */
(function(){
var D = SFA.LX8;
/* refonte du 02/01/2027, style « labo épuré » : une bille tombe dans un tube vidé de son air ; deux portes lumineuses donnent une vitesse moyenne, on les rapproche, la sécante devient la tangente */
var H = 612, SM = 62, GG = 9.8;
SFA.sim({
  id:"m5-c05-vitesse", ch:"c05", tag:"Animation",
  titre:"Vitesse moyenne, vitesse instantanée",
  resume:"Une bille tombe : s(t) = 4,9·t². Rapproche deux portes de mesure : la vitesse moyenne devient la vitesse à un instant précis.",
  but:"Glisse la porte bleue pour choisir l'instant t₀, puis rapproche la porte orange (ou les deux points du graphe). Regarde la vitesse moyenne et la droite orange.",
  aRetenir:"Vitesse moyenne = Δs/Δt = pente de la sécante. Vitesse instantanée = s′(t₀) = limite de la vitesse moyenne quand Δt tend vers 0 : pente de la tangente à la courbe s(t). Ici s′(t) = 9,8·t (en m/s), sans frottements.",
  piege:"La vitesse moyenne entre 0 et t₀ (s(t₀)/t₀ = 4,9·t₀) vaut la moitié de la vitesse instantanée à t₀, car la bille part de 0 et sa vitesse augmente régulièrement.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.4, T0 = 0, G = {}, drag = null, tb = 0, t0 = 2, dt = 1;
    var s0 = k.slider("Instant t₀", 0.5, 3, 0.1, 2, "s", stop), sd = k.slider("Écart de temps Δt", 0.001, 1.5, 0.001, 1, "s", stop);
    k.button("Δt ÷ 10", function(){ stop(); sd.set(Math.max(0.001, Math.round(sd.value * 100) / 1000)); dt = +sd.value; }, true); k.button("● Relâcher la bille", function(){ stop(); tb = 0; });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Vitesse moyenne", "Vitesse à t₀", "Écart", "Moyenne de 0 à t₀"]), nt = D.note(k);
    function f(t){ return 4.9 * t * t; } function stop(){ if (demo.on) tb = 0; demo.stop(); lire(); } function lire(){ t0 = +s0.value; dt = Math.min(+sd.value, Math.round((3.5 - t0) * 1000) / 1000); if (dt < +sd.value - 1e-9) sd.set(dt); }
    function drive(t){ t0 = 2; var u = t < 11.2 ? 0 : t < 17 ? D.ease(D.u(t, 11.2, 13.6)) : 1 + 2 * D.ease(D.u(t, 17.2, 18.8)); dt = Math.pow(10, -u); s0.set(2); sd.set(dt); tb = t < 3.9 ? t - 0.3 : t < 11 ? t - 4.1 : (t - 11.4) % 4.6; }
    var TI = [[0, "Quelle vitesse, pile à 2 s ?"],
      [3.9, "On chronomètre entre deux portes"],
      [7.2, [["En moyenne : "], ["24,5 m/s", D.OTX]], "24,5 m parcourus en 1 s"],
      [11, "On rapproche les deux portes"],
      [13.8, [["Sur 0,1 s : "], ["20,09 m/s", D.OTX]], ["la droite orange se rapproche de la tangente", "la droite orange a tourné"]],
      [17, "On les rapproche encore"],
      [19, [["Pile à 2 s : "], ["19,6 m/s", D.GREEN]], ["c'est la pente de la tangente : s′(2) = 9,8 × 2", "pente de la tangente : s′(2) = 19,6"]]];
    /* ---- gestes ---- */
    function pose(q, t){ if (q === "0"){ s0.set(D.clamp(Math.round(t * 10) / 10, 0.5, 3)); } else sd.set(D.clamp(Math.round((t - t0) * 100) / 100, 0.001, 1.5)); lire(); }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, Z = G.Z, best = null, bd = 30; if (!A) return;
      if (p.x < Z.x1){ var y1 = Z.Y(f(t0)), y2 = Z.Y(f(t0 + dt)); if (y2 - y1 < 26 ? p.y < y1 + 2 : Math.abs(p.y - y1) < Math.abs(p.y - y2)) best = Math.abs(p.y - y1) < 34 ? "t0" : null; else best = Math.abs(p.y - y2) < 40 ? "t1" : null; }
      else { [["g1", t0 + dt], ["g0", t0]].forEach(function(z){ var d = Math.hypot(p.x - A.X(z[1]), p.y - A.Y(f(z[1]))); if (d < bd - 0.5){ bd = d; best = z[0]; } }); }
      if (type === "move"){ c.cv.style.cursor = best ? (best[0] === "t" ? "ns-resize" : "grab") : "default"; return; }
      if (type === "down" && best){ stop(); drag = best; } if (type === "drag" && drag) pose(drag[1], drag[0] === "t" ? Math.sqrt(Math.max(0, Z.iY(p.y)) / 4.9) : A.ix(p.x)); if (type === "up") drag = null; });
    /* ---- le tube de chute ---- */
    function tube(ctx, Z, dk){ var x = Z.cx, r = Z.r, t = Z.T, b = Z.B; D.raw(ctx, function(){
        D.rr(ctx, x - r - 9, t - 30, 2 * r + 18, b - t + 64, 9); ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(20,40,70,.22)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; ctx.fillStyle = D.lin(ctx, x - r - 9, 0, x + r + 9, 0, dk ? [[0, "#4c6184"], [0.2, "#7d93b6"], [0.8, "#3d5072"], [1, "#2a3a57"]] : [[0, "#c2ccd9"], [0.2, "#f4f7fa"], [0.8, "#c9d2de"], [1, "#a3afc0"]]); ctx.fill(); ctx.restore();
        ctx.fillStyle = D.lin(ctx, x - r, 0, x + r, 0, dk ? [[0, "#0f1a2e"], [0.3, "#1b2c49"], [1, "#0d1728"]] : [[0, "#dbe7f2"], [0.25, "#f8fbfe"], [0.7, "#e6eff7"], [1, "#c6d5e4"]]); ctx.fillRect(x - r, t - 12, 2 * r, b - t + 38);
        /* électroaimant en haut, bac d'arrivée en bas */
        ctx.fillStyle = D.lin(ctx, x - r, 0, x + r, 0, [[0, "#5b6f90"], [0.35, "#8fa2c0"], [1, "#31425e"]]); ctx.fillRect(x - r + 4, t - 26, 2 * r - 8, 12); ctx.fillStyle = "#c8742a"; ctx.fillRect(x - 6, t - 15, 12, 5);
        D.rr(ctx, x - r + 1, b + 9, 2 * r - 2, 17, 4); ctx.fillStyle = D.lin(ctx, 0, b + 9, 0, b + 26, dk ? [[0, "#8296b8"], [1, "#4d6285"]] : [[0, "#ffffff"], [1, "#a9b7c9"]]); ctx.fill(); [14.5, 20].forEach(function(z){ D.line(ctx, [[x - r + 4, b + z], [x + r - 4, b + z]], dk ? "rgba(20,35,60,.45)" : "rgba(70,95,130,.30)", 1.2); }); }); }
    function porte(ctx, Z, y, col, al, dk, act){ ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ var cc = D.nt(ctx, col); D.line(ctx, [[Z.cx - Z.r, y], [Z.cx + Z.r, y]], D.rgba(col, act ? 0.55 : 0.22), act ? 9 : 6); D.line(ctx, [[Z.cx - Z.r, y], [Z.cx + Z.r, y]], cc, 2); [-1, 1].forEach(function(g){ var x = Z.cx + g * (Z.r + 8); ctx.save(); ctx.shadowColor = "rgba(10,25,50,.3)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; D.rr(ctx, x - 8, y - 8, 16, 16, 4); ctx.fillStyle = D.lin(ctx, 0, y - 8, 0, y + 8, [[0, D.shade(col, 0.25)], [1, D.shade(col, -0.22)]]); ctx.fill(); ctx.restore(); D.disc(ctx, x, y, 2.6, act ? "#ffffff" : "rgba(255,255,255,.65)"); }); }); ctx.restore(); }
    function bille(ctx, x, y, r, al){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.25, [[0, "#fff3d6"], [0.35, "#f6b64a"], [1, "#a85c0c"]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); }); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), y0 = f(t0), y1 = f(t0 + dt), ds = y1 - y0, vm = 4.9 * (2 * t0 + dt), vi = GG * t0, dec = 3, nd = function(v){ return D.nz(v, 3); }, tau = D.clamp(tb, 0, 3.5), i;
      var bouge = on && ((t >= 11 && t < 13.8) || (t >= 17 && t < 19)), p2 = on ? D.u(t, 3.9, 4.3) : 1, mes = !on || t >= 7.2, fin = !on || t >= 19, AP = function(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-7 ? " = " : " ≈ "; };
      if (on) D.head(ctx, W, h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, dt < 0.0105 ? [["À " + nd(t0) + " s : "], [D.nz(vi, 2) + " m/s", D.GREEN]] : [["En moyenne : "], [D.nz(vm, 3) + " m/s", D.OTX]], dt < 0.0105 ? ["la moyenne sur " + nd(dt) + " s est presque la pente de la tangente", "moyenne sur " + nd(dt) + " s : " + D.nz(vm, 3) + " m/s"] : ["entre " + nd(t0) + " s et " + nd(t0 + dt) + " s ; à " + nd(t0) + " s pile : " + D.nz(vi, 2) + " m/s", "pile à " + nd(t0) + " s : " + D.nz(vi, 2) + " m/s"]);
      /* ---- à gauche : le tube ---- */
      var TW = mob ? 140 : 186, Z = G.Z = {x1:10 + TW, cx:10 + (mob ? 58 : 74), r:mob ? 16 : 21, T:142, B:H - 72}; Z.Y = function(s){ return Z.T + s / SM * (Z.B - Z.T); }; Z.iY = function(p){ return (p - Z.T) / (Z.B - Z.T) * SM; }; D.card(ctx, 10, 94, TW, H - 106); tube(ctx, Z, dk);
      for (i = 0; i <= 60; i += 5){ var yy = Z.Y(i), xl = Z.cx - Z.r - 10; D.line(ctx, [[xl - (i % 10 ? 4 : 8), yy], [xl, yy]], D.MUT, 1.3); if (i % 20 === 0) D.T(ctx, "" + i, xl - 10, yy, {s:13.5, w:700, c:D.MUT, a:"right"}); } D.T(ctx, "m", Z.cx - Z.r - 20, Z.Y(0) - 20, {s:13.5, w:700, c:D.MUT, a:"right"});
      D.T(ctx, mob ? "tube sans air" : "tube vidé de son air", 10 + TW / 2, H - 21, {s:13.5, w:600, c:D.MUT});
      /* passages tous les 0,5 s, portes, bille */
      for (i = 1; i < 7; i++) if (tau >= i * 0.5) bille(ctx, Z.cx, Z.Y(f(i * 0.5)), mob ? 8 : 10, 0.22); var ya = Z.Y(y0), yb = Z.Y(y1), act0 = Math.abs(tau - t0) < 0.09, act1 = Math.abs(tau - t0 - dt) < 0.09; porte(ctx, Z, ya, D.BLUE, 1, dk, act0); porte(ctx, Z, yb, D.ORANGE, p2, dk, act1); var tbY = Z.Y(f(tau)); bille(ctx, Z.cx, tb < 3.5 ? tbY : Z.B - 1, mob ? 11 : 13, 1);
      var pr = yb - ya < 26, xr = Z.cx + Z.r + 20; D.T(ctx, nd(t0) + " s", xr, ya - (pr ? 9 : 0), {s:mob ? 15 : 16.5, w:800, c:D.BLUE, a:"left"}); if (p2 > 0){ ctx.save(); ctx.globalAlpha *= p2; D.T(ctx, pr ? "+" + (dt < 0.0095 && mob ? D.nz(dt * 1000, 1) + " ms" : nd(dt) + " s") : nd(Math.round((t0 + dt) * 1000) / 1000) + " s", xr, yb + (pr ? 11 : 0), {s:pr && mob ? 14 : mob ? 15 : 16.5, w:800, c:D.OTX, a:"left"}); if (yb - ya > 62){ var xb = mob ? xr + 15 : xr + 20; D.arrow(ctx, xb, (ya + yb) / 2 - 12, xb, ya + 13, D.MUT, 1.8, 8); D.arrow(ctx, xb, (ya + yb) / 2 + 12, xb, yb - 13, D.MUT, 1.8, 8); D.T(ctx, mes ? D.nz(ds, 1) + " m" : "?", mob ? xr + 15 : xr + 20, (ya + yb) / 2, {s:mob ? 14 : 16, w:800}); } ctx.restore(); }
      if (!on && !drag){ D.appel(ctx, Z.cx + Z.r + 8, yb, 10, D.ORANGE, T0); }
      /* ---- à droite, en haut : le calcul ---- */
      var X0 = 18 + TW, CW = W - 10 - X0, CH = 172; D.card(ctx, X0, 94, CW, CH); var xg = X0 + 14, chr = on && !mes, run = chr ? (t < 4.1 ? null : tau < t0 ? null : Math.min(tau - t0, dt)) : dt, fs = mob ? 16 : 19;
      D.T(ctx, "vitesse moyenne", xg, 113, {s:mob ? 14.5 : 16, w:800, c:D.OTX, a:"left"}); var ne = {f:[[[mes ? (dt < 0.0095 && !mob ? D.nz(ds, 6) : dt < 0.0995 ? D.nz(ds, 4) : D.nz(ds, 3)) + " m" : "? m", D.INK]], [[run === null ? "? s" : (chr ? D.fx(run, 2) : nd(dt)) + " s", D.INK]]]}; D.eq(ctx, [ne, mes && !bouge ? AP(vm, dec) : " = ", [mes && !bouge ? D.nz(vm, dec) + " m/s" : "?", D.OTX]], xg - 2, 149, {s:fs, mx:CW - 22});
      D.line(ctx, [[xg, 190], [X0 + CW - 14, 190]], dk ? "#8a97aa" : "#c9d1dc", 1); D.T(ctx, "vitesse pile à " + nd(t0) + " s", xg, 210, {s:mob ? 14.5 : 16, w:800, c:D.GREEN, a:"left"}); D.T(ctx, fin ? D.nz(vi, 2) + " m/s" : "?", xg, 241, {s:mob ? 23 : 27, w:800, c:D.GREEN, a:"left"});
      /* ---- à droite, en bas : la courbe, la sécante, la tangente ---- */
      var yc = 94 + CH + 8; D.card(ctx, X0, yc, CW, H - 12 - yc); var A = G.A = D.plot(ctx, {L:X0 + 34, R:X0 + CW - 14, T:yc + 38, B:H - 62, x0:0, x1:3.6, y0:0, y1:62, xt:[0, 1, 2, 3].map(function(v){ return [v, null]; }), yt:[0, 20, 40, 60].map(function(v){ return [v, null]; })}); [0, 1, 2, 3].forEach(function(v){ D.T(ctx, "" + v, A.X(v), A.B + 12, {s:13.5, w:600, c:D.MUT}); }); [0, 20, 40, 60].forEach(function(v){ D.T(ctx, "" + v, A.L - 7, A.Y(v), {s:13.5, w:600, c:D.MUT, a:"right"}); });
      D.T(ctx, mob ? "distance s (m)" : "distance parcourue s (m)", X0 + 12, yc + 17, {s:13.5, w:700, c:D.MUT, a:"left"}); D.T(ctx, "temps t (s)", A.R + 4, A.B + 30, {s:13.5, w:700, c:D.MUT, a:"right"});
      function arc(a, b, col, w){ var P = []; for (var j = 0; j <= 80; j++){ var z = a + (b - a) * j / 80; P.push([A.X(z), A.Y(f(z))]); } D.line(ctx, P, col, w); } D.raw(ctx, function(){ arc(0, 3.5, dk ? "#3d5478" : "#cdd6e2", 2.6); }); arc(0, on && t >= 3.9 || !on ? 3.5 : Math.max(0.001, tau), D.INK, 3.2);
      function droite(m, col, w, dash, al){ if (al <= 0) return; ctx.save(); ctx.globalAlpha *= al; ctx.beginPath(); ctx.rect(A.L, A.T - 4, A.R - A.L, A.B - A.T + 4); ctx.clip(); D.line(ctx, [[A.X(0), A.Y(y0 - m * t0)], [A.X(3.6), A.Y(y0 + m * (3.6 - t0))]], col, w, dash); ctx.restore(); }
      var as = on ? D.u(t, 7.2, 7.7) : 1; if (as > 0 && A.X(t0 + dt) - A.X(t0) > 18){ ctx.save(); ctx.globalAlpha *= as; D.line(ctx, [[A.X(t0), A.Y(y0)], [A.X(t0 + dt), A.Y(y0)], [A.X(t0 + dt), A.Y(y1)]], D.OTX, 1.5, [4, 4]); ctx.restore(); } droite(vi, D.GREEN, 3, null, on ? D.u(t, 19, 19.5) : 1); droite(vm, D.ORANGE, dt < 0.02 ? 2.4 : 3, dt < 0.02 && fin ? [7, 7] : null, as);
      var ax = A.X(t0), ay = A.Y(y0), bx = A.X(t0 + dt), by = A.Y(y1); if (on && t < 7.2) D.line(ctx, [[ax, ay], [ax, A.B]], D.BLUE, 1.5, [4, 4]); if (p2 > 0){ ctx.save(); ctx.globalAlpha *= p2; if (!on && !drag) D.appel(ctx, bx, by, 8, D.ORANGE, T0); D.dot(ctx, bx, by, D.ORANGE, 6.5); ctx.restore(); } D.dot(ctx, ax, ay, D.BLUE, 6.5); if (tb >= 0 && tb < 3.5) bille(ctx, A.X(tau), A.Y(f(tau)), 6, 1);
      if (fin){ var vx = A.L + 10; D.T(ctx, "tangente", vx, A.T + 10, {s:14.5, w:800, c:D.GREEN, a:"left"}); D.T(ctx, "sécante", vx, A.T + 30, {s:14.5, w:800, c:D.OTX, a:"left"}); } else if (as > 0){ ctx.save(); ctx.globalAlpha *= as; D.T(ctx, "sécante", A.L + 10, A.T + 10, {s:14.5, w:800, c:D.OTX, a:"left"}); ctx.restore(); }
      V.end();
      ro.set(0, mes && !bouge ? (AP(vm, 3) === " ≈ " ? "≈ " : "") + D.nz(vm, 3) + " m/s" : "?"); ro.set(1, fin ? D.nz(vi, 2) + " m/s" : "?"); ro.set(2, fin ? (AP(vm - vi, 3) === " ≈ " ? "≈ " : "") + D.nz(vm - vi, 3) + " m/s" : "?"); ro.set(3, fin ? D.nz(4.9 * t0, 2) + " m/s" : "?");
      nt(!mes ? "La bille tombe sans frottements : s(t) = 4,9 t². Les ombres marquent sa place toutes les 0,5 s." : !fin ? "Vitesse moyenne = distance parcourue ÷ durée : c'est la pente de la droite orange (la sécante)." : "Moyenne sur " + nd(dt) + " s : " + D.nz(vm, 3) + " m/s. Elle dépasse la vitesse à t₀ de 4,9 × Δt : quand Δt tend vers 0, il reste 9,8 × t₀ = " + D.nz(vi, 2) + " m/s.", fin ? "ok" : ""); }
    k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var d = tick(); T0 += d; if (demo.on){ demo.t += d; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { tb += d; if (tb > 4.6) tb = -0.4; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c05-vitesse> */
})();
