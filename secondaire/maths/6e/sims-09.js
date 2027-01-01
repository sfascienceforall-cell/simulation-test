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
/* Chapitre 9 : probabilités */
function pct(S,x,d){ return S.fmt(x*100,d===undefined?1:d)+" %"; }
function drawDie(c,x,y,s,face,col){ var ctx=c.ctx; ctx.save(); ctx.fillStyle="#fff"; ctx.strokeStyle=col; ctx.lineWidth=2; c.ctx.beginPath(); (function(){ var r=s*0.18; ctx.moveTo(x+r,y); ctx.arcTo(x+s,y,x+s,y+s,r); ctx.arcTo(x+s,y+s,x,y+s,r); ctx.arcTo(x,y+s,x,y,r); ctx.arcTo(x,y,x+s,y,r); ctx.closePath(); })(); ctx.fill(); ctx.stroke();
  var pos={1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.25,.22],[.75,.22],[.25,.5],[.75,.5],[.25,.78],[.75,.78]]};
  ctx.fillStyle=col; (pos[face]||[]).forEach(function(q){ ctx.beginPath(); ctx.arc(x+q[0]*s,y+q[1]*s,s*0.085,0,6.2832); ctx.fill(); }); ctx.restore(); }

/* <v8 m6-c09-grands-nombres> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : une pièce (ou des dés) lancée en vrai, et la courbe de la fréquence qui se resserre autour de la probabilité ; 1, 10, 100 puis 10 000 lancers */
var H = 620, NM = 20000, BL = "#1f5fbf", VE = "#1f7a4d", OR = "#c9660a", GRC = "#8a95a3";
function alea(s){ return function(){ s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function six(r){ return Math.floor(r * 6) + 1; }
var EX = {
  p:{p:1 / 2, t:"1/2", s:"pile", m:"piles", deux:0, y1:1, yt:[0, 0.25, 0.5, 0.75, 1], run:function(a){ return a < 0.5; }},
  d:{p:1 / 6, t:"1/6", s:"six", m:"six", deux:0, y1:0.5, yt:[0, 0.1, 0.2, 0.3, 0.4, 0.5], run:function(a){ return six(a) === 6; }},
  u:{p:11 / 36, t:"11/36", s:"succès", m:"succès", deux:1, y1:0.8, yt:[0, 0.2, 0.4, 0.6, 0.8], run:function(a, b){ return six(a) === 6 || six(b) === 6; }},
  s:{p:1 / 36, t:"1/36", s:"double six", m:"doubles six", deux:1, y1:0.2, yt:[0, 0.05, 0.1, 0.15, 0.2], run:function(a, b){ return six(a) === 6 && six(b) === 6; }}
};
SFA.sim({
  id:"m6-c09-grands-nombres", ch:"c09", tag:"Classique",
  titre:"La fréquence se stabilise : loi des grands nombres",
  resume:"Lance une pièce ou des dés 10, 100, 10 000 fois : la fréquence se rapproche de la probabilité.",
  but:"Touche la pièce pour la lancer une fois, ou utilise les boutons pour aller plus loin. La courbe bleue donne la fréquence du succès après chaque lancer ; glisse son point pour revenir en arrière. En gris, l'entonnoir : pour un nombre de lancers donné, environ 95 % des séries sont dedans.",
  aRetenir:"Quand le nombre de lancers n augmente, la fréquence d'un événement se rapproche de sa probabilité p : c'est la loi des grands nombres. L'écart habituel diminue comme 1/√n : pour être 10 fois plus précis, il faut 100 fois plus de lancers.",
  piege:"La loi des grands nombres ne « compense » pas le passé : après 5 piles de suite, la probabilité de pile reste 1/2 (erreur du joueur). C'est la proportion qui se stabilise, pas l'écart entre le nombre de piles et le nombre de faces.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, drag = false, wake = 3, nu = 0, cible = 0, v0 = 0, hist = 0;
    var sel = k.select("Expérience", [["p", "Pièce : obtenir pile (p = 1/2)"], ["d", "Un dé : obtenir 6 (p = 1/6)"], ["u", "Deux dés : au moins un 6 (p = 11/36)"], ["s", "Deux dés : double six (p = 1/36)"]], "p", function(){ demo.stop(); neuf(); va(200); });
    var env = k.toggle("Montrer l'entonnoir ±2√(p(1−p)/n)", true), R = [];
    function serie(graine, e){ var r = alea(graine), q = {h:new Uint16Array(NM + 1), a:new Uint8Array(NM + 1), b:new Uint8Array(NM + 1)}, i; for (i = 1; i <= NM; i++){ var a = r(), b = r(), o = e.run(a, b); q.h[i] = q.h[i - 1] + (o ? 1 : 0); q.a[i] = e === EX.p ? (o ? 1 : 0) : six(a); q.b[i] = six(b); } return q; }
    function series(g){ var e = EX[sel.value]; R = g.map(function(z){ return serie(z, e); }); }
    function neuf(){ series([0, 1, 2].map(function(){ return Math.floor(Math.random() * 2e9); })); nu = cible = 0; }
    function va(m){ cible = Math.min(NM, Math.round(Math.max(cible, nu)) + m); v0 = Math.max(1.7, (cible - nu) / (m > 300 ? 2.2 : 1.6)); hist = nu; wake = 5; }
    function plus(m){ return function(){ demo.stop(); va(m); }; }
    k.button("+ 1", plus(1), true); k.button("+ 10", plus(10)); k.button("+ 100", plus(100)); k.button("+ 1 000", plus(1000)); k.button("+ 10 000", plus(10000)); k.button("Remise à zéro", function(){ demo.stop(); neuf(); wake = 3; });
    var demo = D.demo(k, function(){ if (sel.value !== "p") sel.set("p"); series([414, 299, 147]); drive(0); }), st0 = demo.stop, ro = k.readouts(["Lancers n", "Succès", "Fréquence observée", "Probabilité p"]), nt = D.note(k);
    demo.stop = function(){ if (demo.on){ nu = cible = Math.floor(nu); } st0(); };
    series([414, 299, 147]);
    /* ---- démo : le nombre de lancers vient du temps ---- */
    function drive(t){ nu = cible = t < 3.2 ? t / 3.2 * 10 : t < 6.8 ? 10 : t < 9 ? Math.pow(10, 1 + D.ease(D.u(t, 6.8, 9))) : t < 12.6 ? 100 : t < 16.4 ? Math.pow(10, 2 + 2 * D.ease(D.u(t, 12.6, 16.4))) : 10000; if (Math.abs(nu - Math.round(nu)) < 1e-6) nu = cible = Math.round(nu); }
    var TI = [[0, "Pile : vraiment une fois sur deux ?", ""],
      [3.2, [["10 lancers : "], ["7 piles", BL]], ["70 % de piles : loin de la moitié", "70 % : loin de la moitié"]],
      [6.8, "On continue jusqu'à 100", ""],
      [9, [["100 lancers : "], ["55 piles", BL]], ["55 % : la fréquence se rapproche de 50 %", "55 % : on se rapproche"]],
      [12.6, "On va jusqu'à 10 000", ""],
      [16.4, [["10 000 lancers : "], ["50,3 %", BL]], ["5 031 piles : l'écart est devenu minuscule", "5 031 piles : écart minuscule"]],
      [20.6, [["Oui, mais "], ["à la longue", VE]], ["trois séries au hasard, toutes serrées autour de 1/2", "trois séries, toutes autour de 1/2"]]];
    /* ---- gestes : toucher la pièce, glisser le point de la courbe ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && G.P && Math.hypot(p.x - G.P[0], p.y - G.P[1]) < 30, m = D.inBox(G.K, p, 0); if (!A) return; wake = 4;
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : m ? "pointer" : "default"; return; }
      if (type === "down"){ if (h){ demo.stop(); drag = true; } else if (m) plus(1)(); }
      if (type === "drag" && drag){ nu = cible = D.clamp(Math.round(Math.pow(10, A.ix(p.x))), 1, NM); render(); } if (type === "up") drag = false; });
    /* ---- pièce en volume : (x, y) centre, r rayon, th angle de rotation, pile = 1 si la face du dessus à th = 0 est pile ---- */
    function piece(ctx, x, y, r, th, pile){ var e = 0.95, s = Math.sin(e + th), up = (s < 0 ? -1 : 1) * Math.cos(e + th), q = Math.max(0.03, Math.abs(s)), ep = r * 0.10 * up, f = (s < 0) !== !!pile, dk = D.dk(ctx);
      D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.fillStyle = D.lin(ctx, -r, 0, r, 0, [[0, "#6f7c8f"], [0.25, "#c3ccd8"], [0.5, "#8c98aa"], [0.8, "#aeb9c8"], [1, "#5f6b7d"]]); ctx.beginPath(); ctx.ellipse(0, ep, r, r * q, 0, 0, 6.2832); ctx.fill(); ctx.fillRect(-r, -Math.abs(ep), 2 * r, 2 * Math.abs(ep)); ctx.translate(0, -ep); ctx.scale(1, q);
        D.disc(ctx, 0, 0, r, f ? "#a9c2e6" : "#d3dae3"); ctx.fillStyle = f ? D.lin(ctx, -r, -r, r, r, [[0, "#6a9be0"], [0.45, "#2f6cc4"], [1, "#174a96"]]) : D.lin(ctx, -r, -r, r, r, [[0, "#ffffff"], [0.5, "#e3e8ef"], [1, "#b4bfcd"]]); ctx.beginPath(); ctx.arc(0, 0, r * 0.9, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = f ? "rgba(255,255,255,.5)" : "rgba(70,85,110,.35)"; ctx.lineWidth = r * 0.03; ctx.beginPath(); ctx.arc(0, 0, r * 0.76, 0, 6.2832); ctx.stroke(); D.T(ctx, f ? "P" : "F", 0, r * 0.03, {s:r * 0.95, w:900, c:f ? "#ffffff" : "#4a586e"}); ctx.restore(); }); }
    /* dé en volume : valeur v sur le dessus, a demi-arête, (ax, az) basculement pendant le vol, sp orientation au repos */
    var PIP = {1:[[0, 0]], 2:[[-1, -1], [1, 1]], 3:[[-1, -1], [0, 0], [1, 1]], 4:[[-1, -1], [1, 1], [-1, 1], [1, -1]], 5:[[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6:[[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]]};
    var VOIS = {1:[2, 3], 2:[3, 1], 3:[1, 2], 4:[5, 1], 5:[1, 4], 6:[3, 2]};
    function de(ctx, x, y, a, v, ax, az, sp){ var cx = Math.cos(ax), sx = Math.sin(ax), cz = Math.cos(az), sz = Math.sin(az), cs = Math.cos(sp), ss = Math.sin(sp), e = 0.72, ce = Math.cos(e), se = Math.sin(e), w = VOIS[v];
      function rot(p){ var X = p[0], Y = p[1], Z = p[2], t = Y * cx - Z * sx; Z = Y * sx + Z * cx; Y = t; t = X * cz - Z * sz; Z = X * sz + Z * cz; X = t; t = X * cs - Y * ss; Y = X * ss + Y * cs; X = t; return [X, -(Y * se + Z * ce), Z * se - Y * ce]; }
      var F = [[v, [0, 0, 1], [1, 0, 0], [0, 1, 0]], [7 - v, [0, 0, -1], [1, 0, 0], [0, 1, 0]], [w[0], [0, -1, 0], [1, 0, 0], [0, 0, 1]], [7 - w[0], [0, 1, 0], [1, 0, 0], [0, 0, 1]], [w[1], [1, 0, 0], [0, 1, 0], [0, 0, 1]], [7 - w[1], [-1, 0, 0], [0, 1, 0], [0, 0, 1]]];
      D.raw(ctx, function(){ F.forEach(function(f){ var n = rot(f[1]); if (n[2] <= 0.02) return; var u = rot(f[2]), z = rot(f[3]), lum = D.clamp(0.52 + 0.5 * (-n[1]) * 0.75 + 0.22 * n[2] - 0.18 * n[0], 0, 1), bleu = f[0] === 6; ctx.save(); ctx.translate(x + n[0] * a, y + n[1] * a); ctx.transform(u[0], u[1], z[0], z[1], 0, 0); D.rr(ctx, -a, -a, 2 * a, 2 * a, a * 0.24); ctx.fillStyle = bleu ? D.mix("#123f82", "#4f8ade", lum) : D.mix("#9aa7ba", "#ffffff", lum); ctx.fill(); ctx.lineWidth = a * 0.04; ctx.strokeStyle = bleu ? "#123f82" : "#8f9db2"; ctx.stroke(); PIP[f[0]].forEach(function(q){ D.disc(ctx, q[0] * a * 0.52, q[1] * a * 0.52, a * 0.17, bleu ? "#ffffff" : "#1d2b42"); }); ctx.restore(); }); }); }
    /* petits résultats alignés */
    function jeton(ctx, x, y, s, a){ D.raw(ctx, function(){ if (s === "p"){ D.disc(ctx, x, y, 12, a ? BL : "#aab4c2"); if (!a) D.disc(ctx, x, y, 10.6, "#ffffff"); D.T(ctx, a ? "P" : "F", x, y + 0.5, {s:13.5, w:900, c:a ? "#ffffff" : "#5f6b7a"}); return; }
      var f = a === 6; D.rr(ctx, x - 6.6, y - 6.6, 13.2, 13.2, 3); ctx.fillStyle = f ? BL : "#ffffff"; ctx.fill(); ctx.strokeStyle = f ? BL : "#8f9db2"; ctx.lineWidth = 1.1; ctx.stroke(); PIP[a].forEach(function(q){ D.disc(ctx, x + q[0] * 3.5, y + q[1] * 3.5, 1.35, f ? "#ffffff" : "#1d2b42"); }); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, s = sel.value, e = EX[s], n = Math.floor(nu + 1e-6), fr = nu - n, q = R[0], f = n ? q.h[n] / n : 0, dk = D.dk(ctx), vite = on ? nu > 10.001 && nu < 10000 && Math.abs(nu - 100) > 1e-6 : cible > nu && v0 > 9, i;
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else if (!n) D.head(ctx, W, "À toi de lancer", ["touche la pièce ou un bouton", "touche la pièce"].map(function(z){ return s === "p" ? z : z.replace("la pièce", e.deux ? "les dés" : "le dé"); })); else D.head(ctx, W, [[D.fx(n, 0) + (n > 1 ? " lancers : " : " lancer : ")], [D.pc(f, n < 1000 ? 1 : 2), BL]], ["fréquence attendue à la longue : p = " + e.t + D.sg(e.p * 100, 1) + D.pc(e.p, 1), "attendu à la longue : " + D.pc(e.p, 1)]);
      /* la paillasse et l'objet lancé */
      var y0 = 92, hh = 158, xk = mob ? 78 : 112, sol = y0 + 105, r = mob ? 46 : 56; D.card(ctx, 10, y0, W - 20, hh); G.K = [14, y0, mob ? 150 : 205, y0 + hh];
      ctx.save(); D.rr(ctx, 10.5, y0 + 0.5, W - 21, hh - 1, 12); ctx.clip(); D.raw(ctx, function(){ var xb = mob ? 146 : 204, cb = dk ? "40,64,102" : "205,216,229"; ctx.fillStyle = D.lin(ctx, 10, 0, xb, 0, [[0, "rgba(" + cb + ",.75)"], [0.72, "rgba(" + cb + ",.55)"], [1, "rgba(" + cb + ",0)"]]); ctx.fillRect(10, sol - 32, xb - 10, hh); }); ctx.restore();
      var vol = vite ? 0.55 + 0.35 * Math.sin(T0 * 9) : fr > 0 ? Math.sin(Math.PI * fr) : 0, up = vol * 62; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 0.34 - 0.2 * vol; ctx.fillStyle = D.rad(ctx, 0, 0, 0, 1, [[0, "#0b1a30"], [0.6, "rgba(11,26,48,.6)"], [1, "rgba(11,26,48,0)"]]); ctx.translate(xk, sol + 9); ctx.scale(r * (1.16 + 0.25 * vol), r * (0.5 + 0.1 * vol)); ctx.beginPath(); ctx.arc(0, 0, 1, 0, 6.2832); ctx.fill(); ctx.restore(); });
      var nn = Math.max(1, fr > 0 && !vite ? n + 1 : n), bascule = fr > 0 && fr < 0.5 || !fr ? n : nn;
      if (s === "p"){ var a0 = q.a[Math.max(1, n)], a1 = q.a[nn], th = vite ? T0 * 31 : fr > 0 ? (a0 === a1 || !n ? 4 : 3) * Math.PI * D.lerp(fr, D.ease(fr), 0.4) : 0; if (vite){ ctx.save(); ctx.globalAlpha = 0.22; piece(ctx, xk, sol - up + 9, r, th - 0.7, 1); ctx.restore(); } piece(ctx, xk, sol - up, r, th, fr > 0 && !vite ? (n ? a0 : a1) : n ? a1 : 1); }
      else { var da = r * (e.deux ? 0.46 : 0.62), ro1 = vite ? T0 * 17 : fr > 0 ? (1 - fr) * 9.42 : 0, ro2 = vite ? T0 * 11 : fr > 0 ? (1 - fr) * 6.28 : 0; (e.deux ? [[-1, q.a], [1, q.b]] : [[0, q.a]]).forEach(function(z, j){ de(ctx, xk + z[0] * r * 0.66, sol - up * (j ? 0.86 : 1) - da * 0.25 + z[0] * 5, da, (bascule ? z[1][bascule] : j ? 3 : 5), ro1 * (j ? -1 : 1), ro2, j ? 0.95 : 0.55); }); }
      if (!on && !drag && cible <= nu) D.appel(ctx, xk, sol, r + 2, BL, T0);
      /* les derniers résultats */
      var xr = mob ? 152 : 214, wr = W - 24 - xr, pas = Math.min(36, wr / 5), nb = Math.min(10, n), d0 = n - nb, yt = y0 + 27; sg = [[D.fx(n ? q.h[n] : 0, 0) + " " + (n && q.h[n] > 1 ? e.m : e.s), BL], [" sur " + D.fx(n, 0), D.INK]], tl = mob ? 17 : 20; while (tl > 13 && D.segW(ctx, sg, tl) > W - 22 - xr) tl -= 0.5; D.seg(ctx, sg, xr, yt, tl, "left");
      D.T(ctx, n > 10 ? "les 10 derniers" : "les résultats", xr, yt + 24, {s:13, w:700, c:D.MUT, a:"left"}); for (i = 0; i < 10; i++){ var X = xr + pas * (i % 5) + (e.deux ? 15 : 13), Y = yt + 51 + 33 * Math.floor(i / 5); if (i < nb){ var g = d0 + i + 1; if (e.deux){ jeton(ctx, X - 7.4, Y, s, q.a[g]); jeton(ctx, X + 7.4, Y, s, q.b[g]); } else jeton(ctx, X, Y, s, q.a[g]); } else D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#45597a" : "#c3ccd8"; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(X, Y, 11.4, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); }); }
      /* le graphe : fréquence après chaque lancer */
      var yg = y0 + hh + 10; D.card(ctx, 10, yg, W - 20, H - yg - 10); var mx = nu > 10000.5 || cible > 10000 ? Math.log10(NM) : 4, tk = [1, 10, 100, 1000, 10000].map(function(z){ return [Math.log10(z), D.fx(z, 0)]; }), A = G.A = D.plot(ctx, {L:58, R:W - 32, T:yg + 46, B:H - 52, x0:-0.05, x1:mx, y0:-0.05 * e.y1, y1:e.y1, xt:tk, yt:e.yt.map(function(z){ return [z, D.nz(z, 2)]; })});
      D.T(ctx, e.deux || s === "d" ? "fréquence du succès" : "fréquence de pile", 24, yg + 20, {s:14, w:800, c:BL, a:"left"}); D.T(ctx, mob ? "nombre de lancers" : "nombre de lancers n (échelle logarithmique)", A.R, A.B + 30, {s:13, w:700, c:D.MUT, a:"right"});
      ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T - 3, A.R - A.L + 2, A.B - A.T + 3); ctx.clip();
      if (env.value){ var P1 = [], P2 = [], z, x; for (i = 0; i <= 90; i++){ x = mx * i / 90; z = 2 * Math.sqrt(e.p * (1 - e.p) / Math.pow(10, x)); P1.push([A.X(x), A.Y(e.p + z)]); P2.push([A.X(x), A.Y(e.p - z)]); } D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(140,165,205,.16)" : "rgba(110,130,160,.16)"; ctx.beginPath(); P1.concat(P2.reverse()).forEach(function(z, j){ ctx[j ? "lineTo" : "moveTo"](z[0], z[1]); }); ctx.closePath(); ctx.fill(); }); }
      D.line(ctx, [[A.L, A.Y(e.p)], [A.R, A.Y(e.p)]], VE, 2.2, [8, 5]);
      function trace(z, m, col, w){ var P = [], j, l = 0, g; for (j = 1; j <= Math.min(m, 24); j++) P.push([A.X(Math.log10(j)), A.Y(z.h[j] / j)]); l = Math.min(m, 24); for (x = A.X(Math.log10(24)) + 1; l < m && x <= A.R + 1; x += 1){ g = Math.min(m, Math.round(Math.pow(10, A.ix(x)))); if (g > l){ P.push([A.X(Math.log10(g)), A.Y(z.h[g] / g)]); l = g; } } if (P.length > 1) D.line(ctx, P, col, w); }
      if (n){ var m2 = on ? (t > 20.6 ? Math.pow(10, 4 * D.ease(D.u(t, 20.6, 23.4))) : 0) : n; if (m2){ trace(R[2], Math.floor(m2), dk ? "#8aa0c0" : "#9fb0c8", 1.8); trace(R[1], Math.floor(m2), dk ? "#6f8fc4" : "#7fa0d6", 1.8); } trace(q, n, BL, 3); }
      ctx.restore();
      D.T(ctx, "p = " + e.t, A.R - 2, A.Y(e.p) + (f >= e.p || n < 120 ? 17 : -17), {s:15, w:800, c:VE, a:"right", halo:true}); if (env.value) D.T(ctx, s === "s" ? (mob ? "entonnoir à 2σ" : "entonnoir : ± 2√{p(1−p)/n}") : mob ? "entonnoir à 95 %" : "entonnoir : environ 95 % des séries", A.R, yg + 20, {s:13, w:700, c:D.MUT, a:"right"});
      if (n){ G.P = [A.X(Math.log10(n)), A.Y(Math.min(e.y1, f))]; if (!on && !drag) D.appel(ctx, G.P[0], G.P[1], 8, BL, T0); D.dot(ctx, G.P[0], G.P[1], BL, 7); var lf = D.fx(f, 3), gx = D.clamp(G.P[0] + (G.P[0] > A.R - 70 ? -40 : 34), A.L + 24, A.R - 26), dy = f >= e.p ? -20 : 22; if (A.Y(f) + dy < A.T + 6) dy = 22; if (!vite) D.T(ctx, lf, n === 1 ? A.L + 32 : gx, D.clamp(G.P[1] + dy, A.T + 8, A.B - 10), {s:15, w:800, c:BL, halo:true}); } else G.P = null;
      V.end();
      ro.set(0, D.fx(n, 0)); ro.set(1, D.fx(n ? q.h[n] : 0, 0)); ro.set(2, n ? D.fx(f, 4) : "—"); ro.set(3, e.t + D.sg(e.p, 4) + D.fx(e.p, 4));
      var ec = Math.abs(f - e.p); nt(!n ? "Lance pour commencer : la fréquence est le nombre de succès divisé par le nombre de lancers." : n < 30 ? "Avec si peu de lancers, la fréquence bouge beaucoup : ici l'écart à p est de " + D.fx(ec, 3) + "." : "Après " + D.fx(n, 0) + " lancers, l'écart à p est de " + D.fx(ec, 4) + " ; l'entonnoir fait ± " + D.fx(2 * Math.sqrt(e.p * (1 - e.p) / n), 4) + ". Trois séries indépendantes sont tracées, la première en bleu vif."); }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else { if (nu < cible){ nu = Math.min(cible, nu + v0 * dt); wake = 4; } if ((wake -= dt) > 0 || drag) render(); } }).play(); drive(0);
  }
});
})();
/* </v8 m6-c09-grands-nombres> */

