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
META["p3-c02-atelier"]={
  id:"p3-c02-atelier", ch:"c02", tag:"Classique",
  titre:"Atelier de montage : la lampe s'allume-t-elle ?",
  resume:"Place pile, lampe, interrupteur, fil ou isolant sur les 4 côtés d'un circuit et observe.",
  but:"Choisis ce qui se trouve sur chacun des quatre côtés. Observe la lampe, le sens conventionnel du courant (flèches noires) et le sens de déplacement des électrons (points bleus).",
  aRetenir:"Pour qu'une lampe s'allume il faut une boucle fermée, sans coupure, contenant un générateur. Le sens conventionnel va de la borne + vers la borne − à l'extérieur de la pile ; les électrons circulent en sens inverse.",
  piege:"Deux piles montées en opposition s'annulent. Et une pile reliée à une lampe par un seul fil ne suffit pas : il faut une boucle complète.",};
META["p3-c02-materiaux"]={
  id:"p3-c02-materiaux", ch:"c02", tag:"Expérience",
  titre:"Testeur de conducteurs et d'isolants",
  resume:"Mets un objet dans le circuit du testeur : conduit-il, et grâce à quoi ?",
  but:"Choisis un matériau, fais un pronostic, puis regarde si la lampe s'allume.",
  aRetenir:"Un matériau conduit s'il possède des charges mobiles : des électrons libres dans les métaux et le graphite, des ions dans l'eau salée. Un isolant n'en possède (presque) pas.",
  piege:"« L'eau conduit » est incomplet : l'eau très pure conduit à peine, c'est le sel dissous (les ions) qui fait conduire. Et ce ne sont pas des électrons qui traversent l'eau salée.",};
