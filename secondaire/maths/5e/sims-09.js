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
/* --- petit moteur 3D : z vers le haut, observateur du côté y négatif, perspective maison, glisser pour tourner (avec élan) --- */
var V = [[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]], NM = "ABCDEFGH";
var FACES = [[[0,3,2,1],[0,0,-1]], [[4,5,6,7],[0,0,1]], [[0,1,5,4],[0,-1,0]], [[3,7,6,2],[0,1,0]], [[0,4,7,3],[-1,0,0]], [[1,2,6,5],[1,0,0]]];
var EDGES = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
function rot(p, yaw, pitch, o){ o = o || [0.5, 0.5, 0.5]; var x = p[0] - o[0], y = p[1] - o[1], z = p[2] - o[2], cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  var x1 = x * cy - y * sy, y1 = x * sy + y * cy; return [x1, y1 * sp + z * cp, y1 * cp - z * sp]; }   /* [écran x, écran y (haut), profondeur] */
function view(c, yaw, pitch, sc, o){ o = o || {}; sc = sc || Math.min(c.W, c.H) * 0.4; var cx = o.cx == null ? c.W / 2 : o.cx, cy = o.cy == null ? c.H / 2 : o.cy, D = o.D || 5;
  var v = {pt:function(p){ var r = rot(p, yaw, pitch, o.ctr), f = 1 / (1 + r[2] / D); return [cx + r[0] * sc * f, cy - r[1] * sc * f, r[2]]; }, sc:sc, cx:cx, cy:cy};
  v.faceVisible = function(n){ var r = rot([n[0] + 0.5, n[1] + 0.5, n[2] + 0.5], yaw, pitch), q = rot([0.5, 0.5, 0.5], yaw, pitch); return (r[2] - q[2]) < 0; };
  return v; }
function poly(c, pts, fill, stroke, w){ var ctx = c.ctx; ctx.save(); ctx.beginPath(); pts.forEach(function(p, i){ i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
  if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.lineJoin = "round"; ctx.lineWidth = w || 1.4; ctx.strokeStyle = stroke; ctx.stroke(); } ctx.restore(); }
function drawCube(c, vw, hi, labels){
  var ctx = c.ctx, vis = FACES.map(function(f){ return vw.faceVisible(f[1]); });
  var pts = V.map(vw.pt), ctr = vw.pt([0.5, 0.5, 0.5]);
  FACES.forEach(function(f, fi){ if (vis[fi]) poly(c, f[0].map(function(i){ return pts[i]; }), SFA.draw.tint(P.acc, 0.045 + 0.05 * (1 + f[1][2] * 0.6 - f[1][0] * 0.3) / 2)); });
  EDGES.forEach(function(e){ var fa = [], i; FACES.forEach(function(f, fi){ var q = f[0]; for (i = 0; i < 4; i++){ var a = q[i], b = q[(i + 1) % 4]; if ((a === e[0] && b === e[1]) || (a === e[1] && b === e[0])) fa.push(fi); } });
    var visible = fa.some(function(fi){ return vis[fi]; });
    ctx.save(); ctx.strokeStyle = visible ? "#24334a" : "#a9b3c0"; ctx.lineWidth = visible ? 2.4 : 1.5; ctx.lineCap = "round"; if (!visible) ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(pts[e[0]][0], pts[e[0]][1]); ctx.lineTo(pts[e[1]][0], pts[e[1]][1]); ctx.stroke(); ctx.restore(); });
  if (labels !== false) V.forEach(function(p, i){ var q = pts[i], dx = q[0] - ctr[0], dy = q[1] - ctr[1], l = Math.hypot(dx, dy) || 1; SFA.draw.dot(c, q[0], q[1], 3, "#24334a");
    SFA.draw.text(c, NM[i], q[0] + dx / l * 14, q[1] + dy / l * 14, {size:14, color:"#0f1b2d", math:true, weight:700, bg:"rgba(255,255,255,.8)"}); });
  return pts;
}
function seg3(c, vw, a, b, col, w, dash){ var p = vw.pt(a), q = vw.pt(b); SFA.draw.line(c, p[0], p[1], q[0], q[1], col, w, dash); }
function hint(c, txt){ SFA.draw.label(c, txt || "↻ glisse pour tourner", 10, c.H - 14, {color:P.grey, align:"left", size:11.5}); }
function rotCtl(k, c, state){ /* glisser pour tourner ; élan à la relâche */
  var yaw = k.slider("Rotation", -180, 180, 5, state.yaw, "°"), pit = k.slider("Inclinaison", -80, 80, 5, state.pitch, "°");
  var last = null, vy = 0, vp = 0, spin = k.loop(function(dt){ var y = yaw.value + vy * dt, q = pit.value + vp * dt; vy *= Math.pow(0.04, dt); vp *= Math.pow(0.04, dt);
    yaw.set(((y + 180) % 360 + 360) % 360 - 180); pit.set(Math.max(-80, Math.min(80, q))); k.redraw(); if (Math.abs(vy) + Math.abs(vp) < 4) spin.pause(); });
  c.cv.style.cursor = "grab";
  c.pointer(function(type, p){ if (type === "down"){ last = p; vy = vp = 0; spin.pause(); c.cv.style.cursor = "grabbing"; }
    else if (type === "drag" && last){ var dy = (p.x - last.x) * 0.8, dp = (p.y - last.y) * 0.5; var y = yaw.value + dy, q = pit.value + dp; y = ((y + 180) % 360 + 360) % 360 - 180; yaw.set(y); pit.set(Math.max(-80, Math.min(80, q))); vy = vy * 0.5 + dy * 30 * 0.5; vp = vp * 0.5 + dp * 30 * 0.5; last = p; k.redraw(); }
    else if (type === "up"){ last = null; c.cv.style.cursor = "grab"; if (Math.abs(vy) + Math.abs(vp) > 40) spin.play(); } });
  return {yaw:function(){ return yaw.value * PI / 180; }, pitch:function(){ return pit.value * PI / 180; }, ys:yaw, ps:pit, stop:function(){ spin.pause(); }};
}
var sub = function(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }, cross = function(a, b){ return [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]]; }, dot = function(a, b){ return a[0]*b[0] + a[1]*b[1] + a[2]*b[2]; }, norm = function(a){ return Math.sqrt(dot(a, a)); };

