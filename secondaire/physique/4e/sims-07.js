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
/* Physique 4e · chapitre 7 · Lumière : sources, ombres et éclipses */
(function(){
var D2R = Math.PI / 180;

/* <v8 p4-c07-ombre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : source, objet et écran de profil, l'écran vu de face, et la source vue d'un point de l'écran ; une couleur par grandeur */
var M = D.M, H = 620;
SFA.sim({
  id:"p4-c07-ombre", ch:"c07", tag:"Géométrie",
  titre:"Ombre et pénombre : source ponctuelle ou étendue",
  resume:"Une source minuscule donne une ombre au bord net. Une source étendue donne une ombre entourée d'une pénombre : de là, on ne voit qu'une partie de la source.",
  but:"Glisse l'objet et l'écran le long du banc, tire le haut de la source pour changer sa taille. Déplace le point P sur l'écran : en bas à droite, tu vois la source comme si ton œil était en P.",
  aRetenir:"La lumière se propage en ligne droite dans un milieu homogène. Source ponctuelle : ombre nette de largeur h·D/d₁. Source étendue : ombre (aucune lumière) entourée d'une pénombre (une partie de la source est visible). Largeur de l'ombre : (h·D − s·d₂)/d₁.",
  piege:"Plus l'écran est loin de l'objet, plus la pénombre devient large et floue. Si la source est plus grande que l'objet, l'ombre nette rétrécit quand l'écran s'éloigne et peut même disparaître (cas des éclipses annulaires) ; si la source est plus petite que l'objet, l'ombre grandit.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, drag = null, v = {a:80, b:80, h:20, s:0}, yP = 20;
    var d1 = k.slider("Distance source – objet d₁", 40, 150, 10, 80, "cm", stop), d2 = k.slider("Distance objet – écran d₂", 20, 150, 10, 80, "cm", stop), h = k.slider("Taille de l'objet h", 5, 40, 5, 20, "cm", stop), s = k.slider("Taille de la source s (0 = ponctuelle)", 0, 40, 5, 10, "cm", stop);
    var demo = D.demo(k, function(){ d1.set(80); h.set(20); drive(0); }), ro = k.readouts(["Largeur de l'ombre", "Largeur ombre + pénombre", "Rapport D/d₁"]), nt = D.note(k);
    function stop(){ demo.stop(); lire(); } function lire(){ v = {a:+d1.value, b:+d2.value, h:+h.value, s:+s.value, ok:true}; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ v = {a:80, h:20, s:va(t, [[0.1, 0], [1.5, 10], [2.9, 0], [8.3, 0], [10.0, 10]]), b:va(t, [[14.9, 80], [16.9, 120]])}; v.ok = t > 2.9 && t < 8.3 || t >= 10 && t < 14.9 || t >= 16.9; yP = va(t, [[3.4, 27], [5.4, 27], [6.4, 12], [7.6, 12], [8.3, 20], [14.9, 20], [16.9, 25]]); s.set(Math.round(v.s / 5) * 5); d2.set(Math.round(v.b / 10) * 10); }
    var TI = [[0, "Ombre nette ou floue : pourquoi ?", null],
      [3.2, [["Source minuscule : "], ["ombre nette", "RO"]], ["la lumière va tout droit : 40 cm d'ombre", "la lumière va tout droit"]],
      [8.2, "On agrandit la source", null],
      [10.2, [["Ombre de "], ["30 cm", "RO"], [", bord flou"]], ["autour, 10 cm de pénombre : on y voit un bout de la source", "10 cm de pénombre tout autour"]],
      [14.8, "On éloigne l'écran", null],
      [17.0, "Pénombre plus large : 15 cm", ["écran plus loin : le bord est encore plus flou"]],
      [20.0, [["Grande source : "], ["bord flou", "RO"]], ["petite source : bord net ; écran loin : bord plus flou", "petite source : bord net"]]];
    /* part visible de la source depuis un point à la hauteur y de l'écran : disque caché par un disque */
    function aire(d, r, R){ if (d >= r + R) return 0; if (d <= Math.abs(R - r)) return Math.PI * Math.min(r, R) * Math.min(r, R); var a = Math.acos((d * d + r * r - R * R) / (2 * d * r)), b = Math.acos((d * d + R * R - r * r) / (2 * d * R)); return r * r * (a - Math.sin(2 * a) / 2) + R * R * (b - Math.sin(2 * b) / 2); }
    function part(y, q){ var DD = q.a + q.b, R = q.h / 2 * DD / q.b, d = Math.abs(y) * q.a / q.b, r = q.s / 2; return r < 0.05 ? (d >= R ? 1 : 0) : D.clamp(1 - aire(d, r, R) / (Math.PI * r * r), 0, 1); }
    /* ---- gestes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), b = null, bd = 28; if (!G.ob) return; [["o", G.ob], ["e", G.ec], ["s", G.so], ["p", G.pp], ["p", G.pf]].forEach(function(z){ var d = Math.hypot(p.x - z[1][0], p.y - z[1][1]); if (d < bd){ bd = d; b = z[0]; } }); var f = G.face; if (!b && p.x > f[0] && p.x < f[2] && p.y > f[1] && p.y < f[3]) b = "p";
      if (type === "move"){ c.cv.style.cursor = b === "o" || b === "e" ? "ew-resize" : b ? "ns-resize" : "default"; return; } if (type === "down" && b){ stop(); drag = b; if (b === "p") G.pv = p.y > G.y0f ? "f" : "p"; } if (type === "up") drag = null;
      if (drag && type !== "up"){ var x = (p.x - G.X0) / G.sx; if (drag === "o") d1.set(D.clamp(Math.round(x / 10) * 10, 40, 150)); if (drag === "e") d2.set(D.clamp(Math.round((x - v.a) / 10) * 10, 20, 150)); if (drag === "s") s.set(D.clamp(Math.round((G.cy - 14 - p.y) * 2 / G.sy / 5) * 5, 0, 40)); if (drag === "p") yP = D.clamp(G.pv === "f" ? (G.yf - p.y) / G.sf : (G.cy - p.y) / G.sy, -G.ym, G.ym); lire(); render(); } });
    function f1(z){ return D.nz(z, 1); }
    /* ombre dessinée sur l'écran, centre (0, 0), px = pixels par cm */
    function tache(ctx, px, ym){ var g = ctx.createRadialGradient(0, 0, 0, 0, 0, ym * px * 1.5), i, n = 60, dk = D.dk(ctx); for (i = 0; i <= n; i++) g.addColorStop(i / n, D.mix(dk ? "#04070d" : "#262c36", dk ? "#ffe9b8" : "#fff1cc", part(i / n * ym * 1.5, v))); ctx.fillStyle = g; }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, hd = D.titre(t, TI), mob = W < 420, a = v.a, DD = v.a + v.b, pen = (v.h * DD + v.s * v.b) / a, umb = (v.h * DD - v.s * v.b) / a, pt = v.s < 0.05, xst = v.s > v.h ? v.s * a / (v.s - v.h) : 1e9, pe = (pen - Math.max(0, umb)) / 2, sg = function(z){ return D.sg(z, 1); }, nul = umb <= 0.001;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, hd[1], hd[2], D.u(t, hd[0], hd[0] + 0.3)); else if (nul) M.head(ctx, W, [["Plus d'ombre totale", "RO"]], ["l'ombre se referme à " + f1(xst) + " cm de la source, avant l'écran", "elle se referme avant l'écran"]); else M.head(ctx, W, pt ? [["Ombre nette : "], [f1(pen) + " cm", "RO"]] : [["Ombre : "], [f1(umb) + " cm", "RO"]], pt ? "source ponctuelle : pas de pénombre" : ["entourée de " + f1(pe) + " cm de pénombre", "pénombre : " + f1(pe) + " cm autour"]);
      /* ---- la formule (calcul écrit seulement quand rien ne bouge) ---- */
      var hh = ["*h*", "BL"], F = pt ? {f:[[hh, " · ", ["*D*", "VE"]], [["*d*_{1}", "VE"]]]} : {f:[[hh, " · ", ["*D*", "VE"], " − ", ["*s*", "OR"], " · ", ["*d*_{2}", "VE"]], [["*d*_{1}", "VE"]]]}, E = [["ombre", "RO"], " = ", F]; if (v.ok && !nul) E.push([sg(umb) + f1(umb) + " cm", "RO"]); else if (v.ok && nul) E.push([" → aucune", "RO"]); M.eq(ctx, E, W / 2, 110, {s:mob ? 29 : 33, mx:W - 36});
      /* ---- vue de profil ---- */
      var cy = G.cy = 268, hm = 102, ym = G.ym = Math.max(66, pen * 1.08) / 2, sy = G.sy = hm / ym, X0 = G.X0 = mob ? 34 : 46, sx = G.sx = (W - X0 - (mob ? 96 : 104)) / Math.max(200, DD), X = function(x){ return X0 + x * sx; }, Y = function(y){ return cy - y * sy; }, xo = X(a), xe = X(DD), k0 = 0.20, yb = cy + hm + 12, kk = function(x0, y0, y1, x){ return y0 + (y1 - y0) * (x - x0) / (xo - x0); };
      M.sol(ctx, 14, W - 14, yb, "EN");
      M.zone(ctx, function(x){ x.moveTo(X0, Y(v.s / 2)); x.lineTo(xe, Y(ym)); x.lineTo(xe, Y(-ym)); x.lineTo(X0, Y(-v.s / 2)); x.closePath(); }, "#f0b429", D.dk(ctx) ? 0.16 : 0.20);
      M.zone(ctx, function(x){ x.moveTo(xo, Y(v.h / 2)); x.lineTo(xe, Y(pen / 2)); x.lineTo(xe, Y(-pen / 2)); x.lineTo(xo, Y(-v.h / 2)); x.closePath(); }, D.dk(ctx) ? "=#000000" : "EN", D.dk(ctx) ? 0.45 : 0.16);
      M.zone(ctx, function(x){ x.moveTo(xo, Y(v.h / 2)); if (nul) x.lineTo(X(Math.min(xst, DD)), cy); else { x.lineTo(xe, Y(umb / 2)); x.lineTo(xe, Y(-umb / 2)); } x.lineTo(xo, Y(-v.h / 2)); x.closePath(); }, D.dk(ctx) ? "=#000000" : "EN", D.dk(ctx) ? 0.75 : 0.42);
      /* écran en perspective, avec son ombre */
      var ex = hm * k0; M.line(ctx, [[xe, yb], [xe, cy + hm - 6]], "EN", 2); D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.moveTo(xe - ex, cy - hm + 9); ctx.lineTo(xe + ex, cy - hm - 9); ctx.lineTo(xe + ex, cy + hm - 9); ctx.lineTo(xe - ex, cy + hm + 9); ctx.closePath(); ctx.save(); ctx.clip(); ctx.translate(xe, cy); ctx.transform(k0, -9 / hm, 0, 1, 0, 0); tache(ctx, sy, ym); ctx.fillRect(-hm * 1.4, -hm * 1.4, hm * 2.8, hm * 2.8); ctx.restore(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore(); });
      /* rayons limites et lumière qui avance */
      var R = []; (pt ? [0] : [v.s / 2, -v.s / 2]).forEach(function(y0){ [v.h / 2, -v.h / 2].forEach(function(y1){ var y2 = kk(0, y0, y1, 0); y2 = y0 + (y1 - y0) * DD / a; R.push([y0, y2, DD]); M.line(ctx, [[X0, Y(y0)], [xe, Y(y2)]], "OR", 1.4); }); }); R.push([0, 0, a]); R.forEach(function(r, j){ for (var i = 0; i < 4; i++){ var u = (T0 * 0.22 + i / 4 + j * 0.07) % 1, z = u * DD; if (z > r[2] - 3) continue; D.raw(ctx, function(){ D.disc(ctx, X(z), Y(r[0] + (r[1] - r[0]) * u), 2.6, M.col(ctx, "OR")); }); } });
      /* objet : disque opaque sur son pied */
      function disque(x, r, col, al){ D.raw(ctx, function(){ ctx.beginPath(); ctx.ellipse(x, cy, Math.max(2.5, r * k0), Math.max(2.5, r), 0, 0, 6.2832); ctx.fillStyle = al; ctx.fill(); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = 2; ctx.stroke(); }); }
      function pied(x, y0){ M.line(ctx, [[x, y0], [x, yb]], "EN", 2); M.line(ctx, [[x - 12, yb - 1.5], [x + 12, yb - 1.5]], "EN", 4); }
      pied(xo, Y(-v.h / 2)); disque(xo, v.h / 2 * sy, "BL", M.pale(ctx, "BL", 0.35).slice(1));
      /* source : disque lumineux */
      var rs = v.s / 2 * sy; pied(X0, Y(-v.s / 2) + (pt ? 4 : 0)); for (var i = 0; i < 9; i++){ var an = Math.PI * 0.5 + Math.PI * (i + 0.5) / 9, q0 = 9, q1 = 17 + 2.5 * Math.sin(T0 * 4 + i); M.line(ctx, [[X0 + Math.cos(an) * (rs * k0 + q0), cy + Math.sin(an) * (rs + q0)], [X0 + Math.cos(an) * (rs * k0 + q1), cy + Math.sin(an) * (rs + q1)]], "OR", 1.5); } disque(X0, rs, "OR", D.dk(ctx) ? "#ffd98a" : "#ffe08a");
      /* noms et cotes */
      M.T(ctx, pt ? "source" : "source *s*", X0 - (mob ? 20 : 30), 166, {s:16, c:"OR"}); M.T(ctx, "objet *h*", Math.min(xo, xe - ex - 32), Math.min(Y(v.h / 2) - 15, 236), {s:16, c:"BL", a:"center"}); M.T(ctx, "écran", xe + ex + 8, cy - hm + 2, {s:16});
      if (!nul){ var xc = xe + ex + 12; if (umb * sy > 16){ M.fl(ctx, xc, cy, xc, Y(umb / 2), "RO", 1.3, 7); M.fl(ctx, xc, cy, xc, Y(-umb / 2), "RO", 1.3, 7); } if (v.ok) M.T(ctx, f1(umb) + " cm", xc + 7, cy, {s:mob ? 14.5 : 16, c:"RO"}); }
      function cote(x0, x1, y, n, z){ var tx = n + " = " + f1(z) + " cm", w = M.w(ctx, tx, 15); M.cote(ctx, x0, y, x1, y, w + 34 < x1 - x0 ? tx : n, "VE", 15); } var zz = v.ok; cote(X0, xo, yb + 21, "*d*_{1}", a); if (xe - xo < 44){ M.fl(ctx, xo + 1, yb + 21, xe, yb + 21, "VE", 1.2, 6); M.T(ctx, "*d*_{2}" + (zz ? " = " + f1(v.b) + " cm" : ""), xe + 10, yb + 21, {s:15, c:"VE"}); } else if (zz) cote(xo, xe, yb + 21, "*d*_{2}", v.b); else M.cote(ctx, xo, yb + 21, xe, yb + 21, "*d*_{2}", "VE", 15); if (zz) cote(X0, xe, yb + 42, "*D*", DD); else M.cote(ctx, X0, yb + 42, xe, yb + 42, "*D*", "VE", 15);
      /* ---- en bas : l'écran vu de face, et la source vue de P ---- */
      var yf = G.yf = 516, hf = 46, lf = Math.min(74, W / 4 - 12), x1 = W * 0.26, x2 = W * 0.74, sf = G.sf = hf / ym, vis = part(yP, v); G.y0f = 450; G.face = [x1 - lf, yf - hf, x1 + lf, yf + hf]; yP = D.clamp(yP, -ym, ym);
      M.T(ctx, "l'écran, vu de face", x1, yf - hf - 13, {s:15, st:"i", c:"GR", a:"center"}); M.T(ctx, mob ? "la source, vue de *P*" : "la source, vue du point *P*", x2, yf - hf - 13, {s:15, st:"i", c:"GR", a:"center"});
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(x1 - lf, yf - hf, 2 * lf, 2 * hf); ctx.save(); ctx.clip(); ctx.translate(x1, yf); tache(ctx, sf, ym); ctx.fillRect(-lf, -hf, 2 * lf, 2 * hf); ctx.restore(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(x2 - lf, yf - hf, 2 * lf, 2 * hf); ctx.save(); ctx.clip(); ctx.fillStyle = D.dk(ctx) ? "#0a1322" : "#eef1f5"; ctx.fillRect(x2 - lf, yf - hf, 2 * lf, 2 * hf); var rS = pt ? 4 : 25, ech = pt ? 25 / 5 : rS / (v.s / 2), yo = yf + (yP * a / v.b) * ech, Ro = v.h / 2 * DD / v.b * ech; ctx.fillStyle = D.rgba("#f0b429", 0.25); ctx.beginPath(); ctx.arc(x2, yf, rS + 9 + Math.sin(T0 * 4), 0, 6.2832); ctx.fill(); ctx.fillStyle = D.dk(ctx) ? "#ffd98a" : "#ffe08a"; ctx.strokeStyle = M.col(ctx, "OR"); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x2, yf, rS, 0, 6.2832); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(x2, yo, Ro, 0, 6.2832); ctx.fillStyle = M.pale(ctx, "BL", 0.35).slice(1); ctx.fill(); ctx.strokeStyle = M.col(ctx, "BL"); ctx.stroke(); ctx.restore(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.5; ctx.strokeRect(x2 - lf, yf - hf, 2 * lf, 2 * hf); ctx.restore(); });
      var zone = vis > 0.995 ? "pleine lumière" : vis < 0.005 ? "ombre" : "pénombre"; M.T(ctx, "*P* : " + zone, x1, yf + hf + 15, {s:16, a:"center"}); M.T(ctx, pt ? (vis ? "visible" : "cachée") : vis > 0.995 ? "entièrement visible" : vis < 0.005 ? "entièrement cachée" : D.fx(Math.round(vis * 100), 0) + " % visible", x2, yf + hf + 15, {s:16, c:"OR", a:"center"});
      /* point P, des deux côtés */
      var pf = G.pf = [x1, yf - yP * sf], pp = G.pp = [xe, Y(yP)]; if (on){ M.pt(ctx, pf[0], pf[1], "VE", 5.5); M.pt(ctx, pp[0], pp[1], "VE", 5); } else { M.poi(ctx, pf[0], pf[1], "VE", 7, T0); M.pt(ctx, pp[0], pp[1], "VE", 5); } var ly = D.clamp(pf[1], yf - hf + 11, yf + hf - 11); D.raw(ctx, function(){ D.disc(ctx, pf[0] + 19, ly, 9.5, D.dk(ctx) ? "#101a2b" : "#ffffff"); }); M.T(ctx, "*P*", pf[0] + 19, ly - 0.5, {s:16, c:"VE", a:"center"});
      /* poignées */
      G.ob = [xo, yb - 2]; G.ec = [xe, yb - 2]; G.so = [X0, cy - rs - 14]; if (!on){ M.poi(ctx, xo, yb - 2, "BL", 7.5); M.poi(ctx, xe, yb - 2, "EN", 7.5); M.poi(ctx, X0, G.so[1], "OR", 6.5); }
      M.leg(ctx, W, H - 17, mob ? [["*h* : objet", "BL"], ["*s* : source", "OR"], ["*d*, *D* : distances", "VE"]] : [["*h* : taille de l'objet", "BL"], ["*s* : taille de la source", "OR"], ["*d*_{1}, *d*_{2}, *D* : distances", "VE"]], mob ? 13.5 : 15); V.end();
      ro.set(0, !v.ok ? "…" : nul ? "aucune ombre totale" : f1(umb) + " cm"); ro.set(1, v.ok ? f1(pen) + " cm" : "…"); ro.set(2, v.ok ? D.nz(DD / a, 2) : "…");
      nt("Les échelles horizontale et verticale du dessin sont différentes. " + (pt ? "Source ponctuelle : de chaque point de l'écran, on la voit ou on ne la voit pas." : nul ? "Aucun point de l'écran n'est dans l'ombre totale : c'est le cas d'une éclipse annulaire." : "Dans la pénombre, on voit une partie de la source seulement.")); }
    k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c07-ombre> */

