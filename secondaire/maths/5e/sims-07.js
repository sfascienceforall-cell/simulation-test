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
/* <v8 m5-c07-plan> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma plat » : la courbe finie s'efface, puis se reconstruit indice par indice (symétrie, zéros, bouts, tangentes, sens de variation), pendant que le tableau se remplit */
var H = 620, R2 = Math.SQRT2, R3 = Math.sqrt(3);
/* win : fenêtre ; xt, yt : graduations ; z : zéros ; va, ob : asymptotes ; cr : [x, y, 1 sommet | −1 creux, étiquette, décalage] ; bo : bouts de courbe, du dedans vers le dehors ; rp : points calculés ; fl : flèches du squelette ;
   T : tableau (x, zéros de f′, signes, valeurs, hauteur 1 en haut 0 en bas ; "|" double barre) ; ti : titres des sept étapes ; st : explications */
var PP = {
  a:{n:"f(x) = x³ − 3x", f:function(x){ return x * x * x - 3 * x; }, win:[-2.8, 2.8, -5, 5], xt:[-2, -1, 1, 2], yt:[-4, -2, 2, 4], dom:[-9, 9], imp:1, z:[[-R3, "−1,73", -25, -15], [0, "0", -13, 18], [R3, "1,73", 25, 17]], va:[], ob:[], cr:[[-1, 2, 1, "(−1 ; 2)", 0, -24], [1, -2, -1, "(1 ; −2)", 0, 25]], bo:[[-2.02, -2.26], [2.02, 2.26]], rp:[[-2, -2], [2, 2]], tr:[[-2.8, 2.8]],
     T:{x:["−∞", "−1", "1", "+∞"], z:["", "0", "0", ""], s:["+", "−", "+"], v:["−∞", "2", "−2", "+∞"], h:[0, 1, 0, 1], l:1},
     ti:[["Définie partout, et impaire", ["f(−x) = −f(x) : symétrique autour de l'origine", "symétrique autour de l'origine"]], ["Elle coupe l'axe en 3 points", ["x(x² − 3) = 0 : x = 0 ou x = ±√{3} ≈ ±1,73", "x = 0 ou x = ±√{3} ≈ ±1,73"]], ["Un bout en bas, l'autre en haut", ["limite −∞ à gauche, +∞ à droite (terme x³)", "−∞ à gauche, +∞ à droite"]], ["Tangente horizontale en −1 et 1", ["f′(x) = 3x² − 3 = 3(x − 1)(x + 1)"]], ["Elle monte, descend, remonte", ["f′ est positive, puis négative, puis positive", "signe de f′ : +, puis −, puis +"]], ["Deux points calculés en plus", ["f(−2) = −2 et f(2) = 2"]]],
     st:["<b>Domaine :</b> f est un polynôme, définie sur ℝ. <b>Parité :</b> f(−x) = −f(x) : f est impaire, la courbe est symétrique par rapport à l'origine.", "<b>Zéros :</b> x³ − 3x = x(x² − 3) = 0 ⇔ x = 0 ou x = ±√3 ≈ ±1,73. Signe : f > 0 sur ]−√3 ; 0[ et ]√3 ; +∞[, f < 0 sur ]−∞ ; −√3[ et ]0 ; √3[.", "<b>Limites :</b> +∞ en +∞ et −∞ en −∞ (terme x³). Aucune asymptote (polynôme).", "<b>Dérivée :</b> f′(x) = 3x² − 3 = 3(x − 1)(x + 1). Elle s'annule en x = −1 et x = 1.", "<b>Signe de f′ :</b> + sur ]−∞ ; −1[, − sur ]−1 ; 1[, + sur ]1 ; +∞[. Maximum local f(−1) = 2, minimum local f(1) = −2.", "<b>Points de repère :</b> zéros, extrema et deux points calculés, f(−2) = −2 et f(2) = 2."]},
  b:{n:"f(x) = x/(x² + 1)", f:function(x){ return x / (x * x + 1); }, win:[-6, 6, -0.8, 0.8], xt:[-4, -2, 2, 4], yt:[-0.5, 0.5], dom:[-99, 99], imp:1, z:[[0, "0", -14, -15]], va:[], ob:[[0, 0]], cr:[[-1, -0.5, -1, "(−1 ; −0,5)", -14, 25], [1, 0.5, 1, "(1 ; 0,5)", 14, -24]], bo:[[-4.5, -5.9], [4.5, 5.9]], rp:[[-3, -0.3], [3, 0.3]], tr:[[-6, 6]],
     T:{x:["−∞", "−1", "1", "+∞"], z:["", "0", "0", ""], s:["−", "+", "−"], v:["0", "−0,5", "0,5", "0"], h:[1, 0, 1, 0], l:1},
     ti:[["Définie partout, et impaire", ["x² + 1 > 0 pour tout x ; symétrique autour de l'origine", "symétrique autour de l'origine"]], ["Elle coupe l'axe en 0 seulement", ["f(x) a le signe de x, car x² + 1 > 0", "f(x) a le signe de x"]], ["Aux deux bouts, elle frôle l'axe", ["limite 0 en −∞ et en +∞ : asymptote y = 0", "limite 0 : asymptote y = 0"]], ["Tangente horizontale en −1 et 1", ["f′(x) = (1 − x²)/(x² + 1)²"]], ["Elle descend, monte, redescend", ["f′ est négative, puis positive, puis négative", "signe de f′ : −, puis +, puis −"]], ["Deux points calculés en plus", ["f(−3) = −0,3 et f(3) = 0,3"]]],
     st:["<b>Domaine :</b> x² + 1 > 0 pour tout x : ℝ. <b>Parité :</b> f(−x) = −f(x) : impaire.", "<b>Zéros :</b> f(x) = 0 ⇔ x = 0 (seul). Signe de f = signe de x, car x² + 1 > 0.", "<b>Limites :</b> degré du numérateur < degré du dénominateur : la limite est 0 en −∞ et en +∞. Asymptote horizontale y = 0 ; la courbe la coupe en x = 0 !", "<b>Dérivée :</b> f′(x) = ((x² + 1) − x·2x)/(x² + 1)² = (1 − x²)/(x² + 1)². Elle s'annule en x = ±1.", "<b>Signe de f′ :</b> − sur ]−∞ ; −1[, + sur ]−1 ; 1[, − sur ]1 ; +∞[. Minimum local f(−1) = −1/2, maximum local f(1) = 1/2.", "<b>Points de repère :</b> l'origine, les deux extrema, et f(−3) = −0,3, f(3) = 0,3 ; la courbe revient vers y = 0 aux deux bouts."]},
  c:{n:"f(x) = (x² + 1)/(x − 1)", f:function(x){ return (x * x + 1) / (x - 1); }, win:[-6, 8, -8, 12], xt:[-4, -2, 2, 4, 6], yt:[-5, 5, 10], dom:[-99, 99], imp:0, z:[], va:[1], ob:[[1, 1]], cr:[[1 - R2, 2 - 2 * R2, 1, "(−0,41 ; −0,83)", -56, 76], [1 + R2, 2 + 2 * R2, -1, "(2,41 ; 4,83)", 34, 24]], bo:[[-4.2, -5.9], [0.55, 0.79], [1.45, 1.21], [6.2, 7.8]], rp:[[0, -1], [3, 5]], tr:[[-6, 0.97], [1.03, 8]],
     T:{x:["−∞", "1 − √{2}", "1", "1 + √{2}", "+∞"], z:["", "0", "|", "0", ""], s:["+", "−", "−", "+"], v:["−∞", "−0,83", "|", "4,83", "+∞"], h:[0, 1, 0, 0, 1], l:1},
     ti:[["Une valeur interdite : x = 1", ["le dénominateur x − 1 ne doit pas valoir 0", "x − 1 ne doit pas valoir 0"]], ["Elle ne coupe jamais l'axe", ["x² + 1 > 0 : f(x) a le signe de x − 1", "f(x) a le signe de x − 1"]], ["Deux droites la guident", ["asymptotes x = 1 et y = x + 1"]], ["Deux tangentes horizontales", ["f′(x) = (x² − 2x − 1)/(x − 1)², nulle en 1 ± √{2}", "f′ s'annule en 1 ± √{2}"]], ["Un sommet, puis un creux", ["f′ : +, puis − de part et d'autre de 1, puis +", "signe de f′ : +, −, −, +"]], ["Deux points calculés en plus", ["f(0) = −1 et f(3) = 5"]]],
     st:["<b>Domaine :</b> x − 1 ≠ 0 : ℝ \\ {1}. Le domaine n'est pas symétrique par rapport à 0 : f n'est ni paire ni impaire.", "<b>Zéros :</b> x² + 1 > 0 : le numérateur ne s'annule jamais, f n'a pas de zéro. Signe de f = signe de x − 1 : négatif pour x < 1, positif pour x > 1.", "<b>Limites :</b> en 1⁺ : +∞ ; en 1⁻ : −∞ : asymptote verticale x = 1. En ±∞ : f(x) = x + 1 + 2/(x − 1), asymptote oblique y = x + 1 (courbe au-dessus pour x > 1, en dessous pour x < 1).", "<b>Dérivée :</b> f′(x) = (2x(x − 1) − (x² + 1))/(x − 1)² = (x² − 2x − 1)/(x − 1)². Zéros : x = 1 ± √2, soit ≈ 2,41 et ≈ −0,41.", "<b>Signe de f′ :</b> + sur ]−∞ ; 1 − √2[, − sur ]1 − √2 ; 1[ et ]1 ; 1 + √2[, + sur ]1 + √2 ; +∞[. Maximum local f(1 − √2) = 2 − 2√2 ≈ −0,83, minimum local f(1 + √2) = 2 + 2√2 ≈ 4,83.", "<b>Points de repère :</b> les deux extrema, f(0) = −1 et f(3) = 5 ; les asymptotes x = 1 et y = x + 1 encadrent les deux branches."]},
  d:{n:"f(x) = x√{4 − x²}", o:"f(x) = x·√(4 − x²)", f:function(x){ return x * Math.sqrt(Math.max(0, 4 - x * x)); }, win:[-3, 3, -2.9, 2.9], xt:[-1, 1], yt:[-2, -1, 1, 2], dom:[-2, 2], imp:1, z:[[-2, "−2", -17, 17], [0, "0", -14, -15], [2, "2", 14, 18]], va:[], ob:[], cr:[[-R2, -2, -1, "(−1,41 ; −2)", 0, 25], [R2, 2, 1, "(1,41 ; 2)", 0, -24]], bo:[], rp:[[-1, -R3], [1, R3]], tr:[[-2, 2]],
     T:{x:["−2", "−√{2}", "√{2}", "2"], z:["|", "0", "0", "|"], s:["−", "+", "−"], v:["0", "−2", "2", "0"], h:[1, 0, 1, 0], l:0},
     ti:[["Définie de −2 à 2, et impaire", ["il faut 4 − x² ≥ 0 ; symétrique autour de l'origine", "il faut 4 − x² ≥ 0"]], ["Elle coupe l'axe en 3 points", ["x = −2, x = 0 et x = 2"]], ["Pas de bout à l'infini", ["le domaine s'arrête : f(−2) = 0 et f(2) = 0", "f(−2) = 0 et f(2) = 0"]], ["Tangente horizontale en ±√{2}", ["f′(x) = (4 − 2x²)/√{4 − x²}"]], ["Elle descend, monte, redescend", ["f′ est négative, puis positive, puis négative", "signe de f′ : −, puis +, puis −"]], ["Deux points calculés en plus", ["f(−1) ≈ −1,73 et f(1) ≈ 1,73"]]],
     st:["<b>Domaine :</b> 4 − x² ≥ 0 ⇔ x ∈ [−2 ; 2]. <b>Parité :</b> f(−x) = −f(x) : impaire.", "<b>Zéros :</b> f(x) = 0 ⇔ x = 0 ou 4 − x² = 0, soit x ∈ {−2 ; 0 ; 2}. Signe de f = signe de x sur ]−2 ; 2[.", "<b>Limites :</b> le domaine est borné : pas de limite en ±∞, donc aucune asymptote. Aux bornes f(±2) = 0.", "<b>Dérivée :</b> f′(x) = √(4 − x²) − x²/√(4 − x²) = (4 − 2x²)/√(4 − x²) sur ]−2 ; 2[. Zéros : x = ±√2 ≈ ±1,41. Près des bornes, f′ tend vers −∞ : la courbe y arrive à la verticale.", "<b>Signe de f′ :</b> − sur ]−2 ; −√2[, + sur ]−√2 ; √2[, − sur ]√2 ; 2[. Minimum f(−√2) = −2, maximum f(√2) = 2.", "<b>Points de repère :</b> (−2 ; 0), (−√2 ; −2), (0 ; 0), (√2 ; 2), (2 ; 0), et f(1) = √3 ≈ 1,73, f(−1) ≈ −1,73."]}
};
SFA.sim({
  id:"m5-c07-plan", ch:"c07", tag:"Méthode",
  titre:"Le plan d'étude : la courbe se construit étape par étape",
  resume:"Domaine, zéros, limites, dérivée, variations : chaque étape ajoute un indice, puis on relie.",
  but:"Avance étape par étape : touche un numéro en haut du dessin, glisse le long des numéros, ou touche le graphique pour passer à la suite. Regarde ce que chaque étape ajoute au graphique et au tableau de variations. Essaie les quatre fonctions.",
  aRetenir:"Plan : 1) domaine et parité ; 2) zéros et signe ; 3) limites et asymptotes ; 4) dérivée ; 5) signe de f′ et tableau de variations ; 6) points de repère ; 7) tracé. Le tableau et la courbe doivent raconter la même histoire.",
  piege:"Ne place pas une asymptote verticale sans calculer les limites de chaque côté, et n'oublie pas un zéro de f′ : chaque oubli fausse le tableau et donc la courbe.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.4, T0 = 0, G = {}, drag = false, wake = 5, id = "a", s = 1, ts = -9;
    var sel = k.select("Fonction", Object.keys(PP).map(function(q){ return [q, PP[q].o || PP[q].n]; }), "a", function(v){ demo.stop(); id = v; va2(1); }), sl = k.slider("Étape", 1, 7, 1, 1, "/ 7", function(){ demo.stop(); va2(Math.round(+sl.value)); });
    k.button("◀ Précédente", function(){ pas(-1); }); k.button("Suivante ▶", function(){ pas(1); }, true);
    var demo = D.demo(k, function(){ drive(0); }), nt = D.note(k), NOM = ["Domaine", "Zéros", "Limites", "Dérivée", "Variations", "Repères", "Tracé"];
    function va2(n){ n = D.clamp(n, 1, 7); if (n !== s) ts = T0; s = n; if (Math.round(+sl.value) !== n) sl.set(n); wake = 4; }
    function pas(d){ var on = demo.on; demo.stop(); va2(s + (on && demo.t < 3 ? 1 - s : d)); k.redraw(); }
    /* ---- démo : tout l'état vient du temps ; début de chaque étape ---- */
    var DE = [3, 6, 9, 12, 15, 18.6, 19.6];
    function drive(t){ id = "a"; if (sel.value !== "a") sel.set("a"); s = t < 1.2 ? 7 : 1; DE.forEach(function(d, i){ if (t >= d) s = i + 1; }); if (Math.round(+sl.value) !== s) sl.set(s); }
    var QU = "Comment tracer cette courbe ?", FI = ["On relie : voilà la courbe", ["sept étapes, sans calculatrice"]];
    /* part visible de ce qu'ajoute l'étape n (0 à 1) */
    function vu(n){ if (demo.on){ var t = demo.t; return t < 3 ? 1 - D.u(t, 1.2 + 0.1 * n, 1.9 + 0.1 * n) : D.u(t, DE[n - 1], DE[n - 1] + 0.6); } return s > n ? 1 : s === n ? D.u(T0 - ts, 0, 0.6) : 0; }
    c.pointer(function(type, q){ var p = V.pt(q), i, n = 0; if (!G.px) return; for (i = 0; i < 7; i++) if (Math.abs(p.x - G.px[i]) < G.dx / 2 && p.y > 88 && p.y < 138) n = i + 1; var g = p.y > G.y0 && p.y < G.y1;
      if (type === "move"){ c.cv.style.cursor = n || g ? "pointer" : "default"; return; } if (type === "down"){ if (n){ demo.stop(); drag = true; va2(n); } else if (g) pas(s < 7 ? 1 : -6); } else if (type === "drag" && drag){ va2(1 + Math.round((p.x - G.px[0]) / G.dx)); } else if (type === "up") drag = false; render(); });
    function part(ctx, al, fn){ if (al <= 0.01) return; ctx.save(); ctx.globalAlpha *= al; fn(); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), F = PP[id], w = F.win, i, ORG = D.OTX, VE = D.GREEN, RO = D.RED, BL = D.BLUE, TI = F.ti.concat([FI]), q = on && t < 3, h = TI[s - 1]; if (on && s >= 6) h = FI;
      if (q){ D.card(ctx, 10, 10, W - 20, 72); var qs = mob ? 21 : 25; while (D.tw(ctx, QU, qs, 800) > W - 46) qs -= 0.5; D.T(ctx, QU, 24, 46, {s:qs, w:800, a:"left"}); } else D.head(ctx, W, h[0], h[1], null, on ? D.u(t, s >= 6 ? DE[5] : DE[s - 1], (s >= 6 ? DE[5] : DE[s - 1]) + 0.3) : 1);
      /* ---- les sept étapes ---- */
      var dx = G.dx = (W - 20) / 7, yy = 106, sa = q && t > 1.2 ? 0 : s; G.px = NOM.map(function(z, j){ return 10 + dx * (j + 0.5); }); D.line(ctx, [[G.px[0], yy], [G.px[6], yy]], D.rgba(D.INK, 0.16), 4); if (sa > 1) D.line(ctx, [[G.px[0], yy], [G.px[sa - 1], yy]], BL, 4);
      NOM.forEach(function(z, j){ var x = G.px[j], cu = j + 1 === sa, fa = j + 1 < sa || sa === 7, r = cu ? 15 : 12.5; D.raw(ctx, function(){ D.disc(ctx, x, yy, r + 1.5, dk ? "#101a2b" : "#eef1f6"); D.disc(ctx, x, yy, r, cu || fa ? D.nt(ctx, BL) : dk ? "#1b2c47" : "#ffffff"); }); if (!(cu || fa)){ ctx.strokeStyle = D.rgba(D.MUT, 0.55); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, yy, r, 0, 6.2832); ctx.stroke(); } D.raw(ctx, function(){ D.T(ctx, String(j + 1), x, yy + 0.5, {s:cu ? 16 : 14, w:800, c:cu || fa ? (dk ? "#0f1b2e" : "#ffffff") : D.nt(ctx, D.MUT)}); }); if (!mob || cu) D.T(ctx, z, D.clamp(x, 12 + D.tw(ctx, z, mob ? 14 : 12.5, 800) / 2, W - 12 - D.tw(ctx, z, mob ? 14 : 12.5, 800) / 2), yy + 26, {s:mob ? 14 : 12.5, w:800, c:cu ? BL : D.MUT}); });
      /* ---- le graphique ---- */
      var y0 = G.y0 = 144, y1 = G.y1 = 432, L = 24, R = W - 26, Tp = y0 + 20, B = y1 - 12, X = function(x){ return L + (x - w[0]) / (w[1] - w[0]) * (R - L); }, Y = function(y){ return B - (y - w[2]) / (w[3] - w[2]) * (B - Tp); }, X0 = X(0), Y0 = Y(0), v1 = vu(1), v2 = vu(2), v3 = vu(3), v4 = vu(4), v5 = vu(5), v6 = vu(6); D.card(ctx, 10, y0, W - 20, y1 - y0);
      var gr = dk ? "rgba(130,160,210,.15)" : "rgba(19,35,58,.08)"; D.raw(ctx, function(){ F.xt.forEach(function(x){ D.line(ctx, [[X(x), Tp], [X(x), B]], gr, 1); }); F.yt.forEach(function(y){ D.line(ctx, [[L, Y(y)], [R, Y(y)]], gr, 1); }); });
      /* étape 1 : hors du domaine, hachuré */
      function interdit(a, b){ part(ctx, v1, function(){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(160,175,200,.16)" : "rgba(95,107,122,.15)"; ctx.fillRect(a, Tp - 6, b - a, B - Tp + 10); }); }); } if (F.dom[0] > w[0]) interdit(L - 6, X(F.dom[0])); if (F.dom[1] < w[1]) interdit(X(F.dom[1]), R + 6);
      D.arrow(ctx, L - 6, Y0, R + 10, Y0, D.INK, 1.5, 9); D.arrow(ctx, X0, B + 6, X0, Tp - 10, D.INK, 1.5, 9); D.T(ctx, "x", R + 3, Y0 - 13, {s:14, w:800}); D.T(ctx, "y", X0 + 12, Tp - 5, {s:14, w:800});
      F.xt.forEach(function(x){ if (v2 > 0.5 && F.z.some(function(z){ return Math.abs(z[0] - x) < 0.5; })) return; D.T(ctx, D.nz(x, 1), X(x), Y0 + (v4 > 0.3 && F.cr.some(function(z){ return Math.abs(z[0] - x) < 0.01 && z[1] < 0; }) ? -13 : 13), {s:13, w:600, c:D.MUT}); }); F.yt.forEach(function(y){ if (v4 > 0.3 && F.cr.some(function(z){ return Math.abs(z[1] - y) < 0.01 && Math.abs(X(z[0]) - X0) < 62; })) return; D.T(ctx, D.nz(y, 1), X0 - 8, Y(y), {s:13, w:600, c:D.MUT, a:"right"}); });
      D.fit(ctx, F.n, 22, y0 + 17, X0 - 32, {s:mob ? 14.5 : 16, w:800, c:BL, a:"left", halo:true});
      ctx.save(); ctx.beginPath(); ctx.rect(L - 8, Tp - 8, R - L + 16, B - Tp + 14); ctx.clip();
      /* symétrie : un point et son image, de part et d'autre de l'origine */
      if (F.imp && sa === 1 && !q) part(ctx, v1, function(){ var an = -0.5 + 0.55 * Math.sin((on ? t : T0) * 1.1), rr = (R - L) * 0.27, a = Math.cos(an) * rr, b = Math.sin(an) * rr; D.line(ctx, [[X0 - a, Y0 - b], [X0 + a, Y0 + b]], ORG, 2, [6, 5]); D.dot(ctx, X0 - a, Y0 - b, ORG, 6); D.dot(ctx, X0 + a, Y0 + b, ORG, 6); D.disc(ctx, X0, Y0, 5, ORG); });
      F.va.forEach(function(x){ if (v3 < 0.99) part(ctx, v1 * (1 - v3), function(){ D.line(ctx, [[X(x), Tp - 6], [X(x), B + 4]], D.MUT, 2, [3, 5]); }); part(ctx, v3, function(){ D.line(ctx, [[X(x), Tp - 6], [X(x), B + 4]], VE, 2.2, [8, 6]); }); });
      F.ob.forEach(function(o){ part(ctx, v3, function(){ D.line(ctx, [[X(w[0]), Y(o[0] * w[0] + o[1])], [X(w[1]), Y(o[0] * w[1] + o[1])]], VE, 2.2, [8, 6]); }); });
      /* étape 5 : le squelette, montées et descentes, d'un point connu au suivant */
      var fin = vu(7), ef = q ? 1 - D.ease(D.u(t, 1.2, 2.7)) : on ? D.ease(D.u(t, 19.6, 22)) : s === 7 ? D.ease(D.u(T0 - ts, 0.1, 2.2)) : 0, bouts = []; (function(){ var P = []; F.tr.forEach(function(r){ var e = F.cr.filter(function(z){ return z[0] > r[0] && z[0] < r[1]; }).map(function(z){ return [z[0], z[1]]; }), A = [D.clamp(r[0], w[0], w[1]), 0], Z = [D.clamp(r[1], w[0], w[1]), 0]; F.bo.forEach(function(b){ if (b[1] >= r[0] && b[1] <= r[1]){ if (b[1] < (r[0] + r[1]) / 2) A = [b[1], F.f(b[1])]; else Z = [b[1], F.f(b[1])]; } }); P.push([A].concat(e).concat([Z])); }); bouts = P; })();
      part(ctx, v5 * (1 - ef) * (q ? 0 : 1), function(){ bouts.forEach(function(P){ for (i = 1; i < P.length; i++){ var a = [X(P[i - 1][0]), Y(P[i - 1][1])], b = [X(P[i][0]), Y(P[i][1])], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l, g = Math.min(12, l * 0.2), gg = on && !q ? D.u(t, 15 + 0.7 * i, 15.7 + 0.7 * i) : 1; if (gg > 0.05) D.arrow(ctx, a[0] + ux * g, a[1] + uy * g, a[0] + ux * (g + (l - 2 * g) * gg), a[1] + uy * (g + (l - 2 * g) * gg), D.rgba(BL, 0.42), 4, 13); } }); });
      /* étape 3 : les bouts de la courbe */
      F.bo.forEach(function(b){ part(ctx, v3 * (ef > 0.98 ? 0 : 1), function(){ var P = [], n, x; for (n = 0; n <= 20; n++){ x = D.lerp(b[0], b[1], n / 20 * v3); P.push([X(x), Y(F.f(x))]); } D.line(ctx, P, VE, 4); var e = P[20], z = P[14], l = Math.hypot(e[0] - z[0], e[1] - z[1]) || 1; D.arrow(ctx, e[0] - (e[0] - z[0]) / l * 3, e[1] - (e[1] - z[1]) / l * 3, e[0] + (e[0] - z[0]) / l * 8, e[1] + (e[1] - z[1]) / l * 8, VE, 4, 13); }); });
      /* étape 7 : le tracé, de gauche à droite */
      if (ef > 0){ var xf = D.lerp(w[0], w[1], ef), der = null; F.tr.forEach(function(r){ var P = [], n, x, N = 260; for (n = 0; n <= N; n++){ x = D.lerp(r[0], r[1], n / N); if (x > xf) break; P.push([X(x), D.clamp(Y(F.f(x)), Tp - 300, B + 300)]); } if (P.length > 1){ D.line(ctx, P, BL, 4); der = P[P.length - 1]; } }); if (der && ef < 0.999) D.disc(ctx, der[0], der[1], 7, BL); }
      /* étape 4 : tangentes horizontales ; étape 5 : sommet et creux */
      F.cr.forEach(function(z){ var x = X(z[0]), y = Y(z[1]); part(ctx, v4, function(){ D.line(ctx, [[x, Y0], [x, y]], D.rgba(RO, 0.7), 1.6, [4, 4]); D.line(ctx, [[x - 30, y], [x + 30, y]], RO, 3); }); part(ctx, v5, function(){ D.dot(ctx, x, y, RO, 6); }); });
      ctx.restore();
      F.cr.forEach(function(z){ part(ctx, v5, function(){ var gx = D.clamp(X(z[0]) + z[4], 64, W - 64); if (z[5] > 40) D.line(ctx, [[X(z[0]) - 4, Y(z[1]) + 9], [gx + 16, Y(z[1]) + z[5] - 11]], RO, 1.4); D.tag(ctx, z[3], gx, Y(z[1]) + z[5], {s:13.5, c:RO}); }); });
      /* étape 2 : les zéros */
      F.z.forEach(function(z){ part(ctx, v2, function(){ D.dot(ctx, X(z[0]), Y0, ORG, 6.5); D.T(ctx, z[1], X(z[0]) + z[2], Y0 + z[3], {s:14, w:800, c:ORG, halo:true}); }); });
      if (id === "c") part(ctx, v3, function(){ D.T(ctx, "x = 1", X(1) + 7, B - 4, {s:14, w:800, c:VE, a:"left", halo:true}); D.T(ctx, "y = x + 1", R + 2, Y(4.3), {s:14, w:800, c:VE, a:"right", halo:true}); }); if (id === "b") part(ctx, v3, function(){ D.T(ctx, "y = 0", R - 4, Y0 + 19, {s:14, w:800, c:VE, a:"right", halo:true}); });
      F.rp.forEach(function(z){ part(ctx, v6, function(){ D.raw(ctx, function(){ D.disc(ctx, X(z[0]), Y(z[1]), 6.5, dk ? "#16243a" : "#ffffff"); }); D.disc(ctx, X(z[0]), Y(z[1]), 4.6, D.INK); }); });
      /* ---- le tableau de variations ---- */
      var tb = 440, a1 = tb + 34, a2 = a1 + 34, a3 = H - 10, lw = mob ? 46 : 54, xl = 10 + lw, N = F.T.x.length, cx = function(j){ return D.lerp(xl + 26, W - 36, j / (N - 1)); }, ya = a2 + 20, yb = a3 - 18, fs = mob ? 14 : 15.5; D.card(ctx, 10, tb, W - 20, a3 - tb);
      var ac = sa === 1 ? [tb, a1] : sa === 3 ? [a2, a3] : sa === 4 ? [a1, a2] : sa === 5 ? [a1, a3] : null; if (ac) D.raw(ctx, function(){ D.rr(ctx, 12, ac[0] + 2, W - 24, ac[1] - ac[0] - 4, 9); ctx.fillStyle = D.rgba(D.nt(ctx, BL), dk ? 0.16 : 0.07); ctx.fill(); });
      var tl = dk ? "rgba(150,180,230,.35)" : "rgba(19,35,58,.22)"; D.raw(ctx, function(){ D.line(ctx, [[10, a1], [W - 10, a1]], tl, 1.3); D.line(ctx, [[10, a2], [W - 10, a2]], tl, 1.3); D.line(ctx, [[xl, tb], [xl, a3]], tl, 1.3); }); [["x", (tb + a1) / 2], ["f′(x)", (a1 + a2) / 2], ["f(x)", (a2 + a3) / 2]].forEach(function(z){ D.T(ctx, z[0], 10 + lw / 2, z[1], {s:fs, w:800}); });
      function barre(x, u, v){ D.line(ctx, [[x - 2, u], [x - 2, v]], D.INK, 1.5); D.line(ctx, [[x + 2, u], [x + 2, v]], D.INK, 1.5); } function q0(x, y, al){ part(ctx, 2 * al - 1, function(){ D.T(ctx, "?", x, y, {s:19, w:800, c:dk ? "#56698a" : "#b9c3d1"}); }); }
      F.T.x.forEach(function(z, j){ var bo = j === 0 || j === N - 1, br = F.T.z[j] === "|"; part(ctx, bo || br ? v1 : v4, function(){ D.T(ctx, z, cx(j), (tb + a1) / 2, {s:fs, w:800, c:bo || br ? D.INK : RO}); }); if (F.T.z[j] === "0") part(ctx, v4, function(){ D.T(ctx, "0", cx(j), (a1 + a2) / 2, {s:fs, w:800, c:RO}); }); if (br) part(ctx, v1, function(){ barre(cx(j), a1 + 1, bo ? a2 - 1 : a3 - 2); }); });
      F.T.s.forEach(function(z, j){ var x = (cx(j) + cx(j + 1)) / 2; q0(x, (a1 + a2) / 2, 1 - v5); part(ctx, v5, function(){ D.T(ctx, z, x, (a1 + a2) / 2, {s:fs + 5, w:800}); }); });
      q0((cx(0) + cx(N - 1)) / 2 + (F.va.length ? 22 : 0), (ya + yb) / 2, 1 - v5); F.T.v.forEach(function(z, j){ var bo = j === 0 || j === N - 1, x = cx(j), y = F.T.h[j] ? ya : yb; if (z === "|"){ part(ctx, v3, function(){ D.T(ctx, "−∞", x - 18, yb, {s:fs, w:800, c:VE}); D.T(ctx, "+∞", x + 18, ya, {s:fs, w:800, c:VE}); }); return; } part(ctx, bo ? v3 : v5, function(){ D.T(ctx, z, x, y, {s:mob && N > 4 ? 13 : fs, w:800, c:bo ? VE : RO}); }); });
      part(ctx, v5, function(){ for (i = 0; i < N - 1; i++){ var up = F.T.s[i] === "+", b0 = F.T.v[i] === "|", b1 = F.T.v[i + 1] === "|", g = mob ? (N > 4 ? 21 : 18) : 24, xa = cx(i) + (b0 ? 31 : g), xb = cx(i + 1) - (b1 ? 31 : g), ga = on && !q ? D.u(t, 15 + 0.7 * (i + 1), 15.7 + 0.7 * (i + 1)) : 1;  if (ga > 0.08) D.arrow(ctx, xa, up ? yb : ya, D.lerp(xa, xb, ga), D.lerp(up ? yb : ya, up ? ya : yb, ga), BL, 2.6, 10); } });
      V.end();
      nt(q ? "Les sept étapes de l'étude d'une fonction suffisent pour retrouver l'allure de la courbe." : "<b>Étape " + s + " / 7.</b> " + (s < 7 ? F.st[s - 1] : "<b>Tracé :</b> on relie les points de repère par une courbe lisse qui respecte les variations, les limites et les asymptotes. Contrôle : les extrema du tableau sont bien aux sommets et aux creux de la courbe."), s === 7 && !q ? "ok" : ""); }
    k.draw(function(){ wake = 4; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag || s === 1) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c07-plan> */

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
/* <v8 m5-c07-famille> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : un seul nombre m change dans la formule ; le sommet et le creux se rapprochent, se rejoignent en m = 0, puis disparaissent */
var M = D.M, H = 620, nz = function(v){ return D.nz(v, 2); };
SFA.sim({
  id:"m5-c07-famille", ch:"c07", tag:"Pour aller plus loin",
  titre:"Une famille de fonctions : f(x) = x + m/x",
  resume:"Selon m, la courbe a un sommet et un creux, ou aucun des deux ; ses deux asymptotes ne bougent pas.",
  but:"Glisse le point orange sur l'axe de m, ou tire le creux de la courbe. Combien d'extrema ? Où ? Que reste-t-il quand m = 0 ? Quelles droites ne changent jamais ?",
  aRetenir:"f′(x) = 1 − m/x². Si m > 0 : f′ s'annule en x = ±√m, extrema f(±√m) = ±2√m (maximum local à gauche, minimum local à droite). Si m < 0 : f′ > 0, aucun extremum. Pour m ≠ 0 : asymptote verticale x = 0 et oblique y = x (pour m = 0, f(x) = x).",
  piege:"Pour une famille, on discute selon la valeur du paramètre : le nombre de solutions de f′(x) = 0 dépend de m. Ne suppose pas « les mêmes extrema » pour tout m.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.6, T0 = 0, G = {}, drag = null, vu = false, wake = 5, m = 2;
    var ms = k.slider("m", -4, 4, 0.5, 2, "", function(){ stop(); }), demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Extrema", "Valeurs extrêmes", "Asympt. verticale", "Asympt. oblique"]), nt = D.note(k);
    function lire(){ m = +ms.value; }
    function stop(){ demo.stop(); lire(); wake = 2; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ m = va(t, [[0.1, 2], [2.8, 4], [6.8, 4], [10.2, 0], [13, 0], [15.1, -2], [19.4, -2], [21.6, 2]]); ms.set(Math.round(m * 2) / 2); }
    var TI = [[0, {l:[[["On change "], ["*m*", "OR"], [" : toujours"]], [["un sommet et un creux", "RO"], [" ?"]]]}],
      [3, [["*m* = 4", "OR"], [" : un sommet, un creux"]]],
      [6.8, [["On diminue "], ["*m*", "OR"]]],
      [10.3, [["*m* = 0", "OR"], [" : une droite"]]],
      [13, [["*m*", "OR"], [" devient négatif"]]],
      [15.2, [["*m* = −2", "OR"], [" : ni l'un ni l'autre"]]],
      [18.6, {l:[[["Un sommet et un creux", "RO"], [" :"]], [["seulement si "], ["*m* > 0", "OR"]]]}]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; wake = 5; var hc = m > 0 && !demo.on && Math.hypot(p.x - A.X(Math.sqrt(m)), p.y - A.Y(2 * Math.sqrt(m))) < 24, hm = Math.abs(p.y - G.ym) < 26 && p.x > G.a - 16 && p.x < G.b + 16;
      if (type === "move"){ c.cv.style.cursor = hc ? "ns-resize" : hm ? "ew-resize" : "default"; return; } if (type === "down"){ drag = hc ? "c" : hm ? "m" : null; if (drag){ stop(); vu = true; } }
      if (drag && type !== "up"){ var v; if (drag === "m") v = -4 + 8 * (p.x - G.a) / (G.b - G.a); else { v = Math.max(0, A.iy(p.y)) / 2; v = v * v; } ms.set(D.clamp(Math.round(v * 2) / 2, drag === "c" ? 0.5 : -4, 4)); lire(); } if (type === "up") drag = null; render(); });
    /* titre : sans sous-titre, il est écrit en grand, sur deux lignes s'il le faut (ou {l:[ligne 1, ligne 2]}) */
    function bandeau(ctx, W, big, small, al){ var s = W < 420 ? 25 : 29, m = W - 40, L, i, a, b, w, best = 1e9, N; if (small && small.length){ M.head(ctx, W, big, small, al); return; } function lg(z){ return z.reduce(function(q, p){ return q + M.w(ctx, p[0], s, "b"); }, 0); }
      if (big.l) L = big.l; else if (typeof big === "string" && M.w(ctx, big, s, "b") > m){ N = big.replace(/ ([?:])/g, "\u00a0$1").split(" "); i = big.indexOf(" : ") + 2; if (i < 2) i = big.indexOf(", ") + 1; if (i > 1 && M.w(ctx, big.slice(i + 1), s, "b") <= m) L = [big.slice(0, i), big.slice(i + 1)]; else for (i = 1; i < N.length; i++){ a = N.slice(0, i).join(" "); b = N.slice(i).join(" "); w = Math.max(M.w(ctx, a, s, "b"), M.w(ctx, b, s, "b")); if (w < best){ best = w; L = [a, b]; } } } else L = [big];
      L = L.map(function(z){ return typeof z === "string" ? [[z]] : z; }); while (s > 15 && L.some(function(z){ return lg(z) > m; })) s -= 0.5; ctx.save(); if (al != null) ctx.globalAlpha *= al; L.forEach(function(z, j){ var x = 20; z.forEach(function(p){ x += M.T(ctx, p[0], x, L.length > 1 ? 28 + j * 32 : 42, {s:s, st:"b", c:p[1]}); }); }); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, mr = on ? Math.round(m * 10) / 10 : m, am = Math.abs(mr), nul = Math.abs(m) < 0.02, r = m > 0 ? Math.sqrt(m) : 0, fn = function(q){ return function(x){ return x + q / x; }; }, fin = !on || t >= 18.6;
      M.page(ctx, W, H); var mt = "*m* = " + nz(mr);
      if (on) bandeau(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else if (nul) M.head(ctx, W, [[mt, "OR"], [" : une droite"]], "*y* = *x*, sans le point d'abscisse 0"); else if (m > 0) M.head(ctx, W, [[mt, "OR"], [" : un sommet, un creux"]], ["le sommet (" + nz(-2 * r) + ") est plus bas que le creux (" + nz(2 * r) + ")", "sommet à " + nz(-2 * r) + ", creux à " + nz(2 * r)]); else M.head(ctx, W, [[mt, "OR"], [" : "], ["ni sommet ni creux", "RO"]], ["la pente 1 + " + nz(am) + "/*x*^{2} ne s'annule jamais", "la pente ne s'annule jamais"]);
      /* la fonction et sa dérivée, avec le nombre m du moment */
      var es = mob ? 23 : 31, E = function(n){ return [["*f*(*x*) = *x* " + (mr < 0 ? "−" : "+") + " ", "EN"], {f:[[n, "OR"], ["*x*", "EN"]]}]; }, F = function(n){ return [["*f* ′(*x*)", "BL"], [" = 1 " + (mr < 0 ? "+" : "−") + " ", "EN"], {f:[[n, "OR"], ["*x*^{2}", "EN"]]}]; }, w1 = M.eqb(ctx, E("2,5"), es).w, w2 = M.eqb(ctx, F("2,5"), es).w, ga = mob ? 18 : 40; while (w1 + w2 + ga > W - 40){ es -= 0.5; w1 = M.eqb(ctx, E("2,5"), es).w; w2 = M.eqb(ctx, F("2,5"), es).w; } var x0 = (W - w1 - w2 - ga) / 2, tn = nz(am); M.eq(ctx, E(tn), x0, 116, {s:es, a:"left"}); M.eq(ctx, F(tn), x0 + w1 + ga, 116, {s:es, a:"left"});
      /* graphe ; un nombre de l'axe s'efface si la courbe passe dessus */
      function ras(z){ return m < -0.02 && Math.abs(Math.abs(z) - Math.sqrt(-m)) < 0.45; }
      var A = G.A = M.axes(ctx, {L:mob ? 24 : 34, R:W - (mob ? 30 : 40), T:172, B:482, x0:-6, x1:6, y0:-8, y1:8, quad:true, xt:[-4, -2, 2, 4].map(function(z){ return [z, z < 0 || ras(z) ? null : D.fx(z, 0)]; }), yt:[-6, -4, -2, 2, 4, 6].map(function(z){ return [z, null]; }), nx:"*x*"}), sd = m > -0.02 ? 1 : -1;
      /* à gauche, la courbe est sous l'axe : les nombres sont écrits au-dessus */ [-4, -2].forEach(function(z){ if (!ras(z)) M.T(ctx, D.fx(z, 0), A.X(z), A.Y(0) - 14, {s:14.5, c:"GR", a:"center"}); });
      /* graduations de l'axe vertical du côté où la courbe ne passe pas */
      [-6, -4, -2, 2, 4, 6].forEach(function(z){ var g = z * sd > 0 ? -1 : 1; M.T(ctx, D.fx(z, 0), A.X(0) + g * 9, A.Y(z), {s:14.5, c:"GR", a:g < 0 ? "right" : "left"}); }); M.T(ctx, "*y*", A.X(0) - sd * 9, A.T - 8, {s:17, a:sd > 0 ? "right" : "left"});
      if (!nul) M.line(ctx, [[A.X(0), A.T], [A.X(0), A.B]], "VE", 2, [7, 5]); M.line(ctx, [[A.X(-6), A.Y(-6)], [A.X(6), A.Y(6)]], "VE", nul ? 1.4 : 2, [7, 5]);
      M.T(ctx, "*y* = *x*", A.R + 4, A.Y(3.55), {s:mob ? 15.5 : 17, c:"VE", a:"right"}); if (!nul) M.T(ctx, "*x* = 0", A.X(0) + (m > 0 ? 10 : -10), A.B - 6, {s:mob ? 15.5 : 17, c:"VE", a:m > 0 ? "left" : "right"});
      function trace(q, col, w, ds){ M.courbe(ctx, fn(q), A, -6, -0.02, col, w, ds, 300); M.courbe(ctx, fn(q), A, 0.02, 6, col, w, ds, 300); }
      if (fin && !nul) [0.5, 1, 2].forEach(function(q){ q *= sd; if (Math.abs(q) < Math.abs(m) - 0.2) trace(q, M.pale(ctx, "EN", 0.80), 1.3); }); else if (t > 6.8 && t < 13) trace(4, M.pale(ctx, "EN", 0.72), 1.5, [3, 4]);
      if (nul){ M.line(ctx, [[A.X(-6), A.Y(-6)], [A.X(6), A.Y(6)]], "EN", 3); M.cercle(ctx, A.X(0), A.Y(0), 5.5, "EN", 2.2, true); } else trace(m, "EN", 3);
      /* sommet et creux : tangentes horizontales, pieds en ±√m, coordonnées dans les quarts vides */
      if (m > 0.02) [-1, 1].forEach(function(s){ var px = A.X(s * r), py = A.Y(2 * s * r), al = D.u(m, 0.02, 0.3); ctx.save(); ctx.globalAlpha *= al; M.line(ctx, [[px, py], [px, A.Y(0)]], "RO", 1.4, [3, 3]); M.line(ctx, [[px - 26, py], [px + 26, py]], "RO", 2); if (!on && s > 0) M.poi(ctx, px, py, "RO", 7.5, vu ? null : T0); else M.pt(ctx, px, py, "RO", 6.5); if (!on || t >= 3 && t < 6.8 || t > 21.6){ /* chaque nom contre son point : au-dessus du creux, sous le sommet, dans la poche de la courbe */
        var fs = mob ? 16 : 18, xy = "(" + nz(s * Math.sqrt(mr)) + " ; " + nz(2 * s * Math.sqrt(mr)) + ")", co = !on || t < 6.8, wl = (co ? Math.max(M.w(ctx, xy, fs), M.w(ctx, "sommet", fs)) : M.w(ctx, "sommet", fs)) / (A.X(1) - A.X(0)), xg = Math.max(r * 0.5, 0.35), xc = Math.max(r + 0.5, xg + wl / 2), xd = xc + wl / 2, uy = A.Y(0) - A.Y(1), bas = Math.max(2 * r + 15 / uy, xd + m / xd + 4 / uy), lx = A.X(s * xc), ly = A.Y(s * bas) - s * fs * (co ? 1.12 : 0.5);
        if (bas > 2 * r + 26 / uy) M.line(ctx, [[px, py - s * 9], [px + (lx - px) * 0.3, A.Y(s * bas) + s * 1]], "RO", 1.2); M.T(ctx, s < 0 ? "sommet" : "creux", lx, co ? ly - fs * 0.6 : ly, {s:fs, c:"RO", a:"center"}); if (co) M.T(ctx, xy, lx, ly + fs * 0.6, {s:fs, c:"RO", a:"center"}); } ctx.restore(); });
      /* axe du paramètre m : à gauche de 0, pas d'extremum ; à droite, deux */
      var a = G.a = mob ? 38 : 44, b = G.b = W - (mob ? 47 : 56), y = G.ym = 538, Z = function(v){ return a + (v + 4) / 8 * (b - a); }, al = on ? D.u(t, 18.6, 19.2) : 1, o0 = on ? D.u(t, 15.2, 15.6) : 1; M.line(ctx, [[a, y], [b, y]], "EN", 1.3); if (fin){ ctx.save(); ctx.globalAlpha *= al; M.line(ctx, [[Z(0), y], [b, y]], "RO", 4); ctx.restore(); } [-4, -2, 0, 2, 4].forEach(function(v){ M.line(ctx, [[Z(v), y - 4], [Z(v), y + 4]], "EN", 1.2); M.T(ctx, D.fx(v, 0), Z(v), y + 23, {s:14.5, c:"GR", a:"center"}); });
      var ls = mob ? 14.5 : 16; if (o0 > 0){ ctx.save(); ctx.globalAlpha *= o0; M.T(ctx, "aucun extremum", (Z(-4) + Z(0)) / 2, y - 21, {s:ls, st:"i", c:"GR", a:"center"}); ctx.restore(); } if (fin){ ctx.save(); ctx.globalAlpha *= al; M.T(ctx, "un sommet, un creux", (Z(0) + Z(4)) / 2, y - 21, {s:ls, st:"i", c:"RO", a:"center"}); ctx.restore(); }
      M.poi(ctx, Z(m), y, "OR", 9, on || vu ? null : T0); M.T(ctx, "*m*", b + (mob ? 27 : 32), y - 1, {s:18, c:"OR", a:"center"});
      M.leg(ctx, W, H - 24, [["*m* : paramètre", "OR"], ["*f* ′ : pente", "BL"], ["asymptotes", "VE"]], mob ? 14.5 : 16); V.end();
      var q0 = on && (t < 3 || t > 6.8 && t < 10.3 || t > 13 && t < 15.2 || t > 18.6 && t < 21); ro.set(0, q0 ? "?" : m > 0.02 ? "2 (x = ±" + nz(Math.sqrt(mr)) + ")" : "0"); ro.set(1, q0 ? "?" : m > 0.02 ? nz(-2 * Math.sqrt(mr)) + " (max) et " + nz(2 * Math.sqrt(mr)) + " (min)" : "aucune"); ro.set(2, nul ? "aucune" : "x = 0"); ro.set(3, nul ? "aucune (f(x) = x)" : "y = x");
      nt(nul ? "m = 0 : f(x) = x pour x ≠ 0, une droite privée du point (0 ; 0). Plus d'asymptote verticale." : m > 0 ? "m > 0 : f′(x) = 0 ⇔ x² = m. En −√m, f′ passe de + à − : maximum local. En √m, f′ passe de − à + : minimum local. Les deux asymptotes ne bougent pas." : "m < 0 : f′(x) = 1 − m/x² > 0, donc f est croissante sur ]−∞ ; 0[ et sur ]0 ; +∞[ : aucun extremum."); }
    k.draw(function(){ if (!demo.on) lire(); wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag || !vu) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c07-famille> */
})();
