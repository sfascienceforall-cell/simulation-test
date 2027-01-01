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
/* Chapitre 6 : systèmes linéaires 3×3 */
function rank6(M){ var m=M.map(function(r){return r.slice();}), r=0, cols=m[0].length;
  for(var c=0;c<cols&&r<m.length;c++){ var p=-1; for(var i=r;i<m.length;i++){ if(Math.abs(m[i][c])>1e-9&&(p<0||Math.abs(m[i][c])>Math.abs(m[p][c]))) p=i; }
    if(p<0) continue; var t=m[p]; m[p]=m[r]; m[r]=t;
    for(i=r+1;i<m.length;i++){ var f=m[i][c]/m[r][c]; for(var j=c;j<cols;j++) m[i][j]-=f*m[r][j]; } r++; }
  return r; }
function wrapText(ctx,text,maxW){ var words=String(text).split(" "), lines=[], cur=""; words.forEach(function(w){ var t=cur?cur+" "+w:w; if(ctx.measureText(t).width>maxW&&cur){ lines.push(cur); cur=w; } else cur=t; }); if(cur) lines.push(cur); return lines; }

SFA.sim({
  id:"m6-c06-trois-plans", ch:"c06", tag:"Classique · 3D",
  titre:"Trois plans : point, droite, plan ou rien",
  resume:"Règle le 3e plan : le système a une solution, une infinité ou aucune.",
  but:"Choisis les deux premiers plans, puis modifie a, b, c, d du 3e plan (ax + by + cz = d) avec les curseurs ou en tirant le point vert. La simulation donne le rang, le type de solution et dessine l'ensemble des solutions. Tourne la vue en glissant.",
  aRetenir:"Un système 3×3 est la recherche de l'intersection de trois plans. Trois plans peuvent se couper en un point (solution unique), suivant une droite (indéterminé, une inconnue libre), être confondus (deux inconnues libres) ou n'avoir aucun point commun (impossible). Le système est impossible si le rang de la matrice augmentée dépasse celui de la matrice des coefficients.",
  piege:"Trois équations ne donnent pas toujours une seule solution : si une équation est combinaison des deux autres, il y a une droite de solutions ; et « pas de solution » peut venir de trois plans qui se coupent deux à deux sans point commun (prisme).",
  build:function(k,S){
    var c=M6.canvas(k,.9,390), P=S.draw.palette, v=M6.cam3(c,S,{L:5});
    var pre=k.select("Plans 1 et 2",[["0","x + y + z = 3  et  2x − y + z = 2"],["1","x − y = 0  et  y − z = 0"],["2","x + y + z = 3  et  2x + 2y + 2z = 6"]],"0");
    var PR=[[[[1,1,1],3],[[2,-1,1],2]],[[[1,-1,0],0],[[0,1,-1],0]],[[[1,1,1],3],[[2,2,2],6]]];
    var a=k.slider("a₃",-3,3,1,1,"",null), b=k.slider("b₃",-3,3,1,-1,"",null), cc=k.slider("c₃",-3,3,1,1,"",null), d=k.slider("d₃",-6,6,1,1,"",null);
    var ro=k.readouts(["Rang (coefficients)","Rang (augmentée)","Nature","Solution"]);
    var nt=k.note("","ok");
    v.attach(k,function(){ return [{p:[a.value,b.value,cc.value],fix:2,set:function(g){ a.set(M6.clamp(Math.round(g[0]),-3,3)); b.set(M6.clamp(Math.round(g[1]),-3,3)); }}]; });
    k.draw(function(){
      c.clear(); var pl=PR[+pre.value].slice(); pl.push([[a.value,b.value,cc.value],d.value]);
      var cols=[P.mat,P.red,P.green];
      v.box();
      pl.forEach(function(p,i){ if(Math.hypot(p[0][0],p[0][1],p[0][2])>0) v.plane(p[0],p[1],cols[i],{alpha:0.16}); });
      var hp=v.P([a.value,b.value,cc.value]); M6.handle(S,c,hp.x,hp.y,P.green,v.active===0,7);
      S.draw.legend(c,[[P.mat,"plan 1"],[P.red,"plan 2"],[P.green,"plan 3"]],10,10);
      v.hint("Glisse pour tourner · tire le point vert pour incliner le plan 3");
      var A=pl.map(function(p){return p[0];}), Ag=pl.map(function(p){return p[0].concat([p[1]]);});
      var rA=rank6(A), rG=rank6(Ag);
      ro.set(0,String(rA)); ro.set(1,String(rG));
      var f=function(z){return S.fmt(z,2);};
      if(rA<rG){ ro.set(2,"impossible"); ro.set(3,"aucune"); nt.set("Le rang de la matrice augmentée ("+rG+") dépasse celui des coefficients ("+rA+") : les équations se contredisent, aucun point commun aux trois plans.","warn"); return; }
      if(rA===3){
        var n1=A[0],n2=A[1],n3=A[2], det=M6.dot(n1,M6.cross(n2,n3)), c23=M6.cross(n2,n3), c31=M6.cross(n3,n1), c12=M6.cross(n1,n2);
        var X=[0,1,2].map(function(i){return (pl[0][1]*c23[i]+pl[1][1]*c31[i]+pl[2][1]*c12[i])/det;});
        if(v.inBox(X)){ var q=v.dot(X,8,"#13233a"); S.draw.label(c,"solution",q.x+12,q.y+16,{color:P.ink,align:"left",size:M6.fs(c,12)}); v.coords(X,"#13233a"); }
        ro.set(2,"solution unique"); ro.set(3,M6.v3(S,X,2));
        nt.set("Déterminant des coefficients = "+S.fmt(det,0)+" ≠ 0 : les trois plans se coupent en un seul point."+(v.inBox(X)?"":" <b>Ce point est hors du cube dessiné</b> : ses coordonnées restent exactes."),v.inBox(X)?"ok":"warn"); return;
      }
      if(rA===2){
        var pairs=[[0,1],[0,2],[1,2]], q2=null; for(var i=0;i<3;i++){ var w=M6.cross(A[pairs[i][0]],A[pairs[i][1]]); if(Math.hypot(w[0],w[1],w[2])>0){ q2=[pairs[i][0],pairs[i][1],w]; break; } }
        var w2=q2[2], ww=M6.dot(w2,w2), n1b=A[q2[0]], n2b=A[q2[1]], c1=M6.cross(n2b,w2), c2=M6.cross(n1b,w2), d1=pl[q2[0]][1], d2=pl[q2[1]][1];
        var Y=[0,1,2].map(function(i){return (d1*c1[i]-d2*c2[i])/ww;});
        v.seg(Y,w2,"#13233a",4.2); if(v.inBox(Y)) v.dot(Y,5,P.violet);
        ro.set(2,"indéterminé : une droite"); ro.set(3,"point "+M6.v3(S,Y,2)+" + t·"+M6.v3(S,w2));
        nt.set("Rang 2 sur 3 inconnues : une inconnue reste libre, les solutions forment une droite.","ok"); return;
      }
      ro.set(2,"indéterminé : un plan"); ro.set(3,"tous les points du plan"); nt.set("Rang 1 : les trois équations décrivent le même plan, deux inconnues sont libres.","ok");
    });
  }
});

/* --- élimination de Gauss avec fractions --- */
function gcd(a,b){ a=Math.abs(a); b=Math.abs(b); while(b){ var t=a%b; a=b; b=t; } return a||1; }
function Fr(n,d){ if(d===undefined) d=1; if(d<0){ n=-n; d=-d; } var g=gcd(n,d); return {n:n/g,d:d/g}; }
function fsub(a,b){ return Fr(a.n*b.d-b.n*a.d,a.d*b.d); }
function fmul(a,b){ return Fr(a.n*b.n,a.d*b.d); }
function fdiv(a,b){ return Fr(a.n*b.d,a.d*b.n); }
function fz(a){ return a.n===0; }
function fs(a){ var m=a.n<0?"−":""; return m+(a.d===1?String(Math.abs(a.n)):Math.abs(a.n)+"/"+a.d); }

/* <v8 m6-c06-gauss> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : trois balances en équilibre = trois équations ; soustraire une ligne, c'est enlever la même chose des deux côtés d'une balance ; le système devient triangulaire et se lit de bas en haut */
var SY = {a: [[1, 1, 1, 10], [2, 3, 3, 25], [1, 2, 4, 19]], b: [[0, 1, 1, 5], [1, 1, 1, 10], [2, 3, 5, 29]], c: [[1, 1, 1, 10], [2, 3, 3, 25], [1, 2, 2, 15]], d: [[1, 1, 1, 10], [2, 3, 3, 25], [1, 2, 2, 16]]};
var CO = ["#2b74b8", "#d9811a", "#7a4fd0"], CT = [D.BLUE, D.OTX, D.VI], NM = ["x", "y", "z"];
function cp(M){ return M.map(function(r){ return r.slice(); }); }
/* opération suivante de l'élimination de Gauss ; null quand le système est échelonné */
function suiv(M){ for (var r = 0, j = 0; j < 3 && r < 3; j++){ var p = -1, i; for (i = r; i < 3; i++) if (M[i][j]){ p = i; break; } if (p < 0) continue; if (p !== r) return {sw: true, i: r, j: p}; for (i = r + 1; i < 3; i++) if (M[i][j]) return {i: i, j: r, f: M[i][j] / M[r][j], col: j}; r++; } return null; }
function joue(M, o){ var N = cp(M); if (o.sw){ var z = N[o.i]; N[o.i] = N[o.j]; N[o.j] = z; } else N[o.i] = N[o.i].map(function(v, n){ return v - o.f * M[o.j][n]; }); return N; }
function valide(M, o){ return o.sw || o.f === Math.round(o.f) && joue(M, o)[o.i].every(function(v){ return v >= 0; }); }
function nul(r){ return !r[0] && !r[1] && !r[2]; }
function genre(M){ if (suiv(M)) return ""; return M.some(function(r){ return nul(r) && r[3]; }) ? "imp" : M.some(nul) ? "ind" : "uni"; }
/* prochaine opération faisable avec de vrais objets : celle de Gauss si elle convient, sinon la première du plus court chemin vers un système échelonné */
function faisable(M){ var o = suiv(M); if (!o || valide(M, o)) return o; var Q = [[M, null]], vu = {}, n, i, j; vu[JSON.stringify(M)] = 1; for (n = 0; n < Q.length && n < 4000; n++){ var L = []; for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) if (i !== j){ if (i < j) L.push({sw: true, i: i, j: j}); L.push({i: i, j: j, f: 1}); }
    for (i = 0; i < L.length; i++) if (valide(Q[n][0], L[i])){ var N = joue(Q[n][0], L[i]), c = JSON.stringify(N), d = Q[n][1] || L[i]; if (vu[c]) continue; vu[c] = 1; if (genre(N)) return d; Q.push([N, d]); } } return null; }
