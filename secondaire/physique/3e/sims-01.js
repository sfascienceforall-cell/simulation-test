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
/* Chapitre 1 · Électrostatique */
(function(){
/* aides de dessin communes à ce chapitre (nov. 2026) : palette SFA, fond, composants de circuit, tracés animés */
var D = SFA.draw, P = D.palette, T = D.text, F = SFA.fmt, PI2 = 6.2832, G = 9.81;
var BG = "#f6f8fc", WC = "#34445c";
function rect(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect&&r) g.roundRect(x,y,w,h,r); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); }
function circ(c,x,y,r,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.arc(x,y,r,0,PI2); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke();} }
function ln(c,a,b,col,w,dash){ D.line(c,a[0],a[1],b[0],b[1],col||WC,w||3,dash); }
/* canvas à hauteur proportionnelle : rd (grand écran), rm (téléphone) */
function mkc(k,rd,rm){ var c=k.canvas(300), b=c.resize; c.resize=function(){ c.ratio=(c.cv.parentNode&&c.cv.parentNode.clientWidth<500)?(rm||rd):rd; b(); }; c.resize(); return c; }
function paper(c,top,bot){ var g=c.ctx; if(top){ var gr=g.createLinearGradient(0,0,0,c.H); gr.addColorStop(0,top); gr.addColorStop(1,bot||top); g.fillStyle=gr; } else g.fillStyle=BG; g.fillRect(0,0,c.W,c.H); }
function fs(c){ return c.W<430?11.5:12.5; }
function lab(c,s,x,y,col,o){ o=o||{}; o.color=col||P.ink; o.size=o.size||fs(c); T(c,s,x,y,o); }
function chip(c,s,x,y,col,o){ o=o||{}; o.color=col||P.ink; o.size=o.size||fs(c); D.label(c,s,x,y,o); }
/* fil (polyligne) et déplacement le long d'un chemin */
function wire(c,pts,col,w){ var g=c.ctx; g.save(); g.strokeStyle=col||WC; g.lineWidth=w||3; g.lineJoin="round"; g.lineCap="round"; g.beginPath(); pts.forEach(function(p,i){ if(i) g.lineTo(p[0],p[1]); else g.moveTo(p[0],p[1]); }); g.stroke(); g.restore(); }
function plen(pts){ var s=0; for(var i=1;i<pts.length;i++) s+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); return s; }
function ppos(pts,s){ for(var i=1;i<pts.length;i++){ var dx=pts[i][0]-pts[i-1][0],dy=pts[i][1]-pts[i-1][1],l=Math.hypot(dx,dy)||1e-6; if(s<=l||i===pts.length-1){ var u=Math.min(1,s/l); return [pts[i-1][0]+dx*u,pts[i-1][1]+dy*u,Math.atan2(dy,dx)]; } s-=l; } return [pts[0][0],pts[0][1],0]; }
function flow(c,pts,ph,n,col,r){ var L=plen(pts); for(var i=0;i<n;i++){ var u=(((i/n+ph)%1)+1)%1, p=ppos(pts,u*L); circ(c,p[0],p[1],r||3,col); } }
function rr(pts){ return pts; }
/* lampe (symbole normalisé) : b = éclat 0..1,3 */
function lamp(c,x,y,r,b,burn){ b=Math.max(0,Math.min(b||0,1.4)); var g=c.ctx, a=Math.min(1,b);
  if(b>0.03) D.glow(c,x,y,r*(2+b*1.6),"#ffc933",Math.min(0.9,0.2+0.5*b));
  var gr=g.createRadialGradient(x-r*0.3,y-r*0.3,r*0.1,x,y,r); gr.addColorStop(0,"rgb(255,"+Math.round(255-4*a)+","+Math.round(255-95*a)+")"); gr.addColorStop(1,"rgb("+Math.round(236+19*a)+","+Math.round(240-34*a)+","+Math.round(246-150*a)+")");
  circ(c,x,y,r,gr,burn?P.red:"#26364d",2.2);
  g.save(); g.strokeStyle=burn?P.red:"#26364d"; g.lineWidth=1.8; g.lineCap="round"; var d=r*0.68; g.beginPath(); g.moveTo(x-d,y-d); g.lineTo(x+d,y+d); g.moveTo(x+d,y-d); g.lineTo(x-d,y+d); g.stroke(); g.restore(); }
/* pile : le trait long (+) est du côté de l'angle 0 ; ang tourne le symbole */
function pile(c,x,y,ang,show){ var g=c.ctx; g.save(); g.translate(x,y); g.rotate(ang||0); rect(c,-16,-22,32,44,BG);
  g.strokeStyle=WC; g.lineCap="round"; g.lineWidth=2.6; g.beginPath(); g.moveTo(5,-16); g.lineTo(5,16); g.stroke();
  g.lineWidth=6; g.beginPath(); g.moveTo(-5,-9); g.lineTo(-5,9); g.stroke(); g.lineWidth=3; g.beginPath(); g.moveTo(-26,0); g.lineTo(-5,0); g.moveTo(5,0); g.lineTo(26,0); g.stroke(); g.restore();
  var ca=Math.cos(ang||0), sa=Math.sin(ang||0); if(show!==false) T(c,"+",x+ca*14+sa*14,y+sa*14-ca*14,{size:14,color:P.red}); }
function meter(c,x,y,sym,col,r){ circ(c,x,y,r||16,"#fff",col||P.ink,2.6); T(c,sym,x,y+1,{size:(r||16)*0.95,color:col||P.ink}); }
/* interrupteur horizontal centré en (x,y) */
function sw(c,x,y,closed,w){ w=w||44; rect(c,x-w/2,y-12,w,24,BG); ln(c,[x-w/2,y],[x-w*0.3,y]); ln(c,[x+w*0.3,y],[x+w/2,y]);
  if(closed) ln(c,[x-w*0.3,y],[x+w*0.3,y]); else ln(c,[x-w*0.3,y],[x+w*0.22,y-w*0.3]); circ(c,x-w*0.3,y,3.4,"#fff",WC,2); circ(c,x+w*0.3,y,3.4,"#fff",WC,2); }
function resis(c,x,y,w,txt,col){ rect(c,x-w/2,y-9,w,18,"#fff",col||WC,2.4,3); if(txt) T(c,txt,x,y+1,{size:11.5,color:col||WC}); }
/* appareil de mesure rectangulaire (afficheur) */
function lcd(c,s,x,y,w,h,col,cap){ D.display(c,s,x,y,{w:w,h:h,color:col||"#13233a",caption:cap}); }
function bar(c,x,y,w,h,u,col,bg){ rect(c,x,y,w,h,bg||"#e4e9f1",null,0,h/2); if(u>0) rect(c,x,y,Math.max(h,w*Math.min(1,u)),h,col||P.acc,null,0,h/2); }
function drag(c,items,hit,onMove,onEnd){ /* gestion simple d'un glisser : items() -> liste de points ; hit(p,item) */ }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
var META_PATCH = {};
function SIM(id,fn){ var m=META[id]; if(!m) throw new Error("meta "+id); m.build=fn; SFA.sim(m); }

var META={};
META["p3-c01-frottement"]={
  id:"p3-c01-frottement", ch:"c01", tag:"Classique",
  titre:"Frotter deux matériaux : qui prend les électrons ?",
  resume:"Choisis deux matériaux et une durée de frottement : compte les électrons transférés et regarde les papiers.",
  but:"Frotte deux matériaux l'un contre l'autre. Observe le sens du transfert d'électrons, les charges obtenues et l'effet sur des bouts de papier.",
  aRetenir:"Le frottement ne crée aucune charge : il arrache des électrons à un matériau et les donne à l'autre. Le matériau qui gagne des électrons devient négatif, celui qui en perd devient positif, et la somme des charges reste nulle.",
  piege:"« Frotter crée de l'électricité » est faux : les charges existaient déjà dans les atomes. Le sens du transfert dépend des deux matériaux (série triboélectrique simplifiée ici).",};
META["p3-c01-deux-boules"]={
  id:"p3-c01-deux-boules", ch:"c01", tag:"Interaction",
  titre:"Deux boules chargées suspendues",
  resume:"Règle le signe et la valeur des deux charges : les fils s'écartent, se rapprochent ou se touchent.",
  but:"Change la charge de chaque boule et l'écart des points d'attache (curseur, ou glisse une boule). Observe l'angle des fils, la distance et la force. Que se passe-t-il quand elles se touchent ?",
  aRetenir:"Charges de même signe : répulsion. Charges de signes contraires : attraction. La force diminue vite quand la distance augmente. Après un contact, les charges se partagent.",
  piege:"La boule la plus chargée n'exerce pas une force plus grande que l'autre : les deux forces ont la même valeur (principe des actions réciproques), même si les charges sont différentes.",};
