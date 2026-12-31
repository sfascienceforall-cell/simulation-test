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
/* Chapitre 7 : statistique à deux variables */
function reg(x,y){
  var n=x.length, mx=0,my=0,i; for(i=0;i<n;i++){mx+=x[i];my+=y[i];} mx/=n; my/=n;
  var sxx=0,sxy=0,syy=0; for(i=0;i<n;i++){ sxx+=(x[i]-mx)*(x[i]-mx); sxy+=(x[i]-mx)*(y[i]-my); syy+=(y[i]-my)*(y[i]-my); }
  var a=sxx>1e-12?sxy/sxx:NaN, b=isNaN(a)?NaN:my-a*mx, r=(sxx>1e-12&&syy>1e-12)?sxy/Math.sqrt(sxx*syy):NaN;
  return {n:n,mx:mx,my:my,sxx:sxx,sxy:sxy,syy:syy,a:a,b:b,r:r};
}
function words(r){ if(isNaN(r)) return "non défini"; var a=Math.abs(r), s=a>=0.9?"très forte":a>=0.7?"forte":a>=0.4?"moyenne":a>=0.2?"faible":"quasi nulle"; return s+(a>=0.2?(r>0?" positive":" négative"):""); }
/* jauge de corrélation de −1 à 1 dessinée sur le canevas */
function rGauge(S,c,r,x,y,w){
  var P=S.draw.palette, ctx=c.ctx; S.draw.panel(c,x-8,y-8,w+16,44,{shadow:false});
  var g=ctx.createLinearGradient(x,0,x+w,0); g.addColorStop(0,"#c0321d"); g.addColorStop(0.5,"#e3e7ed"); g.addColorStop(1,"#1f4b9e");
  ctx.fillStyle=g; S.draw.rrect(c,x,y+12,w,8,4); ctx.fill();
  [-1,0,1].forEach(function(t){ var tx=x+(t+1)/2*w; S.draw.text(c,S.fmt(t,0),tx,y+31,{size:10,color:P.grey,weight:700}); });
  S.draw.text(c,"r",x,y+2,{size:11,align:"left",color:P.grey,weight:800,math:true,italic:true});
  if(!isNaN(r)){ var px=x+(r+1)/2*w; S.draw.dot(c,px,y+16,6,"#13233a"); S.draw.text(c,S.fmt(r,2),M6.clamp(px,x+14,x+w-14),y+2,{size:12,color:P.ink,weight:800}); }
}

SFA.sim({
  id:"m6-c07-nuage-droite", ch:"c07", tag:"Classique",
  titre:"Nuage de points, droite de régression et coefficient r",
  resume:"Déplace les points à la souris : la droite des moindres carrés et r se recalculent en direct.",
  but:"Glisse un point du nuage, ou clique dans une zone vide pour en ajouter un. Observe le point moyen G, la droite de régression de y en x et le coefficient de corrélation r. Essaie aussi les nuages prêts à l'emploi, dont la parabole.",
  aRetenir:"La droite de régression de y en x passe par le point moyen G(x̄ ; ȳ) et a pour pente a = s<sub>xy</sub> / s<sub>xx</sub>. Le coefficient de corrélation r est toujours compris entre −1 et 1 : proche de ±1, les points sont presque alignés ; proche de 0, il n'y a pas de relation <i>linéaire</i>. Le signe de r est celui de la pente.",
  piege:"r ≈ 0 ne veut pas dire « aucun lien » : le nuage en parabole a r = 0 alors que y dépend parfaitement de x. Et r n'est pas la pente de la droite.",
  build:function(k,S){
    var c=M6.canvas(k,.8,350), P=S.draw.palette;
    var PRE={
      f:{x:[1,2,3,4,5,6,7,8,9],y:[1.8,1.99,3.1,3.9,5.5,5.7,7.1,7.7,8.7]},
      n:{x:[1,2,3,4,5,6,7,8,9],y:[5,2,7,3,6,4,7,2,5]},
      p:{x:[1,2,3,4,5,6,7,8,9],y:[1.8,4.95,7.2,8.55,9,8.55,7.2,4.95,1.8]},
      d:{x:[1,2,3,4,5,6,7,8,9],y:[8.9,8.5,7.6,7.7,6.2,5.5,4.8,3.8,2.9]}
    };
    var X=PRE.f.x.slice(), Y=PRE.f.y.slice(), ax=null, drag=-1;
    function load(key){ X=PRE[key].x.slice(); Y=PRE[key].y.slice(); }
    k.button("Corrélation forte +",function(){load("f");});
    k.button("Corrélation négative",function(){load("d");});
    k.button("Pas de lien",function(){load("n");});
    k.button("Parabole (y dépend de x !)",function(){load("p");});
    k.button("Retirer un point",function(){ if(X.length>3){ X.pop(); Y.pop(); } });
    var show=k.toggle("Montrer la droite et le point moyen G",true);
    var res=k.toggle("Montrer les écarts verticaux",false);
    var ro=k.readouts(["Droite y = ax + b","r","Intensité du lien","Point moyen G"]);
    k.draw(function(){
      c.clear(); var R=reg(X,Y), fs=M6.fs(c,12);
      ax=S.draw.axes(c,{x0:0,x1:10,y0:0,y1:10,xl:"x",yl:"y",stepX:1,stepY:1});
      if(show.value&&!isNaN(R.a)){
        if(res.value) X.forEach(function(x,i){ S.draw.line(c,ax.X(x),ax.Y(Y[i]),ax.X(x),ax.Y(R.a*x+R.b),P.amber,1.8); });
        S.draw.fn(c,ax,function(x){return R.a*x+R.b;},P.red,2.8);
        S.draw.dot(c,ax.X(R.mx),ax.Y(R.my),7,P.violet); S.draw.label(c,"G",ax.X(R.mx)+16,ax.Y(R.my)+16,{color:P.violet,size:fs+1}); }
      X.forEach(function(x,i){ M6.handle(S,c,ax.X(x),ax.Y(Y[i]),P.mat,drag===i,6.5); });
      rGauge(S,c,R.r,ax.R-Math.min(150,c.W*0.38)-8,ax.B-64,Math.min(150,c.W*0.38));
      ro.set(0,isNaN(R.a)?"—":"y = "+S.fmt(R.a,2)+"·x "+(R.b<0?"− ":"+ ")+S.fmt(Math.abs(R.b),2)); ro.set(1,S.fmt(R.r,3)); ro.set(2,words(R.r)); ro.set(3,"("+S.fmt(R.mx,2)+" ; "+S.fmt(R.my,2)+")");
    });
    c.pointer(function(type,p){
      if(!ax) return;
      if(type==="down"){ var best=-1,bd=1e9; X.forEach(function(x,i){ var d=Math.hypot(ax.X(x)-p.x,ax.Y(Y[i])-p.y); if(d<bd){bd=d;best=i;} }); drag=bd<26?best:-1;
        if(drag<0&&X.length<14&&p.x>ax.L&&p.x<ax.R&&p.y>ax.T&&p.y<ax.B){ X.push(M6.clamp(Math.round(ax.ix(p.x)*10)/10,0,10)); Y.push(M6.clamp(Math.round(ax.iy(p.y)*10)/10,0,10)); drag=X.length-1; k.redraw(); } }
      if((type==="down"||type==="drag")&&drag>=0){ X[drag]=M6.clamp(Math.round(ax.ix(p.x)*10)/10,0,10); Y[drag]=M6.clamp(Math.round(ax.iy(p.y)*10)/10,0,10); k.redraw(); }
      if(type==="up"){ drag=-1; k.redraw(); }
      if(type==="move"){ var near=X.some(function(x,i){ return Math.hypot(ax.X(x)-p.x,ax.Y(Y[i])-p.y)<24; }); c.cv.style.cursor=near?"grab":"crosshair"; }
    });
  }
});

