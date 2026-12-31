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
SFA.sim({
  id:"m5-c08-addition-cercle", ch:"c08", tag:"Géométrie",
  titre:"La formule d'addition sur le cercle trigonométrique",
  resume:"B = cos b·(vecteur de A) + sin b·(vecteur perpendiculaire) : d'où sin(a + b) et cos(a + b).",
  but:"Choisis a et b. Le point B est à l'angle a + b. Suis le chemin : O → P (cos b fois OA) puis P → B (sin b fois le vecteur perpendiculaire). Active « b = a » pour la duplication.",
  aRetenir:"sin(a + b) = sin a cos b + cos a sin b · cos(a + b) = cos a cos b − sin a sin b. Duplication (b = a) : sin 2a = 2 sin a cos a, cos 2a = cos²a − sin²a = 1 − 2sin²a = 2cos²a − 1.",
  piege:"sin(a + b) ≠ sin a + sin b : pour a = b = 90°, sin(a + b) = sin 180° = 0 alors que sin a + sin b = 2. Et sin 2a ≠ 2 sin a.",
  build:function(k, S){
    var c = k.canvas(430);
    var a = k.slider("a", 0, 180, 5, 50, "°"), b = k.slider("b", 0, 180, 5, 35, "°");
    var dup = k.toggle("b = a (formules de duplication)", false);
    var ro = k.readouts(["sin(a + b) directement", "sin a cos b + cos a sin b", "sin a + sin b (FAUX)", "cos(a + b)"]);
    var nt = k.note("", "ok"), axc = null, pa = [0, 0], pb = [0, 0], which = "";
    c.pointer(function(t, p){ if (!axc) return;
      if (t === "down"){ var da = Math.hypot(p.x - pa[0], p.y - pa[1]), db = Math.hypot(p.x - pb[0], p.y - pb[1]); which = Math.min(da, db) > 40 ? "" : (da <= db ? "a" : "b"); }
      if ((t === "down" || t === "drag") && which){ var ang = Math.atan2(axc.iy(p.y), axc.ix(p.x)) * 180 / PI; if (ang < 0) ang += 360;
        if (which === "a"){ a.set(Math.max(0, Math.min(180, Math.round(ang / 5) * 5))); }
        else if (!dup.value){ var bv = ang - a.value; if (bv < 0) bv += 360; if (bv > 180) bv = bv > 270 ? 0 : 180; b.set(Math.round(bv / 5) * 5); }
        k.redraw(); }
      if (t === "up") which = ""; });
    k.draw(function(){
      c.clear(); var A = a.value * PI / 180, B = (dup.value ? a.value : b.value) * PI / 180;
      var ax = axc = sqAxes(c, 1.35, 0.5); circle(c, ax, 1);
      var u = [Math.cos(A), Math.sin(A)], v = [-Math.sin(A), Math.cos(A)], p1 = [Math.cos(B) * u[0], Math.cos(B) * u[1]], bb = [p1[0] + Math.sin(B) * v[0], p1[1] + Math.sin(B) * v[1]];
      S.draw.arrow(c, ax.X(0), ax.Y(0), ax.X(u[0]), ax.Y(u[1]), P.red, 2.2);
      S.draw.line(c, ax.X(0), ax.Y(0), ax.X(p1[0]), ax.Y(p1[1]), P.amber, 4);
      S.draw.line(c, ax.X(p1[0]), ax.Y(p1[1]), ax.X(bb[0]), ax.Y(bb[1]), P.violet, 4);
      S.draw.arrow(c, ax.X(0), ax.Y(0), ax.X(bb[0]), ax.Y(bb[1]), P.acc, 2.4);
      S.draw.line(c, ax.X(bb[0]), ax.Y(bb[1]), ax.X(bb[0]), ax.Y(0), P.acc, 1.2, [3, 3]); S.draw.line(c, ax.X(bb[0]), ax.Y(0), ax.X(0), ax.Y(0), P.acc, 1.2, [3, 3]);
      pa = [ax.X(u[0]), ax.Y(u[1])]; pb = [ax.X(bb[0]), ax.Y(bb[1])]; S.draw.glow(c, pa[0], pa[1], 14, P.red, 0.4); S.draw.glow(c, pb[0], pb[1], 14, P.acc, 0.4); S.draw.dot(c, pa[0], pa[1], 7, P.red); S.draw.dot(c, pb[0], pb[1], 7, P.acc);
      S.draw.text(c, "A (angle a)", ax.X(u[0]) + 8, ax.Y(u[1]) + 14, {align:"left", size:12, color:P.red}); S.draw.text(c, "B (angle a + b)", ax.X(bb[0]) - 8, ax.Y(bb[1]) - 12, {align:"right", size:12, color:P.acc});
      var direct = Math.sin(A + B), formula = Math.sin(A) * Math.cos(B) + Math.cos(A) * Math.sin(B), faux = Math.sin(A) + Math.sin(B);
      ro.set(0, F(direct, 4)); ro.set(1, F(formula, 4)); ro.set(2, F(faux, 4)); ro.set(3, F(Math.cos(A + B), 4));
      nt.set("a + b = " + F((A + B) * 180 / PI, 0) + "°. Orange : cos b·OA (longueur " + F(Math.cos(B), 3) + "). Violet : sin b·(vecteur perpendiculaire) (longueur " + F(Math.sin(B), 3) + "). Ordonnée de B = sin a·cos b + cos a·sin b = " + F(formula, 4) + ", égale à sin(a + b)." + (Math.abs(faux - direct) > 1e-3 ? " La « formule » sin a + sin b donne " + F(faux, 3) + " : fausse." : ""), "ok");
    });
  }
});