/* <v8 m6-c09-arbre> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : 400 élèves descendent l'arbre ; à chaque nœud la foule se sépare, puis elle se range dans un carré de 20 sur 20 où les aires sont les probabilités : multiplier, additionner et retourner la condition se lisent en comptant */
var NE = 400, CO = 20;
SFA.sim({
  id: "m6-c09-arbre", ch: "c09", tag: "Probabilités conditionnelles",
  titre: "Arbre pondéré : 400 élèves se séparent en branches",
  resume: "Une foule de 400 élèves descend l'arbre : 80 % des internes sont sportifs, mais seulement 63 % environ des sportifs sont internes. Compte-les dans le carré.",
  but: "Glisse les trois poignées du carré (ou les curseurs) pour régler P(A), P<sub>A</sub>(B) et P<sub>Ā</sub>(B). Clique le bout d'une branche pour voir le produit le long du chemin. Essaie de rendre A et B indépendants.",
  aRetenir: "Sur un arbre, on <i>multiplie</i> le long d'un chemin : P(A ∩ B) = P(A) × P<sub>A</sub>(B). On <i>additionne</i> les chemins qui mènent à B (probabilités totales) : P(B) = P(A) × P<sub>A</sub>(B) + P(Ā) × P<sub>Ā</sub>(B). Alors P<sub>B</sub>(A) = P(A ∩ B) / P(B). A et B sont indépendants si P<sub>A</sub>(B) = P(B). On note aussi P(B | A) pour P<sub>A</sub>(B).",
  piege: "P<sub>B</sub>(A) et P<sub>A</sub>(B) sont deux nombres différents : on ne divise pas par la même population. Et « indépendants » n'est pas « incompatibles » : deux événements incompatibles (A ∩ B = ∅) de probabilité non nulle sont au contraire dépendants.",
  build: function(k, S){
    var VH = 610, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 27.5, BB = "B\u0304", AB = "Ā";
    var st = {s1: 1, s2: 1, fB: 1, go: -1, sel: -1, T: 0, wake: 5, drag: ""}, H = {};
    H.a = k.slider("P(A)", 0.05, 0.95, 0.05, 0.3, "", libre); H.b = k.slider("P<sub>A</sub>(B)", 0, 1, 0.05, 0.8, "", libre); H.n = k.slider("P<sub>Ā</sub>(B)", 0, 1, 0.05, 0.2, "", libre);
    k.button("Refaire descendre les élèves", function(){ libre(); st.go = 0; st.sel = -1; }, true);
    var demo = D.demo(k, function(){ depart(); drive(0); }), ro = k.readouts(["P(A ∩ B)", "P(B)", "P<sub>B</sub>(A)", "P<sub>A</sub>(B)"]), nt = D.note(k);
    function r5(v){ return Math.round(v * 20) / 20; }
    function libre(){ if (demo.on) H.n.set(r5(H.n.value)); demo.stop(); st.s1 = st.s2 = st.fB = 1; st.go = -1; }
    function depart(){ H.a.set(0.3); H.b.set(0.8); H.n.set(0.2); st.sel = -1; st.go = -1; }
    /* place de chacun dans la foule de départ et retard au départ (graine fixe) */
    var rg = [], al = []; (function(){ var s = 7, i, j, z; function rnd(){ s = (s * 16807) % 2147483647; return s / 2147483647; } for (i = 0; i < NE; i++){ rg.push(i); al.push(rnd()); } for (i = NE - 1; i > 0; i--){ j = Math.floor(rnd() * (i + 1)); z = rg[i]; rg[i] = rg[j]; rg[j] = z; } })();
    var f = function(v){ return D.nz(v + 1e-12, 4); };
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ st.s1 = D.u(t, 1.5, 4.3); st.s2 = D.u(t, 4.7, 7.9); st.fB = D.u(t, 8, 8.6); H.n.set(r5(D.lerp(0.2, 0.8, D.u(t, 18.8, 21.4)))); }
    function titre(t){ return D.titre(t, [[0, "Un sportif est-il interne ?", ["400 élèves (exemple) ; A : interne, B : sportif", "A : interne, B : sportif"]], [1.5, [["30 % sont internes", D.BLUE]], ["1^{re} branche : 120 élèves vers A, 280 vers " + AB]], [4.6, "Internes : 80 % de sportifs", ["20 % seulement parmi les autres élèves"]],
        [8, [["152 sportifs : P(B) = 0,38", D.RED]], ["on additionne les deux chemins : 0,24 + 0,14"]], [10.8, [["P_{B}(A) ≈ 0,63", D.RED]], ["parmi 152 sportifs, 96 sont internes : 96/152"]], [14.6, "0,8 d'un côté, ≈ 0,63 de l'autre", ["96 sportifs sur 120 internes, 96 internes sur 152 sportifs", "96 sur 120, puis 96 sur 152"]],
        [18.5, "Et si les autres s'y mettaient ?", ["P_{" + AB + "}(B) monte de 0,2 à 0,8"]], [21.3, [["Indépendants : P_{A}(B) = P(B)", D.GREEN]], ["interne ou non, 80 % de sportifs"]]]); }
    /* ---- gestes : les trois poignées du carré, les quatre bouts de branches ---- */
    function vise(p){ var o = "", b = 24; ["a", "b", "n"].forEach(function(z){ var q = G.h && G.h[z]; if (q){ var d = Math.hypot(q[0] - p.x, q[1] - p.y); if (d < b){ b = d; o = z; } } }); return o; }
    function feuille(p){ for (var i = 0; i < 4; i++) if (G.f && D.inBox(G.f[i], p)) return i; return -1; }
    c.pointer(function(type, q){ var p = V.pt(q), z = vise(p), i = feuille(p), s = G.s; if (type === "move"){ c.cv.style.cursor = z ? z === "a" ? "ew-resize" : "ns-resize" : i >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (z){ libre(); st.sel = -1; st.drag = z; } else if (i >= 0){ libre(); st.sel = st.sel === i ? -1 : i; } } if (type === "drag" && st.drag){ if (st.drag === "a") H.a.set(D.clamp(r5((p.x - s[0]) / s[2]), 0.05, 0.95)); else H[st.drag].set(D.clamp(r5((s[1] + s[2] - p.y) / s[2]), 0, 1)); } if (type === "up") st.drag = ""; k.redraw(); });
    /* ---- dessin ---- */
    /* rangement de n élèves dans un bloc centré : taille d'une case, colonnes, coin */
    function bloc(n, x, y, w, h, mx){ var a = mx, nc, nl; for (; a > 1; a *= 0.98){ nc = Math.floor(w / a); nl = Math.ceil(n / nc); if (nl * a <= h) break; } nc = Math.min(nc, n); return function(i){ var l = Math.floor(i / nc), m = l === nl - 1 ? n - l * nc : nc; return [x + (i % nc - (m - 1) / 2) * a, y + (l + 0.5) * a, a]; }; }
    function gens(ctx, L, col, alp){ if (!L.length) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= alp; ctx.fillStyle = col; ctx.beginPath(); L.forEach(function(q){ var a = q[2], r = a * 0.25; ctx.moveTo(q[0] + r, q[1] - a * 0.18); ctx.arc(q[0], q[1] - a * 0.18, r, 0, 6.2832); ctx.moveTo(q[0] - r * 1.65, q[1] + a * 0.45); ctx.arc(q[0], q[1] + a * 0.45, r * 1.65, Math.PI, 0); ctx.closePath(); }); ctx.fill(); ctx.restore(); }); }
    function route(P, u){ var n = P.length - 1, s = Math.min(n - 1e-6, u * n), j = Math.floor(s), e = s - j; return [D.lerp(P[j][0], P[j + 1][0], e), D.lerp(P[j][1], P[j + 1][1], e), D.lerp(P[j][2], P[j + 1][2], e)]; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, pa = H.a.value, pb = H.b.value, pn = H.n.value, nA = Math.round(pa * CO), rb = [Math.round(pb * CO), Math.round(pn * CO)], NA = nA * CO, NN = NE - NA, F = [nA * rb[0], nA * (CO - rb[0]), (CO - nA) * rb[1], (CO - nA) * (CO - rb[1])], nB = F[0] + F[2], PB = nB / NE, PC = nB ? F[0] / nB : 0, i, j, sel = st.sel, ind = rb[0] === rb[1];
      var q0 = on ? D.u(t, 1.5, 1.9) : 1, v1 = on ? t >= 4.6 ? 1 : 0 : st.go >= 0 ? st.s2 > 0 ? 1 : 0 : 1, vF = on ? t >= 7.9 : st.s2 >= 1, vB = on ? t >= 8 : st.go < 0, vC = on ? t >= 10.8 : st.go < 0;
      var NOM = ["A ∩ B", "A ∩ " + BB, AB + " ∩ B", AB + " ∩ " + BB], pr = [[pa, pb], [pa, 1 - pb], [1 - pa, pn], [1 - pa, 1 - pn]], bC = nB ? (Math.abs(PC * 100 - Math.round(PC * 100)) < 1e-9 ? "= " : "≈ ") + D.nz(PC, PC > 0.99 || PC < 0.05 ? 3 : 2) : "non définie";
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); } else if (st.go >= 0) D.head(ctx, W, st.s2 > 0 ? "Deuxième branche : B ou " + BB : "Première branche : A ou " + AB, st.s2 > 0 ? [f(pb) + " du côté de A, " + f(pn) + " du côté de " + AB] : [NA + " élèves vers A, " + NN + " vers " + AB]);
      else if (sel >= 0) D.head(ctx, W, [["P(" + NOM[sel] + ") = " + f(F[sel] / NE), sel < 2 ? D.BLUE : D.OTX]], ["on multiplie le long du chemin : " + f(pr[sel][0]) + " × " + f(pr[sel][1]) + ", soit " + F[sel] + " élèves", "le long du chemin : " + f(pr[sel][0]) + " × " + f(pr[sel][1])]);
      else if (ind && nB) D.head(ctx, W, [["A et B sont indépendants", D.GREEN]], ["P_{A}(B) = P(B) = " + f(PB) + " et P_{B}(A) = P(A) = " + f(pa), "P_{A}(B) = P(B) = " + f(PB)]);
      else if (!nB) D.head(ctx, W, "Aucun élève dans B", ["P(B) = 0 : P_{B}(A) n'est pas définie"]); else D.head(ctx, W, [["P_{B}(A) " + bC, D.RED]], ["parmi " + nB + " sportifs, " + F[0] + (F[0] > 1 ? " sont internes" : " est interne") + " : " + F[0] + "/" + nB]);
      /* ---- repères de l'arbre ---- */
      var y0 = 90, h1 = 262, dx = (W - 20) / 4, xr = W / 2, xN = [10 + dx, W - 10 - dx], xf = [0, 1, 2, 3].map(function(z){ return 10 + dx * (z + 0.5); }), ye = y0 + 78, yp = y0 + 116, yn = y0 + 129, ys2 = y0 + 179, yf = y0 + 222, yv = y0 + 246; D.card(ctx, 10, y0, W - 20, h1);
      var y2 = y0 + h1 + 8, hb = VH - 10 - y2; D.card(ctx, 10, y2, W - 20, hb); var sq = mob ? 180 : 196, xs = 36, ys = y2 + 29, a = sq / CO, yb = ys + sq; G.s = [xs, ys, sq];
      var RO = bloc(NE, xr, y0 + 28, Math.min(W - 48, 330), 46, 7), NO = [bloc(NA, xN[0], yn, 2 * dx - 16, 48, 6.4), bloc(NN, xN[1], yn, 2 * dx - 16, 48, 6.4)], cA = D.nt(ctx, D.BLUE), cN = D.nt(ctx, D.ORANGE), gr = dk ? "#8fa6c8" : "#7186a3", CC = [cA, cN];
      /* branches */
      function fort(g){ return sel < 0 || sel === g; } function br(p, q, pz, col, u, vif, al2){ ctx.save(); ctx.globalAlpha = al2; D.line(ctx, [p, q], dk ? "#3b5075" : "#cfd8e4", 2, u < 1 ? [4, 5] : null); if (u > 0) D.line(ctx, [p, [D.lerp(p[0], q[0], u), D.lerp(p[1], q[1], u)]], vif ? col : "#8fa0b6", 1.6 + 6 * pz); ctx.restore(); }
      var u1 = on ? D.u(t, 1.5, 2.6) : 1, u2 = on ? D.u(t, 4.6, 5.6) : 1; [0, 1].forEach(function(s){ br([xr, ye], [xN[s], yp - 11], s ? 1 - pa : pa, s ? D.ORANGE : D.BLUE, u1, 1, sel < 0 || (sel >> 1) === s ? 1 : 0.25); [0, 1].forEach(function(b){ var g = s * 2 + b; br([xN[s], ys2], [xf[g], yf - 12], pr[g][1], s ? D.ORANGE : D.BLUE, u2, !b, fort(g) ? 1 : 0.25); }); });
      /* le carré : fond des quatre rectangles, puis le cadre */
      D.raw(ctx, function(){ D.rr(ctx, xs - 0.5, ys - 0.5, sq + 1, sq + 1, 2); ctx.fillStyle = dk ? "#1b2a43" : "#f4f6f9"; ctx.fill(); if (st.s2 > 0) for (i = 0; i < 4; i++){ var s = i >> 1, b = i % 2, x = xs + (s ? nA * a : 0), w = (s ? CO - nA : nA) * a, hh = (b ? CO - rb[s] : rb[s]) * a; ctx.save(); ctx.globalAlpha = st.s2 * (fort(i) ? 1 : 0.4); ctx.fillStyle = D.rgba(CC[s], (b ? 0.07 : 0.07 + 0.2 * st.fB)); ctx.fillRect(x, b ? ys : yb - hh, w, hh); ctx.restore(); } });
      /* la foule : au départ, aux deux nœuds (trace claire), en route, puis dans le carré */
      var g0 = [], g1 = [[], []], mv = [[], []], gris = [], P4 = [[], [], [], []], rA = [0, 0]; for (i = 0; i < NE; i++){ var col = i % CO, row = Math.floor(i / CO), s = col < nA ? 0 : 1, b = row < rb[s] ? 0 : 1, g = s * 2 + b, r0 = RO(rg[i]), r1 = NO[s](rA[s]++), cel = [xs + (col + 0.5) * a, yb - (row + 0.5) * a, a], w1 = D.ease(D.u(st.s1 * 1.6 - 0.6 * al[i], 0, 1)), w2 = D.ease(D.u(st.s2 * 1.6 - 0.6 * al[NE - 1 - i], 0, 1)), p; g0.push(r0);
        if (w1 >= 1){ g1[s].push(r1); } if (w1 <= 0) gris.push(r0); else if (w1 < 1){ p = route([r0, [xr + (al[i] - 0.5) * 8, ye, r1[2]], [xN[s] + (al[i] - 0.5) * 14, yp - 10, r1[2]], r1], w1); (w1 < 0.4 ? gris : mv[s]).push(p); } else if (w2 <= 0) mv[s].push(r1);
        else if (w2 < 1) mv[s].push(route([r1, [xN[s] + (al[i] - 0.5) * 8, ys2, r1[2]], [xf[g] + (al[i] - 0.5) * 12, yf, r1[2]], [D.clamp(xf[g], xs + 12, xs + sq - 12) + (al[i] - 0.5) * 18, ys - 5, a], cel], w2)); else { P4[g].push(cel); } }
      if (st.s2 < 1){ var pl = []; for (i = 0; i < NE; i++) pl.push([xs + (i % CO + 0.5) * a, yb - (Math.floor(i / CO) + 0.5) * a, a]); gens(ctx, pl, gr, 0.2 * (1 - st.s2)); }
      gens(ctx, g0, gr, 0.28); gens(ctx, g1[0], cA, st.s2 > 0 ? 0.42 : 0.2); gens(ctx, g1[1], cN, st.s2 > 0 ? 0.42 : 0.2); for (i = 0; i < 4; i++) gens(ctx, P4[i], CC[i >> 1], (i % 2 ? 1 - 0.68 * st.fB : 1) * (fort(i) ? 1 : 0.3));
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#7f97bd" : "#5f6b7a"; ctx.lineWidth = 1.6; ctx.strokeRect(xs, ys, sq, sq); }); if (st.s2 >= 1){ D.line(ctx, [[xs + nA * a, ys], [xs + nA * a, yb]], D.INK, 2.4); [0, 1].forEach(function(s){ var x = xs + (s ? nA * a : 0), y = yb - rb[s] * a; D.line(ctx, [[x, y], [x + (s ? CO - nA : nA) * a, y]], s ? D.OTX : D.BLUE, 2.6); }); }
      gens(ctx, gris, gr, 1); gens(ctx, mv[0], cA, 1); gens(ctx, mv[1], cN, 1);
      /* textes de l'arbre */
      D.fit(ctx, ["400 élèves"], 22, y0 + 16, 120, {s: 15, w: 800, a: "left"}); D.fit(ctx, ["A : interne ; B : sportif"], W - 22, y0 + 16, W - 150, {s: 14, w: 700, a: "right", c: D.MUT});
      function et(txt, p, q, m, cote, col, al3){ if (al3 <= 0) return; var x = D.lerp(p[0], q[0], m), y = D.lerp(p[1], q[1], m), s = mob ? 16 : 19; ctx.save(); ctx.globalAlpha = al3; D.T(ctx, txt, x + cote * (D.tw(ctx, txt, s, 800) / 2 + 9), y - 5, {s: s, w: 800, c: col, halo: true}); ctx.restore(); }
      et(f(pa), [xr, ye], [xN[0], yp - 11], 0.62, -1, D.BLUE, q0 * (sel < 0 || sel < 2 ? 1 : 0.25)); et(f(1 - pa), [xr, ye], [xN[1], yp - 11], 0.62, 1, D.OTX, q0 * (sel < 0 || sel > 1 ? 1 : 0.25));
      [0, 1].forEach(function(s){ D.tag(ctx, D.pick(ctx, on && t < 1.5 ? [s ? AB + " : non internes" : "A : internes"] : [(s ? AB : "A") + " : " + (s ? NN : NA) + (s ? " non internes" : " internes"), (s ? AB : "A") + " : " + (s ? NN : NA)], 13.5, 800, 2 * dx - 22), xN[s], yp, {s: 13.5, bg: s ? dk ? "#7d4c0c" : "#a85a00" : "#1a5fa8"}); });
      for (i = 0; i < 4; i++){ s = i >> 1; j = i % 2; var ok = fort(i) ? 1 : 0.35, cl = j ? D.MUT : s ? D.OTX : D.BLUE; et(f(pr[i][1]), [xN[s], ys2], [xf[i], yf - 12], 0.55, j ? 1 : -1, cl, v1 * ok); ctx.save(); ctx.globalAlpha = ok; D.tag(ctx, NOM[i], xf[i], yf, {s: 14, c: cl}); D.T(ctx, vF ? f(F[i] / NE) : "?", xf[i], yv, {s: vF ? 18 : 16, w: 800, c: vF ? j ? D.INK : cl : D.MUT}); ctx.restore(); G.f = G.f || []; G.f[i] = [xf[i] - dx / 2 + 2, yf - 14, xf[i] + dx / 2 - 2, y0 + h1]; }
      /* ---- autour du carré ---- */
      var xa = xs + nA * a; if (st.s2 > 0) D.T(ctx, "A", D.clamp(xs + nA * a / 2, xs + 6, xs + sq - 34), ys - 13, {s: 15, w: 800, c: D.BLUE}); if (st.s2 > 0) D.T(ctx, AB, D.clamp(xa + (sq - nA * a) / 2, xs + 34, xs + sq - 6), ys - 13, {s: 15, w: 800, c: D.OTX});
      /* lire dans un sens, puis dans l'autre */
      if (on && t >= 14.6 && t < 18.5){ ctx.save(); ctx.globalAlpha = 0.55 + 0.45 * Math.cos((t - 14.6) * 6.4); ctx.strokeStyle = D.INK; ctx.lineWidth = 4; ctx.lineJoin = "round"; if (t < 16.5) ctx.strokeRect(xs, ys, nA * a, sq); else { ctx.beginPath(); ctx.moveTo(xs, yb); ctx.lineTo(xs, yb - rb[0] * a); ctx.lineTo(xa, yb - rb[0] * a); ctx.lineTo(xa, yb - rb[1] * a); ctx.lineTo(xs + sq, yb - rb[1] * a); ctx.lineTo(xs + sq, yb); ctx.closePath(); ctx.stroke(); } ctx.restore(); }
      G.h = null; if (!on && st.go < 0){ G.h = {a: [xa, yb], b: [xs, yb - rb[0] * a], n: [xs + sq, yb - rb[1] * a]}; [["a", D.INK], ["b", D.BLUE], ["n", D.OTX]].forEach(function(z){ var q = G.h[z[0]]; D.dot(ctx, q[0], q[1], z[1], 7); if (!st.drag) D.appel(ctx, q[0], q[1], 8, z[1], st.T); }); }
      /* ---- les calculs, à droite du carré ---- */
      var x0 = xs + sq + (mob ? 15 : 24), wd = W - 22 - x0, s0 = mob ? 15 : 18, y = ys - 2, s3 = f(F[0] / NE) + " + " + f(F[2] / NE);
      if (mob){ D.T(ctx, "P(B) =", x0, y, {s: s0, w: 800, a: "left"}); if (vB){ if (D.tw(ctx, s3, 13.5, 800) <= wd) D.T(ctx, s3, x0, y + 21, {s: 13.5, w: 800, a: "left", c: D.MUT}); else D.T(ctx, nB + "/" + NE, x0, y + 21, {s: 13.5, w: 800, a: "left", c: D.MUT}); D.T(ctx, "= " + f(PB), x0, y + 43, {s: 17, w: 800, a: "left", c: D.RED}); } else D.T(ctx, "?", x0, y + 28, {s: 20, w: 800, a: "left", c: D.MUT});
        D.T(ctx, "P_{B}(A) =", x0, y + 82, {s: s0, w: 800, a: "left"}); if (vC && nB){ D.eq(ctx, [{f: [String(F[0]), String(nB)]}], x0, y + 113, {s: 15, c: D.MUT, a: "left"}); D.T(ctx, bC, x0, y + 145, {s: 17, w: 800, a: "left", c: D.RED}); } else D.fit(ctx, [vC ? "non définie" : "?"], x0, y + 108, wd, {s: vC ? 14 : 20, w: 800, a: "left", c: D.MUT});
        if (vC) D.fit(ctx, [ind ? "indépendants" : "dépendants"], x0, y + 176, wd, {s: 13.5, w: 800, a: "left", c: ind ? D.GREEN : D.OTX}); }
      else { D.T(ctx, "P(B) = " + (vB ? s3 : "?"), x0, y, {s: s0, w: 800, a: "left"}); if (vB) D.T(ctx, "= " + f(PB), x0 + D.tw(ctx, "P(B) ", s0, 800), y + 26, {s: 20, w: 800, a: "left", c: D.RED});
        D.eq(ctx, vC && nB ? ["P_{B}(A) = ", {f: [String(F[0]), String(nB)]}, [" " + bC, D.RED]] : ["P_{B}(A) = " + (vC ? "non définie" : "?")], x0, y + 76, {s: s0, a: "left", mx: wd});
        /* les sportifs, seuls, alignés : part des internes */
        if (vC && nB){ var bw = wd, bh = 24, by = y + 112; D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0, by, bw, bh, 5); ctx.clip(); ctx.fillStyle = cA; ctx.fillRect(x0, by, bw * PC, bh); ctx.fillStyle = cN; ctx.fillRect(x0 + bw * PC, by, bw * (1 - PC), bh); ctx.restore(); var ci = dk ? "#14161c" : "#ffffff"; if (bw * PC > 40) D.T(ctx, String(F[0]), x0 + bw * PC / 2, by + bh / 2 + 0.5, {s: 14.5, w: 800, c: ci}); if (bw * (1 - PC) > 40) D.T(ctx, String(F[2]), x0 + bw * (1 + PC) / 2, by + bh / 2 + 0.5, {s: 14.5, w: 800, c: dk ? "#14161c" : "#2b1700"}); }); D.fit(ctx, ["les " + nB + " élèves de B, internes en bleu", "les " + nB + " élèves de B"], x0, by + bh + 15, wd, {s: 13.5, w: 700, a: "left", c: D.MUT}); }
        if (vC && nB) D.fit(ctx, ind ? ["P_{A}(B) = P(B) : indépendants", "indépendants"] : ["P_{A}(B) = " + f(pb) + " ≠ P(B) : dépendants", "dépendants"], x0, y + 186, wd, {s: 15, w: 800, a: "left", c: ind ? D.GREEN : D.OTX}); }
      V.end();
      ro.set(0, vF && vB ? f(F[0] / NE) : "?"); ro.set(1, vB ? f(PB) : "?"); ro.set(2, vC ? nB ? bC.replace("= ", "") : "non définie" : "?"); ro.set(3, on && t < 4.6 ? "?" : f(pb));
      var ex = " Lycée d'exemple : A « l'élève est interne », B « l'élève est inscrit à l'association sportive ».";
      if (!vC) nt("Chaque silhouette est un élève. À chaque nœud, la foule se partage selon la probabilité écrite sur la branche." + ex);
      else if (!nB) nt("Aucun élève n'est dans B : P(B) = 0, on ne peut pas chercher une probabilité « sachant B ».", "warn");
      else if (ind) nt("P<sub>A</sub>(B) = P<sub>Ā</sub>(B) = " + f(pb) + " : les deux colonnes ont la même hauteur colorée, A et B sont <b>indépendants</b>. Vérifie : P(A) × P(B) = " + f(pa * PB) + " = P(A ∩ B).", "ok");
      else nt("A et B sont <b>dépendants</b> : P(A) × P(B)" + D.sg(pa * PB, 4) + f(pa * PB) + " alors que P(A ∩ B) = " + f(F[0] / NE) + ". Dans le carré, largeur = P(A), hauteur colorée = probabilité de B dans la colonne, aire = produit." + ex);
    }
    depart(); drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.go >= 0){ st.go += dt; st.wake = 5; st.s1 = D.u(st.go, 0.1, 2.7); st.s2 = D.u(st.go, 3, 6); st.fB = D.u(st.go, 6, 6.4); if (st.go > 6.4){ st.go = -1; st.s1 = st.s2 = st.fB = 1; } } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m6-c09-arbre> */