SFA.sim({
  id:"m6-c07-residus", ch:"c07", tag:"Moindres carrés",
  titre:"Règle toi-même la droite : somme des carrés des écarts",
  resume:"Ajuste pente et ordonnée : la somme des carrés est minimale pour la droite de régression.",
  but:"Pour 8 points fixes, tire les deux poignées de la droite (ou règle la pente m et l'ordonnée p). Chaque carré a pour côté l'écart vertical entre un point et ta droite. Défi : fais descendre la somme des carrés à moins de 105 % de son minimum.",
  aRetenir:"L'écart (résidu) d'un point est e<sub>i</sub> = y<sub>i</sub> − (m·x<sub>i</sub> + p). La droite de régression est celle qui <i>minimise</i> la somme des carrés Σe<sub>i</sub>². Elle passe par le point moyen. Toute autre droite donne une somme plus grande. (6 h : démonstration par le calcul du minimum.)",
  piege:"Avec ton œil, tu minimises plutôt les distances perpendiculaires. La droite de régression minimise les écarts <i>verticaux</i> : régresser y en x et x en y donne deux droites différentes.",
  build:function(k,S){
    var c=M6.canvas(k,.82,350), P=S.draw.palette;
    var X=[1,2,3,4,5,6,7,8], Y=[2.1,2.9,4.4,4.8,6.5,6.9,8.4,8.7], R=reg(X,Y);
    var m=k.slider("Pente m",-1,3,0.05,0.5,"",null), p=k.slider("Ordonnée p",-3,6,0.1,3,"",null);
    var sq=k.toggle("Montrer les carrés des écarts",true);
    k.button("Placer la droite des moindres carrés",function(){ m.set(Math.round(R.a*20)/20); p.set(Math.round(R.b*10)/10); },true);
    var ro=k.readouts(["Σ des carrés S(m ; p)","Minimum S<sub>min</sub>","S / S<sub>min</sub>","Droite de régression"]);
    var nt=k.note("","warn"), ax=null, XH=[1.5,8.5];
    var Smin=0; X.forEach(function(x,i){ var e=Y[i]-(R.a*x+R.b); Smin+=e*e; });
    k.draw(function(){
      c.clear(); var ctx=c.ctx, M=m.value, Pp=p.value, fs=M6.fs(c,12);
      ax=S.draw.axes(c,{x0:0,x1:10,y0:-1,y1:10,xl:"x",yl:"y",stepX:1,stepY:1});
      var Ssum=0;
      X.forEach(function(x,i){ var e=Y[i]-(M*x+Pp); Ssum+=e*e;
        if(sq.value){ var side=Math.abs(ax.Y(e)-ax.Y(0)), yy=ax.Y(M*x+Pp), yp=ax.Y(Y[i]), xx=e>=0?ax.X(x)-side:ax.X(x); ctx.fillStyle=S.draw.tint(P.red,0.14+Math.min(0.2,Math.abs(e)*0.05)); ctx.strokeStyle=S.draw.tint(P.red,0.75); ctx.lineWidth=1; ctx.fillRect(xx,Math.min(yy,yp),side,side); ctx.strokeRect(xx,Math.min(yy,yp),side,side); }
        S.draw.line(c,ax.X(x),ax.Y(Y[i]),ax.X(x),ax.Y(M*x+Pp),P.red,1.6);
      });
      S.draw.fn(c,ax,function(x){return M*x+Pp;},P.mat,3.2);
      X.forEach(function(x,i){ S.draw.dot(c,ax.X(x),ax.Y(Y[i]),5.5,P.ink); });
      XH.forEach(function(x){ M6.handle(S,c,ax.X(x),ax.Y(M*x+Pp),P.mat,false,8); });
      var ratio=Ssum/Smin, w=Math.min(170,c.W*0.42), gx=ax.R-w-10, gy=ax.B-66;
      S.draw.panel(c,gx-8,gy-8,w+16,52,{shadow:false}); var fr=Math.min(1,Math.log(Math.max(1,ratio))/Math.log(6));
      ctx.fillStyle="#eef1f5"; ctx.fillRect(gx,gy+14,w,9); ctx.fillStyle=ratio<1.05?P.green:(ratio<1.5?P.amber:P.red); ctx.fillRect(gx,gy+14,Math.max(3,w*fr),9);
      S.draw.text(c,"S / S min = "+S.fmt(ratio,2),gx,gy+3,{size:11.5,align:"left",weight:800,color:ratio<1.05?P.green:P.ink}); S.draw.text(c,"objectif < 1,05",gx+w,gy+36,{size:10.5,align:"right",color:P.grey,weight:700});
      S.draw.line(c,gx+w*Math.log(1.05)/Math.log(6),gy+10,gx+w*Math.log(1.05)/Math.log(6),gy+27,P.green,2);
      ro.set(0,S.fmt(Ssum,3)); ro.set(1,S.fmt(Smin,3)); ro.set(2,S.fmt(ratio,3)); ro.set(3,"y = "+S.fmt(R.a,3)+"·x + "+S.fmt(R.b,3));
      if(ratio<1.05) nt.set("Bravo : ta droite est à moins de 5 % du minimum. Compare avec y = "+S.fmt(R.a,2)+"x + "+S.fmt(R.b,2)+" : elle passe par G("+S.fmt(R.mx,2)+" ; "+S.fmt(R.my,2)+").","ok");
      else nt.set("S est "+S.fmt(ratio,2)+" fois le minimum. Fais passer ta droite près du point moyen G("+S.fmt(R.mx,2)+" ; "+S.fmt(R.my,2)+") et ajuste la pente.","warn");
    });
    M6.drag(c,function(){ return ax?XH.map(function(x){ return {x:ax.X(x),y:ax.Y(m.value*x+p.value)}; }):[]; },function(i,pt){
      var o=1-i, y1=ax.iy(pt.y), y2=m.value*XH[o]+p.value, x1=XH[i], x2=XH[o], mm=(y1-y2)/(x1-x2), pp=y2-mm*x2;
      m.set(M6.clamp(Math.round(mm*20)/20,-1,3)); p.set(M6.clamp(Math.round(pp*10)/10,-3,6)); k.redraw(); },{r:30});
  }
});

