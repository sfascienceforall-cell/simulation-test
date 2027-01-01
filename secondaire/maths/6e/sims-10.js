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
/* Chapitre 10 : variables aléatoires, loi binomiale, loi normale, TCL */
var LF=[0]; function lf(n){ while(LF.length<=n) LF.push(LF[LF.length-1]+Math.log(LF.length)); return LF[n]; }
function pmf(n,k,p){ if(k<0||k>n) return 0; if(p<=0) return k===0?1:0; if(p>=1) return k===n?1:0; return Math.exp(lf(n)-lf(k)-lf(n-k)+k*Math.log(p)+(n-k)*Math.log(1-p)); }
function cdfB(n,k,p){ var s=0; for(var i=0;i<=Math.min(k,n);i++) s+=pmf(n,i,p); return Math.min(1,s); }
function poisson(l,k){ return Math.exp(-l+k*Math.log(l)-lf(k)); }
function erf(x){ var s=x<0?-1:1, a=Math.abs(x); if(a>6) return s;
  if(a<=3){ var t=a, sum=a, n=0; for(n=1;n<80;n++){ t*=-a*a/n; sum+=t/(2*n+1); } return s*2/Math.sqrt(Math.PI)*sum; }
  var e=Math.exp(-a*a)/(a*Math.sqrt(Math.PI)), ser=1-1/(2*a*a)+3/(4*a*a*a*a)-15/(8*Math.pow(a,6)); return s*(1-e*ser); }
function Phi(z){ return 0.5*(1+erf(z/Math.SQRT2)); }
function phi(z){ return Math.exp(-z*z/2)/Math.sqrt(2*Math.PI); }
SFA.Phi=Phi;
function pc(S,x,d){ return S.fmt(x*100,d===undefined?2:d)+" %"; }