function nomOp(o){ var a = "L_{" + (o.i + 1) + "}", b = "L_{" + (o.j + 1) + "}"; return o.sw ? a + " ↔ " + b : a + " ← " + a + " − " + (o.f > 1 ? o.f : "") + b; }
function poids(n){ var L = []; [10, 5, 2, 1].forEach(function(p){ while (n >= p){ L.push(p); n -= p; } }); return L; }
SFA.sim({
  id: "m6-c06-gauss", ch: "c06", tag: "Classique · Méthode",
  titre: "L'élimination de Gauss avec trois balances",
  resume: "Trois balances en équilibre, trois masses inconnues : on enlève une balance d'une autre, les inconnues disparaissent une à une, et z = 2 kg, y = 3 kg, x = 5 kg.",
  but: "Glisse une balance sur une autre : tu enlèves son contenu des deux côtés, l'équilibre reste. Fais disparaître x de L₂ et L₃, puis y de L₃, et lis les masses de bas en haut. Essaie aussi le pivot nul, le système indéterminé et le système impossible.",
  aRetenir: "On élimine x des lignes 2 et 3, puis y de la ligne 3 : le système devient triangulaire et se résout de bas en haut. Une ligne 0 = 0 (et aucune ligne fausse) laisse une infinité de solutions ; une ligne 0 = c avec c ≠ 0 rend le système impossible. Les opérations Lᵢ ← Lᵢ − f·Lⱼ et Lᵢ ↔ Lⱼ donnent un système équivalent.",
  piege: "Quand tu modifies une ligne, change <i>tous</i> les termes, second membre compris. Si le pivot est nul, échange deux lignes : cela ne change pas les solutions. Sur une balance on ne peut pas enlever plus que ce qu'il y a ; sur le papier, les coefficients négatifs sont permis.",
  build: function(k, S){
    var VH = 620, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28, HR = 146, DU = 2.2;
    var st = {sys: "a", M: cp(SY.a), an: null, lire: 0, op: null, hist: [], err: null, T: 0, dr: null};
    var sel = k.select("Système", [["a", "Solution unique"], ["b", "Pivot nul : on échange deux lignes"], ["c", "Système indéterminé"], ["d", "Système impossible"]], "a", function(v){ demo.stop(); st.sys = v; zero(); });
    k.button("Étape suivante", function(){ if (demo.on){ stop(); return; } pas(); }, true); k.button("Revenir en arrière", function(){ stop(); st.err = null; if (st.an){ st.an = null; st.op = st.prev; return; } if (st.lire){ st.lire--; return; } var h = st.hist.pop(); if (h){ st.M = h[0]; st.op = h[1]; } });
    k.button("Échanger L₁ et L₂", function(){ stop(); lance({sw: true, i: 0, j: 1}); });
    var demo = D.demo(k, function(){ zero(); drive(0); }), ro = k.readouts(["Dernière opération", "x", "y", "z"]), nt = D.note(k);
    function zero(){ st.M = cp(SY[st.sys]); st.an = null; st.lire = 0; st.op = null; st.prev = null; st.hist = []; st.err = null; st.dr = null; }
    function fini(){ if (st.an){ st.M = st.an.N; st.an = null; } }
    function stop(){ if (demo.on){ var o = st.an ? st.an.o : st.op; demo.stop(); fini(); st.op = o; st.err = null; } }
    function lance(o){ fini(); st.lire = 0; if (!valide(st.M, o)){ st.err = o; return; } st.err = null; st.hist.push([cp(st.M), st.op]); st.prev = st.op; st.op = o; st.an = {o: o, u: 0, N: joue(st.M, o)}; }
    function pas(){ st.err = null; if (st.an){ fini(); return; } var o = faisable(st.M); if (o){ lance(o); return; } st.lire = Math.min(genre(st.M) === "uni" ? 4 : 1, st.lire + 1); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var A0 = [1.7, 4.8, 7.7], A1 = [4.1, 7, 9.9];
    function drive(t){ var M = cp(SY[st.sys]), n; st.an = null; st.op = null; st.lire = 0; st.hist = []; st.err = null; for (n = 0; n < 3; n++){ var o = suiv(M); if (!o || t < A0[n]) break; st.hist.push([M, st.op]); st.op = o; if (t < A1[n]){ st.an = {o: o, u: D.u(t, A0[n], A1[n]), N: joue(M, o)}; break; } M = joue(M, o); }
      st.M = M; if (n === 3) st.lire = genre(M) === "uni" ? (t < 10.4 ? 0 : t < 13.2 ? 1 : t < 16 ? 2 : t < 19 ? 3 : 4) : t < 15 ? 0 : 1; }
    /* ---- gestes : attraper une balance, la déposer sur une autre ---- */
    function lig(p){ for (var i = 0; i < 3; i++) if (p.x > 10 && p.x < G.W - 10 && p.y > yl(i) && p.y < yl(i) + HR) return i; return -1; }
    c.pointer(function(type, q){ var p = V.pt(q), i = lig(p); if (type === "move"){ c.cv.style.cursor = i >= 0 ? "grab" : "default"; return; }
      if (type === "down" && i >= 0){ stop(); fini(); st.err = null; st.dr = {i: i, x0: p.x, y0: p.y, x: p.x, y: p.y, s: i}; } if (type === "drag" && st.dr){ st.dr.x = p.x; st.dr.y = p.y; st.dr.s = i; }
      if (type === "up" && st.dr){ var d = st.dr; st.dr = null; if (i >= 0 && i !== d.i) lance({i: i, j: d.i, f: 1, main: true}); } if (type !== "move") k.redraw(); });
    function yl(i){ return 90 + i * 152; }
    /* ---- objets : (x, y) = milieu du bas, s = échelle ---- */
    function obj(ctx, n, x, y, s, txt, al){ if (al <= 0) return; ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ var cl = CO[n], a, b; if (n === 0){ a = 23 * s; b = 5 * s; x -= b / 2; ctx.fillStyle = D.shade(cl, 0.38); ctx.beginPath(); ctx.moveTo(x - a / 2, y - a); ctx.lineTo(x - a / 2 + b, y - a - b); ctx.lineTo(x + a / 2 + b, y - a - b); ctx.lineTo(x + a / 2, y - a); ctx.fill(); ctx.fillStyle = D.shade(cl, -0.35); ctx.beginPath(); ctx.moveTo(x + a / 2, y - a); ctx.lineTo(x + a / 2 + b, y - a - b); ctx.lineTo(x + a / 2 + b, y - b); ctx.lineTo(x + a / 2, y); ctx.fill(); ctx.fillStyle = D.lin(ctx, x - a / 2, y - a, x + a / 2, y, [[0, D.shade(cl, 0.16)], [1, D.shade(cl, -0.12)]]); ctx.fillRect(x - a / 2, y - a, a, a); D.T(ctx, txt, x, y - a / 2, {s: 14 * s, w: 800, c: "#ffffff"}); }
        else if (n === 1){ a = 17 * s; b = 24 * s; var e = 3.2 * s; ctx.fillStyle = D.lin(ctx, x - a / 2, 0, x + a / 2, 0, [[0, D.shade(cl, -0.25)], [0.35, D.shade(cl, 0.22)], [1, D.shade(cl, -0.32)]]); ctx.beginPath(); ctx.moveTo(x - a / 2, y - b + e); ctx.lineTo(x - a / 2, y - e); ctx.ellipse(x, y - e, a / 2, e, 0, 3.1416, 0, true); ctx.lineTo(x + a / 2, y - b + e); ctx.closePath(); ctx.fill(); ctx.fillStyle = D.shade(cl, 0.45); ctx.beginPath(); ctx.ellipse(x, y - b + e, a / 2, e, 0, 0, 6.2832); ctx.fill(); D.T(ctx, txt, x, y - b / 2 + 2 * s, {s: 13.5 * s, w: 800, c: "#ffffff"}); }
        else { a = 9.6 * s; D.disc(ctx, x, y - a, a, D.rad(ctx, x - a * 0.35, y - a * 1.4, a * 0.1, a * 1.7, [[0, D.shade(cl, 0.5)], [0.45, cl], [1, D.shade(cl, -0.4)]])); D.T(ctx, txt, x, y - a, {s: 13 * s, w: 800, c: "#ffffff"}); } }); ctx.restore(); }
    function pos(n, i, N){ if (n === 0) return [-52, -i * 24]; if (n === 1) return [-17 + (N < 2 ? 0 : i > 1 ? 0 : i ? 9 : -9), i > 1 ? -24 : 0]; var b = Math.min(3, N); return [36 + (i < 3 ? (i - (b - 1) / 2) * 19.6 : -9.8 + (i - 3) * 19.6), i < 3 ? 0 : -16.8]; }
    var LP = {10: [26, 27], 5: [22, 24], 2: [18, 20], 1: [15, 17]};
    function masse(ctx, m, x, y, s, al){ if (al <= 0) return; ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ var w = LP[m][0] * s, h = LP[m][1] * s, hb = h * 0.74; ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "#6d7887"], [0.35, "#c9d1db"], [1, "#59636f"]]); D.rr(ctx, x - w * 0.2, y - h, w * 0.4, h * 0.2, 2 * s); ctx.fill(); ctx.fillRect(x - w * 0.11, y - h * 0.84, w * 0.22, h * 0.14); D.rr(ctx, x - w / 2, y - hb, w, hb, 2.5 * s); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "#8a95a4"], [0.3, "#eef1f5"], [1, "#7b8695"]]); ctx.fill(); ctx.strokeStyle = "rgba(30,42,60,.4)"; ctx.lineWidth = 1; ctx.stroke(); D.T(ctx, String(m), x, y - hb / 2 + 0.5, {s: 12.6 * s, w: 800, c: "#1b2a40"}); }); ctx.restore(); }
    function rang(L){ var w = 0, o = []; L.forEach(function(m){ w += LP[m][0] + 1.5; }); var x = -(w - 1.5) / 2; L.forEach(function(m){ o.push(x + LP[m][0] / 2); x += LP[m][0] + 1.5; }); return o; }
    /* balance à plateaux ; pch = pente (1 : le plateau de droite est en bas) */
    function geo(i, y, dx){ var W = G.W, s = W < 420 ? 1.1 : 1.2, a = Math.min(130, (W - 32 - 131 * s) / 2); return {cx: W / 2 + 6.5 * s + (dx || 0), a: a, s: s, yb: y + HR - 9, yp: y + HR - 9 - 30 * s}; }
    function socle(ctx, g, pch){ var s = g.s, dk = D.dk(ctx), h = 10 * s * pch, yv = g.yb - 20 * s; D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(0,0,0,.4)" : "rgba(15,27,45,.13)"; ctx.beginPath(); ctx.ellipse(g.cx, g.yb + 1, g.a * 0.78, 4 * s, 0, 0, 6.2832); ctx.fill();
        D.rr(ctx, g.cx - g.a * 0.62, g.yb - 9 * s, g.a * 1.24, 9 * s, 4 * s); ctx.fillStyle = D.lin(ctx, 0, g.yb - 9 * s, 0, g.yb, [[0, "#4b6a94"], [1, "#263f61"]]); ctx.fill(); ctx.fillStyle = D.lin(ctx, g.cx - 8, 0, g.cx + 8, 0, [[0, "#39547a"], [0.4, "#7f9bc2"], [1, "#2c4467"]]); ctx.beginPath(); ctx.moveTo(g.cx - 10 * s, g.yb - 8 * s); ctx.lineTo(g.cx - 4 * s, yv - 3 * s); ctx.lineTo(g.cx + 4 * s, yv - 3 * s); ctx.lineTo(g.cx + 10 * s, g.yb - 8 * s); ctx.fill();
        D.line(ctx, [[g.cx - g.a, yv - h], [g.cx + g.a, yv + h]], "#2c4467", 6 * s); D.line(ctx, [[g.cx - g.a, yv - h - 1], [g.cx + g.a, yv + h - 1]], "#8aa5cb", 2 * s); [[-1, 73], [1, 60]].forEach(function(q){ var x = g.cx + q[0] * g.a, y = g.yp + q[0] * h; D.line(ctx, [[x, yv + q[0] * h], [x, y + 3]], "#39547a", 5 * s); D.rr(ctx, x - q[1] * s, y, 2 * q[1] * s, 5 * s, 2.5 * s); ctx.fillStyle = D.lin(ctx, x - q[1] * s, 0, x + q[1] * s, 0, [[0, "#8d9aab"], [0.4, "#eef2f6"], [1, "#7d8a9b"]]); ctx.fill(); ctx.strokeStyle = "rgba(30,42,60,.35)"; ctx.lineWidth = 1; ctx.stroke(); });
        D.disc(ctx, g.cx, yv, 6.5 * s, "#22344f"); }); D.disc(ctx, g.cx, yv, 4 * s, Math.abs(pch) > 0.3 ? "#e0574c" : "#35c28f"); }
    /* contenu d'une ligne : N = ligne d'arrivée si elle est en train de changer, u = avancement */
    function contenu(ctx, g, r, N, u, val, pch, al){ var s = g.s, n, i, h = 10 * s * pch, gl = D.ease(D.u(u, 0.78, 1)), up = D.ease(D.u(u, 0.6, 0.92)); ctx.save(); if (al != null) ctx.globalAlpha *= al;
      for (n = 0; n < 3; n++) for (i = 0; i < r[n]; i++){ var p = pos(n, i, r[n]), av = 1, dy = 0; if (N){ if (i < N[n]){ var p2 = pos(n, i, N[n]); p = [D.lerp(p[0], p2[0], gl), D.lerp(p[1], p2[1], gl)]; } else { av = 1 - up; dy = -26 * up; } } obj(ctx, n, g.cx - g.a + p[0] * s, g.yp - h + p[1] * s + dy, s, val[n] || NM[n], av); }
      var L = poids(r[3]), X = rang(L); if (!N) L.forEach(function(m, z){ masse(ctx, m, g.cx + g.a + X[z] * s, g.yp + h, s, 1); }); else { var R = poids(N[3]), X2 = rang(R), pris = R.map(function(){ return 0; }); L.forEach(function(m, z){ var w = -1; R.forEach(function(q, y){ if (w < 0 && !pris[y] && q === m) w = y; }); if (w >= 0) pris[w] = 1; masse(ctx, m, g.cx + g.a + (w >= 0 ? D.lerp(X[z], X2[w], gl) : X[z]) * s, g.yp + h - (w >= 0 ? 0 : 26 * up), s, w >= 0 ? 1 : 1 - up); }); R.forEach(function(m, y){ if (!pris[y]) masse(ctx, m, g.cx + g.a + X2[y] * s, g.yp + h, s, gl); }); } ctx.restore(); }
    /* copies de la balance j qui volent vers la balance i */
    function vol(ctx, ga, gb, src, dst, N, f, u, val){ var w = D.ease(D.u(u, 0.14, 0.58)), al = u < 0.6 ? Math.min(1, u / 0.12) : 1 - D.u(u, 0.6, 0.68), n, i, q, s = ga.s; if (al <= 0) return; function va(x0, y0, x1, y1){ return [D.lerp(x0, x1, w), D.lerp(y0, y1, w) - 16 * Math.sin(3.1416 * w)]; }
      for (n = 0; n < 3; n++) for (q = 0; q < f; q++) for (i = 0; i < src[n]; i++){ var a = pos(n, i, src[n]), b = pos(n, N[n] + q * src[n] + i, dst[n]), z = va(ga.cx - ga.a + a[0] * s - 5 * q, ga.yp + a[1] * s - 5 * q, gb.cx - gb.a + b[0] * s, gb.yp + b[1] * s); obj(ctx, n, z[0], z[1], s, val[n] || NM[n], al * 0.92); }
      var L = poids(src[3]), X = rang(L), P = poids(dst[3]), XP = rang(P), pr = {}; for (q = 0; q < f; q++) L.forEach(function(m, y){ var t = 0; P.forEach(function(v, e){ if (!t && v === m && !pr[e]){ pr[e] = 1; t = XP[e] + 0.001; } }); var z = va(ga.cx + ga.a + X[y] * s + 5 * q, ga.yp - 5 * q, gb.cx + gb.a + t * s, gb.yp); masse(ctx, m, z[0], z[1], s, al * 0.92); }); }
    function eqn(ctx, x, y, r, i, al, W){ var cs = Math.min(56, (W - 128) / 4.6), sz = W < 420 ? 17 : 19, X = x, j; ctx.save(); ctx.globalAlpha *= al; for (j = 0; j < 3; j++){ var cx = X + (j + 0.5) * cs; if (j) D.T(ctx, "+", X + j * cs, y, {s: sz - 2, w: 700, c: r[j] && r[j - 1] ? D.MUT : D.rgba("#7186a3", 0.6)}); if (!r[j]){ if (j < i) D.disc(ctx, cx, y, 12, D.rgba(D.GREEN, 0.16)); D.T(ctx, "0", cx, y + 0.5, {s: sz, w: 800, c: j < i ? D.GREEN : D.MUT}); } else D.T(ctx, (r[j] > 1 ? r[j] : "") + NM[j], cx, y, {s: sz, w: 800, c: CT[j]}); }
      D.T(ctx, "=", X + 3.12 * cs, y, {s: sz, w: 800}); D.T(ctx, r[3] + (nul(r) && !r[3] ? "" : " kg"), X + 3.12 * cs + 15, y, {s: sz, w: 800, a: "left", c: nul(r) && r[3] ? D.RED : D.INK}); ctx.restore(); }
    /* « y + 2 = 5, donc y = 3 kg » pour l'inconnue n de la ligne r */
    function lit(r, n, X){ var g = (r[n] > 1 ? r[n] : "") + NM[n], q = "", m; for (m = n + 1; m < 3; m++) if (r[m]) q += " + " + r[m] * X[m]; return q || r[n] > 1 ? g + q + " = " + r[3] + ", donc " + NM[n] + " = " + X[n] + " kg" : NM[n] + " = " + X[n] + " kg"; }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = G.W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, M = st.M, an = st.an, ge = an ? "" : genre(M), X = [5, 3, 2], i, o = st.op, li = st.lire, fin = ge && (!on || t >= 10.4), big, sub, cl = D.INK;
      var su = !an && ge === "uni" ? li : 0, val = [su >= 3 ? "5" : 0, su >= 2 ? "3" : 0, su >= 1 ? "2" : 0], D0 = SY[st.sys][2], rk = M.filter(nul).map(function(z){ return z[3]; })[0];
      if (st.err){ big = "Impossible sur une balance"; cl = D.RED; sub = ["L_{" + (st.err.i + 1) + "} − L_{" + (st.err.j + 1) + "} : il faudrait enlever des objets absents"]; }
      else if (!o && !an){ big = "Combien pèse chaque objet ?"; sub = on || t < 0.01 ? ["trois balances en équilibre : trois équations, trois inconnues", "trois équilibres : trois équations"] : M[0][0] ? ["glisse une balance sur une autre pour l'enlever"] : ["L_{1} n'a pas de x : commence par échanger L_{1} et L_{2}", "pas de x dans L_{1} : échange L_{1} et L_{2}"]; }
      else if (an || !fin){ big = nomOp(o); if (o.sw) sub = st.sys === "b" && M.length && (an ? M : st.hist.length ? st.hist[st.hist.length - 1][0] : M)[0][0] === 0 ? ["pas de x dans L_{1} : on échange, l'ordre ne change rien", "pas de x dans L_{1} : on échange"] : ["changer l'ordre ne change pas les solutions"];
        else { var R1 = an ? an.N[o.i] : M[o.i], R0 = an ? M[o.i] : st.hist.length ? st.hist[st.hist.length - 1][0][o.i] : R1, ds = NM.filter(function(z, n){ return R0[n] && !R1[n]; }); sub = an && an.u < 0.72 || !ds.length ? [(o.f > 1 ? "on enlève " + (o.f === 2 ? "deux" : o.f) + " fois la balance " : "on enlève la balance ") + (o.j + 1) + " : l'équilibre reste"] : [(ds.length > 1 ? ds.slice(0, -1).join(", ") + " et " + ds[ds.length - 1] + " ont" : ds[0] + " a") + " disparu de L_{" + (o.i + 1) + "}, l'équilibre reste"]; if (!an || an.u >= 0.72) cl = ds.length ? D.GREEN : D.INK; } }
      else if (ge === "uni"){ if (li === 0){ big = "Système triangulaire"; cl = D.GREEN; sub = ["il se lit de bas en haut : commence par L_{3}"]; } else if (li < 4){ big = lit(M[3 - li], 3 - li, X); cl = CT[3 - li]; sub = [["", "L_{3} ne contient plus que z", "on remonte à L_{2}, où z vaut 2 kg", "on finit par L_{1}, avec y et z connus"][li]]; if (li === 2 && !M[1][2] || li === 3 && !M[0][1] && !M[0][2]) sub = ["L_{" + (4 - li) + "} donne directement la réponse"]; } else { big = "Une seule solution : (5 ; 3 ; 2)"; cl = D.GREEN; sub = ["vérifie dans la 3e équation de départ : " + D0.slice(0, 3).map(function(v, n){ return (v > 1 ? v + " × " : "") + X[n]; }).join(" + ") + " = " + D0[3], D0.slice(0, 3).map(function(v, n){ return (v > 1 ? v + " × " : "") + X[n]; }).join(" + ") + " = " + D0[3] + " : la 3e équation est juste"]; } }
      else if (ge === "ind"){ if (!li){ big = "0 = 0 : L_{3} ne dit plus rien"; cl = D.OTX; sub = ["deux équations restent pour trois inconnues"]; } else { big = "Une infinité de solutions"; cl = D.OTX; sub = ["z = t, y = 5 − t et x = 5, pour chaque valeur de t"]; } }
      else { if (!li){ big = "0 = " + rk + " : c'est impossible"; sub = ["rien à gauche, " + rk + " kg à droite : la balance penche"]; } else { big = "Aucune solution"; sub = ["ces trois équilibres ne peuvent pas exister ensemble"]; } cl = D.RED; }
      D.head(ctx, W, [[big, cl]], sub);
      /* ---- les trois balances ---- */
      var sw = an && an.o.sw ? D.ease(D.u(an.u, 0.12, 0.88)) : 0, g = [], ord = [0, 1, 2]; if (sw) ord = [an.o.j, 3 - an.o.i - an.o.j, an.o.i];
      ord.forEach(function(n){ var y = yl(n), N = an && !an.o.sw && an.o.i === n ? an.N[n] : null, u = an ? an.u : 0, dx = 0, r = M[n]; if (sw && n === an.o.i) y = D.lerp(yl(n), yl(an.o.j), sw); else if (sw && n === an.o.j) y = D.lerp(yl(n), yl(an.o.i), sw);
        var rs = N && u > 0.74 ? N : r, pch = Math.sin(st.T * 1.7 + n * 2.1) * 0.025 + (on && t < 2 ? 0.55 * Math.exp(-2.4 * t) * Math.cos(7.5 * t + n) * D.u(t, 0, 0.12) : 0) + (nul(rs) && rs[3] ? (N ? D.ease(D.u(u, 0.86, 1)) : 1) : 0); g[n] = geo(n, y); D.card(ctx, 10, y, W - 20, HR);
        var hs = an && !an.o.sw && an.o.j === n || st.dr && st.dr.i === n, hd = an && !an.o.sw && an.o.i === n || st.dr && st.dr.s === n && st.dr.i !== n || su && su < 4 && n === 3 - su || an && an.o.sw && (n === an.o.i || n === an.o.j) || fin && ge !== "uni" && n === 2; if (hs || hd){ ctx.strokeStyle = hd ? (fin && ge === "imp" ? D.RED : fin && ge === "ind" ? D.OTX : su ? CT[n] : D.GREEN) : D.BLUE; ctx.lineWidth = 2.6; D.rr(ctx, 11.3, y + 1.3, W - 22.6, HR - 2.6, 11); ctx.stroke(); }
        var ln = sw && sw > 0.5 ? (n === an.o.i ? an.o.j : n === an.o.j ? an.o.i : n) : n; D.raw(ctx, function(){ D.rr(ctx, 20, y + 10, 34, 25, 7); ctx.fillStyle = D.nt(ctx, dk ? "#1a5fa8" : "#22405f"); ctx.fill(); D.T(ctx, "L_{" + (ln + 1) + "}", 37, y + 22, {s: 15.5, w: 800, c: dk ? "#0d1a2c" : "#ffffff"}); });
        var ex = 66 + Math.max(0, (W - 400) * 0.18), av = N ? D.ease(D.u(u, 0.7, 0.78)) : 0; if (av < 1) eqn(ctx, ex, y + 23, r, n, 1 - av, W); if (av > 0) eqn(ctx, ex, y + 23, N, n, av, W);
        socle(ctx, g[n], pch); contenu(ctx, g[n], r, N, u, val, pch); if (nul(rs) && !rs[3] && (!N || u > 0.95)) D.T(ctx, "plateaux vides", g[n].cx, g[n].yp - 22, {s: 14, w: 700, c: D.MUT}); });
      if (an && !an.o.sw) vol(ctx, g[an.o.j], g[an.o.i], M[an.o.j], M[an.o.i], an.N[an.o.i], an.o.f, an.u, val);
      if (st.dr && Math.abs(st.dr.y - st.dr.y0) + Math.abs(st.dr.x - st.dr.x0) > 6){ var gd = geo(0, yl(st.dr.i) + st.dr.y - st.dr.y0, st.dr.x - st.dr.x0); contenu(ctx, gd, M[st.dr.i], null, 0, val, 0, 0.8); }
      else if (!on && !an && !ge && !suiv(M).sw) D.appel(ctx, 37, yl(suiv(M).j) + 22, 18, D.BLUE, st.T);
      /* ---- les masses trouvées ---- */
      var yb = 548; D.card(ctx, 10, yb, W - 20, 62); var ind = fin && ge === "ind" && li, imp = fin && ge === "imp";
      if (imp) D.fit(ctx, ["aucun triplet (x ; y ; z) ne convient", "aucun triplet ne convient"], W / 2, yb + 31, W - 60, {s: 17, w: 800, c: D.RED}); else for (i = 0; i < 3; i++){ var cw = (W - 24) / 3, cx = 12 + cw * (i + 0.5), tx = val[i] ? NM[i] + " = " + X[i] + " kg" : ind ? NM[i] + " = " + ["5 kg", "5 − t", "t"][i] : NM[i] + " = ?", sz = mob ? 15 : 19, wt = D.tw(ctx, tx, sz, 800), x0 = cx - (wt + 34) / 2; if (i) D.raw(ctx, function(){ D.line(ctx, [[12 + cw * i, yb + 12], [12 + cw * i, yb + 50]], dk ? "rgba(150,180,230,.25)" : "#d5dce6", 1.3); }); obj(ctx, i, x0 + 12, yb + (i === 2 ? 42 : 44), 1.08, NM[i], 1); D.T(ctx, tx, x0 + (mob ? 30 : 32), yb + 31, {s: sz, w: 800, a: "left", c: val[i] || ind ? CT[i] : D.MUT}); }
      V.end();
      /* cases et note */
      function h(z){ return z.replace(/_\{(\d)\}/g, "<sub>$1</sub>"); } ro.set(0, o ? h(nomOp(o)) : "aucune"); for (i = 0; i < 3; i++) ro.set(i + 1, imp ? "aucune" : val[i] ? X[i] + " kg" : ind ? ["5 kg", "5 − t", "t"][i] : "?");
      var mt = " Matrice augmentée : " + M.map(function(r){ return "(" + r.slice(0, 3).join(" ") + " | " + r[3] + ")"; }).join(", ") + ".";
      nt(st.err ? "Sur le papier, L<sub>" + (st.err.i + 1) + "</sub> − L<sub>" + (st.err.j + 1) + "</sub> est permis et donne des coefficients négatifs. Avec de vrais objets, enlève la balance la plus légère de l'autre." : (!o ? "Valeurs d'exemple. Chaque balance est une ligne : objets inconnus à gauche, masses marquées en kg à droite." : an ? (o.sw ? "On échange deux lignes." : "On enlève la même chose des deux côtés, second membre compris.") : ge === "uni" ? "Plus rien sous la diagonale : le système est triangulaire." : ge === "ind" ? "La ligne 0 = 0 est toujours vraie : il manque une information pour fixer z. Avec de vraies masses, t reste entre 0 et 5 kg." : ge === "imp" ? "La ligne 0 = " + rk + " est fausse : le système n'a pas de solution." : "Mêmes solutions qu'au départ : le nouveau système est équivalent.") + (an ? "" : mt), st.err || fin && ge === "imp" ? "bad" : ge ? "ok" : "");
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.an){ st.an.u += dt / DU; if (st.an.u >= 1) fini(); } render(); }).play();
  }
});
})();
/* </v8 m6-c06-gauss> */

