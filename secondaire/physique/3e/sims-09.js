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
/* Chapitre 9 · Pression */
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
META["p3-c09-brique"]={
  id:"p3-c09-brique", ch:"c09", tag:"Classique",
  titre:"Brique sur le sable : force, surface, pression",
  resume:"Trois briques identiques posées sur leurs trois faces dans le sable : même force, surfaces différentes, enfoncements différents.",
  but:"Les trois briques (20 × 10 × 5 cm) sont posées sur le sable, chacune sur une face différente. Change la masse et le nombre de briques empilées ; clique une brique pour la reposer et la mettre en avant. Compare la force, la surface de contact (dessinée à l'échelle sous chaque bac), la pression et l'enfoncement.",
  aRetenir:"La pression est la force pressante par unité de surface : p = F / S. Avec F en newtons et S en m², p est en pascals (1 Pa = 1 N/m²). À force égale, plus la surface est petite, plus la pression est grande : on s'enfonce avec des talons aiguilles, pas avec des skis.",
  piege:"Le poids de la brique est le même, quelle que soit la face posée : ce n'est pas la force qui change, mais la surface sur laquelle elle se répartit. 1 cm² = 0,0001 m² (pas 0,01 m²). (Enfoncement : modèle qualitatif, presque proportionnel à la pression pour les faibles charges ; dessiné 4 fois plus grand.)"};
META["p3-c09-presse"]={
  id:"p3-c09-presse", ch:"c09", tag:"Pascal",
  titre:"La presse hydraulique : multiplier une force",
  resume:"Un petit piston que l'on pousse, un grand piston qui soulève : la force est multipliée, la course divisée.",
  but:"Appuie sur la poignée du levier pour pomper : à chaque coup, le petit piston descend de d₁ et la palette de sacs monte de d₂ = d₁ × S₁ / S₂. Règle les surfaces des pistons, la force sur le petit piston et la masse à soulever ; compare F₂ au poids de la charge.",
  aRetenir:"Principe de Pascal : une pression exercée sur un liquide enfermé se transmet intégralement dans tout le liquide. Donc F₁/S₁ = F₂/S₂, soit F₂ = F₁·S₂/S₁. Mais le liquide est incompressible : le grand piston monte moins que le petit ne descend, d₂ = d₁·S₁/S₂ : le travail reste le même (F₁d₁ = F₂d₂).",
  piege:"La presse ne « crée » pas d'énergie : on gagne en force mais on perd en distance. Modèle idéal (sans frottement ni fuite)."};
function fp(p){ return p>=1e5 ? F(p/1e3,0)+" kPa" : p>=1e3 ? F(p/1e3,2)+" kPa" : F(p,0)+" Pa"; }
function sandGrains(c,x0,y0,x1,y1,n,seed){ var g=c.ctx; g.save(); for(var i=0;i<n;i++){ var a=Math.sin(seed*17+i*12.9898)*43758.5453; a-=Math.floor(a); var b=Math.sin(seed*31+i*78.233)*12345.678; b-=Math.floor(b); g.fillStyle=(i%3?"rgba(176,140,80,.35)":"rgba(255,245,220,.5)"); g.fillRect(x0+a*(x1-x0),y0+b*(y1-y0),2,2); } g.restore(); }

