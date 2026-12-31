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
var P = SFA.draw.palette, F = SFA.fmt, R2 = Math.SQRT2;
/*@@H:m5-c07-plan*/
var TVD = {
  a:{x:["−∞", "−1", "1", "+∞"], s:["+", "−", "+"], v:["−∞", "2", "−2", "+∞"], z:[0, 1, 1, 0]},
  b:{x:["−∞", "−1", "1", "+∞"], s:["−", "+", "−"], v:["0", "−1/2", "1/2", "0"], z:[0, 1, 1, 0]},
  c:{x:["−∞", "1 − √2", "1", "1 + √2", "+∞"], s:["+", "−", "−", "+"], v:["−∞", "−0,83", "‖", "4,83", "+∞"], z:[0, 1, 2, 1, 0]},
  d:{x:["−2", "−√2", "√2", "2"], s:["−", "+", "−"], v:["0", "−2", "2", "0"], z:[0, 1, 1, 0]}
};
function plTable(c, S, y0, d, s){
  var P = S.draw.palette, ctx = c.ctx, n = d.x.length, lw = 46, W = c.W - 16 - lw, x0 = 8 + lw, cw = W / (n - 1), rows = [y0, y0 + 34, y0 + 66], rh = [34, 32, 74], i;
  S.draw.panel(c, 4, y0 - 6, c.W - 8, 34 + 32 + 74 + 16, {fill:"#fff", stroke:"#e3e7ed", radius:10, shadow:false});
  ctx.save(); ctx.strokeStyle = "#cfd6df"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(8, y0 + 28); ctx.lineTo(c.W - 8, y0 + 28); ctx.moveTo(8, y0 + 62); ctx.lineTo(c.W - 8, y0 + 62); ctx.moveTo(x0 - 6, y0 - 4); ctx.lineTo(x0 - 6, y0 + 144); ctx.stroke(); ctx.restore();
  S.draw.text(c, "x", 8 + lw / 2 - 4, y0 + 12, {size:13, math:true, weight:700, italic:true}); S.draw.text(c, "f′(x)", 8 + lw / 2 - 4, y0 + 46, {size:13, math:true}); S.draw.text(c, "f(x)", 8 + lw / 2 - 4, y0 + 100, {size:13, math:true});
  var X = function(j){ return x0 + 6 + j * (W - 12) / (n - 1); };
  for (i = 0; i < n; i++){
    var isVA = d.z[i] === 2, edge = i === 0 || i === n - 1;
    S.draw.text(c, d.x[i], X(i), y0 + 12, {size:12, math:true, color:edge ? P.grey : P.ink, weight:700});
    if (s >= 4 && d.z[i] === 1) S.draw.text(c, "0", X(i), y0 + 46, {size:13, mono:true, color:P.amber, weight:700});
    if (s >= 4 && isVA){ S.draw.line(c, X(i) - 2, y0 + 30, X(i) - 2, y0 + 142, P.red, 1.4); S.draw.line(c, X(i) + 2, y0 + 30, X(i) + 2, y0 + 142, P.red, 1.4); }
  }
  if (s < 5) return;
  var hi = y0 + 76, lo = y0 + 142, ys = [];
  for (i = 0; i < n; i++){
    var l = d.s[i - 1], r = d.s[i], top;
    if (d.z[i] === 2) { ys.push([lo, hi]); continue; }
    if (i === 0) top = r === "−"; else if (i === n - 1) top = l === "+"; else top = l === "+" && r === "−";
    ys.push([top ? hi : lo, top ? hi : lo]);
  }
  for (i = 0; i < n - 1; i++){
    var sg = d.s[i], mx = (X(i) + X(i + 1)) / 2;
    S.draw.text(c, sg, mx, y0 + 46, {size:17, color:sg === "+" ? P.green : P.red, weight:800});
    var ya = ys[i][1], yb = ys[i + 1][0], ax1 = X(i) + 20, ax2 = X(i + 1) - 20;
    if (i === 0 || d.z[i] !== 2) ax1 = X(i) + 22; if (d.z[i + 1] === 2) ax2 = X(i + 1) - 20;
    S.draw.arrow(c, ax1, ya + (ya < yb ? 8 : -8), ax2, yb + (ya < yb ? -8 : 8), sg === "+" ? P.green : P.red, 2);
  }
  for (i = 0; i < n; i++){
    if (d.z[i] === 2){ S.draw.text(c, "−∞", X(i) - 18, lo, {size:12, math:true}); S.draw.text(c, "+∞", X(i) + 18, hi, {size:12, math:true}); continue; }
    S.draw.text(c, d.v[i], X(i), ys[i][0] + (ys[i][0] === hi ? -2 : 2), {size:12, math:true, weight:700, color:i && i < n - 1 ? (ys[i][0] === hi ? P.red : P.green) : P.ink, bg:"#fff"});
  }
}
/*@@E:m5-c07-plan*/
function clipped(c, ax, fn){ var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip(); fn(); ctx.restore(); }
function tbl(rows){ var h = "<table style='border-collapse:collapse;font-size:13px;margin-top:6px'>"; rows.forEach(function(r){ h += "<tr>" + r.map(function(c, i){ return "<td style='border:1px solid #ccd;padding:3px 7px;" + (i === 0 ? "font-weight:800" : "") + "'>" + c + "</td>"; }).join("") + "</tr>"; }); return h + "</table>"; }

