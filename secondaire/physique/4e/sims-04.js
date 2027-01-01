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
/* Physique 4e · chapitre 4 · Énergie cinétique et potentielle */
(function(){
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.LABC = window.LABC || (function(){
  var F = "Mulish, system-ui, sans-serif", X = {};
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.LINE = "#c9d1dc"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + F; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  /* hauteur du canevas selon sa largeur */
  X.adapt = function(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m0 = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m0) return [+m0[1], +m0[2], +m0[3]]; h = String(h); if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.hex = hex;
  /* palette de nuit du mode studio (k.canvas(h, {studio:true})) : X.dk(ctx) dit si elle est active ; X.raw(ctx, fn) dessine
     sans traduction automatique, pour les couleurs de décor choisies ici (cartes bleu nuit, métal sombre, écrans, ombres) */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)", m0:"#2c3849", m1:"#19212e", scr:"#0d1b15", txt:"#a6f0c0"};
  X.nhex = function(col){ var v = SFA.night(col, "f"), m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v); return m ? "#" + ((1 << 24) + (+m[1] << 16) + (+m[2] << 8) + +m[3]).toString(16).slice(1) : v; };
  X.shade = function(h, f){ var c = hex(h); return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  X.rgba = function(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; };
  X.rgb = function(v){ return "rgb(" + v.map(function(x){ return Math.round(255 * X.clamp(x, 0, 1)); }).join(",") + ")"; };
  /* fond clair du labo : dégradé très doux et quadrillage léger */
  X.bg = function(ctx, W, H, grid){
    if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); if (grid !== false) X.raw(ctx, function(){ ctx.strokeStyle = X.N.grid; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); }); return; }
    ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H);
    if (grid !== false){ ctx.strokeStyle = "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); } };
  /* fond blanc uni du schéma */
  X.paper = function(ctx, W, H){ if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); return; } ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H); };
  /* ombre portée douce, elliptique */
  X.shadow = function(ctx, x, y, rx, ry, a){ if (rx <= 0 || ry <= 0) return; if (X.dk(ctx) && !ctx._raw){ X.raw(ctx, function(){ X.shadow(ctx, x, y, rx, ry, Math.min(0.6, (a == null ? 0.25 : a) * 2.2)); }); return; } ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = X.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + (a == null ? 0.25 : a) + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.glow = function(ctx, x, y, r, col, a){ if (r <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = X.rad(ctx, x, y, 0, r, [[0, col], [1, X.rgba(col.charAt(0) === "#" ? col : "#ffffff", 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.ball = function(ctx, x, y, r, col){ if (r <= 0) return; if (X.dk(ctx) && !ctx._raw){ var cn = X.nhex(col); X.raw(ctx, function(){ X.ball(ctx, x, y, r, cn); }); return; } ctx.fillStyle = X.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.05, [[0, X.shade(col, 0.5)], [0.4, col], [1, X.shade(col, -0.45)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* boîtier d'instrument : face légèrement bombée, ombre portée */
  X.box = function(ctx, x, y, w, h, col, r){
    /* studio : métal sombre (boîtier gris) ou teinte de nuit assombrie (boîtier coloré), liseré fin */
    if (X.dk(ctx)){ var c0 = hex(col), gr = Math.max(c0[0], c0[1], c0[2]) - Math.min(c0[0], c0[1], c0[2]) < 40, cn = gr ? null : X.nhex(col);
      X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = gr ? X.lin(ctx, x, y, x, y + h, [[0, X.N.m0], [1, X.N.m1]]) : X.lin(ctx, x, y, x, y + h, [[0, X.shade(cn, -0.25)], [1, X.shade(cn, -0.5)]]); ctx.fill(); ctx.restore();
        X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = X.lin(ctx, x, y, x, y + h, [[0, X.shade(col, 0.18)], [1, X.shade(col, -0.12)]]); ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = "rgba(15,27,45,.18)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* écran d'afficheur */
  X.lcd = function(ctx, x, y, w, h, txt, s, col){
    if (X.dk(ctx)){ var tc = col ? SFA.night(col, "f") : X.N.txt; X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.N.scr; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:tc, a:"right"}); }); return; }
    X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.lin(ctx, 0, y, 0, y + h, [[0, "#1d2a24"], [1, "#26352d"]]); ctx.fill(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:col || "#9ff0b8", a:"right"}); };
  /* texte avec indices : « U_s », « R_{ch} » */
  function parts(t){ var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)/g, m, last = 0; t = String(t); while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push([m[1] != null ? m[1] : m[2], 1]); last = re.lastIndex; } if (last < t.length) out.push([t.slice(last), 0]); return out; }
  X.tw = function(ctx, t, s, w){ ctx.save(); var v = 0; parts(t).forEach(function(p){ ctx.font = X.font(p[1] ? s * 0.72 : s, w); v += ctx.measureText(p[0]).width; }); ctx.restore(); return v; };
  /* texte : o = {s, w, c, a (align), b (baseline), halo} */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle";
    P.forEach(function(p){ var ss = p[1] ? s * 0.72 : s, yy = y + (p[1] ? s * 0.28 : 0); ctx.font = X.font(ss, w);
      if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(p[0], x0, yy); }
      ctx.fillStyle = o.c || X.INK; ctx.fillText(p[0], x0, yy); x0 += ctx.measureText(p[0]).width; });
    ctx.restore(); return tw; };
  /* carte blanche ombrée */
  X.card = function(ctx, x, y, w, h, o){ o = o || {};
    /* studio : carte bleu nuit un peu plus claire que le fond, liseré fin, sans ombre */
    if (X.dk(ctx) && (!o.fill || /^#f{3}(f{3})?$|^rgba?\(255, ?255, ?255/i.test(o.fill))){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = X.N.card; ctx.fill(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sh == null ? 0.12 : o.sh) + ")"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = o.fill || "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* étiquette en pastille ; renvoie sa largeur. o = {s, w, c, bg, a, dot} */
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, tw = X.tw(ctx, t, s, o.w || 800), pad = 7, dw = o.dot ? 13 : 0, w = tw + pad * 2 + dw, h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    if (X.dk(ctx) && !o.bg) X.raw(ctx, function(){ ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = X.N.tag; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); });
    else { ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.94)"; ctx.fill(); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
    if (o.dot){ ctx.fillStyle = o.dot; ctx.beginPath(); ctx.arc(x0 + pad + 4, y, 4, 0, 6.2832); ctx.fill(); }
    X.T(ctx, t, x0 + pad + dw, y + 0.5, {s:s, w:o.w || 800, c:o.c || X.INK, a:"left"}); return w; };
  X.tagW = function(ctx, t, o){ o = o || {}; return X.tw(ctx, t, o.s || 12, o.w || 800) + 14 + (o.dot ? 13 : 0); };
  /* flèche : trait + pointe pleine */
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, hs, dash){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; hs = Math.min(hs || 9, L * 0.6); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * hs * 0.8, y1 - Math.sin(a) * hs * 0.8); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(a - 0.4) * hs, y1 - Math.sin(a - 0.4) * hs); ctx.lineTo(x1 - Math.cos(a + 0.4) * hs, y1 - Math.sin(a + 0.4) * hs); ctx.closePath(); ctx.fill(); ctx.restore(); };
  X.line = function(ctx, pts, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  /* point sur une polyligne, à la fraction f de sa longueur */
  X.along = function(pts, f){ var L = 0, seg = [], i; for (i = 1; i < pts.length; i++){ var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; } var d = ((f % 1) + 1) % 1 * L; for (i = 0; i < seg.length; i++){ if (d <= seg[i]){ var u = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } d -= seg[i]; } return pts[pts.length - 1]; };
  /* poignée à attraper (cercle blanc cerclé) */
  X.grip = function(ctx, x, y, col, r){ r = r || 7; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); };
  /* titre de la carte du haut : grande valeur + phrase sobre en minuscules */
  X.head = function(ctx, x, y, w, h, big, small, o){ o = o || {}; X.card(ctx, x, y, w, h); var bs = o.bs || 24; X.T(ctx, big, x + 16, y + (small ? h * 0.38 : h / 2), {s:bs, w:800, a:"left", c:o.c || X.INK}); if (small) X.T(ctx, small, x + 16, y + h * 0.74, {s:o.ss || 13, w:600, a:"left", c:o.sc || X.MUT}); };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, onStart){ var d = {on:true, t:0}; d.stop = function(){ d.on = false; }; d.btn = k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; if (onStart) onStart(); }); return d; };
  return X;
})();
var G = 9.8;
var NODES = [[0,30],[28,0],[58,20],[78,4],[100,30]];
function seg(x){ for (var i = 0; i < NODES.length - 1; i++) if (x <= NODES[i + 1][0]) return i; return NODES.length - 2; }
function trY(x){ var i = seg(x), a = NODES[i], b = NODES[i + 1]; return a[1] + (b[1] - a[1]) * (1 - Math.cos(Math.PI * (x - a[0]) / (b[0] - a[0]))) / 2; }
function trD(x){ var i = seg(x), a = NODES[i], b = NODES[i + 1]; return (b[1] - a[1]) / 2 * Math.sin(Math.PI * (x - a[0]) / (b[0] - a[0])) * Math.PI / (b[0] - a[0]); }
function agm(a, b){ for (var i = 0; i < 30; i++){ var t = (a + b) / 2; b = Math.sqrt(a * b); a = t; } return a; }

