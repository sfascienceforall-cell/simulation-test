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
/* Mathématiques 6e : aides communes aux simulations (chargé d'office avec ce fichier, avant les autres chapitres). */
window.M6 = (function(){
var M = {};
/* canvas à hauteur minimale (téléphone) : ratio hauteur/largeur, mais jamais moins de minH pixels */
M.canvas = function(k, ratio, minH){
  var c = k.canvas(0, {ratio:ratio}); minH = minH || 300;
  Object.defineProperty(c, "ratio", {get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return Math.max(ratio, minH / w); }, set:function(){}});
  c.resize(); return c;
};
M.small = function(c){ return c.W < 470; };
M.fs = function(c, n){ return c.W < 470 ? Math.max(11, n - 0.5) : n; };
M.sup = function(n){ var m={"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","-":"⁻"}; return String(n).split("").map(function(ch){ return m[ch]||ch; }).join(""); };
/* notation scientifique en texte simple (pour le canevas) */
M.sci = function(S, x, d){ if(!isFinite(x)||x===0) return S.fmt(x,d); var e=Math.floor(Math.log10(Math.abs(x))); if(e>=-2&&e<=4) return S.fmt(x,d==null?(Math.abs(x)<10?2:0):d); return S.fmt(x/Math.pow(10,e),d==null?1:d)+"·10"+M6.sup(e); };
M.int = function(x){ return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); };
M.clamp = function(v, a, b){ return Math.max(a, Math.min(b, v)); };
M.ease = function(t){ t = M.clamp(t, 0, 1); return t * t * (3 - 2 * t); };
/* générateur pseudo-aléatoire reproductible */
M.rng = function(seed){ var s = seed >>> 0 || 1; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
/* étiquette / pastille */
M.tag = function(S, c, txt, x, y, color, opt){ opt = opt || {}; S.draw.label(c, txt, x, y, {color:color || S.draw.palette.ink, align:opt.align || "left", size:opt.size || M.fs(c, 12), math:opt.math}); };
M.chip = function(S, c, txt, ok, x, y){ var P = S.draw.palette, col = ok ? P.green : P.amber; S.draw.label(c, txt, x == null ? c.W - 12 : x, y == null ? 20 : y, {color:col, align:"right", size:M.fs(c, 12), weight:800}); };
/* poignée déplaçable */
M.handle = function(S, c, x, y, color, active, r){
  var ctx = c.ctx; r = r || 9; ctx.save();
  ctx.globalAlpha = active ? 0.3 : 0.16; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r + (active ? 9 : 6), 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1;
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r - 3, 0, 6.2832); ctx.fill(); ctx.restore();
};
/* gestion de poignées à la souris ou au doigt : pts() renvoie [{x,y}] en pixels ; move(i, p, phase) ; renvoie {active} */
M.drag = function(c, pts, move, opt){
  opt = opt || {}; var st = {active:-1}, R = opt.r || 24;
  function near(p){ var L = pts(), best = -1, bd = R; for (var i = 0; i < L.length; i++){ if (!L[i]) continue; var d = Math.hypot(L[i].x - p.x, L[i].y - p.y); if (d < bd){ bd = d; best = i; } } return best; }
  c.pointer(function(type, p){
    if (type === "down"){ var i = near(p); if (i >= 0){ st.active = i; move(i, p, "down"); } else if (opt.miss){ opt.miss(p, "down"); } }
    else if (type === "drag"){ if (st.active >= 0) move(st.active, p, "drag"); else if (opt.miss) opt.miss(p, "drag"); }
    else if (type === "up"){ if (st.active >= 0) move(st.active, p, "up"); st.active = -1; if (opt.miss) opt.miss(p, "up"); }
    else if (type === "move"){ c.cv.style.cursor = near(p) >= 0 ? "grab" : (opt.cursor || "default"); }
  });
  return st;
};


/* petites aides d'algèbre linéaire en 3D */
M.cross = function(a,b){ return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]; };
M.dot = function(a,b){ return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]; };
M.eq3 = function(S,a,b,c,d){
  var s="", t=[[a,"x"],[b,"y"],[c,"z"]];
  t.forEach(function(p){ if(p[0]===0) return; var ab=Math.abs(p[0]), co=ab===1?"":S.fmt(ab,0);
    if(s==="") s=(p[0]<0?"−":"")+co+p[1]; else s+=(p[0]<0?" − ":" + ")+co+p[1]; });
  if(s==="") s="0";
  return s+" = "+S.fmt(d,0);
};
M.lin3 = function(S,A,dd){ if(dd===0) return S.fmt(A,0); var co=Math.abs(dd)===1?"":S.fmt(Math.abs(dd),0), term=co+"t"; if(A===0) return (dd<0?"−":"")+term; return S.fmt(A,0)+(dd<0?" − ":" + ")+term; };
M.v3 = function(S,p,d){ return "("+p.map(function(z){ return S.fmt(z,d==null?0:d); }).join(" ; ")+")"; };