/* ---------- 1 · Brique sur le sable ---------- */
var FACES=[["200","Grande face (200 cm²)"],["100","Face moyenne (100 cm²)"],["50","Petite face (50 cm²)"]];
SIM("p3-c09-brique", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*0.9); }, function(w){ return Math.round(w*1.24); });
  S.studioDark(c, {"#ead9ae":"#bba36e", "#d8c28c":"#a8915f", "#cdb47a":"#9c8657", "#efe2bd":"#d0bb8a", "#e0784e":"#f2925f", "rgba(205,180,122,.35)":"rgba(220,195,140,.3)", "rgba(150,120,60,.35)":"rgba(220,190,130,.25)", "rgba(255,248,225,.55)":"rgba(255,240,200,.18)", "#dd8a66":"#d27a55", "#c96c48":"#bb6340", "#8f3d22":"#6e2e19", "#7a321b":"#5a2513", "#c4603c":"#a9502f", "#a84a2a":"#8a3d21"});
  function user(){ dm.stop(); }
  var face = k.select("Face posée sur le sable (mise en avant)",FACES,"200",function(){ user(); });
  var mb = k.slider("Masse d'une brique",1,3,0.5,2,"kg",user);
  var nb = k.slider("Nombre de briques empilées",1,4,1,1,"",function(){ user(); drop(); });
  var ro = k.readouts(["Force F = poids","Surface S","Pression (force ÷ surface)","Enfoncement (modèle)"]);
  var dm = X.demo(k, function(){ st.seq=-1; });
  var nt = k.note("","");
  /* trois briques identiques (20 × 10 × 5 cm) : [face, largeur vue de face, profondeur, hauteur] en cm */
  var BR=[["200",20,10,5],["100",20,5,10],["50",10,5,20]], g=9.8, EX=4;
  var st = {t:0, y:[0,0,0], vy:[0,0,0], d:[0,0,0], seq:-1, cols:[]};
  function drop(){ for (var i=0;i<3;i++){ st.y[i]=-60; st.vy[i]=0; st.d[i]=0; } }
  drop();
  /* enfoncement (modèle qualitatif) : presque proportionnel à la pression pour les petites charges, puis le sable tassé résiste de plus en plus */
  function depth(p){ return 40*(1-Math.exp(-p/12000)); }
  c.pointer(function(ty,p){ if (ty==="down"){ for (var i=0;i<st.cols.length;i++){ var q=st.cols[i]; if (p.x>q[0]&&p.x<q[0]+q[2]&&p.y>q[1]&&p.y<q[1]+q[3]){ user(); face.set(BR[i][0]); st.y[i]=-60; st.vy[i]=0; st.d[i]=0; k.redraw(); return; } } }
    if (ty==="move"){ var on=st.cols.some(function(q){ return p.x>q[0]&&p.x<q[0]+q[2]&&p.y>q[1]&&p.y<q[1]+q[3]; }); c.cv.style.cursor=on?"pointer":"default"; } });
  var DS=[[1,"200"],[1,"50"],[2,"50"],[2,"200"]];
  var lp = k.loop(function(dt){ st.t+=dt;
    if (dm.on){ dm.t+=dt; var sq=Math.floor(dm.t/4.5)%DS.length; if (sq!==st.seq){ var prev=st.seq; st.seq=sq; mb.set(2); face.set(DS[sq][1]); if (prev<0 || DS[sq][0]!==nb.value){ nb.set(DS[sq][0]); drop(); } } }
    var Fn=mb.value*nb.value*g;
    for (var i=0;i<3;i++){ if (st.y[i]<0){ st.vy[i]+=900*dt; st.y[i]=Math.min(0,st.y[i]+st.vy[i]*dt); }
      else { var p=Fn/(BR[i][1]*BR[i][2]*1e-4), tg=depth(p); st.d[i]+=(tg-st.d[i])*Math.min(1,dt*3.5); } }
    k.redraw(); }); lp.play();
  /* brique en perspective cavalière : coin avant-bas-gauche (x, y), dimensions en px (w largeur, h hauteur, z profondeur) */
  function brick(ctx,x,y,w,h,z,hl){ var ox=z*0.42, oy=-z*0.3;
    ctx.fillStyle=X.lg(ctx,x,y-h+oy,x+ox,y-h,[[0,"#dd8a66"],[1,"#c96c48"]]); ctx.beginPath(); ctx.moveTo(x,y-h); ctx.lineTo(x+ox,y-h+oy); ctx.lineTo(x+w+ox,y-h+oy); ctx.lineTo(x+w,y-h); ctx.closePath(); ctx.fill();
    ctx.fillStyle=X.lg(ctx,x+w,0,x+w+ox,0,[[0,"#8f3d22"],[1,"#7a321b"]]); ctx.beginPath(); ctx.moveTo(x+w,y); ctx.lineTo(x+w+ox,y+oy); ctx.lineTo(x+w+ox,y-h+oy); ctx.lineTo(x+w,y-h); ctx.closePath(); ctx.fill();
    ctx.fillStyle=X.lg(ctx,0,y-h,0,y,[[0,"#c4603c"],[1,"#a84a2a"]]); ctx.fillRect(x,y-h,w,h);
    ctx.strokeStyle=hl?"#5c2412":"rgba(92,36,18,.75)"; ctx.lineWidth=1; ctx.strokeRect(x+0.5,y-h+0.5,w-1,h-1);
    ctx.strokeStyle="rgba(255,255,255,.18)"; ctx.beginPath(); ctx.moveTo(x+2,y-h+2); ctx.lineTo(x+w-2,y-h+2); ctx.stroke(); }
  function grains(ctx,x0,y0,x1,y1,n,seed){ var r=X.rnd(seed); for (var i=0;i<n;i++){ ctx.fillStyle=i%3?"rgba(150,120,60,.35)":"rgba(255,248,225,.55)"; ctx.fillRect(x0+r()*(x1-x0),y0+r()*(y1-y0),1.6,1.6); } }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, N=nb.value, Fn=mb.value*N*g, sel=+face.value;
    X.labBg(ctx,W,H);
    var hh=mob?66:70, gap=8, cw=(W-20-2*gap)/3, fpH=mob?118:112, sandH=mob?56:66, yS=H-10-fpH-12-sandH, top=8+hh+(mob?54:58);
    var u=Math.min((cw-8)/(20+10*0.42), (yS-top)/(20*N+2));
    st.cols=[]; var pmax=0;
    BR.forEach(function(b,i){ var x0=10+i*(cw+gap), S2=b[1]*b[2], Sm=S2*1e-4, p=Fn/Sm, isSel=+b[0]===sel; pmax=Math.max(pmax,p);
      var w=b[1]*u, h=b[3]*u, z=b[2]*u, bx=x0+(cw-w-z*0.42)/2, dpx=st.d[i]*0.1*u*EX, by=yS+dpx+st.y[i];
      /* bac de sable vu en coupe : surface du dessus, puis la brique, puis la face coupée (on voit la partie enterrée) */
      var bh=Math.min(5,dpx*0.3+1.5), land=st.y[i]>=0;
      ctx.fillStyle="#efe2bd"; ctx.beginPath(); ctx.moveTo(x0,yS); ctx.lineTo(x0+10,yS-7); ctx.lineTo(x0+cw-2,yS-7); ctx.lineTo(x0+cw,yS); ctx.closePath(); ctx.fill();
      X.shadow(ctx,bx+w/2+z*0.2,yS+2,w*0.6,5,land?0.22:0.12);
      for (var j=0;j<N;j++) brick(ctx,bx,by-j*h,w,h,z,isSel);
      ctx.save(); ctx.beginPath(); X.rr(ctx,x0,yS,cw,sandH,6); if (land && dpx>0.5) ctx.rect(bx+w,yS,-w,dpx); ctx.clip("evenodd");
      ctx.fillStyle=X.lg(ctx,0,yS,0,yS+sandH,[[0,"#ead9ae"],[1,"#cdb47a"]]); ctx.fillRect(x0,yS,cw,sandH); grains(ctx,x0+3,yS+3,x0+cw-3,yS+sandH-3,mob?50:80,i+3); ctx.restore();
      if (land && dpx>0.5){ ctx.fillStyle="rgba(205,180,122,.35)"; ctx.fillRect(bx,yS,w,dpx); ctx.save(); ctx.setLineDash([3,2]); ctx.strokeStyle="rgba(92,36,18,.9)"; ctx.lineWidth=1.2; ctx.strokeRect(bx+0.5,yS+0.5,w-1,dpx-1); ctx.restore();
        /* bourrelets de sable chassé de chaque côté */
        ctx.fillStyle="#d8c28c"; [[bx-14,bx],[bx+w,bx+w+14]].forEach(function(q){ ctx.beginPath(); ctx.moveTo(q[0],yS+0.5); ctx.quadraticCurveTo((q[0]+q[1])/2,yS-bh*2,q[1],yS+0.5); ctx.closePath(); ctx.fill(); }); }
      if (isSel){ ctx.strokeStyle=C.blue; ctx.lineWidth=2.2; X.rr(ctx,x0-1,yS-8,cw+2,sandH+9,7); ctx.stroke(); }
      /* niveau d'origine du sable (pointillé) et cote de l'enfoncement */
      ctx.save(); ctx.setLineDash([5,3]); ctx.strokeStyle="rgba(90,65,25,.9)"; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(x0+4,yS); ctx.lineTo(x0+cw-4,yS); ctx.stroke(); ctx.restore();
      if (land){ var dmm=st.d[i]; if (dpx>7){ var cx2=bx+Math.min(14,w*0.25); X.arrow(ctx,cx2,yS+dpx/2,cx2,yS+dpx,"#5c2412",1.6); X.arrow(ctx,cx2,yS+dpx/2,cx2,yS,"#5c2412",1.6); }
        var dtx="≈ "+X.fx(dmm,0)+" mm (modèle)", dsz=mob?13:15; if (X.tw(ctx,dtx,dsz,800)>cw-12) dtx="≈ "+X.fx(dmm,0)+" mm"; if (X.dk(ctx)) X.raw(ctx,function(){ X.T(ctx,dtx,x0+cw/2,yS+sandH-13,{s:mob?13:15,w:800,c:"#2b1c06"}); }); else X.T(ctx,dtx,x0+cw/2,yS+sandH-13,{s:mob?13:15,w:800,c:"#5a3e14"}); }
      /* force sur le sommet de la pile : même flèche pour les trois */
      var tyy=by-N*h+z*-0.3, fx=bx+w/2+z*0.21, fl=Math.min(46,10+Fn*0.9);
      X.arrow(ctx,fx,tyy-fl-4,fx,tyy-3,C.red,3);
      /* valeur de la force : seulement une fois la pile posée (pendant la chute, elle traverserait l'en-tête), jamais au-dessus de la ligne de note */
      if ((i===0||!mob) && land) X.T(ctx,"F = "+X.fx(Fn,1)+" N",fx+7,Math.max(8+hh+32,tyy-fl+4),{s:mob?12:14,w:800,c:C.red,a:"left",halo:true});
      st.cols.push([x0,top-40,cw,H-10-top+40]);
      /* carte : surface de contact à l'échelle et pression */
      var fy=H-10-fpH; X.card(ctx,x0,fy,cw,fpH,{bd:isSel?C.blue:null,bw:2});
      X.T(ctx,b[0]==="200"?"grande face":b[0]==="100"?"face moyenne":"petite face",x0+cw/2,fy+14,{s:mob?12:14,w:800,c:isSel?C.blue:C.ink2});
      var f=Math.min((cw-24)/20,mob?3.4:4), rw=b[1]*f, rh=b[2]*f, rx=x0+(cw-rw)/2, ry=fy+28+(10*f-rh)/2, a=X.cl(p/12000,0.2,0.9);
      ctx.save(); ctx.globalAlpha=X.dk(ctx)?Math.max(0.65,a):a; ctx.fillStyle="#e0784e"; ctx.fillRect(rx,ry,rw,rh); ctx.restore(); ctx.strokeStyle="#8f3d22"; ctx.lineWidth=1.2; ctx.strokeRect(rx+0.5,ry+0.5,rw-1,rh-1);
      X.T(ctx,"S = "+S2+" cm²",x0+cw/2,fy+fpH-36,{s:mob?12:14,w:700,c:C.ink2});
      var ptx="p = "+X.fx(p,0)+" Pa"; X.T(ctx,ptx,x0+cw/2,fy+fpH-15,{s:X.fit(ctx,ptx,mob?13:15,cw-8,800,11),w:800,c:C.red});
    });
    X.T(ctx,"enfoncements dessinés 4 fois plus grands",14,8+hh+16,{s:mob?12:13,w:700,c:C.muted,a:"left"});
    /* en-tête */
    var B=BR.filter(function(b){ return +b[0]===sel; })[0], Ss=B[1]*B[2], ps=Fn/(Ss*1e-4), ratio=200/Ss;
    var sub=Ss===200?"même force sur les 3 faces : plus la surface est petite, plus on s'enfonce":"surface "+F(ratio,0)+" fois plus petite que la grande face : pression "+F(ratio,0)+" fois plus grande";
    X.head(ctx,10,8,W-20,hh,"p = "+X.fx(ps,0)+" Pa",sub,{right:["F = "+X.fx(Fn,1)+" N",C.red],s:mob?24:28,c:C.ink,rs:mob?14:17});
    ro.set(0,X.fx(Fn,1)+" N"); ro.set(1,Ss+" cm² = "+X.fx(Ss*1e-4,4)+" m²"); ro.set(2,X.fx(ps,0)+" Pa"); ro.set(3,"≈ "+X.fx(depth(ps),0)+" mm (modèle)");
    nt.set("p = F / S = "+X.fx(Fn,1)+" N / "+X.fx(Ss*1e-4,4)+" m² = <b>"+X.fx(ps,0)+" Pa</b>. Le poids est le même sur les trois faces (F = m × g = "+X.fx(mb.value*N,1)+" × 9,8) : seule la surface change. "+(Ss===200?"La petite face (50 cm²) donne une pression 4 fois plus grande.":"Par rapport à la grande face (200 cm²), la surface est "+F(ratio,0)+" fois plus petite : la pression est "+F(ratio,0)+" fois plus grande.")+" (Enfoncement : modèle qualitatif.)","ok");
  });
});