/* 1. Plan d'étude guidé */
var PL = {
  a:{n:"f(x) = x³ − 3x", f:function(x){ return x*x*x - 3*x; }, win:[-3, 3, -6, 6], dom:[[-9, 9]], zeros:[-Math.sqrt(3), 0, Math.sqrt(3)], va:[], lines:[],
     crit:[[-1, 2, "max"], [1, -2, "min"]],
     st:["<b>Domaine :</b> f est un polynôme, définie sur ℝ. <b>Parité :</b> f(−x) = −f(x) : f est impaire, la courbe est symétrique par rapport à l'origine.",
         "<b>Zéros :</b> x³ − 3x = x(x² − 3) = 0 ⇔ x = 0 ou x = ±√3 ≈ ±1,73. Signe : f > 0 sur ]−√3 ; 0[ et ]√3 ; +∞[, f < 0 ailleurs.",
         "<b>Limites :</b> lim<sub>+∞</sub> f = +∞ et lim<sub>−∞</sub> f = −∞ (terme x³). Aucune asymptote (polynôme).",
         "<b>Dérivée :</b> f′(x) = 3x² − 3 = 3(x − 1)(x + 1). Elle s'annule en x = −1 et x = 1.",
         "<b>Signe de f′ :</b> + sur ]−∞ ; −1[, − sur ]−1 ; 1[, + sur ]1 ; +∞[. Maximum local f(−1) = 2, minimum local f(1) = −2.",
         "<b>Points de repère :</b> on place les zéros et les extrema, puis on les relie en respectant les flèches du tableau."],
     tab:[["x", "−∞", "−1", "1", "+∞"], ["f′", "+", "0 −", "0", "+"], ["f", "−∞ ↗", "2 ↘", "−2 ↗", "+∞"]]},
  b:{n:"f(x) = x/(x² + 1)", f:function(x){ return x/(x*x + 1); }, win:[-6, 6, -0.8, 0.8], dom:[[-9, 9]], zeros:[0], va:[], lines:[{m:0, p:0}],
     crit:[[-1, -0.5, "min"], [1, 0.5, "max"]],
     st:["<b>Domaine :</b> x² + 1 > 0 pour tout x : ℝ. <b>Parité :</b> f(−x) = −f(x) : impaire.",
         "<b>Zéros :</b> f(x) = 0 ⇔ x = 0 (seul). Signe de f = signe de x, car x² + 1 > 0.",
         "<b>Limites :</b> degré du numérateur < degré du dénominateur : lim<sub>±∞</sub> f = 0. Asymptote horizontale y = 0 ; la courbe la coupe en x = 0 !",
         "<b>Dérivée :</b> f′(x) = ((x² + 1) − x·2x)/(x² + 1)² = (1 − x²)/(x² + 1)². Elle s'annule en x = ±1.",
         "<b>Signe de f′ :</b> − sur ]−∞ ; −1[, + sur ]−1 ; 1[, − sur ]1 ; +∞[. Minimum local f(−1) = −1/2, maximum local f(1) = 1/2.",
         "<b>Points de repère :</b> l'origine, le minimum (−1 ; −0,5), le maximum (1 ; 0,5) ; la courbe revient vers y = 0 aux deux bouts."],
     tab:[["x", "−∞", "−1", "1", "+∞"], ["f′", "−", "0 +", "0", "−"], ["f", "0 ↘", "−1/2 ↗", "1/2 ↘", "0"]]},
  c:{n:"f(x) = (x² + 1)/(x − 1)", f:function(x){ return Math.abs(x - 1) < 1e-12 ? NaN : (x*x + 1)/(x - 1); }, win:[-6, 8, -8, 12], dom:[[-99, 1], [1, 99]], zeros:[], va:[1], lines:[{m:1, p:1}],
     crit:[[1 - R2, 2 - 2*R2, "max"], [1 + R2, 2 + 2*R2, "min"]],
     st:["<b>Domaine :</b> x − 1 ≠ 0 : ℝ \\ {1}. Le domaine n'est pas symétrique par rapport à 0 : f n'est ni paire ni impaire.",
         "<b>Zéros :</b> x² + 1 > 0 : le numérateur ne s'annule jamais, f n'a pas de zéro. Signe de f = signe de x − 1 : négatif pour x < 1, positif pour x > 1.",
         "<b>Limites :</b> en 1⁺ : 2/0⁺ = +∞ ; en 1⁻ : 2/0⁻ = −∞ : asymptote verticale x = 1. En ±∞ : f(x) = x + 1 + 2/(x − 1), asymptote oblique y = x + 1 (courbe au-dessus pour x > 1, en dessous pour x < 1).",
         "<b>Dérivée :</b> f′(x) = (2x(x − 1) − (x² + 1))/(x − 1)² = (x² − 2x − 1)/(x − 1)². Zéros : x = 1 ± √2 ≈ 2,41 et −0,41.",
         "<b>Signe de f′ :</b> + sur ]−∞ ; 1 − √2[, − sur ]1 − √2 ; 1[ et ]1 ; 1 + √2[, + sur ]1 + √2 ; +∞[. Maximum local f(1 − √2) = 2 − 2√2 ≈ −0,83, minimum local f(1 + √2) = 2 + 2√2 ≈ 4,83.",
         "<b>Points de repère :</b> les deux extrema, l'asymptote verticale x = 1 et l'oblique y = x + 1 encadrent les deux branches."],
     tab:[["x", "−∞", "1 − √2", "1", "1 + √2", "+∞"], ["f′", "+", "0 −", "‖ −", "0 +", ""], ["f", "−∞ ↗", "−0,83 ↘", "−∞ ‖ +∞ ↘", "4,83 ↗", "+∞"]]},
  d:{n:"f(x) = x·√(4 − x²)", f:function(x){ return Math.abs(x) <= 2 ? x * Math.sqrt(4 - x*x) : NaN; }, win:[-3, 3, -2.8, 2.8], dom:[[-2, 2]], zeros:[-2, 0, 2], va:[], lines:[],
     crit:[[-R2, -2, "min"], [R2, 2, "max"]],
     st:["<b>Domaine :</b> 4 − x² ≥ 0 ⇔ x ∈ [−2 ; 2]. <b>Parité :</b> f(−x) = −f(x) : impaire.",
         "<b>Zéros :</b> f(x) = 0 ⇔ x = 0 ou 4 − x² = 0, soit x ∈ {−2 ; 0 ; 2}. Signe de f = signe de x sur ]−2 ; 2[.",
         "<b>Limites :</b> le domaine est borné : pas de limite en ±∞, donc aucune asymptote. Aux bornes f(±2) = 0.",
         "<b>Dérivée :</b> f′(x) = √(4 − x²) − x²/√(4 − x²) = (4 − 2x²)/√(4 − x²) sur ]−2 ; 2[. Zéros : x = ±√2 ≈ ±1,41. Aux deux bornes, f′ tend vers −∞ (numérateur −4, dénominateur → 0⁺) : tangentes verticales en ±2.",
         "<b>Signe de f′ :</b> − sur ]−2 ; −√2[, + sur ]−√2 ; √2[, − sur ]√2 ; 2[. Minimum f(−√2) = −2, maximum f(√2) = 2.",
         "<b>Points de repère :</b> (−2 ; 0), (−√2 ; −2), (0 ; 0), (√2 ; 2), (2 ; 0) : la courbe est une sorte de « S » couché."],
     tab:[["x", "−2", "−√2", "√2", "2"], ["f′", "−", "0 +", "0 −", ""], ["f", "0 ↘", "−2 ↗", "2 ↘", "0"]]}
};
SFA.sim({
  id:"m5-c07-plan", ch:"c07", tag:"Méthode",
  titre:"Le plan d'étude : la courbe se construit étape par étape",
  resume:"Domaine, zéros, limites, dérivée, tableau : chaque étape ajoute un morceau du dessin.",
  but:"Avance étape par étape (boutons, curseur ou pastilles en haut du dessin). À chaque étape, regarde ce qui apparaît sur le graphique et dans le tableau de variations. Seule la dernière étape trace la courbe complète.",
  aRetenir:"Plan : 1) domaine et parité ; 2) zéros et signe ; 3) limites et asymptotes ; 4) dérivée ; 5) signe de f′ et tableau de variations ; 6) points de repère ; 7) tracé. Le tableau et la courbe doivent raconter la même histoire.",
  piege:"Ne place pas une asymptote verticale sans calculer les limites de chaque côté, et n'oublie pas un zéro de f′ : chaque oubli fausse le tableau et donc la courbe.",
  build:function(k, S){
    var c = k.canvas(535);
    var sel = k.select("Fonction", Object.keys(PL).map(function(q){ return [q, PL[q].n]; }), "a");
    var st = k.slider("Étape", 1, 7, 1, 1, "/ 7");
    var auto = k.loop(function(dt, t){ if (!auto._acc) auto._acc = 0; auto._acc += dt; if (auto._acc > 1.4){ auto._acc = 0; if (st.value >= 7){ auto.pause(); } else st.set(st.value + 1); k.redraw(); } });
    k.button("◀ Précédente", function(){ auto.pause(); st.set(Math.max(1, st.value - 1)); });
    k.button("Suivante ▶", function(){ auto.pause(); st.set(Math.min(7, st.value + 1)); }, true);
    k.button("↻ Dérouler", function(){ st.set(1); auto._acc = 0; auto.play(); });
    var nt = k.note("", "ok");
    var NAMES = ["Domaine", "Zéros", "Limites", "Dérivée", "Variations", "Repères", "Tracé"], pills = [];
    c.pointer(function(type, p){ if (type === "down"){ pills.forEach(function(q){ if (p.x >= q.x && p.x <= q.x + q.w && p.y >= 4 && p.y <= 34){ auto.pause(); st.set(q.i); k.redraw(); } }); } });
    sel.el.addEventListener("change", function(){ st.set(1); });
    k.draw(function(){
      var d = PL[sel.value], s = st.value, w = d.win; c.clear();
      /* pastilles d'étapes */
      pills = []; var pw = (c.W - 8) / 7, ctx = c.ctx;
      NAMES.forEach(function(nm, i){
        var on = i + 1 === s, done = i + 1 < s, px = 4 + i * pw;
        pills.push({x:px, w:pw, i:i + 1});
        S.draw.panel(c, px + 1.5, 5, pw - 3, 28, {fill:on ? P.acc : done ? S.draw.tint(P.acc, 0.12) : "#f3f5f8", stroke:on ? P.acc : "#e3e7ed", radius:8, shadow:false});
        S.draw.text(c, pw > 56 ? (i + 1) + " " + nm : String(i + 1), px + pw / 2, 20, {size:pw > 56 ? 11 : 13, color:on ? "#fff" : done ? P.acc : P.grey, weight:800});
      });
      var gb = 332, ax = S.draw.axes(c, {x0:w[0], x1:w[1], y0:w[2], y1:w[3], xl:"x", yl:"y", t:46, b:c.H - gb, l:40});
      var lo = w[0], inD = d.dom;
      ctx.save(); ctx.fillStyle = "rgba(138,149,163,.22)"; var cur = lo;
      inD.slice().sort(function(a, b){ return a[0] - b[0]; }).forEach(function(iv){ if (iv[0] > cur) ctx.fillRect(ax.X(cur), ax.T, ax.X(Math.min(iv[0], w[1])) - ax.X(cur), ax.B - ax.T); cur = Math.max(cur, iv[1]); });
      if (cur < w[1]) ctx.fillRect(ax.X(cur), ax.T, ax.X(w[1]) - ax.X(cur), ax.B - ax.T);
      ctx.restore();
      if (sel.value === "c" && s >= 1) S.draw.line(c, ax.X(1), ax.T, ax.X(1), ax.B, P.grey, 1.2, [3, 3]);
      if (s >= 2) d.zeros.forEach(function(z){ S.draw.dot(c, ax.X(z), ax.Y(0), 6, P.amber); });
      if (s >= 3){ d.va.forEach(function(x){ S.draw.line(c, ax.X(x), ax.T, ax.X(x), ax.B, P.red, 1.6, [6, 5]); }); d.lines.forEach(function(l){ S.draw.line(c, ax.L, ax.Y(l.m * w[0] + l.p), ax.R, ax.Y(l.m * w[1] + l.p), P.violet, 1.6, [6, 5]); }); }
      if (s >= 4) d.crit.forEach(function(q){ S.draw.line(c, ax.X(q[0]), ax.Y(0), ax.X(q[0]), ax.Y(q[1]), P.light, 1.2, [3, 3]); });
      if (s >= 5) d.crit.forEach(function(q){ S.draw.dot(c, ax.X(q[0]), ax.Y(q[1]), 6, q[2] === "max" ? P.red : P.green); clipped(c, ax, function(){ S.draw.line(c, ax.X(q[0]) - 18, ax.Y(q[1]), ax.X(q[0]) + 18, ax.Y(q[1]), q[2] === "max" ? P.red : P.green, 2); }); });
      if (s === 6){
        var pts = d.zeros.map(function(z){ return [z, 0]; }).concat(d.crit.map(function(q){ return [q[0], q[1]]; })).sort(function(a, b){ return a[0] - b[0]; });
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = P.grey; ctx.beginPath(); pts.forEach(function(p, i){ var cut = i && d.va.some(function(v){ return v > pts[i - 1][0] && v < p[0]; }); if (i && !cut) ctx.lineTo(ax.X(p[0]), ax.Y(p[1])); else ctx.moveTo(ax.X(p[0]), ax.Y(p[1])); }); ctx.stroke(); ctx.restore();
      }
      if (s < 7) S.draw.fn(c, ax, d.f, "rgba(31,75,158,.12)", 3, [2, 5]);
      S.draw.label(c, d.n, ax.L + 10, ax.T + 14, {color:P.acc, align:"left", size:12, math:true});
      if (s === 7){ S.draw.fn(c, ax, d.f, P.acc, 3); }
      var leg = [];
      if (s >= 2) leg.push([P.amber, "zéros"]); if (s >= 3 && (d.va.length || d.lines.length)) leg.push([P.red, "asymptotes", true]); if (s >= 5) leg.push([P.green, "extrema"]);
      if (leg.length) S.draw.legend(c, leg, ax.R - 118, ax.T + 4);
      plTable(c, S, gb + 22, TVD[sel.value], s);
      nt.set("<b>Étape " + s + " / 7.</b> " + (s <= 6 ? d.st[s - 1] : "<b>Tracé :</b> on relie les points de repère par une courbe lisse qui respecte les variations et les asymptotes. Contrôle : les extrema du tableau sont bien aux sommets de la courbe."), "ok");
    });
  }
});

