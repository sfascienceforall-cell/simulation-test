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
META["p3-c10-bateau"]={
  id:"p3-c10-bateau", ch:"c10", tag:"Défi",
  titre:"100 g de pâte à modeler : boule ou bateau ?",
  resume:"La même pâte, deux formes : la boule coule, la coque flotte. Combien peut-elle porter ?",
  but:"La pâte (masse volumique 1,6 g/cm³) est modelée en une coque carrée de côté L et de hauteur H. Cherche une coque qui flotte, puis ajoute une cargaison jusqu'au naufrage.",
  aRetenir:"Un objet flotte si la poussée qu'il peut recevoir, ρ·g·V<sub>immergé</sub>, équilibre son poids. Une coque creuse déplace beaucoup d'eau pour peu de matière : sa masse volumique moyenne (matière + air) devient inférieure à celle de l'eau. L'eau salée porte davantage que l'eau douce.",
  piege:"Ce n'est pas la matière qui change, mais le volume d'eau déplacé. Une boule de 100 g de pâte ne déplace que 62,5 cm³ d'eau, soit 62,5 g : elle coule. Modèle : coque en forme de pavé à parois fines, sans chavirage."};
META["p3-c10-ludion"]={
  id:"p3-c10-ludion", ch:"c10", tag:"Animation",
  titre:"Le ludion : presser la bouteille, plonger le plongeur",
  resume:"En pressant la bouteille, la bulle d'air du ludion se comprime : la poussée diminue, il descend.",
  but:"Appuie sur la bouteille (pression supplémentaire) et regarde le volume d'air, la poussée, le poids et le mouvement du ludion.",
  aRetenir:"Le ludion est une petite pipette qui contient de l'air et un peu d'eau. En pressant la bouteille, on augmente la pression dans l'eau, qui comprime la bulle d'air : de l'eau entre dans la pipette : le ludion (eau comprise) devient plus lourd alors que son volume extérieur, donc la poussée (constante ici, 13,7 mN), ne change pas : il coule. On relâche : la bulle se détend, il remonte. C'est le principe du sous-marin et de la vessie natatoire des poissons.",
  piege:"La poussée d'Archimède ne vient pas de l'air de la bouteille, mais du volume d'eau déplacé par la pipette (verre + bulle). Une fois descendu un peu, le ludion s'enfonce de plus en plus vite : plus la pression est grande en profondeur, plus la bulle rétrécit. (Modèle simplifié, air = gaz parfait à température constante.)"};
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

