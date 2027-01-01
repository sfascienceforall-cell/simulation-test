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

/* <v8 m6-c07-nuage-droite> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : le nuage se redresse, se renverse, se courbe ; la droite pivote autour de G et r glisse de −1 à 1 */
var M = D.M, H = 630;
SFA.sim({
  id:"m6-c07-nuage-droite", ch:"c07", tag:"Classique",
  titre:"Nuage de points, droite de régression et coefficient r",
  resume:"Le nuage se redresse, se renverse, se courbe : la droite des moindres carrés pivote et r suit en direct.",
  but:"Glisse un point du nuage, ou clique dans une zone vide pour en ajouter un. Observe le point moyen G, la droite de régression de y en x et le coefficient de corrélation r sur sa règle de −1 à 1. Essaie aussi les nuages prêts à l'emploi, dont la parabole.",
  aRetenir:"La droite de régression de y en x passe par le point moyen G(x̄ ; ȳ) et a pour pente a = s<sub>xy</sub> / s<sub>xx</sub>. Le coefficient de corrélation r est toujours compris entre −1 et 1 : proche de 1 ou de −1, les points sont presque alignés ; proche de 0, il n'y a pas de relation <i>linéaire</i>. Le signe de r est celui de la pente.",
  piege:"r ≈ 0 ne veut pas dire « aucun lien » : le nuage en parabole a r = 0 alors que y dépend parfaitement de x. Et r n'est pas la pente de la droite.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24, T0 = 0, G = {}, drag = -1, surv = -1, XX = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    var PRE = {f:[1.8, 1.99, 3.1, 3.9, 5.5, 5.7, 7.1, 7.7, 8.7], n:[5, 2, 7, 3, 6, 4, 7, 2, 5], p:[1.8, 4.95, 7.2, 8.55, 9, 8.55, 7.2, 4.95, 1.8], d:[8.9, 8.5, 7.6, 7.7, 6.2, 5.5, 4.8, 3.8, 2.9]};
    var X = XX.slice(), Y = PRE.f.slice(), gl = null;
    function vers(q){ stop(); if (X.length !== 9 || X.some(function(x, i){ return x !== XX[i]; })){ X = XX.slice(); Y = PRE[q].slice(); gl = null; } else gl = {de:Y.slice(), a:PRE[q], t:0}; }
    k.button("Corrélation forte +", function(){ vers("f"); }); k.button("Corrélation négative", function(){ vers("d"); }); k.button("Pas de lien", function(){ vers("n"); }); k.button("Parabole (y dépend de x !)", function(){ vers("p"); });
    k.button("Retirer un point", function(){ stop(); if (X.length > 3){ X.pop(); Y.pop(); } });
    var show = k.toggle("Montrer la droite et le point moyen G", true), res = k.toggle("Montrer les écarts verticaux", false);
    var demo = D.demo(k, function(){ show.set && show.set(true); drive(0); }), ro = k.readouts(["Droite y = ax + b", "r", "Intensité du lien", "Point moyen G"]), nt = D.note(k);
    function fini(){ if (gl){ Y = gl.a.slice(); gl = null; } }
    function stop(){ if (demo.on){ Y = Y.map(function(y){ return Math.round(y * 100) / 100; }); } demo.stop(); fini(); }
    /* ---- démo : tout vient du temps ---- */
    function mel(q, r, u){ return PRE[q].map(function(y, i){ return D.lerp(y, PRE[r][i], D.ease(D.clamp(u * 1.7 - i * 0.0875, 0, 1))); }); }
    function drive(t){ X = XX.slice(); Y = t < 3.2 ? mel("n", "f", D.u(t, 0.6, 2.9)) : t < 9.2 ? mel("f", "d", D.u(t, 7, 9)) : mel("d", "p", D.u(t, 12.8, 14.8)); }
    var TI = [[0, "Un nombre peut-il mesurer un lien ?"],
      [3.2, [["Presque alignés : "], ["*r* ≈ 0,99", "RO"]], ["la droite monte et passe par le point moyen *G*", "la droite passe par le point moyen *G*"]],
      [7, "On renverse le nuage"],
      [9.2, [["La droite descend : "], ["*r* ≈ −0,99", "RO"]], ["le lien est aussi fort : *r* prend le signe de la pente", "lien aussi fort, signe de la pente"]],
      [12.8, "On courbe le nuage"],
      [15, [["Courbe parfaite, mais "], ["*r* = 0", "RO"]], ["*y* dépend de *x*, mais pas en ligne droite"]],
      [19.4, "Oui, si le lien est une droite", ["*r* mesure l'alignement : regarde toujours le nuage", "*r* mesure l'alignement, rien d'autre"]]];
    /* ---- gestes : glisser un point, en ajouter un ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = -1, bd = 1e9; if (!A) return; X.forEach(function(x, i){ var d = Math.hypot(A.X(x) - p.x, A.Y(Y[i]) - p.y); if (d < bd){ bd = d; best = i; } }); var dans = p.x > A.L && p.x < A.R && p.y > A.T && p.y < A.B, px = D.clamp(Math.round(A.ix(p.x) * 10) / 10, 0, 10), py = D.clamp(Math.round(A.iy(p.y) * 10) / 10, 0, 10);
      if (type === "move"){ surv = bd < 24 ? best : -1; c.cv.style.cursor = bd < 24 ? "grab" : dans ? "crosshair" : "default"; return; }
      if (type === "down"){ if (bd >= 26 && !dans) return; stop(); drag = bd < 26 ? best : -1; if (drag < 0 && X.length < 14){ X.push(px); Y.push(py); drag = X.length - 1; } }
      if ((type === "down" || type === "drag") && drag >= 0){ X[drag] = px; Y[drag] = py; } if (type === "up") drag = -1; });
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, R = reg(X, Y), ok = !isNaN(R.a), okr = !isNaN(R.r), bouge = on ? t < 3.2 || t >= 7 && t < 9.2 || t >= 12.8 && t < 15 : !!gl, rr = Math.abs(R.r) < 1e-9 ? 0 : R.r, para = X.length === 9 && X.every(function(x, i){ return x === XX[i] && Math.abs(Y[i] - PRE.p[i]) < 1e-6; });
      M.page(ctx, W, H); var f2 = function(v){ return D.nz(v, 2); }, sr = okr ? (Math.abs(rr - +rr.toFixed(2)) < 1e-9 ? " = " : " ≈ ") + f2(rr) : " : non défini", fort = words(rr), lien = !okr ? "" : Math.abs(rr) < 0.2 ? "aucun alignement" : "lien " + fort.split(" ").slice(0, fort.indexOf("très") === 0 ? 2 : 1).join(" ").replace("forte", "fort").replace("moyenne", "moyen");
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (bouge) M.head(ctx, W, "Le nuage change de forme", null); else M.head(ctx, W, okr ? [["*r*" + sr, "RO"], [" : " + lien]] : "*r* n'est pas défini", !okr ? "tous les points ont la même abscisse ou la même ordonnée" : para ? ["pourtant *y* dépend de *x* : ces points suivent une parabole", "pourtant les points suivent une parabole"] : Math.abs(rr) < 0.2 ? ["connaître *x* n'aide presque pas à prévoir *y* avec la droite", "la droite ne prévoit presque rien"] : rr > 0 ? ["quand *x* augmente, *y* a tendance à augmenter", "*y* augmente avec *x*"] : ["quand *x* augmente, *y* a tendance à diminuer", "*y* diminue quand *x* augmente"]);
      /* l'équation de la droite */
      if (show.value){ var cc = bouge ? M.pale(ctx, "OR", 0.35) : "OR"; M.eq(ctx, !ok ? ["pas de droite de *y* en *x*"] : Math.abs(R.a) < 1e-9 ? [["*y*", "EN"], ["  =  ", "EN"], [f2(R.b), cc]] : [["*y*", "EN"], ["  =  ", "EN"], [(R.a < -0.004 ? "−" : "") + D.fx(Math.abs(R.a), 2) + " ", cc], ["*x*", "EN"], [R.b < 0 ? "  −  " : "  +  ", cc], [D.fx(Math.abs(R.b), 2), cc]], W / 2, 112, {s:mob ? 32 : 38, mx:W - 40}); }
      var A = G.A = M.axes(ctx, {L:mob ? 40 : 56, R:W - (mob ? 30 : 44), T:166, B:H - 142, x0:0, x1:10, y0:0, y1:10, quad:true, xt:[2, 4, 6, 8, 10].map(function(z){ return [z, String(z)]; }), yt:[2, 4, 6, 8, 10].map(function(z){ return [z, String(z)]; }), nx:"*x*", ny:"*y*"});
      /* parabole : le lien exact, en pointillés */
      if (para && (!on || t >= 15)){ ctx.save(); ctx.globalAlpha *= on ? D.u(t, 15, 15.8) : 1; M.courbe(ctx, function(x){ return 9 - 0.45 * (x - 5) * (x - 5); }, A, 0.53, 9.47, "VE", 2, [7, 5]); ctx.restore(); }
      if (show.value && ok){ var ec = res.value; if (ec) X.forEach(function(x, i){ M.line(ctx, [[A.X(x), A.Y(Y[i])], [A.X(x), A.Y(R.a * x + R.b)]], "RO", 1.8); });
        M.courbe(ctx, function(x){ return R.a * x + R.b; }, A, 0, 10, "OR", 3.2); var gx = A.X(R.mx), gy = A.Y(R.my); M.line(ctx, [[gx, A.B], [gx, gy], [A.L, gy]], "VE", 1.3, [3, 4]); }
      X.forEach(function(x, i){ var px = A.X(x), py = A.Y(Y[i]); if (drag === i || surv === i) M.poi(ctx, px, py, "BL", 8); else { M.pt(ctx, px, py, "BL", mob ? 6 : 6.8); } });
      if (!on && drag < 0 && surv < 0 && !bouge){ var ap = Math.min(6, X.length - 1); D.appel(ctx, A.X(X[ap]), A.Y(Y[ap]), 8, "#1f5fbf", T0); }
      if (show.value && ok){ M.cercle(ctx, gx, gy, 8.5, "VE", 2.6, true); M.pt(ctx, gx, gy, "VE", 3); var vx = gx + (R.a >= 0 ? 15 : -15), vy = gy + 19; M.T(ctx, "*G*", vx, vy, {s:20, c:"VE", a:"center"}); }
      /* la règle de r */
      var yr = H - 62, xa = mob ? 40 : 70, xb = W - xa, xr = function(v){ return D.lerp(xa, xb, (v + 1) / 2); }; M.line(ctx, [[xa, yr], [xb, yr]], "EN", 1.6); for (var i = -10; i <= 10; i++) M.line(ctx, [[xr(i / 10), yr], [xr(i / 10), yr + (i % 5 ? 5 : 9)]], "EN", i % 5 ? 1 : 1.5); [[-1, "−1"], [0, "0"], [1, "1"]].forEach(function(z){ M.T(ctx, z[1], xr(z[0]), yr + 22, {s:16, c:"GR", a:"center"}); });
      M.T(ctx, mob ? "descend" : "alignés, ça descend", xa - (mob ? 14 : 24), yr + 43, {s:15, st:"i", c:"GR"}); M.T(ctx, "pas alignés", xr(0), yr + 43, {s:15, st:"i", c:"GR", a:"center"}); M.T(ctx, mob ? "monte" : "alignés, ça monte", xb + (mob ? 14 : 24), yr + 43, {s:15, st:"i", c:"GR", a:"right"});
      if (okr){ var qx = xr(rr); M.line(ctx, [[xr(0), yr], [qx, yr]], "RO", 4.5); M.pt(ctx, qx, yr, "RO", 8); M.T(ctx, on && bouge ? "*r*" : "*r*" + sr, D.clamp(qx, 60, W - 60), yr - 24, {s:22, c:"RO", a:"center"}); }
      V.end();
      ro.set(0, on && t < 3.2 ? "?" : !ok ? "—" : Math.abs(R.a) < 1e-9 ? "y = " + f2(R.b) : "y = " + (R.a < -0.004 ? "−" : "") + D.fx(Math.abs(R.a), 2) + "·x " + (R.b < 0 ? "− " : "+ ") + D.fx(Math.abs(R.b), 2)); ro.set(1, on && t < 3.2 ? "?" : okr ? D.fx(rr, 3) : "non défini"); ro.set(2, on && t < 3.2 ? "?" : okr ? fort : "non défini"); ro.set(3, "(" + D.fx(R.mx, 2) + " ; " + D.fx(R.my, 2) + ")");
      nt(!okr ? "r n'a pas de sens quand tous les points ont la même abscisse ou la même ordonnée." : para && (!on || t >= 15) ? "Ces points vérifient y = 9 − 0,45 (x − 5)² : le lien est parfait, mais il n'est pas linéaire. r = 0 ne veut donc pas dire « aucun lien »." : "La droite passe toujours par G, le point moyen. r a le signe de la pente, mais il ne la mesure pas. (Coefficients arrondis au centième ; valeurs d'exemple.)", para && (!on || t >= 15) ? "warn" : ""); }
    k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (gl){ gl.t += dt / 1.3; Y = gl.de.map(function(y, i){ return D.lerp(y, gl.a[i], D.ease(D.clamp(gl.t * 1.7 - i * 0.0875, 0, 1))); }); if (gl.t >= 1) fini(); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c07-nuage-droite> */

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
