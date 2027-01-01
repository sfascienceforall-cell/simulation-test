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
/* Chapitre 7 · Forces, poids et masse */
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
/* flèche de force : de (x,y) vers (x2,y2), avec étiquette */
function fArrow(c,x,y,x2,y2,col,txt,o){ o=o||{}; if(Math.hypot(x2-x,y2-y)<3) return; D.arrow(c,x,y,x2,y2,col,o.w||3.4); if(txt){ var a=Math.atan2(y2-y,x2-x); chip(c,txt,x2+Math.cos(a)*(o.dx==null?16:o.dx),y2+Math.sin(a)*(o.dy==null?12:o.dy),col,{size:o.size}); } }
function grad(c,x,y,w,h,a,b){ var g=c.ctx, gr=g.createLinearGradient(0,y,0,y+h); gr.addColorStop(0,a); gr.addColorStop(1,b); g.fillStyle=gr; g.fillRect(x,y,w,h); }
function spring(c,x,y0,y1,n,amp,col,lw){ var g=c.ctx; g.save(); g.strokeStyle=col||"#5d6b82"; g.lineWidth=lw||2.4; g.lineJoin="round"; g.lineCap="round"; g.beginPath(); g.moveTo(x,y0); var s=y1-y0; g.lineTo(x,y0+s*0.08);
  for(var i=0;i<n*2;i++){ var t=0.08+0.84*(i+0.5)/(n*2); g.lineTo(x+(i%2?-amp:amp),y0+s*t); } g.lineTo(x,y0+s*0.92); g.lineTo(x,y1); g.stroke(); g.restore(); }

var META={};
META["p3-c07-dynamometre"]={
  id:"p3-c07-dynamometre", ch:"c07", tag:"Classique",
  titre:"Le dynamomètre : le poids change, la masse non",
  resume:"Accroche des masses au dynamomètre et change d'astre : le ressort s'allonge, le poids suit P = m·g, la masse ne change pas.",
  but:"Clique une masse pour l'accrocher au dynamomètre de 20 N (ou règle le curseur), clique la charge pour retirer une masse, et choisis un astre dans la liste des poids. Lis le poids sur le dynamomètre (en N) et compare à la masse (en kg) ; le graphique P(m) compare la Terre et l'astre choisi.",
  aRetenir:"La masse m (en kg) mesure la quantité de matière : elle ne change pas d'un astre à l'autre. Le poids P (en N) est la force d'attraction de l'astre : P = m·g, où g est l'intensité de la pesanteur (en N/kg ; 9,8 N/kg sur Terre). Sur le graphique, P(m) est une droite passant par l'origine, de pente g. Sur la Lune, g est environ 6 fois plus petit que sur Terre.",
  piege:"Sur la Lune, on ne « perd » pas de masse : on pèse moins. Le poids se mesure avec un dynamomètre (en newtons), la masse avec une balance (en kilogrammes). Le kilogramme n'est pas une unité de poids. (Au-delà de 20 N, la simulation passe au dynamomètre de 50 N.)"};
META["p3-c07-ressort"]={
  id:"p3-c07-ressort", ch:"c07", tag:"Mesure",
  titre:"Allongement d'un ressort : la loi de Hooke",
  resume:"Accroche des masses : l'allongement est proportionnel à la force, jusqu'à la limite d'élasticité.",
  but:"Choisis un ressort, accroche des masses (clique-les sur le support, ou utilise le curseur) et lis l'allongement sur la règle. Tire la charge vers le bas et lâche : le ressort oscille puis revient à l'équilibre. Note les mesures : le graphe F = f(Δℓ) est une droite qui passe par l'origine.",
  aRetenir:"Pour un ressort élastique, la force F est proportionnelle à l'allongement Δℓ : F = k·Δℓ, où k est la raideur (en N/m). C'est le principe du dynamomètre. Au-delà de la limite d'élasticité (ici 4,5 N), le ressort ne revient plus à sa longueur initiale et la proportionnalité n'est plus vraie.",
  piege:"On proportionne la force à l'allongement (longueur en plus), pas à la longueur totale du ressort. Un ressort plus raide (k plus grand) s'allonge moins pour la même force."};
function wrap(c,txt,x,y,maxW,col,size,lh){ var g=c.ctx; g.save(); g.font="700 "+size+"px Mulish, sans-serif"; var words=txt.split(" "),line="",ys=y; var out=[]; words.forEach(function(w){ var t=line?line+" "+w:w; if(g.measureText(t).width>maxW&&line){ out.push(line); line=w; } else line=t; }); out.push(line); g.restore();
  out.forEach(function(l,i){ T(c,l,x,y+i*lh,{size:size,color:col,align:"center"}); }); return out.length*lh; }
var ASTRES=[["terre","Terre",9.8,"#2f74b8"],["lune","Lune",1.6,"#8b929c"],["mars","Mars",3.7,"#c4663a"],["venus","Vénus",8.9,"#d29a2e"],["jup","Jupiter",24.8,"#9a6a3e"]];
function planet(c,x,y,r,col,sel){ var g=c.ctx, gr=g.createRadialGradient(x-r*0.35,y-r*0.35,r*0.1,x,y,r); gr.addColorStop(0,"#fff"); gr.addColorStop(0.25,col); gr.addColorStop(1,"#26364d"); circ(c,x,y,r,gr,sel?P.red:"#26364d",sel?3:1.2); if(sel) D.glow(c,x,y,r*1.9,P.red,0.25); }