/* ---------- 2 · Pression dans un liquide ---------- */
var LIQ=[["1000","Eau douce (1 000 kg/m³)"],["1030","Eau de mer (1 030 kg/m³)"],["920","Huile d'olive (920 kg/m³)"],["13600","Mercure (13 600 kg/m³)"]];
/* <v8 p3-c09-liquide> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : cuve cylindrique percée à l'échelle, sonde reliée à un manomètre, jets vivants dans un bac gradué, et la droite p = ρ·g·h qui se trace */
var H = 620, GT = 9.81, HC = 40, TR = [[5, "#1a5fa8"], [15, "#0f7a5c"], [30, "#a85a00"]];
var LQ = [["1000", "Eau douce (1 000 kg/m³)", "#9fd0f6", "#2f7fd0", "l'eau"], ["1030", "Eau de mer (1 030 kg/m³)", "#93d3da", "#1f7f9c", "l'eau de mer"], ["920", "Huile d'olive (920 kg/m³)", "#f1e08a", "#cda62a", "l'huile"], ["13600", "Mercure (13 600 kg/m³)", "#e3e8ef", "#8793a5", "le mercure"]];
function kpa(p){ return D.fx(p / 1000 + 1e-9, p < 9995 ? 2 : p < 99950 ? 1 : 0) + " kPa"; }
SFA.sim({
  id:"p3-c09-liquide", ch:"c09", tag:"Interaction",
  titre:"Pression dans un liquide : profondeur et jets",
  resume:"Plonge une sonde dans une cuve percée : deux fois plus profond, deux fois plus de pression, et des jets plus rapides.",
  but:"Attrape la sonde et descends-la, ou glisse le point sur la droite. Compare les liquides. Observe les trois jets de la cuve percée, dessinés à l'échelle.",
  aRetenir:"Dans un liquide au repos, la pression augmente avec la profondeur h et avec la masse volumique ρ du liquide : p = ρ·g·h. Elle s'exerce dans toutes les directions et ne dépend pas de la forme du récipient. La pression totale s'obtient en ajoutant la pression atmosphérique.",
  piege:"La pression ne dépend ni de la quantité de liquide, ni de la largeur du récipient, seulement de la profondeur. Le jet du bas est le plus rapide, mais il touche le bac avant d'aller le plus loin. Les jets ont la même portée quel que soit le liquide (modèle sans frottement).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.5, T0 = 0, drag = "", G = null, hd = 20;
    var lq = k.select("Liquide", LQ.map(function(l){ return [l[0], l[1]]; }), "1000", stop), hs = k.slider("Profondeur de la sonde", 0, 40, 1, 20, "cm", stop);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Pression due au liquide", "Pression totale (avec l'air)", "Pression en plus à 5 m de profondeur"]), nt = D.note(k);
    function stop(){ demo.stop(); hd = +hs.value; }
    function drive(t){ hd = t < 3.2 ? D.lerp(3, 20, D.ease(D.u(t, .7, 2.9))) : t < 20.3 ? D.lerp(20, 40, D.ease(D.u(t, 8, 10))) : 40; var a = Math.round(hd); if (+hs.value !== a) hs.set(a); var l = t >= 14.6 && t < 20.3 ? "13600" : "1000"; if (lq.value !== l) lq.set(l); }
    var TI = [[0, "Où l'eau pousse-t-elle le plus ?", [""]], [3.3, [["À 20 cm : "], ["1,96 kPa", "#c2570c"]], ["le liquide pousse la sonde de tous les côtés", "il pousse la sonde de tous les côtés"]], [8, "Deux fois plus profond", [""]],
      [10.2, [["À 40 cm : "], ["3,92 kPa", "#c2570c"]], ["profondeur × 2, pression × 2"]], [14.6, [["Avec du mercure : "], ["53,4 kPa", "#c2570c"]], ["13,6 fois plus dense, pression 13,6 fois plus grande", "13,6 fois plus dense, 13,6 fois plus de pression"]], [20.3, [["Tout au fond : "], ["3,92 kPa", "#c2570c"]], ["l'eau y pousse le plus : le jet du bas est le plus rapide", "le jet du bas est le plus rapide"]]];
    c.pointer(function(type, q){ var p = V.pt(q), g = G, z = ""; if (!g) return; if (p.x > g.xL && p.x < g.xR && p.y > g.y0 - 34 && p.y < g.y1 + 8) z = "s"; else if (p.x > g.A.L - 14 && p.x < g.A.R + 12 && p.y > g.A.T - 14 && p.y < g.A.B + 14) z = "g"; if (type === "move"){ c.cv.style.cursor = z === "s" ? "ns-resize" : z ? "ew-resize" : "default"; return; } if (type === "down") drag = z; if (drag && (type === "down" || type === "drag")){ demo.stop(); hd = D.clamp(Math.round(drag === "s" ? (p.y - g.y0) / g.sc : g.A.ix(p.x)), 0, 40); hs.set(hd); } if (type === "up") drag = ""; });
    function R(ctx, x, y, w, h, r, f){ D.rr(ctx, x, y, w, h, r); ctx.fillStyle = f; ctx.fill(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 430, on = demo.on, t = demo.t, dk = D.dk(ctx), L = LQ.filter(function(l){ return l[0] === String(lq.value); })[0], rho = +L[0], merc = rho > 5000, p = rho * GT * hd / 100, h = D.titre(t, TI), i;
      if (on) D.head(ctx, W, h[1], h[2], null, h[0] ? D.u(t, h[0], h[0] + .3) : 1); else D.head(ctx, W, [["À " + D.nz(hd, 0) + " cm : "], [kpa(p), "#c2570c"]], ["p = ρ·g·h = " + D.fx(rho, 0) + " × 9,81 × " + D.fx(hd / 100, 2), D.fx(rho, 0) + " × 9,81 × " + D.fx(hd / 100, 2)]);
      /* géométrie : 1 cm = sc pixels, partout dans la scène */
      var cw = mob ? 19 : 24, sc = Math.min(6.3, (W - 26) / (cw + 41.5)), y0 = mob ? 136 : 124, y1 = y0 + HC * sc, xL = (W - (cw + 41.5) * sc) / 2, xR = xL + cw * sc, mx = (xL + xR) / 2, rx = (xR - xL) / 2, ry = mob ? 8 : 10, ca = L[2], cb = L[3];
      D.raw(ctx, function(){
        /* ombres, table */
        ctx.save(); ctx.fillStyle = dk ? "rgba(0,0,0,.35)" : "rgba(30,50,80,.13)"; ctx.beginPath(); ctx.ellipse(mx + 6, y1 + 12, rx + 12, 12, 0, 0, 7); ctx.fill(); ctx.restore();
        /* bac gradué */
        var bx0 = xR + 5, bx1 = xR + 41.5 * sc, by = y1; ctx.fillStyle = D.lin(ctx, 0, by, 0, by + 26, [[0, D.rgba(ca, .95)], [1, D.rgba(cb, .9)]]); D.rr(ctx, bx0 + 2, by, bx1 - bx0 - 4, 24, 4); ctx.fill(); ctx.strokeStyle = dk ? "#8fa5c4" : "#6d7f97"; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(bx0, by - 8); ctx.lineTo(bx0, by + 25); ctx.lineTo(bx1, by + 25); ctx.lineTo(bx1, by - 8); ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.5)"; for (i = 0; i < 9; i++){ var wx = bx0 + 8 + ((i * 41 + T0 * 9) % (bx1 - bx0 - 34)); ctx.fillRect(wx, by + 1.2 + (i % 2), 16, 1.3); }
        /* cuve : fond, liquide en volume, surface */
        ctx.fillStyle = dk ? "rgba(160,200,240,.07)" : "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(mx, y1, rx, ry, 0, 0, Math.PI); ctx.lineTo(xL, y0 - 20); ctx.ellipse(mx, y0 - 20, rx, ry, 0, Math.PI, 2 * Math.PI); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.ellipse(mx, y1, rx - 2, ry - 1, 0, 0, Math.PI); ctx.lineTo(xL + 2, y0); ctx.ellipse(mx, y0, rx - 2, ry - 1, 0, Math.PI, 0, true); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y1 + ry, [[0, D.mix(ca, cb, .12)], [1, D.mix(ca, cb, .92)]]); ctx.fill(); ctx.fillStyle = D.lin(ctx, xL, 0, xR, 0, [[0, D.rgba(D.shade(cb, -.5), .30)], [.16, "rgba(255,255,255,.05)"], [.34, "rgba(255,255,255," + (merc ? .5 : .22) + ")"], [.6, "rgba(255,255,255,0)"], [1, D.rgba(D.shade(cb, -.55), merc ? .45 : .32)]]); ctx.fill();
        ctx.beginPath(); ctx.ellipse(mx, y0, rx - 2, ry - 1, 0, 0, 7); ctx.fillStyle = D.lin(ctx, xL, 0, xR, 0, [[0, D.mix(ca, "#ffffff", .25)], [.5, D.mix(ca, "#ffffff", .65)], [1, D.mix(ca, cb, .2)]]); ctx.fill(); });
      /* sonde : capsule au bout d'une tige, tuyau souple jusqu'au manomètre */
      var sx = mx - (mob ? 2 : 6), sy = y0 + hd * sc, ht = y0 - 31, mW = mob ? 128 : 158, mX = W - 14 - mW, mY = 92, mH = 48;
      D.raw(ctx, function(){ ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = dk ? "#c96b5f" : "#b9483c"; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(sx, ht + 4); ctx.bezierCurveTo(sx + 4, ht - 18, mX - 46, mY + 24, mX + 2, mY + 24); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1.3; ctx.stroke(); ctx.restore();
        ctx.save(); ctx.globalAlpha = .9; ctx.strokeStyle = D.lin(ctx, sx - 3, 0, sx + 3, 0, [[0, "#6c7c92"], [.4, "#eef3f8"], [1, "#56657b"]]); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx, ht); ctx.lineTo(sx, sy - 8); ctx.stroke(); ctx.restore();
        /* le liquide pousse la sonde de tous les côtés */
        ctx.save(); ctx.beginPath(); ctx.rect(xL + 3, y0 + 1, xR - xL - 6, y1 - y0 + ry - 3); ctx.clip(); var La = p < 1 ? 0 : Math.min(merc ? 38 : 34, 7 + 27 * p / 3924), pu = 2.2 * Math.sin(T0 * 4); if (La) for (i = 0; i < 8; i++){ var a = i * Math.PI / 4, ux = Math.cos(a), uy = Math.sin(a), r0 = 15 + Math.max(0, pu); if (i === 6) continue; [["#ffffff", 6.4, 13], ["#d9650f", 3.4, 10]].forEach(function(z){ D.arrow(ctx, sx + ux * (r0 + La), sy + uy * (r0 + La), sx + ux * (z[0] === "#ffffff" ? r0 - 1.5 : r0), sy + uy * (z[0] === "#ffffff" ? r0 - 1.5 : r0), z[0], z[1], z[2]); }); } ctx.restore();
        D.disc(ctx, sx, sy, 12, "#33475f"); D.disc(ctx, sx, sy, 10.4, D.rad(ctx, sx - 3, sy - 4, 1, 13, [[0, "#ffffff"], [.55, "#c9d4e2"], [1, "#7f90a8"]])); D.disc(ctx, sx, sy, 5.5, "#b9483c");
        /* verre : arêtes, reflets, bord */
        ctx.strokeStyle = dk ? "rgba(190,215,245,.8)" : "rgba(70,95,130,.85)"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(xL, y0 - 20); ctx.lineTo(xL, y1); ctx.ellipse(mx, y1, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(xR, y0 - 20); ctx.stroke(); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(mx, y0 - 20, rx, ry, 0, 0, 7); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.62)"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xL + 11, y0 + 2); ctx.lineTo(xL + 11, y1 - 12); ctx.stroke(); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xL + 19, y0 + 20); ctx.lineTo(xL + 19, y1 - 60); ctx.stroke();
        /* graduations de la cuve */
        ctx.strokeStyle = dk ? "#cfe0f6" : "#23415f"; for (i = 0; i <= 8; i++){ var gy = y0 + i * 5 * sc; ctx.lineWidth = i % 2 ? 1 : 1.7; ctx.beginPath(); ctx.moveTo(xR - 2, gy); ctx.lineTo(xR - (i % 2 ? 7 : 11), gy); ctx.stroke(); } });
      if (!on) D.appel(ctx, sx, sy, 15, "#c2570c", T0);
      /* jets à l'échelle : chaque trou, sa vitesse, sa chute */
      D.raw(ctx, function(){ TR.forEach(function(z, j){ var hh = z[0], yy = y0 + hh * sc, po = 2 * Math.sqrt(hh * (HC - hh)), N = 40, P = [], s, e; for (i = 0; i <= N; i++){ s = po * i / N; P.push([xR + 6 + s * sc, yy + s * s / (4 * hh) * sc]); }
          [[cb, 6.4, .95], [D.mix(ca, cb, .25), 4, 1], ["#ffffff", 1.3, .6]].forEach(function(q, n){ ctx.save(); ctx.globalAlpha = q[2]; ctx.strokeStyle = q[0]; ctx.lineWidth = q[1]; ctx.lineJoin = "round"; ctx.lineCap = "butt"; ctx.beginPath(); P.forEach(function(a, m){ ctx[m ? "lineTo" : "moveTo"](a[0], a[1] - (n === 2 ? 1.2 : 0)); }); ctx.stroke(); ctx.restore(); });
          /* éclats qui avancent à la vitesse du jet (ralenti 6 fois) */
          var v = Math.sqrt(2 * GT * hh / 100) * 100, nb = 4, d = po / v; for (e = 0; e < nb; e++){ s = ((T0 / 6 / d + e / nb) % 1) * po; var s2 = Math.min(po, s + 1.6), q1 = [xR + 6 + s * sc, yy + s * s / (4 * hh) * sc], q2 = [xR + 6 + s2 * sc, yy + s2 * s2 / (4 * hh) * sc]; ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(q1[0], q1[1]); ctx.lineTo(q2[0], q2[1]); ctx.stroke(); ctx.restore(); }
          /* éclaboussures et rides */
          var xe = xR + 6 + po * sc; ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.3; for (e = 0; e < 2; e++){ var w = (T0 * 1.1 + e * .5 + j * .3) % 1; ctx.globalAlpha = .9 * (1 - w); ctx.beginPath(); ctx.ellipse(xe, y1 + 2, 4 + 13 * w, 1.2 + 2.6 * w, 0, 0, 7); ctx.stroke(); } ctx.globalAlpha = 1; for (e = 0; e < 5; e++){ w = (T0 * 1.6 + e * .21 + j * .13) % 1; var vx = (e - 2) * 7; D.disc(ctx, xe + vx * w, y1 - 26 * w * (1 - w) * (1.1 + .3 * (e % 2)), 1.7, D.mix(ca, cb, .5)); } ctx.restore();
          /* ajutage en laiton */
          ctx.fillStyle = D.lin(ctx, 0, yy - 6, 0, yy + 6, [[0, "#8f6a22"], [.35, "#f0d48a"], [1, "#7d5a19"]]); D.rr(ctx, xR - 1, yy - 5.5, 9, 11, 2); ctx.fill(); }); });
      var vit = on ? t >= 20.3 : false; TR.forEach(function(z){ var yy = y0 + z[0] * sc, v = Math.sqrt(2 * GT * z[0] / 100); D.T(ctx, vit ? D.fx(v, 1) + " m/s" : mob ? z[0] + " cm" : "trou à " + z[0] + " cm", xR + 15, yy - 14, {s:vit ? 15 : 13.5, w:800, a:"left", c:z[1], halo:true}); });
      /* portées : règle du bac, puis étiquettes sur deux lignes */
      for (i = 0; i <= 8; i++){ var gx = xR + 6 + i * 5 * sc; if (i && gx < xR + 41 * sc){ D.line(ctx, [[gx, y1 + 25], [gx, y1 + 25 - (i % 2 ? 5 : 9)]], dk ? "#ffffff" : "#23415f", i % 2 ? 1 : 1.6); } }
      TR.forEach(function(z, j){ var po = 2 * Math.sqrt(z[0] * (HC - z[0])), xe = xR + 6 + po * sc, yl = y1 + (j === 1 ? 57 : 39); D.line(ctx, [[xe, y1 + 27], [xe, yl - 9]], z[1], 1.6); if (mob) D.T(ctx, D.fx(po, 0) + " cm", j === 1 ? Math.min(xe + 20, W - 13) : xe + 5, yl, {s:13.5, w:800, c:z[1], a:"right"}); else D.T(ctx, D.fx(po, 0) + " cm", xe, yl, {s:13.5, w:800, c:z[1]}); }); D.T(ctx, mob ? "portée" : "portée des jets", mob ? xR + 6 : xR + 6, y1 + 39, {s:13, w:700, c:D.MUT, a:"left"});
      /* manomètre */
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,30,60,.3)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; R(ctx, mX, mY, mW, mH, 9, D.lin(ctx, 0, mY, 0, mY + mH, [[0, "#f2c04e"], [1, "#d99a22"]])); ctx.restore(); R(ctx, mX + 8, mY + 7, mW - 16, mH - 14, 5, "#10263a"); D.T(ctx, kpa(p), mX + mW / 2, mY + mH / 2 + 1, {s:mob ? 19 : 22, w:800, c:"#8df0c0"}); });
      /* carte : la droite pression selon la profondeur */
      var yc = 448, A, ym = merc ? 60 : 5; D.card(ctx, 10, yc, W - 20, H - yc - 10); A = D.plot(ctx, {L:52, R:W - 26, T:yc + 34, B:H - 44, x0:0, x1:40, y0:0, y1:ym, xt:[[0, "0"], [10, "10"], [20, "20"], [30, "30"], [40, "40"]], yt:merc ? [[0, "0"], [20, "20"], [40, "40"], [60, "60"]] : [[0, "0"], [1, null], [2, "2"], [3, null], [4, "4"]]}); D.T(ctx, "pression (kPa)", 20, yc + 16, {s:13, w:800, c:"#c2570c", a:"left"}); D.T(ctx, "profondeur h (cm)", W - 24, H - 20, {s:13, w:700, c:D.MUT, a:"right"});
      var mxh = on ? (t < 8 ? Math.max(hd, t > 3 ? 20 : 0) : 40) : 40, lin = function(r, x){ return [A.X(x), A.Y(r * GT * x / 1e5)]; }; if (rho !== 1000){ D.line(ctx, [lin(1000, 0), lin(1000, 40)], "#1a5fa8", 2, [6, 5]); if (merc) D.T(ctx, "eau", A.X(33), lin(1000, 33)[1] - 11, {s:13, w:800, c:"#1a5fa8", halo:true}); else D.T(ctx, "eau douce", A.X(rho < 1000 && hd > 24 ? 16 : 40) - 4, lin(1000, rho < 1000 && hd > 24 ? 16 : 40)[1] + (rho > 1000 ? 22 : -15), {s:13, w:800, c:"#1a5fa8", a:"right", halo:true}); }
      D.line(ctx, [lin(rho, 0), lin(rho, mxh)], "#d9650f", 3.4); var pt = lin(rho, hd); D.line(ctx, [[pt[0], A.B], pt, [A.L, pt[1]]], "#c2570c", 1.5, [4, 4]); D.dot(ctx, pt[0], pt[1], "#d9650f", 7); if (!on) D.appel(ctx, pt[0], pt[1], 8, "#c2570c", T0 + .5); D.T(ctx, kpa(p), hd < 12 ? pt[0] + 4 : pt[0] - 12, pt[1] - (hd < 12 ? 27 : 12), {s:15, w:800, c:"#c2570c", a:hd < 12 ? "left" : "right", halo:true});
      V.end(); G = {xL:xL, xR:xR, y0:y0, y1:y1, sc:sc, A:A};
      ro.set(0, kpa(p)); ro.set(1, D.fx((101325 + p) / 1000, 1) + " kPa"); ro.set(2, kpa(rho * GT * 5));
      nt(on && t >= 20.3 ? "Vitesse de sortie v = √(2·g·h) : 1,0 m/s à 5 cm, 1,7 m/s à 15 cm, 2,4 m/s à 30 cm. Le jet du bas va le plus vite, mais il touche le bac plus tôt." : "p = ρ·g·h = " + D.fx(rho, 0) + " × 9,81 × " + D.fx(hd / 100, 2) + D.sg(p / 1000, p < 9995 ? 2 : 1) + kpa(p) + ". " + (merc ? "Le mercure est 13,6 fois plus dense que l'eau : à la même profondeur, la pression est 13,6 fois plus grande." : "La pression s'exerce dans toutes les directions et ne dépend que de la profondeur et du liquide.")); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c09-liquide> */

