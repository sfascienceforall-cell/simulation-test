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
/* Physique 4e · chapitre 2 · Accélération et mouvement rectiligne uniformément accéléré */
/* ---- Trois graphiques synchronisés (refaite le 12/12/2026 en « schéma 2D ») : un mobile sur un rail gradué, a(t), v(t) et x(t) tracés en direct ---- */
(function(){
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

function carFlat(c, x, yb, L, wph, rev){
  var g = c.ctx, h = L * 0.24, r = L * 0.1;
  g.save(); g.fillStyle = "rgba(15,27,45,.10)"; g.beginPath(); g.ellipse(x, yb + 1, L * 0.5, 3, 0, 0, PI2); g.fill(); g.restore();
  poly(g, [[x - L * 0.2, yb - r - h * 0.9], [x - L * 0.08, yb - r - h * 1.75], [x + L * 0.17, yb - r - h * 1.75], [x + L * 0.3, yb - r - h * 0.9]]); g.fillStyle = "#c9dcf0"; g.fill(); g.strokeStyle = "#2a4f94"; g.lineWidth = 2; g.stroke();
  seg(g, [x + L * 0.05, yb - r - h * 1.75], [x + L * 0.05, yb - r - h * 0.9], 2.4, "#2a4f94");
  rr(g, x - L / 2, yb - r - h, L, h, h * 0.35); g.fillStyle = lg(g, 0, yb - r - h, 0, yb - r, [[0, "#3f6fc0"], [1, "#2a539d"]]); g.fill();
  g.fillStyle = "#ffe9a8"; g.fillRect(x + L / 2 - 5, yb - r - h * 0.75, 4, h * 0.25);
  g.fillStyle = rev ? "#ffffff" : "#d0473a"; g.fillRect(x - L / 2 + 1, yb - r - h * 0.75, 4, h * 0.25);
  [x - L * 0.3, x + L * 0.3].forEach(function(wx){ disc(g, wx, yb - r, r, "#232a35"); disc(g, wx, yb - r, r * 0.45, "#c9d1dc"); g.strokeStyle = "#232a35"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(wx + Math.cos(wph) * r * 0.45, yb - r + Math.sin(wph) * r * 0.45); g.lineTo(wx - Math.cos(wph) * r * 0.45, yb - r - Math.sin(wph) * r * 0.45); g.stroke(); });
  return yb - r - h * 1.75;
}
SFA.sim({
  id:"p4-c02-trois-graphes", ch:"c02", tag:"Graphes",
  titre:"Trois graphiques synchronisés : a, v et x",
  resume:"Un mobile roule sur un rail gradué : a(t), v(t) et x(t) se tracent en même temps. L'aire sous a(t) donne Δv, l'aire sous v(t) le déplacement.",
  but:"Un mobile roule en ligne droite (mouvement rectiligne uniformément accéléré) ; les trois graphiques a(t), v(t) et x(t) se tracent pendant le trajet. Règle la vitesse de départ et l'accélération, puis lance l'animation ou fais glisser l'instant t (curseur, ou glisse sur un graphique). L'aire colorée sous a(t) donne Δv ; l'aire sous v(t) donne le déplacement.",
  aRetenir:"Mouvement rectiligne uniformément accéléré : v = v₀ + a·t et x = v₀·t + ½·a·t². Pente de v(t) = accélération. Aire sous v(t) = déplacement. Aire sous a(t) = variation de vitesse.",
  piege:"a = 0 ne veut pas dire « à l'arrêt » (c'est un mouvement rectiligne uniforme). Et a < 0 ne veut pas toujours dire « ça ralentit » : si v est aussi négative, le mobile accélère vers l'arrière (il recule de plus en plus vite).",
  build:function(k, S){
    var c = mkc(k, 1.32, 1.64), st = {t:0, auto:true, sc:0, hold:0, play:true, drag:false, tt:0, geo:null};
    S.studioDark(c, {"#232a35":"#56657c", "#c9d1dc":"#1c2636", "s:#232a35":"#a3b1c6"});   /* palette de nuit en mode studio : roues en métal sombre */
    function user(){ st.auto = false; }
    var v0 = k.slider("Vitesse de départ v₀", -20, 30, 1, 0, "m/s", user);
    var a = k.slider("Accélération a", -6, 6, 0.5, 3, "m/s²", user);
    var ts = k.slider("Instant t", 0, 10, 0.1, 0, "s", function(val){ user(); st.play = false; st.t = val; });
    var ro = k.readouts(["a", "v(t)", "x(t) (position)", "Δv = a·t"]);
    var nt = k.note("", "");
    var SC = [[0, 3], [20, -4], [-10, 2], [10, 0]];
    k.button("▶ Lancer", function(){ user(); if (st.t >= 10) st.t = 0; st.play = true; }, true);
    k.button("❚❚ Pause", function(){ user(); st.play = false; });
    k.button("↺ t = 0", function(){ user(); st.play = false; st.t = 0; ts.set(0); });
    k.button("Démonstration", function(){ st.auto = true; st.sc = 0; v0.set(SC[0][0]); a.set(SC[0][1]); st.t = 0; st.play = true; st.hold = 0; });
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(ty, p){
      var q = st.geo; if (!q) return;
      var inG = p.x > q.L - 12 && p.x < q.R + 12 && p.y > q.gTop && p.y < q.H;
      if (ty === "move"){ c.cv.style.cursor = inG ? "ew-resize" : "default"; return; }
      if (ty === "down" && inG){ st.drag = true; user(); st.play = false; }
      if ((ty === "down" || ty === "drag") && st.drag){ st.t = clamp(Math.round((p.x - q.L) / (q.R - q.L) * 100) / 10, 0, 10); ts.set(st.t); k.redraw(); }
      if (ty === "up") st.drag = false;
    });
    var lp = k.loop(function(dt){
      st.tt += dt;
      if (st.play){ st.t = Math.min(10, st.t + dt); ts.set(st.t); if (st.t >= 10){ st.play = false; st.hold = 0; } }
      else if (st.auto && st.t >= 10){ st.hold += dt; if (st.hold > 1.6){ st.sc = (st.sc + 1) % SC.length; v0.set(SC[st.sc][0]); a.set(SC[st.sc][1]); st.t = 0; st.play = true; } }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      if (S.studio) c.clear();   /* palette de nuit : le fond clair n'est pas peint, on efface la scène précédente */
      var W = c.W, H = c.H, g = c.ctx, mob = W < 500, A = a.value, V0 = v0.value, T = st.t;
      /* nombres affichés : calculés à l'instant arrondi au dixième, celui qu'on lit (t = 6,2 s → v = 3,0 × 6,2 = 18,6 m/s) */
      var Tq = Math.round(T * 10) / 10;
      var vf = function(t){ return V0 + A * t; }, xf = function(t){ return V0 * t + 0.5 * A * t * t; };
      var vq = vf(Tq), xq = xf(Tq), dvq = A * Tq;
      var ve = vf(10), vlo = Math.min(0, V0, ve), vhi = Math.max(0, V0, ve); if (vhi - vlo < 10){ vhi += 5; vlo -= 5; }
      var xs = [0, xf(10)]; if (A !== 0){ var tv = -V0 / A; if (tv > 0 && tv < 10) xs.push(xf(tv)); }
      var xlo = Math.min.apply(null, xs), xhi = Math.max.apply(null, xs); if (xhi - xlo < 20){ xhi += 10; xlo -= 10; } var mg = (xhi - xlo) * 0.06; xlo -= mg; xhi += mg;
      paper(c, false);
      /* chiffres-clés */
      var ch = 48; card(c, 10, 10, W - 20, ch);
      TX(c, "t = " + F(Tq, 1) + " s", 22, 10 + ch / 2, {size:mob ? 14 : 15, color:P.red, weight:900, align:"left"});
      TX(c, "v = " + F(vq, 1) + " m/s", W / 2 + (mob ? 4 : 0), 10 + ch / 2, {size:mob ? 18 : 22, color:P.green, weight:900});
      TX(c, "x = " + F(xq, 1) + " m", W - 22, 10 + ch / 2, {size:mob ? 14 : 15, color:P.acc, weight:900, align:"right"});
      /* rail gradué, caméra qui suit le mobile */
      var sTop = 10 + ch + 8, yb = sTop + (mob ? 104 : 116), vT = vf(T), xT = xf(T), carL = Math.min(W * 0.24, 120), rp = carL / 4.4, carX = W * 0.5;
      hatch(c, 0, W, yb, true, xT * rp);
      var stp = Math.abs(vT) > 18 ? 20 : 10;
      for (var mk = Math.ceil((xT - carX / rp - 10) / 5) * 5; mk <= xT + (W - carX) / rp + 10; mk += 5){ var bx2 = carX + (mk - xT) * rp; seg(g, [bx2, yb], [bx2, yb - (mk % stp === 0 ? 9 : 4)], 1.5, mk === 0 ? P.red : "rgba(43,54,70,.6)");
        if (mk % stp === 0) TX(c, F(mk, 0) + " m", bx2, yb + 22, {size:12, color:mk === 0 ? P.red : MUTED, weight:800, bg:"rgba(255,255,255,.9)"}); }
      var roof = carFlat(c, carX, yb, carL, xT / (carL * 0.1 / rp), vT < -0.01);
      var kv = W * 0.36 / 30, ka = W * 0.3 / 6, fs = mob ? 12.5 : 13.5;
      function vec(val, k0, y, col, s){ if (Math.abs(val) < 0.05){ disc(g, carX, y, 4, col); tag(c, s, carX + 10, y, col, fs, "left"); return; } farrow(c, carX, y, carX + val * k0, y, col, 4.6); var w = textW(c, s, fs, 800), lx = carX + val * k0 + (val > 0 ? 10 : -10); lx = val > 0 ? Math.min(lx, W - w - 6) : Math.max(lx, w + 6); tag(c, s, lx, y, col, fs, val > 0 ? "left" : "right"); }
      vec(vT, kv, roof - 12, P.green, "v"); vec(A, ka, roof - 38, P.amber, "a = " + F(A, 1) + " m/s²");
      var msg = A === 0 ? "a = 0 : vitesse constante" : Math.abs(vq) < 0.05 ? "v = 0 : le mobile s'arrête un instant" : vq * A > 0 ? "v et a de même sens : |v| augmente" : "v et a de sens opposés : |v| diminue";
      var msgY = yb + 44; TX(c, msg, W / 2, msgY, {size:mob ? 14 : 15, color:A === 0 ? INK : vq * A > 0 ? P.green : P.red, weight:900});
      /* trois graphiques */
      var tlH = 30, L = mob ? 44 : 50, R = W - 18, gTop = msgY + 16, ph = (H - gTop - tlH) / 3;
      st.geo = {L:L, R:R, gTop:gTop, H:H};
      var TX_ = function(t){ return L + t / 10 * (R - L); };
      function panel(i, lo, hi, fn, col, lab, area){
        var top = gTop + i * ph + 4, bot = gTop + (i + 1) * ph - (i === 2 ? 18 : 4), Yp = function(y){ return bot - (y - lo) / (hi - lo) * (bot - top); };
        g.fillStyle = "#ffffff"; rr(g, L, top, R - L, bot - top, 4); g.fill(); g.strokeStyle = "#e1e6ed"; g.lineWidth = 1; g.stroke();
        var sy = niceStep(hi - lo, (bot - top) > 100 ? 4 : 3);
        for (var yv = Math.ceil(lo / sy) * sy; yv <= hi + 1e-9; yv += sy){ var yy = Yp(yv), z = Math.abs(yv) < 1e-9; g.strokeStyle = z ? "#5b6576" : "rgba(120,135,155,.16)"; g.lineWidth = z ? 1.3 : 1; g.beginPath(); g.moveTo(L, yy); g.lineTo(R, yy); g.stroke();
          TX(c, F(z ? 0 : yv, sy < 1 ? 1 : 0), L - 5, yy, {size:12, color:MUTED, weight:700, align:"right"}); }
        for (var tt = 1; tt < 10; tt++){ g.strokeStyle = "rgba(120,135,155,.1)"; g.beginPath(); g.moveTo(TX_(tt), top); g.lineTo(TX_(tt), bot); g.stroke(); }
        if (area){ g.save(); g.beginPath(); g.rect(L, top, R - L, bot - top); g.clip(); var n = 80;
          [[1, alpha(col, 0.22)], [-1, "rgba(192,50,29,.18)"]].forEach(function(sg){ g.beginPath(); g.moveTo(TX_(0), Yp(0)); for (var j = 0; j <= n; j++){ var t2 = T * j / n, y2 = fn(t2); g.lineTo(TX_(t2), Yp(sg[0] > 0 ? Math.max(0, y2) : Math.min(0, y2))); } g.lineTo(TX_(T), Yp(0)); g.closePath(); g.fillStyle = sg[1]; g.fill(); }); g.restore(); }
        g.save(); g.beginPath(); g.rect(L, top - 3, R - L, bot - top + 6); g.clip(); g.lineJoin = "round";
        g.setLineDash([5, 4]); g.strokeStyle = alpha(col, 0.3); g.lineWidth = 2; g.beginPath(); for (var j2 = 0; j2 <= 120; j2++){ var t3 = 10 * j2 / 120; if (j2) g.lineTo(TX_(t3), Yp(fn(t3))); else g.moveTo(TX_(t3), Yp(fn(t3))); } g.stroke();
        g.setLineDash([]); g.strokeStyle = col; g.lineWidth = 3.2; g.beginPath(); for (j2 = 0; j2 <= 120; j2++){ var t4 = T * j2 / 120; if (j2) g.lineTo(TX_(t4), Yp(fn(t4))); else g.moveTo(TX_(t4), Yp(fn(t4))); } g.stroke(); g.restore();
        D.dot(c, TX_(T), Yp(fn(T)), 5.5, col);
        TX(c, lab, L + 8, top + 11, {size:12.5, color:shade(col, -0.2), weight:900, align:"left", bg:"rgba(255,255,255,.78)"});
        return {Y:Yp, top:top, bot:bot};
      }
      var p1 = panel(0, -7, 7, function(){ return A; }, P.amber, "a (m/s²)", true);
      var p2 = panel(1, vlo - 3, vhi + 3, vf, P.green, "v (m/s)", true);
      var p3 = panel(2, xlo, xhi, xf, P.acc, "x (m)", false);
      TX(c, "aire = Δv = " + F(dvq, 1) + " m/s", R - 6, p1.top + 11, {size:12, color:shade(P.amber, -0.25), weight:800, align:"right", bg:"rgba(255,255,255,.95)"});
      TX(c, "aire = déplacement = " + F(xq, 1) + " m", R - 6, p2.top + 11, {size:12, color:shade(P.green, -0.25), weight:800, align:"right", bg:"rgba(255,255,255,.95)"});
      for (var t5 = 0; t5 <= 10; t5 += 2) TX(c, F(t5, 0), TX_(t5), p3.bot + 10, {size:12, color:MUTED, weight:700});
      TX(c, "t (s)", R - 4, p3.bot - 10, {size:12, color:MUTED, weight:800, align:"right", bg:"rgba(255,255,255,.9)"});
      D.line(c, TX_(T), gTop + 4, TX_(T), p3.bot, "rgba(192,50,29,.5)", 1.4, [4, 3]);
      /* frise du temps (on peut la faire glisser) */
      var ty0 = H - 10; rr(g, L, ty0 - 4, R - L, 8, 4); g.fillStyle = "#e1e6ed"; g.fill(); rr(g, L, ty0 - 4, Math.max(8, (R - L) * T / 10), 8, 4); g.fillStyle = alpha(P.red, 0.7); g.fill();
      disc(g, TX_(T), ty0, 7, "#fff"); g.strokeStyle = P.red; g.lineWidth = 2.4; g.beginPath(); g.arc(TX_(T), ty0, 7, 0, PI2); g.stroke();
      TX(c, "t", L - 14, ty0, {size:12, color:P.red, weight:900});
      ro.set(0, F(A, 1) + " m/s²"); ro.set(1, F(vq, 1) + " m/s (" + F(vq * 3.6, 0) + " km/h)"); ro.set(2, F(xq, 1) + " m"); ro.set(3, F(dvq, 1) + " m/s");
      var turn = A !== 0 ? -V0 / A : -1, calc = " À t = " + F(Tq, 1) + " s : v = v₀ + a·t = " + F(V0, 0) + " + (" + F(A, 1) + ") × " + F(Tq, 1) + " = " + F(vq, 1) + " m/s ; x = v₀·t + ½·a·t² = " + F(xq, 1) + " m.";
      if (A === 0) nt.set("a = 0 : la vitesse reste constante (mouvement rectiligne uniforme). v(t) est horizontale, x(t) est une droite." + calc, "warn");
      else if (turn > 0 && turn < 10) nt.set("La vitesse change de signe à t = " + F(turn, 1) + " s : le mobile s'arrête, puis repart en sens inverse. L'aire sous v(t) est alors comptée négative (en rouge)." + calc, "warn");
      else nt.set((V0 * A > 0 || V0 === 0 ? "v et a ont le même signe : |v| augmente." : "v et a de signes opposés : le mobile ralentit.") + calc, "");
    });
  }
});
})();

