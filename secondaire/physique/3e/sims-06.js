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
/* Chapitre 6 · Puissance, énergie et sécurité */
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
/* flèche de force : de (x,y) vers (x2,y2), avec étiquette */
function fArrow(c,x,y,x2,y2,col,txt,o){ o=o||{}; if(Math.hypot(x2-x,y2-y)<3) return; D.arrow(c,x,y,x2,y2,col,o.w||3.4); if(txt){ var a=Math.atan2(y2-y,x2-x); chip(c,txt,x2+Math.cos(a)*(o.dx==null?16:o.dx),y2+Math.sin(a)*(o.dy==null?12:o.dy),col,{size:o.size}); } }
function grad(c,x,y,w,h,a,b){ var g=c.ctx, gr=g.createLinearGradient(0,y,0,y+h); gr.addColorStop(0,a); gr.addColorStop(1,b); g.fillStyle=gr; g.fillRect(x,y,w,h); }
function spring(c,x,y0,y1,n,amp,col,lw){ var g=c.ctx; g.save(); g.strokeStyle=col||"#5d6b82"; g.lineWidth=lw||2.4; g.lineJoin="round"; g.lineCap="round"; g.beginPath(); g.moveTo(x,y0); var s=y1-y0; g.lineTo(x,y0+s*0.08);
  for(var i=0;i<n*2;i++){ var t=0.08+0.84*(i+0.5)/(n*2); g.lineTo(x+(i%2?-amp:amp),y0+s*t); } g.lineTo(x,y0+s*0.92); g.lineTo(x,y1); g.stroke(); g.restore(); }

var META={};
META["p3-c06-facture"]={
  id:"p3-c06-facture", ch:"c06", tag:"Classique",
  titre:"Du watt au kWh : calcule ta facture d'électricité",
  resume:"Règle le temps d'utilisation de chaque appareil : lis l'énergie du mois et le coût.",
  but:"Une journée défile heure par heure : chaque ligne montre quand un appareil fonctionne, et le compteur affiche la puissance appelée. Règle la durée d'utilisation de chaque appareil (curseurs, ou glisse le long de sa ligne). Observe quels appareils pèsent le plus sur l'énergie du mois et sur la facture.",
  aRetenir:"Énergie E = P × t. Avec P en kW et t en h, E s'exprime en kWh (1 kWh = 1 kW pendant 1 h = 3,6 MJ). Un appareil puissant utilisé peu de temps peut consommer autant qu'un petit appareil utilisé longtemps.",
  piege:"Le watt est une puissance (un rythme) ; le kWh est une énergie (une quantité) : le compteur mesure des kWh, pas des kW. Prix du kWh réglable : valeur d'exemple, à vérifier sur ta facture."};
META["p3-c06-disjoncteur"]={
  id:"p3-c06-disjoncteur", ch:"c06", tag:"Sécurité",
  titre:"Surcharge d'une prise : le disjoncteur déclenche",
  resume:"Branche des appareils sur une multiprise : l'intensité dans le câble monte, et au-delà du calibre le disjoncteur coupe.",
  but:"Clique un appareil pour brancher ou débrancher sa fiche sur la multiprise (ou utilise les cases). Lis l'intensité dans le câble sur le cadran et compare-la au calibre du disjoncteur. En cas de surcharge, le bilame chauffe et se courbe pendant quelques secondes, puis le levier bascule : débranche un appareil et clique le levier pour réarmer.",
  aRetenir:"Les appareils branchés sur une multiprise sont en dérivation sous 230 V : leurs intensités s'additionnent, I = P / U pour chacun. Un circuit protégé par un disjoncteur de 16 A supporte au maximum 230 × 16 = 3 680 W. Au-delà, le disjoncteur coupe pour éviter un échauffement dangereux des fils.",
  piege:"Une multiprise n'augmente pas le courant disponible : sur une multiprise ou sur plusieurs prises d'un même circuit, l'intensité totale est la même. Ne jamais remplacer un fusible par un calibre plus grand ou par un fil : les câbles chaufferaient sans protection. (Temps de coupure accéléré dans la simulation.)"};
META["p3-c06-terre"]={
  id:"p3-c06-terre", ch:"c06", tag:"Pour aller plus loin",
  titre:"Défaut d'isolement : terre et différentiel",
  resume:"Un fil de phase touche le boîtier métallique d'un appareil : que se passe-t-il selon la protection ?",
  but:"Sur le schéma, un défaut d'isolement met le boîtier métallique d'un appareil sous tension. Relie ou non le boîtier à la terre, fais-le toucher ou non par une personne (clique les interrupteurs), ajoute le disjoncteur différentiel 30 mA (clique-le). Suis le courant de défaut : tension du boîtier, courant dans le corps, déclenchement.",
  aRetenir:"Le fil de terre relie le boîtier au sol : en cas de défaut, un courant de fuite s'écoule par la terre et le disjoncteur différentiel (30 mA), qui compare le courant de la phase à celui du neutre, le détecte et coupe en moins de 0,3 s. Avec une prise de terre ordinaire (quelques dizaines d'ohms), ni fusible ni disjoncteur classique ne déclenchent : seul le différentiel protège. Plus de 30 mA dans le corps humain est dangereux.",
  piege:"Le fil de terre seul ne coupe pas l'alimentation : le boîtier peut rester dangereusement sous tension. Un fusible ou disjoncteur classique (16 A) ne protège pas des personnes : une fuite de 0,1 A ne le fait pas déclencher. (Modèle simplifié d'une installation domestique ; valeurs d'ordre de grandeur.)"};
