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
/* Chapitre 2 : dérivation de exp et ln, croissances comparées, étude de fonctions */
/* <v8 m6-c02-exp-derivee> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la pente et la hauteur deviennent deux barres à la même échelle ; on cherche la base qui les rend égales */
var M = D.M, H = 620, f2 = function(v){ return D.nz(v, 2); }, fd = function(v){ return Math.abs(v - Math.round(v)) < 1e-9 ? D.fx(v, 0) : D.fx(v, 2); };
SFA.sim({
  id:"m6-c02-exp-derivee", ch:"c02", tag:"Classique",
  titre:"Pourquoi e^x est égale à sa dérivée",
  resume:"Base 2, la pente est plus petite que la hauteur ; base 3, elle est plus grande. Entre les deux, une seule base les rend égales : e.",
  but:"Glisse le point le long de la courbe, puis change la base a. Compare les deux barres, dessinées à la même échelle : le rapport pente / hauteur est le même en tout point et vaut ln a.",
  aRetenir:"(a<sup>x</sup>)′ = ln a · a<sup>x</sup>. Le rapport pente / hauteur vaut ln a en tout point. Il vaut 1 pour a = e : c'est pour cela que (e<sup>x</sup>)′ = e<sup>x</sup>. Avec une fonction composée : (e<sup>u(x)</sup>)′ = u′(x)·e<sup>u(x)</sup>.",
  piege:"(e<sup>x</sup>)′ ≠ x·e<sup>x−1</sup> : la règle des puissances (x<sup>n</sup>)′ = n·x<sup>n−1</sup> concerne la variable en bas, pas en exposant.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = false, wake = 5, v = {a:2, x:-1.8};
    var base = k.seg("Base a", [["2", "a = 2"], ["e", "a = e"], ["3", "a = 3"], ["0.5", "a = 1/2"]], "e", function(z){ demo.stop(); var a = z === "e" ? Math.E : +z; sa.set(a); v.a = a; if (v.x !== +sx.value) v.x = +sx.value; wake = 2; });
    var sa = k.slider("Base a, au choix", 0.5, 3.5, 0.01, 2.72, "", function(z){ stop(); v.a = Math.abs(z - Math.E) < 0.006 ? Math.E : z; nom(); }), sx = k.slider("Abscisse x du point", -2, 2.4, 0.05, 1, "", function(z){ stop(); v.x = z; });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Hauteur f(x)", "Pente f′(x)", "Pente / hauteur", "ln a"]), nt = D.note(k);
    function estE(){ return Math.abs(v.a - Math.E) < 1e-6; }
    function nom(){ var s = estE() ? "e" : [2, 3, 0.5].filter(function(z){ return Math.abs(v.a - z) < 1e-6; })[0]; base.set(s == null ? "" : String(s)); }
    function stop(){ if (demo.on){ v.x = D.clamp(Math.round(v.x * 20) / 20, -2, 2.4); v.a = Math.abs(v.a - Math.E) < 0.006 ? Math.E : Math.round(v.a * 100) / 100; sx.set(v.x); sa.set(v.a); nom(); } demo.stop(); wake = 2; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ v.a = va(t, [[7.2, 2], [8.8, 3], [12.4, 3], [13.9, 2.45], [15.9, Math.E]]); v.x = va(t, [[0.1, -1.8], [3, 1], [17.3, 1], [18.9, -0.6], [20.9, 1.25], [21.7, 1]]); sa.set(v.a); sx.set(v.x); nom(); }
    var EX = "*e*^{*x*}", TI = [[0, "Pente = hauteur : quelle courbe ?"],
      [3.2, [["2^{*x*} : la "], ["pente", "OR"], [" est trop faible"]], ["pour une hauteur de 2, une pente de 1,39"]],
      [7.2, "On passe à la base 3"],
      [8.9, [["3^{*x*} : la "], ["pente", "OR"], [" est trop forte"]], ["pour une hauteur de 3, une pente de 3,30"]],
      [12.4, "On cherche entre 2 et 3"],
      [16, [["Base "], ["*e* ≈ 2,718", "VE"], [" : c'est égal"]], ["le point se déplace : pente et hauteur restent égales", "elles restent égales partout"]],
      [22.1, [["C'est " + EX + ", sa propre dérivée"]], ["en tout point, sa pente est égale à sa hauteur", "sa pente est égale à sa hauteur"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h; if (!A) return; h = p.x > A.L - 12 && p.x < A.R + 14 && p.y > A.T - 16 && p.y < A.B + 20; wake = 6;
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; } if (type === "down" && h){ stop(); drag = true; }
      if (drag && type !== "up"){ v.x = D.clamp(Math.round(A.ix(p.x) * 20) / 20, -2, 2.4); sx.set(v.x); } if (type === "up") drag = false; render(); });
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, a = v.a, x0 = v.x, la = Math.log(a), y0 = Math.pow(a, x0), m = la * y0, e = estE(), cache = on && t < 3.2, na = e ? "*e*" : f2(a), P = na + "^{*x*}", eg = on ? t >= 16 : e, fix = !on || t < 7.2 || t >= 8.9;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, e ? [[EX + " : "], ["pente", "OR"], [" = "], ["hauteur", "BL"]] : [[P + " : "], ["pente", "OR"], [Math.abs(la - +la.toFixed(2)) < 1e-9 ? " = " : " ≈ "], [fd(la), "VE"], [" × "], ["hauteur", "BL"]], e ? "elle est sa propre dérivée, en tout point" : la > 1 ? "la pente dépasse la hauteur, en tout point" : Math.abs(la) < 1e-9 ? "courbe plate : pente nulle" : la < 0 ? "pente négative : la courbe descend" : "la pente reste plus petite que la hauteur");
      /* la dérivée, qui se complète */
      M.eq(ctx, eg ? [["(*e*^{*x*})′", "OR"], " = ", ["*e*^{*x*}", "BL"]] : [["(" + P + ")′", "OR"], " = ", [cache ? "?" : "ln " + f2(a), "VE"], " × ", [P, "BL"]], W / 2, 118, {s:mob ? 35 : 41, mx:W - 40});
      M.eq(ctx, eg ? [["pente", "OR"], " = ", ["hauteur", "BL"]] : [["pente", "OR"], cache ? " = " : D.sg(la, 3), [cache ? "?" : D.nz(la, 3), "VE"], " × ", ["hauteur", "BL"]], W / 2, 162, {s:mob ? 19 : 21, mx:W - 40});
      /* courbe, hauteur et pente ; les barres ont la même échelle que l'axe vertical */
      var y1 = Math.max(7, 1.08 * (y0 + Math.max(0, m)), 1.08 * y0), ym = m < 0 ? 1.15 * m : 0, st = D.nice(y1 / 4.4), yt = [], z; for (z = st; z < y1 * 0.97; z += st) yt.push([z, D.nz(z, 1)]);
      var bw = mob ? 30 : 40, xh = W - (mob ? 108 : 142), xp = W - (mob ? 42 : 54), A = G.A = M.axes(ctx, {L:20, R:xh - (mob ? 48 : 72), T:212, B:H - 110, x0:-2.3, x1:3.5, y0:ym, y1:y1, xt:[-2, -1, 1, 2, 3].map(function(q){ return [q, D.fx(q, 0)]; }), yt:yt, nx:"*x*", nxb:1}), Xp = A.X(x0), X1 = A.X(x0 + 1), Yp = A.Y(y0), Yq = A.Y(y0 + m), Y0 = A.Y(0);
      M.courbe(ctx, function(q){ return Math.pow(a, q); }, A, -2.3, 3.5, "EN", 2.8);
      M.courbe(ctx, function(q){ return y0 + m * (q - x0); }, A, -2.3, 3.5, "OR", 1.5);
      M.line(ctx, [[Xp, Y0], [Xp, Yp]], "BL", 4.5); M.fl(ctx, Xp, Yp, X1, Yp, "GR", 1.6, 7); if (Y0 - Yp > 36) M.T(ctx, "1", (Xp + X1) / 2, Yp + (m < 0 ? -12 : 13), {s:15.5, c:"GR", a:"center"}); M.line(ctx, [[X1, Yp], [X1, Yq]], "OR", 4.5);
      /* report des deux longueurs, à droite */
      M.line(ctx, [[xh - bw / 2 - 12, Y0], [xp + bw / 2 + 8, Y0]], "EN", 1.3);
      [[xh, y0, "BL"], [xp, m, "OR"]].forEach(function(b){ var yb = A.Y(b[1]); D.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, M.pale(ctx, b[2], 0.68)); ctx.fillRect(b[0] - bw / 2, Math.min(yb, Y0), bw, Math.abs(yb - Y0)); }); if (Math.abs(yb - Y0) > 1) M.line(ctx, [[b[0] - bw / 2, Y0], [b[0] - bw / 2, yb], [b[0] + bw / 2, yb], [b[0] + bw / 2, Y0]], b[2], 2); });
      M.line(ctx, [[Xp + 10, Yp], [xh - bw / 2, Yp]], M.pale(ctx, "BL", 0.35), 1.2, [3, 4]); M.line(ctx, [[xh + bw / 2, Yp], [xp + bw / 2 + 8, Yp]], "BL", 1.4, [5, 4]);
      [[xh, "hauteur", y0, "BL"], [xp, "pente", m, "OR"]].forEach(function(b){ M.T(ctx, b[1], b[0], A.B + 19, {s:mob ? 15 : 16.5, st:"i", c:b[3], a:"center"}); M.T(ctx, cache ? "?" : fd(b[2]), b[0], A.B + 44, {s:mob ? 20 : 23, st:"b", c:b[3], a:"center"}); });
      if (!cache) M.T(ctx, eg || e ? "=" : y0 > m ? ">" : "<", (xh + xp) / 2, A.B + 44, {s:mob ? 20 : 23, a:"center"});
      if (on) M.pt(ctx, Xp, Yp, "EN", 6); else M.poi(ctx, Xp, Yp, "EN", 8, T0);
      M.leg(ctx, W, H - 26, [["hauteur : de l'axe à la courbe", "BL"], ["pente : montée pour 1 pas à droite", "OR"]], mob ? 14.5 : 14.8); V.end();
      /* cases et note */
      ro.set(0, cache ? "?" : D.nz(y0, 3)); ro.set(1, cache ? "?" : D.nz(m, 3)); ro.set(2, cache ? "?" : D.nz(la, 3)); ro.set(3, cache ? "?" : D.nz(la, 3));
      nt(cache ? "Le segment bleu mesure la hauteur du point ; le segment orange mesure sa pente : ce que la tangente gagne en avançant de 1." : e || eg ? "Pour a = e, ln a = 1 : les deux barres sont égales, quel que soit x. C'est ce qui distingue e de toutes les autres bases." : "Pour a = " + f2(a) + ", la pente vaut ln a" + D.sg(la, 3) + D.nz(la, 3) + " fois la hauteur, quel que soit x. " + (la < 0 ? "Elle est négative : la courbe descend." : Math.abs(la) < 1e-9 ? "La fonction est constante." : la < 1 ? "Il faut une base plus grande pour atteindre 1." : "Il faut une base plus petite pour redescendre à 1."), cache ? "" : e || eg ? "ok" : ""); }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c02-exp-derivee> */