/* ---------- 1 · Frottement : qui prend les électrons ? ---------- */
var SERIE = ["Fourrure de lapin","Verre","Laine","Soie","Coton","Ballon de baudruche","Polystyrène","PVC (tuyau)","Téflon"];
var SOPT = SERIE.map(function(n,i){ return [i,n]; });
var MATC = ["#efe3d4","#dcebf2","#e9dfe9","#f1e4ee","#f2efe6","#f6d9d9","#eef0f3","#dfe8d6","#e8e8ec"];
function vband(c,x,y,w,h,a,b){ var g=c.ctx, gr=g.createLinearGradient(0,y,0,y+h); gr.addColorStop(0,a); gr.addColorStop(1,b); g.fillStyle=gr; g.fillRect(x,y,w,h); }
/* matériaux dessinés : (x, y) = coin haut gauche ; ph = temps (reflets) */
function matObj(c,i,x,y,w,h,ph){
  var g=c.ctx, j, r=Math.min(h/2,14);
  g.save(); g.lineJoin="round";
  function rr(rad){ g.beginPath(); if(g.roundRect) g.roundRect(x,y,w,h,rad); else g.rect(x,y,w,h); }
  function vgrad(a,b,cc){ var gr=g.createLinearGradient(0,y,0,y+h); gr.addColorStop(0,a); gr.addColorStop(0.5,b); gr.addColorStop(1,cc); return gr; }
  if(i===0){ /* fourrure de lapin */
    rr(r); g.fillStyle=vgrad("#f3e6d3","#dcc3a2","#b89670"); g.fill(); g.strokeStyle="rgba(120,90,60,.45)"; g.lineWidth=1.2;
    for(j=0;j<w*h/90;j++){ var fx=x+4+((j*37.3)%1)*0+((j*53.7)%(w-8)), fy=y+4+((j*29.1)%(h-8)), an=-0.6+((j*7)%5)*0.12; g.beginPath(); g.moveTo(fx,fy); g.lineTo(fx+Math.cos(an)*6,fy+Math.sin(an)*6+2); g.stroke(); }
    g.strokeStyle="rgba(150,115,80,.8)"; g.lineWidth=1.4; for(j=0;j<w;j+=5){ g.beginPath(); g.moveTo(x+j,y+2); g.lineTo(x+j-2,y-4); g.moveTo(x+j,y+h-2); g.lineTo(x+j+2,y+h+4); g.stroke(); } }
  else if(i===1||i===7||i===8){ /* tiges : verre, PVC, téflon */
    var cols=i===1?["rgba(225,242,255,.9)","rgba(170,210,240,.75)","rgba(110,160,210,.85)"]:i===7?["#c7ced8","#8e99a8","#5d6878"]:["#ffffff","#eceef2","#c4c9d2"];
    g.beginPath(); g.ellipse(x+w-h*0.22,y+h/2,h*0.22,h/2,0,0,PI2); g.fillStyle=cols[2]; g.fill();
    g.beginPath(); g.moveTo(x+h*0.22,y); g.lineTo(x+w-h*0.22,y); g.lineTo(x+w-h*0.22,y+h); g.lineTo(x+h*0.22,y+h); g.ellipse(x+h*0.22,y+h/2,h*0.22,h/2,0,Math.PI/2,Math.PI*1.5); g.closePath();
    g.fillStyle=vgrad(cols[0],cols[1],cols[2]); g.fill(); g.strokeStyle=i===1?"rgba(70,120,170,.7)":"rgba(70,80,95,.6)"; g.lineWidth=1.4; g.stroke();
    g.beginPath(); g.ellipse(x+h*0.22,y+h/2,h*0.22,h/2,0,0,PI2); g.fillStyle=i===7?"#4a5463":i===1?"rgba(150,200,240,.8)":"#dde1e7"; g.fill(); g.stroke();
    if(i===7){ g.fillStyle="#2c333d"; g.beginPath(); g.ellipse(x+h*0.22,y+h/2,h*0.13,h*0.34,0,0,PI2); g.fill(); }
    g.fillStyle="rgba(255,255,255,.65)"; g.fillRect(x+h*0.3,y+h*0.16,w-h*0.7,Math.max(2,h*0.1)); }
  else if(i===2){ /* laine tricotée */
    rr(r*0.6); g.fillStyle=vgrad("#d77fa1","#c25d86","#9a3f66"); g.fill(); g.strokeStyle="rgba(255,220,235,.45)"; g.lineWidth=1.6;
    for(var yy=y+6;yy<y+h-3;yy+=8) for(var xx=x+5;xx<x+w-4;xx+=8){ g.beginPath(); g.moveTo(xx,yy); g.lineTo(xx+4,yy+5); g.lineTo(xx+8,yy); g.stroke(); } }
  else if(i===3){ /* soie */
    rr(r*0.6); g.fillStyle=vgrad("#f6e2f2","#e2b8dc","#b985b2"); g.fill(); g.strokeStyle="rgba(255,255,255,.7)"; g.lineWidth=2;
    for(j=0;j<3;j++){ g.beginPath(); for(var u=0;u<=w;u+=6){ var yy2=y+h*(0.25+0.25*j)+Math.sin(u*0.05+ph*1.5+j)*3; if(u) g.lineTo(x+u,yy2); else g.moveTo(x+u,yy2); } g.stroke(); } }
  else if(i===4){ /* coton */
    rr(r*0.5); g.fillStyle=vgrad("#fbf8f0","#efe9da","#d6ceb8"); g.fill(); g.strokeStyle="rgba(160,150,120,.28)"; g.lineWidth=1;
    for(j=x+3;j<x+w;j+=4){ g.beginPath(); g.moveTo(j,y+1); g.lineTo(j,y+h-1); g.stroke(); } for(j=y+3;j<y+h;j+=4){ g.beginPath(); g.moveTo(x+1,j); g.lineTo(x+w-1,j); g.stroke(); } }
  else if(i===5){ /* ballon de baudruche */
    g.beginPath(); g.ellipse(x+w*0.48,y+h/2,w*0.46,h/2,0,0,PI2); var gr=g.createRadialGradient(x+w*0.35,y+h*0.25,h*0.05,x+w*0.48,y+h/2,w*0.5); gr.addColorStop(0,"#ffd0d0"); gr.addColorStop(0.3,"#f0566a"); gr.addColorStop(1,"#a21c33"); g.fillStyle=gr; g.fill();
    g.fillStyle="#a21c33"; g.beginPath(); g.moveTo(x+w*0.94,y+h/2); g.lineTo(x+w,y+h/2-6); g.lineTo(x+w,y+h/2+6); g.closePath(); g.fill();
    g.fillStyle="rgba(255,255,255,.6)"; g.beginPath(); g.ellipse(x+w*0.3,y+h*0.26,w*0.1,h*0.08,-0.2,0,PI2); g.fill(); }
  else { /* polystyrène */
    rr(4); g.fillStyle=vgrad("#ffffff","#f1f3f6","#d9dde4"); g.fill(); g.strokeStyle="#b7bfcb"; g.lineWidth=1.2; g.stroke(); g.fillStyle="rgba(170,180,195,.35)";
    for(j=0;j<w*h/60;j++){ g.beginPath(); g.arc(x+4+((j*41.7)%(w-8)),y+4+((j*23.3)%(h-8)),2.2,0,PI2); g.fill(); } }
  g.restore();
}
/* main qui tient le morceau A (vue de face) : (x, y) = milieu du bord supérieur */
function handA(c,x,y,w,hA,tilt){
  var g=c.ctx; g.save(); g.lineCap="round"; g.lineJoin="round";
  var sx=x+Math.min(140,w*0.7)+tilt, sy=-30; var gr=g.createLinearGradient(sx-22,0,sx+22,0); gr.addColorStop(0,"#2a5fb8"); gr.addColorStop(1,"#1d4690");
  g.strokeStyle=gr; g.lineWidth=40; g.beginPath(); g.moveTo(sx,sy); g.quadraticCurveTo(sx-10,(sy+y)/2,x+6,y-30); g.stroke();
  g.strokeStyle="#183c7a"; g.lineWidth=36; g.lineCap="butt"; g.beginPath(); g.moveTo(x+8,y-34); g.lineTo(x+4,y-24); g.stroke(); g.lineCap="round";
  var sk=g.createLinearGradient(0,y-24,0,y+hA*0.5); sk.addColorStop(0,"#f6d2ae"); sk.addColorStop(1,"#e2ad80");
  g.fillStyle=sk; g.beginPath(); g.ellipse(x,y-10,Math.min(w*0.32,34),15,0,0,PI2); g.fill();
  for(var f=0;f<4;f++){ var fx=x-Math.min(w*0.26,27)+f*Math.min(w*0.17,18); g.beginPath(); if(g.roundRect) g.roundRect(fx-5,y-12,10,hA*0.55+8,5); else g.rect(fx-5,y-12,10,hA*0.55+8); g.fill(); g.strokeStyle="rgba(150,90,50,.35)"; g.lineWidth=1; g.stroke(); }
  g.beginPath(); g.ellipse(x+Math.min(w*0.34,36),y-6,7,12,-0.6,0,PI2); g.fill();
  g.restore();
}
SIM("p3-c01-frottement", function(k,S){
  var c = mkc(k,0.86,1.15);
  var A = k.select("Matériau A (celui qui frotte)", SOPT, 0);
  var B = k.select("Matériau B (celui qui est frotté)", SOPT, 7);
  var t = k.slider("Durée du frottement", 0, 10, 0.5, 4, "s");
  k.button("Frotter (rejouer)", function(){ cur = 0; }, true);
  var ro = k.readouts(["Électrons transférés","Charge de A","Charge de B","Total A + B"]);
  var nt = k.note("", "");
  var cur = 0, ph = 0, ax = 0, dragA = false, px0 = 0, el = [], bits = [0.9,0.4,1,0.6,0.3,0.8,0.5,1,0.7,0.55,0.95,0.35], sparks = [];
  var lp = k.loop(function(dt){
    ph += dt; var d = t.value - cur, rub = Math.abs(d) > 1e-3;
    cur += Math.sign(d) * Math.min(Math.abs(d), dt * 2.5);
    var a = +A.value, b = +B.value, sp = a === b ? 0 : (Math.abs(a - b) / 8) * 26;
    if ((rub || dragA) && sp > 0 && Math.random() < sp * dt) el.push({u:0, x:Math.random(), h:0.6 + Math.random() * 0.6});
    if ((rub || dragA) && Math.random() < dt * 14) sparks.push({x:Math.random(), t:0});
    el.forEach(function(e){ e.u += dt * 1.3; }); el = el.filter(function(e){ return e.u < 1; });
    sparks.forEach(function(s){ s.t += dt; }); sparks = sparks.filter(function(s){ return s.t < 0.35; });
    if (rub) ax = Math.sin(ph * 10) * 0.16 * c.W; else if (!dragA) ax *= 0.85;
    k.redraw();
  });
  lp.play();
  c.pointer(function(ty,p){
    if (ty === "down"){ dragA = p.y < c.H * 0.5; px0 = p.x; }
    else if (ty === "drag" && dragA){ var dx = p.x - px0; px0 = p.x; ax = clamp(p.x - c.W / 2, -c.W * 0.28, c.W * 0.28); t.set(Math.min(10, t.value + Math.abs(dx) * 0.012)); cur = t.value; }
    else if (ty === "up"){ dragA = false; }
  });
  k.draw(function(){
    var W = c.W, H = c.H, f = fs(c), g = c.ctx;
    var a = +A.value, b = +B.value, dlt = Math.abs(a - b);
    var frac = (dlt / 8) * (1 - Math.exp(-cur / 2.5)), N = frac * 5e10, q = N * 1.602e-10;
    /* neg > 0 : B gagne les électrons → B négatif, A positif (correction du signe, nov. 2026) */
    var neg = a === b ? 0 : (b > a ? 1 : -1), qa = neg * q, qb = -neg * q, n = Math.min(10, Math.round(frac * 16));
    /* décor : mur de classe, tableau, table en bois */
    paper(c, "#e9eef5", "#dbe3ee");
    rect(c, W * 0.55, H * 0.04, W * 0.42, H * 0.2, "#2f4a3e", "#7a5a3a", 5, 4);
    T(c, "e⁻  →", W * 0.66, H * 0.1, {size: 15, color: "rgba(255,255,255,.75)", weight: 700}); T(c, "+ / −", W * 0.84, H * 0.16, {size: 14, color: "rgba(255,255,255,.6)", weight: 700});
    var tab = H * 0.88; vband(c, 0, tab, W, H - tab, "#c08a56", "#8e5f35"); rect(c, 0, tab, W, 5, "#d9a774");
    g.save(); g.strokeStyle = "rgba(90,55,25,.25)"; g.lineWidth = 1; for (var wv = 0; wv < 4; wv++){ g.beginPath(); for (var xx = 0; xx <= W; xx += 10) g.lineTo(xx, tab + 12 + wv * 8 + Math.sin(xx * 0.03 + wv) * 2); g.stroke(); } g.restore();
    /* B posé sur deux cales, A tenu à la main */
    var bx0 = W * 0.06, bw0 = W * 0.88, bh = H * 0.17, by0 = H * 0.52, aw = W * 0.38, ah = H * 0.13, axp = clamp(W / 2 + ax - aw / 2, 2, W - aw - 2);
    [bx0 + bw0 * 0.15, bx0 + bw0 * 0.85].forEach(function(x){ rect(c, x - 16, by0 + bh - 2, 32, tab - by0 - bh + 2, "#a8784a", "#7a5230", 1.5, 3); });
    /* papiers attirés par B quand il est chargé */
    var lift = Math.min(1, q / 3.5), top = by0 + bh;
    for (var i = 0; i < 12; i++){ var bx = bx0 + 40 + i * (bw0 - 80) / 11, up = lift * bits[i] * (tab - top - 12) * (neg ? 1 : 0), wob = Math.sin(ph * 6 + i) * 1.5 * (up > 2 ? 1 : 0);
      g.save(); g.fillStyle = "rgba(60,40,20,.18)"; g.beginPath(); g.ellipse(bx, tab + 1, 7, 2, 0, 0, PI2); g.fill(); g.translate(bx, tab - 4 - up + wob); g.rotate(up > 2 ? Math.sin(ph * 4 + i * 2) * 0.4 : (i % 3 - 1) * 0.3); rect(c, -7, -3, 14, 6, "#fffef8", "#a9b2bf", 1, 1); g.restore(); }
    T(c, "petits papiers", W - 10, tab + 18, {size: f - 1.5, color: "#fff", align: "right", weight: 800});
    function glowQ(x, y, w, h, qv){ if (Math.abs(qv) < 0.05) return; g.save(); g.shadowColor = qv > 0 ? "rgba(224,80,60,.55)" : "rgba(47,107,220,.55)"; g.shadowBlur = 8 + 10 * Math.min(1, Math.abs(qv) / 6); rect(c, x + 4, y + 4, w - 8, h - 8, qv > 0 ? "rgba(224,80,60,.15)" : "rgba(47,107,220,.15)", null, 0, 10); g.restore(); }
    glowQ(bx0, by0, bw0, bh, qb);
    matObj(c, b, bx0, by0, bw0, bh, ph);
    T(c, SERIE[b], bx0 + bw0 / 2, by0 + bh * 0.62, {size: f + 1.5, color: "#1d2b44", halo: "rgba(255,255,255,.85)"});
    /* charges en excès : électrons (−) sur celui qui gagne, + sur celui qui perd */
    function charges(x, y, w, sign, cnt){ cnt = Math.min(cnt, Math.floor((w - 36) / 15) + 1); var stp = (w - 36) / Math.max(1, Math.min(9, Math.floor((w - 36) / 15))); for (var j = 0; j < cnt; j++){ var X = x + 18 + j * stp; if (sign < 0){ circ(c, X, y, 6, "#2f6bdc", "#fff", 1.6); T(c, "−", X, y, {size: 12, color: "#fff"}); } else { circ(c, X, y, 6.5, "#fff", P.red, 1.6); T(c, "+", X, y + 0.5, {size: 13, color: P.red, weight: 800}); } } }
    var ox = axp;
    if (neg){ charges(neg > 0 ? ox : bx0 + 6, by0 + 12, neg > 0 ? aw : bw0 - 12, neg > 0 ? -1 : 1, n); }
    /* électrons qui sautent d'un matériau à l'autre */
    if (neg){ el.forEach(function(e){ var x = ox + 16 + e.x * (aw - 32), yA = by0 - ah * 0.45, yB = by0 + bh * 0.45, u = e.u, y = neg > 0 ? yA + (yB - yA) * u : yB + (yA - yB) * u, xo = Math.sin(u * Math.PI) * 18 * e.h;
      circ(c, x + xo, y, 5.5, "#2f6bdc", "#fff", 1.4); T(c, "−", x + xo, y, {size: 11, color: "#fff"}); }); }
    glowQ(axp, by0 - ah, aw, ah, qa);
    matObj(c, a, axp, by0 - ah, aw, ah, ph);
    if (neg){ charges(neg > 0 ? axp : axp, by0 - ah + 12, aw, neg > 0 ? 1 : -1, n); }
    sparks.forEach(function(s){ var sx = axp + 10 + s.x * (aw - 20), sy = by0, r2 = 3 + 9 * s.t; g.save(); g.globalAlpha = 1 - s.t / 0.35; g.strokeStyle = "#f4c542"; g.lineWidth = 1.6; for (var k2 = 0; k2 < 4; k2++){ var an = k2 * Math.PI / 4 + s.x * 3; g.beginPath(); g.moveTo(sx + Math.cos(an) * r2 * 0.3, sy + Math.sin(an) * r2 * 0.3); g.lineTo(sx + Math.cos(an) * r2, sy + Math.sin(an) * r2); g.stroke(); } g.restore(); });
    handA(c, axp + aw / 2, by0 - ah, aw, ah, -ax * 0.25);
    T(c, SERIE[a], axp + aw / 2, by0 - ah * 0.3, {size: f, color: "#1d2b44", halo: "rgba(255,255,255,.85)"});
    chip(c, "A : " + F(qa, 2) + " nC", clamp(axp + aw + 46, 50, W - 50), by0 - ah * 0.5, qa > 0.01 ? P.red : qa < -0.01 ? P.acc : P.grey);
    chip(c, "B : " + F(qb, 2) + " nC", W / 2, by0 + bh + 14, qb > 0.01 ? P.red : qb < -0.01 ? P.acc : P.grey);
    if (neg && q > 0.05) chip(c, "les électrons passent vers : " + SERIE[neg > 0 ? b : a].split(" (")[0], W * 0.28, H * 0.06, P.amber, {size: f});
    else chip(c, "Attrape A et frotte-le sur B", W * 0.28, H * 0.06, P.grey, {size: f});
    ro.set(0, N < 1 ? "0" : S.sci(N, 2)); ro.set(1, F(qa, 2) + " nC"); ro.set(2, F(qb, 2) + " nC"); ro.set(3, "0 nC");
    if (a === b) nt.set("Même matériau : aucun transfert (valeurs : ordres de grandeur, modèle simplifié).", "warn");
    else nt.set("<b>" + SERIE[neg > 0 ? b : a] + "</b> gagne des électrons et devient négatif ; <b>" + SERIE[neg > 0 ? a : b] + "</b> en perd et devient positif. Plus les deux matériaux sont éloignés dans la série, plus le transfert est grand. Total des charges : toujours 0.", "ok");
  });
});