/* <v8 m6-c09-test-medical> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : 2 000 tubes d'analyse dans un portoir, un lecteur passe au-dessus, les tests positifs se lèvent ; dessous, les positifs rangés : malades en rouge, sains en bleu */
var Q = D.Q, H = 620, N = 2000, NA = 50, NB = 40, PAS = 0.05, RO = "#d23a2e", BL = "#2f6fc4", ROT = "#c02d22", BLT = "#1f5fbf";
SFA.sim({
  id:"m6-c09-test-medical", ch:"c09", tag:"Bayes · Niche utile",
  titre:"Test positif : suis-je vraiment malade ?",
  resume:"Une maladie rare, un test fiable à 95 % : parmi les positifs, la plupart sont en bonne santé.",
  but:"Chaque tube est une personne parmi 2 000 : bouchon rouge si elle est malade, bleu si elle est saine. Le lecteur lève les tubes dont le test est positif. Règle la prévalence (la part de malades) et la fiabilité du test, puis compare les rouges et les bleus parmi les positifs. Glisse la poignée du lecteur, ou glisse dans le vide pour tourner la maquette.",
  aRetenir:"Avec M « être malade » et T « test positif » : P<sub>T</sub>(M) = P(M ∩ T) / P(T). Quand la maladie est rare, les faux positifs (peu d'erreurs, mais sur énormément de personnes saines) sont plus nombreux que les vrais positifs : un test fiable à 95 % ne veut pas dire « 95 % de chances d'être malade ».",
  piege:"Ne confonds pas P<sub>M</sub>(T), la sensibilité du test, et P<sub>T</sub>(M), la probabilité d'être malade quand le test est positif : on retourne la condition. Les valeurs choisies ici sont des exemples, pas les données d'un vrai test.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24, T0 = 0, G = {}, mem = {}, drag = false, wake = 3, orb = Q.orbite(c), u = 0, file = false;
    var prev = k.slider("Prévalence (part de malades)", 0.1, 30, 0.1, 1, "%", regle), se = k.slider("Sensibilité : positif si malade", 50, 100, 1, 95, "%", regle), sp = k.slider("Spécificité : négatif si sain", 50, 100, 1, 95, "%", regle);
    k.button("Refaire passer le test", function(){ demo.stop(); u = 0; file = true; wake = 5; }, true);
    var demo = D.demo(k, function(){ prev.set(1); se.set(95); sp.set(95); orb.remet(); drive(0); }), ro = k.readouts(["Malade si test positif", "Vrais positifs / 10 000", "Faux positifs / 10 000", "Sain si test négatif"]), nt = D.note(k);
    function regle(){ demo.stop(); u = 1; file = false; wake = 3; }
    /* ordre tiré au sort une fois pour toutes : les malades sont au début de la liste, les faux positifs à la fin */
    var ORD = (function(){ var s = 20277, L = [], i, j, z; function r(){ s = (s * 16807) % 2147483647; return s / 2147483647; } for (i = 0; i < N; i++) L.push(i); for (i = N - 1; i > 0; i--){ j = Math.floor(r() * (i + 1)); z = L[i]; L[i] = L[j]; L[j] = z; } return L; })(), A0 = -(NA - 1) * PAS / 2, B0 = -(NB - 1) * PAS / 2;
    function pos(i){ var q = ORD[i]; return [A0 + (q % NA) * PAS, B0 + Math.floor(q / NA) * PAS]; }
    function drive(t){ u = D.u(t, 0.4, 6.4); }
    var TI = [[0, "Ton test est positif : es-tu malade ?", ""],
      [3.2, "On teste 2 000 personnes", ["20 seulement sont malades : les bouchons rouges", "20 malades : les bouchons rouges"]],
      [7, [["19 malades sur 20", RO], [" : positifs"]], ["le test est fiable à 95 %, un seul malade lui échappe", "fiable à 95 % : un seul lui échappe"]],
      [11.4, [["Mais "], ["99 personnes saines", BLT], [" aussi"]], ["5 % d'erreurs, sur 1 980 personnes saines", "5 % d'erreurs sur 1 980 sains"]],
      [16, [["Sans doute pas : "], ["16 %", RO], [" de risque"]], ["19 malades parmi les 118 tests positifs", "19 malades parmi 118 positifs"]]];
    var AG = 1.37;   /* course du lecteur, de part et d'autre du portoir */
    c.pointer(function(type, q){ var p = V.pt(q), h = G.P && Math.hypot(p.x - G.P[0], p.y - G.P[1]) < 30; wake = 4; if (orb.geste(type, p, h || p.y > 424)){ render(); return; }
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < 424 ? "grab" : "default"; return; } if (type === "down" && h){ demo.stop(); file = false; drag = true; }
      if (type === "drag" && drag){ u = D.clamp((G.Y.inv(p.x, p.y, 0.66)[0] + AG) / (2 * AG), 0, 1); render(); } if (type === "up") drag = false; });
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, dk = D.dk(ctx), pr = prev.value / 100, s1 = se.value / 100, s2 = sp.value / 100, i;
      var xM = N * pr, nM = Math.round(xM), xT = nM * s1, nT = Math.round(xT + 1e-9), xF = (N - nM) * (1 - s2), nF = Math.round(xF + 1e-9), net = Math.abs(xM - nM) + Math.abs(xT - nT) + Math.abs(xF - nF) < 1e-6, TP = pr * s1, FP = (1 - pr) * (1 - s2), FN = pr * (1 - s1), TN = (1 - pr) * s2, ppv = TP / (TP + FP), tout = u > 0.999, env = net ? "" : "environ ";
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (!tout) Q.head(ctx, W, "Le lecteur passe", ["les tests positifs se lèvent"]); else Q.head(ctx, W, [["Positif : "], [D.pc(ppv, 1), RO], [" de risque"]], [env + nT + " malades parmi " + (net ? "les " : "") + D.fx(nT + nF, 0) + " tests positifs", env + nT + " malades sur " + D.fx(nT + nF, 0) + " positifs"]);
      var SS = Math.min((W - 14) / 4.62, 101), Y = G.Y = Q.cadre(SS, W * 0.5, mob ? 258 : 276, dk, orb, [[-1.5, -1.17, -0.2], [1.5, -1.17, -0.2], [1.5, 1.17, -0.2], [-1.5, 1.17, -0.2], [-1.4, -1.1, 0.72], [1.4, -1.1, 0.72], [1.4, 1.1, 0.72]], W, 84, 416), I = Y.I, ZR = 0.15, ag = D.lerp(-AG, AG, u), HL = 0.32;
      Q.scene(ctx, function(){
        /* paillasse, portoir et tubes négatifs */
        Q.calque(mem, ctx, W, H, [nM, nT, nF].join(), function(x){ Y.socle(x, -1.5, 1.5, -1.17, 1.17, {sol:dk ? "#22344f" : "#f1f5f9", ep:0.13}); [-1.09, 1.09].forEach(function(b){ Y.boite(x, -1.46, b - 0.025, 0, 2.92, 0.05, 0.03, dk ? "#5b7396" : "#9fb0c6"); });
          Y.ombre(x, 0.02, 0.02, 1.0, 0); Y.poly(x, [[-1.27, -1.0, 0.001], [1.36, -1.0, 0.001], [1.36, 1.08, 0.001], [-1.27, 1.08, 0.001]], "#10233f", 0.13); Y.boite(x, -1.28, -1.03, 0, 2.56, 2.06, ZR, dk ? ["#33496c", "#1f3454", "#293f62"] : ["#dfe7f0", "#a9b9cd", "#c3cfde"]);
          var L = [], j; for (j = nT; j < N - nF; j++){ var q = pos(j); L.push([Y.prof(q[0], q[1]), q, j < nM]); } L.sort(function(a, b){ return a[0] - b[0]; }); L.forEach(function(z){ bouchon(x, Y, z[1][0], z[1][1], ZR, z[2] ? RO : BL, z[2] ? 1 : 0.72); }); });
        /* tubes positifs : ils se lèvent quand le lecteur est passé ; le lecteur coupe la scène en deux */
        var L = [], j, q; for (j = 0; j < nT; j++){ q = pos(j); L.push([Y.prof(q[0], q[1]), q, 1]); } for (j = N - nF; j < N; j++){ q = pos(j); L.push([Y.prof(q[0], q[1]), q, 0]); } L.sort(function(a, b){ return a[0] - b[0]; });
        var hR = 0, hB = 0, mR = null, mB = null; function tubes(devant){ L.forEach(function(z){ var a = z[1][0], b = z[1][1]; if ((a >= ag) !== devant) return; var w = D.ease(D.clamp((ag - a - 0.01) / 0.13, 0, 1)), zc = ZR + HL * w; if (w > 0.02) tube(ctx, Y, a, b, zc, z[2]); bouchon(ctx, Y, a, b, zc, z[2] ? RO : BL, w > 0.02 || z[2] ? 1 : 0.72, w > 0.02); if (w > 0.4){ var P = I(a, b, zc + 0.04); if (z[2]){ hR++; if (!mR || P[1] + 0.9 * P[0] < mR[2]) mR = [P[0], P[1], P[1] + 0.9 * P[0]]; } else { hB++; if (!mB || P[1] - 0.9 * P[0] < mB[2]) mB = [P[0], P[1], P[1] - 0.9 * P[0]]; } } }); }
        tubes(false); G.n = [hR, hB, mR, mB];
        /* le lecteur : deux montants, une poutre, un rideau de lumière */
        var ca = dk ? "#8fa5c4" : "#45597a", zT = 0.58, act = on ? t < 6.5 : file || drag; Y.boite(ctx, ag - 0.05, -1.15, 0.02, 0.10, 0.10, zT, ca); Y.poly(ctx, [[ag, -1.05, ZR], [ag, 1.05, ZR], [ag, 1.05, zT], [ag, -1.05, zT]], "#2fd0c0", act ? 0.20 : 0.07); if (act) Y.tige(ctx, [ag, -1.03, ZR + 0.005], [ag, 1.03, ZR + 0.005], 0.018, "#14b8a6"); Y.boite(ctx, ag - 0.07, -1.16, zT, 0.14, 2.32, 0.10, dk ? ["#c9d7ea", "#6f86a8", "#8fa5c4"] : ["#ffffff", "#b4c2d4", "#d3dde9"]); Y.boite(ctx, ag - 0.05, 1.05, 0.02, 0.10, 0.10, zT - 0.02, ca);
        tubes(true); hR = G.n[0] = hR; G.P = I(ag, 1.10, zT + 0.10);
      });
      if (!on && !drag) D.appel(ctx, G.P[0], G.P[1], 8, "#0f8f83", T0); D.dot(ctx, G.P[0], G.P[1], "#0f8f83", 6.5);
      /* étiquettes : une malade, une saine, toutes deux positives */
      var z = G.n, f0 = mob ? 14 : 15; if (z[2] && (on ? t > 7 : tout)) Q.tag(ctx, mob ? 62 : 88, Math.max(104, z[2][1] - 74), [["malade", ROT, f0], ["et positif", "#10305c", f0]], z[2][0], z[2][1], W); if (z[3] && (on ? t > 11.4 : tout)) Q.tag(ctx, W - (mob ? 66 : 92), Math.max(104, z[3][1] - 74), [["sain,", BLT, f0], ["mais positif", "#10305c", f0]], z[3][0], z[3][1], W); if (!SFA.studio) orb.conseil(ctx, 90, 412, T0);
      /* carte du bas : les tests positifs, rangés */
      var x0 = 12, y0 = 430, w0 = W - 24, hc = H - y0 - 12; Q.carte(ctx, x0, y0, w0, hc); var nR = z[0], nB = z[1], n = nR + nB, gx = x0 + 16, gy = y0 + 40, gw = w0 - 32, gh = 84, cel = 19, montre = on ? t >= 16 : tout;
      D.T(ctx, mob ? "tests positifs" : "les tests positifs, rangés", gx, y0 + 21, {s:15, w:800, c:D.INK, a:"left"}); var eg = D.sg(ppv * 100, 1), fq = [["P_{T}(M)" + (net ? " = " + nT + "/" + D.fx(nT + nF, 0) : "") + eg, D.INK], [D.pc(ppv, 1), ROT]], sf = mob ? 15 : 17; if (!montre) fq = [["P_{T}(M) = ?", D.MUT]]; else if (D.segW(ctx, fq, sf) > w0 - (mob ? 140 : 220)) fq[0][0] = "P_{T}(M)" + eg; D.seg(ctx, fq, x0 + w0 - 16, y0 + 21, sf, "right");
      if (n){ var nn = Math.max(n, tout || on ? nT + nF : n); while (Math.ceil(nn / Math.floor(gw / cel)) * cel > gh && cel > 2.4) cel -= 0.1; var nc = Math.floor(gw / cel), dx = gx + (gw - nc * cel) / 2; D.raw(ctx, function(){ for (i = 0; i < n; i++) D.disc(ctx, dx + (i % nc + 0.5) * cel, gy + (Math.floor(i / nc) + 0.5) * cel, cel * 0.41, i < nR ? RO : BL); }); } else D.T(ctx, "aucun pour l'instant", W / 2, gy + gh / 2, {s:15, w:700, c:D.MUT});
      var vR = on ? t >= 7 : tout, vB = on ? t >= 11.4 : tout, yl = y0 + hc - 20, lg = [["malades : " + (vR ? nT : "?"), RO, ROT], ["sains : " + (vB ? nF : "?"), BL, BLT]], xl = gx + 6; lg.forEach(function(l){ D.raw(ctx, function(){ D.disc(ctx, xl, yl, 6, l[1]); }); xl += 13 + D.T(ctx, l[0], xl + 12, yl + 0.5, {s:15, w:800, c:l[2], a:"left"}) + 20; }); var rt = ["malades non détectés : " + (nM - nT), "non détectés : " + (nM - nT), "ratés : " + (nM - nT)].filter(function(z){ return D.tw(ctx, z, 14, 700) < x0 + w0 - 16 - xl; })[0]; if (vR && nM > nT && rt) D.T(ctx, rt, x0 + w0 - 16, yl + 0.5, {s:14, w:700, c:D.MUT, a:"right"});
      V.end();
      ro.set(0, montre ? D.pc(ppv, 1) : "?"); ro.set(1, vR ? D.nz(TP * 1e4, 1) : "?"); ro.set(2, vB ? D.nz(FP * 1e4, 1) : "?"); ro.set(3, montre ? D.pc(TN / (TN + FN), 2) : "?");
      nt(montre ? "P<sub>T</sub>(M) = (" + D.nz(pr, 3) + " × " + D.nz(s1, 2) + ") / (" + D.nz(pr, 3) + " × " + D.nz(s1, 2) + " + " + D.nz(1 - pr, 3) + " × " + D.nz(1 - s2, 2) + ")" + D.sg(ppv, 3) + D.fx(ppv, 3) + (ppv < 0.5 ? " : plus de la moitié des positifs sont en bonne santé." : " : la plupart des positifs sont vraiment malades.") : "Le lecteur lève les tubes dont le test est positif : lesquels ont un bouchon rouge ?", montre && ppv < 0.5 ? "warn" : ""); }
    /* bouchon vu de dessus, avec sa tranche ; fort = tube levé */
    function bouchon(x, Y, a, b, z, col, al, fort){ var p = Y.I(a, b, z), r = 0.0205 * (fort ? 1.16 : 1), rx = r * Y.rx, ry = r * Y.ry, e = (fort ? 0.055 : 0.022) * Y.vz; x.fillStyle = al < 1 ? (Y.n ? "#2b5794" : "#6f9bd6") : D.shade(col, -0.25); x.beginPath(); x.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); x.lineTo(p[0] - rx, p[1] - e); x.ellipse(p[0], p[1] - e, rx, ry, 0, Math.PI, 0); x.fill(); x.fillStyle = al < 1 ? (Y.n ? "#4677b8" : "#9dbfe8") : D.shade(col, 0.14); x.beginPath(); x.ellipse(p[0], p[1] - e, rx, ry, 0, 0, 6.2832); x.fill(); }
    function tube(x, Y, a, b, z, mal){ var p = Y.I(a, b, 0.155), q = Y.I(a, b, z), rx = 0.016 * Y.rx; x.fillStyle = mal ? (Y.n ? "#b98a8a" : "#f0c9c4") : (Y.n ? "#8aa3c6" : "#d5e3f4"); x.fillRect(p[0] - rx, q[1], 2 * rx, p[1] - q[1]); x.fillStyle = "rgba(20,45,85,.22)"; x.fillRect(p[0] + rx * 0.3, q[1], rx * 0.7, p[1] - q[1]); }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (orb.pas(dt)) wake = 2; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else { if (file){ u = Math.min(1, u + dt / 3.2); wake = 3; if (u >= 1) file = false; } if ((wake -= dt) > 0 || drag) render(); } }).play(); drive(0);
  }
});
})();
/* </v8 m6-c09-test-medical> */

