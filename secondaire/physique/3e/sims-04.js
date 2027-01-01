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
/* Chapitre 4 · Résistance et loi d'Ohm */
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
/* ===== EL : composants de circuit du style « labo épuré » (lot D, 13/12/2026), dessinés avec P3A =====
   Copié à l'identique dans sims-04, sims-05 et sims-06 (chaque fichier est autonome). */
var EL = (function(){
  function P(){ return window.P3A; }
  /* globe d'ampoule à filament : centre (x, y), rayon r, éclat g (0..1) ; broken : filament grillé (coupé, verre terni) */
  function bulb(ctx,x,y,r,g,broken){ var X=P(), hot=broken?0:X.cl(g,0,1);
    if (hot>0.04){ var hr=r*(1.3+0.9*hot), hg=ctx.createRadialGradient(x,y,r*0.4,x,y,hr); hg.addColorStop(0,"rgba(255,206,110,"+(0.42*hot+0.06)+")"); hg.addColorStop(1,"rgba(255,206,110,0)"); ctx.fillStyle=hg; ctx.beginPath(); ctx.arc(x,y,hr,0,6.283); ctx.fill(); }
    var nb=r*0.52, by0=y+r*0.82, bh=r*0.5;
    for (var i=0;i<4;i++){ ctx.fillStyle=X.lg(ctx,x-nb/2,0,x+nb/2,0,[[0,"#8d939b"],[0.45,"#eef1f4"],[1,"#7a8089"]]); X.rr(ctx,x-nb/2-(i%2?0:1.2),by0+i*bh/4,nb+(i%2?0:2.4),bh/4+0.5,2); ctx.fill(); }
    ctx.save(); ctx.beginPath(); ctx.arc(x,y,r,Math.PI*0.7,Math.PI*2.3); ctx.lineTo(x+nb/2,by0+1); ctx.lineTo(x-nb/2,by0+1); ctx.closePath();
    var gg=ctx.createRadialGradient(x-r*0.35,y-r*0.4,r*0.05,x,y,r*1.1); gg.addColorStop(0,"rgba(255,255,255,.95)");
    gg.addColorStop(0.65,broken?"rgba(200,204,210,.6)":hot>0.05?"rgba(255,238,196,"+(0.3+0.6*hot)+")":"rgba(226,234,243,.55)"); gg.addColorStop(1,broken?"rgba(150,156,166,.7)":hot>0.05?"rgba(255,206,130,"+(0.3+0.5*hot)+")":"rgba(180,196,212,.6)");
    var night=X.dk(ctx)&&hot>0.05;
    if (night) X.raw(ctx,function(){ var gn=ctx.createRadialGradient(x-r*0.3,y-r*0.3,r*0.05,x,y,r*1.1); gn.addColorStop(0,"rgba(255,255,245,"+(0.45+0.55*hot)+")"); gn.addColorStop(0.6,"rgba(255,240,180,"+(0.25+0.7*hot)+")"); gn.addColorStop(1,"rgba(255,205,110,"+(0.2+0.65*hot)+")"); ctx.fillStyle=gn; ctx.fill(); ctx.strokeStyle="rgba(255,230,170,.7)"; ctx.lineWidth=1.2; ctx.stroke(); });
    else { ctx.fillStyle=gg; ctx.fill(); ctx.strokeStyle="rgba(90,105,125,.6)"; ctx.lineWidth=1.2; ctx.stroke(); }
    ctx.restore();
    var fy=y-r*0.05, fw=r*0.6; ctx.strokeStyle="#6c737d"; ctx.lineWidth=1.1; ctx.beginPath(); ctx.moveTo(x-fw/2,fy); ctx.lineTo(x-nb*0.25,by0); ctx.moveTo(x+fw/2,fy); ctx.lineTo(x+nb*0.25,by0); ctx.stroke();
    var fc = hot<0.05?"#4a4f57": hot<0.35?"rgb("+Math.round(120+300*hot)+","+Math.round(50+60*hot)+",30)" : "rgb(255,"+Math.round(150+105*Math.min(1,(hot-0.35)/0.65))+","+Math.round(60+170*Math.max(0,(hot-0.5)/0.5))+")";
    function fil(){ ctx.strokeStyle=night?"rgb(255,"+Math.round(225+30*hot)+","+Math.round(150+100*hot)+")":fc; ctx.lineWidth=night?1.6+0.8*hot:1.6; ctx.beginPath(); var pen=false;
      for (var j=0;j<=40;j++){ var u=j/40, xx=x-fw/2+fw*u, yy=fy+Math.sin(u*Math.PI*12)*r*0.06; if (broken && u>0.44 && u<0.6){ pen=false; continue; } if (broken && u>=0.6) yy+=r*0.12*(u-0.6)/0.4; pen?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy); pen=true; } ctx.stroke(); }
    if (night) X.raw(ctx,fil); else fil();
    ctx.strokeStyle="rgba(255,255,255,.7)"; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(x,y,r*0.76,3.6,4.3); ctx.stroke(); }
  /* hauteur totale de la lampe au-dessus du fil (pour la mise en page) */
  function lampH(r){ return Math.max(10,r*0.52)/2+3+r*2.32; }
  /* lampe sur sa douille : (x, y) = milieu de la douille, posée sur le fil ; o.lift (0..1) : ampoule dévissée ; o.broken : grillée */
  function lamp(ctx,x,y,r,g,o){ o=o||{}; var X=P(), lift=X.cl(o.lift||0,0,1), sw=r*1.8, shh=Math.max(10,r*0.52);
    ctx.save(); ctx.shadowColor="rgba(15,27,45,.18)"; ctx.shadowBlur=4; ctx.shadowOffsetY=1.5;
    ctx.fillStyle=X.lg(ctx,0,y-shh/2,0,y+shh/2,[[0,"#5d6672"],[1,"#2f353e"]]); X.rr(ctx,x-sw/2,y-shh/2,sw,shh,4); ctx.fill(); ctx.restore();
    [-1,1].forEach(function(s){ ctx.fillStyle="#c9ced6"; ctx.beginPath(); ctx.arc(x+s*(sw/2-4.5),y,2.4,0,6.283); ctx.fill(); });
    var nb=r*0.56, top=y-shh/2;
    ctx.fillStyle=X.lg(ctx,x-nb/2-3,0,x+nb/2+3,0,[[0,"#6b737e"],[0.5,"#a3abb5"],[1,"#5a626c"]]); X.rr(ctx,x-nb/2-3,top-4,nb+6,5,1.5); ctx.fill();
    /* dévissage : l'ampoule monte en tournant, puis se couche à droite de sa douille */
    var u1=X.cl(lift/0.35,0,1), u2=X.ease((lift-0.35)/0.65), bx=x+u2*(r*0.9+5), by=top-3-u1*r*0.55*(1-u2)-u2*r*0.45, ang=u2*1.35+Math.sin(u1*Math.PI*3)*0.04*(1-u2);
    if (lift>0.02 && u2<0.6){ ctx.strokeStyle="rgba(40,50,64,.35)"; ctx.lineWidth=1; for (var i=0;i<3;i++){ ctx.beginPath(); ctx.moveTo(x-nb/2,top-4-i*2.2); ctx.lineTo(x+nb/2,top-5-i*2.2); ctx.stroke(); } }
    ctx.save(); ctx.translate(bx,by); ctx.rotate(ang); ctx.translate(-bx,-by); bulb(ctx,bx,by-r*1.32,r,g,o.broken); ctx.restore(); }
  /* résistance (corps beige, bagues de couleur) centrée en (x, y), le long de l'axe ang (0 : horizontale) */
  function resistor(ctx,x,y,len,th,ang,bands){ var X=P(); ctx.save(); ctx.translate(x,y); ctx.rotate(ang||0);
    ctx.save(); ctx.shadowColor="rgba(15,27,45,.15)"; ctx.shadowBlur=4; ctx.shadowOffsetY=1; ctx.fillStyle=X.lg(ctx,0,-th/2,0,th/2,[[0,"#f1e2bf"],[0.5,"#e0c891"],[1,"#bc9b60"]]); X.rr(ctx,-len/2,-th/2,len,th,th*0.45); ctx.fill(); ctx.restore();
    (bands||[["#7b4a20",0.24],["#d1342b",0.38],["#161616",0.52],["#cda434",0.8]]).forEach(function(b){ ctx.fillStyle=b[0]; ctx.fillRect(-len/2+len*b[1]-th*0.13,-th/2+1,th*0.26,th-2); }); ctx.restore(); }
  /* boîtier d'instrument clair (générateur) : coin (x0, y0), w × h */
  function box(ctx,x0,y0,w,h){ var X=P(); X.shadow(ctx,x0+w/2,y0+h+3,w*0.5,4,0.18);
    ctx.fillStyle=X.lg(ctx,0,y0,0,y0+h,[[0,"#f4f6f9"],[1,"#d4dbe3"]]); X.rr(ctx,x0,y0,w,h,9); ctx.fill(); ctx.strokeStyle="#b9c1cc"; ctx.lineWidth=1; ctx.stroke(); }
  /* borne : + rouge, − noire */
  function term(ctx,x,y,plus,o){ o=o||{}; var X=P(), col=plus?"#c0321d":"#20252d"; ctx.fillStyle="#2a3038"; ctx.beginPath(); ctx.arc(x,y,6,0,6.283); ctx.fill(); ctx.fillStyle=col; ctx.beginPath(); ctx.arc(x,y,3.8,0,6.283); ctx.fill();
    if (o.lab!==false) X.T(ctx,plus?"+":"−",x+(o.dx==null?10:o.dx),y+(o.dy==null?-11:o.dy),{s:14,w:800,c:col}); }
  /* générateur de tension continue : boîtier, afficheur, bornes + (yP) et − (yM) sur le bord droit ; o.knob : réglage 0..1 */
  function gen(ctx,x0,y0,w,h,txt,yP,yM,o){ o=o||{}; var X=P(), C=X.C; box(ctx,x0,y0,w,h);
    X.lcd(ctx,txt,x0+w/2,y0+22,w-14,30,{s:o.s||15}); if (o.cap!==false) X.T(ctx,o.cap||"générateur",x0+w/2,y0-11,{s:13,w:800,c:C.ink2});
    var kn=null; if (o.knob!=null && h>86){ var kx=x0+w*0.42, ky=(y0+40+y0+h)/2, kr=Math.min(w*0.18,15,(h-48)*0.3);
      ctx.fillStyle="#cfd5dd"; ctx.beginPath(); ctx.arc(kx,ky,kr*1.2,0,6.283); ctx.fill();
      var gk=ctx.createRadialGradient(kx-kr*0.3,ky-kr*0.3,1,kx,ky,kr); gk.addColorStop(0,"#6b7584"); gk.addColorStop(1,"#2e3540"); ctx.fillStyle=gk; ctx.beginPath(); ctx.arc(kx,ky,kr,0,6.283); ctx.fill();
      var an=-2.4+4.8*X.cl(o.knob,0,1); ctx.strokeStyle="#fff"; ctx.lineWidth=2.4; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(kx+Math.sin(an)*kr*0.3,ky-Math.cos(an)*kr*0.3); ctx.lineTo(kx+Math.sin(an)*kr*0.85,ky-Math.cos(an)*kr*0.85); ctx.stroke(); kn=[kx,ky,kr]; }
    term(ctx,x0+w-11,yP,true); term(ctx,x0+w-11,yM,false,{dy:12}); return {p:[x0+w-11,yP], m:[x0+w-11,yM], knob:kn}; }
  /* générateur compact (afficheur, bornes) centré entre les fils yT (haut) et yB (bas) ; renvoie les chemins des fils vers (xc, yT) et (xc, yB) */
  function genC(ctx,x0,w,yT,yB,txt,o){ o=o||{}; var X=P(), C=X.C, h=o.h||92, y0=(o.cy!=null?o.cy:(yT+yB)/2)-h/2, xc=x0+w+(o.gap||8);
    var g=gen(ctx,x0,y0,w,h,txt,y0+50,y0+h-14,{s:o.s,cap:o.cap===undefined?false:o.cap});
    var up=[g.p,[xc,g.p[1]],[xc,yT]], dn=[[xc,yB],[xc,g.m[1]],g.m];
    X.wire(ctx,up,C.line,2.4); X.wire(ctx,dn,C.line,2.4); return {xc:xc, up:up, dn:dn, p:g.p, m:g.m}; }
  /* appareil de mesure branché sur un fil (ampèremètre, voltmètre) : centre (x, y) ; o.sym « A » ou « V », o.cap légende */
  function meter(ctx,x,y,w,h,txt,o){ o=o||{}; var X=P(), C=X.C; X.shadow(ctx,x,y+h/2+3,w*0.5,4,0.18);
    ctx.fillStyle=X.lg(ctx,0,y-h/2,0,y+h/2,[[0,"#f4f6f9"],[1,"#d8dee6"]]); X.rr(ctx,x-w/2,y-h/2,w,h,7); ctx.fill(); ctx.strokeStyle=o.bd||"#b9c1cc"; ctx.lineWidth=o.bd?1.6:1; ctx.stroke();
    var pad=o.sym?h*0.72:7; ctx.fillStyle="#2a313b"; X.rr(ctx,x-w/2+pad,y-h/2+6,w-pad-7,h-12,4); ctx.fill(); ctx.fillStyle=o.scr||"#e9f3ea"; X.rr(ctx,x-w/2+pad+3,y-h/2+9,w-pad-13,h-18,3); ctx.fill();
    var fs=X.fit(ctx,txt,o.s||15,w-pad-20,600,11,true); ctx.save(); ctx.font="600 "+fs+"px 'JetBrains Mono', ui-monospace, monospace"; ctx.fillStyle=o.tc||"#15301c"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(txt,x+(pad-7)/2,y+1); ctx.restore();
    if (o.sym){ var sx=x-w/2+pad/2+1, sr=Math.min(h*0.26,10); ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(sx,y,sr,0,6.283); ctx.fill(); ctx.strokeStyle=o.symc||C.ink2; ctx.lineWidth=1.6; ctx.stroke(); X.T(ctx,o.sym,sx,y+0.5,{s:11,w:800,c:o.symc||C.ink2}); }
    if (o.cap) X.T(ctx,o.cap,x,y-h/2-10,{s:11,w:700,c:C.muted}); }
  /* nœud de connexion */
  function node(ctx,x,y){ ctx.fillStyle=P().C.line; ctx.beginPath(); ctx.arc(x,y,3.8,0,6.283); ctx.fill(); }
  /* interrupteur à levier sur socle, centré en (x, y) sur le fil */
  function sw(ctx,x,y,w,closed){ var X=P(), h=Math.max(10,w*0.26);
    ctx.save(); ctx.shadowColor="rgba(15,27,45,.16)"; ctx.shadowBlur=4; ctx.shadowOffsetY=1.5; ctx.fillStyle=X.lg(ctx,0,y-h/2,0,y+h/2,[[0,"#5d6672"],[1,"#2f353e"]]); X.rr(ctx,x-w/2,y-h/2,w,h,4); ctx.fill(); ctx.restore();
    var a=x-w*0.3, b=x+w*0.3; [a,b].forEach(function(px){ ctx.fillStyle="#c9ced6"; ctx.beginPath(); ctx.arc(px,y-h/2,3,0,6.283); ctx.fill(); });
    var ang=closed?0:-0.55, L=b-a; ctx.save(); ctx.translate(a,y-h/2); ctx.rotate(ang); ctx.strokeStyle="#b8bec7"; ctx.lineWidth=4; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(L,0); ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,.6)"; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(2,-1); ctx.lineTo(L-2,-1); ctx.stroke(); ctx.fillStyle="#20252d"; X.rr(ctx,L*0.55,-5,L*0.3,6,2); ctx.fill(); ctx.restore(); }
  /* phase des points de courant : avance de dt × I × v (pixels) */
  function adv(ph,key,dt,I,v){ ph[key]=(ph[key]||0)+dt*I*(v||70); return ph[key]; }
  return {genC:genC, bulb:bulb, lamp:lamp, lampH:lampH, resistor:resistor, box:box, term:term, gen:gen, meter:meter, node:node, sw:sw, adv:adv, DOT:"#e9a21b"};
})();

