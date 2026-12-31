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

SFA.sim({
  id:"m6-c08-arrangement-combinaison", ch:"c08", tag:"Arrangement ou combinaison ?",
  titre:"Podium ou comité : l'ordre change tout",
  resume:"Compare A(n ; k) et C(n ; k) : le rapport est exactement k!.",
  but:"Choisis n personnes et k places. En mode « podium » l'ordre compte (arrangement), en mode « comité » il ne compte pas (combinaison). Tire un groupe au hasard, puis permute-le : au podium chaque ordre est un cas différent. Le graphique montre C(n ; k) pour tous les k.",
  aRetenir:"A(n ; k) = n! / (n−k)! quand l'ordre compte ; C(n ; k) = n! / (k!·(n−k)!) quand il ne compte pas ; A(n ; k) = k!·C(n ; k). Les permutations de n objets : n! = A(n ; n). La valeur maximale de C(n ; k) se trouve au milieu (k ≈ n/2).",
  piege:"Pour savoir si l'ordre compte, imagine d'échanger deux choisis : si la situation change (1er et 2e d'un podium), c'est un arrangement ; si elle reste la même (membres d'un comité), c'est une combinaison.",
  build:function(k,S){
    var c=M6.canvas(k,.9,390), P=S.draw.palette;
    var n=k.slider("n (personnes)",1,12,1,10,"",null), kk=k.slider("k (places)",0,12,1,3,"",null);
    var mode=k.seg("Situation",[["p","Podium (ordre)"],["c","Comité (sans ordre)"]],"p");
    var pick=[], rng=M6.rng(11), perm=0;
    function draw1(){ var N=n.value, K=Math.min(kk.value,N), pool=[]; for(var i=0;i<N;i++) pool.push(i); pick=[]; for(i=0;i<K;i++){ pick.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]); } perm++; }
    function shuffle(){ for(var i=pick.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=pick[i]; pick[i]=pick[j]; pick[j]=t; } perm++; }
    k.button("Tirer un groupe au hasard",function(){ draw1(); },true);
    k.button("Permuter le groupe",function(){ shuffle(); });
    var ro=k.readouts(["Réponse","A(n ; k)","C(n ; k)","k! = A / C"]);
    var nt=k.note("","warn");
    var names="ABCDEFGHIJKL";
    k.draw(function(){
      c.clear(); var ctx=c.ctx, N=n.value, K=kk.value, W=c.W, H=c.H, fs=M6.fs(c,12);
      if(K>N){ kk.set(N); K=N; }
      if(pick.length!==K||pick.some(function(p){ return p>=N; })){ pick=[]; var pool=[]; for(var i0=0;i0<N;i0++) pool.push(i0); for(i0=0;i0<K;i0++) pick.push(pool.splice(Math.floor(rng()*pool.length),1)[0]); }
      /* personnes : rangée du haut ; podium ou comité : au milieu */
      var rows=N>7?2:1, per=Math.ceil(N/rows), pr=Math.min(17,(W-24)/per/2.1), top=34;
      for(var i=0;i<N;i++){ var r=Math.floor(i/per), q=i%per, x=W/2+(q-(per-1)/2)*pr*2.3, y=top+r*pr*2.7, chosen=pick.indexOf(i)>=0;
        ctx.fillStyle=chosen?P.mat:"#e3e8f1"; ctx.beginPath(); ctx.arc(x,y,pr,0,6.2832); ctx.fill();
        S.draw.text(c,names[i],x,y+0.5,{size:Math.max(11,pr*0.85),color:chosen?"#fff":"#5f6b7a",weight:800}); }
      S.draw.text(c,N+" personnes",12,16,{size:fs,align:"left",color:P.grey,weight:700});
      var zy=top+rows*pr*2.7+14, zh=Math.min(110,H*0.27);
      if(K>0){
        if(mode.value==="p"){
          var bw=Math.min(54,(W-30)/Math.max(K,3)), tot=K*bw, x0=(W-tot)/2;
          for(var p=0;p<K;p++){ var h=zh*(K>1?(1-0.55*p/(K-1)):1)*0.78, bx=x0+p*bw; ctx.fillStyle=p===0?"#f1c40f":(p===1?"#c0c7d1":(p===2?"#cd8b52":"#dfe4ec")); ctx.fillRect(bx+2,zy+zh-h,bw-4,h);
            S.draw.text(c,String(p+1),bx+bw/2,zy+zh-h/2,{size:fs+3,color:"#fff",weight:800}); var who=pick[p]; ctx.fillStyle=P.mat; ctx.beginPath(); ctx.arc(bx+bw/2,zy+zh-h-14,10,0,6.2832); ctx.fill(); S.draw.text(c,names[who],bx+bw/2,zy+zh-h-13.5,{size:11.5,color:"#fff",weight:800}); }
          S.draw.text(c,"podium : "+pick.map(function(i){return names[i];}).join(" › ")+(perm>0?" (permutation n° "+perm+")":""),W/2,zy+zh+12,{size:fs,color:P.ink});
        } else {
          var cx=W/2, cy=zy+zh/2, R=Math.min(zh/2,70); ctx.strokeStyle=S.draw.tint(P.green,0.6); ctx.fillStyle=S.draw.tint(P.green,0.1); ctx.lineWidth=2; ctx.setLineDash([6,4]); ctx.beginPath(); ctx.ellipse(cx,cy,Math.max(60,K*16),R*0.8,0,0,6.2832); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
          var sorted=pick.slice().sort(function(a,b){return a-b;}); sorted.forEach(function(who,i){ var ang=i/Math.max(1,K)*6.2832-1.5708, rx=Math.max(60,K*16)-18, ry=R*0.8-14, x=cx+Math.cos(ang)*rx*(K>1?1:0), y=cy+Math.sin(ang)*ry*(K>1?1:0); ctx.fillStyle=P.green; ctx.beginPath(); ctx.arc(x,y,11,0,6.2832); ctx.fill(); S.draw.text(c,names[who],x,y+0.5,{size:11.5,color:"#fff",weight:800}); });
          S.draw.text(c,"comité : {"+sorted.map(function(i){return names[i];}).join(", ")+"} : l'ordre ne change rien",W/2,zy+zh+12,{size:fs,color:P.ink});
        }
      }
      /* diagramme en barres de C(n ; k) */
      var vals=[]; for(var j=0;j<=N;j++) vals.push(Cbin(N,j)); var mx=Math.max.apply(null,vals);
      var by0=zy+zh+40, L=36,Rm=12,B=26, bwid=(W-L-Rm)/(N+1), hh=H-by0-B;
      S.draw.text(c,"C("+N+" ; k) pour k = 0 … "+N,L,by0-4,{size:fs,align:"left",color:P.grey,weight:700});
      ctx.strokeStyle="#a3adba"; ctx.beginPath(); ctx.moveTo(L,by0+4); ctx.lineTo(L,by0+hh); ctx.lineTo(W-Rm,by0+hh); ctx.stroke();
      vals.forEach(function(v,i){ var h=(hh-8)*v/mx, x=L+i*bwid; ctx.fillStyle=(i===K)?P.red:"#9fb4e3"; ctx.fillRect(x+2,by0+hh-h,bwid-4,h); S.draw.text(c,String(i),x+bwid/2,by0+hh+12,{size:fs}); if(bwid>34||i===K) S.draw.text(c,big(S,v),x+bwid/2,by0+hh-h-8,{size:Math.max(10,fs-1),color:i===K?P.red:P.grey,weight:700}); });
      var a=Aar(N,K), cc=Cbin(N,K);
      ro.set(0,mode.value==="p"?big(S,a)+" podiums":big(S,cc)+" comités"); ro.set(1,big(S,a)); ro.set(2,big(S,cc)); ro.set(3,String(fact(K))+" = "+big(S,a)+" / "+big(S,cc));
      if(K===N) nt.set("k = n : A(n ; n) = n! est le nombre de permutations ; il n'y a qu'un seul comité (tout le monde).","warn");
      else if(K===0) nt.set("k = 0 : une seule façon de ne rien choisir (A = C = 1), car 0! = 1.","warn");
      else nt.set(mode.value==="p"?"Podium : "+(function(){ var f=[]; for(var i=0;i<K;i++) f.push(N-i); return f.length>4?f.slice(0,3).join(" × ")+" × … × "+f[f.length-1]:f.join(" × "); })()+" = "+big(S,a)+". Si on ignore l'ordre, chaque groupe est compté "+fact(K)+" fois.":"Comité : on divise les arrangements par k! = "+fact(K)+" : "+big(S,a)+" / "+fact(K)+" = "+big(S,cc)+".","ok");
    });
  }
});

