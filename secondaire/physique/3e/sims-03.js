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
/* Chapitre 3 · Intensité et tension */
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
function lead(c,a,b,col,bend){ var g=c.ctx; g.save(); g.strokeStyle=col; g.lineWidth=3.2; g.lineCap="round"; g.beginPath(); g.moveTo(a[0],a[1]); g.bezierCurveTo(a[0],a[1]+bend,b[0],b[1]-bend*0.5,b[0],b[1]); g.stroke(); g.restore(); }

/* ---------- 1 · Le multimètre ---------- */
/* <v8 p3-c03-multimetre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré » : un vrai multimètre, une pile, une lampe ; les deux cordons se débranchent et se rebranchent, le fusible fond si on fait un court-circuit */
var H = 620, CI = "#1a5fa8", CU = "#b65a00", E0 = 4.5, RL = 15, nz = D.nz;
SFA.sim({
  id:"p3-c03-multimetre", ch:"c03", tag:"Classique",
  titre:"Le multimètre : bien le brancher, bien le régler",
  resume:"Ampèremètre en série, voltmètre en dérivation : teste les bons et les mauvais branchements.",
  but:"Clique sur un calibre du multimètre, puis fais glisser les cordons de la coupure du fil (en série) aux bornes de la lampe (en dérivation). Regarde l'afficheur et la lampe. Les grains jaunes montrent le sens du courant.",
  aRetenir:"L'ampèremètre se branche en série : tout le courant passe dedans. Le voltmètre se branche en dérivation, aux bornes du dipôle. On commence par le plus grand calibre, puis on descend, en gardant un calibre plus grand que la valeur mesurée.",
  piege:"Un ampèremètre en dérivation fait un court-circuit : son fusible fond. Un voltmètre en série laisse la lampe éteinte : il ne laisse presque pas passer de courant, et il affiche à peu près la tension de la pile.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = null, ph = 0, m = 0, jr = 1, p = 0, ang = 90, tk = 0, lum = 0, libre = true, cle = "";
    var fn = k.seg("Appareil", [["A", "Ampèremètre (A)"], ["V", "Voltmètre (V)"]], "A", function(){ stop(); }), br = k.seg("Branchement", [["s", "En série"], ["d", "En dérivation aux bornes de la lampe"]], "s", function(){ stop(); });
    var ca = k.select("Calibre ampèremètre", [["0.2", "200 mA"], ["2", "2 A"], ["10", "10 A"]], "2", function(){ stop(); }), cv = k.select("Calibre voltmètre", [["2", "2 V"], ["20", "20 V"], ["200", "200 V"]], "20", function(){ stop(); });
    var demo = D.demo(k, function(){ m = 0; jr = 1; p = 0; ang = 90; tk = 0; drive(0); }), ro = k.readouts(["Lecture affichée", "Lampe"]), nt = D.note(k);
    function stop(){ demo.stop(); libre = false; }
    function pose(a, b, x, y){ if (fn.value !== a) fn.set(a); if (br.value !== b) br.set(b); if (ca.value !== x) ca.set(x); if (cv.value !== y) cv.set(y); }
    function drive(t){ libre = t < 2.6; if (t < 7.6) pose("A", "s", "2", "200"); else if (t < 9.3) pose("V", "d", "2", "200"); else if (t < 14.4) pose("V", "d", "2", "20"); else if (t < 21) pose("A", "d", "2", "20"); else pose("A", "s", "2", "20"); }
    var TI = [[0, "Où brancher le multimètre ?", null],
      [3.3, [["Ampèremètre : "], ["en série", CI]], ["0,300 A : tout le courant passe dedans"]],
      [7.6, "Et pour mesurer la tension ?", null],
      [9.6, [["Voltmètre : "], ["en dérivation", CU]], ["4,50 V, mesurés aux deux bornes de la lampe", "4,50 V aux bornes de la lampe"]],
      [14.4, "L'ampèremètre en dérivation ?", null],
      [16.9, [["Court-circuit : ", 0], ["fusible fondu", "#c8372d"]], ["l'ampèremètre ne freine rien : le courant devient énorme", "un courant énorme passe dedans"]],
      [21, 2, null]];
    var ANG = {V200:-45, V20:-90, V2:-135, A10:45, A2:90, "A0.2":135}, LB = [["V200", "200 V"], ["V20", "20 V"], ["V2", "2 V"], ["A10", "10 A"], ["A2", "2 A"], ["A0.2", "200 mA"]];
    function sel(){ return fn.value + (fn.value === "A" ? ca.value : cv.value); }
    /* ---- gestes : calibres, cordons ---- */
    c.pointer(function(type, q){ var pt = V.pt(q), pr = null, i; (G.lb || []).forEach(function(b){ if (D.inBox(b[1], pt, 5)) pr = b[0]; }); var co = G.co && Math.abs(pt.y - 246) < 46 && pt.x > G.co[0] - 50 && pt.x < G.co[1] + 40 ? "co" : null;
      if (type === "move"){ c.cv.style.cursor = pr ? "pointer" : co ? "grab" : "default"; return; }
      if (type === "down" && pr){ stop(); fn.set(pr[0]); (pr[0] === "A" ? ca : cv).set(pr.slice(1)); } else if (type === "down" && co){ stop(); drag = true; }
      if (drag && (type === "down" || type === "drag")) br.set(pt.x < (G.co[0] + G.co[1]) / 2 ? "d" : "s"); if (type === "up") drag = null; k.redraw(); });
    /* ---- mesure ---- */
    function etat(){ var A = fn.value === "A", ser = br.value === "s", bon = p > 0.97 && Math.abs(m - (ser ? 0 : 1)) < 0.02 && Math.abs(jr - (A ? 1 : 0)) < 0.02, cal = +(A ? ca.value : cv.value), e = {A:A, ser:ser, bon:bon, cal:cal, I:0, im:0, aff:"---", k:""};
      var pont = m > 0.95; if (!bon){ e.I = pont ? E0 / RL : 0; e.aff = A ? D.fx(0, cal > 5 ? 2 : 3) : D.fx(0, cal < 5 ? 3 : cal < 50 ? 2 : 1); e.k = "attente"; return e; }
      if (A && ser){ e.I = e.im = E0 / RL; if (e.I > cal){ e.aff = "OL"; e.k = "OL"; } else { e.aff = D.fx(e.I, cal > 5 ? 2 : 3); e.k = "ok"; } return e; }
      if (A){ if (tk < 1.3){ e.court = true; e.aff = "OL"; e.k = "court"; } else { e.I = E0 / RL; e.aff = "FUSE"; e.k = "fusible"; } return e; }
      if (!ser) e.I = E0 / RL; if (E0 > cal){ e.aff = "OL"; e.k = "OL"; } else { e.aff = D.fx(E0, cal < 50 ? 2 : 1); e.k = ser ? "serie" : "ok"; } return e; }
    /* ---- dessin ---- */
    function boule(ctx, x, y, r, a, b, z){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.25, [[0, a], [0.55, b], [1, z]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
    /* ligne brisée aux coins arrondis, en points serrés */
    function arr(P, r){ var L = [P[0]], i, j; for (i = 1; i < P.length - 1; i++){ var a = P[i - 1], b = P[i], e = P[i + 1], da = Math.hypot(a[0] - b[0], a[1] - b[1]), de = Math.hypot(e[0] - b[0], e[1] - b[1]), q = Math.min(r, da / 2, de / 2); if (q < 0.5){ L.push(b); continue; } var u = [b[0] + (a[0] - b[0]) * q / da, b[1] + (a[1] - b[1]) * q / da], v = [b[0] + (e[0] - b[0]) * q / de, b[1] + (e[1] - b[1]) * q / de]; for (j = 0; j <= 6; j++){ var z = j / 6; L.push([(1 - z) * (1 - z) * u[0] + 2 * z * (1 - z) * b[0] + z * z * v[0], (1 - z) * (1 - z) * u[1] + 2 * z * (1 - z) * b[1] + z * z * v[1]]); } } L.push(P[P.length - 1]); return L; }
    function cable(ctx, L, a, b, w){ D.line(ctx, L.map(function(z){ return [z[0] + 1.5, z[1] + 3.5]; }), "rgba(15,27,45,.16)", w); D.line(ctx, L, a, w); D.line(ctx, L.map(function(z){ return [z[0] - w * 0.16, z[1] - w * 0.18]; }), b, w * 0.34); }
    function flot(ctx, SG, pas, r, col){ var P = [], i; SG.forEach(function(s){ s[0].forEach(function(z, j){ P.push([z[0], z[1], s[1] && j ? 1 : 0]); }); }); var d = ((ph % pas) + pas) % pas; for (i = 1; i < P.length; i++){ var l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); while (d <= l && l > 0){ if (!P[i][2]){ var x = D.lerp(P[i - 1][0], P[i][0], d / l), y = D.lerp(P[i - 1][1], P[i][1], d / l); D.disc(ctx, x, y, r + 1, "rgba(70,45,0,.55)"); D.disc(ctx, x, y, r, col); } d += pas; } d -= l; } }
    function borne(ctx, x, y){ D.disc(ctx, x + 1, y + 4, 9, "rgba(15,27,45,.2)"); boule(ctx, x, y, 8.5, "#ffffff", "#c2ccd8", "#66748a"); D.disc(ctx, x, y, 3, "#36445a"); }
    function fiche(ctx, x, y, col, cl){ /* fiche banane, pointe en haut en (x, y) */ D.raw(ctx, function(){ D.line(ctx, [[x, y], [x, y + 10]], "#8a94a3", 4.5); D.line(ctx, [[x - 1, y], [x - 1, y + 10]], "#f1f4f8", 1.5); D.rr(ctx, x - 6.5, y + 9, 13, 24, 4); ctx.fillStyle = D.lin(ctx, x - 7, 0, x + 7, 0, [[0, D.shade(col, -0.25)], [0.35, cl], [1, D.shade(col, -0.35)]]); ctx.fill(); }); }
    function pile(ctx, x, y, w, h, dk){ D.rr(ctx, x - w / 2 + 2, y - h / 2 + 5, w, h, 7); ctx.fillStyle = "rgba(15,27,45,.2)"; ctx.fill(); [[-1, "#5d9be6"], [1, "#e0584d"]].forEach(function(s){ D.rr(ctx, s[0] < 0 ? x - w / 2 - 15 : x + w / 2 - 3, y - 6, 18, 12, 3); ctx.fillStyle = D.lin(ctx, 0, y - 6, 0, y + 6, [[0, "#fff3cf"], [0.5, "#dcb350"], [1, "#98731d"]]); ctx.fill(); });
      D.rr(ctx, x - w / 2, y - h / 2, w, h, 7); ctx.fillStyle = D.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, "#5f7697"], [0.16, "#43587a"], [1, "#1c2b44"]]); ctx.fill(); ctx.save(); D.rr(ctx, x - w / 2, y - h / 2, w, h, 7); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, "#ff9a8f"], [0.2, "#d9453a"], [1, "#96231a"]]); ctx.fillRect(x + w / 2 - w * 0.3, y - h / 2, w * 0.3, h); ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(x - w / 2, y - h / 2, w, 6); ctx.restore();
      D.T(ctx, "−", x - w / 2 + 16, y, {s:24, w:900, c:"#a9ceff"}); D.T(ctx, "+", x + w / 2 - w * 0.15, y, {s:24, w:900, c:"#ffffff"}); D.T(ctx, "4,5 V", x - w * 0.10, y + 0.5, {s:18, w:900, c:"#ffffff"}); }
    function lampe(ctx, x, y, b, dk){ if (b > 0.02) D.disc(ctx, x, y - 46, 74, D.rad(ctx, x, y - 46, 12, 74, [[0, "rgba(255,205,70," + 0.8 * b + ")"], [1, "rgba(255,205,70,0)"]])); D.rr(ctx, x - 30, y - 6, 60, 18, 5); ctx.fillStyle = D.lin(ctx, 0, y - 6, 0, y + 12, [[0, dk ? "#7289a8" : "#5d6f88"], [1, dk ? "#33455f" : "#25344a"]]); ctx.fill();
      ctx.beginPath(); ctx.arc(x, y - 47, 24, 0, 6.2832); ctx.fillStyle = b > 0.02 ? D.rad(ctx, x - 4, y - 52, 1, 27, [[0, "#fffdf0"], [0.55, D.mix(dk ? "#33465f" : "#eef3f8", "#ffe27a", b)], [1, D.mix("#b9c6d6", "#f5b92a", b)]]) : D.rad(ctx, x - 7, y - 55, 1, 28, [[0, "#ffffff"], [0.7, dk ? "#4b607d" : "#e6edf4"], [1, "#aab9cb"]]); ctx.fill(); ctx.strokeStyle = dk ? "#9db3cf" : "#74869c"; ctx.lineWidth = 1.5; ctx.stroke();
      D.line(ctx, [[x - 7, y - 22], [x - 8, y - 45], [x - 4, y - 53], [x, y - 45], [x + 4, y - 53], [x + 8, y - 45], [x + 7, y - 22]], b > 0.02 ? "#c05a00" : "#55657a", 2); D.rr(ctx, x - 12, y - 25, 24, 21, 3); ctx.fillStyle = D.lin(ctx, x - 12, 0, x + 12, 0, [[0, "#7c8796"], [0.35, "#f1f4f8"], [1, "#667080"]]); ctx.fill(); [0, 6, 12].forEach(function(z){ D.line(ctx, [[x - 12, y - 18 + z], [x + 12, y - 20.5 + z]], "rgba(40,55,75,.5)", 1.5); }); ctx.save(); ctx.globalAlpha = 0.8; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(x, y - 47, 17, 3.5, 4.3); ctx.stroke(); ctx.restore(); }
    /* afficheur à sept segments */
    var SG = {0:"abcdef", 1:"bc", 2:"abged", 3:"abgcd", 4:"fgbc", 5:"afgcd", 6:"afgedc", 7:"abc", 8:"abcdefg", 9:"abcdfg", O:"abcdef", L:"def", F:"aefg", U:"bcdef", S:"afgcd", E:"adefg", "-":"g"};
    function sept(ctx, t, xr, y, h, col){ var w = h * 0.5, g = h * 0.22, e = h * 0.115, i, x = xr, L = t.split(""); ctx.save(); ctx.lineCap = "round"; ctx.lineWidth = e; for (i = L.length - 1; i >= 0; i--){ var q = L[i]; if (q === ","){ x -= g * 0.35; D.line(ctx, [[x + g * 0.15, y + h / 2], [x - g * 0.15, y + h / 2 + h * 0.13]], col, e); x -= g * 0.5; continue; } x -= w; var X0 = x, a = h / 2, f = function(yy){ return X0 - yy * 0.10; }, P = {a:[[f(-a) + e, y - a], [f(-a) + w - e, y - a]], g:[[f(0) + e, y], [f(0) + w - e, y]], d:[[f(a) + e, y + a], [f(a) + w - e, y + a]], f:[[f(-a) , y - a + e], [f(0), y - e]], b:[[f(-a) + w, y - a + e], [f(0) + w, y - e]], e:[[f(0), y + e], [f(a), y + a - e]], c:[[f(0) + w, y + e], [f(a) + w, y + a - e]]}; (SG[q] || "").split("").forEach(function(s){ D.line(ctx, P[s], col, e); }); x -= g; } ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), e = etat(), al = D.u(t, h[0], h[0] + 0.3), ROU = "#c8372d", VE = D.GREEN;
      /* bandeau */
      if (on && h[1] === 2){ D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= al; var s2 = mob ? 19 : 23; D.seg(ctx, [["Ampèremètre : "], ["en série", CI]], W / 2, 32, s2, "center"); D.seg(ctx, [["Voltmètre : "], ["en dérivation", CU]], W / 2, 61, s2, "center"); ctx.restore(); } else if (on && !h[2]){ D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= al; D.fit(ctx, h[1], W / 2, 46, W - 46, {s:mob ? 23 : 27, w:800}); ctx.restore(); } else if (on) D.head(ctx, W, h[1], h[2], null, al);
      else { var u = e.A ? " A" : " V", B = e.k === "ok" ? [[e.aff + u, e.A ? CI : CU], [e.A ? " dans la lampe" : " sur la lampe"]] : e.k === "OL" ? [["OL : ", ROU], ["calibre trop petit"]] : e.k === "court" ? [["Court-circuit !", ROU]] : e.k === "fusible" ? [["Fusible fondu", ROU]] : e.k === "serie" ? [["La lampe s'éteint", ROU]] : [["On rebranche…"]];
        var P = e.k === "ok" ? [(e.A ? "ampèremètre en série : bon branchement" : "voltmètre en dérivation : bon branchement") + (e.cal === 10 || e.cal === 200 ? ", calibre un peu grand" : ""), e.A ? "ampèremètre en série : correct" : "voltmètre en dérivation : correct"] : e.k === "OL" ? ["la valeur dépasse " + (e.cal < 1 ? "200 mA" : nz(e.cal, 0) + u) + " : prends un calibre plus grand", "prends un calibre plus grand"] : e.k === "court" || e.k === "fusible" ? ["l'ampèremètre en dérivation fait un court-circuit", "ampèremètre en dérivation : danger"] : e.k === "serie" ? ["le voltmètre en série bloque presque tout le courant", "le voltmètre en série bloque le courant"] : ["les deux cordons changent de place"]; D.head(ctx, W, B, P); }
      /* géométrie du circuit */
      var yh = 124, yb = 246, xl = 28, xr = W - 28, xL = W * (mob ? 0.33 : 0.32), a1 = xL - 34, a2 = xL + 34, g1 = W * (mob ? 0.61 : 0.62), g2 = W * (mob ? 0.80 : 0.79), pw = mob ? 132 : 150, x0 = W / 2, fc = dk ? "#7f93b0" : "#46566d", fl = dk ? "#c9d8ec" : "#93a4ba", hg = (g1 + g2) / 2; G.co = [xL, g2];
      var Fd = arr([[x0 + pw / 2 + 12, yh], [xr, yh], [xr, yb], [g2, yb]], 16), Fm = [[g1, yb], [a2 - 6, yb]], Fg = arr([[a1 + 6, yb], [xl, yb], [xl, yh], [x0 - pw / 2 - 12, yh]], 16), pont = m, yp = yb - 26 * (1 - pont);
      D.raw(ctx, function(){ cable(ctx, Fd, fc, fl, 7); cable(ctx, Fm, fc, fl, 7); cable(ctx, Fg, fc, fl, 7); lampe(ctx, xL, yb, lum, dk); pile(ctx, x0, yh, pw, 46, dk); [a1, a2, g1, g2].forEach(function(x){ borne(ctx, x, yb); });
        if (pont > 0.02){ ctx.save(); ctx.globalAlpha *= pont; D.line(ctx, [[g1, yp], [g2, yp]], "#8d6a1c", 9); D.line(ctx, [[g1, yp - 1], [g2, yp - 1]], "#f0c75e", 5); D.disc(ctx, g1, yp, 4, "#8d6a1c"); D.disc(ctx, g2, yp, 4, "#8d6a1c"); ctx.restore(); } });
      D.T(ctx, "lampe", xL + 38, yb - 58, {s:13, w:700, c:D.MUT, a:"left"}); if (m < 0.05 && !(e.bon && e.ser)) D.T(ctx, "coupure", hg, yb - 20, {s:13, w:700, c:D.MUT});
      /* multimètre */
      var mw = mob ? 244 : 320, mx = (W - mw) / 2, my = 302, mh = 284, cx = W / 2, dy = my + 152, rr = 47;
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; D.rr(ctx, mx, my, mw, mh, 24); ctx.fillStyle = D.lin(ctx, mx, my, mx + mw, my + mh, [[0, "#ffdc5e"], [0.5, "#f8bd1c"], [1, "#dc9500"]]); ctx.fill(); ctx.restore(); D.rr(ctx, mx + 2, my + 2, mw - 4, mh - 4, 22); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 2; ctx.stroke(); D.rr(ctx, mx + 11, my + 10, mw - 22, mh - 20, 15); ctx.fillStyle = D.lin(ctx, 0, my, 0, my + mh, [[0, "#3a475c"], [1, "#232e40"]]); ctx.fill();
        D.rr(ctx, mx + 22, my + 20, mw - 44, 62, 8); ctx.fillStyle = "#121a27"; ctx.fill(); D.rr(ctx, mx + 26, my + 24, mw - 52, 54, 5); ctx.fillStyle = e.k === "court" && Math.sin(T0 * 22) > 0 ? "#ffb4a6" : D.lin(ctx, 0, my + 24, 0, my + 78, [[0, "#cfdcc6"], [1, "#e4eddc"]]); ctx.fill();
        var bad = /OL|FUSE/.test(e.aff), ce = bad ? "#a3190f" : "#15201a"; sept(ctx, e.aff, mx + mw - (bad ? 52 : 58), my + 52, 32, ce); if (!bad) D.T(ctx, e.A ? "A" : "V", mx + mw - 42, my + 60, {s:20, w:900, c:ce}); D.T(ctx, e.A ? "ampère-" : "volt-", mx + 34, my + 41, {s:13, w:800, c:"#33463a", a:"left"}); D.T(ctx, "mètre", mx + 34, my + 57, {s:13, w:800, c:"#33463a", a:"left"});
        /* sélecteur */
        [["V", Math.PI * 0.70, Math.PI * 1.32, "#ffb35c"], ["A", -Math.PI * 0.32, Math.PI * 0.30, "#86b9ff"]].forEach(function(z){ ctx.strokeStyle = z[3]; ctx.globalAlpha = 0.85; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(cx, dy, rr + 8, z[1], z[2]); ctx.stroke(); ctx.globalAlpha = 1; }); D.disc(ctx, cx, dy + 4, rr + 2, "rgba(0,0,0,.35)"); D.disc(ctx, cx, dy, rr + 1, D.lin(ctx, 0, dy - rr, 0, dy + rr, [[0, "#6c7d97"], [1, "#1a2332"]])); D.disc(ctx, cx, dy, rr - 5, D.rad(ctx, cx - 12, dy - 16, 4, rr + 8, [[0, "#56667f"], [1, "#27334a"]]));
        ctx.save(); ctx.translate(cx, dy); ctx.rotate(ang * Math.PI / 180); D.rr(ctx, -9, -rr + 2, 18, 2 * rr - 8, 8); ctx.fillStyle = D.lin(ctx, -9, 0, 9, 0, [[0, "#8fa2bd"], [0.5, "#5b6d88"], [1, "#33425a"]]); ctx.fill(); D.line(ctx, [[0, -rr + 7], [0, -rr + 22]], "#ffffff", 4.5); ctx.restore(); D.T(ctx, "arrêt", cx, dy - rr - 13, {s:12.5, w:700, c:"#aeb9c9"});
        G.lb = []; LB.forEach(function(b){ var a = ANG[b[0]] * Math.PI / 180, sl = sel() === b[0], x = cx + Math.sin(a) * (rr + 17), y = dy - Math.cos(a) * (rr + 17), w = D.tw(ctx, b[1], 15, 800), d = a < 0; var bx = [d ? x - w - 7 : x - 7, y - 12, d ? x + 7 : x + w + 7, y + 12]; if (sl){ D.rr(ctx, bx[0], bx[1], bx[2] - bx[0], 24, 7); ctx.fillStyle = "#ffffff"; ctx.fill(); } D.T(ctx, b[1], x, y + 0.5, {s:15, w:800, a:d ? "right" : "left", c:sl ? (b[0][0] === "A" ? CI : CU) : b[0][0] === "A" ? "#a9ceff" : "#ffc787"}); G.lb.push([b[0], bx]); }); });
      /* douilles et cordons */
      var yj = my + mh - 40, J = [cx - mw * 0.27, cx, cx + mw * 0.27]; D.raw(ctx, function(){ [["COM", "#dfe6ef"], ["V", "#ffc787"], ["A", "#a9ceff"]].forEach(function(z, i){ D.disc(ctx, J[i], yj, 11, i ? "#b3302a" : "#0d131d"); D.disc(ctx, J[i], yj, 6, "#05080d"); D.T(ctx, z[0], J[i] + (i ? 17 : 17), yj - 2, {s:13.5, w:800, c:z[1], a:"left"}); });
        var xj = D.lerp(J[1], J[2], jr), tn = D.lerp(g1, a1, m), tr = D.lerp(g2, a2, m), dp = (1 - p) * 20 + (libre ? 5 * Math.sin(T0 * 4.5) : 0), sx = mob ? 24 : 30, yl = yb + 47;
        var LN = arr([[J[0], yj + 20], [J[0], my + mh + 16], [mx - sx, my + mh + 16], [mx - sx, yl], [tn, yl], [tn, yb + 30 + dp]], 13), LR = arr([[xj, yj + 20], [xj, my + mh + 16], [mx + mw + sx, my + mh + 16], [mx + mw + sx, yl], [tr, yl], [tr, yb + 30 + dp]], 13);
        cable(ctx, LN, dk ? "#4d5f7b" : "#161e2b", dk ? "#a9bbd6" : "#6d7c93", 7); cable(ctx, LR, "#b3261e", "#ff8f86", 7); fiche(ctx, J[0], yj - 6, "#1b2433", "#5d6b82"); fiche(ctx, xj, yj - 6, "#c22f26", "#ff8a80"); fiche(ctx, tn, yb + 2 + dp, "#1b2433", "#5d6b82"); fiche(ctx, tr, yb + 2 + dp, "#c22f26", "#ff8a80");
        /* le courant : points jaunes dans le sens du courant, de + vers − */
        var JA = "#ffd23e", inv = function(L){ return L.slice().reverse(); }, lam = [[a2, yb], [a1, yb]], str = [[g2, yb], [g1, yb]];
        if (e.court) flot(ctx, [[Fd, 0], [str, 0], [Fm, 0], [[[a2, yb]], 0], [inv(LR), 0], [[[xj, yj], [J[0], yj]], 1], [LN, 0], [[[a1, yb]], 0], [Fg, 0]], 15, 3.4, "#ff6a3c"); else if (e.im) flot(ctx, [[Fd, 0], [inv(LR), 0], [[[xj, yj], [J[0], yj]], 1], [LN, 0], [[[g1, yb]], 0], [Fm, 0], [lam, 1], [Fg, 0]], 24, 3, JA); else if (e.I) flot(ctx, [[Fd, 0], [str, 0], [Fm, 0], [lam, 1], [Fg, 0]], 24, 3, JA);
        if (e.court){ var z = 0.5 + 0.5 * Math.sin(T0 * 30); D.disc(ctx, xj - 4, yj + 4, 26, D.rad(ctx, xj - 4, yj + 4, 3, 26, [[0, "rgba(255,120,40," + 0.9 * z + ")"], [1, "rgba(255,120,40,0)"]])); } if (e.k === "fusible"){ for (var i = 0; i < 6; i++){ var w2 = (T0 * 0.45 + i / 6) % 1; D.disc(ctx, xj + 7 * Math.sin(i * 2 + T0), yj - 8 - 40 * w2, 4 + 9 * w2, "rgba(190,198,210," + 0.38 * (1 - w2) + ")"); } } });
      /* sens du courant et branchement */
      if (e.I > 0 || e.court){ D.arrow(ctx, xr - 52, yh + 26, xr - 20, yh + 26, CI, 2.6, 9); ctx.save(); ctx.restore(); D.T(ctx, "I", xr - 62, yh + 26, {s:16, w:900, c:CI}); }
      if (e.bon){ var ok = e.A === e.ser, txt = (e.ser ? "en série" : "en dérivation"), tx = e.ser ? hg : xL + 40, ty = e.ser ? yb - 24 : yb - 30; if (e.ser) D.tag(ctx, txt, tx, ty, {s:13.5, c:ok ? VE : ROU}); else D.tag(ctx, txt, tx, ty, {s:13.5, a:"left", c:ok ? VE : ROU}); }
      if (!on){ var aa = ANG[sel()] * Math.PI / 180; D.appel(ctx, D.lerp(g2, a2, m), yb + 22, 12, ROU, T0); D.appel(ctx, cx, dy, rr + 2, "#ffffff", T0 + 0.5); }
      V.end();
      /* cases et note */
      var lu = e.k === "attente" ? "—" : /OL|FUSE/.test(e.aff) ? (e.k === "fusible" ? "fusible fondu" : e.k === "court" ? "court-circuit" : "OL (dépassement)") : e.aff + (e.A ? " A" : " V"); ro.set(0, lu); ro.set(1, e.I > 0 ? "allumée" : "éteinte");
      var N = {ok:e.A ? "Tout le courant de la lampe traverse l'ampèremètre : I = U / R = 4,5 V / 15 Ω = 0,3 A." : "Le voltmètre compare les deux bornes de la lampe : 4,5 V. Presque aucun courant ne passe dans ses cordons.", OL:"<b>OL</b> : " + (e.A ? "0,3 A dépasse 200 mA" : "4,5 V dépasse 2 V") + ". On commence toujours par le plus grand calibre, puis on descend.", court:"<b>Court-circuit</b> : l'ampèremètre laisse passer un courant énorme et la lampe s'éteint.", fusible:"<b>Le fusible a fondu</b> : il coupe le courant dans l'ampèremètre, la lampe se rallume. Ne branche jamais un ampèremètre en dérivation.", serie:"<b>Mauvais branchement</b> : un voltmètre en série ne laisse presque pas passer de courant. La lampe s'éteint et il affiche à peu près la tension de la pile.", attente:"Le multimètre n'est pas encore branché."};
      nt(N[e.k] + (e.k === "ok" && (e.cal === 10 || e.cal === 200) ? " Avec un calibre plus petit, tu gagnes un chiffre." : ""), e.k === "ok" ? "ok" : e.k === "attente" ? "" : e.k === "court" || e.k === "fusible" ? "bad" : "warn"); }
    function vers(x, y, d){ return x < y ? Math.min(y, x + d) : Math.max(y, x - d); }
    function bouge(dt){ var mt = br.value === "s" ? 0 : 1, jt = fn.value === "A" ? 1 : 0, at = ANG[sel()], e; if (libre || Math.abs(m - mt) > 1e-3 || Math.abs(jr - jt) > 1e-3){ if (p > 0){ p = vers(p, 0, dt * 4); } else { m = vers(m, mt, dt * 1.6); jr = vers(jr, jt, dt * 2); } } else p = vers(p, 1, dt * 2.2);
      ang += (at - ang) * Math.min(1, dt * 9); e = etat(); if (cle !== fn.value + br.value){ cle = fn.value + br.value; tk = 0; } if (e.bon && e.A && !e.ser) tk += dt; else tk = 0; e = etat(); ph += dt * (e.court ? 190 : 46); lum += ((e.I > 0 ? 1 : 0) - lum) * Math.min(1, dt * 13); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; } drive(demo.t); } bouge(Math.min(dt, 0.1)); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c03-multimetre> */