/* 1. Cube : relations de deux droites */
var LN = {AB:[0,1], BC:[1,2], CD:[2,3], DA:[3,0], EF:[4,5], FG:[5,6], GH:[6,7], HE:[7,4], AE:[0,4], BF:[1,5], CG:[2,6], DH:[3,7], AC:[0,2], BD:[1,3], EG:[4,6], FH:[5,7], AF:[0,5], AG:[0,6], BH:[1,7], CE:[2,4]};
function relation(l1, l2){
  var p1 = V[LN[l1][0]], d1 = sub(V[LN[l1][1]], p1), p2 = V[LN[l2][0]], d2 = sub(V[LN[l2][1]], p2), cr = cross(d1, d2), w = sub(p2, p1);
  if (norm(cr) < 1e-9){ var same = norm(cross(w, d1)) < 1e-9; return same ? "conf" : "para"; }
  return Math.abs(dot(w, cr)) < 1e-9 ? "sec" : "gauches";
}
/* <v8 m5-c09-cube-droites> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style labo épuré : un cube en tiges d'acier sur un plateau tournant ; deux droites ont l'air de se couper, puis le plateau tourne */
var H = 620, PI = Math.PI, RA = PI / 180, OR = "#d9650f", BL = "#1a5fa8", VE = "#0f7a5c";
var VX = [[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]], NM = "ABCDEFGH", LN = {AB:[0,1], BC:[1,2], CD:[2,3], DA:[3,0], EF:[4,5], FG:[5,6], GH:[6,7], HE:[7,4], AE:[0,4], BF:[1,5], CG:[2,6], DH:[3,7], AC:[0,2], BD:[1,3], EG:[4,6], FH:[5,7], AF:[0,5], AG:[0,6], BH:[1,7], CE:[2,4]};
var FC = [[[0,3,2,1],[0,0,-1]], [[4,5,6,7],[0,0,1]], [[0,1,5,4],[0,-1,0]], [[3,7,6,2],[0,1,0]], [[0,4,7,3],[-1,0,0]], [[1,2,6,5],[1,0,0]]], AR = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
function di(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function ps(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function pv(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; } function no(a){ return Math.sqrt(ps(a, a)); } function pt(a, d, t){ return [a[0] + d[0] * t, a[1] + d[1] * t, a[2] + d[2] * t]; }
/* position relative : r = conf, para, sec ou gauches ; P et Q = points les plus proches ; e = écart en arêtes */
function rela(l1, l2){ var A = VX[LN[l1][0]], u = di(VX[LN[l1][1]], A), B = VX[LN[l2][0]], v = di(VX[LN[l2][1]], B), n = pv(u, v), w = di(B, A), a, b, c, d, e, den, s, t, P, R;
  if (no(n) < 1e-9){ e = no(pv(w, u)) / no(u); s = ps(di(pt(B, v, 0.5), A), u) / ps(u, u); return {r:e < 1e-9 ? "conf" : "para", P:pt(A, u, s), Q:pt(B, v, 0.5), e:e}; }
  a = ps(u, u); b = ps(u, v); c = ps(v, v); d = ps(u, w); e = ps(v, w); den = a * c - b * b; s = (c * d - b * e) / den; t = (b * d - a * e) / den; P = pt(A, u, s); R = pt(B, v, t); return {r:Math.abs(ps(w, n)) < 1e-9 ? "sec" : "gauches", P:P, Q:R, e:no(di(R, P))}; }
SFA.sim({
  id:"m5-c09-cube-droites", ch:"c09", tag:"Classique",
  titre:"Cube tournant : parallèles, sécantes ou gauches ?",
  resume:"Deux droites du cube ont l'air de se couper : fais tourner le plateau, leur vraie position apparaît.",
  but:"Choisis les droites d₁ (orange) et d₂ (bleue), puis fais tourner le cube : glisse à la souris ou au doigt. Sur le dessin, elles peuvent paraître sécantes sans l'être. Tu peux aussi tirer deux droites au hasard, chercher leur position, puis afficher la réponse.",
  aRetenir:"Deux droites de l'espace sont soit coplanaires (parallèles ou sécantes), soit non coplanaires, on dit aussi <b>gauches</b> (aucun plan ne les contient). Deux droites sans point commun ne sont pas forcément parallèles. Les droites sont prolongées à l'infini.",
  piege:"Sur un dessin, deux droites peuvent se croiser sans se couper : seul le raisonnement (ou une rotation) lève le doute. « Pas de point commun » ne veut pas dire « parallèles ».",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, keys = Object.keys(LN), opts = keys.map(function(q){ return [q, "(" + q + ")"]; }), st = {y:20, p:14, vy:0, vp:0}, last = null, cache = false, wake = 4;
    var s1 = k.select("Droite d₁ (orange)", opts, "AB", function(){ cache = false; stop(); }), s2 = k.select("Droite d₂ (bleue)", opts, "CG", function(){ cache = false; stop(); });
    var ry = k.slider("Rotation", -180, 180, 5, -30, "°", function(){ stop(); st.y = +ry.value; st.vy = st.vp = 0; }), rp = k.slider("Inclinaison", -80, 80, 5, 25, "°", function(){ stop(); st.p = +rp.value; st.vy = st.vp = 0; }), au = k.toggle("Rotation automatique", false, function(){ stop(); });
    k.button("Tirer deux droites", function(){ stop(); var w = ["para", "sec", "gauches"][Math.floor(Math.random() * 3)], a, b, n = 0; do { a = keys[Math.floor(Math.random() * keys.length)]; b = keys[Math.floor(Math.random() * keys.length)]; n++; } while (rela(a, b).r !== w && n < 800); s1.set(a); s2.set(b); cache = true; wake = 2; }, true);
    k.button("Voir la réponse", function(){ stop(); cache = false; wake = 2; });
    var demo = D.demo(k, function(){ s1.set("AB"); s2.set("CG"); cache = false; if (au.value) au.set(false); demo.on = true; drive(0); }), ro = k.readouts(["Position relative", "Point commun", "Plan commun", "Plus petit écart"]), nt = D.note(k);
    function stop(){ demo.stop(); wake = 3; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function regle(){ ry.set(Math.round((((st.y + 180) % 360 + 360) % 360 - 180) / 5) * 5); rp.set(Math.round(st.p / 5) * 5); }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ st.y = va(t, [[0, 24], [1.7, 15], [3.4, 24], [7, -62], [11.4, -50], [15.2, -28], [18.8, -34], [22, 24], [26, 24]]); st.p = va(t, [[0, 14], [3.4, 14], [7, 24], [18.8, 24], [22, 14]]); st.vy = st.vp = 0; regle(); }
    var TI = [[0, "Ces deux droites se coupent-elles ?"],
      [3.4, "On fait tourner le cube"],
      [7.2, [["Non : "], ["une arête les sépare", VE]], ["(AB) passe par B, (CG) passe par C"]],
      [11.2, "Ont-elles un plan commun ?", ["on fait pivoter un plan autour de (AB)"]],
      [15.2, [["Non : "], ["(CG) ne fait que le percer", D.RED]], ["un seul point à la fois, jamais toute la droite"]],
      [18.8, [["Ni sécantes, ni parallèles", D.RED]], ["elles sont non coplanaires : le dessin trompait", "non coplanaires : le dessin trompait"]]];
    c.cv.style.cursor = "grab"; c.cv.style.touchAction = "pan-y";
    c.pointer(function(type, q){ var p = V.pt(q); if (type === "down"){ stop(); last = p; st.vy = st.vp = 0; if (au.value) au.set(false); c.cv.style.cursor = "grabbing"; } else if (type === "drag" && last){ var a = (p.x - last.x) * 0.55, b = (p.y - last.y) * 0.4; st.y += a; st.p = D.clamp(st.p + b, -80, 80); st.vy = st.vy * 0.5 + a * 15; st.vp = st.vp * 0.5 + b * 15; last = p; regle(); wake = 3; } else if (type === "up"){ last = null; c.cv.style.cursor = "grab"; } });
    /* tronçon de tige : bouts coupés net et un peu prolongés, pour que les tronçons se raccordent sans marque */
    function tige(ctx, p, q, w, col, halo){ D.raw(ctx, function(){ var l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, ux = (q[0] - p[0]) / l * 0.8, uy = (q[1] - p[1]) / l * 0.8, nx = -uy / 0.8, ny = ux / 0.8; if (nx + ny > 0){ nx = -nx; ny = -ny; } ctx.save(); ctx.lineCap = "butt"; function tr(cc, e, k){ ctx.strokeStyle = cc; ctx.lineWidth = e; ctx.beginPath(); ctx.moveTo(p[0] - ux + nx * k, p[1] - uy + ny * k); ctx.lineTo(q[0] + ux + nx * k, q[1] + uy + ny * k); ctx.stroke(); } if (halo) tr(halo, w + 7, 0); tr(D.shade(col, -0.24), w, 0); tr(col, w * 0.72, w * 0.07); tr(D.shade(col, 0.45), w * 0.24, w * 0.20); ctx.restore(); }); }
    function enveloppe(P){ P = P.slice().sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; }); function m(L){ var o = []; L.forEach(function(p){ while (o.length > 1 && (o[o.length - 1][0] - o[o.length - 2][0]) * (p[1] - o[o.length - 2][1]) - (o[o.length - 1][1] - o[o.length - 2][1]) * (p[0] - o[o.length - 2][0]) <= 0) o.pop(); o.push(p); }); o.pop(); return o; } return m(P).concat(m(P.slice().reverse())); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), l1 = s1.value, l2 = s2.value, R = rela(l1, l2), r = R.r, sec = r === "sec", qui = cache && !on, TR = {conf:"Confondues", para:"Parallèles", sec:"Sécantes", gauches:"Non coplanaires (gauches)"}[r];
      var nI = -1; if (sec) VX.forEach(function(p, i){ if (no(di(p, R.P)) < 1e-6) nI = i; }); var nomI = nI >= 0 ? NM[nI] : "le centre " + (Math.abs(R.P[2] - 0.5) < 1e-6 && Math.abs(R.P[0] - 0.5) < 1e-6 && Math.abs(R.P[1] - 0.5) < 1e-6 ? "du cube" : "d'une face"), ec = D.nz(R.e, 2), ecT = (Math.abs(R.e - 1) < 1e-9 ? "1 arête" : "≈ " + ec + " arête");
      if (on) D.head(ctx, W, h[1], h[2] || [""], null, D.u(t, h[0], h[0] + 0.3)); else if (qui) D.head(ctx, W, "Quelle est leur position ?", ["tourne le cube, puis affiche la réponse"]); else D.head(ctx, W, [[TR, r === "gauches" ? D.RED : r === "conf" ? D.INK : VE]], [r === "gauches" ? "aucun point commun, aucun plan commun" : r === "para" ? "un plan commun, aucun point commun" : sec ? "un plan commun, un point commun : " + nomI : "deux noms pour la même droite"]);
      /* ---- projection : légère perspective, le cube tourne autour de son axe vertical ---- */
      var ys = st.y * RA, pp = st.p * RA, cy = Math.cos(ys), sy = Math.sin(ys), cp = Math.cos(pp), sp = Math.sin(pp), sc = Math.min((W - 52) / 1.98, 186), X0 = W / 2, Y0 = 342;
      function P3(p){ var x = p[0] - 0.5, y = p[1] - 0.5, z = p[2] - 0.45, x1 = x * cy - y * sy, y1 = x * sy + y * cy, d = y1 * cp - z * sp, f = 1 / (1 + d / 7); return [X0 + x1 * sc * f, Y0 - (y1 * sp + z * cp) * sc * f, d, f]; }
      function cerc(rr, z, a0, a1, n){ var L = []; for (var i = 0; i <= n; i++){ var a = a0 + (a1 - a0) * i / n; L.push(P3([0.5 + rr * Math.cos(a), 0.5 + rr * Math.sin(a), z])); } return L; }
      function chemin(L){ ctx.beginPath(); L.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.closePath(); }
      /* plateau tournant gradué (il s'efface quand on regarde par-dessous) */
      var ap = D.clamp((st.p + 4) / 12, 0.10, 1), zb = -0.44; function plateau(){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= ap; var b = cerc(1.0, zb - 0.09, 0, 2 * PI, 72), h0 = cerc(1.0, zb, 0, 2 * PI, 72), g, i; if (!dk){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12; chemin(b); ctx.fillStyle = "#8b98a8"; ctx.fill(); ctx.restore(); }
          g = D.lin(ctx, X0 - 1.0 * sc, 0, X0 + 1.0 * sc, 0, dk ? [[0, "#2a3b56"], [0.35, "#5d7398"], [1, "#22314a"]] : [[0, "#9aa7b7"], [0.35, "#e9eef4"], [1, "#8593a5"]]); chemin(enveloppe(b.concat(h0))); ctx.fillStyle = g; ctx.fill(); chemin(h0); ctx.fillStyle = D.lin(ctx, 0, Y0, 0, Y0 + sc, dk ? [[0, "#22324d"], [1, "#2d4164"]] : [[0, "#eef2f7"], [1, "#fbfcfe"]]); ctx.fill(); ctx.strokeStyle = dk ? "#5f789f" : "#b9c5d3"; ctx.lineWidth = 1.2; ctx.stroke();
          for (i = 0; i < 72; i++){ var a = i * PI / 36, q = cerc(0.965, zb, a, a, 1)[0], q1 = cerc(i % 6 ? 0.93 : 0.885, zb, a, a, 1)[0]; ctx.strokeStyle = dk ? "#7f97bb" : "#8b98a8"; ctx.lineWidth = i % 6 ? 0.8 : 1.5; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q1[0], q1[1]); ctx.stroke(); }
          /* ombre du cube sur le plateau */ ctx.filter = "blur(" + (sc * 0.035).toFixed(1) + "px)"; chemin([[0.04, 0.04], [1.10, 0.04], [1.10, 1.10], [0.04, 1.10]].map(function(z){ return P3([z[0], z[1], zb]); })); ctx.fillStyle = dk ? "rgba(0,6,18,.5)" : "rgba(30,50,80,.17)"; ctx.fill(); ctx.restore(); }); }
      if (st.p >= 0) plateau();
      /* ---- objets, du fond vers l'avant ---- */
      var L = [], hal = on && t < 5 ? null : dk ? "#14213a" : "#f0f3f7", acier = dk ? "#8fa3bf" : "#93a1b3", we = Math.max(4, sc * 0.030), wd = Math.max(6, sc * 0.046), E = 0.34;
      function seg(A, B, n, w, col, ho, dec, fl){ for (var i = 0; i < n; i++){ var a = P3(pt(A, di(B, A), i / n)), b = P3(pt(A, di(B, A), (i + 1) / n)); (function(a, b){ L.push([(a[2] + b[2]) / 2 - (dec || 0), function(){ tige(ctx, a, b, w * (a[3] + b[3]) / 2, col, ho); }, fl]); })(a, b); } }
      FC.forEach(function(f){ var q = f[0].map(function(i){ return P3(VX[i]); }), d = (q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4, av = d < P3([0.5, 0.5, 0.5])[2]; L.push([d + (av ? -0.02 : 0.02), function(){ D.raw(ctx, function(){ chemin(q); ctx.fillStyle = dk ? "rgba(120,165,225,.07)" : "rgba(95,150,210," + (av ? 0.07 : 0.10) + ")"; ctx.fill(); }); }]); });
      /* une arête portée par d₁ ou d₂ n'est pas redessinée en acier */ AR.forEach(function(e){ if ([l1, l2].some(function(l){ var z = LN[l]; return z[0] === e[0] && z[1] === e[1] || z[0] === e[1] && z[1] === e[0]; })) return; seg(VX[e[0]], VX[e[1]], 6, we, acier, null); });
      VX.forEach(function(p){ var q = P3(p); L.push([q[2] - 0.03, function(){ D.raw(ctx, function(){ var rr = we * 1.25 * q[3]; D.disc(ctx, q[0], q[1], rr, D.rad(ctx, q[0] - rr * 0.35, q[1] - rr * 0.4, 0, rr * 1.5, dk ? [[0, "#e6eefb"], [0.5, "#8fa3bf"], [1, "#3c4f6e"]] : [[0, "#ffffff"], [0.5, "#a9b6c6"], [1, "#5b6a7e"]])); }); }]); });
      var CC = [dk ? "#ff9d54" : OR, dk ? "#6fabff" : BL], BO = [l1, l2].map(function(l, i){ var A = VX[LN[l][0]], u = di(VX[LN[l][1]], A), a = pt(A, u, -E), b = pt(A, u, 1 + E), e1 = pt(A, u, 1); seg(a, A, 5, wd * 0.52, CC[i], hal, 0.035, i + 1); seg(A, e1, 14, wd, CC[i], hal, 0.045, i + 1); seg(e1, b, 5, wd * 0.52, CC[i], hal, 0.035, i + 1); return [a, b]; });
      /* plan commun (ou plan qui pivote autour de d₁ pendant la démo) */
      /* fl : droites contenues dans le plan (3 = les deux, 1 = d₁) ; elles se dessinent toujours par-dessus lui */
      function nappe(Q3, col, al, fl){ var q = enveloppe(Q3.map(P3)), d = Q3.reduce(function(s, p){ return s + P3(p)[2]; }, 0) / Q3.length; L.forEach(function(o){ if (o[2] && (o[2] & fl) && o[0] > d) o[0] = d; }); L.push([d + 0.01, function(){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.beginPath(); ctx.rect(0, 88, W, H); ctx.clip(); chemin(q); ctx.fillStyle = D.rgba(col, dk ? 0.26 : 0.20); ctx.fill(); ctx.strokeStyle = D.rgba(col, 0.75); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); }); }]); }
      var mont = !qui && (!on || t >= 7.2); if (!on && !qui && (r === "para" || sec)) { /* deux arêtes sécantes : un parallélogramme complet ; sinon l'enveloppe des deux droites */ var PL = BO[0].concat(BO[1]); if (sec && nI >= 0 && Math.abs(no(di(VX[LN[l1][1]], VX[LN[l1][0]])) - 1) < 1e-9 && Math.abs(no(di(VX[LN[l2][1]], VX[LN[l2][0]])) - 1) < 1e-9){ PL = []; BO[0].forEach(function(p){ BO[1].forEach(function(q){ PL.push([p[0] + q[0] - R.P[0], p[1] + q[1] - R.P[1], p[2] + q[2] - R.P[2]]); }); }); } nappe(PL, VE, 1, 3); }
      var perce = null; if (on && t >= 11.4 && t < 18.9){ var th = va(t, [[11.4, 0], [13.2, 40], [15.2, 12], [17, 42], [18.9, 20]]) * RA, al = Math.min(D.u(t, 11.4, 12), 1 - D.u(t, 18.5, 18.9)), lo = 1.24 / Math.cos(th), z1 = function(x, s){ return [x, s * Math.cos(th), s * Math.sin(th)]; }; nappe([z1(-0.3, -0.2), z1(1.3, -0.2), z1(1.3, lo), z1(-0.3, lo)], VE, al, 1); perce = [1, 1, Math.tan(th)]; var qp = P3(perce); L.push([qp[2] - 0.3, function(){ D.dot(ctx, qp[0], qp[1], D.RED, 6.5); }]); }
      /* plus petit écart entre les deux droites */
      if (mont && !(on && t >= 11.2 && t < 18.8) && (r === "gauches" || r === "para")){ var a = P3(R.P), b = P3(R.Q); if (r === "gauches") L.push([Math.min(a[2], b[2]) - 0.3, function(){ var z = on ? Math.min(1, D.u(t, 7.2, 7.8)) : 1; ctx.save(); ctx.globalAlpha *= z; D.line(ctx, [a, b], VE, 4); D.disc(ctx, a[0], a[1], 5.5, VE); D.disc(ctx, b[0], b[1], 5.5, VE); ctx.restore(); }]); }
      if (!on && !qui && sec){ var qi = P3(R.P); L.push([-9, function(){ D.dot(ctx, qi[0], qi[1], D.RED, 7.5); D.appel(ctx, qi[0], qi[1], 9, D.RED, T0); }]); }
      L.sort(function(a, b){ return b[0] - a[0]; }).forEach(function(o){ o[1](); }); if (st.p < 0) plateau();
      /* noms des sommets et des droites */
      var ce = P3([0.5, 0.5, 0.5]), OC = []; VX.forEach(function(p, i){ var q = P3(p), x = q[0] - ce[0], y = q[1] - ce[1], l = Math.hypot(x, y) || 1, uy = y / l, ux = x / l; if (l < 12){ ux = 0.8; uy = -0.6; } OC.push([q[0] + ux * 19, q[1] + uy * 17]); D.T(ctx, NM[i], q[0] + ux * 19, q[1] + uy * 17, {s:16, w:800, c:D.INK, halo:true}); });
      [l1, l2].forEach(function(l, i){ var b = P3(BO[i][1]), a = P3(BO[i][0]), q = b, g = P3(pt(BO[i][1], di(BO[i][1], BO[i][0]), 0.07)); if (b[1] < 104 || b[0] < 26 || b[0] > W - 26){ q = a; g = P3(pt(BO[i][0], di(BO[i][0], BO[i][1]), 0.07)); } /* le nom se décale s'il tombe sur une autre lettre */ var px = D.clamp(g[0], 24, W - 24), py = D.clamp(g[1], 98, H - 62), ok = [[0, 0], [20, 0], [-20, 0], [0, -20], [0, 20], [22, -20], [-22, -20], [38, 0], [-38, 0]].filter(function(z){ var X = px + z[0], Z = py + z[1]; return X > 22 && X < W - 22 && Z > 96 && OC.every(function(o){ return Math.abs(o[0] - X) > 17 || Math.abs(o[1] - Z) > 16; }); })[0] || [0, 0]; px += ok[0]; py += ok[1]; OC.push([px, py]); D.T(ctx, i ? "d₂" : "d₁", px, py, {s:17, w:900, c:i ? BL : D.OTX, halo:true}); });
      if (on && t < 3.4){ /* point où l'image se croise */ var d1 = P3([0, 0, 0]), d2 = P3([1, 0, 0]), e1 = P3([1, 1, -E]), e2 = P3([1, 1, 1]), A1 = d2[0] - d1[0], B1 = e1[0] - e2[0], C1 = e1[0] - d1[0], A2 = d2[1] - d1[1], B2 = e1[1] - e2[1], C2 = e1[1] - d1[1], s0 = (C1 * B2 - C2 * B1) / (A1 * B2 - A2 * B1), xi = d1[0] + A1 * s0, yi = d1[1] + A2 * s0; ctx.save(); ctx.strokeStyle = D.RED; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(xi, yi, 17 + 2 * Math.sin(T0 * 4), 0, 6.2832); ctx.stroke(); ctx.restore(); D.T(ctx, "?", xi + 30, yi - 20, {s:26, w:900, c:D.RED, halo:true}); }
      if (on && t >= 7.3 && t < 11.2){ var mb = P3([1, 0.5, 0]); D.tag(ctx, "[BC] : 1 arête", D.clamp(mb[0] + 8, 80, W - 80), mb[1] + 30, {s:14, c:VE}); }
      /* pied de page : les deux droites */
      var yb = H - 24; D.tag(ctx, "d₁ = (" + l1 + ")", 20, yb, {s:15, c:D.OTX, a:"left"}); D.tag(ctx, "d₂ = (" + l2 + ")", 20 + D.tagW(ctx, "d₁ = (" + l1 + ")", 15) + 8, yb, {s:15, c:BL, a:"left"}); if (!SFA.studio) D.T(ctx, mob ? "glisse : tourne" : "glisse pour tourner le cube", W - 20, yb, {s:13, w:700, c:D.MUT, a:"right"}); V.end();
      /* cases et note */
      var q0 = function(s, x){ return qui || on && t < s ? "?" : x; }; ro.set(0, q0(18.8, TR.toLowerCase())); ro.set(1, q0(7.2, r === "conf" ? "toute la droite" : sec ? nomI : "aucun")); ro.set(2, q0(15.2, r === "gauches" ? "aucun" : r === "conf" ? "une infinité" : "un seul")); ro.set(3, q0(7.2, r === "gauches" || r === "para" ? ecT : "0"));
      nt(on ? (t < 7.2 ? "Une image est plate : deux droites peuvent s'y croiser sans se toucher dans l'espace." : t < 11.2 ? "Le segment [BC] va d'une droite à l'autre : elles ne se rencontrent jamais." : "Deux droites sont coplanaires si un même plan les contient toutes les deux.") : qui ? "Les droites (" + l1 + ") et (" + l2 + ") sont-elles parallèles, sécantes ou non coplanaires ? Fais tourner le cube avant de répondre." : "(" + l1 + ") et (" + l2 + ") : <b>" + TR.toLowerCase() + "</b>. " + {conf:"Ce sont deux noms pour la même droite.", para:"Même direction, aucun point commun : elles sont dans un même plan et ne se coupent pas.", sec:"Elles sont dans un même plan et se coupent en un point : " + nomI + ".", gauches:"Directions différentes, aucun point commun : aucun plan ne contient les deux droites. Le segment vert est le plus court chemin de l'une à l'autre."}[r], qui ? "warn" : ""); }
    k.draw(function(){ wake = Math.max(wake, 1); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); return; }
      if (au.value && !last){ st.y += dt * 28; regle(); wake = 1; } else if (!last && Math.abs(st.vy) + Math.abs(st.vp) > 3){ st.y += st.vy * dt; st.p = D.clamp(st.p + st.vp * dt, -80, 80); var z = Math.pow(0.05, dt); st.vy *= z; st.vp *= z; regle(); wake = 1; } if ((wake -= dt) > 0 || last || rela(s1.value, s2.value).r === "sec") render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c09-cube-droites> */