SFA.sim({
  id:"m6-c08-galton", ch:"c08", tag:"Animation · Pascal",
  titre:"La planche de Galton : le triangle de Pascal fait tomber des billes",
  resume:"Chaque bille choisit gauche ou droite à chaque clou : les compartiments suivent les coefficients du binôme.",
  but:"Lâche des billes (ou active la chute continue). À chaque clou, une bille part à droite avec la probabilité p. Compare les compartiments obtenus (billes empilées) à la prévision C(8 ; j)·p<sup>j</sup>·(1−p)<sup>8−j</sup> (points violets).",
  aRetenir:"Pour arriver au compartiment j (j déplacements à droite sur 8), il y a C(8 ; j) chemins : ce sont les nombres du triangle de Pascal. Avec p = 1/2, la proportion théorique vaut C(8 ; j) / 2<sup>8</sup>. Plus on lâche de billes, plus les barres épousent la prévision (loi des grands nombres) et dessinent une cloche.",
  piege:"Avec peu de billes, le hasard fait ce qu'il veut : les barres ne suivent pas la prévision. Elles ne la suivent que sur un grand nombre d'essais, et jamais exactement.",
  build:function(k,S){
    var c=M6.canvas(k,1.0,420), P=S.draw.palette;
    var ROWS=8, p=k.slider("Probabilité d'aller à droite, p",0.1,0.9,0.05,0.5,"",null);
    var counts=[0,0,0,0,0,0,0,0,0], total=0, balls=[], queue=0, t0=0, auto=false, rng=Math.random;
    function spawn(){ var path=[],j=0; for(var i=0;i<ROWS;i++){ var r=rng()<p.value?1:0; path.push(r); j+=r; } balls.push({path:path,j:j,age:0}); }
    /* départ : une centaine de billes déjà tombées (reproductible), pour que la planche ne soit pas vide */
    (function(){ var r=M6.rng(2026); for(var b=0;b<90;b++){ var j=0; for(var i=0;i<ROWS;i++) if(r()<0.5) j++; counts[j]++; total++; } })();
    var loop=k.loop(function(dt){
      if(auto&&queue<6) queue+=dt*7;
      var rate=Math.max(2.5,Math.min(60,queue*0.8)); t0+=dt*rate;
      while(t0>=1&&queue>=1){ spawn(); queue--; t0-=1; }
      var sp=queue>40?3.2:(queue>10?2.2:1.7);
      balls.forEach(function(b){ b.age+=dt*sp; });
      balls=balls.filter(function(b){ if(b.age>=ROWS+0.55){ counts[b.j]++; total++; return false; } return true; });
      k.redraw(); if(!auto&&queue<1&&balls.length===0) loop.pause();
    });
    function add(m){ queue+=m; loop.play(); }
    k.button("Lâcher 1 bille",function(){ add(1); },true);
    k.button("Lâcher 20 billes",function(){ add(20); });
    k.button("Lâcher 200 billes",function(){ add(200); });
    k.toggle("Chute continue",false,function(on){ auto=on; if(on) loop.play(); });
    k.button("Vider la planche",function(){ counts=[0,0,0,0,0,0,0,0,0]; total=0; balls=[]; queue=0; });
    var ro=k.readouts(["Billes tombées","Compartiment le plus rempli","Proportion observée","Proportion prévue"]);
    k.draw(function(){
      c.clear(); var ctx=c.ctx, W=c.W,H=c.H, top=26, pegH=(H*0.46)/ROWS, cw=Math.min(46,(W-24)/9.2), fs=M6.fs(c,12);
      var X=function(row,pos){ return W/2+(pos-row/2)*cw; }, Y=function(row){ return top+row*pegH; };
      /* entonnoir */
      ctx.fillStyle="#e9edf4"; ctx.beginPath(); ctx.moveTo(W/2-26,6); ctx.lineTo(W/2+26,6); ctx.lineTo(W/2+6,top-4); ctx.lineTo(W/2-6,top-4); ctx.closePath(); ctx.fill();
      for(var r=0;r<ROWS;r++) for(var q=0;q<=r;q++){ S.draw.dot(c,X(r,q),Y(r)+pegH*0.2,3.4,"#94a0b0"); }
      var binY=Y(ROWS)+pegH*0.55, binH=H-binY-26;
      var th=[]; for(var j=0;j<=ROWS;j++) th.push(Cbin(ROWS,j)*Math.pow(p.value,j)*Math.pow(1-p.value,ROWS-j));
      var mc=Math.max(1,Math.max.apply(null,counts)), mt=Math.max.apply(null,th)*Math.max(1,total);
      var scale=binH/Math.max(mc,mt,1)*0.92, ballR=Math.max(2.2,Math.min(cw*0.36,scale*0.5)), stacked=scale>=ballR*1.9;
      var curve=[];
      for(j=0;j<=ROWS;j++){ var x=X(ROWS,j), h=counts[j]*scale;
        ctx.strokeStyle="#cfd6e1"; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(x-cw/2+2,binY); ctx.lineTo(x-cw/2+2,binY+binH); ctx.lineTo(x+cw/2-2,binY+binH); ctx.lineTo(x+cw/2-2,binY); ctx.stroke();
        if(stacked){ var per=Math.max(1,Math.floor((cw-6)/(ballR*2))), cnt=counts[j]; for(var b=0;b<cnt;b++){ var lv=Math.floor(b/per), po=b%per, bx=x-(per-1)*ballR+po*ballR*2, by=binY+binH-ballR-1-lv*ballR*1.8; if(by<binY-8) break; ctx.fillStyle=P.mat; ctx.beginPath(); ctx.arc(bx,by,ballR*0.92,0,6.2832); ctx.fill(); } }
        else { ctx.fillStyle=S.draw.tint(P.mat,0.7); ctx.fillRect(x-cw/2+3,binY+binH-h,cw-6,h); }
        S.draw.text(c,String(j),x,H-12,{size:fs,color:P.ink}); if(total>0) S.draw.text(c,String(counts[j]),x,binY+binH-(stacked?Math.min(binH,Math.ceil(counts[j]/Math.max(1,Math.floor((cw-6)/(ballR*2))))*ballR*1.8):h)-9,{size:Math.max(10,fs-1),color:P.mat,weight:800});
        var ty=binY+binH-th[j]*Math.max(1,total)*scale; curve.push([x,ty]); }
      if(total>0){ ctx.save(); ctx.strokeStyle=S.draw.tint(P.violet,0.55); ctx.lineWidth=2; ctx.setLineDash([5,4]); ctx.beginPath(); curve.forEach(function(q2,i){ i?ctx.lineTo(q2[0],q2[1]):ctx.moveTo(q2[0],q2[1]); }); ctx.stroke(); ctx.restore(); curve.forEach(function(q2){ S.draw.dot(c,q2[0],q2[1],5,P.violet); }); }
      balls.forEach(function(b){ var ri=Math.floor(Math.min(b.age,ROWS-1e-9)), fr=Math.min(b.age,ROWS)-ri, pos0=0; for(var i=0;i<ri;i++) pos0+=b.path[i]; var pos1=pos0+b.path[Math.min(ri,ROWS-1)];
        var x0=X(ri,pos0), y0=Y(ri)+pegH*0.2, x1=X(ri+1,pos1), y1=ri+1===ROWS?binY:Y(ri+1)+pegH*0.2, e=fr<1?fr:1;
        var yy=y0+(y1-y0)*e*e+(-Math.sin(Math.PI*e)*pegH*0.28), xx=x0+(x1-x0)*(e);
        if(b.age>ROWS){ xx=X(ROWS,b.j); yy=binY+(b.age-ROWS)*10; }
        S.draw.dot(c,xx,yy,Math.max(4,ballR*0.95),P.amber); });
      var best=0; for(j=1;j<=ROWS;j++) if(counts[j]>counts[best]) best=j;
      S.draw.legend(c,[[P.mat,"billes tombées"],[P.violet,"prévision C(8;j)p^j(1−p)^(8−j)"]],W-8,10,{align:"right"});
      ro.set(0,String(total)); ro.set(1,total?("n° "+best+" ("+counts[best]+")"):"—"); ro.set(2,total?S.fmt(counts[best]/total,3):"—"); ro.set(3,S.fmt(th[total?best:Math.round(ROWS*p.value)],3));
    });
  }
});