/* <v8 m6-c07-anscombe> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : les onze points glissent d'un nuage à l'autre ; à chaque instant du trajet, le nuage est recalé pour garder la même moyenne, la même droite et le même r : l'aiguille et la droite ne bougent pas. Puis on déplace un seul point, et tout bouge */
var X0 = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5];
/* données de F. J. Anscombe (1973) ; dans le quatrième nuage, les points sont rangés pour que les trajets se croisent peu */
var NU = [null, {y: [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]}, {y: [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]}, {y: [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]}, {x: [8, 8, 8, 8, 8, 19, 8, 8, 8, 8, 8], y: [7.91, 6.89, 8.84, 7.04, 7.71, 12.5, 5.76, 5.25, 8.47, 6.58, 5.56]}];
var CL = [null, 1, 2, 3, 4].map(function(i){ return i ? NU[i].y.map(function(y, j){ return [(NU[i].x || X0)[j], y]; }) : null; });
function stat(P){ var n = P.length, mx = 0, my = 0, a = 0, b = 0, d = 0; P.forEach(function(p){ mx += p[0] / n; my += p[1] / n; }); P.forEach(function(p){ var u = p[0] - mx, v = p[1] - my; a += u * u; b += u * v; d += v * v; }); var ok = a > 1e-9, m = ok ? b / a : 0; return {mx: mx, my: my, sxx: a, a: m, b: my - m * mx, S: Math.max(0, d - m * b), ok: ok, r: ok && d > 1e-9 ? b / Math.sqrt(a * d) : null}; }
var ST0 = CL.map(function(P){ return P && stat(P); });
/* nuage intermédiaire entre P et Q : chaque point a son propre départ, puis on recale l'ensemble (moyennes, dispersion des x, pente, somme des carrés) sur les résumés interpolés */
function entre(P, Q, u){ var e = D.ease(u), A = stat(P), B = stat(Q), M = P.map(function(p, i){ var v = D.ease(D.clamp(u * 1.4 - 0.4 * (((i * 7) % 11) / 10), 0, 1)); return [D.lerp(p[0], Q[i][0], v), D.lerp(p[1], Q[i][1], v)]; }); if (u <= 0) return P; if (u >= 1) return Q; if (!A.ok || !B.ok) return M;
  var m = stat(M), mx = D.lerp(A.mx, B.mx, e), my = D.lerp(A.my, B.my, e), kx = Math.sqrt(D.lerp(A.sxx, B.sxx, e) / m.sxx), pa = D.lerp(A.a, B.a, e), ky = m.S > 1e-6 ? Math.sqrt(D.lerp(A.S, B.S, e) / m.S) : 0; return M.map(function(p){ var x = mx + kx * (p[0] - m.mx); return [x, my + pa * (x - mx) + ky * (p[1] - m.a * p[0] - m.b)]; }); }
