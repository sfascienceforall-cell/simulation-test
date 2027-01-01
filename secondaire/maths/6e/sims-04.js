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
/* Chapitre 4 : intégrale définie, aires et volumes */
/* <v8 m6-c04-riemann> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la somme des rectangles (bleu), l'écart (orange) qui fond, l'aire exacte (vert) ; l'égalité se complète quand n grandit */
var M = D.M, H = 620;
var FR = {
  a:{n:"x² sur [0 ; 3]", t:["*x*^{2} d*x*"], f:function(x){ return x * x; }, F:function(x){ return x * x * x / 3; }, a:0, b:3, A:"0", B:"3", ex:"9", w:[-0.3, 3.45, 0, 10], y:[2, 4, 6, 8], x:[1, 2, 3]},
  b:{n:"eˣ sur [0 ; 2]", t:["e^{*x*} d*x*"], f:Math.exp, F:Math.exp, a:0, b:2, A:"0", B:"2", w:[-0.2, 2.3, 0, 8.4], y:[2, 4, 6, 8], x:[1, 2]},
  c:{n:"sin x sur [0 ; π]", t:["sin *x* d*x*"], f:Math.sin, F:function(x){ return -Math.cos(x); }, a:0, b:Math.PI, A:"0", B:"π", ex:"2", w:[-0.3, 3.6, 0, 1.25], y:[0.5, 1], x:[1, 2, [Math.PI, "π"]]},
  d:{n:"1/x sur [1 ; 4]", t:[{f:["1", "*x*"]}, " d*x*"], f:function(x){ return 1 / x; }, F:Math.log, a:1, b:4, A:"1", B:"4", w:[-0.3, 4.6, 0, 1.3], y:[0.5, 1], x:[1, 2, 3, 4], m:0.3}
};
SFA.sim({
  id:"m6-c04-riemann", ch:"c04", tag:"Classique",
  titre:"Sommes de Riemann : des rectangles vers l'aire exacte",
  resume:"Découpe l'aire en rectangles de plus en plus fins : leur somme tend vers l'intégrale, qu'une primitive donne d'un coup.",
  but:"Glisse le premier trait bleu de l'axe, ou le point du graphe du bas, pour changer le nombre n de rectangles. Choisis où prendre leur hauteur : à gauche, au milieu, à droite. L'orange est l'écart avec l'aire exacte.",
  aRetenir:"∫<sub>a</sub><sup>b</sup> f(x) dx est la limite des sommes de rectangles quand n → +∞. Elle se calcule par F(b) − F(a), avec F une primitive de f. Pour une fonction croissante, la somme à gauche est trop petite et celle à droite trop grande : l'intégrale est encadrée.",
  piege:"« À gauche » ne veut pas dire « trop petit » en général : cela dépend du sens de variation de f (pour une fonction décroissante, c'est l'inverse).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, drag = null, wake = 5, go = null, N = 4, mem = {}, lwE = 0;
    var sel = k.select("Fonction", Object.keys(FR).map(function(q){ return [q, FR[q].n]; }), "a", function(){ stop(); });
    var met = k.seg("Hauteur des rectangles", [["g", "gauche"], ["m", "milieu"], ["d", "droite"], ["i", "inférieure"], ["s", "supérieure"]], "g", function(){ stop(); });
    var ns = k.slider("Nombre de rectangles n", 1, 100, 1, 4, "", stop);
    k.button("Animer n : 1 → 100", function(){ stop(); go = 0; }, true);
    var demo = D.demo(k, function(){ sel.set("a"); go = null; drive(0); }), ro = k.readouts(["Somme S<sub>n</sub>", "Intégrale exacte (par primitive)", "Écart", "Largeur Δx"]), nt = D.note(k);
    function stop(){ demo.stop(); go = null; wake = 2; }
    function haut(d, n, m, i){ var h = (d.b - d.a) / n, l = d.a + i * h, r = l + h, j, y, lo, hi; if (m === "g") return d.f(l); if (m === "d") return d.f(r); if (m === "m") return d.f((l + r) / 2); lo = 1e9; hi = -1e9; for (j = 0; j <= 12; j++){ y = d.f(l + h * j / 12); lo = Math.min(lo, y); hi = Math.max(hi, y); } return m === "i" ? lo : hi; }
    function somme(d, n, m){ var s = 0, i; for (i = 0; i < n; i++) s += haut(d, n, m, i); return s * (d.b - d.a) / n; }
    function suite(q, m){ var z = q + m, L, i; if (mem[z]) return mem[z]; L = [0]; for (i = 1; i <= 100; i++) L.push(somme(FR[q], i, m)); return (mem[z] = L); }
    /* assez de décimales pour voir l'écart */
    function dec(e){ e = Math.abs(e); return e < 1e-9 ? 2 : D.clamp(Math.ceil(-Math.log10(e)) + 1, 2, 6); }
    /* ---- démo ---- */
    var PAS = [[0, 4], [5.5, 8], [6.6, 16], [7.7, 32], [8.8, 64], [9.8, 100], [18, 4], [23.5, 12], [24.4, 32], [25.3, 100]];
    function drive(t){ PAS.forEach(function(p){ if (t >= p[0]) N = p[1]; }); ns.set(N); met.set(t >= 18 && t < 22.6 ? "d" : "g"); }
    var TI = [[0, "Quelle aire sous la courbe ?"],
      [3.6, [["4 rectangles : ", "BL"], ["5,91", "BL"]], "il manque tout l'orange"],
      [5.5, "Plus c'est fin, plus l'orange fond"],
      [10.9, [["Aire exacte : "], ["9", "RO"]], "la somme devient l'intégrale"],
      [14.4, "D'un seul coup, avec une primitive"],
      [18, [["Hauteur à droite : "], ["12,66", "OR"]], "cette fois, l'orange est en trop"],
      [22.6, "L'aire est entre les deux"]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 30; wake = 4; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } }); var C = G.C; if (!best && C && p.y > C.T - 8 && p.y < C.B + 8 && p.x > C.L - 8 && p.x < C.R + 8) best = "c";
      if (type === "move"){ c.cv.style.cursor = best ? "ew-resize" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if (drag && (type === "drag" || (type === "down" && drag === "c"))){ var d = FR[sel.value], A = G.A, x = A.ix(p.x), n = drag === "c" ? C.ix(p.x) : (d.b - d.a) / Math.max(1e-6, x - d.a); ns.set(D.clamp(Math.round(n), 1, 100)); }
      if (type === "up") drag = null; render(); });
    function integ(d){ return [{g:"∫", b:d.A, h:d.B}].concat(d.t); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, hd = D.titre(t, TI), mob = W < 420, d = FR[sel.value], m = met.value; if (!on) N = Math.round(ns.value);
      var dx = (d.b - d.a) / N, ex = d.F(d.b) - d.F(d.a), sm = somme(d, N, m), e = sm - ex, nd = dec(e), st = D.nz(sm, nd), et = D.nz(Math.abs(e), Math.min(6, nd)), exs = d.ex || D.nz(ex, 3), exe = d.ex ? " = " : " ≈ ", cs = m === "d" ? "OR" : "BL", ph = on ? t : -1, i, u;
      M.page(ctx, W, H); if (on) M.head(ctx, W, hd[1], hd[2], D.u(t, hd[0], hd[0] + 0.3)); else M.head(ctx, W, [[N + (N > 1 ? " rectangles : " : " rectangle : "), "BL"], [st, cs]], e < 0 ? ["il manque " + et + " pour atteindre l'aire exacte" + exe + exs, "il manque " + et + " (exact" + exe + exs + ")"] : ["il y a " + et + " de trop ; aire exacte" + exe + exs, et + " de trop (exact" + exe + exs + ")"]);
      /* ---- l'équation ---- */
      var ye = 131, sE = mob ? 31 : 36, al = 1, L, so = [["*S*_{" + N + "}", cs], " = ", {g:"∑"}, " *f*(*x*_{*i*}) Δ*x*"]; if (on) [3.6, 10.9, 14.4, 18, 22.6].forEach(function(z){ if (t >= z) al = D.u(t, z, z + 0.35); });
      if (ph >= 0 && t < 3.6) L = integ(d).concat([" = ?"]); else if (ph >= 10.9 && t < 14.4) L = [{g:"lim", b:"*n* → ∞"}, ["*S*_{*n*}", "BL"], " = "].concat(integ(d)).concat([" = ", ["9", "RO"]]); else if (ph >= 14.4 && t < 18) L = integ(d).concat([" = ", {f:["3^{3}", "3"]}, " − ", {f:["0^{3}", "3"]}, " = ", ["9", "RO"]]); else if (ph >= 22.6) L = [[D.nz(somme(d, N, "g"), 2), "BL"], " < "].concat(integ(d)).concat([" < ", [D.nz(somme(d, N, "d"), 2), "OR"]]); else L = so.concat([D.sg(sm, nd), [st, cs]]);
      /* toujours centrée ; le centrage suit en douceur pendant que les nombres changent */
      ctx.save(); ctx.globalAlpha *= al; var mxw = W - 36, live = !on || (t >= 3.6 && t < 10.9) || t >= 18 && t < 22.6; if (live){ var gab = [["*S*_{100}", "BL"], " = ", {g:"∑"}, " *f*(*x*_{*i*}) Δ*x*", " ≈ ", on ? "00,00" : "0," + "00000".slice(0, D.clamp(nd, 2, 5))], gw = M.eqb(ctx, gab, sE).w, sz = Math.min(sE, sE * mxw / gw); var q0 = M.eqb(ctx, L, sz).w; if (!lwE || (on && (t < 3.9 || t < 18.3 && t > 11)) || Math.abs(q0 - lwE) > 160) lwE = q0; lwE += (q0 - lwE) * 0.14; M.eq(ctx, L, Math.max(13, Math.min((W - lwE) / 2, W - 13 - q0)), ye, {s:sz, a:"left", mx:W - 26}); } else M.eq(ctx, L, W / 2, ye, {s:sE, mx:mxw}); ctx.restore();
      /* ---- la courbe et les rectangles ---- */
      /* la suite des sommes n'apparaît qu'à partir de n = 8 : avant, la grande figure prend toute la page */
      var gs = on ? D.ease(Math.max(D.u(t, 5.4, 6) * (1 - D.u(t, 18, 18.5)), D.u(t, 23.4, 24))) : 1, AB = D.lerp(540, 424, gs);
      var w = d.w, A = G.A = M.axes(ctx, {L:mob ? 36 : 42, R:W - (mob ? 30 : 36), T:200, B:AB, x0:w[0], x1:w[1], y0:w[2], y1:w[3], quad:true, xt:d.x.map(function(z){ return Array.isArray(z) ? z : [z, D.nz(z, 1)]; }), yt:d.y.map(function(z){ return [z, D.nz(z, 1)]; }), nx:"*x*", ny:"*y*"}), q = 1, x0 = d.m || w[0] + 0.02, Y0 = A.Y(0);
      function aire(c0, a0){ M.zone(ctx, function(x){ x.moveTo(A.X(d.a), Y0); for (var j = 0; j <= 80; j++){ var v = d.a + (d.b - d.a) * j / 80; x.lineTo(A.X(v), A.Y(d.f(v))); } x.lineTo(A.X(d.b), Y0); x.closePath(); }, c0, a0); }
      var vx = on ? Math.max((1 - 0.5 * D.u(t, 1, 1.6)) * (1 - D.u(t, 3.3, 3.7)), D.u(t, 10.9, 11.5) * (1 - D.u(t, 18, 18.3))) : 0, rc = on ? (t < 1 ? 0 : t < 10.9 ? 1 : t < 18 ? 1 - D.u(t, 10.9, 11.5) : D.u(t, 18, 18.3)) : 1, oc = on ? Math.max(D.u(t, 3.6, 4.1) * (1 - D.u(t, 10.9, 11.5)), D.u(t, 18.5, 19)) : 1, both = on && t >= 22.6, mr = both ? "g" : m;
      if (vx > 0) aire("VE", 0.22 * vx);
      if (rc > 0){ ctx.save(); ctx.globalAlpha *= rc; var tr = on && t < 3.6 ? (t - 1) / 0.56 : 1e3, lw = N > 60 ? 0.6 : N > 25 ? 0.9 : 1.6, hs = []; for (i = 0; i < N; i++) hs.push(haut(d, N, mr, i));
        M.zone(ctx, function(x){ for (var j = 0; j < N; j++){ var g = D.ease(D.clamp(tr - j, 0, 1)); if (g > 0 && Math.abs(hs[j]) > 1e-9) x.rect(A.X(d.a + j * dx), A.Y(hs[j] * g), A.X(d.a + (j + 1) * dx) - A.X(d.a + j * dx), Y0 - A.Y(hs[j] * g)); } }, "BL", 0.20);
        if (oc > 0) M.zone(ctx, function(x){ for (var j = 0; j < N; j++){ var l = d.a + j * dx, hh = hs[j], v, n2 = N > 30 ? 3 : 14; x.moveTo(A.X(l), A.Y(hh)); if (both){ x.lineTo(A.X(l), A.Y(haut(d, N, "d", j))); x.lineTo(A.X(l + dx), A.Y(haut(d, N, "d", j))); } else for (v = 0; v <= n2; v++) x.lineTo(A.X(l + dx * v / n2), A.Y(d.f(l + dx * v / n2))); x.lineTo(A.X(l + dx), A.Y(hh)); x.closePath(); } }, "OR", 0.50 * oc);
        for (i = 0; i < N; i++){ var g = D.ease(D.clamp(tr - i, 0, 1)); if (g <= 0) continue; var xl = A.X(d.a + i * dx), xr = A.X(d.a + (i + 1) * dx), yh = A.Y(hs[i] * g); M.line(ctx, [[xl, Y0], [xl, yh], [xr, yh], [xr, Y0]], "BL", lw); if (N <= 5 && g > 0.95 && Y0 - yh > 26 && xr - xl > 44) M.T(ctx, D.nz(hs[i], 2), (xl + xr) / 2, hs[i] > d.f(d.a + (i + 0.5) * dx) + 1e-6 ? yh - 12 : yh + (m === "m" ? 26 : 13), {s:15, c:"BL", a:"center"}); }
        ctx.restore(); }
      M.courbe(ctx, d.f, A, x0, D.lerp(x0, w[1], q), "EN", 3); M.line(ctx, [[A.X(d.a) - 1, Y0], [A.X(d.b) + 1, Y0]], "EN", 2.4);
      /* largeur d'un rectangle, cotée sous l'axe ; poignée au premier trait */
      var x1 = A.X(d.a + dx), xa = A.X(d.a), td = "Δ*x*" + D.sg(dx, 2) + D.nz(dx, 2); if (rc > 0.9 && (!on || t > 2.2) && x1 - xa > M.w(ctx, td, 15) + 24) M.cote(ctx, xa, AB + 30, x1, AB + 30, td, "GR", 15);
      G.h = []; if (!on){ M.poi(ctx, x1, Y0, "BL", 8, T0); G.h.push(["x", x1, Y0]); }
      if (vx > 0.5 && on && t > 10.9) M.T(ctx, "9", A.X(2.45), A.Y(2.3), {s:34, c:"RO", a:"center"});
      /* ---- la suite des sommes ---- */
      var qf = sel.value; if (gs > 0.01){ ctx.save(); ctx.globalAlpha *= gs; suites(); ctx.restore(); }
      function suites(){ var c1 = mr === "d" ? "OR" : "BL", L1 = suite(qf, mr), L2 = on && t >= 22.6 ? suite(qf, "d") : null, mn = Math.min(ex, L1[1], L1[2]), mx = Math.max(ex, L1[1], L1[2]); if (on && t >= 18){ mn = 0; mx = 27; } if (mr === "m" || mr === "i" || mr === "s") L1.forEach(function(v, j){ if (j){ mn = Math.min(mn, v); mx = Math.max(mx, v); } }); var pd = (mx - mn) * 0.14 + 1e-9, C = G.C = M.axes(ctx, {L:50, R:W - 46, T:492, B:562, x0:0, x1:100, y0:mn - pd, y1:mx + pd * 0.6, xt:[20, 40, 60, 80, 100].map(function(z){ return [z, "" + z]; }), yt:[], ny:"*S*_{*n*}", s:14}); M.T(ctx, "*n*", C.R + 17, C.B, {s:17});
      var vu = on ? D.u(t, 10.9, 11.4) : 1; if (vu > 0){ ctx.save(); ctx.globalAlpha *= vu; M.line(ctx, [[C.L, C.Y(ex)], [C.R, C.Y(ex)]], "VE", 1.8, [6, 4]); M.T(ctx, d.ex || D.nz(ex, 2), C.L - 8, C.Y(ex), {s:15, c:"VE", a:"right"}); ctx.restore(); }
      var nv = on ? (t < 3.6 ? 0 : t < 5.5 ? 4 : t < 22.6 ? (t >= 18 ? 4 : N) : N) : 100; for (i = 1; i <= nv; i++){ var ga = on || i <= N ? 1 : 0.35; ctx.save(); ctx.globalAlpha *= ga; D.raw(ctx, function(){ D.disc(ctx, C.X(i), C.Y(L1[i]), mob ? 1.7 : 2, M.col(ctx, c1)); if (L2) D.disc(ctx, C.X(i), C.Y(L2[i]), mob ? 1.7 : 2, M.col(ctx, "OR")); }); ctx.restore(); }
      if (nv){ if (L2) M.pt(ctx, C.X(N), C.Y(L2[N]), "OR", 5.5); if (on) M.pt(ctx, C.X(N), C.Y(L1[N]), c1, 5.5); else { M.poi(ctx, C.X(N), C.Y(L1[N]), c1, 7.5); G.h.push(["c", C.X(N), C.Y(L1[N])]); } } }
      M.leg(ctx, W, H - 20, [["rectangles", "BL"], [both ? "de gauche à droite" : "écart", "OR"], ["aire exacte", "VE"]], mob ? 14 : 15.5); V.end();
      /* ---- cases et note ---- */
      var ca = on && t < 3.6, cb = on && t < 10.9; ro.set(0, ca ? "?" : S.fmt(sm, 4)); ro.set(1, cb ? "?" : (d.ex ? "" : "≈ ") + S.fmt(ex, 4)); ro.set(2, cb ? "?" : (e > 0 ? "+" : "") + S.fmt(e, Math.abs(e) < 0.001 ? 6 : 4)); ro.set(3, S.fmt(dx, 3));
      nt(cb ? "Chaque rectangle a pour aire sa hauteur f(x<sub>i</sub>) multipliée par sa largeur Δx. On les additionne." : both ? "f est croissante : la somme à gauche est plus petite que l'aire, la somme à droite plus grande. Leur différence vaut (f(3) − f(0))·Δx = 27/n." : m === "g" || m === "d" ? "Ici la hauteur est prise " + (m === "g" ? "à gauche" : "à droite") + " de chaque rectangle : somme " + (e < 0 ? "trop petite." : "trop grande.") + (qf === "c" ? " sin x monte puis descend : les écarts se compensent en partie." : qf === "d" ? " 1/x est décroissante." : " La fonction est croissante.") : m === "m" ? "Hauteur prise au milieu : ce qui manque d'un côté compense presque ce qui dépasse de l'autre. L'écart est bien plus petit." : "Hauteur " + (m === "i" ? "la plus basse : les rectangles restent sous la courbe." : "la plus haute : les rectangles dépassent la courbe."), ""); }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); return; }
      if (go !== null){ go += dt / 6; var z = Math.min(1, go); ns.set(Math.max(1, Math.round(1 + 99 * z * z))); wake = 2; if (go >= 1) go = null; }
      if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c04-riemann> */

