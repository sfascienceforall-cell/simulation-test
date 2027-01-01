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
/*@@H:m5-c10-travail*/
function poly3(c, pts, col){ var ctx = c.ctx; ctx.save(); ctx.beginPath(); pts.forEach(function(p, i){ i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
/*@@E:m5-c10-travail*/
function sqAxes(c, R, step){ var L = 46, Rr = 16, T = 16, B = 34, ph = c.H - T - B, pw = c.W - L - Rr, hx = R * pw / ph; return SFA.draw.axes(c, {x0:-hx, x1:hx, y0:-R, y1:R, stepX:step, stepY:step, xl:"x", yl:"y"}); }
function clipAx(c, ax, fn){ var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip(); fn(); ctx.restore(); }
function snap(v, s){ return Math.round(v / s) * s; }
function dragTips(c, getAx, tips, onMove){ /* tips : [{x(), y(), set(x,y)}] */
  var cur = -1; c.pointer(function(type, p){ var ax = getAx(); if (!ax) return;
    if (type === "down"){ var best = -1, bd = 34; tips.forEach(function(t, i){ var d = Math.hypot(ax.X(t.x()) - p.x, ax.Y(t.y()) - p.y); if (d < bd){ bd = d; best = i; } }); cur = best; }
    if ((type === "down" || type === "drag") && cur >= 0){ var R = Math.max(Math.abs(ax.y0), Math.abs(ax.y1)); tips[cur].set(Math.max(-5, Math.min(5, snap(ax.ix(p.x), 0.5))), Math.max(-5, Math.min(5, snap(ax.iy(p.y), 0.5)))); onMove(); }
    if (type === "up") cur = -1; });
}
function ang(c, ax, ux, uy, vx, vy, r, col){ var a0 = Math.atan2(uy, ux), a1 = Math.atan2(vy, vx), d = a1 - a0; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); var n = 30; for (var i = 0; i <= n; i++){ var a = a0 + d * i / n; var px = ax.X(r * Math.cos(a)), py = ax.Y(r * Math.sin(a)); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }

/* 1. Angle et signe du produit scalaire */
/* <v8 m5-c10-angle> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : deux vecteurs en grand, le calcul x·x′ + y·y′ au-dessus, et la droite des valeurs dessous ; zéro = angle droit */
var M = D.M, H = 620, f1 = function(v){ return D.nz(v, 2); };
SFA.sim({
  id:"m5-c10-angle", ch:"c10", tag:"Classique",
  titre:"Le signe du produit scalaire : aigu, droit, obtus",
  resume:"Deux multiplications et une addition disent si l'angle est aigu, droit ou obtus.",
  but:"Attrape la pointe de u\u20D7 (bleu) ou de v\u20D7 (orange) et fais tourner le vecteur. Cherche v\u20D7 perpendiculaire à u\u20D7 : que vaut alors u\u20D7·v\u20D7 ?",
  aRetenir:"Dans un repère orthonormé, u\u20D7·v\u20D7 = xx′ + yy′ = ‖u\u20D7‖ × ‖v\u20D7‖ × cos θ. Angle aigu : u\u20D7·v\u20D7 > 0 · angle droit : u\u20D7·v\u20D7 = 0 (vecteurs orthogonaux) · angle obtus : u\u20D7·v\u20D7 < 0. Le produit scalaire est un nombre, pas un vecteur.",
  piege:"u\u20D7·v\u20D7 = ‖u\u20D7‖ × ‖v\u20D7‖ seulement si θ = 0° (même sens). Et u\u20D7·v\u20D7 = 0 n'oblige pas u\u20D7 ou v\u20D7 à être nul : il suffit qu'ils soient orthogonaux.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, drag = 0, wake = 5, RD = Math.PI / 180;
    var ux = k.slider("x (vecteur u)", -5, 5, 0.5, 4, "", stop), uy = k.slider("y (vecteur u)", -5, 5, 0.5, 1, "", stop), vx = k.slider("x′ (vecteur v)", -5, 5, 0.5, 1, "", stop), vy = k.slider("y′ (vecteur v)", -5, 5, 0.5, 3, "", stop);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["u\u20D7·v\u20D7 = xx′ + yy′", "‖u\u20D7‖ × ‖v\u20D7‖", "Angle θ", "Nature de l'angle"]), nt = D.note(k), v = [1, 3], bouge = false, cad = null;
    function stop(){ demo.stop(); wake = 3; }
    /* ---- démo : v passe par des points entiers, entre eux il tourne ---- */
    var PT = [[1, 3], [-1, 4], [-3, 2]].map(function(p){ return [Math.hypot(p[0], p[1]), Math.atan2(p[1], p[0]), p]; });
    function entre(i, j, u){ u = D.ease(u); var r = D.lerp(PT[i][0], PT[j][0], u), a = D.lerp(PT[i][1], PT[j][1], u); bouge = u > 0 && u < 1; return u <= 0 ? PT[i][2] : u >= 1 ? PT[j][2] : [r * Math.cos(a), r * Math.sin(a)]; }
    function drive(t){ v = t < 9.6 ? entre(0, 1, D.u(t, 7.5, 9.5)) : t < 15.6 ? entre(1, 2, D.u(t, 13.7, 15.5)) : t < 23.6 ? entre(2, 1, D.u(t, 19.3, 20.8)) : entre(1, 0, D.u(t, 24, 24.9)); ux.set(4); uy.set(1); if (!bouge){ vx.set(v[0]); vy.set(v[1]); } }
    var TI = [[0, "Un angle droit, sans équerre ?"],
      [3.4, [["Angle aigu : "], ["7", "RO"], [", positif"]], ["c'est le produit scalaire des deux vecteurs", "le produit scalaire vaut 7"]],
      [7.4, "On écarte les deux vecteurs"],
      [9.6, [["Angle droit : "], ["zéro", "RO"]], ["les deux produits se compensent : −4 et 4", "les deux produits se compensent"]],
      [13.6, "On écarte encore"],
      [15.6, [["Angle obtus : "], ["−10", "RO"], [", négatif"]], ["un produit négatif l'emporte : −12 et 2", "−12 et 2 : le négatif l'emporte"]],
      [19.2, [["Résultat "], ["zéro", "RO"], [" : angle droit"]], ["deux multiplications, une addition, pas d'équerre", "un petit calcul remplace l'équerre"]]];
    c.pointer(function(type, q){ var p = V.pt(q), b = 0, bd = 32; if (!G.P) return; G.P.forEach(function(z, i){ var d = Math.hypot(p.x - z[0], p.y - z[1]); if (d < bd){ bd = d; b = i + 1; } });
      if (type === "move"){ c.cv.style.cursor = b ? "grab" : "default"; return; } if (type === "down" && b){ stop(); drag = b; }
      if (type === "drag" && drag){ var x = D.clamp(Math.round((p.x - G.ox) / G.U * 2) / 2, -5, 5), y = D.clamp(Math.round((G.oy - p.y) / G.U * 2) / 2, -5, 5); (drag === 1 ? ux : vx).set(x); (drag === 1 ? uy : vy).set(y); } if (type === "up") drag = 0; wake = 3; render(); });
    function par(z){ return z < 0 ? "(" + f1(z) + ")" : f1(z); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), a = +ux.value, b = +uy.value, d = on ? v[0] : +vx.value, e = on ? v[1] : +vy.value, qu = on && t < 3.4, mv = on && bouge || on && t > 23.6;
      var nu = Math.hypot(a, b), nv = Math.hypot(d, e), dp = a * d + b * e, nul = !nu || !nv, th = nul ? 0 : Math.acos(D.clamp(dp / nu / nv, -1, 1)) / RD, z0 = Math.abs(dp) < 1e-9, cr = a * e - b * d, nat = nul ? "–" : z0 ? "droit" : Math.abs(cr) < 1e-9 ? (dp > 0 ? "nul" : "plat") : dp > 0 ? "aigu" : "obtus";
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], 0.3 + 0.7 * D.u(t, h[0], h[0] + 0.3)); else if (nul) M.head(ctx, W, "Un vecteur est nul", ["le produit vaut 0, mais il n'y a pas d'angle"]); else M.head(ctx, W, [[nat === "nul" ? "Même sens : " : nat === "plat" ? "Sens contraires : " : "Angle " + nat + " : "], [f1(dp), "RO"]], nat === "nul" ? ["le plus grand produit possible avec ces longueurs", "le plus grand produit possible"] : nat === "plat" ? ["le plus petit produit possible avec ces longueurs", "le plus petit produit possible"] : [ z0 ? "les deux vecteurs sont orthogonaux" : dp > 0 ? "le produit scalaire est positif" : "le produit scalaire est négatif"]);
      /* le calcul */
      M.eq(ctx, [{v:"u", c:"BL"}, " · ", {v:"v", c:"OR"}, " = ", [f1(a), "BL"], " × ", [mv ? "*x*′" : par(d), "OR"], " + ", [par(b), "BL"], " × ", [mv ? "*y*′" : par(e), "OR"], " = ", [qu || mv ? "?" : f1(dp), "RO"]], W / 2, 112, {s:mob ? 30 : 36, mx:W - 30});
      /* cadrage : la démo a le sien ; ensuite il suit les deux vecteurs, sauf pendant qu'on en glisse un */
      var yt = 146, yb = H - 118, w = on ? [-3.7, 4.9, -0.75, 4.75] : [Math.min(0, a, d) - 0.9, Math.max(0, a, d) + 0.9, Math.min(0, b, e) - 1.2, Math.max(0, b, e) + 1.2], U = Math.min((W - 12) / Math.max(7, w[1] - w[0]), (yb - yt) / Math.max(5, w[3] - w[2])), ci = [U, W / 2 - (w[0] + w[1]) / 2 * U, (yt + yb) / 2 + (w[2] + w[3]) / 2 * U, W]; if (on) ci[2] += 0.3 * Math.max(0, yb - yt - (w[3] - w[2]) * U);
      if (!cad || on || cad[3] !== W) cad = ci; else if (!drag) cad = cad.map(function(z, i){ return Math.abs(ci[i] - z) < 0.3 ? ci[i] : z + (ci[i] - z) * 0.2; }); U = G.U = cad[0]; var ox = G.ox = cad[1], oy = G.oy = cad[2], X = function(z){ return ox + z * U; }, Y = function(z){ return oy - z * U; }, i;
      ctx.save(); ctx.beginPath(); ctx.rect(0, yt - 6, W, yb - yt + 12); ctx.clip(); var qd = M.pale(ctx, "CL", 0.35); for (i = Math.ceil(-ox / U); X(i) < W; i++) M.line(ctx, [[X(i), yt], [X(i), yb]], qd, 1); for (i = Math.ceil((oy - yb) / U); Y(i) > yt; i++) M.line(ctx, [[0, Y(i)], [W, Y(i)]], qd, 1);
      if (oy > yt && oy < yb) M.fl(ctx, 4, oy, W - 6, oy, "GR", 1.2, 9); if (ox > 0 && ox < W) M.fl(ctx, ox, yb, ox, yt + 1, "GR", 1.2, 9); ctx.restore();
      M.T(ctx, "*x*", W - 16, oy + 15, {s:16, c:"GR", a:"right"}); M.T(ctx, "*y*", ox - 9, yt + 10, {s:16, c:"GR", a:"right"}); M.T(ctx, "0", ox - 8, oy + 13, {s:14, c:"GR", a:"right"});  M.line(ctx, [[X(1), oy - 3], [X(1), oy + 3]], "GR", 1.3); M.line(ctx, [[ox - 3, Y(1)], [ox + 3, Y(1)]], "GR", 1.3);
      /* angle : arc, ou carré quand il est droit */
      if (!nul){ var a0 = Math.atan2(b, a), a1 = Math.atan2(e, d), da = a1 - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; var r = Math.min(mob ? 46 : 62, 0.46 * Math.min(nu, nv) * U), am = a0 + da / 2;
        if (z0){ var s = r * 0.56, p1 = [ox + s * Math.cos(a0), oy - s * Math.sin(a0)], p2 = [ox + s * Math.cos(a1), oy - s * Math.sin(a1)]; M.zone(ctx, function(x){ x.moveTo(ox, oy); x.lineTo(p1[0], p1[1]); x.lineTo(p1[0] + p2[0] - ox, p1[1] + p2[1] - oy); x.lineTo(p2[0], p2[1]); }, "VE", 0.18); M.line(ctx, [p1, [p1[0] + p2[0] - ox, p1[1] + p2[1] - oy], p2], "VE", 2.2); }
        else { M.zone(ctx, function(x){ x.moveTo(ox, oy); x.arc(ox, oy, r, -a0, -a1, da > 0); x.closePath(); }, "VE", 0.16); M.angle(ctx, ox, oy, r, -a0, -(a0 + da), "VE"); }
        if (th > 27 || z0) M.T(ctx, qu ? "?" : mv ? "" : D.sg(th, 0) === " = " ? D.fx(th, 0) + "°" : "≈ " + D.fx(th, 0) + "°", ox + Math.cos(am) * (r + (mob ? 24 : 30)), oy - Math.sin(am) * (r + 20), {s:mob ? 18 : 21, c:"VE", a:"center"}); }
      /* graduation 1, sauf si un vecteur ou l'angle passe dessus */
      var lib = function(px, py){ return [[a, b], [d, e]].every(function(z){ var l = Math.hypot(z[0], z[1]), q = l ? D.clamp(((px - ox) * z[0] - (py - oy) * z[1]) / l, 0, l * U) : 0; return Math.hypot(px - ox - q * z[0] / (l || 1), py - oy + q * z[1] / (l || 1)) > 15; }) && (nul || Math.hypot(px - ox, py - oy) > r + 44 || (function(){ var g = Math.atan2(oy - py, px - ox) - a0; while (g > Math.PI) g -= 2 * Math.PI; while (g < -Math.PI) g += 2 * Math.PI; return da > 0 ? g < -0.15 || g > da + 0.15 : g > 0.15 || g < da - 0.15; })()); };
      [[X(1), oy + 13, "center", X(1)], [ox - 8, Y(1), "right", ox - 12]].forEach(function(p){ if (lib(p[3], p[1])) M.T(ctx, "1", p[0], p[1], {s:14, c:"GR", a:p[2]}); });
      /* vecteurs et leurs coordonnées */
      function nom(n, x, y, x2, y2, col, mont){ var l = Math.hypot(x, y); if (!l) return; var px = X(x), py = Y(y), s2 = mob ? 18 : 20, txt = mont ? " (" + f1(x) + " ; " + f1(y) + ")" : "", w0 = M.w(ctx, "*" + n + "*", s2) + M.w(ctx, txt, s2), g = (x * y2 - y * x2) > 0 ? -1 : 1, cx = x / l, cy = y / l, pr = Math.hypot(x2, y2) && Math.hypot(px - X(x2), py - Y(y2)) < 60 ? 1 : 0, bas = pr ? (g * cx < 0 || g * cx === 0 && cy < 0) : y < 0, lx = D.clamp(px + cx * 16, w0 / 2 + 14, W - w0 / 2 - 14), ly = D.clamp(py + (bas ? 27 : -25), yt + 10, yb - 6); M.nomvec(ctx, n, "", lx - w0 / 2, ly, s2, col); if (txt) M.T(ctx, txt, lx - w0 / 2 + M.w(ctx, "*" + n + "*", s2), ly, {s:s2, c:col}); }
      M.fl(ctx, ox, oy, X(a), Y(b), "BL", 4, 17); M.fl(ctx, ox, oy, X(d), Y(e), "OR", 4, 17); nom("u", a, b, d, e, "BL", true); nom("v", d, e, a, b, "OR", !mv); M.pt(ctx, ox, oy, "EN", 4);
      G.P = [[X(a), Y(b)], [X(d), Y(e)]]; if (!on){ M.poi(ctx, G.P[0][0], G.P[0][1], "BL", 8, T0); M.poi(ctx, G.P[1][0], G.P[1][1], "OR", 8, T0 + 0.6); }
      /* droite des valeurs du produit scalaire */
      var R = nu * nv > 20 ? 50 : 20, x0 = 30, x1 = W - 30, yl = H - 62, Z = function(q){ return (x0 + x1) / 2 + q / R * (x1 - x0) / 2; }; M.line(ctx, [[x0, yl], [Z(0), yl]], "GR", 2); M.fl(ctx, Z(0), yl, x1 + 6, yl, "GR", 2, 10); [-R, -R / 2, 0, R / 2, R].forEach(function(q){ M.line(ctx, [[Z(q), yl - 5], [Z(q), yl + 5]], "EN", q ? 1.3 : 2.2); M.T(ctx, D.fx(q, 0), Z(q), yl + 18, {s:15, c:q ? "GR" : "EN", a:"center"}); });
      [["angle obtus", -R * 0.66, dp < -1e-9], ["angle droit", 0, z0 && !nul], ["angle aigu", R * 0.66, dp > 1e-9]].forEach(function(q){ M.T(ctx, q[0], Z(q[1]), yl + 42, {s:mob ? 15 : 17, st:"i", c:q[2] && !qu && !mv ? "RO" : "GR", a:"center"}); });
      M.line(ctx, [[Z(0), yl], [Z(dp), yl]], "RO", 5); M.pt(ctx, Z(dp), yl, "RO", 8); if (!qu && !mv) M.T(ctx, f1(dp), Z(dp), yl - 21, {s:19, c:"RO", a:"center", st:"b"}); M.T(ctx, "produit scalaire", dp < 0 ? x1 + 6 : x0 - 6, yl - 21, {s:15, st:"i", c:"GR", a:dp < 0 ? "right" : "left"}); V.end();
      /* cases et note */
      ro.set(0, qu || mv ? "?" : f1(dp)); ro.set(1, mv ? "…" : D.fx(nu, 2) + " × " + D.fx(nv, 2)); ro.set(2, nul ? "–" : qu || mv ? "?" : D.nz(th, 1) + "°"); ro.set(3, qu || mv ? "?" : nat);
      nt(nul ? "Si l'un des vecteurs est nul, le produit scalaire vaut 0 mais l'angle n'est pas défini." : qu ? "On connaît les coordonnées des deux vecteurs : (4 ; 1) et (1 ; 3). Un calcul suffit pour reconnaître un angle droit." : mv ? "Un seul vecteur tourne : ses coordonnées changent, et le produit scalaire aussi." : "cos θ = (" + f1(a) + " × " + par(d) + " + " + par(b) + " × " + par(e) + ") / (" + D.fx(nu, 2) + " × " + D.fx(nv, 2) + ")" + D.sg(dp / nu / nv, 3) + D.nz(dp / nu / nv, 3) + ", donc θ" + D.sg(th, 1) + D.nz(th, 1) + "°.", nul ? "warn" : ""); }
    k.draw(function(){ wake = 2; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c10-angle> */

/* 2. Projection orthogonale */
/* <v8 m5-c10-projection> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : une rampe éclaire à angle droit la règle posée le long de v ; l'ombre de u se lit sur la règle */
var M = D.M, H = 600, CU = "#1f5fbf", CV = "#d9650f", CO = "#0f7a5c", f2 = function(z){ return D.nz(z, 2); };
SFA.sim({
  id:"m5-c10-projection", ch:"c10", tag:"Classique",
  titre:"L'ombre de u sur v : la projection orthogonale",
  resume:"Une lampe éclaire à angle droit la règle posée le long de v : l'ombre de u mesure u\u20D7·v\u20D7 / ‖v\u20D7‖.",
  but:"Attrape la pointe de u\u20D7 (bleu) ou de v\u20D7 (orange). La lumière tombe toujours à angle droit sur la règle : lis l'ombre de u\u20D7. Dans quelle position l'ombre disparaît-elle ? Quand devient-elle négative ?",
  aRetenir:"La projection orthogonale de u\u20D7 sur v\u20D7 est p\u20D7 = (u\u20D7·v\u20D7 / ‖v\u20D7‖²) v\u20D7. La mesure algébrique de l'ombre vaut u\u20D7·v\u20D7 / ‖v\u20D7‖ : positive si l'angle est aigu, négative s'il est obtus, nulle si les vecteurs sont orthogonaux.",
  piege:"u\u20D7·v\u20D7 n'est pas la longueur de l'ombre : il faut diviser par ‖v\u20D7‖. Et la mesure algébrique peut être négative (ombre dans le sens opposé à v\u20D7).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, drag = 0, cad = null, v = [3, 3], bouge = false;
    var ux = k.slider("x (vecteur u)", -5, 5, 0.5, 3, "", stop), uy = k.slider("y (vecteur u)", -5, 5, 0.5, 3, "", stop), vx = k.slider("x′ (vecteur v)", -5, 5, 0.5, 4, "", stop), vy = k.slider("y′ (vecteur v)", -5, 5, 0.5, 1, "", stop);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["u\u20D7·v\u20D7", "‖v\u20D7‖", "Ombre u\u20D7·v\u20D7 / ‖v\u20D7‖", "Projection p\u20D7"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    var PT = [[3, 3], [-1, 4], [-3, 3]].map(function(p){ return [Math.hypot(p[0], p[1]), Math.atan2(p[1], p[0]), p]; });
    function entre(i, j, u){ u = D.ease(u); var r = D.lerp(PT[i][0], PT[j][0], u), a = D.lerp(PT[i][1], PT[j][1], u); bouge = u > 0 && u < 1; return u <= 0 ? PT[i][2] : u >= 1 ? PT[j][2] : [r * Math.cos(a), r * Math.sin(a)]; }
    function drive(t){ v = t < 9.7 ? entre(0, 1, D.u(t, 7.7, 9.6)) : t < 15.3 ? entre(1, 2, D.u(t, 13.5, 15.1)) : entre(2, 0, D.u(t, 19, 21)); vx.set(4); vy.set(1); if (!bouge){ ux.set(v[0]); uy.set(v[1]); } }
    var TI = [[0, "Comment calculer une ombre ?"],
      [3.4, [["L'ombre mesure "], ["3,64", CO]], ["15 ÷ 4,12 : produit scalaire ÷ longueur de v", "produit scalaire ÷ longueur de v"]],
      [7.6, "On redresse la flèche bleue"],
      [9.6, [["À angle droit : "], ["plus d'ombre", CO]], ["le produit scalaire est nul", "produit scalaire nul"]],
      [13.4, "On la penche de l'autre côté"],
      [15.2, [["Ombre négative : "], ["−2,18", CO]], ["elle part dans l'autre sens que la flèche orange", "elle part à l'opposé de la flèche orange"]],
      [18.9, [["Ombre = "], ["produit scalaire", CO], [" ÷ longueur"]], ["on divise par la longueur de la flèche orange", "la longueur de la flèche orange"]]];
    c.pointer(function(type, q){ var p = V.pt(q), b = 0, bd = 32; if (!G.P) return; G.P.forEach(function(z, i){ var d = Math.hypot(p.x - z[0], p.y - z[1]); if (d < bd){ bd = d; b = i + 1; } });
      if (type === "move"){ c.cv.style.cursor = b ? "grab" : "default"; return; } if (type === "down" && b){ stop(); drag = b; }
      if (type === "drag" && drag){ var x = D.clamp(Math.round((p.x - G.ox) / G.U * 2) / 2, -5, 5), y = D.clamp(Math.round((G.oy - p.y) / G.U * 2) / 2, -5, 5); (drag === 1 ? ux : vx).set(x); (drag === 1 ? uy : vy).set(y); } if (type === "up") drag = 0; render(); });
    function par(z){ return z < 0 ? "(" + f2(z) + ")" : f2(z); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, h = D.titre(t, TI), a = on ? v[0] : +ux.value, b = on ? v[1] : +uy.value, d = +vx.value, e = +vy.value, qu = on && t < 3.4, mv = on && bouge, nv = Math.hypot(d, e), nul = nv === 0, dp = a * d + b * e, L = nul ? 0 : dp / nv, z0 = Math.abs(dp) < 1e-9, nu = Math.hypot(a, b);
      /* repère de l'appareil : axe s le long de v, axe n vers la lampe (toujours du côté de u) ; la règle se lit toujours à l'endroit */
      var ph = nul ? 0 : Math.atan2(e, d), g = 1; if (ph > Math.PI / 2 + 1e-9){ ph -= Math.PI; g = -1; } else if (ph <= -Math.PI / 2 + 1e-9){ ph += Math.PI; g = -1; } var cp = Math.cos(ph), sp = Math.sin(ph), su = a * cp + b * sp, pu = -a * sp + b * cp, sd = pu < -1e-9 ? -1 : 1;
      var s0 = on ? (mob ? -2.55 : -3.0) : Math.min(0, su, g * nv) - 0.95, s1 = on ? (mob ? 4.5 : 4.75) : Math.max(0, su, g * nv) + 0.75, dl = on ? 4.62 : Math.max(Math.abs(pu) + 0.62, 2.6); if (s1 - s0 < 5.5){ var m = (s0 + s1) / 2; s0 = m - 2.75; s1 = m + 2.75; }
      var yt = 94, yb = H - (mob ? 152 : 150), ht = dl + 0.35, bs = on ? 1.42 : 0.64 + (26 + 62 * Math.abs(sp)) / 40, B = [1e9, -1e9, 1e9, -1e9]; [[s0, ht * sd], [s1, ht * sd], [s0, -0.85 * sd], [s1, -0.85 * sd], [D.clamp(su / 2, s0, s1), -bs * sd]].forEach(function(p){ var x = p[0] * cp - p[1] * sp, y = p[0] * sp + p[1] * cp; B = [Math.min(B[0], x), Math.max(B[1], x), Math.min(B[2], y), Math.max(B[3], y)]; });
      var U = Math.min((W - 26) / (B[1] - B[0]), (yb - yt) / (B[3] - B[2])), ci = [U, W / 2 - (B[0] + B[1]) / 2 * U, (yt + yb) / 2 + (B[2] + B[3]) / 2 * U, W, s0, s1, dl];
      if (!cad || on || cad[3] !== W) cad = ci; else if (!drag) cad = cad.map(function(z, i){ return Math.abs(ci[i] - z) < 0.01 * (i < 4 ? 30 : 1) ? ci[i] : z + (ci[i] - z) * 0.22; }); U = G.U = cad[0]; var ox = G.ox = cad[1], oy = G.oy = cad[2]; s0 = cad[4]; s1 = cad[5]; dl = Math.max(cad[6], Math.abs(pu) + 0.3);
      /* point de l'appareil (s, n) vers l'écran */
      function I(s, n){ n *= sd; return [ox + (s * cp - n * sp) * U, oy - (s * sp + n * cp) * U]; }
      function P(Z){ ctx.beginPath(); Z.forEach(function(p, i){ var q = I(p[0], p[1]); ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); }
      var q = on ? D.ease(D.u(t, 0.25, 1.5)) : 1, h0 = dl * (1 - q), hu = Math.abs(pu), i;
      D.raw(ctx, function(){
        /* faisceau */
        var A = I(0, dl), Z = I(0, h0); P([[s0 + 0.15, dl], [s1 - 0.15, dl], [s1 - 0.15, h0], [s0 + 0.15, h0]]); ctx.fillStyle = D.lin(ctx, A[0], A[1], Z[0] + 0.01, Z[1] + 0.01, [[0, dk ? "rgba(255,214,110,.26)" : "rgba(255,205,70,.42)"], [1, dk ? "rgba(255,214,110,.12)" : "rgba(255,216,110,.22)"]]); ctx.fill();
        /* zone à l'ombre, sous la flèche */
        if (q > 0.999 && !nul && Math.abs(su) > 0.02){ P([[0, 0], [su, hu], [su, 0]]); ctx.fillStyle = dk ? "#0e1a2e" : "#eef1f5"; ctx.fill(); P([[0, 0], [su, hu], [su, 0]]); ctx.fillStyle = dk ? "rgba(6,12,24,.55)" : "rgba(40,55,80,.20)"; ctx.fill(); }
        /* rayons : ils s'arrêtent sur la flèche */
        ctx.save(); ctx.strokeStyle = dk ? "rgba(255,221,130,.75)" : "rgba(214,150,10,.72)"; ctx.lineWidth = 1.5; ctx.setLineDash([11, 9]); ctx.lineDashOffset = -T0 * 34; var n = Math.round((s1 - s0 - 0.3) / 0.5); for (i = 0; i <= n; i++){ var s = s0 + 0.15 + (s1 - s0 - 0.3) * (i + 0.5) / (n + 1), r = s / (su || 1e-9), bt = Math.max(h0, !nul && Math.abs(su) > 0.02 && r > 0 && r < 1 ? r * hu + 0.06 : 0.02), p0 = I(s, dl), p1 = I(s, bt); if (dl - bt < 0.05) continue; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); } ctx.restore();
        /* rampe lumineuse */
        var tr = function(s, n){ var z = I(s, n); ctx.translate(z[0], z[1]); ctx.rotate(-ph); }; ctx.save(); tr((s0 + s1) / 2, dl); if (sd < 0) ctx.scale(1, -1); var lw = (s1 - s0) * U, lh = Math.max(13, 0.34 * U); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(15,27,45,.25)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; D.rr(ctx, -lw / 2, -lh, lw, lh, 6); ctx.fillStyle = D.lin(ctx, 0, -lh, 0, 0, [[0, "#6b7d94"], [0.45, "#45566d"], [1, "#2c3a4e"]]); ctx.fill(); ctx.shadowColor = "transparent"; D.rr(ctx, -lw / 2 + 7, -4.5, lw - 14, 6, 3); ctx.fillStyle = "#ffe08a"; ctx.fill(); ctx.restore();
        /* règle graduée, le zéro au pied des deux flèches */
        ctx.save(); tr(0, 0); var RH = Math.max(27, 0.62 * U), yy = sd > 0 ? 0 : -RH; ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; D.rr(ctx, s0 * U, yy, (s1 - s0) * U, RH, 4); ctx.fillStyle = D.lin(ctx, 0, yy, 0, yy + RH, dk ? [[0, "#dfe6ef"], [1, "#b3bfcf"]] : [[0, "#ffffff"], [1, "#e4e9f0"]]); ctx.fill(); ctx.shadowColor = "transparent"; ctx.strokeStyle = "#8d9aab"; ctx.lineWidth = 1; ctx.stroke();
        var y0 = sd > 0 ? 0 : 0, dy = sd; for (i = Math.ceil(s0 * 10 + 1); i <= Math.floor(s1 * 10 - 1); i++){ var e1 = i % 10 === 0, e5 = i % 5 === 0; if (!e1 && !e5 && U < 34 && i % 2) continue; ctx.strokeStyle = "#33445a"; ctx.lineWidth = e1 ? 1.5 : 0.8; ctx.beginPath(); ctx.moveTo(i / 10 * U, y0); ctx.lineTo(i / 10 * U, y0 + dy * (e1 ? 13 : e5 ? 9 : 5.5)); ctx.stroke(); }
        ctx.fillStyle = "#33445a"; ctx.font = "700 " + (mob ? 12.5 : 14) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; for (i = Math.ceil(s0 + 0.2); i <= Math.floor(s1 - 0.2); i++) ctx.fillText(D.fx(i * g, 0), i * U, dy * (RH - 9)); ctx.restore();
      });
      /* direction de la lumière : perpendiculaire à la règle */
      if (q > 0.999 && nu && !nul){ var T1 = I(su, hu), F1 = I(su, 0); D.line(ctx, [T1, F1], D.MUT, 1.8, [5, 4]); if (hu > 0.45){ var w = su > 0 ? 0.26 : -0.26; if (!z0) D.line(ctx, [I(su - w, 0), I(su - w, 0.26), I(su, 0.26)], D.MUT, 1.6); else D.line(ctx, [I(0.3, 0), I(0.3, 0.3), I(0, 0.3)], D.MUT, 1.8); } }
      /* l'ombre sur la règle, puis les deux vecteurs */
      var O = I(0, 0), X = function(x, y){ return [ox + x * U, oy - y * U]; }, Tu = X(a, b), Tv = X(d, e);
      if (!nul) D.arrow(ctx, O[0], O[1], Tv[0], Tv[1], CV, 4.5, 15); if (q > 0.999 && !nul && Math.abs(su) > 0.01){ var n1 = 0.09; ctx.save(); ctx.globalAlpha *= 0.94; var o1 = I(0, -n1), o2 = I(su, -n1); D.line(ctx, [o1, o2], CO, Math.max(7, 0.17 * U)); ctx.restore(); }
      if (nu) D.arrow(ctx, O[0], O[1], Tu[0], Tu[1], CU, 5.5, 18); D.disc(ctx, O[0], O[1], 6.5, D.INK); D.raw(ctx, function(){ D.disc(ctx, O[0], O[1], 2.4, "#ffffff"); });
      G.P = [Tu, Tv]; if (!on){ D.dot(ctx, Tu[0], Tu[1], CU, 8); D.appel(ctx, Tu[0], Tu[1], 10, CU, T0); D.dot(ctx, Tv[0], Tv[1], CV, 8); D.appel(ctx, Tv[0], Tv[1], 10, CV, T0 + 0.6); }
      var ns = mob ? 21 : 25; if (nu){ var lu = Math.hypot(a, b), nx = Tu[0] + (a < -0.01 ? -1 : 1) * 22, ny = D.clamp(Tu[1] - b / lu * 6, yt + 16, yb); if (Math.hypot(nx - Tv[0], ny - Tv[1]) < 24) ny += Tu[1] <= Tv[1] ? -14 : 14; M.nomvec(ctx, "u", "", D.clamp(nx, 20, W - 20), ny, ns, "=" + D.nt(ctx, CU), "center"); }
      if (!nul){ var qv = I(g * nv + g * 0.28, on ? 0.36 : 0.62); M.nomvec(ctx, "v", "", D.clamp(qv[0], 20, W - 20), qv[1] + 2, ns, "=" + D.nt(ctx, CV), "center"); }
      if (!nul && nu){ var lp = I(su / 2, on ? -bs : -(Math.max(27, 0.62 * U) + 9 + 13 * cp + 64 * Math.abs(sp)) / U); D.tag(ctx, qu || mv ? "ombre : ?" : "ombre : " + f2(L), D.clamp(lp[0], 62, W - 62), D.clamp(lp[1], yt + 10, yb + 2), {s:mob ? 15 : 17, c:CO}); }
      /* carte : le calcul */
      var yc = H - 134, hc = H - yc - 12; D.card(ctx, 10, yc, W - 20, hc); var rs = [qu || mv ? "?" : f2(L), "=" + D.nt(ctx, CO)], cu = "=" + D.nt(ctx, CU), cv = "=" + D.nt(ctx, CV), a1 = mv ? "*x*" : par(a), b1 = mv ? "*y*" : par(b);
      var q1 = ["ombre = ", {f:[[{v:"u", c:cu}, " · ", {v:"v", c:cv}], ["‖", {v:"v", c:cv}, "‖"]]}, mv || nul ? " = " : D.sg(nv, 2), {f:[[mv ? "?" : f2(dp)], [nul ? "0" : f2(nv)]]}, mv || qu ? " = " : D.sg(L, 2), rs], l1 = [{v:"u", c:cu}, " · ", {v:"v", c:cv}, " = ", {t:1}].slice(0, 4).concat([[(mv ? "*x*" : f2(a)), cu], " × ", [par(d), cv], " + ", [b1, cu], " × ", [par(e), cv], " = " + (mv ? "?" : f2(dp))]), l2 = ["‖", {v:"v", c:cv}, "‖ = ", {q:[[par(d) + "^{2} + " + par(e) + "^{2}", cv]]}, (D.sg(nv, 2)) + f2(nv)];
      if (nul) D.T(ctx, "Donne une longueur à v pour voir l'ombre.", W / 2, yc + hc / 2, {s:15}); else { M.eq(ctx, q1, W / 2, yc + (mob ? 38 : 40), {s:mob ? 25 : 31, mx:W - 44}); if (mob){ M.eq(ctx, l1, W / 2, yc + 80, {s:17, mx:W - 44}); M.eq(ctx, l2, W / 2, yc + 105, {s:17, mx:W - 44}); } else { var w1 = M.eqb(ctx, l1, 19).w, w2 = M.eqb(ctx, l2, 19).w, z1 = (W - w1 - w2 - 40) / 2; if (z1 < 18){ M.eq(ctx, l1, W / 2, yc + 88, {s:17, mx:W - 44}); M.eq(ctx, l2, W / 2, yc + 109, {s:17, mx:W - 44}); } else { M.eq(ctx, l1, z1, yc + 92, {s:19, a:"left"}); M.eq(ctx, l2, z1 + w1 + 40, yc + 92, {s:19, a:"left"}); } } }
      if (on && !h[2]){ D.card(ctx, 10, 10, W - 20, 72); var bs1 = mob ? 24 : 29; while (D.tw(ctx, h[1], bs1, 800) > W - 48) bs1 -= 0.5; ctx.save(); ctx.globalAlpha *= 0.3 + 0.7 * D.u(t, h[0], h[0] + 0.3); D.T(ctx, h[1], 24, 47, {s:bs1, w:800, a:"left"}); ctx.restore(); } else if (on) D.head(ctx, W, h[1], h[2], null, 0.3 + 0.7 * D.u(t, h[0], h[0] + 0.3)); else if (nul) D.head(ctx, W, "Le vecteur v est nul", "on ne peut pas projeter sur un vecteur nul"); else if (!nu) D.head(ctx, W, "Le vecteur u est nul", "pas de flèche, pas d'ombre"); else D.head(ctx, W, z0 ? [["Pas d'ombre : "], ["0", CO]] : [["L'ombre mesure "], [f2(L), CO]], z0 ? "les deux vecteurs sont orthogonaux" : dp > 0 ? "même sens que v : l'angle est aigu" : ["sens opposé à v : l'angle est obtus, l'ombre est négative", "sens opposé à v : ombre négative"]);
      V.end();
      /* cases et note */
      var ca = qu || mv; ro.set(0, mv ? "?" : f2(dp)); ro.set(1, f2(nv)); ro.set(2, nul ? "–" : ca ? "?" : f2(L)); ro.set(3, nul ? "–" : ca ? "?" : "(" + f2(dp / nv / nv * d) + " ; " + f2(dp / nv / nv * e) + ")");
      nt(nul ? "v\u20D7 est nul : on ne peut pas projeter sur un vecteur nul." : qu ? "La lumière tombe à angle droit sur la règle, posée le long de v\u20D7. L'ombre de u\u20D7 est sa projection orthogonale." : mv ? "u\u20D7 tourne : son ombre change, v\u20D7 ne bouge pas." : "p\u20D7 = (u\u20D7·v\u20D7 / ‖v\u20D7‖²) v\u20D7" + D.sg(dp / nv / nv, 3) + D.nz(dp / nv / nv, 3) + " v\u20D7. " + (z0 ? "Les deux vecteurs sont orthogonaux : l'ombre se réduit à un point." : "L'ombre est longue de " + f2(Math.abs(L)) + (L < 0 ? ", dans le sens opposé à v\u20D7 (angle obtus) : sa mesure est négative." : ", dans le sens de v\u20D7 (angle aigu).")), nul ? "warn" : ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c10-projection> */

/* 3. Distance d'un point à une droite */
/* <v8 m5-c10-distance> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma plat » : une carte marine, un bateau P, une côte droite ; la longueur du trajet PQ se trace pendant que Q longe la côte */
var M = D.M, H = 620, CP = "#1a5fa8", CQ = "#c2600a", CH = "#0f7a5c", f2 = function(z){ return D.nz(z, 2); };
SFA.sim({
  id:"m5-c10-distance", ch:"c10", tag:"Classique",
  titre:"Distance d'un point à une droite",
  resume:"Le plus court chemin est perpendiculaire à la droite : d = |ax₀ + by₀ + c| / √(a² + b²).",
  but:"Le bateau P veut rejoindre la côte, la droite d'équation ax + by + c = 0. Fais glisser Q (orange) le long de la côte : PQ est-il jamais plus court que PH ? Déplace aussi le bateau, puis change la droite. Sur la carte, 1 carreau = 1 km (valeurs d'exemple).",
  aRetenir:"Le vecteur de coordonnées (a ; b) est normal à la droite ax + by + c = 0. La distance de P(x₀ ; y₀) à la droite vaut |ax₀ + by₀ + c| / √(a² + b²). Le projeté orthogonal H de P sur la droite est le point de la droite le plus proche de P.",
  piege:"Oublier la valeur absolue (une distance est positive) ou la racine du dénominateur. Et (a ; b) est un vecteur normal, pas directeur : un vecteur directeur est (−b ; a).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = 0, cad = null, P = [4, 2], tq0 = 1.8, vu = 1.8, bouge = false;
    var a = k.slider("a", -4, 4, 1, 3, "", calc), b = k.slider("b", -4, 4, 1, -4, "", calc), cc = k.slider("c", -10, 10, 1, 5, "", calc), px = k.slider("x₀ (bateau P)", -5, 5, 0.5, 4, "", calc), py = k.slider("y₀ (bateau P)", -5, 5, 0.5, 2, "", calc), tq = k.slider("Position de Q sur la côte", -8, 8, 0.05, 3, "", traj), bas = k.seg("Sous la carte", [["t", "Le trajet PQ"], ["c", "Le calcul"]], "t", stop);
    k.button("Mettre Q au plus court", function(){ traj(); var g = geo(); if (g) tq.set(Math.round(g.th * 20) / 20); });
    var demo = D.demo(k, function(){ a.set(3); b.set(-4); cc.set(5); drive(0); }), ro = k.readouts(["ax₀ + by₀ + c", "Distance PH", "Point H", "Trajet PQ"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function calc(){ stop(); bas.set("c"); }
    function traj(){ stop(); bas.set("t"); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function geo(){ var A = +a.value, B = +b.value, C = +cc.value, n2 = A * A + B * B, on = demo.on, x = on ? P[0] : +px.value, y = on ? P[1] : +py.value; if (!n2) return null; var n = Math.sqrt(n2), v = A * x + B * y + C, o = [-C / n2 * A, -C / n2 * B], u = [-B / n, A / n], s = on ? tq0 : +tq.value, h = [x - v / n2 * A, y - v / n2 * B], th = (h[0] - o[0]) * u[0] + (h[1] - o[1]) * u[1], g = {A:A, B:B, C:C, n:n, n2:n2, x:x, y:y, v:Math.abs(v) < 1e-9 ? 0 : v, d:Math.abs(v) / n, h:h, th:th, o:o, u:u, s:s, sd:v < 0 ? -1 : 1}; if (!on && Math.abs(s - th) < 0.0251) g.s = s = th; g.q = [o[0] + s * u[0], o[1] + s * u[1]]; g.pq = Math.hypot(g.q[0] - x, g.q[1] - y); g.pile = Math.abs(s - th) < 1e-6; return g; }
    /* ---- démo : Q longe la côte, revient au plus court, puis le bateau s'éloigne ---- */
    function drive(t){ var y = va(t, [[16.7, 2], [18.5, 1], [25.9, 1], [26.8, 2]]); bouge = t > 16.7 && t < 18.5 || t > 25.9; P = [4, y]; /* abscisse de H sur la côte pour P(4 ; y) */ var th = ((4 - 0.12 * (17 - 4 * y)) + 0.6) / 0.8; tq0 = t < 7.2 ? va(t, [[0, 1.8], [5.2, 7], [5.6, 7], [7.2, 4.4]]) : t < 25.9 ? th : D.lerp(th, 1.8, D.ease(D.u(t, 25.9, 26.9))); vu = t < 5.2 ? tq0 : 9; px.set(4); py.set(Math.round(y * 2) / 2); tq.set(Math.round(tq0 * 20) / 20); bas.set(t < 11.8 ? "t" : "c"); }
    var TI = [[0, ["Quel est le plus court", "chemin vers la côte ?"]],
      [3.4, "On longe la côte avec Q"],
      [7.4, [["Le plus court : "], ["à angle droit", CH]], ["1,8 km, jusqu'au point H"]],
      [11.8, [["Le calcul : 9 ÷ 5 = "], ["1,8 km", CH]], ["la position du bateau dans l'équation de la côte", "le bateau dans l'équation de la côte"]],
      [16.6, "Le bateau s'éloigne"],
      [18.6, [["Maintenant : 13 ÷ 5 = "], ["2,6 km", CH]], ["même calcul, et toujours l'angle droit"]],
      [22, [["Le plus court est "], ["perpendiculaire", CH]], ["et l'équation de la droite donne sa longueur", "et l'équation donne sa longueur"]]];
    c.pointer(function(type, q){ var p = V.pt(q), z = 0; if (!G.P) return; var dq = Math.hypot(p.x - G.Q[0], p.y - G.Q[1]), dp = Math.hypot(p.x - G.P[0], p.y - G.P[1]); if (p.y < G.yc) z = dq < 30 && dq <= dp ? 2 : dp < 36 ? 1 : dq < 30 ? 2 : 0;
      if (type === "move"){ c.cv.style.cursor = z ? "grab" : "default"; return; } if (type === "down" && z){ if (z === 1) calc(); else traj(); drag = z; }
      if (type === "drag" && drag){ var x = (p.x - G.ox) / G.U, y = (G.oy - p.y) / G.U, g = geo(); if (drag === 1){ px.set(D.clamp(Math.round(x * 2) / 2, -5, 5)); py.set(D.clamp(Math.round(y * 2) / 2, -5, 5)); } else if (g){ var s = (x - g.o[0]) * g.u[0] + (y - g.o[1]) * g.u[1]; if (Math.abs(s - g.th) < 0.09) s = g.th; tq.set(D.clamp(Math.round(s * 20) / 20, -8, 8)); } } if (type === "up") drag = 0; render(); });
    function coe(A, B, C){ var s = "", f = 1; [[A, "x"], [B, "y"], [C, ""]].forEach(function(z){ if (!z[0]) return; var m = Math.abs(z[0]); s += (f ? (z[0] < 0 ? "−" : "") : z[0] < 0 ? " − " : " + ") + (m === 1 && z[1] ? "" : m) + z[1]; f = 0; }); return s + " = 0"; }
    function par(z){ return z < 0 ? "(" + f2(z) + ")" : f2(z); }
    /* coque vue de dessus, tournée vers son cap */
    function bateau(ctx, x, y, an, L, dk){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.rotate(an); function coq(k){ ctx.beginPath(); ctx.moveTo(L * 0.58 * k, 0); ctx.quadraticCurveTo(L * 0.22 * k, -L * 0.26 * k, -L * 0.42 * k, -L * 0.19 * k); ctx.lineTo(-L * 0.42 * k, L * 0.19 * k); ctx.quadraticCurveTo(L * 0.22 * k, L * 0.26 * k, L * 0.58 * k, 0); ctx.closePath(); } coq(1); ctx.fillStyle = dk ? "#7db2ff" : CP; ctx.fill(); coq(0.76); ctx.fillStyle = dk ? "#e8f0fb" : "#ffffff"; ctx.fill(); D.rr(ctx, -L * 0.20, -L * 0.085, L * 0.24, L * 0.17, 3); ctx.fillStyle = dk ? "#7db2ff" : CP; ctx.fill(); ctx.restore(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, h = D.titre(t, TI), g = geo(), qh = on && t < 7.4, qd = on && (t < 11.8 || bouge), yt = 92, yc = G.yc = H - 186, x0 = 10, x1 = W - 10;
      var tit = function(){ if (on && typeof h[1][1] === "string" && typeof h[1] !== "string"){ D.card(ctx, 10, 10, W - 20, 72); h[1].forEach(function(z, i){ D.T(ctx, z, W / 2, 31 + i * 29, {s:mob ? 24 : 26, w:900}); }); } else if (on && !h[2]){ D.card(ctx, 10, 10, W - 20, 72); var s = mob ? 24 : 29; while (D.tw(ctx, h[1], s, 800) > W - 48) s -= 0.5; ctx.save(); ctx.globalAlpha *= 0.3 + 0.7 * D.u(t, h[0], h[0] + 0.3); D.T(ctx, h[1], 24, 47, {s:s, w:800, a:"left"}); ctx.restore(); } else if (on) D.head(ctx, W, h[1], h[2], null, 0.3 + 0.7 * D.u(t, h[0], h[0] + 0.3)); else if (!g) D.head(ctx, W, "Ce n'est pas une droite", "a et b ne peuvent pas être nuls tous les deux"); else if (!g.v) D.head(ctx, W, [["Distance : "], ["0 km", CH]], "le bateau est sur la côte"); else if (g.pile) D.head(ctx, W, [["Le plus court : "], [f2(g.d) + " km", CH]], "Q est en H : le trajet est perpendiculaire à la côte"); else D.head(ctx, W, [["Trajet : "], [f2(g.pq) + " km", CQ]], ["le plus court, à angle droit, mesure " + f2(g.d) + " km", "au plus court : " + f2(g.d) + " km"]); };
      if (!g){ tit(); D.T(ctx, "Donne une valeur non nulle à a ou à b.", W / 2, H / 2, {s:16}); ro.set(0, "–"); ro.set(1, "–"); ro.set(2, "–"); ro.set(3, "–"); nt("a = b = 0 : ce n'est pas une droite. Donne une valeur non nulle à a ou à b.", "warn"); G.P = null; V.end(); return; }
      /* cadrage de la carte */
      var hh = yc - 8 - yt, B = on ? [2.5, 2.42] : [(Math.min(g.x, g.h[0], g.q[0]) + Math.max(g.x, g.h[0], g.q[0])) / 2, (Math.min(g.y, g.h[1], g.q[1]) + Math.max(g.y, g.h[1], g.q[1])) / 2], ex = [Math.abs(g.x - g.q[0]), Math.abs(g.x - g.h[0]), Math.abs(g.q[0] - g.h[0])], ey = [Math.abs(g.y - g.q[1]), Math.abs(g.y - g.h[1]), Math.abs(g.q[1] - g.h[1])], U = on ? hh / 5.75 : Math.min(hh / Math.max(5.2, Math.max.apply(null, ey) + 1.9), (x1 - x0) / Math.max(5, Math.max.apply(null, ex) + 1.9)), ci = [U, (x0 + x1) / 2 - B[0] * U, yt + hh / 2 + B[1] * U, W];
      if (!on) ci[1] = D.clamp(ci[1], -1e4, 1e4); if (!cad || on || cad[3] !== W) cad = ci; else if (!drag) cad = cad.map(function(z, i){ return Math.abs(ci[i] - z) < 0.3 ? ci[i] : z + (ci[i] - z) * 0.2; }); U = G.U = cad[0]; var ox = G.ox = cad[1], oy = G.oy = cad[2], X = function(p){ return [ox + p[0] * U, oy - p[1] * U]; }, i;
      var nv = [g.A / g.n * g.sd, g.B / g.n * g.sd], pt = function(s, m){ return X([g.o[0] + s * g.u[0] + m * nv[0], g.o[1] + s * g.u[1] + m * nv[1]]); };   /* nv pointe vers le bateau */
      ctx.save(); D.rr(ctx, x0, yt, x1 - x0, hh, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, yt, 0, yt + hh, dk ? [[0, "#123250"], [1, "#0f2a45"]] : [[0, "#d9ecf8"], [1, "#c6e1f3"]]); ctx.fillRect(x0, yt, x1 - x0, hh);
        function terre(m, col){ ctx.beginPath(); [[-40, m], [40, m], [40, -40], [-40, -40]].forEach(function(p, j){ var q = pt(p[0], p[1]); ctx[j ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
        var on1 = 0.10 + 0.05 * Math.sin(T0 * 1.5); terre(on1 + 0.16, dk ? "rgba(150,200,240,.10)" : "rgba(255,255,255,.45)"); terre(on1, dk ? "rgba(150,200,240,.16)" : "rgba(255,255,255,.75)"); terre(0, dk ? "#5b5138" : "#ecdcb0"); terre(-0.30, dk ? "#2c4436" : "#cfe0b8");
        ctx.strokeStyle = dk ? "rgba(160,190,230,.16)" : "rgba(30,70,110,.13)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = Math.ceil((x0 - ox) / U); ox + i * U < x1; i++){ ctx.moveTo(ox + i * U, yt); ctx.lineTo(ox + i * U, yt + hh); } for (i = Math.ceil((oy - yt - hh) / U); oy - i * U > yt; i++){ ctx.moveTo(x0, oy - i * U); ctx.lineTo(x1, oy - i * U); } ctx.stroke(); });
      var gx = D.dk(ctx) ? D.MUT : "#4b5a6d"; if (ox > x0 && ox < x1) D.arrow(ctx, ox, yt + hh, ox, yt + 6, gx, 1.4, 9); if (oy > yt && oy < yt + hh) D.arrow(ctx, x0, oy, x1 - 6, oy, gx, 1.4, 9);
      var Pp = X([g.x, g.y]), Qq = X(g.q), Hh = X(g.h), e0 = pt(-40, 0), e1 = pt(40, 0); G.P = Pp; G.Q = Qq;
      D.line(ctx, [e0, e1], D.INK, 3.2);
      /* le plus court : segment et angle droit */
      if (!qh && g.d > 0.02){ D.line(ctx, [Pp, Hh], CH, 5); var w = Math.min(0.28, g.d * 0.4), sg = g.s > g.th ? -1 : 1; D.line(ctx, [pt(g.th + w * sg, 0), pt(g.th + w * sg, w), pt(g.th, w)], CH, 2.2); }
      if (!(g.pile && !qh)) { D.line(ctx, [Pp, Qq], CQ, 3.6, [9, 6]); }
      var cap = Math.atan2(Qq[1] - Pp[1], Qq[0] - Pp[0]); if (g.pq > 0.05) G.cap = cap; bateau(ctx, Pp[0], Pp[1], G.cap || 0, mob ? 40 : 46, dk); if (!on) D.appel(ctx, Pp[0], Pp[1], mob ? 22 : 25, CP, T0);
      if (!qh){ D.disc(ctx, Hh[0], Hh[1], 7.5, CH); D.raw(ctx, function(){ D.disc(ctx, Hh[0], Hh[1], 3, "#ffffff"); }); } if (!g.pile || qh || !on){ D.dot(ctx, Qq[0], Qq[1], CQ, 8); if (!on) D.appel(ctx, Qq[0], Qq[1], 10, CQ, T0 + 0.6); }
      /* noms et longueurs, du côté libre */
      var hl = D.halo(ctx), dir = function(p, q, m){ var l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l * m, (q[1] - p[1]) / l * m]; }, bo = function(p, mx){ return [D.clamp(p[0], x0 + (mx || 16), x1 - (mx || 16)), D.clamp(p[1], yt + 14, yt + hh - 14)]; };
      var vt = [pt(0, -1)[0] - pt(0, 0)[0], pt(0, -1)[1] - pt(0, 0)[1]], vl = Math.hypot(vt[0], vt[1]), lt = [vt[0] / vl, vt[1] / vl]; function nom(s, p, col, m){ var q = bo([p[0] + lt[0] * m, p[1] + lt[1] * m]); D.T(ctx, s, q[0], q[1], {s:mob ? 18 : 20, w:800, c:col, halo:hl}); }
      var pr = Math.hypot(Hh[0] - Qq[0], Hh[1] - Qq[1]) < 24; if (qh || !pr) nom("Q", Qq, CQ, 25); if (!qh) nom(pr && !g.pile ? "H, Q" : "H", Hh, CH, 25); var pn = bo([Pp[0] - lt[0] * (mob ? 32 : 36), Pp[1] - lt[1] * (mob ? 32 : 36)]); D.T(ctx, "P", pn[0], pn[1], {s:mob ? 18 : 20, w:800, c:CP, halo:hl});
      function lon(q, s, col, cote){ var m = [(Pp[0] + q[0]) / 2, (Pp[1] + q[1]) / 2], l = Math.hypot(q[0] - Pp[0], q[1] - Pp[1]); if (l < 44) return; var n = [-(q[1] - Pp[1]) / l * cote, (q[0] - Pp[0]) / l * cote], wt = D.tagW(ctx, s, mob ? 14.5 : 16), o = Math.abs(n[0]) * wt / 2 + Math.abs(n[1]) * 13 + 9, z = bo([m[0] + n[0] * o, m[1] + n[1] * o], wt / 2 + 4); D.tag(ctx, s, z[0], z[1], {s:mob ? 14.5 : 16, c:col}); }
      var ct = ((Hh[0] - Pp[0]) * (Qq[1] - Pp[1]) - (Hh[1] - Pp[1]) * (Qq[0] - Pp[0])) >= 0 ? 1 : -1; if (qh || !g.pile) lon(Qq, f2(g.pq) + " km", CQ, qh && Math.abs(g.s - g.th) < 0.6 ? 1 : ct); if (!qh) lon(Hh, bouge && on ? "? km" : f2(g.d) + " km", CH, g.pile ? 1 : -ct);
      ctx.restore();
      var loin = function(x, y, dw){ return Math.min.apply(null, [Pp, Qq, Hh, pn, [Hh[0] + lt[0] * 25, Hh[1] + lt[1] * 25], [Qq[0] + lt[0] * 25, Qq[1] + lt[1] * 25]].map(function(p){ return Math.hypot(Math.max(0, Math.abs(p[0] - x) - dw), p[1] - y); })); }, eq = coe(g.A, g.B, g.C); es = mob ? 14 : 15.5, ew = D.tagW(ctx, eq, es), co = [[0, 0], [1, 0], [0, 1], [1, 1]].map(function(z){ var X0 = z[0] ? x1 - 10 - ew : x0 + 10; if (!z[0] && ox > x0 - 4 && ox < X0 + ew + 8) X0 = ox + 11; if (z[0] && ox > X0 - 8 && ox < x1) X0 = ox - 11 - ew; var xm = X0 + ew / 2, ym = z[1] ? yt + hh - 20 : yt + 20; return [((xm - ox) / U - g.o[0]) * nv[0] + ((oy - ym) / U - g.o[1]) * nv[1] + (!on && loin(xm, ym, ew / 2) < 24 ? 100 : 0), X0, ym, z]; }).sort(function(p, q){ return p[0] - q[0]; })[0]; D.tag(ctx, eq, co[1], co[2], {s:es, a:"left", c:D.INK}); var tc = "1 carreau = 1 km", tw = D.tw(ctx, tc, 13, 700), cs = on ? [0, x1 - 10 - tw / 2, yt + hh - 13] : [[1, 1], [0, 1], [1, 0], [0, 0]].filter(function(z){ return z[0] !== co[3][0] || z[1] !== co[3][1]; }).map(function(z, n){ var X0 = z[0] ? x1 - 10 - tw / 2 : x0 + 10 + tw / 2, Y0 = z[1] ? yt + hh - 13 : yt + 15; if (Math.abs(oy - Y0) < 11) Y0 = oy + (z[1] ? -14 : 14); return [(z[1] === co[3][1] && Math.abs(X0 - co[1] - ew / 2) < (tw + ew) / 2 + 8 ? 500 : 0) + (loin(X0, Y0, tw / 2) < 22 ? 100 : 0) + n, X0, Y0]; }).sort(function(p, q){ return p[0] - q[0]; })[0]; D.T(ctx, tc, cs[1], cs[2], {s:13, w:700, c:gx, halo:hl});
      /* carte du bas : le calcul, puis la longueur du trajet selon la position de Q */
      D.card(ctx, 10, yc, W - 20, H - yc - 10); var mc = on && bouge, CB = "=" + D.nt(ctx, CP), CG = "=" + D.nt(ctx, CH), s1 = function(z){ return z < 0 ? " − " : " + "; }, num = [], f = 1; [[g.A, mc ? "*x*" : par(g.x)], [g.B, mc ? "*y*" : par(g.y)], [g.C, null]].forEach(function(z){ if (!z[0]) return; num.push((f ? (z[0] < 0 ? "−" : "") : s1(z[0])) + Math.abs(z[0]) + (z[1] === null ? "" : " × ")); if (z[1] !== null) num.push([z[1], CB]); f = 0; });
      var den = [g.A, g.B].filter(function(z){ return z; }).map(function(z){ return par(z) + "^{2}"; }).join(" + "), ent = Math.abs(g.n - Math.round(g.n)) < 1e-9, hc = H - yc - 10;
      if (bas.value === "c"){ var gr = mob ? 20 : 23; M.eq(ctx, [["PH", CG], " = ", {f:[["|*a*", ["*x*_{0}", CB], " + *b*", ["*y*_{0}", CB], " + *c*|"], [{q:["*a*^{2} + *b*^{2}"]}]]}], W / 2, yc + 42, {s:gr, mx:W - 44}); M.eq(ctx, [["PH", CG], " = ", {f:[["|"].concat(num, ["|"]), [{q:[den]}]]}, " = ", {f:[[mc ? "?" : f2(Math.abs(g.v))], [ent ? f2(g.n) : {q:[f2(g.n2)]}]]}, qd ? " = " : D.sg(g.d, 2), [qd ? "?" : f2(g.d) + " km", CG]], W / 2, yc + 120, {s:mob ? 27 : 31, mx:W - 44}); }
      else { var lo = on ? 1.5 : Math.min(g.th - 3.2, g.s - 0.4), hi = on ? 7.3 : Math.max(g.th + 3.2, g.s + 0.4), fn = function(s){ return Math.sqrt(g.d * g.d + (s - g.th) * (s - g.th)); }, yh = Math.max(fn(lo), fn(hi)), ya = Math.max(0, Math.floor(g.d * 2 - 0.3) / 2), pa = D.nice((yh - ya) / 4), A, yb2; ya = Math.floor(ya / pa + 1e-9) * pa; yb2 = Math.ceil(yh / pa - 1e-9) * pa; if (on){ ya = 1.5; yb2 = 3.5; pa = 0.5; } A = {L:54, R:W - 28, T:yc + 42, B:H - 38};
        var gX = function(s){ return A.L + (s - lo) / (hi - lo) * (A.R - A.L); }, gY = function(z){ return A.B - (z - ya) / (yb2 - ya) * (A.B - A.T); }, yy; D.raw(ctx, function(){ for (yy = ya + pa; yy < yb2 + 1e-6; yy += pa) D.line(ctx, [[A.L, gY(yy)], [A.R, gY(yy)]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)", 1); D.line(ctx, [[A.L, A.T - 6], [A.L, A.B], [A.R, A.B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); for (yy = ya; yy < yb2 + 1e-6; yy += pa) D.T(ctx, f2(yy), A.L - 9, gY(yy), {s:13, w:600, c:D.MUT, a:"right"});
        D.T(ctx, "longueur du trajet PQ (km)", 24, yc + 19, {s:14, w:700, c:CQ, a:"left"}); D.T(ctx, "position de Q sur la côte", A.R, A.B + 15, {s:13, w:700, c:D.MUT, a:"right"});
        var Z = [], fi = on ? Math.min(7, vu) : hi; for (i = 0; i <= 90; i++){ var s = D.lerp(on ? 1.8 : lo, fi, i / 90); Z.push([gX(s), gY(fn(s))]); } D.line(ctx, Z, CQ, 3.4);
        if (!qh){ D.line(ctx, [[A.L, gY(g.d)], [gX(g.th), gY(g.d)], [gX(g.th), A.B]], CH, 1.6, [5, 4]); D.disc(ctx, gX(g.th), gY(g.d), 7, CH); var lx = D.clamp(gX(g.th), A.L + 74, A.R - 74); D.T(ctx, (mob ? "" : "le plus court : ") + f2(g.d) + " km", lx, gY(g.d) - 40, {s:15, w:800, c:CH, halo:hl}); } if (!g.pile || qh) D.dot(ctx, gX(g.s), gY(g.pq), CQ, 7); }
      tit(); V.end();
      /* cases et note */
      ro.set(0, mc ? "?" : f2(g.v)); ro.set(1, qd && !(on && t >= 7.4 && !bouge) ? "?" : f2(g.d) + " km"); ro.set(2, qh || mc ? "?" : "(" + f2(g.h[0]) + " ; " + f2(g.h[1]) + ")"); ro.set(3, mc ? "?" : f2(g.pq) + " km");
      nt(qh ? "Q parcourt la côte : la longueur du trajet PQ change. Où est-elle la plus petite ?" : mc ? "Le bateau change de place : H le suit, toujours à angle droit." : "Côte : " + eq + ". PH = |" + f2(g.v) + "| / √" + f2(g.n2) + D.sg(g.d, 2) + f2(g.d) + " km et PQ" + D.sg(g.pq, 2) + f2(g.pq) + " km. " + (g.v ? "Le vecteur de coordonnées (" + f2(g.A) + " ; " + f2(g.B) + ") est perpendiculaire à la côte : (PH) a cette direction." : "Le bateau est sur la côte : H et P sont confondus."), ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c10-distance> */

/* 4. Travail d'une force */
/* <v8 m5-c10-travail> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une piste de neige que l'on tourne, une luge tirée par une corde, une valise portée ; dessous, le travail qui se trace avec le déplacement */
var Q = D.Q, M = D.M, H = 600, RD = Math.PI / 180, CF = "#d9650f", CW = "#1a5fa8", CD = "#0f7a5c", SF = 0.0125;   /* unités par newton */
SFA.sim({
  id:"m5-c10-travail", ch:"c10", tag:"Animation",
  titre:"Le travail d'une force : W = F·d·cos θ",
  resume:"Même force, même trajet, mais pas le même travail : tout dépend de l'angle. Et celui qui porte une valise sur un sol horizontal ne « travaille » pas.",
  but:"Attrape la poignée de la corde pour changer la force F\u20D7 et son angle θ, glisse la luge le long de la piste, et glisse ailleurs pour tourner la maquette. Essaie aussi θ = 90° (valise) et θ = 180° (frottement) : que devient le travail ?",
  aRetenir:"Le travail de la force F\u20D7 pour un déplacement d\u20D7 est le produit scalaire W = F\u20D7·d\u20D7 = F × d × cos θ (en joules, si F est en newtons et d en mètres). θ < 90° : W > 0 (la force aide) · θ = 90° : W = 0 · θ > 90° : W < 0 (la force freine).",
  piege:"Une grande force ne fournit pas forcément un grand travail : seule la composante de F\u20D7 dans la direction du déplacement compte. Porter une valise à vitesse constante sur un sol plat : θ = 90°, donc W = 0.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, mem = {}, cad = null, orb = Q.orbite(c), prise = "", xa = 8, roule = false, v = {th:30, x:0, val:false};
    var pre = k.seg("Situation", [["L", "Tirer une luge"], ["V", "Porter une valise"], ["F", "Frottement"], ["X", "Libre"]], "L", function(z){ stop(); if (z === "L") th.set(30); if (z === "V") th.set(90); if (z === "F") th.set(180); xa = 0; roule = true; });
    var fo = k.slider("Force F", 0, 100, 5, 60, "N", libre), th = k.slider("Angle θ (force, déplacement)", 0, 180, 5, 30, "°", libre), di = k.slider("Déplacement d", 1, 10, 1, 8, "m", function(){ stop(); xa = Math.min(xa, +di.value); });
    k.button("▶ Déplacer", function(){ stop(); xa = 0; roule = true; }, true);
    var demo = D.demo(k, function(){ orb.remet(); fo.set(60); di.set(8); drive(0); }), ro = k.readouts(["Travail W sur tout le trajet", "Part utile F·cos θ", "W déjà fourni", "Position"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); xa = v.x; roule = false; } }
    function libre(){ stop(); pre.set("X"); }
    /* ---- démo : trois trajets de 8 m avec 60 N, à 30°, à 0°, puis à la verticale ---- */
    function pas(t, a, b){ var u = D.u(t, a, b); return 8 * (u < 0.15 ? u * u / 0.255 : u > 0.85 ? 1 - (1 - u) * (1 - u) / 0.255 : (u - 0.075) / 0.85); }
    function drive(t){ v = t < 7.7 ? {th:30, x:pas(t, 0.2, 3.8), n:0} : t < 14.3 ? {th:30 * (1 - D.ease(D.u(t, 7.7, 8.5))), x:t < 8.5 ? 8 * (1 - D.ease(D.u(t, 7.7, 8.4))) : pas(t, 8.6, 11.3), n:1} : {th:90, x:pas(t, 14.7, 18.1), n:2, val:true}; v.ar = t >= 7.7 && t < 8.5; th.set(Math.round(v.th / 5) * 5); pre.set(t < 14.3 ? (v.th === 30 ? "L" : "X") : "V"); }
    var TI = [[0, ["Même force, même trajet :", "même travail ?"]],
      [4, [["Corde à 30° : "], ["416 joules", CW]], ["seuls 52 N sur 60 tirent vers l'avant"]],
      [7.7, "On tire à l'horizontale"],
      [11.4, [["À l'horizontale : "], ["480 joules", CW]], ["toute la force sert à avancer"]],
      [14.3, "On porte une valise"],
      [18.2, [["Porter la valise : "], ["0 joule", CW]], ["la force est verticale, le trajet horizontal"]],
      [21.8, [["Non : "], ["l'angle", CF], [" décide du travail"]], ["plus la force est couchée vers l'avant, plus elle travaille", "force couchée vers l'avant : plus de travail"]]];
    var A0 = -0.92, B = 0.78;
    c.pointer(function(type, q){ var p = V.pt(q), z = ""; if (G.t && Math.hypot(p.x - G.t[0], p.y - G.t[1]) < 30) z = "f"; else if (G.s && Math.hypot(p.x - G.s[0], p.y - G.s[1]) < G.r) z = "s";
      if (orb.geste(type, p, z || p.y > G.yc)) return; if (type === "move"){ c.cv.style.cursor = z ? "grab" : p.y < G.yc ? "move" : "default"; return; }
      if (type === "down" && z){ stop(); roule = false; prise = z; }
      if (type === "drag" && prise && G.Y){ if (prise === "s") xa = D.clamp(G.Y.inv(p.x, p.y, 0.25)[0] / G.mt, 0, +di.value); else { var o = G.Y.I(0, 0, 0), e = G.Y.I(1, 0, 0), ex = e[0] - o[0], ey = e[1] - o[1]; if (Math.abs(ex) < 12) return; var da = (p.x - G.a[0]) / ex, dc = (da * ey - (p.y - G.a[1])) / G.Y.vz, an = Math.atan2(Math.max(0, dc), da) / RD; if (dc < 0) an = da >= 0 ? 0 : 180; th.set(D.clamp(Math.round(an / 5) * 5, 0, 180)); fo.set(D.clamp(Math.round(Math.max(0, Math.hypot(da, Math.max(0, dc)) - 0.13) / SF / 5) * 5, 0, 100)); pre.set("X"); } }
      if (type === "up") prise = ""; });
    function question(ctx, W, L){ D.raw(ctx, function(){ var s = W < 420 ? 27 : 32; ctx.save(); ctx.textAlign = "center"; ctx.textBaseline = "middle"; do { ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; s -= 0.5; } while (ctx.measureText(L[0]).width > W - 28); ctx.fillStyle = D.dk(ctx) ? "#ffffff" : "#10305c"; ctx.fillText(L[0], W / 2, 28); ctx.fillText(L[1], W / 2, 63); ctx.restore(); }); }
    function sapin(x, Y, a, b, h){ var n = Y.n, p = Y.I(a, b, 0), R = h * 0.33 * Y.S, hh = h * Y.vz, i; Y.ombre(x, a, b, h * 0.24, 0.16); Y.tige(x, [a, b, 0], [a, b, h * 0.2], h * 0.08, n ? "#4b3826" : "#7d5a3c"); for (i = 0; i < 3; i++){ var y0 = p[1] - hh * (0.14 + i * 0.25), y1 = p[1] - hh * (0.56 + i * 0.22), r = R * (1 - i * 0.25), C = n ? ["#1f4f40", "#163b30", "#7f93ad"] : ["#3f8468", "#2f6a53", "#ffffff"]; x.fillStyle = C[0]; x.beginPath(); x.moveTo(p[0], y1); x.lineTo(p[0] - r, y0); x.quadraticCurveTo(p[0], y0 + r * 0.42, p[0] + r, y0); x.closePath(); x.fill(); x.fillStyle = C[1]; x.beginPath(); x.moveTo(p[0], y1); x.lineTo(p[0] + r, y0); x.quadraticCurveTo(p[0] + r * 0.5, y0 + r * 0.24, p[0] + r * 0.12, y0 + r * 0.2); x.closePath(); x.fill(); x.fillStyle = C[2]; x.beginPath(); x.moveTo(p[0], y1 - 1); x.lineTo(p[0] - r * 0.42, y1 + (y0 - y1) * 0.42); x.quadraticCurveTo(p[0] - r * 0.1, y1 + (y0 - y1) * 0.34, p[0] + r * 0.06, y1 + (y0 - y1) * 0.48); x.quadraticCurveTo(p[0] + r * 0.2, y1 + (y0 - y1) * 0.32, p[0] + r * 0.42, y1 + (y0 - y1) * 0.42); x.closePath(); x.fill(); } }
    function fanion(x, Y, a, b, col, s){ Y.ombre(x, a, b, 0.05, 0.2); Y.tige(x, [a, b, 0], [a, b, 0.72], 0.03, Y.n ? "#8a97aa" : "#5b6b80"); var w = Math.sin(T0 * 3 + a) * 0.02; Y.poly(x, [[a, b, 0.72], [a + 0.28, b, 0.62 + w], [a, b, 0.50]], col); }
    /* luge en bois chargée d'une caisse ; x = position de son milieu sur la piste */
    function luge(x, Y){ var a = 0, bo = Y.n ? "#a9793f" : "#c98d4b", pa = Y.n ? "#7d5a2f" : "#8f6231", i, cot = [-0.17, 0.17].sort(function(p, q){ return Y.prof(0, p) - Y.prof(0, q); });
      Y.poly(x, [[a - 0.46, -0.2, 0.002], [a + 0.5, -0.2, 0.002], [a + 0.54, 0.26, 0.002], [a - 0.42, 0.26, 0.002]], Y.n ? "#000814" : "#2a4a70", 0.20);
      cot.forEach(function(b, j){ var P = [[-0.47, 0.035], [0.34, 0.035], [0.45, 0.065], [0.52, 0.13], [0.53, 0.20]]; for (i = 1; i < P.length; i++) Y.tige(x, [a + P[i - 1][0], b, P[i - 1][1]], [a + P[i][0], b, P[i][1]], 0.045, pa); [-0.3, 0.02, 0.3].forEach(function(u){ Y.tige(x, [a + u, b, 0.04], [a + u, b, 0.17], 0.035, pa); }); });
      Y.tige(x, [a + 0.53, -0.17, 0.2], [a + 0.53, 0.17, 0.2], 0.04, pa); for (i = 0; i < 4; i++) Y.boite(x, a - 0.46, -0.21 + i * 0.11, 0.17, 0.84, 0.09, 0.03, bo);
      Y.boite(x, a - 0.30, -0.15, 0.20, 0.46, 0.30, 0.27, Y.n ? "#8a6a45" : "#b98a58"); [-0.19, 0.04].forEach(function(u){ var q = a + u, e = 0.05, k1 = Y.n ? "#3d4f6b" : "#55688a", k2 = Y.n ? "#2f3f58" : "#43547a"; Y.poly(x, [[q, -0.15, 0.471], [q + e, -0.15, 0.471], [q + e, 0.15, 0.471], [q, 0.15, 0.471]], k1); Y.poly(x, [[q, 0.151, 0.2], [q + e, 0.151, 0.2], [q + e, 0.151, 0.471], [q, 0.151, 0.471]], k2); }); }
    function valise(x, Y){ var a = 0, z = 0.24, cu = Y.n ? "#4a7bb0" : "#3f74ad"; Y.poly(x, [[a - 0.28, -0.05, 0.002], [a + 0.36, -0.05, 0.002], [a + 0.36, 0.17, 0.002], [a - 0.28, 0.17, 0.002]], Y.n ? "#000814" : "#2a4a70", 0.18);
      Y.boite(x, a - 0.33, -0.10, z, 0.66, 0.20, 0.44, cu); var k1 = Y.n ? "#1f3a5c" : "#2b5587", k2 = Y.n ? "#1a3250" : "#234a78"; [-0.23, 0.18].forEach(function(u){ var q = a + u, e = 0.05; Y.poly(x, [[q, -0.10, z + 0.441], [q + e, -0.10, z + 0.441], [q + e, 0.10, z + 0.441], [q, 0.10, z + 0.441]], k1); Y.poly(x, [[q, 0.101, z], [q + e, 0.101, z], [q + e, 0.101, z + 0.441], [q, 0.101, z + 0.441]], k2); }); Y.poly(x, [[a - 0.33, 0.102, z + 0.30], [a + 0.33, 0.102, z + 0.30], [a + 0.33, 0.102, z + 0.312], [a - 0.33, 0.102, z + 0.312]], k1); Y.poly(x, [[a + 0.331, -0.10, z + 0.30], [a + 0.331, 0.10, z + 0.30], [a + 0.331, 0.10, z + 0.312], [a + 0.331, -0.10, z + 0.312]], k1); [-0.13, 0.13].forEach(function(u){ Y.poly(x, [[a + u - 0.025, 0.103, z + 0.275], [a + u + 0.025, 0.103, z + 0.275], [a + u + 0.025, 0.103, z + 0.335], [a + u - 0.025, 0.103, z + 0.335]], Y.n ? "#cdb98a" : "#e7c873"); }); var col = Y.n ? "#9fb2cc" : "#2c3a4e"; Y.tige(x, [a - 0.09, 0, z + 0.44], [a - 0.09, 0, z + 0.53], 0.035, col); Y.tige(x, [a + 0.09, 0, z + 0.44], [a + 0.09, 0, z + 0.53], 0.035, col); Y.tige(x, [a - 0.09, 0, z + 0.53], [a + 0.09, 0, z + 0.53], 0.045, col); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), F0 = +fo.value, d = +di.value, an = on ? v.th : +th.value, x = on ? v.x : Math.round(xa * 10) / 10, val = on ? !!v.val : pre.value === "V", fr = !on && pre.value === "F", cs = Math.cos(an * RD), sn = Math.sin(an * RD); if (Math.abs(cs) < 1e-9) cs = 0; if (Math.abs(sn) < 1e-9) sn = 0;
      var Wt = F0 * d * cs, Wx = F0 * x * cs, qu = on && !h[2], yc = G.yc = mob ? 374 : 416, n0 = function(z){ return D.fx(z, 0); };
      Q.fond(ctx, c.W, c.H);
      if (on && !h[0]) question(ctx, W, h[1]); else if (on) Q.head(ctx, W, h[1], h[2], 0.4 + 0.6 * D.u(t, h[0], h[0] + 0.25)); else Q.head(ctx, W, [["Sur " + d + " m : "], [(F0 && cs && D.sg(Wt, 0) === " ≈ " ? "≈ " : "") + n0(Wt) + " J", CW]], !F0 ? ["sans force, pas de travail"] : !cs ? ["force perpendiculaire au déplacement : travail nul", "force perpendiculaire : travail nul"] : cs > 0 ? ["la force aide le mouvement : travail positif"] : ["la force s'oppose au mouvement : travail négatif", "la force freine : travail négatif"]);
      /* vue : la piste presque de face, pour que l'angle de la corde se lise ; cadrage gardé pendant qu'on tire la corde */
      var MT = G.mt = mob ? 0.19 : 0.235, KL = val ? 1.2 : 1.5, A1 = 10 * MT + 0.98, ob2 = {a:D.clamp(orb.a - 0.42, -0.72, 0.68), e:orb.e - 0.12}, at = val ? [0, 0.77 * KL] : fr ? [-0.5 * KL, 0.08 * KL] : [0.53 * KL * cs, (0.20 + 0.10 * sn) * KL], L = F0 * SF, i;
      function cadre(o, EX){ var y1 = Q.vue(1, 0, 0, dk, o), q = EX.map(function(p){ return y1.I(p[0], p[1], p[2]); }), xs = q.map(function(p){ return p[0]; }), ys = q.map(function(p){ return p[1]; }), m = [Math.min.apply(null, xs), Math.max.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, ys)], sc = Math.min((W - 12) / (m[1] - m[0]), (yc - 10 - 104) / (m[3] - m[2])); return [sc, W / 2 - sc * (m[0] + m[1]) / 2, yc - 8 - sc * m[3], m]; }
      var EX = [[A0, -B, 0], [A1, -B, 0], [A1, B, -0.22], [A0, B, -0.22], [0, 0, 1.80], [8 * MT, 0, 1.80], on ? [8 * MT + 1.66, 0, 0.3] : [d * MT + at[0] + (L + 0.16) * cs, 0, at[1] + (L + 0.16) * sn], [on ? 0 : at[0] + (L + 0.16) * Math.min(0, cs), 0, at[1]]];
      if (!prise || !cad || cad.W !== W){ var c0 = cadre({a:-0.42, e:-0.12}, EX), c1 = cadre(ob2, EX), sc = Math.min(c0[0], c1[0]); cad = {W:W, s:sc, x:W / 2 - sc * (c1[3][0] + c1[3][1]) / 2, y:yc - 8 - sc * c1[3][3]}; cad.y -= Math.max(0, (cad.y + sc * c1[3][2] - 104) * 0.35); }
      var Y = G.Y = Q.vue(cad.s, cad.x, cad.y, dk, ob2), a = x * MT; at[0] += a; var tip = [at[0] + L * cs, at[1] + L * sn], poi = [at[0] + (L + 0.13) * cs, at[1] + (L + 0.13) * sn], cf = dk ? "#ffa25c" : CF;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, ["m", Y.S.toFixed(2), Y.CX.toFixed(1), Y.CY.toFixed(1), W].join(), function(z){ Y.socle(z, A0, A1, -B, B, {sol:dk ? "#7c93b3" : "#f4f8fc", ep:0.18});
          Y.poly(z, [[A0 + 0.12, -0.37, 0.001], [A1 - 0.12, -0.37, 0.001], [A1 - 0.12, 0.37, 0.001], [A0 + 0.12, 0.37, 0.001]], dk ? "#4b6285" : "#dfeaf5"); for (var j = 0; j <= 10; j++){ var p = Y.I(j * MT, 0.44, 0.001), q = Y.I(j * MT, j % 2 ? 0.48 : 0.51, 0.001); D.line(z, [p, q], dk ? "#c3d2e6" : "#4b6285", j % 2 ? 1.1 : 1.8); } }, ob2);
        /* traces des patins et distance parcourue */
        if (!val) [-0.17 * KL, 0.17 * KL].forEach(function(b){ var p = Y.I(-0.46 * KL, b, 0.002), q = Y.I(a, b, 0.002); D.line(ctx, [p, q], dk ? "#2f4464" : "#b4c8dd", Math.max(2.4, 0.04 * Y.S)); });
        if (x > 0.02) Y.fleche(ctx, [0, 0.44, 0.004], [a, 0.44, 0.004], mob ? 3 : 4, dk ? "#5fe3b4" : CD);
        var ob = [[-2.3, 0.84], [3.6, 1.0], [6.2, 0.8], [11.6, 1.04]].map(function(z){ return [z[0] * MT, -0.57, function(w){ sapin(w, Y, z[0] * MT, -0.57, z[1]); }]; }).concat([[0, -0.45, function(z){ fanion(z, Y, 0, -0.45, dk ? "#8a97aa" : "#8b9bb0"); }], [d * MT, -0.45, function(z){ fanion(z, Y, d * MT, -0.45, dk ? "#3fbf93" : CD); }], [a, 0.1, function(z){ var g = Y.I(a, 0, 0), K = Q.vue(Y.S * KL, g[0], g[1], dk, ob2); (val ? valise : luge)(z, K); }]]);
        Y.trie(ctx, ob);
        /* corde, angle, composante utile, force */
        if (!fr && !val && F0 >= 0) Y.tige(ctx, [at[0], 0, at[1]], [poi[0], 0, poi[1]], 0.022, dk ? "#d6c6a4" : "#7a6242");
        if (F0 > 0){ if (an > 2){ D.line(ctx, [Y.I(at[0], 0, at[1]), Y.I(at[0] + 0.78, 0, at[1])], dk ? "#c3d2e6" : "#51627a", 1.5, [5, 4]); var P = [], r = 0.42, n = 24; for (i = 0; i <= n; i++){ var g = an * RD * i / n; P.push(Y.I(at[0] + r * Math.cos(g), 0, at[1] + r * Math.sin(g))); } D.line(ctx, P, dk ? "#e6edf7" : "#10305c", 2); }
          if (cs && sn && !qu){ Y.fleche(ctx, [at[0], 0, at[1]], [at[0] + L * cs, 0, at[1]], mob ? 3.4 : 4.6, dk ? "#c98a5c" : "#f0a873"); D.line(ctx, [Y.I(at[0] + L * cs, 0, at[1]), Y.I(tip[0], 0, tip[1])], dk ? "#c98a5c" : "#e39a63", 1.6, [4, 4]); }
          Y.fleche(ctx, [at[0], 0, at[1]], [tip[0], 0, tip[1]], mob ? 4.6 : 6.2, cf); } });
      /* repères en mètres */
      for (i = 0; i <= 10; i += 2){ var gp = Y.I(i * MT, 0.655, 0); D.T(ctx, i + (i === 10 ? " m" : ""), gp[0], gp[1], {s:mob ? 12.5 : 14, w:800, c:D.INK}); }
      var sg = Y.I(a, 0, 0.25); G.s = sg; G.r = 0.45 * KL * Y.S; G.a = Y.I(at[0], 0, at[1]); G.t = fr || on && val ? null : Y.I(poi[0], 0, poi[1]); var Tp = !on && !fr ? G.t : Y.I(tip[0], 0, tip[1]);
      if (!on && !fr){ D.dot(ctx, G.t[0], G.t[1], CF, 8); D.appel(ctx, G.t[0], G.t[1], 10, CF, T0); } if (!on && !roule) D.appel(ctx, sg[0], sg[1], 16, CW, T0 + 0.6);
      /* étiquettes : la force, l'angle, la part utile */
      if (F0 > 0){ if (an > 12){ var mi = an * RD / 2, al = Y.I(at[0] + 0.62 * Math.cos(mi), 0, at[1] + 0.62 * Math.sin(mi)); D.T(ctx, n0(an) + "°", al[0], al[1], {s:mob ? 15 : 17, w:900, c:D.INK, halo:dk ? "#1b2c47" : "#e6f0f9", hw:4}); }
        var up = an > 120, fx = Tp[0] + (up ? -10 : 8), fy = Math.max(96, an > 150 && !fr ? Tp[1] + 33 : Tp[1] - (an < 20 || an > 160 ? 30 : 26) - (!on && !fr ? 5 : 0)), ns = mob ? 18 : 21, tx = n0(F0) + " N"; D.raw(ctx, function(){ ctx.font = "800 15px Mulish, system-ui, sans-serif"; var w2 = ctx.measureText(tx).width, wv = M.w(ctx, "*F*", ns), w = wv + w2 + 28, X0 = D.clamp(fx - w / 2, 8, W - w - 8); ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(20,60,110,.28)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; D.rr(ctx, X0, fy - 15, w, 29, 9); ctx.fillStyle = dk ? "#1b2c47" : "#ffffff"; ctx.fill(); ctx.restore(); M.nomvec(ctx, "F", "", X0 + 10, fy + 2, ns, "=" + cf); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = "800 15px Mulish, system-ui, sans-serif"; ctx.fillStyle = cf; ctx.fillText(tx, X0 + 18 + wv, fy); });
      }
      if (!SFA.studio) orb.conseil(ctx, 92, yc - 18, T0);
      /* carte : le travail en fonction de la position */
      var x0 = 14, w0 = W - 28; Q.carte(ctx, x0, yc, w0, H - yc - 12); var fin = on ? t >= 21.8 : false, txt = fin ? [["480, 416 ou 0 joules"]] : [["travail : "], [qu ? "?" : (D.sg(Wx, 0) === " ≈ " && Math.abs(Wx) > 0.5 ? "≈ " : "") + n0(Wx) + " J", CW]], s1 = mob ? 19 : 22; D.seg(ctx, txt, x0 + 16, yc + 23, s1, "left", 900);
      var xs2 = qu ? "8" : D.nz(x, 1), es = mob ? 13 : 16; if (!fin) D.T(ctx, D.pick(ctx, [n0(F0) + " N × " + xs2 + " m × cos " + n0(an) + "°", n0(F0) + " × " + xs2 + " × cos " + n0(an) + "°"], es, 700, w0 - 46 - D.segW(ctx, txt, s1, 900)), x0 + w0 - 14, yc + 24, {s:es, w:700, c:D.MUT, a:"right"});
      var ng = !on && cs < 0, ym = on ? 500 : Math.max(50, D.nice(F0 * d / 5 + 1e-6) * 5), yl = on ? 250 : ym / 2, pl = D.plot(ctx, {L:x0 + (mob ? 50 : 56), R:x0 + w0 - 18, T:yc + 52, B:H - 46, x0:0, x1:10.6, y0:ng ? -ym : 0, y1:ng ? 0 : ym, xt:[0, 2, 4, 6, 8, 10].map(function(z){ return [z, z + (z === 10 ? " m" : "")]; }), yt:(ng ? [-ym, -yl, 0] : [0, yl, ym]).map(function(z){ return [z, D.nz(z, 1)]; })});
      if (!ng) D.T(ctx, "W (J)", pl.L + 6, pl.T - 4, {s:13, w:700, c:CW, a:"left"}); else { D.line(ctx, [[pl.L, pl.Y(0)], [pl.R, pl.Y(0)]], D.MUT, 1.4); D.T(ctx, "W (J)", pl.L + 6, pl.B - 12, {s:13, w:700, c:CW, a:"left"}); }
      function trait(an, X1, al, nom, dy){ var w = 60 * Math.cos(an * RD); if (Math.abs(w) < 1e-6) w = 0; ctx.save(); ctx.globalAlpha *= al; D.line(ctx, [[pl.X(0), pl.Y(0)], [pl.X(X1), pl.Y(w * X1)]], CW, 3); D.disc(ctx, pl.X(X1), pl.Y(w * X1), 5, CW); ctx.restore(); if (nom) D.T(ctx, nom, pl.X(X1) + 10, pl.Y(w * X1) + dy, {s:mob ? 12.5 : 14, w:800, c:CW, a:"left", halo:true}); }
      if (on){ if (t >= 7.7) trait(30, 8, fin ? 0.9 : 0.35, "30° : 416", 5); if (t >= 14.3) trait(0, 8, fin ? 0.9 : 0.35, "0° : 480", -5); if (fin) trait(90, 8, 0.9, "90° : 0", -11); }
      if (!fin && !v.ar){ if (!on) D.line(ctx, [[pl.X(0), pl.Y(0)], [pl.X(d), pl.Y(Wt)]], dk ? "#5b6f8c" : "#a9bfd6", 1.8, [5, 4]); D.line(ctx, [[pl.X(0), pl.Y(0)], [pl.X(x), pl.Y(Wx)]], CW, 4); D.line(ctx, [[pl.X(x), pl.Y(0)], [pl.X(x), pl.Y(Wx)]], CD, 1.5, [4, 4]); D.dot(ctx, pl.X(x), pl.Y(Wx), CW, 6.5); }
      V.end();
      var f1 = function(z){ return D.nz(z, 1); }; ro.set(0, qu ? "?" : f1(Wt) + " J"); ro.set(1, qu ? "?" : f1(F0 * cs) + " N"); ro.set(2, qu ? "?" : f1(Wx) + " J"); ro.set(3, f1(x) + " m");
      nt(qu ? "La force vaut 60 N et le trajet 8 m, à chaque essai. Seul l'angle entre les deux change." : "W = F × d × cos θ = " + F0 + " × " + d + " × cos " + n0(an) + "°" + D.sg(Wt, 1) + "<b>" + f1(Wt) + " J</b>. " + (!F0 ? "Pas de force, pas de travail." : !cs ? "θ = 90° : F\u20D7 est perpendiculaire au déplacement, donc W = 0." : cs > 0 ? "Seule la part dirigée vers l'avant, F × cos θ" + D.sg(F0 * cs, 1) + f1(F0 * cs) + " N, travaille." : "θ > 90° : la force s'oppose au mouvement, W est négatif."), cs <= 0 && !qu ? "warn" : ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (roule){ xa += dt * 2.5; if (xa >= +di.value){ xa = +di.value; roule = false; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m5-c10-travail> */
})();
