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
/* flèche (vecteur, sens) ; M.vec ajoute le nom sous une flèche : nom "F", o.i indice, o.dx, o.dy décalage du nom */
M.fl = function(ctx, x0, y0, x1, y1, c, w, h){ var L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); if (L < 1) return; w = w || 2; h = Math.min(h || 6 + w * 2.6, L); X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = ctx.fillStyle = M.col(ctx, c); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * h * 0.75, y1 - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, x1, y1, a, h, h * 0.40); ctx.restore(); }); };
M.nomvec = function(ctx, n, i, x, y, s, c, a){ var w = M.w(ctx, "*" + n + "*", s), wi = i ? M.w(ctx, "_{" + i + "}", s) : 0, x0 = a === "center" ? x - (w + wi) / 2 : a === "right" ? x - w - wi : x; M.T(ctx, "*" + n + "*" + (i ? "_{" + i + "}" : ""), x0, y, {s:s, c:c}); M.fl(ctx, x0 + 1, y - s * 0.56, x0 + w + 1, y - s * 0.56, c, Math.max(1, s * 0.07), s * 0.32); return w + wi; };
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
/* Chapitre 2 · Circuit électrique et courant */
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
function at(c,x,y,ang,fn){ var g=c.ctx; g.save(); g.translate(x,y); g.rotate(ang); fn(); g.restore(); }
function rectPath(x0,y0,x1,y1){ return [[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]]; }
function arrowAt(c,x,y,ang,col,sz){ var g=c.ctx; g.save(); g.translate(x,y); g.rotate(ang); g.fillStyle=col||P.ink; g.beginPath(); g.moveTo(sz||9,0); g.lineTo(-(sz||9)*0.6,-(sz||9)*0.62); g.lineTo(-(sz||9)*0.6,(sz||9)*0.62); g.closePath(); g.fill(); g.restore(); }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function SIM(id,fn){ var m=META[id]; if(!m) throw new Error("meta "+id); m.build=fn; SFA.sim(m); }

var META={};
META["p3-c02-materiaux"]={
  id:"p3-c02-materiaux", ch:"c02", tag:"Expérience",
  titre:"Testeur de conducteurs et d'isolants",
  resume:"Mets un objet dans le circuit du testeur : conduit-il, et grâce à quoi ?",
  but:"Choisis un matériau, fais un pronostic, puis regarde si la lampe s'allume.",
  aRetenir:"Un matériau conduit s'il possède des charges mobiles : des électrons libres dans les métaux et le graphite, des ions dans l'eau salée. Un isolant n'en possède (presque) pas.",
  piege:"« L'eau conduit » est incomplet : l'eau très pure conduit à peine, c'est le sel dissous (les ions) qui fait conduire. Et ce ne sont pas des électrons qui traversent l'eau salée.",};
/* ---------- outils du chapitre : composants tournés, courant le long d'un circuit ---------- */
var OPT=[["fil","Fil"],["p1","Pile 1,5 V (sens ↻)"],["p2","Pile 1,5 V (sens ↺)"],["l","Lampe 3 V – 0,3 A"],["so","Interrupteur ouvert"],["sf","Interrupteur fermé"],["is","Morceau de plastique"]];
var OPTN={fil:"fil",p1:"pile ↻",p2:"pile ↺",l:"lampe",so:"interr. ouvert",sf:"interr. fermé",is:"plastique"};
function elem(c,type,x,y,ang,b,burnt){
  var g=c.ctx;
  at(c,x,y,ang,function(){
    if (type==="fil") return;
    rect(c,-26,-24,52,48,BG);
    if (type==="p1"||type==="p2"){ g.save(); if(type==="p2") g.rotate(Math.PI); pile(c,0,0,0,false); g.restore(); }
    else if (type==="l"){ ln(c,[-26,0],[-16,0]); ln(c,[16,0],[26,0]); }
    else if (type==="so"){ sw(c,0,0,false,52); }
    else if (type==="sf"){ sw(c,0,0,true,52); }
    else if (type==="is"){ ln(c,[-26,0],[-13,0]); ln(c,[13,0],[26,0]); rect(c,-13,-13,26,26,"#e1e6ee","#8a96a8",1.6,4); g.strokeStyle="#aab4c3"; g.lineWidth=1.3; g.beginPath(); for(var i=-1;i<=1;i++){ g.moveTo(-10,i*7+8); g.lineTo(10,i*7-8); } g.stroke(); }
  });
  if (type==="l") lamp(c,x,y,16,b,burnt);
  if (type==="p1"||type==="p2"){ var s=type==="p1"?1:-1, ca=Math.cos(ang), sa=Math.sin(ang), lx=s*14, ly=-16; T(c,"+",x+ca*lx-sa*ly,y+sa*lx+ca*ly,{size:14,color:P.red}); }
}