SFA.sim({
  id:"p4-c04-montagnes-russes", ch:"c04", tag:"Classique",
  titre:"Montagnes russes : barres Ec, Ep, Em",
  resume:"Un chariot sans frottement : l'énergie passe de potentielle à cinétique et inversement.",
  but:"Glisse la ligne verte (hauteur de départ) ou attrape le wagon pour le lâcher de plus haut ou de plus bas. Le chariot est lâché sans vitesse. Regarde les barres. Déplace aussi le niveau de référence de E<sub>p</sub>.",
  aRetenir:"Sans frottement, E<sub>m</sub> = E<sub>c</sub> + E<sub>p</sub> reste constante : E<sub>c</sub> = ½·m·v², E<sub>p</sub> = m·g·h. Le chariot ne peut jamais dépasser sa hauteur de départ. Sa vitesse ne dépend pas de sa masse.",
  piege:"E<sub>p</sub> dépend du niveau choisi pour h = 0 : changer de référence change E<sub>p</sub> (et E<sub>m</sub>), mais jamais E<sub>c</sub> ni les échanges d'énergie. Si la hauteur de départ est inférieure à celle d'une bosse, le chariot ne la franchit pas.",
  build:function(k,S){
    var c = PX.canvas(k, 0.64, 0.95), b = k.canvas(120), st = {x:0, u:0, t:0}, Gr = {};
    var H0, m, ref;
    function reset(){ var h = H0 ? H0.value : 24; st.x = 28 / Math.PI * Math.acos(Math.max(-1, 1 - (30 - h) / 15)); st.u = 0; }
    H0 = k.slider("Hauteur de départ", 5, 29, 1, 24, "m", function(){ reset(); lp.play(); });
    m = k.slider("Masse du chariot (avec passagers)", 100, 800, 50, 400, "kg");
    ref = k.slider("Niveau de référence (E<sub>p</sub> = 0) à", 0, 10, 1, 0, "m");
    var ro = k.readouts(["Hauteur h", "Vitesse v", "Ec", "Ep (rapportée au niveau choisi)"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){
      var n = Math.ceil(dt / 0.004), d = dt / n, i;
      st.t += dt;
      for (i = 0; i < n; i++){
        var yd = trD(st.x), q = Math.sqrt(1 + yd * yd);
        st.u += -G * yd / q * d; st.x += st.u / q * d;
        if (st.x < 0){ st.x = 0; st.u = Math.abs(st.u); } if (st.x > 100){ st.x = 100; st.u = -Math.abs(st.u); }
      }
      k.redraw();
    });
    k.button("▶ / ❚❚", function(){ if (lp.running) lp.pause(); else lp.play(); }, true);
    k.button("↺ Relâcher", function(){ reset(); lp.play(); });
    reset(); lp.play();
    function setH(px, py){ H0.set(Math.max(5, Math.min(29, Math.round((Gr.gnd - py) / Gr.sc)))); reset(); lp.play(); }
    PX.drag(k, c, function(){ return [{x:Gr.x, y:Gr.y, r:14, set:setH}, {x:Gr.wx, y:Gr.wy, r:22, set:setH}]; });
    /* wagon : (0, 0) = point de contact sur le rail, x vers l'avant ; v = vitesse (bras levés quand ça va vite) */
    function wagon(ctx, Lw, v, t){
      var wr = Lw * 0.085, hb = Lw * 0.36, yb0 = -wr * 1.6, yt0 = yb0 - hb;
      /* passagers (derrière la carrosserie) */
      [[-0.2, "#2f7fd1", "#3b2a1c"], [0.16, "#e0a91a", "#c26a0c"]].forEach(function(p, j){
        var px = p[0] * Lw, hy = yt0 - Lw * 0.2, up = Math.min(1, Math.max(0, (v - 7) / 6)), wave = Math.sin(t * 9 + j * 2) * 0.25 * up;
        ctx.fillStyle = p[1]; PX.rr(ctx, px - Lw * 0.075, yt0 - Lw * 0.13, Lw * 0.15, Lw * 0.2, Lw * 0.05); ctx.fill();
        ctx.strokeStyle = p[1]; ctx.lineWidth = Lw * 0.045; ctx.lineCap = "round";
        [-1, 1].forEach(function(sg){ var ax = px + sg * Lw * 0.06, ay = yt0 - Lw * 0.1, ang = -Math.PI / 2 + sg * (0.35 + wave) * up + (1 - up) * sg * 1.2;
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + Math.cos(ang) * Lw * 0.15, ay + Math.sin(ang) * Lw * 0.15); ctx.stroke();
          ctx.fillStyle = "#f0c9a0"; ctx.beginPath(); ctx.arc(ax + Math.cos(ang) * Lw * 0.16, ay + Math.sin(ang) * Lw * 0.16, Lw * 0.028, 0, 6.2832); ctx.fill(); });
        ctx.fillStyle = "#f0c9a0"; ctx.beginPath(); ctx.arc(px, hy, Lw * 0.068, 0, 6.2832); ctx.fill();
        ctx.fillStyle = p[2]; ctx.beginPath(); ctx.arc(px - Lw * 0.008, hy - Lw * 0.018, Lw * 0.07, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
        if (j === 1){ ctx.beginPath(); ctx.moveTo(px - Lw * 0.06, hy - Lw * 0.02); ctx.quadraticCurveTo(px - Lw * 0.13 - up * Lw * 0.06, hy + Lw * 0.02, px - Lw * 0.1, hy + Lw * 0.07); ctx.lineWidth = Lw * 0.03; ctx.strokeStyle = p[2]; ctx.stroke(); }
        ctx.fillStyle = "#3b2a1c"; ctx.beginPath(); ctx.arc(px + Lw * 0.03, hy - Lw * 0.005, Lw * 0.009, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = "#3b2a1c"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(px + Lw * 0.03, hy + Lw * 0.02, Lw * 0.02 + up * Lw * 0.01, 0.2, Math.PI - 0.2); ctx.stroke();
      });
      /* barre de sécurité */
      ctx.strokeStyle = "#e3e7ed"; ctx.lineWidth = Lw * 0.03; ctx.beginPath(); ctx.moveTo(-Lw * 0.36, yt0 - Lw * 0.04); ctx.lineTo(Lw * 0.3, yt0 - Lw * 0.04); ctx.stroke();
      /* carrosserie */
      ctx.beginPath(); ctx.moveTo(-Lw * 0.48, yb0); ctx.lineTo(Lw * 0.36, yb0); ctx.quadraticCurveTo(Lw * 0.52, yb0, Lw * 0.5, yt0 + hb * 0.25);
      ctx.quadraticCurveTo(Lw * 0.47, yt0 - hb * 0.05, Lw * 0.34, yt0); ctx.lineTo(-Lw * 0.42, yt0); ctx.quadraticCurveTo(-Lw * 0.5, yt0, -Lw * 0.5, yt0 + hb * 0.25); ctx.lineTo(-Lw * 0.5, yb0 - 2); ctx.closePath();
      var gb = ctx.createLinearGradient(0, yt0, 0, yb0); gb.addColorStop(0, "#f05a44"); gb.addColorStop(0.55, "#c0321d"); gb.addColorStop(1, "#7f1d10");
      ctx.fillStyle = gb; ctx.fill(); ctx.strokeStyle = "#5c140a"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "#f4c542"; ctx.fillRect(-Lw * 0.48, yt0 + hb * 0.42, Lw * 0.95, hb * 0.14);
      ctx.fillStyle = "rgba(255,255,255,.35)"; PX.rr(ctx, -Lw * 0.4, yt0 + hb * 0.1, Lw * 0.7, hb * 0.16, hb * 0.08); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(Lw * 0.44, yt0 + hb * 0.62, Lw * 0.035, 0, 6.2832); ctx.fill();
      /* bogies et roues */
      ctx.fillStyle = "#3c4756"; ctx.fillRect(-Lw * 0.42, yb0 - 1, Lw * 0.84, wr * 0.8);
      [-0.3, 0.3].forEach(function(q){ var wx = q * Lw, ga = st.x * 2.1;
        ctx.fillStyle = "#1c2433"; ctx.beginPath(); ctx.arc(wx, -wr, wr, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = "#aab4c3"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(wx - Math.cos(ga) * wr * 0.7, -wr - Math.sin(ga) * wr * 0.7); ctx.lineTo(wx + Math.cos(ga) * wr * 0.7, -wr + Math.sin(ga) * wr * 0.7); ctx.stroke();
        ctx.fillStyle = "#aab4c3"; ctx.beginPath(); ctx.arc(wx, -wr, wr * 0.3, 0, 6.2832); ctx.fill(); });
    }
    k.draw(function(){
      var P = SFA.draw.palette, M = m.value, R = ref.value, Hh = H0.value, y = trY(st.x), ph = PX.phone(c);
      var pad = 12, gnd = c.H - 26, Lw = Math.max(56, Math.min(100, c.W * 0.16)), sc = (gnd - Lw * 0.8 - 8) / 30, RX = function(x){ return pad + x / 100 * (c.W - 2 * pad); }, RY = function(h){ return gnd - h * sc; };
      var ctx = c.ctx, x, i;
      c.clear();
      /* ciel, soleil, nuages qui dérivent, collines, parc */
      PX.bg(c, "#8fc3ee", "#e6f2fb");
      S.draw.glow(c, c.W * 0.86, c.H * 0.16, 60, "#ffd75e", 0.6); ctx.fillStyle = "#ffe07a"; ctx.beginPath(); ctx.arc(c.W * 0.86, c.H * 0.16, 16, 0, 6.2832); ctx.fill();
      [[0.1, 0.12, 1], [0.45, 0.07, 0.8], [0.7, 0.2, 1.1]].forEach(function(q, j){ var xx = ((q[0] * c.W + st.t * (6 + j * 3)) % (c.W + 120)) - 60; PX.cloud(c, xx, q[1] * c.H + 10, q[2] * (ph ? 0.75 : 1), 0.9); });
      ctx.fillStyle = "#b9d9a5"; ctx.beginPath(); ctx.moveTo(0, gnd); for (x = 0; x <= c.W; x += 10) ctx.lineTo(x, gnd - 30 - 22 * Math.sin(x / c.W * 5.5 + 1) - 10 * Math.sin(x / c.W * 13)); ctx.lineTo(c.W, gnd); ctx.closePath(); ctx.fill();
      for (i = 0; i < 7; i++){ var tx = (i + 0.4) / 7 * c.W + (i % 2) * 14, th = 18 + (i * 7) % 12; ctx.fillStyle = "#6d4c2f"; ctx.fillRect(tx - 2, gnd - th * 0.6, 4, th * 0.6); ctx.fillStyle = i % 2 ? "#4f9a5d" : "#3f8a50"; ctx.beginPath(); ctx.arc(tx, gnd - th * 0.75, th * 0.42, 0, 6.2832); ctx.fill(); }
      PX.ground(c, gnd + 4, "#7fb069", c.H - gnd - 4);
      /* piliers et entretoises */
      var pil = []; for (x = 3; x <= 97; x += ph ? 9.4 : 6.25) pil.push([RX(x), RY(trY(x)) + 7]);
      ctx.strokeStyle = "#9aa5b4"; ctx.lineWidth = 1.2;
      for (i = 0; i + 1 < pil.length; i++){ var a = pil[i], bq = pil[i + 1], lo = gnd + 4; if (lo - Math.max(a[1], bq[1]) > 20){ ctx.beginPath(); ctx.moveTo(a[0], a[1] + 6); ctx.lineTo(bq[0], lo - 2); ctx.moveTo(bq[0], bq[1] + 6); ctx.lineTo(a[0], lo - 2); ctx.stroke(); } }
      pil.forEach(function(p){ if (gnd + 4 - p[1] < 4) return; ctx.fillStyle = PX.lin(c, p[0] - 3, 0, p[0] + 3, 0, [[0, "#c9d1dc"], [1, "#7d8899"]]); ctx.fillRect(p[0] - 3, p[1], 6, gnd + 4 - p[1]); ctx.fillStyle = "#5f6b7a"; ctx.fillRect(p[0] - 5, gnd + 1, 10, 4); });
      /* rails : poutre, traverses, rail */
      var pts = []; for (x = 0; x <= 100.001; x += 0.25) pts.push([RX(x), RY(trY(x))]);
      ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.beginPath(); pts.forEach(function(p, j){ j ? ctx.lineTo(p[0], p[1] + 6) : ctx.moveTo(p[0], p[1] + 6); }); ctx.strokeStyle = "#8a1f12"; ctx.lineWidth = 7; ctx.stroke(); ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 4; ctx.stroke();
      ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 2;
      for (j = 0; j < pts.length; j += 4){ var p0 = pts[Math.max(0, j - 1)], p1 = pts[Math.min(pts.length - 1, j + 1)], an = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]); ctx.beginPath(); ctx.moveTo(pts[j][0] + Math.sin(an) * 1, pts[j][1] - Math.cos(an) * 1); ctx.lineTo(pts[j][0] - Math.sin(an) * 7, pts[j][1] + Math.cos(an) * 7); ctx.stroke(); }
      var j;
      ctx.beginPath(); pts.forEach(function(p, jj){ jj ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.strokeStyle = "#3c4756"; ctx.lineWidth = 3.4; ctx.stroke(); ctx.strokeStyle = "#dfe5ec"; ctx.lineWidth = 1.2; ctx.stroke();
      /* lignes : hauteur de départ et niveau de référence */
      S.draw.line(c, pad, RY(Hh), c.W - pad, RY(Hh), P.green, 1.5, [6, 4]); Gr.x = c.W - 40; Gr.y = RY(Hh); Gr.gnd = gnd; Gr.sc = sc; PX.grip(c, Gr.x, Gr.y, P.green, null, 7); P4.label(c, "hauteur de départ", c.W - 16, RY(Hh) - 9, P.green, "right");
      S.draw.line(c, pad, RY(R), c.W - pad, RY(R), P.violet, 1.5, [2, 4]); P4.label(c, "Ep = 0", 18, RY(R) - 9, P.violet, "left");
      /* wagon : roues avant et arrière posées sur le rail */
      var cum = [0]; for (j = 1; j < pts.length; j++) cum.push(cum[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]));
      function at(s){ s = Math.max(0, Math.min(cum[cum.length - 1], s)); var lo2 = 0, hi2 = cum.length - 1; while (hi2 - lo2 > 1){ var md = (lo2 + hi2) >> 1; if (cum[md] < s) lo2 = md; else hi2 = md; } var u = (s - cum[lo2]) / Math.max(1e-9, cum[hi2] - cum[lo2]); return [pts[lo2][0] + (pts[hi2][0] - pts[lo2][0]) * u, pts[lo2][1] + (pts[hi2][1] - pts[lo2][1]) * u]; }
      var fi = st.x / 0.25, i0 = Math.min(pts.length - 2, Math.floor(fi)), s0 = cum[i0] + (cum[i0 + 1] - cum[i0]) * (fi - i0);
      var pb = at(s0 - Lw * 0.3), pf = at(s0 + Lw * 0.3), ang = Math.atan2(pf[1] - pb[1], pf[0] - pb[0]), cx = (pb[0] + pf[0]) / 2, cy = (pb[1] + pf[1]) / 2;
      var Ep = M * G * (y - R), Ec = Math.max(0, M * G * (Hh - y)), Em = M * G * (Hh - R), v = Math.sqrt(2 * Ec / M);
      if (v > 6){ ctx.save(); ctx.strokeStyle = "rgba(255,255,255," + Math.min(0.8, (v - 6) / 12) + ")"; ctx.lineWidth = 2; var dir = st.u >= 0 ? -1 : 1;
        for (j = 0; j < 4; j++){ var oy = -Lw * (0.12 + j * 0.09), sx = cx + dir * Lw * 0.55 * Math.cos(ang) - oy * Math.sin(ang), sy = cy + dir * Lw * 0.55 * Math.sin(ang) + oy * Math.cos(ang), ln = Lw * (0.25 + 0.03 * v) * (0.6 + 0.4 * Math.sin(st.t * 20 + j));
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + dir * ln * Math.cos(ang), sy + dir * ln * Math.sin(ang)); ctx.stroke(); } ctx.restore(); }
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); wagon(ctx, Lw, v, st.t); ctx.restore();
      Gr.wx = cx + Math.sin(ang) * Lw * 0.3; Gr.wy = cy - Math.cos(ang) * Lw * 0.3;
      S.draw.label(c, S.fmt(v * 3.6, 0) + " km/h", cx + Math.sin(ang) * Lw * 1.05 + Math.cos(ang) * Lw * 0.55, cy - Math.cos(ang) * Lw * 1.05 + Math.sin(ang) * Lw * 0.55, {color:P.ink, size:11});
      var big = Math.max(M * G * 30, 1);
      P4.bars(b, [{n:"Ep", v:Ep / 1000, col:P.green}, {n:"Ec", v:Ec / 1000, col:P.red}, {n:"Em", v:Em / 1000, col:P.acc}], {lo:-M * G * 10 / 1000, hi:big / 1000, unit:"kJ", fmt:function(q){ return S.fmt(q, 1); }});
      ro.set(0, S.fmt(y, 1) + " m"); ro.set(1, S.fmt(v, 1) + " m/s = " + S.fmt(v * 3.6, 0) + " km/h"); ro.set(2, S.fmt(Ec / 1000, 1) + " kJ"); ro.set(3, S.fmt(Ep / 1000, 1) + " kJ");
      nt.set(Hh < 20 ? "Départ à " + Hh + " m : la 2e bosse (20 m) est trop haute, le chariot fait des allers-retours dans la 1re vallée." : Hh <= 20.5 ? "Départ à 20 m : le chariot arrive tout juste au sommet de la bosse." : "Départ à " + Hh + " m : le chariot franchit la 2e bosse (20 m) et ressort avec de la vitesse.", Hh < 20 ? "warn" : "");
    });
  }
});

