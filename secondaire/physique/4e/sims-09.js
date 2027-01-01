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
/* Physique 4e · chapitre 9 · Réfraction, réflexion totale et dispersion */
(function(){
var D2R = Math.PI / 180, R2D = 180 / Math.PI;
var MED = [["air","Air (n = 1,00)",1.00],["eau","Eau (n = 1,33)",1.33],["verre","Verre (n = 1,50)",1.50],["diam","Diamant (n = 2,42)",2.42]];
function nOf(k){ return MED.filter(function(m){ return m[0] === k; })[0][2]; }
/* fibre (modèle 2D agrandi) : axe = segment droit, arc de cercle (rayon Rb, angle phi, vers le haut), segment droit.
   Tracé du rayon pas à pas ; à chaque contact avec la gaine : réflexion totale si i ≥ angle limite, sinon fuite
   (rayon réfracté dans la gaine) et réflexion partielle (Fresnel, lumière non polarisée). */
function fibreGeom(x0, y0, L1, Rb, phi, L2){
  var g = {x0:x0, y0:y0, L1:L1, Rb:Rb, phi:phi, L2:L2, bend:Rb > 0 && phi > 0};
  g.Cx = x0 + L1; g.Cy = y0 - Rb;
  if (g.bend){ g.Ex = g.Cx + Rb * Math.sin(phi); g.Ey = g.Cy + Rb * Math.cos(phi); g.dx = Math.cos(phi); g.dy = -Math.sin(phi); }
  else { g.Ex = x0 + L1; g.Ey = y0; g.dx = 1; g.dy = 0; }
  g.len = L1 + (g.bend ? Rb * phi : 0) + L2;
  return g;
}
/* point de l'axe le plus proche : renvoie [distance, cx, cy, s (abscisse le long de l'axe)] */
function fibreNear(g, px, py){
  var best = null;
  function cand(d, cx, cy, s){ if (!best || d < best[0]) best = [d, cx, cy, s]; }
  var t = Math.max(-1e9, Math.min(g.L1, px - g.x0)); cand(Math.hypot(px - g.x0 - t, py - g.y0), g.x0 + t, g.y0, t);
  if (g.bend){ var vx = px - g.Cx, vy = py - g.Cy, th = Math.atan2(vx, vy), r = Math.hypot(vx, vy);
    if (th >= 0 && th <= g.phi && r > 1e-9) cand(Math.abs(r - g.Rb), g.Cx + g.Rb * vx / r, g.Cy + g.Rb * vy / r, g.L1 + g.Rb * th); }
  var u = Math.max(0, (px - g.Ex) * g.dx + (py - g.Ey) * g.dy); cand(Math.hypot(px - g.Ex - u * g.dx, py - g.Ey - u * g.dy), g.Ex + u * g.dx, g.Ey + u * g.dy, g.L1 + (g.bend ? g.Rb * g.phi : 0) + u);
  return best;
}
function fibreTrace(g, w, n1, n2, r1){
  var thc = Math.asin(n2 / n1), x = g.x0, y = g.y0, dx = Math.cos(r1), dy = -Math.sin(r1), I = 1, st = 0.5;
  var segs = [], leaks = [], hits = [], sx = x, sy = y, minI = 90, exited = false;
  for (var it = 0; it < 20000 && I > 0.004; it++){
    var nx = x + dx * st, ny = y + dy * st, nb = fibreNear(g, nx, ny);
    if (nb[3] >= g.len){ segs.push([sx, sy, nx, ny, I]); exited = true; break; }
    if (nb[0] >= w){
      var ax = x, ay = y, bx2 = nx, by2 = ny;
      for (var k = 0; k < 24; k++){ var mx = (ax + bx2) / 2, my = (ay + by2) / 2; if (fibreNear(g, mx, my)[0] < w){ ax = mx; ay = my; } else { bx2 = mx; by2 = my; } }
      var hb = fibreNear(g, ax, ay), ox = ax - hb[1], oy = ay - hb[2], on = Math.hypot(ox, oy) || 1; ox /= on; oy /= on;
      var ci = dx * ox + dy * oy, inc = Math.acos(Math.max(-1, Math.min(1, ci))) * 180 / Math.PI;
      segs.push([sx, sy, ax, ay, I]); hits.push([ax, ay, inc]); minI = Math.min(minI, inc);
      if (inc < thc * 180 / Math.PI - 1e-9){
        var si = Math.sqrt(1 - ci * ci), stt = n1 / n2 * si, ct = Math.sqrt(1 - stt * stt), tx = n1 / n2 * (dx - ci * ox) + ct * ox, ty = n1 / n2 * (dy - ci * oy) + ct * oy;
        var rs = (n1 * ci - n2 * ct) / (n1 * ci + n2 * ct), rp = (n2 * ci - n1 * ct) / (n2 * ci + n1 * ct), R = (rs * rs + rp * rp) / 2;
        leaks.push([ax, ay, tx, ty, I * (1 - R)]); I *= R;
      }
      dx -= 2 * ci * ox; dy -= 2 * ci * oy; x = ax - ox * 0.05; y = ay - oy * 0.05; sx = x; sy = y; continue;
    }
    if (nb[3] < -1){ segs.push([sx, sy, nx, ny, I]); break; }
    x = nx; y = ny;
  }
  return {segs:segs, leaks:leaks, hits:hits, minI:minI, out:exited ? I : 0, exited:exited, thc:thc * 180 / Math.PI};
}

SFA.sim({
  id:"p4-c09-snell", ch:"c09", tag:"Classique",
  titre:"Réfraction à la surface de deux milieux",
  resume:"Un rayon qui passe de l'air à l'eau, du verre à l'air… : angle, loi de Snell-Descartes et réflexion totale.",
  but:"Glisse le laser (poignée jaune) pour changer l'angle. Choisis les deux milieux et l'angle d'incidence. Regarde le rayon réfracté, le rayon réfléchi, le rapporteur et le graphique de r en fonction de i.",
  aRetenir:"Loi de Snell-Descartes : n₁·sin i = n₂·sin r (angles mesurés par rapport à la NORMALE). Vers un milieu plus réfringent (n plus grand), le rayon se rapproche de la normale ; vers un milieu moins réfringent, il s'en éloigne. Si n₁·sin i > n₂, il n'y a plus de rayon réfracté : réflexion totale.",
  piege:"Le rayon ne se rapproche pas toujours de la normale : cela dépend du sens (n₁ < n₂ ou n₁ > n₂). Et l'angle limite n'existe que dans le sens milieu plus réfringent → moins réfringent (eau → air, verre → air).",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.7, 0.95), g1 = PX.canvas(k, 0.45, 0.62), Gs = {}, st = {s:0, hint:true};
    var m1 = k.select("Milieu du haut (n₁)", MED.map(function(m){ return [m[0], m[1]]; }), "air");
    var m2 = k.select("Milieu du bas (n₂)", MED.map(function(m){ return [m[0], m[1]]; }), "eau");
    k.button("⇅ Échanger les milieux", function(){ var a = m1.value; m1.set(m2.value); m2.set(a); });
    var ang = k.slider("Angle d'incidence i", 0, 89, 1, 40, "°", function(){ st.hint = false; });
    var ro = k.readouts(["Angle de réfraction r", "Angle limite", "n₁·sin i", "n₂·sin r"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ st.s = (st.s + dt * 0.9) % 1; k.redraw(); }); lp.play();
    var TINT = {air:[236,244,252], eau:[150,198,238], verre:[168,214,210], diam:[200,176,238]};
    PX.drag(k, c, function(){ return [{x:Gs.x, y:Gs.y, r:14, set:function(px, py){ st.hint = false; ang.set(Math.max(0, Math.min(89, Math.round(Math.atan2(-(px - Gs.cx), -(py - Gs.cy)) * R2D)))); }}]; });
    function pulses(c, x1, y1, x2, y2, col, n){
      for (var j = 0; j < n; j++){ var f = (st.s + j / n) % 1; S.draw.glow(c, x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, 11, col, 0.95); }
    }
    k.draw(function(){
      var n1 = nOf(m1.value), n2 = nOf(m2.value), I = ang.value * D2R, s = n1 * Math.sin(I) / n2, tir = s > 1, ctx = c.ctx, ph = PX.phone(c);
      var cx = c.W / 2, cy = c.H / 2, L = Math.min(c.W * 0.42, c.H * 0.44), t1 = TINT[m1.value], t2 = TINT[m2.value];
      c.clear();
      ctx.fillStyle = PX.lin(c, 0, 0, 0, cy, [[0, "rgba(" + t1 + ",.55)"], [1, "rgba(" + t1 + ",.9)"]]); ctx.fillRect(0, 0, c.W, cy);
      ctx.fillStyle = PX.lin(c, 0, cy, 0, c.H, [[0, "rgba(" + t2 + ",1)"], [1, "rgba(" + t2.map(function(v){ return Math.round(v * 0.82); }) + ",1)"]]); ctx.fillRect(0, cy, c.W, c.H - cy);
      if (m2.value === "eau"){ ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1.4; for (var w = 0; w < 4; w++){ ctx.beginPath(); for (var xx = 0; xx <= c.W; xx += 6) ctx[xx ? "lineTo" : "moveTo"](xx, cy + 8 + w * 22 + 2.5 * Math.sin(xx / 17 + w * 2 + st.s * 6.28)); ctx.stroke(); } }
      S.draw.line(c, 0, cy, c.W, cy, "#13233a", 3);
      /* normale + rapporteur */
      S.draw.line(c, cx, cy - L - 14, cx, cy + L + 14, "#5f6b7a", 1.4, [5, 4]);
      var Rp = L * 0.55; ctx.save(); ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.fillStyle = "rgba(15,27,45,.55)"; ctx.lineWidth = 1; ctx.font = "700 9.5px Mulish, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.beginPath(); ctx.arc(cx, cy, Rp, -Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, Rp, 0, Math.PI); ctx.stroke();
      for (var d = -90; d <= 90; d += 10){ var ur = d * D2R, big = d % 30 === 0; [-1, 1].forEach(function(sv){ var x1 = cx + Math.sin(ur) * Rp, y1 = cy - sv * Math.cos(ur) * Rp, x2 = cx + Math.sin(ur) * (Rp + (big ? 9 : 5)), y2 = cy - sv * Math.cos(ur) * (Rp + (big ? 9 : 5)); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); if (big && d !== -90 && d !== 90 && !ph) ctx.fillText(String(Math.abs(d)), cx + Math.sin(ur) * (Rp + 19), cy - sv * Math.cos(ur) * (Rp + 19)); }); }
      ctx.restore();
      var theta_c = n1 > n2 ? Math.asin(n2 / n1) * R2D : null;
      if (theta_c){ [-1, 1].forEach(function(sg){ var ur = theta_c * D2R; S.draw.line(c, cx + sg * Math.sin(ur) * (Rp - 6), cy - Math.cos(ur) * (Rp - 6), cx + sg * Math.sin(ur) * (Rp + 14), cy - Math.cos(ur) * (Rp + 14), P.red, 2.5); }); S.draw.label(c, "θc = " + S.fmt(theta_c, 1) + "°", cx + Math.sin(theta_c * D2R) * (Rp + 36), cy - Math.cos(theta_c * D2R) * (Rp + 30), {color:P.red, size:10.5}); }
      /* rayon incident */
      var ix = cx - L * Math.sin(I), iy = cy - L * Math.cos(I); Gs.x = ix; Gs.y = iy; Gs.cx = cx; Gs.cy = cy;
      ctx.save(); ctx.translate(ix, iy); ctx.rotate(-I); ctx.fillStyle = "#2c3a4e"; PX.rr(ctx, -9, -26, 18, 26, 4); ctx.fill(); ctx.fillStyle = P.red; ctx.fillRect(-3, -2, 6, 4); ctx.restore();
      S.draw.line(c, ix, iy, cx, cy, "rgba(255,170,40,.35)", 7); S.draw.line(c, ix, iy, cx, cy, P.amber, 2.6); pulses(c, ix, iy, cx, cy, "#ffd24a", 3);
      /* réfléchi */
      var rx = cx + L * Math.sin(I), ry = cy - L * Math.cos(I);
      S.draw.line(c, cx, cy, rx, ry, tir ? "rgba(192,50,29,.3)" : "rgba(192,50,29,.12)", tir ? 7 : 4); S.draw.line(c, cx, cy, rx, ry, tir ? P.red : "rgba(192,50,29,.5)", tir ? 2.6 : 1.4); if (tir) pulses(c, cx, cy, rx, ry, "#ff8a70", 3);
      var R;
      if (!tir){ R = Math.asin(s); var ex = cx + L * Math.sin(R), ey = cy + L * Math.cos(R);
        S.draw.line(c, cx, cy, ex, ey, "rgba(36,119,90,.3)", 7); S.draw.line(c, cx, cy, ex, ey, P.green, 2.6); pulses(c, cx, cy, ex, ey, "#7dffc0", 3);
        S.draw.line(c, cx, cy, cx + L * 0.85 * Math.sin(I), cy + L * 0.85 * Math.cos(I), "rgba(15,27,45,.3)", 1.2, [3, 4]);
        arcAng(c, cx, cy, Rp * 0.7, Math.PI / 2 + R, Math.PI / 2, P.green, "r = " + S.fmt(R * R2D, 0) + "°"); }
      arcAng(c, cx, cy, Rp * 0.7, -Math.PI / 2 - I, -Math.PI / 2, P.amber, "i = " + S.fmt(ang.value, 0) + "°");
      PX.grip(c, ix, iy - 0, P.amber, st.hint ? "tourne le laser" : null, 7);
      S.draw.label(c, "n₁ = " + S.fmt(n1, 2), 8, 14, {color:"#2c3a4e", align:"left", size:PX.fs(c, 12)}); S.draw.label(c, "n₂ = " + S.fmt(n2, 2), 8, c.H - 14, {color:"#2c3a4e", align:"left", size:PX.fs(c, 12)});
      if (tir) S.draw.label(c, "réflexion totale", c.W - 10, 14, {color:P.red, align:"right", size:12.5});
      g1.clear(); var ax = S.draw.axes(g1, {x0:0, x1:90, y0:0, y1:90, xl:"i (°)", yl:"r (°)", stepX:10, stepY:10});
      S.draw.line(g1, ax.X(0), ax.Y(0), ax.X(90), ax.Y(90), "#b8c0cc", 1.5, [5, 4]);
      if (theta_c){ g1.ctx.fillStyle = "rgba(180,35,24,.10)"; g1.ctx.fillRect(ax.X(theta_c), ax.T, ax.X(90) - ax.X(theta_c), ax.B - ax.T); P4.label(g1, "réflexion totale", ax.X((theta_c + 90) / 2), ax.Y(45), P.red); S.draw.line(g1, ax.X(theta_c), ax.B, ax.X(theta_c), ax.T, P.red, 1.5, [4, 3]); }
      S.draw.fn(g1, ax, function(x){ var q = n1 * Math.sin(x * D2R) / n2; return q > 1 ? NaN : Math.asin(q) * R2D; }, P.green, 3);
      if (!tir) S.draw.dot(g1, ax.X(ang.value), ax.Y(R * R2D), 6, P.red);
      ro.set(0, tir ? "aucun" : S.fmt(R * R2D, 1) + " °"); ro.set(1, theta_c ? S.fmt(theta_c, 1) + " °" : "n'existe pas"); ro.set(2, S.fmt(n1 * Math.sin(I), 3)); ro.set(3, tir ? "—" : S.fmt(n2 * Math.sin(R), 3));
      nt.set(tir ? "Réflexion totale : n₁·sin i = " + S.fmt(n1 * Math.sin(I), 2) + " dépasse n₂ = " + S.fmt(n2, 2) + ". Toute la lumière est réfléchie, selon la loi r = i." : n1 === n2 ? "Mêmes milieux : pas de déviation (r = i)." : n2 > n1 ? "Milieu 2 plus réfringent : le rayon se rapproche de la normale (r < i)." : "Milieu 2 moins réfringent : le rayon s'éloigne de la normale (r > i). Au-delà de l'angle limite, plus de rayon réfracté.", tir ? "warn" : "");
    });
    function arcAng(c, cx, cy, R, a1, a2, col, lab){
      var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(cx, cy, R, Math.min(a1, a2), Math.max(a1, a2)); ctx.stroke(); ctx.restore();
      var am = (a1 + a2) / 2; S.draw.label(c, lab, cx + (R + 24) * Math.cos(am), cy + (R + 24) * Math.sin(am), {color:col, size:PX.fs(c, 11)});
    }
  }
});

