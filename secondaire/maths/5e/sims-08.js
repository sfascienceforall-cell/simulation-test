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
var P = SFA.draw.palette, F = SFA.fmt, PI = Math.PI;
function piTxt(n){ if (n === 0) return "0"; if (n % 2 === 0){ var m = n / 2; return m === 1 ? "π" : m === -1 ? "−π" : String(m).replace("-", "−") + "π"; } return n === 1 ? "π/2" : n === -1 ? "−π/2" : String(n).replace("-", "−") + "π/2"; }
function toPi(x){ var r = x / PI, q = [1, 2, 3, 4, 6, 12], i; for (i = 0; i < q.length; i++){ var p = Math.round(r * q[i]); if (Math.abs(r * q[i] - p) < 1e-6){ if (p === 0) return "0"; var n = Math.abs(p), s = p < 0 ? "−" : ""; return s + (n === 1 ? "" : n) + "π" + (q[i] === 1 ? "" : "/" + q[i]); } } return F(x, 3) + " rad"; }
function piAxes(c, S, x0, x1, y0, y1, lab){
  var ax = S.draw.axes(c, {x0:x0, x1:x1, y0:y0, y1:y1, stepX:1000, stepY:1, xl:lab || "x", yl:"y", grid:true});
  var ctx = c.ctx, n; ctx.save(); ctx.font = "600 12px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#5f6b7a"; ctx.textAlign = "center"; ctx.textBaseline = "top";
  for (n = Math.ceil(x0 / (PI / 2)); n * PI / 2 <= x1 + 1e-9; n++){ var x = n * PI / 2; ctx.strokeStyle = "#edf0f4"; ctx.beginPath(); ctx.moveTo(ax.X(x), ax.T); ctx.lineTo(ax.X(x), ax.B); ctx.stroke(); if (n !== 0) ctx.fillText(piTxt(n), ax.X(x), Math.min(ax.B, ax.Y(0)) + 4); }
  ctx.restore(); return ax;
}
function sqAxes(c, R, step){ var L = 46, Rr = 16, T = 16, B = 34, ph = c.H - T - B, pw = c.W - L - Rr, hx = R * pw / ph; return SFA.draw.axes(c, {x0:-hx, x1:hx, y0:-R, y1:R, stepX:step, stepY:step, xl:"x", yl:"y"}); }
function circle(c, ax, r, col){ var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col || "#8a95a3"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(ax.X(0), ax.Y(0), Math.abs(ax.X(r) - ax.X(0)), Math.abs(ax.Y(r) - ax.Y(0)), 0, 0, 2 * PI); ctx.stroke(); ctx.restore(); }

/* 1. Sinusoïde paramétrée */
SFA.sim({
  id:"m5-c08-sinusoide", ch:"c08", tag:"Classique",
  titre:"La sinusoïde a·sin(bx + c) + d",
  resume:"Amplitude, période, déphasage, valeur moyenne : quatre curseurs, quatre effets.",
  but:"Glisse le point rouge (phase c, valeur moyenne d) et le point orange (amplitude a, fréquence b), ou modifie les curseurs, et observe ce qui change. En mode Défi, ajuste les quatre curseurs pour recouvrir la courbe grise.",
  aRetenir:"Amplitude |a| · période T = 2π/|b| · décalage horizontal −c/b (déphasage) · valeur moyenne d (la courbe oscille entre d − |a| et d + |a|). Un b plus grand resserre la courbe.",
  piege:"La période de sin(bx) est 2π/b, pas 2π·b. Et le décalage de sin(bx + c) est c/b vers la gauche, pas c.",
  build:function(k, S){
    var c = k.canvas(420);
    var mode = k.seg("Mode", [["L", "Libre"], ["D", "Défi"]], "L");
    var a = k.slider("a (amplitude)", -3, 3, 0.5, 2, ""), b = k.slider("b (fréquence)", 0.5, 4, 0.5, 1, ""), cc = k.slider("c (phase)", -3, 3, 0.5, 0, ""), d = k.slider("d (valeur moyenne)", -2, 2, 0.5, 0, "");
    var ro = k.readouts(["Amplitude |a|", "Période 2π/|b|", "Décalage −c/b", "Max / min"]);
    var nt = k.note("", "ok");
    var TG = {a:1.5, b:2, c:1, d:-1}, axs = null, dm = "";
    c.pointer(function(t, q){
      if (!axs) return; var A = a.value, B = b.value, x0 = -cc.value / B;
      if (t === "down"){
        var dc = Math.hypot(q.x - axs.X(x0), q.y - axs.Y(d.value)), dp = Math.hypot(q.x - axs.X(x0 + PI / (2 * B)), q.y - axs.Y(d.value + A));
        dm = Math.min(dc, dp) < 30 ? (dc <= dp ? "c" : "p") : "";
      }
      if ((t === "down" || t === "drag") && dm === "c"){ d.set(Math.round(axs.iy(q.y) * 2) / 2); cc.set(Math.max(-3, Math.min(3, Math.round(-axs.ix(q.x) * B * 2) / 2))); k.redraw(); }
      if ((t === "down" || t === "drag") && dm === "p"){ a.set(Math.round((axs.iy(q.y) - d.value) * 2) / 2); var dx = axs.ix(q.x) - x0; if (dx > 0.15) b.set(Math.max(0.5, Math.min(4, Math.round(PI / (2 * dx) * 2) / 2))); k.redraw(); }
      if (t === "up") dm = "";
    });
    k.draw(function(){
      c.clear(); var A = a.value, B = b.value, C = cc.value, D = d.value;
      var ax = axs = piAxes(c, S, -2 * PI, 2 * PI, -6, 6);
      if (mode.value === "D") S.draw.fn(c, ax, function(x){ return TG.a * Math.sin(TG.b * x + TG.c) + TG.d; }, "rgba(138,149,163,.55)", 6);
      S.draw.line(c, ax.L, ax.Y(D), ax.R, ax.Y(D), P.green, 1.2, [6, 5]);
      S.draw.line(c, ax.L, ax.Y(D + Math.abs(A)), ax.R, ax.Y(D + Math.abs(A)), P.light, 1.2, [3, 3]); S.draw.line(c, ax.L, ax.Y(D - Math.abs(A)), ax.R, ax.Y(D - Math.abs(A)), P.light, 1.2, [3, 3]);
      S.draw.fn(c, ax, function(x){ return A * Math.sin(B * x + C) + D; }, P.acc, 2.8);
      var x0 = -C / B, T = 2 * PI / Math.abs(B);
      S.draw.glow(c, ax.X(x0 + PI / (2 * B)), ax.Y(D + A), 14, P.amber, 0.45); S.draw.dot(c, ax.X(x0 + PI / (2 * B)), ax.Y(D + A), 6.5, P.amber);
      S.draw.dot(c, ax.X(x0), ax.Y(D), 6.5, P.red); S.draw.label(c, "↕↔ glisse", ax.X(x0) + 10, ax.Y(D) + 16, {color:P.red, align:"left", size:10.5});
      var ctx = c.ctx; ctx.strokeStyle = P.red; ctx.lineWidth = 2; var yb = ax.Y(D + Math.abs(A) + 0.4); ctx.beginPath(); ctx.moveTo(ax.X(x0), yb); ctx.lineTo(ax.X(x0 + T), yb); ctx.stroke();
      S.draw.text(c, "T = " + F(T, 2), ax.X(x0 + T / 2), yb - 10, {size:12, color:P.red});
      ro.set(0, F(Math.abs(A), 2)); ro.set(1, F(T, 3) + " (= " + toPi(T) + ")"); ro.set(2, F(x0, 3)); ro.set(3, F(D + Math.abs(A), 2) + " / " + F(D - Math.abs(A), 2));
      if (mode.value === "D"){ var okc = [A === TG.a, B === TG.b, C === TG.c, D === TG.d], n = okc.filter(Boolean).length; nt.set(n === 4 ? "<b>Bravo : la courbe recouvre la cible.</b>" : n + " paramètre(s) sur 4 juste(s). Indices : la cible oscille entre −2,5 et 0,5 ; elle fait 2 périodes de T entre 0 et 2π.", n === 4 ? "ok" : "warn"); }
      else nt.set("f(x) = " + F(A, 1) + "·sin(" + F(B, 1) + "x " + (C < 0 ? "− " : "+ ") + F(Math.abs(C), 1) + ") " + (D < 0 ? "− " : "+ ") + F(Math.abs(D), 1) + ". La courbe passe par sa valeur moyenne (point rouge) en x = −c/b = " + F(x0, 2) + " et recommence après T = 2π/" + F(Math.abs(B), 1) + " = " + F(T, 2) + "." + (A < 0 ? " a < 0 : la courbe est retournée (elle commence en descendant)." : ""), "ok");
    });
  }
});