/* ---------- 3 · Presse hydraulique (labo épuré : vue en coupe) ---------- */
SIM("p3-c09-presse", function(k,S){
  var X = window.P3A, C = X.C;
  var c = X.canvas(k, function(w){ return Math.round(w*0.98); }, function(w){ return Math.round(w*1.38); });
  function user(){ dm.stop(); if (typeof st!=="undefined"){ st.R=0; st.n=0; st.yh=0; st.wasDown=false; } }
  var s1 = k.slider("Surface du petit piston S₁",1,10,1,2,"cm²",user);
  var s2 = k.slider("Surface du grand piston S₂",10,200,10,100,"cm²",user);
  var f1 = k.slider("Force sur le petit piston F₁",10,200,10,100,"N",user);
  var d1 = k.slider("Enfoncement du petit piston d₁",0,20,1,10,"cm",user);
  var mc = k.slider("Masse à soulever",100,3000,100,300,"kg",user);
  var ro = k.readouts(["Pression dans le liquide","Force sur le grand piston","Montée du grand piston","Travail : petit piston = grand piston"]);
  k.button("Ouvrir la vanne : redescendre", function(){ dm.stop(); st.release=true; });
  var dm = X.demo(k, function(){ st.R=0; st.n=0; st.yh=0; st.release=false; });
  var nt = k.note("","");
  var st={t:0, yh:0, R:0, n:0, release:false, drag:null, handle:null, wasDown:false, flow:0};
  var RMAX=12;
  function lifts(){ return f1.value*s2.value/s1.value >= mc.value*G; }
  /* yh : enfoncement actuel du petit piston (cm) ; la charge ne monte que pendant la descente (clapet anti-retour) */
  function moveHandle(ny){ ny=X.cl(ny,0,d1.value); var dy=ny-st.yh;
    if (dy>0){ if (lifts() && st.R<RMAX){ st.R=Math.min(RMAX,st.R+dy*s1.value/s2.value); st.yh=ny; st.flow=1; } }
    else st.yh=ny;
    if (d1.value>0 && st.yh>=d1.value*0.9 && !st.wasDown){ st.wasDown=true; if (lifts()&&st.R<RMAX) st.n++; } if (st.yh<=d1.value*0.1) st.wasDown=false; }
  function onHandle(p){ var h=st.handle; return h && Math.hypot(p.x-h[0],p.y-h[1])<h[2]; }
  c.pointer(function(ty,p){
    if (ty==="down" && onHandle(p)){ dm.stop(); st.drag={y:p.y,y0:st.yh}; }
    else if (ty==="drag" && st.drag){ moveHandle(st.drag.y0+(p.y-st.drag.y)/(st.sc*(st.lev||3))); k.redraw(); }
    else if (ty==="up") st.drag=null;
    if (ty==="move") c.cv.style.cursor=onHandle(p)?"ns-resize":"default"; });
  var lp = k.loop(function(dt){ st.t+=dt; st.flow=Math.max(0,st.flow-dt*2.5);
    if (st.release){ st.R=Math.max(0,st.R-dt*3); st.yh=Math.max(0,st.yh-dt*20); if (st.R<=0){ st.release=false; st.n=0; } }
    else if (dm.on){ dm.t+=dt; var cyc=0.7, T0=dm.t%30; if (T0>26){ st.release=true; dm.t=0; } else { var u=(T0%cyc)/cyc, tgt=u<0.5?X.ease(u*2)*d1.value:(1-X.ease((u-0.5)*2))*d1.value; moveHandle(tgt); } }
    k.redraw(); }); lp.play();
  var OIL=[[0,"#f3b553"],[0.5,"#e39a2c"],[1,"#c97d17"]];
  /* cylindre en coupe : parois d'acier, alésage clair, huile jusqu'à pistonY (haut de l'huile) */
  function cylinder(ctx,x,y0,yb,w,pistonY){ var t=Math.max(5,w*0.09);
    X.shadow(ctx,x,yb+3,w*0.75+t,5,0.25);
    ctx.fillStyle="#f4f6f9"; ctx.fillRect(x-w/2,y0,w,yb-y0);
    ctx.fillStyle=X.lg(ctx,x-w/2,0,x+w/2,0,OIL); ctx.fillRect(x-w/2,pistonY,w,yb-pistonY);
    ctx.fillStyle="rgba(255,255,255,.22)"; ctx.fillRect(x-w/2+w*0.14,pistonY+4,Math.max(2,w*0.08),yb-pistonY-6);
    /* piston */
    ctx.fillStyle=X.lg(ctx,0,pistonY-11,0,pistonY,[[0,"#c4cad2"],[1,"#7f8893"]]); ctx.fillRect(x-w/2,pistonY-11,w,11);
    ctx.fillStyle="#3e4652"; ctx.fillRect(x-w/2,pistonY-3,w,1.5);
    /* parois */
    var steel=function(a){ return X.lg(ctx,a,0,a+t,0,[[0,"#7c8591"],[0.45,"#dfe3e8"],[1,"#8a939e"]]); };
    ctx.fillStyle=steel(x-w/2-t); ctx.fillRect(x-w/2-t,y0,t,yb-y0+t); ctx.fillStyle=steel(x+w/2); ctx.fillRect(x+w/2,y0,t,yb-y0+t);
    ctx.fillStyle="#8a939e"; ctx.fillRect(x-w/2-t,yb,w+2*t,t);
    ctx.fillStyle="#5d6672"; ctx.fillRect(x-w/2-t-2,y0-3,t+4,4); ctx.fillRect(x+w/2-2,y0-3,t+4,4); }
  function rodV(ctx,x,yt,yb,rw){ ctx.fillStyle=X.lg(ctx,x-rw/2,0,x+rw/2,0,[[0,"#8d96a1"],[0.45,"#f1f3f6"],[1,"#7a838e"]]); ctx.fillRect(x-rw/2,yt,rw,yb-yt); }
  /* palette de sacs de 25 kg, dessin sobre ; base en (x, y), largeur w */
  function pallet(ctx,x,y,w,n,bh){ var ph=Math.max(9,bh*0.5);
    ctx.fillStyle="#c9a77a"; ctx.fillRect(x-w/2,y-ph*0.3,w,ph*0.3); ctx.fillRect(x-w/2,y-ph,w,ph*0.34);
    ctx.fillStyle="#a8865a"; [-0.42,0,0.42].forEach(function(o){ ctx.fillRect(x+o*w-w*0.05,y-ph*0.66,w*0.1,ph*0.36); });
    var per=3, rows=Math.ceil(n/per), vis=Math.min(rows,4), bw=w/per, yb=y-ph;
    for (var r=0;r<vis;r++){ var cnt=r<vis-1?per:Math.min(per,n-(vis-1)*per); if (rows>vis && r===vis-1) cnt=per; var off=(r%2)*bw*0.06;
      for (var j=0;j<cnt;j++){ var bx=x-w/2+j*bw+off+1, by=yb-(r+1)*bh;
        ctx.fillStyle=X.lg(ctx,0,by,0,by+bh,[[0,"#f1ead9"],[1,"#d8ccb0"]]); X.rr(ctx,bx,by+1,bw-3,bh-2,bh*0.3); ctx.fill(); ctx.strokeStyle="rgba(120,104,70,.4)"; ctx.lineWidth=1; ctx.stroke(); } }
    return yb-vis*bh; }
  function gauge(ctx,x,y,r,p){ X.shadow(ctx,x,y+r+4,r*0.9,3,0.2); ctx.fillStyle=X.lg(ctx,0,y-r-3,0,y+r+3,[[0,"#e3e7ec"],[1,"#9aa3ae"]]); ctx.beginPath(); ctx.arc(x,y,r+3,0,6.283); ctx.fill(); ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(x,y,r,0,6.283); ctx.fill();
    for (var ti=0;ti<=8;ti++){ var ta=Math.PI*0.75+ti/8*Math.PI*1.5; ctx.strokeStyle="#4a5566"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(x+Math.cos(ta)*r*0.74,y+Math.sin(ta)*r*0.74); ctx.lineTo(x+Math.cos(ta)*r*0.92,y+Math.sin(ta)*r*0.92); ctx.stroke(); }
    var na=Math.PI*0.75+Math.min(1,p/2e6)*Math.PI*1.5; ctx.strokeStyle=C.red; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+Math.cos(na)*r*0.78,y+Math.sin(na)*r*0.78); ctx.stroke(); ctx.fillStyle=C.line; ctx.beginPath(); ctx.arc(x,y,2.5,0,6.283); ctx.fill(); }
  k.draw(function(){
    var ctx=c.ctx, W=c.W, H=c.H, mob=c.mob, F2=f1.value*s2.value/s1.value, p=f1.value/(s1.value*1e-4), d2=d1.value*s1.value/s2.value, W1=f1.value*d1.value/100, W2=F2*d2/100, ok=lifts(), Pw=mc.value*G, ratio=s2.value/s1.value;
    X.labBg(ctx,W,H);
    /* en-tête */
    var hh = mob? 66 : 70, Rshow=st.n*d2;
    var sub = !ok ? "F₂ < poids de la charge ("+X.fx(Pw,0)+" N) : elle ne monte pas" : st.R>=RMAX-1e-6 ? "course maximale : ouvre la vanne pour redescendre" : st.n>0 ? st.n+(st.n>1?" coups":" coup")+" × "+X.fx(d2,2)+" cm = "+X.fx(Rshow,1)+" cm de montée" : "F₂ > poids de la charge ("+X.fx(Pw,0)+" N) : elle peut monter";
    X.head(ctx,10,8,W-20,hh,"F₂ = F₁ × "+X.fx(ratio,ratio%1?1:0)+" = "+X.fx(F2,0)+" N",sub,{s:mob?22:26,c:"#0f5c45",subc:ok?C.muted:"#9b2c1e"});
    /* géométrie */
    var base = H-(mob?44:42), top = hh+24, sc = X.cl((base-top)/60,5,mob?6.4:7); st.sc=sc;
    var x1 = mob? W*0.36 : W*0.31, x2 = mob? W*0.74 : W*0.72, pipeH = mob? 16 : 18;
    var w1 = Math.max(16, Math.sqrt(s1.value*4/Math.PI)*sc), w2 = Math.sqrt(s2.value*4/Math.PI)*sc;
    var c1top = base-34*sc, c2top = base-26*sc;
    var R=st.R, yh=st.yh;
    var p1 = c1top+6*sc+yh*sc, p2 = c2top+7.5*sc-R*sc;
    /* socle */
    X.rail(ctx,x1-w1/2-26,x2+w2/2+26,base+6,10);
    /* canalisation (en coupe) */
    var pyT=base-pipeH-2, pL=x1+w1/2, pR=x2-w2/2;
    ctx.fillStyle="#9aa3ae"; ctx.fillRect(pL,pyT-4,pR-pL,pipeH+8);
    ctx.fillStyle=X.lg(ctx,0,pyT,0,pyT+pipeH,OIL); ctx.fillRect(pL,pyT,pR-pL,pipeH);
    if (st.flow>0.05 || st.drag){ var ph2=(st.t*1.4)%1, a0=st.flow>0?Math.min(1,st.flow*1.5):0.4; ctx.fillStyle="rgba(255,255,255,"+(0.8*a0)+")"; for (var ai=0;ai<5;ai++){ var axp=pL+8+(pR-pL-16)*((ai+ph2)/5), ayp=pyT+pipeH/2; ctx.beginPath(); ctx.moveTo(axp+5,ayp); ctx.lineTo(axp-3,ayp-4); ctx.lineTo(axp-3,ayp+4); ctx.closePath(); ctx.fill(); } }
    cylinder(ctx,x1,c1top,base,w1,p1); cylinder(ctx,x2,c2top,base,w2,p2);
    /* petit piston : tige et levier de pompe (pivot sur un montant) */
    var rodTop = p1-11-8.5*sc, piv=[x1+6.5*sc, rodTop-6];
    rodV(ctx,x1,rodTop,p1-10,Math.max(6,w1*0.32));
    ctx.fillStyle=X.lg(ctx,piv[0]-4,0,piv[0]+4,0,[[0,"#6c7581"],[0.5,"#d5dae0"],[1,"#5f6874"]]); ctx.fillRect(piv[0]-4,piv[1],8,base-piv[1]);
    var ang=Math.atan2(rodTop-piv[1],x1-piv[0]), Lb= Math.min(20*sc,x1+6.5*sc-16), hEnd=[piv[0]+Math.cos(ang)*Lb, piv[1]+Math.sin(ang)*Lb];
    ctx.save(); ctx.lineCap="round"; ctx.strokeStyle="#4a525e"; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(piv[0],piv[1]); ctx.lineTo(hEnd[0],hEnd[1]); ctx.stroke(); ctx.strokeStyle="rgba(255,255,255,.3)"; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(piv[0],piv[1]-2); ctx.lineTo(hEnd[0],hEnd[1]-2); ctx.stroke(); ctx.restore();
    X.ball(ctx,piv[0],piv[1],5,"#9aa3ae"); X.ball(ctx,x1,rodTop,4,"#9aa3ae");
    /* poignée : la prendre à la souris */
    var pul = st.drag ? 1 : 0.5+0.5*Math.sin(st.t*4);
    ctx.save(); ctx.strokeStyle="rgba(31,95,168,"+(0.25+0.35*pul)+")"; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(hEnd[0],hEnd[1],15,0,6.283); ctx.stroke(); ctx.restore();
    X.ball(ctx,hEnd[0],hEnd[1],9,"#2c3440");
    st.handle=[hEnd[0],hEnd[1],30]; st.lev=Lb/(6.5*sc);
    /* plateau et palette sur le grand piston */
    var rw2=Math.max(12,w2*0.36), platY=p2-11-8.5*sc;
    rodV(ctx,x2,platY,p2-10,rw2);
    var plw = mob? Math.min(W*0.4,148) : Math.min(W*0.34,184), bh = 3.6*sc;
    X.shadow(ctx,x2,platY+3,plw*0.5,4,0.2);
    ctx.fillStyle=X.lg(ctx,0,platY-8,0,platY+3,[[0,"#d3d8de"],[1,"#7d8691"]]); ctx.fillRect(x2-plw/2,platY-8,plw,11);
    var nb=Math.max(1,Math.round(mc.value/25)), topP=pallet(ctx,x2,platY-8,plw*0.9,nb,bh);
    var plt=nb+" sacs de 25 kg = "+X.fx(mc.value,0)+" kg"; X.T(ctx,plt,Math.min(x2,W-8-X.tw(ctx,plt,13,700)/2),topP-12,{s:13,w:700,c:C.ink2,halo:true});
    /* départ du plateau et montée */
    var plat0=c2top+7.5*sc-11-8.5*sc-8;
    /* montée : sous le plateau, à gauche de la tige */
    var mxA=x2-rw2/2-7, p0=plat0+8;
    if (R>0.05){ ctx.save(); ctx.setLineDash([4,4]); ctx.strokeStyle="rgba(18,122,90,.6)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(mxA-18,p0); ctx.lineTo(x2-rw2/2,p0); ctx.stroke(); ctx.restore();
      X.arrow(ctx,mxA,p0,mxA,platY+3,C.green,1.8); }
    if (Rshow>0.05) X.T(ctx,"+"+X.fx(Rshow,1)+" cm",mxA-6,Math.min(p0-6,(p0+platY)/2+4),{s:13,w:800,c:C.green,a:"right",halo:true});
    /* forces */
    var fa = Math.min(56,22+f1.value*0.2), fxa = x1-w1/2-14;
    X.arrow(ctx,fxa,p1-11-fa,fxa,p1-11,C.red,3.4); X.T(ctx,"F₁",fxa-8,p1-11-fa*0.55,{s:15,w:800,c:C.red,a:"right",halo:true});
    var f2a = Math.min(70,26+Math.sqrt(F2)*0.45), fx2 = x2+w2/2+18;
    X.arrow(ctx,fx2,p2-6,fx2,p2-6-f2a,C.green,3.4); X.T(ctx,"F₂",fx2+8,p2-6-f2a*0.5,{s:15,w:800,c:C.green,a:"left",halo:true});
    /* course du petit piston */
    var by1=c1top+6*sc-11, by2=by1+d1.value*sc, bxl=fxa-(mob?22:30);
    X.dim(ctx,bxl,by1,bxl,by2,"",{}); if (mob) X.T(ctx,"d₁ = "+F(d1.value,0)+" cm",bxl,by2+14,{s:13,w:800,c:C.ink2,halo:true}); else X.T(ctx,"d₁ = "+F(d1.value,0)+" cm",bxl-6,(by1+by2)/2,{s:13,w:800,c:C.ink2,a:"right",halo:true});
    /* manomètre */
    var tw2=Math.max(5,w2*0.09), gx=(piv[0]+4+pR-tw2)/2, gr=mob?15:19, gy=pyT-gr-(mob?30:38);
    ctx.fillStyle="#8a939e"; ctx.fillRect(gx-2.5,gy+gr,5,pyT-gy-gr);
    var pShow = (yh>0.05||st.drag||dm.on) ? p : 0; gauge(ctx,gx,gy,gr,pShow);
    if (mob){ var pv=fp(p), sp=pv.lastIndexOf(" "); X.T(ctx,"p =",gx,gy-gr-40,{s:12,w:800,c:C.blue}); X.T(ctx,pv.slice(0,sp),gx,gy-gr-26,{s:12,w:800,c:C.blue}); X.T(ctx,pv.slice(sp+1),gx,gy-gr-12,{s:12,w:800,c:C.blue}); } else X.T(ctx,"p = "+fp(p),gx,gy-gr-13,{s:13,w:800,c:C.blue,halo:true});
    /* surfaces */
    X.T(ctx,"S₁ = "+F(s1.value,0)+" cm²",x1,base+30,{s:13,w:800,c:C.ink2});
    X.T(ctx,"S₂ = "+F(s2.value,0)+" cm²",x2,base+30,{s:13,w:800,c:C.ink2});
    if (!dm.on && !st.drag) X.T(ctx,"appuie sur la poignée pour pomper",14,hh+24,{s:12,w:600,c:C.muted,a:"left",halo:true});
    ro.set(0,fp(p)); ro.set(1,X.fx(F2,0)+" N"); ro.set(2,X.fx(d2,2)+" cm"); ro.set(3,X.fx(W1,1)+" J = "+X.fx(W2,1)+" J");
    nt.set("F₂ = F₁ × S₂/S₁ = "+F(f1.value,0)+" × "+F(s2.value/s1.value,1)+" = <b>"+X.fx(F2,0)+" N</b>. Poids de la charge : "+X.fx(Pw,0)+" N : "+(ok?"la charge est soulevée. Mais pour la monter de "+X.fx(d2,2)+" cm, il faut descendre le petit piston de "+F(d1.value,0)+" cm : le travail est conservé ("+X.fx(W1,1)+" J).":"la force est insuffisante, elle ne bouge pas. Pour monter de 1 cm, il faudrait descendre le petit piston de "+F(s2.value/s1.value,1)+" cm."),ok?"ok":"warn");
  });
});

