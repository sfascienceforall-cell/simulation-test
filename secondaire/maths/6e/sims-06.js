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

SFA.sim({
  id:"m6-c06-parametre", ch:"c06", tag:"Paramètre · 6 h",
  titre:"Un paramètre m : quand le système change de nature",
  resume:"Fais glisser m : déterminant, solution unique, droite de solutions ou système impossible, avec les trois plans dans l'espace.",
  but:"Système : x + y + z = 1 ; x + m·y + z = 2 ; x + y + m²·z = 1. Fais glisser m (curseur, ou point sur la courbe de D(m)) et repère les valeurs critiques où le déterminant s'annule : les trois plans changent de position.",
  aRetenir:"Le déterminant des coefficients vaut D(m) = (m − 1)²(m + 1). Si D(m) ≠ 0 : une seule solution, ici ((m − 2)/(m − 1) ; 1/(m − 1) ; 0). Aux valeurs critiques m = 1 et m = −1, il faut <i>étudier</i> le système : pour m = 1 il est impossible, pour m = −1 il est indéterminé (une droite de solutions). Discussion à paramètre : extension 6 h.",
  piege:"D(m) = 0 ne veut pas dire « pas de solution » : cela veut dire « pas de solution <i>unique</i> ». Il faut vérifier chaque valeur critique séparément, avec le second membre.",
  build:function(k,S){
    var c=M6.canvas(k,1.1,440), P=S.draw.palette;
    var top={ctx:c.ctx,get W(){return c.W;},get H(){return Math.round(c.H*0.62);}}, v=M6.cam3(top,S,{L:4,yaw:-0.7,pitch:0.4,dist:8});
    var m=k.slider("Paramètre m",-3,3,0.25,0,"",null);
    var ro=k.readouts(["Déterminant D","Nature","Solution (x ; y ; z)"]);
    var nt=k.note("","ok"), g=null;
    function D(x){return (x-1)*(x-1)*(x+1);}
    k.draw(function(){
      c.clear(); var M=m.value, ctx=c.ctx, W=c.W, H=c.H, fs=M6.fs(c,12), h1=top.H;
      v.box({ticks:false});
      var cols=[P.mat,P.red,P.green], eqs=[[[1,1,1],1],[[1,M,1],2],[[1,1,M*M],1]];
      eqs.forEach(function(e,i){ v.plane(e[0],e[1],cols[i],{alpha:0.16,lw:1.6}); });
      if(Math.abs(M-1)<1e-9) { /* P1 et P3 confondus, P2 parallèle */ }
      if(Math.abs(M+1)<1e-9){ v.seg([1.5,-0.5,0],[-1,0,1],"#13233a",4.2); }
      else if(Math.abs(M-1)>1e-9){ var y=1/(M-1), x=(M-2)/(M-1), X=[x,y,0]; if(v.inBox(X)){ var q=v.dot(X,8,"#13233a"); S.draw.label(c,"solution",q.x+12,q.y+16,{color:P.ink,align:"left",size:fs}); } }
      S.draw.legend(c,[[P.mat,"x + y + z = 1"],[P.red,"x + m·y + z = 2"],[P.green,"x + y + m²·z = 1"]],8,8);
      v.hint("Glisse pour tourner");
      ctx.save(); ctx.translate(0,h1+4); var sub={W:W,H:H-h1-4,ctx:ctx,clear:c.clear};
      var ax=S.draw.axes(sub,{x0:-3,x1:3,y0:-35,y1:20,xl:"m",yl:"D(m)",stepX:1,stepY:10,b:26});
      S.draw.fn(sub,ax,D,P.mat,3);
      [-1,1].forEach(function(r){ S.draw.dot(sub,ax.X(r),ax.Y(0),5.5,P.amber); S.draw.label(sub,"m = "+S.fmt(r,0),ax.X(r),ax.Y(0)+(r<0?-16:18),{size:fs,color:P.amber}); });
      S.draw.line(sub,ax.X(M),ax.Y(0),ax.X(M),ax.Y(D(M)),P.red,1.4,[4,4]); M6.handle(S,sub,ax.X(M),ax.Y(D(M)),P.red,false,8);
      ctx.restore(); g={ax:ax,y0:h1+4};
      ro.set(0,S.fmt(D(M),3));
      if(Math.abs(M-1)<1e-9){ ro.set(1,"impossible"); ro.set(2,"aucune"); nt.set("m = 1 : les trois plans sont parallèles (même normale) : x + y + z = 1 (deux fois) et x + y + z = 2. Contradiction, aucun point commun.","warn"); }
      else if(Math.abs(M+1)<1e-9){ ro.set(1,"indéterminé (droite)"); ro.set(2,"(3/2 − t ; −1/2 ; t)"); nt.set("m = −1 : les plans 1 et 3 sont confondus (x + y + z = 1) ; avec le 2e on trouve y = −1/2 et x + z = 3/2 : les trois plans se coupent suivant une droite.","ok"); }
      else { var y2=1/(M-1), x2=(M-2)/(M-1); ro.set(1,"solution unique"); ro.set(2,"("+S.fmt(x2,3)+" ; "+S.fmt(y2,3)+" ; 0)"); nt.set("D(m) ≠ 0 : une seule solution, point d'intersection des trois plans. Vérifie avec la 2e équation : x + m·y + z = "+S.fmt(x2+M*y2,3)+"."+(v.inBox([x2,y2,0])?"":" Le point est hors du cube dessiné."),"ok"); }
    });
    var last=null, mdrag=false;
    c.pointer(function(type,p){
      if(!g) return;
      if(type==="down"){ mdrag=p.y>top.H; last=p; }
      if((type==="down"||type==="drag")&&mdrag){ var mv=M6.clamp(g.ax.ix(p.x),-3,3), sn=Math.round(mv*4)/4; if(Math.abs(mv-sn)<0.07) mv=sn; else mv=Math.round(mv*20)/20; m.set(mv); k.redraw(); }
      else if(type==="drag"&&last){ v.yaw+=(p.x-last.x)*0.011; v.pitch=M6.clamp(v.pitch+(p.y-last.y)*0.011,-1.2,1.45); last=p; k.redraw(); }
      if(type==="up") last=null;
    });
  }
});