/* ---------- 1 · Atelier de montage ---------- */
/* <v8 p3-c02-atelier> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la platine de montage avec de vrais objets (pile, lampe, interrupteur, plastique) ; dessous, le schéma normalisé du même circuit */
var Q = D.Q, H = 620, CE = "#1f5fbf", CI = "#c2570c", nz = D.nz, TAU = 6.2832;
SFA.sim({
  id:"p3-c02-atelier", ch:"c02", tag:"Classique",
  titre:"Atelier de montage : la lampe s'allume-t-elle ?",
  resume:"Place pile, lampe, interrupteur, fil ou plastique sur les 4 côtés d'une platine : le montage réel et son schéma changent ensemble.",
  but:"Clique un objet de la maquette (ou du schéma) pour le remplacer, ou choisis-le dans les listes. Glisse la maquette pour la tourner. Observe la lampe, le sens du courant (flèches orange) et celui des électrons (billes bleues).",
  aRetenir:"Pour qu'une lampe s'allume, il faut une boucle fermée, sans coupure, contenant un générateur. Le sens conventionnel du courant va de la borne + vers la borne − à l'extérieur de la pile ; les électrons circulent en sens inverse.",
  piege:"Deux piles montées en opposition s'annulent. Et une pile reliée à une lampe par un seul fil ne suffit pas : il faut une boucle complète. (Modèle simplifié : lampe de 10 Ω prévue pour 3 V, électrons dessinés bien plus rapides qu'en vrai.)",
  build:function(k, S){
    var OPT = [["fil", "Fil"], ["p1", "Pile 1,5 V (sens ↻)"], ["p2", "Pile 1,5 V (sens ↺)"], ["l", "Lampe 3 V – 0,3 A"], ["so", "Interrupteur ouvert"], ["sf", "Interrupteur fermé"], ["is", "Morceau de plastique"]], IDS = OPT.map(function(o){ return o[0]; });
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.5, T0 = 0, G = {m:[], s:[]}, mem = {}, orb = Q.orbite(c), ph = 0, el = ["p1", "l", "so", "fil"], pop = [0, 0, 0, 0], lev = [0, 0, 1, 0], lum = 0, chaud = 0;
    var sel = ["Côté 1 (en haut du schéma)", "Côté 2 (à droite)", "Côté 3 (en bas)", "Côté 4 (à gauche)"].map(function(n, i){ return k.select(n, OPT, ["p1", "l", "sf", "fil"][i], function(){ stop(); }); });
    var demo = D.demo(k, function(){ orb.remet(); drive(0); }), ro = k.readouts(["Tension du générateur", "Intensité", "Éclat de la lampe"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function met(i, e){ if (el[i] === e) return; if (!(el[i][0] === "s" && e[0] === "s")) pop[i] = 1; el[i] = e; if (sel[i].value !== e) sel[i].set(e); }
    function drive(t){ var L = ["p1", "l", t < 1.5 || t > 27.6 ? "so" : t > 7.3 && t < 11.2 ? "so" : "sf", t < 11.2 ? "fil" : t < 15 ? "is" : t < 19.4 ? "p1" : t < 23.4 ? "p2" : "fil"]; L.forEach(function(e, i){ met(i, e); }); }
    var TI = [[0, "Que faut-il pour allumer la lampe ?"],
      [3.2, [["Circuit fermé : "], ["elle brille", "#0f7a5c"]], ["pile, lampe et fils forment une boucle"]],
      [7.3, [["Une coupure : "], ["plus rien", "#c8372d"]], ["les électrons s'arrêtent partout à la fois", "les électrons s'arrêtent partout"]],
      [11.2, [["Du plastique : "], ["plus rien", "#c8372d"]], ["un isolant coupe le circuit, lui aussi", "un isolant coupe aussi le circuit"]],
      [15, [["Deux piles : "], ["3 V, plein éclat", "#0f7a5c"]], ["dans le même sens, leurs tensions s'ajoutent", "même sens : les tensions s'ajoutent"]],
      [19.4, [["Une pile à l'envers : "], ["0 V", "#c8372d"]], ["face à face, elles s'annulent"]],
      [23.4, [["Une pile", "#0f7a5c"], [" et une "], ["boucle fermée", "#0f7a5c"]], ["sans coupure, sans isolant : la lampe s'allume", "sans coupure : la lampe s'allume"]]];
    /* ---- circuit : lampe = 10 Ω ; éclat = part de la puissance normale (0,3 A) ---- */
    function ana(){ var E = 0, nl = 0, np = 0, op = false, o = {I:0, b:0, kd:"warn"}; el.forEach(function(e){ if (e === "p1"){ E += 1.5; np++; } else if (e === "p2"){ E -= 1.5; np++; } else if (e === "l") nl++; else if (e === "so" || e === "is") op = true; }); o.E = E; o.nl = nl; o.np = np; o.open = op;
      if (!np){ o.h = [["Pas de pile : "], ["rien ne bouge", "#c8372d"]]; o.p = "il manque un générateur"; o.m = "Aucun générateur dans le circuit : rien ne met les électrons en mouvement."; return o; }
      if (op){ var is = el.indexOf("is") >= 0; o.h = [["Circuit ouvert : "], ["0 A", "#c8372d"]]; o.p = is ? "le plastique est un isolant : il coupe la boucle" : "l'interrupteur coupe la boucle"; o.m = "Le circuit est <b>ouvert</b> : " + (is ? "un isolant" : "un interrupteur ouvert") + " suffit à empêcher tout courant."; return o; }
      if (!E){ o.h = [["Piles opposées : "], ["0 V", "#c8372d"]]; o.p = "leurs effets s'annulent, aucun courant"; o.m = "Les deux piles sont montées en opposition : leurs effets s'annulent, aucun courant."; return o; }
      if (!nl){ o.sc = true; o.I = 9; o.h = [["Court-circuit : "], ["danger", "#c8372d"]]; o.p = "aucune lampe pour limiter le courant"; o.m = "<b>Court-circuit !</b> La pile est reliée par des fils, sans aucun récepteur : très grand courant, la pile chauffe. À ne jamais faire."; return o; }
      var I = Math.abs(E) / (10 * nl); if (I > 0.4){ o.grille = true; o.I0 = I; o.h = [["Trop de tension : "], ["lampe grillée", "#c8372d"]]; o.p = nz(Math.abs(E), 1) + " V pour une lampe de 3 V : le filament casse"; o.m = "Trois piles pour une lampe de 3 V : l'intensité atteindrait " + nz(I, 2) + " A au lieu de 0,3 A. <b>Le filament casse</b> et le circuit est coupé."; return o; }
      o.I = I; o.b = Math.pow(I / 0.3, 2); o.kd = "ok"; var pc = D.fx(o.b * 100, 0) + " %"; o.h = [[nl > 1 ? "Les lampes brillent" + (o.b < 0.1 ? " à peine : " : " : ") : "La lampe brille : "], [nz(I, 3) + " A", CI]]; o.p = nz(Math.abs(E), 1) + " V : éclat " + pc; o.m = o.b > 0.8 ? "Circuit fermé : la lampe brille normalement. Le courant sort par la borne + de la pile." : "Circuit fermé, mais la tension est trop faible pour " + (nl > 1 ? "ces lampes" : "cette lampe de 3 V") + " : elle" + (nl > 1 ? "s brillent" : " brille") + " peu."; return o; }
    /* ---- géométrie : côté i du coin i au coin i + 1 ---- */
    var A = 0.92, B = 0.74, CO = [[-A, -B], [A, -B], [A, B], [-A, B]], ZF = 0.07, hl = 0.43, LG = [2 * A, 2 * B, 2 * A, 2 * B], PE = 4 * (A + B);
    function co(i, s){ var p = CO[i], q = CO[(i + 1) % 4], u = s / LG[i]; return [D.lerp(p[0], q[0], u), D.lerp(p[1], q[1], u)]; }
    function pr(i, s, z){ var p = co(i, LG[i] / 2 + s); return [p[0], p[1], z]; }   /* s compté depuis le milieu du côté */
    c.pointer(function(type, q){ var p = V.pt(q), b = -1, bd = 40; G.m.forEach(function(m, i){ var d = Math.hypot(p.x - m[0], p.y - m[1]); if (d < bd){ bd = d; b = i; } }); G.s.forEach(function(m, i){ if (Math.hypot(p.x - m[0], p.y - m[1]) < 24) b = i; });
      if (type === "down") G.d = [p.x, p.y, b]; if (orb.geste(type, p, p.y > 410)){ if (type !== "up") return; } if (type === "move"){ c.cv.style.cursor = b >= 0 ? "pointer" : p.y < 410 ? "grab" : "default"; return; }
      if (type === "up" && G.d && G.d[2] >= 0 && G.d[2] === b && Math.hypot(p.x - G.d[0], p.y - G.d[1]) < 7){ stop(); met(b, IDS[(IDS.indexOf(el[b]) + 1) % IDS.length]); k.redraw(); } });
    /* ---- objets ---- */
    /* cylindre couché de p à q (même hauteur) : facettes tournées vers l'œil ; bandes = [[u0, u1, couleur], …] */
    function rouleau(x, Y, p, q, r, ba){ var al = Math.PI / 4 + orb.a, ep = 0.6154797 + orb.e, vx = Math.sin(al) * Math.cos(ep), vy = Math.cos(al) * Math.cos(ep), vz = Math.sin(ep), L = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L, N = 26, i; function pt(u, f){ return [D.lerp(p[0], q[0], u) - uy * Math.cos(f) * r, D.lerp(p[1], q[1], u) + ux * Math.cos(f) * r, p[2] + Math.sin(f) * r]; }
      for (i = 0; i < N; i++){ var f0 = i / N * TAU, f1 = (i + 1) / N * TAU, fm = (f0 + f1) / 2, nx = -uy * Math.cos(fm), ny = ux * Math.cos(fm), n3 = Math.sin(fm); if (nx * vx + ny * vy + n3 * vz < -0.05) continue; var li = 0.52 * n3 + 0.30 * ny + 0.12 * nx; ba.forEach(function(b){ Y.poly(x, [pt(b[0], f0), pt(b[1], f0), pt(b[1], f1), pt(b[0], f1)], D.shade(b[2], li > 0 ? (n3 > 0.72 && n3 < 0.9 ? li * 1.05 : li * 0.5) : li * 1.1)); }); }
      var w = ux * vx + uy * vy, e = w > 0 ? 1 : 0, P = []; for (i = 0; i < N; i++) P.push(pt(e, i / N * TAU)); Y.poly(x, P, D.shade(ba[e ? ba.length - 1 : 0][2], 0.28)); }
    function badge(x, p, s, r){ D.disc(x, p[0], p[1], r + 1.4, "#ffffff"); D.disc(x, p[0], p[1], r, s > 0 ? "#d2301f" : CE); D.line(x, [[p[0] - r * 0.5, p[1]], [p[0] + r * 0.5, p[1]]], "#ffffff", r * 0.3); if (s > 0) D.line(x, [[p[0], p[1] - r * 0.5], [p[0], p[1] + r * 0.5]], "#ffffff", r * 0.3); }
    function bloc(x, Y, i, s0, s1, w, z0, h, col){ var p = pr(i, s0, 0), q = pr(i, s1, 0), a0 = Math.min(p[0], q[0]), a1 = Math.max(p[0], q[0]), b0 = Math.min(p[1], q[1]), b1 = Math.max(p[1], q[1]); if (i % 2) Y.boite(x, a0 - w, b0, z0, 2 * w, b1 - b0, h, col); else Y.boite(x, a0, b0 - w, z0, a1 - a0, 2 * w, h, col); }
    function objet(x, Y, i, e, n){ var m = pr(i, 0, 0), s; if (e === "fil") return;
      if (e[0] === "p"){ s = e === "p1" ? 1 : -1; bloc(x, Y, i, -0.44, 0.44, 0.15, 0, 0.05, n ? "#22314c" : "#3a475c"); var ch = chaud; rouleau(x, Y, pr(i, -0.36 * s, 0.20), pr(i, 0.35 * s, 0.20), 0.15, [[0, 0.05, n ? "#9fb0c6" : "#c9d2dc"], [0.05, 0.70, D.mix(n ? "#2c4a80" : "#27406f", "#c2361f", ch * 0.8)], [0.70, 0.94, D.mix("#e8912d", "#ff5a2a", ch * 0.8)], [0.94, 1, n ? "#9fb0c6" : "#c9d2dc"]]); var w = co(i, 0), t1 = pr(i, 0.35 * s, 0.20), t2 = pr(i, 0.42 * s, 0.20); rouleau(x, Y, t1, t2, 0.055, [[0, 1, n ? "#b6c5d8" : "#dfe5ec"]]); [-0.44, 0.44].forEach(function(z){ bloc(x, Y, i, z - 0.012, z + 0.012, 0.09, 0.05, 0.20, n ? "#8fa5c4" : "#aeb9c7"); }); return; }
      if (e === "l"){ lampe(x, Y, m[0], m[1], lum, n); return; }
      if (e[0] === "s"){ var a = lev[i] * 0.75, z = 0.13; bloc(x, Y, i, -0.42, 0.42, 0.14, 0, 0.05, n ? "#6b7f9f" : "#eef2f7"); [-0.29, 0.29].forEach(function(d){ var p = pr(i, d, 0); Y.cyl(x, p[0], p[1], 0.05, 0.05, 0.08, "#d2a84c"); }); var p0 = pr(i, -0.29, z), p1 = pr(i, -0.29 + 0.60 * Math.cos(a), z + 0.60 * Math.sin(a)), p2 = pr(i, -0.29 + 0.84 * Math.cos(a), z + 0.84 * Math.sin(a)); Y.tige(x, p0, p1, 0.055, n ? "#b6c5d8" : "#aab6c4"); Y.tige(x, p1, p2, 0.085, lev[i] > 0.5 ? "#d2301f" : "#1c8f6a"); return; }
      if (e === "is"){ [-1, 1].forEach(function(z){ bloc(x, Y, i, z * 0.36 - 0.07, z * 0.36 + 0.07, 0.06, 0.03, 0.15, n ? "#8fa5c4" : "#8c99aa"); }); bloc(x, Y, i, -0.34, 0.34, 0.11, 0.07, 0.10, n ? "#b06a8a" : "#eba3c0"); } }
    function lampe(x, Y, a, b, L, n){ var S = Y.S, gr = ana().grille && pop.every(function(p){ return p < 0.05; }); Y.ombre(x, a, b, 0.17, 0.22); Y.cyl(x, a, b, 0, 0.17, 0.06, n ? "#4a5f82" : "#4d5b70"); Y.cyl(x, a, b, 0.06, 0.085, 0.13, "#d8b052"); for (var j = 0; j < 3; j++){ var q = Y.I(a, b, 0.09 + j * 0.035); x.strokeStyle = "#8c6a22"; x.lineWidth = 1; x.beginPath(); x.ellipse(q[0], q[1], 0.085 * Y.rx, 0.085 * Y.ry, 0, 0, Math.PI); x.stroke(); }
      var p = Y.I(a, b, 0.36), R = 0.185 * S, y1 = Y.I(a, b, 0.18)[1]; if (L > 0.01){ var z = R * (2.0 + 1.9 * L); x.save(); x.globalAlpha *= Math.min(1, 0.45 + 0.55 * L); D.disc(x, p[0], p[1], z, D.rad(x, p[0], p[1], R * 0.5, z, [[0, "rgba(255,206,60,.85)"], [0.45, "rgba(255,206,60,.32)"], [1, "rgba(255,206,60,0)"]])); x.restore(); }
      x.beginPath(); x.moveTo(p[0] - R * 0.42, y1); x.quadraticCurveTo(p[0] - R * 0.46, p[1] + R * 0.95, p[0] - R * 0.80, p[1] + R * 0.6); x.arc(p[0], p[1], R, 2.498, 0.6435); x.quadraticCurveTo(p[0] + R * 0.46, p[1] + R * 0.95, p[0] + R * 0.42, y1); x.closePath(); var c0 = gr ? "#8d97a4" : D.mix(n ? "#c3d4ea" : "#f6fafd", "#fffbe6", Math.min(1, L * 2)), c1 = gr ? "#5f6a78" : D.mix(n ? "#8aa2c4" : "#bccbdb", "#ffc62e", Math.min(1, L * 1.6)); x.fillStyle = D.rad(x, p[0] - R * 0.3, p[1] - R * 0.35, R * 0.1, R * 1.5, [[0, c0], [1, c1]]); x.fill(); x.strokeStyle = n ? "rgba(220,235,255,.8)" : "rgba(70,95,125,.65)"; x.lineWidth = 1.3; x.stroke();
      var fc = L > 0.01 ? D.mix("#e0701a", "#ffffff", Math.min(1, L)) : gr ? "#2c3442" : "#6d7a8a", fy = p[1] + R * 0.05; D.line(x, [[p[0] - R * 0.16, y1], [p[0] - R * 0.34, fy]], n ? "#3b4d6a" : "#7c8898", 1.5); D.line(x, [[p[0] + R * 0.16, y1], [p[0] + R * 0.34, fy]], n ? "#3b4d6a" : "#7c8898", 1.5); var Z = []; for (j = 0; j <= 8; j++) Z.push([p[0] - R * 0.34 + j * R * 0.085, fy + (j % 2 ? -R * 0.16 : 0)]); if (gr){ D.line(x, Z.slice(0, 4), fc, 2); D.line(x, Z.slice(6), fc, 2); } else D.line(x, Z, fc, 2 + L); x.fillStyle = "rgba(255,255,255,.75)"; x.beginPath(); x.ellipse(p[0] - R * 0.45, p[1] - R * 0.5, R * 0.13, R * 0.26, 0.7, 0, TAU); x.fill(); }
    /* ---- schéma normalisé ---- */
    function symb(ctx, e, x, y, a, L, col, fd){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); function gomme(w){ D.raw(ctx, function(){ ctx.fillStyle = fd; ctx.fillRect(-w, -16, 2 * w, 32); }); }
      if (e[0] === "p"){ var s = e === "p1" ? 1 : -1; gomme(5); D.line(ctx, [[5 * s, -15], [5 * s, 15]], col, 2.2); D.line(ctx, [[-5 * s, -8], [-5 * s, 8]], col, 5); D.line(ctx, [[14 * s, -17], [14 * s, -9]], D.RED, 2); D.line(ctx, [[14 * s - 4, -13], [14 * s + 4, -13]], D.RED, 2); D.line(ctx, [[-14 * s - (a % Math.PI ? 0 : 4), -13 - (a % Math.PI ? 4 : 0)], [-14 * s + (a % Math.PI ? 0 : 4), -13 + (a % Math.PI ? 4 : 0)]], CE, 2); }
      else if (e === "l"){ D.raw(ctx, function(){ if (L > 0.01) D.disc(ctx, 0, 0, 30, D.rad(ctx, 0, 0, 10, 30, [[0, "rgba(255,200,50," + (0.25 + 0.5 * L) + ")"], [1, "rgba(255,200,50,0)"]])); D.disc(ctx, 0, 0, 14, L > 0.01 ? D.mix(fd, "#ffd75e", 0.35 + 0.65 * Math.min(1, L)) : fd); }); ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 14, 0, TAU); ctx.stroke(); D.line(ctx, [[-9.9, -9.9], [9.9, 9.9]], col, 2); D.line(ctx, [[9.9, -9.9], [-9.9, 9.9]], col, 2); }
      else if (e[0] === "s"){ gomme(16); D.line(ctx, e === "sf" ? [[-16, 0], [16, 0]] : [[-16, 0], [13, -15]], col, 2.4); D.raw(ctx, function(){ D.disc(ctx, -16, 0, 4, fd); D.disc(ctx, 16, 0, 4, fd); }); [-16, 16].forEach(function(z){ ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(z, 0, 3.4, 0, TAU); ctx.stroke(); }); }
      else if (e === "is"){ D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? "#b06a8a" : "#f3c3d6"; ctx.fillRect(-15, -8, 30, 16); }); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(-15, -8, 30, 16); } ctx.restore(); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), o = ana(), pret = pop.every(function(p){ return p < 0.05; }) && !el.some(function(e, i){ return e === "sf" && lev[i] > 0.05; }), sg = o.E > 0 ? 1 : -1, co1 = o.I > 0, i;
      /* tant qu'un objet tombe ou que l'interrupteur bouge, rien ne circule et le titre attend */
      if (pret) G.h = [o.h, o.p]; else { o.I = 0; o.b = 0; o.sc = o.grille = false; co1 = false; if (!G.h) G.h = [o.h, o.p]; }
      ctx.save(); ctx.translate(-V.ox, 0); Q.fond(ctx, c.W / V.sc, c.H / V.sc); ctx.restore();
      if (on) Q.head(ctx, W, h[1], h[2], t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, G.h[0], G.h[1]);
      var SS = Math.min(W / 3.76, 142), a1 = 1.10, b1 = 0.92, Y = Q.cadre(SS, W * 0.5, mob ? 262 : 256, dk, orb, [[-a1, -b1, 0], [a1, -b1, 0], [a1, b1, -0.16], [-a1, b1, -0.16], [-A, -B, 0.5], [A, -B, 0.5]], W, 84, 408);
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d" + Y.S.toFixed(1), function(x){ Y.socle(x, -a1, a1, -b1, b1, {sol:"parquet", ep:0.14}); });
        if (lum > 0.01) { var lp = el.indexOf("l"); if (lp >= 0){ var q = pr(lp, 0, 0); ctx.save(); ctx.beginPath(); [[-a1, -b1], [a1, -b1], [a1, b1], [-a1, b1]].forEach(function(g, n){ var w = Y.I(g[0], g[1], 0); ctx[n ? "lineTo" : "moveTo"](w[0], w[1]); }); ctx.clip(); Y.plan(ctx, [q[0], q[1], 0.001], [1, 0, 0], [0, 1, 0], function(x){ x.fillStyle = D.rad(x, 0, 0, 0.1, 0.75, [[0, "rgba(255,214,80," + 0.6 * Math.min(1, lum * 1.4) + ")"], [1, "rgba(255,214,80,0)"]]); x.beginPath(); x.arc(0, 0, 0.75, 0, TAU); x.fill(); }); ctx.restore(); } }
        /* fils : gaine claire, électrons dedans */
        var fc = D.mix(dk ? "#56698a" : "#cfd8e3", "#ff6a3a", chaud * 0.9), fb = D.mix(dk ? "#a9c1e2" : "#7d8da3", "#c2301a", chaud), LL = []; for (i = 0; i < 4; i++){ var z = ZF; if (el[i] === "fil") LL.push([pr(i, -LG[i] / 2, z), pr(i, LG[i] / 2, z)]); else { var hh = el[i] === "l" ? 0.13 : hl; LL.push([pr(i, -LG[i] / 2, z), pr(i, -hh, z)], [pr(i, hh, z), pr(i, LG[i] / 2, z)]); } }
        LL.forEach(function(l){ var p = Y.I(l[0][0], l[0][1], 0.004), q = Y.I(l[1][0], l[1][1], 0.004); D.line(ctx, [p, q], "rgba(50,35,15,.22)", Y.S * 0.075); }); LL.forEach(function(l){ D.line(ctx, l.map(function(p){ return Y.I(p[0], p[1], p[2]); }), fb, Y.S * 0.098); }); LL.forEach(function(l){ D.line(ctx, l.map(function(p){ return Y.I(p[0], p[1], p[2]); }), fc, Y.S * 0.074); });
        var N = 30, er = Math.max(2.6, Y.S * 0.034), E1 = []; function elec(p){ D.disc(ctx, p[0], p[1], er + 1, "#ffffff"); D.disc(ctx, p[0], p[1], er, CE); }
        for (i = 0; i < N; i++){ var s = (((i / N + ph) % 1) + 1) % 1 * PE, j = 0; while (s > LG[j]){ s -= LG[j]; j++; } var u = s - LG[j] / 2, e = el[j], g = e === "is" ? 0.34 : e === "so" ? 0.29 : 0; if (Math.abs(u) < g) continue; var a = co(j, s), w = Math.sin(T0 * 7 + i * 2) * (co1 ? 0 : 0.8); if (e === "sf" && Math.abs(u) < 0.42) E1.push([j, a, w]); else if (e === "fil" || Math.abs(u) > (e === "l" ? 0.15 : 0.40)){ var p = Y.I(a[0], a[1], ZF + 0.01); elec([p[0] + w, p[1]]); } }
        /* sens du courant : flèches orange posées sur la platine, devant les fils */
        if (co1) [0, 2].forEach(function(i){ var z0 = i ? 0.34 : -0.84, z1 = i ? 0.86 : -0.26, p0 = pr(i, sg > 0 ? z0 : z1, 0.01), p1 = pr(i, sg > 0 ? z1 : z0, 0.01); p0[1] += i ? 0.11 : 0.25; p1[1] += i ? 0.11 : 0.25; Y.fleche(ctx, p0, p1, mob ? 3.6 : 4.8, dk ? "#ffa25c" : CI); });
        /* numéros des côtés, peints sur la platine */
        if (!on) for (i = 0; i < 4; i++){ var d = [[0, -1], [1, 0], [0, 1], [-1, 0]][i], n0 = pr(i, 0, 0), np = Y.I(n0[0] - d[0] * 0.40, n0[1] - d[1] * 0.40, 0); D.disc(ctx, np[0], np[1], 9.5, dk ? "#1b2c47" : "#ffffff"); D.T(ctx, String(i + 1), np[0], np[1] + 0.5, {s:13, w:800, c:dk ? "#ffffff" : "#10305c"}); }
        CO.forEach(function(p){ Y.cyl(ctx, p[0], p[1], 0, 0.062, 0.125, "#d2a84c"); });
        /* objets, du fond vers l'avant ; un objet posé tombe de haut */
        Y.trie(ctx, el.map(function(e, i){ var m = pr(i, 0, 0); return [m[0], m[1], function(){ ctx.save(); var z = D.ease(pop[i]); ctx.globalAlpha *= 1 - z * 0.75; ctx.translate(0, -z * 0.55 * Y.vz); objet(ctx, Y, i, e, dk); ctx.restore(); E1.forEach(function(q){ if (q[0] !== i) return; var p = Y.I(q[1][0], q[1][1], 0.17); elec(p); }); }]; }));
        el.forEach(function(e, i){ if (e[0] !== "p" || pop[i] > 0.3) return; var s = e === "p1" ? 1 : -1, r = Math.max(7.5, Y.S * 0.078); [1, -1].forEach(function(z){ var q = pr(i, 0.40 * s * z, 0.47); badge(ctx, Y.I(q[0], q[1], q[2]), z, r); }); });
        if (chaud > 0.05) el.forEach(function(e, i){ if (e[0] !== "p") return; var q = pr(i, 0, 0.42), p = Y.I(q[0], q[1], q[2]); for (var n = 0; n < 5; n++){ var w = (T0 * 0.6 + n * 0.21) % 1; ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * w) * 0.8 * chaud; ctx.strokeStyle = "#e0381f"; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.beginPath(); for (var f = 0; f <= 8; f++) ctx[f ? "lineTo" : "moveTo"](p[0] + (n - 2) * 11 + Math.sin(f * 0.9 + T0 * 4 + n) * 2.5, p[1] - w * 26 - f * 2.4); ctx.stroke(); ctx.restore(); } });
      });
      for (i = 0; i < 4; i++){ var gm = pr(i, 0, 0.18); G.m[i] = Y.I(gm[0], gm[1], gm[2]); }
      /* étiquette de la lampe */
      var li = el.indexOf("l"), fs = mob ? 13.5 : 15; if (li >= 0 && pop[li] < 0.3){ var lq = pr(li, 0, 0.56), pt = Y.I(lq[0], lq[1], lq[2]), tx = o.grille ? "grillée" : o.b > 0.01 ? "éclat " + D.fx(o.b * 100, 0) + " %" : "éteinte", dl = [[0, -1], [1, 0], [0, 1], [-1, 0]][li], tg = Y.I(lq[0] + dl[0] * 0.60, lq[1] + dl[1] * 0.60, li === 1 || li === 2 ? 0.05 : 0.62), pb = Y.I(lq[0] + dl[0] * 0.10, lq[1] + dl[1] * 0.10, 0.34); Q.tag(ctx, tg[0], D.clamp(tg[1], 92, 392), [[tx, o.grille ? "#c8372d" : o.b > 0.01 ? "#0f7a5c" : "#5f6b7a", fs]], pb[0], pb[1], W); }
      if (!SFA.studio) orb.conseil(ctx, 92, 398, T0);
      /* carte : schéma normalisé à gauche, intensité et éclat à droite */
      var x0 = 14, y0 = 416, w0 = W - 28, h0 = H - y0 - 12; Q.carte(ctx, x0, y0, w0, h0); var fd = dk ? "#16243a" : "#ffffff", sw = Math.min(250, w0 * 0.49), sx = x0 + 30, sy = y0 + 50, sh = h0 - 84, col = D.INK; D.T(ctx, mob ? "schéma" : "schéma du circuit", x0 + 16, y0 + 17, {s:13.5, w:800, c:D.MUT, a:"left"});
      D.line(ctx, [[sx, sy], [sx + sw, sy], [sx + sw, sy + sh], [sx, sy + sh], [sx, sy]], o.sc ? "#c8372d" : col, 2.2); G.s = [[sx + sw / 2, sy], [sx + sw, sy + sh / 2], [sx + sw / 2, sy + sh], [sx, sy + sh / 2]];
      el.forEach(function(e, i){ symb(ctx, e, G.s[i][0], G.s[i][1], i * Math.PI / 2, lum, col, fd); });
      if (co1) [[0.2, 0, 1, 0], [0.82, 0, 1, 0], [0.2, 1, -1, 0], [0.82, 1, -1, 0]].forEach(function(f){ var px = sx + sw * f[0], py = sy + sh * f[1], a = (f[2] * sg > 0 ? 0 : Math.PI); ctx.save(); ctx.translate(px, py); ctx.rotate(a); ctx.fillStyle = CI; ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-6, -6.5); ctx.lineTo(-6, 6.5); ctx.closePath(); ctx.fill(); ctx.restore(); });
      var rx = sx + sw + 32, rw = x0 + w0 - 16 - rx; D.fit(ctx, ["intensité du courant", "intensité"], rx, y0 + 24, rw, {s:13.5, w:800, c:D.MUT, a:"left"}); D.T(ctx, o.sc ? "très grande" : nz(o.I, 3) + " A", rx, y0 + 50, {s:o.sc ? (mob ? 16 : 20) : mob ? 24 : 28, w:900, c:o.sc ? D.RED : o.I ? CI : D.MUT, a:"left"});
      D.fit(ctx, ["éclat de la lampe", "éclat"], rx, y0 + 84, rw, {s:13.5, w:800, c:D.MUT, a:"left"}); D.raw(ctx, function(){ D.rr(ctx, rx, y0 + 96, rw, 14, 7); ctx.fillStyle = dk ? "#2a3b57" : "#e3eaf3"; ctx.fill(); if (lum > 0.01){ D.rr(ctx, rx, y0 + 96, Math.max(14, rw * Math.min(1, lum)), 14, 7); ctx.fillStyle = D.lin(ctx, rx, 0, rx + rw, 0, [[0, "#ffb02e"], [1, "#ffd75e"]]); ctx.fill(); } });
      ctx.save(); ctx.fillStyle = CI; ctx.beginPath(); ctx.moveTo(rx + 13, y0 + 136); ctx.lineTo(rx, y0 + 130); ctx.lineTo(rx, y0 + 142); ctx.closePath(); ctx.fill(); ctx.restore(); D.T(ctx, mob ? "courant" : "sens du courant", rx + 20, y0 + 136, {s:13.5, w:700, c:CI, a:"left"}); D.disc(ctx, rx + 6, y0 + 157, 5.4, CE); D.fit(ctx, ["électrons : sens inverse", "électrons"], rx + 20, y0 + 157, rw - 16, {s:13.5, w:700, c:CE, a:"left"}); V.end();
      ro.set(0, nz(Math.abs(o.E), 1) + " V"); ro.set(1, o.sc ? "très grande" : nz(o.I, 3) + " A"); ro.set(2, o.grille ? "grillée" : o.nl ? (o.b > 0.01 ? D.fx(o.b * 100, 0) + " %" : "éteinte") : "pas de lampe"); nt(o.m, o.kd); }
    k.draw(function(){ if (!demo.on) sel.forEach(function(s, i){ met(i, s.value); }); render(); });
    k.loop(function(){ var dt = tick(), o, i, z; T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } o = ana(); for (i = 0; i < 4; i++){ pop[i] = Math.max(0, pop[i] - dt * 2.4); z = el[i] === "so" ? 1 : 0; lev[i] += D.clamp(z - lev[i], -dt * 4, dt * 4); }
      var ok = pop.every(function(p){ return p < 0.05; }) && !el.some(function(e, i){ return e === "sf" && lev[i] > 0.05; }); z = ok ? o.b : 0; lum += (z - lum) * Math.min(1, dt * 9); if (Math.abs(lum - z) < 0.004) lum = z; chaud += ((o.sc ? 1 : 0) - chaud) * Math.min(1, dt * 2); if (chaud < 0.004) chaud = 0;
      if (ok && o.I) ph -= (o.E > 0 ? 1 : -1) * dt * (0.035 + 0.24 * Math.min(0.5, o.I)); render(); }).play(); drive(0); pop = [0, 0, 0, 0];
  }
});
})();
/* </v8 p3-c02-atelier> */

