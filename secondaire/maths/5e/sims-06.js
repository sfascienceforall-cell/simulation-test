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
/*@@H:m5-c06-cloture*/
function clPosts(c, S, x1, y1, x2, y2, n, col){
  var d = Math.hypot(x2 - x1, y2 - y1), m = Math.max(1, Math.round(d / 14));
  S.draw.line(c, x1, y1, x2, y2, col, 2.4);
  for (var i = 0; i <= m; i++){ var t = i / m; S.draw.dot(c, x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 2.6, "#7a5230"); }
}
/*@@E:m5-c06-cloture*/
/*@@H:m5-c06-boite*/
function bxProj(c, cx, cy, sc, yaw, pit, dist){
  /* z vers le haut ; perspective légère ; renvoie une fonction p([x,y,z]) -> [sx, sy, profondeur] */
  var cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
  return function(p){
    var x1 = p[0] * cyw - p[1] * syw, y1 = p[0] * syw + p[1] * cyw, y2 = y1 * cp - p[2] * sp, z2 = y1 * sp + p[2] * cp, f = 1 / (1 + y2 / dist);
    return [cx + x1 * sc * f, cy - z2 * sc * f, y2];
  };
}
function bxPoly(c, S, pts, fill, stroke){
  var ctx = c.ctx; ctx.save(); ctx.beginPath(); pts.forEach(function(p, i){ i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill(); ctx.lineJoin = "round"; ctx.lineWidth = 1.5; ctx.strokeStyle = stroke; ctx.stroke(); ctx.restore();
}
/*@@E:m5-c06-boite*/
function line(c, ax, x0, y0, m, col, dash, w){ SFA.draw.line(c, ax.X(ax.x0), ax.Y(y0 + m * (ax.x0 - x0)), ax.X(ax.x1), ax.Y(y0 + m * (ax.x1 - x0)), col, w || 2, dash); }
function clipped(c, ax, fn){ var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip(); fn(); ctx.restore(); }
function rect(c, x, y, w, h, fill, stroke){ var ctx = c.ctx; if (fill){ ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h); } }

/* 1. Boîte sans couvercle */
/* <v8 m5-c06-boite> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » qu'on tourne au doigt : une feuille de carton sur l'établi, quatre coins coupés, les bords se relèvent, la boîte se remplit ; le volume se lit sur la courbe */
var Q = D.Q, H = 620, OR = "#c2570c", BL = "#1a5fa8", VE = "#0f7a5c", RO = "#c8372d", nz = function(v, d){ return D.nz(v, d == null ? 1 : d); };
SFA.sim({
  id:"m5-c06-boite", ch:"c06", tag:"Classique",
  titre:"La boîte au plus grand volume",
  resume:"Découpe un carré à chaque coin d'une feuille et plie : quelle découpe donne la plus grande boîte ?",
  but:"Glisse la poignée orange (ou le point de la courbe) pour changer le côté x des carrés découpés, et cherche le volume le plus grand. Plie et déplie la feuille pour voir d'où viennent la hauteur et la base. Glisse la maquette pour la tourner.",
  aRetenir:"V(x) = x(a − 2x)² pour 0 < x < a/2. V′(x) = (a − 2x)(a − 6x) s'annule en x = a/6 (l'autre racine a/2 est une borne). V′ > 0 avant, < 0 après : maximum en x = a/6, de valeur 2a³/27.",
  piege:"Le domaine compte : x ne peut pas dépasser a/2. Et V′ = 0 ne suffit pas : on vérifie le changement de signe (ou on compare les valeurs aux bornes, où V = 0).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.4, T0 = 0, G = {}, mem = {}, drag = null, vu = false, orb = Q.orbite(c), X = 4, pl = 1.5, but = 1.5;
    var as = k.slider("Côté a de la feuille", 10, 40, 2, 24, "cm", stop), xs = k.slider("Côté x des carrés découpés", 0, 20, 0.1, 4, "cm", stop);
    k.button("Plier / déplier la feuille", function(){ var p = but > 0.75; stop(); but = p ? 0 : 1.5; }, true);
    k.button("Aller au maximum", function(){ stop(); xs.set(Math.round(+as.value / 6 * 10) / 10); lire(); });
    var demo = D.demo(k, function(){ as.set(24); orb.remet(); drive(0); }), ro = k.readouts(["Base (a − 2x)", "Volume V(x)", "V′(x)", "Volume maximal"]), nt = D.note(k);
    function lire(){ X = Math.min(+xs.value, +as.value / 2); }
    function stop(){ if (demo.on) but = pl > 0.7 ? 1.5 : 0; demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ; pl = pliage de 0 à 1, puis remplissage de 1 à 1,5 ---- */
    function drive(t){ X = va(t, [[0, 3], [1.4, 6.5], [1.6, 6.5], [2.9, 2], [8.9, 2], [12.4, 8], [15.6, 8], [17.8, 4], [25.2, 4], [26.4, 3]]); pl = but = t < 24.2 ? D.u(t, 3.2, 4.7) + 0.5 * D.u(t, 4.8, 5.8) : 1.5 * (1 - D.u(t, 24.2, 25.4)); xs.set(Math.round(X * 10) / 10); }
    var QU = [["Quelle est la plus grande boîte ?"]], TI = [[0, QU], [3.1, "On coupe les coins, on plie"],
      [5.9, [["Coins de 2 cm : "], ["800 cm³", VE]], "large, mais basse"],
      [8.9, "On coupe plus grand"],
      [12.5, [["Coins de 8 cm : "], ["512 cm³", VE]], "haute, mais étroite"],
      [15.6, "Entre les deux ?"],
      [17.9, [["Maximum : "], ["1\u202f024 cm³", VE]], "avec des coins de 4 cm, le sixième du côté"],
      [24.2, QU]];
    /* ---- monde : la feuille fait toujours 2 unités de côté ; quadrillage du tapis : 2 cm ---- */
    var AR = 1.27, MA = 1.1, EP = 0.022;
    c.pointer(function(type, q){ var p = V.pt(q), Y = G.Y, A = G.A; if (!Y || !A) return; var hc = G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 30, hg = p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 20 && p.y < A.B + 24; if (!drag && orb.geste(type, p, hc || p.y > G.yc)) return;
      if (type === "move"){ c.cv.style.cursor = hc ? "pointer" : hg ? "ew-resize" : p.y < G.yc ? "grab" : "default"; return; } if (type === "down") drag = hc ? "c" : hg ? "g" : null;
      if (drag && (type === "drag" || type === "down" && drag === "g")){ var a = +as.value, w, x; if (drag === "g") x = A.ix(p.x); else { w = Y.inv(p.x, p.y, 0); x = a / 2 - (w[0] + w[1]) / 2 * a / 2; } if (demo.on) stop(); vu = true; xs.set(D.clamp(Math.round(x * 10) / 10, 0, a / 2)); lire(); } if (type === "up") drag = null; });
    /* plaque mince : P = quatre coins du dessous, n = normale vers le dessus (ou vers l'intérieur) ; seules les faces tournées vers l'élève sont peintes, ombrées selon leur direction */
    function plaque(x, Y, P, n, col){ var R = P.map(function(p){ return [p[0] + n[0] * EP, p[1] + n[1] * EP, p[2] + n[2] * EP]; }), F = [[R[0], R[1], R[2], R[3]], [P[3], P[2], P[1], P[0]]], i; for (i = 0; i < 4; i++) F.push([P[i], P[(i + 1) % 4], R[(i + 1) % 4], R[i]]);
      F.forEach(function(f, j){ var q = f.map(function(p){ return Y.I(p[0], p[1], p[2]); }), s = 0, m, u, v, N, l; for (m = 0; m < 4; m++) s += q[m][0] * q[(m + 1) % 4][1] - q[(m + 1) % 4][0] * q[m][1]; if (s >= -0.05) return; u = [f[1][0] - f[0][0], f[1][1] - f[0][1], f[1][2] - f[0][2]]; v = [f[3][0] - f[0][0], f[3][1] - f[0][1], f[3][2] - f[0][2]]; N = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; l = Math.hypot(N[0], N[1], N[2]) || 1; Y.poly(x, f, D.shade(col, (0.20 * Math.max(0, N[2]) - 0.10 * Math.abs(N[1]) - 0.26 * Math.abs(N[0])) / l + (j > 1 ? 0.16 : 0))); }); }
    /* établi, tapis de découpe, réglet et cutter */
    function etabli(x, Y, a){ var n = Y.n, i, j, g = 2 / a * 2, P, R, me = n ? ["#8fa0b6", "#68788f", "#56657b"] : ["#eef2f6", "#b9c4d0", "#98a5b4"]; Y.socle(x, -AR, AR, -AR, AR, {sol:"parquet", ep:0.15}); Y.boite(x, -MA, -MA, 0, 2 * MA, 2 * MA, 0.014, n ? ["#22405f", "#18304a", "#132840"] : ["#4b7196", "#375879", "#2d4a68"]);
      x.strokeStyle = n ? "rgba(190,215,245,.20)" : "rgba(255,255,255,.30)"; x.lineWidth = 1; x.beginPath(); for (i = -1; i <= 1.0001; i += g){ P = Y.I(i, -1, 0.014); R = Y.I(i, 1, 0.014); x.moveTo(P[0], P[1]); x.lineTo(R[0], R[1]); P = Y.I(-1, i, 0.014); R = Y.I(1, i, 0.014); x.moveTo(P[0], P[1]); x.lineTo(R[0], R[1]); } x.stroke();
      Y.boite(x, -1, 1.135, 0, 2, 0.1, 0.016, me); x.strokeStyle = n ? "#0f1b2e" : "#3c4a5c"; x.lineWidth = 1; x.beginPath(); for (j = 0; j <= a; j++){ P = Y.I(-1 + j * 2 / a, 1.135, 0.016); R = Y.I(-1 + j * 2 / a, 1.135 + (j % 10 ? j % 5 ? 0.03 : 0.045 : 0.065), 0.016); x.moveTo(P[0], P[1]); x.lineTo(R[0], R[1]); } x.stroke();
      Y.boite(x, 1.15, -0.42, 0, 0.075, 0.56, 0.05, n ? "#a8541c" : "#e8792b"); Y.boite(x, 1.168, -0.30, 0.05, 0.04, 0.16, 0.018, n ? "#3a4658" : "#4a5668"); Y.poly(x, [[1.168, 0.14, 0.026], [1.208, 0.14, 0.026], [1.208, 0.26, 0.026], [1.168, 0.30, 0.026]], n ? "#b9c6d8" : "#dfe6ee"); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), a = +as.value, xr = Math.round(X * 10) / 10, s = a - 2 * xr, vol = function(z){ return z * (a - 2 * z) * (a - 2 * z); }, v = vol(xr), xo = a / 6, vm = 2 * a * a * a / 27, top = Math.abs(xr - xo) < 0.05 + 1e-9, tv = (top ? D.sg(vm, 1) === " ≈ " ? "≈ " : "" : "") + nz(top ? vm : v) + " cm³", dv = (a - 2 * xr) * (a - 6 * xr), lim = !on && +xs.value > a / 2;
      var fo = D.ease(Math.min(pl, 1)), re = D.ease((pl - 1) * 2), vide = v < 1e-9, bouge = on && (t < 5.8 || t > 8.9 && t < 12.4 || t > 15.6 && t < 17.8 || t > 24.2), su = on && t >= 17.8 && t < 24.2;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], h[1] === QU ? 1 : D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, vide ? [["Volume : "], ["0 cm³", RO]] : [[top ? "Maximum : " : "Volume : "], [tv, VE]], vide ? xr ? "x = a/2 : il ne reste plus de fond" : "x = 0 : pas de bords, donc pas de boîte" : top ? "x = a/6" + D.sg(xo, 2) + nz(xo, 2) + " cm" : xr < xo ? "coupe plus grand pour gagner du volume" : "coupe plus petit pour gagner du volume");
      var yc = G.yc = mob ? 352 : 420, SS = Math.min((W - 14) / 4.58, mob ? 86 : 117), L = []; [-1, 1].forEach(function(i){ [-1, 1].forEach(function(j){ L.push([i * 1.34, j * 1.34, 0], [i * 1.34, j * 1.34, -0.2]); }); }); var Y = G.Y = Q.cadre(SS, W / 2, 86 + (yc - 102) / 2, dk, orb, L, W, 82, yc - 8), I = Y.I, u = 2 / a, d = X * u, b = 1 - d, th = fo * Math.PI / 2, ct = Math.cos(th), st = Math.sin(th), K = dk ? "#a97c4b" : "#dcab6e", z0 = 0.016;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "e" + a + "/" + Math.round(Y.S * 10) + yc, function(x){ etabli(x, Y, a); });
        /* les quatre coins coupés restent sur le tapis */
        var ec = 0.035 * Math.min(1, fo * 3); if (d > 0.004) [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function(q){ var x0 = (q[0] < 0 ? -1 : b) + q[0] * ec, y0 = (q[1] < 0 ? -1 : b) + q[1] * ec, P = [[x0, y0, z0], [x0 + d, y0, z0], [x0 + d, y0 + d, z0], [x0, y0 + d, z0]]; Y.poly(ctx, P.map(function(p){ return [p[0] + 0.015, p[1] + 0.02, z0]; }), "#000814", 0.22); plaque(ctx, Y, P, [0, 0, 1], dk ? "#b5672f" : "#f0a35c"); D.line(ctx, P.concat([P[0]]).map(function(p){ return I(p[0], p[1], z0 + EP); }), dk ? "#ffb27a" : OR, 1.8); });
        /* ombre portée de la boîte */
        var hz = d * st; if (hz > 0.01 && b > 0.01){ ctx.save(); ctx.filter = "blur(" + (Y.S * 0.03).toFixed(1) + "px)"; Y.poly(ctx, [[-b, b, z0], [-b + hz * 0.25, b + hz * 0.42, z0], [b + hz * 0.42, b + hz * 0.42, z0], [b + hz * 0.42, -b + hz * 0.25, z0], [b, -b, z0]], "#000814", dk ? 0.5 : 0.30); ctx.restore(); }
        /* fond, puis les quatre bords autour de leur pli : ceux du fond, le contenu, ceux de devant */
        function bord(e){ var T = [-e[1], e[0]], p = function(w, z){ return [e[0] * (b + z * ct) + T[0] * w, e[1] * (b + z * ct) + T[1] * w, z0 + z * st]; }; if (b > 0.004 && d > 0.004) plaque(ctx, Y, [p(-b, 0), p(b, 0), p(b, d), p(-b, d)].reverse(), [-e[0] * st, -e[1] * st, ct], K); }
        if (b > 0.004) plaque(ctx, Y, [[-b, -b, z0], [b, -b, z0], [b, b, z0], [-b, b, z0]], [0, 0, 1], K);
        bord([-1, 0]); bord([0, -1]);
        if (re > 0 && b > 0.03 && d > 0.004){ var m = b - EP, z1 = z0 + EP + (d - EP) * re, j, P, R, pas = (Y.S * u > 4.2 ? 1 : 2) * u, n = Math.round(2 * b / pas); Y.poly(ctx, [[-m, -m, z1], [m, -m, z1], [m, m, z1], [-m, m, z1]], dk ? "#2f9a76" : "#4cb892"); ctx.strokeStyle = dk ? "rgba(6,32,24,.45)" : "rgba(8,84,60,.34)"; ctx.lineWidth = 1; ctx.beginPath(); for (j = 1; j * pas < 2 * b - 0.004; j++){ P = I(-b + j * pas, -m, z1); R = I(-b + j * pas, m, z1); ctx.moveTo(P[0], P[1]); ctx.lineTo(R[0], R[1]); P = I(-m, -b + j * pas, z1); R = I(m, -b + j * pas, z1); ctx.moveTo(P[0], P[1]); ctx.lineTo(R[0], R[1]); } ctx.stroke(); }
        bord([1, 0]); bord([0, 1]);
        if (fo < 0.02 && d > 0.004 && b > 0.004) D.line(ctx, [[-b, -b], [b, -b], [b, b], [-b, b], [-b, -b]].map(function(p){ return I(p[0], p[1], z0 + EP); }), dk ? "#f4dcbb" : "#8a5a26", 1.4, [5, 4]);
        /* poignée au coin de la découpe, devant */
        var p0 = G.h = I(b, b, z0); if (!on && !vu) D.appel(ctx, p0[0], p0[1], 11, OR, T0); D.disc(ctx, p0[0], p0[1], 9.5, "#ffffff"); ctx.strokeStyle = OR; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(p0[0], p0[1], 8.2, 0, 6.2832); ctx.stroke(); });
      /* étiquettes : hauteur à gauche, côté de la base à droite */
      var fs = mob ? 14 : 15.5, m1 = I(-b, b, z0 + d * st * 0.6), m2 = I(b, b - Math.min(2 * b, 1.1) * 0.55, z0 + d * st * 0.35); if (fo < 0.02) m1 = I(-1 + d * 0.5, b + d * 0.5, z0); Q.tag(ctx, mob ? 62 : 82, mob ? 108 : 118, [[(fo > 0.5 ? "hauteur " : "coin ") + nz(xr) + " cm", OR, fs]], m1[0], m1[1], W); if (fo > 0.5 || !on) Q.tag(ctx, W - (mob ? 58 : 84), yc - (mob ? 26 : 34), [["côté " + nz(s) + " cm", BL, fs]], m2[0], m2[1], W);
      /* carte : le calcul du volume, puis la courbe */
      var x0 = 14, w0 = W - 28, yr = yc + 24, cs = mob ? 16 : 19; Q.carte(ctx, x0, yc, w0, H - yc - 14); D.seg(ctx, [["V = ", D.INK], [nz(xr), OR], [" × ", D.INK], [nz(s), BL], [" × ", D.INK], [nz(s), BL], on && t < 5.9 || bouge ? [" = ?", D.MUT] : [D.sg(v, 1) + nz(v) + " cm³", VE]], W / 2, yr, cs, "center", 800);
      var ym = vm * 1.14, sy = D.nice(vm / 3.4), sx = D.nice(a / 2 / 7), yt = [], xt = [], j; for (j = 0; j <= ym; j += sy) yt.push([j, !j && X < a * 0.02 ? "" : D.fx(j, 0)]); for (j = 0; j <= a / 2 + 1e-9; j += sx) xt.push([j, D.nz(j, 1)]);
      var P = G.A = D.plot(ctx, {L:x0 + 52, R:x0 + w0 - 26, T:yc + 62, B:H - 52, x0:0, x1:a / 2, y0:0, y1:ym, xt:xt.map(function(z){ return [z[0], null]; }), yt:yt.map(function(z){ return [z[0], null]; })}); xt.forEach(function(z){ if (v < vm * 0.02 && Math.abs(z[0] - X) < a * 0.02 && !on) return; D.T(ctx, z[1], P.X(z[0]), P.B + 12, {s:13.5, w:600, c:D.MUT}); }); yt.forEach(function(z){ D.T(ctx, z[1], P.L - 8, P.Y(z[0]), {s:13.5, w:600, c:D.MUT, a:"right"}); }); D.T(ctx, "volume (cm³)", x0 + 12, yc + 47, {s:13.5, w:700, c:D.MUT, a:"left"}); D.T(ctx, "côté x des coins (cm)", P.R, P.B + 27, {s:13.5, w:700, c:D.MUT, a:"right"});
      function tr(z0, z1, col, w){ var M = [], n, z; for (n = 0; n <= 90; n++){ z = D.lerp(z0, z1, n / 90); M.push([P.X(z), P.Y(vol(z))]); } if (z1 > z0) D.line(ctx, M, col, w); }
      var px = P.X(X), py = P.Y(vol(X)), pz = on && (t < 5.8 || t > 24.2), ent = !on || su; if (ent) tr(0, a / 2, VE, 3.2); else if (t > 8.9 && t < 24.2) tr(2, t < 12.4 ? X : 8, VE, 3.2);
      if (ent){ var mx = P.X(xo), my = P.Y(vm), al = on ? D.u(t, 19.4, 20) : 1; ctx.save(); ctx.globalAlpha *= al; D.line(ctx, [[mx - 52, my], [mx + 52, my]], RO, 2.6); D.line(ctx, [[mx, my], [mx, P.B]], D.MUT, 1.5, [4, 4]); D.T(ctx, D.pick(ctx, ["tangente horizontale : V′(x) = 0", "V′(x) = 0"], 14, 800, W - 22 - mx - 60), mx + 60, my - 1, {s:14, w:800, c:RO, a:"left"}); ctx.restore(); }
      if (on && t > 5.8 && t < 24.2 && !su) [[2, 5.8, 800, 1], [8, 12.4, 512, 1]].forEach(function(z){ if (t > z[1]){ D.disc(ctx, P.X(z[0]), P.Y(z[2]), 4.5, VE); if (Math.abs(X - z[0]) > 1) D.T(ctx, D.fx(z[2], 0), P.X(z[0]) + 12, P.Y(z[2]) + 15, {s:14, w:800, c:VE, a:"left", halo:true}); } });
      if (pz) D.T(ctx, "?", (P.L + P.R) / 2, (P.T + P.B) / 2, {s:38, w:800, c:dk ? "#4a5d7c" : "#c3ccd8"}); else { D.line(ctx, [[px, P.B], [px, py]], OR, 1.8, [4, 4]); if (!on && !vu) D.appel(ctx, px, py, 9, VE, T0); D.dot(ctx, px, py, VE, 7.5); if (!bouge && !top) D.T(ctx, nz(v) + " cm³", px + (xr > a * 0.3 ? 12 : 14), py + (xr > a * 0.3 && py < P.B - 34 ? -14 : py > P.B - 18 ? -16 : 15), {s:15, w:800, c:VE, a:xr > a * 0.42 ? "right" : "left", halo:true}); }
      if (!SFA.studio) orb.conseil(ctx, 92, yc - 18, T0); V.end();
      var ca = on && t < 5.9 || bouge; ro.set(0, nz(s) + " cm"); ro.set(1, ca ? "?" : nz(v) + " cm³"); ro.set(2, ca ? "?" : nz(dv) + " cm²"); ro.set(3, on && !su ? "?" : (D.sg(vm, 1) === " ≈ " ? "≈ " : "") + nz(vm) + " cm³");
      nt(lim ? "x ne peut pas dépasser a/2 = " + nz(a / 2) + " cm : il ne resterait plus de fond." : on ? su ? "V(x) = x(24 − 2x)², donc V′(x) = (24 − 2x)(24 − 6x) : V′ s'annule en x = 4 en passant de + à −, c'est un maximum." : "Le côté x du carré coupé devient la hauteur de la boîte ; le fond mesure 24 − 2x de côté. Chaque carreau du dessus fait 1 cm." : "V′(x) = (a − 2x)(a − 6x)" + D.sg(dv, 1) + nz(dv) + " : " + (Math.abs(dv) < 1e-9 ? vide ? "x = a/2 est une borne du domaine, V y vaut 0." : "tangente horizontale, V′ passe de + à − : c'est le maximum." : dv > 0 ? "V est croissante en x." : "V est décroissante en x.") + " Maximum en x = a/6" + D.sg(xo, 2) + nz(xo, 2) + " cm.", lim ? "warn" : !on && top ? "ok" : ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (pl !== but) pl = but > pl ? Math.min(but, pl + dt / 1.1) : Math.max(but, pl - dt / 1.1); render(); }).play();
  }
});
})();
/* </v8 m5-c06-boite> */