SFA.sim({
  id:"m6-c06-melange", ch:"c06", tag:"Modélisation · Niche utile",
  titre:"Fabriquer un alliage avec trois fournisseurs",
  resume:"Place ton alliage cible dans le triangle : les quantités à mélanger sont les coordonnées barycentriques.",
  but:"Un alliage contient du cuivre, du zinc et de l'étain. Trois alliages sources A, B, C sont disponibles. Place le point cible dans le triangle (souris ou curseurs) : le système 3×3 donne les kilogrammes de A, B et C à mélanger.",
  aRetenir:"Mettre en équation : une équation par métal (cuivre, zinc, étain) et trois inconnues (kg de A, de B, de C). La solution doit être positive pour être réalisable : on ne peut pas « retirer » du A. Graphiquement, c'est possible seulement si la cible est à l'intérieur du triangle ABC.",
  piege:"Une solution mathématique n'est pas toujours une solution physique : si une inconnue est négative, le système est résolu mais le problème est impossible.",
  build:function(k,S){
    var c=M6.canvas(k,1.0,420), P=S.draw.palette;
    var cu=k.slider("Cuivre dans la cible",5,90,1,35,"%",null), zn=k.slider("Zinc dans la cible",5,90,1,30,"%",null);
    var mass=k.slider("Masse à fabriquer",50,200,10,100,"kg",null);
    var ro=k.readouts(["Étain (calculé)","Alliage A","Alliage B","Alliage C"]);
    var nt=k.note("","ok");
    var Al=[[0.6,0.3,0.1],[0.2,0.5,0.3],[0.1,0.2,0.7]], nm=["A","B","C"];
    var geo=null;
    function pt(g,f){ return {x:f[0]*g.vc.x+f[1]*g.vz.x+f[2]*g.vs.x, y:f[0]*g.vc.y+f[1]*g.vz.y+f[2]*g.vs.y}; }
    function geom(){ var W=c.W,H=c.H, gh=Math.round(H*0.72); return {vc:{x:W/2,y:36},vz:{x:46,y:gh-30},vs:{x:W-46,y:gh-30},gh:gh}; }
    k.draw(function(){
      c.clear(); var ctx=c.ctx, g=geom(), W=c.W, H=c.H, fs=M6.fs(c,12); geo=g;
      var cuf=cu.value/100, znf=zn.value/100, snf=1-cuf-znf;
      ctx.save(); ctx.strokeStyle="#dfe5f0"; ctx.lineWidth=1;
      for(var i=1;i<5;i++){ var f=i/5; [[0,1,2],[1,2,0],[2,0,1]].forEach(function(p){ var a=[0,0,0],b=[0,0,0]; a[p[0]]=f; a[p[1]]=1-f; b[p[0]]=f; b[p[2]]=1-f; var A=pt(g,a),B=pt(g,b); ctx.beginPath(); ctx.moveTo(A.x,A.y); ctx.lineTo(B.x,B.y); ctx.stroke(); }); }
      ctx.fillStyle="#f8fafd"; ctx.beginPath(); ctx.moveTo(g.vc.x,g.vc.y); ctx.lineTo(g.vz.x,g.vz.y); ctx.lineTo(g.vs.x,g.vs.y); ctx.closePath(); ctx.globalCompositeOperation="destination-over"; ctx.fill(); ctx.globalCompositeOperation="source-over";
      ctx.strokeStyle="#13233a"; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(g.vc.x,g.vc.y); ctx.lineTo(g.vz.x,g.vz.y); ctx.lineTo(g.vs.x,g.vs.y); ctx.closePath(); ctx.stroke(); ctx.restore();
      S.draw.text(c,"100 % cuivre",g.vc.x,g.vc.y-16,{size:fs}); S.draw.text(c,"100 % zinc",g.vz.x+14,g.vz.y+18,{size:fs}); S.draw.text(c,"100 % étain",g.vs.x-14,g.vs.y+18,{size:fs});
      var pa=Al.map(function(f){return pt(g,f);});
      ctx.save(); ctx.beginPath(); ctx.moveTo(pa[0].x,pa[0].y); ctx.lineTo(pa[1].x,pa[1].y); ctx.lineTo(pa[2].x,pa[2].y); ctx.closePath(); ctx.fillStyle=S.draw.tint(P.green,0.16); ctx.fill(); ctx.strokeStyle=P.green; ctx.lineWidth=1.8; ctx.stroke(); ctx.restore();
      pa.forEach(function(p,i){ S.draw.dot(c,p.x,p.y,6,P.green); S.draw.label(c,nm[i],p.x+(i===1?-14:(i===2?14:0)),p.y+(i===0?-16:14),{color:P.green,size:fs+1}); });
      var ok=snf>=-1e-9, T=ok?pt(g,[cuf,znf,snf]):null;
      var M=[[Al[0][0],Al[1][0],Al[2][0]],[Al[0][1],Al[1][1],Al[2][1]],[Al[0][2],Al[1][2],Al[2][2]]], t=[cuf*mass.value,znf*mass.value,snf*mass.value];
      function det3(m){ return m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]); }
      var D=det3(M), x=[0,1,2].map(function(j){ var Mj=M.map(function(r,i){ var rr=r.slice(); rr[j]=t[i]; return rr; }); return det3(Mj)/D; });
      ro.set(0,S.fmt(snf*100,0)+" %");
      /* barres : kilogrammes à prendre de chaque alliage */
      var by=g.gh+8, bh=Math.max(14,Math.round((H-by-10)/3)-6), lx=34, rx=W-14, cols=[P.green,P.green,P.green];
      for(i=0;i<3;i++){ var y=by+i*(bh+6), v=ok?x[i]:0, w=(rx-lx)*Math.max(0,v)/Math.max(mass.value,1);
        S.draw.text(c,nm[i],lx-12,y+bh/2,{size:fs+1,color:P.green,weight:800});
        ctx.fillStyle="#eef1f5"; ctx.fillRect(lx,y,rx-lx,bh); ctx.fillStyle=v<-1e-9?P.red:P.green; ctx.fillRect(lx,y,Math.max(0,Math.min(rx-lx,w)),bh);
        if(ok) S.draw.text(c,S.fmt(v,1)+" kg",lx+8,y+bh/2,{size:fs,align:"left",color:w>60?"#fff":P.ink}); }
      if(!ok){ ro.set(1,"—"); ro.set(2,"—"); ro.set(3,"—"); nt.set("Cuivre + zinc dépassent 100 % : l'étain serait négatif. Diminue l'un des deux.","warn"); S.draw.text(c,"cible impossible (étain négatif)",W/2,g.gh/2,{size:fs+1,color:P.red}); return; }
      M6.handle(S,c,T.x,T.y,P.red,false,9); S.draw.label(c,"cible",T.x+16,T.y-14,{size:fs,color:P.red,align:"left"});
      for(i=0;i<3;i++) ro.set(i+1,"<span style='color:"+(x[i]<-1e-9?"#b42318":"inherit")+"'>"+S.fmt(x[i],1)+" kg</span>");
      var neg=x.some(function(z){return z<-1e-9;});
      if(neg) nt.set("Une quantité est négative : la cible est en dehors du triangle ABC, ce mélange est impossible avec ces trois alliages.","warn");
      else nt.set("Réalisable : A + B + C = "+S.fmt(x[0]+x[1]+x[2],1)+" kg. Vérifie le cuivre : "+S.fmt(0.6*x[0]+0.2*x[1]+0.1*x[2],1)+" kg = "+S.fmt(t[0],1)+" kg ✓","ok");
    });
    c.pointer(function(type,p){ if((type==="down"||type==="drag")&&geo){ var g=geo, den=(g.vz.y-g.vs.y)*(g.vc.x-g.vs.x)+(g.vs.x-g.vz.x)*(g.vc.y-g.vs.y);
      var a=((g.vz.y-g.vs.y)*(p.x-g.vs.x)+(g.vs.x-g.vz.x)*(p.y-g.vs.y))/den, b=((g.vs.y-g.vc.y)*(p.x-g.vs.x)+(g.vc.x-g.vs.x)*(p.y-g.vs.y))/den;
      a=Math.max(0.05,Math.min(0.9,a)); b=Math.max(0.05,Math.min(0.9,b)); if(a+b>0.95){ var s=0.95/(a+b); a*=s; b*=s; }
      cu.set(Math.round(a*100)); zn.set(Math.round(b*100)); k.redraw(); } if(type==="move") c.cv.style.cursor="crosshair"; });
  }
});