SFA.sim({
  id: "m6-c07-anscombe", ch: "c07", tag: "Quatuor d'Anscombe",
  titre: "Même droite, même r, quatre nuages très différents",
  resume: "Onze points glissent d'un nuage à l'autre : la droite de régression et r ≈ 0,82 ne bougent pas. Regarde le nuage avant de te fier au chiffre.",
  but: "Clique un des quatre petits nuages : les points se déplacent, la droite, le point moyen et l'aiguille de r restent en place. Puis attrape un point et fais-le glisser : cette fois, tout bouge.",
  aRetenir: "Un coefficient r ne remplace jamais le graphique. Les quatre nuages ont r ≈ 0,82 et la même droite y ≈ 0,5x + 3. Pourtant : (1) ajustement affine correct ; (2) courbe, la droite est inadaptée ; (3) dix points alignés et un point isolé qui tire la droite ; (4) un seul point éloigné crée toute la corrélation. Trace toujours le nuage.",
  piege: "Un r proche de 1 ne prouve pas que la relation est affine, ni que la droite est un bon modèle. Un seul point peut fabriquer ou cacher la corrélation.",
  build: function(k, S){
    var VH = 610, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28, OK3 = 8.5;
    var st = {P: CL[1], from: CL[1], to: CL[1], u: 1, cur: 1, mod: false, vu: 4, T: 0, wake: 5, drag: -1, last: -1};
    var sg = k.seg("Nuage de points", [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]], "1", function(v){ stop(); va(+v); });
    var tg = k.toggle("Montrer les écarts à la droite", false, function(){ stop(); });
    k.button("Remettre le nuage d'origine", function(){ stop(); va(st.cur); }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Point moyen G", "Droite de régression", "Coefficient r", "Somme des carrés des écarts"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.vu = 4; if (st.u < 1){ st.from = st.P; st.to = CL[st.cur]; st.u = 0; } if (demo.t > 20.6){ st.P = CL[3].map(function(p){ return p.slice(); }); st.P[2][1] = D.clamp(Math.round(yD(demo.t) * 10) / 10, OK3, 12.74); st.mod = st.P[2][1] < 12.7; st.last = 2; if (!st.mod) st.P = CL[3]; st.u = 1; } } demo.stop(); }
    function va(i){ st.ret = st.mod || st.ret && st.u < 1; st.from = st.P; st.to = CL[i]; st.u = 0; st.cur = i; st.mod = false; st.last = -1; sg.set(String(i)); }
    function yD(t){ return D.lerp(12.74, OK3, D.ease(D.u(t, 21, 23.2))); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var K = [[5.4, 7, 1, 2], [9.7, 11.3, 2, 3], [13.8, 15.4, 3, 4], [18.6, 20.2, 4, 3]], cur = 1, P = CL[1], u = 1, i; for (i = 0; i < 4; i++) if (t >= K[i][0]){ u = D.u(t, K[i][0], K[i][1]); cur = K[i][3]; P = entre(CL[K[i][2]], CL[cur], u); } st.mod = false; st.last = -1;
      if (t > 21){ P = CL[3].map(function(p){ return p.slice(); }); P[2][1] = yD(t); st.mod = true; st.last = 2; } st.P = P; st.u = u; st.cur = cur; st.vu = t < 7 ? 1 : t < 11.3 ? 2 : t < 15.4 ? 3 : 4; if (t < 2.7) st.vu = 0; var e = t > 7.3 && t < 9.7; if (tg.value !== e) tg.set(e); if (sg.value !== String(cur)) sg.set(String(cur)); }
    function titre(t){ return D.titre(t, [[0, [["r ≈ 0,82", D.RED], [" : quel nuage ?"]], ["on connaît la droite et r, mais pas les points", "la droite, r, mais pas les points"]], [2.7, "Nuage 1 : la droite convient", ["les points se répartissent autour d'elle"]], [5.4, "Les points se déplacent…", ["regarde la droite et l'aiguille de r"]],
        [7, [["Nuage 2 : une courbe, r ≈ 0,82", D.RED]], ["la droite et l'aiguille n'ont pas bougé"]], [9.7, "Encore un nuage…", ["même point moyen G, même droite, même r"]], [11.3, "Nuage 3 : un point isolé", ["les dix autres sont alignés, lui seul tire la droite", "les dix autres sont alignés"]],
        [13.8, "Et un quatrième…", ["toujours la même droite, toujours le même r", "même droite, même r"]], [15.4, "Nuage 4 : un seul point décide", ["sans lui, tous les x valent 8 : plus de droite", "sans lui, tous les x valent 8"]], [18.4, [["Quatre nuages, un seul r ≈ 0,82", D.RED]], ["le chiffre ne remplace pas le graphique"]],
        [20.9, "On déplace un seul point…", ["cette fois, la droite et l'aiguille bougent"]], [23.3, [["Un seul point : r ≈ 0,82 → 1,00", D.RED]], ["il cachait dix points presque alignés"]]]); }
    /* ---- gestes : glisser un point, cliquer un petit nuage ---- */
    function vise(p){ var a = G.a, j = -1, bd = 24; if (!a) return -1; st.P.forEach(function(q, i){ var d = Math.hypot(a.X(q[0]) - p.x, a.Y(q[1]) - p.y); if (d < bd){ bd = d; j = i; } }); return j; }
    function vign(p){ for (var i = 1; i < 5; i++) if (G.v && D.inBox(G.v[i], p)) return i; return 0; }
    c.pointer(function(type, q){ var p = V.pt(q), a = G.a, j, i; if (type === "move"){ c.cv.style.cursor = vise(p) >= 0 ? "grab" : vign(p) ? "pointer" : "default"; return; }
      if (type === "down"){ j = vise(p); i = vign(p); if (j >= 0){ stop(); if (st.u < 1) st.mod = true; st.u = 1; st.P = st.P.map(function(z){ return z.slice(); }); st.drag = j; st.last = j; } else if (i){ stop(); va(i); } }
      if (type === "drag" && st.drag >= 0){ st.P[st.drag] = [D.clamp(Math.round(a.ix(p.x) * 10) / 10, 2.5, 19.5), D.clamp(Math.round(a.iy(p.y) * 10) / 10, 2.5, 13.5)]; st.mod = true; } if (type === "up") st.drag = -1; k.redraw(); });
    /* ---- dessin ---- */
    function bille(ctx, x, y, r, col, al){ D.raw(ctx, function(){ var b = D.nt(ctx, col); ctx.save(); ctx.globalAlpha *= al; if (!D.dk(ctx)){ ctx.shadowColor = "rgba(15,27,45,.32)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.3, [[0, D.shade(b, 0.65)], [0.5, b], [1, D.shade(b, -0.32)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); }); }
    /* cadran de r, de − 1 à 1, avec son aiguille */
    function cadran(ctx, x, y, R, r){ var dk = D.dk(ctx), i; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; } D.rr(ctx, x - R - 11, y - R - 10, 2 * R + 22, R + 40, 11); ctx.fillStyle = D.lin(ctx, 0, y - R, 0, y + 30, dk ? [[0, "#22344f"], [1, "#192740"]] : [[0, "#ffffff"], [1, "#eaeff6"]]); ctx.fill(); ctx.restore(); D.rr(ctx, x - R - 10.5, y - R - 9.5, 2 * R + 21, R + 39, 11); ctx.strokeStyle = dk ? "#4a628b" : "#c3cedc"; ctx.lineWidth = 1; ctx.stroke();
        ctx.lineWidth = 6; ctx.lineCap = "butt"; for (i = 0; i < 30; i++){ var v = -1 + (i + 0.5) / 15, a0 = Math.PI * (1 + i / 30), z = Math.abs(v); ctx.strokeStyle = D.rgba(D.nt(ctx, D.RED), 0.1 + 0.75 * z * z); ctx.beginPath(); ctx.arc(x, y, R - 3, a0, a0 + Math.PI / 30 + 0.012); ctx.stroke(); } });
      for (i = 0; i <= 4; i++){ var a = Math.PI * (1 + i / 4); D.line(ctx, [[x + Math.cos(a) * (R - 7), y + Math.sin(a) * (R - 7)], [x + Math.cos(a) * (R - 12), y + Math.sin(a) * (R - 12)]], D.MUT, 1.6); } D.T(ctx, "−1", x - R + 5, y + 10, {s: 12.2, w: 700, c: D.MUT}); D.T(ctx, "1", x + R - 4, y + 10, {s: 12.2, w: 700, c: D.MUT});
      if (r !== null){ var b = Math.PI * (1 + (r + 1) / 2); D.line(ctx, [[x, y], [x + Math.cos(b) * (R - 6), y + Math.sin(b) * (R - 6)]], D.INK, 3); } D.disc(ctx, x, y, 4.5, D.INK); D.T(ctx, r === null ? "r : aucun" : "r ≈ " + D.fx(r, 2), x, y + 19, {s: R < 50 ? 15 : 17, w: 800, c: D.RED}); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, P = st.P, s = stat(P), i, cur = st.cur, s0 = ST0[cur], mv = st.u < 1, fini = st.mod && st.drag < 0, isole = cur === 3 ? 2 : cur === 4 ? 5 : -1;
      var rt = s.r === null ? "" : "r ≈ " + D.fx(s.r, 2), eq = s.ok ? "y ≈ " + D.fx(s.a, 2) + "x " + (s.b < -0.004 ? "− " : "+ ") + D.fx(Math.abs(s.b), 2) : "tous les x sont égaux";
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (st.mod) D.head(ctx, W, s.r === null ? "Plus de droite, plus de r" : [["Nuage modifié : ", D.INK], [rt, D.RED]], !s.ok ? ["tous les x sont égaux : aucune droite de régression", "tous les x sont égaux"] : s.r === null ? ["tous les y sont égaux : r n'est pas défini"] : ["un point déplacé, et r " + (Math.abs(s.r - s0.r) < 0.005 ? "n'a presque pas changé" : "passe de 0,82 à " + D.fx(s.r, 2)), "r " + (Math.abs(s.r - s0.r) < 0.005 ? "n'a presque pas changé" : ": de 0,82 à " + D.fx(s.r, 2))]);
      else if (mv && st.ret) D.head(ctx, W, "Retour au nuage " + cur, ["la droite et l'aiguille reprennent leur place"]);
      else if (mv) D.head(ctx, W, "Les points se déplacent…", ["regarde la droite et l'aiguille de r"]);
      else D.head(ctx, W, [["Nuage " + cur + " : ", D.INK], ["r ≈ 0,82", D.RED]], [null, ["la droite convient : points répartis autour d'elle", "la droite convient"], ["une courbe : la droite ne convient pas"], ["dix points alignés, un point isolé tire la droite", "dix points alignés, un point isolé"], ["un seul point crée toute la corrélation"]][cur]);
      /* ---- le grand nuage ---- */
      var y0 = 90, hA = 340, xt = [], yt = []; D.card(ctx, 10, y0, W - 20, hA); for (i = 2; i <= 20; i += 2) xt.push([i, i > 19 || mob && i % 4 ? null : String(i)]); for (i = 2; i <= 14; i += 2) yt.push([i, i > 13 ? null : String(i)]);
      var a = G.a = D.plot(ctx, {L: 42, R: W - 26, T: y0 + 20, B: y0 + hA - 30, x0: 2, x1: 20, y0: 2, y1: 14, xt: xt, yt: yt}); D.T(ctx, "x", a.R - 2, a.B + 11, {s: 15, w: 800, c: D.INK}); D.T(ctx, "y", a.L - 13, a.T + 1, {s: 15, w: 800, c: D.INK});
      function droite(q, z, col, w, dash){ ctx.save(); ctx.beginPath(); ctx.rect(z.L, z.T - 2, z.R - z.L, z.B - z.T + 2); ctx.clip(); D.line(ctx, [[z.L, z.Y(q.a * 2 + q.b)], [z.R, z.Y(q.a * 20 + q.b)]], col, w, dash); ctx.restore(); }
      var Rc = mob ? 45 : 60; cadran(ctx, a.R - Rc - 14, a.B - 36, Rc, s.r);
      if (st.mod) droite(s0, a, D.rgba(D.RED, 0.45), 2, [7, 5]); if (s.ok) droite(s, a, D.RED, 3.2);
      if (tg.value && s.ok) P.forEach(function(p){ D.line(ctx, [[a.X(p[0]), a.Y(p[1])], [a.X(p[0]), a.Y(s.a * p[0] + s.b)]], D.ORANGE, 3); });
      /* point moyen */
      var gx = a.X(s.mx), gy = a.Y(s.my), gl = 9; D.raw(ctx, function(){ D.line(ctx, [[gx - gl, gy], [gx + gl, gy]], D.halo(ctx), 7); D.line(ctx, [[gx, gy - gl], [gx, gy + gl]], D.halo(ctx), 7); }); D.line(ctx, [[gx - gl, gy], [gx + gl, gy]], D.GREEN, 3.4); D.line(ctx, [[gx, gy - gl], [gx, gy + gl]], D.GREEN, 3.4);
      var ye = a.T + 8; D.fit(ctx, [eq], a.L + 12, ye, (a.R - a.L) * 0.56, {s: mob ? 16 : 19, w: 800, a: "left", c: D.RED, halo: true}); D.T(ctx, "G (" + D.nz(s.mx, 2) + " ; " + D.fx(s.my, 2) + ")", a.L + 12, ye + (mob ? 22 : 26), {s: mob ? 14.5 : 16.5, w: 800, a: "left", c: D.GREEN, halo: true});
      /* les onze points */
      var r = mob ? 7.2 : 9; P.forEach(function(p, j){ var al = on ? D.u(t, 1.4 + 0.08 * j, 1.75 + 0.08 * j) : 1, e = on ? (1 - D.ease(al)) * 60 : 0; if (al <= 0) return; bille(ctx, a.X(p[0]), a.Y(p[1]) - e, r, j === st.last || !mv && j === isole ? D.ORANGE : D.BLUE, al); });
      if (on && t < 1.5) D.T(ctx, "?", a.X(5.4), a.Y(8.6), {s: 54, w: 800, c: D.rgba("#7186a3", 0.55)});
      if (on && t > 20.6 && t < 23.6) D.appel(ctx, a.X(P[2][0]), a.Y(P[2][1]), r + 3, D.ORANGE, t); else if (!on && st.drag < 0 && !st.mod && !mv){ var ja = isole >= 0 ? isole : 8; D.appel(ctx, a.X(P[ja][0]), a.Y(P[ja][1]), r + 2, isole >= 0 ? D.ORANGE : D.BLUE, st.T); }
      if (st.mod && st.last >= 0 && s0){ var o = CL[cur][st.last], n = P[st.last]; ctx.save(); ctx.strokeStyle = D.ORANGE; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(a.X(o[0]), a.Y(o[1]), r, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      /* ---- les quatre petits nuages, à cliquer ---- */
      var y1 = y0 + hA + 8, hb = VH - 10 - y1, dx = (W - 40) / 4, fin = on && t >= 18.4 && t < 20.9; D.card(ctx, 10, y1, W - 20, hb); D.fit(ctx, st.vu >= 4 ? ["quatre nuages, mêmes moyennes, même droite, même r", "quatre nuages, même droite, même r"] : st.vu ? ["les nuages déjà vus"] : ["quatre nuages à comparer"], 22, y1 + 17, W - 44, {s: 13.5, w: 800, a: "left", c: D.MUT}); G.v = [];
      for (i = 1; i < 5; i++){ var x = 20 + (i - 1) * dx + 3, w = dx - 6, y = y1 + 32, hh = hb - 42, act = !st.mod && !mv && i === cur && st.vu >= i, vu = st.vu >= i, z; G.v[i] = [x, y, x + w, y + hh];
        D.raw(ctx, function(){ D.rr(ctx, x, y, w, hh, 8); ctx.fillStyle = act || fin ? D.rgba(D.nt(ctx, D.RED), dk ? 0.16 : 0.07) : dk ? "rgba(130,160,210,.08)" : "rgba(19,35,58,.035)"; ctx.fill(); }); D.rr(ctx, x, y, w, hh, 8); ctx.strokeStyle = act || fin ? D.RED : D.rgba("#7186a3", 0.4); ctx.lineWidth = act || fin ? 2.2 : 1; ctx.stroke();
        D.T(ctx, String(i), x + 13, y + 14, {s: 15, w: 800, c: act ? D.RED : D.INK}); z = {L: x + 7, R: x + w - 7, T: y + 8, B: y + hh - 25}; (function(L, R, T, B){ z.X = function(v){ return L + (v - 2) / 18 * (R - L); }; z.Y = function(v){ return B - (v - 2) / 12 * (B - T); }; })(z.L, z.R, z.T, z.B);
        if (vu){ droite(ST0[i], z, D.RED, 2); CL[i].forEach(function(p){ D.disc(ctx, z.X(p[0]), z.Y(p[1]), mob ? 2.7 : 3.4, D.BLUE); }); D.T(ctx, "r ≈ 0,82", x + w / 2, y + hh - 13, {s: mob ? 13 : 14.5, w: 800, c: D.RED}); } else D.T(ctx, "?", x + w / 2, y + hh / 2, {s: 26, w: 800, c: D.rgba("#7186a3", 0.7)}); }
      V.end();
      ro.set(0, "(" + D.nz(s.mx, 2) + " ; " + D.fx(s.my, 2) + ")"); ro.set(1, s.ok ? eq : "aucune"); ro.set(2, s.r === null ? "non défini" : "≈ " + D.fx(s.r, 2)); ro.set(3, on && t < 2.7 ? "?" : s.ok ? "≈ " + D.fx(s.S, 1) : "–");
      var src = " Données de F. J. Anscombe (1973).";
      if (on && t < 7) nt("Onze points, une droite de régression, un coefficient r. Que devient la droite quand les points se déplacent ?" + src);
      else if (st.mod && !s.ok) nt("Tous les points ont la même abscisse : aucune droite y = ax + b ne s'ajuste, r n'est pas défini.", "warn");
      else if (st.mod) nt("En pointillé, la droite d'origine. " + (cur === 3 && st.last === 2 && P[2][0] === 13 && Math.abs(P[2][1] - OK3) < 0.06 ? "Le point isolé a rejoint les dix autres : r ≈ 1,00 et la pente passe de 0,50 à " + D.fx(s.a, 2) + "." : "Un seul point suffit à faire tourner la droite et à changer r. Cherche la position qui rend r le plus proche de 1, puis de 0."), "");
      else if (mv && st.ret && !on) nt("Le nuage " + cur + " d'origine revient, avec sa droite et son r ≈ 0,82." + src);
      else if (mv) nt("Pendant le trajet, le nuage garde la même moyenne, la même droite et le même r : une infinité de nuages donnent ces résumés." + src);
      else nt([null, "Nuage 1 : les points sont répartis de part et d'autre de la droite, sans forme particulière. L'ajustement affine est raisonnable.", "Nuage 2 : les points suivent une courbe. Les écarts à la droite sont négatifs aux deux bouts, positifs au milieu : ce n'est pas du hasard, un ajustement affine ne convient pas.", "Nuage 3 : dix points sont presque alignés. Le point isolé relève la pente et fait baisser r.", "Nuage 4 : dix points ont la même abscisse, x = 8. Seul le point isolé (19 ; 12,5) donne une pente à la droite."][cur] + src, cur === 1 ? "ok" : "warn");
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.u < 1){ st.u = Math.min(1, st.u + dt / 1.5); st.P = entre(st.from, st.to, st.u); st.wake = 5; } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m6-c07-anscombe> */

SFA.sim({
  id:"m6-c07-variable-cachee", ch:"c07", tag:"Corrélation ≠ causalité · Niche utile",
  titre:"Glaces et noyades : la variable cachée",
  resume:"Les ventes de glaces et les noyades sont corrélées. Retire l'effet de la température : la corrélation disparaît.",
  but:"La plage défile mois par mois : quand il fait chaud, la file au marchand de glaces s'allonge ET il y a plus de baigneurs (donc plus de noyades). Chaque point du graphique est un mois (données fictives), avec sa météo. Touche un point (ou la plage) pour choisir un mois. Active « Retirer l'effet de la température » : les points glissent et la relation entre glaces et noyades disparaît.",
  aRetenir:"Une forte corrélation entre deux variables ne prouve pas que l'une cause l'autre : une troisième variable (ici la température) peut agir sur les deux. Quand on neutralise cette variable cachée (on regarde les écarts à la droite de régression sur T), la corrélation entre glaces et noyades devient ≈ 0.",
  piege:"« Les glaces provoquent des noyades » est une conclusion fausse tirée d'une vraie corrélation. Pour prouver une causalité, il faut une expérience contrôlée ou une explication par un mécanisme, pas seulement un r élevé. (Données fictives, construites pour l'exemple.)",
  build:function(k,S){
    var sc=M6.canvas(k,.46,250), c=M6.canvas(k,.62,300), P=S.draw.palette;
    var T=[3,4,8,12,16,20,23,22,18,13,7,4], eG=[0.4,-0.6,0.5,-0.3,0.7,-0.5,0.2,0.6,-0.4,-0.2,0.3,-0.7], eN=[0.35,-0.5,-0.2,0.5,0.1,0.2,-0.3,0.4,0.5,0.3,-0.6,-0.4];
    var mois=["jan","fév","mar","avr","mai","juin","juil","août","sep","oct","nov","déc"];
    var MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
    var G=T.map(function(t,i){return 2+0.9*t+eG[i];}), N=T.map(function(t,i){return 1+0.35*t+eN[i];});
    var s=0, tgt=0, clock=0, mf=0, hold=0, geo={pts:[]};
    var lp=k.loop(function(dt){ clock+=dt; var d=tgt-s; s+=Math.sign(d)*Math.min(Math.abs(d),dt*1.4); if(Math.abs(tgt-s)<1e-4) s=tgt;
      if(hold>0) hold-=dt; else mf=(mf+dt/1.5)%12; k.redraw(); });
    var corr=k.toggle("Retirer l'effet de la température",false,function(on){ tgt=on?1:0; });
    var ro=k.readouts(["r (glaces, noyades)","Pente a","r avec température (glaces)","r avec température (noyades)"]);
    var nt=k.note("","ok");
    lp.play();
    function tcol(t){ var u=(t-3)/20; return "rgb("+Math.round(30+200*u)+","+Math.round(63-20*u)+","+Math.round(143-110*u)+")"; }
    function lin(ctx,x0,y0,x1,y1,st){ var g=ctx.createLinearGradient(x0,y0,x1,y1); st.forEach(function(q){ g.addColorStop(q[0],q[1]); }); return g; }
    function mix(a,b,u){ return "rgb("+[0,1,2].map(function(i){ return Math.round(a[i]+(b[i]-a[i])*u); }).join(",")+")"; }
    /* icône météo selon la température */
    function wx(cv,x,y,t,r){ var ctx=cv.ctx; ctx.save();
      if(t>=17){ ctx.fillStyle="#f4b400"; ctx.beginPath(); ctx.arc(x,y,r*0.55,0,6.2832); ctx.fill(); ctx.strokeStyle="#f4b400"; ctx.lineWidth=1.5; for(var a=0;a<8;a++){ var q=a*0.785; ctx.beginPath(); ctx.moveTo(x+Math.cos(q)*r*0.75,y+Math.sin(q)*r*0.75); ctx.lineTo(x+Math.cos(q)*r,y+Math.sin(q)*r); ctx.stroke(); } }
      else if(t>=9){ ctx.fillStyle="#f4b400"; ctx.beginPath(); ctx.arc(x-r*0.25,y-r*0.2,r*0.5,0,6.2832); ctx.fill(); ctx.fillStyle="#c9d3df"; ctx.beginPath(); ctx.arc(x,y+r*0.15,r*0.42,0,6.2832); ctx.arc(x+r*0.4,y+r*0.2,r*0.34,0,6.2832); ctx.arc(x-r*0.35,y+r*0.28,r*0.3,0,6.2832); ctx.fill(); }
      else { ctx.strokeStyle="#2f7fd1"; ctx.lineWidth=1.6; ctx.lineCap="round"; for(var b=0;b<3;b++){ var q2=b*1.047; ctx.beginPath(); ctx.moveTo(x-Math.cos(q2)*r*0.8,y-Math.sin(q2)*r*0.8); ctx.lineTo(x+Math.cos(q2)*r*0.8,y+Math.sin(q2)*r*0.8); ctx.stroke(); } }
      ctx.restore(); }
    /* petit personnage (pieds en x, y) */
    function person(ctx,x,y,h,t,seed,ph){ var u=h/100, warm=t>=15, cols=warm?["#e07a1f","#2f7fd1","#c43a7a","#24775a","#f4c542"]:["#3c4756","#5f3a8a","#1f4b9e","#6b4f36","#24775a"], col=cols[seed%5];
      ctx.save(); ctx.translate(x,y); ctx.lineCap="round";
      ctx.fillStyle="rgba(15,27,45,.18)"; ctx.beginPath(); ctx.ellipse(0,0,16*u,3.5*u,0,0,6.2832); ctx.fill();
      ctx.strokeStyle=warm?"#e8b98f":"#2c3a4e"; ctx.lineWidth=9*u; var sw=Math.sin(ph)*4*u; ctx.beginPath(); ctx.moveTo(-4*u,-42*u); ctx.lineTo(-5*u+sw,-3*u); ctx.moveTo(4*u,-42*u); ctx.lineTo(5*u-sw,-3*u); ctx.stroke();
      if(warm){ ctx.fillStyle=["#1f4b9e","#c0321d","#13233a"][seed%3]; ctx.fillRect(-10*u,-48*u,20*u,14*u); }
      ctx.fillStyle=col; S.draw.rrect(sc,-13*u,-82*u,26*u,warm?36*u:46*u,8*u); ctx.fill();
      ctx.strokeStyle=warm?"#e8b98f":col; ctx.lineWidth=7*u; ctx.beginPath(); ctx.moveTo(-11*u,-74*u); ctx.lineTo(-15*u,-50*u); ctx.moveTo(11*u,-74*u); ctx.lineTo(15*u,-52*u); ctx.stroke();
      ctx.fillStyle="#f0c9a0"; ctx.beginPath(); ctx.arc(0,-92*u,10*u,0,6.2832); ctx.fill();
      ctx.fillStyle=warm?["#3b2a1c","#c99a3a","#13233a"][seed%3]:"#c0321d"; ctx.beginPath(); ctx.arc(0,-95*u,10.5*u,Math.PI*(warm?1.05:0.95),Math.PI*(warm?1.95:2.05)); ctx.fill();
      if(warm&&seed%2===0){ /* cornet de glace */ ctx.fillStyle="#d9a066"; ctx.beginPath(); ctx.moveTo(13*u,-52*u); ctx.lineTo(19*u,-52*u); ctx.lineTo(16*u,-40*u); ctx.closePath(); ctx.fill(); ctx.fillStyle=["#f7b6c8","#fff3d6","#b5e3c6"][seed%3]; ctx.beginPath(); ctx.arc(16*u,-55*u,4.5*u,0,6.2832); ctx.fill(); }
      ctx.restore(); }
    /* ---------- scène : la plage au fil des mois ---------- */
    function scene(m,frac){
      var ctx=sc.ctx, W=sc.W, H=sc.H, small=W<470, t=T[m]+(T[(m+1)%12]-T[m])*0, u=(T[m]-3)/20, hz=H*0.42, sea1=H*0.6;
      sc.clear();
      ctx.fillStyle=lin(ctx,0,0,0,hz,[[0,mix([150,165,185],[70,150,230],u)],[1,mix([205,212,222],[200,230,250],u)]]); ctx.fillRect(0,0,W,hz);
      /* soleil : plus haut et plus gros en été */
      var sx=W*0.62, sy=hz-(hz*0.25+hz*0.55*u); S.draw.glow(sc,sx,sy,30+40*u,"#ffd36b",0.35+0.4*u); ctx.fillStyle="#ffd36b"; ctx.beginPath(); ctx.arc(sx,sy,10+8*u,0,6.2832); ctx.fill();
      /* nuages (plus en hiver) */
      var nc=Math.round(4-3*u); for(var i=0;i<nc;i++){ var cx=((i*0.31+clock*0.012)%1.1)*W*1.1-40, cy=18+i*13; ctx.fillStyle="rgba(255,255,255,"+(0.85-0.3*u)+")"; ctx.beginPath(); ctx.arc(cx,cy,12,0,6.2832); ctx.arc(cx+14,cy-5,15,0,6.2832); ctx.arc(cx+30,cy,11,0,6.2832); ctx.fill(); }
      /* mer et vagues */
      ctx.fillStyle=lin(ctx,0,hz,0,sea1,[[0,mix([90,110,135],[30,120,190],u)],[1,mix([130,150,170],[90,190,220],u)]]); ctx.fillRect(0,hz,W,sea1-hz);
      ctx.strokeStyle="rgba(255,255,255,.55)"; ctx.lineWidth=1.5; for(var r=0;r<3;r++){ var yy=hz+(sea1-hz)*(0.3+r*0.25); ctx.beginPath(); for(var x=0;x<=W;x+=8){ var y=yy+Math.sin(x*0.05+clock*(1.5+r*0.4)+r)*1.6; x?ctx.lineTo(x,y):ctx.moveTo(x,y); } ctx.stroke(); }
      /* baigneurs : plus nombreux quand il fait chaud (c'est le mécanisme des noyades) */
      var nb=Math.max(0,Math.round((T[m]-6)/2.2)); for(var b=0;b<nb;b++){ var bx=W*0.5+((b*97)%100)/100*W*0.42, by=hz+(sea1-hz)*(0.35+((b*37)%50)/100)+Math.sin(clock*2+b)*1.5; ctx.fillStyle="#f0c9a0"; ctx.beginPath(); ctx.arc(bx,by,3.6,0,6.2832); ctx.fill(); ctx.fillStyle=["#c0321d","#f4c542","#2f7fd1"][b%3]; ctx.beginPath(); ctx.arc(bx,by-1.5,3.8,Math.PI,0); ctx.fill(); ctx.strokeStyle="rgba(255,255,255,.7)"; ctx.lineWidth=1; ctx.beginPath(); ctx.ellipse(bx,by+3,7,1.8,0,0,6.2832); ctx.stroke(); }
      /* sable */
      ctx.fillStyle=lin(ctx,0,sea1,0,H,[[0,mix([200,195,180],[240,214,160],u)],[1,mix([175,170,158],[222,190,135],u)]]); ctx.beginPath(); ctx.moveTo(0,sea1+6); for(var x2=0;x2<=W;x2+=20) ctx.lineTo(x2,sea1+Math.sin(x2*0.03+clock*1.2)*2.5); ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath(); ctx.fill();
      ctx.strokeStyle="rgba(255,255,255,.7)"; ctx.lineWidth=2; ctx.beginPath(); for(var x3=0;x3<=W;x3+=10){ var y3=sea1+Math.sin(x3*0.03+clock*1.2)*2.5; x3?ctx.lineTo(x3,y3):ctx.moveTo(x3,y3); } ctx.stroke();
      if(T[m]<=4){ ctx.fillStyle="rgba(255,255,255,.55)"; for(var f=0;f<40;f++){ var fx=((f*53)%100)/100*W, fy=((f*29+clock*30)%H); ctx.beginPath(); ctx.arc(fx,fy,1.5,0,6.2832); ctx.fill(); } }
      /* parasols en été */
      var np=Math.max(0,Math.round((T[m]-12)/3)); for(var p=0;p<np;p++){ var px=W*0.56+p*W*0.07, py=H*0.86; ctx.strokeStyle="#7b8694"; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(px,py-34); ctx.stroke(); ctx.fillStyle=["#c0321d","#1f4b9e","#24775a"][p%3]; ctx.beginPath(); ctx.moveTo(px-20,py-30); ctx.quadraticCurveTo(px,py-48,px+20,py-30); ctx.closePath(); ctx.fill(); }
      /* marchand de glaces + file d'attente (∝ glaces vendues) */
      var kx=small?W*0.4:W*0.4, ky=H*0.9, kw=small?62:84, kh=small?52:64;
      ctx.fillStyle="#ffffff"; S.draw.rrect(sc,kx-kw/2,ky-kh,kw,kh,5); ctx.fill(); ctx.strokeStyle="#c9d3df"; ctx.lineWidth=1; ctx.stroke();
      for(var a=0;a<6;a++){ ctx.fillStyle=a%2?"#ffffff":"#e8607a"; ctx.beginPath(); ctx.moveTo(kx-kw/2-6+a*(kw+12)/6,ky-kh); ctx.lineTo(kx-kw/2-6+(a+1)*(kw+12)/6,ky-kh); ctx.lineTo(kx-kw/2-6+(a+1)*(kw+12)/6,ky-kh-14); ctx.lineTo(kx-kw/2-6+a*(kw+12)/6,ky-kh-14); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle="#13233a"; S.draw.rrect(sc,kx-kw*0.38,ky-kh+6,kw*0.76,16,4); ctx.fill(); S.draw.text(sc,"GLACES",kx,ky-kh+14.5,{size:small?9:10.5,weight:800,color:"#ffd36b"});
      ctx.fillStyle="#bfe3f4"; ctx.fillRect(kx-kw*0.38,ky-kh+28,kw*0.76,kh*0.32);
      [0.25,0.5,0.75].forEach(function(q,i){ var gx=kx-kw*0.38+kw*0.76*q, gy=ky-kh+28+kh*0.2; ctx.fillStyle=["#f7b6c8","#fff3d6","#b5e3c6"][i]; ctx.beginPath(); ctx.arc(gx,gy-2,4.5,0,6.2832); ctx.fill(); ctx.fillStyle="#d9a066"; ctx.beginPath(); ctx.moveTo(gx-3.5,gy); ctx.lineTo(gx+3.5,gy); ctx.lineTo(gx,gy+8); ctx.closePath(); ctx.fill(); });
      var nq=Math.max(1,Math.round(G[m]/2.6)), ph=small?38:46;
      var q0=kx-kw/2-10, qmin=small?44:58, qsp=nq>1?Math.min(small?12:15,(q0-qmin)/(nq-1)):0;
      for(var q=nq-1;q>=0;q--){ var qx=q0-q*qsp, qy=ky+2+(q%2)*3; person(ctx,qx,qy,ph,T[m],q+m,clock*3+q); }
      /* poste de secours (∝ noyades) */
      var lx=W*(small?0.86:0.88), ly=H*0.9;
      ctx.strokeStyle="#8a6b47"; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(lx-16,ly); ctx.lineTo(lx-10,ly-46); ctx.moveTo(lx+16,ly); ctx.lineTo(lx+10,ly-46); ctx.stroke();
      ctx.fillStyle="#c0321d"; ctx.fillRect(lx-18,ly-64,36,20); ctx.fillStyle="#ffffff"; ctx.fillRect(lx-3,ly-62,6,16); ctx.fillRect(lx-8,ly-57,16,6);
      ctx.fillStyle="#c0321d"; ctx.beginPath(); ctx.moveTo(lx+12,ly-64); ctx.lineTo(lx+12,ly-88); ctx.stroke(); ctx.beginPath(); ctx.moveTo(lx+12,ly-88); ctx.lineTo(lx+28,ly-83+Math.sin(clock*5)*2); ctx.lineTo(lx+12,ly-78); ctx.closePath(); ctx.fill();
      /* bouées : une par « noyade » (indice arrondi) */
      var nn=Math.round(N[m]); for(var bb=0;bb<nn;bb++){ var bxx=lx-24+(bb%5)*12-12, byy=ly-96-Math.floor(bb/5)*12; if(small) bxx+=4; ctx.strokeStyle="#ff6b2c"; ctx.lineWidth=3.2; ctx.beginPath(); ctx.arc(bxx,byy,4.2,0,6.2832); ctx.stroke(); ctx.strokeStyle="#ffffff"; ctx.lineWidth=3.2; ctx.beginPath(); ctx.arc(bxx,byy,4.2,0.3,0.9); ctx.arc(bxx,byy,4.2,2.0,2.6); ctx.stroke(); }
      /* thermomètre */
      var tx=small?20:26, tTop=18, tBot=H-26, th=tBot-tTop;
      ctx.fillStyle="rgba(255,255,255,.9)"; S.draw.rrect(sc,tx-9,tTop-4,18,th+10,9); ctx.fill(); ctx.strokeStyle="#8a95a3"; ctx.lineWidth=1; ctx.stroke();
      var lvl=tBot-8-(T[m]+2)/28*(th-18); ctx.fillStyle=tcol(T[m]); ctx.fillRect(tx-3,lvl,6,tBot-lvl); ctx.beginPath(); ctx.arc(tx,tBot,8,0,6.2832); ctx.fill();
      /* bandeau du mois */
      var bxs=small?44:56;
      S.draw.panel(sc,bxs,8,small?150:178,small?46:52,{});
      wx(sc,bxs+(small?20:24),8+(small?23:26),T[m],small?11:13);
      S.draw.text(sc,MOIS[m],bxs+(small?40:50),8+(small?15:17),{size:small?13:15,weight:800,align:"left",color:P.ink});
      S.draw.text(sc,T[m]+" °C",bxs+(small?40:50),8+(small?33:37),{size:small?12:13,weight:800,align:"left",color:tcol(T[m])});
      var rx=W-8, rw=small?118:150;
      S.draw.panel(sc,rx-rw,8,rw,small?46:52,{});
      S.draw.text(sc,"glaces : "+S.fmt(G[m],1),rx-rw+10,8+(small?15:17),{size:small?11:12.5,weight:800,align:"left",color:"#c43a7a"});
      S.draw.text(sc,"noyades : "+S.fmt(N[m],1),rx-rw+10,8+(small?33:37),{size:small?11:12.5,weight:800,align:"left",color:P.red});
      /* frise des mois */
      var fy=H-11, fx0=small?40:50, fw=W-fx0-10; geo.fx0=fx0; geo.fw=fw;
      ctx.fillStyle="rgba(15,27,45,.28)"; S.draw.rrect(sc,fx0-4,fy-8,fw+8,16,8); ctx.fill();
      for(var j=0;j<12;j++){ var mx=fx0+(j+0.5)*fw/12; S.draw.text(sc,mois[j],mx,fy,{size:small?8.5:10,weight:800,color:j===m?"#ffd36b":"rgba(255,255,255,.85)"}); }
    }
    sc.pointer(function(type,p){ if(!geo.fw) return; if(type==="down"||type==="drag"){ mf=Math.max(0,Math.min(11.99,Math.floor((p.x-geo.fx0)/geo.fw*12))); hold=4; k.redraw(); } });
    c.pointer(function(type,p){ if(type!=="down") return; var best=-1, bd=22; geo.pts.forEach(function(q,i){ var d=Math.hypot(q[0]-p.x,q[1]-p.y); if(d<bd){ bd=d; best=i; } }); if(best>=0){ mf=best; hold=5; k.redraw(); } });
    k.draw(function(){
      var m=Math.floor(mf)%12;
      scene(m);
      c.clear(); var ctx=c.ctx, fs=M6.fs(c,12), small=c.W<470;
      var rg=reg(T,G), rn=reg(T,N);
      var cx=G.map(function(g,i){return g-(rg.a*T[i]+rg.b);}), cy=N.map(function(n,i){return n-(rn.a*T[i]+rn.b);});
      /* repère interpolé entre « données brutes » et « écarts » */
      var ex=M6.ease(s), x0=-2*ex, x1=25*(1-ex)+2*ex, y0=-2*ex, y1=10.6*(1-ex)+2*ex;
      var ax=S.draw.axes(c,{x0:x0,x1:x1,y0:y0,y1:y1,xl:s>0.5?"écart glaces":"glaces",yl:s>0.5?"écart noyades":"noyades"});
      var xs=G.map(function(g,i){ return g*(1-ex)+cx[i]*ex; }), ys=N.map(function(n,i){ return n*(1-ex)+cy[i]*ex; });
      var R=reg(xs,ys);
      S.draw.fn(c,ax,function(x){return R.a*x+R.b;},P.red,2.8);
      geo.pts=[];
      xs.forEach(function(x,i){ var px=ax.X(x), py=ax.Y(ys[i]); geo.pts.push([px,py]); if(i===m){ S.draw.glow(c,px,py,24,"#f4c542",0.6); ctx.save(); ctx.strokeStyle="#13233a"; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(px,py,11,0,6.2832); ctx.stroke(); ctx.restore(); } S.draw.dot(c,px,py,7,tcol(T[i])); });
      /* mois et météo à côté de chaque point (décalés pour ne pas se chevaucher) */
      var SIDE=[1,1,1,-1,1,-1,1,-1,1,1,1,-1], DY=[-5,7,0,0,0,0,0,0,0,0,0,0];
      xs.forEach(function(x,i){ var px=ax.X(x), py=ax.Y(ys[i]), left=SIDE[i]<0;
        wx(c,px,py-16,T[i],small?5.5:6.5); S.draw.text(c,mois[i],px+(left?-11:11),py+DY[i]+1,{size:small?9.5:10.5,weight:i===m?800:700,color:i===m?P.ink:"#5f6b7a",align:left?"right":"left",halo:"#ffffff"}); });
      /* échelle de couleur */
      var bw=Math.min(120,c.W*0.3), bx=ax.R-bw-6, by=ax.B-30, g2=ctx.createLinearGradient(bx,0,bx+bw,0); g2.addColorStop(0,tcol(3)); g2.addColorStop(1,tcol(23));
      S.draw.panel(c,bx-8,by-20,bw+16,46,{shadow:false}); ctx.fillStyle=g2; S.draw.rrect(c,bx,by,bw,8,4); ctx.fill();
      S.draw.text(c,"température",bx+bw/2,by-9,{size:10.5,color:"#5f6b7a",weight:700}); S.draw.text(c,"3 °C",bx,by+18,{size:10.5,align:"left",color:"#5f6b7a"}); S.draw.text(c,"23 °C",bx+bw,by+18,{size:10.5,align:"right",color:"#5f6b7a"});
      S.draw.label(c,"r = "+S.fmt(R.r,2),ax.R-8,ax.T+14,{size:M6.fs(c,13),align:"right",color:Math.abs(R.r)>0.5?P.red:P.green});
      var on=corr.value;
      ro.set(0,S.fmt(R.r,3)); ro.set(1,S.fmt(R.a,3)); ro.set(2,S.fmt(reg(T,G).r,3)); ro.set(3,S.fmt(reg(T,N).r,3));
      if(on&&s>0.99) nt.set("Une fois la température neutralisée, r ≈ "+S.fmt(R.r,2)+" : glaces et noyades n'ont plus de lien. La température expliquait tout.","ok");
      else if(!on&&s<0.01) nt.set("r = "+S.fmt(R.r,2)+" : très forte corrélation, mais ce sont les mois chauds (rouge) qui concentrent glaces ET noyades : plus de soleil, plus de glaces vendues et plus de baigneurs.","warn");
      else nt.set("Les points glissent vers leurs écarts à la droite « température → glaces » et « température → noyades »…","ok");
    });
  }
});