/* <v8 p4-c09-fenetre-snell> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » que l'on tourne : un bassin en coupe, une lampe sous l'eau ; un rayon se penche, puis fait le tour et dessine le disque par où sort la lumière */
var Q = D.Q, H = 620, D2R = Math.PI / 180, LH = 3.6, CS = 3.2, MG = 0.38;
SFA.sim({
  id:"p4-c09-fenetre-snell", ch:"c09", tag:"Réflexion totale",
  titre:"La fenêtre de Snell : voir le ciel depuis l'eau",
  resume:"Une lampe sous l'eau d'un bassin : la lumière ne sort que par un disque de la surface.",
  but:"Glisse le point où le rayon touche la surface pour le pencher, et la lampe pour changer sa profondeur. Glisse dans le vide pour tourner le bassin. Au-delà de l'angle limite, le rayon ne sort plus : il est totalement réfléchi.",
  aRetenir:"Une source placée sous la surface n'éclaire l'air que dans un disque de rayon R = h·tan θ<sub>c</sub>, avec sin θ<sub>c</sub> = n<sub>air</sub>/n. Pour l'eau, θ<sub>c</sub> ≈ 48,8° : un plongeur voit TOUT le ciel dans un cône d'environ 97° d'ouverture. Hors de ce cercle, la surface se comporte comme un miroir.",
  piege:"Plus la source est profonde, plus le disque est grand, mais l'angle limite ne change pas : il ne dépend que des milieux (eau → air : 48,8° ; verre → air : 41,8° ; diamant → air : 24,4°).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), N = {eau:1.33, verre:1.5, diam:2.42}, NOM = {eau:"eau", verre:"verre", diam:"diamant"};
    var md = k.seg("Milieu sous la surface", [["eau", "Eau (1,33)"], ["verre", "Verre (1,50)"], ["diam", "Diamant (2,42)"]], "eau", stop), hs = k.slider("Profondeur de la lampe h", 0.5, 3, 0.1, 2, "m", stop), is = k.slider("Angle du rayon i", 0, 80, 1, 30, "°", stop);
    var demo = D.demo(k, function(){ md.set("eau"); hs.set(2); orb.remet(); drive(0); }), ro = k.readouts(["Angle limite θ<sub>c</sub>", "Rayon du disque lumineux", "Ouverture du cône vu d'en dessous"]), nt = D.note(k), v = {n:1.33, h:2, i:0, az:0};
    var TC = Math.asin(1 / 1.33) / D2R;
    function lire(){ v = {n:N[md.value], h:+hs.value, i:+is.value, az:0}; var mx = Math.floor(Math.atan(4.85 / v.h) / D2R); if (v.i > mx){ v.i = mx; is.set(mx); } }
    function stop(){ if (!demo) return; if (demo.on) is.set(Math.round(v.i)); demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v = {n:1.33, h:2, i:va(t, [[3.2, 0], [5.2, 30], [8.4, 30], [10.4, TC], [13.4, TC], [14.6, 55], [17.6, 55], [18.4, TC - 0.02]]), az:D.ease(D.u(t, 18.4, 22.4)) * 2 * Math.PI}; is.set(Math.round(v.i)); }
    var RD = "#c8372d", GN = "#0f7a5c", OG = "#b45f06", TI = [[0, "Par où sort la lumière ?"],
      [3.2, [["Penchée de 30° : "], ["elle sort", GN]], ["et elle s'écarte encore : 41,7° dans l'air", "41,7° une fois dans l'air"]],
      [8.4, [["À 48,8° : "], ["elle rase l'eau", OG]], ["c'est l'angle limite entre l'eau et l'air", "c'est l'angle limite"]],
      [13.4, [["À 55° : "], ["elle ne sort plus", RD]], ["réflexion totale : la surface agit comme un miroir", "la surface agit comme un miroir"]],
      [17.9, "L'angle limite, tout autour", ["le rayon fait le tour et dessine un cercle", "le rayon dessine un cercle"]],
      [22.9, [["Elle sort par "], ["ce disque", GN]], ["rayon 2,28 m pour une lampe à 2 m de profondeur", "2,28 m de rayon, lampe à 2 m"]]];
    function prox(p){ if (G.A && p.x > G.A.L - 12 && p.x < G.A.R + 12 && p.y > G.A.T - 14 && p.y < G.A.B + 20) return "graphe"; if (G.hit && Math.hypot(p.x - G.hit[0], p.y - G.hit[1]) < 24) return "rayon"; if (G.lam && Math.hypot(p.x - G.lam[0], p.y - G.lam[1]) < 26) return "lampe"; return null; }
    c.pointer(function(type, q){ var p = V.pt(q), z = prox(p), Y = G.Y; if (!Y) return; if (orb.geste(type, p, z || p.y > G.yc)) return; if (type === "move"){ c.cv.style.cursor = z === "lampe" ? "ns-resize" : z ? "ew-resize" : p.y < G.yc ? "grab" : "default"; return; }
      if (type === "down" && z){ drag = z; stop(); }
      if (drag && (type === "drag" || (type === "down" && drag === "graphe"))){ if (drag === "lampe") hs.set(D.clamp(Math.round((p.y - Y.I(0, 0, CS)[1]) / Y.vz * 10) / 10, 0.5, 3)); else if (drag === "graphe") is.set(D.clamp(Math.round(G.A.ix(p.x)), 0, 80)); else { var m = Y.inv(p.x, p.y, CS); is.set(D.clamp(Math.round(Math.atan(Math.max(0, (m[0] - m[1]) * 0.70711) / v.h) / D2R), 0, 80)); } lire(); }
      if (type === "up") drag = null; });
    /* point du plan vertical d'azimut az, à la distance s de l'axe de la lampe */
    function pl(s, z, az){ var a = -Math.PI / 4 + (az || 0); return [s * Math.cos(a), s * Math.sin(a), z]; }
    function bord(az){ var a = -Math.PI / 4 + (az || 0); return (LH - 0.02) / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); }
    function decor(x, Y, mat){ var n = Y.n, eau = mat === "eau", T = {eau:["#d6eef8", "#c3e4f3", "#b4d9ec"], verre:["#d9f0ec", "#c9e6e1", "#badcd6"], diam:["#e8e4f8", "#dbd5f1", "#cdc6ea"]}[mat], i, j; if (n) T = {eau:["#234463", "#2a4e70", "#1f3e5b"], verre:["#23504f", "#2a5b59", "#1f4847"], diam:["#3b3566", "#443d75", "#342f5b"]}[mat];
      Y.socle(x, -LH - MG, LH, -LH - MG, LH, {sol:T[0], ep:0.28}); Y.poly(x, [[-LH, -LH, 0], [LH, -LH, 0], [LH, LH, 0], [-LH, LH, 0]], T[0]);
      for (i = 0; i < 12; i++) for (j = 0; j < 12; j++) if ((i + j) % 2) Y.poly(x, [[-LH + i * 0.6, -LH + j * 0.6, 0], [-LH + i * 0.6 + 0.6, -LH + j * 0.6, 0], [-LH + i * 0.6 + 0.6, -LH + j * 0.6 + 0.6, 0], [-LH + i * 0.6, -LH + j * 0.6 + 0.6, 0]], T[1]);
      /* deux parois du fond, carrelées, et la margelle */
      var top = CS + 0.14; Y.poly(x, [[-LH, -LH, 0], [LH, -LH, 0], [LH, -LH, top], [-LH, -LH, top]], T[1]); Y.poly(x, [[-LH, -LH, 0], [-LH, LH, 0], [-LH, LH, top], [-LH, -LH, top]], T[2]); x.save(); x.strokeStyle = n ? "rgba(255,255,255,.07)" : "rgba(255,255,255,.75)"; x.lineWidth = 1; for (i = 0; i <= 12; i++){ var e = -LH + i * 0.6; [[[e, -LH, 0], [e, -LH, top]], [[-LH, e, 0], [-LH, e, top]]].forEach(function(z){ var p = Y.I.apply(0, z[0]), q = Y.I.apply(0, z[1]); x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); }); } for (j = 1; j < 6; j++){ var p = Y.I(-LH, LH, j * 0.6), q = Y.I(-LH, -LH, j * 0.6), r = Y.I(LH, -LH, j * 0.6); x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.lineTo(r[0], r[1]); x.stroke(); } x.restore();
      var mc = n ? ["#5b6f8f", "#33476a", "#3f557a"] : ["#f3ead9", "#cbb896", "#dccbaa"]; Y.boite(x, -LH - MG, -LH - MG, top - 0.2, 2 * LH + MG, MG, 0.2, mc); Y.boite(x, -LH - MG, -LH, top - 0.2, MG, 2 * LH, 0.2, mc); Y.poly(x, [[-LH - MG, LH, 0], [-LH, LH, 0], [-LH, LH, top - 0.2], [-LH - MG, LH, top - 0.2]], n ? "#2a3d5e" : "#c2ae8b"); Y.poly(x, [[LH, -LH - MG, 0], [LH, -LH, 0], [LH, -LH, top - 0.2], [LH, -LH - MG, top - 0.2]], n ? "#34496d" : "#d3c19d"); x.save(); x.strokeStyle = n ? "rgba(0,0,0,.25)" : "rgba(150,125,85,.35)"; x.lineWidth = 1; for (i = 1; i < 9; i++){ var g = -LH - MG + i * 0.84; [[[g, -LH - MG, top], [g, -LH, top]], [[-LH - MG, g, top], [-LH, g, top]]].forEach(function(z){ var p = Y.I.apply(0, z[0]), q = Y.I.apply(0, z[1]); x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); }); } x.restore();
      /* échelle de piscine, contre la paroi du fond à gauche */
      if (eau){ var ec = n ? "#a9bdd8" : "#8fa0b4"; [1.3, 1.95].forEach(function(b){ Y.tige(x, [-LH + 0.16, b, CS - 1.75], [-LH + 0.16, b, CS + 0.75], 0.07, ec); Y.tige(x, [-LH + 0.16, b, CS + 0.75], [-LH - 0.24, b, CS + 0.75], 0.07, ec); Y.tige(x, [-LH - 0.24, b, CS + 0.75], [-LH - 0.24, b, CS + 0.14], 0.07, ec); }); for (i = 0; i < 5; i++) Y.tige(x, [-LH + 0.16, 1.3, CS - 1.65 + i * 0.42], [-LH + 0.16, 1.95, CS - 1.65 + i * 0.42], 0.06, ec); } }
    function seg(ctx, Y, p, q, col, w, dash, al){ var A = Y.I.apply(0, p), B = Y.I.apply(0, q); ctx.save(); if (al != null) ctx.globalAlpha *= al; D.line(ctx, [A, B], col, w, dash); ctx.restore(); }
    function fleche(ctx, Y, p, q, col, w, al){ var A = Y.I.apply(0, p), B = Y.I.apply(0, q); ctx.save(); if (al != null) ctx.globalAlpha *= al; D.arrow(ctx, A[0], A[1], B[0], B[1], col, w, w * 3.4); ctx.restore(); }
    /* vue du plongeur : 0° au centre, 90° au bord ; le ciel dans le disque, autour le reflet du fond */
    function oeil(ctx, x, y, R, tc, on, az, dk, T){ D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 6.2832); ctx.clip(); ctx.fillStyle = D.rad(ctx, x, y, R * 0.3, R, [[0, "#2f7fb5"], [1, "#123f6b"]]); ctx.fillRect(x - R, y - R, 2 * R, 2 * R); ctx.strokeStyle = "rgba(190,230,250,.20)"; ctx.lineWidth = 1; var i, r0 = R * tc / 90; for (i = 1; i < 7; i++){ ctx.beginPath(); ctx.arc(x, y, r0 + (R - r0) * i / 7, 0, 6.2832); ctx.stroke(); } for (i = 0; i < 24; i++){ var a = i * Math.PI / 12; ctx.beginPath(); ctx.moveTo(x + r0 * Math.cos(a), y + r0 * Math.sin(a)); ctx.lineTo(x + R * Math.cos(a), y + R * Math.sin(a)); ctx.stroke(); }
        if (on > 0.01){ ctx.globalAlpha = on; ctx.beginPath(); ctx.arc(x, y, r0, 0, 6.2832); ctx.clip(); ctx.fillStyle = D.rad(ctx, x, y, 0, r0, [[0, "#8fd0f7"], [0.75, "#c9ebfd"], [1, "#eefaff"]]); ctx.fillRect(x - R, y - R, 2 * R, 2 * R); [[-0.3, -0.28, 0.2], [-0.12, -0.34, 0.16], [0.3, 0.22, 0.17], [0.45, 0.15, 0.12]].forEach(function(z){ D.disc(ctx, x + (z[0] + 0.05 * Math.sin(T * 0.3)) * r0, y + z[1] * r0, z[2] * r0, "rgba(255,255,255,.85)"); }); D.disc(ctx, x + r0 * 0.34, y - r0 * 0.36, r0 * 0.13, "#ffd94a");
          /* tout l'horizon, tassé au bord */
          for (i = 0; i < 40; i++){ a = i * Math.PI / 20; var h = r0 * (0.06 + 0.05 * Math.abs(Math.sin(i * 2.7))); D.disc(ctx, x + (r0 - h * 0.3) * Math.cos(a), y + (r0 - h * 0.3) * Math.sin(a), h, i % 7 === 3 ? "#c9b08a" : "#5f9e63"); } }
        ctx.restore(); ctx.strokeStyle = dk ? "#4d6a93" : "#9fb7d3"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, R, 0, 6.2832); ctx.stroke(); if (on > 0.01){ ctx.strokeStyle = "#ffc61a"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(x, y, r0, 0, 6.2832); ctx.globalAlpha = on; ctx.stroke(); } }); }
    function A1(z){ return D.fx(z, 1) + "°"; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), mat = on ? "eau" : md.value, n = v.n, tc = Math.asin(1 / n) / D2R, tir = v.i > tc + 1e-6, r = tir ? null : Math.asin(Math.min(1, n * Math.sin(v.i * D2R))) / D2R, R = v.h * Math.tan(tc * D2R), yc = G.yc = 448;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, tir ? [["À " + D.nz(v.i, 0) + "° : "], ["réflexion totale", RD]] : [["À " + D.nz(v.i, 0) + "° : "], ["la lumière sort", GN]], [(tir ? "au-delà de l'angle limite, " : "sous l'angle limite, ") + A1(tc) + " ; disque de " + D.fx(R, 2) + " m de rayon", "limite " + A1(tc) + ", disque de rayon " + D.fx(R, 2) + " m"]);
      var SS = Math.min((W - 14) / 13.15, 31.5), Y = G.Y = Q.cadre(SS, W * 0.5 + 0.16 * SS, mob ? 304 : 322, dk, orb, [[-LH - MG, -LH - MG, CS + 0.14], [LH, -LH - MG, CS + 0.14], [-LH - MG, LH, CS + 0.9], [LH, LH, -0.4], [LH, -LH - MG, -0.4], [-LH - MG, LH, -0.4]], W, 84, yc - 6), L0 = [0, 0, CS - v.h];
      var ray = on ? D.u(t, 3.0, 3.5) * (1 - D.u(t, 22.4, 22.9)) : 1, tour = on ? D.u(t, 18.4, 22.4) : 1, dis = on ? D.u(t, 22.4, 23.4) * (1 - D.u(t, 28.2, 28.9)) : 1, az = on ? v.az : 0, cer = on ? (t > 28.2 ? 1 - D.u(t, 28.2, 28.9) : 1) : 1, hit = v.h * Math.tan(v.i * D2R), B = bord(az), P = pl(hit, CS, az), jaune = "#ffb400", vert = dk ? "#3ddc9b" : "#0b8f63", rouge = dk ? "#ff7468" : "#d23527";
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, mat, function(x){ decor(x, Y, mat); });
        /* lampe sur son mât */
        var gl = Y.I(0, 0, L0[2]); Y.ombre(ctx, 0, 0, 0.3, 0.25); if (L0[2] > 0.25) Y.tige(ctx, [0, 0, 0], [0, 0, L0[2] - 0.12], 0.09, dk ? "#8fa5c4" : "#5f7088"); Y.cyl(ctx, 0, 0, Math.max(0, L0[2] - 0.2), 0.2, 0.14, dk ? "#8fa5c4" : "#44546b");
        /* masse d'eau : faces avant, puis surface */
        var we = {eau:["#2f9bd6", "#1f7fc0", "#66bfe8"], verre:["#4fae9f", "#3a9485", "#8fd6ca"], diam:["#8f7cd6", "#735fc2", "#bcaef0"]}[mat]; Y.poly(ctx, [[-LH, LH, 0], [LH, LH, 0], [LH, LH, CS], [-LH, LH, CS]], we[0], 0.22); Y.poly(ctx, [[LH, -LH, 0], [LH, LH, 0], [LH, LH, CS], [LH, -LH, CS]], we[1], 0.28); Y.poly(ctx, [[-LH, -LH, CS], [LH, -LH, CS], [LH, LH, CS], [-LH, LH, CS]], we[2], dk ? 0.2 : 0.3);
        if (mat === "eau"){ ctx.save(); ctx.strokeStyle = "rgba(255,255,255," + (dk ? 0.25 : 0.7) + ")"; ctx.lineWidth = 1.3; for (var q = 0; q < 13; q++){ var b = -3.1 + (q * 1.37) % 6.2, a = -3.2 + (q * 2.13) % 5.4, L = [], z; for (z = 0; z <= 8; z++) L.push(Y.I(a + z * 0.11, b + 0.05 * Math.sin(z * 1.2 + T0 * 1.6 + q), CS)); ctx.beginPath(); L.forEach(function(p, m){ ctx[m ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.stroke(); } ctx.restore(); }
        /* cône de lumière qui sort, vu de profil */
        if (dis > 0.01){ var ce = Y.I(0, 0, CS), a0 = R * Y.rx, b0 = R * Y.ry, dy = gl[1] - ce[1], th = Math.asin(D.clamp(b0 / Math.max(b0 + 1e-6, dy), 0, 1)); ctx.save(); ctx.globalAlpha *= dis * (dk ? 0.34 : 0.5); ctx.fillStyle = D.lin(ctx, 0, gl[1], 0, ce[1], [[0, "rgba(255,206,40,.95)"], [1, "rgba(255,222,110,.35)"]]); ctx.beginPath(); ctx.moveTo(gl[0], gl[1]); ctx.lineTo(ce[0] - a0 * Math.cos(th), ce[1] + b0 * Math.sin(th)); ctx.ellipse(ce[0], ce[1], a0, b0, 0, Math.PI - th, th, false); ctx.closePath(); ctx.fill(); ctx.restore(); }
        /* au départ : la lampe éclaire dans toutes les directions */
        if (on && t < 3.5){ var f = 1 - D.u(t, 3, 3.5), j; for (j = 0; j < 22; j++){ var e = (j / 22) * 2 * Math.PI, w = (t * 0.75 + (j % 2) * 0.5) % 1, s0 = 0.25 + w * 1.05, s1 = Math.min(s0 + 0.42, 1.55); seg(ctx, Y, pl(s0 * Math.sin(e), L0[2] + s0 * Math.cos(e) * 0.99, 0), pl(s1 * Math.sin(e), L0[2] + s1 * Math.cos(e) * 0.99, 0), jaune, 3, null, f * Math.sin(Math.PI * w)); } }
        /* éventail fin autour du rayon choisi */
        if (dis > 0.01) [-60, -52, -40, -27, -14, 0, 14, 27, 40, 52, 60].forEach(function(g){ var i = g, s = Math.sign(i), a = Math.abs(i), hh = v.h * Math.tan(a * D2R), bb = bord(0); if (hh > bb - 0.1 || (ray > 0.5 && Math.abs(i - v.i) < 6)) return; var T1 = a > tc; seg(ctx, Y, L0, pl(s * hh, CS, 0), T1 ? rouge : jaune, 1.5, null, 0.75 * dis); if (T1){ var l = Math.min(bb - hh, CS * Math.tan(a * D2R)); seg(ctx, Y, pl(s * hh, CS, 0), pl(s * (hh + l), CS - l / Math.tan(a * D2R), 0), rouge, 1.5, [5, 4], 0.75 * dis); } });
        /* rayon principal dans l'eau */
        if (ray > 0.01){ ctx.save(); ctx.globalAlpha *= ray; seg(ctx, Y, pl(hit, CS - 0.95, az), pl(hit, CS, az), dk ? "#c9d8ec" : "#3b5b80", 1.4, [4, 4], 0.9); seg(ctx, Y, L0, P, "rgba(255,180,0,.28)", mob ? 8 : 10); seg(ctx, Y, L0, P, jaune, mob ? 3.6 : 4.4); if (tir){ var l = Math.min(B - hit, CS * Math.tan(v.i * D2R)), E = pl(hit + l, CS - l / Math.tan(v.i * D2R), az); fleche(ctx, Y, P, E, rouge, mob ? 3.4 : 4); } ctx.restore(); }
        ctx.save(); ctx.fillStyle = D.rad(ctx, gl[0], gl[1], 0, SS * 0.8, [[0, "rgba(255,214,70,.85)"], [1, "rgba(255,214,70,0)"]]); ctx.beginPath(); ctx.arc(gl[0], gl[1], SS * 0.8, 0, 6.2832); ctx.fill(); ctx.restore(); D.disc(ctx, gl[0], gl[1], SS * 0.24, "#ffd23c"); D.disc(ctx, gl[0] - 1.5, gl[1] - 1.5, SS * 0.13, "#fffbe6");
        /* disque par où sort la lumière */
        var cs = Y.I(0, 0, CS); if (dis > 0.01){ ctx.save(); ctx.globalAlpha *= dis; ctx.beginPath(); ctx.ellipse(cs[0], cs[1], R * Y.rx, R * Y.ry, 0, 0, 6.2832); ctx.fillStyle = D.rad(ctx, cs[0], cs[1], 0, R * Y.rx, [[0, "rgba(255,246,190,.80)"], [1, "rgba(255,205,50,.42)"]]); ctx.fill(); ctx.restore(); }
        if (tour > 0.001 && cer > 0.01){ ctx.save(); ctx.globalAlpha *= cer; var K = [], m, am = on ? v.az : 2 * Math.PI; for (m = 0; m <= 72; m++) K.push(Y.I.apply(0, pl(R, CS, am * m / 72))); if (am > 0.01) D.line(ctx, K, "#f2a100", 3.4); ctx.restore(); }
        var eg = Y.n ? "rgba(190,215,245,.45)" : "rgba(255,255,255,.95)"; ctx.save(); ctx.strokeStyle = eg; ctx.lineWidth = 1.6; ctx.lineJoin = "round"; [[[-LH, LH, CS], [LH, LH, CS], [LH, -LH, CS]], [[LH, LH, CS], [LH, LH, 0]]].forEach(function(Z){ ctx.beginPath(); Z.forEach(function(z, m){ var p = Y.I.apply(0, z); ctx[m ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.stroke(); }); ctx.restore();
        /* dans l'air */
        if (dis > 0.01) [-40, -27, -14, 0, 14, 27, 40].forEach(function(g){ var a = Math.abs(g), s = Math.sign(g); if (a >= tc || (ray > 0.5 && Math.abs(g - v.i) < 6)) return; var hh = v.h * Math.tan(a * D2R), rr = Math.asin(n * Math.sin(a * D2R)); fleche(ctx, Y, pl(s * hh, CS, 0), pl(s * (hh + 1.15 * Math.sin(rr)), CS + 1.15 * Math.cos(rr), 0), vert, 1.7, 0.85 * dis); });
        if (ray > 0.01){ ctx.save(); ctx.globalAlpha *= ray; seg(ctx, Y, pl(hit, CS, az), pl(hit, CS + 1.25, az), dk ? "#c9d8ec" : "#3b5b80", 1.4, [4, 4], 0.9);
          if (!tir){ var len = 1.75; fleche(ctx, Y, P, pl(hit + len * Math.sin(r * D2R), CS + len * Math.cos(r * D2R), az), vert, mob ? 3.6 : 4.2); }
          /* angles avec la normale */
          if (v.i > 4 && !(on && t > 18.3 && t < 22.5)){ var ar = function(s0, s1, rad, sg, col){ var L = [], m; for (m = 0; m <= 14; m++){ var g = D.lerp(s0, s1, m / 14) * D2R; L.push(Y.I.apply(0, pl(hit + sg * rad * Math.sin(g), CS + sg * rad * Math.cos(g), az))); } D.line(ctx, L, col, 2.2); }; ar(0, v.i, 0.7, -1, "#e08a1e"); if (tir) { var L2 = [], m2; for (m2 = 0; m2 <= 14; m2++){ var g2 = v.i * m2 / 14 * D2R; L2.push(Y.I.apply(0, pl(hit + 0.55 * Math.sin(g2), CS - 0.55 * Math.cos(g2), az))); } D.line(ctx, L2, rouge, 2.2); } else ar(0, r, 0.8, 1, vert); }
          ctx.restore(); }
      });
      /* étiquettes et poignées */
      var pP = Y.I.apply(0, P), s = mob ? 14 : 15, fix = on ? D.u(t, 3.6, 4) * (1 - D.u(t, 17.9, 18.3)) : 1, lam = Y.I.apply(0, L0); G.hit = pP; G.lam = lam;
      if (fix > 0.01 && v.i > 0.5){ ctx.save(); ctx.globalAlpha *= fix; var ta = Y.I.apply(0, pl(Math.max(hit * 0.42, 0.2), CS - v.h * 0.55, 0)); Q.tag(ctx, D.clamp(lam[0] + hit * 0.40 * Y.rx + 46, 60, W - 46), Math.min(lam[1] + 14, yc - 24), [["i = " + (on && v.i > 31 && v.i < 54 ? A1(v.i) : D.nz(v.i, on ? 0 : 0) + "°"), OG, s]], D.lerp(lam[0], pP[0], 0.42), D.lerp(lam[1], pP[1], 0.42) + 3, W);
        if (tir) Q.tag(ctx, pP[0] - 30, pP[1] - 48, [["réflexion totale", RD, s]], pP[0], pP[1] - 4, W); else Q.tag(ctx, D.clamp(pP[0] + 30, 50, W - 60), pP[1] - (r > 62 ? 58 : 74), [["r = " + (r > 89.9 ? "90°" : A1(r)), GN, s]], r > 62 ? pP[0] + 16 : D.lerp(pP[0], Y.I.apply(0, pl(hit + 1.5 * Math.sin(r * D2R), CS, 0))[0], 0.8), pP[1] - (r > 62 ? 12 : 42), W); ctx.restore(); }
      if (on && dis > 0.01){ ctx.save(); ctx.globalAlpha *= dis; var pr = Y.I.apply(0, pl(R, CS, 0)), p0 = Y.I(0, 0, CS); D.raw(ctx, function(){ D.arrow(ctx, p0[0], p0[1], pr[0] - 2, pr[1], "#10305c", 2.4, 9); }); Q.tag(ctx, pr[0] + 4, pr[1] - 62, [["R = " + D.fx(R, 2) + " m", "#10305c", s]], pr[0], pr[1] - 2, W); ctx.restore(); }
      if (!on){ [[pP, 8], [lam, 9]].forEach(function(z){ D.appel(ctx, z[0][0], z[0][1], z[1] + 2, "#1a5fa8", T0); D.dot(ctx, z[0][0], z[0][1], "#1a5fa8", z[1] - 1.5); }); }
      if (!SFA.studio) orb.conseil(ctx, 92, yc - 18, T0);
      /* carte du bas : ce que voit un plongeur ; angle de sortie selon l'angle d'arrivée */
      var x0 = 14, w0 = W - 28, Rv = mob ? 50 : 56, cx = x0 + 18 + Rv, cy = yc + 14 + Rv; Q.carte(ctx, x0, yc, w0, H - yc - 14); oeil(ctx, cx, cy, Rv, tc, on ? dis : 1, 0, dk, T0); if (on && dis < 0.5) D.raw(ctx, function(){ D.T(ctx, "?", cx, cy, {s:30, w:800, c:"#ffffff"}); }); D.T(ctx, "vu d'en bas", cx, cy + Rv + 15, {s:14, w:800, c:D.INK});
      var gl0 = cx + Rv + (mob ? 46 : 62), M = G.A = D.plot(ctx, {L:gl0, R:x0 + w0 - 18, T:yc + 32, B:H - 50, x0:0, x1:90, y0:0, y1:90, xt:[[0, null], [30, "30"], [60, "60"], [90, "90"]], yt:[[0, "0"], [45, "45"], [90, "90"]]}), vu = on ? t < 3.2 ? 0 : t < 13.4 ? v.i : 90 : 90, C = [], i; D.T(ctx, mob ? "r dans l'air (°)" : "angle r dans l'air (°)", gl0 - 28, yc + 15, {s:13, w:700, c:GN, a:"left"}); D.T(ctx, "angle i dans " + (mat === "eau" ? "l'eau" : "le " + NOM[mat]) + " (°)", M.R, M.B + 25, {s:13, w:700, c:OG, a:"right"});
      if (vu > tc){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,116,104,.20)" : "rgba(210,53,39,.12)"; ctx.fillRect(M.X(tc), M.T, M.X(90) - M.X(tc), M.B - M.T); }); D.T(ctx, mob ? "rien" : "rien ne sort", (M.X(tc) + M.X(90)) / 2, (M.T + M.B) / 2 - (mob ? 8 : 0), {s:13.5, w:800, c:RD}); if (mob) D.T(ctx, "ne sort", (M.X(tc) + M.X(90)) / 2, (M.T + M.B) / 2 + 9, {s:13.5, w:800, c:RD}); }
      for (i = 0; i <= 120; i++){ var ii = Math.min(vu, tc) * i / 120; C.push([M.X(ii), M.Y(Math.asin(Math.min(1, n * Math.sin(ii * D2R))) / D2R)]); } if (vu > 0.1) D.line(ctx, C, GN, 3); if (vu >= tc - 0.01) D.line(ctx, [[M.X(tc), M.B], [M.X(tc), M.T]], OG, 1.6, [4, 4]); if (!on || t > 3.2){ var mx = M.X(v.i), my = tir ? M.B : M.Y(r); D.dot(ctx, mx, my, tir ? RD : GN, 6.5); }
      V.end();
      var k1 = !on || t >= 10.4, k2 = !on || t >= 22.9; ro.set(0, k1 ? A1(tc) : "?"); ro.set(1, k2 ? D.fx(R, 2) + " m (diamètre " + D.fx(2 * R, 2) + " m)" : "?"); ro.set(2, k2 ? A1(2 * tc) : "?");
      nt(on ? t < 8.4 ? "Dans l'eau, l'angle se mesure entre le rayon et la normale (en pointillés). Une petite partie de la lumière est aussi réfléchie : elle n'est pas dessinée." : t < 17.9 ? "sin θ<sub>c</sub> = 1 / 1,33 donc θ<sub>c</sub> ≈ 48,8° : au-delà, aucun rayon ne passe dans l'air." : "R = h × tan θ<sub>c</sub> = 2 × tan 48,8° ≈ 2,28 m. Un plongeur placé à la lampe voit tout le ciel dans ce disque." : "sin θ<sub>c</sub> = 1 / " + D.fx(n, 2) + " donc θ<sub>c</sub> ≈ " + A1(tc) + " ; R = " + D.fx(v.h, 1) + " × tan θ<sub>c</sub> ≈ " + D.fx(R, 2) + " m. " + (tir ? "Ici i > θ<sub>c</sub> : réflexion totale." : "Ici i ≤ θ<sub>c</sub> : le rayon sort avec r ≈ " + A1(r) + "."), !on && tir ? "warn" : ""); }
    k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c09-fenetre-snell> */

/* <v8 p4-c09-fibre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : la fibre en coupe, une loupe sur le contact avec la paroi, et la jauge de l'angle limite ; fibreGeom et fibreTrace viennent du haut du fichier */
var H = 620, D2R = Math.PI / 180, U = 40;
SFA.sim({
  id:"p4-c09-fibre", ch:"c09", tag:"Technologie",
  titre:"Fibre optique : piéger la lumière",
  resume:"La lumière avance en rebondissant par réflexion totale ; trop inclinée, ou dans un virage trop serré, elle s'échappe.",
  but:"Tourne le laser dans le dessin, change la forme de la fibre ou l'indice de la gaine (le cœur a n = 1,50). La loupe montre le contact avec la paroi : au-dessus de l'angle limite, la lumière reste dans le cœur ; en dessous, elle fuit.",
  aRetenir:"Dans une fibre, le cœur (n₁) est entouré d'une gaine (n₂ < n₁). Si l'angle d'incidence sur la paroi dépasse l'angle limite, il y a réflexion totale : le rayon est guidé, même si la fibre est courbée. Angle d'acceptation (fibre droite) : sin α<sub>max</sub> = √(n₁² − n₂²).",
  piege:"Plus l'indice de la gaine est proche de celui du cœur, plus l'angle d'acceptation est petit : la fibre « accepte » moins de lumière. Il faut aussi une gaine : sans elle, une fibre sale ou en contact avec un objet perdrait la lumière.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = false, FO = {0:[0, 22.6], 22:[22, 7], 7:[7, 20]}, cache = {};
    var n2s = k.slider("Indice de la gaine n₂", 1.30, 1.49, 0.01, 1.32, "", stop), al = k.slider("Angle du laser à l'entrée α", 0, 60, 1, 15, "°", stop), fo = k.seg("Forme de la fibre", [["0", "Droite"], ["22", "Virage large"], ["7", "Virage serré"]], "22", stop);
    var demo = D.demo(k, function(){ n2s.set(1.32); drive(0); }), ro = k.readouts(["Angle d'acceptation α<sub>max</sub>", "Angle limite cœur/gaine", "Angle sur la paroi (loupe)", "Lumière reçue"]), nt = D.note(k), v = {n2:1.32, a:15, R:22, L:7, forme:"22"};
    function lire(){ var f = FO[fo.value]; v = {n2:+n2s.value, a:+al.value, R:f[0], L:f[1], forme:String(fo.value)}; }
    function stop(){ if (!demo) return; demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ var u = va(t, [[13.6, 0], [15.1, 1], [19.4, 1], [20.6, 0]]), f = u > 0.5 ? "7" : "22"; v = {n2:1.32, a:va(t, [[8, 15], [9.6, 50], [13.6, 50], [14.9, 15]]), R:D.lerp(22, 7, u), L:D.lerp(7, 20, u), forme:f}; al.set(Math.round(v.a)); if (fo.value !== f) fo.set(f); }
    var RD = "#c8372d", GN = "#0f7a5c", TI = [[0, "Comment guider la lumière ?", ""],
      [3.2, [["Elle "], ["rebondit", GN], [" sur la paroi"]], ["réflexion totale : l'angle dépasse 61,6°", "l'angle dépasse 61,6° : réflexion totale"]],
      [8, "On penche le laser", ["l'angle d'entrée passe de 15° à 50°"]],
      [9.8, [["À 50° : "], ["la lumière fuit", RD]], ["59,3° sur la paroi : moins que la limite, 61,6°", "59,3° sur la paroi, sous la limite"]],
      [13.6, "On serre le virage", ["le laser revient à 15°"]],
      [15.3, [["Trop serré : "], ["elle fuit aussi", RD]], ["50,1° sur la paroi dans le virage", "50,1° sur la paroi"]],
      [20.6, [["Guidée par "], ["réflexion totale", GN]], ["tant que l'angle sur la paroi dépasse 61,6°", "si l'angle sur la paroi dépasse 61,6°"]]];
    c.pointer(function(type, q){ var p = V.pt(q); if (!G.lz) return; var h = Math.hypot(p.x - G.lz[0], p.y - G.lz[1]) < 30; if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; } if (type === "down" && h){ drag = true; stop(); } if (type === "drag" && drag){ al.set(D.clamp(Math.round(Math.atan2(p.y - G.y0, Math.max(2, G.x0 - p.x)) / D2R), 0, 60)); lire(); } if (type === "up") drag = false; });
    /* trajet calculé une fois pour toutes dans une fibre de demi-cœur U, puis mis à l'échelle : mêmes valeurs à toutes les largeurs d'écran */
    function trace(){ var q = [v.n2, v.a.toFixed(2), v.R.toFixed(3), v.L.toFixed(3)].join(); if (cache.q !== q){ var g = fibreGeom(0, 0, 7 * U, v.R * U, v.R ? Math.PI / 3 : 0, v.L * U); cache = {q:q, g:g, r:fibreTrace(g, U, 1.5, v.n2, Math.asin(Math.sin(v.a * D2R) / 1.5))}; } return cache; }
    function chemin(ctx, g, x0, y0, f, d0, d1){ ctx.beginPath(); ctx.moveTo(x0 - (d0 || 0), y0); ctx.lineTo(x0 + g.L1 * f, y0); if (g.bend) ctx.arc(x0 + g.Cx * f, y0 + g.Cy * f, g.Rb * f, Math.PI / 2, Math.PI / 2 - g.phi, true); ctx.lineTo(x0 + (g.Ex + g.dx * g.L2) * f + g.dx * (d1 || 0), y0 + (g.Ey + g.dy * g.L2) * f + g.dy * (d1 || 0)); }
    function A1(z){ return D.fx(z, 1) + "°"; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), C = trace(), g = C.g, tr = C.r, thc = tr.thc, NA = Math.sqrt(2.25 - v.n2 * v.n2), amax = NA >= 1 ? 90 : Math.asin(NA) / D2R, guide = !tr.leaks.length, pct = tr.out * 100, pt = pct >= 99.95 ? "100 %" : pct < 0.95 ? "moins de 1 %" : D.nz(pct, pct < 10 ? 1 : 0) + " %";
      /* contact montré par la loupe : la première fuite, sinon le contact le moins rasant */
      var hm = null; tr.hits.forEach(function(z){ if (!guide){ if (!hm && z[2] < thc - 1e-9) hm = z; } else if (!hm || z[2] < hm[2] - 1e-6) hm = z; });
      var stable = !on || !((t > 7.9 && t < 9.8) || (t > 13.5 && t < 15.3) || (t > 19.3 && t < 20.6)), dit = !on || t >= 3.2;
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, guide ? [["Guidée : "], ["100 % reçus", GN]] : [["Elle fuit : "], [pct < 0.95 ? "presque rien ne sort" : pt + " reçus", RD]], hm ? [A1(hm[2]) + " sur la paroi, angle limite " + A1(thc), A1(hm[2]) + " pour une limite de " + A1(thc)] : ["le rayon reste dans l'axe, sans toucher la paroi"], null);
      var w = mob ? (W - 84 - 24) / 29.6 : Math.min(11.2, (W - 150) / 29.6), f = w / U, x0 = mob ? 84 : Math.max(98, (W - 29.6 * w) / 2 + 22), y0 = 356, yc = 438, X = function(z){ return x0 + z * f; }, Y = function(z){ return y0 + z * f; }; G = {x0:x0, y0:y0};
      var P = dk ? {ombre:"rgba(0,0,0,.5)", g0:"#3f5b80", g1:"#4b6a94", g2:"#2f4668", c0:"#16324f", c1:"#1c3d5f", lum:"#ffcf3a", fuite:"#ff7468", ax:"#8fa5c4"} : {ombre:"rgba(20,45,80,.20)", g0:"#7fa6cb", g1:"#a9c8e4", g2:"#5d86ae", c0:"#dff0fb", c1:"#f6fbff", lum:"#f59a00", fuite:"#d8392b", ax:"#5f6b7a"};
      D.raw(ctx, function(){
        /* cône d'entrée accepté */
        var cr = mob ? 46 : 56, am = Math.min(amax, 88) * D2R; ctx.fillStyle = dk ? "rgba(61,220,155,.16)" : "rgba(15,122,92,.13)"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.arc(x0, y0, cr, Math.PI - am, Math.PI + am); ctx.closePath(); ctx.fill(); D.line(ctx, [[x0 - cr - 8, y0], [x0, y0]], P.ax, 1.2, [4, 4]);
        /* fibre en volume : ombre, gaine, cœur, reflets */
        ctx.save(); ctx.lineCap = "butt"; ctx.lineJoin = "round"; ctx.save(); ctx.translate(0, 7); ctx.filter = "blur(5px)"; chemin(ctx, g, x0, y0, f); ctx.strokeStyle = P.ombre; ctx.lineWidth = 4 * w; ctx.stroke(); ctx.restore();
        [[P.g2, 4], [P.g0, 3.7], [P.g1, 3.1], [P.g0, 2.3], [P.c0, 2], [P.c1, 1.1]].forEach(function(z){ chemin(ctx, g, x0, y0, f); ctx.strokeStyle = z[0]; ctx.lineWidth = z[1] * w; ctx.stroke(); }); ctx.restore();
        /* rayon : l'épaisseur et l'opacité suivent ce qui reste de lumière */
        ctx.save(); ctx.lineCap = "round"; tr.segs.forEach(function(s){ var L = [[X(s[0]), Y(s[1])], [X(s[2]), Y(s[3])]], I = D.clamp(s[4], 0, 1); ctx.globalAlpha = 0.16 + 0.14 * I; D.line(ctx, L, P.lum, w * 0.75); ctx.globalAlpha = I < 0.02 ? 0.12 : 0.3 + 0.7 * I; D.line(ctx, L, P.lum, mob ? 2.4 : 3); }); ctx.restore();
        /* fuites */
        tr.leaks.forEach(function(l){ var q = Math.min(1, l[4] * 1.5); if (q < 0.04) return; ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * q; var px = X(l[0]), py = Y(l[1]), z = (mob ? 44 : 60) * (0.55 + 0.45 * q); D.arrow(ctx, px, py, px + l[2] * z, py + l[3] * z, P.fuite, mob ? 2.6 : 3.2, 10); ctx.fillStyle = D.rad(ctx, px, py, 0, 20, [[0, D.rgba(P.fuite, 0.5)], [1, D.rgba(P.fuite, 0)]]); ctx.beginPath(); ctx.arc(px, py, 20, 0, 6.2832); ctx.fill(); ctx.restore(); });
        /* impulsions */
        var tot = 0, ln = tr.segs.map(function(s){ var d = Math.hypot(s[2] - s[0], s[3] - s[1]) * f; tot += d; return d; }), i, j; for (i = 0; i < 5; i++){ var s = (T0 * (mob ? 95 : 130) + i * tot / 5) % tot, a = 0; for (j = 0; j < ln.length; j++){ if (s <= a + ln[j]){ var u = (s - a) / (ln[j] || 1), sg = tr.segs[j], I = Math.min(1, sg[4]); if (I > 0.03){ ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * I; var qx = X(D.lerp(sg[0], sg[2], u)), qy = Y(D.lerp(sg[1], sg[3], u)); ctx.fillStyle = D.rad(ctx, qx, qy, 0, 11, [[0, "rgba(255,190,30,.9)"], [1, "rgba(255,190,30,0)"]]); ctx.beginPath(); ctx.arc(qx, qy, 11, 0, 6.2832); ctx.fill(); D.disc(ctx, qx, qy, 3.4, "#fffbe6"); ctx.restore(); } break; } a += ln[j]; } }
        /* sortie : le bout de la fibre s'allume */
        var ex = X(g.Ex + g.dx * g.L2), ey = Y(g.Ey + g.dy * g.L2), ga = Math.pow(tr.out, 0.5); if (ga > 0.02){ var rg = mob ? 34 : 46; ctx.save(); ctx.globalAlpha = ga * (0.85 + 0.15 * Math.sin(T0 * 5)); ctx.fillStyle = D.rad(ctx, ex, ey, 0, rg, [[0, "rgba(255,214,80,.95)"], [0.4, "rgba(255,196,40,.45)"], [1, "rgba(255,196,40,0)"]]); ctx.beginPath(); ctx.arc(ex, ey, rg, 0, 6.2832); ctx.fill(); ctx.restore(); }
        /* bague d'entrée */
        D.rr(ctx, x0 - 5, y0 - w * 2.5, 10, w * 5, 3); ctx.fillStyle = D.lin(ctx, 0, y0 - w * 2.5, 0, y0 + w * 2.5, dk ? [[0, "#8fa5c4"], [0.5, "#54698a"], [1, "#31435f"]] : [[0, "#eef2f6"], [0.5, "#a9b5c3"], [1, "#6d7b8d"]]); ctx.fill(); ctx.fillStyle = P.c1; ctx.fillRect(x0 - 5, y0 - w, 10, 2 * w);
        /* laser orientable */
        var A = v.a * D2R, ca = Math.cos(A), sa = Math.sin(A), lr = mob ? 30 : 36, lb = mob ? 40 : 46, lx = x0 - lr * ca, ly = y0 + lr * sa; D.line(ctx, [[lx, ly], [x0 + 2, y0]], D.rgba(P.lum, 0.3), 8); D.line(ctx, [[lx, ly], [x0 + 2, y0]], P.lum, mob ? 2.8 : 3.4);
        ctx.save(); ctx.translate(lx, ly); ctx.rotate(-A); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; D.rr(ctx, -lb, -10, lb, 20, 5); ctx.fillStyle = D.lin(ctx, 0, -10, 0, 10, [[0, "#6f7f95"], [0.45, "#3c4a5e"], [1, "#202a39"]]); ctx.fill(); ctx.shadowColor = "transparent"; ctx.fillStyle = "#d8392b"; ctx.fillRect(-lb + 7, -10, 5, 20); ctx.fillStyle = "#ffcf3a"; D.rr(ctx, -3, -4, 5, 8, 2); ctx.fill(); ctx.restore(); G.lz = [lx - lb * 0.48 * ca, ly + lb * 0.48 * sa];
        D.disc(ctx, G.lz[0], G.lz[1], 7, "#ffffff"); ctx.strokeStyle = "#e08a1e"; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(G.lz[0], G.lz[1], 7, 0, 6.2832); ctx.stroke(); });
      if (!on) D.appel(ctx, G.lz[0], G.lz[1], 10, "#e08a1e", T0);
      D.T(ctx, "α = " + D.fx(v.a, 0) + "°", x0 - (mob ? 42 : 48), y0 - (mob ? 58 : 68), {s:mob ? 15 : 16, w:800, c:"#a85a00"});
      /* légende du cœur et de la gaine, sous la fibre */
      var xg = X(g.L1 * 0.62), xl = mob ? 176 : xg + 70, yl = y0 + (mob ? 44 : 48); D.line(ctx, [[xg + 14, y0 + w * 0.55], [xl - 4, yl]], D.MUT, 1.2); D.line(ctx, [[xg - 6, y0 + w * 1.5], [xg + 2, yl + 20], [xl - 4, yl + 20]], D.MUT, 1.2); D.T(ctx, "cœur n₁ = 1,50", xl, yl, {s:14, w:800, a:"left"}); D.T(ctx, "gaine n₂ = " + D.fx(v.n2, 2), xl, yl + 20, {s:14, w:800, c:D.BLUE, a:"left"});
      /* ---- loupe sur la paroi : normale verticale, gaine en haut, cœur en bas ---- */
      var r = mob ? 68 : 80, lxo = mob ? 84 : Math.max(98, x0), lyo = 92 + r + 6; if (hm){ var hx = X(hm[0]), hy = Y(hm[1]), an = Math.atan2(hy - lyo, hx - lxo), rr = 9, LT = 0.55; D.raw(ctx, function(){ [-1, 1].forEach(function(s){ D.line(ctx, [[lxo + r * Math.cos(an + s * LT), lyo + r * Math.sin(an + s * LT)], [hx + rr * Math.cos(an + s * LT), hy + rr * Math.sin(an + s * LT)]], dk ? "rgba(160,185,220,.55)" : "rgba(70,95,130,.40)", 1.2); }); ctx.strokeStyle = dk ? "#cfe0f6" : "#13233a"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(hx, hy, rr, 0, 6.2832); ctx.stroke(); }); }
      var i0 = hm ? hm[2] : 90, lk = hm && i0 < thc - 1e-9, yi = lyo - r * 0.18; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.6)" : "rgba(15,27,45,.28)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; D.disc(ctx, lxo, lyo, r, P.c0); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(lxo, lyo, r, 0, 6.2832); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, yi, 0, lyo + r, [[0, P.c1], [1, P.c0]]); ctx.fillRect(lxo - r, yi, 2 * r, 2 * r); ctx.fillStyle = D.lin(ctx, 0, lyo - r, 0, yi, [[0, P.g0], [1, P.g1]]); ctx.fillRect(lxo - r, lyo - r, 2 * r, yi - lyo + r); D.line(ctx, [[lxo - r, yi], [lxo + r, yi]], P.g2, 2.2);
          if (hm){ var si = Math.sin(i0 * D2R), co = Math.cos(i0 * D2R), q = 2 * r; D.line(ctx, [[lxo, lyo - r], [lxo, lyo + r * 0.44]], P.ax, 1.2, [4, 4]); if (dit) D.line(ctx, [[lxo, yi], [lxo - q * Math.sin(thc * D2R), yi + q * Math.cos(thc * D2R)]], dk ? "#ffa25c" : "#a85a00", 1.6, [3, 4]); D.line(ctx, [[lxo - q * si, yi + q * co], [lxo, yi]], D.rgba(P.lum, 0.28), 10); D.line(ctx, [[lxo - q * si, yi + q * co], [lxo, yi]], P.lum, 3.4); ctx.save(); if (lk) ctx.globalAlpha = 0.35; D.line(ctx, [[lxo, yi], [lxo + q * si, yi + q * co]], P.lum, 3.4); ctx.restore();
            if (lk){ var st = Math.min(1, 1.5 * si / v.n2), tt = Math.asin(st), ll = Math.min(r * 1.02, (yi - lyo + r * 0.82) / Math.max(0.05, Math.cos(tt))); D.arrow(ctx, lxo, yi, lxo + ll * Math.sin(tt), yi - ll * Math.cos(tt), P.fuite, 3.6, 12); }
            ctx.strokeStyle = lk ? P.fuite : dk ? "#3ddc9b" : GN; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(lxo, yi, r * 0.42, Math.PI / 2, Math.PI / 2 + i0 * D2R); ctx.stroke(); var u = (T0 * 0.7) % 1, z = (u - 0.5) * 2 * r * 1.1, po = z < 0 ? [lxo + z * si, yi - z * co] : [lxo + z * si, yi + z * co]; ctx.globalAlpha = z > 0 && lk ? 0.4 : 1; D.disc(ctx, po[0], po[1], 4.6, "#fffbe6"); ctx.strokeStyle = P.lum; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(po[0], po[1], 4.6, 0, 6.2832); ctx.stroke(); }
          ctx.restore(); ctx.strokeStyle = dk ? "#8fa5c4" : "#ffffff"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(lxo, lyo, r, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = dk ? "#31435f" : "#8496ab"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(lxo, lyo, r + 2.6, 0, 6.2832); ctx.stroke(); });
      if (hm && dit) D.T(ctx, "i = " + (stable ? A1(i0) : "…"), lxo, lyo + r * 0.66, {s:mob ? 15 : 16.5, w:800, c:lk ? RD : GN}); D.T(ctx, "gaine", lxo - r * 0.46, lyo - r * 0.62, {s:13, w:800, c:D.INK});
      /* ---- carte : angle sur la paroi face à l'angle limite, puis lumière reçue ---- */
      D.card(ctx, 10, yc, W - 20, H - yc - 10); var gx = mob ? 28 : 40, gw = W - 2 * gx, gy = yc + 58, XA = function(z){ return gx + gw * (D.clamp(z, 30, 90) - 30) / 60; }; D.T(ctx, mob ? "angle sur la paroi" : "angle entre le rayon et la normale, à chaque contact", gx, yc + 18, {s:14, w:700, c:D.MUT, a:"left"});
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, gx, gy - 9, gw, 18, 9); ctx.clip(); ctx.fillStyle = dk ? "#7c2f2c" : "#f6cfcb"; ctx.fillRect(gx, gy - 9, gw, 18); ctx.fillStyle = dk ? "#1d6b52" : "#c5e8da"; ctx.fillRect(XA(thc), gy - 9, gw, 18); ctx.restore(); D.line(ctx, [[XA(thc), gy - 13], [XA(thc), gy + 13]], dk ? "#ffa25c" : "#a85a00", 2.6); });
      [30, 45, 60, 75, 90].forEach(function(z){ if (!dit || Math.abs(XA(z) - XA(thc)) > 54) D.T(ctx, z + "°", XA(z), gy + 24, {s:12.5, w:600, c:D.MUT}); });
      if (dit){ D.T(ctx, "limite " + A1(thc), D.clamp(XA(thc), gx + 40, W - gx - 40), gy + 24, {s:14, w:800, c:"#a85a00"}); if (XA(thc) - gx > 60) D.T(ctx, "fuit", (gx + XA(thc)) / 2, gy + 0.5, {s:13.5, w:800, c:RD}); if (W - gx - XA(thc) > 66) D.T(ctx, "rebondit", (XA(thc) + W - gx) / 2, gy + 0.5, {s:13.5, w:800, c:GN});
        if (stable) tr.hits.forEach(function(z, i){ var s = tr.segs[i], lum = s ? s[4] : 1; if (lum < 0.02) return; var q = z === hm; var xx = XA(z[2]), cl = z[2] < thc - 1e-9 ? RD : GN; D.line(ctx, [[xx, gy - 9], [xx, gy - 20]], cl, q ? 2.6 : 1.8); D.dot(ctx, xx, gy - 21, cl, q ? 6.5 : 4.4); }); }
      var by = yc + 142, bh = 20; D.T(ctx, "lumière reçue au bout", gx, by - 22, {s:14, w:700, c:D.MUT, a:"left"}); D.raw(ctx, function(){ D.rr(ctx, gx, by - bh / 2, gw, bh, bh / 2); ctx.fillStyle = dk ? "#24364f" : "#e6ebf1"; ctx.fill(); var q = gw * D.clamp(tr.out, 0, 1); if (q > 1){ ctx.save(); D.rr(ctx, gx, by - bh / 2, gw, bh, bh / 2); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, by - bh / 2, 0, by + bh / 2, [[0, "#ffd75e"], [1, "#f2a100"]]); ctx.fillRect(gx, by - bh / 2, q, bh); ctx.restore(); } }); D.T(ctx, stable ? pt : "…", W - gx, by - 23, {s:17, w:800, c:guide ? GN : RD, a:"right"});
      V.end();
      ro.set(0, A1(amax)); ro.set(1, dit ? A1(thc) : "?"); ro.set(2, !dit ? "?" : !stable ? "…" : hm ? A1(i0) : "aucun contact"); ro.set(3, stable ? pt : "…");
      var inA = v.a <= amax + 1e-9; nt(on ? t < 8 ? "Modèle en coupe, très agrandi : le cœur d'une vraie fibre est plus fin qu'un cheveu." : "La loupe suit le contact où l'angle est le plus petit, ou la première fuite." : guide ? hm ? "Chaque contact se fait à " + A1(i0) + " au moins, au-dessus de l'angle limite " + A1(thc) + " : réflexion totale, aucune perte (modèle idéal)." : "Le rayon suit l'axe : il ne touche pas la paroi, aucune perte." : A1(i0) + " &lt; " + A1(thc) + " : une partie de la lumière passe dans la gaine à chaque contact. " + (inA ? "Ici, c'est le virage qui fait fuir la lumière : élargis-le." : "Diminue α : une fibre droite n'accepte que " + A1(amax) + " au plus."), on || guide ? "" : "warn"); }
    k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c09-fibre> */