/* 2. Section plane d'un cube */
function sectionPoly(n, d){
  var pts = [];
  EDGES.forEach(function(e){ var p0 = V[e[0]], p1 = V[e[1]], dv = sub(p1, p0), den = dot(n, dv), num = d - dot(n, p0);
    if (Math.abs(den) < 1e-12){ if (Math.abs(num) < 1e-9){ pts.push(p0, p1); } return; }
    var t = num / den; if (t >= -1e-9 && t <= 1 + 1e-9) pts.push([p0[0] + t*dv[0], p0[1] + t*dv[1], p0[2] + t*dv[2]]); });
  var u = []; pts.forEach(function(p){ if (!u.some(function(q){ return norm(sub(p, q)) < 1e-6; })) u.push(p); });
  if (u.length < 3) return u;
  var cen = [0, 0, 0]; u.forEach(function(p){ cen = [cen[0] + p[0]/u.length, cen[1] + p[1]/u.length, cen[2] + p[2]/u.length]; });
  var nn = norm(n), nu = [n[0]/nn, n[1]/nn, n[2]/nn], ax = Math.abs(nu[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], e1 = cross(nu, ax), l1 = norm(e1); e1 = [e1[0]/l1, e1[1]/l1, e1[2]/l1]; var e2 = cross(nu, e1);
  u.sort(function(a, b){ var da = sub(a, cen), db = sub(b, cen); return Math.atan2(dot(da, e2), dot(da, e1)) - Math.atan2(dot(db, e2), dot(db, e1)); });
  return u;
}
/* <v8 m5-c09-section> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un cube de verre tenu en équilibre et rempli d'eau ; la surface de l'eau est la section du cube par un plan */
var Q = D.Q, H = 620, CR = "#c8372d", CB = "#1a5fa8", LC = 1.17, PSI = 0.30;
var VX = [[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]], NOM = "ABCDEFGH";
var FC = [[[0,3,2,1],[0,0,-1]], [[4,5,6,7],[0,0,1]], [[0,1,5,4],[0,-1,0]], [[3,7,6,2],[0,1,0]], [[0,4,7,3],[-1,0,0]], [[1,2,6,5],[1,0,0]]];
var AR = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
function ps(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function pv(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function di(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function no(a){ return Math.sqrt(ps(a, a)); }
/* sommets de la section du cube (arête 1) par le plan n·p = d, rangés autour du centre */
function section(n, d){ var P = [], u = [];
  AR.forEach(function(e){ var p = VX[e[0]], v = di(VX[e[1]], p), q = ps(n, v), r = d - ps(n, p); if (Math.abs(q) < 1e-9){ if (Math.abs(r) < 1e-9) P.push(p, VX[e[1]]); return; } var t = r / q; if (t > -1e-9 && t < 1 + 1e-9) P.push([p[0] + t * v[0], p[1] + t * v[1], p[2] + t * v[2]]); });
  P.forEach(function(p){ if (!u.some(function(q){ return no(di(p, q)) < 1e-6; })) u.push(p); }); if (u.length < 3) return u;
  var g = [0, 0, 0], m = no(n), z = [n[0] / m, n[1] / m, n[2] / m]; u.forEach(function(p){ g = [g[0] + p[0] / u.length, g[1] + p[1] / u.length, g[2] + p[2] / u.length]; });
  var a = pv(z, Math.abs(z[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]), b = pv(z, a); return u.map(function(p){ var w = di(p, g); return [Math.atan2(ps(w, b), ps(w, a)), p]; }).sort(function(p, q){ return p[0] - q[0]; }).map(function(p){ return p[1]; }); }
/* faces du cube qui portent un côté de la section (une arête du cube appartient à deux faces) */
function faces(P){ var n = 0; if (P.length > 2) [0, 1, 2].forEach(function(i){ [0, 1].forEach(function(z){ if (P.filter(function(p){ return Math.abs(p[i] - z) < 1e-6; }).length === 2) n++; }); }); return n; }
/* nature de la section */
function nature(P){ var m = P.length, s = P.map(function(p, i){ return no(di(P[(i + 1) % m], p)); }), eg = m > 2 && s.every(function(x){ return Math.abs(x - s[0]) < 1e-6; }), g = [0, 0, 0];
  if (m < 3) return {m:m, t:m === 0 ? "aucun point" : m === 1 ? "un seul point" : "un segment", eg:false};
  P.forEach(function(p){ g = [g[0] + p[0] / m, g[1] + p[1] / m, g[2] + p[2] / m]; }); var r = P.map(function(p){ return no(di(p, g)); }), reg = eg && r.every(function(x){ return Math.abs(x - r[0]) < 1e-6; });
  var t = m === 3 ? (eg ? "triangle équilatéral" : Math.abs(s[0] - s[1]) < 1e-6 || Math.abs(s[1] - s[2]) < 1e-6 || Math.abs(s[2] - s[0]) < 1e-6 ? "triangle isocèle" : "triangle") : m === 5 ? "pentagone" : m === 6 ? (reg ? "hexagone régulier" : "hexagone") : "";
  if (m === 4){ var dr = Math.abs(ps(di(P[1], P[0]), di(P[2], P[1]))) < 1e-6, pa = Math.abs(s[0] - s[2]) < 1e-6 && Math.abs(s[1] - s[3]) < 1e-6; t = dr && pa ? (eg ? "carré" : "rectangle") : pa ? (eg ? "losange" : "parallélogramme") : "trapèze"; }
  return {m:m, t:t, eg:eg}; }
SFA.sim({
  id:"m5-c09-section", ch:"c09", tag:"Classique",
  titre:"Section d'un cube par un plan",
  resume:"Un cube de verre rempli d'eau : la surface de l'eau est un triangle, un carré, un pentagone ou un hexagone.",
  but:"La surface de l'eau est un plan horizontal : elle dessine la section du cube. Glisse le curseur rouge pour changer le niveau, choisis une section ou penche le cube avec n₁, n₂ et n₃, puis glisse ailleurs pour tourner la maquette. Combien de côtés comptes-tu ?",
  aRetenir:"La section d'un cube (arête 1) par le plan n₁x + n₂y + n₃z = d est un polygone dont chaque côté est dans une face. Il a au plus 6 côtés (un par face). Les côtés situés dans des faces parallèles sont parallèles. Un plan perpendiculaire à la grande diagonale [AG] passant par le centre donne un hexagone régulier.",
  piege:"Un plan ne coupe pas forcément toutes les faces : le nombre de côtés dépend de l'orientation et de la position. Et une section peut être réduite à un point, un segment ou une face entière.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, tour = 0, G = {}, mem = {}, tient = false, orb = Q.orbite(c), et = null;
    var PR = {tri:[1,1,1,0.5], car:[1,0,0,0.5], rec:[1,1,0,1], pen:[1,1,2,1.5], hex:[1,1,1,1.5]};
    var pre = k.seg("Sections à essayer", [["tri", "Triangle"], ["car", "Carré"], ["rec", "Rectangle"], ["pen", "Pentagone"], ["hex", "Hexagone"]], "hex", function(v){ var q = PR[v]; stop(); nx.set(q[0]); ny.set(q[1]); nz.set(q[2]); dd.set(q[3]); });
    function libre(){ stop(); pre.set(""); }
    var nx = k.slider("n₁ (inclinaison)", 0, 3, 1, 1, "", libre), ny = k.slider("n₂ (inclinaison)", 0, 3, 1, 1, "", libre), nz = k.slider("n₃ (inclinaison)", 0, 3, 1, 1, "", libre), dd = k.slider("d (niveau de l'eau)", 0, 9, 0.05, 1.5, "", libre);
    var nm = k.toggle("Nommer les sommets", true), demo = D.demo(k, function(){ orb.remet(); tour = 0; drive(0); }), ro = k.readouts(["Côtés de la section", "Forme", "Côtés égaux ?", "Position d du plan"]), nt = D.note(k), v = {n:[1, 1, 1], d:0.3};
    function stop(){ demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    var TI = [[0, ["Quelle forme a", "la surface de l'eau ?"]],
      [3.4, [["Un coin en bas : un "], ["triangle", CR]], ["l'eau touche 3 faces : 3 côtés"]],
      [7.2, "On continue de remplir"],
      [9.4, [["À mi-hauteur : un "], ["hexagone", CR]], ["l'eau touche les 6 faces : 6 côtés égaux", "6 faces touchées, 6 côtés égaux"]],
      [13.4, "On penche le cube"],
      [15.8, [["Posé à plat : un "], ["carré", CR]], ["la surface ne touche plus que 4 faces"]],
      [19.4, [["Un côté par face : "], ["6 au plus", CR]], ["triangle, carré, pentagone ou hexagone, jamais plus", "jamais plus de 6 côtés"]]];
    /* ---- démo : tout l'état vient du temps ; cube à demi plein : le plan passe par le centre, quelle que soit l'inclinaison ---- */
    function drive(t){ var s = t < 13.4 ? 1 : t < 19.4 ? 1 - D.ease(D.u(t, 13.6, 15.7)) : D.ease(D.u(t, 19.6, 22)), d = t < 9.4 ? (tour && t < 1 ? D.lerp(1.5, 0.3, D.ease(t)) : va(t, [[tour ? 1 : 0, 0.3], [3.4, 0.8], [7.2, 0.95], [9.4, 1.5]])) : (2 * s + 1) / 2;
      v = {n:[s, s, 1], d:d}; var g = s > 0.5; nx.set(g ? 1 : 0); ny.set(g ? 1 : 0); nz.set(1); dd.set(g ? Math.round((t < 9.4 ? d : 1.5) * 20) / 20 : 0.5); pre.set(g && t > 9.4 ? "hex" : ""); }
    c.pointer(function(type, q){ var p = V.pt(q), g = G.j, h = g && Math.hypot(p.x - g[0], p.y - g[1]) < 30 || g && Math.abs(p.x - g[0]) < 16 && p.y > g[2] && p.y < g[3];
      if (orb.geste(type, p, h || p.y > G.yc)) return; if (type === "move"){ c.cv.style.cursor = h ? "grab" : p.y < G.yc ? "move" : "default"; return; }
      if (type === "down" && h){ stop(); pre.set(""); tient = true; } if ((type === "down" || type === "drag") && tient && G.niv){ dd.set(D.clamp(Math.round(G.niv(p.y) * 20) / 20, 0, G.dm)); render(); } if (type === "up") tient = false; });
    /* repère du cube vers la maquette : n̂ devient la verticale, le centre reste à l'aplomb du support */
    function pose(n){ var m = no(n) || 1, z = [n[0] / m, n[1] / m, n[2] / m], w = [z[1], -z[0], 0], k1 = 1 / (1 + z[2]), cp = Math.cos(PSI), sp = Math.sin(PSI), zc = 0.29 + LC * 0.5 / Math.max(z[0], z[1], z[2], 0.01);
      function rot(p){ var a = pv(w, p), b = pv(w, a), q = [p[0] + a[0] + b[0] * k1, p[1] + a[1] + b[1] * k1, p[2] + a[2] + b[2] * k1]; return [q[0] * sp + q[1] * cp, q[0] * cp - q[1] * sp, q[2]]; }
      return {z:z, zc:zc, zb:zc - LC * (z[0] + z[1] + z[2]) / 2, P:function(p){ var q = rot([p[0] - 0.5, p[1] - 0.5, p[2] - 0.5]); return [q[0] * LC, q[1] * LC, zc + q[2] * LC]; }, N:rot}; }
    function coupe(L, n, d){ var o = [], i, a, b, fa, fb, t; for (i = 0; i < L.length; i++){ a = L[i]; b = L[(i + 1) % L.length]; fa = ps(n, a) - d; fb = ps(n, b) - d; if (fa <= 1e-9) o.push(a); if (fa * fb < -1e-14){ t = fa / (fa - fb); o.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), a[2] + t * (b[2] - a[2])]); } } return o; }
    /* question de départ en grand, sur deux lignes */
    function question(ctx, W, L){ D.raw(ctx, function(){ var s = W < 420 ? 29 : 33; ctx.save(); ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = D.dk(ctx) ? "#ffffff" : "#10305c"; ctx.fillText(L[0], W / 2, 28); ctx.fillText(L[1], W / 2, 63); ctx.restore(); }); }
    function maj(z){ return z.charAt(0).toUpperCase() + z.slice(1); }
    var B = 1.03, EX = [[-B, -B, 0], [B, -B, 0], [B, B, -0.3], [-B, B, -0.3], [-0.75, 0.75, 1.55], [0.80, -0.80, 2.30], [0, 0, 2.36]];
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), yc = G.yc = mob ? 446 : 470, qu = on && t < 3.4;
      var nb = [+nx.value, +ny.value, +nz.value], nul = !on && !(nb[0] || nb[1] || nb[2]), dm = nb[0] + nb[1] + nb[2], dc = Math.min(+dd.value, dm); if (nul){ nb = [0, 0, 1]; dm = 1; dc = 0; } G.dm = dm;
      /* état dessiné : il rejoint en douceur les réglages quand on change l'inclinaison */
      var ve = on ? v : et || {n:nb, d:dc}, mn = no(ve.n), po = pose(ve.n), sec = section(ve.n, ve.d), nat = nature(on ? sec : section(nb, dc)), face = nat.m === 4 && (dc < 1e-9 || dm - dc < 1e-9) && !on, plein = !on && dm - dc < 1e-9;
      Q.fond(ctx, c.W, c.H);
      if (on && !h[0]) question(ctx, W, h[1]); else if (on) Q.head(ctx, W, h[1], h[2], 0.4 + 0.6 * D.u(t, h[0], h[0] + 0.25)); else if (nul) Q.head(ctx, W, "Choisis une inclinaison", ["n₁, n₂ et n₃ ne peuvent pas être nuls tous les trois", "n₁, n₂, n₃ : un au moins non nul"]);
      else if (nat.m < 3) Q.head(ctx, W, maj(nat.t), [plein ? "le cube est plein : le plan le touche à peine" : "le plan touche à peine le cube"]); else { var ar = face ? 0 : faces(section(nb, dc)) - nat.m; Q.head(ctx, W, [[maj(nat.t) + " : "], [nat.m + " côtés", CR]], [face ? "ici, le plan contient une face entière" : ar > 1 ? "deux côtés sont aussi des arêtes du cube" : ar === 1 ? "un côté est aussi une arête du cube" : nat.m === 6 ? "l'eau touche les 6 faces du cube" : "l'eau coupe " + nat.m + " faces du cube"]); }
      var SS = Math.min((W - 8) / 3.60, (yc - 88) / 3.44), CY = 84 + SS * 2.33, EP = VX.map(po.P), ht = on ? 0 : Math.max.apply(null, EP.map(function(p){ return p[2] - (p[0] + p[1]) / 2; })); if (ht > 2.33){ SS = Math.min(SS, (yc - 88) / (ht + 1.11)); CY = 84 + SS * ht; }
      var Y = Q.cadre(SS, W * 0.5, CY, dk, orb, EX.concat(EP), W, 84, yc - 8), al = Math.PI / 4 + orb.a, ep = 0.6154797 + orb.e, vu = [Math.sin(al) * Math.cos(ep), Math.cos(al) * Math.cos(ep), Math.sin(ep)];
      var zn = po.zb + LC * ve.d / mn, JA = 0.82, JB = -0.82, dz = LC * dm / (no(nb) || 1), zj = on ? zn : pose(nb).zb + LC * dc / no(nb);
      function trait(L, col, w, da){ D.line(ctx, L.map(function(p){ return Y.I(p[0], p[1], p[2]); }), col, w, da); }
      function plan(L, col, a){ if (L.length > 2) Y.poly(ctx, L, col, a); }
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "m" + Y.S.toFixed(2), function(x){ Y.socle(x, -B, B, -B, B, {sol:"carrelage", pas:0.2575, ep:0.16}); Y.disque(x, 0.06, 0.06, 0.002, 0.62, dk ? "#000814" : "#27415f", 0.16); Y.disque(x, 0.03, 0.03, 0.002, 0.30, dk ? "#000814" : "#27415f", 0.20); });
        /* pompe et tuyau : le cube se remplit par le bas */
        var bl = dk ? "#3f86b8" : "#4a9fd0";
        Y.trie(ctx, [[-0.78, 0.72, function(){ Y.ombre(ctx, -0.74, 0.76, 0.17, 0.2); Y.boite(ctx, -0.95, 0.58, 0, 0.36, 0.28, 0.17, dk ? "#4b6488" : "#7f97b5"); Y.cyl(ctx, -0.77, 0.72, 0.17, 0.085, 0.10, dk ? "#33517a" : "#2c5d96"); }],
          [-0.3, 0.3, function(){ var i, p = null, q; for (i = 0; i <= 14; i++){ var u = i / 14; q = [-0.60 + 0.60 * u, 0.70 - 0.70 * u * u, 0.045]; if (p) Y.tige(ctx, p, q, 0.05, bl); p = q; } }],
          [0, 0, function(){ Y.cyl(ctx, 0, 0, 0, 0.24, 0.045, dk ? "#5b6f8c" : "#8b9bb0"); Y.cyl(ctx, 0, 0, 0.045, 0.045, 0.17, dk ? "#5b6f8c" : "#a9b6c6"); Y.cyl(ctx, 0, 0, 0.212, 0.095, 0.03, dk ? "#44597a" : "#6d7f96"); }]]);
        /* règle graduée du niveau */
        function regle(){ Y.ombre(ctx, JA, JB, 0.10, 0.2); Y.cyl(ctx, JA, JB, 0, 0.10, 0.04, dk ? "#5b6f8c" : "#8b9bb0"); Y.tige(ctx, [JA, JB, 0.04], [JA, JB, 2.30], 0.055, dk ? "#9fb2cc" : "#f4f7fa"); for (var i = 1; i < 23; i++){ var p = Y.I(JA, JB, i / 10), e = Y.S * (i % 5 ? 0.035 : 0.07); D.line(ctx, [[p[0] - e, p[1]], [p[0] + e, p[1]]], dk ? "#dfe8f5" : "#3c4d63", i % 5 ? 1 : 1.6); } }
        if (Y.prof(JA, JB) < 0.01) regle();
        /* verre : faces et arêtes du fond */
        var F3 = FC.map(function(f){ return {L:f[0].map(function(i){ return VX[i]; }), vis:ps(po.N(f[1]), vu) > 0, n:po.N(f[1])}; }), M3 = function(L){ return L.map(po.P); }, cv = VX.map(function(p){ var q = po.P(p); return Y.I(q[0], q[1], q[2]); });
        F3.forEach(function(f){ if (!f.vis) plan(M3(f.L), dk ? "#6f93c4" : "#ffffff", dk ? 0.12 : 0.34); });
        AR.forEach(function(e, i){ var n = 0; FC.forEach(function(f, j){ if (F3[j].vis && f[0].indexOf(e[0]) >= 0 && f[0].indexOf(e[1]) >= 0) n++; }); if (!n) D.line(ctx, [cv[e[0]], cv[e[1]]], dk ? "rgba(170,195,230,.55)" : "rgba(60,90,125,.55)", 1.5); });
        /* eau */
        if (ve.d > 1e-6){ F3.forEach(function(f){ if (!f.vis) plan(M3(coupe(f.L, ve.n, ve.d)), dk ? "#1d5f94" : "#4aa3d8", 0.42); }); F3.forEach(function(f){ if (f.vis) plan(M3(coupe(f.L, ve.n, ve.d)), D.shade(dk ? "#2b7fb8" : "#3f9bd4", f.n[0] > f.n[1] ? -0.16 : 0.02), 0.62); });
          if (on && t < 9.3 || tient) for (var i = 0; i < 9; i++){ var u = (T0 * 0.55 + i * 0.37) % 1, hb = Math.max(0, zn - 0.31), rr = 0.03 + 0.10 * u; if (hb > 0.05){ var bb = Y.I(Math.cos(i * 2.4) * rr, Math.sin(i * 2.4) * rr, 0.31 + hb * u); ctx.strokeStyle = "rgba(255,255,255," + 0.8 * (1 - u * u) + ")"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bb[0], bb[1], 1.6 + 1.6 * u, 0, 6.2832); ctx.stroke(); } } }
        if (sec.length > 2){ var s3 = M3(sec); plan(s3, dk ? "#5cc0f0" : "#9fdcf7", 0.88); ctx.save(); ctx.beginPath(); s3.forEach(function(p, i){ var q = Y.I(p[0], p[1], p[2]); ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.clip(); for (i = 0; i < 3; i++){ var r0 = (T0 * 0.16 + i / 3) % 1, o = Y.I(0, 0, zn); ctx.strokeStyle = "rgba(255,255,255," + 0.65 * (1 - r0) + ")"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(o[0], o[1], r0 * 0.85 * Y.rx, r0 * 0.85 * Y.ry, 0, 0, 6.2832); ctx.stroke(); } ctx.restore(); }
        /* verre : faces et arêtes de devant, avec un reflet */
        F3.forEach(function(f){ if (!f.vis) return; plan(M3(f.L), "#ffffff", dk ? 0.05 : 0.10); var g = function(u, w){ var A = f.L[0], U = di(f.L[1], A), T = di(f.L[3], A); return po.P([A[0] + U[0] * u + T[0] * w, A[1] + U[1] * u + T[1] * w, A[2] + U[2] * u + T[2] * w]); }; plan([g(0.08, 0.62), g(0.38, 0.92), g(0.26, 0.92), g(0.08, 0.74)], "#ffffff", dk ? 0.16 : 0.42); });
        AR.forEach(function(e){ var n = 0; FC.forEach(function(f, j){ if (F3[j].vis && f[0].indexOf(e[0]) >= 0 && f[0].indexOf(e[1]) >= 0) n++; }); if (n) D.line(ctx, [cv[e[0]], cv[e[1]]], dk ? "#dce8f8" : "#274a73", 2.6); });
        /* la section */
        var cr = dk ? "#ff8a80" : CR, q2 = M3(sec).map(function(p){ return Y.I(p[0], p[1], p[2]); }); if (q2.length > 2) D.line(ctx, q2.concat([q2[0], q2[1]]), cr, mob ? 3.6 : 4.2); else if (q2.length === 2) D.line(ctx, q2, cr, 4.5); q2.forEach(function(p){ D.disc(ctx, p[0], p[1], mob ? 5 : 6, dk ? "#101a2b" : "#ffffff"); D.disc(ctx, p[0], p[1], mob ? 3.6 : 4.4, cr); });
        if (Y.prof(JA, JB) >= 0.01) regle();
        var j = Y.I(JA, JB, zj), j0 = Y.I(JA, JB, pose(nb).zb + dz), j1 = Y.I(JA, JB, pose(nb).zb); G.j = [j[0], j[1], j0[1] - 12, j1[1] + 12]; G.niv = function(y){ return (j1[1] - y) / (j1[1] - j0[1]) * dm; }; D.disc(ctx, j[0], j[1], 9.5, "#ffffff"); ctx.strokeStyle = cr; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(j[0], j[1], 8, 0, 6.2832); ctx.stroke(); if (!on) D.appel(ctx, j[0], j[1], 11, cr, T0);
        G.cv = cv; });
      if (!on && nm.value){ var ce = [0, 0]; G.cv.forEach(function(p){ ce[0] += p[0] / 8; ce[1] += p[1] / 8; }); G.cv.forEach(function(p, i){ var l = Math.hypot(p[0] - ce[0], p[1] - ce[1]), ht = p[1] < 108, ux = l < 8 ? 0.7 : (p[0] - ce[0]) / l, uy = l < 8 ? -0.7 : (p[1] - ce[1]) / l; if (ht) ux = ux < -0.3 ? -1.1 : 1.1; D.T(ctx, NOM[i], p[0] + ux * 14, ht ? Math.max(p[1] + 4, 90) : p[1] + uy * 13, {s:15, w:800, c:D.INK, halo:dk ? "#14233c" : "#e8f2fb"}); }); }
      if (!SFA.studio) orb.conseil(ctx, 92, yc - 16, T0);
      /* carte : la section en vraie grandeur, vue de dessus */
      var x0 = 14, w0 = W - 28, hc = H - yc - 14; Q.carte(ctx, x0, yc, w0, hc); var U = (hc - 40) / 1.50, ox = x0 + (mob ? 86 : 132), oy = yc + hc / 2 + 10; D.T(ctx, mob ? "vue de dessus" : "la surface, vue de dessus", ox, yc + 16, {s:14, w:700, c:D.MUT});
      var q3 = sec.map(function(p){ var q = po.P(p), a = q[0] / LC, b = q[1] / LC; return [(a - b) * 0.7071, (a + b) * 0.7071]; }), bx = [9, 9, -9, -9]; q3.forEach(function(p){ bx = [Math.min(bx[0], p[0]), Math.min(bx[1], p[1]), Math.max(bx[2], p[0]), Math.max(bx[3], p[1])]; }); U = Math.min(U, (hc - 40) / Math.max(0.1, bx[3] - bx[1])); q3 = q3.map(function(p){ return [ox + (p[0] - (bx[0] + bx[2]) / 2) * U, oy + (p[1] - (bx[1] + bx[3]) / 2) * U]; });
      if (q3.length > 2){ D.raw(ctx, function(){ ctx.beginPath(); q3.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = dk ? "#1f5f8a" : "#cdeefb"; ctx.fill(); }); D.line(ctx, q3.concat([q3[0], q3[1]]), CR, 3); } else if (q3.length === 2) D.line(ctx, q3, CR, 4); q3.forEach(function(p){ D.disc(ctx, p[0], p[1], 4, CR); });
      var xt = x0 + (mob ? 172 : 274), cm = on ? sec.length : nat.m; D.T(ctx, qu ? "? côtés" : cm < 3 ? "–" : cm + " côtés", xt, yc + hc * 0.28, {s:mob ? 30 : 36, w:900, c:CR, a:"left"}); D.fit(ctx, qu ? ["forme ?"] : [nat.t], xt, yc + hc * 0.53, x0 + w0 - 12 - xt, {s:mob ? 16 : 18, w:800, a:"left"});
      var fa = face ? 1 : faces(on ? sec : section(nb, dc)), cs = mob ? 14 : 17; for (var f = 0; f < 6; f++){ D.raw(ctx, function(){ D.rr(ctx, xt + f * (cs + 5), yc + hc * 0.67, cs, cs, 3); if (!qu && f < fa){ ctx.fillStyle = dk ? "#ff8a80" : CR; ctx.fill(); } else { ctx.strokeStyle = dk ? "#8a97aa" : "#8b97a8"; ctx.lineWidth = 1.5; ctx.stroke(); } }); }
      D.T(ctx, qu ? "faces touchées : ?" : face ? "face entière" : "faces touchées : " + fa, xt, yc + hc * 0.67 + cs + 13, {s:14, w:700, c:D.MUT, a:"left"}); V.end();
      /* cases et note */
      var co = "", TT = ["x", "y", "z"]; nb.forEach(function(q, i){ if (q) co += (co ? " + " : "") + (q === 1 ? "" : q) + TT[i]; });
      ro.set(0, nul || qu ? "?" : cm < 3 ? "–" : String(cm)); ro.set(1, nul || qu ? "?" : nat.t); ro.set(2, nul || qu ? "?" : cm < 3 ? "–" : nat.eg ? "oui" : "non"); ro.set(3, nul ? "–" : on && (t > 13.4) ? "par le centre" : D.nz(on ? Math.round(v.d * 20) / 20 : dc, 2) + " (de 0 à " + dm + ")");
      nt(nul ? "Un plan a besoin d'une direction : donne une valeur non nulle à n₁, n₂ ou n₃." : qu ? "L'eau au repos a une surface plane et horizontale : elle coupe le cube comme le ferait un plan." : on ? "Chaque côté de la section est dans une face du cube. À demi plein, le plan passe toujours par le centre du cube." : "Plan " + co + " = " + D.nz(dc, 2) + ". " + (nat.m < 3 ? "Section réduite à " + (nat.m === 1 ? "un point : un sommet du cube." : "un segment : une arête du cube.") : face ? "Le plan contient une face du cube : la section est cette face entière." : "Section : " + nat.t + ", " + nat.m + " côtés." + (nat.m > 3 ? " Deux côtés dans des faces opposées sont parallèles." : "") + (nat.t === "hexagone régulier" ? " Ce plan est perpendiculaire à la diagonale [AG] et passe par le centre." : "")), nul ? "warn" : ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt);
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour++; } drive(demo.t); et = {n:v.n.slice(), d:v.d}; }
      else { var n = [+nx.value, +ny.value, +nz.value], m = no(n); if (m){ var dv = Math.min(+dd.value, n[0] + n[1] + n[2]), cb = {n:[n[0] / m, n[1] / m, n[2] / m], d:dv / m}; if (!et || tient) et = cb; else { var me = no(et.n), a = Math.min(1, dt * 7), e = {n:et.n.map(function(x, i){ return x / me + (cb.n[i] - x / me) * a; })}, dc = et.d / me + (cb.d - et.d / me) * a, r = no(e.n); e = {n:e.n.map(function(x){ return x / r; }), d:dc}; et = no(di(e.n, cb.n)) + Math.abs(e.d - cb.d) < 0.004 ? cb : e; } } else et = {n:[0, 0, 1], d:0}; }
      render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c09-section> */