SIM("p3-c10-bateau", function(k,S){
  var c = mkc(k,0.92,1.25);
  var st = {demo:0, y:-3, vd:0, pour:0, flash:0, wasFl:false, hint:true, bub:[], rip:[], prevY:-3};
  function stop(){ if(st.demo>=0) st.y=Math.max(st.y,0); st.demo=-1; }
  var L = k.slider("Côté de la base L",2,12,0.5,6,"cm",stop);
  var Hh = k.slider("Hauteur des bords H",0,6,0.5,3,"cm",stop);
  var ch = k.slider("Cargaison",0,200,10,0,"g",stop);
  var lq = k.seg("Liquide",[["1.00","Eau douce"],["1.03","Eau de mer"]],"1.00",stop);
  k.button("▶ Rejouer : boule, puis bateau",function(){ st.demo=0; st.vd=0; st.flash=0; st.wasFl=false; st.bub=[]; },true);
  var ro = k.readouts(["Masse totale à porter","Poussée maximale (coque pleine d'air)","Tirant d'eau","Franc-bord (bord – eau)"]);
  var nt = k.note("","");
  var geo = {sc:20, B:7}, ph = 0, drag = null, RB = Math.cbrt(62.5*3/(4*Math.PI));   /* rayon de la boule : 2,46 cm */
  function ease(u){ u=clamp(u,0,1); return u*u*(3-2*u); }
  /* état « au repos » pour les réglages actuels */
  function target(){ var rl=+lq.value, M=100+ch.value, Lv=L.value, Hv=Hh.value;
    if(Hv===0) return {ball:true, y:geo.B, fl:false, vd:62.5, M:M};
    var d=M/(rl*Lv*Lv), fl=d<=Hv+1e-9;
    return {ball:false, L:Lv, H:Hv, y:fl?d:geo.B, fl:fl, vd:fl?M/rl:62.5+ch.value/8.4, d:d, M:M}; }
  /* scénario du Reel : la boule tombe et coule, puis la même pâte est étirée en coque jusqu'à flotter */
  var T1=0.6, T2=2.5, T3=3.7, T4=4.5, T5=5.1, T6=9.3;
  function demoState(t){ var rl=+lq.value, M=100+ch.value, y0=-(2*RB+1.2), B=geo.B, Lv=L.value, Hv=Hh.value;
    if(t<T1) return {ball:true, y:y0, fl:false, vd:0, cap:0, M:M};
    if(t<T2){ var tau=t-T1, t1=0.34, a=2*(-y0)/(t1*t1), y;
      if(tau<t1) y=y0+0.5*a*tau*tau; else { var v1=a*t1, vt=B/1.35, tc=0.18, u=tau-t1; y=vt*u+(v1-vt)*tc*(1-Math.exp(-u/tc)); }
      y=Math.min(B,y); return {ball:true, y:y, fl:false, vd:y>-RB?62.5:0, cap:1, M:M}; }
    if(t<T3) return {ball:true, y:B, fl:false, vd:62.5, cap:2, M:M};
    if(Hv===0) return {end:true, ball:true, y:B, fl:false, vd:62.5, M:M};
    if(t<T4){ var yy=B+(y0-B)*ease((t-T3)/(T4-T3)); return {ball:true, y:yy, fl:false, vd:yy>-RB?62.5:0, cap:3, M:M}; }
    if(t<T5) return {ball:true, y:y0, sq:1+1.3*ease((t-T4)/(T5-T4)), fl:false, vd:0, cap:3, M:M};
    if(t>=T6) return {end:true};
    var s=(t-T5)/(T6-T5-0.6), Lc=3+(Lv-3)*ease(s*1.6), Hc=0.3+(Hv-0.3)*ease(s), dC=M/(rl*Lc*Lc), fl=Hc>=dC-1e-9;
    return {ball:false, L:Lc, H:Hc, y:fl?dC:Hc, fl:fl, pre:!fl, vd:fl?M/rl:Lc*Lc*Hc, d:dC, cap:4, M:M}; }
  function cur(){ if(st.demo>=0){ var d=demoState(st.demo); if(!d.end) return d; } var tg=target(); tg.y=st.y; return tg; }
  var lp = k.loop(function(dt){
    ph+=dt; dt=Math.min(dt,0.05); var s, prev=st.y;
    if(st.demo>=0){ st.demo+=dt; s=demoState(st.demo); if(s.end){ st.demo=-1; } else st.y=s.y; }
    if(st.demo<0){ s=target(); if(s.y>st.y+1e-3) st.y=Math.min(s.y, st.y+dt*(st.y<0?14:4.5)); else st.y+=(s.y-st.y)*Math.min(1,dt*5); }
    s=cur();
    /* entrée dans l'eau : éclaboussure */
    if(prev<0&&st.y>=0&&s.ball){ st.rip.push({x:geo.xc,t:0}); for(var i=0;i<10;i++) st.bub.push({x:geo.xc+(Math.random()-0.5)*geo.sc*3,y:geo.wl+geo.sc*(1+Math.random()*2),r:1.5+Math.random()*3,v:40+Math.random()*40}); }
    /* objet qui descend dans l'eau : bulles */
    if(st.y>prev+1e-4&&st.y>0&&Math.random()<dt*24) st.bub.push({x:geo.xc+(Math.random()-0.5)*geo.sc*(s.ball?3:(s.L||4)),y:geo.wl+st.y*geo.sc-geo.sc*(Math.random()*2),r:1.5+Math.random()*2.8,v:45+Math.random()*35});
    if(Math.random()<dt*1.2) st.bub.push({x:geo.tx0+Math.random()*(geo.tx1-geo.tx0),y:geo.yBot-4,r:1.2+Math.random()*1.5,v:22+Math.random()*12});
    st.bub.forEach(function(b){ b.y-=b.v*dt; b.x+=Math.sin(ph*4+b.r*3)*dt*8; }); st.bub=st.bub.filter(function(b){ return b.y>geo.wl+2; }).slice(-60);
    st.rip.forEach(function(r){ r.t+=dt; }); st.rip=st.rip.filter(function(r){ return r.t<1.4; });
    /* éprouvette : l'eau déplacée déborde par le bec verseur */
    var vt=s.y<-0.05&&s.ball?0:s.vd; if(!s.ball&&st.demo<0&&!s.fl&&st.y<s.y-0.05) vt=st.vd;
    if(vt>st.vd+0.05){ st.vd=Math.min(vt,st.vd+dt*Math.max(60,(vt-st.vd)*3)); st.pour=0.35; } else { if(vt<st.vd-0.05) st.vd=vt; st.pour=Math.max(0,st.pour-dt); }
    /* l'instant exact où la coque flotte */
    var fl=!s.ball&&s.fl&&Math.abs(st.y-s.y)<0.3; if(fl&&!st.wasFl){ st.flash=2.2; st.fH=s.H; st.fd=s.d; st.rip.push({x:geo.xc,t:0}); } st.wasFl=fl;
    st.flash=Math.max(0,st.flash-dt);
    k.redraw();
  });
  lp.play();
  c.pointer(function(ty,p){
    if(ty==="down"){ drag=null;
      if(geo.gH&&Math.hypot(p.x-geo.gH[0],p.y-geo.gH[1])<30) drag="H"; else if(geo.gL&&Math.hypot(p.x-geo.gL[0],p.y-geo.gL[1])<30) drag="L";
      else if(geo.box&&p.x>geo.box[0]-10&&p.x<geo.box[2]+10&&p.y>geo.box[1]-14&&p.y<geo.box[3]+10) drag="H";
      if(drag){ stop(); st.hint=false; geo.yb0=geo.yb; geo.xc0=geo.xc; } }
    else if(ty==="drag"&&drag==="H"){ Hh.set(Math.round(clamp((geo.yb0-p.y)/geo.sc,0,6)*2)/2); k.redraw(); }
    else if(ty==="drag"&&drag==="L"){ L.set(Math.round(clamp(2*Math.abs(p.x-geo.xc0)/geo.sc,2,12)*2)/2); k.redraw(); }
    else if(ty==="up") drag=null;
  });
  k.draw(function(){
    var W=c.W,H=c.H,f=fs(c), g=c.ctx, rl=+lq.value, ph2=W<430, s=cur(), M=s.M||100+ch.value;
    /* ---- géométrie ---- */
    var yT=H*0.885, tx0=W*0.025, tx1=W*(ph2?0.70:0.74), yTop=H*0.24, yBot=yT-3, wl=H*0.42, odx=W*0.03, ody=-H*0.03;
    var sc=Math.min((tx1-tx0)*0.93/(12*1.16),(wl-12)/6.6,(yBot-6-wl)/6.4), B=(yBot-6-wl)/sc, xc=(tx0+tx1)/2-W*0.025;
    geo.sc=sc; geo.B=B; geo.xc=xc; geo.wl=wl; geo.tx0=tx0; geo.tx1=tx1; geo.yBot=yBot;
    /* ---- mur carrelé et paillasse ---- */
    paper(c,"#eef3f8","#dde5ee");
    g.save(); g.strokeStyle="rgba(150,166,188,.22)"; g.lineWidth=1; for(var gx=0;gx<W;gx+=34){ g.beginPath(); g.moveTo(gx,0); g.lineTo(gx,yT); g.stroke(); } for(var gy=0;gy<yT;gy+=34){ g.beginPath(); g.moveTo(0,gy); g.lineTo(W,gy); g.stroke(); } g.restore();
    grad(c,0,yT,W,H-yT,"#4a5568","#2d3646"); rect(c,0,yT,W,4,"#6b778a"); rect(c,0,yT-2,W,3,"rgba(0,0,0,.12)");
    /* ---- cuve : vitre arrière, eau (dessus, flanc, face) ---- */
    var wy=function(x){ return wl+Math.sin(x*0.05+ph*2.2)*1.3; }, cl=liqCols(rl);
    rect(c,tx0+odx,yTop+ody,tx1-tx0,yBot-yTop,"rgba(215,230,246,.55)","rgba(120,145,175,.5)",1.2);
    poly(g,[[tx1,wl],[tx1+odx,wl+ody],[tx1+odx,yBot+ody],[tx1,yBot]]); g.fillStyle=cl[1]; g.globalAlpha=0.55; g.fill(); g.globalAlpha=1;
    poly(g,[[tx0,wl],[tx1,wl],[tx1+odx,wl+ody],[tx0+odx,wl+ody]]); g.fillStyle="rgba(205,228,250,.95)"; g.fill();
    waterBody(c,tx0,wl,tx1-tx0,yBot-wl,rl,ph,1.3);
    g.save(); g.beginPath(); g.rect(tx0,wl,tx1-tx0,yBot-wl); g.clip(); g.globalAlpha=0.14; g.fillStyle="#fff";
    for(var i=0;i<4;i++){ var x0=tx0+((i*0.29+ph*0.03)%1)*(tx1-tx0+80)-40; poly(g,[[x0,wl],[x0+18,wl],[x0-30,yBot],[x0-58,yBot]]); g.fill(); } g.restore();
    rect(c,tx0+2,yBot-6,tx1-tx0-4,6,"rgba(70,90,120,.25)");
    /* ---- objet ---- */
    var hv=null, yb=wl+st.y*sc+(s.fl&&!s.pre?Math.sin(ph*1.7)*1.2:0), M2=M;
    if(s.ball){ var r=RB*sc, cy=yb-r*(s.sq?1/s.sq:1);
      g.save(); g.fillStyle="rgba(20,40,70,.22)"; g.beginPath(); g.ellipse(xc+3,yBot-4,r*0.9,r*0.18,0,0,PI2); if(st.y>B-0.4) g.fill(); g.restore();
      pateBall(c,xc,cy,r,s.sq); geo.box=[xc-r,cy-r,xc+r,cy+r]; geo.yb=yBot-6; geo.gH=[xc,cy-r-14]; geo.gL=null; }
    else { var Lp=s.L*sc, Hp=s.H*sc, e=62.5/(s.L*s.L+4*s.L*s.H), wt=clamp(e*sc,3,Math.min(Hp*0.45,Lp*0.2)), ox=Lp*0.16, oy=-Lp*0.11, wet=!s.fl&&!s.pre;
      hv=pateHull(c,xc,yb,Lp,Hp,wt,ox,oy,st.demo>=0?0:ch.value,wet); hv.wt=wt; hv.ox=ox; hv.oy=oy; hv.wet=wet;
      geo.box=[hv.xl,hv.yt,hv.xr,yb]; geo.yb=yb; geo.gH=[xc+ox*0.5,hv.yt+oy*0.5-12]; geo.gL=[hv.xr+ox*0.5+12,yb-Hp/2+oy*0.5]; }
    /* bulles */
    st.bub.forEach(function(b){ circ(c,b.x,b.y,b.r,"rgba(255,255,255,.55)","rgba(255,255,255,.9)",1); });
    /* ---- eau devant l'objet (translucide), l'air de la coque reste sec ---- */
    g.save(); g.beginPath(); g.moveTo(tx0,yBot); for(var xx=tx0;xx<=tx1;xx+=4) g.lineTo(xx,wy(xx)); g.lineTo(tx1,yBot); g.closePath();
    if(hv&&!hv.wet){ g.moveTo(hv.il,hv.ib); g.lineTo(hv.il,hv.yt); g.lineTo(hv.il+hv.bx,hv.yt+hv.by); g.lineTo(hv.ir+hv.bx,hv.yt+hv.by); g.lineTo(hv.ir,hv.yt); g.lineTo(hv.ir,hv.ib); g.closePath(); }
    g.fillStyle=liqRGBA(rl,0.22); g.fill("evenodd"); g.restore();
    if(hv){ var ybb=hv.yt+(yb-hv.yt); poly(g,[[hv.xr,Math.max(wl,hv.yt)],[hv.xr+hv.ox,Math.max(wl+hv.oy,hv.yt+hv.oy)],[hv.xr+hv.ox,ybb+hv.oy],[hv.xr,ybb]]); g.fillStyle=liqRGBA(rl,0.2); g.fill(); }
    g.save(); g.strokeStyle="rgba(255,255,255,.85)"; g.lineWidth=1.6; g.beginPath(); for(xx=tx0;xx<=tx1;xx+=4){ if(xx===tx0) g.moveTo(xx,wy(xx)); else g.lineTo(xx,wy(xx)); } g.stroke(); g.restore();
    st.rip.forEach(function(rp){ var a=1-rp.t/1.4; g.save(); g.strokeStyle="rgba(255,255,255,"+(0.8*a)+")"; g.lineWidth=2; g.beginPath(); g.ellipse(rp.x,wl+ody*0.4,20+rp.t*90,5+rp.t*12,0,0,PI2); g.stroke(); g.restore(); });
    /* l'eau passe par-dessus les bords (coque pas encore assez haute) */
    if(hv&&s.pre){ [hv.xl+hv.wt/2,hv.xr-hv.wt/2].forEach(function(x,j){ for(var q=0;q<3;q++){ var u=(ph*1.6+q/3)%1; circ(c,x+(j?-1:1)*(4+u*10),wl+2+u*u*18,2.2,"rgba(70,140,230,.8)"); } }); }
    /* volume d'eau déplacée (contour) */
    if(hv&&s.fl&&!s.pre){ var a2=st.flash>0?0.6+0.4*Math.sin(ph*12):0.8; g.save(); g.setLineDash([6,4]); g.strokeStyle="rgba(20,90,200,"+a2+")"; g.lineWidth=2.2; g.strokeRect(hv.xl-2,wl,hv.xr-hv.xl+4,yb-wl+2); g.restore();
      chip(c,"eau déplacée = "+F(s.L*s.L*s.d,0)+" cm³",xc,yb+14,"#1b5fc4",{size:f-2.5}); }
    /* ---- vitre avant et armature de la cuve ---- */
    rect(c,tx0,yTop,tx1-tx0,yBot-yTop,null,"rgba(90,110,140,.65)",2);
    ln(c,[tx0,yTop],[tx0+odx,yTop+ody],"rgba(90,110,140,.65)",1.5); ln(c,[tx1,yTop],[tx1+odx,yTop+ody],"rgba(90,110,140,.65)",1.5); ln(c,[tx0+odx,yTop+ody],[tx1+odx,yTop+ody],"rgba(90,110,140,.5)",1.5);
    rect(c,tx0-3,yTop-3,6,yBot-yTop+6,"#7b8799",null,0,2); rect(c,tx1-3,yTop-3,6,yBot-yTop+6,"#7b8799",null,0,2); rect(c,tx0-4,yBot-2,tx1-tx0+8,6,"#5d6878",null,0,2);
    g.save(); g.fillStyle="rgba(255,255,255,.35)"; poly(g,[[tx0+14,yTop+6],[tx0+24,yTop+6],[tx0+12,yBot-10],[tx0+6,yBot-10]]); g.fill(); g.restore();
    /* ---- bec verseur et éprouvette graduée ---- */
    var cw=clamp(W*0.075,28,42), ccx=Math.min(W-cw/2-30,tx1+odx+(W-tx1-odx)/2+6), cTop=wl+30, cBot=yT-8, vmax=Math.max(150,Math.ceil((M2/rl)*1.3/50)*50), Yv=function(v){ return cBot-4-(cBot-4-cTop-10)*v/vmax; };
    g.save(); g.strokeStyle="#7b8799"; g.lineWidth=6; g.lineCap="round"; g.beginPath(); g.moveTo(tx1+1,wl+5); g.lineTo(ccx-4,wl+12); g.stroke(); g.strokeStyle=cl[0]; g.lineWidth=2.5; g.beginPath(); g.moveTo(tx1+2,wl+5); g.lineTo(ccx-5,wl+12); g.stroke(); g.restore();
    if(st.pour>0){ g.save(); g.strokeStyle=liqRGBA(rl,0.85); g.lineWidth=3; g.beginPath(); g.moveTo(ccx-4,wl+13); g.quadraticCurveTo(ccx-1,wl+20,ccx-1,Yv(st.vd)); g.stroke(); g.restore(); circ(c,ccx-1,Yv(st.vd)-2,3,"rgba(255,255,255,.8)"); }
    g.save(); g.fillStyle="rgba(20,40,70,.18)"; g.beginPath(); g.ellipse(ccx,cBot+4,cw*0.9,4,0,0,PI2); g.fill(); g.restore();
    rect(c,ccx-cw*0.85,cBot-2,cw*1.7,8,"#8c97a8",null,0,3);
    var yl=Yv(st.vd); rect(c,ccx-cw/2+2,yl,cw-4,cBot-4-yl,liqRGBA(rl,0.6),null,0,0); g.save(); g.strokeStyle="rgba(255,255,255,.9)"; g.lineWidth=1.6; g.beginPath(); g.moveTo(ccx-cw/2+2,yl+2); g.quadraticCurveTo(ccx,yl-2,ccx+cw/2-2,yl+2); g.stroke(); g.restore();
    rect(c,ccx-cw/2,cTop,cw,cBot-cTop,"rgba(230,240,250,.25)","rgba(90,110,140,.8)",1.8,4); rect(c,ccx-cw/2+4,cTop+6,4,cBot-cTop-14,"rgba(255,255,255,.55)",null,0,2);
    for(var v=0;v<=vmax+1e-9;v+=10){ var yy=Yv(v), big=v%50===0; ln(c,[ccx+cw/2-(big?11:6),yy],[ccx+cw/2,yy],"#3d4a5e",big?1.5:1); if(big&&v>0) T(c,F(v,0),ccx+cw/2+5,yy,{size:9.5,color:"#3d4a5e",align:"left",weight:700}); }
    T(c,"cm³",ccx+cw/2+5,cTop-2,{size:9.5,color:"#3d4a5e",align:"left"});
    var need=M2/rl, yn=Yv(need); ln(c,[ccx-cw/2-8,yn],[ccx+cw/2+2,yn],P.green,2,[4,3]);
    chip(c,"pour flotter",ccx-cw/2-6,yn-12,P.green,{size:f-3.5,align:"right"});
    chip(c,"eau déplacée",ccx,cTop-36,"#1b5fc4",{size:f-3}); chip(c,F(st.vd,1)+" cm³ = "+F(st.vd*rl,1)+" g",ccx,cTop-17,st.vd>=need-0.5?P.green:"#1b5fc4",{size:f-3});
    /* ---- étiquettes ---- */
    chip(c,"pâte : 100 g (62,5 cm³)"+(ch.value>0&&st.demo<0?" + "+ch.value+" g":""),tx0+6,14,P.ink,{size:f-2,align:"left"});
    if(hv&&!s.pre&&st.demo<0&&!hv.wet){ var dx=hv.xr+hv.ox+10, roomR=tx1-dx>112, fb=s.H-s.d, fx=hv.xl-8, roomL=fx-tx0>118;
      if(yb-wl>8){ ln(c,[dx,wl],[dx,yb],P.red,2); if(roomR) chip(c,"tirant d'eau "+F(s.d,2)+" cm",dx+5,(wl+yb)/2,P.red,{size:f-3,align:"left"}); else chip(c,"tirant d'eau "+F(s.d,2)+" cm",tx1-4,yb+34,P.red,{size:f-3,align:"right"}); }
      if(fb>0.02){ ln(c,[fx,hv.yt],[fx,wl],P.green,2); if(roomL) chip(c,"franc-bord "+F(fb,2)+" cm",fx-4,(hv.yt+wl)/2,P.green,{size:f-3,align:"right"}); else chip(c,"franc-bord "+F(fb,2)+" cm",tx0+4,yb+34,P.green,{size:f-3,align:"left"}); } }
    if(st.demo<0&&!drag){ if(geo.gH){ circ(c,geo.gH[0],geo.gH[1],8,"#fff",P.amber,2.4); T(c,"↕",geo.gH[0],geo.gH[1]+1,{size:11,color:P.amber}); }
      if(geo.gL){ circ(c,geo.gL[0],geo.gL[1],8,"#fff",P.amber,2.4); T(c,"↔",geo.gL[0],geo.gL[1]+1,{size:11,color:P.amber}); }
      if(st.hint&&geo.gH) chip(c,s.ball?"tire la pâte vers le haut":"étire la coque (↕ H, ↔ L)",geo.gH[0],geo.gH[1]-20,P.amber,{size:f-3}); }
    var cap=st.demo>=0?s.cap:-1, msgY=yTop-22;
    if(cap===0) chip(c,"100 g de pâte à modeler en boule…",(tx0+tx1)/2,msgY,P.ink,{size:f});
    else if(cap===1||cap===2) chip(c,cap===1?"on la lâche dans l'eau…":"elle coule : 62,5 cm³ d'eau déplacée = 62,5 g < 100 g",(tx0+tx1)/2,msgY,P.red,{size:f-(ph2?1.5:0)});
    else if(cap===3) chip(c,"la même pâte, étirée en coque…",(tx0+tx1)/2,msgY,P.ink,{size:f});
    else if(cap===4&&s.pre) chip(c,"H = "+F(s.H,1)+" cm : pas encore assez d'eau déplacée",(tx0+tx1)/2,msgY,P.amber,{size:f-(ph2?1.5:0)});
    else if(hv===null&&st.demo<0) chip(c,"boule de pâte : elle coule",(tx0+tx1)/2,msgY,P.red,{size:f});
    else if(hv&&hv.wet&&st.demo<0) chip(c,"coule : l'eau entre dans la coque",(tx0+tx1)/2,msgY,P.red,{size:f});
    if(st.flash>0){ var al=Math.min(1,st.flash*2); D.glow(c,xc,wl,sc*6,"#3fbf7f",0.35*al); g.save(); g.globalAlpha=al;
      chip(c,"ELLE FLOTTE !",(tx0+tx1)/2,msgY,P.green,{size:f+5}); chip(c,"dès H = "+F(st.fd,2)+" cm : elle déplace "+F(M2/rl,0)+" cm³ = "+F(M2,0)+" g",(tx0+tx1)/2,msgY+24,P.green,{size:f-2.5}); g.restore(); }
    else if(st.demo<0&&hv&&s.fl) chip(c,"elle flotte",(tx0+tx1)/2,msgY,P.green,{size:f});
    /* ---- valeurs (réglages actuels) ---- */
    var Lv=L.value, Hv=Hh.value, Mv=100+ch.value, Pmax=rl*Lv*Lv*Hv, d=Mv/(rl*Lv*Lv), floats=Hv>0&&d<=Hv+1e-9, fb2=Hv-d, ee=62.5/(Lv*Lv+4*Lv*Hv)*10;
    ro.set(0,F(Mv,0)+" g ("+F(Mv*G/1000,2)+" N)"); ro.set(1,F(Pmax/1000*G,2)+" N"); ro.set(2,Hv>0?F(d,2)+" cm":"—"); ro.set(3,Hv>0?(fb2>=0?F(fb2,2)+" cm":"< 0 : l'eau entre"):"—");
    var msg;
    if(Hv===0) msg="Sans bords, la pâte ne déplace que son propre volume : 62,5 cm³ d'eau soit "+F(62.5*rl,1)+" g &lt; 100 g. <b>Elle coule.</b> Relève les bords !";
    else if(!floats) msg="<b>Naufrage.</b> Pour flotter, il faudrait déplacer "+F(Mv/rl,0)+" cm³ de liquide, mais la coque ne peut en déplacer que "+F(Lv*Lv*Hv,0)+" cm³ au maximum (L²·H). Il faudrait H ≥ "+F(d,2)+" cm : agrandis la coque ou retire de la cargaison.";
    else msg="<b>Elle flotte.</b> Elle déplace M/ρ = "+F(Mv/rl,0)+" cm³, soit un tirant d'eau de "+F(d,2)+" cm (elle flotte dès H = "+F(d,2)+" cm). Marge : encore "+F(rl*Lv*Lv*Hv-Mv,0)+" g de cargaison possibles. Épaisseur des parois ≈ "+F(ee,1)+" mm (modèle simplifié).";
    nt.set(msg,floats?"ok":"warn");
  });
});
/* ---------- 3 · Ludion ---------- */
SIM("p3-c10-ludion", function(k,S){
  var c = mkc(k,1.0,1.25);
  var dp = k.slider("Pression de la main (en plus)",0,60,2,0,"kPa");
  var ro = k.readouts(["Volume d'air dans la pipette","Poids du ludion","Poussée d'Archimède","Bilan"]);
  var nt = k.note("","");
  var Vg=0.40, mg=0.90, Vc=1.00, Va0=0.62, p0=101.3, y=0, rho=1, ph=0, geo={};
  k.button("Replacer le ludion en haut",function(){ y=0; });
  function calc(){ var pk=p0+dp.value+9.81*y; var Va=Va0*p0/pk; if(Va>Vc) Va=Vc; var Vw=Vc-Va; var Pw=(mg+rho*Vw)*G, Pi=rho*(Vg+Vc)*G; return {Va:Va,Pw:Pw,Pi:Pi,net:Pi-Pw}; }
  var lp=k.loop(function(dt){ ph+=dt; var r=calc(), v=clamp(-r.net*0.1,-0.12,0.12); y+=v*dt; if(y<0) y=0; if(y>0.20) y=0.20; k.redraw(); }); lp.play();
  c.pointer(function(ty,p){ if(ty==="down"&&p.x>geo.bx-30&&p.x<geo.bx+geo.bw+30){ dp.set(50); k.redraw(); } if(ty==="up"){ dp.set(0); k.redraw(); } });
  k.draw(function(){
    paper(c,"#f9fafd","#eef2f8"); var W=c.W,H=c.H,f=fs(c), g=c.ctx, r=calc();
    var bw=W*0.3, bx=W*0.16, top=30, bh=H-70, sc=bh*0.8/0.24; geo={bx:bx,bw:bw};
    var sq=clamp(dp.value/60,0,1)*7;
    /* bouteille (se déforme quand on presse) */
    g.save(); g.beginPath(); g.moveTo(bx+bw*0.3,top-14); g.lineTo(bx+bw*0.3,top+8); g.quadraticCurveTo(bx,top+16,bx+sq,top+60); g.lineTo(bx+sq,top+bh-16); g.quadraticCurveTo(bx+sq,top+bh,bx+bw*0.25,top+bh); g.lineTo(bx+bw*0.75,top+bh); g.quadraticCurveTo(bx+bw-sq,top+bh,bx+bw-sq,top+bh-16); g.lineTo(bx+bw-sq,top+60); g.quadraticCurveTo(bx+bw,top+16,bx+bw*0.7,top+8); g.lineTo(bx+bw*0.7,top-14); g.closePath();
    var gr=g.createLinearGradient(bx,0,bx+bw,0); gr.addColorStop(0,"rgba(120,180,245,.5)"); gr.addColorStop(0.5,"rgba(170,210,250,.35)"); gr.addColorStop(1,"rgba(110,170,240,.55)"); g.fillStyle=gr; g.fill(); g.strokeStyle=P.ink; g.lineWidth=2.6; g.stroke(); g.clip();
    rect(c,bx,top-14,bw,22,"#fff",null,0,0); g.restore(); rect(c,bx+bw*0.28,top-20,bw*0.44,10,"#e24a3a","#7a2016",1.8,3);
    ln(c,[bx+bw*0.3,top+22],[bx+bw*0.7,top+22],P.acc,1.5,[5,4]); chip(c,"air",bx+bw*0.5,top+34,P.grey,{size:f-3});
    /* mains */
    if(dp.value>0){ var al=dp.value/60; D.arrow(c,bx-40,top+bh*0.5,bx-4+sq,top+bh*0.5,P.red,2+al*3); D.arrow(c,bx+bw+40,top+bh*0.5,bx+bw+4-sq,top+bh*0.5,P.red,2+al*3); chip(c,F(dp.value,0)+" kPa",bx+bw/2,top+bh+16,P.red,{size:f-1}); }
    else chip(c,"appuie sur la bouteille",bx+bw/2,top+bh+16,P.grey,{size:f-2});
    /* ludion */
    var lx=bx+bw/2, ly=top+44+y*sc, ph2=44; rect(c,lx-9,ly,18,ph2,"rgba(255,255,255,.8)",P.ink,2,8);
    var ah=ph2*(r.Va/Vc); rect(c,lx-7,ly+3,14,Math.max(2,ah-3),"#f2f8ff",null,0,5); rect(c,lx-7,ly+ah,14,Math.max(0,ph2-ah-3),"rgba(80,150,235,.75)",null,0,4);
    circ(c,lx,ly-6,8,"#e24a3a","#7a2016",1.8); ln(c,[lx-12,ly+ph2+2],[lx-12,ly+ph2-6],P.ink,2);
    for(var i=0;i<4;i++){ var t=((ph*0.25+i/4)%1); circ(c,bx+bw*(0.2+0.6*((i*37)%10)/10),top+bh-t*bh*0.8,2,"rgba(255,255,255,.7)"); }
    lab(c,"air",lx+34,ly+ah*0.45,P.grey,{size:f-2.5,align:"left",bg:false}); lab(c,"eau",lx+34,ly+ah+(ph2-ah)*0.5+2,P.acc,{size:f-2.5,align:"left",bg:false});
    /* diagramme des forces */
    var gx=W*0.66, gy=H*0.5; D.panel(c,W*0.54,8,W*0.44,H-16,{shadow:false,title:"Forces (mN)"});
    var s=Math.min(4.2,(H*0.34)/Math.max(r.Pw,r.Pi)); fArrow(c,gx-6,gy,gx-6,gy+r.Pw*s,P.red,"",{}); fArrow(c,gx+34,gy,gx+34,gy-r.Pi*s,P.green,"",{});
    chip(c,"P "+F(r.Pw,2),gx-6,gy+r.Pw*s+16,P.red,{size:f-2}); chip(c,"Π "+F(r.Pi,2),gx+34,gy-r.Pi*s-14,P.green,{size:f-2});
    chip(c,r.net>0.005?"monte":r.net<-0.005?"descend":"équilibre",W*0.76,H-24,r.net>0.005?P.green:r.net<-0.005?P.red:P.grey,{size:f});
    ro.set(0,F(r.Va,3)+" cm³"); ro.set(1,F(r.Pw,2)+" mN"); ro.set(2,F(r.Pi,2)+" mN"); ro.set(3,r.net>0.005?"monte":r.net<-0.005?"descend":"équilibre");
    nt.set(Math.abs(r.net)<=0.005?"Poussée et poids s'équilibrent ("+F(r.Pi,2)+" mN) : le ludion reste immobile (équilibre instable : la moindre variation de pression le fait monter ou descendre).":r.net>0?"Poussée "+F(r.Pi,2)+" mN &gt; poids "+F(r.Pw,2)+" mN : le ludion <b>monte</b>. Relâche la pression : la bulle se détend et le ludion remonte.":"Poids "+F(r.Pw,2)+" mN &gt; poussée "+F(r.Pi,2)+" mN : le ludion <b>descend</b>. La bulle s'est comprimée ("+F(r.Va,3)+" cm³), de l'eau est entrée dans la pipette : il est plus lourd, alors que la poussée n'a pas changé.","ok");
  });
});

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