/* <v8 m6-c10-binomiale> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : dix pièces relancées sans arrêt, chaque série tombe au-dessus de son nombre de piles ; l'équation donne la hauteur de chaque bâton, np donne la moyenne */
var M = D.M, H = 620;
function alea(s){ return function(){ s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function serie(n, p, g){ var r = alea(g), L = [], s = 0, i; for (i = 0; i < n; i++){ var o = r() < p ? 1 : 0; L.push(o); s += o; } return {L:L, k:s}; }
SFA.sim({
  id:"m6-c10-binomiale", ch:"c10", tag:"Classique",
  titre:"La loi binomiale B(n ; p) en bâtons",
  resume:"Fais varier n et p : les bâtons, l'espérance np et l'écart-type √(np(1−p)) suivent.",
  but:"En haut, n épreuves identiques et indépendantes sont refaites sans arrêt : chaque disque plein est un succès. Glisse le point rouge pour choisir k et lire P(X = k) ; glisse le point vert pour changer p. Tire 1 000 séries au sort et compare-les aux bâtons.",
  aRetenir:"X = nombre de succès en n épreuves de Bernoulli indépendantes de probabilité p : P(X = k) = C(n ; k)·p<sup>k</sup>·(1−p)<sup>n−k</sup>. L'espérance (valeur moyenne à long terme) vaut E(X) = np et l'écart-type σ = √(np(1−p)). Pour n grand et p petit, B(n ; p) ressemble à la loi de Poisson de paramètre λ = np.",
  piege:"L'espérance n'est pas la valeur « certaine » : avec n = 10 et p = 0,5, E(X) = 5 mais P(X = 5) n'est que 24,6 %. Et P(X ≥ k) = 1 − P(X ≤ k − 1), pas 1 − P(X ≤ k).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, drag = null, emp = {cle:"", n:[], tot:0, cible:0}, graine = 5;
    var n = k.slider("Nombre d'essais n", 1, 60, 1, 10, "", stop), p = k.slider("Probabilité de succès p", 0.01, 0.99, 0.01, 0.5, "", stop), kk = k.slider("Valeur k", 0, 60, 1, 5, "", stop);
    var po = k.toggle("Comparer avec la loi de Poisson (λ = np)", false, stop);
    k.button("Tirer 1 000 séries", function(){ stop(); emp.cible = Math.min(20000, emp.cible + 1000); }, true);
    var demo = D.demo(k, function(){ n.set(10); p.set(0.5); kk.set(5); po.set(false); drive(0); }), ro = k.readouts(["Espérance E(X) = np", "Écart-type", "Probabilité P(X = k)", "Cumul P(X ≤ k) ; P(X ≥ k)"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    /* séries de la démo, tirées une fois pour toutes */
    var DS = [], DC = []; (function(){ for (var j = 0; j < 1000; j++) DS.push(serie(10, 0.5, 216 * 7919 + j * 104729)); })();
    function drive(t){ var N = Math.round(D.lerp(10, 30, D.ease(D.u(t, 16.6, 18.6)))); if (+n.value !== N) n.set(N); var K = Math.round(N / 2); if (+kk.value !== K) kk.set(K); }
    var TI = [[0, "10 lancers : 5 piles à coup sûr ?", ""],
      [3.2, "On recommence 1 000 fois", ["à chaque fois, on compte les piles"]],
      [7.8, [["5 piles exactement : "], ["24,6 %", "RO"]], ["1 fois sur 4 environ, le reste du temps c'est un autre nombre", "environ 1 fois sur 4 seulement"]],
      [12.4, [["Mais "], ["5 piles en moyenne", "VE"]], ["l'espérance : nombre de lancers × probabilité", "l'espérance : *n* fois *p*"]],
      [16.4, [["On passe à "], ["30 lancers", "EN"]], ""],
      [19, [["15 piles exactement : "], ["14,4 %", "RO"]], ["la valeur la plus probable, mais encore plus rare", "la plus probable, mais plus rare"]],
      [23, [["Pas sûr : "], ["c'est une moyenne", "VE"]], ["*np* piles en moyenne, pas à chaque fois"]]];
    c.pointer(function(type, q){ var P = V.pt(q), A = G.A, b = null; if (!A) return; if (G.v && Math.hypot(P.x - G.v[0], P.y - G.v[1]) < 24) b = "p"; else if (P.y > A.T - 10 && P.y < A.B + 26 && P.x > A.L && P.x < A.R) b = "k";
      if (type === "move"){ c.cv.style.cursor = b ? "ew-resize" : "default"; return; } if (type === "down"){ drag = b; if (b) stop(); }
      if (drag && (type === "down" || type === "drag")){ var z = A.ix(P.x) - 1, N = +n.value; if (drag === "k") kk.set(D.clamp(Math.round(z), 0, N)); else if (type === "drag") p.set(D.clamp(Math.round(z / N * 100) / 100, 0.01, 0.99)); render(); } if (type === "up") drag = null; });
    /* coefficient binomial au tableau : deux nombres l'un sur l'autre entre parenthèses ; renvoie la largeur */
    function coef(ctx, a, b, x, y, s, on){ var z = s * 0.80, w = Math.max(M.w(ctx, a, z), M.w(ctx, b, z)), e = s * 0.24; if (on){ [0, 1].forEach(function(d){ var P = [], i, u; for (i = 0; i <= 12; i++){ u = i / 6 - 1; P.push([d ? x + e * 2 + w - e * 0.75 * u * u : x + e * 0.75 * u * u + 1, y + u * s * 0.98]); } M.line(ctx, P, "EN", Math.max(1.3, s * 0.052)); }); M.T(ctx, a, x + e + w / 2, y - s * 0.46, {s:z, a:"center"}); M.T(ctx, b, x + e + w / 2, y + s * 0.48, {s:z, a:"center", c:"RO"}); } return w + e * 2; }
    function formule(ctx, L, x, y, s, mx){ function w(s){ return L.reduce(function(a, q){ return a + (q.co ? coef(ctx, q.co[0], q.co[1], 0, 0, s, 0) + s * 0.16 : M.eqb(ctx, q.e, s).w); }, 0); } while (w(s) > mx && s > 13) s -= 0.5; x -= w(s) / 2; L.forEach(function(q){ if (q.co) x += coef(ctx, q.co[0], q.co[1], x, y, s, 1) + s * 0.16; else { M.eq(ctx, q.e, x, y, {s:s, a:"left"}); x += M.eqb(ctx, q.e, s).w; } }); }
    function pr(v){ return v >= 0.0995 || v === 0 ? D.fx(v, 3) : v >= 0.00095 ? D.fx(v, 4) : "0,000"; }
    function render(dt){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, N = +n.value, pp = +p.value, K = Math.min(+kk.value, N), mu = N * pp, sg = Math.sqrt(mu * (1 - pp)), i, L = [], mx = 0;
      for (i = 0; i <= N; i++){ L.push(pmf(N, i, pp)); mx = Math.max(mx, L[i]); } if (po.value) for (i = 0; i <= N; i++) mx = Math.max(mx, poisson(Math.max(mu, 1e-9), i)); var P = L[K], d3 = D.nz(pp, 2), q3 = D.nz(1 - pp, 2);
      M.page(ctx, W, H); if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["*P*(*X* = " + K + ") "], [P < 0.0005 ? "< 0,1 %" : D.sg(P * 100, 1).slice(1) + D.pc(P, 1), "RO"]], [K + " succès exactement sur " + N + " épreuves ; en moyenne " + D.nz(mu, 2), "en moyenne : " + D.nz(mu, 2) + " succès sur " + N]);
      /* la formule : d'abord un résultat précis, puis la moyenne */
      var ye = 122, se = mob ? 30 : 36, moy = on && (t >= 12.4 && t < 16.4 || t >= 23), sup = on && (t < 7.8 || t >= 16.4 && t < 19);
      if (moy) M.eq(ctx, [["*E*(*X*)", "VE"], " = *n* × *p* = " + N + " × " + d3 + " = ", [D.nz(mu, 2), "VE"]], W / 2, ye, {s:se, mx:W - 40});
      else if (sup) formule(ctx, [{e:["*P*(*X* = ", ["*k*", "RO"], ") = "]}, {co:["*n*", "*k*"]}, {e:["*p*^{*k*} (1 − *p*)^{*n* − *k*}"]}], W / 2, ye, se, W - 40);
      else formule(ctx, [{e:["*P*(*X* = ", ["" + K, "RO"], ") = "]}, {co:["" + N, "" + K]}, {e:["× " + d3 + "^{" + K + "} × " + q3 + "^{" + (N - K) + "}" + (P < 0.0005 ? " " : D.sg(P, 3)), [P < 0.0005 ? "< 0,001" : pr(P), "RO"]]}], W / 2, ye, se, W - 36);
      /* les épreuves : n disques, plein = succès */
      var per = on && t < 3.2 ? 1.06 : 1.3, ts = on ? t : T0, j = Math.floor(ts / per), ph = ts / per - j, cur; if (on && t < 3.2){ j = Math.min(2, j); cur = DS[j]; if (t > 3.18) ph = 1; } else if (on && t < 7.4){ var ct = Math.round(3 + 997 * Math.pow(D.u(t, 3.2, 7.2), 2)); cur = DS[Math.min(999, ct - 1)]; ph = 1; } else cur = serie(N, pp, 7 + j * 7907 + N * 31 + (on ? 0 : graine));
      var vif = on && t >= 3.2 && t < 7.4, fl = vif ? 1 : D.u(ph, 0, 0.34), rows = N > 30 ? 2 : 1, par = Math.ceil(N / rows), pas = Math.min(33, (W - 44) / par), rc = Math.min(13, pas * 0.42), yc = 190 - (rows - 1) * pas * 0.5, mot = on ? ["pile", "piles"] : ["succès", "succès"];
      for (i = 0; i < N; i++){ var xi = W / 2 + (i % par - ((rows > 1 && i >= par ? N - par : par) - 1) / 2) * pas, yi = yc + Math.floor(i / par) * pas, o = cur.L[i], f = D.clamp(fl * 1.5 - i / N * 0.5, 0, 1), sx = Math.max(0.08, Math.abs(Math.cos(f * Math.PI * 2))), fa = f < 0.5 ? 1 - o : o; if (vif) sx = 1, fa = o; ctx.save(); ctx.translate(xi, yi); ctx.scale(1, sx); M.cercle(ctx, 0, 0, rc, fa ? "BL" : "GR", 1.5, fa ? "BL" : true); if (rc > 8.5) D.raw(ctx, function(){ ctx.globalAlpha = sx > 0.5 ? 1 : 0; M.T(ctx, on ? (fa ? "P" : "F") : (fa ? "S" : "É"), 0, 0.5, {s:rc * 1.15, a:"center", st:"b", c:fa ? "FD" : "GR"}); }); ctx.restore(); }
      var y1 = yc + (rows - 1) * pas + rc + 15; M.T(ctx, vif ? D.fx(ct, 0) + " séries" : fl < 1 ? "nouvelle série…" : "cette fois : " + cur.k + " " + mot[cur.k > 1 ? 1 : 0] + " sur " + N, W / 2, y1, {s:mob ? 15.5 : 17, st:"i", c:fl < 1 || vif ? "GR" : "BL", a:"center"});
      /* le diagramme en bâtons */
      var top = mx * 1.16, sy = D.nice(top / 4), yt = []; for (i = sy; i < top; i += sy) yt.push([i, D.nz(i, 3)]); var st = N > 40 ? 5 : N > 20 ? (mob ? 5 : 2) : mob && N > 12 ? 2 : 1, xt = []; for (i = 0; i <= N; i++) if (i % st === 0) xt.push([i + 1, "" + i]);
      var A = G.A = M.axes(ctx, {L:58, R:W - 34, T:mob ? 262 : 258, B:H - 84, x0:0, x1:N + 2, y0:0, y1:top, xt:xt, yt:yt, s:mob ? 14 : 15}), cell = A.X(2) - A.X(1), X = function(v){ return A.X(v + 1); }; M.T(ctx, "probabilité", 16, A.T - 25, {s:16, st:"i"}); M.T(ctx, "nombre de " + mot[1], A.R + 12, A.B + 36, {s:16, st:"i", a:"right"});
      /* séries tirées au sort : barres pâles */
      var cle = N + "/" + pp, E = null, tot = 0; if (on){ if (t < 16.6){ var m = t < 3.2 ? (fl >= 1 || j ? j + (ph > 0.5 ? 1 : 0) : 0) : t < 7.4 ? ct : 1000; E = []; for (i = 0; i <= N; i++) E.push(0); for (i = 0; i < m; i++) E[DS[i].k]++; tot = m; } }
      else { if (emp.cle !== cle){ emp = {cle:cle, n:L.map(function(){ return 0; }), tot:0, cible:0}; } if (dt && emp.tot < emp.cible){ var aj = Math.min(emp.cible - emp.tot, Math.ceil(dt * 700)), g; for (i = 0; i < aj; i++){ g = serie(N, pp, Math.floor(Math.random() * 2e9)); emp.n[g.k]++; emp.tot++; } } if (emp.tot){ E = emp.n; tot = emp.tot; } }
      if (E) for (i = 0; i <= N; i++) if (E[i]) (function(i){ var y = A.Y(Math.min(top, E[i] / Math.max(1000, tot))), w = cell * 0.40; M.zone(ctx, function(x){ x.rect(X(i) - w, Math.min(y, A.B - 2.5), 2 * w, Math.max(2.5, A.B - y)); }, "BL", 0.24); })(i);
      var ab = on ? D.u(t, 7.4, 8) : 1, wb = D.clamp(cell * 0.24, 2, 7), et = on ? t >= 7.8 && t < 12.4 || t >= 19 && t < 23 : 1;
      if (ab > 0) for (i = 0; i <= N; i++){ var rk = i === K && et, yb = A.B - (A.B - A.Y(L[i])) * ab, co = rk ? "RO" : !on && i > K ? M.pale(ctx, "BL", 0.52) : "BL"; if (A.B - yb > 0.6) M.line(ctx, [[X(i), A.B], [X(i), yb]], co, rk ? wb * 1.3 : wb); if (cell > 9 && !rk) M.pt(ctx, X(i), yb, co, Math.min(4.6, cell * 0.26)); }
      if (po.value){ var lm = Math.max(mu, 1e-9); for (i = 0; i <= N; i++) M.cercle(ctx, X(i), A.Y(poisson(lm, i)), D.clamp(cell * 0.26, 2.6, 5.5), "OR", 2); }
      /* avant le calcul : bâtons fantômes, et la question posée au-dessus de 5 */
      if (on && t < 7.8){ ctx.save(); ctx.globalAlpha *= 1 - ab; for (i = 0; i <= N; i++) M.line(ctx, [[X(i), A.B], [X(i), A.Y(L[i])]], M.pale(ctx, "CL", 0.3), wb); M.T(ctx, "?", X(5), A.Y(L[5]) - 17, {s:27, st:"b", c:"RO", a:"center"}); if (t < 3.5){ var vu = {}; for (i = 0; i < (j === 2 && ph >= 0.66 ? 3 : j + (ph >= 0.66 ? 1 : 0)); i++){ var ki = DS[Math.min(2, i)].k; vu[ki] = (vu[ki] || 0) + 1; M.pt(ctx, X(ki), A.B - 8 - 13 * (vu[ki] - 1), "BL", 5.5); } } ctx.restore(); }
      /* la moyenne : trait vert */
      var av = on ? (t >= 12.4 ? D.u(t, 12.4, 12.9) : 0) * (t > 16.4 && t < 19 ? 0.35 : 1) : 1; if (av > 0){ ctx.save(); ctx.globalAlpha *= av; var xm = X(mu), yv = A.T - 2; M.line(ctx, [[xm, yv], [xm, A.B]], "VE", moy ? 3 : 2, [7, 5]); var dr = xm < W * 0.56, lb = mob ? "*np* = " + D.nz(mu, 2) : "moyenne *np* = " + D.nz(mu, 2); M.T(ctx, lb, xm + (dr ? 15 : -15), yv, {s:17, c:"VE", a:dr ? "left" : "right"}); if (!on){ M.poi(ctx, xm, yv, "VE", 7, T0); G.v = [xm, yv]; } ctx.restore(); } if (on) G.v = null;
      /* le bâton choisi */
      if (et && ab > 0.9){ var xk = X(K), yk = A.Y(P), dd = K + 1 < (N + 2) * 0.55 ? 1 : -1, haut = yk - 2 < A.T + 16; M.poi(ctx, xk, yk, "RO", on || yk > A.B - 8 ? 6 : 8, on || yk > A.B - 8 ? null : T0 + 0.5); if (!(on && moy)) M.T(ctx, P < 0.0005 ? "< 0,001" : pr(P), xk + dd * (cell * (N > 24 ? 2.2 : 1) * 0.5 + 14), Math.max(A.T + 20, yk - (yk > A.B - 12 ? 18 : 11)), {s:19, st:"b", c:"RO", a:dd > 0 ? "left" : "right"}); }
      /* la série du moment tombe sur son nombre de succès */
      if (!vif && ph > 0.42 && !(on && t < 3.2 && ph > 0.66)){ var w = D.ease(D.u(ph, 0.42, 0.66)), ya = y1 + 14, yf = A.B - 8; ctx.save(); ctx.globalAlpha *= 1 - D.u(ph, 0.9, 1); M.pt(ctx, D.lerp(W / 2, X(cur.k), Math.min(1, w * 1.6)), D.lerp(ya, yf, w * w), "BL", 5.5); ctx.restore(); }
      M.leg(ctx, W, H - 20, on ? (t < 7.4 ? [["barres pâles : séries tirées au sort", "BL"]] : t < 16.6 ? [["bâtons : calcul", "BL"], [mob ? "barres pâles : 1 000 séries" : "barres pâles : 1 000 séries tirées au sort", "GR"]] : [["bâtons : *P*(*X* = *k*)", "BL"], ["moyenne *np*", "VE"]]) : po.value ? [["bâtons : binomiale", "BL"], ["cercles : Poisson, λ = " + D.nz(mu, 2), "OR"]] : E ? [["bâtons : calcul", "BL"], ["barres pâles : " + D.fx(tot, 0) + " séries", "GR"]] : [["bleu vif : *P*(*X* ≤ " + K + ") " + (cdfB(N, K, pp) > 0.9995 ? "> 0,999" : cdfB(N, K, pp) < 0.0005 ? "< 0,001" : "≈ " + D.fx(cdfB(N, K, pp), 3)), "BL"], ["σ ≈ " + D.fx(sg, 2), "GR"]], mob ? 15 : 16); V.end();
      var cu = cdfB(N, K, pp), ge = 1 - (K > 0 ? cdfB(N, K - 1, pp) : 0), voit = !on || t >= 7.8 && t < 16.4 || t >= 19; ro.set(0, on && t < 12.4 ? "?" : D.nz(mu, 2)); ro.set(1, D.fx(sg, 3)); ro.set(2, voit ? D.pc(P, 2) : "?"); ro.set(3, voit ? D.pc(cu, 1) + " ; " + D.pc(ge, 1) : "?");
      var okp = pp <= 0.1 && N >= 20; nt(po.value ? (okp ? "p est petit et n grand : la loi de Poisson de paramètre np donne presque les mêmes valeurs." : "Ici p n'est pas assez petit, ou n est trop petit : la loi de Poisson s'écarte nettement de la binomiale.") : on ? "Chaque lancer est une épreuve de Bernoulli : deux issues, toujours la même probabilité, lancers indépendants." : "E(X) = np = " + N + " × " + d3 + " = " + D.nz(mu, 2) + " ; σ = √(np(1−p)) ≈ " + D.fx(sg, 2) + ". Avec ces réglages, X est entre " + Math.max(0, Math.ceil(mu - 2 * sg)) + " et " + Math.min(N, Math.floor(mu + 2 * sg)) + " avec une probabilité de " + D.pc(cdfB(N, Math.min(N, Math.floor(mu + 2 * sg)), pp) - (Math.ceil(mu - 2 * sg) > 0 ? cdfB(N, Math.ceil(mu - 2 * sg) - 1, pp) : 0), 1) + ".", po.value && !okp ? "warn" : ""); }
    k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c10-binomiale> */

/* <v8 m6-c10-normale> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : des bouteilles remplies par une machine passent devant le capteur ; l'écart à 500 mL tombe dans le graphe, 1 000 écarts font une cloche, et l'aire entre a et b donne la part de bouteilles acceptées */
var H = 620, BL = "#1f5fbf", OR = "#c9660a", VE = "#1f7a4d", LIQ = "#3f8be0", LIO = "#ee9a3c";
function alea(s){ return function(){ s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
var ZZ = (function(){ var r = alea(1019), L = []; while (L.length < 1000){ var u = Math.sqrt(-2 * Math.log(1 - r())), v = 6.283185307179586 * r(); L.push(u * Math.cos(v), u * Math.sin(v)); } return L; })();
SFA.sim({
  id:"m6-c10-normale", ch:"c10", tag:"Classique",
  titre:"La loi normale : cloche, μ, σ et aires",
  resume:"1 000 bouteilles, 1 000 petits écarts : une cloche apparaît, et l'aire sous la courbe est une probabilité.",
  but:"Une machine remplit des bouteilles de 500 mL ; X est l'écart en millilitres (valeurs d'exemple). Glisse le sommet de la cloche pour changer μ, le point orange pour changer σ, et les deux bornes bleues a et b : l'aire bleue est P(a ≤ X ≤ b), la part des bouteilles acceptées.",
  aRetenir:"Si X suit une loi normale de moyenne μ et d'écart-type σ, notée ici N(μ ; σ) (on écrit aussi N(μ ; σ²)), sa courbe est une cloche symétrique centrée en μ ; σ mesure l'étalement. P(μ − σ ≤ X ≤ μ + σ) ≈ 68,3 % ; à 2σ près ≈ 95,4 % ; à 3σ près ≈ 99,7 %. On centre et on réduit : Z = (X − μ)/σ suit N(0 ; 1), ce qui ramène tout calcul à la table ou à la calculatrice.",
  piege:"La hauteur de la courbe n'est pas une probabilité : c'est une densité. La probabilité d'une valeur précise est nulle ; seule l'aire sur un intervalle compte. Et si σ double, la cloche s'aplatit mais l'aire totale reste égale à 1.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = null, sb = 0, R = 6, TP = 0.33;
    var mu = k.slider("Moyenne μ", -5, 5, 0.5, 0, "mL", stop), sg = k.slider("Écart-type σ", 0.5, 4, 0.1, 1.5, "mL", stop), a = k.slider("Borne a", -12, 12, 0.1, -1.5, "mL", stop), b = k.slider("Borne b", -12, 12, 0.1, 1.5, "mL", stop);
    var seg = k.seg("Raccourci", [[1, "μ ± σ"], [2, "μ ± 2σ"], [3, "μ ± 3σ"]], 1, function(m){ demo.stop(); bornes(m); });
    var fix = k.toggle("Garder la même échelle verticale", false, stop), his = k.toggle("Montrer les 1 000 bouteilles", true, stop);
    var demo = D.demo(k, function(){ mu.set(0); sg.set(1.5); seg.set && seg.set(1); drive(0); }), ro = k.readouts(["P(a ≤ X ≤ b)", "z de a", "z de b", "Densité en μ"]), nt = D.note(k), v = {m:0, s:1.5, a:-1.5, b:1.5};
    function stop(){ demo.stop(); }
    function r1(z){ return Math.round(z * 10) / 10; }
    function bornes(m){ a.set(D.clamp(r1(+mu.value - m * sg.value), -12, 12)); b.set(D.clamp(r1(+mu.value + m * sg.value), -12, 12)); }
    function drive(t){ var w = D.lerp(1.5, 3, D.ease(D.u(t, 12.3, 13.9))), s = D.lerp(1.5, 2.5, D.ease(D.u(t, 18.6, 20.2))); v = {m:0, s:s, a:-w, b:w}; if (r1(s) !== +sg.value) sg.set(r1(s)); if (r1(w) !== +b.value){ a.set(-r1(w)); b.set(r1(w)); } }
    var TI = [[0, "Combien de bouteilles bien remplies ?", ""],
      [3.2, "On en mesure 1 000", ["l'écart à 500 mL tombe dans le graphe", "l'écart tombe dans le graphe"]],
      [8, [["À 1,5 mL près : "], ["68,3 %", BL]], ["l'aire sous la cloche, entre μ − σ et μ + σ", "l'aire entre μ − σ et μ + σ"]],
      [12.2, "On accepte 3 mL d'écart", ""],
      [14, [["À 3 mL près : "], ["95,4 %", BL]], ["l'aire entre μ − 2σ et μ + 2σ"]],
      [18.5, "Une machine moins précise", ""],
      [20.3, [["Plus que "], ["77 %", BL], [" bien remplies"]], ["σ = 2,5 mL au lieu de 1,5 : la cloche s'étale", "σ passe de 1,5 à 2,5 mL"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = null, bd = 30; if (!A) return; (G.h || []).forEach(function(z){ var d = Math.hypot(p.x - z[1], p.y - z[2]); if (d < bd){ bd = d; h = z[0]; } });
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; } if (type === "down"){ drag = h; if (h) demo.stop(); }
      if (type === "drag" && drag){ var x = A.ix(p.x), d; if (drag === "m"){ d = +mu.value; mu.set(D.clamp(Math.round(x * 2) / 2, -5, 5)); d = mu.value - d; a.set(D.clamp(r1(+a.value + d), -12, 12)); b.set(D.clamp(r1(+b.value + d), -12, 12)); } else if (drag === "s") sg.set(D.clamp(r1(x - mu.value), 0.5, 4)); else (drag === "a" ? a : b).set(D.clamp(r1(x), -12, 12)); render(0); }
      if (type === "up") drag = null; });
    function mL(x, d){ return (x > 0 ? "+" : "") + D.fx(x, d == null ? 1 : d); }
    /* bouteille de verre : (x, y) = milieu du fond ; niv = ordonnée du niveau dans le col */
    function bouteille(ctx, x, y, niv, col, dk){ var w = 25, n = 9.5, yc = y - 52, ye = y - 68, yh = y - 122; function forme(g){ var W0 = w - g, N0 = n - g; ctx.beginPath(); ctx.moveTo(x - W0 + 5, y - g); ctx.quadraticCurveTo(x - W0, y - g, x - W0, y - g - 6); ctx.lineTo(x - W0, yc); ctx.bezierCurveTo(x - W0, ye, x - N0, yc - 4, x - N0, ye - 8); ctx.lineTo(x - N0, yh); ctx.lineTo(x + N0, yh); ctx.lineTo(x + N0, ye - 8); ctx.bezierCurveTo(x + N0, yc - 4, x + W0, ye, x + W0, yc); ctx.lineTo(x + W0, y - g - 6); ctx.quadraticCurveTo(x + W0, y - g, x + W0 - 5, y - g); ctx.closePath(); }
      D.raw(ctx, function(){ ctx.save(); ctx.fillStyle = "rgba(15,30,55,.20)"; ctx.beginPath(); ctx.ellipse(x + 3, y + 1.5, w + 3, 4, 0, 0, 6.2832); ctx.fill(); forme(0); ctx.fillStyle = dk ? "#24385a" : "#f3f8fd"; ctx.fill(); ctx.save(); forme(2); ctx.clip(); ctx.fillStyle = D.lin(ctx, x - w, 0, x + w, 0, [[0, D.shade(col, -0.18)], [0.28, D.shade(col, 0.32)], [0.55, col], [1, D.shade(col, -0.28)]]); ctx.fillRect(x - w, niv, 2 * w, y - niv); ctx.fillStyle = D.shade(col, 0.5); ctx.fillRect(x - w, niv, 2 * w, 1.8); ctx.restore();
        ctx.fillStyle = "rgba(255,255,255,.55)"; D.rr(ctx, x - w + 5, yc + 6, 4, 34, 2); ctx.fill(); forme(0); ctx.strokeStyle = dk ? "#8fb0dc" : "#6f8dad"; ctx.lineWidth = 1.5; ctx.stroke(); D.rr(ctx, x - n - 2, yh - 3, 2 * n + 4, 6, 2.5); ctx.fillStyle = dk ? "#c9d7ea" : "#5d7390"; ctx.fill(); ctx.restore(); }); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, dk = D.dk(ctx), i; if (!on) v = {m:+mu.value, s:+sg.value, a:+a.value, b:+b.value};
      var m = v.m, s = v.s, A0 = Math.min(v.a, v.b), B0 = Math.max(v.a, v.b), f = function(x){ return phi((x - m) / s) / s; }, pk = f(m), pr = Phi((B0 - m) / s) - Phi((A0 - m) / s), pt = pr > 0.9995 ? "plus de 99,9 %" : pr < 0.0005 ? "moins de 0,1 %" : D.pc(pr, 1);
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, [["Entre " + D.nz(A0, 1) + " et " + D.nz(B0, 1) + " mL : "], [pt, BL]], ["l'aire sous la cloche, μ = " + D.nz(m, 1) + " mL et σ = " + D.nz(s, 1) + " mL", "μ = " + D.nz(m, 1) + " mL ; σ = " + D.nz(s, 1) + " mL"]);
      /* échelles : fenêtre large comme la cloche */
      var Rv = on ? 6 : Math.max(6, Math.ceil(Math.abs(m) + 2.8 * s), Math.ceil(Math.max(Math.abs(A0), Math.abs(B0)) + 0.5)), Tv = on ? 0.33 : fix.value ? 0.85 : Math.max(0.12, pk * 1.24), ka = dt ? Math.min(1, dt * 9) : 1; R += (Rv - R) * ka; TP += (Tv - TP) * ka;
      /* ---- la chaîne de remplissage ---- */
      var y0 = 92, hc = 176, yb = y0 + hc - 18, yr = yb - 98, ppm = Math.min(4.4, 22 / Math.max(5.4, 2.4 * s + Math.abs(m) * 0.6)), niv = function(x){ return yr - D.clamp(x * ppm, -21, 21); }, pas = mob ? 76 : 84; D.card(ctx, 10, y0, W - 20, hc); ctx.save(); D.rr(ctx, 10.5, y0 + 0.5, W - 21, hc - 1, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(90,140,215,.20)" : "rgba(63,139,224,.14)"; ctx.fillRect(10, niv(B0), W - 20, Math.max(2, niv(A0) - niv(B0))); ctx.fillStyle = D.lin(ctx, 0, yb, 0, yb + 18, dk ? [[0, "#54698a"], [0.2, "#33486a"], [1, "#22344f"]] : [[0, "#c6d0dc"], [0.2, "#9fadbf"], [1, "#7e8ea3"]]); ctx.fillRect(10, yb, W - 20, 18); for (i = -1; i < W / 26 + 1; i++) D.disc(ctx, 10 + i * 26 + ((-sb * pas) % 26 + 26) % 26, yb + 10, 5, dk ? "#1b2b45" : "#68788e"); });
      D.line(ctx, [[10, yr], [W - 10, yr]], VE, 1.6, [6, 4]);
      var j0 = Math.floor(sb), cx = W / 2; for (i = j0 - 4; i <= j0 + 5; i++){ var z = ZZ[((i % 1000) + 1000) % 1000], X = m + s * z, xb = cx - (sb - i) * pas; if (xb < -40 || xb > W + 40) continue; bouteille(ctx, xb, yb, niv(X), X >= A0 && X <= B0 ? LIQ : LIO, dk); } ctx.restore();
      /* capteur au milieu : il lit l'écart de la bouteille la plus proche */
      var jm = Math.round(sb), xm = m + s * ZZ[((jm % 1000) + 1000) % 1000], dx = cx - (sb - jm) * pas, lit = Math.abs(sb - jm) < 0.33, oku = xm >= A0 && xm <= B0, vite = on && t >= 3.4 && t < 7.2;
      D.raw(ctx, function(){ D.rr(ctx, cx - 46, y0 + 7, 92, 25, 6); ctx.fillStyle = "#16263f"; ctx.fill(); D.T(ctx, vite ? D.fx(Math.round(nbr(t)), 0) + " mesures" : lit ? mL(xm) + " mL" : "…", cx, y0 + 20, {s:vite ? 13 : 15, w:800, c:vite ? "#dfe9f7" : oku ? "#8cc4ff" : "#ffb46a"}); }); D.T(ctx, mob ? "visé : 500 mL" : "niveau visé : 500 mL", 22, y0 + 20, {s:13.5, w:800, c:VE, a:"left"}); D.T(ctx, mob ? "niveau grossi" : "niveau grossi dans le col", W - 22, y0 + 20, {s:12.5, w:700, c:D.MUT, a:"right"});
      /* ---- la cloche ---- */
      var yg = y0 + hc + 10; D.card(ctx, 10, yg, W - 20, H - yg - 10); var px = D.nice(R / 3.6), xt = [], yt = [], q, sy = D.nice(TP / 3.2); for (q = -Math.floor(R / px) * px; q <= R; q += px) xt.push([q, D.nz(Math.abs(q) < 1e-9 ? 0 : q, 1)]); for (q = 0; q < TP; q += sy) yt.push([q, D.nz(q, 2)]);
      var A = G.A = D.plot(ctx, {L:54, R:W - 26, T:yg + 34, B:H - 54, x0:-R, x1:R, y0:0, y1:TP, xt:xt, yt:yt}); D.T(ctx, "densité", 22, yg + 17, {s:13, w:700, c:D.MUT, a:"left"}); D.T(ctx, mob ? "écart X (mL)" : "écart X à 500 mL (en mL)", A.R, A.B + 30, {s:13.5, w:700, c:D.MUT, a:"right"});
      ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T - 6, A.R - A.L, A.B - A.T + 6); ctx.clip();
      /* 1 000 écarts mesurés, rangés par classes d'un tiers d'écart-type */
      var nb = on ? Math.round(nbr(t)) : his.value ? 1000 : 0, cla = s / 3, C = {}; for (i = 0; i < nb; i++){ q = Math.floor(ZZ[i] * 3); C[q] = (C[q] || 0) + 1; } if (nb > 3) D.raw(ctx, function(){ for (q in C){ var xl = A.X(m + q * cla), xr = A.X(m + (+q + 1) * cla), yh = A.Y(C[q] / 1000 / cla); ctx.fillStyle = dk ? "#3b4f70" : "#d3dce8"; ctx.fillRect(xl + 0.6, yh, xr - xl - 1.2, A.B - yh); } });
      var ac = on ? D.u(t, 6.9, 7.9) : 1, aa = on ? D.u(t, 8, 8.6) : 1; if (aa > 0){ var P = [[A.X(A0), A.B]]; for (i = 0; i <= 80; i++){ q = D.lerp(A0, B0, i / 80); P.push([A.X(q), A.Y(f(q))]); } P.push([A.X(B0), A.B]); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = aa; ctx.fillStyle = dk ? "rgba(95,155,240,.50)" : "rgba(47,111,196,.42)"; ctx.beginPath(); P.forEach(function(z, j){ ctx[j ? "lineTo" : "moveTo"](z[0], z[1]); }); ctx.closePath(); ctx.fill(); ctx.restore(); }); }
      if (on && ac < 1){ P = []; for (i = 0; i <= 120; i++){ q = -R + 2 * R * i / 120; P.push([A.X(q), A.Y(f(q))]); } ctx.save(); ctx.globalAlpha = 1 - ac; D.line(ctx, P, dk ? "#5b7096" : "#b3bfce", 2, [5, 5]); D.T(ctx, "?", A.X(0), A.Y(pk * 0.5), {s:34, w:900, c:dk ? "#8fa3c4" : "#8a97a8"}); ctx.restore(); if (nb < 4) for (i = 0; i < nb; i++) D.dot(ctx, A.X(m + s * ZZ[i]), A.B - 7, Math.abs(ZZ[i]) <= 1 ? BL : OR, 5); }
      if (ac > 0){ P = []; for (i = 0; i <= 200 * ac; i++){ q = -R + 2 * R * i / 200; P.push([A.X(q), A.Y(f(q))]); } if (P.length > 1) D.line(ctx, P, D.INK, 3); } ctx.restore();
      /* la mesure lue par le capteur descend dans le graphe */
      if (!vite && Math.abs(xm) < R){ var fr = D.clamp((sb - jm + 0.5), 0, 1), w = D.ease(D.u(fr, 0.42, 0.95)); if (fr > 0.42) D.dot(ctx, D.lerp(cx, A.X(xm), w), D.lerp(y0 + 34, A.B - 7, w * w), oku ? BL : OR, 5); }
      var xu = A.X(m), yu = A.Y(pk), xs = A.X(m + s), ys = A.Y(f(m + s));
      /* repères : μ en vert, σ en orange, bornes en bleu */
      if (ac >= 1){ ctx.save(); if (on) ctx.globalAlpha = D.u(t, 7.9, 8.5); D.line(ctx, [[xu, A.B], [xu, yu]], VE, 1.8, [5, 4]); ctx.restore(); }
      if (aa > 0){ ctx.save(); ctx.globalAlpha = aa; [[v.a, "a"], [v.b, "b"]].forEach(function(z){ var xx = A.X(z[0]); D.line(ctx, [[xx, A.B], [xx, A.Y(f(z[0]))]], BL, 2.4); if (on) D.dot(ctx, xx, A.B - 4, BL, 6); }); var g0 = Math.max(A0, m - 1.8 * s), g1 = Math.min(B0, m + 1.8 * s), mi = D.clamp(g1 > g0 ? (g0 + g1) / 2 : (A0 + B0) / 2, -R * 0.9, R * 0.9), ins = A.X(B0) - A.X(A0) > (mob ? 70 : 84) && f(mi) > TP * 0.3, yp = ins ? A.Y(Math.min(f(mi) * 0.30, TP * 0.3)) : A.T + 14, montre = !on || t >= 8 && t < 12.2 || t >= 14 && t < 18.5 || t >= 20.3; var xp = A.X(mi); if (!ins){ var tw = D.tw(ctx, pt, mob ? 21 : 25, 900), gd = A.X(m) > W * 0.56 ? -1 : 1; xp = D.clamp(A.X(m) + gd * (tw / 2 + 48), A.L + tw / 2 + 4, A.R - tw / 2 + 8); yp = A.T + 10; D.line(ctx, [[xp - gd * 16, yp + 15], [A.X(mi), A.Y(Math.max(f(mi) * 0.55, TP * 0.02))]], BL, 1.6); D.disc(ctx, A.X(mi), A.Y(Math.max(f(mi) * 0.55, TP * 0.02)), 3.4, BL); } D.T(ctx, montre ? pt : "?", xp, yp, {s:mob ? 21 : 25, w:900, c:dk && ins ? D.INK : BL, halo:true, hw:5}); ctx.restore(); }
      if (ac >= 1){ ctx.save(); if (on) ctx.globalAlpha = D.u(t, 7.9, 8.5); D.T(ctx, on ? "μ = 0" : "μ", xu, yu - 18, {s:16, w:800, c:VE, halo:true});
        var dro = xs + 82 < A.R; D.line(ctx, [[xu, ys], [xs, ys]], OR, 2.4); D.arrow(ctx, xs - 9, ys, xs, ys, OR, 2.4, 9); D.T(ctx, "σ = " + D.nz(s, 1), dro ? xs + 15 : xu - 12, dro ? ys - 9 : ys, {s:15, w:800, c:OR, a:dro ? "left" : "right", halo:true}); ctx.restore(); }
      if (!on){ G.h = [["m", xu, yu], ["s", xs, ys], ["a", A.X(v.a), A.B - 4], ["b", A.X(v.b), A.B - 4]]; G.h.forEach(function(z, j){ var co = [VE, OR, BL, BL][j]; if (!drag) D.appel(ctx, z[1], z[2], 5, co, T0 + j * 0.3); D.dot(ctx, z[1], z[2], co, j > 1 ? 6 : 7); }); } else G.h = [];
      V.end();
      var za = (A0 - m) / s, zb = (B0 - m) / s, vu = !on || montre; ro.set(0, vu ? (pr > 0.99995 ? "≈ 100 %" : D.pc(pr, 2)) : "?"); ro.set(1, D.fx(za, 2)); ro.set(2, D.fx(zb, 2)); ro.set(3, D.fx(pk, 3));
      var nin = 0; for (i = 0; i < 1000; i++){ q = m + s * ZZ[i]; if (q >= A0 && q <= B0) nin++; } nt(!vu ? "En bleu, les bouteilles acceptées ; en orange, celles qui s'écartent trop de 500 mL (valeurs d'exemple)." : "P(" + D.nz(A0, 1) + " ≤ X ≤ " + D.nz(B0, 1) + ") = Φ(" + D.fx(zb, 2) + ") − Φ(" + D.fx(za, 2) + ") ≈ " + D.fx(Phi(zb), 4) + " − " + D.fx(Phi(za), 4) + " ≈ " + D.fx(pr, 4) + ". Parmi les 1 000 bouteilles tirées au sort, " + D.fx(nin, 0) + " sont dans l'intervalle."); }
    function nbr(t){ return t < 3.2 ? Math.min(3, Math.floor(t)) : t < 7 ? 3 + 997 * Math.pow(D.u(t, 3.2, 6.9), 1.6) : 1000; }
    k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; var t = demo.t; drive(t); sb = t < 3.2 ? t * 0.95 : t < 7.2 ? 3.04 + 24 * D.ease(D.u(t, 3.2, 7.2)) : 27.04 + (t - 7.2) * 0.75; } else sb += dt * 0.75; render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c10-normale> */

/* <v8 m6-c10-binom-normale> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : 13 barres à additionner, une cloche posée dessus, et la demi-barre oubliée vue de près : l'équation se corrige avec + 0,5 */
var M = D.M, H = 612;
SFA.sim({
  id:"m6-c10-binom-normale", ch:"c10", tag:"Approximation",
  titre:"De la binomiale à la cloche, avec correction de continuité",
  resume:"Une seule aire sous la cloche remplace une longue somme de bâtons, à condition d'ajouter une demi-barre.",
  but:"Chaque barre a pour largeur 1, donc son aire vaut P(X = i). Glisse le trait rouge pour choisir k : l'aire des barres jusqu'à k est le calcul exact, l'aire hachurée sous la cloche est l'approximation. Active ou coupe le « + 0,5 » et regarde la barre agrandie.",
  aRetenir:"Si np ≥ 5 et n(1−p) ≥ 5, B(n ; p) est bien approchée par la loi normale de moyenne np et d'écart-type σ = √(np(1−p)). Comme X est entier et la loi normale continue, on corrige : P(X ≤ k) ≈ Φ((k + 0,5 − np)/σ), où Φ(z) est l'aire à gauche de z sous la cloche N(0 ; 1). Le « + 0,5 » est la demi-largeur de la barre en k.",
  piege:"Hors des conditions (np ou n(1−p) plus petit que 5), la cloche est trompeuse : la loi binomiale est alors asymétrique. Et oublier la demi-barre fait perdre une précision qui compte quand n est modéré.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, drag = false, bd = 12.5, wake = 3;
    var n = k.slider("Nombre d'essais n", 5, 200, 1, 30, "", stop), p = k.slider("Probabilité p", 0.05, 0.95, 0.05, 0.4, "", stop), kk = k.slider("Valeur k", 0, 200, 1, 12, "", stop), cor = k.toggle("Ajouter la demi-barre (k + 0,5)", true, stop);
    var demo = D.demo(k, function(){ n.set(30); p.set(0.4); kk.set(12); cor.set(true); drive(0); }), ro = k.readouts(["P(X ≤ k) exact", "Normale sans correction", "Normale avec correction", "Conditions : np et n(1 − p) ≥ 5"]), nt = D.note(k);
    function stop(){ demo.stop(); wake = 3; }
    function drive(t){ bd = 12 + 0.5 * D.ease(D.u(t, 13.2, 14.6)); }
    var TI = [[0, "Une courbe au lieu de 13 calculs ?", ""],
      [3.2, [["Les 13 barres : "], ["0,578", "BL"]], ["le calcul exact : on additionne *P*(*X* = 0) à *P*(*X* = 12)", "le calcul exact, barre par barre"]],
      [7, "On pose une cloche dessus", ""],
      [9, [["Aire jusqu'à 12 : "], ["0,500", "RO"]], ["il manque la moitié de la dernière barre", "il manque une demi-barre"]],
      [13, "On ajoute la demi-barre", ""],
      [14.8, [["Aire jusqu'à 12,5 : "], ["0,574", "RO"]], ["tout près du calcul exact : 0,578"]],
      [19.2, [["Oui, avec "], ["une demi-barre de plus", "OR"]], ["une seule aire au lieu de 13 probabilités à additionner", "une aire au lieu de 13 calculs"]]];
    c.pointer(function(type, q){ var P = V.pt(q), A = G.A; if (!A) return; var h = P.y > A.T - 14 && P.y < A.B + 24 && P.x > A.L && P.x < A.R; wake = 4; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; } if (type === "down" && h){ stop(); drag = true; } if (drag && (type === "down" || type === "drag")){ kk.set(D.clamp(Math.round(A.ix(P.x) - (type === "drag" && cor.value ? 0.5 : 0)), 0, +n.value)); render(0); } if (type === "up") drag = false; });
    function f4(v){ return v === 1 ? "1" : v < 0.00005 ? "< 0,0001" : v > 0.99995 ? "> 0,9999" : D.fx(v, 4); }
    function f3(v){ return v === 1 ? "1" : v < 0.0005 ? "< 0,001" : v > 0.9995 ? "> 0,999" : D.fx(v, 3); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, N = +n.value, pp = +p.value, K = Math.min(+kk.value, N), mu = N * pp, sg = Math.sqrt(mu * (1 - pp)), ex = K >= N ? 1 : cdfB(N, K, pp), a1 = Phi((K - mu) / sg), a2 = Phi((K + 0.5 - mu) / sg), okc = mu >= 5 - 1e-9 && N * (1 - pp) >= 5 - 1e-9, i, x; if (!on) bd += (K + (cor.value ? 0.5 : 0) - bd) * (dt ? Math.min(1, dt * 12) : 1); if (Math.abs(bd - K - 0.5) < 0.004) bd = K + 0.5;
      var avec = on ? t >= 13 : cor.value, ap = avec ? a2 : a1, fc = function(x){ return phi((x - mu) / sg) / sg; };
      M.page(ctx, W, H); if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["*P*(*X* ≤ " + K + ") " + (ap < 0.0005 || ap > 0.9995 ? "" : "≈ ")], [f3(ap), "RO"]], okc ? ["calcul exact : " + f3(ex) + " ; écart de la cloche : " + D.fx(Math.abs(ap - ex), 3), "exact : " + f3(ex) + " ; écart " + D.fx(Math.abs(ap - ex), 3)] : ["*np* ou *n*(1 − *p*) plus petit que 5 : la cloche n'est pas fiable ici", "*np* ou *n*(1 − *p*) < 5 : cloche peu fiable"]);
      /* l'équation : la somme, puis l'aire, puis l'aire corrigée */
      var ye = 125, se = mob ? 26 : 31, g = "*P*(*X* ≤ " + K + ")"; if (on && t < 7) M.eq(ctx, [g + " = ", {g:"∑", b:"*i* = 0", h:"" + K}, " *P*(*X* = *i*) " + (t < 3.2 ? "= " : "≈ "), t < 3.2 ? ["?", "BL"] : [f3(ex), "BL"]], W / 2, ye, {s:se, mx:W - 27});
      else { var su = on && (t < 9 || t >= 13 && t < 14.8); M.eq(ctx, [g + " ≈ Φ", {p:[{f:[avec ? [D.nz(K, 0) + " ", ["+ 0,5 ", "OR"], "− " + D.nz(mu, 2)] : [D.nz(K, 0) + " − " + D.nz(mu, 2)], [D.fx(sg, 2)]]}]}, !su && (ap < 0.0005 || ap > 0.9995) ? " " : Math.abs(ap - 0.5) < 1e-9 && !su ? " = " : " ≈ ", [su ? "?" : f3(ap), "RO"]], W / 2, ye, {s:se, mx:W - 36}); }
      /* le graphe */
      var lo = Math.max(0, Math.floor(mu - 4.2 * sg)), hi = Math.min(N, Math.ceil(mu + 4.2 * sg)); if (hi - lo < 8){ lo = Math.max(0, lo - 3); hi = Math.min(N, hi + 3); } if (K < lo) lo = K; if (K > hi) hi = K; var L = [], top = phi(0) / sg; for (i = lo; i <= hi; i++){ L[i] = pmf(N, i, pp); top = Math.max(top, L[i]); } top *= 1.16;
      var sy = D.nice(top / 3.6), yt = [], cnt = hi - lo + 1, st = Math.max(1, D.nice(cnt / (mob ? 7 : 12))), xt = []; for (x = sy; x < top; x += sy) yt.push([x, D.nz(x, 3)]); for (i = Math.ceil(lo / st) * st; i <= hi; i += st) xt.push([i - lo + 0.9, "" + i]);
      var A = G.A = M.axes(ctx, {L:56, R:W - 32, T:204, B:414, x0:0, x1:hi - lo + 1.8, y0:0, y1:top, xt:xt, yt:yt, s:mob ? 14 : 15}), cell = A.X(1) - A.X(0), X0 = A.X, I0 = A.ix, X = A.X = function(v){ return X0(v - lo + 0.9); }; A.ix = function(q){ return I0(q) + lo - 0.9; }; M.T(ctx, "probabilité", 16, A.T - 24, {s:16, st:"i"}); M.T(ctx, "nombre de succès", A.R + 12, A.B + 35, {s:16, st:"i", a:"right"});
      var plein = on && t < 3.2 ? Math.floor(13 * D.u(t, 0.15, 2.9)) - 1 : K, tc = on ? D.u(t, 7, 8.6) : 1, ta = on ? D.u(t, 9, 9.5) : 1;
      for (i = lo; i <= hi; i++) (function(i){ var y = A.Y(L[i]); if (A.B - y < 0.4) return; var bo = function(z){ z.rect(X(i - 0.5), y, cell, A.B - y); }; M.zone(ctx, bo, "BL", i <= plein ? 0.36 : 0.09); if (cell > 5) M.line(ctx, [[X(i - 0.5), A.B], [X(i - 0.5), y], [X(i + 0.5), y], [X(i + 0.5), A.B]], i <= plein ? "BL" : M.pale(ctx, "BL", 0.6), i <= plein ? 1.2 : 1); })(i);
      function sous(x0, x1, B){ return function(z){ var j; z.moveTo(B.X(x0), B.B); for (j = 0; j <= 50; j++){ var q = x0 + (x1 - x0) * j / 50; z.lineTo(B.X(q), B.Y(fc(q))); } z.lineTo(B.X(x1), B.B); z.closePath(); }; }
      if (ta > 0){ ctx.save(); ctx.globalAlpha *= ta; M.hach(ctx, sous(A.ix(A.L), bd, A), "EN", 7, [A.L, A.T, A.R, A.B]); if (on || avec) M.zone(ctx, sous(K, Math.max(K + 0.001, on && t < 13 ? K + 0.5 : bd), A), "OR", 0.85); ctx.restore(); }
      if (tc < 1) M.courbe(ctx, fc, A, A.ix(A.L), A.ix(A.R), M.pale(ctx, "EN", 0.66), 1.5, [4, 5]);
      if (tc > 0) M.courbe(ctx, fc, A, A.ix(A.L), D.lerp(A.ix(A.L), A.ix(A.R), tc), "EN", 2.6);
      if (ta > 0){ ctx.save(); ctx.globalAlpha *= ta; var xb = X(bd); M.line(ctx, [[xb, A.T - 6], [xb, A.B]], "RO", 2); var bt = D.nz(Math.round(bd * 2) / 2, 1), gl = xb > A.L + 74; M.T(ctx, mob ? bt : "jusqu'à " + bt, xb + (gl ? -12 : 12), A.T - 2, {s:17, c:"RO", a:gl ? "right" : "left"}); if (!on) M.poi(ctx, xb, A.T - 6, "RO", 7, T0); ctx.restore(); }
      /* la dernière barre, vue de près */
      var tl = on ? D.u(t, 9.2, 9.8) : 1; if (tl > 0){ var dr = X(mu) < W * 0.56, lw = mob ? 96 : 138, lh = 112, lx = dr ? A.R + 12 - lw : A.L + 12, ly = A.T - 4, B = {B:ly + lh - 6}, mm = Math.max(L[K], K > 0 ? pmf(N, K - 1, pp) : 0, pmf(N, K + 1, pp), fc(K), fc(K + 0.5), fc(K - 0.5)), libre = dr ? lx > X(K + 0.5) + 18 : lx + lw < X(K - 0.5) - 8; ctx.save(); ctx.globalAlpha *= tl; B.X = function(v){ return lx + (v - K + 1.05) / 2.45 * lw; }; B.Y = function(v){ return B.B - v / mm * (lh - 34); };
        if (libre && L[K] > top * 0.05){ M.zone(ctx, function(z){ z.rect(lx, ly, lw, lh); }, "FD", 0.94); M.line(ctx, [[lx, ly], [lx + lw, ly], [lx + lw, ly + lh], [lx, ly + lh], [lx, ly]], "GR", 1.2); var xa = X(K + (dr ? 0.5 : -0.5)), ya = A.Y(L[K]); M.line(ctx, [[xa, ya], [dr ? lx : lx + lw, ly]], "GR", 0.9, [3, 3]); M.line(ctx, [[xa, A.B], [dr ? lx : lx + lw, ly + lh]], "GR", 0.9, [3, 3]);
          ctx.save(); ctx.beginPath(); ctx.rect(lx + 1, ly + 1, lw - 2, lh - 2); ctx.clip(); for (i = K - 1; i <= K + 1; i++) (function(i){ var v = pmf(N, i, pp); if (v <= 0) return; M.zone(ctx, function(z){ z.rect(B.X(i - 0.5), B.Y(v), B.X(1) - B.X(0), B.B - B.Y(v)); }, "BL", i <= K ? 0.36 : 0.09); M.line(ctx, [[B.X(i - 0.5), B.B], [B.X(i - 0.5), B.Y(v)], [B.X(i + 0.5), B.Y(v)], [B.X(i + 0.5), B.B]], i <= K ? "BL" : M.pale(ctx, "BL", 0.6), 1.2); })(i);
          M.hach(ctx, sous(K - 1.1, bd, B), "EN", 7, [lx, ly, lx + lw, ly + lh]); if (on ? t < 13 || bd > K + 0.01 : true) M.zone(ctx, sous(K, on ? K + 0.5 : K + 0.5, B), "OR", avec && bd > K + 0.4 ? 0.85 : 0.45); M.courbe(ctx, fc, {L:lx, R:lx + lw, T:ly, B:B.B, X:B.X, Y:B.Y}, K - 1.1, K + 1.4, "EN", 2.2); M.line(ctx, [[B.X(bd), ly + 24], [B.X(bd), B.B]], "RO", 2.2); ctx.restore(); M.T(ctx, mob ? "barre " + K : "barre " + K + ", de près", lx + lw / 2, ly + 13, {s:14.5, st:"i", a:"center", mx:lw - 8}); } ctx.restore(); }
      /* les trois nombres, comparés */
      var yr = A.B + 64, xr = mob ? 146 : 176, wr = W - 24 - 66 - xr, r1 = [["calcul exact", ex, "BL", on ? t >= 3.2 : true], ["cloche, jusqu'à " + K, a1, "GR", on ? t >= 9 : true], ["cloche, jusqu'à " + D.nz(K + 0.5, 1), a2, "RO", on ? t >= 14.8 : true]]; r1.forEach(function(z, j){ var y = yr + j * 27; M.T(ctx, z[0], xr - 10, y, {s:mob ? 15.5 : 17, a:"right", c:z[2], mx:xr - 22}); M.line(ctx, [[xr, y], [xr + wr, y]], "CL", 1); if (z[3]){ M.zone(ctx, function(q){ q.rect(xr, y - 7, wr * z[1], 14); }, z[2], 0.75); M.T(ctx, f3(z[1]), xr + wr + 8, y, {s:17, c:z[2], st:"b", mx:74}); } else M.T(ctx, "?", xr + wr + 8, y, {s:17, c:"GR"}); }); M.line(ctx, [[xr, yr - 13], [xr, yr + 67]], "EN", 1.3); if (on ? t >= 3.2 : true) M.line(ctx, [[xr + wr * ex, yr - 13], [xr + wr * ex, yr + 67]], "BL", 1.2, [4, 4]);
      M.leg(ctx, W, H - 20, mob ? [["barres : binomiale", "BL"], ["cloche : normale", "EN"], ["demi-barre", "OR"]] : [["barres : loi binomiale", "BL"], ["cloche : loi normale", "EN"], ["demi-barre", "OR"]], mob ? 14.2 : 16); V.end();
      var v3 = !on || t >= 3.2, v9 = !on || t >= 9, v15 = !on || t >= 14.8; ro.set(0, v3 ? f4(ex) : "?"); ro.set(1, v9 ? f4(a1) + " (écart " + D.fx(a1 - ex, 4) + ")" : "?"); ro.set(2, v15 ? f4(a2) + " (écart " + D.fx(a2 - ex, 4) + ")" : "?"); ro.set(3, "np = " + D.nz(mu, 2) + " ; n(1 − p) = " + D.nz(N * (1 - pp), 2) + (okc ? " : oui" : " : non"));
      nt(okc ? (v15 && Math.abs(a2 - ex) < Math.abs(a1 - ex) ? "Avec la demi-barre, l'erreur passe de " + D.fx(Math.abs(a1 - ex), 4) + " à " + D.fx(Math.abs(a2 - ex), 4) + "." : v15 ? "Conditions remplies, mais loin du centre la cloche est moins précise en proportion : compare les deux écarts." : "Moyenne np = " + D.nz(mu, 2) + ", écart-type σ = √(np(1 − p)) ≈ " + D.fx(sg, 2) + " : la cloche a la même moyenne et le même écart-type que les barres.") : "np ou n(1 − p) est plus petit que 5 : la loi binomiale est asymétrique, la cloche l'approche mal. N'utilise pas cette approximation.", okc ? "" : "warn"); }
    k.draw(function(){ wake = 3; render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(dt); } else if ((wake -= dt) > 0 || drag) render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c10-binom-normale> */

/* <v8 m6-c10-tcl> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : des dés lancés dans un plateau ; la moyenne de chaque lancer monte une colonne, et les colonnes dessinent une cloche, deux fois plus serrée avec quatre fois plus de dés */
var Q = D.Q, H = 620, BL = "#2f6fc4", VE = "#1f8a58", OR = "#e08a1e", ORT = "#b25c00", VET = "#1f7a4d";
function alea(s){ return function(){ s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
var LOI = {
  d:{n:"un dé", v:[[1, 1 / 6], [2, 1 / 6], [3, 1 / 6], [4, 1 / 6], [5, 1 / 6], [6, 1 / 6]], un:"dés"},
  a:{n:"un tirage", v:[[0, 0.5], [1, 0.3], [2, 0.12], [5, 0.06], [12, 0.02]], un:"jetons"},
  b:{n:"un tirage", v:[[0, 0.9], [1, 0.1]], un:"jetons"}
};
Object.keys(LOI).forEach(function(z){ var L = LOI[z]; L.mu = L.v.reduce(function(a, q){ return a + q[0] * q[1]; }, 0); L.sg = Math.sqrt(L.v.reduce(function(a, q){ return a + q[1] * (q[0] - L.mu) * (q[0] - L.mu); }, 0)); });
function tirage(L, m, g){ var r = alea(g), V = [], s = 0, i, j, u, c; for (i = 0; i < m; i++){ u = r(); c = 0; for (j = 0; j < L.v.length - 1; j++){ c += L.v[j][1]; if (u < c) break; } V.push(L.v[j][0]); s += L.v[j][0]; } return {V:V, s:s}; }
SFA.sim({
  id:"m6-c10-tcl", ch:"c10", tag:"Théorème central limite",
  titre:"La moyenne de beaucoup de tirages devient normale",
  resume:"Un dé tombe sur 1 à 6 à égalité ; la moyenne de douze dés, elle, suit une cloche.",
  but:"À chaque lancer, on calcule la moyenne des m dés : elle monte une colonne de la maquette. Change le nombre de dés m ou la loi de départ, ajoute des lancers, et compare les colonnes à la cloche verte. Glisse la maquette pour la tourner, touche le plateau pour relancer.",
  aRetenir:"Si on moyenne m tirages indépendants d'une même loi (moyenne μ, écart-type σ), la moyenne a pour espérance μ et pour écart-type σ/√m ; et pour m grand sa distribution est proche d'une loi normale, quelle que soit la loi de départ (théorème central limite, admis). Il faut quatre fois plus de tirages pour une moyenne deux fois plus précise.",
  piege:"Le théorème porte sur la distribution des <i>moyennes</i>, pas sur les tirages eux-mêmes : un dé reste plat. Et si la loi de départ est très asymétrique, il faut un m plus grand pour que la cloche apparaisse.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), C = {}, tot = 0, cible = 0, so = 0, so2 = 0, cur = null, pc = 0, gr = 1, ajout = false;
    var sel = k.select("Loi de départ", [["d", "Dé équilibré (1 à 6)"], ["a", "Loi très asymétrique"], ["b", "Pile ou face biaisé : 1 avec p = 0,1"]], "d", change), ms = k.slider("Nombre de tirages m par lancer", 1, 100, 1, 12, "", change);
    k.button("+ 100 lancers", function(){ stop(); cible = Math.min(20000, cible + 100); }, true); k.button("+ 2 000 lancers", function(){ stop(); cible = Math.min(20000, cible + 2000); }); k.button("Remise à zéro", function(){ stop(); raz(0); });
    var demo = D.demo(k, function(){ sel.set("d"); ms.set(12); orb.remet(); drive(0); }), ro = k.readouts(["Lancers", "Moyenne des moyennes", "Écart-type observé", "Écart-type théorique σ/√m"]), nt = D.note(k);
    function raz(n){ C = {}; tot = so = so2 = 0; cible = n; cur = null; pc = 0; for (var i = 0; i < n; i++) ajoute(tirage(LOI[sel.value], +ms.value, Math.floor(Math.random() * 2e9)).s); }
    function change(){ demo.stop(); raz(300); }
    function stop(){ if (demo.on){ var d = dem(demo.t); demo.stop(); if (d.m !== +ms.value) ms.set(d.m); raz(0); DEM[d.m].slice(0, Math.max(3, d.n)).forEach(function(z){ ajoute(z); }); cible = tot; } }
    function classe(m){ var L = LOI[sel.value], kq = Math.max(1, Math.round(0.45 * L.sg / Math.sqrt(m) * m)); if (kq % 2 === 0) kq--; return {kq:kq, c0:Math.round(L.mu * m + 1e-9)}; }
    function ajoute(s){ var m = +ms.value, K = classe(m), j = Math.floor((s - K.c0 + (K.kq - 1) / 2) / K.kq); C[j] = (C[j] || 0) + 1; tot++; so += s / m; so2 += s / m * s / m; }
    /* lancers de la démo, tirés une fois pour toutes */
    var DEM = {12:[], 48:[]}; [12, 48].forEach(function(m){ for (var i = 0; i < 2000; i++) DEM[m].push(tirage(LOI.d, m, GR(m, i)).s); }); function GR(m, i){ return m * 1000003 + i * 7919 + 77; }
    function dem(t){ var m = t < 12.1 ? 12 : 48; return {m:m, n:t < 3.2 ? Math.min(2, Math.floor((t + 0.15) / 1.6)) : t < 6.8 ? Math.round(2 + 1998 * Math.pow(D.u(t, 3.2, 6.7), 1.6)) : t < 12.1 ? 2000 : Math.round(2000 * D.ease(D.u(t, 12.3, 13.7))), vite:t >= 3.2 && t < 6.7 || t >= 12.3 && t < 13.7, bas:t >= 11.5 && t < 12.1 ? 1 - D.ease(D.u(t, 11.5, 12.05)) : 1}; }
    var vu = null; function drive(t){ var d = dem(t); if (+ms.value !== d.m) ms.set(d.m); if (!vu || vu.m !== d.m || d.n < vu.n){ C = {}; tot = so = so2 = 0; vu = {m:d.m, n:0}; } while (vu.n < d.n){ ajoute(DEM[d.m][vu.n]); vu.n++; } cible = tot; }
    var TI = [[0, "12 dés lancés : quelle moyenne ?", ""],
      [3.2, "On relance 2 000 fois", ["chaque moyenne fait monter une colonne", "chaque moyenne monte une colonne"]],
      [7, [["Une cloche, "], ["centrée sur 3,5", VET]], ["un dé seul donne pourtant 1 à 6 à égalité", "un dé seul : 1 à 6 à égalité"]],
      [11.5, "On passe à 48 dés", ""],
      [13.9, [["48 dés : "], ["cloche 2 fois plus serrée", VET]], ["écart-type : 0,49 avec 12 dés, 0,25 avec 48", "écart-type : 0,49, puis 0,25"]],
      [18.6, [["Presque toujours "], ["près de 3,5", VET]], ["avec 48 dés, environ 95 % des moyennes entre 3,0 et 4,0", "48 dés : environ 95 % entre 3,0 et 4,0"]]];
    c.pointer(function(type, q){ var p = V.pt(q), pr = D.inBox(G.T, p, 0); if (type === "move"){ c.cv.style.cursor = pr ? "pointer" : p.y < 424 ? "grab" : "default"; } if (type === "down") G.d = pr ? [p.x, p.y] : null; if (type === "up" && G.d && Math.hypot(p.x - G.d[0], p.y - G.d[1]) < 8){ stop(); pc = 1.6; cur = null; } if (orb.geste(type, p, p.y > 424)) return; });
    /* dé en volume, n'importe comment tourné : centre o, demi-arête h, matrice R (colonnes = axes du dé), valeur v dessus */
    var PIP = {1:[[0, 0]], 2:[[-1, -1], [1, 1]], 3:[[-1, -1], [0, 0], [1, 1]], 4:[[-1, -1], [1, 1], [-1, 1], [1, -1]], 5:[[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6:[[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]]}, VOIS = {1:[2, 3], 2:[3, 1], 3:[1, 2], 4:[5, 1], 5:[1, 4], 6:[3, 2]};
    function rot(y, x){ var cy = Math.cos(y), sy = Math.sin(y), cx = Math.cos(x), sx = Math.sin(x); return [[cy, sy, 0], [-sy * cx, cy * cx, sx], [sy * sx, -cy * sx, cx]]; }
    function de(x, Y, o, h, R, v){ var w = VOIS[v], X = R[0], Z = R[1], U = R[2], ng = function(a){ return [-a[0], -a[1], -a[2]]; }, z0 = Y.I(0, 0, 0), dir = function(a){ var q = Y.I(a[0], a[1], a[2]); return [q[0] - z0[0], q[1] - z0[1]]; };
      [[v, U, X, Z], [7 - v, ng(U), Z, X], [w[0], X, Z, U], [7 - w[0], ng(X), U, Z], [w[1], Z, U, X], [7 - w[1], ng(Z), X, U]].forEach(function(f){ var u = dir(f[2]), e = dir(f[3]); if (u[0] * e[1] - u[1] * e[0] <= 0.5) return; var n = f[1], lum = D.clamp(0.62 + 0.38 * n[2] - 0.20 * n[0] + 0.10 * n[1], 0, 1), q = Y.I(o[0] + n[0] * h, o[1] + n[1] * h, o[2] + n[2] * h); x.save(); x.transform(u[0] * h, u[1] * h, e[0] * h, e[1] * h, q[0], q[1]); x.beginPath(); x.rect(-1, -1, 2, 2); x.fillStyle = D.mix(Y.n ? "#7f93b3" : "#93a5bf", Y.n ? "#e8eff9" : "#ffffff", lum); x.fill(); x.fillStyle = Y.n ? "#13233a" : "#1d2b42"; x.beginPath(); PIP[f[0]].forEach(function(g){ x.moveTo(g[0] * 0.52 + 0.19, g[1] * 0.52); x.arc(g[0] * 0.52, g[1] * 0.52, 0.19, 0, 6.2832); }); x.fill(); x.restore(); }); }
    function jeton(x, Y, o, h, v){ Y.cyl(x, o[0], o[1], o[2] - h * 0.5, h, h * 0.7, v ? OR : Y.n ? "#9db1cd" : "#e6ecf3"); if (h * Y.S < 7.5) return; Y.plan(x, [o[0], o[1], o[2] + h * 0.2], [h, 0, 0], [0, h, 0], function(z){ z.scale(0.02, 0.02); z.rotate(-0.6); z.font = "800 62px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillStyle = v ? "#ffffff" : "#33465f"; z.fillText("" + v, 0, 4); }); }
    var GRI = {}; function grille(m){ if (GRI[m]) return GRI[m]; var b = 0, R = 1, i, j; for (i = 1; i <= 8; i++){ var ce = Math.min(2.34 / Math.ceil(m / i), 0.68 / i); if (ce > b + 1e-9){ b = ce; R = i; } } var co = Math.ceil(m / R), r = alea(m * 31 + 5), P = []; b = Math.min(b, 0.34); for (i = 0; i < m; i++){ j = Math.floor(i / co); var nl = Math.min(co, m - j * co); P.push([(i % co - (nl - 1) / 2) * b + (r() - 0.5) * b * 0.14, 0.44 + (j - (R - 1) / 2) * b + (r() - 0.5) * b * 0.14, (r() - 0.5) * 1.3, r()]); } return (GRI[m] = {P:P, h:b * 0.335}); }
    function fen(L, m){ var s = sel.value; return s === "d" ? [0.5, 6.5, [1, 2, 3, 4, 5, 6]] : s === "a" ? (m < 4 ? [-0.6, 12.6, [0, 2, 4, 6, 8, 10, 12]] : m < 12 ? [-0.3, 6, [0, 1, 2, 3, 4, 5]] : [-0.15, 3.8, [0, 1, 2, 3]]) : m < 5 ? [-0.3, 1.3, [0, 1]] : m < 20 ? [-0.12, 0.72, [0, 0.2, 0.4, 0.6]] : [-0.03, 0.36, [0, 0.1, 0.2, 0.3]]; }
    function render(dt){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, dk = D.dk(ctx), L = LOI[sel.value], m = +ms.value, sm = L.sg / Math.sqrt(m), K = classe(m), bw = K.kq / m, F = fen(L, m), d = on ? dem(t) : {vite:tot < cible, bas:1}, i, j;
      /* le lancer en cours */
      var per = 1.6, ph, tc = on ? t : pc, no = Math.floor(tc / per), cle = m + sel.value + no + (d.vite ? "v" + Math.floor(T0 * 9) : ""); if (!cur || cur.cle !== cle){ cur = on && !d.vite ? (t < 3.2 ? tirage(LOI.d, 12, GR(12, Math.min(1, no))) : tirage(LOI.d, m, GR(m, 900 + no))) : tirage(L, m, Math.floor(Math.random() * 2e9)); cur.cle = cle; cur.mis = on; } ph = tc / per - no; if (d.vite) ph = (T0 * 9) % 1 * 0.3 + 0.1; if (!on && !d.vite && !cur.mis && ph > 0.86){ cur.mis = true; if (tot < 20000){ ajoute(cur.s); cible = tot; } } var moy = cur.s / m;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, m === 1 ? "Un seul tirage : pas de cloche" : [["Moyennes autour de "], [D.nz(L.mu, 2), VET]], m === 1 ? ["les colonnes reproduisent la loi de départ"] : ["écart-type des moyennes : " + D.fx(sm, sm < 0.1 ? 3 : 2) + " avec m = " + m, "écart-type : " + D.fx(sm, sm < 0.1 ? 3 : 2) + ", m = " + m]);
      var SS = Math.min((W - 12) / 4.34, 112), CY = 90 + 1.36 * SS + Math.max(0, (322 - 2.76 * SS) * 0.42), Y = Q.cadre(SS, W * 0.5, CY, dk, orb, [[-1.5, -0.95, -0.2], [1.5, -0.95, -0.2], [1.5, 0.95, -0.2], [-1.5, 0.95, -0.2], [0, -0.5, 1.12], [-0.9, -0.5, 1], [0.9, -0.5, 1]], W, 86, 418), I = Y.I, HB = 0.98, top = phi(0) / sm, AX = function(v){ return -1.32 + (v - F[0]) / (F[1] - F[0]) * 2.64; }, base = 0.05, B0 = -0.64, B1 = -0.36;
      var nn = on ? (t < 11.5 ? Math.max(tot, 2000) : 2000) : Math.max(tot, 300), haut = function(j){ return (C[j] || 0) / nn / bw / top * HB * d.bas; };
      var ech = 1, lim = function(v, z){ var q = I(AX(v), B0, base); if (z > 0.01) ech = Math.min(ech, (q[1] - 88) / Y.vz / z); }, zb = function(v){ return HB * Math.exp(-(v - L.mu) * (v - L.mu) / (2 * sm * sm)); }; Object.keys(C).forEach(function(j){ var v = (K.c0 + j * K.kq) / m; if (v > F[0] && v < F[1]) lim(v, (C[j] / nn / bw / top) * HB); }); if (m > 1) for (i = 0; i <= 20; i++){ j = F[0] + (F[1] - F[0]) * i / 20; lim(j, zb(j)); } lim(L.mu, HB); HB *= ech;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, sel.value + F.join(), function(x){ Y.socle(x, -1.5, 1.5, -0.95, 0.95, {sol:"parquet", ep:0.13}); Y.poly(x, [[-1.36, -0.60, 0.002], [1.46, -0.60, 0.002], [1.46, -0.24, 0.002], [-1.36, -0.24, 0.002]], "#1c2f4d", 0.16); Y.boite(x, -1.38, B0 - 0.06, 0, 2.76, B1 - B0 + 0.12, base, dk ? ["#4d6a93", "#1b3558", "#264a78"] : ["#f4f8fc", "#b9c7d8", "#d3dde9"]);
          Y.poly(x, [[-1.28, 0.12, 0.002], [1.34, 0.12, 0.002], [1.34, 0.92, 0.002], [-1.28, 0.92, 0.002]], "#1c2f4d", 0.18); var bo = dk ? "#6f5638" : "#c98f58"; Y.boite(x, -1.32, 0.04, 0, 2.64, 0.05, 0.10, bo); Y.boite(x, -1.32, 0.04, 0, 0.05, 0.82, 0.10, bo); Y.poly(x, [[-1.27, 0.09, 0.02], [1.27, 0.09, 0.02], [1.27, 0.81, 0.02], [-1.27, 0.81, 0.02]], dk ? "#22395c" : "#3d5576"); });
        /* colonnes, du fond vers l'avant */
        var J = Object.keys(C).map(Number).filter(function(j){ var v = (K.c0 + j * K.kq) / m; return v > F[0] && v < F[1]; }).sort(function(a, b){ return Y.prof(AX((K.c0 + a * K.kq) / m), 0) - Y.prof(AX((K.c0 + b * K.kq) / m), 0); }), la = bw / (F[1] - F[0]) * 2.64; J.forEach(function(j){ var a = AX((K.c0 + j * K.kq) / m), z = haut(j); if (z > 0.002) Y.boite(ctx, a - la * 0.46, B0, base, la * 0.92, B1 - B0, z, BL); });
        /* la cloche : un fil vert devant les colonnes */
        var cl = on ? (t < 11.5 ? D.u(t, 6.9, 8.1) : t < 12.1 ? d.bas : D.u(t, 13.5, 14.3)) : m > 1 ? 1 : 0; if (cl > 0){ var P = [], v; for (i = 0; i <= 120 * cl; i++){ v = F[0] + (F[1] - F[0]) * i / 120; P.push(I(AX(v), B1 + 0.005, base + HB * Math.exp(-(v - L.mu) * (v - L.mu) / (2 * sm * sm)))); } if (P.length > 1){ D.line(ctx, P, dk ? "rgba(0,10,25,.5)" : "rgba(255,255,255,.75)", 6); D.line(ctx, P, dk ? "#5fd39a" : VE, 3.4); } }
        /* graduations au pied des colonnes */
        F[2].forEach(function(v){ var q = I(AX(v), B1 + 0.13, 0); D.T(ctx, D.nz(v, 1), q[0], q[1], {s:mob ? 13 : 15, w:800, c:dk ? "#e7eefb" : "#10305c", halo:dk ? "rgba(22,36,58,.9)" : "rgba(255,255,255,.85)", hw:3}); });
        /* rebord avant du plateau, dés */
        var gd = grille(m), ro1 = D.clamp(ph / 0.44, 0, 1), L2 = gd.P.map(function(q, i){ return [q[0], q[1], function(){ var de0 = D.clamp(ro1 * 1.25 - q[3] * 0.25, 0, 1), f = 1 - de0, z = gd.h + 0.02 + (d.vite ? 0.3 : 0.9) * Math.abs(Math.sin(de0 * Math.PI * 2)) * f * 0.55; Y.disque(ctx, q[0] + 0.03, q[1] + 0.03, 0.021, gd.h * 1.25, "#0b1a30", 0.35 - 0.15 * f); if (sel.value === "d") de(ctx, Y, [q[0], q[1], z], gd.h, rot(q[2] + f * 5, f * f * 9.42), cur.V[i]); else jeton(ctx, Y, [q[0], q[1], z], gd.h * 1.15, cur.V[i]); }]; }); Y.trie(ctx, L2);
        var bo = dk ? "#6f5638" : "#c98f58", av = [[0, 0.83, function(){ Y.boite(ctx, -1.32, 0.81, 0, 2.64, 0.05, 0.10, bo); }], [1.3, 0.45, function(){ Y.boite(ctx, 1.27, 0.09, 0, 0.05, 0.72, 0.10, bo); }]]; av.forEach(function(z){ z[2](); });
        if (on && t > 1.5 && t < 4){ var s0 = GR(12, 0), c0 = tirage(LOI.d, 12, s0).s, a0 = AX((K.c0 + Math.floor((c0 - K.c0 + (K.kq - 1) / 2) / K.kq) * K.kq) / m); ctx.save(); ctx.globalAlpha *= 1 - D.u(t, 3.4, 4); Y.boite(ctx, a0 - la * 0.46, (B0 + B1) / 2 - la * 0.46, base, la * 0.92, la * 0.92, la * 0.92, OR); ctx.restore(); }
        /* le cube orange : la moyenne du lancer va se poser sur sa colonne */
        if (!d.vite && ph > 0.56 && moy > F[0] && moy < F[1] && !(on && t > 11.4 && t < 12.3)){ var w = D.ease(D.u(ph, 0.56, 0.9)), jc = Math.floor((cur.s - K.c0 + (K.kq - 1) / 2) / K.kq), ac = AX((K.c0 + jc * K.kq) / m), zc = base + haut(jc), s2 = D.clamp(la * 0.46, 0.055, 0.08), A1 = D.lerp(0, ac, w), B2 = D.lerp(0.44, (B0 + B1) / 2, w), Z2 = D.lerp(0.34, zc, w) + Math.sin(Math.PI * w) * 0.65; ctx.save(); ctx.globalAlpha *= 1 - D.u(ph, 0.94, 1); Y.boite(ctx, A1 - s2, B2 - s2, Z2, 2 * s2, 2 * s2, 2 * s2, OR); ctx.restore(); }
      });
      D.raw(ctx, function(){ if (on && t < 4.4){ var qv = I(AX(3.5), (B0 + B1) / 2, 0.52); ctx.save(); ctx.globalAlpha *= 1 - D.u(t, 3.4, 4.3); D.T(ctx, "?", qv[0], qv[1], {s:mob ? 46 : 60, w:900, c:dk ? "#8fb4ea" : BL, halo:dk ? "rgba(16,26,43,.8)" : "rgba(255,255,255,.9)", hw:6}); ctx.restore(); } });
      var ta = I(-1.32, 0.04, 0), tb = I(1.32, 0.86, 0), tg = I(-1.32, 0.86, 0), td = I(1.32, 0.04, 0); G.T = [Math.min(ta[0], tg[0]) + 20, Math.min(ta[1], td[1]) + 24, Math.max(tb[0], td[0]) - 20, tb[1]];
      var f0 = mob ? 14 : 15.5, pt = I(0.95, 0.86, 0.08), pose = ph > 0.46 || d.vite; Q.tag(ctx, W - (mob ? 74 : 92), 392, d.vite ? [[D.fx(tot, 0) + " lancers", "#10305c", f0]] : [[pose ? D.fx(cur.s, 0) + " ÷ " + m + D.sg(moy, 2).replace(/ $/, "") : "moyenne", "#10305c", f0], [pose ? D.fx(moy, 2) : "?", ORT, f0 + 2]], pt[0], pt[1], W); if (!SFA.studio) orb.conseil(ctx, 90, 408, T0);
      /* carte du bas : un tirage seul, et la moyenne de m */
      var x0 = 12, y0 = 428, w0 = W - 24, hc = H - y0 - 10; Q.carte(ctx, x0, y0, w0, hc); var ymax = sel.value === "d" && on ? 1.8 : Math.max(m > 1 ? top : 0, sel.value === "b" && m > 1 ? 0 : L.v[0][1]) * 1.12, syy = D.nice(ymax / 3), yt = []; for (i = 0; i <= ymax + 1e-9; i += syy) yt.push([i, D.nz(i, 2)]); var A = D.plot(ctx, {L:x0 + 44, R:x0 + w0 - 18, T:y0 + 42, B:H - 46, x0:F[0], x1:F[1], y0:0, y1:ymax, xt:F[2].map(function(v){ return [v, D.nz(v, 1)]; }), yt:yt});
      var dv = 0.5, den = function(q){ return q[1]; }; ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T - 4, A.R - A.L, A.B - A.T + 4); ctx.clip(); if (sel.value !== "b") D.raw(ctx, function(){ L.v.forEach(function(q){ var xa = A.X(q[0] - dv), xb = A.X(q[0] + dv), yh = A.Y(den(q)); ctx.fillStyle = dk ? "#44597b" : "#c3cedd"; ctx.fillRect(xa + 1, yh, xb - xa - 2, A.B - yh); }); });
      function cloche(s, col, w, dash, al){ var P = [], i, v; for (i = 0; i <= 160; i++){ v = F[0] + (F[1] - F[0]) * i / 160; P.push([A.X(v), A.Y(phi((v - L.mu) / s) / s)]); } ctx.save(); ctx.globalAlpha *= al; D.line(ctx, P, col, w, dash); ctx.restore(); }
      if (on && t > 12.1) cloche(L.sg / Math.sqrt(12), D.MUT, 2, [5, 4], D.u(t, 12.1, 12.6)); var c2 = on ? (t < 12.1 ? D.u(t, 7, 7.8) * d.bas + (1 - d.bas) * 0 : D.u(t, 13.7, 14.3)) : m > 1 ? 1 : 0; if (on && t >= 11.5 && t < 12.1) cloche(sm, D.MUT, 2, [5, 4], 1); if (c2 > 0) cloche(sm, VET, 3.2, null, c2); ctx.restore();
      var dt2 = m === 1 ? "m = 1 : même loi" : "moyenne de " + m + " " + L.un, pl = w0 - 46 - (c2 > 0 || !on ? D.tw(ctx, dt2, 14.5, 800) : 0), su = {d:": 1 à 6 à égalité", a:": 0, 1, 2, 5 ou 12", b:": 0 (90 %) ou 1 (10 %)"}[sel.value]; D.T(ctx, D.pick(ctx, [L.n + " seul " + su, L.n + " seul"], 14.5, 800, pl), x0 + 16, y0 + 21, {s:14.5, w:800, c:dk ? "#9db1cd" : "#6b7a90", a:"left"}); if (c2 > 0 || !on) D.T(ctx, dt2, x0 + w0 - 16, y0 + 21, {s:14.5, w:800, c:VET, a:"right"}); if (on && t > 13.9) D.T(ctx, "12 dés", A.X(4.45), A.Y(0.46), {s:14, w:800, c:D.MUT, halo:true, a:"left"}); D.T(ctx, "moyenne", A.R, A.B + 27, {s:13, w:700, c:D.MUT, a:"right"}); D.T(ctx, "densité", A.L - 30, A.B + 27, {s:13, w:700, c:D.MUT, a:"left"}); V.end();
      var mo = tot ? so / tot : 0, ec = tot > 1 ? Math.sqrt(Math.max(0, (so2 - so * so / tot) / (tot - 1))) : 0; ro.set(0, D.fx(tot, 0)); ro.set(1, tot ? D.fx(mo, 3) + " (μ = " + D.nz(L.mu, 3) + ")" : "—"); ro.set(2, tot > 1 ? D.fx(ec, 3) : "—"); ro.set(3, D.fx(sm, 3));
      nt(on && t < 7 ? "À chaque lancer, on additionne les " + m + " dés et on divise par " + m + "." : m === 1 ? "m = 1 : la moyenne d'un seul tirage, c'est le tirage lui-même. Les colonnes reproduisent la loi de départ." : "σ/√m = " + D.fx(L.sg, 2) + " / √" + m + " ≈ " + D.fx(sm, 3) + ". " + (sel.value === "d" ? (m < 5 ? "Avec si peu de dés, la cloche est encore approximative." : "Les colonnes suivent de près la cloche de moyenne 3,5.") : m * 0.1 < 5 && sel.value === "b" || sel.value === "a" && m < 60 ? "La loi de départ est très asymétrique : les colonnes penchent encore, augmente m." : "Même partie d'une loi asymétrique, la moyenne suit presque une cloche."), ""); }
    k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { if (tot < cible){ var nb = Math.min(cible - tot, Math.max(1, Math.ceil(dt * (cible - tot > 200 ? 1400 : 120)))), L = LOI[sel.value]; while (nb--) ajoute(tirage(L, +ms.value, Math.floor(Math.random() * 2e9)).s); } else pc += dt; } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 m6-c10-tcl> */