/* 3. Perspective cavalière */
/* <v8 m5-c09-cavaliere> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : des rayons parallèles projettent un cube en tiges sur un écran quadrillé ; l'ombre est exactement la perspective cavalière du cube */
var Q = D.Q, H = 620, PI = Math.PI, RA = PI / 180, BL = "#1f66b5", OR = "#d9650f", OT = "#b85200", GR = "#5f7187", AM = 2.25, BM = 2.15, CM = 1.75, B0 = 0.10, Z0 = 0.95, g0 = 1.05;
SFA.sim({
  id:"m5-c09-cavaliere", ch:"c09", tag:"Représentation",
  titre:"La perspective cavalière déforme (et conserve)",
  resume:"Des rayons parallèles projettent un cube sur un écran : son ombre est la perspective cavalière. Qu'est-ce qui est conservé ?",
  but:"Glisse le point A′ sur le dessin (ou règle α et k) : la lumière change de direction et l'ombre se déforme. Compare l'angle et la longueur dessinés aux vraies mesures du cube d'arête 4 cm. Glisse ailleurs pour tourner la maquette.",
  aRetenir:"En perspective cavalière : la face de devant est en vraie grandeur ; les arêtes de profondeur sont dessinées à l'angle α avec l'horizontale et réduites du coefficient k ; les droites parallèles restent parallèles, les milieux restent des milieux, les rapports de longueurs sur une même direction sont conservés.",
  piege:"Les angles droits et les longueurs des fuyantes ne sont pas conservés : l'angle BAA′ est droit dans la réalité mais mesure α sur le dessin. On ne mesure pas au rapporteur sur une perspective.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.4, T0 = 0, G = {}, mem = {}, tient = false, touche = false, orb = Q.orbite(c), v = {al:45, k:0.5}, Kx = null;
    var PRE = {a:[45, 0.5], b:[30, 2 / 3], c:[60, 1 / 3]};
    var pre = k.seg("Réglages classiques", [["a", "45° · ½"], ["b", "30° · ⅔"], ["c", "60° · ⅓"]], "a", function(z){ stop(); al.set(PRE[z][0]); kc.set(PRE[z][1]); Kx = PRE[z][1]; pre.set(z); });
    function libre(){ stop(); pre.set(""); Kx = null; }
    var al = k.slider("Angle de fuite α", 15, 75, 5, 45, "°", libre), kc = k.slider("Coefficient k", 0.3, 1, 0.05, 0.5, "", libre);
    var demo = D.demo(k, function(){ orb.remet(); touche = false; drive(0); }), ro = k.readouts(["Angle BAA′ : en vrai → dessiné", "Arête de profondeur : en vrai → dessinée", "Diagonale [BC′] : en vrai → dessinée", "Milieu M de [AA′]"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    var TI = [[0, {l:["Cube dessiné :", "peut-on le mesurer ?"]}],
      [3.4, {l:["Son ombre est", "une perspective cavalière"]}],
      [7.4, [["Face avant : "], ["vraie grandeur", BL]]],
      [11.4, {l:["Profondeur :", [["4 cm "], ["devient 2 cm", OT]]]}],
      [15.4, [["Angle droit : "], ["dessiné à 45°", OT]]],
      [19.2, {l:["Oui, mais seulement", [["la face avant", BL]]]}]];
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ v = {al:va(t, [[0, 45], [1.5, 62], [3.2, 45]]), k:0.5}; al.set(Math.round(v.al / 5) * 5); kc.set(Math.round(v.k * 20) / 20); Kx = null; pre.set(Math.abs(v.al - 45) < 0.5 && Math.abs(v.k - 0.5) < 0.005 ? "a" : ""); }
    c.pointer(function(type, q){ if (type === "down") touche = true; var p = V.pt(q), h = G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 30; if (orb.geste(type, p, h || p.y > G.yc)) return; if (type === "move"){ c.cv.style.cursor = h ? "grab" : p.y < G.yc ? "move" : "default"; return; }
      if (type === "down" && h){ stop(); tient = true; } if (type === "drag" && tient){ var dx = Math.max(p.x - G.ox, 1), dy = G.oy - p.y; al.set(D.clamp(Math.round(Math.atan2(dy, dx) / RA / 5) * 5, 15, 75)); kc.set(D.clamp(Math.round(Math.hypot(dx, dy) / G.E * 20) / 20, 0.3, 1)); Kx = null; pre.set(""); } if (type === "up") tient = false; });
    /* sommets : x vers la droite, y vers le haut, z = profondeur (0 devant, 1 derrière) ; l'écran est le plan a = 0 */
    var SO = [[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]], AR = [[0,1,"d"],[1,2,"d"],[2,3,"d"],[3,0,"d"],[4,5,"f"],[5,6,"f"],[6,7,"f"],[7,4,"f"],[0,4,"p"],[1,5,"p"],[2,6,"p"],[3,7,"p"]], NM = ["A", "B", "C", "D", "A′", "B′", "C′", "D′"];
    function esp(s){ return [g0 + 1 - s[2], B0 + 1 - s[0], Z0 + s[1]]; }
    function omb(p){ var a = v.al * RA; return [0.004, p[1] + p[0] * v.k * Math.cos(a), p[2] - p[0] * v.k * Math.sin(a)]; }
    function part(ctx, o, f){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); f(); ctx.restore(); } }
    /* titre : sans sous-titre, écrit en grand, sur deux lignes s'il le faut (ou {l:[ligne 1, ligne 2]}) ; occupe y de 0 à 74 */
    function bandeau(ctx, W, big, small, al){ var n = D.dk(ctx), s = W < 420 ? 25 : 29, m = W - 32, L, i, a, b, w, best = 1e9, N; if (small && small.length){ Q.head(ctx, W, big, small, al); return; }
      if (big.l) L = big.l; else if (typeof big === "string" && D.tw(ctx, big, s, 900) > m){ N = big.replace(/ ([?:])/g, "\u00a0$1").split(" "); i = big.indexOf(" : ") + 2; if (i < 2) i = big.indexOf(", ") + 1; if (i > 1 && D.tw(ctx, big.slice(i + 1), s, 900) <= m) L = [big.slice(0, i), big.slice(i + 1)]; else for (i = 1; i < N.length; i++){ a = N.slice(0, i).join(" "); b = N.slice(i).join(" "); w = Math.max(D.tw(ctx, a, s, 900), D.tw(ctx, b, s, 900)); if (w < best){ best = w; L = [a, b]; } } } else L = [big];
      L = L.map(function(z){ return typeof z === "string" ? [[z]] : z; }); while (s > 15 && L.some(function(z){ return D.segW(ctx, z, s, 900) > m; })) s -= 0.5; D.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; L.forEach(function(z, j){ D.seg(ctx, z.map(function(p){ return [p[0], n ? (p[1] ? D.nt(ctx, p[1]) : "#ffffff") : p[1] || "#10305c"]; }), W / 2, L.length > 1 ? 27 + j * 32 : 40, s, "center", 900); }); ctx.restore(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), yc = G.yc = 470, cm = function(z){ return D.nz(z, 2) + " cm"; };
      if (!on) v = {al:+al.value, k:Kx || +kc.value}; var a = v.al * RA, K = v.k; /* le cube est loin de l'écran, pour que l'ombre et lui ne se croisent pas ; il s'en approche ou monte si l'ombre allait sortir : la forme de l'ombre n'en dépend pas */ g0 = D.clamp(Math.min(0.88 / (K * Math.sin(a)), 1.0 / (K * Math.cos(a))) - 1, 0.04, 1.05); Z0 = Math.max(0.95, (g0 + 1) * K * Math.sin(a) + 0.06); CM = Math.max(1.75, Z0 + 1 - g0 * K * Math.sin(a) + 0.1); var EX = [[0, 0, CM], [0, BM, CM], [0, BM, 0], [AM, 0, 0], [AM, BM, -0.24], [0, 0, 0], [g0, B0, Z0 + 1.06]]; var pf = 4 * K, dg = 4 * Math.hypot(K * Math.cos(a), 1 + K * Math.sin(a)), ap = D.sg(pf, 2) === " = " ? "" : "≈ ", ad = D.nz(v.al, 0) + "°";
      Q.fond(ctx, c.W, c.H); if (on) bandeau(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else Q.head(ctx, W, [["Profondeur : "], [cm(4) + " → " + ap + cm(pf), OT]], ["angle droit dessiné à " + ad + ", face avant en vraie grandeur", "angle droit dessiné à " + ad]);
      /* couleur = ce dont parle le titre : bleu la face avant, orange l'arête de profondeur ; le reste est gris */ var cF = on ? Math.max(D.u(t, 7.4, 7.7) * (1 - D.u(t, 11.4, 11.7)), D.u(t, 19.2, 19.5)) : 1, cP = on ? D.u(t, 11.4, 11.7) * (1 - D.u(t, 19.2, 19.5)) : 1, gC = dk ? "#8a9bb3" : "#66758b", gO = "#8591a1", bat = 0.5 + 0.5 * Math.sin(T0 * 5);
      /* vue de départ un peu de côté (le cube ne se réduit pas à un hexagone) ; la maquette remplit toujours le cadre */
      var ob = {a:Math.min(0.72, orb.a + 0.19), e:orb.e - 0.05}, Y1 = Q.vue(1, 0, 0, dk, ob), bb = [9, -9, 9, -9]; EX.forEach(function(p){ var q = Y1.I(p[0], p[1], p[2]); bb = [Math.min(bb[0], q[0]), Math.max(bb[1], q[0]), Math.min(bb[2], q[1]), Math.max(bb[3], q[1])]; });
      var SS = Math.min((W - 18) / (bb[1] - bb[0]), (yc - 93) / (bb[3] - bb[2])), Y = Q.vue(SS, W / 2 - SS * (bb[0] + bb[1]) / 2, 85 - SS * bb[2], dk, ob), P3 = SO.map(esp), O3 = P3.map(omb), e3 = function(p){ return Y.I(p[0], p[1], p[2]); };
      var col = {d:D.mix(gC, BL, cF), p:D.mix(gC, OR, cP), f:gC};
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "m" + Y.S.toFixed(2) + Y.CX.toFixed(1) + CM.toFixed(3) + Z0.toFixed(3), function(x){ Y.socle(x, 0, AM, 0, BM, {sol:"carrelage", pas:0.25, ep:0.16}); Y.boite(x, -0.07, -0.03, 0, 0.07, BM + 0.06, CM + 0.03, dk ? ["#5d7aa3", "#3a5580", "#2c4468"] : ["#ffffff", "#c9d8e8", "#b7cade"]); Y.poly(x, [[0, 0, 0.05], [0, BM, 0.05], [0, BM, CM], [0, 0, CM]], dk ? "#dfe7f2" : "#fbfcfe");
          for (var i = 0; i <= 9; i++){ var b = B0 + i * 0.25, z = Z0 + (i - 4) * 0.25; [[[0, b, 0.05], [0, b, CM]], [[0, 0, z], [0, BM, z]]].forEach(function(s){ if (s[0][1] > BM || s[0][2] === z && (z > CM || z < 0.06)) return; D.line(x, s.map(e3), dk ? "#b9c8dc" : "#d5e0ec", 1); }); } });
        /* ombre sur l'écran */
        function tr(i, j, c0, w, al){ ctx.save(); ctx.globalAlpha *= al; D.line(ctx, [e3(O3[i]), e3(O3[j])], c0, w); ctx.restore(); }
        var ws = Math.max(2.2, Y.S * 0.042); /* ombre grise et plate ; seule la face avant, ou l'arête [AA′], prend sa couleur */ Y.poly(ctx, [3, 2, 6, 7].map(function(i){ return O3[i]; }), gO, 0.16); Y.poly(ctx, [1, 2, 6, 5].map(function(i){ return O3[i]; }), gO, 0.16); Y.poly(ctx, [0, 1, 2, 3].map(function(i){ return O3[i]; }), D.mix(gO, BL, cF), 0.22 + (on && t >= 7.4 && t < 11.4 ? 0.12 * bat : 0)); AR.forEach(function(e){ tr(e[0], e[1], gO, ws * 0.85, 1); }); if (cF > 0.01) AR.forEach(function(e){ if (e[2] === "d") tr(e[0], e[1], D.shade(BL, -0.1), ws * 1.1, cF); }); if (cP > 0.01) tr(0, 4, D.shade(OR, -0.08), ws * 1.35, cP);
        /* angle dessiné, sur l'écran */
        if (!on || t >= 15.4 && t < 19.2){ var Pm = [], i, A = O3[0]; for (i = 0; i <= 14; i++){ var z = a * i / 14; Pm.push(e3([0.006, A[1] - 0.24 * Math.cos(z), A[2] + 0.24 * Math.sin(z)])); } D.line(ctx, Pm, OT, 2.6); }
        /* pied transparent */
        Y.ombre(ctx, g0 + 0.5, B0 + 0.5, 0.30, 0.13); Y.cyl(ctx, g0 + 0.5, B0 + 0.5, 0, 0.17, 0.035, dk ? "#5b6f8c" : "#a9b8c9"); ctx.save(); ctx.globalAlpha *= 0.6; Y.tige(ctx, [g0 + 0.5, B0 + 0.5, 0.03], [g0 + 0.5, B0 + 0.5, Z0], 0.045, dk ? "#6f8fb8" : "#c5d6e8"); ctx.restore(); Y.poly(ctx, [[g0, B0, Z0], [g0 + 1, B0, Z0], [g0 + 1, B0 + 1, Z0], [g0, B0 + 1, Z0]], dk ? "#7fa3d4" : "#dcebfa", 0.45);
        /* rayons parallèles */
        function rayon(i, al){ var p = P3[i], o = O3[i], u = i === 6 || mob ? 0.3 : 0.55, d = [p[0] + u, p[1] - u * K * Math.cos(a), p[2] + u * K * Math.sin(a)], A = e3(d), B = e3(o), L = Math.hypot(B[0] - A[0], B[1] - A[1]); ctx.save(); ctx.globalAlpha *= al; D.line(ctx, [A, B], dk ? "#ffd75e" : "#e0a100", 2); for (var j = 0; j < 3; j++){ var s = (T0 * 0.30 + j / 3) % 1; if (s > 0.97) continue; var X = D.lerp(A[0], B[0], s), y = D.lerp(A[1], B[1], s), n = Math.atan2(B[1] - A[1], B[0] - A[0]); ctx.fillStyle = dk ? "#ffe9a8" : "#c98500"; ctx.beginPath(); ctx.moveTo(X + 6 * Math.cos(n), y + 6 * Math.sin(n)); ctx.lineTo(X - 4 * Math.cos(n) - 4 * Math.sin(n), y - 4 * Math.sin(n) + 4 * Math.cos(n)); ctx.lineTo(X - 4 * Math.cos(n) + 4 * Math.sin(n), y - 4 * Math.sin(n) - 4 * Math.cos(n)); ctx.closePath(); ctx.fill(); } ctx.restore(); }
        var aR = on && t >= 7.4 ? 0.5 : 1; rayon(4, aR); rayon(6, aR * 0.8);
        /* cube en tiges, avec des boules aux sommets */
        var L = AR.map(function(e){ var p = P3[e[0]], q = P3[e[1]], w = 0.05 + (on && (e[2] === "d" && t >= 7.4 && t < 11.4 || e[2] === "p" && t >= 11.4 && t < 15.4) ? 0.018 * bat : 0); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + (p[2] + q[2]) * 1e-3, function(){ Y.tige(ctx, p, q, w, col[e[2]]); }]; }); P3.forEach(function(p, i){ L.push([p[0] + 0.02, p[1] + 0.02, function(){ Y.bille(ctx, p[0], p[1], p[2], 0.045, dk ? "#8a9bb3" : "#4c5f78"); }]); }); L.push([g0 + 0.99, B0 + 0.5, function(){ Y.poly(ctx, [0, 1, 2, 3].map(function(i){ return P3[i]; }), D.mix(gC, BL, Math.max(cF, 0.35)), 0.13 + 0.07 * cF); }]); Y.trie(ctx, L);
        /* angle droit du vrai cube en A */
        if (!on || t >= 15.4 && t < 19.2){ var s = 0.16, A0 = P3[0]; D.line(ctx, [e3([A0[0] - s, A0[1], A0[2]]), e3([A0[0] - s, A0[1] - s, A0[2]]), e3([A0[0], A0[1] - s, A0[2]])], dk ? "#ffffff" : "#13233a", 2.4); }
        rayon(0, aR); rayon(2, aR * 0.8); });
      var qa = e3(P3[0]), cA = e3(P3[2]), m = e3([P3[2][0], P3[2][1], P3[2][2]]);
      var qb = e3(P3[1]); Q.tag(ctx, D.clamp(qb[0] - 4, 60, W - 56), Math.max(qa[1], qb[1]) + 30, [["arête : 4 cm", null, 14]], qa[0] + (qb[0] - qa[0]) * 0.72, qa[1] + (qb[1] - qa[1]) * 0.72 + 3, W);
      if (!SFA.studio && (!on || touche)) orb.conseil(ctx, W - 88, yc - 16, T0);
      /* ---- carte : l'écran vu de face ---- */
      var x0 = 12, w0 = W - 24, hc = H - yc - 10; Q.carte(ctx, x0, yc, w0, hc); var E = G.E = 62, ox = G.ox = x0 + (mob ? 24 : 46), oy = G.oy = yc + hc - 15, f2 = function(s){ return [ox + E * (s[0] + K * s[2] * Math.cos(a)), oy - E * (s[1] + K * s[2] * Math.sin(a))]; }, F = SO.map(f2), xg = ox + E * 2.03;
      D.raw(ctx, function(){ var gl = dk ? "rgba(140,170,215,.20)" : "#e1e9f2"; for (var i = -1; i <= 8; i++){ D.line(ctx, [[ox + i * E / 4, F[7][1] > yc + 30 ? yc + 28 : yc + 7], [ox + i * E / 4, yc + hc - 6]], gl, 1); } for (i = 0; i <= (F[7][1] > yc + 30 ? 6 : 7); i++) D.line(ctx, [[ox - E / 4, oy - i * E / 4], [ox + 2 * E, oy - i * E / 4]], gl, 1); ctx.save(); ctx.globalAlpha *= 0.16; ctx.fillStyle = !on || t >= 7.4 ? BL : GR; ctx.fillRect(ox, oy - E, E, E); ctx.restore(); });
      AR.forEach(function(e){ if (e[2] === "f"){ var ca = e[0] === 4 || e[1] === 4; D.line(ctx, [F[e[0]], F[e[1]]], GR, ca ? 1.4 : 2, ca ? [4, 4] : null); } }); AR.forEach(function(e){ if (e[2] === "p"){ var ca = e[0] === 0; D.line(ctx, [F[e[0]], F[e[1]]], !on || t >= 11.4 ? OR : GR, ca ? 2.6 : 2.6, ca ? [5, 3.5] : null); } }); AR.forEach(function(e){ if (e[2] === "d") D.line(ctx, [F[e[0]], F[e[1]]], !on || t >= 7.4 ? BL : GR, 2.8); });
      var cA2 = !on || t >= 11.4 ? OT : GR; if (!on || t >= 15.4){ ctx.save(); ctx.strokeStyle = OT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ox, oy, 19, -a, 0); ctx.stroke(); ctx.restore(); }
      if (F[7][1] > yc + 30) D.T(ctx, "l'écran vu de face", ox - 8, yc + 16, {s:13, w:700, c:D.MUT, a:"left"});
      var M1 = [(F[0][0] + F[4][0]) / 2, (F[0][1] + F[4][1]) / 2]; if (!on){ D.disc(ctx, M1[0], M1[1], 3.6, OT); if (K >= 0.6) D.T(ctx, "M", M1[0] - 4, M1[1] - 11, {s:13, w:800, c:OT, a:"right"}); }
      D.T(ctx, "A", ox - 11, oy + 2, {s:15, w:800}); D.T(ctx, "B", F[1][0] + 10, oy + 3, {s:15, w:800}); D.dot(ctx, F[4][0], F[4][1], cA2, on ? 4.5 : 7); if (!on) D.appel(ctx, F[4][0], F[4][1], 9, OT, T0); D.T(ctx, "A′", F[4][0] - 13, F[4][1] - 10, {s:15, w:800, c:cA2, halo:true});
      var xt = xg + (mob ? 6 : 34), LI = [["face avant", "4 cm → 4 cm", BL, 7.4], ["profondeur", "4 cm → " + ap + cm(pf), OT, 11.4], ["angle BAA′", "90° → " + ad, OT, 15.4]]; LI.forEach(function(l, i){ var y = yc + 19 + i * 42, kn = !on || t >= l[3], mx = x0 + w0 - 8 - xt; D.fit(ctx, mob ? l[0] : l[0] + (i < 2 ? " (en vrai → dessinée)" : " (en vrai → dessiné)"), xt, y, mx, {s:14, w:700, c:D.MUT, a:"left"}); D.fit(ctx, kn ? l[1] : l[1].split(" → ")[0] + " → ?", xt, y + 18, mx, {s:mob ? 17 : 19, w:900, c:kn ? l[2] : D.MUT, a:"left"}); });
      G.h = [F[4][0], F[4][1]]; V.end();
      /* cases et note */
      var q = function(s, x){ return !on || t >= s ? x : "?"; }; ro.set(0, "90° → " + q(15.4, ad)); ro.set(1, "4 cm → " + q(11.4, ap + cm(pf))); ro.set(2, D.fx(4 * Math.SQRT2, 2) + " cm → " + q(15.4, D.fx(dg, 2) + " cm")); ro.set(3, q(11.4, "toujours au milieu"));
      nt(on ? (t < 7.4 ? "Tous les rayons ont la même direction : c'est une projection parallèle sur l'écran." : "En bleu, la face avant, parallèle à l'écran ; en orange, les fuyantes, c'est-à-dire les arêtes de profondeur.") : "M, milieu de [AA′], est dessiné au milieu de [AA′] : les milieux sont conservés. Mais AA′ (4 cm en vrai) est dessinée " + ap + cm(pf) + ", et l'angle BAA′ (90° en vrai) est dessiné à " + ad + "."); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c09-cavaliere> */