/* ---------- 2 · Deux boules suspendues (schéma 2D plat) ---------- */
SIM("p3-c01-deux-boules", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*0.9); }, function(w){ return Math.round(w*1.32); });
  S.studioDark(c, {"rgba(255,255,255,.35)":"rgba(255,255,255,.35)", "rgba(255,255,255,0)":"rgba(255,255,255,0)"});   /* studio : le reflet des boules reste un reflet clair */
  function user(){ dm.stop(); }
  var q1 = k.slider("Charge boule 1", -100, 100, 2.5, 60, "nC", user);
  var q2 = k.slider("Charge boule 2", -100, 100, 2.5, 60, "nC", user);
  var sp = k.slider("Écart des points d'attache", 6, 20, 1, 10, "cm", user);
  var ro = k.readouts(["Angle d'un fil","Distance entre les boules","Force électrique"]);
  var tg = 0, tgs = [5,7,9,11,13];
  function newTg(){ tg = tgs[Math.floor(Math.random() * tgs.length)]; }
  function share(){ var m = (q1.value + q2.value) / 2; st.shq=[q1.value,q2.value,m]; st.shT=2.5; q1.set(m); q2.set(m); }
  k.button("Partager les charges (contact)", function(){ user(); share(); });
  k.button("Défi : règle l'angle", function(){ user(); newTg(); q1.set(0); q2.set(0); });
  var dm = X.demo(k, function(){ q1.set(60); q2.set(60); sp.set(10); st.th=0; st.w=0; st.tc=0; });
  var nt = k.note("", "");
  var KK = 9e9, Mg = 0.0005 * 9.81, L = 0.30, RB = 0.0225, Dm = 2 * RB;
  function solve(a, b, s0){
    var qq = KK * Math.abs(a * b) * 1e-18, rep = a * b > 0, sg = rep ? 1 : -1;
    if (a * b === 0) return {th:(a !== 0 || b !== 0) ? -0.017 : 0, d:s0, F:0, neutral:true};
    for (var th = 0.0005; th < 1.45; th += 0.0005){
      var d = s0 + sg * 2 * L * Math.sin(th);
      if (sg < 0 && d <= Dm) return {contact:true, th:-Math.asin((s0 - Dm) / (2 * L)), d:Dm, F:qq / (Dm * Dm)};
      if (Mg * Math.tan(th) - qq / (d * d) >= 0) return {th:sg * th, d:d, F:qq / (d * d)};
    }
    var dd = s0 + sg * 2 * L * Math.sin(1.45); return {th:sg * 1.45, d:dd, F:qq / (dd * dd), lim:true};
  }
  var st = {t:0, th:0, w:0, dph:-1, shT:0, shq:null, drag:null, tc:0, balls:null, cap:0, sc:900};
  var CAPS = ["même signe : les boules se repoussent","on rapproche les points d'attache : la force augmente","signes contraires : elles s'attirent","contact : les charges se partagent"];
  c.pointer(function(ty,p){
    var b=st.balls;
    if (ty==="down" && b){ for (var i=0;i<2;i++) if (Math.hypot(p.x-b[i][0],p.y-b[i][1])<b[i][2]+16){ st.drag={x:p.x,side:i?1:-1,s0:sp.value}; user(); } }
    else if (ty==="drag" && st.drag){ var px=(p.x-st.drag.x)/st.sc; sp.set(Math.round(X.cl(st.drag.s0+st.drag.side*2*px*100,6,20))); k.redraw(); }
    else if (ty==="up") st.drag=null;
    if (ty==="move"){ var on=b&&(Math.hypot(p.x-b[0][0],p.y-b[0][1])<b[0][2]+16||Math.hypot(p.x-b[1][0],p.y-b[1][1])<b[1][2]+16); c.cv.style.cursor=on?"ew-resize":"default"; } });
  var lp = k.loop(function(dt){ st.t+=dt;
    if (dm.on){ dm.t+=dt; var T0=dm.t%21;
      var ph = T0<6?0 : T0<11?1 : T0<20.5?2 : 3;
      if (ph===0){ q1.set(60); q2.set(60); sp.set(10); st.cap=0; }
      else if (ph===1){ sp.set(Math.max(6,Math.round(10-(T0-6)*1.4))); st.cap=1; }
      else if (ph===2 && st.dph!==2){ sp.set(10); q2.set(-40); st.cap=2; }
      else if (ph===3){ q1.set(60); q2.set(60); }
      st.dph=ph; }
    var r=solve(q1.value,q2.value,sp.value/100), om=Math.sqrt(9.81/L);
    var acc=-om*om*(st.th-r.th)-2*0.16*om*st.w; st.w+=acc*dt; st.th+=st.w*dt;
    if (r.contact && st.th<r.th){ st.th=r.th; st.w=0; }
    if (r.contact && Math.abs(st.th-r.th)<0.002){ st.tc+=dt; if (st.tc>1.5){ share(); st.tc=0; if (dm.on) st.cap=3; } } else st.tc=0; if (st.shT>0) st.shT-=dt;
    k.redraw(); }); lp.play();
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, a=q1.value, b=q2.value, s0=sp.value/100, r=solve(a,b,s0), th=st.th;
    X.flatBg(ctx,W,H);
    /* en-tête : force (grande), angle à droite, phrase clé */
    var hh = mob? 66 : 70, eq=Math.abs(r.th)*180/Math.PI;
    var angTxt = r.neutral&&(a!==0||b!==0) ? "≈ 1°" : (r.contact?"contact":X.fx(eq,1)+"°");
    var fTxt = r.F>0 ? X.sig(r.F*1e3,2)+" mN" : (r.neutral&&(a!==0||b!==0) ? "très faible" : "0 mN");
    var sub;
    if (st.shT>0 && st.shq) sub = "contact : chacune garde ("+F(st.shq[0],1)+" + ("+F(st.shq[1],1)+")) / 2 = "+F(st.shq[2],2)+" nC";
    else if (r.contact) sub = "les boules se touchent";
    else if (dm.on) sub = CAPS[st.cap];
    else if (tg){ var okt=!r.neutral&&!r.contact&&Math.abs(eq-tg)<=1; sub = (okt?"défi réussi : ":"défi : obtiens ")+tg+"° (à 1° près)"; }
    else if (a===0&&b===0) sub = "deux boules neutres : aucune force";
    else if (r.neutral) sub = "une boule neutre : à peine attirée";
    else sub = r.th>=0 ? "même signe : répulsion" : "signes contraires : attraction";
    X.head(ctx,10,8,W-20,hh,"F = "+fTxt,sub,{right:["θ = "+angTxt,C.violet],s:mob?24:28});
    /* géométrie (en mètres → pixels) */
    var top = hh+46, bot = mob? 64 : 96;
    var sc = Math.min((H-top-bot)/(L+RB+0.02), W*0.92/0.46); st.sc=sc;
    var cx = W/2, y0 = top;
    var ax1=cx-s0/2*sc, ax2=cx+s0/2*sc, rep=r.th>=0;
    var bx1=ax1-L*Math.sin(th)*sc, bx2=ax2+L*Math.sin(th)*sc, by=y0+L*Math.cos(th)*sc, R=RB*sc;
    /* support hachuré */
    X.hatch(ctx,cx-Math.min(W*0.36,0.17*sc),cx+Math.min(W*0.36,0.17*sc),y0);
    /* verticales et fils */
    ctx.save(); ctx.setLineDash([4,5]); ctx.strokeStyle="rgba(120,135,155,.6)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(ax1,y0); ctx.lineTo(ax1,y0+L*sc*1.04); ctx.moveTo(ax2,y0); ctx.lineTo(ax2,y0+L*sc*1.04); ctx.stroke(); ctx.restore();
    ctx.strokeStyle=C.line; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(ax1,y0); ctx.lineTo(bx1,by); ctx.moveTo(ax2,y0); ctx.lineTo(bx2,by); ctx.stroke();
    [ax1,ax2].forEach(function(x){ ctx.fillStyle=C.line; ctx.beginPath(); ctx.arc(x,y0,3,0,6.283); ctx.fill(); });
    /* angle */
    var adeg=Math.abs(th)*180/Math.PI;
    if (adeg>0.8){ var ra=Math.min(L*sc*0.32,70); ctx.strokeStyle=C.violet; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(ax1,y0,ra,Math.PI/2,Math.PI/2+th,th<0); ctx.stroke();
      var la=Math.PI/2+th/2, lx=ax1+Math.cos(la)*(ra+16), ly=y0+Math.sin(la)*(ra+16); X.T(ctx,"θ",lx+(rep?-4:4),ly,{s:15,w:800,c:C.violet,halo:true}); }
    /* forces électriques (mêmes valeurs, sens opposés) */
    if (r.F>0){ var len=R+X.cl(18+Math.sqrt(r.F*1e3)*46,24,96), o=rep?1:-1;
      if (rep) len=Math.max(R+14,Math.min(len,Math.min(bx1,W-bx2)-10));   /* la flèche reste dans le cadre */
      X.arrow(ctx,bx1,by,bx1-o*len,by,C.green,3.2); X.arrow(ctx,bx2,by,bx2+o*len,by,C.green,3.2);
      var l1x=X.cl(bx1-o*len*0.62,22,W-22), l2x=X.cl(bx2+o*len*0.62,22,W-22);
      X.T(ctx,"F₂→₁",l1x,by-R-12,{s:14,w:800,c:C.green,halo:true}); X.T(ctx,"F₁→₂",l2x,by-R-12,{s:14,w:800,c:C.green,halo:true}); }
    /* boules */
    function ballAt(x,q){ var col=q>0?"#c8402e":q<0?"#1f5fa8":"#aab3bf";
      ctx.save(); ctx.fillStyle=col; ctx.beginPath(); ctx.arc(x,by,R,0,6.283); ctx.fill(); var g=ctx.createRadialGradient(x-R*0.35,by-R*0.4,R*0.1,x,by,R); g.addColorStop(0,"rgba(255,255,255,.35)"); g.addColorStop(1,"rgba(255,255,255,0)"); ctx.fillStyle=g; ctx.fill(); ctx.restore();
      var sg=q>0?"+":q<0?"−":"0"; X.T(ctx,sg,x,by+1,{s:Math.max(14,R*1.15),w:800,c:"#fff"});
      var lt=(q>0?"+":q<0?"−":"")+F(Math.abs(q),1)+" nC", lx=x, la="center";
      if (Math.abs(bx2-bx1) < X.tw(ctx,lt,12,700)+10){ var mid=(bx1+bx2)/2; if (x<mid){ lx=mid-5; la="right"; } else { lx=mid+5; la="left"; } }
      X.T(ctx,lt,lx,by+R+14,{s:12,w:700,c:q>0?"#9b2c1e":q<0?"#174a85":C.muted,a:la,halo:true}); }
    ballAt(bx1,a); ballAt(bx2,b); st.balls=[[bx1,by,R],[bx2,by,R]];
    /* cote : distance entre centres */
    var dy = by+R+36; X.dim(ctx,Math.min(bx1,bx2),dy,Math.max(bx1,bx2),dy,"d = "+X.fx(r.d*100,1)+" cm",{dy:14,s:14});
    /* légende */
    X.T(ctx,"fils de 30 cm · boules de 0,5 g, 4,5 cm de diamètre",W/2,H-(mob?30:16),{s:12,w:600,c:C.muted});
    if (mob && !dm.on) X.T(ctx,"glisse une boule pour changer l'écart",W/2,H-12,{s:12,w:600,c:C.muted});
    else if (!dm.on && !mob) X.T(ctx,"glisse une boule",W-12,top-18,{s:12,w:600,c:C.muted,a:"right"});
    ro.set(0, angTxt); ro.set(1, X.fx(r.d * 100, 1) + " cm"); ro.set(2, r.F > 0 ? X.sig(r.F * 1e3, 2) + " mN" : "0");
    if (r.neutral && (a !== 0 || b !== 0)){ ro.set(2, "très faible"); }
    if (a === 0 && b === 0) nt.set("Les deux boules sont neutres : aucune force.", "");
    else if (r.neutral) nt.set("Une boule neutre est tout de même un peu attirée par la boule chargée (polarisation, voir la simulation 4). Ici elle est dessinée à peine attirée, sans calcul.", "warn");
    else if (r.contact) nt.set("<b>Contact !</b> Les boules attirées se touchent : les charges se partagent. Chacune porte alors (q₁ + q₂)/2" + ((a + b) === 0 ? " = 0 : elles se neutralisent." : " = " + F((a + b) / 2, 2) + " nC, de même signe : elles se repoussent."), "warn");
    else if (r.lim) nt.set("Fils presque horizontaux : la répulsion est très forte.", "warn");
    else if (tg){ nt.set(Math.abs(eq - tg) <= 1 ? "<b>Défi réussi !</b> " + F(eq, 1) + "° pour " + F(a, 1) + " nC et " + F(b, 1) + " nC." : "Défi : obtiens " + tg + "° (±1°) avec des charges de même signe. Actuellement " + F(eq, 1) + "°.", Math.abs(eq - tg) <= 1 ? "ok" : "warn"); }
    else nt.set((rep ? "Même signe : <b>répulsion</b>." : "Signes contraires : <b>attraction</b>.") + " Les deux forces ont la même valeur (" + X.sig(r.F*1e3,2) + " mN), même si les charges sont différentes. Plus les boules sont proches, plus la force est grande.", "ok");
  });
});