/* ---------- 1 · Dynamomètre ---------- */
SIM("p3-c07-dynamometre", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*1.1); }, function(w){ return Math.round(w*1.62); });
  S.studioDark(c, {"#6f8db3":"#5d6f89", "#3d5f8c":"#344257", "#8aa4c6":"#6b809e"});
  function user(){ dm.stop(); }
  var m = k.slider("Masse accrochée",100,2000,50,500,"g",user);
  var as = k.select("Astre",ASTRES.map(function(a){return [a[0],a[1]+" (g = "+F(a[2],1)+" N/kg)"];}),"terre",function(){ user(); });
  var ro = k.readouts(["Masse","Poids (en N)","Rapport au poids sur Terre"]);
  var dm = X.demo(k, function(){ st.pts=[]; st.seq=-1; });
  var nt = k.note("","");
  var SET=[1000,500,200,200,100,50], AL=90;   /* AL : longueur de la flèche P quand le poids atteint le calibre du dynamomètre */
  var st = {t:0, ext:0, v:0, pts:[], seq:-1, tray:[], bars:[], stack:null};
  dm.onStop = function(){ st.pts=[]; };
  function comp(v){ var u=[false,false,false,false,false,false], r=v; for (var i=0;i<SET.length;i++){ if (SET[i]<=r){ u[i]=true; r-=SET[i]; } } return u; }
  function astre(){ return ASTRES.filter(function(a){ return a[0]===as.value; })[0]; }
  function note(){ var A=astre(), mk=m.value/1000; if (!st.pts.some(function(p){ return p.a===A[0]&&p.m===mk; })) st.pts.push({a:A[0], m:mk, P:mk*A[2], t:st.t}); }
  /* dynamomètre de 20 N ; on ne passe au 50 N que si le poids dépasse 20 N (Jupiter, grosses masses) */
  function calib(P){ return P<=20+1e-9?20:50; }
  function hit(q,p){ return q&&p.x>q[0]&&p.x<q[0]+q[2]&&p.y>q[1]&&p.y<q[1]+q[3]; }
  c.pointer(function(ty,p){
    if (ty==="down"){ var i;
      for (i=0;i<st.bars.length;i++) if (hit(st.bars[i],p)){ user(); as.set(ASTRES[i][0]); note(); k.redraw(); return; }
      for (i=0;i<st.tray.length;i++) if (hit(st.tray[i],p)){ user(); if (m.value+SET[i]<=2000){ m.set(m.value+SET[i]); note(); } k.redraw(); return; }
      if (hit(st.stack,p)){ user(); var u=comp(m.value), last=-1; for (var j=SET.length-1;j>=0;j--) if (u[j]){ last=j; break; } if (last>=0 && m.value-SET[last]>=100){ m.set(m.value-SET[last]); note(); } k.redraw(); return; } }
    if (ty==="move") c.cv.style.cursor=(st.bars.some(function(q){ return hit(q,p); })||st.tray.some(function(q){ return hit(q,p); })||hit(st.stack,p))?"pointer":"default"; });
  /* démo : on accroche des masses sur Terre, puis la même masse sur chaque astre */
  var DM=[["terre",100],["terre",200],["terre",500],["terre",1000],["terre",1500],["terre",2000],["terre",500],["lune",500],["mars",500],["venus",500],["jup",500]];
  var lp = k.loop(function(dt){ st.t+=dt;
    if (dm.on){ dm.t+=dt; var T0=dm.t%25, sq=T0<12?Math.floor(T0/2):Math.min(10,6+Math.floor((T0-12)/2.6));
      if (sq!==st.seq){ st.seq=sq; if (sq===0) st.pts=[]; as.set(DM[sq][0]); m.set(DM[sq][1]); note(); } }
    var A=astre(), P=m.value/1000*A[2], tgt=P/calib(P); var acc=-60*(st.ext-tgt)-9*st.v; st.v+=acc*dt; st.ext+=st.v*dt;
    k.redraw(); }); lp.play();
  function mh(g){ return g===1000?30:g===500?21:g===200?13:g===100?9:6; }
  /* masse marquée cylindrique : haut (x, y), échelle s */
  function disc(ctx,x,y,g,s,lab){ var h=mh(g)*s, w=(g>=500?36:g>=200?30:26)*s, e=w*0.16;
    ctx.save(); ctx.shadowColor="rgba(15,27,45,.12)"; ctx.shadowBlur=3; ctx.shadowOffsetY=1;
    ctx.fillStyle=X.lg(ctx,x-w/2,0,x+w/2,0,[[0,"#3d5f8c"],[0.45,"#6f8db3"],[1,"#3d5f8c"]]); ctx.beginPath(); ctx.moveTo(x-w/2,y); ctx.lineTo(x-w/2,y+h); ctx.ellipse(x,y+h,w/2,e,0,Math.PI,0,true); ctx.lineTo(x+w/2,y); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle="#8aa4c6"; X.ell(ctx,x,y,w/2,e); ctx.fill();
    if (lab && g>=1000 && false) X.T(ctx,g>=1000?"1 kg":g+" g",x,y+h/2+1,{s:12,w:800,c:"#fff"}); return y+h; }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, A=astre(), mk=m.value/1000, P=mk*A[2], cal=calib(P), used=comp(m.value), fs=mob?12:14;
    X.labBg(ctx,W,H);
    var hh=mob?66:72, y0=8+hh+12, dw=Math.round(W*0.42), trayH=mob?80:86, colB=mob?H-10-trayH-6:H-10, ms=mob?1.0:1.4;
    /* ---- potence et dynamomètre (colonne de gauche) ---- */
    var dx=10+dw/2; X.rail(ctx,14,10+dw-4,y0,10);
    var reserve=Math.max(0,(mob?70:AL)-46*ms)+44, capY=y0+10, tubeL=Math.max(80,(colB-y0-14-10-4-91*ms-reserve-6+26)/2), tw=mob?30:40, travel=tubeL-26, ty0=capY+14, ty1=ty0+tubeL;
    ctx.strokeStyle="#59636f"; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(dx,y0+10); ctx.lineTo(dx,capY+2); ctx.stroke();
    ctx.save(); ctx.shadowColor="rgba(15,27,45,.12)"; ctx.shadowBlur=6; ctx.shadowOffsetY=2; ctx.fillStyle=X.lg(ctx,dx-tw/2,0,dx+tw/2,0,[[0,"rgba(214,226,240,.85)"],[0.35,"rgba(250,252,255,.9)"],[1,"rgba(196,210,228,.85)"]]); X.rr(ctx,dx-tw/2,ty0,tw,tubeL,6); ctx.fill(); ctx.restore();
    ctx.strokeStyle="rgba(90,105,125,.55)"; ctx.lineWidth=1; X.rr(ctx,dx-tw/2,ty0,tw,tubeL,6); ctx.stroke();
    ctx.fillStyle=X.lg(ctx,0,capY,0,capY+16,[[0,"#59616d"],[1,"#2e343d"]]); X.rr(ctx,dx-tw/2-3,capY,tw+6,16,3); ctx.fill();
    X.T(ctx,cal+" N",dx+tw/2+8,capY+8,{s:mob?13:15,w:800,c:cal>20?C.red:C.ink2,a:"left"});
    var zy=ty0+12, step=cal<=20?1:5, labS=cal<=20?5:10;
    for (var v=0;v<=cal+1e-9;v+=step){ var yy=zy+travel*v/cal, big=Math.abs(v/labS-Math.round(v/labS))<1e-6; ctx.strokeStyle="#26303d"; ctx.lineWidth=big?1.5:0.8; ctx.beginPath(); ctx.moveTo(dx+tw/2-(big?11:6),yy); ctx.lineTo(dx+tw/2,yy); ctx.stroke(); if (big) X.T(ctx,F(v,0),dx-tw/2-6,yy,{s:mob?12:13,w:700,c:C.ink2,a:"right"}); }
    X.T(ctx,"N",dx-tw/2-6,ty0+1,{s:12,w:800,c:C.muted,a:"right"});
    var e=X.cl(st.ext,0,1.05), iy=zy+travel*e;
    ctx.strokeStyle="#7a8594"; ctx.lineWidth=1.8; ctx.lineJoin="round"; ctx.beginPath(); ctx.moveTo(dx,ty0+1); var ns=14; for (var i=0;i<=ns*2;i++){ var yy2=ty0+3+(iy-4-ty0-3)*i/(ns*2); ctx.lineTo(dx+(i%2?-1:1)*(tw*0.28)*(i>0&&i<ns*2?1:0),yy2); } ctx.lineTo(dx,iy); ctx.stroke();
    ctx.fillStyle=C.red; X.rr(ctx,dx-tw/2+2,iy-2.5,tw-4,5,2); ctx.fill();
    var hy=ty1+10+travel*e; ctx.strokeStyle="#59636f"; ctx.lineWidth=2.6; ctx.beginPath(); ctx.moveTo(dx,iy); ctx.lineTo(dx,hy); ctx.stroke();
    ctx.lineWidth=2.2; ctx.beginPath(); ctx.arc(dx,hy+6,6,-Math.PI/2,Math.PI*0.9); ctx.stroke();
    var ysk=hy+12, top=ysk; ctx.strokeStyle="#59636f"; ctx.lineWidth=1.8; ctx.beginPath(); ctx.moveTo(dx,ysk-2); ctx.lineTo(dx,ysk+4); ctx.stroke(); ysk+=4;
    for (i=0;i<SET.length;i++) if (used[i]) ysk=disc(ctx,dx,ysk,SET[i],ms,true)+1;
    st.stack=[dx-26,top,52,ysk-top+6];
    /* poids : flèche rouge proportionnelle (longueur AL quand P atteint le calibre), appliquée au centre de la charge */
    var gcy=(top+ysk)/2, pl=P/cal*(mob?70:AL);
    if (pl>2){ X.arrow(ctx,dx,gcy,dx,gcy+pl,"#ffffff",6.4); X.arrow(ctx,dx,gcy,dx,gcy+pl,C.red,3.6); }
    ctx.fillStyle=C.red; ctx.beginPath(); ctx.arc(dx,gcy,3.2,0,6.283); ctx.fill();
    var tipY=gcy+pl; if (tipY<ysk+8) X.T(ctx,"P",dx+20*ms+8,gcy,{s:16,w:800,c:C.red,a:"left",halo:true}); else X.T(ctx,"P",dx+10,tipY-6,{s:16,w:800,c:C.red,a:"left",halo:true});
    /* valeur lue, accrochée à l'index */
    X.tag(ctx,"≈ "+X.fx(P,1)+" N",dx+tw/2+12,Math.max(iy,capY+34),{s:mob?12:13,w:800,c:C.red,a:"left",bd:"rgba(200,64,46,.5)",to:[dx+tw/2,iy]});
    /* ---- graphique P(m) : la Terre et l'astre choisi ---- */
    var gx0=10+dw+8, gw2=W-10-gx0, gy0=y0-6, gh=mob?Math.round((colB-gy0)*0.5):Math.round((H-10-trayH-gy0)*0.52);
    X.panel(ctx,gx0,gy0,gw2,gh,""); X.T(ctx,"poids P selon la masse m",gx0+12,gy0+16,{s:fs,w:800,c:C.ink2,a:"left"});
    var Ax={L:gx0+(mob?34:40),R:gx0+gw2-14,T:gy0+40,B:gy0+gh-26}, ym=P>20?50:20;
    var G=X.axes(ctx,Ax,{xmax:2,ymax:ym,xs:0.5,ys:ym>20?10:5,xlab:1,ylab:ym>20?10:5,xd:0,yl:"P (N)",xl:"m (kg)",ls:mob?12:13});
    ctx.save(); ctx.beginPath(); ctx.rect(Ax.L,Ax.T-4,Ax.R-Ax.L,Ax.B-Ax.T+4); ctx.clip();
    var TE=ASTRES[0], lines=A[0]==="terre"?[TE]:[TE,A];
    lines.forEach(function(a2){ var sel=a2[0]===A[0]; ctx.strokeStyle=a2[3]; ctx.lineWidth=sel?3.2:2; ctx.globalAlpha=sel?1:0.55; ctx.beginPath(); ctx.moveTo(G.X(0),G.Y(0)); ctx.lineTo(G.X(2),G.Y(2*a2[2])); ctx.stroke(); }); ctx.globalAlpha=1;
    st.pts.forEach(function(p){ if (p.a!=="terre" && p.a!==A[0]) return; var a2=ASTRES.filter(function(q){ return q[0]===p.a; })[0], age=X.cl((st.t-p.t)*3,0,1); X.ball(ctx,G.X(p.m),G.Y(p.P),5*(1+0.6*(1-age)),a2[3],{stroke:"#fff",lw:1.3,flat:true}); });
    ctx.restore();
    var px=G.X(mk), py=G.Y(Math.min(ym,P)); ctx.save(); ctx.setLineDash([3,3]); ctx.strokeStyle="rgba(38,48,61,.45)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(px,Ax.B); ctx.moveTo(px,py); ctx.lineTo(Ax.L,py); ctx.stroke(); ctx.restore();
    ctx.strokeStyle=A[3]; ctx.lineWidth=2.6; ctx.beginPath(); ctx.arc(px,py,7,0,6.283); ctx.stroke();
    lines.forEach(function(a2){ var xe=Math.min(2,ym/a2[2]); X.T(ctx,a2[1],G.X(xe)-6,G.Y(xe*a2[2])+(xe<2?10:-12),{s:fs,w:800,c:a2[3],a:"right",halo:true}); });
    /* ---- poids sur chaque astre (même masse) : barres cliquables ---- */
    var bx0=gx0, by0=gy0+gh+8, bwid=gw2, bh2=(mob?colB:H-10-trayH-8)-by0; X.panel(ctx,bx0,by0,bwid,bh2,""); X.T(ctx,mob?"poids sur chaque astre":"même masse, poids sur chaque astre",bx0+12,by0+16,{s:mob?12:14,w:800,c:C.ink2,a:"left"});
    var rh2=(bh2-(mob?32:44))/5, nameW=mob?58:62, valW=mob?46:58, bl=bx0+14+nameW, br=bx0+bwid-10-valW; st.bars=[];
    ctx.strokeStyle="rgba(95,107,122,.35)"; ctx.lineWidth=1; ctx.setLineDash([2,3]); ctx.beginPath(); [5,10,15,20].forEach(function(v2){ var gx=Math.round(bl+(br-bl)*v2/20)+0.5; ctx.moveTo(gx,by0+30); ctx.lineTo(gx,by0+bh2-6); }); ctx.stroke(); ctx.setLineDash([]);
    if (!mob){ X.T(ctx,"10",bl+(br-bl)/2,by0+bh2-1,{s:11,w:700,c:C.muted,b:"bottom"}); X.T(ctx,"20 N",br,by0+bh2-1,{s:11,w:700,c:C.muted,b:"bottom"}); }
    ASTRES.forEach(function(a2,j){ var yy=by0+30+rh2*(j+0.5), sel=a2[0]===A[0], p2=mk*a2[2], wv=(br-bl)*Math.min(1,p2/20);
      if (sel){ ctx.fillStyle="rgba(31,95,168,.08)"; X.rr(ctx,bx0+4,yy-rh2/2+1,bwid-8,rh2-2,6); ctx.fill(); }
      X.ball(ctx,bx0+16,yy,mob?6:7,a2[3]); X.T(ctx,a2[1],bx0+27,yy,{s:mob?12:13,w:800,c:sel?C.ink:C.ink2,a:"left"});
      ctx.fillStyle="#e5eaf2"; X.rr(ctx,bl,yy-5,br-bl,10,5); ctx.fill(); ctx.fillStyle=a2[3]; X.rr(ctx,bl,yy-5,Math.max(6,wv),10,5); ctx.fill();
      if (p2>20){ ctx.strokeStyle="#ffffff"; ctx.lineWidth=2.4; [-8,-3].forEach(function(d){ ctx.beginPath(); ctx.moveTo(br+d-3,yy+7); ctx.lineTo(br+d+3,yy-7); ctx.stroke(); }); }
      X.T(ctx,X.fx(p2,p2<10?2:1)+" N",bx0+bwid-10,yy,{s:mob?12:14,w:800,c:sel?C.red:C.ink2,a:"right"}); st.bars.push([bx0,yy-rh2/2,bwid,rh2]); });
    /* ---- masses disponibles ---- */
    var tx0=mob?14:gx0+4, tx1=W-14, ty=H-10-14; st.tray=[]; X.rail(ctx,tx0,tx1,ty,7);
    SET.forEach(function(g,i){ var x=tx0+(tx1-tx0)*(i+0.5)/SET.length, s2=mob?0.72:0.82, h=mh(g)*s2+3; if (used[i]){ ctx.save(); ctx.setLineDash([3,3]); ctx.strokeStyle="rgba(60,70,85,.35)"; ctx.lineWidth=1; ctx.strokeRect(x-15*s2,ty-h-1,30*s2,h); ctx.restore(); st.tray.push(null); return; }
      disc(ctx,x,ty-h+2,g,s2,false); X.T(ctx,g>=1000?"1 kg":g+" g",x,ty-h-10,{s:mob?12:13,w:800,c:C.ink2}); st.tray.push([x-22,ty-h-20,44,h+24]); });
    if (!mob) X.say(ctx,"clique une masse pour l'accrocher",(tx0+tx1)/2,ty-64,{s:mob?12:13,w:700,c:C.muted,max:tx1-tx0});
    /* ---- en-tête ---- */
    var Pt=X.fx(P,P<10?2:1), lieu=A[0]==="terre"?"la Terre":A[0]==="lune"?"la Lune":A[1];
    X.head(ctx,10,8,W-20,hh,"P = "+Pt+" N",(dm.on&&st.seq>=6?"même masse, autre astre : ":"")+"P = m × g = "+X.fx(mk,3)+" × "+F(A[2],1)+" sur "+lieu,{right:["m = "+X.fx(mk,3)+" kg",C.blue],s:mob?24:28,c:C.red,rs:mob?15:18,ss:14});
    ro.set(0,X.fx(mk,3)+" kg"); ro.set(1,Pt+" N"); ro.set(2,X.fx(A[2]/9.8,2)+" ×");
    nt.set("Masse : "+X.fx(mk,3)+" kg sur tous les astres. Poids : P = m × g = "+X.fx(mk,3)+" × "+F(A[2],1)+" = <b>"+Pt+" N</b> sur "+lieu+". Le dynamomètre ("+cal+" N) mesure ce poids ; sur le graphique, la pente de chaque droite est g."+(cal>20?" (Au-delà de 20 N, on prend le dynamomètre de 50 N.)":""),"ok");
  });
});

/* ---------- 2 · Représenter une force ---------- */
var SCEN=[
 {n:"Poids d'une caisse de 4 kg posée sur le sol (g = 9,81 N/kg)", sc:10, F:4*9.81, ang:90, org:function(b){return [b.cx,b.cy];}, lab:"centre de gravité de la caisse"},
 {n:"Réaction du sol sur la même caisse (au repos)", sc:10, F:4*9.81, ang:-90, org:function(b){return [b.cx,b.by];}, lab:"point de contact avec le sol"},
 {n:"Une personne tire un traîneau avec une corde horizontale : force de 25 N vers la droite", sc:10, F:25, ang:0, org:function(b){return [b.rx,b.cy];}, lab:"point d'attache de la corde"},
 {n:"Poids de la même caisse de 4 kg sur la Lune (g = 1,62 N/kg)", sc:2, F:4*1.62, ang:90, org:function(b){return [b.cx,b.cy];}, lab:"centre de gravité de la caisse"}
];
/* <v8 p3-c07-dessiner-force> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la flèche d'une force se construit en quatre temps (point, direction, sens, valeur), puis l'élève la trace lui-même sur la figure */
var M = D.M, H = 620, PI = Math.PI, n1 = function(v){ return D.nz(v, 1); };
var SI = [
  {o:"caisse", F:4 * 9.81, sc:10, a:PI / 2, p:"G", n:"P", q:"le poids de la caisse", eq:[["*m* × *g*"], " = 4 × 9,81"], su:"la caisse de 4 kg est posée sur le sol (g = 9,81 N/kg)"},
  {o:"caisse", F:4 * 9.81, sc:10, a:-PI / 2, p:"C", n:"R", q:"la réaction du sol", eq:[["*P*"], ""], su:"le sol pousse la caisse, qui reste au repos"},
  {o:"luge", F:25, sc:10, a:0, p:"A", n:"F", q:"la traction de la corde", eq:null, su:"une corde horizontale tire la luge avec 25 N"},
  {o:"lune", F:4 * 1.62, sc:2, a:PI / 2, p:"G", n:"P", q:"le poids sur la Lune", eq:[["*m* × *g*"], " = 4 × 1,62"], su:"la même caisse de 4 kg, mais g = 1,62 N/kg"}];