var VERRES = {crown:[1.5046, 0.0042, "Crown"], flint:[1.600, 0.010, "Flint"], fort:[1.45, 0.035, "Verre à dispersion exagérée"]};
var COUL = [[0.68, "#e11d1d", "rouge"], [0.62, "#f59e0b", "orange"], [0.58, "#e5c800", "jaune"], [0.53, "#16a34a", "vert"], [0.49, "#0ea5e9", "cyan"], [0.45, "#2563eb", "bleu"], [0.41, "#7c3aed", "violet"]];
/* <v8 p4-c09-prisme> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 3 « schéma animé » : la chambre noire garde son prisme, en plus grand ; spectre continu, lampe blanche ou laser rouge, et l'indice du verre qui se trace selon la couleur */
var H = 620, D2R = Math.PI / 180, LR = 0.68, LV = 0.41, LL = 0.65;
SFA.sim({
  id:"p4-c09-prisme", ch:"c09", tag:"Dispersion",
  titre:"Le prisme décompose la lumière blanche",
  resume:"L'indice du verre dépend de la couleur : le violet est plus dévié que le rouge.",
  but:"Glisse la lampe pour changer l'angle d'incidence. Change l'angle du prisme et le type de verre, puis remplace la lumière blanche par un laser rouge : il est dévié, mais pas décomposé.",
  aRetenir:"La lumière blanche est un mélange de couleurs. Dans le verre, l'indice n est plus grand pour le violet que pour le rouge : le violet est plus dévié. Le prisme ne colore pas la lumière : il la décompose (dispersion). Une lumière d'une seule couleur, comme celle d'un laser, n'est pas décomposée. L'arc-en-ciel vient aussi de la dispersion, dans des gouttes d'eau.",
  piege:"Le prisme n'ajoute pas de couleurs à la lumière blanche : elles y sont déjà. Et si l'angle du prisme est trop grand ou l'incidence trop faible, la lumière peut être totalement réfléchie à l'intérieur et ne pas ressortir de ce côté. (Modèle de dispersion simplifié : n = a + b/λ².)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29, T0 = 0, G = {}, drag = false;
    var gl = k.seg("Verre", [["crown", "Crown"], ["flint", "Flint"], ["fort", "Dispersion exagérée"]], "crown", stop), lu = k.seg("Lumière", [["b", "Blanche"], ["l", "Laser rouge"]], "b", stop), As = k.slider("Angle au sommet du prisme", 30, 70, 1, 60, "°", stop), is = k.slider("Angle d'incidence sur la 1re face", 20, 80, 1, 50, "°", stop);
    var demo = D.demo(k, function(){ gl.set("crown"); As.set(60); is.set(50); drive(0); }), ro = k.readouts(["n rouge / n violet", "Déviation du rouge", "Déviation du violet", "Écart angulaire"]), nt = D.note(k), v = {g:"crown", l:"b", A:60, i:50};
    function lire(){ v = {g:gl.value, l:lu.value, A:+As.value, i:+is.value}; } function stop(){ if (!demo) return; demo.stop(); lire(); }
    function drive(t){ var l = t >= 18.6 && t < 23.2 ? "l" : "b"; v = {g:"crown", l:l, A:60, i:50}; if (lu.value !== l) lu.set(l); }
    var RD = "#c8372d", VI = "#6d28d9", GN = "#0f7a5c", TI = [[0, "D'où viennent ces couleurs ?", ""],
      [3.2, "Le prisme les sépare", ["chaque couleur sort dans sa direction"]],
      [8, [["Violet"], [" : le plus dévié"]], ["39,8° pour le violet, 38,4° pour le rouge", "violet 39,8°, rouge 38,4°"]],
      [13, "L'indice dépend de la couleur", ["1,514 pour le rouge, 1,530 pour le violet"]],
      [18.6, [["Laser rouge"], [" : une seule couleur"]], ["le prisme le dévie, sans le décomposer"]],
      [23.2, [["Du blanc : "], ["elles y étaient déjà", GN]], ["le prisme ne colore pas, il sépare les couleurs", "le prisme sépare, il ne colore pas"]]]; TI[2][1][0][1] = VI; TI[4][1][0][1] = RD;
    c.pointer(function(type, q){ var p = V.pt(q); if (!G.s) return; var h = Math.hypot(p.x - G.s[0], p.y - G.s[1]) < 32; if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; } if (type === "down" && h){ drag = true; stop(); } if (type === "drag" && drag){ var ph = Math.atan2(p.y - G.e[1], Math.max(3, G.e[0] - p.x)); is.set(D.clamp(Math.round(ph / D2R + v.A / 2), 20, 80)); lire(); } if (type === "up") drag = false; });
    function ind(l){ var z = VERRES[v.g]; return z[0] + z[1] / (l * l); }
    /* angles exacts : r1 à l'entrée, r2 sur la 2e face, e à la sortie, d déviation (degrés) ; tir = réflexion totale sur la 2e face */
    function calc(l){ var n = ind(l), r1 = Math.asin(Math.sin(v.i * D2R) / n) / D2R, r2 = v.A - r1, s = n * Math.sin(r2 * D2R); return {n:n, r1:r1, r2:r2, tir:s > 1, e:s > 1 ? 90 : Math.asin(s) / D2R, d:s > 1 ? null : v.i + Math.asin(s) / D2R - v.A}; }
    var SP = [[0.40, "#5a1fb0"], [0.43, "#5b2be0"], [0.46, "#2a5bff"], [0.49, "#14b4e8"], [0.52, "#1fc25a"], [0.56, "#9ad21f"], [0.58, "#ffe21f"], [0.60, "#ffab1a"], [0.63, "#ff5a1f"], [0.68, "#f01e1e"], [0.70, "#d01616"]];
    function teinte(l){ for (var i = 1; i < SP.length; i++) if (l <= SP[i][0]) return D.mix(SP[i - 1][1], SP[i][1], (l - SP[i - 1][0]) / (SP[i][0] - SP[i - 1][0])); return SP[10][1]; }
    function A1(z){ return D.fx(z, 1) + "°"; } function dir(a){ return [Math.cos(a * D2R), -Math.sin(a * D2R)]; }
    /* croisement de la demi-droite p + u d avec le segment a b : [u, position sur le segment] */
    function croise(p, d, a, b){ var ex = b[0] - a[0], ey = b[1] - a[1], q = d[0] * ey - d[1] * ex; if (Math.abs(q) < 1e-9) return null; var u = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / q, s = ((a[0] - p[0]) * d[1] - (a[1] - p[1]) * d[0]) / q; return u > 1e-6 && s >= 0 && s <= 1 ? [u, s] : null; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), las = v.l === "l", R = calc(LR), Vi = calc(LV), L = calc(LL), ok = las ? !L.tir : !R.tir && !Vi.tir;
      /* écarts agrandis pour qu'ils se voient : facteur écrit dans le dessin */
      var moy = calc(0.55), ec = (Vi.tir ? 89.9 : Vi.e) - (R.tir ? 89.9 : R.e), K = v.g === "fort" ? 1 : Math.min(8, Math.max(1, 30 / Math.max(0.5, ec))); K = Math.floor(K);
      var px = 10, py = 92, pw = W - 20, ph = mob ? 290 : 312, sL = Math.min(mob ? 172 : 226, pw * 0.53), ap = [px + pw * (mob ? 0.435 : 0.44), py + (mob ? 52 : 40)], a2 = v.A / 2 * D2R, bL = [ap[0] - sL * Math.sin(a2), ap[1] + sL * Math.cos(a2)], bR = [ap[0] + sL * Math.sin(a2), bL[1]], E = [D.lerp(ap[0], bL[0], 0.5), D.lerp(ap[1], bL[1], 0.5)], p0 = v.i - v.A / 2, d0 = dir(p0), lg = Math.min(mob ? 96 : 150, (E[0] - px - 38) / Math.max(0.35, d0[0]), (py + ph - 26 - E[1]) / Math.max(0.05, -d0[1] > 0 ? -d0[1] : 0.05)), So = [E[0] - d0[0] * lg, E[1] - d0[1] * lg], xs = px + pw - (mob ? 24 : 32); G = {s:So, e:E};
      var hl = on ? D.u(t, 8, 8.6) * (1 - D.u(t, 18.2, 18.6)) : 0;
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else if (!ok) D.head(ctx, W, [["Réflexion totale", RD]], ["une partie au moins de la lumière ne ressort pas par cette face", "de la lumière ne ressort pas par cette face"]); else if (las) D.head(ctx, W, [["Laser dévié de "], [A1(L.d), RD]], ["une seule couleur : le prisme ne la décompose pas", "une seule couleur : pas de dispersion"]); else D.head(ctx, W, [["Rouge-violet : "], [D.fx(Vi.d - R.d, 2) + "° d'écart", VI]], ["rouge dévié de " + A1(R.d) + ", violet dévié de " + A1(Vi.d), "rouge " + A1(R.d) + ", violet " + A1(Vi.d)]);
      var fin = {};
      D.raw(ctx, function(){
        /* chambre noire */
        ctx.save(); ctx.shadowColor = "rgba(10,18,34,.35)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; D.rr(ctx, px, py, pw, ph, 14); ctx.fillStyle = D.lin(ctx, 0, py, 0, py + ph, [[0, "#0b1222"], [1, "#182238"]]); ctx.fill(); ctx.restore(); ctx.save(); D.rr(ctx, px, py, pw, ph, 14); ctx.clip();
        /* écran */
        ctx.fillStyle = D.lin(ctx, xs, 0, xs + 12, 0, [[0, "#f4f6fa"], [1, "#aab4c4"]]); ctx.fillRect(xs, py + 14, 11, ph - 28);
        /* prisme en volume : face arrière décalée, arêtes, verre */
        var ox = mob ? 13 : 18, oy = mob ? -8 : -11, B = function(p){ return [p[0] + ox, p[1] + oy]; }, tri = function(a, b, e){ ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(e[0], e[1]); ctx.closePath(); };
        ctx.beginPath(); [ap, B(ap), B(bR), bR].forEach(function(q, i){ ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = "rgba(150,190,240,.20)"; ctx.fill(); tri(B(ap), B(bL), B(bR)); ctx.strokeStyle = "rgba(190,215,250,.22)"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.strokeStyle = "rgba(205,225,255,.55)"; [ap, bR].forEach(function(q){ var z = B(q); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(z[0], z[1]); ctx.stroke(); }); ctx.beginPath(); ctx.moveTo(B(ap)[0], B(ap)[1]); ctx.lineTo(B(bR)[0], B(bR)[1]); ctx.stroke();
        tri(ap, bL, bR); ctx.fillStyle = D.lin(ctx, bL[0], bL[1], bR[0], ap[1], [[0, "rgba(170,205,250,.34)"], [0.5, "rgba(120,165,225,.15)"], [1, "rgba(190,220,255,.30)"]]); ctx.fill(); ctx.strokeStyle = "rgba(232,242,255,.92)"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
        /* faisceau blanc ou laser */
        var cb = las ? "#ff2a2a" : "#ffffff"; ctx.save(); ctx.lineCap = "round"; D.line(ctx, [So, E], D.rgba(cb, 0.16), 15); D.line(ctx, [So, E], D.rgba(cb, 0.35), 8); D.line(ctx, [So, E], las ? "#ff5a4a" : "#ffffff", 4); ctx.restore();
        /* chaque longueur d'onde, additionnée aux autres : blanc tant qu'elles se superposent */
        ctx.save(); ctx.globalCompositeOperation = "lighter"; var tac = [], N = las ? 1 : 56, j, moyE = v.A / 2 - (moy.tir ? 89.9 : moy.e), mR = -(v.A / 2) + moy.r1;
        function trajet(l){ var q = calc(l), a1 = -v.A / 2 + (las ? q.r1 : moy.r1 + K * (q.r1 - moy.r1)), dd = dir(a1), z = croise(E, dd, ap, bR); if (!z) return {P:[E, [E[0] + dd[0] * 400, E[1] + dd[1] * 400]], base:true, q:q}; var X = [E[0] + dd[0] * z[0], E[1] + dd[1] * z[0]], T = {q:q, P:[E, X]};
          if (q.tir){ var nx = Math.cos(a2), ny = -Math.sin(a2), sc = dd[0] * nx + dd[1] * ny, rd = [dd[0] - 2 * sc * nx, dd[1] - 2 * sc * ny], y = croise(X, rd, bL, bR) || croise(X, rd, ap, bL); T.P.push(y ? [X[0] + rd[0] * y[0], X[1] + rd[1] * y[0]] : [X[0] + rd[0] * 60, X[1] + rd[1] * 60]); T.tir = true; return T; }
          var e = las ? q.e : Math.min(89, (moy.tir ? q.e : moy.e + K * (q.e - moy.e))), a3 = v.A / 2 - e, d3 = dir(a3), u = (xs - X[0]) / Math.max(0.02, d3[0]); T.P.push([xs, X[1] + d3[1] * u]); T.a = a3; T.X = X; return T; }
        for (j = 0; j < N; j++){ var l = las ? LL : D.lerp(LV, LR, j / (N - 1)), T = trajet(l), co = las ? "#ff3b30" : teinte(l), f = hl > 0 ? 1 - 0.72 * hl * (Math.abs(l - LR) < 0.011 || Math.abs(l - LV) < 0.011 ? 0 : 1) : 1, al = (las ? 0.9 : 0.15) * f, P = T.P; if (T.base){ var z2 = croise(E, [P[1][0] - E[0], P[1][1] - E[1]], bL, bR); if (z2) P[1] = [E[0] + (P[1][0] - E[0]) * z2[0], E[1] + (P[1][1] - E[1]) * z2[0]]; }
          D.line(ctx, P.slice(0, 2), D.rgba(co, al), las ? 4 : 4); if (P[2]) D.line(ctx, P.slice(1), D.rgba(co, al * (T.tir ? 0.5 : 1)), las ? 4 : 4.4); if (T.a != null){ tac.push([P[2][1], co, f]); if (las || j === 0) fin.v = P[2]; if (las || j === N - 1) fin.r = P[2]; if (Math.abs(j - (N - 1) / 2) < 1) fin.m = T; if (las) fin.m = T; } }
        ctx.restore(); tac.forEach(function(q, i){ ctx.fillStyle = D.mix("#e9edf3", q[1], 0.25 + 0.75 * q[2]); var yy = las || !i ? q[0] - 1.6 : tac[i - 1][0]; ctx.fillRect(xs, Math.min(yy, q[0]) - 0.4, 11, Math.max(3.2, Math.abs(q[0] - yy) + 0.8)); });
        /* grains de lumière */
        for (j = 0; j < 3; j++){ var u = (T0 * 0.55 + j / 3) % 1, lst = las ? [LL] : [LV, 0.49, 0.53, 0.58, 0.62, LR]; lst.forEach(function(l){ var P = [So].concat(trajet(l).P), d = [], tot = 0, m; for (m = 1; m < P.length; m++){ d.push(Math.hypot(P[m][0] - P[m - 1][0], P[m][1] - P[m - 1][1])); tot += d[m - 1]; } var s = u * tot, a = 0; for (m = 0; m < d.length; m++){ if (s <= a + d[m]){ var w = (s - a) / d[m], x = D.lerp(P[m][0], P[m + 1][0], w), y = D.lerp(P[m][1], P[m + 1][1], w), cc = m < 2 ? (las ? "#ff5a4a" : "#ffffff") : teinte(l); ctx.fillStyle = D.rad(ctx, x, y, 0, 9, [[0, D.rgba(cc, 0.85)], [1, D.rgba(cc, 0)]]); ctx.beginPath(); ctx.arc(x, y, 9, 0, 6.2832); ctx.fill(); D.disc(ctx, x, y, 2.6, m > 1 ? D.shade(cc, 0.55) : "#ffffff"); break; } a += d[m]; } }); }
        /* normale et angle d'incidence */
        var na = 180 - v.A / 2, nn = dir(na), ln = mob ? 46 : 60; D.line(ctx, [[E[0] - nn[0] * 22, E[1] - nn[1] * 22], [E[0] + nn[0] * ln, E[1] + nn[1] * ln]], "rgba(200,215,240,.65)", 1.2, [4, 4]); ctx.strokeStyle = "#ffb54a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(E[0], E[1], ln * 0.72, Math.PI + v.A / 2 * D2R - v.i * D2R, Math.PI + v.A / 2 * D2R, false); ctx.save(); ctx.beginPath(); var q0 = -(180 - v.A / 2) * D2R, q1 = -(180 + p0) * D2R; ctx.arc(E[0], E[1], ln * 0.72, q1, q0, false); ctx.stroke(); ctx.restore();
        /* déviation : prolongement du rayon incident, arcs vers le rouge et le violet */
        var dv = on ? D.u(t, 8.4, 9) * (1 - D.u(t, 12.7, 13.1)) : 0; if (dv > 0 && fin.m){ ctx.save(); ctx.globalAlpha = dv; var q = fin.m, b3 = dir(q.a), den = d0[0] * b3[1] - d0[1] * b3[0], uu = ((q.X[0] - E[0]) * b3[1] - (q.X[1] - E[1]) * b3[0]) / den, C = [E[0] + d0[0] * uu, E[1] + d0[1] * uu], far = mob ? 122 : 168; D.line(ctx, [C, [C[0] + d0[0] * far, C[1] + d0[1] * far]], "#dbe6f7", 1.6, [6, 5]); [[fin.r, "#ff6a5e", 0.66], [fin.v, "#b68cff", 0.8]].forEach(function(z){ var g = Math.atan2(z[0][1] - C[1], z[0][0] - C[0]), r = far * z[2], m = -p0 * D2R; ctx.strokeStyle = z[1]; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(C[0], C[1], r, m, g, false); ctx.stroke(); ctx.save(); ctx.translate(C[0] + r * Math.cos(g), C[1] + r * Math.sin(g)); ctx.rotate(g + Math.PI / 2); ctx.fillStyle = z[1]; ctx.beginPath(); ctx.moveTo(1, 0); ctx.lineTo(-9, -4.5); ctx.lineTo(-9, 4.5); ctx.closePath(); ctx.fill(); ctx.restore(); }); ctx.restore(); }
        /* lampe : boîtier, fente, poignée */
        ctx.save(); ctx.translate(So[0], So[1]); ctx.rotate(Math.atan2(d0[1], d0[0])); D.rr(ctx, -30, -14, 32, 28, 6); ctx.fillStyle = D.lin(ctx, 0, -14, 0, 14, las ? [[0, "#8a95a6"], [0.5, "#4c5a6e"], [1, "#2b3645"]] : [[0, "#f0d9a4"], [0.5, "#b98a3c"], [1, "#6f4f1d"]]); ctx.fill(); ctx.fillStyle = las ? "#ff5a4a" : "#ffffff"; ctx.fillRect(-1, -5, 4, 10); ctx.restore(); D.disc(ctx, So[0] - d0[0] * 14, So[1] - d0[1] * 14, 7, "#ffffff"); ctx.strokeStyle = "#e08a1e"; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(So[0] - d0[0] * 14, So[1] - d0[1] * 14, 7, 0, 6.2832); ctx.stroke(); G.s = [So[0] - d0[0] * 14, So[1] - d0[1] * 14];
        ctx.restore();
        /* textes dans la chambre noire */
        var lab = function(s, x, y, col, a, z){ if (y < py + 14 || y > py + ph - 32) return; D.T(ctx, s, x, y, {s:z || (mob ? 14 : 15), w:800, c:col, a:a}); }, mon = !on || t > 3.2, deg = !on || (t > 8 && t < 18.6);
        D.T(ctx, "i = " + v.i + "°", E[0] - (mob ? 34 : 50), Math.max(py + 18, E[1] - Math.abs(nn[1]) * ln - 15), {s:mob ? 14 : 15, w:800, c:"#ffb54a"});
        if (mon && ok && fin.r && fin.v){ var tg = fin.m ? Math.tan(-fin.m.a * D2R) : 0, zs = mob ? 14 : 15, da = on && las ? 0 : deg ? 1 : 0, haut = da && tg > -0.2, w0 = D.tw(ctx, "violet", zs, 800) + 7, yr = fin.r[1] - 14 - Math.min(70, w0 * Math.max(0, tg)), yv = fin.v[1] + 15 + Math.min(70, w0 * Math.max(0, -tg)); if (yr > py + (haut ? 58 : 14)) lab(las ? "laser" : "rouge", xs - 7, yr, "#ff8177", "right"); if (!las && yv < py + ph - 34) lab("violet", xs - 7, yv, "#c3a1ff", "right");
          if (da){ var yd = haut ? py + 22 : py + ph - 74; lab((las ? "laser : " : "rouge : ") + A1(las ? L.d : R.d), xs - 7, yd, "#ff8177", "right"); if (!las) lab("violet : " + A1(Vi.d), xs - 7, yd + 20, "#c3a1ff", "right"); } }
        if (!las && ok) D.T(ctx, K > 1 ? "dessin : écarts entre couleurs × " + K : "écarts entre couleurs à l'échelle", px + 14, py + ph - 15, {s:12.5, w:600, c:"#a9b8d0", a:"left"}); });
      if (!on) D.appel(ctx, G.s[0], G.s[1], 10, "#e08a1e", T0);
      /* ---- carte : indice du verre selon la longueur d'onde ---- */
      var yc = py + ph + 12; D.card(ctx, 10, yc, W - 20, H - yc - 10); var n0 = ind(0.7), n1 = ind(0.4), mg = (n1 - n0) * 0.12, st = v.g === "crown" ? 0.01 : v.g === "flint" ? 0.02 : 0.05, yt = [], z; for (z = Math.ceil((n0 - mg) / st) * st; z <= n1 + mg; z += st) yt.push([z, D.fx(z, 2)]); var Q = D.plot(ctx, {L:58, R:W - 32, T:yc + 38, B:H - 58, x0:400, x1:700, y0:n0 - mg, y1:n1 + mg, xt:[[400, "400"], [500, "500"], [600, "600"], [700, "700"]], yt:yt}); D.T(ctx, mob ? "indice n du verre" : "indice n du verre selon la couleur", 24, yc + 18, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, mob ? "longueur d'onde (nm)" : "longueur d'onde dans le vide (nm)", Q.R, H - 25, {s:13, w:700, c:D.MUT, a:"right"});
      D.raw(ctx, function(){ var i, m = 75, g = (Q.R - Q.L) / m; for (i = 0; i < m; i++){ var l = 0.4 + 0.3 * (i + 0.5) / m; ctx.fillStyle = D.rgba(teinte(l), las ? 0.22 : 0.95); ctx.fillRect(Q.L + i * g, Q.B - 9, g + 0.6, 9); } });
      var tr = on ? D.ease(D.u(t, 3.4, 7)) : 1, C = [], i; for (i = 0; i <= 80; i++){ var l = D.lerp(0.4, 0.4 + 0.3 * tr, i / 80); C.push([Q.X(l * 1000), Q.Y(ind(l))]); } if (tr > 0.01) D.line(ctx, C, D.INK, 2.8);
      var pts = las ? [[LL, RD, L.n]] : [[LV, VI, Vi.n], [LR, RD, R.n]], vis = on ? D.u(t, 8, 8.5) : 1, nb = on ? t >= 13 : true; if (vis > 0) pts.forEach(function(q){ ctx.save(); ctx.globalAlpha *= vis; var x = Q.X(q[0] * 1000), y = Q.Y(q[2]); D.line(ctx, [[x, Q.B - 9], [x, y]], q[1], 1.6, [4, 4]); if (nb) D.line(ctx, [[Q.L, y], [x, y]], q[1], 1.6, [4, 4]); D.dot(ctx, x, y, q[1], 6.5); if (nb){ var s = D.fx(q[2], 3); if (q[0] < 0.5) D.T(ctx, "violet " + s, x + 14, y - 1, {s:15, w:800, c:q[1], a:"left"}); else D.T(ctx, (las ? "laser " : "rouge ") + s, Q.R, y - 31, {s:15, w:800, c:q[1], a:"right"}); } ctx.restore(); });
      V.end();
      var x = on && t < 8; if (las){ ro.set(0, D.fx(L.n, 3) + " (laser, 650 nm)"); ro.set(1, L.tir ? "ne sort pas" : A1(L.d)); ro.set(2, "pas de violet"); ro.set(3, "aucun"); } else { ro.set(0, on && t < 13 ? "?" : D.fx(R.n, 3) + " / " + D.fx(Vi.n, 3)); ro.set(1, x ? "?" : R.tir ? "ne sort pas" : A1(R.d)); ro.set(2, x ? "?" : Vi.tir ? "ne sort pas" : A1(Vi.d)); ro.set(3, x ? "?" : R.tir || Vi.tir ? "—" : D.fx(Vi.d - R.d, 2) + "°"); }
      nt(on ? "Rouge : 680 nm, violet : 410 nm. L'écart réel est petit (1,39°) : il est agrandi sur le dessin pour se voir." : !ok ? "Sur la deuxième face, l'angle dépasse l'angle limite" + (R.tir ? "" : " pour une partie des couleurs") + " : réflexion totale. Diminue l'angle du prisme ou augmente l'incidence." : las ? "Un laser n'émet qu'une couleur (ici 650 nm, n = " + D.fx(L.n, 3) + ") : il est dévié de " + A1(L.d) + ", mais reste un seul rayon." : "Le violet (n plus grand) est plus dévié que le rouge : " + A1(Vi.d) + " contre " + A1(R.d) + ".", on || ok ? "" : "warn"); }
    k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c09-prisme> */
})();