/* 4. Équations trigonométriques */
SFA.sim({
  id:"m5-c08-equation", ch:"c08", tag:"Classique",
  titre:"Résoudre sin x = k, cos x = k, tan x = k",
  resume:"Sur le cercle et sur la courbe : toutes les solutions apparaissent.",
  but:"Choisis la fonction et la valeur de k. Compte les points du cercle et les intersections avec la courbe sur [−2π ; 2π].",
  aRetenir:"sin x = k : x = α + 2nπ ou x = π − α + 2nπ (α = arcsin k). cos x = k : x = ±α + 2nπ. tan x = k : x = α + nπ. Il y a une infinité de solutions, qu'on donne en précisant l'intervalle demandé.",
  piege:"La calculatrice ne donne qu'une solution (α). Oublier π − α pour le sinus, ou −α pour le cosinus, fait perdre la moitié des solutions.",
  build:function(k, S){
    var c1 = k.canvas(260), c2 = k.canvas(250);
    var fn = k.seg("Fonction", [["s", "sin x = k"], ["c", "cos x = k"], ["t", "tan x = k"]], "s");
    var kk = k.slider("k", -1.5, 1.5, 0.05, 0.5, "");
    var ro = k.readouts(["α (valeur principale)", "Solutions dans [0 ; 2π["]);
    var nt = k.note("", "ok"), A1 = null, A2 = null;
    function setK(v){ kk.set(Math.round(Math.max(-1.5, Math.min(1.5, v)) * 20) / 20); k.redraw(); }
    c1.pointer(function(t, p){ if ((t === "down" || t === "drag") && A1){ if (fn.value === "s") setK(A1.iy(p.y)); else if (fn.value === "c") setK(A1.ix(p.x)); else setK(A1.iy(p.y)); } });
    c2.pointer(function(t, p){ if ((t === "down" || t === "drag") && A2) setK(A2.iy(p.y)); });
    k.draw(function(){
      c1.clear(); c2.clear(); var K = kk.value, t = fn.value, sols = [], alpha, i;
      var ok = t === "t" || Math.abs(K) <= 1 + 1e-12;
      if (ok){ if (t === "s"){ alpha = Math.asin(Math.max(-1, Math.min(1, K))); sols = [alpha, PI - alpha]; } else if (t === "c"){ alpha = Math.acos(Math.max(-1, Math.min(1, K))); sols = [alpha, -alpha]; } else { alpha = Math.atan(K); sols = [alpha, alpha + PI]; } }
      var norm = function(x){ x = x % (2 * PI); return x < 0 ? x + 2 * PI : x; };
      var base = ok ? sols.map(norm).sort(function(p, q){ return p - q; }).filter(function(v, j, arr){ return j === 0 || Math.abs(v - arr[j - 1]) > 1e-9; }) : [];
      var ax1 = A1 = sqAxes(c1, 1.4, 0.5); circle(c1, ax1, 1);
      if (t === "s") S.draw.line(c1, ax1.L, ax1.Y(K), ax1.R, ax1.Y(K), P.amber, 1.6, [5, 4]); else if (t === "c") S.draw.line(c1, ax1.X(K), ax1.T, ax1.X(K), ax1.B, P.amber, 1.6, [5, 4]);
      else { S.draw.line(c1, ax1.X(1), ax1.T, ax1.X(1), ax1.B, P.light, 1.4); c1.ctx.save(); c1.ctx.beginPath(); c1.ctx.rect(ax1.L, ax1.T, ax1.R - ax1.L, ax1.B - ax1.T); c1.ctx.clip(); S.draw.line(c1, ax1.X(-3), ax1.Y(-3 * K), ax1.X(3), ax1.Y(3 * K), P.amber, 1.6, [5, 4]); c1.ctx.restore(); S.draw.dot(c1, ax1.X(1), ax1.Y(K), 5, P.amber); }
      base.forEach(function(x){ S.draw.line(c1, ax1.X(0), ax1.Y(0), ax1.X(Math.cos(x)), ax1.Y(Math.sin(x)), P.light, 1.2); S.draw.dot(c1, ax1.X(Math.cos(x)), ax1.Y(Math.sin(x)), 6, P.red); });
      var fun = t === "s" ? Math.sin : t === "c" ? Math.cos : Math.tan, ya = t === "t" ? 4 : 1.6;
      var ax2 = A2 = piAxes(c2, S, -2 * PI, 2 * PI, -ya, ya, "x");
      S.draw.fn(c2, ax2, fun, P.acc, 2.6); S.draw.line(c2, ax2.L, ax2.Y(K), ax2.R, ax2.Y(K), P.amber, 1.6, [5, 4]);
      var cnt = 0; if (ok) for (var n = -2; n <= 2; n++){ sols.forEach(function(s0){ var x = s0 + (t === "t" ? PI : 2 * PI) * n; if (x >= -2 * PI - 1e-9 && x <= 2 * PI + 1e-9){ S.draw.dot(c2, ax2.X(x), ax2.Y(K), 5, P.red); } }); }
      var base2 = base.map(toPi);
      ro.set(0, ok ? toPi(alpha) + " (" + F(alpha, 3) + ")" : "aucune"); ro.set(1, ok ? base.length + " : " + base2.join(" ; ") : "0");
      var gen = t === "s" ? "x = " + toPi(alpha) + " + 2nπ ou x = " + toPi(PI - alpha) + " + 2nπ" : t === "c" ? "x = ±" + toPi(alpha) + " + 2nπ" : "x = " + toPi(alpha) + " + nπ";
      nt.set(ok ? "Solutions générales (n entier relatif) : <b>" + gen + "</b>." + (t !== "t" && Math.abs(Math.abs(K) - 1) < 1e-9 ? " Cas limite |k| = 1 : une seule solution par tour." : "") : "|k| > 1 : la droite ne coupe jamais la courbe, sin et cos restent entre −1 et 1. <b>Aucune solution.</b>", ok ? "ok" : "warn");
    });
  }
});
})();