/* ---------- 3 · Électroscope ---------- */
/* <v8 p3-c01-electroscope> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : tous les électrons mobiles du métal sont dessinés ; on les voit monter vers la tige, passer dessus, revenir de la terre */
var H = 600, CP = "#c8372d", CM = "#1f5fbf", CF = "#d9650f", AM = 46;
SFA.sim({
  id:"p3-c01-electroscope", ch:"c01", tag:"Mesure",
  titre:"L'électroscope à feuilles",
  resume:"Approche une tige chargée, touche le pommeau, relie à la terre : suis les électrons et l'écartement des feuilles.",
  but:"Glisse la tige vers le pommeau sans le toucher, puis jusqu'au contact. Clique sur la pince verte pour relier le métal à la terre. Compte les + et les − sur le pommeau et sur les feuilles.",
  aRetenir:"Sans contact, la tige attire ou repousse les électrons mobiles du métal (influence) : l'électroscope reste neutre au total, mais ses deux feuilles portent la même charge et se repoussent. Avec un contact, il garde une charge du même signe que la tige. Relié à la terre, il se décharge ; relié à la terre pendant que la tige est proche, il se charge du signe contraire (si on retire la pince avant la tige).",
  piege:"Des feuilles écartées ne disent pas le signe de la charge ! Pour le connaître, il faut voir si l'écartement augmente ou diminue quand on approche un objet de signe connu. (Modèle simplifié : chaque signe dessiné représente des milliards de charges, et la répartition est schématique.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, drag = false, E = [], flash = 0, Q = 0, dd = 12, th = 0, colle = false, vise = null;
    var qr = k.slider("Charge de la tige", -4, 4, 0.5, 3, "", function(){ stop(); }), dist = k.slider("Distance tige – pommeau", 0, 12, 0.5, 12, "cm", function(){ stop(); vise = null; }), terre = k.toggle("Relier le pommeau à la terre", false, function(){ stop(1); });
    k.button("Approcher / éloigner la tige", function(){ stop(); vise = dist.value > 6 ? 1.5 : 12; }, true);
    k.button("Toucher le pommeau", function(){ stop(); vise = 0; });
    k.button("Tout remettre à zéro", function(){ stop(); Q = 0; qr.set(3); dist.set(12); dd = 12; terre.set(false); vise = null; E = []; });
    var demo = D.demo(k, function(){ E = []; drive(0); }), ro = k.readouts(["Charge totale", "Pommeau", "Chaque feuille", "Angle entre les feuilles"]), nt = D.note(k);
    function r5(x){ return Math.round(x * 2) / 2; } function rd(x){ return x < 0 ? -Math.round(-x) : Math.round(x); }
    function stop(z){ if (demo.on){ qr.set(r5(qr.value)); dist.set(r5(Math.min(12, dd))); dd = +dist.value; if (!z) terre.set(false); Q = r5(Q); } demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo ---- */
    function drive(t){ dd = va(t, [[0.3, 12], [2.5, 1.5], [8, 1.5], [9.7, 12], [10.9, 12], [12.3, 0], [14.7, 0], [17.3, 24], [20.4, 24], [22.2, 1.5], [26.5, 1.5], [28, 12]]); var tc = t >= 12.3 && t < 18.9; if (tc && !Q) flash = 1; Q = tc ? 1.5 : 0; qr.set(t >= 12.3 && t < 17.6 ? 1.5 : 3); dist.set(Math.min(12, dd)); terre.set(t > 18.5 && t < 20.3); colle = t >= 12.3 && t < 14.8; }
    var TI = [[0, "Pourquoi les feuilles s'ouvrent-elles ?"],
      [3.4, [["Des électrons montent", CM], [" vers la tige"]], ["il en manque en bas : les deux feuilles sont +", "en bas, les deux feuilles sont +"]],
      [8, "La tige s'éloigne : tout retombe"],
      [11.6, "On touche avec la tige"],
      [13.1, [["3 électrons", CM], [" sont partis"]], ["sans la tige, les feuilles restent ouvertes", "les feuilles restent ouvertes"]],
      [18.4, "Relié à la terre : déchargé", ["les électrons qui manquaient reviennent", "les électrons reviennent"]],
      [22.2, [["Même signe : "], ["elles se repoussent", CF]], ["voilà pourquoi les feuilles s'ouvrent, même sans contact", "voilà pourquoi elles s'ouvrent"]]];
    /* ---- modèle : influence ID, 70 % de la charge totale sur les feuilles ; un signe = 0,5 unité ---- */
    function etat(){ var q = +qr.value, s = q < 0 ? -1 : 1, ID = 0.8 * Math.abs(q) * Math.max(0, 1 / (1 + Math.pow(dd / 4, 2)) - 0.1) / 0.9; if (terre.value && !(demo.on && dd > 12)) Q = D.clamp(-s * ID / 0.7, -3, 3); var leaf = 0.7 * Q + s * ID; if (Math.abs(leaf) < 0.02) leaf = 0; var QN = rd(Q / 0.5), nL = D.clamp(rd(leaf), -5, 5); return {q:q, s:s, leaf:leaf, QN:QN, nL:nL, nC:QN - 2 * nL, th:leaf ? AM * (1 - Math.exp(-Math.abs(leaf) / 2)) : 0}; }
    function contact(){ var q = +qr.value, n; if (!q) return; n = D.clamp(r5((Q + q) / 2), -3, 3); qr.set(D.clamp(Q + q - n, -4, 4)); Q = n; flash = 1; }
    /* ---- gestes ---- */
    c.pointer(function(type, pt){ var p = V.pt(pt), g = G, hr = g.tx != null && p.x > g.tx - 26 && Math.abs(p.y - g.ky) < 30, ht = g.cl && Math.hypot(p.x - g.cl[0], p.y - g.cl[1]) < 30;
      if (type === "move"){ c.cv.style.cursor = hr ? "ew-resize" : ht ? "pointer" : "default"; return; }
      if (type === "down"){ if (ht && !hr){ var v = terre.value; stop(1); terre.set(!v); k.redraw(); } else if (hr){ stop(); drag = true; G.off = p.x - g.tx; vise = null; } }
      if (type === "drag" && drag){ dist.set(D.clamp(r5((p.x - G.off - g.x0) / g.px), 0, 12)); } if (type === "up") drag = false; });
    /* ---- électrons : chacun suit le métal, z = 1 bout d'une feuille, 0 attache, −1 bas du pommeau, −2 sa place sur le pommeau, −3 sortie ---- */
    function range(e, dt){ var w = {L:5 - e.nL, R:5 - e.nL, C:6 - e.nC}, n = {L:[], R:[], C:[]}, ext = colle || terre.value || flash > 0; E.forEach(function(x){ if (n[x.r]) n[x.r].push(x); });
      ["L", "R", "C"].forEach(function(r){ while (n[r].length > w[r]){ var x = n[r].pop(), o = ["C", "L", "R"].filter(function(j){ return j !== r && n[j].length < w[j]; })[0]; x.r = o || "O"; if (o) n[o].push(x); } });
      ["L", "R", "C"].forEach(function(r){ while (n[r].length < w[r]){ var x = {r:r, z:ext ? -3 : null, sd:r === "L" ? -1 : 1, x:0, y:0}; E.push(x); n[r].push(x); } n[r].forEach(function(x, i){ x.i = i; x.n = n[r].length; }); });
      E = E.filter(function(x){ var zt = x.r === "C" ? -2 : x.r === "O" ? -3.01 : SL(x), v = dt * 2.6; if (x.z == null){ x.z = zt; if (x.r !== "C") x.sd = x.r === "L" ? -1 : 1; } var sd = x.r === "L" ? -1 : x.r === "R" ? 1 : x.sd; if (sd !== x.sd){ if (x.z > 0) zt = -0.01; else x.sd = sd; } x.z += D.clamp(zt - x.z, -v, v); return !(x.r === "O" && (x.z <= -3 || !ext)); }); }
    function SL(x){ return x.i < 5 ? 0.2 + x.i * 0.18 : 0.29 + (x.i - 5) * 0.165; }
    function signe(ctx, x, y, r, s, a){ D.raw(ctx, function(){ ctx.save(); if (a != null) ctx.globalAlpha *= a; ctx.lineCap = "round"; D.disc(ctx, x, y, r, s > 0 ? "#ffffff" : CM); ctx.strokeStyle = s > 0 ? CP : "#ffffff"; ctx.lineWidth = s > 0 ? 1.5 : 1; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.lineWidth = Math.max(1.6, r * 0.32); ctx.beginPath(); ctx.moveTo(x - r * 0.52, y); ctx.lineTo(x + r * 0.52, y); if (s > 0){ ctx.moveTo(x, y - r * 0.52); ctx.lineTo(x, y + r * 0.52); } ctx.stroke(); ctx.restore(); }); }
    /* ---- image ---- */
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, e = etat(), h = D.titre(t, TI), i, sg;
      th += (e.th - th) * Math.min(1, dt * 7); range(e, dt);
      var hw = Math.min(W * 0.335, 178), cx = mob ? W * 0.455 : W * 0.45, R = mob ? 33 : 38, ky = mob ? 140 : 142, yb = 560, ys = 246, yc = 214, yl = 268, L = Math.min(208, (hw - 20) / Math.sin(AM * Math.PI / 180)), rs = mob ? 5.2 : 6, ww = mob ? 25 : 29, a0 = th * Math.PI / 180;
      var x0 = cx + R + 3, px = (W - 62 - x0) / 12, tx = x0 + dd * px; G.x0 = x0; G.px = px; G.tx = tx; G.ky = ky;
      if (on && !h[2]){ var B = typeof h[1] === "string" ? [[h[1]]] : h[1], bs = mob ? 23 : 27; D.head(ctx, W, "", ""); while (bs > 15 && D.segW(ctx, B, bs) > W - 46) bs -= 0.5; ctx.save(); ctx.globalAlpha = t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.25); D.seg(ctx, B, 24, 46.5, bs, "left"); ctx.restore(); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.25)); else D.head(ctx, W, terre.value && !e.leaf ? [["Relié à la terre", D.GREEN], [" : feuilles fermées", D.INK]] : !e.nL && Math.abs(e.leaf) < 0.5 ? e.leaf ? "Feuilles presque fermées" : "Feuilles fermées" : [["Feuilles ", D.INK], [e.leaf > 0 ? "+" : "−", e.leaf > 0 ? CP : CM], [" : elles se repoussent", D.INK]], e.QN ? ["l'électroscope a " + Math.abs(e.QN) + " électron" + (Math.abs(e.QN) > 1 ? "s" : "") + (e.QN > 0 ? " en moins" : " en trop"), Math.abs(e.QN) + (e.QN > 0 ? " en moins" : " en trop")] : ["au total il est neutre : autant de + que de −", "au total : autant de + que de −"]);
      var nr = function(a, b){ return dk ? b : a; };
      /* paillasse, ombre */
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, yb + 8, 0, H, [[0, nr("#d3dbe5", "#1d2b42")], [1, nr("#c3cdd9", "#16223a")]]); ctx.fillRect(-300, yb + 8, W + 600, H); D.line(ctx, [[-300, yb + 8], [W + 300, yb + 8]], nr("#b2bfce", "#3a4c6b"), 1.4); ctx.save(); ctx.translate(cx + 10, yb + 13); ctx.scale(1, 0.085); ctx.fillStyle = D.rad(ctx, 0, 0, hw * 0.5, hw * 1.22, [[0, "rgba(10,25,50,.34)"], [1, "rgba(10,25,50,0)"]]); ctx.beginPath(); ctx.arc(0, 0, hw * 1.22, 0, 6.2832); ctx.fill(); ctx.restore(); });
      /* bocal : contour à épaules */
      var nk = 27, ey = mob ? 9 : 12; function pot(){ ctx.beginPath(); ctx.moveTo(cx - nk, yc); ctx.lineTo(cx - nk, yc + 12); ctx.bezierCurveTo(cx - nk, ys, cx - hw, ys - 12, cx - hw, ys + 46); ctx.lineTo(cx - hw, yb - 20); ctx.quadraticCurveTo(cx - hw, yb, cx - hw + 20, yb + 3); ctx.quadraticCurveTo(cx, yb + 3 + ey, cx + hw - 20, yb + 3); ctx.quadraticCurveTo(cx + hw, yb, cx + hw, yb - 20); ctx.lineTo(cx + hw, ys + 46); ctx.bezierCurveTo(cx + hw, ys - 12, cx + nk, ys, cx + nk, yc + 12); ctx.lineTo(cx + nk, yc); ctx.closePath(); }
      D.raw(ctx, function(){ pot(); ctx.fillStyle = D.lin(ctx, cx - hw, 0, cx + hw, 0, [[0, nr("rgba(150,186,222,.50)", "rgba(120,165,225,.26)")], [0.13, nr("rgba(222,236,250,.55)", "rgba(120,165,225,.10)")], [0.5, nr("rgba(255,255,255,.72)", "rgba(120,165,225,.05)")], [0.86, nr("rgba(220,234,248,.55)", "rgba(120,165,225,.10)")], [1, nr("rgba(140,176,214,.55)", "rgba(120,165,225,.28)")]]); ctx.fill(); ctx.strokeStyle = nr("rgba(88,124,164,.45)", "rgba(150,190,240,.35)"); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(cx, yb - 7, hw - 7, ey, 0, 0, 6.2832); ctx.stroke(); });
      /* fil de terre et pince */
      var rel = terre.value, gx = mob ? 20 : Math.max(26, cx - hw - 34), pc = rel ? [cx - R * 0.93, ky + R * 0.36] : [gx + (mob ? 22 : 34), ky + (mob ? 62 : 52)], vt = dk ? "#3fc690" : "#178a5c"; G.cl = pc;
      D.raw(ctx, function(){ ctx.strokeStyle = vt; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(pc[0] - 15, pc[1] + 7); ctx.bezierCurveTo(pc[0] - 40, pc[1] + 18, gx, pc[1] + 30, gx, pc[1] + 110); ctx.lineTo(gx, yb - 6); ctx.stroke(); [13, 8.5, 4].forEach(function(l, j){ D.line(ctx, [[gx - l, yb - 6 + j * 6], [gx + l, yb - 6 + j * 6]], vt, 2.6); });
        ctx.save(); ctx.translate(pc[0], pc[1]); ctx.rotate(-0.42); D.rr(ctx, -17, -5.5, 14, 11, 4); ctx.fillStyle = vt; ctx.fill(); ctx.fillStyle = nr("#8793a3", "#a9b9d0"); var o = rel ? 1 : 3.4; ctx.beginPath(); ctx.moveTo(-4, -5); ctx.lineTo(9, -o - 1.5); ctx.lineTo(9, -o + 0.5); ctx.lineTo(-4, 0); ctx.lineTo(9, o - 0.5); ctx.lineTo(9, o + 1.5); ctx.lineTo(-4, 5); ctx.closePath(); ctx.fill(); ctx.restore(); });
      D.T(ctx, "terre", Math.max(gx, 30), yb + 24, {s:14, w:800, c:D.GREEN});
      /* tige métallique, bouchon, attache */
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, cx - 5.5, 0, cx + 5.5, 0, [[0, "#7c8898"], [0.4, "#e9eef4"], [1, "#67727f"]]); ctx.fillRect(cx - 5.5, ky + R - 3, 11, yl - ky - R + 3); });
      /* feuilles d'or : deux rubans fins, souples à l'attache */
      var PT = {}; [-1, 1].forEach(function(sd){ var P = [[cx + sd * ww * 0.47, yl]], a, j, fr = a0 > 0.02 ? 0.014 : 0.003; for (j = 1; j <= 30; j++){ a = sd * ((a0 + Math.sin(T0 * 5.3 + sd + j * 0.12) * fr) * (1 - Math.exp(-j / 30 / 0.07)) * (1.03 - 0.06 * j / 30)); P.push([P[j - 1][0] + Math.sin(a) * L / 30, P[j - 1][1] + Math.cos(a) * L / 30]); } PT[sd] = P; });
      function feuille(sd){ var P = PT[sd], j, dx = ww / 2, dy = ww * 0.15; D.raw(ctx, function(){ for (j = 0; j < 30; j++){ var p = P[j], q = P[j + 1], f = 0.16 * Math.sin(j * 1.9 + sd) + 0.10 * Math.sin(j * 0.7) + sd * 0.05 * (a0 / 0.8); ctx.fillStyle = D.lin(ctx, p[0] - dx, 0, p[0] + dx, 0, [[0, D.shade("#d59a1c", f * 0.5)], [0.45, D.shade("#f6cd57", f + 0.12)], [1, D.shade("#c98a12", f * 0.5)]]); ctx.beginPath(); ctx.moveTo(p[0] - dx, p[1] + dy); ctx.lineTo(p[0] + dx, p[1] - dy); ctx.lineTo(q[0] + dx, q[1] - dy + 0.7); ctx.lineTo(q[0] - dx, q[1] + dy + 0.7); ctx.closePath(); ctx.fill(); }
          ctx.strokeStyle = "rgba(122,82,4,.75)"; ctx.lineWidth = 1; ctx.beginPath(); P.forEach(function(p, j){ ctx[j ? "lineTo" : "moveTo"](p[0] - dx, p[1] + dy); }); ctx.lineTo(P[30][0] + dx, P[30][1] - dy); P.slice().reverse().forEach(function(p){ ctx.lineTo(p[0] + dx, p[1] - dy); }); ctx.stroke(); }); }
      feuille(-1); feuille(1);
      D.raw(ctx, function(){ D.rr(ctx, cx - ww - 3, yl - 9, 2 * ww + 6, 14, 4); ctx.fillStyle = D.lin(ctx, 0, yl - 9, 0, yl + 4, [[0, "#dfe6ee"], [1, "#76828f"]]); ctx.fill(); });
      function sur(sd, s){ var P = PT[sd], u = D.clamp(s, 0, 1) * 30, j = Math.min(29, Math.floor(u)); return [D.lerp(P[j][0], P[j + 1][0], u - j), D.lerp(P[j][1], P[j + 1][1], u - j)]; }
      /* bouchon, pommeau */
      D.raw(ctx, function(){ D.rr(ctx, cx - nk - 3, yc - 17, 2 * nk + 6, 24, 6); ctx.fillStyle = D.lin(ctx, cx - nk, 0, cx + nk, 0, [[0, nr("#3a4250", "#4a5970")], [0.35, nr("#6b7686", "#7e90ab")], [1, nr("#272d38", "#36445a")]]); ctx.fill(); ctx.strokeStyle = nr("rgba(88,124,164,.8)", "rgba(170,205,250,.7)"); ctx.lineWidth = 2; pot(); ctx.stroke(); ctx.fillStyle = D.lin(ctx, 0, ys + 50, 0, yb - 40, [[0, "rgba(255,255,255," + nr(0.95, 0.3) + ")"], [1, "rgba(255,255,255,0)"]]); D.rr(ctx, cx - hw + 11, ys + 50, mob ? 6 : 8, yb - ys - 110, 4); ctx.fill();
        D.disc(ctx, cx, ky, R + 1.2, nr("#66727f", "#8fa3bf")); D.disc(ctx, cx, ky, R, D.rad(ctx, cx - R * 0.34, ky - R * 0.4, R * 0.08, R * 1.5, [[0, "#ffffff"], [0.4, "#d6dee7"], [1, "#8290a0"]])); });
      /* charges fixes + : pommeau et feuilles */
      for (i = 0; i < 6; i++){ var aa = i * Math.PI / 3 + 0.5; signe(ctx, cx + Math.cos(aa) * R * 0.42, ky + Math.sin(aa) * R * 0.42, rs * 0.96, 1); }
      [-1, 1].forEach(function(sd){ for (i = 0; i < 5; i++){ var q = sur(sd, 0.2 + i * 0.18); signe(ctx, q[0] - ww * 0.23, q[1] + ww * 0.07, rs, 1); } });
      /* électrons mobiles */
      var bias = D.clamp(e.q * 3 / (4 + dd), -1, 1); E.forEach(function(x, j){ var q, n = x.n || 1, sl, u, w = Math.sin(T0 * 6 + j * 2.1) * 0.9, w2 = Math.cos(T0 * 5 + j * 1.7) * 0.9; if (x.r === "C" || x.ca == null){ u = -Math.PI + (x.i + 0.5) / n * 2 * Math.PI; u = u - bias * 0.34 * Math.sin(u); x.ca = x.ca == null ? u : x.ca + (u - x.ca) * Math.min(1, dt * 6); } sl = [cx + Math.cos(x.ca) * R * 0.79, ky + Math.sin(x.ca) * R * 0.79];
        if (x.z >= 0){ q = sur(x.sd, x.z); q = x.i < 5 ? [q[0] + ww * 0.23 * Math.min(1, x.z * 8), q[1] - ww * 0.07] : q; } else if (x.z >= -1) q = [cx + x.sd * ww * 0.47 * D.clamp(1 + x.z * 6, 0, 1), D.lerp(yl, ky + R, -x.z)]; else if (x.z >= -2) q = [D.lerp(cx, sl[0], -x.z - 1), D.lerp(ky + R, sl[1], D.ease(-x.z - 1))]; else { var ex = terre.value ? pc : [tx + 14, ky]; q = [D.lerp(sl[0], ex[0], -x.z - 2), D.lerp(sl[1], ex[1], -x.z - 2)]; } signe(ctx, q[0] + w, q[1] + w2, rs, -1); });
      /* répulsion entre les feuilles */
      var fo = on ? Math.max(Math.min(D.u(t, 4.4, 5), 1 - D.u(t, 7.6, 8)), Math.min(D.u(t, 15.2, 15.8), 1 - D.u(t, 18.1, 18.5)), Math.min(D.u(t, 22.3, 22.9), 1 - D.u(t, 26.3, 26.7))) : e.nL ? 1 : 0; if (fo > 0 && th > 9){ ctx.save(); ctx.globalAlpha = fo; var m = sur(1, 0.62), lf = (m[0] - cx) - ww * 0.62; [-1, 1].forEach(function(sd){ D.arrow(ctx, cx + sd * 3, m[1], cx + sd * (3 + Math.max(14, lf)), m[1], CF, 3.4, 11); }); ctx.restore(); }
      /* tige chargée : verre (+) ou ébonite (−) */
      var rh = mob ? 25 : 29, pos = e.q >= 0, nS = Math.round(Math.abs(e.q) * 2); D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,35,65,.25)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 5; D.rr(ctx, tx, ky - rh / 2, Math.max(60, W - tx + 340), rh, rh / 2); ctx.fillStyle = D.lin(ctx, 0, ky - rh / 2, 0, ky + rh / 2, e.q === 0 ? [[0, "#eef1f5"], [0.5, "#ccd4de"], [1, "#a5b0be"]] : pos ? [[0, "#f3fafe"], [0.35, "#c9e3f5"], [1, "#86b3d8"]] : [[0, "#6a7382"], [0.4, "#363d49"], [1, "#171b22"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = pos ? "rgba(70,120,170,.7)" : "rgba(10,14,20,.9)"; ctx.lineWidth = 1.2; ctx.stroke(); D.rr(ctx, tx + 9, ky - rh / 2 + 3.2, 400, 3, 1.5); ctx.fillStyle = "rgba(255,255,255," + (pos ? 0.9 : 0.35) + ")"; ctx.fill(); });
      for (i = 0; i < nS; i++) signe(ctx, tx + 15 + i * (mob ? 15.5 : 18), ky + 2, rs, pos ? 1 : -1);
      if (flash > 0) D.raw(ctx, function(){ var f = flash; ctx.save(); ctx.globalAlpha = f; ctx.strokeStyle = "#ffb81c"; ctx.lineWidth = 2.4; ctx.lineCap = "round"; for (var j = 0; j < 6; j++){ var z = (j < 3 ? -1.57 : 1.57) + (j % 3 - 1) * 0.5, r0 = rh / 2 + 5 + 6 * (1 - f), r1 = r0 + 9; ctx.beginPath(); ctx.moveTo(cx + R + 3 + Math.cos(z) * r0, ky + Math.sin(z) * r0); ctx.lineTo(cx + R + 3 + Math.cos(z) * r1, ky + Math.sin(z) * r1); ctx.stroke(); } ctx.restore(); });
      if (!on && !drag && vise == null) D.appel(ctx, tx + 13, ky, rh / 2 + 1, pos ? CP : CM, T0); if (!on && !rel) D.appel(ctx, pc[0] - 3, pc[1], 13, D.GREEN, T0 + 0.5);
      /* étiquettes : pommeau, feuilles, distance */
      function bilan(n){ var a = Math.abs(n); return n ? a + " électron" + (a > 1 ? "s" : "") + (n > 0 ? " en moins" : " en trop") : "autant de + que de −"; } var nom = function(n){ return n ? (n > 0 ? CP : CM) : D.MUT; }, xg = mob ? cx - R - 8 : cx - R - 14, a = Math.abs(e.nC);
      if (!mob || !rel){ D.T(ctx, "pommeau", xg, ky - 27, {s:14, w:800, a:"right"}); D.T(ctx, e.nC ? a + " électron" + (a > 1 ? "s" : "") : "neutre", xg, ky - 9, {s:14, w:800, c:nom(e.nC), a:"right"}); if (e.nC) D.T(ctx, e.nC > 0 ? "en moins" : "en trop", xg, ky + 8, {s:14, w:800, c:nom(e.nC), a:"right"}); }
      D.T(ctx, "feuilles d'or", cx, yb - 47, {s:14, w:800}); D.fit(ctx, e.nL ? [bilan(e.nL) + " sur chacune", bilan(e.nL) + " chacune"] : [bilan(0)], cx, yb - 29, 2 * hw - 24, {s:14, w:800, c:nom(e.nL)});
      if (dd > 0.6 && dd < 11.2){ var yd = ky + R + 10; D.line(ctx, [[cx + R, ky + 20], [cx + R, yd - 4]], D.MUT, 1, [3, 3]); D.line(ctx, [[tx, ky + rh / 2 + 5], [tx, yd - 4]], D.MUT, 1, [3, 3]); D.line(ctx, [[cx + R, yd - 4], [tx, yd - 4]], D.MUT, 1.2); D.T(ctx, D.fx(dd, 1) + " cm", cx + R + 6, yd + 8, {s:14, w:800, c:D.MUT, a:"left", halo:true}); }
      if (e.q && dd < 13) D.T(ctx, pos ? "tige de verre +" : "tige d'ébonite −", W - 14, ky - rh / 2 - 13, {s:14, w:800, c:pos ? CP : CM, a:"right", halo:true});
      V.end();
      ro.set(0, e.QN ? bilan(e.QN) : "neutre"); ro.set(1, e.nC ? bilan(e.nC) : "neutre"); ro.set(2, e.nL ? bilan(e.nL) : "neutre"); ro.set(3, D.fx(2 * e.th, 0) + "°");
      nt(terre.value ? (Math.abs(e.QN) ? "Relié à la terre, près de la tige : " + (e.QN < 0 ? "des électrons arrivent de la terre" : "des électrons partent vers la terre") + ". Enlève d'abord la pince, puis la tige : l'électroscope garde la charge de signe contraire." : "Relié à la terre : les électrons circulent librement jusqu'à ce que le métal soit neutre.") : e.QN ? "Électroscope <b>chargé " + (e.QN > 0 ? "positivement" : "négativement") + "</b> : la charge est restée sur le métal. Chaque signe représente des milliards de charges." : e.nL ? "Électroscope <b>neutre</b> au total : " + 2 * Math.abs(e.nL) + " électrons ont seulement changé de place dans le métal (influence)." : "Électroscope neutre : approche la tige sans toucher.", e.QN ? "ok" : ""); }
    k.draw(function(){ render(0); }); k.loop(function(){ var dt = tick(); T0 += dt; flash = Math.max(0, flash - dt * 1.3);
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { if (vise != null){ var g = vise - dist.value; if (Math.abs(g) < 0.05){ dist.set(vise); vise = vise === 0 ? 12 : null; } else dist.set(dist.value + D.clamp(g, -dt * 9, dt * 9)); } dd = +dist.value; if (dd <= 0.05 && !colle){ colle = true; contact(); } if (dd > 1) colle = false; }
      render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c01-electroscope> */

/* ---------- 4 · Polarisation ---------- */
/* <v8 p3-c01-polarisation> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la boule neutre en grand, ses charges qui se décalent, deux forces F1 et F2 et leur rapport */
var M = D.M, H = 620;
SFA.sim({
  id:"p3-c01-polarisation", ch:"c01", tag:"Pour aller plus loin",
  titre:"Pourquoi un objet neutre est attiré",
  resume:"Un bâton chargé attire une boule neutre : ses charges se décalent, et le côté le plus proche gagne.",
  but:"Glisse le bâton chargé vers la boule neutre. Change son signe, puis le matériau de la boule (isolant ou métal). Compare la force sur le côté proche et la force sur le côté éloigné.",
  aRetenir:"Un objet neutre n'est pas « sans charges » : il contient autant de + que de −. Près d'un objet chargé, ses charges se décalent : le côté proche prend le signe contraire du bâton. Il est plus près, donc plus attiré que l'autre côté n'est repoussé. Résultat : toujours une attraction, quel que soit le signe du bâton.",
  piege:"Si une boule est attirée, elle n'est pas forcément chargée : elle peut être neutre. Seule une répulsion prouve qu'elle est chargée. (Modèle simplifié : les charges décalées sont placées aux deux bords de la boule, et la force est divisée par 4 quand la distance double, comme pour la gravitation.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.5, T0 = 0, G = {}, drag = false, v = {d:6, s:1, m:0}, DB = 8;
    var sg = k.seg("Signe du bâton", [["1", "+"], ["-1", "−"]], "1", function(){ stop(); }), mat = k.seg("Matériau de la boule", [["iso", "Isolant"], ["cond", "Conducteur"]], "iso", function(){ stop(); }), dist = k.slider("Distance bâton – boule", 2, 6, 0.5, 4, "cm", function(){ stop(); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Côté proche", "Côté éloigné", "F₁ ÷ F₂", "Effet sur la boule"]), nt = D.note(k);
    function stop(){ if (demo.on) dist.set(D.clamp(Math.round(v.d * 2) / 2, 2, 6)); demo.stop(); lire(); }
    function lire(){ v.d = +dist.value; v.s = +sg.value; v.m = mat.value === "cond" ? 1 : 0; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v.d = va(t, [[0.2, 6], [2.6, 4], [15.8, 4], [16.9, 8.6], [17.1, 8.6], [18.4, 4], [20, 4], [21, 8.6], [21.3, 8.6], [22.6, 4], [27.3, 4], [28.5, 6]]); v.s = t > 17 && t < 21.1 ? -1 : 1; v.m = t > 21.1 && t < 27.9 ? 1 : 0; if (t > 27.9) v.m = 0; dist.set(Math.min(6, v.d)); if (+sg.value !== v.s) sg.set(String(v.s)); var m = v.m ? "cond" : "iso"; if (mat.value !== m) mat.set(m); }
    var TI = [[0, "Boule neutre : pourquoi attirée ?"],
      [3.2, [["Ses électrons", "BL"], [" se décalent"]], ["le côté proche du bâton devient −"]],
      [7.4, "Un côté est attiré, l'autre repoussé"],
      [10.6, [["Côté proche : "], ["9 fois plus fort", "OR"]], ["il est à 4 cm du bâton, l'autre à 12 cm"]],
      [16.4, "Bâton négatif : encore attirée", ["les électrons fuient, le côté proche devient +", "le côté proche devient +"]],
      [20.5, "Boule en métal : encore plus", ["ses électrons libres traversent toute la boule", "ses électrons traversent la boule"]],
      [24, [["Neutre, elle est "], ["toujours attirée", "RO"]], ["le signe contraire est toujours le plus proche", "le signe contraire est le plus proche"]]];
    c.pointer(function(type, q){ var p = V.pt(q), g = G, h = g.tip != null && p.x < g.tip + 22 && Math.abs(p.y - g.cy) < g.hb + 16; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; } if (type === "down" && h){ stop(); drag = true; G.off = p.x - g.tip; } if (type === "drag" && drag) { dist.set(D.clamp(Math.round((g.bord - (p.x - G.off)) / g.s * 2) / 2, 2, 6)); lire(); } if (type === "up") drag = false; });
    /* réseau d'atomes et électrons libres, en unités du rayon de la boule */
    var AT = [], RA = 0.168, i, j; for (j = -2; j <= 2; j++) for (i = -2; i <= 2; i++) if (Math.abs(i + j) <= 2) AT.push([(i + j / 2) * 0.365, j * 0.316]);
    /* métal : 7 électrons libres sur 19 passent du côté voulu, les autres restent répartis */
    var EL = AT.map(function(a){ return {x:a[0] + 0.15, y:a[1] + 0.13}; }); [1, -1].forEach(function(z){ EL.slice().sort(function(p, q){ return z * (q.x - p.x); }).slice(0, 7).sort(function(p, q){ return p.y - q.y; }).forEach(function(e, n){ var w = (n - 3) * 0.285; e[z > 0 ? "P" : "N"] = [-z * Math.cos(w) * 0.89, Math.sin(w) * 0.89]; }); });
    function plus(ctx, x, y, r, c){ M.line(ctx, [[x - r, y], [x + r, y]], c, Math.max(1.6, r * 0.42)); M.line(ctx, [[x, y - r], [x, y + r]], c, Math.max(1.6, r * 0.42)); }
    function moins(ctx, x, y, r, c){ M.line(ctx, [[x - r, y], [x + r, y]], c, Math.max(1.6, r * 0.42)); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), d = v.d, s = v.s, cond = v.m, pr = s > 0 ? "−" : "+", lo = s > 0 ? "+" : "−", cP = s > 0 ? "BL" : "RO", cL = s > 0 ? "RO" : "BL", loin = 1 - D.u(d, 6, 8), sat = Math.min(1, 0.62 * Math.pow(4 / d, 1.2)) * loin, rap = Math.pow((d + DB) / d, 2);
      M.page(ctx, W, H); function al(a, fn){ if (a > 0.01){ ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); } } function vis(a, b){ return on ? Math.min(D.u(t, a, a + 0.5), 1 - D.u(t, b - 0.4, b)) : 1; }
      var rT = D.nz(rap, rap > 9.95 ? 1 : 2), eg = Math.abs(rap - +rap.toFixed(rap > 9.95 ? 1 : 2)) < 1e-9 ? " = " : " ≈ ";
      if (on) M.head(ctx, W, h[1], h[2], t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["Côté proche : "], [D.nz(rap, rap > 9.95 ? 0 : 1) + " fois plus fort", "OR"]], ["bâton " + (s > 0 ? "+" : "−") + " ou bâton " + (s > 0 ? "−" : "+") + " : la boule neutre est toujours attirée", "la boule neutre est toujours attirée"]);
      /* équation : rapport des deux forces */
      var aE = on ? D.u(t, 11, 11.5) * (1 - D.u(t, 27.3, 27.7)) * (t > 15.8 && t < 18.2 || t > 20 && t < 22.4 ? 0 : 1) : 1, fe = mob ? 29 : 35, q = on && t < 7.4 ? 0 : on && t < 11 || aE < 0.5 ? 1 : 2; M.eq(ctx, q === 0 ? [["19 +", "RO"], "  et  ", ["19 −", "BL"], "  : neutre"] : q === 1 ? [["*F*_{1}", "OR"], "  >  ", ["*F*_{2}", "OR"]] : [{f:[[["*F*_{1}", "OR"]], [["*F*_{2}", "OR"]]]}, " = ", {p:[{f:[[[D.nz(d + DB, 1) + " cm", "VE"]], [[D.nz(d, 1) + " cm", "VE"]]]}], e:"2"}, eg, [rT, "OR"]], W / 2, 122, {s:fe, mx:W - 40});
      /* géométrie, à l'échelle */
      var sc = Math.min(33, (W - 68) / 14), R = 4 * sc, of = Math.min(26, 9 * Math.pow(4 / d, 1.6)) * loin * (cond ? 1.35 : 1), xa = W - Math.max(0, W - 68 - 14 * sc) / 2 - 24 - R, cy = mob ? 332 : 330, cx = xa - of, bord = cx - R, tip = bord - d * sc, hb = Math.max(17, R * 0.27), yt = 184; G = {tip:tip, cy:cy, hb:hb, bord:bord, s:sc, off:G.off};
      M.appui(ctx, xa + 34, yt, xa - 34, yt, "EN"); var dd = Math.hypot(xa - cx, cy - yt); M.line(ctx, [[xa, yt], [cx + (xa - cx) / dd * R, cy - (cy - yt) / dd * R]], "EN", 1.5); if (of > 2) M.line(ctx, [[xa, yt + 2], [xa, cy - R - 2]], "CL", 1.3, [4, 4]);
      /* boule */
      M.cercle(ctx, cx, cy, R, "EN", 2, true); M.zone(ctx, function(x){ x.arc(cx, cy, R, 0, 6.2832); }, cond ? "GR" : "CL", cond ? 0.16 : 0.22);
      var dr = s > 0 ? -1 : 1, ra = RA * R;
      if (!cond) AT.forEach(function(a, n){ var x = cx + a[0] * R * 0.97, y = cy + a[1] * R * 0.97, e = dr * ra * 0.52 * sat; M.cercle(ctx, x + e + Math.sin(T0 * 2.4 + n) * 0.5, y, ra, "BL", 1.3, M.pale(ctx, "BL", 0.84)); });
      AT.forEach(function(a){ plus(ctx, cx + a[0] * R * 0.97, cy + a[1] * R * 0.97, Math.max(4, ra * 0.30), "RO"); });
      if (cond) EL.forEach(function(e, n){ var u = D.clamp(sat * 1.5, 0, 1), z = s > 0 ? e.P : e.N, x = z ? D.lerp(e.x, z[0], u) : e.x + dr * 0.05 * u, y = z ? D.lerp(e.y, z[1], u) : e.y, px = cx + x * R + Math.sin(T0 * 7 + n * 1.9) * 1.6, py = cy + y * R + Math.cos(T0 * 6 + n * 2.3) * 1.6, r = Math.max(4.8, ra * 0.36); M.pt(ctx, px, py, "BL", r); M.line(ctx, [[px - r * 0.5, py], [px + r * 0.5, py]], "FD", 1.6); });
      /* signe de chaque côté */
      al(D.clamp(sat * 3, 0, 1) * (on ? D.u(t, 2.6, 3.4) : 1), function(){ [-0.42, 0, 0.42].forEach(function(z){ var ca = Math.cos(z), sa = Math.sin(z), r = R + 11; (s > 0 ? moins : plus)(ctx, cx - ca * r, cy - sa * r, 6, cP); (s > 0 ? plus : moins)(ctx, cx + ca * r, cy - sa * r, 6, cL); }); });
      /* bâton */
      var cb = s > 0 ? "RO" : "BL"; M.zone(ctx, function(x){ D.rr(x, tip - 900, cy - hb, 900, 2 * hb, hb); }, cb, 0.10); D.raw(ctx, function(){ D.rr(ctx, tip - 900, cy - hb, 900, 2 * hb, hb); ctx.strokeStyle = M.col(ctx, cb); ctx.lineWidth = 2; ctx.stroke(); }); for (i = 0; i < 12; i++){ var xs = tip - hb * 0.95 - (on ? 0 : 8) - i * (mob ? 24 : 30); if (xs < -10) break; (s > 0 ? plus : moins)(ctx, xs, cy, mob ? 6 : 7.5, cb); }
      if (tip > 44) M.T(ctx, "bâton", Math.max(13, Math.min(tip - 50, 60)), cy - hb - 15, {s:16, st:"i", c:cb}); M.T(ctx, cond ? "boule en métal" : "boule isolante", xa - 44, yt + 4, {s:16, st:"i", c:"GR", a:"right"});
      /* forces, à la même échelle l'une que l'autre */
      var aF = Math.max(0, loin) * (on ? D.u(t, 7.4, 8) * (1 - D.u(t, 27.3, 27.8)) : 1), L1 = Math.min(mob ? 106 : 150, (cond ? 1.35 : 1) * (mob ? 84 : 112) * Math.pow(4 / d, 0.3)) * (on ? D.ease(D.u(t, 7.4, 8.6)) : 1), L2 = L1 / rap, yf = cy + R * 0.74, xf = R * 0.673; if (d > 6.05) aF *= 1 - D.u(d, 6, 6.8);
      al(aF, function(){ M.pt(ctx, cx - xf, yf, "OR", 3.4); M.pt(ctx, cx + xf, yf, "OR", 3.4); M.fl(ctx, cx - xf, yf, cx - xf - L1, yf, "OR", 3.4, 13); M.fl(ctx, cx + xf, yf, cx + xf + Math.max(5, L2), yf, "OR", 2.8, 8); var lx = cx - xf - L1 + 2; if (tip > lx - 7 && tip < lx + 25) lx = tip + 8; M.nomvec(ctx, "F", "1", lx, yf + 21, 20, "OR"); M.nomvec(ctx, "F", "2", Math.min(W - 30, cx + xf + 3), yf + 22, 20, "OR"); });
      /* distances */
      var aD = (on ? D.u(t, 10.6, 11.1) * (1 - D.u(t, 15.6, 15.9)) : 1) * (d > 6.05 ? 0 : 1), y1 = cy + R + (mob ? 34 : 20), y2 = y1 + (mob ? 27 : 24); al(aD, function(){ M.line(ctx, [[tip, cy + hb + 3], [tip, y2 + 4]], "VE", 1, [3, 3]); M.line(ctx, [[bord, cy + 24], [bord, y1 + 4]], "VE", 1, [3, 3]); M.line(ctx, [[cx + R, cy + 24], [cx + R, y2 + 4]], "VE", 1, [3, 3]); M.cote(ctx, tip, y1, bord, y1, D.nz(d, 1) + " cm", "VE", mob ? 15 : 16); M.cote(ctx, tip, y2, cx + R, y2, D.nz(d + DB, 1) + " cm", "VE", mob ? 15 : 16); });
      /* le même rapport en carreaux */
      var aC = on ? D.u(t, 11.6, 12.1) * (1 - D.u(t, 27.4, 27.8)) : 1, aN = on ? (1 - D.u(t, 11, 11.4)) + D.u(t, 28, 28.5) : 0, sq = Math.min(22, (W - 84) / Math.max(9, rap)), xq = (W - Math.max(9, rap) * sq) / 2 + 14, yq = H - 92;
      al(aC, function(){ function rang(y, n, nom){ M.T(ctx, nom, xq - 10, y + sq / 2, {s:19, c:"OR", a:"right"}); for (var z = 0; z < n; z++){ var w = Math.min(1, n - z) * sq, x = xq + z * sq; if (w < 0.6) break; M.zone(ctx, function(g){ g.rect(x, y, w, sq); }, "OR", 0.22); M.line(ctx, [[x, y], [x + w, y], [x + w, y + sq], [x, y + sq], [x, y]], "OR", 1.3); } }
        var ec = Math.max(0, 22 - sq) / 2; rang(yq + ec, rap * (on && t < 16 ? D.ease(D.u(t, 11.8, 13)) : 1), "*F*_{1}"); rang(yq + 27 + ec, 1, "*F*_{2}"); M.T(ctx, M.pick(ctx, ["forces opposées : l'attraction gagne", "l'attraction gagne"], 16, "i", W - xq - sq - 24), xq + sq + 12, yq + 27 + ec + sq / 2, {s:16, st:"i", c:"GR"}); });
      al(aN, function(){ var e = Math.min(17, (W - 60) / 19), x0 = W / 2 - 9 * e, n; for (n = 0; n < 19; n++){ plus(ctx, x0 + n * e, yq + 10, 5, "RO"); moins(ctx, x0 + n * e, yq + 32, 5, "BL"); } });
      if (!on && !drag) M.poi(ctx, tip - hb * 0.1, cy, cb, 7, T0);
      M.leg(ctx, W, H - 22, [["+ : noyaux, fixes", "RO"], ["− : électrons", "BL"], ["*F* : forces", "OR"]], mob ? 14.5 : 15.5); V.end();
      var sans = on && t < 2.6, sF = on && t < 11; ro.set(0, sans ? "?" : pr + " : attiré"); ro.set(1, sans ? "?" : lo + " : repoussé"); ro.set(2, sF ? "?" : rT); ro.set(3, on && t < 1 ? "?" : "attraction");
      nt((s > 0 ? "Bâton <b>+</b> : il attire les électrons de la boule. Le côté proche devient <b>−</b>, l'autre <b>+</b>." : "Bâton <b>−</b> : il repousse les électrons de la boule. Le côté proche devient <b>+</b>, l'autre <b>−</b>.") + (cond ? " Dans un métal, des électrons libres traversent toute la boule : la séparation est grande." : " Dans un isolant, chaque nuage d'électrons reste autour de son noyau et se décale à peine (le dessin l'exagère).") + " Au total, la boule reste neutre."); }
    k.draw(function(){ if (!demo.on) lire(); render(); }); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c01-polarisation> */

})();