/* <v8 p4-c04-pendule> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma 2D plat » : une grosse boule, ses positions à intervalles de temps égaux, et dessous le puits d'énergie aligné sur elle */
var H = 620, g0 = 9.8, CV = "#1a5fa8", CC = "#b5590a", CQ = "#f08a24", CP = "#0f7a5c", CG = "#22a874", nz = D.nz;
SFA.sim({
  id:"p4-c04-pendule", ch:"c04", tag:"Animation",
  titre:"Le pendule : Ec et Ep qui s'échangent",
  resume:"Lâchée à 40°, la boule passe en bas à 2,62 m/s, qu'elle pèse 0,5 kg ou 2 kg : seule la hauteur de départ compte.",
  but:"Attrape la boule, écarte-la et lâche-la. Dessous, la barre se partage entre énergie cinétique et énergie potentielle. Change la longueur du fil et la masse : qu'est-ce qui change la vitesse en bas ?",
  aRetenir:"Au point bas, E<sub>p</sub> est minimale et E<sub>c</sub> maximale : v = √(2·g·L·(1 − cos θ₀)). Cette vitesse ne dépend pas de la masse. À l'amplitude maximale, v = 0 et E<sub>p</sub> est maximale.",
  piege:"« Un pendule plus lourd va plus vite » : faux, la masse s'élimine dans ½·m·v² = m·g·h. La période, pour de petites amplitudes, ne dépend ni de la masse ni de l'amplitude (T ≈ 2π·√(L/g)). Modèle sans frottement.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, P = {}, drag = false, run = true, ph = 0, sg = 1, mv = 0.5, ad = 40, tab = {k:""}, zo = null;
    var th0 = k.slider("Amplitude θ₀", 5, 80, 5, 40, "°", function(){ stop(); relache(); }), L = k.slider("Longueur du fil L", 0.5, 3, 0.1, 1.5, "m", function(){ stop(); relache(); }), m = k.slider("Masse de la boule", 0.1, 2, 0.1, 0.5, "kg", function(){ stop(); });
    k.button("▶ / ❚❚", function(){ stop(); run = !run; }, true); k.button("↺ Relâcher", function(){ stop(); relache(); });
    var demo = D.demo(k, function(){ th0.set(40); L.set(1.5); sg = 1; run = true; drive(0); }), ro = k.readouts(["v au point bas (formule)", "v maintenant", "Période T (valeur exacte)", "T ≈ 2π√(L/g)"]), nt = D.note(k);
    function stop(){ if (demo.on){ m.set(Math.round(mv * 10) / 10); th0.set(ad > 50 ? 60 : 40); } demo.stop(); mv = +m.value; ad = +th0.value; } function relache(){ ph = 0; run = true; }
    /* ---- mouvement exact : une période intégrée une fois (Runge-Kutta), puis lue selon la phase ---- */
    function agm(a, b){ for (var i = 0; i < 30; i++){ var z = (a + b) / 2; b = Math.sqrt(a * b); a = z; } return a; }
    function mouv(a0, l){ var ky = a0 + "/" + l; if (tab.k !== ky){ var T = 2 * Math.PI * Math.sqrt(l / g0) / agm(1, Math.cos(a0 / 2)), N = 800, d = T / N, a = a0, w = 0, A = [a0], i, q = g0 / l, f = function(z){ return -q * Math.sin(z); }; for (i = 0; i < N; i++){ var k1 = w, l1 = f(a), k2 = w + d / 2 * l1, l2 = f(a + d / 2 * k1), k3 = w + d / 2 * l2, l3 = f(a + d / 2 * k2), k4 = w + d * l3, l4 = f(a + d * k3); a += d / 6 * (k1 + 2 * k2 + 2 * k3 + k4); w += d / 6 * (l1 + 2 * l2 + 2 * l3 + l4); A.push(a); } tab = {k:ky, T:T, A:A, N:N}; } return tab; }
    function theta(M, p){ p -= Math.floor(p); var x = p * M.N, i = Math.min(M.N - 1, Math.floor(x)); return M.A[i] + (M.A[i + 1] - M.A[i]) * (x - i); }
    /* ---- démo : la phase (en périodes) suit le temps ; arrêts en haut et en bas ---- */
    var KF = [[0, 0], [3.8, 1.5], [7.4, 1.5], [8.6, 1.75], [11.4, 1.75], [12.2, 2], [13.4, 2], [15.2, 2.25], [18.2, 2.25], [19, 2.5], [20.4, 2.5], [21.6, 2.75], [23.2, 2.75], [28, 2.75 + 4.8 / 2.638]];
    function drive(t){ var i = 1; while (i < KF.length - 1 && t > KF[i][0]) i++; ph = D.lerp(KF[i - 1][1], KF[i][1], D.u(t, KF[i - 1][0], KF[i][0])); mv = D.lerp(0.5, 2, D.ease(D.u(t, 12.3, 13.2))); ad = D.lerp(40, 60, D.ease(D.u(t, 19.1, 20.3))); var d5 = Math.round(ad / 5) * 5; if (+th0.value !== d5) th0.set(d5); var z = Math.round(mv * 10) / 10; if (+m.value !== z) m.set(z); }
    var TI = [[0, ["Plus lourde, va-t-elle plus vite ?"]],
      [3.8, [["En haut, "], ["elle s'arrête", CP]], ["là, toute l'énergie est potentielle : 1,72 J", "là, l'énergie est potentielle : 1,72 J"]],
      [8.6, [["En bas : "], ["2,62 m/s", CV]], ["là, toute l'énergie est cinétique : 1,72 J", "là, l'énergie est cinétique : 1,72 J"]],
      [11.5, "On passe de 0,5 kg à 2 kg"],
      [15.2, [["En bas : encore "], ["2,62 m/s", CV]], ["4 fois plus d'énergie, mais 4 fois plus de masse", "énergie × 4, masse × 4"]],
[18.3, "Et lâchée de plus haut ?"],
      [21.6, [["Non : "], ["seule la hauteur compte", CP]], ["lâchée à 60°, elle passe en bas à 3,83 m/s", "à 60° : 3,83 m/s en bas"]]];
    /* ---- geste : la boule ---- */
    c.pointer(function(type, q){ var p = V.pt(q), on = P.b && Math.hypot(p.x - P.b[0], p.y - P.b[1]) < P.r + 14; if (type === "move"){ c.cv.style.cursor = on ? "grab" : "default"; return; }
      if (type === "down" && on){ stop(); drag = true; c.cv.style.cursor = "grabbing"; } if (type === "drag" && drag){ var a = Math.atan2(p.x - P.p[0], p.y - P.p[1]), d = D.clamp(Math.round(Math.abs(a) * 36 / Math.PI) * 5, 5, 80); sg = a < 0 ? -1 : 1; th0.set(d); ad = d; ph = 0; } if (type === "up" && drag){ drag = false; relache(); } });
    function boule(ctx, x, y, r, al){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; D.disc(ctx, x, y, r, "#b23a2b"); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip(); D.disc(ctx, x - r * 0.16, y - r * 0.2, r, "#d9503d"); D.disc(ctx, x - r * 0.34, y - r * 0.4, r * 0.34, "rgba(255,255,255,.38)"); ctx.restore(); }); }
    /* ---- image ---- */
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), l = +L.value, A0 = ad * Math.PI / 180, M = mouv(A0, l), hm = l * (1 - Math.cos(A0)), vb = Math.sqrt(2 * g0 * hm), a = sg * (drag ? A0 : theta(M, ph)), hh = l * (1 - Math.cos(a)), Em = mv * g0 * hm, Ep = Math.min(Em, mv * g0 * hh), Ec = Em - Ep, v = Math.sqrt(2 * Ec / mv), fp = ph - Math.floor(ph), sens = sg * (fp < 0.5 ? -1 : 1), mJ = Em < 0.1, nE = mJ ? 1 : Em < 9.995 ? 2 : 1, J = function(z){ z *= mJ ? 1000 : 1; return (z < 0.5 * Math.pow(10, -nE) ? "0" : D.fx(z, nE)) + (mJ ? " mJ" : " J"); }, sh = hm < 0.1 ? D.fx(hm * 100, 1) + " cm" : D.fx(hm, 2) + " m", i; if (v < 0.004 * vb) v = 0;
      if (on && !h[2]){ D.card(ctx, 10, 10, W - 20, 72); var tx = typeof h[1] === "string" ? h[1] : h[1][0], hs = mob ? 23 : 27; while (hs > 15 && D.tw(ctx, tx, hs, 800) > W - 46) hs -= 0.5; ctx.save(); ctx.globalAlpha = D.u(t, h[0], h[0] + 0.3); D.T(ctx, tx, 24, 46, {s:hs, w:800, a:"left"}); ctx.restore(); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, [["En bas : "], [D.fx(vb, 2) + " m/s", CV]], ["v = √{2·g·h} avec h = " + sh + " : la masse n'y est pas", "v = √{2·g·h}, h = " + sh]);
      /* échelle : le pendule entier tient dans la largeur ; elle glisse doucement quand on change un réglage */
      var R0 = mob ? 21 : 25, rb = R0 * D.clamp(Math.pow(mv / 0.5, 1 / 3), 0.68, 1.5), px = W / 2, py = mob ? 116 : 108, y0 = 394, but = Math.min(Math.min(mob ? 236 : 252, (W / 2 - R0 * 1.5 - 8) / Math.sin(Math.max(A0, 0.6))) * (0.72 + 0.28 * Math.sqrt((l - 0.5) / 2.5)), y0 - py - rb - 28); zo = zo == null || on ? but : zo + (but - zo) * Math.min(1, (dt || 0.02) * 9); var r = zo, e = r / l, bx = px + r * Math.sin(a), by = py + r * Math.cos(a), yb = py + r, xm = r * Math.sin(A0); P = {b:[bx, by], r:rb, p:[px, py]};
      /* niveau du point bas, verticale, trajectoire, angle */
      D.line(ctx, [[18, yb], [W - 18, yb]], CP, 1.4, [3, 5]); D.line(ctx, [[px, py], [px, yb]], "#aab4c2", 1.5, [5, 5]);
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#5d7aa3" : "#b9c3d0"; ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(px, py, r, Math.PI / 2 - A0, Math.PI / 2 + A0); ctx.stroke(); ctx.setLineDash([]); });
      for (i = 0; i <= 7; i++){ var g = theta(M, i / 14), gx = px + r * Math.sin(g), gy = py + r * Math.cos(g); D.line(ctx, [[px, py], [gx, gy]], dk ? "rgba(150,175,215,.20)" : "rgba(95,107,122,.16)", 1); boule(ctx, gx, gy, rb, dk ? 0.20 : 0.15); }
      var ra = mob ? 46 : 54; D.raw(ctx, function(){ ctx.strokeStyle = D.nt(ctx, D.INK); ctx.lineWidth = 2; ctx.beginPath(); if (sg > 0) ctx.arc(px, py, ra, Math.PI / 2 - A0, Math.PI / 2); else ctx.arc(px, py, ra, Math.PI / 2, Math.PI / 2 + A0); ctx.stroke(); }); D.T(ctx, nz(ad, 0) + "°", px + sg * Math.sin(Math.min(1.45, A0 + 0.27)) * (ra + 11), py + Math.cos(Math.min(1.45, A0 + 0.27)) * (ra + 11), {s:15, w:800, c:D.INK, halo:D.dk(ctx) ? "#0f1a2c" : "#f0f3f7"});
      /* plafond hachuré */
      var lp = mob ? 62 : 80; D.line(ctx, [[px - lp, py - 8], [px + lp, py - 8]], D.INK, 3); for (i = -lp + 8; i <= lp; i += 11) D.line(ctx, [[px + i, py - 9], [px + i - 7, py - 17]], D.MUT, 1.3);
      /* hauteur au-dessus du point bas */
      var hx = px + sg * xm, hy = py + r * Math.cos(A0), hl = yb + rb + 13, ht = "h = " + sh, hw = D.tw(ctx, ht, 15, 800) / 2; if (yb - hy > 12){ D.arrow(ctx, hx, hy + 2, hx, yb, CP, 2.6, 9); D.arrow(ctx, hx, yb - 2, hx, hy, CP, 2.6, 9); } D.T(ctx, ht, D.clamp(hx, 16 + hw, W - 16 - hw), hl, {s:15, w:800, c:CP, halo:true});
      D.line(ctx, [[px, py], [bx, by]], D.INK, 3.2); D.disc(ctx, px, py, 5.5, D.INK); boule(ctx, bx, by, rb, 1); D.raw(ctx, function(){ D.T(ctx, nz(Math.round(mv * 10) / 10, 1) + " kg", bx, by + 0.5, {s:rb < 19 ? 12.5 : mob ? 13 : 14, w:800, c:"#ffffff", halo:"rgba(120,30,20,.55)", hw:3}); });
      /* vitesse : tangente au cercle */
      if (v > 0.03 * vb){ var lv = v * 86 / Math.max(vb, 2.6), cx = Math.cos(a) * sens, cy = -Math.sin(a) * sens, x1 = bx + cx * (rb + lv * 0.72), y1 = by + cy * (rb + lv * 0.72); D.arrow(ctx, bx + cx * (rb + 1), by + cy * (rb + 1), x1, y1, CV, 5, 15); if (lv > 36) D.T(ctx, "v", x1 - cy * sens * 15 - cx * 6, y1 - 15, {s:18, w:800, c:CV, halo:true}); } else if (!drag) D.T(ctx, "v = 0", bx - (bx > px ? 1 : -1) * (rb + 10), by - rb - 2, {s:16, w:800, c:CV, a:bx > px ? "right" : "left", halo:true});
      if (!on && !run || drag) D.appel(ctx, bx, by, rb + 3, CV, T0);
      /* ---- carte : le puits d'énergie, aligné sur la boule ---- */
      var B = 588, T = 446, eb = Em / 1, Y = function(z){ return B - z / eb * (B - T); }, C = [], n = 48; D.card(ctx, 14, y0, W - 28, H - y0 - 12, 14); D.T(ctx, "Ec = " + J(Ec), 30, y0 + 21, {s:mob ? 16 : 18, w:800, c:CC, a:"left"}); D.T(ctx, "Ep = " + J(Ep), W - 30, y0 + 21, {s:mob ? 16 : 18, w:800, c:CP, a:"right"});
      for (i = -n; i <= n; i++){ var z = A0 * i / n; C.push([px + r * Math.sin(z), Y(mv * g0 * l * (1 - Math.cos(z)))]); }
      D.raw(ctx, function(){ ctx.beginPath(); C.forEach(function(q, j){ ctx[j ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = dk ? "rgba(240,138,36,.20)" : "rgba(240,138,36,.16)"; ctx.fill(); ctx.beginPath(); ctx.moveTo(C[0][0], B); C.forEach(function(q){ ctx.lineTo(q[0], q[1]); }); ctx.lineTo(C[2 * n][0], B); ctx.closePath(); ctx.fillStyle = dk ? "rgba(34,168,116,.24)" : "rgba(34,168,116,.17)"; ctx.fill(); });
      D.line(ctx, [[26, B], [W - 26, B]], D.MUT, 1.5); D.line(ctx, [[26, Y(Em)], [W - 26, Y(Em)]], CV, 2.6); D.line(ctx, C, CG, 3.2);
      D.T(ctx, "total : " + J(Em), px, T - 12, {s:14.5, w:800, c:CV});
      if (on && t >= 13.2 && t < 18.3){ D.line(ctx, [[26, Y(Em / 4)], [W - 26, Y(Em / 4)]], CV, 1.6, [6, 5]); var xq = px - r * Math.sin(Math.acos(1 - (1 - Math.cos(A0)) / 4)); D.T(ctx, D.pick(ctx, ["avant : 1,72 J", "1,72 J"], 14, 800, xq - 34), xq - 2, Y(Em / 4) + 14, {s:14, w:800, c:CV, a:"right"}); }
      /* la barre sous la boule : Ep en bas, Ec au-dessus */
      var bw = mob ? 20 : 24, yp = Y(Ep); if (y0 - by - rb > 12) D.line(ctx, [[bx, by + rb + 4], [bx, y0 - 3]], dk ? "#5d7aa3" : "#aab4c2", 1.5, [3, 4]); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx - bw / 2, Y(Em), bw, B - Y(Em), 5); ctx.clip(); ctx.fillStyle = CQ; ctx.fillRect(bx - bw / 2, Y(Em), bw, yp - Y(Em)); ctx.fillStyle = CG; ctx.fillRect(bx - bw / 2, yp, bw, B - yp); ctx.restore(); ctx.strokeStyle = dk ? "#0f1a2c" : "#ffffff"; ctx.lineWidth = 2; D.rr(ctx, bx - bw / 2 - 1, Y(Em) - 1, bw + 2, B - Y(Em) + 2, 6); ctx.stroke(); }); D.dot(ctx, bx, yp, CG, 5.5); V.end();
      var Tp = 2 * Math.PI * Math.sqrt(l / g0); ro.set(0, on && t < 8.6 ? "?" : D.fx(vb, 2) + " m/s"); ro.set(1, D.fx(v, 2) + " m/s"); ro.set(2, D.fx(M.T, 2) + " s"); ro.set(3, D.fx(Tp, 2) + " s");
      nt(on && t < 8.6 ? "Les images pâles sont prises à intervalles de temps égaux : en bas elles sont plus écartées, la boule y va plus vite." : "La masse (" + nz(Math.round(mv * 10) / 10, 1) + " kg) n'intervient pas dans v ni dans T. Plus l'amplitude est grande, plus T exacte s'écarte de la formule des petits angles (" + D.fx((M.T / Tp - 1) * 100, 1) + " % ici).", ""); }
    k.draw(function(){ if (!demo.on){ mv = +m.value; ad = +th0.value; } render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (run && !drag) ph += dt / mouv(+th0.value * Math.PI / 180, +L.value).T; render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c04-pendule> */

SFA.sim({
  id:"p4-c04-ec-vitesse", ch:"c04", tag:"Piège",
  titre:"Doubler la vitesse : l'énergie cinétique ×4",
  resume:"Deux voitures de même masse roulent côte à côte, l'une deux fois plus vite : son énergie cinétique est quatre fois plus grande.",
  but:"Les deux voitures roulent sur deux voies. La courbe E<sub>c</sub>(v) se trace pendant que la voiture 2 accélère, et les barres comparent les énergies. Glisse les points 1 et 2 sur la courbe ou règle la masse et les deux vitesses. Regarde le rapport des énergies et la hauteur d'où il faudrait tomber pour avoir la même énergie.",
  aRetenir:"E<sub>c</sub> = ½·m·v² : proportionnelle à m, mais au CARRÉ de v. Vitesse ×2 → énergie ×4 ; vitesse ×3 → énergie ×9. Une vitesse v équivaut à une chute libre de hauteur h = v²/(2g).",
  piege:"Passer de 50 à 100 km/h ne double pas l'énergie du choc, elle est multipliée par 4. Il faut aussi convertir les km/h en m/s avant de calculer en joules (÷ 3,6).",
  build:function(k,S){
    var D = LABC, c = k.canvas(460, {studio:true}), G = 9.8;   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? 10 + 62 + 10 + 152 + 10 + 212 + 10 + 150 + 10 : 10 + 60 + 10 + 176 + 10 + 236 + 10; });
    function stop(){ demo.stop(); }
    function fitR(a, as, b, bs2, lab){ var x = c.ctx; return Math.max(D.tw(x, a, as, 800), D.tw(x, b, bs2, 600)) + D.tw(x, lab, 13, 800) + 80 < c.W; }   /* étiquette de droite de l'en-tête : seulement si elle a la place */
    var m = k.slider("Masse du véhicule", 500, 2000, 100, 1000, "kg", stop);
    var v1 = k.slider("Vitesse 1", 10, 130, 5, 50, "km/h", stop);
    var v2 = k.slider("Vitesse 2", 10, 130, 5, 100, "km/h", stop);
    var demo = D.demo(k, function(){ st.di = 0; st.dt = 0; st.from = null; v1.set(50); v2.set(50); race(); });
    var ro = k.readouts(["E<sub>c</sub> à la vitesse 1", "E<sub>c</sub> à la vitesse 2", "Rapport E<sub>c2</sub> / E<sub>c1</sub>", "Chute équivalente (vitesse 2)"]);
    var nt = k.note("", "");
    var st = {T:0, x1:0, x2:0, rt:0, hold:0, di:0, dt:0, from:null, drag:null, hint:true}, Gq = null;
    /* démo : 50/50, puis v2 → 100 (× 4), puis 40/120 (× 9) ; [v1, v2, durée de l'étape] */
    var SEQ = [[50, 50, 1.8], [50, 100, 4.8], [40, 120, 4.8]], C1 = "#0f7a5c", C2 = "#c8372d";
    function race(){ st.x1 = 0; st.x2 = 0; st.rt = 0; st.hold = 0; }
    v1.set(50); v2.set(50);
    function Ec(v){ return 0.5 * m.value * Math.pow(v / 3.6, 2) / 1000; }   /* kJ, v en km/h */
    c.pointer(function(type, p){
      if (!Gq) return;
      var inG = p.x >= Gq.L - 10 && p.x <= Gq.R + 10 && p.y >= Gq.T - 10 && p.y <= Gq.B + 10;
      if (type === "move"){ c.cv.style.cursor = inG ? "ew-resize" : "default"; return; }
      if (type === "down" && inG){ demo.stop(); st.hint = false; var vv = (p.x - Gq.L) / (Gq.R - Gq.L) * 140; st.drag = Math.abs(vv - v1.value) <= Math.abs(vv - v2.value) ? v1 : v2; }
      if ((type === "down" || type === "drag") && st.drag){ var v = Math.round(D.clamp((p.x - Gq.L) / (Gq.R - Gq.L) * 140, 10, 130) / 5) * 5; st.drag.set(v); render(); }
      if (type === "up") st.drag = null;
    });
    /* voiture schématique vue de profil : carrosserie, vitres, roues qui tournent */
    function car(ctx, x, y, L, col, rot){
      var h = L * 0.26, wr = L * 0.11;
      D.shadow(ctx, x, y + 3, L * 0.58, 5, 0.3);
      ctx.save(); ctx.translate(x, y);
      ctx.beginPath(); ctx.moveTo(-L / 2, -wr * 0.6); ctx.lineTo(-L / 2, -h * 0.95); ctx.quadraticCurveTo(-L / 2, -h * 1.1, -L * 0.4, -h * 1.12);
      ctx.lineTo(-L * 0.24, -h * 1.15); ctx.lineTo(-L * 0.1, -h * 1.85); ctx.lineTo(L * 0.18, -h * 1.85); ctx.lineTo(L * 0.32, -h * 1.15); ctx.lineTo(L * 0.44, -h * 1.05);
      ctx.quadraticCurveTo(L / 2, -h, L / 2, -h * 0.6); ctx.lineTo(L / 2, -wr * 0.6); ctx.closePath();
      ctx.fillStyle = D.lin(ctx, 0, -h * 1.9, 0, 0, [[0, D.shade(col, 0.35)], [0.5, col], [1, D.shade(col, -0.25)]]); ctx.fill();
      ctx.strokeStyle = D.shade(col, -0.45); ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = D.lin(ctx, 0, -h * 1.75, 0, -h * 1.15, [[0, "#f2f8fd"], [1, "#b9cfe2"]]); ctx.beginPath(); ctx.moveTo(-L * 0.2, -h * 1.17); ctx.lineTo(-L * 0.085, -h * 1.72); ctx.lineTo(L * 0.02, -h * 1.72); ctx.lineTo(L * 0.02, -h * 1.17); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(L * 0.06, -h * 1.17); ctx.lineTo(L * 0.06, -h * 1.72); ctx.lineTo(L * 0.165, -h * 1.72); ctx.lineTo(L * 0.27, -h * 1.17); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = D.shade(col, -0.35); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L * 0.04, -h * 1.12); ctx.lineTo(L * 0.04, -wr * 0.9); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(-L * 0.44, -h * 1.02, L * 0.86, 2);
      ctx.fillStyle = "#ffe9a8"; ctx.fillRect(L / 2 - 4, -h * 0.9, 3, h * 0.22); ctx.fillStyle = "#c8372d"; ctx.fillRect(-L / 2 + 1, -h * 0.9, 3, h * 0.2);
      [-L * 0.3, L * 0.3].forEach(function(wx){ ctx.fillStyle = "#232a33"; ctx.beginPath(); ctx.arc(wx, -wr * 0.1, wr, 0, 6.2832); ctx.fill();
        ctx.fillStyle = "#aeb8c4"; ctx.beginPath(); ctx.arc(wx, -wr * 0.1, wr * 0.48, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = "#5c6672"; ctx.lineWidth = 1.6; ctx.beginPath(); for (var q = 0; q < 3; q++){ var a = rot + q * 2.094; ctx.moveTo(wx, -wr * 0.1); ctx.lineTo(wx + Math.cos(a) * wr * 0.46, -wr * 0.1 + Math.sin(a) * wr * 0.46); } ctx.stroke(); });
      ctx.restore();
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, i, M = m.value, a = v1.value, b = v2.value, e1 = Ec(a), e2 = Ec(b), rat = e2 / e1, rv = b / a;
      c.clear(); D.bg(ctx, W, H, 24);
      var ch = mob ? 62 : 60, ty = 10 + ch + 10, th = mob ? 152 : 176, gx, gy, gw, gh, bx, by, bw, bh;
      if (mob){ gx = 10; gy = ty + th + 10; gw = W - 20; gh = 212; bx = 10; by = gy + gh + 10; bw = W - 20; bh = H - by - 10; }
      else { gy = ty + th + 10; gh = H - gy - 10; gx = 10; gw = Math.round((W - 30) * 0.58); bx = gx + gw + 10; by = gy; bw = W - bx - 10; bh = gh; }
      function E1(x){ return S.fmt(x, 1) + " kJ"; }
      /* ---- piste : les deux voitures partent ensemble de la gauche ---- */
      D.card(ctx, 10, ty, W - 20, th);
      var tgw = D.tagW(ctx, "130 km/h", {s:12}), lx0 = 40, lx1 = W - 26 - tgw, lh = (th - 20) / 2, L = (mob ? 76 : 108) + (mob ? 14 : 22) * (M - 500) / 1500;
      [[a, st.x1, C1, "1"], [b, st.x2, C2, "2"]].forEach(function(q, j){
        var y0 = ty + 10 + j * lh, yr = y0 + lh - 10;
        ctx.fillStyle = D.lin(ctx, 0, y0 + 4, 0, yr + 4, [[0, "#eef1f5"], [1, "#dfe5ec"]]); D.rr(ctx, lx0, y0 + 4, lx1 - lx0, yr - y0 + 2, 6); ctx.fill();
        ctx.strokeStyle = "rgba(95,107,122,.35)"; ctx.lineWidth = 1; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(lx0 + 6, yr + 2.5); ctx.lineTo(lx1 - 6, yr + 2.5); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "rgba(19,35,58,.5)"; ctx.fillRect(lx1 - 10, y0 + 8, 3, yr - y0 - 4);
        D.ball(ctx, 22, (y0 + yr) / 2 + 2, 11, q[2]); D.T(ctx, q[3], 22, (y0 + yr) / 2 + 2.5, {s:13, w:800, c:"#ffffff"});
        var xc = lx0 + 8 + L / 2 + q[1] * (lx1 - 16 - L - lx0 - 8), moving = q[1] < 1 && st.hold === 0;
        if (moving){ var nl = Math.max(1, Math.round(q[0] / 30)); ctx.strokeStyle = D.rgba(q[2], 0.35); ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.beginPath(); for (i = 0; i < nl; i++){ var yy = yr - 10 - i * 7, ll = 8 + q[0] * 0.16, x0l = Math.max(lx0 + 4, xc - L / 2 - 6 - ll); if (xc - L / 2 - 6 > x0l + 2){ ctx.moveTo(xc - L / 2 - 6, yy); ctx.lineTo(x0l, yy); } } ctx.stroke(); ctx.lineCap = "butt"; }
        car(ctx, xc, yr - 1, L, q[2], q[1] * (lx1 - lx0) / (L * 0.11));
        D.tag(ctx, S.fmt(q[0], 0) + " km/h", W - 18, (y0 + yr) / 2 + 2, {s:12, c:q[2], a:"right"});
      });
      /* ---- courbe E_c(v) ---- */
      D.card(ctx, gx, gy, gw, gh);
      var top = Ec(130) * 1.08, Lg = gx + 50, Rg = gx + gw - 16, Tg = gy + 34, Bg = gy + gh - 30;
      Gq = {L:Lg, R:Rg, T:Tg, B:Bg};
      function XX(v){ return Lg + v / 140 * (Rg - Lg); } function YY(e){ return Bg - e / top * (Bg - Tg); }
      D.T(ctx, "énergie cinétique E_c (kJ) selon la vitesse", gx + 12, gy + 15, {s:mob ? 11 : 12, w:800, a:"left", c:D.MUT});
      ctx.strokeStyle = "rgba(120,135,160,.16)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 20; i <= 140; i += 20){ ctx.moveTo(Math.round(XX(i)) + 0.5, Tg); ctx.lineTo(Math.round(XX(i)) + 0.5, Bg); } ctx.stroke();
      ctx.strokeStyle = D.LINE; ctx.beginPath(); ctx.moveTo(Lg, Bg + 0.5); ctx.lineTo(Rg, Bg + 0.5); ctx.moveTo(Lg - 0.5, Tg - 4); ctx.lineTo(Lg - 0.5, Bg); ctx.stroke();
      for (i = 0; i <= 140; i += (mob ? 40 : 20)) D.T(ctx, String(i), XX(i), Bg + 11, {s:11, w:700, c:D.MUT});
      D.T(ctx, "v (km/h)", Rg, Bg + 23, {s:11, w:700, c:D.MUT, a:"right"});
      var stepE = top > 1500 ? 500 : top > 600 ? 200 : 100;
      for (var e = 0; e <= top; e += stepE) D.T(ctx, S.fmt(e, 0), Lg - 6, YY(e), {s:11, w:700, c:D.MUT, a:"right"});
      var full = [], done = [], vmax = Math.max(a, b); for (i = 0; i <= 70; i++){ var vv = i * 2; full.push([XX(vv), YY(Ec(vv))]); if (vv <= vmax) done.push([XX(vv), YY(Ec(vv))]); } done.push([XX(vmax), YY(Ec(vmax))]);
      D.line(ctx, full, "rgba(26,95,168,.25)", 2); D.line(ctx, done, D.BLUE, 3);
      var vl = Math.min(140, top / e1 * a); D.line(ctx, [[XX(0), YY(0)], [XX(vl), YY(e1 * vl / a)]], "rgba(95,107,122,.75)", 1.4, [5, 4]);
      /* légende de la droite en pointillés, dans un coin libre du graphique */
      /* légende courte en haut à gauche : la courbe n'y monte jamais (E_c faible aux petites vitesses) */
      var lgt = "si proportionnelle à v", lgx = Lg + 10, lgy = Tg + 26; D.line(ctx, [[lgx, lgy], [lgx + 18, lgy]], "rgba(95,107,122,.85)", 1.4, [5, 4]); D.T(ctx, lgt, lgx + 24, lgy, {s:11, w:700, c:D.MUT, a:"left", halo:"#ffffff"});
      [[a, e1, C1], [b, e2, C2]].forEach(function(q){ D.line(ctx, [[XX(q[0]), Bg], [XX(q[0]), YY(q[1])], [Lg, YY(q[1])]], D.rgba(q[2], 0.6), 1.3, [3, 3]); });
      /* point 2 d'abord ; si v1 = v2, le point 1 (plus petit) reste visible au centre */
      var same = Math.abs(a - b) < 2.5;
      [[b, e2, C2, "2", 7, same ? 12 : -12], [a, e1, C1, "1", same ? 4.5 : 7, -12]].forEach(function(q){ D.grip(ctx, XX(q[0]), YY(q[1]), q[2], q[4]); D.T(ctx, q[3], XX(q[0]) + q[5], YY(q[1]) - 11, {s:12, w:800, c:q[2], halo:"#ffffff"}); });
      if (Math.abs(rv - 2) < 0.01) D.T(ctx, "v × 2 → E_c × 4", Lg + 10, Tg + 6, {s:13, w:800, a:"left", c:D.BLUE});
      else if (Math.abs(rv - 3) < 0.01) D.T(ctx, "v × 3 → E_c × 9", Lg + 10, Tg + 6, {s:13, w:800, a:"left", c:D.BLUE});
      /* ---- comparaison : la grande barre découpée en « parts » de la petite ---- */
      D.card(ctx, bx, by, bw, bh);
      D.T(ctx, "comparaison des énergies", bx + 12, by + 15, {s:mob ? 11 : 12, w:800, a:"left", c:D.MUT});
      var big = Math.max(e1, e2), small = Math.min(e1, e2), nrat = big / small, x0b = bx + 44, x1b = bx + bw - 14, bh2 = mob ? 22 : 30;
      var rows = mob ? [by + 28, by + 74] : [by + 38, by + 38 + bh2 + 40];
      [[e1, C1, "1"], [e2, C2, "2"]].forEach(function(q, j){
        var yy = rows[j], wbar = (x1b - x0b) * q[0] / big;
        D.ball(ctx, bx + 24, yy + bh2 / 2, 10, q[1]); D.T(ctx, q[2], bx + 24, yy + bh2 / 2 + 0.5, {s:12, w:800, c:"#ffffff"});
        ctx.fillStyle = "rgba(95,107,122,.1)"; D.rr(ctx, x0b, yy, x1b - x0b, bh2, 5); ctx.fill();
        ctx.fillStyle = D.lin(ctx, 0, yy, 0, yy + bh2, [[0, D.shade(q[1], 0.15)], [1, D.shade(q[1], -0.12)]]); D.rr(ctx, x0b, yy, Math.max(2, wbar), bh2, 5); ctx.fill();
        if (q[0] === big && nrat > 1.05 && nrat <= 16){ ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2; ctx.beginPath(); for (var s2 = 1; s2 < nrat - 0.02; s2++){ var xs = x0b + (x1b - x0b) * small * s2 / big; ctx.moveTo(xs, yy + 2); ctx.lineTo(xs, yy + bh2 - 2); } ctx.stroke(); }
        D.T(ctx, "E_c" + q[2] + " = " + E1(q[0]), x0b, yy + bh2 + 12, {s:12, w:800, c:q[1], a:"left"});
      });
      var fv1 = a, fv2 = b; if (demo.on && st.from){ fv1 = SEQ[st.di][0]; fv2 = SEQ[st.di][1]; } var frat = Math.pow(fv2 / fv1, 2);
      var relTxt = frat >= 1 ? "E_c2 = " + S.fmt(frat, frat < 10 ? 2 : 1) + " × E_c1" : "E_c1 = " + S.fmt(1 / frat, 2) + " × E_c2";
      var ybig = mob ? by + bh - 13 : rows[1] + bh2 + 50;
      D.T(ctx, relTxt, x0b, ybig, {s:mob ? 15 : 18, w:800, c:D.INK, a:"left"});
      if (!mob){ var hh = Math.pow(b / 3.6, 2) / (2 * G); D.T(ctx, "voiture 2 ≈ chute de " + S.fmt(hh, 1) + " m", bx + 12, by + bh - 14, {s:11, w:700, c:D.MUT, a:"left"}); }
      if (st.hint && !demo.on) D.T(ctx, "glisse les points 1 et 2", Rg - 2, Bg - 10, {s:11, w:700, a:"right", c:D.MUT, halo:"#ffffff"});
      /* ---- carte du haut : pendant une transition de la démo, elle annonce déjà la valeur d'arrivée ---- */
      var hv1 = a, hv2 = b; if (demo.on && st.from){ hv1 = SEQ[st.di][0]; hv2 = SEQ[st.di][1]; }
      var hrat = Math.pow(hv2 / hv1, 2), hrv = hv2 / hv1, hRat = S.fmt(hrat, hrat < 10 ? 2 : 1), hRv = S.fmt(hrv, 2), sqTxt = Math.abs(hrv - Math.round(hrv)) < 1e-9 ? hRv + "²" : "(" + hRv + ")²";
      D.head(ctx, 10, 10, W - 20, ch, "E_c × " + hRat, (mob ? "v × " + hRv + " → E_c × " + hRat : "v × " + hRv + " → E_c × " + hRat + " = " + sqTxt + "  ·  E_c = ½·m·v²"), {bs:mob ? 22 : 24});
      if (!mob && fitR("E_c × " + hRat, 24, "v × " + hRv + " → E_c × " + hRat + " = " + sqTxt + "  ·  E_c = ½·m·v²", 13, "même masse : seul v change")) D.T(ctx, "même masse : seul v change", W - 26, 10 + ch / 2, {s:13, w:800, a:"right", c:D.BLUE});
      var h2 = Math.pow(b / 3.6, 2) / (2 * G);
      ro.set(0, E1(e1)); ro.set(1, E1(e2)); ro.set(2, "× " + S.fmt(rat, 2)); ro.set(3, S.fmt(h2, 1) + " m");
      nt.set("v<sub>1</sub> = " + S.fmt(a, 0) + " km/h = " + S.fmt(a / 3.6, 2) + " m/s ; E<sub>c1</sub> = ½ × " + S.fmt(M, 0) + " × " + S.fmt(a / 3.6, 2) + "² = " + S.fmt(Math.round(e1 * 1000), 0).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + " J = " + E1(e1) + ". Rapport des vitesses : " + S.fmt(rv, 2) + " ; rapport des énergies : " + S.fmt(rat, 2) + " = (" + S.fmt(rv, 2) + ")². La masse n'intervient pas dans ce rapport.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt;
        if (st.dt > SEQ[st.di][2]){ st.dt = 0; st.from = [v1.value, v2.value]; st.di = (st.di + 1) % SEQ.length; race(); }
        if (st.from){ var u = D.ease(st.dt / 1.4), q = SEQ[st.di]; v1.set(Math.round(D.lerp(st.from[0], q[0], u))); v2.set(Math.round(D.lerp(st.from[1], q[1], u))); if (u >= 1) st.from = null; }
      }
      /* course : 100 km/h traverse la piste en 2,2 s ; quand les deux sont arrivées (ou après 7 s), elles repartent ensemble */
      if (st.hold > 0){ st.hold += dt; if (st.hold > 0.8) race(); }
      else { st.rt += dt; st.x1 = Math.min(1, st.x1 + v1.value / 100 / 2.2 * dt); st.x2 = Math.min(1, st.x2 + v2.value / 100 / 2.2 * dt); if ((st.x1 >= 1 && st.x2 >= 1) || st.rt > 7) st.hold = 0.001; }
      render();
    });
    lp.play();
  }
});