/* 4. Droites gauches */
/* <v8 m5-c09-gauches> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une route au sol et un pont ; vues du ciel elles se croisent, mais elles n'ont pas de point commun ; on pose le pont au sol (sécantes), on le relève (gauches), on l'aligne (parallèles) */
var Q = D.Q, H = 620, PI = Math.PI, RA = PI / 180, OR = "#d9650f", OT = "#b85200", BL = "#1f66b5", VE = "#0f7a5c", CR = "#c8372d", U = 0.60, a0 = -1.25, a1 = 1.25, b0 = -0.72, b1 = 1.34, LR = 0.12;
SFA.sim({
  id:"m5-c09-gauches", ch:"c09", tag:"Pour aller plus loin",
  titre:"De sécantes à gauches à parallèles",
  resume:"Une route au sol, un pont à la hauteur h : à quel moment passe-t-on de sécantes à gauches ?",
  but:"d₁ (orange) est une route au sol. d₂ (bleue) est à la hauteur h et tourne d'un angle φ. Attrape la poignée du milieu du pont pour changer h, celle du bout pour changer φ, et glisse ailleurs pour tourner la maquette. Trouve les valeurs de h et de φ qui rendent les droites sécantes, gauches, puis parallèles.",
  aRetenir:"Si h = 0, d₂ est dans le plan du sol, comme d₁ : sécantes (φ ≠ 0) ou parallèles (φ = 0). Si h ≠ 0 et φ ≠ 0, aucun plan ne contient les deux droites : elles sont non coplanaires (gauches), à distance h l'une de l'autre. Si h ≠ 0 et φ = 0, elles sont parallèles, dans deux plans horizontaux différents, mais un plan oblique les contient toutes les deux.",
  piege:"Gauches ne veut pas dire « loin » : pour h très petit mais non nul, les droites restent gauches. Et il suffit que h = 0 pour les rendre coplanaires.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.5, T0 = 0, G = {}, mem = {}, tient = null, orb = Q.orbite(c), v = {h:1, f:45, e:0.72, r:0}, vis = {h:1, f:45, e:0, r:0};
    function libre(){ stop(); pre.set(""); }
    var hs = k.slider("Hauteur h de d₂", 0, 2, 0.25, 1, "", libre), ph = k.slider("Angle φ de d₂", 0, 90, 15, 45, "°", libre);
    var pre = k.seg("Cas types", [["s", "Sécantes"], ["g", "Gauches"], ["p", "Parallèles"]], "g", function(z){ stop(); var q = {s:[0, 45], g:[1, 45], p:[1, 0]}[z]; hs.set(q[0]); ph.set(q[1]); pre.set(z); });
    var ciel = k.toggle("Regarder du ciel", false, stop), demo = D.demo(k, function(){ orb.remet(); ph.set(45); if (ciel.value) ciel.set(false); demo.on = true; drive(0); }), ro = k.readouts(["Position relative", "Point commun", "Plan commun", "Distance entre les droites"]), nt = D.note(k);
    function stop(){ if (demo.on) vis = {h:v.h, f:v.f, e:v.e}; demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ; e = hauteur de la caméra (0,72 : presque à la verticale) ---- */
    function drive(t){ v = {h:va(t, [[11.3, 1], [13.6, 0], [18.2, 0], [20.2, 1]]), f:45, e:va(t, [[3.5, 0.72], [6.5, -0.10], [11.2, -0.06], [13.6, 0.06], [18.2, 0.06], [20.4, -0.10], [24.8, -0.10], [26.4, 0.72]])}; hs.set(Math.round(v.h * 4) / 4); ph.set(45); pre.set(v.h > 0.99 ? "g" : v.h < 0.01 ? "s" : ""); }
    var TI = [[0, "Ces deux routes se rencontrent-elles ?"],
      [3.4, "On descend pour mieux voir"],
      [6.6, [["Non : "], ["la bleue est un pont", BL]], ["droites gauches : aucun plan ne les contient toutes les deux", "gauches : aucun plan ne les contient"]],
      [11.2, "On pose le pont au sol"],
      [13.7, [["Au sol : "], ["elles se coupent", CR]], ["droites sécantes, toutes les deux dans le plan du sol", "sécantes, dans le plan du sol"]],
      [18.1, "On relève le pont"],
      [20.3, [["Pont : non. "], ["Carrefour : oui.", CR]], ["gauches si h ≠ 0, sécantes si h = 0"]]];
    c.pointer(function(type, q){ var p = V.pt(q), z = null; if (!demo.on) (G.po || []).forEach(function(o){ if (Math.hypot(p.x - o[1], p.y - o[2]) < 26) z = o[0]; }); if (orb.geste(type, p, z || tient || p.y > G.yc)) return; if (type === "move"){ c.cv.style.cursor = z ? "grab" : p.y < G.yc ? "move" : "default"; return; }
      if (type === "down" && z){ tient = {q:z, y:p.y, h:+hs.value}; } if (type === "drag" && tient){ pre.set(""); if (tient.q === "h") hs.set(D.clamp(Math.round((tient.h + (tient.y - p.y) / (G.Y.vz * U)) * 4) / 4, 0, 2)); else { var w = G.Y.inv(p.x, p.y, +hs.value * U), g = Math.atan2(w[1] - U, w[0]) / RA; if (G.bout < 0) g += g < 0 ? 180 : -180; ph.set(D.clamp(Math.round(g / 15) * 15, 0, 90)); } } if (type === "up") tient = null; });
    function part(ctx, o, f){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); f(); ctx.restore(); } }
    /* d₂ coupée aux bords de la maquette : deux paramètres le long de sa direction */
    function borne(f){ var ca = Math.cos(f), sa = Math.sin(f), lo = -9, hi = 9; [[0, ca, a0, a1], [U, sa, b0, b1]].forEach(function(z){ if (Math.abs(z[1]) < 1e-9) return; var p = (z[2] - z[0]) / z[1], q = (z[3] - z[0]) / z[1]; lo = Math.max(lo, Math.min(p, q)); hi = Math.min(hi, Math.max(p, q)); }); return [lo, hi]; }
    /* voiture : solides convexes, faces cachées enlevées, quel que soit le cap et la vue ; (pa, pb, pc) = position, g = cap */
    function voiture(x, Y, pa, pb, pc, g, col){ var K = 0.80, cg = Math.cos(g) * K, sg = Math.sin(g) * K, n = Y.n, se = Y.ry / Y.rx, ce = Y.vz / Y.rx, vw = [ce * Y.prof(1, 0) / Y.rx, ce * Y.prof(0, 1) / Y.rx, se]; if (n) col = D.shade(col, -0.12);
      function P(p){ return [pa + p[0] * cg - p[1] * sg, pb + p[0] * sg + p[1] * cg, pc + p[2] * K]; } function nor(p, q, t){ var u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], w = [t[0] - p[0], t[1] - p[1], t[2] - p[2]], z = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(z[0], z[1], z[2]) || 1; return [z[0] / l, z[1] / l, z[2] / l]; }
      function face(L, cl, ct, dec){ var W = L.map(P), N = nor(W[0], W[1], W[2]), m0 = [0, 0, 0], o; W.forEach(function(p){ m0[0] += p[0] / L.length; m0[1] += p[1] / L.length; m0[2] += p[2] / L.length; }); o = N[0] * (m0[0] - ct[0]) + N[1] * (m0[1] - ct[1]) + N[2] * (m0[2] - ct[2]); if (o < 0) N = [-N[0], -N[1], -N[2]]; if (N[0] * vw[0] + N[1] * vw[1] + N[2] * vw[2] <= 0.01) return false; Y.poly(x, W, D.shade(cl, 0.20 * Math.max(0, N[2]) - 0.05 * Math.max(0, N[1]) - 0.27 * Math.max(0, N[0]) + (dec || 0))); return true; }
      function solide(b, z0, h, z1, cl, vitre){ var B = [[b[0], -b[2], z0], [b[1], -b[2], z0], [b[1], b[2], z0], [b[0], b[2], z0]], T = [[h[0], -h[2], z1], [h[1], -h[2], z1], [h[1], h[2], z1], [h[0], h[2], z1]], ct = P([(b[0] + b[1]) / 2, 0, (z0 + z1) / 2]), i; for (i = 0; i < 4; i++){ var j = (i + 1) % 4, F = [B[i], B[j], T[j], T[i]]; if (face(F, cl, ct) && vitre){ var I4 = function(u, w){ return [0, 1, 2].map(function(q){ return D.lerp(D.lerp(F[0][q], F[1][q], u), D.lerp(F[3][q], F[2][q], u), w); }); }; (i % 2 ? [[0.1, 0.9]] : [[0.1, 0.47], [0.54, 0.9]]).forEach(function(z){ face([I4(z[0], 0.12), I4(z[1], 0.12), I4(z[1], 0.84), I4(z[0], 0.84)], vitre, ct); }); } } face(T, cl, ct); }
      function roue(px, sd){ var w = [], i; for (i = 0; i < 14; i++){ var t = i / 14 * 6.2832; w.push(P([px + 0.036 * Math.cos(t), sd * 0.073, 0.036 + 0.036 * Math.sin(t)])); } Y.poly(x, w, n ? "#0b1220" : "#1c2532"); }
      Y.poly(x, [[-0.17, -0.085, 0.002], [0.19, -0.085, 0.002], [0.19, 0.10, 0.002], [-0.17, 0.10, 0.002]].map(P), n ? "#000814" : "#1d2530", 0.35); var lat = P([0, 1, 0]), ld = (lat[0] - pa) * vw[0] + (lat[1] - pb) * vw[1] > 0 ? 1 : -1; roue(-0.10, -ld); roue(0.10, -ld);
      solide([-0.165, 0.165, 0.072], 0.028, [-0.16, 0.155, 0.069], 0.092, col); solide([-0.115, 0.075, 0.064], 0.092, [-0.085, 0.022, 0.052], 0.150, col, n ? "#7fa9d6" : "#bfe1f7"); roue(-0.10, ld); roue(0.10, ld); }
    /* ruban de route : de s0 à s1 le long d'une droite (pa, pb) + s(ca, sa), demi-largeur w, à la hauteur z */
    function ruban(x, Y, o, s0, s1, w, z, col, al){ var n = [-o.sa * w, o.ca * w], p = function(s, k){ return [o.pa + s * o.ca + k * n[0], o.pb + s * o.sa + k * n[1], z]; }; Y.poly(x, [p(s0, -1), p(s1, -1), p(s1, 1), p(s0, 1)], col, al); }
    function route(x, Y, o, s0, s1, z, lc){ var n = Y.n; ruban(x, Y, o, s0, s1, LR, z, n ? "#c3cfdf" : "#f1f4f8"); ruban(x, Y, o, s0, s1, LR * 0.88, z + 0.001, n ? "#34435a" : "#68748a"); var A = Y.I(o.pa + s0 * o.ca, o.pb + s0 * o.sa, z + 0.002), B = Y.I(o.pa + s1 * o.ca, o.pb + s1 * o.sa, z + 0.002); D.line(x, [A, B], lc, Math.max(3, Y.S * 0.042)); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), yc = G.yc = 474, h = D.titre(t, TI), E = on ? v : vis, hh = E.h * U, f = E.f * RA, hn = +hs.value, fn = +ph.value, ca = Math.cos(f), sa = Math.sin(f), br = borne(f), d2 = {pa:0, pb:U, ca:ca, sa:sa}, d1 = {pa:0, pb:0, ca:1, sa:0}, sol = hh < 0.012, para = fn === 0, rel = para ? "p" : hn === 0 ? "s" : "g", x0 = sa > 0.05 ? -U * ca / sa : -99, dans = x0 > a0 + 0.05 && x0 < a1 - 0.05, dist = para ? Math.sqrt(1 + hn * hn) : hn;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], 0.3 + 0.7 * D.u(t, h[0], h[0] + 0.25)); else Q.head(ctx, W, rel === "g" ? [["Droites gauches", BL], [" : aucun plan commun"]] : rel === "s" ? [["Droites sécantes", CR], [" : un point commun"]] : [["Droites parallèles", VE], [" : même direction"]], rel === "g" ? ["non coplanaires, à la distance h = " + D.nz(hn, 2)] : rel === "s" ? ["h = 0 : les deux droites sont dans le plan du sol"] : hn === 0 ? ["toutes les deux dans le plan du sol, à la distance 1"] : ["un plan oblique les contient, distance " + D.sg(dist, 2).trim().replace("=", "").trim() + " " + D.nz(dist, 2)]);
      /* ---- vue : la maquette remplit toujours le cadre ---- */
      var zt = Math.max(0.55, hh + 0.10), ob = {a:D.clamp(orb.a - 0.52, -0.72, 0.74), e:D.clamp(orb.e + E.e, -0.42, 0.90)}, Y1 = Q.vue(1, 0, 0, dk, ob), bb = [9, -9, 9, -9]; [[a0, b0, -0.2], [a1, b0, -0.2], [a1, b1, -0.2], [a0, b1, -0.2], [a0, b0, 0.3], [0, U, zt], [br[0] * ca, U + br[0] * sa, zt], [br[1] * ca, U + br[1] * sa, zt]].forEach(function(p){ var q = Y1.I(p[0], p[1], p[2]); bb = [Math.min(bb[0], q[0]), Math.max(bb[1], q[0]), Math.min(bb[2], q[1]), Math.max(bb[3], q[1])]; });
      var SS = Math.min((W - 18) / (bb[1] - bb[0]), (yc - 94) / (bb[3] - bb[2]), 168), Y = G.Y = Q.vue(SS, W / 2 - SS * (bb[0] + bb[1]) / 2, (80 + yc - 8) / 2 - SS * (bb[2] + bb[3]) / 2, dk, ob), I3 = function(a, b, z){ return Y.I(a, b, z); };
      var cO = dk ? "#ff9d54" : "#ee7a1e", cB = dk ? "#6fabff" : "#2b7de0";
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "g" + Y.S.toFixed(2) + Y.CY.toFixed(1), function(x){ Y.socle(x, a0, a1, b0, b1, {sol:"herbe", ep:0.15, pas:0.206}); });
        if (sol && !(on && t > 13 && t < 13.7)) Y.poly(ctx, [[a0, b0, 0.001], [a1, b0, 0.001], [a1, b1, 0.001], [a0, b1, 0.001]], VE, rel === "s" ? 0.16 : 0.10);
        route(ctx, Y, d1, a0, a1, 0.002, cO); if (sol) route(ctx, Y, d2, br[0], br[1], 0.004, cB); if (sol && sa > 0.05) ruban(ctx, Y, d1, x0 - LR * 0.86 / Math.max(0.4, sa), x0 + LR * 0.86 / Math.max(0.4, sa), LR * 0.86, 0.006, dk ? "#34435a" : "#68748a");
        if (sol && sa > 0.05){ [[d1, a0, a1, cO], [d2, br[0], br[1], cB]].forEach(function(o){ D.line(ctx, [I3(o[0].pa + o[1] * o[0].ca, o[0].pb + o[1] * o[0].sa, 0.007), I3(o[0].pa + o[2] * o[0].ca, o[0].pb + o[2] * o[0].sa, 0.007)], o[3], Math.max(3, Y.S * 0.042)); }); }
        /* ombre du pont sur le sol */ if (!sol) ruban(ctx, Y, d2, br[0], br[1], LR * (1.05 + hh * 0.25), 0.005, dk ? "#000814" : "#14301c", 0.20 / (1 + hh * 0.5));
        /* voitures : au carrefour, elles passent l'une après l'autre ; sur le pont, l'une au-dessus de l'autre */
        var c1 = dans ? (x0 - a0) / (a1 - a0) : 0.5, s0 = Math.hypot(x0, U) * (x0 < 0 ? -1 : 1), c2 = dans ? D.clamp((s0 - br[0]) / (br[1] - br[0]), 0, 1) : 0.5, off = 0.5 * (1 - D.clamp(E.h / 0.5, 0, 1)), q1 = ((T0 / 6 + 0.25) % 1 + 1) % 1, q2 = ((T0 / 6 + 0.25 - c1 + c2 + off) % 1 + 1) % 1, fo = function(q){ return D.clamp(Math.min(q, 1 - q) * 16 - 0.6, 0, 1); }, p1 = D.lerp(a0, a1, q1), s2 = D.lerp(br[0], br[1], q2), pc2 = [s2 * ca, U + s2 * sa];
        function auto1(){ part(ctx, fo(q1), function(){ voiture(ctx, Y, p1, 0, 0.008, 0, "#e8792a"); }); } function auto2(z){ part(ctx, fo(q2), function(){ voiture(ctx, Y, pc2[0], pc2[1], z, f, "#2f78d6"); }); }
        var L = [[p1, 0.02, auto1], [-0.86, 1.10, function(){ Y.maison(ctx, -1.06, 0.98, 0.30, 0.24, 0.20, "#f2e3cc", {toit:"pente", ne:1, nf:2}); }], [-0.52, 1.18, function(){ Y.arbre(ctx, -0.52, 1.18, 0.34, T0); }], [1.06, -0.48, function(){ Y.arbre(ctx, 1.06, -0.48, 0.36, T0 + 2); }], [0.74, -0.56, function(){ Y.arbre(ctx, 0.74, -0.56, 0.27, T0 + 4); }]];
        if (sol) L.push([pc2[0], pc2[1], function(){ auto2(0.010); }]); else for (var i = 0; i < 5; i++){ var sp = D.lerp(br[0] + 0.10, br[1] - 0.10, i / 4), pa = sp * ca, pb = U + sp * sa; if (Math.abs(pb) < LR + 0.07) continue; (function(pa, pb){ L.push([pa, pb, function(){ Y.cyl(ctx, pa, pb, 0, 0.036, Math.max(0.005, hh - 0.035), dk ? "#8ea0ba" : "#d3dae3"); }]); })(pa, pb); }
        Y.trie(ctx, L);
        /* tablier du pont */
        if (!sol){ var nx = -sa, ny = ca, w = LR * 1.06, ep = Math.min(0.035, hh * 0.8), cd = dk ? "#71829d" : "#e4e9ef", bo = function(s, k, z){ return [s * ca + k * nx * w, U + s * sa + k * ny * w, z]; }, fc = function(s, k, s3, k3, no, cl){ if (Y.prof(no[0], no[1]) > 0) Y.poly(ctx, [bo(s, k, hh - ep), bo(s3, k3, hh - ep), bo(s3, k3, hh), bo(s, k, hh)], cl); };
          fc(br[0], 1, br[1], 1, [nx, ny], D.shade(cd, -0.16)); fc(br[0], -1, br[1], -1, [-nx, -ny], D.shade(cd, -0.16)); fc(br[1], -1, br[1], 1, [ca, sa], D.shade(cd, -0.30)); fc(br[0], -1, br[0], 1, [-ca, -sa], D.shade(cd, -0.30)); ruban(ctx, Y, d2, br[0], br[1], w, hh, cd); route(ctx, Y, d2, br[0], br[1], hh + 0.001, cB);
          var gc = function(k){ var A = bo(br[0], k, hh + 0.055), B = bo(br[1], k, hh + 0.055), cg = dk ? "#b9c8dc" : "#8795a7"; D.line(ctx, [I3(A[0], A[1], A[2]), I3(B[0], B[1], B[2])], cg, 1.8); for (var i = 0; i <= 12; i++){ var s = D.lerp(br[0], br[1], i / 12), p = bo(s, k, hh), q = bo(s, k, hh + 0.055); D.line(ctx, [I3(p[0], p[1], p[2]), I3(q[0], q[1], q[2])], cg, 1.2); } }, av = Y.prof(nx, ny) > 0 ? 1 : -1; gc(-av); auto2(hh + 0.003); gc(av); }
        /* plan commun des parallèles, plus petit écart */
        var mo = on ? D.u(t, 6.6, 7.2) * (1 - D.u(t, 11.1, 11.4)) + D.u(t, 20.3, 20.8) * (1 - D.u(t, 24.6, 25)) : 1, cv = dk ? "#4fd0a2" : VE;
        if (!on && para && Math.abs(E.f) < 0.5) { Y.poly(ctx, [[a0, 0, 0.01], [a1, 0, 0.01], [a1, U, hh + 0.01], [a0, U, hh + 0.01]], VE, 0.26); D.line(ctx, [I3(0, 0, 0.01), I3(0, U, hh + 0.01)], cv, 4); }
        if (!sol && !(para && !on) && dans) part(ctx, mo, function(){ var A = I3(x0, 0, 0.01), B = I3(x0, 0, hh); D.line(ctx, [A, B], dk ? "#16243a" : "#ffffff", 7); D.line(ctx, [A, B], cv, 4); [A, B].forEach(function(p){ D.disc(ctx, p[0], p[1], 6.5, "#ffffff"); D.disc(ctx, p[0], p[1], 4.6, cv); }); });
        if (sol && sa > 0.05 && dans && (!on || t >= 13.7)){ var J = I3(x0, 0, 0.01); D.disc(ctx, J[0], J[1], 9, "#ffffff"); D.disc(ctx, J[0], J[1], 6.2, dk ? "#ff8a80" : CR); D.appel(ctx, J[0], J[1], 10, CR, T0); }
      });
      /* étiquettes */
      var e1 = Y.prof(1, 0) > 0 ? a1 : a0, P1 = I3(a1 - 0.16, 0, 0.01), s2b = br[0] + 0.12, P2 = I3(s2b * ca, U + s2b * sa, hh + 0.01); var rc = I3((br[1] - 0.10) * ca, U + (br[1] - 0.10) * sa, hh); Q.tag(ctx, D.clamp(P1[0] + 2, 30, W - 30), !on && Math.hypot(rc[0] - P1[0], rc[1] - P1[1] - 32) < 30 ? P1[1] - 32 : Math.min(P1[1] + 32, yc - 18), [["d₁", OT, 16]], P1[0], P1[1], W); if (P2[1] - 34 < 96){ /* bout du pont trop haut : étiquette à côté */ Q.tag(ctx, P2[0] + (P2[0] < W / 2 ? 48 : -48), Math.max(P2[1] + 8, 94), [["d₂", BL, 16]], P2[0] + (P2[0] < W / 2 ? 8 : -8), P2[1] + 6, W); } else Q.tag(ctx, D.clamp(P2[0] - 4, 30, W - 30), P2[1] - 34, [["d₂", BL, 16]], P2[0], P2[1], W);
      if (!sol && dans && !(para && !on) && (on ? t >= 6.8 && t < 11.1 || t >= 20.5 && t < 24.6 : 1)){ var Mh = I3(x0, 0, hh * 0.45), rb = I3((br[1] - 0.10) * ca, U + (br[1] - 0.10) * sa, hh), dx = mob ? 54 : 66, sg = !on && Math.abs(Mh[0] - dx - rb[0]) < 52 && Math.abs(Mh[1] + 10 - rb[1]) < 32 || Mh[0] - dx < 46 ? 1 : -1; Q.tag(ctx, D.clamp(Mh[0] + sg * dx, 46, W - 46), Mh[1] + 10, [["h = " + D.nz(on ? 1 : hn, 2), VE, 15]], Mh[0] + sg * 3, Mh[1], W); }
      if (!on){ var q = I3(0, U, hh + 0.01), be = Y.prof(ca, sa) > 0 && false ? br[0] : br[1], r = I3((br[1] - 0.10) * ca, U + (br[1] - 0.10) * sa, hh + 0.01); G.bout = 1; G.po = [["h", q[0], q[1]], ["f", r[0], r[1]]]; G.po.forEach(function(o){ D.raw(ctx, function(){ D.disc(ctx, o[1], o[2], 9.5, "#ffffff"); ctx.strokeStyle = dk ? "#6fabff" : BL; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.arc(o[1], o[2], 8.4, 0, 6.2832); ctx.stroke(); ctx.fillStyle = dk ? "#2f78d6" : BL; if (o[0] === "h"){ [-1, 1].forEach(function(z){ ctx.beginPath(); ctx.moveTo(o[1], o[2] + z * 5.2); ctx.lineTo(o[1] - 3.2, o[2] + z * 1.2); ctx.lineTo(o[1] + 3.2, o[2] + z * 1.2); ctx.fill(); }); } else { ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(o[1], o[2], 3.6, 0.6, 5.2); ctx.stroke(); } }); }); } else G.po = [];
      if (!SFA.studio) orb.conseil(ctx, mob ? 84 : 92, yc - 15, T0);
      /* ---- carte : vue de dessus, vue de côté, bilan ---- */
      var x1 = 12, wc = W - 24, hc = H - yc - 10, pw = mob ? 88 : 122, ph2 = hc - 40, kx = (pw - 14) / (a1 - a0), y1 = yc + 30; Q.carte(ctx, x1, yc, wc, hc); [0, 1].forEach(function(j){ var X0 = x1 + 10 + j * (pw + (mob ? 8 : 18)), cx = X0 + pw / 2; D.T(ctx, j ? "vue de côté" : "vue de dessus", cx, yc + 16, {s:mob ? 13 : 14, w:700, c:D.MUT}); D.raw(ctx, function(){ D.rr(ctx, X0, y1, pw, ph2, 7); ctx.fillStyle = dk ? "#1c2c46" : "#f1f6fb"; ctx.fill(); ctx.save(); ctx.clip();
          if (!j){ var my = y1 + ph2 / 2 - (b0 + b1) / 2 * kx, L1 = [[cx + a0 * kx, my], [cx + a1 * kx, my]], L2 = [[cx + br[0] * ca * kx, my + (U + br[0] * sa) * kx], [cx + br[1] * ca * kx, my + (U + br[1] * sa) * kx]]; D.line(ctx, L1, cO, 4); D.line(ctx, L2, cB, 4); if (sol && dans && !para && (!on || t >= 13.7 && t < 18.1)){ D.disc(ctx, cx + x0 * kx, my, 6, "#ffffff"); D.disc(ctx, cx + x0 * kx, my, 4.2, dk ? "#ff8a80" : CR); } }
          else { var gy = y1 + ph2 - 12, hy = gy - Math.min(hh * kx * (mob ? 1.25 : 1.1), ph2 - 24); ctx.fillStyle = dk ? "#2c4a3c" : "#cfe5c2"; ctx.fillRect(X0, gy, pw, 14); D.line(ctx, [[cx + a0 * kx, gy], [cx + a1 * kx, gy]], cO, 4); if (ca * (br[1] - br[0]) < 0.06) D.disc(ctx, cx, hy, 5, cB); else D.line(ctx, [[cx + br[0] * ca * kx, hy], [cx + br[1] * ca * kx, hy]], cB, 4, sol ? [9, 9] : null); if (!sol && hy < gy - 12){ var xh = dans && !para ? cx + x0 * kx : cx; D.line(ctx, [[xh, gy - 3], [xh, hy + 3]], dk ? "#4fd0a2" : VE, 2, [4, 3]); } } ctx.restore(); });
      });
      var xt = x1 + 10 + 2 * pw + (mob ? 8 : 18) + (mob ? 12 : 26), mx = x1 + wc - 8 - xt, su = !on || t >= 6.6 && t < 11.2 || t >= 13.7 && t < 18.1 || t >= 20.3, rl = on ? (E.h > 0.5 ? "g" : "s") : rel; [["point commun", su ? (rl === "s" ? (dans ? "un seul" : "un, plus loin") : "aucun") : "?", rl === "s" ? CR : D.INK], ["plan commun", su ? (rl === "g" ? "aucun" : rl === "s" || sol ? "le sol" : "oblique") : "?", rl === "g" ? D.INK : VE]].forEach(function(l, i){ var y = yc + 24 + i * 52; D.fit(ctx, l[0], xt, y, mx, {s:14, w:700, c:D.MUT, a:"left"}); D.fit(ctx, l[1], xt, y + 21, mx, {s:mob ? 18 : 20, w:900, c:l[1] === "?" ? D.MUT : l[2], a:"left"}); }); V.end();
      /* cases et note */
      var NR = {g:"non coplanaires (gauches)", s:"sécantes", p:"parallèles"}[on ? rl : rel], qx = su ? null : "?", hd = on ? (E.h > 0.5 ? 1 : 0) : hn; ro.set(0, qx || NR); ro.set(1, qx || (rl === "s" ? "un seul" : "aucun")); ro.set(2, qx || (rl === "g" ? "aucun" : rl === "s" || hn === 0 ? "le plan du sol" : "un plan oblique")); ro.set(3, qx || (rl === "s" ? "0" : rl === "p" ? (Math.abs(dist - 1) < 1e-9 ? "1" : "√(1 + h²) ≈ " + D.fx(dist, 2)) : "h = " + D.nz(hd, 2)));
      nt(on ? (t < 6.6 ? "Du ciel, on voit deux droites qui se croisent. Il manque une information : la hauteur." : rl === "g" ? "Le segment vert, vertical, mesure l'écart entre les deux droites." : "Au sol, h = 0 : les deux droites sont dans le même plan et ont un point commun.") : rel === "s" ? "h = 0 : d₂ est dans le plan du sol avec d₁, et sa direction est différente (φ ≠ 0). Elles se coupent au point d'abscisse " + D.nz(-Math.cos(fn * RA) / Math.sin(fn * RA), 2) + (dans ? "." : ", en dehors de la maquette.") : rel === "g" ? "h > 0 et φ ≠ 0 : pas de point commun, pas la même direction, aucun plan commun. La distance entre les deux droites est h" + (dans ? " (segment vert)." : ", mesurée à la verticale de leur croisement, en dehors de la maquette.") : "φ = 0 : même direction, donc parallèles. " + (hn === 0 ? "Elles sont toutes les deux dans le plan du sol." : "Le plan vert, oblique, les contient toutes les deux ; leur distance est √(1² + h²) ≈ " + D.fx(dist, 2) + ".")); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var a = Math.min(1, dt * 7), g = {h:+hs.value, f:+ph.value, e:ciel.value ? 0.72 : -0.06}; ["h", "f", "e"].forEach(function(q){ vis[q] += (g[q] - vis[q]) * a; if (Math.abs(g[q] - vis[q]) < 0.004) vis[q] = g[q]; }); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c09-gauches> */
})();