/* ---------- 1 · Compteur et facture (schéma 2D plat : la journée heure par heure, E = P × t) ---------- */
var APP=[["Ampoule LED",9,5,"#f4c542"],["Ampoule à incandescence",60,0,"#e8a33a"],["Télévision",100,3,"#6a7a95"],["Ordinateur portable",50,4,"#5b8dd6"],["Bouilloire",2000,0.3,"#c0321d"],["Sèche-cheveux",1800,0.1,"#c43a7a"]];
var APPS=[18,19,19.5,14,7.5,7.1];   /* heure de mise en marche (dessin de la journée) */
var APPN=["LED","incandescence","télévision","ordinateur","bouilloire","sèche-cheveux"], APPK=["LED","incand.","TV","PC","bouilloire","sèche-ch."];
var APPC=["#d9a520","#d9822b","#5b6f93","#4f86c9","#c0392b","#b0457e"];
SIM("p3-c06-facture", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*0.95); }, function(w){ return Math.round(w*1.42); });
  var st = {t:0, h:7.1, sel:5, rows:null, drag:null, eday:0, cmp:0, hold:0, big:false};
  var sl = APP.map(function(a,i){ return k.slider(a[0]+" ("+F(a[1],0)+" W)", 0, a[1]>=1000?3:12, a[1]>=1000?0.1:0.5, a[2], "h/jour", function(){ dm.stop(); st.sel=i; }); });
  var pr = k.slider("Prix du kWh (exemple)", 0.15, 0.50, 0.01, 0.30, "€", function(){ dm.stop(); });
  var ro = k.readouts(["Énergie par mois","Coût par mois"]);
  var dm = X.demo(k, function(){ st.h=7.1; st.eday=0; st.cmp=0; st.hold=0; st.big=false; });
  var nt = k.note("","");
  function onAt(i,h){ var d=sl[i].value; if (d<=0) return false; var x=((h-APPS[i])%24+24)%24; return x<d; }
  function power(h){ var p=0; for (var i=0;i<APP.length;i++) if (onAt(i,h)) p+=APP[i][1]; return p; }
  function stepDur(i){ return APP[i][1]>=1000?0.1:0.5; }
  function maxDur(i){ return APP[i][1]>=1000?3:12; }
  function rowAt(p){ var R=st.rows; if (!R) return -1; for (var i=0;i<R.y.length;i++) if (p.y>R.y[i]-R.h/2 && p.y<R.y[i]+R.h/2 && p.x>4 && p.x<R.x1+8) return i; return -1; }
  function setFromX(i,x){ var R=st.rows, d=(x-R.x0)/(R.x1-R.x0)*24-APPS[i]; if (d<0) d+=24; var s=stepDur(i); sl[i].set(Math.round(X.cl(d,0,maxDur(i))/s)*s); }
  c.pointer(function(ty,p){
    if (ty==="down"){ var i=rowAt(p); if (i>=0){ dm.stop(); st.cmp=0; st.sel=i; if (p.x>st.rows.x0){ st.drag={i:i}; setFromX(i,p.x); } k.redraw(); } }
    else if (ty==="drag" && st.drag){ setFromX(st.drag.i,p.x); k.redraw(); }
    else if (ty==="up") st.drag=null;
    if (ty==="move"){ var j=rowAt(p); c.cv.style.cursor=j>=0?(p.x>st.rows.x0?"ew-resize":"pointer"):"default"; } });
  var lp = k.loop(function(dt){ st.t+=dt;
    if (st.cmp>0){ st.cmp-=dt; if (st.cmp<=0){ st.h=7.1; st.eday=0; } k.redraw(); return; }
    var P=power(st.h);
    if (dm.on){ /* démo : on saute les heures sans consommation (le compteur ne reste jamais à 0 W) ; arrêt de 1 s au début d'un gros appareil */
      if (P===0){ var dmin=99; for (var j=0;j<APP.length;j++) if (sl[j].value>0){ var dd=((APPS[j]-st.h)%24+24)%24; if (dd<dmin) dmin=dd; } if (st.h+dmin>=24 || dmin===99){ st.cmp=4; st.h=23.99; k.redraw(); return; } st.h+=dmin+1e-4; P=power(st.h); }
      var big=P>1000; if (big && !st.big) st.hold=1; st.big=big; if (st.hold>0){ st.hold-=dt; k.redraw(); return; } }
    var rate=P>1000?0.15:P===0?3:1; /* 24 h en 24 s ; ralenti quand un gros appareil marche, accéléré ×3 quand rien ne consomme */
    var nh=st.h+dt*rate; if (nh>=24){ nh-=24; if (dm.on){ st.cmp=4; st.h=23.99; k.redraw(); return; } st.eday=0; } st.eday+=P*(dt*rate)/1000; st.h=nh;
    if (dm.on){ var best=-1, bp=0; for (var i=0;i<APP.length;i++) if (onAt(i,st.h) && APP[i][1]>bp){ bp=APP[i][1]; best=i; } if (best>=0) st.sel=best; }
    k.redraw(); }); lp.play();
  /* pictogrammes plats (taille s, centre x, y) */
  function icon(ctx,i,x,y,s,on){ var col=on?APPC[i]:"#8a94a1", fill=on?X.sh(APPC[i],0.75):"#fff"; ctx.save(); ctx.strokeStyle=col; ctx.fillStyle=fill; ctx.lineWidth=1.8; ctx.lineJoin="round"; ctx.lineCap="round";
    if (i<=1){ ctx.beginPath(); ctx.arc(x,y-s*0.12,s*0.32,Math.PI*0.78,Math.PI*2.22); ctx.lineTo(x+s*0.14,y+s*0.3); ctx.lineTo(x-s*0.14,y+s*0.3); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x-s*0.13,y+s*0.4); ctx.lineTo(x+s*0.13,y+s*0.4); ctx.stroke();
      if (i===1){ ctx.beginPath(); ctx.moveTo(x-s*0.12,y-s*0.08); for (var j=1;j<=6;j++) ctx.lineTo(x-s*0.12+j*s*0.04,y-s*0.08+(j%2?-s*0.06:0)); ctx.stroke(); } else { ctx.beginPath(); ctx.moveTo(x-s*0.1,y-s*0.1); ctx.lineTo(x+s*0.1,y-s*0.1); ctx.stroke(); } }
    else if (i===2){ X.rr(ctx,x-s*0.42,y-s*0.32,s*0.84,s*0.52,2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x,y+s*0.2); ctx.lineTo(x,y+s*0.34); ctx.moveTo(x-s*0.18,y+s*0.36); ctx.lineTo(x+s*0.18,y+s*0.36); ctx.stroke(); }
    else if (i===3){ X.rr(ctx,x-s*0.3,y-s*0.3,s*0.6,s*0.42,2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x-s*0.44,y+s*0.24); ctx.lineTo(x+s*0.44,y+s*0.24); ctx.lineTo(x+s*0.34,y+s*0.14); ctx.lineTo(x-s*0.34,y+s*0.14); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else if (i===4){ ctx.beginPath(); ctx.moveTo(x-s*0.28,y+s*0.34); ctx.lineTo(x-s*0.2,y-s*0.24); ctx.quadraticCurveTo(x,y-s*0.34,x+s*0.2,y-s*0.24); ctx.lineTo(x+s*0.28,y+s*0.34); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x+s*0.22,y-s*0.16); ctx.quadraticCurveTo(x+s*0.46,y-s*0.06,x+s*0.26,y+s*0.18); ctx.moveTo(x-s*0.22,y-s*0.14); ctx.lineTo(x-s*0.4,y-s*0.26); ctx.stroke(); }
    else { ctx.beginPath(); X.rr(ctx,x-s*0.36,y-s*0.28,s*0.56,s*0.3,s*0.15); ctx.fill(); ctx.stroke(); ctx.beginPath(); X.rr(ctx,x-s*0.18,y,s*0.15,s*0.38,3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x+s*0.2,y-s*0.24); ctx.lineTo(x+s*0.36,y-s*0.3); ctx.lineTo(x+s*0.36,y-s*0.02); ctx.lineTo(x+s*0.2,y-s*0.08); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.restore(); }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, h=st.h;
    var E=APP.map(function(a,i){ return a[1]*sl[i].value*30/1000; }), tot=E.reduce(function(a,b){return a+b;},0), cost=Math.round(tot*pr.value*100+1e-6)/100, P=power(h);
    var on=APP.map(function(a,i){ return onAt(i,h); }); if (st.cmp>0){ on=[true,true,false,false,false,false]; }
    X.flatBg(ctx,W,H);
    /* en-tête : énergie et coût du mois ; calcul de l'appareil choisi */
    var hh = mob? 66 : 70, i0=st.sel, a0=APP[i0];
    var sub = st.cmp>0 ? "LED : même lumière avec "+X.fx(60/9,1)+" fois moins d'énergie que l'incandescence" : APPN[i0]+" : "+X.fx(a0[1],0)+" W × "+F(sl[i0].value,1)+" h × 30 j = "+X.fx(E[i0],1)+" kWh";
    X.head(ctx,10,8,W-20,hh,X.fx(tot,2)+" kWh par mois",sub,{right:[X.fx(cost,2)+" €",C.red],s:mob?22:26});
    /* compteur : heure, puissance appelée, énergie du jour */
    var my = hh+(mob?40:38), hr=Math.floor(h), mn=Math.floor((h-hr)*60/10)*10, slow=P>1000;
    X.T(ctx,hr+" h "+(mn<10?"0":"")+mn,14,my,{s:mob?18:20,w:800,c:C.ink,a:"left"});
    X.T(ctx,slow?"ralenti":P===0?"accéléré":"",14,my+19,{s:11,w:700,c:C.muted,a:"left"});
    var lw = mob? 108 : 132, lxc = mob? W*0.52 : W/2; X.lcd(ctx,st.cmp>0?"9 W | 60 W":X.fx(P,0)+" W",lxc,my,lw,mob?34:36,{s:mob?17:19,c:P>1000&&st.cmp<=0?"#c0321d":"#15301c"});
    if (!mob) X.T(ctx,"puissance appelée",lxc-lw/2-8,my,{s:12,w:700,c:C.muted,a:"right"}); else X.T(ctx,"puissance appelée",lxc,my-25,{s:11,w:700,c:C.muted});
    X.T(ctx,X.fx(st.eday,2)+" kWh",W-14,my-7,{s:mob?14:15,w:800,c:C.ink,a:"right"}); X.T(ctx,"aujourd'hui",W-14,my+11,{s:11,w:700,c:C.muted,a:"right"});
    /* frise de la journée : une ligne par appareil */
    var lx0 = 10, x0 = mob? 104 : 150, vw = mob? 58 : 78, x1 = W-10-vw, gy0 = my+(mob?46:46), rh = mob? 40 : 40, yb = gy0+rh*APP.length;
    st.rows={x0:x0,x1:x1,h:rh,y:[]};
    function HX(t){ return x0+(x1-x0)*t/24; }
    /* fond : nuit / jour, graduations */
    ctx.fillStyle="#f3f5f9"; ctx.fillRect(x0,gy0-4,HX(7)-x0,yb-gy0+4); ctx.fillRect(HX(20),gy0-4,x1-HX(20),yb-gy0+4);
    ctx.strokeStyle=C.grid; ctx.lineWidth=1; ctx.beginPath(); for (var t=0;t<=24;t+=3){ ctx.moveTo(Math.round(HX(t))+0.5,gy0-4); ctx.lineTo(Math.round(HX(t))+0.5,yb); } ctx.stroke();
    for (t=0;t<=24;t+=6) X.T(ctx,t+" h",HX(t),yb+11,{s:11,w:600,c:C.muted});
    X.T(ctx,"par mois",x1+vw,gy0-4,{s:11,w:700,c:C.muted,a:"right"}); X.T(ctx,mob?"aire = énergie":"hauteur : puissance · largeur : durée · aire : énergie",x0,gy0-17,{s:11,w:700,c:C.muted,a:"left"});
    APP.forEach(function(a,i){ var y=gy0+rh*(i+0.5), d=sl[i].value, sel=i===st.sel, isOn=on[i]; st.rows.y.push(y);
      if (sel){ ctx.fillStyle=X.sh(APPC[i],0.9); X.rr(ctx,lx0-4,y-rh/2+2,W-12,rh-4,7); ctx.fill(); }
      icon(ctx,i,lx0+12,y,mob?22:24,isOn);
      var nm = mob? APPK[i] : APPN[i];
      X.T(ctx,nm,lx0+28,y-(mob?7:6),{s:12,w:isOn||sel?800:700,c:C.ink2,a:"left"}); X.T(ctx,X.fx(a[1],0)+" W",lx0+28,y+(mob?8:8),{s:11,w:600,c:C.muted,a:"left"});
      /* plage d'utilisation (sur 24 h, elle peut passer minuit) */
      /* bande : largeur = durée, hauteur = puissance (2 000 W = toute la ligne) : son aire est l'énergie */
      var yb0=y+rh/2-5, bh=Math.max(2,(rh-9)*a[1]/2000), s0=APPS[i], e0=s0+d;
      ctx.fillStyle="#d5dbe3"; ctx.fillRect(x0,yb0,x1-x0,1);
      if (d>0){ var segs=e0<=24?[[s0,e0]]:[[s0,24],[0,e0-24]]; segs.forEach(function(sg){ var xa=HX(sg[0]), xb=Math.max(HX(sg[1]),xa+2.5); ctx.fillStyle=isOn?APPC[i]:X.sh(APPC[i],0.3); ctx.fillRect(xa,yb0-bh,xb-xa,bh); });
        var xe=HX(e0>24?e0-24:e0); if (sel){ ctx.fillStyle="#fff"; ctx.strokeStyle=APPC[i]; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(Math.max(xe,HX(s0)+3),yb0,5,0,6.283); ctx.fill(); ctx.stroke(); } }
      var dl = d>0 ? F(d,1)+" h" : "0 h"; if (sel || d>0){ var dx=d>0?HX(Math.min(e0,24))+8:HX(s0)+8; if (dx+30>x1){ dx=HX(s0)-6; X.T(ctx,dl,dx,yb0-8,{s:11,w:700,c:C.muted,a:"right",halo:true}); } else X.T(ctx,dl,dx,yb0-8,{s:11,w:700,c:C.muted,a:"left",halo:true}); }
      /* énergie du mois et part du total */
      X.T(ctx,X.fx(E[i],E[i]<10?2:1)+" kWh",x1+vw,y,{s:12,w:800,c:isOn?APPC[i]:C.ink2,a:"right"});
    });
    /* curseur de l'heure */
    var hx=HX(h); ctx.save(); ctx.strokeStyle=C.ink; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(hx,gy0-6); ctx.lineTo(hx,yb); ctx.stroke(); ctx.fillStyle=C.ink; ctx.beginPath(); ctx.moveTo(hx,gy0-2); ctx.lineTo(hx-5,gy0-10); ctx.lineTo(hx+5,gy0-10); ctx.closePath(); ctx.fill(); ctx.restore();
    /* répartition du mois */
    var by=yb+(mob?30:28), bh2=30, bxa=10, bwa=W-20, leg=[];
    X.T(ctx,"ce mois (30 jours) : "+X.fx(tot,2)+" kWh × "+X.fx(pr.value,2)+" € = "+X.fx(cost,2)+" €",bxa,by,{s:12,w:700,c:C.ink2,a:"left"});
    var xx=bxa, sy0=by+10; ctx.fillStyle="#e9edf2"; X.rr(ctx,bxa,sy0,bwa,bh2,6); ctx.fill();
    ctx.save(); X.rr(ctx,bxa,sy0,bwa,bh2,6); ctx.clip();
    if (tot>0) APP.forEach(function(a,i){ var w=bwa*E[i]/tot; if (w<=0) return; ctx.fillStyle=APPC[i]; ctx.fillRect(xx,sy0,w,bh2); ctx.fillStyle="rgba(255,255,255,.8)"; ctx.fillRect(xx+w-1,sy0,1,bh2);
      var pc=F(E[i]/tot*100,0)+" %", t1=APPK[i]+" "+pc;
      if (X.tw(ctx,t1,11.5,800)+8<w) X.T(ctx,t1,xx+w/2,sy0+bh2/2+0.5,{s:11.5,w:800,c:"#fff"});
      else if (Math.max(X.tw(ctx,APPK[i],11,800),X.tw(ctx,pc,11,800))+6<w){ X.T(ctx,APPK[i],xx+w/2,sy0+bh2/2-6,{s:11,w:800,c:"#fff"}); X.T(ctx,pc,xx+w/2,sy0+bh2/2+7,{s:11,w:800,c:"#fff"}); }
      else leg.push([i,t1]); xx+=w; });
    ctx.restore();
    var ly=sy0+bh2+12, lxx=bxa; leg.forEach(function(q){ ctx.fillStyle=APPC[q[0]]; ctx.fillRect(lxx,ly-5,10,10); lxx+=14+X.T(ctx,q[1],lxx+14,ly,{s:11,w:700,c:C.ink2,a:"left"})+12; });
    if (leg.length) sy0+=16;
    if (!dm.on && sy0+bh2+16<H) X.T(ctx,"glisse le long d'une ligne pour régler la durée",W/2,sy0+bh2+14,{s:12,w:600,c:C.muted});
    ro.set(0,X.fx(tot,2)+" kWh"); ro.set(1,X.fx(cost,2)+" €");
    var im=E.indexOf(Math.max.apply(null,E));
    nt.set(tot>0?"E = P × t : "+APPN[i0]+" : "+F(a0[1]/1000,3)+" kW × "+F(sl[i0].value,1)+" h × 30 = <b>"+X.fx(E[i0],1)+" kWh</b>, soit "+X.fx(Math.round(E[i0]*pr.value*100+1e-6)/100,2)+" €. Total : <b>"+X.fx(tot,2)+" kWh</b> → "+X.fx(tot,2)+" × "+X.fx(pr.value,2)+" € ≈ <b>"+X.fx(cost,2)+" €</b>. Plus gros poste : "+APPN[im]+" ("+F(E[im]/tot*100,0)+" %).":"Règle au moins une durée.","ok");
  });
});