/* 2. f' dessinée -> f */
var KX = [-2, -1, 0, 1, 2];
var PRE = {A:[2, 1, 0, -1, -2], B:[1.5, -0.5, -1.5, -0.5, 1.5], C:[1, 1.5, 1, 0.5, 1], D:[1, 0, 1, 0.5, 1]};
SFA.sim({
  id:"m5-c07-f-fprime", ch:"c07", tag:"Classique",
  titre:"Dessine f′, obtiens les variations de f",
  resume:"Déplace les points de f′ : le tableau de variations de f se remplit.",
  but:"Fais glisser les cinq points rouges de la courbe de f′ (en haut). En bas, f est reconstruite (avec f(−2) = 0) et le tableau de variations s'écrit tout seul.",
  aRetenir:"Là où f′ > 0, f monte ; là où f′ < 0, f descend ; un extremum de f est un zéro de f′ <b>où le signe change</b>. Si f′ touche l'axe sans le traverser, il n'y a pas d'extremum.",
  piege:"La courbe de f′ n'est pas la courbe de f : un point haut de f′ n'est pas un maximum de f. Seul le signe de f′ commande les variations de f.",
  build:function(k, S){
    var c1 = k.canvas(220), c2 = k.canvas(240);
    var ys = PRE.B.slice(), ax1, ax2, drag = -1;
    k.seg("Départ", [["A", "Un maximum"], ["B", "Deux extrema"], ["C", "Toujours croissante"], ["D", "Touche l'axe"]], "B", function(v){ ys = PRE[v].slice(); });
    var nt = k.note("", "ok");
    c1.pointer(function(type, p){
      if (type === "down"){ var best = 0, bd = 1e9; KX.forEach(function(x, i){ var dd = Math.abs(ax1.X(x) - p.x); if (dd < bd){ bd = dd; best = i; } }); drag = best; }
      if ((type === "down" || type === "drag") && drag >= 0){ ys[drag] = Math.max(-3, Math.min(3, Math.round(ax1.iy(p.y) * 10) / 10)); k.redraw(); }
      if (type === "up") drag = -1;
    });
    function fp(x){ var i = Math.max(0, Math.min(3, Math.floor(x + 2 - 1e-12))); var t = x - KX[i]; return ys[i] * (1 - t) + ys[i + 1] * t; }
    k.draw(function(){
      c1.clear(); c2.clear();
      var N = 400, fv = [0], i, h = 4 / N;
      for (i = 1; i <= N; i++){ var x0 = -2 + (i - 1) * h, x1 = x0 + h; fv.push(fv[i - 1] + (fp(x0 + 1e-12) + fp(x1 - 1e-12)) / 2 * h); }
      var lo = Math.min.apply(null, fv), hi = Math.max.apply(null, fv), pad = (hi - lo) * 0.15 + 0.3;
      ax1 = S.draw.axes(c1, {x0:-2.4, x1:2.4, y0:-3.3, y1:3.3, xl:"x", yl:"f′", stepX:1, stepY:1, b:26});
      ax2 = S.draw.axes(c2, {x0:-2.4, x1:2.4, y0:lo - pad, y1:hi + pad, xl:"x", yl:"f", stepX:1, b:26});
      c1.ctx.beginPath(); KX.forEach(function(x, j){ if (j) c1.ctx.lineTo(ax1.X(x), ax1.Y(ys[j])); else c1.ctx.moveTo(ax1.X(x), ax1.Y(ys[j])); }); c1.ctx.strokeStyle = P.red; c1.ctx.lineWidth = 2.4; c1.ctx.stroke();
      KX.forEach(function(x, j){ S.draw.dot(c1, ax1.X(x), ax1.Y(ys[j]), 8, P.red); });
      c2.ctx.beginPath(); fv.forEach(function(v, j){ var x = -2 + j * h; if (j) c2.ctx.lineTo(ax2.X(x), ax2.Y(v)); else c2.ctx.moveTo(ax2.X(x), ax2.Y(v)); }); c2.ctx.strokeStyle = P.acc; c2.ctx.lineWidth = 2.6; c2.ctx.stroke();
      /* points critiques */
      var cr = [], j;
      for (j = 0; j < 4; j++){ if (ys[j] * ys[j + 1] < 0) cr.push({x:KX[j] + ys[j] / (ys[j] - ys[j + 1]), type:ys[j] > 0 ? "max" : "min"}); }
      for (j = 1; j < 4; j++){ if (Math.abs(ys[j]) < 1e-9){ if (ys[j - 1] * ys[j + 1] < 0) cr.push({x:KX[j], type:ys[j - 1] > 0 ? "max" : "min"}); else if (ys[j - 1] * ys[j + 1] > 0) cr.push({x:KX[j], type:"none"}); } }
      cr.sort(function(a, b){ return a.x - b.x; });
      var fat = function(x){ var idx = Math.round((x + 2) / h); return fv[Math.max(0, Math.min(N, idx))]; };
      cr.forEach(function(q){ if (q.type !== "none") S.draw.dot(c2, ax2.X(q.x), ax2.Y(fat(q.x)), 6, q.type === "max" ? P.red : P.green); else S.draw.dot(c2, ax2.X(q.x), ax2.Y(fat(q.x)), 5, P.amber); });
      var bounds = [-2].concat(cr.map(function(q){ return q.x; })).concat([2]);
      var cols = [["x", "f′", "f"], ["−2", "", F(fv[0], 2)]];
      for (j = 0; j < bounds.length - 1; j++){
        var v3 = fp((bounds[j] + bounds[j + 1]) / 2);
        cols.push(["", v3 > 1e-9 ? "+" : v3 < -1e-9 ? "−" : "0", v3 > 1e-9 ? "↗" : v3 < -1e-9 ? "↘" : "→"]);
        if (j < cr.length) cols.push([F(cr[j].x, 2), "0", cr[j].type === "none" ? "pas d'extremum" : (cr[j].type === "max" ? "max " : "min ") + F(fat(cr[j].x), 2)]);
      }
      cols.push(["2", "", F(fv[N], 2)]);
      var tb = tbl([0, 1, 2].map(function(r){ return cols.map(function(cc){ return cc[r]; }); }));
      var flat = false; for (j = 0; j < 4; j++) if (Math.abs(ys[j]) < 1e-9 && Math.abs(ys[j + 1]) < 1e-9) flat = true;
      nt.set((flat ? "<b>Attention :</b> f′ = 0 sur tout un intervalle, donc f y est constante ; le tableau ci-dessous ne détecte pas d'extremum sur ce palier.<br>" : "") + "f(−2) = 0 est imposé : f est connue à une constante près, mais ses variations ne changent pas.<br><b>Tableau de variations construit à partir du signe de f′ :</b>" + tb + (cr.length ? "" : "<br>f′ ne s'annule pas en changeant de signe : f est strictement monotone."), "ok");
    });
  }
});