/* 2. Tangente qui tourne */
var TG = {
  a:{n:"f(x) = x³ − 3x", f:function(x){ return x*x*x - 3*x; }, d:function(x){ return 3*x*x - 3; }, cr:[[-1, "max"], [1, "min"]], w:[-5, 5], wd:[-4, 12]},
  b:{n:"f(x) = x³ (piège)", f:function(x){ return x*x*x; }, d:function(x){ return 3*x*x; }, cr:[[0, "aucun"]], w:[-12, 12], wd:[-2, 16]},
  c:{n:"f(x) = x⁴ − 4x²", f:function(x){ return Math.pow(x, 4) - 4*x*x; }, d:function(x){ return 4*x*x*x - 8*x; }, cr:[[-Math.SQRT2, "min"], [0, "max"], [Math.SQRT2, "min"]], w:[-5, 6], wd:[-26, 26]}
};
/* <v8 m5-c06-tangente-tourne> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la tangente roule sur la courbe, le tableau de variations s'écrit juste dessous, colonne par colonne ; sommet, creux, et le piège de x³ */
var M = D.M, H = 620, R2 = Math.SQRT2, sg = function(v){ return (v > 0 ? "+" : "") + D.nz(v, 2); };
/* crit : [abscisse, 1 sommet | −1 creux | 0 ni l'un ni l'autre] ; M : demi-hauteur du graphe */
var TG = {
  a:{n:"f(x) = x³ − 3x", e:"*y* = *x*^{3} − 3*x*", p:"3*x*^{2} − 3", f:function(x){ return x * x * x - 3 * x; }, d:function(x){ return 3 * x * x - 3; }, cr:[[-1, 1], [1, -1]], M:4.4, g:2},
  b:{n:"f(x) = x³ (piège)", e:"*y* = *x*^{3}", p:"3*x*^{2}", f:function(x){ return x * x * x; }, d:function(x){ return 3 * x * x; }, cr:[[0, 0]], M:7.4, g:3},
  c:{n:"f(x) = x⁴ − 4x²", e:"*y* = *x*^{4} − 4*x*^{2}", p:"4*x*^{3} − 8*x*", f:function(x){ return Math.pow(x, 4) - 4 * x * x; }, d:function(x){ return 4 * x * x * x - 8 * x; }, cr:[[-R2, -1], [0, 1], [R2, -1]], M:5, g:2}
};
SFA.sim({
  id:"m5-c06-tangente-tourne", ch:"c06", tag:"Classique",
  titre:"La tangente qui tourne : signe de f′ et variations",
  resume:"La tangente roule sur la courbe : sa pente donne le signe de f′, et le tableau de variations s'écrit dessous.",
  but:"Fais rouler la tangente : glisse le point le long de la courbe. Arrête-toi là où la pente vaut 0 : est-ce un sommet, un creux, ou ni l'un ni l'autre ? Essaie les trois fonctions, surtout x³.",
  aRetenir:"f′ > 0 : f croît ; f′ < 0 : f décroît. Un extremum local apparaît quand f′ s'annule <b>en changeant de signe</b> : + puis − (maximum), − puis + (minimum).",
  piege:"f′(a) = 0 n'implique pas un extremum : pour f(x) = x³, f′(0) = 0 mais f est croissante sur ℝ. La tangente est horizontale en 0, et pourtant la courbe continue de monter.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, drag = false, vu = false, wake = 5, X = -1.5, hi = -9, id = "a";
    var sel = k.select("Fonction", Object.keys(TG).map(function(q){ return [q, TG[q].n]; }), "a", function(){ stop(); }), xs = k.slider("x", -2.2, 2.2, 0.05, -1.5, "", stop);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["f(x)", "f′(x)", "Signe de f′", "f est"]), nt = D.note(k);
    /* le point s'accroche aux abscisses où f′ s'annule (√2 n'est pas sur la grille du curseur) */
    function lire(){ id = sel.value; X = +xs.value; TG[id].cr.forEach(function(q){ if (Math.abs(X - q[0]) < 0.026) X = q[0]; }); }
    function stop(){ demo.stop(); lire(); wake = 2; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ; hi = jusqu'où le tableau est écrit ---- */
    function drive(t){ id = t < 14.8 ? "a" : "b"; X = t < 14.8 ? va(t, [[0.1, -2.1], [3, -1], [6, -1], [9.3, 1], [12, 1], [14.3, 2.1]]) : va(t, [[14.9, -1.9], [17, 0], [17.7, 0], [18.9, 1.9], [19.1, 1.9], [20.4, 0]]); hi = X; if (t >= 14.3 && t < 14.8 || t >= 18.9) hi = 9; xs.set(Math.round(X * 20) / 20); if (sel.value !== id) sel.set(id); }
    var TI = [[0, [["Pente 0", "BL"], [" : sommet ou creux ?"]]],
      [3.1, [["Pente 0", "BL"], [" : "], ["un sommet", "RO"]], "la courbe montait, la pente était positive"],
      [6, [["Puis la pente devient "], ["négative", "BL"]], "la courbe descend"],
      [9.4, [["Pente 0", "BL"], [" : "], ["un creux", "RO"]], "la courbe descendait, la pente était négative"],
      [12, [["Puis la pente redevient "], ["positive", "BL"]], "la courbe remonte"],
      [14.8, [["Et la courbe de "], ["*x*^{3}"], [" ?"]]],
      [20.5, [["Pente 0", "BL"], [" : "], ["ni sommet ni creux", "RO"]], ["la pente est positive avant et après 0", "la pente ne change pas de signe"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var z = p.y > A.T - 14 && p.y < G.bt && p.x > A.L - 24 && p.x < A.R + 24; wake = 4;
      if (type === "move"){ c.cv.style.cursor = z ? "ew-resize" : "default"; return; } if (type === "down" && z){ if (demo.on){ xs.set(D.clamp(Math.round(A.ix(p.x) * 20) / 20, -2.2, 2.2)); demo.stop(); } drag = vu = true; }
      if (drag && type !== "up"){ xs.set(D.clamp(Math.round(A.ix(p.x) * 20) / 20, -2.2, 2.2)); lire(); } if (type === "up") drag = false; render(); });
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, F = TG[id], y = F.f(X), m = F.d(X), nul = Math.abs(m) < 0.005, ici = null, i; F.cr.forEach(function(q){ if (Math.abs(X - q[0]) < 1e-3) ici = q; }); if (ici){ m = 0; nul = true; }
      M.page(ctx, W, H); var w = on ? hi : 9, fx = F.cr.map(function(q){ return D.nz(q[0], 2); });
      if (on) M.head(ctx, W, h[1], h[2], h === TI[0] ? 1 : D.u(t, h[0], h[0] + 0.3)); else if (ici) M.head(ctx, W, [["Pente 0", "BL"], [" : "], [ici[1] > 0 ? "un sommet" : ici[1] < 0 ? "un creux" : "ni sommet ni creux", "RO"]], ici[1] ? ["la pente change de signe : " + (ici[1] > 0 ? "maximum" : "minimum") + " local " + D.nz(y, 2), (ici[1] > 0 ? "maximum" : "minimum") + " local " + D.nz(y, 2)] : ["la pente est positive avant et après : elle ne change pas de signe", "la pente ne change pas de signe"]);
      else M.head(ctx, W, [["Pente "], [sg(m), "BL"], [m > 0 ? " : la courbe monte" : " : la courbe descend"]], m > 0 ? "*f* ′(*x*) > 0 : *f* est croissante" : "*f* ′(*x*) < 0 : *f* est décroissante");
      /* la dérivée, avec sa valeur du moment ; ancrée à gauche pour ne pas trembler */
      var es = mob ? 29 : 36, E = function(n){ return [["*f* ′(*x*)", "BL"], [" = " + F.p + (nul ? " = " : D.sg(m, 2)), "EN"], [n, "BL"]]; }, ew = M.eqb(ctx, E("−10,23"), es).w; while (ew > W - 36){ es -= 0.5; ew = M.eqb(ctx, E("−10,23"), es).w; } M.eq(ctx, E(nul ? "0" : sg(m)), (W - ew) / 2, 110, {s:es, a:"left"});
      /* graphe ; les colonnes du tableau tombent juste sous les points de la courbe */
      var tx = mob ? 60 : 74, A = G.A = M.axes(ctx, {L:tx + 16, R:W - 30, T:158, B:412, x0:-2.2, x1:2.2, y0:-F.M, y1:F.M, quad:true, xt:[-2, -1, 1, 2].map(function(z){ return [z, z === -1 && id === "b" || z === -2 && id !== "b" || z === 2 && id === "c" ? null : D.fx(z, 0)]; }), yt:[-2, -1, 1, 2].map(function(z){ return [z * F.g, Math.abs(y - m * X - z * F.g) * 254 / (2 * F.M) < 13 && Math.abs(X) * (W - tx - 46) / 4.4 < 100 ? null : D.fx(z * F.g, 0)]; }), nxb:true, nx:"*x*", ny:"*y*"}), al = on && t > 14.8 ? D.u(t, 14.8, 15.2) : 1, px = A.X(X), py = A.Y(y);
      ctx.save(); ctx.globalAlpha *= al; M.courbe(ctx, F.f, A, -2.2, 2.2, "EN", 3); ctx.restore(); M.T(ctx, F.e, A.L + 12, A.T - 2, {s:mob ? 18 : 20});
      /* petites tangentes laissées derrière le point */
      var kx = (A.R - A.L) / 4.4, ky = (A.B - A.T) / (2 * F.M); D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(A.L - 4, A.T - 4, A.R - A.L + 8, A.B - A.T + 8); ctx.clip(); }); for (i = -8; i <= 8; i++){ var z = i / 4; if (on ? z > hi - 0.12 : Math.abs(z - X) < 0.12) continue; var zc = A.X(z), zy = A.Y(F.f(z)), dx = kx, dy = -F.d(z) * ky, n = 17 / Math.hypot(dx, dy); M.line(ctx, [[zc - dx * n, zy - dy * n], [zc + dx * n, zy + dy * n]], M.pale(ctx, "BL", 0.45), 2); }
      /* la tangente, fléchée dans le sens des x croissants */
      var lt = mob ? 70 : 96, ux = kx, uy = -m * ky, nn = lt / Math.hypot(ux, uy); M.fl(ctx, px - ux * nn, py - uy * nn, px + ux * nn, py + uy * nn, "BL", 3.2, 13); ctx.restore();
      /* colonnes : du point de la courbe jusqu'au tableau */
      var y1 = 434, y2 = 464, y3 = 498, y4 = 572; G.bt = y4; F.cr.forEach(function(q){ if (w < q[0] - 1e-3) return; var qx = A.X(q[0]), qy = A.Y(F.f(q[0])); M.line(ctx, [[qx, qy + 9], [qx, y1]], M.pale(ctx, "RO", 0.35), 1.4, [4, 4]); if (q[1]) M.pt(ctx, qx, qy, "RO", 6); });
      if (!ici){ M.line(ctx, [[px, py], [px, y1]], "GR", 1.2, [2, 4]); }
      if (on) M.pt(ctx, px, py, "BL", 7); else M.poi(ctx, px, py, "BL", 8, vu ? null : T0);
      /* ---- tableau de variations ---- */
      var xl = A.L - 8, xr = W - 16; M.line(ctx, [[16, y1], [xr, y1]], "EN", 1.5); M.line(ctx, [[16, y2], [xr, y2]], "EN", 1); M.line(ctx, [[16, y3], [xr, y3]], "EN", 1); M.line(ctx, [[16, y4], [xr, y4]], "EN", 1.5); M.line(ctx, [[xl - 12, y1], [xl - 12, y4]], "EN", 1.2);
      var ls = mob ? 16 : 18, lx = (16 + xl - 12) / 2; M.T(ctx, "*x*", lx, (y1 + y2) / 2, {s:ls, a:"center"}); M.T(ctx, "*f* ′(*x*)", lx, (y2 + y3) / 2, {s:ls, c:"BL", a:"center"}); M.T(ctx, "*f*(*x*)", lx, (y3 + y4) / 2, {s:ls, a:"center"});
      var B = [-2.2].concat(F.cr.map(function(q){ return q[0]; })).concat([2.2]), N = B.length, ya = y3 + 16, yb = y4 - 16, cx = function(v){ return v <= -2.2 ? xl + 6 : v >= 2.2 ? xr - 16 : A.X(v); }, iv = 0; for (i = 1; i < N - 1; i++) if (X > B[i]) iv = i;
      if (!ici){ var s0 = cx(B[iv]), s1 = iv === N - 2 ? xr : cx(B[iv + 1]); if (!iv) s0 = xl - 12; M.zone(ctx, function(q){ q.rect(s0, y2, s1 - s0, y3 - y2); }, "BL", 0.10); }
      M.T(ctx, "−∞", cx(-2.2), (y1 + y2) / 2, {s:ls, a:"center"}); M.T(ctx, "+∞", cx(2.2), (y1 + y2) / 2, {s:ls, a:"center"}); F.cr.forEach(function(q, j){ M.T(ctx, fx[j], A.X(q[0]), (y1 + y2) / 2, {s:ls, a:"center"}); });
      F.cr.forEach(function(q){ if (w < q[0] - 1e-3) return; var qx = A.X(q[0]); M.line(ctx, [[qx, y2], [qx, y2 + 6]], "GR", 1); M.line(ctx, [[qx, y3 - 6], [qx, y3]], "GR", 1); M.T(ctx, "0", qx, (y2 + y3) / 2, {s:ls + 1, c:"BL", a:"center"}); });
      /* signes et flèches : x³ n'a qu'une flèche, d'un bout à l'autre */
      var seg = []; for (i = 0; i < N - 1; i++){ var up = F.d((Math.max(-2.1, B[i]) + Math.min(2.1, B[i + 1])) / 2) > 0; if (w > B[i] + 0.25) M.T(ctx, up ? "+" : "−", (cx(B[i]) + cx(B[i + 1])) / 2, (y2 + y3) / 2, {s:ls + 7, st:"b", c:"BL", a:"center"}); if (seg.length && !F.cr[i - 1][1]) seg[seg.length - 1][1] = B[i + 1]; else seg.push([B[i], B[i + 1], up]); }
      seg.forEach(function(q){ var g0 = cx(q[0]) + (q[0] > -2.2 ? 17 : -2), g1 = cx(q[1]) - (q[1] < 2.2 ? 17 : -2), u = D.clamp((w - q[0]) / (Math.min(2.1, q[1]) - q[0]), 0, 1), a0 = q[2] ? yb : ya, a1 = q[2] ? ya : yb; if (u > 0.2) M.fl(ctx, g0, a0, D.lerp(g0, g1, u), D.lerp(a0, a1, u), "EN", 2, 10); });
      F.cr.forEach(function(q){ if (q[1] && w >= q[0] - 1e-3) M.T(ctx, D.nz(F.f(q[0]), 2), A.X(q[0]), q[1] > 0 ? ya : yb, {s:ls + 1, st:"b", c:"RO", a:"center"}); });
      M.leg(ctx, W, H - 22, [["*f* ′ : pente de la tangente", "BL"], ["sommet ou creux de *f*", "RO"]], mob ? 14.5 : 15.5); V.end();
      var s = nul ? "0" : m > 0 ? "+" : "−"; ro.set(0, D.nz(y, 2)); ro.set(1, nul ? "0" : sg(m)); ro.set(2, s); ro.set(3, nul ? ici && ici[1] ? ici[1] > 0 ? "à un maximum local" : "à un minimum local" : "croissante" : m > 0 ? "croissante" : "décroissante");
      nt(on ? id === "b" ? "f′(x) = 3x² vaut 0 en x = 0, mais reste positive avant et après : f(x) = x³ est croissante sur ℝ, sans extremum." : "Le tableau de variations se lit sous la courbe : signe de f′, puis sens de f. f′ s'annule en −1 et en 1, en changeant de signe." : "f′ s'annule en x = " + fx.join(" ; ").replace(/−1,41/, "−√2 ≈ −1,41").replace(/; 1,41/, "; √2 ≈ 1,41") + ". " + (id === "b" ? "Elle ne change pas de signe : pas d'extremum, f est croissante sur ℝ." : "Elle change de signe à chaque fois : " + F.cr.map(function(q, j){ return (q[1] > 0 ? "maximum" : "minimum") + " local en " + fx[j]; }).join(", ") + "."), ""); }
    k.draw(function(){ if (!demo.on) lire(); wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag || !vu) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c06-tangente-tourne> */

/* 3. Clôture */
/* <v8 m5-c06-cloture> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma plat » vu de dessus : 100 m de grillage, d'abord quatre côtés, puis la rivière en remplace un ; l'aire se lit sur deux courbes, l'une deux fois plus haute que l'autre */
var H = 620, nz = function(v, d){ return D.nz(v, d == null ? 2 : d); };
SFA.sim({
  id:"m5-c06-cloture", ch:"c06", tag:"Classique",
  titre:"L'enclos de plus grande aire",
  resume:"La même longueur de grillage, au milieu du pré ou le long de la rivière : que gagne-t-on ?",
  but:"Tire le bord de l'enclos (ou le point de la courbe) pour régler la largeur x et trouver l'aire la plus grande. Compare ensuite les deux modes : rectangle fermé, ou rivière à la place d'un côté.",
  aRetenir:"Le long d'une rivière (3 côtés) : A(x) = x(L − 2x), maximum en x = L/4, aire L²/8. Rectangle fermé (4 côtés) : A(x) = x(L/2 − x), maximum en x = L/4 aussi, c'est un carré, aire L²/16 : la rivière double l'aire.",
  piege:"Il faut exprimer l'aire avec une seule variable, en utilisant la contrainte (la longueur de grillage). Et indiquer le domaine : 0 < x < L/2 dans les deux modes (au-delà, l'autre côté deviendrait nul ou négatif).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.6, T0 = 0, suite = 0, zf = 0, G = {}, drag = null, vu = false, X = 10, m = 1, but = 1;
    var mode = k.seg("Mode", [["R", "Le long d'une rivière"], ["F", "Rectangle fermé"]], "R", function(v){ stop(); but = v === "R" ? 1 : 0; }), Ls = k.slider("Grillage L", 40, 200, 10, 100, "m", stop), xs = k.slider("Largeur x", 0, 100, 0.5, 10, "m", stop);
    var demo = D.demo(k, function(){ Ls.set(100); suite = 0; drive(0); }), ro = k.readouts(["Autre côté", "Aire A(x)", "A′(x)", "Aire maximale"]), nt = D.note(k);
    function lire(){ X = Math.min(+xs.value, +Ls.value / 2); }
    function stop(){ if (demo.on){ but = m > 0.5 ? 1 : 0; mode.set(but ? "R" : "F"); } demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ; m = 0 enclos fermé, m = 1 enclos appuyé sur la rivière ---- */
    function drive(t){ X = va(t, [[suite ? 1.1 : 0.1, 25], [2.6, 16], [3.1, 16], [5.5, 34], [5.6, 34], [6.6, 25], [11.8, 25], [12.8, 16], [12.9, 16], [14.9, 34], [15, 34], [15.9, 25]]); /* la clôture se referme sous la question relancée */ m = but = suite && t < 1.2 ? 1 - D.u(t, 0.1, 1.1) : D.u(t, 9.3, 11.3);
      /* cadrage : serré quand l'enclos est au mieux, large pendant qu'on essaie les largeurs */ zf = D.ease(D.u(t, 6.6, 7.6)) - D.ease(D.u(t, 11.7, 12.6)) + D.ease(D.u(t, 15.9, 17)) + (suite && t < 1.2 ? 1 - D.ease(D.u(t, 0.1, 1.1)) : 0); xs.set(Math.round(X * 2) / 2); var v = m > 0.5 ? "R" : "F"; if (mode.value !== v) mode.set(v); }
    var QU = "Que fait gagner la rivière ?", TI = [[0, QU],
      [3, "D'abord sans elle : quatre côtés", ""],
      [6.7, [["Au mieux : "], ["625 m²", D.GREEN]], ""],
      [9.2, "La rivière remplace un côté", ""],
      [11.7, "On essaie toutes les largeurs", ""],
      [15.9, [["Au mieux : "], ["1\u202f250 m²", D.GREEN]], ""],
      [19.2, [["La rivière "], ["double l'aire", D.GREEN]], "deux carrés de 625 m² au lieu d'un"]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var hc = G.h && Math.abs(p.y - G.h[1]) < 24 && p.x > G.h[2] - 16 && p.x < G.h[3] + 16, hg = p.y > A.T - 20 && p.y < A.B + 24 && p.x > A.L - 14 && p.x < A.R + 14;
      if (type === "move"){ c.cv.style.cursor = hc ? "ns-resize" : hg ? "ew-resize" : "default"; return; } if (type === "down"){ drag = hc ? "c" : hg ? "g" : null; if (drag){ stop(); vu = true; } }
      if (drag && (type === "drag" || type === "down" && drag === "g")){ var x = drag === "g" ? A.ix(p.x) : (p.y - G.oy) / G.sc; xs.set(D.clamp(Math.round(x * 2) / 2, 0, +Ls.value / 2)); lire(); } if (type === "up") drag = null; });
    /* grillage vu de dessus : fil double et piquets tous les 5 m */
    function grille(ctx, x0, y0, x1, y1, col, pas, n){ var L = Math.hypot(x1 - x0, y1 - y0), i, N, u; if (L < 1) return; D.line(ctx, [[x0 + 2, y0 + 4], [x1 + 2, y1 + 4]], n ? "rgba(0,8,20,.4)" : "rgba(40,60,25,.22)", 5); D.line(ctx, [[x0, y0], [x1, y1]], n ? "#0f1b2e" : "#ffffff", 7.5); D.line(ctx, [[x0, y0], [x1, y1]], col, 4.6); N = Math.max(1, Math.round(L / pas)); for (i = 0; i <= N; i++){ u = Math.min(1, i * pas / L); if (i === N) u = 1; D.disc(ctx, D.lerp(x0, x1, u), D.lerp(y0, y1, u), 3.7, n ? "#e9eef6" : "#ffffff"); D.disc(ctx, D.lerp(x0, x1, u), D.lerp(y0, y1, u), 2.3, D.shade(col, -0.3)); } }
    /* bandeau : sans sous-titre, le titre est écrit en grand, sur deux lignes s'il le faut (ou {l:[ligne 1, ligne 2]}) */
    function bandeau(ctx, W, big, small, al){ var s = W < 420 ? 23 : 27, m = W - 46, L, i, a, b, w, best = 1e9, M; if (small && small.length){ D.head(ctx, W, big, small, null, al); return; } D.head(ctx, W, "", "");
      if (big.l) L = big.l; else if (typeof big === "string" && D.tw(ctx, big, s, 800) > m){ M = big.replace(/ ([?:])/g, "\u00a0$1").split(" "); i = big.indexOf(" : ") + 2; if (i < 2) i = big.indexOf(", ") + 1; if (i > 1 && D.tw(ctx, big.slice(i + 1), s, 800) <= m) L = [big.slice(0, i), big.slice(i + 1)]; else for (i = 1; i < M.length; i++){ a = M.slice(0, i).join(" "); b = M.slice(i).join(" "); w = Math.max(D.tw(ctx, a, s, 800), D.tw(ctx, b, s, 800)); if (w < best){ best = w; L = [a, b]; } } } else L = [big];
      L = L.map(function(z){ return typeof z === "string" ? [[z]] : z; }); while (s > 15 && L.some(function(z){ return D.segW(ctx, z, s) > m; })) s -= 0.5; ctx.save(); if (al != null) ctx.globalAlpha *= al; L.forEach(function(z, j){ D.seg(ctx, z, 24, L.length > 1 ? 32 + j * 29 : 46.5, s, "left"); }); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), L = +Ls.value, xr = Math.round(X * 2) / 2, riv = but > 0.5, u = D.ease((m - 0.35) / 0.65), gap = 1 - D.ease(m / 0.35), w = (L - 2 * X) / (2 - u), oth = function(z, r){ return r ? L - 2 * z : L / 2 - z; }, ai = function(z, r){ return z * oth(z, r); }, a = ai(xr, riv), am = riv ? L * L / 8 : L * L / 16, xo = L / 4, top = Math.abs(xr - xo) < 1e-9, mue = m > 0.001 && m < 0.999, lim = !on && +xs.value > L / 2;
      var bouge = on && (t < 6.7 || t > 9.2 && t < 15.9), duo = on && t >= 19.2, OR = dk ? "#ff9d5c" : "#d9650f", BL = dk ? "#6fabf5" : "#1f63b5", VE = dk ? "#5fd39a" : "#0f6f45", RO = D.RED;
      if (on) bandeau(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else if (a < 1e-9) D.head(ctx, W, [["Aire : "], ["0 m²", RO]], xr ? "tout le grillage est parti dans les largeurs" : "largeur 0 m : pas d'enclos"); else D.head(ctx, W, [[top ? "Maximum : " : "Aire : "], [nz(a) + " m²", D.GREEN]], top ? riv ? "x = L/4 = " + nz(xo) + " m, et l'autre côté vaut le double" : "x = L/4 = " + nz(xo) + " m : c'est un carré" : xr < xo ? "élargis l'enclos : l'aire peut encore grandir" : "trop large : l'aire a déjà diminué");
      /* ---- le pré vu de dessus ---- */
      /* place gardée à gauche pour la largeur, écrite hors de l'enclos */ var fs = mob ? 14 : 15.5, TG = D.tagW(ctx, "88,5 m", fs) + 12, xL = 16 + TG, lar = W - 22 - xL, CX = xL + lar / 2, y0 = 90, HS = mob ? 124 : 192, sc = G.sc = D.lerp(Math.min(lar / Math.max(0.68 * L, w), HS / Math.max(0.35 * L, X)), Math.min(lar / Math.max(0.5 * L, w), HS / Math.max(0.25 * L, X)), D.clamp(zf, 0, 1)), hr = mob ? 42 : 46, yr = y0 + hr, GA = mob ? 16 : 20, y1 = yr + GA + HS + 33, ox = CX - w * sc / 2, oy = G.oy = yr + gap * GA, pw = w * sc, ph = X * sc, pas = 5 * sc, i, j, by = oy + ph;
      D.card(ctx, 10, y0, W - 20, y1 - y0, 14); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, y1 - y0 - 2, 13); ctx.clip();
        ctx.fillStyle = dk ? "#22452f" : "#cfe6b4"; ctx.fillRect(0, y0, W, y1 - y0); ctx.fillStyle = dk ? "rgba(255,255,255,.025)" : "rgba(255,255,255,.22)"; for (i = 0; i < W; i += 48) ctx.fillRect(i, yr, 24, y1 - yr);
        ctx.strokeStyle = dk ? "rgba(140,200,140,.28)" : "rgba(84,138,62,.38)"; ctx.lineWidth = 1.3; ctx.lineCap = "round"; ctx.beginPath(); for (i = 0; i < 70; i++){ var gx = 16 + ((i * 0.618034) % 1) * (W - 32), gy = yr + 16 + ((i * 0.754878) % 1) * (y1 - yr - 24); ctx.moveTo(gx, gy); ctx.lineTo(gx - 2.4, gy - 5); ctx.moveTo(gx + 2, gy); ctx.lineTo(gx + 2.6, gy - 6); ctx.moveTo(gx + 4, gy); ctx.lineTo(gx + 7, gy - 4); } ctx.stroke();
        /* rivière : berge, eau, filets de courant qui avancent */
        function rive(d){ ctx.beginPath(); ctx.moveTo(0, y0); for (var q = 0; q <= W; q += 6) ctx.lineTo(q, yr + d + 1.6 * Math.sin(q * 0.045) + 1.0 * Math.sin(q * 0.11 + 1)); ctx.lineTo(W, y0); ctx.closePath(); } rive(1); ctx.fillStyle = dk ? "#7d6a45" : "#e6d3a2"; ctx.fill(); rive(-5); ctx.fillStyle = D.lin(ctx, 0, y0, 0, yr, dk ? [[0, "#123f63"], [1, "#1f6795"]] : [[0, "#5aaed8"], [1, "#8fd0ea"]]); ctx.fill(); ctx.save(); rive(-7); ctx.clip(); ctx.lineWidth = 1.7; for (i = 0; i < 13; i++){ var lx = ((i * 0.381966 * 3.1 + T0 * (0.05 + 0.012 * (i % 3))) % 1.15 - 0.1) * (W + 60), ly = y0 + 8 + (i * 0.618 % 1) * (hr - 19), ll = 26 + 20 * ((i * 0.7) % 1); ctx.strokeStyle = "rgba(255,255,255," + (dk ? 0.28 : 0.62) + ")"; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.bezierCurveTo(lx + ll * 0.3, ly - 3, lx + ll * 0.7, ly + 3, lx + ll, ly); ctx.stroke(); } ctx.restore();
        D.T(ctx, "rivière", 26, y0 + hr / 2 - 3, {s:mob ? 14 : 15, w:800, c:dk ? "#d5ecfa" : "#0c4c6e", a:"left"}); D.arrow(ctx, mob ? 84 : 90, y0 + hr / 2 - 2, mob ? 112 : 124, y0 + hr / 2 - 2, dk ? "#d5ecfa" : "#0c4c6e", 2, 8);
        /* sol de l'enclos : un carreau = 5 m sur 5 m */
        if (pw > 2 && ph > 2){ ctx.fillStyle = dk ? "#3f7a4b" : "#a5d57f"; ctx.fillRect(ox, oy, pw, ph); var pg = pas < 9 ? 2 * pas : pas; ctx.strokeStyle = dk ? "rgba(225,245,215,.16)" : "rgba(255,255,255,.55)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = pg; i < pw - 1; i += pg){ ctx.moveTo(ox + i, oy); ctx.lineTo(ox + i, by); } for (i = pg; i < ph - 1; i += pg){ ctx.moveTo(ox, oy + i); ctx.lineTo(ox + pw, oy + i); } ctx.stroke(); }
        if (duo){ ctx.save(); ctx.globalAlpha = D.u(t, 19.2, 19.7); ctx.fillStyle = dk ? "rgba(95,211,154,.22)" : "rgba(15,111,69,.20)"; ctx.fillRect(ox + pw / 2, oy, pw / 2, ph); D.line(ctx, [[ox + pw / 2, oy], [ox + pw / 2, by]], dk ? "#e9f5ee" : "#ffffff", 3, [8, 6]); ctx.restore(); }
        /* le grillage : largeurs orange, longueurs bleues ; celui du haut fond quand la rivière le remplace */
        if (u < 0.999) grille(ctx, ox, oy, ox + pw * (1 - u), oy, BL, pas, dk); grille(ctx, ox, oy, ox, by, OR, pas, dk); grille(ctx, ox + pw, oy, ox + pw, by, OR, pas, dk); grille(ctx, ox, by, ox + pw, by, BL, pas, dk);
        ctx.restore(); });
      /* mesures et aire */
      var tl = nz(xr) + " m", cx = CX; if (!mue){ D.tag(ctx, tl, ox - 10, oy + Math.max(ph / 2, 14), {s:fs, c:D.OTX, a:"right"}); D.tag(ctx, nz(oth(xr, riv)) + " m", cx + (mob ? 46 : 54), by + 20, {s:fs, c:D.BLUE}); }
      if (duo) [0.25, 0.75].forEach(function(q){ D.T(ctx, "625 m²", ox + pw * q, oy + ph * (mob ? 0.66 : 0.5), {s:mob ? 17 : 22, w:900, c:VE, halo:dk ? "#3f7a4b" : "#a5d57f", hw:5}); });
      else if (ph > 34 && pw > (ph < 82 ? 190 : mob ? 105 : 130)) D.T(ctx, bouge || mue ? "?" : nz(a) + " m²", cx + (ph < 82 ? 42 : 0), oy + ph / 2, {s:mob ? 20 : 25, w:900, c:VE, halo:dk ? "#3f7a4b" : "#a5d57f", hw:5});
      var hx = cx - (mob ? 14 : 16); G.h = [hx, by, ox, ox + pw]; if (pw < 70) hx = cx; if (!on || !duo){ D.raw(ctx, function(){ [-1, 1].forEach(function(s){ D.arrow(ctx, hx, by + s * 9, hx, by + s * 24, dk ? "#ffffff" : "#13233a", 2.6, 9); }); }); if (!on && !vu) D.appel(ctx, hx, by, 11, D.OTX, T0); D.dot(ctx, hx, by, D.OTX, 8); }
      /* ---- carte du bas : le calcul, puis les deux courbes ---- */
      var yc = y1 + 8; D.card(ctx, 10, yc, W - 20, H - 10 - yc, 14); D.seg(ctx, [["A = ", D.INK], [nz(xr), D.OTX], [" × ", D.INK], [mue ? "?" : nz(oth(xr, riv)), D.BLUE]].concat(bouge || mue ? [[" = ?", D.MUT]] : [[" = " + nz(a) + " m²", D.GREEN]]), W - 26, yc + 20, mob ? 15 : 17, "right", 800);
      var ym = L * L / 8 * 1.16, sy = D.nice(L * L / 8 / 2.6), sx = D.nice(L / 2 / 5.5), yt = [], xt = []; for (j = 0; j <= ym; j += sy) yt.push([j, null]); for (j = 0; j <= L / 2 + 1e-9; j += sx) xt.push([j, null]); var A = G.A = D.plot(ctx, {L:62, R:W - 34, T:yc + 44, B:H - 42, x0:0, x1:L / 2, y0:0, y1:ym, xt:xt, yt:yt}), dec = function(z, r, al){ return al; }; yt.forEach(function(z){ if (!z[0] && X < L * 0.02 && !on) return; D.T(ctx, D.fx(z[0], 0), A.L - 8, A.Y(z[0]), {s:13.5, w:600, c:D.MUT, a:"right"}); }); xt.forEach(function(z){ if (Math.abs(z[0] - X) > L * 0.03 || a > am * 0.05 || on) D.T(ctx, D.fx(z[0], 0), A.X(z[0]), A.B + 11, {s:13.5, w:600, c:D.MUT}); }); D.T(ctx, "aire (m²)", 24, yc + 21, {s:13.5, w:700, c:D.MUT, a:"left"}); D.T(ctx, "largeur x (m)", A.R, A.B + 24, {s:13, w:700, c:D.MUT, a:"right"});
      function tr(z0, z1, r, col, wd, al){ var P = [], n, z; for (n = 0; n <= 70; n++){ z = D.lerp(z0, z1, n / 70); P.push([A.X(z), A.Y(ai(z, r))]); } ctx.save(); ctx.globalAlpha *= al; if (z1 > z0) D.line(ctx, P, col, wd); ctx.restore(); }
      var cF = on ? t < 6.7 ? t > 3.1 ? [16, t < 5.5 ? X : 34] : null : [0, L / 2] : [0, L / 2], cR = on ? t < 12.85 ? null : t < 15.9 ? [16, t < 14.9 ? X : 34] : [0, L / 2] : [0, L / 2], aF = riv && !mue || on && t > 9.3;
      if (cF) tr(cF[0], cF[1], false, D.GREEN, aF ? 2 : 3.4, aF ? 0.5 : 1); if (cR) tr(cR[0], cR[1], true, D.GREEN, riv ? 3.4 : 2, riv ? 1 : 0.5);
      /* sommets : tangente horizontale */
      var so = function(r, al, fort){ var mx = A.X(xo), my = A.Y(r ? L * L / 8 : L * L / 16), dr = !fort && A.X(X) > mx - 130 && A.X(X) < mx - 4; /* la droite pointillée ne traverse jamais le nom */ if (!fort && on && t > 11.8 && t < 15.9) return; ctx.save(); ctx.globalAlpha *= al; if (fort) D.line(ctx, [[mx - 42, my], [mx + 42, my]], RO, 2.6); D.T(ctx, fort ? nz(r ? L * L / 8 : L * L / 16) + " m²" : D.pick(ctx, [(r ? "rivière : " : "fermé : ") + nz(r ? L * L / 8 : L * L / 16) + " m²", nz(r ? L * L / 8 : L * L / 16) + " m²"], 14, 700, !r && !mob ? 125 : 60), mx + (fort ? 0 : dr ? 9 : -9), my + (fort ? -19 : mob ? 27 : 30), {s:mob || !fort ? 14 : 15, w:fort ? 800 : 700, c:fort ? D.GREEN : D.MUT, a:fort ? "center" : dr ? "left" : "right", halo:true}); ctx.restore(); };
      if (!on || t >= 6.7) so(false, 1, !riv || on && t < 9.3); if (!on || t >= 15.9) so(true, 1, riv && (!on || t >= 15.9));
      if (on && t < 3.1) D.T(ctx, "?", (A.L + A.R) / 2, (A.T + A.B) / 2, {s:36, w:800, c:dk ? "#4a5d7c" : "#c3ccd8"}); else if (!mue && !(on && t > 9.2 && t < 12.85)){ var px = A.X(X), py = A.Y(ai(X, riv)); D.line(ctx, [[px, A.B], [px, py]], D.OTX, 1.8, [4, 4]); if (!on && !vu) D.appel(ctx, px, py, 9, D.GREEN, T0); D.dot(ctx, px, py, D.GREEN, 7.5); }
      V.end();
      var da = riv ? L - 4 * xr : L / 2 - 2 * xr, ca = bouge || mue; ro.set(0, mue ? "?" : nz(oth(xr, riv)) + " m"); ro.set(1, ca ? "?" : nz(a) + " m²"); ro.set(2, ca ? "?" : nz(da) + " m"); ro.set(3, on && (t < 6.7 || t > 9.2 && t < 15.9) ? "?" : nz(am) + " m²");
      nt(lim ? "x ne peut pas dépasser L/2 = " + nz(L / 2) + " m : l'autre côté serait négatif." : on ? t < 9.2 ? "Rectangle fermé : 2x + 2y = 100, donc y = 50 − x et A(x) = x(50 − x)." : "Le long de la rivière : 2x + y = 100, donc y = 100 − 2x et A(x) = x(100 − 2x)." : (riv ? "A(x) = x(L − 2x), donc A′(x) = L − 4x = " + nz(da) + "." : "A(x) = x(L/2 − x), donc A′(x) = L/2 − 2x = " + nz(da) + ".") + (top ? " A′ s'annule en passant de + à − : c'est le maximum." : da > 0 ? " A est croissante en x : élargis." : " A est décroissante en x : rétrécis."), lim ? "warn" : !on && top ? "ok" : ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; suite = 1; } drive(demo.t); return render(); } zf = Math.max(0, zf - dt / 0.6); if (m !== but) m = but > m ? Math.min(but, m + dt / 1.1) : Math.max(but, m - dt / 1.1); render(); }).play();
  }
});
})();
/* </v8 m5-c06-cloture> */

