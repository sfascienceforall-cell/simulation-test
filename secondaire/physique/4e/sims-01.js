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
/* ===== PX : aides de dessin et d'interaction communes aux simulations de Physique 4e (chargé avec sims-01.js) ===== */
window.PX = (function(){
  var S = window.SFA, X = {};
  function pal(){ return S.draw.palette; }
  X.G = 9.8;
  X.ink = "#0f1b2d"; X.mute = "#5f6b7a";
  /* canvas dont la hauteur dépend de la largeur : ratio « bureau » au-dessus de 460 px, ratio « téléphone » en dessous */
  X.canvas = function(k, desk, phone){
    var c = k.canvas(0, {ratio:desk});
    Object.defineProperty(c, "ratio", {get:function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return w < 460 ? (phone || desk) : desk; }, configurable:true});
    c.resize();
    return c;
  };
  X.phone = function(c){ return c.W < 460; };
  X.lin = function(c, x0, y0, x1, y1, stops){
    var g = c.ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g;
  };
  /* fond dégradé sur tout le canevas (ciel, laboratoire…) */
  X.bg = function(c, top, bot){
    var ctx = c.ctx; ctx.save(); ctx.fillStyle = X.lin(c, 0, 0, 0, c.H, [[0, top], [1, bot]]); ctx.fillRect(0, 0, c.W, c.H); ctx.restore();
  };
  /* sol : bande herbe/terre/dalle */
  X.ground = function(c, y, col, h){
    var ctx = c.ctx; h = h || (c.H - y); ctx.save();
    ctx.fillStyle = X.lin(c, 0, y, 0, y + h, [[0, col || "#9aa7b5"], [1, S.draw.tint(col || "#9aa7b5", 0.55)]]); ctx.fillRect(0, y, c.W, h);
    ctx.fillStyle = "rgba(15,27,45,.18)"; ctx.fillRect(0, y, c.W, 1.5); ctx.restore();
  };
  /* sphère ombrée */
  X.ball = function(c, x, y, r, col, opt){
    var ctx = c.ctx; opt = opt || {}; ctx.save();
    if (opt.shadowY != null){ ctx.fillStyle = "rgba(15,27,45," + (opt.shadowA || 0.18) + ")"; ctx.beginPath(); ctx.ellipse(x, opt.shadowY, r * 0.95, r * 0.28, 0, 0, 6.2832); ctx.fill(); }
    var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.4, r * 0.1, x, y, r * 1.05);
    g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(0.28, col); g.addColorStop(1, shade(col, -0.42));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.stroke(); ctx.restore();
  };
  function hex2rgb(h){ h = String(h); if (/^#[0-9a-f]{3}$/i.test(h)) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [128, 128, 128]; }
  function shade(col, f){ var r = hex2rgb(col); return "rgb(" + r.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; }
  X.shade = shade;
  /* personnage : (x, y) = pieds ; h = hauteur ; dir = ±1 ; opt {col, skin, arm} */
  X.person = function(c, x, y, h, opt){
    opt = opt || {}; var ctx = c.ctx, col = opt.col || "#1f4b9e", dir = opt.dir || 1, sk = opt.skin || "#f0c9a0";
    ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); ctx.lineCap = "round"; ctx.lineJoin = "round";
    var u = h / 100, sw = opt.step || 0;   /* sw : balancement des jambes (−1 à 1) */
    ctx.fillStyle = "rgba(15,27,45,.16)"; ctx.beginPath(); ctx.ellipse(0, 0, 17 * u, 4 * u, 0, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = "#233047"; ctx.lineWidth = 8 * u;
    ctx.beginPath(); ctx.moveTo(-3 * u, -46 * u); ctx.lineTo((-3 + 11 * sw) * u, -3 * u); ctx.moveTo(3 * u, -46 * u); ctx.lineTo((3 - 11 * sw) * u, -3 * u); ctx.stroke();
    ctx.fillStyle = col; X.rr(ctx, -12 * u, -84 * u, 24 * u, 42 * u, 9 * u); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 7 * u; ctx.beginPath(); ctx.moveTo(0, -76 * u);
    ctx.lineTo((opt.armX == null ? 9 : opt.armX) * u, (opt.armY == null ? -56 : opt.armY) * u); ctx.stroke();
    ctx.fillStyle = sk; ctx.beginPath(); ctx.arc(0, -92 * u, 10 * u, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "#3b2a1c"; ctx.beginPath(); ctx.arc(-1 * u, -95 * u, 10 * u, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
    ctx.restore();
  };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.cloud = function(c, x, y, s, a){
    var ctx = c.ctx; ctx.save(); ctx.fillStyle = "rgba(255,255,255," + (a == null ? 0.85 : a) + ")";
    [[0, 0, 14], [14, -6, 17], [32, 0, 13], [16, 4, 14]].forEach(function(p){ ctx.beginPath(); ctx.arc(x + p[0] * s, y + p[1] * s, p[2] * s, 0, 6.2832); ctx.fill(); });
    ctx.restore();
  };
  /* règle verticale graduée : (x, yBas) → yHaut pour v0…v1 ; renvoie la fonction v→y */
  X.vruler = function(c, x, yb, yt, v0, v1, step, unit, opt){
    opt = opt || {}; var ctx = c.ctx, Y = function(v){ return yb - (v - v0) / (v1 - v0) * (yb - yt); };
    ctx.save(); ctx.strokeStyle = opt.col || "#8a95a3"; ctx.fillStyle = opt.col || "#5f6b7a"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x, yb); ctx.lineTo(x, yt); ctx.stroke();
    ctx.font = "700 10.5px Mulish, system-ui, sans-serif"; ctx.textAlign = opt.right ? "left" : "right"; ctx.textBaseline = "middle";
    var minpx = 22, k = Math.max(1, Math.ceil(minpx / Math.abs(Y(v0 + step) - Y(v0))));
    for (var v = Math.ceil(v0 / step) * step, i = 0; v <= v1 + 1e-9; v += step, i++){
      var y = Y(v), big = Math.round((v - v0) / step) % k === 0;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (opt.right ? 1 : -1) * (big ? 7 : 4), y); ctx.stroke();
      if (big) ctx.fillText(S.fmt(v, step < 1 ? 1 : 0), x + (opt.right ? 1 : -1) * 10, y);
    }
    if (unit){ ctx.textAlign = "center"; ctx.textBaseline = "bottom"; ctx.fillText(unit, x, yt - 4); }
    ctx.restore(); return Y;
  };
  /* ligne de cote : double flèche entre (x1,y1) et (x2,y2) avec étiquette au milieu */
  X.dim = function(c, x1, y1, x2, y2, txt, col, off){
    var D = S.draw; col = col || pal().amber; D.line(c, x1, y1, x2, y2, col, 1.6);
    var a = Math.atan2(y2 - y1, x2 - x1), t = 6;
    [[x1, y1, 1], [x2, y2, -1]].forEach(function(p){ var ctx = c.ctx; ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(p[0], p[1]);
      ctx.lineTo(p[0] + p[2] * t * Math.cos(a - 0.4), p[1] + p[2] * t * Math.sin(a - 0.4)); ctx.lineTo(p[0] + p[2] * t * Math.cos(a + 0.4), p[1] + p[2] * t * Math.sin(a + 0.4)); ctx.fill(); ctx.restore(); });
    if (txt) D.label(c, txt, (x1 + x2) / 2 + (off ? off[0] : 0), (y1 + y2) / 2 + (off ? off[1] : 0), {color:col});
  };
  /* poignée à saisir : disque blanc cerclé de la couleur + éclat ; hint = texte facultatif */
  X.grip = function(c, x, y, col, hint, r){
    var ctx = c.ctx; r = r || 9; col = col || pal().red; ctx.save();
    S.draw.glow(c, x, y, r * 3, col, 0.32);
    ctx.fillStyle = "#fff"; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r * 0.35, 0, 6.2832); ctx.fill(); ctx.restore();
    if (hint) S.draw.label(c, hint, x, y - r - 12, {color:col, size:11});
  };
  /* saisie à la souris / au doigt : get() renvoie des poignées {x, y, r, set(px, py), tip?} ; redessin par k.redraw() */
  X.drag = function(k, c, get, onEnd){
    var act = null;
    function near(p){
      var best = null, bd = 1e9, hs = get() || [];
      hs.forEach(function(h){ if (!h) return; var d = Math.hypot(h.x - p.x, h.y - p.y), rr = (h.r || 12) + 12; if (d < rr && d < bd){ best = h; bd = d; } });
      return best;
    }
    c.pointer(function(type, p){
      if (type === "down"){ act = near(p); if (act){ c.cv.style.cursor = "grabbing"; act.set(p.x, p.y); k.redraw(); } }
      else if (type === "drag"){ if (act){ act.set(p.x, p.y); k.redraw(); } }
      else if (type === "move"){ c.cv.style.cursor = near(p) ? "grab" : "default"; }
      else if (type === "up"){ if (act && onEnd) onEnd(); act = null; c.cv.style.cursor = "default"; }
    });
  };
  /* pastille d'état (✓ / ✗) en haut du canevas */
  X.badge = function(c, txt, ok, x, y){
    var P = pal(); S.draw.label(c, txt, x == null ? c.W / 2 : x, y == null ? 16 : y, {color:ok ? P.green : P.red, size:12, weight:800});
  };

  /* route : ciel, collines, herbe, bitume avec lignes ; renvoie le centre vertical de la chaussée */
  X.road = function(c, y, h, off, opt){
    opt = opt || {}; var ctx = c.ctx; if (opt.bg !== false) X.bg(c, "#cfe3f7", "#eef6fd");
    ctx.save(); ctx.fillStyle = "#cfe3cf"; ctx.beginPath(); ctx.moveTo(0, y);
    for (var x = 0; x <= c.W; x += 8) ctx.lineTo(x, y - 14 - 9 * Math.sin(x / 70 + 1) - 5 * Math.sin(x / 31)); ctx.lineTo(c.W, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = X.lin(c, 0, y - 6, 0, c.H, [[0, "#9fc58b"], [1, "#82ae72"]]); ctx.fillRect(0, y - 6, c.W, c.H - y + 6);
    ctx.fillStyle = X.lin(c, 0, y, 0, y + h, [[0, "#6b7787"], [1, "#4c5767"]]); ctx.fillRect(0, y, c.W, h);
    ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(0, y + 2, c.W, 1.5); ctx.fillRect(0, y + h - 3.5, c.W, 1.5);
    if (!opt.nodash){ ctx.fillStyle = "rgba(255,255,255,.75)"; var o = ((off || 0) % 36 + 36) % 36; for (var q = -36 + o; q < c.W; q += 36) ctx.fillRect(q, y + h / 2 - 1, 18, 2.2); }
    ctx.restore(); return y + h / 2;
  };
  X.fs = function(c, a){ return c.W < 460 ? Math.max(10.5, a - 1) : a; };
  return X;
})();

/* ---- remplacements plus soignés des aides de page.js (mêmes signatures) : étiquettes lisibles, barres arrondies, voiture dessinée ---- */
(function(){
  var S = window.SFA, P4 = window.P4;
  if (!P4 || P4._px) return; P4._px = true;
  /* étiquette sur pastille blanche : reste lisible sur une grille ou une courbe, 11,5 px minimum */
  P4.label = function(c, s, x, y, color, align){
    S.draw.text(c, s, x, y, {size:c.W < 460 ? 11.5 : 12, color:color || "#2c3a4e", align:align || "center", bg:"rgba(255,255,255,.8)"});
  };
  P4.bars = function(c, items, opts){
    var ctx = c.ctx, ph = c.W < 460, L = 0, R = ph ? 66 : 78, rowH = c.H / items.length, lo = opts.lo, hi = opts.hi;
    var X = function(v){ return L + (v - lo) / (hi - lo) * (c.W - L - R); };
    ctx.save(); ctx.font = "800 " + (ph ? 12 : 13) + "px Mulish, system-ui, sans-serif"; items.forEach(function(it){ L = Math.max(L, ctx.measureText(it.n).width + 14); }); ctx.restore(); L = Math.max(L, ph ? 40 : 52);
    var X = function(v){ return L + (v - lo) / (hi - lo) * (c.W - L - R); };
    c.clear();
    ctx.save(); ctx.strokeStyle = "#a3adba"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X(0), 3); ctx.lineTo(X(0), c.H - 3); ctx.stroke(); ctx.restore();
    items.forEach(function(it, i){
      var y = i * rowH + rowH / 2, h = Math.min(24, rowH * 0.62), x0 = X(0), x1 = X(it.v), bx = Math.min(x0, x1), bw = Math.max(2, Math.abs(x1 - x0));
      ctx.save(); ctx.fillStyle = "#eef1f5"; PX.rr(ctx, L, y - h / 2, c.W - L - R, h, 6); ctx.fill();
      var g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, it.col); g.addColorStop(1, PX.shade(it.col, -0.25));
      ctx.fillStyle = g; PX.rr(ctx, bx, y - h / 2, bw, h, 6); ctx.fill(); ctx.restore();
      S.draw.text(c, it.n, 6, y, {size:ph ? 12 : 13, color:it.col, align:"left", weight:800});
      S.draw.text(c, (opts.fmt || function(v){ return S.fmt(v, 0); })(it.v) + " " + (opts.unit || ""), c.W - R + 8, y, {size:ph ? 11.5 : 12.5, color:"#2c3a4e", align:"left"});
    });
  };
  /* voiture de profil : carrosserie dégradée, vitres, roues à jantes ; (x, y) = milieu de la voiture, y = sol */
  P4.car = function(c, x, y, w, color, dir){
    var ctx = c.ctx, h = w * 0.4, col = color || "#1e3f8f", u = w / 100; ctx.save(); ctx.translate(x, y); if (dir < 0) ctx.scale(-1, 1);
    ctx.fillStyle = "rgba(15,27,45,.18)"; ctx.beginPath(); ctx.ellipse(0, 0, w * 0.5, 3.5 * u + 1, 0, 0, 6.2832); ctx.fill();
    var g = ctx.createLinearGradient(0, -h, 0, -4 * u); g.addColorStop(0, PX.shade(col, 0.25)); g.addColorStop(1, PX.shade(col, -0.2));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-50 * u, -9 * u); ctx.lineTo(-50 * u, -20 * u); ctx.quadraticCurveTo(-48 * u, -27 * u, -38 * u, -28 * u); ctx.lineTo(-24 * u, -30 * u);
    ctx.lineTo(-14 * u, -43 * u); ctx.lineTo(16 * u, -43 * u); ctx.lineTo(30 * u, -29 * u); ctx.lineTo(44 * u, -26 * u); ctx.quadraticCurveTo(50 * u, -24 * u, 50 * u, -16 * u); ctx.lineTo(50 * u, -9 * u); ctx.closePath(); ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.stroke();
    ctx.fillStyle = "rgba(214,232,250,.95)"; ctx.beginPath(); ctx.moveTo(-18 * u, -30 * u); ctx.lineTo(-11 * u, -40 * u); ctx.lineTo(-1 * u, -40 * u); ctx.lineTo(-1 * u, -30 * u); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(3 * u, -30 * u); ctx.lineTo(3 * u, -40 * u); ctx.lineTo(14 * u, -40 * u); ctx.lineTo(24 * u, -30 * u); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ffe08a"; ctx.fillRect(46 * u, -21 * u, 4 * u, 4 * u); ctx.fillStyle = "#e0562f"; ctx.fillRect(-50 * u, -20 * u, 3 * u, 4 * u);
    [-30, 30].forEach(function(dx){ ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(dx * u, -8 * u, 9 * u, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#c9d1dc"; ctx.beginPath(); ctx.arc(dx * u, -8 * u, 4.2 * u, 0, 6.2832); ctx.fill(); });
    ctx.restore();
  };
})();