var META={};
META["p3-c04-caracteristique"]={
  id:"p3-c04-caracteristique", ch:"c04", tag:"Classique",
  titre:"Caractéristique d'un conducteur ohmique",
  resume:"Un générateur réglable, un dipôle, un ampèremètre et un voltmètre : relève les points (I, U) un à un, ils s'alignent sur une droite de pente R.",
  but:"Le générateur alimente le dipôle ; l'ampèremètre (en série) mesure I, le voltmètre (en dérivation) mesure U. Règle la tension (curseur, bouton du générateur ou glisse sur le graphique), ajoute des points de mesure, puis change de résistance et compare les pentes.",
  aRetenir:"Pour un conducteur ohmique, U = R·I : la caractéristique U = f(I) est une droite passant par l'origine, de pente R (en Ω = V/A). Le rapport U/I est constant, la résistance ne dépend ni de U ni de I.",
  piege:"Si on double la tension, l'intensité double aussi, mais R reste la même. Une résistance plus grande donne une droite plus raide (pente plus forte), pas plus plate. L'ampèremètre se branche en série, le voltmètre en dérivation.",};
META["p3-c04-fil"]={
  id:"p3-c04-fil", ch:"c04", tag:"Défi",
  titre:"La résistance d'un fil : longueur, section, matériau",
  resume:"Règle le fil pour atteindre une résistance cible. R = ρ·L / S.",
  but:"L'ohmmètre mesure la résistance d'un fil tendu en méandre sur une planchette (2 m par passage). Choisis le matériau (pastilles ou menu), règle la longueur L (glisse le long du fil) et la section S (tire le bord du disque de section). Relève ensuite un défi : atteins la résistance demandée à 5 % près.",
  aRetenir:"La résistance d'un fil est proportionnelle à sa longueur, inversement proportionnelle à sa section, et dépend du matériau (résistivité ρ) : R = ρ·L / S. Un fil long et fin résiste beaucoup ; un fil gros et court, très peu.",
  piege:"La résistance diminue quand la section augmente (comme un tuyau plus large). Doubler le diamètre multiplie la section par 4, pas par 2.",};
META["p3-c04-lampe-resistance"]={
  id:"p3-c04-lampe-resistance", ch:"c04", tag:"Comparaison",
  titre:"Résistance ou lampe : qui est ohmique ?",
  resume:"Compare la caractéristique d'une résistance (droite) et celle d'une lampe à filament (courbe).",
  but:"Le générateur alimente en dérivation une lampe et une résistance de 12 Ω, chacune avec son ampèremètre. Augmente la tension de 0 à 6 V (curseur, bouton du générateur ou graphique) : le filament rougit puis éclaire. Compare les courbes et le rapport U/I de chaque dipôle.",
  aRetenir:"Un dipôle est ohmique si sa caractéristique est une droite passant par l'origine : R constante. Le filament d'une lampe n'est pas ohmique : en chauffant (jusqu'à plus de 2 000 °C), sa résistance augmente, la courbe s'incurve.",
  piege:"Calculer « R = U/I » pour une lampe donne une valeur qui dépend de la tension : ce n'est pas une constante du dipôle. (Modèle simplifié : R passe d'environ 1,2 Ω à froid à 12 Ω sous 6 V.)",};