SFA.sim({
  id:"m6-c09-monty-hall", ch:"c09", tag:"Paradoxe",
  titre:"Monty Hall : faut-il changer de porte ?",
  resume:"Le plateau du jeu : trois portes, une voiture, deux chèvres. Joue, puis regarde les scores « garder / changer » se remplir.",
  but:"Derrière une porte : une voiture ; derrière les deux autres : des chèvres. Clique sur une porte, l'animateur en ouvre une avec une chèvre, puis tu gardes ou tu changes (clique sur la porte de ton choix). Lance ensuite les parties automatiques (une sur deux en gardant, une sur deux en changeant) ou simule 1 000 parties : les scores se remplissent en direct.",
  aRetenir:"Au départ, ta porte a 1 chance sur 3 d'être la bonne et les deux autres ensemble 2 chances sur 3. L'animateur sait où est la voiture et ouvre toujours une chèvre : ces 2/3 se concentrent sur la porte restante. Garder gagne dans 1/3 des cas, changer dans 2/3 des cas.",
  piege:"Ce n'est pas du 50/50 : les deux portes restantes ne sont pas équiprobables, parce que l'animateur n'ouvre pas une porte au hasard. L'information qu'il donne n'est pas symétrique.",
  build:function(k,S){
    var c=M6.canvas(k,.98,470), P=S.draw.palette;
    var st, rec={sw:[0,0],kp:[0,0]}, openA=[0,0,0], geo=null, clock=0, confetti=[], auto={on:false,t:0,strat:true}, simQ=0, flash={kp:0,sw:0};
    function lin(ctx,x0,y0,x1,y1,s){ var g=ctx.createLinearGradient(x0,y0,x1,y1); s.forEach(function(q){ g.addColorStop(q[0],q[1]); }); return g; }
    function rr(x,y,w,h,r){ S.draw.rrect(c,x,y,w,h,r); }
    function newGame(){ st={phase:0,car:Math.floor(Math.random()*3),pick:-1,open:-1,final:-1,tReveal:0,last:null}; openA=[0,0,0]; confetti=[]; }
    function choose(i){ if(st.phase!==0) return; st.pick=i; var opts=[0,1,2].filter(function(j){return j!==i&&j!==st.car;}); st.open=opts[Math.floor(Math.random()*opts.length)]; st.phase=1; }
    function decide(sw){ if(st.phase!==1) return; var other=[0,1,2].filter(function(j){return j!==st.pick&&j!==st.open;})[0]; st.final=sw?other:st.pick; st.phase=2; st.tReveal=0; var win=st.final===st.car; st.last={sw:sw,win:win};
      if(sw){ rec.sw[1]++; if(win) rec.sw[0]++; flash.sw=1; } else { rec.kp[1]++; if(win) rec.kp[0]++; flash.kp=1; } }
    function burst(i){ if(!geo) return; var g=geo[i]; for(var n=0;n<46;n++) confetti.push({x:g.x+g.w/2,y:g.y+g.h*0.35,vx:(Math.random()-0.5)*260,vy:-120-Math.random()*220,r:Math.random()*6.28,vr:(Math.random()-0.5)*12,c:["#f4c542","#c0321d","#2f7fd1","#24775a","#c43a7a","#ffffff"][n%6],life:1.8}); }
    newGame();
    var lp=k.loop(function(dt){
      clock+=dt; var sp=+speed.value;
      /* ouverture des vantaux : la porte de l'animateur, puis le choix final, puis la dernière */
      for(var i=0;i<3;i++){ var want=0; if(st.open===i) want=1; if(st.phase===2){ if(i===st.final&&st.tReveal>0.15) want=1; if(i!==st.final&&i!==st.open&&st.tReveal>0.75) want=1; }
        var d=want-openA[i]; if(Math.abs(d)>0.001){ var was=openA[i]; openA[i]+=Math.sign(d)*Math.min(Math.abs(d),dt*2.4*Math.max(1,sp*0.8)); if(was<0.45&&openA[i]>=0.45&&i===st.car) burst(i); } }
      if(st.phase===2) st.tReveal+=dt*Math.max(1,sp*0.8);
      confetti.forEach(function(p){ p.vy+=380*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.vx*=0.985; p.r+=p.vr*dt; p.life-=dt; }); confetti=confetti.filter(function(p){ return p.life>0; });
      flash.kp=Math.max(0,flash.kp-dt*1.5); flash.sw=Math.max(0,flash.sw-dt*1.5);
      /* parties automatiques */
      if(auto.on){ auto.t+=dt*sp;
        if(st.phase===0&&auto.t>0.55) choose(Math.floor(Math.random()*3));
        if(st.phase===1&&auto.t>1.7){ decide(auto.strat); }
        if(st.phase===2&&auto.t>3.5){ newGame(); auto.t=0; auto.strat=!auto.strat; } }
      /* 1 000 parties simulées : le score se remplit en direct */
      if(simQ>0){ var m=Math.min(simQ,Math.max(1,Math.round(dt*420))); for(var gg=0;gg<m;gg++){ var car=Math.floor(Math.random()*3), pick=Math.floor(Math.random()*3); rec.kp[1]++; if(pick===car) rec.kp[0]++; rec.sw[1]++; if(pick!==car) rec.sw[0]++; } simQ-=m; flash.kp=flash.sw=0.6; }
      k.redraw();
    });
    var speed;
    var bAuto=k.button("▶ Parties automatiques",function(){ auto.on=!auto.on; if(auto.on){ newGame(); auto.t=0; } bAuto.textContent=auto.on?"❚❚ Arrêter les parties":"▶ Parties automatiques"; },true);
    k.button("Garder ma porte",function(){ stopAuto(); decide(false); }); k.button("Changer de porte",function(){ stopAuto(); decide(true); });
    k.button("Nouvelle partie",function(){ stopAuto(); newGame(); });
    k.button("Simuler 1 000 parties",function(){ simQ+=1000; });
    k.button("Remettre les scores à zéro",function(){ rec={sw:[0,0],kp:[0,0]}; simQ=0; });
    speed=k.seg("Vitesse des parties automatiques",[[1,"×1"],[3,"×3"],[8,"×8"]],1);
    function stopAuto(){ if(auto.on){ auto.on=false; bAuto.textContent="▶ Parties automatiques"; } }
    var ro=k.readouts(["Parties « garder »","Victoires « garder »","Parties « changer »","Victoires « changer »"]);
    var nt=k.note("","ok");
    lp.play();
    /* ---- dessins ---- */
    function goat(ctx,cx,cy,s,t){ /* (cx, cy) = sol sous la chèvre ; s = largeur */
      ctx.save(); ctx.translate(cx,cy); var u=s/100, chew=Math.sin(t*6)*1.2*u; ctx.lineCap="round"; ctx.lineJoin="round";
      ctx.fillStyle="rgba(0,0,0,.25)"; ctx.beginPath(); ctx.ellipse(0,0,40*u,6*u,0,0,6.2832); ctx.fill();
      ctx.strokeStyle="#b9ab8f"; ctx.lineWidth=7*u; [[-26,-2],[-14,2],[14,-2],[24,2]].forEach(function(l,i){ ctx.strokeStyle=i%2?"#cfc3a8":"#b9ab8f"; ctx.beginPath(); ctx.moveTo(l[0]*u,-30*u); ctx.lineTo((l[0]+l[1])*u,-3*u); ctx.stroke(); });
      ctx.fillStyle="#4a3d2a"; [[-26,-2],[-14,2],[14,-2],[24,2]].forEach(function(l){ ctx.fillRect((l[0]+l[1]-4)*u,-5*u,8*u,5*u); });
      var g=ctx.createRadialGradient(-6*u,-50*u,4*u,0,-40*u,40*u); g.addColorStop(0,"#ffffff"); g.addColorStop(1,"#d9cfba");
      ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(0,-40*u,36*u,17*u,0,0,6.2832); ctx.fill();
      ctx.fillStyle="#efe7d6"; ctx.beginPath(); ctx.moveTo(-34*u,-46*u); ctx.lineTo(-44*u,-56*u+Math.sin(t*9)*3*u); ctx.lineTo(-36*u,-40*u); ctx.closePath(); ctx.fill();
      /* cou et tête */
      ctx.fillStyle="#f3ecdd"; ctx.beginPath(); ctx.moveTo(22*u,-50*u); ctx.lineTo(34*u,-72*u); ctx.lineTo(44*u,-66*u); ctx.lineTo(34*u,-38*u); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.translate(40*u,-74*u); ctx.rotate(0.35);
      ctx.fillStyle="#f6f0e3"; ctx.beginPath(); ctx.ellipse(6*u,0,15*u,9*u,0,0,6.2832); ctx.fill();
      ctx.fillStyle="#e3d6bd"; ctx.beginPath(); ctx.ellipse(17*u,2*u+chew*0.3,6*u,6*u,0,0,6.2832); ctx.fill();
      ctx.strokeStyle="#7a6a4e"; ctx.lineWidth=3.2*u; ctx.beginPath(); ctx.moveTo(-2*u,-7*u); ctx.quadraticCurveTo(-10*u,-22*u,-20*u,-14*u); ctx.stroke(); ctx.beginPath(); ctx.moveTo(3*u,-8*u); ctx.quadraticCurveTo(-3*u,-24*u,-13*u,-19*u); ctx.stroke();
      ctx.fillStyle="#e8dcc4"; ctx.beginPath(); ctx.ellipse(-6*u,-2*u,9*u,3.5*u,-0.5,0,6.2832); ctx.fill();
      ctx.fillStyle="#13233a"; ctx.beginPath(); ctx.arc(8*u,-3*u,1.9*u,0,6.2832); ctx.fill();
      ctx.fillStyle="#cfc3a8"; ctx.beginPath(); ctx.moveTo(12*u,7*u); ctx.lineTo(16*u,19*u+chew); ctx.lineTo(19*u,7*u); ctx.closePath(); ctx.fill();
      ctx.restore(); ctx.restore(); }
    function car(ctx,cx,cy,s,t){ /* (cx, cy) = sol ; s = longueur */
      ctx.save(); ctx.translate(cx,cy); var u=s/100;
      ctx.fillStyle="rgba(0,0,0,.3)"; ctx.beginPath(); ctx.ellipse(0,0,50*u,6*u,0,0,6.2832); ctx.fill();
      ctx.fillStyle=lin(ctx,0,-34*u,0,-6*u,[[0,"#e24a33"],[0.55,"#c0321d"],[1,"#7d1d10"]]);
      ctx.beginPath(); ctx.moveTo(-50*u,-10*u); ctx.lineTo(-50*u,-20*u); ctx.quadraticCurveTo(-46*u,-26*u,-30*u,-27*u); ctx.lineTo(-16*u,-40*u); ctx.quadraticCurveTo(0,-45*u,18*u,-40*u); ctx.lineTo(30*u,-28*u); ctx.quadraticCurveTo(48*u,-26*u,50*u,-18*u); ctx.lineTo(50*u,-10*u); ctx.closePath(); ctx.fill();
      ctx.fillStyle=lin(ctx,0,-40*u,0,-28*u,[[0,"#dbeafe"],[1,"#8fb3d9"]]);
      ctx.beginPath(); ctx.moveTo(-26*u,-28*u); ctx.lineTo(-14*u,-38*u); ctx.lineTo(-1*u,-39*u); ctx.lineTo(-1*u,-28*u); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(2*u,-28*u); ctx.lineTo(2*u,-39*u); ctx.lineTo(16*u,-38*u); ctx.lineTo(25*u,-28*u); ctx.closePath(); ctx.fill();
      ctx.fillStyle="rgba(255,255,255,.35)"; ctx.fillRect(-46*u,-24*u,92*u,2*u);
      ctx.fillStyle="#fff6b0"; ctx.beginPath(); ctx.ellipse(47*u,-19*u,3*u,2.4*u,0,0,6.2832); ctx.fill();
      ctx.fillStyle="#ff8a7a"; ctx.fillRect(-50*u,-21*u,3*u,4*u);
      [-30,30].forEach(function(f){ ctx.fillStyle="#13233a"; ctx.beginPath(); ctx.arc(f*u,-9*u,10*u,0,6.2832); ctx.fill(); ctx.fillStyle=lin(ctx,0,-15*u,0,-3*u,[[0,"#e3e7ed"],[1,"#8a95a3"]]); ctx.beginPath(); ctx.arc(f*u,-9*u,5.5*u,0,6.2832); ctx.fill();
        ctx.strokeStyle="#5f6b7a"; ctx.lineWidth=1.2*u; for(var a=0;a<5;a++){ var q=a*1.2566+t*0; ctx.beginPath(); ctx.moveTo(f*u,-9*u); ctx.lineTo(f*u+Math.cos(q)*5*u,-9*u+Math.sin(q)*5*u); ctx.stroke(); } });
      /* nœud de cadeau */
      ctx.fillStyle="#f4c542"; ctx.fillRect(-3*u,-43*u,6*u,33*u); ctx.beginPath(); ctx.ellipse(-8*u,-47*u,7*u,4*u,-0.4,0,6.2832); ctx.ellipse(8*u,-47*u,7*u,4*u,0.4,0,6.2832); ctx.fill();
      ctx.restore(); }
    function host(ctx,x,y,h,pointTo,t){ /* présentateur : (x, y) = pieds */
      var u=h/100; ctx.save(); ctx.translate(x,y); ctx.lineCap="round"; ctx.lineJoin="round";
      ctx.fillStyle="rgba(0,0,0,.3)"; ctx.beginPath(); ctx.ellipse(0,0,20*u,4*u,0,0,6.2832); ctx.fill();
      ctx.strokeStyle="#241a3d"; ctx.lineWidth=10*u; ctx.beginPath(); ctx.moveTo(-5*u,-44*u); ctx.lineTo(-7*u,-4*u); ctx.moveTo(5*u,-44*u); ctx.lineTo(7*u,-4*u); ctx.stroke();
      ctx.fillStyle="#13233a"; ctx.beginPath(); ctx.ellipse(-5*u,-3*u,8*u,4*u,0,0,6.2832); ctx.ellipse(10*u,-3*u,8*u,4*u,0,0,6.2832); ctx.fill();
      ctx.fillStyle=lin(ctx,-16*u,0,16*u,0,[[0,"#6236c4"],[1,"#40218a"]]); rr(-16*u,-86*u,32*u,46*u,10*u); ctx.fill();
      ctx.fillStyle="#ffffff"; ctx.beginPath(); ctx.moveTo(-6*u,-86*u); ctx.lineTo(6*u,-86*u); ctx.lineTo(0,-62*u); ctx.closePath(); ctx.fill();
      ctx.fillStyle="#c0321d"; ctx.beginPath(); ctx.moveTo(-6*u,-84*u); ctx.lineTo(0,-80*u); ctx.lineTo(-6*u,-76*u); ctx.closePath(); ctx.moveTo(6*u,-84*u); ctx.lineTo(0,-80*u); ctx.lineTo(6*u,-76*u); ctx.closePath(); ctx.fill();
      /* bras : un tient le micro, l'autre montre la porte */
      ctx.strokeStyle="#4b2a9e"; ctx.lineWidth=8*u; ctx.beginPath(); ctx.moveTo(-12*u,-80*u); ctx.lineTo(-16*u,-60*u); ctx.lineTo(-6*u,-66*u); ctx.stroke();
      ctx.fillStyle="#2c3a4e"; ctx.fillRect(-8*u,-78*u,4*u,13*u); ctx.fillStyle="#8a95a3"; ctx.beginPath(); ctx.arc(-6*u,-80*u,4*u,0,6.2832); ctx.fill();
      var ang=pointTo==null?1.2:Math.atan2(pointTo[1]-(y-80*u),pointTo[0]-x)+Math.PI/2, wave=pointTo==null?Math.sin(t*2)*0.15:0;
      ctx.save(); ctx.translate(12*u,-80*u); ctx.rotate(ang+wave); ctx.strokeStyle="#4b2a9e"; ctx.lineWidth=8*u; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-28*u); ctx.stroke(); ctx.fillStyle="#f0c9a0"; ctx.beginPath(); ctx.arc(0,-31*u,4.5*u,0,6.2832); ctx.fill(); ctx.restore();
      ctx.fillStyle="#f0c9a0"; ctx.fillRect(-4*u,-92*u,8*u,7*u); ctx.beginPath(); ctx.arc(0,-98*u,11*u,0,6.2832); ctx.fill();
      ctx.fillStyle="#2b1d14"; ctx.beginPath(); ctx.arc(0,-101*u,11.5*u,Math.PI*1.05,Math.PI*2.02); ctx.fill();
      ctx.fillStyle="#13233a"; ctx.beginPath(); ctx.arc(-4*u,-98*u,1.4*u,0,6.2832); ctx.arc(4*u,-98*u,1.4*u,0,6.2832); ctx.fill();
      ctx.strokeStyle="#9a4a3a"; ctx.lineWidth=1.6*u; ctx.beginPath(); ctx.arc(0,-94*u,4*u,0.2,Math.PI-0.2); ctx.stroke();
      ctx.restore(); }
    k.draw(function(){
      c.clear(); var ctx=c.ctx, W=c.W, H=c.H, small=W<470, fs=M6.fs(c,12), t=clock;
      /* studio */
      ctx.fillStyle=lin(ctx,0,0,0,H,[[0,"#1b1240"],[0.6,"#2c1f63"],[1,"#120c2b"]]); ctx.fillRect(0,0,W,H);
      /* projecteurs */
      ctx.save(); ctx.globalCompositeOperation="lighter";
      [[0.15,0.4],[0.5,-0.2],[0.85,-0.5]].forEach(function(q,i){ var x0=q[0]*W, sw=Math.sin(t*0.6+i*2)*0.25+q[1]*0.2, x1=x0+Math.sin(sw)*H; ctx.fillStyle=lin(ctx,0,0,0,H*0.8,[[0,"rgba(180,160,255,.22)"],[1,"rgba(180,160,255,0)"]]); ctx.beginPath(); ctx.moveTo(x0-6,0); ctx.lineTo(x0+6,0); ctx.lineTo(x1+70,H*0.8); ctx.lineTo(x1-70,H*0.8); ctx.closePath(); ctx.fill(); });
      ctx.restore();
      /* enseigne lumineuse */
      var sg=small?"3 PORTES":"LE JEU DES 3 PORTES", sw_=Math.min(W-30,small?170:300), sx=W/2-sw_/2, sy=8, sh=small?30:34;
      ctx.fillStyle="#3a1d0e"; rr(sx,sy,sw_,sh,9); ctx.fill(); ctx.strokeStyle="#f4c542"; ctx.lineWidth=2; ctx.stroke();
      var nb=Math.floor(sw_/14); for(var b=0;b<nb;b++){ var on=(Math.floor(t*6)+b)%3===0; ctx.fillStyle=on?"#fff3b0":"#a8842c"; ctx.beginPath(); ctx.arc(sx+7+b*(sw_-14)/(nb-1),sy+3.5,2,0,6.2832); ctx.arc(sx+7+b*(sw_-14)/(nb-1),sy+sh-3.5,2,0,6.2832); ctx.fill(); }
      S.draw.text(c,sg,W/2,sy+sh/2+1,{size:small?14:17,weight:800,color:"#f4c542"});
      /* portes */
      var boardH=small?118:112, floorY=H-boardH-34, hostW=small?0:Math.min(100,W*0.17);
      var doorTop=sy+sh+30, dh=floorY-doorTop, areaL=hostW+10, areaW=W-areaL-10, dw=Math.min(dh*0.62,(areaW-30)/3.25), gap=(areaW-3*dw)/4; geo=[];
      /* sol brillant */
      ctx.fillStyle=lin(ctx,0,floorY,0,H,[[0,"#3b2a78"],[1,"#150e30"]]); ctx.fillRect(0,floorY,W,H-floorY);
      ctx.strokeStyle="rgba(255,255,255,.08)"; ctx.lineWidth=1; ctx.beginPath(); for(var fx=-W;fx<2*W;fx+=40){ ctx.moveTo(W/2+(fx-W/2)*0.35,floorY); ctx.lineTo(fx,H); } ctx.stroke();
      var COL=[["#c0321d","#7d1d10"],["#1f4b9e","#12306b"],["#24775a","#134a37"]];
      for(var i=0;i<3;i++){ var x=areaL+gap+i*(dw+gap), y=doorTop, h=dh, o=openA[i]; geo.push({x:x,y:y,w:dw,h:h});
        /* cadre lumineux */
        ctx.fillStyle="#2a1a10"; rr(x-9,y-9,dw+18,h+9,8); ctx.fill();
        var nbb=Math.floor((2*h+dw)/16); for(var q=0;q<nbb;q++){ var d=q*16, bx, by; if(d<h){ bx=x-4.5; by=y+h-d; } else if(d<h+dw){ bx=x+(d-h); by=y-4.5; } else { bx=x+dw+4.5; by=y+(d-h-dw); } var lit=(Math.floor(t*7)+q)%4<2||(st.pick===i&&st.phase<2); ctx.fillStyle=lit?(st.pick===i?"#ffd36b":"#fff3b0"):"#8a6a24"; ctx.beginPath(); ctx.arc(bx,by,2.3,0,6.2832); ctx.fill(); }
        /* coulisse derrière la porte */
        ctx.fillStyle=lin(ctx,0,y,0,y+h,[[0,"#0e0a20"],[0.75,"#2a2152"],[1,"#3d3170"]]); ctx.fillRect(x,y,dw,h);
        if(o>0.01){ S.draw.glow(c,x+dw/2,y+h*0.55,dw*0.7,st.car===i?"#f4c542":"#b9a8ff",st.car===i?0.5:0.25);
          ctx.save(); ctx.beginPath(); ctx.rect(x,y,dw,h); ctx.clip();
          if(st.car===i){ ctx.fillStyle="rgba(244,197,66,.35)"; ctx.beginPath(); ctx.ellipse(x+dw/2,y+h-8,dw*0.46,7,0,0,6.2832); ctx.fill(); car(ctx,x+dw/2,y+h-8,dw*0.92,t); }
          else goat(ctx,x+dw/2-dw*0.08,y+h-6,dw*0.8,t);
          ctx.restore(); }
        /* vantail qui pivote vers nous (charnière à gauche) */
        var phi=o*1.45, pw=dw*Math.cos(phi), ex=dw*Math.sin(phi)*0.13;
        if(pw>0.5){ ctx.fillStyle=lin(ctx,x,0,x+pw,0,[[0,COL[i][0]],[1,COL[i][1]]]); ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+pw,y-ex); ctx.lineTo(x+pw,y+h+ex); ctx.lineTo(x,y+h); ctx.closePath(); ctx.fill();
          ctx.strokeStyle="rgba(255,255,255,.18)"; ctx.lineWidth=1.5; [[0.07,0.4],[0.53,0.4]].forEach(function(pn){ ctx.beginPath(); ctx.moveTo(x+pw*0.12,y+h*pn[0]-ex*0.12); ctx.lineTo(x+pw*0.88,y+h*pn[0]-ex*0.88); ctx.lineTo(x+pw*0.88,y+h*(pn[0]+pn[1])+ex*0.6); ctx.lineTo(x+pw*0.12,y+h*(pn[0]+pn[1])+ex*0.1); ctx.closePath(); ctx.stroke(); });
          if(pw>dw*0.35){ ctx.save(); ctx.translate(x+pw/2,y+h*0.27); ctx.scale(Math.max(0.2,pw/dw),1); S.draw.text(c,String(i+1),0,0,{size:Math.round(dw*0.36),color:"#ffffff",weight:800}); ctx.restore(); }
          ctx.fillStyle="#f4c542"; ctx.beginPath(); ctx.arc(x+pw*0.84,y+h*0.53,Math.max(2.5,dw*0.035),0,6.2832); ctx.fill(); }
        /* reflet au sol */
        ctx.fillStyle="rgba(255,255,255,.05)"; ctx.fillRect(x,floorY+4,dw,12);
        /* repère « ton choix » */
        if(st.pick===i&&st.phase<2||st.final===i&&st.phase===2){ var bob=Math.sin(t*5)*3; ctx.fillStyle=P.amber; ctx.beginPath(); ctx.moveTo(x+dw/2,y-12+bob); ctx.lineTo(x+dw/2-9,y-24+bob); ctx.lineTo(x+dw/2+9,y-24+bob); ctx.closePath(); ctx.fill(); }
        var tag=""; if(st.phase===2&&st.final===i) tag=st.last&&st.last.win?"gagné !":"choix final"; else if(st.pick===i&&st.phase>0) tag="ton choix"; else if(st.open===i&&st.phase===1) tag=small?"ouverte":"ouverte par l'animateur";
        if(tag) S.draw.label(c,tag,x+dw/2,floorY+16,{size:fs,color:st.phase===2&&st.final===i&&st.last&&st.last.win?P.green:P.amber,fill:"rgba(255,255,255,.92)"}); }
      /* présentateur */
      if(!small){ var target=st.open>=0&&geo[st.open]?[geo[st.open].x+geo[st.open].w/2,geo[st.open].y+geo[st.open].h*0.5]:null; host(ctx,hostW*0.55,floorY+6,Math.min(dh*0.78,150),target,t); }
      /* confettis */
      confetti.forEach(function(p){ ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.globalAlpha=Math.min(1,p.life); ctx.fillStyle=p.c; ctx.fillRect(-3,-1.5,6,3); ctx.restore(); });
      /* tableau des scores */
      var by=H-boardH-4, bx=8, bw=W-16;
      ctx.fillStyle="#0b0820"; rr(bx,by,bw,boardH,10); ctx.fill(); ctx.strokeStyle="#f4c542"; ctx.lineWidth=1.5; ctx.stroke();
      S.draw.text(c,"SCORE EN DIRECT",bx+12,by+13,{size:small?10:11,align:"left",color:"#f4c542",weight:800}); S.draw.text(c,"fréquence de victoire",bx+bw-12,by+13,{size:small?9.5:10.5,align:"right",color:"#9fb0c8",weight:700});
      var lx=bx+(small?70:86), rx=bx+bw-(small?66:92), bh=small?22:24;
      [["GARDER",rec.kp,"#9fb0c8",1/3,flash.kp],["CHANGER",rec.sw,"#3fbf8a",2/3,flash.sw]].forEach(function(r,j){ var yy=by+30+j*(bh+12), fr=r[1][1]?r[1][0]/r[1][1]:0;
        S.draw.text(c,r[0],lx-8,yy+bh/2,{size:small?10.5:12,align:"right",color:r[2],weight:800});
        ctx.fillStyle="#1d1840"; rr(lx,yy,rx-lx,bh,5); ctx.fill();
        if(fr>0){ ctx.fillStyle=lin(ctx,0,yy,0,yy+bh,[[0,r[2]],[1,S.draw.tint(r[2],0.65)]]); rr(lx,yy,Math.max(6,(rx-lx)*fr),bh,5); ctx.fill(); }
        if(r[4]>0){ ctx.fillStyle="rgba(255,255,255,"+(r[4]*0.35)+")"; rr(lx,yy,rx-lx,bh,5); ctx.fill(); }
        var mx=lx+(rx-lx)*r[3]; S.draw.line(c,mx,yy-4,mx,yy+bh+4,"#ff6b5a",2); S.draw.text(c,j?"2/3":"1/3",mx,yy-8+(j?bh+20:0)*0,{size:9,color:"#ff9a8c",weight:800});
        S.draw.text(c,r[1][1]?pct(S,fr,0):"—",rx+8,yy+bh/2-(small?0:5),{size:small?14:16,align:"left",color:"#ffffff",weight:800,mono:true});
        if(!small) S.draw.text(c,r[1][1]?r[1][0]+" / "+r[1][1]:"",rx+8,yy+bh/2+9,{size:9.5,align:"left",color:"#9fb0c8",weight:700}); });
      ro.set(0,String(rec.kp[1])); ro.set(1,rec.kp[1]?rec.kp[0]+" ("+pct(S,rec.kp[0]/rec.kp[1],0)+")":"—"); ro.set(2,String(rec.sw[1])); ro.set(3,rec.sw[1]?rec.sw[0]+" ("+pct(S,rec.sw[0]/rec.sw[1],0)+")":"—");
      if(simQ>0) nt.set("Simulation en cours : encore "+simQ+" parties…","ok");
      else if(st.phase===0) nt.set(auto.on?"Parties automatiques : le joueur choisit une porte au hasard…":"Étape 1 : clique sur la porte que tu choisis.","ok");
      else if(st.phase===1) nt.set("L'animateur a ouvert la porte "+(st.open+1)+" (chèvre). "+(auto.on?"Cette fois, le joueur va "+(auto.strat?"changer":"garder")+".":"Garder ou changer ? Clique sur ta porte pour la garder, sur l'autre porte fermée pour changer."),"ok");
      else nt.set((st.last&&st.last.sw?"Il a changé. ":"Il a gardé. ")+(st.final===st.car?"Gagné ! La voiture était derrière la porte "+(st.car+1)+".":"Perdu : la voiture était derrière la porte "+(st.car+1)+"."),"ok");
    });
    c.pointer(function(type,p){ if(!geo) return; var hit=-1; geo.forEach(function(g,i){ if(p.x>=g.x&&p.x<=g.x+g.w&&p.y>=g.y&&p.y<=g.y+g.h) hit=i; });
      if(type==="move"){ c.cv.style.cursor=hit>=0&&st.phase<2&&hit!==st.open?"pointer":"default"; return; }
      if(type==="down"&&hit>=0){ stopAuto(); if(st.phase===0) choose(hit); else if(st.phase===1&&hit!==st.open){ decide(hit!==st.pick); } k.redraw(); } });
  }
});
