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
/* Physique 4e · chapitre 10 · Lentilles, œil et couleurs */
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
SFA.sim({
  id:"p4-c10-banc-optique", ch:"c10", tag:"Classique",
  titre:"Banc d'optique : l'image par une lentille convergente",
  resume:"Un vrai banc d'optique : objet lumineux, lentille convergente et écran sur un rail gradué. L'image n'est nette qu'à une seule position de l'écran.",
  but:"Glisse l'écran le long du rail jusqu'à ce que l'image soit nette (regarde la vignette « sur l'écran »). Glisse aussi l'objet (vers la lentille, ou vers le haut pour l'agrandir) ou change la distance focale. Les trois rayons particuliers construisent l'image B′ du point B. Essaie de cacher la moitié de la lentille. (Échelle verticale agrandie.)",
  aRetenir:"Trois rayons particuliers issus de B : parallèle à l'axe → ressort en passant par le foyer image F′ ; passant par le centre optique O → non dévié ; passant par le foyer objet F → ressort parallèle à l'axe. Ils se croisent en B′ : c'est là qu'il faut placer l'écran pour une image nette. Grandissement γ = A′B′ / AB (négatif : image renversée). Objet au-delà de F : image réelle et renversée ; objet entre F et la lentille : image virtuelle, droite et agrandie (loupe), qu'on ne peut pas recevoir sur un écran.",
  piege:"L'image ne se forme pas « sur la lentille » mais en A′B′ : ailleurs, l'écran reçoit une tache floue. Cacher la moitié de la lentille ne coupe pas la moitié de l'image : l'image reste entière, mais moins lumineuse. Et si on retire l'écran, l'image réelle existe toujours dans l'air. (En Première, la position de l'image se calcule avec la relation de conjugaison.)",
  build:function(k,S){
    var D = LABC, c = k.canvas(520, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? 10 + 62 + 10 + 286 + 10 + 140 + 10 : 10 + 60 + 10 + 340 + 10 + 140 + 10; });
    function stop(){ demo.stop(); }
    function fitR(a, as, b, bs2, lab){ var x = c.ctx; return Math.max(D.tw(x, a, as, 800), D.tw(x, b, bs2, 600)) + D.tw(x, lab, 13, 800) + 80 < c.W; }   /* étiquette de droite de l'en-tête : seulement si elle a la place */
    var f = k.slider("Distance focale f′", 5, 30, 1, 12, "cm", stop);
    var p = k.slider("Distance objet – lentille", 3, 42, 1, 30, "cm", stop);
    var h = k.slider("Hauteur de l'objet AB", 1, 4, 0.5, 3, "cm", stop);
    var sd = k.slider("Position de l'écran (après la lentille)", 2, 54, 0.5, 20, "cm", stop);
    var mk = k.toggle("Cacher la moitié haute de la lentille", false, stop);
    var demo = D.demo(k, function(){ st.dt = 0; f.set(12); h.set(3); mk.set(false); });
    var ro = k.readouts(["Position de l'image OA′", "Grandissement γ", "Nature de l'image", "Sur l'écran", "Vergence C = 1/f′ (vue en Première)"]);
    var nt = k.note("", "");
    var st = {T:0, dt:0, drag:null, hint:true}, G = null;
    var RL = 90, RMIN = 46, RMAX = 146, LR = 4, DL = 6, C1 = "#b45309", C2 = "#0f7a5c", C3 = "#1a5fa8";
    /* démo : on cherche la position nette de l'écran, puis on rapproche l'objet, puis on passe en loupe */
    var TRK = [[0, 30, 20, 3], [1.6, 30, 8, 3], [3.9, 30, 34, 3], [5.9, 30, 20, 3], [8.6, 30, 20, 3], [10.2, 18, 20, 3], [12.4, 18, 36, 3], [15, 18, 36, 3], [16.6, 7, 36, 1.5], [20.6, 7, 36, 1.5], [22.2, 30, 20, 3], [23, 30, 20, 3]];
    function track(t){ t = t % TRK[TRK.length - 1][0]; for (var i = 1; i < TRK.length; i++) if (t <= TRK[i][0]){ var a = TRK[i - 1], b = TRK[i], u = D.ease((t - a[0]) / (b[0] - a[0])); return [D.lerp(a[1], b[1], u), D.lerp(a[2], b[2], u), D.lerp(a[3], b[3], u)]; } return [30, 20, 3]; }
    function optics(){ var F = f.value, P = p.value, inf = Math.abs(P - F) < 1e-9, q = inf ? Infinity : F * P / (P - F), g = inf ? NaN : -q / P; return {F:F, P:P, H:h.value, q:q, g:g, inf:inf, real:!inf && q > 0}; }
    function geom(){
      var W = c.W, mob = W < 460, ch = mob ? 62 : 60, by = 10 + ch + 10, bh = mob ? 286 : 340, sx = (W - 20 - 32) / (RMAX - RMIN), x0 = 10 + 16;
      var railY = by + bh - (mob ? 40 : 44), axY0 = by + 30 + (railY - 16 - by - 30) / 2, vs0 = (axY0 - by - 34) / (LR + 0.3);
      /* échelle verticale adaptée : l'objet et l'image (dans le cadre) tiennent entre le haut de la carte et le banc gradué */
      var o = optics(), up = Math.max(LR, o.H), dn = LR, cap = 3.2 * LR;
      if (o.real && RL + o.q <= RMAX) dn = Math.max(dn, Math.min(cap, Math.abs(o.g * o.H)));
      if (!o.real && !o.inf && RL + o.q >= RMIN) up = Math.max(up, Math.min(cap, o.g * o.H));
      var top = by + 40, bot = railY - 12, vs = Math.min(vs0, (bot - top) / (up + dn + 0.6)), axY = D.clamp(axY0, top + (up + 0.3) * vs, bot - (dn + 0.3) * vs);
      return {W:W, H:c.H, mob:mob, ch:ch, by:by, bh:bh, sx:sx, x0:x0, railY:railY, axY:axY, vs:vs, cap:cap, X:function(r){ return x0 + (r - RMIN) * sx; }, Y:function(y){ return axY - y * vs; }};
    }
    c.pointer(function(type, pt){
      if (!G) return;
      var o = optics(), xo = G.X(RL - o.P), xs = G.X(RL + sd.value);
      var onO = Math.abs(pt.x - xo) < 18 && pt.y > G.Y(o.H) - 18 && pt.y < G.railY + 10, onS = Math.abs(pt.x - xs) < 18 && pt.y > G.Y(LR) - 10 && pt.y < G.railY + 14;
      if (type === "move"){ c.cv.style.cursor = onO || onS ? "grab" : "default"; return; }
      if (type === "down"){ st.drag = onS ? "s" : onO ? "o" : null; if (st.drag){ demo.stop(); st.hint = false; } }
      if ((type === "down" || type === "drag") && st.drag){
        var r = (pt.x - G.x0) / G.sx + RMIN;
        if (st.drag === "o"){ p.set(Math.round(D.clamp(RL - r, 3, 42))); var hy = (G.axY - pt.y) / G.vs; if (pt.y < G.axY - 6) h.set(Math.round(D.clamp(hy, 1, 4) * 2) / 2); }
        else { var d = Math.round(D.clamp(r - RL, 2, 54) * 2) / 2, o2 = optics(); if (o2.real && Math.abs(d - o2.q) < 0.9) d = Math.round(o2.q * 2) / 2; sd.set(d); }
        render(); }
      if (type === "up") st.drag = null;
    });
    /* lettre F tracée en traits : hauteur hh, centrée sur (x, y) ; inv : renversée (rotation de 180°) */
    /* flèche lumineuse (l'objet AB) : hauteur hh, centrée sur (x, y) ; inv : renversée */
    function glyphA(ctx, x, y, hh, inv, col, lw){
      var sg = inv ? 1 : -1, y0 = y - sg * hh / 2, y1 = y + sg * hh / 2, hs = Math.max(6, hh * 0.22);
      ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1 - sg * hs * 0.7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x - hs * 0.6, y1 - sg * hs); ctx.lineTo(x + hs * 0.6, y1 - sg * hs); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    var hasF = (function(){ try { return "filter" in document.createElement("canvas").getContext("2d"); } catch (e){ return false; } })();
    function render(){
      var ctx = c.ctx; G = geom(); var W = G.W, H = G.H, mob = G.mob, X = G.X, Y = G.Y, o = optics(), i, d = sd.value, masked = mk.value;
      var spot = o.real ? DL * Math.abs(d - o.q) / o.q : NaN, sharp = o.real && spot <= 0.15, Hi = o.real ? o.g * o.H : NaN;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- le banc ---- */
      D.card(ctx, 10, G.by, W - 20, G.bh, {fill:"rgba(255,255,255,.9)"});
      var xL = X(RL), xA = X(RL - o.P), xS = X(RL + d), ax = G.axY;
      ctx.save(); ctx.beginPath(); ctx.rect(10, G.by, W - 20, G.railY - 3 - G.by); ctx.clip();
      D.line(ctx, [[X(0) - 8, ax], [X(RMAX) + 8, ax]], "rgba(95,107,122,.5)", 1, [6, 4]);
      /* foyers */
      [[-o.F, "F"], [o.F, "F′"]].forEach(function(q){ var xf = X(RL + q[0]); D.ball(ctx, xf, ax, 3.6, "#6236c4"); });
      /* rayons particuliers depuis B */
      var Bx = RL - o.P, By = o.H, xEnd = RL + d;   /* l'écran arrête la lumière */
      function seg(r1, y1, r2, y2, col, w, dash){ D.line(ctx, [[X(r1), Y(y1)], [X(r2), Y(y2)]], col, w || 2, dash); }
      function out(yl, col){   /* rayon sortant de la lentille à la hauteur yl : vers B′ réel, ou en s'écartant depuis B′ virtuel */
        if (o.inf){ seg(RL, yl, xEnd, yl - By / o.P * (xEnd - RL), col, 2.2); return; }
        var slope = (o.g * o.H - yl) / o.q;
        seg(RL, yl, xEnd, yl + slope * (xEnd - RL), col, 2.2);
        if (!o.real) seg(RL, yl, RL + o.q, o.g * o.H, col, 1.3, [4, 4]);
      }
      var rays = [];
      if (!masked){
        rays.push([By, C1]); rays.push([0, C2]);
        if (!o.inf){ var y3 = -By * o.F / (o.P - o.F); if (Math.abs(y3) <= LR) rays.push([y3, C3]); }
      } else { rays.push([-0.25 * LR, C3]); rays.push([-0.55 * LR, C3]); rays.push([-0.85 * LR, C3]); rays.push([0, C2]); }
      rays.forEach(function(r){ seg(Bx, By, RL, r[0], r[1], 2.2); out(r[0], r[1]); });
      if (masked){ /* rayons arrêtés par le cache */ [0.4, 0.75].forEach(function(u){ seg(Bx, By, RL, u * LR, "rgba(95,107,122,.5)", 1.4, [3, 3]); }); }
      /* image dans l'air (fantôme) si l'écran n'est pas dessus */
      var lateB = null;
      if (o.real && RL + o.q <= RMAX + 4 && Math.abs(Hi) <= G.cap){ ctx.save(); ctx.globalAlpha = sharp ? 0 : 0.45; D.arrow(ctx, X(RL + o.q), ax, X(RL + o.q), Y(Hi), D.RED, 3, 11, [5, 4]); ctx.restore(); if (!sharp) D.T(ctx, "B′", X(RL + o.q) + 9, Y(Hi), {s:12, w:800, c:D.RED, a:"left", halo:"#ffffff"}); }
      if (!o.real && !o.inf && o.g * o.H <= G.cap && RL + o.q >= RMIN){ ctx.save(); ctx.globalAlpha = 0.55; D.arrow(ctx, X(RL + o.q), ax, X(RL + o.q), Y(o.g * o.H), D.RED, 3, 11, [5, 4]); ctx.restore(); lateB = [X(RL + o.q) - 8, Y(o.g * o.H) + 2]; }
      /* image hors du cadre : repère au bord */
      var lateTag = null;
      var outTxt = null, outX = 0, outA = "left";
      if (o.real && RL + o.q > RMAX){ outTxt = "image à " + S.fmt(o.q, 0) + " cm →"; outX = W - 18; outA = "right"; }
      else if (!o.real && !o.inf && RL + o.q < RMIN){ outTxt = "← image virtuelle à " + S.fmt(-o.q, 0) + " cm"; outX = 22; }
      else if (!o.inf && Math.abs(o.g * o.H) > G.cap){ outTxt = "image plus grande que le cadre"; outX = o.real ? W - 18 : 22; outA = o.real ? "right" : "left"; }
      if (outTxt) lateTag = [outTxt, outX, o.real ? ax + 40 : G.railY - 24, outA];
      /* impulsions de lumière le long du rayon par O */
      var u = (st.T * 0.5) % 1, sl2 = -By / (RL - Bx), xp = Bx + (xEnd - Bx) * u; D.glow(ctx, X(xp), Y(By + sl2 * (xp - Bx)), 8, "#ffd27a", 0.9);
      ctx.restore();
      /* rail gradué */
      var ry = G.railY;
      ctx.fillStyle = D.lin(ctx, 0, ry, 0, ry + 14, [[0, "#e7ebf0"], [0.45, "#b9c2cc"], [1, "#8792a0"]]); D.rr(ctx, X(RMIN) - 6, ry, X(RMAX) - X(RMIN) + 12, 14, 4); ctx.fill();
      ctx.strokeStyle = "rgba(19,35,58,.55)"; ctx.lineWidth = 1; ctx.beginPath();
      for (i = RMIN; i <= RMAX; i += (mob ? 1 : 1)){ var tl = i % 10 === 0 ? 7 : i % 5 === 0 ? 5 : 3; ctx.moveTo(Math.round(X(i)) + 0.5, ry); ctx.lineTo(Math.round(X(i)) + 0.5, ry + tl); } ctx.stroke();
      for (i = 50; i <= 140; i += (mob ? 20 : 10)) D.T(ctx, String(i), X(i), ry + 23, {s:11, w:700, c:D.MUT});
      if (!mob) D.T(ctx, "cm", X(RMAX) + 6, ry + 23, {s:11, w:700, c:D.MUT, a:"right"});
      
      function rider(x, top){ ctx.fillStyle = D.lin(ctx, x - 2, 0, x + 2, 0, [[0, "#6d7884"], [0.5, "#c9d0d8"], [1, "#5b6570"]]); ctx.fillRect(x - 2, top, 4, ry - top); D.box(ctx, x - 11, ry - 7, 22, 12, "#3a4656", 3); }
      /* objet lumineux : lanterne + flèche AB */
      rider(xA, Y(0) + 2);
      /* boîtier de lampe (aérations, câble) qui éclaire une plaque où est découpée la flèche AB */
      var lbH = Math.max(40, o.H * G.vs + 16), lbW = mob ? 22 : 28, lbx = Math.max(12, xA - 7 - lbW), lby = ax - o.H * G.vs / 2 - lbH / 2;
      ctx.fillStyle = D.lin(ctx, lbx + lbW / 2 - 2, 0, lbx + lbW / 2 + 2, 0, [[0, "#6d7884"], [0.5, "#c9d0d8"], [1, "#5b6570"]]); ctx.fillRect(lbx + lbW / 2 - 2, lby + lbH, 4, ry - lby - lbH); D.box(ctx, lbx + lbW / 2 - 11, ry - 7, 22, 12, "#3a4656", 3);
      D.box(ctx, lbx, lby, lbW, lbH, "#cfd5dd", 6);
      ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1.5; ctx.beginPath(); for (var vv = 0; vv < 4; vv++){ ctx.moveTo(lbx + 7, lby + 9 + vv * 6); ctx.lineTo(lbx + lbW - 7, lby + 9 + vv * 6); } ctx.stroke();
      D.glow(ctx, xA - 3, ax - o.H * G.vs / 2, o.H * G.vs * 0.7 + 10, "#ffe9a8", 0.55);
      ctx.fillStyle = "rgba(255,248,225,.75)"; ctx.fillRect(xA - 4, Y(o.H) - 4, 5, o.H * G.vs + 8); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 1; ctx.strokeRect(xA - 4, Y(o.H) - 4, 5, o.H * G.vs + 8);
      D.arrow(ctx, xA, ax, xA, Y(o.H), "#e0861a", 4, 12); D.ball(ctx, xA, ax, 3.5, "#e0861a");
      D.T(ctx, "B", xA + 9, Y(o.H) - 10, {s:12, w:800, c:D.RED, a:"left", halo:"#ffffff"});
      /* lentille */
      rider(xL, Y(-LR) + 2);
      ctx.fillStyle = D.lin(ctx, xL - 9, 0, xL + 9, 0, [[0, "rgba(150,195,235,.55)"], [0.5, "rgba(225,240,252,.85)"], [1, "rgba(130,180,225,.55)"]]); ctx.strokeStyle = "#2c4a6a"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(xL, Y(LR)); ctx.quadraticCurveTo(xL + 15, ax, xL, Y(-LR)); ctx.quadraticCurveTo(xL - 15, ax, xL, Y(LR)); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (masked){ ctx.fillStyle = "#3a4656"; D.rr(ctx, xL - 8, Y(LR) - 2, 16, Y(0) - Y(LR) + 2, 3); ctx.fill(); D.T(ctx, "cache", xL - 12, Y(LR * 0.85), {s:11, w:800, c:D.MUT, a:"right", halo:"#ffffff", hw:4}); }
      /* écran */
      var sH = LR - 0.4, sHd = Math.max(sH, o.real && RL + o.q <= RMAX ? Math.min(G.cap, Math.abs(Hi)) + 0.5 : 0);
      rider(xS, Y(-sHd) + 2);
      ctx.fillStyle = D.lin(ctx, xS - 4, 0, xS + 5, 0, [[0, "#f4f6f8"], [1, "#c3cad3"]]); D.rr(ctx, xS - 3, Y(sH), 7, Y(-sHd) - Y(sH), 2); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.4)"; ctx.lineWidth = 1; ctx.stroke();
      if (o.real && sharp) D.arrow(ctx, xS - 1, ax, xS - 1, Y(D.clamp(Hi, -sHd + 0.3, sH - 0.3)), D.RED, 4, 11);
      /* rangée d'étiquettes en haut de la carte : lentille, puis écran (décalé s'il touche) */
      var lt = "lentille f′ = " + S.fmt(o.F, 0) + " cm", lhw = D.tw(ctx, lt, 11, 800) / 2, lxc = D.clamp(xL, 22 + lhw, W - 22 - lhw), ehw = D.tw(ctx, "écran", 11, 800) / 2, exc = Math.max(xS, lxc + lhw + ehw + 10);
      if (exc + ehw > W - 18) exc = Math.min(xS, lxc - lhw - ehw - 10);
      D.T(ctx, lt, lxc, G.by + 16, {s:11, w:800, c:"#2c4a6a", halo:"#ffffff"}); D.T(ctx, "écran", exc, G.by + 16, {s:11, w:800, c:D.INK, halo:"#ffffff"});
      /* étiquettes sous l'axe, sur deux rangées si elles se touchent */
      var labs = [[xA, "A", D.RED], [X(RL - o.F), "F", "#6236c4"], [xL, "O", D.INK], [X(RL + o.F), "F′", "#6236c4"]].sort(function(u, v){ return u[0] - v[0]; }), lastX = [-1e9, -1e9];
      labs.forEach(function(q){ var w2 = D.tw(ctx, q[1], 12, 800) / 2 + 3, row = q[0] - w2 < lastX[0] ? (q[0] - w2 < lastX[1] ? 2 : 1) : 0; if (row === 2) row = 1; var lx2 = q[0] + (row === 0 ? 0 : 0); lastX[row] = q[0] + w2 + 2;
        D.T(ctx, q[1], lx2 + (q[1] === "O" ? 8 : 0), ax + 14 + row * 15, {s:12, w:800, c:q[2], halo:"rgba(255,255,255,.95)", hw:4}); });
      if (lateB) D.T(ctx, "B′", lateB[0], lateB[1], {s:12, w:800, c:D.RED, a:"right", halo:"#ffffff", hw:4});
      if (lateTag) D.tag(ctx, lateTag[0], lateTag[1], lateTag[2], {s:11, c:D.RED, a:lateTag[3]});
      if (st.hint && !demo.on && !(lateTag && !o.real)) D.tag(ctx, "glisse l'écran", D.clamp(xS, 60, W - 60), G.by + 36, {s:11, c:D.MUT});
      /* ---- vignette : ce que montre l'écran ---- */
      var iy = G.by + G.bh + 10, ih = H - iy - 10;
      D.card(ctx, 10, iy, W - 20, ih);
      var sw = ih - 24, sxx = 22, syy = iy + 12, VIEW = 6;
      D.raw(ctx, function(){
        ctx.save(); D.rr(ctx, sxx, syy, sw, sw, 6); ctx.clip();
        ctx.fillStyle = D.lin(ctx, 0, syy, 0, syy + sw, [[0, "#3b4350"], [1, "#2a313b"]]); ctx.fillRect(sxx, syy, sw, sw);
        var pxcm = sw / VIEW, lum = masked ? 0.5 : 1;
        if (o.real){
          var gh = Math.abs(Hi) * pxcm, bl = spot * pxcm / 3, a = lum * D.clamp(gh / (gh + 1.2 * bl), 0.3, 1), cx = sxx + sw / 2, cy = syy + sw / 2;
          var lw = Math.max(2.5, gh * 0.15);
          if (bl > 0.6){ var Rp = D.clamp((gh + spot * pxcm) / 2, 10, sw * 0.7); ctx.fillStyle = D.rad(ctx, cx, cy, 0, Rp, [[0, "rgba(255,241,194," + (0.42 * lum) + ")"], [0.6, "rgba(255,241,194," + (0.22 * lum) + ")"], [1, "rgba(255,241,194,0)"]]); ctx.fillRect(sxx, syy, sw, sw); }
          if (bl > 0.6 && hasF){ ctx.filter = "blur(" + Math.min(26, bl).toFixed(1) + "px)"; }
          ctx.globalAlpha = Math.max(0.12, a); glyphA(ctx, cx, cy, gh, true, "#fff1c2", lw);
          if (bl > 0.6 && !hasF){ for (var j = 0; j < 10; j++){ var an = j / 10 * 6.2832; ctx.globalAlpha = Math.max(0.05, a) / 4; glyphA(ctx, cx + Math.cos(an) * bl, cy + Math.sin(an) * bl, gh, true, "#fff1c2", lw); } }
          ctx.filter = "none"; ctx.globalAlpha = 1;
        } else { ctx.fillStyle = "rgba(255,241,194," + (0.18 * lum) + ")"; ctx.fillRect(sxx, syy, sw, sw); }
        ctx.restore(); D.rr(ctx, sxx + 0.5, syy + 0.5, sw - 1, sw - 1, 6); ctx.strokeStyle = "rgba(150,165,185,.5)"; ctx.lineWidth = 1; ctx.stroke();
      });
      var tx = sxx + sw + 16, l1, l2, l3, col1;
      if (o.inf){ l1 = "aucune image"; l2 = "objet au foyer F : rayons parallèles"; l3 = "l'écran reçoit une lumière diffuse"; col1 = D.MUT; }
      else if (!o.real){ l1 = "rien de net"; l2 = "objet entre F et la lentille"; l3 = mob ? "regarde à travers la lentille" : "image virtuelle : regarde à travers la lentille"; col1 = "#a85d00"; }
      else if (sharp){ l1 = "image nette"; l2 = "renversée, " + (Math.abs(o.g) > 1.005 ? "agrandie" : Math.abs(o.g) < 0.995 ? "réduite" : "même taille") + (masked ? ", moins lumineuse" : ""); l3 = "A′B′ = " + S.fmt(Math.abs(Hi), 1) + " cm · écran à " + S.fmt(d, 1) + " cm"; col1 = D.GREEN; }
      else { l1 = "image floue"; l2 = "tache de flou de " + S.fmt(spot * 10, 0) + " mm"; l3 = o.q > 70 ? "image nette au-delà du banc" : d < o.q ? "éloigne l'écran de la lentille" : "rapproche l'écran de la lentille"; col1 = D.RED; }
      D.T(ctx, "sur l'écran", tx, iy + 20, {s:11, w:800, c:D.MUT, a:"left"});
      D.T(ctx, l1, tx, iy + 44, {s:mob ? 17 : 20, w:800, c:col1, a:"left"});
      D.T(ctx, l2, tx, iy + 70, {s:mob ? 11 : 12, w:700, c:D.INK, a:"left"});
      D.T(ctx, l3, tx, iy + 90, {s:mob ? 11 : 12, w:600, c:D.MUT, a:"left"});
      /* légende des rayons (ordinateur) */
      if (!mob){ var lx = W - 156, ly = iy + 30; [[C1, "parallèle → par F′"], [C2, "par O : non dévié"], [C3, "par F → parallèle"]].forEach(function(q, j){ D.line(ctx, [[lx, ly + j * 22], [lx + 20, ly + j * 22]], q[0], 2.4); D.T(ctx, q[1], lx + 26, ly + j * 22, {s:11, w:700, c:D.MUT, a:"left"}); }); }
      /* ---- carte du haut ---- */
      var big = o.inf ? "image à l'infini" : !o.real ? "image virtuelle (loupe)" : sharp ? "image nette sur l'écran" : "image floue sur l'écran";
      var small = o.inf ? "OA = −" + S.fmt(o.P, 0) + " cm = −f′ : pas d'image" : "OA = −" + S.fmt(o.P, 0) + " cm · OA′ = " + S.fmt(o.q, 1) + " cm · γ = " + S.fmt(o.g, 2);
      D.head(ctx, 10, 10, W - 20, G.ch, big, small, {bs:mob ? 19 : 24, ss:mob ? 11.5 : 13, c:o.real && sharp ? D.INK : D.INK});
      if (!mob && fitR(big, 24, small, 13, "réelle, renversée")) D.T(ctx, o.inf ? "rayons parallèles" : o.real ? "réelle, renversée" : "droite, agrandie", W - 26, 10 + G.ch / 2, {s:13, w:800, a:"right", c:o.real && sharp ? D.GREEN : o.real ? D.MUT : "#a85d00"});
      ro.set(0, o.inf ? "à l'infini" : S.fmt(o.q, 1) + " cm" + (o.real ? "" : " (du côté de l'objet)"));
      ro.set(1, o.inf ? "—" : S.fmt(o.g, 2));
      ro.set(2, o.inf ? "pas d'image (rayons parallèles)" : (o.real ? "réelle, renversée" : "virtuelle, droite") + (Math.abs(o.g) > 1.005 ? ", agrandie" : Math.abs(o.g) < 0.995 ? ", réduite" : ", même taille"));
      ro.set(3, !o.real ? "rien de net" : sharp ? "nette" + (masked ? " (moins lumineuse)" : "") : "floue (tache " + S.fmt(spot * 10, 0) + " mm)");
      ro.set(4, S.fmt(100 / o.F, 1) + " δ");
      nt.set(o.inf ? "Objet au foyer objet F : les rayons ressortent parallèles, ils ne se croisent jamais. Pas d'image sur l'écran."
        : !o.real ? "L'objet est entre F et la lentille : les rayons ressortent en s'écartant. Leurs prolongements (pointillés) se croisent en une image virtuelle, droite et agrandie, qu'on voit en regardant à travers la lentille : c'est la loupe (vue en Première)."
        : sharp ? "Les trois rayons se croisent en B′, exactement sur l'écran : image nette, " + (masked ? "entière même avec la moitié de la lentille cachée (moins de lumière seulement)." : "renversée, A′B′ = " + S.fmt(Math.abs(Hi), 1) + " cm pour AB = " + S.fmt(o.H, 1) + " cm (γ = " + S.fmt(o.g, 2) + ").")
        : "Les rayons se croisent en B′ à " + S.fmt(o.q, 1) + " cm de la lentille, mais l'écran est à " + S.fmt(d, 1) + " cm : chaque point de l'objet donne une tache. " + (o.q > 70 ? "Ici l'image nette est au-delà du bout du banc : éloigne l'objet." : "Déplace l'écran jusqu'à B′."), o.real && !sharp ? "warn" : "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt; var q = track(st.dt); p.set(Math.round(q[0])); sd.set(Math.round(q[1] * 2) / 2); h.set(Math.round(q[2] * 2) / 2); }
      render();
    });
    lp.play();
  }
});