/* ---------- 2 · Analogie hydraulique ---------- */
/* <v8 p3-c03-hydraulique> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : pompe, vanne, serre-tuyau et trois tubes de niveau ; la différence de niveau montre la tension, le débit montre l'intensité */
var Q = D.Q, H = 620, CU = "#c8372d", CI = "#1a5fa8", CR = "#a85a00", nz = D.nz;
SFA.sim({
  id:"p3-c03-hydraulique", ch:"c03", tag:"Analogie",
  titre:"L'analogie hydraulique : tension, intensité, résistance",
  resume:"Une pompe, des tuyaux, un rétrécissement : visualise I = U / R comme un débit d'eau.",
  but:"Glisse la maquette pour la tourner. Tire le niveau du grand tube pour régler la pompe (la tension), visse le serre-tuyau orange (la résistance) et clique sur la vanne (l'interrupteur). Compare le débit d'eau et l'intensité.",
  aRetenir:"Tension = différence de « pression » créée par la pompe (la pile) ; intensité = débit ; résistance = rétrécissement qui freine. Pour une même tension, plus la résistance est grande, plus l'intensité est faible : I = U / R.",
  piege:"L'eau (les charges) n'est pas consommée dans le rétrécissement : le débit est le même avant et après. Seule l'énergie est transférée. Et la tension ne « circule » pas : elle existe entre deux points, même quand la vanne est fermée. Attention : une vanne fermée correspond à un interrupteur ouvert.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.6, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), v = {U:6, R:10, f:1}, ph = 0, an = 0, ap = 0;
    var U = k.slider("Tension de la pile (pression de la pompe)", 1.5, 12, 0.5, 6, "V", function(){ stop(); }), R = k.slider("Résistance (rétrécissement)", 1, 50, 1, 10, "Ω", function(){ stop(); });
    var sw = k.seg("Interrupteur (vanne)", [["1", "Fermé (vanne ouverte)"], ["0", "Ouvert (vanne fermée)"]], "1", function(){ stop(1); });
    var demo = D.demo(k, function(){ orb.remet(); drive(0); }), ro = k.readouts(["Intensité I = U / R", "Tension aux bornes de la vanne", "Tension aux bornes de R"]), nt = D.note(k);
    function stop(z){ if (demo.on){ if (!z) sw.set(v.f > 0.5 ? "1" : "0"); U.set(Math.round(U.value * 2) / 2); R.set(Math.round(R.value)); } demo.stop(); v.U = +U.value; v.R = +R.value; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v.U = va(t, [[15.2, 6], [16.8, 12], [23.6, 12], [25, 6]]); v.R = va(t, [[11, 10], [12.6, 20], [23.6, 20], [25, 10]]); v.f = va(t, [[19.4, 1], [20.6, 0], [23.6, 0], [24.6, 1]]); U.set(v.U); R.set(v.R); var s = v.f > 0.5 ? "1" : "0"; if (sw.value !== s) sw.set(s); }
    /* pendant un changement, on n'écrit aucun calcul : seulement ce qui se passe */
    var CHG = [[11, 12.6, "On serre le tuyau : I = ?"], [15.2, 16.8, "La pompe pousse plus : I = ?"], [19.4, 20.6, "La vanne se ferme…"], [23.6, 25, "La vanne s'ouvre…"]];
    function change(){ var m = null, z; if (demo.on) CHG.forEach(function(q){ if (demo.t >= q[0] && demo.t < q[1]) m = q[2]; }); else { z = sw.value === "1" ? 1 : 0; if (v.f !== z) m = z ? "La vanne s'ouvre…" : "La vanne se ferme…"; } return m; }
    var TI = [[0, "Et si le courant était de l'eau ?"],
      [3.2, [["La pompe crée la tension : "], ["6 V", CU]], ["c'est la différence de niveau entre deux tubes", "la différence de niveau entre deux tubes"]],
      [7.2, [["Le débit, c'est l'intensité : "], ["0,6 A", CI]], ["les deux roues tournent à la même vitesse", "deux roues, même vitesse"]],
      [11, [["Résistance × 2 : "], ["?", CI]]],
      [12.6, [["Résistance × 2 : "], ["0,3 A", CI]], ["tuyau plus serré : débit divisé par 2"], 1],
      [15.2, [["Tension × 2 : "], ["?", CI]]],
      [16.8, [["Tension × 2 : "], ["0,6 A", CI]], ["la pompe pousse plus : le débit double"], 1],
      [19.4, [["Vanne fermée : "], ["?", CI]]],
      [20.6, [["Vanne fermée : "], ["0 A", CI]], ["mais les 12 V sont toujours là"], 1],
      [23.6, [["Intensité", CI], [" = "], ["tension", CU], [" ÷ "], ["résistance", CR]], ["plus de pression : plus de débit"]]];
    /* ---- géométrie : boucle de tuyau à la hauteur ZP ---- */
    var A0 = 1.05, B0 = 0.42, ZP = 0.20, PV = 0.068, n1 = 0.40, n0 = -0.14, nm = (n1 + n0) / 2, CH = [[-A0, -0.16], [-A0, -B0], [A0, -B0], [A0, B0], [-A0, B0], [-A0, 0.16]], LS = [0], i0; for (i0 = 1; i0 < CH.length; i0++) LS.push(LS[i0 - 1] + Math.abs(CH[i0][0] - CH[i0 - 1][0]) + Math.abs(CH[i0][1] - CH[i0 - 1][1]));
    var TUB = [[-0.60, -B0], [0.60, B0], [-0.36, B0]], VA = [0.45, -B0], RO = [[A0, 0], [-0.66, B0]];
    function pos(s){ var i = 1; while (i < LS.length - 1 && LS[i] < s) i++; var u = (s - LS[i - 1]) / (LS[i] - LS[i - 1]); return [D.lerp(CH[i - 1][0], CH[i][0], u), D.lerp(CH[i - 1][1], CH[i][1], u)]; }
    function nar(r){ return 1 - 0.80 * Math.sqrt((r - 1) / 49); }
    function prof(a, r){ var u = (a - n0) / (n1 - n0), b = u <= 0 || u >= 1 ? 0 : D.ease(Math.min(u, 1 - u) / 0.34); return 1 - (1 - nar(r)) * b; }
    function vit(I){ return I < 1.5 ? 0.6 * I : 0.9 * (1 + 0.5 * Math.log(I / 1.5)); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), g = G, pr = null; if (g.niv && Math.hypot(p.x - g.niv[0], p.y - g.niv[1]) < 24) pr = "U"; else if (g.vis && Math.hypot(p.x - g.vis[0], p.y - g.vis[1]) < 26) pr = "R"; else if (g.van && Math.hypot(p.x - g.van[0], p.y - g.van[1]) < 28) pr = "V";
      if (orb.geste(type, p, pr || drag || p.y > 412)) return; if (type === "move"){ c.cv.style.cursor = pr === "V" ? "pointer" : pr ? "ns-resize" : p.y < 412 ? "grab" : "default"; return; }
      if (type === "down" && pr){ stop(); if (pr === "V") sw.set(sw.value === "1" ? "0" : "1"); else drag = {n:pr, y:p.y, v:pr === "U" ? +U.value : +R.value}; }
      if (type === "drag" && drag){ if (drag.n === "U") U.set(D.clamp(Math.round((drag.v - (p.y - drag.y) / g.pv) * 2) / 2, 1.5, 12)); else R.set(D.clamp(Math.round(drag.v + (p.y - drag.y) * 0.45), 1, 50)); stop(); } if (type === "up") drag = null; });
    /* ---- objets ---- */
    function eau(p, n){ return D.mix(n ? "#2b5f96" : "#a9d6f6", n ? "#58a6ff" : "#1c6fd1", D.clamp(0.1 + 0.9 * p / 12, 0, 1)); }
    function tuyau(ctx, Y, L, hw){ L.forEach(function(g){ D.line(ctx, g[0].map(function(a){ return Y.I(a[0], a[1], ZP); }), Y.n ? "#7f9cc4" : "#47698c", 2 * hw + 3.4); }); L.forEach(function(g){ D.line(ctx, g[0].map(function(a){ return Y.I(a[0], a[1], ZP); }), g[1], 2 * hw); }); }
    function reflet(ctx, Y, L, hw){ L.forEach(function(g){ D.line(ctx, g[0].map(function(a){ var p = Y.I(a[0], a[1], ZP); return [p[0], p[1] - hw * 0.45]; }), "rgba(255,255,255," + (Y.n ? 0.28 : 0.55) + ")", hw * 0.32); }); }
    function bulles(ctx, Y, s0, s1, r, hw){ var m = 220, d = LS[LS.length - 1] / m, cu = 0, i, e = 0.15, z = (ph % e + e) % e, prv; for (i = 0; i < m; i++){ var s = (i + 0.5) * d, a = pos(s), g = a[1] > B0 - 0.01 ? prof(a[0], r) : 1, w = g * g * d; if (z < cu + w){ if (s >= s0 && s <= s1){ var ss = (i + (z - cu) / w) * d, b = pos(ss), p = Y.I(b[0], b[1], ZP); D.disc(ctx, p[0], p[1], Math.min(hw * 0.46, hw * g * 0.72), Y.n ? "#f2f8ff" : "#0c3566"); } z += e; } cu += w; } }
    /* roue de débitmètre : boîtier rond, couvercle transparent, six pales */
    function roue(ctx, Y, a, b){ var r = 0.145; Y.cyl(ctx, a, b, 0.05, r, 0.23, Y.n ? "#35507a" : "#8ea6c2", {haut:Y.n ? "#14294a" : "#e9f4fd"}); Y.plan(ctx, [a, b, 0.28], [r, 0, 0], [0, r, 0], function(x){ for (var i = 0; i < 6; i++){ var z = an + i * Math.PI / 3, u = z + 0.42; x.beginPath(); x.moveTo(0, 0); x.lineTo(0.86 * Math.cos(z), 0.86 * Math.sin(z)); x.lineTo(0.86 * Math.cos(u), 0.86 * Math.sin(u)); x.closePath(); x.fillStyle = i ? (Y.n ? "#58a6ff" : "#2b7cd6") : "#f4a51c"; x.fill(); } x.beginPath(); x.arc(0, 0, 0.17, 0, 6.2832); x.fillStyle = Y.n ? "#dbe8fa" : "#1f3550"; x.fill(); x.beginPath(); x.arc(0, 0, 0.95, 0, 6.2832); x.lineWidth = 0.1; x.strokeStyle = Y.n ? "#a9c1e2" : "#5d7794"; x.stroke(); }); }
    function pompe(ctx, Y, a, b){ var n = Y.n, rg = n ? "#a8392f" : "#d9493c", gr = n ? "#4a5f82" : "#7d8ea6", i; Y.ombre(ctx, a, b, 0.25, 0.24); Y.boite(ctx, a - 0.22, b - 0.20, 0, 0.44, 0.40, 0.05, gr); [[-0.18, 0.16], [0.18, 0.16], [0.18, -0.16]].forEach(function(z){ Y.disque(ctx, a + z[0], b + z[1], 0.051, 0.018, n ? "#a9c1e2" : "#eef3f8"); });
      Y.cyl(ctx, a, b, 0.05, 0.19, 0.24, n ? "#5d7aa3" : "#9fb2c9"); Y.cyl(ctx, a, b, 0.29, 0.15, 0.30, rg); for (i = 0; i < 5; i++){ var p = Y.I(a, b, 0.33 + i * 0.052); ctx.strokeStyle = D.shade(rg, -0.3); ctx.lineWidth = Math.max(1, Y.S * 0.013); ctx.beginPath(); ctx.ellipse(p[0], p[1], 0.15 * Y.rx, 0.15 * Y.ry, 0, 0, Math.PI); ctx.stroke(); }
      Y.cyl(ctx, a, b, 0.59, 0.165, 0.05, D.shade(rg, -0.1).replace(/^rgb.*/, n ? "#8f2f27" : "#c23c30"), {haut:n ? "#8f2f27" : "#e5675b"}); Y.plan(ctx, [a, b, 0.641], [0.12, 0, 0], [0, 0.12, 0], function(x){ x.beginPath(); x.arc(0, 0, 1, 0, 6.2832); x.fillStyle = n ? "#1b2c47" : "#5e1d17"; x.fill(); x.strokeStyle = n ? "#ffb3ab" : "#ffd9d4"; x.lineWidth = 0.24; x.lineCap = "round"; for (var i = 0; i < 3; i++){ x.beginPath(); x.moveTo(0, 0); x.lineTo(0.78 * Math.cos(ap + i * 2.0944), 0.78 * Math.sin(ap + i * 2.0944)); x.stroke(); } }); }
    /* vanne à volant : le volant tourne et descend quand on ferme */
    function vanne(ctx, Y, a, b, f){ var n = Y.n, br = n ? "#9a7a35" : "#d2a84c", zz = 0.42 + 0.07 * f; Y.cyl(ctx, a, b, 0.07, 0.10, 0.26, br); Y.cyl(ctx, a, b, 0.33, 0.06, 0.05, D.mix(br, "#000000", 0.12)); Y.tige(ctx, [a, b, 0.38], [a, b, zz], 0.035, n ? "#8fa5c4" : "#6a7a90"); var rc = f < 0.5 ? (n ? "#ff6b5e" : "#d2301f") : (n ? "#43c99a" : "#1c8f6a");
      [0, 0.02].forEach(function(dz, j){ Y.plan(ctx, [a, b, zz + dz], [0.16, 0, 0], [0, 0.16, 0], function(x){ x.strokeStyle = j ? rc : D.shade(rc, -0.35); x.lineWidth = 0.24; x.beginPath(); x.arc(0, 0, 0.88, 0, 6.2832); x.stroke(); x.lineWidth = 0.16; for (var i = 0; i < 4; i++){ var z = f * 4.2 + i * Math.PI / 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(0.85 * Math.cos(z), 0.85 * Math.sin(z)); x.stroke(); } }); }); return Y.I(a, b, zz); }
    var HV = 0.066, Z1 = 0.05;
    function tube(ctx, Y, a, b, pr){ var nv = Z1 + HV * pr, i, hh = Z1 + HV * 12 + 0.06; Y.cyl(ctx, a, b, ZP + 0.04, 0.062, 0.05, Y.n ? "#5d7aa3" : "#7d8ea6"); Y.verre(ctx, a, b, ZP + 0.09, 0.056, hh, nv, eau(pr, Y.n)); for (i = 0; i <= 12; i += 2){ var p = Y.I(a, b, ZP + 0.09 + Z1 + HV * i), w = 0.056 * Y.rx, l = i % 6 ? 0.45 : 0.8, yy = p[1] + 0.056 * Y.ry * 0.7; D.line(ctx, [[p[0] + w, yy], [p[0] + w - w * l, yy + 0.5]], Y.n ? "rgba(220,235,255,.8)" : "rgba(25,55,95,.75)", 1.2); } }
    function haut(pr){ return ZP + 0.09 + Z1 + HV * pr; }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), Uv = v.U, Rv = v.R, f = v.f, I = f * Uv / Rv, p2 = f * Uv, ou = sw.value !== "1", sI = function(z){ return nz(z, z >= 9.995 ? 1 : 2); }, chg = change(), aI = chg ? "?" : sI(I) + " A", eg = Math.abs(I - Math.round(I * 100) / 100) < 1e-6 ? " = " : " ≈ ", aU = on ? D.u(t, 3.2, 3.7) * (1 - D.u(t, TF - 0.4, TF)) : 1, aR = on ? D.u(t, 7.2, 7.7) * (1 - D.u(t, TF - 0.4, TF)) : 1;
      function al(a, fn){ if (a > 0.01){ ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); } }
      ctx.save(); ctx.translate(-V.ox, 0); Q.fond(ctx, c.W / V.sc, c.H / V.sc); ctx.restore();
      if (on) Q.head(ctx, W, h[1], h[2], h[3] ? 1 : D.u(t, h[0], h[0] + 0.3)); else if (ou) Q.head(ctx, W, [["Vanne fermée : "], [chg ? "?" : "0 A", CI]], ["les " + nz(Uv, 1) + " V de la pompe se retrouvent aux bornes de la vanne", "les " + nz(Uv, 1) + " V sont aux bornes de la vanne"]); else Q.head(ctx, W, [["Le débit : "], [aI, CI]], [nz(Uv, 1) + " V ÷ " + nz(Rv, 0) + " Ω : le même avant et après le rétrécissement", nz(Uv, 1) + " V ÷ " + nz(Rv, 0) + " Ω, avant comme après"]);
      var SS = Math.min(W / 3.86, 113), Y = Q.vue(SS, W * 0.5 + SS * 0.02, mob ? 276 : 284, dk, orb), I3 = Y.I, hw = PV * SS * 1.1, cH = eau(Uv, dk), cM = eau(p2, dk), cB = eau(0, dk), sR = LS[3] - 0.0001, sA = LS[2] + B0; G.pv = HV * Y.vz;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d", function(x){ Y.socle(x, -1.36, 1.36, -0.66, 0.66, {sol:"parquet", ep:0.14}); CH.slice(1, 5).concat([[0, -B0], [0.86, B0], [-0.95, B0]]).forEach(function(a){ Y.ombre(x, a[0], a[1], 0.06, 0.2); Y.boite(x, a[0] - 0.03, a[1] - 0.03, 0, 0.06, 0.06, ZP - 0.03, dk ? "#3b5377" : "#8c9db4"); }); });
        /* moitié arrière de la boucle : pompe → vanne → roue de droite */
        var H1 = [[[CH[0], CH[1], [VA[0], -B0]], cH], [[[VA[0], -B0], CH[2], [A0, 0]], cM]]; tuyau(ctx, Y, H1, hw); bulles(ctx, Y, 0, sA, Rv, hw); reflet(ctx, Y, H1, hw);
        Y.trie(ctx, [[TUB[0][0], TUB[0][1], function(){ tube(ctx, Y, TUB[0][0], TUB[0][1], Uv); }], [VA[0], VA[1], function(){ G.van = vanne(ctx, Y, VA[0], VA[1], f); }], [RO[0][0], RO[0][1], function(){ roue(ctx, Y, A0, 0); }], [-A0, 0, function(){ pompe(ctx, Y, -A0, 0); }]]);
        /* moitié avant : roue → rétrécissement → retour à la pompe */
        var zt = hw * nar(Rv) / Y.vz, am = nm, y0 = Y.n ? "#a8672a" : "#ef8a2b", gs = Y.n ? "#8fa5c4" : "#6a7a90", p = I3(n0, B0, ZP), q = I3(n1, B0, ZP), L = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L;
        Y.tige(ctx, [am, B0 - 0.13, 0], [am, B0 - 0.13, 0.56], 0.03, gs); Y.boite(ctx, am - 0.08, B0 - 0.14, 0, 0.16, 0.28, 0.03, gs);
        var H2 = [[[[A0, 0.10], CH[3], [n1, B0]], cM], [[[n0, B0], CH[4], [-A0, 0.20]], cB]]; tuyau(ctx, Y, H2, hw);
        function gaine(m){ ctx.beginPath(); var j, a, e, w; for (j = 0; j <= 24; j++){ a = D.lerp(n0, n1, j / 24); w = hw * prof(a, Rv) + m; e = I3(a, B0, ZP); ctx[j ? "lineTo" : "moveTo"](e[0] - uy * w, e[1] + ux * w); } for (j = 24; j >= 0; j--){ a = D.lerp(n0, n1, j / 24); w = hw * prof(a, Rv) + m; e = I3(a, B0, ZP); ctx.lineTo(e[0] + uy * w, e[1] - ux * w); } ctx.closePath(); }
        gaine(1.7); ctx.fillStyle = dk ? "#7f9cc4" : "#47698c"; ctx.fill(); gaine(0); ctx.fillStyle = D.lin(ctx, q[0], q[1], p[0], p[1], [[0, cM], [0.3, cM], [0.7, cB], [1, cB]]); ctx.fill();
        bulles(ctx, Y, sA + 0.16, LS[5], Rv, hw); reflet(ctx, Y, H2, hw);
        [p, q].forEach(function(e){ D.line(ctx, [[e[0] - uy * hw * 1.55, e[1] + ux * hw * 1.55], [e[0] + uy * hw * 1.55, e[1] - ux * hw * 1.55]], dk ? "#4a5f82" : "#5f7088", SS * 0.055); D.line(ctx, [[e[0] - uy * hw * 1.5, e[1] + ux * hw * 1.5], [e[0] + uy * hw * 1.5, e[1] - ux * hw * 1.5]], dk ? "#8fa5c4" : "#b9c6d6", SS * 0.02); });
        /* niveaux : la différence entre les deux tubes de devant est la tension aux bornes de R */
        var la = TUB[2][0], nv2 = haut(p2), nv0 = haut(0);
        Y.trie(ctx, [[TUB[1][0], TUB[1][1], function(){ tube(ctx, Y, TUB[1][0], TUB[1][1], p2); }], [am, B0, function(){ /* serre-tuyau : deux plaques, une vis, un bouton */
            Y.boite(ctx, am - 0.075, B0 - 0.10, ZP - zt - 0.055, 0.15, 0.20, 0.035, y0); Y.boite(ctx, am - 0.075, B0 - 0.10, ZP + zt + 0.015, 0.15, 0.20, 0.035, y0); Y.tige(ctx, [am, B0, ZP + zt + 0.05], [am, B0, ZP + zt + 0.40], 0.034, gs); Y.tige(ctx, [am, B0 - 0.13, 0.56], [am, B0 + 0.13, 0.56], 0.05, y0); Y.tige(ctx, [am, B0 + 0.13, 0.02], [am, B0 + 0.13, 0.56], 0.03, gs); Y.cyl(ctx, am, B0, ZP + zt + 0.38, 0.085, 0.06, y0);
            Y.plan(ctx, [am, B0, ZP + zt + 0.441], [0.085, 0, 0], [0, 0.085, 0], function(x){ var z = Rv * 0.5; x.strokeStyle = dk ? "#3d2208" : "#8a4208"; x.lineWidth = 0.3; x.beginPath(); x.moveTo(-0.7 * Math.cos(z), -0.7 * Math.sin(z)); x.lineTo(0.7 * Math.cos(z), 0.7 * Math.sin(z)); x.stroke(); }); G.vis = I3(am, B0, ZP + zt + 0.44); }],
          [TUB[2][0], TUB[2][1], function(){ tube(ctx, Y, TUB[2][0], TUB[2][1], 0); }], [RO[1][0], RO[1][1], function(){ roue(ctx, Y, RO[1][0], RO[1][1]); }]]);
        var e1 = I3(TUB[1][0], B0, nv2), e2 = I3(la, B0, nv2), e3 = I3(la, B0, nv0), cu = D.nt(ctx, CU); if (p2 > 0.8) al(aU, function(){ D.line(ctx, [e1, e2], cu, 1.8, [5, 4]); var rt = 0.056 * Y.rx, xf = e2[0] - rt - 12, ym2 = (e2[1] + e3[1]) / 2, hf = Math.min(10, (e3[1] - e2[1]) * 0.45), fd = dk ? "#16243a" : "#ffffff"; [e2, e3].forEach(function(e){ D.line(ctx, [[xf - 7, e[1]], [e[0] - rt, e[1]]], fd, 4.6); }); [[fd, 7.5, hf + 5, 2.5], [cu, 3, hf, 0]].forEach(function(z){ D.arrow(ctx, xf, ym2, xf, e2[1] - z[3], z[0], z[1], z[2]); D.arrow(ctx, xf, ym2, xf, e3[1] + z[3], z[0], z[1], z[2]); }); [e2, e3].forEach(function(e){ D.line(ctx, [[xf - 7, e[1]], [e[0] - rt, e[1]]], cu, 1.8); }); });
        G.niv = I3(TUB[0][0], TUB[0][1], haut(Uv)); G.L = [e2, e3]; });
      /* poignées */
      if (!on){ D.appel(ctx, G.niv[0], G.niv[1], 11, CU, T0); D.appel(ctx, G.vis[0], G.vis[1], 13, CR, T0 + 0.4); D.appel(ctx, G.van[0], G.van[1], SS * 0.20, ou ? CU : D.GREEN, T0 + 0.8); } D.dot(ctx, G.niv[0], G.niv[1], CU, 6.5);
      /* étiquettes */
      var fs = mob ? 13.5 : 15.5, ht = I3(TUB[2][0], B0, ZP + 0.20 + HV * 12), yb = function(y){ return Math.min(y, 398); }, w1 = I3(A0, 0, 0.28), th = I3(nm, B0, ZP - 0.10);
      al(aU, function(){ if (f > 0.98) Q.tag(ctx, ht[0] - (mob ? 4 : 0), ht[1] - (mob ? 27 : 26), [["U = " + nz(Uv, 1) + " V", CU, fs]], ht[0], ht[1] - 1, W); else Q.tag(ctx, G.niv[0] + (mob ? 52 : 64), G.niv[1] - 2, [["U = " + nz(Uv, 1) + " V", CU, fs]], G.niv[0] + 9, G.niv[1], W); });
      al(aR, function(){ Q.tag(ctx, w1[0] + 12, yb(w1[1] + (mob ? 56 : 66)), [["I = " + aI, CI, fs]], w1[0], w1[1] + 10, W); Q.tag(ctx, th[0] + (mob ? 8 : 10), yb(th[1] + (mob ? 50 : 58)), [["R = " + nz(Rv, 0) + " Ω", CR, fs]], th[0], th[1] + 4, W); });
      if (on) al(1 - D.u(t, 2.9, 3.3), function(){ var po = I3(-A0, 0, 0.64), va2 = G.van; Q.tag(ctx, po[0] - (mob ? 14 : 24), po[1] - (mob ? 36 : 42), [["pompe", CU, fs]], po[0], po[1] - 2, W); Q.tag(ctx, va2[0] + (mob ? 22 : 34), va2[1] - (mob ? 42 : 50), [["vanne", "#0f7a5c", fs]], va2[0], va2[1] - 6, W); Q.tag(ctx, th[0] + (mob ? 8 : 10), yb(th[1] + (mob ? 50 : 58)), [["tuyau serré", CR, fs]], th[0], th[1] + 4, W); });
      if (!SFA.studio) orb.conseil(ctx, 92, 398, T0);
      /* carte : le calcul, puis la droite I = U / R */
      var x0 = 14, y0 = 418, w0 = W - 28; Q.carte(ctx, x0, y0, w0, H - y0 - 14); var fr = mob ? 17 : 19, ye = y0 + 29; if (on && t < 7.2) D.T(ctx, "Le débit d'eau : I = ?", W / 2, ye, {s:fr, w:800, c:CI}); else if (chg) D.T(ctx, chg, W / 2, ye, {s:fr, w:800, c:chg.indexOf("?") > 0 ? CI : D.MUT}); else if (f > 0.98) D.eq(ctx, [["I", CI], " = ", {f:[[["U", CU]], [["R", CR]]]}, " = ", {f:[[[nz(Uv, 1) + " V", CU]], [[nz(Rv, 0) + " Ω", CR]]]}, eg, [aI, CI]], W / 2, ye, {s:fr, a:"center", mx:w0 - 30}); else D.T(ctx, "Rien ne circule : I = 0 A", W / 2, ye, {s:fr, w:800, c:CI});
      var mx = 12 / Rv, ym = mx <= 1.2001 ? 1.2 : mx <= 3 ? 3 : mx <= 6 ? 6 : 12, XT = [0, 3, 6, 9, 12], YT = [0, ym / 2, ym], vd = function(z){ return [z, null]; }, A = D.plot(ctx, {L:x0 + 48, R:x0 + w0 - 22, T:y0 + 74, B:H - 55, x0:0, x1:12, y0:0, y1:ym, xt:XT.map(vd), yt:YT.map(vd)}); XT.forEach(function(z){ D.T(ctx, nz(z, 0), A.X(z), A.B + 13, {s:14, w:600, c:D.MUT}); }); YT.forEach(function(z){ D.T(ctx, nz(z, 1), A.L - 8, A.Y(z), {s:14, w:600, c:D.MUT, a:"right"}); }); D.T(ctx, "intensité (A)", x0 + 16, A.T - 15, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "tension (V)", A.R, A.B + 30, {s:14, w:700, c:D.MUT, a:"right"});
      if (on && t > 11 && t < 25){ D.line(ctx, [[A.X(0), A.Y(0)], [A.X(12), A.Y(1.2)]], D.MUT, 1.6, [4, 4]); D.T(ctx, "10 Ω", A.X(9.3), A.Y(0.93) - 11, {s:14, w:800, c:D.MUT, halo:true}); }
      var tr = on ? D.ease(D.u(t, 7.2, 8.6)) : 1; if (tr > 0) D.line(ctx, [[A.X(0), A.Y(0)], [A.X(12 * tr), A.Y(Math.min(ym, 12 * f / Rv * tr))]], CI, 3); var px = A.X(Uv), py = A.Y(I); if (tr > 0.5) D.line(ctx, [[px, A.B], [px, py]], CU, 1.6, [4, 4]); if (tr > 0.5){ D.line(ctx, [[A.L, py], [px, py]], CI, 1.6, [4, 4]); D.dot(ctx, px, py, CI, A.B - py < 9 ? 4.6 : 7); } else D.dot(ctx, px, A.B, CU, 4.6); var lr = Uv > 7 ? Math.max(3, Uv - 3.4) : 9.6; if (f > 0.98 && !chg && Rv > 10.4) D.T(ctx, nz(Rv, 0) + " Ω", A.X(lr), A.Y(12 / Rv * lr / 12) + (12 / Rv * lr / 12 / ym * (A.B - A.T) < 28 ? -13 : 14), {s:14, w:800, c:CR, halo:true});
      V.end();
      ro.set(0, on && t < 7.2 ? "?" : aI); ro.set(1, chg ? "…" : nz(Uv * (1 - f), 1) + " V"); ro.set(2, chg ? "…" : nz(p2, 1) + " V");
      nt(ou ? "Vanne fermée, comme un interrupteur ouvert : aucun débit (I = 0), mais la pompe pousse toujours. Les " + nz(Math.round(Uv * 2) / 2, 1) + " V se retrouvent entre les deux côtés de la vanne." : on ? "Le niveau dans chaque tube montre la « pression » de l'eau : il chute dans le rétrécissement, le débit, lui, ne change pas." : chg ? chg : "I = U / R = " + nz(Uv, 1) + " ÷ " + nz(Rv, 0) + eg + aI + ". Le débit est le même avant et après le rétrécissement ; seule la pression chute.", ou ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(), z; T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { v.U = +U.value; v.R = +R.value; z = sw.value === "1" ? 1 : 0; v.f = Math.abs(v.f - z) < 0.01 ? z : v.f + (z - v.f) * Math.min(1, dt * 6); } z = vit(v.f * v.U / v.R) * dt; ph += z; an += z * 6; ap += dt * (1.5 + v.U * 0.55); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c03-hydraulique> */

/* ---------- 3 · Intensité en différents points ---------- */
/* <v8 p3-c03-points> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : le schéma normalisé ; l'ampèremètre fait le tour du circuit et l'égalité des intensités se complète point par point */
var M = D.M, H = 620, E0 = 6, nz = D.nz, NP = ["A", "B", "C", "D"];
SFA.sim({
  id:"p3-c03-points", ch:"c03", tag:"Interactif",
  titre:"Intensité en différents points d'un circuit en série",
  resume:"Promène l'ampèremètre tout autour du circuit : la valeur change-t-elle après chaque lampe ?",
  but:"Attrape l'ampèremètre et pose-le ailleurs dans le circuit : en A, B, C ou D. Change les résistances des lampes et recommence.",
  aRetenir:"Dans un circuit en série, l'intensité est la même en tout point : le courant ne « s'use » pas. Ce sont les tensions qui se répartissent entre les lampes, et leur somme vaut la tension de la pile.",
  piege:"Une lampe ne consomme pas de courant : elle reçoit de l'énergie grâce au courant, mais la même intensité ressort de la lampe.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = false, ph = 0, am = {k:0, br:1}, vu = [0, 0, 0, 0];
    var RS = [[1, 10], [2, 20], [3, 30]].map(function(z){ return k.slider("Résistance de la lampe L" + z[0], 5, 40, 1, z[1], "Ω", function(){ stop(); }); });
    var pos = k.select("Position de l'ampèremètre", [["0", "A : après la borne + de la pile"], ["1", "B : entre les lampes L1 et L2"], ["2", "C : entre les lampes L2 et L3"], ["3", "D : avant la borne − de la pile"]], "0", function(){ stop(); u = null; });
    var demo = D.demo(k, function(){ RS.forEach(function(r, i){ r.set(10 * (i + 1)); }); u = null; drive(0); }), ro = k.readouts(["Ampèremètre", "Tension U1 de L1", "Tension U2 de L2", "Tension U3 de L3"]), nt = D.note(k), u = null;
    function stop(){ demo.stop(); vu = [1, 1, 1, 1]; }
    /* démo : arrêts en A, B, C, D, puis retour */
    var ARR = [[0, 0], [6.2, 0], [7.4, 1], [9.9, 1], [11.1, 2], [13.6, 2], [14.8, 3], [25.2, 3], [26.4, 4]];
    function drive(t){ var i = 1; while (i < ARR.length - 1 && t > ARR[i][0]) i++; var z = D.ease(D.u(t, ARR[i - 1][0], ARR[i][0])), a = ARR[i - 1][1], b = ARR[i][1]; am.k = a + (b - a) * z; var f = am.k - Math.floor(am.k + 1e-6); am.br = f < 0.02 || f > 0.98 ? 1 : 0; vu = [D.u(t, 2.9, 3.3), D.u(t, 7.4, 7.8), D.u(t, 11.1, 11.5), D.u(t, 14.8, 15.2)]; var s = String(Math.round(am.k) % 4); if (pos.value !== s) pos.set(s); }
    var TI = [[0, "Une lampe use-t-elle le courant ?", null],
      [3.2, [["Avant les lampes : "], ["100 mA", "BL"]], null],
      [7.5, [["Après une lampe : "], ["100 mA", "BL"]], null],
      [11.2, [["Après deux lampes : "], ["100 mA", "BL"]], null],
      [14.9, [["Après trois lampes : "], ["100 mA", "BL"]], null],
      [18.2, [["La "], ["tension", "OR"], [" se partage"]], ["1 V + 2 V + 3 V : les 6 V de la pile"]],
      [22.2, [["Même "], ["courant", "BL"], [" partout"]], ["il ne s'use pas : c'est la tension qui se partage", "c'est la tension qui se partage"]]];
    /* ---- gestes ---- */
    function point(s){ var g = G, w = g.R - g.L, h = g.B - g.T; s = (s + 2 * (w + h)) % (2 * (w + h)); return s < w ? [g.L + s, g.T] : s < w + h ? [g.R, g.T + s - w] : s < 2 * w + h ? [g.R - (s - w - h), g.B] : [g.L, g.B - (s - 2 * w - h)]; }
    c.pointer(function(type, q){ var p = V.pt(q), on = G.a && Math.hypot(p.x - G.a[0], p.y - G.a[1]) < 34, sur = G.L && p.x > G.L - 30 && p.x < G.R + 30 && p.y > G.T - 30 && p.y < G.B + 30 && !(p.x > G.L + 34 && p.x < G.R - 34 && p.y > G.T + 34 && p.y < G.B - 34);
      if (type === "move"){ c.cv.style.cursor = on ? "grab" : sur ? "pointer" : "default"; return; } if (type === "down" && (on || sur)){ stop(); drag = true; }
      if (drag && (type === "down" || type === "drag")){ u = [D.clamp(p.x, 24, V.W - 24), D.clamp(p.y, 190, 480)]; var bi = 0; G.ms.map(point).forEach(function(m, i, A){ if (Math.hypot(m[0] - p.x, m[1] - p.y) < Math.hypot(A[bi][0] - p.x, A[bi][1] - p.y)) bi = i; }); pos.set(String(bi)); } if (type === "up"){ drag = false; u = null; } k.redraw(); });
    /* ---- dessin ---- */
    function lampe(ctx, x, y, b){ var r = 20; D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fillStyle = D.dk(ctx) ? D.mix("#101a2b", "#e0a81c", 0.9 * b) : D.mix("#ffffff", "#ffc933", b); ctx.fill(); }); M.cercle(ctx, x, y, r, "EN", 2.2); var d = r * 0.707; M.line(ctx, [[x - d, y - d], [x + d, y + d]], "EN", 2); M.line(ctx, [[x + d, y - d], [x - d, y + d]], "EN", 2); }
    function ampere(ctx, x, y, br){ M.cercle(ctx, x, y, 20, "BL", 2.8, true); M.T(ctx, "A", x, y, {s:22, st:"b", c:"BL", a:"center"}); if (!drag && !demo.on) D.raw(ctx, function(){ D.appel(ctx, x, y, 22, M.col(ctx, "BL"), T0); }); }
    function mA(I){ return nz(I * 1000, 1) + " mA"; }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, R = RS.map(function(r){ return +r.value; }), Rt = R[0] + R[1] + R[2], I = E0 / Rt, U = R.map(function(r){ return I * r; }), ex = U.every(function(z){ return Math.abs(z * 100 - Math.round(z * 100)) < 1e-6; }), sg = ex ? " = " : " ≈ ";
      var vU = on ? (t < 18.2 ? 0 : D.u(t, 18.2, 18.8) * (1 - D.u(t, 26.4, 26.9))) : 1, eqU = on ? D.u(t, 18.2, 18.5) * (1 - D.u(t, 22, 22.3)) : 0, al = on ? D.u(t, h[0], h[0] + 0.3) : 1, sans = function(a, f){ if (a > 0.01){ ctx.save(); ctx.globalAlpha *= a; f(); ctx.restore(); } };
      M.page(ctx, W, H); if (on) M.head(ctx, W, h[1], h[2], al); else M.head(ctx, W, [["Partout "], [mA(I), "BL"]], ["le courant ne s'use pas en traversant les lampes", "le courant ne s'use pas"]);
      /* l'égalité, qui se complète à chaque arrêt */
      var cw = Math.min((W - 36) / 4, 118), cx = function(i){ return W / 2 + (i - 1.5) * cw; }, ye = 110, yv = 146, sE = mob ? 31 : 36, sV = mob ? 17 : 19;
      sans(1 - eqU, function(){ NP.forEach(function(n, i){ M.T(ctx, "*I*_{" + n + "}", cx(i), ye, {s:sE, c:"BL", a:"center"}); if (i) sans(Math.min(vu[i], vu[i - 1]), function(){ M.T(ctx, "=", cx(i - 0.5), ye, {s:sE, a:"center"}); }); if (vu[i] < 0.5) M.T(ctx, "?", cx(i), yv, {s:sV, c:"GR", a:"center"}); else sans(vu[i], function(){ M.T(ctx, mA(I), cx(i), yv, {s:sV, c:"BL", a:"center"}); }); }); });
      sans(eqU, function(){ ["*U*", "*U*_{1}", "*U*_{2}", "*U*_{3}"].forEach(function(n, i){ M.T(ctx, n, cx(i), ye, {s:sE, c:"OR", a:"center"}); if (i){ M.T(ctx, i === 1 ? "=" : "+", cx(i - 0.5), ye, {s:sE, a:"center"}); M.T(ctx, i === 1 ? sg.trim() : "+", cx(i - 0.5), yv, {s:sV, a:"center"}); } M.T(ctx, nz(i ? U[i - 1] : E0, 2) + " V", cx(i), yv, {s:sV, c:"OR", a:"center"}); }); });
      /* circuit */
      var hw = Math.min(mob ? 120 : 196, W / 2 - 61), L = W / 2 - hw, Rr = W / 2 + hw, T = 222, B = 440, my = (T + B) / 2, mx = W / 2, da = mob ? 40 : 56; G.L = L; G.R = Rr; G.T = T; G.B = B; var w = Rr - L, hh = B - T, tot = 2 * (w + hh); G.ms = [da, w - da, w + hh + da, 2 * w + hh - da];
      M.line(ctx, [[mx, T], [Rr, T], [Rr, B], [L, B], [L, T], [mx, T]], "EN", 2.4);
      var n = Math.round(tot / 21), i; D.raw(ctx, function(){ for (i = 0; i < n; i++){ var p = point((i / n + ph / tot) % 1 * tot); D.disc(ctx, p[0], p[1], 3.9, M.col(ctx, "BL")); } });
      M.fl(ctx, L + 1, T + 47, L + 1, T + 31, "BL", 2.4, 13);
      /* pile : grand trait fin +, petit trait épais − */
      D.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, "FD"); ctx.fillRect(L - 22, my - 6, 44, 12); }); M.line(ctx, [[L - 20, my - 6], [L + 20, my - 6]], "EN", 2.2); M.line(ctx, [[L - 10, my + 6], [L + 10, my + 6]], "EN", 6); M.T(ctx, "+", L - 17, my - 20, {s:22, st:"b", c:"RO", a:"center"}); M.T(ctx, "−", L - 17, my + 20, {s:24, st:"b", c:"BL", a:"center"}); M.T(ctx, "6 V", L + 28, my, {s:19, c:"OR"});
      var LP = [[mx, T], [Rr, my], [mx, B]], eclat = function(j){ return D.clamp(Math.sqrt(I * I * R[j] / 0.9), 0.12, 1); }; LP.forEach(function(p, j){ lampe(ctx, p[0], p[1], eclat(j)); });
      var s1 = mob ? 16 : 17.5, tL = function(j){ return "L_{" + (j + 1) + "} : " + R[j] + " Ω"; }, tU = function(j){ return "*U*_{" + (j + 1) + "}" + (Math.abs(U[j] * 100 - Math.round(U[j] * 100)) < 1e-6 ? " = " : " ≈ ") + nz(U[j], 2) + " V"; };
      M.T(ctx, tL(0), mx, T + 38, {s:s1, a:"center"}); M.T(ctx, tL(1), Rr - 29, my - 12, {s:s1, a:"right"}); M.T(ctx, tL(2), mx, B - 59, {s:s1, a:"center"}); sans(vU, function(){ M.T(ctx, tU(0), mx, T + 61, {s:s1, c:"OR", a:"center"}); M.T(ctx, tU(1), Rr - 29, my + 12, {s:s1, c:"OR", a:"right"}); M.T(ctx, tU(2), mx, B - 36, {s:s1, c:"OR", a:"center"}); });
      /* points A, B, C, D */
      var mk = G.ms.map(point); mk.forEach(function(p, i){ M.pt(ctx, p[0], p[1], "EN", 4.5); M.T(ctx, NP[i], p[0] + (i === 0 || i === 3 ? 1 : 0), p[1] + (i < 2 ? 32 : -32), {s:17, st:"b", a:"center"}); });
      /* ampèremètre : posé sur un point, ou entre deux, décollé du fil */
      var a, lib = false; if (!on){ a = u || mk[+pos.value]; lib = !!u; if (u){ var tg = mk[+pos.value]; M.cercle(ctx, tg[0], tg[1], 12, "BL", 1.6); M.line(ctx, [u, tg], "BL", 1.4, [4, 4]); } } else { var k0 = Math.floor(am.k + 1e-6) % 4, f = am.k - Math.floor(am.k + 1e-6); if (f < 1e-4) a = mk[k0]; else { var e = mob ? 62 : 74, P0 = mk[k0], P3 = mk[(k0 + 1) % 4], dv = [[0, -e], [e, 0], [0, 46], [-e, 0]][k0], P1 = [k0 % 2 ? (k0 === 1 ? Rr : L) + dv[0] : P0[0], P0[1] + dv[1]], P2 = [k0 % 2 ? (k0 === 1 ? Rr : L) + dv[0] : P3[0], P3[1] + dv[1]], q = 1 - f; a = [0, 1].map(function(z){ return q * q * q * P0[z] + 3 * q * q * f * P1[z] + 3 * q * f * f * P2[z] + f * f * f * P3[z]; }); lib = !am.br; } } G.a = a;
      ampere(ctx, a[0], a[1]); if (!lib){ var lu = on && t < 3 ? "?" : mA(I), sy = a[1] < my ? -36 : 36; M.T(ctx, lu, a[0], a[1] + sy, {s:19, st:"b", c:"BL", a:"center"}); }
      /* tensions bout à bout */
      var x0 = 26, x1 = W - 26, yb = 536, ac = x0; M.cote(ctx, x0, yb - 20, x1, yb - 20, "tension de la pile : 6 V", "OR", 16); D.raw(ctx, function(){ ctx.strokeStyle = M.col(ctx, "OR"); ctx.lineWidth = 1.6; ctx.strokeRect(x0, yb, x1 - x0, 30); });
      if (on && vU < 0.5) M.T(ctx, "?", W / 2, yb + 15, {s:17, c:"OR", a:"center"}); else if (vU > 0.01) U.forEach(function(z, j){ var ww = (x1 - x0) * z / E0, b = ac; M.zone(ctx, function(g){ g.rect(b, yb, ww, 30); }, "OR", (0.12 + 0.13 * j) * vU); sans(vU, function(){ if (j) M.line(ctx, [[b, yb], [b, yb + 30]], "OR", 1.6); var o = ["*U*_{" + (j + 1) + "}" + tU(j).slice(7), "*U*_{" + (j + 1) + "}", ""], tx = o.filter(function(q){ return !q || M.w(ctx, q, 16) < ww - 8; })[0]; if (tx) M.T(ctx, tx, b + ww / 2, yb + 15, {s:16, a:"center"}); }); ac += ww; });
      M.leg(ctx, W, H - 27, [["*I* : intensité du courant", "BL"], ["*U* : tension", "OR"]], mob ? 15 : 16); V.end();
      var ca = on && t < 18.2; ro.set(0, lib ? "—" : on && t < 3 ? "?" : mA(I)); U.forEach(function(z, j){ ro.set(j + 1, ca ? "?" : nz(z, 2) + " V"); });
      nt(ca ? "L'ampèremètre fait le tour du circuit, dans le sens du courant : de la borne + vers la borne −." : "L'intensité est la même partout : " + mA(I) + ". Les tensions s'ajoutent : " + U.map(function(z){ return nz(z, 2); }).join(" + ") + sg + "6 V, la tension de la pile. Plus une lampe a une grande résistance, plus sa part de tension est grande.", ca ? "" : "ok"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } ph += dt * D.clamp(52 * Math.sqrt(E0 / (+RS[0].value + +RS[1].value + +RS[2].value) / 0.1), 20, 120); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c03-points> */