META["p3-c02-court-circuit"]={
  id:"p3-c02-court-circuit", ch:"c02", tag:"Danger",
  titre:"Le court-circuit : un fil en dérivation sur la lampe",
  resume:"Branche un fil aux bornes de la lampe : elle s'éteint, mais la pile débite énormément.",
  but:"Ajoute un fil en parallèle de la lampe et change sa résistance. Observe qui reçoit le courant.",
  aRetenir:"Un court-circuit offre au courant un chemin presque sans résistance : la lampe n'est plus parcourue par du courant, mais l'intensité dans la pile devient très grande et la pile (ou le fil) chauffe fortement.",
  piege:"Lampe éteinte ne veut pas dire « pas de courant » : en court-circuit, le courant dans le circuit est maximal. Cause fréquente d'incendies.",};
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
SIM("p3-c02-atelier", function(k,S){
  var c = mkc(k,0.68,0.95);
  var s0=k.select("Côté du haut",OPT,"p1"), s1=k.select("Côté de droite",OPT,"l"), s2=k.select("Côté du bas",OPT,"sf"), s3=k.select("Côté de gauche",OPT,"fil");
  var sel=[s0,s1,s2,s3];
  var ro=k.readouts(["Tension du générateur","Intensité","Éclat de la lampe"]);
  var nt=k.note("","");
  var ph=0, mids=[], lp=k.loop(function(dt){ ph=(ph+dt*0.3)%1; k.redraw(); });
  c.pointer(function(t,p){ if(t!=="down") return; mids.forEach(function(m,i){ if(Math.hypot(p.x-m[0],p.y-m[1])<38){ var ids=OPT.map(function(o){return o[0];}), j=ids.indexOf(sel[i].value); sel[i].set(ids[(j+1)%ids.length]); k.redraw(); } }); });
  function ana(){
    var el=sel.map(function(s){return s.value;}), E=0, nl=0, np=0, open=false;
    el.forEach(function(e){ if(e==="p1"){E+=1.5;np++;} else if(e==="p2"){E-=1.5;np++;} else if(e==="l") nl++; else if(e==="so"||e==="is") open=true; });
    var o={el:el,E:E,nl:nl,np:np,open:open,I:0,b:0,msg:"",kind:"warn"};
    if (np===0){ o.msg="Aucun générateur dans le circuit : rien ne met les charges en mouvement."; return o; }
    if (open){ o.msg="Le circuit est <b>ouvert</b> : une coupure (interrupteur ouvert ou isolant) empêche tout courant."; return o; }
    if (E===0){ o.msg="Les deux piles sont montées en opposition : leurs effets s'annulent, aucun courant."; return o; }
    if (nl===0){ o.I=99; o.sc=true; o.msg="<b>Court-circuit !</b> La pile est reliée par des fils sans aucun récepteur : très grand courant, la pile chauffe. À ne jamais faire."; return o; }
    o.I=Math.abs(E)/(10*nl); o.b=Math.pow(o.I/0.3,2);
    if (o.I>0.4){ o.burnt=true; o.msg="Tension trop élevée pour la lampe : <b>elle grille</b> (I = "+F(o.I,2)+" A pour une lampe prévue pour 0,3 A)."; }
    else if (o.b>0.8){ o.msg="Circuit fermé : la lampe brille normalement. Le courant (sens conventionnel) sort de la borne +."; o.kind="ok"; }
    else { o.msg="Circuit fermé, mais la tension est trop faible pour "+(nl>1?"ces lampes":"la lampe")+" : elle brille <b>peu</b>."; o.kind="ok"; }
    return o;
  }
  lp.play();
  k.draw(function(){
    paper(c); var W=c.W,H=c.H,f=fs(c), a=ana();
    var x0=W*0.15,x1=W*0.85,y0=H*0.22,y1=H*0.76,cxm=(x0+x1)/2,cym=(y0+y1)/2;
    var path=rectPath(x0,y0,x1,y1);
    wire(c,path,WC,3.4);
    mids=[[cxm,y0],[x1,cym],[cxm,y1],[x0,cym]];
    var angs=[0,Math.PI/2,Math.PI,-Math.PI/2];
    a.el.forEach(function(e,i){ elem(c,e,mids[i][0],mids[i][1],angs[i],a.b,a.burnt); });
    if (a.I>0){
      var sg=a.E>0?1:-1, L=plen(path);
      for (var j=0;j<6;j++){ var u=((sg*(ph+j/6))%1+1)%1, p=ppos(path,u*L); arrowAt(c,p[0],p[1],p[2]+(sg<0?Math.PI:0),P.ink,8); }
      if (!a.sc) for (j=0;j<18;j++){ var u2=((-sg*(ph*2+j/18))%1+1)%1, q=ppos(path,u2*L); circ(c,q[0],q[1],3.4,"#3d78e0","#fff",1); }
    }
    a.el.forEach(function(e,i){ var m=mids[i], X=i===1?x1-52:i===3?x0+52:m[0], Y=i===0?m[1]-36:i===2?m[1]+38:cym-50; chip(c,OPTN[e],X,Y,P.grey,{size:f-1}); });
    if (a.I>0){ chip(c,"▶ sens conventionnel",cxm,cym-9,P.ink); chip(c,"● électrons (sens inverse)",cxm,cym+14,"#3d78e0"); }
    else chip(c,"clique sur un côté pour changer l'élément",cxm,cym,P.grey,{size:f-1});
    ro.set(0,F(Math.abs(a.E),1)+" V"); ro.set(1,a.sc?"très grande":F(a.I,2)+" A"); ro.set(2,a.burnt?"grillée":a.b>0.02?F(Math.min(a.b,1)*100,0)+" %":"éteinte");
    nt.set(a.msg,a.kind);
  });
});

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
SIM("p3-c02-court-circuit", function(k,S){
  var c = mkc(k,0.72,0.95);
  var on = k.toggle("Ajouter le fil de court-circuit", false);
  var Rf = k.slider("Résistance du fil", 0.05, 20, 0.05, 0.1, "Ω");
  var ro = k.readouts(["Intensité dans la pile","Intensité dans la lampe","Intensité dans le fil","Chaleur dans la pile"]);
  var nt = k.note("","");
  var E=4.5, r=1.5, Rl=15, ph=0, hit=null;
  c.pointer(function(t,p){ if(t==="down"&&hit&&Math.hypot(p.x-hit[0],p.y-hit[1])<40){ on.set(!on.value); k.redraw(); } });
  var lp=k.loop(function(dt){ ph+=dt; k.redraw(); }); lp.play();
  k.draw(function(){
    paper(c); var W=c.W,H=c.H,f=fs(c), o=on.value;
    var Rp = o ? Rl*Rf.value/(Rl+Rf.value) : Rl, I=E/(r+Rp), U=I*Rp, Il=U/Rl, If=o?U/Rf.value:0, Pj=r*I*I;
    var x0=W*0.12,x1=W*0.88,y0=H*0.2,y1=H*0.64, lx=x0+(x1-x0)*0.62, yb=(y0+y1)/2+8, xa=lx-46, xb=lx+46;
    var hot=Math.min(1,Pj/12);
    wire(c,rectPath(x0,y0,x1,y1),WC,3.4);
    if (hot>0.05) D.glow(c,x0,(y0+y1)/2,70,"#ff5b3a",0.15+0.5*hot);
    pile(c,x0,(y0+y1)/2,-Math.PI/2,true);
    chip(c,"pile 4,5 V",x0+4,y1+26,P.grey,{size:f-1});
    rect(c,lx-26,y0-16,52,32,BG); ln(c,[lx-34,y0],[lx-17,y0]); ln(c,[lx+17,y0],[lx+34,y0]); lamp(c,lx,y0,16,Math.pow(Il/0.3,2)*0.9,false);
    /* fil de court-circuit en dérivation avec interrupteur */
    var shCol=o?(If>2?"#d6361f":"#e07a1f"):"#c9d1dc", shW=o?3.4+Math.min(4,If*0.9):2.4;
    wire(c,[[xa,y0],[xa,yb],[xb,yb],[xb,y0]],shCol,shW);
    hit=[lx,yb]; sw(c,lx,yb,o,40); resis(c,lx,yb+34,46,F(Rf.value,2)+" Ω",o?"#c0321d":"#9aa6b8");
    chip(c,o?"fil de court-circuit":"fil ouvert (clique)",lx,yb-24,o?P.red:P.grey,{size:f-1});
    /* courants : points mobiles dans chaque branche */
    var nI=Math.round(clamp(I*5,2,26)), nl=Math.round(clamp(Il*30,0,10)), nf=Math.round(clamp(If*5,0,14)), spd=0.12+Math.min(0.35,I*0.12);
        flow(c,[[x0,y0],[xa,y0]],-ph*spd,Math.max(2,Math.round(nI/3)),"#3d78e0",3.2);
    flow(c,[[xb,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]],-ph*spd,nI,"#3d78e0",3.2);
    if (nl>0) flow(c,[[xa,y0],[xb,y0]],-ph*spd,Math.max(1,Math.round(nl/3)),"#3d78e0",3);
    if (o&&nf>0) flow(c,[[xb,y0],[xb,yb],[xa,yb],[xa,y0]],ph*spd,nf,"#3d78e0",3.2);
    /* barres des intensités */
    var by=H*0.8, bw=Math.min(W*0.7,380), bx=W/2-bw/2;
    lab(c,"Intensités (échelle 0 → 3 A)",W/2,by-16,P.grey,{weight:700,size:f-0.5});
    [["pile",I,P.acc],["lampe",Il,P.amber],["fil",If,P.red]].forEach(function(q,i){ var y=by+i*20; lab(c,q[0],bx-8,y,P.ink,{align:"right",size:f-1}); bar(c,bx,y-5,bw,10,q[1]/3,q[2]); lab(c,F(q[1],2)+" A",bx+bw+8,y,q[2],{align:"left",size:f-1}); });
    ro.set(0,F(I,2)+" A"); ro.set(1,F(Il*1000,0)+" mA"); ro.set(2,F(If,2)+" A"); ro.set(3,F(Pj,1)+" W");
    if (!o) nt.set("Sans le fil : la lampe est parcourue par "+F(Il*1000,0)+" mA et brille. (Pile 4,5 V avec une petite résistance interne de 1,5 Ω, lampe de 15 Ω : modèle simplifié.)","ok");
    else if (Pj>5) nt.set("<b>Court-circuit :</b> la lampe est éteinte (seulement "+F(Il*1000,0)+" mA) mais la pile débite "+F(I,1)+" A et dégage "+F(Pj,0)+" W de chaleur dans sa propre résistance : elle s'échauffe dangereusement.","warn");
    else nt.set("Le fil a une résistance assez grande ("+F(Rf.value,2)+" Ω) : le courant se partage entre la lampe et le fil. Diminue la résistance du fil pour voir le court-circuit.","warn");
  });
});

})();