/* <v8 m6-c04-aire-entre-courbes> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma plat » : la surface entre f et g est découpée en tranches verticales ; chaque tranche tombe sur l'axe du bas sans changer de hauteur : l'aire devient celle sous f − g */
var H = 620, NT = 30, CF = D.BLUE, CG = "#c8640c", CA = D.GREEN;
SFA.sim({
  id:"m6-c04-aire-entre-courbes", ch:"c04", tag:"Classique",
  titre:"Aire entre deux courbes",
  resume:"Découpe la surface en tranches, pose-les sur l'axe : leur hauteur est f − g, leur aire totale est l'intégrale de f − g.",
  but:"La courbe f(x) = 4 − x² est fixe. Règle g(x) = x² + p·x + q avec les curseurs, ou tire les deux poignées orange. Glisse dans le graphe du bas pour déplacer la tranche : sa hauteur est f(x) − g(x).",
  aRetenir:"Aire = ∫<sub>a</sub><sup>b</sup> (courbe du dessus − courbe du dessous) dx, où a et b sont les abscisses d'intersection. On trouve a et b en résolvant f(x) = g(x). Pour p = −2 et q = 0, les courbes se coupent en x = −1 et x = 2 et l'aire vaut 9 unités d'aire.",
  piege:"Si tu inverses les courbes (dessous − dessus), tu obtiens un résultat négatif : une aire géométrique n'est jamais négative. Regarde toujours quelle courbe est au-dessus avant d'intégrer la différence.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 22.5, T0 = 0, G = {}, drag = null, xs = 1, libre = true, vue = null, chute = 1;
    var p = k.slider("p (g(x) = x² + p·x + q)", -3, 3, 0.1, -2, "", function(){ stop(1); }), q = k.slider("q", -4, 2, 0.1, 0, "", function(){ stop(1); });
    var demo = D.demo(k, function(){ p.set(-2); q.set(0); libre = true; }), ro = k.readouts(["Abscisses d'intersection", "∫ (f − g)", "∫ (g − f)", "Aire géométrique"]), nt = D.note(k);
    function stop(tombe){ if (demo.on || tombe && !drag) chute = tombe ? 0 : 1; demo.stop(); }
    var TI = [[0, [["Quelle aire entre les deux courbes ?"]], ""],
      [3.5, [["Elles se croisent en "], ["−1 et 2", D.RED]], "là, 4 − x^{2} = x^{2} − 2x"],
      [7.4, [["Une tranche : "], ["f", CF], [" − "], ["g", CG]], "en x = 1, sa hauteur est 3 − (−1) = 4"],
      [11.4, [["On pose les tranches sur l'axe"]], ""],
      [16.6, [["Aire entre les courbes : "], ["9", CA]], ["l'intégrale du dessus moins le dessous, de −1 à 2", "intégrale du dessus moins le dessous"]]];
    c.pointer(function(type, z){ var m = V.pt(z), best = null, bd = 30; if (!G.X) return;
      (G.h || []).forEach(function(h){ var d = Math.hypot(m.x - h[1], m.y - h[2]); if (d < bd){ bd = d; best = h[0]; } }); if (!best && m.y > G.yb - 200 && m.y > G.ym && m.y < G.yb + 24) best = "x";
      if (type === "move"){ c.cv.style.cursor = best ? (best === "x" ? "ew-resize" : "grab") : "default"; return; }
      if (type === "down" && best){ stop(0); drag = best; if (best === "x") libre = false; }
      if ((type === "down" || type === "drag") && drag){ var y = G.iy(m.y); if (drag === "q") q.set(D.clamp(Math.round(y * 10) / 10, -4, 2)); if (drag === "p"){ var xp = D.clamp((m.x - G.X(0)) / (G.X(1) - G.X(0)), 0.6, 2.6); p.set(D.clamp(Math.round((y - xp * xp - +q.value) / xp * 10) / 10, -3, 3)); } if (drag === "x") xs = G.ix(m.x); rendu(); }
      if (type === "up") drag = null; });
    function ga(P, Q){ function co(v, l){ if (Math.abs(v) < 1e-9) return ""; var a = Math.abs(v); return (v < 0 ? " − " : " + ") + (l && Math.abs(a - 1) < 1e-9 ? "" : D.nz(a, 1)) + l; } return "x^{2}" + co(P, "x") + co(Q, ""); }
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), P = +p.value, Q = +q.value, i;
      var dl = P * P - 8 * (Q - 4), sq = Math.sqrt(dl), r1 = (-P - sq) / 4, r2 = (-P + sq) / 4, A = dl * sq / 24, f = function(x){ return 4 - x * x; }, g = function(x){ return x * x + P * x + Q; }, e = function(x){ return f(x) - g(x); };
      var dit = !on || t >= 3.5, res = !on || t >= 16.6, n2 = function(v){ return D.nz(v, 2); }, eg = function(v, d){ return D.sg(v, d == null ? 2 : d); };
      if (on) D.head(ctx, W, h[1], h[2], null, 0.3 + 0.7 * D.u(t, h[0], h[0] + 0.25)); else D.head(ctx, W, [["Aire entre les courbes" + eg(A)], [n2(A), CA]], ["intégrale de f − g, de " + n2(r1) + " à " + n2(r2), "∫ (f − g) de " + n2(r1) + " à " + n2(r2)]);
      D.card(ctx, 10, 92, W - 20, H - 102);
      /* même échelle verticale en haut et en bas : une tranche garde sa hauteur quand elle tombe */
      var bas = Math.min(g(D.clamp(-P / 2, r1, r2)), f(r1), f(r2), 0) - 0.95, hx = dl / 8 + 0.35, vc = {b:bas, h:hx}; if (!vue) vue = vc; var vb = on ? bas : vue.b, vh = on ? hx : vue.h;
      var L = 34, R = W - 34, yT = 130, yB = H - 110, GA = 24, U = (yB - yT - GA) / (4.3 - vb + vh), X0 = W / 2, ux = (R - L) / 7, X = function(x){ return X0 + x * ux; }, y0 = yT + 4.3 * U, Y = function(y){ return y0 - y * U; }, Z = function(y){ return yB - y * U; };
      G.X = X; G.ix = function(z){ return D.clamp((z - X0) / ux, r1, r2); }; G.iy = function(z){ return (y0 - z) / U; }; G.yb = yB; G.ym = yB - vh * U; if (!on && G.iy && !drag) xs = D.clamp(xs, r1, r2);
      var ym = Y(vb);
      D.T(ctx, "f(x) = 4 − x^{2}", 26, 112, {s:mob ? 14.5 : 16.5, w:800, c:CF, a:"left"}); D.T(ctx, "g(x) = " + ga(P, Q), W - 26, 112, {s:mob ? 14.5 : 16.5, w:800, c:CG, a:"right"});
      /* axes */
      D.line(ctx, [[L - 8, Y(0)], [R + 4, Y(0)]], "#8a95a3", 1.5); D.arrow(ctx, R - 4, Y(0), R + 14, Y(0), "#8a95a3", 1.5, 8); D.line(ctx, [[X(0), ym - 6], [X(0), yT]], "#8a95a3", 1.2); D.T(ctx, "x", R + 12, Y(0) + 14, {s:14, w:700, c:D.MUT});
      for (i = -3; i <= 3; i++) D.line(ctx, [[X(i), Y(0) - 3], [X(i), Y(0) + 3]], "#8a95a3", 1.2);
      /* tranches : u = avancement de la chute, un peu décalé de la gauche vers la droite */
      var dx = (r2 - r1) / NT, peint = on ? D.lerp(r1, r2, D.ease(D.u(t, 0.25, 3.1))) : r2, tb = on ? D.u(t, 11.6, 16.2) : chute;
      function quad(x0, x1, u, al){ var a = D.ease(u), q = [[X(x0), D.lerp(Y(f(x0)), Z(e(x0)), a)], [X(x1), D.lerp(Y(f(x1)), Z(e(x1)), a)], [X(x1), D.lerp(Y(g(x1)), Z(0), a)], [X(x0), D.lerp(Y(g(x0)), Z(0), a)]]; ctx.beginPath(); q.forEach(function(z, j){ ctx[j ? "lineTo" : "moveTo"](z[0], z[1]); }); ctx.closePath(); ctx.fillStyle = D.rgba(CA, al); ctx.fill(); if (al > 0.2){ D.line(ctx, [q[0], q[3]], D.rgba(CA, 0.55), 1); D.line(ctx, [q[1], q[2]], D.rgba(CA, 0.55), 1); } }
      for (i = 0; i < NT; i++){ var a0 = r1 + i * dx, a1 = Math.min(a0 + dx, peint); if (a1 <= a0) break; var u = D.clamp((tb - 0.72 * i / NT) / 0.28, 0, 1); quad(a0, a1, 0, u > 0 || !on ? 0.16 : 0.34); if (u > 0) quad(a0, a1, u, 0.36); }
      /* courbes, coupées au cadre */
      function courbe(fn, col, tr, yh, yl, w, xa, xb){ var L1 = [], j, x, y; ctx.save(); ctx.beginPath(); ctx.rect(L - 10, yh, R - L + 20, yl - yh); ctx.clip(); for (j = 0; j <= 140; j++){ x = xa + (xb - xa) * j / 140; y = tr(fn(x)); L1.push([X(x), D.clamp(y, yh - 300, yl + 300)]); } D.line(ctx, L1, col, w); ctx.restore(); }
      courbe(f, CF, Y, yT - 2, ym - 2, 3.4, -3.6, 3.6); courbe(g, CG, Y, yT - 2, ym - 2, 3.4, -3.6, 3.6);
      /* graphe du bas : hauteur f − g */
      D.line(ctx, [[L - 8, Z(0)], [R + 4, Z(0)]], D.INK, 1.8); D.arrow(ctx, R - 4, Z(0), R + 14, Z(0), D.INK, 1.8, 9); for (i = -3; i <= 3; i++){ D.line(ctx, [[X(i), Z(0) - 3], [X(i), Z(0) + 3]], D.INK, 1.4); D.T(ctx, D.fx(i, 0), X(i), Z(0) + 15, {s:13, w:700, c:D.MUT}); }
      var tp = on ? D.u(t, 11.4, 12) : 1; ctx.save(); ctx.globalAlpha *= 0.35 + 0.65 * tp; courbe(e, CA, Z, Z(vh) - 4, Z(0) + 1, on ? 1.5 + 1.7 * D.u(t, 15.6, 16.4) : 3.2, r1, on ? D.lerp(r1, r2, tb < 0.05 ? 1 : 1) : r2); ctx.restore();
      var gl = X(r1) - 26, dr = W - 26 - X(r2), lx = gl > dr ? 26 : W - 26; D.T(ctx, Math.max(gl, dr) > 122 ? "hauteur f − g" : "f − g", lx, Z(0) - 15, {s:14, w:800, c:CA, a:lx < W / 2 ? "left" : "right"});
      /* croisements */
      var oc = on ? D.u(t, 3.5, 3.9) : 1; if (oc > 0){ ctx.save(); ctx.globalAlpha *= oc; [r1, r2].forEach(function(r, j){ D.line(ctx, [[X(r), Y(f(r))], [X(r), Z(0)]], D.rgba(D.RED, 0.75), 1.4, [4, 4]); D.dot(ctx, X(r), Y(f(r)), D.RED, 6.5); var haut = f(r) > 0.45; D.T(ctx, n2(r), X(r) + (j ? 1 : -1) * (haut ? 15 : 20), haut ? Y(0) + 17 : Y(f(r)) + (Math.abs(f(r)) < 0.5 ? 17 : j ? 4 : 19), {s:15.5, w:800, c:D.RED, halo:true}); }); ctx.restore(); }
      /* tranche suivie */
      var xx = on ? (t < 7.4 ? peint : 1) : xs, ot = on ? (t < 3.3 ? 1 : t < 7.4 ? 0 : Math.min(D.u(t, 7.4, 7.8), 1 - D.u(t, 11.3, 11.6))) : 1;
      if (ot > 0 && e(xx) > 0.02){ ctx.save(); ctx.globalAlpha *= ot; var fl = e(xx) * U > 26, dbl = function(yy0, yy1, w){ if (fl){ D.arrow(ctx, X(xx), (yy0 + yy1) / 2, X(xx), yy1, CA, w, 11); D.arrow(ctx, X(xx), (yy0 + yy1) / 2, X(xx), yy0, CA, w, 11); } else D.line(ctx, [[X(xx), yy0], [X(xx), yy1]], CA, w); };
        dbl(Y(g(xx)), Y(f(xx)), on && t < 3.4 ? 2.6 : 4); if (!on) dbl(Z(0), Z(e(xx)), 4);
        if (!on || t > 7.4){ var s = xx > (r1 + r2) / 2 + 0.01 ? -1 : 1, yl = (Y(f(xx)) + Y(g(xx))) / 2; if (on) D.T(ctx, "4", X(xx) - 15, yl, {s:22, w:800, c:CA}); D.disc(ctx, X(xx), Y(f(xx)), 4.5, CF); D.disc(ctx, X(xx), Y(g(xx)), 4.5, CG); if (on){ D.T(ctx, "f = 3", X(xx) + 10, Y(f(xx)) - 12, {s:16, w:800, c:CF, a:"left", halo:true}); D.T(ctx, "g = −1", X(xx), Y(g(xx)) + 17, {s:16, w:800, c:CG, halo:true}); }
          else { D.dot(ctx, X(xx), Z(e(xx)), CA, 7); if (!drag && !libre) D.appel(ctx, X(xx), Z(e(xx)), 8, CA, T0); D.T(ctx, D.sg(xx, 2) === " = " && D.sg(e(xx), 2) === " = " ? n2(e(xx)) : n2(e(xx)), X(xx) + s * 13, Z(e(xx) / 2), {s:17, w:800, c:CA, a:s > 0 ? "left" : "right", halo:true}); } }
        ctx.restore(); }
      /* poignées de g */
      G.h = []; var xh = g(2) > 4.05 ? (-P + Math.sqrt(P * P - 4 * (Q - 4.05))) / 2 : 2; if (!on){ [["q", 0, g(0)], ["p", xh, g(xh)]].forEach(function(z){ var hy = D.clamp(Y(z[2]), yT + 4, ym - 8); D.dot(ctx, X(z[1]), hy, CG, 8.5); D.disc(ctx, X(z[1]), hy, 3.2, CG); G.h.push([z[0], X(z[1]), hy]); if (!drag) D.appel(ctx, X(z[1]), hy, 9, CG, T0); }); }
      /* formule */
      var M = D.M, br = dit ? n2(r1) : "?", ba = dit ? n2(r2) : "?", al = on ? 0.45 + 0.55 * D.u(t, 16.4, 16.9) : 1; ctx.save(); ctx.globalAlpha *= on ? D.u(t, 3.5, 4) * al : 1; if (!on || t > 3.5) M.eq(ctx, [{g:"∫", b:br, h:ba}, ["\u200a(", "EN"], ["*f*", "BL"], [" − ", "EN"], ["*g*", "OR"], [") d*x*", "EN"], [res ? eg(A) + n2(A) : " = ?", "VE"]], W / 2, H - 55, {s:25, mx:W - 50}); ctx.restore();
      V.end();
      ro.set(0, dit ? D.nz(r1, 3) + " et " + D.nz(r2, 3) : "?"); ro.set(1, res ? D.nz(A, 3) : "?"); ro.set(2, res ? D.nz(-A, 3) : "?"); ro.set(3, res ? D.nz(A, 3) + " u.a." : "?");
      nt(on ? (t < 3.5 ? "La surface verte est comprise entre les deux courbes, d'un croisement à l'autre." : t < 7.4 ? "On cherche où f(x) = g(x) : 4 − x² = x² − 2x, soit 2x² − 2x − 4 = 0, donc x = −1 ou x = 2." : t < 16.6 ? "Entre −1 et 2, f est au-dessus de g : une tranche a pour hauteur f(x) − g(x) = −2x² + 2x + 4." : "Une primitive de −2x² + 2x + 4 est −2x³/3 + x² + 4x. Entre −1 et 2 : 20/3 − (−7/3) = 9 unités d'aire.") : "En x" + eg(xs) + n2(xs) + " : f(x) − g(x)" + eg(e(xs)) + n2(e(xs)) + ". Les tranches du haut et du bas ont la même hauteur, donc la même aire. Si tu inverses, g − f donne " + n2(-A) + " : le signe est faux pour une aire."); }
    k.draw(rendu);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; vue = null; }
      else { if (chute < 1) chute = Math.min(1, chute + dt / 1.5); var P = +p.value, Q = +q.value, dl = P * P - 8 * (Q - 4), sq = Math.sqrt(dl), r1 = (-P - sq) / 4, r2 = (-P + sq) / 4, gg = function(x){ return x * x + P * x + Q; }, b = Math.min(gg(D.clamp(-P / 2, r1, r2)), 4 - r1 * r1, 4 - r2 * r2, 0) - 0.95, a = Math.min(1, dt * 5); if (vue){ vue.b += (b - vue.b) * a; vue.h += (dl / 8 + 0.35 - vue.h) * a; } if (libre && !drag) xs = (r1 + r2) / 2 + (r2 - r1) * 0.42 * Math.sin(T0 * 0.7); }
      rendu(); }).play();
  }
});
})();
/* </v8 m6-c04-aire-entre-courbes> */

