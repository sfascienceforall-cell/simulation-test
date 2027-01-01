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
/* Chapitre 5 : droites et plans dans l'espace (caméra à perspective commune : M6.cam3) */
function inCube(X){ return Math.abs(X[0])<=5+1e-9&&Math.abs(X[1])<=5+1e-9&&Math.abs(X[2])<=5+1e-9; }
var PL=[[[1,1,1],3,"x + y + z = 3"],[[2,-1,1],2,"2x − y + z = 2"],[[1,2,-1],2,"x + 2y − z = 2"]];

/* <v8 m6-c05-plan-normal> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : un plateau de verre monté sur un axe ; les coefficients de l'équation descendent dans le vecteur normal, une équerre fait le tour et balaie tout le plan */
var M = D.M, H = 620, CN = "#1a5fa8", CD = "#c8640c", RA = 2.25, TAU = 6.283185;
function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function add(a, b, k){ return [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]]; } function mul(a, k){ return [a[0] * k, a[1] * k, a[2] * k]; } function nor(a){ return Math.sqrt(dot(a, a)); } function cro(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function rd(v, n){ var z = Math.round(v * n) / n; return z === 0 ? 0 : z; } function n1(v){ return D.nz(rd(v, 10), 1); } function n2(v){ return D.nz(rd(v, 100), 2); }
SFA.sim({
  id:"m6-c05-plan-normal", ch:"c05", tag:"Classique · 3D",
  titre:"Un plan, son équation et son vecteur normal",
  resume:"Dans ax + by + cz = d, les nombres a, b, c donnent la flèche perpendiculaire au plan ; d le fait glisser sans le tourner.",
  but:"Change a, b, c ou tire le bout de la flèche bleue : le plan tourne et reste perpendiculaire à la flèche. Change d ou tire l'anneau orange : le plan glisse le long de la flèche. Glisse ailleurs pour tourner la figure.",
  aRetenir:"Le plan d'équation ax + by + cz = d (on écrit aussi ax + by + cz − d = 0) a pour vecteur normal n\u20D7(a ; b ; c) : n\u20D7 est orthogonal à tous les vecteurs du plan. Changer d translate le plan sans le tourner. La distance de l'origine au plan vaut |d| / ‖n\u20D7‖ : c'est OH, où H est le projeté orthogonal de O sur le plan.",
  piege:"Le vecteur normal n'est pas un vecteur directeur du plan, c'est le contraire : il lui est orthogonal. Et ax + by = c, sans z, est un plan (parallèle à l'axe z) et non une droite dans l'espace.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = null, drag = null, cle = "", az1 = null, AZ = -1.40, EL = 0.50, az = AZ, el = EL, et = {n:[1, 2, 1], d:3}, ps = 0;
    var sn = ["a", "b", "c"].map(function(q, i){ return k.slider(q, -3, 3, 1, [1, 2, 1][i], "", stop); }), sd = k.slider("d", -6, 6, 1, 3, "", stop), sp = k.toggle("Montrer la sphère de centre O tangente au plan", false, stop);
    var demo = D.demo(k, function(){ az = AZ; el = EL; sp.set(false); drive(0); }), ro = k.readouts(["Équation", "Vecteur normal", "Distance de O au plan", "H, projeté orthogonal de O"]), nt = D.note(k);
    function stop(){ if (demo.on){ sn.forEach(function(s, i){ s.set(Math.round(et.n[i])); }); sd.set(Math.round(et.d)); } demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ et = {n:[1, va(t, [[17, 2], [18.6, -1], [20.2, -1], [21.6, 2]]), va(t, [[17, 1], [18.6, 2], [20.2, 2], [21.6, 1]])], d:va(t, [[12.4, 3], [14, 0], [15.2, 0], [16.6, 3]])}; ps = t < 7.8 ? t * 0.55 : t < 12.1 ? 7.8 * 0.55 + TAU * D.ease(D.u(t, 7.9, 11.6)) : 7.8 * 0.55 + TAU + 3.8 * D.ease(D.u(t, 12.1, 16.4)) + 0.4 * Math.sin(Math.max(0, t - 16.4)); sn.forEach(function(s, i){ var q = Math.round(et.n[i]); if (+s.value !== q) s.set(q); }); var q = Math.round(et.d); if (+sd.value !== q) sd.set(q); }
    var TI = [[0, [["Quelle flèche est à 90° du plan ?"]], ""],
      [3.5, [["On la lit : "], ["(1 ; 2 ; 1)", CN]], ["les nombres devant x, y et z, dans l'ordre"]],
      [7.8, [["Elle fait 90° avec "], ["tout le plan", "#8a6410"]], ["l'équerre fait le tour : l'angle reste droit"]],
      [12.2, [["On change "], ["3", CD], [" : le plan glisse"]], ["avec 0, il passe par O ; la flèche ne change pas", "avec 0, il passe par l'origine O"]],
      [16.8, [["La "], ["flèche", CN], [" fait tourner le plan"]], ["l'équation change avec elle"]],
      [21.8, [["La flèche à 90° : "], ["(1 ; 2 ; 1)", CN]], ["ce sont les coefficients de x, y et z dans l'équation", "les coefficients de x, y et z"]]];
    c.pointer(function(type, z){ var p = V.pt(z), m = null, bd = 30; if (!G) return; [["n", G.hn], ["d", G.hd]].forEach(function(h){ if (!h[1]) return; var d = Math.hypot(p.x - h[1][0], p.y - h[1][1]); if (d < bd){ bd = d; m = h[0]; } }); var zo = p.y > 172;
      if (type === "move"){ c.cv.style.cursor = m || zo ? "grab" : "default"; return; }
      if (type === "down"){ if (m){ stop(); drag = {k:m, g:G, x:p.x, y:p.y, d:+sd.value}; } else if (zo) { drag = {k:"v", x:p.x, y:p.y, a:az, e:el}; az1 = null; } }
      if (type === "drag" && drag){ if (drag.k === "v"){ az = drag.a + (p.x - drag.x) * 0.009; el = D.clamp(drag.e + (p.y - drag.y) * 0.007, -0.2, 1.35); } else if (drag.k === "n"){ var g = drag.g, q = g.sol(p.x, p.y, g.T[2]), r = g.nn / g.lg, a = D.clamp(Math.round((q[0] - g.H[0]) * r), -3, 3), b = D.clamp(Math.round((q[1] - g.H[1]) * r), -3, 3); if (a || b || +sn[2].value){ sn[0].set(a); sn[1].set(b); } } else { var w = drag.g.dn, l = w[0] * w[0] + w[1] * w[1]; if (l > 20) sd.set(D.clamp(Math.round(drag.d + ((p.x - drag.x) * w[0] + (p.y - drag.y) * w[1]) / l * drag.g.nn * drag.g.nn), -6, 6)); } rendu(); }
      if (type === "up") drag = null; });
    function eqt(n, d){ var s = "", N = ["x", "y", "z"]; n.forEach(function(v, i){ if (!v) return; var a = Math.abs(v); s += (v < 0 ? (s ? " − " : "−") : s ? " + " : "") + (a === 1 ? "" : a) + N[i]; }); return (s || "0") + " = " + n2(d); }
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, h = D.titre(t, TI), i, j, nb = sn.map(function(s){ return +s.value; }), db = +sd.value, nul = !on && !nb[0] && !nb[1] && !nb[2], n = et.n, d = et.d, nn = nor(n) || 1, nh = mul(n, 1 / nn), HH = mul(n, d / (nn * nn)), lit = !on || t >= 3.5;
      var nbn = nor(nb) || 1, dist = Math.abs(db) / nbn, Hb = mul(nb, db / (nbn * nbn));
      if (on) D.head(ctx, W, h[1], h[2], null, 0.3 + 0.7 * D.u(t, h[0], h[0] + 0.25)); else if (nul) D.head(ctx, W, [["a = b = c = 0 : pas de plan"]], "choisis au moins un nombre non nul devant x, y ou z"); else D.head(ctx, W, [["Vecteur normal "], ["(" + nb.join(" ; ").replace(/-/g, "−") + ")", CN]], ["distance de O au plan : " + n2(Math.abs(db)) + "/√{" + dot(nb, nb) + "}" + D.sg(dist, 2) + n2(dist), "distance de O :" + D.sg(dist, 2) + n2(dist)]);
      /* ---- équation : trois coefficients bleus qui descendent dans le vecteur ---- */
      var s0 = mob ? 29 : 34, y0 = 112, LT = [], w = 0, VX = ["*x*", "*y*", "*z*"], pr = on ? n1 : n2; n.forEach(function(q, k2){ var v = on ? q : nb[k2], r = rd(v, 10); LT.push([k2 ? (r < 0 ? " − " : " + ") : r < 0 ? "−" : "", "EN"], [pr(Math.abs(v)), "BL", k2], [VX[k2], "EN"]); }); LT.push([" = ", "EN"], [pr(on ? d : db), "OR"]); LT.forEach(function(q){ q.w = M.w(ctx, q[0], s0); w += q.w; });
      var x = (W - w) / 2, pe = []; LT.forEach(function(q){ if (q[2] != null) pe[q[2]] = x; M.T(ctx, q[0], x, y0, {s:s0, c:q[1]}); x += q.w; });
      var s1 = mob ? 24 : 27, y1 = 154, fo = on ? D.u(t, 3.5, 3.9) : 1, fl = on ? D.ease(D.u(t, 3.6, 4.7)) : 1, VN = n.map(function(v, k2){ return pr(on ? v : nb[k2]); }), wn = M.w(ctx, "*n*", s1), w1 = wn + M.w(ctx, " ( " + VN.join(" ; ") + " )", s1), xa = (W - w1) / 2;
      if (fo > 0 && !nul){ ctx.save(); ctx.globalAlpha *= fo; M.nomvec(ctx, "n", null, xa, y1, s1, "BL", "left"); var xb = xa + wn; xb += M.T(ctx, " ( ", xb, y1, {s:s1}); VN.forEach(function(z, k2){ var f = D.clamp(fl * 1.5 - k2 * 0.25, 0, 1); M.T(ctx, z, D.lerp(pe[k2], xb, f), D.lerp(y0, y1, f), {s:D.lerp(s0, s1, f), c:"BL"}); xb += M.w(ctx, z, s1); if (k2 < 2) xb += M.T(ctx, " ; ", xb, y1, {s:s1}); }); M.T(ctx, " )", xb, y1, {s:s1}); ctx.restore(); }
      if (nul){ V.end(); G = null; for (i = 0; i < 4; i++) ro.set(i, "—"); nt(db ? "a = b = c = 0 : l'équation 0 = " + n2(db) + " n'a aucune solution, ce n'est pas un plan." : "a = b = c = 0 et d = 0 : tout point convient, ce n'est pas un plan.", "warn"); return; }
      /* ---- vue ---- */
      var aa = az + (on ? 0.12 * Math.sin(t * TAU / TF) : 0), ca = Math.cos(aa), sa = Math.sin(aa), ce = Math.cos(el), sf = Math.sin(el), e = [-sa * ce, -ca * ce, sf], R0 = function(q){ return [q[0] * ca - q[1] * sa, q[2] * ce + (q[0] * sa + q[1] * ca) * sf]; };
      function base(m){ var mm = nor(m) || 1, z = mul(m, 1 / mm), a = Math.hypot(z[0], z[1]) > 0.02 ? cro([0, 0, 1], z) : [1, 0, 0]; a = mul(a, 1 / nor(a)); return [a, cro(z, a), z]; }
      var LGB = D.clamp(nn, 1.5, 2.15), bx = [0, 0, 0, 0]; function vu(q){ var z = R0(q); bx = [Math.min(bx[0], z[0]), Math.min(bx[1], z[1]), Math.max(bx[2], z[0]), Math.max(bx[3], z[1])]; }
      function cadre(L){ bx = [0, 0, 0, 0]; L.forEach(function(q){ var B = base(q[0]), m = nor(q[0]), h0 = mul(q[0], q[1] / (m * m)); for (var a = 0; a < 16; a++) vu(add(add(h0, B[0], RA * Math.cos(a / 16 * TAU)), B[1], RA * Math.sin(a / 16 * TAU))); vu(add(h0, B[2], D.clamp(m, 1.5, 2.15) + 0.2)); }); [[1.9, 0, 0], [0, 2.1, 0], [0, 0, 2.3]].forEach(vu); return bx; }
      if (on){ var bA = cadre([[[1, 2, 1], 3], [[1, 2, 1], 0]]), bB = cadre([[[1, -1, 2], 3]]), mx = D.ease(D.u(t, 17, 18.6)) * (1 - D.ease(D.u(t, 20.2, 21.6))); bx = bA.map(function(v, q){ return D.lerp(v, bB[q], mx); }); } else { cadre([[n, d]]); if (sp.value){ var rs = Math.abs(d) / nn + 0.1; bx = [Math.min(bx[0], -rs), Math.min(bx[1], -rs), Math.max(bx[2], rs), Math.max(bx[3], rs)]; } }
      var yh = 182, yb = H - 20, U = Math.min((W - 76) / (bx[2] - bx[0]), (yb - yh) / (bx[3] - bx[1]), 92), ox = W / 2 - U * (bx[0] + bx[2]) / 2, oy = (yh + yb) / 2 + U * (bx[1] + bx[3]) / 2; function p(q){ var z = R0(q); return [ox + z[0] * U, oy - z[1] * U]; }
      var B = base(n), e1 = B[0], e2 = B[1], dv = dot(nh, e), dev = dv >= 0 ? 1 : -1, T = add(HH, nh, LGB), pH = p(HH), pT = p(T), pO = p([0, 0, 0]); function C(a, r, z){ return p(add(add(add(HH, e1, r * Math.cos(a)), e2, r * Math.sin(a)), nh, z || 0)); }
      var ar = [], av = []; function seg(a, b, fn){ var u = (dot(nh, a) - d / nn) * dev, v = (dot(nh, b) - d / nn) * dev; if (u * v < -1e-9){ var m = add(a, add(b, a, -1), u / (u - v)); (u < 0 ? ar : av).push(function(){ fn(a, m, 0); }); (v < 0 ? ar : av).push(function(){ fn(m, b, 1); }); } else (u + v < -1e-6 ? ar : av).push(function(){ fn(a, b, 1); }); }
      /* axes */
      var ca0 = dk ? "#9fb2cc" : "#4a5a70"; [[[1.9, 0, 0], "x"], [[0, 2.1, 0], "y"], [[0, 0, 2.3], "z"]].forEach(function(q){ seg([0, 0, 0], q[0], function(a, b, f){ var A = p(a), Z = p(b); if (f && Math.hypot(Z[0] - A[0], Z[1] - A[1]) > 9) D.arrow(ctx, A[0], A[1], Z[0], Z[1], ca0, 1.8, 10); else D.line(ctx, [A, Z], ca0, 1.8); }); });
      /* distance de O au plan, sphère */
      if (Math.abs(d) > 0.02) seg([0, 0, 0], HH, function(a, b){ D.line(ctx, [p(a), p(b)], dk ? "#ffa25c" : CD, 3, [6, 4]); }); ar.push(function(){ D.disc(ctx, pO[0], pO[1], 5, dk ? "#dfe8f5" : "#22324a"); });
      var oS = !on && sp.value && Math.abs(d) > 0.02, RS = Math.abs(d) / nn * U;
      function sphere(){ var g = ctx.createRadialGradient(pO[0] - RS * 0.35, pO[1] - RS * 0.4, RS * 0.05, pO[0], pO[1], RS); g.addColorStop(0, dk ? "rgba(160,225,235,.55)" : "rgba(225,247,250,.85)"); g.addColorStop(1, dk ? "rgba(30,120,140,.50)" : "rgba(70,165,185,.50)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(pO[0], pO[1], RS, 0, TAU); ctx.fill(); ctx.strokeStyle = dk ? "#7fd0de" : "#1f8296"; ctx.lineWidth = 1.5; ctx.stroke(); }
      /* équerre : angle droit en H, un côté sur l'axe, l'autre dans le plan */
      var we = add(mul(e1, Math.cos(ps)), e2, Math.sin(ps)), LE = Math.min(1.9, RA - 0.2), HE = Math.min(1.45, LGB - 0.35), oE = on ? (t < 3.6 ? 0 : D.u(t, 7.8, 8.1)) : 1, d0 = 0.07; function Eq(a, b){ var q = add(add(HH, we, d0 + a), nh, 0.03 + b); return p(q); }
      function equerre(){ if (oE <= 0) return; ctx.save(); ctx.globalAlpha *= oE; var A = Eq(0, 0), Bq = Eq(LE, 0), Cq = Eq(0, HE), a = Eq(0.26, 0.26), b = Eq(LE * 0.60, 0.26), g = Eq(0.26, HE * 0.52); ctx.beginPath(); [[A, Bq, Cq], [a, g, b]].forEach(function(P){ P.forEach(function(z, m){ ctx[m ? "lineTo" : "moveTo"](z[0], z[1]); }); ctx.closePath(); }); ctx.fillStyle = dk ? "rgba(255,205,90,.55)" : "rgba(246,190,60,.62)"; ctx.fill("evenodd"); ctx.strokeStyle = dk ? "#ffd978" : "#a87a12"; ctx.lineWidth = 1.5; ctx.lineJoin = "round"; ctx.stroke(); for (var m = 1; m < 10; m++){ var l = LE * m / 10; D.line(ctx, [Eq(l, 0), Eq(l, m % 5 ? 0.07 : 0.13)], dk ? "#ffe6a8" : "#7a5808", 1); } D.line(ctx, [Eq(0.17, 0), Eq(0.17, 0.17), Eq(0, 0.17)], dk ? "#ffe6a8" : "#7a5808", 1.8); ctx.restore(); }
      /* axe métallique terminé en flèche : le vecteur normal */
      function tige(){ var a = Math.atan2(pT[1] - pH[1], pT[0] - pH[0]), l = Math.hypot(pT[0] - pH[0], pT[1] - pH[1]), cx = Math.cos(a), sx = Math.sin(a), hd = Math.min(22, l * 0.5), q = [pT[0] - cx * hd * 0.8, pT[1] - sx * hd * 0.8]; if (l < 3) return; ctx.save(); ctx.lineCap = "butt"; [[9, dk ? "#1e4f8c" : "#12457e", 0], [6, dk ? "#4f8fdc" : "#2f74c2", -0.8], [2, "rgba(255,255,255,.75)", -2.2]].forEach(function(z){ ctx.strokeStyle = z[1]; ctx.lineWidth = z[0]; ctx.beginPath(); ctx.moveTo(pH[0] + sx * z[2] * -1, pH[1] + cx * z[2]); ctx.lineTo(q[0] - sx * z[2], q[1] + cx * z[2]); ctx.stroke(); }); ctx.fillStyle = D.lin(ctx, pT[0] + sx * 10, pT[1] - cx * 10, pT[0] - sx * 10, pT[1] + cx * 10, [[0, dk ? "#8fbcf2" : "#5b9be0"], [1, dk ? "#1e4f8c" : "#0f3d70"]]); ctx.beginPath(); ctx.moveTo(pT[0], pT[1]); ctx.lineTo(pT[0] - cx * hd + sx * 10, pT[1] - sx * hd - cx * 10); ctx.lineTo(pT[0] - cx * hd - sx * 10, pT[1] - sx * hd + cx * 10); ctx.closePath(); ctx.fill(); ctx.restore(); }
      function moyeu(){ var P = [], m; for (m = 0; m < 24; m++) P.push(C(m / 24 * TAU, 0.17, 0.02)); ctx.fillStyle = dk ? "#8fa6c4" : "#8296b0"; ctx.beginPath(); P.forEach(function(z, a){ ctx[a ? "lineTo" : "moveTo"](z[0], z[1]); }); ctx.closePath(); ctx.fill(); }
      function plateau(){ var P = [], Pb = [], m, N = 72, ep = -0.11 * dev; for (m = 0; m < N; m++){ P.push(C(m / N * TAU, RA)); Pb.push(C(m / N * TAU, RA, ep)); } function ch(L){ ctx.beginPath(); L.forEach(function(z, a){ ctx[a ? "lineTo" : "moveTo"](z[0], z[1]); }); ctx.closePath(); }
        ctx.save(); if (!dk){ ctx.shadowColor = "rgba(20,40,70,.28)"; ctx.shadowBlur = 20; ctx.shadowOffsetX = 5; ctx.shadowOffsetY = 12; } ch(Pb); ctx.fillStyle = dk ? "#2a5588" : "#6fa3d8"; ctx.globalAlpha *= dk ? 0.3 : 0.4; ctx.fill(); ctx.restore(); for (m = 0; m < N; m++){ var o = (m + 1) % N; ch([P[m], P[o], Pb[o], Pb[m]]); ctx.fillStyle = dk ? "#3a6aa3" : "#5b92cc"; ctx.fill(); }
        var g1 = C(Math.PI / 2, RA), g2 = C(-Math.PI / 2, RA); ch(P); ctx.fillStyle = D.lin(ctx, g1[0], g1[1], g2[0], g2[1], dk ? [[0, "#4c7fbd"], [1, "#27507f"]] : [[0, "#eaf4fd"], [1, "#b5d3f0"]]); ctx.save(); ctx.globalAlpha *= 0.80; ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#a9cbf7" : "#3c78b8"; ctx.lineWidth = 1.8; ctx.stroke();
        if (on && t > 7.8 && t < 12.3){ var a0 = 7.8 * 0.55, a1 = Math.min(ps, a0 + TAU), sc = [C(0, 0)]; for (m = 0; m <= 60; m++) sc.push(C(D.lerp(a0, a1, m / 60), LE + d0)); ch(sc); ctx.fillStyle = dk ? "rgba(255,205,90,.34)" : "rgba(246,190,60,.40)"; ctx.save(); ctx.globalAlpha *= 1 - D.u(t, 11.8, 12.3); ctx.fill(); ctx.restore(); }
        [0.75, 1.5].forEach(function(r){ var L = []; for (m = 0; m <= 48; m++) L.push(C(m / 48 * TAU, r)); D.line(ctx, L, dk ? "rgba(190,215,245,.35)" : "rgba(60,110,165,.25)", 1); }); for (m = 0; m < 72; m++) D.line(ctx, [C(m / 72 * TAU, RA - 0.04), C(m / 72 * TAU, RA - (m % 9 ? 0.11 : 0.22))], dk ? "rgba(210,228,250,.6)" : "rgba(40,90,145,.55)", m % 9 ? 0.9 : 1.6); }
      D.raw(ctx, function(){ var oT = on ? D.ease(D.u(t, 3.6, 4.6)) : 1, dehors = function(){ moyeu(); if (dot(we, e) < 0) equerre(); if (oT > 0){ ctx.save(); ctx.globalAlpha *= oT; tige(); ctx.restore(); } if (dot(we, e) >= 0) equerre(); };
        if (dev < 0) dehors(); var cs = -d * dev > 0; if (oS && cs) { ar.forEach(function(f){ f(); }); sphere(); } else ar.forEach(function(f){ f(); }); plateau(); if (oS && !cs) sphere(); av.forEach(function(f){ f(); }); if (dev > 0) dehors(); });
      /* lettres ; pâles quand le plateau les cache */
      function cache(q){ if (Math.abs(dv) < 1e-4) return false; var l = (d / nn - dot(nh, q)) / dv; return l > 1e-4 && nor(add(add(q, e, l), HH, -1)) < RA; } function let2(q, s, x, y, z){ ctx.save(); if (cache(q)) ctx.globalAlpha *= 0.4; M.T(ctx, s, x, y, {s:z, a:"center"}); ctx.restore(); }
      [[[1.9, 0, 0], "*x*"], [[0, 2.1, 0], "*y*"], [[0, 0, 2.3], "*z*"]].forEach(function(q){ var z = p(q[0]), l = Math.hypot(z[0] - pO[0], z[1] - pO[1]); if (l > 14) let2(q[0], q[1], z[0] + (z[0] - pO[0]) / l * 13, z[1] + (z[1] - pO[1]) / l * 13, 20); }); let2([0, 0, 0], "*O*", pO[0] - 14, pO[1] + 13, 19);
      if (!on || t > 4.2){ var l = Math.hypot(pT[0] - pH[0], pT[1] - pH[1]) || 1, nx = (pT[1] - pH[1]) / l, ny = -(pT[0] - pH[0]) / l; if (ny > 0){ nx = -nx; ny = -ny; } M.nomvec(ctx, "n", null, D.clamp(pT[0] + nx * 24, 24, W - 24), D.clamp(pT[1] + ny * 22 + 3, 192, H - 24), 27, "BL", "center"); }
      if (oS && RS > 16) M.T(ctx, "*H*", pH[0] + 15, pH[1] + 17, {s:19, c:"OR", a:"center"});
      G = null; if (!on){ D.dot(ctx, pT[0], pT[1], CN, 8); D.dot(ctx, pH[0], pH[1], CD, 8); if (!drag){ D.appel(ctx, pT[0], pT[1], 9, CN, T0); D.appel(ctx, pH[0], pH[1], 9, CD, T0 + 0.6); } var pu = p(add(HH, n, 1)); G = {hn:pT, hd:pH, T:T, H:HH, nn:nn, lg:LGB, dn:[pu[0] - pH[0], pu[1] - pH[1]], sol:function(X, Y, z){ var a = (X - ox) / U, b = ((oy - Y) / U - z * ce) / (Math.abs(sf) < 0.15 ? 0.15 : sf); return [a * ca + b * sa, -a * sa + b * ca]; }}; } else G = {};
      V.end();
      /* cases et note */
      var z0 = nb.filter(function(v){ return !v; }).length, NA = ["x", "y", "z"]; ro.set(0, eqt(nb, db)); ro.set(1, lit ? "(" + nb.join(" ; ").replace(/-/g, "−") + ")" : "?"); ro.set(2, n2(Math.abs(db)) + "/√" + dot(nb, nb) + D.sg(dist, 3) + D.nz(dist, 3)); ro.set(3, "(" + Hb.map(n2).join(" ; ") + ")");
      nt(on ? (t < 3.5 ? "Le plateau représente le plan d'équation x + 2y + z = 3 : on cherche une flèche qui lui est perpendiculaire." : t < 12.2 ? "Le vecteur normal a pour coordonnées les coefficients de x, y et z. Il est orthogonal à toutes les directions du plan." : t < 16.8 ? "Le vecteur normal ne dépend pas de d : tous ces plans sont parallèles." : "Dès que a, b ou c change, le vecteur normal change de direction et le plan tourne avec lui.") : z0 ? "Coefficient nul : le plan est parallèle à l'axe " + nb.map(function(v, m){ return v ? "" : NA[m]; }).filter(Boolean).join(" et à l'axe ") + "." : "Pour savoir si un point est dans le plan, remplace x, y et z par ses coordonnées dans " + eqt(nb, db) + ".", !on && z0 ? "warn" : ""); }
    /* quand la flèche est vue en bout ou cachée par le plateau, la figure tourne d'elle-même */
    function vise(b){ var z = mul(b, 1 / nor(b)), L = [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.6, -1.6, 2.1, -2.1, 2.6, -2.6, 3.14], i, a, v; for (i = 0; i < L.length; i++){ a = az + L[i]; v = (-z[0] * Math.sin(a) - z[1] * Math.cos(a)) * Math.cos(el) + z[2] * Math.sin(el); if (v > 0.24 && v < 0.82) return a; } return az; }
    k.draw(function(){ rendu(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ cle = "1,2,1"; demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { ps += dt * 0.7; var b = sn.map(function(s){ return +s.value; }), a = Math.min(1, dt * 8); if (nor(b) > 0){ if (cle !== b.join() && (!drag || drag.k !== "n")){ cle = b.join(); az1 = vise(b); } if (az1 !== null){ az += (az1 - az) * Math.min(1, dt * 4); if (Math.abs(az1 - az) < 0.003) az1 = null; } et = {n:et.n.map(function(v, i){ return v + (b[i] - v) * a; }), d:et.d + (+sd.value - et.d) * a}; if (nor(add(et.n, b, -1)) + Math.abs(et.d - sd.value) < 0.004) et = {n:b, d:+sd.value}; if (nor(et.n) < 0.05) et.n = b; } } rendu(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c05-plan-normal> */

/* <v8 m6-c05-droite-deux-points> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : on part de A (bleu), on ajoute t fois (vert) le trajet de A à B (orange) ; les trois équations se complètent pendant que M avance sur la droite */
var M = D.M, H = 620;
function add(a, b, k){ return [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]]; } function rd(v, n){ var z = Math.round(v * n) / n; return z === 0 ? 0 : z; } function n2(v){ return D.nz(rd(v, 100), 2); } function co(v){ return "(" + v.map(n2).join(" ; ") + ")"; }
SFA.sim({
  id:"m6-c05-droite-deux-points", ch:"c05", tag:"Classique · 3D",
  titre:"La droite AB : équations paramétriques et cartésiennes",
  resume:"Pars de A, ajoute t fois le trajet de A à B : trois petites équations donnent tous les points de la droite (AB).",
  but:"Glisse le point rouge M le long de la droite et lis t, x, y et z. Déplace A et B sur leur plan horizontal (ils se calent sur des valeurs entières), règle leur hauteur z avec les curseurs. Glisse ailleurs pour tourner la figure.",
  aRetenir:"La droite (AB) a pour vecteur directeur A\u20D7B\u20D7 (x<sub>B</sub> − x<sub>A</sub> ; y<sub>B</sub> − y<sub>A</sub> ; z<sub>B</sub> − z<sub>A</sub>), noté (a ; b ; c), et pour représentation paramétrique x = x<sub>A</sub> + a·t, y = y<sub>A</sub> + b·t, z = z<sub>A</sub> + c·t, avec t réel. Pour t = 0 on est en A, pour t = 1 en B. Dans l'espace, une seule équation cartésienne décrit un plan : pour une droite il en faut <i>deux</i>.",
  piege:"Une droite de l'espace n'a pas d'équation du type y = mx + p. Si une coordonnée du vecteur directeur est nulle, on ne peut pas écrire le quotient correspondant : cette coordonnée reste constante sur toute la droite.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = null, drag = null, AZ = -0.52, EL = 0.44, az = AZ, el = EL, tm = 0.5;
    var sA = ["x", "y", "z"].map(function(q, i){ return k.slider(q + " de A", -4, 4, 1, [-2, -1, 0][i], "", stop); }), sB = ["x", "y", "z"].map(function(q, i){ return k.slider(q + " de B", -4, 4, 1, [2, 2, 3][i], "", stop); }), st = k.slider("Paramètre t du point M", -1, 2, 0.1, 0.5, "", stop);
    var demo = D.demo(k, function(){ [-2, -1, 0].forEach(function(v, i){ sA[i].set(v); }); [2, 2, 3].forEach(function(v, i){ sB[i].set(v); }); az = AZ; el = EL; drive(0); }), ro = k.readouts(["Vecteur directeur de (AB)", "Point M", "Représentation paramétrique", "Équations cartésiennes"]), nt = D.note(k);
    function stop(){ if (demo.on) st.set(D.clamp(Math.round(tm * 10) / 10, -1, 2)); demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ tm = t < 3.4 ? va(t, [[0, -0.5], [3.2, 1.5]]) : va(t, [[7.6, 0], [8.6, 0], [10.2, 0.5], [14, 0.5], [15, 1], [17.6, 1], [18.5, 1.5], [21.6, 1.5], [23.6, -0.5], [25, -0.5], [26.8, 1]]); st.set(D.clamp(Math.round(tm * 10) / 10, -1, 2)); }
    var TI = [[0, "Comment décrire toute la droite (*AB*) ?"],
      [3.4, [["De *A* à *B* : "], ["(4 ; 3 ; 3)", "OR"]], ["4 selon *x*, 3 selon *y*, 3 selon *z*"]],
      [7.6, [["*M*", "RO"], [" = "], ["*A*", "BL"], [" + "], ["*t*", "VE"], [" fois "], ["le trajet", "OR"]], null],
      [10.3, [["*t* = 0,5", "VE"], [" : à mi-chemin"]], "*M* est en (0 ; 0,5 ; 1,5)"],
      [14, [["*t* = 1", "VE"], [" : on arrive en *B*"]], ["tout le trajet est fait : (2 ; 2 ; 3)", "trajet entier : (2 ; 2 ; 3)"]],
      [17.6, [["*t* = 1,5", "VE"], [" : plus loin que *B*"]], ["la droite continue au-delà de *B*"]],
      [21.6, [["Un nombre "], ["*t*", "VE"], [", un point "], ["*M*", "RO"]], ["ces trois égalités décrivent toute la droite (*AB*)", "elles décrivent toute la droite (*AB*)"]]];
    c.pointer(function(type, z){ var p = V.pt(z), m = null, bd = 30; if (!G) return; [["M", G.M], ["A", G.A], ["B", G.B]].forEach(function(h){ if (!h[1]) return; var d = Math.hypot(p.x - h[1][0], p.y - h[1][1]); if (d < bd - 0.5){ bd = d; m = h[0]; } }); var zo = p.y > G.y0 && p.y < H - 40;
      if (type === "move"){ c.cv.style.cursor = m || zo ? "grab" : "default"; return; }
      if (type === "down"){ if (m){ stop(); drag = {k:m}; } else if (zo) drag = {k:"v", x:p.x, y:p.y, a:az, e:el}; }
      if (type === "drag" && drag){ if (drag.k === "v"){ az = drag.a + (p.x - drag.x) * 0.009; el = D.clamp(drag.e + (p.y - drag.y) * 0.007, 0.12, 1.3); } else if (drag.k === "M"){ var a = G.pA, b = G.pB, ux = b[0] - a[0], uy = b[1] - a[1], l = ux * ux + uy * uy; if (l > 60) st.set(D.clamp(Math.round(((p.x - a[0]) * ux + (p.y - a[1]) * uy) / l * 10) / 10, -1, 2)); } else { var s = drag.k === "A" ? sA : sB, q = G.sol(p.x, p.y, +s[2].value); s[0].set(D.clamp(Math.round(q[0]), -4, 4)); s[1].set(D.clamp(Math.round(q[1]), -4, 4)); } rendu(); }
      if (type === "up") drag = null; });
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), i; if (!on) tm = +st.value;
      var A = sA.map(function(s){ return +s.value; }), B = sB.map(function(s){ return +s.value; }), u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], nul = !u[0] && !u[1] && !u[2], P = add(A, u, tm), NM = ["x", "y", "z"], ex = Math.abs(tm * 10 - Math.round(tm * 10)) < 1e-6;
      M.page(ctx, W, H); function part(o, fn){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); fn(); ctx.restore(); } } function fe(a0, a1, b0, b1){ return on ? Math.min(D.u(t, a0, a1), 1 - D.u(t, b0, b1)) : 1; }
      if (on) M.head(ctx, W, h[1], h[2] || null, D.u(t, h[0], h[0] + 0.25)); else if (nul) M.head(ctx, W, "*A* et *B* sont confondus", "deux points distincts sont nécessaires : déplace *B*"); else M.head(ctx, W, [["*t* = " + n2(tm), "VE"], [" : *M* "], [co(P), "RO"]], tm === 0 ? "*M* est en *A*" : tm === 1 ? "*M* est en *B*" : tm < 0 ? "*M* est avant *A*" : tm > 1 ? "*M* est au-delà de *B*" : "*M* est entre *A* et *B*");
      /* ---- le système : une couleur par rôle ---- */
      var sz = mob ? 24 : 27, x0 = mob ? 46 : 62, y1 = mob ? 116 : 112, dy = 37, oS = on ? D.u(t, 7.6, 8.1) : 1, oV = on ? D.u(t, 8.5, 8.9) : 1;
      D.raw(ctx, function(){ var yh = y1 - 17, yb = y1 + 2 * dy + 17, ym = (yh + yb) / 2, xb = x0 - 14; ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xb + 8, yh); ctx.quadraticCurveTo(xb, yh, xb, yh + 12); ctx.lineTo(xb, ym - 9); ctx.quadraticCurveTo(xb, ym, xb - 8, ym); ctx.quadraticCurveTo(xb, ym, xb, ym + 9); ctx.lineTo(xb, yb - 12); ctx.quadraticCurveTo(xb, yb, xb + 8, yb); ctx.stroke(); });
      for (i = 0; i < 3; i++){ var y = y1 + i * dy, x = x0 + M.T(ctx, "*" + NM[i] + "* = ", x0, y, {s:sz}); if (oS < 0.5 || nul) M.T(ctx, "?", x, y, {s:sz, c:"GR"}); if (!nul) part(oS, function(){ x += M.T(ctx, n2(A[i]), x, y, {s:sz, c:"BL"}); x += M.T(ctx, (u[i] < 0 ? " − " : " + "), x, y, {s:sz}); x += M.T(ctx, n2(Math.abs(u[i])), x, y, {s:sz, c:"OR"}); x += M.T(ctx, "\u200a*t*", x, y, {s:sz, c:"VE"}); });
        if (!nul) part(oV, function(){ M.T(ctx, (on && !ex ? " ≈ " + D.fx(P[i], 1) : " = " + n2(P[i])), mob ? x0 + 120 : x0 + 140, y, {s:sz, c:"RO"}); }); }
      if (!nul) part(oS, function(){ var xv = mob ? W - 40 : W - 84, sv = mob ? 20 : 27; if (mob) M.T(ctx, "*t* = " + (on ? D.fx(tm, 1) : n2(tm)), W - 16, y1 + dy, {s:18, c:"VE", a:"right"}); else { M.eq(ctx, [{v:"AM", c:"EN"}, [" = ", "EN"], ["*t* ", "VE"], {v:"AB", c:"OR"}], xv, y1 + dy * 0.45, {s:25}); M.T(ctx, "*t* = " + (on ? D.fx(tm, 1) : n2(tm)), xv, y1 + dy * 1.65, {s:sv, c:"VE", a:"center"}); } });
      /* ---- figure ---- */
      var aa = az + (on ? 0.10 * Math.sin(t * 6.2832 / TF * 2) : 0), ca = Math.cos(aa), sa = Math.sin(aa), ce = Math.cos(el), sf = Math.sin(el), yt = G0(), yb2 = H - (mob ? 46 : 42), U = Math.min((W - 34) / 10.1, (yb2 - yt) / 8.1), ox = W / 2 - 0.25 * U, oy = yt + (yb2 - yt) * (mob ? 0.62 : 0.655); function G0(){ return y1 + 2 * dy + 24; }
      function p(q){ return [ox + (q[0] * ca - q[1] * sa) * U, oy - (q[2] * ce + (q[0] * sa + q[1] * ca) * sf) * U]; } function ln(a, b, col, w, da){ M.line(ctx, [p(a), p(b)], col, w, da); }
      if (!on){ var bx = [1e9, 1e9, -1e9, -1e9]; [A, B, [B[0], A[1], A[2]], [B[0], B[1], A[2]], [4.9, 0, 0], [0, 3.9, 0], [0, 0, 4.3]].forEach(function(q){ var z = p(q); bx = [Math.min(bx[0], z[0]), Math.min(bx[1], z[1]), Math.max(bx[2], z[0]), Math.max(bx[3], z[1])]; }); var f = Math.min(1, (W - 52) / (bx[2] - bx[0]), (yb2 - yt - 34) / (bx[3] - bx[1])), d0 = bx.map(function(z, j){ return (z - (j % 2 ? oy : ox)) * f; }); U *= f; ox = D.clamp(ox, 24 - d0[0], W - 28 - d0[2]); oy = D.clamp(oy, yt + 12 - d0[1], yb2 - 22 - d0[3]); }
      G = {y0:yt, sol:function(X, Y, z){ var a = (X - ox) / U, b = ((oy - Y) / U - z * ce) / sf; return [a * ca + b * sa, -a * sa + b * ca]; }};
      ctx.save(); ctx.beginPath(); ctx.rect(0, yt - 14, W, yb2 - yt + 22); ctx.clip();
      for (i = -4; i <= 4; i++){ ln([i, -4, 0], [i, 4, 0], M.pale(ctx, "CL", i ? 0.35 : 0), 1); ln([-4, i, 0], [4, i, 0], M.pale(ctx, "CL", i ? 0.35 : 0), 1); }
      /* axes, nommés au bout */
      var O = p([0, 0, 0]); [[[4.9, 0, 0], "*x*"], [[0, 3.9, 0], "*y*"], [[0, 0, 4.3], "*z*"]].forEach(function(q){ var b = p(q[0]), l = Math.hypot(b[0] - O[0], b[1] - O[1]); ln(q[1] === "*z*" ? [0, 0, -3.2] : [q[0][0] ? -4 : 0, q[0][1] ? -4 : 0, 0], [0, 0, 0], M.pale(ctx, "GR", 0.45), 1); M.fl(ctx, O[0], O[1], b[0], b[1], "EN", 1.2, 9); if (l > 16) M.T(ctx, q[1], D.clamp(b[0] + (b[0] - O[0]) / l * 13, 14, W - 14), b[1] + (b[1] - O[1]) / l * 13, {s:18, a:"center"}); }); M.pt(ctx, O[0], O[1], "EN", 3); var mo = p(P); if (Math.hypot(mo[0] + 11 - O[0] + 11, mo[1] + 17 - O[1] + 11) > 22) M.T(ctx, "*O*", O[0] - 11, O[1] - 11, {s:16, a:"center"});
      var pA = p(A), pB = p(B); G.pA = pA; G.pB = pB; G.A = on ? null : pA; G.B = on ? null : pB;
      if (!nul){ var r0 = -9, r1 = 9, LM = 4.75; for (i = 0; i < 3; i++) if (u[i]){ var a = (-LM - A[i]) / u[i], b = (LM - A[i]) / u[i]; r0 = Math.max(r0, Math.min(a, b)); r1 = Math.min(r1, Math.max(a, b)); }
        /* ombre de la droite sur le sol z = 0, pour lire la profondeur */
        var S0 = add(A, u, r0), S1 = add(A, u, r1); ln([S0[0], S0[1], 0], [S1[0], S1[1], 0], M.pale(ctx, "GR", 0.62), 2.2, [2, 5]);
        ln(S0, S1, "EN", 2.2);
        /* escalier de A à B : a selon x, b selon y, c selon z */
        var q1 = [B[0], A[1], A[2]], q2 = [B[0], B[1], A[2]], ES = [[A, q1, u[0]], [q1, q2, u[1]], [q2, B, u[2]]], av = on ? 3 * D.ease(D.u(t, 3.5, 5.3)) : 3, oE = on ? (t < 3.4 ? 0 : t < 7.6 ? 1 : 0.45) : 0.8;
        part(oE, function(){ ES.forEach(function(z, j){ var w = D.clamp(av - j, 0, 1), e = add(z[0], [z[1][0] - z[0][0], z[1][1] - z[0][1], z[1][2] - z[0][2]], w), a = p(z[0]), b = p(z[1]), l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (w > 0 && z[2]){ M.fl(ctx, a[0], a[1], p(e)[0], p(e)[1], "OR", 2.4, 10); if (w > 0.6 && l > 30){ var ce2 = [(pA[0] + pB[0]) / 2, (pA[1] + pB[1]) / 2], fj = j === 2 ? 0.4 : 0.5, mx = a[0] + (b[0] - a[0]) * fj, my = a[1] + (b[1] - a[1]) * fj, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, s = (mx - ce2[0]) * nx + (my - ce2[1]) * ny < 0 ? -1 : 1; M.T(ctx, n2(z[2]), mx + nx * s * 15, my + ny * s * 15, {s:20, c:"OR", a:"center", st:"b"}); } } }); });
        /* vecteur AB */
        part(on ? D.u(t, 4.9, 5.5) : 1, function(){ M.fl(ctx, pA[0], pA[1], pB[0], pB[1], "OR", 4, 15); var l = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]) || 1, nx = (pB[1] - pA[1]) / l, ny = -(pB[0] - pA[0]) / l; if (ny > 0){ nx = -nx; ny = -ny; } if (l > 60) M.nomvec(ctx, "AB", null, pA[0] + (pB[0] - pA[0]) * 0.66 + nx * 22, pA[1] + (pB[1] - pA[1]) * 0.66 + ny * 20, 20, "OR", "center"); }); }
      /* A, B et M */
      function nom(n, q, a, col, s){ var dr = s * (pB[0] - pA[0] >= 0 ? 1 : -1), w = M.w(ctx, "*" + n + "* " + co(a), 15.5); var X = D.clamp(q[0] + dr * 12, dr < 0 ? w + 13 : 13, dr < 0 ? W - 13 : W - w - 13); M.T(ctx, "*" + n + "* " + co(a), X, q[1] + (pB[1] - pA[1] > 0 ? 16 : -16) * -s, {s:15.5, c:col, a:dr < 0 ? "right" : "left"}); }
      if (on){ M.pt(ctx, pA[0], pA[1], "BL", 6.5); M.pt(ctx, pB[0], pB[1], "EN", 6.5); } else { M.poi(ctx, pA[0], pA[1], "BL", 8, drag ? null : T0); M.poi(ctx, pB[0], pB[1], "EN", 8, drag ? null : T0); } nom("A", pA, A, "BL", -1); nom("B", pB, B, "EN", 1);
      G.M = null; if (!nul){ var oM = on ? (t < 3.4 ? 1 : t < 7.6 ? 0 : 1) : 1, pq = p(P), hors = pq[0] < 14 || pq[0] > W - 14 || pq[1] < yt - 6 || pq[1] > yb2; if (!hors) part(oM, function(){ var q = p(P), l = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]) || 1, nx = -(pB[1] - pA[1]) / l, ny = (pB[0] - pA[0]) / l; if (ny < 0){ nx = -nx; ny = -ny; } ln(P, [P[0], P[1], 0], M.pale(ctx, "RO", 0.35), 1.4, [3, 3]); var g = p([P[0], P[1], 0]); M.pt(ctx, g[0], g[1], M.pale(ctx, "RO", 0.35), 2.6); if (on) M.pt(ctx, q[0], q[1], "RO", 8); else { M.poi(ctx, q[0], q[1], "RO", 8.5, drag ? null : T0 + 0.6); G.M = q; } if (Math.abs(tm - 1) < 0.16 || !on && Math.abs(tm) < 0.06) return; M.T(ctx, "*M*", D.clamp(q[0] + nx * 19 + 2, 22, W - 24), q[1] + ny * 19 + 2, {s:20, c:"RO", a:"center"}); }); else if (!on) M.T(ctx, "*M* est hors du dessin : lis ses coordonnées", W - 16, yt + 2, {s:15, st:"i", c:"RO", a:"right"}); }
      ctx.restore();
      M.leg(ctx, W, H - 20, mob ? [["départ *A*", "BL"], ["trajet de *A* à *B*", "OR"], ["nombre *t*", "VE"]] : [["point de départ *A*", "BL"], ["trajet de *A* à *B*", "OR"], ["nombre *t*", "VE"]], mob ? 15 : 16); V.end();
      /* cases et note */
      var ca2 = on && t < 7.6; if (nul){ ro.set(0, "(0 ; 0 ; 0)"); for (i = 1; i < 4; i++) ro.set(i, "—"); nt("A et B sont confondus : il n'y a pas de droite (AB). Déplace B.", "warn"); return; }
      function li(a, b){ return n2(a) + (b < 0 ? " − " : " + ") + n2(Math.abs(b)) + "t"; } ro.set(0, on && t < 3.4 ? "?" : co(u)); ro.set(1, ca2 ? "?" : (ex ? "" : "≈ ") + co(P.map(function(v){ return rd(v, ex ? 100 : 10); }))); ro.set(2, ca2 ? "?" : "x = " + li(A[0], u[0]) + " ; y = " + li(A[1], u[1]) + " ; z = " + li(A[2], u[2]));
      var q3 = [], fx = []; for (i = 0; i < 3; i++){ if (!u[i]) fx.push(NM[i] + " = " + n2(A[i])); else q3.push((A[i] ? "(" + NM[i] + (A[i] < 0 ? " + " : " − ") + Math.abs(A[i]) + ")" : NM[i]) + "/" + (u[i] < 0 ? "(" + n2(u[i]) + ")" : n2(u[i]))); } ro.set(3, ca2 ? "?" : (q3.length > 1 ? [q3.join(" = ")] : []).concat(fx).join(" ; "));
      var z0 = fx.length; nt(on ? (t < 3.4 ? "M se promène sur la droite (AB) : on veut ses coordonnées, où qu'il soit." : t < 7.6 ? "Coordonnées du vecteur directeur : arrivée moins départ, (2 − (−2) ; 2 − (−1) ; 3 − 0) = (4 ; 3 ; 3)." : "M est sur (AB) quand ses trois coordonnées viennent du même nombre t : t = 0 donne A, t = 1 donne B.") : z0 ? "Une coordonnée du vecteur directeur est nulle : " + fx.join(" et ") + " sur toute la droite." : "Vérifie avec t = 1 : on obtient bien B " + co(B) + ". Élimine t entre les trois égalités : tu trouves les équations cartésiennes.", !on && z0 ? "warn" : ""); }
    k.draw(rendu);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } rendu(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c05-droite-deux-points> */

/* <v8 m6-c05-droite-plan> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la droite est un rayon laser, le plan une vitre ; on tourne puis on déplace le laser pour voir les trois positions relatives ; la carte suit la valeur de ax + by + cz le long de la droite */
var Q3 = D.Q, M = D.M, H = 620, CD = "#0f8a55", CP = "#1f5fbf", CX0 = "#c8372d", CO = "#d9650f", ZF = -0.7, CC = 1.25, HB = 2.1, LV = 1.75;
var QP = [1, 1, 1], PAR = [[1, -1, 0], [1, 2, 0], [2, -1, 0]];
function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function add(a, b, k){ return [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]]; } function nor(a){ return Math.sqrt(dot(a, a)); } function uni(a){ return add([0, 0, 0], a, 1 / (nor(a) || 1)); }
function n2(v){ var z = Math.round(v * 100) / 100; return D.nz(z === 0 ? 0 : z, 2); } function exa(v){ return Math.abs(v * 100 - Math.round(v * 100)) < 1e-6; } function co(v){ return "(" + v.map(n2).join(" ; ") + ")"; }
SFA.sim({
  id:"m6-c05-droite-plan", ch:"c05", tag:"Intersection",
  titre:"Droite et plan : un point, aucun point, ou toute la droite",
  resume:"Un rayon laser et une vitre : tourne le laser, déplace-le, et trouve les trois positions relatives d'une droite et d'un plan.",
  but:"Le plan (la vitre) est choisi dans la liste. La droite (le laser) passe par P₀ et a pour direction le vecteur u\u20D7. Tire l'anneau vert pour tourner la droite, l'anneau orange pour la rapprocher ou l'éloigner de la vitre. Essaie d'obtenir une droite parallèle au plan, puis une droite contenue dans le plan. Glisse ailleurs pour tourner la maquette.",
  aRetenir:"On remplace x, y, z de la droite dans l'équation du plan : on obtient (n\u20D7·u\u20D7) t = d − n\u20D7·OP\u20D7₀. Si n\u20D7·u\u20D7 ≠ 0 : un seul point commun. Si n\u20D7·u\u20D7 = 0 : la droite est parallèle au plan ; elle y est contenue si P₀ est dans le plan, sinon il n'y a aucun point commun.",
  piege:"Une droite parallèle au plan n'a aucun point commun avec lui... sauf si elle est <i>dans</i> le plan : alors toute la droite est commune. Il faut tester le point de départ avant de conclure.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, mem = {}, orb = Q3.orbite(c), drag = null, st = {i:0, u:[1, -2, 1], s:0.5}, mo = null;
    var pl = k.select("Plan", [["0", "x + y + z = 3"], ["1", "2x − y + z = 2"], ["2", "x + 2y − z = 2"]], "0", stop), su = ["x", "y", "z"].map(function(q, i){ return k.slider("direction u : " + q, -3, 3, 1, [1, -2, 1][i], "", stop); }), ss = k.slider("Décalage s de la droite par rapport au plan", -1.5, 1.5, 0.5, 0.5, "", stop);
    function regle(u, s){ stop(); u.forEach(function(v, i){ su[i].set(v); }); ss.set(s); }
    k.button("Droite parallèle (sans contact)", function(){ regle(PAR[+pl.value], 1); }); k.button("Droite contenue dans le plan", function(){ regle(PAR[+pl.value], 0); });
    var demo = D.demo(k, function(){ pl.set("0"); orb.remet(); drive(0); }), ro = k.readouts(["Produit scalaire normale · direction", "Équation en t", "Position relative", "Point commun"]), nt = D.note(k);
    function stop(){ if (demo.on){ var q = demo.t, sec = q < 9.4 || q > 22.4; [[-1, -2, 0], [1, -2, 1]][sec ? 0 : 1].forEach(function(v, i){ su[i].set(v); }); ss.set(q > 16.4 && q < 21.5 ? 0 : 0.5); } demo.stop(); }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ var a = t < 20 ? D.ease(D.u(t, 7.9, 10.9)) : 1 - D.ease(D.u(t, 21.4, 23.4)), b = D.ease(D.u(t, 15.4, 17.2)) * (1 - D.ease(D.u(t, 21.2, 22.2))); st = {i:0, u:[D.lerp(-1, 1, a), -2, a], s:0.5 * (1 - b)}; }
    var TI = [[0, "Une droite perce-t-elle toujours un plan ?"],
      [3.4, [["Ici, elle perce : "], ["un seul point", CX0]], ["(1 ; 0,5 ; 1,5) est sur la droite et dans le plan", "le point (1 ; 0,5 ; 1,5)"]],
      [7.8, "On fait tourner la droite"],
      [11, [["Parallèle : "], ["aucun point", CX0]], ["le long de la droite, x + y + z vaut 4,5, jamais 3", "sur la droite, x + y + z = 4,5"]],
      [15.3, "On l'approche du plan"],
      [17.3, [["Dans le plan : "], ["tous ses points", CX0]], ["le long de la droite, x + y + z vaut toujours 3", "sur la droite, x + y + z = 3"]],
      [21.2, [["Non : "], ["un point, aucun, ou tous", CX0]], ["cela dépend de sa direction et de son point de départ", "selon sa direction et son départ"]]];
    c.pointer(function(type, z){ var p = V.pt(z), m = null, bd = 28; [["u", G.hu], ["s", G.hs]].forEach(function(h){ if (!h[1]) return; var d = Math.hypot(p.x - h[1][0], p.y - h[1][1]); if (d < bd){ bd = d; m = h[0]; } });
      if (orb.geste(type, p, m || p.y > G.yc || drag)) return; if (type === "move"){ c.cv.style.cursor = m ? "grab" : p.y < G.yc ? "move" : "default"; return; }
      if (type === "down" && m){ stop(); drag = {k:m, bx:G.bx, x:p.x, y:p.y, s:+ss.value, l:nor(su.map(function(s){ return +s.value; }))}; }
      if (type === "drag" && drag){ if (drag.k === "u"){ var g = G.sol(p.x, p.y, G.zu), e = [g[0] - G.P0[0], g[1] - G.P0[1]]; su[0].set(D.clamp(Math.round(e[0] * drag.l / 1.35), -3, 3)); su[1].set(D.clamp(Math.round(e[1] * drag.l / 1.35), -3, 3)); } else { var w = G.dn, l = w[0] * w[0] + w[1] * w[1]; if (l > 20) ss.set(D.clamp(Math.round((drag.s + ((p.x - drag.x) * w[0] + (p.y - drag.y) * w[1]) / l) * 2) / 2, -1.5, 1.5)); } rendu(); }
      if (type === "up") drag = null; });
    /* les vitres : base posée sur la table, côtés d1 (horizontal) et d2 (qui monte) */
    var VI = PL.map(function(z){ var n = z[0], h = Math.hypot(n[0], n[1]), g = n[2] < 0 ? -1 : 1, d1 = [-n[1] / h, n[0] / h, 0], d2 = uni([-n[0] * n[2], -n[1] * n[2], h * h]); return {n:n, d:z[1], t:z[2], d1:d1, d2:d2, b:add(QP, d2, (ZF - 1) / d2[2]), L:2.95 / d2[2], g:g}; });
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, h = D.titre(t, TI), yc = G.yc = mob ? 450 : 458, i; if (!on) st = {i:+pl.value, u:su.map(function(s){ return +s.value; }), s:+ss.value};
      var vi = VI[st.i], n = vi.n, d = vi.d, u = st.u, nul = nor(u) < 1e-9, P0 = add(QP, n, st.s), nu = dot(n, u), nP = dot(n, P0), par = Math.abs(nu) < 1e-9, dans = par && Math.abs(nP - d) < 1e-9, tx = par ? null : (d - nP) / nu, X = tx == null ? null : add(P0, u, tx);
      var bouge = on && (t > 7.8 && t < 11 || t > 15.3 && t < 17.3 || t > 21.2 && t < 23.4), dit = !on || t >= 3.4 && !bouge, nom = vi.t;
      Q3.fond(ctx, c.W, c.H);
      if (on) Q3.head(ctx, W, h[1], h[2], 0.35 + 0.65 * D.u(t, h[0], h[0] + 0.25)); else if (nul) Q3.head(ctx, W, "Choisis une direction non nulle", "(0 ; 0 ; 0) ne donne aucune droite");
      else if (par) Q3.head(ctx, W, dans ? [["Dans le plan : "], ["tous ses points", CX0]] : [["Parallèle : "], ["aucun point commun", CX0]], ["le long de la droite, " + nom.split(" = ")[0] + " vaut toujours " + n2(nP), "sur la droite, " + nom.split(" = ")[0] + " = " + n2(nP)]); else Q3.head(ctx, W, [["Elle perce en "], [co(X), CX0]], ["un seul point commun, pour t" + (exa(tx) ? " = " : " ≈ ") + n2(tx), "un seul point commun"]);
      /* ---- vue : chaque vitre est montrée de côté ---- */
      var i0 = st.i, o2 = {a:D.clamp(orb.a + [-0.44, -0.35, -0.50][i0], -0.72, 0.72), e:orb.e}, lu0 = nor(u) || 1;
      function ab(p){ return i0 === 0 ? [CC - p[0], p[1] - CC, p[2] - ZF] : i0 === 1 ? [p[1] - CC, p[0] - CC, p[2] - ZF] : [CC - p[1], CC - p[0], p[2] - ZF]; } function J(a, b, z){ return i0 === 0 ? [CC - a, b + CC, z] : i0 === 1 ? [b + CC, a + CC, z] : [CC - b, CC - a, z]; }
      var C = [add(vi.b, vi.d1, -LV), add(vi.b, vi.d1, LV)], C2 = [add(C[1], vi.d2, vi.L), add(C[0], vi.d2, vi.L)], VT = C.concat(C2);
      /* la maquette est mise à l'échelle et centrée sur ses points extrêmes */
      var Y1 = Q3.vue(1, 0, 0, dk, o2), bx = [9, 9, -9, -9]; [[-HB, -HB, 0], [HB, -HB, 0], [HB, HB, -0.24], [-HB, HB, -0.24], [-HB, HB, 0], [HB, HB, 0]].concat(VT.map(ab), on || nul || Math.max.apply(null, P0.map(Math.abs)) > 4.2 ? [] : [ab(P0), ab(add(P0, u, 1.35 / lu0))]).forEach(function(q){ var z = Y1.I(q[0], q[1], q[2]); bx = [Math.min(bx[0], z[0]), Math.min(bx[1], z[1]), Math.max(bx[2], z[0]), Math.max(bx[3], z[1])]; });
      if (drag && drag.bx) bx = drag.bx; G.bx = bx; var SS = Math.min((W - 14) / (bx[2] - bx[0]), (yc - 104) / (bx[3] - bx[1])), Y = Q3.vue(SS, W / 2 - SS * (bx[0] + bx[2]) / 2, yc - 14 - SS * bx[3] - (yc - 104 - SS * (bx[3] - bx[1])) * 0.45, dk, o2), al = Math.PI / 4 + o2.a, ep = 0.6154797 + o2.e;
      function I(p){ var q = ab(p); return Y.I(q[0], q[1], q[2]); }
      var vue = i0 === 0 ? [-Math.sin(al) * Math.cos(ep), Math.cos(al) * Math.cos(ep), Math.sin(ep)] : i0 === 2 ? [-Math.cos(al) * Math.cos(ep), -Math.sin(al) * Math.cos(ep), Math.sin(ep)] : [Math.cos(al) * Math.cos(ep), Math.sin(al) * Math.cos(ep), Math.sin(ep)], vers = dot(n, vue) >= 0 ? 1 : -1;
      var AR = [], AV = []; function cote(p){ return (dot(n, p) - d) * vers; }
      /* coupe un segment par le plan : la partie derrière la vitre est dessinée avant elle */
      function seg(p, q, fn){ var a = cote(p), b = cote(q); if (a * b < -1e-9){ var m = add(p, add(q, p, -1), a / (a - b)); (a < 0 ? AR : AV).push(function(){ fn(p, m, 0, a / (a - b)); }); (b < 0 ? AR : AV).push(function(){ fn(m, q, a / (a - b), 1); }); } else (a + b < -1e-6 ? AR : AV).push(function(){ fn(p, q, 0, 1); }); }
      function tig(p, q, w, col){ var a = ab(p), b = ab(q); Y.tige(ctx, a, b, w, col); }
      /* segment de droite visible dans la pièce */
      var r0 = -60, r1 = 60, BO = [[CC - HB + 0.12, CC + HB - 0.12], [CC - HB + 0.12, CC + HB - 0.12], [ZF + 0.16, 2.35]]; if (!nul) for (i = 0; i < 3; i++){ if (Math.abs(u[i]) < 1e-9){ if (P0[i] < BO[i][0] || P0[i] > BO[i][1]) r1 = -99; } else { var a0 = (BO[i][0] - P0[i]) / u[i], a1 = (BO[i][1] - P0[i]) / u[i]; r0 = Math.max(r0, Math.min(a0, a1)); r1 = Math.min(r1, Math.max(a0, a1)); } }
      var visi = !nul && r1 > r0 + 1e-6, E0 = visi ? add(P0, u, r0) : P0, E1 = visi ? add(P0, u, r1) : P0, lu = nor(u), cl = dans ? CX0 : CD, acier = dk ? "#7288a8" : "#6f83a0";
      if (visi){ var de = add(E0, u, 0.42 / lu), hz = Math.hypot(u[0], u[1]) / lu;
        if (hz > 0.2) seg([E0[0], E0[1], ZF], E0, function(a, b){ tig(a, b, 0.055, acier); });
        seg(de, E1, function(a, b, f0, f1){ var A = I(a), B = I(b); ctx.save(); ctx.lineCap = "butt"; [[11, 0.16], [6, 0.32]].forEach(function(z){ D.line(ctx, [A, B], D.rgba(cl, z[1]), z[0]); }); D.line(ctx, [A, B], cl, 3.4); D.line(ctx, [A, B], "rgba(255,255,255,.75)", 1.1); for (i = 0; i < 4; i++){ var f = (T0 * 0.28 + i / 4) % 1; if (f >= f0 && f <= f1){ var g = (f - f0) / (f1 - f0 || 1); D.disc(ctx, A[0] + (B[0] - A[0]) * g, A[1] + (B[1] - A[1]) * g, 3.4, "#ffffff"); } } ctx.restore(); });
        (cote(E0) < 0 ? AR : AV).push(function(){ tig(add(E0, u, -0.06 / lu), de, 0.25, dk ? "#3d5579" : "#3b4d66"); tig(add(E0, u, 0.30 / lu), de, 0.19, dk ? "#8fb3dd" : "#c3d0de"); }); }
      /* repère sur son pied */
      [[1.25, 0, 0], [0, 1.25, 0], [0, 0, 1.25]].forEach(function(e){ seg([0, 0, 0], e, function(a, b, f0, f1){ if (f1 > 0.99) Y.fleche(ctx, ab(a), ab(b), 2, dk ? "#cfe0f6" : "#33465f"); else tig(a, b, 0.03, dk ? "#cfe0f6" : "#33465f"); }); }); seg([0, 0, ZF], [0, 0, 0], function(a, b){ tig(a, b, 0.04, acier); });
      var jt = I(C2[0])[1] < I(C2[1])[1] ? 0 : 1, PT = add(C2[jt], vi.d2, -0.14 * vi.L), pt = I(PT), dr = pt[0] < W / 2 ? 1 : -1, sg = (I(add(QP, vi.d1, 1))[0] - I(QP)[0]) * dr > 0 ? -1 : 1, N0 = add(add(QP, vi.d1, 1.0 * sg), vi.d2, -0.85), N1 = add(N0, n, 1.25 / nor(n)), devN = vers > 0;
      Q3.scene(ctx, function(){
        Q3.calque(mem, ctx, W, H, "l" + st.i + Y.S.toFixed(2), function(x){ Y.socle(x, -HB, HB, -HB, HB, {sol:"carrelage", pas:0.525, ep:0.2}); });
        /* ombre de la vitre et du laser sur la table */
        var so = [C[0], C[1], add(C2[0], [0.25, 0.25, 0], 1), add(C2[1], [0.25, 0.25, 0], 1)].map(function(q){ var z = ab([q[0], q[1], ZF]); return [D.clamp(z[0], -HB, HB), D.clamp(z[1], -HB, HB), 0.004]; }); Y.poly(ctx, so, dk ? "#000814" : "#27415f", 0.13);
        if (visi){ var z0 = ab([E0[0], E0[1], ZF]), z1 = ab([E1[0], E1[1], ZF]); D.line(ctx, [Y.I(z0[0], z0[1], 0.005), Y.I(z1[0], z1[1], 0.005)], dk ? "rgba(0,8,20,.5)" : "rgba(39,65,95,.28)", 4); if (hz > 0.2) Y.cyl(ctx, z0[0], z0[1], 0, 0.15, 0.06, acier); }
        AR.forEach(function(f){ f(); }); if (!devN){ var n0 = ab(N0), n1 = ab(N1); Y.fleche(ctx, n0, n1, 3.6, dk ? "#8fbaff" : CP); }
        /* la vitre */
        var W4 = VT.map(ab), ps = VT.map(I); Y.poly(ctx, W4, dk ? "#5d94dc" : "#7fb4ea", dk ? 0.34 : 0.46); D.line(ctx, ps.concat([ps[0], ps[1]]), dk ? "#a9cbf7" : "#2f6fb8", 2.4);
        function pv(a, b){ return ab(add(add(C[0], vi.d1, 2 * LV * a), vi.d2, vi.L * b)); } Y.poly(ctx, [pv(0.08, 0.62), pv(0.36, 0.95), pv(0.27, 0.95), pv(0.08, 0.74)], "#ffffff", dk ? 0.14 : 0.42); Y.poly(ctx, [pv(0.62, 0.05), pv(0.92, 0.40), pv(0.92, 0.33), pv(0.68, 0.05)], "#ffffff", dk ? 0.10 : 0.30);
        C.forEach(function(q, j){ var z = ab(add(q, vi.d1, j ? -0.25 : 0.25)); Y.boite(ctx, z[0] - 0.11, z[1] - 0.11, 0, 0.22, 0.22, 0.17, acier); });
        AV.forEach(function(f){ f(); });
        if (devN){ n0 = ab(N0); n1 = ab(N1); Y.fleche(ctx, n0, n1, 3.6, dk ? "#8fbaff" : CP); } });
      /* écart entre la droite et le plan (P0 est à l'aplomb de Q sur la vitre) */
      var pP = I(P0), pQ = I(QP), oe = nul ? 0 : !on ? (st.s && par ? 1 : 0) : Math.max(0, Math.min(D.u(t, 11, 11.4), 1 - D.u(t, 16.6, 17.1))); if (oe > 0 && Math.hypot(pP[0] - pQ[0], pP[1] - pQ[1]) > 8){ ctx.save(); ctx.globalAlpha *= oe; D.line(ctx, [pQ, pP], CO, 3.2, [6, 4]); D.disc(ctx, pQ[0], pQ[1], 4.5, CO); ctx.restore(); }
      if (visi && (!on || t > 3.4 && t < 7.8 || t > 11)) D.raw(ctx, function(){ D.disc(ctx, pP[0], pP[1], 5, "#ffffff"); D.disc(ctx, pP[0], pP[1], 3.6, dk ? "#8be0b4" : CD); });
      /* point d'impact */
      var px = X && I(X), dedans = X && Math.abs(X[0] - CC) < HB + 0.4 && Math.abs(X[1] - CC) < HB + 0.4 && X[2] > ZF && X[2] < 3.3, oi = on ? Math.max(t < 3.4 ? D.u(t, 2.6, 2.9) * 0 : t < 11 ? 1 : 0, t > 21.4 ? D.u(t, 22.6, 23.2) : 0) : 1;
      if (X && dedans && oi > 0 && !nul) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= oi; var r = 9 + 8 * ((T0 * 0.8) % 1); ctx.strokeStyle = dk ? "#ff8a80" : CX0; ctx.lineWidth = 2; ctx.globalAlpha *= 1 - (T0 * 0.8) % 1; ctx.beginPath(); ctx.arc(px[0], px[1], r, 0, 6.2832); ctx.stroke(); ctx.globalAlpha = oi; D.disc(ctx, px[0], px[1], 8.5, "#ffffff"); D.disc(ctx, px[0], px[1], 6.5, dk ? "#ff8a80" : CX0); ctx.restore(); });
      /* étiquettes */
      G.tp = [D.clamp(pt[0] + dr * (mob ? 84 : 128), 66, W - 66), Math.max(pt[1] - 4, 102)]; Q3.tag(ctx, G.tp[0], G.tp[1], [["le plan", "#2c5d96", 13], [nom, CP, 15.5]], pt[0], pt[1], W);
      var ax = [[[1.25, 0, 0], "x"], [[0, 1.25, 0], "y"], [[0, 0, 1.25], "z"]], pO = I([0, 0, 0]); ax.forEach(function(z){ var q = I(z[0]), l = Math.hypot(q[0] - pO[0], q[1] - pO[1]) || 1; D.T(ctx, z[1], q[0] + (q[0] - pO[0]) / l * 11, q[1] + (q[1] - pO[1]) / l * 11, {s:16, w:800, c:"#10305c", halo:dk ? "#14233c" : "#e6f0fa", hw:3}); });
      var qn = I(N1), q0 = I(N0), ln = Math.hypot(qn[0] - q0[0], qn[1] - q0[1]) || 1; M.nomvec(ctx, "n", null, D.clamp(qn[0] + (qn[0] - q0[0]) / ln * 14, 18, W - 18), qn[1] + (qn[1] - q0[1]) / ln * 14 + 3, 22, "BL", "center");
      /* vecteur u, tenu par l'anneau vert */
      G.hu = null; G.hs = null; G.P0 = P0; G.pu = null; if (visi){ var tu = add(P0, u, 1.35 / lu), pu = I(tu), l2 = Math.hypot(pu[0] - pP[0], pu[1] - pP[1]) || 1; G.pu = pu; var ou = on ? (t < 3.4 ? 0 : 1) : 1; if (ou){ M.fl(ctx, pP[0], pP[1], pu[0], pu[1], "VE", 4.2, 14); var ex = (pu[1] - pP[1]) / l2, ey = -(pu[0] - pP[0]) / l2, s1 = ey > 0 ? -1 : 1; if (l2 > 26) M.nomvec(ctx, "u", null, pP[0] + (pu[0] - pP[0]) * 0.62 + ex * s1 * 19, pP[1] + (pu[1] - pP[1]) * 0.62 + ey * s1 * 17 + 3, 22, "VE", "center"); }
        if (!on){ M.poi(ctx, pu[0], pu[1], "VE", 8, drag ? null : T0); G.hu = pu; G.zu = tu[2]; M.poi(ctx, pP[0], pP[1], "OR", 8, drag ? null : T0 + 0.6); G.hs = pP; var pn = I(add(P0, n, 1)); G.dn = [pn[0] - pP[0], pn[1] - pP[1]]; } }
      G.sol = function(x, y, z){ var q = Y.inv(x, y, z - ZF); return J(q[0], q[1], z); };
      if (visi && (on && X && oi > 0.6 && !bouge || !on && X && dedans)){ var OB = [[G.tp[0], G.tp[1]], qn, pP, G.pu, [(pP[0] + G.pu[0]) / 2, (pP[1] + G.pu[1]) / 2], I(E0), I([0, 0, 1.25])], bst = [W / 2, 130], bsc = -99; [[-dr * 108, -50], [dr * 108, 56], [-dr * 108, 56], [dr * 108, -50], [0, 74], [0, -74]].forEach(function(z){ var x = D.clamp(px[0] + z[0], 72, W - 72), y = D.clamp(px[1] + z[1], 104, yc - 30), m = Math.hypot(Math.max(0, Math.abs(px[0] - x) - 62), Math.max(0, Math.abs(px[1] - y) - 24)) - 6; OB.forEach(function(o, j){ if (o) m = Math.min(m, Math.hypot(Math.max(0, Math.abs(o[0] - x) - (j ? 62 : 118)), Math.max(0, Math.abs(o[1] - y) - (j ? 24 : 44)))); }); m = Math.min(m, 26); if (m > bsc + 1){ bsc = m; bst = [x, y]; } });
        var an = Math.atan2(bst[1] - px[1], bst[0] - px[0]); Q3.tag(ctx, bst[0], bst[1], [["point commun", "#2c5d96", 13], [co(X), CX0, 15.5]], px[0] + 9 * Math.cos(an), px[1] + 9 * Math.sin(an), W); }
      if (!SFA.studio) orb.conseil(ctx, 90, yc - 15, T0);
      /* ---- carte : valeur de ax + by + cz le long de la droite ---- */
      var x0 = 14, w0 = W - 28, hc = H - yc - 14; Q3.carte(ctx, x0, yc, w0, hc); var L = x0 + 32, R = x0 + w0 * (mob ? 0.50 : 0.54), exn = nom.split(" = ")[0]; D.T(ctx, exn + (mob ? " sur la droite" : " le long de la droite"), x0 + 12, yc + 16, {s:14, w:800, c:CD, a:"left"});
      var es = nul || on ? 3.4 : Math.max(3.4, Math.abs(nP - d) * 1.25), a = D.plot(ctx, {L:L, R:R, T:yc + 32, B:H - 36, x0:-2, x1:2, y0:d - es, y1:d + es, xt:[-2, -1, 0, 1, 2].map(function(z){ return [z, D.fx(z, 0)]; }), yt:[[d, String(d)]]}); D.T(ctx, "t", R + 10, H - 26, {s:14, w:700, c:D.MUT});
      D.line(ctx, [[L, a.Y(d)], [R, a.Y(d)]], CP, 2.6, [6, 4]); if (!nul){ ctx.save(); ctx.beginPath(); ctx.rect(L, yc + 30, R - L, H - 36 - yc - 30); ctx.clip(); D.line(ctx, [[a.X(-2), a.Y(nP - 2 * nu)], [a.X(2), a.Y(nP + 2 * nu)]], dans ? CX0 : CD, 3.4); ctx.restore(); if (X && oi > 0.5 && Math.abs(tx) <= 2) D.dot(ctx, a.X(tx), a.Y(d), CX0, 6); }
      var xm = (R + 22 + x0 + w0 - 8) / 2, mm = x0 + w0 - R - 30, v1 = yc + hc * 0.36, v2 = yc + hc * 0.72, flou = on && (bouge || t < 3.4);
      if (!nul){ if (flou) M.eq(ctx, [["? + ? *t* = ", "GR"], [String(d), "BL"]], xm, v1, {s:mob ? 19 : 24, mx:mm}); else M.eq(ctx, [[n2(nP) + (nu < 0 ? " − " : " + ") + n2(Math.abs(nu)) + "\u200a*t*", "VE"], [" = ", "EN"], [String(d), "BL"]], xm, v1, {s:mob ? 20 : 25, mx:mm});
        M.T(ctx, flou ? "*t* = ?" : par ? (dans ? "toujours vrai" : "impossible") : "*t*" + (exa(tx) ? " = " : " ≈ ") + n2(tx), xm, v2, {s:mob ? 20 : 25, c:flou ? "GR" : "RO", a:"center", st:"b", mx:mm}); } V.end();
      /* cases et note */
      if (nul){ for (i = 0; i < 4; i++) ro.set(i, "—"); nt("u = (0 ; 0 ; 0) n'est pas un vecteur directeur : choisis une direction non nulle.", "warn"); return; }
      var q = on && !dit; ro.set(0, q ? "?" : n2(nu)); ro.set(1, q ? "?" : n2(nu) + "t = " + n2(d - nP)); ro.set(2, q ? "?" : dans ? "droite contenue dans le plan" : par ? "droite strictement parallèle" : "droite sécante au plan"); ro.set(3, q ? "?" : dans ? "toute la droite" : par ? "aucun" : co(X) + " pour t" + (exa(tx) ? " = " : " ≈ ") + n2(tx));
      if (on) nt(t < 3.4 ? "La vitre représente le plan d'équation x + y + z = 3, le rayon laser représente une droite. Les deux sont illimités." : t < 7.8 ? "On remplace x, y et z par les coordonnées d'un point de la droite : (1,5 − t) + (1,5 − 2t) + 1,5 = 3, soit 4,5 − 3t = 3." : t < 15.3 ? "Quand la direction devient perpendiculaire au vecteur normal, le produit scalaire est nul : t disparaît de l'équation." : "Une droite parallèle au plan y est contenue si un de ses points est dans le plan.");
      else if (!visi) nt("La droite passe en dehors de la table : change le décalage ou la direction.", "warn"); else nt(dans ? "Produit scalaire nul et P₀ dans le plan : tous les points de la droite sont dans le plan." : par ? "Produit scalaire nul : la direction est perpendiculaire au vecteur normal. L'équation 0t = " + n2(d - nP) + " est impossible." : "Produit scalaire non nul : un seul point commun." + (dedans ? " Un plan est illimité : la vitre n'en montre qu'un morceau." : " Il est hors de la maquette : la vitre ne montre qu'un morceau du plan."), par && !dans ? "warn" : ""); }
    k.draw(rendu);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); var q = demo.t, v = q < 9.4 || q > 22.4 ? [-1, -2, 0] : [1, -2, 1], s = q > 16.4 && q < 21.7 ? 0 : 0.5; v.forEach(function(z, i){ if (+su[i].value !== z) su[i].set(z); }); if (+ss.value !== s) ss.set(s); } rendu(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c05-droite-plan> */

SFA.sim({
  id:"m6-c05-plans-secants", ch:"c05", tag:"Intersection",
  titre:"Deux plans : la droite d'intersection",
  resume:"Change le deuxième plan : la droite commune a pour direction n₁ × n₂, ou les plans sont parallèles.",
  but:"Choisis le premier plan, puis règle le deuxième (a, b, c, d, ou tire le point rouge au bout de n₂). La droite noire est leur intersection. Fais apparaître les cas parallèles et confondus.",
  aRetenir:"Deux plans non parallèles se coupent suivant une droite dont un vecteur directeur est perpendiculaire aux deux normales : n₁ × n₂ (produit vectoriel, vu comme outil ; on peut aussi résoudre le système de deux équations). Les plans sont parallèles si leurs normales sont proportionnelles ; confondus si en plus d est dans la même proportion.",
  piege:"Deux équations de plans dont les normales sont proportionnelles ne sont pas forcément équivalentes : x + y + z = 3 et 2x + 2y + 2z = 5 sont parallèles <i>distincts</i>.",
  build:function(k,S){
    var c=M6.canvas(k,.9,380), P=S.draw.palette, v=M6.cam3(c,S,{L:5});
    var p1=k.select("Plan 1",[["0","x + y + z = 3"],["1","2x − y + z = 2"],["2","x + 2y − z = 2"]],"0");
    var a=k.slider("a₂",-3,3,1,2,"",null), b=k.slider("b₂",-3,3,1,-1,"",null), cc=k.slider("c₂",-3,3,1,3,"",null), d=k.slider("d₂",-6,6,1,5,"",null);
    var ro=k.readouts(["Plan 2","n₁ × n₂","Position relative","Un point commun / direction"]);
    var nt=k.note("","ok");
    v.attach(k,function(){ return [{p:[a.value,b.value,cc.value],fix:2,set:function(g){ a.set(M6.clamp(Math.round(g[0]),-3,3)); b.set(M6.clamp(Math.round(g[1]),-3,3)); }}]; });
    k.draw(function(){
      c.clear(); var i=+p1.value, n1=PL[i][0], d1=PL[i][1], n2=[a.value,b.value,cc.value], d2=d.value;
      v.box(); v.plane(n1,d1,P.mat);
      var z2=n2[0]===0&&n2[1]===0&&n2[2]===0;
      if(z2){ ro.set(0,"pas un plan"); ro.set(1,"—"); ro.set(2,"—"); ro.set(3,"—"); nt.set("(a₂ ; b₂ ; c₂) = (0 ; 0 ; 0) : ce n'est pas un plan. Change un coefficient.","warn"); return; }
      v.plane(n2,d2,P.red);
      var hp=v.P(n2); M6.handle(S,c,hp.x,hp.y,P.red,v.active===0,7); v.line([0,0,0],n2,S.draw.tint(P.red,0.5),1.3,[2,3]);
      var w=M6.cross(n1,n2), ww=M6.dot(w,w);
      ro.set(0,M6.eq3(S,n2[0],n2[1],n2[2],d2)); ro.set(1,M6.v3(S,w));
      if(ww===0){
        var lam=Math.abs(n1[0])>0?n2[0]/n1[0]:(Math.abs(n1[1])>0?n2[1]/n1[1]:n2[2]/n1[2]);
        if(Math.abs(d2-lam*d1)<1e-9){ ro.set(2,"confondus"); ro.set(3,"tous les points"); nt.set("Les normales sont proportionnelles (facteur "+S.fmt(lam,2)+") et d₂ = "+S.fmt(lam,2)+"×d₁ : c'est le même plan.","ok"); }
        else { ro.set(2,"parallèles distincts"); ro.set(3,"aucun"); nt.set("Les normales sont proportionnelles mais pas les seconds membres : aucun point commun.","warn"); }
        return;
      }
      var c1=M6.cross(n2,w), c2=M6.cross(n1,w), X=[(d1*c1[0]-d2*c2[0])/ww,(d1*c1[1]-d2*c2[1])/ww,(d1*c1[2]-d2*c2[2])/ww];
      var sg=v.seg(X,w,"#13233a",4); if(M6.dot(X,X)>=0&&v.inBox(X)) v.dot(X,5,P.violet);
      v.hint("Glisse pour tourner · tire le point rouge pour incliner le plan 2");
      M6.tag(S,c,"bleu : plan 1 · rouge : plan 2 · noir : leur droite commune",10,18,P.ink,{size:M6.fs(c,11.5)});
      ro.set(2,"sécants suivant une droite"); ro.set(3,M6.v3(S,X,2)+" ; d = "+M6.v3(S,w));
      nt.set("Vérification : n₁·X = "+S.fmt(M6.dot(n1,X),2)+" (= d₁ = "+S.fmt(d1,0)+") et n₂·X = "+S.fmt(M6.dot(n2,X),2)+" (= d₂ = "+S.fmt(d2,0)+").","ok");
    });
  }
});
