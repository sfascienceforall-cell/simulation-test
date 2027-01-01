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
/* Physique 4e · chapitre 6 · Conservation et dégradation de l'énergie */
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

SFA.sim({
  id:"p4-c06-rebonds", ch:"c06", tag:"Animation",
  titre:"Une balle qui rebondit : où va l'énergie ?",
  resume:"À chaque rebond, la hauteur diminue : l'énergie mécanique devient chaleur, mais le total reste le même.",
  but:"Attrape la balle pour choisir la hauteur de départ (ou utilise les curseurs), la masse et la part d'énergie conservée à chaque rebond. La barre du bas montre mécanique + thermique = constante.",
  aRetenir:"L'énergie totale se conserve. À chaque rebond, une partie de l'énergie mécanique est transformée en énergie thermique (balle, sol, air) : on dit que l'énergie se dégrade. La hauteur du n-ième rebond est h<sub>n</sub> = h₀·f<sup>n</sup>.",
  piege:"« La balle perd de l'énergie » : non, elle la cède à l'environnement sous forme de chaleur (très faible ici, mais bien réelle). C'est l'énergie MÉCANIQUE qui diminue, pas l'énergie totale.",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.82, 1.1), st = {t:0, hint:true}, geo = {};
    var h0 = k.slider("Hauteur de départ", 0.5, 3, 0.5, 2, "m", function(){ st.t = 0; st.hint = false; });
    var m = k.slider("Masse de la balle", 0.05, 1, 0.05, 0.2, "kg");
    var f = k.slider("Énergie conservée à chaque rebond", 30, 95, 5, 70, "%", function(){ st.t = 0; });
    var ro = k.readouts(["Énergie totale m·g·h₀", "Énergie mécanique", "Énergie thermique", "Rebonds avant < 1 cm"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ st.t += dt; k.redraw(); });
    k.button("▶ Lâcher", function(){ st.t = 0; st.hint = false; lp.play(); }, true);
    k.button("❚❚ Pause", function(){ lp.pause(); });
    function state(t){
      var H = h0.value, F = f.value / 100, t0 = Math.sqrt(2 * H / G);
      if (t < t0) return {y:H - 0.5 * G * t * t, ap:H, n:0, ph:t / t0};
      var s = t - t0, n = 1, hn = H * F, Tn;
      while (n < 400){
        if (hn < 0.005) return {y:0, ap:0, n:n, rest:true, ph:1};
        Tn = 2 * Math.sqrt(2 * hn / G);
        if (s < Tn){ var v = Math.sqrt(2 * G * hn); return {y:v * s - 0.5 * G * s * s, ap:hn, n:n, ph:s / Tn}; }
        s -= Tn; n++; hn *= F;
      }
      return {y:0, ap:0, n:n, rest:true, ph:1};
    }
    PX.drag(k, c, function(){ return [{x:geo.bx0, y:geo.by0, r:14, set:function(px, py){ lp.pause(); st.t = 0; st.hint = false; h0.set(Math.max(0.5, Math.min(3, Math.round((geo.gnd - py) / geo.sc * 2) / 2))); }}]; });
    k.draw(function(){
      var H = h0.value, M = m.value, F = f.value / 100, s = state(st.t), ph = PX.phone(c);
      var gnd = c.H - 62, top = 34, sc = (gnd - top) / (H * 1.02), x0 = 70, nShow = 7, wb = Math.min(58, (c.W - x0 - 24) / nShow);
      geo.gnd = gnd; geo.sc = sc;
      c.clear(); var ctx = c.ctx;
      PX.bg(c, "#eef3fa", "#dde6f2"); PX.ground(c, gnd, "#b9c3d1", c.H - gnd);
      ctx.fillStyle = "#6b7787"; ctx.fillRect(0, gnd, c.W, 5);
      var Y = PX.vruler(c, 38, gnd, top, 0, H * 1.02, P4.nice(H / 4), "m");
      /* hauteurs successives */
      var xAt = function(n, ph2){ return x0 + Math.min(n - 1 + ph2, nShow) * wb + (n >= 1 ? 0 : 0); };
      ctx.save(); ctx.lineWidth = 1.6; var xx = x0 - 0;
      for (var n = 0; n <= nShow; n++){
        var hn = H * Math.pow(F, n); if (hn * sc < 1.5) break;
        var done = (s.n > n) || (s.rest && s.n >= n) || (s.n === n && s.ph >= 1);
        if (n === 0){
          ctx.strokeStyle = "rgba(95,107,122,.35)"; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(x0, gnd - H * sc); ctx.lineTo(x0, gnd); ctx.stroke();
        } else {
          var xa = x0 + (n - 1) * wb, xb = x0 + n * wb;
          ctx.setLineDash(done ? [] : [3, 5]); ctx.strokeStyle = done ? "rgba(192,50,29,.75)" : "rgba(95,107,122,.35)";
          ctx.beginPath(); for (var q = 0; q <= 24; q++){ var u = q / 24, yy = 4 * hn * u * (1 - u); q ? ctx.lineTo(xa + (xb - xa) * u, gnd - yy * sc) : ctx.moveTo(xa, gnd - yy * sc); } ctx.stroke();
          if (hn * sc > 16) S.draw.label(c, "h" + n + " = " + S.fmt(hn, 2) + " m", (xa + xb) / 2, gnd - hn * sc - 12, {color:done ? P.red : P.grey, size:ph ? 9.5 : 10.5});
        }
      }
      ctx.restore();
      S.draw.line(c, 42, gnd - H * sc, x0 + 6, gnd - H * sc, P.green, 1.2, [4, 3]); S.draw.label(c, "départ " + S.fmt(H, 1) + " m", x0 + 10, gnd - H * sc - 12, {color:P.green, align:"left", size:11});
      /* balle */
      var bxr = s.n === 0 ? x0 : x0 + Math.min(s.n - 1 + s.ph, nShow) * wb, byr = gnd - s.y * sc, r = 8 + M * 12;
      var sq = s.y * sc < 4 && s.n > 0 ? 0.78 : 1;
      ctx.save(); ctx.translate(bxr, byr - r * sq); ctx.scale(1 / sq, sq); PX.ball(c, 0, 0, r, "#e8622d", {}); ctx.restore();
      geo.bx0 = x0; geo.by0 = gnd - H * sc - r;
      if (st.t === 0){ PX.grip(c, x0, gnd - H * sc - r, P.red, st.hint ? "attrape-moi" : null, 7); }
      /* barre d'énergie : mécanique + thermique = total */
      var E0 = M * G * H, Em = M * G * s.ap, Et = E0 - Em, bw2 = c.W - 40, bx2 = 20, by2 = c.H - 36;
      ctx.fillStyle = "#e3e7ed"; PX.rr(ctx, bx2, by2, bw2, 22, 7); ctx.fill();
      ctx.save(); PX.rr(ctx, bx2, by2, bw2, 22, 7); ctx.clip(); ctx.fillStyle = P.acc; ctx.fillRect(bx2, by2, bw2 * Em / E0, 22); ctx.fillStyle = P.red; ctx.fillRect(bx2 + bw2 * Em / E0, by2, bw2 * Et / E0, 22); ctx.restore();
      S.draw.label(c, "mécanique " + S.fmt(Em, 2) + " J", bx2 + 4, by2 - 11, {color:P.acc, align:"left", size:11}); S.draw.label(c, "thermique " + S.fmt(Et, 2) + " J", bx2 + bw2 - 4, by2 - 11, {color:P.red, align:"right", size:11});
      S.draw.text(c, "total = " + S.fmt(E0, 2) + " J (constant)", c.W / 2, by2 + 11, {size:11, color:"#fff", bg:"rgba(15,27,45,.55)"});
      var n1 = H > 0.01 ? Math.ceil(Math.log(0.01 / H) / Math.log(F)) : 0;
      ro.set(0, S.fmt(E0, 2) + " J"); ro.set(1, S.fmt(Em, 2) + " J"); ro.set(2, S.fmt(Et, 2) + " J"); ro.set(3, n1 + " rebonds");
      nt.set(s.rest ? "La balle est immobile : toute l'énergie de départ (" + S.fmt(E0, 2) + " J) est devenue énergie thermique." : "Mécanique + thermique = " + S.fmt(Em + Et, 2) + " J à tout instant. Rebond n° " + s.n + " : hauteur max. " + S.fmt(s.ap, 2) + " m.", "");
    });
  }
});