/* ---------- 2 · Disjoncteur : clique les appareils ---------- */
var APP2=[["Lampe",60,"#f4c542"],["Téléviseur",120,"#6a7a95"],["Aspirateur",1000,"#2f7fd1"],["Bouilloire",2200,"#c0321d"],["Radiateur",2000,"#e07a1f"],["Four",2500,"#8b5cf6"]];
SIM("p3-c06-disjoncteur", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*1.02); }, function(w){ return Math.round(w*1.5); });
  S.studioDark(c, {"#5b636e":"#55606f", "#20262d":"#2a313b", "#353c46":"#0d1117", "#e3e7ec":"#2c3646", "#fbfcfd":"#3a4657", "#d5dae1":"#253041", "s:#b3bcc8":"#55657c"});   /* studio : module en plastique sombre, levier gris */
  function user(){ dm.stop(); }
  var tg = APP2.map(function(a,i){ return k.toggle(a[0]+" ("+F(a[1],0)+" W)", i<2, function(){ user(); }); });
  var cal = k.seg("Calibre du disjoncteur", [["10","10 A"],["16","16 A"],["20","20 A"]], "16", user);
  var ro = k.readouts(["Puissance totale","Intensité totale","Seuil de coupure"]);
  k.button("Réarmer le disjoncteur", function(){ user(); rearm(); }, true);
  var dm = X.demo(k, function(){ st.seq=-1; st.tripped=false; st.heat=0; });
  var nt = k.note("","");
  var st = {t:0, heat:0, tripped:false, tripI:0, tripC:16, lev:0, needle:0, plug:APP2.map(function(a,i){ return i<2?1:0; }), phc:0, pha:[0,0,0,0,0,0], seq:-1, rows:[], lever:null};
  function rearm(){ st.tripped=false; st.heat=Math.min(st.heat,0.4); }
  function demand(){ var P=0; APP2.forEach(function(a,i){ if (tg[i].value) P+=a[1]; }); return P; }
  function inR(q,p){ return q && p.x>q[0]&&p.x<q[0]+q[2]&&p.y>q[1]&&p.y<q[1]+q[3]; }
  c.pointer(function(ty,p){
    if (ty==="down"){ if (inR(st.lever,p)){ user(); rearm(); k.redraw(); return; }
      for (var i=0;i<st.rows.length;i++) if (inR(st.rows[i],p)){ user(); tg[i].set(!tg[i].value); k.redraw(); return; } }
    if (ty==="move") c.cv.style.cursor=(inR(st.lever,p)||st.rows.some(function(r){ return inR(r,p); }))?"pointer":"default"; });
  /* démo : on branche les appareils un à un ; au-delà de 16 A le bilame chauffe (environ 2,5 s) puis le disjoncteur coupe */
  var PLAN=[[0,[1,1,0,0,0,0]],[2.5,[1,1,1,0,0,0]],[5,[1,1,1,1,0,0]],[7.5,[1,1,1,1,1,0]],[13,[1,1,0,1,0,0]],[14.2,"r"],[17.8,[1,1,0,0,0,0]]];
  var lp = k.loop(function(dt){ st.t+=dt;
    if (dm.on){ dm.t+=dt; var T0=dm.t%21, sq=-1; PLAN.forEach(function(q,i){ if (T0>=q[0]) sq=i; });
      if (sq!==st.seq){ st.seq=sq; cal.set("16"); var q=PLAN[sq][1]; if (q==="r") rearm(); else q.forEach(function(v,i){ tg[i].set(!!v); }); if (sq===0){ st.tripped=false; st.heat=0; } } }
    var I=demand()/230, Cc=+cal.value;
    if (!st.tripped){ if (I>Cc) st.heat+=dt*Math.min(0.5,0.3+(I/Cc-1)*0.2); else st.heat=Math.max(0,st.heat-dt*0.4); if (st.heat>=1){ st.tripped=true; st.heat=1; st.tripI=I; st.tripC=Cc; } }
    else st.heat=Math.max(0,st.heat-dt*0.2);
    st.lev+=X.cl((st.tripped?1:0)-st.lev,-dt*7,dt*7);
    var Ia=st.tripped?0:I; st.needle+=(Ia-st.needle)*Math.min(1,dt*6);
    st.phc+=dt*Ia*12; APP2.forEach(function(a,i){ st.plug[i]+=X.cl((tg[i].value?1:0)-st.plug[i],-dt*4,dt*4); st.pha[i]+=dt*(tg[i].value&&!st.tripped?a[1]/230:0)*12; });
    k.redraw(); }); lp.play();
  /* pictogrammes au trait (dessinés sur 24 unités) */
  function icon(ctx,i,x,y,s,col){ ctx.save(); ctx.translate(x,y); ctx.scale(s/24,s/24); ctx.strokeStyle=col; ctx.lineWidth=2; ctx.lineJoin="round"; ctx.lineCap="round"; ctx.beginPath();
    if (i===0){ ctx.arc(12,9,6,Math.PI*0.8,Math.PI*2.2); ctx.lineTo(14.5,17); ctx.lineTo(9.5,17); ctx.closePath(); ctx.moveTo(9.5,20); ctx.lineTo(14.5,20); }
    else if (i===1){ X.rr(ctx,2,4,20,13,2); ctx.moveTo(8,21); ctx.lineTo(16,21); ctx.moveTo(12,17); ctx.lineTo(12,21); }
    else if (i===2){ ctx.arc(9,16,5,0,6.283); ctx.moveTo(13,13); ctx.lineTo(20,3); ctx.moveTo(4,21); ctx.lineTo(14,21); }
    else if (i===3){ ctx.moveTo(6,8); ctx.lineTo(17,8); ctx.lineTo(18,21); ctx.lineTo(5,21); ctx.closePath(); ctx.moveTo(17,10); ctx.quadraticCurveTo(22,12,18,17); ctx.moveTo(9,5); ctx.lineTo(14,5); }
    else if (i===4){ for (var j=0;j<4;j++){ X.rr(ctx,3+j*5,4,4,15,1.5); } ctx.moveTo(4,22); ctx.lineTo(20,22); }
    else { X.rr(ctx,3,3,18,18,2); ctx.moveTo(6,8); ctx.lineTo(18,8); X.rr(ctx,6,11,12,7,1); }
    ctx.stroke(); ctx.restore(); }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, Cc=+cal.value, Pd=demand(), Ireq=Pd/230, I=st.tripped?0:Ireq, over=Ireq>Cc, near=Ireq>=0.8*Cc, fs=mob?12:14;
    var icol=over?C.red:near?"#c76a00":C.ink;
    X.labBg(ctx,W,H);
    var hh=mob?66:72, yA=8+hh+12, hA=mob?190:214, tw=Math.round(W*(mob?0.42:0.4)), tx=10;
    /* ---- tableau : disjoncteur modulaire sur son rail ---- */
    X.card(ctx,tx,yA,tw,hA); X.T(ctx,"disjoncteur "+Cc+" A",tx+tw/2,yA+17,{s:15,w:800,c:C.ink2});
    var mw=Math.min(tw*0.62,mob?84:124), mh=hA-52, mx=tx+(tw-mw)/2, my=yA+36;
    X.rail(ctx,tx+10,tx+tw-10,my+mh*0.42,mob?14:16);
    X.shadow(ctx,mx+mw/2,my+mh+3,mw*0.55,5,0.22);
    ctx.fillStyle=X.lg(ctx,mx,0,mx+mw,0,[[0,"#e3e7ec"],[0.5,"#fbfcfd"],[1,"#d5dae1"]]); X.rr(ctx,mx,my,mw,mh,7); ctx.fill(); ctx.strokeStyle="#b3bcc8"; ctx.lineWidth=1.2; ctx.stroke();
    [my+10].forEach(function(yy){ ctx.fillStyle="#9aa3ae"; ctx.beginPath(); ctx.arc(mx+mw/2,yy,5,0,6.283); ctx.fill(); ctx.strokeStyle="#6d7681"; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(mx+mw/2-3,yy); ctx.lineTo(mx+mw/2+3,yy); ctx.stroke(); });
    /* levier : en haut = en marche, en bas = coupé */
    var wx=mx+mw*0.24, ww=mw*0.52, wy=my+22, wh=mh*0.44; ctx.fillStyle="#353c46"; X.rr(ctx,wx,wy,ww,wh,5); ctx.fill();
    var lh=wh*0.5, ly=X.lerp(wy+3,wy+wh-3-lh,st.lev); ctx.fillStyle=X.lg(ctx,0,ly,0,ly+lh,[[0,"#5b636e"],[1,"#20262d"]]); X.rr(ctx,wx+3,ly,ww-6,lh,4); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.25)"; ctx.fillRect(wx+6,ly+3,ww-12,2);
    X.T(ctx,"I",mx+mw*0.12,wy+9,{s:13,w:800,c:C.ink2}); X.T(ctx,"O",mx+mw*0.12,wy+wh-9,{s:13,w:800,c:C.ink2});
    ctx.fillStyle=st.tripped?C.red:C.green; X.rr(ctx,mx+mw*0.8,wy+wh/2-7,mw*0.1,14,3); ctx.fill();
    if (st.tripped && !dm.on){ var pu=0.5+0.5*Math.sin(st.t*4); ctx.strokeStyle="rgba(200,64,46,"+(0.3+0.4*pu)+")"; ctx.lineWidth=2.4; X.rr(ctx,wx-5,wy-5,ww+10,wh+10,8); ctx.stroke(); }
    st.lever=[mx,wy-8,mw,wh+16];
    /* bilame : lame qui se courbe et rougit quand elle chauffe */
    var by=wy+wh+(mob?16:20), bx0=mx+10, bx1=mx+mw-10, ht=X.cl(st.heat,0,1), bc=ht<0.05?"#9aa3ae":"rgb("+Math.round(150+105*ht)+","+Math.round(150-90*ht)+","+Math.round(160-130*ht)+")";
    ctx.lineCap="round"; ctx.strokeStyle=bc; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(bx0,by); ctx.quadraticCurveTo((bx0+bx1)/2,by-ht*12,bx1,by-ht*16); ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,.5)"; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(bx0,by-1.5); ctx.quadraticCurveTo((bx0+bx1)/2,by-1.5-ht*12,bx1,by-1.5-ht*16); ctx.stroke();
    X.T(ctx,"bilame",mx+mw/2,by+14,{s:mob?12:13,w:800,c:ht>0.05?C.red:C.muted});
    /* ---- cadran de l'intensité ---- */
    var dx0=tx+tw+10, dw=W-10-dx0; X.card(ctx,dx0,yA,dw,hA); X.T(ctx,"intensité dans le câble",dx0+dw/2,yA+17,{s:mob?13:15,w:800,c:C.ink2});
    var Imax=Math.max(25,Cc*1.25), R=Math.min(dw/2-(mob?30:40),hA*0.45,hA-(mob?118:114)), cx=dx0+dw/2, cy=yA+hA-(mob?52:58);
    function ang(v){ return Math.PI*(1+X.cl(v/Imax,0,1)); }
    ctx.save(); ctx.lineWidth=mob?12:15; ctx.lineCap="butt";
    [[0,0.8*Cc,"#3a9b6e"],[0.8*Cc,Cc,"#e0a020"],[Cc,Imax,"#c8402e"]].forEach(function(z){ ctx.strokeStyle=z[2]; ctx.beginPath(); ctx.arc(cx,cy,R,ang(z[0]),ang(z[1])); ctx.stroke(); }); ctx.restore();
    for (var v=0;v<=Imax+1e-9;v+=5){ var a1=ang(v); ctx.strokeStyle=C.line; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(cx+Math.cos(a1)*(R+9),cy+Math.sin(a1)*(R+9)); ctx.lineTo(cx+Math.cos(a1)*(R+14),cy+Math.sin(a1)*(R+14)); ctx.stroke(); X.T(ctx,String(v),cx+Math.cos(a1)*(R+(mob?21:25)),cy+Math.sin(a1)*(R+(mob?21:25)),{s:mob?11:13,w:700,c:C.muted}); }
    var an=ang(st.needle); ctx.strokeStyle=C.ink; ctx.lineWidth=3.4; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(an)*(R-6),cy+Math.sin(an)*(R-6)); ctx.stroke(); ctx.fillStyle=C.ink; ctx.beginPath(); ctx.arc(cx,cy,6,0,6.283); ctx.fill();
    X.T(ctx,X.fx(I,1)+" A",cx,cy+(mob?24:28),{s:mob?20:24,w:800,c:st.tripped?C.muted:icol});
    /* ---- appareils et multiprise ---- */
    var r0=yA+hA+24, rH=(H-10-r0)/6, pw=mob?40:46, px=W-10-pw, cw=px-(mob?36:50)-10;
    ctx.save(); ctx.shadowColor="rgba(15,27,45,.16)"; ctx.shadowBlur=6; ctx.shadowOffsetY=2; ctx.fillStyle=X.lg(ctx,px,0,px+pw,0,[[0,"#f7f8fa"],[1,"#d9dee5"]]); X.rr(ctx,px,r0+4,pw,H-14-r0,8); ctx.fill(); ctx.restore(); ctx.strokeStyle="#b9c1cc"; ctx.lineWidth=1; X.rr(ctx,px,r0+4,pw,H-14-r0,8); ctx.stroke();
    /* câble arrondi du disjoncteur à la multiprise ; il vire à l'orangé (discret) quand il chauffe trop */
    var c0=[mx+mw/2,my+mh], c1=[px+pw/2,r0+4], hot=ht, cc=hot>0.05?"rgb("+Math.round(58+132*hot)+","+Math.round(64+50*hot)+","+Math.round(75-25*hot)+")":"#3a414b";
    var ym=yA+hA+12, cab=[c0,[c0[0],ym],[c1[0],ym],[c1[0],c1[1]+6]];
    function cpath(dx){ ctx.beginPath(); ctx.moveTo(cab[0][0]+dx,cab[0][1]); ctx.arcTo(cab[1][0]+dx,cab[1][1]+dx,cab[2][0],cab[2][1]+dx,12); ctx.arcTo(cab[2][0]+dx,cab[2][1]+dx,cab[3][0]+dx,cab[3][1],12); ctx.lineTo(cab[3][0]+dx,cab[3][1]); }
    ctx.lineCap="round"; ctx.lineJoin="round"; ctx.strokeStyle=cc; ctx.lineWidth=7; cpath(0); ctx.stroke(); ctx.strokeStyle="rgba(255,255,255,.25)"; ctx.lineWidth=1.6; cpath(-1.6); ctx.stroke();
    if (I>0) X.dots(ctx,cab,st.phc,EL.DOT,16,2.6);
    st.rows=[];
    APP2.forEach(function(a,i){ var y=r0+rH*(i+0.5), on=tg[i].value, pwd=on&&!st.tripped, u=X.ease(st.plug[i]), ia=a[1]/230;
      ctx.fillStyle="#e9ecf0"; ctx.beginPath(); ctx.arc(px+pw/2,y,pw*0.34,0,6.283); ctx.fill(); ctx.strokeStyle="#c3cad4"; ctx.stroke(); ctx.fillStyle="#3a414b"; [-1,1].forEach(function(s){ ctx.beginPath(); ctx.arc(px+pw/2+s*pw*0.13,y,2.2,0,6.283); ctx.fill(); });
      var fx=X.lerp(10+cw+12,px+pw/2-pw*0.34-8,u);
      ctx.strokeStyle="#3a414b"; ctx.lineWidth=2.4; ctx.beginPath(); ctx.moveTo(10+cw,y); ctx.quadraticCurveTo((10+cw+fx)/2,y+(1-u)*8+3,fx,y); ctx.stroke();
      ctx.fillStyle=X.lg(ctx,0,y-8,0,y+8,[[0,"#4a525d"],[1,"#262c34"]]); X.rr(ctx,fx-2,y-8,14,16,4); ctx.fill();
      if (pwd && u>0.98) X.dots(ctx,[[fx,y],[10+cw,y]],st.pha[i],EL.DOT,14,2.2);
      var chh=Math.min(rH-6,40); X.card(ctx,10,y-chh/2,cw,chh,{bd:"#cfd6df",bw:1,r:9});
      icon(ctx,i,18,y-15,30,pwd?C.ink2:"#a3abb5");
      X.T(ctx,a[0],56,y-(mob?0:0),{s:fs,w:800,c:pwd?C.ink:C.muted,a:"left"});
      if (!mob) X.T(ctx,X.fx(a[1],0)+" W",56+X.tw(ctx,a[0],fs,800)+10,y,{s:13,w:600,c:C.muted,a:"left"});
      var s2=!on?"débranché":st.tripped?"coupé":X.fx(ia,1)+" A"; X.T(ctx,s2,10+cw-10,y,{s:on&&!st.tripped?(mob?14:16):fs,w:800,c:!on?"#9aa3ae":st.tripped?C.red:ia>=8?"#b8432e":ia>=4?"#c76a00":C.ink2,a:"right"});
      st.rows.push([10,y-chh/2,cw+40,chh]); });
    /* ---- en-tête ---- */
    var big=st.tripped?"disjoncteur déclenché":"I = "+X.fx(Ireq,1)+" A";
    var sub=st.tripped?"il a coupé à "+X.fx(st.tripI,1)+" A > "+st.tripC+" A"+(dm.on?" : plus de courant":" ; débranche, puis clique le levier"):over?"surcharge : "+X.fx(Ireq,1)+" A > "+Cc+" A, le bilame chauffe":near?"proche du calibre : "+X.fx(Pd,0)+" W / 230 V = "+X.fx(Ireq,1)+" A":"I = P / U = "+X.fx(Pd,0)+" W / 230 V";
    X.head(ctx,10,8,W-20,hh,big,sub,{right:["calibre "+Cc+" A",over?C.red:C.ink2],s:mob?22:27,c:st.tripped?C.red:icol,rs:mob?15:18,ss:14,subc:over?"#9b2c1e":C.muted});
    ro.set(0,X.fx(Pd,0)+" W"); ro.set(1,X.fx(Ireq,1)+" A"); ro.set(2,X.fx(230*Cc,0)+" W");
    if (st.tripped) nt.set("<b>Surcharge :</b> "+X.fx(st.tripI,1)+" A &gt; "+st.tripC+" A, le bilame a chauffé et le disjoncteur a <b>coupé</b>. "+(Ireq>Cc?"Débranche des appareils (il reste "+X.fx(Ireq,1)+" A), puis réarme.":"Il reste "+X.fx(Ireq,1)+" A, sous le calibre : tu peux réarmer.")+" (Temps accéléré : un vrai disjoncteur met de quelques secondes à quelques minutes selon le dépassement.)","warn");
    else if (over) nt.set("<b>Surcharge !</b> "+X.fx(Ireq,1)+" A &gt; "+Cc+" A : les fils chauffent, le bilame se courbe, le disjoncteur va couper.","warn");
    else nt.set("I = P / U = "+X.fx(Pd,0)+" W / 230 V = <b>"+X.fx(Ireq,1)+" A</b>, inférieure à "+Cc+" A : le circuit fonctionne. Les appareils sont en dérivation : leurs intensités s'additionnent.","ok");
  });
});