function fmtR(r){ return r>=1e6 ? F(r/1e6,2)+" MΩ" : r>=1e3 ? F(r/1e3,2)+" kΩ" : F(r,2)+" Ω"; }
/* projection perspective « maison » : rotation lacet (yaw) puis tangage (pitch) */
function rot3(p,ya,pi){ var x=p[0],y=p[1],z=p[2],c=Math.cos(ya),s=Math.sin(ya); var x1=x*c+z*s, z1=-x*s+z*c; var c2=Math.cos(pi),s2=Math.sin(pi); return [x1, y*c2-z1*s2, y*s2+z1*c2]; }
function pr3(p,ya,pi,cx,cy,dist){ var q=rot3(p,ya,pi), f=dist/(dist+q[2]); return [cx+q[0]*f, cy-q[1]*f, q[2], f]; }
function shade(hex,k){ var m=/^#(..)(..)(..)$/.exec(hex); if(!m) return hex; var r=parseInt(m[1],16),g=parseInt(m[2],16),b=parseInt(m[3],16); function a(v){ return Math.max(0,Math.min(255,Math.round(v*k))); } return "rgb("+a(r)+","+a(g)+","+a(b)+")"; }

/* ---------- 1 · Caractéristique d'un conducteur ohmique ---------- */
SIM("p3-c04-caracteristique", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*1.02); }, function(w){ return Math.round(w*1.6); });
  function user(){ dm.stop(); }
  var R = k.slider("Résistance du dipôle (ta droite)", 20, 200, 10, 60, "Ω", user);
  var U = k.slider("Tension appliquée", 0, 12, 0.5, 6, "V", user);
  var pen = k.toggle("Montrer le triangle de pente", false, user);
  var ro = k.readouts(["Intensité I","Rapport U / I","Pente de la droite"]);
  var dm = X.demo(k, function(){ pts=[]; mystery=null; st.seq=-1; });
  var nt = k.note("","");
  var pts = [], mystery = null, cols=["#1f5fa8","#c8402e","#127a5a","#5b3fb0","#b26a00","#0e7490","#8a2a1a"];
  var st = {t:0, last:0, ph:{}, ax:null, knob:null, drag:null, seq:-1};
  dm.onStop = function(){ pts=[]; };
  function Rtrue(){ return mystery ? mystery : R.value; }
  function addPt(){ if (U.value>0 && !pts.some(function(p){ return p.R===Rtrue()&&p.U===U.value&&p.m===!!mystery; })) pts.push({U:U.value,I:U.value/Rtrue(),R:Rtrue(),m:!!mystery,t:st.t}); }
  k.button("Ajouter le point de mesure", function(){ user(); addPt(); }, true);
  k.button("Effacer les points", function(){ user(); pts=[]; });
  k.button("Défi : résistance mystère", function(){ user(); mystery=[30,50,70,90,110,130,150,170][Math.floor(Math.random()*8)]; pts=[]; });
  k.button("Quitter le défi", function(){ user(); mystery=null; pts=[]; });
  function colR(r){ return cols[(Math.round(r/10)+1)%cols.length]; }
  /* code couleur de la résistance (2 chiffres, multiplicateur, tolérance or) */
  var CC=["#161616","#7b4a20","#d1342b","#e8782a","#e8c22a","#2f9a4a","#2a62c8","#7b3fb0","#8a8f98","#f4f4f4"];
  function bands(r){ var e=Math.floor(Math.log10(r))-1, d=Math.round(r/Math.pow(10,e)), d1=Math.floor(d/10), d2=d%10; return [[CC[d1],0.22],[CC[d2],0.36],[CC[Math.max(0,e)],0.5],["#cda434",0.8]]; }
  c.pointer(function(ty,p){
    if (ty==="down"){ st.drag=null; var kn=st.knob; if (kn && Math.hypot(p.x-kn[0],p.y-kn[1])<kn[2]+14){ st.drag={k:1,y:p.y,x:p.x,u:U.value}; user(); return; }
      var a=st.ax; if (a && p.x>a.L-10 && p.x<a.R+10 && p.y>a.T-10 && p.y<a.B+10){ st.drag={g:1}; user(); } }
    if ((ty==="down"||ty==="drag") && st.drag){ if (st.drag.g){ var a2=st.ax; U.set(Math.round(X.cl((a2.B-p.y)/(a2.B-a2.T)*12,0,12)*2)/2); }
      else U.set(Math.round(X.cl(st.drag.u+((st.drag.y-p.y)+(p.x-st.drag.x))/16,0,12)*2)/2); k.redraw(); }
    if (ty==="up") st.drag=null;
    if (ty==="move"){ var kn2=st.knob, a3=st.ax, on=(kn2&&Math.hypot(p.x-kn2[0],p.y-kn2[1])<kn2[2]+14)||(a3&&p.x>a3.L&&p.x<a3.R&&p.y>a3.T&&p.y<a3.B); c.cv.style.cursor=on?"pointer":"default"; } });
  /* démo : deux résistances, la tension monte par pas de 2 V, un point à chaque pas */
  var lp = k.loop(function(dt){ st.t+=dt;
    if (dm.on){ dm.t+=dt; var T0=dm.t%21, sq=Math.floor(T0/1.5);
      if (sq!==st.seq){ st.seq=sq; mystery=null; if (sq===0) pts=[];
        if (sq<=5){ R.set(60); U.set(2*(sq+1)); addPt(); }
        else if (sq<=11){ R.set(20); U.set(2*(sq-5)); addPt(); } } }
    k.redraw(); }); lp.play();
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, dtp=st.t-st.last; st.last=st.t;
    var u=U.value, r=R.value, rt=Rtrue(), I=u/rt;
    X.labBg(ctx,W,H);
    var hh=mob?66:70;
    /* ---- montage : générateur, ampèremètre en série, dipôle, voltmètre en dérivation ---- */
    var yT=8+hh+(mob?92:96), yB=yT+(mob?66:72), gw=mob?72:88, gx=12, xE=W-16;
    var g=EL.gen(ctx,gx,yT-50,gw,yB-yT+64,X.fx(u,1)+" V",yT,yB,{s:mob?14:16,knob:u/12});
    st.knob=g.knob;
    var aw=mob?92:112, xA=g.p[0]+(mob?24:34)+aw/2, xN1=xA+aw/2+(mob?16:26), xN2=xE-(mob?22:30), xRz=(xN1+xN2)/2, rl=Math.min(mob?52:66,(xN2-xN1)*0.62);
    var path=[g.p,[xE,yT],[xE,yB],[g.m[0],yB]]; X.wire(ctx,path,C.line,2.4);
    if (I>0) X.dots(ctx,path,EL.adv(st.ph,"m",dtp,I,260),EL.DOT,16,2.4);
    EL.meter(ctx,xA,yT,aw,30,X.fx(I*1000,0)+" mA",{sym:"A",s:mob?14:15});
    EL.resistor(ctx,xRz,yT,rl,mob?16:18,0,mystery?[["#8f969f",0.22],["#8f969f",0.36],["#8f969f",0.5],["#b8bec6",0.8]]:bands(rt)); /* défi : bagues neutres, la valeur ne se lit pas */
    X.tag(ctx,mystery?"R = ?":"R = "+F(r,0)+" Ω",xRz,yT+26,{s:mob?13:14,w:800,c:mystery?C.violet:colR(r)});
    /* voltmètre branché aux bornes du dipôle */
    var vw=Math.max(80,Math.min(mob?92:112,xN2-xN1+40)), vy=yT-(mob?52:56);
    X.wire(ctx,[[xN1,yT],[xN1,vy],[xRz-vw/2,vy]],C.line,2); X.wire(ctx,[[xN2,yT],[xN2,vy],[xRz+vw/2,vy]],C.line,2);
    EL.node(ctx,xN1,yT); EL.node(ctx,xN2,yT);
    EL.meter(ctx,xRz,vy,vw,30,X.fx(u,1)+" V",{sym:"V",s:mob?14:15});
    X.T(ctx,"ampèremètre",xA,yT-26,{s:mob?12:14,w:800,c:C.ink2}); X.T(ctx,"voltmètre",xRz,vy-26,{s:mob?12:14,w:800,c:C.ink2});
    /* ---- caractéristique U = f(I) ---- */
    var gy0=yB+(mob?30:28), gh=H-10-gy0; X.panel(ctx,10,gy0,W-20,gh,""); X.T(ctx,"caractéristique U = f(I)",22,gy0+16,{s:14,w:800,c:C.ink2,a:"left"});
    var a={L:52,R:W-24,T:gy0+40,B:gy0+gh-28}; st.ax=a;
    /* axe des intensités adapté à la résistance (fixe pendant la démo) */
    var need=Math.max(12/Math.min(r,rt),pts.reduce(function(m2,p){ return Math.max(m2,p.I); },0)), XM=dm.on?0.6:[0.1,0.2,0.3,0.6].filter(function(v){ return v>=need-1e-9; })[0]||0.6;
    var AX={0.1:[0.02,0.02,2],0.2:[0.05,mob?0.1:0.05,2],0.3:[0.05,0.1,1],0.6:[0.1,mob?0.2:0.1,1]}[XM];
    var G=X.axes(ctx,a,{xmax:XM,ymax:12,xs:AX[0],ys:2,xlab:AX[1],ylab:2,xd:AX[2],yl:"U (V)",xl:"I (A)",ls:mob?12:13});
    ctx.save(); ctx.beginPath(); ctx.rect(a.L,a.T-4,a.R-a.L,a.B-a.T+4); ctx.clip(); ctx.lineCap="round";
    var seen={}; pts.forEach(function(p){ if (!p.m && p.R!==r && !seen[p.R]){ seen[p.R]=1; ctx.strokeStyle=colR(p.R); ctx.lineWidth=1.6; ctx.globalAlpha=0.5; ctx.beginPath(); ctx.moveTo(G.X(0),G.Y(0)); ctx.lineTo(G.X(XM),G.Y(XM*p.R)); ctx.stroke(); ctx.globalAlpha=1; } });
    var lc=mystery?C.violet:colR(r); ctx.strokeStyle=lc; ctx.lineWidth=2.6; ctx.globalAlpha=0.9; ctx.beginPath(); ctx.moveTo(G.X(0),G.Y(0)); ctx.lineTo(G.X(XM),G.Y(XM*r)); ctx.stroke(); ctx.globalAlpha=1;
    if (pen.value){ var i0=2/r, i1=8/r, y0=2, y1=8; ctx.strokeStyle=C.green; ctx.lineWidth=2.2; ctx.beginPath(); ctx.moveTo(G.X(i0),G.Y(y0)); ctx.lineTo(G.X(i1),G.Y(y0)); ctx.lineTo(G.X(i1),G.Y(y1)); ctx.stroke(); }
    ctx.restore();
    var avoid=[]; /* étiquettes du triangle de pente : les étiquettes de droite les évitent */
    if (pen.value){ var j0=2/r, j1=8/r, sI="ΔI = "+X.fx(j1-j0,3)+" A", sU="ΔU = 6,0 V"; X.T(ctx,sI,G.X(j1)+6,G.Y(2)+11,{s:14,w:800,c:C.green,a:"left",halo:true}); X.T(ctx,sU,G.X(j1)+6,G.Y(5),{s:14,w:800,c:C.green,a:"left",halo:true});
      avoid.push([G.X(j1)+4,G.Y(2)+11-10,X.tw(ctx,sI,14,800)+4,20],[G.X(j1)+4,G.Y(5)-10,X.tw(ctx,sU,14,800)+4,20],[G.X(j1)-3,G.Y(8),6,G.Y(2)-G.Y(8)],[G.X(j0),G.Y(2)-3,G.X(j1)-G.X(j0),6]); }
    pts.forEach(function(p){ var age=X.cl((st.t-(p.t||0))*3,0,1); X.ball(ctx,G.X(p.I),G.Y(p.U),5*(1+0.6*(1-age)),p.m?C.red:colR(p.R),{stroke:"#fff",lw:1.4,flat:true}); });
    if (u>0){ var px=G.X(Math.min(XM,I)), py=G.Y(u); ctx.save(); ctx.setLineDash([3,3]); ctx.strokeStyle="rgba(38,48,61,.45)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(a.L,py); ctx.lineTo(px,py); ctx.lineTo(px,a.B); ctx.stroke(); ctx.restore(); ctx.strokeStyle=mystery?C.red:lc; ctx.lineWidth=2.4; ctx.beginPath(); ctx.arc(px,py,7,0,6.283); ctx.stroke(); }
    /* étiquette au bout de chaque droite */
    function labEnd(rr,txt,col,sz){ var ie=Math.min(XM,12/rr), xe=G.X(ie), w2=X.tw(ctx,txt,sz,800);
      /* à droite du bout de la droite s'il y a la place, sinon sous la droite, calé à droite (jamais traversé par la droite) */
      if (12/rr<=XM && xe+10+w2<=a.R) X.T(ctx,txt,xe+10,a.T+6,{s:sz,w:800,c:col,a:"left",halo:true});
      else { var x0=Math.min(xe,a.R)-6-w2, yl=G.Y(rr*Math.max(0,Math.min(XM,(x0-a.L)/(a.R-a.L)*XM))), y2=Math.min(a.B-14,yl+sz);
        /* si la place est prise par une étiquette du triangle de pente, on descend (ou on monte) d'une ligne */
        function busy(yy){ return avoid.some(function(b){ return x0<b[0]+b[2] && b[0]<x0+w2 && yy-sz/2-2<b[1]+b[3] && b[1]<yy+sz/2+2; }); }
        if (busy(y2)){ var Uy=10, xr=G.X(Math.min(XM,Uy/rr))-12-sz;
          /* place libre au-dessus de la droite, à sa gauche (le triangle de pente occupe le dessous) */
          if (xr-w2>=a.L+6){ X.T(ctx,txt,xr,G.Y(Uy),{s:sz,w:800,c:col,a:"right",halo:true}); return; }
          for (var tr=1; busy(y2) && tr<8; tr++){ var yd=Math.min(a.B-14,yl+sz+tr*(sz+4)), yu=yl+sz-tr*(sz+4); y2=!busy(yd)?yd:yu; } }
        X.T(ctx,txt,x0,y2,{s:sz,w:800,c:col,a:"left",halo:true}); } }
    var done={}; pts.forEach(function(p){ if (!p.m && p.R!==r && !done[p.R]){ done[p.R]=1; labEnd(p.R,F(p.R,0)+" Ω",colR(p.R),mob?12:13); } });
    labEnd(r,(mystery?"ta droite : ":"")+"R = "+F(r,0)+" Ω",lc,mob?13:15);
    
    /* ---- en-tête ---- */
    var big=mystery?"résistance mystère":"U / I = "+(u>0?F(r,0)+" Ω":"—"), sub;
    if (mystery) sub="ajoute des points, puis règle R pour que ta droite passe dessus";
    else if (dm.on) sub=r===60?"R = 60 Ω : un point tous les 2 V, ils s'alignent sur une droite":"R = 20 Ω : droite moins raide, la pente est la résistance";
    else sub=u>0?"à "+X.fx(u,1)+" V : I = "+X.fx(u,1)+" / "+F(r,0)+" = "+X.fx(I,3)+" A":"tension nulle : aucun courant";
    X.head(ctx,10,8,W-20,hh,big,sub,{right:["I = "+X.fx(I*1000,0)+" mA",C.ink2],s:mob?22:26,c:mystery?C.violet:lc,rs:mob?14:18,ss:14});
    ro.set(0,X.fx(I*1000,0)+" mA"); ro.set(1,u>0?(mystery?"?":F(u/I,0)+" Ω"):"—"); ro.set(2,F(r,0)+" V/A");
    if (mystery){ var good=Math.abs(r-mystery)<=mystery*0.05 && pts.filter(function(p){ return p.m; }).length>=2;
      nt.set(good?"<b>Réussi !</b> Ta droite (R = "+F(r,0)+" Ω) passe par les points : la résistance mystère vaut "+F(mystery,0)+" Ω.":"<b>Défi :</b> ajoute 2 points de mesure (change la tension), puis règle « Résistance » pour que ta droite passe par les points rouges. R = U / I pour chaque point.",good?"ok":"warn"); }
    else nt.set(pts.length>1?"Tous les points d'une même résistance sont alignés avec l'origine : U / I = R. Les couleurs distinguent les résistances.":"Ajoute plusieurs points avec des tensions différentes, puis change la résistance.","ok");
  });
});

