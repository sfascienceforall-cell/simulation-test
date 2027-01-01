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
/* Physique 4e · chapitre 8 · Réflexion de la lumière */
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
var D2R = Math.PI / 180, R2D = 180 / Math.PI;

/* nombre d'images par deux miroirs plans (exploration par réflexions successives) ; sert aussi aux tests */
function mirrorImages(thetaDeg, ox, oy){
  var th = thetaDeg * D2R, n1 = [0, 1], n2 = [Math.sin(th), -Math.cos(th)];
  function refl(p, n){ var d = p[0] * n[0] + p[1] * n[1]; return [p[0] - 2 * d * n[0], p[1] - 2 * d * n[1]]; }   /* miroirs passant par l'origine */
  function front(p, n){ return p[0] * n[0] + p[1] * n[1] > 1e-9; }
  /* a = « mât » du fanion, b = côté du fanion : permettent de montrer qu'une réflexion inverse l'orientation */
  var O = [ox, oy], imgs = [], queue = [{p:O, last:-1, n:0, a:[0.2, 0.98], b:[-0.98, 0.2]}], guard = 0;
  function known(p){ if (Math.hypot(p[0] - O[0], p[1] - O[1]) < 1e-6) return true; return imgs.some(function(q){ return Math.hypot(p[0] - q.p[0], p[1] - q.p[1]) < 1e-6; }); }
  while (queue.length && guard++ < 400){
    var cur = queue.shift();
    [[n1, 0], [n2, 1]].forEach(function(m){
      if (m[1] === cur.last) return;
      if (!front(cur.p, m[0])) return;
      var q = refl(cur.p, m[0]);
      if (!known(q)){ var it = {p:q, last:m[1], n:cur.n + 1, a:refl(cur.a, m[0]), b:refl(cur.b, m[0]), par:cur}; imgs.push(it); queue.push(it); }
    });
  }
  return imgs;
}
window.P4mir = {images:mirrorImages};

SFA.sim({
  id:"p4-c08-loi-reflexion", ch:"c08", tag:"Classique",
  titre:"La loi de la réflexion et le miroir qui tourne",
  resume:"L'angle de réflexion est égal à l'angle d'incidence, mesurés par rapport à la normale.",
  but:"Glisse l'extrémité du rayon incident pour l'incliner. Choisis la direction du rayon incident et incline le miroir. Compare un miroir lisse (réflexion spéculaire) et une surface rugueuse (réflexion diffuse).",
  aRetenir:"Les angles se mesurent par rapport à la NORMALE (perpendiculaire à la surface). Loi : r = i, et les trois (rayon incident, normale, rayon réfléchi) sont dans un même plan. Si on tourne le miroir de δ, le rayon réfléchi tourne de 2δ.",
  piege:"Ne mesure pas les angles par rapport à la surface : l'angle d'incidence est i = 90° − (angle avec la surface). Une surface rugueuse respecte la loi en chaque petit point, mais les normales diffèrent : la lumière part dans tous les sens (réflexion diffuse).",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.72, 1.0), Gm = {x:null}, st = {s:0, hint:true};
    var mode = k.seg("Affichage", [["1","Un rayon"],["l","Faisceau – miroir lisse"],["g","Faisceau – surface rugueuse"]], "1");
    var i0 = k.slider("Direction du rayon (écart à la verticale)", -75, 75, 5, 40, "°", function(){ st.hint = false; });
    var dl = k.slider("Rotation du miroir δ", -30, 30, 1, 0, "°");
    var ro = k.readouts(["Angle d'incidence i", "Angle de réflexion r", "Angle rayon–surface", "Rotation du rayon réfléchi"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ st.s = (st.s + dt * 0.8) % 1; k.redraw(); }); lp.play();
    PX.drag(k, c, function(){ return Gm.x == null ? [] : [{x:Gm.x, y:Gm.y, r:14, set:function(px, py){ st.hint = false; i0.set(Math.max(-75, Math.min(75, Math.round(Math.atan2(-(px - Gm.cx), -(py - Gm.cy)) * R2D / 5) * 5))); }}]; });
    var TILT = [-24, 11, -7, 27, -15, 6, 20];
    function pulses(x1, y1, x2, y2, col, n){ for (var j = 0; j < n; j++){ var f = (st.s + j / n) % 1; S.draw.glow(c, x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, 9, col, 0.9); } }
    function beam(x1, y1, x2, y2, col, w){ S.draw.line(c, x1, y1, x2, y2, col.replace("1)", ".28)"), w * 3); S.draw.line(c, x1, y1, x2, y2, col, w); }
    function arc(cx, cy, R, a1, a2, col, lab){
      var diff = a2 - a1; while (diff > Math.PI) diff -= 2 * Math.PI; while (diff < -Math.PI) diff += 2 * Math.PI;
      var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(cx, cy, R, a1, a1 + diff, diff < 0); ctx.stroke(); ctx.restore();
      var am = a1 + diff / 2; S.draw.label(c, lab, cx + (R + 16) * Math.cos(am), cy + (R + 16) * Math.sin(am), {color:col, size:PX.fs(c, 11.5), fill:"rgba(255,255,255,.92)"});
    }
    k.draw(function(){
      var I0 = i0.value * D2R, dd = dl.value * D2R, cx = c.W / 2, cy = c.H * 0.64, L = Math.min(c.W * 0.46, c.H * 0.52), ph = PX.phone(c), ctx = c.ctx;
      var AMB = "rgba(255,170,40,1)", RED = "rgba(255,90,70,1)";
      c.clear(); PX.bg(c, "#10172a", "#1d2742"); Gm.x = null;
      var d = [Math.sin(I0), Math.cos(I0)], n = [-Math.sin(dd), -Math.cos(dd)], tt = [Math.cos(dd), -Math.sin(dd)];
      var dn = d[0] * n[0] + d[1] * n[1], cosI = -dn, ok = cosI > 0.0001, r = [d[0] - 2 * dn * n[0], d[1] - 2 * dn * n[1]];
      function reflect(dv, nv){ var q = dv[0] * nv[0] + dv[1] * nv[1]; return [dv[0] - 2 * q * nv[0], dv[1] - 2 * q * nv[1]]; }
      var hw = L * 1.3;
      function mirror(rough){
        var x1 = cx - tt[0] * hw, y1 = cy - tt[1] * hw, x2 = cx + tt[0] * hw, y2 = cy + tt[1] * hw;
        ctx.fillStyle = "#3a4560"; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x2 - n[0] * 14, y2 - n[1] * 14); ctx.lineTo(x1 - n[0] * 14, y1 - n[1] * 14); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.lineWidth = 1; ctx.beginPath(); for (var q = 0; q < 2 * hw; q += 9){ var px = x1 + tt[0] * q, py = y1 + tt[1] * q; ctx.moveTo(px, py); ctx.lineTo(px - n[0] * 12 - tt[0] * 6, py - n[1] * 12 - tt[1] * 6); } ctx.stroke();
        S.draw.line(c, x1, y1, x2, y2, rough ? "#9aa5b8" : "#e6f2ff", rough ? 3 : 4.5);
      }
      if (mode.value === "1"){
        mirror(false);
        S.draw.line(c, cx, cy, cx + n[0] * L, cy + n[1] * L, "rgba(200,210,235,.55)", 1.4, [5, 4]); S.draw.label(c, "normale", cx + n[0] * (L + 14), cy + n[1] * (L + 14), {color:"#c9d3df", fill:"rgba(255,255,255,.12)", size:PX.fs(c, 11)});
        Gm.x = cx - d[0] * L; Gm.y = cy - d[1] * L; Gm.cx = cx; Gm.cy = cy;
        var an = Math.atan2(n[1], n[0]);
        beam(Gm.x, Gm.y, cx, cy, AMB, 2.4); pulses(Gm.x, Gm.y, cx, cy, "#ffd24a", 3);
        if (ok){
          beam(cx, cy, cx + r[0] * L, cy + r[1] * L, RED, 2.4); pulses(cx, cy, cx + r[0] * L, cy + r[1] * L, "#ff9a85", 3);
          var Rr = Math.min(48, L * 0.4);
          arc(cx, cy, Rr, an, Math.atan2(-d[1], -d[0]), P.amber, "i"); arc(cx, cy, Rr + 14, an, Math.atan2(r[1], r[0]), P.red, "r");
        } else S.draw.label(c, "le rayon arrive par l'arrière du miroir", cx, 18, {color:P.red, fill:"rgba(255,255,255,.92)", size:12});
        ctx.save(); ctx.translate(Gm.x, Gm.y); ctx.rotate(-I0); ctx.fillStyle = "#8a95a3"; PX.rr(ctx, -10, -30, 20, 30, 4); ctx.fill(); ctx.fillStyle = "#c0321d"; ctx.fillRect(-3, -2, 6, 4); ctx.restore();
        PX.grip(c, Gm.x, Gm.y, P.amber, st.hint ? "glisse le laser" : null, 7);
        var I = ok ? Math.acos(cosI) * R2D : NaN;
        ro.set(0, ok ? S.fmt(I, 1) + " °" : "—"); ro.set(1, ok ? S.fmt(I, 1) + " °" : "—"); ro.set(2, ok ? S.fmt(90 - I, 1) + " °" : "—"); ro.set(3, ok ? S.fmt(2 * dl.value, 0) + " °" : "—");
        nt.set(ok ? "r = i = " + S.fmt(I, 1) + " °. L'angle avec la surface (" + S.fmt(90 - I, 1) + " °) n'est PAS l'angle d'incidence. Tourne le miroir de " + S.fmt(dl.value, 0) + " ° : le rayon réfléchi tourne de " + S.fmt(2 * dl.value, 0) + " °." : "Le miroir est vu de dos : aucune réflexion utile.", ok ? "" : "warn");
      } else {
        var rough = mode.value === "g", NS = 7, W = 2 * L, base = cy, j, xc, tl, hl, nj, tj, rv, okj;
        ctx.fillStyle = "#3a4560"; ctx.fillRect(cx - W / 2 - 10, base, W + 20, 14);
        for (j = 0; j < NS; j++){
          xc = cx - W / 2 + (j + 0.5) * W / NS; tl = rough ? TILT[j] * D2R : 0; hl = W / NS / 2 * 0.95;
          nj = [-Math.sin(tl), -Math.cos(tl)]; tj = [Math.cos(tl), -Math.sin(tl)];
          S.draw.line(c, xc - tj[0] * hl, base - tj[1] * hl, xc + tj[0] * hl, base + tj[1] * hl, rough ? "#b4bfd2" : "#e6f2ff", 4);
          rv = reflect(d, nj); okj = -(d[0] * nj[0] + d[1] * nj[1]) > 0.0001;
          beam(xc - d[0] * 120, base - d[1] * 120, xc, base, AMB, 1.6);
          if (okj){ beam(xc, base, xc + rv[0] * 120, base + rv[1] * 120, RED, 1.6); pulses(xc, base, xc + rv[0] * 120, base + rv[1] * 120, "#ff9a85", 2); }
          if (rough) S.draw.line(c, xc, base, xc + nj[0] * 26, base + nj[1] * 26, "rgba(200,210,235,.6)", 1, [3, 3]);
        }
        ro.set(0, "variable"); ro.set(1, "= i en chaque point"); ro.set(2, "—"); ro.set(3, "—");
        nt.set(rough ? "Surface rugueuse : chaque petit morceau est un petit miroir avec sa propre normale (pointillés). La loi r = i est vraie partout, mais les rayons repartent dans des directions variées : réflexion diffuse. C'est ce qui permet de voir une feuille de papier de n'importe où." : "Miroir lisse : toutes les normales sont parallèles, donc le faisceau parallèle reste parallèle : réflexion spéculaire. On ne voit l'image que depuis une direction.", "");
      }
    });
  }
});

