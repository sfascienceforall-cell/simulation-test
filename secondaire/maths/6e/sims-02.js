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
/* Chapitre 2 : dérivation de exp et ln, croissances comparées, étude de fonctions */
SFA.sim({
  id:"m6-c02-exp-derivee", ch:"c02", tag:"Classique",
  titre:"Pourquoi e^x est égale à sa dérivée",
  resume:"Déplace un point sur a^x : la pente de la tangente est-elle égale à la hauteur ?",
  but:"Choisis une base a et glisse le point sur la courbe. Compare la pente de la tangente à la hauteur du point : le rapport pente/hauteur est constant et vaut ln a.",
  aRetenir:"(a<sup>x</sup>)' = ln a · a<sup>x</sup>. Le rapport pente / hauteur vaut ln a en tout point. Il vaut 1 pour a = e : c'est pour cela que (e<sup>x</sup>)' = e<sup>x</sup>. Avec une fonction composée : (e<sup>u(x)</sup>)' = u'(x)·e<sup>u(x)</sup>.",
  piege:"(e<sup>x</sup>)' ≠ x·e<sup>x−1</sup> : la règle des puissances (x<sup>n</sup>)' = n·x<sup>n−1</sup> concerne la variable en bas, pas en exposant.",
  build:function(k,S){
    var c=M6.canvas(k,.78,330), P=S.draw.palette;
    var base=k.seg("Base a",[["2","a = 2"],["e","a = e"],["3","a = 3"],["0.5","a = 1/2"]],"e");
    var t=k.slider("Abscisse x du point",-2,2.4,0.05,1,"",null);
    var ro=k.readouts(["Hauteur f(x)","Pente f'(x)","Pente / hauteur","ln a"]);
    var nt=k.note("","ok"), ax=null;
    function B(){return base.value==="e"?Math.E:parseFloat(base.value);}
    k.draw(function(){
      c.clear(); var a=B(), x0=t.value, y0=Math.pow(a,x0), m=Math.log(a)*y0, fs=M6.fs(c,12), la=Math.log(a);
      ax=S.draw.axes(c,{x0:-2.5,x1:3.5,y0:-2,y1:16,xl:"x",yl:"y",stepX:1,stepY:2});
      S.draw.fn(c,ax,function(x){return Math.pow(a,x);},P.mat,3.2);
      S.draw.fn(c,ax,function(x){return y0+m*(x-x0);},P.red,2);
      /* hauteur (vert) et pente (rouge) : segment vertical et triangle de pente sur une unité */
      S.draw.line(c,ax.X(x0),ax.Y(0),ax.X(x0),ax.Y(y0),P.green,3);
      S.draw.line(c,ax.X(x0),ax.Y(y0),ax.X(x0+1),ax.Y(y0),P.red,1.2,[3,3]); S.draw.line(c,ax.X(x0+1),ax.Y(y0),ax.X(x0+1),ax.Y(y0+m),P.red,3);
      S.draw.label(c,"hauteur "+S.fmt(y0,2),ax.X(x0)-6,ax.Y(Math.max(y0/2,0.9)),{size:fs,color:P.green,align:"right"});
      S.draw.label(c,"pente "+S.fmt(m,2),ax.X(x0+1)+6,ax.Y(y0+m/2),{size:fs,color:P.red,align:"left"});
      M6.handle(S,c,ax.X(x0),ax.Y(y0),P.mat,false,8);
      /* jauges : hauteur contre pente (la plus grande occupe toute la largeur) */
      var bx=ax.L+14, by=ax.T+14, bw=Math.min(130,c.W*0.3), sc=bw/Math.max(y0,Math.abs(m),1e-9);
      S.draw.panel(c,bx-8,by-8,bw+16,64,{shadow:false});
      c.ctx.fillStyle=P.green; c.ctx.fillRect(bx,by,y0*sc,20); c.ctx.fillStyle=P.red; c.ctx.fillRect(bx,by+28,Math.abs(m)*sc,20);
      S.draw.text(c,"hauteur",bx+4,by+10,{size:11,align:"left",color:"#fff"}); S.draw.text(c,"pente",bx+4,by+38,{size:11,align:"left",color:"#fff"});
      ro.set(0,S.fmt(y0,3)); ro.set(1,S.fmt(m,3)); ro.set(2,S.fmt(m/y0,3)); ro.set(3,S.fmt(la,3));
      nt.set(Math.abs(la-1)<1e-9?"Pour a = e, les deux barres sont toujours égales : pente = hauteur, quel que soit x.":"Pour a = "+(base.value==="e"?"e":S.fmt(a,2))+", la pente vaut ln a = "+S.fmt(la,3)+" fois la hauteur : "+(la>0?"les barres ne sont jamais égales sauf si ln a = 1.":"elle est négative (la courbe descend)."),Math.abs(la-1)<1e-9?"ok":"warn");
    });
    M6.drag(c,function(){ return ax?[{x:ax.X(t.value),y:ax.Y(Math.pow(B(),t.value))}]:[]; },function(i,p){ t.set(M6.clamp(Math.round(ax.ix(p.x)*20)/20,-2,2.4)); k.redraw(); },{r:30,miss:function(p,ph){ if(ph==="up"||!ax) return; t.set(M6.clamp(Math.round(ax.ix(p.x)*20)/20,-2,2.4)); k.redraw(); }});
  }
});

