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
  but:"Touche la pièce pour la lancer une fois, ou utilise les boutons pour aller plus loin. La courbe bleue donne la fréquence du succès après chaque lancer ; glisse son point pour revenir en arrière. En gris, l'entonnoir où restent environ 95 % des séries.",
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

SFA.sim({
  id:"m6-c09-test-medical", ch:"c09", tag:"Bayes · Niche utile",
  titre:"Test positif : suis-je vraiment malade ?",
  resume:"Prévalence, sensibilité, spécificité : la probabilité d'être malade après un test positif peut être faible.",
  but:"Chaque point est une personne parmi 1 000. Règle la prévalence de la maladie, la sensibilité et la spécificité du test, puis trie les personnes selon le résultat du test. Compare, parmi les positifs, les vrais malades (rouge) et les faux positifs (bleu).",
  aRetenir:"P(malade | test +) = P(M ∩ +) / P(+) = prév·sens / (prév·sens + (1 − prév)·(1 − spéc)). Quand la maladie est rare, les faux positifs (très nombreux sains × petit taux d'erreur) peuvent être plus nombreux que les vrais positifs : un test fiable à 95 % ne signifie pas « 95 % de chances d'être malade ».",
  piege:"La sensibilité P(+ | malade) n'est pas la valeur prédictive P(malade | +). C'est la confusion entre P(A | B) et P(B | A). Les valeurs choisies ici sont des exemples, pas des données d'un vrai test.",
  build:function(k,S){
    var c=M6.canvas(k,1,440), P=S.draw.palette;
    var prev=k.slider("Prévalence (part de malades)",0.1,30,0.1,1,"%",null), se=k.slider("Sensibilité P(+ | malade)",50,100,1,95,"%",null), sp=k.slider("Spécificité P(− | sain)",50,100,1,95,"%",null);
    var s=0, tgt=0, lp=k.loop(function(dt){ var d=tgt-s; s+=Math.sign(d)*Math.min(Math.abs(d),dt*1.3); if(Math.abs(tgt-s)<1e-4){ s=tgt; lp.pause(); } k.redraw(); });
    var tri=k.toggle("Trier selon le résultat du test",false,function(on){ tgt=on?1:0; lp.play(); });
    var ro=k.readouts(["P(malade | test +)","Vrais positifs / 10 000","Faux positifs / 10 000","P(sain | test −)"]);
    var nt=k.note("","ok");
    k.draw(function(){
      c.clear(); var ctx=c.ctx, pr=prev.value/100, s1=se.value/100, s2=sp.value/100, W=c.W, H=c.H, fs=M6.fs(c,12);
      var TP=pr*s1, FN=pr*(1-s1), FP=(1-pr)*(1-s2), TN=(1-pr)*s2, pos=TP+FP, neg=FN+TN;
      var N=1000, nTP=Math.round(TP*N), nFN=Math.round(FN*N), nFP=Math.round(FP*N), nTN=N-nTP-nFN-nFP;
      var cols=40, cell=Math.min(12,(W-24)/cols), r0=cell*0.4, ox=(W-cols*cell)/2, oy=34;
      var seq=[[nTP,P.red],[nFN,"#eaa59c"],[nFP,P.mat],[nTN,"#d5dbe5"]], idx=0, e=M6.ease(s);
      /* cases de destination quand on trie : boîte « positifs » à gauche, boîte « négatifs » à droite */
      var bw=(W-36)/2, colsB=Math.max(4,Math.floor((bw-10)/cell)), bx=[12,W/2+6];
      var posList=[], negList=[]; seq.forEach(function(sg,gi){ for(var i=0;i<sg[0];i++){ ((gi===0||gi===2)?posList:negList).push(gi); } });
      var counters={p:0,n:0}, order=0;
      seq.forEach(function(sg,gi){ for(var i=0;i<sg[0];i++){
        var r=Math.floor(idx/cols), q=idx%cols, x1=ox+q*cell+cell/2, y1=oy+r*cell+cell/2, x2, y2;
        if(gi===0||gi===2){ var m=counters.p++; x2=bx[0]+6+(m%colsB)*cell+cell/2; y2=oy+16+Math.floor(m/colsB)*cell+cell/2; } else { var m2=counters.n++; x2=bx[1]+6+(m2%colsB)*cell+cell/2; y2=oy+16+Math.floor(m2/colsB)*cell+cell/2; }
        var x=x1+(x2-x1)*e, y=y1+(y2-y1)*e; ctx.fillStyle=sg[1]; ctx.beginPath(); ctx.arc(x,y,r0,0,6.2832); ctx.fill(); idx++; } });
      var rows=Math.ceil(N/cols), gridBottom=oy+rows*cell;
      if(e>0.02){ ctx.save(); ctx.globalAlpha=e; [[0,"Test positif ("+(nTP+nFP)+")"],[1,"Test négatif ("+(nFN+nTN)+")"]].forEach(function(b){ var h=Math.ceil((b[0]?(nFN+nTN):(nTP+nFP))/colsB)*cell+22; ctx.strokeStyle="#cdd5e1"; ctx.lineWidth=1.5; S.draw.rrect(c,bx[b[0]],oy+8,bw,Math.min(h,gridBottom-oy),8); ctx.stroke(); S.draw.text(c,b[1],bx[b[0]]+bw/2,oy-1,{size:fs,color:P.ink,weight:800}); }); ctx.restore(); }
      else S.draw.text(c,"1 000 personnes : chaque point est quelqu'un",W/2,oy-12,{size:fs,color:P.grey,weight:700});
      /* légende + afficheur */
      var ly=gridBottom+16, dispW=Math.min(150,W*0.4);
      [[P.red,"Vrais positifs ("+nTP+")"],["#eaa59c","Faux négatifs ("+nFN+")"],[P.mat,"Faux positifs ("+nFP+")"],["#bcc5d3","Vrais négatifs ("+nTN+")"]].forEach(function(l,i){ var x=14, y=ly+i*20; ctx.fillStyle=l[0]; ctx.beginPath(); ctx.arc(x+6,y,6,0,6.2832); ctx.fill(); S.draw.text(c,l[1],x+18,y,{size:fs,align:"left"}); });
      S.draw.display(c,pct(S,TP/pos,1),W-dispW/2-12,ly+12,{w:dispW,h:56,caption:"P(MALADE | TEST +)",color:TP/pos<0.5?"#a5301f":"#1c5a43"});
      ro.set(0,pct(S,TP/pos,1)); ro.set(1,String(Math.round(TP*10000)));
      ro.set(2,String(Math.round(FP*10000))); ro.set(3,pct(S,TN/neg,2));
      nt.set("Parmi 10 000 personnes, "+Math.round(pos*10000)+" sont positives dont seulement "+Math.round(TP*10000)+" malades : "+pct(S,TP/pos,1)+" des positifs sont vraiment malades.", TP/pos<0.5?"warn":"ok");
    });
  }
});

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