/* <v8 p4-c02-profil> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la courbe v(t) se dessine à la main, l'aire de chaque tranche s'ajoute et devient un morceau de route */
var M = D.M, H = 620, PROF = [0, 10, 20, 20, 10], AUTRE = [20, 10, 10, 15, 20], n0 = function(v){ return D.fx(v, 0); };
SFA.sim({
  id:"p4-c02-profil", ch:"c02", tag:"Graphes",
  titre:"Dessine la vitesse, le mobile suit",
  resume:"Tire les points du graphique v(t) : la voiture suit, et l'aire sous la courbe donne la distance parcourue.",
  but:"Glisse les 5 points bleus du graphique (au doigt ou à la souris) : la voiture suit ce profil de vitesse. Cherche un profil qui parcourt exactement la distance choisie en 8 s.",
  aRetenir:"Pente d'un segment de v(t) = accélération de ce segment. Aire sous v(t) = distance parcourue. Deux profils différents peuvent donner la même distance.",
  piege:"Un segment horizontal n'est pas un arrêt : c'est une vitesse constante non nulle (a = 0). L'arrêt, c'est v = 0.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29.4, T0 = 0, A = null, drag = -1, v = PROF.slice(), T = 0, pause = 0;
    var tgt = k.select("Distance à parcourir", [[60, "60 m"], [100, "100 m"], [150, "150 m"], [0, "Libre"]], 100, function(){ stop(); });
    k.button("Faire repartir la voiture", function(){ stop(); T = 0; pause = 0; }, true);
    k.button("↺ Profil de départ", function(){ stop(); v = PROF.slice(); T = 0; });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Distance totale (aire)", "Vitesse moyenne", "Accélération la plus grande (en valeur)", "Écart à la distance choisie"]), nt = D.note(k);
    function stop(){ if (demo.on) v = v.map(Math.round); demo.stop(); }
    function vAt(t){ var j = Math.min(3, Math.floor(t / 2)); return v[j] + (v[j + 1] - v[j]) * (t - 2 * j) / 2; }
    function xAt(z){ var x = 0, i, s; for (i = 0; i < 4; i++){ s = D.clamp(z - 2 * i, 0, 2); x += v[i] * s + (v[i + 1] - v[i]) / 4 * s * s; } return x; }
    /* ---- démo ---- */
    function drive(t){ var u = D.ease(D.u(t, 18.2, 19.4)) * (1 - D.ease(D.u(t, 24.2, 25))); v = PROF.map(function(p, i){ return D.lerp(p, AUTRE[i], u); });
      T = t < 14.4 ? D.clamp(t - 3.2, 0, 8) : t < 18.2 ? 2 + D.clamp(t - 15, 0, 2) : t < 19.6 ? 0 : t < 24.2 ? D.clamp((t - 19.6) * 2.5, 0, 8) : 8; }
    var TI = [[0, "Quelle distance en 8 secondes ?"],
      [3.2, [["La "], ["vitesse", "BL"], [" change en route"]], ["elle monte, reste à 20 m/s, redescend"]],
      [7.2, [["L'"], ["aire", "OR"], [" grandit avec la route"]], ["chaque tranche ajoute ses mètres"]],
      [11.2, [["Distance : "], ["110 m", "RO"]], ["c'est toute l'aire sous la courbe"]],
      [14.4, [["Une tranche : "], ["30 m", "OR"]], ["15 m/s en moyenne, pendant 2 s"]],
      [18.2, "Autre profil, même distance"],
      [22.8, "Autre profil, même distance", ["encore 110 m : seule l'aire compte"], 1],
      [24.2, [["La pente, c'est l'"], ["accélération", "VE"]], ["ici, 10 m/s de plus en 2 s"]]];
    /* ---- gestes : les cinq points ---- */
    c.pointer(function(type, q){ var p = V.pt(q), best = -1, bd = 32, i; if (!A) return; for (i = 0; i < 5; i++){ var d = Math.hypot(p.x - A.X(2 * i), p.y - A.Y(v[i])); if (d < bd){ bd = d; best = i; } }
      if (type === "move"){ c.cv.style.cursor = best >= 0 ? "ns-resize" : "default"; return; } if (type === "down" && best >= 0){ stop(); drag = best; }
      if (type === "drag" && drag >= 0){ v[drag] = D.clamp(Math.round(A.iy(p.y)), 0, 30); T = 8; pause = 0; } if (type === "up"){ if (drag >= 0){ T = 0; pause = 0; } drag = -1; } });
    /* voiture au trait, vue de profil, roues qui tournent */
    function auto(ctx, x, y, L, ro){ var r = L * 0.105, a = x - L / 2, P = [[0.02, -0.14], [0.03, -0.27], [0.18, -0.31], [0.32, -0.46], [0.63, -0.46], [0.78, -0.30], [0.95, -0.26], [0.99, -0.14]].map(function(p){ return [a + p[0] * L, y + p[1] * L]; }); D.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, "FD"); ctx.beginPath(); P.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.closePath(); ctx.fill(); }); M.zone(ctx, function(z){ P.forEach(function(p, i){ z[i ? "lineTo" : "moveTo"](p[0], p[1]); }); z.closePath(); }, "BL", 0.10); M.line(ctx, P.concat([P[0]]), "EN", 2.2);
      M.line(ctx, [[0.24, -0.31], [0.345, -0.42], [0.46, -0.42], [0.46, -0.31], [0.24, -0.31]].map(function(p){ return [a + p[0] * L, y + p[1] * L]; }), "EN", 1.3); M.line(ctx, [[0.50, -0.31], [0.50, -0.42], [0.615, -0.42], [0.715, -0.31], [0.50, -0.31]].map(function(p){ return [a + p[0] * L, y + p[1] * L]; }), "EN", 1.3); M.line(ctx, [[a + L * 0.48, y - L * 0.27], [a + L * 0.48, y - L * 0.14]], "EN", 1); M.line(ctx, [[a + L * 0.41, y - L * 0.25], [a + L * 0.45, y - L * 0.25]], "EN", 1.4);
      [0.22, 0.78].forEach(function(f){ var X = a + f * L, Y = y - r; M.cercle(ctx, X, Y, r, "EN", 2.4, true); M.cercle(ctx, X, Y, r * 0.42, "EN", 1.1); for (var i = 0; i < 4; i++){ var z = ro / r + i * Math.PI / 2; M.line(ctx, [[X + Math.cos(z) * r * 0.42, Y + Math.sin(z) * r * 0.42], [X + Math.cos(z) * r * 0.82, Y + Math.sin(z) * r * 0.82]], "EN", 1.2); } }); }
    function aire(ctx, t0, t1, co, al){ if (t1 - t0 < 1e-3) return; M.zone(ctx, function(z){ z.moveTo(A.X(t0), A.Y(0)); z.lineTo(A.X(t0), A.Y(vAt(t0 + 1e-6))); for (var i = 1; i < 5; i++) if (2 * i > t0 && 2 * i < t1) z.lineTo(A.X(2 * i), A.Y(v[i])); z.lineTo(A.X(t1), A.Y(vAt(t1 - 1e-6))); z.lineTo(A.X(t1), A.Y(0)); z.closePath(); }, co, al); }
    /* ---- page ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 430, on = demo.on, t = demo.t, h = D.titre(t, TI), tot = xAt(8), x = xAt(T), R = [0, 1, 2, 3].map(function(i){ return v[i] + v[i + 1]; }), but = +tgt.value, e = tot - but, i, tr = on && t >= 14.4 && t < 18.2, pe = on && t >= 24.2, am = 0;
      M.page(ctx, W, H); for (i = 0; i < 4; i++) am = Math.max(am, Math.abs(v[i + 1] - v[i]) / 2);
      if (on) M.head(ctx, W, h[1], h[2], h[3] ? 1 : D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["Distance : "], [n0(tot) + " m", "RO"]], !but ? ["tire les points bleus : l'aire sous la courbe change"] : Math.abs(e) < 0.5 ? ["c'est exactement la distance choisie"] : e > 0 ? ["il fallait " + but + " m : baisse un point, l'aire diminue", n0(e) + " m de trop : baisse un point"] : ["il fallait " + but + " m : monte un point, l'aire augmente", "il manque " + n0(-e) + " m : monte un point"]);
      /* équation : la somme se complète tranche après tranche */
      var E, fini = T >= 7.999, mv = on && ((t >= 18.2 && t < 19.6) || pe && t < 25), nb = Math.min(4, Math.floor(T / 2 + 1e-6)), s0 = mob ? 29 : 35;
      if (pe) E = [["*a*", "VE"], " = ", {f:[[["Δ*v*", "BL"]], "Δ*t*"]}, " = ", {f:[[["10 m/s", "BL"]], "2 s"]}, " = ", ["5 m/s^{2}", "VE"]];
      else if (tr) E = [["*d*_{2}", "OR"], " = ", {f:[[["10 + 20", "BL"]], "2"]}, " × 2 = ", ["30 m", "OR"]];
      else if (!on || (T > 0 && !mv)){ E = [["*d*", "RO"], " = "]; for (i = 0; i < 4; i++){ var z = !on || i < nb ? R[i] : i === nb ? x - xAt(2 * i) : null; if (z !== null && (i < nb || !on || z > 0.5 || i === 0)) E.push([(i ? " + " : "") + n0(z), "OR"]); } if (!on || fini) E.push(" = ", [n0(tot) + " m", "RO"]); }
      else E = [["*d*", "RO"], " = ", ["aire sous ", "OR"], ["*v*(*t*)", "BL"]];
      M.eq(ctx, E, W / 2, 118, {s:s0, mx:W - 36});
      /* graphique v(t) */
      A = M.axes(ctx, {L:mob ? 46 : 54, R:W - (mob ? 28 : 32), T:180, B:402, x0:0, x1:8.75, y0:0, y1:31, quad:true, xt:[0, 2, 4, 6, 8].map(function(z){ return [z, z || on || v[0] > 1.5 ? n0(z) : null]; }), yt:[10, 20, 30].map(function(z){ return [z, n0(z)]; }), nx:"*t* (s)", ny:"*v* (m/s)", nxb:false});
      var q = on ? D.ease(D.u(t, 0.1, 1.6)) : 1, full = on ? 0 : 0.10; if (full) aire(ctx, 0, 8, "OR", full);
      if (tr){ aire(ctx, 0, 8, "OR", 0.07); aire(ctx, 2, 4, "OR", 0.34); } else for (i = 0; i < 4; i++) aire(ctx, 2 * i, D.clamp(T, 2 * i, 2 * i + 2), "OR", (i % 2 ? 0.34 : 0.24) + (on && t > 11.2 && t < 14.4 ? 0.3 * Math.max(0, Math.sin(Math.PI * D.clamp((t - 11.4 - i * 0.5) / 0.9, 0, 1))) : 0));
      for (i = 1; i < 4; i++) if (T >= 2 * i || !on) M.line(ctx, [[A.X(2 * i), A.Y(0)], [A.X(2 * i), A.Y(v[i])]], "OR", 1.2);
      if (on && t > 18.2 && t < 25){ ctx.save(); ctx.globalAlpha = D.u(t, 18.2, 18.6); M.line(ctx, PROF.map(function(p, j){ return [A.X(2 * j), A.Y(p)]; }), M.pale(ctx, "BL", 0.45), 1.8, [4, 4]); ctx.restore(); }
      if (tr){ var k2 = D.u(t, 15.4, 16); ctx.save(); ctx.globalAlpha = k2; M.line(ctx, [[A.X(2), A.Y(0)], [A.X(2), A.Y(15)], [A.X(4), A.Y(15)], [A.X(4), A.Y(0)]], "EN", 1.8, [5, 4]); M.T(ctx, "15 m/s", A.X(2) - 8, A.Y(15) - 12, {s:16, c:"BL", a:"right", fond:1}); ctx.restore(); }
      function mot(i){ var mo = R[i] / 2, sg = v[i + 1] > v[i] ? 1 : v[i + 1] < v[i] ? -1 : 0, coin = mo >= 3.5 && mo < 9 && sg, s = mob ? coin ? 15 : 17 : 20, w = M.w(ctx, n0(R[i]) + " m", s); return {w:w, s:s, x:coin ? sg > 0 ? A.X(2 * i + 2) - (mob ? 4 : 7) - w / 2 : A.X(2 * i) + (mob ? 4 : 7) + w / 2 : A.X(2 * i + 1 + Math.max(mo < 9 ? 0.28 : 0, Math.abs(v[i + 1] - v[i]) / 30 * 0.3) * sg), y:mo < 3.5 ? A.Y(Math.max(v[i], v[i + 1])) - 15 : coin ? A.B - (mob ? 10 : 14) : A.Y(mo * (on && !i && t > 18.2 && t < 25 ? 0.62 : 0.5))}; }
      /* la courbe, puis les mètres de chaque tranche */
      var P = [[A.X(0), A.Y(v[0])]], z8 = 8 * q; for (i = 1; i < 5; i++){ if (2 * i <= z8) P.push([A.X(2 * i), A.Y(v[i])]); else { P.push([A.X(z8), A.Y(vAt(z8))]); break; } } M.line(ctx, P, "BL", 3.4);
      for (i = 0; i < 4; i++) if (!on || (tr ? i === 1 : pe ? 0 : T >= 2 * i + 2)){ var lm = mot(i); M.T(ctx, n0(R[i]) + " m", lm.x, lm.y, {s:lm.s, c:"OR", a:"center"}); }
      /* pente d'un segment */
      if (pe && t > 24.8){ ctx.save(); ctx.globalAlpha = D.u(t, 24.8, 25.3); M.line(ctx, [[A.X(2), A.Y(10)], [A.X(4), A.Y(20)]], "VE", 5); var uz = (T0 * 0.5) % 1; M.pt(ctx, A.X(2 + 2 * uz), A.Y(10 + 10 * uz), "VE", 6); M.cote(ctx, A.X(2), A.Y(10), A.X(4), A.Y(10), "2 s", "EN", 16); M.fl(ctx, A.X(4), A.Y(10), A.X(4), A.Y(20), "BL", 2.6, 10); M.T(ctx, "+ 10 m/s", A.X(4) + 10, A.Y(15), {s:17, c:"BL", fond:1}); ctx.restore(); }
      /* instant en cours */
      if (q >= 1 && !pe){ var it = Math.min(3, Math.floor(T / 2)), ml = R[it] / 2, lt = mot(it), yl = lt.y, vu = (!on || (tr && it === 1)) && ml >= 3.5 && Math.abs(A.X(T) - lt.x) < lt.w / 2 + 6; (vu ? [[0, A.iy(yl + 13)], [A.iy(yl - 13), vAt(T)]] : [[0, vAt(T)]]).forEach(function(g){ if (g[1] > g[0]) M.line(ctx, [[A.X(T), A.Y(g[0])], [A.X(T), A.Y(g[1])]], "EN", 1.3, [3, 3]); }); if (on) for (i = 0; i < 5; i++) M.pt(ctx, A.X(2 * i), A.Y(v[i]), "BL", 4.5); M.pt(ctx, A.X(T), A.Y(vAt(T)), "RO", 6); } if (!on) for (i = 0; i < 5; i++) M.poi(ctx, A.X(2 * i), A.Y(v[i]), "BL", 7, drag < 0 ? T0 + i * 0.2 : null);
      if (!on){ for (i = 0; i < 4; i++) M.T(ctx, (i ? "" : "*a* = ") + D.nz((v[i + 1] - v[i]) / 2, 1), A.X(2 * i + 1), A.B + 35, {s:mob ? 15 : 16.5, c:"VE", a:"center"}); M.T(ctx, "m/s^{2}", A.X(8) + (mob ? 14 : 20), A.B + 35, {s:mob ? 14 : 15.5, c:"VE", a:"center"}); }
      /* la route : chaque tranche d'aire devient un morceau de route */
      var xm = Math.max(tot, but) > 126 ? 240 : 120, yr = 527, Lc = mob ? 84 : 112, r0 = mob ? 54 : 68, r1 = W - (mob ? 58 : 78), X = function(m){ return r0 + m / xm * (r1 - r0); }, st = xm === 120 ? 20 : 40, kv = mob ? 1.6 : 2.3, cb = function(m){ return !on && but && Math.abs(X(but) - X(m)) < 15; };
      M.fl(ctx, 16, yr, W - 14, yr, "EN", 1.5, 9); for (i = 0; i <= xm; i += st){ M.line(ctx, [[X(i), yr], [X(i), yr + 6]], "EN", 1.3); if (!cb(i)) M.T(ctx, n0(i), X(i), yr + 18, {s:14.5, c:"GR", a:"center"}); } M.T(ctx, mob ? "m" : "*x* (m)", W - 14, yr + 18, {s:15, a:"right"});
      for (i = 0; i < 4; i++){ var d0 = xAt(2 * i), d1 = xAt(D.clamp(T, 2 * i, 2 * i + 2)), hid = tr && i !== 1; if (d1 > d0 + 0.01) M.line(ctx, [[X(d0) + 1, yr], [X(d1) - 1, yr]], hid ? M.pale(ctx, "OR", 0.6) : i % 2 ? "OR" : M.pale(ctx, "OR", 0.3), 6); }
      if (!on && but){ var ob = Math.abs(e) < 0.5 && fini; M.fl(ctx, X(but), yr + 30, X(but), yr + 6, "RO", 2, 9); M.T(ctx, ob ? but + " m : atteint" : but + " m à atteindre", D.clamp(X(but), 76, W - 82), yr + 40, {s:15.5, c:"RO", a:"center"}); }
      var vi = vAt(T), xc = X(x); auto(ctx, xc, yr - 3, Lc, xc); if (vi > 0.4 && (!on || (t > 3.2 && t < 11.2) || (tr && T > 2 && T < 4) || (t > 19.6 && !fini))){ for (i = 0; i < 3; i++) M.line(ctx, [[xc - Lc * 0.58 - vi * 0.9, yr - 12 - i * 9], [xc - Lc * 0.58, yr - 12 - i * 9]], "CL", 1.6); M.fl(ctx, xc, yr - Lc * 0.56, xc + vi * kv, yr - Lc * 0.56, "BL", 2.6, 10); M.nomvec(ctx, "v", "", xc - 15, yr - Lc * 0.58, 19, "BL", "center"); }
      M.leg(ctx, W, H - 24, [["courbe : vitesse", "BL"], ["aire : distance", "OR"], ["pente : accélération", "VE"]], mob ? 14 : 16); V.end();
      /* cases et note */
      ro.set(0, on && t < 11.2 ? "?" : D.nz(tot, 1) + " m"); ro.set(1, on && t < 11.2 ? "?" : D.nz(tot / 8, 2) + " m/s"); ro.set(2, D.nz(am, 1) + " m/s²"); ro.set(3, !but ? "—" : on && t < 11.2 ? "?" : (e > 0.05 ? "+" : "") + D.nz(e, 1) + " m");
      nt(on ? "La voiture suit la courbe : sa position avance d'autant de mètres que l'aire déjà coloriée." : !but ? "Mode libre : tire les points et observe la distance." : Math.abs(e) < 0.5 ? "La voiture parcourt " + n0(tot) + " m : c'est la distance choisie. Cherche un autre profil qui donne la même aire." : e > 0 ? "Trop loin de " + n0(e) + " m : baisse un point, l'aire devient plus petite." : "Il manque " + n0(-e) + " m : monte un point, l'aire devient plus grande.", !on && but && Math.abs(e) >= 0.5 ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (drag < 0){ if (T < 8) T = Math.min(8, T + dt); else if ((pause += dt) > 2.5){ T = 0; pause = 0; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c02-profil> */

/* <v8 p4-c02-freinage> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une rue, une barrière de chantier, et la distance d'arrêt peinte au bord de la route en deux couleurs ; la carte compare avec une vitesse deux fois plus petite */
var Q = D.Q, H = 620, CV = "#1a5fa8", CA = "#0f7a5c", CF = "#c8620a", CR = "#c8372d", nz = D.nz;
SFA.sim({
  id:"p4-c02-freinage", ch:"c02", tag:"Sécurité routière",
  titre:"Distance de freinage et d'arrêt",
  resume:"Réaction + freinage : pourquoi doubler la vitesse multiplie le freinage par 4.",
  but:"Choisis la vitesse, l'état de la route et le temps de réaction. Glisse la barrière pour la rapprocher ou l'éloigner : la voiture s'arrête-t-elle avant ? Glisse la maquette pour la tourner.",
  aRetenir:"Distance d'arrêt = distance de réaction (v·t<sub>r</sub>) + distance de freinage (v²/2a). La distance de freinage est proportionnelle à v² : vitesse × 2, freinage × 4.",
  piege:"On croit que « 10 km/h de plus » est sans conséquence. Mais la distance de freinage grandit avec le carré de la vitesse. Les valeurs de a sont des ordres de grandeur (modèle simplifié, freinage constant).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27.2, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), T = -0.4, run = true, fin = 0, hi = 92;
    var kmh = k.slider("Vitesse initiale", 30, 130, 5, 50, "km/h", function(){ stop(1); }), surf = k.seg("Route", [[7, "Sèche"], [4, "Mouillée"], [2, "Neige"], [1, "Verglas"]], 7, function(){ stop(1); }), tr = k.slider("Temps de réaction", 0.2, 2, 0.1, 1, "s", function(){ stop(1); }), ob = k.slider("Obstacle à", 10, 300, 5, 60, "m", function(){ stop(1); });
    k.button("▶ Freiner !", function(){ stop(1); }, true); k.button("↺ Départ", function(){ stop(1); run = false; T = 0; });
    var demo = D.demo(k, function(){ orb.remet(); surf.set(7); tr.set(1); ob.set(60); hi = 92; drive(0); }), ro = k.readouts(["Distance de réaction", "Distance de freinage", "Distance d'arrêt", "Résultat"]), nt = D.note(k);
    function stop(z){ demo.stop(); if (z){ T = -0.5; run = true; fin = 0; } }
    /* grandeurs : réaction v·t, freinage v²/2a, vitesse au choc */
    function calc(v, a, t, O){ var dr = v * t, df = v * v / (2 * a), s = dr + df, r = {dr:dr, df:df, s:s, tf:t + v / a, choc:s > O + 1e-9}; r.vi = r.choc ? O <= dr ? v : Math.sqrt(v * v - 2 * a * (O - dr)) : 0; r.tc = r.choc ? O <= dr ? O / v : t + (v - r.vi) / a : r.tf; return r; }
    function posi(v, a, t, z){ return z <= t ? v * z : v * t + v * (z - t) - 0.5 * a * (z - t) * (z - t); }
    /* film ralenti : la voiture est entière sur la maquette dès la première image */
    function tb(t){ return t >= 11 ? (t - 11) * 0.6 - 0.35 : t < 3.6 ? t * 1.4 / 3.6 - 0.4 : 1 + (t - 3.6) * 0.5; }
    function drive(t){ kmh.set(t >= 11 ? 100 : 50); T = tb(t); }
    var TC = 15.7, TI = [[0, "À 50 km/h,| où s'arrête la voiture ?"],
      [3.6, [["14 m", CA], [" avant même de freiner"]]],
      [7.6, [["Arrêt en "], ["28 m", CR]], "14 m de réaction, 14 m de freinage"],
      [11, [["Et à "], ["100 km/h", CV], [" ?"]]],
      [TC, [["Choc à "], ["64 km/h", CR]], "il lui fallait 83 m"],
      [19, [["28 m", CR], [" à 50 km/h, "], ["83 m", CR], [" à 100"]]],
      [22.4, [["Vitesse × 2", CV], [", "], ["freinage × 4", CF]]]];
    c.pointer(function(type, q){ var p = V.pt(q), n = G.o && (Math.hypot(p.x - G.o[0], p.y - G.o[1]) < 32);
      if (orb.geste(type, p, n || drag || p.y > 412)) return; if (type === "move"){ c.cv.style.cursor = n || p.y < 412 ? "grab" : "default"; return; }
      if (type === "down" && n){ stop(); drag = {x:p.x, y:p.y, o:+ob.value, e:G.e, k:G.k}; T = -0.5; } if (drag && type === "drag"){ var e = drag.e, da = ((p.x - drag.x) * e[0] + (p.y - drag.y) * e[1]) / (e[0] * e[0] + e[1] * e[1]); ob.set(D.clamp(Math.round((drag.o + da / drag.k) / 5) * 5, 10, 300)); } if (type === "up" && drag){ drag = null; run = true; T = -0.5; fin = 0; } });
    /* ---- voiture en volume : profil extrudé ; a = milieu, L = longueur ---- */
    var PF = [[-0.50, 0.07], [-0.505, 0.20], [-0.46, 0.245], [-0.30, 0.265], [-0.17, 0.405], [0.13, 0.405], [0.29, 0.270], [0.46, 0.225], [0.505, 0.17], [0.50, 0.07]];
    function auto(ctx, Y, a, L, tour){ var w = 0.145, n = Y.n, co = n ? "#2f66b5" : "#2f78d6", vi = n ? "#14243f" : "#21364f", i, P = PF.map(function(p){ return [a + p[0] * L, p[1] * L]; }), F = []; function cote(l, b, col){ Y.poly(ctx, l.map(function(p){ return [a + p[0] * L, b, p[1] * L]; }), col); }
      Y.poly(ctx, [[a - L * 0.52, -w, 0.002], [a + L * 0.60, -w, 0.002], [a + L * 0.60, w * 1.5, 0.002], [a - L * 0.52, w * 1.5, 0.002]], n ? "#000814" : "#26384d", 0.25);
      [-0.30, 0.30].forEach(function(f){ roue(ctx, Y, a + f * L, -w + 0.02, tour); }); for (i = 0; i < P.length - 1; i++) F.push([P[i], P[i + 1], i]); F.sort(function(p, q){ return p[0][0] + p[1][0] - q[0][0] - q[1][0]; });
      F.forEach(function(f){ var g = f[2], m = g === 3 || g === 5, t = g === 4 || g === 2 || g === 6; Y.poly(ctx, [[f[0][0], -w, f[0][1]], [f[1][0], -w, f[1][1]], [f[1][0], w, f[1][1]], [f[0][0], w, f[0][1]]], m ? D.shade(co, 0.18) : t ? D.shade(co, 0.26) : D.shade(co, -0.24)); if (m) Y.poly(ctx, [[D.lerp(f[0][0], f[1][0], 0.08), -w + 0.03, D.lerp(f[0][1], f[1][1], 0.08)], [D.lerp(f[0][0], f[1][0], 0.9), -w + 0.03, D.lerp(f[0][1], f[1][1], 0.9)], [D.lerp(f[0][0], f[1][0], 0.9), w - 0.03, D.lerp(f[0][1], f[1][1], 0.9)], [D.lerp(f[0][0], f[1][0], 0.08), w - 0.03, D.lerp(f[0][1], f[1][1], 0.08)]], vi); });
      cote(PF, w, D.shade(co, -0.06)); cote([[-0.285, 0.275], [-0.175, 0.385], [-0.035, 0.385], [-0.035, 0.275]], w + 0.002, vi); cote([[0.0, 0.275], [0.0, 0.385], [0.115, 0.385], [0.245, 0.275]], w + 0.002, vi); cote([[-0.25, 0.30], [-0.20, 0.35], [-0.17, 0.35], [-0.22, 0.30]], w + 0.003, n ? "#4a6fa8" : "#6f93bd"); cote([[-0.505, 0.115], [-0.505, 0.14], [0.505, 0.14], [0.505, 0.115]], w + 0.002, D.shade(co, -0.28));
      var fa = a + 0.505 * L + 0.002; [-w + 0.025, w - 0.085].forEach(function(b){ Y.poly(ctx, [[fa, b, 0.085], [fa, b + 0.06, 0.085], [fa, b + 0.06, 0.118], [fa, b, 0.118]], "#ffe08a"); }); [-0.30, 0.30].forEach(function(f){ roue(ctx, Y, a + f * L, w + 0.008, tour); }); }
    function roue(ctx, Y, a, b, tour){ var r = 0.065; Y.plan(ctx, [a, b, r], [r, 0, 0], [0, 0, r], function(x){ x.fillStyle = Y.n ? "#0a1322" : "#1c2a3c"; x.beginPath(); x.arc(0, 0, 1, 0, 6.2832); x.fill(); x.fillStyle = Y.n ? "#9fb3d1" : "#dbe3ec"; x.beginPath(); x.arc(0, 0, 0.60, 0, 6.2832); x.fill(); x.strokeStyle = Y.n ? "#0a1322" : "#4b5c72"; x.lineWidth = 0.17; for (var i = 0; i < 5; i++){ var z = -tour / r + i * 1.25664; x.beginPath(); x.moveTo(0, 0); x.lineTo(0.56 * Math.cos(z), 0.56 * Math.sin(z)); x.stroke(); } }); }
    /* barrière de chantier rouge et blanche ; ch = 0 debout, 1 couchée par le choc */
    function barriere(ctx, Y, a, ch){ var i, n = 6, b0 = -0.24, b1 = 0.24, an = ch * 1.15, h0 = 0.13, h1 = 0.21; function P(b, z){ return [a + 0.02 + z * Math.sin(an), b, 0.01 + z * Math.cos(an)]; } Y.poly(ctx, [[a, b0, 0.002], [a + 0.10 + ch * 0.1, b0, 0.002], [a + 0.10 + ch * 0.1, b1 + 0.04, 0.002], [a, b1 + 0.04, 0.002]], Y.n ? "#000814" : "#26384d", 0.22); [b0 + 0.04, b1 - 0.04].forEach(function(b){ Y.boite(ctx, a - 0.03, b - 0.015, 0, 0.10, 0.03, 0.02, "#4b5870"); Y.tige(ctx, P(b, 0.01), P(b, 0.235), 0.022, Y.n ? "#9fb3d1" : "#e3e8ee"); }); for (i = 0; i < n; i++){ var u = D.lerp(b0, b1, i / n), v = D.lerp(b0, b1, (i + 1) / n); [[h0, h1], [0.045, 0.095]].forEach(function(z){ Y.poly(ctx, [P(u, z[0]), P(v, z[0]), P(v, z[1]), P(u, z[1])], (i + (z[0] < 0.1 ? 1 : 0)) % 2 ? "#ffffff" : "#d8382b"); }); } if (ch < 0.5) [b0 + 0.04, b1 - 0.04].forEach(function(b){ var q = P(b, 0.25), I = Y.I(q[0], q[1], q[2]), on = Math.sin(T0 * 6) > 0; if (on) D.disc(ctx, I[0], I[1], Y.S * 0.055, "rgba(255,190,60,.35)"); D.disc(ctx, I[0], I[1], Y.S * 0.026, on ? "#ffc02e" : "#c98a1e"); }); }
    function pas(d){ return D.nice(d / 6.5); }
    /* question en grand : deux lignes de longueurs voisines si une seule ne tient pas à sa taille normale */
    function question(ctx, W, q){ var dk = D.dk(ctx), s = W < 420 ? 25 : 29, m = W - 32, co = q.split("| "), L, i, a, b, best = 1e9, N; q = co.join(" "); L = [q]; N = q.replace(" ?", "\u00a0?").split(" "); if (D.tw(ctx, q, s, 900) > m && co.length > 1) L = co; else if (D.tw(ctx, q, s, 900) > m) for (i = 1; i < N.length; i++){ a = N.slice(0, i).join(" "); b = N.slice(i).join(" "); var w = Math.max(D.tw(ctx, a, s, 900), D.tw(ctx, b, s, 900)); if (w < best){ best = w; L = [a, b]; } } while (s > 15 && L.some(function(z){ return D.tw(ctx, z, s, 900) > m; })) s -= 0.5;
      D.raw(ctx, function(){ L.forEach(function(z, j){ D.T(ctx, z, W / 2, L.length > 1 ? 29 + j * 31 : 42, {s:s, w:900, c:dk ? "#ffffff" : "#10305c"}); }); }); }
    /* socle : [A0 ; A1] le long de la route, [B0 ; B1] en travers */
    var A0 = -1.2, A1 = 1.2, B0 = -0.58, B1 = 0.82;
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), km = +kmh.value, v = km / 3.6, a = +surf.value, tt = +tr.value, O = +ob.value, R = calc(v, a, tt, O), z = D.clamp(T, -9, R.tc), x = posi(v, a, tt, z), ar = T >= R.tc - 1e-6, vn = ar ? 0 : z <= tt ? v : Math.max(0, v - a * (z - tt)), i, m0 = function(q){ return nz(q, 0) + " m"; }, m1 = function(q){ return nz(q, 1) + " m"; };
      function C(p, q){ return dk ? q : p; }
      ctx.save(); ctx.translate(-V.ox, 0); Q.fond(ctx, c.W / V.sc, c.H / V.sc); ctx.restore();
      if (on && typeof h[1] === "string") question(ctx, W, h[1]); else if (on) Q.head(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else if (R.choc) Q.head(ctx, W, [["Choc à "], [nz(R.vi * 3.6, 0) + " km/h", CR]], O <= R.dr ? "elle atteint la barrière avant même de freiner" : "il lui fallait " + m0(R.s) + " pour s'arrêter"); else Q.head(ctx, W, [["Arrêt en "], [m0(R.s), CR]], [m1(R.dr) + " de réaction, " + m1(R.df) + " de freinage"]);
      var oq = {a:Math.max(-0.72, orb.a - 0.26), e:orb.e + 0.11}, SS = Math.min(W / 3.52, 146), Y = Q.cadre(SS, W * 0.5, mob ? 246 : 226, dk, oq, [[A0 - 0.05, B0 - 0.05, 0.22], [A1 + 0.05, B0 - 0.05, 0.3], [A0 - 0.05, B1 + 0.05, 0], [A0 - 0.05, B1 + 0.05, -0.24], [A1 + 0.05, B1 + 0.05, -0.24], [A1 + 0.05, B0 - 0.05, -0.24]], W, 84, 402), I = Y.I, AZ = -0.42, KU = (1.13 - AZ) / hi, ax = function(q){ return AZ + q * KU; }, L = 0.64, e0 = I(0, 0, 0), e1 = I(1, 0, 0), sol = a === 2 ? "#eef3f8" : a === 1 ? "#d5e6ee" : a === 4 ? "#93bb77" : "herbe"; if (dk && a < 4) sol = "#7f95b3"; G.e = [e1[0] - e0[0], e1[1] - e0[1]]; G.k = KU; var uo = ax(O);
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, hi.toFixed(1) + "/" + a, function(x2){ Y.socle(x2, A0, A1, B0, B1, {sol:sol, ep:0.22}); var r = {7:C("#8793a3", "#2a3a52"), 4:C("#5f6d80", "#1f2c42"), 2:C("#dfe7ef", "#6c82a2"), 1:C("#b9d9e8", "#3f6a86")}[a], bd = a < 4 ? C("#9fb0c2", "#a9bdd8") : C("#f4f7fa", "#8fa5c4");
          Y.poly(x2, [[A0, -0.25, 0], [A1, -0.25, 0], [A1, 0.25, 0], [A0, 0.25, 0]], r); [-0.235, 0.22].forEach(function(b){ Y.poly(x2, [[A0, b, 0], [A1, b, 0], [A1, b + 0.015, 0], [A0, b + 0.015, 0]], bd); });
          if (a === 4) [[-0.5, 0.10, 0.10], [0.35, -0.12, 0.13], [1.05, 0.08, 0.10], [-1.02, -0.1, 0.09]].forEach(function(f){ Y.disque(x2, f[0], f[1], 0.001, f[2], C("#9cc4e6", "#3f5f86"), 0.65); }); if (a === 1) for (var j = 0; j < 8; j++){ var u = A0 + 0.10 + j * 0.31; Y.poly(x2, [[u, -0.2, 0.001], [u + 0.10, -0.2, 0.001], [u + 0.02, 0.2, 0.001], [u - 0.08, 0.2, 0.001]], "rgba(255,255,255,.35)"); }
          /* tranche graduée */
          for (var s = pas(hi), g = 0; g <= hi * 1.05; g += s / 2){ var q = ax(g), gr = Math.abs(g / s - Math.round(g / s)) < 1e-6; if (q > A1 - 0.02) continue; D.line(x2, [I(q, B1 + 0.05, 0), I(q, B1 + 0.05, gr ? -0.07 : -0.04)], "#ffffff", gr ? 2 : 1.2); if (gr) Y.plan(x2, [q, B1 + 0.05, -0.145], [1 / SS, 0, 0], [0, 0, -1 / SS], function(y){ D.T(y, nz(g, 0) + (g === 0 ? " m" : ""), 0, 0, {s:mob ? 13 : 15, w:800, c:"#ffffff"}); }); } }, oq);
        /* une maison et deux arbres, derrière la route */
        var toit = a === 2 ? C("#f4f8fc", "#b5c6de") : null, F = [[-0.30, -0.55, 0.38, 0.25, 0.28, "#dfe5ec"]].map(function(f){ return [f[0] + f[2] / 2, f[1] + f[3] / 2, function(){ Y.maison(ctx, f[0], f[1], f[2], f[3], f[4], f[5], {toit:"pente", ct:toit, nf:2, ne:1, lum:dk ? 0.7 : 0}); }]; }); [[-0.86, 0.32], [0.94, 0.34]].forEach(function(f){ F.push([f[0], -0.40, function(){ Y.arbre(ctx, f[0], -0.42, f[1], T0); }]); }); Y.trie(ctx, F);
        /* bande peinte au bord de la route : réaction puis freinage */
        var u0 = ax(0), uz = ax(Math.max(0, Math.min(x, R.dr))), ux = ax(Math.max(0, x)), us = ax(R.s), bl = 0.275, bh = 0.385; function bande(p, q, col, al){ q = Math.min(q, A1 - 0.01); if (q - p > 0.002) Y.poly(ctx, [[p, bl, 0.002], [q, bl, 0.002], [q, bh, 0.002], [p, bh, 0.002]], col, al); } var gC = C("#1f9a72", "#3fb58a"), oC = C("#f08a24", "#f39a45");
        if (R.choc && ar){ bande(Math.max(ux, ax(0)), us, oC, 0.38); for (i = Math.max(ux, u0); i < Math.min(us, A1 - 0.02) - 0.045; i += 0.055) Y.poly(ctx, [[i, bl, 0.003], [i + 0.012, bl, 0.003], [i + 0.045, bh, 0.003], [i + 0.033, bh, 0.003]], oC, 0.75); } bande(u0, uz, gC); bande(ax(R.dr), ux, oC); Y.poly(ctx, [[u0 - 0.006, -0.22, 0.003], [u0 + 0.006, -0.22, 0.003], [u0 + 0.006, 0.45, 0.003], [u0 - 0.006, 0.45, 0.003]], C("#ffffff", "#dfe9f6"));
        if (z > tt) [-0.11, 0.11].forEach(function(b){ var p = ax(R.dr) - L * 0.16, q = ux - L * 0.16; Y.poly(ctx, [[p, b - 0.018, 0.003], [q, b - 0.018, 0.003], [q, b + 0.018, 0.003], [p, b + 0.018, 0.003]], a < 4 ? "#7d90a8" : "#1c2634", 0.55); });
        var ac = ax(x) - L * 0.505, al = G.al = D.u(ac, A0 + 0.10, A0 + 0.22), ch = R.choc && ar ? D.ease(D.u(on ? tb(t) : T, R.tc, R.tc + 0.35)) : 0, M = [[uo + 0.05, 0, function(){ if (uo < A1 - 0.01) barriere(ctx, Y, uo, ch); }]]; if (al > 0.01) M.push([ac, 0, function(){ ctx.save(); ctx.globalAlpha *= al; auto(ctx, Y, ac, L, ac); ctx.restore(); }]); Y.trie(ctx, M); G.o = I(uo + 0.02, 0.06, 0.17); G.nez = I(ac, 0, 0.27);
        if (ch > 0 && ch < 0.999){ var p = I(uo, 0, 0.14); for (i = 0; i < 9; i++){ var w = i * 0.698 + 0.3, r0 = SS * (0.10 + 0.18 * ch), r1 = r0 + SS * 0.14 * (1 - ch * 0.6); D.line(ctx, [[p[0] + Math.cos(w) * r0, p[1] + Math.sin(w) * r0], [p[0] + Math.cos(w) * r1, p[1] + Math.sin(w) * r1]], "#ffb02e", 3.5); } }
        /* pluie ou neige */
        if (a === 4 || a === 2){ ctx.save(); ctx.strokeStyle = C("rgba(40,90,150,.45)", "rgba(170,205,245,.45)"); ctx.fillStyle = C("#ffffff", "#dfe9f6"); ctx.lineWidth = 1.3; for (i = 0; i < 46; i++){ var xx = (i * 0.618 % 1) * (W - 30) + 15, vv = a === 4 ? 1.5 : 0.22, yy = 90 + ((i * 0.377 + T0 * vv * (0.8 + (i % 5) * 0.1)) % 1) * 285; if (a === 4){ ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - 3, yy + 12); ctx.stroke(); } else { ctx.beginPath(); ctx.arc(xx + Math.sin(T0 + i) * 6, yy, 1.5 + (i % 3) * 0.6, 0, 6.2832); ctx.fill(); } } ctx.restore(); } });
      /* étiquettes */
      var fs = mob ? 14 : 15.5; if (G.al > 0.5) Q.tag(ctx, G.nez[0], Math.max(98, G.nez[1] - (mob ? 30 : 38)), [[ar ? R.choc ? "choc !" : "arrêt" : nz(vn * 3.6, 0) + " km/h", ar && R.choc ? CR : CV, fs]], G.nez[0], G.nez[1] - 4, W); var tv = D.clamp(G.nez[0], 45, W - 45), tw = Math.max(98, G.nez[1] - (mob ? 30 : 38)), tx = G.o[0] + (mob ? 6 : 10), ty = Math.max(98, G.o[1] - (mob ? 52 : 66)); if (uo < A1 - 0.01 && !(R.choc && ar) && !(Math.abs(tx - tv) < (mob ? 82 : 88) && Math.abs(ty - tw) < 32)) Q.tag(ctx, G.o[0] + (mob ? 6 : 10), Math.max(98, G.o[1] - (mob ? 52 : 66)), [[m0(O), null, fs]], G.o[0], G.o[1] - (mob ? 14 : 20), W);
      if (!on){ D.appel(ctx, G.o[0], G.o[1], 13, CR, T0); D.raw(ctx, function(){ ctx.strokeStyle = C(CR, "#ff8a80"); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(G.o[0], G.o[1], 14, 0, 6.2832); ctx.stroke(); }); }
      /* mètres de chaque morceau : cartes blanches sous la bande, pointées vers leur couleur */
      var c1 = z >= tt - 1e-6 || O <= R.dr && ar, c2 = ar, d2 = R.choc ? Math.max(0, O - R.dr) : R.df, q1 = I(ax(Math.min(R.dr, O) / 2), 0.36, 0), q2 = I(ax(R.dr + d2 / 2), 0.36, 0), l1 = [q1[0] - 3, q1[1] + (mob ? 26 : 33)], l2 = [q2[0] - 3, q2[1] + (mob ? 26 : 33)], t1 = m0(Math.min(R.dr, R.choc ? O : R.dr)), t2 = m0(d2), g1 = D.tw(ctx, t1, fs, 800), g2 = D.tw(ctx, t2, fs, 800), ec = (g1 + g2) / 2 + 32 - (l2[0] - l1[0]); if (c2 && d2 > 0.5 && ec > 0){ l1[0] -= ec / 2; l2[0] += ec / 2; } if (c1) Q.tag(ctx, l1[0], l1[1], [[t1, CA, fs]], q1[0], q1[1], W); if (c2 && d2 > 0.5 && q2[0] < W - 20) Q.tag(ctx, l2[0], l2[1], [[t2, CF, fs]], q2[0], q2[1], W);
      if (!SFA.studio) orb.conseil(ctx, mob ? 92 : 94, 398, T0);
      /* ---- carte : même route, deux vitesses ---- */
      var x0 = 14, y0 = 420, wc = W - 28, cmp = on ? 50 : km / 2, gd = on ? 100 : km, Ra = calc(cmp / 3.6, a, tt, 1e9), Rb = calc(gd / 3.6, a, tt, 1e9), xb = x0 + (mob ? 92 : 98), wm = wc - (xb - x0) - (mob ? 60 : 70), ech = wm / Rb.s, hB = 26, pA = on ? t >= 11 ? 1 : 0 : 1; Q.carte(ctx, x0, y0, wc, H - y0 - 12);
      var yl = y0 + 20, lx = xb; [["réaction", CA, "#1f9a72"], ["freinage", CF, "#f08a24"]].forEach(function(l){ D.raw(ctx, function(){ D.rr(ctx, lx, yl - 6, 12, 12, 3); ctx.fillStyle = C(l[2], l[2]); ctx.fill(); }); D.T(ctx, l[0], lx + 18, yl, {s:14.5, w:800, c:l[1], a:"left"}); lx += D.tw(ctx, l[0], 14.5, 800) + 38; });
      function barre(y, nom, r, xr, comp, quatre, q1){ D.T(ctx, nom, x0 + 14, y + hB / 2, {s:14.5, w:800, c:CV, a:"left"}); D.raw(ctx, function(){ D.rr(ctx, xb, y, wm, hB, 5); ctx.fillStyle = C("#eef2f6", "#20304a"); ctx.fill(); var w1 = Math.min(xr, r.dr) * ech, w2 = Math.max(0, Math.min(xr, r.s) - r.dr) * ech; ctx.fillStyle = C("#1f9a72", "#2f9f79"); if (w1 > 0) ctx.fillRect(xb, y, w1, hB); ctx.fillStyle = C("#f08a24", "#e08a35"); if (w2 > 0) ctx.fillRect(xb + w1, y, w2, hB);
          if (quatre > 0){ for (var j = 0; j < 4; j++){ var k4 = D.clamp(quatre - j, 0, 1); if (k4 <= 0) continue; var w4 = q1.df * ech; ctx.save(); ctx.globalAlpha = k4; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.strokeRect(xb + r.dr * ech + j * w4 + 1, y + 1, w4 - 2, hB - 2); ctx.restore(); } }
          function num(s, xa, w){ var sz = mob ? 13 : 14.5, l = D.tw(ctx, s, sz, 800); if (w > l + 6) D.T(ctx, s, xa + w / 2, y + hB / 2 + 0.5, {s:sz, w:800, c:"#ffffff"}); else return 0; return 1; } if (comp){ if (!(quatre > 0)) num(m1(r.df), xb + w1, w2); num(m1(r.dr), xb, w1); } }); if (comp) D.T(ctx, m0(r.s), xb + Math.min(xr, r.s) * ech + 8, y + hB / 2, {s:15.5, w:900, c:CR, a:"left"}); }
      var qu = on && t >= 22.4 ? (t - 22.5) / 0.5 : 0, yA = y0 + 38, yB = y0 + 72; if (on){ barre(yA, "50 km/h", Ra, t < 11 ? Math.max(0, x) : Ra.s, t >= 7.6, qu > 0 ? 1 : 0, {df:Ra.df}); barre(yB, "100 km/h", Rb, t < 11 ? 0 : t < TC ? Math.max(0, x) : D.lerp(60, Rb.s, D.ease(D.u(t, TC, TC + 0.7))), t >= TC + 0.8, D.clamp(qu, 0, 4), Ra); } else { barre(yA, nz(cmp, 1) + " km/h", Ra, Ra.s, true, 0); barre(yB, nz(gd, 0) + " km/h", Rb, Rb.s, true, 0); }
      var vs = nz(v, 1), et = y0 + 126, ef = y0 + 154, sE = mob ? 14 : 15.5; if (!on || t >= 7.6 && t < 11 || t >= TC){ D.seg(ctx, [["réaction", CA], [" = "], [vs, CV], [" × " + nz(tt, 1) + D.sg(R.dr, 1) ], [m1(R.dr), CA]], x0 + 14, et, sE, "left"); D.seg(ctx, [["freinage", CF], [" = "], [vs + "²", CV], [" ÷ (2 × " + a + ")" + D.sg(R.df, 1)], [m1(R.df), CF]], x0 + 14, ef, sE, "left"); } else { D.seg(ctx, [["réaction", CA], [" = "], ["v", CV], [" × temps de réaction"]], x0 + 14, et, sE, "left"); D.seg(ctx, [["freinage", CF], [" = "], ["v²", CV], [" ÷ (2 × a)"]], x0 + 14, ef, sE, "left"); } if (!mob) D.T(ctx, km + " km/h = " + vs + " m/s", x0 + wc - 14, et, {s:14, w:700, c:D.MUT, a:"right"}); if (!mob) D.T(ctx, "a = " + a + " m/s²", x0 + wc - 14, ef, {s:14, w:700, c:D.MUT, a:"right"});
      V.end(); var fi = !on || (t >= 7.6 && t < 11) || t >= TC;
      ro.set(0, !on || z >= tt - 1e-6 ? m1(R.dr) : "?"); ro.set(1, fi ? m1(R.df) : "?"); ro.set(2, fi ? m1(R.s) : "?"); ro.set(3, !fi ? "?" : R.choc ? "Choc à " + nz(R.vi * 3.6, 0) + " km/h" : "Arrêt à " + m1(O - R.s) + " de l'obstacle");
      nt(!fi ? "Le conducteur voit la barrière à la ligne blanche (0 m). Pendant son temps de réaction, la voiture roule encore à pleine vitesse." : R.choc ? O <= R.dr ? "La voiture atteint l'obstacle pendant le temps de réaction : choc à pleine vitesse." : "Collision : à l'obstacle, il reste " + nz(R.vi * 3.6, 0) + " km/h. La voiture est agrandie ; sa distance se mesure à l'avant." : "La voiture s'arrête " + m1(O - R.s) + " avant l'obstacle. Freinage supposé constant : a = " + a + " m/s² (ordre de grandeur).", fi && R.choc ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); hi = 92; } else { var v = kmh.value / 3.6, R = calc(v, +surf.value, +tr.value, +ob.value), f = D.clamp(R.tc / 5, 0.5, 20), w = Math.max(R.s, +ob.value) * 1.10; if (!drag){ if (run){ if (T < R.tc + 0.5 * f) T += dt * (T < 0 ? Math.min(1, f) : f); else if ((fin += dt) > 3){ T = -0.5; fin = 0; } } hi = Math.abs(hi - w) < 0.4 ? w : hi + (w - hi) * Math.min(1, dt * 7); } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c02-freinage> */

/* <v8 p4-c02-dragsters> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma 2D plat » : deux dragsters vus de dessus, la caméra suit la tête de course, et les deux courbes x(t) se croisent dessous */
var H = 620, CA = "#0f7a5c", CB = "#1a5fa8", CR = "#c8372d", nz = D.nz;
SFA.sim({
  id:"p4-c02-dragsters", ch:"c02", tag:"Comparaison",
  titre:"Course de dragsters : qui gagne dépend de la distance",
  resume:"Une voiture démarre fort, l'autre va plus vite à fond : l'ordre d'arrivée change avec la longueur de la course.",
  but:"Chaque voiture accélère uniformément jusqu'à sa vitesse maximale, puis garde cette vitesse. Glisse le drapeau d'arrivée (en haut) pour changer la longueur de la course, et regarde qui gagne.",
  aRetenir:"Une forte accélération gagne les courses courtes ; une grande vitesse maximale gagne les courses longues. Le graphique x(t) montre les courbes qui se croisent.",
  piege:"Avoir la plus grande accélération ne garantit pas de gagner, et la plus grande vitesse maximale non plus. Il faut comparer les durées pour une distance donnée.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29, T0 = 0, G = {}, drag = false, T = -0.9, run = true, fin = 0, hi = 112, tm = 8, memo = {};
    var aA = k.slider("Voiture A : accélération", 2, 10, 0.5, 8, "m/s²", function(){ stop(); }), vA = k.slider("Voiture A : vitesse max.", 20, 60, 5, 30, "m/s", function(){ stop(); }), aB = k.slider("Voiture B : accélération", 2, 10, 0.5, 4, "m/s²", function(){ stop(); }), vB = k.slider("Voiture B : vitesse max.", 20, 60, 5, 50, "m/s", function(){ stop(); }), Lg = k.slider("Longueur de la course", 50, 1000, 10, 100, "m", function(){ stop(); });
    k.button("▶ Départ", function(){ stop(); T = -0.9; run = true; fin = 0; }, true); k.button("↺ Remise à zéro", function(){ stop(); run = false; T = 0; });
    var demo = D.demo(k, function(){ aA.set(8); vA.set(30); aB.set(4); vB.set(50); drive(0); }), ro = k.readouts(["Temps de A", "Temps de B", "Vainqueur"]), nt = D.note(k);
    function stop(){ demo.stop(); run = true; }
    function pos(a, v, t){ var q = v / a; return t <= 0 ? 0 : t <= q ? 0.5 * a * t * t : v * v / (2 * a) + v * (t - q); } function vit(a, v, t){ return t <= 0 ? 0 : Math.min(v, a * t); } function dur(a, v, d){ var e = v * v / (2 * a); return d <= e ? Math.sqrt(2 * d / a) : v / a + (d - e) / v; }
    /* instant où les deux positions redeviennent égales après le départ (null si jamais) */
    function croise(){ var p = [+aA.value, +vA.value, +aB.value, +vB.value], key = p.join(); if (memo.k === key) return memo.v; function f(t){ return pos(p[0], p[1], t) - pos(p[2], p[3], t); } var s = f(0.5), r = null, t, a, b, m; if (Math.abs(s) > 1e-9) for (t = 0.5; t < 400; t += 0.05) if (f(t + 0.05) * s <= 0){ a = t; b = t + 0.05; for (m = 0; m < 40; m++) if (f((a + b) / 2) * s > 0) a = (a + b) / 2; else b = (a + b) / 2; r = a; break; } memo = {k:key, v:r}; return r; }
    /* ---- démo : 100 m, puis 400 m avec un arrêt sur image quand B rejoint A ---- */
    var TC = 12.8125;
    function drive(t){ Lg.set(t < 9.6 ? 100 : 400); T = t < 9.6 ? (t - 1.2) * 1.15 : t < 16.9 ? Math.min(TC, (t - 10.5) * 2) : t < 20 ? TC : TC + (t - 20) * 2.2; }
    var TI = [[0, "Quelle voiture va gagner ?"],
      [3, [["A", CA], [" démarre plus fort"]]],
      [5.8, [["100 m : "], ["A gagne", CR], [" en 5,21 s"]]],
      [9.6, "Et sur 400 m ?"],
      [16.9, [["À 328 m, "], ["B", CB], [" rattrape "], ["A", CA]], "B a continué d'accélérer"],
      [20.7, [["400 m : "], ["B gagne", CR], [" en 14,25 s"]]],
      [24.2, "Tout dépend de la distance", "courte : l'accélération ; longue : la vitesse"]];
    c.pointer(function(type, q){ var p = V.pt(q), n = G.f && Math.abs(p.x - G.f[0]) < 26 && Math.abs(p.y - G.f[1]) < 24; if (type === "move"){ c.cv.style.cursor = n ? "ew-resize" : "default"; return; } if (type === "down" && n){ stop(); drag = true; T = -0.9; fin = 0; } if (drag && type === "drag") Lg.set(D.clamp(Math.round((p.x - G.m0) / G.mk / 10) * 10, 50, 1000)); if (type === "up" && drag){ drag = false; T = -0.9; fin = 0; } });
    /* ---- dragster vu de dessus ; x = nez, y = axe, L = longueur, rl = distance roulée en px, feu = il accélère ---- */
    function forme(ctx, x, y, L, P){ var i; ctx.beginPath(); ctx.moveTo(x + P[0][0] * L, y - P[0][1] * L); for (i = 1; i < P.length; i++) ctx.lineTo(x + P[i][0] * L, y - P[i][1] * L); for (i = P.length - 1; i >= 0; i--) ctx.lineTo(x + P[i][0] * L, y + P[i][1] * L); ctx.closePath(); }
    function pneu(ctx, x, y, w, h, rl){ D.rr(ctx, x, y, w, h, Math.min(w, h) * 0.28); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, "#0d1520"], [0.5, "#3b4656"], [1, "#0b121c"]]); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,.13)"; for (var i = -1; i < 8; i++) ctx.fillRect(x + ((i * 6 + rl) % 42 + 42) % 42 - 4, y, 1.8, h); ctx.restore(); }
    function dragster(ctx, x, y, L, col, rl, feu){ var i, s, m = D.shade(col, -0.35), cl = D.shade(col, 0.35); ctx.save(); ctx.translate(4, 6); ctx.fillStyle = "rgba(0,6,18,.30)"; forme(ctx, x, y, L, [[0, 0.012], [-0.45, 0.032], [-0.60, 0.06], [-0.95, 0.06]]); ctx.fill(); [-1, 1].forEach(function(z){ D.rr(ctx, x - 0.91 * L, y + z * 0.108 * L - 0.036 * L, 0.17 * L, 0.072 * L, 4); ctx.fill(); }); ctx.restore();
      if (feu) [-1, 1].forEach(function(z){ for (i = 0; i < 4; i++){ var fx = x - (0.60 + i * 0.03) * L, l = L * (0.055 + 0.022 * Math.sin(T0 * 40 + i * 2 + z)); ctx.fillStyle = "rgba(255,160,40,.85)"; ctx.beginPath(); ctx.moveTo(fx, y + z * 0.062 * L); ctx.lineTo(fx - L * 0.035, y + z * (0.062 * L + l)); ctx.lineTo(fx - L * 0.020, y + z * 0.062 * L); ctx.closePath(); ctx.fill(); } });
      ctx.strokeStyle = "#5f6f83"; ctx.lineWidth = Math.max(2, L * 0.014); ctx.beginPath(); ctx.moveTo(x - 0.825 * L, y - 0.10 * L); ctx.lineTo(x - 0.825 * L, y + 0.10 * L); ctx.moveTo(x - 0.085 * L, y - 0.055 * L); ctx.lineTo(x - 0.085 * L, y + 0.055 * L); ctx.stroke(); [-1, 1].forEach(function(z){ pneu(ctx, x - 0.91 * L, y + z * 0.108 * L - 0.036 * L, 0.17 * L, 0.072 * L, rl); pneu(ctx, x - 0.115 * L, y + z * 0.056 * L - 0.011 * L, 0.062 * L, 0.022 * L, rl); });
      forme(ctx, x, y, L, [[0, 0.006], [-0.02, 0.014], [-0.44, 0.030], [-0.53, 0.050], [-0.74, 0.056], [-0.93, 0.040]]); ctx.fillStyle = D.lin(ctx, 0, y - L * 0.055, 0, y + L * 0.055, [[0, m], [0.28, col], [0.46, cl], [0.62, col], [1, m]]); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.88)"; forme(ctx, x, y, L, [[-0.04, 0.004], [-0.40, 0.009]]); ctx.fill();
      D.rr(ctx, x - 0.725 * L, y - 0.038 * L, 0.135 * L, 0.076 * L, 3); ctx.fillStyle = D.lin(ctx, 0, y - L * 0.04, 0, y + L * 0.04, [[0, "#6f7f93"], [0.5, "#eef2f6"], [1, "#66768a"]]); ctx.fill(); ctx.fillStyle = "#39465a"; for (i = 0; i < 4; i++) ctx.fillRect(x - (0.715 - i * 0.032) * L, y - 0.022 * L, L * 0.014, L * 0.044); [-1, 1].forEach(function(z){ ctx.strokeStyle = "#aab6c5"; ctx.lineWidth = Math.max(1.6, L * 0.011); for (i = 0; i < 4; i++){ ctx.beginPath(); ctx.moveTo(x - (0.60 + i * 0.03) * L, y + z * 0.036 * L); ctx.lineTo(x - (0.612 + i * 0.03) * L, y + z * 0.062 * L); ctx.stroke(); } });
      ctx.fillStyle = "#15202f"; ctx.beginPath(); ctx.ellipse(x - 0.515 * L, y, 0.050 * L, 0.030 * L, 0, 0, 6.2832); ctx.fill(); D.disc(ctx, x - 0.525 * L, y, 0.023 * L, "#ffd23f"); ctx.fillStyle = "#20314a"; ctx.beginPath(); ctx.ellipse(x - 0.512 * L, y, 0.009 * L, 0.017 * L, 0, 0, 6.2832); ctx.fill();
      D.rr(ctx, x - 1.0 * L, y - 0.105 * L, 0.075 * L, 0.21 * L, 3); ctx.fillStyle = D.lin(ctx, x - L, 0, x - 0.925 * L, 0, [[0, m], [0.6, col], [1, cl]]); ctx.fill(); ctx.fillStyle = "#223048"; [-1, 1].forEach(function(z){ D.rr(ctx, x - 1.01 * L, y + z * 0.108 * L - 0.008 * L, 0.10 * L, 0.016 * L, 1.5); ctx.fill(); }); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), L = +Lg.value, a1 = +aA.value, v1 = +vA.value, a2 = +aB.value, v2 = +vB.value, t1 = dur(a1, v1, L), t2 = dur(a2, v2, L), tx = croise(), xc = tx === null ? null : pos(a1, v1, tx), df = Math.abs(t1 - t2), eg = df < 0.005, i, s2 = function(z){ return nz(z, 2) + " s"; }, TT = Math.max(0, T), xa = pos(a1, v1, TT), xb = pos(a2, v2, TT);
      function fini(x, tt, v){ return TT < tt ? x : L + 11 * (1 - Math.exp(-(TT - tt) * v / 11)); } var da = fini(xa, t1, vit(a1, v1, t1)), db = fini(xb, t2, vit(a2, v2, t2));
      if (on && !h[2]){ D.card(ctx, 10, 10, W - 20, 72); var tp = typeof h[1] === "string" ? [[h[1]]] : h[1], ts = mob ? 23 : 27; while (ts > 15 && D.segW(ctx, tp, ts) > W - 48) ts -= 0.5; ctx.save(); ctx.globalAlpha = D.u(t, h[0], h[0] + 0.3); D.seg(ctx, tp, 24, 47, ts, "left"); ctx.restore(); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else if (eg) D.head(ctx, W, "Égalité parfaite", s2(t1) + " pour les deux, sur " + nz(L, 0) + " m"); else D.head(ctx, W, [[nz(L, 0) + " m : "], [(t1 < t2 ? "A" : "B") + " gagne", CR], [" en " + s2(Math.min(t1, t2))]], [s2(df) + " d'avance à l'arrivée", s2(df) + " d'avance"]);
      /* ---- la piste ---- */
      var x0 = 10, x1 = W - 10, y0 = 92, y1 = 340, LC = D.clamp(W * 0.37, 128, 196), ld = Math.max(da, db), ec = Math.abs(da - db), xs = D.lerp(Math.min(W * 0.56, LC + 42), W * 0.775, D.ease(D.u(ld, 0, 45))), s = Math.min(W / 112, (xs - x0 - LC * 0.45) / Math.max(1, ec)), X = function(z){ return xs + (z - ld) * s; }, r0 = 150, rm = 232, r1 = 314, yA = 203, yB = 284, q = dk ? {v:"#1c4038", v2:"#22493f", r:"#232f44", l:"#9db3d2", b:"#3a4b66", t:"#dbe6f5", m:"#1b2b45"} : {v:"#8cc48a", v2:"#9dd09a", r:"#525e72", l:"#f2f5f9", b:"#e9edf2", t:"#33445a", m:"#f8fafc"};
      D.card(ctx, x0, y0, x1 - x0, y1 - y0, 14); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 14); ctx.clip(); ctx.fillStyle = q.m; ctx.fillRect(x0, y0, x1 - x0, 46); ctx.fillStyle = q.v; ctx.fillRect(x0, 138, x1 - x0, 12); for (i = Math.floor((ld - W / s) / 8); i < (ld + W / s) / 8; i += 1) if (i % 2 === 0){ ctx.fillStyle = q.v2; ctx.fillRect(X(i * 8), 138, 8 * s, 12); }
        ctx.fillStyle = D.lin(ctx, 0, r0, 0, r1, [[0, D.shade(q.r, 0.06)], [0.5, q.r], [1, D.shade(q.r, 0.04)]]); ctx.fillRect(x0, r0, x1 - x0, r1 - r0);
        /* traces de gomme au départ, vibreurs, ligne centrale, lignes tous les 50 m */
        ctx.fillStyle = "rgba(8,14,24,.28)"; [yA, yB].forEach(function(y){ [-1, 1].forEach(function(z){ ctx.fillRect(X(-22), y + z * 0.108 * LC - 0.032 * LC, 62 * s, 0.064 * LC); }); });
        for (i = Math.floor((ld - W / s) / 3); i < (ld + W / s) / 3; i++){ ctx.fillStyle = i % 2 ? "#d8382b" : "#f4f7fa"; ctx.fillRect(X(i * 3), r0 - 1, 3 * s + 0.5, 5); ctx.fillRect(X(i * 3), r1 - 4, 3 * s + 0.5, 5); }
        ctx.fillStyle = q.l; ctx.fillRect(x0, rm - 1.5, x1 - x0, 3); for (i = Math.floor((ld - W / s) / 50); i < (ld + W / s) / 50; i++) if (i > 0 && i * 50 !== L){ ctx.globalAlpha = 0.28; ctx.fillRect(X(i * 50) - 1, r0 + 4, 2, r1 - r0 - 8); ctx.globalAlpha = 1; }
        ctx.fillRect(X(0) - 2, r0 + 4, 4, r1 - r0 - 8); var xf = X(L); if (xf < x1 + 40) for (i = 0; i < 20; i++) for (var j = 0; j < 3; j++){ ctx.fillStyle = (i + j) % 2 ? "#10192a" : "#ffffff"; ctx.fillRect(xf + j * 8, r0 + 4 + i * 7.8, 8, 7.8); }
        /* règle */
        ctx.fillStyle = q.b; ctx.fillRect(x0, r1, x1 - x0, y1 - r1); var ps = D.nice(62 / s); for (i = Math.floor((ld - W / s) / ps * 5); i <= (ld + W / s) / ps * 5; i++){ var zz = i * ps / 5, xx = X(zz), gr = i % 5 === 0; if (xx < x0 || xx > x1 || zz < -1e-6) continue; ctx.fillStyle = q.t; ctx.fillRect(xx - 0.8, r1, gr ? 2 : 1.2, gr ? 7 : 4); if (gr && xx > x0 + 26 && xx < x1 - 28) D.T(ctx, nz(zz, 0) + (i === 0 ? " m" : ""), xx, r1 + 16, {s:14, w:800, c:q.t}); }
        /* étiquettes des couloirs */
        var ls = mob ? 14 : 15; [[CA, "#2fb68c", "A", a1, v1, t1, r0 + 17], [CB, "#4b94e6", "B", a2, v2, t2, rm + 15]].forEach(function(o){ var z = TT >= o[5] ? (eg || o[5] === Math.min(t1, t2) ? "1re" : "2e") + " en " + s2(o[5]) : nz(o[3], 1) + " m/s², max " + o[4] + " m/s", wz = D.tw(ctx, z, ls, TT >= o[5] ? 900 : 700); D.rr(ctx, x0 + 8, o[6] - 10, 36 + wz, 21, 5); ctx.fillStyle = dk ? "rgba(12,20,34,.82)" : "rgba(40,50,68,.86)"; ctx.fill(); D.rr(ctx, x0 + 8, o[6] - 10, 22, 21, 5); ctx.fillStyle = o[1]; ctx.fill(); D.T(ctx, o[2], x0 + 19, o[6] + 0.5, {s:15, w:900, c:"#ffffff"}); D.T(ctx, z, x0 + 38, o[6] + 0.5, {s:ls, w:TT >= o[5] ? 900 : 700, c:TT >= o[5] && o[5] === Math.min(t1, t2) ? "#ffe08a" : "#ffffff", a:"left"}); });
        /* fumée du départ puis voitures */
        if (T > -0.35 && TT < 1.6) [[da, yA], [db, yB]].forEach(function(o){ for (i = 0; i < 12; i++){ var u = ((T0 * 1.3 + i * 0.083) % 1), al = 0.34 * (1 - u) * (1 - TT / 1.6), z = i % 2 ? 1 : -1; D.disc(ctx, X(o[0]) - LC * 0.86 - u * 46, o[1] + z * (0.108 * LC + u * 7), 5 + u * 12, "rgba(235,240,246," + al.toFixed(3) + ")"); } });
        dragster(ctx, X(da), yA, LC, dk ? "#2b9c7b" : "#128a68", da * s, T > -0.4 && TT < v1 / a1 && TT < t1); dragster(ctx, X(db), yB, LC, dk ? "#3f86dd" : "#2468b8", db * s, T > -0.4 && TT < v2 / a2 && TT < t2);
        /* vitesse, devant le nez */
        [[da, yA, vit(a1, v1, TT), t1], [db, yB, vit(a2, v2, TT), t2]].forEach(function(o){ if (TT < o[3] && T > 0){ var vs = nz(o[2], 0) + " m/s", zs = mob ? 15.5 : 17.5; D.rr(ctx, X(o[0]) + 5, o[1] - 13, D.tw(ctx, vs, zs, 900) + 11, 26, 6); ctx.fillStyle = dk ? "rgba(12,20,34,.82)" : "rgba(40,50,68,.9)"; ctx.fill(); D.T(ctx, vs, X(o[0]) + 10, o[1] + 0.5, {s:zs, w:900, c:"#ffffff", a:"left"}); } });
        /* feux de départ */
        if (T < 0.9 && !(!on && !run && T === 0)){ var fx = X(0) + (mob ? 62 : 88), fy = rm; ctx.globalAlpha = 1 - D.u(T, 0.5, 0.9); D.rr(ctx, fx - 40, fy - 15, 80, 30, 15); ctx.fillStyle = "#10192a"; ctx.fill(); ctx.strokeStyle = "#8fa5c4"; ctx.lineWidth = 1.5; ctx.stroke(); [[-24, "#ffb02e", T > -0.9 && T < 0], [0, "#ffb02e", T > -0.45 && T < 0], [24, "#37d67a", T >= 0]].forEach(function(o){ if (o[2]) D.disc(ctx, fx + o[0], fy, 13, D.rgba(o[1], 0.32)); D.disc(ctx, fx + o[0], fy, 8.5, o[2] ? o[1] : "#3a475c"); }); ctx.globalAlpha = 1; }
        ctx.restore(); });
      /* ---- plan de la course : 0 à 1000 m, drapeau d'arrivée à glisser ---- */
      var m0 = G.m0 = x0 + 18, mk = G.mk = (x1 - 24 - m0) / 1000, fx = m0 + L * mk, my = 124; D.raw(ctx, function(){ D.rr(ctx, m0, my - 3, 1000 * mk, 6, 3); ctx.fillStyle = dk ? "#33445f" : "#d5dde7"; ctx.fill(); D.rr(ctx, m0, my - 3, L * mk, 6, 3); ctx.fillStyle = dk ? "#7f93b3" : "#7d8ca1"; ctx.fill(); [[Math.min(L, db), dk ? "#4b94e6" : CB], [Math.min(L, da), dk ? "#2fb68c" : CA]].forEach(function(o){ D.disc(ctx, m0 + o[0] * mk, my, 6.5, dk ? "#1b2b45" : "#ffffff"); D.disc(ctx, m0 + o[0] * mk, my, 5, o[1]); });
        ctx.fillStyle = dk ? "#dbe6f5" : "#13233a"; ctx.fillRect(fx - 1, my - 23, 2.4, 27); for (i = 0; i < 4; i++) for (var j = 0; j < 3; j++){ ctx.fillStyle = (i + j) % 2 ? "#13233a" : "#ffffff"; ctx.fillRect(fx + 1.4 + i * 4.5, my - 23 + j * 4.5, 4.5, 4.5); } ctx.strokeStyle = dk ? "#dbe6f5" : "#13233a"; ctx.lineWidth = 0.8; ctx.strokeRect(fx + 1.4, my - 23, 18, 13.5); });
      var gd = L < 560; D.T(ctx, (mob ? "" : "arrivée à ") + nz(L, 0) + " m", gd ? fx + 27 : fx - 9, my - 16, {s:14.5, w:800, c:D.INK, a:gd ? "left" : "right"}); G.f = [fx, my - 6]; if (!on){ D.dot(ctx, fx, my, D.INK, 6.5); if (!drag) D.appel(ctx, fx, my, 8, D.INK, T0); }
      /* ---- graphique x(t) ---- */
      D.card(ctx, 10, 350, W - 20, H - 360, 14); var sy = D.nice(hi / 3.6), st = D.nice(tm / 4.5), xt = [], yt = [], z; for (z = 0; z <= tm + 1e-6; z += st) xt.push([z]); for (z = 0; z <= hi + 1e-6; z += sy) yt.push([z]); var A = D.plot(ctx, {L:62, R:W - 34, T:394, B:H - 52, x0:0, x1:tm, y0:0, y1:hi, xt:xt, yt:yt}), yL = A.Y(L); xt.forEach(function(o){ D.T(ctx, nz(o[0], 1), A.X(o[0]), A.B + 14, {s:14, w:600, c:D.MUT}); }); yt.forEach(function(o){ D.T(ctx, nz(o[0], 0), A.L - 8, A.Y(o[0]), {s:14, w:600, c:D.MUT, a:"right"}); }); D.T(ctx, "position x (m)", 22, 368, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "temps t (s)", A.R + 12, A.B + 31, {s:14, w:700, c:D.MUT, a:"right"});
      if (yL > A.T - 4){ D.line(ctx, [[A.L, yL], [A.R, yL]], D.INK, 1.8, [7, 5]); D.T(ctx, "arrivée", A.L + 8, yL - 11, {s:14, w:800, c:D.INK, a:"left", halo:true}); }
      function trait(a, v, tt, col, w, al){ var P = [], n = 60; for (i = 0; i <= n; i++) P.push([A.X(tt * i / n), A.Y(pos(a, v, tt * i / n))]); ctx.save(); ctx.globalAlpha = al; D.line(ctx, P, col, w); ctx.restore(); } if (!on){ trait(a1, v1, t1, CA, 3, 0.3); trait(a2, v2, t2, CB, 3, 0.3); }
      var ta = Math.min(TT, t1), tb = Math.min(TT, t2); if (ta > 0){ trait(a1, v1, ta, CA, 4, 1); trait(a2, v2, tb, CB, 4, 1); }
      /* croisement des courbes */
      if (tx !== null && xc < L * 0.995 && (on ? t >= 16.9 : TT >= tx)){ var px = A.X(tx), py = A.Y(xc); D.line(ctx, [[px, A.B], [px, py], [A.L, py]], CR, 1.6, [5, 4]); D.raw(ctx, function(){ D.disc(ctx, px, py, 8, D.nt(ctx, CR)); D.disc(ctx, px, py, 3.2, "#ffffff"); }); D.T(ctx, nz(xc, 0) + " m", A.L + 8, py + 12, {s:15, w:800, c:CR, a:"left", halo:true}); if (on && t < 20) D.appel(ctx, px, py, 9, CR, T0); }
      /* arrivées : point et temps */
      var ar = []; if (!on || TT >= t1) ar.push([t1, CA]); if (!on || TT >= t2) ar.push([t2, CB]); ar.sort(function(p, r){ return p[0] - r[0]; }); ar.forEach(function(o, n){ var X1 = A.X(o[0]), w = D.tw(ctx, s2(o[0]), 15, 800); D.dot(ctx, X1, yL, o[1], 6); var xl = ar.length > 1 ? n ? Math.max(X1, A.X(ar[0][0]) + w / 2 + 8) : Math.min(X1, A.X(ar[1][0]) - w / 2 - 8) : X1; if (ar.length > 1 && A.X(ar[1][0]) - A.X(ar[0][0]) < w + 10) xl = (A.X(ar[0][0]) + A.X(ar[1][0])) / 2 + (n ? 1 : -1) * (w / 2 + 5); D.T(ctx, s2(o[0]), Math.min(xl, W - 18 - w / 2 - (n || ar.length < 2 ? 0 : w + 10)), yL - 16, {s:15, w:800, c:o[1], halo:true}); });
      if (TT > 0 && TT < t1) D.disc(ctx, A.X(TT), A.Y(xa), 6, CA); if (TT > 0 && TT < t2) D.disc(ctx, A.X(TT), A.Y(xb), 6, CB);
      /* noms des courbes, au milieu, du côté libre */
      function nom(n, a, v, tt, col, hau){ var u = tt * 0.56, xx = A.X(u), yy = A.Y(pos(a, v, u)), dy = hau ? -9 : 9; if ((on ? TT : tt) >= tt * 0.62) D.T(ctx, n, xx + (hau ? -16 : 18), yy + dy, {s:17, w:900, c:col, halo:true}); } var hA = pos(a1, v1, t1 * 0.5) >= pos(a2, v2, t1 * 0.5); nom("A", a1, v1, t1, CA, hA); nom("B", a2, v2, t2, CB, !hA);
      V.end(); var r1a = on ? TT >= t1 : true, r2a = on ? TT >= t2 : true;
      ro.set(0, r1a ? s2(t1) : "?"); ro.set(1, r2a ? s2(t2) : "?"); ro.set(2, !(r1a || r2a) ? "?" : eg ? "égalité" : (t1 < t2 ? "A" : "B") + (r1a && r2a ? " de " + s2(df) : ""));
      nt(on && !(r1a || r2a) ? "Feu vert : les deux voitures accélèrent. A atteint 30 m/s en 3,75 s, B atteint 50 m/s en 12,5 s." : eg ? "Égalité parfaite sur cette distance." : tx === null ? (t1 < t2 ? "A" : "B") + " mène du départ à l'arrivée : avec ces réglages, les courbes ne se croisent jamais. (Modèle simplifié, valeurs d'exemple.)" : "Les courbes se croisent à " + nz(xc, 0) + " m : plus court que cela, c'est " + (pos(a1, v1, tx * 0.5) > pos(a2, v2, tx * 0.5) ? "A" : "B") + " qui gagne ; plus long, c'est l'autre. (Modèle simplifié, valeurs d'exemple ; voitures agrandies, position mesurée au nez.)", ""); }
    k.draw(render); k.loop(function(){ var dt = tick(), t1, t2, m, w0, w1; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); var u = demo.t >= 9.6 ? D.ease(D.u(demo.t, 9.6, 10.4)) : 0; hi = D.lerp(118, 472, u); tm = D.lerp(8, 17, u); } else { t1 = dur(+aA.value, +vA.value, +Lg.value); t2 = dur(+aB.value, +vB.value, +Lg.value); m = Math.max(t1, t2); var f = D.clamp(m / 8, 0.7, 8); if (!drag && run){ if (T < m + 0.8 * f) T += dt * (T < 0 ? 1 : f); else if ((fin += dt) > 2.5){ T = -0.9; fin = 0; } } w0 = +Lg.value * 1.18; w1 = m * 1.13; dt = Math.min(1, dt * 7); hi = Math.abs(hi - w0) < 0.3 ? w0 : hi + (w0 - hi) * dt; tm = Math.abs(tm - w1) < 0.02 ? w1 : tm + (w1 - tm) * dt; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c02-dragsters> */