SFA.sim({
  id:"m6-c02-croissance", ch:"c02", tag:"Modèle · Niche utile",
  titre:"y' = k·y : croissance exponentielle, puis logistique",
  resume:"Ajuste k pour coller à des données, puis découvre la courbe en S et son point d'inflexion à K/2.",
  but:"Mode exponentiel : tire les deux poignées de la courbe (y₀ à gauche, la valeur en t = 6 à droite) pour qu'elle passe près des 7 points mesurés. Mode logistique : règle k, y₀ et la capacité K et repère le point d'inflexion.",
  aRetenir:"Si la vitesse y' est proportionnelle à y, alors y(t) = y₀·e<sup>kt</sup>. Dans le modèle logistique y' = k·y·(1 − y/K) (modèle simplifié), la population tend vers K et la croissance est la plus rapide quand y = K/2 : c'est le point d'inflexion de la courbe en S.",
  piege:"Une croissance « exponentielle » ne dure jamais indéfiniment dans la réalité : les ressources sont limitées. Le modèle logistique est simplifié lui aussi (K constante, pas de variations aléatoires).",
  build:function(k,S){
    var c=M6.canvas(k,.72,320), P=S.draw.palette;
    var mod=k.seg("Modèle",[["exp","Exponentiel"],["log","Logistique"]],"exp");
    var kk=k.slider("Taux k",-0.5,1,0.01,0.2,"",null);
    var y0=k.slider("Valeur initiale y₀",1,10,0.1,2,"",null);
    var K=k.slider("Capacité K (logistique)",20,100,5,60,"",null);
    var res=k.toggle("Montrer les écarts aux mesures",true);
    var ro=k.readouts(["Somme des carrés d'écart","y(6)","Vitesse y'(6)","Inflexion"]);
    var nt=k.note("","warn"), ax=null;
    var noise=[0.03,-0.04,0.02,-0.02,0.04,-0.03,0.01], data=[];
    for(var i=0;i<=6;i++) data.push(3*Math.exp(0.4*i)*(1+noise[i]));
    function f(t){ var m=mod.value, r=kk.value, Y0=y0.value, KK=K.value; return m==="exp" ? Y0*Math.exp(r*t) : KK/(1+((KK-Y0)/Y0)*Math.exp(-r*t)); }
    function hand(){ if(!ax) return []; var m=mod.value; if(m==="exp") return [{x:ax.X(0),y:ax.Y(y0.value),id:"y0"},{x:ax.X(6),y:ax.Y(f(6)),id:"k"}]; return [{x:ax.X(0),y:ax.Y(y0.value),id:"y0"},{x:ax.X(19),y:ax.Y(K.value),id:"K"}]; }
    k.draw(function(){
      c.clear(); var m=mod.value, r=kk.value, Y0=y0.value, KK=K.value, fs=M6.fs(c,12);
      function fp(t){ return m==="exp" ? r*f(t) : r*f(t)*(1-f(t)/KK); }
      var T1=m==="exp"?6.5:20, Ytop=m==="exp"?40:KK*1.15;
      ax=S.draw.axes(c,{x0:0,x1:T1,y0:0,y1:Ytop,xl:"t",yl:"y"});
      S.draw.area(c,ax,f,0,T1,P.mat,0.06);
      S.draw.fn(c,ax,f,P.mat,3.2);
      if(m==="exp"){
        var sce=0; data.forEach(function(d,i){ var e=d-f(i); sce+=e*e; if(res.value) S.draw.line(c,ax.X(i),ax.Y(d),ax.X(i),ax.Y(f(i)),P.amber,2); S.draw.dot(c,ax.X(i),ax.Y(d),5,P.red); });
        ro.set(0,S.fmt(sce,2)); ro.set(3,"—");
        S.draw.label(c,"mesures (rouge)",ax.R-8,ax.T+12,{align:"right",color:P.red,size:fs});
        if(sce<2) nt.set("Bravo : la courbe colle aux données (somme des carrés "+S.fmt(sce,2)+"). Les mesures viennent de y = 3·e<sup>0,4t</sup>, avec un peu de bruit.","ok");
        else nt.set("Tire les poignées pour rapprocher la courbe des points rouges (objectif : somme des carrés &lt; 2, ici "+S.fmt(sce,1)+"). Indice : le 1er point donne y₀ ; entre deux points voisins, y est multiplié par e<sup>k</sup>.","warn");
        hand().forEach(function(h){ M6.handle(S,c,h.x,h.y,P.violet,false,8); });
        S.draw.label(c,"y₀",ax.X(0)+14,ax.Y(Y0)-12,{color:P.violet,size:fs,align:"left"}); S.draw.label(c,"k = "+S.fmt(r,2),ax.X(6)-12,ax.Y(f(6))-14,{color:P.violet,size:fs,align:"right"});
      } else {
        ro.set(0,"—");
        S.draw.line(c,ax.X(0),ax.Y(KK),ax.X(T1),ax.Y(KK),P.grey,1.2,[5,4]);
        S.draw.label(c,"K = "+S.fmt(KK,0),ax.X(T1)-30,ax.Y(KK)-14,{size:fs,align:"right",color:P.grey});
        if(Y0<KK/2 && r>0){
          var ts=Math.log((KK-Y0)/Y0)/r;
          S.draw.line(c,ax.X(0),ax.Y(KK/2),ax.X(Math.min(ts,T1)),ax.Y(KK/2),P.red,1.4,[4,4]);
          S.draw.line(c,ax.X(KK>0?Math.min(ts,T1):0),ax.Y(KK/2),ax.X(Math.min(ts,T1)),ax.Y(0),P.red,1.2,[4,4]);
          if(ts<=T1){ S.draw.dot(c,ax.X(ts),ax.Y(KK/2),7,P.red); S.draw.label(c,"inflexion (t = "+S.fmt(ts,1)+" ; y = K/2)",ax.X(ts)+10,ax.Y(KK/2)+22,{size:fs,align:"left",color:P.red}); }
          ro.set(3,"t = "+S.fmt(ts,2)+", y = "+S.fmt(KK/2,1));
          nt.set("Au point d'inflexion, y = K/2 et la vitesse y' = kK/4 = "+S.fmt(r*KK/4,2)+" est maximale.","ok");
        } else { ro.set(3,"hors du graphique"); nt.set(r<=0?"Avec k ≤ 0 la population ne croît pas.":"Ici y₀ ≥ K/2 : on est déjà après l'inflexion, la courbe est concave dès le départ.","warn"); }
        hand().forEach(function(h){ M6.handle(S,c,h.x,h.y,P.violet,false,8); });
      }
      ro.set(1,S.fmt(f(6),2)); ro.set(2,S.fmt(fp(6),2));
    });
    M6.drag(c,hand,function(i,p){ var h=hand()[i], v=ax.iy(p.y);
      if(h.id==="y0") y0.set(M6.clamp(Math.round(v*10)/10,1,10));
      else if(h.id==="k"){ var yy=Math.max(0.5,v); kk.set(M6.clamp(Math.round(Math.log(yy/y0.value)/6*100)/100,-0.5,1)); }
      else if(h.id==="K") K.set(M6.clamp(Math.round(v/5)*5,20,100));
      k.redraw(); },{r:28});
  }
});

SFA.sim({
  id:"m6-c02-comparees", ch:"c02", tag:"Croissances comparées",
  titre:"Qui gagne à l'infini : e^x, x^n ou ln x ?",
  resume:"Fais grandir x : une course entre ln x, x^n et e^x, et le quotient qui s'effondre vers 0.",
  but:"Choisis le quotient puis fais grandir x (curseur ou glisse sur le graphique). En haut, la courbe du quotient ; en bas, la course des trois fonctions (barres en échelle logarithmique). Même pour n = 5, l'exponentielle finit toujours par écraser la puissance.",
  aRetenir:"lim x<sup>n</sup>/e<sup>x</sup> = 0 quand x → +∞ (pour tout n) ; lim ln x / x<sup>n</sup> = 0 ; lim x<sup>n</sup>·e<sup>−x</sup> = 0. Ordre de croissance : ln x ≪ x<sup>n</sup> ≪ e<sup>x</sup>. Mais pour x petit, une puissance peut très bien être plus grande que e<sup>x</sup>.",
  piege:"Le quotient peut d'abord monter très haut avant de redescendre (pour n = 5 il vaut déjà 21 en x = 5). Dire « elle finit par gagner » ne veut pas dire « elle gagne tout de suite ».",
  build:function(k,S){
    var c=M6.canvas(k,.95,380), P=S.draw.palette;
    var q=k.seg("Quotient",[["pe","x^n / e^x"],["lx","ln x / x^n"]],"pe");
    var n=k.slider("Exposant n",1,5,1,3,"",null);
    var x=k.slider("x",1,40,0.5,10,"",null);
    var ro=k.readouts(["Numérateur","Dénominateur","Quotient","x où le quotient est maximal"]);
    var nt=k.note("","ok"), ax=null;
    k.draw(function(){
      c.clear(); var N=n.value, X=x.value, mode=q.value, ctx=c.ctx, W=c.W, H=c.H, fs=M6.fs(c,12);
      function num(v){return mode==="pe"?Math.pow(v,N):Math.log(v);} function den(v){return mode==="pe"?Math.exp(v):Math.pow(v,N);}
      function r(v){return num(v)/den(v);}
      var xmaxPt = mode==="pe"?N:Math.exp(1/N);
      var xe=Math.max(10,Math.ceil(Math.max(X*1.25,mode==="pe"?N*3.2:xmaxPt*4)/5)*5);
      var ymax = (mode==="pe"?r(N):r(xmaxPt))*1.2;
      var gh=Math.round(H*0.62), sub={W:W,H:gh,ctx:ctx,clear:c.clear};
      ax=S.draw.axes(sub,{x0:0,x1:xe,y0:0,y1:ymax,xl:"x",yl:"quotient",b:28});
      S.draw.area(sub,ax,function(v){return v>0?r(v):0;},0,xe,P.mat,0.08);
      S.draw.fn(sub,ax,function(v){return v>0?r(v):NaN;},P.mat,3);
      var yq=Math.max(0,r(X));
      S.draw.line(c,ax.X(X),ax.Y(0),ax.X(X),ax.Y(Math.min(yq,ymax)),P.red,1.4,[4,4]);
      M6.handle(S,c,ax.X(X),ax.Y(Math.min(yq,ymax)),P.red,false,8);
      S.draw.dot(c,ax.X(xmaxPt),ax.Y(r(xmaxPt)),4.5,P.green); S.draw.label(c,"maximum",ax.X(xmaxPt)+10,ax.Y(r(xmaxPt))-12,{size:fs,color:P.green,align:"left"});
      /* la course : trois barres en échelle logarithmique (longueur = log10 de la valeur, à partir de 1) */
      var oy=gh+16, bh=Math.max(16,Math.round((H-gh-34)/3)-4), lx=64, rx=W-14, items=[["ln x",Math.log(X),P.green],["x"+(N>1?M6.sup(N):""),Math.pow(X,N),P.amber],["e^x",Math.exp(X),P.mat]];
      var lmax=Math.max(1,Math.ceil(Math.log10(Math.max(Math.exp(Math.min(X,300)),10))));
      S.draw.text(c,"La course en x = "+S.fmt(X,1)+" (échelle log : chaque graduation = ×10)",12,oy-2,{size:11,align:"left",color:P.grey,weight:700});
      items.forEach(function(it,i){ var y=oy+10+i*(bh+4), v=Math.max(it[1],1e-9), L10=Math.max(0,Math.log10(v)), w=(rx-lx)*Math.min(1,L10/lmax);
        S.draw.text(c,it[0],lx-8,y+bh/2,{size:fs,align:"right",color:it[2],math:true});
        ctx.fillStyle="#f1f3f7"; ctx.fillRect(lx,y,rx-lx,bh); ctx.fillStyle=it[2]; ctx.fillRect(lx,y,Math.max(2,w),bh);
        S.draw.text(c,M6.sci(S,it[1]),w>(rx-lx)*0.6?lx+w-8:lx+Math.max(2,w)+6,y+bh/2,{size:12,align:w>(rx-lx)*0.6?"right":"left",color:w>(rx-lx)*0.6?"#fff":it[2]}); });
      ro.set(0,S.sci(num(X))); ro.set(1,S.sci(den(X))); ro.set(2,S.sci(r(X),3)); ro.set(3,S.fmt(xmaxPt,2));
      nt.set(mode==="pe"?"x = "+S.fmt(X,1)+" : "+(r(X)>1?"x^"+N+" est encore plus grand que e^x (quotient &gt; 1).":"e^x a pris le dessus (quotient &lt; 1) et l'écart se creuse : le quotient tend vers 0."):"ln x / x^"+N+" vaut "+S.sci(r(X),3)+" : la puissance écrase le logarithme.", "ok");
    });
    M6.drag(c,function(){ if(!ax) return []; var X=x.value, mode=q.value, N=n.value; var yq=mode==="pe"?Math.pow(X,N)/Math.exp(X):Math.log(X)/Math.pow(X,N); return [{x:ax.X(X),y:ax.Y(Math.min(Math.max(0,yq),ax.y1))}]; },function(i,p){ x.set(M6.clamp(Math.round(ax.ix(p.x)*2)/2,1,40)); k.redraw(); },{r:34,miss:function(p,ph){ if(ph==="up"||!ax||p.y>ax.B) return; x.set(M6.clamp(Math.round(ax.ix(p.x)*2)/2,1,40)); k.redraw(); }});
  }
});

