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
/* flèche (vecteur, sens) ; M.vec ajoute le nom sous une flèche : nom "F", o.i indice, o.dx, o.dy décalage du nom */
M.fl = function(ctx, x0, y0, x1, y1, c, w, h){ var L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); if (L < 1) return; w = w || 2; h = Math.min(h || 6 + w * 2.6, L); X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = ctx.fillStyle = M.col(ctx, c); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * h * 0.75, y1 - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, x1, y1, a, h, h * 0.40); ctx.restore(); }); };
M.nomvec = function(ctx, n, i, x, y, s, c, a){ var w = M.w(ctx, "*" + n + "*", s), wi = i ? M.w(ctx, "_{" + i + "}", s) : 0, x0 = a === "center" ? x - (w + wi) / 2 : a === "right" ? x - w - wi : x; M.T(ctx, "*" + n + "*" + (i ? "_{" + i + "}" : ""), x0, y, {s:s, c:c}); M.fl(ctx, x0 + 1, y - s * 0.56, x0 + w + 1, y - s * 0.56, c, Math.max(1, s * 0.07), s * 0.32); return w + wi; };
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
/* Physique 4e · chapitre 3 · Chute libre et graphes du mouvement */
(function(){
var G = 9.8;
function lnch(u){ u = Math.abs(u); return u + Math.log1p(Math.exp(-2 * u)) - Math.LN2; }
/* chute avec résistance de l'air : v = vt·tanh(g·t/vt) ; x = (vt²/g)·ln cosh(g·t/vt). vt = Infinity : chute libre. */
function posFall(vt, t){ return isFinite(vt) ? vt * vt / G * lnch(G * t / vt) : 0.5 * G * t * t; }
function velFall(vt, t){ return isFinite(vt) ? vt * Math.tanh(G * t / vt) : G * t; }
function timeFall(vt, h){
  if (!isFinite(vt)) return Math.sqrt(2 * h / G);
  var lo = 0, hi = Math.sqrt(2 * h / G) + h / Math.max(0.01, vt) * 2 + 1, i;
  for (i = 0; i < 80; i++){ var m = (lo + hi) / 2; if (posFall(vt, m) < h) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
window.P4chute = {posFall:posFall, velFall:velFall, timeFall:timeFall};

var OBJ = {
  /* boule de bowling : m ≈ 7 kg, Ø ≈ 22 cm, Cx ≈ 0,47, ρair = 1,2 kg/m³ → vlim = √(2mg/(ρ·Cx·S)) ≈ 80 m/s */
  bowling:{n:"Boule de bowling", vt:80, r:12, col:"#27305e"},
  acier:{n:"Bille d'acier", vt:120, r:8, col:"#5f6b7a"},
  tennis:{n:"Balle de tennis", vt:25, r:11, col:"#a3b81a"},
  papier:{n:"Feuille de papier à plat", vt:3, r:0, col:"#8a95a3", shape:"sheet"},
  boule:{n:"Feuille froissée", vt:12, r:7, col:"#b8c0cc"},
  plume:{n:"Plume", vt:1.5, r:0, col:"#b45309", shape:"feather"}
};
function drawObj(c, o, x, y){
  var ctx = c.ctx; ctx.save(); ctx.fillStyle = o.col; ctx.strokeStyle = "#13233a"; ctx.lineWidth = 1.5;
  if (o.shape === "sheet"){ ctx.fillRect(x - 16, y - 12, 32, 4); ctx.strokeRect(x - 16, y - 12, 32, 4); }
  else if (o.shape === "feather"){ ctx.beginPath(); ctx.ellipse(x, y - 11, 4, 13, 0.5, 0, 6.2832); ctx.fill(); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(x, y - o.r, o.r, 0, 6.2832); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}

SFA.sim({
  id:"p4-c03-tube-vide", ch:"c03", tag:"Classique",
  titre:"Tube à vide : qui tombe le premier ?",
  resume:"Une plume et un autre objet lâchés ensemble : dans l'air, dans le vide, puis sur la Lune. Forces, vitesses et graphe v(t).",
  but:"Choisis un scénario : ① dans l'air, ② dans le vide (la pompe a retiré l'air du tube), ③ sur la Lune. Choisis l'autre objet (ou touche-le dans le tube) et la hauteur. Sur chaque objet, lis le poids P, la force de l'air f, la somme des forces ΣF et la vitesse v ; dessous, compare les courbes v(t). Les images pâles sont prises à intervalles de temps égaux.",
  aRetenir:"Dans le vide, la seule force est le poids P = m·g, donc a = P/m = g pour tous les objets : la plume et la boule tombent ensemble, et leurs courbes v(t) se superposent (droite de pente g = 9,8 m/s² sur Terre, 1,62 m/s² sur la Lune). Dans l'air, la force de frottement f grandit avec la vitesse. Pour la plume, f rattrape le poids en un dixième de seconde environ : ΣF = 0 et la vitesse reste constante, c'est la vitesse limite (≈ 0,6 m/s).",
  piege:"« Les objets lourds tombent plus vite » : faux dans le vide. La boule a un poids bien plus grand, mais aussi une masse bien plus grande à mettre en mouvement : a = P/m = g pour les deux. Dans l'air, ce qui compte, c'est la force de l'air comparée au poids. (Modèle simplifié : f proportionnelle à v² ; masses et vitesses limites en ordres de grandeur.)",
  build:function(k,S){
    var D = S.draw, G0 = 9.8, GL = 1.62, RHO = 1.2, HOLD = 0.7, AFTER = 1.8;
    var CP = "#3d4a5c", CF = "#E24B4A", CS = "#7F77DD", CV = "#1D9E75", CA = "#2f6fd1", CB = "#c8691c", INK = "#0f1b2d", MUTE = "#5f6b7a";
    /* vitesse limite dans l'air (100 %) : vlim = √(2·m·g / (ρ·Cx·S)), S = π·d²/4 */
    function vl(m, d, cx){ return Math.sqrt(2 * m * G0 / (RHO * cx * Math.PI * d * d / 4)); }
    var OB = {
      acier:{n:"Bille d'acier", c:"bille", ar:"la bille", m:0.111, vt:vl(0.111, 0.03, 0.47), kind:"acier"},
      bowling:{n:"Boule de bowling", c:"boule", ar:"la boule", m:7, vt:vl(7, 0.218, 0.47), kind:"bowling"},
      marteau:{n:"Marteau", c:"marteau", ar:"le marteau", m:1.3, vt:60, kind:"marteau"},
      piece:{n:"Pièce de 2 €", c:"pièce", ar:"la pièce", m:0.0085, vt:vl(0.0085, 0.02575, 1.1), kind:"piece"},
      pingpong:{n:"Balle de ping-pong", c:"balle", ar:"la balle", m:0.0027, vt:vl(0.0027, 0.04, 0.47), kind:"pingpong"}
    };
    var PL = {n:"Plume", c:"plume", m:0.0001, vt:0.6, kind:"plume"};
    var keys = Object.keys(OB);
    /* chute avec frottement en v² : v = vt·tanh(g·t/vt) ; d = (vt²/g)·ln ch(g·t/vt) ; vt = ∞ : chute libre */
    function lnch(u){ u = Math.abs(u); return u + Math.log1p(Math.exp(-2 * u)) - Math.LN2; }
    function pos(vt, g, t){ return isFinite(vt) ? vt * vt / g * lnch(g * t / vt) : 0.5 * g * t * t; }
    function vel(vt, g, t){ return isFinite(vt) ? vt * Math.tanh(g * t / vt) : g * t; }
    function tfall(vt, g, h){ if (!isFinite(vt)) return Math.sqrt(2 * h / g); var u = g * h / (vt * vt); return vt / g * (u + Math.log(1 + Math.sqrt(-Math.expm1(-2 * u)))); }
    /* nombre à décimales fixes, virgule décimale (S.fmt retire les zéros de fin) */
    function fx(x, d){ var s = Number(x).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace("-", "−").replace(".", ","); }
    function fF(x){ x = Math.abs(x); if (x === 0) return "0 N"; return x < 0.1 ? fx(x * 1000, x * 1000 < 10 ? 2 : 1) + " mN" : fx(x, x < 10 ? 2 : 1) + " N"; }
    function lin(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; }

    var st = {t:-HOLD, paused:false, sc:"air"};
    var seed = 7; function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var mol = [], stars = [], i;
    for (i = 0; i < 130; i++) mol.push({x:rnd(), y:rnd(), vx:(rnd() - 0.5) * 0.3, vy:(rnd() - 0.5) * 0.3});
    for (i = 0; i < 70; i++) stars.push([rnd(), rnd(), 0.5 + rnd() * 1.1]);

    /* scénarios ① ② ③ et Pause, au-dessus de la scène (comme la page « inertie ») */
    var scn = k.seg("", [["air", "① Dans l'air"], ["vide", "② Dans le vide"], ["lune", "③ Sur la Lune"]], "air", function(v){
      st.sc = v; if (v === "air") air.set(100); if (v === "vide") air.set(0); restart();
    });
    var segBox = k.ctrl.lastElementChild, bar = document.createElement("div"), pb = document.createElement("button");
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between";
    pb.type = "button"; pb.className = "btn"; pb.textContent = "❚❚ Pause";
    pb.addEventListener("click", function(){ st.paused = !st.paused; pb.textContent = st.paused ? "▶ Reprendre" : "❚❚ Pause"; k.redraw(); });
    bar.appendChild(segBox); bar.appendChild(pb); k.stage.insertBefore(bar, k.stage.firstChild);

    var c = PX.canvas(k, 0.98, 1.2), gc = PX.canvas(k, 0.52, 0.7);
    c.cv.style.touchAction = "pan-y"; gc.cv.style.touchAction = "pan-y";
    var other = k.select("L'autre objet (ou touche-le dans le tube)", keys.map(function(q){ return [q, OB[q].n]; }), "bowling", function(){ restart(); });
    var h = k.slider("Hauteur de chute", 1, 10, 0.5, 4, "m", function(){ restart(); });
    var air = k.slider("Air dans le tube", 0, 100, 5, 100, "%", function(v){ st.sc = v >= 100 ? "air" : v <= 0 ? "vide" : null; scn.set(st.sc || ""); restart(); });
    var spd = k.seg("Vitesse de l'animation", [[1, "Temps réel"], [0.25, "Ralenti ×¼"]], 1);
    var ro = k.readouts(["Temps de chute · objet", "Temps de chute · plume", "Vitesse d'arrivée · objet", "Vitesse d'arrivée · plume"]);
    var roL = ro.el.querySelectorAll("small");
    var nt = k.note("", "");
    k.button("▶ Lâcher", function(){ st.paused = false; pb.textContent = "❚❚ Pause"; restart(); }, true);
    function restart(){ st.t = -HOLD; }

    function model(){
      var lune = st.sc === "lune", g = lune ? GL : G0, a = lune ? 0 : air.value / 100, H = h.value;
      function mk(o){ var vt = a > 0 ? o.vt / Math.sqrt(a) : Infinity; return {o:o, vt:vt, tf:tfall(vt, g, H)}; }
      var A = mk(OB[other.value] || OB.bowling), B = mk(PL);
      return {g:g, a:a, H:H, lune:lune, A:A, B:B, tEnd:Math.max(A.tf, B.tf)};
    }
    /* état d'un objet à l'instant t : distance parcourue, vitesse, forces, accélération */
    function state(q, g, t){
      var tt = Math.max(0, Math.min(t, q.tf)), v = t < 0 ? 0 : vel(q.vt, g, tt), r2 = isFinite(q.vt) ? (v / q.vt) * (v / q.vt) : 0;
      var Pw = q.o.m * g, f = t < 0 ? 0 : Pw * r2;
      return {d:t < 0 ? 0 : pos(q.vt, g, tt), v:v, P:Pw, f:f, S:t < 0 ? 0 : Pw - f, a:t < 0 || t >= q.tf ? 0 : g * (1 - r2), held:t < 0, down:t >= q.tf};
    }

    var lp = k.loop(function(dt){
      if (!st.paused){
        var M = model();
        st.t += dt * spd.value;
        if (st.t > M.tEnd + AFTER) st.t = -HOLD;
        mol.forEach(function(m){ m.x += m.vx * dt; m.y += m.vy * dt; if (m.x < 0 || m.x > 1) m.vx = -m.vx; if (m.y < 0 || m.y > 1) m.vy = -m.vy; m.x = Math.max(0, Math.min(1, m.x)); m.y = Math.max(0, Math.min(1, m.y)); });
      }
      k.redraw();
    });
    lp.play();

    var L = {};   /* géométrie, pour la saisie au doigt */
    c.pointer(function(type, p){
      if (type !== "down" || !L.xA) return;
      if (Math.abs(p.x - L.xA) < 34 && Math.abs(p.y - L.yA) < 40){ other.set(keys[(keys.indexOf(other.value) + 1) % keys.length]); restart(); k.redraw(); }
    });

    /* ---------- objets dessinés en volume ; (x, yb) = point le plus bas ; renvoie le centre et la demi-largeur ---------- */
    function drawObj(ctx, kind, x, yb, R, sway, alpha){
      ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
      var cy, hw, g;
      if (kind === "plume"){
        var hh = R * 4.1, wR = R * 0.9, wL = R * 0.6; cy = yb - hh / 2; hw = wR;
        ctx.translate(x + (sway ? sway.dx : 0), cy); ctx.rotate(sway ? sway.ang : 0.1);
        var y0 = -hh / 2, yq = hh * 0.26;   /* pointe en haut, tuyau (sans barbes) en bas */
        g = lin(ctx, 0, y0, 0, yq, [[0, "#f7eddc"], [0.45, "#dcae76"], [0.8, "#b9783a"], [1, "#9c5f28"]]);
        ctx.fillStyle = g; ctx.strokeStyle = "rgba(96,58,20,.55)"; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.moveTo(0, y0);
        ctx.bezierCurveTo(wR * 0.9, y0 + hh * 0.12, wR * 1.1, y0 + hh * 0.5, wR * 0.35, yq);
        ctx.lineTo(0, yq - 2);
        ctx.lineTo(-wL * 0.3, yq);
        ctx.bezierCurveTo(-wL * 1.15, y0 + hh * 0.52, -wL * 0.8, y0 + hh * 0.14, 0, y0);
        ctx.fill(); ctx.stroke();
        /* barbes et deux fentes dans la vexille */
        ctx.strokeStyle = "rgba(96,58,20,.25)"; ctx.lineWidth = 0.7;
        for (var b = y0 + 4; b < yq - 2; b += 3.2){ ctx.beginPath(); ctx.moveTo(0, b); ctx.lineTo(wR * 0.9, b - 6); ctx.moveTo(0, b); ctx.lineTo(-wL * 0.85, b - 5); ctx.stroke(); }
        ctx.strokeStyle = "rgba(255,250,240,.9)"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(1, y0 + hh * 0.42); ctx.lineTo(wR * 0.85, y0 + hh * 0.33); ctx.moveTo(-1, y0 + hh * 0.3); ctx.lineTo(-wL * 0.8, y0 + hh * 0.24); ctx.stroke();
        /* duvet près du tuyau */
        ctx.strokeStyle = "rgba(240,228,210,.85)"; ctx.lineWidth = 1;
        for (var dd = 0; dd < 6; dd++){ ctx.beginPath(); ctx.moveTo(0, yq - 4 + dd); ctx.quadraticCurveTo((dd % 2 ? 1 : -1) * wR * 0.7, yq - 8 + dd * 2, (dd % 2 ? 1 : -1) * wR * 0.55, yq + 2 + dd * 1.5); ctx.stroke(); }
        /* rachis clair */
        ctx.strokeStyle = "#6b4219"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(0, hh / 2); ctx.quadraticCurveTo(1.5, 0, 0, y0 + 2); ctx.stroke();
        ctx.strokeStyle = "#f3e9d8"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, hh / 2 - 1); ctx.quadraticCurveTo(1.5, 0, 0, y0 + 3); ctx.stroke();
        ctx.restore(); return {cx:x + (sway ? sway.dx : 0), cy:cy, hw:hw + 3, top:yb - hh};
      }
      if (kind === "marteau"){
        var Lm = R * 2.6, hwH = R * 0.95; cy = yb - Lm / 2; hw = hwH;
        if (sway) { ctx.translate(x, cy); ctx.rotate(sway.ang * 0.15); ctx.translate(-x, -cy); }
        ctx.fillStyle = "rgba(15,27,45,.25)";
        g = lin(ctx, x - R * 0.18, 0, x + R * 0.18, 0, [[0, "#8a5a2b"], [0.45, "#d6a46a"], [1, "#7a4c22"]]);
        ctx.fillStyle = g; PX.rr(ctx, x - R * 0.17, yb - Lm, R * 0.34, Lm - R * 0.5, R * 0.14); ctx.fill();
        ctx.strokeStyle = "rgba(60,35,10,.5)"; ctx.lineWidth = 1; ctx.stroke();
        g = lin(ctx, 0, yb - R * 0.72, 0, yb, [[0, "#e9eef3"], [0.35, "#9aa5b1"], [1, "#4a5562"]]);
        ctx.fillStyle = g; PX.rr(ctx, x - hwH, yb - R * 0.72, hwH * 2, R * 0.72, R * 0.16); ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(x - hwH + 3, yb - R * 0.64, hwH * 2 - 6, 2);
        ctx.restore(); return {cx:x, cy:cy, hw:hw, top:yb - Lm};
      }
      if (kind === "piece"){
        var rw = R * 0.95, rh = R * 0.42; cy = yb - rh; hw = rw;
        ctx.translate(x, cy); if (sway) ctx.rotate(sway.ang * 0.7);
        ctx.fillStyle = "#8a6a12"; ctx.beginPath(); ctx.ellipse(0, 2.5, rw, rh, 0, 0, 6.2832); ctx.fill();
        g = ctx.createRadialGradient(-rw * 0.35, -rh * 0.5, 1, 0, 0, rw); g.addColorStop(0, "#fff6c8"); g.addColorStop(0.4, "#e2bd3c"); g.addColorStop(1, "#9c7a14");
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, rw, rh, 0, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = "rgba(120,120,128,.9)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 0, rw * 0.62, rh * 0.62, 0, 0, 6.2832); ctx.stroke();
        ctx.fillStyle = "rgba(190,195,205,.9)"; ctx.beginPath(); ctx.ellipse(0, 0, rw * 0.58, rh * 0.58, 0, 0, 6.2832); ctx.fill();
        ctx.restore(); return {cx:x, cy:cy, hw:hw, top:yb - rh * 2};
      }
      var rad = kind === "acier" ? R * 0.72 : kind === "pingpong" ? R * 0.78 : R * 1.08;
      cy = yb - rad; hw = rad;
      var col = kind === "acier" ? "#8d99a8" : kind === "pingpong" ? "#f6a04a" : "#24306e";
      g = ctx.createRadialGradient(x - rad * 0.4, cy - rad * 0.45, rad * 0.06, x, cy, rad * 1.05);
      if (kind === "acier"){ g.addColorStop(0, "#ffffff"); g.addColorStop(0.18, "#dfe5ec"); g.addColorStop(0.55, "#7d8896"); g.addColorStop(0.8, "#4b5563"); g.addColorStop(1, "#a9b3bf"); }
      else { g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(0.25, col); g.addColorStop(1, PX.shade(col, -0.5)); }
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, cy, rad, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.lineWidth = 1; ctx.stroke();
      if (kind === "bowling"){
        ctx.fillStyle = "#070b1c"; [[-0.3, -0.4, 0.14], [0.06, -0.48, 0.14], [-0.1, -0.12, 0.17]].forEach(function(q){ ctx.beginPath(); ctx.arc(x + q[0] * rad, cy + q[1] * rad, q[2] * rad, 0, 6.2832); ctx.fill(); });
        ctx.fillStyle = "rgba(160,180,255,.18)"; ctx.beginPath(); ctx.ellipse(x + rad * 0.25, cy + rad * 0.3, rad * 0.5, rad * 0.25, -0.6, 0, 6.2832); ctx.fill();
      }
      if (kind === "pingpong"){ ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(x, cy, rad * 0.98, 0.2, 2.6); ctx.stroke(); }
      ctx.restore(); return {cx:x, cy:cy, hw:hw, top:cy - rad};
    }

    /* ---------- décors ---------- */
    function lab(c, xL, xR, yCap, yFl, M, T){
      var ctx = c.ctx, W = c.W, H = c.H;
      ctx.fillStyle = lin(ctx, 0, 0, 0, yFl, [[0, "#e9eef4"], [1, "#d7dee7"]]); ctx.fillRect(0, 0, W, yFl + 18);
      ctx.strokeStyle = "rgba(120,135,155,.12)"; ctx.lineWidth = 1;
      for (var y = yFl + 18 - 26; y > 0; y -= 26){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      for (var x = 0, r = 0; x < W; x += 34, r++){ ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, yFl + 18); ctx.stroke(); }
      ctx.fillStyle = lin(ctx, 0, yFl + 16, 0, H, [[0, "#8792a1"], [1, "#5d6878"]]); ctx.fillRect(0, yFl + 16, W, H - yFl - 16);
      ctx.fillStyle = "rgba(255,255,255,.16)"; ctx.fillRect(0, yFl + 16, W, 2);
    }
    function moon(c, xL, xR, yFl){
      var ctx = c.ctx, W = c.W, H = c.H;
      ctx.fillStyle = lin(ctx, 0, 0, 0, yFl, [[0, "#03050b"], [1, "#151b29"]]); ctx.fillRect(0, 0, W, yFl + 20);
      ctx.fillStyle = "rgba(255,255,255,.8)"; stars.forEach(function(s){ ctx.fillRect(s[0] * W, s[1] * (yFl - 10), s[2], s[2]); });
      /* la Terre dans le ciel */
      var ex = W - (W < 460 ? 40 : 58), ey = yFl * 0.42, er = W < 460 ? 15 : 20, g = ctx.createRadialGradient(ex - er * 0.4, ey - er * 0.4, 1, ex, ey, er);
      g.addColorStop(0, "#bfe0ff"); g.addColorStop(0.5, "#2f73c9"); g.addColorStop(1, "#0d2a55");
      D.glow(c, ex, ey, er * 2.2, "#6aa7ff", 0.25); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, er, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.beginPath(); ctx.ellipse(ex - er * 0.2, ey - er * 0.25, er * 0.45, er * 0.16, 0.3, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "rgba(70,160,90,.85)"; ctx.beginPath(); ctx.ellipse(ex + er * 0.25, ey + er * 0.2, er * 0.3, er * 0.22, -0.4, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.beginPath(); ctx.arc(ex + er * 0.35, ey, er * 1.02, -1.4, 1.4); ctx.closePath(); ctx.fill();
      /* collines et régolithe */
      ctx.fillStyle = "#4a4f58"; ctx.beginPath(); ctx.moveTo(0, yFl + 6);
      for (var x = 0; x <= W; x += 10) ctx.lineTo(x, yFl - 10 - 9 * Math.sin(x / 60 + 0.7) - 5 * Math.sin(x / 23));
      ctx.lineTo(W, yFl + 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = lin(ctx, 0, yFl - 2, 0, H, [[0, "#9a9ea6"], [1, "#5f646d"]]); ctx.fillRect(0, yFl - 2, W, H - yFl + 2);
      [[0.12, 14, 22], [0.5, 26, 34], [0.86, 12, 18], [0.33, 34, 14]].forEach(function(q){
        var cx = q[0] * W, cy = yFl + q[1], rx = q[2];
        if (cy > H - 6) return;
        ctx.fillStyle = "rgba(40,42,48,.35)"; ctx.beginPath(); ctx.ellipse(cx, cy, rx, rx * 0.26, 0, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = "rgba(230,232,236,.45)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx, cy + 1, rx, rx * 0.26, 0, 0.2, 2.9); ctx.stroke();
      });
    }
    function astronaut(ctx, x, yb, hp){
      var u = hp / 100; ctx.save(); ctx.translate(x, yb); ctx.lineCap = "round";
      ctx.fillStyle = "rgba(0,0,0,.3)"; ctx.beginPath(); ctx.ellipse(0, 0, 20 * u, 4 * u, 0, 0, 6.2832); ctx.fill();
      ctx.fillStyle = lin(ctx, -14 * u, 0, 14 * u, 0, [[0, "#c9ced6"], [0.5, "#ffffff"], [1, "#b5bcc6"]]);
      PX.rr(ctx, -12 * u, -46 * u, 10 * u, 44 * u, 4 * u); ctx.fill(); PX.rr(ctx, 2 * u, -46 * u, 10 * u, 44 * u, 4 * u); ctx.fill();
      ctx.fillStyle = "#e4e7ec"; PX.rr(ctx, 6 * u, -86 * u, 18 * u, 34 * u, 5 * u); ctx.fill();
      ctx.fillStyle = lin(ctx, -16 * u, 0, 16 * u, 0, [[0, "#cfd4dc"], [0.5, "#ffffff"], [1, "#c1c8d2"]]); PX.rr(ctx, -16 * u, -88 * u, 32 * u, 46 * u, 9 * u); ctx.fill();
      ctx.strokeStyle = "rgba(40,50,70,.35)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "#c0392b"; ctx.fillRect(-10 * u, -78 * u, 8 * u, 5 * u);
      ctx.strokeStyle = "#e9ecf1"; ctx.lineWidth = 8 * u; ctx.beginPath(); ctx.moveTo(-14 * u, -80 * u); ctx.lineTo(-30 * u, -104 * u); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14 * u, -80 * u); ctx.lineTo(20 * u, -54 * u); ctx.stroke();
      var g = ctx.createRadialGradient(-4 * u, -106 * u, 2 * u, 0, -100 * u, 15 * u); g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#c3c9d2");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -100 * u, 14 * u, 0, 6.2832); ctx.fill();
      g = ctx.createLinearGradient(-9 * u, -108 * u, 9 * u, -94 * u); g.addColorStop(0, "#ffe08a"); g.addColorStop(0.5, "#c8901c"); g.addColorStop(1, "#6b4a0b");
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(-3 * u, -100 * u, 9 * u, 7 * u, 0, 0, 6.2832); ctx.fill();
      ctx.restore();
    }
    function tube(c, xL, xR, yCap, yFl, M, held){
      var ctx = c.ctx, yT = yCap + 14, w = xR - xL;
      ctx.save();
      /* ombre portée sur le mur */
      ctx.fillStyle = "rgba(15,27,45,.07)"; PX.rr(ctx, xL + 10, yT + 6, w, yFl - yT, 12); ctx.fill();
      ctx.fillStyle = lin(ctx, xL, 0, xR, 0, [[0, "rgba(140,170,205,.50)"], [0.1, "rgba(215,230,246,.30)"], [0.5, "rgba(240,247,255,.12)"], [0.9, "rgba(215,230,246,.30)"], [1, "rgba(140,170,205,.50)"]]);
      PX.rr(ctx, xL, yT, w, yFl - yT + 2, 10); ctx.fill(); ctx.strokeStyle = "rgba(80,100,128,.65)"; ctx.lineWidth = 2; ctx.stroke();
      /* air : molécules (leur nombre suit le pourcentage d'air) */
      var n = Math.round(M.a * mol.length); ctx.fillStyle = "rgba(47,111,209,.5)";
      for (var j = 0; j < n; j++){ ctx.beginPath(); ctx.arc(xL + 8 + mol[j].x * (w - 16), yT + 6 + mol[j].y * (yFl - yT - 10), 1.7, 0, 6.2832); ctx.fill(); }
      /* reflets */
      ctx.fillStyle = "rgba(255,255,255,.55)"; PX.rr(ctx, xL + 8, yT + 8, 6, yFl - yT - 16, 3); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(xL + 19, yT + 10, 2, yFl - yT - 20);
      ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.fillRect(xR - 12, yT + 10, 3, yFl - yT - 20);
      /* couvercle et socle métalliques, boulons */
      [[yCap, 16, xL - 6, w + 12], [yFl, 16, xL - 9, w + 18]].forEach(function(q){
        ctx.fillStyle = lin(ctx, 0, q[0], 0, q[0] + q[1], [[0, "#9aa5b3"], [0.45, "#6b7787"], [1, "#3c4756"]]); PX.rr(ctx, q[2], q[0], q[3], q[1], 5); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(q[2] + 4, q[0] + 2, q[3] - 8, 1.5);
        ctx.fillStyle = "#2b3442"; for (var b = 0; b < 5; b++){ ctx.beginPath(); ctx.arc(q[2] + 10 + b * (q[3] - 20) / 4, q[0] + q[1] / 2 + 1, 2.2, 0, 6.2832); ctx.fill(); }
      });
      ctx.fillStyle = "#2e3744"; ctx.fillRect(xL + 4, yFl + 16, 10, 6); ctx.fillRect(xR - 14, yFl + 16, 10, 6);
      ctx.restore();
    }
    function clamps(ctx, xs, y, held){
      xs.forEach(function(x){
        ctx.fillStyle = lin(ctx, x - 11, 0, x + 11, 0, [[0, "#39424f"], [0.5, "#7b8695"], [1, "#39424f"]]); PX.rr(ctx, x - 11, y, 22, 12, 3); ctx.fill();
        ctx.strokeStyle = "rgba(200,120,40,.8)"; ctx.lineWidth = 1; for (var s = -7; s <= 7; s += 3.5){ ctx.beginPath(); ctx.moveTo(x + s, y + 2); ctx.lineTo(x + s, y + 10); ctx.stroke(); }
        ctx.fillStyle = held ? "#e5483a" : "#2fbf71"; ctx.beginPath(); ctx.arc(x + 15, y + 6, 2.6, 0, 6.2832); ctx.fill();
      });
    }
    function pump(c, x0, x1, yFl, M, T){
      var ctx = c.ctx, ph = c.W < 460, w = x1 - x0, py = yFl - 22;
      /* tuyau vers le socle du tube */
      ctx.strokeStyle = "#2d3540"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0 - 8, yFl + 9); ctx.quadraticCurveTo(x0 + 2, yFl + 10, x0 + 8, py + 10); ctx.stroke();
      ctx.fillStyle = lin(ctx, 0, py, 0, yFl + 16, [[0, "#3e6fb0"], [1, "#22406b"]]); PX.rr(ctx, x0 + 4, py, w - 8, yFl + 16 - py, 5); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fillRect(x0 + 8, py + 3, w - 16, 2);
      var fx = x0 + w / 2, fy = py + (yFl + 16 - py) / 2 + 5, fr = Math.min(9, w * 0.18), on = !M.lune && M.a < 1;
      ctx.fillStyle = "#18263d"; ctx.beginPath(); ctx.arc(fx, fy, fr, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "#9db6d8"; ctx.lineWidth = 1.6; var a0 = on ? T * 14 : 0.4;
      for (var b = 0; b < 3; b++){ ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + fr * 0.85 * Math.cos(a0 + b * 2.094), fy + fr * 0.85 * Math.sin(a0 + b * 2.094)); ctx.stroke(); }
      /* manomètre */
      var mx = x0 + w / 2, my = py - (ph ? 34 : 42), mr = ph ? 15 : 19, p = M.a * 1013;
      ctx.strokeStyle = "#5b6676"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mx, py); ctx.lineTo(mx, my + mr); ctx.stroke();
      var g = ctx.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, 1, mx, my, mr); g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#d7dde5");
      ctx.fillStyle = "#4d5868"; ctx.beginPath(); ctx.arc(mx, my, mr + 3, 0, 6.2832); ctx.fill();
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my, mr, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1; for (var q = 0; q <= 4; q++){ var an = 2.36 + q / 4 * 4.71; ctx.beginPath(); ctx.moveTo(mx + Math.cos(an) * mr * 0.72, my + Math.sin(an) * mr * 0.72); ctx.lineTo(mx + Math.cos(an) * mr * 0.92, my + Math.sin(an) * mr * 0.92); ctx.stroke(); }
      var na = 2.36 + M.a * 4.71; ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + Math.cos(na) * mr * 0.8, my + Math.sin(na) * mr * 0.8); ctx.stroke();
      ctx.fillStyle = "#2b3442"; ctx.beginPath(); ctx.arc(mx, my, 2.2, 0, 6.2832); ctx.fill();
      D.text(c, S.fmt(p, 0) + " hPa", mx, my + mr + 12, {size:ph ? 10 : 10.5, color:INK, bg:"rgba(255,255,255,.85)"});
      D.text(c, "POMPE", x0 + w / 2, py + 8, {size:8, color:"#e8edf3", weight:800});
    }

    function e0top(kind, yb, R){ return yb - (kind === "plume" ? R * 4.1 : kind === "marteau" ? R * 2.6 : kind === "piece" ? R * 0.84 : kind === "acier" ? R * 1.44 : kind === "pingpong" ? R * 1.56 : R * 2.16); }
    /* étiquette sur pastille blanche */
    function tag(s, x, y, col, al){ D.text(c, s, x, y, {size:c.W < 460 ? 10.5 : 11.5, color:col, weight:800, align:al || "center", bg:"rgba(255,255,255,.9)"}); }

    k.draw(function(){
      var M = model(), W = c.W, H = c.H, ph = W < 460, ctx = c.ctx, T = st.t;
      var topB = ph ? 68 : 72, xL = ph ? 46 : 58, xR = W - (ph ? 70 : 118), yCap = topB + 4, yRel = topB + 80, yFl = H - (ph ? 46 : 52);
      var sc = (yFl - yRel) / M.H, xA = xL + (xR - xL) * 0.3, xB = xL + (xR - xL) * 0.7, R = ph ? 12 : 15;
      var sA = state(M.A, M.g, T), sB = state(M.B, M.g, T);
      c.clear();
      if (M.lune) moon(c, xL, xR, yFl); else lab(c, xL, xR, yCap, yFl, M, T);
      /* règle graduée en mètres le long de la chute */
      PX.vruler(c, xL - 12, yFl, yRel, 0, M.H, M.H <= 2 ? 0.5 : 1, "m", {col:M.lune ? "#c3cad6" : "#5f6b7a"});
      if (M.lune){
        /* potence de largage */
        ctx.fillStyle = lin(ctx, xL, 0, xL + 8, 0, [[0, "#6b7787"], [0.5, "#d5dbe3"], [1, "#6b7787"]]); ctx.fillRect(xL - 2, yCap + 6, 8, yFl - yCap - 4);
        ctx.fillStyle = lin(ctx, 0, yCap + 2, 0, yCap + 14, [[0, "#d5dbe3"], [1, "#6b7787"]]); ctx.fillRect(xL - 2, yCap + 2, xR - xL + 6, 12);
        ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.beginPath(); ctx.ellipse(xL + 2, yFl + 2, 16, 4, 0, 0, 6.2832); ctx.fill();
      } else tube(c, xL, xR, yCap, yFl, M, sA.held);
      clamps(ctx, [xA, xB], yCap + 14, sA.held);
      /* personnage à l'échelle (1,75 m) si la place le permet */
      var hp = 1.75 * sc;
      if (M.lune) astronaut(ctx, W - (ph ? 34 : 46), yFl + 14, Math.min(hp * 1.05, (yFl - topB) * 0.72, ph ? 96 : 999));
      else {
        if (!ph && hp < (yFl - topB) * 0.9 && hp > 40) PX.person(c, W - 28, yFl + 18, hp, {col:"#f2f4f7", armX:-14, armY:-62});
        pump(c, xR + 10, xR + (ph ? 62 : 70), yFl, M, st.t);
      }
      /* étiquettes des objets sur le couvercle */
      D.text(c, M.A.o.c, xA, yCap + 8, {size:10.5, color:"#fff", weight:800, bg:CA});
      D.text(c, "plume", xB, yCap + 8, {size:10.5, color:"#fff", weight:800, bg:CB});

      /* chronophotographie : une image toutes les dtS secondes */
      var dtS = P4.nice(Math.min(M.A.tf, M.B.tf) / 12), cnt = 0, s;
      [[M.A, xA, M.lune ? 0.4 : 0.2, CA], [M.B, xB, M.lune ? 0.3 : 0.16, CB]].forEach(function(q){
        var prev = yRel, hgt = yRel - e0top(q[0].o.kind, yRel, R);
        for (s = dtS; s < Math.min(T, q[0].tf) - 1e-6 && cnt < 400; s += dtS, cnt++){
          var yy = yRel + Math.min(M.H, pos(q[0].vt, M.g, s)) * sc;
          if (yy - prev >= hgt * 0.6) drawObj(ctx, q[0].o.kind, q[1], yy, R, null, q[2]);
          prev = yy;
          ctx.fillStyle = q[3]; ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.arc(q[1] + (q[1] === xA ? -1 : 1) * (R * 1.5 + 4), yy - hgt / 2, 2.2, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1;
        }
      });

      /* objets, flèches de force et de vitesse */
      var LP = Math.max(28, Math.min(46, (yFl - yRel) * 0.14)), vRef = Math.sqrt(2 * G0 * M.H), LV = (yFl - yRel) * 0.2;
      var fly = M.a > 0 && T > 0, swB = fly && !sB.down ? {dx:9 * Math.sqrt(M.a) * Math.sin(2.6 * T), ang:0.45 * Math.sqrt(M.a) * Math.sin(4.4 * T + 0.6)} : null;
      var swA = fly && !sA.down && M.A.o.kind === "piece" ? {dx:0, ang:0.5 * Math.sin(7 * T)} : null;
      [[sA, M.A, xA, -1, swA], [sB, M.B, xB, 1, swB]].forEach(function(q){
        var sx = q[0], o = q[1].o, side = q[3], yb = yRel + Math.min(M.H, sx.d) * sc;
        if (sx.held && e0top(o.kind, yb, R) > yCap + 27){ ctx.fillStyle = "#4b5563"; ctx.fillRect(q[2] - 1.5, yCap + 26, 3, e0top(o.kind, yb, R) - yCap - 26); }
        if (M.lune) D.glow(c, q[2], (yb + e0top(o.kind, yb, R)) / 2, R * 2.4, "#dfe8ff", 0.35);
        var e = drawObj(ctx, o.kind, q[2], yb, R, q[4], 1);
        if (o === OB[other.value]){ L.xA = e.cx; L.yA = e.cy; }
        if (sx.down){
          ctx.fillStyle = "rgba(15,27,45,.25)"; ctx.beginPath(); ctx.ellipse(q[2], yFl + 1, e.hw * 1.1, 3, 0, 0, 6.2832); ctx.fill();
          tag("arrivée : " + fx(q[1].tf, 2) + " s", q[2], e.top - 12, CV);
          return;
        }
        var cx = e.cx, cy = e.cy, Pw = sx.P, Lf = LP * sx.f / Pw, Ls = LP * sx.S / Pw, Lv = LV * sx.v / vRef;
        /* P vers le bas depuis le centre ; ΣF à côté (vers l'extérieur) ; f vers le haut ; v de l'autre côté */
        D.arrow(c, cx, cy, cx, cy + LP, CP, 3);
        if (!sx.held){
          if (Ls > 1.5) D.arrow(c, cx + side * (e.hw + 6), cy, cx + side * (e.hw + 6), cy + Ls, CS, 3);
          if (Lf > 1.5) D.arrow(c, cx, cy, cx, cy - Lf, CF, 3);
          if (Lv > 1.5) D.arrow(c, cx - side * (e.hw + 6), cy, cx - side * (e.hw + 6), cy + Lv, CV, 3);
        }
        var yP = Math.min(cy + LP + 10, yFl - 22), yS = yP + 15;
        tag("P = " + fF(Pw), cx, yP, CP);
        if (!sx.held) tag(sx.S < 0.004 * Pw ? "ΣF ≈ 0" : "ΣF = " + fF(sx.S), cx, yS, CS);
        var yf = Math.min(e.top - 9, cy - Math.max(0, Lf) - 10), yv = yf - 15;
        if (sx.held){ return; }
        if (yv < topB + 8){   /* trop haut : étiquettes à côté de l'objet */
          tag("v = " + fx(sx.v, 2) + " m/s", cx + side * (e.hw + 12), cy - 9, CV, side > 0 ? "left" : "right");
          tag("f = " + fF(sx.f), cx + side * (e.hw + 12), cy + 8, CF, side > 0 ? "left" : "right");
        } else {
          tag("f = " + fF(sx.f), cx, yf, CF);
          tag("v = " + fx(sx.v, 2) + " m/s", cx, yv, CV);
        }
      });

      /* encadré en haut à gauche : temps, vitesses, distances ; encadré en haut à droite : milieu, g et accélérations */
      var fs = ph ? 10.5 : 11.5, lh = fs + 5.5, T0 = Math.max(0, T);
      function vNow(q, sx){ return sx.down ? vel(q.vt, M.g, q.tf) : sx.v; }
      function lefts(full){ return [[M.A, sA, CA], [M.B, sB, CB]].map(function(q){ return [q[2], q[0].o.c + " : " + (full ? "v = " : "") + fx(vNow(q[0], q[1]), 2) + " m/s · " + fx(Math.min(M.H, q[1].d), 2) + " m"]; }); }
      var rl = [(M.lune ? "Lune" : M.a <= 0 ? "Vide" : "Air " + fx(M.a * 100, 0) + " %") + " · g = " + fx(M.g, M.lune ? 2 : 1) + " m/s²"];
      if (T < 0) rl.push("objets tenus : a = 0");
      else if (M.a <= 0) rl.push(sA.down ? "au sol" : "a = g = " + fx(M.g, M.lune ? 2 : 1) + " m/s²", "pour les deux objets");
      else [[M.A, sA], [M.B, sB]].forEach(function(q){ rl.push(q[0].o.c + " : " + (q[1].down ? "au sol" : "a = " + fx(q[1].a, 2) + " m/s²")); });
      ctx.save(); ctx.font = "700 " + fs + "px Mulish, system-ui, sans-serif";
      var rw = 0; rl.forEach(function(x){ rw = Math.max(rw, ctx.measureText(x).width); }); rw += 18;
      var lines = lefts(true), bw = Math.max(ctx.measureText(lines[0][1]).width, ctx.measureText(lines[1][1]).width) + 30;
      if (bw + rw + 30 > W){ lines = lefts(false); bw = Math.max(ctx.measureText(lines[0][1]).width, ctx.measureText(lines[1][1]).width) + 30; }
      ctx.restore();
      D.panel(c, 8, 8, bw, lh * 3 + 10, {});
      D.text(c, "t = " + fx(Math.min(T0, M.tEnd), 2) + " s" + (st.paused ? "  (pause)" : ""), 16, 8 + 5 + lh / 2, {size:fs + 1.5, color:INK, align:"left", weight:800});
      lines.forEach(function(l, j){ var yy = 8 + 5 + lh * (j + 1.5); ctx.fillStyle = l[0]; ctx.beginPath(); ctx.arc(20, yy, 4, 0, 6.2832); ctx.fill(); D.text(c, l[1], 29, yy, {size:fs, color:INK, align:"left", weight:700}); });
      D.panel(c, W - 8 - rw, 8, rw, lh * rl.length + 10, {});
      rl.forEach(function(x, j){ D.text(c, x, W - 8 - rw + 9, 8 + 5 + lh * (j + 0.5), {size:fs, color:j === 0 ? (M.a > 0 ? CA : "#24775a") : "#5b4fc4", align:"left", weight:800}); });
      /* légende des flèches et rappel de la chronophotographie (sur le sol) */
      var lg = [[CP, "P poids"], [CF, "f air"], [CS, "ΣF somme des forces"], [CV, "v vitesse"]], lfs = ph ? 9.5 : 10.5, ly = H - (ph ? 20 : 24);
      ctx.save(); ctx.font = "700 " + lfs + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
      var tw = -10; lg.forEach(function(q){ tw += ctx.measureText(q[1]).width + 25; });
      var lx = Math.max(6, (W - tw) / 2);
      ctx.fillStyle = "rgba(15,27,45,.55)"; PX.rr(ctx, lx - 7, ly - 8, tw + 14, 16, 8); ctx.fill();
      lg.forEach(function(q){ ctx.fillStyle = q[0]; PX.rr(ctx, lx, ly - 2.5, 12, 5, 2.5); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.fillText(q[1], lx + 15, ly); lx += ctx.measureText(q[1]).width + 25; });
      var ctxt = "● et pâles : une image toutes les " + fx(dtS, dtS < 0.1 ? 2 : 1) + " s (intervalles de temps égaux)";
      ctx.font = "700 " + (lfs - 0.5) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = "#ffffff"; ctx.fillText(ctxt, W / 2, ly + (ph ? 13 : 15));
      ctx.restore();
      /* ---------- graphe v(t) des deux objets ---------- */
      gc.clear();
      var gw = gc.W, gph = gw < 460, tmax = Math.max(0.5, M.tEnd * 1.06), vmax = Math.sqrt(2 * M.g * M.H) * 1.14;
      var ax = D.axes(gc, {x0:0, x1:tmax, y0:0, y1:vmax, xl:"t (s)", yl:"v (m/s)", l:42, r:16, t:30, b:34});
      var Tg = Math.max(0, Math.min(T, M.tEnd));
      if (M.a > 0) D.fn(gc, ax, function(t){ return M.g * t; }, "#b8c0cc", 1.6, [6, 5]);
      function cur(q){ return function(t){ return t <= Math.min(Tg, q.tf) + 1e-9 ? vel(q.vt, M.g, t) : NaN; }; }
      D.fn(gc, ax, cur(M.A), CA, 3);
      D.fn(gc, ax, cur(M.B), CB, M.a > 0 ? 3 : 2.4, M.a > 0 ? null : [7, 6]);
      /* lâché */
      D.line(gc, ax.X(0), ax.T - 4, ax.X(0), ax.B, "#24775a", 1.4, [3, 3]);
      D.text(gc, "▼ lâché (t = 0)", ax.X(0) - 4, ax.T - 13, {size:10.5, color:"#24775a", align:"left", weight:800});
      /* légende (au-dessus du tracé) */
      var gx2 = gc.ctx; gx2.save(); gx2.font = "700 10.5px Mulish, system-ui, sans-serif";
      var leg = [[CA, M.A.o.c, 0], [CB, "plume", M.a > 0 ? 0 : 1]].concat(M.a > 0 ? [["#b8c0cc", "sans air", 1]] : []), lw = 0;
      leg.forEach(function(q){ lw += gx2.measureText(q[1]).width + 30; });
      var gx = gw - 14 - lw;
      leg.forEach(function(q){ gx2.strokeStyle = q[0]; gx2.lineWidth = 3; gx2.setLineDash(q[2] ? [5, 4] : []); gx2.beginPath(); gx2.moveTo(gx, ax.T - 13); gx2.lineTo(gx + 18, ax.T - 13); gx2.stroke(); gx2.setLineDash([]);
        gx2.fillStyle = INK; gx2.textAlign = "left"; gx2.textBaseline = "middle"; gx2.fillText(q[1], gx + 22, ax.T - 13); gx += gx2.measureText(q[1]).width + 30; });
      gx2.restore();
      /* annotations */
      if (M.a <= 0){
        var tm = Math.min(Tg, M.A.tf) * 0.55;
        if (Tg > 0.15 * M.A.tf){
          var pt = "pente = g = " + fx(M.g, M.lune ? 2 : 1) + " m/s²", pfs = gph ? 10.5 : 11.5, gx3 = gc.ctx; gx3.save(); gx3.font = "800 " + pfs + "px Mulish, system-ui, sans-serif"; var pw = gx3.measureText(pt).width; gx3.restore();
          var okL = ax.X(tm) - 10 - pw > ax.L + 6;
          D.text(gc, pt, ax.X(tm) + (okL ? -10 : 12), ax.Y(M.g * tm) + (okL ? -12 : 14), {size:pfs, color:INK, align:okL ? "right" : "left", weight:800, bg:"rgba(255,255,255,.9)"});
        }
      } else {
        var vtB = M.B.vt;
        if (vtB < vmax){
          D.line(gc, ax.L, ax.Y(vtB), ax.R, ax.Y(vtB), CB, 1.2, [3, 4]);
          D.text(gc, "vitesse limite de la plume ≈ " + fx(vtB, 2) + " m/s", ax.R - 4, ax.Y(vtB) - 10, {size:gph ? 10 : 11, color:INK, align:"right", weight:800, bg:"rgba(255,255,255,.9)"});
        }
      }
      /* points en direct et temps de chute */
      [[M.A, CA], [M.B, CB]].forEach(function(q, j){
        var tq = Math.min(Tg, q[0].tf), vq = vel(q[0].vt, M.g, tq);
        if (T >= 0) D.dot(gc, ax.X(tq), ax.Y(vq), 5.5, q[1]);
      });
      var same = Math.abs(M.A.tf - M.B.tf) < 0.005;
      [[M.A, CA, M.A.o.c], [M.B, CB, "plume"]].forEach(function(q, j){
        if (T < q[0].tf) return;
        if (same && j === 1) return;
        var x = ax.X(q[0].tf), y = ax.Y(vel(q[0].vt, M.g, q[0].tf));
        D.line(gc, x, y, x, ax.B, q[1], 1.2, [2, 3]);
        var txt = (same ? M.A.o.c + " et plume" : q[2]) + " : " + fx(q[0].tf, 2) + " s", right = x < ax.L + (ax.R - ax.L) * 0.6;
        var yy = j === 0 ? Math.max(ax.T + 10, y - 2) : (M.a > 0 ? Math.max(ax.T + 10, y - 34) : Math.min(ax.B - 12, y - 14));
        D.text(gc, txt, x + (right ? 7 : -7), yy, {size:gph ? 10.5 : 11.5, color:INK, align:right ? "left" : "right", weight:800, bg:"rgba(255,255,255,.9)"});
      });

      /* lectures et note */
      roL[0].textContent = "Temps de chute · " + M.A.o.c; roL[2].textContent = "Vitesse d'arrivée · " + M.A.o.c;
      ro.set(0, fx(M.A.tf, 2) + " s"); ro.set(1, fx(M.B.tf, 2) + " s");
      ro.set(2, fx(vel(M.A.vt, M.g, M.A.tf), 2) + " m/s"); ro.set(3, fx(vel(M.B.vt, M.g, M.B.tf), 2) + " m/s");
      var t0 = Math.sqrt(2 * M.H / M.g);
      if (M.lune) nt.set("Sur la Lune, pas d'air : seul le poids agit. t = √(2h/g) = √(2 × " + S.fmt(M.H, 1) + " / 1,62) = " + fx(t0, 2) + " s pour les deux. C'est l'expérience de l'astronaute David Scott (Apollo 15, 1971) avec un marteau et une plume.", "ok");
      else if (M.a <= 0) nt.set("Vide : seul le poids agit, a = P/m = g. t = √(2h/g) = √(2 × " + S.fmt(M.H, 1) + " / 9,8) = " + fx(t0, 2) + " s pour " + M.A.o.ar + " et pour la plume.", "ok");
      else nt.set("Dans l'air, la plume atteint sa vitesse limite (" + fx(M.B.vt, 2) + " m/s) en un dixième de seconde environ : f = P, donc ΣF = 0. " + (M.A.tf < M.B.tf ? M.A.o.ar.charAt(0).toUpperCase() + M.A.o.ar.slice(1) + " arrive " + fx(M.B.tf - M.A.tf, 2) + " s avant elle." : "") + " Retire l'air : l'écart diminue.", "warn");
    });
  }
});

/* <v8 p4-c03-lancer-vertical> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la balle à gauche, sa hauteur y(t) à la même échelle à droite, sa vitesse v(t) dessous ; v = v0 − g·t se calcule en direct */
var M = D.M, H = 620, g0 = 9.8, nz = D.nz;
SFA.sim({
  id:"p4-c03-lancer-vertical", ch:"c03", tag:"Graphes",
  titre:"Lancer vertical : montée, sommet, descente",
  resume:"Une balle lancée vers le haut à 15 m/s monte à 11,5 m ; à 30 m/s, elle monte quatre fois plus haut.",
  but:"Tire la poignée verte pour choisir la hauteur du sommet, ou règle la vitesse de lancer. Glisse sur les graphiques pour choisir l'instant : la balle, y(t) et v(t) bougent ensemble.",
  aRetenir:"Pendant tout le vol (montée, sommet, descente), l'accélération vaut −g (vers le bas). Au sommet, v = 0 mais a ≠ 0. h<sub>max</sub> = v₀²/(2g) ; durée de vol = 2·v₀/g ; on repasse au point de départ à la même vitesse (en sens inverse).",
  piege:"« Au sommet, l'accélération est nulle » : FAUX. C'est la vitesse qui est nulle un instant, pas l'accélération. Sans air, la montée dure autant que la descente.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, P = {}, drag = null, T = 0, V0 = 15, ym = 13.6, tm = 3.25, run = true, fin = 0;
    var v0 = k.slider("Vitesse de lancer", 1, 40, 1, 15, "m/s", function(){ stop(); lance(); }), ts = k.slider("Instant t", 0, 8.2, 0.05, 0, "s", function(z){ stop(); run = false; T = Math.min(+z, 2 * V0 / g0); });
    k.button("▶ Lancer", function(){ stop(); lance(); }, true); k.button("❚❚ Pause", function(){ stop(); run = false; });
    var demo = D.demo(k, function(){ run = true; drive(0); }), ro = k.readouts(["Hauteur max.", "Durée de vol", "y(t)", "v(t)"]), nt = D.note(k);
    function stop(){ if (demo.on) v0.set(Math.round(V0)); demo.stop(); V0 = +v0.value; }
    function lance(){ T = 0; fin = 0; run = true; }
    function vise(){ var m = V0 * V0 / (2 * g0); return [Math.max(m * 1.18, 0.1), 2 * V0 / g0 * 1.06]; }
    /* ---- démo : 15 m/s au ralenti, puis 30 m/s ---- */
    function drive(t){ var u = D.ease(D.u(t, 12.3, 13.1)); V0 = t < 12.3 ? 15 : 30; T = t < 6.4 ? D.clamp((t - 0.6) * 0.6, 0, 15 / g0) : t < 12.3 ? D.clamp(15 / g0 + (t - 6.4) * 0.6, 0, 30 / g0) : t < 18.2 ? D.clamp(t - 13.3, 0, 30 / g0) : D.clamp(30 / g0 + (t - 18.2) * 0.9, 0, 60 / g0);
      ym = D.lerp(225 / 19.6 * 1.18, 900 / 19.6 * 1.18, u); tm = D.lerp(30 / g0 * 1.06, 60 / g0 * 1.06, u); if (+v0.value !== V0) v0.set(V0); ts.set(T); }
    var TI = [[0, ["À 15 m/s, jusqu'où monte-t-elle ?"]],
      [3.2, [["Jusqu'à "], ["11,5 m", "VE"]], ["au sommet, *v* = 0 un instant"]],
      [6.3, [["Mais "], ["*g*", "OR"], [" agit toujours"]], ["la vitesse change de sens : la balle retombe"]],
      [9.1, [["Elle revient à "], ["15 m/s", "BL"]], ["1,53 s pour monter, 1,53 s pour redescendre", "1,53 s dans chaque sens"]],
      [12.3, ["Et à 30 m/s ?"]],
      [16.4, [["Jusqu'à "], ["45,9 m", "VE"]], ["la montée dure 3,06 s, deux fois plus longtemps", "la montée dure 3,06 s"]],
      [20, [["Vitesse × 2", "BL"], [", "], ["hauteur × 4", "VE"]], ["11,5 m à 15 m/s, 45,9 m à 30 m/s"]]];
    /* ---- gestes : la hauteur du sommet, l'instant ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = P.A, B = P.B, n = null; if (!A) return; if (Math.hypot(p.x - P.h[0], p.y - P.h[1]) < 24) n = "h"; else if (p.x > A.L - 12 && p.x < A.R + 14 && (p.y > A.T - 6 && p.y < A.B + 8 || p.y > B.T - 6 && p.y < B.B + 8)) n = "t";
      if (type === "move"){ c.cv.style.cursor = n === "h" ? "ns-resize" : n ? "ew-resize" : "default"; return; }
      if (type === "down" && n){ stop(); drag = n; run = false; } if (drag && (type === "down" || type === "drag")){ if (drag === "h"){ if (type === "drag"){ v0.set(D.clamp(Math.round(Math.sqrt(2 * g0 * Math.max(0.05, A.iy(p.y)))), 1, 40)); V0 = +v0.value; T = Math.min(T, 2 * V0 / g0); } } else { T = D.clamp(A.ix(p.x), 0, 2 * V0 / g0); ts.set(T); } }
      if (type === "up"){ if (drag === "h") lance(); drag = null; } });
    function balle(ctx, x, y, r){ M.cercle(ctx, x, y, r, "EN", 2.2, M.pale(ctx, "BL", 0.72)); D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(x - r * 1.25, y, r * 0.95, -0.72, 0.72); ctx.stroke(); ctx.beginPath(); ctx.arc(x + r * 1.25, y, r * 0.95, Math.PI - 0.72, Math.PI + 0.72); ctx.stroke(); ctx.restore(); }); }
    function num(z, d){ return z < 0 ? "(" + D.fx(z, d) + ")" : D.fx(z, d); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), hm = V0 * V0 / (2 * g0), tv = 2 * V0 / g0, tt = D.clamp(T, 0, tv), y = Math.max(0, V0 * tt - g0 * tt * tt / 2), v = V0 - g0 * tt, hs = D.nz(hm, hm < 0.995 ? 2 : 1), i;
      if (Math.abs(v) < 0.005) v = 0; M.page(ctx, W, H); if (on) M.head(ctx, W, typeof h[1][0] === "string" ? h[1][0] : h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["Elle monte à "], [hs + " m", "VE"]], ["en " + D.fx(V0 / g0, 2) + " s, et elle met autant de temps à redescendre", D.fx(V0 / g0, 2) + " s pour monter, autant pour redescendre"]);
      /* la formule : vitesse pendant le vol, hauteur du sommet à la fin */
      var fe = on && t >= 16.4, es = mob ? 31 : 37, s2 = mob ? 18 : 21;
      if (fe) M.eq(ctx, [["*h* = ", "VE"], {f:[[["*v*_{0}^{2}", "BL"]], [["2 "], ["*g*", "OR"]]]}, [" = "], {f:[[["30^{2}", "BL"]], [["2 × "], ["9,8", "OR"]]]}, [" ≈ "], ["45,9 m", "VE"]], W / 2, 132, {s:mob ? 27 : 33, mx:W - 36});
      else { M.eq(ctx, [["*v*", "BL"], [" = "], ["*v*_{0}", "BL"], [" − "], ["*g*", "OR"], [" *t*"]], W / 2, 112, {s:es}); M.eq(ctx, [[(v ? D.fx(v, 1) : "0") + " m/s", "BL"], [tt ? " ≈ " : " = "], [nz(V0, 0), "BL"], [" − "], ["9,8", "OR"], [" × " + D.fx(tt, 2)]], W / 2, 150, {s:s2}); }
      var L = mob ? 126 : 160, R = W - 34, xb = mob ? 54 : 68, r = mob ? 15 : 18, xs = D.nice(tm / 7), ys = Math.max(0.1, D.nice(ym / 4.2)), dh = hm < 0.995 ? 2 : 1, xt = [], yt = [], vm = V0 * 1.18, vs = D.nice(V0 / 1.9);
      if (on) vm = D.lerp(15, 30, D.ease(D.u(t, 12.3, 13.1))) * 1.18; for (i = xs; i <= tm + 1e-9; i += xs) xt.push([i, nz(i, 2)]); for (i = ys; i <= ym * 0.97; i += ys) yt.push([i, nz(i, 2)]);
      var A = P.A = M.axes(ctx, {L:L, R:R, T:204, B:392, x0:0, x1:tm, y0:0, y1:ym, xt:xt.map(function(q){ return [q[0]]; }), yt:yt, ny:"hauteur *y* (m)", quad:true}), B = P.B = M.axes(ctx, {L:L, R:R, T:436, B:558, x0:0, x1:tm, y0:-vm, y1:vm, yt:[[vs, nz(vs, 1)], [0, "0"], [-vs, D.fx(-vs, vs < 1 ? 1 : 0)]], xt:xt.map(function(q){ return [q[0]]; }), ny:"vitesse *v* (m/s)", nx:"*t* (s)", quad:true}); xt.forEach(function(q){ M.T(ctx, q[1], B.X(q[0]), B.B + 13, {s:14.5, c:"GR", a:"center"}); });
      function fy(z){ return V0 * z - g0 * z * z / 2; }
      /* mémoire du premier lancer */
      if (on && t >= 12.3){ M.courbe(ctx, function(z){ return 15 * z - g0 * z * z / 2; }, A, 0, 30 / g0, M.pale(ctx, "VE", 0.45), 2, [5, 4]); if (t >= 16.4) M.T(ctx, "11,5 m", A.X(15 / g0), A.Y(11.48) - 13, {s:16, c:"VE", a:"center"}); }
      var sol = A.Y(0) + r + 1; M.sol(ctx, 12, L - (mob ? 30 : 38), sol, "GR");
      /* images à intervalles de temps égaux */
      var pa = D.nice(tv / 11), de = v < -0.01, z0 = de ? V0 / g0 : 0; for (i = Math.ceil(z0 / pa - 1e-9) * pa; i < tt - 1e-6; i += pa) M.cercle(ctx, xb, A.Y(fy(i)), r * 0.62, M.pale(ctx, "BL", 0.5), 1.3);
      var yb = A.Y(y), px = A.X(tt), som = on ? t >= 3.1 && t < 12.3 || t >= 16.35 : true;
      if (som){ var yh = A.Y(hm); M.line(ctx, [[xb + r + 2, yh], [R, yh]], "VE", 1.5, [6, 4]); M.T(ctx, "*h* = " + hs + " m", A.X(tv / 2), yh - 14, {s:mob ? 17 : 19, c:"VE", a:"center"}); }
      P.h = [R, A.Y(hm)]; if (!on) M.poi(ctx, R, A.Y(hm), "VE", 8, drag ? null : T0);
      M.line(ctx, [[xb + r, yb], [px, yb]], M.pale(ctx, "VE", 0.4), 1.2, [3, 4]); M.line(ctx, [[px, yb], [px, A.B]], M.pale(ctx, "GR", 0.35), 1.2, [3, 4]); M.line(ctx, [[px, B.Y(0)], [px, B.Y(v)]], M.pale(ctx, "GR", 0.35), 1.2, [3, 4]);
      if (!on) M.courbe(ctx, fy, A, 0, tv, M.pale(ctx, "VE", 0.55), 2); if (!on) M.line(ctx, [[B.X(0), B.Y(V0)], [B.X(tv), B.Y(-V0)]], M.pale(ctx, "BL", 0.55), 2);
      if (tt > 0.005){ M.courbe(ctx, fy, A, 0, tt, "VE", 3.2); M.line(ctx, [[B.X(0), B.Y(V0)], [px, B.Y(v)]], "BL", 3.2); }
      /* la pente de v(t), c'est −g */
      if (!on || t >= 6.3 && t < 12.3){ M.T(ctx, "pente −*g*", B.X(tv * 0.19), B.Y(V0 * 0.80), {s:17, c:"OR"}); }
      M.pt(ctx, px, yb, "VE", 6); M.pt(ctx, px, B.Y(v), "BL", 6);
      /* la balle et ses deux vecteurs */
      balle(ctx, xb, yb, r); var lv = v * D.clamp(70 / Math.max(V0, 24), 0, 2.9), gx = xb + r + 9, vx = xb - r - 9; if (Math.abs(lv) > 3){ M.fl(ctx, vx, yb, vx, yb - lv, "BL", 3.2); M.nomvec(ctx, "v", "", vx - 11, yb - lv * 0.5, 19, "BL", "center"); } else if (Math.abs(v) < 0.35) M.T(ctx, "*v* = 0", xb, yb - r - 13, {s:17, c:"BL", a:"center"});
      M.fl(ctx, gx, yb, gx, yb + 38, "OR", 3.2); M.nomvec(ctx, "g", "", gx + 12, yb + 20, 19, "OR", "center");
      M.leg(ctx, W, H - 20, [["*v* : vitesse", "BL"], ["*g* : pesanteur", "OR"], ["*y* : hauteur", "VE"]], mob ? 14.5 : 16); V.end();
      ro.set(0, som ? D.fx(hm, dh) + " m" : "?"); ro.set(1, !on || t >= 9.1 && t < 12.3 || T >= tv - 1e-6 && t > 13 ? D.fx(tv, 2) + " s" : "?"); ro.set(2, D.fx(y, dh) + " m"); ro.set(3, D.fx(v, 1) + " m/s");
      nt(Math.abs(v) < 0.2 ? "Sommet : v ≈ 0, mais a = −g ≠ 0." : v > 0 ? "Montée : v > 0 et diminue de 9,8 m/s chaque seconde." : "Descente : v < 0, |v| augmente de 9,8 m/s chaque seconde.", ""); }
    k.draw(function(){ if (!demo.on) V0 = +v0.value; render(); });
    k.loop(function(){ var dt = tick(), w, tv; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { tv = 2 * V0 / g0; if (run && !drag){ if (T < tv) T = Math.min(tv, T + dt); else if ((fin += dt) > 1.6){ T = 0; fin = 0; } ts.set(T); } w = vise(); if (drag === "h") w = [Math.max(ym, w[0]), Math.max(tm, w[1])]; dt = Math.min(1, dt * 7); ym += (w[0] - ym) * dt; tm += (w[1] - tm) * dt; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c03-lancer-vertical> */

/* <v8 p4-c03-astres> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027 : la tour de largage en 3D prend toute l'image ; une seule carte dessous, cinq astres à toucher et les droites v(t) qui se tracent */
var H = 620, INK = "#0f1b2d", GO = "#ffd75e";
SFA.sim({
  id:"p4-c03-astres", ch:"c03", tag:"Comparaison",
  titre:"Chute sur d'autres astres",
  resume:"Une bille, une boule de bowling et un marteau lâchés ensemble de 20 m : 4,97 s sur la Lune, 2,02 s sur Terre, 1,27 s sur Jupiter.",
  but:"Touche un astre sous la scène : le décor change et les trois corps tombent ensemble. Glisse la scène pour tourner autour de la tour. Touche un corps pour le choisir et change sa masse : son poids P = m·g change, mais les trois corps arrivent toujours ensemble.",
  aRetenir:"Sans air, tous les corps tombent avec l'accélération g de l'astre, quelle que soit leur masse : v = g·t (une droite de pente g) et h = ½·g·t², donc t = √(2h/g). g vaut 1,62 m/s² sur la Lune, 3,71 sur Mars, 8,87 sur Vénus, 9,81 sur Terre et 24,79 au niveau des nuages de Jupiter. La masse (en kg) est la même partout ; le poids P = m·g (en N) change d'un astre à l'autre.",
  piege:"« Sur la Lune, on tombe lentement parce qu'on y est plus léger » : la masse ne change pas, c'est g qui est environ six fois plus petit. Le poids est six fois plus faible, mais il y a toujours autant de masse à mettre en mouvement : a = P/m = g. Modèle sans air : sur Mars, l'air est négligeable ; sur Terre, il allonge la chute de ces corps denses de moins de 1 % sur 20 m ; sur Vénus, l'atmosphère très dense les freinerait nettement en réalité.",
  build:function(k, S){
    var SD = S.draw, c = k.canvas(H, {studio:true}), VU = D.view(c, H), tick = D.clock(), TF = 24.5, HOLD = 0.8, AFTER = 1.9;
    function fx(x, d){ var s = Number(x).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace("-", "−").replace(".", ","); }
    function lin(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; }
    function mix(a, b, f){ var A = hx(a), B = hx(b); return "rgb(" + [0, 1, 2].map(function(i){ return Math.round(A[i] + (B[i] - A[i]) * f); }).join(",") + ")"; }
    function shd(col, f){ var r = hx(col); return "rgb(" + r.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; }
    function hx(h){ h = String(h); var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h); if (m) return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)]; m = /rgb\((\d+),\s*(\d+),\s*(\d+)/.exec(h); return m ? [+m[1], +m[2], +m[3]] : [128, 128, 128]; }

    /* astres : g (m/s²), masse volumique de l'atmosphère au sol (kg/m³, pour la note seulement), couleurs du décor */
    var AS = [
      {id:"lune", n:"Lune", g:1.62, rho:0, col:"#6a4ce2", sky:["#020309", "#0d1220"], gr:["#8d9097", "#5b5e66"], fog:null},
      {id:"mars", n:"Mars", g:3.71, rho:0.015, col:"#e0442f", sky:["#b7804e", "#e9c79f"], gr:["#b8582f", "#93452a"], fog:"#e2bb90"},
      {id:"venus", n:"Vénus", g:8.87, rho:65, col:"#d99400", sky:["#8f5d1c", "#e3b257"], gr:["#8a5c2e", "#b9853f"], fog:"#d9a24a"},
      {id:"terre", n:"Terre", g:9.81, rho:1.2, col:"#257de0", sky:["#2f78cf", "#cfe5fb"], gr:["#6aa556", "#8fbf78"], fog:"#cfe2f2"},
      {id:"jupiter", n:"Jupiter", g:24.79, rho:0.16, col:"#e8662a", sky:["#7f97c4", "#efe1c6"], gr:["#d8b88a", "#ead7b5"], fog:"#ecdcc0"}
    ];
    function A(id){ for (var i = 0; i < AS.length; i++) if (AS[i].id === id) return AS[i]; return AS[0]; }
    /* corps : masse par défaut (kg), taille dessinée (unités de la scène), données d'air (Cx, diamètre) pour la note */
    var BD = {
      bille:{n:"Bille d'acier", c:"bille", m0:0.5, x:-1.55, r0:0.3, col:"#9aa6b5"},
      boule:{n:"Boule de bowling", c:"boule", m0:7, x:0, r0:0.56, col:"#2a3a9e"},
      marteau:{n:"Marteau", c:"marteau", m0:1.3, x:1.55, r0:0.5, col:"#5d6a7c"}
    };
    var BK = ["bille", "boule", "marteau"];
    var mass = {bille:0.5, boule:7, marteau:1.3};
    /* surface frontale × Cx (m²) pour la masse m : sphères de masse volumique constante, marteau ∝ m^(2/3) */
    function cxs(id, m){
      if (id === "bille"){ var d = Math.pow(6 * m / (Math.PI * 7850), 1 / 3); return 0.47 * Math.PI * d * d / 4; }
      if (id === "boule"){ var d2 = 0.218 * Math.pow(m / 7, 1 / 3); return 0.47 * Math.PI * d2 * d2 / 4; }
      return 0.0059 * Math.pow(m / 1.3, 2 / 3);
    }
    function lnch(u){ u = Math.abs(u); return u + Math.log1p(Math.exp(-2 * u)) - Math.LN2; }
    function tAir(vt, g, h){ var u = g * h / (vt * vt); return vt / g * (u + Math.log(1 + Math.sqrt(-Math.expm1(-2 * u)))); }
    BD.bille.x = -1.75; BD.boule.x = 0.05; BD.marteau.x = 1.95; BD.bille.r0 = 0.40; BD.boule.r0 = 0.70;
    var SM = {bille:[0.7, 1.8], boule:[0.5, 1.15], marteau:[0.6, 1.1]}; function taille(id){ return D.clamp(Math.pow(mass[id] / BD[id].m0, 1 / 3), SM[id][0], SM[id][1]); }
    var st = {astre:"lune", t:-HOLD, tested:{}, sel:"boule"}, cam = {yaw:0.42, pitch:0.1, auto:true, tt:0, drag:null, moved:0, fait:false};
    var HT = 10, ZREL = 7.6, TG = [-0.5, 0, 5.6], DIST = 16, LY = {}, T0 = 0;

    /* commandes : chacune arrête la démo */
    var sAst = k.seg("Astre", AS.map(function(a){ return [a.id, a.n]; }), "lune", function(v){ demo.stop(); pick(v); });
    var h = k.slider("Hauteur de chute", 2, 100, 1, 20, "m", function(){ demo.stop(); st.t = -HOLD; });
    var sBody = k.select("Corps choisi (ou touche-le dans la scène)", BK.map(function(b){ return [b, BD[b].n]; }), "boule", function(v){ demo.stop(); body(v); });
    var mS = k.slider("Masse du corps choisi", 0.1, 20, 0.1, 7, "kg", function(v){ demo.stop(); mass[st.sel] = v; });
    k.button("▶ Lâcher", function(){ demo.stop(); st.t = -HOLD; }, true);
    var demo = D.demo(k, function(){ h.set(20); mass = {bille:0.5, boule:7, marteau:1.3}; body("boule"); st.tested = {}; cam.yaw = 0.42; cam.pitch = 0.1; cam.auto = true; cam.tt = 0; drive(0); });
    var ro = k.readouts(["g de l'astre", "Temps de chute", "Vitesse à l'arrivée", "Poids de la boule"]), roL = ro.el.querySelectorAll("small"), nt = D.note(k);
    function pick(v){ if (st.astre !== v){ st.astre = v; sAst.set(v); } st.t = -HOLD; }
    function body(v){ st.sel = v; sBody.set(v); mS.set(mass[v]); }
    /* ---- démo : Lune, Terre, Jupiter ; tout vient du temps ---- */
    var PH = [[0, "lune", 0.5], [8.5, "terre", 9.2], [14, "jupiter", 14.7], [19.4, "jupiter", 20.2]];
    function drive(t){ var p = PH[0], i; PH.forEach(function(q){ if (t >= q[0]) p = q; }); if (st.astre !== p[1]){ st.astre = p[1]; sAst.set(p[1]); } st.t = t - p[2]; if (t < 0.4) st.tested = {}; for (i = 0; i < 3; i++) if (t >= PH[i][2] + tf(A(PH[i][1]), 20)) st.tested[PH[i][1]] = true; }
    var TI = [[0, "Où tombe-t-on le plus vite ?"],
      [5.5, [["Sur la Lune : "], ["4,97 s", GO]], ["de 20 m de haut ; les trois corps arrivent ensemble", "les trois corps arrivent ensemble"]],
      [8.5, "Et sur Terre ?"],
      [11.25, [["Sur Terre : "], ["2,02 s", GO]], ["même hauteur, mais g est 6 fois plus grand"]],
      [14, "Et sur Jupiter ?"],
      [16, [["Sur Jupiter : "], ["1,27 s", GO]], ["plate-forme imaginée dans les nuages : il n'y a pas de sol", "plate-forme imaginée : il n'y a pas de sol"]],
      [19, [["Plus g est grand, "], ["plus on tombe vite", GO]], ["g = 1,62 m/s² sur la Lune, 24,79 m/s² sur Jupiter", "g : 1,62 sur la Lune, 24,79 sur Jupiter"]]];

    /* ---------- moteur 3D : caméra en orbite autour de la tour, projection perspective ---------- */
    var V = {};
    function camSet(R){
      var th = cam.yaw, ph = cam.pitch, ct = Math.cos(th), s_ = Math.sin(th), cp = Math.cos(ph), sp = Math.sin(ph);
      V.e = [cp * s_, -cp * ct, sp]; V.r = [ct, s_, 0]; V.u = [-sp * s_, sp * ct, cp];
      V.C = [TG[0] + DIST * V.e[0], TG[1] + DIST * V.e[1], TG[2] + DIST * V.e[2]];
      V.F = Math.min(R.h * 1.0, R.w * 1.75); V.cx = R.x + R.w / 2; V.cy = R.y + R.h * 0.53; V.R = R;
      V.F = 424; V.cx = R.x + R.w / 2 - (R.w < 420 ? 12 : 0); V.cy = 234; V.R = R;
      V.hor = V.cy - V.F * Math.tan(ph);
    }
    function toCam(p){ var dx = p[0] - V.C[0], dy = p[1] - V.C[1], dz = p[2] - V.C[2]; return [dx * V.r[0] + dy * V.r[1], dx * V.u[0] + dy * V.u[1] + dz * V.u[2], -(dx * V.e[0] + dy * V.e[1] + dz * V.e[2])]; }
    function pc(q){ var kk = V.F / q[2]; return [V.cx + q[0] * kk, V.cy - q[1] * kk, q[2], kk]; }
    function pj(p){ var q = toCam(p); return q[2] < 0.25 ? null : pc(q); }
    function dist(p){ return Math.hypot(p[0] - V.C[0], p[1] - V.C[1], p[2] - V.C[2]); }
    var ctx;
    function path(pts){ ctx.beginPath(); pts.forEach(function(s, i){ i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]); }); ctx.closePath(); }
    /* polygone du monde, découpé au plan proche */
    function polyW(pts, fill, stroke, lw){
      var cs = pts.map(toCam), out = [], n = cs.length, NEAR = 0.3;
      for (var i = 0; i < n; i++){
        var a = cs[i], b = cs[(i + 1) % n], ai = a[2] >= NEAR, bi = b[2] >= NEAR;
        if (ai) out.push(a);
        if (ai !== bi){ var t = (NEAR - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, NEAR]); }
      }
      if (out.length < 3) return false;
      path(out.map(pc));
      if (fill){ ctx.fillStyle = fill; ctx.fill(); }
      if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
      return true;
    }
    var LS = (function(){ var v = [-0.5, -0.62, 0.9], n = Math.hypot(v[0], v[1], v[2]); return [v[0] / n, v[1] / n, v[2] / n]; })();
    function shadeF(col, n){ var d = n[0] * LS[0] + n[1] * LS[1] + n[2] * LS[2]; return shd(col, d > 0 ? -0.42 + 0.62 * d : -0.5); }
    function fogged(col, p, as){ if (!as.fog) return col; var f = 1 - Math.exp(-Math.max(0, dist(p) - 12) / (as.id === "venus" ? 28 : 110)); return mix(col, as.fog, Math.min(0.9, f)); }
    /* pavé : faces visibles seulement, éclairées selon leur orientation */
    function box(x0, x1, y0, y1, z0, z1, col, as){
      var F = [[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]], [[x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [0, 0, -1]],
               [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0]], [[x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [0, 1, 0]],
               [[x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [-1, 0, 0]], [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0]]];
      var cxw = (x0 + x1) / 2, cyw = (y0 + y1) / 2, czw = (z0 + z1) / 2;
      F.forEach(function(f){
        var n = f[4], fc = [cxw + n[0] * (x1 - x0) / 2, cyw + n[1] * (y1 - y0) / 2, czw + n[2] * (z1 - z0) / 2];
        if (n[0] * (V.C[0] - fc[0]) + n[1] * (V.C[1] - fc[1]) + n[2] * (V.C[2] - fc[2]) <= 0) return;
        polyW(f.slice(0, 4), as ? fogged(shadeF(col, n), fc, as) : shadeF(col, n), "rgba(0,0,0,.18)", 0.8);
      });
    }
    /* tige cylindrique (trois traits superposés pour le volume) */
    function rod(p0, p1, r, col){
      var a = pj(p0), b = pj(p1); if (!a || !b) return;
      var w = Math.max(1.4, r * 2 * (a[3] + b[3]) / 2), ang = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, ox = Math.cos(ang), oy = Math.sin(ang);
      [[1, -0.45], [0.7, 0.05], [0.3, 0.45]].forEach(function(q, i){
        ctx.strokeStyle = shd(col, q[1]); ctx.lineWidth = w * q[0]; ctx.lineCap = "round";
        var o = i ? -(1 - q[0]) * w * 0.42 : 0; ctx.beginPath(); ctx.moveTo(a[0] + ox * o, a[1] + oy * o); ctx.lineTo(b[0] + ox * o, b[1] + oy * o); ctx.stroke();
      });
    }
    /* sphère : dégradé dont le reflet suit la lumière */
    function sphere(p, r, col, gloss){
      var s = pj(p); if (!s) return null;
      var rp = r * s[3], lx = LS[0] * V.r[0] + LS[1] * V.r[1], ly = LS[0] * V.u[0] + LS[1] * V.u[1] + LS[2] * V.u[2], ln = Math.hypot(lx, ly) || 1;
      var hx_ = s[0] + rp * 0.42 * lx / ln, hy_ = s[1] - rp * 0.42 * ly / ln;
      var g = ctx.createRadialGradient(hx_, hy_, rp * 0.05, s[0], s[1], rp * 1.02);
      g.addColorStop(0, gloss ? "#ffffff" : shd(col, 0.55)); g.addColorStop(gloss ? 0.16 : 0.3, shd(col, 0.2)); g.addColorStop(0.75, col); g.addColorStop(1, shd(col, -0.55));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s[0], s[1], rp, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 0.8; ctx.stroke();
      return s;
    }
    /* ellipse au sol (ombre, cratère, halo) : cercle de rayon r centré en (x, y, z) */
    function disc(x, y, z, r, fill, stroke, lw){ var pts = []; for (var i = 0; i < 24; i++){ var a = i / 24 * 6.2832; pts.push([x + r * Math.cos(a), y + r * Math.sin(a), z]); } return polyW(pts, fill, stroke, lw); }

    /* ---------- décors (générés une fois, graine fixe) ---------- */
    var seed = 3; function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function ring(nn, r0, r1){ var out = []; for (var i = 0; i < nn; i++){ var a = rnd() * 6.2832, rr = r0 + (r1 - r0) * Math.sqrt(rnd()); out.push([Math.cos(a) * rr, Math.sin(a) * rr, rnd(), rnd()]); } return out.filter(function(p){ return !(p[0] > -5.2 && p[0] < 4.2 && Math.abs(p[1]) < 2.6); }); }
    var DEC = {
      craters:ring(26, 3, 34), specks:ring(260, 2, 26), mrocks:ring(42, 3.5, 34), vslabs:ring(30, 2, 30), trees:(function(){ var o = []; for (var i = 0; i < 10; i++) o.push([-24 + 48 * rnd(), 9 + 20 * rnd(), rnd(), rnd()]); o.push([-12, -6, 0.6, 0.2], [14, -3, 0.3, 0.8]); return o; })(), bush:ring(16, 9, 26),
      stars:(function(){ var o = []; for (var i = 0; i < 160; i++){ var az = rnd() * 6.2832, el = Math.asin(rnd()) ; o.push([Math.cos(az) * Math.cos(el), Math.sin(az) * Math.cos(el), Math.sin(el), 0.5 + rnd()]); } return o; })(),
      puffs:(function(){ var o = []; for (var i = 0; i < 16; i++){ var az = rnd() * 6.2832; o.push([az, 0.05 + rnd() * 0.22, 0.6 + rnd()]); } return o; })(),
      jcl:(function(){ var o = []; for (var i = 0; i < 26; i++){ var az = rnd() * 6.2832, rr = 14 + rnd() * 40; o.push([Math.cos(az) * rr, Math.sin(az) * rr, -6 - rnd() * 22, 2 + rnd() * 4]); } return o; })()
    };
    function sky(as){
      var R = V.R, hy = Math.max(R.y, Math.min(R.y + R.h, V.hor));
      ctx.fillStyle = lin(ctx, 0, R.y, 0, Math.max(hy, R.y + 1), [[0, as.sky[0]], [1, as.sky[1]]]); ctx.fillRect(R.x, R.y, R.w, hy - R.y + 1);
      function dirP(az, el){ return pj([V.C[0] + Math.cos(az) * Math.cos(el) * 900, V.C[1] + Math.sin(az) * Math.cos(el) * 900, V.C[2] + Math.sin(el) * 900]); }
      if (as.id === "lune"){
        ctx.fillStyle = "rgba(255,255,255,.85)";
        DEC.stars.forEach(function(s){ var p = pj([V.C[0] + s[0] * 900, V.C[1] + s[1] * 900, V.C[2] + s[2] * 900]); if (p && p[1] < V.hor - 2) ctx.fillRect(p[0], p[1], s[3], s[3]); });
        var e = dirP(1.72, 0.13); if (e && e[1] < V.hor){
          var er = Math.max(11, V.F * 0.03), g = ctx.createRadialGradient(e[0] - er * 0.4, e[1] - er * 0.4, 1, e[0], e[1], er);
          g.addColorStop(0, "#cfe8ff"); g.addColorStop(0.5, "#2f73c9"); g.addColorStop(1, "#0d2a55");
          SD.glow({ctx:ctx}, e[0], e[1], er * 2.4, "#6aa7ff", 0.28); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(e[0], e[1], er, 0, 6.2832); ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.beginPath(); ctx.ellipse(e[0] - er * 0.2, e[1] - er * 0.3, er * 0.5, er * 0.15, 0.3, 0, 6.2832); ctx.fill();
          ctx.fillStyle = "rgba(80,165,95,.85)"; ctx.beginPath(); ctx.ellipse(e[0] + er * 0.2, e[1] + er * 0.2, er * 0.32, er * 0.22, -0.4, 0, 6.2832); ctx.fill();
          ctx.fillStyle = "rgba(0,0,0,.6)"; ctx.beginPath(); ctx.arc(e[0] + er * 0.38, e[1], er * 1.02, -1.45, 1.45); ctx.closePath(); ctx.fill();
        }
      }
      if (as.id === "terre" || as.id === "jupiter"){
        DEC.puffs.forEach(function(q, i){ var p = dirP(q[0], q[1] * (as.id === "jupiter" ? 0.6 : 1)); if (!p || p[1] > V.hor - 4) return; var s = q[2] * V.F * 0.05;
          ctx.fillStyle = as.id === "jupiter" ? "rgba(250,240,222,.7)" : "rgba(255,255,255,.82)";
          [[0, 0, 1], [0.9, -0.25, 0.8], [-0.85, -0.1, 0.7], [0.3, -0.5, 0.75]].forEach(function(b){ ctx.beginPath(); ctx.ellipse(p[0] + b[0] * s, p[1] + b[1] * s, s * b[2], s * b[2] * 0.62, 0, 0, 6.2832); ctx.fill(); }); });
      }
      if (as.id === "mars"){ var sn = dirP(1.75, 0.16); if (sn && sn[1] < V.hor){ SD.glow({ctx:ctx}, sn[0], sn[1], V.F * 0.07, "#fff4e0", 0.55); ctx.fillStyle = "#fffaf0"; ctx.beginPath(); ctx.arc(sn[0], sn[1], V.F * 0.009, 0, 6.2832); ctx.fill(); } }
    }
    function ground(as){
      var R = V.R, hy = Math.max(R.y, Math.min(R.y + R.h, V.hor));
      if (hy < R.y + R.h){
        ctx.fillStyle = lin(ctx, 0, hy, 0, R.y + R.h, as.id === "jupiter" ? [[0, "#efe0c4"], [0.3, "#d9b98a"], [1, "#b98a5c"]] : [[0, as.fog || as.gr[1]], [0.12, as.gr[1]], [1, as.gr[0]]]);
        ctx.fillRect(R.x, hy, R.w, R.y + R.h - hy);
      }
      var i;
      /* relief lointain (dessiné sur le sol, avant les détails) */
      if (as.id !== "jupiter"){
        var fwd = Math.atan2(-V.e[1], -V.e[0]), top_ = [], bot = [], Rm = 140;
        for (var a = fwd - 1.1; a <= fwd + 1.1; a += 0.02){
          var hgt = as.id === "lune" ? 9 + 5 * Math.sin(a * 3) + 3 * Math.sin(a * 7.3) : as.id === "mars" ? (Math.sin(a * 2.3) > 0.15 ? 19 + 2 * Math.sin(a * 13) : 6 + 3 * Math.sin(a * 5)) : as.id === "venus" ? 9 + 4 * Math.sin(a * 4 + 1) : 9 + 5 * Math.sin(a * 3 + 2) + 2 * Math.sin(a * 9);
          var pt = pj([V.C[0] + Math.cos(a) * Rm, V.C[1] + Math.sin(a) * Rm, hgt]), pb = pj([V.C[0] + Math.cos(a) * Rm, V.C[1] + Math.sin(a) * Rm, 0]);
          if (pt && pb){ top_.push(pt); bot.push(pb); }
        }
        if (top_.length > 2){
          var mc = as.id === "lune" ? "#6f727a" : as.id === "mars" ? "#c58a5f" : as.id === "venus" ? "#c99a52" : "#8fb59b";
          path(top_.concat(bot.reverse())); ctx.fillStyle = lin(ctx, 0, V.hor - V.F * 0.1, 0, V.hor + V.F * 0.06, [[0, shd(mc, 0.1)], [1, shd(mc, -0.15)]]); ctx.fill();
        }
      }
      if (as.id === "lune"){
        ctx.fillStyle = "rgba(40,42,48,.35)";
        DEC.specks.forEach(function(p){ var s = pj([p[0], p[1], 0]); if (s) ctx.fillRect(s[0], s[1], Math.max(0.8, s[3] * 0.05), Math.max(0.6, s[3] * 0.03)); });
        DEC.craters.forEach(function(p){ var r = 0.5 + p[2] * 2.6; disc(p[0], p[1], 0.01, r * 1.15, "rgba(215,217,222,.45)"); disc(p[0], p[1], 0.02, r, "rgba(38,40,46,.55)"); disc(p[0] + r * 0.2, p[1] + r * 0.22, 0.03, r * 0.74, "rgba(120,123,130,.6)"); });
      }
      if (as.id === "mars"){
        DEC.vslabs.forEach(function(p){ disc(p[0], p[1], 0.01, 1.5 + p[2] * 3, "rgba(120,50,25,.22)"); });
      }
      if (as.id === "venus"){
        DEC.vslabs.forEach(function(p){ var r = 1.2 + p[2] * 2.4, a0 = p[3] * 6.28, pts = []; for (var q = 0; q < 6; q++){ var a = a0 + q * 1.047, rr = r * (0.75 + 0.25 * Math.sin(q * 2.1 + p[2] * 9)); pts.push([p[0] + rr * Math.cos(a), p[1] + rr * Math.sin(a), 0.01]); }
          polyW(pts, fogged(p[2] > 0.5 ? "#9c6a36" : "#7c522a", [p[0], p[1], 0], as), fogged("#5a3a1c", [p[0], p[1], 0], as), 1); });
      }
      if (as.id === "terre"){
        for (i = -10; i < 10; i++){ var x0 = i * 2.4; polyW([[x0, -30, 0], [x0 + 1.2, -30, 0], [x0 + 1.2, 30, 0], [x0, 30, 0]], "rgba(255,255,255,.07)"); }
        polyW([[-4.6, -2.2, 0.01], [3.6, -2.2, 0.01], [3.6, 2.2, 0.01], [-4.6, 2.2, 0.01]], "#c9c2b4", "rgba(80,70,60,.35)", 1);
        for (i = -4; i < 4; i++) polyW([[i * 1.0 + 0.0, -2.2, 0.02], [i * 1.0 + 0.04, -2.2, 0.02], [i * 1.0 + 0.04, 2.2, 0.02], [i * 1.0, 2.2, 0.02]], "rgba(90,80,70,.25)");
      }
      if (as.id === "jupiter"){
        /* mer de nuages loin en dessous de la station */
        for (i = -6; i < 6; i++){ var y0 = i * 22; polyW([[-400, y0, -60], [400, y0, -60], [400, y0 + 11, -60], [-400, y0 + 11, -60]], i % 2 ? "rgba(185,120,70,.35)" : "rgba(255,245,225,.35)"); }
        DEC.jcl.forEach(function(p){ var s = pj(p); if (!s) return; var rr = p[3] * s[3]; ctx.fillStyle = "rgba(250,238,215,.75)"; ctx.beginPath(); ctx.ellipse(s[0], s[1], rr * 1.4, rr * 0.6, 0, 0, 6.2832); ctx.fill(); });
        /* pont inférieur de la station (le « sol ») */
        box(-6.5, 5.5, -4, 4, -0.5, 0, "#7d8794");
        polyW([[-6.5, -4, 0.005], [5.5, -4, 0.005], [5.5, 4, 0.005], [-6.5, 4, 0.005]], null, "rgba(40,50,60,.35)", 1);
        for (i = -6; i <= 5; i++) polyW([[i, -4, 0.01], [i + 0.03, -4, 0.01], [i + 0.03, 4, 0.01], [i, 4, 0.01]], "rgba(40,50,60,.25)");
        ctx.fillStyle = "#f4c542"; [[-6.5, -4], [5.5, -4], [5.5, 4], [-6.5, 4]].forEach(function(q){ var s = pj([q[0], q[1], 0.02]); if (s){ ctx.beginPath(); ctx.arc(s[0], s[1], Math.max(1.5, s[3] * 0.08), 0, 6.2832); ctx.fill(); } });
      }
    }
    /* éléments debout du décor (rochers, arbres…) : renvoie [{d, fn}] pour le tri en profondeur */
    function standing(as){
      var L = [];
      function rock(p, r, col){ L.push({d:dist([p[0], p[1], 0]), fn:function(){ disc(p[0] + r * 0.5, p[1] + r * 0.6, 0.02, r * 1.1, "rgba(0,0,0,.25)"); var s = pj([p[0], p[1], r * 0.45]); if (!s) return; var rp = r * s[3], g = ctx.createRadialGradient(s[0] - rp * 0.4, s[1] - rp * 0.5, rp * 0.1, s[0], s[1], rp * 1.1); var cc = fogged(col, [p[0], p[1], 0], as); g.addColorStop(0, shd(cc, 0.35)); g.addColorStop(1, shd(cc, -0.45)); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(s[0], s[1], rp * 1.15, rp * 0.75, 0, 0, 6.2832); ctx.fill(); }}); }
      if (as.id === "lune") DEC.mrocks.slice(0, 14).forEach(function(p){ rock(p, 0.15 + p[2] * 0.45, "#8a8d94"); });
      if (as.id === "mars") DEC.mrocks.forEach(function(p){ rock(p, 0.15 + p[2] * 0.7, "#8e4325"); });
      if (as.id === "venus") DEC.mrocks.slice(0, 10).forEach(function(p){ rock(p, 0.2 + p[2] * 0.4, "#6e4824"); });
      if (as.id === "terre"){
        DEC.trees.forEach(function(p){ var hh = 2.6 + p[2] * 2.5; L.push({d:dist([p[0], p[1], 0]), fn:function(){
          disc(p[0] + hh * 0.45, p[1] + hh * 0.55, 0.02, 1.4, "rgba(20,60,20,.22)");
          rod([p[0], p[1], 0], [p[0], p[1], hh * 0.6], 0.16, fogged("#6b4a2b", p, as));
          [[0, 0, 0.95, 1.25], [0.5, 0.2, 0.75, 0.9], [-0.45, -0.1, 0.8, 0.9], [0.1, -0.15, 1.35, 0.85]].forEach(function(b){ sphere([p[0] + b[0], p[1] + b[1], hh * 0.6 + b[2]], b[3], fogged(p[3] > 0.5 ? "#3f8f3a" : "#4c9a42", p, as)); });
        }}); });
        DEC.bush.forEach(function(p){ rock(p, 0.35 + p[2] * 0.35, "#4f9a45"); });
      }
      if (as.id === "jupiter"){
        /* garde-corps de la station */
        [[-6.5, -4, 5.5, -4], [5.5, -4, 5.5, 4], [5.5, 4, -6.5, 4], [-6.5, 4, -6.5, -4]].forEach(function(q){
          L.push({d:dist([(q[0] + q[2]) / 2, (q[1] + q[3]) / 2, 0.5]), fn:function(){
            rod([q[0], q[1], 1.1], [q[2], q[3], 1.1], 0.05, "#c9ced6");
            for (var u = 0; u <= 1.001; u += 0.25) rod([q[0] + (q[2] - q[0]) * u, q[1] + (q[3] - q[1]) * u, 0], [q[0] + (q[2] - q[0]) * u, q[1] + (q[3] - q[1]) * u, 1.1], 0.05, "#aab2bd");
          }});
        });
      }
      return L;
    }
    /* tour de largage, règle graduée et corps */
    function tower(as, L, Hm){
      var tx = -3.75, half = 0.5, col = as.id === "jupiter" ? "#d5dbe3" : "#c0392b", legs = [[tx - half, -half], [tx + half, -half], [tx + half, half], [tx - half, half]];
      legs.forEach(function(q, i){ L.push({d:dist([q[0], q[1], HT / 2]), fn:function(){ rod([q[0], q[1], 0], [q[0], q[1], HT], 0.08, col); }}); });
      /* croisillons sur chaque face */
      [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(function(f){
        var a = legs[f[0]], b = legs[f[1]];
        L.push({d:dist([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, HT / 2]) + 0.01, fn:function(){
          for (var z = 0; z < HT - 0.1; z += 2){ rod([a[0], a[1], z], [b[0], b[1], z + 2], 0.035, "#e4e7ec"); rod([a[0], a[1], z + 2], [b[0], b[1], z + 2], 0.035, "#e4e7ec"); }
        }});
      });
      /* plateforme et électroaimants */
      L.push({d:dist([-1, 0, HT + 0.15]), fn:function(){
        box(-4.55, 2.9, -0.75, 0.75, HT, HT + 0.28, "#9aa5b3");
        rod([-4.55, -0.75, HT + 0.9], [2.9, -0.75, HT + 0.9], 0.03, "#f4c542"); rod([-4.55, 0.75, HT + 0.9], [2.9, 0.75, HT + 0.9], 0.03, "#f4c542");
        [-4.55, -0.8, 2.9].forEach(function(x){ rod([x, -0.75, HT + 0.28], [x, -0.75, HT + 0.9], 0.03, "#f4c542"); rod([x, 0.75, HT + 0.28], [x, 0.75, HT + 0.9], 0.03, "#f4c542"); });
        BK.forEach(function(b){ var x = BD[b].x; box(x - 0.22, x + 0.22, -0.22, 0.22, HT - 0.32, HT, "#39424f");
          var s = pj([x + 0.24, -0.23, HT - 0.16]); if (s){ ctx.fillStyle = st.t < 0 ? "#e5483a" : "#2fbf71"; ctx.beginPath(); ctx.arc(s[0], s[1], Math.max(1.6, s[3] * 0.06), 0, 6.2832); ctx.fill(); } });
      }});
      /* règle rouge et blanche : 0 au sol, h au niveau du bas des corps lâchés */
      var rx = 3.5, ry = 0.9, step = P4.nice(Hm / 6), n = Math.round(Hm / step);
      L.push({d:dist([rx, ry, ZREL / 2]), fn:function(){
        for (var j = 0; j < Math.ceil(Hm / step); j++){ var z0 = j * step / Hm * ZREL, z1 = Math.min(ZREL, (j + 1) * step / Hm * ZREL); box(rx - 0.09, rx + 0.09, ry - 0.09, ry + 0.09, z0, z1, j % 2 ? "#f4f4f4" : "#d23b2a"); }
        LY.rg = function(){ ctx.save(); ctx.font = "800 13px Mulish, system-ui, sans-serif"; ctx.textBaseline = "middle"; ctx.textAlign = "left";
        for (var j2 = 0; j2 <= n; j2++){ var v = j2 * step; if (v > Hm + 1e-9) break; var p = pj([rx + 0.12, ry, v / Hm * ZREL]); if (!p) continue;
          var tl = fx(v, step < 1 ? 1 : 0) + (j2 === n || v + step > Hm + 1e-9 ? " m" : ""), tw = ctx.measureText(tl).width, lft = p[0] + tw + 14 > V.R.x + V.R.w - 12;
          var bx = lft ? p[0] - 0.24 * p[3] - tw - 9 : p[0] + 3;
          ctx.fillStyle = "rgba(255,255,255,.88)"; PX.rr(ctx, bx, p[1] - 8.5, tw + 6, 17, 4); ctx.fill(); ctx.fillStyle = INK; ctx.fillText(tl, bx + 3, p[1]); }
        ctx.restore(); };
      }});
    }
    /* un corps : (x, zb) = position du bas ; s = facteur de taille (masse) */
    function bodyDraw(id, zb, s, sel){
      var b = BD[id], x = b.x, out;
      if (id === "marteau"){
        var hl = 1.8 * s, hw = 0.5 * s, hz = 0.36 * s;
        rod([x, 0, zb + hz], [x, 0, zb + hl], 0.09 * s, "#b07a45");
        box(x - hw, x + hw, -0.14 * s, 0.14 * s, zb, zb + hz, "#8d99a8");
        out = pj([x, 0, zb + hl * 0.5]); if (out) out.hz = hl;
      } else {
        var r = b.r0 * s, sp = sphere([x, 0, zb + r], r, b.col, id === "bille");
        if (id === "boule" && sp){
          var cen = [x, 0, zb + r], vc = [V.C[0] - cen[0], V.C[1] - cen[1], V.C[2] - cen[2]], vn = Math.hypot(vc[0], vc[1], vc[2]);
          [[-0.35, -0.75, 0.55], [0.0, -0.8, 0.6], [-0.2, -0.95, 0.25]].forEach(function(d){ var dn = Math.hypot(d[0], d[1], d[2]), n = [d[0] / dn, d[1] / dn, d[2] / dn], fc = (n[0] * vc[0] + n[1] * vc[1] + n[2] * vc[2]) / vn; if (fc < 0.15) return;
            var hp = pj([cen[0] + n[0] * r, cen[1] + n[1] * r, cen[2] + n[2] * r]); if (!hp) return; ctx.fillStyle = "#070b1c"; ctx.beginPath(); ctx.ellipse(hp[0], hp[1], r * 0.15 * hp[3], r * 0.15 * hp[3] * Math.max(0.3, fc), 0, 0, 6.2832); ctx.fill(); });
        }
        out = sp; if (out) out.hz = 2 * r;
      }
      return out;
    }
    function tf(as, Hm){ return Math.sqrt(2 * Hm / as.g); }
    /* titre posé sur le ciel, avec un voile sombre */
    function titre(W, big, small, al){ var mob = W < 420, s = mob ? 25 : 29, ss = mob ? 15 : 16.5, P = typeof big === "string" ? [[big]] : big; while (s > 17 && D.segW(ctx, P, s, 900) > W - 32) s -= 0.5; ctx.save(); ctx.globalAlpha = al; ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 8; D.seg(ctx, P.map(function(p){ return [p[0], p[1] || "#ffffff"]; }), W / 2, 33, s, "center", 900); if (small) D.fit(ctx, small, W / 2, 62, W - 30, {s:ss, w:700, c:"#eaf1fb"}); ctx.restore(); }
    /* ---------- carte : cinq astres à toucher, puis v(t) ---------- */
    function carte(W, Hm, cur, Tn){ var x = 14, y = 408, w = W - 28, mob = W < 420, i, g = 6, cw = (w - 20 - 4 * g) / 5, t1 = tf(cur, Hm); D.card(ctx, x, y, w, H - y - 14, 14); LY.chips = [];
      AS.forEach(function(a, j){ var X = x + 10 + j * (cw + g), Y = y + 10, on = a.id === cur.id, su = st.tested[a.id], tt = on && Tn < t1 ? D.fx(Math.max(0, Tn), 2) + " s" : su ? D.fx(tf(a, Hm), 2) + " s" : "?", cl = D.nt(ctx, a.col), dk = D.dk(ctx); LY.chips.push([X, Y, X + cw, Y + 46, a.id]);
        D.raw(ctx, function(){ D.rr(ctx, X, Y, cw, 46, 9); ctx.fillStyle = on ? D.rgba(cl, dk ? 0.28 : 0.15) : dk ? "rgba(150,180,230,.07)" : "#f2f5f9"; ctx.fill(); if (on){ ctx.strokeStyle = cl; ctx.lineWidth = 2; ctx.stroke(); } });
        D.T(ctx, a.n, X + cw / 2, Y + 15, {s:mob ? 13 : 14, w:800, c:on ? D.INK : D.MUT}); D.T(ctx, tt, X + cw / 2, Y + 33, {s:mob ? 14 : 15.5, w:800, c:su || on ? a.col : D.MUT}); });
      var xm = tf(A("lune"), Hm) * 1.1, ym = Math.sqrt(2 * 24.79 * Hm) * 1.12, sx = D.nice(xm / 7), sy = D.nice(ym / 4), xt = [], yt = []; for (i = 0; i <= xm + 1e-9; i += sx) xt.push([i, D.nz(i, 1)]); for (i = 0; i <= ym + 1e-9; i += sy) yt.push([i, D.nz(i, 0)]);
      var p = D.plot(ctx, {L:x + 42, R:x + w - 18, T:y + 88, B:H - 48, x0:0, x1:xm, y0:0, y1:ym, xt:xt, yt:yt}), lab = []; D.T(ctx, "vitesse (m/s)", x + 12, y + 72, {s:13, w:700, c:D.MUT, a:"left"}); D.T(ctx, "temps (s)", p.R, p.B + 24, {s:13, w:700, c:D.MUT, a:"right"});
      AS.forEach(function(a){ var on = a.id === cur.id, te = tf(a, Hm), tt = on && !(demo.on && demo.t >= 19) ? D.clamp(Tn, 0, te) : te; if (!on && !st.tested[a.id] || tt <= 0) return; D.line(ctx, [[p.X(0), p.Y(0)], [p.X(tt), p.Y(a.g * tt)]], a.col, on ? 3.6 : 2.4); lab.push([a, p.X(tt), p.Y(a.g * tt), on, D.fx(a.g * tt, 1)]); });
      lab.forEach(function(l){ if (l[3]) D.dot(ctx, l[1], l[2], l[0].col, 5.5); else D.disc(ctx, l[1], l[2], 4, l[0].col); });
      /* noms : d'abord l'astre choisi, puis les autres là où il reste de la place */
      var pris = []; lab.sort(function(q, r){ return r[3] - q[3]; }).forEach(function(l){ var s = l[0].n + (l[3] && !(demo.on && demo.t >= 19) ? " : " + l[4] + " m/s" : ""), wl = D.tw(ctx, s, 13.5, 800), yy = Math.min(l[2], p.B - 9), C = [[l[1] + 11, yy], [Math.min(l[1] + 4, p.R + 4) - wl, l[2] - 15], [Math.max(l[1] - wl / 2, p.L + 4), l[2] - 16]], i, b; for (i = 0; i < 3; i++){ b = [C[i][0], C[i][1] - 8, C[i][0] + wl, C[i][1] + 8]; if (b[2] > p.R + 8 || b[0] < p.L + 2 || b[1] < p.T - 14 || pris.some(function(z){ return b[0] < z[2] + 4 && b[2] > z[0] - 4 && b[1] < z[3] && b[3] > z[1]; })) continue; pris.push(b); D.T(ctx, s, b[0], C[i][1], {s:13.5, w:800, c:l[0].col, a:"left", halo:true}); break; } }); }

    /* ---------- gestes : tourner, toucher un corps, toucher un astre ---------- */
    c.cv.style.touchAction = "pan-y";
    function bodyAt(p){ var best = null, bd = 1e9; (LY.bodies || []).forEach(function(b){ var d = Math.hypot(p.x - b.x, p.y - b.y); if (d < Math.max(24, b.r + 8) && d < bd){ best = b.id; bd = d; } }); return best; }
    function chipAt(p){ var r = null; (LY.chips || []).forEach(function(q){ if (D.inBox(q, p, 3)) r = q[4]; }); return r; }
    c.pointer(function(type, q){ var p = VU.pt(q), ch = chipAt(p);
      if (type === "move"){ c.cv.style.cursor = ch || bodyAt(p) ? "pointer" : p.y < 404 ? "grab" : "default"; return; }
      if (type === "down"){ if (ch){ demo.stop(); pick(ch); return; } cam.drag = p.y < 404 ? [p.x, p.y] : null; cam.moved = 0; }
      if (type === "drag" && cam.drag){ var dx = p.x - cam.drag[0], dy = p.y - cam.drag[1]; cam.moved += Math.abs(dx) + Math.abs(dy); if (cam.moved > 4){ cam.auto = false; cam.fait = true; cam.yaw -= dx * 0.009; cam.pitch = D.clamp(cam.pitch + dy * 0.006, 0.03, 0.6); } cam.drag = [p.x, p.y]; }
      if (type === "up"){ if (cam.drag && cam.moved <= 4){ var b = bodyAt(p); if (b){ demo.stop(); body(b); } } cam.drag = null; } });

    function scene(W, as, Hm, t1, T){ var Tn = Math.max(0, T), R = {x:-VU.ox, y:0, w:c.W / VU.sc, h:H};
      camSet(R); sky(as); ground(as);
      /* ombres au sol, à l'opposé de la lumière */
      var ox = -LS[0] / LS[2], oy = -LS[1] / LS[2], zG = 0.03;
      [[-0.5, 0.18], [0.5, 0.10]].forEach(function(q){ polyW([[-4.25, q[0], zG], [-3.25, q[0], zG], [-3.25 + ox * HT, q[0] + oy * HT, zG], [-4.25 + ox * HT, q[0] + oy * HT, zG]], "rgba(0,0,0," + q[1] + ")"); });
      polyW([[-4.55 + ox * HT, -0.75 + oy * HT, zG], [2.9 + ox * HT, -0.75 + oy * HT, zG], [2.9 + ox * HT, 0.75 + oy * HT, zG], [-4.55 + ox * HT, 0.75 + oy * HT, zG]], "rgba(0,0,0,.16)");
      var zb = ZREL * (1 - Math.min(1, 0.5 * as.g * Tn * Tn / Hm)), v = T < 0 || T >= t1 ? 0 : as.g * Tn, im = D.clamp((T - t1) / 0.55, 0, 1);
      BK.forEach(function(id){ var s = taille(id), r = id === "marteau" ? 0.42 * s : BD[id].r0 * s, zc = zb + r; disc(BD[id].x + ox * zc, oy * zc, zG + 0.01, r * (1 + 0.15 * zc / ZREL), "rgba(0,0,0," + (0.34 - 0.2 * zb / ZREL) + ")"); if (id === st.sel && !demo.on) disc(BD[id].x, 0, zG + 0.02, r + 0.35, null, "rgba(255,215,94,.95)", 2.2);
        if (T > t1 && im < 1) disc(BD[id].x, 0, zG + 0.02, r * (1 + 1.3 * im), null, "rgba(255,255,255," + 0.7 * (1 - im) + ")", 2.5); });
      var L = standing(as); tower(as, L, Hm); LY.bodies = [];
      BK.forEach(function(id){ var s = taille(id); L.push({d:dist([BD[id].x, 0, zb + 0.5]) - 0.3, fn:function(){
        var top = id === "marteau" ? zb + 1.8 * s : zb + 2 * BD[id].r0 * s, r = id === "marteau" ? 0.16 * s : BD[id].r0 * s * 0.8;
        if (T < 0 && top < HT - 0.34) rod([BD[id].x, 0, top], [BD[id].x, 0, HT - 0.32], 0.03, "#4b5563");
        /* traînée : sa longueur suit la vitesse */
        if (v > 0){ var l = Math.min(ZREL - zb, v * 0.35 * ZREL / Hm), a = pj([BD[id].x, 0, top - r * 0.6]), b = pj([BD[id].x, 0, top + l]); if (a && b && a[1] - b[1] > 2){ var w = r * a[3]; ctx.fillStyle = D.lin(ctx, 0, a[1], 0, b[1], [[0, "rgba(255,255,255,.42)"], [1, "rgba(255,255,255,0)"]]); ctx.fillRect(a[0] - w, b[1], 2 * w, a[1] - b[1]); } }
        var o = bodyDraw(id, zb, s, id === st.sel); if (o) LY.bodies.push({id:id, x:o[0], y:o[1], r:o.hz * o[3] / 2}); }}); });
      L.sort(function(p, q){ return q.d - p.d; }).forEach(function(it){ it.fn(); }); LY.rg();
      ctx.fillStyle = D.lin(ctx, 0, 0, 0, 104, [[0, "rgba(6,14,30,.62)"], [0.6, "rgba(6,14,30,.34)"], [1, "rgba(6,14,30,0)"]]); ctx.fillRect(R.x, 0, R.w, 104); }

    function render(){ ctx = c.ctx; var W = VU.begin(), on = demo.on, t = demo.t, as = A(st.astre), Hm = +h.value, t1 = tf(as, Hm), T = st.t, su = !!st.tested[as.id], ti = D.titre(t, TI), nb = D.fx(t1, 2) + " s";
      D.raw(ctx, function(){ scene(W, as, Hm, t1, T);
        if (on) titre(W, ti[1], ti[2], D.u(t, ti[0], ti[0] + 0.3)); else titre(W, su ? [[(as.id === "lune" ? "Sur la Lune : " : "Sur " + as.n + " : ")], [nb, GO]] : [[as.n + " : g = "], [fx(as.g, 2) + " m/s²", GO]], ["trois corps lâchés de " + fx(Hm, 0) + " m, sans air"], 1);
        /* corps choisi : masse et poids */
        var b = !on && LY.bodies.filter(function(z){ return z.id === st.sel; })[0]; if (b){ var s = BD[st.sel].c + " · " + D.nz(mass[st.sel], 1) + " kg · P = " + fx(mass[st.sel] * as.g, 1) + " N"; D.tag(ctx, s, 14, 388, {s:14, bg:"#13233a", a:"left"}); }
        if (on && !cam.fait && !SFA.studio){ var hz = "↻ glisse pour tourner"; D.T(ctx, hz, 16, 394, {s:12.5, w:800, a:"left", c:"#ffffff", halo:"rgba(10,18,34,.55)", hw:3.5}); } });
      carte(W, Hm, as, T); VU.end();
      /* cases et note */
      var m = mass[st.sel], ar = st.sel === "marteau" ? "le marteau" : st.sel === "bille" ? "la bille" : "la boule", vt = Math.sqrt(2 * m * as.g / Math.max(1e-9, as.rho * cxs(st.sel, m))), ta = as.rho > 0 ? tAir(vt, as.g, Hm) : t1, dp = (ta / t1 - 1) * 100;
      roL[3].textContent = "Poids " + (st.sel === "marteau" ? "du marteau" : "de la " + BD[st.sel].c); ro.set(0, fx(as.g, 2) + " m/s²"); ro.set(1, su ? nb : "?"); ro.set(2, su ? fx(as.g * t1, 1) + " m/s" : "?"); ro.set(3, fx(m * as.g, 1) + " N");
      var tw = "Poids " + (st.sel === "marteau" ? "du marteau" : "de la " + BD[st.sel].c) + " : P = m·g = " + fx(m, 1) + " × " + fx(as.g, 2) + D.sg(m * as.g, 1) + fx(m * as.g, 1) + " N. Sa masse, " + fx(m, 1) + " kg, est la même partout.";
      if (su) tw += as.id === "lune" ? " La Lune n'a pas d'atmosphère : ici, la chute libre est exacte."
        : as.id === "venus" ? " Attention : l'atmosphère de Vénus est environ 50 fois plus dense que l'air sur Terre. En réalité, " + ar + " mettrait " + fx(ta, 2) + " s au lieu de " + fx(t1, 2) + " s : on a retiré l'air pour ne voir que l'effet de g."
        : as.id === "jupiter" ? " Jupiter n'a pas de sol : on imagine une plate-forme au niveau des nuages, là où la pression vaut 1 bar. L'air y allongerait la chute de " + ar + " de " + (dp < 0.01 ? "moins de 0,01" : fx(dp, 2)) + " % seulement."
        : (as.id === "mars" ? " L'air de Mars est environ 80 fois moins dense que sur Terre" : " Sur Terre, il y a de l'air") + " : il allongerait la chute de " + ar + " de " + (dp < 0.01 ? "moins de 0,01" : fx(dp, dp < 0.1 ? 2 : 1)) + " %, on le néglige.";
      nt(tw, as.id === "venus" && su ? "warn" : ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var as = A(st.astre), t1 = tf(as, +h.value); st.t += dt; if (st.t >= t1) st.tested[as.id] = true; if (st.t > t1 + AFTER) st.t = -HOLD; } if (cam.auto){ cam.tt += dt; cam.yaw = 0.42 + 0.3 * Math.sin(cam.tt * 0.23); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c03-astres> */

/* =====================  Le parachutiste et la vitesse limite  ===================== */
/* ---------- physique du saut complet (modèle vertical) ---------- */
var PJ_RHO = 1.2, PJ_DT = 0.01, PJ_TD = 3, PJ_TPOS = 1, PJ_SPLAT = 0.52, PJ_STETE = 0.2, PJ_INTRO = 1.6;
/* surface efficace en chute libre : S0 au départ ; chaque changement de position {t, S, from} se fait en PJ_TPOS s */
function pjSfree(S0, ev, t){
  for (var i = ev.length - 1; i >= 0; i--) if (t >= ev[i].t) return ev[i].from + (ev[i].S - ev[i].from) * Math.min(1, (t - ev[i].t) / PJ_TPOS);
  return S0;
}
/* Saut complet. Axe vertical orienté vers le bas pour v et a : dv/dt = g − ρ·S(t)·v²/(2m) ; dh/dt = −v.
   RK4, pas de 0,01 s. Ouverture quand h ≤ Hopen (ou dès t ≥ tMan) : S passe de S(t_ouv) à Sc en PJ_TD s, selon (τ/TD)³
   (extraction du sac et des suspentes, puis gonflage de la voile). */
function pjJump(o){
  var ev = o.ev || [], m = o.m, tO = null, S1 = 0, iO = 0;
  function S(t){ if (tO === null || t < tO) return pjSfree(o.Sff, ev, t); var x = (t - tO) / PJ_TD; return x >= 1 ? o.Sc : S1 + (o.Sc - S1) * x * x * x; }
  function acc(t, v){ return G - PJ_RHO * S(t) * v * v / (2 * m); }
  var T = [], Hh = [], V = [], A = [], SS = [], n = 0, t = 0, h = o.H0, v = 0, amin = 0, tMin = 0;
  for (;;){
    if (tO === null && (h <= o.Hopen || (o.tMan != null && t >= o.tMan))){ tO = t; S1 = pjSfree(o.Sff, ev, t); iO = n; }
    var a = acc(t, v);
    T.push(t); Hh.push(h); V.push(v); A.push(a); SS.push(S(t));
    if (tO !== null && a < amin){ amin = a; tMin = t; }
    var k1 = a, k2 = acc(t + PJ_DT / 2, v + PJ_DT / 2 * k1), k3 = acc(t + PJ_DT / 2, v + PJ_DT / 2 * k2), k4 = acc(t + PJ_DT, v + PJ_DT * k3);
    var nv = v + PJ_DT / 6 * (k1 + 2 * k2 + 2 * k3 + k4);
    var nh = h - PJ_DT / 6 * (v + 2 * (v + PJ_DT / 2 * k1) + 2 * (v + PJ_DT / 2 * k2) + (v + PJ_DT * k3));
    if (nh <= 0 || n > 300000){ var f = h / (h - nh), tl = t + f * PJ_DT, vl = v + f * (nv - v); T.push(tl); Hh.push(0); V.push(vl); A.push(acc(tl, vl)); SS.push(S(tl)); break; }
    n++; t = n * PJ_DT; h = nh; v = nv;
  }
  var N = T.length;
  return {T:T, H:Hh, V:V, A:A, S:SS, N:N, m:m, o:o, tOpen:tO, hOpen:Hh[iO], vOpen:V[iO], amin:amin, tMin:tMin, tLand:T[N - 1], vLand:V[N - 1]};
}
/* état interpolé à l'instant t */
function pjAt(J, t){
  var N = J.N;
  if (!(t > 0)) return {t:0, h:J.H[0], v:0, a:J.A[0], S:J.S[0]};
  if (t >= J.tLand) return {t:J.tLand, h:0, v:J.vLand, a:J.A[N - 1], S:J.S[N - 1]};
  var i = Math.min(N - 2, Math.floor(t / PJ_DT)), f = Math.max(0, Math.min(1, (t - J.T[i]) / (J.T[i + 1] - J.T[i])));
  function L(X){ return X[i] + (X[i + 1] - X[i]) * f; }
  return {t:t, h:L(J.H), v:L(J.V), a:L(J.A), S:L(J.S)};
}
function pjVlim(m, S){ return Math.sqrt(2 * m * G / (PJ_RHO * S)); }
window.P4para = {jump:pjJump, at:pjAt, vlim:pjVlim, sfree:pjSfree};

/* ---------- petite 3D faite main : vecteurs, caméra, primitives triées (peintre) ---------- */
function q3a(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
function q3s(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function q3m(a, k){ return [a[0] * k, a[1] * k, a[2] * k]; }
function q3d(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function q3c(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function q3n(a){ var l = Math.sqrt(q3d(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
function q3l(a, b, f){ return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
function pjEase(x){ x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
var PJ_NEAR = 0.25, PJ_LIGHT = q3n([-0.35, 0.85, 0.45]);
function pjCam(C, L, f, cx, cy){ var F = q3n(q3s(L, C)), R = q3n(q3c(F, [0, 1, 0])), U = q3c(R, F); return {C:C, F:F, R:R, U:U, f:f, cx:cx, cy:cy}; }
function pjDepth(cam, p){ return q3d(q3s(p, cam.C), cam.F); }
function pjP(cam, p){ var d = q3s(p, cam.C), z = q3d(d, cam.F); if (z < PJ_NEAR) return null; return {x:cam.cx + cam.f * q3d(d, cam.R) / z, y:cam.cy - cam.f * q3d(d, cam.U) / z, z:z}; }
/* cylindre arrondi (membre, fuselage) entre A et B, rayons rA, rB en mètres */
function pjCap(L, cam, A, B, rA, rB, col, o){
  var dA = pjDepth(cam, A), dB = pjDepth(cam, B);
  if (dA < PJ_NEAR && dB < PJ_NEAR) return;
  if (dA < PJ_NEAR) A = q3l(A, B, (PJ_NEAR + 0.01 - dA) / (dB - dA)); else if (dB < PJ_NEAR) B = q3l(B, A, (PJ_NEAR + 0.01 - dB) / (dA - dB));
  var a = pjP(cam, A), b = pjP(cam, B); if (!a || !b) return;
  L.push({k:"cap", a:a, b:b, ra:cam.f * rA / a.z, rb:cam.f * rB / b.z, col:col, z:(a.z + b.z) / 2 + (o && o.dz || 0), sh:o && o.sh});
}
function pjSph(L, cam, P, r, col, o){ var p = pjP(cam, P); if (!p) return; L.push({k:"sph", p:p, r:cam.f * r / p.z, col:col, z:p.z + (o && o.dz || 0)}); }
/* polygone plan (coupé au plan proche) ; n = normale extérieure (monde) pour l'ombrage */
function pjPoly(L, cam, pts, col, n, o){
  var i, d = pts.map(function(p){ return pjDepth(cam, p); }), out = [], zs = 0;
  for (i = 0; i < pts.length; i++){
    var j = (i + 1) % pts.length, A = pts[i], B = pts[j], da = d[i], db = d[j];
    if (da >= PJ_NEAR) out.push(A);
    if ((da >= PJ_NEAR) !== (db >= PJ_NEAR)) out.push(q3l(A, B, (PJ_NEAR + 0.002 - da) / (db - da)));
  }
  if (out.length < 3) return;
  var sp = out.map(function(p){ var dd = q3s(p, cam.C), z = Math.max(PJ_NEAR, q3d(dd, cam.F)); zs += z; return {x:cam.cx + cam.f * q3d(dd, cam.R) / z, y:cam.cy - cam.f * q3d(dd, cam.U) / z, z:z}; });
  var c = col;
  if (n){ var br = q3d(n, PJ_LIGHT), fc = q3d(n, cam.F) > 0; c = PX.shade(col, Math.max(-0.6, Math.min(0.35, 0.28 * br - 0.08 - (fc ? 0.18 : 0) + (o && o.off || 0)))); }
  L.push({k:"poly", s:sp, col:c, z:zs / sp.length + (o && o.dz || 0), st:o && o.st, a:o && o.a});
}
function pjLine(L, cam, pts, col, w, o){
  var sp = [], zs = 0; for (var i = 0; i < pts.length; i++){ var q = pjP(cam, pts[i]); if (!q) return; sp.push(q); zs += q.z; }
  L.push({k:"line", s:sp, col:col, w:w, z:zs / sp.length + (o && o.dz || 0)});
}
function pjDraw(ctx, L){
  L.sort(function(a, b){ return b.z - a.z; });
  L.forEach(function(q){
    var g, i;
    if (q.k === "cap"){
      var a = q.a, b = q.b, ra = Math.max(0.6, q.ra), rb = Math.max(0.6, q.rb), dx = b.x - a.x, dy = b.y - a.y, len = Math.sqrt(dx * dx + dy * dy);
      ctx.beginPath();
      if (len <= Math.abs(ra - rb) + 0.01){ var rr = Math.max(ra, rb), cc = ra > rb ? a : b; ctx.arc(cc.x, cc.y, rr, 0, 6.2832); dx = 1; dy = 0; len = 1; }
      else {
        var ux = dx / len, uy = dy / len, kk = (ra - rb) / len, s = Math.sqrt(Math.max(0, 1 - kk * kk)), nx = -uy, ny = ux;
        var m1x = kk * ux + s * nx, m1y = kk * uy + s * ny, m2x = kk * ux - s * nx, m2y = kk * uy - s * ny;
        ctx.moveTo(a.x + ra * m1x, a.y + ra * m1y); ctx.lineTo(b.x + rb * m1x, b.y + rb * m1y);
        ctx.arc(b.x, b.y, rb, Math.atan2(m1y, m1x), Math.atan2(m2y, m2x), true);
        ctx.lineTo(a.x + ra * m2x, a.y + ra * m2y);
        ctx.arc(a.x, a.y, ra, Math.atan2(m2y, m2x), Math.atan2(m1y, m1x), true);
      }
      ctx.closePath();
      var nx2 = -dy / len, ny2 = dx / len, R = Math.max(ra, rb); if (nx2 * -0.6 + ny2 * -0.8 < 0){ nx2 = -nx2; ny2 = -ny2; }
      var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      g = ctx.createLinearGradient(mx + nx2 * R, my + ny2 * R, mx - nx2 * R, my - ny2 * R);
      g.addColorStop(0, PX.shade(q.col, 0.32)); g.addColorStop(0.3, q.col); g.addColorStop(1, PX.shade(q.col, q.sh || -0.45));
      ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 0.7; ctx.strokeStyle = "rgba(15,27,45,.28)"; ctx.stroke();
    } else if (q.k === "sph"){
      var p = q.p, r = Math.max(0.6, q.r);
      g = ctx.createRadialGradient(p.x - r * 0.35, p.y - r * 0.42, r * 0.08, p.x, p.y, r * 1.04);
      g.addColorStop(0, PX.shade(q.col, 0.6)); g.addColorStop(0.4, q.col); g.addColorStop(1, PX.shade(q.col, -0.45));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill(); ctx.lineWidth = 0.6; ctx.strokeStyle = "rgba(15,27,45,.25)"; ctx.stroke();
    } else if (q.k === "poly"){
      ctx.beginPath(); ctx.moveTo(q.s[0].x, q.s[0].y); for (i = 1; i < q.s.length; i++) ctx.lineTo(q.s[i].x, q.s[i].y); ctx.closePath();
      if (q.a != null) ctx.globalAlpha = q.a;
      ctx.fillStyle = q.col; ctx.fill(); if (q.st){ ctx.lineWidth = 0.7; ctx.strokeStyle = q.st; ctx.stroke(); }
      ctx.globalAlpha = 1;
    } else {
      ctx.beginPath(); ctx.moveTo(q.s[0].x, q.s[0].y); for (i = 1; i < q.s.length; i++) ctx.lineTo(q.s[i].x, q.s[i].y);
      ctx.lineWidth = q.w; ctx.strokeStyle = q.col; ctx.lineCap = "round"; ctx.stroke();
    }
  });
}

/* ---------- le parachutiste : squelette, poses ---------- */
/* repère du corps : x vers sa droite, y vers la tête, z vers le ventre ; origine au centre de masse */
var PJ_POSE = {
  door:{ua:[0.3, -0.5, 0.81], fa:[0.06, -0.1, 1], th:[0.14, -0.45, 0.88], sh:[0.02, -0.93, -0.36], hp:0.25, tilt:-0.3},
  box:{ua:[0.9, 0.26, -0.34], fa:[0.2, 0.96, -0.2], th:[0.42, -0.88, -0.22], sh:[0.2, -0.22, -0.95], hp:1.05, tilt:-Math.PI / 2},
  head:{ua:[0.96, -0.1, 0.26], fa:[0.72, 0.45, 0.5], th:[0.17, -0.98, 0.06], sh:[0.08, -0.99, -0.04], hp:-0.15, tilt:-Math.PI},
  pull:{ua:[0.55, -0.55, -0.62], fa:[0.05, -0.75, -0.66], uaL:[-0.45, 0.86, -0.24], faL:[-0.1, 0.99, -0.1], th:[0.42, -0.88, -0.22], sh:[0.2, -0.22, -0.95], hp:1.05, tilt:-Math.PI / 2},
  can:{ua:[0.32, 0.93, 0.14], fa:[0.06, 0.98, 0.2], th:[0.15, -0.8, 0.58], sh:[0.05, -0.97, -0.24], hp:-0.25, tilt:0.1},
  flare:{ua:[0.36, -0.7, 0.62], fa:[0.1, -0.32, 0.94], th:[0.09, -0.86, 0.5], sh:[0.03, -0.96, -0.3], hp:-0.1, tilt:0.04},
  stand:{ua:[0.22, -0.96, 0.15], fa:[0.14, -0.72, 0.68], th:[0.1, -0.99, 0.06], sh:[0.06, -0.99, -0.06], hp:0, tilt:0}
};
function pjMix(A, B, w){
  if (w <= 0) return A; if (w >= 1) return B;
  var o = {hp:A.hp + (B.hp - A.hp) * w, tilt:A.tilt + (B.tilt - A.tilt) * w};
  ["ua", "fa", "th", "sh"].forEach(function(k){ o[k] = q3n(q3l(A[k], B[k], w)); });
  ["uaL", "faL"].forEach(function(k){ var a = A[k] || PJ_MIRROR(A[k.slice(0, 2)]), b = B[k] || PJ_MIRROR(B[k.slice(0, 2)]); o[k] = q3n(q3l(a, b, w)); });
  return o;
}
function PJ_MIRROR(v){ return [-v[0], v[1], v[2]]; }
/* corps → monde : debout, l'avant (z) regarde +X, la tête (y) vers +Y, la droite (x) vers +Z ; puis bascule « tilt » autour de Z */
function pjB2W(p, tilt, O){
  var X = p[2], Y = p[1], Z = p[0], c = Math.cos(tilt), s = Math.sin(tilt);
  return [O[0] + X * c - Y * s, O[1] + X * s + Y * c, O[2] + Z];
}
var PJ_SUIT = "#f2b51d", PJ_SUIT2 = "#27365a", PJ_RIG = "#2b3446", PJ_STRAP = "#161b24";
function pjBody(L, cam, P, O, flap){
  var tl = P.tilt, W = function(p){ return pjB2W(p, tl, O); }, i;
  var sh = [[0.19, 0.42, -0.01], [-0.19, 0.42, -0.01]], hip = [[0.095, -0.1, 0], [-0.095, -0.1, 0]];
  var ua = [P.ua, P.uaL || PJ_MIRROR(P.ua)], fa = [P.fa, P.faL || PJ_MIRROR(P.fa)], th = [P.th, PJ_MIRROR(P.th)], sk = [P.sh, PJ_MIRROR(P.sh)];
  /* tronc, cou, tête, casque, lunettes */
  pjCap(L, cam, W([0, -0.1, 0.01]), W([0, 0.36, 0]), 0.15, 0.165, PJ_SUIT);
  var hc = [0, 0.6 + 0.02 * Math.cos(P.hp), -0.02 - 0.05 * Math.sin(P.hp) * 0.4], fd = [0, Math.sin(P.hp), Math.cos(P.hp)];
  pjCap(L, cam, W([0, 0.44, 0]), W(hc), 0.055, 0.05, "#e7b48f");
  var hu = [0, Math.cos(P.hp), -Math.sin(P.hp)];   /* « haut » de la tête */
  pjSph(L, cam, W(q3a(hc, q3a(q3m(fd, -0.025), q3m(hu, 0.015)))), 0.132, "#f6f7f9", {dz:0.01});
  pjSph(L, cam, W(q3a(hc, q3a(q3m(fd, 0.05), q3m(hu, -0.035)))), 0.082, "#e9b48c", {dz:-0.004});
  var gl = q3a(hc, q3a(q3m(fd, 0.1), q3m(hu, 0.02)));
  pjCap(L, cam, W(q3a(gl, [0.075, 0, -0.02])), W(q3a(gl, [-0.075, 0, -0.02])), 0.04, 0.04, "#22345a", {dz:-0.03, sh:-0.1});
  pjCap(L, cam, W(q3a(hc, q3a(q3m(fd, -0.01), q3m(hu, 0.09)))), W(q3a(hc, q3a(q3m(fd, -0.12), q3m(hu, 0.06)))), 0.02, 0.02, "#c0321d", {dz:-0.005});
  /* sac (conteneur) sur le dos : boîte */
  var bc = [0, 0.2, -0.2], bs = [0.165, 0.25, 0.075], bx = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (i = 0; i < 6; i++){
    var ax = i >> 1, sg = i & 1 ? -1 : 1, nb = [0, 0, 0]; nb[ax] = sg;
    var u = bx[(ax + 1) % 3], v = bx[(ax + 2) % 3], ctr = q3a(bc, q3m(nb, bs[ax])), su = bs[(ax + 1) % 3], sv = bs[(ax + 2) % 3];
    var pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function(q){ return W(q3a(ctr, q3a(q3m(u, q[0] * su), q3m(v, q[1] * sv)))); });
    var nw = q3s(W(nb), W([0, 0, 0]));
    if (q3d(nw, cam.F) < 0.05) pjPoly(L, cam, pts, PJ_RIG, nw, {st:"rgba(10,14,22,.5)", dz:i === 5 ? 0.02 : 0});
  }
  pjCap(L, cam, W([0, -0.02, -0.27]), W([0, -0.02, -0.3]), 0.05, 0.04, "#c0321d");   /* poignée de la voile extractrice */
  /* sangles du harnais */
  [1, -1].forEach(function(sx){
    pjLine(L, cam, [W([0.12 * sx, 0.45, -0.13]), W([0.13 * sx, 0.49, 0.06]), W([0.1 * sx, 0.3, 0.165]), W([0.09 * sx, -0.06, 0.155])], PJ_STRAP, Math.max(1.2, cam.f * 0.03 / Math.max(1, pjDepth(cam, O))), {dz:-0.12});
    pjLine(L, cam, [W([0.09 * sx, -0.06, 0.155]), W([0.17 * sx, -0.16, 0.06]), W([0.12 * sx, -0.18, -0.1]), W([0.1 * sx, 0.0, -0.16])], PJ_STRAP, Math.max(1.2, cam.f * 0.03 / Math.max(1, pjDepth(cam, O))), {dz:-0.1});
  });
  pjLine(L, cam, [W([0.1, 0.3, 0.168]), W([-0.1, 0.3, 0.168])], PJ_STRAP, Math.max(1, cam.f * 0.022 / Math.max(1, pjDepth(cam, O))), {dz:-0.14});
  /* bras et jambes (le tissu de la combinaison bat un peu avec le vent : flap) */
  for (i = 0; i < 2; i++){
    var e = q3a(sh[i], q3m(ua[i], 0.29)), w = q3a(e, q3m(fa[i], 0.27)), k = q3a(hip[i], q3m(th[i], 0.43)), an = q3a(k, q3m(sk[i], 0.43));
    var ft = q3n(q3a([0, 0, 1], q3m(sk[i], -q3d([0, 0, 1], sk[i])))), fl = flap * (i ? 1 : -1) * 0.012;
    pjCap(L, cam, W(sh[i]), W(e), 0.068 + fl, 0.058, PJ_SUIT);
    pjCap(L, cam, W(e), W(w), 0.056, 0.045, PJ_SUIT2);
    pjSph(L, cam, W(q3a(w, q3m(fa[i], 0.05))), 0.048, "#1b1f27");
    pjCap(L, cam, W(hip[i]), W(k), 0.092 + fl, 0.07, PJ_SUIT);
    pjCap(L, cam, W(k), W(an), 0.066, 0.05, PJ_SUIT2);
    pjCap(L, cam, W(an), W(q3a(an, q3m(ft, 0.2))), 0.05, 0.045, "#3a3f4a");
  }
}

/* ---------- la voile (aile à caissons) ---------- */
var PJ_CELLS = ["#1f4b9e", "#f3f1ea", "#f2b51d", "#1f4b9e", "#c0321d", "#1f4b9e", "#f2b51d", "#f3f1ea", "#1f4b9e"];
var PJ_CH = [0, 0.08, 0.25, 0.5, 0.75, 1], PJ_TH = [0.55, 0.86, 1, 0.86, 0.5, 0.06];
/* q : gonflage (0 à 1) ; len : longueur des suspentes ; fr : {O, ex, ey, ez} repère de la voile (O = confluence des élévateurs) */
function pjCanopy(L, cam, q, len, fr, lines){
  var nc = PJ_CELLS.length, phi = 0.78 * (0.06 + 0.94 * q), Ra = len, ch = 2.7 * (0.3 + 0.7 * q), tm = 0.4 * q + 0.04, x0 = 0.95 * (0.3 + 0.7 * q);
  function P(s, c, off){ var a = phi * s, r = Ra + off, p = q3a(fr.O, q3a(q3m(fr.ex, x0 - c * ch), q3a(q3m(fr.ey, r * Math.cos(a)), q3m(fr.ez, r * Math.sin(a))))); if (fr.floor != null && p[1] < fr.floor) p[1] = fr.floor; return p; }
  function N(s){ var a = phi * s; return q3a(q3m(fr.ey, Math.cos(a)), q3m(fr.ez, Math.sin(a))); }
  function TH(j, rib){ return tm * PJ_TH[j] * (rib ? 0.84 : 1); }
  var i, j, ribs = [];
  for (i = 0; i <= nc; i++) ribs.push(-1 + 2 * i / nc);
  for (i = 0; i < nc; i++){
    var s0 = ribs[i], s1 = ribs[i + 1], sm = (s0 + s1) / 2, col = PJ_CELLS[i];
    /* dessous */
    pjPoly(L, cam, [P(s0, 0.02, 0.06 * tm), P(s1, 0.02, 0.06 * tm), P(s1, 1, 0), P(s0, 1, 0)], col, q3m(N(sm), -1), {st:"rgba(10,14,22,.25)", off:-0.12});
    /* bouche du caisson (bord d'attaque ouvert) */
    pjPoly(L, cam, [P(s0, 0.02, 0.06 * tm), P(s1, 0.02, 0.06 * tm), P(s1, 0, TH(0, true)), P(sm, 0, TH(0, false)), P(s0, 0, TH(0, true))], "#26170f", null, {dz:0.02});
    /* dessus bombé : deux demi-caissons × 5 tranches de corde */
    for (j = 0; j < PJ_CH.length - 1; j++){
      var c0 = PJ_CH[j], c1 = PJ_CH[j + 1];
      pjPoly(L, cam, [P(s0, c0, TH(j, true)), P(sm, c0, TH(j, false)), P(sm, c1, TH(j + 1, false)), P(s0, c1, TH(j + 1, true))], col, N((s0 + sm) / 2), {st:"rgba(10,14,22,.18)"});
      pjPoly(L, cam, [P(sm, c0, TH(j, false)), P(s1, c0, TH(j, true)), P(s1, c1, TH(j + 1, true)), P(sm, c1, TH(j + 1, false))], col, N((sm + s1) / 2), {st:"rgba(10,14,22,.18)"});
    }
  }
  /* stabilisateurs (côtés) */
  [-1, 1].forEach(function(sd){
    var pts = []; for (j = 0; j < PJ_CH.length; j++) pts.push(P(sd, PJ_CH[j], TH(j, true)));
    for (j = PJ_CH.length - 1; j >= 0; j--) pts.push(P(sd, PJ_CH[j], 0));
    pjPoly(L, cam, pts, "#1f4b9e", q3m(fr.ez, sd), {st:"rgba(10,14,22,.3)"});
  });
  /* suspentes : 4 rangées par nervure, vers les deux élévateurs */
  if (lines){
    var rL = lines[0], rR = lines[1];
    for (i = 0; i <= nc; i++) [0.06, 0.32, 0.58, 0.86].forEach(function(c){
      var a = P(ribs[i], c, 0); lines.out.push([ribs[i] < 0 ? rL : rR, a]);
    });
  }
  return {top:P(0, 0.3, tm), N:N};
}

/* ---------- l'avion (repère : X vers l'avant, Y vers le haut, Z côté porte) ---------- */
function pjPlane(L, cam, O, prop){
  function W(p){ return q3a(O, p); }
  var fz = -0.85, fy = 0.75, white = "#eef1f5";
  pjCap(L, cam, W([-7.2, fy + 0.45, fz]), W([-3.5, fy, fz]), 0.22, 0.86, white);
  pjCap(L, cam, W([-3.5, fy, fz]), W([5.2, fy, fz]), 0.86, 0.86, white);
  pjCap(L, cam, W([5.2, fy, fz]), W([7.8, fy - 0.12, fz]), 0.86, 0.42, white);
  /* bande rouge, porte, hublots (côté porte) */
  pjPoly(L, cam, [W([-5.6, 0.3, -0.12]), W([7.2, 0.3, -0.32]), W([7.2, 0.5, -0.3]), W([-5.6, 0.5, -0.08])], "#c0321d", null, {dz:-0.6});
  pjPoly(L, cam, [W([-0.65, 0.05, 0.0]), W([0.65, 0.05, 0.0]), W([0.65, 1.42, -0.12]), W([-0.65, 1.42, -0.12])], "#1a2232", null, {dz:-0.08, st:"#6b7787"});
  pjPoly(L, cam, [W([-0.65, 0.05, 0.02]), W([0.65, 0.05, 0.02]), W([0.65, 0.05, -0.6]), W([-0.65, 0.05, -0.6])], "#59626f", [0, 1, 0], {dz:-0.06});
  for (var x = -3.4; x < 4.6; x += 1.05) if (x < -1.1 || x > 1.0) pjPoly(L, cam, [W([x, 0.95, -0.16]), W([x + 0.5, 0.95, -0.16]), W([x + 0.5, 1.3, -0.3]), W([x, 1.3, -0.3])], "#2a3a52", null, {dz:-0.65});
  /* aile haute, haubans, moteurs, hélices */
  var wy = fy + 0.9;
  pjPoly(L, cam, [W([4.3, wy, fz - 9.8]), W([4.3, wy, fz + 9.8]), W([2.3, wy + 0.05, fz + 9.6]), W([2.3, wy + 0.05, fz - 9.6])], "#e6e9ee", [0, 1, 0], {st:"rgba(10,14,22,.25)"});
  pjPoly(L, cam, [W([4.3, wy, fz - 9.8]), W([4.3, wy, fz + 9.8]), W([4.25, wy - 0.18, fz + 9.8]), W([4.25, wy - 0.18, fz - 9.8])], "#c9ced6", [1, 0, 0]);
  [-1, 1].forEach(function(sd){
    pjCap(L, cam, W([3.0, 0.1, fz + sd * 0.7]), W([3.2, wy - 0.1, fz + sd * 3.0]), 0.05, 0.05, "#aab2bd");
    var ez = fz + sd * 3.2;
    pjCap(L, cam, W([2.0, wy - 0.25, ez]), W([5.6, wy - 0.3, ez]), 0.36, 0.3, white);
    var pc = W([5.75, wy - 0.3, ez]), pts = [];
    for (var a = 0; a < 18; a++) pts.push(q3a(pc, [0, 1.3 * Math.cos(a / 18 * 6.2832), 1.3 * Math.sin(a / 18 * 6.2832)]));
    pjPoly(L, cam, pts, "rgba(60,70,85,.22)", null, {dz:-0.1});
    var b = prop + sd; pjLine(L, cam, [q3a(pc, [0, 1.25 * Math.cos(b), 1.25 * Math.sin(b)]), q3a(pc, [0, -1.25 * Math.cos(b), -1.25 * Math.sin(b)])], "rgba(30,35,45,.45)", 2, {dz:-0.12});
  });
  /* empennage */
  pjPoly(L, cam, [W([-5.0, fy + 0.7, fz]), W([-6.8, fy + 0.7, fz]), W([-7.6, fy + 2.9, fz]), W([-6.6, fy + 2.9, fz])], "#e3e7ec", [0, 0, 1], {st:"rgba(10,14,22,.25)"});
  pjPoly(L, cam, [W([-6.4, fy + 1.6, fz - 3.1]), W([-6.4, fy + 1.6, fz + 3.1]), W([-7.5, fy + 1.6, fz + 3.0]), W([-7.5, fy + 1.6, fz - 3.0])], "#dfe3e8", [0, 1, 0], {st:"rgba(10,14,22,.25)"});
}

/* ---------- textures du décor (dessinées une fois, hors écran) ---------- */
function pjRnd(seed){ return function(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
function pjTex(){
  if (pjTex.c) return pjTex.c;
  var N = 1024, cv = document.createElement("canvas"); cv.width = cv.height = N; var x = cv.getContext("2d"), r = pjRnd(9), i, j;
  var cols = ["#86ae63", "#7aa45a", "#95bd70", "#a6c27a", "#d3c27c", "#cdb66f", "#b39c74", "#6e9852", "#9ab96c", "#c6c08c", "#8cb36a", "#b8bf7a", "#a08a66"];
  x.fillStyle = "#86ad66"; x.fillRect(0, 0, N, N);
  /* parcelles : rangées de hauteurs variées, champs de largeurs variées, décalés d'une rangée à l'autre (la texture se raccorde) */
  function wrapRect(X, Y, w, h, fn){ fn(X, Y, w, h); if (X + w > N) fn(X - N, Y, w, h); }
  var yb = [0]; while (yb[yb.length - 1] < N - 60) yb.push(yb[yb.length - 1] + 36 + Math.floor(r() * 64)); yb[yb.length - 1] = N;
  for (j = 0; j < yb.length - 1; j++){
    var y0 = yb[j], hh = yb[j + 1] - y0, xo = Math.floor(r() * N), xx = 0;
    while (xx < N){
      var w = Math.min(N - xx, 30 + Math.floor(r() * 90)); if (N - xx - w < 24) w = N - xx;
      var split = hh > 50 && r() < 0.35, parts = split ? [[0, hh * (0.4 + 0.2 * r())], [0, 0]] : [[0, hh]];
      if (split) parts[1] = [parts[0][1], hh - parts[0][1]];
      parts.forEach(function(pp){
        var c = cols[Math.floor(r() * cols.length)];
        wrapRect(xo + xx, y0 + pp[0], w, pp[1], function(X, Y, W2, H2){ x.fillStyle = c; x.fillRect(X, Y, W2, H2); x.strokeStyle = "rgba(60,90,48,.6)"; x.lineWidth = 1.3; x.strokeRect(X + 0.5, Y + 0.5, W2 - 1, H2 - 1); });
        if (r() < 0.25) wrapRect(xo + xx, y0 + pp[0], w, pp[1], function(X, Y, W2, H2){ x.fillStyle = "rgba(255,255,240,.10)"; x.fillRect(X + 2, Y + 2, W2 * 0.5, H2 - 4); });
      });
      xx += w;
    }
  }
  /* bois, routes, rivière, villages (dessinés aussi décalés de ±N pour que la texture se raccorde) */
  function wrap(fn){ [-N, 0, N].forEach(function(dx){ [-N, 0, N].forEach(function(dy){ x.save(); x.translate(dx, dy); fn(); x.restore(); }); }); }
  var woods = []; for (i = 0; i < 18; i++) woods.push([r() * N, r() * N, 12 + 30 * r(), r()]);
  wrap(function(){
    woods.forEach(function(w){ for (var k = 0; k < 9; k++){ x.fillStyle = k % 3 ? "#4e7a42" : "#5a8a4b"; x.beginPath(); x.arc(w[0] + Math.cos(k * 2.4 + w[3] * 6) * w[2] * 0.8, w[1] + Math.sin(k * 1.7 + w[3] * 4) * w[2] * 0.55, w[2] * (0.45 + 0.2 * ((k * 7) % 3) / 2), 0, 6.2832); x.fill(); } });
    x.strokeStyle = "#d9d3c3"; x.lineWidth = 2.4; x.beginPath(); x.moveTo(0, 300); x.lineTo(N, 300 + N); x.stroke();
  });
  x.strokeStyle = "#d9d3c3"; x.lineWidth = 2.2;
  [190, 700].forEach(function(p){ x.beginPath(); x.moveTo(0, p + 0.5); x.lineTo(N, p + 0.5); x.stroke(); });
  [430].forEach(function(p){ x.beginPath(); x.moveTo(p + 0.5, 0); x.lineTo(p + 0.5, N); x.stroke(); });
  x.strokeStyle = "#6e9cc4"; x.lineWidth = 4.5; x.lineJoin = "round"; x.beginPath();
  for (i = 0; i <= 96; i++){ var yy = i / 96 * N, xr = 820 + 70 * Math.sin(i / 96 * 6.2832 * 2) + 28 * Math.sin(i / 96 * 6.2832 * 5); i ? x.lineTo(xr, yy) : x.moveTo(xr, yy); }
  x.stroke();
  [[430, 190], [430, 700], [700, 400]].forEach(function(v){ for (var k = 0; k < 30; k++){ x.fillStyle = r() < 0.6 ? "#b5523b" : "#8d8f96"; x.fillRect(v[0] - 28 + r() * 56, v[1] - 22 + r() * 44, 3 + 3 * r(), 3 + 3 * r()); } });
  return pjTex.c = cv;
}
var PJ_TEX_M = 3000;   /* la texture couvre 3 000 m × 3 000 m */
/* versions réduites (moyennées) de la texture, pour le sol lointain : pas de scintillement */
function pjMips(tex){
  if (pjMips.l) return pjMips.l;
  var l = [tex], cur = tex;
  for (var i = 0; i < 4; i++){ var n = cur.width / 2, cv = document.createElement("canvas"); cv.width = cv.height = n; var x = cv.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(cur, 0, 0, n, n); l.push(cv); cur = cv; }
  return pjMips.l = l;
}
function pjSprite(kind){
  var key = "_" + kind; if (pjSprite[key]) return pjSprite[key];
  var cv = document.createElement("canvas"), x = cv.getContext("2d");
  if (kind === "puff"){
    cv.width = cv.height = 128;
    var g = x.createRadialGradient(56, 54, 6, 64, 64, 62); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.55, "rgba(250,252,255,.92)"); g.addColorStop(0.8, "rgba(236,242,250,.55)"); g.addColorStop(1, "rgba(230,238,248,0)");
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    var g2 = x.createLinearGradient(0, 50, 0, 128); g2.addColorStop(0, "rgba(150,165,190,0)"); g2.addColorStop(1, "rgba(150,165,190,.35)");
    x.globalCompositeOperation = "source-atop"; x.fillStyle = g2; x.fillRect(0, 0, 128, 128);
  } else {
    cv.width = 64; cv.height = 96;
    x.fillStyle = "#6b4a2e"; x.fillRect(29, 58, 6, 36);
    [[32, 40, 24], [22, 50, 15], [42, 50, 15], [32, 26, 17]].forEach(function(b){ var g3 = x.createRadialGradient(b[0] - b[2] * 0.4, b[1] - b[2] * 0.4, 2, b[0], b[1], b[2]); g3.addColorStop(0, "#7fb35e"); g3.addColorStop(1, "#2f5a2a"); x.fillStyle = g3; x.beginPath(); x.arc(b[0], b[1], b[2], 0, 6.2832); x.fill(); });
  }
  return pjSprite[key] = cv;
}
/* nuages : amas de bouffées autour d'une couche (altitude relative dY) */
var PJ_PUFFS = (function(){
  var r = pjRnd(21), out = [], i, k;
  for (i = 0; i < 34; i++){
    var a = r() * 6.2832, d = 500 + 6500 * Math.sqrt(r()), cx = Math.cos(a) * d, cz = Math.sin(a) * d, n = 3 + Math.floor(r() * 4);
    for (k = 0; k < n; k++) out.push([cx + (r() - 0.5) * 360, (r() - 0.5) * 90, cz + (r() - 0.5) * 300, 70 + 110 * r()]);
  }
  /* amas tout près de la verticale du saut : on le traverse */
  [[30, 10, -14, 26], [-22, -16, -30, 32], [8, 34, -48, 22], [44, -30, 12, 18], [-40, 20, 20, 20], [16, -8, 26, 16]].forEach(function(p){ out.push(p); });
  return out;
})();

/* ---------- la simulation ---------- */
SFA.sim({
  id:"p4-c03-parachute", ch:"c03", tag:"Vitesse limite",
  titre:"Le parachutiste et la vitesse limite",
  resume:"Un saut complet : chute libre jusqu'à la vitesse limite, ouverture du parachute (il ralentit), puis nouvelle vitesse limite jusqu'au sol.",
  but:"Regarde le saut en entier, de la sortie de l'avion à l'atterrissage. Clique sur la scène (ou sur « Ouvrir le parachute ») pour ouvrir plus tôt, change de position en chute libre, et suis les deux forces : le poids P et la résistance de l'air R. Glisse sur la scène pour tourner la vue, et sur le graphique pour revoir un instant.",
  aRetenir:"La résistance de l'air R grandit avec la vitesse. Tant que R &lt; P, le parachutiste accélère ; quand R = P, les forces se compensent : d'après le principe d'inertie, il tombe à vitesse constante, la <b>vitesse limite</b> (≈ 50 m/s ≈ 180 km/h à plat pour 80 kg). Le parachute multiplie la surface (0,45 m² → 40 m²) : R devient bien plus grande que P, il ralentit jusqu'à une nouvelle vitesse limite d'environ 5,7 m/s (21 km/h).",
  piege:"À l'ouverture, le parachutiste <b>ne remonte pas</b> : sa vitesse reste vers le bas, mais elle diminue (accélération vers le haut, environ 3 à 4 g). Et « vitesse limite » ne veut pas dire « il s'arrête » : il continue de tomber, à vitesse constante. (Modèle simplifié : R = ½·ρ·S·v², ρ = 1,2 kg/m³, S = surface efficace ; mouvement vertical seulement.)",
  build:function(k, S){
    var P = S.draw.palette, c = PX.canvas(k, 0.86, 1.14), gr = PX.canvas(k, 0.44, 0.66);
    var st = {t:-PJ_INTRO, play:true, hold:0, yaw:0.62, pitch:0.1, ev:[], tMan:null, S0:PJ_SPLAT, mode:"v", zoom:false, sc:0, ro:0, note:"", prop:0};
    var bOpen = k.button("Ouvrir le parachute", function(){ openNow(); }, true);
    var bPause = k.button("❚❚ Pause", function(){ st.play = !st.play; });
    k.button("↺ Rejouer", function(){ restart(); });
    var pos = k.seg("Position en chute libre", [["plat", "À plat, bras écartés"], ["tete", "Tête en bas"]], "plat", function(v){
      var Sv = v === "tete" ? PJ_STETE : PJ_SPLAT;
      if (st.t > 0 && st.t < J.tOpen){ st.ev = st.ev.filter(function(e){ return e.t < st.t; }); st.ev.push({t:st.t, S:Sv, from:pjSfree(st.S0, st.ev, st.t)}); }
      else { st.S0 = Sv; st.ev = []; }
      rebuild();
    });
    var ro = k.readouts(["Altitude", "Vitesse v", "Accélération a", "Forces", "Vitesse limite (S actuelle)", "Durée de chute libre", "Décélération max.", "Vitesse à l'atterrissage"]);
    var nt = k.note("", "");
    var h0 = k.slider("Altitude de largage", 1500, 4500, 100, 3000, "m", function(){ if (hO.value > h0.value - 500) hO.set(h0.value - 500); replan(); });
    var hO = k.slider("Altitude d'ouverture", 600, 3000, 100, 1000, "m", function(){ if (hO.value > h0.value - 500) hO.set(h0.value - 500); replan(); });
    var ms = k.slider("Masse (avec équipement)", 50, 120, 5, 80, "kg", function(){ replan(); });
    var sc = k.slider("Surface efficace de la voile", 20, 60, 1, 40, "m²", function(){ replan(); });
    var rate = k.seg("Vitesse de lecture", [["auto", "Auto"], ["1", "×1"], ["5", "×5"], ["20", "×20"]], "auto");
    var J;
    function rebuild(){ J = pjJump({m:ms.value, H0:h0.value, Hopen:hO.value, Sff:st.S0, Sc:sc.value, ev:st.ev, tMan:st.tMan}); if (st.t > J.tLand) st.t = J.tLand; }
    function replan(){ st.S0 = pos.value === "tete" ? PJ_STETE : PJ_SPLAT; st.ev = []; st.tMan = null; rebuild(); }
    function restart(){ st.t = -PJ_INTRO; st.hold = 0; st.play = true; replan(); }
    function openNow(){ if (st.t > 0.3 && st.t < J.tOpen){ st.tMan = st.t; rebuild(); } }
    rebuild();
    /* lecture : « Auto » ralentit à la sortie, à l'ouverture et à l'atterrissage */
    function rateAt(t){
      if (rate.value !== "auto") return +rate.value;
      if (t < 0) return 1;
      var tO = J.tOpen, tL = J.tLand, RF = Math.max(5, (tO - 8) / 7), RC = Math.max(15, (tL - tO - 20) / 12);
      function rp(x, x0, x1, y0, y1){ var u = Math.max(0, Math.min(1, (x - x0) / (x1 - x0))); return y0 + (y1 - y0) * u; }
      if (t < tO) return Math.max(1, Math.min(rp(t, 2.5, 5, 1, RF), rp(t, tO - 2, tO - 0.5, RF, 1)));
      if (t < tO + 4) return 1;
      return Math.max(1, Math.min(rp(t, tO + 4, tO + 8, 1, RC), rp(t, tL - 14, tL - 9, RC, 2)));
    }
    var lp = k.loop(function(dt){
      if (st.play){
        if (st.t < J.tLand){ var r0 = rateAt(st.t); st.t = st.t < 0 ? st.t + dt : Math.min(J.tLand, st.t + dt * r0); st.hold = 0; }
        else { st.hold += dt; if (st.hold > 3.4) restart(); }
        var vv = pjAt(J, st.t).v; st.sc += dt * (0.25 + vv / 18); st.prop += dt * 40;
      }
      k.redraw();
    });
    lp.play();
    /* scène : glisser = tourner la vue ; clic = ouvrir (en chute libre) ou pause */
    var drag = null;
    c.pointer(function(type, p){
      if (type === "down") drag = {x:p.x, y:p.y, yaw:st.yaw, pitch:st.pitch, moved:false};
      else if (type === "drag" && drag){
        var dx = p.x - drag.x, dy = p.y - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
        if (drag.moved){ st.yaw = drag.yaw - dx * 0.009; st.pitch = Math.max(-0.25, Math.min(0.75, drag.pitch + dy * 0.006)); k.redraw(); }
      } else if (type === "up" && drag){
        if (!drag.moved){ if (st.t > 0.3 && st.t < J.tOpen) openNow(); else if (st.t >= 0) st.play = !st.play; k.redraw(); }
        drag = null;
      }
      if (type === "move") c.cv.style.cursor = "grab";
    });
    /* graphique : onglets et curseur de temps qu'on fait glisser */
    var GA = {};
    gr.pointer(function(type, p){
      if (type === "move"){ gr.cv.style.cursor = p.y < 30 ? "pointer" : "ew-resize"; return; }
      if (type === "up") return;
      if (type === "down" && p.y < 30){
        (GA.tabs || []).forEach(function(tb){ if (p.x >= tb.x && p.x <= tb.x + tb.w){ if (tb.id === "zoom") st.zoom = !st.zoom; else st.mode = tb.id; } });
        k.redraw(); return;
      }
      if (!GA.ax || p.y < 30) return;
      st.play = false; st.hold = 0; st.t = Math.max(0, Math.min(J.tLand, GA.ax.ix(p.x))); k.redraw();
    });

    /* pose du parachutiste à l'instant t */
    function ffPose(t){
      var s = pjSfree(st.S0, st.ev, Math.min(t, J.tOpen)), w = (PJ_SPLAT - s) / (PJ_SPLAT - PJ_STETE);
      return pjMix(PJ_POSE.box, PJ_POSE.head, Math.max(0, Math.min(1, w)));
    }
    function poseAt(t){
      var tO = J.tOpen, tL = J.tLand, Pz;
      if (t < 0){ Pz = PJ_POSE.door; return {ua:Pz.ua, fa:Pz.fa, th:Pz.th, sh:Pz.sh, hp:Pz.hp, tilt:Pz.tilt - 0.08 * Math.sin((t + PJ_INTRO) * 5.5)}; }
      if (t < tO){ var w0 = pjEase(t / 1.4); return w0 < 1 ? pjMix(PJ_POSE.door, ffPose(t), w0) : ffPose(t); }
      var tau = t - tO, base = ffPose(tO);
      if (tau < 0.45) Pz = pjMix(base, PJ_POSE.pull, pjEase(tau / 0.45));
      else if (tau < 0.9) Pz = pjMix(PJ_POSE.pull, base, pjEase((tau - 0.45) / 0.45));
      else Pz = pjMix(base, PJ_POSE.can, pjEase((tau - 0.9) / 1.4));
      if (t > tL - 2.2) Pz = pjMix(Pz, PJ_POSE.flare, pjEase((t - (tL - 2.2)) / 1.2));
      if (t >= tL && st.hold > 0) Pz = pjMix(Pz, PJ_POSE.stand, pjEase(st.hold / 0.7));
      return Pz;
    }
    function fmtK(x){ var s = S.fmt(Math.round(x), 0); return s.length > 3 ? s.slice(0, s.length - 3) + " " + s.slice(-3) : s; }

    k.draw(function(){
      if (!J) return;
      var t = st.t, X = pjAt(J, Math.max(0, t)), M = ms.value, Pw = M * G, R = 0.5 * PJ_RHO * X.S * X.v * X.v;
      var tO = J.tOpen, tL = J.tLand, tau = t - tO, ph = PX.phone(c), W = c.W, H = c.H, ctx = c.ctx;
      var pose = poseAt(t), up = Math.max(0, Math.cos(pose.tilt)), comY = X.h + (t > tO ? 0.98 * up * pjEase((t - tO) / 2.3) : 0);
      var O = [0, comY, 0];
      /* déploiement : longueur des suspentes et gonflage */
      var dep = t >= tO, lenL = dep ? 5.0 * pjEase((tau - 0.75) / 0.8) : 0, qInf = dep ? Math.pow(pjEase((tau - 1.25) / 1.75), 0.8) : 0;
      var wc = dep ? pjEase((tau - 0.55) / 2.3) : 0;
      /* caméra : suit le centre du système ; s'écarte à l'ouverture ; descend au sol pour l'atterrissage */
      var f = 2.06 * W, Dff = 6.6, Dcan = 8.0 * f / (0.8 * H), Din = 13;
      var Dc = t < 0 ? Din : t < 2.5 ? Din + (Dff - Din) * pjEase(t / 2.5) : Dff;
      Dc = Dc + (Dcan - Dc) * wc;
      var wi = t < 0 ? 1 : 1 - pjEase(t / 2.5), yw = st.yaw - 0.45 * wi, pt = st.pitch - 0.06 * wi;
      var look = [0, comY + 3.0 * wc, 0], cb = Math.cos(pt), Cc = q3a(look, [Dc * cb * Math.sin(yw), Dc * Math.sin(pt), Dc * cb * Math.cos(yw)]);
      var hs = comY + 3.0 * wc, wl = dep ? pjEase((15 - X.h) / 11) : 0, C = Cc, Lk = look;
      if (wl > 0){
        var span = hs + 3.6, Lg = Math.max(Dcan, span * f / (0.84 * H)), Cg = [Lg * Math.sin(st.yaw), 1.7, Lg * Math.cos(st.yaw)], Lg2 = [0, span * 0.47, 0];
        C = q3l(Cc, Cg, wl); Lk = q3l(look, Lg2, wl);
      }
      var cam = pjCam(C, Lk, f, W * (ph ? 0.46 : 0.47), H * 0.5), hc = C[1];
      ctx.save();
      /* ciel : plus sombre en altitude */
      var alt = Math.min(1, hc / 4500), skyT = PX.shade("#2f6fc0", -0.35 * alt), skyH = "#d4e6f5";
      var hy = cam.cy + f * cam.F[1] / Math.sqrt(1 - cam.F[1] * cam.F[1]);
      ctx.fillStyle = PX.lin(c, 0, Math.min(0, hy - 260), 0, Math.max(hy, 40), [[0, skyT], [0.75, PX.shade("#7fb0e0", -0.15 * alt)], [1, skyH]]); ctx.fillRect(0, 0, W, H);
      S.draw.glow(c, W * 0.12, H * 0.08, W * 0.35, "#fff4c8", 0.55);
      /* sol : texture plaquée en perspective, bande par bande (et brume au loin) */
      var tex = pjTex(), mip = pjMips(tex), pats = c._pjPat || (c._pjPat = mip.map(function(m){ return ctx.createPattern(m, "repeat"); })), ts0 = tex.width / PJ_TEX_M;
      function gnd(x, y){
        var dx = (x - cam.cx) / f, dy = (cam.cy - y) / f, d = q3a(cam.F, q3a(q3m(cam.R, dx), q3m(cam.U, dy)));
        if (d[1] > -1e-5) return null; var s2 = -C[1] / d[1], gx = C[0] + d[0] * s2, gz = C[2] + d[2] * s2; return [gx * 0.94 - gz * 0.34, gx * 0.34 + gz * 0.94, s2 * Math.sqrt(q3d(d, d))];
      }
      var y = Math.max(0, Math.floor(hy) + 1);
      while (y < H){
        var bh = Math.max(0.75, Math.min(5, 0.035 * (y - hy))), ym = y + bh / 2, G0 = gnd(0, ym), G1 = gnd(W, ym), G2 = gnd(0, ym + 1);
        if (G0 && G1 && G2){
          var dist = G0[2], haze = 1 - Math.exp(-dist / 16000);
          if (dist < 60000){
            var ex0 = (G1[0] - G0[0]) / W, ex1 = (G1[1] - G0[1]) / W, ey0 = G2[0] - G0[0], ey1 = G2[1] - G0[1];
            var lv = Math.max(0, Math.min(mip.length - 1, Math.floor(Math.log(Math.max(1e-9, ts0 * Math.max(Math.abs(ex0) + Math.abs(ex1), Math.abs(ey0) + Math.abs(ey1)))) / Math.LN2 + 0.3))), pat = pats[lv], ts = ts0 / (1 << lv), oc = 512 / (1 << lv);
            var a11 = ts * ex0, a12 = ts * ey0, a21 = ts * ex1, a22 = ts * ey1, b1 = ts * (G0[0] - ym * ey0) + oc, b2 = ts * (G0[1] - ym * ey1) + oc, det = a11 * a22 - a12 * a21;
            if (Math.abs(det) > 1e-12){
              var p11 = a22 / det, p12 = -a12 / det, p21 = -a21 / det, p22 = a11 / det;
              pat.setTransform(new DOMMatrix([p11, p21, p12, p22, -(p11 * b1 + p12 * b2), -(p21 * b1 + p22 * b2)]));
              ctx.fillStyle = pat; ctx.fillRect(0, y, W, bh + 0.6);
            }
          }
          ctx.fillStyle = "rgba(205,222,238," + Math.min(1, haze * 1.05).toFixed(3) + ")"; ctx.fillRect(0, y, W, bh + 0.6);
        }
        y += bh;
      }
      /* terrain d'atterrissage (visible à basse altitude) : herbe tondue, cible, hangar, manche à air, haies */
      var gL = [], lowA = Math.max(0, Math.min(1, (900 - hc) / 600));
      if (lowA > 0){
        var gq = [];
        pjPoly(gq, cam, [[-150, 0, -150], [150, 0, -150], [150, 0, 150], [-150, 0, 150]], "#8cbf68", null);
        for (var sx = -150; sx < 150; sx += 20) pjPoly(gq, cam, [[sx, 0, -150], [sx + 10, 0, -150], [sx + 10, 0, 150], [sx, 0, 150]], "#7fb35e", null);
        [[14, "#f3f1ea"], [9.5, "#c0321d"], [5.5, "#f3f1ea"], [1.6, "#c0321d"]].forEach(function(rg){ var pts = []; for (var a = 0; a < 44; a++) pts.push([rg[0] * Math.cos(a / 44 * 6.2832), 0, rg[0] * Math.sin(a / 44 * 6.2832)]); pjPoly(gq, cam, pts, rg[1], null); });
        ctx.globalAlpha = lowA; gq.forEach(function(q){ q.z = 1e9; }); pjDraw(ctx, gq); ctx.globalAlpha = 1;
        /* ombre du système, de plus en plus nette près du sol */
        if (X.h < 80){ var sp2 = []; for (var a2 = 0; a2 < 24; a2++) sp2.push([1.4 * Math.cos(a2 / 24 * 6.2832) - 0.4, 0, 0.9 * Math.sin(a2 / 24 * 6.2832)]); pjPoly(gL, cam, sp2, "rgba(20,30,20,1)", null, {a:0.32 * (1 - X.h / 80)}); gL[gL.length - 1] && (gL[gL.length - 1].z = 1e8); }
        /* hangar */
        var hx = -120, hz = -95, hw = 24, hd2 = 14, hh = 7;
        pjPoly(gL, cam, [[hx, 0, hz + hd2], [hx + hw, 0, hz + hd2], [hx + hw, hh, hz + hd2], [hx, hh, hz + hd2]], "#c9cdd3", [0, 0, 1]);
        pjPoly(gL, cam, [[hx + hw, 0, hz], [hx + hw, 0, hz + hd2], [hx + hw, hh, hz + hd2], [hx + hw, hh, hz]], "#b9bec6", [1, 0, 0]);
        pjPoly(gL, cam, [[hx, hh, hz], [hx + hw, hh, hz], [hx + hw, hh + 3, hz + hd2 / 2], [hx, hh + 3, hz + hd2 / 2]], "#8b3a2a", [0, 0.6, -0.8]);
        pjPoly(gL, cam, [[hx, hh, hz + hd2], [hx + hw, hh, hz + hd2], [hx + hw, hh + 3, hz + hd2 / 2], [hx, hh + 3, hz + hd2 / 2]], "#a5452f", [0, 0.6, 0.8]);
        pjPoly(gL, cam, [[hx + 6, 0, hz + hd2 + 0.05], [hx + 17, 0, hz + hd2 + 0.05], [hx + 17, 5, hz + hd2 + 0.05], [hx + 6, 5, hz + hd2 + 0.05]], "#4a5361", null, {dz:-0.5});
        /* manche à air (le vent vient de +X : le parachutiste atterrit face au vent) */
        pjCap(gL, cam, [22, 0, -12], [22, 6.5, -12], 0.06, 0.05, "#9aa3ad");
        for (var si = 0; si < 4; si++) pjCap(gL, cam, [22 - si * 0.6, 6.3, -12], [22 - (si + 1) * 0.6, 6.25 - 0.08 * si, -12], 0.32 - si * 0.06, 0.26 - si * 0.06, si % 2 ? "#f3f1ea" : "#e0562f");
        /* haies et bosquets */
        var tr = pjSprite("tree"), trees = [], rr = pjRnd(5);
        for (var ti = 0; ti < 70; ti++){ var side = ti % 3, u2 = -160 + rr() * 320; trees.push(side === 0 ? [-165, u2, 9 + 6 * rr()] : side === 1 ? [u2, -165, 9 + 6 * rr()] : [165, u2, 9 + 6 * rr()]); }
        [[60, -60], [-120, 60], [90, 110]].forEach(function(b){ for (var j2 = 0; j2 < 6; j2++) trees.push([b[0] + (rr() - 0.5) * 24, b[1] + (rr() - 0.5) * 24, 10 + 5 * rr()]); });
        trees.forEach(function(tq){ var p0 = pjP(cam, [tq[0], 0, tq[1]]); if (!p0) return; var hpx = f * tq[2] / p0.z; if (hpx < 2 || p0.x < -hpx || p0.x > W + hpx) return; gL.push({k:"img", x:p0.x, y:p0.y, h:hpx, z:p0.z}); });
        ctx.globalAlpha = lowA;
        gL.sort(function(a, b){ return b.z - a.z; });
        gL.forEach(function(q){ if (q.k === "img") ctx.drawImage(tr, q.x - q.h * 0.33, q.y - q.h, q.h * 0.67, q.h); else pjDraw(ctx, [q]); });
        ctx.globalAlpha = 1;
      }
      /* nuages (bouffées) : derrière le parachutiste, puis devant lui */
      var cl = hO.value + 0.5 * (h0.value - hO.value), puff = pjSprite("puff"), dDiv = pjDepth(cam, O), near = [], white = 0;
      function drawPuff(q){ ctx.globalAlpha = q.a; ctx.drawImage(puff, q.x - q.r, q.y - q.r * 0.8, q.r * 2, q.r * 1.6); }
      ctx.save();
      PJ_PUFFS.map(function(p){ var Pp = [p[0], cl + p[1], p[2]], q = pjP(cam, Pp); if (!q || q.z < 1) { var dd = Math.sqrt(q3d(q3s(Pp, C), q3s(Pp, C))); if (dd < p[3]) white = Math.max(white, 0.9 * (1 - dd / p[3])); return null; }
        var r = f * p[3] / q.z; if (q.x < -r || q.x > W + r || q.y < -r || q.y > H + r) return null;
        var dd2 = Math.sqrt(q3d(q3s(Pp, C), q3s(Pp, C))); if (dd2 < p[3]) white = Math.max(white, 0.9 * (1 - dd2 / p[3]));
        return {x:q.x, y:q.y, r:r, z:q.z, a:Math.min(0.95, Math.exp(-q.z / 40000) * (0.75 + 0.25 * Math.min(1, r / 40)))};
      }).filter(Boolean).sort(function(a, b){ return b.z - a.z; }).forEach(function(q){ if (q.z < dDiv) near.push(q); else drawPuff(q); });
      ctx.restore();
      /* le système : avion, corps, voile, suspentes */
      var L = [], lines = null;
      if (t < 5){
        var ddx = t > 0 ? 45 * (t - 4 * (1 - Math.exp(-t / 4))) : 0, push = t > 0 ? 1.6 * (1 - Math.exp(-t / 0.5)) : 0;
        pjPlane(L, cam, [ddx - 0.1, J.H[0] - 0.66, -0.35 - push], st.prop);
      }
      var fr = {O:pjB2W([0, 0.62, -0.12], pose.tilt, O), ex:[1, 0, 0], ey:[0, 1, 0], ez:[0, 0, 1]};
      if (dep){
        var shR = pjB2W([0.19, 0.44, -0.05], pose.tilt, O), shL = pjB2W([-0.19, 0.44, -0.05], pose.tilt, O), col = st.hold > 0 ? pjEase(st.hold / 1.8) : 0;
        var top = q3a(fr.O, [0, 0.45, 0]), rR = q3a(top, [0, 0, 0.22]), rL = q3a(top, [0, 0, -0.22]);
        if (col > 0){ var ca = 1.25 * col, cc = Math.cos(ca), ss = Math.sin(ca); fr.ex = [cc, ss, 0]; fr.ey = [-ss, cc, 0]; qInf *= 1 - 0.7 * col; fr.floor = 0.06; }
        fr.O = top;
        if (lenL > 0.05){
          pjCap(L, cam, shR, rR, 0.025, 0.022, PJ_STRAP); pjCap(L, cam, shL, rL, 0.025, 0.022, PJ_STRAP);
          if (qInf > 0.001){ lines = [rL, rR]; lines.out = []; var cg = pjCanopy(L, cam, qInf, lenL, fr, lines); }
          else { var bag = q3a(top, [0, lenL, 0]); pjCap(L, cam, q3a(bag, [0, -0.15, 0]), q3a(bag, [0, 0.15, 0]), 0.14, 0.14, PJ_RIG); pjLine(L, cam, [rL, bag], "rgba(25,30,40,.7)", 1); pjLine(L, cam, [rR, bag], "rgba(25,30,40,.7)", 1); }
        }
        /* voile extractrice (petit parachute) et sa sangle */
        var hand = pjB2W(q3a([0.19, 0.42, -0.01], q3a(q3m(PJ_POSE.pull.ua, 0.29), q3m(PJ_POSE.pull.fa, 0.3))), pose.tilt, O);
        var pcEnd = qInf > 0.01 ? q3a(fr.O, q3a(q3m(fr.ey, lenL + 0.5 + 1.5 * (1 - col)), q3m(fr.ex, -0.6))) : q3a(top, [-0.5, Math.max(lenL, 0) + 2.2, 0]);
        var pcP = tau < 0.35 ? hand : q3l(hand, pcEnd, pjEase((tau - 0.35) / 0.55));
        if (col < 0.9){ pjSph(L, cam, pcP, 0.42 * Math.min(1, Math.max(0.25, (tau - 0.3) / 0.4)), "#f2b51d"); pjLine(L, cam, [pjB2W([0, 0.25, -0.25], pose.tilt, O), qInf > 0.01 ? q3a(fr.O, q3m(fr.ey, lenL + 0.4)) : pcP, pcP], "rgba(25,30,40,.55)", 1); }
      }
      pjBody(L, cam, pose, O, t > 0 && t < tO ? Math.sin(st.sc * 9) * Math.min(1, X.v / 40) : 0);
      if (lines){ lines.out.forEach(function(l){ pjLine(L, cam, l, "rgba(28,34,46,.5)", 0.75, {dz:0.6}); }); }
      pjDraw(ctx, L);
      /* nuages devant, voile blanc dans le nuage */
      ctx.save(); near.forEach(drawPuff); ctx.restore();
      if (white > 0.01){ ctx.fillStyle = "rgba(244,248,252," + white.toFixed(3) + ")"; ctx.fillRect(0, 0, W, H); }
      /* traînées de vent : plus nombreuses et plus longues quand v grandit */
      if (t > 0 && X.v > 8){
        ctx.strokeStyle = "rgba(255,255,255," + Math.min(0.42, X.v / 150).toFixed(3) + ")"; ctx.lineWidth = 1.2;
        for (var i = 0; i < 12; i++){ var sx2 = ((i * 137.5) % 100) / 100 * W, sy = H - (((i * 61.3) / 100 + st.sc * 0.9) % 1.2) * H, ln = 8 + X.v * 0.55; ctx.beginPath(); ctx.moveTo(sx2, sy); ctx.lineTo(sx2, sy + ln); ctx.stroke(); }
      }
      /* forces sur le système (à l'échelle : P fait toujours la même longueur) */
      var cm = pjP(cam, O), Lp = Math.max(36, Math.min(54, 0.105 * H)), msg, mc;
      if (cm) cm = {x:cm.x + 26 * wc * (1 - 0.5 * wl), y:cm.y};
      if (cm && t >= 0){
        var lr = Lp * R / Pw, lim = cm.y - (ph ? 112 : 40), cut = lr > lim;
        function arr(x1, y1, x2, y2, col2){ S.draw.arrow(c, x1, y1, x2, y2, "rgba(255,255,255,.95)", 7.5); S.draw.arrow(c, x1, y1, x2, y2, col2, 4); }
        arr(cm.x, cm.y, cm.x, cm.y + Lp, P.red);
        if (lr > 2) arr(cm.x, cm.y, cm.x, cm.y - Math.min(lr, lim), P.acc);
        if (cut){ ctx.save(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cm.x - 9, cm.y - lim * 0.55 + 4); ctx.lineTo(cm.x + 9, cm.y - lim * 0.55 - 4); ctx.moveTo(cm.x - 9, cm.y - lim * 0.55 + 10); ctx.lineTo(cm.x + 9, cm.y - lim * 0.55 + 2); ctx.stroke(); ctx.restore(); }
        var lx = cm.x + 14, fs = ph ? 11 : 12;
        S.draw.text(c, "P = " + fmtK(Pw) + " N", lx, cm.y + Lp - 4, {size:fs, color:P.red, align:"left", bg:"rgba(255,255,255,.9)"});
        S.draw.text(c, "R = " + fmtK(R) + " N" + (cut ? " (" + S.fmt(R / Pw, 1) + " × P)" : ""), lx, cm.y - Math.max(12, Math.min(lr, lim)) + 6, {size:fs, color:P.acc, align:"left", bg:"rgba(255,255,255,.9)"});
      }
      if (t < 0){ msg = "Sortie de l'avion à " + fmtK(h0.value) + " m"; mc = P.ink; }
      else if (t >= tL){ msg = "Posé à " + S.fmt(J.vLand * 3.6, 0) + " km/h"; mc = P.green; }
      else if (X.a > 0.02 * G){ msg = "R < P : il accélère"; mc = P.red; }
      else if (X.a < -0.02 * G){ msg = "R > P : il ralentit (il descend toujours)"; mc = P.acc; }
      else { msg = "R = P : vitesse constante"; mc = P.green; }
      /* HUD : chrono, vitesse, altitude */
      var px = 10, py = 10, pw = ph ? 128 : 150;
      S.draw.panel(c, px, py, pw, ph ? 64 : 70, {fill:"rgba(15,27,45,.72)", stroke:"rgba(255,255,255,.15)", shadow:false});
      S.draw.text(c, "t = " + S.fmt(Math.max(0, t), 1) + " s", px + 10, py + 13, {size:11, color:"#c9d6e8", align:"left"});
      S.draw.text(c, S.fmt(X.v * 3.6, 0) + " km/h", px + 10, py + 34, {size:ph ? 19 : 21, color:"#fff", align:"left", weight:800});
      S.draw.text(c, S.fmt(X.v, 1) + " m/s · " + fmtK(X.h) + " m", px + 10, py + (ph ? 53 : 56), {size:ph ? 10.5 : 11.5, color:"#c9d6e8", align:"left"});
      var my = ph ? py + 82 : 22, mx = ph ? px : px + pw + 12;
      S.draw.text(c, msg, mx, my, {size:ph ? 11.5 : 12.5, color:mc, align:"left", weight:800, bg:"rgba(255,255,255,.93)"});
      /* échelle d'altitude */
      var bx2 = W - 16, yb = H - 34, yt = 30, Hm = h0.value, Ya = function(v){ return yb - v / Hm * (yb - yt); };
      ctx.fillStyle = "rgba(15,27,45,.35)"; PX.rr(ctx, bx2 - 3, yt, 6, yb - yt, 3); ctx.fill();
      ctx.font = "700 " + (ph ? 9.5 : 10) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "right"; ctx.textBaseline = "middle";
      for (var hv = 0; hv <= Hm + 1; hv += 500){ var yy = Ya(hv); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.fillRect(bx2 - 6, yy - 0.75, 12, 1.5); if (hv % 1000 === 0){ ctx.lineWidth = 3; ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.strokeText(fmtK(hv), bx2 - 9, yy); ctx.fillText(fmtK(hv), bx2 - 9, yy); } }
      ctx.fillStyle = "#e0562f"; ctx.fillRect(bx2 - 7, Ya(J.hOpen) - 1.5, 14, 3);
      ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fillRect(bx2 - 5, Ya(cl + 45), 10, Math.max(2, Ya(cl - 45) - Ya(cl + 45)));
      var ya = Ya(Math.max(0, t < 0 ? Hm : X.h)); ctx.fillStyle = "#fff"; ctx.strokeStyle = P.red; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx2 - 13, ya); ctx.lineTo(bx2 - 4, ya - 6); ctx.lineTo(bx2 - 4, ya + 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.strokeText("m", bx2, yt - 10); ctx.fillText("m", bx2, yt - 10);
      /* lecture, consigne */
      var rr2 = rateAt(Math.max(0, t)), rtxt = !st.play ? "❚❚ pause" : t >= tL ? "posé" : rr2 <= 1.01 && rate.value === "auto" && t > 0 ? "ralenti ×1" : "▶ lecture ×" + S.fmt(rr2, 0);
      S.draw.text(c, rtxt, 10, H - 14, {size:11, color:"#fff", align:"left", bg:"rgba(15,27,45,.62)"});
      var hint = t > 0.3 && t < tO ? (ph ? "clic : ouvrir · glisse : tourner" : "Clique pour ouvrir le parachute · glisse pour tourner la vue") : "glisse pour tourner la vue";
      S.draw.text(c, hint, ph ? W - 34 : W * 0.5, H - 14, {size:ph ? 10.5 : 11, color:"#13233a", align:ph ? "right" : "center", bg:"rgba(255,255,255,.8)"});
      ctx.restore();

      /* ---------- graphique ---------- */
      gr.clear(); var g = gr.ctx, gph = PX.phone(gr);
      var tabs = [["v", "v(t)"], ["h", "altitude(t)"], ["a", "a(t)"], ["zoom", "zoom ouverture"]], tx = gr.W - 8; GA.tabs = [];
      g.save(); g.font = "800 " + (gph ? 11 : 11.5) + "px Mulish, system-ui, sans-serif";
      for (var ti2 = tabs.length - 1; ti2 >= 0; ti2--){
        var tb = tabs[ti2], tw = g.measureText(tb[1]).width + 16, on = tb[0] === "zoom" ? st.zoom : st.mode === tb[0];
        tx -= tw; GA.tabs.push({id:tb[0], x:tx, w:tw});
        S.draw.rrect(gr, tx, 5, tw, 22, 11); g.fillStyle = on ? (tb[0] === "zoom" ? P.amber : P.acc) : "#eef1f5"; g.fill();
        g.fillStyle = on ? "#fff" : "#2c3a4e"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(tb[1], tx + tw / 2, 16.5);
        tx -= ti2 === 3 ? 10 : 5;
      }
      g.restore();
      var x0 = st.zoom ? Math.max(0, tO - 6) : 0, x1 = st.zoom ? Math.min(tL, tO + 14) : Math.ceil(tL / 10) * 10, fy, y0, y1, yl;
      var mode = st.mode, Tn = Math.max(0, Math.min(t, tL));
      if (mode === "v"){ fy = function(tt){ return pjAt(J, tt).v; }; var vm = 0; for (var ii = 0; ii < J.N; ii += 10) vm = Math.max(vm, J.V[ii]); y0 = 0; y1 = Math.max(10, vm * 1.15); yl = "v (m/s)"; }
      else if (mode === "h"){ fy = function(tt){ return pjAt(J, tt).h; }; y0 = 0; y1 = h0.value * 1.08; yl = "altitude (m)"; }
      else { fy = function(tt){ return pjAt(J, tt).a; }; y0 = Math.min(-5, J.amin * 1.15); y1 = G * 1.3; yl = "a (m/s²)"; }
      var ax = S.draw.axes(gr, {x0:x0, x1:x1, y0:y0, y1:y1, xl:"t (s)", t:36, l:gph ? 44 : 50}); GA.ax = ax;
      S.draw.text(gr, yl, 8, 16, {size:gph ? 11 : 11.5, color:"#2c3a4e", align:"left"});
      var lab = function(txt, x, y, col, al){ S.draw.text(gr, txt, x, y, {size:10.5, color:col, align:al || "left", bg:"rgba(255,255,255,.88)"}); };
      if (mode === "v"){
        S.draw.fn(gr, ax, function(tt){ return G * tt; }, "#b8c0cc", 1.8, [6, 5]);
        var tg = y1 * 0.25 / G; if (tg > x0 && tg < x1) lab("← sans air : v = g·t", ax.X(tg) + 12, ax.Y(G * tg), "#8a95a3");
        var segs = [[0, st.S0]].concat(st.ev.map(function(e){ return [e.t, e.S]; })).filter(function(sg){ return sg[0] < tO; });
        segs.forEach(function(sg, j){ var ta = sg[0], tb2 = j + 1 < segs.length ? segs[j + 1][0] : tO, vl = pjVlim(M, sg[1]);
          if (tb2 < x0 || ta > x1) return;
          S.draw.line(gr, ax.X(Math.max(x0, ta)), ax.Y(vl), ax.X(Math.min(x1, tb2)), ax.Y(vl), P.red, 1.6, [6, 4]);
          if (j === segs.length - 1) lab("v lim = " + S.fmt(vl, 1) + " m/s (chute libre)", tO < x1 - 5 ? ax.X(tO) + 6 : ax.X(Math.min(x1, tb2)) - 4, ax.Y(vl) - 10, P.red, tO < x1 - 5 ? "left" : "right"); });
        var vc = pjVlim(M, sc.value);
        S.draw.line(gr, ax.X(Math.max(x0, tO)), ax.Y(vc), ax.R, ax.Y(vc), P.green, 1.6, [6, 4]);
        lab("v lim = " + S.fmt(vc, 1) + " m/s (sous voile)", ax.R - 4, ax.Y(vc) - 11, P.green, "right");
      } else if (mode === "h"){
        S.draw.line(gr, ax.L, ax.Y(J.hOpen), ax.R, ax.Y(J.hOpen), P.amber, 1.4, [5, 4]);
        lab("ouverture : " + fmtK(Math.round(J.hOpen / 10) * 10) + " m", ax.R - 4, ax.Y(J.hOpen) - 10, P.amber, "right");
      } else {
        S.draw.line(gr, ax.L, ax.Y(G), ax.R, ax.Y(G), "#b8c0cc", 1.4, [5, 4]);
        lab("g = 9,8 m/s²", ax.R - 4, ax.Y(G) - 9, "#8a95a3", "right");
        lab("a > 0 : vers le bas (il accélère) · a < 0 : vers le haut (il ralentit)", ax.L + 6, ax.B - 10, "#5f6b7a");
        if (J.tMin >= x0 && J.tMin <= x1){ var xm2 = ax.X(J.tMin), rt = xm2 > ax.R - 200; S.draw.dot(gr, xm2, ax.Y(J.amin), 4.5, P.violet); lab(S.fmt(J.amin, 1) + " m/s² ≈ " + S.fmt(-J.amin / G, 1) + " g vers le haut", rt ? xm2 - 8 : xm2 + 8, ax.Y(J.amin) + 2, P.violet, rt ? "right" : "left"); }
      }
      if (tO >= x0 && tO <= x1){ S.draw.line(gr, ax.X(tO), ax.T, ax.X(tO), ax.B, P.amber, 1.4, [4, 4]); lab("ouverture", ax.X(tO) + 5, (ax.T + ax.B) / 2, P.amber); }
      S.draw.fn(gr, ax, fy, "#c9d3e3", 2.2);
      S.draw.fn(gr, ax, function(tt){ return tt <= Tn ? fy(tt) : NaN; }, mode === "a" ? P.violet : mode === "h" ? P.teal : P.acc, 3);
      if (Tn >= x0 && Tn <= x1){ var xp = ax.X(Tn); S.draw.line(gr, xp, ax.T, xp, ax.B, "rgba(194,106,12,.55)", 1.2); S.draw.dot(gr, xp, ax.Y(fy(Tn)), 6, P.amber); PX.grip(gr, xp, ax.B, P.amber, null, 6); }

      /* ---------- lectures et commentaire (10 fois par seconde) ---------- */
      var now = Date.now();
      if (now - st.ro > 100 || !st.play){
        st.ro = now;
        var U = function(x){ return '<br><span class="u">' + x + "</span>"; };
        ro.set(0, fmtK(t < 0 ? h0.value : X.h) + " m");
        ro.set(1, S.fmt(X.v, 1) + ' <span class="u">m/s</span>' + U(S.fmt(X.v * 3.6, 0) + " km/h"));
        ro.set(2, Math.abs(X.a) < 0.05 ? "0 m/s²" : S.fmt(Math.abs(X.a), 1) + ' <span class="u">m/s²</span> ' + (X.a > 0 ? "↓" : "↑") + U(S.fmt(Math.abs(X.a) / G, 2) + " g " + (X.a > 0 ? "vers le bas" : "vers le haut")));
        ro.set(3, "P = " + fmtK(Pw) + ' <span class="u">N</span><br>R = ' + fmtK(R) + ' <span class="u">N</span>');
        var vlNow = pjVlim(M, X.S); ro.set(4, S.fmt(vlNow, 1) + ' <span class="u">m/s</span>' + U("S = " + S.fmt(X.S, X.S < 2 ? 2 : X.S < 10 ? 1 : 0) + " m²"));
        ro.set(5, S.fmt(tO, 1) + ' <span class="u">s</span>' + U("jusqu'à " + fmtK(Math.round(J.hOpen / 10) * 10) + " m"));
        ro.set(6, S.fmt(-J.amin / G, 1) + ' <span class="u">g</span>' + U(S.fmt(-J.amin, 0) + " m/s² vers le haut"));
        ro.set(7, S.fmt(J.vLand, 1) + ' <span class="u">m/s</span>' + U("à t = " + S.fmt(tL, 0) + " s"));
        bOpen.disabled = !(t > 0.3 && t < tO); bOpen.textContent = t >= tO ? "Parachute ouvert" : "Ouvrir le parachute";
        bPause.textContent = st.play ? "❚❚ Pause" : "▶ Lecture";
        var n;
        if (t < 0) n = "Le parachutiste va sauter de " + fmtK(h0.value) + " m. Au départ v = 0 : la résistance de l'air R est nulle, seul le poids agit.";
        else if (t < tO){
          if (X.a > 0.02 * G) n = "R &lt; P : la somme des forces est vers le bas, il accélère. a = " + S.fmt(X.a, 1) + " m/s², moins que g, car l'air freine déjà, de plus en plus.";
          else if (X.a < -0.02 * G) n = "Il vient de changer de position : sa surface augmente, R &gt; P, il ralentit jusqu'à la nouvelle vitesse limite (" + S.fmt(vlNow, 1) + " m/s).";
          else n = "R = P : les forces se compensent. Principe d'inertie : il tombe à vitesse constante, la vitesse limite (" + S.fmt(X.v * 3.6, 0) + " km/h). Il ne s'arrête pas !";
        } else if (t < tL){
          if (X.a < -0.02 * G) n = "La voile s'ouvre : S passe de " + S.fmt(J.S[Math.round(tO / PJ_DT)], 2) + " à " + S.fmt(sc.value, 0) + " m². R &gt; P : la somme des forces est vers le haut, il <b>ralentit</b> (jusqu'à " + S.fmt(-J.amin / G, 1) + " g). Il descend toujours : il ne remonte pas.";
          else if (X.a > 0.02 * G) n = "R &lt; P : il accélère encore un peu vers la vitesse limite sous voile.";
          else n = "Sous voile, R = P de nouveau : nouvelle vitesse limite, " + S.fmt(pjVlim(M, sc.value), 1) + " m/s (" + S.fmt(pjVlim(M, sc.value) * 3.6, 0) + " km/h).";
        } else n = "Atterrissage à " + S.fmt(J.vLand, 1) + " m/s (" + S.fmt(J.vLand * 3.6, 0) + " km/h) : comme un saut d'une hauteur de " + S.fmt(J.vLand * J.vLand / (2 * G), 1) + " m. Il plie les jambes.";
        if (n !== st.note){ st.note = n; nt.set(n, t >= tO && t < tL && X.a < -0.02 * G ? "warn" : ""); }
      }
    });
  }
});
})();