/* ---------- 2 · La résistance d'un fil (labo épuré : fil sur planchette, ohmmètre) ---------- */
var MATF=[["cuivre","Cuivre",0.0172,"#c8733a"],["alu","Aluminium",0.0282,"#b9c0c9"],["fer","Fer",0.10,"#7f8893"],["const","Constantan",0.49,"#c2a272"],["nich","Nichrome",1.10,"#9a9fa8"]];
function fmtOhm(r){ var X=window.P3A; return X.fx(r, r<0.1?4:r<1?3:r<10?2:r<100?1:0); }
SIM("p3-c04-fil", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*0.92); }, function(w){ return Math.round(w*1.5); });
  S.studioDark(c, {"s:#1d2229":"#3a4455", "s:#2a3038":"#76839a"});   /* studio : cordon COM en câble sombre (et non blanc) */
  function user(){ dm.stop(); }
  var m = k.select("Matériau",MATF.map(function(x){return [x[0],x[1]+" (ρ = "+F(x[2],4)+" Ω·mm²/m)"];}),"cuivre",user);
  var L = k.slider("Longueur L",1,20,1,5,"m",user);
  var Sx = k.slider("Section S",0.1,4,0.1,1,"mm²",user);
  var ro = k.readouts(["Résistance du fil","Par rapport à 1 m de cuivre de 1 mm²"]);
  var tg = {v:0};
  function newTarget(){ var l=[1,2,5,10,20,50]; tg.v=l[Math.floor(Math.random()*l.length)]*(1+Math.floor(Math.random()*2)*0.5); }
  newTarget();
  k.button("Nouveau défi", function(){ user(); newTarget(); });
  var dm = X.demo(k, function(){ m.set("cuivre"); L.set(5); Sx.set(1); });
  var nt = k.note("","");
  var st = {t:0, drag:null, chips:[], board:null, sec:null, ph:0};
  var CAP = ["départ : 5 m de cuivre, 1 mm²","L × 2 → R × 2","S × 2 → R ÷ 2","nichrome : ρ × 64 → R × 64","retour au départ"];
  function demoStep(t){ /* 0-3 s départ, 3-7 L 5→10, 7-11 S 1→2, 11-15 nichrome, 15-17 retour */
    if (t<3) return 0; if (t<7){ L.set(Math.min(10,5+Math.floor((t-3)/0.45))); return 1; }
    if (t<11){ L.set(10); Sx.set(Math.min(2,Math.round((1+Math.floor((t-7)/0.3)*0.1)*10)/10)); return 2; }
    if (t<15.5){ m.set("nich"); return 3; } m.set("cuivre"); L.set(5); Sx.set(1); return 4; }
  /* longueur lue sous le pointeur, le long du fil en méandre (2 m par passage) */
  function lenAt(p){ var b=st.board; if (!b) return null; var r=X.cl(Math.round((p.y-b.y0)/b.dy),0,9), u=X.cl((b.x1-p.x)/(b.x1-b.x0),0,1); if (r%2) u=1-u; return X.cl(Math.round(r*2+u*2),1,20); }
  function inB(p){ var b=st.board; return b && p.x>b.x0-20&&p.x<b.x1+20&&p.y>b.y0-16&&p.y<b.y0+9*b.dy+16; }
  function inS(p){ var s=st.sec; return s && Math.hypot(p.x-s[0],p.y-s[1])<s[2]+14; }
  c.pointer(function(ty,p){
    if (ty==="down"){ for (var i=0;i<st.chips.length;i++){ var q=st.chips[i]; if (p.x>q[0]&&p.x<q[0]+q[2]&&p.y>q[1]&&p.y<q[1]+q[3]){ user(); m.set(MATF[i][0]); k.redraw(); return; } }
      if (inB(p)){ user(); st.drag={b:1}; L.set(lenAt(p)); }
      else if (inS(p)){ user(); st.drag={s:1}; } }
    if (ty==="drag" && st.drag){ if (st.drag.b) L.set(lenAt(p)); else { var s=st.sec, r=Math.hypot(p.x-s[0],p.y-s[1]), v=Math.pow(Math.max(0,(r-s[3])/s[4]),2); Sx.set(Math.round(X.cl(v,0.1,4)*10)/10); } k.redraw(); }
    if (ty==="up") st.drag=null;
    if (ty==="move"){ var on=st.chips.some(function(q){ return p.x>q[0]&&p.x<q[0]+q[2]&&p.y>q[1]&&p.y<q[1]+q[3]; }); c.cv.style.cursor=on?"pointer":inB(p)?"ew-resize":inS(p)?"nwse-resize":"default"; }
  });
  var step = 0;
  var lp = k.loop(function(dt){ st.t+=dt; st.ph+=dt*34/Math.sqrt(Sx.value); if (dm.on){ dm.t+=dt; if (dm.t>17.5) dm.t=0; step=demoStep(dm.t); } k.redraw(); }); lp.play();
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, mat=MATF.filter(function(x){return x[0]===m.value;})[0], rho=mat[2], r=rho*L.value/Sx.value, col=mat[3];
    X.labBg(ctx,W,H);
    /* en-tête */
    var hh = mob? 66 : 70, d=Math.abs(r-tg.v)/tg.v, ok=d<=0.05;
    var sub = dm.on ? CAP[step] : (ok?"défi réussi : ":"défi : atteins ")+F(tg.v,1)+" Ω à 5 % près";
    X.head(ctx,10,8,W-20,hh,"R = "+fmtOhm(r)+" Ω",sub,{s:mob?26:30,c:C.blue,subc:(!dm.on&&ok)?C.green:C.muted});
    /* matériaux */
    var cy = hh+(mob?30:32), fs = mob? 11 : 12, gap = mob? 5 : 8, ws = MATF.map(function(q){ return X.tw(ctx,q[1].replace("Aluminium","alu").toLowerCase(),fs,700)+24; }), tot = ws.reduce(function(a,b){ return a+b; },0)+gap*4, cx = (W-tot)/2;
    st.chips=[]; MATF.forEach(function(q,i){ var on=q[0]===m.value, w=ws[i];
      ctx.save(); ctx.fillStyle=on?"#ffffff":"rgba(255,255,255,.6)"; ctx.strokeStyle=on?C.blue:"#cfd6df"; ctx.lineWidth=on?1.6:1; X.rr(ctx,cx,cy-12,w,24,12); ctx.fill(); ctx.stroke(); ctx.restore();
      X.ball(ctx,cx+11,cy,5,q[3],{flat:true}); X.T(ctx,q[1].replace("Aluminium","alu").toLowerCase(),cx+19,cy+0.5,{s:fs,w:on?800:700,c:on?C.blue:C.ink2,a:"left"});
      st.chips.push([cx,cy-12,w,24]); cx+=w+gap; });
    /* planchette et fil en méandre : 2 m par passage */
    var bx0 = mob? 46 : 56, bx1 = mob? W-46 : W*0.66, by0 = cy+(mob?56:58), dy = mob? 17 : 18, rows = 10;
    st.board={x0:bx0,x1:bx1,y0:by0,dy:dy};
    var pl=bx0-22, pr=bx1+18, pt=by0-18, pb=by0+(rows-1)*dy+18;
    X.shadow(ctx,(pl+pr)/2,pb+4,(pr-pl)*0.5,6,0.18);
    ctx.fillStyle=X.lg(ctx,0,pt,0,pb,[[0,"#ffffff"],[1,"#eef1f5"]]); X.rr(ctx,pl,pt,pr-pl,pb-pt,8); ctx.fill(); ctx.strokeStyle="#d3d9e1"; ctx.lineWidth=1; ctx.stroke();
    for (var ri=0;ri<rows;ri++){ var yy=by0+ri*dy; [bx0-8,bx1+8].forEach(function(xp){ ctx.fillStyle="#c9cfd8"; ctx.beginPath(); ctx.arc(xp,yy+dy/2,2.2,0,6.283); ctx.fill(); }); }
    for (var mI=2;mI<=20;mI+=2){ var yk=by0+(mI/2-1)*dy; X.T(ctx,mob?String(mI):mI+" m",pl-4,yk+dy/2,{s:11,w:600,c:mI<=L.value?C.ink2:"#a3acb8",a:"right"}); } if (mob) X.T(ctx,"m",pl-4,pt+6,{s:11,w:700,c:C.muted,a:"right"});
    var pts=[], Lm=L.value, full=Math.floor(Lm/2), frac=(Lm-full*2)/2;
    pts.push([bx1,by0]);
    for (var rr=0;rr<full;rr++){ var y=by0+rr*dy, right=rr%2===1, xe=right?bx1:bx0; pts.push([xe,y]);
      if (rr<full-1 || frac>0){ for (var a=1;a<=8;a++){ var an=-Math.PI/2+Math.PI*a/8; pts.push([xe+(right?1:-1)*Math.cos(an)*dy/2, y+dy/2+Math.sin(an)*dy/2]); } } }
    if (frac>0){ var yl=by0+full*dy, rt=full%2===1; pts.push([rt?bx0+(bx1-bx0)*frac:bx1-(bx1-bx0)*frac,yl]); }
    var lw = 2.4+3.6*Math.sqrt(Sx.value);
    ctx.save(); ctx.lineJoin="round"; ctx.lineCap="round"; ctx.beginPath(); pts.forEach(function(q,i){ i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]); });
    ctx.strokeStyle=X.sh(col,-0.45); ctx.lineWidth=lw+1.6; ctx.stroke(); ctx.strokeStyle=col; ctx.lineWidth=lw; ctx.stroke(); ctx.translate(0,-lw*0.22); ctx.strokeStyle="rgba(255,255,255,.4)"; ctx.lineWidth=Math.max(1,lw*0.25); ctx.stroke(); ctx.restore();
    X.dots(ctx,pts,st.ph,"rgba(255,255,255,.85)",22,Math.max(1.4,lw*0.18));
    var pE=pts[pts.length-1];
    /* ohmmètre */
    var mw = mob? 124 : 150, mh = mob? 92 : 100, mx = mob? W-22-mw/2 : W*0.66-6, myc = mob? pb+28+mh/2 : pb+30+mh/2;
    if (!mob){ mx = Math.min(W-mw/2-12, (W*0.66+W)/2+6); myc = H-mh/2-40; }
    var mx0=mx-mw/2, my0=myc-mh/2;
    X.shadow(ctx,mx,my0+mh+4,mw*0.5,5,0.2);
    ctx.fillStyle=X.lg(ctx,0,my0,0,my0+mh,[[0,"#f3f5f8"],[1,"#d6dce4"]]); X.rr(ctx,mx0,my0,mw,mh,10); ctx.fill(); ctx.strokeStyle="#b9c1cc"; ctx.lineWidth=1; ctx.stroke();
    X.lcd(ctx,fmtOhm(r)+" Ω",mx,my0+mh*0.38,mw-20,mh*0.46,{s:mob?18:20});
    var jy=my0+mh*0.82, jC=[mx+mw*0.22,jy], jO=[mx-mw*0.22,jy];
    [[jC,"#1d2229","COM"],[jO,"#c0321d","Ω"]].forEach(function(q){ ctx.fillStyle="#2a3038"; ctx.beginPath(); ctx.arc(q[0][0],q[0][1],6,0,6.283); ctx.fill(); ctx.fillStyle=q[1]; ctx.beginPath(); ctx.arc(q[0][0],q[0][1],3.8,0,6.283); ctx.fill(); X.T(ctx,q[2],q[0][0],q[0][1]-13,{s:11,w:800,c:C.muted}); });
    X.T(ctx,"ohmmètre",mx,my0-10,{s:12,w:700,c:C.muted});
    /* cordons : borne de départ et pince mobile */
    function cord(a,p1,p2,b,colc){ ctx.save(); ctx.lineCap="round"; ctx.strokeStyle=X.sh(colc,-0.3); ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.bezierCurveTo(p1[0],p1[1],p2[0],p2[1],b[0],b[1]); ctx.stroke(); ctx.strokeStyle=colc; ctx.lineWidth=2.6; ctx.stroke(); ctx.restore(); }
    var post=[bx1+14,by0];
    var xr=mob?W-11:W-10; ctx.save(); ctx.lineCap="round"; ctx.lineJoin="round"; ctx.beginPath(); ctx.moveTo(post[0]+4,post[1]+4); ctx.quadraticCurveTo(xr,post[1]+4,xr,post[1]+40); ctx.lineTo(xr,jC[1]+16); ctx.quadraticCurveTo(xr,jC[1]+34,jC[0],jC[1]); ctx.strokeStyle="#1d2229"; ctx.lineWidth=4; ctx.stroke(); ctx.strokeStyle="#2a3038"; ctx.lineWidth=2.6; ctx.stroke(); ctx.restore(); cord([pE[0],pE[1]+8],[pE[0]-6,pb+10],[jO[0]+10,jO[1]+40],jO,"#c0321d");
    ctx.fillStyle=X.lg(ctx,post[0]-6,0,post[0]+6,0,[[0,"#2a3038"],[0.5,"#6b7480"],[1,"#2a3038"]]); X.rr(ctx,post[0]-6,post[1]-8,12,16,3); ctx.fill();
    ctx.save(); ctx.translate(pE[0],pE[1]); var pul=st.drag&&st.drag.b?1:0.5+0.5*Math.sin(st.t*4); ctx.strokeStyle="rgba(31,95,168,"+(0.25+0.4*pul)+")"; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(0,0,12,0,6.283); ctx.stroke();
    ctx.fillStyle=X.lg(ctx,0,-6,0,6,[[0,"#e2584a"],[1,"#a32a1d"]]); X.rr(ctx,-5,-5,10,14,3); ctx.fill(); ctx.restore();
    /* section agrandie */
    var sR = 6+15*Math.sqrt(Sx.value), scx, scy;
    if (mob){ scx = 12+60; scy = myc+12; } else { scx = (W*0.66+W)/2+6; scy = by0+(rows-1)*dy/2-6; }
    st.sec=[scx,scy,sR,6,15];
    ctx.save(); ctx.setLineDash([3,4]); ctx.strokeStyle="rgba(95,107,122,.5)"; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(scx,scy,6+15*2,0,6.283); ctx.stroke(); ctx.restore();
    var gS=ctx.createRadialGradient(scx-sR*0.35,scy-sR*0.35,1,scx,scy,sR); gS.addColorStop(0,X.sh(col,0.55)); gS.addColorStop(1,X.sh(col,-0.25)); ctx.fillStyle=gS; ctx.beginPath(); ctx.arc(scx,scy,sR,0,6.283); ctx.fill(); ctx.strokeStyle=X.sh(col,-0.45); ctx.lineWidth=1.2; ctx.stroke();
    X.T(ctx,"section",scx,scy-38-8,{s:12,w:700,c:C.muted}); X.T(ctx,"S = "+F(Sx.value,1)+" mm²",scx,scy+38+10,{s:13,w:800,c:C.ink2});
    /* formule avec les valeurs */
    var fy = mob? H-14 : H-14, ftxt = "R = ρ × L / S = "+F(rho,4)+" × "+F(L.value,0)+" / "+F(Sx.value,1);
    X.say(ctx,ftxt,mob?W/2:(bx0+bx1)/2-10,fy,{s:mob?14:15,w:800,c:C.ink2,max:mob?W-20:bx1-bx0+40});
    X.T(ctx,"L = "+F(L.value,0)+" m de "+mat[1].toLowerCase().replace("aluminium","alu"),pl+2,pt-10,{s:13,w:800,c:C.ink2,a:"left"});
    ro.set(0,fmtOhm(r)+" Ω"); ro.set(1,"× "+X.sig(r/0.0172,3));
    if (dm.on) nt.set("<b>Démo :</b> "+CAP[step]+". R = "+F(rho,4)+" × "+F(L.value,0)+" / "+F(Sx.value,1)+" = <b>"+fmtOhm(r)+" Ω</b>. Touche une commande pour prendre la main.","");
    else nt.set("<b>Défi :</b> atteins R = "+F(tg.v,1)+" Ω (±5 %). "+(ok?"<b>Réussi !</b> R = "+fmtOhm(r)+" Ω.":"Pour l'instant R = "+fmtOhm(r)+" Ω ("+(r<tg.v?"trop petite : allonge ou affine le fil, ou change de matériau":"trop grande : raccourcis ou épaissis le fil, ou change de matériau")+")."),ok?"ok":"warn");
  });
});