var PT = {G:["centre de gravité *G*", "*G*"], C:["contact avec le sol", "contact sol"], A:["attache de la corde", "attache"], T:["dessus de la caisse", "dessus"]};
SFA.sim({
  id:"p3-c07-dessiner-force", ch:"c07", tag:"Géométrie",
  titre:"Représente la force : point, direction, sens, valeur",
  resume:"Une force se dessine en quatre temps : le point, la direction, le sens, puis la valeur mesurée à la règle.",
  but:"Regarde la flèche se construire, puis trace-la toi-même : appuie sur un des points de la figure, glisse, relâche. La règle suit ta flèche et la liste te dit ce qui est juste et ce qu'il faut corriger.",
  aRetenir:"Une force se représente par une flèche qui indique son point d'application (où elle s'exerce), sa direction (la droite), son sens et sa valeur (longueur de la flèche selon l'échelle, par exemple 1 cm pour 10 N).",
  piege:"Le poids s'applique au centre de gravité et pointe vers le bas ; la réaction du support s'applique au contact et pointe vers le haut. Si l'objet est au repos et ne subit que ces deux forces, elles ont la même valeur : une flèche trop courte ou trop longue est une erreur de valeur.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29, T0 = 0, G = null, ar = null, drag = null, wake = 5;
    var sel = k.select("Situation", [[0, "Le poids d'une caisse de 4 kg"], [1, "La réaction du sol sur la caisse"], [2, "La traction d'une corde (25 N)"], [3, "Le poids de la caisse sur la Lune"]], 0, function(){ stop(); ar = null; });
    k.button("Montrer la flèche juste", function(){ stop(); var s = SI[+sel.value]; ar = {p:s.p, L:s.F / s.sc, a:s.a}; }, true);
    k.button("Effacer ma flèche", function(){ stop(); ar = null; });
    var demo = D.demo(k, function(){ ar = null; drive(0); }), ro = k.readouts(["Valeur de la force", "Échelle", "Longueur de la flèche", "Direction et sens"]), nt = D.note(k);
    function stop(){ demo.stop(); wake = 2; }
    /* phases de la démo : début, situation, puis les instants du point, de la direction, du sens, et la pousse de la flèche */
    var PH = [[0, 0, 3.2, 5.4, 7.6, 10, 12], [15.6, 1, 16.1, 16.7, 17.3, 17.9, 19.3], [21.6, 2, 22.1, 22.7, 23.3, 23.9, 25.2]];
    function ph(t){ var r = PH[0]; PH.forEach(function(p){ if (t >= p[0]) r = p; }); return r; }
    function drive(t){ var p = ph(t); if (+sel.value !== p[1]) sel.set(String(p[1])); }
    var TI = [[0, "Comment dessiner une force ?"],
      [3.2, [["1. Le point : "], ["*G*", "BL"]]],
      [5.4, [["2. La direction : "], ["verticale", "OR"]]],
      [7.6, [["3. Le sens : "], ["vers le bas", "VE"]]],
      [9.8, [["4. La valeur : "], ["39,2 N", "RO"]]],
      [12, [["4. La valeur : "], ["39,2 N", "RO"]], ["avec 1 cm pour 10 N, la flèche mesure 3,9 cm", "1 cm pour 10 N : 3,9 cm"], 1],
      [15.6, [["Le sol pousse : "], ["39,2 N", "RO"]], ["même valeur que le poids, sens opposé"]],
      [21.6, [["La corde tire : "], ["25 N", "RO"]]],
      [25.2, [["La corde tire : "], ["25 N", "RO"]], ["la flèche part de l'attache et mesure 2,5 cm", "depuis l'attache, 2,5 cm"], 1]];
    /* ---- gestes : le bout, l'origine, ou une nouvelle flèche ---- */
    c.pointer(function(type, q){ var p = V.pt(q), g = G; if (!g) return; wake = 6; var e = ar && bout(ar), on = ar && g.P[ar.p], near = function(a, r){ return a && Math.hypot(p.x - a[0], p.y - a[1]) < r; }, best = null, bd = 30;
      g.C.forEach(function(n){ var d = Math.hypot(p.x - g.P[n][0], p.y - g.P[n][1]); if (d < bd){ bd = d; best = n; } });
      if (type === "move"){ c.cv.style.cursor = !demo.on && (near(e, 24) || best) ? "grab" : "crosshair"; return; }
      if (type === "down"){ if (demo.on){ stop(); ar = null; e = null; } if (near(e, 24)) drag = "bout"; else if (best){ drag = "neuf"; ar = {p:best, L:0, a:g.s.a === PI / 2 ? PI / 2 : 0}; } else drag = null; }
      if (type === "drag" && drag && ar){ on = g.P[ar.p]; var dx = p.x - on[0], dy = p.y - on[1], a = Math.atan2(dy, dx), m = Math.round(a / (PI / 2)) * PI / 2; if (Math.abs(a - m) < 0.12) a = m; ar.L = D.clamp(Math.round(Math.hypot(dx, dy) / g.U * 10) / 10, 0, 6); ar.a = a; }
      if (type === "up"){ if (ar && ar.L < 0.3) ar = null; drag = null; } render(); });
    function bout(r){ var o = G.P[r.p]; return [o[0] + Math.cos(r.a) * r.L * G.U, o[1] + Math.sin(r.a) * r.L * G.U]; }
    /* ---- dessins au trait ---- */
    function trait(ctx, P, q, co, w){ var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var z = L[L.length - 1] * q, R = [P[0]]; if (q <= 0) return; for (i = 1; i < P.length; i++){ if (L[i] <= z + 1e-6) R.push(P[i]); else { var u = (z - L[i - 1]) / (L[i] - L[i - 1]); R.push([D.lerp(P[i - 1][0], P[i][0], u), D.lerp(P[i - 1][1], P[i][1], u)]); break; } } M.line(ctx, R, co, w); }
    function pave(ctx, x, y, w, h){ return function(z){ z.rect(x, y, w, h); }; }
    function caisse(ctx, x, y, s, q, diag){ var i, e = s * 0.13, x0 = x - s / 2, y0 = y - s, gr = M.pale(ctx, "EN", 0.62); if (q >= 1) M.zone(ctx, pave(ctx, x0, y0, s, s), "GR", 0.07);
      if (q > 0.5){ var v = D.u(q, 0.5, 1); for (i = 1; i < 5; i++){ var xx = x0 + e + (s - 2 * e) * i / 5; M.line(ctx, [[xx, y0 + e], [xx, y0 + e + (s - 2 * e) * v]], gr, 1); } trait(ctx, [[x0 + e, y0 + e], [x0 + s - e, y0 + e], [x0 + s - e, y - e], [x0 + e, y - e], [x0 + e, y0 + e]], v, "EN", 1.2); if (q >= 1) [[x0 + e / 2, y0 + e / 2], [x0 + s - e / 2, y0 + e / 2], [x0 + e / 2, y - e / 2], [x0 + s - e / 2, y - e / 2]].forEach(function(p){ M.cercle(ctx, p[0], p[1], 2, "EN", 1); }); }
      trait(ctx, [[x0, y0], [x0 + s, y0], [x0 + s, y], [x0, y], [x0, y0]], q, "EN", 2.2); if (diag > 0) [[x0, y0, x0 + s, y], [x0 + s, y0, x0, y]].forEach(function(p){ M.line(ctx, [[p[0], p[1]], [D.lerp(p[0], p[2], diag), D.lerp(p[1], p[3], diag)]], "GR", 1, [5, 4]); }); }
    /* luge de bois : deux montants, plateau, patin relevé à l'avant, et une caisse posée dessus */
    function luge(ctx, x, y, L, q, cb){ var h = L * 0.20, i, P = []; for (i = 0; i <= 14; i++){ var u = i / 14 * PI * 0.62; P.push([x + L * 0.90 + Math.sin(u) * L * 0.10, y - 2 - (1 - Math.cos(u)) * L * 0.115]); } trait(ctx, [[x + L * 0.02, y - 2]].concat(P).concat([[x + L * 0.94, y - h]]), q, "EN", 3); if (q < 0.5) return;
      [0.14, 0.50, 0.82].forEach(function(z){ M.line(ctx, [[x + L * z, y - 3], [x + L * (z + 0.03), y - h]], "EN", 2); }); M.zone(ctx, pave(ctx, x + L * 0.02, y - h - 8, L * 0.94, 8), "GR", 0.16); M.line(ctx, [[x + L * 0.02, y - h], [x + L * 0.96, y - h], [x + L * 0.96, y - h - 8], [x + L * 0.02, y - h - 8], [x + L * 0.02, y - h]], "EN", 1.8); caisse(ctx, x + L * (L < 200 ? 0.42 : 0.45), y - h - 9, cb, q, 0); }
    /* sol hachuré ; sur la Lune, trois petits cratères */
    function sol(ctx, x0, x1, y, off, lune){ var i, P = [], g = function(x){ var v = 0; if (lune) [[0.53, 15], [0.68, 25], [0.89, 18]].forEach(function(z){ var u = Math.abs(x - x0 - (x1 - x0) * z[0]) / z[1]; v += u < 1 ? (1 - u * u) * z[1] * 0.36 - 3.2 * u * u : -3.2 * Math.exp(-(u - 1) * 5); }); return y + v; }; for (i = x0; i <= x1; i += 2) P.push([i, g(i)]); M.line(ctx, P, "EN", 2.2);
      X2(ctx, x0, y - 6, x1 - x0, 34, function(){ for (i = x0 - 20 - (off % 8.5); i < x1 + 10; i += 8.5) M.line(ctx, [[i, g(i + 8) + 9], [i + 8, g(i + 8)]], "EN", 0.9); }); }
    function X2(ctx, x, y, w, h, fn){ ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); fn(); ctx.restore(); }
    /* règle graduée en centimètres, posée le long de la flèche */
    function regle(ctx, o, a, U, n, sd){ var b = a + sd * PI / 2, w = 27, e = 9, i, P = function(l, d){ return [o[0] + Math.cos(a) * l + Math.cos(b) * d, o[1] + Math.sin(a) * l + Math.sin(b) * d]; }, K = [P(-9, e), P(n * U + 10, e), P(n * U + 10, e + w), P(-9, e + w)];
      D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= 0.93; ctx.fillStyle = M.col(ctx, "FD"); ctx.beginPath(); K.forEach(function(p, j){ ctx[j ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.fill(); ctx.restore(); }); M.line(ctx, K.concat([K[0]]), "GR", 1.3);
      for (i = 0; i <= n * 10; i++) M.line(ctx, [P(i * U / 10, e), P(i * U / 10, e + (i % 10 ? i % 5 ? 4 : 7 : 10))], "GR", i % 10 ? 0.8 : 1.4); for (i = 0; i <= n; i++){ var t = P(i * U, e + 18); M.T(ctx, String(i), t[0], t[1], {s:14, c:"GR", a:"center"}); } }
    function coche(ctx, x, y, ok){ if (ok) M.line(ctx, [[x - 5, y], [x - 1, y + 5], [x + 6, y - 6]], "EN", 2.2); else { M.line(ctx, [[x - 4.5, y - 4.5], [x + 4.5, y + 4.5]], "RO", 2.2); M.line(ctx, [[x + 4.5, y - 4.5], [x - 4.5, y + 4.5]], "RO", 2.2); } }
    function nomDir(a){ var z = Math.abs(Math.sin(a)); return z > 0.999 ? "verticale" : z < 0.001 ? "horizontale" : "oblique"; }
    function nomSens(a){ var x = Math.cos(a), y = Math.sin(a); return Math.abs(x) < 0.01 ? (y > 0 ? "vers le bas" : "vers le haut") : Math.abs(y) < 0.01 ? (x > 0 ? "vers la droite" : "vers la gauche") : (y > 0 ? "en bas" : "en haut") + (x > 0 ? " à droite" : " à gauche"); }
    /* ---- page ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 430, on = demo.on, t = demo.t, p = ph(t), s = SI[+sel.value], h = D.titre(t, TI), U = mob ? 45 : 53, cb = mob ? Math.min(150, W * 0.395) : 182, lg = s.o === "luge", gy = lg ? 492 : mob ? 404 : 392, cx = mob ? W * 0.255 : Math.max(146, W * 0.27), Ls = mob ? W * 0.47 : 236, lx = mob ? 18 : 30;
      M.page(ctx, W, H); var P = lg ? {A:[lx + Ls * 0.96 + 2, gy - Ls * 0.20 - 4], G:[lx + Ls * (mob ? 0.42 : 0.45), gy - Ls * 0.20 - 9 - cb / 2], C:[lx + Ls * 0.45, gy]} : {G:[cx, gy - cb / 2], C:[cx, gy], T:[cx, gy - cb]}; G = {P:P, C:Object.keys(P), U:U, s:s};
      /* état : combien de chaque information est déjà dessiné */
      var q = on ? [D.u(t, p[2], p[2] + 0.35), D.ease(D.u(t, p[3], p[3] + 0.8)), D.u(t, p[4], p[4] + 0.4), D.ease(D.u(t, p[5], p[6]))] : [1, 1, 1, 1], r = on ? {p:s.p, L:s.F / s.sc * q[3], a:s.a} : ar;
      var okP = r && r.p === s.p, okD = r && nomDir(r.a) === nomDir(s.a), okS = okD && Math.cos(r.a - s.a) > 0.99, okV = r && Math.abs(r.L - s.F / s.sc) <= 0.151, faux = []; if (!on && r){ if (!okP) faux.push("le point"); if (!okD) faux.push("la direction"); else if (!okS) faux.push("le sens"); if (!okV) faux.push("la valeur"); }
      var juste = r && !faux.length, V0 = r ? r.L * s.sc : 0, ex = Math.abs(s.F * 10 - Math.round(s.F * 10)) < 1e-6, eg = ex ? " = " : " ≈ ", FN = n1(s.F) + " N", lc = n1(s.F / s.sc);
      if (on) M.head(ctx, W, h[1], h[2], h[3] ? 1 : D.u(t, h[0], h[0] + 0.3));
      else if (!r) M.head(ctx, W, mob ? "À toi de tracer la flèche" : [["À toi : trace "], [s.q, "RO"]], [s.su, s.q]);
      else if (juste) M.head(ctx, W, [["Flèche juste : "], [FN + " " + nomSens(s.a), "RO"]], ["les quatre informations sont correctes"]);
      else M.head(ctx, W, [["À corriger : "], [faux.length > 2 ? faux.length + " points" : faux.join(" et "), "RO"]], !okP ? ["cherche où la force s'exerce sur l'objet", "où la force s'exerce-t-elle ?"] : !okD ? ["la force est " + nomDir(s.a) + " : redresse la flèche", "la force est " + nomDir(s.a)] : !okS ? ["bonne droite, mais la flèche pointe du mauvais côté", "la flèche pointe du mauvais côté"] : ["longueur attendue = " + FN + " ÷ " + s.sc + " N par cm", FN + " ÷ " + s.sc + " N par cm"]);
      /* équation : la force, puis la longueur de la flèche */
      var ve = {v:s.n, c:"RO"}, E, ecm = {f:[[FN, "RO"], [s.sc + " N par cm", "EN"]]}, tl = on ? t >= p[6] - 0.2 : juste, val = !on || t >= p[5] - 0.2;
      if (tl) E = [["longueur = ", "EN"], ecm, [eg, "EN"], [lc + " cm", "RO"]]; else { E = [["*" + s.n + "*", "RO"], [" = ", "EN"]]; if (s.eq) E.push([s.eq[0][0], "EN"]); if (val && s.eq){ if (s.eq[1]) E.push([s.eq[1], "EN"]); E.push([eg, "EN"]); } if (!s.eq) E.push([FN, "RO"]); else if (val) E.push([FN, "RO"]); }
      M.eq(ctx, E, W / 2, 120, {s:mob ? 31 : 36, mx:W - 36});
      /* figure */
      var avance = on && lg ? Math.max(0, t - 25.2) * 26 + Math.max(0, t - 25.2) * Math.max(0, t - 25.2) * 3 : 0;
      sol(ctx, 20, W - 20, gy + 1, avance, s.o === "lune");
      var xk = lg ? lx + Ls * (mob ? 0.42 : 0.45) : cx, yk = lg ? gy - Ls * 0.20 - 9 : gy; if (lg) luge(ctx, lx, gy, Ls, 1, cb); else caisse(ctx, cx, gy, cb, 1, on ? p[1] === 0 ? D.ease(D.u(t, 2.7, 3.3)) : 0 : s.p === "G" ? 1 : 0); M.T(ctx, "4 kg", xk - cb / 2 + cb * 0.19, yk - cb * 0.79, {s:mob ? 16 : 19});
      if (lg){ M.line(ctx, [[P.A[0], P.A[1]], [W - 20, P.A[1]]], "GR", 2.2); M.cercle(ctx, P.A[0] - 1, P.A[1], 5, "EN", 1.6, true); if (!mob) M.T(ctx, "corde", W - 22, P.A[1] - 15, {s:15, c:"GR", st:"i", a:"right"}); }
      /* le poids reste en gris pendant la réaction */
      if (on && p[1] === 1 && q[3] > 0.9){ ctx.save(); ctx.globalAlpha = D.u(t, 19.2, 19.8); M.fl(ctx, P.G[0], P.G[1], P.G[0], P.G[1] + s.F / s.sc * U, M.pale(ctx, "EN", 0.45), 2.4); M.nomvec(ctx, "P", "", P.G[0] + 20, P.G[1] + s.F / s.sc * U - 10, 20, M.pale(ctx, "EN", 0.35), "center"); ctx.restore(); }
      if (r){ var o = P[r.p], ca = Math.cos(r.a), sa = Math.sin(r.a), e = [o[0] + ca * r.L * U, o[1] + sa * r.L * U];
        /* direction : la droite qui porte la force */
        if (q[1] > 0){ var l1 = on ? (sa > 0.9 ? [-(cb / 2 + 14), 4.9 * U] : sa < -0.9 ? [-36, 4.5 * U] : [-0.4 * U, W - 24 - o[0]]) : [-0.9 * U, (r.L + 0.9) * U]; X2(ctx, 14, 156, W - 28, H - 200, function(){ M.line(ctx, [[o[0] + ca * l1[0] * q[1], o[1] + sa * l1[0] * q[1]], [o[0] + ca * l1[1] * q[1], o[1] + sa * l1[1] * q[1]]], "OR", 2, [8, 5]); }); }
        /* règle */
        if (q[3] > 0 && r.L > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, q[3] * 5); regle(ctx, o, r.a, U, Math.max(Math.abs(ca) > 0.9 ? 3 : 4, Math.ceil(r.L - 0.05)), sa > 0.5 ? -1 : 1); ctx.restore(); }
        /* sens : chevrons qui filent le long de la droite */
        if (q[2] > 0 && (on ? q[3] < 1 : 0)) for (var i = 0; i < 4; i++){ var z = ((T0 * 0.35 + i / 4) % 1), d = (0.15 + z * 3.9) * U, X = o[0] + ca * d, Y = o[1] + sa * d; ctx.save(); ctx.globalAlpha = q[2] * Math.sin(PI * z); M.line(ctx, [[X - ca * 8 - sa * 8, Y - sa * 8 + ca * 8], [X, Y], [X - ca * 8 + sa * 8, Y - sa * 8 - ca * 8]], "VE", 3.4); ctx.restore(); }
        if (r.L * U > 3) M.fl(ctx, o[0], o[1], e[0], e[1], "RO", 4.2, 15);
        if (r.L > 0.9 && !(on && p[1] === 1 && q[3] < 0.93)){ var sd = sa < -0.5 || Math.abs(sa) <= 0.5 ? -1 : 1; if (on || juste) M.nomvec(ctx, s.n, "", e[0] - ca * 14 - sa * 24 * sd, e[1] - sa * 14 + ca * 24 * sd, mob ? 24 : 27, "RO", "center"); }
        if (!on) M.cercle(ctx, e[0] - ca * 7, e[1] - sa * 7, 14, "RO", drag ? 2.4 : 1.5); }
      /* points possibles, et le point d'application en bleu */
      if (!on) G.C.forEach(function(n){ if (!r || r.p !== n){ if (r) M.cercle(ctx, P[n][0], P[n][1], 6, "GR", 1.6, true); else M.poi(ctx, P[n][0], P[n][1], "BL", 7.5, T0 + n.length * 0.3); } });
      if (r && q[0] > 0){ var oo = P[r.p]; M.pt(ctx, oo[0], oo[1], "BL", 7.5 * (0.4 + 0.6 * q[0])); if (r.p === "G" && Math.abs(Math.cos(r.a)) < 0.5) M.T(ctx, "*G*", oo[0] - 20, oo[1] + 2, {s:20, c:"BL", a:"center", fond:1}); }
      if (!on && !r) M.T(ctx, mob ? "pars d'un point, glisse, relâche" : "pars d'un des points bleus, glisse, relâche", W / 2, H - 34, {s:17, st:"i", c:"GR", a:"center"});
      /* la liste des quatre informations : elle sert de légende */
      var xl = mob ? W * 0.52 : W * 0.555, yl = mob ? 186 : 196, pas = mob ? 41 : 48, LI = [["point", "BL", r && q[0] > 0.5 ? M.pick(ctx, PT[r.p], mob ? 16 : 18, "", W - xl - 30) : "?", okP], ["direction", "OR", r && q[1] > 0.3 ? nomDir(r.a) : "?", okD], ["sens", "VE", r && q[2] > 0.5 ? nomSens(r.a) : "?", okS], ["valeur", "RO", r && q[3] > 0 ? (on && q[3] >= 1 || juste ? FN + ", soit " + lc + " cm" : n1(V0) + " N, soit " + n1(r.L) + " cm") : "?", okV]];
      LI.forEach(function(l, i){ var y = yl + i * pas; M.T(ctx, l[0], xl, y, {s:mob ? 15 : 16, st:"i", c:l[1]}); M.T(ctx, l[2], xl, y + (mob ? 18 : 20), {s:mob ? 16 : 18, c:l[2] === "?" ? "GR" : "EN", mx:W - xl - 16}); if (!on && r) coche(ctx, xl - 15, y + (mob ? 17 : 19), l[3]); else if (on && l[2] !== "?") M.line(ctx, [[xl - 12, y - 7], [xl - 12, y + (mob ? 25 : 28)]], l[1], 2.4); });
      /* échelle */
      var xe = lg ? W / 2 : xl + U / 2 + (mob ? 18 : 34), ye = lg ? gy + 34 : gy + (mob ? 74 : 86); M.line(ctx, [[xe - U / 2, ye], [xe + U / 2, ye]], "EN", 2); [-1, 1].forEach(function(z){ M.line(ctx, [[xe + z * U / 2, ye - 6], [xe + z * U / 2, ye + 6]], "EN", 2); }); M.T(ctx, "1 cm pour " + s.sc + " N", xe, ye + 22, {s:mob ? 16 : 17.5, st:"i", c:"GR", a:"center"}); V.end();
      /* cases et note */
      var vu = !on || q[3] > 0; ro.set(0, vu ? (ex ? "" : "≈ ") + FN : "?"); ro.set(1, "1 cm pour " + s.sc + " N"); ro.set(2, r && r.L > 0 ? n1(r.L) + " cm (" + n1(V0) + " N)" : "pas encore tracée"); ro.set(3, r && q[2] > 0.5 ? nomDir(r.a) + ", " + nomSens(r.a) : "?");
      nt(on ? "La flèche se construit dans cet ordre : d'abord le point, puis la droite, le sens, et la longueur en dernier." : !r ? "Trois points sont proposés sur la figure : un seul est le point d'application de cette force. Longueur de la flèche = valeur ÷ échelle." : juste ? "Ta flèche dit tout : " + s.q + " s'applique au bon endroit, sur la bonne droite, dans le bon sens, avec " + lc + " cm pour " + FN + "." : "Ta flèche représente " + n1(V0) + " N. Attrape son bout rouge pour la corriger, ou repars d'un autre point.", !on && r && !juste ? "warn" : ""); }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag || !ar) render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c07-dessiner-force> */