/* <v8 m6-c06-parametre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : les trois plans en grand, que l'on tourne ; m se règle sur sa droite graduée, où les deux valeurs critiques sont marquées */
var M = D.M, H = 630;
SFA.sim({
  id:"m6-c06-parametre", ch:"c06", tag:"Paramètre · 3D",
  titre:"Un paramètre m : quand le système change de nature",
  resume:"Fais glisser m : trois plans qui se coupent en un point, en une droite, ou jamais, selon que le déterminant est nul ou non.",
  but:"Système : x + y + z = 1 ; x + m·y + z = 2 ; x + y + m²·z = 1. Chaque équation est un plan. Glisse le point m sur sa droite graduée et cherche les deux valeurs où les plans n'ont plus un seul point commun. Glisse le dessin pour tourner autour.",
  aRetenir:"Le déterminant des coefficients vaut D(m) = (m − 1)²(m + 1). Si D(m) ≠ 0 : une seule solution, ici ((m − 2)/(m − 1) ; 1/(m − 1) ; 0). Aux valeurs critiques m = 1 et m = −1, il faut <i>étudier</i> le système : pour m = 1 il n'a aucune solution, pour m = −1 il en a une infinité (une droite). Discussion selon un paramètre : pour aller plus loin que le programme.",
  piege:"D(m) = 0 ne veut pas dire « pas de solution » : cela veut dire « pas une solution <i>unique</i> ». Il faut vérifier chaque valeur critique séparément, avec le second membre.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = null, lx = 0, ly = 0, CO = ["BL", "OR", "VE"], BX = [2.6, 2.6, 1.75];
    var ms = k.slider("Paramètre m", -3, 3, 0.25, 0, "", function(){ stop(1); });
    var demo = D.demo(k, function(){ orb = [0, 0]; drive(0); }), ro = k.readouts(["Déterminant D", "Nature", "Solution (x ; y ; z)"]), nt = D.note(k), m = 0, psi = 0.16, orb = [0, 0];
    function stop(q){ if (demo.on && !q){ m = Math.round(m * 20) / 20; ms.set(m); } demo.stop(); if (q) m = +ms.value; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ m = va(t, [[0.3, 0], [2.9, 2], [6.9, 2], [9.5, 1], [13.9, 1], [16.9, -1], [21.3, -1], [22.8, 0]]); psi = va(t, [[0, 0.16], [6.9, 0.06], [9.5, 0.27], [13.9, 0.35], [16.9, -0.10], [21.3, -0.22], [27, 0.16]]); ms.set(Math.round(m * 4) / 4); }
    var TI = [[0, "Toujours une seule solution ?"],
      [3.2, [["*m* = 2 : "], ["une solution", "RO"]], ["les trois plans se coupent en un seul point : (0 ; 1 ; 0)", "les trois plans se coupent en un point"]],
      [6.9, "On baisse *m* vers 1"],
      [9.6, [["*m* = 1 : "], ["aucune solution", "RO"]], ["deux plans parallèles : *x* + *y* + *z* ne vaut pas à la fois 1 et 2", "deux plans parallèles, jamais de point commun"]],
      [13.9, "On continue jusqu'à *m* = −1"],
      [17, [["*m* = −1 : "], ["une infinité", "RO"]], ["deux plans sont confondus : toute la droite rouge convient", "toute la droite rouge convient"]],
      [21.3, [["Oui, sauf pour "], ["*m* = 1 et *m* = −1", "RO"]], ["là, le déterminant *D* est nul : on étudie ces deux cas à part", "là, *D* = 0 : deux cas à étudier à part"]]];
    var det = function(x){ return (x - 1) * (x - 1) * (x + 1); };
    /* ---- gestes : la droite graduée de m en bas, le dessin qui tourne ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, bas = A && p.y > A.y - 46; if (!A) return; if (type === "move"){ c.cv.style.cursor = bas ? "ew-resize" : p.y > 200 ? "grab" : "default"; return; }
      if (type === "down"){ drag = bas ? "m" : p.y > 200 ? "vue" : null; lx = p.x; ly = p.y; if (bas) stop(); } if (!drag) return;
      if (drag === "m" && type !== "up"){ var v = D.clamp(A.iv(p.x), -3, 3), s = Math.round(v); m = Math.abs(v - s) < 0.06 ? s : Math.round(v * 20) / 20; ms.set(m); }
      if (drag === "vue" && type === "drag"){ orb[0] += (p.x - lx) * 0.009; orb[1] = D.clamp(orb[1] + (p.y - ly) * 0.006, -0.34, 0.75); lx = p.x; ly = p.y; } if (type === "up") drag = null; });
    /* ---- géométrie : plan n·X = d coupé par la boîte, puis découpé par les deux autres plans pour que l'avant cache l'arrière ---- */
    function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function plan(n, d){ var P = [], i, j, s, t, e, u; [0, 1, 2].forEach(function(ax){ var o = [0, 1, 2].filter(function(q){ return q !== ax; }); [-1, 1].forEach(function(s1){ [-1, 1].forEach(function(s2){ var X = [0, 0, 0]; X[o[0]] = s1 * BX[o[0]]; X[o[1]] = s2 * BX[o[1]]; if (Math.abs(n[ax]) < 1e-9) return; var v = (d - dot(n, X)) / n[ax]; if (Math.abs(v) <= BX[ax] + 1e-9){ X[ax] = v; P.push(X); } }); }); });
      if (P.length < 3) return []; var g = [0, 0, 0]; P.forEach(function(p){ for (i = 0; i < 3; i++) g[i] += p[i] / P.length; }); e = P[0].map(function(z, i){ return z - g[i]; }); s = Math.hypot(e[0], e[1], e[2]); e = e.map(function(z){ return z / s; }); t = Math.hypot(n[0], n[1], n[2]); u = [(n[1] * e[2] - n[2] * e[1]) / t, (n[2] * e[0] - n[0] * e[2]) / t, (n[0] * e[1] - n[1] * e[0]) / t];
      P.sort(function(a, b){ function an(p){ var q = p.map(function(z, i){ return z - g[i]; }); return Math.atan2(dot(q, u), dot(q, e)); } return an(a) - an(b); }); return P.filter(function(p, i){ var r = P[(i + 1) % P.length]; return Math.hypot(p[0] - r[0], p[1] - r[1], p[2] - r[2]) > 1e-6; }); }
    function coupe(P, n, d, sg){ var R = [], i; for (i = 0; i < P.length; i++){ var a = P[i], b = P[(i + 1) % P.length], fa = (dot(n, a) - d) * sg, fb = (dot(n, b) - d) * sg; if (fa >= 0) R.push(a); if (fa * fb < 0){ var u = fa / (fa - fb); R.push(a.map(function(z, j){ return z + (b[j] - z) * u; })); } } return R; }
    /* segment commun à deux plans, dans la boîte */
    function trace(P, n, d){ var R = []; P.forEach(function(a, i){ var b = P[(i + 1) % P.length], fa = dot(n, a) - d, fb = dot(n, b) - d; if (fa * fb < 0){ var u = fa / (fa - fb); R.push(a.map(function(z, j){ return z + (b[j] - z) * u; })); } }); return R.length === 2 ? R : null; }
    function accolade(ctx, x, y0, y1){ var y = (y0 + y1) / 2; D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + 11, y0); ctx.bezierCurveTo(x + 1, y0, x + 9, y - 6, x, y); ctx.bezierCurveTo(x + 9, y + 6, x + 1, y1, x + 11, y1); ctx.stroke(); ctx.restore(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, f2 = function(v){ return D.nz(v, 2); }, f3 = function(v){ return D.nz(v, 3); }, un = Math.abs(m - 1) < 1e-6, mu = Math.abs(m + 1) < 1e-6, X = un || mu ? null : [(m - 2) / (m - 1), 1 / (m - 1), 0], dedans = X && X.every(function(v, i){ return Math.abs(v) <= BX[i]; }), d = det(m);
      var calme = !on || t >= 3.2 && t < 6.9 || t >= 9.6 && t < 13.9 || t >= 17 && t < 21.3 || t >= 23, su = !on || t >= 3.2; M.page(ctx, W, H); var sx = X ? "(" + f2(X[0]) + " ; " + f2(X[1]) + " ; 0)" : "";
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["*m* = " + f2(m) + " : "], [un ? "aucune solution" : mu ? "une infinité" : "une solution", "RO"]], un ? TI[3][2] : mu ? TI[5][2] : dedans ? ["les trois plans se coupent en un seul point", "les trois plans se coupent en un point"] : ["un seul point commun, mais il sort du dessin", "le point commun sort du dessin"]);
      /* le système et son déterminant */
      var s = mob ? 20.5 : 25, y1 = 104, dy = mob ? 30 : 32, xs = mob ? 22 : 34, L = [["*x* + *y* + *z* = 1", 0], ["*x* + *m* *y* + *z* = 2", 1], ["*x* + *y* + *m*^{2}*z* = 1", 2]]; accolade(ctx, xs, y1 - 15, y1 + 2 * dy + 15); L.forEach(function(q, i){ M.T(ctx, q[0], xs + 19, y1 + i * dy, {s:s, c:CO[i]}); });
      var xd = mob ? 190 : 282, sd = mob ? 18.5 : 23; M.T(ctx, "*D* = (*m* − 1)^{2}(*m* + 1)", xd, y1, {s:sd, mx:W - xd - 12}); M.T(ctx, "*D*" + (Math.abs(d - +d.toFixed(2)) < 1e-9 ? " = " : " ≈ ") + D.nz(d, 2), xd, y1 + dy, {s:sd * 1.06, c:Math.abs(d) < 1e-9 ? "RO" : "EN", st:Math.abs(d) < 1e-9 ? "b" : ""});
      M.T(ctx, !su ? "solution : ?" : !calme ? "" : un ? "aucun point commun" : mu ? "(3/2 − *t* ; −1/2 ; *t*)" : sx, xd, y1 + 2 * dy, {s:sd, c:su ? "RO" : "GR", mx:W - xd - 12});
      /* les trois plans */
      var ya = 200, yb = H - 96, ps = psi + orb[0] + (on ? 0 : 0.10 * Math.sin(T0 * 0.5)), th = D.clamp(0.36 + orb[1], 0.02, 1.2), cp = Math.cos(ps), sp = Math.sin(ps), ct = Math.cos(th), st = Math.sin(th), dia = Math.hypot(BX[0], BX[1]), S0 = Math.min((W - 30) / (2 * dia), (yb - ya) / (2 * (BX[2] * ct + dia * st))), CX = W / 2, CY = (ya + yb) / 2;
      function P2(p){ return [CX + S0 * (p[0] * cp + p[1] * sp), CY - S0 * (p[2] * ct + (-p[0] * sp + p[1] * cp) * st)]; } function prof(p){ return (-p[0] * sp + p[1] * cp) * ct - p[2] * st; }
      var K = []; [-1, 1].forEach(function(a){ [-1, 1].forEach(function(b){ [-1, 1].forEach(function(e){ K.push([a * BX[0], b * BX[1], e * BX[2]]); }); }); });
      function aretes(avant){ for (var i = 0; i < 8; i++) for (var j = i + 1; j < 8; j++){ var n = 0, q, z; for (q = 0; q < 3; q++) if (K[i][q] !== K[j][q]) n++; if (n !== 1) continue; z = K.filter(function(p){ return prof(p) < prof(K[i]) - 1e-9 || prof(p) < prof(K[j]) - 1e-9; }); var loin = Math.max.apply(null, K.map(prof)), der = Math.abs(prof(K[i]) - loin) < 1e-9 || Math.abs(prof(K[j]) - loin) < 1e-9; if (der === !avant) M.line(ctx, [P2(K[i]), P2(K[j])], M.pale(ctx, "GR", 0.72), 1, der ? [4, 4] : null); } }
      aretes(false);
      var E = [[[1, 1, 1], 1], [[1, m, 1], 2], [[1, 1, m * m], 1]], col = Math.exp(-Math.pow((Math.abs(m) - 1) / 0.035, 2)), PP = E.map(function(e){ return plan(e[0], e[1]); });
      if (col > 0.01 && PP[2].length){ var g = [0, 0, 0]; PP[2].forEach(function(p){ for (var i = 0; i < 3; i++) g[i] += p[i] / PP[2].length; }); PP[2] = PP[2].map(function(p){ return p.map(function(z, i){ return g[i] + (z - g[i]) * (1 - 0.24 * col); }); }); }
      var F = []; PP.forEach(function(P, i){ var Z = [P]; E.forEach(function(e, j){ if (j === i || (i !== 1 && j !== 1 && col > 0.5)) return; var R = []; Z.forEach(function(q){ [1, -1].forEach(function(sg){ var r = coupe(q, e[0], e[1], sg); if (r.length > 2) R.push(r); }); }); if (R.length) Z = R; }); Z.forEach(function(q){ if (q.length < 3) return; var g = [0, 0, 0]; q.forEach(function(p){ for (var j = 0; j < 3; j++) g[j] += p[j] / q.length; }); F.push([prof(g) - i * 1e-4 - (i === 2 ? 0.02 * col : 0), q, i]); }); });
      /* axes, sous les plans */
      var noms = []; [["*x*", [3.2, 0, 0]], ["*y*", [0, 3.2, 0]], ["*z*", [0, 0, 2.35]]].forEach(function(q){ var o = P2([0, 0, 0]), e = P2(q[1]), l = Math.hypot(e[0] - o[0], e[1] - o[1]); if (l < 12) return; M.fl(ctx, o[0], o[1], e[0], e[1], "GR", 1.3, 8); noms.push([q[0], e[0] + (e[0] - o[0]) / l * 11, e[1] + (e[1] - o[1]) / l * 11]); });
      F.sort(function(a, b){ return b[0] - a[0]; }); D.raw(ctx, function(){ F.forEach(function(f){ ctx.beginPath(); f[1].forEach(function(p, i){ var q = P2(p); ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.save(); ctx.globalAlpha *= 0.86; ctx.fillStyle = M.pale(ctx, CO[f[2]], D.dk(ctx) ? 0.5 : 0.6).slice(1); ctx.fill(); ctx.restore(); }); });
      PP.forEach(function(P, i){ if (P.length > 2) M.line(ctx, P.concat([P[0]]).map(P2), CO[i], 1.9); });
      [[0, 1], [1, 2], [0, 2]].forEach(function(z){ if (z[0] === 0 && z[1] === 2 && col > 0.3) return; var r = PP[z[0]].length ? trace(PP[z[0]], E[z[1]][0], E[z[1]][1]) : null; if (r && !mu) M.line(ctx, r.map(P2), M.pale(ctx, "EN", 0.35), 1.3); });
      aretes(true); noms.forEach(function(q){ M.T(ctx, q[0], q[1], q[2], {s:17, c:"GR", a:"center"}); });
      /* la solution, en rouge */
      if (mu){ var r = [[1.5 + BX[2], -0.5, -BX[2]], [1.5 - BX[2], -0.5, BX[2]]]; r[0] = [BX[0], -0.5, 1.5 - BX[0]]; var A1 = P2(r[0]), B1 = P2(r[1]); M.line(ctx, [A1, B1], "RO", 4.6); var uu = (T0 * 0.22) % 1, q1 = P2([D.lerp(r[0][0], r[1][0], uu), -0.5, D.lerp(r[0][2], r[1][2], uu)]); M.pt(ctx, q1[0], q1[1], "RO", 6); }
      else if (dedans){ var q0 = P2(X); M.cercle(ctx, q0[0], q0[1], 11 + 3 * Math.sin(T0 * 3), "RO", 1.4); M.pt(ctx, q0[0], q0[1], "RO", 6.5); }
      /* droite graduée de m */
      var yA = H - 50, xa = mob ? 34 : 60, xb = W - xa, xm = function(v){ return D.lerp(xa, xb, (v + 3) / 6); }; G.A = {y:yA, iv:function(x){ return (x - xa) / (xb - xa) * 6 - 3; }}; M.fl(ctx, xa - 12, yA, xb + 18, yA, "EN", 1.5, 9); [-3, -2, -1, 0, 1, 2, 3].forEach(function(v){ var cr = Math.abs(v) === 1; M.line(ctx, [[xm(v), yA - 5], [xm(v), yA + 5]], cr ? "RO" : "EN", cr ? 2.6 : 1.3); M.T(ctx, D.fx(v, 0), xm(v), yA + 23, {s:16, c:cr ? "RO" : "GR", a:"center", st:cr ? "b" : ""}); });
      M.line(ctx, [[xm(0), yA], [xm(m), yA]], "EN", 3.4); var px = xm(m); if (on) M.pt(ctx, px, yA, "EN", 8); else M.poi(ctx, px, yA, "EN", 8, T0); M.T(ctx, "*m* = " + f2(Math.round(m * 20) / 20), D.clamp(px, 52, W - 52), yA - 25, {s:21, a:"center", st:""});
      V.end();
      ro.set(0, D.nz(d, 3)); ro.set(1, !su ? "?" : un ? "aucune solution" : mu ? "une infinité (droite)" : "une seule solution"); ro.set(2, !su ? "?" : un ? "aucune" : mu ? "(3/2 − t ; −1/2 ; t)" : "(" + f3(X[0]) + " ; " + f3(X[1]) + " ; 0)");
      nt(!su ? "Chaque équation est un plan : le bleu ne bouge pas, l'orange et le vert pivotent quand m change." : un ? "m = 1 : les trois plans sont parallèles. x + y + z = 1 (deux fois) et x + y + z = 2 se contredisent : aucun point commun." : mu ? "m = −1 : les plans 1 et 3 sont confondus ; avec le 2e on trouve y = −1/2 et x + z = 3/2, toute une droite de solutions." : "D ≠ 0 : une seule solution. Vérifie dans la 2e équation : x + m·y + z = " + (on && !calme ? "2" : f3(X[0]) + (m * X[1] < 0 ? " − " : " + ") + f3(Math.abs(m * X[1])) + " + 0" + (Math.abs(+X[0].toFixed(3) + +(m * X[1]).toFixed(3) - 2) < 1e-9 && Math.abs(X[0] - +X[0].toFixed(3)) < 1e-9 ? " = " : " ≈ ") + "2") + ".", un ? "warn" : ""); }
    k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else psi += ((Math.abs(m - 1) < 0.02 ? 0.29 : m < -0.7 ? -0.1 : 0.16) - psi) * Math.min(1, dt * 3); render(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c06-parametre> */

/* <v8 m6-c06-melange> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : trois silos de grenaille, une cuve sur sa balance ; chaque jauge du bas est une équation du système */
var Q = D.Q, H = 620;
SFA.sim({
  id:"m6-c06-melange", ch:"c06", tag:"Modélisation",
  titre:"Fabriquer un alliage avec trois fournisseurs",
  resume:"Trois silos, une cuve, trois jauges à remplir : chaque métal donne une équation, et le système donne les kilogrammes de A, de B et de C.",
  but:"Un alliage contient du cuivre, du zinc et de l'étain ; trois alliages A, B et C sont disponibles (compositions inventées pour l'exemple). Glisse les repères des jauges pour choisir la recette : le système 3 × 3 donne les masses a, b et c à prendre dans chaque silo. Glisse la maquette pour la tourner.",
  aRetenir:"Mettre en équation : une équation par métal (cuivre, zinc, étain) et trois inconnues (a, b, c : les kilogrammes de A, de B et de C). En additionnant les trois équations, on retrouve a + b + c = masse totale. La solution n'est réalisable que si a, b et c sont positifs ou nuls : on ne peut pas « retirer » du B.",
  piege:"Une solution mathématique n'est pas toujours une solution physique : si une inconnue est négative, le système a bien une solution, mais le mélange est impossible à fabriquer.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c);
    var AL = [[0.6, 0.3, 0.1], [0.2, 0.5, 0.3], [0.1, 0.2, 0.7]], NM = ["A", "B", "C"], ab = ["a", "b", "c"], MET = ["cuivre", "zinc", "étain"], CM = ["#d9650f", "#1f5fbf", "#1f7a4d"];
    var cu = k.slider("Cuivre demandé", 5, 90, 1, 35, "%", function(){ stop(0); }), zn = k.slider("Zinc demandé", 5, 90, 1, 30, "%", function(){ stop(1); }), mass = k.slider("Masse à fabriquer", 50, 200, 10, 100, "kg", function(){ stop(); });
    var vers = {on:false, t:0}; k.button("Verser la recette", function(){ stop(); if (resout(st.cu, st.zn).some(function(v){ return v < -5e-4; })) return; vers.on = true; vers.t = 0; }, true);
    var demo = D.demo(k, function(){ mass.set(100); vers.on = false; orb.remet(); drive(0); }), ro = k.readouts(["Étain (calculé)", "Alliage A", "Alliage B", "Alliage C"]), nt = D.note(k);
    var st = {cu:35, zn:30, f:1, vide:0, su:true};
    function stop(q){ if (demo.on){ if (q !== 0) cu.set(Math.round(st.cu)); if (q !== 1) zn.set(Math.round(st.zn)); } if (+cu.value + +zn.value > 95){ if (q === 1) cu.set(95 - zn.value); else zn.set(95 - cu.value); } demo.stop(); vers.on = false; lire(); }
    function lire(){ st.cu = +cu.value; st.zn = +zn.value; st.vide = 0; st.su = true; st.f = 1; }
    /* système 3 × 3 résolu par les déterminants (règle de Cramer) ; fractions de la masse totale */
    function det(m){ return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]); }
    function resout(p, q){ var t = [p / 100, q / 100, 1 - (p + q) / 100], M = [0, 1, 2].map(function(i){ return AL.map(function(a){ return a[i]; }); }), d = det(M); return [0, 1, 2].map(function(j){ return det(M.map(function(r, i){ var s = r.slice(); s[j] = t[i]; return s; })) / d; }); }
    /* ---- démo ---- */
    var z = D.ease;
    function drive(t){ st.cu = D.lerp(35, 30, z(D.u(t, 17.4, 19))); st.zn = D.lerp(30, 10, z(D.u(t, 17.4, 19)));
      st.f = D.u(t, 1.2, 8.7); st.vide = D.u(t, 17.4, 19.2); st.su = t >= 9 && t < 17.3 || t >= 20; cu.set(Math.round(st.cu)); zn.set(Math.round(st.zn)); }
    var TI = [[0, "Peut-on fabriquer tous les alliages ?"],
      [3.4, "On verse A, puis B, puis C"],
      [9, [["46,4", "#10305c"], [" + "], ["17,9"], [" + "], ["35,7"], [" = 100 kg"]], ["chaque métal atteint son repère rouge : 35, 30 et 35 kg", "chaque métal atteint son repère rouge"]],
      [13.2, "Trois métaux, trois équations", ["trois inconnues : les kilos de A, de B et de C", "trois inconnues : kilos de A, B et C"]],
      [17.3, "On demande seulement 10 % de zinc"],
      [20, [["Non : il faudrait "], ["−50 kg de B", "#c8372d"]], ["A, B et C contiennent déjà tous au moins 20 % de zinc", "ils ont tous au moins 20 % de zinc"]]];
    /* ---- gestes : repères des jauges, maquette ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = null; (G.h || []).forEach(function(r){ if (p.x > r.L - 16 && p.x < r.R + 16 && Math.abs(p.y - r.y) < 17) h = r; }); if (orb.geste(type, p, !!h || p.y > 424 || !!drag)) return;
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < 424 ? "grab" : "default"; return; } if (type === "down" && h){ stop(); drag = h; }
      if (drag && (type === "down" || type === "drag")){ var v = Math.round(D.clamp((p.x - drag.L) / (drag.R - drag.L), 0, 1) * drag.max * 100), o = drag.i === 0 ? zn : cu, s = drag.i === 0 ? cu : zn; if (drag.i < 2) s.set(D.clamp(v, 5, 95 - o.value)); else zn.set(D.clamp(100 - v - cu.value, 5, 95 - cu.value)); lire(); } if (type === "up") drag = null; });
    /* ---- grenaille : billes préparées une seule fois, une couleur par métal ---- */
    var SP = {}; function bille(x, px, py, R, i, dk){ var key = i + (dk ? "n" : "j"), s = SP[key], g, m, q; if (!s){ s = SP[key] = document.createElement("canvas"); s.width = s.height = 40; g = s.getContext("2d"); q = dk ? D.shade(["#e07f38", "#4a86e0", "#3aa873"][i], 0) : ["#e5803a", "#3f7fd6", "#35996a"][i]; m = g.createRadialGradient(14, 12, 1, 19, 19, 19); m.addColorStop(0, "#ffffff"); m.addColorStop(0.22, D.shade(q, 0.35)); m.addColorStop(0.65, q); m.addColorStop(1, D.shade(q, -0.42)); g.fillStyle = m; g.beginPath(); g.arc(20, 20, 19, 0, 6.2832); g.fill(); } x.drawImage(s, px - R, py - R, 2 * R, 2 * R); }
    function metal(r, j, f){ var u = (r * 0.7548776662 + j * 0.5698402910 + 0.31) % 1; return u < f[0] ? 0 : u < f[0] + f[1] ? 1 : 2; }
    /* tas de billes dans un cylindre : paroi avant puis dessus ; rang(k) = composition de la rangée k */
    var PB = 0.056, DZ = 0.050;
    function tas(x, Y, a, b, c0, r, h, rang, dec, dk, vu){ if (h < 0.01) return; var N = Math.round(6.2832 * r / PB), R = PB * 0.56 * Y.S * 1.16, nr = Math.max(1, Math.round(h / DZ)), i, j, q, L = []; dec = dec || 0; var p0 = Y.I(a, b, c0), p1 = Y.I(a, b, c0 + h), rx = r * Y.rx, ry = r * Y.ry;
      x.save(); x.beginPath(); x.ellipse(p0[0], p0[1], rx * 1.03, ry * 1.03, 0, 0, Math.PI); x.lineTo(p1[0] - rx * 1.03, p1[1] - R * 0.4); x.ellipse(p1[0], p1[1] - R * 0.4, rx * 1.03, ry * 1.03, 0, Math.PI, 6.2832); x.closePath(); x.fillStyle = dk ? "#1c2a40" : "#6d5a4c"; x.fill();
      var s0 = Math.floor(dec / DZ), fr = dec / DZ - s0; x.clip(); for (i = 0; i <= nr; i++){ var zz = c0 + (i - fr + 0.5) * DZ, rk = i + s0; if (zz > c0 + h) break; for (j = 0; j < N; j++){ var th = (j + (rk % 2) * 0.5) * 6.2832 / N, ca = Math.cos(th), sa = Math.sin(th); if (Y.prof(ca, sa) < -0.06) continue; q = Y.I(a + ca * r * 0.95, b + sa * r * 0.95, zz); bille(x, q[0], q[1], R, metal(rk, j, rang(rk)), dk); } } x.restore();
      for (j = 0; j < Math.round(Math.pow(r / PB, 2) * 3.4); j++){ var rr = r * 0.97 * Math.sqrt((j + 0.5) / Math.round(Math.pow(r / PB, 2) * 3.4)), te = j * 2.39996; L.push([a + rr * Math.cos(te), b + rr * Math.sin(te), j]); } L.sort(function(m, n){ return Y.prof(m[0], m[1]) - Y.prof(n[0], n[1]); }); L.forEach(function(m){ q = Y.I(m[0], m[1], c0 + h + (1 - Math.hypot(m[0] - a, m[1] - b) / r) * (vu || 0)); bille(x, q[0], q[1], R, metal(97 + nr + s0, m[2], rang(nr + s0 - 1)), dk); }); }
    function verre(x, Y, a, b, c0, r, h, dk){ var p = Y.I(a, b, c0), q = Y.I(a, b, c0 + h), rx = r * Y.rx, ry = r * Y.ry; x.save(); x.fillStyle = D.lin(x, p[0] - rx, 0, p[0] + rx, 0, [[0, "rgba(40,80,130,.20)"], [0.14, "rgba(255,255,255,.34)"], [0.3, "rgba(255,255,255,.05)"], [0.8, "rgba(255,255,255,.02)"], [1, "rgba(30,60,110,.24)"]]); x.beginPath(); x.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); x.lineTo(q[0] - rx, q[1]); x.ellipse(q[0], q[1], rx, ry, 0, Math.PI, 0, true); x.closePath(); x.fill(); x.strokeStyle = dk ? "#8fb0dc" : "#4f7096"; x.lineWidth = 1.6; x.beginPath(); x.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); x.moveTo(p[0] - rx, p[1]); x.lineTo(q[0] - rx, q[1]); x.moveTo(p[0] + rx, p[1]); x.lineTo(q[0] + rx, q[1]); x.stroke(); x.beginPath(); x.ellipse(q[0], q[1], rx, ry, 0, 0, 6.2832); x.lineWidth = 2.6; x.strokeStyle = dk ? "#b9d2f2" : "#3e5f86"; x.stroke(); x.restore(); }
    function fondv(x, Y, a, b, c0, r, h, dk){ var p = Y.I(a, b, c0), q = Y.I(a, b, c0 + h), rx = r * Y.rx, ry = r * Y.ry; x.save(); x.fillStyle = dk ? "rgba(60,90,135,.55)" : "rgba(226,238,250,.86)"; x.beginPath(); x.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); x.lineTo(q[0] - rx, q[1]); x.ellipse(q[0], q[1], rx, ry, 0, Math.PI, 6.2832); x.closePath(); x.fill(); x.restore(); }
    /* positions */
    var PS = [[-0.95, 0.35], [-0.3, -0.3], [0.35, -0.95]], RS = 0.245, ZO = 0.86, ZS = 1.02, HS = 0.50, PC = [0.20, 0.20], RC = 0.40, HC = 0.72, ZC = 0.10;
    function silo(x, Y, i, pris, flux, dk){ var a = PS[i][0], b = PS[i][1], ac = dk ? "#7d93b3" : "#8a9bb0", j; Y.ombre(x, a, b, RS * 1.15, 0.24);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function(s){ Y.tige(x, [a + s[0] * 0.19, b + s[1] * 0.19, 0], [a + s[0] * 0.16, b + s[1] * 0.16, ZS], 0.030, ac); }); [0.34].forEach(function(h){ Y.tige(x, [a - 0.18, b + 0.18, h], [a + 0.18, b + 0.18, h], 0.018, ac); Y.tige(x, [a + 0.18, b - 0.18, h], [a + 0.18, b + 0.18, h], 0.018, ac); });
      /* trémie conique */
      var p = Y.I(a, b, ZS), q = Y.I(a, b, ZO), rx = RS * Y.rx, ry = RS * Y.ry, e = 0.30; x.save(); x.fillStyle = D.lin(x, p[0] - rx, 0, p[0] + rx, 0, [[0, D.shade(ac, 0)], [0.3, D.shade(ac, 0.55)], [0.65, D.shade(ac, 0.1)], [1, D.shade(ac, -0.35)]]); x.beginPath(); x.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); x.lineTo(q[0] - rx * e, q[1]); x.ellipse(q[0], q[1], rx * e, ry * e, 0, Math.PI, 0, true); x.closePath(); x.fill(); x.restore();
      Y.cyl(x, a, b, ZS - 0.02, RS * 1.04, 0.03, ac); fondv(x, Y, a, b, ZS, RS, HS + 0.06, dk); tas(x, Y, a, b, ZS, RS * 0.97, HS * (1 - pris / 240), function(){ return AL[i]; }, pris / 240 * HS * (flux ? 1 : 1), dk, 0.03); verre(x, Y, a, b, ZS, RS, HS + 0.06, dk); }
    function goulotte(x, Y, i, flux, dk){ var a = PS[i][0], b = PS[i][1], ux = PC[0] - a, uy = PC[1] - b, L = Math.hypot(ux, uy), A = [a, b, ZO], B = [PC[0] - ux / L * 0.16, PC[1] - uy / L * 0.16, HC + ZC + 0.05], ac = dk ? "#8fa5c4" : "#9fb0c4"; Y.tige(x, A, B, 0.10, ac); if (flux){ for (var j = 0; j < 9; j++){ var u = (j / 9 + T0 * 1.3) % 1, q = Y.I(D.lerp(A[0], B[0], u), D.lerp(A[1], B[1], u), D.lerp(A[2], B[2], u) + 0.045); bille(x, q[0], q[1], PB * 0.56 * Y.S * 1.16, metal(j, 3 + i, AL[i]), dk); } } var q2 = Y.I(B[0], B[1], B[2]); D.disc(x, q2[0], q2[1], 0.047 * Y.S, D.shade(ac, -0.35)); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), M = +mass.value, x = resout(st.cu, st.zn), sn = 100 - st.cu - st.zn, neg = x.some(function(v){ return v < -5e-4; }), su = on ? st.su : !vers.on;
      var xr = on && t >= 17.3 ? resout(35, 30) : x; /* ce qui est déjà dans la cuve */ var ok = !xr.some(function(v){ return v < -5e-4; }), kg = xr.map(function(v){ return ok ? Math.max(0, v) * M : 0; });
      /* part versée de chaque alliage, l'un après l'autre */
      var vf = on ? st.f : vers.on ? D.u(vers.t, 0.2, 6.4) : 1, tot = kg[0] + kg[1] + kg[2], pv = vf * tot, fl = -1, r = 0, mis = kg.map(function(m, i){ var w = D.clamp(pv - r, 0, m); if (vf > 0 && vf < 1 && pv > r && pv < r + m) fl = i; r += m; return w; }), plein = mis[0] + mis[1] + mis[2], reste = 1 - (on ? st.vide : 0); var jauge = mis.map(function(m){ return m * reste; }), enc = plein * reste;
      Q.fond(ctx, c.W, c.H); var F1 = function(v){ return D.fx(v, 1); };
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (vers.on) Q.head(ctx, W, fl >= 0 ? "On verse " + NM[fl] : "On verse la recette", null); else if (neg){ var bad = x.indexOf(Math.min.apply(null, x)); Q.head(ctx, W, [["Impossible : "], [F1(x[bad] * M) + " kg de " + NM[bad], "#c8372d"]], ["le système a une solution, mais on ne peut pas retirer de l'alliage", "on ne peut pas retirer de l'alliage"]); } else Q.head(ctx, W, F1(x[0] * M) + " + " + F1(x[1] * M) + " + " + F1(x[2] * M) + " = " + D.fx(M, 0) + " kg", ["kilos de A, de B et de C : chaque métal atteint son repère", "kilos de A, de B et de C"]);
      var SS = Math.min((W - 16) / 3.62, 104), CY = 319, coins = [[-1.25, -1.25, 0], [0.78, -1.25, 0], [0.78, 0.78, -0.16], [-1.25, 0.78, -0.16]].concat(PS.map(function(p){ return [p[0], p[1], ZS + HS + 0.42]; })), Y = Q.cadre(SS, W * 0.5, CY, dk, orb, coins, W, 80, 416);
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d", function(x2){ Y.socle(x2, -1.25, 0.78, -1.25, 0.78, {sol:"beton", ep:0.14}); });
        Y.trie(ctx, PS.map(function(p, i){ return [p[0], p[1], function(){ silo(ctx, Y, i, mis[i] * (on ? reste : 1), fl === i, dk); }]; }).concat([[PC[0], PC[1], function(){
          /* balance */
          Y.ombre(ctx, PC[0], PC[1], 0.5, 0.26); Y.boite(ctx, PC[0] - 0.43, PC[1] - 0.43, 0, 0.86, 0.86, ZC - 0.02, dk ? ["#31496d", "#1b2c47", "#22385a"] : ["#eef3f9", "#3c5068", "#4d637e"]); Y.cyl(ctx, PC[0], PC[1], ZC - 0.02, RC * 1.04, 0.02, dk ? "#8fa5c4" : "#aebccd");
          /* cuve : couches A, B, C telles qu'elles ont été versées */
          fondv(ctx, Y, PC[0], PC[1], ZC, RC, HC, dk); var hz = enc / 200 * 0.78, hh = plein / 200 * 0.78; if (enc > 0.5) tas(ctx, Y, PC[0], PC[1], ZC, RC * 0.96, hz, function(rk){ var m = (rk + 0.5) * DZ / 0.78 * 200; return m < mis[0] ? AL[0] : m < mis[0] + mis[1] ? AL[1] : mis[2] > 0 ? AL[2] : mis[1] > 0 ? AL[1] : AL[0]; }, hh - hz, dk, 0.05);
          if (fl >= 0) for (var j = 0; j < 7; j++){ var u = (j / 7 + T0 * 1.9) % 1, zt = D.lerp(ZC + HC + 0.04, ZC + hz + 0.05, u * u); var q = Y.I(PC[0] + 0.03 * Math.sin(j * 5), PC[1] + 0.03 * Math.cos(j * 7), zt); bille(ctx, q[0], q[1], PB * 0.56 * Y.S * 1.16, metal(j, 7, AL[fl]), dk); }
          verre(ctx, Y, PC[0], PC[1], ZC, RC, HC, dk); }]]));
        PS.forEach(function(p, i){ goulotte(ctx, Y, i, fl === i, dk); });
      });
      /* étiquettes : une par silo, et la balance */
      PS.forEach(function(p, i){ var q = Y.I(p[0], p[1], ZS + HS + 0.06), val = su ? F1(x[i] * M) + " kg" : "? kg"; Q.tag(ctx, q[0], q[1] - 30, [[NM[i] + " : " + val, su && x[i] < -5e-4 ? "#c8372d" : "#10305c", mob ? 14 : 15.5]], q[0], q[1] - 6, W); });
      var qb = Y.I(PC[0], PC[1] + 0.43, 0.04); Q.tag(ctx, qb[0] - SS * 0.66, qb[1] + SS * 0.16, [["balance : " + D.fx(enc, 0) + " kg", "#10305c", 14]], qb[0] - 2, qb[1] + 2, W); if (!SFA.studio) orb.conseil(ctx, W - 98, 402, T0);
      /* carte : une jauge par métal, une équation par jauge */
      var y0 = 424, x0 = 12, w0 = W - 24; Q.carte(ctx, x0, y0, w0, H - y0 - 12); var L = x0 + 62, R = x0 + w0 - 62, mx = 0.75, tg = [st.cu, st.zn, sn], al3 = on && t >= 13.2 && t < 17.3; if (Math.max.apply(null, tg) > 72) mx = 1; G.h = [];
      var X = function(v){ return L + D.clamp(v / (mx * M), 0, 1) * (R - L); };
      [0, 1, 2].forEach(function(i){ var y = y0 + 40 + i * 53, hb = 17, cc = CM[i], a = 0, lo = Math.min(AL[0][i], AL[1][i], AL[2][i]), hi = Math.max(AL[0][i], AL[1][i], AL[2][i]), vis = tg[i] / 100 * M;
        D.T(ctx, MET[i], L - 9, y, {s:14, w:800, c:cc, a:"right"});
        D.raw(ctx, function(){ ctx.save(); D.rr(ctx, L, y - hb / 2, R - L, hb, 5); ctx.fillStyle = dk ? "#22324c" : "#e6ebf2"; ctx.fill(); ctx.clip(); jauge.forEach(function(m, j){ var d = m * AL[j][i], xa = X(a), xb = X(a + d); ctx.fillStyle = D.shade(dk ? D.nt(ctx, cc) : cc, [0, 0.20, 0.40][j]); ctx.fillRect(xa, y - hb / 2, xb - xa, hb); a += d; }); ctx.restore(); });
        /* lettres dans les morceaux assez larges */
        a = 0; jauge.forEach(function(m, j){ var d = m * AL[j][i], xa = X(a), xb = X(a + d); if (xb - xa > 15 && Math.abs((xa + xb) / 2 - X(tg[i] / 100 * M)) > 13) D.raw(ctx, function(){ D.T(ctx, NM[j], (xa + xb) / 2, y + 0.5, {s:13, w:800, c:dk ? "#0e1a2e" : j === 2 ? "#15202f" : "#ffffff"}); }); a += d; });
        /* repère de la recette, à glisser */
        var xt = X(vis), bad = tg[i] < lo * 100 - 0.01 || tg[i] > hi * 100 + 0.01; if (bad && su){ D.line(ctx, [[xt, y], [X((tg[i] < lo * 100 ? lo : hi) * M), y]], D.RED, 2.4, [4, 3]); }
        D.line(ctx, [[xt, y - 12], [xt, y + 12]], "#c8372d", 3); if (!on && i < 2) D.appel(ctx, xt, y, 8, "#c8372d", T0); if (!on || i < 2) D.dot(ctx, xt, y, "#c8372d", 6); G.h.push({i:i, L:L, R:R, y:y, max:mx});
        D.T(ctx, D.fx(vis, on || Math.abs(vis - Math.round(vis)) < 1e-9 ? 0 : 1) + " kg", R + 8, y, {s:14, w:800, c:D.RED, a:"left"});
        /* l'équation, au-dessus de sa jauge */
        var co = AL.map(function(q){ return D.nz(q[i], 1); }); D.seg(ctx, [[co[0] + "a + " + co[1] + "b + " + co[2] + "c = ", al3 || !on ? D.INK : D.MUT], [D.fx(vis, on || Math.abs(vis - Math.round(vis)) < 1e-9 ? 0 : 1), al3 || !on ? D.RED : D.MUT]], L, y - 21, mob ? 14 : 15, "left", al3 ? 900 : 800);
        if (bad && su) D.T(ctx, (tg[i] < lo * 100 ? "minimum " : "maximum ") + D.fx((tg[i] < lo * 100 ? lo : hi) * 100, 0) + " %", tg[i] < lo * 100 ? R - 7 : L + 7, y + 0.5, {s:13.5, w:800, c:D.RED, a:tg[i] < lo * 100 ? "right" : "left"}); });
      V.end();
      ro.set(0, D.fx(sn, 0) + " %"); x.forEach(function(v, i){ ro.set(i + 1, su ? "<span style='color:" + (v < -5e-4 ? "#b42318" : "inherit") + "'>" + F1(v * M) + " kg</span>" : "?"); });
      nt(!su ? "Une équation par métal. Une bille de couleur représente un même petit morceau de métal : orange cuivre, bleu zinc, vert étain." : neg ? "Une masse est négative : le système a une solution, mais ce mélange est impossible à fabriquer avec ces trois alliages." : "a, b, c : kilos de A, B, C. Zinc : 0,3 × " + F1(x[0] * M) + " + 0,5 × " + F1(x[1] * M) + " + 0,2 × " + F1(x[2] * M) + " ≈ " + D.nz(st.zn * M / 100, 1) + " kg.", su && neg ? "warn" : ""); }
    k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (vers.on){ vers.t += dt; if (vers.t > 6.8) vers.on = false; } if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c06-melange> */