/* ====== caméra 3D à perspective (utilisée par les chapitres 4, 5 et 6) ====== */
M.cam3 = function(c, S, o){
  o = o || {};
  var L = o.L || 5, v = {yaw:o.yaw == null ? -0.62 : o.yaw, pitch:o.pitch == null ? 0.42 : o.pitch, L:L, c:c, zoom:o.zoom || 1, dist:(o.dist || 7) * L, handles:null, active:-1, spin:false};
  var P0 = S.draw.palette;
  v.u = function(){ return Math.min(c.W * 1.0, c.H * 1.12) / (2 * L * 1.78) * v.zoom; };
  v.tr = function(p){ var cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), cp = Math.cos(v.pitch), sp = Math.sin(v.pitch), x1 = p[0] * cy - p[1] * sy, y1 = p[0] * sy + p[1] * cy; return [x1, p[2] * cp + y1 * sp, y1 * cp - p[2] * sp]; };
  v.P = function(p){ var t = v.tr(p), s = v.u() * v.dist / (v.dist + t[2]); return {x:c.W / 2 + t[0] * s, y:c.H / 2 + (o.dy || 0) - t[1] * s, d:t[2], s:s}; };
  v.line = function(p, q, col, w, dash){ var a = v.P(p), b = v.P(q); S.draw.line(c, a.x, a.y, b.x, b.y, col, w, dash); };
  v.dot = function(p, r, col){ var q = v.P(p); S.draw.dot(c, q.x, q.y, r, col); return q; };
  v.arrow = function(p, q, col, w){ var a = v.P(p), b = v.P(q); S.draw.arrow(c, a.x, a.y, b.x, b.y, col, w); };
  v.text = function(p, txt, opt){ var q = v.P(p); opt = opt || {}; S.draw.text(c, txt, q.x + (opt.dx || 0), q.y + (opt.dy || 0), opt); };
  /* résolution écran -> espace : on fixe la coordonnée fix (0,1,2) à la valeur val, on cherche les deux autres (Newton) */
  v.pick = function(px, py, fix, val, guess){
    var idx = [0, 1, 2].filter(function(i){ return i !== fix; }), g = guess ? guess.slice() : [0, 0, 0]; g[fix] = val;
    for (var it = 0; it < 14; it++){
      var q = v.P(g), ex = px - q.x, ey = py - q.y; if (Math.abs(ex) + Math.abs(ey) < 0.05) break;
      var h = 0.02, ga = g.slice(), gb = g.slice(); ga[idx[0]] += h; gb[idx[1]] += h;
      var qa = v.P(ga), qb = v.P(gb), a = (qa.x - q.x) / h, b = (qb.x - q.x) / h, cc = (qa.y - q.y) / h, d = (qb.y - q.y) / h, det = a * d - b * cc;
      if (Math.abs(det) < 1e-6) break;
      g[idx[0]] += (d * ex - b * ey) / det; g[idx[1]] += (-cc * ex + a * ey) / det;
      g[idx[0]] = M.clamp(g[idx[0]], -L * 1.5, L * 1.5); g[idx[1]] = M.clamp(g[idx[1]], -L * 1.5, L * 1.5);
    }
    return g;
  };
  /* boîte : sol quadrillé, deux parois du fond, axes gradués */
  v.box = function(opt){
    opt = opt || {}; var ctx = c.ctx, i, t, grid = "#e6eaf1", edge = "#cfd6e1";
    function gl(a, b){ v.line(a, b, grid, 1); }
    var step = opt.step || 1;
    ctx.save();
    var floorZ = v.pitch >= -0.05 ? -L : L;
    for (t = -L; t <= L + 1e-9; t += step){ gl([t, -L, floorZ], [t, L, floorZ]); gl([-L, t, floorZ], [L, t, floorZ]); }
    var wx = v.tr([L, 0, 0])[2] > v.tr([-L, 0, 0])[2] ? L : -L, wy = v.tr([0, L, 0])[2] > v.tr([0, -L, 0])[2] ? L : -L;
    for (t = -L; t <= L + 1e-9; t += step){ gl([wx, t, -L], [wx, t, L]); gl([wx, -L, t], [wx, L, t]); gl([t, wy, -L], [t, wy, L]); gl([-L, wy, t], [L, wy, t]); }
    var cs = [[-L, -L], [L, -L], [L, L], [-L, L]];
    for (i = 0; i < 4; i++){ var a = cs[i], b = cs[(i + 1) % 4]; v.line([a[0], a[1], -L], [b[0], b[1], -L], edge, 1.2); v.line([a[0], a[1], L], [b[0], b[1], L], edge, 1.2); v.line([a[0], a[1], -L], [a[0], a[1], L], edge, 1.2); }
    ctx.restore();
    if (opt.axes === false) return;
    var ax = [[0, "x", "#c0321d"], [1, "y", "#24775a"], [2, "z", "#1f4b9e"]];
    ax.forEach(function(A){
      var a = [0, 0, 0], b = [0, 0, 0]; a[A[0]] = -L; b[A[0]] = L;
      v.line(a, b, A[2], 1.8);
      var tip = v.P(b), tp = [0, 0, 0]; tp[A[0]] = L * 0.93;
      S.draw.arrow(c, v.P(tp).x, v.P(tp).y, tip.x, tip.y, A[2], 1.8);
      var lb = [0, 0, 0]; lb[A[0]] = L * 1.12; var q = v.P(lb); S.draw.text(c, A[1], q.x, q.y, {size:M.fs(c, 14), color:A[2], math:true, weight:700, italic:true});
      if (opt.ticks !== false) for (var k2 = -Math.floor(L); k2 <= Math.floor(L); k2++){ if (!k2 || k2 % 2) continue; var tpp = [0, 0, 0]; tpp[A[0]] = k2; var qq = v.P(tpp); S.draw.text(c, S.fmt(k2, 0), qq.x + (A[0] === 2 ? -11 : 0), qq.y + (A[0] === 2 ? 0 : 11), {size:10, color:"#7b8694", weight:600}); }
    });
  };
  /* plan n·x = d découpé par la boîte : polygone rempli, quadrillé, contour */
  v.planePoly = function(n, d){
    var pts = [], cs = [], i, j;
    for (i = 0; i < 8; i++) cs.push([(i & 1 ? L : -L), (i & 2 ? L : -L), (i & 4 ? L : -L)]);
    function sv(p){ return n[0] * p[0] + n[1] * p[1] + n[2] * p[2] - d; }
    for (i = 0; i < 8; i++) for (j = i + 1; j < 8; j++){ var df = i ^ j; if (df !== 1 && df !== 2 && df !== 4) continue;
      var a = cs[i], b = cs[j], sa = sv(a), sb = sv(b);
      if (Math.abs(sa) < 1e-9) pts.push(a.slice());
      if (Math.abs(sb) < 1e-9) pts.push(b.slice());
      if (sa * sb < -1e-12){ var t = sa / (sa - sb); pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); } }
    var u = []; pts.forEach(function(p){ if (!u.some(function(q){ return Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]) + Math.abs(q[2] - p[2]) < 1e-6; })) u.push(p); });
    if (u.length < 3) return null;
    var ctr = [0, 0, 0]; u.forEach(function(p){ ctr[0] += p[0] / u.length; ctr[1] += p[1] / u.length; ctr[2] += p[2] / u.length; });
    var nn = Math.hypot(n[0], n[1], n[2]), nz = [n[0] / nn, n[1] / nn, n[2] / nn], a0 = Math.abs(nz[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
    var e1 = [nz[1] * a0[2] - nz[2] * a0[1], nz[2] * a0[0] - nz[0] * a0[2], nz[0] * a0[1] - nz[1] * a0[0]], l1 = Math.hypot(e1[0], e1[1], e1[2]); e1 = [e1[0] / l1, e1[1] / l1, e1[2] / l1];
    var e2 = [nz[1] * e1[2] - nz[2] * e1[1], nz[2] * e1[0] - nz[0] * e1[2], nz[0] * e1[1] - nz[1] * e1[0]];
    u.sort(function(p, q){ function ang(r){ var x = [r[0] - ctr[0], r[1] - ctr[1], r[2] - ctr[2]]; return Math.atan2(x[0] * e2[0] + x[1] * e2[1] + x[2] * e2[2], x[0] * e1[0] + x[1] * e1[1] + x[2] * e1[2]); } return ang(p) - ang(q); });
    return {pts:u, ctr:ctr, e1:e1, e2:e2, nz:nz};
  };
  v.plane = function(n, d, col, opt){
    opt = opt || {}; var poly = v.planePoly(n, d); if (!poly) return null;
    var ctx = c.ctx, u = poly.pts; ctx.save();
    ctx.beginPath(); u.forEach(function(p, i){ var q = v.P(p); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.closePath();
    ctx.fillStyle = S.draw.tint(col, opt.alpha == null ? 0.2 : opt.alpha); ctx.fill(); ctx.clip();
    /* quadrillage dans le plan */
    ctx.strokeStyle = S.draw.tint(col, 0.2); ctx.lineWidth = 1; var gs = opt.mesh || 1.25, big = 3 * L;
    [poly.e1, poly.e2].forEach(function(e, w){ var f = w ? poly.e1 : poly.e2; for (var s = -big; s <= big; s += gs){ var o2 = [poly.ctr[0] + f[0] * s, poly.ctr[1] + f[1] * s, poly.ctr[2] + f[2] * s], a = v.P([o2[0] - e[0] * big, o2[1] - e[1] * big, o2[2] - e[2] * big]), b = v.P([o2[0] + e[0] * big, o2[1] + e[1] * big, o2[2] + e[2] * big]); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } });
    ctx.restore(); ctx.save();
    ctx.beginPath(); u.forEach(function(p, i){ var q = v.P(p); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.closePath();
    ctx.strokeStyle = col; ctx.lineWidth = opt.lw || 1.8; ctx.lineJoin = "round"; ctx.stroke(); ctx.restore();
    if (opt.label){ var q = v.P(u[0]); }
    return poly;
  };
  /* droite P + t·u coupée par la boîte */
  v.clipSeg = function(Pt, u){
    var t0 = -1e9, t1 = 1e9;
    for (var i = 0; i < 3; i++){ if (Math.abs(u[i]) < 1e-9){ if (Math.abs(Pt[i]) > L + 1e-9) return null; } else { var a = (-L - Pt[i]) / u[i], b = (L - Pt[i]) / u[i]; if (a > b){ var tt = a; a = b; b = tt; } t0 = Math.max(t0, a); t1 = Math.min(t1, b); } }
    if (t0 >= t1) return null;
    return [[Pt[0] + t0 * u[0], Pt[1] + t0 * u[1], Pt[2] + t0 * u[2]], [Pt[0] + t1 * u[0], Pt[1] + t1 * u[1], Pt[2] + t1 * u[2]]];
  };
  v.seg = function(Pt, u, col, w, dash){ var s = v.clipSeg(Pt, u); if (!s) return null; v.line(s[0], s[1], col, w, dash); return s; };
  /* repère de lecture : pointillés du point vers le plan xOy puis vers l'axe x */
  v.coords = function(p, col){ v.line(p, [p[0], p[1], 0], col, 1.2, [3, 3]); v.line([p[0], p[1], 0], [p[0], 0, 0], col, 1.2, [3, 3]); v.line([p[0], 0, 0], [0, 0, 0], col, 1.2, [3, 3]); };
  v.inBox = function(X){ return Math.abs(X[0]) <= L + 1e-9 && Math.abs(X[1]) <= L + 1e-9 && Math.abs(X[2]) <= L + 1e-9; };
  v.hint = function(txt){ S.draw.text(c, txt || "Glisse pour tourner la vue", 10, c.H - 12, {size:11, color:"#8a95a3", align:"left", weight:600}); };
  /* interactions : rotation à la souris ou au doigt, poignées éventuelles */
  v.attach = function(k, getHandles){
    v.handles = getHandles || null; var last = null;
    c.pointer(function(type, p){
      if (type === "down"){
        v.active = -1; var H = v.handles ? v.handles() : [], bd = 26;
        H.forEach(function(h, i){ var q = v.P(h.p), d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd){ bd = d; v.active = i; } });
        if (v.active < 0) last = p; else last = null;
      } else if (type === "drag"){
        if (v.active >= 0){ var h = v.handles()[v.active], g = v.pick(p.x, p.y, h.fix, h.p[h.fix], h.p); h.set(g); k.redraw(); }
        else if (last){ v.yaw += (p.x - last.x) * 0.011; v.pitch = M.clamp(v.pitch + (p.y - last.y) * 0.011, -1.2, 1.45); last = p; k.redraw(); }
      } else if (type === "up"){ v.active = -1; last = null; }
      else if (type === "move"){ var H2 = v.handles ? v.handles() : [], on = false; H2.forEach(function(h){ var q = v.P(h.p); if (Math.hypot(q.x - p.x, q.y - p.y) < 26) on = true; }); c.cv.style.cursor = on ? "grab" : "move"; }
    });
    var tg = k.toggle("Rotation lente", false, function(on){ v.spin = on; if (on) lp.play(); else lp.pause(); });
    var lp = k.loop(function(dt){ if (!v.spin){ lp.pause(); return; } v.yaw += dt * 0.35; k.redraw(); });
    return v;
  };
  return v;
};
return M;
})();
/* Chapitre 1 : exponentielles et logarithmes */
/* <v8 m6-c01-famille> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la courbe de a^x pivote autour du point (0 ; 1) ; a règle la hauteur en x = 1, la tangente orange donne la pente ln a */
var M = D.M, H = 620;
SFA.sim({
  id:"m6-c01-famille", ch:"c01", tag:"Classique",
  titre:"La famille a^x : croissance ou décroissance ?",
  resume:"Attrape la courbe : la base a change, le sens aussi, mais le point (0 ; 1) ne bouge jamais.",
  but:"Attrape la courbe où tu veux (ou la poignée bleue en x = 1) et monte ou descends : la base a change. Regarde quand la courbe monte, quand elle descend, et le point vert (0 ; 1), qui ne bouge jamais.",
  aRetenir:"Pour a > 0 et a ≠ 1, la courbe de y = a<sup>x</sup> passe toujours par (0 ; 1) et reste au-dessus de l'axe des x. Si a > 1 elle croît, si 0 < a < 1 elle décroît. La pente de la tangente en 0 vaut ln a ; elle vaut exactement 1 pour a = e ≈ 2,718.",
  piege:"a<sup>x</sup> n'est jamais négatif ni nul : l'équation a<sup>x</sup> = −3 n'a aucune solution. Et la base a = 1 donne la droite constante y = 1, ce n'est pas une « vraie » exponentielle.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, drag = null, wake = 5, E1 = Math.E, v = 2, ex = false;
    var a = k.slider("Base a", 0.2, 4, 0.05, 2, "", function(){ ex = false; stop(); }), tg = k.toggle("Montrer la tangente en (0 ; 1)", true, stop), sy = k.toggle("Montrer la courbe de base 1/a (symétrique)", false, stop), ee = k.toggle("Comparer avec e^x (a = e)", false, stop);
    k.button("Choisir a = e", function(){ stop(); ex = true; a.set(2.7); lire(); render(); }, true);
    var demo = D.demo(k, function(){ ex = false; drive(0); }), ro = k.readouts(["Sens", "Pente en 0 (ln a)", "Valeur en x = 2", "Valeur en x = −1"]), nt = D.note(k);
    function lire(){ v = ex ? E1 : +a.value; }
    function stop(){ if (demo.on){ ex = Math.abs(v - E1) < 1e-6; a.set(Math.round(v * 20) / 20); } demo.stop(); lire(); wake = 2; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v = va(t, [[8, 2], [9.8, 0.5], [13.8, 0.5], [17, 4], [17.4, 4], [19, E1], [23.6, E1]]); if (t >= 23.6) v = 2; a.set(Math.round(v * 20) / 20); }
    var TI = [[0, [["La courbe "], ["*a*", "BL"], ["^{*x*} monte-t-elle toujours ?"]]],
      [3.4, [["*a* = 2", "BL"], [" : elle monte"]], ["un pas à droite, et la hauteur double"]],
      [8, [["On diminue "], ["*a*", "BL"]]],
      [9.9, [["*a* = 0,5", "BL"], [" : elle descend"]], ["un pas à droite, et la hauteur est divisée par 2", "à chaque pas, la hauteur est divisée par 2"]],
      [13.8, [["Toujours par "], ["(0 ; 1)", "VE"]], ["quelle que soit la base, *a*^{0} = 1"]],
      [19, [["*a* = e", "BL"], [" : "], ["pente 1", "OR"], [" au départ"]], ["e ≈ 2,718 : en (0 ; 1), la courbe monte à 45°", "e ≈ 2,718 : elle part à 45°"]],
      [23.6, [["Non : si "], ["*a* < 1", "BL"], [", elle descend"]], ["si *a* > 1, elle monte"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, x, hit = false; if (!A) return; wake = 6; x = A.ix(p.x);
      var h = G.h, dh = h ? Math.hypot(p.x - h[0], p.y - h[1]) : 99; if (dh < 26) hit = "h"; else if (Math.abs(x) > 0.35 && p.x > A.L - 6 && p.x < A.R + 6 && Math.abs(p.y - A.Y(Math.pow(v, x))) < 22) hit = "c";
      if (type === "move"){ c.cv.style.cursor = hit ? "grab" : "default"; return; } if (type === "down" && hit){ stop(); drag = hit === "h" ? 1 : x; ex = false; }
      if (type === "drag" && drag !== null){ var y = Math.max(0.03, A.iy(p.y)); ex = false; a.set(D.clamp(Math.round(Math.pow(y, 1 / drag) * 20) / 20, 0.2, 4)); lire(); } if (type === "up") drag = null; render(); });
    function nb(z){ return Math.abs(z - E1) < 1e-6 ? "e" : D.nz(z, 2); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, m = Math.log(v), plat = Math.abs(v - 1) < 1e-9, up = v > 1, fin = on && t >= 23.6, f = function(x){ return Math.pow(v, x); }, al = function(a0, a1, z0, z1){ return Math.min(D.u(t, a0, a1), 1 - D.u(t, z0, z1)); }, part = function(o, fx){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= o; fx(); ctx.restore(); } };
      M.page(ctx, W, H); var ten = on ? D.u(t, h[0], h[0] + 0.3) : 1;
      if (on) M.head(ctx, W, h[1], h[2], h[0] ? ten : 1); else M.head(ctx, W, [["*a* = " + nb(v), "BL"], [plat ? " : elle reste plate" : up ? " : elle monte" : " : elle descend"]], plat ? "1 à n'importe quelle puissance vaut 1" : ["un pas à droite : la hauteur est multipliée par " + (ex ? "2,718" : D.nz(v, 2)), "à chaque pas, hauteur × " + (ex ? "2,718" : D.nz(v, 2))]);
      /* l'équation ; dessous, la pente en 0 */
      var tang = on ? al(19, 19.5, 23.2, 23.6) : tg.value ? 1 : 0, es = mob ? 38 : 44;
      M.eq(ctx, on && (t < 3.4 || fin) ? [["*y* = "], ["*a*", "BL"], ["^{*x*}"]] : [["*y* = "], [nb(v), "BL"], ["^{*x*}"]], W / 2, 109, {s:es, mx:W - 40});
      if (tang) part(tang, function(){ M.eq(ctx, [["pente en 0 = ", "OR"], ["ln " + nb(v), "OR"], [(ex || on || plat ? " = " : " ≈ ") + D.nz(m, 2), "OR"]], W / 2, 154, {s:mob ? 19 : 21, mx:W - 40}); });
      var U = Math.min((W - 52) / 8, 54), cx = W / 2, B = H - 76, y1m = Math.min(9.3, (B - 192) / U), A = G.A = M.axes(ctx, {L:cx - 4 * U, R:cx + 4 * U, T:B - y1m * U, B:B, x0:-4, x1:4, y0:0, y1:y1m, quad:true, xt:[-3, -2, -1, 1, 2, 3].map(function(z){ return [z, D.fx(z, 0)]; }), yt:[1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function(z){ return z < y1m - 0.2; }).map(function(z){ return [z, z % 2 || (z === 2 && !fin && (Math.abs(v - 0.5) < 0.12 || v < 0.3 || (!on && sy.value && v > 3.3))) ? null : D.fx(z, 0)]; }), nx:"*x*", ny:"*y*"});
      M.T(ctx, "0", A.X(0), A.B + 15, {s:14.5, c:"GR", a:"center"}); G.h = null;
      /* éventail des courbes déjà vues pendant le balayage */
      if (on && t > 13.8 && t < 19) [0.5, 0.65, 0.8, 1, 1.3, 1.7, 2.2, 3, 4].forEach(function(z){ if (t > 17 || z < v + 1e-6) part(1 - D.u(t, 17.6, 19), function(){ M.courbe(ctx, function(x){ return Math.pow(z, x); }, A, -4, 4, M.pale(ctx, "EN", 0.72), 1.3); }); });
      if (!on && sy.value && !plat){ M.courbe(ctx, function(x){ return Math.pow(1 / v, x); }, A, -4, 4, "GR", 1.8, [5, 4]); }
      if (!on && ee.value && !ex) M.courbe(ctx, Math.exp, A, -4, 4, "EN", 1.6, [2, 4]);
      if (fin){ M.courbe(ctx, function(x){ return Math.pow(0.5, x); }, A, -4, 4, "EN", 3); }
      M.courbe(ctx, f, A, -4, 4, "EN", 3);
      /* tangente et son triangle : 1 vers la droite, ln a vers le haut */
      if (tang && !plat) part(tang, function(){ M.courbe(ctx, function(x){ var y = 1 + m * x; return y < -0.02 ? NaN : y; }, A, -4, 4, "OR", 2); var x0 = m > 0 ? 2 : -2, y0 = 1 + m * x0, y1 = y0 + m, xv = m > 0 ? x0 + 1 : x0, yh = m > 0 ? y0 : y1; M.line(ctx, [[A.X(x0), A.Y(yh)], [A.X(x0 + 1), A.Y(yh)]], "OR", 1.3, [4, 3]); if (Math.abs(m) * U > 5) M.fl(ctx, A.X(xv), A.Y(y0), A.X(xv), A.Y(y1), "OR", 2, 8);
        M.T(ctx, "1", A.X(x0 + 0.5), A.Y(yh) + 13, {s:16, c:"OR", a:"center"}); M.T(ctx, (m > 0 ? "+" : "") + D.nz(m, 2), A.X(xv) + (m > 0 ? (mob ? 5 : 8) : -8), (A.Y(y0) + A.Y(y1)) / 2, {s:17, c:"OR", a:m > 0 ? "left" : "right"}); });
      else if (tang) M.line(ctx, [[A.X(-4), A.Y(1)], [A.X(4), A.Y(1)]], "OR", 3, [9, 7]);
      /* escalier : un pas à droite, la hauteur est multipliée par a */
      var esc = on ? Math.max(al(3.4, 3.8, 7.7, 8), al(9.9, 10.3, 13.5, 13.8)) : tg.value || plat ? 0 : 1; if (esc) part(esc, function(){ var i, z, n = 0, u0 = on ? (t < 8 ? t - 3.6 : t - 10.1) : 9; for (i = up ? 0 : -2; i < (up ? 2 : 1); i++){ z = f(i + 1); var q = D.clamp(u0 / 0.9 - n * 1.1, 0, 1); n++; if (Math.max(z, f(i)) > y1m || q <= 0) continue; var q1 = Math.min(1, q * 2), q2 = Math.max(0, q * 2 - 1); M.line(ctx, [[A.X(i), A.Y(f(i))], [A.X(i + q1), A.Y(f(i))]], "BL", 1.6, [4, 3]); if (q2 > 0){ var ye = D.lerp(f(i), z, q2); if (Math.abs(ye - f(i)) * U > 5) M.fl(ctx, A.X(i + 1), A.Y(f(i)), A.X(i + 1), A.Y(ye), "BL", 2.4, 9); if (q2 > 0.6) M.T(ctx, v === 0.5 ? "÷ 2" : "× " + D.nz(v, 2), A.X(i + 1) + 9, A.Y((f(i) + z) / 2), {s:18, c:"BL"}); } } });
      /* le point qui parcourt la courbe de gauche à droite */
      function court(g, per, t0){ var r = ((t - t0) / per) % 1, x = D.lerp(-3.9, 3.9, r), y = g(x), o = Math.min(1, r * 8, (1 - r) * 8); if (y < y1m - 0.05) part(o, function(){ M.pt(ctx, A.X(x), A.Y(y), "EN", 6); }); }
      if (on && t < 3.4) court(f, 4.2, -0.6); if (fin){ court(f, 3.4, 23.6); court(function(x){ return Math.pow(0.5, x); }, 3.4, 23.6); M.T(ctx, "*a* = 2", A.X(1.9), A.Y(3) , {s:20, c:"BL"}); M.T(ctx, "*a* = 0,5", A.X(-1.9), A.Y(3), {s:20, c:"BL", a:"right"}); }
      /* le point fixe */
      M.pt(ctx, A.X(0), A.Y(1), "VE", 7); if (!fin) M.T(ctx, "(0 ; 1)", A.X(0) - 12, A.Y(1) + (up ? -17 : 14), {s:18, c:"VE", a:"right"}); if (on && t > 13.8 && t < 19) M.poi(ctx, A.X(0), A.Y(1), "VE", 8, T0);
      /* poignée : la hauteur en x = 1 vaut a */
      if (!on){ var X = A.X(1), Y = A.Y(v); M.line(ctx, [[X, A.Y(0)], [X, Y]], "BL", 1.5, [4, 3]); M.poi(ctx, X, Y, "BL", 8, drag === null ? T0 : null); G.h = [X, Y]; M.T(ctx, "*a* = " + nb(v), up ? X + 9 : X + 15, up ? A.Y(0.42) : Y - 13, {s:18, c:"BL"}); if (ee.value && !ex && Math.abs(v - E1) > 0.25) M.T(ctx, "e^{*x*}", A.X(v > E1 ? 1.95 : 1.62) + (v > E1 ? 4 : -12), A.Y(v > E1 ? 5.9 : 5.6), {s:17, a:v > E1 ? "left" : "right"}); if (sy.value && !plat){ var xb = Math.min(3.3, Math.log(5.3) / Math.abs(m)), yb = Math.exp(Math.abs(m) * xb); M.T(ctx, "base 1/*a*", A.X(up ? -xb : xb) + (xb > 2.4 ? (up ? 12 : -12) : up ? -12 : 12), A.Y(yb) - (xb > 2.4 ? 12 : 0), {s:16, c:"GR", a:(up ? 1 : 0) ^ (xb > 2.4 ? 1 : 0) ? "right" : "left"}); } }
      M.leg(ctx, W, H - 26, [["*a* : base", "BL"], ["pente en 0", "OR"], ["point fixe", "VE"]], mob ? 15 : 16); V.end();
      var R = function(z){ return D.fx(z, 3); }; ro.set(0, on && t < 3.4 ? "?" : plat ? "constante" : up ? "croît" : "décroît"); ro.set(1, R(m)); ro.set(2, R(v * v)); ro.set(3, R(1 / v));
      nt(plat ? "a = 1 : la courbe est la droite y = 1 et la pente en 0 est nulle. Ce n'est pas une vraie exponentielle." : Math.abs(v - E1) < 1e-6 ? "a = e ≈ 2,718 : c'est la seule base dont la pente en (0 ; 1) vaut exactement 1." : up ? "a > 1 : la fonction croît. La pente en (0 ; 1) vaut ln a" + D.sg(m, 2) + D.fx(m, 2) + ", positive." : "0 < a < 1 : la fonction décroît. La pente en (0 ; 1) vaut ln a" + D.sg(m, 2) + D.fx(m, 2) + ", négative. La courbe s'approche de l'axe des x sans le toucher.", plat ? "warn" : ""); }
    k.draw(function(){ if (!demo.on) lire(); wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag !== null) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c01-famille> */

/* <v8 m6-c01-reciproque> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : une feuille quadrillée que l'on plie en deux le long de y = x ; la courbe de a^x se pose sur celle du logarithme */
var H = 620, X0 = -2.6, X1 = 5.4, R2 = Math.SQRT2;
SFA.sim({
  id:"m6-c01-reciproque", ch:"c01", tag:"Classique",
  titre:"Exponentielle et logarithme : deux courbes en miroir",
  resume:"Plie la feuille le long de y = x : la courbe de a^x se pose exactement sur celle de log_a(x).",
  but:"Glisse le point P sur la courbe bleue (ou Q sur la verte) : les deux bougent en miroir, abscisse et ordonnée échangées. Attrape le coin en haut à gauche et plie la feuille le long de la droite y = x : la courbe bleue se pose sur la verte.",
  aRetenir:"y = log<sub>a</sub>(x) signifie a<sup>y</sup> = x. Les courbes de a<sup>x</sup> et de log<sub>a</sub>(x) sont symétriques par rapport à la droite y = x : si P(t ; a<sup>t</sup>) est sur l'une, Q(a<sup>t</sup> ; t) est sur l'autre. Le logarithme n'existe que pour x > 0.",
  piege:"Le domaine de log<sub>a</sub> est ]0 ; +∞[ : on ne peut pas prendre le logarithme d'un nombre négatif ou nul. Et log<sub>a</sub>(x) n'est pas 1/a<sup>x</sup> : c'est la réciproque, pas l'inverse.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = null, wake = 5, L3 = Math.log(3) / Math.log(2);
    var base = k.select("Base", [["2", "a = 2"], ["e", "a = e (logarithme népérien)"], ["10", "a = 10 (logarithme décimal)"], ["0.5", "a = 1/2"]], "2", stop), ts = k.slider("Abscisse t de P", -3, 3, 0.05, 1, "", stop);
    k.button("Plier le long de y = x", function(){ stop(); dir = fold > 0.5 ? -1 : 1; if (fold > 0 && fold < 1) dir = -dir; }, true);
    var demo = D.demo(k, function(){ base.set("2"); dir = 0; drive(0); }), ro = k.readouts(["P (t ; a^t)", "Q (a^t ; t)", "log_a(a^t)", "Domaine de log"]), nt = D.note(k), fold = 0, dir = 0, tt = 1, ink = 1;
    function B(){ return base.value === "e" ? Math.E : +base.value; }
    function stop(){ if (demo.on){ demo.stop(); ts.set(Math.round(tt * 20) / 20); if (fold > 0) dir = -1; } demo.stop(); ink = 1; tt = +ts.value; wake = 3; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ tt = va(t, [[0, -1.6], [2.5, L3], [16.2, L3], [18, -1.5], [20.4, 2.2], [21.8, L3]]); fold = va(t, [[7.3, 0], [9.3, 1], [10.5, 1], [11.9, 0]]); ink = t < 9.3 ? 0 : D.u(t, 9.3, 10.4); ts.set(Math.round(tt * 20) / 20); }
    var BL = D.BLUE, VE = D.GREEN, TI = [[0, "2 puissance combien donne 3 ?", ""],
      [3.3, [["2^{1,58}", BL], [" ≈ 3"]], ["on part de 3 et on lit la courbe à l'envers", "on lit la courbe à l'envers"]],
      [7.3, "On plie la feuille en deux", ["le pli suit la droite y = x"]],
      [11.9, [["La courbe verte", VE], [" répond tout de suite"]], ["on entre 3, elle donne 1,58 : c'est le logarithme", "on entre 3, elle donne 1,58"]],
      [16.2, "Chaque point a son reflet", ["il suffit d'échanger x et y"]],
      [21.8, [["log_{2}(3) ≈ 1,58", VE], [" : réponse trouvée"]], ["le logarithme répond à « 2 puissance combien ? »", "log₂ répond à « 2 puissance combien ? »"]]];
    /* ---- pli : d le long de y = x, e vers le coin en haut à gauche ; renvoie la position à l'écran ---- */
    function plan(W){ var mob = W < 420, a = mob ? W - 28 : Math.min(W - 60, 432), L = (W - a) / 2, U = a / (X1 - X0), T = 106; return {a:a, L:L, T:T, U:U, X:function(x){ return L + (x - X0) * U; }, Y:function(y){ return T + a - (y - X0) * U; }, mob:mob}; }
    function F(P, x, y, th){ if (th <= 0 || y <= x) return [P.X(x), P.Y(y), 0]; var d = (x + y) / R2, e = (y - x) / R2, z = e * Math.sin(th), q = e * Math.cos(th), s = 1 / (1 - z / 40), cx = P.L + P.a / 2, cy = P.T + P.a / 2, sx = P.X((d - q) / R2), sy = P.Y((d + q) / R2) - 0.27 * z * P.U; return [cx + (sx - cx) * s, cy + (sy - cy) * s, z]; }
    c.pointer(function(type, q){ var p = V.pt(q), P = G.P, x, y, a = B(); if (!P) return; wake = 6; x = X0 + (p.x - P.L) / P.U; y = X0 + (P.T + P.a - p.y) / P.U; var k0 = F(P, X0, X1, fold * Math.PI), coin = Math.hypot(p.x - k0[0] - (fold > 0.5 ? -10 : 10), p.y - k0[1] - (fold > 0.5 ? -10 : 10)) < 34, ins = x > X0 && x < X1 && y > X0 && y < X1;
      if (type === "move"){ c.cv.style.cursor = coin || ins ? "grab" : "default"; return; }
      if (type === "down"){ if (coin){ stop(); dir = 0; drag = "coin"; } else if (ins){ stop(); var fq = Math.pow(a, tt); drag = Math.hypot(x - fq, y - tt) < Math.hypot(x - tt, y - fq) ? "Q" : "P"; } }
      if (drag === "coin" && type !== "up"){ var e = (y - x) / R2, em = (X1 - X0) / R2; fold = Math.acos(D.clamp(e / em, -1, 1)) / Math.PI; }
      else if (drag && type !== "up"){ if (fold > 0) dir = -1; ts.set(D.clamp(Math.round((drag === "P" ? x : y) * 20) / 20, -3, 3)); tt = +ts.value; }
      if (type === "up"){ if (drag === "coin") dir = fold > 0.5 ? 1 : -1; drag = null; } render(); });
    function flog(){ return {"2":"log_{2}", "e":"ln", "10":"log", "0.5":"log_{1/2}"}[base.value]; } function fexp(u){ return {"2":"2", "e":"e", "10":"10", "0.5":"0,5"}[base.value] + "^{" + u + "}"; }
    function nb(z){ return D.nz(z, Math.abs(z) < 0.1 && Math.abs(z) > 1e-9 ? 3 : 2); } function sg(z){ return D.sg(z, Math.abs(z) < 0.1 ? 3 : 2); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), P = G.P = plan(W), a = B(), dk = D.dk(ctx), fy = Math.pow(a, tt), th = fold * Math.PI, X = P.X, Y = P.Y, U = P.U, plie = fold > 0.0005, mob = P.mob, f = function(x){ return Math.pow(a, x); }, g = function(x){ return x > 0 ? Math.log(x) / Math.log(a) : NaN; };
      var pap = dk ? "#1b2a42" : "#ffffff", gr = dk ? "rgba(140,170,215,.20)" : "rgba(40,80,130,.13)", bord = dk ? "#3d5475" : "#c9d3df";
      if (on) D.head(ctx, W, h[1], h[2], null, h[0] ? D.u(t, h[0], h[0] + 0.3) : 1); else D.head(ctx, W, plie ? (fold > 0.995 ? "Les deux courbes se superposent" : "La feuille se plie le long de y = x") : [["P (" + nb(tt) + " ; " + nb(fy) + ")", BL], ["  ↔  "], ["Q (" + nb(fy) + " ; " + nb(tt) + ")", VE]], plie ? ["ce qui est au-dessus de y = x se pose sur ce qui est dessous", "le dessus se pose sur le dessous"] : ["abscisse et ordonnée échangées : Q est le reflet de P", "x et y échangés : Q est le reflet de P"]);
      function poly(L){ ctx.beginPath(); L.forEach(function(q, i){ ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); }
      var A0 = [X(X0), Y(X0)], A1 = [X(X1), Y(X1)], BD = [X(X1), Y(X0)], HG = [X(X0), Y(X1)];
      /* table, ombre et feuille (la moitié basse seule quand la feuille est pliée) */
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.55)" : "rgba(25,50,85,.24)"; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8; poly(plie ? [A0, A1, BD] : [A0, HG, A1, BD]); ctx.fillStyle = pap; ctx.fill(); ctx.restore(); ctx.strokeStyle = bord; ctx.lineWidth = 1; ctx.stroke(); if (plie){ ctx.save(); ctx.setLineDash([3, 5]); poly([A0, HG, A1]); ctx.strokeStyle = bord; ctx.stroke(); ctx.restore(); } });
      /* contenu d'une moitié : haut = vrai → côté du coin plié */
      function moitie(haut, ang){ var i, z, M = function(x, y){ return F(P, x, y, ang); }, al = ang > 1.86 ? 0.55 : 1;
        function seg(x0, y0, x1, y1, col, w, dash){ D.line(ctx, [M(x0, y0), M(x1, y1)], col, w, dash); }
        D.raw(ctx, function(){ for (i = Math.ceil(X0); i < X1; i++){ if (i === 0) continue; if (haut){ seg(i, i, i, X1, gr, 1); seg(X0, i, i, i, gr, 1); } else { seg(i, X0, i, i, gr, 1); seg(i, i, X1, i, gr, 1); } } });
        ctx.save(); ctx.globalAlpha *= al; var ga = dk ? "#8fa3c0" : "#5f6b7a"; if (haut){ D.arrow(ctx, M(0, 0)[0], M(0, 0)[1], M(0, X1 - 0.12)[0], M(0, X1 - 0.12)[1], ga, 1.5, 9); seg(X0, 0, 0, 0, ga, 1.5); } else { D.arrow(ctx, X(0), Y(0), X(X1 - 0.12), Y(0), ga, 1.5, 9); seg(0, X0, 0, 0, ga, 1.5); } ctx.restore();
        function courbe(fn, col, w, dash, x1, par){ var L = [], x, y, n = 260; function pose(){ if (L.length > 1) D.line(ctx, L, col, w, dash); L = []; } for (i = 0; i <= n; i++){ z = D.lerp(X0, x1, i / n); x = par ? f(z) : z; y = par ? z : fn(z); if (!isFinite(y) || y > X1 + 0.02 || y < X0 - 0.02 || x > X1 + 0.02 || x < X0 || (haut ? y < x : y > x)){ pose(); continue; } L.push(M(x, y)); } pose(); }
        ctx.save(); ctx.globalAlpha *= al; courbe(f, BL, 3.6, null, X1); if (ink > 0){ ctx.globalAlpha *= 1; courbe(null, VE, 3.6, null, D.lerp(X0, X1, ink), 1); } ctx.restore(); }
      function clipper(L, fn){ ctx.save(); poly(L); ctx.clip(); fn(); ctx.restore(); }
      clipper([A0, A1, BD], function(){ moitie(false, 0); }); if (!plie) clipper([A0, HG, A1], function(){ moitie(true, 0); });
      /* graduations */
      var vP = fy < X1 && fy > X0 && tt > X0, lp = "P (" + nb(tt) + " ; " + nb(fy) + ")", lq = "Q (" + nb(fy) + " ; " + nb(tt) + ")", sl = mob ? 14.5 : 16, wl = D.tw(ctx, lp, sl, 800) / 2 + 12, noms = vP && !plie && (!on || t > 16.3 && t < 21.8), BO = [], LP = pose(X(tt), Y(fy), a > 1 ? -1 : 1, -1, f), LQ = pose(X(fy), Y(tt), a > 1 ? 1 : -1, 1, g);
      /* place d'un nom : à côté du point, du côté libre de la courbe ; sinon au-dessus (ou au-dessous) de toute la portion qu'il couvre */
      function pose(px, py, dx, dy, fn){ var cx = px + dx * (wl + 1), y = py + dy * 13, v1, v2; if (cx - wl < A0[0] - 4 || cx + wl > A1[0] + 4){ cx = D.clamp(px, A0[0] + wl, A1[0] - wl); v1 = fn(X0 + (cx - wl + 8 - P.L) / U); v2 = fn(X0 + (cx + wl - 8 - P.L) / U); [v1, v2].forEach(function(z){ if (isFinite(z)) y = dy < 0 ? Math.min(y, Y(z) - 13) : Math.max(y, Y(z) + 14); }); y = dy < 0 ? Math.min(y, py - 20) : Math.max(y, py + 22); } if (dy > 0 && Math.abs(y - Y(0)) < 14){ cx = D.clamp(px, A0[0] + wl, A1[0] - wl); y = py - 21; } return [cx, D.clamp(y, HG[1] + 13, A0[1] - 12)]; }
      function libre(x, y, w2){ return !BO.some(function(b){ return Math.abs(x - b[0][0]) < b[1] + w2 && Math.abs(y - b[0][1]) < b[2]; }); }
      if (noms) BO.push([LP, wl, 20], [LQ, wl, 20]); if (vP) BO.push([[X(tt), Y(fy)], 15, 15], [[X(fy), Y(tt)], 15, 15]); if (on && t < 7.3) BO.push([[X(0) - 20, Y(3)], 22, 14], [[X(L3), Y(0) + 15], 30, 14]); if (on && (t > 11.9 && t < 16.3 || t > 21.8)) BO.push([[X(3), Y(0) + 15], 16, 14], [[X(0) - 27, Y(L3)], 40, 20]);
      function gradue(z, x, y){ if (!libre(x, y, 4)) return; D.T(ctx, D.fx(z, 0), x, y, {s:13, w:700, c:D.MUT}); }
      if (!plie) [-2, -1, 1, 2, 3, 4, 5].forEach(function(z){ if (mob && Math.abs(z) % 2 && z !== 3) return; if (z !== 1) gradue(z, X(0) - 12, Y(z)); gradue(z, X(z), Y(0) + 14); });
      if (!plie && libre(A1[0] - 12, Y(0) - 14, 6)) D.T(ctx, "x", A1[0] - 12, Y(0) - 14, {s:15, w:800}); if (!plie && libre(X(0) + 14, HG[1] + 14, 8)) D.T(ctx, "y", X(0) + 14, HG[1] + 14, {s:15, w:800});
      /* le pli : droite y = x */
      D.line(ctx, [A0, A1], dk ? "#b69cff" : D.VI, 2, [8, 6]); function nomxy(){ var g = fold > 0.62; D.T(ctx, "y = x", X(4.15) + (g ? -14 : 12), Y(4.15) + (g ? -15 : 15), {s:mob ? 14 : 15.5, w:800, c:D.VI, a:g ? "right" : "left"}); } if (!plie) nomxy();
      /* noms des courbes */
      var xe = D.clamp(Math.log(X1) / Math.log(a), X0, X1), dpl = Math.abs(fy - 4.9) < 1.5; var sn = mob ? 15 : 17, ng = "y = " + flog() + "(x)", xg = A1[0] - 10 - D.tw(ctx, ng, sn, 800), gg = g(X0 + (xg - P.L) / U), g9 = g(5.2); if (!plie && !dpl && libre(X(xe) + 40, HG[1] + 17, 26)) D.T(ctx, "y = " + fexp("x"), X(xe) + 14, HG[1] + 17, {s:sn, w:800, c:BL, a:"left"});
      var yg = gg > 1 ? Y(gg) + 18 : Y(Math.max(gg, g9)) - 17; if (ink >= 1 && !plie && libre(xg + 40, yg, 40)) D.T(ctx, ng, xg, yg, {s:sn, w:800, c:VE, a:"left"});
      /* lectures et points */
      var al = function(a0, a1, z0, z1){ return Math.min(D.u(t, a0, a1), 1 - D.u(t, z0, z1)); }, part = function(o, fx){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= o; fx(); ctx.restore(); } };
      function puce(tx, x, y, col, d){ D.tag(ctx, tx, x, y, {s:mob ? 14 : 15, c:col, bg:dk ? D.mix(D.nt(ctx, col).length === 7 ? D.nt(ctx, col) : "#2f5f9e", "#0d1421", 0.5) : col}); }
      var OR = "#b8560c"; if (on){ part(1 - D.u(t, 7, 7.3), function(){ var q = D.ease(D.u(t, 0.2, 1.4)); D.line(ctx, [[X(0), Y(3)], [D.lerp(X(0), X(L3), q), Y(3)]], OR, 2.2, [6, 4]); puce("3", X(0) - 20, Y(3), OR); if (t > 2.5) { var w = D.ease(D.u(t, 2.5, 3.1)); D.line(ctx, [[X(L3), Y(3)], [X(L3), D.lerp(Y(3), Y(0), w)]], BL, 2.4, [6, 4]); if (w > 0.98) puce("1,58", X(L3), Y(0) + 15, BL); } });
        part(Math.max(al(11.8, 11.9, 16, 16.3), D.u(t, 21.8, 22.2)), function(){ var w = t > 20 ? 1 : D.ease(D.u(t, 11.9, 12.4)), w2 = t > 20 ? 1 : D.ease(D.u(t, 12.4, 12.9)); D.line(ctx, [[X(3), Y(0)], [X(3), D.lerp(Y(0), Y(L3), w)]], OR, 2.2, [6, 4]); D.line(ctx, [[X(3), Y(L3)], [D.lerp(X(3), X(0), w2), Y(L3)]], VE, w2 > 0 ? 2.4 : 0.01, [6, 4]); puce("3", X(3), Y(0) + 15, OR); if (w2 > 0.98) puce("1,58", X(0) - 27, Y(L3), VE); }); }
      var pq = on ? Math.max(al(16.3, 16.7, 21.5, 21.8), 0) : plie ? 0 : 1; if (vP) part(pq, function(){ var mx = (tt + fy) / 2; D.line(ctx, [[X(tt), Y(fy)], [X(fy), Y(tt)]], dk ? "#b69cff" : D.VI, 2, [3, 4]); if (!on){ D.line(ctx, [[X(tt), Y(fy)], [X(tt), Y(0)]], D.rgba(BL, 0.55), 1.4, [3, 4]); D.line(ctx, [[X(fy), Y(tt)], [X(fy), Y(0)]], D.rgba(VE, 0.6), 1.4, [3, 4]); } D.disc(ctx, X(mx), Y(mx), 3.5, D.VI); });
      if (vP && ink >= 1 && !plie && (!on || t > 11.9)){ if (!on) D.appel(ctx, X(fy), Y(tt), 8, VE, T0 + 0.5); D.dot(ctx, X(fy), Y(tt), VE, 7.5); } if (vP && !plie){ if (!on) D.appel(ctx, X(tt), Y(fy), 8, BL, T0); D.dot(ctx, X(tt), Y(fy), BL, 7.5); }
      if (noms){ D.T(ctx, lp, LP[0], LP[1], {s:sl, w:800, c:BL, halo:dk ? pap : true}); D.T(ctx, lq, LQ[0], LQ[1], {s:sl, w:800, c:VE, halo:dk ? pap : true}); }
      /* la moitié pliée, en relief */
      if (plie){ var C = F(P, X0, X1, th), e1 = (X1 - X0) / R2, zc = e1 * Math.sin(th), ob = [P.X((2 * 1.4 / R2 - e1 * Math.cos(th)) / R2), P.Y((2 * 1.4 / R2 + e1 * Math.cos(th)) / R2)]; var verso = th > 1.86;
        ob = [A0[0] + P.a / 2 - e1 * Math.cos(th) / R2 * U, A0[1] - P.a / 2 - e1 * Math.cos(th) / R2 * U]; D.raw(ctx, function(){ ctx.save(); ctx.filter = "blur(" + (2 + zc * 1.6).toFixed(1) + "px)"; ctx.globalAlpha = 0.24 * (1 - zc / 14); poly([A0, [ob[0] + 6, ob[1] + 8], A1]); ctx.fillStyle = dk ? "#000814" : "#1b3454"; ctx.fill(); ctx.restore();
          poly([A0, C, A1]); ctx.save(); ctx.globalAlpha = verso ? (fold > 0.97 ? 0.80 : 0.90) : 1; var mi = [(A0[0] + A1[0]) / 2, (A0[1] + A1[1]) / 2], sb = Math.sin(th); ctx.fillStyle = D.lin(ctx, mi[0], mi[1], C[0], C[1], dk ? [[0, D.mix("#1b2a42", "#0b1424", 0.6 * sb)], [1, D.mix(verso ? "#22344f" : "#1b2a42", "#31486b", sb)]] : [[0, D.mix("#ffffff", "#b9c6d6", 0.75 * sb)], [0.35, D.mix("#ffffff", "#e3eaf2", 0.8 * sb)], [1, verso ? "#f4f8fc" : "#ffffff"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = bord; ctx.lineWidth = 1.2; ctx.stroke(); });
        clipper([A0, C, A1], function(){ moitie(true, th); }); var pp = F(P, tt, fy, th); if (vP && fy > tt) D.dot(ctx, pp[0], pp[1], BL, 7); nomxy(); }
      /* coin à attraper */
      var K = F(P, X0, X1, th); if (!on){ var s0 = fold > 0.5 ? -1 : 1, kx = K[0] + 13 * s0, ky = K[1] + 13 * s0; D.raw(ctx, function(){ poly([K, [K[0] + 34 * s0, K[1]], [K[0], K[1] + 34 * s0]]); ctx.fillStyle = dk ? "#31486b" : "#e6edf6"; ctx.fill(); }); if (fold < 0.01 && drag !== "coin") D.appel(ctx, kx, ky, 7, D.VI, T0 + 0.3); D.dot(ctx, kx, ky, D.VI, 6); if (!plie) D.T(ctx, "attrape ce coin et plie la feuille", K[0], K[1] - 11, {s:13, w:700, c:D.VI, a:"left"}); }
      /* les deux calculs, l'un défait l'autre */
      var q1 = on && t < 3.3, q2 = on && t < 12.9, cy = P.T + P.a + (mob ? 20 : 14), ch = mob ? 66 : H - cy - 12, cw = mob ? W - 28 : (P.a - 12) / 2, s = mob ? 21 : 22, tc = on && (t < 16.2 || t > 21.8), vv = tc ? 3 : fy, tu = tc ? "1,58" : nb(tt);
      [[BL, q1 ? [["2^{?}", BL], [" = 3"]] : [[fexp(tu), BL], [(tc ? " ≈ " : sg(fy)) + nb(vv)]], "courbe bleue"], [VE, q2 ? [["?", VE]] : [[flog(), VE], ["(" + nb(vv) + ")"], [(tc || sg(fy) === " ≈ " ? " ≈ " : " = ")], [tu, VE]], "courbe verte"]].forEach(function(z, i){ var x = P.L + (mob ? 0 : i * (cw + 12)), y = cy + (mob ? i * (ch + 10) : 0); D.card(ctx, x, y, cw, ch, 10); D.raw(ctx, function(){ D.rr(ctx, x, y + 8, 4, ch - 16, 2); ctx.fillStyle = D.nt(ctx, z[0]); ctx.fill(); }); if (mob){ D.T(ctx, D.pick(ctx, [z[2], z[2].split(" ")[1]], 14.5, 700, cw - 52 - D.segW(ctx, z[1], s)), x + 18, y + ch / 2, {s:14.5, w:700, c:D.MUT, a:"left"}); D.seg(ctx, z[1], x + cw - 16, y + ch / 2, s, "right"); } else { var sz = s; while (sz > 15 && D.segW(ctx, z[1], sz) > cw - 32) sz -= 0.5; D.seg(ctx, z[1], x + cw / 2 + 2, y + ch / 2, sz, "center"); } });
      V.end();
      var r3 = function(z){ return D.nz(z, 3); }, tv = on ? D.nz(tt, 2) : nb(tt); ro.set(0, q1 ? "?" : "(" + tv + " ; " + r3(fy) + ")"); ro.set(1, q2 ? "?" : "(" + r3(fy) + " ; " + tv + ")"); ro.set(2, q2 ? "?" : tv); ro.set(3, "x > 0");
      nt(!vP && !on ? "P ou Q sort de la feuille : les valeurs affichées restent justes, rapproche t de 0 pour revoir les deux points." : on && t < 11.9 ? "Sur la courbe bleue, on entre l'exposant et on lit le résultat. Ici, on connaît le résultat et on cherche l'exposant." : "Q est le symétrique de P par rapport à y = x : abscisse et ordonnée sont échangées.", !vP && !on ? "warn" : ""); }
    k.draw(function(){ if (!demo.on) tt = +ts.value; wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); return; } if (dir){ fold = D.clamp(fold + dir * dt * 0.75, 0, 1); if (fold <= 0 || fold >= 1) dir = 0; wake = 3; } if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c01-reciproque> */

/* <v8 m6-c01-echelle-log> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : onze tours posées devant un mur gradué ; quand le mur passe en échelle logarithmique, les sommets de l'exponentielle s'alignent */
var Q = D.Q, H = 620, A0 = -0.36, A1 = 0.50, B0 = -1.68, B1 = 1.68, HM = 1.34;
SFA.sim({
  id:"m6-c01-echelle-log", ch:"c01", tag:"Échelle log",
  titre:"Échelle logarithmique : l'exponentielle devient une droite",
  resume:"Passe le mur gradué en échelle logarithmique : les tours de l'exponentielle s'alignent, celles de x³ non.",
  but:"Glisse la maquette pour la tourner, touche une tour pour lire sa valeur. Choisis un modèle, puis change l'échelle du mur (l'axe se déforme sous tes yeux). Quelles tours s'alignent ?",
  aRetenir:"Si y = C·b<sup>x</sup>, alors log y = log C + x·log b : en échelle logarithmique verticale, une exponentielle est une droite de pente log b. Une puissance comme x³ n'est jamais une droite dans ce repère. Le temps de doublement vaut ln 2 / ln b.",
  piege:"Sur une échelle logarithmique, des graduations égales signifient des multiplications égales (×10, ×10…), pas des additions égales. Et le zéro n'existe pas sur cet axe.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 30, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), s = 0, m = 0, sel = 10;
    var mod = k.seg("Modèle", [["exp", "y = 2·b^x"], ["pol", "y = 2·x³"]], "exp", function(){ stop(); }), bs = k.slider("Facteur b par unité de x", 1.1, 3, 0.05, 1.5, "", function(){ stop(); }), ech = k.seg("Axe vertical", [["lin", "Linéaire"], ["log", "Logarithmique"]], "lin", function(){ stop(); }), dbl = k.toggle("Marquer les doublements (exponentielle)", false, function(){ stop(); });
    var demo = D.demo(k, function(){ mod.set("exp"); ech.set("lin"); bs.set(1.5); dbl.set(false); orb.remet(); drive(0); }), ro = k.readouts(["y(10)", "Doublement (ln 2/ln b)", "Pente log₁₀ b", "Rapport y(10)/y(5)"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ s = va(t, [[7.4, 0], [9.6, 1], [14.2, 1], [15, 0], [17.4, 0], [19.4, 1], [29.4, 1], [30, 0]]); m = va(t, [[15, 0], [16, 1], [23.4, 1], [24.4, 0]]); ech.set(t > 7.4 && t < 14.2 || t > 17.4 ? "log" : "lin"); mod.set(t > 15 && t < 23.4 ? "pol" : "exp"); }
    var BL = "#2f6fb5", OR = "#e08a2e", VE = "#0f7a5c", TI = [[0, "Comment reconnaître une exponentielle ?", ""],
      [3.5, [["Chaque tour : "], ["× 1,5", "#1a5fa8"]], ["les premières tours sont si petites qu'on ne les voit pas", "les premières sont presque invisibles"]],
      [7.4, "On change l'échelle du mur", ["chaque graduation multiplie par 10"]],
      [9.7, [["Les sommets "], ["s'alignent", VE]], ["multiplier par 1,5 fait toujours la même marche", "× 1,5 fait toujours la même marche"]],
      [14.2, [["Et avec "], ["2 × x^3", "#a85a00"], [" ?"]], ["de loin, les tours se ressemblent"]],
      [19.5, [["Ici, "], ["rien ne s'aligne", "#c8372d"]], ["les marches rétrécissent : ce n'est pas une exponentielle", "les marches rétrécissent"]],
      [24.4, [["Sommets alignés : ", VE], ["exponentielle"]], ["à vérifier sur une échelle logarithmique", "sur une échelle logarithmique"]]];
    c.pointer(function(type, q){ var p = V.pt(q), best = -1, bd = 15, i; (G.t || []).forEach(function(z, j){ var d = Math.abs(p.x - z[0]) + (p.y < z[1] ? z[1] - p.y : p.y > z[2] ? p.y - z[2] : 0); if (d < bd){ bd = d; best = j; } }); var bt = (G.b || []).filter(function(z){ return D.inBox(z[0], p, 4); })[0], carte = p.y > G.y0;
      if (type === "down" && bt){ stop(); ech.set(bt[1]); return; } if (type === "down") G.d = {x:p.x, y:p.y, i:best}; if (type === "up" && G.d){ if (G.d.i >= 0 && Math.hypot(p.x - G.d.x, p.y - G.d.y) < 7){ sel = G.d.i; stop(); } G.d = null; }
      if (orb.geste(type, p, carte)) return; if (type === "move") c.cv.style.cursor = bt || best >= 0 ? "pointer" : carte ? "default" : "grab"; });
    function texte(ctx, L, x, y, sz, col, a){ D.raw(ctx, function(){ D.T(ctx, L, x, y, {s:sz, w:800, c:D.dk(ctx) ? D.nt(ctx, col) : col, a:a || "center"}); }); }
    /* un modèle : valeur, haut du mur en linéaire et nombre de puissances de dix en logarithmique */
    function modele(f){ var y = f(10), o = {f:f, top:y * 1.05, hi:Math.max(2, Math.ceil(Math.log10(y * 1.05)))}; o.z = function(v){ return D.lerp(v / o.top, v > 1 ? Math.log10(v) / o.hi : 0, s) * HM; }; return o; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), b = on ? 1.5 : +bs.value, E = modele(function(x){ return 2 * Math.pow(b, x); }), C3 = modele(function(x){ return 2 * x * x * x; }), pol = mod.value === "pol", log = ech.value === "log", cal = s > 0.999 && m < 0.001, i, x;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1].map ? h[1].map(function(z){ return [z[0].replace("x^3", "x³"), z[1]]; }) : h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.3) : 1);
      else Q.head(ctx, W, log ? (pol ? [["Échelle log : "], ["encore courbée", "#c8372d"]] : [["Échelle log : "], ["une droite", VE]]) : [["Échelle ordinaire : "], ["une courbe", pol ? "#a85a00" : "#1a5fa8"]], log ? (pol ? "les marches rétrécissent de tour en tour" : ["même marche à chaque tour : log " + D.nz(b, 2) + " ≈ " + D.fx(Math.log10(b), 3), "chaque marche : log " + D.nz(b, 2) + " ≈ " + D.fx(Math.log10(b), 3)]) : pol ? "2 × x³ : les marches grandissent" : "chaque tour vaut " + D.nz(b, 2) + " fois la précédente");
      var lg = (mob ? 51 : 52) + (!pol && E.top >= 1e5 ? 11 : 0), SS = Math.min((W - 18 - lg) / 3.72, 101), CX = lg + 5 + (W - lg - 13 - 3.72 * SS) / 2 + 1.80 * SS, CY = 82 + 2.40 * SS, bas = CY + 1.28 * SS, Y = Q.cadre(SS, CX, CY, dk, orb, [[A0, B0, HM + 0.1], [A0, B1, HM + 0.1], [A1, B0, 0], [A1, B1, -0.2], [A0, B1, -0.2], [A0, B0, -0.2]], W, 80, bas + 4, mob ? 40 : 46), I = Y.I, bx = function(x){ return 1.5 - 0.3 * x; }, AM = 0.10;
      function zt(x){ return Math.max(0, D.lerp(E.z(E.f(x)), C3.z(C3.f(x)), m)); }
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d" + SS.toFixed(2), function(g){ Y.socle(g, A0, A1, B0, B1, {sol:dk ? "#22334f" : "#eef3f8", ep:0.14}); Y.poly(g, [[A0, B0, 0], [A0, B1, 0], [A0, B1, HM + 0.08], [A0, B0, HM + 0.08]], dk ? "#1b2c47" : "#fbfdff"); Y.boite(g, A0 - 0.06, B0, 0, 0.06, B1 - B0, HM + 0.08, dk ? ["#4d6a93", "#31496d", "#1b2c47"] : ["#ffffff", "#cfdfef", "#fbfdff"]);
          for (var j = 0; j <= 10; j++) Y.poly(g, [[AM - 0.12, bx(j) - 0.115, 0.001], [AM + 0.12, bx(j) - 0.115, 0.001], [AM + 0.12, bx(j) + 0.115, 0.001], [AM - 0.12, bx(j) + 0.115, 0.001]], dk ? "#2c4163" : "#dbe5ef"); });
        /* graduations du mur : elles glissent d'une échelle à l'autre */
        [[E, 1 - m], [C3, m]].forEach(function(q){ var M = q[0], al = q[1], st = D.nice(M.top / 4.6), v, n; if (al < 0.02) return; function trait(v, txt, o, maj){ var z = M.z(v), p, w; if (z > HM + 0.06 || o * al < 0.03) return; ctx.save(); ctx.globalAlpha *= o * al; p = I(A0, B1, z); w = I(A0, B0, z); D.line(ctx, [p, w], dk ? (maj ? "#5d7aa3" : "#34496b") : maj ? "#9fb4cc" : "#dfe7f0", maj ? 1.6 : 1); if (txt && al > 0.5) texte(ctx, txt, p[0] - 8, p[1], mob ? 13 : 14, maj && s > 0.5 ? VE : "#41536b", "right"); ctx.restore(); }
          for (v = 0; v <= M.top; v += st) trait(v, s > 0.34 ? "" : D.fx(v, st < 1 ? 1 : 0), 1 - D.u(s, 0, 0.7), 0); for (n = 0; n <= M.hi; n++){ for (v = 2; v < 10 && n < M.hi; v++) trait(v * Math.pow(10, n), "", D.u(s, 0.3, 1), 0); trait(Math.pow(10, n), s > 0.5 ? (M.hi > 4 ? "10^{" + n + "}" : D.fx(Math.pow(10, n), 0)) : "", D.u(s, 0.15, 0.8), 1); } });
        /* les tours */
        var col = D.mix(dk ? "#3f7fc8" : "#3f82cc", dk ? "#c8782a" : "#e8963c", m), L = []; G.t = []; for (i = 0; i <= 10; i++) (function(i){ var z = zt(i), B = bx(i), p = I(AM, B, z), q = I(AM + 0.1, B, 0); G.t[i] = [p[0], p[1] - 6, q[1] + 8]; L.push([AM, B, function(){ if (z < 0.002 && s > 0.5) return; var on1 = !on && i === sel, k0 = on1 ? D.shade(col, 0.22) : col; D.raw(ctx, function(){ Y.poly(ctx, [[AM - 0.1, B - 0.1, 0.002], [AM + 0.34, B - 0.02, 0.002], [AM + 0.34, B + 0.14, 0.002], [AM - 0.1, B + 0.1, 0.002]], dk ? "#000814" : "#1b3454", 0.13 * Math.min(1, z * 4)); }); Y.boite(ctx, AM - 0.1, B - 0.1, 0, 0.2, 0.2, Math.max(0.006, z), [D.shade(k0, 0.38), D.shade(k0, 0.02), D.shade(k0, -0.24)]); }]); })(i); Y.trie(ctx, L);
      });
      /* numéros des tours, au pied */
      for (i = 0; i <= 10; i++){ var pi = I(A1 - 0.1, bx(i), 0); texte(ctx, String(i), pi[0], pi[1], mob ? 12.5 : 14, "#41536b"); } var px = I(A1 + 0.16, 0.9, 0); texte(ctx, "x", px[0], px[1] + 8, 15, "#10305c");
      /* la ligne des sommets */
      var P = [], n = 120, x0 = Math.max(0, m > 0.5 && s > 0 ? Math.pow(0.5 * D.lerp(0.002, 1, s), 1 / 3) : 0), cl = cal ? VE : dk ? "#dbe8fa" : "#10305c"; for (i = 0; i <= n; i++){ x = D.lerp(x0, 10, i / n); P.push(I(AM, bx(x), zt(x))); } Q.scene(ctx, function(){ if (cal){ var e0 = I(AM, bx(-0.55), zt(0) - 0.55 * (zt(1) - zt(0))), e1 = I(AM, bx(10.55), zt(10) + 0.55 * (zt(10) - zt(9))); D.line(ctx, [e0, e1], dk ? "#5fd39a" : VE, 2, [6, 4]); } D.line(ctx, P, dk ? "rgba(8,16,30,.55)" : "rgba(255,255,255,.75)", 6); D.line(ctx, P, dk && cal ? "#5fd39a" : cl, 3.2); for (i = 0; i <= 10; i++) if (i >= x0 - 1e-9){ var q = I(AM, bx(i), zt(i)); D.disc(ctx, q[0], q[1], 4.4, "#ffffff"); D.disc(ctx, q[0], q[1], 2.9, dk && cal ? "#1f8f6c" : cl); } });
      /* la bille qui suit la ligne des sommets */
      if (on && (t < 3.5 || t > 9.7 && t < 14 || t > 19.5 && t < 23.4 || t > 24.6)){ var tb = t < 3.5 ? t / 3.3 : t < 14 ? (t - 9.7) / 3 : t < 23.4 ? (t - 19.5) / 3 : (t - 24.6) / 3, xb = D.lerp(x0, 10, D.clamp(tb, 0, 1)), q2 = I(AM, bx(xb), zt(xb)); Q.scene(ctx, function(){ Y.bille(ctx, AM, bx(xb), zt(xb) + 0.055, 0.055, cal ? "#1f9d78" : "#f2b632"); }); }
      /* étiquettes */
      function etiq(i, L, dy){ var q = I(AM, bx(i), zt(i)); Q.tag(ctx, q[0] - (i > 5 ? 74 : mob ? 6 : 30), Math.max(mob ? 102 : 106, q[1] - dy), L, q[0], q[1] - 6, W); } var u = s < 0.5;
      if (on){ if (t > 3.6 && t < 5.4) etiq(1, [["2 × 1,5 = 3", "#1a5fa8", 15]], 46); if (t > 5.5 && t < 7.4) etiq(10, [["76,9 × 1,5 ≈ 115", "#1a5fa8", 15]], 30); if (t > 19.6 && t < 23.3){ etiq(1, [["× 8", "#c8372d", 15]], 50); etiq(10, [["× 1,37", "#c8372d", 15]], 32); } }
      else { var M0 = pol ? C3 : E, y0 = M0.f(sel); etiq(sel, [["x = " + sel, "#41536b", 13.5], ["y" + D.sg(y0, y0 < 100 ? 2 : 0) + D.nz(y0, y0 < 100 ? 2 : 0), pol ? "#a85a00" : "#1a5fa8", 15.5]], sel > 5 ? 34 : 54); }
      if (!on && dbl.value && !pol){ var td = Math.log(2) / Math.log(b), j; for (j = 1; j * td <= 10 && j < 18; j++){ var r = I(AM, bx(j * td), zt(j * td)); D.raw(ctx, function(){ D.disc(ctx, r[0], r[1], 6, "#ffffff"); D.disc(ctx, r[0], r[1], 4.2, "#e08a1e"); }); if (td * 0.3 * 0.866 * SS > 24 || j % 2) texte(ctx, "×2", r[0] - 9, r[1] - 16, 14, "#a85a00"); } }
      if (!SFA.studio) orb.conseil(ctx, W - 96, mob ? bas + 14 : bas - 12, T0);
      /* carte : échelle choisie et hauteur de chaque marche */
      var y0 = G.y0 = Math.max(bas + 10, mob ? 408 : 472), hc = H - y0 - 12, cx = 14, cw = W - 28, bw = mob ? 118 : 96; Q.carte(ctx, cx, y0, cw, hc); G.b = [["lin", "ordinaire"], ["log", "log"]].map(function(z, i){ var X = cx + 12 + i * (bw + 8), R = [X, y0 + 11, X + bw, y0 + 37], act = ech.value === z[0]; D.raw(ctx, function(){ D.rr(ctx, X, y0 + 11, bw, 26, 13); ctx.fillStyle = act ? (z[0] === "log" ? "#0f7a5c" : "#2c5d96") : dk ? "#22344f" : "#e8eef5"; ctx.fill(); }); D.raw(ctx, function(){ D.T(ctx, z[1], X + bw / 2, y0 + 24.5, {s:14, w:800, c:act ? "#ffffff" : dk ? "#b9cdea" : "#41536b"}); }); return [R, z[0]]; });
      var yb = H - 36, yh = y0 + (mob ? 68 : 52), hm = yb - yh, F = [], mx = 0; for (i = 0; i < 10; i++){ F.push(Math.max(0, zt(i + 1) - zt(i))); mx = Math.max(mx, F[i] * (ega || (s > 0.5 && m < 0.5) ? D.lerp(1, 1.5, D.u(s, 0.5, 1)) : 1)); } var xg = cx + 14, wg = (cw - 28) / 10; if (mob) texte(ctx, "hauteur des marches", xg, y0 + 53, 14, "#41536b", "left"); var ega = cal, mot = ega ? "toutes égales" : s > 0.999 && m > 0.999 ? "elles rétrécissent" : s < 0.001 ? "elles grandissent" : ""; if (!mob) mot = mot.replace("elles", "les marches").replace("toutes", "marches toutes"); if (mot && (!on || t > 3.5)) texte(ctx, mot, cx + cw - 14, y0 + (mob ? 53 : 24.5), 14.5, ega ? VE : s > 0.5 ? "#c8372d" : pol ? "#a85a00" : "#1a5fa8", "right");
      var ref = HM * D.lerp(D.lerp(1 / 2.9, 0.30, m), D.lerp(0.062 * 2.2, 0.26, m), s); ref = Math.max(mx, on ? ref : 0); Q.scene(ctx, function(){ F.forEach(function(z, i){ if (!i && s > 0.5 && m > 0.5) return; var hh = Math.max(1.5, z / ref * (hm - 4)); ctx.fillStyle = ega ? (dk ? "#2fae86" : "#1f9d78") : D.mix(dk ? "#3f7fc8" : "#3f82cc", dk ? "#c8782a" : "#e8963c", m); D.rr(ctx, xg + i * wg + 3, yb - hh, wg - 6, hh, Math.min(4, hh / 2)); ctx.fill(); }); D.line(ctx, [[xg, yb], [xg + 10 * wg, yb]], dk ? "#5d7aa3" : "#9fb4cc", 1.4); });
      for (i = 0; i < 10; i++) if (!mob || i % 3 === 0 || i === 9) texte(ctx, i + "→" + (i + 1), xg + (i + 0.5) * wg, yb + 13, 12.5, "#5f6b7a"); V.end();
      var fm = pol ? C3.f : E.f; ro.set(0, D.fx(fm(10), fm(10) > 1e4 ? 0 : 1)); ro.set(1, pol ? "—" : D.fx(Math.log(2) / Math.log(b), 2) + " unités"); ro.set(2, pol ? "—" : D.fx(Math.log10(b), 3)); ro.set(3, D.fx(fm(10) / fm(5), 2));
      nt(pol ? "y = 2·x³ : d'une tour à l'autre, on ne multiplie pas par le même nombre (× 8, puis × 3,375, … puis × 1,37). Aucune échelle logarithmique verticale ne les aligne. En x = 0, y = 0 : cette valeur n'existe pas sur l'échelle log." : "log y = log 2 + x·log b : à chaque pas de 1, log y augmente de log b" + D.sg(Math.log10(b), 3) + D.fx(Math.log10(b), 3) + ", toujours la même marche. Valeurs d'exemple.", ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var a = ech.value === "log" ? 1 : 0, z = mod.value === "pol" ? 1 : 0, v = dt * 0.9; s += D.clamp(a - s, -v, v); m += D.clamp(z - m, -v * 1.4, v * 1.4); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c01-echelle-log> */

/* <v8 m6-c01-demi-vie> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un foyer préhistorique au fond de la fouille ; une couche de terre = une demi-vie ; sur le charbon, 100 noyaux qui se désintègrent */
var Q = D.Q, H = 620, LN2 = Math.LN2, NU = {"5730":{T:5730, u:"ans", d:0, n:"carbone 14", o:"charbon", dt:"le reste est devenu de l'azote"}, "8.02":{T:8.02, u:"jours", d:2, n:"iode 131", o:"flacon"}, "6.01":{T:6.01, u:"heures", d:2, n:"technétium 99m", o:"flacon"}};
SFA.sim({
  id:"m6-c01-demi-vie", ch:"c01", tag:"Pour aller plus loin",
  titre:"Datation : de la demi-vie à l'âge d'un échantillon",
  resume:"Un charbon préhistorique, 100 noyaux de carbone 14 : lis le pourcentage restant, retrouve l'âge.",
  but:"Glisse la maquette pour la tourner. Choisis un noyau puis le pourcentage de noyaux restants (curseur, ou glisse le point sur la courbe) : la simulation résout (1/2)^(t/T) = p avec un logarithme et donne l'âge.",
  aRetenir:"N(t) = N₀·(1/2)<sup>t/T</sup>. Pour trouver t, on prend le logarithme : t = T·log₂(N₀/N) = T·ln(N₀/N)/ln 2. Après 10 demi-vies il reste environ 0,1 % des noyaux.",
  piege:"Avec peu de noyaux restants, une petite erreur de mesure sur le pourcentage donne une grosse erreur sur l'âge. Le carbone 14 ne sert que jusqu'à environ 50 000 ans (≈ 9 demi-vies).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 21, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), nn = 2, SP = {};
    var nuc = k.select("Noyau", [["5730", "Carbone 14 (T = 5 730 ans)"], ["8.02", "Iode 131 (T = 8,02 jours)"], ["6.01", "Technétium 99m (T = 6,01 h)"]], "5730", function(){ stop(); }), ps = k.slider("Pourcentage restant p", 0.5, 100, 0.5, 25, "%", function(){ stop(); });
    var demo = D.demo(k, function(){ nuc.set("5730"); orb.remet(); drive(0); }), ro = k.readouts(["Demi-vies écoulées", "Âge t", "Âge si p − 1 %", "Âge si p + 1 %"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ nn = va(t, [[6.1, 2], [7.7, 0], [8.5, 0], [10.2, 1], [12.7, 1], [14.3, 2]]); ps.set(Math.round(200 * Math.pow(0.5, nn)) / 2); }
    var BL = "#1a5fa8", VE = "#0f7a5c", TI = [[0, "Quel âge a ce charbon ?", ""],
      [3.4, [["Il reste "], ["25 %", BL], [" du carbone 14"]], ["le reste est devenu de l'azote"]],
      [6, "On remonte le temps", ["à la mort de l'arbre : 100 % du carbone 14", "à la mort de l'arbre : 100 %"]],
      [8.4, [["On laisse passer "], ["5 730 ans", VE]], ["une couche de terre recouvre le foyer"]],
      [10.3, [["Il en reste "], ["la moitié", BL]], ["5 730 ans, c'est la demi-vie du carbone 14", "5 730 ans : c'est la demi-vie"]],
      [12.6, [["Encore "], ["5 730 ans", VE]], ["la moitié de la moitié"]],
      [14.5, [["Ce charbon a "], ["11 460 ans", VE]], ["25 %, c'est 2 demi-vies de 5 730 ans", "25 % = 2 demi-vies"]]];
    /* rang de désintégration de chaque noyau, mélangé une fois pour toutes */
    var RG = []; (function(){ var i, j, z, r = 7; for (i = 0; i < 100; i++) RG.push(i + 1); for (i = 99; i > 0; i--){ r = (r * 1103 + 12345) % 65536; j = r % (i + 1); z = RG[i]; RG[i] = RG[j]; RG[j] = z; } })();
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.y > A.T - 14 && p.y < A.B + 20 && p.x > A.L - 12 && p.x < A.R + 14; if (orb.geste(type, p, h || p.y > G.y0)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < G.y0 ? "grab" : "default"; return; }
      if (type === "down" && h) drag = true; if (drag && type !== "up"){ stop(); ps.set(D.clamp(Math.round(200 * Math.pow(0.5, D.clamp(A.ix(p.x), 0, 7.7))) / 2, 0.5, 100)); } if (type === "up") drag = false; });
    function texte(ctx, L, x, y, sz, col, a){ return D.T(ctx, L, x, y, {s:sz, w:800, c:col, a:a || "center"}); }
    /* noyau dessiné une fois, puis recopié cent fois */
    function bille(ctx, x, y, R, col){ var r = ctx.getTransform().a, key = col + R.toFixed(1) + r.toFixed(2), s = SP[key]; if (!s){ if (Object.keys(SP).length > 40) SP = {}; var w = Math.ceil((2 * R + 4) * r); s = SP[key] = document.createElement("canvas"); s.width = s.height = w; var g = s.getContext("2d"); g.scale(r, r); var m = R + 2; g.fillStyle = D.rad(g, m - R * 0.35, m - R * 0.4, R * 0.1, R * 1.25, [[0, D.shade(col, 0.72)], [0.45, D.shade(col, 0.1)], [1, D.shade(col, -0.38)]]); g.beginPath(); g.arc(m, m, R, 0, 6.2832); g.fill(); } ctx.drawImage(s, x - R - 2, y - R - 2, 2 * R + 4, 2 * R + 4); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), N = NU[nuc.value], c14 = N.T === 5730, n = nn, pp = on ? 100 * Math.pow(0.5, n) : +ps.value, age = N.T * n, i, j, fa = function(a){ return D.fx(a, N.d); }, su = on && t < 14.5;
      var reste = Math.round(pp + 1e-9), ptx = D.nz(pp, 1) + " %"; Q.fond(ctx, c.W, c.H);
      if (on) Q.head(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.3) : 1); else Q.head(ctx, W, [["Il reste " + ptx + " : "], [(Math.abs(n - Math.round(n)) < 1e-9 ? "" : "≈ ") + fa(age) + " " + N.u, VE]], D.nz(n, 2) + (n < 2 ? " demi-vie de " : " demi-vies de ") + D.nz(N.T, 2) + " " + N.u + " depuis le départ");
      var SS = Math.min((W - 20) / 3.58, 108), CX = W / 2, CY = 86 + 2.12 * SS, bas = CY + 1.16 * SS, Y = Q.cadre(SS, CX, CY, dk, orb, [[-1, -1, 1.3], [-1, 1, 1.2], [1, -1, 1.2], [1, 1, -0.2], [-1, 1, -0.2], [1, -1, -0.2]], W, 82, bas + 4), I = Y.I, hc = n > 4.2 ? 1.05 / n : 0.25, zt = n * hc;
      var TR = dk ? ["#5b4430", "#7a5d3c", "#4f3f30", "#846844", "#614b39", "#8d7450", "#57432f", "#7e6342"] : ["#96714c", "#bd935f", "#846a50", "#c9a06b", "#9d7b5c", "#d3b181", "#8d6e4e", "#c29c69"], ME = dk ? ["#33496d", "#3f597f"] : ["#c8d7e8", "#dfe9f3"];
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "f" + c14 + SS.toFixed(2), function(x){ Y.socle(x, -1, 1, -1, 1, {sol:c14 ? (dk ? "#4a3a2a" : "#c6a57a") : "carrelage", ep:0.14, tranche:c14 ? (dk ? ["#5b4430", "#2e2318", "#3a2c1f"] : ["#a98259", "#7d5d3f", "#93704c"]) : null}); });
        /* couches : une par demi-vie, la dernière incomplète */
        for (i = 0; i < Math.ceil(n - 1e-9); i++){ var z0 = i * hc, dz = Math.min(1, n - i) * hc, cc = c14 ? TR[i % 8] : ME[i % 2]; Y.boite(ctx, -1, -1, z0, 2, 0.56, dz, cc); Y.boite(ctx, -1, -0.44, z0, 0.56, 1.44, dz, cc);
          if (c14) for (j = 0; j < 7; j++){ var ca = ((i * 37 + j * 53) % 97) / 97, cb = ((i * 29 + j * 71) % 89) / 89; if (dz < hc * 0.95) continue; var q1 = I(-0.38 + 1.32 * ca, -0.44, z0 + dz * (0.2 + 0.6 * cb)), q2 = I(-0.44, -0.38 + 1.32 * cb, z0 + dz * (0.2 + 0.6 * ca)); D.disc(ctx, q1[0], q1[1], 1.6 + cb, D.shade(cc, -0.34)); D.disc(ctx, q2[0], q2[1], 1.4 + ca, D.shade(cc, -0.42)); } }
        var he = c14 ? (dk ? ["#3f6b46", "#345a3b", "#2b4b31"] : ["#9fcb80", "#7fae62", "#6c9a52"]) : dk ? ["#4d6a93", "#3a5580", "#2c4468"] : ["#f6f9fc", "#d5e1ed", "#c3d3e3"]; Y.boite(ctx, -1, -1, zt, 2, 0.56, 0.035, he); Y.boite(ctx, -1, -0.44, zt, 0.56, 1.44, 0.035, he);
        /* durée écrite sur chaque couche complète */
        if (Math.min(17, hc * 84) * SS > 1120) for (i = 0; i < Math.floor(n + 1e-6); i++) Y.plan(ctx, [-0.30, -0.439, (i + 1) * hc], [1, 0, 0], [0, 0, -hc], function(x){ x.scale(0.01, 0.01 / hc); texte(x, D.nz(N.T, 2) + " " + N.u, 0, hc * 52, Math.min(17, hc * 84), c14 ? (i % 2 ? "#3b2916" : "#fff6e8") : dk ? "#dbe8fa" : "#2c5d96", "left"); });
        /* arbres (ou flacon) sur le sol actuel */
        ctx.save(); ctx.translate(0, -(zt + 0.035) * Y.vz); if (c14){ var at = 1 - 0.25 * D.u(n, 2.5, 3.4); if (n < 3.6){ Y.arbre(ctx, 0.55, -0.74, 0.36 * at, T0); Y.arbre(ctx, -0.74, -0.70, 0.42 * at, T0 + 2); } } else { Y.ombre(ctx, 0.45, -0.72, 0.15, 0.18); Y.cyl(ctx, 0.45, -0.72, 0, 0.15, 0.16, dk ? "#5b6b82" : "#8795a8"); Y.verre(ctx, 0.45, -0.72, 0.10, 0.10, 0.26, 0.17, "#5bb4e6"); } ctx.restore();
        /* pierres du foyer et bloc de charbon (ou conteneur plombé) */
        var L = [], a0 = -0.26, b0 = -0.26, C = 1.14, e = 0.13, cs = c14 ? (dk ? ["#3a3f49", "#23262d", "#1a1c22"] : ["#50545e", "#34373f", "#26282f"]) : dk ? ["#4f5d73", "#364154", "#2a3342"] : ["#9aa7b8", "#76849a", "#64718a"]; if (c14) for (i = 0; i < 15; i++){ var u = i / 15 * 4, s0 = Math.floor(u), f = u - s0, r0 = 0.055 + 0.018 * ((i * 7) % 5) / 5, k1 = a0 - 0.075, k2 = a0 + C + 0.075, pa = s0 === 0 ? [D.lerp(k1, k2, f), k1] : s0 === 1 ? [k2, D.lerp(k1, k2, f)] : s0 === 2 ? [D.lerp(k2, k1, f), k2] : [k1, D.lerp(k2, k1, f)]; (function(pa, r0, i){ L.push([pa[0], pa[1], function(){ Y.ombre(ctx, pa[0], pa[1], r0, 0.25); Y.bille(ctx, pa[0], pa[1], r0 * 0.55, r0, dk ? "#6d7889" : i % 3 ? "#a9a8a4" : "#8f9298"); }]); })(pa, r0, i); }
        L.push([a0 + C / 2, b0 + C / 2, function(){ Y.poly(ctx, [[a0, b0, 0.004], [a0 + C + 0.1, b0 + 0.06, 0.004], [a0 + C + 0.1, b0 + C + 0.08, 0.004], [a0 + 0.06, b0 + C + 0.08, 0.004]], "#1c120a", 0.22); Y.boite(ctx, a0, b0, 0, C, C, e, cs); if (c14) for (var q = 0; q < 9; q++){ var z = 0.02 + 0.09 * ((q * 5) % 9) / 9, m = a0 + C * q / 9; D.line(ctx, [I(m, b0 + C, z), I(m + C * 0.1, b0 + C, z + 0.01)], "rgba(255,255,255,.10)", 1.2); D.line(ctx, [I(a0 + C, m, 0.12 - z), I(a0 + C, m + C * 0.09, 0.11 - z)], "rgba(255,255,255,.07)", 1.2); }
          /* les 100 noyaux */
          var R = 0.046 * Y.S, B = []; for (i = 0; i < 100; i++){ var a = a0 + C * (0.055 + 0.0989 * (i % 10)), b = b0 + C * (0.055 + 0.0989 * Math.floor(i / 10)); B.push([Y.prof(a, b), a, b, RG[i]]); } B.sort(function(p, q){ return p[0] - q[0]; }); var nc = on && t < 3.4 ? Math.round(25 * D.u(t, 0.3, 3)) : 1e9, vu = 0;
          B.forEach(function(z){ var vif = z[3] <= reste, p = I(z[1], z[2], e + 0.035), nr = Math.log(100 / (z[3] - 0.5)) / LN2, d = n - nr; if (vif) vu++; if (!vif){ bille(ctx, p[0], p[1] + R * 0.25, R * 0.66, c14 ? "#6b6f78" : dk ? "#3b465a" : "#6c788c"); if (d >= 0 && d < 0.07 && n > 0.02 && (!on || t > 8)){ ctx.strokeStyle = D.rgba("#ffd75e", 1 - d / 0.07); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p[0], p[1], R * (1 + d * 16), 0, 6.2832); ctx.stroke(); } return; }
            var pu = 1 + 0.07 * Math.sin(T0 * 3 + z[3]); bille(ctx, p[0], p[1], R * pu, "#3d9bff"); if (on && t < 3.4 && vu <= nc){ ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p[0], p[1], R + 2.4, 0, 6.2832); ctx.stroke(); } }); }]);
        Y.trie(ctx, L);
      });
      /* étiquettes : ce qu'on compte, ce qu'on cherche */
      var p1 = I(-0.72, 0.30, zt + 0.04), p2 = I(0.88, 0.40, 0.10), s1 = mob ? 15 : 16, cpt = on && t < 3.4 ? Math.round(25 * D.u(t, 0.3, 3)) : reste;
      Q.tag(ctx, Math.max(p1[0] - 6, 66), p1[1] - 40, [[on && t < 6 ? "âge : ?" : fa(age) + " " + N.u, VE, s1]], p1[0], p1[1], W); Q.tag(ctx, Math.min(W - 62, p2[0] + (mob ? 74 : 92)), Math.min(p2[1] + (mob ? 56 : 50), bas + (mob ? 20 : 12) - 30), [[cpt + (cpt > 1 ? " noyaux" : " noyau"), BL, s1], ["sur 100", "#41536b", 13.5]], p2[0], p2[1], W);
      if (!SFA.studio) orb.conseil(ctx, 96, bas - 8, T0);
      /* carte : la formule, puis la courbe */
      var y0 = G.y0 = bas + (mob ? 20 : 12), cx = 14, cw = W - 28, hk = H - y0 - 12; Q.carte(ctx, cx, y0, cw, hk); var vd = su ? "?" : fa(age) + " " + N.u, eg = su ? " = " : Math.abs(n - Math.round(n)) < 1e-9 ? " = " : " ≈ "; D.eq(ctx, [["t = "], [D.nz(N.T, 2)], [" × "], {f:[[["ln(100/" + D.nz(on ? 25 : pp, 1) + ")", BL]], ["ln 2"]]}, [eg], [vd, VE]], cx + cw / 2, y0 + 27, {s:mob ? 15.5 : 17, a:"center", mx:cw - 24});
      var A = G.A = D.plot(ctx, {L:cx + 54, R:cx + cw - 18, T:y0 + 60, B:H - 40, x0:0, x1:8, y0:0, y1:100, xt:[0, 2, 4, 6, 8].map(function(z){ return [z, z === 8 ? null : z ? D.fx(N.T * z, N.d) : "0"]; }), yt:[[0, "0"], [50, "50 %"], [100, "100 %"]]}); if (n < 6.9) D.T(ctx, N.u, A.R + 2, A.B + 11, {s:13, w:700, c:D.MUT, a:"right"});
      function cb(u0, u1){ var K = [], z; for (z = 0; z <= 90; z++){ var v = D.lerp(u0, u1, z / 90); K.push([A.X(v), A.Y(100 * Math.pow(0.5, v))]); } return K; } D.raw(ctx, function(){ D.line(ctx, cb(0, 8), dk ? "#3a5580" : "#b9cfe6", 2.4); });
      if (!on){ var lo = Math.min(100, pp + 1), hi = pp - 1, x0 = Math.log(100 / lo) / LN2, x1 = hi > 0 ? Math.log(100 / hi) / LN2 : 8; D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,122,122,.20)" : "rgba(200,55,45,.15)"; ctx.fillRect(A.X(x0), A.T, Math.max(2, A.X(Math.min(8, x1)) - A.X(x0)), A.B - A.T); }); }
      var px = A.X(n), py = A.Y(pp); if (n > 0.001) D.line(ctx, cb(0, n), D.BLUE, 3.6); D.line(ctx, [[A.X(0), py], [px, py]], D.BLUE, 1.5, [4, 4]); D.line(ctx, [[px, py], [px, A.B]], D.GREEN, 2, [4, 4]); if (!on) D.appel(ctx, px, py, 8, D.BLUE, T0); D.dot(ctx, px, py, D.BLUE, 7); D.disc(ctx, px, A.B, 4, D.GREEN);
      V.end();
      var hiA = pp - 1 > 0 ? N.T * Math.log(100 / (pp - 1)) / LN2 : null, loA = N.T * Math.log(100 / Math.min(100, pp + 1)) / LN2; ro.set(0, su ? "?" : D.nz(n, 2)); ro.set(1, su ? "?" : fa(age) + " " + N.u); ro.set(2, su ? "?" : hiA === null ? "—" : fa(hiA) + " " + N.u); ro.set(3, su ? "?" : fa(loA) + " " + N.u);
      nt(on ? "Une couche de terre représente une demi-vie (épaisseurs schématiques). Le carbone 14 disparaît par moitiés : 100 %, 50 %, 25 %, …" : pp < 1 ? "Moins de 1 % restant : la marge d'erreur explose, la datation n'est plus fiable." : n > 6.5 ? "Plus de 6 demi-vies : il reste très peu de noyaux, la bande rouge (mesure à ± 1 %) devient énorme." : "La bande rouge montre l'incertitude d'une mesure à ± 1 %. Essaie p = 50 % (1 demi-vie), 25 % (2 demi-vies), 12,5 % (3 demi-vies).", !on && n > 6.5 ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var g = Math.log(100 / ps.value) / LN2; nn = drag || Math.abs(g - nn) < 0.01 ? g : nn + (g - nn) * Math.min(1, dt * 9); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c01-demi-vie> */
