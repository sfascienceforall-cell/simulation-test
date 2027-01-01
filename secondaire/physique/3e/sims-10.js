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
/* Chapitre 10 · Poussée d'Archimède, flottaison, fluides en mouvement */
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
META["p3-c10-plongee"]={
  id:"p3-c10-plongee", ch:"c10", tag:"Classique",
  titre:"Plonger un objet : poids, poussée, dynamomètre",
  resume:"Accroche un objet à un dynamomètre et plonge-le : la lecture diminue de la valeur de la poussée.",
  but:"Un objet est accroché à un dynamomètre, au-dessus d'un bécher gradué. Choisis la masse, le volume de l'objet et le liquide, puis descends l'objet dans le liquide (curseur, ou tire l'objet à la souris) : lis le dynamomètre et le volume de liquide déplacé.",
  aRetenir:"Un corps plongé dans un fluide reçoit une poussée verticale, vers le haut, égale au poids du fluide déplacé : Π = ρ<sub>liquide</sub>·V<sub>immergé</sub>·g. Lecture du dynamomètre = P − Π. L'objet flotte si sa masse volumique est inférieure à celle du liquide.",
  piege:"La poussée ne dépend pas du poids de l'objet, mais du volume immergé et du liquide : un gros objet léger flotte, une petite bille de plomb coule. Flotter ne dépend pas de la masse seule, mais du rapport masse / volume."};
var LQ=[["0.92","Huile (0,92 g/cm³)"],["1.00","Eau douce (1,00 g/cm³)"],["1.03","Eau de mer (1,03 g/cm³)"],["1.24","Mer Morte (≈ 1,24 g/cm³)"],["13.6","Mercure (13,6 g/cm³)"]];
function liqCols(r){ return r>5?["#d5dae2","#a3adbb"]:r>1.1?["#a2c0ee","#4d7fc6"]:r<0.95?["#f7e790","#e3c64c"]:["#b6d8f9","#5496dc"]; }
function liqRGBA(r,a){ return r>5?"rgba(150,160,175,"+a+")":r>1.1?"rgba(70,120,200,"+a+")":r<0.95?"rgba(235,200,60,"+a+")":"rgba(90,160,240,"+a+")"; }
function waterBody(c,x,y,w,h,r,ph,amp){ var g=c.ctx, cl=liqCols(r), gr=g.createLinearGradient(0,y,0,y+h); gr.addColorStop(0,cl[0]); gr.addColorStop(1,cl[1]);
  g.save(); g.fillStyle=gr; g.beginPath(); g.moveTo(x,y+h); g.lineTo(x,y); for(var i=0;i<=w;i+=4) g.lineTo(x+i,y+Math.sin(i*0.07+ph*2)*(amp||1.4)); g.lineTo(x+w,y+h); g.closePath(); g.fill(); g.restore(); }