SFA.sim({
  id:"p4-c08-image-miroir", ch:"c08", tag:"Construction",
  titre:"L'image d'un objet dans un miroir plan",
  resume:"Un objet AB devant un miroir plan : son image A′B′ est symétrique de AB par rapport au miroir, derrière lui. L'œil la voit grâce aux rayons réfléchis.",
  but:"Glisse l'objet AB (flèche rouge) et l'œil. Des rayons partent de A et de B, se réfléchissent sur le miroir et entrent dans l'œil : rayon incident en noir, rayon réfléchi en vert pointillé, prolongement en gris. Les prolongements se croisent en A′ et B′. Change la longueur du miroir : l'œil voit-il encore toute l'image ?",
  aRetenir:"L'image d'un objet dans un miroir plan est symétrique de l'objet par rapport au plan du miroir : même distance derrière le miroir que l'objet devant, même taille, même sens (pas renversée). C'est une image VIRTUELLE : les rayons réfléchis ne s'y croisent pas vraiment, seuls leurs prolongements (en gris) s'y croisent.",
  piege:"L'image n'est pas « sur » le miroir ni dans le verre : elle est derrière, à la même distance que l'objet devant. On ne pourrait pas la recueillir sur un écran placé là. Et pour voir un point de l'image, il faut que le rayon réfléchi qui va vers l'œil touche réellement le miroir.",
  build:function(k,S){
    var D = LABC, c = k.canvas(380, {studio:true});   /* palette de nuit en mode studio */
    var XL = 2.5, YT = 3.45, YB = -0.05, HO = 1.0, MC = 1.7;
    /* ordinateur : hauteur proportionnelle à la largeur (en studio, la page choisit alors une largeur moyenne et agrandit : textes lisibles) */
    D.adapt(c, function(w){ var sc = (w - 24) / (2 * XL); return w < 460 ? Math.round(10 + 76 + 8 + (YT - YB) * sc + 84) : Math.round(w * 0.86); });
    function stop(){ demo.stop(); }
    function fitR(a, as, b, bs2, lab){ var x = c.ctx; return Math.max(D.tw(x, a, as, 800), D.tw(x, b, bs2, 600)) + D.tw(x, lab, 13, 800) + 80 < c.W; }   /* étiquette de droite de l'en-tête : seulement si elle a la place */
    var len = k.slider("Longueur du miroir", 0.4, 3.4, 0.1, 2, "m", stop);
    var demo = D.demo(k, function(){ st.T = 0; st.dt = 0; st.ex = -2.4; st.ey = 2.9; st.xo = -2; st.yo = 0.5; len.set(2); });
    var ro = k.readouts(["Distance objet – miroir", "Distance image – miroir", "Taille de l'objet / de l'image", "L'œil voit l'image ?"]);
    var nt = k.note("", "");
    var st = {xo:-2, yo:0.5, ex:-2.4, ey:2.9, T:0, dt:0, drag:null, hint:true, ox:0, oy:0}, V = null;
    var RAYG = "#0f8a5c", PRO = "rgba(95,107,122,.9)";
    function view(){
      var W = c.W, H = c.H, mob = W < 460, ch = mob ? 76 : 60, top = 10 + ch + 8, sc = (W - 24) / (2 * XL); if (!mob) sc = Math.min(sc, (H - top - 62) / (YT - YB));
      return {W:W, H:H, mob:mob, ch:ch, top:top, sc:sc, X:function(x){ return W / 2 + x * sc; }, Y:function(y){ return top + (YT - y) * sc; },
        ix:function(px){ return (px - W / 2) / sc; }, iy:function(py){ return YT - (py - top) / sc; }};
    }
    function segDist(p, a, b){ var dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy, u = L2 ? D.clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2, 0, 1) : 0; return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dy); }
    c.pointer(function(type, p){
      if (!V) return;
      var A = [V.X(st.xo), V.Y(st.yo)], B = [V.X(st.xo), V.Y(st.yo + HO)], E = [V.X(st.ex), V.Y(st.ey)];
      var onO = segDist([p.x, p.y], A, B) < 22, onE = Math.hypot(p.x - E[0], p.y - E[1]) < 26;
      if (type === "move"){ c.cv.style.cursor = onO || onE ? "grab" : "default"; return; }
      if (type === "down"){ st.drag = onE ? "e" : onO ? "o" : null; if (st.drag){ demo.stop(); st.hint = false; st.ox = V.ix(p.x) - (st.drag === "o" ? st.xo : st.ex); st.oy = V.iy(p.y) - (st.drag === "o" ? st.yo : st.ey); } }
      if ((type === "down" || type === "drag") && st.drag){
        var x = V.ix(p.x) - st.ox, y = V.iy(p.y) - st.oy;
        if (st.drag === "o"){ st.xo = Math.round(D.clamp(x, -2.3, -0.3) * 20) / 20; st.yo = Math.round(D.clamp(y, 0, 2) * 20) / 20; }
        else { st.ex = Math.round(D.clamp(x, -2.45, -0.3) * 20) / 20; st.ey = Math.round(D.clamp(y, 0.1, 3.3) * 20) / 20; }
        render(); }
      if (type === "up") st.drag = null;
    });
    /* point de réflexion du rayon qui va de l'objet P vers l'œil : intersection de (œil, image P′) avec le plan du miroir */
    /* démo : objet à 1 m (pause), puis à 2 m (pause), puis le miroir raccourcit : l'œil ne voit plus le haut de l'image */
    var TRK = [[0, -2, 2], [0.8, -2, 2], [2, -1, 2], [4.2, -1, 2], [5.4, -2, 2], [7.6, -2, 2], [9.4, -2, 0.6], [12.6, -2, 0.6], [13.8, -2, 2], [14.4, -2, 2]];
    function track(t){ t = t % TRK[TRK.length - 1][0]; for (var i = 1; i < TRK.length; i++) if (t <= TRK[i][0]){ var u = D.ease((t - TRK[i - 1][0]) / (TRK[i][0] - TRK[i - 1][0])); return [D.lerp(TRK[i - 1][1], TRK[i][1], u), D.lerp(TRK[i - 1][2], TRK[i][2], u)]; } return [-2, 2]; }
    function hitY(Pi){ return st.ey + (0 - st.ex) * (Pi[1] - st.ey) / (Pi[0] - st.ex); }
    function render(){
      var ctx = c.ctx; V = view(); var W = V.W, H = V.H, X = V.X, Y = V.Y, sc = V.sc, mob = V.mob, L = len.value, m0 = MC - L / 2, m1 = MC + L / 2, i;
      c.clear(); D.bg(ctx, W, H, 22);
      var yTop = Y(YT), yBot = Y(YB);
      /* côté virtuel : derrière le miroir */
      ctx.fillStyle = D.lin(ctx, 0, yTop, 0, yBot + 4, [[0, "rgba(26,95,168,.08)"], [0.75, "rgba(26,95,168,.05)"], [1, "rgba(26,95,168,0)"]]); ctx.fillRect(X(0), yTop, W - X(0), yBot + 4 - yTop);
      D.T(ctx, mob ? "derrière le miroir" : "derrière le miroir : image virtuelle", W - 12, yTop + 12, {s:11, w:700, c:D.BLUE, a:"right"});
      if (!mob) D.T(ctx, "devant le miroir : monde réel", 12, yTop + 12, {s:11, w:700, c:D.MUT, a:"left"});
      D.line(ctx, [[X(0), yTop], [X(0), yBot]], "rgba(95,107,122,.45)", 1.2, [4, 5]);
      var A = [st.xo, st.yo], B = [st.xo, st.yo + HO], A2 = [-st.xo, st.yo], B2 = [-st.xo, st.yo + HO], E = [st.ex, st.ey];
      /* perpendiculaires objet → image (symétrie) */
      [[B, B2], [A, A2]].forEach(function(q){ D.line(ctx, [[X(q[0][0]), Y(q[0][1])], [X(q[1][0]), Y(q[1][1])]], "rgba(95,107,122,.42)", 1.2, [2, 4]); });
      var ra = 7; ctx.strokeStyle = "rgba(95,107,122,.75)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X(0) - ra, Y(B[1])); ctx.lineTo(X(0) - ra, Y(B[1]) - ra); ctx.lineTo(X(0), Y(B[1]) - ra); ctx.stroke();
      /* champ de vision à travers le miroir : de l'œil vers les deux bords du miroir, prolongé derrière */
      (function(){ var xe = XL + 0.2, ya1 = st.ey + (m1 - st.ey) * (xe - st.ex) / (0 - st.ex), ya0 = st.ey + (m0 - st.ey) * (xe - st.ex) / (0 - st.ex);
        ctx.save(); ctx.beginPath(); ctx.rect(X(0), yTop, W - X(0), yBot - yTop); ctx.clip(); ctx.fillStyle = "rgba(15,138,92,.07)"; ctx.beginPath(); ctx.moveTo(X(0), Y(m1)); ctx.lineTo(X(xe), Y(ya1)); ctx.lineTo(X(xe), Y(ya0)); ctx.lineTo(X(0), Y(m0)); ctx.closePath(); ctx.fill(); ctx.restore();
        D.line(ctx, [[X(st.ex), Y(st.ey)], [X(0), Y(m1)]], "rgba(15,138,92,.22)", 1, [2, 4]); D.line(ctx, [[X(st.ex), Y(st.ey)], [X(0), Y(m0)]], "rgba(15,138,92,.22)", 1, [2, 4]); })();
      /* image A′B′ en pointillés : en rouge la partie que l'œil voit, en gris la partie qu'il ne voit pas */
      var tt = -st.ex / (-st.xo - st.ex), ys0 = st.ey + (m0 - st.ey) / tt, ys1 = st.ey + (m1 - st.ey) / tt, vlo = Math.max(A2[1], ys0), vhi = Math.min(B2[1], ys1), topSeen = vhi >= B2[1] - 1e-6;
      D.line(ctx, [[X(A2[0]), Y(A2[1])], [X(B2[0]), Y(B2[1]) + 10]], "rgba(150,160,175,.8)", 4, [7, 5]);
      if (vhi > vlo) D.line(ctx, [[X(A2[0]), Y(vlo)], [X(B2[0]), Math.max(Y(vhi), Y(B2[1]) + 10)]], D.rgba(D.RED, 0.75), 4, [7, 5]);
      ctx.save(); ctx.fillStyle = topSeen ? D.rgba(D.RED, 0.75) : "rgba(150,160,175,.85)"; ctx.beginPath(); ctx.moveTo(X(B2[0]), Y(B2[1])); ctx.lineTo(X(B2[0]) - 6.5, Y(B2[1]) + 13); ctx.lineTo(X(B2[0]) + 6.5, Y(B2[1]) + 13); ctx.closePath(); ctx.fill(); ctx.restore();
      D.T(ctx, "B′", X(B2[0]) + 10, Y(B2[1]) + 2, {s:13, w:800, c:D.RED, a:"left", halo:"rgba(255,255,255,.9)"});
      D.T(ctx, "A′", X(A2[0]) + 10, Y(A2[1]), {s:13, w:800, c:D.RED, a:"left", halo:"rgba(255,255,255,.9)"});
      D.T(ctx, "image", X(A2[0]), Y(B2[1]) - 17, {s:12, w:800, c:D.RED, halo:"rgba(255,255,255,.9)"});
      /* miroir : face réfléchissante vers l'objet, hachures au dos */
      var ya = Y(m1), yb = Y(m0);
      ctx.strokeStyle = "rgba(19,35,58,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); for (var q = ya + 4; q < yb; q += 8){ ctx.moveTo(X(0) + 3, q); ctx.lineTo(X(0) + 10, q + 6); } ctx.stroke();
      ctx.lineCap = "round"; ctx.strokeStyle = "#5a6b80"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(X(0), ya); ctx.lineTo(X(0), yb); ctx.stroke();
      ctx.strokeStyle = "#dfe8f2"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(X(0) - 1.4, ya); ctx.lineTo(X(0) - 1.4, yb); ctx.stroke(); ctx.lineCap = "butt";
      if (m0 >= 0.4) D.T(ctx, "miroir", X(0), yb + 13, {s:12, w:800, c:"#3a4a5e", halo:"rgba(255,255,255,.9)"}); else if (ya - 11 > V.top + 4) D.T(ctx, "miroir", X(0), ya - 11, {s:12, w:800, c:"#3a4a5e", halo:"rgba(255,255,255,.9)"}); else D.T(ctx, "miroir", X(0) + 14, Y(MC), {s:12, w:800, c:"#3a4a5e", a:"left", halo:"rgba(255,255,255,.9)"});
      /* rayons : de B et de A vers l'œil */
      var res = [];
      function head(x, y, a, col){ ctx.save(); ctx.fillStyle = col; ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-5, -5); ctx.lineTo(-5, 5); ctx.closePath(); ctx.fill(); ctx.restore(); }
      function ray(p, q2, col, w, dash){ D.line(ctx, [p, q2], col, w, dash); var a = Math.atan2(q2[1] - p[1], q2[0] - p[0]); head(p[0] + (q2[0] - p[0]) * 0.55, p[1] + (q2[1] - p[1]) * 0.55, a, col); }
      [[B, B2], [A, A2]].forEach(function(pp, j){
        var yh = hitY(pp[1]), ok = yh >= m0 - 1e-9 && yh <= m1 + 1e-9, I = [X(0), Y(yh)], Pp = [X(pp[0][0]), Y(pp[0][1])], Ip = [X(pp[1][0]), Y(pp[1][1])], Es = [X(E[0]), Y(E[1])];
        var de = Math.hypot(Es[0] - I[0], Es[1] - I[1]) || 1, Ee = [Es[0] + (I[0] - Es[0]) / de * 14, Es[1] + (I[1] - Es[1]) / de * 14];
        if (ok){
          D.line(ctx, [I, Ip], PRO, 1.6, [2, 4]);
          ray(Pp, I, D.INK, 2.2); ray(I, Ee, RAYG, 2.4, [7, 5]);
          if (j === 0){ var u = (st.T * 0.35) % 1, pts = [Pp, I, Ee], pq = D.along(pts, u); D.glow(ctx, pq[0], pq[1], 9, "#ffd27a", 0.9); }
        } else if (yh > YB - 2 && yh < YT + 2){
          D.line(ctx, [Ee, [X(0), Y(D.clamp(yh, YB, YT))]], "rgba(150,160,175,.7)", 1.4, [4, 5]);
          var xc = X(0), yc = Y(D.clamp(yh, YB, YT)); ctx.strokeStyle = D.RED; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xc - 5, yc - 5); ctx.lineTo(xc + 5, yc + 5); ctx.moveTo(xc + 5, yc - 5); ctx.lineTo(xc - 5, yc + 5); ctx.stroke();
        }
        res.push({ok:ok, y:yh});
      });
      /* objet AB */
      D.arrow(ctx, X(A[0]), Y(A[1]), X(B[0]), Y(B[1]), D.RED, 4.5, 15);
      D.ball(ctx, X(A[0]), Y(A[1]), 4.5, D.RED);
      D.T(ctx, "B", X(B[0]) - 10, Y(B[1]) + 2, {s:13, w:800, c:D.RED, a:"right", halo:"rgba(255,255,255,.9)"});
      D.T(ctx, "A", X(A[0]) - 10, Y(A[1]), {s:13, w:800, c:D.RED, a:"right", halo:"rgba(255,255,255,.9)"});
      D.T(ctx, "objet", X(A[0]), Y(B[1]) - 17, {s:12, w:800, c:D.RED, halo:"rgba(255,255,255,.9)"});
      /* œil, tourné vers le miroir */
      ctx.save(); ctx.translate(X(E[0]), Y(E[1])); ctx.rotate(Math.atan2(Y(MC) - Y(E[1]), X(0) - X(E[0])) * 0.35); ctx.fillStyle = "#ffffff"; ctx.strokeStyle = D.INK; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-13, 0); ctx.quadraticCurveTo(0, -11, 13, 0); ctx.quadraticCurveTo(0, 11, -13, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = D.INK; ctx.beginPath(); ctx.arc(4, 0, 4.6, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(5.4, -1.5, 1.3, 0, 6.2832); ctx.fill(); ctx.restore();
      D.T(ctx, "œil", X(E[0]), Y(E[1]) - 19 < V.top + 8 ? Y(E[1]) + 19 : Y(E[1]) - 19, {s:12, w:800, c:D.INK, halo:"rgba(255,255,255,.9)"});
      /* cotes : même distance de part et d'autre */
      var d = -st.xo, cy = yBot + 14;
      function cote(x0, x1, txt){ ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(x1, cy); ctx.moveTo(x0, cy - 5); ctx.lineTo(x0, cy + 5); ctx.moveTo(x1, cy - 5); ctx.lineTo(x1, cy + 5); ctx.stroke();
        var mx = (x0 + x1) / 2; ctx.beginPath(); ctx.moveTo(mx - 4, cy + 4); ctx.lineTo(mx, cy - 4); ctx.moveTo(mx, cy + 4); ctx.lineTo(mx + 4, cy - 4); ctx.stroke();
        var tw2 = D.tw(ctx, txt, 12, 800); if (Math.abs(x1 - x0) > tw2 + 6) D.T(ctx, txt, mx, cy + 15, {s:12, w:800, c:D.INK}); else D.T(ctx, txt, x0 < X(0) - 1 ? x0 - 4 : x1 + 4, cy + 15, {s:12, w:800, c:D.INK, a:x0 < X(0) - 1 ? "right" : "left"}); }
      var dTxt = S.fmt(d, demo.on ? 1 : 2) + " m";
      cote(X(-d), X(0), dTxt); cote(X(0), X(d), dTxt);
      /* légende */
      var ly = H - (mob ? 32 : 14), lx = 14;
      function leg(x, y, kind, txt){ D.line(ctx, [[x, y], [x + 20, y]], kind === "inc" ? D.INK : kind === "ref" ? RAYG : PRO, kind === "pro" ? 1.6 : 2.2, kind === "ref" ? [5, 4] : kind === "pro" ? [2, 3] : null);
        return 24 + D.T(ctx, txt, x + 25, y, {s:11, w:700, c:D.MUT, a:"left"}) + 14; }
      var x = lx; x += leg(x, ly, "inc", "rayon incident"); x += leg(x, ly, "ref", "rayon réfléchi"); if (mob){ x = lx; ly += 20; } leg(x, ly, "pro", "prolongement (vers l'image)");
      /* carte du haut */
      /* ce que l'œil voit vraiment de l'image : la partie [vlo ; vhi] (même calcul que le tracé rouge) */
      var full = res[0].ok && res[1].ok, nOk = full ? 2 : vhi > vlo + 0.005 ? 1 : 0;
      var subL = "objet à " + dTxt + " devant · même taille · image virtuelle", subS = "objet à " + dTxt + " devant · même taille", stT0 = nOk === 2 ? "l'œil voit toute l'image" : nOk === 1 ? "l'œil ne voit qu'une partie" : "l'œil ne voit pas l'image", subH = fitR("image à " + dTxt + " derrière", 24, subL, 13, stT0) ? subL : subS;
      if (!mob) D.head(ctx, 10, 10, W - 20, V.ch, "image à " + dTxt + " derrière", subH, {bs:24, ss:13});
      var stTxt = nOk === 2 ? "l'œil voit toute l'image" : nOk === 1 ? (mob ? "l'œil ne voit qu'une partie de l'image" : "l'œil ne voit qu'une partie") : "l'œil ne voit pas l'image", stCol = nOk === 2 ? D.GREEN : nOk === 1 ? "#a85d00" : D.RED;
      if (!mob && fitR("image à " + dTxt + " derrière", 24, subH, 13, stTxt)) D.T(ctx, stTxt, W - 26, 10 + V.ch * (st.hint && !demo.on ? 0.36 : 0.5), {s:13, w:800, a:"right", c:stCol});
      if (!mob && st.hint && !demo.on) D.T(ctx, "glisse l'objet ou l'œil", W - 26, 10 + V.ch * 0.72, {s:11, w:700, a:"right", c:D.MUT});
      if (mob){ D.card(ctx, 10, 10, W - 20, V.ch); D.T(ctx, "image à " + dTxt + " derrière", 26, 10 + 20, {s:20, w:800, a:"left"}); D.T(ctx, "objet à " + dTxt + " devant · même taille", 26, 10 + 42, {s:11.5, w:600, a:"left", c:D.MUT}); D.T(ctx, stTxt, 26, 10 + 60, {s:11.5, w:800, a:"left", c:stCol}); }
      ro.set(0, S.fmt(d, 2) + " m"); ro.set(1, S.fmt(d, 2) + " m (derrière)"); ro.set(2, S.fmt(HO, 1) + " m / " + S.fmt(HO, 1) + " m");
      ro.set(3, nOk === 2 ? "oui, toute l'image" : nOk === 1 ? "en partie (de " + S.fmt(vlo, 2) + " à " + S.fmt(vhi, 2) + " m de haut)" : "non");
      nt.set(nOk === 2 ? "Les rayons réfléchis touchent le miroir à " + S.fmt(res[0].y, 2) + " m (venant de B) et " + S.fmt(res[1].y, 2) + " m (venant de A) de hauteur : l'œil voit toute l'image. Leurs prolongements en gris se croisent en B′ et A′, symétriques de B et A : " + dTxt + " de chaque côté."
        : nOk === 1 ? "L'œil ne voit que la partie de l'image située entre " + S.fmt(vlo, 2) + " et " + S.fmt(vhi, 2) + " m de hauteur (en rouge) : pour les autres points, le rayon qui irait vers l'œil passerait à côté du miroir (zone de vision en vert clair). Rallonge le miroir ou déplace l'œil."
        : "Les rayons qui iraient de l'image à l'œil passent à côté du miroir : l'œil ne voit pas l'image. L'image existe quand même, derrière le miroir.", nOk === 2 ? "" : "warn");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt; var q = track(st.dt); st.xo = q[0]; st.yo = 0.5; len.set(Math.round(q[1] * 100) / 100); }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"p4-c08-deux-miroirs", ch:"c08", tag:"Kaléidoscope",
  titre:"Deux miroirs à angle : combien d'images ?",
  resume:"Deux miroirs vus de dessus, avec un objet en forme de lettre F entre eux : plus l'angle entre eux est petit, plus il y a d'images. N = 360°/θ − 1.",
  but:"Vue de dessus : deux miroirs verticaux réunis par une charnière, un objet en forme de lettre F entre eux. Choisis l'angle θ et compte les images. Glisse le F : le nombre d'images ne change pas. Glisse l'œil, ou touche une image, pour voir le trajet de la lumière qui la fait voir : rayon incident en noir, rayons réfléchis en vert pointillé. Le F est retourné (écrit à l'envers) après un nombre impair de réflexions, remis à l'endroit après un nombre pair.",
  aRetenir:"Pour deux miroirs plans faisant un angle θ avec 360°/θ entier pair, il se forme N = 360°/θ − 1 images, quelle que soit la position de l'objet. θ = 90° : 3 images ; 60° : 5 ; 45° : 7. Parallèles (θ → 0) : une infinité d'images. À θ = 180° (un seul miroir plan) : 1 image.",
  piege:"Chaque image est l'image d'une image : elle est obtenue par réflexions successives. Si 360°/θ est impair (120°, 72°…), le nombre d'images dépend de la position de l'objet. Les images « de rang élevé » sont retournées ou non : une réflexion inverse la gauche et la droite (le F est écrit à l'envers), deux la rétablissent. Toutes les images et l'objet sont sur un même cercle centré sur l'arête des miroirs. Le schéma montre où se trouvent les images, derrière les miroirs ; l'œil les voit dans les miroirs.",
  build:function(k,S){
    var D = LABC, c = k.canvas(470, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(580, Math.round(w * 1.36)) : Math.round(w * 0.92); });
    var th = k.select("Angle θ entre les miroirs", [[180,"180° (un seul miroir)"],[90,"90°"],[60,"60°"],[45,"45°"],[36,"36°"],[30,"30°"]], 90, function(){ demo.stop(); });
    var demo = D.demo(k, function(){ st.di = 0; st.dt = 0; th.set(90); });
    var ro = k.readouts(["Angle θ", "Images comptées", "360°/θ − 1"]);
    var nt = k.note("", "");
    var st = {r:0.72, af:0.5, ta:90, er:0.9, ea:0.5, T:0, drag:null, di:0, dt:0, hi:0, ht:0, pick:false, hint:true}, SEQ = [90, 60, 45, 36, 30, 180], LM = 1.08, geo = null;
    var ODD = "#1a5fa8", EVEN = "#b4530a", RAYG = "#0f8a5c";
    function view(){
      var W = c.W, H = c.H, mob = W < 460, top = 10 + (mob ? 62 : 60) + 6, bot = mob ? 62 : 32, sc = Math.min((W - 20) / 2.0, (H - top - bot) / 2.06);
      return {W:W, H:H, mob:mob, top:top, bot:bot, sc:sc, cx:W / 2, cy:top + (H - top - bot) * 0.49};
    }
    function phi(T){ return -Math.PI / 2 - T / 2 * D2R; }
    /* plan des miroirs (u, v) → écran ; miroir 1 le long de u, miroir 2 à l'angle T, ouverture vers le bas */
    function P(V, u, v, T){ var f = phi(T), cf = Math.cos(f), sf = Math.sin(f); return [V.cx + (u * cf - v * sf) * V.sc, V.cy - (u * sf + v * cf) * V.sc]; }
    function unP(V, x, y, T){ var f = -phi(T), X = (x - V.cx) / V.sc, Y = (V.cy - y) / V.sc; return [X * Math.cos(f) - Y * Math.sin(f), X * Math.sin(f) + Y * Math.cos(f)]; }
    function polar(V, x, y, T){ var q = unP(V, x, y, T); return [Math.hypot(q[0], q[1]), Math.atan2(q[1], q[0])]; }
    c.pointer(function(type, p){
      var V = view(), T = st.ta;
      if (!geo) return;
      function near(q, r){ return q && Math.hypot(p.x - q[0], p.y - q[1]) < r; }
      if (type === "move"){ c.cv.style.cursor = near(geo.o, 26) || near(geo.e, 26) ? "grab" : geo.imgs.some(function(q){ return near(q.s, 18); }) ? "pointer" : "default"; return; }
      if (type === "down"){ demo.stop(); st.hint = false;
        if (near(geo.o, 26)) st.drag = "o"; else if (near(geo.e, 26)) st.drag = "e";
        else { var hitI = -1; geo.imgs.forEach(function(q, j){ if (near(q.s, 18)) hitI = j; }); if (hitI >= 0){ st.hi = hitI; st.pick = true; st.ht = 0; render(); } return; } }
      if ((type === "down" || type === "drag") && st.drag){ var pr = polar(V, p.x, p.y, T), Tr = T * D2R, ang = pr[1];
        if (ang < -Math.PI / 2) ang += 2 * Math.PI;
        if (st.drag === "o"){ st.af = D.clamp(ang / Tr, 0.1, 0.9); st.r = D.clamp(pr[0], 0.25, 0.86); }
        else { st.ea = D.clamp(ang / Tr, 0.08, 0.92); st.er = D.clamp(pr[0], 0.4, 0.98); }
        render(); }
      if (type === "up") st.drag = null;
    });
    /* objet en forme de F : jambage selon A, barres selon B (vecteurs écran unitaires). Le passage plan → écran retourne l'axe vertical : on passe −b pour que l'objet soit un F lisible ; une réflexion l'écrit à l'envers */
    function glyphF(ctx, x, y, A, B, s, col, ring, rw){
      var h = 24 * s, cx = x - B[0] * h * 0.2, cy = y - B[1] * h * 0.2;
      function pt(u, v){ return [cx + A[0] * u * h + B[0] * v * h, cy + A[1] * u * h + B[1] * v * h]; }
      if (ring){ ctx.strokeStyle = ring; ctx.lineWidth = rw || 1.5; ctx.beginPath(); ctx.arc(x, y, 18 * s, 0, 6.2832); ctx.stroke(); }
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3.6 * s; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
      var p0 = pt(-0.5, 0), p1 = pt(0.5, 0), p2 = pt(0.5, 0.55), p3 = pt(0.02, 0), p4 = pt(0.02, 0.42);
      ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.moveTo(p3[0], p3[1]); ctx.lineTo(p4[0], p4[1]); ctx.stroke(); ctx.restore();
    }
    function unit(v){ var l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; }
    function eye(ctx, x, y, ang){ ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = "#ffffff"; ctx.strokeStyle = D.INK; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.quadraticCurveTo(0, -10, 12, 0); ctx.quadraticCurveTo(0, 10, -12, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = D.INK; ctx.beginPath(); ctx.arc(3.5, 0, 4.2, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(4.8, -1.4, 1.2, 0, 6.2832); ctx.fill(); ctx.restore(); }
    /* trajet réel de la lumière pour une image : de l'œil vers l'image, on « déplie » les réflexions */
    function rayPath(q, E, O, T){
      var Tr = T * D2R, chain = [], cur = q; while (cur && cur.par){ chain.push(cur); cur = cur.par; }
      var pts = [E], from = E;
      for (var j = 0; j < chain.length; j++){
        var I = chain[j], m = I.last, n = m === 0 ? [0, 1] : [Math.sin(Tr), -Math.cos(Tr)], dm = m === 0 ? [1, 0] : [Math.cos(Tr), Math.sin(Tr)];
        var dx = I.p[0] - from[0], dy = I.p[1] - from[1], den = dx * n[0] + dy * n[1]; if (Math.abs(den) < 1e-9) return null;
        var s = -(from[0] * n[0] + from[1] * n[1]) / den; if (s <= 1e-6 || s >= 1) return null;
        var Pm = [from[0] + s * dx, from[1] + s * dy], along = Pm[0] * dm[0] + Pm[1] * dm[1]; if (along < 0.02 || along > LM) return null;
        pts.push(Pm); from = Pm;
      }
      pts.push(O); return pts.reverse();   /* objet → miroirs → œil */
    }
    function render(){
      var ctx = c.ctx, V = view(), W = V.W, H = V.H, T = st.ta, Tr = T * D2R, i;
      var oa = st.af * Tr, ox = st.r * Math.cos(oa), oy = st.r * Math.sin(oa), raw = mirrorImages(T, ox, oy), imgs = [], settled = st.ta === +th.value;
      var tol = 0.05 * st.r; raw.forEach(function(q){ if (Math.hypot(q.p[0] - ox, q.p[1] - oy) < tol) return; if (!imgs.some(function(z){ return Math.hypot(z.p[0] - q.p[0], z.p[1] - q.p[1]) < tol; })) imgs.push(q); });
      var Nf = 360 / +th.value - 1, f = phi(T), s = D.clamp(Math.sqrt(5 / (imgs.length + 2)), 0.62, 1.05) * Math.min(1.45, V.sc / 125);
      function rot(v){ return [v[0] * Math.cos(f) - v[1] * Math.sin(f), -(v[0] * Math.sin(f) + v[1] * Math.cos(f))]; }
      c.clear(); D.bg(ctx, W, H, 22);
      var O = P(V, 0, 0, T);
      /* espace réel (entre les miroirs) légèrement teinté */
      ctx.fillStyle = "rgba(255,248,232,.85)"; ctx.beginPath(); ctx.moveTo(O[0], O[1]); for (i = 0; i <= 30; i++){ var qa = P(V, LM * Math.cos(Tr * i / 30), LM * Math.sin(Tr * i / 30), T); ctx.lineTo(qa[0], qa[1]); } ctx.closePath(); ctx.fill();
      /* cercle des images */
      ctx.strokeStyle = "rgba(95,107,122,.55)"; ctx.lineWidth = 1.2; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(O[0], O[1], st.r * V.sc, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]);
      /* images */
      geo = {imgs:[], o:null, e:null};
      if (st.hi >= imgs.length) st.hi = 0;
      imgs.forEach(function(q, n){ var sp = P(V, q.p[0], q.p[1], T), col = q.n % 2 ? ODD : EVEN;
        var bq = unit(rot(q.b)); glyphF(ctx, sp[0], sp[1], unit(rot(q.a)), [-bq[0], -bq[1]], s, col, col, n === st.hi && settled ? 3 : 1.5);
        var rr = Math.hypot(q.p[0], q.p[1]) || 1, e = P(V, q.p[0] / rr * (st.r + 0.2), q.p[1] / rr * (st.r + 0.2), T);
        D.T(ctx, String(q.n), e[0], e[1] + 0.5, {s:13, w:800, c:col, halo:"rgba(255,255,255,.9)"});
        geo.imgs.push({s:sp, q:q}); });
      /* miroirs : face réfléchissante vers l'intérieur, hachures au dos */
      [0, Tr].forEach(function(am, j){
        var A = P(V, 0, 0, T), B = P(V, LM * Math.cos(am), LM * Math.sin(am), T), nIn = j === 0 ? [0, 1] : [Math.sin(Tr), -Math.cos(Tr)];
        var back = rot([-nIn[0], -nIn[1]]), bl = Math.hypot(back[0], back[1]) || 1, bx = back[0] / bl, by = back[1] / bl, L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L;
        ctx.strokeStyle = "rgba(19,35,58,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); for (var q = 8; q < L; q += 8){ var px = A[0] + ux * q, py = A[1] + uy * q; ctx.moveTo(px + bx * 2, py + by * 2); ctx.lineTo(px + bx * 9 - ux * 5, py + by * 9 - uy * 5); } ctx.stroke();
        ctx.lineCap = "round"; ctx.strokeStyle = "#5a6b80"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
        ctx.strokeStyle = "#dfe8f2"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(A[0] - bx * 1.2, A[1] - by * 1.2); ctx.lineTo(B[0] - bx * 1.2, B[1] - by * 1.2); ctx.stroke(); ctx.lineCap = "butt";
      });
      D.ball(ctx, O[0], O[1], 5, "#3a4656");
      /* angle θ */
      if (T < 179){ ctx.strokeStyle = D.ORANGE; ctx.lineWidth = 2; ctx.beginPath(); for (i = 0; i <= 24; i++){ var qq = P(V, 0.16 * Math.cos(Tr * i / 24), 0.16 * Math.sin(Tr * i / 24), T); if (i) ctx.lineTo(qq[0], qq[1]); else ctx.moveTo(qq[0], qq[1]); } ctx.stroke();
        var ql = P(V, 0.29 * Math.cos(Tr / 2), 0.29 * Math.sin(Tr / 2), T); D.T(ctx, "θ = " + Math.round(T) + "°", ql[0], ql[1], {s:13, w:800, c:"#a85d00", halo:"rgba(255,248,232,.95)"}); }
      /* objet et œil */
      var oS = P(V, ox, oy, T), fo = rot([-0.98, 0.2]), fl = Math.hypot(fo[0], fo[1]);
      var eu = st.er * Math.cos(st.ea * Tr), ev = st.er * Math.sin(st.ea * Tr), eS = P(V, eu, ev, T);
      /* trajet de la lumière pour l'image choisie */
      var sel = imgs[st.hi], path = sel && settled ? rayPath(sel, [eu, ev], [ox, oy], T) : null;
      if (!path && !st.pick && settled && imgs.length > 1) st.ht = Math.max(st.ht, 2.1);
      var bo = unit(rot([-0.98, 0.2])); glyphF(ctx, oS[0], oS[1], unit(rot([0.2, 0.98])), [-bo[0], -bo[1]], s, D.INK, "#c9a26a", 1.5); geo.o = oS;
      if (path){
        var sp2 = path.map(function(q){ return P(V, q[0], q[1], T); }), Isc = P(V, sel.p[0], sel.p[1], T), last = sp2[sp2.length - 2];
        var d0 = unit([sp2[1][0] - sp2[0][0], sp2[1][1] - sp2[0][1]]), st0 = [sp2[0][0] + d0[0] * 18 * s, sp2[0][1] + d0[1] * 18 * s];
        var dI = unit([Isc[0] - last[0], Isc[1] - last[1]]);
        D.line(ctx, [last, [Isc[0] - dI[0] * 18 * s, Isc[1] - dI[1] * 18 * s]], "rgba(95,107,122,.95)", 2, [5, 4]);
        D.arrow(ctx, st0[0], st0[1], sp2[1][0], sp2[1][1], D.INK, 2.4, 10);
        for (i = 1; i < sp2.length - 1; i++){ var en = sp2[i + 1]; if (i === sp2.length - 2){ var de = unit([en[0] - sp2[i][0], en[1] - sp2[i][1]]); en = [en[0] - de[0] * 13, en[1] - de[1] * 13]; } D.arrow(ctx, sp2[i][0], sp2[i][1], en[0], en[1], RAYG, 2.4, 10, [7, 5]); }
        var u = (st.T * 0.45) % 1; var pp = D.along(sp2, u); D.glow(ctx, pp[0], pp[1], 9, "#ffd27a", 0.9);
      }
      var oe = Math.atan2(O[1] - eS[1], O[0] - eS[0]); eye(ctx, eS[0], eS[1], oe); geo.e = eS;
      D.T(ctx, "objet", oS[0] + 18 * s + 6, oS[1] + 18 * s, {s:12, w:800, c:"#8a4a10", a:"left", halo:"rgba(255,248,232,.95)"});
      D.T(ctx, "œil", eS[0], eS[1] + 18, {s:12, w:800, c:D.INK, halo:"rgba(255,255,255,.9)"});
      /* carte : le nombre d'images en grand */
      var N = Nf, cnt = settled && Math.abs(Math.round(N) - N) < 1e-9 ? N : imgs.length, ch = V.mob ? 62 : 60;
      if (settled) D.head(ctx, 10, 10, W - 20, ch, cnt + (cnt > 1 ? " images" : " image"), "N = 360° / " + th.value + "° − 1 = " + S.fmt(N, 0), {bs:V.mob ? 22 : 24});
      else D.head(ctx, 10, 10, W - 20, ch, "θ = " + Math.round(T) + "°", "les miroirs tournent autour de la charnière", {bs:V.mob ? 22 : 24});
      var hintOn = st.hint && !demo.on;
      if (path) D.T(ctx, "trajet vers l'image " + sel.n + (V.mob ? "" : sel.n > 1 ? " (" + sel.n + " réflexions)" : " (1 réflexion)"), W - 24, 10 + (hintOn ? ch * 0.36 : ch / 2), {s:V.mob ? 11 : 12, w:800, a:"right", c:sel.n % 2 ? ODD : EVEN});
      if (hintOn) D.T(ctx, V.mob ? "glisse le F ou l'œil" : "glisse le F ou l'œil · touche une image", W - 24, 10 + ch * 0.7, {s:11, w:700, a:"right", c:D.MUT});
      /* légende */
      var ly = H - (V.mob ? 46 : 16), lx = 14;
      function leg(x, y, kind, txt){ if (kind === "dot1" || kind === "dot2"){ ctx.fillStyle = kind === "dot1" ? ODD : EVEN; ctx.beginPath(); ctx.arc(x + 9, y, 5, 0, 6.2832); ctx.fill(); }
        else D.line(ctx, [[x, y], [x + 18, y]], kind === "inc" ? D.INK : kind === "ref" ? RAYG : "rgba(95,107,122,.9)", kind === "pro" ? 1.4 : 2.2, kind === "ref" ? [5, 4] : kind === "pro" ? [2, 3] : null);
        return 22 + D.T(ctx, txt, x + 23, y, {s:11, w:700, c:D.MUT, a:"left"}) + 12; }
      var x = lx; x += leg(x, ly, "inc", "incident"); x += leg(x, ly, "ref", "réfléchi"); x += leg(x, ly, "pro", "prolongement");
      if (V.mob){ x = lx; ly += 22; }
      x += leg(x, ly, "dot1", "impair : inversée"); leg(x, ly, "dot2", "pair : rétablie");
      ro.set(0, th.value + " °"); ro.set(1, N + " image" + (N > 1 ? "s" : "")); ro.set(2, S.fmt(N, 0));
      nt.set(settled && cnt === N ? "Le nombre d'images (" + cnt + ") est bien 360°/" + th.value + "° − 1 = " + N + ". Déplace le F : il ne change pas. Les images sont toutes sur le cercle pointillé." + (path ? " La lumière qui fait voir l'image " + sel.n + " s'est réfléchie " + sel.n + " fois avant d'arriver à l'œil." : sel ? " Depuis cette position, l'œil ne voit pas l'image " + sel.n + " : déplace l'œil." : "") : "Les miroirs tournent sur leur charnière : compte les images quand ils s'arrêtent.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.ht += dt;
      if (demo.on){ st.dt += dt; if (st.dt > 5.2){ st.dt = 0; st.di = (st.di + 1) % SEQ.length; th.set(SEQ[st.di]); }
        st.af = 0.5 + 0.14 * Math.sin(st.T * 0.5); }
      if (!st.pick && st.ht > 2.2){ st.ht = 0; st.hi++; }
      var tg = +th.value; if (Math.abs(st.ta - tg) > 0.05){ st.ta += (tg - st.ta) * Math.min(1, dt * 5); if (Math.abs(st.ta - tg) < 0.25) st.ta = tg; }
      render();
    });
    lp.play();
  }
});