/* ---------- 4 · Torricelli ---------- */
function patm(p0,h){ return p0*Math.pow(1-2.25577e-5*h,5.25588); }
/* <v8 p3-c09-atmosphere> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : le tube de Torricelli au trait, l'égalité p = ρ·g·h qui se remplit, et un ballon qui monte à côté de trois sommets à l'échelle */
var M = D.M, H = 620, GP = 9.80665;
var SOM = [["Puy de Dôme", 1465, 1500, 0], ["Mont Blanc", 4808, 4800, 1], ["Everest", 8849, 8800, 0]];
/* profils des trois massifs : [écart au sommet (-1 à 1), part de la hauteur] ; puis l'arête qui sépare le versant clair du versant à l'ombre */
var PRO = [[[-1, 0], [-.84, .08], [-.66, .28], [-.48, .58], [-.30, .85], [-.13, .97], [0, 1], [.14, .97], [.30, .83], [.48, .56], [.67, .27], [.85, .08], [1, 0]],
  [[-1, 0], [-.88, .11], [-.76, .17], [-.66, .31], [-.57, .33], [-.47, .53], [-.41, .50], [-.31, .73], [-.25, .69], [-.14, .90], [-.06, .985], [0, 1], [.08, .97], [.17, .86], [.23, .88], [.32, .68], [.39, .71], [.48, .53], [.57, .54], [.68, .34], [.79, .27], [.90, .11], [1, 0]],
  [[-1, .03], [-.88, .13], [-.79, .17], [-.70, .32], [-.61, .36], [-.52, .52], [-.44, .55], [-.36, .71], [-.28, .73], [-.15, .89], [-.08, .92], [0, 1], [.08, .92], [.16, .87], [.23, .90], [.33, .74], [.43, .68], [.52, .55], [.63, .50], [.75, .33], [.88, .20], [1, .04]]];