/* ---------- 2 · Testeur de conducteurs et d'isolants ---------- */
var MAT=[
 ["cuivre","Cuivre (fil)",1,"c","des électrons libres","Cuivre","#d99a5b"],["alu","Aluminium (papier alu)",1,"c","des électrons libres","Alu","#cfd5dc"],["fer","Fer (clou)",0.95,"c","des électrons libres","Fer","#8e98a6"],
 ["graph","Graphite (mine de crayon)",0.8,"c","des électrons libres","Graphite","#4a4f58"],["sel","Eau salée",0.35,"c","des ions (Na⁺ et Cl⁻) qui se déplacent","Eau salée","#9ec9ef"],["robi","Eau du robinet",0.04,"c","quelques ions dissous seulement","Robinet","#c3dff5"],
 ["dist","Eau distillée (très pure)",0,"i","presque aucune charge mobile","Eau pure","#e3f0fa"],["plast","Plastique (règle)",0,"i","aucune charge mobile","Plastique","#e8b6c8"],["verre","Verre",0,"i","aucune charge mobile","Verre","#d5ecee"],
 ["bois","Bois sec",0,"i","aucune charge mobile","Bois","#c9a273"],["rub","Caoutchouc",0,"i","aucune charge mobile","Gomme","#5b5f66"],["air","Air sec",0,"i","aucune charge mobile","Air","#f3f6fa"]];