/* <v8 m6-c02-etude> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une situation (médicament dans le sang, voiture, T-shirts) dont la courbe et le tableau de variations se construisent étape par étape ; un point porte la tangente, l'image suit la valeur de f */
var GR = D.GREEN, RO = D.RED, VI = D.VI, OR = D.OTX, BL = D.BLUE, E1 = Math.E, E15 = Math.exp(1.5);
var F = {
  A: {v: "t", f: function(t){ return 10 * t * Math.exp(-t / 2); }, g: function(t){ return 5 * (2 - t) * Math.exp(-t / 2); }, xa: 0, xb: 12, x1: 12, y0: -1.3, y1: 8.7, xe: 2, xi: 4, xm: 4, mx: 1, sl: "Temps t après la prise (h)",
    xt: [0, 2, 4, 6, 8, 10], yt: [0, 2, 4, 6, 8], xl: "t (h)", yl: "concentration (mg/L)", eq: ["f(t) = 10t e^{−t/2}"], u: "mg/L", up: "mg/L par h", px: function(s){ return s + " h"; }, sc: function(s){ return ["Dans le sang, " + s + " h après la prise", "Sang, " + s + " h après la prise", "Sang à " + s + " h"]; },
    b0: "0", ouv: 0, asx: false, asy: true, lim: ["0", "0"], ve: "20/e", ex: "2", cc: [1.95, 1.5], cv: [8, 4.6],
    T: [["Pic du médicament : à quelle heure ?", ["f(t) = 10t e^{−t/2}, en mg/L, t heures après la prise", "f(t) = 10t e^{−t/2}, en mg/L, t en heures", "f(t) = 10t e^{−t/2} (mg/L)"], "f(t) : concentration en mg/L, t en heures"], ["1. Domaine : [0 ; +∞[", ["le temps se compte depuis la prise : t ≥ 0"]], ["2. En +∞, f tend vers 0", ["f(0) = 0 ; l'exponentielle l'emporte : asymptote y = 0", "l'exponentielle l'emporte : asymptote y = 0"]], ["3. Dérivée : signe de 2 − t", ["f ′(t) = 5(2 − t) e^{−t/2}, et l'exponentielle est positive", "f ′(t) = 5(2 − t) e^{−t/2}"], "l'exponentielle est toujours positive"],
        ["f ′ > 0 : f augmente", ["la tangente monte tant que t < 2 h"]], ["Pic à 2 h : ≈ 7,36 mg/L", ["f ′(2) = 0 : maximum f(2) = 20/e ≈ 7,36", "maximum : f(2) = 20/e ≈ 7,36"]], ["f ′ < 0 : f diminue", ["le corps élimine le médicament, f se rapproche de 0", "le corps élimine le médicament"]], ["Inflexion à 4 h : ≈ 5,41 mg/L", ["f ″ change de signe : la courbe traverse sa tangente", "la courbe traverse sa tangente"]], ["Pic à 2 h, puis retour vers 0", ["maximum 20/e ≈ 7,36 mg/L, inflexion à 4 h, asymptote y = 0", "maximum ≈ 7,36 mg/L, asymptote y = 0"]]],
    N: ["Modèle d'exemple. Dans la veine, un point violet vaut 0,2 mg/L. Sur le graphique, les points gris sont quelques valeurs calculées : l'étude donnera la courbe entière.", "Modèle d'exemple. Avant la prise, il n'y a rien à mesurer : l'étude commence à t = 0, valeur prise.", "Croissances comparées : t·e<sup>−t/2</sup> → 0 en +∞. L'axe des abscisses est asymptote à la courbe.", "Dérivée d'un produit : 10e<sup>−t/2</sup> − 5t·e<sup>−t/2</sup> = 5(2 − t)e<sup>−t/2</sup>. Elle est positive avant 2, nulle en 2, négative après.", "Le tableau se remplit : flèche qui monte là où f ′ > 0, flèche qui descend là où f ′ < 0. Un point violet = 0,2 mg/L.", "f ″(t) = 2,5(t − 4)e<sup>−t/2</sup> : négative avant 4 h (f concave), positive après (f convexe)."]},
  B: {v: "x", f: function(x){ return Math.exp(2 * x) / x; }, g: function(x){ return (2 * x - 1) * Math.exp(2 * x) / x / x; }, xa: 0.1, xb: 1.5, x1: 1.5, y0: -1.4, y1: 14, xe: 0.5, xi: null, xm: 1, mx: 0, sl: "Vitesse x (centaines de km/h)",
    xt: [0, 0.25, 0.5, 0.75, 1, 1.25], yt: [0, 4, 8, 12], xl: "x", yl: "litres aux 100 km", eq: ["f(x) = ", {f: ["e^{2x}", "x"]}], u: "L", up: "L par unité", px: function(s, x){ return D.nz(100 * x, 0) + " km/h"; }, sc: function(s, x){ return ["À " + D.nz(100 * x, 0) + " km/h, pour faire 100 km", "À " + D.nz(100 * x, 0) + " km/h, sur 100 km", "À " + D.nz(100 * x, 0) + " km/h"]; },
    b0: "0", ouv: 1, asx: true, asy: false, lim: ["+∞", "+∞"], ve: "2e", ex: "0,5", cc: null, cv: [0.62, 11.4],
    T: [["Quelle est la vitesse la plus économe ?", ["f(x) = e^{2x} / x litres aux 100 km, x en centaines de km/h", "f(x) = e^{2x} / x, x en centaines de km/h"], "x : vitesse en centaines de km/h"], ["1. Domaine : ]0 ; +∞[", ["on divise par x : la valeur 0 est interdite"]], ["2. Limites : +∞ aux deux bouts", ["asymptote x = 0 ; en +∞, e^{2x} l'emporte sur x", "asymptote verticale x = 0"]], ["3. Dérivée : signe de 2x − 1", ["f ′(x) = (2x − 1) e^{2x} / x^{2}, et le reste est positif", "f ′(x) = (2x − 1) e^{2x} / x^{2}"]],
        ["f ′ < 0 : f diminue", ["un peu plus vite, et la voiture consomme moins", "plus vite, et elle consomme moins"]], ["Minimum à 50 km/h : ≈ 5,44 L", ["f ′(0,5) = 0 : minimum f(0,5) = 2e ≈ 5,44", "minimum : f(0,5) = 2e ≈ 5,44"]], ["f ′ > 0 : f augmente", ["l'air freine de plus en plus : elle consomme plus", "l'air freine : elle consomme plus"]], ["Convexe partout : pas d'inflexion", ["f ″ > 0 : la courbe reste au-dessus de ses tangentes", "la courbe est au-dessus de ses tangentes"]], ["La plus économe : 50 km/h", ["minimum 2e ≈ 5,44 L aux 100 km, asymptote x = 0", "minimum ≈ 5,44 L, asymptote x = 0"]]],
    N: ["Modèle d'exemple. x = 1 veut dire 100 km/h. Les points gris sont quelques valeurs calculées : l'étude donnera la courbe entière.", "Modèle d'exemple. f a un dénominateur : on écarte x = 0 avant tout calcul. Une vitesse est positive, donc x > 0.", "En 0 : e<sup>2x</sup> → 1 et 1/x → +∞. En +∞ : croissances comparées, e<sup>2x</sup>/x → +∞. Pas d'asymptote horizontale.", "Dérivée d'un quotient : (2x·e<sup>2x</sup> − e<sup>2x</sup>)/x² = (2x − 1)e<sup>2x</sup>/x². Elle s'annule en x = 0,5.", "Le tableau se remplit : flèche qui descend là où f ′ < 0, flèche qui monte là où f ′ > 0.", "f ″(x) = (4x² − 4x + 2)e<sup>2x</sup>/x³ : le trinôme a un discriminant négatif (−16), donc f ″ > 0 sur ]0 ; +∞[."]},
  C: {v: "x", f: function(x){ return 10 * Math.log(x) / x; }, g: function(x){ return 10 * (1 - Math.log(x)) / x / x; }, xa: 0.7, xb: 10, x1: 10, y0: -6, y1: 5, xe: E1, xi: E15, xm: E15, mx: 1, sl: "Quantité x (centaines de T-shirts)",
    xt: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], yt: [-6, -4, -2, 0, 2, 4], xl: "x", yl: "bénéfice par T-shirt (€)", eq: ["f(x) = ", {f: ["10 ln x", "x"]}], u: "€", up: "€ par centaine", px: function(s, x){ return D.fx(100 * x, 0) + " T-shirts"; }, sc: function(s, x){ return [D.fx(100 * x, 0) + " T-shirts imprimés", D.fx(100 * x, 0) + " T-shirts"]; },
    b0: "0", ouv: 1, asx: true, asy: true, lim: ["−∞", "0"], ve: "10/e", ex: "e", cc: [2.75, -2.6], cv: [7.4, -2.6],
    T: [["Quand gagne-t-on le plus par T-shirt ?", ["f(x) = 10 ln(x) / x euros, x en centaines de T-shirts", "f(x) = 10 ln(x) / x, x en centaines"]], ["1. Domaine : ]0 ; +∞[", ["ln x n'existe que si x > 0, et on divise par x"]], ["2. Limites : −∞ en 0, 0 en +∞", ["asymptotes x = 0 et y = 0 : x l'emporte sur ln x", "asymptotes x = 0 et y = 0"]], ["3. Dérivée : signe de 1 − ln x", ["f ′(x) = 10(1 − ln x) / x^{2}, et x^{2} est positif", "f ′(x) = 10(1 − ln x) / x^{2}"]],
        ["f ′ > 0 : f augmente", ["les frais fixes se partagent entre plus de T-shirts", "les frais fixes se partagent"]], ["Maximum à 272 T-shirts : ≈ 3,68 €", ["ln x = 1 pour x = e ≈ 2,72 : f(e) = 10/e ≈ 3,68", "x = e ≈ 2,72 : f(e) = 10/e ≈ 3,68"]], ["f ′ < 0 : f diminue", ["le bénéfice par T-shirt baisse, mais reste positif", "il baisse, mais reste positif"]], ["Inflexion vers 448 T-shirts", ["x = e^{1,5} ≈ 4,48 : la courbe traverse sa tangente", "x = e^{1,5} ≈ 4,48"]], ["Le mieux : environ 272 T-shirts", ["maximum 10/e ≈ 3,68 € par T-shirt, asymptotes x = 0 et y = 0", "maximum 10/e ≈ 3,68 € par T-shirt"]]],
    N: ["Modèle d'exemple. x = 1 veut dire 100 T-shirts : là, le bénéfice est nul. Les points gris sont quelques valeurs calculées : l'étude donnera la courbe entière.", "Modèle d'exemple. Le domaine se cherche avant de dériver : un logarithme demande x > 0.", "En 0 : ln x → −∞ et 1/x → +∞, donc f → −∞. En +∞ : croissances comparées, ln(x)/x → 0.", "Dérivée d'un quotient : 10(1 − ln x)/x². f ′ > 0 si ln x < 1, donc si x < e.", "Le tableau se remplit : flèche qui monte là où f ′ > 0, flèche qui descend là où f ′ < 0. Après x = 1 la courbe reste au-dessus de son asymptote y = 0.", "f ″(x) = 10(2 ln x − 3)/x³ : négative avant e<sup>1,5</sup> (f concave), positive après (f convexe)."]}
};
SFA.sim({
  id: "m6-c02-etude", ch: "c02", tag: "Étude guidée",
  titre: "Étude complète d'une fonction, étape par étape",
  resume: "Un médicament dans le sang : 10t e^(−t/2). Domaine, limites, signe de f ′, variations, convexité : la courbe et le tableau se construisent, et le pic tombe à 2 h.",
  but: "Choisis une situation, puis avance étape par étape : le tableau de variations et la courbe se construisent ensemble. Fais glisser le point sur la courbe : la tangente, le signe de f ′ et l'image du dessus suivent.",
  aRetenir: "L'ordre d'une étude : 1) domaine ; 2) limites aux bornes et asymptotes ; 3) dérivée et son signe ; 4) tableau de variations et extremum ; 5) f ″, convexité et point d'inflexion. On cherche toujours le domaine avant de dériver un logarithme ou un quotient.",
  piege: "Une exponentielle est toujours positive : le signe de f ′ vient du facteur qui reste. Et « f ′ = 0 » ne suffit pas pour un extremum : il faut que f ′ change de signe.",
  build: function(k, S){
    var VH = 620, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28;
    var st = {id: "A", s: 0, x: 0, xt: null, T: 0, wake: 5, drag: false}, d = F.A;
    var sel = k.select("Situation", [["A", "Médicament : 10t e^(−t/2)"], ["B", "Voiture : e^(2x) / x"], ["C", "T-shirts : 10 ln(x) / x"]], "A", function(v){ demo.stop(); st.id = v; d = F[v]; cadre(); etape(1); st.x = d.xa; });
    var se = k.slider("Étape (1 à 5)", 1, 5, 1, 1, "", function(v){ stop(); etape(v); });
    var sl = k.slider(d.sl, 0, 12, 0.01, 0, "", function(v){ stop(); st.xt = null; st.x = v; });
    k.button("Étape suivante", function(){ if (demo.on) stop(); else etape(st.s % 5 + 1); }, true); k.button("Étape précédente", function(){ stop(); etape(Math.max(1, st.s - 1)); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Position du point", "Valeur de f", "Pente f ′", "Extremum"]), nt = D.note(k);
    function cadre(){ sl.el.min = d.xa; sl.el.max = d.xb; sl.el.parentNode.querySelector("label span").textContent = d.sl; }
    function stop(){ if (demo.on){ st.s = Math.max(1, st.s); st.x = D.clamp(Math.round(st.x * 100) / 100, d.xa, d.xb); st.xt = null; se.set(st.s); sl.set(st.x); } demo.stop(); }
    function etape(n){ st.s = n; se.set(n); st.xt = [d.xa, d.xa, d.xb, d.xm, d.xe, d.xm][n]; st.wake = 5; }
    /* ---- démo ---- */
    function drive(t){ var K = [[0, d.xa], [2.3, d.xb], [2.6, d.xb], [3.3, d.xa], [4.5, d.xa], [6.3, d.xb], [6.6, d.xb], [7.6, d.xa], [8.6, d.xa], [10.8, d.xe], [13.4, d.xe], [17, d.xb], [17.3, d.xb], [18.2, d.xm], [22.7, d.xm], [23.6, d.xe], [30, d.xe]], i;
      for (i = 1; i < K.length; i++) if (t >= K[i - 1][0]) st.x = D.lerp(K[i - 1][1], K[i][1], i === 1 ? D.u(t, K[0][0], K[1][0]) : D.ease(D.u(t, K[i - 1][0], K[i][0])));
      st.s = t < 2.6 ? 0 : t < 4.4 ? 1 : t < 6.6 ? 2 : t < 8.6 ? 3 : t < 18.2 ? 4 : 5; se.set(Math.max(1, st.s)); sl.set(st.x); }
    function titre(t){ var i = t < 2.6 ? 0 : t < 4.4 ? 1 : t < 6.6 ? 2 : t < 8.6 ? 3 : t < 10.8 ? 4 : t < 13.4 ? 5 : t < 18.2 ? 6 : t < 22.7 ? 7 : 8; return i; }
    c.pointer(function(type, q){ var p = V.pt(q), a = G.a, z = a && p.x > a.L - 10 && p.x < a.R + 12 && p.y > a.T - 14 && p.y < a.B + 22; if (type === "move"){ c.cv.style.cursor = z ? "ew-resize" : "default"; return; }
      if (type === "down" && z){ stop(); st.drag = true; } if (st.drag && type !== "up"){ var x = a.ix(p.x), r = d.x1 * 0.014; if (Math.abs(x - d.xe) < r) x = d.xe; else if (d.xi && Math.abs(x - d.xi) < r) x = d.xi; st.xt = null; st.x = D.clamp(Math.round(x * 100) / 100, d.xa, d.xb); sl.set(st.x); k.redraw(); } if (type === "up") st.drag = false; });
    /* ---- images ---- */
    function h1(i){ var z = Math.sin(i * 127.1 + 3.7) * 43758.5453; return z - Math.floor(z); }
    function cadreImg(ctx, x, y, w, h, fn){ ctx.save(); D.rr(ctx, x, y, w, h, 9); ctx.clip(); D.raw(ctx, fn); ctx.restore(); }
    function veine(ctx, x, y, w, h, v){ cadreImg(ctx, x, y, w, h, function(){ var dk = D.dk(ctx), i, e = 9, L = w + 60; ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#5b2a2f"], [0.5, "#74383a"], [1, "#4c2227"]] : [[0, "#f3b9ae"], [0.5, "#fbe0d8"], [1, "#eeaa9f"]]); ctx.fillRect(x, y, w, h);
      function gr(X, Y, r, a){ ctx.save(); ctx.translate(X, Y); ctx.rotate(a); ctx.scale(1, 0.78); D.disc(ctx, 0, 0, r, D.rad(ctx, -r * 0.3, -r * 0.4, r * 0.1, r * 1.15, [[0, "#ee7468"], [0.75, "#cc3b34"], [1, "#a3241f"]])); D.disc(ctx, 0, 0, r * 0.5, D.rad(ctx, 0, r * 0.12, 0, r * 0.52, [[0, "#a92a25"], [1, "rgba(196,58,50,.25)"]])); ctx.restore(); }
      for (i = 0; i < 20; i++){ var yy = y + e + 13 + ((i * 7 + 3) % 20) / 19 * (h - 2 * e - 26); ctx.globalAlpha = 0.86; gr(x - 30 + ((i / 20 + 0.03 * h1(i)) * L + 52 * st.T) % L, yy + 2 * Math.sin(st.T + i), 11.5 + 2.5 * h1(i + 9), h1(i + 3) * 3 + st.T * 0.25 * (h1(i) - 0.5)); } ctx.globalAlpha = 1;
      var n = v / 0.2, m = Math.ceil(n - 1e-6), g = 1.5; for (i = 0; i < m; i++){ var Y = y + e + 6 + h1(i + 200) * (h - 2 * e - 12), q2 = (Y - y - h / 2) / (h / 2), X = x - 6 + (((i * 0.61803) % 1) * (w + 12) + 46 * (1.12 - q2 * q2) * st.T) % (w + 12), al = D.clamp(n - i, 0, 1), r = 4.6; ctx.globalAlpha = al; D.disc(ctx, X, Y, r + 1.3, dk ? "rgba(20,10,30,.7)" : "rgba(255,255,255,.92)"); D.disc(ctx, X, Y, r, D.rad(ctx, X - 1.5, Y - 1.6, 0, r * 1.3, [[0, "#b18cff"], [1, "#5a2cc0"]])); } ctx.globalAlpha = 1;
      [[y, y + e, 1], [y + h - e, y + h, -1]].forEach(function(b){ ctx.fillStyle = D.lin(ctx, 0, b[0], 0, b[1], b[2] > 0 ? [[0, "#8e2f35"], [0.6, "#c4565a"], [1, "#e08a86"]] : [[0, "#e08a86"], [0.4, "#c4565a"], [1, "#8e2f35"]]); ctx.fillRect(x, b[0], w, b[1] - b[0]); }); }); }
    /* voiture de profil (dessin du lot M1) : x = milieu, y = sol, L = longueur */
    function voiture(ctx, x, y, L, rot){ var r = L * 0.082, j; function p(a, b){ return [x + a * L, y + b * L]; } function tr(P){ ctx.beginPath(); P.forEach(function(q, n){ var a = p(q[0], q[1]); if (!n) ctx.moveTo(a[0], a[1]); else if (q.length > 2){ var b = p(q[2], q[3]); ctx.quadraticCurveTo(a[0], a[1], b[0], b[1]); } else ctx.lineTo(a[0], a[1]); }); ctx.closePath(); }
      ctx.beginPath(); ctx.ellipse(x, y + 1, L * 0.5, L * 0.03, 0, 0, 6.2832); ctx.fillStyle = "rgba(10,18,32,.35)"; ctx.fill();
      tr([[-0.485, -0.075], [-0.5, -0.2, -0.47, -0.235], [-0.4, -0.25], [-0.3, -0.385, -0.17, -0.392], [0.02, -0.395], [0.1, -0.395, 0.24, -0.25], [0.41, -0.222, 0.47, -0.18], [0.505, -0.15, 0.49, -0.075]]); ctx.fillStyle = D.lin(ctx, 0, y - L * 0.4, 0, y - L * 0.06, [[0, "#5aa0dc"], [0.45, "#2b74b8"], [1, "#174a7d"]]); ctx.fill();
      tr([[-0.345, -0.253], [-0.27, -0.355, -0.17, -0.362], [-0.07, -0.363], [-0.07, -0.253]]); ctx.fillStyle = D.lin(ctx, 0, y - L * 0.36, 0, y - L * 0.25, [[0, "#dcecf8"], [1, "#8fb2cf"]]); ctx.fill(); tr([[-0.045, -0.253], [-0.045, -0.363], [0.02, -0.364], [0.08, -0.362, 0.185, -0.253]]); ctx.fill();
      D.rr(ctx, x + L * 0.43, y - L * 0.185, L * 0.05, L * 0.032, 3); ctx.fillStyle = "#fff1c4"; ctx.fill(); D.rr(ctx, x - L * 0.492, y - L * 0.2, L * 0.03, L * 0.045, 2); ctx.fillStyle = "#d23a2e"; ctx.fill(); D.rr(ctx, x - L * 0.49, y - L * 0.095, L * 0.98, L * 0.03, 3); ctx.fillStyle = "#12304f"; ctx.fill();
      [-0.295, 0.305].forEach(function(o){ var xx = x + o * L, yy = y - r; D.disc(ctx, xx, yy, r * 1.17, "#0f2238"); D.disc(ctx, xx, yy, r, "#23272e"); D.disc(ctx, xx, yy, r * 0.62, "#ccd4dd"); ctx.strokeStyle = "#6d7784"; ctx.lineWidth = Math.max(1, r * 0.13); for (j = 0; j < 5; j++){ var a = rot + j * 1.2566; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + Math.cos(a) * r * 0.55, yy + Math.sin(a) * r * 0.55); ctx.stroke(); } }); }
    function route(ctx, x, y, w, h, v, X){ cadreImg(ctx, x, y, w, h, function(){ var dk = D.dk(ctx), sol = y + h - 17, i, s = st.dist || 0; ctx.fillStyle = D.lin(ctx, 0, y, 0, sol, dk ? [[0, "#1b2a43"], [1, "#2a3e5e"]] : [[0, "#d9e8f5"], [1, "#f3f7fb"]]); ctx.fillRect(x, y, w, h);
      for (i = 0; i < 9; i++){ var hx = x - 90 + (((i * 84 - s * 26) % 756) + 756) % 756; ctx.fillStyle = dk ? "#22395a" : "#c3d6c9"; ctx.beginPath(); ctx.ellipse(hx, sol - 4, 62, 17 + 9 * h1(i), 0, 3.1416, 6.2832); ctx.fill(); }
      ctx.fillStyle = D.lin(ctx, 0, sol - 5, 0, y + h, dk ? [[0, "#3a4860"], [1, "#2b374b"]] : [[0, "#8f9aa8"], [1, "#74808f"]]); ctx.fillRect(x, sol - 5, w, 40); for (i = 0; i < 12; i++){ ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(x - 60 + (((i * 62 - s * 150) % 744) + 744) % 744, sol + 7, 34, 2.6); }
      var bw = 62, bx = x + w - bw - 12, L = Math.min(178, w - bw - 70), cx = x + (w - bw - 12) / 2; for (i = 0; i < 5; i++) if (X > 0.55){ var lx = cx - L * 0.55 - 8 - ((s * 170 + i * 37) % 60); ctx.strokeStyle = dk ? "rgba(200,220,255,.4)" : "rgba(70,100,140,.35)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(lx, sol - 14 - i * 10); ctx.lineTo(lx - 14 * X, sol - 14 - i * 10); ctx.stroke(); }
      voiture(ctx, cx, sol + 2, L, s * 11);
      /* bidon gradué : litres brûlés sur 100 km */
      var by = y + 6, bh = h - 14, hv = (bh - 6) * Math.min(14, v) / 14; D.rr(ctx, bx, by, bw, bh, 7); ctx.fillStyle = dk ? "#12203a" : "rgba(255,255,255,.93)"; ctx.fill(); ctx.save(); D.rr(ctx, bx + 3, by + 3, bw - 6, bh - 6, 5); ctx.clip(); ctx.fillStyle = D.lin(ctx, bx, 0, bx + bw, 0, [[0, "#f0b14a"], [0.5, "#ffd07c"], [1, "#dd9223"]]); ctx.fillRect(bx, by + bh - 3 - hv, bw, hv + 3); ctx.restore(); D.rr(ctx, bx, by, bw, bh, 7); ctx.strokeStyle = dk ? "#8fa6c8" : "#5f6b7a"; ctx.lineWidth = 2; ctx.stroke();
      [4, 8, 12].forEach(function(g){ var gy = by + bh - 3 - (bh - 6) * g / 14; D.line(ctx, [[bx + 2, gy], [bx + 12, gy]], dk ? "#c5d3e8" : "#33445c", 1.5); D.T(ctx, g + " L", bx + bw - 7, gy, {s: 12.2, w: 800, a: "right", c: dk && g / 14 * (bh - 6) > hv ? "#dfe9f7" : "#1f2f47"}); }); }); }
    function pull(ctx, x, y, w, h, v, X){ cadreImg(ctx, x, y, w, h, function(){ var dk = D.dk(ctx), n = 10, i, j, pw = (w - 16) / n, base = y + h - 12, C = ["#2b74b8", "#e08a1e", "#17946f", "#7a4fd0", "#cf4a40"], hh = Math.min(13.4, (h - 20) / 5); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#1b2a43"], [1, "#24365a"]] : [[0, "#eef3f8"], [1, "#dde6ef"]]); ctx.fillRect(x, y, w, h);
      for (i = 0; i < n; i++) for (j = 0; j < 5; j++){ var al = D.clamp((X - i) * 5 - j, 0, 1), px = x + 8 + i * pw + 2, wv = pw - 4, py = base - (j + 1) * hh, cl = C[i % 5]; if (al <= 0){ if (j === 0){ ctx.fillStyle = dk ? "rgba(160,190,235,.13)" : "rgba(19,35,58,.07)"; D.rr(ctx, px, py + 2, wv, hh - 2, 4); ctx.fill(); } continue; }
        ctx.globalAlpha = al; D.rr(ctx, px, py - (1 - al) * 10, wv, hh - 1.2, 4); ctx.fillStyle = D.lin(ctx, 0, py, 0, py + hh, [[0, D.shade(cl, 0.32)], [0.45, cl], [1, D.shade(cl, -0.25)]]); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(px + wv / 2, py - (1 - al) * 10, Math.min(6, wv * 0.2), 0.25, 2.9); ctx.stroke(); ctx.globalAlpha = 1; }
      ctx.fillStyle = D.lin(ctx, 0, base - 1, 0, base + 8, [[0, "#c9a271"], [1, "#9a7546"]]); ctx.fillRect(x, base - 1, w, 8); ctx.fillStyle = "rgba(15,27,45,.18)"; ctx.fillRect(x, base + 7, w, 5); }); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, s = st.s, i, x = Math.round(st.x * 100) / 100; if (Math.abs(x - d.xe) < 0.006) x = d.xe; else if (d.xi && Math.abs(x - d.xi) < 0.006) x = d.xi; x = D.clamp(x, d.xa, d.xb);
      var v = d.f(x), g = d.g(x), pic = x === d.xe, inf = d.xi !== null && x === d.xi, sg = pic ? 0 : g > 0 ? 1 : -1, col = sg > 0 ? GR : sg < 0 ? RO : VI, xd = on && st.id === "A" && x !== 2 && x !== 4 ? Math.round(x * 10) / 10 : x, vd = d.f(xd), gd = d.g(xd), xs = x === E1 ? "e ≈ 2,72" : x === E15 ? "e^{1,5} ≈ 4,48" : D.nz(xd, 2), cache = on && t < 8.6;
      /* bandeau */
      var ti = on ? titre(t) : s < 4 ? s : s === 4 ? (pic ? 5 : (x < d.xe ? 4 : 6)) : pic ? 5 : inf || !d.xi ? 7 : -1, tc = ti === 5 || ti === 8 ? VI : ti === 4 || ti === 6 ? ((ti === 4) === !!d.mx ? GR : RO) : ti === 7 ? BL : D.INK;
      if (ti >= 0) D.head(ctx, W, [[d.T[ti][0], tc]], mob && d.T[ti][2] ? [d.T[ti][2]] : d.T[ti][1]); else { var cx0 = x > d.xi; D.head(ctx, W, [["f est " + (cx0 ? "convexe" : "concave") + " ici", BL]], [(cx0 ? "f ″ > 0 : la courbe est au-dessus de sa tangente" : "f ″ < 0 : la courbe est sous sa tangente")]); }
      /* image de la situation */
      var y0 = 90, hs = 128; D.card(ctx, 10, y0, W - 20, hs); var vt = cache ? "?" : (Math.abs(vd - +vd.toFixed(2)) < 1e-9 ? "" : "≈ ") + D.fx(vd, 2) + " " + (st.id === "C" ? "€ par T-shirt" : d.u), wv = D.tw(ctx, vt, 15, 800); D.T(ctx, vt, W - 24, y0 + 16, {s: 15, w: 800, a: "right", c: v < 0 && !cache ? RO : VI}); D.fit(ctx, d.sc(D.nz(xd, 2), x), 24, y0 + 16, W - 60 - wv, {s: 14, w: 800, a: "left"});
      (st.id === "A" ? veine : st.id === "B" ? route : pull)(ctx, 18, y0 + 31, W - 36, hs - 39, v, x);
      /* graphe */
      var y1 = 226, hg = 256; D.card(ctx, 10, y1, W - 20, hg); D.fit(ctx, [d.yl], 24, y1 + 22, W * 0.5, {s: 13, w: 800, a: "left", c: D.MUT}); D.eq(ctx, d.eq, W - 26, y1 + (st.id === "A" ? 22 : 26), {s: st.id === "A" ? 17 : 15.5, a: "right"});
      var L = 44, R = W - 28, T = y1 + 52, B = y1 + hg - 28, x0 = -0.06 * d.x1, a = G.a = {L: L, R: R, T: T, B: B, X: function(z){ return L + (z - x0) / (d.x1 - x0) * (R - L); }, Y: function(z){ return B - (z - d.y0) / (d.y1 - d.y0) * (B - T); }, ix: function(p){ return x0 + (p - L) / (R - L) * (d.x1 - x0); }}, X = a.X, Y = a.Y, gc = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)", ac = dk ? "#8a97aa" : "#5f6b7a";
      D.raw(ctx, function(){ d.xt.forEach(function(z){ D.line(ctx, [[X(z), T], [X(z), B]], gc, 1); }); d.yt.forEach(function(z){ D.line(ctx, [[L, Y(z)], [R, Y(z)]], gc, 1); }); });
      d.xt.forEach(function(z, n){ if (!(mob && st.id === "B" && n % 2)) D.T(ctx, D.nz(z, 2), X(z), B + 13, {s: 12.4, w: 600, c: D.MUT}); }); D.T(ctx, d.xl, R + 6, B + 13, {s: 13.5, w: 800, a: "right"}); d.yt.forEach(function(z){ D.T(ctx, D.nz(z, 0), L - 8, Y(z), {s: 12.4, w: 600, c: D.MUT, a: "right"}); });
      ctx.save(); ctx.beginPath(); ctx.rect(L, T - 6, R - L + 4, B - T + 6); ctx.clip();
      if (s >= 1){ D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(L, T, X(0) - L, B - T); ctx.clip(); ctx.fillStyle = dk ? "rgba(231,120,110,.14)" : "rgba(200,55,45,.08)"; ctx.fillRect(L, T, X(0) - L, B - T); ctx.strokeStyle = dk ? "rgba(231,120,110,.6)" : "rgba(200,55,45,.4)"; ctx.lineWidth = 1.2; for (i = -30; i < 40; i++){ ctx.beginPath(); ctx.moveTo(L, T + i * 9 + 24); ctx.lineTo(L + 30, T + i * 9 - 6); ctx.stroke(); } ctx.restore(); }); }
      D.raw(ctx, function(){ D.line(ctx, [[X(0), T - 4], [X(0), B]], ac, 1.6); D.line(ctx, [[L, Y(0)], [R, Y(0)]], ac, 1.6); }); if (s === 1) D.line(ctx, [[X(0), Y(0)], [X(0) + (R - X(0)) * (on ? D.ease(D.u(t, 2.6, 4)) : 1), Y(0)]], GR, 5);
      if (s === 1){ D.raw(ctx, function(){ D.disc(ctx, X(0), Y(0), 6, d.ouv ? (dk ? D.N.card : "#ffffff") : D.nt(ctx, GR)); }); ctx.strokeStyle = GR; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(X(0), Y(0), 6, 0, 6.2832); ctx.stroke(); D.T(ctx, d.v + (d.ouv ? " > 0" : " ≥ 0"), X(d.x1 * 0.5), Y(0) - 15, {s: 15, w: 800, c: GR, halo: true}); }
      if (s >= 2){ if (d.asx){ D.line(ctx, [[X(0), T - 4], [X(0), B]], OR, 2.6, [7, 5]); D.T(ctx, "x = 0", X(0) + 8, st.id === "B" ? Y(2) : T + 8, {s: 13.5, w: 800, a: "left", c: OR, halo: true}); } if (d.asy){ D.line(ctx, [[X(0), Y(0)], [R, Y(0)]], OR, 2.6, [7, 5]); D.T(ctx, "asymptote y = 0", R - 4, Y(0) + 11, {s: 13, w: 800, a: "right", c: OR, halo: true}); } }
      if (s >= 3){ var g1 = d.mx ? GR : RO, g2 = d.mx ? RO : GR; D.line(ctx, [[X(0) + 2, B - 2.5], [X(d.xe) - 2, B - 2.5]], g1, 5); D.line(ctx, [[X(d.xe) + 2, B - 2.5], [R, B - 2.5]], g2, 5); if (s === 3){ [[(X(0) + X(d.xe)) / 2, g1, d.mx ? "+" : "−"], [X({A: 4.6, B: 1, C: 7}[st.id]), g2, d.mx ? "−" : "+"]].forEach(function(z){ D.T(ctx, "f ′ " + (z[2] === "+" ? "> 0" : "< 0"), z[0], st.id === "C" ? B - 18 : Y(0) - 15, {s: X(d.xe) - X(0) < 56 ? 13 : 15, w: 800, c: z[1], halo: true}); }); } }
      /* courbe : grise tant que l'on cherche, colorée par le signe de f ′ à partir de l'étape 4 */
      function arc(p, q, cl, w){ var P = [], m = 90; if (q <= p) return; for (i = 0; i <= m; i++){ var z = p + (q - p) * i / m; P.push([X(z), D.clamp(Y(d.f(z)), T - 400, B + 400)]); } D.line(ctx, P, cl, w); }
      var x00 = d.ouv ? 0.02 : 0, front = s >= 4 ? (on && t < 17 ? x : d.x1) : on ? 0 : x; if (s >= 4){ arc(x00, Math.min(front, d.xe), d.mx ? GR : RO, 4); arc(d.xe, front, d.mx ? RO : GR, 4); } else arc(x00, front, "#8b98ab", 3);
      ctx.restore();
      if (s < 4) for (i = 0; i <= 12; i++){ var zq = d.xa + (d.xb - d.xa) * i / 12; if (!on || t > 2.3 || st.x >= zq) D.disc(ctx, X(zq), Y(d.f(zq)), 4, dk ? "#8ea2c0" : "#93a1b5"); }
      var hid = on && s < 4, px = X(x), py = Y(v), ex = X(d.xe), ey = Y(d.f(d.xe)), boxes = [];
      if (s >= 5){ if (d.cc) D.tag(ctx, "concave", X(d.cc[0]), Y(d.cc[1]), {s: 13, c: BL}); D.tag(ctx, "convexe", X(d.cv[0]), Y(d.cv[1]), {s: 13, c: BL}); }
      if (hid){ D.line(ctx, [[px, T], [px, B]], D.rgba("#7186a3", 0.8), 1.8, [4, 4]); D.disc(ctx, px, Y(0), 6.5, VI); }
      else { if (s >= 3){ var m = -d.g(x) * (B - T) / (d.y1 - d.y0) / ((R - L) / (d.x1 - x0)), n1 = (mob ? 46 : 62) / Math.sqrt(1 + m * m); ctx.save(); ctx.beginPath(); ctx.rect(L, T - 10, R - L + 6, B - T + 10); ctx.clip(); D.line(ctx, [[px - n1, py - m * n1], [px + n1, py + m * n1]], D.INK, 2.4); ctx.restore(); }
        if (s >= 4 && front >= d.xe - 1e-9){ if (s < 5 || !d.xi) D.line(ctx, [[ex, d.mx && !pic ? ey : ey + 31], [ex, Y(0)]], D.rgba("#6236c4", 0.55), 1.6, [4, 4]); else D.line(ctx, [[X(d.xi), Y(d.y0)], [X(d.xi), Y(d.f(d.xi))]], D.rgba(BL, 0.55), 1.6, [4, 4]); D.dot(ctx, ex, ey, VI, 5.5); var te = (d.mx ? "max" : "min") + " ≈ " + D.fx(d.f(d.xe), 2), we = D.tw(ctx, te, 14.5, 800); D.T(ctx, te, ex + (d.mx ? 12 : 0), ey + (d.mx ? -13 : 20), {s: 14.5, w: 800, c: VI, halo: true, a: d.mx ? "left" : "center"}); boxes.push(d.mx ? [ex + 8, ey - 26, ex + 16 + we, ey] : [ex - we / 2 - 4, ey, ex + we / 2 + 4, ey + 32]); }
        if (s >= 5 && d.xi){ D.dot(ctx, X(d.xi), Y(d.f(d.xi)), BL, 5.5); }
        if (s >= 3 && s < 5){ var tg = "f ′ " + (pic ? "= 0" : g > 0 ? "> 0" : "< 0"), wt = D.tw(ctx, tg, 14, 800), tx = px + 13, ty = py + (pic ? (d.mx ? 19 : -18) : g > 0 ? 15 : -15); if (pic) tx = px - wt / 2; else if (tx + wt > R - 2){ tx = px - 13 - wt; ty = g > 0 ? py - 15 : py + (st.id === "A" || st.id === "C" ? -26 : 15); if (g < 0) tx = R - 4 - wt; } var bx = [tx - 3, ty - 9, tx + wt + 3, ty + 9]; if (ty < B - 12 && !boxes.some(function(b){ return bx[0] < b[2] && bx[2] > b[0] && bx[1] < b[3] && bx[3] > b[1]; })) D.T(ctx, tg, tx, ty, {s: 14, w: 800, a: "left", c: col, halo: true}); }
        D.raw(ctx, function(){ D.disc(ctx, px, py, 9, dk ? "#0f1b2e" : "#ffffff"); }); D.disc(ctx, px, py, 7, s >= 4 ? col : D.INK); if (!on && !st.drag) D.appel(ctx, px, py, 9, s >= 4 ? col : D.INK, st.T); }
      /* tableau de variations */
      var yt = 490, ht = 120, xl = mob ? 62 : 74, r1 = yt + 27, r2 = yt + 54, xA = xl + (mob ? 24 : 32), xB = W - (mob ? 34 : 40), xC = (xA + xB) / 2, yh = r2 + 15, yb = yt + ht - 15, gl = dk ? "rgba(150,180,230,.28)" : "#cfd7e2"; D.card(ctx, 10, yt, W - 20, ht); D.raw(ctx, function(){ D.line(ctx, [[14, r1], [W - 14, r1]], gl, 1.3); D.line(ctx, [[14, r2], [W - 14, r2]], gl, 1.3); D.line(ctx, [[xl, yt + 5], [xl, yt + ht - 5]], gl, 1.3); });
      function q(txt, X0, Y0, ok, cl, sz, al){ D.T(ctx, ok ? txt : "?", X0, Y0, {s: ok ? sz || 15 : 14, w: ok ? 800 : 700, c: ok ? cl || D.INK : dk ? "#8296b5" : "#8a97a8", a: al || "center"}); }
      D.T(ctx, d.v, (12 + xl) / 2, yt + 15, {s: 15, w: 800}); D.T(ctx, "f ′(" + d.v + ")", (12 + xl) / 2, (r1 + r2) / 2, {s: 15, w: 800}); D.T(ctx, "f(" + d.v + ")", (12 + xl) / 2, (r2 + yt + ht) / 2, {s: 15, w: 800});
      q("0", xA, yt + 15, s >= 1); q("+∞", xB, yt + 15, s >= 1); q(d.ex, xC, yt + 15, s >= 3, VI);
      var ym = (r1 + r2) / 2; q(d.mx ? "+" : "−", (xA + xC) / 2, ym, s >= 3, d.mx ? GR : RO, 20); q(d.mx ? "−" : "+", (xC + xB) / 2, ym, s >= 3, d.mx ? RO : GR, 20); q("0", xC, ym, s >= 3, VI);
      if (d.ouv && s >= 1) D.raw(ctx, function(){ [0, 4].forEach(function(o){ D.line(ctx, [[xA - 14 + o, r1 + 2], [xA - 14 + o, yt + ht - 6]], ac, 1.6); }); });
      var eb = d.mx ? yb : yh, em = d.mx ? yh : yb, dep = d.ouv ? 10 : 4; q(d.lim[0], xA + dep, eb, s >= 2, null, 15); q(d.lim[1], xB, eb, s >= 2, null, 15); var mo = s >= 4 && (!on || t >= 10.8); q(d.ve, xC, em, mo, VI, 16);
      var ua = s < 4 ? 0 : on && t < 17 ? D.u(x, d.xa, d.xe) : 1, ub = s < 4 ? 0 : on && t < 17 ? D.u(x, d.xe, d.xb) : 1, A1 = [xA + dep + 20, eb], A2 = [xC - 28, em], A3 = [xC + 28, em], A4 = [xB - 20, eb]; function mi(p, r, u){ return [D.lerp(p[0], r[0], u), D.lerp(p[1], r[1], u)]; }
      var m1 = mi(A1, A2, ua), m2 = mi(A3, A4, ub); if (ua > 0.03) D.arrow(ctx, A1[0], A1[1], m1[0], m1[1], d.mx ? GR : RO, 3, 11); if (ub > 0.03) D.arrow(ctx, A3[0], A3[1], m2[0], m2[1], d.mx ? RO : GR, 3, 11);
      if (s >= 4 && (!on || t >= 17) && !pic){ var mm = x < d.xe ? mi(A1, A2, D.u(x, d.xa, d.xe)) : mi(A3, A4, D.u(x, d.xe, d.xb)); D.dot(ctx, mm[0], mm[1], col, 6); }
      V.end();
      /* cases et note */
      var hx = function(z){ return z.replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>"); };
      ro.set(0, st.id === "A" ? hx(xs) + " h" : hx(xs) + " (" + d.px(xs, x) + ")"); ro.set(1, cache ? "?" : (Math.abs(vd - +vd.toFixed(2)) < 1e-9 ? "" : "≈ ") + D.fx(vd, 2) + " " + d.u); ro.set(2, on && t < 8.6 || s < 3 ? "?" : pic ? "0" : (Math.abs(gd - +gd.toFixed(2)) < 1e-9 ? "" : "≈ ") + (gd > 0 ? "+" : "") + D.fx(gd, 2)); ro.set(3, mo ? (d.mx ? "max " : "min ") + d.ve + " en\u00a0" + d.v + "\u00a0=\u00a0" + d.ex : "?");
      nt(d.N[s], s >= 4 ? "ok" : "");
    }
    cadre(); drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; st.dist = (st.dist || 0) + dt * st.x; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.xt !== null){ var e = st.xt - st.x; st.x = Math.abs(e) < d.x1 * 0.004 ? st.xt : st.x + e * Math.min(1, dt * 4.5); if (st.x === st.xt) st.xt = null; sl.set(st.x); st.wake = 5; } render(); }).play();
  }
});
})();
/* </v8 m6-c02-etude> */