/* Physique 4e · chapitre 1 · Mouvement et vitesse */
/* <v8 p4-c01-voiture> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une route graduée comme une règle, une voiture en volume, et la droite x(t) qui se trace dessous en même temps */
var Q = D.Q, H = 620, CX = "#1a5fa8", CV = "#c8372d", CP = "#a85a00", nz = D.nz;
SFA.sim({
  id:"p4-c01-voiture", ch:"c01", tag:"Graphes",
  titre:"La voiture et son graphique x(t)",
  resume:"Fais rouler une voiture sur une route graduée : sa position et sa vitesse se lisent sur le graphique.",
  but:"Glisse la maquette pour la tourner. Attrape la voiture pour choisir d'où elle part, ou la pointe de la flèche rouge pour changer sa vitesse, puis regarde comment la droite x(t) change. Glisse aussi sur le graphique pour choisir l'instant.",
  aRetenir:"Pour un mouvement rectiligne uniforme, x(t) est une droite et sa pente est la vitesse : v = Δx/Δt. Pour passer de m/s à km/h, on multiplie par 3,6.",
  piege:"La pente du graphique donne la vitesse, pas la position. Deux droites parallèles = même vitesse, même si elles ne démarrent pas au même endroit.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 30, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), T = 0, vv = 10, xx = -20, lo = -30, hi = 90, run = true, fin = 0;
    var v = k.slider("Vitesse v", -20, 30, 1, 10, "m/s", function(){ stop(); }), x0 = k.slider("Position de départ x₀", -40, 40, 5, -20, "m", function(){ stop(); }), ts = k.slider("Instant t", 0, 10, 0.1, 0, "s", function(z){ stop(); run = false; T = +z; });
    k.button("▶ Faire rouler", function(){ stop(); if (T >= 10) T = 0; run = true; fin = 0; }, true); k.button("❚❚ Pause", function(){ stop(); run = false; }); k.button("↺ Départ", function(){ stop(); run = false; T = 0; });
    var demo = D.demo(k, function(){ orb.remet(); run = true; lo = -30; hi = 90; drive(0); }), ro = k.readouts(["Position x(t)", "v en m/s", "v en km/h", "Δx entre 6 s et 8 s"]), nt = D.note(k);
    function stop(){ if (demo.on){ v.set(Math.round(v.value)); x0.set(Math.round(x0.value / 5) * 5); fin = 0; } demo.stop(); vv = +v.value; xx = +x0.value; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ vv = t < 15 ? 10 : t < 20 ? 5 : -8; xx = va(t, [[20, -20], [20.8, 60]]);
      T = t < 10.4 ? D.clamp((t - 1) * 10 / 6, 0, 10) : t < 15 ? 6 + 2 * D.ease(D.u(t, 10.8, 12.8)) : t < 20 ? D.clamp((t - 15.4) * 2.6, 0, 10) : D.clamp((t - 21) * 2.6, 0, 10); v.set(vv); x0.set(xx); ts.set(T); }
    /* instants où la pente est montrée sur le graphique */
    function pente(t){ return t >= 10.4 && t < 15 || t >= 25.2; }
    var TI = [[0, "Où sera-t-elle dans 10 secondes ?"],
      [3, [["10 m de plus", CX], [" chaque seconde"]]],
      [7, [["Au bout de 10 s : "], ["80 m", CX]], ["−20 + 10 × 10 = 80"]],
      [10.4, [["La pente, c'est la vitesse : "], ["10 m/s", CV]], ["20 m en 2 s : 20 ÷ 2 = 10"]],
      [15, [["À "], ["5 m/s", CV], [", la droite est moins raide"]]],
      [20, [["À "], ["−8 m/s", CV], [", la voiture recule"]], ["la droite descend"]],
      [25.2, "La pente donne la vitesse", ["ici, −16 m en 2 s : −8 m/s"]]];
    var A0 = -1.36, AL = 2.72, B1 = 0.50, EP = 0.24, KV = 0.029, ZF = 0.45; function ax(x){ return A0 + (x - lo) / (hi - lo) * AL; }
    function vise(){ var xe = xx + 10 * vv, g = Math.max(10, Math.abs(xe - xx) * 0.09), a = Math.min(xx, xe) - g, b = Math.max(xx, xe) + g, m; if (b - a < 60){ m = (a + b) / 2; a = m - 30; b = m + 30; } return [Math.floor(a / 10) * 10, Math.ceil(b / 10) * 10]; }
    /* ---- gestes : la pointe de la flèche, la voiture, le graphique ---- */
    c.pointer(function(type, q){ var p = V.pt(q), g = G, n = null; if (!g.E) return; if (Math.hypot(p.x - g.tip[0], p.y - g.tip[1]) < 20) n = "v"; else if (Math.abs(p.x - g.car[0]) < g.r && Math.abs(p.y - g.car[1]) < g.r * 0.75) n = "x"; else if (p.y > 424) n = "t";
      if (orb.geste(type, p, n || drag || p.y > 412)) return; if (type === "move"){ c.cv.style.cursor = n ? (n === "t" ? "ew-resize" : "grab") : p.y < 412 ? "grab" : "default"; return; }
      if (type === "down" && n){ stop(); drag = {n:n, x:p.x, y:p.y, v:vv, p:xx + vv * T, run:run}; if (n === "t") run = false; }
      if (drag && drag.n === "t" && (type === "down" || type === "drag")){ T = D.clamp(Math.round(g.A.ix(p.x) * 10) / 10, 0, 10); ts.set(T); } else if (drag && type === "drag"){ var da = ((p.x - drag.x) * g.E[0] + (p.y - drag.y) * g.E[1]) / (g.E[0] * g.E[0] + g.E[1] * g.E[1]); if (drag.n === "v") v.set(D.clamp(Math.round(drag.v + da / KV), -20, 30)); else x0.set(D.clamp(Math.round((drag.p + da / AL * (hi - lo) - vv * T) / 5) * 5, -40, 40)); vv = +v.value; xx = +x0.value; }
      if (type === "up") drag = null; });
    /* ---- voiture en volume : profil extrudé, vitres, roues qui tournent ; s = sens (1 ou −1) ---- */
    var PF = [[-0.50, 0.07], [-0.505, 0.20], [-0.46, 0.245], [-0.30, 0.265], [-0.17, 0.405], [0.13, 0.405], [0.29, 0.270], [0.46, 0.225], [0.505, 0.17], [0.50, 0.07]];
    function auto(ctx, Y, a, s, tour){ var L = 0.66, w = 0.15, n = Y.n, co = n ? "#2f66b5" : "#2f78d6", vi = n ? "#14243f" : "#21364f", i, P = PF.map(function(p){ return [a + s * p[0] * L, p[1] * L]; }), F = []; function cote(l, b, col){ Y.poly(ctx, l.map(function(p){ return [a + s * p[0] * L, b, p[1] * L]; }), col); }
      Y.poly(ctx, [[a - L * 0.52, -w, 0.002], [a + L * 0.60, -w, 0.002], [a + L * 0.60, w * 1.5, 0.002], [a - L * 0.52, w * 1.5, 0.002]], n ? "#000814" : "#26384d", 0.25);
      [-0.30, 0.30].forEach(function(f){ roue(ctx, Y, a + s * f * L, -w + 0.02, tour); });
      for (i = 0; i < P.length - 1; i++) F.push([P[i], P[i + 1], i]); F.sort(function(p, q){ return p[0][0] + p[1][0] - q[0][0] - q[1][0]; }); F.forEach(function(f){ var g = f[2], m = g === 3 || g === 5, e = (f[1][0] - f[0][0]) * s, t = g === 4 || g === 2 || g === 6; Y.poly(ctx, [[f[0][0], -w, f[0][1]], [f[1][0], -w, f[1][1]], [f[1][0], w, f[1][1]], [f[0][0], w, f[0][1]]], m ? D.shade(co, 0.18) : t ? D.shade(co, 0.26) : D.shade(co, -0.24)); if (m) Y.poly(ctx, [[D.lerp(f[0][0], f[1][0], 0.08), -w + 0.03, D.lerp(f[0][1], f[1][1], 0.08)], [D.lerp(f[0][0], f[1][0], 0.9), -w + 0.03, D.lerp(f[0][1], f[1][1], 0.9)], [D.lerp(f[0][0], f[1][0], 0.9), w - 0.03, D.lerp(f[0][1], f[1][1], 0.9)], [D.lerp(f[0][0], f[1][0], 0.08), w - 0.03, D.lerp(f[0][1], f[1][1], 0.08)]], vi); });
      cote(PF, w, D.shade(co, -0.06)); cote([[-0.285, 0.275], [-0.175, 0.385], [-0.035, 0.385], [-0.035, 0.275]], w + 0.002, vi); cote([[0.0, 0.275], [0.0, 0.385], [0.115, 0.385], [0.245, 0.275]], w + 0.002, vi); cote([[-0.25, 0.30], [-0.20, 0.35], [-0.17, 0.35], [-0.22, 0.30]], w + 0.003, n ? "#4a6fa8" : "#6f93bd"); cote([[-0.505, 0.115], [-0.505, 0.14], [0.505, 0.14], [0.505, 0.115]], w + 0.002, D.shade(co, -0.28));
      /* phare à l'avant, feu à l'arrière, sur la face tournée vers nous */
      var av = s > 0, fa = a + (av ? 0.505 : 0.505) * L + 0.002; [-w + 0.025, w - 0.085].forEach(function(b){ Y.poly(ctx, [[fa, b, 0.118 * L / 0.66 + 0.005], [fa, b + 0.06, 0.118 * L / 0.66 + 0.005], [fa, b + 0.06, 0.165 * L + 0.045], [fa, b, 0.165 * L + 0.045]].map(function(q, j){ return [q[0], q[1], j < 2 ? 0.085 : 0.118]; }), av ? "#ffe08a" : "#ff5a4a"); });
      [-0.30, 0.30].forEach(function(f){ roue(ctx, Y, a + s * f * L, w + 0.008, tour); }); }
    function roue(ctx, Y, a, b, tour){ var r = 0.068; Y.plan(ctx, [a, b, r], [r, 0, 0], [0, 0, r], function(x){ x.fillStyle = Y.n ? "#0a1322" : "#1c2a3c"; x.beginPath(); x.arc(0, 0, 1, 0, 6.2832); x.fill(); x.fillStyle = Y.n ? "#9fb3d1" : "#dbe3ec"; x.beginPath(); x.arc(0, 0, 0.60, 0, 6.2832); x.fill(); x.strokeStyle = Y.n ? "#0a1322" : "#4b5c72"; x.lineWidth = 0.17; for (var i = 0; i < 5; i++){ var z = -tour / r + i * 1.25664; x.beginPath(); x.moveTo(0, 0); x.lineTo(0.56 * Math.cos(z), 0.56 * Math.sin(z)); x.stroke(); } }); }
    function pas(d){ return d <= 70 ? 10 : d <= 150 ? 20 : d <= 260 ? 40 : 50; }
    function num(z){ return z < 0 ? "(" + nz(z, 1) + ")" : nz(z, 1); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), Tr = Math.round(T * 10) / 10, X = xx + vv * T, Xr = Math.round((Math.round(xx) + vv * Tr) * 10) / 10, sXr = nz(Xr, 1), st = pas(hi - lo), i, pe = on ? pente(t) : true, te = on && t < 15 ? T : 8, sn = vv < 0 ? -1 : 1;
      ctx.save(); ctx.translate(-V.ox, 0); Q.fond(ctx, c.W / V.sc, c.H / V.sc); ctx.restore();
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, vv === 0 ? [["Immobile à "], [nz(xx, 0) + " m", CX]] : [["À " + nz(Tr, 1) + " s, elle est à "], [sXr + " m", CX]], vv === 0 ? ["v = 0 : la droite est horizontale"] : [nz(vv, 0) + " m/s, soit " + nz(vv * 3.6, 1) + " km/h : la droite " + (vv > 0 ? "monte" : "descend"), nz(vv, 0) + " m/s = " + nz(vv * 3.6, 1) + " km/h"]);
      var SS = Math.min(W / 3.76, 113), Y = Q.cadre(SS, W * 0.5, mob ? 226 : 229, dk, orb, [[-1.55, -0.55, 0.42], [1.55, -0.55, 0.42], [-1.55, 0.55, 0], [-1.55, 0.55, -0.24], [1.55, 0.55, -0.24], [1.55, -0.55, -0.24]], W, 84, 400), I = Y.I, ac = ax(X), e0 = I(0, 0, 0), e1 = I(1, 0, 0), bl = dk ? "#7db2ff" : "#1a5fa8"; G.E = [e1[0] - e0[0], e1[1] - e0[1]];
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, lo.toFixed(2) + "/" + hi.toFixed(2), function(x){ Y.socle(x, -1.5, 1.5, -B1, B1, {sol:"herbe", ep:EP}); var z, r = dk ? "#2a3a52" : "#8793a3", bd = dk ? "#8fa5c4" : "#f4f7fa";
          Y.poly(x, [[-1.5, -0.25, 0], [1.5, -0.25, 0], [1.5, 0.25, 0], [-1.5, 0.25, 0]], r); [-0.235, 0.22].forEach(function(b){ Y.poly(x, [[-1.5, b, 0], [1.5, b, 0], [1.5, b + 0.015, 0], [-1.5, b + 0.015, 0]], bd); });
          /* la tranche du socle sert de règle graduée */
          for (z = Math.ceil(lo / 10 - 1e-6) * 10; z <= hi + 1e-6; z += 10){ var a = ax(z), gr = Math.abs(z / st - Math.round(z / st)) < 1e-6; if (a < -1.48 || a > 1.48) continue; D.line(x, [I(a, B1 + 0.05, 0), I(a, B1 + 0.05, gr ? -0.07 : -0.04)], "#ffffff", gr ? 2 : 1.2); if (gr) D.line(x, [I(a, 0.25, 0.001), I(a, 0.32, 0.001)], bd, 1.6);
            if (gr) Y.plan(x, [a, B1 + 0.05, -0.152], [1 / SS, 0, 0], [0, 0, -1 / SS], function(y){ D.T(y, nz(z, 0) + (Math.abs(z) < 1e-6 ? " m" : ""), 0, 0, {s:mob ? 13 : 15, w:800, c:"#ffffff"}); }); } });
        /* arbres et drapeau de l'origine, derrière la route ; une marque au sol par seconde écoulée */
        var fond = [[0.30, -0.41, 0.29], [1.28, -0.41, 0.34]].map(function(a){ return [a[0], a[1], function(){ Y.arbre(ctx, a[0], a[1], a[2], T0); }]; }), az = ax(0); if (az > -1.45 && az < 1.45) fond.push([az, -0.31, function(){ var c1 = dk ? "#ff8a80" : "#d8412f", p = I(az, -0.31, 0.44), q = I(az, -0.31, 0.30), m = Math.sin(T0 * 3) * SS * 0.012; Y.ombre(ctx, az, -0.31, 0.05, 0.2); Y.tige(ctx, [az, -0.31, 0], [az, -0.31, 0.44], 0.02, dk ? "#c5d6ee" : "#f2f5f9"); ctx.fillStyle = c1; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(p[0] + SS * 0.1, p[1] + SS * 0.02 + m, p[0] + SS * 0.2, p[1] + SS * 0.07); ctx.quadraticCurveTo(p[0] + SS * 0.1, q[1] - SS * 0.02 + m, q[0], q[1]); ctx.fill(); }]); Y.trie(ctx, fond);
        for (i = 0; i <= Math.floor(T + 1e-6); i++) Y.disque(ctx, ax(xx + vv * i), 0.285, 0.002, 0.026, bl);
        var ae = B1 + 0.052; if (pe && (on || !drag)){ var s6 = ax(xx + 6 * vv), s8 = ax(xx + te * vv), bo = dk ? "#ffb35c" : "#e8861a"; if (Math.abs(s8 - s6) > 0.005) Y.poly(ctx, [[s6, 0.34, 0.002], [s8, 0.34, 0.002], [s8, 0.40, 0.002], [s6, 0.40, 0.002]], bo); }
        D.line(ctx, [I(ac, 0.15, 0.003), I(ac, ae, 0.003)], bl, 2.4, [5, 4]); [[0, -0.065], [-0.222, -EP]].forEach(function(g){ D.line(ctx, [I(ac, ae, g[0]), I(ac, ae, g[1])], dk ? "#7db2ff" : "#ffd23f", 3.4); });
        auto(ctx, Y, ac, sn, (X - lo) / (hi - lo) * AL * sn * sn);
        /* vecteur vitesse au-dessus du toit */
        var zt = ZF, le = vv * KV, rg = dk ? "#ff8a80" : CV; if (vv) Y.fleche(ctx, [ac, 0, zt], [ac + le, 0, zt], mob ? 4 : 5, rg); D.disc(ctx, I(ac, 0, zt)[0], I(ac, 0, zt)[1], mob ? 3.4 : 4, rg); G.tip = I(ac + (Math.abs(le) < 0.10 ? sn * 0.10 : le), 0, zt); G.car = I(ac, 0, 0.13); G.r = SS * 0.36; });
      if (!on){ D.appel(ctx, G.tip[0], G.tip[1], 9, CV, T0); D.raw(ctx, function(){ ctx.strokeStyle = D.nt(ctx, CV); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(G.tip[0], G.tip[1], 10, 0, 6.2832); ctx.stroke(); }); }
      /* étiquette de v : à gauche de la flèche, au-dessus de la route vide ; s'il n'y a pas la place, au-dessus d'elle. Étiquette de x : sous la tranche, loin des nombres */
      var fs = mob ? 14 : 15.5, tv = "v = " + nz(vv, 0) + " m/s", wv = D.tw(ctx, tv, fs, 800) + 20, pv = I(ac + (vv < 0 ? vv * KV : 0), 0, ZF), px = I(ac, B1 + 0.05, -EP), xg = pv[0] - 15 - wv / 2, co = xg - wv / 2 >= 8; if (co) Q.tag(ctx, xg, Math.max(pv[1] - 2, 84), [[tv, CV, fs]], pv[0] - 5, pv[1], W); else if (vv < 0){ pv = I(ac, 0, ZF); Q.tag(ctx, pv[0] + 15 + wv / 2, Math.max(pv[1] - 9, 84), [[tv, CV, fs]], pv[0] + 5, pv[1], W); } else Q.tag(ctx, pv[0] - 6, Math.max(pv[1] - 30, 84), [[tv, CV, fs]], pv[0], pv[1] - 5, W); Q.tag(ctx, px[0] - 8, Math.min(px[1] + (mob ? 38 : 41), 403), [["x = " + sXr + " m", CX, fs]], px[0], px[1] + 2, W);
      if (!SFA.studio) orb.conseil(ctx, mob ? 92 : 94, 400, T0);
      /* carte : l'équation horaire puis le graphique x(t) */
      var x1 = 14, y0 = 422, w0 = W - 28; Q.carte(ctx, x1, y0, w0, H - y0 - 14); D.seg(ctx, [["x", CX], [" = "], [nz(Math.round(xx), 0)], [" + "], [num(Math.round(vv)), CV], [" × " + nz(Tr, 1) + " = "], [sXr + " m", CX]], W / 2, y0 + 22, mob ? 17 : 19, "center");
      var sg = pas((hi - lo) * 1.6), yt = [], z; if (hi - lo > 260) sg = 100; for (z = Math.ceil(lo / sg - 1e-6) * sg; z <= hi + 1e-6; z += sg) yt.push([z, nz(z, 0)]); var xt = [0, 2, 4, 6, 8, 10], A = G.A = D.plot(ctx, {L:x1 + 54, R:x1 + w0 - 22, T:y0 + 62, B:H - 54, x0:0, x1:10, y0:lo, y1:hi, xt:xt.map(function(q){ return [q]; }), yt:yt.map(function(q){ return [q[0]]; })}); xt.forEach(function(q){ D.T(ctx, String(q), A.X(q), A.B + 13, {s:14, w:600, c:D.MUT}); }); yt.forEach(function(q){ D.T(ctx, q[1], A.L - 9, A.Y(q[0]), {s:14, w:600, c:D.MUT, a:"right"}); }); D.T(ctx, "position x (m)", x1 + 16, A.T - 16, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "temps t (s)", A.R, A.B + 29, {s:14, w:700, c:D.MUT, a:"right"}); if (lo < 0 && hi > 0) D.line(ctx, [[A.L, A.Y(0)], [A.R, A.Y(0)]], "#9aa6b8", 1.2);
      function Yx(q){ return A.Y(xx + vv * q); } if (!on || pente(t)) D.line(ctx, [[A.X(0), Yx(0)], [A.X(10), Yx(10)]], dk ? "#47648f" : "#9fc0e6", 2.4);
      if (on && t > 15 && t < 20) { D.line(ctx, [[A.X(0), A.Y(-20)], [A.X(10), A.Y(80)]], D.MUT, 1.6, [4, 4]); D.T(ctx, "10 m/s", A.X(7.5), A.Y(55) - 12, {s:14, w:800, c:D.MUT, halo:true, a:"right"}); }
      D.line(ctx, [[A.X(T), A.B], [A.X(T), A.Y(X)]], CX, 1.4, [4, 4]);
      if (pe && vv){ var t8 = te, ya = Yx(6), yb = Yx(t8), u = vv > 0 ? 1 : -1; if (t8 > 6.05){ D.line(ctx, [[A.X(6), ya], [A.X(t8), ya], [A.X(t8), yb]], dk ? "#ffb35c" : "#e07a12", 3); if (t8 > 7.6 && Math.abs(yb - ya) > 9){ D.T(ctx, "2 s", A.X(7), ya + 11 * u, {s:14, w:800, c:CP, halo:true}); D.T(ctx, nz(2 * vv, 0) + " m", A.X(8) + 7, vv > 0 ? (ya + yb) / 2 + 2 : ya - 3, {s:14, w:800, c:CP, a:"left", halo:true}); } } }
      D.line(ctx, [[A.X(0), Yx(0)], [A.X(on && t < 15 && pente(t) ? 10 : T), Yx(on && t < 15 && pente(t) ? 10 : T)]], CX, 3.4); for (i = 0; i <= Math.floor(T + 1e-6); i++) D.disc(ctx, A.X(i), Yx(i), 3.2, CX);
      D.dot(ctx, A.X(T), A.Y(X), CX, 7); V.end();
      ro.set(0, sXr + " m"); ro.set(1, nz(vv, 0)); ro.set(2, nz(vv * 3.6, 1)); ro.set(3, nz(2 * vv, 0) + " m");
      nt(vv === 0 ? "v = 0 : la voiture est immobile, la droite est horizontale." : vv < 0 ? "v < 0 : la voiture recule (vers les x négatifs), la droite descend." : "v > 0 : la voiture avance, la droite monte. Plus v est grand, plus la droite est raide.", vv === 0 ? "warn" : ""); }
    k.draw(function(){ vv = demo.on ? vv : +v.value; xx = demo.on ? xx : +x0.value; render(); });
    k.loop(function(){ var dt = tick(), w; T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); lo = -30; hi = 90; } else { if (run && !drag){ if (T < 10) T = Math.min(10, T + dt); else if ((fin += dt) > 2){ T = 0; fin = 0; } ts.set(T); } if (!drag || drag.n === "t"){ w = vise(); dt = Math.min(1, dt * 7); lo = Math.abs(lo - w[0]) < 0.3 ? w[0] : lo + (w[0] - lo) * dt; hi = Math.abs(hi - w[1]) < 0.3 ? w[1] : hi + (w[1] - hi) * dt; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c01-voiture> */

/* <v8 p4-c01-rattrapage> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma 2D plat » : la caméra suit les deux véhicules, l'écart fond à vue d'œil pendant que les deux droites x(t) se rejoignent */
var H = 620, CA = "#0f7a5c", CB = "#1a5fa8", CE = "#d9650f", CR = "#c8372d", nz = D.nz;
SFA.sim({
  id:"p4-c01-rattrapage", ch:"c01", tag:"Rencontre",
  titre:"Le rattrapage : où et quand se croisent-ils ?",
  resume:"Un camion a de l'avance, une voiture roule plus vite : trouve l'instant et le lieu de la rencontre.",
  but:"Le camion A part avec une avance sur la voiture B. Glisse la poignée orange pour changer cette avance, la pointe de la flèche bleue pour changer la vitesse de B, ou le graphique pour choisir l'instant. Cherche le point où les deux droites se coupent.",
  aRetenir:"Ils se rencontrent quand leurs positions sont égales : d + v<sub>A</sub>·t = v<sub>B</sub>·t, donc t = d/(v<sub>B</sub> − v<sub>A</sub>). Si v<sub>B</sub> ≤ v<sub>A</sub>, B ne rattrape jamais A.",
  piege:"Ce qui compte pour rattraper, c'est la différence des vitesses, pas les vitesses séparément.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, drag = null, f = 0, run = true, fin = 0;
    var d = k.slider("Avance de A sur B", 0, 200, 10, 100, "m", function(){ stop(); }), vA = k.slider("Vitesse du camion A", 0, 30, 1, 10, "m/s", function(){ stop(); }), vB = k.slider("Vitesse de la voiture B", 0, 40, 1, 20, "m/s", function(){ stop(); });
    var fs = k.slider("Film (0 à 100 % de la durée affichée)", 0, 100, 1, 0, "%", function(z){ stop(); run = false; f = +z; });
    k.button("▶ Lancer", function(){ stop(); if (f >= 100) f = 0; run = true; fin = 0; }, true); k.button("❚❚ Pause", function(){ stop(); run = false; }); k.button("↺ Départ", function(){ stop(); run = false; f = 0; fs.set(0); });
    var demo = D.demo(k, function(){ run = true; d.set(100); vA.set(10); drive(0); }), ro = k.readouts(["Instant de rencontre", "Lieu de la rencontre", "Écart à l'instant choisi"]), nt = D.note(k);
    function stop(){ if (demo.on){ vB.set(Math.round(vB.value)); fin = 0; } demo.stop(); }
    function rencontre(){ var r = vB.value - vA.value; return r > 0 && d.value > 0 ? d.value / r : null; }
    function duree(){ var m = rencontre(); return m === null ? 15 : [10, 15, 20, 30, 50, 100, 200, 300].filter(function(z){ return z >= 1.3 * m; })[0] || 300; }
    /* ---- démo : rencontre à 10,6 s ; puis même vitesse ; puis retour ---- */
    function drive(t){ var T = t < 18.8 ? D.clamp(t - 0.6, 0, 10) : t < 23 ? D.clamp((t - 19.2) * 2.2, 0, 15) : D.clamp((t - 23) * 4, 0, 10); vB.set(t >= 18.8 && t < 23 ? 10 : 20); f = T / 15 * 100; fs.set(f); }
    var TI = [[0, "Quand va-t-elle le rattraper ?"],
      [3.2, [["L'écart perd "], ["10 m", CE], [" par seconde"]]],
      [10.7, [["Rattrapé à "], ["10 s", CR], [", à "], ["200 m", CR]], "100 m à reprendre, 10 m par seconde"],
      [15, "Les deux droites se coupent là"],
      [18.8, [["Et à "], ["10 m/s", CB], [" tous les deux ?"]], "l'écart reste 100 m : jamais rattrapé"],
      [23, "C'est la différence qui compte", "20 − 10 = 10 m/s : 100 m repris en 10 s"]];
    c.pointer(function(type, q){ var p = V.pt(q), n = null; if (!G.A) return; if (Math.hypot(p.x - G.e[0], p.y - G.e[1]) < 24) n = "d"; else if (Math.hypot(p.x - G.v[0], p.y - G.v[1]) < 24) n = "v"; else if (D.inBox(G.cam, p, 0)) n = "d"; else if (p.y > 356) n = "t";
      if (type === "move"){ c.cv.style.cursor = n ? "ew-resize" : "default"; return; } if (type === "down" && n){ stop(); drag = {n:n, x:p.x, d:+d.value, v:+vB.value, s:G.s}; if (n === "t") run = false; }
      if (drag && (type === "drag" || type === "down")){ if (drag.n === "t"){ f = D.clamp(G.A.ix(p.x) / duree() * 100, 0, 100); fs.set(Math.round(f)); } else if (type === "drag"){ if (drag.n === "d") d.set(D.clamp(Math.round((drag.d + (p.x - drag.x) / drag.s) / 10) * 10, 0, 200)); else vB.set(D.clamp(Math.round(drag.v + (p.x - drag.x) / G.kv), 0, 40)); } } if (type === "up") drag = null; });
    /* ---- dessins (dans D.raw) ; x = avant du véhicule, y = sol ---- */
    function trace(ctx, x, y, L, P){ ctx.beginPath(); P.forEach(function(p, i){ if (!i) ctx.moveTo(x + p[0] * L, y + p[1] * L); else if (p.length === 2) ctx.lineTo(x + p[0] * L, y + p[1] * L); else ctx.quadraticCurveTo(x + p[0] * L, y + p[1] * L, x + p[2] * L, y + p[3] * L); }); ctx.closePath(); }
    function roue(ctx, x, y, r, ro){ D.disc(ctx, x, y, r, "#18222f"); D.disc(ctx, x, y, r * 0.62, "#dfe6ee"); D.disc(ctx, x, y, r * 0.5, "#a9b6c6"); ctx.strokeStyle = "#f3f6fa"; ctx.lineWidth = r * 0.14; for (var i = 0; i < 5; i++){ var a = ro / r + i * 1.25664; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r * 0.56, y + Math.sin(a) * r * 0.56); ctx.stroke(); } D.disc(ctx, x, y, r * 0.16, "#5f6f83"); }
    function ombre(ctx, x0, x1, y){ ctx.fillStyle = "rgba(0,6,18,.30)"; ctx.beginPath(); ctx.ellipse((x0 + x1) / 2, y + 1, (x1 - x0) / 2 + 5, 5, 0, 0, 6.2832); ctx.fill(); }
    function voiture(ctx, x, y, L, col, ro){ ombre(ctx, x - L, x, y); trace(ctx, x, y, L, [[-0.985, -0.085], [-1.0, -0.25, -0.955, -0.285], [-0.90, -0.312, -0.82, -0.318], [-0.70, -0.452, -0.60, -0.458], [-0.47, -0.466, -0.40, -0.440], [-0.33, -0.400, -0.235, -0.305], [-0.08, -0.285, -0.02, -0.215], [0.006, -0.18, -0.004, -0.085]]); ctx.fillStyle = D.lin(ctx, 0, y - L * 0.46, 0, y - L * 0.08, [[0, D.shade(col, 0.30)], [0.42, col], [1, D.shade(col, -0.34)]]); ctx.fill();
      trace(ctx, x, y, L, [[-0.785, -0.318], [-0.69, -0.424, -0.605, -0.430], [-0.55, -0.434], [-0.55, -0.312]]); ctx.fillStyle = "#1c2f47"; ctx.fill(); trace(ctx, x, y, L, [[-0.525, -0.312], [-0.525, -0.434], [-0.46, -0.434, -0.405, -0.412], [-0.35, -0.375, -0.285, -0.308]]); ctx.fill(); trace(ctx, x, y, L, [[-0.50, -0.33], [-0.465, -0.42], [-0.43, -0.415], [-0.455, -0.33]]); ctx.fillStyle = "rgba(255,255,255,.20)"; ctx.fill();
      ctx.strokeStyle = D.shade(col, -0.45); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(x - 0.535 * L, y - 0.305 * L); ctx.lineTo(x - 0.535 * L, y - 0.10 * L); ctx.moveTo(x - 0.95 * L, y - 0.205 * L); ctx.lineTo(x - 0.06 * L, y - 0.205 * L); ctx.stroke(); D.rr(ctx, x - 0.50 * L, y - 0.265 * L, 0.05 * L, 0.014 * L, 1); ctx.fillStyle = "#e9eff6"; ctx.fill(); D.rr(ctx, x - 0.075 * L, y - 0.232 * L, 0.055 * L, 0.034 * L, 2); ctx.fillStyle = "#fff2b8"; ctx.fill(); D.rr(ctx, x - 0.985 * L, y - 0.265 * L, 0.03 * L, 0.05 * L, 2); ctx.fillStyle = "#ff5647"; ctx.fill();
      [-0.205, -0.785].forEach(function(z){ D.disc(ctx, x + z * L, y - 0.098 * L, 0.118 * L, "#0e1826"); roue(ctx, x + z * L, y - 0.096 * L, 0.096 * L, ro); }); D.T(ctx, "B", x - 0.425 * L, y - 0.158 * L, {s:Math.max(13, L * 0.125), w:900, c:"#ffffff"}); }
    function camion(ctx, x, y, L, col, ro, txt){ var t = y - 0.40 * L, b = y - 0.098 * L, xl = x - L, xr = x - 0.262 * L; ombre(ctx, xl, x, y); ctx.fillStyle = "#273244"; ctx.fillRect(xl + 4, b - 1, L * 0.95, L * 0.03);
      D.rr(ctx, xl, t, xr - xl, b - t, 4); ctx.fillStyle = D.lin(ctx, 0, t, 0, b, [[0, "#ffffff"], [0.6, "#eef2f6"], [1, "#cfd8e2"]]); ctx.fill(); ctx.strokeStyle = "#b5c1cf"; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = col; ctx.fillRect(xl + 1, b - L * 0.034, xr - xl - 2, L * 0.022); ctx.fillStyle = "rgba(60,80,105,.10)"; for (var i = 1; i < 9; i++) ctx.fillRect(xl + (xr - xl) * i / 9, t + 3, 1.2, b - t - L * 0.045);
      trace(ctx, x, y, L, [[-0.235, -0.085], [-0.235, -0.345], [-0.232, -0.372, -0.205, -0.372], [-0.095, -0.372], [-0.062, -0.37, -0.05, -0.335], [-0.014, -0.205], [-0.002, -0.19, 0, -0.165], [0, -0.075], [-0.235, -0.075]]); ctx.fillStyle = D.lin(ctx, 0, y - 0.37 * L, 0, y - 0.08 * L, [[0, D.shade(col, 0.28)], [0.5, col], [1, D.shade(col, -0.32)]]); ctx.fill(); trace(ctx, x, y, L, [[-0.155, -0.215], [-0.155, -0.335], [-0.075, -0.335], [-0.04, -0.215]]); ctx.fillStyle = "#1c2f47"; ctx.fill(); trace(ctx, x, y, L, [[-0.135, -0.225], [-0.11, -0.325], [-0.09, -0.325], [-0.112, -0.225]]); ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fill(); ctx.strokeStyle = D.shade(col, -0.42); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(x - 0.168 * L, y - 0.345 * L); ctx.lineTo(x - 0.168 * L, y - 0.10 * L); ctx.stroke(); D.rr(ctx, x - 0.030 * L, y - 0.145 * L, 0.028 * L, 0.03 * L, 2); ctx.fillStyle = "#fff2b8"; ctx.fill();
      [-0.060, -0.215, -0.775, -0.855, -0.935].forEach(function(z){ D.disc(ctx, x + z * L, y - 0.048 * L, 0.056 * L, "#0e1826"); roue(ctx, x + z * L, y - 0.047 * L, 0.047 * L, ro); });
      var ym = t + (b - t) * 0.44, z = L * 0.115, xa = xl + L * 0.10; D.T(ctx, "A", xa, ym, {s:z * 1.25, w:900, c:col}); D.T(ctx, txt, xl + L * 0.42, ym - L * 0.035, {s:Math.max(14, z * 0.84), w:800, c:col}); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), dd = +d.value, a = +vA.value, b = +vB.value, m = rencontre(), tm = duree(), T = tm * f / 100, xa = dd + a * T, xb = b * T, e = xa - xb, i;
      var tS = nz(T, 1), mS = m === null ? "" : nz(m, 1), lS = m === null ? "" : nz(b * m, 1), sg = m === null ? "" : D.sg(m, 1); if (Math.abs(e) < 1e-6) e = 0;
      if (on && !h[2]){ D.card(ctx, 10, 10, W - 20, 72); var tp = typeof h[1] === "string" ? [[h[1]]] : h[1], ts = mob ? 23 : 27; while (ts > 15 && D.segW(ctx, tp, ts) > W - 48) ts -= 0.5; ctx.save(); ctx.globalAlpha = D.u(t, h[0], h[0] + 0.3); D.seg(ctx, tp, 24, 47, ts, "left"); ctx.restore(); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else if (dd === 0) D.head(ctx, W, "Ensemble dès le départ", b > a ? "aucune avance : B passe tout de suite devant" : b < a ? "aucune avance : A passe tout de suite devant" : "même vitesse : ils restent côte à côte"); else if (m === null) D.head(ctx, W, "Jamais rattrapé", b === a ? ["même vitesse : l'écart reste " + dd + " m", "l'écart reste " + dd + " m"] : ["B roule moins vite que A : l'écart grandit", "B est plus lente : l'écart grandit"]); else D.head(ctx, W, [["Rattrapé à "], [mS + " s", CR], [", à "], [lS + " m", CR]], [dd + " m ÷ (" + b + " − " + a + ") m/s" + sg + mS + " s"]);
      /* ---- la scène ---- */
      var x0 = 10, x1 = W - 10, y0 = 92, y1 = 340, LA = D.clamp(W * 0.42, 150, 236), LB = D.clamp(W * 0.27, 98, 150), g1 = x0 + LB + 10, g2 = x1 - 12, cx = (g1 + g2) / 2, av = e >= 0 ? g2 - g1 : Math.min(2 * (cx - x0 - LA - 4), 2 * (x1 - 8 - cx)), s = Math.min(5, (g2 - g1) / Math.max(dd, 20), av / Math.max(1, Math.abs(e))), mid = (xa + xb) / 2, X = function(z){ return cx + (z - mid) * s; }, yA = 264, yB = 303, r0 = 228, r1 = 312, xA = X(xa), xB = X(xb);
      G.s = s; G.cam = [xA - LA, yA - LA * 0.4, xA, yA];
      var q = dk ? {c0:"#14233c", c1:"#1f3557", h1:"#1b3350", h2:"#1a3d43", v:"#1c4038", r:"#26344a", l:"#8fa5c4", b:"#3a4b66", t:"#dbe6f5", a1:"#24594a", a2:"#2f7560", tr:"#4b3b2b"} : {c0:"#cfe5f8", c1:"#f1f7fc", h1:"#cfe0e6", h2:"#b9d8bf", v:"#9fcf9b", r:"#59667a", l:"#f2f5f9", b:"#e9edf2", t:"#33445a", a1:"#4f9a6c", a2:"#6db686", tr:"#8b6a4a"};
      D.card(ctx, x0, y0, x1 - x0, y1 - y0, 14); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 14); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, y0, 0, r0, [[0, q.c0], [1, q.c1]]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
        [[q.h1, 0.10, 190, 20, 0.017], [q.h2, 0.22, 207, 13, 0.027]].forEach(function(o){ ctx.fillStyle = o[0]; ctx.beginPath(); ctx.moveTo(x0, r0); for (i = x0; i <= x1; i += 6){ var w = i + mid * 3 * o[1]; ctx.lineTo(i, o[2] - o[3] * (Math.sin(w * o[4]) + 0.5 * Math.sin(w * o[4] * 2.3 + 1))); } ctx.lineTo(x1, r0); ctx.closePath(); ctx.fill(); });
        ctx.fillStyle = q.v; ctx.fillRect(x0, r0 - 10, x1 - x0, 12);
        /* arbres au bord de la route, un tous les 45 m */
        var p0 = 45; for (i = Math.floor((mid - 170 / s * 3) / p0); i < (mid + 170 / s * 3) / p0; i++){ var xt = X(i * p0 + (((i % 3) + 3) % 3) * 9), ht = 30 + (((i * 7) % 5) + 5) % 5 * 4; if (xt < x0 - 30 || xt > x1 + 30) continue; ctx.fillStyle = q.tr; ctx.fillRect(xt - 2, r0 - 16, 4, 14); D.disc(ctx, xt, r0 - 12 - ht * 0.5, ht * 0.42, q.a1); D.disc(ctx, xt - ht * 0.10, r0 - 12 - ht * 0.6, ht * 0.28, q.a2); }
        ctx.fillStyle = D.lin(ctx, 0, r0, 0, r1, [[0, D.shade(q.r, 0.05)], [1, D.shade(q.r, -0.12)]]); ctx.fillRect(x0, r0, x1 - x0, r1 - r0); ctx.fillStyle = q.l; ctx.fillRect(x0, r0 + 3, x1 - x0, 2); ctx.fillRect(x0, r1 - 5, x1 - x0, 2); var pt = Math.max(10, 24 / s); for (i = Math.floor((mid - (W / s)) / pt); i < (mid + W / s) / pt; i++) ctx.fillRect(X(i * pt), yA + 6, pt * s * 0.5, 2.4);
        /* règle au bord de la route */
        ctx.fillStyle = q.b; ctx.fillRect(x0, r1, x1 - x0, y1 - r1); var ps = D.nice(62 / s); for (i = Math.floor((mid - W / s) / ps * 5); i <= (mid + W / s) / ps * 5; i++){ var zz = i * ps / 5, xx = X(zz), gr = i % 5 === 0; if (xx < x0 || xx > x1) continue; ctx.fillStyle = q.t; ctx.fillRect(xx - 0.8, r1, gr ? 2 : 1.2, gr ? 8 : 4.5); if (gr && xx > x0 + 24 && xx < x1 - 24 && !(vu() && Math.abs(xx - X(b * m)) < 46)) D.T(ctx, nz(zz, 0) + (Math.abs(zz) < 1e-6 ? " m" : ""), xx, r1 + 18, {s:14, w:800, c:q.t}); }
        function vu(){ return m !== null && (on ? t >= 10.6 && t < 18.8 : true); }
        if (vu()){ var xr = X(b * m); if (xr > x0 - 30 && xr < x1 + 30){ var rg = dk ? "#ff8a80" : CR; ctx.fillStyle = rg; ctx.fillRect(xr - 1.5, r0, 3, r1 - r0 + 6); ctx.beginPath(); ctx.moveTo(xr - 6, r1 + 8); ctx.lineTo(xr, r1); ctx.lineTo(xr + 6, r1 + 8); ctx.closePath(); ctx.fill(); if (xr > x0 + 30 && xr < x1 - 30) D.T(ctx, lS + " m", xr, r1 + 18, {s:15, w:900, c:rg}); } }
        /* écart, de l'avant de l'une à l'avant de l'autre */
        var ye = 142, oe = dk ? "#ffa25c" : CE; D.line(ctx, [[xA, ye - 7], [xA, yA - 20]], oe, 1.6, [4, 4]); D.line(ctx, [[xB, ye - 7], [xB, yB - 24]], oe, 1.6, [4, 4]); if (Math.abs(xA - xB) > 20){ D.arrow(ctx, (xA + xB) / 2, ye, xA, ye, oe, 2.6, 10); D.arrow(ctx, (xA + xB) / 2, ye, xB, ye, oe, 2.6, 10); } else if (Math.abs(xA - xB) > 1) D.line(ctx, [[xA, ye], [xB, ye]], oe, 3);
        camion(ctx, xA, yA, LA, dk ? "#2b9c7b" : CA, xa * s, nz(a, 0) + " m/s"); voiture(ctx, xB, yB, LB, dk ? "#3f86dd" : "#2468b8", xb * s);
        /* vitesse de B, devant la voiture, sur sa voie */
        var kv = G.kv = mob ? 1.9 : 2.5, lb = b * kv, vt = xB + 7 + lb, tx = nz(b, 0) + " m/s", wt = D.tw(ctx, tx, 15, 800); if (vt > x1 - 10) vt = x1 - 10; if (b > 0) D.arrow(ctx, xB + 7, yB - 8, vt, yB - 8, dk ? "#9fc8ff" : "#d4e8ff", 4, 12); D.T(ctx, tx, D.clamp(xB + 9 + wt / 2, x0 + 30, x1 - 8 - wt / 2), yB - 23, {s:15, w:800, c:"#ffffff"}); G.v = [Math.max(vt, xB + 16), yB - 8];
        ctx.restore(); });
      var et = e === 0 ? "écart 0 m" : e > 0 ? "écart " + nz(e, 0) + " m" : "B devant de " + nz(-e, 0) + " m", we = D.tagW(ctx, et, 15); D.tag(ctx, et, D.clamp((xA + xB) / 2, x0 + 8 + we / 2, x1 - 8 - we / 2), 116, {s:15, c:CE});
      G.e = [D.clamp(xA, x0 + 12, x1 - 12), 142]; if (!on){ D.dot(ctx, G.e[0], G.e[1], CE, 7); if (!drag) D.appel(ctx, G.e[0], G.e[1], 8, CE, T0); D.dot(ctx, Math.min(G.v[0], x1 - 11), G.v[1], CB, 6.5); if (!drag) D.appel(ctx, Math.min(G.v[0], x1 - 11), G.v[1], 8, "#9fc8ff", T0 + 0.5); }
      /* ---- le graphique x(t) ---- */
      D.card(ctx, 10, 350, W - 20, H - 360, 14); var ym = Math.max(dd + a * tm, b * tm, 20), sy = D.nice(ym / 3.2), st = D.nice(tm / 5), xt2 = [], yt = [], z; for (z = 0; z <= tm + 1e-6; z += st) xt2.push([z]); for (z = 0; z <= ym * 1.04; z += sy) yt.push([z]); var A = G.A = D.plot(ctx, {L:62, R:W - 34, T:392, B:H - 52, x0:0, x1:tm, y0:0, y1:ym * 1.04, xt:xt2, yt:yt}), ma = on ? t >= 10.7 && t < 18.8 || t >= 25.5 : m !== null, guide = on ? t >= 15 && t < 18.8 : true, xg = m === null ? -99 : A.X(m), yg = m === null ? -99 : A.Y(b * m);
      xt2.forEach(function(o){ if (!(ma && m !== null && guide && Math.abs(A.X(o[0]) - xg) < 36)) D.T(ctx, nz(o[0], 0), A.X(o[0]), A.B + 14, {s:14, w:600, c:D.MUT}); }); yt.forEach(function(o){ if (!(ma && m !== null && guide && Math.abs(A.Y(o[0]) - yg) < 15)) D.T(ctx, nz(o[0], 0), A.L - 8, A.Y(o[0]), {s:14, w:600, c:D.MUT, a:"right"}); }); D.T(ctx, "position x (m)", 22, 368, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "temps t (s)", A.R + 12, A.B + 31, {s:14, w:700, c:D.MUT, a:"right"});
      function PA(u){ return [A.X(u), A.Y(dd + a * u)]; } function PB(u){ return [A.X(u), A.Y(b * u)]; } var pale = on ? (t >= 10.7 ? 0.35 * D.u(t, 10.7, 11.4) : 0) : 0.35; if (on && t >= 18.8) pale = 0; if (pale){ ctx.save(); ctx.globalAlpha = pale; D.line(ctx, [PA(0), PA(tm)], CA, 3); D.line(ctx, [PB(0), PB(tm)], CB, 3); ctx.restore(); }
      if (ma && m !== null && guide){ D.line(ctx, [[xg, A.B], [xg, yg], [A.L, yg]], CR, 1.8, [5, 4]); D.T(ctx, mS + (mob ? "" : " s"), xg, A.B + 14, {s:15, w:800, c:CR}); D.T(ctx, lS, A.L - 8, yg, {s:15, w:800, c:CR, a:"right"}); }
      D.line(ctx, [PA(0), PA(T)], CA, 4); D.line(ctx, [PB(0), PB(T)], CB, 4); var pa = PA(T), pb = PB(T), ec = Math.abs(pa[1] - pb[1]); if (ec > 5) D.line(ctx, [pa, pb], CE, 3);
      if (ec > 30 && T > 0){ var te = nz(Math.abs(e), 0) + " m", wl = D.tw(ctx, te, 15, 800), dr = pa[0] + 9 + wl < A.R + 14; D.T(ctx, te, dr ? pa[0] + 9 : pa[0] - 9, (pa[1] + pb[1]) / 2, {s:15, w:800, c:CE, a:dr ? "left" : "right", halo:true}); }
      if (ma && m !== null && (on || T >= m)){ D.raw(ctx, function(){ D.disc(ctx, xg, yg, 9, D.nt(ctx, CR)); D.disc(ctx, xg, yg, 3.6, "#ffffff"); }); if (on) D.appel(ctx, xg, yg, 10, CR, T0); } else if (ma && m !== null) D.dot(ctx, xg, yg, CR, 6);
      if (!(on && ma)){ D.disc(ctx, pa[0], pa[1], 6, CA); D.disc(ctx, pb[0], pb[1], 6, CB); }
      var la = A.X(on ? T : tm) - A.L, hA = dd + a * tm * 0.25 >= b * tm * 0.25, up = hA ? ["camion A", CA, dd, a] : ["voiture B", CB, 0, b], dn = hA ? ["voiture B", CB, 0, b] : ["camion A", CA, dd, a]; if (mob) dn[0] = dn[0].slice(-1); var l1 = D.tw(ctx, up[0], 14.5, 800), l2 = D.tw(ctx, dn[0], 14.5, 800), xo = A.L + 9 + l1 / 2, xn = Math.min(A.L + la * 0.5 + 12 + l2 / 2, A.R - l2 / 2), yn = A.Y(dn[2] + dn[3] * A.ix(xn - l2 / 2 - 12)) + 11;
      if (la > l1 + 26){ D.T(ctx, up[0], xo, A.Y(up[2] + up[3] * A.ix(xo + l1 / 2)) - 14, {s:14.5, w:800, c:up[1], halo:true}); if (yn > A.B - 11) yn = A.Y(dn[2] + dn[3] * A.ix(xn + l2 / 2)) - 13; if (dn[3] > 0 && !(ec > 30 && xn + l2 / 2 > pa[0] - 4 && xn - l2 / 2 < pa[0] + 62 && Math.abs(yn - (pa[1] + pb[1]) / 2) < 17)) D.T(ctx, dn[0], xn, yn, {s:14.5, w:800, c:dn[1], halo:true}); }
      V.end();
      ro.set(0, on && t < 10.6 ? "?" : m === null ? dd === 0 ? "dès le départ" : "jamais" : mS + " s"); ro.set(1, on && t < 10.6 ? "?" : m === null ? dd === 0 ? "0 m" : "—" : lS + " m"); ro.set(2, nz(e, 0) + " m (t = " + tS + " s)");
      nt(dd === 0 ? "Avance nulle : A et B partent du même point." : m === null ? "B ne roule pas plus vite que A : l'écart ne diminue pas, les deux droites ne se coupent pas." : "Chaque seconde, B reprend " + b + " − " + a + " = " + (b - a) + " m. Les véhicules sont agrandis ; l'écart se mesure d'un pare-chocs avant à l'autre.", dd === 0 ? "warn" : m === null ? "bad" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (run && !drag){ if (f < 100) f = Math.min(100, f + dt * 100 / D.clamp(duree(), 7, 13)); else if ((fin += dt) > 2){ f = 0; fin = 0; } fs.set(f); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c01-rattrapage> */

/* <v8 p4-c01-moyenne> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la voiture fait l'aller puis le retour, et chaque trajet devient un rectangle (hauteur = vitesse, largeur = durée, aire = distance) que l'on met à niveau */
var M = D.M, H = 620, nz = D.nz;
SFA.sim({
  id:"p4-c01-moyenne", ch:"c01", tag:"Piège",
  titre:"Aller à 60, retour à 120 : vitesse moyenne ?",
  resume:"Pourquoi la vitesse moyenne n'est pas la moyenne des vitesses.",
  but:"Glisse les deux poignées bleues du graphique (ou les curseurs) pour choisir la vitesse de chaque trajet. Compare la vraie vitesse moyenne avec la moyenne des deux nombres, puis essaie le cas « même durée ».",
  aRetenir:"v<sub>moy</sub> = distance totale / durée totale. Sur des distances égales, on passe plus de temps à la vitesse lente : v<sub>moy</sub> = 2·v₁·v₂/(v₁ + v₂), toujours plus petite que (v₁ + v₂)/2 si les deux vitesses sont différentes.",
  piege:"« (60 + 120)/2 = 90 km/h » est faux pour un aller-retour de même distance : la vraie valeur est 80 km/h. La moyenne des deux nombres n'est correcte que si les durées sont égales.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27.4, T0 = 0, u = 0, pause = 0, A = null, G = null, drag = null;
    var mode = k.seg("Les deux trajets ont…", [["d", "même distance"], ["t", "même durée"]], "d", function(){ stop(); });
    var v1 = k.slider("Vitesse 1 (aller)", 20, 150, 5, 60, "km/h", function(){ stop(); }), v2 = k.slider("Vitesse 2 (retour)", 20, 150, 5, 120, "km/h", function(){ stop(); }), dd = k.slider("Distance de chaque trajet", 60, 300, 20, 120, "km", function(){ stop(); });
    k.button("▶ Refaire le trajet", function(){ stop(); u = 0; pause = 0; }, true);
    var demo = D.demo(k, function(){ mode.set("d"); v1.set(60); v2.set(120); dd.set(120); drive(0); }), ro = k.readouts(["Durée totale", "Distance totale", "Vitesse moyenne", "Moyenne des deux nombres"]), nt = D.note(k);
    function stop(){ if (demo.on){ u = 0; pause = 0; } demo.stop(); }
    /* ---- démo : 2 h d'aller en 6,2 s, 1 h de retour en 3,1 s ---- */
    function drive(t){ u = D.clamp((t - 0.5) / 9.3, 0, 1); }
    var TI = [[0, [["Aller à "], ["60", "BL"], [", retour à "], ["120", "BL"], [" : moyenne ?"]]],
      [3.2, [["À "], ["60 km/h", "BL"], [", l'aller est long"]]],
      [6.9, [["À "], ["120 km/h", "BL"], [", le retour est court"]]],
      [10, [["2 h", "OR"], [" à l'aller, "], ["1 h", "OR"], [" au retour"]]],
      [13.4, [["Moyenne : "], ["80 km/h", "BL"]], ["240 km en 3 h"]],
      [18, [["Le piège : "], ["90 km/h", "RO"]], ["à 90 pendant 3 h, il ferait 270 km"]],
      [22.4, [["Moyenne : "], ["80", "BL"], [", pas "], ["90", "RO"]], ["il roule deux fois plus longtemps à 60"]]];
    c.pointer(function(type, q){ var p = V.pt(q), b = null, bd = 30; if (!G) return; G.forEach(function(g, i){ var d = Math.hypot(p.x - g[0], p.y - g[1]); if (d < bd){ bd = d; b = i; } });
      if (type === "move"){ c.cv.style.cursor = b === null ? "default" : "ns-resize"; return; } if (type === "down" && b !== null){ stop(); drag = b; }
      if (type === "drag" && drag !== null){ (drag ? v2 : v1).set(D.clamp(Math.round(A.iy(p.y) / 5) * 5, 20, 150)); u = 1; pause = 0; } if (type === "up"){ if (drag !== null){ u = 0; pause = 0; } drag = null; } });
    /* ---- dessins au trait ---- */
    function auto(ctx, x, y, L, s, roul){ var r = L * 0.105, P = [[0.02, -0.14], [0.03, -0.27], [0.18, -0.31], [0.32, -0.46], [0.63, -0.46], [0.78, -0.30], [0.95, -0.26], [0.99, -0.14]]; function q(p){ return [x + s * (p[0] - 0.5) * L, y + p[1] * L]; } function ch(z){ P.forEach(function(p, i){ var w = q(p); z[i ? "lineTo" : "moveTo"](w[0], w[1]); }); z.closePath(); }
      M.zone(ctx, ch, "FD", 1); M.zone(ctx, ch, "BL", 0.16); M.line(ctx, P.concat([P[0]]).map(q), "EN", 2.2); M.zone(ctx, function(z){ [[0.24, -0.31], [0.345, -0.42], [0.615, -0.42], [0.715, -0.31]].forEach(function(p, i){ var w = q(p); z[i ? "lineTo" : "moveTo"](w[0], w[1]); }); z.closePath(); }, "FD", 1); M.line(ctx, [[0.24, -0.31], [0.345, -0.42], [0.615, -0.42], [0.715, -0.31], [0.24, -0.31]].map(q), "EN", 1.3); M.line(ctx, [[0.48, -0.42], [0.48, -0.14]].map(q), "EN", 1.1); M.line(ctx, [[0.41, -0.25], [0.45, -0.25]].map(q), "EN", 1.4);
      [0.22, 0.78].forEach(function(f){ var X = x + s * (f - 0.5) * L, Y = y - r; M.cercle(ctx, X, Y, r, "EN", 2.4, true); M.cercle(ctx, X, Y, r * 0.42, "EN", 1.1); for (var i = 0; i < 4; i++){ var z = roul / r + i * Math.PI / 2; M.line(ctx, [[X + Math.cos(z) * r * 0.42, Y + Math.sin(z) * r * 0.42], [X + Math.cos(z) * r * 0.82, Y + Math.sin(z) * r * 0.82]], "EN", 1.2); } }); }
    function maison(ctx, x, y){ M.line(ctx, [[x, y], [x, y - 42], [x + 50, y - 42], [x + 50, y]], "EN", 1.7); M.line(ctx, [[x - 6, y - 40], [x + 25, y - 72], [x + 56, y - 40]], "EN", 1.9); M.line(ctx, [[x + 40, y - 56], [x + 40, y - 74], [x + 47, y - 74], [x + 47, y - 49]], "EN", 1.4); M.line(ctx, [[x + 30, y - 32], [x + 42, y - 32], [x + 42, y - 20], [x + 30, y - 20], [x + 30, y - 32]], "EN", 1.3); M.line(ctx, [[x + 36, y - 32], [x + 36, y - 20]], "EN", 1); M.line(ctx, [[x + 9, y], [x + 9, y - 28], [x + 21, y - 28], [x + 21, y]], "EN", 1.3); }
    function phare(ctx, x, y){ function w(h){ return 12 - h * 0.075; } function bande(a, b){ M.zone(ctx, function(z){ z.moveTo(x - w(a), y - a); z.lineTo(x - w(b), y - b); z.lineTo(x + w(b), y - b); z.lineTo(x + w(a), y - a); z.closePath(); }, "GR", 0.38); } bande(14, 28); bande(42, 56); M.line(ctx, [[x - 12, y], [x - w(64), y - 64], [x + w(64), y - 64], [x + 12, y]], "EN", 1.7); M.line(ctx, [[x - 11, y - 64], [x + 11, y - 64]], "EN", 2); M.line(ctx, [[x - 6, y - 64], [x - 6, y - 76], [x + 6, y - 76], [x + 6, y - 64]], "EN", 1.5); M.line(ctx, [[x - 8, y - 76], [x, y - 84], [x + 8, y - 76], [x - 8, y - 76]], "EN", 1.6); }
    /* deux doubles flèches bout à bout, textes dessous, toujours séparés */
    function duo(ctx, y, xs, tx, col, s, lo, hi){ var i, w = tx.map(function(t){ return M.w(ctx, t, s); }), m = []; for (i = 0; i < tx.length; i++){ var a = xs[i] + 1.5, b = xs[i + 1] - 1.5; if (b - a > 13) M.cote(ctx, a, y, b, y, "", col); else if (b > a) M.line(ctx, [[a, y], [b, y]], col, 1.6); m.push((a + b) / 2); } if (m.length > 1){ m[0] = D.clamp(m[0], lo + w[0] / 2, hi); m[1] = D.clamp(m[1], lo, hi - w[1] / 2); var e = (w[0] + w[1]) / 2 + 12 - (m[1] - m[0]); if (e > 0){ var g = Math.min(e, Math.max(0, m[0] - lo - w[0] / 2)); m[0] -= g; m[1] += e - g; } } tx.forEach(function(t, j){ if (t) M.T(ctx, t, m[j], y + 17, {s:s, c:col, a:"center"}); }); }
    function rect(a, b, h0, h1){ return function(z){ z.rect(A.X(a), A.Y(h1), A.X(b) - A.X(a), A.Y(h0) - A.Y(h1)); }; }
    /* ---- page ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 430, on = demo.on, t = demo.t, h = D.titre(t, TI), a = on ? 60 : v1.value, b = on ? 120 : v2.value, m = on ? "d" : mode.value, DD = on ? 120 : dd.value, t1 = DD / a, t2 = m === "d" ? DD / b : t1, d1 = DD, d2 = b * t2, Tt = t1 + t2, Dt = d1 + d2, vm = Dt / Tt, va = (a + b) / 2, eg = Math.abs(vm - va) < 0.05, tt = u * Tt, x = tt <= t1 ? a * tt : d1 + b * (tt - t1), fini = u >= 0.9999;
      function hh(z){ return nz(z, 2) + " h"; } function km(z){ return nz(z, 0) + " km"; } var vt = nz(vm, 1), sg = D.sg(vm, 1), sh = D.sg(Tt, 2);
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["Moyenne : "], [vt + " km/h", "BL"]], eg ? [a === b ? "la vitesse est la même tout le temps" : "même durée : ici, (" + a + " + " + b + ") ÷ 2 est juste"] : ["et pas " + nz(va, 1) + " : il roule plus longtemps à " + Math.min(a, b), "et pas " + nz(va, 1) + " km/h"]);
      /* équation */
      var E = [["*v*_{moy}", "BL"], " = ", {f:[[["distance", "VE"]], [["durée", "OR"]]]}], piege = on && t >= 18 && t < 22.4; if (piege) E = [{f:[[["60 + 120", "RO"]], "2"]}, " = ", ["90 km/h", "RO"], ["  : faux", "RO"]]; else if (!on || t >= 10) (mob ? E = [["*v*_{moy}", "BL"]] : E).push(" = ", {f:[[[km(Dt), "VE"]], [[hh(Tt), "OR"]]]}, sg === " = " && sh === " = " ? " = " : " ≈ ", on && t < 13.4 ? "?" : [vt + " km/h", "BL"]); else E.push(" = ?");
      M.eq(ctx, E, W / 2, 122, {s:mob ? 28 : 33, mx:W - 36});
      /* la route : maison, voiture, mer */
      var yr = 254, X0 = 62, X1 = W - 62, Lc = mob ? 82 : 104, al = m === "d", XX = function(z){ return al ? X0 + (z <= d1 ? z / d1 : (Dt - z) / d2) * (X1 - X0) : X0 + z / Dt * (X1 - X0); }, xc = XX(x), sn = al && tt > t1 ? -1 : 1, vi = tt <= t1 && !(tt === t1) ? a : b, roule = u > 0 && !fini;
      maison(ctx, 24, yr); if (al) phare(ctx, W - 40, yr); M.sol(ctx, 14, al ? W - 26 : W - 14, yr); if (al) for (var o = 0; o < 2; o++){ var P = []; for (var i = 0; i <= 10; i++) P.push([W - 25 + i * 1.7, yr + 3 + o * 5 + Math.sin(i * 1.4 + T0 * 2 + o) * 1.6]); M.line(ctx, P, "BL", 1.4); }
      if (!al){ var xm = XX(d1); M.line(ctx, [[xm, yr], [xm, yr - 62]], "EN", 1.6); M.zone(ctx, function(z){ z.moveTo(xm, yr - 62); z.lineTo(xm + 20, yr - 55); z.lineTo(xm, yr - 48); z.closePath(); }, "GR", 0.6); }
      auto(ctx, xc, yr - 1, Lc, sn, xc); if (roule){ var ya = yr - Lc * 0.46 - 14, lf = vi * (mob ? 0.38 : 0.5), xa = D.clamp(xc, 86 + (sn < 0 ? lf : 0), W - (al ? 62 : 18) - (sn > 0 ? lf : 0)); M.fl(ctx, xa, ya, xa + sn * lf, ya, "BL", 2.8, 10); M.T(ctx, vi + " km/h", D.clamp(xa + sn * lf / 2, 116, W - (al ? 92 : 50)), ya - 16, {s:mob ? 16 : 17.5, c:"BL", a:"center"}); }
      if (al) duo(ctx, yr + 19, [X0, X1], [km(d1)], "VE", mob ? 16 : 17, 16, W - 16); else duo(ctx, yr + 19, [X0, XX(d1), X1], [km(d1), km(d2)], "VE", mob ? 16 : 17, 16, W - 16);
      /* graphique : vitesse en fonction du temps */
      var xM = Tt * (mob ? 1.34 : 1.26), pt = D.nice(Tt / 5), xt = [], i2; for (i2 = 0; i2 <= Tt + 1e-9; i2 += pt) xt.push([i2, nz(i2, 1)]);
      A = M.axes(ctx, {L:mob ? 48 : 56, R:W - 32, T:332, B:532, x0:0, x1:xM, y0:0, y1:175, xt:xt, yt:[40, 80, 120].map(function(z){ return [z, String(z)]; }), nx:mob ? "*t* (h)" : "temps (h)", ny:"vitesse (km/h)", nxb:false});
      var z1 = Math.min(tt, t1), z2 = Math.max(0, tt - t1), R = [[0, t1, a, z1, d1], [t1, Tt, b, z2, d2]], niv = on ? D.ease(D.u(t, 14, 15)) : 1, flux = on ? D.ease(D.u(t, 15, 16.8)) * (1 - D.u(t, 17.7, 18)) : 0;
      R.forEach(function(r, j){ if (!on) M.zone(ctx, rect(r[0], r[1], 0, r[2]), "VE", 0.08); M.zone(ctx, rect(r[0], r[0] + r[3], 0, r[2]), "VE", 0.20); if (r[3] > 0 || !on) M.line(ctx, [[A.X(r[0]), A.Y(0)], [A.X(r[0]), A.Y(r[2])], [A.X(on ? r[0] + r[3] : r[1]), A.Y(r[2])], [A.X(on ? r[0] + r[3] : r[1]), A.Y(0)]], "VE", 1.3); });
      /* mise à niveau : ce qui dépasse la moyenne remplit ce qui manque */
      var bloc = null, ba = a < b ? 0 : 1, lo = R[ba], hi = R[1 - ba];
      if (on && t >= 14 && t < 18){ var q = flux, w0 = [hi[0], hi[1], vm, hi[2]], w1 = [lo[0], lo[1], lo[2], vm], Z = w0.map(function(z, j){ return D.lerp(z, w1[j], q); }); if (q > 0){ M.zone(ctx, rect(hi[0], hi[1], vm, hi[2]), "FD", 1); } if (t > 14.6) bloc = Z; }
      if (piege){ var ma = D.u(t, 18.6, 19.4); M.zone(ctx, rect(0, Tt, 0, 90 * ma), "RO", 0.07); M.hach(ctx, rect(0, t1, a, 90), "RO", 8, [A.X(0), A.Y(90), A.X(t1), A.Y(a)]); }
      /* niveaux : moyenne en bleu, moyenne des deux nombres en rouge */
      var xf = A.X(Tt) + 10, yv = A.Y(vm), yn = A.Y(va), sm = mob ? 15.5 : 17; if (!on || t >= 14) M.line(ctx, [[A.X(0), yv], [D.lerp(A.X(0), xf, niv), yv]], "BL", 2.4, [7, 5]); var rg = !eg && (!on || t >= 18); if (rg) M.line(ctx, [[A.X(0), yn], [xf, yn]], "RO", 1.8, [3, 4]); if (bloc){ M.zone(ctx, rect(bloc[0], bloc[1], bloc[2], bloc[3]), M.pale(ctx, "VE", 0.55), 1); if (flux > 0.98) M.line(ctx, [[A.X(0), yv], [xf, yv]], "BL", 2.4, [7, 5]); M.T(ctx, "40 km", (A.X(bloc[0]) + A.X(bloc[1])) / 2, (A.Y(bloc[2]) + A.Y(bloc[3])) / 2, {s:15.5, a:"center"}); } if (rg && yv - yn < 19){ var mi = (yv + yn) / 2; yv = mi + 9.5; yn = mi - 9.5; } var court = mob || vt.length > 4 || rg && nz(va, 1).length > 4; if (!on || t >= 15) M.T(ctx, vt + (court ? "" : " km/h"), xf + 6, yv, {s:sm, st:"b", c:"BL"}); if (rg) M.T(ctx, nz(va, 1) + (court ? "" : " : faux"), xf + 6, yn, {s:sm, st:"b", c:"RO"});
      /* vitesses et distances dans les rectangles, poignées */
      var trou = []; G = R.map(function(r){ return [A.X((r[0] + r[1]) / 2), A.Y(r[2])]; }); R.forEach(function(r, j){ var wd = A.X(r[1]) - A.X(r[0]), g = G[j], s = mob ? 15 : 17, tv = r[2] + " km/h", wv = M.w(ctx, tv, s) + 8, ht = A.B - g[1], dd0 = on && (t >= 14 && t < 18 || piege), pl = on ? r[3] > (r[1] - r[0]) * 0.96 : true; if (!on || pl && !dd0){ var bas = ht < 40 && wd / 2 > wv + 12, haut = !bas && (wd <= wv || ht < 40 || !on && r[2] > vm + 0.01), xl = bas ? g[0] + 14 + wv / 2 : wd > wv ? g[0] : D.clamp(g[0], A.L + wv / 2 + 4, W - 16 - wv / 2), yl = bas ? g[1] + ht / 2 + 1 : haut ? g[1] - 20 : g[1] + (on ? 16 : 20); M.T(ctx, tv, xl, yl, {s:s, c:"BL", a:"center"}); trou.push([xl, wv / 2 + 3, yl]); } if (pl && ht > (wd > wv ? 54 : 24) && wd > M.w(ctx, km(r[4]), s) + 4) { var ym = on && dd0 ? A.B - Math.min(ht, A.B - A.Y(vm)) / 2 : A.B - 18; M.T(ctx, km(r[4]), g[0], ym, {s:s, c:"VE", a:"center"}); trou.push([g[0], M.w(ctx, km(r[4]), s) / 2 + 6, ym]); } if (!on) M.poi(ctx, g[0], g[1], "BL", 7, drag === null ? T0 + j * 0.4 : null); });
      if (u > 0 && !fini) { var yb = A.B, xo = A.X(tt); trou.filter(function(z){ return Math.abs(z[0] - xo) < z[1]; }).sort(function(p, q){ return q[2] - p[2]; }).forEach(function(z){ if (z[2] + 11 < yb) M.line(ctx, [[xo, yb], [xo, z[2] + 11]], "OR", 2.6); yb = Math.min(yb, z[2] - 11); }); if (yb > A.Y(vi)) M.line(ctx, [[xo, yb], [xo, A.Y(vi)]], "OR", 2.6); }
      /* durées */
      var h1 = on ? z1 : t1, h2 = on ? z2 : t2, px = [A.X(0), A.X(h1)]; if (h2 > 0) px.push(A.X(t1 + h2)); if (h1 > 0.02 * Tt) duo(ctx, A.B + 31, px, h2 > 0 ? [hh(t1), !on || fini ? hh(h2) : ""] : [u > 0 && h1 < t1 ? "" : hh(h1)], "OR", mob ? 16 : 17, 16, W - 16);
      M.leg(ctx, W, H - 18, mob ? [["vitesse", "BL"], ["durée", "OR"], ["distance", "VE"]] : [["hauteur : vitesse", "BL"], ["largeur : durée", "OR"], ["aire : distance", "VE"]], 16); V.end();
      /* cases et note */
      ro.set(0, on && t < 10 ? "?" : hh(Tt)); ro.set(1, km(Dt)); ro.set(2, on && t < 13.4 ? "?" : vt + " km/h"); ro.set(3, on && t < 18 ? "?" : nz(va, 1) + " km/h");
      nt(on && t < 13.4 ? "Aller et retour : 120 km chacun. Regarde combien de temps dure chaque trajet." : m === "d" ? a === b ? "Même vitesse à l'aller et au retour : la moyenne est cette vitesse." : "Même distance : " + hh(t1) + " à " + a + " km/h et " + hh(t2) + " à " + b + " km/h. On roule plus longtemps à la vitesse lente, donc la moyenne (" + vt + " km/h) est plus proche d'elle." : "Même durée (" + hh(t1) + " chacun) : les distances sont " + km(d1) + " et " + km(d2) + ". Cette fois, la vitesse moyenne est bien la moyenne des deux nombres.", !on && m === "d" && a !== b ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (drag === null){ if (u < 1) u = Math.min(1, u + dt / 6); else if ((pause += dt) > 2.5){ u = 0; pause = 0; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c01-moyenne> */

/* <v8 p4-c01-referentiel> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un train ouvert comme une boîte le long d'un quai ; on regarde la même marche depuis le siège, puis depuis le quai */
var Q = D.Q, H = 620, CT = "#1a5fa8", CM = "#0f7a5c", CR = "#c8372d", nz = D.nz;
SFA.sim({
  id:"p4-c01-referentiel", ch:"c01", tag:"Référentiel",
  titre:"Dans le train : quelle vitesse, par rapport à quoi ?",
  resume:"Un passager marche dans un train : sa vitesse change selon le référentiel choisi.",
  but:"Choisis d'où tu regardes : du quai ou du train. Règle la vitesse du train et celle de la marche avec les curseurs, ou tire la pointe des flèches de la carte. Glisse la maquette pour la tourner.",
  aRetenir:"Une vitesse n'a de sens que par rapport à un référentiel. Si tout se passe sur une même droite : v(passager/quai) = v(train/quai) + v(passager/train).",
  piege:"Marcher vers l'arrière du train : la vitesse du passager par rapport au quai est v<sub>train</sub> − v<sub>marche</sub>. Il peut même être immobile par rapport au quai !",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.2, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), E = {T:0, G:0, P:-6.2, ph:0}, run = true, LP = 15, U = 0.222;
    var vt = k.slider("Vitesse du train / quai", 0, 30, 1, 20, "m/s", function(){ stop(); }), wm = k.slider("Marche du passager / train", -5, 5, 0.5, 1.5, "m/s", function(){ stop(); }), ref = k.seg("Je suis dans le référentiel…", [["q", "Quai"], ["t", "Train"]], "q", function(){ stop(); });
    k.button("▶ / ❚❚", function(){ stop(); run = !run; }, true); k.button("↺ Départ", function(){ stop(); E = {T:0, G:0, P:-6.2, ph:0}; });
    var demo = D.demo(k, function(){ orb.remet(); run = true; drive(0); }), ro = k.readouts(["Train / quai", "Passager / train", "Passager / quai", "Quai / train"]), nt = D.note(k);
    function stop(){ if (demo.on){ vt.set(Math.round(vt.value)); wm.set(Math.round(wm.value * 2) / 2); run = true; } demo.stop(); }
    function rate(v, w, r){ var m = Math.max(Math.abs(v), Math.abs(v + w)); return r === "t" || m <= 6 ? 1 : 1 / Math.ceil(m / 5.5); }
    /* ---- démo : vitesses connues à chaque instant, positions par somme ---- */
    function dv(t){ return t < 16.4 ? 20 : D.lerp(20, 1.5, D.ease(D.u(t, 16.4, 19))); } function dw(t){ return D.lerp(1.5, -1.5, D.ease(D.u(t, 12.4, 13.2))); } function dr(t){ return t < 7.2 ? "t" : "q"; }
    var TAB = (function(){ function somme(ka){ var A = [[0, 0, -6.2, 0]], t, x = [0, 0, -6.2, 0], h = 0.02, vuq = false; for (t = 0; t < TF + 0.1; t += h){ var v = dv(t), w = dw(t), u = D.u(t, 16.4, 19), f = t < 7.2 ? 1 : D.lerp(0.25, 1, D.ease(u)) + ka * Math.pow(Math.sin(Math.PI * u), 2), q = t >= 7.2; if (q && !vuq){ vuq = true; x = [x[0], x[1], -1.95, x[3]]; } x = [x[0] + (q ? v * f * h : 0), x[1] - (q ? 0 : v * f * h), x[2] + (q ? v + w : w) * f * h, x[3] + Math.abs(w) * f * h]; A.push(x); } return A; }
      /* réglage fin du ralenti pour que le passager s'immobilise au milieu de la maquette */
      var L0 = somme(0), i = Math.round(19.2 / 0.02), e0 = L0[i][2], e1 = somme(0.1)[i][2], but = Math.round((e0 + 0.6) / LP) * LP - 0.6, B = somme(0.1 * (but - e0) / (e1 - e0)), g = B[i][1]; B.forEach(function(x){ x[1] -= g; }); return B; })();
    function drive(t){ vt.set(dv(t)); wm.set(dw(t)); ref.set(dr(t)); var x = TAB[Math.min(TAB.length - 1, Math.round(t / 0.02))]; E = {T:x[0], G:x[1], P:x[2], ph:x[3]}; }
    var TI = [[0, "À quelle vitesse marche ce passager ?"],
      [3.3, [["Vu du train : "], ["1,5 m/s", CM]]],
      [7.2, [["Vu du quai : "], ["21,5 m/s", CR]], "20 m/s du train + 1,5 m/s de marche"],
      [12.4, "Il fait demi-tour"],
      [16.4, "Le train ralentit jusqu'à 1,5 m/s"],
      [19.3, [["Vu du quai : "], ["0 m/s", CR]], "il recule aussi vite que le train avance"],
      [23.6, "Tout dépend d'où on regarde", "toujours dire « par rapport à quoi »"]];
    c.pointer(function(type, q){ var p = V.pt(q), n = null; if (!G.h) return; var bd = 24; G.h.forEach(function(o){ var z = Math.hypot(p.x - o[1], p.y - o[2]); if (z < bd){ bd = z; n = o; } });
      if (orb.geste(type, p, n || drag || p.y > 412)) return; if (type === "move"){ c.cv.style.cursor = n ? "ew-resize" : p.y < 412 ? "grab" : "default"; return; }
      if (type === "down" && n){ stop(); drag = {n:n[0], x:p.x, v:+vt.value, w:+wm.value, s:G.s, lo:G.lo}; } if (drag && type === "drag"){ var z = (p.x - drag.x) / drag.s; if (drag.n === "w") wm.set(D.clamp(Math.round((drag.w + z) * 2) / 2, -5, 5)); else vt.set(D.clamp(Math.round(drag.v + (drag.n === "v" ? z : -z)), 0, 30)); } if (type === "up") drag = null; });
    /* ---- dessins ---- */
    var A0 = -1.5, A1 = 1.5, B0 = -0.58, B1 = 0.60, FL = 0.17, QH = 0.15;
    function mod(x, m){ return ((x % m) + m) % m; } function pos(x){ return (mod(x + LP / 2, LP) - LP / 2) * U; }
    /* boîte coupée net au bord de la maquette */
    function bx(x, Y, a, b, z, A, B, C, col){ var u = Math.max(A0, a), v = Math.min(A1, a + A); if (v - u > 0.002) Y.boite(x, u, b, z, v - u, B, C, col); }
    function pan(x, Y, a0, a1, b, z0, z1, col){ a0 = Math.max(A0, a0); a1 = Math.min(A1, a1); if (a1 - a0 > 0.002) Y.poly(x, [[a0, b, z0], [a1, b, z0], [a1, b, z1], [a0, b, z1]], col); }
    /* personnage agrandi de KP autour de ses pieds (a, b, z) */
    var KP = 1.3, MU = 0.86;
    function perso(x, Y0, a, b, z, s, ph, amp, col, pan2, assis){ function ag(p){ return [a + (p[0] - a) * KP, b + (p[1] - b) * KP, z + (p[2] - z) * KP]; }
      var Y = {n:Y0.n, S:Y0.S * KP, I:function(u, v, w){ var p = ag([u, v, w]); return Y0.I(p[0], p[1], p[2]); }, tige:function(x, p, q, w, c){ Y0.tige(x, ag(p), ag(q), w * KP, c); }, bille:function(x, u, v, w, r, c){ var p = ag([u, v, w]); Y0.bille(x, p[0], p[1], p[2], r * KP, c); }, disque:function(x, u, v, w, r, c, al){ Y0.disque(x, u, v, w, r * KP, c, al); }};
      var j, hp = z + (assis ? 0.092 : 0.19), ep = hp + 0.145, pe = Y.n ? "#c9926c" : "#e6b08a", sk = [[-1, 0], [1, Math.PI]];
      function bras(o){ var g = Math.sin(ph + o[1] + Math.PI) * amp * 0.065; Y.tige(x, [a, b + o[0] * 0.044, ep - 0.008], [a + g * 0.5 + (assis ? s * 0.03 : 0), b + o[0] * 0.05, ep - 0.07], 0.030, D.shade(col, o[0] < 0 ? -0.22 : -0.08)); Y.tige(x, [a + g * 0.5 + (assis ? s * 0.03 : 0), b + o[0] * 0.05, ep - 0.07], [a + g + s * (assis ? 0.07 : 0.014), b + o[0] * 0.046, ep - 0.125], 0.026, D.shade(col, o[0] < 0 ? -0.22 : -0.08)); }
      function jambe(o){ var g = Math.sin(ph + o[1]) * amp, dx = g * 0.085, lv = Math.max(0, Math.cos(ph + o[1])) * amp * 0.03, c0 = D.shade(pan2, o[0] < 0 ? -0.25 : 0); if (assis){ Y.tige(x, [a, b + o[0] * 0.022, hp], [a + s * 0.085, b + o[0] * 0.022, hp], 0.044, c0); Y.tige(x, [a + s * 0.085, b + o[0] * 0.022, hp], [a + s * 0.09, b + o[0] * 0.022, z + 0.012], 0.038, c0); return; } var kx = a + dx * 0.5 + s * (0.008 + lv * 0.5); Y.tige(x, [a, b + o[0] * 0.02, hp], [kx, b + o[0] * 0.02, z + 0.10], 0.046, c0); Y.tige(x, [kx, b + o[0] * 0.02, z + 0.10], [a + dx - s * lv * 0.6, b + o[0] * 0.02, z + 0.014 + lv], 0.038, c0); Y.tige(x, [a + dx - s * lv * 0.6, b + o[0] * 0.02, z + 0.012 + lv], [a + dx - s * lv * 0.6 + s * 0.03, b + o[0] * 0.02, z + 0.012 + lv], 0.026, "#2a2f3a"); }
      if (!assis) Y.disque(x, a + 0.01, b + 0.01, z + 0.001, 0.055, Y.n ? "#000814" : "#26384d", 0.25); bras(sk[0]); sk.forEach(jambe); Y.tige(x, [a, b, hp + 0.012], [a, b, ep - 0.012], 0.088, col); bras(sk[1]); Y.tige(x, [a, b, ep], [a, b, ep + 0.03], 0.03, pe); Y.bille(x, a + s * 0.004, b, ep + 0.062, 0.037, pe);
      var t = Y.I(a + s * 0.004, b, ep + 0.062), R = 0.041 * Y.S; x.save(); x.fillStyle = "#4a3222"; x.beginPath(); x.arc(t[0] - s * R * 0.12, t[1] - R * 0.16, R * 1.06, Math.PI * (s > 0 ? 0.80 : 1.06), Math.PI * (s > 0 ? 1.94 : 2.20)); x.closePath(); x.fill(); x.restore(); }
    /* question en grand : deux lignes de longueurs voisines si une seule ne tient pas à sa taille normale */
    function question(ctx, W, q){ var dk = D.dk(ctx), s = W < 420 ? 25 : 29, m = W - 32, L = [q], i, a, b, best = 1e9, N = q.replace(" ?", "\u00a0?").split(" "); if (D.tw(ctx, q, s, 900) > m) for (i = 1; i < N.length; i++){ a = N.slice(0, i).join(" "); b = N.slice(i).join(" "); var w = Math.max(D.tw(ctx, a, s, 900), D.tw(ctx, b, s, 900)); if (w < best){ best = w; L = [a, b]; } } while (s > 15 && L.some(function(z){ return D.tw(ctx, z, s, 900) > m; })) s -= 0.5;
      D.raw(ctx, function(){ L.forEach(function(z, j){ D.T(ctx, z, W / 2, L.length > 1 ? 29 + j * 31 : 42, {s:s, w:900, c:dk ? "#ffffff" : "#10305c"}); }); }); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), v = +vt.value, w = +wm.value, R = ref.value, q = R === "q", som = Math.round((v + w) * 100) / 100, f = on ? (t >= 7.2 && t < 16.4 ? 0.25 : 1) : rate(v, w, R), i, j; if (!on){ v = Math.round(v); }
      function C(a, b){ return dk ? b : a; } function ms(z){ return nz(z, 1) + " m/s"; } var flou = on && (t > 12.4 && t < 13.25 || t > 16.4 && t < 19.1);
      ctx.save(); ctx.translate(-V.ox, 0); Q.fond(ctx, c.W / V.sc, c.H / V.sc); ctx.restore();
      if (on && !h[2] && typeof h[1] === "string") question(ctx, W, h[1]); else if (on) Q.head(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else if (q) Q.head(ctx, W, [["Vu du quai : "], [ms(Math.abs(som)), CR]], som === 0 ? w === 0 ? "ni le train ni le passager ne bougent" : "il recule aussi vite que le train avance" : w === 0 ? "il ne marche pas : le train l'emporte" : som < 0 ? "il recule plus vite que le train avance" : [nz(v, 0) + " m/s du train " + (w > 0 ? "+ " : "− ") + ms(Math.abs(w)) + " de marche"]); else Q.head(ctx, W, [["Vu du train : "], [ms(Math.abs(w)), CM]], w === 0 ? "debout, il ne bouge pas par rapport au siège" : v === 0 ? "le quai ne bouge pas non plus" : "et c'est le quai qui recule, à " + nz(v, 0) + " m/s");
      var ob = {a:Math.max(-0.72, orb.a - 0.30), e:orb.e}, SS = Math.min(W / 4.02, 127), Y = Q.cadre(SS, W * 0.5, mob ? 246 : 262, dk, ob, [[A0, B0, MU + 0.04], [A1, B0, MU + 0.04], [A0, B1, 0.5], [A0, B1, -0.18], [A1, B1, -0.18], [A1, B0, -0.18]], W, 80, 404), I = Y.I;
      var oT = E.T, oG = E.G, ap = pos(E.P), ao = pos(1.9 + oG), as = pos(5.36 + oT), alP = D.u(1.5 - Math.abs(ap), 0.01, 0.10), BP = -0.13;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "s", function(x){ Y.socle(x, A0, A1, B0, B1, {sol:C("#b9b2a6", "#3b4252"), ep:0.16}); }, ob);
        /* voie, châssis et plancher du train */
        bx(ctx, Y, A0, -0.44, 0.02, 3, 0.44, 0.09, C("#4b5870", "#26344a")); Y.boite(ctx, A0, -0.54, 0.11, 3, 0.64, FL - 0.11, C(["#dfe5ec", "#1f63ad", "#184f8c"], ["#55657e", "#2a5f9c", "#234f82"]));
        for (i = -3; i <= 3; i++){ var ug = mod(oT, 3) * U + i * 3 * U; Y.poly(ctx, [[Math.max(A0, Math.min(A1, ug)), -0.24, FL + 0.001], [Math.max(A0, Math.min(A1, ug + 0.33)), -0.24, FL + 0.001], [Math.max(A0, Math.min(A1, ug + 0.33)), 0.07, FL + 0.001], [Math.max(A0, Math.min(A1, ug)), 0.07, FL + 0.001]], C("#d3dbe5", "#4b5b74")); }
        /* cloison du fond : panneaux, fenêtres, liseré, corniche */
        pan(ctx, Y, A0, A1, -0.52, FL, MU, C("#f5f8fb", "#7a8ba6")); var f0 = 0.40, f1 = MU - 0.09;
        for (i = -3; i <= 3; i++){ var u = mod(oT, 3) * U + i * 3 * U; pan(ctx, Y, u + 0.07, u + 0.60, -0.519, f0 - 0.015, f1 + 0.015, C("#c4d0dd", "#4a5a73")); pan(ctx, Y, u + 0.085, u + 0.585, -0.518, f0, f1, C("#a9d8f3", "#142846")); pan(ctx, Y, u + 0.085, u + 0.585, -0.518, f0, f0 + 0.06, C("#9ccfac", "#1b4034")); var z0 = Math.max(A0, u + 0.20), z1 = Math.min(A1, u + 0.32); if (u + 0.14 > A0 && u + 0.34 < A1) Y.poly(ctx, [[u + 0.14, -0.517, f0], [u + 0.22, -0.517, f0], [u + 0.38, -0.517, f1], [u + 0.30, -0.517, f1]], "rgba(255,255,255," + (dk ? 0.10 : 0.35) + ")"); pan(ctx, Y, u - 0.004, u + 0.004, -0.518, FL, MU, C("#cfd9e4", "#5d6e89")); }
        pan(ctx, Y, A0, A1, -0.517, FL + 0.055, FL + 0.085, C("#1f63ad", "#3f7cc0")); Y.boite(ctx, A0, -0.55, MU, 3, 0.07, 0.035, C(["#ffffff", "#2a70bd", "#1f5a9c"], ["#8ea3c2", "#2f6fae", "#285c90"]));
        /* sièges, voyageuse assise, passager debout : rangés du fond vers l'avant */
        var L = []; for (i = -3; i <= 3; i++) for (j = 0; j < 2; j++) (function(u, d){ var s0 = d > 0 ? u + 0.055 : u + 0.44; if (s0 > A1 || s0 + 0.17 < A0) return; L.push([D.clamp(s0 + 0.085, A0, A1), -0.38, function(){ var cs = C("#6f93c2", "#3f5f8e"); function dos(){ bx(ctx, Y, d > 0 ? s0 : s0 + 0.14, -0.49, FL + 0.05, 0.035, 0.20, 0.23, cs); } function as1(){ bx(ctx, Y, s0 + (d > 0 ? 0.035 : 0), -0.49, FL + 0.055, 0.14, 0.20, 0.05, D.shade(cs, 0.08)); } bx(ctx, Y, s0 + 0.03, -0.44, FL, 0.10, 0.10, 0.055, C("#7c8aa0", "#3a4a63")); if (d > 0){ dos(); as1(); } else { as1(); dos(); } }]); })(mod(oT, 3) * U + i * 3 * U, j ? -1 : 1);
        /* l'observatrice assise n'est là que dans le référentiel du train : vu du quai, le siège derrière lui est libre */
        if (!q && Math.abs(as) < 1.34) L.push([as - 0.04, -0.34, function(){ perso(ctx, Y, as, -0.385, FL + 0.005, -1, 0, 0, C("#8f9bad", "#7f92af"), C("#5c6a80", "#55688a"), true); }]);
        if (alP > 0.02) L.push([ap, BP, function(){ ctx.save(); ctx.globalAlpha *= alP; perso(ctx, Y, ap, BP, FL, w < 0 ? -1 : 1, E.ph * 4.6, Math.min(1, Math.abs(w) / 1.2), C("#e08a1e", "#f0a03c"), C("#33435c", "#5a6f92")); ctx.restore(); }]); Y.trie(ctx, L);
        /* bord avant du train, coupé bas pour voir dedans */
        Y.boite(ctx, A0, 0.07, FL, 3, 0.03, 0.035, C(["#ffffff", "#2a70bd", "#1f5a9c"], ["#8ea3c2", "#2f6fae", "#285c90"]));
        /* le quai : dalles, bande jaune, banc, panneau, personne qui attend */
        Y.boite(ctx, A0, 0.15, 0, 3, B1 - 0.15, QH, C(["#e6dfd3", "#c9bfae", "#b5aa97"], ["#56637b", "#3f4b61", "#354055"])); Y.poly(ctx, [[A0, 0.17, QH + 0.001], [A1, 0.17, QH + 0.001], [A1, 0.205, QH + 0.001], [A0, 0.205, QH + 0.001]], C("#f0b92e", "#c98a30")); for (i = -5; i <= 5; i++){ var g = mod(oG, 1.5) * U + i * 1.5 * U; if (g > A0 && g < A1){ D.line(ctx, [I(g, 0.21, QH + 0.001), I(g, B1, QH + 0.001)], C("rgba(120,105,80,.30)", "rgba(0,0,0,.25)"), 1.1); D.line(ctx, [I(g, B1, QH), I(g, B1, 0.0)], C("rgba(90,75,50,.25)", "rgba(0,0,0,.25)"), 1.1); } }
        var M = [], ab = pos(-1.9 + oG), ag = pos(-5.0 + oG);
        if (Math.abs(ab) < 1.24) M.push([ab, 0.46, function(){ [-0.17, 0.15].forEach(function(z){ Y.boite(ctx, ab + z, 0.42, QH, 0.02, 0.09, 0.07, "#5f7088"); }); Y.boite(ctx, ab - 0.21, 0.405, QH + 0.07, 0.42, 0.11, 0.018, C("#b9824f", "#7b583a")); }]);
        if (Math.abs(ag) < 1.19) M.push([ag, 0.52, function(){ [-0.24, 0.24].forEach(function(z){ Y.tige(ctx, [ag + z, 0.52, QH], [ag + z, 0.52, QH + 0.24], 0.018, "#5f7088"); }); Y.boite(ctx, ag - 0.29, 0.51, QH + 0.11, 0.58, 0.02, 0.17, C("#1a5fa8", "#2f6fae")); Y.plan(ctx, [ag, 0.531, QH + 0.195], [0.0049, 0, 0], [0, 0, -0.0049], function(x){ x.font = "900 27px Mulish, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#ffffff"; x.fillText("QUAI 2", 0, 1); }); }]);
        if (Math.abs(ao) < 1.42) M.push([ao, 0.40, function(){ perso(ctx, Y, ao, 0.40, QH, -1, 0, 0, C("#8f9bad", "#7f92af"), C("#5c6a80", "#55688a")); }]); Y.trie(ctx, M); });
      /* étiquettes : la vitesse du passager, et l'œil de l'observateur */
      var fs = mob ? 14 : 15.5, tp = I(ap, BP, FL + 0.57), vu = q ? som : w; if (alP > 0.3 && !(on && t < 3.3)) Q.tag(ctx, tp[0], Math.max(96, tp[1] - (mob ? 26 : 30)), [[flou ? "…" : ms(Math.abs(vu)), q ? CR : CM, fs]], tp[0], tp[1] - 2, W);
      var oa = q ? ao : as, po = q ? I(ao, 0.40, QH + 0.53) : I(as, -0.385, FL + 0.43); var ox = q ? po[0] + (mob ? 48 : 60) : Math.min(po[0] + (mob ? 14 : 20), W - 46), oy = q ? Math.min(po[1] + (mob ? 52 : 66), 388) : Math.max(96, po[1] - (mob ? 50 : 58)), ty = Math.max(96, tp[1] - (mob ? 26 : 30)); if (Math.abs(oa) < 1.3 && !(alP > 0.3 && !(on && t < 3.3) && Math.abs(ox - tp[0]) < 92 && Math.abs(oy - ty) < 46)){ if (q) Q.tag(ctx, po[0] + (mob ? 48 : 60), Math.min(po[1] + (mob ? 52 : 66), 388), [["vu d'ici", null, fs]], po[0] + 8, po[1] + 20, W); else Q.tag(ctx, ox, Math.max(96, po[1] - (mob ? 50 : 58)), [["vu d'ici", null, fs]], po[0], po[1] - 3, W); }
      if (!SFA.studio) orb.conseil(ctx, mob ? 92 : 94, 398, T0);
      if (f < 0.99){ var tr = mob ? "ralenti " + Math.round(1 / f) + " fois" : "film ralenti " + Math.round(1 / f) + " fois", wr = D.tw(ctx, tr, 14, 800) + 22; D.raw(ctx, function(){ D.rr(ctx, W - 14 - wr, 385, wr, 25, 12.5); ctx.fillStyle = dk ? "rgba(27,44,71,.92)" : "rgba(255,255,255,.88)"; ctx.fill(); D.T(ctx, tr, W - 14 - wr / 2, 398, {s:14, w:800, c:dk ? "#cfe0f6" : "#2c5d96"}); }); }
      /* ---- carte : les vitesses mises bout à bout ---- */
      var x0 = 14, y0 = 420, wc = W - 28; Q.carte(ctx, x0, y0, wc, H - y0 - 12); var fin = on && t >= 23.6, s1 = mob ? 20 : 23, xl = x0 + 16, X0 = x0 + (mob ? 136 : 146), X1 = x0 + wc - 24, lo, hi, sc, yy = y0 + 30;
      if (fin){ D.seg(ctx, [["Vu du train : "], ["1,5 m/s", CM], [" vers l'arrière"]], W / 2, y0 + 62, mob ? 17 : 22, "center"); D.seg(ctx, [["Vu du quai : "], ["0 m/s", CR]], W / 2, y0 + 112, mob ? 17 : 22, "center"); G.h = []; }
      else { if (q){ lo = Math.min(0, v + w); hi = Math.max(v, v + w, 0); } else { lo = Math.min(-v, w, 0); hi = Math.max(0, w); } if (hi - lo < 4) { if (lo < 0 && hi <= 0) lo = Math.min(lo, hi - 4); else hi = lo + 4; } sc = (X1 - X0) / (hi - lo); if (drag){ sc = drag.s; lo = drag.lo; } G.s = sc; G.lo = lo; G.h = []; var X = function(z){ return D.clamp(X0 + (z - lo) * sc, X0 - 6, X1 + 8); };
        if (on && t < 3.3) D.seg(ctx, [["vitesse du passager = "], ["?", CM]], W / 2, yy, s1, "center"); else if (flou) D.seg(ctx, [[t < 14 ? "20" : "…", CT], [w < 0 ? " − " : " + "], ["…", CM], [" = "], ["…", CR]], W / 2, yy, s1, "center"); else if (q) D.seg(ctx, [[nz(v, 1), CT], [w < 0 ? " − " : " + "], [nz(Math.abs(w), 1), CM], [" = "], [ms(som), CR]], W / 2, yy, s1, "center"); else D.seg(ctx, [[mob ? "par rapport au siège : " : "par rapport au siège : "], [ms(w), CM]], W / 2, yy, s1 - (mob ? 3 : 1), "center");
        function rang(y, nom, a, b, col, id){ D.T(ctx, nom, xl, y, {s:14.5, w:800, c:col, a:"left"}); if (Math.abs(b - a) * sc > 1.5) D.arrow(ctx, X(a), y, X(b), y, col, 5, 14); D.disc(ctx, X(a), y, 3.4, col); if (id && !on){ G.h.push([id, X(b), y]); D.dot(ctx, X(b), y, col, 7); if (!drag) D.appel(ctx, X(b), y, 8, col, T0 + (id === "w" ? 0.5 : 0)); } }
        var r1 = y0 + 70, r2 = y0 + 104, r3 = y0 + 148, gr = dk ? "#3f5374" : "#c3cedb"; D.raw(ctx, function(){ if (q){ [[0, r1, r3], [v, r1, r2], [v + w, r2, r3]].forEach(function(g){ D.line(ctx, [[X(g[0]), g[1]], [X(g[0]), g[2]]], gr, 1.6, [4, 4]); }); D.line(ctx, [[xl, y0 + 126], [x0 + wc - 16, y0 + 126]], gr, 1.6); } else D.line(ctx, [[X(0), r1 - 14], [X(0), r2 + 26]], gr, 1.6, [4, 4]); });
        if (q){ rang(r1, "train / quai", 0, v, CT, "v"); rang(r2, "marche / train", v, v + w, CM, "w"); rang(r3, "passager / quai", 0, v + w, CR); if (Math.abs(som) < 0.01) D.T(ctx, "immobile", X(0) + 12, r3, {s:15.5, w:800, c:CR, a:"left"}); }
        else { rang(r1, "marche / train", 0, w, CM, "w"); rang(r2 + 14, "quai / train", 0, -v, D.MUT, "g"); D.T(ctx, v ? "le quai recule à " + nz(v, 0) + " m/s" : "le quai ne bouge pas", W / 2, y0 + 160, {s:14.5, w:700, c:D.MUT}); } }
      V.end(); var ca = on && t < 3.3;
      ro.set(0, flou ? "…" : ms(v)); ro.set(1, ca ? "?" : flou ? "…" : ms(w)); ro.set(2, on && t < 7.2 ? "?" : flou ? "…" : ms(som) + D.sg(som * 3.6, 0) + nz(som * 3.6, 0) + " km/h"); ro.set(3, flou ? "…" : ms(-v));
      nt(q ? som === 0 && w !== 0 ? "Vu du quai, le passager est immobile : sa marche annule l'avance du train. Vu du train, il marche bien à " + ms(Math.abs(w)) + "." : "Dans le référentiel du quai, les deux vitesses s'ajoutent (marche vers l'arrière : elle compte en négatif)." : "Dans le référentiel du train, le siège est immobile : seule la marche compte, et c'est le quai qui défile vers l'arrière.", !on && q && som === 0 && w !== 0 ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (run){ var v = +vt.value, w = +wm.value, q = ref.value === "q", f = rate(v, w, ref.value) * dt; E.T += q ? v * f : 0; E.G -= q ? 0 : v * f; E.P += (q ? v + w : w) * f; E.ph += Math.abs(w) * f; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c01-referentiel> */