/* <v8 p4-c07-eclairement> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : chambre noire, une petite lampe, trois cadres ; les mêmes grains de lumière traversent 1, 4 puis 9 carreaux */
var Q = D.Q, H = 620;
SFA.sim({
  id:"p4-c07-eclairement", ch:"c07", tag:"Loi en 1/d²",
  titre:"Éclairement : pourquoi 1/d² ?",
  resume:"Deux fois plus loin, la même lumière couvre quatre fois plus de surface : chaque carreau en reçoit quatre fois moins.",
  but:"Glisse le luxmètre le long de la règle, ou le point sur la courbe, et choisis l'intensité de la lampe. Compare les cadres placés à d, 2d et 3d : la même lumière se répartit sur 1, 4 et 9 carreaux. Glisse dans le vide pour tourner la maquette.",
  aRetenir:"L'éclairement E (en lux) d'une petite source d'intensité I à la distance d est E = I/d² (surface perpendiculaire aux rayons). Distance × 2 : surface × 4, éclairement ÷ 4. Distance × 3 : éclairement ÷ 9.",
  piege:"L'éclairement ne diminue pas proportionnellement à la distance (1/d) mais au carré (1/d²). Ce modèle vaut pour une source quasi ponctuelle et une surface perpendiculaire aux rayons.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 23.6, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), v = {x:1, r:1, n:1, tr:1, k:1}, LGV = 3.3, LG = 3.3;
    var I = k.slider("Intensité de la source", 10, 300, 10, 100, "cd", stop), d = k.slider("Distance du luxmètre", 0.5, 4, 0.1, 1, "m", stop);
    var demo = D.demo(k, function(){ I.set(100); orb.remet(); LGV = LG = 3.3; drive(0); }), ro = k.readouts(["Éclairement à d", "Éclairement à 2d", "Rapport E(d)/E(2d)"]), nt = D.note(k);
    function stop(){ demo.stop(); lire(); } function lire(){ var x = +d.value; v = {x:x, r:x, n:3, tr:4, k:1, libre:true}; if (x > 3.05 || 2 * x > 3.05 && 2 * x <= 4.001 || 3 * x > 3.05 && 3 * x <= 4.001) LGV = 4.2; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ; x = luxmètre, n = nombre de cadres laissés en place ---- */
    /* sous la question, la lampe s'allume : k = part de la lumière, fr = distance atteinte par les premiers grains */
    function drive(t){ var x = va(t, [[6.7, 1], [8.6, 2], [12.6, 2], [14.5, 3]]); v = {x:x, r:1, n:x >= 2.999 ? 3 : x >= 1.999 ? 2 : 1, tr:x, q:t < 3.2, k:D.ease(D.u(t, 0.5, 1)), fr:t < 2 ? D.u(t, 0.6, 1.8) : 9}; d.set(Math.round(x * 10) / 10); }
    var OC = "#b35c00", TI = [[0, ["2 fois plus loin,", "2 fois moins de lumière ?"]],
      [3.2, [["À 1 m : "], ["100 lux", OC]], ["toute la lumière sur 1 carreau"]],
      [6.7, "On recule à 2 m", null],
      [8.6, [["À 2 m : "], ["25 lux", OC]], ["la même lumière sur 4 carreaux"]],
      [12.6, "On recule à 3 m", null],
      [14.5, [["À 3 m : "], ["11 lux", OC]], ["la même lumière sur 9 carreaux"]],
      [18.6, [["2 fois plus loin : "], ["4 fois moins", "#c8372d"]], ["3 fois plus loin : 9 fois moins"]]];
    /* question de départ en grand, sur deux lignes */
    function question(ctx, W, L){ D.raw(ctx, function(){ var s = W < 420 ? 27 : 31, f = function(){ ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; return Math.max(ctx.measureText(L[0]).width, ctx.measureText(L[1]).width); }; ctx.save(); while (f() > W - 32) s -= 0.5; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = D.dk(ctx) ? "#ffffff" : "#10305c"; ctx.fillText(L[0], W / 2, 28); ctx.fillText(L[1], W / 2, 62); ctx.restore(); }); }
    /* ---- gestes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), A = G.A, b = null; if (!A) return; if (Math.hypot(p.x - G.lx[0], p.y - G.lx[1]) < 34 || Math.hypot(p.x - G.cp[0], p.y - G.cp[1]) < 20) b = "l"; else if (p.x > A.L - 8 && p.x < A.R + 10 && p.y > A.T - 12 && p.y < A.B + 24) b = "g"; if (orb.geste(type, p, b || p.y > 404)) return;
      if (type === "move"){ c.cv.style.cursor = b ? "ew-resize" : p.y < 404 ? "grab" : "default"; return; } if (type === "down" && b){ stop(); drag = b; } if (type === "up") drag = null;
      if (drag && type !== "up"){ var x = drag === "g" ? A.ix(p.x) : (G.Y.inv(p.x, p.y, drag === "l" ? G.lc : 0)[0] - A0) / KA; d.set(D.clamp(Math.round(x * 10) / 10, 0.5, 4)); lire(); } });
    /* ---- maquette : 1 m = KA unités ; un cadre placé à x m a pour demi-côté 0,12·x ---- */
    /* la salle s'arrête à LG mètres : 3,3 m, et 4,2 m dès que l'élève place un cadre plus loin */
    var A0 = -0.9, KA = 0.5, CZ = 0.56, HT = 0.135, LU = "#ffd34d", AG = A0 - 0.2, HM = 0.26, AD, B0, B1, RB, PTS;
    function salle(){ var q = (LG - 3.3) / 0.9; AD = A0 + KA * LG + 0.04; B0 = -0.46 - 0.13 * q; RB = 0.585 + 0.13 * q; B1 = RB + 0.20; PTS = [[AG, B0, -0.2], [AD, B0, -0.2], [AD, B1, -0.2], [AG, B1, -0.2], [AG - 0.06, B0 - 0.06, HM + 0.04], [AD, B0, HM + 0.04], [AG - 0.06, B1, HM + 0.04], [AD - 0.14, B0, 1.02], [AD - 0.14, -B0, 1.02]]; }
    function bb(x){ return Math.max(0.40, HT * x + 0.05); }
    function ax(x){ return A0 + KA * x; } function E(x){ return I.value / (x * x); } function lux(e){ return D.fx(e, e < 99.95 && Math.abs(e - Math.round(e)) > 0.04 ? 1 : 0); }
    function carre(x, y0, y1, z0, z1){ var a = ax(x), h = HT * x; return [[a, -h + 2 * h * y0, CZ - h + 2 * h * z0], [a, -h + 2 * h * y1, CZ - h + 2 * h * z0], [a, -h + 2 * h * y1, CZ - h + 2 * h * z1], [a, -h + 2 * h * y0, CZ - h + 2 * h * z1]]; }
    function ligne(ctx, Y, L, col, w){ D.line(ctx, L.map(function(p){ return Y.I(p[0], p[1], p[2]); }), col, w); }
    /* cadre quadrillé : chaque carreau a la taille du premier cadre */
    function cadre(ctx, Y, x, al){ var dk = D.dk(ctx), n = x / v.r, F = carre(x, 0, 1, 0, 1), i, a = 0.14 + 0.8 * Math.min(1, Math.sqrt(E(x) / 150)); ctx.save(); ctx.globalAlpha *= al; [[0, 1]].forEach(function(s){ ligne(ctx, Y, [[ax(x), -HT * x, 0], [ax(x), -HT * x, CZ - HT * x]], "#aebbd0", 2); ligne(ctx, Y, [[ax(x), HT * x, 0], [ax(x), HT * x, CZ - HT * x]], "#aebbd0", 2); });
      Y.poly(ctx, F, dk ? "#101c33" : "#26324a", 0.5); if (v.k < 1 || v.fr < x){ Y.poly(ctx, F, "#8b97ab", 0.35 * (1 - D.u(v.fr == null ? 9 : v.fr, x - 0.05, x))); a *= v.k * D.u(v.fr == null ? 9 : v.fr, x - 0.05, x); } Y.poly(ctx, F, LU, a); for (i = 1; i < n - 0.03; i++){ ligne(ctx, Y, [carre(x, i / n, i / n, 0, 1)[0], carre(x, i / n, i / n, 0, 1)[2]], "#fff6d6", 1.6); ligne(ctx, Y, [carre(x, 0, 1, i / n, i / n)[0], carre(x, 0, 1, i / n, i / n)[1]], "#fff6d6", 1.6); } ligne(ctx, Y, F.concat([F[0]]), "#ffffff", 2.6); ctx.restore(); }
    function grains(ctx, Y, x0, x1){ var i, j, q, m = 6, N = 11; ctx.fillStyle = "#fff0b3"; for (q = 0; q < N; q++){ var x = ((q / N + T0 * 0.09) % 1) * 4.0; if (x < Math.max(0.14, x0) || x >= x1 || x > (v.fr == null ? 9 : v.fr)) continue; var a = ax(x), h = HT * x, R = D.clamp(Y.S * 0.0115, 0.9, 1.4) * (0.75 + 0.15 * x); for (i = 0; i < m; i++) for (j = 0; j < m; j++){ var p = Y.I(a, h * (2 * (i + 0.5) / m - 1), CZ + h * (2 * (j + 0.5) / m - 1)); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, 6.2832); ctx.fill(); } } }
    function lampe(ctx, Y){ var p = Y.I(A0, 0, CZ), f = 0.55 + 0.45 * Math.sqrt(I.value / 300), R = Y.S * 0.34 * f * (1 + 0.03 * Math.sin(T0 * 5)); Y.cyl(ctx, A0, 0, 0, 0.11, 0.03, "#8fa0b8"); Y.tige(ctx, [A0, 0, 0.03], [A0, 0, CZ - 0.07], 0.03, "#aebbd0"); Y.cyl(ctx, A0, 0, CZ - 0.11, 0.035, 0.06, "#5a6b85"); ctx.save(); ctx.globalAlpha *= v.k; ctx.fillStyle = D.rad(ctx, p[0], p[1], 0, R, [[0, "rgba(255,226,130,.95)"], [0.3, "rgba(255,212,90,.45)"], [1, "rgba(255,212,90,0)"]]); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, 6.2832); ctx.fill(); ctx.restore(); D.disc(ctx, p[0], p[1], Y.S * 0.055, D.mix("#aeb9c9", "#fff8dc", v.k)); ctx.strokeStyle = D.mix("#8291a8", "#ffc933", v.k); ctx.lineWidth = 1.5; ctx.stroke(); }
    /* le capteur est sous le bord du cadre, au bout d'un câble ; le boîtier jaune est posé à côté : aucun carreau n'est caché */
    function capteur(ctx, Y, x){ var a = ax(x), z1 = CZ - HT * x - 0.045; if (z1 > 0.04) Y.tige(ctx, [a, 0, 0], [a, 0, z1], 0.018, "#dfe6ef"); Y.cyl(ctx, a, 0, 0, 0.05, 0.012, "#8fa0b8"); Y.cyl(ctx, a, 0, Math.max(0.012, z1), 0.036, 0.03, "#f4f7fb"); var P = [], i; for (i = 0; i <= 14; i++) P.push([a + 0.035 * Math.sin(i / 14 * 6.2832), bb(x) * i / 14, 0.012]); ligne(ctx, Y, P, "#f2b632", 1.8); }
    function luxmetre(ctx, Y, x){ var a = ax(x), w = 0.34, h = 0.18, b = bb(x), e = 0.10; Y.poly(ctx, [[a - w / 2 + 0.03, b + 0.02, 0.002], [a + w / 2 + 0.05, b + 0.02, 0.002], [a + w / 2 + 0.05, b + e + 0.03, 0.002], [a - w / 2 + 0.03, b + e + 0.03, 0.002]], "#0b1424", 0.35); Y.boite(ctx, a - w / 2, b, 0, w, e, h, ["#ffdf7a", "#f2b632", "#d99a1c"]); Y.plan(ctx, [a - w / 2, b + e + 0.0005, h], [w, 0, 0], [0, 0, -h], function(z){ z.fillStyle = "#14251d"; z.fillRect(0.07, 0.13, 0.86, 0.74); z.scale(1 / 60, 1 / 32); var tl = E(x) < 9.95 ? D.fx(E(x), 1) : String(Math.round(E(x))); z.font = "800 " + (tl.length > 3 ? 21 : 26) + "px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillStyle = "#a6f0c0"; z.fillText(v.q ? "?" : tl, 30, 17); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), mob = W < 420, x = v.x, e = E(x), n2 = Math.round(x / v.r), F = [], i;
      Q.fond(ctx, c.W, c.H); if (on && !h[0]) question(ctx, W, h[1]); else if (on) Q.head(ctx, W, h[1], h[2], 0.4 + 0.6 * D.u(t, h[0], h[0] + 0.25)); else Q.head(ctx, W, [["À " + D.nz(x, 1) + " m : "], [lux(e) + " lux", OC]], x * 2 <= 4.001 ? ["à " + D.nz(2 * x, 1) + " m : " + lux(E(2 * x)) + " lux, quatre fois moins"] : ["à " + D.nz(2 * x, 1) + " m, on en aurait quatre fois moins"]);
      salle(); var LA = AD - AG, LB = B1 - B0, HO = (LA + LB) / 2 + HM + 0.17, sc = Math.min((W - 14) / (0.866 * (LA + LB) + 0.1), 302 / HO), Y = G.Y = Q.cadre(sc, W / 2 - 0.866 * sc * (AG + AD - B0 - B1) / 2, 100 + (302 - sc * HO) * 0.5 + sc * (HM + 0.03 - (AG + B0) / 2), dk, orb, PTS, W, 82, 402), sol = dk ? "#223047" : "#3d4c66", bd = v.libre ? x * 1 : 1;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d" + LG.toFixed(3) + sc.toFixed(1), function(z){ Y.socle(z, AG, AD, B0, B1, {sol:dk ? "#3b4d6a" : "#40506b", ep:0.13}); Y.murs(z, AG, AD, B0, B1, HM, {cA:dk ? "#1a2740" : "#2e3b53", cB:dk ? "#152036" : "#26324a", plinthe:dk ? ["#2c4468", "#223655"] : ["#54678a", "#465876"]});
          Y.poly(z, [[A0 - 0.07, RB, 0], [AD - 0.02, RB, 0], [AD - 0.02, RB + 0.185, 0], [A0 - 0.07, RB + 0.185, 0]], dk ? "#aebbd0" : "#f4f7fa"); for (var m = 0; m <= Math.round(LG * 10) - 1; m++){ var a = ax(m / 10), g = m % 10 === 0, lo = g ? 0.065 : m % 5 ? 0.025 : 0.045; Y.poly(z, [[a - 0.004, RB, 0], [a + 0.004, RB, 0], [a + 0.004, RB + lo, 0], [a - 0.004, RB + lo, 0]], "#22304a"); if (g) Y.plan(z, [a, RB + 0.125, 0], [1, 0, 0], [0, 1, 0], function(w){ w.scale(0.01, 0.01); w.font = "800 11.5px Mulish, system-ui, sans-serif"; w.textAlign = m ? "center" : "left"; w.textBaseline = "middle"; w.fillStyle = "#10305c"; w.fillText(m / 10 + " m", m ? 0 : -4, 0); }); } });
        /* lueur au sol */
        Y.plan(ctx, [A0, 0, 0.002], [1, 0, 0], [0, 1, 0], function(z){ z.globalAlpha *= v.k; var g = z.createRadialGradient(0, 0, 0, 0, 0, 0.9); g.addColorStop(0, "rgba(255,214,100,.34)"); g.addColorStop(1, "rgba(255,214,100,0)"); z.fillStyle = g; z.fillRect(-0.2, B0, 1.1, RB - B0); });
        lampe(ctx, Y);
        /* cadres et faisceau, du plus loin au plus proche de l'élève */
        for (i = 1; i <= v.n; i++) if (v.r * i <= 4.001) F.push(v.r * i); if (!v.libre && F.indexOf(x) < 0 && Math.abs(F[F.length - 1] - x) > 0.01) F.push(x); F.sort(function(p, q){ return p - q; });
        var deb = 0, fin = F[F.length - 1], ap = Y.I(A0, 0, CZ), cn = carre(fin, 0, 1, 0, 1).map(function(p){ return Y.I(p[0], p[1], p[2]); }); [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(function(z){ ctx.beginPath(); ctx.moveTo(ap[0], ap[1]); ctx.lineTo(cn[z[0]][0], cn[z[0]][1]); ctx.lineTo(cn[z[1]][0], cn[z[1]][1]); ctx.closePath(); ctx.fillStyle = "rgba(255,211,77," + 0.11 * v.k + ")"; ctx.fill(); }); cn.forEach(function(p){ D.line(ctx, [ap, p], "rgba(255,222,120," + 0.75 * v.k + ")", 1.2); });
        Y.trie(ctx, F.map(function(f){ var d0 = deb; deb = f; return [ax(f), 0, function(){ if (Math.abs(f - x) < 0.011) capteur(ctx, Y, x); grains(ctx, Y, d0, f); cadre(ctx, Y, f, 1); }]; }).concat([[ax(x), bb(x) + 0.05, function(){ luxmetre(ctx, Y, x); }]]));
      });
      /* étiquette du luxmètre, puis des autres cadres */
      var P = function(f){ return Y.I(ax(f), 0, CZ + HT * f); }, pr = [], sz = mob ? 14 : 15.5; F.slice().sort(function(p, q){ return Math.abs(p - x) - Math.abs(q - x); }).forEach(function(f){ var q = P(f), m = Math.abs(f - x) < 0.011, L = m ? [[v.q ? "? lx" : lux(e) + " lx", OC, sz + 1.5]] : [[lux(E(f)) + " lx", "#4b5b73", sz - 1]], dy = 27; if (!m && (pr.some(function(z){ return Math.abs(z[0] - q[0]) < (mob ? 60 : 66) && Math.abs(z[1] - q[1]) < 29; }) || !v.libre && !on)) return; pr.push(q); Q.tag(ctx, q[0], q[1] - dy, L, q[0], q[1] - 3, W); });
      var lb = Y.I(ax(x), bb(x) + 0.10, 0.09); G.lx = lb; G.lc = 0.09; if (!on) D.raw(ctx, function(){ var u = (T0 * 0.8) % 1; ctx.strokeStyle = "rgba(255,255,255," + 0.9 * (1 - u) + ")"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(lb[0], lb[1], Y.S * 0.19 + 9 * u, 0, 6.2832); ctx.stroke(); }); if (!SFA.studio) orb.conseil(ctx, mob ? 92 : 98, 390, T0);
      /* ---- carte : formule et courbe ---- */
      var y0 = 408, x0 = 14, w0 = W - 28, bx = x0 + 16, bw = w0 - 32, ii = +I.value, st = v.q; Q.carte(ctx, x0, y0, w0, H - y0 - 12); var ok = !on || Math.abs(x - Math.round(x)) < 0.001;
      D.eq(ctx, [["E", OC], " = ", {f:[["I"], [["d²", D.BLUE]]]}].concat(ok && !st ? [" = ", {f:[[D.fx(ii, 0)], [[(D.nz(x, 1)) + "²", D.BLUE]]]}, [D.sg(e, e < 99.95 ? 1 : 0) + lux(e) + " lx", OC]] : []), W / 2, y0 + 33, {s:mob ? 18 : 20, a:"center", mx:bw});
      var ds = x < 0.995 ? 0.5 : x < 1.995 || !v.libre ? 1 : x < 3.95 ? 2 : 4, ym = ii / (ds * ds) * 1.16, pas = D.nice(ym / 3.2), yt = []; for (i = 0; i * pas <= ym * 1.001; i++) yt.push([i * pas, D.nz(i * pas, 1)]);
      var A = G.A = D.plot(ctx, {L:bx + 36, R:bx + bw - 10, T:y0 + 76, B:H - 46, x0:0, x1:4.15, y0:0, y1:ym, xt:[0, 1, 2, 3, 4].map(function(z){ return [z, z + ""]; }), yt:yt}); D.T(ctx, "éclairement E (lx)", bx, A.T - 14, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "distance d (m)", A.R, A.B + 24, {s:14, w:700, c:D.MUT, a:"right"});
      var K = [], u, um = Math.sqrt(ii / ym), uM = v.libre ? 4 : Math.max(um, st ? um : x); for (u = um; u < uM; u += 0.02) K.push([A.X(u), A.Y(ii / (u * u))]); K.push([A.X(uM), A.Y(ii / (uM * uM))]); if (!st) D.line(ctx, K, "#e08a1e", 3.2);
      var le = -99; F.forEach(function(f){ if (st) return; var m = Math.abs(f - x) < 0.011, X = A.X(f), yy = A.Y(E(f)); if (yy < A.T - 4) return; D.line(ctx, [[X, A.B], [X, yy]], m ? OC : D.MUT, 1.3, [4, 4]); if (!m) D.dot(ctx, X, yy, D.MUT, 5); if (!m || on && ok){ var s0 = lux(E(f)), s1 = s0 + (f > v.r * 1.01 ? "  (÷ " + Math.round(f / v.r * f / v.r) + ")" : ""), pl = A.X(f + v.r) - X - 4; if (F.indexOf(f) < F.length - 1 && D.tw(ctx, s1, 14, 800) > pl) s1 = s0; if (D.tw(ctx, s1, 14, 800) > pl && F.indexOf(f) < F.length - 1) return; var wl = D.tw(ctx, s1, 14, 800), de = X + 10 + wl > bx + bw + 6, xg = de ? bx + bw + 4 - wl : X + 10; if (xg < le + 8){ s1 = s0; wl = D.tw(ctx, s1, 14, 800); xg = Math.min(X + 10, bx + bw + 4 - wl); de = xg < X + 10; if (xg < le + 8) return; } le = xg + wl; D.T(ctx, s1, de ? bx + bw + 4 : X + 10, yy - (de ? 18 : 13), {s:14, w:800, c:m ? OC : D.MUT, a:de ? "right" : "left", halo:true}); } });
      var cx = A.X(x), cy = A.Y(e); G.cp = [cx, cy]; if (!st){ if (!on) D.appel(ctx, cx, cy, 9, OC, T0); D.dot(ctx, cx, cy, OC, 7.5); } else D.T(ctx, "?", (A.L + A.R) / 2, (A.T + A.B) / 2, {s:30, w:800, c:D.MUT});
      V.end();
      ro.set(0, st ? "?" : lux(e) + " lx"); ro.set(1, st ? "?" : lux(E(2 * x)) + " lx" + (2 * x > 4.001 ? " (à " + D.nz(2 * x, 1) + " m, hors maquette)" : "")); ro.set(2, st ? "?" : "4");
      nt("Repères : pleine lune ≈ 0,3 lx ; rue éclairée ≈ 10 lx ; lecture confortable ≈ 500 lx ; plein soleil ≈ 100 000 lx."); }
    k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); LG += (LGV - LG) * Math.min(1, dt * 5); if (Math.abs(LGV - LG) < 0.004) LG = LGV; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c07-eclairement> */