var EYE = {normal:{d:20.0, n:"Œil normal"}, myope:{d:21.5, n:"Œil myope (trop long)"}, hyper:{d:18.5, n:"Œil hypermétrope (trop court)"}};
/* <v8 p4-c10-oeil-lunettes> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : l'œil en coupe au trait, de vrais verres de lunettes (ménisques) dans leur monture, la relation de conjugaison et ce que voit la personne */
var M = D.M, H = 620;
SFA.sim({
  id:"p4-c10-oeil-lunettes", ch:"c10", tag:"Santé",
  titre:"L'œil et ses lunettes : myopie et hypermétropie",
  resume:"Un œil trop long ou trop court ne forme pas l'image sur la rétine : le verre de lunettes la ramène au bon endroit.",
  but:"Choisis un œil, puis glisse la monture vers le haut ou le bas pour changer la vergence du verre (en dioptries, δ). La vision est nette quand l'image (rouge) tombe sur la rétine (verte). Change aussi la distance de l'objet. (Largeur du faisceau agrandie.)",
  aRetenir:"L'œil est un système convergent (cornée et cristallin) qui forme l'image sur la rétine ; il accommode en augmentant sa vergence pour voir de près. Myopie : image en avant de la rétine, corrigée par une lentille DIVERGENTE (vergence négative). Hypermétropie : image en arrière, corrigée par une lentille CONVERGENTE. Vergence C = 1/f (en dioptries δ, avec f en mètres).",
  piege:"Une lentille divergente rend le faisceau plus divergent : elle recule l'image, utile pour le myope (image trop avant). Les lunettes ne « grossissent » pas l'œil : elles changent la vergence totale. (Modèle d'œil réduit simplifié : lentille unique de 50 δ au repos et rétine à 20 mm (l'œil réel fait ≈ 60 δ pour ≈ 17 mm), verre placé contre l'œil.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29, T0 = 0, G = {}, drag = null, OEIL = {normal:20, myope:21.5, hyper:18.5}, NOM = {normal:"Œil normal", myope:"Œil myope (trop long)", hyper:"Œil hypermétrope (trop court)"};
    var ty = k.seg("Œil", [["normal", "Normal"], ["myope", "Myope"], ["hyper", "Hypermétrope"]], "myope", stop), ac = k.seg("Accommodation", [[8, "Jeune (8 δ)"], [1, "Presbyte (1 δ)"]], 8, stop), inf = k.toggle("Objet très lointain (∞)", true, stop), dp = k.slider("Distance de l'objet (si non lointain)", 0.1, 5, 0.01, 1, "m", stop), cc = k.slider("Lunettes : vergence C", -6, 6, 0.25, 0, "δ", stop);
    var demo = D.demo(k, function(){ ty.set("myope"); ac.set(8); dp.set(1); drive(0); }), ro = k.readouts(["Image sur la rétine ?", "Accommodation utilisée", "Verre pour voir net à l'infini", "Plage de vision nette"]), nt = D.note(k), v = {t:"myope", A:8, u:0, C:0};
    function lire(){ v = {t:ty.value, A:+ac.value, u:inf.value ? 0 : 1 / dp.value, C:+cc.value}; } function stop(){ if (!demo) return; if (demo.on) cc.set(Math.round(v.C * 4) / 4); demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ var pr = t >= 17 && t < 22.6; v = {t:"myope", A:8, u:va(t, [[17, 0], [18, 1 / 0.29], [22, 1 / 0.29], [22.6, 0]]), C:va(t, [[8.6, 0], [11.8, -3.5], [16.7, -3.5], [17.3, 0], [22.4, 0], [23.4, -3.5], [28.4, -3.5], [29, 0]])}; cc.set(Math.round(v.C * 4) / 4); if (inf.value === pr) inf.set(!pr); if (pr && Math.abs(dp.value - 0.29) > 1e-6) dp.set(0.29); }
    var TI = [[0, "Myope : pourquoi c'est flou ?"],
      [3.2, [["L'image se forme "], ["trop tôt", "RO"]], ["à 20 mm, devant la rétine, qui est à 21,5 mm", "à 20 mm ; la rétine est à 21,5 mm"]],
      [8, [["On ajoute un "], ["verre divergent", "OR"]], ["sa vergence est négative : il écarte les rayons", "il écarte un peu les rayons"]],
      [12, [["Avec ce verre : "], ["c'est net", "VE"]], ["−3,5 dioptries : l'image recule jusqu'à la rétine", "l'image recule jusqu'à la rétine"]],
      [17, [["De près : "], ["net sans lunettes", "VE"]], ["à 29 cm, les rayons arrivent déjà écartés"]],
      [23, [["Le verre "], ["recule l'image", "VE"]], ["œil trop long : sans verre, elle se forme avant la rétine", "sans lui, elle tombe avant la rétine"]]];
    c.pointer(function(type, q){ var p = V.pt(q); if (!G.g) return; var h = Math.abs(p.x - G.g[0]) < 30 && Math.abs(p.y - G.cy) < G.hh + 34; if (type === "move"){ c.cv.style.cursor = h ? "ns-resize" : "default"; return; } if (type === "down" && h){ stop(); drag = [p.y, +cc.value]; } if (type === "drag" && drag){ cc.set(D.clamp(Math.round((drag[1] + (drag[0] - p.y) / 14) * 4) / 4, -6, 6)); lire(); } if (type === "up") drag = null; });
    /* texte flou : copies réparties dans un disque de rayon b */
    function flou(ctx, s, x, y, z, b){ ctx.save(); ctx.font = "800 " + z + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; if (b < 0.35) ctx.fillText(s, x, y); else { var n = 40, i, r, a, al = ctx.globalAlpha; for (i = 0; i < n; i++){ r = b * Math.sqrt((i + 0.5) / n); a = i * 2.39996; ctx.globalAlpha = al * 0.052; ctx.fillText(s, x + r * Math.cos(a), y + r * Math.sin(a)); } } ctx.restore(); }
    function dio(z, n){ var s = D.nz(Math.abs(z), 2); return (z < -0.004 ? n ? "−" : " − " : n ? "" : " + ") + s + " δ"; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dr = OEIL[v.t], d = dr / 1000, need = v.u + 1 / d - 50 - v.C, a = D.clamp(need, 0, v.A), Co = 50 + a, Vt = Co + v.C - v.u, di = 1000 / Vt, net = Math.abs(a - need) <= 0.25, def = Math.abs(a - need), stable = !on || !(t > 8.5 && t < 11.9 || t > 16.9 && t < 18 || t > 22 && t < 23.4 || t > 28.3), cr = net ? "VE" : "RO", cq = on ? Math.round(v.C * 4) / 4 : v.C;
      M.page(ctx, W, H); var s1 = on && t < 3.2 ? "?" : stable ? D.fx(di, 1) + " mm" : "…", sr = D.nz(dr, 1) + " mm";
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, net ? [["Image "], ["nette", "VE"]] : [["Image "], ["floue", "RO"]], net ? ["elle se forme sur la rétine, à " + sr + " du cristallin", "elle se forme sur la rétine"] : ["elle se forme à " + s1 + ", la rétine est à " + sr, "image à " + s1 + ", rétine à " + sr]);
      /* relation de conjugaison, puis les nombres */
      var fini = v.u > 0.01, L = [{f:[["1"], [["*d*′", cr]]]}, " = ", ["*C*_{œil}", "BL"], " + ", ["*C*_{verre}", "OR"]]; if (fini) L.push(" − ", {f:["1", "*D*"]}); M.eq(ctx, L, W / 2, 110, {s:mob ? 27 : 32, mx:W - 40});
      var N = [["*d*′", cr], " = 1 / (", [D.nz(Co, 1) + " δ", "BL"]]; if (Math.abs(cq) > 0.004) N.push([dio(cq), "OR"]); if (fini) N.push(" − " + D.nz(v.u, 2) + " δ"); N.push(") = ", [s1, cr]); M.eq(ctx, N, W / 2, 152, {s:mob ? 18 : 21, mx:W - 30});
      /* géométrie : mm → px, origine au cristallin */
      var sc = mob ? (W - 112) / 26.6 : Math.min(10.1, (W - 180) / 26.6), cy = mob ? 288 : 296, xL = mob ? 104 : W / 2 - 26.6 * sc / 2 + 66, X = function(z){ return xL + z * sc; }, ry = 11.4 * sc, x0 = X(-2.4), x1 = X(dr) + 5, ex = (x0 + x1) / 2, rx = (x1 - x0) / 2, yv = 4.1 * sc, xg = xL - (mob ? 58 : 78), hh = 5.6 * sc; G = {g:[xg, cy], cy:cy, hh:hh};
      var th = 0.56, el = function(u, e){ return [ex + (rx - (e || 0)) * Math.cos(u), cy + (ry - (e || 0)) * Math.sin(u)]; }, q = el(Math.PI - th), q2 = el(Math.PI + th), i;
      /* branche de la monture, derrière l'œil */
      if (Math.abs(v.C) > 0.05 || !on){ ctx.save(); ctx.globalAlpha *= Math.min(1, Math.abs(v.C) / 0.5) * 0.9 || 0; M.line(ctx, [[xg + 4, cy - hh - 2], [ex + rx * 0.2, cy - hh - 7]], M.pale(ctx, "OR", 0.35), 5); M.line(ctx, [[xg + 4, cy - hh - 2], [ex + rx * 0.2, cy - hh - 7]], "FD", 2); ctx.restore(); }
      /* globe : sclère en double trait, humeur vitrée, cornée, nerf optique */
      var globe = function(x){ x.moveTo(q[0], q[1]); x.ellipse(ex, cy, rx, ry, 0, Math.PI - th, -Math.PI + th, true); x.bezierCurveTo(X(-5.6), cy - ry * 0.33, X(-5.6), cy + ry * 0.33, q[0], q[1]); x.closePath(); };
      D.raw(ctx, function(){ var nx = el(0.34), ny = el(0.50), nl = mob ? 20 : 34; ctx.beginPath(); ctx.moveTo(nx[0] - 5, nx[1]); ctx.quadraticCurveTo(nx[0] + nl * 0.4, nx[1] + 3, nx[0] + nl, nx[1] + nl * 0.62); ctx.lineTo(nx[0] + nl - 9, nx[1] + nl * 0.62 + 17); ctx.quadraticCurveTo(ny[0] + nl * 0.3, ny[1] + 1, ny[0] - 5, ny[1]); ctx.closePath(); ctx.fillStyle = M.col(ctx, M.pale(ctx, "GR", 0.80)); ctx.fill(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(nx[0] - 5, nx[1]); ctx.quadraticCurveTo(nx[0] + nl * 0.4, nx[1] + 3, nx[0] + nl, nx[1] + nl * 0.62); ctx.moveTo(nx[0] + nl - 9, nx[1] + nl * 0.62 + 17); ctx.quadraticCurveTo(ny[0] + nl * 0.3, ny[1] + 1, ny[0] - 5, ny[1]); ctx.stroke(); ctx.beginPath(); globe(ctx); ctx.fillStyle = M.col(ctx, M.pale(ctx, "BL", 0.95)); ctx.fill(); });
      var arc = function(u0, u1, e, col, w){ var P = [], m; for (m = 0; m <= 60; m++) P.push(el(D.lerp(u0, u1, m / 60), e)); M.line(ctx, P, col, w); }; arc(Math.PI - th, -Math.PI + th, 0, "EN", 2); arc(Math.PI - th - 0.06, -Math.PI + th + 0.06, 5, M.pale(ctx, "GR", 0.35), 1.2);
      D.raw(ctx, function(){ ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(q2[0], q2[1]); ctx.bezierCurveTo(X(-5.6), cy - ry * 0.33, X(-5.6), cy + ry * 0.33, q[0], q[1]); ctx.stroke(); });
      arc(-1.12, 1.12, 5, "VE", 4.5);
      /* iris, fibres et cristallin : il s'épaissit quand l'œil accommode */
      [-1, 1].forEach(function(s){ var y0 = cy + s * 5.0 * sc, y1 = cy + s * Math.abs(q[1] - cy) * 1.0; D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(X(-1.9), y0); ctx.lineTo(q[0] + 3, y1 - s * 1); ctx.lineTo(q[0] + 11, y1 + s * 4); ctx.lineTo(X(-0.9), y0); ctx.closePath(); ctx.fillStyle = M.col(ctx, M.pale(ctx, "GR", 0.35)); ctx.fill(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.2; ctx.stroke(); }); [0, 1, 2].forEach(function(e){ var fx = X(0.6 + e * 0.75), fu = Math.acos(D.clamp((fx - ex) / (rx - 5), -1, 1)); M.line(ctx, [[X(0.15 + e * 0.12), cy + s * (5.45 - e * 0.18) * sc], [fx, cy + s * (ry - 5) * Math.sin(fu)]], M.pale(ctx, "GR", 0.2), 1); }); });
      var lw = (1.9 + a * 0.16) * sc, lh = 5.5 * sc, cris = function(x){ x.moveTo(xL, cy - lh); x.bezierCurveTo(xL + lw * 1.35, cy - lh * 0.62, xL + lw * 1.35, cy + lh * 0.62, xL, cy + lh); x.bezierCurveTo(xL - lw * 1.1, cy + lh * 0.62, xL - lw * 1.1, cy - lh * 0.62, xL, cy - lh); }; D.raw(ctx, function(){ ctx.beginPath(); cris(ctx); ctx.fillStyle = M.col(ctx, M.pale(ctx, "BL", 0.72)); ctx.fill(); ctx.strokeStyle = M.col(ctx, "BL"); ctx.lineWidth = 2; ctx.stroke(); });
      /* axe optique */
      M.line(ctx, [[10, cy], [W - 8, cy]], M.pale(ctx, "GR", 0.45), 1, [8, 4, 2, 4]);
      /* verre de lunettes : ménisque, plus épais au bord s'il diverge, au centre s'il converge */
      var aC = D.clamp(Math.abs(v.C) / 0.5, 0, 1), bo = function(z){ return v.C < 0 ? 3 - v.C * 2.0 * z * z : 3 + v.C * 2.0 * (1 - z * z); }, av = function(z){ return xg - 5 + 8 * z * z - (v.C > 0 ? bo(z) * 0.5 : 0); };
      if (aC > 0.02){ ctx.save(); ctx.globalAlpha *= aC; D.raw(ctx, function(){ ctx.beginPath(); for (i = -20; i <= 20; i++) ctx[i === -20 ? "moveTo" : "lineTo"](av(i / 20), cy + hh * i / 20); for (i = 20; i >= -20; i--) ctx.lineTo(av(i / 20) + bo(i / 20), cy + hh * i / 20); ctx.closePath(); ctx.fillStyle = M.col(ctx, M.pale(ctx, "OR", 0.78)); ctx.fill(); ctx.strokeStyle = M.col(ctx, "OR"); ctx.lineWidth = 1.8; ctx.lineJoin = "round"; ctx.stroke();
          [-1, 1].forEach(function(s){ var w = bo(1) + 7, xx = av(1) - 3.5, yy = cy + s * hh; D.rr(ctx, xx, s < 0 ? yy - 8 : yy - 2, w, 10, 3); ctx.fillStyle = M.col(ctx, "OR"); ctx.fill(); }); }); ctx.restore(); }
      if (aC < 0.98 && !on){ ctx.save(); ctx.globalAlpha *= 1 - aC; M.line(ctx, [[xg, cy - hh], [xg, cy + hh]], M.pale(ctx, "OR", 0.3), 1.6, [5, 5]); ctx.restore(); }
      /* rayons : déviés au verre, puis au cristallin ; l'écartement est agrandi */
      var xs = 8, kd = Math.min(0.8, v.u * 0.16), pen = kd * yv * (1 + v.C * 0.058) / (xL - xs), y1 = yv * (1 + v.C * 0.058) - pen * (xL - xg), y00 = y1 - pen * (xg - xs), xr = X(dr), xi = X(di), P = [];
      [-1, 1].forEach(function(s){ var A = [xs, cy + s * y00], B = [xg, cy + s * y1], C = [xL, cy + s * yv], f = function(x){ return cy + s * yv * (1 - (x - xL) / (xi - xL)); }, E = [xr, f(xr)]; P.push([A, B, C, E]); M.line(ctx, [A, B, C], "EN", 2); M.line(ctx, [C, E], "EN", 2); if (di > dr + 0.05){ var xe = Math.min(xi, W - 6); M.line(ctx, [E, [xe, f(xe)]], "RO", 1.4, [4, 4]); } });
      P.forEach(function(Z){ var dd = [], tot = 0, m; for (m = 1; m < 4; m++){ dd.push(Math.hypot(Z[m][0] - Z[m - 1][0], Z[m][1] - Z[m - 1][1])); tot += dd[m - 1]; } [0, 1 / 3, 2 / 3].forEach(function(o){ var s = ((T0 * 0.34 + o) % 1) * tot, e = 0; for (m = 0; m < 3; m++){ if (s <= e + dd[m]){ var w = (s - e) / dd[m]; M.pt(ctx, D.lerp(Z[m][0], Z[m + 1][0], w), D.lerp(Z[m][1], Z[m + 1][1], w), "EN", 3.2); break; } e += dd[m]; } }); });
      /* image : point où les rayons se croisent, et tache sur la rétine */
      if (!net){ var ta = Math.abs(yv * (1 - dr / di)); M.line(ctx, [[xr, cy - Math.max(3, ta)], [xr, cy + Math.max(3, ta)]], "RO", 6); } if (xi < W - 10) M.pt(ctx, xi, cy, cr, 6.5);
      /* cotes sous l'œil : image (rouge ou vert), rétine (vert) */
      var yc1 = cy + ry + 17, yc2 = yc1 + 22, cot = function(x, y, s, col){ M.cote(ctx, xL, y, x, y, s, col, mob ? 15 : 16.5); }; M.line(ctx, [[xL, cy + lh + 2], [xL, yc2 + 5]], M.pale(ctx, "GR", 0.3), 1, [3, 3]); M.line(ctx, [[xr, cy + 10], [xr, yc2 + 5]], M.pale(ctx, "VE", 0.3), 1, [3, 3]); if (xi < W - 10){ if (Math.abs(xi - xr) > 2) M.line(ctx, [[xi, cy + 8], [xi, yc1 + 5]], M.pale(ctx, "RO", 0.3), 1, [3, 3]); cot(xi, yc1, "image : " + s1, cr); } cot(xr, yc2, "rétine : " + sr, "VE");
      if (aC > 0.3) M.T(ctx, (cq > 0 ? "+" : "") + D.nz(cq, 2) + " δ", mob ? Math.max(xg, 34) : xg, cy - hh - 22, {s:mob ? 17 : 19, c:"OR", a:"center"});
      if (!on) M.poi(ctx, xg, cy, "OR", 8, drag ? null : T0);
      /* ce que voit la personne */
      var vy = yc2 + 42, vh = H - 46 - vy, vw = Math.min(W - 40, 420), vx = (W - vw) / 2, b = net ? 0 : Math.min(8, 1.1 + def * 1.45); M.T(ctx, "ce que voit la personne, " + (v.u < 0.01 ? "au loin" : "à " + (v.u > 1.001 ? D.fx(100 / v.u, 0) + " cm" : D.nz(1 / v.u, 2) + " m")), W / 2, vy - 15, {s:mob ? 15 : 16.5, st:"i", a:"center", c:"GR"});
      D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? "#1a2639" : "#fbfcfd"; ctx.fillRect(vx, vy, vw, vh); ctx.strokeStyle = M.col(ctx, cr); ctx.lineWidth = 1.8; ctx.strokeRect(vx, vy, vw, vh); ctx.save(); ctx.beginPath(); ctx.rect(vx + 1, vy + 1, vw - 2, vh - 2); ctx.clip(); ctx.fillStyle = M.col(ctx, "EN"); flou(ctx, "O P T I Q U E", W / 2, vy + vh * 0.36, mob ? 27 : 34, b); flou(ctx, "les rayons se croisent sur la rétine", W / 2, vy + vh * 0.76, mob ? 13.5 : 16, b); ctx.restore(); });
      M.leg(ctx, W, H - 20, fini && W < 560 ? [["œil", "BL"], ["verre", "OR"], ["*D* : distance de l'objet", "EN"]] : [["œil : cornée et cristallin", "BL"], ["verre : lunettes", "OR"]].concat(fini ? [["*D* : distance de l'objet", "EN"]] : []), mob ? 14 : 15.5); V.end();
      var inf0 = 1 / d - 50, far = 50 + v.C - 1 / d, near = v.A + far, ft = far > 1e-9 ? D.fx(100 / far, 0) + " cm" : "∞"; ro.set(0, !stable ? "…" : net ? "NETTE" : need < 0 ? "floue : image devant la rétine" : "floue : image derrière la rétine"); ro.set(1, D.fx(a, 2) + " δ (max " + v.A + ")"); ro.set(2, on && t < 12 ? "?" : D.fx(inf0, 2) + " δ"); ro.set(3, near < -1e-9 ? "aucune (même à l'infini, image derrière la rétine)" : near < 1e-9 ? "à l'infini seulement" : "de " + D.fx(100 / near, 0) + " cm à " + ft);
      nt(on ? t < 8 ? "Œil myope : plus long que l'œil normal (21,5 mm au lieu de 20 mm dans ce modèle)." : t < 17 ? "C = −3,5 δ : lentille divergente de distance focale 1/3,5 ≈ 0,29 m." : "Un myope voit net de près : ici, sans lunettes, jusqu'à 29 cm." : NOM[v.t] + ". " + (net ? a > 0.3 ? "L'œil accommode de " + D.fx(a, 2) + " δ : l'image se forme sur la rétine, la vision est nette." : "L'image se forme sur la rétine : la vision est nette." : need < 0 ? "Le cristallin ne peut pas se relâcher davantage : trop convergent pour cet œil. Essaie un verre divergent (C < 0)." : "Le cristallin ne peut pas accommoder assez : il manque de la convergence. Essaie un verre convergent (C > 0)."), on || net ? "" : "warn"); }
    k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p4-c10-oeil-lunettes> */