/* <v8 m6-c04-aire-algebrique> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un engin aplanit un terrain de profil f ; la bosse remplit sa benne (+), le trou la vide (−) ; la benne contient l'intégrale de 0 à b */
var Q = D.Q, H = 620, KA = 0.43, XM = 1.1, BL = "#1d66c4", VE = "#0f7a5c", RO = "#c8372d";
SFA.sim({
  id:"m6-c04-aire-algebrique", ch:"c04", tag:"Aire algébrique",
  titre:"L'intégrale compte les aires sous l'axe en négatif",
  resume:"Un engin aplanit une bosse et un trou : la bosse remplit sa benne, le trou la vide. Ce qui reste dans la benne, c'est l'intégrale.",
  but:"Fais avancer l'engin jusqu'à x = b (attrape-le, ou glisse sur le graphique). La terre de la bosse compte en plus, celle du trou en moins. En bas, A(b) = ∫₀ᵇ f : sa pente en b est f(b).",
  aRetenir:"∫<sub>a</sub><sup>b</sup> f(x) dx est une aire <i>algébrique</i> : positive au-dessus de l'axe, négative en dessous. Pour l'aire géométrique, on découpe aux zéros de f et on prend les valeurs absolues. De plus A(b) = ∫₀ᵇ f est une primitive de f : A′(b) = f(b) (théorème fondamental).",
  piege:"Une intégrale nulle ne veut pas dire que l'aire est nulle : pour f(x) = x(x − 2)(x − 4), ∫<sub>0</sub><sup>4</sup> f = 0 car les deux parties se compensent, mais l'aire géométrique vaut 8.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), xb = 0, vit = 0, dern = 0, ob = {get a(){ return Math.max(-0.74, orb.a - 0.60); }, get e(){ return orb.e; }};
    var FN = {p:{z:2, h:3.08, M:4, kz:0.28, yt:[0, 1, 2, 3, 4], ym:4.7, n:"x(x − 2)(x − 4)", f:function(x){ return x * (x - 2) * (x - 4); }, A:function(x){ return x * x * x * x / 4 - 2 * x * x * x + 4 * x * x; }}, s:{z:Math.PI, h:1, M:2, kz:0.74, yt:[0, 0.5, 1, 1.5, 2], ym:2.35, n:"sin x", f:Math.sin, A:function(x){ return 1 - Math.cos(x); }}};
    var sel = k.seg("Fonction", [["p", "f(x) = x(x − 2)(x − 4)"], ["s", "f(x) = sin x"]], "p", function(){ stop(); }), b = k.slider("Borne b", 0, 4, 0.05, 2.5, "", function(z){ stop(); xb = z; });
    var demo = D.demo(k, function(){ sel.set("p"); orb.remet(); drive(0); }), ro = k.readouts(["∫₀ᵇ f", "Aire géométrique", "f(b)", "Pente de A en b"]), nt = D.note(k);
    function stop(){ if (demo.on){ xb = D.clamp(Math.round(xb * 20) / 20, 0, 4); b.set(xb); } demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]){ var u = D.u(t, L[i - 1][0], L[i][0]); r = D.lerp(L[i - 1][1], L[i][1], L[i][2] ? u : D.ease(u)); } return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ xb = va(t, [[0.2, 0], [3.2, 0.9, 1], [7.6, 2, 1], [9.9, 2], [14.9, 4, 1]]); b.set(xb); }
    var TI = [[0, "Bosse et trou : reste-t-il de la terre ?"],
      [3.2, [["La bosse ", VE], ["remplit la benne", 0]], ["au-dessus du niveau 0, l'aire compte en plus", "au-dessus de 0, l'aire compte en plus"]],
      [7.6, [["Terre enlevée : ", 0], ["+4", VE]], ["c'est l'aire sous la courbe de 0 à 2", "l'aire sous la courbe, de 0 à 2"]],
      [9.9, [["Le trou ", RO], ["vide la benne", 0]], ["sous le niveau 0, l'aire compte en moins", "sous 0, l'aire compte en moins"]],
      [15, [["Il ne reste rien : ", 0], ["intégrale 0", BL]], ["+4 et −4 se compensent"]],
      [19.2, [["Mais l'engin a remué ", 0], ["8", "#9a5b00"]], ["aire géométrique : 4 + 4, sans le signe"]],
      [23, [["Intégrale 0", BL], [", mais aire 8", 0]], ["l'intégrale compte les aires sous l'axe en négatif", "sous l'axe, l'aire compte en négatif"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = null; if (A && p.y > G.yc){ if (p.x < A.R + 16) h = "g"; } else if (G.mb && D.inBox(G.mb, p, 10)) h = "m"; if (!drag && orb.geste(type, p, h || p.y > G.yc)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < G.yc ? "grab" : "default"; return; }
      if (type === "down" && h){ stop(); drag = {h:h, x:p.x, b:xb}; } if (drag && type !== "up"){ xb = D.clamp(Math.round((drag.h === "g" ? A.ix(p.x) : drag.b + (p.x - drag.x) / G.pa) * 20) / 20, 0, 4); b.set(xb); } if (type === "up") drag = null; });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), n = D.dk(ctx), d = FN[sel.value], B = xb, AB = d.A(B), pos = d.A(Math.min(B, d.z)), neg = pos - AB, geo = pos + neg, fb = d.f(B), su = on && t < 3.2, yc = G.yc = 456, i, j;
      if (Math.abs(AB) < 1e-9) AB = 0; if (neg < 1e-9) neg = 0; if (Math.abs(fb) < 1e-9) fb = 0; function sgn(q, v){ var z = D.nz(v, 2); return z === "0" ? z : q + z; } function ap(v){ return Math.abs(v - +v.toFixed(2)) < 1e-9 ? "" : "≈ "; }
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [["Intégrale " + ap(AB) + D.nz(AB, 2), BL], [", aire " + ap(geo) + D.nz(geo, 2), 0]], ["de 0 à " + D.nz(B, 2) + " : " + D.nz(pos, 2) + " au-dessus de l'axe, " + D.nz(neg, 2) + " en dessous", sgn("+", pos) + " au-dessus, " + sgn("−", neg) + " en dessous"]);
      /* échelles : g étire la hauteur sur téléphone */
      var S0 = Math.min(134, (W - 20) / 3.66), g = D.clamp((356 / S0 - 0.92) / 1.86, 0.95, 1.65), Z0 = 0.96 * g, kz = d.kz * g, a0 = (-2.15 - XM) * KA, a1 = (4.35 - XM) * KA, bo = 0.33, cm = 0.21 * g, hb = d.M / 1.6 * kz, Y = Q.cadre(S0, W * 0.5, yc - 10 - S0 * 0.55, n, ob, [[a0 - 0.1, -bo - 0.1, -0.14], [a1 + 0.1, -bo - 0.1, -0.14], [a0 - 0.1, bo + 0.1, -0.14], [a1 + 0.1, bo + 0.1, -0.14], [a0, -bo, Z0 + cm + hb], [a1, -bo, Z0 + d.h * kz]], W, 82, yc - 12, 8), I = Y.I;
      function X(x){ return (x - XM) * KA; } function pr(x){ return x <= 0 || x >= 4 ? 0 : d.f(x); } function Z(x){ return Z0 + kz * pr(x); } function P2(x, z){ return [X(x), bo, z]; }
      function zone(u, v, fx){ var L = [], m; for (m = 0; m <= 40; m++){ var q = u + (v - u) * m / 40; L.push(P2(q, fx(q))); } return L; }
      var so = n ? "#7d6246" : "#c99b68", sf = n ? "#5d4631" : "#b07f4d", rf = n ? "#a8483f" : "#dd7466", bin = [X(B - 1.66), X(B - 0.06)];
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, [Math.round(Y.CX), Math.round(Y.CY), Y.S.toFixed(1)].join(), function(z){ Y.socle(z, a0 - 0.05, a1 + 0.05, -bo - 0.05, bo + 0.05, {sol:n ? "#22344f" : "#e9eef5", ep:0.12}); });
        /* dessus du terrain : aplani jusqu'à b, intact ensuite */
        function dessus(u, v, fz, m){ for (var q = 0; q < m; q++){ var x0 = u + (v - u) * q / m, x1 = u + (v - u) * (q + 1) / m, z0 = fz(x0), z1 = fz(x1), s = (z1 - z0) / (x1 - x0) / KA; Y.poly(ctx, [[X(x0), -bo, z0], [X(x1), -bo, z1], [X(x1), bo, z1], [X(x0), bo, z0]], D.shade(so, D.clamp(0.16 + s * 0.13, -0.28, 0.42))); } }
        dessus(-2.15, 0, function(){ return Z0; }, 1); if (B > 0) dessus(0, B, function(){ return Z0; }, 1); if (B < 4) dessus(B, 4, function(q){ return q <= B + 1e-9 ? Z0 + kz * d.f(B) : q > 3.9999 ? Z0 + kz * d.f(4) : Z(q); }, Math.max(4, Math.round((4 - B) * 16)));
        if (B > d.z && B < 4) Y.poly(ctx, [[X(B), -bo, Z(B)], [X(B), bo, Z(B)], [X(B), bo, Z0], [X(B), -bo, Z0]], D.shade(rf, -0.12)); dessus(4, 4.35, function(){ return Z0; }, 1);
        /* coupe : terre, couches, cailloux */
        var top = [P2(-2.15, Z0), P2(0, Z0)]; if (B > 0) top.push(P2(B, Z0)); for (i = 0; i <= 64; i++){ var q = B + (4 - B) * i / 64; top.push(P2(q, Z0 + kz * d.f(q))); } top.push(P2(4, Z0), P2(4.35, Z0)); if (B > d.z){ top = [P2(-2.15, Z0), P2(0, Z0), P2(d.z, Z0)]; for (i = 0; i <= 64; i++){ q = d.z + (4 - d.z) * i / 64; top.push(P2(q, Z0 + kz * d.f(q))); } top.push(P2(4, Z0), P2(4.35, Z0)); }
        var fc = top.concat([P2(4.35, 0), P2(-2.15, 0)]); Y.poly(ctx, [[a1, -bo, 0], [a1, bo, 0], [a1, bo, Z0], [a1, -bo, Z0]], D.shade(sf, -0.22)); Y.poly(ctx, fc, sf); ctx.save(); ctx.beginPath(); fc.forEach(function(p, m){ var r = I(p[0], p[1], p[2]); ctx[m ? "lineTo" : "moveTo"](r[0], r[1]); }); ctx.closePath(); ctx.clip();
        [[0.44, -0.12], [0.22, -0.24]].forEach(function(l){ var L = [[a0, bo, 0], [a0, bo, l[0] * g]], m; for (m = 0; m <= 30; m++){ var a = a0 + (a1 - a0) * m / 30; L.push([a, bo, (l[0] + 0.02 * Math.sin(m * 0.9 + l[0] * 9)) * g]); } L.push([a1, bo, 0]); Y.poly(ctx, L, D.shade(sf, l[1])); });
        for (i = 0; i < 46; i++){ var pa = I(a0 + (a1 - a0) * ((i * 0.618) % 1), bo, Z0 * ((i * 0.37 + 0.05) % 0.95)); ctx.beginPath(); ctx.ellipse(pa[0], pa[1], 1.6 + i % 3, 1.2 + (i % 3) * 0.6, 0, 0, 6.2832); ctx.fillStyle = D.shade(sf, i % 2 ? 0.26 : -0.36); ctx.fill(); } ctx.restore();
        /* ce qui a été fait : trou rebouché en rouge, bosse enlevée en vert transparent */
        if (B > d.z + 1e-6) Y.poly(ctx, zone(d.z, B, function(q){ return Z0 + kz * d.f(q); }).concat([P2(B, Z0), P2(d.z, Z0)]), rf);
        var zo = Math.min(B, d.z); if (zo > 0.02){ var gh = zone(0, zo, function(q){ return Z0 + kz * d.f(q); }); ctx.save(); ctx.globalAlpha = n ? 0.34 : 0.26; Y.poly(ctx, gh.concat([P2(zo, Z0), P2(0, Z0)]), n ? "#45c79b" : VE, 1); ctx.restore(); D.line(ctx, gh.map(function(p){ return I(p[0], p[1], p[2]); }), n ? "#45c79b" : VE, 2, [6, 4]); }
        /* profil f devant l'engin, niveau 0 */
        if (B < 4){ var L = []; for (i = 0; i <= 60; i++){ q = B + (4 - B) * i / 60; L.push(I(X(q), bo, Z0 + kz * d.f(q))); } D.line(ctx, L, n ? "#ffffff" : "#13233a", 2.8); } D.line(ctx, [I(a0, bo, Z0), I(a1, bo, Z0)], n ? "#7db2ff" : BL, 2, [7, 4]);
        /* graduations de x au pied de la coupe */
        for (i = 0; i <= 4; i++){ D.line(ctx, [I(X(i), bo, 0), I(X(i), bo, 0.06)], "#ffffff", 1.8); var pn = I(X(i), bo, 0.14 * Math.min(g, 1.25)); D.T(ctx, String(i), pn[0], pn[1], {s:13.5, w:800, c:"#ffffff"}); }
        /* ---- l'engin ---- */
        var ya = n ? "#c98f1f" : "#f2b632", gr = n ? "#2c3b55" : "#39475a", rr = 0.062 * g, tr = [X(B - 2.08), X(B - 0.12)], rot = X(B) / rr;
        function chenille(y){ Y.boite(ctx, tr[0], y, Z0 + 0.012, tr[1] - tr[0], 0.11, 0.13 * g, gr); for (var m = 0; m < 5; m++){ var ax = tr[0] + 0.075 + m * (tr[1] - tr[0] - 0.15) / 4; Y.plan(ctx, [ax, y + 0.112, Z0 + 0.012 + 0.065 * g], [1, 0, 0], [0, 0, 1], function(z){ z.beginPath(); z.arc(0, 0, rr, 0, 6.2832); z.fillStyle = "#8d9bb0"; z.fill(); z.beginPath(); z.arc(0, 0, rr * 0.45, 0, 6.2832); z.fillStyle = "#56647a"; z.fill(); z.beginPath(); z.moveTo(0, 0); z.lineTo(Math.cos(-rot) * rr * 0.9, Math.sin(-rot) * rr * 0.9); z.lineWidth = rr * 0.24; z.strokeStyle = "#39475a"; z.stroke(); }); } }
        chenille(-0.28); Y.boite(ctx, tr[0], -0.26, Z0 + 0.13 * g, tr[1] - tr[0], 0.52, 0.07 * g, n ? "#43546f" : "#66758a");
        /* cabine */
        Y.boite(ctx, X(B - 2.06), -0.2, Z0 + 0.2 * g, 0.36 * KA, 0.40, 0.40 * g, ya); Y.poly(ctx, [[X(B - 2.0), 0.201, Z0 + 0.38 * g], [X(B - 1.76), 0.201, Z0 + 0.38 * g], [X(B - 1.76), 0.201, Z0 + 0.55 * g], [X(B - 2.0), 0.201, Z0 + 0.55 * g]], n ? "#8fc4f2" : "#a9d8f7"); Y.boite(ctx, X(B - 2.1), -0.23, Z0 + 0.6 * g, 0.44 * KA, 0.46, 0.03, D.shade(ya, -0.2));
        /* benne vitrée : l'aire de terre y est à la même échelle que le terrain */
        var zb = Z0 + cm, lv = AB / 1.6 * kz, bw = 0.24, gl = n ? "rgba(170,205,245,.16)" : "rgba(255,255,255,.34)"; Y.poly(ctx, [[bin[0], -bw, zb], [bin[1], -bw, zb], [bin[1], -bw, zb + hb], [bin[0], -bw, zb + hb]], gl); Y.poly(ctx, [[bin[0], -bw, zb], [bin[1], -bw, zb], [bin[1], bw, zb], [bin[0], bw, zb]], n ? "#33435c" : "#7b8a9f"); if (lv > 0.004) Y.boite(ctx, bin[0] + 0.006, -bw + 0.01, zb, bin[1] - bin[0] - 0.012, 2 * bw - 0.02, lv, [D.shade(so, 0.22), D.shade(so, -0.06), D.shade(so, -0.2)]);
        Y.poly(ctx, [[bin[0], bw, zb], [bin[1], bw, zb], [bin[1], bw, zb + hb], [bin[0], bw, zb + hb]], gl); [[[bin[0], bw, zb], [bin[1], bw, zb], [bin[1], bw, zb + hb + 0.03], [bin[0], bw, zb + hb + 0.03], [bin[0], bw, zb]], [[bin[0], bw, zb + hb + 0.03], [bin[0], -bw, zb + hb + 0.03], [bin[1], -bw, zb + hb + 0.03], [bin[1], bw, zb + hb + 0.03]], [[bin[1], -bw, zb + hb + 0.03], [bin[1], -bw, zb]]].forEach(function(l){ D.line(ctx, l.map(function(p){ return I(p[0], p[1], p[2]); }), n ? "#a9c4e6" : "#4d6078", 2.2); });
        for (i = 1; i < 4; i++) D.line(ctx, [I(bin[0], bw, zb + hb * i / 4), I(bin[0] + 0.07, bw, zb + hb * i / 4)], n ? "#a9c4e6" : "#4d6078", 1.6);
        chenille(0.17);
        /* lame, et terre en mouvement */
        var lh = Math.max(0.3 * g, 0.16 * g + Math.max(0, fb) * kz * 0.55); Y.boite(ctx, X(B) - 0.035, -bo + 0.01, Z0 - 0.005, 0.03, 2 * bo - 0.02, lh, n ? "#8fa5c4" : "#7c8da3"); var mv = D.clamp(vit * 2.4, 0, 1);
        if (mv > 0.05) for (i = 0; i < 16; i++){ var u = (T0 * 1.25 + i / 16) % 1, yy = -0.2 + 0.4 * ((i * 0.618) % 1), p0, r0 = (0.016 + 0.008 * (i % 3)) * Y.S; if (fb > 0.02) p0 = I(X(B) + 0.03 - 0.26 * u, yy, Z0 + lerp(0.3 * fb * kz, cm + hb + 0.03 - u * (hb - lv) * 0.0, D.ease(u)) + 0.5 * u * (1 - u) * g * 0.5); else if (fb < -0.02) p0 = I(X(B) + 0.01 + 0.10 * u, yy, Z0 + 0.10 * g - u * u * (0.10 * g - kz * fb)); else continue; ctx.globalAlpha = mv; D.disc(ctx, p0[0], p0[1], r0, D.shade(so, i % 2 ? -0.18 : 0.1)); ctx.globalAlpha = 1; }
        function lerp(p, q2, w){ return p + (q2 - p) * w; } });
      /* valeurs écrites sur les deux zones, quand l'engin les a dégagées */
      function val(x, z, tx, col){ var p = I(X(x), bo, z); D.raw(ctx, function(){ D.T(ctx, tx, p[0], p[1], {s:mob ? 19 : 22, w:900, c:col === RO ? "#ffffff" : n ? "#7df0c4" : "#0b5c45"}); }); } var xp = d.z / 2 * 0.9, xn = (d.z + 4) / 2; if (B - 2.1 > xp + 0.3) val(xp, Z0 + kz * d.f(xp) * 0.42, "+" + D.nz(pos, 2), VE); if (neg > 0.28 * d.M) val(xn > B - 0.3 ? d.z + 0.6 * (B - d.z) : xn, Z0 + kz * d.f(xn > B - 0.3 ? d.z + 0.6 * (B - d.z) : xn) * 0.45, "−" + D.nz(neg, 2), RO);
      var pm = I((bin[0] + bin[1]) / 2, 0, Z0 + cm + hb + 0.03), m0 = I(X(B - 2.1), bo, Z0), m1 = I(X(B), -bo, Z0 + cm + hb); G.mb = [m0[0], m1[1] - 20, m1[0] + 16, m0[1] + 8]; G.pa = (I(1, 0, 0)[0] - I(0, 0, 0)[0]) * KA;
      Q.tag(ctx, pm[0], Math.max(pm[1] - (mob ? 30 : 34), 92), [["benne" + (su ? " : ?" : (ap(AB) ? " ≈ " : " : ") + D.nz(AB, 2)), BL, mob ? 14.5 : 16]], pm[0], pm[1] - 2, W); var pz = I(a0, bo, Z0); D.raw(ctx, function(){ D.T(ctx, "niveau 0", pz[0] + 8, pz[1] + 16, {s:mob ? 13.5 : 14.5, w:800, c:"#ffffff", a:"left"}); });
      if (!on){ var pb = I(X(B), bo, Z0); D.appel(ctx, pb[0], pb[1], 9, BL, T0); D.dot(ctx, pb[0], pb[1], BL, 7.5); } if (!SFA.studio) orb.conseil(ctx, 96, yc - 19, T0);
      /* carte : A(b) et le compte */
      Q.carte(ctx, 12, yc, W - 24, H - yc - 14); var xr = W - (mob ? 158 : 222), A = G.A = D.plot(ctx, {L:44, R:xr - 24, T:yc + 34, B:H - 42, x0:0, x1:4, y0:0, y1:d.ym, xt:[0, 1, 2, 3, 4].map(function(z){ return [z, String(z)]; }), yt:d.yt.map(function(z){ return [z, D.nz(z, 1)]; })}); D.T(ctx, mob ? "A(b) : benne" : "A(b) : terre dans la benne", 24, yc + 16, {s:14, w:800, c:D.nt(ctx, BL), a:"left"});
      function cv(u){ var P = [], m; for (m = 0; m <= 80; m++) P.push([A.X(u * m / 80), A.Y(d.A(u * m / 80))]); return P; } if (!on){ ctx.save(); ctx.globalAlpha = 0.3; D.line(ctx, cv(4), BL, 2.6); ctx.restore(); } D.line(ctx, cv(B), BL, 3.2); var px = A.X(B), py = A.Y(AB), pu = fb * (A.Y(0) - A.Y(1)) / (A.X(1) - A.X(0)), l = 24 / Math.hypot(1, pu), cs = fb > 0.005 ? VE : fb < -0.005 ? RO : D.INK, xg = Math.max(A.L, px - l), xd = Math.min(A.R + 10, px + l); D.line(ctx, [[xg, py + pu * (px - xg)], [xd, py - pu * (xd - px)]], cs, 3); if (!on) D.appel(ctx, px, py, 9, BL, T0); D.dot(ctx, px, py, BL, 7);
      var fo = on && t >= 19.2, R = [[mob ? "bosse" : "bosse enlevée", sgn("+", pos), VE], [mob ? "trou" : "trou rebouché", sgn("−", neg), RO], [mob ? "intégrale" : "reste (intégrale)", D.nz(AB, 2), BL]]; if (!on || fo) R.push([mob ? "aire" : "remué (aire)", D.nz(geo, 2), "#9a5b00"]); R.forEach(function(r, m){ var y = yc + 24 + m * 27; if (m === 2) D.line(ctx, [[xr, y - 14], [W - 28, y - 14]], n ? "rgba(160,190,230,.4)" : "rgba(19,35,58,.25)", 1.4); D.fit(ctx, r[0], xr, y, W - 28 - xr - (mob ? 48 : 58), {s:mob ? 14.5 : 15, w:700, c:D.INK, a:"left"}); D.T(ctx, su ? "?" : r[1], W - 28, y, {s:mob ? 16 : 18, w:800, c:r[2], a:"right"}); });
      V.end();
      ro.set(0, su ? "?" : D.nz(AB, 3)); ro.set(1, su ? "?" : D.nz(geo, 3)); ro.set(2, D.nz(fb, 3)); ro.set(3, D.nz(fb, 3));
      nt(su ? "Le profil du terrain est la courbe de f. L'engin met le terrain au niveau 0 : il ramasse la bosse, puis rebouche le trou." : "f(x) = " + d.n + ". Dans la benne : ∫₀ᵇ f" + (ap(AB) ? " ≈ " : " = ") + D.nz(AB, 2) + ". Elle se remplit quand f(b) > 0 et se vide quand f(b) < 0 : la pente de A en b est f(b)" + (ap(fb) ? " ≈ " : " = ") + D.nz(fb, 2) + "."); }
    k.draw(function(){ if (!demo.on) xb = +b.value; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; dern = 0; } drive(demo.t); } var s = Math.min(2, Math.abs(xb - dern) / Math.max(0.005, dt)); vit += (s - vit) * Math.min(1, dt * 8); dern = xb; render(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c04-aire-algebrique> */

/* <v8 m6-c04-revolution> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un tour ; la courbe tourne autour de l'axe des x et engendre une pièce de bois, qu'on découpe ensuite en disques */
var Q = D.Q, H = 620, CF = "#1a5fa8", CV = "#c8372d", CO = "#d9650f", TAU = 6.283185;
SFA.sim({
  id:"m6-c04-revolution", ch:"c04", tag:"Volumes · 3D",
  titre:"Solide de révolution : des disques empilés",
  resume:"Une courbe tourne autour de l'axe des x et engendre une pièce. Découpe-la en disques : leur somme donne son volume.",
  but:"Choisis une courbe, la borne b et le nombre de disques n. Tire l'anneau bleu pour changer b, glisse sur la maquette pour la tourner. La somme des volumes des disques s'approche de V = π∫ f(x)² dx.",
  aRetenir:"Le volume engendré par la rotation de y = f(x) autour de l'axe des x, de a à b, vaut V = π ∫<sub>a</sub><sup>b</sup> [f(x)]² dx : on empile des disques de rayon f(x) et d'épaisseur dx. Contrôle : pour f(x) = x/2 et b = 4, on retrouve le cône de rayon 2 et de hauteur 4 : V = ⅓π·2²·4 = 16π/3 ≈ 16,76.",
  piege:"Le rayon est f(x), mais on intègre π·f(x)² : le carré est sur f, pas sur l'intégrale. Le carré de l'intégrale (∫f)² est autre chose.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), prise = null, vise = null, ec = null;
    var FN = {
      a:{f:function(x){ return x / 2; }, V:function(b){ return Math.PI * b * b * b / 12; }, n:"cône : f(x) = x/2", ym:2.25, y0:0, m:function(b){ return b / 2; }},
      b:{f:function(x){ return Math.sqrt(x); }, V:function(b){ return Math.PI * b * b / 2; }, n:"f(x) = √{x}", ym:2.25, y0:0, m:Math.sqrt},
      c:{f:function(x){ return Math.sin(x); }, V:function(b){ return Math.PI * (b / 2 - Math.sin(2 * b) / 4); }, n:"f(x) = sin x", ym:1.25, y0:-0.9, m:function(b){ return b > 1.5708 ? 1 : Math.sin(b); }},
      d:{f:function(x){ return x * x / 4; }, V:function(b){ return Math.PI * Math.pow(b, 5) / 80; }, n:"f(x) = x^{2}/4", ym:4.4, y0:0, m:function(b){ return b * b / 4; }}};
    var sel = k.select("Courbe", [["a", "cône : f(x) = x/2"], ["b", "f(x) = √x"], ["c", "f(x) = sin x"], ["d", "f(x) = x²/4"]], "a", stop), bo = k.slider("Borne b", 0.5, 4, 0.1, 3, "", stop), nn = k.slider("Nombre de disques n", 1, 40, 1, 6, "", stop);
    k.button("Vue de profil (coupe)", function(){ orb.retour = false; vise = [-0.70, -0.35]; }); k.button("Vue en perspective", function(){ vise = null; orb.remet(); });
    var demo = D.demo(k, function(){ vise = null; orb.remet(); sel.set("a"); bo.set(3); nn.set(6); ec = null; }), ro = k.readouts(["Somme des disques", "Volume exact V", "Erreur", "Rayon en b"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    var TI = [[0, [["Quel volume a cette pièce ?"]], ""],
      [3.4, [["Une courbe "], ["tourne", CF], [" autour de l'axe"]], ["ici f(x) = x/2, de 0 à 3 : elle dessine la pièce", "f(x) = x/2, de 0 à 3"]],
      [7.5, [["On découpe en 6 disques"]], ""],
      [11, [["Un disque : "], ["π r² × épaisseur", CO]], ["π × 1,375² × 0,5 ≈ 2,97 pour le plus grand", "π × 1,375² × 0,5 ≈ 2,97"]],
      [15.4, [["Les 6 disques ensemble : "], ["7,02", CO]], "on additionne leurs volumes"],
      [19, [["On coupe de plus en plus fin"]], ""],
      [21.8, [["Volume de la pièce : "], ["7,07", CV]], ["π fois l'intégrale de f², de 0 à 3", "π fois l'intégrale de f²"]]];
    c.pointer(function(type, z){ var p = V.pt(z), m = null; [["g", G.g], ["s", G.s]].forEach(function(h){ if (h[1] && Math.hypot(p.x - h[1][0], p.y - h[1][1]) < 28) m = h[0]; });
      if (type === "down") vise = null; if (orb.geste(type, p, m || p.y > G.yc || prise)) return; if (type === "move"){ c.cv.style.cursor = m ? "ew-resize" : p.y < G.yc ? "move" : "default"; return; }
      if (type === "down" && m){ stop(); prise = m; } if (type === "drag" && prise){ var x = prise === "g" ? G.ix(p.x) : G.ia(p); bo.set(D.clamp(Math.round(x * 10) / 10, 0.5, 4)); rendu(); } if (type === "up") prise = null; });
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, h = D.titre(t, TI), F = FN[on ? "a" : sel.value], B = on ? 3 : +bo.value, i, j;
      var N = on ? (t < 7.5 ? 40 : t < 19.2 ? 6 : Math.round(D.lerp(6, 40, D.ease(D.u(t, 19.2, 21.6))))) : +nn.value, dx = B / N, som = 0, Vx = F.V(B), f = function(x){ return Math.abs(F.f(x)); }; for (i = 0; i < N; i++) som += Math.PI * f((i + 0.5) * dx) * f((i + 0.5) * dx) * dx;
      var v2 = function(v){ return D.fx(v, 2); }, yc = G.yc = mob ? 446 : 452, lisse = on && t < 7.5, dit = !on || t >= 15.4 && (t < 19 || t >= 21.8), exact = !on || t >= 21.8;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], 0.35 + 0.65 * D.u(t, h[0], h[0] + 0.25)); else Q.head(ctx, W, [["Volume ≈ "], [v2(Vx), CV]], [F.n.replace("√{x}", "√x").replace("^{2}", "²") + ", de 0 à " + D.nz(B, 1) + " ; " + N + " disque" + (N > 1 ? "s" : "") + " : " + v2(som), N + " disque" + (N > 1 ? "s" : "") + " : " + v2(som)]);
      /* échelle : la pièce remplit le tour */
      var sc = Math.min(1.5 / Math.max(B, 2), 0.64 / Math.max(F.m(B), 0.3)); if (ec == null || on) ec = sc; var s = ec, A0 = -0.80, C0 = 0.74, EX = [[-1.3, -0.82, 0], [1.3, -0.82, 0], [1.3, 0.82, -0.3], [-1.3, 0.82, -0.3], [-1.2, 0, 1.42], [0.6, 0, 1.42]];
      var SS = Math.min((W - 8) / 3.72, (yc - 92) / 3.02), Y = Q.cadre(SS, W * 0.5 - SS * 0.06, 86 + SS * 1.80, dk, orb, EX, W, 86, yc - 6), al = Math.PI / 4 + orb.a, ep = 0.6154797 + orb.e, vu = [Math.sin(al) * Math.cos(ep), Math.cos(al) * Math.cos(ep), Math.sin(ep)];
      var gap = on ? 0.042 * D.ease(D.u(t, 7.7, 9)) * (1 - D.ease(D.u(t, 15.5, 16.6))) : 0, rot = T0 * 1.1, bois = dk ? ["#a87743", "#8f6236"] : ["#e2ad70", "#cf9455"], L0 = [-0.30, 0.42, 0.86];
      function P(x, r, th, g){ return [A0 + x * s + (g || 0), r * s * Math.cos(th), C0 + r * s * Math.sin(th)]; } function I(p){ return Y.I(p[0], p[1], p[2]); }
      function ton(col, th){ var l = Math.max(0, Math.cos(th) * L0[1] + Math.sin(th) * L0[2]); return D.shade(col, -0.36 + 0.56 * l); }
      var G1 = 36, TH = []; for (j = 0; j < G1; j++) TH.push((j + 0.5) / G1 * TAU);
      function flanc(x0, x1, r0, r1, g, col, o, dos, lim){ TH.forEach(function(th){ var d = Math.cos(th) * vu[1] + Math.sin(th) * vu[2], e = TAU / G1 / 2; if (lim != null && (th - 1.5708 + TAU) % TAU > lim) return; if (dos ? d > 0 : d <= 0) return; Y.poly(ctx, [P(x0, r0, th - e, g), P(x1, r1, th - e, g), P(x1, r1, th + e, g), P(x0, r0, th + e, g)], ton(col, th), o); }); }
      function face(x, r, g, col, o, marque){ var L1 = [], m; for (m = 0; m <= 44; m++) L1.push(I(P(x, r, m / 44 * TAU, g))); ctx.save(); if (o != null) ctx.globalAlpha *= o; ctx.beginPath(); L1.forEach(function(p, q){ ctx[q ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = D.shade(col, 0.16); ctx.fill(); ctx.strokeStyle = D.shade(col, -0.38); ctx.lineWidth = marque ? 1.6 : N > 20 ? 0.5 : 1; ctx.stroke();
        if (marque && r * s > 0.05){ ctx.strokeStyle = D.rgba("#6b4420", dk ? 0.5 : 0.34); [0.28, 0.5, 0.72, 0.88].forEach(function(z, q){ ctx.lineWidth = q % 2 ? 1.5 : 1; ctx.beginPath(); for (m = 0; m <= 36; m++){ var p = I(P(x, r * z * (1 + 0.025 * Math.sin(3 * m / 36 * TAU + q)), m / 36 * TAU + rot, g)); ctx[m ? "lineTo" : "moveTo"](p[0], p[1]); } ctx.stroke(); }); [0, 2.3, 4.1].forEach(function(z){ D.line(ctx, [I(P(x, r * 0.5, z + rot, g)), I(P(x, r * 0.94, z + rot, g))], D.rgba("#6b4420", 0.5), 1.4); }); } ctx.restore(); }
      var la = B * s + gap * (N - 1), op = !on ? 1 : t < 3.4 ? 1 : t < 7.5 ? 1 - D.u(t, 3.4, 3.9) : 1, hi = on && t >= 11 && t < 15.4 ? Math.min(D.u(t, 11, 11.4), 1 - D.u(t, 15.1, 15.4)) : 0;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "r" + Y.S.toFixed(2), function(x){ Y.socle(x, -1.3, 1.3, -0.82, 0.82, {sol:"beton", pas:0.325});
          /* banc du tour : deux glissières et une poupée avec son moteur */
          Y.poly(x, [[-1.2, -0.28, 0.003], [1.2, -0.28, 0.003], [1.2, 0.44, 0.003], [-1.2, 0.44, 0.003]], dk ? "#000814" : "#27415f", 0.14); [-0.20, 0.12].forEach(function(b){ Y.boite(x, -1.16, b, 0, 2.3, 0.10, 0.09, dk ? "#5b6f8c" : "#9fb0c4"); });
          Y.boite(x, -1.18, -0.27, 0.09, 0.27, 0.54, 0.95, dk ? "#33517a" : "#3f79b8"); Y.boite(x, -1.14, -0.21, 1.04, 0.19, 0.42, 0.05, dk ? "#44638f" : "#5c93cd"); for (var q = 0; q < 4; q++) Y.poly(x, [[-0.909, -0.17, 0.24 + q * 0.05], [-0.909, 0.17, 0.24 + q * 0.05], [-0.909, 0.17, 0.26 + q * 0.05], [-0.909, -0.17, 0.26 + q * 0.05]], dk ? "#1b3558" : "#2c5d96"); });
        /* ombre de la pièce, règle au sol */
        Y.poly(ctx, [[A0, -0.05, 0.095], [A0 + la, -0.62 * F.m(B) * s, 0.095], [A0 + la, 0.62 * F.m(B) * s + 0.1, 0.095], [A0, 0.05, 0.095]], dk ? "#000814" : "#27415f", 0.2);
        Y.tige(ctx, [A0, 0.66, 0.012], [A0 + 1.85, 0.66, 0.012], 0.016, dk ? "#9fb2cc" : "#3c4d63"); for (i = 0; i <= 4; i++){ var ax = A0 + i * s; if (ax > 1.08) break; Y.tige(ctx, [ax, 0.60, 0.012], [ax, 0.72, 0.012], 0.02, dk ? "#9fb2cc" : "#3c4d63"); }
        /* broche */
        function disqueAcier(a, r, e, col){ var m, L1 = []; for (j = 0; j < 24; j++){ var th = (j + 0.5) / 24 * TAU, d = Math.cos(th) * vu[1] + Math.sin(th) * vu[2], w = TAU / 48; if (d > 0) Y.poly(ctx, [[a, r * Math.cos(th - w), C0 + r * Math.sin(th - w)], [a + e, r * Math.cos(th - w), C0 + r * Math.sin(th - w)], [a + e, r * Math.cos(th + w), C0 + r * Math.sin(th + w)], [a, r * Math.cos(th + w), C0 + r * Math.sin(th + w)]], ton(col, th)); } for (m = 0; m < 30; m++) L1.push([a + e, r * Math.cos(m / 30 * TAU), C0 + r * Math.sin(m / 30 * TAU)]); Y.poly(ctx, L1, D.shade(col, 0.2)); }
        disqueAcier(-0.91, 0.17, 0.05, dk ? "#6d83a3" : "#8fa3ba"); disqueAcier(-0.86, 0.09, 0.05, dk ? "#8297b5" : "#b4c2d2");
        var ac = dk ? "#9fb2cc" : "#7d8fa6"; Y.tige(ctx, [-0.81, 0, C0], [A0 + la, 0, C0], 0.045, ac);
        /* la pièce */
        if (on && t >= 3.4 && t < 7.5){ var fi = TAU * D.ease(D.u(t, 3.9, 6.7)), M1 = 14, K = [], ph = 1.5708 + fi; for (i = 0; i < M1; i++) K.push([B * i / M1, B * (i + 1) / M1]);
          if (op < 1){ K.forEach(function(z){ flanc(z[0], z[1], f(z[0]), f(z[1]), 0, bois[0], 0.30, true, fi); }); var PL = [P(0, 0, 0)]; for (i = 0; i <= 24; i++) PL.push(P(B * i / 24, f(B * i / 24), ph)); PL.push(P(B, 0, 0)); Y.poly(ctx, PL, "#5b9be0", 0.62); K.forEach(function(z){ flanc(z[0], z[1], f(z[0]), f(z[1]), 0, bois[0], 0.42, false, fi); });
            var C1 = []; for (i = 0; i <= 24; i++) C1.push(I(P(B * i / 24, f(B * i / 24), ph))); D.line(ctx, C1, dk ? "#7db2ff" : CF, 4.5); var ar = []; for (i = 0; i <= 40; i++) ar.push(I(P(B, f(B), 1.5708 + fi * i / 40))); D.line(ctx, ar, dk ? "#7db2ff" : CF, 2, [5, 4]); } }
        if (op > 0.01){ ctx.save(); ctx.globalAlpha *= op; for (i = 0; i < N; i++){ var r = f((i + 0.5) * dx), g = gap * i, der = i === N - 1, col = bois[N > 20 ? 0 : i % 2], ob = hi && !der ? 1 - 0.72 * hi : 1, cc = hi && der ? D.mix(bois[i % 2], "#ef8a3c", hi) : col; ctx.save(); ctx.globalAlpha *= ob; flanc(i * dx, (i + 1) * dx, r, r, g, cc); face((i + 1) * dx, r, g, cc, null, der); ctx.restore(); if (gap > 0.01 && !der) Y.tige(ctx, [A0 + (i + 1) * dx * s + g, 0, C0], [A0 + (i + 1) * dx * s + g + gap, 0, C0], 0.045, ac); }
          /* la courbe, portée par la pièce */
          if (gap < 0.01){ var cur = [], th = rot, d = Math.cos(th) * vu[1] + Math.sin(th) * vu[2]; if (d > 0){ for (i = 0; i <= 40; i++) cur.push(I(P(B * i / 40, f(B * i / 40), th))); D.line(ctx, cur, dk ? "#7db2ff" : CF, 3.6); } } ctx.restore(); }
        /* bout de l'axe des x */
        Y.fleche(ctx, [A0 + la, 0, C0], [Math.max(1.22, A0 + la + 0.3), 0, C0], 3.4, dk ? "#cfe0f6" : "#3c4d63");
        if (hi){ var rr = f(B - dx / 2), q0 = I(P(B, 0, 0, gap * (N - 1))), q1 = I(P(B, rr, 2.2, gap * (N - 1))); ctx.save(); ctx.globalAlpha *= hi; D.line(ctx, [q0, q1], "#ffffff", 6); D.line(ctx, [q0, q1], dk ? "#ffb27a" : "#a8480a", 3.4); D.disc(ctx, q0[0], q0[1], 4, dk ? "#ffb27a" : "#a8480a"); ctx.restore(); G.r = [(q0[0] + q1[0]) / 2, (q0[1] + q1[1]) / 2]; } });
      var xe = I([Math.max(1.22, A0 + la + 0.3), 0, C0]); D.T(ctx, "x", Math.min(W - 16, xe[0] + 9), xe[1] + 12, {s:17, w:800, c:"#10305c"}); for (i = 0; i <= 4; i++){ var bx = A0 + i * s; if (bx > 1.08) break; var lb = I([bx, 0.79, 0.01]); D.T(ctx, String(i), lb[0] - 3, lb[1] + 5, {s:13, w:800, c:"#3c4d63"}); }
      if (hi > 0.5){ Q.tag(ctx, W - 74, 128, [["rayon r = 1,375", CO], ["épaisseur 0,5", "#10305c"]], G.r[0], G.r[1], W); }
      G.s = null; if (!on){ var e0 = I(P(B, f(B), 1.5708)); G.s = e0; D.raw(ctx, function(){ D.disc(ctx, e0[0], e0[1], 9.5, "#ffffff"); ctx.strokeStyle = CF; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(e0[0], e0[1], 8, 0, TAU); ctx.stroke(); }); if (!prise) D.appel(ctx, e0[0], e0[1], 10, CF, T0); var o0 = I([A0, 0, C0]), o1 = I([A0 + s, 0, C0]), ux = o1[0] - o0[0], uy = o1[1] - o0[1]; G.ia = function(p){ return B + ((p.x - e0[0]) * ux + (p.y - e0[1]) * uy) / (ux * ux + uy * uy); }; }
      if (!SFA.studio) orb.conseil(ctx, 90, yc - 15, T0);
      /* carte : la courbe et ses rectangles, la formule, les deux volumes */
      var x0 = 14, w0 = W - 28, hc = H - yc - 14, ga = {L:x0 + 30, R:x0 + w0 * (mob ? 0.46 : 0.50), T:yc + 26, B:H - 40}; Q.carte(ctx, x0, yc, w0, hc); var a = D.plot(ctx, {L:ga.L, R:ga.R, T:ga.T, B:ga.B, x0:0, x1:4.2, y0:F.y0, y1:F.ym, xt:[0, 1, 2, 3, 4].map(function(z){ return [z, String(z)]; }), yt:(F.ym > 3 ? [2, 4] : F.ym > 2 ? [1, 2] : [0, 1]).map(function(z){ return [z, String(z)]; })}); G.ix = a.ix;
      D.T(ctx, "rayon f(x)", ga.L + 6, yc + 15, {s:14, w:800, c:CF, a:"left"}); if (F.y0 < 0) D.line(ctx, [[ga.L, a.Y(0)], [ga.R, a.Y(0)]], D.MUT, 1.2);
      if (!lisse) for (i = 0; i < N; i++){ var xa = a.X(i * dx), xb = a.X((i + 1) * dx), ym = a.Y(F.f((i + 0.5) * dx)); D.raw(ctx, function(){ ctx.fillStyle = hi && i === N - 1 ? "#ef8a3c" : D.rgba(bois[0], dk ? 0.75 : 0.62); ctx.fillRect(xa, Math.min(ym, a.Y(0)), xb - xa, Math.abs(a.Y(0) - ym)); }); if (N <= 20) D.line(ctx, [[xa, a.Y(0)], [xa, ym], [xb, ym], [xb, a.Y(0)]], "#9a6a35", 1); }
      var cg = []; for (i = 0; i <= 60; i++) cg.push([a.X(B * i / 60), a.Y(F.f(B * i / 60))]); D.line(ctx, cg, CF, 3.2); D.line(ctx, [[a.X(B), a.Y(0)], [a.X(B), a.Y(F.f(B))]], CF, 1.5, [4, 3]); G.g = null; if (on) D.disc(ctx, a.X(B), a.Y(F.f(B)), 4.5, CF); else { G.g = [a.X(B), a.Y(F.f(B))]; D.dot(ctx, G.g[0], G.g[1], CF, 7.5); }
      var xt = ga.R + (mob ? 12 : 26), xr = x0 + w0 - 12, mm = xr - xt; D.M.eq(ctx, [["*V* = π ", "EN"], {g:"∫", b:"0", h:D.nz(B, 1)}, ["*f*(*x*)^{2} d*x*", "EN"]], xt, yc + 44, {s:mob ? 20 : 25, a:"left", mx:mm});
      var la1 = N + (N > 1 ? " disques" : " disque"), y1 = yc + hc - 56, y2 = yc + hc - 26; D.T(ctx, lisse ? "disques" : la1, xt, y1, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, dit ? v2(som) : "?", xr, y1, {s:mob ? 18 : 21, w:900, c:CO, a:"right"}); D.T(ctx, mob ? "intégrale" : "par l'intégrale", xt, y2, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, exact ? v2(Vx) : "?", xr, y2, {s:mob ? 18 : 21, w:900, c:CV, a:"right"}); D.line(ctx, [[xt, (y1 + y2) / 2], [xr, (y1 + y2) / 2]], "#dfe5ec", 1);
      V.end();
      ro.set(0, dit ? "≈ " + D.fx(som, 3) : "?"); ro.set(1, exact ? "≈ " + D.fx(Vx, 3) : "?"); ro.set(2, exact ? (Math.abs(som - Vx) < 5e-4 ? "≈ 0" : "≈ " + D.fx(som - Vx, 3)) : "?"); ro.set(3, D.sg(f(B), 3).trim() === "=" ? D.nz(f(B), 3) : "≈ " + D.fx(f(B), 3));
      nt(on ? (t < 7.5 ? "Chaque point de la courbe décrit un cercle autour de l'axe des x : son rayon est f(x)." : t < 15.4 ? "Chaque disque a pour rayon f au milieu de la tranche et pour épaisseur 3/6 = 0,5. Volume d'un disque : π × rayon² × épaisseur." : t < 21.8 ? "La somme des disques est une somme de Riemann. Avec des disques plus fins, elle se rapproche du volume exact." : "V = π∫₀³ (x/2)² dx = π × 27/12 ≈ 7,069 unités de volume. Avec 40 disques, l'écart est d'environ 0,001.") : "Disques de rayon f au milieu de chaque tranche, d'épaisseur " + D.nz(B, 1) + "/" + N + D.sg(dx, 3) + D.nz(dx, 3) + ". " + (F === FN.c && B > 3.14 ? "Au-delà de π, sin x est négatif : le rayon est sa valeur absolue, et f(x)² reste positif." : N < 40 ? "Augmente n : la somme se rapproche du volume exact." : "Avec 40 disques, la somme est déjà très proche du volume exact.")); }
    k.draw(rendu);
    k.loop(function(){ var dt = tick(); T0 += dt; if (!orb.pas(dt) && vise && !orb.tient){ var q = Math.min(1, dt * 5); orb.a += (vise[0] - orb.a) * q; orb.e += (vise[1] - orb.e) * q; }
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; var n0 = demo.t < 19.2 ? 6 : demo.t < 21.6 ? Math.round(D.lerp(6, 40, D.ease(D.u(demo.t, 19.2, 21.6)))) : 40; if (+nn.value !== n0) nn.set(n0); }
      else { var F = FN[sel.value], B = +bo.value, sc = Math.min(1.5 / Math.max(B, 2), 0.64 / Math.max(F.m(B), 0.3)); ec = ec == null ? sc : ec + (sc - ec) * Math.min(1, dt * 7); }
      rendu(); }).play();
  }
});
})();
/* </v8 m6-c04-revolution> */