/* <v8 p4-c07-eclipses> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un planétaire de table ; l'anneau penché de la Lune tourne au fil des mois, les ombres sont des cônes, la carte montre la vue depuis la Terre et l'année entière */
var Q = D.Q, H = 620;
SFA.sim({
  id:"p4-c07-eclipses", ch:"c07", tag:"Astronomie",
  titre:"Éclipses : pourquoi pas tous les mois ?",
  resume:"L'orbite de la Lune est penchée : presque chaque mois, la Lune passe au-dessus ou en dessous de l'alignement, et les ombres manquent leur cible.",
  but:"Glisse la Lune vers le haut ou vers le bas et regarde si les ombres atteignent leur cible. Dans la carte du bas, clique sur une nouvelle lune ou une pleine lune de l'année pour la voir en grand et compte les vraies éclipses. Glisse dans le vide pour tourner la maquette.",
  aRetenir:"Éclipse de Soleil : Lune entre Soleil et Terre (nouvelle lune). Éclipse de Lune : Terre entre Soleil et Lune (pleine lune). L'orbite de la Lune est inclinée d'environ 5° sur l'orbite de la Terre : la plupart du temps, la Lune passe trop haut ou trop bas, donc pas d'éclipse chaque mois.",
  piege:"Toutes les nouvelles lunes ne donnent pas d'éclipse de Soleil, et toutes les pleines lunes ne donnent pas d'éclipse de Lune. L'ombre de la Lune est aussi bien plus petite que la Terre : au plus quelques centaines de km de large sur le sol.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27.5, T0 = 0, G = {}, drag = false, orb = Q.orbite(c), DR = Math.PI / 180, ZM = 5.4, TH = 1.55, RT = 0.135, KZ = 0.080, RO = 1.35, RL = 0.08, RV = 1.47, sel = -1, plat = false, v = null;
    var typ = k.seg("Phase", [["pl", "Pleine lune"], ["nl", "Nouvelle lune"]], "pl", function(){ stop(); sel = -1; lire(); }), z = k.slider("Hauteur de la Lune au-dessus du plan", -6, 6, 0.1, 0.3, "R<sub>T</sub>", function(){ stop(); sel = -1; plat = false; lire(); }), u0 = k.slider("Orientation de l'orbite lunaire au 1er janvier", 0, 350, 10, 40, "°", function(){ stop(); plat = false; if (sel >= 0) z.set(Math.round(zAt(sel) * 10) / 10); lire(); });
    k.button("Orbite sans inclinaison (z = 0)", function(){ stop(); sel = -1; plat = true; z.set(0); lire(); });
    var demo = D.demo(k, function(){ u0.set(40); sel = -1; plat = false; orb.remet(); drive(0); }), ro = k.readouts(["Latitude de la Lune", "Résultat", "Éclipses dans l'année (24 passages)"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    /* i = numéro de l'alignement (pair : nouvelle lune, impair : pleine lune), un tous les 14,765 jours ; u = position sur l'orbite, comptée depuis le plan */
    function uAt(i){ return u0.value + 360 * (i * 14.765) / 27.2122; } function zAt(i){ return plat ? 0 : ZM * Math.sin(uAt(i) * DR); }
    function lire(){ var pl = typ.value === "pl", Z = +z.value, f = pl ? 180 : 0, am = plat ? 0 : Math.max(ZM, Math.abs(Z)), u = sel >= 0 ? uAt(sel) : am ? Math.asin(Z / am) / DR : 0; v = {f:f, Z:Z, am:am, ps:u - f, al:true, pl:pl, n:24}; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ var i = va(t, [[0, 0.25], [3.3, 1], [7.1, 1], [9.2, 2], [12.7, 2], [17.1, 9]]), r = Math.round(i), al = Math.abs(i - r) < 0.003, u = uAt(i); v = {f:180 * i, Z:ZM * Math.sin(u * DR), am:ZM, ps:u - 180 * i, al:al, pl:r % 2 === 1, n:t >= 21.6 ? 24 : al ? r + 1 : Math.floor(i) + 1, i:i}; if (al){ sel = r; typ.set(v.pl ? "pl" : "nl"); z.set(Math.round(v.Z * 10) / 10); } }
    var RG = "#c8372d", TI = [[0, ["Pourquoi pas d'éclipse", "tous les mois ?"]],
      [3.3, [["Pleine lune : "], ["pas d'éclipse", RG]], ["elle passe sous l'ombre de la Terre"]],
      [7.1, "Deux semaines plus tard", null],
      [9.2, [["Nouvelle lune : "], ["pas d'éclipse", RG]], ["son ombre passe au-dessus de la Terre"]],
      [12.7, "Les mois passent…", null],
      [17.1, [["Cette fois : "], ["éclipse totale de Lune", "#0f7a5c"]], ["elle passe pile dans l'ombre de la Terre", "elle passe dans l'ombre de la Terre"]],
      [21.6, "Son orbite est penchée de 5°", ["24 passages dans l'année, 4 éclipses seulement", "24 passages dans l'année, 4 éclipses"]]];
    /* question de départ en grand, sur deux lignes */
    function question(ctx, W, L){ D.raw(ctx, function(){ var s = W < 420 ? 27 : 31, f = function(){ ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; return Math.max(ctx.measureText(L[0]).width, ctx.measureText(L[1]).width); }; ctx.save(); while (f() > W - 32) s -= 0.5; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = D.dk(ctx) ? "#ffffff" : "#10305c"; ctx.fillText(L[0], W / 2, 28); ctx.fillText(L[1], W / 2, 62); ctx.restore(); }); }
    function res(Z, pl){ var a = Math.abs(Z); return pl ? a + 0.2725 <= 0.72 ? "éclipse totale de Lune" : a < 0.72 + 0.2725 ? "éclipse partielle de Lune" : a < TH ? "éclipse de Lune par la pénombre" : "pas d'éclipse" : a <= 1 ? "éclipse centrale de Soleil" : a < TH ? "éclipse partielle de Soleil" : "pas d'éclipse"; }
    /* ---- gestes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), A = G.A, m = A && v.al && Math.hypot(p.x - G.ml[0], p.y - G.ml[1]) < 30, f = A && p.x > A.L - 10 && p.x < A.R + 10 && p.y > A.T - 12 && p.y < A.B + 20; if (!A || orb.geste(type, p, m || p.y > 404)) return;
      if (type === "move"){ c.cv.style.cursor = m ? "ns-resize" : f ? "pointer" : p.y < 404 ? "grab" : "default"; return; }
      if (type === "down" && f){ var b = -1, bd = 1e9, i; for (i = 0; i < 24; i++){ var q = Math.hypot((A.x(i) - p.x) * 2, A.y(zAt(i)) - p.y); if (q < bd){ bd = q; b = i; } } stop(); sel = b; typ.set(b % 2 ? "pl" : "nl"); z.set(Math.round(zAt(b) * 10) / 10); lire(); return; }
      if (type === "down" && m){ stop(); lire(); drag = true; } if (type === "up") drag = false; if (drag && type === "drag"){ sel = -1; plat = false; var Y = G.Y; z.set(D.clamp(Math.round((Y.I(0, v.pl ? -RO : RO, 0)[1] - p.y) / (KZ * Y.vz) * 10) / 10, -6, 6)); lire(); } });
    /* ---- dessin en volume ---- */
    function anneau(Y, b, c0, r, n){ var L = [], i; for (i = 0; i < n; i++) L.push(Y.I(r * Math.cos(6.2832 * i / n), b, c0 + r * Math.sin(6.2832 * i / n))); return L; }
    function enveloppe(P){ P = P.slice().sort(function(p, q){ return p[0] - q[0] || p[1] - q[1]; }); function moitie(R){ var h = []; R.forEach(function(p){ while (h.length > 1){ var a = h[h.length - 2], b = h[h.length - 1]; if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) <= 0) h.pop(); else break; } h.push(p); }); h.pop(); return h; } return moitie(P).concat(moitie(P.slice().reverse())); }
    /* cône de lumière ou d'ombre, d'axe parallèle aux rayons : de (b0, rayon r0) à (b1, rayon r1), à la hauteur h */
    function cone(ctx, Y, b0, r0, b1, r1, h, col, al){ var P = enveloppe(anneau(Y, b0, h, r0, 28).concat(anneau(Y, b1, h, Math.max(0.001, r1), 28))); ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = col; ctx.beginPath(); P.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.closePath(); ctx.fill(); ctx.restore(); }
    /* astre éclairé par le Soleil (qui est du côté b > 0) */
    function astre(ctx, Y, a, b, h, r, col, dessus, ombre, doux){ var p = Y.I(a, b, h), R = r * Y.S * 1.2247, o = Y.I(0, 0, 0), l = Y.I(0, 1, 0), lx = (l[0] - o[0]) / (Y.S * 1.2247), ly = (l[1] - o[1]) / (Y.S * 1.2247); ctx.save(); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, 6.2832); ctx.fillStyle = col; ctx.fill(); ctx.save(); ctx.clip(); if (dessus) dessus(p, R); ctx.fillStyle = D.rad(ctx, p[0] + lx * R * 0.55, p[1] + ly * R * 0.55, 0, R * 1.62, [[0, "rgba(255,255,255,.42)"], [0.28, "rgba(255,255,255,0)"], [0.55, "rgba(8,18,40,.18)"], [0.82, "rgba(8,18,40,.72)"], [1, "rgba(8,18,40,.85)"]]); if (doux) ctx.globalAlpha *= 0.3; ctx.fillRect(p[0] - R, p[1] - R, 2 * R, 2 * R); if (ombre) ombre(p, R); ctx.restore(); ctx.restore(); return p; }
    function terre(ctx, p, R){ ctx.fillStyle = "#58b27c"; [[0.0, -0.35, 0.34, 0.24], [0.22, 0.2, 0.2, 0.36], [0.95, -0.2, 0.42, 0.3], [1.1, 0.35, 0.2, 0.2], [1.55, -0.42, 0.26, 0.16], [1.72, 0.3, 0.18, 0.28]].forEach(function(q){ for (var j = -1; j < 2; j++){ var x = ((q[0] + T0 * 0.05) % 2.2) * 1.0 - 1.1 + j * 2.2; if (Math.abs(x) > 1.4) continue; ctx.beginPath(); ctx.ellipse(p[0] + x * R, p[1] + q[1] * R, q[2] * R * Math.max(0.25, Math.sqrt(Math.max(0, 1.1 - x * x * 0.6))), q[3] * R, 0.3, 0, 6.2832); ctx.fill(); } }); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.beginPath(); ctx.ellipse(p[0], p[1] - R * 0.98, R * 0.42, R * 0.15, 0, 0, 6.2832); ctx.fill(); }
    /* la Lune vue de la Terre : f = angle depuis la nouvelle lune */
    var MER = [[-0.30, -0.35, 0.28], [0.25, -0.22, 0.22], [0.10, 0.25, 0.28], [-0.38, 0.18, 0.18], [0.48, 0.10, 0.13], [-0.05, -0.44, 0.13]];
    function lune(ctx, x, y, R, f){ f = ((f % 360) + 360) % 360; var w = f <= 180, kk = Math.cos((w ? f : 360 - f) * DR), s = w ? 1 : -1; ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 6.2832); ctx.fillStyle = "#33405a"; ctx.fill(); ctx.clip(); ctx.beginPath(); ctx.arc(x, y, R, -Math.PI / 2, Math.PI / 2, s < 0); ctx.ellipse(x, y, Math.abs(kk) * R, R, 0, Math.PI / 2, -Math.PI / 2, (kk > 0) === (s > 0)); ctx.closePath(); ctx.fillStyle = "#f2ecda"; ctx.fill(); ctx.clip(); MER.forEach(function(q){ D.disc(ctx, x + q[0] * R, y + q[1] * R, q[2] * R, "rgba(140,136,124,.42)"); }); ctx.restore(); }
    function vueTerre(ctx, x, y, R, Z){ var a = Math.abs(Z), i; ctx.save(); ctx.beginPath(); D.rr(ctx, x - R * 1.28, y - R * 1.28, R * 2.56, R * 2.56, 12); ctx.clip(); ctx.fillStyle = "#0c1730"; ctx.fillRect(x - R * 2, y - R * 2, R * 4, R * 4); for (i = 0; i < 16; i++) D.disc(ctx, x - R * 1.28 + ((i * 47) % 100) / 100 * R * 2.56, y - R * 1.28 + ((i * 71) % 100) / 100 * R * 2.56, 0.8, "rgba(255,255,255,.55)");
      if (!v.al) lune(ctx, x, y, R, v.f); else if (v.pl){ lune(ctx, x, y, R, 180); var px = R / 0.2725; ctx.beginPath(); ctx.arc(x, y, R + 0.5, 0, 6.2832); ctx.save(); ctx.clip(); D.disc(ctx, x, y + Z * px, 1.28 * px, "rgba(40,30,40,.28)"); D.disc(ctx, x, y + Z * px, 0.72 * px, "rgba(128,42,18,.80)"); ctx.restore(); }
      else { ctx.fillStyle = D.rad(ctx, x, y, R * 0.9, R * 1.9, [[0, "rgba(255,214,90,.9)"], [1, "rgba(255,214,90,0)"]]); ctx.fillRect(x - R * 2, y - R * 2, R * 4, R * 4); D.disc(ctx, x, y, R * 0.94, "#ffd34d"); var of = a <= 1 ? 0 : Math.min(4, (a - 1) / 0.55 * 1.94) * R; if (of < 2 * R) D.disc(ctx, x, y + of * (Z < 0 ? 1 : -1), R * 0.97, "#111b33"); }
      ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), mob = W < 420, Z = v.Z, a = Math.abs(Z), rz = res(Z, v.pl), ec = a < TH, i, n = 0, omb = v.al && v.pl ? a + 0.2725 <= 0.72 ? 1 : a < 0.9925 ? 0.5 : a < TH ? 0.18 : 0 : 0; for (i = 0; i < 24; i++) if (Math.abs(zAt(i)) < TH) n++;
      Q.fond(ctx, c.W, c.H); var ou = a < 0.05 ? "exactement dans le plan" : D.fx(a, 1) + " R_{T} " + (Z > 0 ? "au-dessus du plan" : "sous le plan");
      if (on && !h[0]) question(ctx, W, h[1]); else if (on) Q.head(ctx, W, h[1], h[2], 0.4 + 0.6 * D.u(t, h[0], h[0] + 0.25)); else Q.head(ctx, W, [[v.pl ? "Pleine lune : " : "Nouvelle lune : "], [ec ? rz.replace(" de Lune", "").replace(" de Soleil", "") : "pas d'éclipse", ec ? "#0f7a5c" : RG]], ec ? v.pl ? omb === 1 ? ["la Lune est tout entière dans l'ombre de la Terre", "toute la Lune est dans l'ombre"] : omb === 0.5 ? ["une partie de la Lune traverse l'ombre de la Terre", "une partie est dans l'ombre"] : ["elle traverse seulement la pénombre et pâlit à peine", "dans la pénombre : elle pâlit à peine"] : a <= 1 ? ["totale ou annulaire, selon la distance de la Lune"] : ["seule la pénombre de la Lune touche la Terre"] : [v.pl ? "la Lune passe " + (Z > 0 ? "au-dessus" : "en dessous") + " de l'ombre de la Terre" : "l'ombre de la Lune passe " + (Z > 0 ? "au-dessus" : "en dessous") + " de la Terre", "la Lune passe trop " + (Z > 0 ? "haut" : "bas")]);
      var SS = Math.min(W / 3.86, 114), pts = [[0, 2.15, 0.30], [0, 2.2, -0.30], [0.45, 0.45, -0.8], [-0.45, 0.45, -0.8], [0, RO, -0.75], [0, RO, 0.75], [0, -RO, 0.75], [0, -1.80, 0.12], [0, -1.80, -0.12], [RO, 0, 0.75], [-RO, 0, 0.75], [RV, 0, 0], [-RV, 0, 0]], Y = G.Y = Q.cadre(SS, W * 0.52, mob ? 242 : 249, dk, orb, pts, W, 84, 404), SUN = 1.87, I3 = Y.I;
      function pos(f){ var r = f * DR; return [RO * Math.sin(r), RO * Math.cos(r), v.am * KZ * Math.sin((f + v.ps) * DR)]; }
      var ml = pos(v.f); ml[2] = Z * KZ; var mp = G.ml = I3(ml[0], ml[1], ml[2]);
      Q.scene(ctx, function(){
        /* socle en bois, colonne et bras de laiton */
        var la = dk ? "#9a7a3a" : "#d2a545"; Y.disque(ctx, 0.08, 0.08, -0.80, 0.50, dk ? "#000814" : "#1c426e", 0.22); Y.cyl(ctx, 0, 0, -0.78, 0.44, 0.07, dk ? "#5b3d26" : "#9a6a42", {haut:dk ? "#70503a" : "#b98558"}); Y.cyl(ctx, 0, 0, -0.71, 0.09, 0.05, la); Y.tige(ctx, [0, 0, -0.68], [0, 0, -RT], 0.045, la); Y.tige(ctx, [0, 0, -0.40], [0, SUN, -0.40], 0.035, la); Y.tige(ctx, [0, SUN, -0.40], [0, SUN, -0.25], 0.035, la); var q = I3(0, 0, -0.40); D.disc(ctx, q[0], q[1], Y.S * 0.045, la);
        /* anneau de la Lune : morceaux sous le plan, puis derrière la Terre, puis devant */
        var seg = [[], [], []], f; for (f = 0; f < 360; f += 4){ var A = pos(f), B = pos(f + 4); seg[A[2] + B[2] < -0.001 ? 0 : Y.prof(A[0], A[1]) < 0 ? 1 : 2].push([A, B]); } function arc(L){ L.forEach(function(s){ D.line(ctx, [I3(s[0][0], s[0][1], s[0][2]), I3(s[1][0], s[1][1], s[1][2])], dk ? "#cfe0f6" : "#4c6a92", 2.6); }); }
        function mLune(){ cote(); astre(ctx, Y, ml[0], ml[1], ml[2], RL, omb ? D.mix("#e9e4d6", "#c65a30", omb) : "#e9e4d6", function(p, R){ MER.forEach(function(m){ D.disc(ctx, p[0] + m[0] * R, p[1] + m[1] * R, m[2] * R, "rgba(120,116,106,.35)"); }); }, null, omb === 1); }
        function cote(){ if (!v.al || a < 1.6) return; var o = I3(ml[0], ml[1], 0); D.line(ctx, [o, mp], RG, 2, [4, 3]); D.disc(ctx, o[0], o[1], 3, RG); }
        function ombreLune(){ var s = Math.abs(ml[0]) < 0.35 && ml[1] > 0 ? 1 : 0.5, L = (RO - (a < 1 && v.al && !v.pl ? RT * Math.sqrt(1 - a * a) * 0.98 : 0)) * (s < 1 ? 0.5 : 1); cone(ctx, Y, ml[1], RL, ml[1] - L - (a < 1 ? 0 : 0.15), RL * 1.0, ml[2], "#10203c", 0.16 * s); cone(ctx, Y, ml[1], RL * 0.98, ml[1] - L, 0.002, ml[2], "#10203c", 0.55 * s); }
        function oL(){ ctx.save(); var d = I3(ml[0], 0, 0), e = I3(0, 0, 0); ctx.translate(d[0] - e[0], d[1] - e[1]); ombreLune(); ctx.restore(); }
        arc(seg[0]); var bas = Z < -1.5; if (bas){ if (ml[1] > 0) oL(); mLune(); }
        /* plan de l'orbite de la Terre : plaque de verre */
        Y.disque(ctx, 0, 0, 0, RV, dk ? "#5f9be0" : "#3f86d6", dk ? 0.20 : 0.20); Y.plan(ctx, [0, 0, 0], [1, 0, 0], [0, 1, 0], function(x){ x.strokeStyle = dk ? "rgba(190,215,250,.7)" : "rgba(255,255,255,.95)"; x.lineWidth = 0.022; x.beginPath(); x.arc(0, 0, RV, 0, 6.2832); x.stroke(); });
        /* lumière du Soleil, jusqu'à la Terre */
        cone(ctx, Y, SUN, 0.24, 0, RT, 0, "#ffc933", dk ? 0.22 : 0.34); for (i = 0; i < 15; i++){ var w = (T0 * 0.16 + i * 0.3819) % 1, k0 = (i % 3 - 1) * 0.11, g = I3(k0 * 0.8, D.lerp(SUN - 0.3, RT * 0.8, w), k0 * 0.3); D.disc(ctx, g[0], g[1], 2.3, "rgba(240,150,20," + 0.9 * Math.sin(Math.PI * w) + ")"); }
        /* ombre et pénombre de la Terre, du côté opposé au Soleil */
        cone(ctx, Y, 0, RT, -RO - 0.30, 1.30 * KZ, 0, "#10203c", 0.16); cone(ctx, Y, 0, RT, -RO - 0.30, RT + (0.74 * KZ - RT) * (RO + 0.30) / RO, 0, "#0b1730", 0.58);
        arc(seg[1]); var dv = Y.prof(ml[0], ml[1]) > 0; if (!bas && !dv) mLune();
        astre(ctx, Y, 0, 0, 0, RT, "#3b86d8", function(p, R){ terre(ctx, p, R); }, function(p, R){ if (v.al && !v.pl && a < TH){ var q = I3(0, a < 1 ? RT * Math.sqrt(1 - a * a) : 0, D.clamp(Z, -1, 1) * RT); D.disc(ctx, q[0], q[1], R * 0.46, "rgba(8,18,40,.45)"); if (a < 1) D.disc(ctx, q[0], q[1], R * 0.15, "#050b1a"); } });
        arc(seg[2]); if (!bas && dv){ if (ml[1] > 0) oL(); mLune(); }
        /* Soleil : globe lumineux */
        var s = I3(0, SUN, 0), R = Y.S * 0.27 * 1.2247 * 0.82; ctx.fillStyle = D.rad(ctx, s[0], s[1], R * 0.7, R * 1.7, [[0, "rgba(255,205,70,.75)"], [1, "rgba(255,205,70,0)"]]); ctx.beginPath(); ctx.arc(s[0], s[1], R * 1.7, 0, 6.2832); ctx.fill(); ctx.fillStyle = D.rad(ctx, s[0] - R * 0.25, s[1] - R * 0.3, 0, R * 1.3, [[0, "#fff6cf"], [0.5, "#ffd34d"], [1, "#f2a41c"]]); ctx.beginPath(); ctx.arc(s[0], s[1], R, 0, 6.2832); ctx.fill(); G.so = [s[0], s[1], R]; });
      /* noms */
      var hl = dk ? "#101a2b" : "rgba(226,239,251,.95)", nc = dk ? "#dbe7f8" : "#10305c", te = I3(0, 0, 0), T = function(tx, x, y, s, col, al){ D.raw(ctx, function(){ D.T(ctx, tx, x, y, {s:s, w:800, c:col, a:al || "center", halo:hl, hw:3.5}); }); };
      T("Soleil", G.so[0], G.so[1] + G.so[2] + 13, 14.5, nc); T("Terre", te[0] - 4, te[1] - RT * Y.S * 1.2247 - 11, 14.5, nc);
      if (v.al && a >= 1.6){ var o = I3(ml[0], ml[1], 0), my = (o[1] + mp[1]) / 2, gau = mp[0] > W - 92; if (!on) T(D.fx(a, 1) + " R_{T}", mp[0] + (gau ? -9 : 9), a < 3 ? o[1] - (o[1] - mp[1]) * 0.12 : my, 15, dk ? "#ff9c92" : RG, gau ? "right" : "left"); }
      if (!on && v.al) D.appel(ctx, mp[0], mp[1], RL * Y.S * 1.25 + 4, "#1a5fa8", T0);
      if (v.al){ var rl = RL * Y.S * 1.25 + 3, TG = [[v.pl ? "pleine lune" : "nouvelle lune", "#10305c", mob ? 14 : 15]], cot = mp[1] < 134 ? -1 : !v.pl && Z < -0.05 ? 1 : 0, ht = v.pl && Z < -1.5 ? 1 : -1; if (cot) Q.tag(ctx, mp[0] + cot * 78, mp[1] + (cot > 0 ? Z < -4 ? -14 : 10 : 0), TG, mp[0] + cot * rl, mp[1], W); else Q.tag(ctx, mp[0], mp[1] + ht * 36, TG, mp[0], mp[1] + ht * rl, W); }
      if (!SFA.studio) orb.conseil(ctx, mob ? 168 : W * 0.525, 393, T0); if (v.am){ var lx = Math.max(86, Y.CX - 0.95 * Y.S), hy = 1e9, by = 0; for (i = 0; i < 360; i += 4){ var pi = pos(i), ie = I3(pi[0], pi[1], pi[2]); if (Math.abs(ie[0] - lx) < 76){ hy = Math.min(hy, ie[1]); by = Math.max(by, ie[1]); } } if (hy < 1e9) T("inclinaison exagérée", lx, v.al && Math.abs(mp[0] - lx) < 150 && mp[1] - hy < 40 ? by + 21 : Math.max(84, hy - 20), 14, dk ? "#b9cdea" : "#2c5d96"); }
      /* ---- la photo, seulement quand il y a une éclipse : vue depuis la Terre, en bas à droite de la maquette ---- */
      if (v.al && ec){ var Ri = mob ? 27 : 31, xi = W - 14 - Ri * 1.28, yi = 404 - 24 - Ri * 1.28, leg = v.pl ? omb === 1 ? "Lune rouge" : omb === 0.5 ? "entamée" : "pâlie" : a <= 1 ? "Soleil caché" : "entamé"; D.raw(ctx, function(){ D.rr(ctx, xi - Ri * 1.28 - 3, yi - Ri * 1.28 - 3, Ri * 2.56 + 6, Ri * 2.56 + 27, 12); ctx.fillStyle = dk ? "#1b2c47" : "#ffffff"; ctx.fill(); vueTerre(ctx, xi, yi, Ri, Z); D.fit(ctx, leg, xi, yi + Ri * 1.28 + 12, Ri * 2.56 + 2, {s:14, w:800, c:dk ? "#ffffff" : D.INK}); }); }
      /* ---- carte : l'année, un point par pleine ou nouvelle lune ---- */
      var y0 = 412, x0 = 14, w0 = W - 28, ch = H - y0 - 12; Q.carte(ctx, x0, y0, w0, ch);
      var xl = x0 + 84, xr = x0 + w0 - 14, yt = y0 + 40, yb = H - 42, AX = G.A = {L:xl, R:xr, T:yt, B:yb}; AX.x = function(j){ return xl + (j * 14.765 + 7) / 358 * (xr - xl); }; AX.y = function(s){ return (yt + yb) / 2 - s / 6.2 * (yb - yt) / 2; };
      D.fit(ctx, ["La Lune à chaque pleine lune et nouvelle lune de l'année", "La Lune à chaque pleine et nouvelle lune", "À chaque pleine et nouvelle lune"], W / 2, y0 + 20, w0 - 28, {s:15, w:800, c:D.INK});
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(60,190,140,.20)" : "rgba(15,122,92,.14)"; ctx.fillRect(xl, AX.y(TH), xr - xl, AX.y(-TH) - AX.y(TH)); }); D.line(ctx, [[xl, AX.y(0)], [xr, AX.y(0)]], D.MUT, 1.2); [["trop haut", 4, D.MUT], ["éclipse", 0, D.GREEN], ["trop bas", -4, D.MUT]].forEach(function(s){ D.T(ctx, s[0], xl - 9, AX.y(s[1]), {s:14, w:s[1] ? 700 : 800, c:s[2], a:"right"}); });
      "JFMAMJJASOND".split("").forEach(function(m, j){ D.T(ctx, m, xl + (j + 0.5) / 12 * (xr - xl), yb + 14, {s:14, w:700, c:D.MUT}); });
      for (i = 0; i < 24; i++){ if (i >= v.n) break; var zi = zAt(i), ok = Math.abs(zi) < TH, r = mob ? 3.6 : 4.6, X = AX.x(i), yy = AX.y(zi); if (ok) r += 1.2; (function(X, yy, r, ok, i){ D.raw(ctx, function(){ var co = ok ? dk ? "#4fd3a3" : "#0f7a5c" : dk ? "#9db0cc" : "#7c8ba1"; D.disc(ctx, X, yy, r, co); if (i === sel && v.al){ ctx.strokeStyle = dk ? "#ff8a80" : RG; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(X, yy, r + 4.5, 0, 6.2832); ctx.stroke(); } }); })(X, yy, r, ok, i); }
      V.end();
      ro.set(0, v.al ? D.fx(Math.asin(D.clamp(Z / 60.3, -1, 1)) / DR, 1) + " °" : "…"); ro.set(1, v.al ? rz.charAt(0).toUpperCase() + rz.slice(1) : "…"); ro.set(2, on && t < 21.6 ? "?" : n + " éclipse" + (n > 1 ? "s" : ""));
      nt((plat ? "Sans inclinaison, chaque nouvelle lune et chaque pleine lune donnerait une éclipse. " : "") + "R<sub>T</sub> = rayon de la Terre. Maquette pas à l'échelle : distances très raccourcies, Terre et Lune agrandies, Soleil réduit, orbite trop penchée. L'année dessinée est un exemple."); }
    lire(); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c07-eclipses> */