SIM("p3-c02-materiaux", function(k,S){
  var c = mkc(k,0.62,1.08);
  var sel = k.select("Objet testé", MAT.map(function(m){ return [m[0],m[1]]; }), "cuivre");
  var pr = k.seg("Ton pronostic", [["c","Conducteur"],["i","Isolant"]], "c");
  var ro = k.readouts(["Lampe","Charges mobiles","Pronostics justes"]);
  var nt = k.note("","");
  var tot=0, ok=0, tiles=[], ph=0, seen={};
  var lp=k.loop(function(dt){ ph+=dt; k.redraw(); }); lp.play();
  function test(id){ var m=MAT.filter(function(x){return x[0]===id;})[0]; sel.set(id); if(!seen[id]){ seen[id]=1; tot++; if(pr.value===m[3]) ok++; } }
  c.pointer(function(t,p){ if(t!=="down") return; tiles.forEach(function(r){ if(p.x>=r[0]&&p.x<=r[0]+r[2]&&p.y>=r[1]&&p.y<=r[1]+r[3]) test(r[4]); }); k.redraw(); });
  k.button("Recommencer le décompte", function(){ tot=0; ok=0; seen={}; });
  k.draw(function(){
    paper(c); var W=c.W,H=c.H,f=fs(c), m=MAT.filter(function(x){return x[0]===sel.value;})[0];
    var ha=W<430?150:215, x0=W*0.07,x1=W*0.6,y0=ha*0.2,y1=ha*0.72;
    var path=[[x0,y1],[x0,y0],[x1,y0],[x1,y1]];
    wire(c,[[x0,y1],[x0,y0],[x1,y0],[x1,y1],[(x0+x1)/2+hw,y1]],WC,3.4); wire(c,[[(x0+x1)/2-hw,y1],[x0,y1]],WC,3.4);
    pile(c,x0,(y0+y1)/2,-Math.PI/2,true);
    var tx=(x0+x1)/2, hw=Math.min(54,(x1-x0)*0.3), br=m[2]>0?Math.pow(m[2],1.5):0;
    lamp(c,tx,y0,15,br,false); chip(c,"lampe",tx,y0-26,P.grey,{size:f-1});
    /* pinces crocodile et échantillon */
    [-hw,hw].forEach(function(dx){ rect(c,tx+dx-8,y1-8,16,16,"#cfd6e0","#6c7a90",1.6,3); circ(c,tx+dx,y1,3,"#6c7a90"); });
    rect(c,tx-hw+10,y1-11,2*hw-20,22,m[6],"#6c7a90",2,m[3]==="c"&&m[2]<0.5?11:4);
    if (m[0]==="air") for (var i=0;i<6;i++) circ(c,tx-36+i*14,y1+Math.sin(ph*2+i)*3,1.6,"#bcc7d6");
    chip(c,m[1].split(' (')[0],tx,y1+26,P.ink,{size:f-0.5});
    if (br>0.05) flow(c,[[x0,y1],[x0,y0],[x1,y0],[x1,y1]],-ph*0.2*(0.4+m[2]),Math.round(6+br*8),"#3d78e0",3);
    /* zoom sur le matériau */
    var zr=Math.min(ha*0.36,W*0.15), zx=W*0.82, zy=ha*0.46;
    var g=c.ctx; g.save(); g.beginPath(); g.arc(zx,zy,zr,0,PI2); g.clip(); g.fillStyle=m[3]==="c"?"#f2e6d6":"#ecebe6"; g.fillRect(zx-zr,zy-zr,2*zr,2*zr);
    for (var gx=-2;gx<=2;gx++) for (var gy=-2;gy<=2;gy++){ var X=zx+gx*zr*0.45, Y=zy+gy*zr*0.45; if(Math.hypot(X-zx,Y-zy)<zr+8) T(c,m[3]==="c"&&m[2]>0.5?"+":"•",X,Y,{size:m[3]==="c"&&m[2]>0.5?15:11,color:m[3]==="c"&&m[2]>0.5?"#d2685c":"#9aa3b0",weight:800}); }
    var nbl=m[2]>0.5?16:m[2]>0.02?8:0;
    for (i=0;i<nbl;i++){ var bx=zx+(((i*37)%17)/17-0.5)*zr*1.6, by=zy+(((i*53)%19)/19-0.5)*zr*1.6; var vx=(m[2]>0.5?-1:0)*((ph*40*m[2]+i*20)%(zr*1.8)); var ex=bx+(m[2]>0.5?-1:1)*0; ex=zx-zr*0.9+((((bx-zx+zr*0.9)+(m[2]>0.5?-1:1)*ph*38)%(zr*1.8))+zr*1.8)%(zr*1.8); circ(c,ex+Math.sin(ph*4+i),by+Math.cos(ph*3+i),3.2,m[2]>0.5?"#2f6bdc":(i%2?"#d2685c":"#2f6bdc"),"#fff",1); }
    g.restore(); circ(c,zx,zy,zr,null,"#6c7a90",2.4);
    chip(c,m[3]==="c"?(m[2]>0.5?"zoom : électrons libres":"zoom : ions mobiles"):"zoom : pas de charges mobiles",zx,zy+zr+17,P.grey,{size:f-1});
    /* étagère d'objets cliquables */
    var cols=W<430?3:6, tw=(W-20)/cols-6, th=W<430?36:40, sx=13, sy=ha+34; tiles=[];
    MAT.forEach(function(q,i){ var r=Math.floor(i/cols), cc=i%cols, X=sx+cc*(tw+6), Y=sy+r*(th+7), on=q[0]===sel.value;
      rect(c,X,Y,tw,th,on?"#fff":"#fbfcfe",on?P.acc:"#cfd6e0",on?2.6:1.2,9); rect(c,X+6,Y+th/2-6,12,12,q[6],"#6c7a90",1,q[3]==="c"?6:2); T(c,q[5],X+22,Y+th/2+1,{size:f-1.5,color:P.ink,align:"left"}); tiles.push([X,Y,tw,th,q[0]]); });
    chip(c,"Clique sur un objet pour le placer dans le circuit",W/2,ha+14,P.grey,{size:f-1});
    ro.set(0, m[2]>0.9?"brille fort":m[2]>0.6?"brille":m[2]>0.15?"brille faiblement":m[2]>0.01?"à peine visible":"éteinte");
    ro.set(1, m[4]); ro.set(2, ok+" / "+tot);
    var good = pr.value===m[3];
    nt.set((good?"<b>Bien vu.</b> ":"<b>Pas tout à fait.</b> ")+(m[3]==="c"?"Ce matériau est un <b>conducteur</b> : il contient "+m[4]+".":"Ce matériau est un <b>isolant</b> : il ne contient "+m[4]+".")+(m[0]==="sel"||m[0]==="robi"?" Lampe moins brillante car le courant est plus faible : la solution gêne davantage le passage des charges.":""), good?"ok":"warn");
  });
});