/* ---------- 3 · Effet Joule : fil qui rougit, animé ---------- */
/* <v8 p3-c06-joule> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un fil de cuivre enroulé, une alimentation, un thermomètre ; le fil rougit, puis fond ; la température se trace dans la carte */
var Q = D.Q, H = 620, CI = "#1a5fa8", ROU = "#c8372d", CE = "#a85a00", TAU = 6.2832, nz = D.nz, MC = 0.010 * 385, TFU = 1085;
SFA.sim({
  id:"p3-c06-joule", ch:"c06", tag:"Chaleur",
  titre:"L'effet Joule : un fil qui chauffe",
  resume:"Le courant chauffe le fil : double l'intensité et la chaleur est multipliée par 4.",
  but:"Glisse la maquette pour la tourner. Tourne le bouton de l'alimentation (glisse-le vers le haut) pour régler l'intensité, puis tire le point de la courbe pour choisir la durée. À quel moment le fil rougit-il ? Quand fond-il ? Les grains jaunes montrent le sens du courant.",
  aRetenir:"Un courant dans un conducteur dégage de la chaleur : P = R·I² (effet Joule), E = R·I²·t. Doubler l'intensité multiplie la chaleur par 4. C'est utile (bouilloire, grille-pain) mais dangereux dans un câble trop fin ou surchargé.",
  piege:"La chaleur dépend du carré de I : 20 A chauffent 4 fois plus que 10 A, pas 2 fois. Modèle simplifié : fil de cuivre de 10 g, toute la chaleur reste dans le fil (aucune perte vers l'air) et sa résistance est supposée constante ; valable seulement quelques secondes.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), drag = null, ph = 0, tv = 10, av = 1;
    var I = k.slider("Intensité", 0, 20, 0.5, 10, "A", function(){ stop(); tv = 0; }), R = k.slider("Résistance du fil", 0.1, 5, 0.1, 1, "Ω", function(){ stop(); tv = 0; }), t = k.slider("Durée", 0, 60, 1, 10, "s", function(z){ stop(); t.set(z); tv = z; });
    var demo = D.demo(k, function(){ I.set(10); R.set(1); orb.remet(); drive(0); }), ro = k.readouts(["Puissance dissipée", "Chaleur reçue", "Température du fil"]), nt = D.note(k);
    function stop(){ if (demo.on){ I.set(Math.round(I.value * 2) / 2); t.set(10); } demo.stop(); }
    function drive(z){ var i = z < 11.9 ? 10 : z < 26.5 ? D.lerp(10, 20, D.ease(D.u(z, 11.9, 12.7))) : 10, q = z < 11.9 ? 10 * D.u(z, 0.8, 6.9) : z < 12.8 ? 0 : z < 26.5 ? 10 * D.u(z, 12.8, 17) : 0; I.set(i); t.set(q); tv = q; }
    var TI = [[0, "Pourquoi un fil électrique chauffe-t-il ?", null],
      [3.2, [["Le "], ["courant", CI], [" chauffe le fil"]], ["c'est l'effet Joule"]],
      [7, [["10 A pendant 10 s : "], ["280 °C", ROU]], ["le fil a reçu 1 000 J de chaleur"]],
      [11.9, "On double le courant", ["20 A, encore pendant 10 s"]],
      [17.1, [["Courant × 2 : "], ["chaleur × 4", ROU]], ["4 000 J au lieu de 1 000 J : 1 059 °C"]],
      [22, [["Le fil "], ["résiste", CE], [" : il chauffe"]], ["2 fois plus de courant, 4 fois plus de chaleur"]]];
    function calc(){ var P = R.value * I.value * I.value, E = P * tv, T = 20 + E / MC, f = T >= TFU, tf = P > 0 ? (TFU - 20) * MC / P : 1e9; return {P:P, E:f ? (TFU - 20) * MC : E, T:f ? TFU : T, f:f, tf:tf}; }
    /* ---- gestes : bouton de l'alimentation, point de la courbe, maquette ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 20 && p.y < A.B + 20 ? "t" : G.kn && Math.hypot(p.x - G.kn[0], p.y - G.kn[1]) < 26 ? "I" : null;
      if (orb.geste(type, p, h || drag || p.y > 424)) return; if (type === "move"){ c.cv.style.cursor = h === "t" ? "ew-resize" : h ? "ns-resize" : p.y < 424 ? "grab" : "default"; return; }
      if (type === "down" && h){ stop(); drag = {n:h, y:p.y, v:+I.value}; } if (drag && (type === "down" || type === "drag")){ if (drag.n === "t"){ t.set(D.clamp(Math.round(A.ix(p.x)), 0, 60)); tv = +t.value; } else if (type === "drag"){ var z = D.clamp(Math.round((drag.v + (drag.y - p.y) * 0.16) * 2) / 2, 0, 20); if (z !== +I.value){ I.set(z); tv = 0; } } } if (type === "up") drag = null; });
    /* ---- couleurs du fil selon la température ---- */
    var CT = [[20, "#c97a42"], [300, "#a65430"], [520, "#8a2f20"], [620, "#b32a18"], [760, "#e0431a"], [900, "#fb6418"], [1020, "#ff8a22"], [1085, "#ffb444"]];
    function teinte(T){ var i = 1; while (i < CT.length - 1 && CT[i][0] < T) i++; return D.mix(CT[i - 1][1], CT[i][1], D.clamp((T - CT[i - 1][0]) / (CT[i][0] - CT[i - 1][0]), 0, 1)); }
    /* ---- objets ---- */
    var HA = -0.72, HB = 0.82, HY = 0.33, HZ = 0.41, HR = 0.19, NT = 9, NS = NT * 22;
    function hel(u){ var z = u * NT * TAU + Math.PI / 2; return [HA + (HB - HA) * u, HY + HR * Math.cos(z), HZ + HR * Math.sin(z)]; }
    function bez(a, b, d, e, m){ var L = [], i; m = m || 16; for (i = 0; i <= m; i++){ var u = i / m, v = 1 - u; L.push([0, 1, 2].map(function(j){ return v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * d[j] + u * u * u * e[j]; })); } return L; }
    function cable(ctx, Y, P, col){ var e = Math.max(3, 0.042 * Y.S), L = P.map(function(p){ return Y.I(p[0], p[1], p[2]); }); D.line(ctx, L.map(function(p){ return [p[0] + 2, p[1] + 4]; }), "rgba(20,35,60,.16)", e); D.line(ctx, L, D.shade(col, -0.3), e); D.line(ctx, L.map(function(p){ return [p[0] - e * 0.12, p[1] - e * 0.16]; }), D.shade(col, 0.28), e * 0.4); }
    function flot(ctx, Y, P, al){ var L = P.map(function(p){ return Y.I(p[0], p[1], p[2]); }), pas = 18, d = ph % pas, i; for (i = 1; i < L.length; i++){ var l = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); while (d <= l && l > 0){ var x = D.lerp(L[i - 1][0], L[i][0], d / l), y = D.lerp(L[i - 1][1], L[i][1], d / l); D.disc(ctx, x, y, 3.5, "#8a5a00"); D.disc(ctx, x, y, 2.7, "#ffd23e"); d += pas; } d -= l; } }
    function appareil(ctx, Y, a, b, A, B, K, col, fn){ Y.ombre(ctx, a + A / 2 + 0.04, b + B / 2 + 0.06, A * 0.55, 0.24); Y.boite(ctx, a, b, 0, A, B, K, col); Y.plan(ctx, [a, b + B, K], [A, 0, 0], [0, 0, -K], function(x){ x.scale(1 / (200 * A), 1 / (200 * K)); fn(x, 200 * A, 200 * K); }); }
    function ecran(x, l, h, tx, col, he){ he = he || 36; x.fillStyle = "#1d2836"; D.rr(x, 7, 7, l - 14, h - 14, 6); x.fill(); x.fillStyle = "#0d2019"; D.rr(x, 12, 12, l - 24, he, 4); x.fill(); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = col; var s = 36; do { x.font = "800 " + s + "px Mulish, system-ui, sans-serif"; s--; } while (x.measureText(tx).width > l - 36 && s > 10); x.fillText(tx, l / 2, 13 + he / 2); }
    function support(ctx, Y, a){ Y.ombre(ctx, a, HY, 0.12, 0.24); Y.cyl(ctx, a, HY, 0.03, 0.095, 0.05, Y.n ? "#8fa5c4" : "#dfe6ee"); Y.cyl(ctx, a, HY, 0.08, 0.055, 0.36, Y.n ? "#9fb2cc" : "#f1f4f8"); [0.16, 0.25, 0.34].forEach(function(z){ Y.cyl(ctx, a, HY, z, 0.072, 0.025, Y.n ? "#9fb2cc" : "#e6ecf3"); }); Y.cyl(ctx, a, HY, 0.44, 0.06, 0.07, "#d2a84c"); Y.cyl(ctx, a, HY, 0.51, 0.032, 0.035, "#8a94a3"); }
    function bobine(ctx, Y, T, fond){ var w = 0.056 * Y.S, al = Math.PI / 4 + orb.a, ep = 0.6154797 + orb.e, sa = Math.sin(al) * Math.cos(ep), ca = Math.cos(al) * Math.cos(ep), se = Math.sin(ep), col = teinte(T), ch = D.clamp((T - 520) / 565, 0, 1), P = [], SEG = [], i; for (i = 0; i <= NS; i++) P.push(hel(i / NS)); var L = P.map(function(p){ return Y.I(p[0], p[1], p[2]); });
      function cut(i){ return fond && i > NS * 0.445 && i < NS * 0.56; }
      if (ch > 0.02) [[4.6, 0.10], [2.6, 0.20]].forEach(function(g){ var R0 = [], R1 = []; for (i = 0; i <= NS; i++) if (!cut(i)) (i < NS / 2 ? R0 : R1).push(L[i]); D.line(ctx, R0, D.rgba(ch > 0.6 ? "#ff8a2a" : "#ff4a1e", g[1] * (0.35 + ch)), w * g[0]); D.line(ctx, R1, D.rgba(ch > 0.6 ? "#ff8a2a" : "#ff4a1e", g[1] * (0.35 + ch)), w * g[0]); });
      /* demi-tours de devant et de derrière, du plus loin au plus près */
      var cur = null, sg = 0; for (i = 1; i <= NS; i++){ if (cut(i)){ cur = null; continue; } var p = P[i], q = (p[1] - HY) * ca + (p[2] - HZ) * se > 0 ? 1 : -1; if (!cur || q !== sg){ cur = {d:0, L:[]}; SEG.push(cur); sg = q; } cur.L.push(i); cur.d += p[0] * sa + p[1] * ca + p[2] * se; } SEG.sort(function(a, b){ return a.d / a.L.length - b.d / b.L.length; });
      SEG.forEach(function(g){ var Z = [L[g.L[0] - 1]].concat(g.L.map(function(i){ return L[i]; })); D.line(ctx, Z, D.shade(col, -0.5 * (1 - 0.62 * ch)), w); g.L.forEach(function(i){ var a = L[i - 1], b = L[i], p = P[i], av = (p[1] - HY) / HR * 0.7 + (p[2] - HZ) / HR * 0.7; ctx.lineCap = "round"; ctx.strokeStyle = D.shade(col, -0.20 + 0.19 * (av + 1) + 0.10 * ch); ctx.lineWidth = w * 0.64; ctx.beginPath(); ctx.moveTo(a[0] - w * 0.07, a[1] - w * 0.09); ctx.lineTo(b[0] - w * 0.07, b[1] - w * 0.09); ctx.stroke(); }); g.L.forEach(function(i){ var p = P[i], av = (p[1] - HY) / HR * 0.7 + (p[2] - HZ) / HR * 0.7; if (av < 0.5) return; var a = L[i - 1], b = L[i]; ctx.strokeStyle = "rgba(255,255,255," + 0.7 * (av - 0.5) + ")"; ctx.lineCap = "butt"; ctx.lineWidth = w * 0.2; ctx.beginPath(); ctx.moveTo(a[0] - w * 0.14, a[1] - w * 0.18); ctx.lineTo(b[0] - w * 0.14, b[1] - w * 0.18); ctx.stroke(); }); }); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, z = demo.t, h = D.titre(z, TI), dk = D.dk(ctx), e = calc(), Iv = +I.value, Rv = +R.value, tb = +t.value, stable = Math.abs(tv - tb) < 0.01, Ir = e.f ? 0 : Iv, T = e.T, aT = (e.f ? "fondu" : D.fx(T, 0) + " °C");
      ctx.save(); ctx.translate(-V.ox, 0); Q.fond(ctx, c.W / V.sc, c.H / V.sc); ctx.restore();
      if (on) Q.head(ctx, W, h[1], h[2], D.u(z, h[0], h[0] + 0.3)); else if (e.f) Q.head(ctx, W, [["Le fil fond", ROU], [" : plus de courant"]], ["le cuivre fond à 1 085 °C, ici après " + nz(e.tf, 1) + " s", "fusion à 1 085 °C, après " + nz(e.tf, 1) + " s"]); else if (!e.P) Q.head(ctx, W, "Pas de courant, pas de chaleur", ["le fil reste à 20 °C"]); else Q.head(ctx, W, [[D.fx(T, 0) + " °C", ROU], [" après " + nz(tv, stable ? 0 : 1) + " s"]], ["P = R·I² = " + nz(e.P, e.P < 9.95 ? 2 : 1) + " W : le fil a reçu " + nz(e.E, e.E < 99.5 ? 1 : 0) + " J", "il a reçu " + nz(e.E, e.E < 99.5 ? 1 : 0) + " J de chaleur"]);
      var SS = Math.min(W / 3.56, 131), A0 = -1.28, A1 = 1.28, B0 = -0.68, B1 = 0.70, Y = Q.cadre(SS, W * 0.5, mob ? 270 : 281, dk, orb, [[A0, B0, 0.56], [A1, B0, 0.5], [A1, B1, 0], [A0, B1, 0], [A0, B1, 0.3]], W, 84, 416), I3 = Y.I, ch = D.clamp((T - 520) / 565, 0, 1), bl = dk ? "#35507a" : "#4f78ab";
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ Y.socle(x, A0, A1, B0, B1, {sol:"beton", ep:0.14}); Y.boite(x, -0.72, 0.05, 0, 1.54, 0.56, 0.03, dk ? ["#4b5f80", "#31496d", "#263b5b"] : ["#f8fafc", "#d5dee8", "#c3cfdc"]); });
        if (ch > 0.02) Y.plan(ctx, [0.05, HY, 0.031], [0.92, 0, 0], [0, 0.34, 0], function(x){ var g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, "rgba(255,110,40," + 0.62 * ch + ")"); g.addColorStop(1, "rgba(255,110,40,0)"); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, TAU); x.fill(); });
        else Y.plan(ctx, [0.07, HY + 0.05, 0.031], [0.86, 0, 0], [0, 0.2, 0], function(x){ var g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, "rgba(30,45,70,.26)"); g.addColorStop(1, "rgba(30,45,70,0)"); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, TAU); x.fill(); });
        /* câbles posés : du + de l'alimentation au fil, puis retour au − */
        var p1 = [-0.98, -0.30, 0.10], p2 = [-0.62, -0.30, 0.10], C1 = bez(p1, [-1.06, -0.12, 0.02], [-1.10, 0.12, 0.05], [-0.84, HY, 0.47]), C2 = bez([0.94, HY, 0.47], [1.20, 0.05, 0.25], [1.10, -0.16, 0.03], [0.55, -0.15, 0.03]).concat(bez([0.55, -0.15, 0.03], [0.10, -0.14, 0.03], [-0.60, -0.10, 0.02], p2));
        cable(ctx, Y, C2, dk ? "#8ea3c0" : "#26344a"); if (Ir > 0) flot(ctx, Y, C2);
        var rt = 0.04 * Iv;
        Y.trie(ctx, [[-0.83, -0.62, function(){ appareil(ctx, Y, -1.22, -0.66, 0.80, 0.30, 0.52, bl, function(x, l, hh){ ecran(x, l, hh, D.fx(Ir, 1) + " A", "#7df0b0"); x.fillStyle = "#e9eef5"; x.beginPath(); x.arc(l / 2, 70, 15, 0, TAU); x.fill(); x.fillStyle = "#b6c3d3"; x.beginPath(); x.arc(l / 2, 71, 11, 0, TAU); x.fill(); var an = -2.3 + 4.6 * Iv / 20; x.strokeStyle = "#c8372d"; x.lineWidth = 3.6; x.lineCap = "round"; x.beginPath(); x.moveTo(l / 2 + 4 * Math.sin(an), 70 - 4 * Math.cos(an)); x.lineTo(l / 2 + 13 * Math.sin(an), 70 - 13 * Math.cos(an)); x.stroke(); [[28, "#d8433a", "+"], [l - 28, "#2b6fd0", "−"]].forEach(function(q){ x.fillStyle = q[1]; x.beginPath(); x.arc(q[0], 74, 11, 0, TAU); x.fill(); x.fillStyle = "#ffffff"; x.fillRect(q[0] - 6, 72.5, 12, 3); if (q[2] === "+") x.fillRect(q[0] - 1.5, 68, 3, 12); }); }); }],
          [0.66, -0.50, function(){ appareil(ctx, Y, 0.34, -0.64, 0.76, 0.26, 0.36, dk ? "#8a6428" : "#e5a73c", function(x, l, hh){ ecran(x, l, hh, aT, T > 520 ? "#ffb08a" : "#7df0b0", hh - 24); }); var q0 = hel(0.69), L = bez([0.70, -0.38, 0.06], [0.72, -0.20, 0.0], [0.45, 0.02, 0.9], [q0[0], HY, HZ + HR]); D.line(ctx, L.map(function(p){ return I3(p[0], p[1], p[2]); }), dk ? "#dbe6f4" : "#5f6f86", 2); }],
          [-0.84, HY, function(){ support(ctx, Y, -0.84); cable(ctx, Y, C1, "#d2382c"); if (Ir > 0) flot(ctx, Y, C1); }], [0.0, HY, function(){ bobine(ctx, Y, T, e.f); if (Ir > 0){ var L = [], i; for (i = 0; i <= NS; i++) L.push(hel(i / NS)); } }], [0.94, HY, function(){ support(ctx, Y, 0.94); }]]);
        [[-0.84, 0], [0.94, 1]].forEach(function(s){ var q = hel(s[1]), a = I3(s[0], HY, 0.47), b = I3(q[0], q[1], q[2]); D.line(ctx, [a, b], D.shade(teinte(T), -0.2), 0.056 * SS); });
        /* chaleur qui monte */
        var nh = e.P > 0 && !e.f ? D.clamp((T - 90) / 500, 0, 1) : 0, i; if (nh > 0) for (i = 0; i < 4 + 8 * nh; i++){ var q = hel(0.44 + 0.55 * ((i * 0.377 + 0.06) % 1)), w = (T0 * 0.45 + i * 0.31) % 1, b = I3(q[0], HY, HZ + HR + 0.05); ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * w) * (0.25 + 0.55 * nh); ctx.strokeStyle = ch > 0.3 ? "#ff5a2a" : "#e07a3f"; ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.beginPath(); for (var g = 0; g <= 9; g++) ctx[g ? "lineTo" : "moveTo"](b[0] + Math.sin(g * 0.85 + T0 * 3 + i) * SS * 0.025, b[1] - w * SS * 0.36 - g * SS * 0.02); ctx.stroke(); ctx.restore(); }
        if (e.f) for (i = 0; i < 5; i++){ var u = (T0 * 0.8 + i * 0.37) % 1, d0 = I3(0.05 + 0.05 * Math.sin(i * 2.3), HY, HZ - HR * 0.8 - u * u * 0.22); D.disc(ctx, d0[0], d0[1], SS * 0.020, "#ffc14d"); }
        G.kn = (function(){ return I3(-1.22 + 0.40, -0.36, 0.52 - 70 / 200); })(); });
      if (!on) D.appel(ctx, G.kn[0], G.kn[1], SS * 0.10, "#ffffff", T0);
      /* étiquette du fil */
      var q1 = hel(0.25), pt = I3(q1[0], HY + HR, HZ - HR * 0.5), fs = mob ? 13.5 : 15, et = e.f ? "fil fondu" : T > 950 ? "fil orange vif" : T > 700 ? "fil rouge vif" : T > 540 ? "le fil rougit" : "fil de cuivre"; Q.tag(ctx, pt[0] - (mob ? 20 : 34), pt[1] + (mob ? 54 : 66), [[et, T > 540 ? ROU : null, fs]], pt[0], pt[1] + 4, W); if (!SFA.studio) orb.conseil(ctx, 96, 411, T0);
      /* carte : calcul, puis température au cours du temps */
      var x0 = 14, y0 = 430, w0 = W - 28, s1 = mob ? 15 : 17, yt = y0 + 24; Q.carte(ctx, x0, y0, w0, H - y0 - 14); var fini = on ? (z >= 7 && z < 11.9) || (z >= 17.1 && z < 26.5) : stable, Et = nz(e.E, e.E < 99.5 ? 1 : 0) + " J", se = Math.abs(e.E - Math.round(e.E * (e.E < 99.5 ? 10 : 1)) / (e.E < 99.5 ? 10 : 1)) < 1e-6 ? " = " : " ≈ ";
      if (e.f) D.T(ctx, mob ? "fusion : le circuit est coupé" : "fusion du cuivre : le circuit est coupé", x0 + 16, yt, {s:s1, w:800, c:ROU, a:"left"}); else if (fini) D.seg(ctx, [["E = R·"], ["I²", CI], ["·t = " + nz(Rv, 1) + " × "], [nz(Iv, 1) + "²", CI], [" × " + nz(tv, 0) + se], [Et, ROU]], x0 + 16, yt, s1, "left"); else D.seg(ctx, [["chaleur reçue : "], [Et, ROU]], x0 + 16, yt, s1, "left");
      var mx = Math.max(tv, tb) <= 20 ? 20 : 60, A = G.A = D.plot(ctx, {L:x0 + 56, R:x0 + w0 - 20, T:y0 + 62, B:H - 54, x0:0, x1:mx, y0:0, y1:1200, xt:(mx === 20 ? [0, 5, 10, 15, 20] : [0, 15, 30, 45, 60]).map(function(q){ return [q, String(q)]; }), yt:[[0, "0"], [500, "500"], [1000, D.fx(1000, 0)]]}), cf = dk ? "#ff8f86" : ROU;
      D.T(ctx, "température (°C)", x0 + 16, A.T - 14, {s:13, w:700, c:D.MUT, a:"left"}); D.T(ctx, "durée (s)", A.R, A.B + 25, {s:13, w:700, c:D.MUT, a:"right"}); D.line(ctx, [[A.L, A.Y(TFU)], [A.R, A.Y(TFU)]], ROU, 1.6, [6, 5]); D.T(ctx, mob ? "fusion" : "fusion du cuivre", A.R, A.T - 5, {s:13, w:800, c:ROU, a:"right"});
      var v10 = on ? D.u(z, 12.7, 13.2) * (1 - D.u(z, 26.4, 26.8)) : 0; if (v10 > 0){ ctx.save(); ctx.globalAlpha *= v10; D.line(ctx, [[A.X(0), A.Y(20)], [A.X(20), A.Y(20 + 2000 / MC)]], D.MUT, 2, [5, 4]); D.T(ctx, "10 A", A.X(17.5), A.Y(20 + 1750 / MC) + 16, {s:14, w:800, c:D.MUT, halo:true}); ctx.restore(); }
      var te = e.P > 0 ? Math.min(mx, e.tf) : mx, tm = Math.min(tv, te); if (!on) D.line(ctx, [[A.X(0), A.Y(20)], [A.X(te), A.Y(20 + e.P * te / MC)]], dk ? "rgba(255,143,134,.35)" : "rgba(200,55,45,.28)", 3); D.line(ctx, [[A.X(0), A.Y(20)], [A.X(tm), A.Y(T)]], cf, 3.4); var px = A.X(on ? tm : Math.min(tv, mx)), py = A.Y(T); if (e.f && tv > e.tf) D.line(ctx, [[A.X(tm), py], [px, py]], ROU, 2, [3, 4]); D.line(ctx, [[px, A.B], [px, py]], ROU, 1.5, [4, 4]); if (!on) D.appel(ctx, px, py, 8, ROU, T0); D.dot(ctx, px, py, ROU, 7); var bo = px > A.R - 90; if (fini || !on) D.T(ctx, e.f ? "fondu" : aT, px + (bo ? 8 : 13), bo ? (py < A.T + 44 ? py + 19 : py - 18) : D.clamp(py + (py > A.Y(900) ? -3 : 13), A.T + 14, A.B - 12), {s:15, w:800, c:ROU, a:bo ? "right" : "left", halo:true}); V.end();
      ro.set(0, e.f ? "0 W (coupé)" : nz(e.P, e.P < 9.95 ? 2 : 1) + " W"); ro.set(1, Et); ro.set(2, e.f ? "1 085 °C (fusion)" : D.fx(T, 0) + " °C");
      nt(!e.P ? "Aucun courant, aucune chaleur." : e.f ? "Avec " + nz(Rv * Iv * Iv, 1) + " W, les 10 g de cuivre atteignent 1 085 °C en " + nz(e.tf, 1) + " s : le fil fond et coupe le circuit. Un fusible fonctionne ainsi." : "Il faut 385 J pour chauffer 1 kg de cuivre de 1 °C, donc 3,85 J pour ce fil de 10 g. Double l'intensité : la chaleur est multipliée par 4.", e.f ? "warn" : e.P ? "ok" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var b = +t.value, d = Math.max(4, b) / 1.6 * dt; tv = tv < b ? Math.min(b, tv + d) : b; } if (!calc().f) ph += dt * (I.value > 0 ? 8 + 3.6 * I.value : 0); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c06-joule> */