/* ---------- 4 · Pile citron ---------- */
var METAL=[["Cu","Cuivre",0,"#d98a4f"],["Fe","Fer (clou)",0.55,"#7d8794"],["Zn","Zinc (clou galvanisé)",0.95,"#bfc7d2"],["Mg","Magnésium (ruban)",1.6,"#e6e9ee"]];
/* <v8 p3-c03-pile-citron> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : des citrons, deux métaux et une DEL rouge ; les tensions s'empilent dans la carte jusqu'au seuil de la DEL */
var Q = D.Q, H = 620, CU = "#a85a00", ROU = "#c8372d", VE = "#0f7a5c", SEUIL = 1.8, TAU = 6.2832;
var MT = {Cu:["Cuivre", 0, "#cf7a3c"], Fe:["Fer (clou)", 0.55, "#77818d"], Zn:["Zinc (clou galvanisé)", 0.95, "#aebac8"], Mg:["Magnésium (ruban)", 1.6, "#dfe4ea"]};
function nb(v){ return D.nz(Math.round(v * 1000 + 1e-6) / 1000 + 1e-9, 2); }
function nom(m){ return MT[m][0].split(" ")[0].toLowerCase(); }
SFA.sim({
  id:"p3-c03-pile-citron", ch:"c03", tag:"Pour aller plus loin",
  titre:"Une pile avec un citron : tension, montage, DEL",
  resume:"Choisis les métaux, le nombre de fruits et le montage : la DEL s'allume-t-elle ?",
  but:"Glisse la maquette pour la tourner. Ajoute ou retire des fruits avec les boutons + et − de la carte, change les métaux et le montage. Une DEL rouge a besoin d'environ 1,8 V pour s'allumer. Les grains jaunes montrent le sens du courant.",
  aRetenir:"La tension d'un fruit dépend des deux métaux (le plus réactif est le pôle −), pas de la taille du fruit. En série, les tensions s'additionnent ; en dérivation, la tension reste celle d'un seul fruit (mais l'intensité disponible augmente).",
  piege:"Deux électrodes identiques ne donnent aucune tension. Mettre les fruits en dérivation n'augmente pas la tension : la DEL ne s'allume pas. Valeurs : ordres de grandeur d'expériences en classe (± 0,2 V), pas des mesures exactes.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), nf = 3, sf = 1, pl = 1, lum = 0, ph = 0, L0 = Object.keys(MT).map(function(m){ return [m, MT[m][0]]; });
    var e1 = k.select("Électrode 1 (reliée à la DEL, côté +)", L0, "Cu", function(){ stop(); }), e2 = k.select("Électrode 2", L0, "Zn", function(){ stop(); }), n = k.slider("Nombre de fruits", 1, 6, 1, 3, "", function(){ stop(); });
    var mt = k.seg("Montage", [["s", "En série"], ["p", "En dérivation"]], "s", function(){ stop(); }), fr = k.seg("Fruit", [["c", "Citron"], ["p", "Pomme de terre"]], "c", function(){ stop(); });
    var demo = D.demo(k, function(){ e1.set("Cu"); e2.set("Zn"); fr.set("c"); orb.remet(); nf = 1; sf = 1; lum = 0; drive(0); }), ro = k.readouts(["Tension disponible", "Intensité dans la DEL", "DEL rouge"]), nt = D.note(k);
    function stop(){ demo.stop(); pl = 1; }
    function drive(t){ pl = D.ease(D.u(t, 1.4, 2.4)); var N = t < 7.3 ? 1 : t < 11.3 ? 2 : t < 26.1 ? 3 : 1, m = t > 16.2 && t < 20.9 ? "p" : "s"; if (+n.value !== N) n.set(N); if (mt.value !== m) mt.set(m); }
    var TI = [[0, "Allumer une DEL avec des citrons ?", null],
      [3.2, [["Un citron : "], ["0,95 V", CU]], ["trop peu : la DEL a besoin d'environ 1,8 V", "il faut environ 1,8 V"]],
      [7.7, [["Deux en série : "], ["1,9 V", CU]], ["les tensions s'ajoutent : la DEL rougit à peine", "la DEL rougit à peine"]],
      [11.7, [["Trois en série : "], ["2,85 V", CU]], ["cette fois, la DEL s'allume"]],
      [16.7, [["En dérivation : "], ["0,95 V", CU]], ["trois citrons, mais la tension d'un seul", "la tension d'un seul citron"]],
      [21.4, [["En série, "], ["ça s'ajoute", VE]], ["0,95 + 0,95 + 0,95 = 2,85 V : la DEL s'allume", "3 × 0,95 V : la DEL s'allume"]]];
    function calc(){ var cit = fr.value === "c", N = +n.value, ser = mt.value === "s", d = MT[e2.value][1] - MT[e1.value][1], v = Math.abs(d) * (cit ? 1 : 0.9) * (pl > 0.95 ? 1 : 0), rc = cit ? 1000 : 2500, U = ser ? N * v : v, r = ser ? N * rc : rc / N, I = d > 0 ? Math.max(0, (U - SEUIL) / (r + 60)) : 0; return {cit:cit, N:N, ser:ser, d:d, v:v, U:U, I:I, lit:I > 2e-4 ? 2 : I > 2e-5 ? 1 : 0}; }
    /* ---- gestes : boutons − et + de la carte, maquette qui tourne ---- */
    c.pointer(function(type, q){ var p = V.pt(q), b = (G.bt || []).filter(function(z){ return Math.hypot(p.x - z[0], p.y - z[1]) < 20; })[0]; if (orb.geste(type, p, b || p.y > 424)) return; if (type === "move"){ c.cv.style.cursor = b ? "pointer" : p.y < 424 ? "grab" : "default"; return; } if (type === "down" && b){ stop(); n.set(D.clamp(+n.value + b[2], 1, 6)); k.redraw(); } });
    /* ---- objets ---- */
    var LA = 2.3, BF = -0.20;
    function place(i, N){ var sp = Math.min(0.78, LA / N); return (i - (N - 1) / 2) * sp + 0.06; }
    function ray(N){ return D.clamp(0.43 * Math.min(0.78, LA / N), 0.155, 0.30); }
    function bez(a, b, d, e, m){ var R = [], i; m = m || 18; for (i = 0; i <= m; i++){ var u = i / m, v = 1 - u; R.push([0, 1, 2].map(function(j){ return v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * d[j] + u * u * u * e[j]; })); } return R; }
    function fil(ctx, Y, P, col, al){ var e = Math.max(2.6, 0.036 * Y.S), L = P.map(function(p){ return Y.I(p[0], p[1], p[2]); }); ctx.save(); if (al != null) ctx.globalAlpha *= al; D.line(ctx, L, D.shade(col, -0.3), e); D.line(ctx, L.map(function(p){ return [p[0] - e * 0.12, p[1] - e * 0.16]; }), D.shade(col, 0.28), e * 0.4); ctx.restore(); }
    function flot(ctx, Y, P, al){ var L = P.map(function(p){ return Y.I(p[0], p[1], p[2]); }), d = ph % 20, i; for (i = 1; i < L.length; i++){ var l = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); while (d <= l && l > 0){ var x = D.lerp(L[i - 1][0], L[i][0], d / l), y = D.lerp(L[i - 1][1], L[i][1], d / l); ctx.save(); ctx.globalAlpha *= al; D.disc(ctx, x, y, 3.7, "#8a5a00"); D.disc(ctx, x, y, 2.9, "#ffd23e"); ctx.restore(); d += 20; } d -= l; } }
    function fruit(ctx, Y, a, r, cit, al, h, i){ var p = Y.I(a, BF, r * 0.86 + h), q = Y.I(a, BF + 1, r * 0.86 + h), an = Math.atan2(q[1] - p[1], q[0] - p[0]), R = r * Y.S * 1.14, Lg = R * (cit ? 1.20 : 1.30), nu = Y.n; if (h < 0.4) Y.ombre(ctx, a + 0.02, BF + 0.04, r * 1.12, 0.26 * (1 - h)); ctx.save(); ctx.globalAlpha *= al; ctx.translate(p[0], p[1]); ctx.rotate(an);
      function forme(){ ctx.beginPath(); if (cit){ for (var j = 0; j <= 72; j++){ var g = j / 72 * TAU, b1 = Math.cos(g), b2 = Math.sin(g), bo = Math.exp(-Math.pow(b2 / 0.17, 2)), x = b1 * (Lg + R * 0.17 * bo), y = b2 * R; ctx[j ? "lineTo" : "moveTo"](x, y); } } else { ctx.moveTo(-Lg, R * 0.05); ctx.bezierCurveTo(-Lg * 1.02, -R * 0.75, -Lg * 0.45, -R * 1.06, Lg * 0.05, -R * 0.96); ctx.bezierCurveTo(Lg * 0.6, -R * 0.94, Lg * 1.08, -R * 0.55, Lg * 1.02, R * 0.1); ctx.bezierCurveTo(Lg * 0.96, R * 0.8, Lg * 0.4, R * 1.02, -Lg * 0.1, R * 0.96); ctx.bezierCurveTo(-Lg * 0.65, R * 0.96, -Lg, R * 0.65, -Lg, R * 0.05); } ctx.closePath(); }
      var C = cit ? (nu ? ["#fff0a0", "#e9c42a", "#8f6f0a"] : ["#fff8c0", "#f9d530", "#c99a08"]) : (nu ? ["#e0c090", "#a87c4a", "#5b3f22"] : ["#f0d6a8", "#c99a62", "#8a6238"]), u = [-R * 0.45, -R * 0.45], ca = Math.cos(-an), sa = Math.sin(-an), gx = u[0] * ca - u[1] * sa, gy = u[0] * sa + u[1] * ca; forme(); ctx.fillStyle = D.rad(ctx, gx, gy, R * 0.08, R * 1.75, [[0, C[0]], [0.42, C[1]], [1, C[2]]]); ctx.fill(); ctx.clip(); for (var j = 0; j < 26; j++){ var h1 = Math.sin(j * 12.9898 + i * 4.1) * 43758.5453, h2 = Math.sin(j * 78.233 + i * 9.7) * 12543.123, z = (h1 - Math.floor(h1)) * 2 - 1, w = (h2 - Math.floor(h2)) * 2 - 1; D.disc(ctx, z * Lg * 0.92, w * R * 0.85, cit ? R * 0.022 : R * 0.04 * (1 + (j % 3)), cit ? "rgba(150,110,0,.28)" : "rgba(90,58,28,.30)"); } ctx.restore();
      ctx.save(); ctx.globalAlpha *= al * 0.55; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.ellipse(p[0] - R * 0.42, p[1] - R * 0.5, R * 0.24, R * 0.12, -0.6, 0, TAU); ctx.fill(); ctx.restore(); }
    /* électrode : plaque (cuivre, magnésium) ou clou (fer, zinc), enfoncée dans le fruit ; rend le point d'attache du fil */
    function electrode(ctx, Y, a, r, m, al, h){ var col = Y.n ? D.mix(MT[m][2], "#1b2c47", 0.18) : MT[m][2], z = r * 1.52 + h + (1 - pl) * 0.24, l = 0.34, cl = m === "Fe" || m === "Zn", w = Math.min(0.13, r * 0.52); ctx.save(); ctx.globalAlpha *= al; var b0 = Y.I(a, BF, z); D.disc(ctx, b0[0], b0[1], 0, "#000"); if (pl > 0.6) { ctx.fillStyle = "rgba(90,60,0,.38)"; ctx.beginPath(); ctx.ellipse(b0[0], b0[1] + 1, w * 0.55 * Y.rx, w * 0.42 * Y.ry, 0, 0, TAU); ctx.fill(); }
      if (cl){ Y.cyl(ctx, a, BF, z, 0.020, l, col); Y.cyl(ctx, a, BF, z + l, 0.052, 0.022, col); } else Y.boite(ctx, a - 0.014, BF - w / 2, z, 0.028, w, l, [D.shade(col, 0.35), D.shade(col, 0.06), D.shade(col, 0.16)]); ctx.restore(); return [a, BF, z + l - 0.05]; }
    function pince(ctx, Y, p, col){ var q = Y.I(p[0], p[1], p[2]), s = Y.S; D.raw(ctx, function(){ D.rr(ctx, q[0] - s * 0.036, q[1] - s * 0.036, s * 0.072, s * 0.11, s * 0.025); ctx.fillStyle = D.lin(ctx, q[0] - s * 0.04, 0, q[0] + s * 0.04, 0, [[0, D.shade(col, 0.35)], [1, D.shade(col, -0.2)]]); ctx.fill(); }); }
    function pole(ctx, p, plus){ D.disc(ctx, p[0], p[1], 10.5, "#ffffff"); D.disc(ctx, p[0], p[1], 9, plus ? ROU : "#1a5fa8"); D.line(ctx, [[p[0] - 4.2, p[1]], [p[0] + 4.2, p[1]]], "#ffffff", 2.4); if (plus) D.line(ctx, [[p[0], p[1] - 4.2], [p[0], p[1] + 4.2]], "#ffffff", 2.4); }
    var DA = 0.02, DB = 0.44;
    function led(ctx, Y, b){ var nu = Y.n, s = Y.S, r = 0.125, z0 = 0.24, zh = 0.52; Y.ombre(ctx, DA, DB, 0.24, 0.24); Y.boite(ctx, DA - 0.24, DB - 0.15, 0, 0.48, 0.30, 0.07, nu ? "#35507a" : "#7d93b0"); [-0.06, 0.06].forEach(function(d){ Y.tige(ctx, [DA + d, DB, 0.07], [DA + d, DB, z0], 0.022, nu ? "#b9c6d6" : "#c3ccd8"); });
      var c0 = b > 0.02 ? D.mix(nu ? "#7a2a26" : "#d98b86", "#ff2a1c", D.clamp(b * 1.2, 0, 1)) : nu ? "#7a3a38" : "#dd9a95"; function rgb(f){ return D.shade(c0, f); } Y.cyl(ctx, DA, DB, z0, r * 1.18, 0.045, c0); var p = Y.I(DA, DB, z0 + 0.045), q = Y.I(DA, DB, zh), rx = r * Y.rx, ry = r * Y.ry; ctx.fillStyle = D.lin(ctx, p[0] - rx, 0, p[0] + rx, 0, [[0, rgb(0.1)], [0.3, rgb(0.5)], [0.62, rgb(0.02)], [1, rgb(-0.3)]]); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.lineTo(q[0] - rx, q[1]); ctx.bezierCurveTo(q[0] - rx, q[1] - rx * 1.3, q[0] + rx, q[1] - rx * 1.3, q[0] + rx, q[1]); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.globalAlpha *= 0.75; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = Math.max(2, s * 0.024); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(p[0] - rx * 0.55, p[1] - s * 0.03); ctx.lineTo(q[0] - rx * 0.55, q[1] - rx * 0.1); ctx.stroke(); ctx.restore(); var g = [q[0], q[1] + s * 0.06];
      if (b > 0.02){ D.disc(ctx, g[0], g[1], s * (0.28 + 0.42 * b), D.rad(ctx, g[0], g[1], s * 0.03, s * (0.28 + 0.42 * b), [[0, "rgba(255,235,225," + Math.min(1, 1.1 * b) + ")"], [0.22, "rgba(255,90,60," + 0.75 * b + ")"], [1, "rgba(255,40,20,0)"]])); if (b > 0.5) for (var i = 0; i < 9; i++){ var an = Math.PI * (1.02 + 0.96 * i / 8), r0 = s * 0.34, r1 = s * (0.44 + 0.03 * Math.sin(T0 * 5 + i * 2)); D.line(ctx, [[g[0] + r0 * Math.cos(an), g[1] + r0 * Math.sin(an)], [g[0] + r1 * Math.cos(an), g[1] + r1 * Math.sin(an)]], "rgba(235,55,35,.85)", 2.6); } } return g; }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), e = calc(), f1 = e.cit ? "citron" : "pomme de terre", fp = e.N > 1 ? (e.cit ? "citrons" : mob ? "patates" : "pommes de terre") : f1; if (e.N === 1 && !e.cit && mob) fp = "patate"; if (e.N === 1 && e.cit) fp = "citron"; var stab = Math.abs(nf - e.N) < 0.03 && Math.abs(sf - (e.ser ? 1 : 0)) < 0.05;
      ctx.save(); ctx.translate(-V.ox, 0); Q.fond(ctx, c.W / V.sc, c.H / V.sc); ctx.restore(); var U = nb(e.U) + " V", ch = e.cit ? "chacun" : "chacune";
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (!e.d) Q.head(ctx, W, [["0 V : "], ["DEL éteinte", ROU]], ["deux électrodes identiques ne donnent aucune tension", "deux métaux identiques : rien"]); else if (e.d < 0) Q.head(ctx, W, [["DEL à l'envers : "], ["éteinte", ROU]], ["la borne + est du côté du " + nom(e2.value) + " : la DEL bloque le courant", "la borne + est du côté du " + nom(e2.value)]);
      else Q.head(ctx, W, [[U + " : ", CU], e.lit === 2 ? ["la DEL s'allume"] : e.lit ? ["elle rougit à peine"] : ["DEL éteinte", ROU]], e.lit ? [e.N + " " + fp + " en " + (e.ser ? "série" : "dérivation") + ", environ " + nb(e.v) + " V " + ch, "environ " + nb(e.v) + " V par fruit"] : ["il lui faut environ 1,8 V" + (e.N > 1 && !e.ser ? " : en dérivation, rien ne s'ajoute" : " : ajoute des fruits en série"), "il lui faut environ 1,8 V"]);
      var SS = Math.min(W / 3.52, 138), A0 = -1.28, A1 = 1.28, B0 = -0.66, B1 = 0.72, Y = Q.cadre(SS, W * 0.5 + SS * 0.02, mob ? 262 : 276, dk, orb, [[A0, B0, 0.9], [A1, B0, 0.9], [A1, B1, 0], [A0, B1, 0], [A0, B1, 0.3], [A1, B1, 0.3]], W, 84, 412), I3 = Y.I, RG = "#d2382c", NO = dk ? "#8ea3c0" : "#26344a", LI = dk ? "#7db2ff" : "#2f72c4", r = ray(nf);
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ Y.socle(x, A0, A1, B0, B1, {sol:"parquet", ep:0.14}); });
        var F = [], m, i, M0 = Math.ceil(nf - 1e-6); for (i = 0; i < M0; i++){ var al = D.clamp(nf - i, 0, 1); F.push({a:place(i, nf), al:al, h:(1 - al) * 0.5}); }
        var as = D.clamp(sf * 2 - 1, 0, 1), ap = D.clamp(1 - sf * 2, 0, 1), z = r * 1.52 + (1 - pl) * 0.24 + 0.29, off = r * 0.42, der = F[F.length - 1], der2 = F[Math.max(0, Math.min(F.length - 1, Math.round(nf) - 1))]; function pg(j){ return [F[j].a - off, BF, z + F[j].h]; } function pd(j){ return [F[j].a + off, BF, z + F[j].h]; }
        /* fils posés sur la table, vers la DEL */
        var g0 = pg(0), d0 = [der2.a + off, BF, z + der2.h], FP = bez(g0, [g0[0] - 0.10, BF, z + 0.22], [-1.20, BF - 0.06, 0.14], [-1.14, BF + 0.16, 0.03]).concat(bez([-1.14, BF + 0.16, 0.03], [-1.08, DB - 0.02, 0.03], [-1.0, DB, 0.03], [DA - 0.22, DB, 0.05])), FM = bez(d0, [d0[0] + 0.10, BF, z + 0.22], [1.20, BF - 0.06, 0.14], [1.15, BF + 0.16, 0.03]).concat(bez([1.15, BF + 0.16, 0.03], [1.10, DB - 0.02, 0.03], [1.0, DB, 0.03], [DA + 0.22, DB, 0.05]));
        var inv = function(L){ return L.slice().reverse(); }, cou = e.lit && stab && pl > 0.95, fa = e.lit === 1 ? 0.55 : 1;
        [FP.slice(18), FM.slice(18)].forEach(function(L){ D.line(ctx, L.map(function(p){ var q = I3(p[0] + 0.02, p[1] + 0.03, 0); return q; }), "rgba(40,25,10,.20)", 0.04 * SS); });
        fil(ctx, Y, FP.slice(18), RG); fil(ctx, Y, FM.slice(18), NO); if (cou){ flot(ctx, Y, FP.slice(18), fa); flot(ctx, Y, inv(FM.slice(18)), fa); }
        var O = F.map(function(f, i){ return [f.a, BF, function(){ fruit(ctx, Y, f.a, r, e.cit, f.al, f.h, i); electrode(ctx, Y, f.a - off, r, e1.value, f.al, f.h); electrode(ctx, Y, f.a + off, r, e2.value, f.al, f.h); }]; });
        for (i = 0; i < F.length - 1; i++) (function(i){ var al = F[i + 1].al; O.push([(F[i].a + F[i + 1].a) / 2, BF + 0.02, function(){ if (as > 0){ var P = bez(pd(i), [pd(i)[0] + 0.04, BF, z + 0.30], [pg(i + 1)[0] - 0.04, BF, z + 0.30 + F[i + 1].h], pg(i + 1)); fil(ctx, Y, P, LI, as * al); if (cou) flot(ctx, Y, inv(P), fa); pince(ctx, Y, pd(i), LI); pince(ctx, Y, pg(i + 1), LI); }
            if (ap > 0){ var P1 = bez(pg(i), [pg(i)[0] + 0.08, BF - 0.05, z + 0.34], [pg(i + 1)[0] - 0.08, BF - 0.05, z + 0.34], pg(i + 1)), P2 = bez(pd(i), [pd(i)[0] + 0.08, BF + 0.05, z + 0.14], [pd(i + 1)[0] - 0.08, BF + 0.05, z + 0.14], pd(i + 1)); fil(ctx, Y, P1, RG, ap * al); fil(ctx, Y, P2, NO, ap * al); if (cou){ flot(ctx, Y, inv(P1), fa); flot(ctx, Y, P2, fa); } } }]); })(i);
        O.push([F[0].a - off - 0.2, BF, function(){ fil(ctx, Y, FP.slice(0, 20), RG); if (cou) flot(ctx, Y, FP.slice(0, 20), fa); pince(ctx, Y, g0, RG); }]); O.push([d0[0] + 0.2, BF, function(){ fil(ctx, Y, FM.slice(0, 20), NO); if (cou) flot(ctx, Y, inv(FM.slice(0, 20)), fa); pince(ctx, Y, d0, NO); }]); O.push([DA, DB, function(){ G.led = led(ctx, Y, lum); }]); Y.trie(ctx, O);
        G.p = [I3(g0[0], g0[1], g0[2] + 0.02), I3(d0[0], d0[1], d0[2] + 0.02)]; if (e.d && pl > 0.95 && stab){ pole(ctx, [G.p[0][0] - 15, G.p[0][1] - 13], e.d > 0); pole(ctx, [G.p[1][0] + 15, G.p[1][1] - 13], e.d < 0); } });
      /* étiquettes */
      var fs = mob ? 13.5 : 15; if (!on || t >= 3.2){ var et = e.lit === 2 ? "DEL allumée" : e.lit ? "à peine" : "DEL éteinte"; if (stab) Q.tag(ctx, G.led[0] - (mob ? 74 : 100), G.led[1] + (mob ? 16 : 22), [[et, e.lit ? ROU : null, fs]], G.led[0] - SS * 0.15, G.led[1] + 6, W); } else Q.tag(ctx, G.led[0] - (mob ? 62 : 84), G.led[1] + (mob ? 16 : 22), [["DEL", null, fs]], G.led[0] - SS * 0.15, G.led[1] + 6, W);
      if (!SFA.studio) orb.conseil(ctx, 96, 410, T0);
      /* carte : les tensions bout à bout, et le seuil de la DEL */
      var x0 = 14, y0 = 430, w0 = W - 28, hc = H - y0 - 14; Q.carte(ctx, x0, y0, w0, hc); var s1 = mob ? 14.5 : 16.5, yt = y0 + 27, tx = e.N > 1 ? (e.ser ? ["en série : " + e.N + " × " + nb(e.v) + " V = ", "série : " + e.N + " × " + nb(e.v) + " V = "] : ["en dérivation : ", "dérivation : "]) : ["un seul fruit : "], ap2 = e.N > 1 && e.ser && Math.abs(e.v * 100 - Math.round(e.v * 100)) > 1e-6; tx = tx.map(function(z){ return ap2 ? z.replace(" = ", " ≈ ") : z; }); var avant = on && t < 3.2 || !stab && on;
      if (avant) D.T(ctx, on && t < 3.2 ? "quelle tension ?" : "on change le montage…", x0 + 16, yt, {s:s1, w:800, c:D.MUT, a:"left"}); else D.seg(ctx, [[D.pick(ctx, tx, s1, 800, w0 - (mob ? 176 : 190))], [U, CU]], x0 + 16, yt, s1, "left");
      G.bt = [[x0 + w0 - 62, yt, -1], [x0 + w0 - 26, yt, 1]]; D.raw(ctx, function(){ G.bt.forEach(function(b){ var off = b[2] < 0 ? e.N <= 1 : e.N >= 6, cb = off ? (dk ? "#3a4a63" : "#cfd8e3") : "#1a5fa8"; D.disc(ctx, b[0], b[1], 14, cb); D.line(ctx, [[b[0] - 6, b[1]], [b[0] + 6, b[1]]], "#ffffff", 2.6); if (b[2] > 0) D.line(ctx, [[b[0], b[1] - 6], [b[0], b[1] + 6]], "#ffffff", 2.6); }); }); if (!on && e.N < 6) D.appel(ctx, G.bt[1][0], yt, 14, "#1a5fa8", T0);
      var ux = Math.max(e.U, nf * e.v * sf), mx = ux <= 3.3 ? 3.5 : ux <= 6 ? 6.5 : 10, L = x0 + 20, R = x0 + w0 - 22, X = function(u){ return L + u / mx * (R - L); }, yb = y0 + 76, hb = 44, N2 = Math.ceil(nf - 1e-6), i, st = mx <= 3.5 ? 0.5 : mx <= 6.5 ? 1 : 2, xs = X(SEUIL);
      D.raw(ctx, function(){ D.rr(ctx, L, yb, R - L, hb, 6); ctx.fillStyle = dk ? "#0e1a2d" : "#eef3f8"; ctx.fill(); if (e.v > 0 && !(on && t < 3.2)) for (i = 0; i < N2; i++){ var u = D.clamp(nf - i, 0, 1), bx = X(i * e.v * sf), bw = (X(e.v) - L) * u, hh = D.lerp(hb / Math.max(1, nf), hb, sf), by = yb + D.lerp(i * hb / Math.max(1, nf), 0, sf); if (bw < 1) continue; D.rr(ctx, bx + 1, by + 1, Math.max(1, bw - 2), Math.max(2, hh - 2), 4); ctx.fillStyle = D.lin(ctx, 0, by, 0, by + hh, [[0, "#ffb454"], [1, "#e88a1c"]]); ctx.fill(); if (bw > 62 && hh > 30 && u > 0.98 && (sf > 0.98 || N2 === 1)) D.T(ctx, nb(e.v) + " V", bx + bw / 2, by + hh / 2 + 0.5, {s:15, w:800, c:"#4a2600"}); } });
      for (i = 0; i <= mx / st + 1e-6; i++){ D.line(ctx, [[X(i * st), yb + hb + 2], [X(i * st), yb + hb + 7]], D.MUT, 1.3); if (i * st % 1 === 0 || mx < 3.6 && !mob) D.T(ctx, D.nz(i * st, 1), X(i * st), yb + hb + 17, {s:12.5, w:700, c:D.MUT}); } D.T(ctx, "tension (V)", R, yb + hb + 35, {s:13, w:700, c:D.MUT, a:"right"});
      D.line(ctx, [[xs, yb - 9], [xs, yb + hb + 9]], VE, 3, [6, 4]); D.T(ctx, "seuil de la DEL : 1,8 V", D.clamp(xs, L + 84, R - 84), yb - 19, {s:14, w:800, c:VE}); V.end();
      var q = on && (t < 3.2 || !stab); ro.set(0, q ? "?" : U); ro.set(1, q ? "?" : D.fx(e.I * 1000, 2) + " mA"); ro.set(2, q ? "?" : e.lit === 2 ? "allumée" : e.lit ? "à peine lumineuse" : "éteinte");
      var c1 = nom(e1.value), c2 = nom(e2.value), w = e.cit ? "1 kΩ" : "2,5 kΩ"; nt(!pl || q ? "On plante une plaque de cuivre et un clou en zinc dans chaque fruit : c'est une pile." : !e.d ? "Électrodes identiques : <b>aucune tension</b>. Il faut deux métaux différents." : e.d < 0 ? "Branchement inversé : la borne + est l'électrode en <b>" + c2 + "</b> (le métal le moins réactif). La DEL est montée à l'envers et ne laisse pas passer le courant." : e.lit ? "Tension suffisante (" + U + "). L'intensité reste très faible, car chaque fruit a une grande résistance interne (environ " + w + ")." : "La tension (" + U + ") est trop petite : il faut environ 1,8 V. " + (e.ser ? "Ajoute des fruits en série ou change de métaux." : "En dérivation, elle reste celle d'un seul fruit : passe en série."), q ? "" : e.lit ? "ok" : "warn"); }
    function vers(x, y, d){ return x < y ? Math.min(y, x + d) : Math.max(y, x - d); }
    function bouge(dt){ nf = vers(nf, +n.value, dt * 2.2); sf = vers(sf, mt.value === "s" ? 1 : 0, dt * 2); var e = calc(), ok = Math.abs(nf - e.N) < 0.03 && Math.abs(sf - (e.ser ? 1 : 0)) < 0.05; lum += ((!ok ? 0 : e.lit === 2 ? D.clamp(0.72 + 0.28 * Math.sqrt(e.I / 2e-3), 0, 1) : e.lit ? 0.3 : 0) - lum) * Math.min(1, dt * 8); ph += dt * (e.lit === 2 ? 34 : 13); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } bouge(Math.min(dt, 0.1)); render(); }).play(); nf = 1; drive(0);
  }
});
})();
/* </v8 p3-c03-pile-citron> */

})();