/* ---------- 1 · Plongée d'un objet (refaite le 12/12/2026, style « labo épuré » : potence, dynamomètre, bécher gradué) ---------- */
SIM("p3-c10-plongee", (function(){
/* --- aides de dessin, style « schéma 2D » / « labo épuré » (décision d'Enzo du 12/12/2026) --- */
var D = SFA.draw, P = D.palette, G = 9.8, PI2 = Math.PI * 2;
var INK = "#13233a", MUTED = "#5b6576", LINE = "#2b3646", SOFT = "#c9d1dc";
/* nombres : décimales fixes, virgule, signe −, espace insécable pour les milliers */
function F(x, d){ d = d || 0; if (!isFinite(x)) return "—"; var s = Math.abs(x).toFixed(d), neg = x < 0 && +s !== 0, q = s.split("."), ip = q[0]; if (ip.length > 3) ip = ip.replace(/\B(?=(\d{3})+(?!\d))/g, " "); return (neg ? "−" : "") + ip + (q[1] ? "," + q[1] : ""); }
function rnd(x, d){ var p = Math.pow(10, d || 0); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; }
function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
function lerp(a, b, t){ return a + (b - a) * t; }
function ease(t){ t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
function rgb(h){ h = String(h); if (/^#[0-9a-f]{3}$/i.test(h)) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [128, 128, 128]; }
function shade(col, f){ return "rgb(" + rgb(col).map(function(v){ return Math.round(clamp(f < 0 ? v * (1 + f) : v + (255 - v) * f, 0, 255)); }).join(",") + ")"; }
function alpha(col, a){ var r = rgb(col); return "rgba(" + r[0] + "," + r[1] + "," + r[2] + "," + a + ")"; }
function lg(g, x0, y0, x1, y1, st){ var gr = g.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ gr.addColorStop(s[0], s[1]); }); return gr; }
function rr(g, x, y, w, h, r){ g.beginPath(); if (!(w > 0 && h > 0)) return; r = clamp(r || 0, 0, Math.min(w, h) / 2); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function poly(g, pts){ g.beginPath(); pts.forEach(function(p, i){ if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath(); }
function seg(g, a, b, w, col, dash){ g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.setLineDash(dash || []); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.restore(); }
function disc(g, x, y, r, fill){ if (!(r > 0)) return; g.beginPath(); g.arc(x, y, r, 0, PI2); g.fillStyle = fill; g.fill(); }
function TX(c, s, x, y, o){ D.text(c, s, x, y, o || {}); }
function textW(c, s, size, weight){ var g = c.ctx; g.save(); g.font = (weight || 800) + " " + size + "px Mulish, system-ui, sans-serif"; var w = g.measureText(s).width; g.restore(); return w; }
/* étiquette de force : texte coloré sur fond blanc */
function tag(c, s, x, y, col, size, align){ TX(c, s, x, y, {size:size || 13, color:col, weight:800, align:align || "center", bg:"rgba(255,255,255,.94)"}); }
/* flèche de force nette (liseré blanc facultatif quand elle passe sur un objet) */
function farrow(c, x1, y1, x2, y2, col, w, halo){ if (!(Math.hypot(x2 - x1, y2 - y1) >= 2)) return; w = w || 4; if (halo) D.arrow(c, x1, y1, x2, y2, "rgba(255,255,255,.95)", w + 3); D.arrow(c, x1, y1, x2, y2, col, w); }
/* fond : style 3 (blanc, quadrillage très léger) ou style 1 (dégradé clair, quadrillage) */
/* palette de nuit du mode studio (S.studioDark) : dk(c) dit si elle est active ; NC = couleurs de décor posées telles quelles */
function dk(c){ return !!(c.dark && c.dark()); }
var NC = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)"};
function paper(c, labo, step){
  var g = c.ctx, W = c.W, H = c.H, s = step || 28;
  if (dk(c)){ c.clear(); c.raw(function(){ g.save(); g.strokeStyle = NC.grid; g.lineWidth = 1; g.beginPath(); for (var x = 0.5; x < W; x += s){ g.moveTo(x, 0); g.lineTo(x, H); } for (var y = 0.5; y < H; y += s){ g.moveTo(0, y); g.lineTo(W, y); } g.stroke(); g.restore(); }); return; }
  if (labo){ g.fillStyle = lg(g, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e2e7ee"]]); } else g.fillStyle = "#ffffff";
  g.fillRect(0, 0, W, H);
  g.save(); g.strokeStyle = labo ? "rgba(20,40,70,.05)" : "rgba(20,40,70,.04)"; g.lineWidth = 1; g.beginPath();
  for (var x = 0.5; x < W; x += s){ g.moveTo(x, 0); g.lineTo(x, H); }
  for (var y = 0.5; y < H; y += s){ g.moveTo(0, y); g.lineTo(W, y); }
  g.stroke(); g.restore();
}
/* cartouche blanc arrondi, ombre douce */
function card(c, x, y, w, h){ if (dk(c)){ var g = c.ctx; c.raw(function(){ g.save(); g.fillStyle = NC.card; rr(g, x, y, w, h, 12); g.fill(); g.strokeStyle = NC.edge; g.lineWidth = 1; rr(g, x + 0.5, y + 0.5, w - 1, h - 1, 12); g.stroke(); g.restore(); }); return; } D.panel(c, x, y, w, h, {fill:"#ffffff", stroke:"rgba(200,208,220,.9)", radius:12}); }
/* support hachuré (plafond : down = false, hachures au-dessus ; sol : down = true, hachures en dessous) */
function hatch(c, x0, x1, y, down, off){
  var g = c.ctx, d = down ? 1 : -1, o = ((off || 0) % 14 + 14) % 14;
  g.save(); g.strokeStyle = LINE; g.lineWidth = 2.6; g.lineCap = "butt"; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
  g.save(); g.beginPath(); g.rect(x0, y - 12, x1 - x0, 24); g.clip();
  g.lineWidth = 1.4; g.beginPath(); for (var x = x0 - o; x < x1 + 14; x += 14){ g.moveTo(x, y); g.lineTo(x - 10, y + d * 10); } g.stroke(); g.restore(); g.restore();
}
/* poignée qu'on peut saisir : anneau fin qui pulse */
function grip(c, x, y, col, t){ var g = c.ctx, r = 10 + Math.sin((t || 0) * 4) * 1.6; g.save(); g.beginPath(); g.arc(x, y, r, 0, PI2); g.fillStyle = "rgba(255,255,255,.55)"; g.fill(); g.lineWidth = 2; g.strokeStyle = col; g.setLineDash([4, 3]); g.stroke(); g.restore(); }
/* canevas : rapport hauteur/largeur rd sur grand écran, rm sur téléphone (hauteur ≤ 600 px) */
function mkc(k, rd, rm){ var c = k.canvas(0, {ratio:rd}); Object.defineProperty(c, "ratio", {get:function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return w < 500 ? Math.min(rm, 600 / Math.max(260, w)) : rd; }, configurable:true}); c.resize(); return c; }
/* graphe simple : repère dans le rectangle (x, y, w, h) ; renvoie {X, Y, L, R, T, B} */
function niceStep(span, n){ var raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
function plot(c, o){
  var g = c.ctx, L = o.x + (o.padL || 44), R = o.x + o.w - (o.padR || 12), T = o.y + (o.padT || 24), B = o.y + o.h - (o.padB || 22);
  var X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }, Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); };
  var sx = o.sx || niceStep(o.x1 - o.x0, 5), sy = o.sy || niceStep(o.y1 - o.y0, (B - T) > 110 ? 4 : 3), v;
  g.save(); g.lineWidth = 1;
  for (v = Math.ceil(o.x0 / sx - 1e-9) * sx; v <= o.x1 + 1e-9; v += sx){ g.strokeStyle = "rgba(120,135,155,.16)"; g.beginPath(); g.moveTo(Math.round(X(v)) + 0.5, T); g.lineTo(Math.round(X(v)) + 0.5, B); g.stroke();
    if (o.xlab !== false) TX(c, F(v, sx < 1 ? 1 : 0), X(v), B + 11, {size:12, color:MUTED, weight:700}); }
  for (v = Math.ceil(o.y0 / sy - 1e-9) * sy; v <= o.y1 + 1e-9; v += sy){ var z = Math.abs(v) < sy * 1e-6; g.strokeStyle = z ? "#5b6576" : "rgba(120,135,155,.16)"; g.lineWidth = z ? 1.3 : 1; g.beginPath(); g.moveTo(L, Math.round(Y(v)) + 0.5); g.lineTo(R, Math.round(Y(v)) + 0.5); g.stroke();
    TX(c, F(z ? 0 : v, sy < 1 ? 1 : 0), L - 6, Y(v), {size:12, color:MUTED, weight:700, align:"right"}); }
  g.strokeStyle = "#5b6576"; g.lineWidth = 1.3; g.beginPath(); g.moveTo(L + 0.5, T - 4); g.lineTo(L + 0.5, B); if (o.y0 >= 0) g.lineTo(R + 4, B + 0.5); g.stroke();
  g.restore();
  if (o.ylab) TX(c, o.ylab, L + 6, o.y + 11, {size:12.5, color:o.ycol || INK, weight:900, align:"left"});
  if (o.xname) TX(c, o.xname, R, o.y + 11, {size:12, color:MUTED, weight:800, align:"right"});
  return {X:X, Y:Y, L:L, R:R, T:T, B:B};
}

var AB = Math.PI * 6.5 * 6.5, V0 = 1200;   /* bécher de 2 L : diamètre intérieur 13 cm (section 132,7 cm²), 1 200 mL de liquide au départ */
/* dynamomètre vertical : boîtier de yT à yT + Lt ; index à e px sous le zéro ; graduations 0…rng */
function dyna(c, x, yT, Lt, tw, e, rng, maj){
  var g = c.ctx, y0 = yT + 12, sl = Lt - 24;
  g.save(); g.shadowColor = "rgba(15,27,45,.16)"; g.shadowBlur = 8; g.shadowOffsetY = 3;
  rr(g, x - tw / 2, yT, tw, Lt, 6); g.fillStyle = lg(g, x - tw / 2, 0, x + tw / 2, 0, [[0, "#e9edf2"], [0.45, "#ffffff"], [1, "#d3dae3"]]); g.fill(); g.restore();
  rr(g, x - tw / 2, yT, tw, Lt, 6); g.strokeStyle = "#7d8a9c"; g.lineWidth = 1.2; g.stroke();
  g.save(); g.strokeStyle = "#8a95a3"; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x, yT + 4); var n = 8, yy = y0 + e - 2; for (var i = 0; i <= n * 2; i++) g.lineTo(x + (i % 2 ? -tw * 0.22 : tw * 0.22), yT + 5 + (yy - yT - 5) * i / (n * 2)); g.lineTo(x, yy); g.stroke(); g.restore();
  g.strokeStyle = INK; g.lineWidth = 1;
  for (var v = 0; v <= rng + 1e-9; v += maj / 5){ var ty = y0 + v / rng * sl, mj = Math.abs(v / maj - Math.round(v / maj)) < 1e-6; g.beginPath(); g.moveTo(x - tw / 2, ty); g.lineTo(x - tw / 2 + (mj ? 7 : 4), ty); g.stroke();
    if (mj && Math.abs(v / (2 * maj) - Math.round(v / (2 * maj))) < 1e-6) TX(c, F(v, maj < 1 ? 1 : 0), x - tw / 2 - 4, ty, {size:12, color:INK, weight:700, align:"right"}); }
  TX(c, "N", x - tw / 2 - 4, yT - 2, {size:12, color:INK, weight:800, align:"right"});
  g.fillStyle = P.red; g.fillRect(x - tw / 2 + 2, y0 + e - 1.5, tw - 4, 3);
  g.fillStyle = "#8a95a3"; g.fillRect(x - 1.5, y0 + e, 3, Lt - 12);
  g.save(); g.strokeStyle = "#5b6576"; g.lineWidth = 2; g.beginPath(); g.arc(x, yT + Lt + e + 4, 4, -Math.PI * 0.1, Math.PI * 1.1); g.stroke(); g.restore();
}
function cylinder(c, x, yt, w, h, dense){
  var g = c.ctx, ry = w * 0.15, col = dense ? ["#f3f5f8", "#aab4c1", "#677284"] : ["#f2dcb4", "#cfa268", "#94683a"];
  g.fillStyle = lg(g, x - w / 2, 0, x + w / 2, 0, [[0, col[2]], [0.3, col[1]], [0.45, col[0]], [0.65, col[1]], [1, col[2]]]);
  g.beginPath(); g.moveTo(x - w / 2, yt); g.lineTo(x - w / 2, yt + h); g.ellipse(x, yt + h, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(x + w / 2, yt); g.closePath(); g.fill();
  g.strokeStyle = "rgba(20,25,35,.35)"; g.lineWidth = 1; g.stroke();
  g.beginPath(); g.ellipse(x, yt, w / 2, ry, 0, 0, PI2); g.fillStyle = lg(g, x - w / 2, yt - ry, x + w / 2, yt + ry, [[0, col[0]], [1, col[1]]]); g.fill(); g.stroke();
  g.strokeStyle = "#4b5568"; g.lineWidth = 2; g.beginPath(); g.arc(x, yt - 3, 3.5, Math.PI, 0); g.stroke();
}
return function(k, S){
  var c = mkc(k, 1.0, 1.45);
  /* palette de nuit en mode studio : reflets du verre et de l'eau gardés clairs, ombres de contact sombres */
  S.studioDark(c, {"rgba(255,255,255,.7)":"rgba(255,255,255,.55)", "rgba(255,255,255,0)":"rgba(255,255,255,0)", "rgba(15,27,45,.12)":"rgba(0,0,0,.4)", "rgba(15,27,45,.16)":"rgba(0,0,0,.4)"});
  var st = {auto:true, t:0, ph:0, cyc:0, drag:null, geo:{}};
  function user(){ st.auto = false; }
  var m = k.slider("Masse de l'objet", 50, 1000, 50, 200, "g", user);
  var v = k.slider("Volume de l'objet", 20, 500, 10, 150, "cm³", user);
  var lq = k.select("Liquide", LQ, "1.00", user);
  var im = k.slider("Immersion de l'objet", 0, 100, 5, 0, "%", user);
  k.button("▶ Démonstration", function(){ st.auto = true; st.ph = 0; st.cyc = 0; m.set(200); v.set(150); lq.set("1.00"); im.set(0); }, true);
  var ro = k.readouts(["Masse volumique de l'objet", "Poussée Π", "Lecture du dynamomètre", "Lâché, il…"]);
  var nt = k.note("", "");
  var OBJ = [[200, 150], [100, 200]];
  c.cv.style.touchAction = "pan-y";
  c.pointer(function(ty, p){
    var q = st.geo; if (!q.ox) return;
    var on = Math.abs(p.x - q.ox) < q.ow / 2 + 26 && p.y > q.oy - 40 && p.y < q.oy + q.oh + 20;
    if (ty === "move"){ c.cv.style.cursor = on ? "ns-resize" : "default"; return; }
    if (ty === "down"){ st.drag = on ? {y:p.y, f0:im.value} : null; if (st.drag) user(); }
    if ((ty === "down" || ty === "drag") && st.drag){ im.set(clamp(Math.round((st.drag.f0 + (p.y - st.drag.y) / q.oh * 100) / 5) * 5, 0, 100)); k.redraw(); }
    if (ty === "up") st.drag = null;
  });
  var lp = k.loop(function(dt){
    st.t += dt;
    if (st.auto){ st.ph += dt; var T0 = 10, p = st.ph % T0, fr = p < 1 ? 0 : p < 5 ? ease((p - 1) / 4) : p < 6.5 ? 1 : p < 9.5 ? 1 - ease((p - 6.5) / 3) : 0;
      var cy = Math.floor(st.ph / T0) % OBJ.length; if (cy !== st.cyc){ st.cyc = cy; m.set(OBJ[cy][0]); v.set(OBJ[cy][1]); }
      im.set(Math.round(fr * 100)); }
    k.redraw();
  });
  lp.play();
  k.draw(function(){
    if (S.studio) c.clear();   /* palette de nuit : le fond clair n'est pas peint, on efface la scène précédente */
    var W = c.W, H = c.H, g = c.ctx, mob = W < 500, fs = mob ? 13 : 14;
    var rl = +lq.value, M = m.value, V = v.value, rho = M / V, Pw = M / 1000 * G, fr = im.value / 100;
    var floats = rho < rl - 1e-9, neutral = Math.abs(rho - rl) <= 1e-9, feq = floats ? rho / rl : 1, fa = Math.min(fr, feq), slack = floats && fr > feq + 1e-9;
    var Vim = V * fa, Pi = rl * Vim * G / 1000, PiFull = rl * V * G / 1000;
    /* valeurs affichées : P et Π arrondis au centième, lecture = P − Π calculée avec ces valeurs arrondies */
    var Pr = rnd(Pw, 2), Pir = rnd(Pi, 2), Tr = slack ? 0 : Math.max(0, rnd(Pr - Pir, 2)), Tn = slack ? 0 : Math.max(0, Pw - Pi);
    var Dc = Math.cbrt(V / (0.3 * Math.PI)), Hc = 1.2 * Dc, lvl = (V0 + Vim) / AB, yb = lvl - fa * Hc;
    paper(c, true, 30);
    /* cartouche */
    var ch = mob ? 68 : 66; card(c, 10, 10, W - 20, ch);
    TX(c, "lecture = " + F(Tr, 2) + " N", 24, 10 + 25, {size:mob ? 21 : 24, color:P.violet, weight:900, align:"left"});
    TX(c, "Π = " + F(Pir, 2) + " N", W - 24, 10 + 25, {size:mob ? 15 : 17, color:P.green, weight:900, align:"right"});
    var vd = F(Vim, Math.abs(Vim - Math.round(Vim)) > 0.01 ? 1 : 0);
    TX(c, "P = " + F(Pr, 2) + " N · liquide déplacé : " + vd + " mL", 24, 10 + ch - 15, {size:mob ? 12 : 13, color:INK, weight:800, align:"left"});
    /* grande phrase (sobre) */
    var phr, pc = INK;
    if (fa < 0.004){ phr = "hors du liquide : lecture = poids P"; pc = MUTED; }
    else if (slack){ phr = "il flotte : le fil est détendu, lecture = 0"; pc = P.green; }
    else if (neutral){ phr = fa > 0.995 ? "lâché, il resterait entre deux eaux" : "plus il s'enfonce, plus Π augmente"; pc = fa > 0.995 ? P.acc : INK; }
    else if (floats){ phr = "ρ objet < ρ liquide : lâché, il flotterait"; pc = P.green; }
    else { phr = fa > 0.995 ? "ρ objet > ρ liquide : lâché, il coulerait" : "plus il s'enfonce, plus Π augmente"; pc = fa > 0.995 ? "#a33a17" : INK; }
    TX(c, phr, W / 2, 10 + ch + 20, {size:mob ? 14 : 16, color:pc, weight:900});
    /* géométrie : échelle fixe (le bécher ne change pas de taille) */
    var top = 10 + ch + 42, benchY = H - 24, Lt = Math.round(H * 0.17), sl = Lt - 24, tw = mob ? 20 : 22, BH = 15.6, thr = Math.max(1.2, BH + 0.6 - (V0 + V) / AB);
    var s = Math.min(W * (mob ? 0.5 : 0.4) / 14, (benchY - top - Lt - 22 - sl) / 22.4), bx = W * 0.5, bw = 13 * s, bh = BH * s, bTop = benchY - bh, Y = function(cm){ return benchY - 3 - cm * s; };
    /* paillasse */
    g.fillStyle = lg(g, 0, benchY, 0, H, [[0, "#c9d1dc"], [1, "#b4bfcc"]]); g.fillRect(0, benchY, W, H - benchY); g.fillStyle = "rgba(255,255,255,.7)"; g.fillRect(0, benchY, W, 1.5);
    /* dynamomètre : calibre adapté au poids */
    var RG = [[1, 0.2], [2.5, 0.5], [5, 1], [10, 2]], rg = RG[3]; for (var i = 0; i < RG.length; i++) if (RG[i][0] >= Pw - 1e-9){ rg = RG[i]; break; }
    var e = Tn / rg[0] * sl, objTop = Y(yb + Hc), hookY = objTop - thr * s, hookDrop = slack ? (fr - feq) * Hc * s : 0, yT = hookY + hookDrop - Lt - 8 - e, armY = yT - 10;
    /* potence */
    var rx = Math.max(16, bx - bw / 2 - 60);
    g.save(); g.fillStyle = "rgba(15,27,45,.12)"; g.beginPath(); g.ellipse(rx + 14, benchY + 2, 44, 4, 0, 0, PI2); g.fill(); g.restore();
    rr(g, rx - 26, benchY - 9, 80, 9, 3); g.fillStyle = lg(g, 0, benchY - 9, 0, benchY, [[0, "#8a95a3"], [1, "#5b6576"]]); g.fill();
    g.fillStyle = lg(g, rx - 3, 0, rx + 3, 0, [[0, "#9aa4b2"], [0.5, "#eef1f5"], [1, "#7d8796"]]); g.fillRect(rx - 3, top - 4, 6, benchY - top - 5);
    g.fillStyle = lg(g, 0, armY - 3, 0, armY + 3, [[0, "#eef1f5"], [1, "#8a95a3"]]); g.fillRect(rx, armY - 3, bx - rx + 4, 6);
    rr(g, rx - 8, armY - 8, 16, 16, 3); g.fillStyle = "#5b6576"; g.fill();
    seg(g, [bx, armY], [bx, yT], 1.6, "#5b6576");
    /* bécher : paroi arrière, liquide */
    var ry = bw * 0.1, lx = bx - bw / 2, ly = Y(lvl), cl = liqCols(rl);
    g.save(); g.fillStyle = "rgba(15,27,45,.12)"; g.beginPath(); g.ellipse(bx, benchY + 1, bw * 0.56, 5, 0, 0, PI2); g.fill(); g.restore();
    g.fillStyle = "rgba(230,238,246,.5)"; g.beginPath(); g.moveTo(lx, bTop); g.lineTo(lx, benchY - ry); g.ellipse(bx, benchY - ry, bw / 2, ry, 0, Math.PI, 0, true); g.lineTo(lx + bw, bTop); g.closePath(); g.fill();
    g.save(); g.beginPath(); g.moveTo(lx + 2, ly); g.lineTo(lx + 2, benchY - ry); g.ellipse(bx, benchY - ry, bw / 2 - 2, ry - 1, 0, Math.PI, 0, true); g.lineTo(lx + bw - 2, ly); g.closePath();
    g.fillStyle = lg(g, 0, ly, 0, benchY, [[0, alpha(cl[0], 0.75)], [1, alpha(cl[1], 0.75)]]); g.fill(); g.restore();
    /* objet (fil puis cylindre), partie immergée teintée */
    var ow = Dc * s, oh = Hc * s, oy = objTop;
    st.geo = {ox:bx, ow:ow, oy:oy, oh:oh};
    g.save(); g.strokeStyle = "#4b5568"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(bx, oy - 6); var hy = yT + Lt + e + 8; if (slack) g.quadraticCurveTo(bx + 12, (oy - 6 + hy) / 2, bx, hy); else g.lineTo(bx, hy); g.stroke(); g.restore();
    cylinder(c, bx, oy, ow, oh, rho > rl);
    if (fa > 0){ g.save(); g.beginPath(); g.rect(bx - ow / 2 - 2, ly, ow + 4, oh + ow); g.clip(); g.fillStyle = liqRGBA(rl, 0.22); g.beginPath(); g.moveTo(bx - ow / 2, oy); g.lineTo(bx - ow / 2, oy + oh); g.ellipse(bx, oy + oh, ow / 2, ow * 0.15, 0, Math.PI, 0, true); g.lineTo(bx + ow / 2, oy); g.closePath(); g.fill(); g.restore(); }
    /* surface, rides, paroi avant */
    g.beginPath(); g.ellipse(bx, ly, bw / 2 - 2, ry * 0.9, 0, 0, PI2); g.fillStyle = alpha(cl[0], 0.55); g.fill(); g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 1; g.stroke();
    if (fa > 0 && fa < 0.999){ for (var w = 1; w <= 2; w++){ var ph = (st.t * 16 + w * 12) % 24, rad = Math.min(ow / 2 + ph, bw / 2 - 3); g.strokeStyle = "rgba(255,255,255," + (0.6 - ph / 40) + ")"; g.beginPath(); g.ellipse(bx, ly, rad, rad * 0.12, 0, 0, PI2); g.stroke(); } }
    g.strokeStyle = "rgba(70,86,108,.8)"; g.lineWidth = 1.8; g.beginPath(); g.moveTo(lx, bTop); g.lineTo(lx, benchY - ry); g.ellipse(bx, benchY - ry, bw / 2, ry, 0, Math.PI, 0, true); g.lineTo(lx + bw, bTop); g.stroke();
    g.lineWidth = 1.3; g.beginPath(); g.ellipse(bx, bTop, bw / 2, ry, 0, 0, PI2); g.stroke();
    g.fillStyle = lg(g, lx + 4, 0, lx + 14, 0, [[0, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,.7)"], [1, "rgba(255,255,255,0)"]]); g.fillRect(lx + 4, bTop + 10, 10, bh - 30);
    /* graduations (mL) côté gauche, à l'intérieur */
    g.strokeStyle = "rgba(30,45,65,.7)"; g.lineWidth = 0.8;
    for (var mL = 500; mL <= 2000; mL += 100){ var gy = Y(mL / AB), big = mL % 500 === 0; g.beginPath(); g.moveTo(lx + 1, gy); g.lineTo(lx + (big ? 11 : 6), gy); g.stroke(); if (big) TX(c, F(mL, 0), lx - 6, gy, {size:12, color:INK, weight:800, align:"right"}); }
    TX(c, "mL", lx - 6, Y(2000 / AB) - 16, {size:12, color:INK, weight:800, align:"right"});
    dyna(c, bx, yT, Lt, tw, e, rg[0], rg[1]);
    TX(c, F(Tr, 2) + " N", bx + tw / 2 + 8, yT + 12 + e, {size:fs, color:P.violet, weight:900, align:"left", bg:"rgba(255,255,255,.94)"});
    /* forces sur l'objet : même échelle ; étiquettes dans une colonne à droite du bécher */
    var cyFull = Y((V0 + V) / AB - Hc / 2), kf = Math.min(H * 0.18 / Math.max(Pw, PiFull, 0.01), (benchY - 10 - cyFull) / Math.max(Pw, 0.01)), ocy = oy + oh / 2;
    farrow(c, bx + 2, ocy, bx + 2, ocy + Pw * kf, P.red, 4, true);
    if (Pi > 0.004) farrow(c, bx - 7, ocy, bx - 7, ocy - Pi * kf, P.green, 4, true);
    if (Tn > 0.004) farrow(c, bx + 7, oy - 6, bx + 7, oy - 6 - Tn * kf, P.violet, 3.6, true);
    disc(g, bx, ocy, 3.2, INK);
    var colX = lx + bw + 12, labs = [];
    labs.push({y:ocy + Pw * kf, ty:ocy + Pw * kf, x:bx + 2, s:"P = " + F(Pr, 2) + " N", col:P.red});
    if (Pi > 0.004) labs.push({y:ocy - Pi * kf, ty:ocy - Pi * kf, x:bx - 7, s:"Π = " + F(Pir, 2) + " N", col:P.green});
    if (Tn > 0.004) labs.push({y:oy - 6 - Tn * kf, ty:oy - 6 - Tn * kf, x:bx + 7, s:"T = " + F(Tr, 2) + " N", col:P.violet});
    labs.sort(function(a2, b2){ return a2.y - b2.y; });
    for (i = 1; i < labs.length; i++) if (labs[i].y < labs[i - 1].y + 36) labs[i].y = labs[i - 1].y + 36;
    var over = labs.length ? labs[labs.length - 1].y - (benchY - 12) : 0; if (over > 0) labs.forEach(function(L){ L.y -= over; });
    labs.forEach(function(L){ TX(c, L.s, colX, L.y, {size:fs, color:L.col, weight:800, align:"left", bg:"rgba(255,255,255,.94)"}); });
    if (!st.drag) grip(c, bx + ow / 2 + 14, oy + oh * 0.3, P.violet, st.t);
    var verd = neutral ? "reste entre deux eaux" : floats ? "flotte" : "coule";
    ro.set(0, F(rho, 2) + " g/cm³"); ro.set(1, F(Pir, 2) + " N"); ro.set(2, F(Tr, 2) + " N"); ro.set(3, verd);
    nt.set("Π = ρ<sub>liquide</sub>·V<sub>immergé</sub>·g = " + F(rl * 1000, 0) + " kg/m³ × " + vd + "·10⁻⁶ m³ × 9,8 = <b>" + F(Pir, 2) + " N</b> ; lecture = P − Π = " + F(Pr, 2) + " − " + F(Pir, 2) + " = <b>" + F(Tr, 2) + " N</b>" + (slack ? " (le fil est détendu : l'objet flotte, immergé à " + F(feq * 100, 0) + " %)" : "") + ". "
      + (neutral ? "ρ objet = ρ liquide : lâché, il resterait <b>entre deux eaux</b>." : floats ? "ρ objet = " + F(rho, 2) + " &lt; ρ liquide = " + F(rl, 2) + " : lâché, il <b>flotterait</b>." : "ρ objet = " + F(rho, 2) + " &gt; ρ liquide = " + F(rl, 2) + " : même entièrement immergé, Π = " + F(rnd(PiFull, 2), 2) + " N &lt; P ; lâché, il <b>coulerait</b>. Ici, le fil le retient."), "ok");
  });
};
})());

/* ---------- 2 · Bateau en pâte à modeler ---------- */
/* Modèle : 100 g de pâte (1,6 g/cm³ → 62,5 cm³). Coque = pavé à base carrée L×L, bords de hauteur H, parois fines.
   Elle flotte si le tirant d'eau d = M/(ρ·L²) ne dépasse pas H. Décor : cuve à débordement + éprouvette graduée. */
function poly(g,pts){ g.beginPath(); pts.forEach(function(p,i){ if(i) g.lineTo(p[0],p[1]); else g.moveTo(p[0],p[1]); }); g.closePath(); }
function pateGrad(g,x0,y0,x1,y1){ var gr=g.createLinearGradient(x0,y0,x1,y1); gr.addColorStop(0,"#f2b47a"); gr.addColorStop(0.55,"#dc8c48"); gr.addColorStop(1,"#b3672c"); return gr; }
function pateBall(c,x,y,r,sq){ var g=c.ctx; sq=sq||1; g.save(); g.translate(x,y); g.scale(1/sq,sq);
  var gr=g.createRadialGradient(-r*0.35,-r*0.4,r*0.1,0,0,r*1.05); gr.addColorStop(0,"#fbd2a6"); gr.addColorStop(0.35,"#e3954f"); gr.addColorStop(1,"#a65a22");
  g.fillStyle=gr; g.beginPath(); g.arc(0,0,r,0,PI2); g.fill(); g.strokeStyle="#8a4a1a"; g.lineWidth=1.4; g.stroke();
  g.strokeStyle="rgba(120,58,18,.28)"; g.lineWidth=1.1; [[0.2,-0.1,0.45,2.2,3.4],[-0.25,0.3,0.3,4.6,5.9],[0.3,0.35,0.22,0.4,1.9]].forEach(function(q){ for(var j=0;j<3;j++){ g.beginPath(); g.arc(q[0]*r,q[1]*r,q[2]*r*(0.55+0.22*j),q[3],q[4]); g.stroke(); } });
  g.restore(); }
/* coque en coupe (paroi avant enlevée) : xc, yb = milieu et bas de la face avant ; (ox, oy) = profondeur oblique */
function pateHull(c,xc,yb,Lp,Hp,wt,ox,oy,cargo,wet){
  var g=c.ctx, xl=xc-Lp/2, xr=xc+Lp/2, yt=yb-Hp, il=xl+wt, ir=xr-wt, ib=yb-wt, q=Math.min(0.4,wt/Math.max(1,Lp)), bx=ox*(1-q), by=oy*(1-q);
  g.save(); g.lineJoin="round"; g.lineWidth=1.2; g.strokeStyle="#7d4316";
  poly(g,[[il+bx,ib+by],[ir+bx,ib+by],[ir+bx,yt+by],[il+bx,yt+by]]); g.fillStyle=wet?"#9c6236":"#c47a3c"; g.fill();                       /* paroi du fond (intérieur) */
  poly(g,[[il,ib],[ir,ib],[ir+bx,ib+by],[il+bx,ib+by]]); g.fillStyle=wet?"#b77a48":"#eaa86a"; g.fill();                                  /* plancher */
  poly(g,[[il,ib],[il+bx,ib+by],[il+bx,yt+by],[il,yt]]); g.fillStyle=wet?"#ad6f3e":"#dd975a"; g.fill();                                  /* paroi gauche (intérieur) */
  if(cargo>0){ var n=Math.round(cargo/10), per=5, cols=Math.ceil(n/per), dw=Math.min(18,(ir-il-6)/Math.max(cols,1)-3), dh=Math.max(3,Math.min(6.5,(Hp-wt)*0.8/per));
    for(var a=0;a<cols;a++){ var cx0=il+bx*0.5+(ir-il)/2+(a-(cols-1)/2)*(dw+3), cy0=ib+by*0.5;
      for(var b=0;b<Math.min(per,n-a*per);b++){ var yy=cy0-b*dh; g.fillStyle="#b88a2a"; g.beginPath(); g.ellipse(cx0,yy,dw/2,dh*0.45,0,0,PI2); g.fill(); g.fillStyle="#e0b84a"; g.fillRect(cx0-dw/2,yy-dh,dw,dh); g.beginPath(); g.ellipse(cx0,yy-dh,dw/2,dh*0.45,0,0,PI2); g.fillStyle="#f4d77a"; g.fill(); g.strokeStyle="#8a6416"; g.lineWidth=0.8; g.stroke(); } } }
  poly(g,[[xr,yb],[xr+ox,yb+oy],[xr+ox,yt+oy],[xr,yt]]); g.fillStyle=pateGrad(g,xr,0,xr+ox,0); g.fill(); g.fillStyle="rgba(90,40,10,.28)"; g.fill(); g.strokeStyle="#7d4316"; g.lineWidth=1.2; g.stroke();   /* flanc droit extérieur */
  g.fillStyle="#f3b981";
  poly(g,[[xl,yt],[il,yt],[il+ox,yt+oy],[xl+ox,yt+oy]]); g.fill(); g.stroke();                                                         /* rebords */
  poly(g,[[ir,yt],[xr,yt],[xr+ox,yt+oy],[ir+ox,yt+oy]]); g.fill(); g.stroke();
  poly(g,[[il+bx,yt+by],[ir+bx,yt+by],[ir+ox,yt+oy],[il+ox,yt+oy]]); g.fill(); g.stroke();
  poly(g,[[xl,yt],[il,yt],[il,ib],[ir,ib],[ir,yt],[xr,yt],[xr,yb],[xl,yb]]); g.fillStyle=pateGrad(g,0,yt,0,yb); g.fill(); g.strokeStyle="#7d4316"; g.lineWidth=1.6; g.stroke();   /* coupe en U */
  g.strokeStyle="rgba(255,235,210,.35)"; g.lineWidth=1; for(var s=yt+5;s<yb-2;s+=7){ g.beginPath(); g.moveTo(xl+2,s); g.lineTo(il-2,s+2); g.moveTo(ir+2,s); g.lineTo(xr-2,s+2); g.stroke(); }
  g.restore();
  return {xl:xl,xr:xr,yt:yt,il:il,ir:ir,ib:ib,bx:bx,by:by}; }

/* <v8 p3-c10-bateau> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une cuve en verre que l'on tourne ; la même pâte en boule puis en coque, et dessous l'eau déplacée comparée à la masse */
var Q = D.Q, H = 620, PI = Math.PI, GT = 9.81, MP = 100, VP = 62.5, RB = Math.cbrt(VP * 3 / (4 * PI)), BF = 6.5, ZW = .69, HT = .90, LA = "#cf7f4f";   /* 1 unité = 10 cm ; BF : profondeur d'eau en cm */
SFA.sim({
  id:"p3-c10-bateau", ch:"c10", tag:"Pour aller plus loin",
  titre:"100 g de pâte à modeler : boule ou bateau ?",
  resume:"La même pâte, deux formes : la boule coule, la coque flotte. Combien peut-elle porter ?",
  but:"Tire les deux poignées de la coque pour changer sa largeur L et la hauteur H de ses bords. Clique sur la coque pour la charger de 10 g, jusqu'au naufrage. Glisse la maquette pour la tourner.",
  aRetenir:"Un objet flotte s'il peut déplacer une masse d'eau égale à la sienne : la poussée ρ·g·V<sub>immergé</sub> équilibre alors son poids. Une coque creuse déplace beaucoup d'eau pour peu de matière : sa masse volumique moyenne (matière + air) devient inférieure à celle de l'eau. L'eau salée porte davantage que l'eau douce.",
  piege:"Ce n'est pas la matière qui change, mais le volume d'eau déplacé. Une boule de 100 g de pâte (1,6 g/cm³) ne déplace que 62,5 cm³ d'eau, soit 62,5 g : elle coule. Modèle : coque carrée à parois fines, sans chavirage.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29, T0 = 0, mem = {}, orb = Q.orbite(c), G = {}, drag = "", y = 2.78, vy = 0, tw = 99, x0 = null;
    var Ls = k.slider("Côté de la base L", 2, 12, .5, 6, "cm", stop), Hs = k.slider("Hauteur des bords H", 0, 6, .5, 3, "cm", stop), ch = k.slider("Cargaison", 0, 200, 10, 0, "g", stop), lq = k.seg("Liquide", [["1.00", "Eau douce"], ["1.03", "Eau de mer"]], "1.00", stop);
    k.button("Charger 10 g", function(){ charge(); }, true);
    var demo = D.demo(k, function(){ lq.set("1.00"); orb.remet(); drive(0); }), ro = k.readouts(["Masse totale à porter", "Poussée maximale (coque pleine d'air)", "Tirant d'eau", "Franc-bord (bord – eau)"]), nt = D.note(k);
    function stop(){ if (demo.on){ var s = etat(demo.t); y = Math.max(0, s.y); vy = 0; } demo.stop(); }
    function charge(){ stop(); if (+Hs.value === 0) Hs.set(3); ch.set(Math.min(200, +ch.value + 10)); }
    function poids(Lc, Hc, cg){ var r = +lq.value, M = MP + cg, d = M / (r * Lc * Lc), pl = Hc > 0 && Lc * Lc * Hc < VP + 1, fl = Hc > 0 && !pl && d <= Hc + 1e-9; return {M:M, d:d, fl:fl, r:r, pl:pl}; }
    /* démo : tout se déduit de t */
    var Y0 = -1.6;
    function etat(t){ var e = D.ease, u = D.u; if (t < 8.5){ var z = t < .8 ? Y0 : t < 7.9 ? Math.min(BF, t < 1.15 ? Y0 - Y0 * Math.pow((t - .8) / .35, 2) : (t - 1.15) * 6.4) : D.lerp(BF, Y0, e(u(t, 7.9, 8.5))); return {ball:true, y:z, cg:0, L:6, H:3}; }
      if (t < 10){ var q = e(u(t, 8.9, 9.9)); return {ball:t < 8.75, y:Y0, L:D.lerp(4.2, 6, q), H:D.lerp(3.5, 3, q), cg:0, hors:true}; }
      if (t < 15.6){ var a = t - 10.1; return {y:a < 0 ? Y0 : a < .6 ? D.lerp(Y0, 2.78, e(a / .6)) : 2.78 + .28 * Math.exp(-2.2 * (a - .6)) * Math.sin(6 * (a - .6)), L:6, H:3, cg:0}; }
      if (t < 20.3){ var L2 = D.lerp(6, 8, e(u(t, 15.7, 16.8))), cg = D.clamp(Math.floor((t - 17.1) / .27) + 1, 0, 9) * 10; return {y:(MP + cg) / (L2 * L2), L:L2, H:3, cg:cg, doux:true}; }
      if (t < 24.6) return {y:Math.min(BF, 3 + Math.pow(Math.max(0, t - 20.5), 1.4) * 3.4), L:8, H:3, cg:100, wet:true}; return {y:2.78 + .05 * Math.sin(T0 * 2), L:6, H:3, cg:0}; }
    function drive(t){ var s = etat(t), Lr = Math.round(s.L * 2) / 2; if (s.ball || s.hors) Lr = 6; var Hr = s.ball ? 0 : 3; if (+Ls.value !== Lr) Ls.set(Lr); if (+Hs.value !== Hr) Hs.set(Hr); if (+ch.value !== s.cg) ch.set(s.cg); }
    var TI = [[0, "Comment faire flotter cette pâte ?"], [3.3, [["La boule "], ["coule", "#c22f2f"]], ["100 g de pâte, mais 62,5 g d'eau déplacée"]], [7.9, "Même pâte, autre forme"], [11.2, [["Le bateau "], ["flotte", "#0f7a5c"]], ["il déplace 100 g d'eau : autant que sa masse", "il déplace 100 g d'eau, comme sa masse"]],
      [15.6, [["Plus large, "], ["il porte plus", "#0f7a5c"]], ["8 cm de côté : 90 g de cargaison"]], [20.3, [["10 g de trop : "], ["il coule", "#c22f2f"]], ["200 g à porter, la coque déplace 192 g d'eau au plus", "la coque déplace 192 g d'eau au plus"]], [24.6, [["Flotter, "], ["c'est déplacer assez d'eau", "#1a5fa8"]], ["autant de grammes d'eau que la masse du bateau", "autant d'eau que la masse du bateau"]]];
    c.pointer(function(type, q){ var p = V.pt(q), z = ""; if (!demo.on){ if (G.hH && Math.hypot(p.x - G.hH[0], p.y - G.hH[1]) < 26) z = "H"; else if (G.hL && Math.hypot(p.x - G.hL[0], p.y - G.hL[1]) < 26) z = "L"; } if (!z && G.box && D.inBox(G.box, p, 0)) z = "b"; if (orb.geste(type, p, z || p.y > 452)) return;
      if (type === "move"){ c.cv.style.cursor = z === "H" ? "ns-resize" : z === "L" ? "ew-resize" : z ? "pointer" : p.y < 452 ? "grab" : "default"; return; } if (type === "down"){ drag = z; x0 = {y:p.y, H:+Hs.value}; if (z === "b"){ if (demo.on || +Hs.value > 0) charge(); } }
      if (type === "drag" && drag === "H"){ Hs.set(D.clamp(Math.round((x0.H + (x0.y - p.y) / (G.vz * .1)) * 2) / 2, 0, 6)); } if (type === "drag" && drag === "L"){ Ls.set(D.clamp(Math.round(Math.abs(p.x - G.cx) / G.kL * 2) / 2, 2, 12)); } if (type === "up") drag = ""; });
    var A1 = .75, B1 = .65;
    function decor(x, Y){ var n = Y.n; Y.socle(x, -A1 - .05, A1 + .05, -B1 - .05, B1 + .05, {sol:"parquet"}); Y.boite(x, -A1 - .02, -B1 - .02, 0, 2 * A1 + .04, 2 * B1 + .04, .03, n ? "#4d6a93" : "#a9bfd6"); var g = n ? "rgba(140,180,230,.13)" : "rgba(255,255,255,.50)"; Y.poly(x, [[-A1, -B1, .03], [A1, -B1, .03], [A1, -B1, HT], [-A1, -B1, HT]], g, 1); Y.poly(x, [[-A1, -B1, .03], [-A1, B1, .03], [-A1, B1, HT], [-A1, -B1, HT]], g, .8);
      Y.poly(x, [[-A1, -B1, .03], [A1, -B1, .03], [A1, B1, .03], [-A1, B1, .03]], n ? "#1d3a5e" : "#8cc3ea"); Y.poly(x, [[-A1, -B1, .03], [A1, -B1, .03], [A1, -B1, ZW], [-A1, -B1, ZW]], n ? "#24507f" : "#a9d6f5"); Y.poly(x, [[-A1, -B1, .03], [-A1, B1, .03], [-A1, B1, ZW], [-A1, -B1, ZW]], n ? "#1f4670" : "#97caef"); }
    /* coque : base L × L (cm), bords H, fond à la hauteur z ; zc = ne dessiner que ce qui dépasse zc */
    function coque(x, Y, L, Hc, z, cg, zc, mouille){ var l = L / 20, h = Hc / 10, e = D.clamp(VP / (L * L + 4 * L * Hc) / 10, .02, l * .7), b = zc == null ? z : Math.max(z, zc), K = [D.shade(LA, .24), D.shade(LA, -.08), D.shade(LA, -.25)], t = z + h; if (t < b) return;
      Y.poly(x, [[-l, l, b], [l, l, b], [l, l, t], [-l, l, t]], K[1]); Y.poly(x, [[l, -l, b], [l, l, b], [l, l, t], [l, -l, t]], K[2]);
      var i = l - e; Y.poly(x, [[-l, -l, t], [l, -l, t], [l, l, t], [-l, l, t]], K[0]); x.save(); x.beginPath(); [[-i, -i], [i, -i], [i, i], [-i, i]].forEach(function(p, j){ var q = Y.I(p[0], p[1], t); x[j ? "lineTo" : "moveTo"](q[0], q[1]); }); x.closePath(); x.clip(); var zf = z + Math.min(e, h * .6);
      Y.poly(x, [[-i, -i, zf], [i, -i, zf], [i, i, zf], [-i, i, zf]], D.shade(LA, -.02)); Y.poly(x, [[-i, -i, zf], [i, -i, zf], [i, -i, t], [-i, -i, t]], D.shade(LA, -.20)); Y.poly(x, [[-i, -i, zf], [-i, i, zf], [-i, i, t], [-i, -i, t]], D.shade(LA, -.36)); x.restore();
      /* cargaison : cylindres de laiton de 10 g */
      var n = Math.round(cg / 10), rr = .052, m = Math.max(1, Math.min(Math.ceil(Math.sqrt(n)), Math.floor((2 * i) / (rr * 2.25)))), pas = Math.min(.17, 2 * i / m), o = [], j; for (j = 0; j < n; j++){ var et = Math.floor(j / (m * m)), r = j % (m * m), a = (r % m - (m - 1) / 2) * pas, d = (Math.floor(r / m) - (m - 1) / 2) * pas; o.push([a, d, et]); } o.sort(function(p, q){ return p[2] - q[2] || Y.prof(p[0], p[1]) - Y.prof(q[0], q[1]); }); o.forEach(function(p){ Y.cyl(x, p[0], p[1], zf + p[2] * .125, Math.min(rr, pas * .48), .12, "#d2a53f"); }); 
      if (mouille && !n) return; }
    function eau(x, Y, al){ var n = Y.n; Y.poly(x, [[-A1, B1, .03], [A1, B1, .03], [A1, B1, ZW], [-A1, B1, ZW]], n ? "#2f6fb0" : "#4aa3e0", .34 * al); Y.poly(x, [[A1, -B1, .03], [A1, B1, .03], [A1, B1, ZW], [A1, -B1, ZW]], n ? "#245a93" : "#2f86cc", .40 * al); Y.poly(x, [[-A1, -B1, ZW], [A1, -B1, ZW], [A1, B1, ZW], [-A1, B1, ZW]], n ? "#5b9bd6" : "#c4e5fb", .36 * al); }
    function onde(x, Y, r, a){ x.save(); x.globalAlpha *= a; x.strokeStyle = "#ffffff"; x.lineWidth = 2; var p = Y.I(0, 0, ZW); x.beginPath(); x.ellipse(p[0], p[1], r * Y.rx, r * Y.ry, 0, 0, 7); x.stroke(); x.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 430, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), s, i;
      if (on) s = etat(t); else { var Lc0 = +Ls.value, Hc0 = +Hs.value, pd = poids(Lc0, Hc0, +ch.value); s = {ball:Hc0 === 0, L:Lc0, H:Hc0, cg:Hc0 === 0 ? 0 : +ch.value, y:y, wet:!pd.fl}; }
      var P = poids(s.L, s.H, s.cg), r = P.r, M = P.M, z = ZW - s.y / 10, flo = !s.ball && !s.wet && !s.hors, cap = r * s.L * s.L * s.H, vd = s.ball ? r * (s.y <= 0 ? 0 : s.y >= 2 * RB ? VP : PI * s.y * s.y * (3 * RB - s.y) / 3) : s.hors ? 0 : s.wet ? (P.pl ? r * Math.min(VP, VP * s.y / s.H) : s.y > BF - .15 ? r * (VP + s.cg / 8.4) : s.y < s.H ? r * s.L * s.L * s.y : s.y < s.H + .6 ? cap : r * (VP + s.cg / 8.4)) : r * s.L * s.L * D.clamp(s.y, 0, s.H); if (flo && on && Math.abs(s.y - P.d) < .32) vd = M; if (s.ball && !on) M = MP + s.cg;
      Q.fond(ctx, c.W, c.H); var n1 = function(v){ return D.nz(v, 1); };
      if (on) Q.head(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + .3) : 1); else Q.head(ctx, W, s.ball ? [["La boule "], ["coule", "#c22f2f"]] : P.fl ? [["Le bateau "], ["flotte", "#0f7a5c"]] : [[P.pl ? "Trop petit : " : "Trop lourd : "], ["il coule", "#c22f2f"]], s.ball ? [n1(M) + " g à porter, " + n1(r * (VP + s.cg / 8.4)) + " g d'eau déplacée"] : P.fl ? ["il déplace " + n1(M) + " g d'eau ; encore " + D.fx(Math.floor(cap - M + 1e-6), 0) + " g de marge", "encore " + D.fx(Math.floor(cap - M + 1e-6), 0) + " g de marge"] : P.pl ? ["pas de creux : 62,5 cm³ de pâte en un bloc plein", "pas de creux : un bloc plein"] : [n1(M) + " g à porter, la coque déplace " + n1(cap) + " g d'eau au plus", n1(M) + " g à porter, " + n1(cap) + " g d'eau au plus"]);
      var SS = Math.min((W - 6) / 2.60, 148), CY = mob ? 318 : 320, bo = [[-A1 - .05, -B1 - .05, HT], [A1 + .05, -B1 - .05, HT], [-A1 - .05, B1 + .05, HT], [A1 + .05, -B1 - .05, -.3], [-A1 - .05, B1 + .05, -.3], [A1 + .05, B1 + .05, -.3], [0, 0, 1.34]], Y = Q.cadre(SS, W / 2, CY, dk, orb, bo, W, 82, 452), I = Y.I;
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ decor(x, Y); });
        /* ombre au fond, objet, eau par-dessus */
        var om = D.clamp(1 - (BF - s.y) / 12, .25, 1); Y.disque(ctx, .04, .04, .035, s.ball ? .25 : s.L / 20 * 1.15, "#0a2442", .28 * om); var fond = s.ball ? Math.max(z, .035) : Math.max(z, .035), cz = fond + RB / 10;
        function boule(){ var p = I(0, 0, cz), R = RB / 10 * 1.2247 * SS * (Y.rx / (1.2247 * SS)); D.disc(ctx, p[0], p[1], R, D.rad(ctx, p[0] - R * .35, p[1] - R * .42, R * .05, R * 1.35, [[0, D.shade(LA, .55)], [.35, D.shade(LA, .10)], [1, D.shade(LA, -.42)]])); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.ellipse(p[0] - R * .36, p[1] - R * .46, R * .20, R * .11, -.6, 0, 7); ctx.fill(); }
        var dehors = fond >= ZW - .001; if (!dehors){ if (s.ball) boule(); else coque(ctx, Y, s.L, s.H, fond, s.cg, null); }
        /* bulles : pendant la chute et juste après */
        var tb = on ? (s.ball ? t - 1.2 : s.wet ? t - 20.6 : 99) : tw; if (tb > 0 && tb < 4) for (i = 0; i < 16; i++){ var u = (T0 * .55 + i * .137) % 1, g = i * 2.4, rb = s.ball ? .2 : s.L / 24, zb = fond + .1 + u * (ZW - fond - .1); if (zb < ZW){ var q = I(Math.cos(g) * rb * (.5 + .5 * (i % 3) / 2), Math.sin(g) * rb, zb); ctx.save(); ctx.globalAlpha = Math.min(1, (4 - tb)) * .9; ctx.strokeStyle = "#ffffff"; ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(q[0], q[1], 2 + (i % 4) * .9, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); } }
        eau(ctx, Y, 1); for (i = 0; i < 5; i++){ var a = -A1 + .14 + ((i * .37 + T0 * .03) % 1) * (2 * A1 - .34), b = -B1 + .14 + ((i * .61) % 1) * (2 * B1 - .28), p1 = I(a, b, ZW), p2 = I(a + .12, b, ZW); D.line(ctx, [p1, p2], "rgba(255,255,255,.75)", 1.6); }
        /* volume d'eau déplacée, souligné */
        if (flo && s.y > .1){ var l = s.L / 20, zb2 = fond; [[[-l, l, ZW], [-l, l, zb2], [l, l, zb2], [l, -l, zb2], [l, -l, ZW]], [[l, l, zb2], [l, l, ZW]]].forEach(function(E){ D.line(ctx, E.map(function(p){ return I(p[0], p[1], p[2]); }), dk ? "#cfe6ff" : "#0b4fb3", 2, [6, 4]); }); coque(ctx, Y, s.L, s.H, fond, s.cg, ZW); if (s.y > s.H * .98){ } }
        if (dehors){ if (s.ball) boule(); else coque(ctx, Y, s.L, s.H, fond, s.cg, null); } else if (s.wet && fond + s.H / 10 > ZW) coque(ctx, Y, s.L, s.H, fond, s.cg, ZW);
        if (s.ball && !dehors && cz + RB / 10 > ZW){ ctx.save(); ctx.beginPath(); var pw = I(0, 0, ZW); ctx.rect(0, 0, W, pw[1]); ctx.clip(); boule(); ctx.restore(); }
        var te = on ? (t < 8 ? t - 1.15 : t < 15 ? t - 10.5 : t < 24 ? t - 20.8 : 9) : 9; if (te > 0 && te < 1.6){ onde(ctx, Y, .28 + te * .25, .8 * (1 - te / 1.6)); if (te > .25) onde(ctx, Y, .2 + te * .2, .6 * (1 - te / 1.6)); }
        /* verre avant : arêtes et reflets */
        var ga = dk ? "rgba(200,222,250,.85)" : "rgba(60,100,145,.8)", L3 = function(a, w, co){ D.line(ctx, a.map(function(p){ return I(p[0], p[1], p[2]); }), co || ga, w); }; L3([[-A1, -B1, HT], [A1, -B1, HT], [A1, B1, HT], [-A1, B1, HT], [-A1, -B1, HT]], 2.6); [[A1, -B1], [A1, B1], [-A1, B1]].forEach(function(p){ L3([[p[0], p[1], .03], [p[0], p[1], HT]], 2.2); }); L3([[-A1, B1, ZW], [A1, B1, ZW], [A1, -B1, ZW]], 1.6, "rgba(255,255,255,.9)"); L3([[-A1 + .10, B1, .12], [-A1 + .10, B1, .84]], 4, "rgba(255,255,255,.42)"); L3([[A1, -B1 + .12, .2], [A1, -B1 + .12, .84]], 3, "rgba(255,255,255,.35)"); });
      /* étiquettes : la masse, l'eau déplacée */
      var l2 = s.ball ? RB / 10 : s.L / 20, zt = s.ball ? Math.max(z, .035) + RB / 5 : Math.max(z, .035) + s.H / 10, pb = I(0, 0, Math.max(z, .035) + RB / 10), pm = s.ball ? [pb[0] - RB / 10 * Y.rx * .8, pb[1] - RB / 10 * Y.rx * .55] : I(-l2 * .9, l2 * .2, zt), pe = s.ball ? I(l2 * .8, -l2 * .2, Math.min(ZW, zt) - .2) : I(l2, -l2 * .3, Math.max(z, .035) + Math.min(s.H / 10, Math.max(.05, s.y / 10)) * .4), fs = mob ? 14 : 15.5;
      Q.tag(ctx, mob ? 62 : W / 2 - SS * 1.30, Math.max(100, D.clamp(pm[1] - 46, 104, 230)), [[s.cg ? "bateau chargé" : s.ball ? "boule" : "bateau", "#8f4a22", 13], [n1(M) + " g", "#8f4a22", fs]], pm[0], pm[1] - 2, W);
      var vis = on ? (t > 1.3 && t < 8 || t > 11 && t < 24.3 || t > 24.8) : true; if (vis && !(s.y <= 0)) Q.tag(ctx, mob ? W - 62 : W / 2 + SS * 1.34, D.clamp(pe[1] + 62, 250, 352), [["eau déplacée", "#1a5fa8", 13], [n1(vd) + " g", "#1a5fa8", fs]], pe[0], pe[1], W);
      /* poignées */
      G.hH = G.hL = null; var ic = I(0, 0, zt); G.cx = ic[0]; G.vz = Y.vz; G.kL = Math.abs(I(.05, -.05, 0)[0] - I(0, 0, 0)[0]); G.box = [I(-l2, l2, 0)[0], ic[1] - 26, I(l2, -l2, 0)[0], I(l2, l2, Math.max(z, .035))[1]];
      if (!on){ G.hH = I(l2, l2, zt); if (s.ball) G.hH = [ic[0], ic[1] - 12]; else G.hL = I(l2, -l2, zt); [["#1f7a4d", G.hH, "H"], ["#1f7a4d", G.hL, "L"]].forEach(function(a, j){ if (!a[1]) return; D.appel(ctx, a[1][0], a[1][1], 9, a[0], T0 + j * .5); D.dot(ctx, a[1][0], a[1][1], a[0], 8); D.T(ctx, a[2], a[1][0] + (j ? 15 : 0), a[1][1] + (j ? -12 : 20), {s:15, w:800, c:"#1f7a4d", halo:true}); }); }
      if (!SFA.studio) orb.conseil(ctx, W - 92, 438, T0);
      /* carte : masse à porter contre eau déplacée */
      var x1 = 14, yc = 460, w1 = W - 28, h1 = H - yc - 12; Q.carte(ctx, x1, yc, w1, h1); var mxs = Math.max(M, 0) > 200 ? 330 : 220, bx = x1 + 14, bw = w1 - 28, X = function(g){ return bx + bw * Math.min(1, g / mxs); }, ya = yc + 42, yd = yc + 95, ok = vd >= M - .05;
      D.T(ctx, "masse à porter", bx, yc + 18, {s:14, w:800, a:"left", c:"#8f4a22"}); D.T(ctx, n1(M) + " g", bx + bw, yc + 18, {s:15, w:800, a:"right", c:"#8f4a22"}); D.T(ctx, "eau déplacée", bx, yc + 73, {s:14, w:800, a:"left", c:"#1a5fa8"}); D.T(ctx, n1(vd) + " g" + (ok ? " : assez" : ""), bx + bw, yc + 73, {s:15, w:800, a:"right", c:ok ? "#1f7a4d" : "#1a5fa8"});
      D.raw(ctx, function(){ [[ya, M, LA], [yd, vd, "#2f86cc"]].forEach(function(a, j){ D.rr(ctx, bx, a[0] - 9, bw, 18, 6); ctx.fillStyle = dk ? "#0f1a2c" : "#e6ebf2"; ctx.fill(); if (j && !s.ball && !P.pl && !(on && s.hors)){ D.rr(ctx, bx, a[0] - 9, Math.max(6, X(cap) - bx), 18, 6); ctx.fillStyle = dk ? "#24466e" : "#c2def5"; ctx.fill(); } if (a[1] > .5){ D.rr(ctx, bx, a[0] - 9, Math.max(8, X(a[1]) - bx), 18, 6); ctx.fillStyle = a[2]; ctx.fill(); } if (!j && s.cg){ ctx.fillStyle = "#d2a53f"; ctx.fillRect(X(MP), a[0] - 9, Math.max(0, X(M) - X(MP) - 3), 18); } }); });
      [ya, yd].forEach(function(q){ D.line(ctx, [[X(M), q - 13], [X(M), q + 13]], "#1f7a4d", 2.6); }); if (!s.ball && !P.pl && !(on && s.hors)) D.T(ctx, "la coque peut en déplacer " + n1(cap) + " g", bx, yd + 25, {s:13, w:700, a:"left", c:D.MUT}); else D.T(ctx, "62,5 cm³ de pâte : 62,5 cm³ d'eau déplacée", bx, yd + 25, {s:13, w:700, a:"left", c:D.MUT}); V.end();
      var fb = s.H - P.d; ro.set(0, n1(M) + " g (" + D.fx(M * GT / 1000, 2) + " N)"); ro.set(1, s.ball || P.pl ? "pas de creux" : D.fx(cap * GT / 1000, 2) + " N"); var ho = on && (s.hors || t < 3.3); ro.set(2, ho ? "?" : s.ball ? "—" : P.fl ? D.fx(P.d, 2) + " cm" : "il coule"); ro.set(3, ho ? "?" : s.ball ? "—" : P.fl ? D.fx(fb, 2) + " cm" : "l'eau entre");
      var e = VP / (s.L * s.L + 4 * s.L * s.H) * 10; nt(ho ? (s.hors ? "On modèle une coque creuse : toujours 100 g de pâte, mais avec des bords." : "On lâche la boule dans l'eau.") : s.ball ? "Sans bords, la pâte ne déplace que son propre volume : 62,5 cm³, soit " + n1(VP * r) + " g d'eau pour " + n1(M) + " g. Elle coule. Relève les bords !" + (!on && +ch.value ? " (Une boule ne porte pas de cargaison.)" : "") : P.pl ? "Une coque de L²·H = " + n1(s.L * s.L * s.H) + " cm³ est trop petite pour 62,5 cm³ de pâte : il n'y a pas de creux, donc pas d'air. C'est un bloc plein, il coule comme la boule." : P.fl ? "La coque s'enfonce de M / (ρ·L²) = " + n1(M) + " / (" + D.nz(r, 2) + " × " + n1(s.L) + "²) ≈ " + D.fx(P.d, 2) + " cm : elle déplace alors " + n1(M) + " g d'eau. Parois de " + D.fx(e, 1) + " mm." : "Pour flotter, il faudrait déplacer " + n1(M) + " g de liquide. La coque s'arrête à ρ·L²·H = " + n1(cap) + " g : l'eau passe par-dessus les bords. Agrandis la coque ou décharge.", ho || s.ball || P.fl ? "" : "warn"); }
    function bouge(dt){ var P = poids(+Ls.value, +Hs.value, +ch.value), b = +Hs.value === 0, fl = !b && P.fl, n; dt = Math.min(dt, .05); if (fl){ tw = 99; for (n = 0; n < 2; n++){ vy += ((P.d - y) * 46 - vy * 6) * dt / 2; y += vy * dt / 2; } y = Math.min(y, +Hs.value * .995); } else { if (tw > 90) tw = y < BF - .2 ? 0 : 5; vy = 0; if (y < BF) y = Math.min(BF, y + 4.6 * dt); tw += dt; } }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else bouge(dt); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c10-bateau> */