/* 4. Sauveteur (Fermat) */
/* <v8 m5-c06-sauveteur> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » qu'on tourne au doigt : la plage en coupe, deux chemins qui font la course, puis la courbe T(x) qui se trace avec son minimum */
var Q = D.Q, H = 620, DA = 30, DB = 20, LG = 100, EM = 0.0262, A0 = -1.31, WZ = -0.05, HC = 424, SAB = "#c2700c", EAU = "#1b76b8", OPT = "#0f7a5c", ROU = "#d0382c", GRI = "#56647a";
SFA.sim({
  id:"m5-c06-sauveteur", ch:"c06", tag:"Pour aller plus loin",
  titre:"Le sauveteur : courir ou nager ?",
  resume:"Où entrer dans l'eau pour arriver le plus vite ? Le temps T(x) a un minimum, là où sa dérivée s'annule.",
  but:"Le sauveteur part à 30 m de l'eau ; le nageur est à 20 m du bord, 100 m plus loin le long de la plage. Glisse le point d'entrée le long du bord (ou sur la courbe) et cherche le temps le plus court. Glisse la maquette pour la tourner.",
  aRetenir:"T(x) = √(30² + x²)/v₁ + √(20² + (100 − x)²)/v₂. Au minimum T′(x) = 0 : T décroît avant, croît après. Ici T′(x) = sin θ₁/v₁ − sin θ₂/v₂ (angles mesurés à partir de la perpendiculaire au bord) : au minimum, sin θ₁/v₁ = sin θ₂/v₂, comme la loi de Snell-Descartes pour la lumière. Le chemin le plus court n'est pas le plus rapide.",
  piege:"La ligne droite est le chemin le plus court, pas le plus rapide : on gagne du temps en courant plus loin sur le sable, car on nage moins longtemps.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.6, DT = 0.8, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), X = 50, lib = 0;
    var s1 = k.slider("Vitesse sur le sable v₁", 3, 8, 0.5, 5, "m/s", stop), s2 = k.slider("Vitesse dans l'eau v₂", 0.5, 2.5, 0.1, 2, "m/s", stop), sx = k.slider("Point d'entrée x", 0, 100, 1, 50, "m", stop);
    k.button("Aller au minimum", function(){ stop(); X = opti().x; sx.set(X); }, true);
    var demo = D.demo(k, function(){ s1.set(5); s2.set(2); orb.remet(); drive(0); }), ro = k.readouts(["Temps T(x)", "Temps minimal", "x au minimum", "T′(x) = sinθ₁/v₁ − sinθ₂/v₂"]), nt = D.note(k);
    function stop(){ if (demo.on){ lib = 0; if (Math.abs(sx.value - X) < 1) sx.set(Math.round(X)); } demo.stop(); X = sx.value; }
    function t1(x){ return Math.sqrt(DA * DA + x * x) / s1.value; } function t2(x){ return Math.sqrt(DB * DB + (LG - x) * (LG - x)) / s2.value; } function TT(x){ return t1(x) + t2(x); }
    function dT(x){ return x / (s1.value * Math.sqrt(DA * DA + x * x)) - (LG - x) / (s2.value * Math.sqrt(DB * DB + (LG - x) * (LG - x))); }
    function opti(){ var lo = 0, hi = LG, i, m; for (i = 0; i < 60; i++){ m = (lo + hi) / 2; if (dT(m) < 0) lo = m; else hi = m; } m = (lo + hi) / 2; return {x:m, t:TT(m)}; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    var TD = 1.9, KV = 6;   /* départ de la course et accélération du temps */
    function drive(t){ t -= DT; X = t < 12.2 ? 60 : t < 13 ? va(t, [[12.2, 60], [13, 0]]) : t < 18.4 ? D.lerp(0, 100, D.u(t, 13.1, 18.2)) : va(t, [[18.5, 100], [19.8, opti().x]]); sx.set(X); }
    var TI = [[-1, "Courir ou nager ?"],
      [2.3, "Tout droit, ou plus de sable ?"],
      [8.1, [["30,1 s ", OPT], ["contre 35,8 s"]], "le plus court n'est pas le plus rapide"],
      [12.2, "On essaie tous les points d'entrée"],
      [18.5, [["Minimum : "], ["T′(x) = 0", OPT]], "là, la tangente est horizontale"],
      [23, [["Le plus rapide : "], ["x ≈ 92 m", OPT]], ["la même loi que la lumière qui entre dans l'eau", "la même loi que la lumière dans l'eau"]]];
    /* graphe de la carte : graduations à 14 px */
    function graphe(ctx, o){ var q = {}, i, A; for (i in o) q[i] = o[i]; q.xt = o.xt.map(function(z){ return [z[0], null]; }); q.yt = o.yt.map(function(z){ return [z[0], null]; }); A = D.plot(ctx, q); o.xt.forEach(function(z){ D.T(ctx, z[1], A.X(z[0]), A.B + 12, {s:14, w:600, c:D.MUT}); }); o.yt.forEach(function(z){ D.T(ctx, z[1], A.L - 8, A.Y(z[0]), {s:14, w:600, c:D.MUT, a:"right"}); }); return A; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, Y = G.Y, g = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 16 && p.y < A.B + 24, b = Y && p.y < HC - 6 && G.P && Math.hypot(p.x - G.P[0], p.y - G.P[1]) < 30;
      if (!drag && orb.geste(type, p, g || b || p.y > HC - 4)) return; if (type === "move"){ c.cv.style.cursor = g || b ? "ew-resize" : p.y < HC - 4 ? "grab" : "default"; return; }
      if (type === "down" && (g || b)){ drag = g ? "g" : "p"; stop(); } if (drag && (type === "down" || type === "drag")){ var x = drag === "g" ? A.ix(p.x) : (Y.inv(p.x, p.y, WZ)[0] - A0) / EM; X = D.clamp(Math.round(x), 0, LG); sx.set(X); lib = 0; } if (type === "up") drag = false; });
    /* ---- géométrie : mètres → maquette ---- */
    function ga(m){ return A0 + m * EM; } function gc(b){ return b < -0.12 ? 0 : b < 0 ? D.lerp(0, WZ, (b + 0.12) / 0.12) : WZ; }
    /* point du trajet (entrée x) après s secondes */
    function pos(x, s){ var a = t1(x), b = t2(x), u; if (s <= a){ u = s / a; return {m:x * u, n:-DA * (1 - u), eau:false, u:u}; } u = D.clamp((s - a) / b, 0, 1); return {m:D.lerp(x, LG, u), n:DB * u, eau:true, fin:u >= 1, u:u}; }
    /* ---- la plage en coupe ---- */
    var a0 = -1.45, a1 = 1.45, b0 = -1.0, b1 = 0.68, FD = -0.34, LT = -0.22;
    function plage(x, Y){ var n = Y.n, sa = n ? "#a08a5c" : "#f0dcaa", mo = n ? "#86724a" : "#dcc083", f1 = n ? "#6b5a38" : "#cfab6c", f2 = n ? "#57482b" : "#b9924f", w1 = n ? "#1c6fa8" : "#4db3e0", w2 = n ? "#124f7c" : "#2b8cc4", i;
      x.save(); x.filter = "blur(" + Math.max(4, Y.S * 0.14).toFixed(1) + "px)"; Y.poly(x, [[a0 + 0.08, b0 + 0.08, -0.72], [a1 + 0.24, b0 + 0.08, -0.72], [a1 + 0.24, b1 + 0.24, -0.72], [a0 + 0.08, b1 + 0.24, -0.72]], n ? "#000814" : "#1c426e", n ? 0.6 : 0.34); x.restore();
      Y.boite(x, a0 - 0.05, b0 - 0.05, FD - 0.11, a1 - a0 + 0.1, b1 - b0 + 0.1, 0.11, n ? ["#4d6a93", "#1b3558", "#264a78"] : ["#f4f8fc", "#2c5d96", "#3f79b8"]);
      /* faces coupées : sable, fond en pente, eau */
      Y.poly(x, [[a1, b0, FD], [a1, b0, 0], [a1, -0.12, 0], [a1, 0, WZ], [a1, b1, LT], [a1, b1, FD]], f2); Y.poly(x, [[a1, 0, WZ], [a1, b1, WZ], [a1, b1, LT]], w2); Y.poly(x, [[a0, b1, FD], [a1, b1, FD], [a1, b1, LT], [a0, b1, LT]], f1); Y.poly(x, [[a0, b1, LT], [a1, b1, LT], [a1, b1, WZ], [a0, b1, WZ]], w1);
      Y.poly(x, [[a0, b0, 0], [a1, b0, 0], [a1, -0.12, 0], [a0, -0.12, 0]], sa); Y.poly(x, [[a0, -0.12, 0], [a1, -0.12, 0], [a1, 0.02, WZ], [a0, 0.02, WZ]], mo);
      for (i = 0; i < 190; i++){ var u = (i * 0.618034) % 1, v = (i * 0.381966 + i * i * 0.0137) % 1, p = Y.I(a0 + 0.03 + u * (a1 - a0 - 0.06), b0 + 0.03 + v * 0.82, 0); D.disc(x, p[0], p[1], 0.9, i % 3 ? D.shade(mo, -0.08) : D.shade(sa, 0.5)); }
      Y.plan(x, [a0, 0, WZ], [a1 - a0, 0, 0], [0, b1, 0], function(z){ z.fillStyle = D.lin(z, 0, 0, 0, 1, n ? [[0, "#3d9bbd"], [0.3, "#22759f"], [1, "#155582"]] : [[0, "#bdeaf0"], [0.16, "#86d3ea"], [0.5, "#55b6e0"], [1, "#3aa0d3"]]); z.fillRect(0, 0, 1, 1); });
      Y.poly(x, [[a0, b1, WZ], [a1, b1, WZ], [a1, b1, WZ - 0.012], [a0, b1, WZ - 0.012]], n ? "#5fb4dd" : "#c9efff"); Y.poly(x, [[a1, 0, WZ], [a1, b1, WZ], [a1, b1, WZ - 0.012], [a1, 0.04, WZ - 0.012]], n ? "#4a9ac4" : "#a8e0f7"); }
    /* écume du bord et vaguelettes, qui bougent */
    function vagues(x, Y, t){ var i, j, P, n = Y.n; for (j = 0; j < 2; j++){ P = []; for (i = 0; i <= 60; i++){ var a = a0 + (a1 - a0) * i / 60; P.push(Y.I(a, 0.015 + j * 0.055 + 0.022 * Math.sin(t * 0.9 - j * 1.1) + 0.012 * Math.sin(a * 11 + t * 1.3 + j * 2), WZ)); } D.line(x, P, "rgba(255,255,255," + (j ? 0.45 : 0.92) * (n ? 0.75 : 1) + ")", (j ? 0.018 : 0.03) * Y.S); }
      for (i = 0; i < 15; i++){ var u = (i * 0.618 + 0.13) % 1, v = (i * 0.382 + 0.07) % 1, aa = a0 + 0.14 + u * (a1 - a0 - 0.34) + 0.03 * Math.sin(t * 0.7 + i), bb = 0.20 + v * 0.42, o = 0.5 + 0.5 * Math.sin(t * 1.1 + i * 2.1); P = []; for (j = 0; j <= 8; j++) P.push(Y.I(aa + j * 0.018, bb + 0.009 * Math.sin(j * 1.57 + t * 2), WZ)); D.line(x, P, "rgba(255,255,255," + (0.20 + 0.45 * o) * (n ? 0.6 : 1) + ")", 0.014 * Y.S); } }
    /* poste de secours : pilotis, cabine, échelle, drapeau */
    function poste(x, Y, t){ var n = Y.n, a = -1.38, b = -0.94, w = 0.22, l = 0.17, z = 0.17, bo = n ? "#7d5f3a" : "#b98549", i, P; Y.ombre(x, a + 0.13, b + 0.1, 0.17, 0.22); [[0.01, 0.01], [w - 0.035, 0.01], [0.01, l - 0.035], [w - 0.035, l - 0.035]].forEach(function(q){ Y.boite(x, a + q[0], b + q[1], 0, 0.025, 0.025, z, bo); }); Y.boite(x, a - 0.02, b - 0.02, z, w + 0.04, l + 0.06, 0.022, bo);
      Y.boite(x, a + 0.02, b, z + 0.022, w - 0.04, l - 0.03, 0.16, n ? ["#8797ad", "#67788f", "#56667d"] : ["#ffffff", "#f3f6fa", "#d9e2ec"]); Y.poly(x, [[a + 0.05, b + l - 0.03, z + 0.07], [a + w - 0.05, b + l - 0.03, z + 0.07], [a + w - 0.05, b + l - 0.03, z + 0.14], [a + 0.05, b + l - 0.03, z + 0.14]], n ? "#ffd75e" : "#5d87ad"); Y.poly(x, [[a + 0.02, b + l - 0.029, z + 0.022], [a + w - 0.02, b + l - 0.029, z + 0.022], [a + w - 0.02, b + l - 0.029, z + 0.05], [a + 0.02, b + l - 0.029, z + 0.05]], ROU); Y.poly(x, [[a + w - 0.019, b, z + 0.022], [a + w - 0.019, b + l - 0.03, z + 0.022], [a + w - 0.019, b + l - 0.03, z + 0.05], [a + w - 0.019, b, z + 0.05]], D.shade(ROU, -0.2));
      var h = z + 0.182, m = [a + w / 2, b + (l - 0.03) / 2, h + 0.085], e = 0.02, r = n ? "#a33024" : "#de4a3a"; [[[a, b - e, h], [a + w, b - e, h], 0.1], [[a, b - e, h], [a, b + l - 0.01, h], 0.05], [[a + w, b - e, h], [a + w, b + l - 0.01, h], -0.22], [[a, b + l - 0.01, h], [a + w, b + l - 0.01, h], 0]].forEach(function(q){ Y.poly(x, [q[0], q[1], m], D.shade(r, q[2])); });
      for (i = 0; i < 5; i++) Y.tige(x, [a + 0.07, b + l + 0.10 - i * 0.014, 0.02 + i * 0.034], [a + 0.15, b + l + 0.10 - i * 0.014, 0.02 + i * 0.034], 0.012, bo); [0.07, 0.15].forEach(function(d){ Y.tige(x, [a + d, b + l + 0.11, 0], [a + d, b + l + 0.03, z + 0.02], 0.013, bo); });
      Y.tige(x, [a + w + 0.02, b + 0.01, z], [a + w + 0.02, b + 0.01, 0.56], 0.014, n ? "#b8c6da" : "#7c8a9d"); P = []; var p = Y.I(a + w + 0.02, b + 0.01, 0.555), s = Y.S; for (i = 0; i <= 6; i++) P.push([p[0] + i * 0.03 * s, p[1] + Math.sin(t * 4 - i * 0.9) * 0.010 * s * i / 3]); x.fillStyle = "#f2b705"; x.beginPath(); P.forEach(function(q, j){ x[j ? "lineTo" : "moveTo"](q[0], q[1]); }); P.reverse().forEach(function(q){ x.lineTo(q[0], q[1] + 0.10 * s); }); x.closePath(); x.fill(); }
    /* parasol à six toiles et sa serviette */
    function parasol(x, Y, a, b, r, c1){ var n = Y.n, h = 0.27, i, L = [], ca = n ? D.shade(c1, -0.35) : c1, cb = n ? "#b9c4d4" : "#ffffff"; Y.poly(x, [[a + 0.06, b - 0.05, 0.003], [a + 0.30, b - 0.05, 0.003], [a + 0.30, b + 0.06, 0.003], [a + 0.06, b + 0.06, 0.003]], n ? "#4c6a92" : "#f7f9fc"); Y.poly(x, [[a + 0.24, b - 0.05, 0.004], [a + 0.30, b - 0.05, 0.004], [a + 0.30, b + 0.06, 0.004], [a + 0.24, b + 0.06, 0.004]], ca); Y.disque(x, a + 0.05, b + 0.05, 0.002, r * 0.95, n ? "#000814" : "#3b2a17", 0.2); Y.tige(x, [a, b, 0], [a, b, h], 0.016, "#e8edf3"); for (i = 0; i < 8; i++) L.push(i); var P = function(j, z){ var g = j / 8 * 6.2832; return [a + r * Math.cos(g), b + r * Math.sin(g), z]; };
      L.sort(function(u, v){ var p = P(u + 0.5, 0), q = P(v + 0.5, 0); return Y.prof(p[0], p[1]) - Y.prof(q[0], q[1]); }).forEach(function(j){ Y.poly(x, [P(j, h - 0.05), P(j + 1, h - 0.05), [a, b, h + 0.035]], D.shade(j % 2 ? ca : cb, -0.16 * (0.5 + 0.5 * Math.cos((j + 0.5) / 8 * 6.2832 - 0.4)))); }); var t = Y.I(a, b, h + 0.04); D.disc(x, t[0], t[1], 0.014 * Y.S, ca); }
    /* silhouettes : course, nage, appel à l'aide ; d = sens du mouvement à l'écran */
    function trait(x, P, col, w){ D.line(x, P, col, w); }
    /* bouée de sauvetage : capsule rouge à bande blanche, entre deux points */
    function bouee(x, A, B, w, col){ var q = function(u){ return [D.lerp(A[0], B[0], u), D.lerp(A[1], B[1], u)]; }; trait(x, [A, B], D.shade(col, -0.25), w); trait(x, [[A[0] - w * 0.08, A[1] - w * 0.1], [B[0] - w * 0.08, B[1] - w * 0.1]], col, w * 0.74); x.save(); x.lineCap = "butt"; x.strokeStyle = "#ffffff"; x.lineWidth = w; x.beginPath(); x.moveTo(q(0.38)[0], q(0.38)[1]); x.lineTo(q(0.62)[0], q(0.62)[1]); x.stroke(); x.restore(); }
    function coureur(x, Y, a, b, col, ph, d, arret){ var p = Y.I(a, b, gc(b)), s = 0.45 * Y.vz, k2 = arret ? 0 : 1, pe = Y.n ? "#c99a78" : "#e5b088", dk = D.shade(pe, -0.2), ch = Y.n ? "#4b3826" : "#5a3f2a", hi = [p[0], p[1] - s * 0.46], ne = [p[0] + d * k2 * s * 0.10, p[1] - s * 0.80]; Y.ombre(x, a, b, 0.055, 0.3);
      function jambe(q, cl){ var f = k2 * Math.sin(q) * 0.85, g = f - k2 * (0.35 + 0.55 * Math.max(0, Math.cos(q))), kn = [hi[0] + d * Math.sin(f) * s * 0.23, hi[1] + Math.cos(f) * s * 0.23]; trait(x, [hi, kn, [kn[0] + d * Math.sin(g) * s * 0.24, kn[1] + Math.cos(g) * s * 0.24]], cl, s * 0.095); trait(x, [hi, [D.lerp(hi[0], kn[0], 0.7), D.lerp(hi[1], kn[1], 0.7)]], cl === pe ? col : D.shade(col, -0.25), s * 0.15); }
      function bras(q, cl){ var f = k2 * Math.sin(q) * 0.9, el = [ne[0] + d * Math.sin(f) * s * 0.17, ne[1] + s * 0.05 + Math.cos(f) * s * 0.17], g = f + 1.5 * k2; trait(x, [[ne[0], ne[1] + s * 0.05], el, [el[0] + d * Math.sin(g) * s * 0.15, el[1] + Math.cos(g) * s * 0.15]], cl, s * 0.075); }
      var cu = [D.lerp(ne[0], hi[0], 0.75), D.lerp(ne[1], hi[1], 0.75)], bx = -d * s * 0.13, tx = ne[0] + d * k2 * s * 0.04, ty = ne[1] - s * 0.13;
      bras(ph, dk); jambe(ph + 3.1416, dk); trait(x, [cu, [ne[0], ne[1] + s * 0.05]], pe, s * 0.19); trait(x, [[ne[0] - d * s * 0.02, ne[1] + s * 0.07], [cu[0], cu[1] + s * 0.02]], dk, s * 0.02); trait(x, [hi, cu], col, s * 0.18); jambe(ph, pe); bouee(x, [ne[0] + bx, ne[1] + s * 0.02], [hi[0] + bx * 1.25, hi[1] - s * 0.03], s * 0.115, col); trait(x, [[ne[0] + bx * 0.9, ne[1] + s * 0.05], [cu[0] + d * s * 0.07, cu[1]]], "#ffffff", s * 0.022); bras(ph + 3.1416, pe);
      D.disc(x, tx, ty, s * 0.115, pe); x.fillStyle = ch; x.beginPath(); x.arc(tx, ty, s * 0.125, d > 0 ? 2.5 : 3.34, d > 0 ? 6.08 : 6.92); x.closePath(); x.fill(); D.disc(x, tx + d * s * 0.115, ty + s * 0.02, s * 0.024, pe); D.disc(x, tx + d * s * 0.065, ty - s * 0.005, Math.max(0.7, s * 0.016), "#2b2016"); }
    function nage(x, Y, a, b, col, ph, dx, dy, e){ var p = Y.I(a, b, WZ), s = 0.47 * Y.S, m = Math.hypot(dx, dy) || 1, ux = dx / m, uy = dy / m, i, pe = Y.n ? "#c99a78" : "#e5b088"; var pe0 = Y.I(ga(e), 0, WZ), f = D.clamp(Math.hypot(p[0] - pe0[0], p[1] - pe0[1]) / s - 0.44, 0.1, 1); trait(x, [[p[0] - ux * s * 0.5, p[1] - uy * s * 0.5], [p[0] - ux * s * f, p[1] - uy * s * f]], "#ffffff", s * 0.022); function bou(){ bouee(x, [p[0] - ux * s * f, p[1] - uy * s * f], [p[0] - ux * s * (f + 0.34), p[1] - uy * s * (f + 0.34)], s * 0.15, col); } if (f > 0.62) bou(); for (i = -1; i <= 1; i += 2) trait(x, [[p[0] - ux * s * 0.2, p[1] - uy * s * 0.2], [p[0] - ux * s * 1.1 - uy * i * s * 0.26, p[1] - uy * s * 1.1 + ux * i * s * 0.26]], "rgba(255,255,255,.7)", s * 0.045); trait(x, [[p[0] - ux * s * 0.62, p[1] - uy * s * 0.62], [p[0] - ux * s * 0.4, p[1] - uy * s * 0.4]], col, s * 0.17); trait(x, [[p[0] - ux * s * 0.38, p[1] - uy * s * 0.38], [p[0], p[1]]], pe, s * 0.18); if (f <= 0.62) bou();
      [0, 3.1416].forEach(function(o){ var g = ph + o, sy = Math.sin(g); if (sy > 0) trait(x, [[p[0], p[1] - s * 0.05], [p[0] + ux * Math.cos(g) * s * 0.34, p[1] + uy * Math.cos(g) * s * 0.34 - sy * s * 0.30]], o ? D.shade(pe, -0.18) : pe, s * 0.08); }); var hx = p[0] + ux * s * 0.10, hy = p[1] + uy * s * 0.10 - s * 0.07; D.disc(x, hx, hy, s * 0.115, pe); x.fillStyle = Y.n ? "#4b3826" : "#5a3f2a"; x.beginPath(); x.arc(hx, hy, s * 0.122, Math.atan2(-uy, -ux) - 1.75, Math.atan2(-uy, -ux) + 1.75); x.closePath(); x.fill(); }
    function rond(x, Y, a, b, t, col){ for (var i = 0; i < 2; i++){ var u = (t * 0.55 + i / 2) % 1, p = Y.I(a, b, WZ), r = 0.05 + 0.13 * u; x.save(); x.globalAlpha *= 0.8 * (1 - u); x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); x.ellipse(p[0], p[1], r * Y.rx, r * Y.ry, 0, 0, 6.2832); x.stroke(); x.restore(); } }
    function nageur(x, Y, a, b, t, sauve){ var p = Y.I(a, b, WZ), s = 0.45 * Y.S, y = p[1] + Math.sin(t * 2.2) * s * 0.05, pe = "#e9b48a"; rond(x, Y, a, b, t, "#ffffff"); [-1, 1].forEach(function(i){ var g = sauve ? 1.25 : 0.35 + 0.32 * Math.sin(t * 7 + i); trait(x, [[p[0] + i * s * 0.06, y], [p[0] + i * (s * 0.10 + Math.sin(g) * s * 0.24), y - Math.cos(g) * s * 0.34]], pe, s * 0.085); }); D.disc(x, p[0], y - s * 0.10, s * 0.13, pe); x.fillStyle = "#f2b705"; x.beginPath(); x.arc(p[0], y - s * 0.115, s * 0.135, Math.PI, 0); x.fill(); x.fillStyle = "rgba(60,160,210,.55)"; x.beginPath(); x.ellipse(p[0], y + s * 0.03, s * 0.2, s * 0.07, 0, 0, 6.2832); x.fill(); }
    /* chemin : sable puis eau, de 0 à la fraction f */
    function chemin(x, Y, e, cs, ce, w, f, dash){ var P = [], R = [], i, u, b, L1 = Math.hypot(e, DA), L2 = Math.hypot(LG - e, DB), z = (f == null ? 1 : f) * (L1 + L2), f1 = Math.min(1, z / L1), f2 = D.clamp((z - L1) / L2, 0, 1); for (i = 0; i <= 24; i++){ u = i / 24 * f1; b = -DA * (1 - u) * EM; P.push(Y.I(ga(e * u), b, gc(b) + 0.004)); } for (i = 0; i <= 2; i++){ u = i / 2 * f2; R.push(Y.I(ga(D.lerp(e, LG, u)), DB * u * EM, WZ + 0.002)); }
      if (!dash) D.line(x, P, "rgba(255,255,255,.8)", w + 3); D.line(x, P, cs, w, dash); if (f2 > 0){ if (!dash) D.line(x, R, "rgba(255,255,255,.8)", w + 3); D.line(x, R, ce, w, dash); } }
    function vue(W, dk){ /* cadrage : toute la maquette tient entre le titre et la carte, quelle que soit la vue */
      var U = Q.vue(1, 0, 0, dk, orb), L = [], x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; [[a0, b0], [a1, b0], [a1, b1], [a0, b1]].forEach(function(q){ L.push([q[0], q[1], -0.45], [q[0], q[1], 0]); }); L.push([-1.27, -0.86, 0.50], [-1.1, -0.93, 0.58], [0.38, -0.78, 0.31], [1.02, -0.66, 0.31]); L.forEach(function(q){ var p = U.I(q[0], q[1], q[2]); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
      var T = 84, B = HC - 14, s = Math.min((W - 26) / (x1 - x0), (B - T) / (y1 - y0)); return Q.vue(s, W / 2 - s * (x0 + x1) / 2, (T + B) / 2 - s * (y0 + y1) / 2, dk, orb); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t - DT, h = D.titre(t, TI), dk = D.dk(ctx), O = opti(), T = TT(X), d1 = dT(X), pres = T - O.t < 0.02 && Math.abs(X - O.x) < 1.01, course = on && t < 12.2, n1 = function(v){ return D.fx(v, 1); };
      Q.fond(ctx, c.W, c.H); var xa = pres ? " ≈ " : " = ", xt = D.fx(X, 0);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [["x" + (Math.abs(X - Math.round(X)) < 1e-6 ? " = " : " ≈ ") + xt + " m : "], [n1(T) + " s", pres ? OPT : ROU]], pres ? ["c'est le minimum : la tangente à la courbe est horizontale", "minimum : tangente horizontale"] : (function(z){ return [z + " s de trop : entre dans l'eau plus " + (d1 < 0 ? "loin" : "tôt"), z + " s de trop"]; })(T - O.t < 0.05 ? "moins de 0,1" : n1(T - O.t)));
      var Y = G.Y = vue(W, dk), I3 = Y.I, B3 = [ga(LG), DB * EM], dep = on ? D.u(t, 23, 23.5) : 1, tc = (t - TD) * KV, xr = O.x;
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "p", function(x){ plage(x, Y); }); vagues(ctx, Y, T0);
        var obj = [[-1.27, -0.86, function(){ poste(ctx, Y, T0); }], [-0.42, -0.84, function(){ parasol(ctx, Y, -0.42, -0.84, 0.15, "#2f86c9"); }], [0.38, -0.78, function(){ parasol(ctx, Y, 0.38, -0.78, 0.16, "#e0523f"); }], [1.02, -0.66, function(){ parasol(ctx, Y, 1.02, -0.66, 0.14, "#1f9a73"); }]], i, arr = false;
        [-1.2, -0.6, 0, 0.6, 1.2].forEach(function(a, j){ obj.push([a, 0.63, function(){ var z = WZ + 0.01 + 0.008 * Math.sin(T0 * 1.7 + j * 2); Y.bille(ctx, a, 0.63, z + 0.02, 0.035, "#f2b705"); }]); });
        function gens(x, s, col){ var q = pos(x, Math.max(0, s)), r = pos(x, Math.max(0, s) + 0.4), a = ga(q.m), b = q.n * EM, p = I3(a, b, 0), p2 = I3(ga(r.m), r.n * EM, 0), dx = p2[0] - p[0], dy = p2[1] - p[1]; if (q.fin){ arr = true; var nr = Math.hypot(LG - x, DB); a -= 0.13 * (LG - x) / nr; b -= 0.13 * DB / nr; var z = I3(B3[0], B3[1], 0), y = I3(a, b, 0); dx = z[0] - y[0]; dy = z[1] - y[1]; } obj.push([a, b + 0.002, function(){ if (q.eau) nage(ctx, Y, a, b, col, q.fin ? 1.2 : s * 1.1, dx, dy, x); else coureur(ctx, Y, a, b, col, s * 1.25, dx < 0 ? -1 : 1, s <= 0); }]); }
        /* chemins au sol */
        if (course){ var f = D.ease(D.u(t, 1.5, 2.2)); if (f > 0){ chemin(ctx, Y, 60, GRI, GRI, 3, f); chemin(ctx, Y, xr, ROU, ROU, 3, f); } if (t > TD){ gens(60, tc, GRI); gens(xr, tc, ROU); } else gens(60, 0, ROU); }
        else { if (!on || t > 18.5){ chemin(ctx, Y, 60, dk ? "rgba(225,235,250,.6)" : "rgba(86,100,122,.75)", dk ? "rgba(225,235,250,.6)" : "rgba(255,255,255,.85)", 2, 1, [6, 5]); } chemin(ctx, Y, X, "#e08a1e", "#1467a8", mob ? 3.6 : 4.4); }
        /* angles avec la perpendiculaire au bord */
        if (!course && dep > 0.01){ var aP = ga(X), th1 = Math.atan2(X, DA), th2 = Math.atan2(LG - X, DB), R1 = [], R2 = []; ctx.save(); ctx.globalAlpha *= dep; D.line(ctx, [I3(aP, -0.46, 0), I3(aP, -0.12, 0), I3(aP, 0, WZ), I3(aP, 0.42, WZ)], dk ? "#e8eef8" : "#10305c", 1.6, [5, 4]); for (i = 0; i <= 20; i++){ var g1 = th1 * i / 20, g2 = th2 * i / 20, bb = -0.3 * Math.cos(g1); R1.push(I3(aP - 0.3 * Math.sin(g1), bb, gc(bb))); R2.push(I3(aP + 0.24 * Math.sin(g2), 0.24 * Math.cos(g2), WZ)); } D.line(ctx, R1, dk ? "#e8eef8" : "#10305c", 2.4); D.line(ctx, R2, dk ? "#e8eef8" : "#10305c", 2.4); ctx.restore(); G.an = [I3(aP - 0.3 * Math.sin(th1 / 2), -0.3 * Math.cos(th1 / 2), 0), I3(aP + 0.24 * Math.sin(th2 / 2), 0.24 * Math.cos(th2 / 2), WZ), th1, th2]; }
        if (!on || t > 18.5){ var du = T / 5.2, s = on ? (t - 19.8) * du : lib * du; if (on) s = ((s % (T + du)) + T + du) % (T + du); gens(X, on && t < 19.8 ? 0 : s, ROU); }
        nageur(ctx, Y, B3[0], B3[1], T0, arr); Y.trie(ctx, obj); });
      /* le point d'entrée */
      var P = G.P = I3(ga(X), 0, WZ); if (!course){ if (!on) D.appel(ctx, P[0], P[1], 9, "#10305c", T0); D.raw(ctx, function(){ D.disc(ctx, P[0], P[1], 8.5, "#10305c"); D.disc(ctx, P[0], P[1], 5, "#ffffff"); }); }
      var ts = mob ? 13.5 : 14.5, pA = I3(ga(0), -DA * EM, 0.3), pB = I3(B3[0], B3[1], WZ + 0.06), al = on ? 1 - D.u(t, 1.9, 2.2) : 0;
      if (al > 0){ ctx.save(); ctx.globalAlpha *= al; var q1 = I3(-0.55, -0.34, 0), q2 = I3(-0.15, 0.36, WZ); Q.tag(ctx, q1[0], q1[1], [["sable : 5 m/s", SAB, ts]], null, null, W); Q.tag(ctx, q2[0], q2[1], [["eau : 2 m/s", EAU, ts]], null, null, W); Q.tag(ctx, pB[0] + 66, pB[1] + 14, [["nageur", "#10305c", ts]], pB[0] + 12, pB[1], W); ctx.restore(); }
      if (!course){ var ang = on ? t > 23 : false, tx = P[0] + Math.min(46, X * 1.8 - 8), ty = P[1] - 40; if (ang){ ctx.save(); ctx.globalAlpha *= dep; var an = G.an; Q.tag(ctx, an[0][0] + 6, an[0][1] - 34, [[D.fx(an[2] * 57.29578, 0) + "°", "#10305c", ts + 2]], an[0][0], an[0][1] - 2, W); Q.tag(ctx, an[1][0] - 62, an[1][1] - 30, [[D.fx(an[3] * 57.29578, 0) + "°", "#10305c", ts + 2]], an[1][0] - 1, an[1][1] - 1, W); ctx.restore(); } else Q.tag(ctx, tx, ty, [["x" + (Math.abs(X - Math.round(X)) < 1e-6 ? " = " : " ≈ ") + xt + " m", "#10305c", ts]], P[0] + 3, P[1] - 9, W); }
      if (!SFA.studio) orb.conseil(ctx, 96, HC - 18, T0);
      /* ---- la carte ---- */
      var x0 = 14, w0 = W - 28, bx = x0 + 16, bw = w0 - 32, mx = Math.max(TT(0), TT(LG)); Q.carte(ctx, x0, HC, w0, H - HC - 14);
      function barre(y, hb, e, sc, s){ var a = Math.min(s, t1(e)), b = D.clamp(s - t1(e), 0, t2(e)), wa = a * sc, wb = b * sc; D.raw(ctx, function(){ ctx.fillStyle = dk ? "#22324c" : "#eaf0f6"; D.rr(ctx, bx, y, bw, hb, 6); ctx.fill(); ctx.save(); D.rr(ctx, bx, y, Math.max(0.1, wa + wb), hb, 6); ctx.clip(); ctx.fillStyle = SAB; ctx.fillRect(bx, y, wa, hb); ctx.fillStyle = EAU; ctx.fillRect(bx + wa, y, wb, hb); ctx.restore();
          [[bx, wa, a >= t1(e) - 1e-6, "sable ", t1(e)], [bx + wa, wb, b >= t2(e) - 1e-6, "eau ", t2(e)]].forEach(function(z){ if (!z[2]) return; var m = D.pick(ctx, [z[3] + n1(z[4]) + " s", n1(z[4]) + " s", ""], 13.5, 800, z[1] - 10); if (m) D.T(ctx, m, z[0] + z[1] / 2, y + hb / 2 + 0.5, {s:13.5, w:800, c:"#ffffff"}); }); }); return bx + wa + wb; }
      if (course){ var st = D.clamp(tc, 0, 99), sc = bw / 40, L = [[60, "tout droit", GRI, TT(60)], [xr, "plus de sable", ROU, TT(xr)]]; L.forEach(function(z, j){ var y = HC + 20 + j * 76, v = Math.min(st, z[3]), fin = st >= z[3]; D.T(ctx, z[1], bx, y + 10, {s:16, w:800, c:z[2], a:"left"}); D.T(ctx, n1(v) + " s", bx + bw, y + 10, {s:fin ? 21 : 18, w:800, c:fin ? (j ? OPT : z[2]) : D.MUT, a:"right"}); barre(y + 26, 26, z[0], sc, v); }); G.A = null; }
      else { barre(HC + 13, 22, X, bw / mx, on ? 1e3 : Math.min(1e3, lib > 0 ? 1e3 : 1e3)); var stp = D.nice((mx - O.t) / 3.4 + 1e-6), y0 = O.t - 0.2 * (mx - O.t), yt = [], z; for (z = Math.ceil(y0 / stp) * stp; z <= mx * 1.02; z += stp) yt.push([z, D.nz(z, 1)]);
        var A = G.A = graphe(ctx, {L:bx + 34, R:bx + bw - 10, T:HC + 66, B:H - 53, x0:0, x1:100, y0:y0, y1:mx * 1.03, xt:[0, 20, 40, 60, 80, 100].map(function(v){ return [v, "" + v]; }), yt:yt}); D.T(ctx, "temps T (s)", bx, A.T - 16, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, mob ? "entrée x (m)" : "point d'entrée x (m)", A.R + 8, A.B + 28, {s:14, w:700, c:D.MUT, a:"right"});
        var xm = on && t < 18.4 ? (t < 13 ? 0 : X) : 100, K = [], u; for (u = 0; u <= xm + 1e-9; u += 1) K.push([A.X(u), A.Y(TT(u))]); if (xm < 100) K.push([A.X(xm), A.Y(TT(xm))]); if (K.length > 1) D.line(ctx, K, "#1a5fa8", 3.2);
        var ta = on ? D.u(t, 19.4, 20) : 1; if (ta > 0){ var lo = Math.max(0, X - 15), hi = Math.min(100, X + 15); ctx.save(); ctx.globalAlpha *= ta; D.line(ctx, [[A.X(lo), A.Y(T + d1 * (lo - X))], [A.X(hi), A.Y(T + d1 * (hi - X))]], pres ? OPT : ROU, 2.6); ctx.restore(); if (pres || on){ ctx.save(); ctx.globalAlpha *= ta; var tl = "T′(x) = 0", xl = A.X(D.clamp(X, 18, 86)); D.T(ctx, tl, xl, A.Y(T) + 15 < A.B - 6 ? A.Y(T) + 16 : A.Y(T) - 20, {s:14, w:800, c:OPT, halo:true}); ctx.restore(); } }
        var pl = on ? D.u(t, 23.3, 23.8) : pres ? 1 : 0; if (pl > 0){ ctx.save(); ctx.globalAlpha *= pl; D.T(ctx, "sin " + D.fx(Math.atan2(X, DA) * 57.29578, 0) + "°/" + D.nz(s1.value, 1) + " ≈ sin " + D.fx(Math.atan2(LG - X, DB) * 57.29578, 0) + "°/" + D.nz(s2.value, 1), A.L + 8, A.B - 10, {s:14, w:800, c:OPT, a:"left"}); ctx.restore(); }
        var px = A.X(X), py = A.Y(T); if (!on) D.appel(ctx, px, py, 9, "#1a5fa8", T0); D.line(ctx, [[px, A.B], [px, py]], D.BLUE, 1.5, [4, 4]); D.dot(ctx, px, py, pres && (!on || t > 19.4) ? OPT : D.BLUE, 7); }
      V.end();
      /* ---- cases et note ---- */
      var cache = on && t < 8.5, c2 = on && t < 18.5; ro.set(0, cache ? "?" : n1(T) + " s"); ro.set(1, cache ? "?" : n1(O.t) + " s"); ro.set(2, c2 ? "?" : n1(O.x) + " m"); ro.set(3, c2 ? "?" : pres ? (Math.abs(d1) < 5e-4 ? "0" : "≈ 0") : "≈ " + D.fx(d1, 3) + " s/m");
      nt(cache ? "Le sauveteur part à 30 m de l'eau. Le nageur est à 20 m du bord, 100 m plus loin le long de la plage. Course accélérée six fois." : pres ? "Au minimum, T′(x) = 0 : sin θ₁/v₁ = sin θ₂/v₂. La ligne droite (x = 60 m) est plus courte, mais elle prend " + n1(TT(60)) + " s au lieu de " + n1(O.t) + " s." : "Sable : " + n1(t1(X)) + " s ; eau : " + n1(t2(X)) + " s. T′(x) " + (d1 < 0 ? "< 0 : T diminue encore quand x augmente." : "> 0 : T augmente, le minimum est dépassé.") + " Ligne droite (x = 60 m) : " + n1(TT(60)) + " s.", pres && !cache ? "ok" : ""); }
    k.draw(function(){ if (!demo.on) X = sx.value; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; lib = (lib + dt) % 6.4; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c06-sauveteur> */
})();