/* 2. Addition d'ondes et battements */
/* <v8 m5-c08-ondes> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (01/01/2027) : on accorde une guitare à l'oreille ; deux cordes de fréquences voisines vibrent au ralenti, tantôt ensemble, tantôt en opposition ; leur somme se trace en dessous : elle enfle et faiblit, |f₁ − f₂| fois par seconde */
var PI = Math.PI, TM = 2, SP = 1 / 7, nz = function(v, d){ return D.nz(v, d == null ? 1 : d); };
SFA.sim({
  id: "m5-c08-ondes", ch: "c08", tag: "Lien avec la musique",
  titre: "Deux ondes qui s'additionnent : les battements",
  resume: "Deux cordes presque accordées : le son enfle et faiblit. Tourne la cheville jusqu'à ce que le battement disparaisse.",
  but: "Les deux cordes vibrent au ralenti, leur somme se trace en dessous. Tourne une cheville (glisse-la) pour changer une fréquence, écarte une corde pour changer son amplitude, glisse le temps sur le graphique. Cherche quand les cordes vont ensemble, et quand elles s'opposent.",
  aRetenir: "sin(2πf₁t) + sin(2πf₂t) = 2·cos(π(f₁ − f₂)t)·sin(π(f₁ + f₂)t). Le facteur cos varie lentement : il donne l'enveloppe. Il y a |f₁ − f₂| battements par seconde. Accorder une corde, c'est faire disparaître ce battement.",
  piege: "La fréquence du battement est |f₁ − f₂|, pas f₁ + f₂. Et ce n'est pas la moitié de l'écart, même si on lit cos(π(f₁ − f₂)t) : l'enveloppe est |2·cos(…)|, elle est maximale deux fois par période du cosinus.",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28;
    var st = {f1: 8, f2: 9, A1: 1, A2: 1, tau: 0, run: true, muet: false, T: 0, wake: 5, drag: null, vu: false}, SL = {};
    function curseur(q, lab, mn, mx, v, u){ SL[q] = k.slider(lab, mn, mx, 0.5, v, u, function(w){ stop(); st[q] = w; }); }
    curseur("f1", "f₁ : corde 1", 2, 12, 8, "Hz"); curseur("f2", "f₂ : corde 2", 2, 12, 9, "Hz"); curseur("A1", "A₁ : amplitude de la corde 1", 0.5, 1.5, 1, ""); curseur("A2", "A₂ : amplitude de la corde 2", 0.5, 1.5, 1, "");
    k.button("Pincer les cordes", function(){ stop(); st.tau = 0; st.run = true; }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Écart |f₁ − f₂|", "Période du battement", "Amplitude max", "Amplitude min"]), nt = D.note(k);
    function r2(v){ return Math.round(v * 2) / 2; }
    function sync(){ ["f1", "f2", "A1", "A2"].forEach(function(q){ var v = r2(st[q]); if (SL[q].value !== v) SL[q].set(v); }); }
    function stop(){ if (demo.on){ st.f2 = r2(st.f2); st.tau = Math.max(0, st.tau); st.run = true; st.muet = false; sync(); } demo.stop(); }
    /* ---- démo : tout l'état se déduit du temps t ; [début, fin du réglage, f₂ avant, f₂ après] ---- */
    var ET = [[-9, 2.2, 9, 9], [13, 14.4, 9, 10], [18.3, 19.8, 10, 8.5], [23, 23.9, 8.5, 8]];   /* avant 2,2 s, les cordes vibrent déjà : tau < 0, rien n'est encore tracé */
    function drive(t){ var e = ET[0]; ET.forEach(function(z){ if (t >= z[0]) e = z; }); st.f1 = 8; st.A1 = st.A2 = 1; st.f2 = D.lerp(e[2], e[3], D.ease(D.u(t, e[0] + 0.3, e[1]))); st.muet = t >= 13 && t < e[1]; st.tau = (t < 13 ? t - e[1] : Math.max(0, t - e[1])) * SP; st.run = true; sync(); }
    function titre(t){ return D.titre(t, [[0, "Pourquoi le son bat-il ?", ["deux cordes presque accordées : 8 Hz et 9 Hz"]], [1.7, [["D'abord ensemble : fort", D.VI]], ["les deux ondes s'ajoutent : 1 + 1 = 2"]],
        [3.4, "Puis elles se décalent", ["la corde 2 vibre un peu plus vite"]], [5, [["À 0,5 s, opposées : silence", D.OTX]], ["l'une monte quand l'autre descend : 1 − 1 = 0", "l'une monte, l'autre descend : 1 − 1 = 0"]], [8, [["À 1 s, de nouveau ensemble", D.VI]], ["la corde 2 a fait un aller-retour de plus", "la corde 2 a une vibration d'avance"]],
        [9.6, [["1 battement par seconde", D.GREEN]], ["9 − 8 = 1 : c'est l'écart des fréquences"]], [13, "Et si on tend la corde 2 ?", ["la cheville tourne, la fréquence monte à 10 Hz"]], [14.8, [["2 battements par seconde", D.GREEN]], ["10 − 8 = 2 : le son bat plus vite"]],
        [18.3, "Et si on la détend ?", ["la fréquence descend à 8,5 Hz"]], [20.1, [["1 battement toutes les 2 s", D.GREEN]], ["8,5 − 8 = 0,5 : plus on s'approche, plus c'est lent", "8,5 − 8 = 0,5 : le son bat plus lentement"]],
        [23, "Encore un quart de tour…", ["la corde 2 descend à 8 Hz, comme la corde 1", "la corde 2 descend à 8 Hz"]], [24.6, [["Accordées : plus de battement", D.GREEN]], ["l'amplitude reste égale à 2"]]]); }
    /* ---- gestes : chevilles, cordes, temps ---- */
    c.pointer(function(type, q){ var p = V.pt(q), z = null; if (!G.a) return;
      G.ch.forEach(function(h, i){ if (Math.hypot(p.x - h[0], p.y - h[1]) < 24) z = "f" + (i + 1); }); if (!z && p.x > G.x0 && p.x < G.x1) G.ys.forEach(function(y, i){ if (Math.abs(p.y - y) < 27) z = "A" + (i + 1); }); if (!z && p.y > G.a.T - 6 && p.y < G.b.B + 28 && p.x > G.a.L - 16 && p.x < G.a.R + 16) z = "t";
      if (type === "move"){ c.cv.style.cursor = z === "t" ? "ew-resize" : z && z.charAt(0) === "A" ? "ns-resize" : z ? "grab" : "default"; return; }
      if (type === "down"){ if (!z) return; stop(); st.drag = z; st.p0 = p; st.v0 = st[z]; if (z.charAt(0) === "f") st.vu = true; if (z !== "t"){ k.redraw(); return; } }
      if (type === "up"){ var d0 = st.drag; st.drag = null; if (d0 && d0 !== "t"){ st.tau = 0; st.run = true; } k.redraw(); return; } if (!st.drag) return; z = st.drag;
      if (z === "t"){ st.run = false; st.tau = D.clamp(Math.round(G.a.ix(p.x) * 100) / 100, 0, TM); } else if (z.charAt(0) === "f") st[z] = D.clamp(st.v0 + Math.round((p.x - st.p0.x - p.y + st.p0.y) / 12) * 0.5, 2, 12); else { var y0 = G.ys[+z.charAt(1) - 1]; st[z] = D.clamp(r2(st.v0 + (Math.abs(p.y - y0) - Math.abs(st.p0.y - y0)) / 16), 0.5, 1.5); }
      sync(); k.redraw(); });
    /* cheville vue de côté : la palette semble s'élargir et se rétrécir quand elle tourne */
    function cheville(ctx, x, y, s, an, dk){ var rx = 5 + 11 * Math.abs(Math.cos(an)); ctx.fillStyle = D.lin(ctx, x - 4, 0, x + 4, 0, [[0, "#8793a4"], [0.45, "#eef2f6"], [1, "#6d798b"]]); ctx.fillRect(x - 3.5, Math.min(y, y + s * 22), 7, 22); D.rr(ctx, x - 7, y + s * 15 - 3, 14, 6, 2); ctx.fill();
      ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } ctx.beginPath(); ctx.ellipse(x, y, rx, 11, 0, 0, 6.2832); ctx.fillStyle = D.lin(ctx, x - rx, y - 11, x + rx, y + 11, [[0, "#ffffff"], [0.5, "#dfe4ea"], [1, "#a4afbd"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "rgba(40,55,80,.55)"; ctx.lineWidth = 1.2; ctx.stroke(); if (rx > 9){ ctx.beginPath(); ctx.ellipse(x, y, rx * 0.55, 6, 0, 0, 6.2832); ctx.strokeStyle = "rgba(40,55,80,.22)"; ctx.stroke(); } }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, f = [st.f1, st.f2], A = [st.A1, st.A2], tau = st.tau, df = Math.abs(f[0] - f[1]), As = A[0] + A[1], Am = Math.abs(A[0] - A[1]), CO = [D.BLUE, D.ORANGE], CT = [D.BLUE, D.OTX], i, j;
      function on1(q, s){ return A[q] * Math.sin(2 * PI * f[q] * s); } function som(s){ return on1(0, s) + on1(1, s); } function env(s){ return Math.sqrt(Math.max(0, A[0] * A[0] + A[1] * A[1] + 2 * A[0] * A[1] * Math.cos(2 * PI * df * s))); }
      var lo = Math.min(f[0], f[1]), hi = Math.max(f[0], f[1]), loin = df > lo / 2, ecart = nz(hi) + " − " + nz(lo) + " = " + nz(df), nb = df < 0.25 ? "" : df === 0.5 ? "1 battement toutes les 2 s" : nz(df) + (df < 2 ? " battement par seconde" : " battements par seconde");
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (df === 0) D.head(ctx, W, [["Accordées : plus de battement", D.GREEN]], ["f₁ = f₂ = " + nz(f[0]) + " Hz : l'amplitude reste égale à " + nz(As)]);
      else if (loin) D.head(ctx, W, [["Trop loin : pas de battement net", D.OTX]], ["écart " + ecart + " Hz : rapproche les fréquences", "écart " + ecart + " : rapproche-les"]);
      else D.head(ctx, W, [[nb, D.GREEN]], [ecart + " : c'est l'écart des fréquences"]);
      /* ---- la guitare, vue de dessus ---- */
      var y0 = 90, hs = 192, yb = y0 + hs, yc = y0 + hs / 2, xn = mob ? 66 : 78, xB = W * 0.57, xo = W * 0.75, xv = W - 34, hc = 46, ys = G.ys = [yc - 28, yc + 28], xp = mob ? 36 : 42, pu = 16; G.x0 = xn; G.x1 = xv; G.ch = [[xp, yc - 68], [xp, yc + 68]]; D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      var e = st.muet ? 0 : env(tau) / As;
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, yb, dk ? [[0, "#17253d"], [1, "#1d2d47"]] : [[0, "#eef3f9"], [1, "#fbfcfe"]]); ctx.fillRect(10, y0, W, hs);
        /* caisse */ function caisse(m){ ctx.beginPath(); ctx.moveTo(W + 20, y0 - 30 + m); ctx.lineTo(xB + 78, y0 - 30 + m); ctx.bezierCurveTo(xB + 18 + m, y0 - 10, xB + m, yc - 60, xB + m, yc); ctx.bezierCurveTo(xB + m, yc + 60, xB + 18 + m, yb + 10, xB + 78, yb + 30 - m); ctx.lineTo(W + 20, yb + 30 - m); ctx.closePath(); }
        ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (dk ? 0.5 : 0.28) + ")"; ctx.shadowBlur = 14; caisse(0); ctx.fillStyle = dk ? "#4b3322" : "#8a5a33"; ctx.fill(); ctx.restore(); caisse(6); ctx.fillStyle = D.lin(ctx, xB, y0, W, yb, dk ? [[0, "#7a5e3d"], [1, "#59422a"]] : [[0, "#f3dfb4"], [1, "#e2bf86"]]); ctx.fill();
        ctx.save(); caisse(6); ctx.clip(); ctx.strokeStyle = dk ? "rgba(30,18,8,.18)" : "rgba(140,90,40,.13)"; ctx.lineWidth = 1; for (i = 0; i < 17; i++){ ctx.beginPath(); ctx.moveTo(xB, y0 + 6 + i * 11.5); ctx.lineTo(W, y0 + 3 + i * 11.5 + (i % 3) * 2); ctx.stroke(); }
        /* le son sort de la rosace : ondes d'autant plus marquées que la somme est ample */ for (i = 0; i < 4; i++){ var u = ((st.T * 0.42 + i / 4) % 1); ctx.strokeStyle = D.rgba(dk ? "#b79bff" : "#6236c4", 0.75 * e * e * (1 - u)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(xo, yc, 42 + 52 * u, 0, 6.2832); ctx.stroke(); } ctx.restore();
        /* rosace */ D.disc(ctx, xo, yc, 43, dk ? "#2f2015" : "#6d4526"); D.disc(ctx, xo, yc, 40, dk ? "#8d6f49" : "#ecd09a"); D.disc(ctx, xo, yc, 37, D.rad(ctx, xo - 8, yc - 10, 4, 40, [[0, "#1c130d"], [0.8, "#35241a"], [1, "#5a3d29"]])); D.disc(ctx, xo, yc, 36, D.rad(ctx, xo, yc, 0, 36, [[0, "rgba(150,110,255," + (0.6 * e * e).toFixed(3) + ")"], [1, "rgba(150,110,255,0)"]]));
        /* chevalet */ D.rr(ctx, xv - 9, yc - 52, 20, 104, 5); ctx.fillStyle = D.lin(ctx, xv - 9, 0, xv + 11, 0, [[0, "#6b4227"], [0.4, "#4a2c19"], [1, "#331d10"]]); ctx.fill(); ctx.fillStyle = "#f4efe2"; ctx.fillRect(xv - 2, yc - 44, 4, 88);
        /* tête */ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } ctx.beginPath(); ctx.moveTo(xn, yc - hc); ctx.lineTo(xn - 10, yc - hc - 5); ctx.lineTo(20, yc - hc - 5); ctx.quadraticCurveTo(12, yc - hc - 3, 16, yc - 20); ctx.quadraticCurveTo(24, yc, 16, yc + 20); ctx.quadraticCurveTo(12, yc + hc + 3, 20, yc + hc + 5); ctx.lineTo(xn - 10, yc + hc + 5); ctx.lineTo(xn, yc + hc); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, yc - hc, 0, yc + hc, dk ? [[0, "#6a4a30"], [1, "#4b321f"]] : [[0, "#b9824f"], [1, "#94613a"]]); ctx.fill(); ctx.restore();
        /* manche et frettes */ var xm = xo - 34; ctx.fillStyle = D.lin(ctx, 0, yc - hc, 0, yc + hc, dk ? [[0, "#8a6d49"], [0.5, "#79603f"], [1, "#5d4830"]] : [[0, "#e9cd9c"], [0.5, "#f3dfb8"], [1, "#d9b67e"]]); ctx.fillRect(xn, yc - hc, xm - xn, hc * 2); ctx.strokeStyle = "rgba(70,40,15,.4)"; ctx.lineWidth = 1; ctx.strokeRect(xn, yc - hc, xm - xn, hc * 2);
        for (i = 1; i < 17; i++){ var fx = xn + (xv - xn) * (1 - Math.pow(2, -i / 12)) * 1.0; if (fx > xm - 3) break; ctx.fillStyle = D.lin(ctx, fx - 1.5, 0, fx + 1.5, 0, [[0, "#9aa4b1"], [0.5, "#ffffff"], [1, "#7c8796"]]); ctx.fillRect(fx - 1.5, yc - hc, 3, hc * 2); } [3, 5, 7, 9].forEach(function(n){ var a = 1 - Math.pow(2, -(n - 1) / 12), b = 1 - Math.pow(2, -n / 12), dx = xn + (xv - xn) * (a + b) / 2; if (dx < xm - 8) D.disc(ctx, dx, yc, 4, dk ? "rgba(30,18,8,.5)" : "rgba(110,70,30,.35)"); });
        ctx.fillStyle = "#f7f3e8"; ctx.fillRect(xn - 3, yc - hc, 6, hc * 2); ctx.strokeStyle = "rgba(70,40,15,.35)"; ctx.strokeRect(xn - 3, yc - hc, 6, hc * 2); });
      /* cordes : ventre au milieu, amplitude agrandie */
      for (i = 0; i < 2; i++) (function(i){ var yy = ys[i], v = st.muet || st.drag === "f1" || st.drag === "f2" ? 0 : st.drag === "A" + (i + 1) ? A[i] : on1(i, tau), sh = function(m){ var P = []; for (j = 0; j <= 40; j++) P.push([xn + (xv - xn) * j / 40, yy - m * pu * Math.sin(PI * j / 40)]); return P; };
        D.raw(ctx, function(){ var cn = dk ? (i ? "#ffb95e" : "#7db6ff") : (i ? "#d9730a" : "#1a5fa8"), F = sh(A[i]).concat(sh(-A[i]).reverse()); if (!st.muet){ ctx.beginPath(); F.forEach(function(q, n){ if (n) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = D.rgba(cn, dk ? 0.24 : 0.17); ctx.fill(); }
          D.line(ctx, sh(v).map(function(q){ return [q[0], q[1] + 3]; }), "rgba(40,20,5,.22)", 3); D.line(ctx, [[xp, yy], [xn, yy]], cn, 2.4); D.line(ctx, sh(v), cn, i ? 3.6 : 3.6); D.disc(ctx, xp, yy, 7.5, "#7c8796"); D.disc(ctx, xp, yy, 6, D.rad(ctx, xp - 2, yy - 2, 0, 7, [[0, "#ffffff"], [1, "#a4afbd"]])); D.disc(ctx, xp, yy, 2, "#5b6778"); }); })(i);
      D.raw(ctx, function(){ cheville(ctx, G.ch[0][0], G.ch[0][1], 1, f[0] * 1.35, dk); cheville(ctx, G.ch[1][0], G.ch[1][1], -1, f[1] * 1.35, dk); }); if (!on && !st.vu) D.appel(ctx, G.ch[1][0], G.ch[1][1], 17, D.OTX, st.T);
      ctx.restore();
      for (i = 0; i < 2; i++) D.tag(ctx, "corde " + (i + 1) + " : " + nz(f[i]) + " Hz", xp + 28, i ? yb - 20 : y0 + 20, {s: 13.5, c: CT[i], a: "left"});
      var cp = Math.cos(2 * PI * df * tau), ph = st.muet || st.drag && st.drag !== "t" ? "" : df === 0 ? ["toujours ensemble"] : cp > 0.5 ? ["ensemble : son fort", "ensemble"] : cp < -0.92 ? [Am ? "opposées : son faible" : "opposées : silence", "opposées"] : cp < -0.5 ? ["opposées"] : ["décalées"]; if (ph) D.tag(ctx, D.pick(ctx, ph, 13.5, 800, W - 22 - (xp + 28) - 128), W - 22, y0 + 20, {s: 13.5, c: cp > 0.5 ? D.VI : D.INK, a: "right"}); D.tag(ctx, "ralenti 7 ×", W - 22, yb - 20, {s: 12.8, c: D.MUT, a: "right"});
      /* ---- les deux ondes, puis leur somme ---- */
      var y1 = yb + 8, a, b, L = 42, R = W - 26, xt = [0, 0.5, 1, 1.5, 2], T1 = y1 + 32, B1 = T1 + 76, T2 = B1 + 42, B2 = VH - 44, m1 = Math.max(1.12, Math.max(A[0], A[1]) * 1.1), m2 = Math.max(2.2, As * 1.1), y2 = As > 2 ? [-3, 0, 3] : [-2, 0, 2]; D.card(ctx, 10, y1, W - 20, VH - 10 - y1);
      a = G.a = D.plot(ctx, {L: L, R: R, T: T1, B: B1, x0: 0, x1: TM, y0: -m1, y1: m1, xt: xt.map(function(v){ return [v, null]; }), yt: [-1, 0, 1].map(function(v){ return [v, D.fx(v, 0)]; })}); b = G.b = D.plot(ctx, {L: L, R: R, T: T2, B: B2, x0: 0, x1: TM, y0: -m2, y1: m2, xt: xt.map(function(v){ return [v, nz(v)]; }), yt: y2.map(function(v){ return [v, D.fx(v, 0)]; })});
      D.line(ctx, [[L, a.Y(0)], [R, a.Y(0)]], D.rgba("#7186a3", 0.6), 1); D.line(ctx, [[L, b.Y(0)], [R, b.Y(0)]], D.rgba("#7186a3", 0.6), 1);
      function trace(ax, fn, s1, col, w, al, dash){ if (s1 <= 0) return; var P = [], n = Math.max(2, Math.round((R - L) * s1 / TM / 0.8)); for (var j = 0; j <= n; j++) P.push([ax.X(s1 * j / n), ax.Y(fn(s1 * j / n))]); ctx.save(); ctx.globalAlpha = al; D.line(ctx, P, col, w, dash); ctx.restore(); }
      var tout = !on || t > 9.6, vu = st.muet ? 0 : D.clamp(tau, 0, TM), l1 = mob ? 1.9 : 2.3; if (tout){ trace(a, function(s){ return on1(0, s); }, TM, CO[0], l1, 0.34); trace(a, function(s){ return on1(1, s); }, TM, CO[1], l1, 0.4); trace(b, som, TM, D.VI, l1, 0.34); }
      trace(a, function(s){ return on1(0, s); }, vu, CO[0], l1, 1); trace(a, function(s){ return on1(1, s); }, vu, CO[1], l1, 1); trace(b, som, vu, D.VI, l1 + 0.3, 1);
      if (tout){ trace(b, env, TM, D.GREEN, 2, 1, [6, 4]); trace(b, function(s){ return -env(s); }, TM, D.GREEN, 2, 1, [6, 4]); }
      var px = a.X(vu); if (!st.muet){ D.line(ctx, [[px, T1 - 2], [px, B2]], D.rgba(D.INK, 0.6), 1.6, [4, 4]); if (tau >= 0){ D.dot(ctx, px, a.Y(on1(0, vu)), D.BLUE, 5); D.dot(ctx, px, a.Y(on1(1, vu)), D.OTX, 5); D.dot(ctx, px, b.Y(som(vu)), D.VI, 6); } D.dot(ctx, px, B2 - 1, D.INK, 4.4); if (!on && !st.run && st.drag !== "t") D.appel(ctx, px, B2, 7, D.INK, st.T); }
      var hl = {s: mob ? 13.2 : 14.5, w: 800, a: "left", halo: true, hw: 8}; D.T(ctx, "les deux ondes", 24, y1 + 17, {s: hl.s, w: 800, a: "left", c: D.INK}); D.T(ctx, "corde 1", W - 24 - (mob ? 62 : 70), y1 + 17, {s: hl.s, w: 800, a: "right", c: D.BLUE}); D.T(ctx, "corde 2", W - 24, y1 + 17, {s: hl.s, w: 800, a: "right", c: D.OTX});
      hl.c = D.VI; D.T(ctx, "leur somme : le son", 24, B1 + 22, hl); if (tout){ hl.c = D.GREEN; hl.a = "right"; D.T(ctx, "enveloppe", W - 24, B1 + 22, hl); } D.T(ctx, "temps (s)", W - 24, B2 + 25, {s: 13, w: 800, c: D.INK, a: "right"});
      /* période du battement : d'un maximum au suivant */
      if (tout && !st.muet && df >= 0.25 && !loin){ var per = 1 / df, xe = b.X(per), tp = (D.sg(per, 2) === " = " ? "" : "≈ ") + nz(per, 2) + " s", wt = D.tagW(ctx, tp, 13.5); if (per <= TM && xe - L > wt + 14){ var ya = T2 - 2; D.line(ctx, [[xe, ya + 4], [xe, B2]], D.GREEN, 1.4, [3, 3]); D.arrow(ctx, L + 40, ya, L + 2, ya, D.GREEN, 2, 8); D.arrow(ctx, xe - 40 < L + 2 ? L + 4 : xe - 40, ya, xe - 1, ya, D.GREEN, 2, 8); D.line(ctx, [[L + 8, ya], [xe - 8, ya]], D.GREEN, 2); D.tag(ctx, tp, (L + xe) / 2, ya, {s: 13.5, c: D.GREEN}); } }
      V.end();
      var ca = on && (t < 9.6 || t >= 13 && t < 14.8 || t >= 18.3 && t < 20.1 || t >= 23 && t < 24.6); ro.set(0, ca ? "?" : nz(df) + " Hz"); ro.set(1, ca ? "?" : df === 0 ? "aucune" : loin ? "pas net" : (D.sg(1 / df, 2) === " = " ? "" : "≈ ") + nz(1 / df, 2) + " s"); ro.set(2, on && t < 1.7 ? "?" : nz(As)); ro.set(3, on && (t < 5 || t >= 23 && t < 24.6) ? "?" : nz(df === 0 ? As : Am));
      function cf(v){ return v === 1 ? "π" : nz(v) + "π"; } var fo = A[0] === A[1] ? "sin(" + cf(2 * f[0]) + "t) + sin(" + cf(2 * f[1]) + "t) = 2 cos(" + cf(df) + "t) sin(" + cf(f[0] + f[1]) + "t)" : "";
      if (on) nt(t < 9.6 ? "Fréquences d'exemple, très basses, pour voir les ondes. Avec deux vraies cordes à 110 Hz et 111 Hz, on entend la même chose : un son qui enfle et faiblit." : t < 13 ? "sin(16πt) + sin(18πt) = 2 cos(πt) sin(17πt). Le facteur 2 cos(πt) varie lentement : sa valeur absolue est l'enveloppe, maximale à 0 s, 1 s, 2 s." : t < 14.8 ? "Tendre une corde augmente sa fréquence." : t < 18.3 ? "sin(16πt) + sin(20πt) = 2 cos(2πt) sin(18πt) : l'enveloppe est maximale toutes les 0,5 s." : t < 20.1 ? "Détendre une corde diminue sa fréquence." : t < 23 ? "sin(16πt) + sin(17πt) = 2 cos(0,5πt) sin(16,5πt) : l'enveloppe est maximale toutes les 2 s." : t < 24.6 ? "On tourne la cheville tant que le son bat encore." : "Mêmes fréquences, départ ensemble : sin(16πt) + sin(16πt) = 2 sin(16πt). L'enveloppe est constante : le guitariste sait que les deux cordes sont accordées.");
      else if (df === 0) nt("f₁ = f₂ : les deux cordes restent ensemble, la somme est une sinusoïde d'amplitude " + nz(As) + " et de fréquence " + nz(f[0]) + " Hz. Plus de battement : elles sont accordées.", "ok");
      else if (loin) nt("L'écart vaut " + nz(df) + " Hz, plus de la moitié de la plus petite fréquence : l'enveloppe varie presque aussi vite que les ondes, on ne distingue plus de battement. Rapproche f₁ et f₂.", "warn");
      else nt((fo ? (A[0] === 1 ? "" : "Avec A₁ = A₂ = " + nz(A[0]) + ", on met " + nz(A[0]) + " en facteur : ") + fo + ". " : "") + "L'amplitude passe de " + nz(As) + " (cordes ensemble) à " + nz(Am) + " (cordes opposées), puis revient à " + nz(As) + " en " + (df === 1 ? "" : "1/" + nz(df) + D.sg(1 / df, 2)) + nz(1 / df, 2) + " s." + (Am ? " Les amplitudes sont différentes : le son faiblit sans s'éteindre." : ""));
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.run && !(st.drag && st.drag !== "t")){ st.tau += dt * SP; if (st.tau > TM) st.tau = 0; st.wake = 5; } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m5-c08-ondes> */

/* 3. sin(a + b) sur le cercle */
/* <v8 m5-c08-addition-cercle> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la hauteur de B se coupe en deux morceaux, sin a cos b puis cos a sin b ; la fausse formule sin a + sin b dépasse 1 */
var M = D.M, H = 620, PI = Math.PI, RA = PI / 180;
SFA.sim({
  id:"m5-c08-addition-cercle", ch:"c08", tag:"Géométrie",
  titre:"La formule d'addition sur le cercle trigonométrique",
  resume:"La hauteur de B se coupe en deux morceaux : sin a cos b, puis cos a sin b.",
  but:"Attrape A (angle a) ou B (angle a + b) et fais-les glisser sur le cercle. Regarde les deux morceaux, bleu et orange : ils s'ajoutent toujours pour donner la hauteur de B. Passe ensuite au cosinus, puis active « b = a » pour la duplication.",
  aRetenir:"sin(a + b) = sin a cos b + cos a sin b · cos(a + b) = cos a cos b − sin a sin b. Duplication (b = a) : sin 2a = 2 sin a cos a, cos 2a = cos²a − sin²a = 1 − 2sin²a = 2cos²a − 1.",
  piege:"sin(a + b) ≠ sin a + sin b : pour a = b = 90°, sin(a + b) = sin 180° = 0 alors que sin a + sin b = 2. Et sin 2a ≠ 2 sin a.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {h:[]}, drag = null, wake = 5, v = {a:50, b:35}, zo = 1;
    var fo = k.seg("Formule", [["s", "sin(a + b)"], ["c", "cos(a + b)"]], "s", stop), sa = k.slider("a", 0, 180, 5, 50, "°", stop), sb = k.slider("b", 0, 180, 5, 35, "°", stop), dup = k.toggle("b = a (formules de duplication)", false, stop);
    var demo = D.demo(k, function(){ fo.set("s"); if (dup.value) dup.set(false); demo.on = true; drive(0); }), ro = k.readouts(["sin(a + b) directement", "sin a cos b + cos a sin b", "sin a + sin b (faux)", "cos(a + b)"]), nt = D.note(k);
    function stop(){ demo.stop(); wake = 3; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ v = {a:va(t, [[21.6, 50], [23.2, 30], [23.6, 30], [25, 60], [25.3, 60], [26.6, 50]]), b:va(t, [[21.6, 35], [23.2, 50], [23.6, 50], [25, 25], [25.3, 25], [26.6, 35]])}; sa.set(Math.round(v.a / 5) * 5); sb.set(Math.round(v.b / 5) * 5); }
    var TI = [[0, {l:["Peut-on couper", "sin(*a* + *b*) en deux ?"]}],
      [3.6, {l:[[["Pas comme ça : "], ["1,34", "RO"]], "or un sinus ne dépasse pas 1"]}],
      [7.2, "On projette *B* sur la droite (*OA*)"],
      [10.4, [["Morceau bleu : "], ["sin *a* cos *b*", "BL"]]],
      [14, [["Morceau orange : "], ["cos *a* sin *b*", "OR"]]],
      [17.6, [["La somme : "], ["la hauteur de *B*", "VE"]]],
      [21.6, {l:["Oui, en croisant", "sinus et cosinus"]}]];
    /* ---- gestes : A et B glissent sur le cercle ---- */
    c.pointer(function(type, q){ var p = V.pt(q), b = null, bd = 32; G.h.forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; b = h[0]; } }); wake = 3;
      if (type === "move"){ c.cv.style.cursor = b ? "grab" : "default"; return; } if (type === "down" && b){ if (b === "b" && dup.value) return; stop(); drag = b; }
      if (type === "drag" && drag){ var an = (Math.atan2(G.cy - p.y, p.x - G.cx) / RA + 360) % 360; if (drag === "a") sa.set(D.clamp(Math.round((an > 270 ? 0 : an) / 5) * 5, 0, zo > 0.3 ? Math.max(0, 98 - sb.value) : 180)); else { an = (an - sa.value + 360) % 360; sb.set(D.clamp(Math.round((an > 270 ? 0 : an) / 5) * 5, 0, zo > 0.3 ? Math.max(0, 98 - sa.value) : 180)); } }
      if (type === "up") drag = null; });
    function n4(z){ return D.fx(z, 4); }
    function part(ctx, o, f){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); f(); ctx.restore(); } }
    function bloc(ctx, x, y0, y1, w, col, hz){ M.zone(ctx, function(z){ if (hz) z.rect(Math.min(y0, y1), x, Math.abs(y1 - y0), w); else z.rect(x, Math.min(y0, y1), w, Math.abs(y1 - y0)); }, col, 0.34); var L = hz ? [[y0, x], [y1, x], [y1, x + w], [y0, x + w], [y0, x]] : [[x, y0], [x + w, y0], [x + w, y1], [x, y1], [x, y0]]; M.line(ctx, L, col, 1.6); }
    /* titre : sans sous-titre, il est écrit en grand, sur deux lignes s'il le faut (ou {l:[ligne 1, ligne 2]}) */
    function bandeau(ctx, W, big, small, al){ var s = W < 420 ? 25 : 29, m = W - 40, L, i, a, b, w, best = 1e9, N; if (small && small.length){ M.head(ctx, W, big, small, al); return; } function lg(z){ return z.reduce(function(q, p){ return q + M.w(ctx, p[0], s, "b"); }, 0); }
      if (big.l) L = big.l; else if (typeof big === "string" && M.w(ctx, big, s, "b") > m){ N = big.replace(/ ([?:])/g, "\u00a0$1").split(" "); i = big.indexOf(" : ") + 2; if (i < 2) i = big.indexOf(", ") + 1; if (i > 1 && M.w(ctx, big.slice(i + 1), s, "b") <= m) L = [big.slice(0, i), big.slice(i + 1)]; else for (i = 1; i < N.length; i++){ a = N.slice(0, i).join(" "); b = N.slice(i).join(" "); w = Math.max(M.w(ctx, a, s, "b"), M.w(ctx, b, s, "b")); if (w < best){ best = w; L = [a, b]; } } } else L = [big];
      L = L.map(function(z){ return typeof z === "string" ? [[z]] : z; }); while (s > 15 && L.some(function(z){ return lg(z) > m; })) s -= 0.5; ctx.save(); if (al != null) ctx.globalAlpha *= al; L.forEach(function(z, j){ var x = 20; z.forEach(function(p){ x += M.T(ctx, p[0], x, L.length > 1 ? 28 + j * 32 : 42, {s:s, st:"b", c:p[1]}); }); }); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, mob = W < 470, hd = D.titre(t, TI), cs = fo.value === "c", A = v.a * RA, B = v.b * RA, sn = Math.sin, co = Math.cos, du = dup.value && !on;
      var v1 = cs ? co(A) * co(B) : sn(A) * co(B), v2 = cs ? -sn(A) * sn(B) : co(A) * sn(B), tot = v1 + v2, faux = cs ? co(A) + co(B) : sn(A) + sn(B), dir = cs ? co(A + B) : sn(A + B), deg = Math.round(v.a) + Math.round(v.b), nf = cs ? "cos" : "sin";
      M.page(ctx, W, H);
      if (on) bandeau(ctx, W, hd[1], hd[2], 0.5 + 0.5 * D.u(t, hd[0], hd[0] + 0.25)); else M.head(ctx, W, [[nf + " " + deg + "°" + D.sg(dir, 4)], [D.nz(dir, 4), "VE"]], cs ? ["abscisse de *P*, puis recul de *P* à *B*"] : ["hauteur de *P*, puis " + (v2 < -5e-5 ? "descente" : "montée") + " de *P* à *B*"]);
      /* ---- l'équation se complète ---- */
      var q1 = !on || t >= 10.6, q2 = !on || t >= 14, q3 = !on || t >= 17.6, g = [[nf + "(*a* + *b*)", "VE"], " = "], dd = [[cs ? "cos *a* cos *b*" : "sin *a* cos *b*", "BL"], cs ? " − " : " + ", [cs ? "sin *a* sin *b*" : "cos *a* sin *b*", "OR"]];
      if (du){ g = [[nf + " 2*a*", "VE"], " = "]; dd = cs ? [["cos^{2}*a*", "BL"], " − ", ["sin^{2}*a*", "OR"]] : [["sin *a* cos *a*", "BL"], " + ", ["cos *a* sin *a*", "OR"]]; }
      var ye, MQ = function(L, y, s){ M.eq(ctx, L, W / 2, y, {s:s, mx:W - 30}); }, dr = q1 ? [dd[0], dd[1], q2 ? dd[2] : ["?", "GR"]] : [["?", "GR"]];
      if (on && t < 7.2){ var fx = [["sin(*a* + *b*)", "VE"], t < 3.6 ? " = " : " ≠ ", ["sin *a* + sin *b*", "RO"]]; if (t < 3.6) fx.push(" ?"); MQ(fx, mob ? 120 : 114, mob ? 29 : 36); ye = mob ? 158 : 152; if (t >= 3.6) M.T(ctx, "0,766 + 0,574 ≈ 1,34", W / 2, ye, {s:mob ? 18 : 19, c:"RO", a:"center"}); }
      else if (mob){ MQ(g, 104, 29); MQ(dr, 138, 31); ye = 171; } else { MQ(g.concat(dr), 114, 36); ye = 152; }
      if (!on || t >= 7.2){ var s4 = mob ? 18 : 19, z4 = function(z){ return D.nz(z, 4); }, nn = [[q3 ? z4(tot) : "?", q3 ? "VE" : "GR"], q3 && D.sg(tot, 4) + D.sg(v1, 4) + D.sg(v2, 4) !== " =  =  = " ? " ≈ " : " = ", q1 ? [z4(v1), "BL"] : ["?", "GR"], cs || v2 < -5e-5 ? " − " : " + ", q2 ? [z4(Math.abs(v2)), "OR"] : ["?", "GR"]]; part(ctx, on ? D.u(t, 10.6, 11) : 1, function(){ MQ(nn, ye, s4); }); }
      /* ---- cercle trigonométrique ---- */
      /* démo : on voit de près le haut du cercle (zo = 1) ; réglages : le cercle entier (zo = 0) */
      var ez = D.ease(zo), dt2 = mob ? 84 : 158, rz = Math.min((W - 18 - (mob ? 92 : 156)) / 1.2, 262), rf = Math.min((W - 34 - dt2 + (mob ? 14 : 0)) / 2, 168), tp = mob ? 190 : 172, r = G.r = D.lerp(rf, rz, ez), cx = G.cx = D.lerp(32 + rf, 18 + 0.2 * rz, ez), cy = G.cy = D.lerp(cs ? tp + rf + 34 : tp + 1.3 * rf + (mob ? 38 : 28), Math.max(tp + 1.36 * rz + 6, mob ? 474 : 490), ez), X = function(x){ return cx + x * r; }, Y = function(y){ return cy - y * r; }, lw = 20, xc = cx + r + D.lerp(mob ? 16 : 30, mob ? 15 : 22, ez), ba = D.lerp(r + 10, 0.13 * r, ez);
      M.fl(ctx, Math.max(8, cx - r - 10), cy, cs ? cx + r + 30 : xc + lw + (mob ? 24 : 34), cy, "EN", 1.2, 8); M.fl(ctx, cx, cy + ba, cx, cy - r - 26, "EN", 1.2, 8); D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(cx, cy, r, D.lerp(PI, 0.12, ez), -D.lerp(PI, 1.75, ez), true); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.8; ctx.stroke(); }); M.T(ctx, "*O*", cx - 12, cy + 13, {s:17, a:"center"}); M.T(ctx, "1", cx + r + 9, cy + 14, {s:15, c:"GR", a:"center"});
      var xa = co(A), ya = sn(A), xb = co(A + B), yb = sn(A + B), xp = co(B) * xa, yp = co(B) * ya;
      var f0 = on ? 1 - D.u(t, 6.8, 7.2) : 0, pj = on ? D.ease(D.u(t, 7.5, 9.2)) : 1, h1 = on ? D.ease(D.u(t, 10.6, 11.8)) : 1, h2 = on ? D.ease(D.u(t, 14.2, 15.4)) : 1, h3 = on ? D.u(t, 17.6, 18.2) : 1;
      /* hauteur 1 : le sinus ne va pas plus haut */
      if (!cs) part(ctx, on ? Math.max(f0, 0) : 0.9, function(){ M.line(ctx, [[cx, Y(1)], [xc + lw + 8, Y(1)]], "GR", 1.1, [4, 4]); M.T(ctx, "1", xc + lw + 14, Y(1), {s:16, c:"GR"}); });
      /* ---- scène 1 : sin a + sin b dépasse 1 ---- */
      part(ctx, f0, function(){ var g1 = D.ease(D.u(t, 0.3, 1.5)), g2 = D.ease(D.u(t, 1.7, 3)), ua = sn(A), ub = sn(B), zx = co(B), zy = ub;
        M.line(ctx, [[cx, cy], [X(zx), Y(zy)]], "GR", 1.2, [5, 4]); M.angle(ctx, cx, cy, r * 0.40, 0, -B, "GR", "*b*", 17);
        M.line(ctx, [[X(xa), cy], [X(xa), Y(ua)]], "RO", 3); M.line(ctx, [[X(zx), cy], [X(zx), Y(zy)]], "RO", 3); M.pt(ctx, X(zx), Y(zy), "GR", 4.5);
        M.line(ctx, [[X(xa), Y(ua)], [xc, Y(ua)]], M.pale(ctx, "RO", 0.45), 1, [3, 4]);
        if (g1 > 0){ bloc(ctx, xc, cy, Y(ua * g1), lw, "RO"); part(ctx, g1 * 2 - 1, function(){ M.T(ctx, "sin *a*", xc + lw + 7, Y(ua / 2), {s:17, c:"RO"}); }); } if (g2 > 0){ bloc(ctx, xc, Y(ua), Y(ua + ub * g2), lw, "RO"); part(ctx, g2 * 2 - 1, function(){ M.T(ctx, "sin *b*", xc + lw + 7, Y(ua + ub * 0.27), {s:17, c:"RO"}); }); } if (t >= 3.6) M.T(ctx, "1,34", xc + lw / 2, Y(ua + ub) - 13, {s:18, c:"RO", a:"center"}); });
      /* ---- rayons et angles ---- */
      M.line(ctx, [[cx, cy], [X(xa), Y(ya)]], "EN", 1.6); M.line(ctx, [[cx, cy], [X(xb), Y(yb)]], "EN", 1.6);
      var ra = r * 0.20, lab = function(a0, a1, rr, n){ if (a1 - a0 < 0.06) return; M.angle(ctx, cx, cy, rr, -a0, -a1, "EN"); if (a1 - a0 > 0.28){ var m = (a0 + a1) / 2; M.T(ctx, n, cx + co(m) * (rr + 11), cy - sn(m) * (rr + 11), {s:17, a:"center"}); } }; lab(0, A, ra, "*a*"); lab(A, A + B, ra * 1.16, du ? "*a*" : "*b*");
      /* ---- projection : OP = cos b, PB = sin b ---- */
      if (pj > 0){ var ux = D.lerp(xb, xp, pj), uy = D.lerp(yb, yp, pj); M.line(ctx, [[X(xb), Y(yb)], [X(ux), Y(uy)]], "EN", 3); part(ctx, D.u(pj, 0.9, 1), function(){ M.line(ctx, [[cx, cy], [X(xp), Y(yp)]], "EN", 3);
          var e = 9 / r, sg = co(B) < 0 ? -1 : 1, a1 = [-xa * e * sg, -ya * e * sg], b1 = [-ya * e, xa * e]; if (Math.abs(co(B)) > 0.08 && sn(B) > 0.08) M.line(ctx, [[X(xp + a1[0]), Y(yp + a1[1])], [X(xp + a1[0] + b1[0]), Y(yp + a1[1] + b1[1])], [X(xp + b1[0]), Y(yp + b1[1])]], "EN", 1.3);
          if ((!on || t < 21.6) && r * sn(B) > 95 && r * co(B) > 115 && xp > 0){ M.T(ctx, "sin *b*", X(xp * 0.56 + xb * 0.44 - xa * 0.12), Y(yp * 0.56 + yb * 0.44 - ya * 0.12), {s:16, c:"GR", a:"center"}); M.T(ctx, "cos *b*", X(xp * 0.72 - ya * 0.145), Y(yp * 0.72 + xa * 0.115), {s:16, c:"GR", a:"center"}); } }); }
      /* ---- les deux morceaux ---- */
      if (!cs){ if (h1 > 0){ M.line(ctx, [[X(xp), cy], [X(xp), Y(yp * h1)]], "BL", 4.5); bloc(ctx, xc, cy, Y(v1 * h1), v1 * v2 < -1e-6 ? lw / 2 : lw, "BL"); }
        if (h1 >= 1) part(ctx, 1, function(){ M.line(ctx, [[X(Math.min(xp, xb)), Y(yp)], [xc, Y(yp)]], "GR", 1.1, [4, 4]); });
        if (h2 > 0){ M.line(ctx, [[X(xb), Y(yp)], [X(xb), Y(D.lerp(yp, yb, h2))]], "OR", 4.5); bloc(ctx, v1 * v2 < -1e-6 ? xc + lw / 2 : xc, Y(v1), Y(v1 + v2 * h2), v1 * v2 < -1e-6 ? lw / 2 : lw, "OR"); }
        part(ctx, h3, function(){ M.line(ctx, [[X(xb), Y(yb)], [xc + lw + 10, Y(yb)]], "VE", 1.3, [5, 4]); M.fl(ctx, xc + lw + 10, cy, xc + lw + 10, Y(tot), "VE", 2.6, 10); });
        if (!mob && Math.abs(v1) > 0.13) part(ctx, h1, function(){ M.T(ctx, du ? "sin *a* cos *a*" : "sin *a* cos *b*", xc + lw + 18, Y(v1 / 2), {s:17, c:"BL"}); }); if (!mob && Math.abs(v2) > 0.13 && Math.abs(v1 + v2 / 2 - v1 / 2) > 0.12) part(ctx, h2, function(){ M.T(ctx, du ? "cos *a* sin *a*" : "cos *a* sin *b*", xc + lw + 18, Y(v1 + v2 / 2), {s:17, c:"OR"}); });
        /* la fausse formule, en repère */
        if (!on && Math.abs(faux - tot) > 0.03){ var yf = Math.max(Y(faux), cy - 1.3 * r), hors = Y(faux) < cy - 1.3 * r; if (hors) M.fl(ctx, xc + lw / 2, yf + 16, xc + lw / 2, yf + 2, "RO", 2, 9); else M.line(ctx, [[xc - 5, yf], [xc + lw + 5, yf]], "RO", 2.4); if (mob || hors) M.T(ctx, mob ? D.nz(faux, 2) : (du ? "2 sin *a*" : "sin *a* + sin *b*") + D.sg(faux, 2) + D.nz(faux, 2), mob ? xc + lw / 2 : W - 14, yf - 12, {s:16, c:"RO", a:mob ? "center" : "right"}); else if (Math.abs(Y(v1 / 2) - yf) > 18 && Math.abs(Y(v1 + v2 / 2) - yf) > 18 && Math.abs(Y(1) - yf) > 14) M.T(ctx, du ? "2 sin *a*" : "sin *a* + sin *b*", xc + lw + 18, yf, {s:16, c:"RO"}); } }
      else { var yh = cy + r + 22; M.line(ctx, [[cx, Y(yp)], [X(xp), Y(yp)]], "BL", 4.5); M.line(ctx, [[X(xp), Y(yb)], [X(xb), Y(yb)]], "OR", 4.5); M.line(ctx, [[X(xp), Y(Math.max(yp, yb))], [X(xp), yh]], "GR", 1.1, [4, 4]); M.line(ctx, [[X(xb), Y(yb)], [X(xb), yh + 16]], "VE", 1.3, [5, 4]); bloc(ctx, yh, cx, X(v1), 9, "BL", 1); bloc(ctx, yh + 9, X(v1), X(v1 + v2), 9, "OR", 1); M.line(ctx, [[cx, yh - 3], [cx, yh + 26]], "EN", 1.2); M.fl(ctx, cx, yh + 24, X(tot), yh + 24, "VE", 2.6, 10); }
      /* ---- points, poignées ---- */
      G.h = []; part(ctx, D.u(pj, 0.5, 1), function(){ M.pt(ctx, X(xp), Y(yp), "EN", 5); if (sn(B) > 0.12) M.T(ctx, "*P*", X(xp + ya * 0.12), Y(yp - xa * 0.12), {s:18, a:"center"}); });
      if (on){ M.pt(ctx, X(xa), Y(ya), "EN", 6); M.pt(ctx, X(xb), Y(yb), "VE", 7); } else { M.poi(ctx, X(xa), Y(ya), "EN", 7.5); if (du) M.pt(ctx, X(xb), Y(yb), "VE", 7); else M.poi(ctx, X(xb), Y(yb), "VE", 8, T0 < 9 ? T0 : null); G.h = [["a", X(xa), Y(ya)], ["b", X(xb), Y(yb)]]; }
      var ko = 1 + 18 / r, ea = Math.abs(xa) < 0.12 ? (xa < -1e-9 ? 0.12 : -0.12) : A < 0.1 ? (B < 0.2 ? -0.32 : 0.15) : A > 3.05 ? -0.15 : B < 0.2 ? -0.1 : 0, s2 = (A + B) % PI, eb = Math.abs(xb) < 0.12 ? 0.11 * (xb < 0 ? 1 : -1) : s2 < 0.1 || s2 > 3.05 ? (xb < 0 ? -0.15 : 0.15) : 0; M.T(ctx, "*A*", X(co(A + ea) * ko), Y(sn(A + ea) * ko), {s:19, a:"center"}); M.T(ctx, "*B*", X(co(A + B + eb) * ko), Y(sn(A + B + eb) * ko), {s:19, c:"VE", a:"center"});
      M.leg(ctx, W, H - 20, [["*a* = " + Math.round(v.a) + "°", "EN"], ["*b* = " + Math.round(v.b) + "°", "EN"], ["*a* + *b* = " + deg + "°", "VE"]], 17); V.end();
      /* cases et note */
      var d4 = function(z){ return n4(z); }, sd = sn(A) * co(B) + co(A) * sn(B); ro.set(0, q3 ? d4(sn(A + B)) : "?"); ro.set(1, q3 ? d4(sd) : "?"); ro.set(2, on && t < 3.6 ? "?" : d4(sn(A) + sn(B))); ro.set(3, on && t < 17.6 ? "?" : d4(co(A + B)));
      nt(on ? (t < 7.2 ? "Un sinus est une hauteur sur un cercle de rayon 1 : il reste entre −1 et 1." : "P est le projeté orthogonal de B sur la droite (OA) : OP = cos b et PB = sin b, car OB = 1.") : cs ? "L'abscisse de B est celle de P, " + n4(v1) + ", moins le recul de P à B, " + n4(-v2) + " : on retrouve cos " + deg + "°." : "La hauteur de B est celle de P, " + n4(v1) + (v2 < 0 ? ", moins la descente " : ", plus la montée ") + "de P à B, " + n4(Math.abs(v2)) + " : on retrouve sin " + deg + "°." + (Math.abs(faux - tot) > 1e-3 ? " La « formule » sin a + sin b donnerait " + D.nz(faux, 3) + "." : ""), "");
    }
    k.draw(function(){ if (!demo.on) v = {a:+sa.value, b:dup.value ? +sa.value : +sb.value}; wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; var z0 = zo; if (!drag) zo = D.clamp(zo + (demo.on ? dt : -dt) * 2.2, 0, 1); if (zo !== z0) wake = Math.max(wake, 0.2); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag || T0 < 9){ v = {a:+sa.value, b:dup.value ? +sa.value : +sb.value}; render(); } }).play(); drive(0);
  }
});
})();
/* </v8 m5-c08-addition-cercle> */