/* ---------- 3 · Ludion ---------- */
/* <v8 p3-c10-ludion> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la bouteille au trait, le ludion agrandi avec ses deux forces, et l'inégalité entre poids et poussée qui bascule */
var M = D.M, H = 620, GT = 9.81, VG = 0.40, MG = 0.90, VC = 1.00, VA0 = 0.62, PA = 101.3, FON = 0.20;
/* pression de la main (kPa) et profondeur y (m) : volume d'air, poids et poussée en mN */
function etat(dp, y){ var va = Math.min(VC, VA0 * PA / (PA + dp + 9.81 * y)), vw = VC - va; return {va:va, vw:vw, P:(MG + vw) * GT, A:(VG + VC) * GT}; }
function pas(dp, y, dt){ var r = etat(dp, y); return D.clamp(y + D.clamp((r.P - r.A) * 0.1, -0.12, 0.12) * dt, 0, FON); }
SFA.sim({
  id:"p3-c10-ludion", ch:"c10", tag:"Pour aller plus loin",
  titre:"Le ludion : presser la bouteille, plonger le plongeur",
  resume:"En pressant la bouteille, on comprime l'air du ludion : de l'eau y entre, il devient plus lourd et il plonge.",
  but:"Appuie sur la bouteille et garde le doigt dessus : le ludion plonge. Relâche : il remonte. Avec la réglette, cherche la pression qui le garde immobile.",
  aRetenir:"Le ludion est une petite pipette qui contient de l'air et un peu d'eau. En pressant la bouteille, on augmente la pression dans l'eau, qui comprime l'air : de l'eau entre dans la pipette. Le ludion (eau comprise) devient plus lourd alors que son volume extérieur, donc la poussée (constante ici, 13,7 mN), ne change pas : il coule. On relâche : l'air se détend, chasse l'eau, et il remonte. Un sous-marin plonge de la même façon, en remplissant d'eau ses réservoirs.",
  piege:"La poussée d'Archimède ne vient pas de l'air de la bouteille, mais du volume d'eau déplacé par la pipette (verre, air et eau qu'elle contient). Une fois descendu un peu, le ludion s'enfonce de plus en plus facilement : la pression augmente avec la profondeur et comprime encore l'air. (Modèle simplifié, valeurs d'exemple, température constante. Les 13,7 mN valent pour un ludion entièrement sous l'eau ; quand il flotte en haut, il émerge un peu et la poussée égale son poids.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, y = 0, G = null, tient = false, tab = [];
    var dp = k.slider("Pression de la main (en plus)", 0, 60, 2, 0, "kPa", stop); k.button("Replacer le ludion en haut", function(){ stop(); y = 0; }); k.button("Presser à 50 kPa", function(){ stop(); dp.set(50); }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Volume d'air dans la pipette", "Poids du ludion", "Poussée d'Archimède", "Bilan"]), nt = D.note(k), pr = 0;
    function stop(){ demo.stop(); pr = +dp.value; }
    /* démo : la pression suit un horaire, la profondeur est intégrée une fois pour toutes */
    var HO = [[0.4, 0], [0.9, 50], [3.2, 50], [3.5, 0], [7.9, 0], [9.4, 22], [14.7, 22], [15.2, 50], [20.4, 50], [20.8, 0], [22.9, 0], [23.3, 50], [24.9, 50], [25.2, 0]];
    function pd(t){ if (t <= HO[0][0]) return 0; for (var i = 1; i < HO.length; i++) if (t < HO[i][0]) return D.lerp(HO[i - 1][1], HO[i][1], D.ease(D.u(t, HO[i - 1][0], HO[i][0]))); return 0; }
    (function(){ var z = 0, t; for (t = 0; t <= TF + 0.05; t += 0.02){ tab.push(z); z = pas(pd(t), z, 0.02); } })();
    function drive(t){ pr = pd(t); var i = Math.min(tab.length - 2, Math.floor(t / 0.02)); y = D.lerp(tab[i], tab[i + 1], t / 0.02 - i); var a = Math.round(pr / 2) * 2; if (+dp.value !== a) dp.set(a); }
    /* poids et poussée s'écrivent en mots ; les symboles et les mN n'arrivent qu'à « Trop lourd » (instant TS) */
    var TS = 15.2, TI = [[0, "Pourquoi le ludion plonge-t-il quand on presse ?"], [3.2, [["On relâche : "], ["il remonte", "BL"]], ["l'eau le pousse plus fort que son poids"]], [7.9, "On presse un peu"], [10, [["De l'air comprimé, "], ["de l'eau en plus", "OR"]], ["l'eau entre par le bas : le ludion s'alourdit", "l'eau entre : le ludion s'alourdit"]],
      [TS, [["Trop lourd : "], ["il plonge", "OR"]], ["poids 14,6 mN, poussée 13,7 mN"]], [20.3, [["Il prend de l'eau, "], ["son poids change", "OR"]], ["pressé il plonge, relâché il remonte ; la poussée reste la même", "pressé il plonge, relâché il remonte"]]];
    c.pointer(function(type, q){ var p = V.pt(q), g = G, d = g && p.x > g[0] - 30 && p.x < g[1] + 22 && p.y > g[2] && p.y < g[3] + 12; if (type === "move"){ c.cv.style.cursor = d ? "pointer" : "default"; return; } if (type === "down" && d){ demo.stop(); tient = true; dp.set(50); pr = 50; } if (type === "up" && tient){ tient = false; dp.set(0); pr = 0; } });
    /* ludion : pipette ouverte en bas, centrée en (x, y), de hauteur h ; fa = part d'air */
    function corps(z, x, y, h, e){ var w = h * .21 - e, n = h * .065 - e * .6, t = y - h / 2 + e, b = y + h / 2; z.moveTo(x - n, b); z.lineTo(x - n, y + h * .37); z.bezierCurveTo(x - n, y + h * .31, x - w, y + h * .33, x - w, y + h * .22); z.lineTo(x - w, t + w); z.arc(x, t + w, w, Math.PI, 0); z.lineTo(x + w, y + h * .22); z.bezierCurveTo(x + w, y + h * .33, x + n, y + h * .31, x + n, y + h * .37); z.lineTo(x + n, b); }
    function niveau(y, h, fa){ return y - h / 2 + h * (.035 + .80 * fa); }
    function ludion(ctx, x, y, h, fa, gros){ var e = gros ? 6 : 2.4, yl = niveau(y, h, fa), i; M.zone(ctx, function(z){ corps(z, x, y, h, 0); z.closePath(); }, "FD", 1); ctx.save(); ctx.beginPath(); corps(ctx, x, y, h, e); ctx.closePath(); ctx.clip(); M.zone(ctx, function(z){ z.rect(x - h, yl, 2 * h, h); }, "BL", gros ? .26 : .5); M.zone(ctx, function(z){ z.rect(x - h, y - h, 2 * h, yl - y + h); }, "VE", gros ? .07 : .14); M.line(ctx, [[x - h, yl], [x + h, yl]], "BL", gros ? 2 : 1.4);
      if (gros) for (i = 0; i < 20; i++){ var u = ((i * .618) % 1 - .5) * .32 * h + Math.sin(T0 * 2.1 + i * 1.9) * 4, v = y - h / 2 + e + 7 + (yl - y + h / 2 - e - 13) * ((i * .4142 + .1) % 1) + Math.cos(T0 * 1.8 + i * 2.7) * 3; M.zone(ctx, function(z){ z.arc(u + x, v, 2.5, 0, 7); }, "VE", 1); } ctx.restore();
      D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = gros ? 2.3 : 1.8; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.beginPath(); corps(ctx, x, y, h, 0); ctx.stroke(); if (gros){ ctx.lineWidth = 1; ctx.beginPath(); corps(ctx, x, y, h, e); ctx.stroke(); } ctx.restore(); }); }
    function question(ctx, W, q){ var s = W < 420 ? 25 : 29, m = W - 40, L = [q], i, a, b, best = 1e9, N = q.replace(" ?", "\u00a0?").split(" "); if (M.w(ctx, q, s, "b") > m) for (i = 1; i < N.length; i++){ a = N.slice(0, i).join(" "); b = N.slice(i).join(" "); var w = Math.max(M.w(ctx, a, s, "b"), M.w(ctx, b, s, "b")); if (w < best){ best = w; L = [a, b]; } } while (s > 15 && L.some(function(z){ return M.w(ctx, z, s, "b") > m; })) s -= 0.5; L.forEach(function(z, j){ M.T(ctx, z, 20, L.length > 1 ? 30 + j * 33 : 42, {s:s, st:"b"}); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 430, on = demo.on, t = demo.t, r = etat(pr, y), d = r.P - r.A, h = D.titre(t, TI), su = on && t < 3.2, mots = on && t < TS, f1 = function(v){ return D.fx(v, 1); }, q = Math.abs(d) < .03 ? "=" : d < 0 ? "<" : ">", i;
      var bouge = y > .002 && y < FON - .002, pos = y <= .002 ? "en haut" : y >= FON - .002 ? "au fond" : "";
      M.page(ctx, W, H); if (on && !h[0]) question(ctx, W, h[1]); else if (on) M.head(ctx, W, h[1], h[2], .5 + .5 * D.u(t, h[0], h[0] + .25)); else M.head(ctx, W, q === "=" ? [["Équilibre : "], ["il ne bouge plus", "VE"]] : d < 0 ? [["Plus léger : "], [pos === "en haut" ? "il flotte" : "il remonte", "BL"]] : [["Trop lourd : "], [pos === "au fond" ? "il reste au fond" : "il plonge", "OR"]], ["poids " + f1(r.P) + " mN, poussée " + f1(r.A) + " mN"]);
      /* l'inégalité, et les valeurs dessous */
      var xm = W / 2, dx = mob ? 74 : 92; if (mots) M.T(ctx, "ludion : un tube avec une bulle d'air", xm, 126, {s:mob ? 18 : 21, st:"i", c:"GR", a:"center", mx:W - 40}); else { ctx.save(); if (on) ctx.globalAlpha *= D.u(t, TS, TS + .25); M.T(ctx, "*P*", xm - dx, 112, {s:mob ? 40 : 46, c:"OR", a:"center"}); M.T(ctx, q, xm, 112, {s:mob ? 38 : 44, a:"center"}); M.T(ctx, "*Π*", xm + dx, 112, {s:mob ? 40 : 46, c:"BL", a:"center"}); M.T(ctx, f1(r.P) + " mN", xm - dx, 152, {s:mob ? 18 : 21, c:"OR", a:"center"}); M.T(ctx, f1(r.A) + " mN", xm + dx, 152, {s:mob ? 18 : 21, c:"BL", a:"center"}); ctx.restore(); }
      /* bouteille */
      var bx0 = mob ? 36 : 50, bx1 = mob ? 128 : 196, bt = 206, bb = mob ? 548 : 554, bw = bx1 - bx0, xb = (bx0 + bx1) / 2, sq = pr / 60 * (mob ? 8 : 11), ym = (bt + bb) / 2 + 16, yw = bt + 46; G = [bx0, bx1, bt, bb];
      function bout(z, s){ var g = bw * .17, a = bx0, b = bx1; z.moveTo(xb - g, bt); z.lineTo(xb - g, bt + 18); z.bezierCurveTo(xb - g, bt + 40, a, bt + 40, a, bt + 78); z.bezierCurveTo(a, ym - 60, a + s, ym - 50, a + s, ym); z.bezierCurveTo(a + s, ym + 50, a, ym + 60, a, bb - 30); z.quadraticCurveTo(a, bb, a + 18, bb); z.lineTo(b - 18, bb); z.quadraticCurveTo(b, bb, b, bb - 30); z.bezierCurveTo(b, ym + 60, b - s, ym + 50, b - s, ym); z.bezierCurveTo(b - s, ym - 50, b, ym - 60, b, bt + 78); z.bezierCurveTo(b, bt + 40, xb + g, bt + 40, xb + g, bt + 18); z.lineTo(xb + g, bt); z.closePath(); }
      ctx.save(); ctx.beginPath(); bout(ctx, sq); ctx.clip(); M.zone(ctx, function(z){ z.rect(0, yw, W, H); }, "BL", .13); var O = []; for (i = 0; i <= 30; i++) O.push([bx0 + bw * i / 30, yw + Math.sin(i * .7 + T0 * 2.4) * 1.1]); M.line(ctx, O, "BL", 1.6); [0.30, 0.40, 0.72, 0.82].forEach(function(u){ M.line(ctx, [[bx0 + 4 + sq, D.lerp(bt + 78, bb, u)], [bx0 + 15 + sq, D.lerp(bt + 78, bb, u) + 2]], M.pale(ctx, "EN", .55), 1.2); M.line(ctx, [[bx1 - 4 - sq, D.lerp(bt + 78, bb, u)], [bx1 - 15 - sq, D.lerp(bt + 78, bb, u) + 2]], M.pale(ctx, "EN", .55), 1.2); }); ctx.restore();
      D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2.3; ctx.lineJoin = "round"; ctx.beginPath(); bout(ctx, sq); ctx.stroke(); ctx.restore(); }); var g = bw * .17 + 4; M.zone(ctx, function(z){ z.rect(xb - g, bt - 17, 2 * g, 18); }, "FD", 1); M.zone(ctx, function(z){ z.rect(xb - g, bt - 17, 2 * g, 18); }, "EN", .12); M.line(ctx, [[xb - g, bt + 1], [xb - g, bt - 17], [xb + g, bt - 17], [xb + g, bt + 1], [xb - g, bt + 1]], "EN", 2); for (i = 1; i < 6; i++) M.line(ctx, [[xb - g + 2 * g * i / 6, bt - 13], [xb - g + 2 * g * i / 6, bt - 3]], "EN", 1);
      /* main : deux flèches, d'autant plus longues que l'on presse fort */
      var lf = pr / 60 * (mob ? 22 : 32); if (lf > 2){ M.fl(ctx, bx0 + sq - 4 - lf, ym, bx0 + sq - 3, ym, "EN", 4, 13); M.fl(ctx, bx1 - sq + 4 + lf, ym, bx1 - sq + 3, ym, "EN", 4, 13); } M.T(ctx, pr > .5 ? "main : +" + D.fx(pr, 0) + " kPa" : on ? "relâchée" : "appuie ici", xb, bb + 17, {s:mob ? 14.5 : 16, st:"i", a:"center", c:pr > .5 ? "EN" : "GR"}); if (!on && pr < 1) M.poi(ctx, bx0, ym, "EN", 7, T0);
      /* petit ludion, à sa place dans la bouteille */
      var hl = mob ? 66 : 84, ly = D.lerp(yw + hl * .46, bb - 7 - hl / 2, y / FON) + (y < .002 ? Math.sin(T0 * 2.4) * 1.4 : 0), fa = r.va / VC;
      /* loupe : le même ludion en grand, avec ses deux forces */
      var hg = mob ? 176 : 204, xg = mob ? 210 : 310, yg = 374, ec = mob ? 9.6 : 11.6; M.line(ctx, [[xb + hl * .22, ly - hl / 2], [xg - hg * .20, yg - hg * .44]], "CL", 1.3, [5, 4]); M.line(ctx, [[xb + hl * .10, ly + hl / 2], [xg - hg * .08, yg + hg / 2]], "CL", 1.3, [5, 4]); ludion(ctx, xb, ly, hl, fa, 0); ludion(ctx, xg, yg, hg, fa, 1);
      if (!su){ ctx.save(); if (on) ctx.globalAlpha *= D.u(t, 3.2, 3.5); M.vec(ctx, xg, yg, xg, yg - r.A * ec, "BL", mots ? "" : "Π", {w:4, s:mob ? 22 : 25, dx:-22, dy:10}); M.vec(ctx, xg, yg, xg, yg + r.P * ec, "OR", mots ? "" : "P", {w:4, s:mob ? 22 : 25, dx:-22, dy:-8}); M.pt(ctx, xg, yg, "EN", 4.5); if (mots){ M.T(ctx, "poussée", xg - 13, yg - r.A * ec + 9, {s:mob ? 16 : 18, st:"i", c:"BL", a:"right"}); M.T(ctx, "poids", xg - 13, yg + r.P * ec - 7, {s:mob ? 16 : 18, st:"i", c:"OR", a:"right"}); } ctx.restore(); }
      /* air et eau */
      var xt = xg + hg * .21 + 9, ya = yg - hg / 2, yl = niveau(yg, hg, fa), yo = yg + hg * .33; M.cote(ctx, xt + 4, ya + 6, xt + 4, yl, "", "VE"); M.T(ctx, "air", xt + 15, (ya + yl) / 2 - 9, {s:mob ? 15 : 17, c:"VE", st:"i"}); M.T(ctx, D.fx(r.va, 2) + " cm³", xt + 15, (ya + yl) / 2 + 10, {s:mob ? 15 : 17.5, c:"VE", mx:W - xt - 27}); M.T(ctx, "eau", xt + 15, yl + 24, {s:mob ? 15 : 17, c:"BL", st:"i"}); M.T(ctx, D.fx(r.vw, 2) + " cm³", xt + 15, yl + 43, {s:mob ? 15 : 17.5, c:"BL", mx:W - xt - 27});
      M.leg(ctx, W, mob ? H - 24 : H - 19, su ? [["air enfermé", "VE"], ["eau", "BL"]] : [[(mots ? "" : "*P* : ") + "poids du ludion", "OR"], [(mots ? "" : "*Π* : ") + "poussée de l'eau", "BL"], ["air enfermé", "VE"]], mob ? 14 : 15.5); V.end();
      var bil = q === "=" ? "équilibre" : d < 0 ? (pos === "en haut" ? "flotte en haut" : "monte") : pos === "au fond" ? "reste au fond" : "descend"; ro.set(0, D.fx(r.va, 2) + " cm³"); ro.set(1, mots ? "?" : D.fx(r.P, 2) + " mN"); ro.set(2, mots ? "?" : D.fx(r.A, 2) + " mN"); ro.set(3, su ? "?" : bil);
      nt(su ? "Regarde l'eau à l'intérieur de la pipette pendant que la main presse la bouteille." : mots ? "Presser comprime l'air de la pipette : de l'eau entre par le bas. Relâcher laisse l'air se détendre : l'eau ressort." : q === "=" ? "Poids et poussée se compensent : le ludion reste entre deux eaux. Cet équilibre est fragile : la moindre variation de pression le fait monter ou descendre." : "Poids = (0,90 + " + D.fx(r.vw, 2) + ") g × 9,81 ≈ " + D.fx(r.P, 2) + " mN ; poussée = 1,40 g d'eau déplacée × 9,81 ≈ " + D.fx(r.A, 2) + " mN. " + (d < 0 ? "La poussée l'emporte." : "Le poids l'emporte : de l'eau est entrée, et la poussée n'a pas changé.")); }
    k.draw(render); k.loop(function(){ var dt = tick(), n; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var ci = tient ? 50 : +dp.value; pr += (ci - pr) * Math.min(1, dt * 9); if (Math.abs(ci - pr) < .05) pr = ci; for (n = 0; n < 4; n++) y = pas(pr, y, Math.min(dt, .1) / 4); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c10-ludion> */

/* ---------- 4 · Aile ---------- */
function CL(a){ return a<=14 ? 0.1*(a+2) : Math.max(0.5,1.6-0.12*(a-14)); }
/* <v8 p3-c10-aile> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma animé » : l'écoulement autour du profil est calculé (profil de Joukowski, condition de Kutta), la carte de pression vient des vitesses ; au-delà de 14°, décollement dessiné */
var H = 620, GT = 9.81, PO = 9810, RA = 1.225, SU = 16, PI = Math.PI;
function CL(a){ return a <= 14 ? 0.1 * (a + 2) : Math.max(0.5, 1.6 - 0.12 * (a - 14)); }
function por(a, v){ return 0.5 * RA * v * v * SU * CL(a); }
function kN(f, d){ return D.fx(f / 1000, d == null ? 1 : d) + " kN"; }
/* ---- écoulement : cercle de centre m et de rayon R, z = s + 1/s ; unités : corde ≈ 4 ---- */
var MX = -0.10, MY = 0.10, R0 = Math.hypot(1 - MX, MY), BE = Math.asin(MY / R0);
function inv(x, y){ /* s tel que z = s + 1/s, à l'extérieur */ var a = x * x - y * y - 4, b = 2 * x * y, r = Math.hypot(a, b), p = Math.sqrt((r + a) / 2), q = (b < 0 ? -1 : 1) * Math.sqrt(Math.max(0, (r - a) / 2)), u = (x + p) / 2, v = (y + q) / 2, u2 = (x - p) / 2, v2 = (y - q) / 2; return Math.hypot(u - MX, v - MY) >= Math.hypot(u2 - MX, v2 - MY) ? [u, v] : [u2, v2]; }
function vit(s, al, o){ /* vitesse dz/dt dans le plan z, puis ds/dt */ var x = s[0] - MX, y = s[1] - MY, r2 = x * x + y * y, ca = Math.cos(al), sa = Math.sin(al), ix = x / r2, iy = -y / r2, i2x = ix * ix - iy * iy, i2y = 2 * ix * iy, G = 2 * R0 * Math.sin(al + BE), wx = ca - R0 * R0 * (ca * i2x - sa * i2y) - G * iy, wy = -sa - R0 * R0 * (ca * i2y + sa * i2x) + G * ix;
  var q2 = s[0] * s[0] + s[1] * s[1], jx = s[0] / q2, jy = -s[1] / q2, dx = 1 - (jx * jx - jy * jy), dy = -2 * jx * jy, d2 = Math.max(1e-4, dx * dx + dy * dy), vx = (wx * dx + wy * dy) / d2, vy = -(wy * dx - wx * dy) / d2; if (o) return [vx, vy]; return [(vx * dx + vy * dy) / d2, (vy * dx - vx * dy) / d2]; }
SFA.sim({
  id:"p3-c10-aile", ch:"c10", tag:"Pour aller plus loin",
  titre:"Une aile d'avion : angle d'attaque, vitesse, décrochage",
  resume:"L'air va plus vite au-dessus de l'aile : la pression y est plus basse et l'aile est poussée vers le haut. Trop inclinée, elle décroche.",
  but:"Attrape l'avant de l'aile pour l'incliner, ou glisse le point sur la courbe. Change la vitesse de l'air. Compare la portance au poids de l'avion (1 000 kg), puis cherche le décrochage.",
  aRetenir:"Un fluide en mouvement exerce des forces. Autour d'une aile inclinée, l'air est dévié vers le bas et accéléré au-dessus : où l'air va plus vite, la pression est plus basse. La différence de pression crée une force vers le haut, la portance, qui augmente avec la vitesse (≈ v²) et avec l'angle d'attaque, jusqu'au décrochage.",
  piege:"Un angle plus grand n'est pas toujours mieux : au-delà d'environ 14°, l'air se détache de l'aile (tourbillons) et la portance chute : c'est le décrochage. L'explication « l'air doit faire le même temps dessus et dessous » est fausse : regarde les points, ceux du dessus arrivent les premiers. (Modèle simplifié, allure des valeurs.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27.5, T0 = 0, Ta = 0, A = 6, G = null, drag = "", dec = 0, fl = {}, map = {};
    var al = k.slider("Angle d'attaque", -4, 25, 1, 6, "°", stop), vv = k.slider("Vitesse de l'air", 20, 90, 2, 50, "m/s", stop);
    var demo = D.demo(k, function(){ vv.set(50); drive(0); }), ro = k.readouts(["Angle d'attaque", "Portance", "Poids de l'avion", "Vitesse de décrochage"]), nt = D.note(k);
    function stop(){ demo.stop(); A = +al.value; }
    function drive(t){ A = t < 12.2 ? 6 : t < 17.8 ? D.lerp(6, 14, D.ease(D.u(t, 12.2, 14.4))) : t < 22.6 ? D.lerp(14, 20, D.ease(D.u(t, 17.8, 19))) : D.lerp(20, 6, D.ease(D.u(t, 22.6, 23.4))); var a = Math.round(A); if (+al.value !== a) al.set(a); }
    var TI = [[0, "Pourquoi un avion tient-il en l'air ?"], [3.3, [["Dessus, "], ["l'air va plus vite", "#1a5fa8"]], ["plus vite, donc moins de pression au-dessus"]], [8.2, [["Portance : "], ["19,6 kN", "#c2570c"]], ["deux fois le poids de l'avion : il monte"]], [12.2, "On incline l'aile"],
      [14.6, [["À 14° : "], ["39,2 kN", "#c2570c"]], ["l'air est dévié plus fort vers le bas"]], [17.8, [["Trop inclinée : "], ["elle décroche", "#c8372d"]], ["l'air se détache, la portance tombe à 21,6 kN", "la portance tombe à 21,6 kN"]], [23.4, [["L'air pousse l'aile "], ["vers le haut", "#c2570c"]], ["moins de pression dessus que dessous"]]];
    c.pointer(function(type, q){ var p = V.pt(q), g = G, z = ""; if (!g) return; if (p.y < g.yb) z = Math.hypot(p.x - g.P[0], p.y - g.P[1]) < 34 || Math.hypot(p.x - g.cx, p.y - g.cy) < g.C * .6 ? "a" : ""; else if (p.x > g.X.L - 14 && p.x < g.X.R + 14) z = "g"; if (type === "move"){ c.cv.style.cursor = z === "a" ? "grab" : z ? "ew-resize" : "default"; return; }
      if (type === "down"){ drag = z; if (z === "a") drag = p.x < g.cx ? "a" : "b"; } if (drag && (type === "drag" || type === "down" && drag === "g")){ demo.stop(); var s = drag === "b" ? -1 : 1, a = drag === "g" ? g.X.ix(p.x) : Math.atan2((g.cy - p.y) * s, Math.max(20, (g.cx - p.x) * s)) * 180 / PI; a = D.clamp(Math.round(a), -4, 25); al.set(a); A = a; } if (type === "up") drag = ""; });
    /* lignes de courant : tableau de positions à pas de temps constant (les points avancent donc à la vraie vitesse) */
    var DT = 0.07;
    function lignes(a, xm, ya, yb, n){ var K = a.toFixed(2) + "/" + xm.toFixed(2); if (fl.k === K) return fl.L; var r = a * PI / 180, ca = Math.cos(r), sa = Math.sin(r), L = [], j, i; for (j = 0; j < n; j++){ var y = ya + (yb - ya) * j / (n - 1), s = inv(-xm * ca - y * sa, -xm * sa + y * ca), P = []; for (i = 0; i < 230; i++){ var q = s[0] * s[0] + s[1] * s[1], zx = s[0] + s[0] / q, zy = s[1] - s[1] / q, X = zx * ca + zy * sa, Y = -zx * sa + zy * ca, v; P.push([X, Y]); if (X > xm) break; v = vit(s, r); var m = [s[0] + v[0] * DT / 2, s[1] + v[1] * DT / 2], w = vit(m, r); s = [s[0] + w[0] * DT, s[1] + w[1] * DT]; var d = Math.hypot(s[0] - MX, s[1] - MY); if (d < R0 * 1.004){ s[0] = MX + (s[0] - MX) * R0 * 1.004 / d; s[1] = MY + (s[1] - MY) * R0 * 1.004 / d; } } L.push(P); } fl = {k:K, L:L}; return L; }
    /* carte de pression : p − p0 = ½ρ(v0² − v²), bleu = basse, orange = haute */
    function carte(a, xm, ym0, ym1){ var K = a.toFixed(1) + "/" + xm.toFixed(2) + ym0.toFixed(2); if (map.k === K) return map.cv; var w = 64, h = 46, cv = map.cv || document.createElement("canvas"), r = a * PI / 180, ca = Math.cos(r), sa = Math.sin(r), i, j; cv.width = w; cv.height = h; var x = cv.getContext("2d"), I = x.createImageData(w, h); for (j = 0; j < h; j++) for (i = 0; i < w; i++){ var X = -xm + 2 * xm * (i + .5) / w, Y = ym1 - (ym1 - ym0) * (j + .5) / h, s = inv(X * ca - Y * sa, X * sa + Y * ca), v = vit(s, r, 1), cp = D.clamp(1 - v[0] * v[0] - v[1] * v[1], -2.2, 1), o = (j * w + i) * 4, al2 = cp < 0 ? Math.min(.62, Math.pow(-cp, .8) * .42) : Math.min(.55, cp * .75); I.data[o] = cp < 0 ? 38 : 236; I.data[o + 1] = cp < 0 ? 116 : 122; I.data[o + 2] = cp < 0 ? 214 : 38; I.data[o + 3] = al2 * 255; } x.putImageData(I, 0, 0); map = {k:K, cv:cv}; return cv; }
    function profil(a, cx, cy, s){ var r = a * PI / 180, ca = Math.cos(r), sa = Math.sin(r), P = [], i; for (i = 0; i <= 90; i++){ var t = -BE + 2 * PI * i / 90, u = MX + R0 * Math.cos(t), v = MY + R0 * Math.sin(t), q = u * u + v * v, x = u + u / q, y = v - v / q; P.push([cx + (x * ca + y * sa) * s, cy - (-x * sa + y * ca) * s]); } return P; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 430, on = demo.on, t = demo.t, dk = D.dk(ctx), v = +vv.value, F = por(A, v), stall = A > 14.01, h = D.titre(t, TI), i, j;
      var yb = 436, yh = 90, cx = W * .49, cy = 262, C = W * (mob ? .64 : .62), s = C / 4.04, xm = (W / 2 + 14) / s, hz = function(y){ return cy - y * s; }, y1 = (cy - yh) / s, y0 = -(yb - cy - 8) / s, rr = A * PI / 180;
      if (on) D.head(ctx, W, h[1], h[2] || "", null, h[0] ? D.u(t, h[0], h[0] + .3) : 1); else D.head(ctx, W, stall ? [["Décrochage : "], [kN(F), "#c8372d"]] : [["Portance : "], [kN(F), "#c2570c"]], stall ? ["au-delà de 14°, l'air se détache de l'aile", "l'air se détache de l'aile"] : F < 0 ? ["l'aile est poussée vers le bas"] : F > PO * 1.02 ? [D.fx(F / PO, 1) + " fois le poids : l'avion monte"] : F < PO * .98 ? [D.fx(F / PO, 1) + " fois le poids : l'avion descend"] : ["égale au poids : l'avion vole à plat"]);
      dec += ((stall ? 1 : 0) - dec) * .16; if (Math.abs(dec - (stall ? 1 : 0)) < .01) dec = stall ? 1 : 0; var vm = on ? D.u(t, 3.3, 4.3) : 1, vf = on ? D.u(t, 8.2, 8.9) : 1, aa = Math.min(A, 14);
      ctx.save(); ctx.beginPath(); ctx.rect(0, yh, W, yb - yh - 6); ctx.clip(); ctx.translate(0, 0);
      /* pression */
      D.raw(ctx, function(){ if (vm > 0 && dec < 1){ ctx.save(); ctx.globalAlpha = vm * (1 - dec) * (dk ? .95 : .85); ctx.imageSmoothingEnabled = true; ctx.drawImage(carte(aa, xm, y0, y1), cx - xm * s, yh, 2 * xm * s, yb - 8 - yh); ctx.restore(); }
        if (vm > 0 && dec > 0){ ctx.save(); ctx.globalAlpha = vm * dec; var gx = cx - C * .30 * Math.cos(rr), gy = cy - C * .52 * Math.sin(rr) - 10; ctx.fillStyle = D.rad(ctx, gx, gy, 2, C * .42, [[0, "rgba(38,116,214,.42)"], [1, "rgba(38,116,214,0)"]]); ctx.fillRect(0, yh, W, yb - yh); ctx.fillStyle = D.rad(ctx, cx - C * .12, cy + C * .16, 2, C * .46, [[0, "rgba(236,122,38,.40)"], [1, "rgba(236,122,38,0)"]]); ctx.fillRect(0, yh, W, yb - yh); ctx.restore(); } });
      /* filets d'air et points qui avancent à la vraie vitesse ; un front de points part en même temps à gauche */
      var n = 13, per = 1.5, ce = dk ? "rgba(170,195,230,.42)" : "rgba(70,95,130,.34)", pd = dk ? "#dbe8fa" : "#1f3d66";
      if (dec < 1){ ctx.save(); ctx.globalAlpha = 1 - dec; var L = lignes(aa, xm, y0 * .97, y1 * .97, n); L.forEach(function(P){ D.raw(ctx, function(){ D.line(ctx, P.map(function(p){ return [cx + p[0] * s, hz(p[1])]; }), ce, 1.4); for (i = 0; i < 9; i++){ var tt = (Ta % per + i * per) / DT, m = Math.floor(tt), f = tt - m; if (m + 1 >= P.length) break; var x = D.lerp(P[m][0], P[m + 1][0], f), y = D.lerp(P[m][1], P[m + 1][1], f), sp = Math.hypot(P[m + 1][0] - P[m][0], P[m + 1][1] - P[m][1]) / DT; D.disc(ctx, cx + x * s, hz(y), sp > 1.18 ? 3.4 : 2.8, sp > 1.18 ? (dk ? "#7db2ff" : "#1a5fa8") : pd); } }); }); ctx.restore(); }
      if (dec > 0){ ctx.save(); ctx.globalAlpha = dec; var ca = Math.cos(rr), sa = Math.sin(rr), xl = -2.03 * ca, yl = 2.03 * sa, xt = 2 * ca, yt = -2 * sa, ui = yl * .45, wob = function(x){ return x < xl ? 0 : .07 * Math.sin(2.6 * x - T0 * 5) * Math.min(1, (x - xl) / 2); };
        var U0 = function(x){ return x < xl ? ui + (yl + .16 - ui) * Math.exp((x - xl) / .8) : yl + .16 + .34 * (1 - Math.exp(-(x - xl) / .7)) - .10 * (x - xl) + wob(x); }, L0 = function(x){ return x < xl ? ui + (yl - .16 - ui) * Math.exp((x - xl) / .8) : x < xt ? yl - .16 - (x - xl) * (yl - yt + .02) / (xt - xl) : yt - .18 - .10 * (1 - Math.exp(-(x - xt) * 1.2)); }, li = function(f, x){ return (f(x - .6) + 2 * f(x - .3) + 3 * f(x) + 2 * f(x + .3) + f(x + .6)) / 9; }, Up = function(x){ return li(U0, x); }, Lo = function(x){ return li(L0, x) - .05; }, du = (y1 - ui) / 5.3, dl = (ui - y0) / 6.3;
        D.raw(ctx, function(){ for (j = 0; j < n; j++){ var up = j < 6, d = up ? j * du + .02 : (j - 6) * dl + .02, yy = function(x){ return up ? ui + d + (Up(x) - ui) * Math.exp(-d / 1.7) : ui - d + (Lo(x) - ui) * Math.exp(-d / 1.7); }, P = []; for (i = 0; i <= 70; i++){ var x = -xm + 2 * xm * i / 70; P.push([cx + x * s, hz(yy(x))]); } D.line(ctx, P, ce, 1.4); for (i = 0; i < 7; i++){ x = -xm + (Ta % per + i * per) * (up ? 1.1 : .92); if (x < xm) D.disc(ctx, cx + x * s, hz(yy(x)), 2.8, pd); } }
          /* tourbillons dans la zone décollée */
          for (i = 0; i < 5; i++){ var u = (T0 * .10 * (v / 50) + i / 5) % 1, ex = xl + .75 + u * (xm + .4 - xl - .75), lo = ex < xt ? yl - (ex - xl) * (yl - yt) / (xt - xl) + .12 : yt - .10, hi = Up(ex) - .05, rv = Math.max(.08, Math.min(.44, (hi - lo) * .46)) * s, ey = hz((hi + lo) / 2), an = T0 * 5.5 + i * 2; ctx.save(); ctx.globalAlpha *= Math.min(1, u * 6) * Math.min(1, (1 - u) * 5); ctx.strokeStyle = dk ? "#ff8a80" : "#c8372d"; ctx.lineCap = "round"; ctx.lineWidth = 2.1; ctx.beginPath(); for (var g = 0; g <= 40; g++){ var ag = an + g * .27, rg = rv * (1 - g / 46); ctx[g ? "lineTo" : "moveTo"](cx + ex * s + Math.cos(ag - g * .0) * rg, ey + Math.sin(ag) * rg * .86); } ctx.stroke(); ctx.restore(); } }); ctx.restore(); }
      /* aile */
      var Pf = profil(A, cx, cy, s); D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(20,40,80,.28)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5; ctx.beginPath(); Pf.forEach(function(p, m){ ctx[m ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, cy - s * .55, 0, cy + s * .35, [[0, "#ffffff"], [.45, "#dce4ee"], [1, "#9fb0c6"]]); ctx.fill(); ctx.shadowColor = "transparent"; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.strokeStyle = dk ? "#eef4fd" : "#26364d"; ctx.stroke(); ctx.clip(); ctx.restore(); });
      function pt(x, y){ return [cx + (x * Math.cos(rr) + y * Math.sin(rr)) * s, cy - (-x * Math.sin(rr) + y * Math.cos(rr)) * s]; }
      /* corde, angle, poignée à l'avant */
      var av = pt(-2.03, 0), ar = pt(2, 0), po = pt(-2.03 - (mob ? 22 : 30) / s, 0); D.line(ctx, [av, ar], D.MUT, 1.3, [5, 4]); ctx.restore();
      /* forces au même point, même échelle */
      var q = pt(-.85, .18), ep = 33, mxL = 136, cou = F / PO * ep > mxL, xp = q[0] + (F < 0 ? 15 : 0), Lp = D.clamp(F / PO * ep, -84, mxL); var yP = Lp < 0 ? q[1] - Lp + 2 : Math.max(yh + 14, q[1] - Lp + 6); if (stall) yP = Math.min(yP, q[1] - 44); var ec = function(y){ return vf > 0 && Math.abs(y - yP) < 20 ? yP - 21 : y; };
      if (vf > 0){ ctx.save(); ctx.globalAlpha = vf; D.raw(ctx, function(){ var w = dk ? "#101a2b" : "#ffffff"; D.line(ctx, [[q[0], q[1]], [q[0], q[1] + ep - 6]], w, 9); D.arrow(ctx, q[0], q[1], q[0], q[1] + ep, dk ? "#eef2f8" : "#13233a", 4.5, 13); if (Math.abs(Lp) > 3){ D.line(ctx, [[xp, q[1]], [xp, q[1] - Lp * vf + 6 * Math.sign(Lp)]], w, 9); D.arrow(ctx, xp, q[1], xp, q[1] - Lp * vf, dk ? "#ffa25c" : "#d9650f", 5.5, 15); if (cou) [0, 9].forEach(function(e){ D.line(ctx, [[xp - 9, q[1] - 72 - e], [xp + 9, q[1] - 78 - e]], w, 4); }); } D.disc(ctx, q[0], q[1], 5, dk ? "#eef2f8" : "#13233a"); });
        D.T(ctx, "poids " + kN(PO), q[0] - 11, q[1] + ep + 3, {s:14.5, w:800, c:D.INK, halo:true, a:"right"}); if (!(on && t >= 12.2 && t < 14.6 || on && t >= 17.8 && t < 19.2 || on && t >= 22.6 && t < 23.4)) D.T(ctx, "portance " + kN(F), xp + 13, yP, {s:15.5, w:800, c:"#c2570c", halo:true, a:"left"}); ctx.restore(); }
      D.line(ctx, [[po[0] - 2, po[1]], [po[0] + (av[0] - po[0]), av[1]]], "#1a5fa8", 2); var ag = [av[0], av[1]]; if (Math.abs(A) > 1.5){ }
      D.dot(ctx, po[0], po[1], "#1a5fa8", 7.5); if (!on) D.appel(ctx, po[0], po[1], 9, "#1a5fa8", T0); D.T(ctx, "angle " + D.nz(Math.round(A), 0) + "°", Math.max(14, po[0] - 10), po[1] - 21, {s:15, w:800, c:"#1a5fa8", halo:true, a:"left"});
      /* étiquettes de pression et de vent */
      if (vm > 0 && F >= 0){ ctx.save(); ctx.globalAlpha = vm; if (!stall) D.T(ctx, "pression basse", cx + C * .33, ec(cy - (mob ? 44 : 56)), {s:14.5, w:800, c:"#1a5fa8", halo:true}); else D.T(ctx, "tourbillons", cx + C * .34, ec(cy - C * .28), {s:14.5, w:800, c:"#c8372d", halo:true}); D.T(ctx, mob ? "pression haute" : "pression plus haute", cx + C * .20, Math.min(yb - 42, cy + C * (.24 + Math.max(0, A) * .0125)), {s:14.5, w:800, c:"#a85a00", halo:true}); ctx.restore(); }
      D.arrow(ctx, 16, yb - 22, 16 + 20 + v * .5, yb - 22, D.MUT, 2.6, 10); D.T(ctx, "vent " + v + " m/s", 44 + v * .5, yb - 22, {s:13.5, w:800, c:D.MUT, a:"left", halo:true});
      /* courbe : portance selon l'angle */
      var mx = Math.max(PO * 1.1, por(14, v)) / 1000, st = D.nice(mx * .97 / 4), top = Math.ceil(mx * 1.05 / st) * st, yt2 = [], X; for (i = 0; i * st <= top + 1e-9; i++) yt2.push([i * st, D.nz(i * st, 1)]); D.card(ctx, 10, yb, W - 20, H - yb - 10); X = D.plot(ctx, {L:56, R:W - 26, T:yb + 32, B:H - 46, x0:-4, x1:25, y0:-top * .125, y1:top, xt:[[0, "0°"], [5, "5°"], [10, "10°"], [14, "14°"], [20, "20°"], [25, "25°"]], yt:yt2}); D.T(ctx, "portance (kN)", 20, yb + 16, {s:13.5, w:800, c:"#c2570c", a:"left"}); D.T(ctx, "angle d'attaque", X.R, H - 21, {s:13, w:700, c:D.MUT, a:"right"});
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,138,128,.13)" : "rgba(200,55,45,.08)"; ctx.fillRect(X.X(14), X.T, X.R - X.X(14), X.B - X.T); }); D.T(ctx, "décrochage", X.R - 4, yb + 16, {s:13.5, w:800, c:"#c8372d", a:"right"});
      var am = on ? (t < 12.2 ? 6 : t < 17.8 ? Math.max(6, A) : t < 22.6 ? Math.max(14, A) : 20) : 25, K = []; for (i = -4; i <= am + .01; i += .25) K.push([X.X(i), X.Y(por(i, v) / 1000)]); D.line(ctx, [[X.L, X.Y(0)], [X.R, X.Y(0)]], D.MUT, 1.1); D.line(ctx, [[X.L, X.Y(PO / 1000)], [X.R, X.Y(PO / 1000)]], D.INK, 1.7, [6, 5]); D.T(ctx, "poids", X.L + 6, X.Y(PO / 1000) - 11, {s:13, w:800, c:D.INK, a:"left", halo:true}); if (vf > 0){ ctx.save(); ctx.globalAlpha = vf; D.line(ctx, K, "#d9650f", 3.4); var gp = [X.X(A), X.Y(F / 1000)]; D.line(ctx, [[gp[0], X.Y(0)], gp], "#c2570c", 1.4, [4, 4]); D.dot(ctx, gp[0], gp[1], stall ? "#c8372d" : "#d9650f", 7.5); if (!on) D.appel(ctx, gp[0], gp[1], 8, "#c2570c", T0 + .5); ctx.restore(); }
      V.end(); G = {cx:cx, cy:cy, C:C, P:po, yb:yb, X:X};
      ro.set(0, D.nz(Math.round(A), 0) + "°" + (stall ? " (décroché)" : "")); ro.set(1, vf > 0 ? kN(F) : "?"); ro.set(2, kN(PO)); ro.set(3, D.fx(Math.sqrt(2 * PO / (RA * SU * 1.6)) * 3.6, 0) + " km/h");
      nt(on && t < 8.2 ? "Les points partent ensemble à gauche. Ceux qui passent au-dessus de l'aile arrivent les premiers." : stall ? "Décrochage : au-delà de 14°, l'air ne suit plus le dessus de l'aile. La portance tombe à " + kN(F) + ". Pour s'en sortir, le pilote baisse le nez. (Modèle simplifié.)" : (F > PO * 1.02 ? "La portance (" + kN(F) + ") dépasse le poids (" + kN(PO) + ") : l'avion monte." : F < PO * .98 ? "La portance (" + kN(F) + ") est plus petite que le poids (" + kN(PO) + ") : l'avion descend. Augmente la vitesse ou l'angle, sans dépasser 14°." : "Portance et poids se compensent : vol à plat.") + " Aile de 16 m² ; coefficient de portance " + D.fx(CL(A), 2) + " (modèle simplifié, allure des valeurs).", stall || F < PO * .98 ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; Ta += dt * +vv.value / 50 * 1.0; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p3-c10-aile> */

})();