/* ---------- 3 · Ressort et loi de Hooke (schéma 2D plat) ---------- */
SIM("p3-c07-ressort", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*1.0); }, function(w){ return Math.round(w*1.55); });
  S.studioDark(c, {"#6f8db3":"#5d6f89", "#3d5f8c":"#344257", "#fff":"#eef3fa"});   /* studio : masses marquées en acier sombre, inscription claire */
  function user(){ dm.stop(); }
  var kk = k.select("Ressort",[["20","Ressort mou : k = 20 N/m"],["40","Ressort moyen : k = 40 N/m"],["80","Ressort raide : k = 80 N/m"]],"40",function(){ user(); });
  var m = k.slider("Masse accrochée",0,600,50,200,"g",user);
  var ro = k.readouts(["Force exercée (poids)","Allongement","Raideur (force ÷ allongement)"]);
  var pts=[];
  function note(){ if(m.value>0 && m.value*0.00981<=4.5){ var F0=m.value*0.00981, K=+kk.value; if (!pts.some(function(p){ return p.k===K&&Math.abs(p.F-F0)<1e-9; })) pts.push({F:F0,k:K,t:st.t}); } }
  k.button("Noter la mesure",function(){ user(); note(); },true);
  k.button("Effacer les mesures",function(){ user(); pts=[]; });
  var dm = X.demo(k, function(){ pts=[]; m.set(0); kk.set("40"); });
  var nt = k.note("","");
  var SET=[200,200,100,50,50], L0=10;
  function comp(v){ var used=[false,false,false,false,false], r=v; for (var i=0;i<SET.length;i++){ if (SET[i]<=r){ used[i]=true; r-=SET[i]; } } return used; }
  var st={t:0, x:0, v:0, drag:null, tray:[], stack:null, sc:7};
  if (dm.on) m.set(0);
  function mh(g){ return g===200?4.2:g===100?2.9:2.0; }
  function inStack(p){ var s=st.stack; return s && p.x>s[0]-6&&p.x<s[0]+s[2]+6&&p.y>s[1]&&p.y<s[1]+s[3]; }
  c.pointer(function(ty,p){
    if (ty==="down"){ for (var i=0;i<st.tray.length;i++){ var b=st.tray[i]; if (b && Math.abs(p.x-b[0])<b[2] && p.y>b[1]-b[3] && p.y<b[1]+8){ user(); if (m.value+SET[i]<=600) m.set(m.value+SET[i]); k.redraw(); return; } }
      if (inStack(p) && m.value>0){ user(); st.drag={y:p.y,x0:st.x,moved:false}; } }
    else if (ty==="drag" && st.drag){ var dy=(p.y-st.drag.y)/st.sc; if (Math.abs(p.y-st.drag.y)>4) st.drag.moved=true; st.x=X.cl(st.drag.x0+dy,0,30); st.v=0; k.redraw(); }
    else if (ty==="up" && st.drag){ if (!st.drag.moved){ var u=comp(m.value), last=-1; for (var j=SET.length-1;j>=0;j--) if (u[j]){ last=j; break; } if (last>=0) m.set(m.value-SET[last]); } st.drag=null; }
    if (ty==="move"){ var on=st.tray.some(function(b){ return b&&Math.abs(p.x-b[0])<b[2]&&p.y>b[1]-b[3]&&p.y<b[1]+8; }); c.cv.style.cursor=on?"pointer":inStack(p)?"ns-resize":"default"; } });
  var DEMO=[0,50,100,200,300,400], lastSeq=-1;
  var lp = k.loop(function(dt){ st.t+=dt;
    if (dm.on){ dm.t+=dt; var T0=dm.t%16, seq=Math.min(5,Math.floor(T0/2.2)); if (T0>14.5){ if (lastSeq!==9){ m.set(0); lastSeq=9; } } else if (seq!==lastSeq){ if (seq===0) pts=[]; else note(); m.set(DEMO[seq]); lastSeq=seq; if (seq===0) kk.set("40"); } }
    var K=+kk.value, Fn=m.value/1000*9.81, xeq=Math.min(25,Fn/K*100), me=Math.max(m.value/1000,0.02), w2=K/me;
    if (!st.drag){ var sub=4; for (var i=0;i<sub;i++){ var h=dt/sub; var a=-w2*(st.x-xeq)-2*0.12*Math.sqrt(w2)*st.v; st.v+=a*h; st.x+=st.v*h; } }
    k.redraw(); }); lp.play();
  /* masse marquée : rectangle en léger volume, crochet au-dessus */
  function mass(ctx,x,yTop,g,s,lab){ var h=mh(g)*s, w=4.4*s, y0=yTop+0.8*s;
    ctx.strokeStyle="#59636f"; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(x,yTop); ctx.lineTo(x,y0); ctx.stroke();
    ctx.save(); ctx.shadowColor="rgba(15,27,45,.12)"; ctx.shadowBlur=4; ctx.shadowOffsetY=1; ctx.fillStyle=X.lg(ctx,0,y0,0,y0+h,[[0,"#6f8db3"],[1,"#3d5f8c"]]); X.rr(ctx,x-w/2,y0,w,h,2.5); ctx.fill(); ctx.restore();
    ctx.fillStyle="rgba(255,255,255,.25)"; ctx.fillRect(x-w/2+2,y0+1.5,w-4,1.5);
    if (lab) X.T(ctx,g+" g",x-w/2-5,y0+h/2+0.5,{s:11,w:700,c:C.ink2,a:"right",halo:true}); else if (h>=13) X.T(ctx,g+" g",x,y0+h/2+0.5,{s:11,w:800,c:"#fff"});
    return y0+h; }
  function spring(ctx,x,y0,y1,n,amp,col){ ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=2.2; ctx.lineJoin="round"; ctx.lineCap="round"; var s=y1-y0, e=Math.min(10,s*0.08); ctx.beginPath(); ctx.moveTo(x,y0); ctx.lineTo(x,y0+e);
    for (var i=0;i<n*2;i++){ var t=(i+0.5)/(n*2); ctx.lineTo(x+(i%2?-amp:amp),y0+e+(s-2*e)*t); } ctx.lineTo(x,y1-e); ctx.lineTo(x,y1); ctx.stroke(); ctx.restore(); }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, K=+kk.value, Fn=m.value/1000*9.81, dl=Fn/K, over=Fn>4.5, xs=st.x;
    X.flatBg(ctx,W,H);
    /* en-tête */
    var hh = mob? 66 : 70;
    var sub = over ? "limite d'élasticité dépassée : le ressort reste déformé" : dm.on ? (m.value>0?"on accroche "+m.value+" g : F ÷ Δℓ reste égal à "+K+" N/m":"on accroche les masses une à une") : m.value>0 ? "F ÷ Δℓ = "+F(Fn/dl,0)+" N/m : c'est la raideur k du ressort" : "clique une masse pour l'accrocher";
    X.head(ctx,10,8,W-20,hh,over?"hors du domaine élastique":"Δℓ = "+X.fx(dl*100,1)+" cm",sub,{right:["F = "+X.fx(Fn,2)+" N",C.red],s:mob?24:28,subc:over?"#9b2c1e":C.muted});
    /* zone du ressort (unités : cm) */
    var top = hh+34;
    var sc = (H-top-8)/(L0+25+16); st.sc=sc;
    var sx = Math.max(W*0.2,7*sc+10), ySup = top;
    X.hatch(ctx,sx-7*sc,sx+7*sc,ySup);
    var yBot = ySup+(L0+xs)*sc, y0z = ySup+L0*sc, col = over?C.red:C.line;
    spring(ctx,sx,ySup,yBot,12,2.2*sc,col);
    /* règle graduée */
    var rx = sx+5.2*sc, rw = Math.max(26,3*sc);
    ctx.save(); ctx.shadowColor="rgba(15,27,45,.10)"; ctx.shadowBlur=5; ctx.fillStyle="#fbfaf4"; ctx.fillRect(rx,y0z-1.5*sc,rw,28*sc); ctx.restore(); ctx.strokeStyle="#c9c3ad"; ctx.lineWidth=1; ctx.strokeRect(rx+0.5,y0z-1.5*sc+0.5,rw-1,28*sc-1);
    for (var cm=0;cm<=26;cm++){ var yy=y0z+cm*sc, big=cm%5===0; ctx.strokeStyle="#3b3524"; ctx.lineWidth=big?1.3:0.8; ctx.beginPath(); ctx.moveTo(rx,yy); ctx.lineTo(rx+(big?rw*0.42:rw*0.24),yy); ctx.stroke(); if (big && cm>0) X.T(ctx,String(cm),rx+rw*0.72,yy,{s:11,w:700,c:"#3b3524"}); }
    X.T(ctx,"cm",rx+rw*0.7,y0z+1.6,{s:11,w:700,c:"#3b3524"});
    /* zéro (ressort à vide) et index */
    ctx.save(); ctx.setLineDash([4,4]); ctx.strokeStyle="rgba(18,122,90,.75)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(sx-5*sc,y0z); ctx.lineTo(rx,y0z); ctx.stroke(); ctx.restore();
    ctx.strokeStyle=C.red; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(sx+2,yBot); ctx.lineTo(rx-1,yBot); ctx.stroke(); ctx.fillStyle=C.red; ctx.beginPath(); ctx.moveTo(rx,yBot); ctx.lineTo(rx-6,yBot-3.5); ctx.lineTo(rx-6,yBot+3.5); ctx.closePath(); ctx.fill();
    /* masses accrochées */
    var used=comp(m.value), yCur=yBot, stTop=yBot;
    for (var j=0;j<SET.length;j++) if (used[j]) yCur=mass(ctx,sx,yCur,SET[j],sc,true);
    st.stack=m.value>0?[sx-2.2*sc,stTop,4.4*sc,yCur-stTop]:null;
    /* allongement */
    if (Math.abs(xs)>0.15){ var ax=sx-4*sc; X.arrow(ctx,ax,y0z,ax,yBot,C.green,2); X.T(ctx,"Δℓ",ax-8,(y0z+yBot)/2,{s:14,w:800,c:C.green,a:"right",halo:true}); }
    /* poids : appliqué au centre de la charge, vers le bas */
    if (m.value>0){ var gy=(stTop+yCur)/2, pl=Fn*15; X.arrow(ctx,sx,gy,sx,gy+pl,C.red,3); ctx.fillStyle=C.red; ctx.beginPath(); ctx.arc(sx,gy,3,0,6.283); ctx.fill(); X.T(ctx,"P",sx+8,gy+pl-4,{s:14,w:800,c:C.red,a:"left",halo:true}); }
    /* graphique F = f(Δℓ) */
    var gx0 = mob? W*0.42 : W*0.45, gw = W-10-gx0, gy0 = top-6, gh = mob? Math.min(gw*1.25,H-gy0-100) : Math.min(gw*1.05,H-gy0-96);
    X.panel(ctx,gx0,gy0,gw,gh,"F = f(Δℓ) · k = "+K+" N/m");
    var A={L:gx0+30,R:gx0+gw-14,T:gy0+42,B:gy0+gh-28}, G=X.axes(ctx,A,{xmax:25,ymax:6,xs:5,ys:1,xlab:10,ylab:2,yl:"F (N)",xl:"Δℓ (cm)"});
    ctx.save(); ctx.beginPath(); ctx.rect(A.L,A.T-4,A.R-A.L,A.B-A.T+4); ctx.clip();
    ctx.strokeStyle="rgba(200,64,46,.45)"; ctx.setLineDash([4,4]); ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(A.L,G.Y(4.5)); ctx.lineTo(A.R,G.Y(4.5)); ctx.stroke();
    ctx.setLineDash([]); ctx.strokeStyle=C.blue; ctx.lineWidth=2.4; ctx.beginPath(); ctx.moveTo(G.X(0),G.Y(0)); ctx.lineTo(G.X(4.5/K*100),G.Y(4.5)); ctx.stroke();
    ctx.setLineDash([5,4]); ctx.strokeStyle=C.red; ctx.beginPath(); ctx.moveTo(G.X(4.5/K*100),G.Y(4.5)); ctx.lineTo(G.X(6/K*100),G.Y(6)); ctx.stroke(); ctx.restore();
    X.T(ctx,"limite 4,5 N",A.R-2,G.Y(4.5)-9,{s:11,w:700,c:"#9b2c1e",a:"right",halo:true});
    pts.forEach(function(p){ var age=X.cl((st.t-(p.t||0))*3,0,1), r=4.5*(1+0.6*(1-age)); X.ball(ctx,G.X(p.F/p.k*100),G.Y(p.F),r,p.k===K?C.blue:"#9aa4b1",{stroke:"#fff",flat:true}); });
    if (m.value>0){ var px=Math.min(G.X(25),G.X(xs)), py=G.Y(Math.min(6,Fn)); ctx.save(); ctx.setLineDash([3,3]); ctx.strokeStyle="rgba(38,48,61,.45)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(px,A.B); ctx.moveTo(px,py); ctx.lineTo(A.L,py); ctx.stroke(); ctx.restore(); ctx.strokeStyle=over?C.red:C.blue; ctx.lineWidth=2.4; ctx.beginPath(); ctx.arc(px,py,6,0,6.283); ctx.stroke(); }
    /* masses disponibles, sous le graphique */
    st.tray=[]; var tx0 = gx0+4, tx1 = W-12, ty = Math.min(H-26,gy0+gh+(mob?56:62)), ts = Math.min(sc*1.15,(tx1-tx0)/SET.length/5.2);
    X.rail(ctx,tx0-4,tx1+2,ty,7);
    SET.forEach(function(g,i){ var x=tx0+(tx1-tx0)*(i+0.5)/SET.length; if (used[i]){ ctx.save(); ctx.setLineDash([3,3]); ctx.strokeStyle="rgba(60,70,85,.35)"; ctx.lineWidth=1; ctx.strokeRect(x-2.2*ts,ty-(mh(g)+0.8)*ts,4.4*ts,(mh(g)+0.8)*ts); ctx.restore(); st.tray.push(null); return; }
      var hh2=(mh(g)+0.8)*ts; mass(ctx,x,ty-hh2,g,ts); st.tray.push([x,ty,2.4*ts,hh2+4]); });
    X.say(ctx,st.drag?"lâche : le ressort oscille":(mob?"clique une masse":m.value>0?"clique une masse · tire la charge vers le bas":"clique une masse pour l'accrocher"),(tx0+tx1)/2,ty+19,{s:12,w:600,c:C.muted,max:tx1-tx0});
    ro.set(0,X.fx(Fn,2)+" N"); ro.set(1,over?"hors du domaine élastique":X.fx(dl*100,1)+" cm"); ro.set(2,over?"—":Fn>0?F(Fn/dl,0)+" N/m":"—");
    nt.set(over?"<b>Limite d'élasticité dépassée</b> (F &gt; 4,5 N) : le ressort s'étire de façon permanente, F = k·Δℓ n'est plus valable. Le pointillé est hors modèle.":"F = m·g = "+X.fx(m.value/1000,3)+" × 9,81 = "+X.fx(Fn,2)+" N ; Δℓ = F / k = "+X.fx(Fn,2)+" / "+K+" = "+X.fx(dl*100,1)+" cm. Note plusieurs mesures : les points sont alignés sur une droite passant par l'origine.","ok");
  });
});

