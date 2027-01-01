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
/* Physique 4e · chapitre 5 · Travail, puissance et rendement */
(function(){
var G = 9.8, D2R = Math.PI / 180;

/* <v8 p4-c05-valise> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : un voyageur tire sa valise sur 10 m ; la part horizontale de la force balaie l'aire du travail */
var M = D.M, H = 620;
SFA.sim({
  id:"p4-c05-valise", ch:"c05", tag:"Classique",
  titre:"Tirer une valise : le travail W = F·d·cos θ",
  resume:"Seule la partie de la force dans le sens du déplacement travaille.",
  but:"Attrape la main du voyageur pour changer l'angle, ou la ligne d'arrivée du graphe pour changer la distance. L'aire sous la force utile est le travail.",
  aRetenir:"Le travail d'une force constante est W = F·d·cos θ (joules). Dans le cas simple θ = 0° : W = F·d. Une force perpendiculaire au déplacement (θ = 90°) ne travaille pas. Sans déplacement, pas de travail.",
  piege:"« Plus je me fatigue, plus je travaille » : faux. Tenir une charge immobile fatigue les muscles, mais le travail physique de la force exercée sur la charge est nul (d = 0). Porter horizontalement : la force du bras est verticale, perpendiculaire au déplacement : W = 0.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29.8, tour = 0, T0 = 0, G = {}, drag = null, lib = 0, x = 0, ang = 30, al = 1;
    var F = k.slider("Force F exercée", 10, 200, 10, 100, "N", stop), d = k.slider("Distance parcourue d", 1, 20, 1, 10, "m", stop), th = k.slider("Angle θ (force / déplacement)", 0, 90, 5, 30, "°", stop);
    k.button("▶ Déplacer la valise", function(){ stop(); lib = 0; }, true);
    var demo = D.demo(k, function(){ F.set(100); d.set(10); tour = 0; drive(0); }), ro = k.readouts(["Force utile F·cos θ", "Travail W", "Part verticale F·sin θ"]), nt = D.note(k);
    function stop(){ demo.stop(); ang = +th.value; lib = Math.min(lib, 0.25); al = 1; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* trois marches de 10 m : à 30°, à plat, portée ; le titre change quand la poignée repart ; la remise à zéro se fait sous la question, au début de la boucle */
    function drive(t){ ang = t < 0.8 && tour ? D.lerp(90, 30, D.ease(D.u(t, 0, 0.7))) : va(t, [[10.8, 30], [11.6, 0], [18.4, 0], [19.3, 90]]); th.set(Math.round(ang / 5) * 5);
      x = t < 10.8 ? 10 * D.u(t, tour ? 0.7 : 0, 7.4) : t < 18.4 ? 10 * D.u(t, 11.6, 14.8) : 10 * D.u(t, 19.3, 22.4); al = 1; }
    var TI = [[0, ["Valise : toute ta force", "la fait-elle avancer ?"]],
      [3.4, [["87 N", "OR"], [" sur 100 font avancer"]], ["le reste tire vers le haut"]],
      [7.4, [["Après 10 m : "], ["866 J", "RO"]], ["c'est l'aire balayée"]],
      [10.8, [["On tire à plat"]]], [14.8, [["On tire à plat : "], ["1 000 J", "RO"]], ["toute la force sert à avancer"]],
      [18.4, [["On la porte"]]], [22.4, [["On la porte : "], ["0 J", "RO"]]],
      [25.4, [["Non : seule la part "], ["horizontale", "OR"]], ["tirer vers le haut ne travaille pas quand on avance à plat", "tirer vers le haut ne travaille pas"]]];
    /* question de départ en grand, sur deux lignes */
    function question(ctx, W, L){ var s = W < 420 ? 27 : 31; while (Math.max(M.w(ctx, L[0], s, "b"), M.w(ctx, L[1], s, "b")) > W - 40) s -= 0.5; M.T(ctx, L[0], 20, 30, {s:s, st:"b"}); M.T(ctx, L[1], 20, 64, {s:s, st:"b"}); }
    function prise(p){ var A = G.a, r = null; if (!A) return r; if (Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 26) r = "th"; else if (p.y > A.T - 16 && p.y < A.B + 22 && Math.abs(p.x - A.X(+d.value)) < 20) r = "d"; return r; }
    c.pointer(function(type, q){ var p = V.pt(q), r = prise(p); if (type === "move"){ c.cv.style.cursor = r ? "grab" : "default"; return; } if (type === "down" && r){ drag = r; stop(); }
      if (drag && (type === "down" || type === "drag")){ if (drag === "th"){ th.set(D.clamp(Math.round(Math.atan2(G.A[1] - p.y, Math.max(0.01, p.x - G.A[0])) * 180 / Math.PI / 5) * 5, 0, 90)); ang = +th.value; } else d.set(D.clamp(Math.round(G.a.ix(p.x)), 1, 20)); x = +d.value; lib = 1e3; }
      if (type === "up" && drag){ drag = null; lib = 0.25; } });
    /* membre à contour : trait d'encre, puis âme claire */
    function memb(ctx, P, w, f){ M.line(ctx, P, "EN", w + 3); M.line(ctx, P, f, w); }
    function genou(a, b, l1, l2, s){ var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01) || 0.01, e = Math.atan2(dy, dx), g = Math.acos(D.clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1)); return [a[0] + l1 * Math.cos(e + s * g), a[1] + l1 * Math.sin(e + s * g)]; }
    function voyageur(ctx, X, gy, u, ph, main, lean){ var cl = M.pale(ctx, "GR", 0.86), pant = M.pale(ctx, "GR", 0.55), s = 0.68, hb = 0.845 - 0.012 * Math.cos(ph * 2 * Math.PI), hip = [X, gy - hb * u], ep = [X + lean * u, gy - (hb + 0.52) * u];
      function jambe(q){ q = ((q % 2) + 2) % 2 / 2; var w = (q - 0.5) * 2, fx = q < 0.5 ? s / 2 - s * q * 2 : -s / 2 + s * D.ease(w), fy = q < 0.5 ? 0 : 0.10 * Math.sin(Math.PI * w), an = [X + fx * u, gy - (fy + 0.065) * u], g = genou(hip, an, 0.43 * u, 0.42 * u, -1), ti = q < 0.5 ? 0 : 0.5 * Math.sin(Math.PI * w) * (w < 0.5 ? 1 : -0.5); memb(ctx, [hip, g, an], 0.105 * u, pant);
        memb(ctx, [[an[0] - 0.03 * u, an[1] + 0.025 * u], [an[0] + 0.125 * u * Math.cos(ti), an[1] + 0.03 * u + 0.125 * u * Math.sin(ti)]], 0.045 * u, "EN"); }
      function bras(a, b, f){ var g = genou(a, b, 0.31 * u, 0.31 * u, 1); memb(ctx, [a, g, b], 0.075 * u, f); }
      var sw = Math.sin(ph * Math.PI) * 0.20; bras([ep[0], ep[1] + 0.05 * u], [ep[0] + sw * u + 0.05 * u, ep[1] + 0.60 * u], pant); jambe(ph + 1); jambe(ph);
      /* manteau, cou, tête, cheveux */
      memb(ctx, [[ep[0] + 0.012 * u, ep[1]], [ep[0] + 0.03 * u, ep[1] - 0.12 * u]], 0.07 * u, "FD"); memb(ctx, [[hip[0], hip[1] - 0.02 * u], [ep[0], ep[1] + 0.07 * u]], 0.235 * u, cl);
      var tx = ep[0] + 0.045 * u, ty = ep[1] - 0.215 * u, r = 0.108 * u; M.cercle(ctx, tx, ty, r, "EN", 1.6, true); M.zone(ctx, function(z){ z.arc(tx, ty, r, -2.9 - 0.45, -0.42); z.quadraticCurveTo(tx - r * 0.1, ty - r * 0.35, tx - r * 0.35, ty + r * 0.35); z.closePath(); }, "EN", 1); M.line(ctx, [[tx + r * 0.98, ty - r * 0.05], [tx + r * 1.2, ty + r * 0.2], [tx + r * 0.95, ty + r * 0.28]], "EN", 1.6);
      bras([ep[0] - 0.01 * u, ep[1] + 0.06 * u], main, cl); M.cercle(ctx, main[0], main[1], 0.045 * u, "EN", 1.6, true); }
    function valise(ctx, ax, ay, u, gy, lift){ var w = 0.44 * u, y0 = ay, y1 = gy - lift - 0.065 * u, x0 = ax - w, i; X2(ctx, x0, y0, w, y1 - y0); [0.16, 0.84].forEach(function(f){ M.cercle(ctx, x0 + w * f, y1 + 0.032 * u, 0.033 * u, "EN", 2, true); M.cercle(ctx, x0 + w * f, y1 + 0.032 * u, 0.010 * u, "EN", 1.4); });
      for (i = 1; i < 5; i++) M.line(ctx, [[x0 + w * i / 5, y0 + 9], [x0 + w * i / 5, y1 - 9]], "GR", 1.1); M.line(ctx, [[x0 + w * 0.3, y0], [x0 + w * 0.3, y0 - 0.045 * u], [x0 + w * 0.68, y0 - 0.045 * u], [x0 + w * 0.68, y0]], "EN", 2); }
    function X2(ctx, a, b, w, h){ D.raw(ctx, function(){ D.rr(ctx, a, b, w, h, 8); ctx.fillStyle = M.col(ctx, M.pale(ctx, "GR", 0.86)); ctx.fill(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2; ctx.stroke(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, f = +F.value, dd = +d.value, a = ang, ar = a * Math.PI / 180, aq = Math.round(a / 5) * 5, droit = Math.abs(a - 90) < 0.5, Fx = droit ? 0 : f * Math.cos(ar), Fy = f * Math.sin(ar), FX = aq === 90 ? 0 : f * Math.cos(aq * Math.PI / 180), FY = f * Math.sin(aq * Math.PI / 180), Wt = FX * dd, xx = Math.min(x, dd), fini = xx >= dd - 1e-6, fixe = Math.abs(a - aq) < 0.01;
      var ja = function(v, n){ return D.nz(v, n); }, W0 = Math.round(Wt), deg = aq + "°";
      M.page(ctx, W, H);
      if (on && !h[0]) question(ctx, W, h[1]); else if (on) M.head(ctx, W, h[1], h[2], h[0] === 14.8 || h[0] === 22.4 ? 1 : 0.4 + 0.6 * D.u(t, h[0], h[0] + 0.25)); else M.head(ctx, W, [["Sur " + dd + " m : "], [ja(W0, 0) + " J", "RO"]], aq === 90 ? ["la force est verticale : elle ne travaille pas"] : aq === 0 ? ["toute la force sert à avancer"] : ["force utile : " + ja(FX, 1) + " N sur " + f + " N, dans le sens de la marche", ja(FX, 1) + " N utiles sur " + f + " N"]);
      /* l'équation, puis ses nombres */
      M.eq(ctx, [["*W*", "RO"], " = ", ["*F*", "OR"], " × ", ["*d*", "VE"], " × ", ["cos *θ*", "BL"]], W / 2, 112, {s:mob ? 34 : 40, mx:W - 36}); var num = on ? Math.max(D.u(t, 7.4, 7.7) * (t < 10.8 ? 1 : 0), D.u(t, 14.8, 15.1) * (t < 18.4 ? 1 : 0), D.u(t, 22.4, 22.7)) : 1;
      if (num > 0){ ctx.save(); ctx.globalAlpha *= num; M.eq(ctx, [[ja(W0, 0) + " J", "RO"], Math.abs(Wt - W0) < 1e-6 ? " = " : " ≈ ", [f + " N", "OR"], " × ", [dd + " m", "VE"], " × ", ["cos " + deg, "BL"]], W / 2, 150, {s:mob ? 20 : 23, mx:W - 36}); ctx.restore(); }
      /* la scène : 1 m = u pixels ; le sol défile sous le voyageur */
      var u = 112, gy = 404, lift = D.ease(D.u(a, 84, 90)) * 9, ax = W * 0.5 - 0.34 * u, ay = gy - 0.745 * u - lift, Ls = D.lerp(0.42, 0.12, D.ease(D.u(a, 60, 90))) * u, mx = ax + Ls * Math.cos(ar), my = ay - Ls * Math.sin(ar), haut = (gy - my) / u, off = a < 60 ? Math.min(0.48, Math.sqrt(Math.max(0.02, 0.37 - Math.pow(1.305 - haut, 2)))) : D.lerp(0.48, 0.33, D.ease(D.u(a, 60, 90))), lean = 0.05 * Math.cos(ar), px = mx + (off - lean) * u, ph = xx / 0.68 + 0.25, i, X = function(m){ return px + (m - xx) * u; };
      G.A = [ax, ay]; G.h = [mx, my];
      /* décor pâle du quai : poteaux tous les 3 m, moitié moins vite que le sol */
      ctx.save(); ctx.beginPath(); ctx.rect(14, 176, W - 28, 270); ctx.clip();
      M.line(ctx, [[14, 196], [W - 14, 196]], "CL", 1.6); M.line(ctx, [[14, 204], [W - 14, 204]], "CL", 1.2); for (i = -3; i < 12; i++){ var qx = W / 2 + i * 190 - (xx * u * 0.4) % 190; M.line(ctx, [[qx - 5, 204], [qx - 5, gy]], "CL", 1.3); M.line(ctx, [[qx + 5, 204], [qx + 5, gy]], "CL", 1.3); M.line(ctx, [[qx - 34, 204], [qx - 5, 232]], "CL", 1.3); M.line(ctx, [[qx + 34, 204], [qx + 5, 232]], "CL", 1.3); }
      M.line(ctx, [[14, gy], [W - 14, gy]], "EN", 2.2); var n0 = Math.ceil((14 - px) / u + xx), n1 = Math.floor((W - 14 - px) / u + xx);
      M.line(ctx, [[Math.max(14, X(0)), gy + 4], [Math.min(W - 14, X(xx)), gy + 4]], "VE", 4);
      for (i = n0 * 2 - 1; i <= n1 * 2 + 1; i++) M.line(ctx, [[X(i / 2), gy], [X(i / 2), gy + (i % 2 ? 6 : 11)]], "EN", 1.3); for (i = n0; i <= n1; i++) if (i >= 0 && X(i) > 30 && X(i) < W - 32) M.T(ctx, i + " m", X(i), gy + 24, {s:15.5, c:i <= xx + 1e-6 ? "VE" : "GR", a:"center"});
      [0, dd].forEach(function(z){ var gx = X(z); if (z || gx > -40){ M.line(ctx, [[gx, gy], [gx, gy - 62]], "VE", 1.6); M.zone(ctx, function(q){ q.moveTo(gx, gy - 62); q.lineTo(gx + 24, gy - 54); q.lineTo(gx, gy - 46); q.closePath(); }, "VE", z ? 1 : 0.35); } });
      valise(ctx, ax, ay, u, gy, lift); voyageur(ctx, px, gy, u, ph, [mx, my], lean); M.line(ctx, [[ax, ay], [mx, my]], "EN", 4.5); M.line(ctx, [[ax, ay], [mx, my]], "FD", 1.6);
      /* la force et sa part horizontale, à l'échelle */
      var e = 0.72, tx = ax + f * e * Math.cos(ar), ty = ay - f * e * Math.sin(ar), dec = on ? D.u(t, 3.4, 4) : 1;
      if (a > 2){ M.angle(ctx, ax, ay, 31, 0, -ar, "BL"); M.line(ctx, [[ax, ay], [ax + 44, ay]], "BL", 1, [3, 3]); }
      if (dec > 0 && a > 2){ ctx.save(); ctx.globalAlpha *= dec; M.line(ctx, [[tx, ty], [ax + Fx * e, ay]], "OR", 1.5, [4, 4]); if (Fx * e > 3) M.fl(ctx, ax, ay, ax + Fx * e, ay, "OR", 5, 14); ctx.restore(); }
      M.fl(ctx, ax, ay, tx, ty, "OR", 3, 13); var lm = Math.min(f * e, 78) / 2, lx = ax + Math.cos(ar) * lm - Math.sin(ar) * 15, ly = ay - Math.sin(ar) * lm - Math.cos(ar) * 21 - (a > 60 ? 12 : 0); M.T(ctx, "*F* = " + f + " N", lx, ly, {s:18, c:"OR", a:"right"}); if (fixe) M.T(ctx, "*θ* = " + deg, lx, ly - 22, {s:18, c:"BL", a:"right"});
      if (dec > 0 && Fx > 0 && a > 2 && fixe){ ctx.save(); ctx.globalAlpha *= dec; M.T(ctx, D.fx(FX, 0) + " N", ax + 9, ay + 18, {s:18, c:"OR", st:"b"}); ctx.restore(); } ctx.restore();
      if (on && t < 26) M.cercle(ctx, mx, my, 9, "OR", 2); else M.poi(ctx, mx, my, "OR", 8, on ? null : T0);
      /* graphe : force utile en fonction de la distance ; l'aire balayée est le travail */
      var ym = f <= 100 ? 120 : 230, xm = (dd <= 10 ? 11 : 22) * (mob ? 1.14 : 1), yp = f <= 100 ? 50 : 100, xs = dd <= 10 ? 2 : 5, xt = [], yt = [], A; for (i = xs; i < xm; i += xs) xt.push([i, "" + i]); for (i = yp; i < ym; i += yp) yt.push([i, "" + i]);
      A = G.a = M.axes(ctx, {L:58, R:W - 34, T:470, B:564, x0:0, x1:xm, y0:0, y1:ym, xt:xt, yt:yt, nx:"*d* (m)", ny:"force utile (N)"}); ctx.save(); ctx.globalAlpha *= al; var xr = A.X(xx), yr = A.Y(Fx);
      if (on && t >= 10.8) M.line(ctx, [[A.X(0), A.Y(86.6)], [A.X(10), A.Y(86.6)], [A.X(10), A.Y(0)]], M.pale(ctx, "OR", 0.45), 1.5, [4, 4]);
      if (!on) M.line(ctx, [[A.X(0), A.Y(f)], [A.X(dd), A.Y(f)]], M.pale(ctx, "OR", 0.45), 1.5, [4, 4]);
      if (xx > 0.02 && Fx > 0) M.zone(ctx, function(z){ z.rect(A.X(0), yr, xr - A.X(0), A.Y(0) - yr); }, "RO", 0.15);
      if (xx > 0.02) M.line(ctx, [[A.X(0), yr], [xr, yr]], "OR", 3.4); M.line(ctx, [[xr, A.Y(0)], [xr, yr]], "VE", 2); M.pt(ctx, xr, yr, "OR", 5.5);
      if (fini && fixe) { var la = (Math.abs(Wt - W0) < 1e-6 ? "aire = " : "aire ≈ ") + ja(W0, 0) + " J", lw = M.w(ctx, la, 19), ok = xr - A.X(0) > lw + 16; M.T(ctx, la, ok ? (A.X(0) + xr) / 2 : xr + 14, Fx * (A.B - A.T) / ym > 30 ? (yr + A.Y(0)) / 2 : Math.min(yr, A.Y(0)) - 17, {s:19, c:"RO", a:ok ? "center" : "left"}); }; ctx.restore();
      if (!on){ M.line(ctx, [[A.X(dd), A.T - 4], [A.X(dd), A.B]], "VE", 1.4, [4, 4]); M.poi(ctx, A.X(dd), A.B, "VE", 7); }
      M.leg(ctx, W, H - 18, [["*F* : force", "OR"], ["*d* : distance", "VE"], ["*θ* : angle", "BL"], ["*W* : travail", "RO"]].slice(0, mob ? 3 : 4), mob ? 14.5 : 16); V.end();
      var cache = on && (t < 3.4 || !fixe); ro.set(0, cache ? "?" : ja(FX, 1) + " N"); ro.set(1, on && (!fixe || !fini || t < 7.4) ? "?" : ja(W0, 0) + " J"); ro.set(2, cache ? "?" : ja(FY, 1) + " N");
      nt(on ? "Même force de 100 N, même distance de 10 m : seul l'angle change." : aq === 90 ? "θ = 90° : la force est perpendiculaire au déplacement, son travail est nul, même si porter fatigue les muscles." : aq === 0 ? "θ = 0° : toute la force sert à avancer, W = F·d = " + ja(W0, 0) + " J." : "W = " + f + " × " + dd + " × cos " + deg + (Math.abs(Wt - W0) < 1e-6 ? " = " : " ≈ ") + ja(W0, 0) + " J. La part verticale (" + ja(FY, 1) + " N) ne travaille pas.", !on && aq === 90 ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour++; } drive(demo.t); } else if (!drag){ /* marche libre : aller, pause, et on recommence */
        var D0 = +d.value, TM = Math.max(2.5, D0 / 2.6); lib += dt; if (lib > TM + 4) lib = 0; x = D0 * D.u(lib, 0.2, TM); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c05-valise> */

/* <v8 p4-c05-plan-incline> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la même caisse montée par la rampe (treuil) et tout droit (potence) ; dans la carte, deux rectangles force × distance de même aire */
var Q = D.Q, H = 620, g0 = 9.8, OR = "#c65a00", BL = "#1a5fa8";
SFA.sim({
  id:"p4-c05-plan-incline", ch:"c05", tag:"Machine simple",
  titre:"Plan incliné : moins de force, plus de distance",
  resume:"Monter une charge d'une même hauteur par une rampe douce ou raide : le travail ne change pas.",
  but:"Deux caisses identiques montent à la même hauteur : l'une par la rampe, l'autre tout droit. Glisse le point orange le long de la courbe, ou le haut de la rampe, pour changer l'angle. Glisse la maquette pour la tourner.",
  aRetenir:"Sans frottement et à vitesse constante, il faut une force F = m·g·sin α le long de la pente, sur une distance L = h / sin α. Le travail F·L = m·g·h est le même que pour soulever la charge verticalement : une machine simple change la force, pas le travail.",
  piege:"« La rampe me fait gagner de l'énergie » : non, elle me fait gagner de la FORCE en me faisant perdre de la DISTANCE. Avec des frottements, le travail à fournir est même plus grand.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.5, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), lib = 0, x = 0, A0 = 20;
    var m = k.slider("Masse de la charge", 10, 100, 5, 50, "kg", stop), h = k.slider("Hauteur à atteindre", 0.5, 3, 0.5, 1.5, "m", stop), al = k.slider("Angle de la rampe α", 5, 60, 1, 20, "°", stop);
    k.button("▶ Monter les deux caisses", function(){ stop(); lib = 0; }, true);
    var demo = D.demo(k, function(){ m.set(50); h.set(1.5); orb.remet(); drive(0); }), ro = k.readouts(["Force sur la rampe", "Longueur de la rampe", "Travail sur la rampe", "Soulever tout droit"]), nt = D.note(k);
    function stop(){ demo.stop(); A0 = +al.value; lib = Math.min(lib, 0.2); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* x = distance parcourue (m), la même pour les deux caisses : elles avancent à la même vitesse */
    function drive(t){ A0 = va(t, [[14, 20], [15.2, 10], [27.4, 10], [28.5, 20]]); al.set(Math.round(A0)); x = t < 13.8 ? 4.6 * D.u(t, 0.2, 7) : t < 15.3 ? 4.6 * (1 - D.ease(D.u(t, 13.8, 14.9))) : t < 27.2 ? 9 * D.u(t, 15.3, 19.6) : 9 * (1 - D.ease(D.u(t, 27.2, 28.4))); }
    var TI = [[0, "Une rampe, moins de travail ?"],
      [3.2, [["Tout droit : ", 0], ["490 N sur 1,5 m", BL]], ["il faut tenir tout le poids de la caisse de 50 kg", "tout le poids de la caisse"]],
      [7, [["Par la rampe : ", 0], ["168 N sur 4,39 m", OR]], ["presque trois fois moins de force", "presque 3 fois moins de force"]],
      [10.4, "Même travail : 735 J", ["les deux rectangles ont la même aire"]],
      [13.9, "Rampe plus douce"], [19.7, [["Rampe plus douce : ", 0], ["85 N sur 8,64 m", OR]], ["encore moins de force, encore plus de chemin", "moins de force, plus de chemin"]],
      [23.3, "Non : c'est le même travail", ["moins de force, mais plus de distance (sans frottement)", "moins de force, mais plus de distance"]]];
    function prise(p){ var A = G.A, r = null; if (A && Math.hypot(p.x - G.p[0], p.y - G.p[1]) < 24) r = "pt"; else if (G.s && Math.hypot(p.x - G.s[0], p.y - G.s[1]) < 20) r = "haut"; return r; }
    c.pointer(function(type, q){ var p = V.pt(q), r = prise(p); if (!drag && orb.geste(type, p, r || p.y > 414)) return; if (type === "move"){ c.cv.style.cursor = r === "pt" ? "ew-resize" : r ? "ns-resize" : p.y < 414 ? "grab" : "default"; return; }
      if (type === "down" && r){ drag = {k:r, y:p.y, a:+al.value}; stop(); x = 1e3; }
      if (drag && type === "drag"){ if (drag.k === "pt") al.set(D.clamp(Math.round(Math.asin(D.clamp(+h.value / Math.max(0.01, G.A.ix(p.x)), 0.01, 1)) * 180 / Math.PI), 5, 60)); else al.set(D.clamp(Math.round(drag.a + (drag.y - p.y) * 0.3), 5, 60)); A0 = +al.value; x = 1e3; }
      if (type === "up" && drag){ drag = null; lib = 0; } });
    /* caisse en bois, éventuellement penchée : P(u, v, w) donne le point du monde, côté e */
    function caisse(ctx, Y, P, e, dk){ var z = e / 2, F = [[[-z, z, 0], [e, 0, 0], [0, 0, e], "#c98b4a"], [[z, z, 0], [0, -e, 0], [0, 0, e], "#a96d33"], [[-z, z, e], [e, 0, 0], [0, -e, 0], "#e6b377"], [[-z, -z, 0], [0, e, 0], [0, 0, e], "#a96d33"]];
      F.forEach(function(f){ function q(u, v){ var o = f[0], s = f[1], r = f[2], w = P(o[0] + u * s[0] + v * r[0], o[1] + u * s[1] + v * r[1], o[2] + u * s[2] + v * r[2]); return Y.I(w[0], w[1], w[2]); } var a = q(0, 0), b = q(1, 0), d = q(0, 1); if ((b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]) > 0) return;
        function po(L, col){ ctx.beginPath(); L.forEach(function(t, i){ var w = q(t[0], t[1]); ctx[i ? "lineTo" : "moveTo"](w[0], w[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); } var col = dk ? D.shade(f[3], -0.18) : f[3];
        po([[0, 0], [1, 0], [1, 1], [0, 1]], col); po([[0.13, 0.13], [0.87, 0.13], [0.87, 0.87], [0.13, 0.87]], D.shade(col, -0.16)); po([[0.13, 0.13], [0.27, 0.13], [0.87, 0.73], [0.87, 0.87], [0.73, 0.87], [0.13, 0.27]], col);
        ctx.strokeStyle = D.shade(col, -0.34); ctx.lineWidth = 0.9; ctx.beginPath(); [[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]].forEach(function(t, i){ var w = q(t[0], t[1]); ctx[i ? "lineTo" : "moveTo"](w[0], w[1]); }); ctx.stroke(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, hd = D.titre(t, TI), dk = D.dk(ctx), M = +m.value, Hh = +h.value, a = A0 * Math.PI / 180, aq = +al.value, s = Math.sin(a), Pd = M * g0, F = Pd * s, L = Hh / s, Fq = Pd * Math.sin(aq * Math.PI / 180), Lq = Hh / Math.sin(aq * Math.PI / 180), Wk = Pd * Hh, xr = Math.min(x, L), xd = Math.min(x, Hh);
      Q.fond(ctx, c.W, c.H); var tF = (Fq < 20 ? D.nz(Fq, 1) : D.fx(Fq, 0)) + " N", tL = D.nz(Lq, 2) + " m", tW = D.nz(Wk, 1) + " J", tP = D.nz(Pd, 1) + " N", tH = D.nz(Hh, 1) + " m";
      if (on) Q.head(ctx, W, hd[1], hd[2], hd[0] === 19.7 ? 1 : D.u(t, hd[0], hd[0] + 0.3)); else Q.head(ctx, W, [["À " + aq + "° : ", 0], [tF, OR], [" au lieu de ", 0], [tP, BL]], [tL + " de rampe au lieu de " + tH + " : même travail, " + tW, tL + " de rampe : même travail, " + tW]);
      /* échelle : la rampe entière tient toujours sur le socle */
      var hmx = 0.755 - 0.14 * D.u(aq, 30, 60), sc = Math.min(1.95 / (Hh / Math.tan(a)), hmx / Hh), hu = Hh * sc, Bu = hu / Math.tan(a), Lu = L * sc, e = 0.25 * Math.pow(M / 50, 0.22), aT = -0.98 + (1.95 - Bu) * 0.30, b0 = -0.40, b1 = 0.02, bm = (b0 + b1) / 2, a2 = -1.26, b2 = 0.35, bp = 0.14;
      var SS = Math.min(W / 3.70, 113), Y = Q.cadre(SS, W * 0.5, 292, dk, orb, [[-1.5, -0.55, 0], [1.5, -0.55, 0], [1.5, 0.55, -0.2], [-1.5, 0.55, -0.2], [-1.45, -0.4, hu + 0.3], [-1.45, 0.4, hu + 0.62]], W, 84, 408), I = Y.I;
      /* caisse 1 : à plat au pied, puis sur la pente, puis à plat sur le quai */
      var qz = D.u(xr, 0, L), qq = -e / 2 + (Lu + e) * qz, ti = a * D.ease(D.u(qq, -e / 2, e / 2)) * (1 - D.ease(D.u(qq, Lu - e / 2, Lu + e / 2))), ca = qq < 0 ? [aT + Bu - qq, 0] : qq < Lu ? [aT + Bu - qq * Math.cos(a), qq * s] : [aT - (qq - Lu), hu]; ca[1] += Math.max(0, Math.sin(Math.abs(ti - (qq > 0 && qq < Lu ? a : 0))) * e * 0.4);
      function P1(u, v, w){ return [ca[0] + u * Math.cos(ti) + w * Math.sin(ti), bm + v, ca[1] - u * Math.sin(ti) + w * Math.cos(ti)]; } var z2 = xd * sc, zB = hu + e + 0.36; function P2(u, v, w){ return [a2 + u, b2 + v, z2 + w]; }
      var gris = dk ? "#6d84a6" : "#8b9ab0", acier = dk ? "#8fa5c4" : "#5f7088", noir = dk ? "#c5d3e8" : "#2c3b50", i;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, [Hh, A0.toFixed(2), M].join("/"), function(z){ Y.socle(z, -1.5, 1.5, -0.55, 0.55, {sol:"beton", ep:0.14});
          Y.arbre(z, 0.62, -0.47, 0.36, 0); Y.arbre(z, 1.28, -0.38, 0.30, 0);
          /* quai : bloc de béton, bande jaune et noire au bord */
          Y.boite(z, -1.46, b0 - 0.08, 0, aT + 1.46, bp - b0 + 0.08, hu, dk ? ["#4a6184", "#2c4163", "#22365a"] : ["#eef2f7", "#c3cedb", "#a9b7c8"]); var nb = 7, lb = (bp - b0 + 0.08) / nb; for (i = 0; i < nb; i++) Y.poly(z, [[aT, b0 - 0.08 + i * lb, hu], [aT, b0 - 0.08 + (i + 1) * lb, hu], [aT - 0.05, b0 - 0.08 + (i + 1) * lb, hu], [aT - 0.05, b0 - 0.08 + i * lb, hu]], i % 2 ? "#26303d" : "#f2b632");
          for (var gr = 0; gr <= Hh + 1e-6; gr += 0.25){ var gz = gr * sc, gl = Math.abs(gr * 2 - Math.round(gr * 2)) < 1e-6 ? 0.10 : 0.05; if (gz < hu + 1e-6) Y.tige(z, [aT - 0.02 - gl, bp + 0.004, gz], [aT - 0.02, bp + 0.004, gz], 0.012, dk ? "#c5d3e8" : "#1a5fa8"); }
          /* rampe : flanc ajouré et tablier strié */
          Y.poly(z, [[aT, b0, 0], [aT + Bu + 0.10, b0, 0], [aT + Bu + 0.14, b1 + 0.16, 0], [aT, b1 + 0.16, 0]], dk ? "#0d1830" : "#8797ab", 0.35); Y.poly(z, [[aT, b1, 0], [aT + Bu, b1, 0], [aT, b1, hu]], dk ? "#3d5479" : "#9fb0c6"); for (i = 1; i < 7; i++){ var ap = aT + Bu * i / 7, hp = hu * (1 - i / 7), an = aT + Bu * (i - 1) / 7; Y.tige(z, [ap, b1 + 0.004, 0], [ap, b1 + 0.004, hp], 0.018, acier); Y.tige(z, [ap, b1 + 0.004, 0], [an, b1 + 0.004, hu * (1 - (i - 1) / 7) * 0.98], 0.011, acier); }
          Y.poly(z, [[aT, b0, hu], [aT + Bu, b0, 0], [aT + Bu, b1, 0], [aT, b1, hu]], dk ? "#5e769c" : "#dbe3ed"); for (i = 1; i < 26; i++){ var u = i / 26; Y.poly(z, [[aT + Bu * u, b0 + 0.05, hu * (1 - u)], [aT + Bu * (u + 0.008), b0 + 0.05, hu * (1 - u - 0.008)], [aT + Bu * (u + 0.008), b1 - 0.05, hu * (1 - u - 0.008)], [aT + Bu * u, b1 - 0.05, hu * (1 - u)]], dk ? "#4a6184" : "#c1ccda"); }
          [b0, b1].forEach(function(b){ Y.tige(z, [aT, b, hu + 0.012], [aT + Bu, b, 0.012], 0.030, OR); }); }, orb);
        /* partie parcourue de la pente */
        if (xr > 0.02) Y.tige(ctx, [aT + Bu, b1 + 0.01, 0.015], [aT + Bu * (1 - qz), b1 + 0.01, hu * qz + 0.015], 0.055, "#ff8a1f");
        /* treuil sur le quai, rouleau au bord, câble parallèle à la pente */
        var tr = -1.34, cz = hu + 0.10; Y.boite(ctx, tr - 0.07, bm - 0.12, hu, 0.14, 0.24, 0.05, noir); Y.tige(ctx, [tr, bm - 0.09, cz], [tr, bm + 0.09, cz], 0.10, dk ? "#b06a2a" : "#e08a1e"); Y.tige(ctx, [tr, bm + 0.10, cz - 0.02], [tr, bm + 0.10, cz + 0.09 * Math.cos(T0 * (on || lib < 99 ? 1 : 0))], 0.02, noir);
        var at = P1(-e / 2, 0, 0.055), ro1 = [aT, bm, hu + 0.05]; if (qq < Lu - 0.03){ Y.tige(ctx, [tr, bm, cz], ro1, 0.016, noir); Y.tige(ctx, ro1, at, 0.016, noir); } else Y.tige(ctx, [tr, bm, cz], at, 0.016, noir); Y.tige(ctx, [aT, b0 + 0.05, hu + 0.03], [aT, b1 - 0.05, hu + 0.03], 0.04, gris);
        Y.trie(ctx, [[ca[0], bm, function(){ caisse(ctx, Y, P1, e, dk); }], [1.24, 0.30, function(){ Y.ombre(ctx, 1.24, 0.30, 0.17, 0.2); for (var j = 0; j < 3; j++) Y.boite(ctx, 1.08, 0.16, j * 0.062, 0.30, 0.27, 0.042, dk ? "#8a6a44" : "#d9ab72"); }], [a2, b2, function(){
          /* potence : mât sur le quai, bras, palan, crochet */
          Y.ombre(ctx, a2, b2, e * 0.72, 0.26 - 0.10 * z2 / hu); Y.tige(ctx, [a2, 0.05, hu], [a2, 0.05, zB], 0.055, "#f2b632"); caisse(ctx, Y, P2, e, dk); Y.tige(ctx, [a2, b2, zB - 0.06], [a2, b2, z2 + e + 0.07], 0.016, noir); Y.tige(ctx, [a2 - e * 0.42, b2, z2 + e], [a2, b2, z2 + e + 0.07], 0.012, noir); Y.tige(ctx, [a2 + e * 0.42, b2, z2 + e], [a2, b2, z2 + e + 0.07], 0.012, noir); Y.tige(ctx, [a2, 0.05, zB - 0.16], [a2, 0.21, zB], 0.032, "#f2b632"); Y.tige(ctx, [a2, 0.01, zB], [a2, b2 + 0.06, zB], 0.055, "#f2b632"); Y.boite(ctx, a2 - 0.05, b2 - 0.045, zB - 0.10, 0.10, 0.09, 0.07, noir); }]]);
        /* forces : même échelle pour les deux flèches */
        var fl = 0.50, o1 = P1(-e * 0.1, 0, e + 0.06), lf = Math.max(0.10, fl * s); Y.fleche(ctx, o1, [o1[0] - lf * Math.cos(ti), o1[1], o1[2] + lf * Math.sin(ti)], 4.5, "#f07a12"); Y.fleche(ctx, [a2, b2 + e / 2 + 0.01, z2 + e * 0.5], [a2, b2 + e / 2 + 0.01, z2 + e * 0.5 + fl], 4.5, dk ? "#6fb0ff" : "#1f6fd0");
      });
      var ft = I(Bu < 1.15 ? aT + Bu + 0.24 : aT + Bu * 0.66, 0.27, 0); D.raw(ctx, function(){ D.T(ctx, "α = " + aq + "°", ft[0], ft[1], {s:15.5, w:800, c:dk ? "#ffffff" : "#10305c"}); });
      /* étiquettes : force et chemin de chaque caisse, quand la démo les annonce */
      var c1 = P1(0, 0, e), q1 = I(c1[0], c1[1], c1[2]), q2 = I(a2, b2 + e / 2, z2 + e / 2), v1 = on ? (t < 13.9 ? D.u(t, 7, 7.3) : D.u(t, 19.7, 20) * (1 - D.u(t, 27, 27.2))) : 1, v2 = on ? D.u(t, 3.2, 3.5) * (1 - D.u(t, 13.7, 13.9)) + D.u(t, 19.7, 20) * (1 - D.u(t, 27, 27.2)) : 1;
      function tag(v, X, Yy, LL, px, py){ if (v <= 0) return; ctx.save(); ctx.globalAlpha *= v; Q.tag(ctx, X, Yy, LL, px, py, W); ctx.restore(); } var pc = I(aT, b0 - 0.08, hu);
      tag(v1, Math.max(q1[0] + (mob ? 84 : 104), W * 0.5), Math.max(104, q1[1] - 34), [[tF, OR, 16], ["sur " + tL, null, 14]], q1[0] + 14, q1[1] + 2); tag(v2, Math.max(52, q2[0] + 4), Math.min(352, I(a2, b2, 0)[1] + 46), [[tP, BL, 16], ["sur " + tH, null, 14]], q2[0], q2[1] + e * SS * 0.55);
      if (!SFA.studio) orb.conseil(ctx, 96, 401, T0);
      if (!on){ G.s = I(aT, b1, hu); D.appel(ctx, G.s[0], G.s[1], 7, OR, T0); D.dot(ctx, G.s[0], G.s[1], OR, 6.5); } else G.s = null;
      /* carte : force en fonction de la distance ; l'aire de chaque rectangle est le travail */
      var y0 = 420, x0 = 14, w0 = W - 28; Q.carte(ctx, x0, y0, w0, H - y0 - 14); var xm = on ? 10 : [2, 5, 10, 20, 40].filter(function(z){ return z >= Lq * 1.06; })[0], ym = Pd * 1.16, yt = [[0, "0"], [Pd, D.nz(Pd, 0)]], xt = []; for (i = 0; i <= 5; i++) xt.push([xm * i / 5, D.nz(xm * i / 5, 1)]);
      var A = G.A = D.plot(ctx, {L:x0 + 46, R:x0 + w0 - 22, T:y0 + 38, B:H - 46, x0:0, x1:xm, y0:0, y1:ym, xt:xt, yt:yt}); D.T(ctx, "force (N)", x0 + 14, y0 + 17, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "distance (m)", A.R + 6, A.B + 25, {s:14, w:700, c:D.MUT, a:"right"});
      var K = [], z; for (z = Hh; z <= xm; z += (xm - Hh) / 90) K.push([A.X(z), A.Y(Wk / z)]); var vh = on ? D.u(t, 10.4, 11) : 1; if (vh > 0){ ctx.save(); ctx.globalAlpha *= vh; D.line(ctx, K, "#8a97aa", 2, [5, 4]); ctx.restore(); }
      function rect(d, f, col, al){ if (d <= 0) return; ctx.fillStyle = D.rgba(col, al); ctx.fillRect(A.X(0), A.Y(f), A.X(d) - A.X(0), A.B - A.Y(f)); D.line(ctx, [[A.X(0), A.Y(f)], [A.X(d), A.Y(f)], [A.X(d), A.B]], col, 2.6); } rect(xd, Pd, BL, 0.20); rect(xr, F, "#e0700f", 0.24);
      /* aires : à l'intérieur si la place suffit, sinon à côté */
      var la = tW, l15 = D.tw(ctx, la, 16, 800), vd = on ? v2 * (t > 10.4 ? 1 : 0) : xd >= Hh ? 1 : 0, vr = on ? v1 * (t > 10.4 ? 1 : 0) : xr >= L ? 1 : 0, hr = A.B - A.Y(F), wd = A.X(Hh) - A.X(0);
      if (on ? t < 13.9 : 1) vd = Math.min(1, vd); if (vd > 0){ ctx.save(); ctx.globalAlpha *= vd; var inD = wd > l15 + 8; D.T(ctx, la, inD ? A.X(Hh / 2) : A.X(Hh) + 9, inD && Math.abs(A.Y(F) - A.Y(Pd) - 15) < 13 ? A.Y(Pd) - 12 : A.Y(Pd) + 15, {s:16, w:800, c:BL, a:inD ? "center" : "left", halo:!inD}); ctx.restore(); }
      if (vr > 0){ ctx.save(); ctx.globalAlpha *= vr; var xc = (Math.max(A.X(Hh), A.X(0)) + A.X(L)) / 2, ok = A.X(L) - A.X(Hh) > l15 + 6; if (hr > 22 && ok) D.T(ctx, la, xc, A.B - hr / 2, {s:16, w:800, c:OR}); else if (ok) D.T(ctx, la, A.X(Hh) + 10, A.Y(F) - 12, {s:16, w:800, c:OR, a:"left"}); else D.T(ctx, la, A.X(L) + 12, A.B - 14, {s:16, w:800, c:OR, a:"left", halo:true}); ctx.restore(); }
      G.p = [A.X(Lq), A.Y(Fq)]; D.dot(ctx, A.X(Hh), A.Y(Pd), BL, on || xd >= Hh ? (xd >= Hh ? 5.5 : 0.01) : 0.01); if (!on){ D.appel(ctx, G.p[0], G.p[1], 8, OR, T0); D.dot(ctx, G.p[0], G.p[1], OR, 7.5); } else if (xr >= L) D.dot(ctx, A.X(L), A.Y(F), OR, 5.5);
      V.end();
      var su = on && (t < 7 || t >= 13.9 && t < 19.7 || t > 27), sd = on && t < 3.2; ro.set(0, su ? "?" : tF); ro.set(1, su ? "?" : tL); ro.set(2, su || on && t < 10.4 ? "?" : tW); ro.set(3, sd ? "?" : tP + " sur " + tH + " = " + tW);
      nt(on ? "Deux caisses de 50 kg montent à 1,5 m, sans frottement : l'une par la rampe, l'autre tout droit." : "F = m·g·sin α = " + D.nz(Pd, 1) + " × sin " + aq + "° ≈ " + tF + " ; L = h / sin α ≈ " + tL + ". Le travail F·L = m·g·h = " + tW + " ne dépend pas de l'angle (sans frottement)."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag){ var Lz = +h.value / Math.sin(+al.value * Math.PI / 180), TM = 4.2; lib += dt; if (lib > TM + 4.5) lib = 0; x = Lz * D.u(lib, 0.2, TM); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c05-plan-incline> */

/* ---- Grimper un escalier (refaite le 12/12/2026 en « schéma 2D ») : profil d'escalier, bloc qui monte, courbe P(t) dont l'aire est l'énergie ---- */
SFA.sim((function(){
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

function nice(v){ var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
return {
  id:"p4-c05-puissance-escalier", ch:"c05", tag:"Puissance",
  titre:"Grimper un escalier : énergie ou puissance ?",
  resume:"Monter en 20 s ou en 5 s : même énergie, mais pas la même puissance. L'aire sous P(t) est l'énergie.",
  but:"Le bloc qui gravit le profil d'escalier représente un élève de masse m. Choisis la masse, la hauteur et le temps de montée (glisse sur l'escalier pour revenir à un instant de la montée). Sur le graphique P(t), compare une montée lente et une montée rapide : même aire (même énergie), mais pas la même hauteur (puissance).",
  aRetenir:"L'énergie fournie contre la pesanteur (le travail du poids, au signe près) est E = m·g·h : elle ne dépend pas du temps. La puissance P = E/t mesure la rapidité du transfert (watt = joule par seconde) : monter 2 fois plus vite demande 2 fois plus de puissance. Sur le graphique P(t), l'aire sous la courbe est l'énergie.",
  piege:"Énergie (J) et puissance (W) ne sont pas la même chose : un watt, c'est un joule PAR seconde. Le corps humain produit en réalité beaucoup plus de puissance chimique que la puissance utile calculée ici (rendement musculaire d'environ 25 %).",
  build:function(k, S){
    var c = mkc(k, 1.15, 1.64), st = {auto:true, sc:0, el:0, hold:0, drag:false, tt:0, geo:null, runs:[], key:""};
    S.studioDark(c);   /* palette de nuit en mode studio */
    function user(){ st.auto = false; st.el = 0; st.hold = 0; }
    var m = k.slider("Masse", 40, 100, 5, 65, "kg", user);
    var h = k.slider("Hauteur à gravir", 3, 30, 1, 9, "m", user);
    var t = k.slider("Temps de montée", 3, 120, 1, 20, "s", user);
    var SC = [20, 5];
    k.button("▶ Démonstration", function(){ st.auto = true; st.sc = 0; m.set(65); h.set(9); t.set(20); st.el = 0; st.hold = 0; st.runs = []; }, true);
    k.button("Remonter depuis le bas", function(){ st.el = 0; st.hold = 0; });
    var ro = k.readouts(["Énergie fournie E = m·g·h", "Puissance moyenne P", "Équivalent en ampoules de 60 W"]);
    var nt = k.note("", "");
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(ty, p){
      var q = st.geo; if (!q) return;
      var inS = p.y > q.sTop && p.y < q.sBot + 10 && p.x > q.x0 - 30 && p.x < q.x1 + 30;
      if (ty === "move"){ c.cv.style.cursor = inS ? "ew-resize" : "default"; return; }
      if (ty === "down" && inS){ st.drag = true; st.auto = false; st.hold = 0; }
      if ((ty === "down" || ty === "drag") && st.drag){ st.el = clamp((p.x - q.x0) / (q.x1 - q.x0), 0, 1) * t.value; k.redraw(); }
      if (ty === "up") st.drag = false;
    });
    function speed(T){ return Math.max(4, Math.round(T / 8)); }
    var lp = k.loop(function(dt){
      st.tt += dt;
      var T = t.value, key = m.value + "/" + h.value;
      if (key !== st.key){ st.key = key; st.runs = []; }
      if (st.el > T) st.el = T;
      if (!st.drag){
        if (st.el < T){ st.el = Math.min(T, st.el + dt * speed(T)); if (st.el >= T){ var P0 = m.value * G * h.value / T; st.runs = st.runs.filter(function(r){ return r.T !== T; }); st.runs.push({T:T, P:P0}); if (st.runs.length > 2) st.runs.shift(); } }
        else { st.hold += dt; if (st.hold > 2.8){ st.hold = 0; if (st.auto){ st.sc = (st.sc + 1) % SC.length; t.set(SC[st.sc]); } st.el = 0; } }
      }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      if (S.studio) c.clear();   /* palette de nuit : le fond clair n'est pas peint, on efface la scène précédente */
      var W = c.W, H = c.H, g = c.ctx, mob = W < 500, M = m.value, Hh = h.value, T = t.value, E = M * G * Hh, Pw = E / T, el = Math.min(st.el, T), done = st.el >= T - 1e-9;
      /* valeurs affichées : W est un entier (m multiple de 5 → m·g entier) ; P arrondie à l'unité ; ampoules calculées avec P affichée */
      var Er = Math.round(E), Pr = Math.round(Pw), Enow = Math.round(E * el / T);
      paper(c, false);
      var ch = mob ? 68 : 66; card(c, 10, 10, W - 20, ch);
      TX(c, "P = " + F(Pr, 0) + " W", 24, 10 + 25, {size:mob ? 23 : 27, color:P.red, weight:900, align:"left"});
      TX(c, "E = m·g·h = " + F(Er, 0) + " J · durée " + F(T, 0) + " s", 24, 10 + ch - 15, {size:mob ? 12 : 13, color:INK, weight:800, align:"left"});
      TX(c, F(el, 1) + " s", W - 24, 10 + 22, {size:mob ? 17 : 19, color:INK, weight:900, align:"right"});
      TX(c, "accéléré ×" + F(speed(T), 0), W - 24, 10 + ch - 15, {size:12, color:MUTED, weight:800, align:"right"});
      /* phrase */
      var rs = st.runs.slice().sort(function(a2, b2){ return b2.T - a2.T; }), phr, pc = INK;
      if (done && rs.length === 2){ var r1 = rs[0].T / rs[1].T, r2 = rs[1].P / rs[0].P; phr = "même aire, " + F(r1, r1 % 1 ? 1 : 0) + " fois plus vite : " + F(r2, Math.abs(r2 - Math.round(r2)) > 0.04 ? 1 : 0) + " fois plus de puissance"; pc = P.red; }
      else if (done){ phr = "arrivé : " + F(Pr, 0) + " W ≈ " + F(Pr / 60, 1) + " ampoules de 60 W"; pc = P.red; }
      else phr = "énergie déjà fournie : " + F(Enow, 0) + " J";
      TX(c, phr, W / 2, 10 + ch + 20, {size:mob ? 13.5 : 15, color:pc, weight:900});
      /* profil d'escalier : hauteur à l'échelle (règle à gauche), marches schématiques */
      var gh = mob ? 214 : 230, sTop = 10 + ch + 74, sBot = H - gh - 30, x0 = mob ? 96 : 110, x1 = W - (mob ? 54 : 70), Hp = sBot - sTop, N = clamp(Math.round(Hh / 0.17), 4, 30), run = (x1 - x0) / N, rise = Hp / N;
      var Yh = function(y){ return sBot - y / Hh * Hp; };
      st.geo = {sTop:sTop, sBot:sBot, x0:x0, x1:x1};
      g.beginPath(); g.moveTo(14, sBot); g.lineTo(x0, sBot); for (var j = 0; j < N; j++){ g.lineTo(x0 + j * run, sBot - (j + 1) * rise); g.lineTo(x0 + (j + 1) * run, sBot - (j + 1) * rise); } g.lineTo(W - 14, sTop); g.lineTo(W - 14, sBot + 14); g.lineTo(14, sBot + 14); g.closePath();
      g.fillStyle = lg(g, 0, sTop, 0, sBot, [[0, "#e4e9f0"], [1, "#d3dae4"]]); g.fill();
      g.beginPath(); g.moveTo(14, sBot); g.lineTo(x0, sBot); for (j = 0; j < N; j++){ g.lineTo(x0 + j * run, sBot - (j + 1) * rise); g.lineTo(x0 + (j + 1) * run, sBot - (j + 1) * rise); } g.lineTo(W - 14, sTop); g.strokeStyle = LINE; g.lineWidth = 2.4; g.lineJoin = "round"; g.stroke();
      /* règle des hauteurs */
      var rx = 30, stp = [1, 3, 5, 10].filter(function(q){ return Hh / q <= 4 + 1e-9; })[0] || 10;
      seg(g, [rx, sBot], [rx, sTop], 1.4, MUTED);
      for (var yv = 0; yv <= Hh + 1e-9; yv += stp){ seg(g, [rx - 4, Yh(yv)], [rx + 4, Yh(yv)], 1.4, MUTED); TX(c, F(yv, stp < 1 ? 1 : 0), rx - 7, Yh(yv), {size:12, color:MUTED, weight:700, align:"right"}); }
      TX(c, "(m)", rx - 4, sTop - 16, {size:12, color:MUTED, weight:800, align:"right"});
      TX(c, "h = " + F(Hh, 0) + " m", W - 18, sTop + 44, {size:13, color:INK, weight:900, align:"right", bg:"rgba(255,255,255,.9)"});
      /* bloc : saute de marche en marche ; la hauteur gagnée y = h·t/T */
      var u = el / T, jj = u * N, js = Math.min(N - 1e-9, jj), ji = Math.floor(js), fr = js - ji, hop = ease(fr / 0.55);
      var bxp = x0 + (ji - 0.5 + ease(fr)) * run, byp = sBot - (ji + hop) * rise - Math.sin(clamp(fr / 0.55, 0, 1) * Math.PI) * rise * 0.6;
      if (u <= 0){ bxp = x0 - run * 0.5; byp = sBot; } if (done){ bxp = x1 + Math.min(40, (W - 14 - x1) * 0.5); byp = sTop; }
      var bs = clamp(run * 1.3, 18, 30), yNow = Hh * u;
      D.line(c, rx + 6, Yh(yNow), bxp - bs / 2 - 4, Yh(yNow), alpha(P.acc, 0.45), 1.4, [4, 4]);
      rr(g, bxp - bs / 2, byp - bs, bs, bs, 5); g.fillStyle = lg(g, 0, byp - bs, 0, byp, [[0, "#3f6fc0"], [1, "#2a539d"]]); g.fill();
      var yLab = "y = " + F(yNow, 1) + " m", yLy = Yh(yNow) - 11, yLw = textW(c, yLab, 12, 800), kLab = F(M, 0) + " kg", kLw = textW(c, kLab, 12.5, 800), kLx = bxp - bs / 2 - 8, kLy = byp - bs / 2 - (done ? 0 : 10);
      if (kLx - kLw - 6 < rx + 10 + yLw + 6 && Math.abs(kLy - yLy) < 24) kLy = Math.min(kLy, yLy - 24);
      tag(c, kLab, kLx, kLy, P.acc, 12.5, "right");
      if (!done && u > 0) farrow(c, bxp + bs / 2 + 6, byp - bs / 2 + 8, bxp + bs / 2 + 6, byp - bs / 2 - 14, P.green, 3);
      TX(c, yLab, rx + 10, yLy, {size:12, color:P.acc, weight:800, align:"left", bg:"rgba(255,255,255,.9)"});
      if (!st.drag && !st.auto) grip(c, bxp, byp - bs / 2, P.acc, st.tt);
      /* graphique P(t) : l'aire sous la courbe est l'énergie */
      var gy0 = H - gh - 8; card(c, 10, gy0, W - 20, gh);
      var tmax = 0, pmax = Pw; st.runs.forEach(function(r){ tmax = Math.max(tmax, r.T); pmax = Math.max(pmax, r.P); }); tmax = Math.max(tmax, T) * 1.12; pmax *= 1.25;
      var sx = niceStep(tmax, mob ? 4 : 6), sy = niceStep(pmax, 3);
      var pl = plot(c, {x:10, y:gy0, w:W - 20, h:gh, x0:0, x1:Math.ceil(tmax / sx) * sx, y0:0, y1:Math.ceil(pmax / sy) * sy, sx:sx, sy:sy, ylab:"P (W)", ycol:P.red, xname:"t (s)", padL:mob ? 46 : 52, padR:16, padT:28, padB:24});
      g.save(); g.beginPath(); g.rect(pl.L, pl.T - 2, pl.R - pl.L, pl.B - pl.T + 4); g.clip();
      st.runs.forEach(function(r){ if (r.T === T) return; var xr = pl.X(r.T), yr = pl.Y(r.P); g.fillStyle = "rgba(31,75,158,.10)"; g.fillRect(pl.L, yr, xr - pl.L, pl.B - yr); g.setLineDash([5, 4]); g.strokeStyle = P.acc; g.lineWidth = 2; g.beginPath(); g.moveTo(pl.L, yr); g.lineTo(xr, yr); g.lineTo(xr, pl.B); g.stroke(); g.setLineDash([]); });
      var xe = pl.X(el), yP = pl.Y(Pw);
      g.fillStyle = "rgba(192,50,29,.16)"; g.fillRect(pl.L, yP, xe - pl.L, pl.B - yP);
      if (el > 0){ g.strokeStyle = P.red; g.lineWidth = 3.2; g.beginPath(); g.moveTo(pl.L, pl.B); g.lineTo(pl.L, yP); g.lineTo(xe, yP); if (done) g.lineTo(xe, pl.B); g.stroke(); }
      g.restore();
      if (el > 0) D.dot(c, xe, yP, 5.5, P.red);
      st.runs.forEach(function(r){ if (r.T === T) return; var s0 = F(r.T, 0) + " s : " + F(Math.round(r.P), 0) + " W", w0 = textW(c, s0, 12, 800), xr0 = Math.min(pl.X(r.T), pl.R), lft = xr0 - 4 - w0 >= pl.L + 4; TX(c, s0, lft ? xr0 - 4 : Math.min(xr0 + 6, pl.R - w0), pl.Y(r.P) - 11, {size:12, color:P.acc, weight:800, align:lft ? "right" : "left", bg:"rgba(255,255,255,.92)"}); });
      var al = "aire = " + F(Enow, 0) + " J", aw = textW(c, al, 12.5, 800);
      if (el > 0) TX(c, al, xe - pl.L > aw + 12 && pl.B - yP > 22 ? (pl.L + xe) / 2 : Math.min(xe + 8, pl.R - aw), xe - pl.L > aw + 12 && pl.B - yP > 22 ? (yP + pl.B) / 2 : yP - 13, {size:12.5, color:shade(P.red, -0.2), weight:800, align:xe - pl.L > aw + 12 && pl.B - yP > 22 ? "center" : "left", bg:"rgba(255,255,255,.92)"});
      ro.set(0, F(Er, 0) + " J"); ro.set(1, F(Pr, 0) + " W"); ro.set(2, F(Pr / 60, 1) + " ampoules");
      nt.set("E = m·g·h = " + F(M, 0) + " × 9,8 × " + F(Hh, 0) + " = " + F(Er, 0) + " J ; P = E / t = " + F(Er, 0) + " / " + F(T, 0) + " = " + F(Pr, 0) + " W, soit " + F(Pr / 60, 1) + " ampoules de 60 W. " + (Pw > 735 ? "Plus d'un cheval-vapeur (735 W) : un effort de sprint, impossible à tenir longtemps." : Pw < 100 ? "Moins de 100 W : une puissance qu'on peut soutenir des heures." : "Puissance soutenable seulement quelques minutes."), Pw > 735 ? "warn" : "");
    });
  }
};
})());

var DEV = [
  ["Centrale à gaz (cycle combiné)", 0.55, "électricité", "chaleur rejetée"],
  ["Centrale nucléaire", 0.33, "électricité", "chaleur rejetée"],
  ["Ligne haute tension + transformateurs", 0.93, "électricité livrée", "chaleur (effet Joule)"],
  ["Moteur électrique", 0.90, "énergie mécanique", "chaleur"],
  ["Lampe à incandescence", 0.05, "lumière", "chaleur"],
  ["Lampe LED", 0.40, "lumière", "chaleur"],
  ["Moteur d'une voiture à essence", 0.25, "mouvement", "chaleur"],
  ["Voiture électrique (batterie → roues)", 0.85, "mouvement", "chaleur"],
  ["Chaudière à condensation", 0.95, "chaleur utile", "chaleur perdue (fumées)"],
  ["Panneau solaire", 0.18, "électricité", "chaleur et réflexion"]
];
/* <v8 p4-c05-sankey> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : chaque appareil est dessiné au-dessus de son étage ; 1 point qui circule = une part de l'énergie ; largeurs strictement proportionnelles */
var H = 620, NOM = ["centrale à gaz", "centrale nucléaire", "ligne électrique", "moteur électrique", "ampoule à filament", "lampe LED", "moteur à essence", "voiture électrique", "chaudière", "panneau solaire"], LAR = [98, 96, 98, 90, 56, 58, 104, 96, 56, 98], BLE = "#2f6fd0", ORA = "#e5622a", VER = "#1f8f63";
SFA.sim({
  id:"p4-c05-sankey", ch:"c05", tag:"Diagramme de Sankey",
  titre:"Chaîne énergétique et rendement global",
  resume:"Enchaîne jusqu'à trois appareils : les rendements se multiplient.",
  but:"Choisis des appareils à la suite (le deuxième et le troisième sont facultatifs). Touche un appareil pour le changer, tire sur la bande bleue pour régler l'énergie de départ. Lis les pertes à chaque étape.",
  aRetenir:"Rendement η = énergie utile / énergie reçue, toujours inférieur à 100 %. Dans une chaîne, les rendements se multiplient : η<sub>total</sub> = η₁ × η₂ × η₃. Les pertes ne disparaissent pas : elles deviennent de l'énergie thermique dispersée.",
  piege:"Le rendement global n'est pas la moyenne des rendements : trois étages à 90 % ne donnent pas 90 % mais 73 %. (Valeurs de rendement : ordres de grandeur typiques, simplifiés.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.4, TA = 15, TB = 19.8, T0 = 0, G = {col:[]}, drag = false, sm = [0.55, 0.93, 0.40], scv = 1.2;   /* TA : ampoule à filament ; TB : retour de la LED */
    var opts = DEV.map(function(x, i){ return [i, x[0] + " (η = " + S.fmt(x[1] * 100, 0) + " %)"]; }), optN = [["-1", "— (aucun)"]].concat(opts);
    var d1 = k.select("Appareil 1", opts, 0, stop), d2 = k.select("Appareil 2", optN, 2, stop), d3 = k.select("Appareil 3", optN, 5, stop), sels = [d1, d2, d3], e0 = k.slider("Énergie de départ", 10, 100, 5, 100, "MJ", stop);
    var demo = D.demo(k, function(){ depart(); drive(0); }), ro = k.readouts(["Rendement total", "Énergie utile finale", "Énergie dissipée"]), nt = D.note(k);
    function stop(){ demo.stop(); } function depart(){ d1.set(0); d2.set(2); d3.set(5); e0.set(100); }
    function drive(t){ if (+d1.value !== 0) d1.set(0); if (+d2.value !== 2) d2.set(2); d3.set(t >= TA && t < TB ? 4 : 5); }
    var TI = [[0, "Combien d'énergie devient lumière ?"],
      [3.3, [["La centrale perd "], ["45 MJ", ORA]], ["55 MJ d'électricité pour 100 MJ de gaz"]],
      [7.3, [["La ligne perd "], ["4 MJ", ORA]], ["les câbles chauffent un peu : il reste 51 MJ"]],
      [11, [["Lumière : "], ["20 MJ", VER]], ["la LED perd encore 31 MJ en chaleur"]],
      [TA, "Et une ampoule à filament ?"], [TA + 1, [["Ampoule à filament : "], ["2,6 MJ", VER]], ["de lumière ; 49 MJ perdus en chaleur"]],
      [TB, [["Avec une LED : "], ["un cinquième", VER]], ["devient lumière ; le reste chauffe l'air"]]];
    var COURT = ["centrale", "centrale", "ligne", "moteur", "ampoule", "lampe", "moteur", "voiture", "chaudière", "panneau"];
    /* question en grand dans le bandeau : deux lignes de longueurs voisines si une seule ne tient pas */
    function question(ctx, W, q){ var s = W < 420 ? 23 : 27, m = W - 46, L = [q], i, a, b, best = 1e9, M = q.replace(" ?", "\u00a0?").split(" "); D.head(ctx, W, "", ""); if (D.tw(ctx, q, s, 800) > m) for (i = 1; i < M.length; i++){ a = M.slice(0, i).join(" "); b = M.slice(i).join(" "); var w = Math.max(D.tw(ctx, a, s, 800), D.tw(ctx, b, s, 800)); if (w < best){ best = w; L = [a, b]; } } while (s > 15 && L.some(function(z){ return D.tw(ctx, z, s, 800) > m; })) s -= 0.5; L.forEach(function(z, j){ D.T(ctx, z, 24, L.length > 1 ? 32 + j * 29 : 46.5, {s:s, w:800, a:"left"}); }); }
    c.pointer(function(type, q){ var p = V.pt(q), h = G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 24, i = -1; G.col.forEach(function(b, j){ if (D.inBox(b, p)) i = j; });
      if (type === "move"){ c.cv.style.cursor = h ? "ns-resize" : i >= 0 ? "pointer" : "default"; return; } if (type === "down"){ if (h){ drag = true; stop(); } else if (i >= 0){ stop(); var s = sels[G.col[i][4]].el; s.selectedIndex = (s.selectedIndex + 1) % s.options.length; } }
      if (type === "drag" && drag) e0.set(D.clamp(Math.round((p.y - G.h[2]) / scv / 5) * 5, 10, 100)); if (type === "up") drag = false; render(); });
    /* ---- appareils, dessinés dans une boîte de 100 × 84, origine au milieu du bas ; p = puissance utile entre 0 et 1 ---- */
    function R(x, a, b, w, h, col, r){ D.rr(x, a, b, w, h, r || 0); x.fillStyle = col; x.fill(); } function gv(x, a, b, c0, c1){ return D.lin(x, 0, a, 0, b, [[0, c0], [1, c1]]); } function gh(x, a, b, col){ return D.lin(x, a, 0, b, 0, [[0, D.shade(col, -0.12)], [0.35, D.shade(col, 0.34)], [1, D.shade(col, -0.24)]]); }
    function P(x, L, col){ x.beginPath(); L.forEach(function(q, i){ x[i ? "lineTo" : "moveTo"](q[0], q[1]); }); x.closePath(); x.fillStyle = col; x.fill(); }
    function fumee(x, a, b, n, r){ for (var i = 0; i < n; i++){ var u = (T0 * 0.28 + i / n) % 1; D.disc(x, a + u * u * 9, b - u * 20, r * (0.55 + 0.7 * u), "rgba(150,165,185," + (0.5 * Math.sin(Math.PI * Math.min(1, u + 0.05))) + ")"); } }
    function roue(x, a, b, r){ D.disc(x, a, b, r, "#26303d"); D.disc(x, a, b, r * 0.55, "#c3ccd8"); for (var i = 0; i < 5; i++){ var g = T0 * 5 + i * 1.2566; D.line(x, [[a, b], [a + r * 0.5 * Math.cos(g), b + r * 0.5 * Math.sin(g)]], "#6b7a8f", 1.6); } }
    function voiture(x, col){ D.disc(x, 0, -2, 0.1, col); x.fillStyle = "rgba(20,35,60,.16)"; x.beginPath(); x.ellipse(0, -2, 46, 4, 0, 0, 6.2832); x.fill(); P(x, [[-26, -32], [-16, -50], [14, -50], [28, -32]], D.shade(col, -0.10)); P(x, [[-21, -33], [-13, -46], [-2, -46], [-2, -33]], "#bfe0f5"); P(x, [[2, -33], [2, -46], [12, -46], [22, -33]], "#bfe0f5"); R(x, -44, -34, 88, 22, gv(x, -34, -12, D.shade(col, 0.24), D.shade(col, -0.14)), 9); R(x, 38, -28, 6, 5, "#ffe08a", 2); R(x, -44, -28, 4, 6, "#d8402d", 2); roue(x, -25, -11, 9.5); roue(x, 25, -11, 9.5); }
    function culot(x, y){ for (var i = 0; i < 4; i++) R(x, -9, y + i * 4.2, 18, 3.4, gh(x, -9, 9, "#a9b3c0"), 1.5); R(x, -4, y + 17, 8, 3, "#3a4656", 1.5); }
    function halo(x, a, b, r, p){ x.fillStyle = D.rad(x, a, b, 0, r, [[0, "rgba(255,206,70," + (0.20 + 0.6 * p) + ")"], [1, "rgba(255,206,70,0)"]]); x.beginPath(); x.arc(a, b, r, 0, 6.2832); x.fill(); }
    var DES = [
      function(x){ fumee(x, 18, -76, 5, 5.5); fumee(x, 34, -68, 5, 4.5); R(x, 13, -74, 10, 60, gh(x, 13, 23, "#aab6c6"), 1); R(x, 30, -66, 9, 54, gh(x, 30, 39, "#aab6c6"), 1); R(x, 13, -68, 10, 5, "#d8503a"); R(x, 30, -60, 9, 5, "#d8503a"); R(x, -44, -40, 88, 40, gv(x, -40, 0, "#8fb0d6", "#5f84b3"), 3); P(x, [[-46, -40], [-46, -52], [-26, -40]], "#4f74a3"); P(x, [[-26, -40], [-26, -52], [-6, -40]], "#4f74a3"); for (var i = 0; i < 4; i++) R(x, 4 + i * 10, -32, 6, 8, "#ffe08a", 1); R(x, -38, -30, 26, 30, "#f4f7fb", 2); x.fillStyle = "#f0812a"; x.beginPath(); var f = 1 + 0.08 * Math.sin(T0 * 9); x.moveTo(-25, -4); x.bezierCurveTo(-38, -6, -33, -17, -26, -26 * f); x.bezierCurveTo(-24, -18, -14, -16, -25, -4); x.fill(); x.fillStyle = "#ffd257"; x.beginPath(); x.moveTo(-25, -4); x.bezierCurveTo(-31, -7, -28, -12, -25, -17 * f); x.bezierCurveTo(-23, -12, -19, -8, -25, -4); x.fill(); },
      function(x){ fumee(x, -18, -74, 7, 10); var i, L = [], M = []; for (i = 0; i <= 12; i++){ var z = i / 12, e = 14 + 15 * Math.pow(Math.abs(z - 0.72) / 0.72, 1.8) * (z < 0.72 ? 1 : 1.6); L.push([-18 - e, -72 * z]); M.unshift([-18 + e, -72 * z]); } P(x, L.concat(M), gh(x, -46, 10, "#d3dae4")); x.fillStyle = "#8b98aa"; x.beginPath(); x.ellipse(-18, -72, 17, 3.6, 0, 0, 6.2832); x.fill(); x.fillStyle = gh(x, 12, 46, "#e9edf3"); x.beginPath(); x.arc(29, -34, 16, Math.PI, 0); x.lineTo(45, 0); x.lineTo(13, 0); x.fill(); R(x, 13, -26, 32, 4, "#5f84b3"); R(x, 4, -18, 14, 18, "#7ea2cb", 1); },
      function(x){ var m = "#6a7c95", i; [[-30, 0.96], [30, 0.96]].forEach(function(q){ var a = q[0]; D.line(x, [[a - 11, 0], [a - 2, -74], [a + 2, -74], [a + 11, 0]], m, 2.4); for (i = 0; i < 4; i++){ var w0 = 11 - i * 2.3, w1 = 11 - (i + 1) * 2.3; D.line(x, [[a - w0, -i * 18.5], [a + w1, -(i + 1) * 18.5]], m, 1.3); D.line(x, [[a + w0, -i * 18.5], [a - w1, -(i + 1) * 18.5]], m, 1.3); } D.line(x, [[a - 16, -62], [a + 16, -62]], m, 2.6); [-15, 15].forEach(function(d){ D.line(x, [[a + d, -62], [a + d, -54]], "#3fa08a", 3); }); });
        [[-15, 15], [15, 45]].forEach(function(q, j){ var a0 = -30 + (j ? 15 : -15), a1 = 30 + (j ? 15 : -15), W = []; for (i = 0; i <= 14; i++){ var u = i / 14; W.push([a0 + (a1 - a0) * u, -54 + 4 * u * (1 - u) * 11]); } D.line(x, W, "#33475f", 1.8); for (i = 0; i < 3; i++){ var v = (T0 * 0.35 + i / 3) % 1; D.disc(x, a0 + (a1 - a0) * v, -54 + 4 * v * (1 - v) * 11, 2.4, "#ffc61a"); } }); },
      function(x){ R(x, -34, -8, 58, 8, "#3a4656", 2); R(x, -36, -56, 62, 50, D.lin(x, 0, -56, 0, -6, [[0, "#3f6fb5"], [0.35, "#8ab4ea"], [1, "#27497f"]]), 8); for (var i = 0; i < 7; i++) R(x, -28 + i * 7.6, -54, 2.4, 46, "rgba(15,35,70,.28)"); R(x, -18, -68, 24, 14, gv(x, -68, -54, "#8b9ab0", "#5f7088"), 2); R(x, 24, -50, 7, 38, "#5f7088", 2); R(x, 31, -35, 16, 8, gv(x, -35, -27, "#dfe6ee", "#8b9ab0"), 1); x.save(); x.translate(42, -31); x.scale(0.36, 1); D.disc(x, 0, 0, 15, "#3a4656"); for (i = 0; i < 3; i++){ var g = T0 * 6 + i * 2.0944; D.line(x, [[0, 0], [13 * Math.cos(g), 13 * Math.sin(g)]], "#c3ccd8", 3); } x.restore(); },
      function(x, p){ halo(x, 0, -50, 42, 0.25 + p); x.fillStyle = D.rad(x, -5, -56, 2, 26, [[0, "#fffdf0"], [0.6, "#ffeaa6"], [1, "#f2d27a"]]); x.beginPath(); x.moveTo(-9, -24); x.bezierCurveTo(-10, -34, -24, -40, -24, -54); x.arc(0, -54, 24, Math.PI, 0); x.bezierCurveTo(24, -40, 10, -34, 9, -24); x.closePath(); x.fill(); x.strokeStyle = "rgba(120,95,30,.45)"; x.lineWidth = 1.4; x.stroke(); D.line(x, [[-4, -24], [-9, -48]], "#8b9ab0", 1.4); D.line(x, [[4, -24], [9, -48]], "#8b9ab0", 1.4); var L = []; for (var i = 0; i <= 12; i++) L.push([-9 + i * 1.5, -48 - (i % 2 ? 6 : 0)]); D.line(x, L, "#ff7a1a", 2.2); culot(x, -23); },
      function(x, p){ halo(x, 0, -56, 42, 0.45 + p); x.fillStyle = D.rad(x, -6, -62, 2, 26, [[0, "#ffffff"], [0.7, "#f6f9ff"], [1, "#d5e0f0"]]); x.beginPath(); x.moveTo(-20, -44); x.bezierCurveTo(-27, -62, -18, -78, 0, -78); x.bezierCurveTo(18, -78, 27, -62, 20, -44); x.closePath(); x.fill(); x.strokeStyle = "rgba(90,110,140,.45)"; x.lineWidth = 1.2; x.stroke(); P(x, [[-20, -44], [20, -44], [11, -22], [-11, -22]], gh(x, -20, 20, "#aab6c6")); for (var i = -2; i <= 2; i++) D.line(x, [[i * 7.6, -43], [i * 4.4, -23]], "rgba(40,60,90,.35)", 1.6); [-10, 0, 10].forEach(function(a){ R(x, a - 2.6, -51, 5.2, 4.6, "#ffcf3f", 1); }); culot(x, -22); },
      function(x){ fumee(x, -50, -16, 5, 4.5); voiture(x, "#c8503c"); R(x, -49, -15, 8, 4, "#6b7a8f", 1.5); },
      function(x){ voiture(x, "#3b86c8"); R(x, -14, -30, 28, 12, "#1f8f63", 3); P(x, [[2, -29.5], [-6, -23], [-0.5, -23], [-3, -18.5], [6, -25], [0.5, -25]], "#ffffff"); },
      function(x){ R(x, -24, -76, 48, 62, D.lin(x, -24, 0, 24, 0, [[0, "#f8fafc"], [1, "#cdd6e1"]]), 5); x.strokeStyle = "#a9b5c4"; x.lineWidth = 1.2; D.rr(x, -24, -76, 48, 62, 5); x.stroke(); R(x, -14, -66, 28, 22, "#26303d", 3); for (var i = 0; i < 4; i++){ var f = 1 + 0.18 * Math.sin(T0 * 9 + i * 2); x.fillStyle = "#3f8fe8"; x.beginPath(); x.moveTo(-10.5 + i * 7 - 3, -46); x.quadraticCurveTo(-10.5 + i * 7, -46 - 22 * f * 0.9, -10.5 + i * 7 + 3, -46); x.fill(); } D.disc(x, -10, -32, 5, "#8b9ab0"); R(x, 0, -36, 14, 8, "#a6f0c0", 1.5); [[-16, "#c8503c"], [-6, "#c8503c"], [6, "#3b86c8"], [16, "#3b86c8"]].forEach(function(q){ R(x, q[0] - 2, -14, 4, 14, q[1]); }); R(x, 8, -84, 8, 9, "#8b9ab0", 1); },
      function(x){ var i; D.disc(x, 32, -68, 9, "#ffc61a"); for (i = 0; i < 8; i++){ var g = i * 0.7854 + T0 * 0.3; D.line(x, [[32 + 12 * Math.cos(g), -68 + 12 * Math.sin(g)], [32 + 16 * Math.cos(g), -68 + 16 * Math.sin(g)]], "#ffc61a", 2.2); } D.line(x, [[0, -22], [0, 0]], "#6b7a8f", 5); D.line(x, [[-16, 0], [16, 0]], "#6b7a8f", 4); var q = function(u, v){ return [-44 + u * 66 + v * 20, -16 - v * 44 + u * 0]; }; P(x, [q(-0.03, -0.04), q(1.03, -0.04), q(1.03, 1.04), q(-0.03, 1.04)], "#dfe6ee"); for (i = 0; i < 12; i++){ var a = i % 4 / 4, b = Math.floor(i / 4) / 3; P(x, [q(a + 0.015, b + 0.02), q(a + 0.235, b + 0.02), q(a + 0.235, b + 0.31), q(a + 0.015, b + 0.31)], i % 2 ? "#24508f" : "#2d5fa6"); } }];
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, hd = D.titre(t, TI), dk = D.dk(ctx), E0 = +e0.value, ch = [], i; sels.forEach(function(s, j){ if (+s.value >= 0) ch.push([+s.value, j]); });
      var n = ch.length, et = ch.map(function(q){ return DEV[q[0]][1]; }), E = [E0], Ev = [E0]; et.forEach(function(e, j){ E.push(E[j] * e); Ev.push(Ev[j] * sm[j]); }); var tot = E[n] / E0, nx = function(v){ return D.nz(v + 1e-9, v < 1 ? 2 : v < 3 || E0 < 50 ? 1 : 0); }, pcT = D.nz(tot * 100 + 1e-9, tot < 0.0095 ? 2 : 1) + " %", ex = Math.abs(tot - +tot.toFixed(4)) < 1e-9, prod = et.map(function(e){ return D.fx(e, 2); }).join(" × ") + (n > 1 ? (ex ? " = " : " ≈ ") + D.nz(tot, 4) : "") + ", soit " + pcT;
      if (on) { if (hd[2]) D.head(ctx, W, hd[1], hd[2], null, 0.5 + 0.5 * D.u(t, hd[0], hd[0] + 0.25)); else question(ctx, W, hd[1]); } else D.head(ctx, W, [["Utile : "], [nx(E[n]) + " MJ", VER], [" sur " + E0]], ["rendement total : " + prod, prod], null, 1);
      var KV = on ? [3.3, 7.3, 11].map(function(z){ return D.u(t, z, z + 0.3); }) : [1, 1, 1]; if (on && t >= TA) KV[2] = t < TB ? D.u(t, TA + 0.9, TA + 1.1) : D.u(t, TB + 0.15, TB + 0.35);
      /* géométrie : mêmes pixels par mégajoule partout */
      var L = 14, Rr = W - 14, s0 = mob ? 42 : 52, so = mob ? 52 : 78, cell = (Rr - L - s0 - so) / n, yT = 260, yE = 456, cw = Math.min(cell - 6, 190), pm = 0, p0 = 1, cible, y1 = 502; et.forEach(function(e){ pm = Math.max(pm, p0 * (1 - e)); p0 *= e; }); cible = Math.min(1.5, (cell - 26) / (100 * pm)); if (on) cible = Math.min(1.5, (cell - 26) / 48.6); scv += (cible - scv) * (on && t < 0.3 ? 1 : 0.14); var sc = scv, gx = [], act = on ? (t < 3.3 ? -1 : t < 7.3 ? 0 : t < 11 ? 1 : t < TB ? 2 : -1) : -1; G.col = [];
      for (i = 0; i < n; i++){ var x0 = L + s0 + cell * i + 3, wc = cell - 6; gx.push(x0 + 7); D.card(ctx, x0, 90, wc, y1 - 90, 11); G.col.push([x0, 90, x0 + wc, 238, ch[i][1]]); if (i === act || !on){ ctx.strokeStyle = i === act ? D.BLUE : "rgba(26,95,168,.35)"; ctx.lineWidth = i === act ? 2.6 : 1.3; D.rr(ctx, x0 + 1, 91, wc - 2, y1 - 92, 10); ctx.stroke(); } }
      /* bandes */
      function bande(x0, x1, h, a, b){ if (x1 <= x0 || h <= 0) return; D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, yT, 0, yT + h, [[0, a], [1, b]]); ctx.fillRect(x0, yT, x1 - x0, h); }); } var r0 = 7;
      for (i = 0; i < n; i++){ var yi = yT + Ev[i] * sc, yo = yT + Ev[i + 1] * sc, g = gx[i]; D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, yT + 20, 0, yE, [[0, ORA], [0.55, "#ee8a4d"], [1, D.rgba("#ee8a4d", dk ? 0.10 : 0.16)]]); ctx.beginPath(); ctx.moveTo(g, yo); ctx.arc(g, yi + r0, yi + r0 - yo, -Math.PI / 2, 0); ctx.lineTo(g + yi + r0 - yo, yE); ctx.lineTo(g + r0, yE); ctx.lineTo(g + r0, yi + r0); ctx.arc(g, yi + r0, r0, 0, -Math.PI / 2, true); ctx.closePath(); ctx.fill(); }); }
      bande(L, gx[0], Ev[0] * sc, "#5a95ea", BLE); for (i = 0; i < n - 1; i++) bande(gx[i], gx[i + 1], Ev[i + 1] * sc, "#5a95ea", BLE); var hf = Ev[n] * sc, xf = Rr - 12; bande(gx[n - 1], xf, hf, "#45bd8b", VER); D.raw(ctx, function(){ ctx.fillStyle = VER; ctx.beginPath(); ctx.moveTo(xf - 0.5, yT - 5); ctx.lineTo(Rr, yT + hf / 2); ctx.lineTo(xf - 0.5, yT + hf + 5); ctx.closePath(); ctx.fill(); });
      /* énergie écrite en blanc dans le tuyau ; si la bande est trop mince, au-dessus, dans sa couleur */
      var EL = []; for (i = 0; i <= n; i++) (function(){ var v = i ? KV[i - 1] : 1, hb = Ev[i] * sc - (!i && !on ? 13 : 0), a = i ? gx[i - 1] + 6 : L, b = i < n ? gx[i] - 5 : xf, mx = b - a - 6, s = mob ? 21 : 24, tx = v > 0.5 ? nx(E[i]) + " MJ" : "?", deux = i === 0 && hb > 56, l1 = deux ? String(E0) : tx; s = Math.min(s, hb - 4); while (s > 13 && D.tw(ctx, l1, s, 900) > mx) s -= 0.5; var de = s < 14, x = (a + b) / 2, w; if (de){ s = 16; w = D.tw(ctx, tx, s, 900); x = i === n ? Rr - w / 2 : D.clamp(x, L + w / 2, Rr - w / 2); } else w = D.tw(ctx, l1, s, 900); var y = de ? yT - 14 : yT + hb / 2; EL.push({t:deux ? [l1, "MJ"] : [tx], x:x, y:y, s:s, c:de ? (i === n ? VER : D.BLUE) : null, B:de ? null : [x - w / 2 - 6, y - s * (deux ? 1.1 : 0.55) - 3, x + w / 2 + 6, y + s * (deux ? 1.1 : 0.55) + 3]}); })();
      /* points qui circulent : chacun reste dans sa part, la largeur d'une bande compte donc les points */
      D.raw(ctx, function(){ var N = mob ? 90 : 130, Sm = Rr - L + 150, j, u, s, y, x, e; for (j = 0; j < N; j++){ u = (j * 0.618034 + 0.31) % 1; s = ((j * 0.754878 + T0 * 0.085) % 1) * Sm; e = u * E0; y = yT + e * sc; x = L + s; var al = D.clamp(s / 10, 0, 1), fin = false; for (i = 0; i < n; i++) if (e > Ev[i + 1]){ var rho = yT + Ev[i] * sc + r0 - y, ds = x - gx[i], ar = rho * Math.PI / 2; if (ds > 0){ if (ds < ar){ x = gx[i] + rho * Math.sin(ds / rho); y = y + rho * (1 - Math.cos(ds / rho)); } else { x = gx[i] + rho; y = y + rho + ds - ar; } al = D.clamp((yE - 8 - y) / 50, 0, 1); } fin = true; break; }
          if (!fin && x > xf - 4) continue; if (EL.some(function(q){ return q.B && x > q.B[0] && x < q.B[2] && y > q.B[1] && y < q.B[3]; })) continue; if (al > 0.02) D.disc(ctx, x, y, mob ? 1.9 : 2.3, "rgba(255,255,255," + (0.85 * al) + ")"); } });
      /* portes et appareils */
      for (i = 0; i < n; i++){ D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, gx[i] - 4, 0, gx[i] + 4, 0, [[0, "#4a5f7d"], [0.4, "#8296b3"], [1, "#2c3b50"]]); D.rr(ctx, gx[i] - 4, yT - 5, 8, Ev[i] * sc + 10, 3); ctx.fill(); var z = Math.min(1.10, (cell - 10) / LAR[ch[i][0]]), cx = (G.col[i][0] + G.col[i][2]) / 2; ctx.save(); ctx.translate(cx, 191); ctx.scale(z, z); DES[ch[i][0]](ctx, D.clamp(Ev[i + 1] / 60, 0, 1)); ctx.restore(); });
        var cx = (G.col[i][0] + G.col[i][2]) / 2, nom = NOM[ch[i][0]], wm = cell - 14, LI = [nom]; if (D.tw(ctx, nom, 13.5, 800) > wm){ var b = 1e9; nom.replace(/ /g, function(_, z){ var a1 = nom.slice(0, z), a2 = nom.slice(z + 1), m = Math.max(D.tw(ctx, a1, 13, 800), D.tw(ctx, a2, 13, 800)); if (m < b){ b = m; LI = [a1, a2]; } }); } LI.forEach(function(l, q){ D.fit(ctx, l, cx, LI.length > 1 ? 208 + q * 16 : 216, wm, {s:14, w:800}); });
        var pe = E[i] - E[i + 1], lx = gx[i] + r0 + (Ev[i] - Ev[i + 1]) * sc / 2; lx = cell < 150 ? (G.col[i][0] + G.col[i][2]) / 2 : D.clamp(lx, G.col[i][0] + 44, G.col[i][2] - 30); if (KV[i] > 0.5){ ctx.save(); D.T(ctx, nx(pe) + " MJ", lx, yE + 13, {s:mob ? 16 : 18, w:900, c:"#b8430f"}); ctx.restore(); } if (KV[i] <= 0.5 && on){ ctx.save(); D.T(ctx, "?", lx, yE + 13, {s:16, w:800, c:"#b8430f"}); ctx.restore(); } D.fit(ctx, ch[i][0] === 9 ? ["chaleur et reflets", "perdus"] : ["chaleur"], lx, yE + 32, cell - 10, {s:13.5, w:700, c:"#b8430f"}); }
      /* énergies le long de la chaîne */
      D.raw(ctx, function(){ EL.forEach(function(q){ q.t.forEach(function(l, j){ D.T(ctx, l, q.x, q.y + (q.t.length > 1 ? (j ? 0.55 : -0.45) * q.s : 0), {s:j ? q.s * 0.8 : q.s, w:900, c:q.c ? D.nt(ctx, q.c) : "#ffffff", halo:q.c ? true : null}); }); }); });
      var uu = DEV[ch[n - 1][0]][2].split(" "), ly = yT + hf + 22; if (uu.length > 1 && D.tw(ctx, uu.join(" "), 13.5, 800) > so - 6){ D.T(ctx, uu[0], Rr, ly, {s:13.5, w:800, c:VER, a:"right", halo:true}); D.T(ctx, uu[1], Rr, ly + 16, {s:13.5, w:800, c:VER, a:"right", halo:true}); } else D.T(ctx, uu.join(" "), Rr, ly, {s:13.5, w:800, c:VER, a:"right", halo:true});
      G.h = [L + 15, yT + E0 * sc, yT]; if (!on){ D.appel(ctx, G.h[0], G.h[1], 8, D.BLUE, T0); D.dot(ctx, G.h[0], G.h[1], D.BLUE, 7.5); }
      /* carte du bas : tout se retrouve, utile + chaleur = départ */
      var by = 510, bw = W - 56, bx = 28, yb = by + 28; D.card(ctx, 10, by, W - 20, H - by - 8); D.T(ctx, "les " + E0 + " MJ de départ", bx, by + 16, {s:14, w:700, c:D.MUT, a:"left"}); var vu = on ? (t < 11 ? 0 : KV[2]) : 1; D.T(ctx, vu > 0.5 && !on ? (mob ? "rendement : " : "rendement total : ") + pcT : "", bx + bw, by + 16, {s:14, w:800, c:VER, a:"right"});
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx, yb, bw, 26, 7); ctx.clip(); ctx.fillStyle = dk ? "#2a3a52" : "#e3e8ef"; ctx.fillRect(bx, yb, bw, 26); var z = bx + bw; for (i = 0; i < n; i++){ var w = (Ev[i] - Ev[i + 1]) / E0 * bw; z -= w; if (KV[i] > 0){ ctx.globalAlpha = KV[i]; ctx.fillStyle = [ORA, "#f08b4a", "#f6ab73"][i]; ctx.fillRect(z, yb, w, 26); ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fillRect(z - 0.8, yb, 1.6, 26); ctx.globalAlpha = 1; } } if (KV[n - 1] > 0){ ctx.globalAlpha = KV[n - 1]; ctx.fillStyle = VER; ctx.fillRect(bx, yb, Ev[n] / E0 * bw - 0.8, 26); ctx.globalAlpha = 1; } ctx.restore(); });
      /* sous chaque morceau orange, l'appareil qui l'a perdu ; les plus grands d'abord, sans chevauchement */
      var zs = bx + bw, NM = ch.map(function(q, j){ var w = (Ev[j] - Ev[j + 1]) / E0 * bw; zs -= w; return {n:COURT[q[0]], x:zs + w / 2, w:w, j:j}; }), PR = []; NM.sort(function(a, b){ return b.w - a.w; }).forEach(function(q){ if (KV[q.j] <= 0) return; var l = D.tw(ctx, q.n, 13.5, 700), x = D.clamp(q.x, bx + l / 2, bx + bw - l / 2); if (PR.some(function(z){ return Math.abs(z[0] - x) < (z[1] + l) / 2 + 6; })) return; PR.push([x, l]); ctx.save(); ctx.globalAlpha *= KV[q.j]; D.T(ctx, q.n, x, yb + 37, {s:13.5, w:700, c:"#b8430f"}); ctx.restore(); });
      if (vu > 0.5){ D.T(ctx, "utile : " + nx(E[n]) + " MJ", bx, yb + 59, {s:15, w:800, c:VER, a:"left"}); D.T(ctx, "chaleur : " + nx(E0 - E[n]) + " MJ", bx + bw, yb + 59, {s:15, w:800, c:"#b8430f", a:"right"}); } else D.T(ctx, "part utile : ?", bx, yb + 59, {s:15, w:800, c:VER, a:"left"});
      V.end();
      var q = on && vu < 0.5; ro.set(0, q ? "?" : pcT); ro.set(1, q ? "?" : nx(E[n]) + " MJ"); ro.set(2, q ? "?" : nx(E0 - E[n]) + " MJ"); nt(q ? "Les points sont des parts d'énergie : bleus s'ils restent utilisables, orange quand ils partent en chaleur." : "η total = " + et.map(function(e){ return D.fx(e, 2); }).join(" × ") + (n > 1 ? (ex ? " = " : " ≈ ") + D.nz(tot, 4) : "") + ". Sur " + E0 + " MJ de départ, " + D.nz(E[n], 2) + " MJ sont utiles et " + D.nz(E0 - E[n], 2) + " MJ finissent en chaleur dans l'environnement (valeurs arrondies dans le dessin)."); }
    k.draw(render); k.loop(function(){ var dt = tick(), j = 0; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); var z = D.ease(D.u(demo.t, TA, TA + 0.8)) * (1 - D.ease(D.u(demo.t, TB, TB + 0.25))); sm = [0.55, 0.93, D.lerp(0.40, 0.05, z)]; } else sels.forEach(function(s){ if (+s.value >= 0){ var c0 = DEV[+s.value][1]; if (sm[j] == null) sm[j] = c0; sm[j] += (c0 - sm[j]) * Math.min(1, dt * 9); if (Math.abs(sm[j] - c0) < 0.002) sm[j] = c0; j++; } }); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c05-sankey> */
})();