/* ---------- 3 · Code couleur ---------- */
var CHIF=[["noir","#161616",0],["marron","#7b4a20",1],["rouge","#d1342b",2],["orange","#f08a1c",3],["jaune","#f2d21b",4],["vert","#3aa655",5],["bleu","#2f62d6",6],["violet","#8a3fc4",7],["gris","#8e949c",8],["blanc","#fafafa",9]];
var MULT=[["noir","#161616",1],["marron","#7b4a20",10],["rouge","#d1342b",100],["orange","#f08a1c",1e3],["jaune","#f2d21b",1e4],["vert","#3aa655",1e5],["bleu","#2f62d6",1e6],["or","#cda434",0.1],["argent","#c3c7cc",0.01]];
var TOL=[["marron","#7b4a20",1],["rouge","#d1342b",2],["or","#cda434",5],["argent","#c3c7cc",10]];
/* <v8 p3-c04-code-couleur> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : chaque bague envoie son chiffre dans l'égalité, qui se complète jusqu'à la valeur de la résistance */
var M = D.M, H = 620, nz = D.nz;
var CHIF = [["noir", "#161616", 0], ["marron", "#7b4a20", 1], ["rouge", "#d1342b", 2], ["orange", "#f08a1c", 3], ["jaune", "#f2d21b", 4], ["vert", "#3aa655", 5], ["bleu", "#2f62d6", 6], ["violet", "#8a3fc4", 7], ["gris", "#8e949c", 8], ["blanc", "#fafafa", 9]];
var MULT = [["noir", "#161616", 1], ["marron", "#7b4a20", 10], ["rouge", "#d1342b", 100], ["orange", "#f08a1c", 1e3], ["jaune", "#f2d21b", 1e4], ["vert", "#3aa655", 1e5], ["bleu", "#2f62d6", 1e6], ["or", "#cda434", 0.1], ["argent", "#c3c7cc", 0.01]];
var TOL = [["marron", "#7b4a20", 1], ["rouge", "#d1342b", 2], ["or", "#cda434", 5], ["argent", "#c3c7cc", 10]], TAB = [CHIF, CHIF, MULT, TOL];
function fmtR(r){ var q = function(x){ return nz(Math.round(x * 1e6) / 1e6 + 1e-10, 3); }; return r >= 1e6 ? q(r / 1e6) + " MΩ" : r >= 1e3 ? q(r / 1e3) + " kΩ" : q(r) + " Ω"; }
function fois(m){ return nz(m, 2); }
SFA.sim({
  id:"p3-c04-code-couleur", ch:"c04", tag:"Pour aller plus loin",
  titre:"Lire le code couleur d'une résistance",
  resume:"Chaque bague de couleur remplace un chiffre : lis la valeur d'une résistance en trois coups d'œil.",
  but:"Touche une bague de la résistance, puis une couleur : la valeur change tout de suite. Les deux premières bagues donnent deux chiffres, la troisième dit par combien multiplier, la quatrième donne la précision.",
  aRetenir:"Valeur = nombre formé par les deux premiers chiffres × multiplicateur. Exemple : marron, noir, rouge = 10 × 100 = 1 000 Ω = 1 kΩ. La quatrième bague donne la tolérance : avec l'or, la vraie valeur est à 5 % près. Ce code sert à l'atelier, il n'est pas à apprendre pour le brevet.",
  piege:"La troisième bague n'est pas un chiffre : elle dit par combien multiplier. Rouge en troisième position veut dire × 100, pas « 2 ». Une résistance se lit en plaçant la bague or ou argent à droite.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {b:[], p:[]}, sel = 0, tch = [-9, -9, -9, -9], opt = function(a){ return a.map(function(x, i){ return [i, x[0]]; }); };
    var bs = [["Bague 1 (premier chiffre)", CHIF, 1], ["Bague 2 (deuxième chiffre)", CHIF, 0], ["Bague 3 (multiplicateur)", MULT, 2], ["Bague 4 (tolérance)", TOL, 2]].map(function(z, i){ return k.select(z[0], opt(z[1]), z[2], function(){ stop(); sel = i; tch[i] = T0; }); });
    k.button("Une résistance au hasard", function(){ stop(); pose([1 + Math.floor(Math.random() * 9), Math.floor(Math.random() * 10), Math.floor(Math.random() * 6), 2]); }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Valeur", "Tolérance", "Intervalle"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function pose(L){ L.forEach(function(v, i){ if (+bs[i].value !== v){ bs[i].set(v); tch[i] = T0; } }); }
    /* démo : marron noir rouge or, puis jaune violet rouge, puis la même avec orange en troisième */
    function drive(t){ pose(t < 17.4 ? [1, 0, 2, 2] : t < 26.6 ? [4, 7, t < 21.6 ? 2 : 3, 2] : [1, 0, 2, 2]); sel = t < 3.2 ? -1 : t < 5.4 ? 0 : t < 7.6 ? 1 : t < 11.2 ? 2 : t < 13.6 ? -1 : t < 17.4 ? 3 : t < 21.6 ? -1 : 2; }
    var TI = [[0, "Que disent ces bagues de couleur ?", null],
      [3.2, [["Les bagues : "], ["deux chiffres", "BL"]], ["marron vaut 1, noir vaut 0"]],
      [7.6, [["La troisième : "], ["× 100", "OR"]], ["rouge : on multiplie par 100"]],
      [11.2, [["10 × 100 = "], ["1 kΩ", "RO"]], null],
      [13.7, [["La bague or : "], ["5 % près", "VE"]], ["la vraie valeur est entre 950 Ω et 1,05 kΩ", "entre 950 Ω et 1,05 kΩ"]],
      [17.6, [["Jaune, violet, rouge : "], ["4,7 kΩ", "RO"]], ["47 × 100 = 4 700 Ω"]],
      [21.8, [["Deux chiffres", "BL"], [", puis "], ["× 1 000", "OR"]], ["orange en troisième : 47 × 1 000 = 47 kΩ"]]];
    c.pointer(function(type, q){ var p = V.pt(q), b = null, g = null; G.b.forEach(function(z){ if (D.inBox(z[1], p, 2)) b = z[0]; }); G.p.forEach(function(z){ if (Math.hypot(p.x - z[1], p.y - z[2]) < z[3] + 4) g = z; }); if (type === "move"){ c.cv.style.cursor = b != null || g ? "pointer" : "default"; return; }
      if (type === "down"){ if (b != null){ stop(); sel = b; } else if (g){ stop(); if (sel < 0) sel = 0; bs[sel].set(g[0]); tch[sel] = T0; } k.redraw(); } });
    var CB = ["BL", "BL", "OR", "VE"];
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, v = bs.map(function(b){ return +b.value; }), a = CHIF[v[0]][2], b = CHIF[v[1]][2], m = MULT[v[2]][2], tl = TOL[v[3]][2], R = (a * 10 + b) * m, dk = D.dk(ctx), lo = R * (1 - tl / 100), hi = R * (1 + tl / 100);
      var vis = on ? [D.u(t, 3.3, 3.9), D.u(t, 5.4, 6), D.u(t, 7.8, 8.4), D.u(t, 13.7, 14.3), D.u(t, 10.4, 11)] : [1, 1, 1, 1, 1], fin = on ? 1 - D.u(t, 26.6, 27) : 1, sans = function(al, f){ if (al > 0.01){ ctx.save(); ctx.globalAlpha *= al; f(); ctx.restore(); } }; if (on && t > 26.6) vis = [0, 0, 0, 0, 0];
      M.page(ctx, W, H); if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3) * (t > 26.6 ? fin : 1)); else M.head(ctx, W, [["R = "], [fmtR(R), "RO"], [" à "], [tl + " %", "VE"], [" près"]], [CHIF[v[0]][0] + ", " + CHIF[v[1]][0] + ", " + MULT[v[2]][0] + ", " + TOL[v[3]][0]]);
      /* la résistance, en grand */
      var bw = Math.min(W - (mob ? 64 : 92), 440), bh = mob ? 92 : 112, x0 = W / 2 - bw / 2, cy = 168, y0 = cy - bh / 2, e = bh * 0.10, ep = bw * 0.17;
      function corps(g){ g.beginPath(); g.moveTo(x0 + 14, y0); g.lineTo(x0 + ep - 10, y0); g.quadraticCurveTo(x0 + ep, y0, x0 + ep + 8, y0 + e * 0.6); g.quadraticCurveTo(x0 + ep + 14, y0 + e, x0 + ep + 24, y0 + e); g.lineTo(x0 + bw - ep - 24, y0 + e); g.quadraticCurveTo(x0 + bw - ep - 14, y0 + e, x0 + bw - ep - 8, y0 + e * 0.6); g.quadraticCurveTo(x0 + bw - ep, y0, x0 + bw - ep + 10, y0); g.lineTo(x0 + bw - 14, y0); g.quadraticCurveTo(x0 + bw, y0, x0 + bw, y0 + 20); g.lineTo(x0 + bw, y0 + bh - 20); g.quadraticCurveTo(x0 + bw, y0 + bh, x0 + bw - 14, y0 + bh); g.lineTo(x0 + bw - ep + 10, y0 + bh); g.quadraticCurveTo(x0 + bw - ep, y0 + bh, x0 + bw - ep - 8, y0 + bh - e * 0.6); g.quadraticCurveTo(x0 + bw - ep - 14, y0 + bh - e, x0 + bw - ep - 24, y0 + bh - e); g.lineTo(x0 + ep + 24, y0 + bh - e); g.quadraticCurveTo(x0 + ep + 14, y0 + bh - e, x0 + ep + 8, y0 + bh - e * 0.6); g.quadraticCurveTo(x0 + ep, y0 + bh, x0 + ep - 10, y0 + bh); g.lineTo(x0 + 14, y0 + bh); g.quadraticCurveTo(x0, y0 + bh, x0, y0 + bh - 20); g.lineTo(x0, y0 + 20); g.quadraticCurveTo(x0, y0, x0 + 14, y0); g.closePath(); }
      M.line(ctx, [[8, cy], [x0, cy]], "GR", 6); M.line(ctx, [[x0 + bw, cy], [W - 8, cy]], "GR", 6);
      var bx = [0.075, 0.27, 0.43, 0.84].map(function(z){ return x0 + bw * z; }), lw = bw * 0.065, CX = bx.map(function(z){ return z + lw / 2; }); G.b = bx.map(function(z, i){ return [i, [z - 9, y0 - 8, z + lw + 9, y0 + bh + 30]]; });
      D.raw(ctx, function(){ ctx.save(); corps(ctx); ctx.fillStyle = dk ? "#8f7a52" : "#efdcb4"; ctx.fill(); ctx.clip(); ctx.fillStyle = dk ? "rgba(255,255,255,.10)" : "rgba(255,255,255,.45)"; ctx.fillRect(x0, y0 + bh * 0.17, bw, bh * 0.13); ctx.fillStyle = "rgba(120,80,20,.13)"; ctx.fillRect(x0, y0 + bh * 0.74, bw, bh * 0.3); bx.forEach(function(z, i){ ctx.fillStyle = TAB[i][v[i]][1]; ctx.fillRect(z, y0, lw, bh); ctx.fillStyle = "rgba(255,255,255,.20)"; ctx.fillRect(z, y0 + bh * 0.17, lw, bh * 0.13); ctx.strokeStyle = "rgba(20,25,31,.55)"; ctx.lineWidth = 1; ctx.strokeRect(z, y0 - 2, lw, bh + 4); }); ctx.restore(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2; ctx.lineJoin = "round"; corps(ctx); ctx.stroke(); });
      var ba = on && t < 3 ? Math.floor((t - 0.5) / 0.6) : -1; bx.forEach(function(z, i){ var s = sel === i || ba === i, hh = i === 0 || i === 3 ? 0 : e, pu = on ? 1 : 0.75 + 0.25 * Math.sin(T0 * 4); if (s) sans(pu, function(){ D.raw(ctx, function(){ ctx.strokeStyle = M.col(ctx, CB[i]); ctx.lineWidth = 3; D.rr(ctx, z - 7, y0 + hh - 7, lw + 14, bh - 2 * hh + 14, 6); ctx.stroke(); }); }); });
      /* de chaque bague, un trait descend vers l'égalité */
      var ye = 300, sE = mob ? 42 : 52, mx = W - 40, Lm = "× " + fois(m), w1 = M.w(ctx, String(a), sE), w2 = M.w(ctx, String(b), sE), w3, w4, g1 = sE * 0.34, tot; function larg(s){ w1 = M.w(ctx, String(a), s); w2 = M.w(ctx, String(b), s); w3 = M.w(ctx, Lm, s); w4 = M.w(ctx, " Ω", s); return w1 + w2 + w3 + w4 + s * 0.34; } while (larg(sE) > mx && sE > 22) sE -= 1; tot = larg(sE); g1 = sE * 0.34; var xe = W / 2 - tot / 2, XE = [xe + w1 / 2, xe + w1 + w2 / 2, xe + w1 + w2 + g1 + w3 / 2], yb = y0 + bh + 10;
      [0, 1, 2].forEach(function(i){ var al = vis[i], P = [[CX[i], yb - (i ? e : 0)], [CX[i], yb + 16], [XE[i], ye - sE * 0.62 - 16], [XE[i], ye - sE * 0.62]]; if (al <= 0.01) return; var n = Math.min(1, al * 1.2), q = []; if (n >= 1) q = P; else { var l = P.map(function(p, j){ return j ? Math.hypot(p[0] - P[j - 1][0], p[1] - P[j - 1][1]) : 0; }), s = l.reduce(function(x, y){ return x + y; }, 0) * n, j = 1; q = [P[0]]; while (j < 4 && s > l[j]){ q.push(P[j]); s -= l[j]; j++; } if (j < 4) q.push([D.lerp(P[j - 1][0], P[j][0], s / l[j]), D.lerp(P[j - 1][1], P[j][1], s / l[j])]); } M.line(ctx, q, CB[i], 1.8); });
      [[String(a), xe, CB[0], 0], [String(b), xe + w1, CB[1], 1], [Lm, xe + w1 + w2 + g1, CB[2], 2]].forEach(function(z){ var bo = tch[z[3]] > 0 ? 1 - D.u(T0, tch[z[3]], tch[z[3]] + 0.5) : 0; if (vis[z[3]] < 0.4) M.T(ctx, z[3] === 2 ? "× ?" : "?", XE[z[3]], ye, {s:sE * 0.8, c:"GR", a:"center"}); else sans(D.u(vis[z[3]], 0.4, 1), function(){ M.T(ctx, z[0], z[1], ye - 8 * bo * bo, {s:sE, c:z[2]}); }); }); M.T(ctx, " Ω", xe + w1 + w2 + g1 + w3, ye, {s:sE});
      /* résultat */
      var yr = 366, gr = D.nz(R, 2) + " Ω", sR = mob ? 27 : 32, deux = fmtR(R) !== gr; if (vis[4] < 0.05) M.T(ctx, "= ?", W / 2, yr, {s:sR, c:"GR", a:"center"}); else sans(vis[4], function(){ M.eq(ctx, deux ? [["= " + gr + " = ", "EN"], [fmtR(R), "RO"]] : [["= ", "EN"], [fmtR(R), "RO"]], W / 2, yr, {s:sR, mx:W - 36}); });
      /* tolérance : intervalle autour de la valeur */
      var yi = 432, xa = 40, xb = W - 40, X = function(p){ return W / 2 + p / 12 * (xb - xa) / 2; }; M.fl(ctx, xa - 12, yi, xb + 14, yi, "EN", 1.3, 9); [-10, -5, 0, 5, 10].forEach(function(p){ M.line(ctx, [[X(p), yi - 4], [X(p), yi + 4]], "EN", 1.3); M.T(ctx, p ? (p < 0 ? "−" : "+") + Math.abs(p) + " %" : mob ? "lue" : "valeur lue", X(p), yi + 28, {s:14.5, c:"GR", a:"center"}); });
      if (vis[3] > 0.01) sans(vis[3], function(){ var w = D.ease(vis[3]) * tl; M.zone(ctx, function(g){ g.rect(X(-w), yi - 15, X(w) - X(-w), 30); }, "VE", 0.2); M.line(ctx, [[X(-w), yi - 15], [X(-w), yi + 15]], "VE", 2.4); M.line(ctx, [[X(w), yi - 15], [X(w), yi + 15]], "VE", 2.4); var t1 = fmtR(lo), t2 = fmtR(hi), sT = 16, d = (M.w(ctx, t1, sT) + M.w(ctx, t2, sT)) / 2 + 12, dx = Math.max(0, (d - (X(w) - X(-w))) / 2); M.T(ctx, t1, X(-w) - dx, yi - 28, {s:sT, c:"VE", a:"center"}); M.T(ctx, t2, X(w) + dx, yi - 28, {s:sT, c:"VE", a:"center"}); }); M.pt(ctx, X(0), yi, "EN", 4.5);
      /* nuancier de la bague choisie */
      var si = sel < 0 ? 0 : sel, tab = TAB[si], n = tab.length, py = 524, st = Math.min((W - 30) / n, 50), rr = Math.min(17, st / 2 - 2.5); M.line(ctx, [[20, 480], [W - 20, 480]], "CL", 1.2); M.T(ctx, sel < 0 ? "le code des chiffres" : ["première bague : un chiffre", "deuxième bague : un chiffre", "troisième bague : multiplier par", "quatrième bague : précision"][si], W / 2, 495, {s:15.5, st:"i", c:sel < 0 ? "GR" : CB[si], a:"center"}); G.p = [];
      tab.forEach(function(q, i){ var x = W / 2 + (i - (n - 1) / 2) * st, s = sel >= 0 && i === v[si]; D.raw(ctx, function(){ D.disc(ctx, x, py, rr, q[1]); ctx.strokeStyle = s ? M.col(ctx, CB[si]) : dk ? "rgba(255,255,255,.45)" : "rgba(20,25,31,.45)"; ctx.lineWidth = s ? 3.4 : 1.1; ctx.beginPath(); ctx.arc(x, py, rr + (s ? 3 : 0), 0, 6.2832); ctx.stroke(); }); var tx = si < 2 ? String(q[2]) : si === 2 ? (q[2] >= 1e6 ? "1 M" : q[2] >= 1e3 ? nz(q[2] / 1e3, 0) + " k" : nz(q[2], 2)) : q[2] + " %"; M.T(ctx, tx, x, py + rr + 15, {s:si < 2 ? 17 : mob ? 13.5 : 15.5, st:s ? "b" : "", c:s ? CB[si] : "EN", a:"center"}); G.p.push([i, x, py, rr]); });
      M.leg(ctx, W, H - 24, sel === 2 && !on ? [["k : mille", "GR"], ["M : million", "GR"]] : [["deux chiffres", "BL"], ["multiplicateur", "OR"], ["tolérance", "VE"]], mob ? 15 : 16); V.end();
      var ca = on && (t < 11 || t > 26.6); ro.set(0, ca ? "?" : fmtR(R)); ro.set(1, on && (t < 13.7 || t > 26.6) ? "?" : "± " + tl + " %"); ro.set(2, on && (t < 13.7 || t > 26.6) ? "?" : fmtR(lo) + " à " + fmtR(hi));
      nt(ca ? "On lit de gauche à droite, avec la bague or à droite." : "" + a + b + " × " + fois(m) + " = " + gr + (deux ? " = " + fmtR(R) : "") + "." + (a === 0 ? " En pratique, la première bague n'est jamais noire." : " La bague " + TOL[v[3]][0] + " annonce une valeur à " + tl + " % près."), ca ? "" : a === 0 ? "warn" : "ok"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c04-code-couleur> */

/* ---------- 4 · Lampe ou résistance : qui est ohmique ? (labo épuré : montage en dérivation + caractéristiques) ---------- */
function lampR(U){ return 1.2+10.8*Math.pow(U/6,0.45); }
SIM("p3-c04-lampe-resistance", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*1.04); }, function(w){ return Math.round(w*1.52); });
  /* studio : écrans des ampèremètres comme les afficheurs (noir-vert), bouton du générateur en métal sombre à repère clair */
  S.studioDark(c, {"#2a313b":"#3a4658", "#e9f3ea":"#0d1b15", "#15301c":"#a6f0c0", "#6b7584":"#5a687e", "#2e3540":"#283242", "s:#fff":"#e8eef8"});
  function user(){ dm.stop(); }
  var U = k.slider("Tension appliquée",0,6,0.1,3,"V",user);
  var ro = k.readouts(["Résistance fixe 12 Ω : I","Lampe : I","Lampe : U / I"]);
  var dm = X.demo(k, function(){ U.set(0); st.tr=[]; });
  var nt = k.note("","");
  var st = {t:0, ph1:0, ph2:0, ax:null, knob:null, drag:null, dph:0, tr:[]};
  c.pointer(function(ty,p){
    if (ty==="down"){ st.drag=null; var kn=st.knob; if (kn && Math.hypot(p.x-kn[0],p.y-kn[1])<kn[2]+14){ st.drag={k:1,y:p.y,x:p.x,u:U.value}; user(); return; }
      var a=st.ax; if (a && p.x>a.L-10 && p.x<a.R+10 && p.y>a.T-10 && p.y<a.B+10){ st.drag={g:1}; user(); } }
    if ((ty==="down"||ty==="drag") && st.drag){ if (st.drag.g){ var a2=st.ax; U.set(Math.round(X.cl((a2.B-p.y)/(a2.B-a2.T)*6,0,6)*10)/10); }
      else U.set(Math.round(X.cl(st.drag.u+((st.drag.y-p.y)+(p.x-st.drag.x))/60,0,6)*10)/10); k.redraw(); }
    if (ty==="up") st.drag=null;
    if (ty==="move"){ var kn2=st.knob, a3=st.ax, on=(kn2&&Math.hypot(p.x-kn2[0],p.y-kn2[1])<kn2[2]+14)||(a3&&p.x>a3.L&&p.x<a3.R&&p.y>a3.T&&p.y<a3.B); c.cv.style.cursor=on?"pointer":"default"; } });
  var lp = k.loop(function(dt){ st.t+=dt;
    if (dm.on){ dm.t+=dt; var T0=dm.t%14.5, u = T0<1?0 : T0<2.5?(T0-1)/1.5*2 : T0<5.5?2 : T0<8.5?2+(T0-5.5)/3*4 : T0<11?6 : T0<14?6*(1-(T0-11)/3) : 0; st.dph = T0<1?0 : T0<2.5?1 : T0<5.5?2 : T0<8.5?1 : T0<11?3 : 4; if (T0<1) st.tr=[]; U.set(Math.round(u*10)/10); }
    var u2=U.value; if (!st.tr.some(function(v){ return Math.abs(v-u2)<0.05; })) st.tr.push(u2);
    st.ph1+=dt*(u2/12)*110; st.ph2+=dt*(u2>0?u2/lampR(u2):0)*110; k.redraw(); }); lp.play();
  /* ampoule à filament, sobre : centre du globe (x, y), rayon r, éclat g (0..1) */
  function bulb(ctx,x,y,r,g){ var hot=X.cl(g,0,1);
    if (hot>0.05){ var hg=ctx.createRadialGradient(x,y,0,x,y,r*(1.5+2*hot)); hg.addColorStop(0,"rgba(255,206,110,"+(0.5*hot+0.08)+")"); hg.addColorStop(1,"rgba(255,206,110,0)"); ctx.fillStyle=hg; ctx.beginPath(); ctx.arc(x,y,r*(1.5+2*hot),0,6.283); ctx.fill(); }
    var nb=r*0.52, by0=y+r*0.82, bh=r*0.5;
    for (var i=0;i<4;i++){ ctx.fillStyle=X.lg(ctx,x-nb/2,0,x+nb/2,0,[[0,"#8d939b"],[0.45,"#eef1f4"],[1,"#7a8089"]]); X.rr(ctx,x-nb/2-(i%2?0:1.2),by0+i*bh/4,nb+(i%2?0:2.4),bh/4+0.5,2); ctx.fill(); }
    ctx.save(); ctx.beginPath(); ctx.arc(x,y,r,Math.PI*0.7,Math.PI*2.3); ctx.lineTo(x+nb/2,by0+1); ctx.lineTo(x-nb/2,by0+1); ctx.closePath();
    var gg=ctx.createRadialGradient(x-r*0.35,y-r*0.4,r*0.05,x,y,r*1.1); gg.addColorStop(0,"rgba(255,255,255,.95)"); gg.addColorStop(0.65,hot>0.05?"rgba(255,238,196,"+(0.3+0.6*hot)+")":"rgba(226,234,243,.55)"); gg.addColorStop(1,hot>0.05?"rgba(255,206,130,"+(0.3+0.5*hot)+")":"rgba(180,196,212,.6)");
    ctx.fillStyle=gg; ctx.fill(); ctx.strokeStyle="rgba(90,105,125,.6)"; ctx.lineWidth=1.2; ctx.stroke(); ctx.restore();
    var fy=y-r*0.05, fw=r*0.6; ctx.strokeStyle="#6c737d"; ctx.lineWidth=1.1; ctx.beginPath(); ctx.moveTo(x-fw/2,fy); ctx.lineTo(x-nb*0.25,by0); ctx.moveTo(x+fw/2,fy); ctx.lineTo(x+nb*0.25,by0); ctx.stroke();
    var fc = hot<0.05?"#4a4f57": hot<0.35?"rgb("+Math.round(120+300*hot)+","+Math.round(50+60*hot)+",30)" : "rgb(255,"+Math.round(150+105*Math.min(1,(hot-0.35)/0.65))+","+Math.round(60+170*Math.max(0,(hot-0.5)/0.5))+")";
    ctx.strokeStyle=fc; ctx.lineWidth=1.6; ctx.beginPath(); for (var j=0;j<=40;j++){ var u=j/40, xx=x-fw/2+fw*u, yy=fy+Math.sin(u*Math.PI*12)*r*0.06; j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy); } ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,.7)"; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(x,y,r*0.76,3.6,4.3); ctx.stroke(); }
  function resistor(ctx,x,y,len,th){ ctx.save(); ctx.shadowColor="rgba(15,27,45,.15)"; ctx.shadowBlur=4; ctx.shadowOffsetY=1; ctx.fillStyle=X.lg(ctx,0,y-th/2,0,y+th/2,[[0,"#f1e2bf"],[0.5,"#e0c891"],[1,"#bc9b60"]]); X.rr(ctx,x-len/2,y-th/2,len,th,th*0.45); ctx.fill(); ctx.restore();
    [["#7b4a20",0.24],["#d1342b",0.38],["#161616",0.52],["#cda434",0.8]].forEach(function(b){ ctx.fillStyle=b[0]; ctx.fillRect(x-len/2+len*b[1]-th*0.13,y-th/2+1,th*0.26,th-2); }); }
  /* instrument à afficheur (générateur ou ampèremètre) : boîtier clair, écran, bornes */
  function meterBox(ctx,x,y,w,h,txt,o){ o=o||{}; X.shadow(ctx,x,y+h/2+3,w*0.5,4,0.18);
    ctx.fillStyle=X.lg(ctx,0,y-h/2,0,y+h/2,[[0,"#f4f6f9"],[1,"#d8dee6"]]); X.rr(ctx,x-w/2,y-h/2,w,h,7); ctx.fill(); ctx.strokeStyle="#b9c1cc"; ctx.lineWidth=1; ctx.stroke();
    var sh=o.sh||h-14; ctx.fillStyle="#2a313b"; X.rr(ctx,x-w/2+o.pad,y-h/2+7,w-2*o.pad,sh,4); ctx.fill(); ctx.fillStyle="#e9f3ea"; X.rr(ctx,x-w/2+o.pad+3,y-h/2+10,w-2*o.pad-6,sh-6,3); ctx.fill();
    var fs=X.fit(ctx,txt,o.s||16,w-2*o.pad-14,600); ctx.save(); ctx.font="600 "+fs+"px 'JetBrains Mono', ui-monospace, monospace"; ctx.fillStyle="#15301c"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(txt,x,y-h/2+7+sh/2+1); ctx.restore(); }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, u=U.value, Ir=u/12, Rl=lampR(Math.max(u,0.001)), Il=u>0?u/Rl:0;
    X.labBg(ctx,W,H);
    var hh = mob? 66 : 70;
    /* montage */
    var cy0 = hh+(mob?24:26), yR1 = cy0+(mob?74:82), yR2 = yR1+(mob?62:70), yBus = yR2+(mob?32:34);
    var gw = mob? 78 : 96, g0 = 12, gy0 = yR1-46, gh = yBus+10-gy0;
    var xJ = g0+gw+(mob?14:18), xE = W-14, aw = mob? 82 : 96, ah = 34, xA = mob? xJ+20+aw/2 : W*0.44, xD = mob? W-58 : W*0.78;
    /* générateur */
    X.shadow(ctx,g0+gw/2,gy0+gh+3,gw*0.5,4,0.18);
    ctx.fillStyle=X.lg(ctx,0,gy0,0,gy0+gh,[[0,"#f4f6f9"],[1,"#d4dbe3"]]); X.rr(ctx,g0,gy0,gw,gh,9); ctx.fill(); ctx.strokeStyle="#b9c1cc"; ctx.lineWidth=1; ctx.stroke();
    X.lcd(ctx,X.fx(u,2)+" V",g0+gw/2,gy0+24,gw-14,32,{s:mob?15:17});
    X.T(ctx,"générateur",g0+gw/2,gy0-10,{s:11,w:700,c:C.muted});
    var kx=g0+gw*0.4, ky=(gy0+42+gy0+gh)/2, kr=Math.min(gw*0.19,16);
    ctx.fillStyle="#cfd5dd"; ctx.beginPath(); ctx.arc(kx,ky,kr*1.2,0,6.283); ctx.fill();
    var gk=ctx.createRadialGradient(kx-kr*0.3,ky-kr*0.3,1,kx,ky,kr); gk.addColorStop(0,"#6b7584"); gk.addColorStop(1,"#2e3540"); ctx.fillStyle=gk; ctx.beginPath(); ctx.arc(kx,ky,kr,0,6.283); ctx.fill();
    var an=-2.4+4.8*u/6; ctx.strokeStyle="#fff"; ctx.lineWidth=2.4; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(kx+Math.sin(an)*kr*0.3,ky-Math.cos(an)*kr*0.3); ctx.lineTo(kx+Math.sin(an)*kr*0.85,ky-Math.cos(an)*kr*0.85); ctx.stroke();
    if (!dm.on){ var pul=0.5+0.5*Math.sin(st.t*4); ctx.strokeStyle="rgba(31,95,168,"+(0.2+0.35*pul)+")"; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(kx,ky,kr+6,0,6.283); ctx.stroke(); }
    st.knob=[kx,ky,kr];
    var tP=[g0+gw-12,yR1], tM=[g0+gw-12,yBus];
    /* fils (à angles droits) */
    var pT=[tP,[xJ,yR1]], pL=[[xJ,yR1],[xA-aw/2,yR1]], pL2=[[xA+aw/2,yR1],[xD-22,yR1]], pL3=[[xD+22,yR1],[xE,yR1],[xE,yR2]], pR=[[xJ,yR1],[xJ,yR2],[xA-aw/2,yR2]], pR2=[[xA+aw/2,yR2],[xD-26,yR2]], pR3=[[xD+26,yR2],[xE,yR2]], pB=[[xE,yR2],[xE,yBus],tM];
    [pT,pL,pL2,pL3,pR,pR2,pR3,pB].forEach(function(p){ X.wire(ctx,p,C.line,2.4); });
    [[xJ,yR1],[xE,yR2]].forEach(function(p){ ctx.fillStyle=C.line; ctx.beginPath(); ctx.arc(p[0],p[1],3.8,0,6.283); ctx.fill(); });
    if (u>0){ var dc="#e9a21b"; X.dots(ctx,pT,st.ph1+st.ph2,dc,16,2.4); X.dots(ctx,pB,st.ph1+st.ph2,dc,16,2.4); [pL,pL2,pL3].forEach(function(p){ X.dots(ctx,p,st.ph2,dc,16,2.4); }); [pR,pR2,pR3].forEach(function(p){ X.dots(ctx,p,st.ph1,dc,16,2.4); }); }
    [[tP,"#c0321d","+"],[tM,"#20252d","−"]].forEach(function(q){ ctx.fillStyle="#2a3038"; ctx.beginPath(); ctx.arc(q[0][0],q[0][1],6,0,6.283); ctx.fill(); ctx.fillStyle=q[1]; ctx.beginPath(); ctx.arc(q[0][0],q[0][1],3.8,0,6.283); ctx.fill(); X.T(ctx,q[2],q[0][0]+10,q[0][1]-11,{s:14,w:800,c:q[1]}); });
    /* ampèremètres */
    meterBox(ctx,xA,yR1,aw,ah,X.fx(Il,3)+" A",{pad:8,s:mob?14:16}); meterBox(ctx,xA,yR2,aw,ah,X.fx(Ir,3)+" A",{pad:8,s:mob?14:16});
    X.T(ctx,"ampèremètre",xA,yR1-ah/2-10,{s:11,w:700,c:C.muted}); X.T(ctx,"ampèremètre",xA,yR2-ah/2-10,{s:11,w:700,c:C.muted});
    /* lampe sur sa douille, résistance */
    var glow=X.cl(Math.pow(u/6,1.25),0,1), br = mob? 22 : 26;
    ctx.fillStyle=X.lg(ctx,0,yR1-8,0,yR1+8,[[0,"#59616d"],[1,"#2e343d"]]); X.rr(ctx,xD-22,yR1-7,44,14,4); ctx.fill();
    bulb(ctx,xD,yR1-7-br*1.36,br,glow);
    resistor(ctx,xD,yR2,52,mob?14:15);
    X.T(ctx,"lampe",xD-br-8,yR1-br*1.5,{s:12,w:800,c:"#8a3a14",a:"right"});
    X.T(ctx,"12 Ω",xD,yR2+18,{s:12,w:800,c:C.blue});
    /* caractéristiques U = f(I), tracées pendant que la tension varie */
    var gx0=10, gy0b=yBus+(mob?30:28), gwd=W-20, ghh=H-gy0b-10;
    X.panel(ctx,gx0,gy0b,gwd,ghh,"caractéristiques U = f(I)");
    var a={L:gx0+38,R:gx0+gwd-16,T:gy0b+36,B:gy0b+ghh-26}; st.ax=a;
    var G=X.axes(ctx,a,{xmax:0.6,ymax:6,xs:0.1,ys:1,xlab:0.2,ylab:2,xd:1,yl:"U (V)",xl:"I (A)"});
    ctx.save(); ctx.beginPath(); ctx.rect(a.L,a.T-4,a.R-a.L,a.B-a.T+4); ctx.clip(); ctx.lineCap="round"; ctx.lineJoin="round";
    ctx.setLineDash([3,5]); ctx.lineWidth=1.3; ctx.strokeStyle="rgba(31,95,168,.35)"; ctx.beginPath(); ctx.moveTo(G.X(0),G.Y(0)); ctx.lineTo(G.X(0.5),G.Y(6)); ctx.stroke();
    ctx.strokeStyle="rgba(194,84,28,.35)"; ctx.beginPath(); for (var uu=0;uu<=6.001;uu+=0.1){ var ii=uu/lampR(Math.max(uu,0.001)); uu?ctx.lineTo(G.X(ii),G.Y(uu)):ctx.moveTo(G.X(ii),G.Y(uu)); } ctx.stroke(); ctx.setLineDash([]);
    var umax=st.tr.length?Math.max.apply(null,st.tr):0;
    if (umax>0){ ctx.lineWidth=2.8; ctx.strokeStyle=C.blue; ctx.beginPath(); ctx.moveTo(G.X(0),G.Y(0)); ctx.lineTo(G.X(umax/12),G.Y(umax)); ctx.stroke();
      ctx.strokeStyle="#c2541c"; ctx.beginPath(); for (uu=0;uu<=umax+1e-6;uu+=0.05){ var i2=uu/lampR(Math.max(uu,0.001)); uu?ctx.lineTo(G.X(i2),G.Y(uu)):ctx.moveTo(G.X(i2),G.Y(uu)); } ctx.stroke(); }
    ctx.restore();
    if (u>0){ ctx.save(); ctx.setLineDash([3,3]); ctx.strokeStyle="rgba(38,48,61,.45)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(a.L,G.Y(u)); ctx.lineTo(G.X(Math.max(Il,Ir)),G.Y(u)); ctx.moveTo(G.X(Il),G.Y(u)); ctx.lineTo(G.X(Il),a.B); ctx.moveTo(G.X(Ir),G.Y(u)); ctx.lineTo(G.X(Ir),a.B); ctx.stroke(); ctx.restore(); }
    X.ball(ctx,G.X(Il),G.Y(u),6,"#d0612a",{stroke:"#fff",lw:1.5,flat:true}); X.ball(ctx,G.X(Ir),G.Y(u),6,C.blue,{stroke:"#fff",lw:1.5,flat:true});
    X.T(ctx,"résistance : droite",G.X(0.02),G.Y(5.2),{s:13,w:800,c:C.blue,a:"left",halo:true});
    X.T(ctx,"lampe : courbe",G.X(0.585),G.Y(1.3),{s:13,w:800,c:"#a3461a",a:"right",halo:true});
    if (!dm.on && !mob) X.T(ctx,"tourne le bouton ou glisse sur le graphique",gx0+gwd-12,gy0b+15,{s:11,w:600,c:C.muted,a:"right"});
    /* en-tête */
    var sub = dm.on ? (st.dph===2 ? "à 2 V : la lampe vaut "+X.fx(lampR(2),1)+" Ω, la résistance 12 Ω" : st.dph===3 ? "à 6 V : la lampe vaut 12 Ω, son rapport U/I a changé" : st.dph===4 ? "retour à 0 V" : "la tension monte : le filament chauffe") : (u>0 ? "la droite : rapport constant ; la courbe : rapport qui change" : "tension nulle : aucun courant");
    X.head(ctx,10,8,W-20,hh,"lampe : "+(u>0?X.fx(Rl,1)+" Ω":"—"),sub,{right:["résistance : 12 Ω",C.blue],s:mob?22:26,c:"#a3461a",rs:mob?14:17});
    ro.set(0,F(Ir*1000,0)+" mA"); ro.set(1,F(Il*1000,0)+" mA"); ro.set(2,u>0?X.fx(Rl,1)+" Ω":"—");
    nt.set(u>0?"À "+F(u,1)+" V : la résistance fixe vaut toujours 12 Ω ; la lampe vaut <b>"+X.fx(Rl,1)+" Ω</b> : plus la tension est grande, plus le filament est chaud et plus sa résistance est grande. (Modèle simplifié de lampe 6 V.)":"Tension nulle : aucun courant, le filament est froid. Monte la tension.","ok");
  });
});

})();