/* <v8 p4-c08-se-voir-entier> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : toi, le miroir, ton image ; incidente en noir, réfléchie en vert pointillé ; h = H/2 */
var M = D.M, H = 620, TOP = 2.1;
SFA.sim({
  id:"p4-c08-se-voir-entier", ch:"c08", tag:"Pour aller plus loin",
  titre:"Se voir en entier : quelle taille de miroir ?",
  resume:"Pour te voir de la tête aux pieds, il suffit d'un miroir de la moitié de ta taille, quelle que soit la distance.",
  but:"Glisse les deux bords du miroir (anneaux orange) : la partie de ton corps que tu vois est en vert. Puis avance ou recule en glissant la personne : rien ne change !",
  aRetenir:"Pour voir tout son corps, la hauteur du miroir doit être au moins la moitié de la taille de la personne, et son bord bas doit être au plus à la moitié de la hauteur des yeux. La distance au miroir n'intervient pas : l'image s'éloigne en même temps que toi.",
  piege:"Beaucoup pensent qu'en reculant, on voit plus de son corps. Faux : la partie visible ne dépend pas de la distance (l'image paraît plus petite, mais la portion de corps vue est la même).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, drag = null;
    var hp = k.slider("Ta taille H", 1.4, 2, 0.05, 1.7, "m", stop), hm = k.slider("Hauteur du miroir h", 0.2, 1.8, 0.05, 0.6, "m", function(){ borne("h"); stop(); }), bm = k.slider("Bord bas du miroir (au-dessus du sol)", 0, 1.2, 0.05, 0.6, "m", function(){ borne("b"); stop(); }), ds = k.slider("Distance au miroir d", 0.5, 2, 0.1, 1.5, "m", stop);
    var demo = D.demo(k, function(){ hp.set(1.7); drive(0); }), ro = k.readouts(["Tu vois ton corps", "Miroir minimal H/2", "Bord bas maximal"]), nt = D.note(k), v = {H:1.7, h:0.6, b:0.6, d:1.5};
    function q5(x){ return Math.round(x * 20) / 20; }
    /* le haut du miroir reste sur le mur dessiné (2,10 m) */
    function borne(q){ if (+bm.value + +hm.value > TOP + 1e-6){ if (q === "h") bm.set(q5(TOP - hm.value)); else hm.set(q5(TOP - bm.value)); } }
    function lire(){ v = {H:+hp.value, h:+hm.value, b:+bm.value, d:+ds.value}; }
    function stop(){ demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ var b = va(t, [[7.4, 0.6], [9, 0.8], [27, 0.8], [28, 0.6]]), top = va(t, [[7.4, 1.2], [9, 1.2], [12.8, 1.2], [14.4, 1.65], [27, 1.65], [28, 1.2]]);
      v = {H:1.7, h:top - b, b:b, d:va(t, [[17.6, 1.5], [18.9, 0.6], [19.5, 0.6], [21.4, 2], [22, 2], [22.9, 1.5]])}; hm.set(q5(v.h)); bm.set(q5(v.b)); ds.set(Math.round(v.d * 10) / 10); }
    var TI = [[0, "Quel miroir pour te voir entier ?"],
      [3.4, [["Miroir de 0,60 m : "], ["pas de tête", "RO"]], ["tu te vois jusqu'à 0,80 m du sol, pas plus haut", "tu te vois jusqu'à 0,80 m du sol"]],
      [7.4, [["Sous 0,80 m : "], ["miroir inutile", "RO"]], ["la lumière de tes pieds se réfléchit à mi-hauteur de tes yeux", "tes pieds : réflexion à mi-hauteur des yeux"]],
      [12.8, [["Haut à 1,65 m : "], ["tu vois ta tête", "VE"]], ["à mi-chemin entre tes yeux et le haut de ta tête", "entre tes yeux et le haut de ta tête"]],
      [17.4, [["Avance, recule : "], ["rien ne change", "VE"]], ["ton image avance et recule autant que toi"]],
      [22.9, [["Il suffit de "], ["la moitié de ta taille", "RO"]], ["1,70 m ÷ 2 = 0,85 m, à toute distance"]]];
    /* silhouette de profil, tournée vers la droite ; x et y en fraction de la taille, œil en x = 0,036 */
    var SIL = [[0.012, 1], [0.045, 0.982], [0.058, 0.955], [0.059, 0.938], [0.074, 0.915], [0.062, 0.908], [0.062, 0.896], [0.055, 0.880], [0.028, 0.872], [0.022, 0.848], [0.036, 0.815], [0.060, 0.755], [0.058, 0.690], [0.050, 0.620], [0.056, 0.545], [0.060, 0.470], [0.052, 0.380], [0.046, 0.290], [0.040, 0.215], [0.026, 0.120], [0.026, 0.055], [0.060, 0.030], [0.096, 0.018], [0.098, 0], [0.040, 0], [-0.040, 0], [-0.046, 0.030], [-0.036, 0.075], [-0.046, 0.165], [-0.052, 0.215], [-0.034, 0.290], [-0.050, 0.390], [-0.068, 0.490], [-0.064, 0.545], [-0.040, 0.620], [-0.052, 0.700], [-0.066, 0.775], [-0.056, 0.825], [-0.030, 0.852], [-0.036, 0.878], [-0.058, 0.910], [-0.060, 0.950], [-0.034, 0.988]];
    function trace(x, P, f){ var n = P.length, i, Q = P.map(f); x.moveTo(Q[0][0], Q[0][1]); for (i = 0; i < n; i++){ var a = Q[(i + n - 1) % n], b = Q[i], e = Q[(i + 1) % n], g = Q[(i + 2) % n], z = 1 / 6; x.bezierCurveTo(b[0] + (e[0] - a[0]) * z, b[1] + (e[1] - a[1]) * z, e[0] - (g[0] - b[0]) * z, e[1] - (g[1] - b[1]) * z, e[0], e[1]); } x.closePath(); }
    /* personne : sens = 1 regarde à droite, −1 = image ; [lo ; hi] partie vue, en vert ; le reste en gris */
    function corps(ctx, xe, y0, sy, Hp, sens, lo, hi, image){ var sc = Hp * sy, f = function(p){ return [xe + sens * (p[0] - 0.036) * sc, y0 - p[1] * sc]; }, w = 0.16 * sc, yL = y0 - lo * sy, yH = y0 - hi * sy, vu = hi > lo;
      function bande(a, b, fn){ if (b - a < 0.3) return; ctx.save(); ctx.beginPath(); ctx.rect(xe - w, a, 2 * w, b - a); ctx.clip(); fn(); ctx.restore(); }
      function dess(col, fond, ep, dash, al){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.beginPath(); trace(ctx, SIL, f); ctx.fillStyle = M.col(ctx, fond); ctx.fill(); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = ep; ctx.lineJoin = "round"; if (dash) ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]);
          /* bras, main, ceinture, cheveux, oreille */
          ctx.lineWidth = ep * 0.8; ctx.lineCap = "round"; ctx.beginPath(); [[-0.030, 0.800], [-0.034, 0.720], [-0.026, 0.640], [-0.004, 0.560], [0.012, 0.490], [0.022, 0.462]].map(f).forEach(function(q, i){ ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); [[0.030, 0.480], [0.026, 0.560], [0.012, 0.640], [0.010, 0.720], [0.012, 0.790]].map(f).forEach(function(q, i){ ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.moveTo(f([0.022, 0.462])[0], f([0.022, 0.462])[1]); ctx.lineTo(f([0.034, 0.455])[0], f([0.034, 0.455])[1]); ctx.lineTo(f([0.030, 0.480])[0], f([0.030, 0.480])[1]); ctx.stroke();
          ctx.beginPath(); trace(ctx, [[0.012, 1], [0.045, 0.982], [0.056, 0.958], [0.020, 0.962], [-0.002, 0.945], [-0.014, 0.915], [-0.034, 0.880], [-0.058, 0.910], [-0.060, 0.950], [-0.034, 0.988]], f); ctx.fillStyle = M.col(ctx, col); ctx.globalAlpha *= 0.55; ctx.fill(); ctx.restore(); }); }
      var haut = y0 - sc - 6, bas = y0 + 3, gris = function(){ dess("GR", M.pale(ctx, "GR", 0.86), image ? 1.3 : 1.7, image ? [3, 4] : null, image ? 0.6 : 1); };
      if (!vu){ bande(haut, bas, gris); } else { var a = hi >= Hp - 1e-6 ? haut : yH, b = lo <= 1e-6 ? bas : yL; bande(haut, a, gris); bande(b, bas, gris); bande(a, b, function(){ dess(image ? "VE" : "EN", M.pale(ctx, "VE", 0.78), image ? 1.5 : 1.9, image ? [6, 3] : null, 1); }); }
      var o = f([0.036, 0]); D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(o[0], y0 - (Hp - 0.1) * sy, image ? 2.2 : 3.4, 0, 6.2832); ctx.fillStyle = M.col(ctx, image ? "GR" : "EN"); ctx.fill(); }); }
    function prox(p){ var b = null, bd = 30; [["haut", G.mx, G.yT], ["bas", G.mx, G.yB]].forEach(function(z){ var d = Math.hypot(p.x - z[1], p.y - z[2]); if (d < bd){ bd = d; b = z[0]; } }); if (!b && G.xp != null && Math.abs(p.x - G.xp + 6) < 34 && p.y > G.yh - 10 && p.y < G.y0 + 26) b = "toi"; return b; }
    c.pointer(function(type, q){ var p = V.pt(q), y; if (G.y0 == null) return; if (type === "move"){ var z = prox(p); c.cv.style.cursor = z === "toi" ? "ew-resize" : z ? "ns-resize" : "default"; return; }
      if (type === "down"){ drag = prox(p); if (drag){ var d0 = {h:q5(v.h), b:q5(v.b), d:v.d}; G.dx = p.x - G.xp; stop(); } }
      if (type === "drag" && drag){ y = (G.y0 - p.y) / G.sy; if (drag === "toi") ds.set(D.clamp(Math.round((G.mx - p.x + G.dx) / G.sx * 10) / 10, 0.5, 2));
        if (drag === "haut") hm.set(q5(D.clamp(y, v.b + 0.2, Math.min(TOP, v.b + 1.8)) - v.b)); if (drag === "bas"){ var top = v.b + v.h, n = q5(D.clamp(y, Math.max(0, top - 1.8), Math.min(1.2, top - 0.2))); bm.set(n); hm.set(q5(top - n)); } lire(); }
      if (type === "up") drag = null; });
    function F2(z){ return D.fx(z, 2); }
    function F3(z){ return D.fx(z, Math.abs(z * 100 - Math.round(z * 100)) < 1e-6 ? 2 : 3); }
    /* point qui court sur un trajet corps → miroir → œil */
    function grain(ctx, P, u){ var a = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]), b = Math.hypot(P[2][0] - P[1][0], P[2][1] - P[1][1]), s = u * (a + b), i = s < a ? 0 : 1, w = i ? (s - a) / b : s / a; M.pt(ctx, D.lerp(P[i][0], P[i + 1][0], w), D.lerp(P[i][1], P[i + 1][1], w), i ? "VE" : "EN", 3.6); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, mob = W < 420, h = D.titre(t, TI), ye = v.H - 0.1, top = v.b + v.h, lo = Math.max(0, 2 * v.b - ye), hi = Math.min(v.H, 2 * top - ye), vu = hi > lo + 1e-6, full = lo <= 1e-6 && hi >= v.H - 1e-6, su = on ? t > 14.4 : 1;
      M.page(ctx, W, H); var s2 = F2(lo) + " m à " + F2(hi) + " m";
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (full) M.head(ctx, W, [["Tu te vois "], ["en entier", "VE"]], ["le miroir couvre les deux points de réflexion, à toute distance", "et cela à toute distance"]); else if (vu) M.head(ctx, W, [["Tu vois de "], [s2, "RO"]], [lo > 1e-6 ? hi < v.H - 1e-6 ? "ni tes pieds ni le haut de ta tête" : "le bas du miroir est trop haut pour voir tes pieds" : "le haut du miroir est trop bas pour voir toute ta tête", lo > 1e-6 ? hi < v.H - 1e-6 ? "ni les pieds ni la tête" : "miroir trop haut pour voir tes pieds" : "miroir trop bas pour voir ta tête"]); else M.head(ctx, W, "Tu ne te vois pas", ["le miroir est trop bas ou trop haut pour tes yeux"]);
      /* formule : toujours à la même place */
      M.eq(ctx, su ? [["*h*_{min}", "OR"], " = ", {f:[[["*H*", "BL"]], ["2"]]}, " = ", {f:[[[F2(v.H) + " m", "BL"]], ["2"]]}, " = ", [F3(v.H / 2) + " m", "RO"]] : [["*h*_{min}", "OR"], " = ", ["?", "RO"]], W / 2, 114, {s:mob ? 30 : 34, mx:W - 40});
      var y0 = H - 82, sy = Math.min((y0 - 166) / TOP, mob ? 172 : 181), mx = Math.round(W / 2), sx = (W / 2 - 34 - 0.10 * 2 * sy) / 2, xp = mx - v.d * sx, xi = mx + v.d * sx, Y = function(z){ return y0 - z * sy; }; G = {mx:mx, y0:y0, sy:sy, sx:sx, xp:xp, yT:Y(top), yB:Y(v.b), yh:Y(v.H), dx:G.dx};
      /* sol et mur */
      M.sol(ctx, 12, W - 12, y0, "GR"); M.line(ctx, [[mx, y0], [mx, Y(TOP) - 4]], M.pale(ctx, "GR", 0.45), 1.4);
      /* rayons limites : corps → miroir (noir), miroir → œil (vert pointillé), prolongement vers l'image (gris) */
      var R = []; if (vu) [lo, hi].forEach(function(z){ var ym = (z + ye) / 2; R.push([[xp, Y(z)], [mx, Y(ym)], [xp, Y(ye)], [xi, Y(z)]]); }); var al = 1;
      corps(ctx, xi, y0, sy, v.H, -1, lo, hi, true); R.forEach(function(r){ M.line(ctx, [r[1], r[3]], M.pale(ctx, "GR", 0.35), 1.2, [2, 4]); });
      corps(ctx, xp, y0, sy, v.H, 1, lo, hi, false);
      R.forEach(function(r){ M.line(ctx, [r[0], r[1]], "EN", 2); M.line(ctx, [r[1], r[2]], "VE", 2.2, [7, 5]); });
      /* miroir : trait épais, hachures au dos */
      var i, yT = Y(top), yB = Y(v.b); for (i = yT + 6; i < yB + 1; i += 8) M.line(ctx, [[mx + 2, i], [mx + 9, i - 6]], "OR", 1); M.line(ctx, [[mx, yT], [mx, yB]], "OR", 4.5);
      /* repères des deux points à couvrir */
      var rep = function(z, a){ if (a < 0.02) return; ctx.save(); ctx.globalAlpha *= a; M.line(ctx, [[mx - 9, Y(z)], [mx - 2, Y(z)]], "RO", 2.4); ctx.restore(); }, a1 = on ? D.u(t, 7.4, 8) * (1 - D.u(t, 27, 27.6)) : 1, a2 = on ? D.u(t, 12.8, 13.4) * (1 - D.u(t, 27, 27.6)) : 1; rep(ye / 2, a1); rep((ye + v.H) / 2, a2);
      /* mi-hauteur : deux longueurs égales le long du mur */
      var eg = on ? D.u(t, 9, 9.5) * (1 - D.u(t, 12.5, 12.9)) : 0; if (eg > 0){ ctx.save(); ctx.globalAlpha *= eg; M.line(ctx, [[xp + 8, Y(ye)], [mx, Y(ye)]], "GR", 1.2, [3, 4]); [[0, ye / 2], [ye / 2, ye]].forEach(function(q){ var X = mx + 16; M.fl(ctx, X, (Y(q[0]) + Y(q[1])) / 2, X, Y(q[0]) - 1, "EN", 1.2, 7); M.fl(ctx, X, (Y(q[0]) + Y(q[1])) / 2, X, Y(q[1]) + 1, "EN", 1.2, 7); M.line(ctx, [[X - 5, (Y(q[0]) + Y(q[1])) / 2 + 3], [X + 5, (Y(q[0]) + Y(q[1])) / 2 - 3]], "EN", 1.6); }); ctx.restore(); }
      R.forEach(function(r, j){ [0, 0.5].forEach(function(f){ grain(ctx, r, (T0 * 0.42 + f + j * 0.22) % 1); }); });
      /* hauteur du miroir */
      var pl = D.u(xi - mx, 62, 70), part = function(o, fn){ if (o > 0.02){ ctx.save(); ctx.globalAlpha *= o; fn(); ctx.restore(); } }, tx = F2(on ? q5(v.h) : v.h) + " m";
      part((1 - eg) * pl, function(){ M.T(ctx, tx, mx + 15, (yT + yB) / 2, {s:mob ? 16 : 18, c:"OR"}); }); part(1 - pl, function(){ M.T(ctx, "*h* = " + tx, mx, Y(TOP) - 14, {s:mob ? 16 : 18, c:"OR", a:"center"}); });
      /* taille, à gauche si la place le permet */
      var xh = xp - 0.11 * v.H * sy - 14, ah = D.u(xh, 28, 38); if (ah > 0.02){ ctx.save(); ctx.globalAlpha *= ah; M.fl(ctx, xh, Y(v.H / 2), xh, y0 - 1, "BL", 1.3, 8); M.fl(ctx, xh, Y(v.H / 2), xh, Y(v.H), "BL", 1.3, 8); M.T(ctx, xh > (mob ? 68 : 74) ? F2(v.H) + " m" : "*H*", xh - 7, Y(v.H / 2), {s:mob ? 15 : 17, c:"BL", a:"right"}); ctx.restore(); }
      M.T(ctx, "toi", xp - 6, Y(v.H) - 15, {s:16, st:"i", a:"center"}); M.T(ctx, "ton image", Math.min(W - 44, xi + 6), Y(v.H) - 15, {s:16, st:"i", c:"GR", a:"center"});
      /* distances égales */
      [[xp, "EN"], [xi, "GR"]].forEach(function(q){ var a = Math.min(q[0], mx) + (q[0] > mx ? 2 : 0), b = Math.max(q[0], mx) - (q[0] > mx ? 0 : 2), m = (a + b) / 2, yd = y0 + 18; M.fl(ctx, m, yd, a, yd, q[1], 1.2, 7); M.fl(ctx, m, yd, b, yd, q[1], 1.2, 7); M.T(ctx, D.fx(v.d, 1) + " m", D.clamp(m, q[0] > mx ? mx + 24 : 0, q[0] > mx ? W : mx - 24), yd + 14, {s:15, c:q[1], a:"center"}); });
      if (!on){ M.poi(ctx, mx, yT, "OR", 7.5, drag ? null : T0); M.poi(ctx, mx, yB, "OR", 7.5, drag ? null : T0); }
      M.leg(ctx, W, H - 22, [["*H* : ta taille", "BL"], ["*h* : le miroir", "OR"], [mob ? "ce que tu vois" : "ce que tu vois de toi", "VE"]], mob ? 14.5 : 16); V.end();
      ro.set(0, vu ? full ? "en entier" : "de " + s2 : "pas du tout"); ro.set(1, su ? F3(v.H / 2) + " m" : "?"); ro.set(2, on && t < 9 ? "?" : F3(ye / 2) + " m");
      nt(on ? t < 7.4 ? "Un rayon part de ton corps (noir), se réfléchit sur le miroir, puis entre dans ton œil (vert)." : "Tes yeux sont à " + F2(ye) + " m du sol. Le dessin est resserré en largeur." : full ? "Tu te vois en entier. La distance (" + D.fx(v.d, 1) + " m) ne change pas ce résultat." : vu ? "Il manque " + [lo > 1e-6 ? "le bas du corps (jusqu'à " + F2(lo) + " m)" : "", hi < v.H - 1e-6 ? "le haut du corps (au-dessus de " + F2(hi) + " m)" : ""].filter(Boolean).join(" et ") + ". Les traits rouges montrent où le miroir doit arriver." : "Aucun rayon parti de ton corps n'arrive à tes yeux par ce miroir. Les traits rouges montrent où il doit arriver.", on || full ? "" : "warn"); }
    k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c08-se-voir-entier> */
})();