var OBJ = [["rouge",[1,0,0]],["vert",[0,1,0]],["bleu",[0,0,1]],["jaune",[1,1,0]],["cyan",[0,1,1]],["magenta",[1,0,1]],["blanc",[1,1,1]]];
SFA.sim({
  id:"p4-c10-couleurs", ch:"c10", tag:"Couleurs",
  titre:"Mélanger les couleurs : lumières, pigments et objets éclairés",
  resume:"Trois lumières rouge, verte et bleue se superposent sur un écran noir (synthèse additive), des pigments cyan, magenta et jaune se superposent sur une feuille blanche (synthèse soustractive), un objet ne renvoie que certaines lumières.",
  but:"Choisis le mode. Lumières : règle les sources R, V, B, glisse les taches de lumière sur l'écran noir, touche une pastille R, V ou B pour allumer ou éteindre. Pigments : règle les quantités de cyan, magenta et jaune sur la feuille blanche. Objet éclairé : suis les rayons ; l'objet renvoie (pointillés) les lumières qu'il diffuse et absorbe les autres. Choisis la couleur de l'objet (ou touche-le) et la lumière qui l'éclaire. Essaie les défis.",
  aRetenir:"Lumières (additif) : rouge + vert = jaune, vert + bleu = cyan, rouge + bleu = magenta, R + V + B = blanc. Pigments et filtres (soustractif) : cyan + jaune = vert, magenta + jaune = rouge, cyan + magenta = bleu, C + M + J ≈ noir. Un objet n'a la couleur que de la lumière qu'il renvoie (diffuse).",
  piege:"Ne mélange pas les deux synthèses : le jaune est « rouge + vert » en lumière mais c'est une couleur primaire en peinture. Un objet rouge n'est pas « rouge » sous une lumière verte : il paraît noir, car il n'a aucune lumière rouge à renvoyer. (Modèle idéal : trois couleurs pures, pigments et objets parfaits ; un vrai mélange C + M + J donne plutôt un brun très foncé.)",
  build:function(k,S){
    var D = LABC, c = k.canvas(460, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(580, Math.round(w * 1.3)) : Math.round(w * 0.86); });
    function stop(){ demo.stop(); }
    var md = k.seg("Mode", [["add","Lumières (additif)"],["sub","Pigments (soustractif)"],["obj","Objet éclairé"]], "add", stop);
    var a = k.slider("Rouge (R) / Cyan (C)", 0, 100, 5, 100, "%", stop);
    var b = k.slider("Vert (V) / Magenta (M)", 0, 100, 5, 100, "%", stop);
    var d = k.slider("Bleu (B) / Jaune (J)", 0, 100, 5, 0, "%", stop);
    var ob = k.select("Couleur de l'objet (mode « Objet éclairé »)", OBJ.map(function(o){ return [o[0], o[0]]; }), "rouge", stop);
    var defi = k.select("Défi", [["0","Aucun"],["j","Obtenir du jaune en lumières"],["w","Obtenir du blanc en lumières"],["v","Obtenir du vert avec des pigments"],["k","Obtenir du noir avec des pigments"],["n","Faire paraître un objet rouge noir (mode objet)"]], "0", stop);
    var demo = D.demo(k, function(){ st.di = -1; st.dt = 99; });
    var ro = k.readouts(["Résultat au centre"]);
    var nt = k.note("", "");
    var st = {T:0, di:-1, dt:99, from:null, to:null, drag:null, pos:[[0.5, 0.37], [0.38, 0.62], [0.62, 0.62]], hint:true}, G = null;
    var SEQ = [["add", 100, 100, 0], ["add", 100, 100, 100], ["add", 0, 100, 100], ["add", 100, 0, 100], ["sub", 100, 0, 100], ["sub", 100, 100, 100], ["sub", 0, 100, 100], ["obj", 100, 100, 100, "rouge"], ["obj", 0, 100, 0, "rouge"], ["obj", 100, 100, 0, "vert"]];
    var PURE = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], PIG = [[0, 1, 1], [1, 0, 1], [1, 1, 0]];
    function NAME(v){ var q = v.map(function(x){ return x > 0.9 ? 1 : x < 0.1 ? 0 : -1; });
      if (q.indexOf(-1) < 0) return ["noir", "rouge", "vert", "jaune", "bleu", "magenta", "cyan", "blanc"][q[0] + 2 * q[1] + 4 * q[2]];
      if (Math.abs(v[0] - v[1]) < 0.06 && Math.abs(v[1] - v[2]) < 0.06) return "gris";
      return "nuance intermédiaire"; }
    function FEM(n){ return {blanc:"blanche", vert:"verte", bleu:"bleue", gris:"grise", noir:"noire", "nuance intermédiaire":"mélangée"}[n] || n; }
    function objCol(){ return OBJ.filter(function(q){ return q[0] === ob.value; })[0][1]; }
    function resOf(){ var A = a.value / 100, B = b.value / 100, Dd = d.value / 100, m = md.value;
      if (m === "add") return [A, B, Dd]; if (m === "sub") return [1 - A, 1 - B, 1 - Dd];
      var o = objCol(); return [A * o[0], B * o[1], Dd * o[2]]; }
    c.pointer(function(type, p){
      if (!G) return;
      if (type === "move"){ var hit = G.hit(p); c.cv.style.cursor = hit ? (hit.k === "disk" ? "grab" : "pointer") : "default"; return; }
      if (type === "down"){ var h = G.hit(p); if (!h) return; demo.stop(); st.hint = false;
        if (h.k === "src"){ var sl = [a, b, d][h.i]; sl.set(sl.value > 0 ? 0 : 100); k.redraw(); }
        else if (h.k === "obj"){ var ix = OBJ.map(function(o){ return o[0]; }).indexOf(ob.value); ob.set(OBJ[(ix + 1) % OBJ.length][0]); k.redraw(); }
        else st.drag = h; return; }
      if (type === "drag" && st.drag && st.drag.k === "disk"){ st.pos[st.drag.i] = [D.clamp((p.x - G.px) / G.pw, 0.15, 0.85), D.clamp((p.y - G.py) / G.ph, 0.18, 0.82)]; render(); }
      if (type === "up") st.drag = null;
    });
    /* étiquette d'une zone de recouvrement, si elle existe vraiment */
    function inside(x, y, g){ return Math.hypot(x - g[0], y - g[1]) < g[2]; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, m = md.value, A = a.value / 100, B = b.value / 100, Dd = d.value / 100, amt = [A, B, Dd], res = resOf(), i;
      var ch = mob ? 64 : 60, top = 10 + ch + 10, px = 14, pw = W - 28, py = top + (mob ? 34 : 34), ph = H - py - (mob ? 30 : 28);
      G = {px:px, py:py, pw:pw, ph:ph, src:[], disk:[], obj:null, hit:function(p){ var j;
        for (j = 0; j < this.src.length; j++) if (Math.hypot(p.x - this.src[j][0], p.y - this.src[j][1]) < 18) return {k:"src", i:j};
        if (this.obj && Math.hypot(p.x - this.obj[0], p.y - this.obj[1]) < this.obj[2] + 8) return {k:"obj"};
        for (j = this.disk.length - 1; j >= 0; j--) if (Math.hypot(p.x - this.disk[j][0], p.y - this.disk[j][1]) < this.disk[j][2] * 0.85) return {k:"disk", i:j};
        return null; }};
      c.clear(); D.paper(ctx, W, H);
      /* pastilles R V B (ou C M J) au-dessus de la zone : touche pour allumer ou éteindre */
      var lab3 = m === "sub" ? ["C", "M", "J"] : ["R", "V", "B"], colS = m === "sub" ? ["#00a3d1", "#d4148a", "#e8c400"] : ["#e0281e", "#1f9e3a", "#2457d6"];
      var srcY = top + 14;
      lab3.forEach(function(t, j){ var x = W / 2 - 12 + (j - 1) * 76, on = amt[j] > 0.01;
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fillStyle = on ? colS[j] : "#ffffff"; ctx.beginPath(); ctx.arc(x, srcY, 14, 0, 6.2832); ctx.fill(); ctx.restore();
        ctx.strokeStyle = colS[j]; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, srcY, 14, 0, 6.2832); ctx.stroke();
        D.T(ctx, t, x, srcY + 0.5, {s:13, w:800, c:on ? "#ffffff" : colS[j]}); D.T(ctx, Math.round(amt[j] * 100) + " %", x + 20, srcY, {s:11, w:700, c:D.MUT, a:"left"});
        G.src.push([x, srcY]); });
      if (m === "add" || m === "sub"){
        /* l'écran (noir) ou la feuille (blanche) ; en studio, couleurs physiques posées telles quelles (sans traduction de nuit) */
        var raw0 = ctx._raw, dkS = D.dk(ctx); if (dkS) ctx._raw = true;
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; D.rr(ctx, px, py, pw, ph, 10); ctx.fillStyle = m === "add" ? "#11151c" : "#fdfcf8"; ctx.fill(); ctx.restore();
        if (dkS){ D.rr(ctx, px + 0.5, py + 0.5, pw - 1, ph - 1, 10); ctx.strokeStyle = D.N.edge; ctx.lineWidth = 1; ctx.stroke(); }
        ctx.save(); D.rr(ctx, px, py, pw, ph, 10); ctx.clip();
        var R = Math.min(pw, ph) * 0.27;
        ctx.globalCompositeOperation = m === "add" ? "lighter" : "multiply";
        st.pos.forEach(function(q, j){ var dx = px + q[0] * pw, dy = py + q[1] * ph; G.disk.push([dx, dy, R]);
          var v = m === "add" ? PURE[j].map(function(x){ return x * amt[j]; }) : PIG[j].map(function(x){ return 1 - (1 - x) * amt[j]; });
          if (m === "add" && amt[j] < 0.01) return;
          ctx.fillStyle = D.rad(ctx, dx, dy, R - 2.5, R, [[0, D.rgb(v)], [1, m === "add" ? "rgba(0,0,0,1)" : "rgba(255,255,255,1)"]]); ctx.beginPath(); ctx.arc(dx, dy, R, 0, 6.2832); ctx.fill(); });
        ctx.restore();
        /* contour des taches éteintes */
        G.disk.forEach(function(g, j){ if (amt[j] < 0.01){ ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = m === "add" ? "rgba(220,226,235,.35)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(g[0], g[1], g[2], 0, 6.2832); ctx.stroke(); ctx.restore(); } });
        /* noms des zones : chaque couleur seule, puis les recouvrements réels */
        var gc = [0, 0]; G.disk.forEach(function(g){ gc[0] += g[0] / 3; gc[1] += g[1] / 3; });
        function zoneCol(x, y){ var v = m === "add" ? [0, 0, 0] : [1, 1, 1]; G.disk.forEach(function(g, j){ if (!inside(x, y, g)) return; if (m === "add") for (var q = 0; q < 3; q++) v[q] += PURE[j][q] * amt[j]; else for (var r = 0; r < 3; r++) v[r] *= 1 - (1 - PIG[j][r]) * amt[j]; }); return v.map(function(x){ return Math.min(1, x); }); }
        var spots = [];
        G.disk.forEach(function(g){ var ux = g[0] - gc[0], uy = g[1] - gc[1], ul = Math.hypot(ux, uy) || 1; spots.push([g[0] + ux / ul * g[2] * 0.55, g[1] + uy / ul * g[2] * 0.55]); });
        [[0, 1], [1, 2], [0, 2]].forEach(function(pr){ var g1 = G.disk[pr[0]], g2 = G.disk[pr[1]], mx = (g1[0] + g2[0]) / 2, my = (g1[1] + g2[1]) / 2, ux = mx - gc[0], uy = my - gc[1], ul = Math.hypot(ux, uy) || 1; spots.push([mx + ux / ul * R * 0.28, my + uy / ul * R * 0.28]); });
        spots.push(gc);
        var need = [[0], [1], [2], [0, 1], [1, 2], [0, 2], [0, 1, 2]], used = {};
        spots.forEach(function(sp, si){ if (need[si].some(function(j){ return amt[j] < 0.05; })) return; var nIn = G.disk.filter(function(g){ return inside(sp[0], sp[1], g); }).length; if (!nIn) return; var v = zoneCol(sp[0], sp[1]), nm = NAME(v); if (nm === "nuance intermédiaire") return;
          if (m === "add" && nm === "noir") return; if (m === "sub" && nm === "blanc") return; if (used[nm]) return; used[nm] = 1;
          var lum = 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2]; D.T(ctx, nm, sp[0], sp[1], lum > 0.5 ? {s:12, w:800, c:"#0f1b2d"} : {s:12, w:800, c:"#ffffff", halo:"rgba(0,0,0,.35)", hw:3}); });
        ctx._raw = raw0;
        D.T(ctx, m === "add" ? "écran dans le noir" : "feuille blanche éclairée en lumière blanche", px + 10, py + ph + 13, {s:11, w:700, c:D.MUT, a:"left"});
      } else {
        /* objet éclairé : rayons incidents (traits pleins) et lumière renvoyée (pointillés) vers l'œil */
        var oc = objCol(), ox = px + pw * 0.52, oy = py + ph * 0.6, orad = Math.min(pw * 0.2, ph * 0.21), ex = px + pw - 30, ey = py + ph * 0.16;
        var see = [A * oc[0], B * oc[1], Dd * oc[2]];
        /* lampes à gauche */
        var lampX = px + 28;
        [0, 1, 2].forEach(function(j){ var ly = py + ph * (0.14 + j * 0.16), on = amt[j] > 0.01, col = colS[j];
          D.box(ctx, lampX - 22, ly - 14, 38, 28, on ? "#e9edf2" : "#f4f6f8", 6); ctx.fillStyle = on ? col : "#c8cfd8"; D.rr(ctx, lampX + 11, ly - 11, 6, 22, 2); ctx.fill(); D.T(ctx, lab3[j], lampX - 4, ly + 0.5, {s:13, w:800, c:on ? col : "#9aa4b2"});
          if (!on) return;
          var tx = ox - orad * 0.72, ty = oy - orad * 0.55 + (j - 1) * orad * 0.35, ph2 = (st.T * 0.6 + j * 0.3) % 1;
          ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * amt[j]; D.arrow(ctx, lampX + 18, ly, tx, ty, col, 2.8, 11); ctx.restore();
          var qx = lampX + 18 + (tx - lampX - 18) * ph2, qy = ly + (ty - ly) * ph2; D.glow(ctx, qx, qy, 7, col, 0.8);
          if (oc[j] > 0.5){ var rx = ex - 10, ry = ey + (j - 1) * 8, ph3 = (st.T * 0.6 + j * 0.3 + 0.5) % 1; ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * amt[j]; D.arrow(ctx, tx + 4, ty, rx, ry, col, 2.6, 10, [8, 5]); ctx.restore(); D.glow(ctx, tx + (rx - tx) * ph3, ty + (ry - ty) * ph3, 6, col, 0.7); }
          else { ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx - 4, ty - 4); ctx.lineTo(tx + 4, ty + 4); ctx.moveTo(tx + 4, ty - 4); ctx.lineTo(tx - 4, ty + 4); ctx.stroke(); }
        });
        /* l'objet : sa couleur = lumière reçue × ce qu'il renvoie */
        D.shadow(ctx, ox + 5, oy + orad * 1.05, orad * 1.1, orad * 0.22, 0.3);
        var base = see.map(function(x){ return 0.05 + 0.85 * x; }), raw1 = ctx._raw; if (D.dk(ctx)) ctx._raw = true;   /* couleur physique de l'objet : telle quelle en studio */
        ctx.fillStyle = D.rad(ctx, ox - orad * 0.35, oy - orad * 0.4, orad * 0.05, orad * 1.05, [[0, D.rgb(base.map(function(x){ return x + 0.18; }))], [0.4, D.rgb(base)], [1, D.rgb(base.map(function(x){ return x * 0.45; }))]]);
        ctx.beginPath(); ctx.arc(ox, oy, orad, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.stroke(); ctx._raw = raw1;
        G.obj = [ox, oy, orad];
        D.T(ctx, "objet " + ob.value, ox, oy + orad + 16, {s:12, w:800, c:D.INK});
        D.T(ctx, "(couleur en lumière blanche)", ox, oy + orad + 31, {s:11, w:600, c:D.MUT});
        /* œil */
        ctx.save(); ctx.translate(ex, ey); ctx.rotate(Math.atan2(oy - ey, ox - ex)); ctx.fillStyle = "#fff"; ctx.strokeStyle = D.INK; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-13, 0); ctx.quadraticCurveTo(0, -11, 13, 0); ctx.quadraticCurveTo(0, 11, -13, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = D.INK; ctx.beginPath(); ctx.arc(-4, 0, 4.5, 0, 6.2832); ctx.fill(); ctx.restore();
        D.T(ctx, "œil", ex, ey - 20, {s:12, w:800, c:D.INK});
        /* légende des tracés */
        var ly2 = py + ph + 12; D.line(ctx, [[px + 4, ly2], [px + 24, ly2]], D.INK, 2.2); var w1 = D.T(ctx, "lumière reçue", px + 29, ly2, {s:11, w:700, c:D.MUT, a:"left"});
        D.line(ctx, [[px + 44 + w1, ly2], [px + 64 + w1, ly2]], D.INK, 2.2, [6, 4]); var w2 = D.T(ctx, "renvoyée (diffusée)", px + 69 + w1, ly2, {s:11, w:700, c:D.MUT, a:"left"});
        if (!mob) D.T(ctx, "× absorbée", px + 90 + w1 + w2, ly2, {s:11, w:700, c:D.MUT, a:"left"});
        if (st.hint && !demo.on) D.tag(ctx, "touche l'objet : autre couleur", ox, py + 12, {s:12, c:D.MUT});
      }
      /* carte : la couleur obtenue, en grand */
      var nm = NAME(res), parts = m === "add" ? ["rouge", "vert", "bleu"].filter(function(t, j){ return amt[j] > 0.05; }) : m === "sub" ? ["cyan", "magenta", "jaune"].filter(function(t, j){ return amt[j] > 0.05; }) : null;
      var sub2 = m === "obj" ? (A + B + Dd < 0.03 ? "objet " + ob.value + " dans le noir" : "objet " + ob.value + " sous lumière " + FEM(NAME([A, B, Dd]))) : (parts.length ? parts.join(" + ") : (m === "add" ? "sources éteintes" : "feuille blanche")) + (m === "sub" ? " (pigments)" : " (lumières)");
      D.card(ctx, 10, 10, W - 20, ch);
      var sw = 38, raw2 = ctx._raw; if (D.dk(ctx)) ctx._raw = true;   /* pastille : la couleur obtenue, telle quelle en studio */
      ctx.beginPath(); ctx.arc(22 + sw / 2, 10 + ch / 2, sw / 2, 0, 6.2832); ctx.fillStyle = D.rgb(res); ctx.fill(); ctx._raw = raw2; ctx.strokeStyle = "#9aa4b2"; ctx.lineWidth = 1; ctx.stroke();
      D.T(ctx, (m === "obj" ? "on voit : " : "") + nm, 22 + sw + 12, 10 + ch * 0.38, {s:mob ? 20 : 22, w:800, a:"left"});
      D.T(ctx, sub2, 22 + sw + 12, 10 + ch * 0.74, {s:12, w:600, a:"left", c:D.MUT});
      if (!mob) D.T(ctx, m === "add" ? "synthèse additive" : m === "sub" ? "synthèse soustractive" : "lumière diffusée", W - 26, 10 + ch / 2, {s:13, w:800, a:"right", c:m === "add" ? D.BLUE : m === "sub" ? "#a3206e" : D.GREEN});
      if (st.hint && !demo.on && m !== "obj") D.tag(ctx, m === "sub" ? "glisse les taches de pigment" : "glisse les taches · touche R, V ou B", W / 2, py + ph - 14, {s:12, c:D.MUT});
      ro.set(0, '<span style="display:inline-block;width:18px;height:18px;vertical-align:middle;border:1px solid #8a95a3;background:' + D.rgb(res) + '"></span> ' + nm + '<br><span style="font-size:12px;font-weight:600;color:#5f6b7a">' + (m === "add" ? "lumière" : "lumière renvoyée") + " : R " + Math.round(res[0] * 100) + " % · V " + Math.round(res[1] * 100) + " % · B " + Math.round(res[2] * 100) + " %</span>");
      var df = defi.value, msg = "", ok = false;
      if (df === "j"){ ok = m === "add" && A > 0.95 && B > 0.95 && Dd < 0.05; msg = "Défi jaune (lumières) : il faut R et V à fond, B à 0. " + (ok ? "Réussi !" : "Pas encore. Passe en mode additif."); }
      else if (df === "w"){ ok = m === "add" && A > 0.95 && B > 0.95 && Dd > 0.95; msg = "Défi blanc (lumières) : R + V + B à fond. " + (ok ? "Réussi !" : "Pas encore."); }
      else if (df === "v"){ ok = m === "sub" && A > 0.95 && B < 0.05 && Dd > 0.95; msg = "Défi vert (pigments) : cyan + jaune, sans magenta. " + (ok ? "Réussi !" : "Pas encore. Passe en mode soustractif."); }
      else if (df === "k"){ ok = m === "sub" && A > 0.95 && B > 0.95 && Dd > 0.95; msg = "Défi noir (pigments) : C + M + J à fond. " + (ok ? "Réussi ! (en vrai on obtient plutôt un brun foncé : les pigments ne sont pas idéaux)" : "Pas encore."); }
      else if (df === "n"){ ok = m === "obj" && ob.value === "rouge" && A < 0.05 && (B > 0.5 || Dd > 0.5); msg = "Défi : objet rouge qui paraît noir : éclaire-le sans lumière rouge (R = 0), avec du vert ou du bleu. " + (ok ? "Réussi !" : "Pas encore."); }
      else msg = m === "add" ? "Lumières : plus on ajoute de lumière, plus c'est clair. Les trois à fond donnent du blanc." : m === "sub" ? "Pigments : chaque couche absorbe une partie de la lumière blanche. Plus on en ajoute, plus c'est sombre." : "Un objet renvoie seulement les couleurs qu'il contient : couleur vue = lumière reçue × couleur de l'objet.";
      nt.set(msg, df !== "0" && !ok ? "warn" : "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt;
        if (st.dt > 3.4){ st.dt = 0; st.di = (st.di + 1) % SEQ.length; var q = SEQ[st.di]; st.from = [a.value, b.value, d.value]; if (md.value !== q[0]){ md.set(q[0]); st.from = q.slice(1, 4); } if (q[4]) ob.set(q[4]); st.to = q.slice(1, 4); }
        if (st.to){ var u = D.ease(st.dt / 0.8); a.set(Math.round(D.lerp(st.from[0], st.to[0], u))); b.set(Math.round(D.lerp(st.from[1], st.to[1], u))); d.set(Math.round(D.lerp(st.from[2], st.to[2], u))); }
      }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"p4-c10-sthenope-lentille", ch:"c10", tag:"Comparaison",
  titre:"Sténopé ou lentille : netteté et lumière",
  resume:"Deux bancs côte à côte : une bougie, un trou d'épingle (sténopé) ou une lentille, et un écran. Le sténopé est net à toute distance mais sombre ; la lentille est lumineuse mais n'est nette qu'à la bonne distance.",
  but:"Glisse l'écran (les deux écrans bougent ensemble) ou la bougie, et compare les deux images renversées dans les vignettes du bas. Règle le diamètre du sténopé et l'ouverture de la lentille (distance focale f′ = 10 cm) : regarde la netteté et la luminosité. (Échelle verticale agrandie.)",
  aRetenir:"Sténopé : la lumière passe en ligne droite par le trou ; chaque point de la bougie donne sur l'écran une petite tache de diamètre « trou × (1 + distance trou–écran / distance bougie–trou) », proche de la taille du trou, quelle que soit la position de l'écran (image nette partout, renversée, mais très peu lumineuse). Lentille : chaque point donne un point, mais seulement si l'écran est à la bonne distance ; ailleurs, une tache floue. Elle capte beaucoup plus de lumière : (ouverture / diamètre du trou)² fois plus.",
  piege:"Agrandir le trou du sténopé rend l'image plus lumineuse, mais aussi plus floue : les taches grossissent. Et une lentille grande ouverte n'est nette que dans une plage étroite de positions de l'écran. (Optique géométrique : la diffraction par le très petit trou est négligée ; tache jugée nette en dessous de 2 mm.)",
  build:function(k,S){
    var D = LABC, c = k.canvas(520, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? 10 + 62 + 10 + 2 * 150 + 8 + 10 + 176 + 10 : 10 + 60 + 10 + 2 * 210 + 8 + 10; });
    function stop(){ demo.stop(); }
    var A = k.slider("Ouverture de la lentille", 2, 25, 1, 12, "mm", stop);
    var a = k.slider("Diamètre du sténopé", 0.1, 3, 0.1, 1, "mm", stop);
    var dd = k.slider("Distance trou (ou lentille) – écran", 5, 30, 0.5, 15, "cm", stop);
    var po = k.slider("Distance bougie – trou (ou lentille)", 15, 45, 1, 30, "cm", stop);
    var demo = D.demo(k, function(){ st.dt = 0; A.set(12); po.set(30); });
    var ro = k.readouts(["Tache du sténopé", "Tache de la lentille", "Lumière lentille / sténopé", "Écran net (lentille) à"]);
    var nt = k.note("", "");
    var st = {T:0, dt:0, drag:null, hint:true}, G = null, F = 10, HO = 5, NET = 2;
    /* démo : l'écran se promène (la lentille devient floue, pas le sténopé), puis le trou grossit */
    var TRK = [[0, 15, 1], [3, 15, 1], [5.4, 30, 1], [8.4, 8, 1], [10.4, 15, 1], [11.4, 15, 1], [13.6, 15, 3], [15.8, 15, 3], [17.8, 15, 0.2], [20.6, 15, 0.2], [21.8, 15, 1], [22.4, 15, 1]];
    function track(t){ t = t % TRK[TRK.length - 1][0]; for (var i = 1; i < TRK.length; i++) if (t <= TRK[i][0]){ var u = D.ease((t - TRK[i - 1][0]) / (TRK[i][0] - TRK[i - 1][0])); return [D.lerp(TRK[i - 1][1], TRK[i][1], u), D.lerp(TRK[i - 1][2], TRK[i][2], u)]; } return [15, 1]; }
    function model(){ var P = po.value, d = dd.value, q = F * P / (P - F); return {P:P, d:d, q:q, hi:HO * d / P, sp:a.value * (P + d) / P, sl:A.value * Math.abs(d - q) / q, rel:Math.pow(A.value / a.value, 2)}; }
    function geom(){
      var W = c.W, mob = W < 460, ch = mob ? 62 : 60, rh = mob ? 150 : 210, r0 = 10 + ch + 10, ins = mob ? 0 : 168, bw = W - 20 - (mob ? 0 : ins + 10), sx = (bw - 34) / 79, x0 = 10 + 18;
      return {W:W, H:c.H, mob:mob, ch:ch, rh:rh, ins:ins, bw:bw, rows:[r0, r0 + rh + 8], sx:sx, X:function(x){ return x0 + (x + 47) * sx; }, iy:r0 + 2 * rh + 8 + 10};
    }
    c.pointer(function(type, pt){
      if (!G) return;
      var m = model(), onS = false, onO = false;
      G.rows.forEach(function(r0){ if (pt.y < r0 || pt.y > r0 + G.rh) return; if (Math.abs(pt.x - G.X(m.d)) < 16) onS = true; else if (Math.abs(pt.x - G.X(-m.P)) < 18) onO = true; });
      if (type === "move"){ c.cv.style.cursor = onS || onO ? "ew-resize" : "default"; return; }
      if (type === "down"){ st.drag = onS ? "s" : onO ? "o" : null; if (st.drag){ demo.stop(); st.hint = false; } }
      if ((type === "down" || type === "drag") && st.drag){
        var x = (pt.x - G.X(0)) / G.sx;
        if (st.drag === "s"){ var d = Math.round(D.clamp(x, 5, 30) * 2) / 2, q = F * po.value / (po.value - F); if (Math.abs(d - q) < 0.8) d = Math.round(q * 2) / 2; dd.set(d); }
        else po.set(Math.round(D.clamp(-x, 15, 45)));
        render(); }
      if (type === "up") st.drag = null;
    });
    /* bougie : corps + flamme ; base en (x, y), hauteur hh (px), renversée si inv */
    function candle(ctx, x, y, hh, inv, fl){
      var s = inv ? -1 : 1, bw = Math.max(4, hh * 0.22), hb = hh * 0.68;
      ctx.save(); ctx.translate(x, y); ctx.scale(1, s);
      ctx.fillStyle = D.lin(ctx, -bw / 2, 0, bw / 2, 0, [[0, "#e9dcc4"], [0.45, "#fffaf0"], [1, "#d8c7a8"]]); ctx.fillRect(-bw / 2, -hb, bw, hb);
      ctx.strokeStyle = "#3a3a3a"; ctx.lineWidth = Math.max(1, hh * 0.02); ctx.beginPath(); ctx.moveTo(0, -hb); ctx.lineTo(0, -hb - hh * 0.05); ctx.stroke();
      var fh = hh * (0.3 + 0.02 * Math.sin(fl * 9)), fw = bw * 0.5;
      ctx.fillStyle = D.rad(ctx, 0, -hb - fh * 0.35, 1, fh * 0.6, [[0, "#fffbe0"], [0.5, "#ffd34d"], [1, "rgba(255,140,30,.9)"]]);
      ctx.beginPath(); ctx.moveTo(0, -hb - fh); ctx.quadraticCurveTo(fw * 1.3, -hb - fh * 0.35, 0, -hb - 1); ctx.quadraticCurveTo(-fw * 1.3, -hb - fh * 0.35, 0, -hb - fh); ctx.fill();
      ctx.restore();
    }
    var hasF = (function(){ try { return "filter" in document.createElement("canvas").getContext("2d"); } catch (e){ return false; } })();
    function render(){
      var ctx = c.ctx; G = geom(); var W = G.W, H = G.H, mob = G.mob, X = G.X, m = model(), i;
      c.clear(); D.bg(ctx, W, H, 24);
      var xd = X(m.d), xo = X(-m.P), x0 = X(0);
      /* échelle verticale commune aux deux bancs, bornée pour que la lumière arrive toujours sur l'écran dans le cadre */
      var AXF = mob ? 0.56 : 0.54, ra = a.value / 10, rA = A.value / 10, lowPin = ra / 2 + (HO + ra / 2) / m.P * m.d, lowLens = HO * m.q / m.P * m.d / m.q + rA / 2 * Math.abs(1 - m.d / m.q);
      var low = Math.max(4.6, lowPin, lowLens), high = Math.max(4.6, HO * 1.38), vs = Math.min(G.rh * 0.42 / HO, (G.rh * (1 - AXF) - 10) / low, (G.rh * AXF - 26) / high);
      G.rows.forEach(function(r0, j){
        var pin = j === 0, rh = G.rh, ax = r0 + rh * AXF, Y = function(y){ return ax - y * vs; };
        D.card(ctx, 10, r0, G.bw, rh, {fill:"rgba(255,255,255,.92)"});
        ctx.save(); D.rr(ctx, 10, r0, G.bw, rh, 12); ctx.clip();
        D.line(ctx, [[X(-47), ax], [X(32), ax]], "rgba(95,107,122,.4)", 1, [6, 4]);
        /* faisceaux : depuis le haut de la flamme (jaune) et le pied de la bougie (orange) */
        var ap = pin ? a.value / 10 : A.value / 10, srcs = [[HO, "rgba(240,170,20,"], [0.2, "rgba(214,98,40,"]];
        srcs.forEach(function(sv){
          var ys = sv[0], yi = -ys * (pin ? m.d / m.P : m.q / m.P), xI = pin ? m.d : m.q;
          var top = [X(-m.P), Y(ys)], h1 = [x0, Y(ap / 2)], h2 = [x0, Y(-ap / 2)];
          function onScreen(yl){ if (pin) return yl + (yl - ys) / m.P * m.d; return yl + (yi - yl) / m.q * m.d; }
          var s1 = [xd, Y(onScreen(ap / 2))], s2 = [xd, Y(onScreen(-ap / 2))];
          ctx.fillStyle = sv[1] + ".28)"; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(h1[0], h1[1]); ctx.lineTo(h2[0], h2[1]); ctx.closePath(); ctx.fill();
          ctx.fillStyle = sv[1] + ".45)"; ctx.beginPath(); ctx.moveTo(h1[0], h1[1]);
          if (!pin && m.q < m.d){ var c0 = [X(m.q), Y(yi)]; ctx.lineTo(c0[0], c0[1]); ctx.lineTo(h2[0], h2[1]); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(s2[0], s2[1]); ctx.lineTo(s1[0], s1[1]); }
          else { ctx.lineTo(s1[0], s1[1]); ctx.lineTo(s2[0], s2[1]); ctx.lineTo(h2[0], h2[1]); }
          ctx.closePath(); ctx.fill();
          ctx.strokeStyle = sv[1] + ".7)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(h1[0], h1[1]); ctx.lineTo(s1[0], s1[1]); ctx.moveTo(top[0], top[1]); ctx.lineTo(h2[0], h2[1]); ctx.lineTo(s2[0], s2[1]); ctx.stroke();
          var chief = [top, [x0, Y(0)], [xd, Y(onScreen(0))]]; D.line(ctx, chief, sv[1] + ".95)", 2); var pu = D.along(chief, (st.T * 0.45 + (sv[0] > 1 ? 0 : 0.5)) % 1); D.glow(ctx, pu[0], pu[1], 7, "#ffd27a", 0.85);
          /* tache sur l'écran */
          var ya = Y(onScreen(ap / 2)), yb = Y(onScreen(-ap / 2)); ctx.fillStyle = sv[1] + "1)"; ctx.fillRect(xd - 4, Math.min(ya, yb) - 1, 4, Math.abs(yb - ya) + 2);
        });
        /* bougie */
        candle(ctx, xo, Y(0), HO * vs, false, st.T);
        ctx.fillStyle = "#8a7a62"; ctx.fillRect(xo - 9, Y(0), 18, 4);
        /* plaque percée ou lentille avec diaphragme */
        var ph = 4.6;
        if (pin){
          var gap = Math.max(1.2, ap * vs);
          ctx.fillStyle = D.lin(ctx, x0 - 3, 0, x0 + 3, 0, [[0, "#2a313b"], [0.5, "#4a5462"], [1, "#2a313b"]]);
          ctx.fillRect(x0 - 3, Y(ph), 6, Y(0) - gap / 2 - Y(ph)); ctx.fillRect(x0 - 3, Y(0) + gap / 2, 6, Y(-ph) - Y(0) - gap / 2);
        } else {
          var LRd = 2.2;
          ctx.fillStyle = D.lin(ctx, x0 - 7, 0, x0 + 7, 0, [[0, "rgba(150,195,235,.55)"], [0.5, "rgba(225,240,252,.9)"], [1, "rgba(130,180,225,.55)"]]); ctx.strokeStyle = "#2c4a6a"; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(x0, Y(LRd)); ctx.quadraticCurveTo(x0 + 11, ax, x0, Y(-LRd)); ctx.quadraticCurveTo(x0 - 11, ax, x0, Y(LRd)); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#2a313b"; var gp = ap * vs / 2; ctx.fillRect(x0 - 10, Y(ph), 4, Y(0) - gp - Y(ph)); ctx.fillRect(x0 - 10, Y(0) + gp, 4, Y(-ph) - Y(0) - gp);
          [[-F, "F"], [F, "F′"]].forEach(function(q){ D.ball(ctx, X(q[0]), ax, 3, "#6236c4"); D.T(ctx, q[1], X(q[0]), ax + 11, {s:11, w:800, c:"#6236c4", halo:"#ffffff"}); });
        }
        /* écran */
        ctx.fillStyle = D.lin(ctx, xd - 2, 0, xd + 5, 0, [[0, "#f4f6f8"], [1, "#bcc4ce"]]); ctx.fillRect(xd, Y(ph), 5, Y(-ph) - Y(ph)); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.strokeRect(xd + 0.5, Y(ph), 4, Y(-ph) - Y(ph));
        ctx.restore();
        /* titres de ligne */
        /* titre de ligne : version courte si la pastille n'a pas la place à côté */
        var tagT = !pin && (pin ? m.sp : m.sl) < 0.05 ? "point net" : "tache " + S.fmt(pin ? m.sp : m.sl, (pin ? m.sp : m.sl) < 10 ? 1 : 0) + " mm", room = G.bw - 30 - D.tagW(ctx, tagT, {s:11}) - 10;
        var rt = pin ? "sténopé : trou de " + S.fmt(a.value, 1) + " mm" : "lentille f′ = 10 cm, ouverture " + S.fmt(A.value, 0) + " mm";
        if (D.tw(ctx, rt, 12, 800) > room) rt = pin ? "trou de " + S.fmt(a.value, 1) + " mm" : "lentille, ouverture " + S.fmt(A.value, 0) + " mm";
        if (D.tw(ctx, rt, 12, 800) > room) rt = pin ? "sténopé" : "lentille";
        D.T(ctx, rt, 22, r0 + 14, {s:12, w:800, c:pin ? "#8a4a10" : D.BLUE, a:"left"});
        var spot = pin ? m.sp : m.sl, ok = spot <= NET;
        D.tag(ctx, !pin && spot < 0.05 ? "point net" : "tache " + S.fmt(spot, spot < 10 ? 1 : 0) + " mm", 10 + G.bw - 8, r0 + 14, {s:11, c:ok ? D.GREEN : D.RED, a:"right"});
      });
      if (st.hint && !demo.on) D.tag(ctx, "glisse l'écran ou la bougie", 10 + G.bw / 2, G.rows[1] - 4, {s:11, c:D.MUT});
      /* ---- vignettes : ce que montrent les deux écrans ---- */
      var iw = mob ? (W - 30) / 2 : G.ins, ih = mob ? H - G.iy - 10 : G.rh;
      [0, 1].forEach(function(j){
        var pin = j === 0, bx = mob ? 10 + j * (iw + 10) : W - 10 - iw, iy = mob ? G.iy : G.rows[j], spot = pin ? m.sp : m.sl, ok = spot <= NET;
        D.card(ctx, bx, iy, iw, ih);
        var sq = Math.min(iw - 20, ih - 46), sx0 = bx + (iw - sq) / 2, sy0 = iy + 26, VIEW = 4;
        D.T(ctx, pin ? "écran du sténopé" : "écran de la lentille", bx + iw / 2, iy + 13, {s:11, w:800, c:pin ? "#8a4a10" : D.BLUE});
        D.raw(ctx, function(){
          ctx.save(); D.rr(ctx, sx0, sy0, sq, sq, 6); ctx.clip();
          ctx.fillStyle = D.lin(ctx, 0, sy0, 0, sy0 + sq, [[0, "#363d48"], [1, "#262c35"]]); ctx.fillRect(sx0, sy0, sq, sq);
          var pxcm = sq / VIEW, hh = m.hi * pxcm, bl = spot <= NET ? 0 : spot / 10 * pxcm / 4;
          /* luminosité relative : la plus lumineuse des deux images est à 1 (rapport de lumière (ouverture / trou)²) */
          var lum = 0.12 + 0.88 * Math.pow(Math.min(1, pin ? 1 / m.rel : m.rel), 0.35);
          if (!pin && bl < 3) D.glow(ctx, sx0 + sq / 2, sy0 + sq / 2 + hh * 0.3, hh * 0.55, "#ffe6a8", 0.35);
          if (bl > 2){ var cxp = sx0 + sq / 2, cyp = sy0 + sq / 2, Rp = D.clamp((hh + spot / 10 * pxcm) / 2, 10, sq * 0.7); ctx.fillStyle = D.rad(ctx, cxp, cyp, 0, Rp, [[0, "rgba(255,236,190," + (0.4 * lum) + ")"], [0.6, "rgba(255,236,190," + (0.2 * lum) + ")"], [1, "rgba(255,236,190,0)"]]); ctx.fillRect(sx0, sy0, sq, sq); }
          ctx.globalAlpha = lum * D.clamp(hh / (hh + 1.5 * bl), 0.3, 1);
          if (bl > 0.5 && hasF) ctx.filter = "blur(" + Math.min(24, bl).toFixed(1) + "px)";
          candle(ctx, sx0 + sq / 2, sy0 + sq / 2 - hh / 2, hh, true, st.T);
          ctx.filter = "none"; ctx.globalAlpha = 1;
          if (bl > 0.5 && !hasF){ for (var q = 0; q < 8; q++){ var an = q / 8 * 6.2832; ctx.globalAlpha = 0.12 * lum; candle(ctx, sx0 + sq / 2 + Math.cos(an) * bl, sy0 + sq / 2 - hh / 2 + Math.sin(an) * bl, hh, true, st.T); } ctx.globalAlpha = 1; }
          ctx.restore(); D.rr(ctx, sx0 + 0.5, sy0 + 0.5, sq - 1, sq - 1, 6); ctx.strokeStyle = "rgba(150,165,185,.5)"; ctx.lineWidth = 1; ctx.stroke();
        });
        D.T(ctx, (ok ? "nette" : spot < 2 * NET ? "un peu floue" : "floue") + (Math.abs(m.rel - 1) < 0.15 ? " · même lumière" : (pin === (m.rel > 1)) ? (Math.max(m.rel, 1 / m.rel) > 20 ? " · très sombre" : " · plus sombre") : " · plus lumineuse"), bx + iw / 2, iy + ih - 11, {s:11, w:800, c:ok ? D.GREEN : D.RED});
      });
      /* ---- carte du haut ---- */
      var relTxt = S.fmt(m.rel, m.rel < 10 ? 1 : 0);
      var hb = m.rel >= 1 ? "lentille : × " + relTxt + " de lumière" : "sténopé : × " + S.fmt(1 / m.rel, 1) + " de lumière", hs = "tache : sténopé " + S.fmt(m.sp, 1) + " mm · lentille " + (m.sl < 0.05 ? "point net" : S.fmt(m.sl, 1) + " mm");
      if (demo.on){ var tph = st.dt % TRK[TRK.length - 1][0];
        if (tph >= 3 && tph < 11.4){ hb = "sténopé : net partout"; hs = "lentille : nette à un seul endroit"; }
        else if (tph >= 11.4 && tph < 16.6){ hb = "trou plus grand = plus flou"; hs = "mais plus de lumière sur l'écran"; }
        else if (tph >= 16.6 && tph < 21.4){ hb = "petit trou = net mais sombre"; hs = "très peu de lumière passe par le trou"; } }
      D.head(ctx, 10, 10, W - 20, G.ch, hb, hs, {bs:mob ? 20 : 24, ss:mob ? 11.5 : 13});
      if (!mob && D.tw(ctx, hb, 24, 800) + D.tw(ctx, "image renversée", 13, 800) + 70 < W) D.T(ctx, "image renversée", W - 26, 10 + G.ch / 2, {s:13, w:800, a:"right", c:D.MUT});
      ro.set(0, S.fmt(m.sp, 2) + " mm"); ro.set(1, S.fmt(m.sl, 2) + " mm"); ro.set(2, "× " + S.fmt(m.rel, m.rel < 10 ? 2 : 0)); ro.set(3, S.fmt(m.q, 1) + " cm");
      nt.set("Bougie à " + S.fmt(m.P, 0) + " cm, écran à " + S.fmt(m.d, 1) + " cm : image renversée de " + S.fmt(m.hi, 1) + " cm. Sténopé → tache de " + S.fmt(m.sp, 2) + " mm" + (m.sp <= NET ? " (net)" : " (flou)") + " ; lentille → tache de " + S.fmt(m.sl, 2) + " mm" + (m.sl <= NET ? " (net)" : " (flou : l'écran net est à " + S.fmt(m.q, 1) + " cm)") + (m.rel >= 1 ? ". La lentille capte " + relTxt + " fois plus de lumière que ce trou." : ". Ici le trou est plus large que l'ouverture de la lentille : le sténopé capte " + S.fmt(1 / m.rel, 2) + " fois plus de lumière.") + (m.rel > 2 ? " (Image la plus sombre éclaircie à l'écran pour rester visible.)" : ""), "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt; var q = track(st.dt); dd.set(Math.round(q[0] * 2) / 2); a.set(Math.round(q[1] * 10) / 10); }
      render();
    });
    lp.play();
  }
});
})();