/* 3. Appariement f / f' */
var BK = [
  {f:function(x){ return x*x*x/3 - x; }, d:function(x){ return x*x - 1; }, cr:"un maximum local en x = −1 et un minimum local en x = 1"},
  {f:function(x){ return -x*x*x/3 + x; }, d:function(x){ return -x*x + 1; }, cr:"un minimum local en x = −1 et un maximum local en x = 1"},
  {f:function(x){ return Math.pow(x, 4)/4 - x*x/2; }, d:function(x){ return x*x*x - x; }, cr:"des minimums locaux en x = ±1 et un maximum local en x = 0"},
  {f:function(x){ return x*x/2 - x; }, d:function(x){ return x - 1; }, cr:"un minimum en x = 1"},
  {f:function(x){ return 1/(1 + x*x); }, d:function(x){ return -2*x/Math.pow(1 + x*x, 2); }, cr:"un maximum en x = 0"},
  {f:function(x){ return 2*x/(1 + x*x); }, d:function(x){ return 2*(1 - x*x)/Math.pow(1 + x*x, 2); }, cr:"un minimum local en x = −1 et un maximum local en x = 1"}
];
/* <v8 m5-c07-appariement> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (01/01/2027) : une voiture roule sur la courbe de f ; sa pente, reportée point par point sous la route, dessine f′ ; il faut dire laquelle des trois courbes A, B, C est f′ */
var nz = function(v, d){ return D.nz(Math.abs(v) < 0.005 ? 0 : v, d == null ? 2 : d); };
/* f, dérivée d, domaine [a ; b], zéros z de f′ (−1 : creux, 1 : sommet), graduations de f, demi-hauteur M du graphe de f′, w : abscisse où comparer à −f′ ; leurres : n = −f′, f = f elle-même, s = f′ décalée */
var RT = [
  {t: "une bosse, puis un creux", f: function(x){ return x * x * x / 3 - x; }, d: function(x){ return x * x - 1; }, a: -1.7, b: 1.7, z: [[-1, 1], [1, -1]], M: 2, w: 0, o: "ndf", ex: "f(x) = x³/3 − x, donc f′(x) = x² − 1"},
  {t: "un creux, puis une bosse", f: function(x){ return x - x * x * x / 3; }, d: function(x){ return 1 - x * x; }, a: -1.7, b: 1.7, z: [[-1, -1], [1, 1]], M: 2, w: 0, o: "dsn", dx: 0.5, ex: "f(x) = −x³/3 + x, donc f′(x) = −x² + 1"},
  {t: "deux creux, une bosse", f: function(x){ return Math.pow(x, 4) / 4 - x * x / 2; }, d: function(x){ return x * x * x - x; }, a: -1.35, b: 1.35, z: [[-1, -1], [0, 1], [1, -1]], M: 1.2, w: 0.6, o: "fnd", ex: "f(x) = x⁴/4 − x²/2, donc f′(x) = x³ − x"},
  {t: "un seul creux", f: function(x){ return x * x / 2 - x; }, d: function(x){ return x - 1; }, a: -0.8, b: 2.8, z: [[1, -1]], M: 2, w: 2, o: "nsd", dx: 1, ex: "f(x) = x²/2 − x, donc f′(x) = x − 1"},
  {t: "une seule bosse", f: function(x){ return 1 / (1 + x * x); }, d: function(x){ return -2 * x / Math.pow(1 + x * x, 2); }, a: -2.4, b: 2.4, z: [[0, 1]], M: 1.15, w: 0.6, o: "dfn", ex: "f(x) = 1/(1 + x²), donc f′(x) = −2x/(1 + x²)²"},
  {t: "un creux et une bosse, larges", f: function(x){ return 2 * x / (1 + x * x); }, d: function(x){ return 2 * (1 - x * x) / Math.pow(1 + x * x, 2); }, a: -3, b: 3, z: [[-1, -1], [1, 1]], M: 2.2, w: 0, o: "sdn", dx: 1, ex: "f(x) = 2x/(1 + x²), donc f′(x) = 2(1 − x²)/(1 + x²)²"}
];
RT.forEach(function(r){ r.bon = r.o.indexOf("d"); r.g = r.o.split("").map(function(q){ return q === "d" ? r.d : q === "f" ? r.f : q === "n" ? function(x){ return -r.d(x); } : function(x){ return r.d(x - r.dx); }; });
  var v = r.z.map(function(q){ return "x = " + D.nz(q[0], 1); }); r.zt = v.length === 1 ? v[0] : v.slice(0, -1).join(", ") + " et " + v[v.length - 1]; r.tt = r.z.every(function(q){ return q[1] < 0; }) ? "au creux de f" : r.z.every(function(q){ return q[1] > 0; }) ? "au sommet de f" : "aux sommets et creux de f"; });