var ARE = [[[0, 1], [.10, .70], [.06, .40], [.20, 0]], [[0, 1], [.06, .84], [-.02, .66], [.10, .47], [.03, .26], [.16, 0]], [[0, 1], [.05, .86], [-.02, .71], [.08, .56], [.01, .38], [.11, .20], [.06, 0]]];
SFA.sim({
  id:"p3-c09-atmosphere", ch:"c09", tag:"Expérience",
  titre:"Le baromètre de Torricelli et l'altitude",
  resume:"L'air soutient 760 mm de mercure. Monte en altitude : la colonne descend. Avec de l'eau, il faudrait un tube de plus de 10 m !",
  but:"Attrape le ballon et monte, ou clique sur un sommet : la colonne de liquide descend. Change la météo, ou remplace le mercure par de l'eau.",
  aRetenir:"L'air a un poids : il exerce une pression, environ 101 300 Pa (1 013 hPa) au niveau de la mer. Ce n'est pas le vide qui « aspire » le mercure : la pression de l'air sur la cuvette pousse le liquide dans le tube, jusqu'à ce que ρ·g·h équilibre la pression atmosphérique : 760 mm de mercure ou 10,3 m d'eau. La pression diminue avec l'altitude.",
  piege:"1 013 hPa, c'est comme le poids de 10 tonnes posées sur chaque m² ! On ne les sent pas car la pression s'exerce dans toutes les directions et de l'intérieur de notre corps. (Pression de l'air calculée avec un modèle d'atmosphère standard ; la vapeur au-dessus de l'eau est négligée.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27.4, T0 = 0, ts = 9, drag = false, G = null;
    var alt = k.slider("Altitude", 0, 9000, 100, 0, "m", stop), p0 = k.slider("Pression au niveau de la mer (météo)", 980, 1040, 1, 1013, "hPa", stop), lq = k.seg("Liquide du baromètre", [["13595", "Mercure"], ["1000", "Eau"]], "13595", function(){ stop(); ts = 0; });
    SOM.forEach(function(s){ k.button(s[0] + " (≈ " + D.fx(s[2], 0) + " m)", function(){ va(s[2]); }); });
    var demo = D.demo(k, function(){ p0.set(1013); Zc = null; drive(0); }), ro = k.readouts(["Pression atmosphérique", "Hauteur de la colonne", "Force de l'air sur 1 dm²"]), nt = D.note(k), Z = 0, Zc = null;
    function stop(){ demo.stop(); Z = +alt.value; Zc = null; }
    function va(z){ demo.stop(); alt.set(z); Zc = z; }
    function patm(z){ return +p0.value * 100 * Math.pow(1 - 2.25577e-5 * z, 5.25588); }
    /* démo : le tube plein se vide jusqu'à 760 mm ; on monte à 4 800 m ; on redescend, puis on prend de l'eau ; la fin revient au mercure, déjà stable */
    function drive(t){ Z = t < 8.6 ? 0 : t < 15.3 ? 4800 * D.ease(D.u(t, 8.6, 11.5)) : 4800 * (1 - D.ease(D.u(t, 15.3, 16.5))); var a = Math.round(Z / 100) * 100; if (+alt.value !== a) alt.set(a); var l = t >= 16.5 && t < 22.8 ? "1000" : "13595"; if (String(lq.value) !== l) lq.set(l); ts = t < 16.5 ? t - 0.5 : t < 22.8 ? t - 16.7 : 9; }
    var TI = [[0, "Qui soutient le mercure, ce métal liquide ?"], [3.3, [["C'est l'air : "], ["760 mm", "VE"]], ["il appuie sur la cuvette, le haut du tube est vide", "il appuie sur la cuvette, pas dans le tube"]], [8.6, "On monte en ballon"],
      [11.6, [["À 4 800 m : "], ["416 mm", "VE"]], ["moins d'air au-dessus"]], [15.3, "On redescend, puis on met de l'eau"], [18.8, [["Avec de l'eau : "], ["10,3 m", "VE"]], ["13,6 fois moins dense, donc 13,6 fois plus haut", "13,6 fois moins dense, 13,6 fois plus haut"]], [22.8, [["L'air", "BL"], [" soutient la colonne"]], ["ce n'est pas le vide qui l'aspire"]]];
    c.pointer(function(type, q){ var p = V.pt(q), g = G, s = -1; if (!g) return; g.S.forEach(function(a, i){ if (Math.abs(p.x - a[0]) < a[2] && p.y > a[1] - 14 && p.y < g.y0 + 36) s = s < 0 || a[1] > g.S[s][1] ? i : s; }); var b = Math.hypot(p.x - g.bx, p.y - g.by) < 30 || p.x > g.ax && p.x < g.bx + 22 && p.y < g.y0 + 8 && p.y > 180;
      if (type === "move"){ c.cv.style.cursor = b ? "ns-resize" : s >= 0 ? "pointer" : "default"; return; } if (type === "down"){ drag = b; if (!b && s >= 0) va(SOM[s][2]); } if (drag && (type === "down" || type === "drag")){ demo.stop(); var z = D.clamp(Math.round(g.iz(p.y) / 100) * 100, 0, 9000); alt.set(z); Z = z; Zc = null; } if (type === "up") drag = false; });
    /* molécules d'air : nombreuses en bas, rares en haut (loi d'atmosphère isotherme, 8 000 m) */
    var AIR = [], i; for (i = 0; i < 265; i++){ var u = (i * 0.61803) % 1, w = (i * 0.41421 + 0.13) % 1; AIR.push([w, -8000 * Math.log(1 - u * (1 - Math.exp(-12500 / 8000)))]); } var COL = []; for (i = 0; i < 53; i++) COL.push([(i * 0.41421 + 0.3) % 1, -8000 * Math.log(1 - ((i * 0.61803 + 0.2) % 1) * (1 - Math.exp(-12500 / 8000)))]);
    /* massif j, sommet en (x, y1), demi-largeurs wg et wd ; avant L0 et au-delà de R0, le trait s'efface : la chaîne continue hors du dessin */
    function crete(j, x, y0, y1, wg, wd){ return PRO[j].map(function(p){ return [x + p[0] * (p[0] < 0 ? wg : wd), y0 + (y1 - y0) * p[1]]; }); }
    function haut(P, x){ for (var i = 1; i < P.length; i++) if (x >= P[i - 1][0] && x <= P[i][0]) return D.lerp(P[i - 1][1], P[i][1], (x - P[i - 1][0]) / (P[i][0] - P[i - 1][0])); return 1e4; }
    function mont(ctx, j, P, x, y0, y1, wg, wd, gr, L0, R0, fo){ var n = P.length, e = M.col(ctx, "EN"), s = PRO[j].map(function(p){ return p[0]; }).indexOf(0), A = ARE[j].map(function(p){ return [x + p[0] * (p[0] < 0 ? wg : wd), y0 + (y1 - y0) * p[1]]; }), F = function(al){ var l = R0 - L0; return D.lin(ctx, L0, 0, R0, 0, [[0, D.rgba(e, 0)], [fo / l, D.rgba(e, al)], [1 - 44 / l, D.rgba(e, al)], [1, D.rgba(e, 0)]]); };
      function bas(L){ ctx.beginPath(); ctx.moveTo(L[0][0], y0); L.forEach(function(p){ ctx.lineTo(p[0], p[1]); }); ctx.lineTo(L[L.length - 1][0], y0); ctx.closePath(); }
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(L0, 0, R0 - L0, y0); ctx.clip(); if (j < 2){ bas(P); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); } bas(P); ctx.fillStyle = F(gr); ctx.fill(); bas(A.slice().reverse().concat(P.slice(s + 1))); ctx.fillStyle = F(gr * 1.3); ctx.fill();
        ctx.lineJoin = ctx.lineCap = "round"; ctx.strokeStyle = F(.5); ctx.lineWidth = 1; ctx.beginPath(); A.slice(0, -1).forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.stroke(); ctx.strokeStyle = F(1); ctx.lineWidth = 1.7; ctx.beginPath(); P.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.stroke(); ctx.restore(); }); }
    function ballon(ctx, x, y, r){ var cy = y - r * 2.15; M.cercle(ctx, x, cy, r, "OR", 1.9, true); M.zone(ctx, function(z){ z.arc(x, cy, r, 0, 7); }, "OR", .12); D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "OR"); ctx.lineWidth = 1.1; [.38].forEach(function(q){ ctx.beginPath(); ctx.ellipse(x, cy, r * q, r, 0, 0, 7); ctx.stroke(); }); ctx.restore(); }); M.line(ctx, [[x - r * .72, cy + r * .70], [x - r * .30, y - r * .5]], "EN", 1.1); M.line(ctx, [[x + r * .72, cy + r * .70], [x + r * .30, y - r * .5]], "EN", 1.1); M.zone(ctx, function(z){ z.rect(x - r * .34, y - r * .52, r * .68, r * .52); }, "FD", 1); M.line(ctx, [[x - r * .34, y - r * .52], [x + r * .34, y - r * .52], [x + r * .30, y], [x - r * .30, y], [x - r * .34, y - r * .52]], "EN", 1.6); return cy; }
    function question(ctx, W, q){ var s = W < 420 ? 25 : 29, m = W - 40, L = [q], i, a, b, best = 1e9, N = q.replace(" ?", "\u00a0?").split(" "); if (M.w(ctx, q, s, "b") > m) for (i = 1; i < N.length; i++){ a = N.slice(0, i).join(" "); b = N.slice(i).join(" "); var w = Math.max(M.w(ctx, a, s, "b"), M.w(ctx, b, s, "b")); if (w < best){ best = w; L = [a, b]; } } while (s > 15 && L.some(function(z){ return M.w(ctx, z, s, "b") > m; })) s -= 0.5; L.forEach(function(z, j){ M.T(ctx, z, 20, L.length > 1 ? 30 + j * 33 : 42, {s:s, st:"b"}); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 430, on = demo.on, t = demo.t, rho = +lq.value, merc = rho > 5000, p = patm(Z), h = p / (rho * GP), hm = merc ? 1 : 12, hh = D.titre(t, TI);
      M.page(ctx, W, H); var sus = on && (t < 3.3 || t >= 8.6 && t < 11.6 || t >= 15.3 && t < 18.8), ht = merc ? D.fx(h * 1000, 0) + " mm" : D.nz(h, h < 9.95 ? 2 : 1) + " m", hn = D.nz(h, merc ? 3 : h < 9.95 ? 2 : 1); if (merc && hn.split(",")[1] && hn.split(",")[1].length < 3) hn = D.fx(h, 3);
      if (on && !hh[0]) question(ctx, W, hh[1]); else if (on) M.head(ctx, W, hh[1], hh[2], 0.5 + 0.5 * D.u(t, hh[0], hh[0] + 0.25)); else M.head(ctx, W, [[(Z ? "À " + D.fx(Z, 0) + " m" : "Au niveau de la mer") + " : "], [ht + (mob ? "" : merc ? " de mercure" : " d'eau"), "VE"]], ["pression de l'air : " + D.fx(p / 100, 0) + " hPa" + (merc ? "" : mob ? " ; colonne d'eau" : "")]);
      /* l'égalité, puis les nombres */
      M.eq(ctx, [["*p*", "BL"], [" = ρ × *g* × ", "EN"], ["*h*", "VE"]], W / 2, 114, {s:mob ? 33 : 38}); M.eq(ctx, [[D.fx(p / 100, 0) + "00 Pa", "BL"], [" ≈ " + D.fx(rho, 0) + " × 9,81 × ", "EN"], [sus ? "?" : hn + " m", "VE"]].map(function(e, j){ return j ? e : [D.fx(Math.round(p / 100) * 100, 0) + " Pa", "BL"]; }), W / 2, 156, {s:mob ? 17.5 : 20, mx:W - 30});
      /* ---- le tube de Torricelli ---- */
      var yt = 210, yb = mob ? 484 : 494, ys = mob ? 530 : 540, cx = mob ? 69 : 94, tw = mob ? 22 : 27, cw = mob ? 45 : 60, sc = (yb - yt) / hm, pl = ts < 0 ? 1 : 1 - Math.exp(-2.0 * ts) * Math.cos(3.1 * ts), hv = ts > 4 ? h : D.clamp(hm + (h - hm) * pl, 0, hm), yl = yb - hv * sc, dil = merc ? .34 : .13;
      M.sol(ctx, 16, W - 16, ys, "EN");
      M.zone(ctx, function(z){ z.rect(cx - cw + 2, yb, 2 * cw - 4, ys - yb - 4); }, "EN", dil); M.zone(ctx, function(z){ z.rect(cx - tw / 2, yl, tw, yb - yl); }, "EN", dil); M.line(ctx, [[cx - cw, yb - 16], [cx - cw, ys - 3], [cx + cw, ys - 3], [cx + cw, yb - 16]], "EN", 2.2); M.line(ctx, [[cx - cw, yb], [cx - tw / 2, yb]], "EN", 1.3); M.line(ctx, [[cx + tw / 2, yb], [cx + cw, yb]], "EN", 1.3);
      D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx - tw / 2, yb + 24); ctx.lineTo(cx - tw / 2, yt); ctx.arc(cx, yt, tw / 2, Math.PI, 0); ctx.lineTo(cx + tw / 2, yb + 24); ctx.stroke(); ctx.restore(); }); if (yl > yt + 2) M.line(ctx, [[cx - tw / 2, yl], [cx + tw / 2, yl]], "EN", 1.6); else M.zone(ctx, function(z){ z.arc(cx, yt, tw / 2, Math.PI, 0); }, "EN", dil);
      (merc ? [[0, "0"], [.25, ""], [.5, mob ? "0,5" : "0,5 m"], [.75, ""], [1, "1 m"]] : [[0, "0"], [3, ""], [6, "6 m"], [9, ""], [12, "12 m"]]).forEach(function(g){ var y = yb - g[0] * sc, x = cx - tw / 2; if (g[0]) M.line(ctx, [[x - 7, y], [x, y]], "GR", 1.1); if (g[1] && g[0]) M.T(ctx, g[1], x - 11, y, {s:14, c:"GR", a:"right"}); });
      M.T(ctx, merc ? "mercure" : "eau", cx, yb + (mob ? 30 : 29), {s:mob ? 14 : 15, st:"i", a:"center"});
      /* l'air appuie sur la cuvette : flèches à l'échelle de la pression */
      var lp = 54 * p / 101300, bat = 2.5 * Math.sin(T0 * 3.2), ex = (cw + tw / 2) / 2; [-1, 1].forEach(function(s){ [-.30, .30].forEach(function(d){ var x = cx + s * ex + d * (cw - tw / 2); M.fl(ctx, x, yb - 5 - lp + bat, x, yb - 3 + Math.min(0, bat), "BL", 2.6, 11); }); }); M.T(ctx, "*p*", cx - cw - (mob ? 4 : 5), yb - 22 - lp / 2, {s:20, c:"BL", a:"center"});
      /* cote de la colonne */
      var vis = on ? (t < 3.3 ? D.u(t, 2.9, 3.3) : t < 16.5 ? 1 : t < 22.8 ? D.u(t, 18.4, 18.8) : 1) : D.u(ts, 1.1, 1.6), xc = cx + cw + (mob ? 5 : 10); if (vis > 0){ ctx.save(); ctx.globalAlpha = vis; M.line(ctx, [[cx + tw / 2 + 3, yl], [xc + 6, yl]], "VE", 1.1, [4, 3]); M.line(ctx, [[cx + cw + 2, yb], [xc + 6, yb]], "VE", 1.1, [4, 3]); M.cote(ctx, xc, yl, xc, yb, sus && on ? "*h*" : mob ? ht : "*h* = " + ht, "VE", mob ? 15.5 : 16.5); ctx.restore(); }
      if (yl - yt > 34) { M.T(ctx, "vide", cx + tw / 2 + 12, yt + 12, {s:15, st:"i", c:"GR"}); M.line(ctx, [[cx + 2, yt + 13], [cx + tw / 2 + 9, yt + 13]], "GR", 1); }
      /* ---- l'atmosphère : altitude à l'échelle, ballon, trois sommets ---- */
      var ax = mob ? 176 : 238, R = W - 18, y9 = mob ? 288 : 276, Y = function(z){ return ys - (ys - y9) * z / 9000; }, bx = ax + (mob ? 22 : 29), by = Y(Z), dw = mob ? 13 : 17, top = 190;
      M.fl(ctx, ax, ys, ax, top - 4, "EN", 1.3, 9); M.T(ctx, "altitude (km)", bx + dw + (mob ? 3 : 8), top + 2, {s:14, c:"GR"}); [2, 4, 6, 8].forEach(function(z){ M.line(ctx, [[ax - 3.5, Y(z * 1e3)], [ax + 3.5, Y(z * 1e3)]], "EN", 1.2); M.T(ctx, String(z), ax - 9, Y(z * 1e3), {s:14, c:"GR", a:"right"}); });
      /* trois massifs à base large, du plus lointain au plus proche */
      var R0 = W - 12, sp = R0 - ax, L0 = bx + dw - (mob ? 3 : 4), X = mob ? [ax + sp * .33, ax + sp * .51, ax + sp * .74] : [ax + sp * .31, ax + sp * .49, ax + sp * .72], WG = [sp * .19, sp * .40, sp * .68], WD = [sp * .20, sp * .40, sp * .62], g = G = {S:[], y0:ys, bx:bx, by:by, ax:ax, iz:function(y){ return (ys - y) / (ys - y9) * 9000; }}, CR = SOM.map(function(s, j){ return crete(j, X[j], ys, Y(s[1]), WG[j], WD[j]); });
      function ciel(x){ return Math.min(ys, haut(CR[0], x), haut(CR[1], x), haut(CR[2], x)); } [2, 1, 0].forEach(function(j){ mont(ctx, j, CR[j], X[j], ys, Y(SOM[j][1]), WG[j], WD[j], [.13, .08, .045][j], L0, R0, mob ? 15 : 26); });
      M.zone(ctx, function(z){ z.rect(bx - dw, top + 12, 2 * dw, Math.max(0, by - top - 12)); }, "BL", .10);
      ctx.save(); AIR.forEach(function(a, j){ var x = ax + 10 + a[0] * (R - ax - 12) + Math.sin(T0 * 1.1 + j) * 3, y = Y(a[1]) + Math.cos(T0 * 0.9 + j * 1.7) * 3; if (Math.abs(x - bx) < dw + 3 || y > ciel(x) - 5 || y < top + 12) return; ctx.globalAlpha = .38; M.zone(ctx, function(z){ z.arc(x, y, 1.7, 0, 7); }, "BL", 1); }); ctx.restore();
      COL.forEach(function(a, j){ var x = bx + (a[0] - .5) * (2 * dw - 6) + Math.sin(T0 * 1.2 + j) * 1.5, y = Y(a[1]) + Math.cos(T0 + j * 1.7) * 3; if (y > ciel(x) - 4 || y < top + 14) return; M.zone(ctx, function(z){ z.arc(x, y, y < by ? 2.3 : 1.6, 0, 7); }, "BL", y < by ? .9 : .3); });
      SOM.forEach(function(s, j){ g.S.push([X[j], Y(s[1]), sp * [.13, .17, .24][j]]); var ici = Math.abs(Z - s[2]) < 60; M.pt(ctx, X[j], Y(s[1]), ici ? "OR" : "EN", ici ? 4.5 : 3); M.T(ctx, s[0], D.clamp(X[j] - (mob && !j ? 9 : 0), j ? 0 : ax + (mob ? -4 : 4) + M.w(ctx, s[0], mob ? 13 : 14.5, "i") / 2, R + (mob ? 5 : 0) - M.w(ctx, s[0], mob ? 13 : 14.5, "i") / 2), ys + 19 + s[3] * 15, {s:mob ? 13 : 14.5, st:"i", c:ici ? "OR" : "GR", a:"center"}); });
      if (Z > 250) M.line(ctx, [[ax + 4, by], [R, by]], "OR", 1, [3, 4]); var cyb = ballon(ctx, bx, by, mob ? 13 : 16); if (!on){ var u = (T0 * .8) % 1; ctx.save(); ctx.globalAlpha = .6 * (1 - u); M.cercle(ctx, bx, cyb, (mob ? 16 : 19) + 8 * u, "OR", 2); ctx.restore(); }

      M.leg(ctx, W, mob ? H - 27 : H - 20, [["*p* : pression de l'air", "BL"], ["ρ : masse volumique", "EN"], ["*h* : hauteur", "VE"]], mob ? 14 : 15.5); V.end();
      ro.set(0, D.fx(p / 100, 0) + " hPa"); ro.set(1, sus ? "?" : ht); ro.set(2, D.fx(p * .01, 0) + " N");
      nt(sus && t < 8 ? "On retourne un tube plein de mercure dans une cuvette : le liquide descend, puis s'arrête." : sus ? "Regarde le haut de la colonne." : "*h* = ".replace(/\*/g, "") + D.fx(p, 0) + " / (" + D.fx(rho, 0) + " × 9,81) ≈ " + ht + (merc ? " de mercure" : " d'eau") + ". " + (merc ? "En altitude, il y a moins d'air au-dessus de toi : la colonne est plus basse." : "Il faudrait un tube de plus de 10 m : voilà pourquoi on prend du mercure, 13,6 fois plus dense.") + " (Atmosphère standard.)"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { ts += dt; if (Zc !== null){ Z += (Zc - Z) * Math.min(1, dt * 5); if (Math.abs(Zc - Z) < 30){ Z = Zc; Zc = null; } } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c09-atmosphere> */

})();