/* ===== P3A : aides de dessin des simulations refaites (3e physique, style du 12/12/2026) =====
   Défini dans sims-01.js, toujours chargé en premier (kit/sim-page.js) ; utilisé par sims-04, 06, 07, 09.
   Deux styles : « labo épuré clair » (fond clair quadrillé, instrument au centre, volume léger)
   et « schéma 2D plat » (fond blanc, le phénomène seul, vecteurs et graphes qui se tracent). */
window.P3A = (function(){
  var PI2 = Math.PI * 2, FONT = "Mulish, system-ui, -apple-system, 'Segoe UI', sans-serif";
  /* palette sobre commune */
  var C = {ink: "#13233a", ink2: "#2a3646", muted: "#5f6b7a", line: "#26303d", grid: "#e6eaf0",
    blue: "#1f5fa8", red: "#c8402e", green: "#127a5a", orange: "#e08a1e", violet: "#5b3fb0", steel: "#8a94a1"};
  function cl(v, a, b){ return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, u){ return a + (b - a) * u; }
  function ease(u){ u = cl(u, 0, 1); return u * u * (3 - 2 * u); }
  function rnd(seed){ var s = seed >>> 0 || 1; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function rgb(h){ var m0 = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m0) return [+m0[1], +m0[2], +m0[3]]; h = String(h).replace("#", ""); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; var n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  /* teinte : k > 0 éclaircit vers le blanc, k < 0 assombrit ; a = opacité */
  function sh(hex, k, a){ var c = rgb(hex); c = c.map(function(v){ return Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k)); }); return a == null ? "rgb(" + c.join(",") + ")" : "rgba(" + c.join(",") + "," + a + ")"; }
  function rr(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r || 0, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r); ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r); ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r); ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r); ctx.closePath(); }
  function ell(ctx, x, y, rx, ry, rot){ ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.01, Math.abs(rx)), Math.max(0.01, Math.abs(ry)), rot || 0, 0, PI2); }
  function lg(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; }
  /* palette de nuit du mode studio (S.studioDark, posée par canvas()) : dk(ctx) dit si elle est active ; raw(ctx, fn) dessine
     sans traduction automatique, pour les quelques couleurs de décor choisies ici (cartes bleu nuit, métal sombre, ombres) */
  function dk(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); }
  function raw(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } }
  var N = {card: "#16243a", edge: "rgba(150,180,230,.22)", grid: "rgba(130,160,210,.07)", tag: "rgba(22,36,58,.92)", m0: "#2c3849", m1: "#19212e", scr: "#0d1b15", txt: "#a6f0c0"};
  /* couleur traduite en nuit, en #rrggbb (pour bâtir un dégradé à la main) */
  function nhex(col){ var v = SFA.night(col, "f"), m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v); return m ? "#" + ((1 << 24) + (+m[1] << 16) + (+m[2] << 8) + +m[3]).toString(16).slice(1) : v; }
  /* canevas : hauteur = fd(largeur) sur ordinateur, fm(largeur) sur téléphone (< 500 px) */
  function canvas(k, fd, fm){
    var c = k.canvas(300, {studio: true}), base = c.resize;   /* palette de nuit en mode studio */
    c.resize = function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600), mob = w < 500;
      var h = mob ? Math.min(760, fm(w)) : fd(w); c.ratio = h / w; c.mob = mob; base(); };
    c.resize(); return c;
  }
  /* ombre portée douce (ellipse floue) */
  function shadow(ctx, x, y, rx, ry, a){ if (!(rx > 0) || !(ry > 0)) return; if (dk(ctx) && !ctx._raw){ raw(ctx, function(){ shadow(ctx, x, y, rx, ry, Math.min(0.6, (a == null ? 0.22 : a) * 2.2)); }); return; } ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, "rgba(20,28,40," + (a == null ? 0.22 : a) + ")"); g.addColorStop(1, "rgba(20,28,40,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, PI2); ctx.fill(); ctx.restore(); }
  /* texte : o = {s taille, w graisse, c couleur, a align, b baseline, mono, it, halo} */
  function T(ctx, s, x, y, o){ o = o || {}; ctx.save(); ctx.font = (o.it ? "italic " : "") + (o.w || 700) + " " + Math.max(11, o.s || 13) + "px " + (o.mono ? "'JetBrains Mono', ui-monospace, monospace" : FONT); ctx.textAlign = o.a || "center"; ctx.textBaseline = o.b || "middle";
    if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = 4; ctx.strokeStyle = o.halo === true ? "rgba(255,255,255,.92)" : o.halo; ctx.strokeText(String(s), x, y); }
    ctx.fillStyle = o.c || C.ink; ctx.fillText(String(s), x, y); var w = ctx.measureText(String(s)).width; ctx.restore(); return w; }
  function tw(ctx, s, size, w, mono){ ctx.save(); ctx.font = (w || 700) + " " + Math.max(11, size) + "px " + (mono ? "'JetBrains Mono', monospace" : FONT); var r = ctx.measureText(String(s)).width; ctx.restore(); return r; }
  /* taille qui tient dans max (sans descendre sous lo) */
  function fit(ctx, s, size, max, w, lo, mono){ lo = lo || 11; while (size > lo && tw(ctx, s, size, w || 700, mono) > max) size -= 0.5; if (tw(ctx, s, size, w || 700, mono) > max + 0.5) ovf[s] = 1; return size; }
  /* textes qui ne tiennent pas (contrôle automatique) */
  var ovf = {};
  /* étiquette sobre (fond blanc léger, ligne de rappel facultative o.to = [x, y]) */
  function tag(ctx, s, x, y, o){ o = o || {}; var size = o.s || 13; if (o.max) size = fit(ctx, s, size, o.max - 10, o.w || 700); var w = tw(ctx, s, size, o.w || 700) + 10, h = size + 8, a = o.a || "center";
    var bx = a === "left" ? x : a === "right" ? x - w : x - w / 2, by = y - h / 2;
    if (o.to){ var tx = o.to[0], ty = o.to[1], ex = cl(tx, bx, bx + w), ey = cl(ty, by, by + h); ctx.save(); ctx.strokeStyle = o.lc || "rgba(30,42,60,.45)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(tx, ty); ctx.stroke(); ctx.restore(); }
    if (dk(ctx) && !o.bg){ raw(ctx, function(){ ctx.save(); ctx.fillStyle = N.tag; rr(ctx, bx, by, w, h, 5); ctx.fill(); ctx.restore(); }); if (o.bd){ ctx.save(); ctx.strokeStyle = o.bd; ctx.lineWidth = 1.2; rr(ctx, bx, by, w, h, 5); ctx.stroke(); ctx.restore(); } }
    else { ctx.save(); ctx.fillStyle = o.bg || "rgba(255,255,255,.9)"; rr(ctx, bx, by, w, h, 5); ctx.fill(); if (o.bd){ ctx.strokeStyle = o.bd; ctx.lineWidth = 1.2; ctx.stroke(); } ctx.restore(); }
    T(ctx, s, bx + w / 2, y + 0.5, {s: size, w: o.w || 700, c: o.c || C.ink2}); return {x: bx, y: by, w: w, h: h}; }
  /* carte blanche arrondie, ombre très douce */
  function card(ctx, x, y, w, h, o){ o = o || {};
    /* studio : carte bleu nuit un peu plus claire que le fond, liseré fin, sans ombre */
    if (dk(ctx) && (!o.bg || /^#f{3}(f{3})?$|^rgba?\(255, ?255, ?255/i.test(o.bg))){ var r0 = o.r == null ? 12 : o.r; raw(ctx, function(){ ctx.save(); ctx.fillStyle = N.card; rr(ctx, x, y, w, h, r0); ctx.fill(); ctx.strokeStyle = N.edge; ctx.lineWidth = 1; rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r0); ctx.stroke(); ctx.restore(); });
      if (o.bd){ ctx.save(); ctx.strokeStyle = o.bd; ctx.lineWidth = o.bw || 1; rr(ctx, x, y, w, h, r0); ctx.stroke(); ctx.restore(); } return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.10)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 2; ctx.fillStyle = o.bg || "#ffffff"; rr(ctx, x, y, w, h, o.r == null ? 12 : o.r); ctx.fill(); ctx.restore(); if (o.bd){ ctx.save(); ctx.strokeStyle = o.bd; ctx.lineWidth = o.bw || 1; rr(ctx, x, y, w, h, o.r == null ? 12 : o.r); ctx.stroke(); ctx.restore(); } }
  /* en-tête : grande valeur + phrase sobre ; o.right = [texte, couleur] (deuxième valeur, à droite) */
  function head(ctx, x, y, w, h, big, sub, o){ o = o || {}; card(ctx, x, y, w, h);
    var rw = 0; if (o.right){ var rs = fit(ctx, o.right[0], o.rs || 18, w * 0.42, 800, 12); rw = tw(ctx, o.right[0], rs, 800) + 16; }
    /* phrase trop longue : elle passe sur deux lignes */
    var lines = null, mw = w - 28;
    if (sub && tw(ctx, sub, 11, 600) > mw){ var wd = sub.split(" "), best = null; for (var i = 1; i < wd.length; i++){ var a = wd.slice(0, i).join(" "), b = wd.slice(i).join(" "), m = Math.max(tw(ctx, a, 11, 600), tw(ctx, b, 11, 600)); if (!best || m < best[0]) best = [m, a, b]; } if (best) lines = [best[1], best[2]]; }
    var yb = y + (sub ? (lines ? h * 0.31 : h * 0.36) : h / 2);
    if (o.right) T(ctx, o.right[0], x + w - 14, yb, {s: fit(ctx, o.right[0], o.rs || 18, w * 0.42, 800, 12), w: 800, c: o.right[1] || C.blue, a: "right"});
    var bs = fit(ctx, big, (o.s || 26) - (lines ? 2 : 0), w - 28 - rw, 800, 15); T(ctx, big, x + 14, yb, {s: bs, w: 800, c: o.c || C.ink, a: "left"});
    if (lines){ var s2 = Math.min(fit(ctx, lines[0], 12, mw, 600, 11), fit(ctx, lines[1], 12, mw, 600, 11)); T(ctx, lines[0], x + 14, y + h * 0.62, {s: s2, w: 600, c: o.subc || C.muted, a: "left"}); T(ctx, lines[1], x + 14, y + h * 0.84, {s: s2, w: 600, c: o.subc || C.muted, a: "left"}); }
    else if (sub){ var ss = fit(ctx, sub, o.ss || 13, mw, 600, 11); T(ctx, sub, x + 14, y + h * 0.74, {s: ss, w: 600, c: o.subc || C.muted, a: "left"}); } }
  /* panneau avec petit titre */
  function panel(ctx, x, y, w, h, title){ card(ctx, x, y, w, h); if (title) T(ctx, title, x + 12, y + 15, {s: 12, w: 700, c: C.muted, a: "left"}); }
  /* phrase clé : grande, sobre, minuscules, sans cadre */
  function say(ctx, s, x, y, o){ o = o || {}; var size = fit(ctx, s, o.s || 16, o.max || 9999, o.w || 700, 12); return T(ctx, s, x, y, {s: size, w: o.w || 700, c: o.c || C.ink2, a: o.a || "center", halo: o.halo}); }
  /* fonds */
  function labBg(ctx, W, H, step){ if (dk(ctx)){ ctx.clearRect(0, 0, W, H); step = step || 24; raw(ctx, function(){ ctx.save(); ctx.strokeStyle = N.grid; ctx.lineWidth = 1; ctx.beginPath(); for (var x = step; x < W; x += step){ ctx.moveTo(Math.round(x) + 0.5, 0); ctx.lineTo(Math.round(x) + 0.5, H); } for (var y = step; y < H; y += step){ ctx.moveTo(0, Math.round(y) + 0.5); ctx.lineTo(W, Math.round(y) + 0.5); } ctx.stroke(); ctx.restore(); }); return; }
    ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e4e9f0"]]); ctx.fillRect(0, 0, W, H);
    step = step || 24; ctx.save(); ctx.strokeStyle = "rgba(40,60,90,.06)"; ctx.lineWidth = 1; ctx.beginPath(); for (var x = step; x < W; x += step){ ctx.moveTo(Math.round(x) + 0.5, 0); ctx.lineTo(Math.round(x) + 0.5, H); } for (var y = step; y < H; y += step){ ctx.moveTo(0, Math.round(y) + 0.5); ctx.lineTo(W, Math.round(y) + 0.5); } ctx.stroke(); ctx.restore(); }
  function flatBg(ctx, W, H){ if (dk(ctx)){ ctx.clearRect(0, 0, W, H); return; } ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H); }
  /* support hachuré (schéma) : trait épais en y, hachures au-dessus (o.down : en dessous) */
  function hatch(ctx, x0, x1, y, o){ o = o || {}; var s = o.down ? 1 : -1; ctx.save(); ctx.strokeStyle = o.c || C.line; ctx.lineCap = "round"; ctx.lineWidth = 1.6; ctx.beginPath(); for (var x = x0 + 4; x < x1; x += 12){ ctx.moveTo(x, y); ctx.lineTo(x - 9, y + s * 9); } ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.restore(); }
  /* barre de support grise (labo) */
  function rail(ctx, x0, x1, y, h){ h = h || 12; if (dk(ctx)){ raw(ctx, function(){ ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [[0, "#6d7b90"], [1, "#465366"]]); rr(ctx, x0, y, x1 - x0, h, 2); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(x0 + 2, y + 1, x1 - x0 - 4, 1.5); }); return; } ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [[0, "#a4acb7"], [1, "#7c8592"]]); rr(ctx, x0, y, x1 - x0, h, 2); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(x0 + 2, y + 1, x1 - x0 - 4, 1.5); }
  /* sphère éclairée, discrète */
  function ball(ctx, x, y, r, col, o){ if (!(r > 0)) return; o = o || {};
    /* studio : couleur de nuit, dégradé et reflet posés tels quels (sinon le reflet blanc deviendrait sombre) */
    if (dk(ctx) && !ctx._raw){ var cn = nhex(col), st = o.stroke ? SFA.night(o.stroke, "s") : null; raw(ctx, function(){ ball(ctx, x, y, r, cn, {stroke: st, lw: o.lw, flat: o.flat}); }); return; } var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r); g.addColorStop(0, sh(col, 0.55)); g.addColorStop(0.55, col); g.addColorStop(1, sh(col, -0.35)); ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, PI2); ctx.fill(); if (o.stroke){ ctx.strokeStyle = o.stroke; ctx.lineWidth = o.lw || 1.2; ctx.stroke(); } if (!o.flat){ ctx.fillStyle = "rgba(255,255,255,.45)"; ell(ctx, x - r * 0.33, y - r * 0.42, r * 0.24, r * 0.14, -0.6); ctx.fill(); } ctx.restore(); }
  /* vecteur net : trait + pointe pleine */
  function arrow(ctx, x1, y1, x2, y2, col, w){ var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (L < 2) return; w = w || 3; var a = Math.atan2(dy, dx), hl = Math.min(L * 0.6, 7 + w * 2.2);
    ctx.save(); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * hl * 0.8, y2 - Math.sin(a) * hl * 0.8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); ctx.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); ctx.restore(); }
  /* cote : trait fin avec deux traits d'arrêt, texte au milieu (o.off : décalage du texte) */
  function dim(ctx, x1, y1, x2, y2, txt, o){ o = o || {}; var a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a) * 5, ny = Math.cos(a) * 5; ctx.save(); ctx.strokeStyle = o.c || "rgba(38,48,61,.75)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.moveTo(x1 - nx, y1 - ny); ctx.lineTo(x1 + nx, y1 + ny); ctx.moveTo(x2 - nx, y2 - ny); ctx.lineTo(x2 + nx, y2 + ny); ctx.stroke(); ctx.restore();
    if (txt) T(ctx, txt, (x1 + x2) / 2 + (o.dx || 0), (y1 + y2) / 2 + (o.dy == null ? -12 : o.dy), {s: o.s || 13, w: 800, c: o.tc || C.ink2, a: o.a || "center", halo: true}); }
  /* repère de graphe : b = {L, R, T, B}, o = {xmax, ymax, xs, ys (pas des graduations), xl, yl, xd, yd (décimales)} ; renvoie {X, Y} */
  function axes(ctx, b, o){ function X(v){ return b.L + (b.R - b.L) * v / o.xmax; } function Y(v){ return b.B - (b.B - b.T) * v / o.ymax; }
    ctx.save(); ctx.strokeStyle = C.grid; ctx.lineWidth = 1; ctx.beginPath(); var v; for (v = o.ys; v <= o.ymax + 1e-9; v += o.ys){ ctx.moveTo(b.L, Math.round(Y(v)) + 0.5); ctx.lineTo(b.R, Math.round(Y(v)) + 0.5); } for (v = o.xs; v <= o.xmax + 1e-9; v += o.xs){ ctx.moveTo(Math.round(X(v)) + 0.5, b.T); ctx.lineTo(Math.round(X(v)) + 0.5, b.B); } ctx.stroke();
    ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(b.L, b.T - 6); ctx.lineTo(b.L, b.B); ctx.lineTo(b.R + 5, b.B); ctx.stroke(); ctx.restore();
    var ls = o.ls || 12, xl = o.xlab || o.xs, yl = o.ylab || o.ys;
    for (v = 0; v <= o.ymax + 1e-9; v += yl) T(ctx, SFA.fmt(v, o.yd || 0), b.L - 6, Y(v), {s: ls, w: 600, c: C.muted, a: "right"});
    for (v = 0; v <= o.xmax + 1e-9; v += xl) T(ctx, SFA.fmt(v, o.xd || 0), X(v), b.B + 11, {s: ls, w: 600, c: C.muted});
    if (o.yl) T(ctx, o.yl, b.L + 6, b.T - 6, {s: 12, w: 800, c: C.ink2, a: "left"});
    if (o.xl) T(ctx, o.xl, b.R, b.B - 10, {s: 12, w: 800, c: C.ink2, a: "right", halo: true});
    return {X: X, Y: Y}; }
  /* point d'une courbe de Bézier quadratique */
  function qpt(a, c, b, u){ var v = 1 - u; return [v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]; }
  /* points qui défilent le long d'une polyligne (courant) : ph en pixels parcourus */
  function dots(ctx, pts, ph, col, gap, r){ var L = 0, seg = []; for (var i = 1; i < pts.length; i++){ var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; } if (L < 1) return; gap = gap || 16; var n = Math.max(1, Math.round(L / gap));
    ctx.save(); ctx.fillStyle = col || "#e9a21b"; for (var k2 = 0; k2 < n; k2++){ var sd = (((k2 / n) * L + ph) % L + L) % L, q = 1; while (q < pts.length - 1 && sd > seg[q - 1]){ sd -= seg[q - 1]; q++; } var uu = Math.min(1, sd / (seg[q - 1] || 1)); ctx.beginPath(); ctx.arc(lerp(pts[q - 1][0], pts[q][0], uu), lerp(pts[q - 1][1], pts[q][1], uu), r || 2.6, 0, PI2); ctx.fill(); } ctx.restore(); }
  /* fil (polyligne) propre */
  function wire(ctx, pts, col, w){ ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.strokeStyle = col || C.line; ctx.lineWidth = w || 2.5; ctx.beginPath(); pts.forEach(function(p, i){ i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore(); }
  /* afficheur numérique sobre (instrument de labo) : centre (x, y) */
  function lcd(ctx, txt, x, y, w, h, o){ o = o || {};
    /* studio : boîtier en métal sombre, écran noir-vert, chiffres vert clair */
    if (dk(ctx)){ raw(ctx, function(){ ctx.save(); ctx.fillStyle = lg(ctx, 0, y - h / 2, 0, y + h / 2, [[0, N.m0], [1, N.m1]]); rr(ctx, x - w / 2, y - h / 2, w, h, 7); ctx.fill(); ctx.strokeStyle = N.edge; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = N.scr; rr(ctx, x - w / 2 + 5, y - h / 2 + 5, w - 10, h - 10, 4); ctx.fill(); ctx.restore(); });
      var fs0 = fit(ctx, txt, o.s || h * 0.5, w - 18, 600, 11, true), tc = o.c ? SFA.night(o.c, "f") : N.txt; raw(ctx, function(){ ctx.save(); ctx.font = "600 " + fs0 + "px 'JetBrains Mono', ui-monospace, monospace"; ctx.fillStyle = tc; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, x, y + 1); ctx.restore(); });
      if (o.cap) T(ctx, o.cap, x, y - h / 2 - 10, {s: 12, w: 700, c: C.muted}); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.16)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; ctx.fillStyle = lg(ctx, 0, y - h / 2, 0, y + h / 2, [[0, "#3b4553"], [1, "#272f3a"]]); rr(ctx, x - w / 2, y - h / 2, w, h, 7); ctx.fill(); ctx.restore();
    ctx.fillStyle = o.scr || "#e9f3ea"; rr(ctx, x - w / 2 + 5, y - h / 2 + 5, w - 10, h - 10, 4); ctx.fill();
    var fs = fit(ctx, txt, o.s || h * 0.5, w - 18, 600, 11, true); ctx.save(); ctx.font = "600 " + fs + "px 'JetBrains Mono', ui-monospace, monospace"; ctx.fillStyle = o.c || "#15301c"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, x, y + 1); ctx.restore();
    if (o.cap) T(ctx, o.cap, x, y - h / 2 - 10, {s: 12, w: 700, c: C.muted}); }
  /* bouton de démo : tourne dès l'ouverture, s'arrête quand l'élève touche une commande */
  function demo(k, onRestart, label){ var d = {on: true, t: 0, stop: function(){ if (d.on){ d.on = false; if (d.onStop) d.onStop(); } }, restart: function(){ d.on = true; d.t = 0; if (onRestart) onRestart(); }};
    d.btn = k.button(label || "▶ Relancer la démo", function(){ d.restart(); }); return d; }
  function fmt(x, d){ return SFA.fmt(x, d); }
  /* décimales fixes (afficheurs) : 3,00 ; groupe les milliers par une espace fine insécable */
  function fx(x, d){ if (!isFinite(x)) return "—"; var s = Math.abs(x).toFixed(d), p = s.split("."); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, " "); return (x < 0 && +s !== 0 ? "−" : "") + p.join(","); }
  /* nombre avec n chiffres significatifs, virgule décimale */
  function sig(x, n){ if (!isFinite(x)) return "—"; if (x === 0) return "0"; var e = Math.floor(Math.log10(Math.abs(x))), d = Math.max(0, n - 1 - e); return SFA.fmt(x, d); }
  return {dk: dk, raw: raw, N: N, nhex: nhex, ovf: ovf, C: C, cl: cl, lerp: lerp, ease: ease, rnd: rnd, sh: sh, rr: rr, ell: ell, lg: lg, canvas: canvas, shadow: shadow, T: T, tw: tw, fit: fit, tag: tag, card: card, head: head, panel: panel, say: say,
    labBg: labBg, flatBg: flatBg, hatch: hatch, rail: rail, ball: ball, arrow: arrow, dim: dim, axes: axes, qpt: qpt, dots: dots, wire: wire, lcd: lcd, demo: demo, fmt: fmt, fx: fx, sig: sig, PI2: PI2};
})();
