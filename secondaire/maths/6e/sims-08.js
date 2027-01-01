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
/* Chapitre 8 : analyse combinatoire et binôme de Newton */
function fact(n){ var r=1; for(var i=2;i<=n;i++) r*=i; return r; }
function Aar(n,k){ var r=1; for(var i=0;i<k;i++) r*=(n-i); return r; }
function Cbin(n,k){ if(k<0||k>n) return 0; k=Math.min(k,n-k); var r=1; for(var i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); }
var big=function(S,x){ return M6.int(x); };

SFA.sim({
  id:"m6-c08-arbre", ch:"c08", tag:"Classique",
  titre:"L'arbre des choix : compter les chemins",
  resume:"Choisis n objets et k places : l'arbre se déploie et le nombre de feuilles est le nombre de cas.",
  but:"Choisis n, k, avec ou sans répétition. Chaque chemin de l'arbre est une façon de choisir : clique sur une feuille pour le mettre en gras. Si l'ordre ne compte pas, les chemins qui utilisent les mêmes lettres ont la même couleur.",
  aRetenir:"Principe multiplicatif : si on fait des choix successifs, on multiplie les nombres de possibilités. Sans répétition : A(n ; k) = n·(n−1)·…·(n−k+1) arrangements. Si l'ordre ne compte pas, chaque groupe de k lettres est compté k! fois : C(n ; k) = A(n ; k) / k!. Avec répétition : n<sup>k</sup>.",
  piege:"On additionne seulement des cas qui s'excluent (« ou »). Pour des choix qui se suivent (« et »), on multiplie. Et 0! = 1, pas 0.",
  build:function(k,S){
    var c=M6.canvas(k,.95,400), P=S.draw.palette;
    var n=k.slider("Nombre d'objets n",2,5,1,4,"",null), kk=k.slider("Nombre de choix k",1,3,1,2,"",null);
    var rep=k.toggle("Avec répétition (on peut reprendre le même objet)",false);
    var ordre=k.seg("L'ordre compte-t-il ?",[["o","Oui (arrangement)"],["n","Non (combinaison)"]],"o");
    var idx=k.slider("Chemin n° (en gras)",1,60,1,1,"",null);
    var ro=k.readouts(["Nombre de chemins","Calcul","Groupes (ordre ignoré)","Chemin en gras"]);
    var nt=k.note("","ok"), geo=null;
    function paths(N,K,R){ var out=[]; (function rec(cur){ if(cur.length===K){ out.push(cur.slice()); return; } for(var i=0;i<N;i++){ if(!R&&cur.indexOf(i)>=0) continue; cur.push(i); rec(cur); cur.pop(); } })([]); return out; }
    k.draw(function(){
      c.clear(); var ctx=c.ctx, N=n.value, K=kk.value, R=rep.value;
      if(!R&&K>N){ K=N; kk.set(N); }
      var ps=paths(N,K,R), cnt=ps.length;
      idx.el.max=cnt; if(idx.value>cnt) idx.set(cnt);
      var letters="ABCDE", sel=Math.max(1,Math.min(cnt,idx.value))-1;
      var W=c.W,H=c.H, L=22, Rm=Math.min(70,W*0.18), T=34, B=44, dx=(W-L-Rm)/K, dy=(H-T-B)/Math.max(1,cnt-1), fs=M6.fs(c,12);
      var colorOf={}, ng=0;
      function key(p){ return R?p.join(","):p.slice().sort().join(","); }
      ps.forEach(function(p){ var q=key(p); if(!(q in colorOf)){ colorOf[q]=ng++; } });
      var useGroups=(ordre.value==="n"&&!R);
      function col(p){ if(!useGroups) return P.mat; var h=Math.round(colorOf[key(p)]*360/Math.max(1,ng)); return "hsl("+h+",62%,42%)"; }
      var drawn={}, ys=[];
      ps.forEach(function(p,j){ var y=T+(cnt>1?j*dy:(H-T-B)/2); ys.push(y);
        for(var lv=1;lv<=K;lv++){ var pref=p.slice(0,lv).join("-"); if(!drawn[pref]) drawn[pref]={ys:[]}; drawn[pref].ys.push(y); } });
      function ny(pref){ var d=drawn[pref]; return d.ys.reduce(function(a,b){return a+b;},0)/d.ys.length; }
      var mid=T+(H-T-B)/2;
      ctx.save(); ctx.lineWidth=1.3; ctx.strokeStyle="#cfd6e4";
      Object.keys(drawn).forEach(function(pref){ var arr=pref.split("-").map(Number), lv=arr.length, y1=ny(pref), x1=L+lv*dx, x0=L+(lv-1)*dx, y0=lv===1?mid:ny(arr.slice(0,lv-1).join("-")); ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1); ctx.stroke(); });
      ctx.restore();
      var rd=cnt>40?2.5:(cnt>20?3.8:5.5);
      ps.forEach(function(p,j){ var y=ys[j]; S.draw.dot(c,L+K*dx,y,rd,col(p)); if(cnt<=24) S.draw.text(c,p.map(function(i){return letters[i];}).join(""),L+K*dx+11,y,{size:fs+(cnt<=12?1:0),align:"left",color:col(p)}); });
      var sp=ps[sel], pts=[[L,mid]]; for(var lv=1;lv<=K;lv++){ pts.push([L+lv*dx,ny(sp.slice(0,lv).join("-"))]); }
      ctx.save(); ctx.strokeStyle=P.red; ctx.lineWidth=3.6; ctx.lineJoin="round"; ctx.beginPath(); pts.forEach(function(q,i){ if(i===0) ctx.moveTo(q[0],q[1]); else ctx.lineTo(q[0],q[1]); }); ctx.stroke(); ctx.restore();
      pts.forEach(function(q,i){ if(i>0){ ctx.fillStyle="#fff"; ctx.strokeStyle=P.red; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(q[0],q[1],10,0,6.2832); ctx.fill(); ctx.stroke(); S.draw.text(c,letters[sp[i-1]],q[0],q[1]+0.5,{size:12.5,color:P.red}); } });
      S.draw.dot(c,L,mid,6,P.ink); S.draw.text(c,"départ",L+4,mid-16,{size:fs,align:"left",color:P.grey});
      for(lv=1;lv<=K;lv++) S.draw.text(c,(dx>150?"choix n° "+lv+" : "+(R?N:N-lv+1)+" possibilité"+((R?N:N-lv+1)>1?"s":""):"choix "+lv+" : "+(R?N:N-lv+1)),L+lv*dx-dx/2,H-B+22,{size:fs,color:P.grey});
      var calc=[]; for(var i=0;i<K;i++) calc.push(R?N:(N-i)); var total=R?Math.pow(N,K):Aar(N,K);
      ro.set(0,big(S,cnt)); ro.set(1,calc.join(" × ")+" = "+big(S,total));
      var word=sp.map(function(i){return letters[i];}).join("");
      ro.set(3,word);
      M6.tag(S,c,cnt+" chemins",10,18,P.mat,{size:M6.fs(c,12.5)});
      geo={ys:ys,x:L+K*dx,L:L,dx:dx,T:T,B:B};
      if(R){ ro.set(2,"—"); nt.set(ordre.value==="n"?"Les combinaisons avec répétition ne sont pas traitées ici : l'arbre montre les listes ordonnées, n<sup>k</sup> = "+big(S,total)+".":"Avec répétition, à chaque étape il reste n choix : n<sup>k</sup> = "+N+"<sup>"+K+"</sup> = "+big(S,total)+".","ok"); }
      else { ro.set(2,useGroups?(big(S,Cbin(N,K))+" = "+big(S,total)+" / "+K+"!"):"—");
        nt.set(useGroups?"Même couleur = mêmes lettres dans un autre ordre. Chaque groupe est vu k! = "+fact(K)+" fois : "+big(S,total)+" / "+fact(K)+" = "+big(S,Cbin(N,K))+" combinaisons C("+N+" ; "+K+").":"Sans répétition, le nombre de choix diminue de 1 à chaque étape : A("+N+" ; "+K+") = "+big(S,total)+".","ok"); }
    });
    c.pointer(function(type,p){ if(!geo) return; if(type==="move"){ c.cv.style.cursor=p.x>geo.x-20?"pointer":"default"; return; }
      if((type==="down"||type==="drag")&&p.x>geo.x-24){ var best=0,bd=1e9; geo.ys.forEach(function(y,i){ var d=Math.abs(y-p.y); if(d<bd){bd=d;best=i;} }); idx.set(best+1); k.redraw(); } });
  }
});