/* <v8 m6-c02-croissance> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : sept tubes d'algues, un par mesure, alignés sur le graphe ; la courbe exponentielle colle aux mesures, puis le tube plafonne (modèle logistique) */
var H = 620, BR = [0.03, -0.04, 0.02, -0.02, 0.04, -0.03, 0.01], MES = BR.map(function(b, i){ return 3 * Math.exp(0.4 * i) * (1 + b); });
SFA.sim({
  id:"m6-c02-croissance", ch:"c02", tag:"Modèle · Niche utile",
  titre:"y' = k·y : croissance exponentielle, puis logistique",
  resume:"Des algues en culture : fais coller une exponentielle aux mesures, puis découvre le plafond et le point d'inflexion à K/2.",
  but:"Mode exponentiel : tire les deux poignées de la courbe (y₀ à gauche, k à droite) pour qu'elle passe près des 7 mesures. Mode logistique : règle k, y₀ et la capacité K et repère le point d'inflexion.",
  aRetenir:"Si la vitesse y' est proportionnelle à y, alors y(t) = y₀·e<sup>kt</sup>. Dans le modèle logistique y' = k·y·(1 − y/K) (modèle simplifié), la population tend vers K et la croissance est la plus rapide quand y = K/2 : c'est le point d'inflexion de la courbe en S.",
  piege:"Une croissance « exponentielle » ne dure jamais indéfiniment dans la réalité : les ressources sont limitées. Le modèle logistique est simplifié lui aussi (K constante, pas de variations aléatoires).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, drag = null, q = 0, v = {k:0.2, y0:2, K:60};
    var mod = k.seg("Modèle", [["exp", "Exponentiel"], ["log", "Logistique"]], "exp", function(){ stop("m"); }), ks = k.slider("Taux k", -0.5, 1, 0.01, 0.2, "", function(){ stop("k"); }), ys = k.slider("Valeur initiale y₀", 1, 10, 0.1, 2, "", function(){ stop("y"); }), Ks = k.slider("Capacité K (logistique)", 20, 100, 5, 60, "", function(){ stop("K"); }), res = k.toggle("Montrer les écarts aux mesures", true, function(){ stop("r"); });
    var demo = D.demo(k, function(){ Ks.set(60); res.set(true); drive(0); }), ro = k.readouts(["Somme des carrés d'écart", "y(6)", "Vitesse y'(6)", "Inflexion"]), nt = D.note(k);
    function lire(){ v = {k:+ks.value, y0:+ys.value, K:+Ks.value}; }
    function stop(w){ if (demo.on){ if (w !== "k") ks.set(Math.round(v.k * 100) / 100); if (w !== "y") ys.set(Math.round(v.y0 * 10) / 10); } demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v = {y0:va(t, [[3.6, 2], [4.8, 3]]), k:va(t, [[4.8, 0.2], [6.5, 0.4]]), K:60}; q = D.ease(D.u(t, 10.6, 12)); ks.set(Math.round(v.k * 100) / 100); ys.set(Math.round(v.y0 * 10) / 10); mod.set(t < 10.6 ? "exp" : "log"); }
    function fe(t){ return v.y0 * Math.exp(v.k * t); } function fl(t){ return v.K / (1 + (v.K - v.y0) / v.y0 * Math.exp(-v.k * t)); } function dl(t){ var y = fl(t); return v.k * y * (1 - y / v.K); }
    var BL = D.BLUE, VE = "#1f7a3a", RO = D.RED, OR = "#b8560c", TS = Math.log(19) / 0.4, TI = [[0, "Ces algues pousseront-elles sans fin ?", ""],
      [3.5, "On cherche la bonne courbe", ["elle doit passer par les 7 mesures"]],
      [7, [["Chaque jour : "], ["× 1,49", BL]], ["plus il y a d'algues, plus il en naît : y′ = 0,4 × y", "plus il y en a, plus il en naît"]],
      [10.6, "Et si la nourriture manque ?", ["même départ, même k, mais pendant 20 jours", "même départ, pendant 20 jours"]],
      [14.2, [["On suit la "], ["vitesse", OR]], ["c'est la pente de la courbe"]],
      [16.6, [["Vitesse maximale : "], ["jour 7,4", RO]], ["il y a 30 millions de cellules par mL ; ensuite, ça ralentit", "à 30 millions par mL ; ensuite, ça ralentit"]],
      [19.4, [["Non : plafond à "], ["60 millions", RO]], ["de cellules par mL : le double du jour 7,4", "par mL : le double du jour 7,4"]]];
    c.pointer(function(type, e){ var p = V.pt(e), A = G.A, best = null, bd = 28; if (!A) return; (G.h || []).forEach(function(z){ var d = Math.hypot(p.x - z[1], p.y - z[2]); if (d < bd){ bd = d; best = z[0]; } }); if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; }
      if (type === "down" && best){ stop(); drag = best; } if (drag && type !== "up"){ var y = A.iy(p.y), t = D.clamp(A.ix(p.x), 1, 6); if (drag === "y0") ys.set(D.clamp(Math.round(y * 10) / 10, 1, 10)); if (drag === "k") ks.set(D.clamp(Math.round(Math.log(Math.max(0.3, y) / v.y0) / t * 100) / 100, -0.5, 1)); if (drag === "K") Ks.set(D.clamp(Math.round(y / 5) * 5, 20, 100)); lire(); } if (type === "up") drag = null; });
    /* un tube de culture : verre, bouchon, algues d'autant plus foncées qu'elles sont nombreuses, bulles d'air */
    function tube(ctx, x, T, B, w, y, lab, dk, i){ var r = w / 2, nv = T + (B - T) * 0.17, a = 1 - Math.exp(-Math.max(0, y) / 17), col = D.mix(dk ? "#3b5a4a" : "#e6f3da", dk ? "#2fa35a" : "#1d6b30", a), b, j; D.raw(ctx, function(){ ctx.save(); function forme(t, e){ ctx.beginPath(); ctx.moveTo(x - r + e, t); ctx.lineTo(x - r + e, B - r); ctx.arc(x, B - r, r - e, Math.PI, 0, true); ctx.lineTo(x + r - e, t); ctx.closePath(); }
        ctx.fillStyle = dk ? "rgba(0,0,0,.35)" : "rgba(30,60,90,.13)"; ctx.beginPath(); ctx.ellipse(x + 3, B + 5, r * 0.95, 5, 0, 0, 6.2832); ctx.fill(); forme(T, 0); ctx.fillStyle = dk ? "rgba(170,205,240,.10)" : "rgba(255,255,255,.75)"; ctx.fill();
        forme(nv, 2.5); ctx.fillStyle = D.lin(ctx, x - r, 0, x + r, 0, [[0, D.shade(col, -0.16)], [0.28, D.shade(col, 0.16)], [0.6, col], [1, D.shade(col, -0.26)]]); ctx.globalAlpha = 0.55 + 0.42 * a; ctx.fill(); ctx.globalAlpha = 1; ctx.save(); ctx.clip();
        /* cellules visibles tant que le tube reste clair */
        var n = Math.round(Math.min(90, y * 2.2)); for (j = 0; j < n; j++){ var u = ((j * 0.618 + i * 0.37) % 1), w0 = ((j * 0.7548 + i * 0.21 + T0 * (0.010 + 0.006 * (j % 3))) % 1); D.disc(ctx, x - r + 5 + u * (w - 10) + Math.sin(T0 * 0.9 + j) * 1.5, B - 4 - w0 * (B - nv - 8), 1.5, D.rgba(dk ? "#8df0b0" : "#124a20", 0.5)); }
        for (b = 0; b < 4; b++){ var z = (T0 * 0.28 + b * 0.27 + i * 0.13) % 1; ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x + Math.sin(z * 9 + b) * r * 0.22, B - 8 - z * (B - nv - 12), 1.8 + 1.4 * z, 0, 6.2832); ctx.stroke(); } ctx.restore();
        ctx.fillStyle = D.shade(col, 0.3); ctx.beginPath(); ctx.ellipse(x, nv, r - 2.5, 3.4, 0, 0, 6.2832); ctx.fill(); forme(T, 0); ctx.strokeStyle = dk ? "rgba(190,215,245,.65)" : "rgba(70,110,145,.60)"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = Math.max(2, w * 0.07); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - r * 0.58, T + 10); ctx.lineTo(x - r * 0.58, B - r * 0.95); ctx.stroke();
        D.rr(ctx, x - r - 3, T - 13, w + 6, 16, 4); ctx.fillStyle = D.lin(ctx, x - r, 0, x + r, 0, dk ? [[0, "#3a5580"], [0.4, "#6c8ab5"], [1, "#2c4468"]] : [[0, "#46628a"], [0.4, "#7f9cc4"], [1, "#35507a"]]); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.lineWidth = 1; for (j = 1; j < 6; j++){ ctx.beginPath(); ctx.moveTo(x - r - 3 + (w + 6) * j / 6, T - 11); ctx.lineTo(x - r - 3 + (w + 6) * j / 6, T + 1); ctx.stroke(); } ctx.restore(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), lg = mod.value === "log", i, pl = q > 0.97, pe = q < 0.03, K = v.K, inf = v.k > 0 && v.y0 < K / 2 ? Math.log((K - v.y0) / v.y0) / v.k : null, sce = 0, al = function(a0, a1, z0, z1){ return Math.min(D.u(t, a0, a1), 1 - D.u(t, z0, z1)); }, part = function(o, fx){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= o; fx(); ctx.restore(); } }; MES.forEach(function(m, j){ sce += Math.pow(m - fe(j), 2); });
      if (on) D.head(ctx, W, h[1], h[2], null, h[0] ? D.u(t, h[0], h[0] + 0.3) : 1); else if (!lg) D.head(ctx, W, [["y = "], [D.nz(v.y0, 1), VE], [" e^{" + (v.k < 0 ? "−" : "") + (Math.abs(Math.abs(v.k) - 1) < 1e-9 ? "" : D.nz(Math.abs(v.k), 2) + " ") + "t}", BL]], ["somme des carrés des écarts : " + D.fx(sce, sce < 100 ? 1 : 0) + (sce < 2 ? ", la courbe colle" : " (plus petit = mieux)"), "somme des carrés des écarts : " + D.fx(sce, sce < 100 ? 1 : 0)]); else D.head(ctx, W, v.k > 0 ? [["Plafond : "], [D.nz(K, 0) + " millions/mL", RO]] : "Pas de croissance", v.k <= 0 ? (v.k < 0 ? "k < 0 : la population diminue" : "k = 0 : la population reste constante") : inf === null ? "y₀ ≥ K/2 : la croissance ralentit dès le départ" : ["vitesse maximale à " + D.nz(K / 2, 1) + ", au jour " + D.nz(inf, 1), "la plus rapide à " + D.nz(K / 2, 1) + ", au jour " + D.nz(inf, 1)]);
      /* graphe aligné sous les tubes */
      var gT = 306, x1 = D.lerp(6.5, 20, q), y1 = D.lerp(40, K * 1.15, q), L = mob ? 52 : 62, Rg = W - (mob ? 24 : 30), pas = D.lerp(1, 3, q), A = null; D.card(ctx, 10, 92, W - 20, 204); D.card(ctx, 10, gT, W - 20, H - gT - 10);
      var yt = []; if (pe) yt = [0, 10, 20, 30, 40]; else if (pl) yt = K <= 30 ? [0, 10, 20, 30].filter(function(z){ return z <= y1; }) : [0, 20, 40, 60, 80, 100].filter(function(z){ return z <= y1; }); else yt = [0, 20, 40].filter(function(z){ return z <= y1; }); yt = yt.map(function(z){ return [z, D.fx(z, 0)]; });
      A = G.A = D.plot(ctx, {L:L, R:Rg, T:gT + 52, B:H - 46, x0:0, x1:x1, y0:0, y1:y1, xt:(pe ? [0, 1, 2, 3, 4, 5, 6] : pl ? [0, 3, 6, 9, 12, 15, 18] : []).map(function(z){ return [z, D.fx(z, 0)]; }), yt:yt}); D.T(ctx, "jours", Rg + 4, H - 20, {s:13, w:700, c:D.MUT, a:"right"}); D.fit(ctx, mob ? ["millions de cellules/mL"] : ["millions de cellules par mL"], 24, gT + 22, W / 2 - 20, {s:13, w:700, c:D.MUT, a:"left"});
      var eqx = W - 26; D.seg(ctx, lg ? [["y′", OR], [" = k y (1 − y/K)"]] : [["y′", OR], [" = k y"]], eqx, gT + 22, mob ? 16 : 18, "right");
      /* tubes */
      var tw = Math.min(46, (A.X(pas) - A.X(0)) * 0.72), yi; D.raw(ctx, function(){ D.rr(ctx, 22, 240, W - 44, 16, 5); ctx.fillStyle = D.lin(ctx, 0, 240, 0, 256, dk ? [[0, "#4d6a93"], [1, "#2c4468"]] : [[0, "#dfe7f0"], [1, "#b7c5d5"]]); ctx.fill(); });
      for (i = 0; i < 7; i++){ yi = D.lerp(MES[i], lg || q > 0 ? fl(3 * i) : MES[i], q); tube(ctx, A.X(i * pas), 122, 250, tw, yi, "", dk, i); if (pe || pl) D.T(ctx, (i || mob ? (mob ? "j " : "jour ") : "jour ") + (pe ? i : 3 * i), A.X(i * pas), 274, {s:mob ? 13 : 14, w:800, c:D.INK}); }
      /* courbes */
      function courbe(f, t0, t1, col, w, dash, o){ var P = [], n = 140, z, y; for (i = 0; i <= n; i++){ z = D.lerp(t0, t1, i / n); y = f(z); if (y > y1 * 1.0){ var za = P.length ? D.lerp(t0, t1, (i - 1) / n) : z; if (P.length){ P.push([A.X(D.lerp(za, z, 0.5)), A.T]); } break; } P.push([A.X(z), A.Y(y)]); } if (P.length > 1) part(o == null ? 1 : o, function(){ D.line(ctx, P, col, w, dash); }); }
      G.h = []; var te = on ? D.u(t, 3.5, 3.9) : 1;
      if (pe || q < 0.5 && !on || on && t < 12){ courbe(fe, 0, Math.min(x1, on && t > 10.6 ? 6.5 : x1), BL, 4, null, te); }
      if (on && t >= 12 && t < 19.4){ courbe(fe, 0, x1, dk ? "#5d7aa3" : "#9db3cf", 2.2, [6, 5], al(12, 12.4, 19, 19.4)); part(al(12, 12.4, 19, 19.4), function(){ D.T(ctx, "sans limite", A.X(7.6) + 8, A.T + 12, {s:14, w:700, c:D.MUT, a:"left"}); }); }
      if (on ? t > 12 : q >= 0.5){ var tr = on ? 20 * D.ease(D.u(t, 12, 14)) : 20; if (on ? t > 19 : true) part(on ? D.u(t, 19, 19.5) : 1, function(){ D.line(ctx, [[A.L, A.Y(K)], [A.R, A.Y(K)]], RO, 2, [7, 5]); D.T(ctx, "K = " + D.nz(K, 0), A.L + 10, A.Y(K) - 13, {s:15, w:800, c:RO, a:"left", halo:true}); }); courbe(fl, 0, tr, BL, 4); }
      /* écarts et mesures */
      if (q < 0.5 || on){ var om = on ? 1 - D.u(t, 10.6, 11.2) : 1; for (i = 0; i < 7; i++){ var ap = on ? D.u(t, 0.25 + i * 0.38, 0.55 + i * 0.38) : 1, my = A.Y(MES[i]), ye = D.clamp(fe(i), 0, y1); if (ap <= 0) continue; if (res.value && (on ? t > 3.9 && t < 7 : true) && Math.abs(A.Y(ye) - my) > 2) D.line(ctx, [[A.X(i), my], [A.X(i), A.Y(ye)]], "#e08a1e", 3); part(om, function(){ var yy = D.lerp(A.T - 4, my, on ? D.ease(ap) : 1); D.disc(ctx, A.X(i), yy, 6.2, dk ? "#3fc27a" : VE); D.raw(ctx, function(){ D.disc(ctx, A.X(i) - 1.8, yy - 2, 1.9, "rgba(255,255,255,.65)"); }); }); } }
      /* × 1,49 chaque jour */
      if (on) part(al(7, 7.4, 10.2, 10.6), function(){ for (i = 3; i < 6; i++){ var w = D.ease(D.u(t, 7.2 + (i - 3) * 0.7, 7.8 + (i - 3) * 0.7)); if (!w) continue; D.line(ctx, [[A.X(i), A.Y(fe(i))], [A.X(i + 1), A.Y(fe(i))]], D.rgba(BL, 0.8), 1.8, [5, 4]); D.arrow(ctx, A.X(i + 1), A.Y(fe(i)), A.X(i + 1), A.Y(D.lerp(fe(i), fe(i + 1), w)) + 7, BL, 2.6, 9); if (w > 0.6) D.T(ctx, "× 1,49", A.X(i + 1) - 7, A.Y(fe(i)) + 15, {s:14, w:800, c:BL, a:"center", halo:true}); } });
      /* vitesse = pente */
      var tp = on ? va(t, [[14.2, 1], [16.4, TS]]) : inf, ov = on ? al(14.2, 14.5, 19.1, 19.4) : lg && pl && inf !== null && inf < 20 ? 1 : 0; if (ov) part(ov, function(){ var y = fl(tp), s = dl(tp), px = A.X(tp), py = A.Y(y), sx = A.X(1) - A.X(0), sy = A.Y(0) - A.Y(1), l = Math.hypot(sx, s * sy), e = (mob ? 62 : 84) / l; ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T, A.R - A.L, A.B - A.T); ctx.clip(); D.line(ctx, [[px - sx * e, py + s * sy * e], [px + sx * e, py - s * sy * e]], "#e08a1e", 3.4); ctx.restore(); D.line(ctx, [[A.L, py], [px, py]], RO, 1.5, [4, 4]); D.line(ctx, [[px, py], [px, A.B]], RO, 1.5, [4, 4]); D.dot(ctx, px, py, RO, 7); var dr = px + (mob ? 135 : 150) > W - 14; D.T(ctx, "+ " + D.nz(s, 1) + " millions/jour", px + (dr ? -14 : 14), py + (dr ? -16 : 16), {s:mob ? 14 : 15.5, w:800, c:OR, a:dr ? "right" : "left", halo:true}); });
      /* plafond : bille au bout de la courbe */
      if (on && t > 19.4){ var tz = 20 * D.ease(D.u(t, 19.4, 22)); D.dot(ctx, A.X(tz), A.Y(fl(tz)), BL, 7); }
      /* poignées */
      if (!on && (pe || pl)){ D.appel(ctx, A.X(0), A.Y(v.y0), 8, VE, T0); D.dot(ctx, A.X(0), A.Y(v.y0), VE, 7.5); G.h.push(["y0", A.X(0), A.Y(v.y0)]); D.T(ctx, "y₀", A.X(0) + 15, A.Y(v.y0) - 15, {s:15, w:800, c:VE, a:"left", halo:true}); if (pe){ var th = fe(6) > 38.5 ? Math.log(38.5 / v.y0) / v.k : 6, yk = fe(th); D.appel(ctx, A.X(th), A.Y(yk), 8, BL, T0 + 0.4); D.dot(ctx, A.X(th), A.Y(yk), BL, 7.5); G.h.push(["k", A.X(th), A.Y(yk)]); D.T(ctx, "k = " + D.nz(v.k, 2), A.X(th) - 13, A.Y(yk) + (yk > 34 ? 4 : -17), {s:15, w:800, c:BL, a:"right", halo:true}); } else { D.appel(ctx, A.X(19), A.Y(K), 8, RO, T0 + 0.4); D.dot(ctx, A.X(19), A.Y(K), RO, 7.5); G.h.push(["K", A.X(19), A.Y(K)]); } }
      V.end();
      var y6 = lg ? fl(6) : fe(6), d6 = lg ? dl(6) : v.k * y6; ro.set(0, lg ? "—" : on && t < 7 ? "?" : D.fx(sce, 2)); ro.set(1, D.fx(y6, 2)); ro.set(2, D.fx(d6, 2)); ro.set(3, !lg ? "—" : inf === null ? "aucune" : on && t < 16.6 ? "?" : "t = " + D.fx(inf, 2) + ", y = " + D.nz(K / 2, 1));
      nt(!lg ? (sce < 2 ? "La courbe colle aux mesures : somme des carrés des écarts ≈ " + D.fx(sce, 2) + ". Mesures d'exemple, tirées de y = 3·e<sup>0,4t</sup> avec un peu de bruit." : "La somme des carrés des écarts mesure la distance entre la courbe et les points verts : ici " + D.fx(sce, sce < 100 ? 1 : 0) + ". Le 1<sup>er</sup> point donne y₀ ; d'un jour au suivant, y est multiplié par e<sup>k</sup>. Mesures d'exemple.") : v.k <= 0 ? "Avec k ≤ 0 la population ne croît pas." : inf === null ? "Ici y₀ ≥ K/2 : on est déjà après l'inflexion, la courbe est concave dès le départ." : "Au point d'inflexion, y = K/2 et la vitesse y' = kK/4 = " + D.nz(v.k * K / 4, 2) + " est maximale. Modèle simplifié, valeurs d'exemple.", lg && (v.k <= 0 || inf === null) ? "warn" : ""); }
    k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var g = mod.value === "log" ? 1 : 0; q += D.clamp(g - q, -dt * 1.3, dt * 1.3); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c02-croissance> */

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