SFA.sim({
  id: "m5-c07-appariement", ch: "c07", tag: "Lecture graphique",
  titre: "Quelle courbe est f′ ? La voiture mesure la pente",
  resume: "Une voiture roule sur la courbe de f : sa pente dessine f′. Laquelle des trois courbes est la bonne ?",
  but: "La route est la courbe de f. Fais rouler la voiture (glisse-la) : sa pente est reportée en dessous. Puis touche A, B ou C, la courbe de f′. Essaie d'abord de répondre sans rouler : où f a-t-elle un sommet ou un creux ? Où monte-t-elle ?",
  aRetenir: "f′(x) est la pente de la tangente à la courbe de f. f′ est positive là où f est croissante, négative là où f est décroissante, et f′ vaut 0 aux abscisses des sommets et des creux de f. Pour reconnaître f′, vérifie les zéros, puis les signes.",
  piege: "Ne choisis pas la courbe qui « ressemble » à f : f et f′ n'ont en général pas la même forme. Une courbe qui a les bons zéros mais les signes inversés n'est pas f′ : ici, c'est −f′.",
  build: function(k, S){
    var VH = 620, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 24.8, PL = {};
    var st = {r: 0, x: -1.7, lo: -1.7, hi: -1.7, sel: -1, el: [0, 0, 0], T: 0, wake: 5, drag: false, but: null, vit: 0};
    var sR = k.select("La route (courbe de f)", RT.map(function(r, i){ return [String(i), "Route " + (i + 1) + " : " + r.t]; }), "0", function(v){ stop(); route(+v); });
    var sS = k.seg("La courbe de f′ est", [["-1", "?"], ["0", "A"], ["1", "B"], ["2", "C"]], "-1", function(v){ stop(); choix(+v); });
    k.button("Faire rouler la voiture", function(){ stop(); var r = RT[st.r]; st.x = st.lo = st.hi = r.a; st.but = r.b; st.vit = (r.b - r.a) / 7; }, true);
    k.button("Route suivante", function(){ stop(); route((st.r + 1) % RT.length); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Position x", "Pente f′(x)", "f en x", "Courbe de f′"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.x = Math.round(st.x * 20) / 20; st.lo = Math.min(st.lo, st.x); st.hi = Math.max(st.hi, st.x); } demo.stop(); st.but = null; }
    function route(i){ var r = RT[i]; st.r = i; st.x = st.lo = st.hi = r.a; st.sel = -1; st.el = [0, 0, 0]; st.but = null; sR.set(String(i)); sS.set("-1"); }
    /* une réponse : juste, la voiture refait toute la route ; fausse, elle va là où la courbe choisie contredit la pente */
    function choix(i){ var r = RT[st.r]; if (i >= 0 && st.sel === i) return; st.sel = i; sS.set(String(i)); st.but = null; if (i < 0) return; if (i === r.bon){ st.x = st.lo = st.hi = r.a; st.but = r.b; st.vit = (r.b - r.a) / 6; } else { st.el[i] = 1; st.but = r.o.charAt(i) === "n" ? r.w : r.z[0][0]; st.vit = Math.max(0.6, Math.abs(st.but - st.x) / 1.1); } }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function cle(t, K){ for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], K[i][2] ? D.ease(D.u(t, K[i - 1][0], K[i][0])) : D.u(t, K[i - 1][0], K[i][0])); return K[K.length - 1][1]; }
    function drive(t){ st.r = 0; st.x = cle(t, [[0.5, -1.7], [5.5, -1], [11.2, -1], [14.9, 1, 1], [16.6, 1], [20.4, 1.7], [21.4, 1.7], [24.6, 0, 1]]); st.lo = -1.7; st.hi = t < 20.4 ? st.x : 1.7; st.el = [t >= 3.6 ? 1 : 0, 0, t >= 7.3 ? 1 : 0]; st.sel = t >= 9.4 ? 1 : -1; st.but = null; if (sR.value !== "0") sR.set("0"); if (+sS.value !== st.sel) sS.set(String(st.sel)); }
    function titre(t){ return D.titre(t, [[0, "Laquelle est f′ : A, B ou C ?", ["la route est la courbe de f, sa pente est f′(x)"]], [1.7, [["La route monte : f′ > 0", D.GREEN]], ["la pente de la voiture est reportée en dessous", "sa pente est reportée en dessous"]],
        [3.6, [["A est négative : éliminée", D.RED]], ["f monte ici, f′ doit être au-dessus de 0"]], [5.6, "Au sommet : f′(−1) = 0", ["la route est à plat : f′ coupe l'axe en x = −1"]],
        [7.3, [["C n'y vaut pas 0 : éliminée", D.RED]], ["en x = −1, au sommet de f, C vaut environ 0,67", "au sommet de f, C vaut environ 0,67"]], [9.4, [["B est la courbe de f′", D.GREEN]], ["la seule qui est positive, puis vaut 0 au sommet", "positive, puis 0 au sommet de f"]],
        [11.6, [["La route descend : f′ < 0", D.RED]], ["entre −1 et 1, B passe sous l'axe"]], [14.9, "Au creux : f′(1) = 0", ["encore à plat : B recoupe l'axe en x = 1"]], [17.2, [["La route remonte : f′ > 0", D.GREEN]], ["après x = 1, B repasse au-dessus de l'axe"]],
        [20.8, [["Le piège : C, c'était f", D.OTX]], ["f′ n'a pas la forme de f : elle donne sa pente", "f′ n'a pas la forme de f, c'est sa pente"]]]); }
    /* ---- gestes : la voiture se glisse sur la route ou sous la route ; A, B, C se touchent ---- */
    function aimant(x){ var r = RT[st.r]; x = D.clamp(Math.round(x * 20) / 20, r.a, r.b); r.z.forEach(function(q){ if (Math.abs(x - q[0]) < 0.045 * (r.b - r.a) / 3.4) x = q[0]; }); return x; }
    c.pointer(function(type, q){ var p = V.pt(q), i, on = -1; if (!G.a) return; for (i = 0; i < 3; i++) if (D.inBox(G.pad[i], p, 2) || G.let[i] && Math.hypot(p.x - G.let[i][0], p.y - G.let[i][1]) < 16) on = i; var zx = on < 0 && p.y > 88 && p.y < G.a.B + 16;
      if (type === "move"){ c.cv.style.cursor = on >= 0 ? "pointer" : zx ? "ew-resize" : "default"; return; } if (type === "down"){ if (on >= 0){ stop(); choix(on); k.redraw(); return; } if (zx){ stop(); st.drag = st.vu = true; } }
      if (type === "up"){ st.drag = false; k.redraw(); return; } if (!st.drag) return; st.x = aimant(G.a.ix(p.x)); st.lo = Math.min(st.lo, st.x); st.hi = Math.max(st.hi, st.x); k.redraw(); });
    /* ---- voiture de profil : (x, y) = sol sous le milieu, L = longueur, an = inclinaison, rot = angle des roues ---- */
    function voiture(ctx, x, y, L, an, rot){ D.raw(ctx, function(){ var r = L * 0.098, j; function tr(P){ ctx.beginPath(); P.forEach(function(q, n){ if (!n) ctx.moveTo(q[0] * L, q[1] * L); else if (q.length > 2) ctx.quadraticCurveTo(q[0] * L, q[1] * L, q[2] * L, q[3] * L); else ctx.lineTo(q[0] * L, q[1] * L); }); ctx.closePath(); }
      ctx.save(); ctx.translate(x, y); ctx.rotate(an);
      tr([[-0.485, -0.085], [-0.5, -0.21, -0.47, -0.245], [-0.4, -0.26], [-0.3, -0.405, -0.17, -0.412], [0.02, -0.415], [0.1, -0.415, 0.24, -0.26], [0.41, -0.232, 0.47, -0.19], [0.505, -0.16, 0.49, -0.085]]); ctx.fillStyle = D.lin(ctx, 0, -L * 0.42, 0, -L * 0.07, [[0, "#ff8a72"], [0.45, "#d8412f"], [1, "#9c2419"]]); ctx.fill(); ctx.strokeStyle = "rgba(70,15,10,.45)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = D.lin(ctx, 0, -L * 0.38, 0, -L * 0.26, [[0, "#dbe8f6"], [1, "#86a3c4"]]); tr([[-0.345, -0.263], [-0.27, -0.37, -0.17, -0.378], [-0.07, -0.38], [-0.07, -0.263]]); ctx.fill(); tr([[-0.04, -0.263], [-0.04, -0.38], [0.02, -0.381], [0.08, -0.378, 0.185, -0.263]]); ctx.fill();
      D.rr(ctx, L * 0.42, -L * 0.2, L * 0.06, L * 0.04, 2); ctx.fillStyle = "#fff1c4"; ctx.fill(); D.rr(ctx, -L * 0.49, -L * 0.105, L * 0.98, L * 0.035, 2); ctx.fillStyle = "#3a4658"; ctx.fill();
      [-0.295, 0.305].forEach(function(o){ var a, xx = o * L, yy = -r; D.disc(ctx, xx, yy, r * 1.14, "#27303f"); D.disc(ctx, xx, yy, r * 0.62, "#d5dbe3"); ctx.strokeStyle = "#5d6877"; ctx.lineWidth = 1.2; ctx.beginPath(); for (j = 0; j < 3; j++){ a = rot + j * 1.0472; ctx.moveTo(xx - Math.cos(a) * r * 0.55, yy - Math.sin(a) * r * 0.55); ctx.lineTo(xx + Math.cos(a) * r * 0.55, yy + Math.sin(a) * r * 0.55); } ctx.stroke(); }); ctx.restore(); }); }
    /* place des lettres : là où la courbe est la plus loin des deux autres ; mémorisée par route et largeur */
    function lettres(r, a, key){ if (PL[key]) return PL[key]; var P = r.g.map(function(g){ var o = [], i, x, y; for (i = 0; i <= 90; i++){ x = r.a + (r.b - r.a) * i / 90; y = a.Y(g(x)); o.push([a.X(x), y]); } return o; }), out = [];
      P.forEach(function(o, i){ var best = -1, w = null; o.forEach(function(q, n){ if (n < 5 || n > 85 || q[1] < a.T + 14 || q[1] > a.B - 14) return; var m = Math.min(60, Math.abs(q[1] - a.Y(0)) * 1.3); P.forEach(function(o2, j){ if (j !== i) o2.forEach(function(q2){ m = Math.min(m, Math.hypot(q[0] - q2[0], q[1] - q2[1])); }); }); out.forEach(function(l){ m = Math.min(m, Math.hypot(q[0] - l[0], q[1] - l[1])); }); if (m > best){ best = m; w = q; } }); out.push(w || [a.L + 30 + 40 * i, a.T + 16]); }); return (PL[key] = out); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, r = RT[st.r], x = st.x, p = r.d(x), nul = Math.abs(p) < 0.005, i, n, CO = [D.BLUE, D.VI, D.ORANGE], CT = [D.BLUE, D.VI, D.OTX], sel = st.sel, bon = sel === r.bon, cs = nul ? D.INK : p > 0 ? D.GREEN : D.RED, ve = sel >= 0 && !bon ? r.g[sel](x) : 0;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (sel < 0) D.head(ctx, W, "Laquelle est f′ : A, B ou C ?", ["glisse la voiture : sa pente est f′(x)"]);
      else if (bon) D.head(ctx, W, [["ABC".charAt(sel) + " est la courbe de f′", D.GREEN]], ["elle vaut 0 en " + r.zt + ", " + r.tt, "elle vaut 0 en " + r.zt]);
      else D.head(ctx, W, [["ABC".charAt(sel) + " n'est pas f′", D.RED]], Math.abs(ve - p) < 0.03 ? ["ici les deux se croisent : déplace la voiture"] : ["en x = " + nz(x) + ", la pente vaut " + nz(p) + ", mais " + "ABC".charAt(sel) + " vaut " + nz(ve), "x = " + nz(x) + " : pente " + nz(p) + ", mais " + "ABC".charAt(sel) + " vaut " + nz(ve)]);
      /* ---- la route : la courbe de f ---- */
      var L = 46, R = W - 44, y0 = 90, hs = 202, yb = y0 + hs, F0 = Infinity, F1 = -Infinity, X = function(v){ return L + (v - r.a) / (r.b - r.a) * (R - L); }; for (i = 0; i <= 60; i++){ var fv = r.f(r.a + (r.b - r.a) * i / 60); F0 = Math.min(F0, fv); F1 = Math.max(F1, fv); }
      var Y = function(v){ return yb - 28 - (v - F0) / (F1 - F0) * (hs - 122); }, ix = function(px){ return r.a + (px - L) / (R - L) * (r.b - r.a); }, sol = function(px){ return Y(r.f(ix(px))); };
      D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, yb, dk ? [[0, "#17253d"], [1, "#22344f"]] : [[0, "#e3eef9"], [1, "#fbfcfe"]]); ctx.fillRect(10, y0, W, hs); });
      D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(8, yb + 4); for (i = 8; i <= W; i += 3) ctx.lineTo(i, sol(i)); ctx.lineTo(W, yb + 4); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, y0 + 80, 0, yb, dk ? [[0, "#35506a"], [1, "#22354c"]] : [[0, "#bcd3c6"], [1, "#e0ebe4"]]); ctx.fill(); var Q = []; for (i = 8; i <= W; i += 3) Q.push([i, sol(i) + 3]); D.line(ctx, Q, dk ? "#7f90a8" : "#5a6779", 7); });
      function troncon(a, b, w, al){ var m = 64, P = [], s0 = 0; function fin(){ if (P.length > 1){ ctx.save(); ctx.globalAlpha = al; D.line(ctx, P, s0 > 0 ? D.GREEN : D.RED, w); ctx.restore(); } } for (var j = 0; j <= m; j++){ var xx = a + (b - a) * j / m, s = r.d(a + (b - a) * (j + 0.5) / m) >= 0 ? 1 : -1; P.push([X(xx), Y(r.f(xx)) + 3]); if (j < m && s0 && s !== s0){ fin(); P = [[X(xx), Y(r.f(xx)) + 3]]; } if (j < m) s0 = s; } fin(); }
      if (st.hi - st.lo > 0.01) troncon(st.lo, st.hi, 3.6, 1);
      ctx.restore();
      D.T(ctx, "la route : y = f(x)", W / 2, y0 + 18, {s: mob ? 13.5 : 14.5, w: 800, c: D.INK});
      /* ---- le graphe de la pente ---- */
      var y1 = yb + 8, a, xt = [], Tp = y1 + 38, B = VH - 86, px = X(x), ps = Y(r.f(x)); D.card(ctx, 10, y1, W - 20, VH - 10 - y1); for (i = Math.ceil(r.a); i <= r.b; i++) xt.push([i, D.fx(i, 0)]);
      a = G.a = D.plot(ctx, {L: L, R: R, T: Tp, B: B, x0: r.a, x1: r.b, y0: -r.M, y1: r.M, xt: xt, yt: (r.M >= 2 ? [-2, -1, 0, 1, 2] : [-1, 0, 1]).map(function(v){ return [v, D.fx(v, 0)]; })});
      D.raw(ctx, function(){ ctx.fillStyle = D.rgba(dk ? "#3fbf95" : "#0f7a5c", 0.07); ctx.fillRect(L, Tp, R - L, a.Y(0) - Tp); ctx.fillStyle = D.rgba(dk ? "#ef7a70" : "#c8372d", 0.06); ctx.fillRect(L, a.Y(0), R - L, B - a.Y(0)); }); D.line(ctx, [[L, a.Y(0)], [R, a.Y(0)]], D.INK, 1.5);
      D.T(ctx, "x", R + 17, a.Y(0), {s: 13.5, w: 800, c: D.INK});
      /* sommets et creux déjà rencontrés : du haut de la route jusqu'au zéro de f′ */
      r.z.forEach(function(q){ if (!(bon && !on || st.lo <= q[0] + 1e-6 && st.hi >= q[0] - 1e-6 && st.hi - st.lo > 0.01)) return; D.line(ctx, [[X(q[0]), Y(r.f(q[0])) + 8], [X(q[0]), a.Y(0)]], D.MUT, 1.6, [4, 4]); });
      ctx.save(); ctx.beginPath(); ctx.rect(L, Tp - 3, R - L + 2, B - Tp + 6); ctx.clip();
      function courbe(g, u, v, col, w, al){ var P = [], m = 80, j, xx; for (j = 0; j <= m; j++){ xx = u + (v - u) * j / m; P.push([X(xx), D.clamp(a.Y(g(xx)), Tp - 60, B + 60)]); } ctx.save(); ctx.globalAlpha = al; D.line(ctx, P, col, w); ctx.restore(); }
      if (st.hi - st.lo > 0.01) courbe(r.d, st.lo, st.hi, D.GREEN, 11, 0.36);
      for (i = 0; i < 3; i++) courbe(r.g[i], r.a, r.b, st.el[i] ? "#8b97a8" : CO[i], bon && i === sel ? 4.4 : 3, st.el[i] ? (i === sel ? 0.95 : 0.45) : bon && i !== sel ? 0.3 : 1);
      ctx.restore();
      var qy = a.Y(D.clamp(p, -r.M, r.M)), ec = sel >= 0 && !bon && Math.abs(ve - p) >= 0.03, ey = a.Y(D.clamp(ve, -r.M, r.M)), LT = G.let = lettres(r, a, st.r + "|" + Math.round(W)); for (i = 0; i < 3; i++) (function(i){ var g = st.el[i] || bon && i !== sel; ctx.save(); ctx.globalAlpha = (g && i !== sel ? 0.55 : 1) * D.u(Math.hypot(LT[i][0] - px, LT[i][1] - qy), 14, 26) * (ec ? D.u(Math.hypot(LT[i][0] - px, LT[i][1] - ey), 14, 26) : 1); D.raw(ctx, function(){ D.disc(ctx, LT[i][0], LT[i][1], 13, dk ? D.N.card : "#ffffff"); D.disc(ctx, LT[i][0], LT[i][1], 11, g ? "#7b8797" : D.nt(ctx, CT[i])); D.T(ctx, "ABC".charAt(i), LT[i][0], LT[i][1] + 0.5, {s: 14, w: 800, c: dk && !g ? "#0f1b2e" : "#ffffff"}); }); ctx.restore(); })(i);
      /* ---- la pente mesurée : tangente, voiture, crayon ---- */
      var kx = (R - L) / (r.b - r.a), ky = (hs - 122) / (F1 - F0), an = Math.atan2(-p * ky, kx), ca = Math.cos(an), sa = Math.sin(an), lt = mob ? 54 : 70, LC = mob ? 60 : 76, wb = LC * 0.3;
      D.line(ctx, [[px, ps + 8], [px, qy]], D.rgba(D.INK, 0.55), 1.6, [2, 4]);
      if (ec){ D.line(ctx, [[px, qy], [px, ey]], D.RED, 3); D.dot(ctx, px, ey, D.RED, 5.5); }
      ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip(); var x2 = px + wb * ca, x3 = px - wb * ca, s2 = sol(x2), s3 = sol(x3); D.line(ctx, [[px - lt * ca, ps - lt * sa], [px + lt * ca, ps + lt * sa]], cs, 3); voiture(ctx, (x2 + x3) / 2, (s2 + s3) / 2, LC, Math.atan2(s2 - s3, x2 - x3), (x - r.a) * kx / (LC * 0.098)); if (!on && !st.vu && st.but === null) D.appel(ctx, px, ps - 14, mob ? 27 : 32, D.INK, st.T); ctx.restore();
      D.dot(ctx, px, qy, D.GREEN, 7);
      var tx = "pente " + (nul ? "0" : (p > 0 ? "+" : "") + nz(p)), tw = D.tagW(ctx, tx, 14); D.tag(ctx, tx, D.clamp(px, 18 + tw / 2, W - 18 - tw / 2), Math.max(y0 + 43, ps - (mob ? 50 : 58) - Math.abs(sa) * 8), {s: 14, c: cs});
      D.T(ctx, "la pente de la route, point par point", 24, y1 + 18, {s: mob ? 13.5 : 14.5, w: 800, c: D.INK, a: "left", halo: true, hw: 9});
      /* ---- les trois réponses à toucher ---- */
      var py = VH - 64, ph = 44, pw = (W - 44 - 16) / 3; G.pad = []; for (i = 0; i < 3; i++) (function(i){ var x0 = 22 + i * (pw + 8), g = st.el[i], ok = bon && i === sel, col = ok ? D.GREEN : g ? "#7b8797" : CT[i], mx = x0 + pw / 2, my = py + ph / 2; G.pad.push([x0, py, x0 + pw, py + ph]);
        D.raw(ctx, function(){ D.rr(ctx, x0, py, pw, ph, 11); ctx.fillStyle = ok ? (dk ? "#17463a" : "#dcf2ea") : g ? (dk ? "#1b2738" : "#eef1f5") : D.rgba(D.nt(ctx, CO[i]), dk ? 0.2 : 0.11); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = ok || g && i === sel ? 2.6 : 1.5; D.rr(ctx, x0, py, pw, ph, 11); ctx.stroke();
        if (ok){ D.line(ctx, [[mx - 34, my], [mx - 28, my + 7], [mx - 17, my - 7]], col, 3.2); D.T(ctx, "ABC".charAt(i) + " = f′", mx + 12, my + 0.5, {s: 17, w: 800, c: col}); }
        else if (g){ D.T(ctx, "ABC".charAt(i), x0 + (mob ? 15 : 24), my + 0.5, {s: 17, w: 800, c: D.MUT}); D.T(ctx, "éliminée", x0 + (mob ? 27 : 40), my + 0.5, {s: mob ? 13 : 14.5, w: 700, c: D.MUT, a: "left"}); }
        else { D.line(ctx, [[mx - 28, my], [mx - 6, my]], CO[i], 3.4); D.T(ctx, "ABC".charAt(i), mx + 10, my + 0.5, {s: 19, w: 800, c: col}); } })(i);
      V.end();
      var x2d = nz(x), sg = Math.abs(p - +p.toFixed(2)) < 1e-9 && Math.abs(x - +x.toFixed(2)) < 1e-9 ? " = " : " ≈ "; ro.set(0, x2d); ro.set(1, nz(p)); ro.set(2, nul ? "extremum" : p > 0 ? "croissante" : "décroissante"); ro.set(3, bon ? "courbe " + "ABC".charAt(sel) : "?");
      if (on) nt(t < 3.6 ? "La pente de la route en x est la pente de la tangente, tracée sous la voiture : c'est f′(x). Lis sa valeur au-dessus de la voiture (sur le dessin, les deux axes n'ont pas la même échelle)." : t < 5.6 ? "Avant x = −1, f est croissante : f′(x) ≥ 0. A est sous l'axe, ce n'est pas f′ (c'est −f′)." : t < 9.4 ? "En x = −1, f a un maximum local : la tangente est horizontale, f′(−1) = 0." + (t < 7.3 ? "" : " C n'y vaut pas 0, ce n'est pas f′.") : t < 20.8 ? "f a un maximum local en x = −1 et un minimum local en x = 1 : f′ s'annule en −1 et en 1, en changeant de signe (+, puis −, puis +)." : "Ici, " + r.ex + ". La courbe C était celle de f, reportée telle quelle : elle ressemble à la route, mais elle ne donne pas sa pente.");
      else if (sel < 0) nt("En x" + (Math.abs(x - +x.toFixed(2)) < 1e-9 ? " = " : " ≈ ") + x2d + ", f est " + (nul ? "à un extremum : tangente horizontale, pente nulle." : p > 0 ? "croissante : la courbe de f′ doit passer au-dessus de l'axe." : "décroissante : la courbe de f′ doit passer sous l'axe.") + " Cherche la courbe qui passe par le point vert.");
      else if (bon) nt("Bien vu : f′ s'annule en " + r.zt + ", " + r.tt + ", et elle est positive quand f croît, négative quand f décroît. Ici, " + r.ex + ".", "ok");
      else { var q = r.o.charAt(sel); nt((q === "n" ? "Cette courbe a les bons zéros, mais les signes sont inversés : elle est négative là où f monte. C'est −f′." : q === "f" ? "Cette courbe a la forme de la route : c'est f elle-même. En x = " + nz(r.z[0][0]) + ", f a un extremum : f′ doit y valoir 0, pas cette courbe." : "Cette courbe a la bonne allure, mais elle est décalée : elle ne s'annule pas en x = " + nz(r.z[0][0]) + ", où f a un extremum.") + " Choisis une autre courbe.", "warn"); }
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.but !== null){ var e = st.but - st.x, d = st.vit * dt; if (Math.abs(e) <= d){ st.x = st.but; st.but = null; } else st.x += e > 0 ? d : -d; st.lo = Math.min(st.lo, st.x); st.hi = Math.max(st.hi, st.x); st.wake = 5; } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m5-c07-appariement> */

/* 4. Famille x + m/x */
SFA.sim({
  id:"m5-c07-famille", ch:"c07", tag:"Pour aller plus loin",
  titre:"Une famille de fonctions : f(x) = x + m/x",
  resume:"Selon m, la courbe a deux extrema ou aucun ; l'asymptote oblique ne bouge pas.",
  but:"Tire le point orange de la courbe (ou règle m de −4 à 4) : combien d'extrema ? où ? Que reste-t-il quand m = 0 ? Quelles droites ne changent jamais ?",
  aRetenir:"f′(x) = 1 − m/x². Si m > 0 : f′ s'annule en x = ±√m, extrema f(±√m) = ±2√m (maximum local à gauche, minimum local à droite). Si m < 0 : f′ > 0, aucun extremum. Pour m ≠ 0 : asymptote verticale x = 0 et oblique y = x (pour m = 0, f(x) = x).",
  piege:"Pour une famille, on discute selon la valeur du paramètre : le nombre de solutions de f′(x) = 0 dépend de m. Ne suppose pas « les mêmes extrema » pour tout m.",
  build:function(k, S){
    var c = k.canvas(430);
    var m = k.slider("m", -4, 4, 0.5, 2, "");
    var ro = k.readouts(["Extrema", "Valeurs extrêmes", "Asympt. verticale", "Asympt. oblique"]);
    var nt = k.note("", "ok"), axf = null, dg = false;
    c.pointer(function(t, q){
      if (!axf) return;
      if (t === "down") dg = Math.hypot(q.x - axf.X(2), q.y - axf.Y(2 + m.value / 2)) < 34;
      if ((t === "down" || t === "drag") && dg){ m.set(Math.max(-4, Math.min(4, Math.round(3.5 * (axf.iy(q.y) - 3.5) * 2) / 2))); k.redraw(); }
      if (t === "up") dg = false;
    });
    k.draw(function(){
      c.clear(); var M = m.value, f = function(x){ return x === 0 ? NaN : x + M / x; };
      var ax = axf = S.draw.axes(c, {x0:-6, x1:6, y0:-10, y1:10, stepX:2, stepY:2, xl:"x", yl:"y"});
      S.draw.line(c, ax.X(-6), ax.Y(-6), ax.X(6), ax.Y(6), P.violet, 1.5, [6, 5]);
      if (M !== 0) S.draw.line(c, ax.X(0), ax.T, ax.X(0), ax.B, P.red, 1.5, [6, 5]);
      S.draw.fn(c, ax, f, P.acc, 2.8);
      S.draw.glow(c, ax.X(3.5), ax.Y(3.5 + M / 3.5), 16, P.amber, 0.45); S.draw.dot(c, ax.X(3.5), ax.Y(3.5 + M / 3.5), 7, P.amber);
      S.draw.label(c, "↕ tire : m = " + F(M, 1), ax.X(3.5) + 12, ax.Y(3.5 + M / 3.5) + 18, {color:P.amber, align:"left", size:11.5});
      S.draw.label(c, "y = x", ax.R - 8, ax.Y(5.2) , {color:P.violet, align:"right", size:11});
      if (M !== 0) S.draw.label(c, "x = 0", ax.X(0) + 8, ax.B - 14, {color:P.red, align:"left", size:11});
      if (M > 0){ var r = Math.sqrt(M); S.draw.label(c, "max local " + F(-2 * r, 2), ax.X(-r) - 6, ax.Y(-2 * r) + 20, {color:P.red, align:"right", size:11}); S.draw.label(c, "min local " + F(2 * r, 2), ax.X(r) + 8, ax.Y(2 * r) + 20, {color:P.green, align:"left", size:11}); S.draw.dot(c, ax.X(-r), ax.Y(-2 * r), 6, P.red); S.draw.dot(c, ax.X(r), ax.Y(2 * r), 6, P.green); S.draw.line(c, ax.X(-r) - 20, ax.Y(-2 * r), ax.X(-r) + 20, ax.Y(-2 * r), P.red, 2); S.draw.line(c, ax.X(r) - 20, ax.Y(2 * r), ax.X(r) + 20, ax.Y(2 * r), P.green, 2); }
      ro.set(0, M > 0 ? "2 (x = ±" + F(Math.sqrt(M), 2) + ")" : "0"); ro.set(1, M > 0 ? "−" + F(2 * Math.sqrt(M), 2) + " (max) et " + F(2 * Math.sqrt(M), 2) + " (min)" : "—");
      ro.set(2, M !== 0 ? "x = 0" : "aucune"); ro.set(3, M !== 0 ? "y = x" : "aucune (f = x)");
      nt.set(M > 0 ? "m > 0 : f′(x) = 1 − m/x² = 0 ⇔ x² = m. En −√m, f passe de ↗ à ↘ : <b>maximum local</b> f(−√m) = −2√m = " + F(-2 * Math.sqrt(M), 2) + " ; en +√m, ↘ puis ↗ : <b>minimum local</b> " + F(2 * Math.sqrt(M), 2) + ". Remarque : le « maximum local » est plus bas que le « minimum local »." : M < 0 ? "m < 0 : f′(x) = 1 + |m|/x² > 0 partout : f est croissante sur chaque branche, aucun extremum." : "m = 0 : f(x) = x + 0/x = x pour x ≠ 0 : une droite privée du point (0 ; 0). Plus d'asymptote verticale.", "ok");
    });
  }
});
})();