/* ---------- 3 · Dans le fil : la dérive lente ---------- */
/* <v8 p3-c02-microscope> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré » : le fil ouvert en grand, ions en réseau, électrons qui s'agitent et dérivent ; dessous le circuit réel et une règle graduée */
var H = 620, CE = "#2a6bd4", CS = "#e07b12", nz = D.nz;
SFA.sim({
  id:"p3-c02-microscope", ch:"c02", tag:"Originale",
  titre:"Dans le fil : la dérive lente des électrons",
  resume:"Ferme l'interrupteur : tous les électrons partent en même temps, mais chacun avance de quelques millimètres par minute.",
  but:"Clique sur l'interrupteur et regarde l'électron orange dans le fil grossi. Change l'intensité, ou tire le bord du fil pour changer sa section : la règle du bas montre de combien il avance en une minute.",
  aRetenir:"Le courant dans un métal est un déplacement d'ensemble d'électrons libres. Ils sont déjà présents partout dans le circuit et se mettent en mouvement presque en même temps : la lampe s'allume aussitôt. Mais chacun avance très lentement, moins d'un dixième de millimètre par seconde pour 1 A dans un fil de 1 mm².",
  piege:"Les électrons ne courent pas de la pile à la lampe : ceux qui l'allument étaient déjà dans le filament. Et ils vont de la borne − vers la borne + : le sens contraire du courant. Sur le dessin, les ions sont très grossis et le mouvement est accéléré.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, drag = null, X = 0, PL = 0, suiv = {x:150, y:0, tr:[]}, v = {I:1, S:1}, f = 0, lum = 0;
    var I = k.slider("Intensité du courant", 0.1, 5, 0.1, 1, "A", function(){ stop(); }), Sx = k.slider("Section du fil de cuivre", 0.5, 4, 0.5, 1, "mm²", function(){ stop(); });
    var sw = k.seg("Interrupteur", [["0", "Ouvert"], ["1", "Fermé"]], "0", function(){ stop(); });
    var demo = D.demo(k, function(){ I.set(1); drive(0); }), ro = k.readouts(["Avance d'un électron", "Temps pour 1 m de fil", "Mise en route du courant"]), nt = D.note(k);
    function stop(){ if (demo.on) Sx.set(Math.round(Sx.value * 2) / 2); demo.stop(); v.I = +I.value; v.S = +Sx.value; f = sw.value === "1" ? 1 : 0; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v.S = va(t, [[15.6, 1], [16.8, 0.5], [24.9, 0.5], [25.6, 1]]); v.I = 1; f = t > 1.7 && t < 25.6 ? 1 : 0; Sx.set(v.S); var s = f ? "1" : "0"; if (sw.value !== s) sw.set(s); }
    var TI = [[0, "Lampe allumée aussitôt : pourquoi ?", null],
      [3.5, [["Les électrons ", CE], ["sont déjà partout"]], ["dans le fil, dans la pile et dans la lampe"]],
      [7.2, "Ils partent tous ensemble", ["mais avancent-ils vite ? Suis l'électron orange", "suis l'électron orange"]],
      [11, [["4,4 mm ", CS], ["en 1 minute"]], ["avec 1 A dans un fil de 1 mm² de section", "1 A dans un fil de 1 mm²"]],
      [15.6, "Fil plus fin : ils vont plus vite", ["même courant, mais 2 fois moins de place"]],
      [20.4, "Lents, mais partis tous ensemble", ["voilà pourquoi la lampe s'allume aussitôt"]]];
    /* ---- agitation : ligne brisée entre des points tirés une fois pour toutes ---- */
    function hz(a, b){ var s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }
    function zig(j, T, q){ var ta = 0.26 + 0.16 * hz(j, 9), z = T / ta + 7 * hz(j, 5), n = Math.floor(z); return D.lerp(hz(j * 3 + q, n), hz(j * 3 + q, n + 1), z - n) * 2 - 1; }
    var LG = 660, N = 96, E0 = [], i; for (i = 0; i < N; i++) E0.push([(i * 0.61803) % 1 * LG, (hz(i, 2) * 2 - 1) * 100]);
    function rayon(s){ return 84 * Math.pow(s, 0.18); }
    function vit(){ return v.I / (8.5e28 * 1.602e-19 * v.S * 1e-6) * 1e3; }   /* mm/s */
    function ch(x){ return x >= 9.95 ? 0 : x >= 0.995 ? 1 : 2; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), pr = G.sw && D.inBox(G.sw, p, 8) ? "sw" : G.po && Math.hypot(p.x - G.po[0], p.y - G.po[1]) < 28 ? "S" : null;
      if (type === "move"){ c.cv.style.cursor = pr === "sw" ? "pointer" : pr ? "ns-resize" : "default"; return; }
      if (type === "down" && pr === "sw"){ var z = sw.value === "1" ? "0" : "1"; stop(); sw.set(z); stop(); } if (type === "down" && pr === "S"){ stop(); drag = {y:p.y, r:rayon(v.S)}; }
      if (type === "drag" && drag){ var r = D.clamp(drag.r - (p.y - drag.y), rayon(0.5), rayon(4)), s = Math.pow(r / 84, 1 / 0.18); Sx.set(D.clamp(Math.round(s * 2) / 2, 0.5, 4)); stop(); } if (type === "up") drag = null; k.redraw(); });
    /* ---- objets ---- */
    function boule(ctx, x, y, r, a, b, z){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.25, [[0, a], [0.55, b], [1, z]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
    function ion(ctx, x, y, r, al){ ctx.save(); ctx.globalAlpha *= al; D.disc(ctx, x + 2, y + 3, r, "rgba(70,30,10,.22)"); boule(ctx, x, y, r, "#ffd9c4", "#ec8d6d", "#b5502f"); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = r * 0.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - r * 0.4, y); ctx.lineTo(x + r * 0.4, y); ctx.moveTo(x, y - r * 0.4); ctx.lineTo(x, y + r * 0.4); ctx.stroke(); ctx.restore(); }
    function elec(ctx, x, y, r){ boule(ctx, x, y, r, "#b9d6ff", "#3f83ee", "#1a4aa6"); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y); ctx.stroke(); }
    function gaine(ctx, x0, x1, cy, R, bout, dk){ var g = D.lin(ctx, 0, cy - R, 0, cy + R, dk ? [[0, "#5c6b82"], [0.25, "#9fb0c8"], [0.6, "#4a5a72"], [1, "#1d2a3e"]] : [[0, "#3b4b62"], [0.22, "#8b9db6"], [0.55, "#33445c"], [1, "#152236"]]); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, cy - R); ctx.lineTo(x1, cy - R); if (bout) ctx.ellipse(x1, cy, R * 0.17, R, 0, -Math.PI / 2, Math.PI / 2); else ctx.lineTo(x1, cy + R); ctx.lineTo(x0, cy + R); if (!bout) ctx.ellipse(x0, cy, R * 0.17, R, 0, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fill(); if (bout){ ctx.beginPath(); ctx.ellipse(x1, cy, R * 0.17, R, 0, 0, 6.2832); ctx.fillStyle = dk ? "#2b3a52" : "#22324a"; ctx.fill(); } }
    function fil(ctx, W, cy, R, dk){ var xa = 20, xb = W - 20, wa = mobile(W) ? 40 : 52, wb = W - wa + 2, ri = R - 11, j, a, b, T = T0;
      gaine(ctx, -30, xa, cy, R + 9, 1, dk);
      ctx.fillStyle = D.lin(ctx, 0, cy - R, 0, cy + R, [[0, "#9c5324"], [0.16, "#e9a871"], [0.3, "#ffdcb8"], [0.5, "#d98a4f"], [0.82, "#a65a28"], [1, "#6d3713"]]); ctx.beginPath(); ctx.moveTo(xa, cy - R); ctx.lineTo(xb + 4, cy - R); ctx.lineTo(xb + 4, cy + R); ctx.lineTo(xa, cy + R); ctx.ellipse(xa, cy, R * 0.17, R, 0, Math.PI / 2, Math.PI * 1.5); ctx.fill();
      /* fenêtre ouverte dans le cuivre */
      ctx.save(); D.rr(ctx, wa, cy - ri, wb - wa, 2 * ri, 22); ctx.fillStyle = D.lin(ctx, 0, cy - ri, 0, cy + ri, dk ? [[0, "#1c130d"], [0.5, "#3a281b"], [1, "#22170f"]] : [[0, "#ecc79d"], [0.35, "#fdf0e0"], [0.7, "#fbe6cd"], [1, "#edcba3"]]); ctx.fill(); ctx.clip();
      for (a = -1; a < 14; a++) for (b = -2; b <= 2; b++){ var yy = b * 42 - 10; if (Math.abs(yy) + 13 < ri + 6) ion(ctx, a * 50 + 22, cy + yy, 10.5, dk ? 0.28 : 0.34); }
      var L = []; for (j = 1; j < N; j++){ var e = E0[j], x = ((e[0] + X + 15 * zig(j, T, 0)) % LG + LG) % LG - 30, y = e[1] + 13 * zig(j, T, 1); if (Math.abs(y) < ri - 7) L.push([x, cy + y, j]); }
      L.forEach(function(e){ if (e[2] % 2) elec(ctx, e[0], e[1], 5.4); });
      for (a = -1; a < 14; a++) for (b = -2; b <= 2; b++) if (Math.abs(b * 42) + 14 < ri + 5) ion(ctx, a * 50 - 3 + 1.3 * Math.sin(T * 9 + a * 2.1 + b), cy + b * 42 + 1.3 * Math.cos(T * 8 + a + b * 3.3), 14.5, 1);
      L.forEach(function(e){ if (!(e[2] % 2)) elec(ctx, e[0], e[1], 6.2); });
      /* électron suivi et sa trace */
      var tr = suiv.tr, n = tr.length; for (j = 1; j < n; j++){ ctx.globalAlpha = 0.9 * j / n; D.line(ctx, [[tr[j - 1][0], cy + tr[j - 1][1]], [tr[j][0], cy + tr[j][1]]], "#f08a1c", 2.6); } ctx.globalAlpha = 1; var sx = suiv.x + 20 * zig(200, T, 0), sy = suiv.yy || 0; D.disc(ctx, sx, cy + sy, 15, "rgba(240,138,28,.25)"); boule(ctx, sx, cy + sy, 9, "#ffe2b8", "#f59a2b", "#b85a04"); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx - 4, cy + sy); ctx.lineTo(sx + 4, cy + sy); ctx.stroke();
      ctx.fillStyle = D.lin(ctx, 0, cy - ri, 0, cy - ri + 16, [[0, "rgba(80,35,10,.45)"], [1, "rgba(80,35,10,0)"]]); ctx.fillRect(wa, cy - ri, wb - wa, 16); ctx.restore();
      ctx.strokeStyle = "rgba(110,55,20,.75)"; ctx.lineWidth = 1.6; D.rr(ctx, wa, cy - ri, wb - wa, 2 * ri, 22); ctx.stroke(); gaine(ctx, xb, W + 30, cy, R + 9, 0, dk); return {wa:wa, wb:wb, ri:ri}; }
    function mobile(W){ return W < 420; }
    function pile(ctx, x, y, w, h){ D.rr(ctx, x + 2, y - h / 2 + 4, w, h, 5); ctx.fillStyle = "rgba(15,27,45,.18)"; ctx.fill(); var g = function(a, b, c2){ return D.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, a], [0.28, b], [1, c2]]); }; D.rr(ctx, x + w - 4, y - h * 0.2, 9, h * 0.4, 2); ctx.fillStyle = g("#8a93a0", "#eef1f5", "#6d7683"); ctx.fill(); D.rr(ctx, x, y - h / 2, w, h, 5); ctx.fillStyle = g("#2a3547", "#5c6c86", "#141d2c"); ctx.fill(); ctx.save(); D.rr(ctx, x, y - h / 2, w, h, 5); ctx.clip(); ctx.fillStyle = g("#b83329", "#f0786d", "#8f231b"); ctx.fillRect(x + w * 0.62, y - h / 2, w * 0.38, h); ctx.restore(); D.T(ctx, "−", x + 13, y, {s:19, w:900, c:"#9cc8ff"}); D.T(ctx, "pile", x + w * 0.37, y + 0.5, {s:13, w:800, c:"#ffffff"}); D.T(ctx, "+", x + w * 0.81, y, {s:19, w:900, c:"#ffffff"}); }
    function lampe(ctx, x, y, b, dk){ if (b > 0.02) D.disc(ctx, x, y - 27, 42, D.rad(ctx, x, y - 27, 6, 42, [[0, "rgba(255,205,70," + 0.85 * b + ")"], [1, "rgba(255,205,70,0)"]])); ctx.beginPath(); ctx.arc(x, y - 28, 15, 0, 6.2832); ctx.fillStyle = b > 0.02 ? D.rad(ctx, x - 3, y - 31, 1, 17, [[0, "#fffbe6"], [0.6, D.mix(dk ? "#33465f" : "#e8eef5", "#ffdc5c", b)], [1, D.mix("#b9c6d6", "#f5b92a", b)]]) : D.rad(ctx, x - 4, y - 33, 1, 18, [[0, "#ffffff"], [0.7, dk ? "#4b607d" : "#e2e9f1"], [1, "#a9b8ca"]]); ctx.fill(); ctx.strokeStyle = dk ? "#9db3cf" : "#6a7c93"; ctx.lineWidth = 1.4; ctx.stroke(); D.line(ctx, [[x - 5, y - 14], [x - 5, y - 27], [x - 2, y - 32], [x, y - 27], [x + 2, y - 32], [x + 5, y - 27], [x + 5, y - 14]], b > 0.02 ? "#c05a00" : "#55657a", 1.6); D.rr(ctx, x - 8, y - 15, 16, 16, 3); ctx.fillStyle = D.lin(ctx, x - 8, 0, x + 8, 0, [[0, "#7c8796"], [0.35, "#eef1f5"], [1, "#667080"]]); ctx.fill(); [0, 5, 10].forEach(function(z){ D.line(ctx, [[x - 8, y - 11 + z], [x + 8, y - 12.5 + z]], "rgba(40,55,75,.55)", 1.2); }); }
    function inter(ctx, x, y, f, dk){ D.rr(ctx, x - 34, y - 6, 68, 20, 6); ctx.fillStyle = D.lin(ctx, 0, y - 6, 0, y + 14, [[0, dk ? "#5d7190" : "#f7f9fc"], [1, dk ? "#2c3d57" : "#c4cedb"]]); ctx.fill(); ctx.strokeStyle = "rgba(60,80,105,.55)"; ctx.lineWidth = 1; ctx.stroke(); var a = f ? 0 : -0.55, x0 = x + 21, L = 42; D.line(ctx, [[x0, y - 5], [x0 - L * Math.cos(a), y - 5 + L * Math.sin(a)]], "#8a5a1a", 7); D.line(ctx, [[x0, y - 6], [x0 - L * Math.cos(a), y - 6 + L * Math.sin(a)]], "#e8b04a", 4); boule(ctx, x0, y - 5, 5.5, "#ffffff", "#aab6c6", "#5c6a7e"); boule(ctx, x - 21, y - 5, 5.5, "#ffffff", "#aab6c6", "#5c6a7e"); D.disc(ctx, x0 - L * Math.cos(a), y - 6 + L * Math.sin(a), 6.5, f ? "#1c8f6a" : "#d2453a"); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = mobile(W), on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), vd = f ? vit() : 0, mn = vd * 60, cy = 203, R = rayon(v.S), q = 1, s1 = Math.round(v.S * 100) / 100;
      if (on) q = t < 15.6 ? D.u(t, 8, 10.8) : t < 20.4 ? D.u(t, 17, 19.6) : 1; if (on && t < 8) q = 0;
      var d = mn * q, sec = f ? Math.round(60 * q) : 0, xj = 1000 / vd, tp = !f ? "—" : xj < 5400 ? D.fx(xj / 60, 0) + " min" : xj < 172800 ? D.fx(xj / 3600, 1) + " h" : D.fx(xj / 86400, 1) + " jours";
      if (on && !h[2]){ D.card(ctx, 10, 10, W - 20, 72); D.fit(ctx, h[1], W / 2, 46, W - 46, {s:mob ? 23 : 27, w:800}); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else if (f) D.head(ctx, W, [[D.fx(mn, ch(mn)) + " mm ", CS], ["en 1 minute"]], [nz(v.I, 1) + " A dans " + nz(s1, 1) + " mm² de cuivre : " + tp + " pour faire 1 m", nz(v.I, 1) + " A dans " + nz(s1, 1) + " mm² : 1 m en " + tp]); else D.head(ctx, W, "Circuit ouvert : pas de courant", ["les électrons s'agitent sur place, dans tous les sens", "les électrons s'agitent sur place"]);
      /* faisceau : du petit circuit vers le fil grossi */
      var yc = 352, yt = yc + 52, yb = yc + 112, xl = 34, xr = W - 30, lx = W * 0.5; D.card(ctx, 10, yc, W - 20, 142);
      D.raw(ctx, function(){ var wa = mob ? 40 : 52; ctx.fillStyle = D.lin(ctx, 0, cy + R - 10, 0, yt, dk ? [[0, "rgba(125,178,255,.26)"], [1, "rgba(125,178,255,.08)"]] : [[0, "rgba(42,107,212,.20)"], [1, "rgba(42,107,212,.08)"]]); ctx.beginPath(); ctx.moveTo(wa + 10, cy + R - 12); ctx.lineTo(W - wa - 10, cy + R - 12); ctx.lineTo(lx + 17, yt); ctx.lineTo(lx - 17, yt); ctx.closePath(); ctx.fill(); });
      D.raw(ctx, function(){ fil(ctx, W, cy, R, dk); });
      /* poignée : section */
      G.po = [W * 0.5 - (mob ? 50 : 54), cy - R + 5]; if (!on) D.appel(ctx, G.po[0], G.po[1], 9, D.BLUE, T0); D.dot(ctx, G.po[0], G.po[1], D.BLUE, 7); D.tag(ctx, "section : " + nz(s1, on ? 1 : 1) + " mm²", G.po[0] + 14, G.po[1], {s:13, a:"left", c:D.BLUE});
      /* légende */
      var lg = [[["#ec8d6d"], mob ? "ion +" : "ion du cuivre (+), fixe"], [["#3f83ee"], mob ? "électron −" : "électron libre (−)"], [["#f59a2b"], "électron suivi"]], tw = 0, s = 13, yl = Math.max(331, 331); lg.forEach(function(z){ tw += D.tw(ctx, z[1], s, 700) + 17; }); tw += 2 * (mob ? 14 : 20); var x = (W - tw) / 2; lg.forEach(function(z){ D.raw(ctx, function(){ D.disc(ctx, x + 5, yl, 5.5, z[0][0]); }); x += 17; x += D.T(ctx, z[1], x, yl, {s:s, w:700, a:"left", c:D.INK}) + (mob ? 14 : 20); });
      /* circuit réel */
      var bp = mob ? 46 : 66, bw = mob ? 92 : 112, sx = mob ? W - 104 : W - 150, lp = W - (mob ? 72 : 92), P = [[bp + 4, yb], [xl, yb], [xl, yt], [xr, yt], [xr, yb], [bp + bw, yb]], cf = dk ? "#93a8c6" : "#3b4b60";
      D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = cf; ctx.lineWidth = 7; ctx.lineJoin = "round"; ctx.beginPath(); P.forEach(function(p, j){ ctx[j ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.stroke(); ctx.strokeStyle = dk ? "#1b2c47" : "#dfe7f0"; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
        var LL = [0], j; for (j = 1; j < P.length; j++) LL.push(LL[j - 1] + Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1])); var tot = LL[5], n = Math.round(tot / 15), pu = on && t > 3.5 && t < 7.2 ? 1.3 * Math.max(0, Math.sin((t - 3.5) * 5)) : 0; for (j = 0; j < n; j++){ var z = ((j / n * tot + PL + (f ? 0 : 1.2 * Math.sin(T0 * 11 + j * 2.4))) % tot + tot) % tot, m = 1; while (m < 5 && LL[m] < z) m++; var u = (z - LL[m - 1]) / (LL[m] - LL[m - 1]), ex = D.lerp(P[m - 1][0], P[m][0], u), ey = D.lerp(P[m - 1][1], P[m][1], u); if (!f && ey > yb - 2 && Math.abs(ex - sx) < 30) continue; D.disc(ctx, ex, ey, 3 + pu, dk ? "#6aa8ff" : CE); }
        pile(ctx, bp, yb, bw, 31); inter(ctx, sx, yb, f, dk); lampe(ctx, lp, yt, lum, dk);
        ctx.beginPath(); ctx.arc(lx, yt, 17, 0, 6.2832); ctx.fillStyle = dk ? "rgba(125,178,255,.22)" : "rgba(42,107,212,.16)"; ctx.fill(); ctx.strokeStyle = dk ? "#a9c8f5" : "#23477c"; ctx.lineWidth = 3; ctx.stroke(); });
      G.sw = [sx - 36, yb - 34, sx + 36, yb + 18]; if (!on) D.appel(ctx, sx, yb - 2, 30, f ? D.GREEN : D.RED, T0 + 0.5);
      if (f){ var xe = xl + 16; D.arrow(ctx, xe, yt - 15, xe + 34, yt - 15, CE, 2.6, 9); D.T(ctx, "électrons", xe, yt - 31, {s:13, w:800, c:CE, a:"left"}); D.arrow(ctx, lx + 22, yt + 30, lx - 20, yt + 30, D.INK, 2.6, 9); D.T(ctx, "courant", lx - 28, yt + 30.5, {s:13, w:800, c:D.INK, a:"right"}); } else D.T(ctx, on ? (mob ? "ouvert" : "interrupteur ouvert") : mob ? "clique" : "clique pour fermer", sx, yb - 42, {s:13, w:800, c:D.RED});
      /* règle */
      var y0 = 502; D.card(ctx, 10, y0, W - 20, 108); var mx = mn <= 10 ? 10 : mn <= 20 ? 20 : 50, xa = 34, xb = W - 40, gx = function(z){ return xa + z / mx * (xb - xa); }, yr = y0 + 62, j; D.T(ctx, mob ? "avance de l'électron" : "avance de l'électron suivi, en vrai", 24, y0 + 19, {s:14, w:800, a:"left", c:D.INK}); D.T(ctx, "chrono : " + sec + " s", W - 24, y0 + 19, {s:14, w:800, a:"right", c:sec === 60 ? D.INK : D.MUT});
      D.raw(ctx, function(){ D.rr(ctx, xa - 12, yr, xb - xa + 26, 36, 5); ctx.fillStyle = D.lin(ctx, 0, yr, 0, yr + 36, dk ? [[0, "#8f7434"], [1, "#6b5524"]] : [[0, "#ffe9a8"], [1, "#f2cd68"]]); ctx.fill(); ctx.strokeStyle = "rgba(120,85,15,.5)"; ctx.lineWidth = 1; ctx.stroke(); var st = mx === 50 ? 1 : mx === 20 ? 0.5 : 0.5; for (j = 0; j <= mx / st + 1e-6; j++){ var z = j * st, g = z % (mx === 50 ? 10 : 5) === 0 ? 14 : z % 1 === 0 && mx < 50 || mx === 50 && z % 5 === 0 ? 10 : 6; D.line(ctx, [[gx(z), yr], [gx(z), yr + g]], dk ? "#1b1405" : "#4f3a08", 1.2); } for (j = 0; j <= 5; j++) D.T(ctx, D.fx(j * mx / 5, 0), gx(j * mx / 5), yr + 24, {s:13, w:800, c:dk ? "#1b1405" : "#4f3a08"}); });
      D.raw(ctx, function(){ D.T(ctx, "mm", gx(mx / 10), yr + 24, {s:13, w:800, c:dk ? "#1b1405" : "#4f3a08"}); });
      var xd = gx(d), lb = f ? (q === 0 ? "?" : D.fx(d, ch(mn)) + " mm") : "0 mm", lw = D.tw(ctx, lb, 16, 800); D.raw(ctx, function(){ D.line(ctx, [[xa, yr - 9], [xd, yr - 9]], "#f08a1c", 5); boule(ctx, xd, yr - 9, 8, "#ffe2b8", "#f59a2b", "#b85a04"); }); var bo = xd + 15 + lw > W - 20; D.T(ctx, lb, bo ? W - 24 - lw : xd + 15, bo ? yr - 26 : yr - 10, {s:16, w:800, c:CS, a:"left", halo:true}); V.end();
      var rep = on && t < 11 && f; ro.set(0, rep ? "?" : f ? D.fx(vd, vd >= 0.0995 ? 2 : vd >= 0.00995 ? 3 : 4) + " mm/s" : "0 mm/s"); ro.set(1, rep ? "?" : tp); ro.set(2, f ? "presque immédiate" : "aucun courant");
      nt(f ? "Tous les électrons se mettent en route presque en même temps ; chacun avance lentement, de la borne − vers la borne +. Dans un fil plus fin, ils vont plus vite pour le même courant. Dessin grossi, mouvement accéléré." : "Interrupteur ouvert : les électrons s'agitent dans tous les sens, sans déplacement d'ensemble. Il n'y a donc pas de courant.", f ? "ok" : ""); }
    function bouge(dt){ var vd = f ? vit() : 0, sp = f ? D.clamp(30 * Math.pow(vd / 0.0734, 0.55), 6, 130) : 0, W = V.W; X += sp * dt; PL += (f ? D.clamp(20 * Math.pow(v.I, 0.5), 8, 46) : 0) * dt; lum += ((f ? D.clamp(0.35 + 0.65 * Math.sqrt(v.I), 0, 1) : 0) - lum) * Math.min(1, dt * 14);
      suiv.x += sp * dt; if (suiv.x > W - 78){ suiv.x = 78; suiv.tr = []; } suiv.yy = Math.min(34, rayon(v.S) - 32) * zig(200, T0, 1); suiv.tr.push([suiv.x + 20 * zig(200, T0, 0), suiv.yy]); if (suiv.tr.length > 110) suiv.tr.shift(); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } bouge(dt); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c02-microscope> */