/* <v8 p4-c06-pendule-frottement> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma 2D plat » : grand pendule dans l'air, molécules de plus en plus agitées ; barre et graphe empilés dont le total ne bouge pas */
var H = 620, GP = 9.8, MP = 0.5, BL = "#2a66c0", RG = "#d8482c", TM = 30;
SFA.sim({
  id:"p4-c06-pendule-frottement", ch:"c06", tag:"Bilan",
  titre:"Pendule avec frottements : le bilan d'énergie",
  resume:"L'énergie mécanique décroît, l'énergie thermique croît, et leur somme est constante.",
  but:"Attrape la boule pour choisir l'amplitude, règle le frottement de l'air, ou glisse sur le graphe pour revenir à un instant. Avec un frottement nul, l'énergie mécanique reste constante.",
  aRetenir:"Avec frottements, E<sub>mécanique</sub> diminue et E<sub>thermique</sub> = E<sub>départ</sub> − E<sub>mécanique</sub> augmente : l'énergie totale est constante. L'énergie thermique dispersée est difficile à récupérer : l'énergie se dégrade.",
  piege:"Quand le pendule s'arrête, son énergie n'a pas « disparu » : l'air, le fil et le support se sont légèrement réchauffés. La conservation concerne l'énergie totale, pas l'énergie mécanique seule.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24, T0 = 0, G = {}, drag = null, s = 0, pause = 0, tab = null, cle = "";
    var th0 = k.slider("Amplitude de départ", 20, 80, 5, 50, "°", repart), lam = k.slider("Frottement de l'air", 0, 1, 0.05, 0.15, "s⁻¹", repart), sp = k.seg("Vitesse", [[1, "×1"], [2, "×2"], [4, "×4"]], 2, function(){ demo.stop(); });
    k.button("↺ Relâcher", repart, true); var demo = D.demo(k, function(){ th0.set(50); lam.set(0.15); sp.set(2); drive(0); }), ro = k.readouts(["E départ (m = 0,5 kg, L = 1 m)", "E mécanique", "E thermique", "Somme"]), nt = D.note(k);
    function repart(){ demo.stop(); s = 0; pause = 0; }
    /* mouvement calculé une fois pour toutes : θ'' = −(g/L) sin θ − λ θ', pas de 1 ms, un point gardé toutes les 20 ms */
    function calc(){ var q = th0.value + "/" + lam.value; if (q === cle) return; cle = q; var a = th0.value * Math.PI / 180, w = 0, l = +lam.value, h = 0.001, n = 0, N = TM * 1000, E0 = MP * GP * (1 - Math.cos(a)), A = [], E = [], m = E0; function f(x, v){ return -GP * Math.sin(x) - l * v; }
      for (; n <= N; n++){ if (n % 20 === 0){ m = Math.min(m, 0.5 * MP * w * w + MP * GP * (1 - Math.cos(a))); if (!l) m = E0; A.push(a); E.push(m); } var k1 = w, j1 = f(a, w), k2 = w + h / 2 * j1, j2 = f(a + h / 2 * k1, k2), k3 = w + h / 2 * j2, j3 = f(a + h / 2 * k2, k3), k4 = w + h * j3, j4 = f(a + h * k3, k4); a += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); w += h / 6 * (j1 + 2 * j2 + 2 * j3 + j4); } tab = {A:A, E:E, E0:E0}; }
    function lit(L, t){ var x = D.clamp(t, 0, TM) * 50, i = Math.min(L.length - 2, Math.floor(x)); return L[i] + (L[i + 1] - L[i]) * (x - i); }
    function drive(t){ s = Math.min(TM, t * 2); }
    var TI = [[0, "Il s'arrête : énergie perdue ?"],
      [3.3, "L'air freine la boule", ["à chaque passage, elle monte un peu moins haut"]],
      [7, [["Le mouvement devient "], ["chaleur", RG]], ["les molécules de l'air s'agitent davantage"]],
      [10.8, "La somme reste à 1,75 J", ["mécanique + thermique : la hauteur ne bouge pas", "mécanique + thermique = constante"]],
      [15.1, [["Après 30 s : "], ["99 % de chaleur", RG]], ["il ne reste que 0,02 J d'énergie mécanique"]],
      [19, [["Non : elle a "], ["chauffé l'air", RG]], ["1,75 J au départ, 1,75 J à la fin : rien n'a disparu", "1,75 J au départ, 1,75 J à la fin"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, b = G.b && Math.hypot(p.x - G.b[0], p.y - G.b[1]) < 34, g = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 14 && p.y < A.B + 20; if (type === "move"){ c.cv.style.cursor = b ? "grab" : g ? "ew-resize" : "default"; return; }
      if (type === "down" && (b || g)){ demo.stop(); drag = b ? "b" : "g"; } if (drag && (type === "down" || type === "drag")){ if (drag === "g") s = D.clamp(A.ix(p.x), 0, TM); else if (type === "drag"){ th0.set(D.clamp(Math.round(Math.abs(Math.atan2(p.x - G.P[0], Math.max(1, p.y - G.P[1]))) * 180 / Math.PI / 5) * 5, 20, 80)); s = 0; } } if (type === "up"){ drag = null; pause = 0; } });
    var AIR = []; (function(){ for (var i = 0; i < 120; i++) AIR.push([(i * 0.618034) % 1, Math.sqrt(0.07 + 0.93 * ((i * 0.754878 + 0.2) % 1)), i * 2.399]); })();
    function render(){ calc(); var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, hd = D.titre(t, TI), dk = D.dk(ctx), E0 = tab.E0, a = lit(tab.A, s), Em = lit(tab.E, s), l0 = !+lam.value, fr = 1 - Em / E0, a0 = th0.value * Math.PI / 180, e0 = +E0.toFixed(2), em = Math.min(e0, +Em.toFixed(2)), et = +(e0 - em).toFixed(2), J = function(v){ return D.fx(v, 2) + " J"; }, pc = fr > 0.995 ? "plus de 99" : Math.round(fr * 100), i;
      if (on){ if (hd[2]) D.head(ctx, W, hd[1], hd[2], null, D.u(t, hd[0], hd[0] + 0.3)); else { D.card(ctx, 10, 10, W - 20, 72); D.fit(ctx, hd[1], 24, 46.5, W - 46, {s:mob ? 22 : 27, w:800, a:"left"}); } }
      else D.head(ctx, W, l0 ? [["Sans frottement : il continue"]] : [["Après " + D.fx(s, 1) + " s : "], [pc + " % de chaleur", RG]], J(em) + " mécanique + " + J(et) + " thermique = " + J(e0));
      /* ---- pendule ---- */
      var xb = mob ? W : W - 58, zw = mob ? W : xb - 22, px = mob ? W / 2 : 8 + zw / 2, py = 112, R = Math.min(mob ? 200 : 246, (zw / 2 - 26) / Math.max(0.5, Math.sin(Math.max(a0, 0.6)))), bx = px + R * Math.sin(a), by = py + R * Math.cos(a), am = Math.acos(D.clamp(1 - Em / (MP * GP), -1, 1)), rb = mob ? 19 : 23; G.P = [px, py]; G.b = [bx, by];
      /* air : positions fixes, agitation croissante avec l'énergie thermique */
      D.raw(ctx, function(){ var froid = dk ? "#4d6488" : "#b4c3d8", ch = Math.pow(fr, 0.8), ag = 1.2 + 6.5 * ch * (0.5 + 0.5 * E0 / 4); AIR.forEach(function(m){ var an = (m[0] * 2 - 1) * (a0 + 0.22), r = m[1] * (R + 30), x = px + r * Math.sin(an) + ag * Math.sin(T0 * (5 + 9 * ch) + m[2] * 3), y = py + 14 + r * Math.cos(an) + ag * Math.cos(T0 * (6 + 8 * ch) + m[2] * 5); if (y > (mob ? 334 : 380) || x < 10 || x > xb - 14) return; D.disc(ctx, x, y, mob ? 2.6 : 3.1, D.mix(froid, "#f0602f", D.clamp(ch * (0.35 + 0.75 * m[1]), 0, 1))); }); });
      /* arc de départ, arc actuel, verticale */
      function arc(r, g0, g1, col, w, da){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = da ? "butt" : "round"; if (da) ctx.setLineDash(da); ctx.beginPath(); ctx.arc(px, py, r, Math.PI / 2 - g1, Math.PI / 2 - g0); ctx.stroke(); ctx.restore(); }
      arc(R, -a0, a0, D.MUT, 1.8, [6, 5]); if (am > 0.01) arc(R, -am, am, BL, 4); D.line(ctx, [[px, py], [px, py + R + 8]], D.MUT, 1.3, [5, 5]); ctx.save(); ctx.globalAlpha *= 0.45; D.line(ctx, [[px, py], [px + R * Math.sin(a0), py + R * Math.cos(a0)]], D.MUT, 1.3, [3, 4]); ctx.restore();
      /* plafond hachuré, fil, boule */
      ctx.save(); ctx.strokeStyle = D.INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px - 54, 102); ctx.lineTo(px + 54, 102); ctx.stroke(); ctx.lineWidth = 1.3; ctx.beginPath(); for (i = -50; i < 54; i += 9){ ctx.moveTo(px + i, 102); ctx.lineTo(px + i + 7, 94); } ctx.stroke(); ctx.restore(); D.line(ctx, [[px, 102], [px, py]], D.INK, 5);
      for (i = 3; i > 0; i--){ var az = lit(tab.A, Math.max(0, s - i * 0.07)); ctx.save(); ctx.globalAlpha *= 0.16 - 0.035 * i; D.disc(ctx, px + R * Math.sin(az), py + R * Math.cos(az), rb, BL); ctx.restore(); }
      D.line(ctx, [[px, py], [bx, by]], D.INK, 2.6); D.disc(ctx, px, py, 5, D.INK); D.raw(ctx, function(){ D.disc(ctx, bx, by, rb, D.rad(ctx, bx - rb * 0.35, by - rb * 0.4, 1, rb * 1.5, [[0, "#8fbaf3"], [0.45, "#3d7bd6"], [1, "#1c478c"]])); D.disc(ctx, bx - rb * 0.36, by - rb * 0.42, rb * 0.2, "rgba(255,255,255,.75)"); });
      if (!on && !drag && (s < 0.05 || s >= TM)) D.appel(ctx, bx, by, rb + 2, BL, T0);
      var dg = Math.round(am * 180 / Math.PI), yl = mob ? 348 : 394; D.T(ctx, "amplitude : " + dg + "°", mob ? W - 16 : px + 40, yl, {s:mob ? 14.5 : 16, w:800, c:BL, a:mob ? "right" : "center", halo:true}); D.disc(ctx, 20, yl, 3.4, D.mix("#8fa3bf", "#f0602f", fr)); D.T(ctx, "molécules de l'air", 30, yl, {s:13.5, w:700, c:D.MUT, a:"left", halo:true});
      /* barre : longueur fixe = énergie totale ; debout à droite, ou couchée sous le pendule sur un téléphone */
      var bx0 = mob ? 14 : xb, by0 = mob ? 364 : 122, bw = mob ? W - 96 : 40, bh = mob ? 28 : 254, q = Em / E0, cB = [[0, "#4c89e0"], [1, "#245bb0"]], cR = [[0, "#ee6a48"], [1, "#cf4023"]], LB = mob ? [bx0, by0, bw * q, bh] : [bx0, by0 + bh * (1 - q), bw, bh * q], LR = mob ? [bx0 + bw * q, by0, bw * (1 - q), bh] : [bx0, by0, bw, bh * (1 - q)], g = function(C){ return mob ? D.lin(ctx, 0, by0, 0, by0 + bh, C) : D.lin(ctx, bx0, 0, bx0 + bw, 0, C); };
      if (mob) D.T(ctx, "= " + D.fx(e0, 2) + " J", bx0 + bw + 9, by0 + bh / 2 + 0.5, {s:15.5, w:800, a:"left"}); else { D.T(ctx, "total", xb + 20, 97, {s:13.5, w:700, c:D.MUT}); D.T(ctx, D.fx(e0, 2) + " J", xb + 20, 112, {s:14.5, w:800}); }
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx0, by0, bw, bh, 8); ctx.clip(); ctx.fillStyle = g(cR); ctx.fillRect(LR[0], LR[1], LR[2], LR[3]); ctx.fillStyle = g(cB); ctx.fillRect(LB[0], LB[1], LB[2], LB[3]); ctx.fillStyle = dk ? "#101a2b" : "#ffffff"; if (fr > 0.002) mob ? ctx.fillRect(LR[0] - 1, by0, 2, bh) : ctx.fillRect(bx0, LB[1] - 1, bw, 2); ctx.restore(); var mn = mob ? 40 : 22; [[LR, et], [LB, em]].forEach(function(z){ if ((mob ? z[0][2] : z[0][3]) > mn) D.T(ctx, D.fx(z[1], 2), z[0][0] + z[0][2] / 2, z[0][1] + z[0][3] / 2 + 0.5, {s:14.5, w:800, c:"#ffffff"}); }); });
      /* graphe empilé */
      var y0 = 414; D.card(ctx, 10, y0, W - 20, H - y0 - 10); var yt = D.nice(E0 / 2.2), YT = [], z; for (z = 0; z <= E0 * 1.001; z += yt) YT.push([z, D.nz(z, 2)]);
      var A = G.A = D.plot(ctx, {L:58, R:W - 28, T:y0 + 44, B:H - 42, x0:0, x1:TM, y0:0, y1:E0 * 1.06, xt:[0, 5, 10, 15, 20, 25, 30].map(function(v){ return [v, "" + v]; }), yt:YT}); D.T(ctx, "énergie (J)", 24, y0 + 19, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "temps (s)", A.R + 4, A.B + 24, {s:13.5, w:700, c:D.MUT, a:"right"}); D.seg(ctx, [["mécanique", BL], ["  +  ", D.MUT], ["thermique", RG]], W - 26, y0 + 19, mob ? 14 : 15, "right");
      var n = Math.floor(s * 50), P = [], pas = 3; for (i = 0; i <= n; i += pas) P.push([A.X(i / 50), A.Y(tab.E[i])]); P.push([A.X(s), A.Y(Em)]); var X0 = A.X(0), XS = A.X(s), Yt = A.Y(E0);
      D.raw(ctx, function(){ function aire(L, yb, col){ ctx.beginPath(); ctx.moveTo(X0, yb); L.forEach(function(p){ ctx.lineTo(p[0], p[1]); }); ctx.lineTo(XS, yb); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); } aire(P, Yt, dk ? "rgba(238,106,72,.42)" : "rgba(226,82,50,.30)"); aire(P, A.B, dk ? "rgba(76,137,224,.50)" : "rgba(42,102,192,.34)"); }); D.line(ctx, P, BL, 3); D.line(ctx, [[X0, Yt], [on && t < 10.8 ? XS : A.R, Yt]], D.INK, 2.4, on && t < 10.8 ? null : [7, 4]); if (!on || t >= 10.8) D.T(ctx, "somme", A.R, Yt - 11, {s:13.5, w:800, a:"right", halo:true});
      D.line(ctx, [[XS, A.B], [XS, Yt]], D.MUT, 1.4, [3, 3]); D.dot(ctx, XS, A.Y(Em), BL, 5.5);
      V.end();
      ro.set(0, J(e0)); ro.set(1, J(em)); ro.set(2, J(et)); ro.set(3, J(e0)); nt(l0 ? "Frottement nul : l'énergie mécanique reste constante, aucune chaleur n'apparaît. En vrai, il y a toujours un peu de frottement." : on ? "Temps accéléré deux fois. L'énergie thermique se répartit dans l'air, le fil et le support : le réchauffement est imperceptible." : "t = " + D.fx(s, 1) + " s : " + pc + " % de l'énergie de départ est devenue énergie thermique. Ces " + J(et) + " ne reviendront pas dans le pendule."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag){ if (s < TM) s = Math.min(TM, s + dt * sp.value); else if ((pause += dt) > 4){ pause = 0; s = 0; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c06-pendule-frottement> */

function gauss(t, m, s){ return Math.exp(-Math.pow((t - m) / s, 2)); }
function demand(t, w){ return 8 + 2.2 * gauss(t, 8.5, 2.2) + 3.2 * gauss(t, 19, 2.5) + 0.8 * gauss(t, 13, 3) - 0.6 * gauss(t, 3.5, 2.5) + (w ? 1.5 : 0); }
function cfSol(t, w){ var r = w ? 8.5 : 5.5, s = w ? 16.5 : 21.5, p = w ? 0.15 : 0.6; return t > r && t < s ? p * Math.pow(Math.sin(Math.PI * (t - r) / (s - r)), 1.3) : 0; }
function cfWind(t, w){ return Math.min(0.95, Math.max(0.04, 0.32 + 0.2 * Math.sin(2 * Math.PI * (t - 9) / 24) + 0.12 * Math.sin(2 * Math.PI * t / 7.3 + 1) + (w ? 0.1 : 0))); }
SFA.sim({
  id:"p4-c06-mix-electrique", ch:"c06", tag:"Jeu de rôle",
  titre:"Le mix électrique d'un pays sur 24 heures",
  resume:"Un petit pays : centrales nucléaires, éoliennes, panneaux solaires et centrales à gaz doivent suivre, heure par heure, la demande, sans déficit et avec peu de CO₂.",
  but:"Regarde la journée se tracer heure par heure : la production de chaque source s'empile, la courbe noire est la demande. Le solaire ne produit que de jour, l'éolien suit le vent, le gaz complète. Règle les puissances installées et la saison pour que la production couvre la demande à chaque heure, avec le moins de CO₂. Glisse sur le graphique pour choisir l'heure.",
  aRetenir:"L'électricité doit être produite au moment où elle est consommée. Le solaire et l'éolien dépendent du temps qu'il fait (intermittence) ; le nucléaire est stable ; le gaz est modulable mais émet du CO₂. Renouvelable ne veut pas dire disponible à toute heure.",
  piege:"Une « puissance installée » n'est pas une production : un panneau solaire de 1 GW donne bien moins de 1 GW en moyenne (nuit, nuages, saison). Modèle pédagogique très simplifié, pas un pays réel. Émissions par kWh, ordres de grandeur sur le cycle de vie (GIEC, 2014) : environ 12 g de CO₂ pour le nucléaire et l'éolien, 40 g pour le solaire ; environ 490 g pour une centrale à gaz.",
  build:function(k,S){
    var D = LABC, c = k.canvas(460, {studio:true});   /* palette de nuit en mode studio */
    S.studioDark(c, {"#8d97a5":"#66758b"});   /* studio : gaz en gris-bleu moyen (moins éclatant) */
    D.adapt(c, function(w){ return w < 460 ? Math.min(600, Math.round(w * 1.36)) : Math.round(w * 0.84); });
    function stop(){ demo.stop(); }
    var sea = k.seg("Saison", [[0,"Été"],[1,"Hiver"]], 0, stop);
    var nuc = k.slider("Nucléaire installé", 0, 6, 0.5, 2, "GW", stop);
    var sol = k.slider("Solaire installé", 0, 10, 0.5, 4, "GW", stop);
    var win = k.slider("Éolien installé", 0, 10, 0.5, 4, "GW", stop);
    var gaz = k.slider("Gaz (centrales modulables)", 0, 12, 1, 8, "GW", stop);
    var demo = D.demo(k, function(){ st.day = 0; sea.set(0); st.t = 6; });
    var ro = k.readouts(["Part renouvelable utilisée", "Part sans gaz", "CO₂ émis sur 24 h", "Énergie manquante", "Surplus perdu"]);
    var nt = k.note("", "");
    var SRC = [["n", "nucléaire", "#6b55c9"], ["w", "éolien", "#1b8f8f"], ["s", "solaire", "#e3a21a"], ["g", "gaz", "#8d97a5"]];
    var st = {t:6, T:0, hold:0, scrub:false, day:0, touched:false}, G = null;
    c.pointer(function(type, p){
      if (!G) return;
      var on = p.x >= G.L - 8 && p.x <= G.R + 8 && p.y >= G.T - 20 && p.y <= G.B + 22;
      if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ st.scrub = true; st.touched = true; demo.stop(); }
      if ((type === "down" || type === "drag") && st.scrub){ st.t = D.clamp((p.x - G.L) / (G.R - G.L) * 24, 0, 23.99); st.hold = 4; render(); }
      if (type === "up") st.scrub = false;
    });
    function model(){
      var w = +sea.value, rows = [], tot = {n:0, s:0, w:0, g:0, d:0, def:0, sur:0}, ymax = 14;
      for (var i = 0; i < 24; i++){
        var t = i + 0.5, Dm = demand(t, w), N = nuc.value * 0.9, Sn = sol.value * cfSol(t, w), W = win.value * cfWind(t, w), nf = N + Sn + W;
        var Gg = Math.min(Math.max(Dm - nf, 0), gaz.value), def = Math.max(0, Dm - nf - Gg), sur = Math.max(0, nf - Dm);
        rows.push({D:Dm, n:N, s:Sn, w:W, g:Gg, def:def, sur:sur});
        tot.n += N; tot.s += Sn; tot.w += W; tot.g += Gg; tot.d += Dm; tot.def += def; tot.sur += sur;
        ymax = Math.max(ymax, Dm + 1, N + Sn + W + Gg);
      }
      return {rows:rows, tot:tot, ymax:ymax};
    }
    function hatch(ctx, x, y, w, h, col){ if (h <= 0.5 || w <= 0.5) return; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = D.rgba(col, 0.14); ctx.fillRect(x, y, w, h); ctx.strokeStyle = D.rgba(col, 0.75); ctx.lineWidth = 1.2; ctx.beginPath(); for (var q = -h; q < w + h; q += 5){ ctx.moveTo(x + q, y + h); ctx.lineTo(x + q + h, y); } ctx.stroke(); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, w = +sea.value, M = model(), rows = M.rows, tot = M.tot, i;
      var tc = st.t, hi = Math.min(23, Math.floor(tc)), r0 = rows[hi];
      c.clear(); D.paper(ctx, W, H);
      /* carte du haut : l'heure, la demande, l'état */
      var hh = Math.floor(tc), mn = Math.floor((tc - hh) * 6) * 10, hTxt = hh + " h " + (mn < 10 ? "0" : "") + mn;
      /* arrondis au dixième répartis (plus grands restes) pour que les parts affichées tombent juste sur le total affiché */
      function share(vals, total){ var t = Math.round(total * 10), fl = vals.map(function(v){ return Math.floor(v * 10 + 1e-9); }), rest = t - fl.reduce(function(x, y){ return x + y; }, 0), ord = vals.map(function(v, j){ return [v * 10 - fl[j], j]; }).sort(function(p, q){ return q[0] - p[0]; }); for (var j = 0; j < ord.length && rest > 0; j++, rest--) fl[ord[j][1]]++; for (j = ord.length - 1; j >= 0 && rest < 0; j--, rest++) if (fl[ord[j][1]] > 0) fl[ord[j][1]]--; return fl.map(function(x){ return x / 10; }); }
      var dR = Math.round(r0.D * 10) / 10, defic = r0.def > 0.05, surp = r0.sur > 0.05, RV = {}, sh;
      if (defic){ sh = share([r0.n, r0.w, r0.s, r0.g, r0.def], dR); RV.def = sh[4]; }
      else if (surp){ sh = share([r0.n, r0.w, r0.s, r0.g], r0.n + r0.w + r0.s + r0.g); }
      else sh = share([r0.n, r0.w, r0.s, r0.g], dR);
      RV.n = sh[0]; RV.w = sh[1]; RV.s = sh[2]; RV.g = sh[3]; RV.prod = Math.round((RV.n + RV.w + RV.s + RV.g) * 10) / 10; RV.sur = surp ? Math.round((RV.prod - dR) * 10) / 10 : 0;
      var short = r0.def > 0.05, stTxt = short ? "il manque " + S.fmt(RV.def, 1) + " GW" : surp ? "surplus " + S.fmt(RV.sur, 1) + " GW" : "production = demande";
      var stC = short ? "#b42318" : r0.sur > 0.05 ? "#9a6200" : D.GREEN, cardH = mob ? 62 : 60;
      D.head(ctx, 10, 10, W - 20, cardH, hTxt, (w ? "hiver" : "été") + " · demande " + S.fmt(dR, 1) + " GW", {bs:mob ? 22 : 24});
      D.T(ctx, stTxt, W - 26, 10 + cardH / 2, {s:mob ? 14 : 16, w:800, a:"right", c:stC});
      /* zone du graphique */
      var colW = mob ? 0 : 150, L = 44, R = W - 16 - colW, T = 10 + cardH + 34, B = mob ? H - 160 : H - 46;
      G = {L:L, R:R, T:T, B:B};
      var ym = Math.ceil(M.ymax / 2) * 2, step = ym > 16 ? 4 : 2;
      function X(h){ return L + h / 24 * (R - L); } function Y(v){ return B - v / ym * (B - T); }
      ctx.strokeStyle = "#edf0f4"; ctx.lineWidth = 1; ctx.beginPath();
      for (var v = step; v <= ym; v += step){ ctx.moveTo(L, Math.round(Y(v)) + 0.5); ctx.lineTo(R, Math.round(Y(v)) + 0.5); }
      for (var h6 = 6; h6 < 24; h6 += 6){ ctx.moveTo(Math.round(X(h6)) + 0.5, T); ctx.lineTo(Math.round(X(h6)) + 0.5, B); } ctx.stroke();
      for (v = 0; v <= ym; v += step) D.T(ctx, String(v), L - 7, Y(v), {s:11, w:700, c:D.MUT, a:"right"});
      D.T(ctx, "puissance (GW)", L - 34, T - 18, {s:12, w:800, c:D.MUT, a:"left"});
      /* barres empilées heure par heure : tracées jusqu'à l'heure affichée, à peine visibles ensuite */
      var bw = (R - L) / 24, clipX = X(tc);
      [[0, clipX, 1], [clipX, R + 1, 0.16]].forEach(function(pass){
        ctx.save(); ctx.beginPath(); ctx.rect(pass[0], T - 4, pass[1] - pass[0], B - T + 4); ctx.clip(); ctx.globalAlpha = pass[2];
        rows.forEach(function(r, n){ var x = X(n), y = 0;
          SRC.forEach(function(s){ var val = r[s[0]]; if (val <= 0) return; ctx.fillStyle = s[2]; ctx.fillRect(x, Y(y + val), bw + 0.4, Y(y) - Y(y + val)); y += val; });
          if (r.def > 0.01 && pass[2] === 1) hatch(ctx, x, Y(r.D), bw, Y(y) - Y(r.D), "#c0321d"); });
        ctx.restore(); });
      /* séparations fines entre les heures, pour lire les marches */
      ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 1; i < 24; i++){ if (X(i) > clipX) break; ctx.moveTo(Math.round(X(i)) + 0.5, B); ctx.lineTo(Math.round(X(i)) + 0.5, Y(rows[i].n + rows[i].s + rows[i].w + rows[i].g)); } ctx.stroke();
      /* courbe de la demande */
      var pts = []; for (i = 0; i <= 96; i++){ var tt = i / 4; pts.push([X(tt), Y(demand(tt, w))]); }
      D.line(ctx, pts, "#ffffff", 6); D.line(ctx, pts, D.INK, 3);
      ctx.strokeStyle = D.LINE; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, B + 0.5); ctx.lineTo(R, B + 0.5); ctx.moveTo(L - 0.5, T - 6); ctx.lineTo(L - 0.5, B); ctx.stroke();
      /* bande jour / nuit sous l'axe */
      var rise = w ? 8.5 : 5.5, set = w ? 16.5 : 21.5, by = B + 4, bh = 7;
      for (i = 0; i < 48; i++){ var t0 = i / 2, dl = D.clamp(Math.min(t0 + 0.25 - rise, set - t0 - 0.25) / 1.2 + 0.5, 0, 1); ctx.fillStyle = "rgb(" + [Math.round(48 + 200 * dl), Math.round(62 + 170 * dl), Math.round(92 + 60 * dl)].join(",") + ")"; ctx.fillRect(X(t0), by, (R - L) / 48 + 0.4, bh); }
      [0, 6, 12, 18, 24].forEach(function(hq){ D.T(ctx, hq + " h", X(hq), by + bh + 10, {s:11, w:700, c:D.MUT, a:hq === 0 ? "left" : hq === 24 ? "right" : "center"}); });
      /* curseur de l'heure */
      var cx = X(tc), dY = Y(demand(tc, w));
      ctx.strokeStyle = D.INK; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(cx, T - 8); ctx.lineTo(cx, B); ctx.stroke(); ctx.setLineDash([]);
      D.grip(ctx, cx, T - 12, D.INK, 6);
      D.glow(ctx, cx, dY, 13, "#ffffff", 0.9); D.ball(ctx, cx, dY, 5, D.INK);
      if (!demo.on && !st.touched) D.tag(ctx, "glisse sur le graphique pour changer l'heure", (L + R) / 2, T + 12, {s:12, c:D.MUT});
      /* colonne (ou ligne) de l'instant : la production de chaque source à cette heure */
      var prod = r0.n + r0.s + r0.w + r0.g;
      if (!mob){
        var x0 = W - colW + 4, x1 = W - 14, bx = x0, bww = 26, sc = (B - T) / ym;
        var y = B; SRC.forEach(function(s){ var val = r0[s[0]]; if (val <= 0) return; ctx.fillStyle = s[2]; ctx.fillRect(bx, y - val * sc, bww, val * sc); y -= val * sc; });
        if (r0.def > 0.01) hatch(ctx, bx, B - r0.D * sc, bww, r0.def * sc, "#c0321d");
        ctx.strokeStyle = D.INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx - 5, B - r0.D * sc); ctx.lineTo(bx + bww + 5, B - r0.D * sc); ctx.stroke();
        D.T(ctx, "à " + hTxt, bx, T - 18, {s:12, w:800, c:D.MUT, a:"left"});
        var ly = T + 6, lx = bx + bww + 12;
        SRC.slice().reverse().forEach(function(s){ ctx.fillStyle = s[2]; D.rr(ctx, lx, ly - 5, 10, 10, 2); ctx.fill(); D.T(ctx, s[1], lx + 15, ly, {s:12, w:700, c:D.MUT, a:"left"}); D.T(ctx, S.fmt(RV[s[0]], 1) + " GW", lx + 15, ly + 15, {s:13, w:800, a:"left"}); ly += 38; });
        ctx.strokeStyle = D.INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, ly - 2); ctx.lineTo(lx + 10, ly - 2); ctx.stroke(); D.T(ctx, "demande", lx + 15, ly - 2, {s:12, w:700, c:D.MUT, a:"left"}); D.T(ctx, S.fmt(dR, 1) + " GW", lx + 15, ly + 13, {s:13, w:800, a:"left"});
        if (short){ hatch(ctx, lx, ly + 30, 10, 10, "#c0321d"); D.T(ctx, "manque", lx + 15, ly + 35, {s:12, w:700, c:"#b42318", a:"left"}); D.T(ctx, S.fmt(RV.def, 1) + " GW", lx + 15, ly + 50, {s:13, w:800, c:"#b42318", a:"left"}); }
      } else {
        var ry = B + 52, rx0 = 16, rx1 = W - 16, scx = (rx1 - rx0) / Math.max(prod, r0.D, 1) / 1.02, xx = rx0;
        D.T(ctx, "à " + hTxt + " : production " + S.fmt(RV.prod, 1) + " GW", rx0, ry - 9, {s:12, w:800, c:D.MUT, a:"left"});
        SRC.forEach(function(s){ var val = r0[s[0]]; if (val <= 0) return; ctx.fillStyle = s[2]; ctx.fillRect(xx, ry, val * scx, 16); xx += val * scx; });
        if (r0.def > 0.01) hatch(ctx, xx, ry, r0.def * scx, 16, "#c0321d");
        ctx.strokeStyle = D.INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(rx0 + r0.D * scx, ry - 4); ctx.lineTo(rx0 + r0.D * scx, ry + 20); ctx.stroke();
        SRC.forEach(function(s, j){ var cxL = rx0 + (j % 2) * (W - 32) / 2, cyL = ry + 36 + Math.floor(j / 2) * 22; ctx.fillStyle = s[2]; D.rr(ctx, cxL, cyL - 5, 10, 10, 2); ctx.fill(); D.T(ctx, s[1] + " " + S.fmt(RV[s[0]], 1) + " GW", cxL + 15, cyL, {s:12, w:700, a:"left"}); });
        ctx.strokeStyle = D.INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(rx0, ry + 80); ctx.lineTo(rx0 + 10, ry + 80); ctx.stroke(); D.T(ctx, "demande " + S.fmt(dR, 1) + " GW" + (short ? " · il manque " + S.fmt(RV.def, 1) + " GW" : surp ? " · surplus " + S.fmt(RV.sur, 1) + " GW" : ""), rx0 + 15, ry + 80, {s:12, w:700, a:"left"});
      }
      /* bilan de la journée */
      var co2 = (tot.g * 0.49 + tot.s * 0.04 + tot.w * 0.012 + tot.n * 0.012);   /* GWh × t/MWh = kt */
      ro.set(0, S.fmt(Math.max(0, (tot.s + tot.w) - tot.sur) / (tot.d - tot.def) * 100, 0) + " %"); ro.set(1, S.fmt((tot.d - tot.def - tot.g) / (tot.d - tot.def) * 100, 0) + " %");
      ro.set(2, S.fmt(co2, 1) + " kt"); ro.set(3, S.fmt(tot.def, 1) + " GWh"); ro.set(4, S.fmt(tot.sur, 1) + " GWh");
      nt.set(tot.def > 0.05 ? "Déficit : à certaines heures, la production n'atteint pas la courbe noire (zones hachurées). Ajoute des centrales modulables ou de la production stable." : tot.sur > 0.05 ? "Surplus : à certaines heures, la production non modulable dépasse la demande : cette énergie est perdue ou doit être stockée." : "La demande est couverte à chaque heure. Regarde maintenant le CO₂ émis sur 24 h : peux-tu le réduire sans créer de déficit ?", tot.def > 0.05 ? "warn" : "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (st.hold > 0){ if (!st.scrub) st.hold -= dt; }
      else { st.t += dt * 1.2; if (st.t >= 24){ st.t -= 24; st.day++; if (demo.on) sea.set(st.day % 2); } }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"p4-c06-perpetuel", ch:"c06", tag:"Défi impossible",
  titre:"Perpétuel mobile : le défi impossible",
  resume:"Un moteur alimente une dynamo qui alimente le moteur… peut-il tourner indéfiniment ?",
  but:"Lance la machine : le paquet d'énergie fait le tour du circuit et perd un peu de chaleur à chaque étape. Règle les rendements du moteur et de la dynamo (et l'énergie prélevée pour une lampe), puis essaie de la faire tourner pour toujours. Le bouton « Relancer » remet 100 J.",
  aRetenir:"À chaque transformation, une partie de l'énergie devient chaleur : rendement < 100 %. Après chaque tour il reste moins d'énergie utilisable qu'avant. Un perpétuel mobile de première espèce (qui crée de l'énergie) violerait la conservation ; un perpétuel mobile qui ne perd rien est impossible dès qu'un frottement existe.",
  piege:"Même avec des rendements de 99 %, l'énergie diminue lentement mais sûrement. Ce n'est pas que l'énergie disparaît : elle part en chaleur dans l'air et le support, où on ne peut plus la récupérer pour faire tourner la machine.",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.55, 0.85), g1 = PX.canvas(k, 0.42, 0.6), st = {E:100, lap:0, ph:0, ang:0, ang2:0, puffs:[], done:false};
    var e1 = k.slider("Rendement du moteur", 50, 99, 1, 90, "%");
    var e2 = k.slider("Rendement de la dynamo", 50, 99, 1, 90, "%");
    var x = k.slider("Énergie prélevée par tour pour une lampe", 0, 50, 5, 0, "%");
    var ro = k.readouts(["Énergie après 1 tour", "Énergie après 10 tours", "Tours pour tomber sous 50 %", "Tours pour tomber sous 1 %"]);
    var nt = k.note("", "");
    function q(){ return e1.value / 100 * e2.value / 100 * (1 - x.value / 100); }
    function eAt(E0, ph){
      var a = e1.value / 100, b = e2.value / 100, p = x.value / 100;
      if (ph < 0.25) return E0 * (1 - (1 - a) * ph / 0.25);
      if (ph < 0.5) return E0 * a * (1 - (1 - b) * (ph - 0.25) / 0.25);
      if (ph < 0.6) return E0 * a * b * (1 - p * (ph - 0.5) / 0.1);
      return E0 * a * b * (1 - p);
    }
    var lp = k.loop(function(dt){
      var T = 2.4; st.ph += dt / T * (st.E < 0.3 ? 0 : 1);
      var sp = 5 * Math.sqrt(Math.max(0, st.E) / 100); st.ang += dt * sp; st.ang2 += dt * sp;
      if (st.E >= 0.3 && Math.random() < dt * 30 * (1 - e1.value / 100 + 0.02) && st.ph < 0.3) st.puffs.push({x:0, y:0, w:0, t:0, who:0});
      if (st.E >= 0.3 && Math.random() < dt * 30 * (1 - e2.value / 100 + 0.02) && st.ph > 0.25 && st.ph < 0.55) st.puffs.push({x:0, y:0, w:0, t:0, who:1});
      if (st.ph >= 1){ st.ph -= 1; st.E *= q(); st.lap++; }
      st.puffs.forEach(function(p){ p.t += dt; }); st.puffs = st.puffs.filter(function(p){ return p.t < 1.2; });
      k.redraw();
    });
    lp.play();
    k.button("▶ / ❚❚", function(){ if (lp.running) lp.pause(); else lp.play(); }, true);
    k.button("↺ Relancer à 100 J", function(){ st.E = 100; st.lap = 0; st.ph = 0; st.puffs = []; k.redraw(); });
    function wheel(cx, cy, r, ang, col){
      var ctx = c.ctx; ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      var g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r); g.addColorStop(0, "#3a4a66"); g.addColorStop(1, col);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#0f1b2d"; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.65)"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
      for (var i = 0; i < 6; i++){ ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r * 0.82 * Math.cos(i * 1.0472), r * 0.82 * Math.sin(i * 1.0472)); ctx.stroke(); }
      ctx.fillStyle = "#e8edf5"; ctx.beginPath(); ctx.arc(0, 0, r * 0.14, 0, 6.2832); ctx.fill(); ctx.restore();
    }
    k.draw(function(){
      var a = e1.value / 100, b = e2.value / 100, p = x.value / 100, qq = q(), ph = PX.phone(c), ctx = c.ctx;
      c.clear(); PX.bg(c, "#eef2f8", "#dde4ee");
      var r = Math.min(c.H * 0.2, (c.W - 60) / 6, 40), xm = c.W * 0.2, xd = c.W * 0.8, ym = c.H * 0.4, yb = c.H * 0.82;
      /* circuit : arbre en haut, fil de retour en bas */
      ctx.lineCap = "round"; S.draw.line(c, xm, ym, xd, ym, "#8a95a3", 7); S.draw.line(c, xm, ym, xm, yb, "#c9d1dc", 4); S.draw.line(c, xm, yb, xd, yb, "#c9d1dc", 4); S.draw.line(c, xd, ym, xd, yb, "#c9d1dc", 4);
      S.draw.line(c, xm + r, ym, xd - r, ym, "#5f6b7a", 2, [2, 6]);
      wheel(xm, ym, r, st.ang, "#1f4b9e");
      /* dynamo : stator + rotor */
      var dw = r * 1.6; ctx.fillStyle = "#1f4b3a"; PX.rr(ctx, xd - dw, ym - r, 2 * dw, 2 * r, 8); ctx.fill(); ctx.strokeStyle = "#0f1b2d"; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = "#e0a043"; ctx.lineWidth = 3; for (var i = -2; i <= 2; i++){ ctx.beginPath(); ctx.moveTo(xd - dw + 6, ym + i * r * 0.32); ctx.lineTo(xd + dw - 6, ym + i * r * 0.32); ctx.stroke(); }
      ctx.save(); ctx.translate(xd, ym); ctx.rotate(st.ang2); ctx.fillStyle = "#e8edf5"; ctx.fillRect(-r * 0.7, -4, r * 1.4, 8); ctx.fillStyle = P.red; ctx.fillRect(-r * 0.7, -4, r * 0.35, 8); ctx.restore();
      S.draw.label(c, "Moteur " + S.fmt(a * 100, 0) + " %", xm, ym - r - 14, {color:P.acc, size:PX.fs(c, 11.5)});
      S.draw.label(c, "Dynamo " + S.fmt(b * 100, 0) + " %", xd, ym - r - 14, {color:P.green, size:PX.fs(c, 11.5)});
      /* lampe */
      var lx = xd, ly = yb + 0; ctx.fillStyle = "#13233a"; ctx.fillRect(lx - 4, ly - 6, 8, 6);
      S.draw.glow(c, lx, ly + 12, 12 + 40 * p * Math.sqrt(st.E / 100), "#ffd24a", Math.min(0.9, 0.15 + p * 1.6 * Math.sqrt(st.E / 100)));
      PX.ball(c, lx, ly + 12, 8, p > 0 && st.E > 0.5 ? "#fff3b0" : "#c9d1dc");
      /* chaleur */
      st.puffs.forEach(function(pf){ var bx = pf.who ? xd : xm, f = pf.t / 1.2; ctx.fillStyle = "rgba(192,50,29," + (0.5 * (1 - f)) + ")"; ctx.beginPath(); ctx.arc(bx + Math.sin(pf.t * 9 + pf.who) * 8, ym - r - 4 - f * 26, 4 + f * 4, 0, 6.2832); ctx.fill(); });
      /* paquet d'énergie qui voyage */
      var path = [[xm, ym], [xd, ym], [xd, yb], [xm, yb], [xm, ym]], tot = 0, segs = [], j;
      for (j = 1; j < path.length; j++){ var dd = Math.hypot(path[j][0] - path[j - 1][0], path[j][1] - path[j - 1][1]); segs.push(dd); tot += dd; }
      var s = st.ph * tot, acc = 0, px = xm, py = ym; for (j = 0; j < segs.length; j++){ if (s <= acc + segs[j]){ var f2 = (s - acc) / segs[j]; px = path[j][0] + (path[j + 1][0] - path[j][0]) * f2; py = path[j][1] + (path[j + 1][1] - path[j][1]) * f2; break; } acc += segs[j]; }
      var Ecur = eAt(st.E, st.ph), rr = 4 + 12 * Math.sqrt(Math.max(0, Ecur) / 100);
      S.draw.glow(c, px, py, rr * 2.6, P.yellow, 0.8); PX.ball(c, px, py, rr, "#ffd24a");
      S.draw.label(c, S.fmt(Ecur, 0) + " J", px, py - rr - 12, {color:"#a9741a", size:11.5});
      /* réservoir */
      S.draw.label(c, "tour " + st.lap + " · énergie utile " + S.fmt(st.E, 1) + " J", c.W / 2, 14, {color:st.E < 1 ? P.red : P.ink, size:PX.fs(c, 12)});
      if (st.E < 0.3) S.draw.label(c, "la machine s'arrête", c.W / 2, (ym + yb) / 2, {color:P.red, size:13});
      S.draw.label(c, "retour au moteur : " + S.fmt(100 * qq, 1) + " J pour 100 J", c.W / 2, yb + 18, {color:P.acc, size:PX.fs(c, 11.5)});
      /* graphe */
      g1.clear(); var N = 40, ax = S.draw.axes(g1, {x0:0, x1:N, y0:0, y1:105, xl:"tours", yl:"énergie (J)", stepX:5, stepY:20});
      var g = g1.ctx; g.save(); g.strokeStyle = P.acc; g.lineWidth = 3; g.beginPath(); for (var n = 0; n <= N; n++){ var yy = 100 * Math.pow(qq, n); if (n) g.lineTo(ax.X(n), ax.Y(yy)); else g.moveTo(ax.X(n), ax.Y(yy)); } g.stroke(); g.restore();
      S.draw.line(g1, ax.X(0), ax.Y(100), ax.X(N), ax.Y(100), P.green, 1.5, [6, 4]); S.draw.label(g1, "« perpétuel » = 100 J à chaque tour", ax.X(N) - 4, ax.Y(100) + 14, {color:P.green, align:"right", size:11});
      var lapX = Math.min(N, st.lap + st.ph); S.draw.dot(g1, ax.X(lapX), ax.Y(Math.max(0, Math.min(105, eAt(st.E, st.ph)))), 6, P.red);
      var n50 = Math.log(0.5) / Math.log(qq), n1 = Math.log(0.01) / Math.log(qq);
      ro.set(0, S.fmt(100 * qq, 1) + " J"); ro.set(1, S.fmt(100 * Math.pow(qq, 10), 1) + " J"); ro.set(2, S.fmt(Math.ceil(n50), 0) + " tours"); ro.set(3, S.fmt(Math.ceil(n1), 0) + " tours");
      nt.set("Facteur par tour : " + S.fmt(a, 2) + " × " + S.fmt(b, 2) + (p > 0 ? " × " + S.fmt(1 - p, 2) : "") + " = " + S.fmt(qq, 3) + " < 1. Pour tourner indéfiniment, il faudrait un facteur ≥ 1 : impossible, car chaque rendement est inférieur à 1.", "warn");
    });
  }
});
})();