/* ---------- 4 · Balances en orbite ---------- */
var LIEUX=[["terre","Sur la Terre",9.81,false],["lune","Sur la Lune",1.62,false],["iss","Dans la station spatiale (400 km)",8.69,true],["loin","Très loin de tout astre",0.0,true]];
var INSTR=[["pese","Pèse-personne à ressort (étalonné sur Terre)"],["dyn","Dynamomètre"],["plat","Balance à plateaux"],["iner","Balance d'inertie (oscillations)"]];
/* <v8 p3-c07-balance-orbite> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : le même astronaute sur quatre instruments, dans quatre petits mondes vus en coupe */
var Q = D.Q, H = 620, PI = Math.PI;
var LI = [["terre", "Sur la Terre", 9.81, "Terre"], ["lune", "Sur la Lune", 1.62, "Lune"], ["iss", "Dans la station spatiale (400 km)", 8.69, "Station"], ["loin", "Très loin de tout astre", 0, "Très loin"]];
var IN = [["pese", "Pèse-personne à ressort (étalonné sur Terre)", "Pèse-personne"], ["dyn", "Dynamomètre", "Dynamomètre"], ["plat", "Balance à plateaux", "Balance à plateaux"], ["iner", "Balance d'inertie (oscillations)", "Balance d'inertie"]];
var KR = 700;   /* raideur du siège de la balance d'inertie, en N/m (valeur d'exemple, siège de masse négligée) */
SFA.sim({
  id:"p3-c07-balance-orbite", ch:"c07", tag:"Pour aller plus loin",
  titre:"Peser un astronaute : quelle balance fonctionne où ?",
  resume:"Le même astronaute de 70 kg sur la Terre, sur la Lune et en orbite : une seule balance marche partout.",
  but:"Choisis un instrument, puis clique sur un lieu dans la carte du bas (ou prends les listes). Compare ce que lit l'instrument avec la vraie masse. Glisse la maquette pour la tourner.",
  aRetenir:"La masse ne change jamais. Un pèse-personne ou un dynamomètre mesurent une force : sur la Lune, un pèse-personne étalonné sur Terre indique 6 fois trop peu de « kilogrammes ». Dans la station spatiale, tout tombe en même temps (chute libre) : les instruments qui utilisent le poids n'indiquent rien. Seule la balance d'inertie marche partout.",
  piege:"Dans la station, l'astronaute n'est pas « sans pesanteur » : la Terre l'attire presque autant qu'au sol (g ≈ 8,7 N/kg). Il flotte parce qu'il est en chute libre avec la station, pas parce que l'attraction a disparu.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, tc = 9, mem = {}, orb = Q.orbite(c), G = {R:[]}, prec = null, hov = -1;
    var lieu = k.select("Lieu", LI.map(function(l){ return [l[0], l[1]]; }), "terre", chg), ins = k.select("Instrument", IN.map(function(i){ return [i[0], i[1]]; }), "pese", chg), ms = k.slider("Masse de l'astronaute", 20, 100, 5, 70, "kg", function(){ demo.stop(); });
    var demo = D.demo(k, function(){ ms.set(70); orb.remet(); drive(0); }), ro = k.readouts(["Attraction de l'astre", "Lecture de l'instrument", "Vraie masse"]), nt = D.note(k);
    function chg(){ demo.stop(); tc = 0; }
    /* démo : [début, lieu, instrument, instant où la lecture est stable] */
    var SC = [[0, "terre", "pese", 3.2], [5.8, "lune", "pese", 7.1], [11, "iss", "pese", 12.3], [16, "iss", "iner", 18.4]];
    function sc(t){ var r = SC[0]; SC.forEach(function(s){ if (t >= s[0]) r = s; }); return r; }
    function drive(t){ var s = sc(t); if (lieu.value !== s[1]) lieu.set(s[1]); if (ins.value !== s[2]) ins.set(s[2]); }
    function L(id){ return LI.filter(function(l){ return l[0] === id; })[0]; }
    function chute(id){ return id === "iss" || id === "loin"; }
    /* lecture d'un instrument : valeur sur l'échelle, et texte */
    function lire(iv, id, m){ var att = m * L(id)[2], f = chute(id); if (iv === "pese") return f ? [0, "0 kg"] : [att / 9.81, D.nz(att / 9.81, 1) + " kg"]; if (iv === "dyn") return f ? [0, "0 N"] : [att, D.fx(att, 0) + " N"]; if (iv === "plat") return f ? [0, "ne marche pas"] : [m, D.nz(m, 0) + " kg"]; return [m, D.nz(m, 0) + " kg"]; }
    c.pointer(function(type, q){ var p = V.pt(q), h = -1; G.R.forEach(function(r, i){ if (D.inBox(r, p, 0)) h = i; }); if (orb.geste(type, p, p.y > 452)) return; hov = h; if (type === "move") c.cv.style.cursor = h >= 0 ? "pointer" : p.y < 452 ? "grab" : "default"; if (type === "down" && h >= 0){ if (lieu.value !== LI[h][0] || demo.on) tc = 0; demo.stop(); lieu.set(LI[h][0]); } });

    /* ---------- l'astronaute : articulations [x, y] en fraction de sa taille, y vers le bas, origine entre les pieds ---------- */
    var PO = {
      debout:{t:[0, 0], h:[.06, -.40], g:[.075, -.21], f:[.085, -.035], e:[.19, -.53], m:[.175, -.385]},
      flotte:{t:[0, 0], h:[.06, -.40], g:[.115, -.235], f:[.10, -.06], e:[.25, -.60], m:[.33, -.70]},
      pend:{t:[0, 0], h:[.06, -.40], g:[.07, -.21], f:[.065, -.035], e:[.20, -.80], m:[.085, -.97]},
      assis:{t:[0, .35], h:[.07, -.05], g:[.105, .02], f:[.10, .215], e:[.20, -.17], m:[.13, -.04]}};
    function astro(x, px, py, h, pose, rot){ var P = PO[pose], n = D.dk(x), B = n ? "#c3cfdf" : "#eef2f7", O = "#e5822c", lw = h * .088; x.save(); x.translate(px, py); if (rot) { x.translate(0, -h * .45); x.rotate(rot); x.translate(0, h * .45); } x.lineCap = "round"; x.lineJoin = "round";
      function membre(L, w, col){ L = L.map(function(p){ return [p[0] * h, p[1] * h]; }); [[1.0, D.shade(col, -.34)], [.80, col], [.28, D.shade(col, .5)]].forEach(function(s, i){ x.strokeStyle = s[1]; x.lineWidth = w * s[0]; x.beginPath(); L.forEach(function(p, j){ x[j ? "lineTo" : "moveTo"](p[0] - (i === 2 ? w * .18 : 0), p[1]); }); x.stroke(); }); }
      var ty = P.t[1];
      /* sac à dos */
      x.fillStyle = D.shade(B, -.38); D.rr(x, -h * .165, (-.72 + ty) * h, h * .33, h * .33, h * .05); x.fill();
      [-1, 1].forEach(function(s){ membre([[s * P.h[0], P.h[1]], [s * P.g[0], P.g[1]], [s * P.f[0], P.f[1]]], lw * 1.08, B); var bx = s * P.f[0] * h, by = P.f[1] * h; x.fillStyle = "#4a5a72"; D.rr(x, bx - h * .062, by - h * .022, h * .124, h * .058, h * .025); x.fill(); });
      /* tronc */
      var t0 = (-.70 + ty) * h, t1 = (-.37 + ty) * h; x.fillStyle = D.lin(x, -h * .15, 0, h * .15, 0, [[0, D.shade(B, -.10)], [.35, D.shade(B, .4)], [.7, B], [1, D.shade(B, -.30)]]); D.rr(x, -h * .135, t0, h * .27, t1 - t0, h * .075); x.fill(); x.strokeStyle = D.shade(B, -.38); x.lineWidth = Math.max(1, h * .008); x.stroke();
      x.fillStyle = O; x.fillRect(-h * .133, t1 - h * .075, h * .266, h * .026); x.fillStyle = "#3b4b62"; D.rr(x, -h * .062, t0 + h * .10, h * .124, h * .082, h * .014); x.fill(); x.fillStyle = "#7fe0b4"; x.fillRect(-h * .046, t0 + h * .118, h * .045, h * .018); x.fillStyle = "#ffb15c"; x.fillRect(h * .012, t0 + h * .118, h * .03, h * .018); x.fillStyle = "#9fb4cf"; x.fillRect(-h * .046, t0 + h * .15, h * .088, h * .012);
      [-1, 1].forEach(function(s){ var ys = -.655 + ty; membre([[s * .125, ys], [s * P.e[0], P.e[1]], [s * P.m[0], P.m[1]]], lw * .92, B); x.strokeStyle = O; x.lineWidth = lw * .86; x.beginPath(); var ex = D.lerp(s * .125, s * P.e[0], .55) * h, ey = D.lerp(ys, P.e[1], .55) * h, dx = (s * P.e[0] - s * .125) * h * .08, dy = (P.e[1] - ys) * h * .08; x.lineCap = "butt"; x.moveTo(ex - dx, ey - dy); x.lineTo(ex + dx, ey + dy); x.stroke(); x.lineCap = "round"; D.disc(x, s * P.m[0] * h, P.m[1] * h, h * .043, "#4a5a72"); });
      /* casque */
      var cy = (-.845 + ty) * h, r = h * .135; x.fillStyle = D.shade(B, -.30); D.rr(x, -h * .09, (-.735 + ty) * h, h * .18, h * .05, h * .02); x.fill(); D.disc(x, 0, cy, r, D.shade(B, -.34)); D.disc(x, 0, cy, r * .94, D.rad(x, -r * .35, cy - r * .4, r * .1, r * 1.3, [[0, "#ffffff"], [1, D.shade(B, -.08)]])); x.fillStyle = D.lin(x, 0, cy - r * .55, 0, cy + r * .62, [[0, "#26405f"], [.55, "#152742"], [1, "#0c182c"]]); D.rr(x, -r * .74, cy - r * .50, r * 1.48, r * 1.10, r * .48); x.fill(); x.strokeStyle = "#e3a24a"; x.lineWidth = Math.max(1, r * .07); x.stroke(); x.fillStyle = "rgba(255,255,255,.55)"; x.beginPath(); x.ellipse(-r * .36, cy - r * .20, r * .10, r * .24, .5, 0, 7); x.fill(); x.restore(); }

    /* ---------- cadran à aiguille, de face ---------- */
    function cadran(x, px, py, r, u, unite){ var a0 = PI * .75, da = PI * 1.5, i; D.disc(x, px, py + r * .08, r * 1.08, "rgba(10,25,50,.28)"); D.disc(x, px, py, r * 1.08, D.lin(x, px - r, 0, px + r, 0, [[0, "#8ea2bd"], [.4, "#dfe7f1"], [1, "#5f7596"]])); D.disc(x, px, py, r * .93, "#ffffff"); x.save(); x.strokeStyle = "#3c4c63"; for (i = 0; i <= 20; i++){ var a = a0 + da * i / 20, g = i % 4 ? .80 : .70; x.lineWidth = i % 4 ? 1 : 1.8; x.beginPath(); x.moveTo(px + Math.cos(a) * r * g, py + Math.sin(a) * r * g); x.lineTo(px + Math.cos(a) * r * .88, py + Math.sin(a) * r * .88); x.stroke(); } x.restore(); D.T(x, unite, px, py + r * .50, {s:Math.max(12.2, r * .36), w:800, c:"#3c4c63"}); var b = a0 + da * D.clamp(u, -.03, 1.03); D.line(x, [[px - Math.cos(b) * r * .18, py - Math.sin(b) * r * .18], [px + Math.cos(b) * r * .74, py + Math.sin(b) * r * .74]], "#d5352a", Math.max(2.4, r * .075)); D.disc(x, px, py, r * .11, "#22324a"); }
    function etoiles(x, n){ for (var i = 0; i < n; i++){ x.fillStyle = "rgba(255,255,255," + (.35 + (i % 4) * .2) + ")"; x.beginPath(); x.arc((i * .618) % 1, (i * .2831 + .07) % 1, .004 + (i % 3) * .0028, 0, 7); x.fill(); } }
    var A0 = -.85, A1 = .85, B0 = -.65, B1 = .65, HM = .92;
    function mur(x, Y, w, fn){ if (w === "A") Y.plan(x, [A0, B0, HM], [A1 - A0, 0, 0], [0, 0, -HM], function(z){ fn(z, (A1 - A0) / HM); }); else Y.plan(x, [A0, B1, HM], [0, B0 - B1, 0], [0, 0, -HM], function(z){ fn(z, (B1 - B0) / HM); }); }
    /* Terre vue de l'espace : océan, continents, nuages qui défilent */
    function globe(z, cx, cy, rx, ry, d){ z.save(); z.beginPath(); z.ellipse(cx, cy, rx, ry, 0, 0, 7); z.clip(); z.fillStyle = "#2f86cf"; z.fillRect(cx - rx, cy - ry, 2 * rx, 2 * ry); for (var i = 0; i < 5; i++){ var u = ((i * .43 + d) % 2.2) - 1.1; z.fillStyle = "#4f9d63"; z.beginPath(); z.ellipse(cx + u * rx * 1.5, cy + ((i * .37) % 1 - .5) * ry * 1.3, rx * .34, ry * .22, .4, 0, 7); z.fill(); } for (i = 0; i < 7; i++){ u = ((i * .31 + d * 1.06) % 2.4) - 1.2; z.fillStyle = "rgba(255,255,255,.72)"; z.beginPath(); z.ellipse(cx + u * rx * 1.4, cy + ((i * .29) % 1 - .5) * ry * 1.7, rx * .30, ry * .07, .1, 0, 7); z.fill(); } z.restore(); }
    /* ---------- décor fixe de chaque lieu ---------- */
    function decor(x, Y, id){ var n = Y.n, i, nuitA = "#0f1a35", nuitB = "#15233f";
      if (id === "terre"){ Y.socle(x, A0, A1, B0, B1, {sol:"parquet"}); Y.murs(x, A0, A1, B0, B1, HM); Y.fenetre(x, A0, -.38, .34, .62, .42); mur(x, Y, "A", function(z, q){ z.fillStyle = n ? "#3a5580" : "#e3ecf6"; z.fillRect(.62, .16, .27, .36); z.fillStyle = n ? "#4d6a93" : "#c9d8ea"; for (i = 0; i < 4; i++) z.fillRect(.655, .225 + i * .065, .20 - (i % 2) * .06, .022); }); return; }
      if (id === "lune"){ var R = n ? "#5f6672" : "#b4b9c2"; Y.socle(x, A0, A1, B0, B1, {sol:"#b4b9c2", tranche:n ? ["#6d7480", "#3b414c", "#4d5460"] : ["#c6cad1", "#7b818d", "#949aa6"]}); Y.murs(x, A0, A1, B0, B1, HM, {cA:nuitA, cB:nuitB, plinthe:["#7f8590", "#70757f"]});
        mur(x, Y, "A", function(z, q){ z.save(); etoiles(z, 46); z.scale(1 / q, 1); globe(z, q * .74, .30, .135, .135, .55); z.restore(); }); mur(x, Y, "B", function(z){ etoiles(z, 34); });
        [[-.55, .34, .17], [.55, -.42, .12], [.58, .40, .15], [-.60, -.32, .13], [.02, .50, .08], [-.18, -.50, .07]].forEach(function(z){ Y.disque(x, z[0], z[1], 0, z[2], D.shade(R, .28)); Y.disque(x, z[0] + .012, z[1] + .012, 0, z[2] * .84, D.shade(R, -.26)); Y.disque(x, z[0] + .03, z[1] + .03, 0, z[2] * .62, D.shade(R, -.12)); });
        for (i = 0; i < 7; i++){ Y.disque(x, .72 - i * .075, .20 - i * .02 + (i % 2) * .045, 0, .016, D.shade(R, -.34)); } return; }
      if (id === "iss"){ Y.socle(x, A0, A1, B0, B1, {sol:"carrelage", pas:.34}); Y.murs(x, A0, A1, B0, B1, HM, {cA:n ? "#33455f" : "#e9eef4", cB:n ? "#2a3a52" : "#dbe3ec"});
        mur(x, Y, "A", function(z){ for (i = 0; i < 4; i++){ var u = .03 + i * .242; z.fillStyle = n ? "#40546f" : "#f8fafc"; z.fillRect(u, .07, .222, .84); z.strokeStyle = n ? "#22314a" : "#a9b8c9"; z.lineWidth = .006; z.strokeRect(u, .07, .222, .84); z.fillStyle = n ? "#22314a" : "#c6d2df"; z.fillRect(u + .02, .13, .18, .20); z.fillRect(u + .02, .66, .18, .20); z.fillStyle = i % 2 ? "#163a4a" : "#1c3558"; z.fillRect(u + .035, .165, .10, .13); z.fillStyle = "#63d6ac"; for (var j = 0; j < 3; j++) z.fillRect(u + .045, .19 + j * .034, .03 + ((i + j) % 3) * .022, .012); z.fillStyle = "#e5822c"; z.fillRect(u + .155, .18, .03, .035); z.fillStyle = n ? "#7e93b0" : "#8ea0b6"; z.fillRect(u + .05, .44, .12, .03); z.fillRect(u + .05, .54, .12, .03); } z.fillStyle = "#3f79b8"; z.fillRect(0, .945, 1, .02); });
        Y.tige(x, [A0 + .05, B0 + .05, .80], [A1 - .05, B0 + .05, .80], .022, "#f0b93a"); return; }
      Y.socle(x, A0, A1, B0, B1, {sol:"#1a2948", tranche:["#2a3d63", "#0d1730", "#14213f"]}); Y.murs(x, A0, A1, B0, B1, HM, {cA:nuitA, cB:nuitB, plinthe:["#1a2948", "#16233f"]}); mur(x, Y, "A", function(z){ etoiles(z, 70); z.fillStyle = "rgba(150,170,255,.16)"; z.beginPath(); z.ellipse(.62, .36, .17, .075, .5, 0, 7); z.fill(); z.fillStyle = "rgba(225,230,255,.5)"; z.beginPath(); z.ellipse(.62, .36, .06, .024, .5, 0, 7); z.fill(); }); mur(x, Y, "B", function(z){ etoiles(z, 54); }); Y.plan(x, [A0, B0, 0], [A1 - A0, 0, 0], [0, B1 - B0, 0], function(z){ etoiles(z, 40); }); }

    /* ---------- instrument et astronaute ; tt = temps écoulé depuis le changement, pour l'aiguille qui se stabilise ---------- */
    var E = [.7071, -.7071], h0 = 1.04, M0 = .06;
    function e3(d, z, r){ return [M0 + E[0] * d + (r || 0) * .7071, M0 + E[1] * d + (r || 0) * .7071, z]; }
    function monde(x, Y, id, iv, m, tt, al){ var f = chute(id), val = lire(iv, id, m), I = Y.I, SS = Y.S, h = h0 * SS, amort = 1 - Math.exp(-3.4 * tt) * Math.cos(8 * tt), bob = f ? Math.sin(T0 * 1.1) * .035 : 0, rot = f ? Math.sin(T0 * .7) * .10 : 0, pc = [0, 0], gris = D.dk(x) ? "#8496b0" : "#9fb0c6", fonce = "#46566e", o = {}, p, q, i;
      x.save();
      if (id === "iss") mur(x, Y, "B", function(z, w){ z.save(); z.scale(1 / w, 1); z.fillStyle = "#8ea0b6"; z.beginPath(); z.arc(w * .42, .42, .27, 0, 7); z.fill(); z.fillStyle = "#0b1530"; z.beginPath(); z.arc(w * .42, .42, .225, 0, 7); z.fill(); z.beginPath(); z.arc(w * .42, .42, .225, 0, 7); z.clip(); globe(z, w * .42, .70, .42, .36, T0 * .09); z.restore(); });
      if (iv === "pese"){ Y.ombre(x, .08, .08, .40, .20); Y.boite(x, -.24, -.24, 0, .66, .60, .085, ["#dfe7f1", "#4b6b96", "#6a8bb8"]); Y.poly(x, [[-.18, -.18, .087], [.30, -.18, .087], [.30, .30, .087], [-.18, .30, .087]], "#33475f"); for (i = 0; i < 7; i++) Y.poly(x, [[-.14 + i * .063, -.14, .089], [-.115 + i * .063, -.14, .089], [-.115 + i * .063, .26, .089], [-.14 + i * .063, .26, .089]], "#4a6283");
        Y.tige(x, [.37, -.20, .08], [.37, -.20, .92], .06, gris); p = I(.37, -.20, 1.0); var zf = f ? .32 + bob : .09; Y.disque(x, M0, M0, .091, .21 - (f ? .03 : 0), "#0a1628", f ? .22 : .34); q = I(M0, M0, zf); astro(x, q[0], q[1], h, f ? "flotte" : "debout", rot); p[0] += SS * .11; cadran(x, p[0], p[1], SS * .285, val[0] * amort / 100, "kg"); o.lec = [p[0], p[1] - SS * .29]; pc = I(M0, M0, zf + h0 * .52); }
      if (iv === "dyn"){ var zb = 1.62, lo = f ? .20 : 0; [-.72, .72].forEach(function(d){ var b = e3(d, 0); Y.ombre(x, b[0], b[1], .13, .2); Y.boite(x, b[0] - .11, b[1] - .11, 0, .22, .22, .05, fonce); Y.tige(x, [b[0], b[1], .05], e3(d, zb), .055, gris); }); Y.tige(x, e3(-.76, zb), e3(.76, zb), .07, gris); Y.disque(x, f ? M0 + .25 : M0, f ? M0 - .25 : M0, .002, .2, "#0a1628", .24);
        var hz = f ? .16 + bob : .11 - .012 * (amort - 1), a = I(M0, M0, zb), b = I(M0, M0, zb - .24), lat = f ? e3(.36, 0) : [M0, M0], mains = I(lat[0], lat[1], hz + h0 * .97); if (f){ D.raw(x, function(){ x.strokeStyle = "#5b4630"; x.lineWidth = SS * .02; x.beginPath(); x.moveTo(b[0], b[1] + SS * .14); x.bezierCurveTo(b[0] - SS * .02, b[1] + SS * .52, b[0] - SS * .34, b[1] + SS * .30, b[0] - SS * .22, b[1] + SS * (.62 + .03 * Math.sin(T0))); x.bezierCurveTo(b[0] - SS * .10, b[1] + SS * .92, b[0] + SS * .10, b[1] + SS * .70, mains[0] - h * .31, mains[1] + h * .29 + 2); x.stroke(); }); } else D.line(x, [[b[0], b[1]], mains], "#5b4630", SS * .024);
        D.line(x, [a, b], fonce, SS * .028); q = I(lat[0], lat[1], hz); if (!f) D.line(x, [[mains[0] - SS * .10, mains[1]], [mains[0] + SS * .10, mains[1]]], fonce, SS * .032); astro(x, q[0], q[1], h, f ? "flotte" : "pend", rot); cadran(x, b[0], b[1], SS * .20, val[0] * amort / 1000, "N"); o.lec = [b[0] + SS * .17, b[1]]; o.cote = 1; pc = I(lat[0], lat[1], hz + h0 * .52); }
      if (iv === "plat"){ var ti = f ? .16 * Math.sin(T0 * .31 + 1) : .20 * Math.exp(-2.4 * tt) * Math.cos(5 * tt), zp = .36, bras = .58, T1 = [e3(-bras, zp + ti), e3(bras, zp - ti)]; Y.ombre(x, M0, M0, .30, .2); Y.boite(x, M0 - .20, M0 - .20, 0, .40, .40, .07, ["#dfe7f1", "#4b6b96", "#6a8bb8"]); Y.tige(x, [M0, M0, .07], [M0, M0, zp + .02], .08, gris); Y.tige(x, e3(-bras, zp - .05 + ti), e3(bras, zp - .05 - ti), .05, fonce); p = I(M0, M0, zp - .04); D.disc(x, p[0], p[1], SS * .045, "#e3a24a");
        var ob = [0, 1].map(function(j){ return function(){ var t = T1[j], dz = f ? .12 + bob * (j ? -1 : 1) : 0; Y.disque(x, t[0], t[1], 0, .24, "#0a1628", .18); Y.cyl(x, t[0], t[1], t[2] - .035, .28, .035, "#b9c6d6"); if (!j){ var s = I(t[0], t[1], t[2] + dz); astro(x, s[0], s[1], h, f ? "flotte" : "debout", rot); pc = I(t[0], t[1], t[2] + dz + h0 * .52); } else { var r = m, K = []; [20, 10, 5].forEach(function(z){ while (r >= z - .01){ K.push(z); r -= z; } }); var S3 = [[-.10, -.06], [.10, -.06], [0, .11]]; K.forEach(function(z, g){ var R = z === 20 ? .092 : z === 10 ? .075 : .058, hh = z === 20 ? .15 : z === 10 ? .12 : .09, e = S3[g % 3], et = Math.floor(g / 3), zz = t[2] + et * .155 + (f ? .10 + .05 * Math.sin(T0 * .8 + g * 1.7) + g * .045 : 0); Y.cyl(x, t[0] + e[0], t[1] + e[1], zz, R, hh, "#c9973f"); Y.cyl(x, t[0] + e[0], t[1] + e[1], zz + hh, R * .36, .035, "#a87a2c"); }); o.lec = I(t[0], t[1], t[2] + (K.length > 3 ? .36 : .22) + (f ? .32 : 0)); } }; });
        Y.trie(x, [[T1[0][0], T1[0][1], ob[0]], [T1[1][0], T1[1][1], ob[1]]]); }
      if (iv === "iner"){ var Tp = 2 * PI * Math.sqrt(m / KR), xx = .20 * Math.cos(2 * PI * T0 / Tp), zr = .10, zs = .33;  Y.tige(x, e3(-.74, zr, .09), e3(.74, zr, .09), .035, gris); Y.tige(x, e3(-.74, zr, -.09), e3(.74, zr, -.09), .035, gris); [-.74, .74].forEach(function(d){ var b = e3(d, 0); Y.boite(x, b[0] - .10, b[1] - .10, 0, .20, .20, .32, ["#dfe7f1", "#4b6b96", "#6a8bb8"]); });
        [-1, 1].forEach(function(s){ var u = I.apply(0, e3(s * .66, zr + .11)), w = I.apply(0, e3(xx + s * .17, zr + .11)), P = [u], N = 11, dx = (w[0] - u[0]) / (N + 1), dy = (w[1] - u[1]) / (N + 1); for (i = 1; i <= N; i++) P.push([u[0] + dx * i, u[1] + dy * i + (i % 2 ? -1 : 1) * SS * .055]); P.push(w); D.line(x, P, "#3c4c63", SS * .026); D.line(x, P, "#b9c6d6", SS * .011); });
        var z = e3(xx, 0); Y.boite(x, z[0] - .15, z[1] - .15, zr + .03, .30, .30, zs - zr - .03, ["#e9a25a", "#b56a1f", "#cf7e2b"]); var dd = e3(xx, 0, -.15); q = I(z[0], z[1], zs); x.fillStyle = "#b56a1f"; D.rr(x, q[0] - SS * .15, q[1] - SS * .46, SS * .30, SS * .48, SS * .05); x.fill(); astro(x, q[0], q[1] + SS * .03, h, "assis", 0); o.lec = I.apply(0, e3(.74, .32)); pc = I(z[0], z[1], zs + .30); o.T = Tp;
        /* trace de l'aller-retour, sur le devant du rail */
        var g0 = I.apply(0, e3(-.20, 0, .42)), g1 = I.apply(0, e3(.20, 0, .42)), gx = I.apply(0, e3(xx, 0, .42)); D.line(x, [g0, g1], id === "lune" || id === "terre" || id === "iss" ? "#1f5fbf" : "#7db2ff", 3); [g0, g1].forEach(function(r){ D.line(x, [[r[0], r[1] - 6], [r[0], r[1] + 6]], id === "loin" ? "#7db2ff" : "#1f5fbf", 3); }); D.disc(x, gx[0], gx[1], 6.5, "#ffffff"); D.disc(x, gx[0], gx[1], 4.8, "#1f5fbf"); }
      /* attraction de l'astre : flèche à l'échelle, du centre de l'astronaute vers le bas */
      var att = m * L(id)[2], lf = att / 687 * .44 * Y.vz * 1; if (att > 1){ D.line(x, [[pc[0], pc[1]], [pc[0], pc[1] + lf - 6]], "#ffffff", 9); D.arrow(x, pc[0], pc[1], pc[0], pc[1] + lf + 2, "#ffffff", 9, 18); D.arrow(x, pc[0], pc[1], pc[0], pc[1] + lf, "#d9650f", 5, 14); D.disc(x, pc[0], pc[1], 5, "#d9650f"); }
      o.fl = [pc[0], pc[1] + lf * .55]; x.restore(); return o; }

    var TI = [[0, "Quelle balance marche partout ?"], [3.2], [5.8], [11], [16, "On change de balance"], [18.4]];
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 430, on = demo.on, t = demo.t, dk = D.dk(ctx), id = lieu.value, iv = ins.value, m = +ms.value, s = sc(t), tt = on ? t - s[0] : tc, vu = !on || t >= s[3], v = lire(iv, id, m), l = L(id), att = m * l[2], f = chute(id);
      Q.fond(ctx, c.W, c.H);
      /* titres */
      var ou = {terre:"Sur la Terre", lune:"Sur la Lune", iss:"Dans la station", loin:"Très loin"}[id], bon = (iv === "iner" || iv === "plat" && !f || iv === "pese" && id === "terre"), cv = iv === "dyn" ? (f ? "#c22f2f" : "#b4500a") : bon ? "#0f7a5c" : "#c22f2f", big, pt;
      if (on && t < 3.2) big = TI[0][1]; else if (on && t >= 16 && t < 18.4) big = TI[4][1]; else if (on && t >= 18.4){ big = [["Balance d'inertie : "], ["70 kg partout", "#0f7a5c"]]; pt = ["plus on est massif, plus le siège oscille lentement", "plus on est massif, plus le siège est lent"]; }
      else { big = [[ou + " : "], [vu ? v[1] : "…", cv]];
        pt = iv === "iner" ? ["plus on est massif, plus le siège oscille lentement", "plus on est massif, plus le siège est lent"] : iv === "plat" ? (f ? ["tout flotte : rien ne fait pencher les plateaux"] : ["astronaute et masses marquées : même attraction", "l'astre attire autant des deux côtés"]) : iv === "dyn" ? (id === "iss" ? ["tout tombe ensemble : la corde n'est plus tendue", "tout tombe ensemble : la corde est molle"] : id === "loin" ? ["aucune attraction : la corde n'est pas tendue"] : ["le dynamomètre indique le poids, pas la masse"]) : id === "terre" ? ["ici, le pèse-personne est bien réglé"] : id === "lune" ? ["la Lune attire 6 fois moins que la Terre"] : id === "iss" ? ["tout tombe ensemble : il n'appuie plus dessus"] : ["aucune attraction : il n'appuie pas dessus"]; if (on && !vu) pt = null; }
      Q.head(ctx, W, big, pt);
      /* maquette */
      var SS = Math.min((W - 8) / 2.72, 143), CY = mob ? 318 : 326, bo = [[A0, B0, HM], [A1, B0, HM], [A0, B1, HM], [A1, B0, -.3], [A0, B1, -.3], [A1, B1, -.3], [0, 0, 1.68]], Y = Q.cadre(SS, W / 2, CY, dk, orb, bo, W, 80, 452), o, cle = id + "/" + iv;
      if (G.cle !== cle){ if (G.cle) prec = {c:G.cle, t:T0}; G.cle = cle; if (!on && G.on) tc = 0; } G.on = on; if (!mem[id]) mem[id] = {};
      var al = prec ? D.u(T0 - prec.t, 0, .45) : 1;
      function dess(x, a, i2, t2){ var r; Q.calque(mem[a] = mem[a] || {}, x, W, H, a, function(z){ decor(z, Y, a); }, orb); r = monde(x, Y, a, i2, m, t2); return r; }
      Q.scene(ctx, function(){ if (al < 1){ var q = prec.c.split("/"); dess(ctx, q[0], q[1], 9); var r = ctx.getTransform().a; if (!G.off) G.off = document.createElement("canvas"); var z = G.off; z.width = Math.round(W * r); z.height = Math.round(H * r); z._night = ctx.canvas._night; var x = z.getContext("2d"); x._raw = true; x.scale(r, r); o = dess(x, id, iv, tt); ctx.save(); ctx.globalAlpha = al; ctx.drawImage(z, 0, 0, W, H); ctx.restore(); } else { prec = null; o = dess(ctx, id, iv, tt); } });
      /* étiquettes : la lecture, l'attraction, le lieu */
      if (al >= 1 || !on){ var sz = mob ? 14 : 15.5, tx = vu ? v[1] : "?", ct = vu ? cv : "#5f6b7a"; var lx = o.lec[0], ly = o.lec[1]; if (o.cote) Q.tag(ctx, lx + (mob ? 62 : 84), ly - 8, [[tx, ct, sz + 2]], lx, ly, W); else Q.tag(ctx, D.clamp(lx + (mob ? 24 : 46), 0, W - 52), iv === "iner" ? ly - 62 : ly - (mob ? 30 : 34), [[tx, ct, sz + 2]], lx, ly, W);
        if (iv === "iner" && id !== "loin") Q.tag(ctx, mob ? 84 : W / 2 - SS * .84, o.fl[1] - SS * .42, [["attraction " + D.fx(att, 0) + " N", "#b4500a", mob ? 13 : 14]], o.fl[0] - 5, o.fl[1] - 8, W); else { var at = id === "loin" ? "attraction ≈ 0 N" : D.fx(att, 0) + " N"; if (id === "loin") Q.tag(ctx, mob ? 66 : 92, 420, [[at, "#b4500a", 14]], null, null, W); else Q.tag(ctx, iv === "plat" ? o.fl[0] - (mob ? 34 : 86) : mob ? 62 : W / 2 - SS * .98, iv === "plat" ? o.fl[1] + (mob ? 92 : 62) : o.fl[1] + 8, [["attraction", "#b4500a", 13], [at, "#b4500a", sz]], o.fl[0] - 5, o.fl[1], W); } }
      if (!SFA.studio) orb.conseil(ctx, W - 92, 436, T0);
      /* carte : ce que lit l'instrument dans chaque lieu ; on clique une ligne pour y aller */
      var x0 = 14, y0 = 460, w0 = W - 28, h1 = H - y0 - 12; Q.carte(ctx, x0, y0, w0, h1); var nom = IN.filter(function(z){ return z[0] === iv; })[0][2], mx = iv === "dyn" ? 1000 : 100, bx = x0 + (mob ? 84 : 98), bw = w0 - (mob ? 84 : 98) - (mob ? 94 : 102), yy = y0 + 42, pas = 26; D.T(ctx, nom, x0 + 14, y0 + 18, {s:14.5, w:800, a:"left"}); D.T(ctx, iv === "dyn" ? "il indique le poids" : "vraie masse : " + D.nz(m, 0) + " kg", W - 28, y0 + 18, {s:14, w:800, c:iv === "dyn" ? "#b4500a" : "#1f7a4d", a:"right"});
      G.R = []; LI.forEach(function(z, i){ var y = yy + i * pas, r = lire(iv, z[0], m), ici = z[0] === id, su = !on || (iv === "iner" ? vu : i === 0 ? t >= 3.2 : i === 1 ? t >= 7.1 : i === 2 ? t >= 12.3 : false), co = iv === "dyn" ? "#d9650f" : Math.abs(r[0] - m) < .05 ? "#1f7a4d" : "#c22f2f", R = [x0 + 6, y - 12, x0 + w0 - 6, y + 12]; G.R.push(R);
        D.raw(ctx, function(){ if (ici || hov === i && !on){ D.rr(ctx, R[0], R[1], R[2] - R[0], R[3] - R[1], 7); ctx.fillStyle = dk ? (ici ? "#2a3f63" : "#1e2f4b") : ici ? "#e3eefb" : "#f1f5fa"; ctx.fill(); } D.rr(ctx, bx, y - 6, bw, 12, 6); ctx.fillStyle = dk ? "#0f1a2c" : "#e6ebf2"; if (ici) ctx.fillStyle = dk ? "#0f1a2c" : "#cfdcec"; ctx.fill(); if (su && r[0] > 0){ D.rr(ctx, bx, y - 6, Math.max(8, bw * r[0] / mx), 12, 6); ctx.fillStyle = dk ? D.nt(ctx, co) : co; ctx.fill(); } });
        D.T(ctx, z[3], x0 + 14, y, {s:14, w:ici ? 800 : 700, a:"left", c:ici ? "#1f5fbf" : D.INK}); D.T(ctx, su ? (iv === "plat" && chute(z[0]) ? "impossible" : r[1]) : "?", W - 26, y, {s:14, w:800, a:"right", c:su ? co : D.MUT}); });
      if (iv !== "dyn"){ var xm = bx + bw * m / 100; D.line(ctx, [[xm, yy - 13], [xm, yy + 3 * pas + 12]], "#1f7a4d", 2, [4, 4]); }
      V.end();
      ro.set(0, id === "loin" ? "≈ 0 N" : D.fx(att, 0) + " N"); ro.set(1, vu ? v[1] : "?"); ro.set(2, D.nz(m, 0) + " kg");
      var M = D.nz(m, 0), msg = iv === "pese" ? (id === "iss" ? "La Terre attire encore l'astronaute avec " + D.fx(att, 0) + " N, mais le pèse-personne tombe avec lui : il ne peut plus appuyer dessus." : id === "loin" ? "Aucune attraction : l'astronaute n'appuie pas sur le pèse-personne." : id === "terre" ? "Le pèse-personne mesure la force d'appui, " + D.fx(att, 0) + " N, et la divise par 9,81 N/kg. Sur Terre, le résultat est bien la masse." : "Force d'appui : " + M + " × 1,62 ≈ " + D.fx(att, 0) + " N. Le pèse-personne la divise par 9,81, comme sur Terre : il affiche " + v[1] + " au lieu de " + M + " kg.") : iv === "dyn" ? (f ? "Le dynamomètre mesure la traction de la corde. Personne ne tire dessus : il indique 0 N." : "Poids = masse × g = " + M + " × " + D.nz(l[2], 2) + " ≈ " + D.fx(att, 0) + " N. Le poids dépend du lieu, pas la masse.") : iv === "plat" ? (f ? "L'astronaute et les masses marquées n'appuient plus sur les plateaux : la balance reste n'importe comment." : "La balance compare deux masses. L'astre les attire de la même façon : l'équilibre donne " + M + " kg, sur la Terre comme sur la Lune.") : "Le siège est tenu par des ressorts. Un aller-retour dure " + D.nz(o.T, 2) + " s pour " + M + " kg (ressorts d'exemple), avec ou sans pesanteur : on en déduit la masse.";
      nt(on && !vu ? "Le même astronaute de " + M + " kg visite trois lieux. Regarde l'aiguille." : msg, (on && !vu) || bon || iv === "dyn" && !f ? "" : "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; tc += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c07-balance-orbite> */

})();
