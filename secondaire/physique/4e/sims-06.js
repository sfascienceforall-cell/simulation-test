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

/* <v8 p4-c06-rebonds> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la balle, le sol, la colonne d'énergie à la même échelle que les hauteurs ; ce qui manque en hauteur est devenu chaleur */
var M = D.M, H = 620, GR = 9.8;
SFA.sim({
  id:"p4-c06-rebonds", ch:"c06", tag:"Animation",
  titre:"Une balle qui rebondit : où va l'énergie ?",
  resume:"À chaque rebond, la balle remonte moins haut : la part d'énergie mécanique qui manque est devenue de l'énergie thermique. Le total ne change pas.",
  but:"Attrape la balle au départ pour choisir sa hauteur, ou clique sur un rebond pour t'y arrêter. Règle la masse et la part d'énergie conservée à chaque rebond. La colonne de droite partage l'énergie totale : mécanique en bleu, thermique en orange.",
  aRetenir:"L'énergie totale se conserve. À chaque rebond, une partie de l'énergie mécanique est transformée en énergie thermique (balle, sol, air) : on dit que l'énergie se dégrade. La hauteur du n-ième rebond est h<sub>n</sub> = h₀·f<sup>n</sup>.",
  piege:"« La balle perd de l'énergie » : non, elle la cède à l'environnement sous forme de chaleur (très faible ici, mais bien réelle). C'est l'énergie mécanique qui diminue, pas l'énergie totale.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.4, T0 = 0, G = {}, drag = null, pause = false, tb = 0, fin = 0, hm = 2, wake = 3;
    var h0 = k.slider("Hauteur de départ", 0.5, 3, 0.5, 2, "m", stop), m = k.slider("Masse de la balle", 0.05, 1, 0.05, 0.2, "kg", function(){ demo.stop(); wake = 2; }), f = k.slider("Énergie conservée à chaque rebond", 30, 95, 5, 70, "%", stop);
    k.button("▶ Lâcher la balle", function(){ stop(); }, true); k.button("❚❚ Pause / reprendre", function(){ if (demo.on) demo.stop(); else pause = !pause; });
    var demo = D.demo(k, function(){ h0.set(2); m.set(0.2); f.set(70); pause = false; drive(0); }), ro = k.readouts(["Énergie totale m·g·h₀", "Énergie mécanique", "Énergie thermique", "Rebonds avant de rester sous 1 cm"]), nt = D.note(k);
    function stop(){ demo.stop(); if (!drag) hm = Math.max(1, h0.value); tb = 0; fin = 0; pause = false; wake = 2; }
    /* ---- mouvement : chute, puis rebonds de hauteur h0·F^n ; n = nombre de contacts avec le sol ---- */
    function T(n){ return n === 0 ? Math.sqrt(2 * h0.value / GR) : 2 * Math.sqrt(2 * h0.value * Math.pow(f.value / 100, n) / GR); }
    function debut(n){ var s = 0, i; for (i = 0; i < n; i++) s += T(i); return s; }
    function sommet(n){ return n ? debut(n) + T(n) / 2 : 0; }
    function nbVus(){ var n = 1, F = f.value / 100; while (n < 14 && Math.pow(F, n) >= 0.1) n++; return n; }
    function arret(){ return Math.ceil(Math.log(0.005 / h0.value) / Math.log(f.value / 100)); }   /* rebond plus petit que 5 mm : balle posée */
    function etat(t){ var n = 0, s = t, na = arret(); while (n < na && s >= T(n)){ s -= T(n); n++; } if (n >= na) return {n:n, y:0, ap:0, s:0, pose:true};
      var hn = h0.value * Math.pow(f.value / 100, n), v = n ? Math.sqrt(2 * GR * hn) : 0; return {n:n, y:Math.max(0, n ? v * s - GR * s * s / 2 : hn - GR * s * s / 2), ap:hn, s:s}; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ var z = debut(arret()) + 0.01; tb = va(t, [[0.5, 0], [3.0, sommet(1)], [9.1, sommet(1)], [10.7, sommet(2)], [11.4, sommet(2)], [12.6, sommet(3)], [13.1, sommet(3)], [13.9, sommet(4)], [14.7, sommet(5)], [18, sommet(5)], [20.2, z], [26, z]]); }
    var TI = [[0, "Où va l'énergie de la balle ?", null],
      [3.2, [["Premier rebond : "], ["1,40 m", "VE"]], ["partie de 2 m, elle ne remonte pas aussi haut"]],
      [5.8, [["30 % sont devenus "], ["chaleur", "OR"]], ["1,18 J d'énergie thermique : balle, sol et air"]],
      [9.1, "À chaque rebond : × 0,70", ["1,40 m, puis 0,98 m, puis 0,69 m"]],
      [14.8, [["Cinquième rebond : "], ["0,34 m", "VE"]], ["il reste 17 % de l'énergie mécanique"]],
      [18.1, "La balle s'arrête", null],
      [20.4, [["Toute l'énergie est devenue "], ["chaleur", "OR"]], ["3,92 J au départ, 3,92 J de chaleur à la fin"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), b = G.dep, best = null, bd = 30; if (!b) return; wake = 3; if (Math.hypot(p.x - b[0], p.y - b[1]) < 30) best = "dep"; else (G.ap || []).forEach(function(a){ var d = Math.hypot(p.x - a[1], (p.y - a[2]) * 0.7); if (d < bd){ bd = d; best = a[0]; } });
      if (type === "move"){ c.cv.style.cursor = best === "dep" ? "ns-resize" : best ? "pointer" : "default"; return; }
      if (type === "down" && best === "dep"){ stop(); pause = true; drag = [p.y, h0.value]; } else if (type === "down" && best){ demo.stop(); tb = sommet(best); pause = true; fin = 0; }
      if (type === "drag" && drag){ h0.set(D.clamp(Math.round((drag[1] + (drag[0] - p.y) / G.sc) * 2) / 2, 0.5, 3)); tb = 0; } if (type === "up" && drag){ var g = hm; drag = null; stop(); hm = g; } });
    /* balle de face : contour fin et coutures, qui tourne en avançant */
    function balle(ctx, x, y, r, a, al){ ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; M.cercle(ctx, x, y, r, "EN", 1.8, true); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip(); D.raw(ctx, function(){ ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(-r * 1.25, 0, r * 0.95, -1, 1); ctx.moveTo(r * 1.25 - r * 0.95 * Math.cos(1), -r * 0.95 * Math.sin(1)); ctx.arc(r * 1.25, 0, r * 0.95, Math.PI + 1, Math.PI - 1, true); ctx.stroke(); }); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, h00 = h0.value, F = f.value / 100, e = etat(tb), E0 = Math.round(m.value * GR * h00 * 100) / 100, Em = e.pose ? 0 : Math.round(m.value * GR * e.ap * 100) / 100, Et = Math.round((E0 - Em) * 100) / 100, f2 = function(v){ return v ? D.fx(v, 2) : "0"; }, n = e.n, i;
      var su = !on || t >= 5.8, ch = on ? D.ease(D.u(t, 5.8, 7.2)) : 1, pcs = Math.round((1 - F) * 100);
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (e.pose) M.head(ctx, W, [["Toute l'énergie est devenue "], ["chaleur", "OR"]], f2(E0) + " J au départ, " + f2(E0) + " J de chaleur à la fin"); else if (!n) M.head(ctx, W, [["Départ : "], [D.nz(h00, 1) + " m", "VE"]], ["attrape la balle pour changer la hauteur"]); else M.head(ctx, W, [["Rebond " + n + " : "], [f2(e.ap) + " m", "VE"]], ["il reste " + D.nz(Math.pow(F, n) * 100, 0) + " % de l'énergie mécanique"]);
      /* ---- l'égalité : deux parts, un total ---- */
      var s1 = mob ? 30 : 34, s2 = mob ? 18 : 20, pas = Math.min(64, (W - 60) / 5.1), cx = W / 2; [["*E*_{m}", "BL", f2(Em) + " J", -2], ["+", "EN", "+", -1], ["*E*_{th}", "OR", su ? f2(Et) + " J" : "?", 0], ["=", "EN", "=", 1], ["*E*_{tot}", "EN", f2(E0) + " J", 2]].forEach(function(q){ var x = cx + q[3] * pas; M.T(ctx, q[0], x, 108, {s:s1, c:q[1], a:"center"}); M.T(ctx, q[2], x, 143, {s:s2, c:q[1], a:"center"}); });
      /* ---- le dessin : sol, hauteurs, colonne d'énergie à la même échelle ---- */
      var Ys = 458, L = mob ? 62 : 72, xb = W - (mob ? 52 : 62), lb = mob ? 34 : 40, R = xb - (mob ? 20 : 30), r = mob ? 10 : 12, sc = G.sc = (Ys - 184 - r) / hm, Y = function(y){ return Ys - y * sc; }, N = nbVus(), q7 = F, lastT = debut(N + 1), zl = Math.pow(F, N) < 0.1 ? 26 : 0, kx = (R - L - zl) / lastT, na = arret(), tz = zl ? debut(na) - lastT : 1;
      var X = function(z){ return z <= lastT ? L + z * kx : R - zl + zl * Math.min(1, (z - lastT) / tz); };
      M.sol(ctx, 22, R + 8, Ys, "EN");
      /* échos de chaleur : un demi-disque sous chaque contact, d'aire proportionnelle à l'énergie thermique produite */
      var kr = Math.min(56, (R - L) * 0.16), lx = -99; G.ap = [];
      for (i = 1; i <= N; i++){ var xi = X(debut(i)), pr = Math.pow(F, i - 1) * (1 - F), ri = kr * Math.sqrt(pr), al = e.pose || tb >= debut(i) ? ch : 0; if (tb < debut(i) || al <= 0) continue; var gr = D.clamp((tb - debut(i)) / 0.18, 0, 1) * al, rr = ri * Math.sqrt(gr);
        M.zone(ctx, function(x){ x.arc(xi, Ys + 1.5, rr, 0, Math.PI); }, "OR", 0.34); D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(xi, Ys + 1.5, rr, 0, Math.PI); ctx.strokeStyle = M.col(ctx, "OR"); ctx.lineWidth = 1.5; ctx.stroke(); });
        var tj = f2(m.value * GR * h00 * pr) + (i === 1 ? " J" : ""), wj = M.w(ctx, tj, 14.5); if (gr > 0.6 && xi - wj / 2 > lx + 6 && ri > 4){ M.T(ctx, tj, xi, Ys + kr * Math.sqrt(1 - F) + 16, {s:14.5, c:"OR", a:"center"}); lx = xi + wj / 2; } }
      /* chemin à venir en gris très clair, chemin fait en encre ; images à intervalles réguliers */
      function chemin(a, b, col, w, dash){ var P = [], z, i2; for (i2 = 0; i2 <= N && i2 < na; i2++){ var d0 = debut(i2), d1 = d0 + T(i2), u0 = Math.max(a, d0), u1 = Math.min(b, d1); if (u1 <= u0) continue; for (z = 0; z <= 26; z++){ var tt = u0 + (u1 - u0) * z / 26, sl = tt - d0, hi = h00 * Math.pow(F, i2), y = i2 ? Math.sqrt(2 * GR * hi) * sl - GR * sl * sl / 2 : hi - GR * sl * sl / 2; P.push([X(tt), Y(Math.max(0, y))]); } } if (P.length > 1) M.line(ctx, P, col, w, dash); }
      if (!on || t > 9.1) chemin(Math.min(tb, lastT), lastT, M.pale(ctx, "CL", 0.2), 1.4, [4, 5]);
      for (i = 0; i * 0.1 < Math.min(tb, lastT); i++){ var g = etat(i * 0.1); M.cercle(ctx, X(i * 0.1), Y(g.y) - r, r, M.pale(ctx, "EN", 0.84), 1); }
      chemin(0, Math.min(tb, lastT), "EN", 1.8);
      /* hauteurs des sommets */
      var yh = Y(h00), lab = [[L, yh - r, 2 * r + 10], [L, yh, 26]]; M.line(ctx, [[mob ? 24 : 26, yh], [L + 12, yh]], "VE", 1); M.cote(ctx, mob ? 33 : 34, Ys - 1, mob ? 33 : 34, yh, D.nz(h00, 1) + " m", "VE", 17);
      for (i = 1; i <= N; i++){ var hi = h00 * Math.pow(F, i), xa = X(sommet(i)), ya = Y(hi); if (hi * sc < 9) break; G.ap.push([i, xa, ya - r]); var vu = tb >= sommet(i) - 0.005; if (!vu) continue; var tx = f2(hi) + (i === 1 || !mob ? " m" : ""), w = M.w(ctx, tx, 15.5), yt = ya - 2 * r - 10; if (lab.some(function(z){ return Math.abs(z[0] - xa) < (z[2] + w) / 2 + 5 && Math.abs(z[1] - yt) < 17; })) continue; if (w > 2.4 * T(i) * kx) continue; lab.push([xa, yt, w]); M.T(ctx, tx, xa, yt, {s:15.5, c:"VE", a:"center"}); }
      /* niveau de l'énergie mécanique : la hauteur du rebond rejoint la colonne */
      if (!e.pose && n <= N){ var nr = on ? D.u(tb, sommet(Math.max(1, n)) - 0.02, sommet(Math.max(1, n))) : 1, x1 = X(Math.max(tb, sommet(n))); if (n && nr > 0) M.line(ctx, [[x1 + 4, Y(e.ap)], [xb - 3, Y(e.ap)]], "BL", 1.2, [5, 4]); }
      var top = Y(h00), bas = Ys, hh = bas - top, lv = e.pose ? 0 : e.ap / h00; if (n && !e.pose){ var av = Math.pow(F, n - 1); lv = D.lerp(av, lv, D.clamp(e.s / (T(n) * 0.4), 0, 1)); }
      var yl = bas - hh * lv; M.zone(ctx, function(x){ x.rect(xb, yl, lb, bas - yl); }, "BL", 0.30); if (su){ M.zone(ctx, function(x){ x.rect(xb, yl - (yl - top) * ch, lb, (yl - top) * ch); }, "OR", 0.34); }
      M.line(ctx, [[xb, top], [xb + lb, top], [xb + lb, bas], [xb, bas], [xb, top]], "EN", 1.5); M.line(ctx, [[xb, yl], [xb + lb, yl]], "EN", 1.5);
      if (bas - yl > 24) M.T(ctx, "*E*_{m}", xb + lb / 2, (bas + yl) / 2, {s:18, c:"BL", a:"center"}); if (yl - top > 24) M.T(ctx, su ? "*E*_{th}" : "?", xb + lb / 2, (top + yl) / 2, {s:18, c:su ? "OR" : "GR", a:"center"});
      M.T(ctx, f2(E0) + " J", Math.min(xb + lb / 2, W - 10 - M.w(ctx, f2(E0) + " J", 15) / 2), top - 14, {s:15, a:"center"});
      /* balle, écrasée au contact ; petites ondes de chaleur */
      var bx = X(tb), by = Y(e.y), dc = n ? Math.min(e.s, T(n) - e.s) : 9, ec = e.pose ? 1 : 1 - 0.22 * D.clamp(1 - dc / 0.035, 0, 1); if (e.pose) bx = X(debut(na));
      if (!on && !drag){ M.poi(ctx, L, yh - r, "VE", 8, tb === 0 ? null : T0); } { ctx.save(); ctx.translate(bx, by); ctx.scale(1 / ec, ec); balle(ctx, 0, -r, r, tb * 2.2); ctx.restore(); } G.dep = [L, yh - r];
      if (!on && tb === 0) { M.fl(ctx, bx + r + 11, yh - r, bx + r + 11, yh - r - 16, "VE", 2, 8); M.fl(ctx, bx + r + 11, yh - r, bx + r + 11, yh - r + 16, "VE", 2, 8); };
      if (su && n && !e.pose && n <= N){ var xo = X(debut(n)), u = on && t < 9.1 ? ((t - 5.8) * 0.55) % 1 : D.clamp(e.s / 0.5, 0, 1), kq; if (u > 0 && u < 1) for (kq = -1; kq <= 1; kq++){ var P = [], j; for (j = 0; j <= 10; j++) P.push([xo + kq * 12 + Math.sin(j * 1.1 + kq) * 2.6, Ys - 8 - u * 26 - j * 1.9]); ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * u) * 0.9; M.line(ctx, P, "OR", 1.8); ctx.restore(); } }
      /* ---- la loi des hauteurs ---- */
      var vf = on ? D.u(t, 9.1, 9.5) : 1, nn = Math.max(1, n); if (vf > 0){ ctx.save(); ctx.globalAlpha = vf; M.eq(ctx, n && !e.pose ? [["*h*_{" + nn + "}", "VE"], " = " + D.nz(h00, 1) + " × " + f2(F) + "^{" + nn + "}", [(Math.abs(h00 * Math.pow(F, nn) - +(h00 * Math.pow(F, nn)).toFixed(2)) < 1e-9 ? " = " : " ≈ ") + f2(h00 * Math.pow(F, nn)) + " m", "VE"]] : [["*h*_{*n*}", "VE"], " = ", ["*h*_{0}", "VE"], " × " + f2(F) + "^{*n*}"], W / 2, 554, {s:mob ? 22 : 25, mx:W - 40}); ctx.restore(); }
      M.leg(ctx, W, H - 24, [["*E*_{m} : mécanique", "BL"], ["*E*_{th} : thermique", "OR"], ["*h* : hauteur", "VE"]].slice(0, mob ? 2 : 3), mob ? 15 : 16); V.end();
      /* cases et note */
      ro.set(0, f2(E0) + " J"); ro.set(1, f2(Em) + " J"); ro.set(2, su ? f2(Et) + " J" : "?"); ro.set(3, !su ? "?" : Math.ceil(Math.log(0.01 / h00) / Math.log(F)) + " rebonds");
      nt(e.pose ? "La balle est immobile : toute l'énergie de départ est devenue énergie thermique, dans la balle, le sol et l'air." : "Le mouvement est vertical : chaque rebond est décalé vers la droite pour qu'on le voie. g = 9,8 N/kg ; frottements de l'air comptés dans les " + pcs + " % par rebond.", ""); }
    k.draw(function(){ wake = Math.max(wake, 0.5); render(); });
    k.loop(function(){ var dt = tick(), cible = drag ? 3 : Math.max(1, h0.value); T0 += dt; if (Math.abs(hm - cible) > 0.002) { hm += (cible - hm) * Math.min(1, dt * 9); wake = Math.max(wake, 0.3); }
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!pause){ var z = debut(arret()), b = Math.pow(f.value / 100, nbVus()) < 0.1 ? z + 0.01 : sommet(nbVus()); if (fin > 0){ fin -= dt; if (fin <= 0) tb = 0; } else { var t0 = tb; tb = tb === 0 && (wake > 0 && wake < 1.2 ? 0 : 1) ? dt : tb + dt; if (t0 < b && tb >= b){ tb = b; fin = 3; } } }
      render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c06-rebonds> */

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

/* <v8 p4-c06-perpetuel> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : moteur, volant et dynamo sur un établi, l'énergie fait le tour ; dans la carte, une barre par tour, toujours 100 J en tout */
var Q = D.Q, H = 620, BL = "#1a5fa8", RG = "#c8372d", VE = "#0f7a5c", OX = "#8a5a00";
SFA.sim({
  id:"p4-c06-perpetuel", ch:"c06", tag:"Machine impossible",
  titre:"Perpétuel mobile : le défi impossible",
  resume:"Un moteur alimente une dynamo qui alimente le moteur… peut-il tourner indéfiniment ?",
  but:"Suis la bille d'énergie : elle perd un peu de chaleur dans le moteur, puis dans la dynamo. Règle les rendements et la part prise par une lampe, glisse sur les barres pour avancer tour par tour, glisse la maquette pour la tourner.",
  aRetenir:"À chaque transformation, une partie de l'énergie devient chaleur : rendement < 100 %. Après chaque tour il reste moins d'énergie utilisable qu'avant. Un perpétuel mobile de première espèce (qui crée de l'énergie) violerait la conservation ; un perpétuel mobile qui ne perd rien est impossible dès qu'un frottement existe.",
  piege:"Même avec des rendements de 99 %, l'énergie diminue lentement mais sûrement. Ce n'est pas que l'énergie disparaît : elle part en chaleur dans l'air et le support, où on ne peut plus la récupérer pour faire tourner la machine.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 30.5, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), L = 0, tau = 0, ang = 0;
    var e1 = k.slider("Rendement du moteur", 50, 99, 1, 90, "%", repart), e2 = k.slider("Rendement de la dynamo", 50, 99, 1, 90, "%", repart), pr = k.slider("Énergie prélevée par tour pour une lampe", 0, 50, 5, 0, "%", repart);
    k.button("↺ Relancer à 100 J", repart, true); var demo = D.demo(k, function(){ pr.set(0); orb.remet(); drive(0); }), ro = k.readouts(["Énergie après 1 tour", "Énergie après 10 tours", "Tours pour tomber sous 50 %", "Tours pour tomber sous 1 %"]), nt = D.note(k);
    function repart(){ demo.stop(); tau = 0; L = -0.15; }
    function qt(){ return e1.value / 100 * e2.value / 100 * (1 - pr.value / 100); }
    function va(t, A){ var i, r = A[0][1]; for (i = 1; i < A.length; i++) if (t > A[i - 1][0]) r = D.lerp(A[i - 1][1], A[i][1], D.u(t, A[i - 1][0], A[i][0])); return r; }
    /* L = nombre de tours faits ; un tour : moteur de 0 à 0,18, arbre, dynamo de 0,42 à 0,60, câbles de retour ; L négatif = la bille arrive au moteur */
    function drive(t){ var b = t >= 19.6 ? 99 : 90; if (+e1.value !== b){ e1.set(b); e2.set(b); } L = t < 19.6 ? va(t, [[0, -0.28], [1.5, 0], [3.3, 0.18], [5, 0.42], [6.5, 0.60], [9.7, 1], [12.8, 1]]) : -0.15 + 35.15 * D.ease(D.u(t, 19.8, 23)); if (t > 12.8 && t < 19.6) L = 1 + 9 * D.ease(D.u(t, 12.8, 16.5)); }
    var TI = [[0, "Peut-elle tourner pour toujours ?"],
      [3.4, [["Le moteur perd ", 0], ["10 J", RG]], ["sur 100 J reçus, 90 J font tourner le volant", "100 J reçus, 90 J rendus"]],
      [6.6, [["La dynamo perd ", 0], ["9 J", RG]], ["10 % des 90 J : elle rend 81 J d'électricité", "10 % des 90 J qu'elle reçoit"]],
      [9.8, [["Un tour : il revient ", 0], ["81 J", BL]], ["19 J sont partis en chaleur"]],
      [12.9, "Dix tours plus tard"], [16.6, [["Dix tours plus tard : ", 0], ["12,2 J", BL]], ["chaque tour garde 81 % de ce qui restait", "chaque tour garde 81 %"]],
      [19.7, "À 99 % de rendement"], [23.1, [["À 99 % : ", 0], ["moitié perdue", RG]], ["en 35 tours au lieu de 4 : plus lent, mais la perte continue", "en 35 tours au lieu de 4"]],
      [26.2, "Non : chaque tour chauffe l'air", ["il faudrait un rendement de 100 % partout, sans frottement", "il faudrait 100 % partout"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, g = A && p.y > A.T - 20 && p.y < H - 14 && p.x > A.L - 14 && p.x < A.R + 14; if (!drag && orb.geste(type, p, p.y > 420)) return; if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : p.y < 420 ? "grab" : "default"; return; }
      if (type === "down" && g){ demo.stop(); drag = true; } if (drag && (type === "down" || type === "drag")) L = D.clamp(Math.round(A.ix(p.x)), 0, G.n); if (type === "up" && drag){ drag = false; tau = -3; } });
    /* énergie portée par la bille au cours d'un tour */
    function Ebille(E, f){ var a = e1.value / 100, b = e2.value / 100, p = pr.value / 100; if (f < 0) return E; if (f < 0.18) return E * (1 - (1 - a) * f / 0.18); if (f < 0.42) return E * a; if (f < 0.60) return E * a * (1 - (1 - b) * (f - 0.42) / 0.18); return E * a * b * (f < 0.80 ? 1 : 1 - p); }
    /* cylindre couché le long de a : bandes éclairées, puis face avant */
    function rouleau(x, Y, a0, a1, b, h, r, col, face){ var N = 30, i; for (i = 0; i < N; i++){ var u = i / N * 6.2832, v = (i + 1) / N * 6.2832, P = [[a0, b + r * Math.cos(u), h + r * Math.sin(u)], [a1, b + r * Math.cos(u), h + r * Math.sin(u)], [a1, b + r * Math.cos(v), h + r * Math.sin(v)], [a0, b + r * Math.cos(v), h + r * Math.sin(v)]], s = P.map(function(z){ return Y.I(z[0], z[1], z[2]); }), w = (s[1][0] - s[0][0]) * (s[2][1] - s[0][1]) - (s[1][1] - s[0][1]) * (s[2][0] - s[0][0]); if (w > 0) continue; var m = (u + v) / 2, l = 0.30 * Math.sin(m) + 0.16 * Math.cos(m); Y.poly(x, P, D.shade(col, D.clamp(l + 0.18 * Math.pow(Math.max(0, Math.sin(m - 0.5)), 8), -0.42, 0.55))); }
      Y.plan(x, [a1, b, h], [0, r, 0], [0, 0, r], function(z){ z.fillStyle = face || D.shade(col, -0.20); z.beginPath(); z.arc(0, 0, 1, 0, 6.2832); z.fill(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, hd = D.titre(t, TI), dk = D.dk(ctx), q = qt(), a = e1.value / 100, b = e2.value / 100, p = pr.value / 100, n = Math.max(0, Math.floor(L + 1e-9)), f = L < 0 ? L : L - n, En = 100 * Math.pow(q, n), Ec = Ebille(En, f), J = function(v){ return v < 0.05 ? "moins de 0,1 J" : D.nz(v, 1) + " J"; }, n50 = Math.ceil(Math.log(0.5) / Math.log(q) - 1e-9), n1 = Math.ceil(Math.log(0.01) / Math.log(q) - 1e-9), N = G.n = on ? (t < 19.6 ? 10 : 40) : Math.pow(q, 10) < 0.05 ? 10 : Math.pow(q, 20) < 0.05 ? 20 : 40, i;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, hd[1], hd[2], hd[0] === 16.6 ? 1 : D.u(t, hd[0], hd[0] + 0.3)); else Q.head(ctx, W, [["Après " + n + (n > 1 ? " tours : " : " tour : "), 0], [J(En), BL]], ["chaque tour garde " + D.nz(q * 100, 1) + " % de l'énergie" + (p ? ", lampe comprise" : " ; le reste chauffe l'air"), "chaque tour garde " + D.nz(q * 100, 1) + " %"]);
      var SS = Math.min(W / 3.86, 116), Y = Q.cadre(SS, W * 0.5, 282, dk, orb, [[-1.35, -0.78, 0], [1.35, -0.78, 0], [1.35, 0.78, -0.2], [-1.35, 0.78, -0.2], [-1.1, -0.2, 0.95], [0.9, -0.2, 0.95]], W, 92, 412), I = Y.I, bx = -0.20, hz = 0.46, met = dk ? "#8fa5c4" : "#a9b5c4", som = dk ? "#22324c" : "#3a4b63";
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "p" + (p > 0), function(z){ Y.socle(z, -1.35, 1.35, -0.78, 0.78, {sol:"parquet", ep:0.15}); Y.poly(z, [[-1.22, bx - 0.20, 0.002], [1.14, bx - 0.20, 0.002], [1.20, bx + 0.34, 0.002], [-1.16, bx + 0.34, 0.002]], "#3b2a17", 0.16); Y.boite(z, -1.20, bx - 0.24, 0, 2.30, 0.48, 0.05, som);
          [[-1.16, bx - 0.20], [1.06, bx - 0.20], [-1.16, bx + 0.20], [1.06, bx + 0.20]].forEach(function(o){ Y.cyl(z, o[0], o[1], 0.05, 0.018, 0.02, met); });
          /* câbles de retour, rouge (+) et bleu (−), posés sur l'établi */
          [[0.56, "#d2432f", 0.06], [0.46, "#2b6cc4", -0.06]].forEach(function(o){ var P = [[0.80 + o[2], bx + 0.2, 0.20], [0.80 + o[2], bx + 0.34, 0.03], [0.80 + o[2], o[0], 0.03], [-0.84 - o[2], o[0], 0.03], [-0.84 - o[2], bx + 0.34, 0.03], [-0.84 - o[2], bx + 0.2, 0.20]]; for (i = 0; i < P.length - 1; i++){ Y.tige(z, [P[i][0] + 0.02, P[i][1] + 0.02, 0], [P[i + 1][0] + 0.02, P[i + 1][1] + 0.02, 0], 0.035, "#b89a72"); } for (i = 0; i < P.length - 1; i++) Y.tige(z, P[i], P[i + 1], 0.034, o[1]); });
        }, orb);
        function chaleur(a0, pu, k0){ var m = Math.round(3 + 9 * pu); if (pu < 0.004) return; for (var j = 0; j < m; j++){ var w = (T0 * 0.45 + j * 0.37 + k0) % 1, o = I(a0 + ((j * 0.618) % 1 - 0.5) * 0.44, bx + ((j * 0.381) % 1 - 0.5) * 0.2, hz + 0.24); ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * w) * Math.min(0.95, 0.35 + 2.6 * pu); ctx.strokeStyle = "#f0522a"; ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.beginPath(); for (var g = 0; g <= 8; g++) ctx[g ? "lineTo" : "moveTo"](o[0] + Math.sin(g * 0.9 + T0 * 3 + j) * SS * 0.022, o[1] - 4 - w * SS * 0.26 - g * SS * 0.016); ctx.stroke(); ctx.restore(); } }
        function pied(a0, a1){ Y.boite(ctx, a0, bx - 0.16, 0.05, a1 - a0, 0.32, hz - 0.20, som); }
        /* moteur */
        pied(-1.08, -0.56); rouleau(ctx, Y, -1.12, -0.52, bx, hz, 0.23, "#3a78c8", "#27548f"); for (i = 0; i < 6; i++) rouleau(ctx, Y, -1.05 + i * 0.085, -1.035 + i * 0.085, bx, hz, 0.243, "#2f66ad", "#2f66ad"); rouleau(ctx, Y, -0.52, -0.47, bx, hz, 0.17, met); Y.boite(ctx, -0.94, bx - 0.09, hz + 0.22, 0.24, 0.18, 0.08, som);
        rouleau(ctx, Y, -0.47, -0.10, bx, hz, 0.035, met);
        /* volant : il ralentit avec l'énergie */
        pied(-0.10, 0.02); rouleau(ctx, Y, -0.08, 0.02, bx, hz, 0.385, dk ? "#c0722c" : "#e08a2e", dk ? "#a35f22" : "#d47a1c"); Y.plan(ctx, [0.021, bx, hz], [0, 0.385, 0], [0, 0, 0.385], function(z){ z.fillStyle = dk ? "#17263f" : "#fbe6cb"; z.beginPath(); z.arc(0, 0, 0.80, 0, 6.2832); z.fill(); z.strokeStyle = dk ? "#c0722c" : "#d47a1c"; z.lineWidth = 0.15; z.lineCap = "butt"; for (var j = 0; j < 5; j++){ var g = ang + j * 1.25664; z.beginPath(); z.moveTo(0, 0); z.lineTo(0.84 * Math.cos(g), 0.84 * Math.sin(g)); z.stroke(); } z.fillStyle = "#3a4b63"; z.beginPath(); z.arc(0, 0, 0.20, 0, 6.2832); z.fill(); z.fillStyle = "#ffffff"; z.beginPath(); z.arc(0.90 * Math.cos(ang), 0.90 * Math.sin(ang), 0.065, 0, 6.2832); z.fill(); });
        rouleau(ctx, Y, 0.02, 0.46, bx, hz, 0.035, met);
        /* dynamo : face ouverte, aimant qui tourne entre les bobines */
        pied(0.50, 1.04); rouleau(ctx, Y, 0.46, 0.50, bx, hz, 0.17, met); rouleau(ctx, Y, 0.50, 1.06, bx, hz, 0.25, "#2f9a78", "#1f6f56"); Y.plan(ctx, [1.061, bx, hz], [0, 0.25, 0], [0, 0, 0.25], function(z){ z.fillStyle = "#15263c"; z.beginPath(); z.arc(0, 0, 0.84, 0, 6.2832); z.fill(); z.strokeStyle = "#e0924a"; z.lineWidth = 0.05; [0, Math.PI].forEach(function(o){ for (var j = 0; j < 4; j++){ z.beginPath(); z.arc(0, 0, 0.60 + j * 0.065, o - 0.62, o + 0.62); z.stroke(); } }); z.save(); z.rotate(ang); z.fillStyle = "#e0452f"; z.fillRect(0, -0.15, 0.48, 0.30); z.fillStyle = "#3b86d8"; z.fillRect(-0.48, -0.15, 0.48, 0.30); z.restore(); z.fillStyle = "#dfe6ee"; z.beginPath(); z.arc(0, 0, 0.09, 0, 6.2832); z.fill(); });
        var pm = 1 - a, pd = a * (1 - b), ka = En / 100; chaleur(-0.80, pm * ka * 1.6, 0); chaleur(0.78, pd * ka * 1.6, 0.5);
        /* lampe sur le retour : elle brille si on lui laisse une part */
        var la = -0.02, lb = 0.51, br = p * Math.sqrt(En / 100), gl = I(la, lb, 0.34); Y.ombre(ctx, la, lb, 0.10, 0.2); Y.cyl(ctx, la, lb, 0.02, 0.085, 0.07, som); Y.cyl(ctx, la, lb, 0.09, 0.035, 0.12, met); if (br > 0.01){ ctx.fillStyle = D.rad(ctx, gl[0], gl[1], 0, SS * 0.5, [[0, "rgba(255,210,80," + Math.min(0.9, 0.3 + 1.3 * br) + ")"], [1, "rgba(255,210,80,0)"]]); ctx.beginPath(); ctx.arc(gl[0], gl[1], SS * 0.5, 0, 6.2832); ctx.fill(); } Y.bille(ctx, la, lb, 0.31, 0.105, br > 0.01 ? "#ffd95c" : dk ? "#5d7aa3" : "#c9d5e2");
        /* bille d'énergie : sa surface suit l'énergie qu'elle porte */
        var PT = [[0, -0.84, bx, hz], [0.18, -0.50, bx, hz], [0.42, 0.50, bx, hz], [0.60, 0.80, bx, hz], [0.66, 0.86, 0.10, 0.07], [0.70, 0.86, 0.56, 0.05], [0.94, -0.90, 0.56, 0.05], [0.97, -0.90, 0.10, 0.07], [1, -0.84, bx, hz]], ff = f < 0 ? f + 1 : f, j = 0; while (j < PT.length - 2 && ff > PT[j + 1][0]) j++; var u = D.u(ff, PT[j][0], PT[j + 1][0]), B = [1, 2, 3].map(function(w){ return D.lerp(PT[j][w], PT[j + 1][w], u); }), o = I(B[0], B[1], B[2]), rr = SS * (0.025 + 0.085 * Math.sqrt(Ec / 100)), dans = ff < 0.18 || ff >= 0.42 && ff < 0.60; if (f >= 0 || on || true){ ctx.fillStyle = D.rad(ctx, o[0], o[1], 0, rr * 2.8, [[0, "rgba(255,205,60,.85)"], [1, "rgba(255,205,60,0)"]]); ctx.beginPath(); ctx.arc(o[0], o[1], rr * 2.8, 0, 6.2832); ctx.fill(); D.disc(ctx, o[0], o[1], rr, D.rad(ctx, o[0] - rr * 0.35, o[1] - rr * 0.4, 0, rr * 1.4, [[0, "#fffbe0"], [0.5, "#ffd54a"], [1, "#e79a10"]])); }
      });
      /* étiquettes : ce que rend chaque appareil, et le compteur de tours */
      var vm = on ? (t < 19.6 ? D.u(t, 3.4, 3.7) * (1 - D.u(t, 12.7, 12.9)) : 0) : 0, vd = on ? (t < 19.6 ? D.u(t, 6.6, 6.9) * (1 - D.u(t, 12.7, 12.9)) : 0) : 0, t1 = I(-0.80, bx, hz + 0.30), t2 = I(0.78, bx, hz + 0.25), x1 = mob ? 66 : 82, x2 = W - (mob ? 62 : 78);
      Q.tag(ctx, x1, Math.max(mob ? 104 : 108, t1[1] - (mob ? 40 : 34)), [["moteur", null, 14.5], vm > 0.5 ? ["100 → 90 J", RG, 14] : ["rend " + D.nz(a * 100, 0) + " %", BL, 14]], t1[0] - 4, t1[1] - 2, W); Q.tag(ctx, x2, t2[1] - (mob ? 62 : 60), [["dynamo", null, 14.5], vd > 0.5 ? ["90 → 81 J", RG, 14] : ["rend " + D.nz(b * 100, 0) + " %", VE, 14]], t2[0] + 4, t2[1] - 2, W);
      Q.tag(ctx, mob ? 62 : 74, 354, [[n > 0 && f < 0.02 ? "après " + n + (n > 1 ? " tours" : " tour") : "tour " + (L < 0 ? 1 : n + 1), null, 14], [Ec < 0.05 ? "< 0,1 J" : J(Ec), OX, 17]]); if (!SFA.studio) orb.conseil(ctx, W - 98, 404, T0);
      /* carte : une barre par tour, 100 J partagés entre utilisable, lampe et chaleur */
      var y0 = 426, x0 = 14, w0 = W - 28; Q.carte(ctx, x0, y0, w0, H - y0 - 14); var A = G.A = D.plot(ctx, {L:x0 + 42, R:x0 + w0 - 16, T:y0 + 40, B:H - 46, x0:-0.6, x1:N + 0.6, y0:0, y1:100, xt:(N === 10 ? [0, 2, 4, 6, 8, 10] : N === 20 ? [0, 5, 10, 15, 20] : [0, 10, 20, 30, 40]).map(function(z){ return [z, "" + z]; }), yt:[[0, "0"], [50, "50"], [100, "100"]]});
      D.T(ctx, "J", A.L - 9, A.T - 15, {s:13.5, w:700, c:D.MUT, a:"right"}); D.T(ctx, "tours", A.R, A.B + 25, {s:13.5, w:700, c:D.MUT, a:"right"}); var LG = [["utilisable", BL]]; if (p) LG.push([mob ? " + lampe" : "  +  lampe", OX]); LG.push([mob ? " + " : "  +  ", D.MUT], ["chaleur", RG], [" = 100 J", D.INK]); D.seg(ctx, LG, A.R, A.T - 21, mob ? (p ? 12.6 : 14) : 15, "right");
      var nv = Math.min(N, n), lw = (A.X(1) - A.X(0)) * 0.78, pl = q < 1 ? p * a * b / (1 - q) : 0; D.raw(ctx, function(){ for (i = 0; i <= nv; i++){ var E = 100 * Math.pow(q, i), la2 = (100 - E) * pl, xx = A.X(i) - lw / 2, yE = A.Y(E), yL = A.Y(E + la2); ctx.fillStyle = dk ? "#8c3a30" : "#f2a393"; ctx.fillRect(xx, A.T, lw, yL - A.T); if (la2 > 0.05){ ctx.fillStyle = "#f4c33c"; ctx.fillRect(xx, yL, lw, yE - yL); } ctx.fillStyle = i === nv ? (dk ? "#5b9bf0" : "#1a5fa8") : dk ? "#3f74bd" : "#5b93d3"; ctx.fillRect(xx, yE, lw, A.B - yE); }
        if (lw > 15) for (i = 0; i <= nv; i++){ var E3 = 100 * Math.pow(q, i); if (A.B - A.Y(E3) > 17 && (i || lw > 24)) D.T(ctx, D.fx(E3, 0), A.X(i), A.Y(E3) + 10, {s:lw > 24 ? 14 : 12.2, w:800, c:"#ffffff"}); } });
      D.line(ctx, [[A.L, A.Y(50)], [A.R, A.Y(50)]], D.MUT, 1.3, [4, 4]); if (n50 <= nv && (!on || t > 23)){ D.raw(ctx, function(){ D.disc(ctx, A.X(n50), A.Y(50), 5, "#ffffff"); }); D.disc(ctx, A.X(n50), A.Y(50), 3.4, RG); if (n50 >= N * 0.3){ var tx = "moitié : " + n50 + " tours", tw = D.tagW(ctx, tx, 14); D.tag(ctx, tx, D.clamp(A.X(n50), A.L + tw / 2 + 4, A.R - tw / 2), A.Y(50) - 18, {s:14, c:RG}); } }
      V.end();
      var m = on && (t < 9.8 || t >= 19.6 && t < 23.1), m10 = on && t < 16.6 || m; ro.set(0, m ? "?" : J(100 * q)); ro.set(1, m10 ? "?" : J(100 * Math.pow(q, 10))); ro.set(2, m10 ? "?" : n50 + (n50 > 1 ? " tours" : " tour")); ro.set(3, m10 ? "?" : n1 + " tours");
      nt(on && m10 ? "100 J partent dans la machine. L'énergie totale se conserve, mais la part encore utilisable diminue." : "Facteur par tour : " + D.fx(a, 2) + " × " + D.fx(b, 2) + (p > 0 ? " × " + D.fx(1 - p, 2) : "") + D.sg(q, 4) + D.nz(q, 4) + " < 1. Pour tourner indéfiniment, il faudrait un facteur d'au moins 1 : impossible, car chaque rendement est inférieur à 1.", "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag){ tau += dt; var Nn = G.n || 20, K = Nn / 20, fin; if (tau >= 0){ L = Math.min(Nn, L + dt * (0.22 + 0.11 * tau) * K); if (L >= Nn - 1e-9){ G.fin = (G.fin || 0) + dt; if (G.fin > 4) repart(); } else G.fin = 0; } }
      ang += dt * 7 * Math.sqrt(Math.pow(qt(), Math.max(0, L))); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c06-perpetuel> */
})();