/* ---------- 4 · Terre et différentiel (schéma 2D plat du circuit de défaut) ---------- */
SIM("p3-c06-terre", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*0.98); }, function(w){ return Math.round(w*1.62); });
  function user(){ dm.stop(); }
  var terre = k.toggle("Fil de terre relié au boîtier", true, user);
  var diff = k.toggle("Disjoncteur différentiel 30 mA", false, user);
  var touch = k.toggle("Une personne touche le boîtier", true, user);
  var peau = k.seg("Peau", [["3000","Sèche (≈ 3 kΩ)"],["1000","Mouillée (≈ 1 kΩ)"]], "3000", user);
  var ra = k.slider("Résistance de la prise de terre", 5, 100, 5, 30, "Ω", user);
  var ro = k.readouts(["Tension du boîtier","Courant dans le corps","Courant de fuite total","Différentiel"]);
  var dm = X.demo(k, function(){ terre.set(false); diff.set(false); touch.set(false); peau.set("3000"); ra.set(30); });
  var nt = k.note("","");
  var U=230, RB=2, RN=10, st={t:0, lev:[0,0], sw:[1,1], flash:0, wasCut:false, hits:{}, phT:0, phA:0, phB:0};
  var CAPS=["défaut : le boîtier est sous tension","sans terre : le courant passe par le corps","avec la terre : encore dangereux, rien ne coupe","terre + différentiel : ça coupe"];
  var cap=0;
  function demoRun(t){ var T0=t%16;
    if (T0<1){ terre.set(false); diff.set(false); touch.set(false); cap=0; }
    else if (T0<6){ terre.set(false); diff.set(false); touch.set(true); cap=1; }
    else if (T0<9){ terre.set(true); diff.set(false); touch.set(true); cap=2; }
    else { terre.set(true); diff.set(true); touch.set(true); cap=3; } }
  if (dm.on){ terre.set(false); diff.set(false); touch.set(false); }
  function model(){ var Rb=+peau.value, Ra=ra.value, t=touch.value, e=terre.value, Rpar, Itot, Uc, Ib;
    /* le courant de défaut revient au transformateur par la terre : défaut RB + prise de terre du poste RN + (Ra et/ou corps) */
    if(e&&t){ Rpar=Ra*Rb/(Ra+Rb); Itot=U/(RB+RN+Rpar); Uc=Itot*Rpar; Ib=Uc/Rb; }
    else if(e){ Itot=U/(RB+RN+Ra); Uc=Itot*Ra; Ib=0; }
    else if(t){ Itot=U/(RB+RN+Rb); Uc=Itot*Rb; Ib=Itot; }
    else { Itot=0; Uc=U; Ib=0; }
    var tripD=diff.value&&Itot>=0.03, tripF=Itot>16; return {Rb:Rb,Ra:Ra,t:t,e:e,Itot:Itot,Uc:Uc,Ib:Ib,Ia:e?Uc/Ra:0,tripD:tripD,tripF:tripF,cut:tripD||tripF}; }
  function inR(p,r){ return r && p.x>r[0]&&p.x<r[0]+r[2]&&p.y>r[1]&&p.y<r[1]+r[3]; }
  c.pointer(function(ty,p){ var h=st.hits;
    if (ty==="down"){ if (inR(p,h.body)){ user(); touch.set(!touch.value); k.redraw(); }
      else if (inR(p,h.diff)){ user(); diff.set(!diff.value); k.redraw(); }
      else if (inR(p,h.earth)){ user(); terre.set(!terre.value); k.redraw(); } }
    if (ty==="move"){ c.cv.style.cursor=(inR(p,h.body)||inR(p,h.diff)||inR(p,h.earth))?"pointer":"default"; } });
  function spd(I){ return I>0 ? 26+48*Math.log10(1+I*100) : 0; }
  var lp = k.loop(function(dt){ st.t+=dt; if (dm.on){ dm.t+=dt; demoRun(dm.t); }
    var M=model(), z=Math.min(1,dt*12);
    st.lev[0]+=((M.tripD?1:0)-st.lev[0])*z; st.lev[1]+=((M.tripF?1:0)-st.lev[1])*z;
    st.sw[0]+=((M.e?1:0)-st.sw[0])*z; st.sw[1]+=((M.t?1:0)-st.sw[1])*z;
    if (M.cut && !st.wasCut) st.flash=1; st.wasCut=M.cut; st.flash=Math.max(0,st.flash-dt*1.5);
    if (!M.cut){ st.phT+=dt*spd(M.Itot); st.phA+=dt*spd(M.Ia); st.phB+=dt*spd(M.Ib); }
    k.redraw(); }); lp.play();
  /* interrupteur (lame qui pivote) entre a et b ; u = 1 fermé, 0 ouvert ; vertical ou horizontal */
  function swt(ctx,a,b,u,col){ var dx=b[0]-a[0], dy=b[1]-a[1], L=Math.hypot(dx,dy), an=Math.atan2(dy,dx)-(1-u)*0.6;
    ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=2.6; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(a[0]+Math.cos(an)*L*0.96,a[1]+Math.sin(an)*L*0.96); ctx.stroke(); ctx.restore();
    [a,b].forEach(function(q){ ctx.fillStyle="#fff"; ctx.strokeStyle=col; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(q[0],q[1],3.4,0,6.283); ctx.fill(); ctx.stroke(); }); }
  /* résistance (rectangle normalisé) centrée en (x, y), verticale */
  function res(ctx,x,y,w,h,col,fill){ ctx.save(); ctx.fillStyle=fill||"#fff"; ctx.strokeStyle=col; ctx.lineWidth=2.4; ctx.beginPath(); ctx.rect(x-w/2,y-h/2,w,h); ctx.fill(); ctx.stroke(); ctx.restore(); }
  /* boîtier de protection : rectangle avec interrupteur ; lev 0 fermé → 1 ouvert */
  function breaker(ctx,x,y,w,h,lev,on,lab,lab2){ ctx.save(); ctx.fillStyle=on?"#fff":"#f2f4f7"; ctx.strokeStyle=on?C.line:"#b8c0cb"; ctx.lineWidth=1.6; if(!on) ctx.setLineDash([4,3]); X.rr(ctx,x-w/2,y-h/2,w,h,6); ctx.fill(); ctx.stroke(); ctx.restore();
    if (on) swt(ctx,[x-w*0.3,y],[x+w*0.3,y],1-lev,lev>0.5?C.green:C.line);
    else { ctx.strokeStyle=C.line; ctx.lineWidth=2.6; ctx.beginPath(); ctx.moveTo(x-w/2,y); ctx.lineTo(x+w/2,y); ctx.stroke(); }
    X.T(ctx,lab,x,y-h/2-11,{s:12,w:800,c:on?C.ink2:C.muted}); if (lab2) X.T(ctx,lab2,x,y+h/2+11,{s:12,w:700,c:lev>0.5?C.green:C.muted}); }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, M=model(), live=!M.cut && M.Uc>1;
    X.flatBg(ctx,W,H);
    /* en-tête */
    var hh = mob? 66 : 70, bodyI=(!M.cut&&M.t)?M.Ib:0, mA=bodyI*1000, leak=M.Itot>1?X.fx(M.Itot,1)+" A":F(M.Itot*1000,0)+" mA";
    var sub = dm.on ? CAPS[cap] : M.tripD ? "le différentiel détecte la fuite et coupe en moins de 0,3 s" : M.tripF ? "le disjoncteur 16 A coupe" : mA>30 ? "danger : plus de 30 mA dans le corps, rien ne coupe" : (!M.t ? (M.e ? "fuite par la terre, boîtier toujours sous tension" : "le danger est caché : il frappe au premier contact") : "moins de 30 mA dans le corps");
    X.head(ctx,10,8,W-20,hh,F(mA,0)+" mA dans le corps",sub,{right:[live?"boîtier : "+F(M.Uc,0)+" V":"boîtier : 0 V",C.muted],rs:mob?13:14,s:mob?22:26,c:mA>30?"#b02a1c":mA>0?"#a0520c":C.green,subc:M.cut?C.green:mA>30?"#9b2c1e":C.muted});
    /* repères */
    var yT = hh+(mob?62:58), yG = H-(mob?40:36), xS = mob? 26 : 40;
    var cx0 = mob? W*0.43 : W*0.45, cx1 = mob? W*0.74 : W*0.69, cy0 = yT+28, cy1 = cy0+(mob?118:120);
    var xE = cx0+(cx1-cx0)*0.28, xT = mob? W-42 : W*0.86, xB = xT-(mob?34:38), ySw = cy1+(yG-cy1)*0.3, yRs = cy1+(yG-cy1)*0.66;
    var rH = mob? 50 : 56, rW = mob? 18 : 20;
    var col = C.line, colE = M.e?"#2a8a43":"#9fb8a6";
    /* sol (terre) */
    ctx.save(); ctx.fillStyle="#f5efe6"; ctx.fillRect(0,yG,W,H-yG); ctx.restore();
    X.hatch(ctx,6,W-6,yG,{down:true,c:"#6b5a44"});
    X.T(ctx,"terre (sol)",W-10,yG+16,{s:12,w:700,c:"#6b5a44",a:"right"});
    /* source 230 V et terre du poste */
    var yS = (yT+yG)/2-20, rS = mob? 16 : 18;
    X.wire(ctx,[[xS,yS-rS],[xS,yT],[cx0+18,yT],[cx0+18,cy0]],col,2.5);
    X.wire(ctx,[[xS,yS+rS],[xS,yRs-rH/2]],col,2.5); X.wire(ctx,[[xS,yRs+rH/2],[xS,yG]],col,2.5);
    ctx.fillStyle="#fff"; ctx.strokeStyle=col; ctx.lineWidth=2.4; ctx.beginPath(); ctx.arc(xS,yS,rS,0,6.283); ctx.fill(); ctx.stroke();
    ctx.beginPath(); for (var u=0;u<=20;u++){ var xx=xS-rS*0.55+rS*1.1*u/20, yy=yS-Math.sin(u/20*6.283)*rS*0.28; u?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy); } ctx.stroke();
    X.T(ctx,"230 V",xS+rS+6,yS,{s:13,w:800,c:C.ink2,a:"left"});
    res(ctx,xS,yRs,rW,rH,col); X.T(ctx,"10 Ω",xS+rW/2+6,yRs-8,{s:12,w:800,c:C.ink2,a:"left"}); X.T(ctx,"terre du poste",xS+rW/2+6,yRs+8,{s:12,w:600,c:C.muted,a:"left"});
    /* protections sur la phase */
    var bw = mob? 50 : 64, bh = mob? 30 : 32, bx1 = mob? xS+64 : xS+92, bx2 = bx1+bw+(mob?18:34);
    ctx.fillStyle="#fff"; ctx.fillRect(bx1-bw/2-2,yT-bh/2,bx2+bw*0.4-bx1+bw/2+4,bh);
    breaker(ctx,bx1,yT,bw,bh,st.lev[0],diff.value,mob?"diff. 30 mA":"différentiel 30 mA",diff.value?(M.tripD?"a coupé":"en service"):"absent");
    breaker(ctx,bx2,yT,bw*0.8,bh,st.lev[1],true,"16 A",M.tripF?"a coupé":"");
    st.hits.diff=[bx1-bw/2-6,yT-bh/2-22,bw+12,bh+44];
    if (st.flash>0){ ctx.save(); ctx.globalAlpha=st.flash; ctx.strokeStyle=C.green; ctx.lineWidth=3; X.rr(ctx,bx1-bw/2-5,yT-bh/2-5,bw+10,bh+10,8); ctx.stroke(); ctx.restore(); }
    /* boîtier métallique de l'appareil */
    ctx.save(); ctx.fillStyle=live?"rgba(200,64,46,.07)":"#f6f7f9"; ctx.strokeStyle=live?"#b4441c":"#7d8794"; ctx.lineWidth=4; X.rr(ctx,cx0,cy0,cx1-cx0,cy1-cy0,6); ctx.fill(); ctx.stroke(); ctx.restore();
    /* contour sobre du lave-linge : bandeau de commande et hublot */
    var mc="#a3acb8", hr0=Math.min((cx1-cx0)*0.2,(cy1-cy0)*0.2), hcx=cx1-hr0-12, hcy=cy0+(cy1-cy0)*0.64;
    ctx.save(); ctx.strokeStyle=mc; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(cx0+6,cy0+30); ctx.lineTo(cx1-6,cy0+30); ctx.stroke();
    ctx.beginPath(); ctx.arc(hcx,hcy,hr0,0,6.283); ctx.stroke(); ctx.beginPath(); ctx.arc(hcx,hcy,hr0*0.7,0,6.283); ctx.stroke(); ctx.restore();
    /* conducteur de phase interne et défaut d'isolement (2 Ω) */
    var fy = cy0+(cy1-cy0)*0.42; X.wire(ctx,[[cx0+18,cy0],[cx0+18,fy-12]],col,2.5);
    ctx.save(); ctx.strokeStyle=C.orange; ctx.lineWidth=2.4; ctx.lineJoin="round"; ctx.beginPath(); ctx.moveTo(cx0+18,fy-12); var zz=[[cx0+12,fy-6],[cx0+24,fy],[cx0+12,fy+6],[cx0+18,fy+12]]; zz.forEach(function(q){ ctx.lineTo(q[0],q[1]); }); ctx.lineTo(cx0+2,fy+12); ctx.stroke(); ctx.restore();
    X.T(ctx,"défaut",cx0+30,fy-2,{s:12,w:800,c:"#a05a0c",a:"left"});
    X.T(ctx,"boîtier",cx0+8,cy1-28,{s:12,w:700,c:C.muted,a:"left"}); X.T(ctx,"métallique",cx0+8,cy1-14,{s:12,w:700,c:C.muted,a:"left"});
    /* branche terre : boîtier → interrupteur → prise de terre Ra → sol */
    var pE=[[xE,cy1],[xE,ySw-14]], pE2=[[xE,ySw+14],[xE,yRs-rH/2]], pE3=[[xE,yRs+rH/2],[xE,yG]];
    [pE,pE2,pE3].forEach(function(p){ X.wire(ctx,p,colE,3); ctx.save(); ctx.setLineDash([6,6]); X.wire(ctx,p,M.e?"#f0cf3a":"#e6dcaa",3); ctx.restore(); });
    swt(ctx,[xE,ySw-14],[xE,ySw+14],st.sw[0],colE);
    res(ctx,xE,yRs,rW,rH,colE);
    X.T(ctx,"fil de terre",xE-rW/2-6,ySw,{s:12,w:800,c:M.e?"#1f6b34":C.muted,a:"right"});
    X.T(ctx,F(M.Ra,0)+" Ω",xE-rW/2-6,yRs-8,{s:12,w:800,c:C.ink2,a:"right"}); X.T(ctx,mob?"prise":"prise de terre",xE-rW/2-6,yRs+8,{s:12,w:600,c:C.muted,a:"right"});
    st.hits.earth=[xE-50,ySw-24,70,48];
    /* branche corps : boîtier → contact → main ; pictogramme neutre dont le tronc est la résistance du corps */
    var yBo = cy0+(cy1-cy0)*0.62, hY = ySw+30, shY = hY+24, hipY = shY+Math.max(40,(yG-shY)*0.46), tw2 = mob? 24 : 28;
    var pB=[[cx1,yBo],[xB,yBo],[xB,ySw-14]], pB2=[[xB,ySw+14],[xB,hY]];
    var colB = M.t?C.line:"#b8c0cb", pgc = "#7d8794";
    X.wire(ctx,pB,colB,2.5); X.wire(ctx,pB2,colB,2.5);
    swt(ctx,[xB,ySw-14],[xB,ySw+14],st.sw[1],colB);
    var u1=st.sw[1], hand=[X.lerp(xB+8,xB,u1),X.lerp(hY+34,hY,u1)], sh1=[xT-tw2/2+3,shY+5];
    ctx.save(); ctx.strokeStyle=pgc; ctx.lineWidth=2.6; ctx.lineCap="round"; ctx.lineJoin="round";
    ctx.beginPath(); ctx.moveTo(sh1[0],sh1[1]); ctx.lineTo(hand[0],hand[1]); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(xT+tw2/2-3,shY+5); ctx.lineTo(xT+tw2/2+7,shY+36); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(xT,shY-6); ctx.lineTo(xT,shY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(xT-6,hipY); ctx.lineTo(xT-12,yG); ctx.moveTo(xT+6,hipY); ctx.lineTo(xT+12,yG); ctx.stroke();
    ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(xT,shY-17,11,0,6.283); ctx.fill(); ctx.stroke(); ctx.restore();
    res(ctx,xT,(shY+hipY)/2,tw2,hipY-shY,pgc,bodyI>0.03?"#fde8e4":"#fff");
    X.T(ctx,"contact",xB-rW/2-8,ySw,{s:12,w:800,c:M.t?C.ink2:C.muted,a:"right"});
    X.T(ctx,"corps",xT-tw2/2-6,(shY+hipY)/2+4,{s:12,w:800,c:C.ink2,a:"right"}); X.T(ctx,F(M.Rb/1000,0)+" kΩ",xT-tw2/2-6,(shY+hipY)/2+20,{s:12,w:700,c:C.muted,a:"right"});
    st.hits.body=[xB-50,ySw-24,xT+tw2-xB+50,yG-ySw+24];
    var pBody=pB.concat(pB2,[[sh1[0],sh1[1]],[xT,shY+8],[xT,hipY],[xT-6,hipY],[xT-12,yG]]);
    /* courants qui circulent */
    if (!M.cut && M.Itot>0){ var pT=[[xS,yS-rS],[xS,yT],[cx0+18,yT],[cx0+18,fy+12],[cx0+2,fy+12]]; var dc="#2563eb"; X.dots(ctx,pT,st.phT,dc,26,2.2);
      X.dots(ctx,[[xS,yG],[xS,yRs+rH/2]],st.phT,dc,26,2.2); X.dots(ctx,[[xS,yRs-rH/2],[xS,yS+rS]],st.phT,dc,26,2.2);
      var xr = M.t?xT-12:xE; X.dots(ctx,[[xr,yG-3],[xS,yG-3]],st.phT,dc,26,2.2);
      if (M.e) X.dots(ctx,pE.concat(pE2,pE3),st.phA,dc,26,2.2);
      if (M.t) X.dots(ctx,pBody,st.phB,bodyI>0.03?"#d0301e":"#e07a1a",22,2.6); }
    /* valeurs */
    X.T(ctx,live?F(M.Uc,0)+" V":"0 V",cx1-12,cy0+20,{s:mob?18:20,w:800,c:live?"#b02a1c":C.green,a:"right"});
    if (!M.cut && M.Itot>0) X.T(ctx,"fuite "+leak,xS+rS+6,yS+18,{s:12,w:800,c:"#a0520c",a:"left"});
    if (!M.cut && M.e) X.T(ctx,(M.Ia>1?X.fx(M.Ia,1)+" A":F(M.Ia*1000,0)+" mA"),xE+rW/2+6,yRs+rH/2+10,{s:12,w:800,c:"#1f6b34",a:"left"});
    if (bodyI>0){ var bs=mob?17:19; X.T(ctx,F(mA,0)+" mA",xT-20,yG-16,{s:bs,w:800,c:mA>30?"#b02a1c":"#a0520c",a:"right",halo:true}); }
    if (!dm.on) X.T(ctx,"clique un interrupteur ou le différentiel",W/2,H-(mob?9:10),{s:12,w:600,c:"#6b5a44"});
    ro.set(0,M.cut?"coupé":F(M.Uc,0)+" V"); ro.set(1,bodyI>0?F(bodyI*1000,0)+" mA":"0 mA"); ro.set(2,M.cut?"coupé ("+leak+" avant)":M.Itot>0?leak:"0"); ro.set(3,diff.value?(M.tripD?"déclenche":"ne déclenche pas"):"absent");
    var msg,kind;
    if(M.tripD){ msg="Le différentiel détecte une fuite de "+leak+" (≥ 30 mA) et <b>coupe</b> en moins de 0,3 s : la personne est protégée."; kind="ok"; }
    else if(M.tripF){ msg="Le courant de défaut ("+X.fx(M.Itot,1)+" A) dépasse 16 A : le disjoncteur ordinaire coupe aussi."; kind="ok"; }
    else if(M.Ib>0.03){ msg="<b>Danger de mort :</b> "+F(M.Ib*1000,0)+" mA traversent le corps (&gt; 30 mA) et rien ne coupe"+(M.e?" : le fil de terre dérive une partie du courant, mais le boîtier reste à "+F(M.Uc,0)+" V et le courant de défaut ("+X.fx(M.Itot,1)+" A) est inférieur à 16 A.":"."); kind="warn"; }
    else if(!M.t&&!M.e){ msg="Le boîtier est à 230 V mais aucun courant ne circule : le danger est <b>caché</b>, il frappera au premier contact."; kind="warn"; }
    else if(!M.t&&M.e){ msg="Un courant de défaut de "+X.fx(M.Itot,1)+" A passe par la terre, le boîtier reste à "+F(M.Uc,0)+" V, et le disjoncteur ordinaire (16 A) ne coupe pas. Il faut un différentiel."; kind="warn"; }
    else { msg="Courant dans le corps : "+F(M.Ib*1000,0)+" mA (moins de 30 mA)."; kind="warn"; }
    nt.set(msg,kind);
  });
});

})();