/* <v8 m6-c08-pascal> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une bille descend le triangle, à gauche (a) ou à droite (b) ; on compte les chemins vers une case, ils arrivent par les deux cases du dessus, donc les nombres s'additionnent ; la ligne n donne (a + b)ⁿ */
var CA = "#0f7a5c", CB = "#6236c4";
function Cb(n, k){ if (k < 0 || k > n) return 0; var r = 1, i; for (i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
/* tous les mots de n lettres avec k lettres b ; d'abord ceux qui finissent par b (dernier pas à droite : on vient de la case du dessus à gauche) */
function mots(n, k){ if (k < 0 || k > n) return []; if (!n) return [""]; return mots(n - 1, k - 1).map(function(m){ return m + "b"; }).concat(mots(n - 1, k).map(function(m){ return m + "a"; })); }
function pw(l, e){ return e === 0 ? "" : e === 1 ? l : l + "^{" + e + "}"; }
function terme(n, k){ var v = Cb(n, k), t = pw("a", n - k) + pw("b", k); return (v === 1 && t ? "" : String(v)) + t; }
function hx(t){ return t.replace(/\^\{(\d+)\}/g, "<sup>$1</sup>"); }
SFA.sim({
  id: "m6-c08-pascal", ch: "c08", tag: "Chemins et coefficients",
  titre: "Triangle de Pascal et binôme de Newton : compter les chemins",
  resume: "Une bille descend à gauche ou à droite : 6 chemins mènent à la case du milieu, 3 + 3 = 6, et c'est le coefficient de a²b² dans (a + b)⁴.",
  but: "Clique une case du triangle : les billes parcourent tous les chemins qui y mènent. Compte ceux qui arrivent par la case du dessus à gauche (bleu) et à droite (orange), puis retrouve la ligne n dans le développement de (a + b)ⁿ.",
  aRetenir: "Le nombre de chemins vers la case k de la ligne n est « k parmi n », noté ici C(n ; k). On y arrive par l'une des deux cases du dessus, donc C(n ; k) = C(n − 1 ; k − 1) + C(n − 1 ; k) (pour k de 1 à n − 1 ; au bord, on a 1). Ce sont les coefficients de (a + b)<sup>n</sup>. La somme de la ligne n vaut 2<sup>n</sup> et le triangle est symétrique : C(n ; k) = C(n ; n − k).",
  piege: "La première ligne est la ligne n = 0 et la première case est k = 0 : « 2 parmi 4 » = 6 est donc dans la 5e ligne, 3e case. Et (a + b)² n'est pas a² + b² : deux chemins, ab et ba, donnent le terme 2ab.",
  build: function(k, S){
    var VH = 610, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28;
    var st = {n: 4, k: 2, R: 4, Rt: 4, g: 99, T: 0, wake: 5, W: mots(4, 2), down: false};
    var sl = k.slider("Ligne n du binôme", 0, 9, 1, 4, "", function(v){ stop(); choisir(v, Math.min(st.k, v)); });
    var par = k.toggle("Colorer les nombres impairs", false, function(v){ stop(); if (v) st.Rt = 9; });
    k.button("Relancer les billes", function(){ stop(); st.g = 0; }, true);
    var demo = D.demo(k, function(){ depart(); drive(0); }), ro = k.readouts(["Case choisie", "Nombre de chemins", "Somme de la ligne n", "Terme de (a + b)<sup>n</sup>"]), nt = D.note(k);
    function stop(){ if (demo.on) st.g = 99; demo.stop(); }
    function depart(){ st.n = 4; st.k = 2; st.W = mots(4, 2); st.Rt = 4; sl.set(4); par.set(false); }
    function choisir(n, q){ st.n = n; st.k = q; st.W = mots(n, q); st.g = 0; st.Rt = Math.max(st.Rt, n); sl.set(n); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ st.dt = t; if (st.R > 4) st.R = Math.max(4, st.R - 0.4); }
    function arr(i){ return 3.2 + 0.95 * i; }
    function titre(t){ var m = 0, i; for (i = 0; i < 6; i++) if (t >= arr(i)) m++; return D.titre(t, [[0, "Combien de chemins ?", ["à chaque ligne, la bille part à gauche ou à droite", "à chaque ligne : gauche ou droite"]], [1.5, m ? [["Chemins trouvés : "], [String(m), D.RED]] : "On les parcourt un par un", ["4 pas, dont 2 vers la droite"]],
        [8.1, [["6 chemins : « 2 parmi 4 »", D.RED]], ["on choisit les 2 pas à droite parmi les 4 pas"]], [11.2, [["3", D.BLUE], [" + "], ["3", D.OTX], [" = 6"]], ["3 arrivent par la gauche, 3 par la droite"]], [14.4, "La même addition partout", ["chaque case : la somme des deux cases au-dessus", "la somme des deux cases au-dessus"]],
        [18.2, [["Gauche : a", CA], [", "], ["droite : b", CB]], ["6 chemins avec deux a et deux b : 6a^{2}b^{2}"]], [21.4, [["(a + b)^{4} : 1, 4, 6, 4, 1", D.RED]], ["la ligne 4 donne les coefficients"]], [24.8, [["Ligne 4 : 2^{4} = 16 chemins", D.RED]], ["1 + 4 + 6 + 4 + 1 = 16 : à chaque pas, 2 choix", "1 + 4 + 6 + 4 + 1 = 16"]]]); }
    /* ---- gestes ---- */
    function vise(p){ var o = null, b = 1e9; (G.c || []).forEach(function(q){ var d = Math.hypot(q[0] - p.x, q[1] - p.y); if (d < b){ b = d; o = q; } }); return o && b < Math.max(G.r + 4, 17) ? o : null; }
    c.pointer(function(type, q){ var p = V.pt(q), z = vise(p); if (type === "move"){ c.cv.style.cursor = z ? "pointer" : "default"; return; } if (type === "down") st.down = !!z; if (z && (type === "down" || type === "drag" && st.down && (z[2] !== st.n || z[3] !== st.k))){ stop(); choisir(z[2], z[3]); } if (type === "up") st.down = false; k.redraw(); });
    /* ---- dessin ---- */
    function bille(ctx, x, y, r, col){ D.raw(ctx, function(){ var b = D.nt(ctx, col); ctx.save(); if (!D.dk(ctx)){ ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.3, [[0, D.shade(b, 0.7)], [0.5, b], [1, D.shade(b, -0.32)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); }); }
    /* « k parmi n » : parenthèses et deux nombres l'un sur l'autre ; renvoie la largeur */
    function parmi(ctx, x, y, s, n, q, col){ var w = Math.max(D.tw(ctx, String(n), s, 800), D.tw(ctx, String(q), s, 800)), h = s * 1.22, i = s * 0.36; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * 0.12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + i, y - h); ctx.quadraticCurveTo(x - i * 0.3, y, x + i, y + h); ctx.moveTo(x + i + w + 5, y - h); ctx.quadraticCurveTo(x + 2.3 * i + w + 5, y, x + i + w + 5, y + h); ctx.stroke(); ctx.restore(); D.T(ctx, String(n), x + i + 2.5 + w / 2, y - s * 0.56, {s: s, w: 800, c: col}); D.T(ctx, String(q), x + i + 2.5 + w / 2, y + s * 0.6, {s: s, w: 800, c: col}); return w + 2 * i + 5; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, n0 = st.n, k0 = st.k, C = Cb(n0, k0), g1 = Cb(n0 - 1, k0 - 1), d1 = Cb(n0 - 1, k0), i, j, n, q, L = st.W, m = 0, B = [];
      /* billes en route : [mot, avancement de 0 à 1, couleur] */
      var gap = C <= 10 ? 0.5 : 4.5 / C, du = 0.5 + 0.22 * n0, U = L.map(function(w, i2){ return on ? D.u(t, arr(i2) - 1.7, arr(i2)) : D.u(st.g, i2 * gap, i2 * gap + du); }); U.forEach(function(u){ if (u >= 1) m++; }); var fin = m === C;
      function cou(w){ return w.slice(-1) === "b" ? D.BLUE : D.ORANGE; }
      L.forEach(function(w, i2){ if (U[i2] > 0 && U[i2] < 1) B.push([w, U[i2], cou(w)]); });
      if (on && t > 18.6 && t < 21.4) L.forEach(function(w, i2){ var u = D.u(t, 18.6 + 0.2 * i2, 20.2 + 0.2 * i2); if (u > 0 && u < 1) B.push([w, u, D.RED]); });
      if (on && t > 21.6) for (i = 0; i < 16; i++){ var u0 = (t - 21.6 - 0.34 * i) / 1.7, w0 = "", z = (i * 7) % 16; for (j = 0; j < 4; j++) w0 += (z >> j) & 1 ? "b" : "a"; if (u0 > 0 && u0 < 1) B.push([w0, u0, D.RED]); }
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (!fin) D.head(ctx, W, [["Chemins trouvés : "], [String(m), D.RED]], [n0 + " pas, dont " + k0 + " vers la droite"]);
      else D.head(ctx, W, [[C + (C > 1 ? " chemins : « " : " chemin : « ") + k0 + " parmi " + n0 + " »", D.RED]], !n0 ? ["le point de départ : aucun pas à faire"] : k0 === 0 ? ["toujours à gauche : une seule façon de descendre"] : k0 === n0 ? ["toujours à droite : une seule façon de descendre"] : [g1 + " par la gauche + " + d1 + " par la droite = " + C]);
      /* ---- le triangle ---- */
      var y0 = 90, hA = 360, R = st.R, rr = D.clamp(Math.min((W - 62) / (R + 0.95) * 0.455, (hA - 52) / (R + 0.9) * 0.44), 11, 25), px = Math.min(88, (W - 62 - 2 * rr) / Math.max(1, R)), py = (hA - 28 - 34 - 2 * rr) / Math.max(1, R), cx = 40 + (W - 62) / 2, y1 = y0 + 24 + rr, nmax = Math.min(9, Math.ceil(R - 1e-6)); G.r = rr; G.c = []; D.card(ctx, 10, y0, W - 20, hA);
      function X(a, b){ return cx + (b - a / 2) * px; } function Y(a){ return y1 + a * py; } function al(a){ return D.clamp(1 - (a - R) * 1.6, 0, 1); }
      ctx.save(); ctx.beginPath(); ctx.rect(11, y0 + 1, W - 22, hA - 2); ctx.clip();
      /* la ligne n, en bandeau */
      var band = on ? D.u(t, 21.2, 21.8) : 1; if (band > 0){ ctx.save(); ctx.globalAlpha = band; D.raw(ctx, function(){ D.rr(ctx, X(n0, 0) - rr - 5, Y(n0) - rr - 4, n0 * px + 2 * rr + 10, 2 * rr + 8, rr + 4); ctx.fillStyle = D.rgba(D.nt(ctx, D.RED), dk ? 0.2 : 0.1); ctx.fill(); }); ctx.restore(); }
      for (n = 0; n <= nmax; n++){ ctx.save(); ctx.globalAlpha = al(n); D.T(ctx, n === 0 ? "n = 0" : String(n), n === 0 ? 20 : 27, Y(n), {s: 13, w: n === n0 ? 800 : 600, c: n === n0 ? D.RED : D.MUT, a: n === 0 ? "left" : "center"}); ctx.restore(); }
      /* rigoles */
      var lr = Math.max(4, rr * 0.42); D.raw(ctx, function(){ [[lr + 2, dk ? "#33496d" : "#c9d4e1"], [lr - 1, dk ? "#1f2f49" : "#eef2f7"]].forEach(function(z){ for (n = 0; n < nmax; n++){ ctx.save(); ctx.globalAlpha = al(n + 1); for (q = 0; q <= n; q++){ D.line(ctx, [[X(n, q), Y(n)], [X(n + 1, q), Y(n + 1)]], z[1], z[0]); D.line(ctx, [[X(n, q), Y(n)], [X(n + 1, q + 1), Y(n + 1)]], z[1], z[0]); } ctx.restore(); } }); });
      /* chemins déjà parcourus : un trait par chemin s'ils sont peu nombreux, sinon une rigole d'autant plus large qu'elle a servi */
      function trace(w, u){ var P = [[X(0, 0), Y(0)]], b = 0, s = u * w.length, f; for (j = 0; j < w.length && j < s; j++){ f = Math.min(1, s - j); var b2 = b + (w[j] === "b" ? 1 : 0); P.push([D.lerp(X(j, b), X(j + 1, b2), f), D.lerp(Y(j), Y(j + 1), f)]); b = b2; } return P; }
      var ta = on ? 1 - 0.75 * D.u(t, 14.2, 14.8) : 1; ctx.save(); ctx.globalAlpha = ta;
      if (C <= 10) L.forEach(function(w, i2){ if (U[i2] <= 0 || !n0) return; var o = (i2 - (C - 1) / 2) * Math.min(3.2, 15 / C); D.line(ctx, trace(w, U[i2]).map(function(p){ return [p[0] + o, p[1]]; }), cou(w), 2.6); });
      else { var E = {}; L.forEach(function(w, i2){ if (U[i2] < 1) return; var b = 0; for (j = 0; j < n0; j++){ var e = j + "|" + b + "|" + w[j]; E[e] = E[e] || [0, 0]; E[e][w.slice(-1) === "b" ? 0 : 1]++; if (w[j] === "b") b++; } }); Object.keys(E).forEach(function(e){ var z = e.split("|"), a = +z[0], b = +z[1], b2 = b + (z[2] === "b" ? 1 : 0), w1 = E[e][0] / C * 13, w2 = E[e][1] / C * 13; [[w1, -w2 / 2, D.BLUE], [w2, w1 / 2, D.ORANGE]].forEach(function(f){ if (f[0] > 0) D.line(ctx, [[X(a, b) + f[1], Y(a)], [X(a + 1, b2) + f[1], Y(a + 1)]], f[2], Math.max(1.4, f[0])); }); }); }
      ctx.restore();
      /* cases */
      var duo = n0 > 0 && (on ? t >= 11.2 && t < 14.4 : fin), fs = Math.max(12.2, Math.min(21, rr * 0.92));
      for (n = 0; n <= nmax; n++) for (q = 0; q <= n; q++){ var x = X(n, q), y = Y(n), v = Cb(n, q), cible = n === n0 && q === k0, pg = duo && n === n0 - 1 && q === k0 - 1, pd = duo && n === n0 - 1 && q === k0, vu = on ? (t >= 14.6 + 0.6 * n ? 1 : t >= 11.2 && n === 3 && (q === 1 || q === 2) ? 1 : 0) : 1, tx = cible ? (fin ? String(C) : m ? String(m) : "?") : vu ? String(v) : "", imp = par.value && v % 2, plein = cible ? D.RED : pg ? D.BLUE : pd ? D.ORANGE : null, pop = on && n > 0 ? 1 + 0.16 * Math.sin(Math.PI * D.u(t, 14.6 + 0.6 * n, 15.1 + 0.6 * n)) : 1; if (al(n) > 0.5) G.c.push([x, y, n, q]);
        ctx.save(); ctx.globalAlpha = al(n); D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.24)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } var b = plein ? D.nt(ctx, plein) : null, r1 = rr * pop; ctx.beginPath(); ctx.arc(x, y, r1, 0, 6.2832); ctx.fillStyle = D.lin(ctx, 0, y - r1, 0, y + r1, b ? [[0, D.shade(b, 0.22)], [1, D.shade(b, -0.12)]] : imp ? dk ? [[0, "#3d6aa8"], [1, "#2c5188"]] : [[0, "#b9d3f0"], [1, "#94b9e2"]] : dk ? [[0, "#2c4060"], [1, "#1f2f49"]] : [[0, "#ffffff"], [1, "#e9eef5"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = b ? D.shade(b, -0.25) : dk ? "#57709a" : "#b4c1d1"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, r1 - 0.6, 0, 6.2832); ctx.stroke(); });
        if (tx) D.raw(ctx, function(){ D.T(ctx, tx, x, y + 0.5, {s: tx.length > 2 ? Math.max(12.2, fs * 0.84) : fs, w: 800, c: plein ? dk ? "#14161c" : pd ? "#2b1700" : "#ffffff" : dk ? "#e7eefa" : D.INK}); }); ctx.restore(); }
      /* flèches des deux cases du dessus */
      if (duo) [[k0 - 1, D.BLUE, g1], [k0, D.OTX, d1]].forEach(function(z){ if (!z[2]) return; var xa = X(n0 - 1, z[0]), ya = Y(n0 - 1), xb = X(n0, k0), yb = Y(n0), l = Math.hypot(xb - xa, yb - ya), f = (rr + 1) / l; if (l > 2 * rr + 9) D.arrow(ctx, D.lerp(xa, xb, f), D.lerp(ya, yb, f), D.lerp(xb, xa, f), D.lerp(yb, ya, f), z[1], 4.5, 12); });
      /* monômes sous la ligne n ; pendant le comptage, le coefficient de la case reste caché */
      var cache = "?" + (n0 ? pw("a", n0 - k0) + pw("b", k0) : "");
      if (n0 === nmax && R === n0) for (q = 0; q <= n0; q++){ var ma = on ? q === k0 ? D.u(t, 18.2, 18.7) : D.u(t, 21.4, 21.9) : 1, mt = q === k0 && !fin ? cache : terme(n0, q); if (ma > 0 && D.tw(ctx, terme(n0, Math.floor(n0 / 2)), 14, 800) < px - 6){ ctx.save(); ctx.globalAlpha = ma; D.T(ctx, mt, X(n0, q), Y(n0) + rr + 15, {s: px > 60 ? 17 : 14, w: 800, c: q === k0 ? D.RED : D.INK}); ctx.restore(); } }
      /* billes */
      var rb = Math.max(6.5, rr * 0.42); B.forEach(function(b){ var w = b[0], s = b[1] * w.length, f = Math.min(w.length - 1, Math.floor(s)), e = s - f, q0 = w.slice(0, f).split("b").length - 1, q1 = q0 + (w[f] === "b" ? 1 : 0); bille(ctx, D.lerp(X(f, q0), X(f + 1, q1), e), D.lerp(Y(f), Y(f + 1), e) - Math.sin(Math.PI * e) * py * 0.16, rb, b[2]); });
      if (on && t < 1.5) bille(ctx, X(0, 0), Y(0) + Math.sin(t * 6) * 2, rb, D.RED);
      if (!on && fin && !st.down){ var qa = k0 < n0 ? k0 + 1 : Math.max(0, k0 - 1); D.appel(ctx, X(n0, qa), Y(n0), rr + 1, D.RED, st.T); }
      ctx.restore();
      /* en haut à droite : le coefficient binomial */
      if (!on || t >= 8.1){ var sp = mob ? 16 : 21, vt = " = " + (fin ? C : "?"), wv = D.tw(ctx, vt, sp + 1, 800), wp = D.tw(ctx, String(n0), sp, 800) + 0.72 * sp + 5, xp = W - 22 - wv - wp; parmi(ctx, xp, y0 + 36, sp, n0, k0, D.RED); D.T(ctx, vt, W - 22, y0 + 36, {s: sp + 1, w: 800, c: D.RED, a: "right"}); }
      /* ---- les mots, et le développement ---- */
      var yb2 = y0 + hA + 8, hb = VH - 10 - yb2; D.card(ctx, 10, yb2, W - 20, hb); D.seg(ctx, [["chaque pas : ", D.MUT], ["à gauche a", CA], [", ", D.MUT], ["à droite b", CB]], 22, yb2 + 17, mob ? 13.5 : 14.5, "left");
      var sm = 20, lw, cw, par2; function cale(){ lw = sm * 0.74; cw = n0 * lw + 12; par2 = Math.max(1, Math.floor((W - 44 + 5) / (cw + 5))); } for (cale(); sm > 14 && (C > par2 * 2 || n0 > 6); sm -= 0.5) cale(); cale(); var hm2 = sm + 7, cap = par2 * 2, xm = 22, ym = yb2 + 31 + hm2 / 2; if (n0) L.forEach(function(w, i2){ if (U[i2] < 1) return; if (C > cap && i2 >= cap - 2){ if (i2 === cap - 2) D.T(ctx, fin ? "… " + C + " mots en tout" : "…", 22 + Math.max(0, par2 - 2) * (cw + 5) + 4, ym + hm2 + 4, {s: 13, w: 800, a: "left", c: D.MUT}); return; } var x2 = xm + (i2 % par2) * (cw + 5), y2 = ym + Math.floor(i2 / par2) * (hm2 + 4);
        D.raw(ctx, function(){ D.rr(ctx, x2, y2 - hm2 / 2, cw, hm2, 6); ctx.fillStyle = D.rgba(D.nt(ctx, cou(w)), dk ? 0.2 : 0.12); ctx.fill(); }); ctx.strokeStyle = cou(w); ctx.lineWidth = 1.2; D.rr(ctx, x2, y2 - hm2 / 2, cw, hm2, 6); ctx.stroke(); for (j = 0; j < n0; j++) D.T(ctx, w[j], x2 + 6 + (j + 0.5) * lw, y2, {s: sm, w: 800, c: w[j] === "a" ? CA : CB}); });
      /* (a + b)ⁿ : termes mis à la ligne, celui de la case en rouge */
      var dv = on ? t < 18.2 ? 0 : t < 21.4 ? 1 : 2 : 2, tk = [["(a + b)" + (n0 === 1 ? "" : "^{" + n0 + "}") + " = ", D.INK]]; if (!dv) tk.push(["?", D.MUT]); else if (dv === 1) tk.push(["… + ", D.MUT], [terme(4, 2), D.RED], [" + …", D.MUT]); else for (q = 0; q <= n0; q++) tk.push([q === k0 && !fin ? cache : terme(n0, q), q === k0 ? D.RED : D.INK, q < n0 ? " + " : ""]);
      var s1, lig = null; function coupe(s){ var l = [[]], x3 = 0; tk.forEach(function(z){ var w = D.tw(ctx, z[0], s, 800); if (x3 + w + (z[2] ? D.tw(ctx, " +", s, 800) : 0) > W - 44 && l[l.length - 1].length){ l.push([]); x3 = 0; } l[l.length - 1].push([z[0], z[1]]); if (z[2]) l[l.length - 1].push([z[2], D.INK]); x3 += w + (z[2] ? D.tw(ctx, z[2], s, 800) : 0); }); return l; }
      [[mob ? 19 : 22, 14.4, 1], [17, 15, 2], [14.4, 14.4, 9]].some(function(z){ for (s1 = z[0]; s1 >= z[1]; s1 -= 0.4){ lig = coupe(s1); if (lig.length <= z[2]) return true; } return false; }); var ih = Math.min(24, 58 / lig.length); lig.forEach(function(l, i3){ D.seg(ctx, l, 22, yb2 + hb - 18 - (lig.length - 1 - i3) * ih, s1, "left"); });
      V.end();
      ro.set(0, "n = " + n0 + ", k = " + k0); ro.set(1, on && t < 8.1 || !fin ? "?" : n0 && k0 && k0 < n0 && (!on || t >= 11.2) ? C + " = " + g1 + " + " + d1 : String(C)); ro.set(2, on && t < 24.8 ? "?" : "2<sup>" + n0 + "</sup> = " + Math.pow(2, n0)); ro.set(3, on && t < 18.2 || !fin ? "?" : hx(terme(n0, k0)));
      if (on && t < 11.2) nt("Un chemin de 4 pas s'écrit avec 4 lettres : a pour un pas à gauche, b pour un pas à droite. Arriver à la case marquée, c'est écrire deux a et deux b.");
      else if (par.value && !on) nt("Les nombres impairs sont en bleu clair : à l'intérieur du triangle, une case est impaire quand une seule des deux cases du dessus l'est. Les lignes 0, 1, 3 et 7 sont entièrement impaires.");
      else if (!fin) nt("Bleu : chemins qui arrivent par la case du dessus à gauche. Orange : par la case du dessus à droite.");
      else if (n0 && k0 && k0 < n0) nt("Développer (a + b)<sup>" + n0 + "</sup>, c'est choisir a ou b dans chaque facteur, comme la bille à chaque ligne. " + C + " choix donnent " + hx(pw("a", n0 - k0) + pw("b", k0)) + " : le coefficient est " + C + "." + (2 * k0 !== n0 ? " Par symétrie, « " + (n0 - k0) + " parmi " + n0 + " » vaut aussi " + C + "." : ""), "ok");
      else nt("Au bord du triangle, il n'y a qu'un seul chemin : le coefficient vaut 1. Clique une case à l'intérieur.");
    }
    depart(); drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; } drive(demo.t); } else { if (st.g < 20){ st.g += dt; st.wake = Math.max(st.wake, 4); } var d = st.Rt - st.R; if (d){ st.R = Math.abs(d) < 0.02 ? st.Rt : st.R + d * Math.min(1, dt * 6); st.wake = 5; } } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m6-c08-pascal> */

/* <v8 m6-c08-arrangement-combinaison> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : dix coureurs, un podium ; on permute les trois choisis, puis le podium s'aplatit : l'ordre ne compte plus */
var Q = D.Q, H = 620;
SFA.sim({
  id:"m6-c08-arrangement-combinaison", ch:"c08", tag:"Arrangement ou combinaison ?",
  titre:"Podium ou comité : l'ordre change tout",
  resume:"10 coureurs : 720 podiums possibles, mais seulement 120 trios. Chaque trio donne 3 × 2 × 1 = 6 podiums.",
  but:"Choisis n personnes et k places. Glisse un coureur sur une marche, ou échange deux coureurs du podium : en mode « podium » l'ordre compte (arrangement), en mode « comité » il ne compte pas (combinaison). Glisse la maquette pour la tourner.",
  aRetenir:"Quand l'ordre compte : A(n ; k) = n × (n − 1) × … (k facteurs) = n! / (n − k)!. Quand il ne compte pas : C(n ; k), « k parmi n », = n! / (k!·(n − k)!). Chaque groupe de k personnes peut être rangé de k! façons, donc A(n ; k) = k!·C(n ; k). Les permutations de n objets : n! = A(n ; n). Pour n fixé, C(n ; k) est le plus grand au milieu (k ≈ n/2).",
  piege:"Pour savoir si l'ordre compte, imagine d'échanger deux choisis : si la situation change (1er et 2e d'un podium), c'est un arrangement ; si elle reste la même (membres d'un comité), c'est une combinaison.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), LET = "ABCDEFGHIJKL", CC = ["#1f5fbf", "#d9650f", "#1f7a4d"];
    var n = k.slider("n (personnes)", 1, 12, 1, 10, "", function(){ libre(); }), kk = k.slider("k (places)", 0, 12, 1, 3, "", function(){ libre(); });
    var mode = k.seg("Situation", [["p", "Podium (ordre)"], ["c", "Comité (sans ordre)"]], "p", function(){ libre(); });
    var DEP = [5, 2, 7], pick = DEP.slice(), prec = DEP.slice(), hop = 1, plat = 0, prise = null, coul = {5:0, 2:1, 7:2};
    k.button("Tirer un groupe au hasard", function(){ libre(); var N = +n.value, K = pick.length, pool = [], L = []; for (var i = 0; i < N; i++) pool.push(i); for (i = 0; i < K; i++) L.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]); coul = {}; L.forEach(function(w, i){ coul[w] = i % 3; }); va(L); }, true);
    k.button("Permuter le groupe", function(){ libre(); var L = pick.slice(), a = L.join(), i, j, e, t = 0; do { for (i = L.length - 1; i > 0; i--){ j = Math.floor(Math.random() * (i + 1)); e = L[i]; L[i] = L[j]; L[j] = e; } } while (L.length > 1 && L.join() === a && t++ < 20); va(L); });
    var demo = D.demo(k, function(){ n.set(10); kk.set(3); mode.set("p"); orb.remet(); coul = {5:0, 2:1, 7:2}; prise = null; drive(0); }), ro = k.readouts(["Réponse", "A(n ; k)", "C(n ; k)", "k! = A / C"]), nt = D.note(k);
    function va(L){ prec = pick.slice(); pick = L; hop = 0; if (L.length <= 3){ var vu = {}, lib = []; L.forEach(function(w){ if (coul[w] == null || vu[coul[w]]) lib.push(w); else vu[coul[w]] = 1; }); lib.forEach(function(w){ var q = 0; while (vu[q]) q++; coul[w] = q; vu[q] = 1; }); } }
    function libre(){ if (demo.on){ demo.stop(); if (demo.t < 9) pick = DEP.slice(); hop = 1; prec = pick.slice(); } var N = +n.value, K = Math.min(+kk.value, N), L; if (+kk.value > N) kk.set(N); L = pick.filter(function(w){ return w < N; }).slice(0, K); for (var i = 0; L.length < K; i++) if (L.indexOf(i) < 0){ L.push(i); if (coul[i] == null) coul[i] = (L.length - 1) % 3; } if (L.join() !== pick.join()) va(L); }
    function A(N, K){ var r = 1; for (var i = 0; i < K; i++) r *= N - i; return r; } function F(K){ return A(K, K); }
    /* ---- démo ---- */
    var PE = [[5, 2, 7], [2, 5, 7], [2, 7, 5], [7, 2, 5], [7, 5, 2], [5, 7, 2]], ET = [[3.5, [5]], [4.9, [5, 2]], [6.3, [5, 2, 7]]].concat(PE.slice(1).map(function(p, i){ return [11.9 + i * 1.02, p]; }));
    function drive(t){ pick = []; prec = []; hop = 1; ET.forEach(function(e){ if (t >= e[0]){ prec = pick; pick = e[1]; hop = D.u(t, e[0], e[0] + 0.85); } }); plat = D.ease(D.u(t, 20.8, 22.1)); }
    var TI = [[0, "10 coureurs : combien de podiums ?"],
      [3.2, "10 choix, puis 9, puis 8"],
      [8, [["720 podiums", "#1a5fa8"], [" possibles"]], ["10 × 9 × 8 : changer l'ordre change le podium", "10 × 9 × 8 : l'ordre compte"]],
      [11.7, "On échange les trois mêmes"],
      [17.2, [["6 podiums", "#a85a00"], [" pour un seul trio"]], ["3 × 2 × 1 : six façons de ranger les trois mêmes", "3 × 2 × 1 : six ordres"]],
      [20.7, "Et si l'ordre ne compte plus ?"],
      [22.4, ["720 podiums, mais ", ["120 trios", "#0f7a5c"]], ["720 ÷ 6 : chaque trio était compté six fois", "720 ÷ 6 : chacun était compté 6 fois"]]]; TI[6][1] = [["720 podiums, mais "], ["120 trios", "#0f7a5c"]];
    /* ---- géométrie ---- */
    var BP = -0.22, BR = 0.44;
    function place(p, K){ if (K <= 1) return 0; var s = p === 0 ? 0 : (p % 2 ? -1 : 1) * Math.ceil(p / 2); return s + (K % 2 ? 0 : 0.5); }
    function larg(K){ return Math.min(0.62, 2.9 / Math.max(K, 1)); }
    function haut(p, K, f){ var h = K < 2 ? 0.50 : 0.62 * (1 - 0.66 * p / Math.max(2, K - 1)); return D.lerp(h, 0.22, f); }
    function marche(p, K, f){ var w = larg(K); return [place(p, K) * w, BP, haut(p, K, f)]; }
    function rang(i, N){ var d = Math.min(0.285, 2.84 / N); return [(i - (N - 1) / 2) * d, BR, 0]; }
    function lieu(w, L, N, K, f){ var p = L.indexOf(w); return p >= 0 ? marche(p, K, f) : rang(w, N); }
    function ordrePlaces(){ return pick.map(function(w){ return w; }); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 24; (G.p || []).forEach(function(z){ var d = Math.hypot(z.x - p.x, z.y - p.y); if (d < bd){ bd = d; best = z; } }); if (!prise && orb.geste(type, p, !!best || p.y > 424)) return;
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : p.y < 424 ? "grab" : "default"; return; }
      if (type === "down" && best){ libre(); hop = 1; prise = {w:best.w, x:p.x, y:p.y, x0:p.x, y0:p.y}; } if (type === "drag" && prise){ prise.x = p.x; prise.y = p.y; }
      if (type === "up" && prise){ var w = prise.w, i = pick.indexOf(w), j = -1, m = 46, L = pick.slice(), tape = Math.hypot(prise.x - prise.x0, prise.y - prise.y0) < 7; (G.m || []).forEach(function(z, r){ var d = Math.hypot(z[0] - prise.x, z[1] - 14 - prise.y); if (d < m){ m = d; j = r; } }); if (tape) j = L.length ? (i >= 0 ? (i + 1) % L.length : L.length - 1) : -1;
        prise = null; if (j < 0 || j === i || (i < 0 && !L.length)) return; if (i >= 0){ L[i] = L[j]; L[j] = w; } else { coul[w] = coul[L[j]] == null ? 0 : coul[L[j]]; L[j] = w; } va(L); } });
    /* ---- pion : corps tourné, tête ronde, lettre ---- */
    function pion(x, P, r, col, let_, dk, al, W){ var rx = r * W.rx, ry = r * W.ry, vz = W.vz, h = r * 2.5, X = P[0], Y = P[1]; x.save(); if (al != null) x.globalAlpha *= al; x.fillStyle = D.lin(x, X - rx, 0, X + rx, 0, [[0, D.shade(col, -0.06)], [0.3, D.shade(col, 0.30)], [0.62, col], [1, D.shade(col, -0.34)]]); x.beginPath(); x.ellipse(X, Y, rx, ry, 0, 0, Math.PI); x.bezierCurveTo(X - rx, Y - h * vz * 0.5, X - rx * 0.62, Y - h * vz * 0.66, X - rx * 0.42, Y - h * vz * 0.95); x.lineTo(X + rx * 0.42, Y - h * vz * 0.95); x.bezierCurveTo(X + rx * 0.62, Y - h * vz * 0.66, X + rx, Y - h * vz * 0.5, X + rx, Y); x.closePath(); x.fill();
      var R = rx * 0.60, ty = Y - h * vz * 1.06; x.fillStyle = D.rad(x, X - R * 0.32, ty - R * 0.36, 0, R * 1.5, [[0, D.shade(col, 0.66)], [0.4, D.shade(col, 0.22)], [0.75, col], [1, D.shade(col, -0.34)]]); x.beginPath(); x.arc(X, ty, R, 0, 6.2832); x.fill(); D.T(x, let_, X, Y - h * vz * 0.24, {s:Math.max(12.5, rx * 1.02), w:900, c:"#ffffff"}); x.restore(); return [X, Y - h * vz * 0.5]; }
    function gros(v){ return D.fx(v, 0); }
    function produit(a, K){ var L = [], i; for (i = 0; i < K; i++) L.push(a - i); return K === 0 ? "1" : L.length > 5 ? L[0] + " × " + L[1] + " × … × " + L[K - 1] : L.join(" × "); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), N = +n.value, K = on ? 3 : Math.min(+kk.value, N), a = A(N, K), fk = F(K), cb = Math.round(a / fk), cm = on ? t >= 20.7 : mode.value === "c", f = plat;
      Q.fond(ctx, c.W, c.H); var nomg = K === 3 ? "trios" : "groupes", g1 = function(v, s){ return gros(v) + " " + (v > 1 ? s : s.replace(/s$/, "")); };
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (cm) Q.head(ctx, W, [[g1(cb, "comités"), "#0f7a5c"], [" possible" + (cb > 1 ? "s" : "")]], K === 0 ? "une seule façon de ne choisir personne" : K === N ? "tout le monde est pris : un seul groupe" : [gros(a) + " ÷ " + gros(fk) + " : échanger deux membres ne change rien", "échanger deux membres ne change rien"]); else Q.head(ctx, W, [[g1(a, "podiums"), "#1a5fa8"], [" possible" + (a > 1 ? "s" : "")]], K === 0 ? "une seule façon de ne choisir personne" : K === 1 ? "une seule place : l'ordre ne joue pas" : ["échanger deux coureurs donne un autre podium", "on échange deux coureurs : autre podium"]);
      var SS = Math.min((W - 14) / 3.95, 128), coins = [[-1.55, -0.60, 0.2], [1.55, -0.60, 0.2], [1.55, 0.72, -0.15], [-1.55, 0.72, -0.15], [0, BP, 1.12], [-0.6, BP, 0.95], [0.6, BP, 0.8]], Y = Q.cadre(SS, W * 0.5 + 0.06 * SS, mob ? 272 : 250, dk, orb, coins, W, 78, 418), R1 = Math.min(0.158, larg(K) * 0.30 + 0.03);
      G.p = []; G.m = []; var vol = [], L = [];
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d" + K, function(x){ Y.socle(x, -1.55, 1.55, -0.60, 0.72, {sol:"herbe", ep:0.14, pas:0.31}); Y.poly(x, [[-1.55, 0.18, 0], [1.55, 0.18, 0], [1.55, 0.66, 0], [-1.55, 0.66, 0]], dk ? "#6b3324" : "#cf7a55"); [0.18, 0.34, 0.50, 0.66].forEach(function(b){ Y.poly(x, [[-1.55, b - 0.007, 0], [1.55, b - 0.007, 0], [1.55, b + 0.007, 0], [-1.55, b + 0.007, 0]], dk ? "#b98a78" : "#f7e6dc"); });
          for (var i = 0; i < K; i++){ var m = marche(i, K, 0), w = larg(K); Y.poly(x, [[m[0] - w / 2 + 0.05, BP + 0.28, 0], [m[0] + w / 2 + 0.09, BP + 0.28, 0], [m[0] + w / 2 + 0.09, BP - 0.1, 0], [m[0] - w / 2 + 0.05, BP - 0.1, 0]], "#000000", 0.13); } });
        /* places vides dans la file */
        pick.forEach(function(w){ var r = rang(w, N); Y.disque(ctx, r[0], r[1], 0, 0.075, dk ? "#000814" : "#7a3d22", 0.35); });
        for (var w = 0; w < N; w++){ var de = lieu(w, prec, N, on ? K : prec.length, f), vrs = lieu(w, pick, N, K, f), u = D.ease(hop), mv = Math.abs(de[0] - vrs[0]) + Math.abs(de[1] - vrs[1]) > 1e-3 && hop < 1, pos = mv ? [D.lerp(de[0], vrs[0], u), D.lerp(de[1], vrs[1], u) + (de[1] < 0 && vrs[1] < 0 ? 0.30 * Math.sin(Math.PI * u) * (vrs[0] > de[0] ? 1 : -1) : 0), D.lerp(de[2], vrs[2], u) + 0.42 * Math.sin(Math.PI * u) * (de[1] < 0 && vrs[1] < 0 ? 0.35 : 0.5)] : vrs, ch = pick.indexOf(w) >= 0, saut = !ch && on && t < 3.2 ? 0.10 * Math.max(0, Math.sin((t * 1.5 - w * 0.16) * 6.2832 * 0.5)) * (Math.floor(t * 0.75 - w * 0.08) === 0 ? 1 : 0) : 0, o = {w:w, pos:[pos[0], pos[1], pos[2] + saut], ch:ch || mv, mv:mv, r:ch && prec.indexOf(w) >= 0 ? R1 : ch ? D.lerp(0.098, R1, u) : D.lerp(R1, 0.098, u)}; if (!ch && !mv) o.r = Math.min(0.098, 1.3 / N); if (o.mv || (prise && prise.w === w)) vol.push(o); else L.push(o); }
        function dess(o){ var P = Y.I(o.pos[0], o.pos[1], o.pos[2]), sel = o.ch; if (prise && prise.w === o.w) P = [prise.x, prise.y + 14]; var col = sel ? CC[(coul[o.w] || 0) % 3] : dk ? "#5d7291" : "#7488a3"; if (!o.mv && o.pos[2] < 0.12) Y.ombre(ctx, o.pos[0], o.pos[1], o.r * 0.95, 0.25); var q = pion(ctx, P, o.r * 1, col, LET[o.w], dk, null, Y); G.p.push({w:o.w, x:q[0], y:q[1]}); }
        var obj = [], wl = larg(K), blanc = dk ? ["#8fa5c4", "#31496d", "#3f5a85"] : ["#ffffff", "#cbd9ea", "#a5b9d2"]; for (var i = 0; i < K; i++) (function(i){ var m = marche(i, K, f); obj.push([m[0], m[1], function(){ Y.boite(ctx, m[0] - wl / 2, BP - 0.24, 0, wl, 0.48, m[2], blanc); Y.poly(ctx, [[m[0] - wl / 2, BP - 0.24, m[2]], [m[0] + wl / 2, BP - 0.24, m[2]], [m[0] + wl / 2, BP + 0.24, m[2]], [m[0] - wl / 2, BP + 0.24, m[2]]], dk ? "#a9bfdd" : "#fbfdff"); if (f < 0.9) Y.plan(ctx, [m[0] - wl / 2, BP + 0.24, m[2] / 2 + wl / 2], [wl, 0, 0], [0, 0, -wl], function(x){ x.globalAlpha *= 1 - f / 0.9; x.scale(0.01, 0.01); D.T(x, String(i + 1), 50, 50, {s:K > 9 ? 56 : 62, w:900, c:dk ? "#dbe8fa" : "#1d4f8c"}); });
          L.forEach(function(o){ if (pick[i] === o.w) dess(o); }); }]); G.m.push(Y.I(m[0], m[1], m[2])); })(i);
        L.forEach(function(o){ if (pick.indexOf(o.w) < 0) obj.push([o.pos[0], o.pos[1], function(){ dess(o); }]); }); Y.trie(ctx, obj); vol.forEach(dess); });
      /* étiquettes */
      var q0 = rang(Math.floor(N * 0.25), N), e0 = Y.I(q0[0], q0[1] + 0.1, 0); if (!on || t < 20.7) Q.tag(ctx, e0[0] - SS * (0.30 + 0.75 * Math.max(0, orb.a)), e0[1] + SS * (0.55 - 0.6 * Math.max(0, orb.a)), [[N + (cm ? " personne" : " coureur") + (N > 1 ? "s" : ""), "#10305c", 14.5]], e0[0], e0[1] + 2, W);
      if (on && t >= 3.5 && t < 8){ var pp = pick.length - 1, mm = marche(pp, 3, f), em = Y.I(mm[0], mm[1], mm[2] + 0.50); Q.tag(ctx, em[0] + [0, -20, 20][pp], Math.max(78, em[1] - 24), [[["10 choix", "9 choix", "8 choix"][pp], "#1a5fa8", 16]], em[0], em[1] - 2, W); }
      if (!SFA.studio) orb.conseil(ctx, 98, 402, T0);
      /* carte : trois lignes, de l'arrangement à la combinaison */
      var y0 = 424, x0 = 12, w0 = W - 24, xl = x0 + 16, xe = x0 + (mob ? 92 : 118), xr = x0 + w0 - 16, yl = [y0 + 32, y0 + 90, y0 + 148], se = mob ? 21 : 25; Q.carte(ctx, x0, y0, w0, H - y0 - 10); D.raw(ctx, function(){ [61, 119].forEach(function(d){ D.line(ctx, [[xl, y0 + d], [xr, y0 + d]], dk ? "#2c3f5e" : "#e1e7ef", 1.2); }); });
      var v1 = !on || t >= 8, v2 = !on || t >= 17.2, v3 = !on || t >= 22.4, nb = on ? (t < 3.5 ? 0 : t < 4.9 ? 1 : t < 6.3 ? 2 : 3) : K, f1 = on && nb < 3 ? ["?", "10 × ?", "10 × 9 × ?"][nb] : produit(N, K); f1 = on && !nb ? "?" : K < 2 ? gros(a) : f1 + " = " + (on && t < 8 ? "?" : gros(a));
      [["podiums", "A(" + N + " ; " + K + ")", "#1a5fa8"], ["ordres", K + "!", "#a85a00"], [K === 3 ? "trios" : "groupes", "C(" + N + " ; " + K + ")", "#0f7a5c"]].forEach(function(z, i){ D.T(ctx, z[0], xl, yl[i] - 8, {s:15, w:800, c:z[2], a:"left"}); D.T(ctx, z[1], xl, yl[i] + 11, {s:13.5, w:700, c:D.MUT, a:"left"}); });
      D.fit(ctx, f1, xe, yl[0] + 1, xr - xe, {s:se, w:800, c:D.INK, a:"left"});
      if (K === 3){ var nv = on ? t < 11.7 ? 1 : Math.min(6, 1 + ET.slice(3).filter(function(e){ return t >= e[0] + 0.5; }).length) : 6, pas = Math.min((xr - xe - 44) / 6, 54), rd = pas * 0.112, ba = on ? DEP : pick.slice().sort(function(p, q){ return p - q; }), OR6 = on ? PE : [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(function(s){ return s.map(function(j){ return ba[j]; }); });
        if (on && t < 8) nv = 0; OR6.forEach(function(o, j){ var X = xe + pas * (j + 0.5) - 1, act = o.join() === pick.join() && hop > 0.5 && !(cm && on); D.raw(ctx, function(){ D.rr(ctx, X - pas / 2 + 1.5, yl[1] - 14, pas - 3, 28, 7); ctx.fillStyle = act && j < nv ? (dk ? "#3a5580" : "#cfe0f5") : dk ? "#1d2f4b" : "#f1f5fa"; ctx.fill(); }); o.forEach(function(w, i){ D.raw(ctx, function(){ D.disc(ctx, X + (i - 1) * rd * 2.45, yl[1], rd, j < nv ? D.shade(CC[(coul[w] || 0) % 3], dk ? 0.25 : 0) : dk ? "#2c3f5e" : "#dfe5ee"); }); }); }); D.T(ctx, v2 ? "= 6" : "= ?", xr, yl[1] + 1, {s:se, w:800, c:D.INK, a:"right"}); }
      else D.fit(ctx, (K < 2 ? "" : produit(K, K) + " = ") + gros(fk), xe, yl[1] + 1, xr - xe, {s:se, w:800, c:D.INK, a:"left"});
      D.fit(ctx, v3 || (on && v2) ? gros(a) + " ÷ " + gros(fk) + " = " + (v3 ? gros(cb) : "?") : "?", xe, yl[2] + 1, xr - xe, {s:se, w:800, c:v3 ? D.GREEN : D.MUT, a:"left"});
      V.end();
      ro.set(0, on && !v1 ? "?" : cm && !(on && !v3) ? g1(cb, "comités") : g1(a, "podiums")); ro.set(1, v1 ? gros(a) : "?"); ro.set(2, v3 ? gros(cb) : "?"); ro.set(3, v3 ? gros(fk) + " = " + gros(a) + " / " + gros(cb) : "?");
      nt(on ? "Une couleur par coureur choisi : regarde qui monte sur quelle marche." : K === 0 ? "k = 0 : une seule façon de ne rien choisir (A = C = 1), car 0! = 1." : K === N ? "k = n : A(n ; n) = n! est le nombre de permutations ; il n'y a qu'un seul comité, tout le monde." : cm ? "Comité : on divise les arrangements par k! = " + gros(fk) + " : " + gros(a) + " / " + gros(fk) + " = " + gros(cb) + "." : K === 1 ? "Une seule place : autant de podiums que de personnes, l'ordre n'a rien à changer." : "Podium : " + produit(N, K) + " = " + gros(a) + ". Si on oublie l'ordre, chaque groupe est compté " + gros(fk) + " fois.", ""); }
    k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { hop = Math.min(1, hop + dt / 0.8); var cb = mode.value === "c" ? 1 : 0; plat += (cb - plat) * Math.min(1, dt * 5); if (Math.abs(cb - plat) < 0.004) plat = cb; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c08-arrangement-combinaison> */

/* <v8 m6-c08-galton> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : une vraie planche (trémie, clous de laiton, cases), 256 billes, puis les 70 chemins qui mènent au milieu */
var H = 630, NR = 8, VE = "#0f7a5c";
SFA.sim({
  id:"m6-c08-galton", ch:"c08", tag:"Animation · Pascal",
  titre:"La planche de Galton : le triangle de Pascal fait tomber des billes",
  resume:"Chaque bille choisit gauche ou droite à chaque clou : 256 billes dessinent une cloche, celle des nombres du triangle de Pascal.",
  but:"Clique la trémie pour lâcher des billes (ou active la chute continue). À chaque clou, une bille part à droite avec la probabilité p. Compare le nombre de billes de chaque case à la prévision, en vert. Clique une case pour voir tous les chemins qui y mènent.",
  aRetenir:"Pour arriver dans la case j (j déplacements à droite sur 8), il y a C(8 ; j) chemins : ce sont les nombres du triangle de Pascal, 1, 8, 28, 56, 70, 56, 28, 8, 1. Chaque chemin a la probabilité p<sup>j</sup>·(1 − p)<sup>8 − j</sup>. Avec p = 1/2, la proportion attendue vaut C(8 ; j) / 2<sup>8</sup>. Plus on lâche de billes, plus les proportions observées ont tendance à s'approcher de la prévision (loi des grands nombres).",
  piege:"Avec peu de billes, les cases ne suivent pas la prévision : elle ne se voit que sur un grand nombre d'essais, et elle n'est presque jamais atteinte exactement. Et les cases ne sont pas équiprobables : il y a 70 chemins vers le milieu, un seul vers chaque bord.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27.5, T0 = 0, G = {}, sel = null, tient = false;
    var p = k.slider("Probabilité d'aller à droite, p", 0.1, 0.9, 0.05, 0.5, "", function(){ libre(); vide(); file = 60; });
    var cpt = [0, 0, 0, 0, 0, 0, 0, 0, 0], vol = [], file = 0, t0 = 0;
    k.button("Lâcher 1 bille", function(){ libre(); file += 1; }, true); k.button("Lâcher 20 billes", function(){ libre(); file += 20; }); k.button("Lâcher 200 billes", function(){ libre(); file += 200; });
    var auto = k.toggle("Chute continue", false, function(){ libre(); }); k.button("Vider la planche", function(){ libre(); vide(); file = 0; });
    var demo = D.demo(k, function(){ p.set(0.5); auto.set(false); sel = null; }), ro = k.readouts(["Billes tombées", "Case la plus remplie", "Proportion observée", "Proportion prévue"]), nt = D.note(k);
    function vide(){ cpt = [0, 0, 0, 0, 0, 0, 0, 0, 0]; vol = []; }
    function C(n, j){ var r = 1; for (var i = 1; i <= j; i++) r = r * (n - j + i) / i; return Math.round(r); }
    function rg(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    /* ---- démo : 256 billes tirées une fois pour toutes ; heure de départ et durée d'un étage fixées : tout se déduit du temps ---- */
    var BD = (function(){ var r = rg(1719), L = [], i, b; for (b = 0; b < 256; b++){ var q = [], j = 0; for (i = 0; i < NR; i++){ var d = r() < 0.5 ? 1 : 0; q.push(d); j += d; } L.push({q:q, j:j, t0:b === 0 ? 0.4 : b < 4 ? 3.2 + (b - 1) * 0.65 : 5.5 + (b - 4) * 0.0242, e:b === 0 ? 0.27 : b < 4 ? 0.2 : 0.105}); } return L; })(), AGE = NR + 1.8;
    function etat(t){ var n = [0, 0, 0, 0, 0, 0, 0, 0, 0], v = []; BD.forEach(function(b, i){ var a = (t - b.t0) / b.e; if (a >= AGE) n[b.j]++; else if (a >= 0) v.push({q:b.q, j:b.j, a:a, e:b.e, i:i}); }); return {n:n, v:v}; }
    function libre(){ if (!demo.on) return; var s = etat(demo.t); cpt = s.n; vol = s.v.map(function(b){ return {q:b.q, j:b.j, a:b.a, e:Math.min(b.e, 0.16)}; }); demo.stop(); sel = null; file = 0; }
    var TI = [[0, "Le hasard dessine-t-il une forme ?"],
      [3.2, "À chaque clou : gauche ou droite"],
      [5.4, "On lâche 256 billes"],
      [12.8, [["Au milieu : "], ["73 billes", "#1a5fa8"], [", "], ["70 prévues", VE]], ["en vert, le nombre de billes prévu par le calcul", "en vert, le nombre prévu"]],
      [16.6, "On compte les chemins vers le milieu"],
      [19.7, [["70 chemins", VE], [" au milieu, 1 seul au bord"]], ["une bille a 70 fois plus de chances d'aller au milieu qu'à un bord", "70 fois plus de chances qu'à un bord"]],
      [23, "Oui : presque toujours une cloche", ["plus il y a de billes, plus les proportions sont proches du calcul", "plus de billes : proportions plus proches"]]];
    /* tous les chemins vers la case j */
    var CH = {}; function chemins(j){ if (CH[j]) return CH[j]; var L = [], m, i; for (m = 0; m < 256; m++){ var q = [], s = 0; for (i = NR - 1; i >= 0; i--){ q.push(m >> i & 1); s += m >> i & 1; } if (s === j) L.push(q); } return (CH[j] = L); }
    c.pointer(function(type, z){ var q = V.pt(z), g = G.g; if (!g) return; var tr = Math.abs(q.x - g.cx) < 80 && q.y > 90 && q.y < 152, cs = q.y > g.yc - 6 && q.y < H - 8 ? Math.floor((q.x - g.cx) / g.cw + 4.5) : -1, bon = cs >= 0 && cs <= 8;
      if (type === "move"){ c.cv.style.cursor = tr || bon ? "pointer" : "default"; return; } if (type === "down"){ if (tr){ libre(); file += 10; tient = true; } else if (bon){ libre(); sel = sel === cs ? null : cs; } } if (type === "up") tient = false; });
    /* ---- billes préparées une fois ---- */
    var SP = {}; function bille(x, px, py, R, col){ var s = SP[col], g, m; if (!s){ s = SP[col] = document.createElement("canvas"); s.width = s.height = 44; g = s.getContext("2d"); m = g.createRadialGradient(15, 13, 1, 21, 21, 21); m.addColorStop(0, "#ffffff"); m.addColorStop(0.2, D.shade(col, 0.5)); m.addColorStop(0.62, col); m.addColorStop(1, D.shade(col, -0.45)); g.fillStyle = m; g.beginPath(); g.arc(22, 22, 21, 0, 6.2832); g.fill(); } x.drawImage(s, px - R, py - R, 2 * R, 2 * R); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), P = on ? 0.5 : +p.value, e = on ? etat(t) : {n:cpt, v:vol}, n = e.n, tot = n.reduce(function(a, b){ return a + b; }, 0), BLE = dk ? "#5f9dea" : "#2f74c4", ORA = "#e5803a";
      var th = n.map(function(z, j){ return C(NR, j) * Math.pow(P, j) * Math.pow(1 - P, NR - j); }), nT = on ? 256 : tot, mx = 0; n.forEach(function(v, j){ if (v > n[mx]) mx = j; });
      var vert = !on || t >= 12.8, si = sel;
      if (on) D.head(ctx, W, h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else if (sel != null) D.head(ctx, W, [[C(NR, sel) + (C(NR, sel) > 1 ? " chemins" : " chemin"), VE], [" vers la case " + sel]], [sel + " pas" + " à droite sur 8 : C(8 ; " + sel + ") = " + C(NR, sel), "C(8 ; " + sel + ") = " + C(NR, sel)]); else if (!tot) D.head(ctx, W, "La planche est vide", ["clique la trémie pour lâcher dix billes", "clique la trémie, en haut"]);
      else D.head(ctx, W, [["Case " + mx + " : "], [n[mx] + (n[mx] > 1 ? " billes" : " bille"), "#1a5fa8"], [", "], [D.nz(th[mx] * tot, th[mx] * tot < 10 ? 1 : 0) + (th[mx] * tot < 2 ? " prévue" : " prévues"), VE]], tot < 60 ? ["avec peu de billes, le hasard s'écarte beaucoup de la prévision", "peu de billes : gros écarts"] : P !== 0.5 ? ["p = " + D.nz(P, 2) + " : la cloche se décale " + (P > 0.5 ? "vers la droite" : "vers la gauche"), "la cloche se décale"] : ["plus il y a de billes, plus les proportions sont proches du calcul", "plus de billes : proportions plus proches"]);
      /* ---- planche : panneau, cadre d'aluminium ---- */
      var x0 = 10, y0 = 92, w0 = W - 20, h0 = H - y0 - 10, cx = W / 2, cw = (w0 - 30) / 9, yh = 150, dy = 25.5, yc = yh + NR * dy + 6, yb = H - 66, RB = (cw - 4) / (mob ? 7.05 : 9.05), RP = mob ? 3.1 : 3.8; G.g = {cx:cx, cw:cw, yc:yc};
      var X = function(r, q){ return cx + (q - r / 2) * cw; }, Yp = function(r){ return yh + 10 + r * dy; }, off = RB + RP;
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(20,40,70,.26)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; D.rr(ctx, x0, y0, w0, h0, 14); ctx.fillStyle = D.lin(ctx, x0, y0, x0 + w0, y0 + h0, dk ? [[0, "#4d6281"], [0.5, "#33455f"], [1, "#4a5e7c"]] : [[0, "#eef2f6"], [0.35, "#c3ccd7"], [0.7, "#e7ecf2"], [1, "#b4bfcc"]]); ctx.fill(); ctx.restore();
        D.rr(ctx, x0 + 7, y0 + 7, w0 - 14, h0 - 14, 8); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y0 + h0, dk ? [[0, "#16243a"], [1, "#0f1a2c"]] : [[0, "#fdfefe"], [1, "#eef2f7"]]); ctx.fill(); ctx.strokeStyle = dk ? "rgba(0,0,0,.5)" : "rgba(60,80,110,.28)"; ctx.lineWidth = 1.2; ctx.stroke();
        [[x0 + 3.6, y0 + 16], [x0 + w0 - 3.6, y0 + 16], [x0 + 3.6, y0 + h0 - 16], [x0 + w0 - 3.6, y0 + h0 - 16]].forEach(function(q){ D.disc(ctx, q[0], q[1], 2.1, dk ? "#1b2c47" : "#7d8a9b"); });
        /* trémie pleine de billes */
        var th0 = 64, yt = y0 + 12, yn = yh - 12, rest = on ? D.clamp(1 - BD.filter(function(b){ return t > b.t0; }).length / 262, 0, 1) : 1, list = [], r = 4.6, yy, row = 0; for (yy = yn - 2; yy > yt + 5; yy -= r * 1.75){ var lar = 9 + (th0 - 9) * (yn - yy) / (yn - yt) - r - 1, m = Math.max(0, Math.floor(lar / r + (row % 2 ? 0 : 0.5))), i; for (i = -m; i <= m; i++) if ((i + m) % 2 === 0) list.push([cx + i * r, yy]); row++; }
        ctx.beginPath(); ctx.moveTo(cx - th0, yt); ctx.lineTo(cx + th0, yt); ctx.lineTo(cx + 9, yn); ctx.lineTo(cx + 9, yn + 8); ctx.lineTo(cx - 9, yn + 8); ctx.lineTo(cx - 9, yn); ctx.closePath(); ctx.fillStyle = dk ? "rgba(90,130,190,.22)" : "rgba(190,212,236,.42)"; ctx.fill(); list.slice(0, Math.ceil(list.length * rest)).forEach(function(q){ bille(ctx, q[0], q[1], r, BLE); }); ctx.strokeStyle = dk ? "#8fb0dc" : "#5c7a9e"; ctx.lineWidth = 2.2; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(cx - th0, yt); ctx.lineTo(cx - 9, yn); ctx.lineTo(cx - 9, yn + 8); ctx.moveTo(cx + th0, yt); ctx.lineTo(cx + 9, yn); ctx.lineTo(cx + 9, yn + 8); ctx.stroke(); });
      if (!on && !file && !vol.length) D.appel(ctx, cx, yh + 1, 9, "#1a5fa8", T0);
      /* ---- cases et piles ---- */
      var bw = cw - 4, hB = yb - yc, exp = th.map(function(q){ return q * nT; }), mxx = Math.max(vert ? Math.max.apply(null, exp) : 0, Math.max.apply(null, n), 1), rr = RB, per, dh; for (;;){ per = Math.max(1, Math.floor((bw - rr) / (2 * rr))); dh = rr * 1.76; if (Math.ceil(mxx / per) * dh <= hB - 10 || rr < 1.9) break; rr *= 0.9; } var bar = Math.ceil(mxx / per) * dh > hB - 10, ech = bar ? (hB - 14) / mxx : dh / per;
      function slot(j, m){ var l = Math.floor(m / per), q = m % per; return [X(NR, j) + (q - (per - 1) / 2) * 2 * rr + (l % 2 ? rr / 2 : -rr / 2), yb - rr - l * dh]; }
      var hl = on ? (t >= 16.6 && t < 23 ? 4 : null) : si;
      D.raw(ctx, function(){ if (hl != null){ ctx.fillStyle = dk ? "rgba(95,211,154,.13)" : "rgba(15,122,92,.10)"; ctx.fillRect(X(NR, hl) - cw / 2 + 1, yc, cw - 2, hB); }
        for (var j = 0; j <= NR; j++){ if (bar){ var hh = n[j] * ech; ctx.fillStyle = D.lin(ctx, X(NR, j) - bw / 2, 0, X(NR, j) + bw / 2, 0, [[0, D.shade(BLE, -0.1)], [0.35, D.shade(BLE, 0.25)], [1, D.shade(BLE, -0.22)]]); ctx.fillRect(X(NR, j) - bw / 2 + 2, yb - hh, bw - 4, hh); } else for (var m = 0; m < n[j]; m++){ var s = slot(j, m); bille(ctx, s[0], s[1], rr, BLE); } }
        for (j = 0; j <= NR + 1; j++){ var xs = X(NR, j) - cw / 2; ctx.fillStyle = D.lin(ctx, xs - 2, 0, xs + 2, 0, dk ? [[0, "#6c86ad"], [1, "#3a5073"]] : [[0, "#dfe6ee"], [0.5, "#aab7c6"], [1, "#8595a8"]]); ctx.fillRect(xs - 1.6, yc - 3, 3.2, yb - yc + 3); } ctx.fillStyle = dk ? "#6c86ad" : "#8595a8"; ctx.fillRect(X(NR, 0) - cw / 2 - 1.6, yb, 9 * cw + 3.2, 3.4); });
      /* ---- chemins ---- */
      var pt = function(r, q){ return [X(r, q), Yp(r) - off]; }, lig = function(q){ var L = [[cx, yh - 4], pt(0, 0)], s = 0; q.forEach(function(d, i){ s += d; L.push(i === NR - 1 ? [X(NR, s), yc + 4] : pt(i + 1, s)); }); return L; }, trace = function(q, al, w, col){ ctx.save(); ctx.globalAlpha *= al; D.line(ctx, lig(q), col || VE, w); ctx.restore(); }, nch = null;
      if (hl != null){ var L = chemins(hl), u = on ? D.u(t, 16.8, 19.5) : 1, m = Math.ceil(L.length * u), al = on ? 1 - D.u(t, 22.5, 23) : 1; nch = m; if (al > 0){ ctx.save(); ctx.globalAlpha *= al; L.slice(0, m).forEach(function(q){ trace(q, L.length > 20 ? 0.16 : L.length > 4 ? 0.3 : 0.8, 2.4); }); var act = on && u < 1 ? L[Math.max(0, m - 1)] : L[Math.floor(T0 * 2.5) % L.length]; trace(act, 0.95, 3.2); if (on && t >= 19.7) trace([0, 0, 0, 0, 0, 0, 0, 0], 0.95, 3.2, D.ORANGE); ctx.restore(); } }
      /* ---- clous de laiton ---- */
      D.raw(ctx, function(){ for (var r = 0; r < NR; r++) for (var q = 0; q <= r; q++){ var a = X(r, q), b = Yp(r); D.disc(ctx, a + 2.2, b + 3, RP, dk ? "rgba(0,0,0,.45)" : "rgba(50,40,10,.20)"); ctx.fillStyle = D.rad(ctx, a - 1.2, b - 1.4, 0, RP * 1.3, [[0, "#fff6d8"], [0.35, "#e7bd5c"], [1, "#9a6a1c"]]); ctx.beginPath(); ctx.arc(a, b, RP, 0, 6.2832); ctx.fill(); } });
      /* ---- billes qui tombent : petits rebonds sur les clous ---- */
      function pos(b){ var a = b.a, i, s = 0, e1, v = 0.62, x, y; if (a < 1) return [cx, yh - 4 + (Yp(0) - off - yh + 4) * a * a]; i = Math.min(NR - 1, Math.floor(a) - 1); for (var m = 0; m < i; m++) s += b.q[m]; var A0 = pt(i, s), B0 = i === NR - 1 ? [X(NR, s + b.q[i]), yc] : pt(i + 1, s + b.q[i]); if (a < NR + 1){ e1 = a - 1 - i; var hy = B0[1] - A0[1]; return [D.lerp(A0[0], B0[0], e1), A0[1] + hy * (-v * e1 + (1 + v) * e1 * e1)]; } e1 = D.clamp((a - NR - 1) / 0.8, 0, 1); var z = bar ? [X(NR, b.j), yb - n[b.j] * ech] : slot(b.j, n[b.j]); return [D.lerp(B0[0], z[0], e1), D.lerp(yc, z[1], e1 * (0.45 + 0.55 * e1))]; }
      var suivi = on && t < 8 ? e.v.filter(function(b){ return b.i < 4; }) : []; suivi.forEach(function(b){ var L2 = lig(b.q), a = Math.min(NR + 1, b.a), m = Math.floor(a), F = L2.slice(0, m + 1); if (m >= 1) D.line(ctx, F.concat([pos(b)]), D.ORANGE, 2.4, [5, 4]); });
      D.raw(ctx, function(){ e.v.forEach(function(b){ var z = pos(b); bille(ctx, z[0], z[1], RB, on && b.i < 4 ? ORA : BLE); }); });
      /* ---- prévision : trait vert par case, puis la cloche ---- */
      if (vert && nT > 0){ var av = on ? D.u(t, 12.8, 13.4) : 1, K = []; ctx.save(); ctx.globalAlpha *= av; for (var j = 0; j <= NR; j++){ var yv = yb - exp[j] * ech; K.push([X(NR, j), yv]); D.line(ctx, [[X(NR, j) - cw / 2 + 4, yv], [X(NR, j) + cw / 2 - 4, yv]], VE, 3); } var cl = on ? D.u(t, 23.1, 24.6) : sel == null ? 1 : 0; if (cl > 0){ var Z = [], i2, a2; for (i2 = 0; i2 <= 96 * cl; i2++){ a2 = i2 / 96 * 8; var k0 = Math.min(7, Math.floor(a2)), f = a2 - k0, y_ = function(q){ return K[D.clamp(q, 0, 8)][1]; }, c0 = y_(k0 - 1), c1 = y_(k0), c2 = y_(k0 + 1), c3 = y_(k0 + 2); Z.push([X(NR, 0) + a2 * cw, Math.min(yb, 0.5 * (2 * c1 + (c2 - c0) * f + (2 * c0 - 5 * c1 + 4 * c2 - c3) * f * f + (3 * c1 - c0 - 3 * c2 + c3) * f * f * f))]); } D.raw(ctx, function(){ D.line(ctx, Z, dk ? "rgba(15,26,44,.8)" : "rgba(255,255,255,.8)", 6); }); D.line(ctx, Z, VE, 3); } ctx.restore(); }
      /* ---- nombres sous les cases ---- */
      for (var g = 0; g <= NR; g++){ D.T(ctx, String(n[g]), X(NR, g), yb + 18, {s:n[g] > 999 ? 12.5 : mob ? 15 : 17, w:800, c:"#1a5fa8"}); var ev = exp[g]; D.T(ctx, !vert || !nT ? "?" : D.nz(ev, Math.abs(ev - Math.round(ev)) < 1e-9 || ev >= 9.95 ? 0 : 1), X(NR, g), yb + 38, {s:ev > 999 ? 12.5 : mob ? 14 : 16, w:800, c:vert ? VE : D.MUT}); }
      /* ---- compteurs dans les coins ---- */
      var xg = x0 + 20, xd = x0 + w0 - 20; D.T(ctx, D.fx(tot, 0), xg, yh + 16, {s:mob ? 25 : 30, w:900, c:"#1a5fa8", a:"left"}); D.T(ctx, tot > 1 ? "billes tombées" : "bille tombée", xg, yh + 39, {s:mob ? 13 : 14, w:700, c:"#1a5fa8", a:"left"});
      if (nch != null && (!on || t < 23)){ D.T(ctx, String(nch), xd, yh + 16, {s:mob ? 25 : 30, w:900, c:VE, a:"right"}); D.T(ctx, nch > 1 ? "chemins" : "chemin", xd, yh + 39, {s:mob ? 13 : 14, w:700, c:VE, a:"right"}); }
      else if (vert){ D.line(ctx, [[xd - 26, yh + 14], [xd, yh + 14]], VE, 3); D.T(ctx, "prévision", xd, yh + 33, {s:mob ? 13 : 14, w:700, c:VE, a:"right"}); }
      V.end();
      var mxp = tot ? mx : Math.round(NR * P), mo = vert ? 1 : 0; ro.set(0, D.fx(tot, 0)); ro.set(1, tot ? "n° " + mx + " (" + n[mx] + ")" : "aucune"); ro.set(2, tot ? D.fx(n[mx] / tot, 3) : "—"); ro.set(3, mo ? D.fx(th[mxp], 3) : "?");
      nt(!vert ? "Une bille fait 8 choix : gauche ou droite à chaque étage, avec autant de chances (p = 1/2)." : !nT ? "Clique la trémie, ou lâche 20 ou 200 billes d'un coup." : "Sous chaque case : en bleu, les billes tombées ; en vert, la prévision C(8 ; j)·p^j·(1 − p)^(8 − j) × " + D.fx(nT, 0) + " billes, pour les cases j = 0 à 8.", ""); }
    k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } else { if ((auto.value || tient) && file < 4) file += dt * 12; t0 += dt * Math.max(4, Math.min(70, file * 0.9)); if (file < 1) t0 = Math.min(t0, 1); while (t0 >= 1 && file >= 1){ var q = [], j = 0; for (var i = 0; i < NR; i++){ var d = Math.random() < p.value ? 1 : 0; q.push(d); j += d; } vol.push({q:q, j:j, a:0, e:file > 30 ? 0.105 : 0.15}); file--; t0--; }
        vol.forEach(function(b){ b.a += dt / b.e; }); vol = vol.filter(function(b){ if (b.a >= AGE){ cpt[b.j]++; return false; } return true; }); } render(); }).play();
  }
});
})();
/* </v8 m6-c08-galton> */