/* <v8 p4-c07-phases> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma plat animé » : en haut la Lune en grand, telle qu'on la voit ; en bas le même instant vu d'en haut, avec la moitié éclairée et la moitié tournée vers la Terre */
var H = 620;
SFA.sim({
  id:"p4-c07-phases", ch:"c07", tag:"Astronomie",
  titre:"Les phases de la Lune",
  resume:"Le Soleil éclaire toujours une moitié de la Lune ; selon sa position, on voit une part plus ou moins grande de cette moitié.",
  but:"Glisse la Lune sur son orbite, ou fais glisser la grande Lune, et compare les deux vues : en haut ce qu'on voit depuis la Terre, en bas le même instant vu d'en haut. Clique sur une des huit petites phases pour y aller.",
  aRetenir:"Le Soleil éclaire toujours une moitié de la Lune. Les phases dépendent de l'angle Soleil–Terre–Lune : on voit de face la face éclairée à la pleine lune, de dos à la nouvelle lune. Le cycle dure environ 29,5 jours.",
  piege:"Les phases ne sont PAS dues à l'ombre de la Terre ! Cette ombre n'intervient que lors d'une éclipse de Lune. Sur ce schéma vu d'en haut, la Lune pleine semble tomber dans l'ombre, mais c'est un effet de la vue : l'orbite de la Lune est inclinée de 5° et, la plupart des mois, elle passe au-dessus ou en dessous de l'ombre (voir la simulation « Éclipses »).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27.5, T0 = 0, G = {}, drag = null, DR = Math.PI / 180, a = 30, joue = false, tex = null;
    var al = k.slider("Angle Soleil – Terre – Lune", 0, 360, 5, 60, "°", function(){ stop(); a = +al.value; }), sh = k.toggle("Montrer l'ombre de la Terre (vue d'en haut, non à l'échelle, inclinaison de 5° invisible)", false, function(){ stop(); });
    var PH = [[0, "Nouvelle lune"], [45, "Premier croissant"], [90, "Premier quartier"], [135, "Gibbeuse croissante"], [180, "Pleine lune"], [225, "Gibbeuse décroissante"], [270, "Dernier quartier"], [315, "Dernier croissant"]];
    k.button("▶ / ❚❚ Un mois en accéléré", function(){ if (demo.on){ stop(); joue = true; } else joue = !joue; }, true);
    var demo = D.demo(k, function(){ joue = false; sh.set(false); drive(0); }), ro = k.readouts(["Âge de la Lune (jours)", "Partie éclairée visible", "Phase"]), nt = D.note(k);
    function stop(){ demo.stop(); joue = false; } function pose(v){ a = ((v % 360) + 360) % 360; al.set(Math.round(a / 5) * 5); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], L[i][2] ? D.u(t, L[i - 1][0], L[i][0]) : D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ pose(va(t, [[0, 30], [3.2, 50, 1], [6.9, 90], [10, 90], [12.6, 180], [16, 180], [20.3, 360], [27.5, 750, 1]])); }
    var TI = [[0, "Pourquoi la Lune change de forme ?", "", 1],
      [3.2, "Une moitié est toujours éclairée", ["celle qui est tournée vers le Soleil"]],
      [7.0, [["Premier quartier : "], ["50 %", D.BLUE]], ["on voit autant de clair que de sombre"]],
      [10.0, "Elle avance : on en voit plus", ""],
      [12.7, [["Pleine lune : "], ["100 %", D.BLUE]], ["sa moitié éclairée est juste en face de nous"]],
      [16.0, "Puis on en voit de moins en moins", ""],
      [20.4, "Elle tourne : notre vue change", ["on voit plus ou moins sa moitié éclairée ; un tour : 29,5 jours", "on voit plus ou moins sa moitié éclairée"]]];
    function nom(z){ return z < 10 || z > 350 ? "Nouvelle lune" : z < 80 ? "Premier croissant" : z <= 100 ? "Premier quartier" : z < 170 ? "Gibbeuse croissante" : z <= 190 ? "Pleine lune" : z < 260 ? "Gibbeuse décroissante" : z <= 280 ? "Dernier quartier" : "Dernier croissant"; }
    /* ---- gestes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), b = null; if (!G.m) return; if (Math.hypot(p.x - G.m[0], p.y - G.m[1]) < 28) b = "m"; else if (Math.hypot(p.x - G.g[0], p.y - G.g[1]) < G.g[2] + 8) b = "g"; else PH.forEach(function(q, i){ if (Math.hypot(p.x - G.i[i][0], p.y - G.i[i][1]) < 19) b = i; });
      if (type === "move"){ c.cv.style.cursor = b === "m" ? "grab" : b === "g" ? "ew-resize" : b !== null ? "pointer" : "default"; return; }
      if (type === "down" && b !== null){ stop(); if (typeof b === "number") pose(PH[b][0]); else drag = [b, p.x, a]; } if (type === "up") drag = null;
      if (type === "drag" && drag) pose(drag[0] === "m" ? Math.round(Math.atan2(p.y - G.o[1], G.o[0] - p.x) / DR / 5) * 5 : Math.round((drag[2] + (drag[1] - p.x) * 0.75) / 5) * 5); });
    /* ---- la Lune vue de la Terre ---- */
    var MER = [[-0.34, -0.36, 0.27], [-0.14, -0.20, 0.20], [0.22, -0.30, 0.21], [0.36, -0.10, 0.20], [0.56, -0.20, 0.12], [-0.52, 0.02, 0.26], [-0.40, 0.28, 0.20], [-0.14, 0.34, 0.15], [0.44, 0.14, 0.15], [0.02, -0.72, 0.10]], CR = [[0.06, 0.70, 0.075], [-0.20, -0.02, 0.055], [-0.46, -0.10, 0.035], [0.30, 0.48, 0.05], [0.56, 0.44, 0.06], [-0.30, 0.66, 0.045], [0.10, 0.46, 0.035], [0.72, 0.12, 0.04], [0.14, -0.52, 0.03], [-0.62, -0.42, 0.035], [0.34, 0.74, 0.04]];
    function texture(){ var n = 420, t = document.createElement("canvas"), x = t.getContext("2d"); t.width = t.height = n; x.translate(n / 2, n / 2); x.scale(n / 2, n / 2); x.beginPath(); x.arc(0, 0, 1, 0, 6.2832); x.clip(); x.fillStyle = "#efe8d6"; x.fillRect(-1, -1, 2, 2);
      MER.forEach(function(q){ var g = x.createRadialGradient(q[0], q[1], q[2] * 0.3, q[0], q[1], q[2] * 1.15); g.addColorStop(0, "rgba(138,134,124,.62)"); g.addColorStop(0.75, "rgba(146,142,131,.46)"); g.addColorStop(1, "rgba(146,142,131,0)"); x.fillStyle = g; x.beginPath(); x.arc(q[0], q[1], q[2] * 1.15, 0, 6.2832); x.fill(); });
      for (var i = 0; i < 13; i++){ var an = i * 0.483 + 0.2, l = 0.3 + 0.28 * ((i * 7) % 5) / 5; x.strokeStyle = "rgba(255,252,240,.38)"; x.lineWidth = 0.014; x.beginPath(); x.moveTo(0.06 + Math.cos(an) * 0.09, 0.70 + Math.sin(an) * 0.09); x.lineTo(0.06 + Math.cos(an) * l, 0.70 + Math.sin(an) * l); x.stroke(); }
      CR.forEach(function(q){ x.fillStyle = "rgba(110,104,92,.55)"; x.beginPath(); x.arc(q[0], q[1], q[2], 0, 6.2832); x.fill(); x.fillStyle = "rgba(255,253,244,.85)"; x.beginPath(); x.arc(q[0] + q[2] * 0.2, q[1] + q[2] * 0.2, q[2] * 0.72, 0, 6.2832); x.fill(); });
      var g2 = x.createRadialGradient(0, 0, 0.55, 0, 0, 1); g2.addColorStop(0, "rgba(70,62,48,0)"); g2.addColorStop(1, "rgba(70,62,48,.30)"); x.fillStyle = g2; x.fillRect(-1, -1, 2, 2); return t; }
    function contour(ctx, x, y, R, f){ f = ((f % 360) + 360) % 360; var w = f <= 180, kk = Math.cos((w ? f : 360 - f) * DR), s = w ? 1 : -1; ctx.beginPath(); ctx.arc(x, y, R, -Math.PI / 2, Math.PI / 2, s < 0); ctx.ellipse(x, y, Math.abs(kk) * R, R, 0, Math.PI / 2, -Math.PI / 2, (kk > 0) === (s > 0)); ctx.closePath(); }
    function grande(ctx, x, y, R, f){ var i, n = 14; if (!tex) tex = texture(); D.disc(ctx, x, y, R, "#25314a"); ctx.save(); ctx.globalAlpha = 0.10; ctx.drawImage(tex, x - R, y - R, 2 * R, 2 * R); ctx.restore(); var g = f <= 180 ? f : 360 - f; for (i = 0; i < n; i++){ var ff = D.clamp(g - 7 + i, 0, 180); if (g < 3 || ff <= 0) continue; if (g > 177) ff = 180; ctx.save(); contour(ctx, x, y, R, f <= 180 ? ff : 360 - ff); ctx.clip(); ctx.globalAlpha = 1 / (i + 1); ctx.drawImage(tex, x - R, y - R, 2 * R, 2 * R); ctx.restore(); } }
    function petite(ctx, x, y, R, f){ D.disc(ctx, x, y, R, "#33415c"); if (f !== 0){ contour(ctx, x, y, R, f); ctx.fillStyle = "#f6efd9"; ctx.fill(); } ctx.strokeStyle = D.dk(ctx) ? "rgba(200,215,240,.5)" : "#33415c"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, R, 0, 6.2832); ctx.stroke(); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), mob = W < 420, ar = a * DR, fr = (1 - Math.cos(ar)) / 2, pc = Math.round(fr * 100), i, nm = nom(a), jr = a / 360 * 29.53;
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, [[nm + " : "], [pc + " %", D.BLUE]], pc === 0 ? ["sa moitié éclairée nous tourne le dos"] : pc === 100 ? ["sa moitié éclairée est juste en face de nous"] : ["part du disque qu'on voit éclairée, jour " + D.fx(jr, 1) + " sur 29,5", "part éclairée visible, jour " + D.fx(jr, 1)]);
      /* ---- en haut : le ciel vu de la Terre ---- */
      var y0 = 92, y1 = 322, mx = W / 2, my = 200, R = 88; G.g = [mx, my, R];
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 10, y0, W - 20, y1 - y0, 14); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y1, [[0, "#0a1228"], [0.7, "#1a2a52"], [1, "#2c4273"]]); ctx.fillRect(0, y0, W, y1 - y0);
        for (i = 0; i < 46; i++){ var sx = 10 + Math.abs(Math.sin(i * 127.1 + 3) * 437.5) % 1 * (W - 20), sy = y0 + 30 + Math.abs(Math.sin(i * 311.7 + 1) * 437.5) % 1 * 165; if (Math.hypot(sx - mx, sy - my) < R + 6) continue; D.disc(ctx, sx, sy, 0.7 + (i % 3) * 0.35, "rgba(255,255,255," + (0.35 + 0.4 * Math.abs(Math.sin(T0 * 0.9 + i * 1.7))) + ")"); }
        ctx.fillStyle = D.rad(ctx, mx, my, R * 0.9, R * 1.75, [[0, "rgba(245,236,205," + 0.36 * fr + ")"], [1, "rgba(245,236,205,0)"]]); ctx.fillRect(mx - R * 2, y0, R * 4, y1 - y0); grande(ctx, mx, my, R, a);
        function colline(b, h1, p, col){ ctx.beginPath(); ctx.moveTo(0, y1); for (var x = 0; x <= W + 6; x += 6) ctx.lineTo(x, b - h1 * Math.sin(x / W * Math.PI * 1.7 + p) - h1 * 0.3 * Math.sin(x / W * 11 + p * 2)); ctx.lineTo(W + 6, y1); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); } colline(307, 9, 0.5, "#1b2b4f"); colline(315, 7, 2.6, "#0c1630");
        for (i = 0; i < 9; i++){ var tx = [26, 38, 47, 92, 101, W - 116, W - 62, W - 51, W - 34][i], th = [20, 26, 17, 14, 19, 15, 24, 18, 27][i]; ctx.fillStyle = "#0c1630"; ctx.beginPath(); ctx.moveTo(tx - th * 0.26, 318); ctx.lineTo(tx, 314 - th); ctx.lineTo(tx + th * 0.26, 318); ctx.fill(); } ctx.restore();
        D.T(ctx, "vu de la Terre", 24, y0 + 17, {s:13.5, w:800, c:"#c9d8f2", a:"left"}); D.T(ctx, pc + " %", W - 24, y0 + 19, {s:19, w:800, c:"#ffe08a", a:"right"}); });
      if (!on) D.raw(ctx, function(){ [-1, 1].forEach(function(s){ var x = mx + s * (R + 20 + 2 * Math.sin(T0 * 3)); D.arrow(ctx, x, my, x + s * 16, my, "rgba(201,216,242,.8)", 2.6, 9); }); });
      /* ---- en bas : le même instant vu d'en haut ---- */
      var cx = W * (mob ? 0.545 : 0.53), cy = 470, Ro = mob ? 72 : 82, Ri = mob ? 105 : 118, Rt = 23, Rl = 15, BU = dk ? "#7db2ff" : D.BLUE, JA = "#f2b632"; G.o = [cx, cy];
      /* lumière du Soleil : rayons parallèles */
      D.raw(ctx, function(){ for (i = -4; i <= 4; i++){ var y = cy + i * 29; D.line(ctx, [[22, y], [W - 12, y]], dk ? "rgba(255,211,77,.10)" : "rgba(240,170,20,.13)", 1.5); for (var j = 0; j < 5; j++){ var u = (T0 * 0.11 + j / 5 + (i + 4) * 0.137) % 1; D.disc(ctx, 30 + u * (W - 44), y, 2.1, dk ? "rgba(255,211,77," + 0.6 * Math.sin(Math.PI * u) + ")" : "rgba(226,138,10," + 0.75 * Math.sin(Math.PI * u) + ")"); } }
        ctx.save(); ctx.beginPath(); ctx.rect(0, 330, W, 290); ctx.clip(); ctx.fillStyle = D.rad(ctx, -14, cy, 30, 78, [[0, "rgba(255,205,70,.85)"], [1, "rgba(255,205,70,0)"]]); ctx.fillRect(0, cy - 80, 80, 160); D.disc(ctx, -14, cy, 48, "#ffcf3f"); ctx.strokeStyle = "#f2a41c"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(-14, cy, 48, 0, 6.2832); ctx.stroke(); ctx.restore();
        if (sh.value){ ctx.fillStyle = dk ? "rgba(0,0,0,.45)" : "rgba(19,35,58,.22)"; ctx.fillRect(cx, cy - Rt, W - 12 - cx, 2 * Rt); } });
      D.T(ctx, "Soleil", 13, cy + 62, {s:13.5, w:800, c:D.OTX, a:"left", halo:true}); D.T(ctx, "vu d'en haut", 18, 342, {s:13.5, w:800, c:D.MUT, a:"left"});
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(160,185,225,.55)" : "rgba(60,85,125,.5)"; ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(cx, cy, Ro, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); });
      var px = cx - Ro * Math.cos(ar), py = cy + Ro * Math.sin(ar), dir = Math.atan2(py - cy, px - cx); G.m = [px, py];
      /* regard depuis la Terre */
      D.raw(ctx, function(){ var nx = -Math.sin(dir) * Rl, ny = Math.cos(dir) * Rl, ex = cx + Math.cos(dir) * Rt, ey = cy + Math.sin(dir) * Rt; ctx.fillStyle = D.rgba(BU, 0.16); ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(px + nx, py + ny); ctx.lineTo(px - nx, py - ny); ctx.closePath(); ctx.fill(); D.line(ctx, [[ex, ey], [px + nx, py + ny]], BU, 1.3); D.line(ctx, [[ex, ey], [px - nx, py - ny]], BU, 1.3); });
      /* Terre : moitié jour, moitié nuit */
      function demi(x, y, r, clair, sombre, fn){ D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip(); ctx.fillStyle = clair; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); if (fn) fn(); ctx.fillStyle = sombre; ctx.fillRect(x, y - r, r, 2 * r); ctx.restore(); ctx.strokeStyle = dk ? "#dbe7f8" : "#13233a"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }); }
      demi(cx, cy, Rt, "#4f9be6", "rgba(10,20,45,.72)", function(){ ctx.save(); ctx.translate(cx, cy); ctx.rotate(-T0 * 0.35); ctx.fillStyle = "#5fb883"; [[0.5, 0.1, 0.34, 0.24], [-0.35, 0.45, 0.3, 0.2], [-0.3, -0.5, 0.28, 0.24], [0.35, -0.55, 0.16, 0.14]].forEach(function(q){ ctx.beginPath(); ctx.ellipse(q[0] * Rt, q[1] * Rt, q[2] * Rt, q[3] * Rt, 0.6, 0, 6.2832); ctx.fill(); }); D.disc(ctx, 0, 0, Rt * 0.16, "#ffffff"); ctx.restore(); });
      if (a < 200) D.T(ctx, "Terre", cx, cy - 36, {s:13.5, w:800, c:D.BLUE, halo:true}); else D.T(ctx, "Terre", cx - 44, cy + 42, {s:13.5, w:800, c:D.BLUE, halo:true});
      /* angle Soleil – Terre – Lune */
      if (a > 4 && a < 356){ D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#ffb454" : "#c76a00"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 33, Math.PI, Math.PI - ar, true); ctx.stroke(); }); var mi = a < 40 ? 62 * DR : a > 320 ? 200 * DR : ar / 2, la = 53; D.T(ctx, Math.round(a) + "°", cx - la * Math.cos(mi), cy + la * Math.sin(mi), {s:14, w:800, c:dk ? "#ffb454" : D.OTX, halo:true}); }
      /* Lune : moitié éclairée à gauche, arc bleu du côté vu de la Terre */
      demi(px, py, Rl, "#ffe9a8", "#33415c", function(){ D.disc(ctx, px - 6, py - 4, 2.6, "rgba(150,130,80,.45)"); D.disc(ctx, px - 5, py + 6, 2, "rgba(150,130,80,.45)"); }); D.raw(ctx, function(){ ctx.strokeStyle = BU; ctx.lineWidth = 3.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(px, py, Rl + 4, dir + Math.PI / 2, dir + Math.PI * 1.5); ctx.stroke(); ctx.lineCap = "butt"; }); if (!on) D.appel(ctx, px, py, Rl + 7, "#1a5fa8", T0);
      /* les huit phases autour, telles qu'on les voit */
      G.i = []; PH.forEach(function(q, j){ var x = cx - Ri * Math.cos(q[0] * DR), y = cy + Ri * Math.sin(q[0] * DR), cur = Math.abs(((a - q[0] + 540) % 360) - 180) < 22.5, r = 11.5; G.i.push([x, y]); D.raw(ctx, function(){ D.disc(ctx, x, y, r + 3.5, dk ? "#101a2b" : "#eef1f5"); petite(ctx, x, y, r, q[0]); if (cur){ ctx.strokeStyle = BU; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(x, y, r + 4.5, 0, 6.2832); ctx.stroke(); } });
        if (j % 2 === 0){ var s = 13, co = cur ? BU : D.MUT, L = ["nouvelle", "premier quartier", "pleine", "dernier quartier"][j / 2]; D.raw(ctx, function(){ D.T(ctx, L, j === 2 || j === 6 ? x + 22 : j ? x : x - 7, j === 2 || j === 6 ? y : y + 28, {s:s, w:800, c:cur ? BU : D.nt(ctx, D.MUT), a:j === 2 || j === 6 ? "left" : "center", halo:dk ? "#101a2b" : "#eef1f5"}); }); } });
      /* légende */
      D.raw(ctx, function(){ D.disc(ctx, 24, 583, 6, "#ffe9a8"); ctx.strokeStyle = dk ? "#dbe7f8" : "#13233a"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(24, 583, 6, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = BU; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.arc(24, 607, 7, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); }); D.T(ctx, mob ? "côté éclairé" : "côté éclairé par le Soleil", 36, 583, {s:13, w:700, c:D.MUT, a:"left"}); D.T(ctx, mob ? "côté vu d'ici" : "côté tourné vers la Terre", 36, 603, {s:13, w:700, c:D.MUT, a:"left"});
      D.T(ctx, "jour " + D.fx(jr, 1), W - 18, 342, {s:14, w:800, c:D.INK, a:"right"}); V.end();
      ro.set(0, D.fx(jr, 1) + " j"); ro.set(1, pc + " %"); ro.set(2, nm);
      nt((sh.value ? "L'ombre de la Terre n'explique pas les phases : la plupart des mois, la Lune pleine passe au-dessus ou en dessous de cette ombre. " : "La moitié éclairée regarde toujours le Soleil : seule la part qu'on en voit change. ") + "Vue de l'hémisphère nord ; tailles et distances non à l'échelle."); }
    k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (joue) pose(a + dt * 40); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c07-phases> */
})();