/* ---------- 4 · Court-circuit ---------- */
/* <v8 p3-c02-court-circuit> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : une vraie pile plate, une vraie lampe, un fil à pinces qu'on pose en dérivation ; électrons à la vitesse de chaque branche */
var H = 600, TAU = 6.2832, CE = "#1f5fbf", CP = "#1a5fa8", CL = "#a85a00", CF = "#c8372d", nz = D.nz, E0 = 4.5, RI = 1.5, RL = 15;
SFA.sim({
  id:"p3-c02-court-circuit", ch:"c02", tag:"Danger",
  titre:"Le court-circuit : un fil en dérivation sur la lampe",
  resume:"Pose un fil entre les deux bornes de la lampe : elle s'éteint, mais la pile débite énormément et chauffe.",
  but:"Attrape la pince du fil et pose-la sur le câble du bas (ou clique dessus). Change ensuite la résistance du fil. Observe qui reçoit le courant, et combien la pile chauffe.",
  aRetenir:"Un court-circuit offre au courant un chemin presque sans résistance : la lampe n'est presque plus traversée, mais l'intensité dans la pile devient très grande, et la pile (ou le fil) chauffe fortement.",
  piege:"Lampe éteinte ne veut pas dire « pas de courant » : en court-circuit, le courant dans la pile est maximal. C'est une cause fréquente d'incendie. (Modèle simplifié : pile de 4,5 V avec une résistance interne de 1,5 Ω, lampe de 15 Ω.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.5, T0 = 0, G = {}, drag = false, f = 0, R = 0.1, x = [0, 0, 0], lum = 1, chaud = 0, dr = null;
    var on = k.toggle("Poser le fil de court-circuit", false, function(){ stop(1); }), Rf = k.slider("Résistance du fil", 0.05, 20, 0.05, 0.1, "Ω", function(){ stop(); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Intensité dans la pile", "Intensité dans la lampe", "Intensité dans le fil", "Chaleur dans la pile"]), nt = D.note(k);
    function stop(z){ if (demo.on){ if (!z) on.set(f > 0.5); Rf.set(Math.round(Rf.value * 20) / 20); } demo.stop(); R = +Rf.value; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ f = va(t, [[1.9, 0], [3.1, 1], [27.3, 1], [28.3, 0]]); R = Math.exp(va(t, [[15.4, Math.log(0.1)], [17, Math.log(10)], [20.6, Math.log(10)], [21.8, Math.log(0.1)]])); if (Math.abs(R - 10) < 1e-6) R = 10; Rf.set(R); var z = f > 0.99; if (on.value !== z) on.set(z); }
    var TI = [[0, "Un simple fil peut-il éteindre la lampe ?"],
      [3.2, [["Oui : "], ["la lampe s'éteint", CF]], ["le courant passe par le fil, presque sans résistance", "le courant passe par le fil"]],
      [7.2, [["Dans la pile : "], ["10 fois plus", CF]], ["0,27 A avant, 2,8 A maintenant"]],
      [11.2, [["Et la pile chauffe : "], ["12 W", CF]], ["environ 100 fois plus qu'avant"]],
      [15.2, [["Fil de 10 Ω : "], ["courant partagé", "#0f7a5c"]], ["0,36 A dans le fil, 0,24 A dans la lampe"]],
      [21.9, [["Court-circuit : "], ["la pile en danger", CF]], ["lampe éteinte, mais courant énorme : risque d'incendie", "lampe éteinte, mais courant énorme"]]];
    function calc(o, r){ var rp = o ? RL * r / (RL + r) : RL, I = E0 / (RI + rp), U = I * rp; return {I:I, L:U / RL, F:o ? U / r : 0, P:RI * I * I}; }
    c.pointer(function(type, q){ var p = V.pt(q), g = G, h = g.p && Math.hypot(p.x - g.p[0], p.y - g.p[1]) < 34; if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; }
      if (type === "down" && h){ stop(); drag = true; G.d = [p.x, p.y]; G.was = on.value; dr = null; } if (type === "drag" && drag){ if (Math.hypot(p.x - G.d[0], p.y - G.d[1]) > 5 || dr != null){ dr = D.clamp((p.y - g.a[1]) / (g.b[1] - g.a[1]), 0, 1); f = dr; on.set(f > 0.86); } }
      if (type === "up" && drag){ if (dr == null) on.set(!G.was); drag = false; dr = null; } });
    /* ---- objets ---- */
    function cable(ctx, P, chaudF){ var dk = D.dk(ctx), b = D.mix(dk ? "#8fa8cb" : "#8797ab", "#c2301a", chaudF || 0), i = D.mix(dk ? "#2b3d59" : "#eaf0f6", "#ff8a4a", chaudF || 0); D.raw(ctx, function(){ function tr(w, col){ ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (var j = 1; j < P.length - 1; j++) ctx.arcTo(P[j][0], P[j][1], P[j + 1][0], P[j + 1][1], 14); ctx.lineTo(P[P.length - 1][0], P[P.length - 1][1]); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); } ctx.save(); if (!dk){ ctx.shadowColor = "rgba(20,40,70,.20)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 4; } tr(14, b); ctx.restore(); tr(10, i); }); }
    function lon(P){ var s = 0, i; for (i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return s; }
    function sur(P, s){ for (var i = 1; i < P.length; i++){ var l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s <= l || i === P.length - 1){ var u = Math.min(1, s / l), a = [D.lerp(P[i - 1][0], P[i][0], u), D.lerp(P[i - 1][1], P[i][1], u)]; return a; } s -= l; } }
    function elec(ctx, P, ph, m){ var L = lon(P), d = 21, s; D.raw(ctx, function(){ for (s = ((ph % d) + d) % d; s < L; s += d){ var p = sur(P, s); D.disc(ctx, p[0], p[1], 4.6, D.dk(ctx) ? "#8fbcff" : CE); D.line(ctx, [[p[0] - 2.1, p[1]], [p[0] + 2.1, p[1]]], D.dk(ctx) ? "#10213c" : "#ffffff", 1.5); } }); }
    function pince(ctx, p, a, o, col){ D.raw(ctx, function(){ ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); D.rr(ctx, -30, -7, 21, 14, 5); ctx.fillStyle = D.lin(ctx, 0, -7, 0, 7, [[0, D.shade(col, 0.28)], [1, D.shade(col, -0.22)]]); ctx.fill(); [-1, 1].forEach(function(z){ ctx.beginPath(); ctx.moveTo(-12, z * 6); ctx.lineTo(6, z * (o + 4)); ctx.lineTo(9, z * o); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fillStyle = z < 0 ? "#c9d2dc" : "#8e9bab"; ctx.fill(); }); ctx.restore(); }); }
    function pile(ctx, x0, y0, w, h, q){ var dk = D.dk(ctx), e = w * 0.15, j; D.raw(ctx, function(){ ctx.save(); ctx.translate(x0 + w * 0.55, y0 + h + 3); ctx.scale(1, 0.1); ctx.fillStyle = D.rad(ctx, 0, 0, w * 0.3, w * 0.8, [[0, "rgba(10,25,50,.36)"], [1, "rgba(10,25,50,0)"]]); ctx.beginPath(); ctx.arc(0, 0, w * 0.8, 0, TAU); ctx.fill(); ctx.restore();
        if (q > 0.02){ ctx.fillStyle = D.rad(ctx, x0 + w / 2, y0 + h / 2, w * 0.3, w * 0.95, [[0, "rgba(255,80,40," + 0.5 * q + ")"], [1, "rgba(255,80,40,0)"]]); ctx.fillRect(x0 - w * 0.5, y0 - h * 0.4, w * 2, h * 1.7); }
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + e, y0 - e * 0.55); ctx.lineTo(x0 + w + e, y0 - e * 0.55); ctx.lineTo(x0 + w, y0); ctx.closePath(); ctx.fillStyle = dk ? "#5d7aa3" : "#56688a"; ctx.fill(); ctx.beginPath(); ctx.moveTo(x0 + w, y0); ctx.lineTo(x0 + w + e, y0 - e * 0.55); ctx.lineTo(x0 + w + e, y0 + h - e * 0.55); ctx.lineTo(x0 + w, y0 + h); ctx.closePath(); ctx.fillStyle = D.mix("#1b2c4a", "#8f2415", q * 0.8); ctx.fill();
        D.rr(ctx, x0, y0, w, h, 5); ctx.save(); ctx.clip(); ctx.fillStyle = D.lin(ctx, x0, 0, x0 + w, 0, [[0, D.mix("#2b4473", "#d2492d", q * 0.85)], [0.35, D.mix("#3d5d99", "#ee6a45", q * 0.85)], [1, D.mix("#263c66", "#bd3a20", q * 0.85)]]); ctx.fillRect(x0, y0, w, h); ctx.fillStyle = D.lin(ctx, x0, 0, x0 + w, 0, [[0, "#e9a52f"], [0.35, "#ffcf66"], [1, "#d8911f"]]); ctx.fillRect(x0, y0 + h * 0.60, w, h * 0.055); ctx.fillStyle = "rgba(255,255,255,.14)"; ctx.fillRect(x0 + w * 0.1, y0, w * 0.1, h); ctx.restore(); });
      D.raw(ctx, function(){ D.T(ctx, "4,5 V", x0 + w * 0.5, y0 + h * 0.40, {s:w * 0.235, w:900, c:"#ffffff"}); D.T(ctx, "pile plate", x0 + w * 0.5, y0 + h * 0.775, {s:Math.min(15, w * 0.118), w:700, c:"#ffffff"}); }); }
    function lame(ctx, px, y0, y1){ D.raw(ctx, function(){ D.rr(ctx, px - 7, y1, 14, y0 - y1 + 3, 3); ctx.fillStyle = D.lin(ctx, px - 7, 0, px + 7, 0, [[0, "#a77f2c"], [0.4, "#f2d389"], [1, "#9a7224"]]); ctx.fill(); }); }
    function badge(ctx, px, py, s){ D.raw(ctx, function(){ D.disc(ctx, px, py, 11.4, "#ffffff"); D.disc(ctx, px, py, 10, s > 0 ? "#d2301f" : CE); D.line(ctx, [[px - 5, py], [px + 5, py]], "#ffffff", 2.8); if (s > 0) D.line(ctx, [[px, py - 5], [px, py + 5]], "#ffffff", 2.8); }); }
    function lampe(ctx, px, yb, r, L){ var dk = D.dk(ctx), y1 = yb - 24, y2 = y1 - r * 0.52, py = y2 - r * 0.84, j; D.raw(ctx, function(){ ctx.save(); ctx.translate(px + 4, yb + 3); ctx.scale(1, 0.1); ctx.fillStyle = D.rad(ctx, 0, 0, r * 0.4, r * 1.15, [[0, "rgba(10,25,50,.36)"], [1, "rgba(10,25,50,0)"]]); ctx.beginPath(); ctx.arc(0, 0, r * 1.15, 0, TAU); ctx.fill(); ctx.restore();
        if (L > 0.01){ var z = r * (1.5 + 1.0 * Math.min(1, L)); ctx.save(); ctx.globalAlpha = Math.min(1, 0.25 + L); D.disc(ctx, px, py, z, D.rad(ctx, px, py, r * 0.6, z, [[0, "rgba(255,200,50,.75)"], [0.5, "rgba(255,205,60,.26)"], [1, "rgba(255,205,60,0)"]])); ctx.restore(); }
        D.rr(ctx, px - r * 0.82, y1, r * 1.64, 24, 6); ctx.fillStyle = D.lin(ctx, 0, y1, 0, yb, [[0, dk ? "#6b7f9f" : "#5d6b80"], [1, dk ? "#3b4d6a" : "#2e3a4c"]]); ctx.fill(); ctx.fillStyle = D.lin(ctx, px - r * 0.4, 0, px + r * 0.4, 0, [[0, "#9a7224"], [0.35, "#f6dc98"], [1, "#8c6a22"]]); D.rr(ctx, px - r * 0.38, y2, r * 0.76, y1 - y2 + 1, 3); ctx.fill(); for (j = 1; j < 5; j++) D.line(ctx, [[px - r * 0.39, y2 + j * (y1 - y2) / 5], [px + r * 0.39, y2 + j * (y1 - y2) / 5 - 2]], "rgba(90,62,10,.55)", 1.4);
        ctx.beginPath(); ctx.moveTo(px - r * 0.37, y2 + 1); ctx.bezierCurveTo(px - r * 0.40, py + r * 0.95, px - r * 0.72, py + r * 0.86, px - r * 0.86, py + r * 0.51); ctx.arc(px, py, r, 2.606, 0.5355); ctx.bezierCurveTo(px + r * 0.72, py + r * 0.86, px + r * 0.40, py + r * 0.95, px + r * 0.37, y2 + 1); ctx.closePath(); var a = D.mix(dk ? "#9fb6d6" : "#f8fbfd", "#fffbe2", Math.min(1, L * 1.6)), b = D.mix(dk ? "#46608a" : "#c3d1df", "#ffc42a", Math.min(1, L * 1.4)); ctx.save(); ctx.globalAlpha = 0.92; ctx.fillStyle = D.rad(ctx, px - r * 0.25, py - r * 0.3, r * 0.1, r * 1.45, [[0, a], [0.5, D.mix(a, b, 0.35)], [1, b]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "rgba(215,230,255,.85)" : "rgba(75,100,130,.65)"; ctx.lineWidth = 1.8; ctx.stroke();
        var fy = py + r * 0.06, pc = dk ? "#22324c" : "#75828f"; [-1, 1].forEach(function(z){ D.line(ctx, [[px + z * r * 0.13, y2], [px + z * r * 0.15, py + r * 0.55], [px + z * r * 0.36, fy]], pc, 2); }); var Z = []; for (j = 0; j <= 10; j++) Z.push([px - r * 0.36 + j * r * 0.072, fy - (j % 2 ? r * 0.15 : 0)]); if (L > 0.05) D.line(ctx, Z, "rgba(255,150,30,.55)", 8); D.line(ctx, Z, L > 0.02 ? D.mix("#c8501a", "#ffffff", Math.min(1, L * 1.1)) : dk ? "#22324c" : "#6d7a8a", 2.6);
        ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.beginPath(); ctx.ellipse(px - r * 0.48, py - r * 0.48, r * 0.12, r * 0.28, 0.75, 0, TAU); ctx.fill(); }); return py - r; }
    /* ---- image ---- */
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dm = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), ox = f > 0.97, o = calc(ox, R), i;
      x[0] += o.I * 112 * dt; x[1] += o.L * 112 * dt; x[2] += o.F * 112 * dt; var b0 = Math.pow(o.L / 0.3, 2); lum += (b0 - lum) * Math.min(1, dt * 10); chaud += (D.clamp((o.P - 0.3) / 9, 0, 1) - chaud) * Math.min(1, dt * 1.1);
      var hF = ox ? D.clamp(o.F * o.F * R / 0.8, 0, 1) * D.clamp(o.F / 1.5, 0, 1) : 0, sI = function(v){ return v < 0.0995 && v > 0 ? D.fx(v * 1000, 0) + " mA" : D.fx(v, 2) + " A"; }, sP = nz(o.P, o.P < 9.95 ? 1 : 0) + " W";
      if (dm && !h[2]){ var bs = mob ? 23 : 27, B = [[h[1]]]; D.head(ctx, W, "", ""); while (bs > 15 && D.segW(ctx, B, bs) > W - 46) bs -= 0.5; D.seg(ctx, B, 24, 46.5, bs, "left"); } else if (dm) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.25));
      else D.head(ctx, W, !ox ? [["Sans le fil : "], ["la lampe brille", D.GREEN]] : o.P > 5 ? [["Court-circuit : "], [sI(o.I) + " dans la pile", CF]] : "Le courant se partage", !ox ? [sI(o.I) + " dans la lampe et dans la pile"] : o.P > 5 ? ["la lampe ne reçoit que " + sI(o.L) + (b0 > 0.03 ? " : elle brille à peine" : " : elle s'éteint"), "la lampe ne reçoit que " + sI(o.L)] : [sI(o.F) + " dans le fil, " + sI(o.L) + " dans la lampe"]);
      /* plan de travail */
      var yb = 424; D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, yb, 0, H, [[0, dk ? "#1d2b42" : "#d6dee8"], [1, dk ? "#131e33" : "#c6d0dc"]]); ctx.fillRect(-300, yb - 8, W + 600, H); D.line(ctx, [[-300, yb - 8], [W + 300, yb - 8]], dk ? "#3a4c6b" : "#b5c1cf", 1.3); });
      /* géométrie */
      var w = Math.min(W * 0.335, 165), h1 = w * 1.02, bx = W * 0.035, by = yb - h1, p1 = bx + w * 0.27, p2 = bx + w * 0.80, yr = 112, yn = 212, xl = W * 0.495, xn = W * 0.585, r = Math.min(W * 0.142, 74), lx = W * 0.775, xr = W - (mob ? 17 : 22), yt = yb - 12;
      var Cr = [[lx + r * 0.72, yt], [xr, yt], [xr, yr], [xl, yr]], Cr2 = [[xl, yr], [p1, yr], [p1, by - 24]], Cn = [[p2, by - 34], [p2, yn], [xl, yn]], Cn2 = [[xl, yn], [xn, yn], [xn, yt], [lx - r * 0.72, yt]];
      var A = [xl, yr], B1 = [xl, yn], f1 = D.ease(f), P0 = [D.lerp(xl + (mob ? 22 : 30), xl, f1), D.lerp(yr + 66, yn, f1)], L1 = []; for (i = 0; i <= 14; i++){ var u = i / 14, bo = Math.sin(Math.PI * u) * (mob ? 11 : 15); L1.push([D.lerp(A[0], P0[0], u) + bo * (1 - 0.25 * f1), D.lerp(A[1], P0[1], u)]); } G.a = [xl, yr + 66]; G.b = B1; G.p = P0;
      /* pile, lampe, câbles */
      pile(ctx, bx, by, w, h1, chaud); lame(ctx, p1, by - w * 0.03, by - 26); lame(ctx, p2, by - w * 0.03, by - 38); var ht = lampe(ctx, lx, yb, r, lum);
      cable(ctx, [[lx + r * 0.72, yt], [xr, yt], [xr, yr], [p1, yr], [p1, by - 24]]); cable(ctx, [[p2, by - 34], [p2, yn], [xn, yn], [xn, yt], [lx - r * 0.72, yt]]);
      /* électrons : de la borne − vers la borne +, dans chaque branche */
      elec(ctx, Cn, x[0]); elec(ctx, Cn2, x[1]); elec(ctx, Cr, x[1]); elec(ctx, Cr2, x[0]);
      if (hF > 0.02) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 0.5 * hF; D.line(ctx, L1, "#ff6a2a", 30); ctx.restore(); });
      cable(ctx, L1, hF); if (ox) elec(ctx, L1.slice().reverse(), x[2]); pince(ctx, A, -Math.PI / 2, 5, "#c8372d"); pince(ctx, [P0[0], P0[1]], D.lerp(0.9, Math.PI / 2, f1), ox ? 5 : 8, "#c8372d"); D.raw(ctx, function(){ [[lx - r * 0.72, yt], [lx + r * 0.72, yt]].forEach(function(p){ D.disc(ctx, p[0], p[1], 6.5, "#8c6a22"); D.disc(ctx, p[0] - 1, p[1] - 1, 4.6, "#f2d389"); }); });
      badge(ctx, p1, by + h1 * 0.15, 1); badge(ctx, p2, by + h1 * 0.15, -1);
      if (!dm && !drag) D.appel(ctx, P0[0], P0[1], 15, CF, T0);
      /* chaleur de la pile */
      if (chaud > 0.05) D.raw(ctx, function(){ for (i = 0; i < 4; i++){ var q = (T0 * 0.5 + i * 0.27) % 1, hx = [p1 + (p2 - p1) * 0.36, p1 + (p2 - p1) * 0.68, p2 + w * 0.17, bx + w * 0.09][i], hy = by - w * 0.05 - q * 15; ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * q) * chaud; ctx.strokeStyle = dk ? "#ff8a66" : "#e0452f"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); for (var g = 0; g <= 10; g++) ctx[g ? "lineTo" : "moveTo"](hx + Math.sin(g * 0.8 + T0 * 4 + i) * 2.8, hy - g * 2); ctx.stroke(); ctx.restore(); } });
      /* intensités à côté de chaque branche */
      var fs = mob ? 15 : 17, ch = !dm || t >= 11.2; D.T(ctx, "électrons", p1 + 15, yr + 20, {s:14, w:700, c:CE, a:"left"}); D.T(ctx, "lampe", lx, yr + 26, {s:14, w:700, c:D.MUT, halo:true}); D.T(ctx, sI(o.L), lx, yr + 46, {s:fs, w:900, c:CL, halo:true}); var tx = xl - (mob ? 15 : 20); D.T(ctx, "fil", tx, yr + 34, {s:14, w:700, c:D.MUT, a:"right"}); D.T(ctx, ox ? sI(o.F) : "0 A", tx, yr + 54, {s:fs, w:900, c:CF, a:"right"});
      /* carte : la pile fournit ce que la lampe et le fil reçoivent */
      var x0 = 12, y0 = 440, w0 = W - 24, h0 = H - y0 - 12; D.card(ctx, x0, y0, w0, h0); var gx = x0 + 62, gw = w0 - 62 - (mob ? 74 : 88), sc = gw / 3, yy = [y0 + 28, y0 + 58, y0 + 88]; function bar(y, a, v, col, n, s){ D.T(ctx, n, gx - 10, y, {s:15, w:800, a:"right"}); D.raw(ctx, function(){ D.rr(ctx, gx, y - 8, gw, 16, 5); ctx.fillStyle = dk ? "#22324c" : "#edf1f6"; ctx.fill(); if (v > 0){ D.rr(ctx, gx + a * sc, y - 8, Math.max(2.5, v * sc), 16, Math.min(5, v * sc / 2)); ctx.fillStyle = D.nt(ctx, col); ctx.fill(); } }); D.T(ctx, s, x0 + w0 - 14, y, {s:mob ? 15 : 16.5, w:900, c:col, a:"right"}); }
      bar(yy[0], 0, o.I, CP, "pile", sI(o.I)); bar(yy[1], 0, o.L, CL, "lampe", sI(o.L)); bar(yy[2], o.L, o.F, CF, "fil", ox ? sI(o.F) : "0 A"); D.line(ctx, [[gx + o.I * sc, yy[0] - 12], [gx + o.I * sc, yy[2] + 12]], CP, 1.4, [4, 3]);
      D.fit(ctx, ["pile = lampe + fil : rien ne se perd", "pile = lampe + fil"], x0 + 16, y0 + 122, w0 - 150, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "chaleur : " + (ch ? sP : "?"), x0 + w0 - 14, y0 + 122, {s:mob ? 15 : 16.5, w:900, c:ch && o.P > 5 ? CF : D.MUT, a:"right"}); V.end();
      ro.set(0, D.fx(o.I, 2) + " A"); ro.set(1, D.fx(o.L * 1000, 0) + " mA"); ro.set(2, ox ? D.fx(o.F, 2) + " A" : "0 A"); ro.set(3, ch ? D.fx(o.P, 1) + " W" : "?");
      nt(dm && t < 11.2 ? "Chaque bille bleue est un électron : il part de la borne − et revient par la borne +. (Pile de 4,5 V, lampe de 15 Ω : modèle simplifié, électrons bien plus lents en vrai.)" : !ox ? "Sans le fil : la lampe est parcourue par " + D.fx(o.L * 1000, 0) + " mA et brille. (Pile de 4,5 V avec une petite résistance interne de 1,5 Ω, lampe de 15 Ω : modèle simplifié.)" : o.P > 5 ? "<b>Court-circuit :</b> la lampe " + (b0 > 0.03 ? "brille à peine" : "est éteinte") + " (seulement " + D.fx(o.L * 1000, 0) + " mA), mais la pile débite " + D.fx(o.I, 1) + " A et dégage " + D.fx(o.P, 0) + " W dans sa propre résistance : elle s'échauffe dangereusement. Ne le fais jamais." : "Ce fil résiste assez (" + nz(R, 2) + " Ω) : le courant se partage entre la lampe et lui. Diminue sa résistance pour retrouver le court-circuit.", !ox ? "ok" : "warn"); }
    k.draw(function(){ render(0); }); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { R = +Rf.value; if (dr == null){ var z = on.value ? 1 : 0; f += D.clamp(z - f, -dt * 2.6, dt * 2.6); } } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c02-court-circuit> */

})();