/* 4. Équations trigonométriques */
/* <v8 m5-c08-equation> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : les tours du cercle se déroulent en hélice ; vue de face, c'est le cercle ; vue de profil, c'est la courbe ; toutes les solutions sont aux croisements avec le plan orange de hauteur a */
var M = D.M, H = 620, PI = Math.PI;
SFA.sim({
  id:"m5-c08-equation", ch:"c08", tag:"Classique",
  titre:"Résoudre sin x = a, cos x = a, tan x = a",
  resume:"Déroule les tours du cercle : deux points de face, une infinité de solutions de profil.",
  but:"Glisse sur la figure pour passer du cercle (vu de face) à la courbe (vue de profil). Attrape la poignée orange pour changer la hauteur a et regarde les solutions bouger. Essaie ensuite cos x = a et tan x = a. Que se passe-t-il quand a dépasse 1 ?",
  aRetenir:"α est l'angle que donne la calculatrice, k est un entier relatif. sin x = a : x = α + 2kπ ou x = π − α + 2kπ. cos x = a : x = α + 2kπ ou x = −α + 2kπ. tan x = a : x = α + kπ. Il y a une infinité de solutions ; sur un intervalle donné, on garde celles qui y tombent.",
  piege:"La calculatrice ne donne qu'une solution (α). Oublier π − α pour le sinus, ou −α pour le cosinus, fait perdre la moitié des solutions.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, suite = 0, G = {}, drag = null, p0 = null, K = 0.5, psi = 0, cible = null, xm = 0, seuil = -9, DEG = PI / 180;
    var fn = k.seg("Fonction", [["s", "sin x = a"], ["c", "cos x = a"], ["t", "tan x = a"]], "s", stop), kk = k.slider("a", -1.5, 1.5, 0.05, 0.5, "", stop), vu = k.seg("Vue", [["f", "De face : le cercle"], ["h", "En biais"], ["p", "De profil : la courbe"]], "h", function(v){ stop(); cible = {f:0, h:56, p:90}[v]; });
    var demo = D.demo(k, function(){ fn.set("s"); demo.on = true; suite = 0; drive(0); }), ro = k.readouts(["α (calculatrice)", "Solutions dans [0 ; 2π[", "Nombre dans [−2π ; 2π]"]), nt = D.note(k);
    function stop(){ if (demo.on){ kk.set(Math.round(K * 20) / 20); if (psi < 20) cible = 56; } demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    /* la deuxième solution reste plus longtemps à l'écran */
    function scene(t){ return t < 5.2 ? t : t < 8.5 ? 5.2 + (t - 5.2) * 2.1 / 3.3 : t - 1.2; }
    function drive(t){ t = scene(t); K = 0.5; kk.set(0.5); /* après une boucle, la courbe se renroule sous la question */ psi = suite && t < 2 ? 90 * (1 - D.ease(D.u(t, 0.1, 1.5))) : va(t, [[7.3, 0], [10, 56], [16, 56], [17.6, 90]]); vu.set(psi < 20 ? "f" : psi > 76 ? "p" : "h");
      xm = t < 3.4 ? 2 * PI * t / 3.4 : t < 7.3 ? D.lerp(0, 2 * PI, (t - 3.4) / 3.9) : t < 10.3 ? 2 * PI * (1 - D.ease(D.u(t, 7.3, 9.9)) * 2) : t < 15.9 ? D.lerp(-2 * PI, 2 * PI, D.u(t, 10.3, 15.6)) : 2 * PI + Math.max(0, t - 20.6) * 2 * PI / 1.9; seuil = t < 10.3 ? -9 : t < 15.9 ? xm : 99; }
    var TI = [[0, "sin *x* = 0,5 : combien de solutions ?"],
      [3.4, "On cherche sur un seul tour"],
      [5.15, [["Sur un tour : "], ["2 solutions", "RO"]], "deux points à la hauteur 0,5"],
      [7.3, "On déroule les autres tours"],
      [10.3, [["Chaque tour en ajoute "], ["2", "RO"]]],
      [16, [["D'un tour à l'autre : + 2π"]]],
      [20.6, [["Une infinité", "RO"], [" : 2 par tour"]], ["il suffit d'ajouter 2π, encore et encore", "on ajoute 2π, encore et encore"]]];
    /* ---- gestes : la poignée change k, le reste fait tourner la vue ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = G.h, b = h && Math.hypot(p.x - h[0], p.y - h[1]) < 28; if (type === "move"){ c.cv.style.cursor = b ? "grab" : p.y > 140 && p.y < 480 ? "move" : "default"; return; }
      if (type === "down"){ if (b){ stop(); cible = null; drag = "k"; } else if (p.y > 130 && p.y < 490){ stop(); cible = null; drag = "v"; } p0 = {x:p.x, y:p.y, K:+kk.value, a:psi}; }
      if (type === "drag" && drag === "k"){ var d = fn.value === "c" ? p.x - p0.x : p0.y - p.y; kk.set(D.clamp(Math.round((p0.K + d / G.ku) * 20) / 20, -1.5, 1.5)); K = +kk.value; }
      if (type === "drag" && drag === "v"){ psi = D.clamp(p0.a + (fn.value === "c" ? p0.y - p.y : p.x - p0.x) * 0.45, 0, 90); vu.set(psi < 20 ? "f" : psi > 76 ? "p" : "h"); cible = null; } if (type === "up") drag = null; });
    function pgcd(a, b){ return b ? pgcd(b, a % b) : a; }
    function exa(x){ var n = Math.round(x / PI * 12); return Math.abs(x - n * PI / 12) < 1e-6 ? n : null; }
    function rad(x, mode){ var n = exa(x), a, g, u, d; if (n === null) return D.fx(x, 3); if (!n) return "0"; a = Math.abs(n); g = pgcd(a, 12); u = (a / g === 1 ? "" : a / g) + "π"; d = 12 / g; return mode && d > 1 ? {s:n < 0 ? "−" : "", f:[u, String(d)]} : (n < 0 ? "−" : "") + u + (d > 1 ? "/" + d : ""); }
    function part(ctx, o, f){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); f(); ctx.restore(); } }
    /* titre : sans sous-titre, il est écrit en grand, sur deux lignes s'il le faut (ou {l:[ligne 1, ligne 2]}) */
    function bandeau(ctx, W, big, small, al){ var s = W < 420 ? 25 : 29, m = W - 40, L, i, a, b, w, best = 1e9, N; if (small && small.length){ M.head(ctx, W, big, small, al); return; } function lg(z){ return z.reduce(function(q, p){ return q + M.w(ctx, p[0], s, "b"); }, 0); }
      if (big.l) L = big.l; else if (typeof big === "string" && M.w(ctx, big, s, "b") > m){ N = big.replace(/ ([?:])/g, "\u00a0$1").split(" "); i = big.indexOf(" : ") + 2; if (i < 2) i = big.indexOf(", ") + 1; if (i > 1 && M.w(ctx, big.slice(i + 1), s, "b") <= m) L = [big.slice(0, i), big.slice(i + 1)]; else for (i = 1; i < N.length; i++){ a = N.slice(0, i).join(" "); b = N.slice(i).join(" "); w = Math.max(M.w(ctx, a, s, "b"), M.w(ctx, b, s, "b")); if (w < best){ best = w; L = [a, b]; } } } else L = [big];
      L = L.map(function(z){ return typeof z === "string" ? [[z]] : z; }); while (s > 15 && L.some(function(z){ return lg(z) > m; })) s -= 0.5; ctx.save(); if (al != null) ctx.globalAlpha *= al; L.forEach(function(z, j){ var x = 20; z.forEach(function(p){ x += M.T(ctx, p[0], x, L.length > 1 ? 28 + j * 32 : 42, {s:s, st:"b", c:p[1]}); }); }); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = scene(demo.t), hd = D.titre(t, TI), mob = W < 420, f = fn.value, tg = f === "t", cs = f === "c", ps = psi * DEG, tl = 17 * DEG * Math.sin(2 * ps), ok = tg || Math.abs(K) <= 1 + 1e-9, un = !tg && ok && Math.abs(Math.abs(K) - 1) < 1e-9, al = ok ? (tg ? Math.atan(K) : cs ? Math.acos(D.clamp(K, -1, 1)) : Math.asin(D.clamp(K, -1, 1))) : 0, per = tg ? PI : 2 * PI, FA = !ok ? [] : tg || un ? [al] : [al, cs ? -al : PI - al], CO = ["BL", "VE"];
      /* fin de la démo : vue de profil, la courbe continue vers la droite */ var fin = on && t >= 20.6, LX = 2 * PI, LS = []; FA.forEach(function(a, i){ for (var n = -3; n <= (fin ? 9 : 3); n++){ var x = a + n * per; if (x >= -LX - 1e-9 && x <= (fin ? xm : LX) + 1e-9) LS.push([x, i]); } }); LS.sort(function(p, q){ return p[0] - q[0]; });
      var tour = LS.map(function(q){ return q[0]; }).filter(function(x){ return x > -1e-9 && x < LX - 1e-9; });
      M.page(ctx, W, H); var nf = tg ? "tan " : cs ? "cos " : "sin ", ks = D.nz(K, 2);
      if (on) bandeau(ctx, W, hd[1], hd[2], 0.5 + 0.5 * D.u(t, hd[0], hd[0] + 0.25)); else if (!ok) M.head(ctx, W, [["Aucune solution", "RO"]], [cs ? "un cosinus reste toujours entre −1 et 1" : "un sinus reste toujours entre −1 et 1"]); else M.head(ctx, W, [["Une infinité", "RO"], [tg ? " : 1 par demi-tour" : un ? " : 1 par tour" : " : 2 par tour"]], [tg ? "deux points face à face sur le cercle" : un ? "le plan touche le cercle en un seul point" : cs ? "deux points du cercle à la même abscisse" : "deux points du cercle à la même hauteur"]);
      M.eq(ctx, [nf + "*x* = ", [ks, "OR"]], W / 2, 108, {s:mob ? 36 : 41});
      /* ---- projection : (x, cosinus, sinus) → écran ; psi = 0 de face, 90° de profil ---- */
      var cy = 306, cx = W / 2, Re = Math.min(W * 0.31, 128) * (tg ? 0.78 : 1), Rs = (cs ? Math.min(W * 0.28, 110) : 84) * (tg ? 0.9 : 1), R = D.lerp(Re, Rs, Math.sin(ps)), PX = cs ? 148 / LX : Math.min((W - 78) / 2 / LX, 30), cp = Math.cos(ps), sp = Math.sin(ps), ct = Math.cos(tl), st = Math.sin(tl), ext = (W / 2 - 24) / (1.27 * R * cp + 1.04 * LX * PX * sp); if (cs) ext = 140 / (1.24 * R * cp + 1.06 * LX * PX * sp); if (ext < 1){ R *= ext; PX *= ext; } cx = cs ? W / 2 : W / 2 - 6 * sp - (on && mob ? 14 * (1 - sp) : 0); var dec = fin ? xm - 2 * PI + Math.max(0, 48 / PX - 0.14 * PI) * D.ease(D.u(t, 20.6, 22)) : 0;
      function pro(x, C, SN){ var L = (x - dec) * PX, a = C * R, b = SN * R, z; if (cs){ z = -L * cp + b * sp; return [cx + a * ct + z * st, cy - (b * cp + L * sp), b * sp]; } z = -L * cp + a * sp; return [cx + a * cp + L * sp, cy - (b * ct - z * st), a * sp]; }
      function hel(x){ return pro(x, Math.cos(x), Math.sin(x)); }
      if (fin){ ctx.save(); ctx.beginPath(); ctx.rect(14, 130, W - 28, 350); ctx.clip(); } var X0 = (fin ? Math.max((14 - cx) / PX, -LX * 1.09 - dec) : -LX * 1.09) + dec, X1 = LX * (cs ? 1.03 : 1.07) + dec, pl = M.pale(ctx, "EN", 0.62 * (1 - D.u(sp, 0.9, 1))), i, P, vis = function(x){ return !on || t >= 10.3 ? x <= (on ? seuil : 9) + 1e-9 || (x > 0 && x < LX) : x > 0 && x < LX && (t >= 7.2 || t > 3.4 && x <= xm); }, dv = D.u(sp, 0.05, 0.35);
      /* axe */
      var a0 = pro(X0, 0, 0), a1 = pro(X1, 0, 0); M.fl(ctx, a0[0], a0[1], a1[0] + (cs ? 0 : 12 * sp), a1[1] - (cs ? 12 * sp : 0), "EN", 1.1, 8);
      part(ctx, 1 - dv, function(){ M.fl(ctx, cx - R - 14, cy, cx + R + 22, cy, "EN", 1.1, 8); M.fl(ctx, cx, cy + R + 12, cx, cy - R - 20, "EN", 1.1, 8); });
      part(ctx, D.u(sp, 0.987, 1), function(){ (fin ? [-2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [-2, -1, 1, 2]).forEach(function(n){ var q = pro(n * PI, 0, 0), x = (n < 0 ? "−" : "") + (Math.abs(n) === 1 ? "" : Math.abs(n)) + "π"; if (fin && (q[0] < 30 || q[0] > W - 52)) return; if (cs){ M.line(ctx, [[q[0] - 4, q[1]], [q[0] + 4, q[1]]], "EN", 1.2); M.T(ctx, x, q[0] - 9, q[1] + (n === 2 ? 0 : 0), {s:15, c:"GR", a:"right"}); } else { M.line(ctx, [[q[0], q[1] - 4], [q[0], q[1] + 4]], "EN", 1.2); M.T(ctx, x, q[0] + (tg || n % 2 === 0 ? 6 : -6), q[1] + 15, {s:15, c:"GR", a:tg || n % 2 === 0 ? "left" : "right"}); } }); M.T(ctx, "*x*", cs ? cx + 12 : a1[0] + (!tg && Math.abs(K) < 0.3 || tg && Math.abs(K) < 0.3 ? -30 : 10), cs ? a1[1] - 8 : cy - 14, {s:17}); });
      /* cercle trigonométrique, au départ de l'hélice */
      P = []; for (i = 0; i <= 72; i++) P.push(pro(-LX * 1.09, Math.cos(i * PI / 36), Math.sin(i * PI / 36))); M.line(ctx, P, "EN", 1.6);
      /* plan orange : sin = k, cos = k, ou plan qui contient l'axe (tan) */
      var E = 1.24, q = tg ? [[X0, -E, -E * K], [X0, E, E * K], [X1, E, E * K], [X1, -E, -E * K]] : cs ? [[X0, K, -E], [X0, K, E], [X1, K, E], [X1, K, -E]] : [[X0, -E, K], [X0, E, K], [X1, E, K], [X1, -E, K]], ql; if (tg){ var m = Math.min(1, 1.5 / Math.max(0.01, Math.abs(E * K))); q = q.map(function(z){ return [z[0], z[1] * m, z[2] * m]; }); } ql = q.map(function(z){ return pro(z[0], z[1], z[2]); });
      function helice(av){ var L = [], x, h, n = fin ? 700 : 360; for (i = 0; i <= n; i++){ x = D.lerp(-LX, fin ? xm : LX, i / n); h = hel(x); if ((h[2] >= 0) === av || sp < 0.02) L.push(h); else { if (L.length){ L.push(h); M.line(ctx, L, av ? "EN" : pl, av ? 2.6 : 1.8); } L = []; } } if (L.length > 1) M.line(ctx, L, av ? "EN" : pl, av ? 2.6 : 1.8); }
      if (dv > 0) part(ctx, D.u(sp, 0, 0.12) * (tg ? 1 - D.u(sp, 0.85, 1) : 1), function(){ helice(false); });
      M.zone(ctx, function(z){ ql.forEach(function(p, j){ z[j ? "lineTo" : "moveTo"](p[0], p[1]); }); z.closePath(); }, "OR", tg ? 0.14 * (1 - D.u(sp, 0.8, 1) * 0.6) : 0.17); M.line(ctx, [ql[0], ql[1]], "OR", 2.4); part(ctx, tg ? 1 - D.u(sp, 0.8, 1) : 1, function(){ M.line(ctx, [ql[1], ql[2]], "OR", 1.8); M.line(ctx, [ql[0], ql[3]], "OR", 1.2); M.line(ctx, [ql[3], ql[2]], "OR", 1.2); });
      if (tg){ /* droite des tangentes et courbe de tan */ var t0 = pro(X0, 1, -1.55), t1 = pro(X0, 1, 1.55); M.line(ctx, [t0, t1], "GR", 1.4, [5, 4]); for (var b = -2; b <= 2; b++){ P = []; for (i = -60; i <= 60; i++){ var x = b * PI + i / 60 * Math.atan(1.62); if (x >= -LX && x <= LX) P.push(pro(x, 1, Math.tan(x))); } if (P.length > 1) M.line(ctx, P, "EN", 2.6); } var l0 = pro(X0, 1, K), l1 = pro(X1, 1, K); M.line(ctx, [l0, l1], "OR", 2.2); part(ctx, 0.45 * (1 - D.u(sp, 0.85, 1)), function(){ helice(true); }); M.pt(ctx, l0[0], l0[1], "OR", 4); [al, al + PI].forEach(function(z){ var h = pro(X0, Math.cos(z), Math.sin(z)); M.pt(ctx, h[0], h[1], "BL", sp < 0.1 ? 6.5 : 4); }); }
      else helice(true);
      /* chaque famille de solutions est sur une droite parallèle à l'axe */
      var so = function(x){ return tg ? pro(x, 1, K) : hel(x); }; if (!tg && ok && (!on || t >= 9.5)) part(ctx, dv * (1 - D.u(sp, 0.9, 1)) * (on ? D.u(t, 9.5, 10.2) : 1), function(){ FA.forEach(function(a, j){ M.line(ctx, [pro(X0, Math.cos(a), Math.sin(a)), pro(X1, Math.cos(a), Math.sin(a))], CO[j], 1.5, [6, 4]); }); });
      /* de face : rayons et angles des deux solutions */
      part(ctx, 1 - dv, function(){ FA.forEach(function(a, j){ if (on && t < 7.3 && !vis(a)) return; for (var g = 0; g < (tg ? 2 : 1); g++){ var z = a + g * PI; M.line(ctx, [[cx, cy], [cx + R * Math.cos(z), cy - R * Math.sin(z)]], CO[j], 1.8); } if (Math.abs(a) > 0.12) M.angle(ctx, cx, cy, R * (j ? 0.40 : 0.26), 0, -a, CO[j]); if (tg || !exa(a) && exa(a) !== 0) return; var ko = 1 + 25 / R, lx = cx + R * ko * Math.cos(a) + (Math.cos(a) >= 0 ? 4 : -4) + (cs ? (K >= 0 ? 12 : -12) : 0), ly = cy - R * ko * Math.sin(a) + (Math.abs(Math.sin(a) - K) < 1e-6 && !cs ? (K >= 0 ? -16 : 16) : 0); M.T(ctx, rad(a), lx, ly, {s:18, c:CO[j], a:"center"}); }); });
      /* point qui tourne et avance */
      var mo = on ? xm : (T0 * 1.5) % (4 * PI) - LX, hm = hel(mo), pm = pro(X0, Math.cos(mo), Math.sin(mo)); if (tg && sp > 0.9){ var tm = Math.tan(mo); if (Math.abs(tm) < 1.6){ hm = pro(mo, 1, tm); M.pt(ctx, hm[0], hm[1], "EN", 5.5); } } else if (!(on && t >= 16 && t < 20.6)){ if (!fin) M.line(ctx, [pro(X0, 0, 0), pm], "GR", 1.2); M.pt(ctx, hm[0], hm[1], "EN", 5.5); }
      /* solutions */
      LS.forEach(function(s){ if (!vis(s[0])) return; var h = so(s[0]); M.pt(ctx, h[0], h[1], CO[s[1]], 6.5); }); if (!tg && dv > 0.5 && !fin && (!on || t >= 7.3)) FA.forEach(function(a, j){ var h = pro(X0, Math.cos(a), Math.sin(a)); M.pt(ctx, h[0], h[1], CO[j], 4); });
      if (on) part(ctx, Math.min(D.u(t, 16.2, 16.8), 1 - D.u(t, 20.2, 20.6)), function(){ var u0 = hel(al - LX), u1 = hel(al); M.line(ctx, [[u0[0], u0[1]], [u0[0], cy - R - 26]], "BL", 1, [3, 3]); M.line(ctx, [[u1[0], u1[1]], [u1[0], cy - R - 26]], "BL", 1, [3, 3]); M.cote(ctx, u0[0], cy - R - 26, u1[0], cy - R - 26, "2π", "BL", 20); });
      part(ctx, D.u(sp, 0.95, 1) * (on ? D.u(t, 17.4, 17.8) : 1), function(){ var q15 = mob ? 14 : 15.5; LS.forEach(function(s){ var e = exa(s[0]); if (e === null || e % 12 === 0 && !cs && Math.abs(K) < 1e-9) return; var h = so(s[0]), x = rad(s[0]), up = s[1] ? 1 : 1; if (cs && h[1] - pro(X1, 0, 0)[1] < 20) return; if (cs) M.T(ctx, x, h[0] + (K < 0 ? -12 : 12), h[1] + (un ? 0 : (s[1] ? 13 : -13) * (K < 0 ? -1 : 1)), {s:15.5, c:CO[s[1]], a:K < 0 ? "right" : "left"}); else if (un) M.T(ctx, x, h[0], h[1] - K * 17, {s:15.5, c:CO[s[1]], a:"center"}); else { /* bleu : centré sous la bosse ; vert : à droite de la descente */ var wx = M.w(ctx, x, q15), sb = !s[1] && !tg && K > 0.2, xt = sb ? pro(s[0] + PI / 2 - al, 0, 0)[0] - wx / 2 : h[0] + 8; if (xt + wx < pro(X1, 0, 0)[0] - (fin ? 18 : 12) && xt > 16) M.T(ctx, x, xt, h[1] + (s[1] ? -13 : sb ? 19 : 14), {s:q15, c:CO[s[1]]}); } }); });
      /* poignée orange */
      var ph = tg ? pro(X1, 1, K) : cs ? pro(X1, K, E) : pro(X1, E, K); if (sp < 0.3 && !tg) ph = cs ? [cx + K * R * ct, cy - E * R, 0] : [cx + E * R, cy - K * R, 0]; G.h = [ph[0], ph[1]]; G.ku = R * ct; if (on) M.pt(ctx, ph[0], ph[1], "OR", 5); else M.poi(ctx, ph[0], ph[1], "OR", 8, T0 < 12 ? T0 : null); if (on){ /* le nombre orange a un nom : c'est une hauteur */ part(ctx, 1 - D.u(sp, 0.1, 0.3), function(){ if (mob){ M.T(ctx, "hauteur", W - 18, ph[1] + 18, {s:15, c:"OR", a:"right"}); M.T(ctx, "0,5", W - 30, ph[1] + 36, {s:16, c:"OR", a:"right"}); } else M.T(ctx, "hauteur 0,5", W - 18, ph[1] + 20, {s:16.5, c:"OR", a:"right"}); }); part(ctx, D.u(sp, 0.3, 0.5), function(){ M.T(ctx, "0,5", Math.min(ph[0], W - 30), ph[1] - 17, {s:17, c:"OR", a:"center"}); }); if (fin) ctx.restore(); } else M.T(ctx, "*a*", ph[0] + (cs ? (K < 0 ? -15 : 15) : tg && sp < 0.3 ? 17 : 1), ph[1] - (cs || tg && sp < 0.3 ? 0 : sp < 0.3 || K < 0 ? -20 : 19), {s:18, c:"OR", a:cs && K < 0 ? "right" : cs || tg && sp < 0.3 ? "left" : "center"});
      /* ---- les solutions écrites ---- */
      var ys = 516, tl2 = tg ? " + *k*π" : " + 2*k*π", sol = function(a, j, kn, pls){ var z = kn ? rad(a, 1) : "?", ap = kn && exa(a) === null, o = [["*x*", CO[j]], ap ? " ≈ " : " = "]; if (kn && pls && Math.abs(a) < 1e-9) return o.concat([tl2.slice(3)]); if (typeof z === "string") o.push([z, kn ? CO[j] : "GR"]); else { if (z.s) o.push([z.s, CO[j]]); o.push({f:z.f, c:CO[j]}); } o.push(pls ? tl2 : on ? [" + …", "GR"] : ""); return o; };
      if (!ok) M.T(ctx, "aucun point commun", W / 2, ys, {s:24, c:"RO", a:"center"}); else { var k1 = !on || t >= 3.8, k2 = !on || t >= 5.2, pls = !on || t >= 16.4, L = sol(FA[0], 0, k1, pls); if (FA.length > 1) L = L.concat(["\u2003ou\u2003"], sol(FA[1], 1, k2, pls)); M.eq(ctx, L, W / 2, ys, {s:mob ? 27 : 30, mx:W - 26}); }
      var nbq = on && t < 15.7 ? (t < 10.3 ? null : LS.filter(function(s){ return vis(s[0]); }).length) : LS.length; M.T(ctx, nbq === null ? (t < 3.8 ? "de 0 à 2π : ? solution" : "de 0 à 2π : " + (t < 5.2 ? "1 solution" : "2 solutions")) : (on && t < 15.7 ? "solutions trouvées : " + nbq : fin ? "solutions trouvées : " + nbq + ", et ce n'est pas fini" : "de −2π à 2π : " + (nbq || "aucune") + " solution" + (nbq > 1 ? "s" : "")) , W / 2, 566, {s:18, c:"EN", a:"center", mx:W - 34});
      M.T(ctx, "*k* est un entier : le nombre de " + (tg ? "demi-tours" : "tours"), W / 2, 594, {s:15, c:"GR", a:"center"}); V.end();
      /* cases et note */
      var kn2 = !on || t >= 5.2; ro.set(0, !ok ? "aucune" : on && t < 3.8 ? "?" : exa(al) === null ? "≈ " + rad(al) : rad(al) + (al === 0 ? "" : " ≈ " + D.fx(al, 3))); ro.set(1, !ok ? "0" : !kn2 ? "?" : tour.length + " : " + tour.map(function(x){ return rad(x); }).join(" ; ")); ro.set(2, on && t < 15.7 ? "?" : String(LS.filter(function(s){ return s[0] <= LX + 1e-9; }).length));
      var sg = ok && exa(al) === null ? "x ≈ " : "x = ", gen = !ok ? "" : tg ? sg + rad(al) + " + kπ" : cs ? (un ? sg + rad(al) + " + 2kπ" : sg + "±" + rad(al) + " + 2kπ") : un ? sg + rad(al) + " + 2kπ" : sg + rad(al) + " + 2kπ ou " + sg + rad(PI - al) + " + 2kπ";
      gen = gen.replace(/±?0 \+ /g, "");
      nt(!ok ? "|a| > 1 : le plan ne coupe plus l'hélice. " + (cs ? "Un cosinus" : "Un sinus") + " reste entre −1 et 1, donc aucune solution." : on && t < 16.4 ? "L'hélice est le cercle déroulé : x avance à mesure que le point tourne. De face, tous les tours se superposent." : "Solutions (k entier relatif) : <b>" + gen + "</b>." + (un ? " Cas limite |a| = 1 : une seule solution par tour." : tg ? " La tangente reprend la même valeur tous les demi-tours." : ""), ok ? "" : "warn"); }
    k.draw(function(){ if (!demo.on) K = +kk.value; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; suite = 1; } drive(demo.t); } else { K = +kk.value; if (cible != null){ psi += (cible - psi) * Math.min(1, dt * 5); if (Math.abs(psi - cible) < 0.3){ psi = cible; cible = null; } } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c08-equation> */
})();