/* <v8 p4-c04-lancer-energie> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un lance-balles entre deux réservoirs de verre ; quand la balle monte, l'énergie passe du réservoir cinétique au réservoir de hauteur */
var Q = D.Q, H = 620, g0 = 9.8, CC = "#b5590a", CQ = "#f08a24", CP = "#0f7a5c", CG = "#22a874", CM = "#1a5fa8", nz = D.nz;
SFA.sim({
  id:"p4-c04-lancer-energie", ch:"c04", tag:"Graphes",
  titre:"Une balle lancée : Ec et Ep selon la hauteur",
  resume:"Une balle lancée à 20 m/s : son énergie passe d'un réservoir à l'autre, et le total reste 100 J.",
  but:"Attrape la balle et monte-la : les deux réservoirs échangent leur énergie. Règle la vitesse de lancer et la masse, glisse la maquette pour la tourner, ou glisse sur le graphique pour choisir la hauteur.",
  aRetenir:"Ep = m·g·h est une droite croissante ; Ec = Em − Ep est une droite décroissante ; Em est constante. Elles se croisent à mi-hauteur de la montée. Au sommet : Ec = 0 et Ep = Em.",
  piege:"Au sommet, l'énergie n'a pas disparu : toute l'énergie cinétique est devenue potentielle. La vitesse est nulle, pas l'énergie totale. (Sans frottement de l'air.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.5, T0 = 0, P = {}, mem = {}, drag = null, orb = Q.orbite(c), V0 = 20, T = 0, run = true, fin = 0;
    var v0 = k.slider("Vitesse de lancer", 5, 30, 1, 20, "m/s", function(){ stop(); lance(); }), m = k.slider("Masse de la balle", 0.1, 2, 0.1, 0.5, "kg", function(){ stop(); });
    var fr = k.slider("Position de la balle (0 % = départ, 100 % = sommet)", 0, 100, 1, 0, "%", function(z){ stop(); run = false; T = (1 - Math.sqrt(1 - z / 100)) * V0 / g0; });
    k.button("▶ Lancer (monte puis redescend)", function(){ stop(); lance(); }, true); k.button("❚❚ Pause", function(){ stop(); run = false; });
    var demo = D.demo(k, function(){ v0.set(20); m.set(0.5); V0 = 20; orb.remet(); run = true; drive(0); }), ro = k.readouts(["Hauteur h", "Ec", "Ep", "Em = Ec + Ep"]), nt = D.note(k);
    function stop(){ demo.stop(); V0 = +v0.value; T = Math.min(T, 2 * V0 / g0); } function lance(){ T = 0; fin = 0; run = true; }
    /* ---- démo : montée, sommet, descente avec un arrêt à mi-hauteur, retour, puis un second lancer ---- */
    var TS = 20 / g0, TM = TS * (1 + Math.SQRT1_2);
    function drive(t){ T = t < 9 ? D.clamp((t - 0.8) * 0.4, 0, TS) : t < 16.2 ? Math.min(TM, TS + (t - 9) * 0.4) : t < 21 ? Math.min(2 * TS, TM + (t - 16.2) * 0.8) : Math.min(2 * TS, (t - 21) * 0.85); }
    var TI = [[0, "Où va l'énergie de la balle ?"],
      [3, [["En montant, "], ["elle ralentit", CC]], ["l'énergie de vitesse devient de l'énergie de hauteur", "la vitesse se change en hauteur"]],
      [6, [["Au sommet : "], ["vitesse nulle", CP]], ["100 J de hauteur, 0 J de vitesse"]],
      [9.1, "Elle retombe : l'échange s'inverse"],
      [12.7, [["À mi-hauteur : "], ["50 J", CC], [" et "], ["50 J", CP]], ["autant en vitesse qu'en hauteur"]],
      [16.2, [["Au retour : de nouveau "], ["20 m/s", CC]], ["100 J de vitesse, comme au départ"]],
      [21, [["Le total reste "], ["100 J", CM]], ["l'énergie change de forme, sans se perdre"]]];
    /* ---- gestes : la balle, le graphique, sinon on tourne ---- */
    function pose(f){ f = D.clamp(f, 0, 1); T = (1 - Math.sqrt(1 - f)) * V0 / g0; }
    c.pointer(function(type, q){ var p = V.pt(q), A = P.A, n = null; if (!A) return; if (Math.hypot(p.x - P.b[0], p.y - P.b[1]) < 30) n = "b"; else if (p.y > 440) n = p.x > A.L - 14 && p.x < A.R + 16 ? "g" : "c";
      if (orb.geste(type, p, n || drag)) return; if (type === "move"){ c.cv.style.cursor = n === "b" ? "ns-resize" : n === "g" ? "ew-resize" : n ? "default" : "grab"; return; }
      if (type === "down" && (n === "b" || n === "g")){ stop(); drag = {n:n, y:p.y, h:V0 * T - g0 * T * T / 2}; run = false; }
      if (drag && (type === "down" || type === "drag")){ var hm = V0 * V0 / (2 * g0); if (drag.n === "g") pose(A.ix(p.x) / hm); else if (type === "drag") pose((drag.h + (drag.y - p.y) / P.px) / hm); } if (type === "up") drag = null; });
    /* ---- réservoir de verre, niveau = énergie ---- */
    function cuve(ctx, Y, a, b, r, ht, nv, col, full){ var dk = Y.n, p, k0 = 0.07; Y.ombre(ctx, a, b, r * 1.25, 0.24); Y.cyl(ctx, a, b, 0, r + 0.045, k0, dk ? "#3a5580" : "#56697f"); Y.verre(ctx, a, b, k0, r, ht, nv, col);
      [0.25, 0.5, 0.75, 1].forEach(function(f){ p = Y.I(a, b, k0 + full * f); ctx.save(); ctx.strokeStyle = f === 1 ? (dk ? "#7db2ff" : CM) : dk ? "rgba(200,220,245,.55)" : "rgba(40,70,110,.55)"; ctx.lineWidth = f === 1 ? 2.6 : 1.4; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * Y.rx, r * Y.ry, 0, f === 1 ? 0 : 0.9, f === 1 ? Math.PI : 1.6); ctx.stroke(); ctx.restore(); }); }
    /* question en grand : deux lignes de longueurs voisines si une seule ne tient pas à sa taille normale */
    function question(ctx, W, q){ var dk = D.dk(ctx), s = W < 420 ? 25 : 29, m = W - 32, L = [q], i, a, b, best = 1e9, N = q.replace(" ?", "\u00a0?").replace(" :", "\u00a0:").split(" "); if (D.tw(ctx, q, s, 900) > m) for (i = 1; i < N.length; i++){ a = N.slice(0, i).join(" "); b = N.slice(i).join(" "); var w = Math.max(D.tw(ctx, a, s, 900), D.tw(ctx, b, s, 900)); if (w < best){ best = w; L = [a, b]; } } while (s > 15 && L.some(function(z){ return D.tw(ctx, z, s, 900) > m; })) s -= 0.5;
      D.raw(ctx, function(){ L.forEach(function(z, j){ D.T(ctx, z, W / 2, L.length > 1 ? 29 + j * 31 : 42, {s:s, w:900, c:dk ? "#ffffff" : "#10305c"}); }); }); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), mm = +m.value, hm = V0 * V0 / (2 * g0), Em = mm * V0 * V0 / 2, tt = D.clamp(T, 0, 2 * V0 / g0), y = D.clamp(V0 * tt - g0 * tt * tt / 2, 0, hm), v = V0 - g0 * tt, Ep = mm * g0 * y, Ec = Math.max(0, Em - Ep), f = Ep / Em, dE = Em < 10 ? 2 : Em < 100 - 1e-9 ? 1 : 0, J = function(z){ return nz(z, dE) + " J"; };
      ctx.save(); ctx.translate(-V.ox, 0); Q.fond(ctx, c.W / V.sc, c.H / V.sc); ctx.restore();
      if (on && !h[2] && typeof h[1] === "string") question(ctx, W, h[1]); else if (on) Q.head(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else Q.head(ctx, W, [["Le total reste "], [J(Em), CM]], ["sommet à " + nz(hm, 1) + " m : là, toute l'énergie est potentielle", "sommet à " + nz(hm, 1) + " m"]);
      var S0 = mob ? W / 4.05 : 104, CY = 430 - 1.21 * S0, z0 = 0.40, Zh = (CY - z0 * S0 - 106) / S0, u = 0.66, e = 1.02, ht = Zh * 0.98, full = ht * 0.9, r = 0.25, rb = D.clamp(0.145 * Math.pow(mm / 0.5, 1 / 3), 0.10, 0.18);
      var Y = Q.cadre(S0, W / 2, CY, dk, orb, [[-e, -e, 0], [e, -e, 0], [-e, e, 0], [-e, e, -0.14], [e, e, -0.14], [e, -e, -0.14], [0, 0, z0 + Zh + 0.18], [-u, u, ht + 0.25], [u, -u, ht + 0.25]], W, 88, 432), I = Y.I, zb = z0 + Zh * y / hm, pb = I(0, 0, zb); P.b = pb; P.px = Zh * Y.vz / hm;
      Q.scene(ctx, function(){ var i;
        Q.calque(mem, ctx, W, H, "s", function(x){ Y.socle(x, -e, e, -e, e, {sol:"carrelage", ep:0.14, pas:0.255}); });
        /* tuyau : l'énergie va d'une cuve à l'autre */
        Y.tige(ctx, [-u, u, 0.045], [u, -u, 0.045], 0.085, dk ? "#5d7aa3" : "#8fa0b5"); for (i = 0; i < 12; i++){ var s = (i / 12 + f * 0.9) % 1, q = I(D.lerp(-u, u, s), D.lerp(u, -u, s), 0.045); D.disc(ctx, q[0], q[1], Math.max(2.2, 0.026 * Y.S), D.mix(CQ, CG, s)); }
        var L = [[-u, u, function(){ cuve(ctx, Y, -u, u, r, ht, full * Ec / Em, dk ? "#e07f22" : CQ, full); }], [u, -u, function(){ cuve(ctx, Y, u, -u, r, ht, full * f, dk ? "#1f9d6b" : CG, full); }],
          /* mât gradué en mètres */
          [0.22, -0.22, function(){ var st = D.nice(hm / 5), j, n = Math.ceil(hm / st - 1e-6); Y.ombre(ctx, 0.22, -0.22, 0.07, 0.25); Y.tige(ctx, [0.22, -0.22, 0], [0.22, -0.22, z0], 0.05, "#7b8798"); for (j = 0; j < n; j++) Y.tige(ctx, [0.22, -0.22, z0 + Zh * j * st / hm], [0.22, -0.22, z0 + Zh * Math.min(hm, (j + 1) * st) / hm], 0.05, j % 2 ? "#f4f7fa" : "#d8412f"); }],
          /* lance-balles, puis la balle */
          [0, 0, function(){ Y.ombre(ctx, 0, 0, 0.34, 0.28); var bo = dk ? "#2b4a78" : "#27466f"; Y.boite(ctx, -0.23, -0.23, 0, 0.46, 0.46, 0.15, bo); Y.poly(ctx, [[-0.15, 0.23, 0.045], [0.05, 0.23, 0.045], [0.05, 0.23, 0.105], [-0.15, 0.23, 0.105]], "#0f1d33"); Y.poly(ctx, [[-0.14, 0.23, 0.055], [-0.14 + 0.18 * V0 / 30, 0.23, 0.055], [-0.14 + 0.18 * V0 / 30, 0.23, 0.095], [-0.14, 0.23, 0.095]], "#5ad0ff"); Y.disque(ctx, 0.17, 0.17, 0.151, 0.032, T > 0 && T < 0.25 ? "#ffd23f" : "#35c77b"); Y.cyl(ctx, 0, 0, 0.15, 0.215, 0.05, dk ? "#5d7aa3" : "#7b8da3"); Y.cyl(ctx, 0, 0, 0.20, 0.18, z0 - 0.22, dk ? "#8fa5c4" : "#b7c4d3", {haut:"#1b2a42"});
            var R = rb * Y.S * 1.1, lt = D.clamp(Math.abs(v) / 30, 0, 1) * 62, hb = I(0, 0, z0), col = "#e2483a", bas = v > 0 ? Math.min(pb[1] + lt, hb[1]) : pb[1] - lt; if (Math.abs(bas - pb[1]) > 4){ ctx.fillStyle = D.lin(ctx, 0, pb[1], 0, bas, [[0, D.rgba(col, 0.55)], [1, D.rgba(col, 0)]]); ctx.beginPath(); ctx.moveTo(pb[0] - R * 0.9, pb[1]); ctx.lineTo(pb[0] - R * 0.35, bas); ctx.lineTo(pb[0] + R * 0.35, bas); ctx.lineTo(pb[0] + R * 0.9, pb[1]); ctx.fill(); }
            Y.bille(ctx, 0, 0, zb, rb, col); }]]; Y.trie(ctx, L);
        /* curseur du mât, à la hauteur de la balle */
        var pm = I(0.22, -0.22, zb); D.line(ctx, [[pb[0] + rb * Y.S * 1.1 + 3, pb[1]], pm], dk ? "#d6e3f5" : "#33475f", 1.6, [3, 3]); Y.cyl(ctx, 0.22, -0.22, zb - 0.03, 0.042, 0.06, dk ? "#8fa5c4" : "#33475f"); });
      var R = rb * Y.S * 1.1, st = D.nice(hm / 5), z, hx = mob ? 13 : 14;
      for (z = st; z <= hm + 1e-6; z += st){ var pz = I(0.22, -0.22, z0 + Zh * z / hm); (function(tx, x, y){ D.raw(ctx, function(){ D.T(ctx, tx, x, y, {s:hx, w:800, c:dk ? "#e6eefb" : "#23405f", a:"left", halo:dk ? "rgba(12,24,48,.7)" : "rgba(255,255,255,.75)", hw:3.5}); }); })(nz(z, 1) + (z + st > hm + 1e-6 ? " m" : ""), pz[0] + 9, pz[1]); }
      /* vitesse */
      var lv = v / 30 * 62, vx = pb[0] - R - 10; if (Math.abs(lv) > 3){ D.arrow(ctx, vx, pb[1], vx, pb[1] - lv, CM, 4, 12); var yv = pb[1] - lv / 2; D.T(ctx, "v", vx - 17, yv + 3, {s:18, w:800, c:CM, halo:true}); D.arrow(ctx, vx - 24, yv - 9, vx - 10, yv - 9, CM, 1.8, 6); } else D.T(ctx, "v = 0", vx - 4, pb[1], {s:16, w:800, c:CM, a:"right", halo:true});
      if (!on && !run) D.appel(ctx, pb[0], pb[1], R + 2, "#1a5fa8", T0);
      [[-u, u, "Ec = " + J(Ec), "cinétique", CC], [u, -u, "Ep = " + J(Ep), "potentielle", CP]].forEach(function(q){ var p = I(q[0], q[1], 0), yt = p[1] + (r + 0.045) * Y.ry; Q.tag(ctx, p[0], yt + 33, [[q[2], q[4], mob ? 16 : 18], [(mob ? "" : "énergie ") + q[3], dk ? "#5f6b7a" : "#4a5c72", 14]], p[0], yt - 3, W); });
      if (!SFA.studio) orb.conseil(ctx, 92, 424, T0);
      /* ---- carte : les énergies selon la hauteur ---- */
      Q.carte(ctx, 14, 442, W - 28, H - 456); var st2 = D.nice(hm / 6), sy = D.nice(Em / 2.4), xt = [], yt = []; for (z = 0; z <= hm + 1e-9; z += st2) xt.push([z, nz(z, 2)]); for (z = 0; z <= Em * 1.1; z += sy) yt.push([z, nz(z, 2)]);
      var A = P.A = D.plot(ctx, {L:66, R:W - 62, T:478, B:564, x0:0, x1:hm, y0:0, y1:Em * 1.12, xt:xt.map(function(q){ return [q[0]]; }), yt:yt.map(function(q){ return [q[0]]; })}); xt.forEach(function(q){ D.T(ctx, q[1], A.X(q[0]), A.B + 15, {s:14, w:600, c:D.MUT}); }); yt.forEach(function(q){ D.T(ctx, q[1], A.L - 9, A.Y(q[0]), {s:14, w:600, c:D.MUT, a:"right"}); });
      D.T(ctx, "énergie (J)", 28, 458, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "hauteur h (m)", A.R, A.B + 31, {s:14, w:700, c:D.MUT, a:"right"});
      var hx2 = on && t < 6 ? y : hm; if (!on || t >= 0.9){ D.line(ctx, [[A.X(0), A.Y(Em)], [A.X(hx2), A.Y(Em)]], CM, 3.4); D.line(ctx, [[A.X(0), A.Y(0)], [A.X(hx2), A.Y(mm * g0 * hx2)]], CG, 3.4); D.line(ctx, [[A.X(0), A.Y(Em)], [A.X(hx2), A.Y(Em - mm * g0 * hx2)]], CQ, 3.4); }
      if (!on || t >= 6){ D.T(ctx, "Em", A.R + 12, A.Y(Em) - 7, {s:15, w:800, c:CM, a:"left"}); D.T(ctx, "Ep", A.R + 12, A.Y(Em) + 11, {s:15, w:800, c:CP, a:"left"}); D.T(ctx, "Ec", A.R + 12, A.Y(0) - 6, {s:15, w:800, c:CC, a:"left"}); }
      var px = A.X(y); D.line(ctx, [[px, A.B], [px, A.Y(Em)]], D.MUT, 1.4, [4, 4]); D.dot(ctx, px, A.Y(Ep), CG, 6); D.dot(ctx, px, A.Y(Ec), CQ, 6); V.end();
      if (+fr.value !== Math.round(100 * f) && !(drag && drag.n === "f")) fr.set(Math.round(100 * f));
      ro.set(0, D.fx(y, 1) + " m" + (on && t < 6 ? "" : " (h max = " + nz(hm, 1) + ")")); ro.set(1, J(Ec)); ro.set(2, J(Ep)); ro.set(3, J(Em));
      nt(f > 0.995 ? "Sommet : v = 0, Ec = 0, Ep = Em." : y < 0.005 * hm ? "Au départ (h = 0) : Ep = 0, toute l'énergie est cinétique : v = " + nz(V0, 0) + " m/s." : Math.abs(f - 0.5) < 0.006 ? "Mi-hauteur, h = h max / 2 = " + nz(hm / 2, 1) + " m : Ec = Ep = " + J(Em / 2) + ", et v ≈ " + D.fx(Math.abs(v), 1) + " m/s." : (v > 0 ? "Montée" : "Descente") + " : v ≈ " + D.fx(Math.abs(v), 1) + " m/s. " + (v > 0 ? "Ec diminue et Ep augmente d'autant." : "Ep diminue et Ec augmente d'autant."), ""); }
    k.draw(function(){ if (!demo.on) V0 = +v0.value; render(); });
    k.loop(function(){ var dt = tick(), tv; T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (run && !drag){ tv = 2 * V0 / g0; if (T < tv) T = Math.min(tv, T + dt * 0.7); else if ((fin += dt) > 1.3){ T = 0; fin = 0; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c04-lancer-energie> */
})();
