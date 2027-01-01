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
/* Aides de dessin partagées par les simulations de physique 5e (scènes, objets ombrés, poignées à glisser) */
window.P5x = (function(){
  var S = window.SFA, TAU = 2 * Math.PI;
  function hex(c){ var h = String(c).replace("#", ""); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  /* éclaircit (f>0) ou assombrit (f<0) une couleur #rrggbb */
  function shade(c, f){ var r = hex(c); return "rgb(" + r.map(function(v){ return Math.round(f >= 0 ? v + (255 - v) * f : v * (1 + f)); }).join(",") + ")"; }
  function lin(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; }
  function rr(ctx, x, y, w, h, r){ S.draw.rrect({ctx: ctx}, x, y, w, h, r); }
  var P = {
    shade: shade, lin: lin, rr: rr,
    /* fond de scène en dégradé */
    sky: function(c, top, bot){ var ctx = c.ctx; ctx.fillStyle = lin(ctx, 0, 0, 0, c.H, [[0, top || "#eaf3fc"], [1, bot || "#f8fbff"]]); ctx.fillRect(0, 0, c.W, c.H); },
    /* sol : bande de y à la base ; ticks = décalage des repères (px), pas = écart */
    ground: function(c, y, o){ o = o || {}; var ctx = c.ctx, col = o.col || "#cfd8e3";
      ctx.fillStyle = lin(ctx, 0, y, 0, c.H, [[0, col], [1, shade(col, -0.12)]]); ctx.fillRect(0, y, c.W, c.H - y);
      ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(0, y, c.W, 2);
      if (o.pas){ var off = ((o.off || 0) % o.pas + o.pas) % o.pas; ctx.fillStyle = "rgba(15,27,45,.28)";
        for (var x = -off; x < c.W + o.pas; x += o.pas) ctx.fillRect(Math.round(x), y + 6, 2, 7); } },
    /* bloc ombré : cx = centre, by = bas */
    box: function(c, cx, by, w, h, col, label, o){ o = o || {}; var ctx = c.ctx; ctx.save();
      ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
      rr(ctx, cx - w / 2, by - h, w, h, o.r == null ? 5 : o.r); ctx.fillStyle = lin(ctx, 0, by - h, 0, by, [[0, shade(col, 0.28)], [1, shade(col, -0.08)]]); ctx.fill();
      ctx.shadowColor = "transparent"; ctx.lineWidth = 1.5; ctx.strokeStyle = shade(col, -0.35); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.28)"; rr(ctx, cx - w / 2 + 3, by - h + 3, w - 6, Math.min(8, h / 4), 3); ctx.fill(); ctx.restore();
      if (label) S.draw.text(c, label, cx, by - h / 2 + 2, {size: o.size || 12.5, color: o.tc || "#fff"}); },
    /* bloc incliné (rotation ang autour de son centre) */
    tilted: function(c, cx, cy, w, h, ang, col, label, o){ var ctx = c.ctx; ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3;
      rr(ctx, -w / 2, -h / 2, w, h, 4); ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, shade(col, 0.3)], [1, shade(col, -0.1)]]); ctx.fill(); ctx.shadowColor = "transparent";
      ctx.lineWidth = 1.5; ctx.strokeStyle = shade(col, -0.35); ctx.stroke(); ctx.restore();
      if (label) S.draw.text(c, label, cx, cy, {size: (o && o.size) || 11.5, color: "#fff"}); },
    /* polygone dégradé (pente, colline) */
    slope: function(c, pts, c0, c1, y0, y1){ var ctx = c.ctx; ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath();
      ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, c0 || "#eef2f7"], [1, c1 || "#cdd6e2"]]); ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke(); },
    /* chariot à roues */
    cart: function(c, cx, by, w, h, col, label, o){ var ctx = c.ctx, rw = Math.max(4, h * 0.15);
      P.box(c, cx, by - rw, w, h - rw, col, label, o);
      [-0.3, 0.3].forEach(function(f){ ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(cx + f * w, by - rw, rw, 0, TAU); ctx.fill(); ctx.fillStyle = "#9aa6b6"; ctx.beginPath(); ctx.arc(cx + f * w, by - rw, rw * 0.4, 0, TAU); ctx.fill(); }); },
    /* sphère ombrée */
    ball: function(c, x, y, r, col){ var ctx = c.ctx; ctx.save();
      ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = r * 0.6; ctx.shadowOffsetY = r * 0.25;
      var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, shade(col, 0.55)); g.addColorStop(0.55, col); g.addColorStop(1, shade(col, -0.4));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); },
    /* astre avec reflet (sans ombre portée) */
    planet: function(c, x, y, r, col, atmo){ var ctx = c.ctx; ctx.save();
      if (atmo){ var g0 = ctx.createRadialGradient(x, y, r * 0.95, x, y, r * 1.18); g0.addColorStop(0, S.draw.tint(atmo, 0.5)); g0.addColorStop(1, S.draw.tint(atmo, 0)); ctx.fillStyle = g0; ctx.beginPath(); ctx.arc(x, y, r * 1.18, 0, TAU); ctx.fill(); }
      var g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r * 1.05); g.addColorStop(0, shade(col, 0.45)); g.addColorStop(0.6, col); g.addColorStop(1, shade(col, -0.5));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); },
    /* bonhomme simple : cx, by (pieds), h */
    person: function(c, cx, by, h, col, o){ o = o || {}; var ctx = c.ctx; ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = col; ctx.fillStyle = col;
      var hd = h * 0.13, ty = by - h + hd * 2.2, hy = by - h * 0.42, lean = (o.lean || 0) * h;
      ctx.lineWidth = Math.max(4, h * 0.11); ctx.beginPath(); ctx.moveTo(cx + lean, ty); ctx.lineTo(cx, hy); ctx.stroke();
      ctx.lineWidth = Math.max(3, h * 0.08); ctx.beginPath(); ctx.moveTo(cx, hy); ctx.lineTo(cx - h * 0.12, by); ctx.moveTo(cx, hy); ctx.lineTo(cx + h * 0.12, by); ctx.stroke();
      var ax = o.arm == null ? 0.18 : o.arm; ctx.beginPath(); ctx.moveTo(cx + lean * 0.8, ty + h * 0.08); ctx.lineTo(cx + lean * 0.8 + h * ax * (o.dir || 1), ty + h * 0.2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + lean * 1.2, by - h + hd, hd, 0, TAU); ctx.fill(); ctx.restore();
      if (o.label) S.draw.text(c, o.label, cx + lean * 0.5, ty + h * 0.16, {size: Math.max(10, h * 0.16), color: "#fff"}); },
    /* ressort / câble en zigzag entre deux points */
    coil: function(c, x1, y1, x2, y2, n, amp, col, w){ var ctx = c.ctx, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
      ctx.save(); ctx.strokeStyle = col || "#6b7685"; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x1, y1);
      for (var i = 1; i < n * 2; i++){ var t = i / (n * 2), s = (i % 2 ? 1 : -1) * amp; ctx.lineTo(x1 + dx * t + nx * s, y1 + dy * t + ny * s); }
      ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); },
    /* poignée à saisir (cercle blanc cerclé de couleur, avec halo) */
    handle: function(c, x, y, col, r, on){ var ctx = c.ctx; r = r || 9; ctx.save();
      ctx.fillStyle = S.draw.tint(col, on ? 0.3 : 0.16); ctx.beginPath(); ctx.arc(x, y, r + 6, 0, TAU); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r * 0.35, 0, TAU); ctx.fill(); ctx.restore(); },
    /* manipulation directe : handles() → [{x, y, set(px, py), r}] ; renvoie l'indice saisi via st.i */
    drag: function(c, k, handles, onEnd){ var st = {i: -1, hover: -1};
      c.pointer(function(type, p){
        var hs = handles(); if (!hs) return;
        if (type === "down" || type === "move" || type === "drag"){
          if (type === "down"){ var best = -1, bd = 1e9; hs.forEach(function(h, i){ var d = Math.hypot(p.x - h.x, p.y - h.y); if (d < (h.r || 26) && d < bd){ bd = d; best = i; } }); st.i = best; }
          if (type !== "down" && st.i < 0){ var hv = -1; hs.forEach(function(h, i){ if (Math.hypot(p.x - h.x, p.y - h.y) < (h.r || 26)) hv = i; }); if (hv !== st.hover){ st.hover = hv; c.cv.style.cursor = hv >= 0 ? "grab" : ""; } }
          if (st.i >= 0 && type !== "move"){ hs[st.i].set(p.x, p.y); c.cv.style.cursor = "grabbing"; k.redraw(); }
        } else if (type === "up"){ if (st.i >= 0 && onEnd) onEnd(st.i); st.i = -1; c.cv.style.cursor = st.hover >= 0 ? "grab" : ""; }
      }); c.cv.style.touchAction = "none"; return st; },
    /* petit encart d'instruction en haut à gauche */
    hint: function(c, s, o){ o = o || {}; S.draw.text(c, s, o.x == null ? 12 : o.x, o.y == null ? 14 : o.y, {align: o.align || "left", size: o.size || 12, color: o.color || "#6b7685", weight: 700}); },
    /* bandeau de résultat centré (succès / alerte) */
    banner: function(c, s, col, y, o){ S.draw.label(c, s, c.W / 2, y == null ? 22 : y, Object.assign({color: col, size: 13}, o || {})); },
    /* texte en pastille (taille lisible sur téléphone) */
    tag: function(c, s, x, y, col, o){ S.draw.label(c, s, x, y, Object.assign({color: col, size: 12}, o || {})); },
    /* palette de la matière (physique) */
    ice: "#e3f0fa", wood: "#c9a77c"
  };
  /* fond d'espace étoilé (positions pseudo-aléatoires fixes) */
  P.space = function(c, a){
    var ctx = c.ctx; ctx.fillStyle = P5x.lin(ctx, 0, 0, 0, c.H, [[0, "#0b1530"], [1, "#16254d"]]); ctx.fillRect(0, 0, c.W, c.H);
    var s = 7; for (var i = 0; i < 70; i++){ s = (s * 9301 + 49297) % 233280; var x = s / 233280 * c.W; s = (s * 9301 + 49297) % 233280; var y = s / 233280 * c.H; s = (s * 9301 + 49297) % 233280;
      ctx.fillStyle = "rgba(255,255,255," + (0.25 + 0.5 * s / 233280).toFixed(2) + ")"; ctx.fillRect(x, y, 1.6, 1.6); }
  };
  return P;
})();

/* Petit moteur 3D maison (canvas 2D, sans bibliothèque) pour les scènes de physique 5e :
   caméra en orbite (glisser pour tourner), polygones ombrés triés par profondeur, tubes, sphères,
   flèches 3D et personnages en volume. Monde : x à droite, y vers le haut, z vers l'observateur (mètres). */
window.P5d = (function(){
  var S = window.SFA, TAU = 2 * Math.PI, RGB = {};
  function rgb(c){
    if (RGB[c]) return RGB[c];
    var r, m = /^rgba?\(([^)]+)\)/.exec(c);
    if (m) r = m[1].split(",").slice(0, 3).map(function(v){ return parseFloat(v); });
    else { var h = String(c).replace("#", ""); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; r = [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
    RGB[c] = r; return r;
  }
  /* b < 1 : assombrit ; b > 1 : éclaircit vers le blanc */
  function lit(c, b, a){
    var r = rgb(c), o = r.map(function(v){ return Math.round(b <= 1 ? v * b : v + (255 - v) * Math.min(1, b - 1)); });
    return a == null || a >= 1 ? "rgb(" + o.join(",") + ")" : "rgba(" + o.join(",") + "," + a + ")";
  }
  function sub(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a){ var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  var LIGHT = norm([-0.45, 0.85, 0.55]);

  /* caméra : o = {yaw, pitch (rad), dist (m), target [x,y,z], focal (px à 1 m), cx, cy} */
  function Cam(o){
    this.o = o; var cy = Math.cos(o.yaw), sy = Math.sin(o.yaw), cp = Math.cos(o.pitch), sp = Math.sin(o.pitch);
    this.k = [cy, sy, cp, sp]; var t = o.target;
    this.pos = [t[0] + o.dist * cp * sy, t[1] + o.dist * sp, t[2] + o.dist * cp * cy];
  }
  Cam.prototype.p = function(v){
    var o = this.o, k = this.k, x = v[0] - o.target[0], y = v[1] - o.target[1], z = v[2] - o.target[2];
    var x1 = x * k[0] - z * k[1], z1 = x * k[1] + z * k[0];
    var y1 = y * k[2] - z1 * k[3], z2 = y * k[3] + z1 * k[2];
    var d = Math.max(0.05, o.dist - z2), s = o.focal / d;
    return {x: o.cx + x1 * s, y: o.cy - y1 * s, d: d, s: s};
  };

  function Scene(c, cam){ this.c = c; this.cam = cam; this.it = []; }
  Scene.prototype.add = function(d, fn){ this.it.push({d: d, f: fn}); };
  /* polygone plan : pts = [[x,y,z]…] ; o = {alpha, stroke, lw, cull, flat, bias, glow} */
  Scene.prototype.poly = function(pts, col, o){
    o = o || {}; var cam = this.cam, P = pts.map(function(p){ return cam.p(p); });
    var n = norm(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])));
    var cen = [0, 0, 0]; pts.forEach(function(p){ cen = add(cen, p); }); cen = mul(cen, 1 / pts.length);
    var v = sub(cam.pos, cen);
    if (dot(n, v) < 0){ if (o.cull) return; n = mul(n, -1); }
    var b = o.flat ? 1 : 0.62 + 0.5 * Math.max(0, dot(n, LIGHT)) + (o.glow || 0);
    var d = 0; P.forEach(function(p){ d += p.d; }); d = d / P.length + (o.bias || 0);
    var fill = lit(col, b, o.alpha);
    this.add(d, function(ctx){
      ctx.beginPath(); P.forEach(function(p, i){ if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.closePath();
      ctx.fillStyle = fill; ctx.fill();
      if (o.stroke){ ctx.strokeStyle = o.stroke; ctx.lineWidth = o.lw || 1; ctx.stroke(); }
      else if (o.alpha == null || o.alpha >= 1){ ctx.strokeStyle = fill; ctx.lineWidth = 0.6; ctx.stroke(); }   /* bouche les fentes entre facettes */
    });
  };
  /* tube (membre, câble, barre) entre a et b ; w = diamètre en m */
  Scene.prototype.tube = function(a, b, w, col, o){
    o = o || {}; var A = this.cam.p(a), B = this.cam.p(b), d = (A.d + B.d) / 2 + (o.bias || 0), px = Math.max(o.min || 1, w * (A.s + B.s) / 2);
    var dark = lit(col, 0.72), base = lit(col, 1), hi = lit(col, 1.35);
    this.add(d, function(ctx){
      ctx.save(); ctx.lineCap = o.butt ? "butt" : "round"; if (o.alpha != null) ctx.globalAlpha = o.alpha;
      ctx.strokeStyle = dark; ctx.lineWidth = px + 1.2; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
      ctx.strokeStyle = base; ctx.lineWidth = px; ctx.stroke();
      if (px > 3 && !o.plain){ var ox = -px * 0.18, oy = -px * 0.18; ctx.strokeStyle = hi; ctx.lineWidth = px * 0.32; ctx.beginPath(); ctx.moveTo(A.x + ox, A.y + oy); ctx.lineTo(B.x + ox, B.y + oy); ctx.stroke(); }
      ctx.restore();
    });
  };
  /* sphère */
  Scene.prototype.ball = function(c0, r, col, o){
    o = o || {}; var P = this.cam.p(c0), R = Math.max(0.8, r * P.s), d = P.d + (o.bias || 0);
    this.add(d, function(ctx){
      ctx.save(); if (o.alpha != null) ctx.globalAlpha = o.alpha;
      var g = ctx.createRadialGradient(P.x - R * 0.35, P.y - R * 0.4, R * 0.08, P.x, P.y, R);
      g.addColorStop(0, lit(col, 1.45)); g.addColorStop(0.55, lit(col, 1)); g.addColorStop(1, lit(col, 0.62));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(P.x, P.y, R, 0, TAU); ctx.fill(); ctx.restore();
    });
  };
  /* ombre portée au sol (ellipse floue) */
  Scene.prototype.shadow = function(c0, rx, rz, a){
    var cam = this.cam, pts = [], i; for (i = 0; i < 16; i++){ var t = i / 16 * TAU; pts.push(cam.p([c0[0] + rx * Math.cos(t), c0[1], c0[2] + rz * Math.sin(t)])); }
    var d = 1e5 + cam.p(c0).d;   /* les ombres passent avant les objets (le sol est dessiné à part, avant la scène) */
    this.add(d, function(ctx){ ctx.save(); ctx.fillStyle = "rgba(15,27,45," + (a == null ? 0.18 : a) + ")"; ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.closePath(); ctx.fill(); ctx.restore(); });
  };
  /* flèche 3D toujours visible (dessinée par-dessus) */
  Scene.prototype.arrow = function(a, b, col, label, o){
    o = o || {}; var A = this.cam.p(a), B = this.cam.p(b), c = this.c;
    this.add(-1e6 + (o.bias || 0), function(ctx){
      var dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy); if (L < 3) return;
      var ux = dx / L, uy = dy / L, w = o.w || 4, hl = Math.min(L * 0.45, 9 + w * 2.2);
      ctx.save(); ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = w + 3; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x - ux * hl * 0.6, B.y - uy * hl * 0.6); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
      ctx.fillStyle = col; ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x - ux * hl - uy * hl * 0.55, B.y - uy * hl + ux * hl * 0.55); ctx.lineTo(B.x - ux * hl + uy * hl * 0.55, B.y - uy * hl - ux * hl * 0.55); ctx.closePath(); ctx.stroke(); ctx.fill();
      ctx.restore();
      if (label) S.draw.label(c, label, B.x + ux * 16 + (o.dx || 0), B.y + uy * 16 + (o.dy || 0), {color: col, size: o.size || 12});
    });
  };
  /* étiquette posée sur un point 3D */
  Scene.prototype.label = function(p, s, col, o){ var P = this.cam.p(p), c = this.c; o = o || {}; this.add(-2e6, function(){ S.draw.label(c, s, P.x + (o.dx || 0), P.y + (o.dy || 0), {color: col, size: o.size || 11.5, align: o.align}); }); };
  Scene.prototype.draw = function(){
    var ctx = this.c.ctx; this.it.sort(function(a, b){ return b.d - a.d; });
    this.it.forEach(function(i){ i.f(ctx); }); this.it = [];
  };
  /* boîte : centre c0, demi-dimensions h = [hx, hy, hz], rotation ry autour de y ; faces = couleurs (ou une seule) */
  Scene.prototype.box = function(c0, h, col, o){
    o = o || {}; var ry = o.ry || 0, cs = Math.cos(ry), sn = Math.sin(ry), self = this;
    function P(x, y, z){ return [c0[0] + x * cs + z * sn, c0[1] + y, c0[2] - x * sn + z * cs]; }
    var v = [P(-h[0], -h[1], -h[2]), P(h[0], -h[1], -h[2]), P(h[0], h[1], -h[2]), P(-h[0], h[1], -h[2]), P(-h[0], -h[1], h[2]), P(h[0], -h[1], h[2]), P(h[0], h[1], h[2]), P(-h[0], h[1], h[2])];
    var F = [[4, 5, 6, 7], [1, 0, 3, 2], [5, 1, 2, 6], [0, 4, 7, 3], [7, 6, 2, 3], [0, 1, 5, 4]];   /* avant, arrière, droite, gauche, dessus, dessous */
    F.forEach(function(f, i){ var cc = Array.isArray(col) ? col[i] : col; if (!cc) return; self.poly(f.map(function(j){ return v[j]; }), cc, {cull: true, alpha: o.alpha, stroke: o.stroke, lw: o.lw, bias: o.bias}); });
  };
  /* boîte dans un repère quelconque : T(local) → monde ; c0 = centre local, h = demi-dimensions ; col = couleur ou [avant, arrière, droite, gauche, dessus, dessous] */
  Scene.prototype.boxT = function(T, c0, h, col, o){
    o = o || {}; var self = this;
    function P(x, y, z){ return T([c0[0] + x, c0[1] + y, c0[2] + z]); }
    var v = [P(-h[0], -h[1], -h[2]), P(h[0], -h[1], -h[2]), P(h[0], h[1], -h[2]), P(-h[0], h[1], -h[2]), P(-h[0], -h[1], h[2]), P(h[0], -h[1], h[2]), P(h[0], h[1], h[2]), P(-h[0], h[1], h[2])];
    if (o.taper){ [3, 2, 6, 7].forEach(function(j, n){ var q = [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]][n]; v[j] = P(q[0] * h[0] * o.taper[0], h[1], q[2] * h[2] * o.taper[1] + (o.taper[2] || 0)); }); }
    [[4, 5, 6, 7], [1, 0, 3, 2], [5, 1, 2, 6], [0, 4, 7, 3], [7, 6, 2, 3], [0, 1, 5, 4]].forEach(function(f, i){ var cc = Array.isArray(col) ? col[i] : col; if (!cc) return; self.poly(f.map(function(j){ return v[j]; }), cc, {cull: true, alpha: o.alpha, stroke: o.stroke, lw: o.lw, bias: o.bias}); });
  };
  /* surface de révolution : anneau vertical (paroi de cylindre) de rayon r entre y0 et y1 autour de c0 */
  Scene.prototype.wall = function(c0, r, y0, y1, n, colFn, o){
    o = o || {}; for (var i = 0; i < n; i++){
      var a0 = i / n * TAU + (o.rot || 0), a1 = (i + 1) / n * TAU + (o.rot || 0);
      var p = [[c0[0] + r * Math.cos(a0), y0, c0[2] + r * Math.sin(a0)], [c0[0] + r * Math.cos(a1), y0, c0[2] + r * Math.sin(a1)], [c0[0] + r * Math.cos(a1), y1, c0[2] + r * Math.sin(a1)], [c0[0] + r * Math.cos(a0), y1, c0[2] + r * Math.sin(a0)]];
      var cc = colFn(i, a0, a1); if (cc) this.poly(p, cc.c || cc, {alpha: cc.a, cull: o.cull, bias: o.bias, stroke: cc.s, lw: cc.lw});
    }
  };
  Scene.prototype.disc = function(c0, r, n, col, o){ var p = []; for (var i = 0; i < n; i++){ var a = i / n * TAU; p.push([c0[0] + r * Math.cos(a), c0[1], c0[2] + r * Math.sin(a)]); } this.poly(p, col, o); };

  /* personnage en volume. o = {at:[x,y,z] (pieds), face: angle (rad, 0 = regarde vers +z), h: taille (m), lean: inclinaison avant (rad),
     side: inclinaison latérale (rad), shirt, pants, skin, hair, shoes, pose: {…points locaux en fraction de h : [droite, haut, avant]}} */
  var POSE = {footL: [-0.07, 0, 0.02], footR: [0.07, 0, 0.02], kneeL: [-0.065, 0.27, 0.02], kneeR: [0.065, 0.27, 0.02], hipL: [-0.06, 0.5, 0], hipR: [0.06, 0.5, 0],
    shL: [-0.13, 0.79, 0], shR: [0.13, 0.79, 0], elL: [-0.16, 0.63, -0.01], elR: [0.16, 0.63, -0.01], haL: [-0.17, 0.49, 0.02], haR: [0.17, 0.49, 0.02]};
  function person(sc, o){
    var h = o.h || 1.7, f = o.face || 0, cf = Math.cos(f), sf = Math.sin(f), pose = o.pose || {}, at = o.at;
    var lean = o.lean || 0, side = o.side || 0, cl = Math.cos(lean), sl = Math.sin(lean), cs = Math.cos(side), ss = Math.sin(side);
    function W(q){   /* local [r, u, f] (fraction de h) → monde */
      var r = q[0] * h, u = q[1] * h, fw = q[2] * h;
      var u1 = u * cl - fw * sl, f1 = u * sl + fw * cl;      /* penché en avant autour des pieds */
      var r2 = r * cs + u1 * ss, u2 = -r * ss + u1 * cs;     /* penché sur le côté */
      return [at[0] + r2 * cf + f1 * sf, at[1] + u2, at[2] - r2 * sf + f1 * cf];
    }
    function J(n){ return W(pose[n] || POSE[n]); }
    var shirt = o.shirt || "#2f7fd1", pants = o.pants || "#2c3a4e", skin = o.skin || "#f0c39b", hair = o.hair || "#5b3b25", shoes = o.shoes || "#1f2937";
    if (o.shadow !== false) sc.shadow([W([0, 0, 0])[0], at[1] + 0.005, W([0, 0, 0])[2]], 0.28 * h / 1.7, 0.2 * h / 1.7, 0.16);
    var lw = 0.085 * h, aw = 0.062 * h;
    /* jambes */
    sc.tube(J("hipL"), J("kneeL"), lw, pants); sc.tube(J("kneeL"), J("footL"), lw * 0.9, pants);
    sc.tube(J("hipR"), J("kneeR"), lw, pants); sc.tube(J("kneeR"), J("footR"), lw * 0.9, pants);
    var fwd = pose.toe || [0, 0, 0.07];
    [["footL", -1], ["footR", 1]].forEach(function(q){ var p = pose[q[0]] || POSE[q[0]]; sc.tube(W([p[0], p[1] + 0.012, p[2] - 0.01]), W([p[0] + fwd[0], p[1] + 0.012 + fwd[1], p[2] + fwd[2]]), 0.05 * h, shoes, {plain: true}); });
    /* bassin et torse (boîtes trapézoïdales) */
    var hipY = (pose.hipL || POSE.hipL)[1], shY = (pose.shL || POSE.shL)[1], tw = o.wide || 1;
    function slab(y0, y1, w0, w1, d0, d1, col, dz){
      dz = dz || 0;
      var v = [W([-w0, y0, -d0 + dz]), W([w0, y0, -d0 + dz]), W([w1, y1, -d1 + dz]), W([-w1, y1, -d1 + dz]), W([-w0, y0, d0 + dz]), W([w0, y0, d0 + dz]), W([w1, y1, d1 + dz]), W([-w1, y1, d1 + dz])];
      [[4, 5, 6, 7], [1, 0, 3, 2], [5, 1, 2, 6], [0, 4, 7, 3], [7, 6, 2, 3], [0, 1, 5, 4]].forEach(function(F){ sc.poly(F.map(function(j){ return v[j]; }), col, {cull: true}); });
    }
    slab(hipY - 0.03, hipY + 0.05, 0.095 * tw, 0.1 * tw, 0.06, 0.06, pants);
    slab(hipY + 0.05, shY + 0.02, 0.1 * tw, 0.135 * tw, 0.065, 0.07, shirt);
    /* bras */
    sc.tube(J("shL"), J("elL"), aw, shirt); sc.tube(J("elL"), J("haL"), aw * 0.85, o.sleeves === false ? skin : (o.short ? skin : shirt));
    sc.tube(J("shR"), J("elR"), aw, shirt); sc.tube(J("elR"), J("haR"), aw * 0.85, o.sleeves === false ? skin : (o.short ? skin : shirt));
    sc.ball(J("haL"), 0.034 * h, skin); sc.ball(J("haR"), 0.034 * h, skin);
    /* cou et tête */
    var hd = pose.head || [0, 0.905, 0.005];
    sc.tube(W([0, shY + 0.01, 0]), W([hd[0] * 0.5, shY + 0.06, 0.005]), 0.05 * h, skin);
    sc.ball(W([hd[0], hd[1] + 0.012, hd[2] - 0.022]), 0.07 * h, hair);
    sc.ball(W(hd), 0.064 * h, skin);
    if (o.cap) sc.ball(W([hd[0], hd[1] + 0.03, hd[2] - 0.01]), 0.062 * h, o.cap);
    sc.ball(W([hd[0] - 0.024, hd[1] + 0.008, hd[2] + 0.058]), 0.009 * h, "#1f2937");
    sc.ball(W([hd[0] + 0.024, hd[1] + 0.008, hd[2] + 0.058]), 0.009 * h, "#1f2937");
    return {W: W, J: J};
  }

  /* contrôle d'orbite : glisser = tourner la vue ; st = {yaw, pitch} ; lim = {p0, p1, y0, y1} ; onTap(x, y) si clic sans glisser */
  function orbit(c, k, st, lim, onTap){
    lim = lim || {}; var p0 = null, moved = false;
    c.pointer(function(type, q){
      if (type === "down"){ p0 = {x: q.x, y: q.y, yaw: st.yaw, pitch: st.pitch}; moved = false; }
      else if (type === "drag" && p0){
        if (Math.abs(q.x - p0.x) + Math.abs(q.y - p0.y) > 5) moved = true;
        if (!moved) return;
        st.yaw = p0.yaw - (q.x - p0.x) * 0.008;
        if (lim.y0 != null) st.yaw = Math.max(lim.y0, Math.min(lim.y1, st.yaw));
        st.pitch = Math.max(lim.p0 == null ? 0.05 : lim.p0, Math.min(lim.p1 == null ? 1.35 : lim.p1, p0.pitch + (q.y - p0.y) * 0.006));
        st.user = true; k.redraw();
      } else if (type === "up"){ if (p0 && !moved && onTap) onTap(q.x, q.y); p0 = null; }
    });
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
  }
  /* indication discrète en bas de la scène */
  function grabHint(c, s){ S.draw.text(c, s || "Glisse pour tourner la vue", c.W - 10, c.H - 11, {align: "right", size: 10.5, color: "rgba(80,92,110,.75)", weight: 600}); }
  /* cartouche d'information (titre coloré + lignes) en haut à gauche ; renvoie la hauteur */
  function card(c, x, y, title, lines, col, o){
    o = o || {}; var ctx = c.ctx, w = 0, fs = o.size || 12;
    ctx.save(); ctx.font = "800 " + (fs + 1.5) + "px Mulish, system-ui, sans-serif"; w = ctx.measureText(title).width;
    ctx.font = "600 " + fs + "px Mulish, system-ui, sans-serif"; lines.forEach(function(l){ w = Math.max(w, ctx.measureText(l).width); }); ctx.restore();
    w = Math.min(o.maxW || 9999, w + 22); var hh = 14 + (fs + 6) + lines.length * (fs + 5);
    if (o.align === "right") x -= w;
    S.draw.panel(c, x, y, w, hh, {radius: 9});
    S.draw.text(c, title, x + 11, y + 8 + (fs + 4) / 2 + 1, {align: "left", size: fs + 1.5, color: col || "#0f1b2d", weight: 800});
    lines.forEach(function(l, i){ S.draw.text(c, l, x + 11, y + 12 + (fs + 6) + i * (fs + 5) + fs / 2, {align: "left", size: fs, color: "#2c3a4e", weight: 600}); });
    return hh;
  }
  return {Cam: Cam, Scene: Scene, person: person, orbit: orbit, grabHint: grabHint, card: card, lit: lit, norm: norm, cross: cross, add: add, sub: sub, mul: mul, dot: dot,
    /* crée caméra + scène en une fois */
    scene: function(c, o){ var cam = new Cam(o); return new Scene(c, cam); }};
})();

/* Chapitre 1 · Vecteurs, composition et décomposition des forces */
/* ---- aides du lot F (13/12/2026) ---- */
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
/* PLF : petites aides du lot refonte-phys-f (forces, plans inclinés ; style « schéma 2D » et « labo épuré », 13/12/2026) ;
   elles s'appuient sur LABC ; même bloc dans chaque fichier, le premier chargé sert */
window.PLF = window.PLF || (function(){
  var D = window.LABC, X = {};
  X.g = 9.8;
  /* couleurs des forces, les mêmes dans les six simulations : P rouge, N bleu, frottement orange, traction violet, ΣF vert, vitesse bleu-vert */
  X.C = {P:"#c8372d", N:"#1a5fa8", f:"#d9771e", F:"#6d3fc0", S:"#0f7a5c", v:"#0e7490", ink:"#13233a", mut:"#5f6b7a", wedge:"#e3e8ef", wedgeEdge:"#8793a3"};
  /* nombre à d décimales fixes, virgule, signe − ; jamais « −0,0 » */
  X.fx = function(x, d){ d = d || 0; if (!isFinite(x)) return "—"; var s = Math.abs(x).toFixed(d), neg = x < 0 && +s !== 0; return (neg ? "−" : "") + s.replace(".", ","); };
  /* canevas avec palette de nuit (studio) ; hauteur = fd × largeur (ordinateur) ou fm × largeur (téléphone, largeur < 460 px) */
  X.canvas = function(k, fd, fm, map){ var c = k.canvas(400, {studio:true}); if (map) SFA.studioDark(c, map); D.adapt(c, function(w){ return Math.round(w * (w < 460 ? fm : fd)); }); return c; };
  /* flèche de force avec liseré clair (lisible sur un objet) ; lab = lettre posée près de la pointe, côté o.side (+1 / −1) */
  X.force = function(ctx, x0, y0, x1, y1, col, lab, o){
    o = o || {}; var L = Math.hypot(x1 - x0, y1 - y0); if (!(L >= 2)) return null;
    var w = o.w || 3.4, hs = o.hs || 11;
    if (o.halo !== false) D.arrow(ctx, x0, y0, x1, y1, "rgba(255,255,255,.92)", w + 3.5, hs + 2.5);
    D.arrow(ctx, x0, y0, x1, y1, col, w, hs, o.dash);
    if (!lab) return null;
    var ux = (x1 - x0) / L, uy = (y1 - y0) / L, sd = o.side || 0, gap = o.gap == null ? 12 : o.gap;
    var lx = x1 + ux * gap - uy * sd * (o.perp || 12), ly = y1 + uy * gap + ux * sd * (o.perp || 12);
    if (o.at != null){ lx = x0 + (x1 - x0) * o.at - uy * sd * (o.perp || 14); ly = y0 + (y1 - y0) * o.at + ux * sd * (o.perp || 14); }
    D.T(ctx, lab, lx, ly, {s:o.s || 14, w:800, c:col, halo:"#ffffff", hw:4});
    return [lx, ly];
  };
  /* lettre d'une force posée le long de la flèche (fraction at), décalée de perp px du côté side */
  X.label = function(ctx, x0, y0, x1, y1, col, lab, at, side, perp, size){ var L = Math.hypot(x1 - x0, y1 - y0); if (!(L >= 2)) return; var ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    D.T(ctx, lab, x0 + (x1 - x0) * at - uy * side * perp, y0 + (y1 - y0) * at + ux * side * perp, {s:size || 14, w:800, c:col, halo:"#ffffff", hw:4}); };
  /* place libre pour une étiquette de largeur tw dans la bande [y0, y1] : segs = [[x0, y0, x1, y1], …] et boîtes [[xa, xb]] à éviter ;
     renvoie le bord gauche le plus proche de xPref (à droite d'abord), entre xmin et xmax */
  X.freeX = function(segs, boxes, y0, y1, xPref, tw, xmin, xmax, pad){
    pad = pad == null ? 12 : pad; var iv = (boxes || []).slice();
    segs.forEach(function(q){ var ya = Math.min(q[1], q[3]), yb = Math.max(q[1], q[3]); if (yb < y0 || ya > y1) return;
      function xat(y){ return Math.abs(q[3] - q[1]) < 1e-6 ? q[0] : q[0] + (q[2] - q[0]) * (y - q[1]) / (q[3] - q[1]); }
      var a = Math.abs(q[3] - q[1]) < 1e-6 ? Math.min(q[0], q[2]) : xat(Math.max(ya, y0)), b = Math.abs(q[3] - q[1]) < 1e-6 ? Math.max(q[0], q[2]) : xat(Math.min(yb, y1));
      iv.push([Math.min(a, b) - pad, Math.max(a, b) + pad]); });
    function ok(x){ if (x < xmin || x + tw > xmax) return false; for (var i = 0; i < iv.length; i++) if (x < iv[i][1] && x + tw > iv[i][0]) return false; return true; }
    if (ok(xPref)) return xPref;
    var cand = []; iv.forEach(function(v){ cand.push(v[1], v[0] - tw); }); cand.push(xmin, xmax - tw);
    cand = cand.filter(ok).sort(function(a, b){ return Math.abs(a - xPref) - Math.abs(b - xPref); });
    return cand.length ? cand[0] : null;   /* aucune place libre : à l'appelant de choisir une autre bande */
  };
  /* bloc ombré (centre cx, cy ; tourné de ang, en radians, sens du canevas) */
  X.block = function(ctx, cx, cy, w, h, ang, col, o){
    o = o || {}; ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang || 0);
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    D.rr(ctx, -w / 2, -h / 2, w, h, o.r == null ? 5 : o.r); ctx.fillStyle = D.lin(ctx, 0, -h / 2, 0, h / 2, [[0, D.shade(col, 0.28)], [1, D.shade(col, -0.18)]]); ctx.fill(); ctx.restore();
    D.rr(ctx, -w / 2 + 0.5, -h / 2 + 0.5, w - 1, h - 1, o.r == null ? 5 : o.r); ctx.strokeStyle = D.shade(col, -0.35); ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.28)"; D.rr(ctx, -w / 2 + 4, -h / 2 + 3, w - 8, Math.min(5, h * 0.18), 2); ctx.fill();
    if (o.label) D.T(ctx, o.label, 0, 1, {s:o.ls || 13, w:800, c:"#ffffff"});
    ctx.restore();
  };
  /* sol hachuré (trait épais, hachures en dessous) ; off fait défiler les hachures */
  X.ground = function(ctx, x0, x1, y, off, col){
    var o = ((off || 0) % 14 + 14) % 14; ctx.save(); ctx.strokeStyle = col || "#2b3646"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    ctx.beginPath(); ctx.rect(x0, y, x1 - x0, 12); ctx.clip(); ctx.lineWidth = 1.3; ctx.beginPath(); for (var x = x0 - o; x < x1 + 14; x += 14){ ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 10); } ctx.stroke(); ctx.restore();
  };
  /* arc d'angle (angles du canevas, en radians) */
  X.arc = function(ctx, x, y, r, a0, a1, col, w){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 1.8; ctx.beginPath(); ctx.arc(x, y, r, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke(); ctx.restore(); };
  /* poignées à attraper : list() renvoie [{x, y, r, cur, set(p), end()}] ; onGrab() est appelé à la prise */
  X.drag = function(c, list, onGrab){
    var act = null;
    function hit(p){ var L = list() || [], best = null, bd = 1e9; L.forEach(function(h){ var d = Math.hypot(p.x - h.x, p.y - h.y); if (d <= (h.r || 24) && d < bd){ bd = d; best = h; } }); return best; }
    c.pointer(function(type, p){
      if (type === "move"){ var h = hit(p); c.cv.style.cursor = h ? (h.cur || "grab") : "default"; return; }
      if (type === "down"){ act = hit(p); if (act){ if (onGrab) onGrab(act); act.set(p); } return; }
      if (type === "drag" && act){ act.set(p); return; }
      if (type === "up"){ if (act && act.end) act.end(); act = null; }
    });
  };
  /* anneau pointillé qui pulse : « tu peux attraper ici » */
  X.grip = function(ctx, x, y, col, t){ var r = 10 + Math.sin((t || 0) * 4) * 1.5; ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = col; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.restore(); };
  /* repère de graphe dans (x, y, w, h) : renvoie {X, Y, L, R, T, B} ; o = {x0, x1, y0, y1, sx, sy, xl, yl, dx, dy} */
  X.plot = function(ctx, o){
    var L = o.x + (o.pl || 40), R = o.x + o.w - (o.pr || 12), T = o.y + (o.pt || 26), B = o.y + o.h - (o.pb || 22), i, v;
    var Xf = function(q){ return L + (q - o.x0) / (o.x1 - o.x0) * (R - L); }, Yf = function(q){ return B - (q - o.y0) / (o.y1 - o.y0) * (B - T); };
    ctx.save(); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(120,135,155,.18)"; ctx.beginPath();
    for (v = o.x0 + o.sx; v <= o.x1 + 1e-9; v += o.sx){ ctx.moveTo(Math.round(Xf(v)) + 0.5, T); ctx.lineTo(Math.round(Xf(v)) + 0.5, B); }
    for (v = o.y0 + o.sy; v <= o.y1 + 1e-9; v += o.sy){ ctx.moveTo(L, Math.round(Yf(v)) + 0.5); ctx.lineTo(R, Math.round(Yf(v)) + 0.5); }
    ctx.stroke(); ctx.strokeStyle = "#5b6576"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(L + 0.5, T - 6); ctx.lineTo(L + 0.5, B + 0.5); ctx.lineTo(R + 4, B + 0.5); ctx.stroke(); ctx.restore();
    for (v = o.x0, i = 0; v <= o.x1 + 1e-9; v += o.sx, i++) if (!o.xskip || i % o.xskip === 0) D.T(ctx, X.fx(v, o.dx || 0), Xf(v), B + 11, {s:11, w:700, c:D.MUT});
    for (v = o.y0; v <= o.y1 + 1e-9; v += o.sy) D.T(ctx, X.fx(v, o.dy || 0), L - 6, Yf(v), {s:11, w:700, c:D.MUT, a:"right"});
    if (o.yl) D.T(ctx, o.yl, L + 6, o.y + 12, {s:12, w:800, c:o.yc || D.INK, a:"left"});
    if (o.xl) D.T(ctx, o.xl, R, B - 10, {s:11, w:800, c:D.MUT, a:"right"});
    return {X:Xf, Y:Yf, L:L, R:R, T:T, B:B};
  };
  return X;
})();
SFA.sim({
  id: "p5-c01-somme", ch: "c01", tag: "Vecteurs",
  titre: "Somme de deux forces : la règle du parallélogramme",
  resume: "Deux cordes tirent une caisse posée sur un sol glissant : la résultante se construit bout à bout, et elle est au plus égale à la somme des valeurs.",
  but: "Vue de dessus : deux cordes munies de dynamomètres tirent une caisse posée sur un sol glissant. Regarde la construction : F₂ est recopiée au bout de F₁, et la flèche qui va du départ à l'arrivée est la résultante ΣF = F₁ + F₂. Tire la pointe d'une flèche (ou les curseurs) pour changer une force. Défi : avec des dynamomètres bloqués à 3 N et 4 N, obtiens la résultante demandée.",
  aRetenir: "On additionne les forces comme des vecteurs : bout à bout (F₂ recopiée au bout de F₁), ce qui revient à la diagonale du parallélogramme, ou composante par composante : ΣF<sub>x</sub> = F₁<sub>x</sub> + F₂<sub>x</sub> et ΣF<sub>y</sub> = F₁<sub>y</sub> + F₂<sub>y</sub>. Avec deux forces de valeurs F₁ et F₂ : |F₁ − F₂| ≤ ΣF ≤ F₁ + F₂.",
  piege: "Additionner les valeurs (3 N + 4 N = 7 N) n'est vrai que si les deux cordes sont parallèles et tirent dans le même sens. Si elles sont perpendiculaires, ΣF = 5 N (Pythagore) ; si elles sont opposées, ΣF = 1 N.",
  build: function(k, S){
    var D = LABC, X = PLF, C = X.C, c = X.canvas(k, 1.0, 1.3, {"#c79a62":"#7a5c3a", "#a87a45":"#5e4529", "s:#8a6233":"#c49a66"});
    var F1C = "#1a5fa8", F2C = "#c8372d", SC = C.S;
    function stop(){ demo.stop(); }
    var mode = k.seg("Mode", [["libre", "Libre"], ["defi", "Défi 3 N + 4 N"]], "libre", function(v){ stop(); if (v === "defi"){ n1.set(3); n2.set(4); } });
    var n1 = k.slider("Valeur de F₁ (dynamomètre bleu)", 0.5, 5, 0.1, 3, "N", stop);
    var d1 = k.slider("Direction de F₁", -180, 180, 1, 20, "°", stop);
    var n2 = k.slider("Valeur de F₂ (dynamomètre rouge)", 0.5, 5, 0.1, 4, "N", stop);
    var d2 = k.slider("Direction de F₂", -180, 180, 1, 110, "°", stop);
    var tg = k.toggle("Construction animée (bout à bout, puis parallélogramme)", true, stop);
    var demo = D.demo(k, function(){ st.dt = 0; st.T = 0; mode.set("libre"); n1.set(3); n2.set(4); d1.set(20); });
    var ro = k.readouts(["F₁ + F₂ (valeurs)", "ΣF (résultante)", "Angle θ entre les cordes", "ΣF<sub>x</sub> ; ΣF<sub>y</sub>", "Direction de ΣF"]);
    var nt = k.note("", "");
    var DEF = [[7, "7 N"], [5, "5 N"], [1, "1 N"], [6, "6 N"], [2.5, "2,5 N"]], di = 0, okCount = 0, lastOk = false;
    k.button("Défi suivant", function(){ stop(); mode.set("defi"); n1.set(3); n2.set(4); di = (di + 1) % DEF.length; lastOk = false; });
    var st = {T:0, dt:0, drag:false, touched:false}, G = {cx:0, cy:0, u:1, tx:0, ty:0};
    function theta(){ return Math.abs(((d2.value - d1.value) % 360 + 540) % 360 - 180); }
    function tipOf(n, d){ var a = d.value * Math.PI / 180; return [G.cx + n.value * G.u * Math.cos(a), G.cy - n.value * G.u * Math.sin(a)]; }
    function setFrom(n, d, p){
      var dx = (p.x - G.cx) / G.u, dy = -(p.y - G.cy) / G.u; if (Math.hypot(dx, dy) < 0.15) return;
      d.set(Math.round(Math.atan2(dy, dx) * 180 / Math.PI)); if (mode.value !== "defi") n.set(Math.round(D.clamp(Math.hypot(dx, dy), 0.5, 5) * 10) / 10);
    }
    X.drag(c, function(){ var a = tipOf(n1, d1), b = tipOf(n2, d2); return [
      {x:a[0], y:a[1], r:26, set:function(p){ setFrom(n1, d1, p); k.redraw(); }, end:function(){ st.drag = false; }},
      {x:b[0], y:b[1], r:26, set:function(p){ setFrom(n2, d2, p); k.redraw(); }, end:function(){ st.drag = false; }}]; },
      function(){ demo.stop(); st.drag = true; st.touched = true; });
    /* dynamomètre posé sur la corde, entre r0 et r1 (px depuis le centre), dans la direction a */
    function dyna(ctx, a, r0, r1, col, val){
      var cx = G.cx, cy = G.cy, ux = Math.cos(a), uy = -Math.sin(a), len = r1 - r0;
      ctx.save(); ctx.translate(cx + ux * r0, cy + uy * r0); ctx.rotate(Math.atan2(uy, ux));
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2;
      D.rr(ctx, 0, -7, len, 14, 6); ctx.fillStyle = D.lin(ctx, 0, -7, 0, 7, [[0, "#f7f9fb"], [0.5, "#dfe5ec"], [1, "#b9c3cf"]]); ctx.fill(); ctx.restore();
      ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; D.rr(ctx, 0.5, -6.5, len - 1, 13, 6); ctx.stroke();
      ctx.strokeStyle = "rgba(19,35,58,.45)"; for (var i = 1; i < 6; i++){ var x = 5 + (len - 10) * i / 6; ctx.beginPath(); ctx.moveTo(x, -6); ctx.lineTo(x, -2); ctx.stroke(); }
      ctx.fillStyle = col; ctx.fillRect(5, -1.5, (len - 10) * D.clamp(val / 5, 0, 1), 3); ctx.restore();
    }
    /* distance du centre de la caisse au bord de la scène, dans la direction (ux, uy) */
    function ray(ux, uy){ var b = G.box, t = 1e9; if (ux > 1e-6) t = Math.min(t, (b[2] - G.cx) / ux); if (ux < -1e-6) t = Math.min(t, (b[0] - G.cx) / ux); if (uy > 1e-6) t = Math.min(t, (b[3] - G.cy) / uy); if (uy < -1e-6) t = Math.min(t, (b[1] - G.cy) / uy); return Math.max(60, t); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, defi = mode.value === "defi", i;
      if (defi && (n1.value !== 3 || n2.value !== 4)){ n1.set(3); n2.set(4); }
      var a1 = d1.value * Math.PI / 180, a2 = d2.value * Math.PI / 180;
      var f1 = [n1.value * Math.cos(a1), n1.value * Math.sin(a1)], f2 = [n2.value * Math.cos(a2), n2.value * Math.sin(a2)], R = [f1[0] + f2[0], f1[1] + f2[1]], nr = Math.hypot(R[0], R[1]), th = theta();
      var sum = n1.value + n2.value, dif = Math.abs(n1.value - n2.value);
      c.clear(); D.paper(ctx, W, H);
      /* ---- carte du haut : valeur de ΣF et jauge |F₁ − F₂| ≤ ΣF ≤ F₁ + F₂ ---- */
      var hh = 92; D.card(ctx, 10, 10, W - 20, hh);
      D.T(ctx, "ΣF = " + X.fx(nr, 1) + " N", 26, 34, {s:mob ? 22 : 24, w:800, a:"left", c:SC});
      D.T(ctx, th < 0.5 ? "cordes parallèles : ΣF = F₁ + F₂" : Math.abs(th - 180) < 0.5 ? "cordes opposées : ΣF = |F₁ − F₂|" : "ΣF est au plus égale à la somme F₁ + F₂ = " + X.fx(sum, 1) + " N", 26, 57, {s:12, w:600, a:"left", c:D.MUT});
      D.T(ctx, "θ = " + X.fx(th, 0) + "°", W - 26, 34, {s:mob ? 14 : 15, w:800, a:"right", c:"#b45309"});
      var gx0 = 26, gx1 = W - 26, gy = 74, GX = function(v){ return gx0 + (gx1 - gx0) * v / sum; };
      ctx.fillStyle = "#e6eaf0"; D.rr(ctx, gx0, gy - 3, gx1 - gx0, 6, 3); ctx.fill();
      ctx.fillStyle = "rgba(15,122,92,.28)"; D.rr(ctx, GX(dif), gy - 3, GX(sum) - GX(dif), 6, 3); ctx.fill();
      ctx.fillStyle = "#5f6b7a"; ctx.fillRect(GX(dif) - 1, gy - 6, 2, 12); ctx.fillRect(GX(sum) - 2, gy - 6, 2, 12);
      if (defi){ ctx.fillStyle = "#d08a1e"; ctx.fillRect(GX(Math.min(sum, DEF[di][0])) - 1.5, gy - 8, 3, 16); }
      D.ball(ctx, GX(nr), gy, 6, SC);
      D.T(ctx, "min |F₁ − F₂| = " + X.fx(dif, 1) + " N", gx0, gy + 13, {s:11, w:700, a:"left", c:D.MUT});
      D.T(ctx, "max F₁ + F₂ = " + X.fx(sum, 1) + " N", gx1, gy + 13, {s:11, w:700, a:"right", c:D.MUT});
      /* ---- scène vue de dessus ---- */
      var sy0 = 10 + hh + 8, sy1 = H - 10;
      var Rs = Math.min(W / 2 - 12, (sy1 - sy0) / 2 - 4), scx = W / 2, scy = (sy0 + sy1) / 2;
      G.u = 0.9 * (Rs - 40) / Math.max(sum / 2, 2.6);
      /* la caisse se place pour que la construction (parallélogramme) soit centrée ; elle ne bouge pas pendant qu'on tire */
      G.tx = scx - R[0] * G.u / 2; G.ty = scy + R[1] * G.u / 2;
      if (G.cx === 0 || G.W !== W || G.H !== H){ G.cx = G.tx; G.cy = G.ty; G.W = W; G.H = H; }
      G.box = [14, sy0 + 6, W - 14, sy1 - 6];
      var stepN = G.u < 15 ? 2 : 1, gs = G.u * stepN;
      ctx.save(); ctx.strokeStyle = "rgba(26,95,168,.07)"; ctx.lineWidth = 1; ctx.beginPath();
      for (var gxx = G.cx - Math.floor((G.cx - 10) / gs) * gs; gxx < W - 10; gxx += gs){ ctx.moveTo(Math.round(gxx) + 0.5, sy0); ctx.lineTo(Math.round(gxx) + 0.5, sy1); }
      for (var gyy = G.cy - Math.floor((G.cy - sy0) / gs) * gs; gyy < sy1; gyy += gs){ ctx.moveTo(10, Math.round(gyy) + 0.5); ctx.lineTo(W - 10, Math.round(gyy) + 0.5); }
      ctx.stroke(); ctx.restore();
      D.T(ctx, "1 carreau = " + stepN + " N", W - 14, sy1 - 8, {s:11, w:700, a:"right", c:D.MUT});
      var P0 = [G.cx, G.cy], t1 = [G.cx + f1[0] * G.u, G.cy - f1[1] * G.u], t2 = [G.cx + f2[0] * G.u, G.cy - f2[1] * G.u], tr = [G.cx + R[0] * G.u, G.cy - R[1] * G.u];
      /* phases de la construction (cycle de 8 s) ; pendant qu'on tire une flèche : construction finie */
      var ph = (!tg.value || st.drag) ? 99 : st.T % 8;
      var mv = D.ease((ph - 0.6) / 1.4), par = D.ease((ph - 2.4) / 0.8);
      /* cordes, dynamomètres (personnes hors du cadre) */
      var dtags = [];
      [[a1, n1.value, F1C], [a2, n2.value, F2C]].forEach(function(q, qi){
        var ux = Math.cos(q[0]), uy = -Math.sin(q[0]), r1 = ray(ux, uy), r0 = r1 - 34;
        D.line(ctx, [[G.cx, G.cy], [G.cx + ux * r0, G.cy + uy * r0]], "#b08a5a", 2.4);
        dyna(ctx, q[0], r0, r1 - 6, q[2], q[1]);
        ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(G.cx + ux * (r1 - 2), G.cy + uy * (r1 - 2), 4, 0, 6.2832); ctx.stroke();
        var pxs = uy, pys = -ux; if (pys > 0.01 || (Math.abs(pys) <= 0.01 && pxs < 0)){ pxs = -pxs; pys = -pys; }
        var lx = D.clamp(G.cx + ux * (r0 + 14) + pxs * 19, 40, W - 40), ly = D.clamp(G.cy + uy * (r0 + 14) + pys * 19, sy0 + 10, sy1 - 22);
        dtags.forEach(function(o){ if (Math.abs(o[0] - lx) < 52 && Math.abs(o[1] - ly) < 22){ var nx2 = D.clamp(G.cx + ux * (r0 + 14) - pxs * 19, 40, W - 40), ny2 = D.clamp(G.cy + uy * (r0 + 14) - pys * 19, sy0 + 10, sy1 - 22);
          if (Math.abs(o[0] - nx2) < 52 && Math.abs(o[1] - ny2) < 22){ nx2 = D.clamp(o[0] - ux * 60, 40, W - 40); ny2 = D.clamp(o[1] - uy * 60, sy0 + 10, sy1 - 22); if (Math.abs(o[0] - nx2) < 52 && Math.abs(o[1] - ny2) < 22) ny2 = o[1] + (o[1] < sy1 - 50 ? 24 : -24); }
          lx = nx2; ly = ny2; } });
        dtags.push([lx, ly]); G.dt = dtags;
        D.tag(ctx, X.fx(q[1], 1) + " N", lx, ly, {s:11, c:q[2]});
      });
      /* caisse vue de dessus, et ses « fantômes » quand elle part selon ΣF */
      var cs = Math.min(0.3 * Rs, 74);
      function crate(x, y, al){ ctx.save(); ctx.globalAlpha = al;
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; D.rr(ctx, x - cs / 2, y - cs / 2, cs, cs, 7); ctx.fillStyle = D.lin(ctx, x - cs / 2, y - cs / 2, x + cs / 2, y + cs / 2, [[0, "#d6ad78"], [1, "#b88a52"]]); ctx.fill(); ctx.restore();
        ctx.strokeStyle = "#8a6233"; ctx.lineWidth = 1.4; D.rr(ctx, x - cs / 2 + 0.5, y - cs / 2 + 0.5, cs - 1, cs - 1, 7); ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,.22)"; D.rr(ctx, x - cs / 2 + 5, y - cs / 2 + 4, cs - 10, 6, 3); ctx.fill();
        ctx.restore(); }
      if (!D.dk(ctx) && tg.value && !st.drag && ph > 5 && ph < 7.8 && nr > 0.05){ var tt = (ph - 4.2) / 2.8; for (i = 3; i >= 1; i--){ var s = tt * tt * Math.min(Rs * 0.5, nr * G.u * 0.8) * i / 3; crate(G.cx + R[0] / nr * s, G.cy - R[1] / nr * s, 0.16); } }
      crate(G.cx, G.cy, 1);
      /* construction : copie de F₂ au bout de F₁, puis ΣF ; ensuite copie de F₁ au bout de F₂ (parallélogramme) */
      if (tg.value){
        if (par > 0){ ctx.save(); ctx.globalAlpha = 0.12 * par; ctx.fillStyle = SC; ctx.beginPath(); ctx.moveTo(P0[0], P0[1]); ctx.lineTo(t1[0], t1[1]); ctx.lineTo(tr[0], tr[1]); ctx.lineTo(t2[0], t2[1]); ctx.closePath(); ctx.fill(); ctx.restore();
          ctx.save(); ctx.globalAlpha = par; X.force(ctx, t2[0], t2[1], tr[0], tr[1], D.rgba(F1C, 0.6), "", {w:2.8, hs:12, dash:[7, 5], halo:false}); ctx.restore(); }
        if (ph > 0.6){ var ox = t1[0] - P0[0], oy = t1[1] - P0[1]; X.force(ctx, P0[0] + ox * mv, P0[1] + oy * mv, t2[0] + ox * mv, t2[1] + oy * mv, D.rgba(F2C, 0.65), "", {w:2.8, hs:12, dash:[7, 5], halo:false}); }
      }
      function side(a, b){ var L = Math.hypot(a[0], a[1]) || 1, px = -a[1] / L, py = a[0] / L; return (px * b[0] + py * b[1]) > 0 ? -1 : 1; }
      var v1 = [t1[0] - P0[0], t1[1] - P0[1]], v2 = [t2[0] - P0[0], t2[1] - P0[1]];
      G.sl = null;
      var par0 = th < 4, oxp = 0, oyp = 0; if (par0){ var Lm = Math.hypot(t1[0] - P0[0], t1[1] - P0[1]) || 1; oxp = -(t1[1] - P0[1]) / Lm * 4; oyp = (t1[0] - P0[0]) / Lm * 4; }
      var s1 = par0 ? 1 : side(v1, v2), s2 = par0 ? -1 : side(v2, v1), at1 = 0.66, at2 = 0.66;
      X.force(ctx, P0[0] + oxp, P0[1] + oyp, t1[0] + oxp, t1[1] + oyp, F1C, "", {w:5, hs:15});
      X.force(ctx, P0[0] - oxp, P0[1] - oyp, t2[0] - oxp, t2[1] - oyp, F2C, "", {w:5, hs:15});
      if (nr > 0.05){ X.force(ctx, P0[0], P0[1], tr[0], tr[1], SC, "", {w:6.5, hs:18});
        var ru = [(tr[0] - P0[0]) / (nr * G.u), (tr[1] - P0[1]) / (nr * G.u)], slx = tr[0] + ru[0] * 20, sly = tr[1] + ru[1] * 20, bad = slx < 26 || slx > W - 26 || sly < sy0 + 12 || sly > sy1 - 12;
        [a1, a2].forEach(function(aa){ var cu = [Math.cos(aa), -Math.sin(aa)], dx = slx - G.cx, dy = sly - G.cy, along = dx * cu[0] + dy * cu[1], perp = Math.abs(dx * cu[1] - dy * cu[0]); if (along > ray(cu[0], cu[1]) - 70 && perp < 28) bad = true; });
        (G.dt || []).forEach(function(o){ if (Math.abs(o[0] - slx) < 50 && Math.abs(o[1] - sly) < 24) bad = true; });
        if (th > 176) bad = true;
        if (bad){ var sd = par0 ? 1 : th > 176 ? -(R[0] * f2[0] + R[1] * f2[1] > 0 ? s2 : s1) : -side([tr[0] - P0[0], tr[1] - P0[1]], v1); slx = P0[0] + (tr[0] - P0[0]) * 0.86 - ru[1] * 24 * sd; sly = P0[1] + (tr[1] - P0[1]) * 0.86 + ru[0] * 24 * sd; }
        function tagHit(x, y){ return (G.dt || []).some(function(o){ return Math.abs(o[0] - x) < 48 && Math.abs(o[1] - y) < 24; }) || (!demo.on && !st.touched && x < 230 && y > sy1 - 36); }
        if (tagHit(slx, sly)){ var alt = [[0.86, -1], [0.55, 1], [0.55, -1], [0.3, 1], [0.3, -1]]; for (var qa = 0; qa < alt.length; qa++){ var sd2 = (bad ? 1 : 1) * alt[qa][1], x2 = P0[0] + (tr[0] - P0[0]) * alt[qa][0] - ru[1] * 24 * sd2, y2 = P0[1] + (tr[1] - P0[1]) * alt[qa][0] + ru[0] * 24 * sd2; if (!tagHit(x2, y2)){ slx = x2; sly = y2; break; } } }
        G.sl = [slx, sly];
        D.T(ctx, "ΣF", D.clamp(slx, 26, W - 26), D.clamp(sly, sy0 + 12, sy1 - 12), {s:18, w:800, c:SC, halo:"#ffffff", hw:4}); }
      /* lettres F₁ et F₂ : à mi-longueur, du côté opposé à l'autre force (de part et d'autre si elles sont parallèles) */
      if (!par0 && th > 176){ at1 = 0.6; at2 = 0.6; }
      function hitTag(x, y){ return (G.dt || []).some(function(o){ return Math.abs(o[0] - x) < 44 && Math.abs(o[1] - y) < 22; }) || (G.sl && Math.abs(G.sl[0] - x) < 30 && Math.abs(G.sl[1] - y) < 22); }
      function lab(t, col, lb, at, sd){ var L = Math.hypot(t[0] - P0[0], t[1] - P0[1]); if (L < 2) return; var ux = (t[0] - P0[0]) / L, uy = (t[1] - P0[1]) / L, tries = [[at, sd], [0.42, sd], [at, -sd], [0.42, -sd]];
        for (var q = 0; q < tries.length; q++){ var x = P0[0] + (t[0] - P0[0]) * tries[q][0] - uy * tries[q][1] * 19, y = P0[1] + (t[1] - P0[1]) * tries[q][0] + ux * tries[q][1] * 19; if (!hitTag(x, y) || q === tries.length - 1){ X.label(ctx, P0[0], P0[1], t[0], t[1], col, lb, tries[q][0], tries[q][1], 19, 18); return; } } }
      lab(t1, F1C, "F₁", at1, s1); lab(t2, F2C, "F₂", at2, s2);
      ctx.fillStyle = D.INK; ctx.beginPath(); ctx.arc(P0[0], P0[1], 4, 0, 6.2832); ctx.fill();
      if (!demo.on && !st.touched){ X.grip(ctx, t1[0], t1[1], F1C, st.T); X.grip(ctx, t2[0], t2[1], F2C, st.T); }
      if (!demo.on && !st.touched && !defi) D.tag(ctx, "tire la pointe d'une flèche", 16, sy1 - 14, {s:11, a:"left", c:D.MUT});
      /* lectures */
      ro.set(0, X.fx(sum, 1) + " N"); ro.set(1, X.fx(nr, 2) + " N"); ro.set(2, X.fx(th, 0) + " °");
      ro.set(3, X.fx(R[0], 2) + " ; " + X.fx(R[1], 2) + " N"); ro.set(4, nr < 0.01 ? "—" : X.fx(Math.atan2(R[1], R[0]) * 180 / Math.PI, 0) + " °");
      if (defi){
        var ok = Math.abs(nr - DEF[di][0]) <= 0.06;
        if (ok && !lastOk) okCount++; lastOk = ok;
        var th0 = Math.acos(D.clamp((DEF[di][0] * DEF[di][0] - 25) / 24, -1, 1)) * 180 / Math.PI;
        nt.set("<b>Défi " + (di + 1) + "/5 · ΣF = " + DEF[di][1] + "</b> avec 3 N et 4 N. " + (ok ? "Réussi : θ = " + X.fx(th, 0) + " ° (calcul : cos θ = (ΣF² − 3² − 4²)/(2·3·4), θ = " + X.fx(th0, 0) + " °). " + okCount + " défi(s) réussi(s)." : "Pour l'instant ΣF = " + X.fx(nr, 2) + " N : tourne une corde."), ok ? "ok" : "");
      } else if (nr < 0.05) nt.set("ΣF = 0 : les deux tractions se compensent, la caisse reste immobile.", "ok");
      else if (th < 0.5) nt.set("Cordes parallèles et de même sens : ici seulement, ΣF = F₁ + F₂ = " + X.fx(nr, 1) + " N.", "ok");
      else if (Math.abs(th - 90) < 0.5) nt.set("Cordes perpendiculaires : ΣF = √(F₁² + F₂²) = " + X.fx(nr, 2) + " N (Pythagore).", "ok");
      else nt.set("Les cordes tirent avec " + X.fx(sum, 1) + " N en tout, mais la résultante ne vaut que ΣF = " + X.fx(nr, 2) + " N : les tractions se compensent en partie sur le côté. La caisse part selon ΣF.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (!st.drag){ var e = Math.min(1, dt * 3); G.cx += (G.tx - G.cx) * e; G.cy += (G.ty - G.cy) * e; }
      if (demo.on){ st.dt += dt; d2.set(Math.round(110 - 60 * Math.sin(2 * Math.PI * st.dt / 16))); }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "p5-c01-incline", ch: "c01", tag: "Décomposition",
  titre: "Le poids sur un plan incliné",
  resume: "Angle du plan → composantes parallèle et perpendiculaire du poids ; fil tendu, le bloc tient ; fil coupé, il glisse.",
  but: "Un bloc est posé sur un plan incliné sans frottement. Son poids P se décompose en P∥ (le long de la pente) et P⊥ (vers le plan). Fil tendu, la tension T compense P∥ et la réaction N compense P⊥ : le bloc tient. Coupe le fil : plus rien ne compense P∥, le bloc glisse. Fais varier l'angle α (curseur, ou tire le sommet du plan) et la masse.",
  aRetenir: "Sur un plan incliné d'angle α : P∥ = P·sin α (le long de la pente) et P⊥ = P·cos α (perpendiculaire au plan), avec P = m·g. Le poids lui-même ne change pas. La réaction du plan compense P⊥ : N = P·cos α. Sans frottement ni fil, il reste P∥ : le bloc glisse avec a = g·sin α.",
  piege: "Ne confonds pas sin et cos : l'angle α du plan se retrouve entre le poids et la perpendiculaire au plan, donc P⊥ = P·cos α. À 0°, tout le poids appuie (P⊥ = P) ; plus le plan est raide, plus P∥ grandit et P⊥ diminue.",
  build: function(k, S){
    var D = LABC, X = PLF, C = X.C, c = X.canvas(k, 0.98, 1.5);
    function stop(){ demo.stop(); }
    var a = k.slider("Angle α du plan", 0, 80, 1, 30, "°", function(){ stop(); rearm(); });
    var m = k.slider("Masse m", 1, 10, 0.5, 5, "kg", stop);
    var fil = k.seg("Fil qui retient le bloc", [["tendu", "Fil tendu"], ["coupe", "Fil coupé"]], "tendu", function(v){ stop(); if (v === "coupe") cut(); else rearm(); });
    var demo = D.demo(k, function(){ st.dt = 0; rearm(); });
    var ro = k.readouts(["Poids P = m·g", "P∥ = P·sin α", "P⊥ = P·cos α", "Contrôle : √(P∥² + P⊥²)", "Fil coupé : a = g·sin α"]);
    var dfi = 0, defis = [["la composante P∥ vaut la moitié du poids", "par"], ["la composante P⊥ vaut la moitié du poids", "perp"], ["P∥ et P⊥ sont égales", "egal"]];
    var tgt = k.note("", "");
    k.button("Nouveau défi", function(){ stop(); dfi = (dfi + 1) % defis.length; });
    /* st.ph : "tenu" (fil en place), "glisse", "sol" (arrivé à plat au pied du plan) ; st.s : distance glissée (m) sur une pente de 3 m */
    var st = {T:0, dt:0, ph:"tenu", w:0, s:0, v:0, cutT:9, ft:0, touched:false}, G = {bx:0, by:0, x:0, y:0, smax:1, a:0};
    var LS = 3, SLOW = 1 / 3;
    function rearm(){ st.ph = "tenu"; st.w = 0; st.s = 0; st.v = 0; st.ft = 0; }
    function cut(){ st.ph = "glisse"; st.s = 0; st.v = 0; st.cutT = 0; st.ft = 0; }
    X.drag(c, function(){ return [{x:G.x, y:G.y, r:28, cur:"ns-resize", set:function(p){ a.set(Math.round(D.clamp(Math.atan2(G.by - p.y, Math.max(1, p.x - G.bx)) * 180 / Math.PI, 0, 80))); rearm(); k.redraw(); }}]; }, function(){ demo.stop(); st.touched = true; });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, dark = D.dk(ctx), al = a.value * Math.PI / 180, g = X.g, P = m.value * g, Ppar = P * Math.sin(al), Pper = P * Math.cos(al), cutv = fil.value === "coupe", i;
      c.clear(); D.paper(ctx, W, H);
      /* ---- carte du haut ---- */
      var hh = mob ? 66 : 60; D.card(ctx, 10, 10, W - 20, hh);
      D.T(ctx, st.ph === "sol" && cutv ? "au sol : P = N = " + X.fx(P, 1) + " N" : "P∥ = P·sin α = " + X.fx(Ppar, 1) + " N", 26, 10 + hh * 0.38, {s:mob ? 19 : 23, w:800, a:"left", c:C.P});
      var sub = !cutv ? "fil tendu : T compense P∥ et N compense P⊥" : a.value === 0 ? "plan horizontal : P∥ = 0, rien ne glisse" : st.ph === "sol" ? "le bloc est arrêté au pied du plan : ΣF = 0" : (mob ? "rien ne compense P∥ : a = g·sin α = " : "fil coupé : rien ne compense P∥, a = g·sin α = ") + X.fx(g * Math.sin(al), 2) + " m/s²" + (mob ? "" : " (ralenti ×3)");
      D.T(ctx, sub, 26, 10 + hh * 0.76, {s:12, w:600, a:"left", c:D.MUT});
      if (!mob) D.T(ctx, "m = " + X.fx(m.value, 1) + " kg", W - 26, 10 + hh * 0.38, {s:14, w:800, a:"right", c:D.INK});
      /* ---- géométrie : pied du plan à gauche (place pour le bloc arrivé au sol), sommet en haut à droite ---- */
      var card = !dark, bw = mob ? 76 : 100, bh = mob ? 50 : 64, Lp = mob ? 104 : 136, sc = Lp / P, Lpa = Ppar * sc, Lpe = Pper * sc;
      var top = 10 + hh + (card && mob ? 62 : 16), by = H - (Lp - bh / 2 + 30), bx = bw + 34, Lx0 = W - 22 - bx, Hav = by - top - 26;
      var Hh = Lx0 * Math.tan(al), Lx = Lx0; if (Hh > Hav){ Hh = Hav; Lx = Hav / Math.tan(al); } if (a.value === 0){ Hh = 0; Lx = Lx0; }
      var sl = Math.hypot(Lx, Hh), ux = Lx / sl, uy = -Hh / sl, nx = uy, ny = -ux, pxm = sl / LS, ang = Math.atan2(uy, ux);
      var S0 = Math.max(0.2 * LS, Math.min(0.72 * LS, LS - (bw / 2 + Lpa + 30) / pxm, Hh > 1 ? (by - top - 22 - Math.cos(al) * Lpe - bh) / (Math.sin(al) * pxm) : LS)), sBot = (bw / 2 + 2) / pxm;
      G.bx = bx; G.by = by; G.x = bx + Lx; G.y = by - Hh; G.smax = Math.max(0, S0 - sBot); G.a = g * Math.sin(al);
      /* sol : bande claire sous la ligne hachurée (les flèches peuvent y descendre) */
      ctx.fillStyle = D.lin(ctx, 0, by, 0, H, [[0, "#eef1f5"], [1, "#ffffff"]]); ctx.fillRect(10, by, W - 20, H - by - 10);
      X.ground(ctx, 10, W - 10, by, 0);
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Lx, by); ctx.lineTo(bx + Lx, by - Hh); ctx.closePath();
      ctx.fillStyle = D.lin(ctx, 0, by - Hh, 0, by, [[0, "#eef1f5"], [1, "#d5dce6"]]); ctx.fill(); ctx.strokeStyle = C.wedgeEdge; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
      if (Hh > 22){ ctx.strokeStyle = "#8793a3"; ctx.lineWidth = 1.2; ctx.strokeRect(bx + Lx - 12, by - 12, 12, 12); }
      X.arc(ctx, bx, by, 50, -al, 0, "#b45309", 2.2);
      /* position du bloc : sur la pente, ou posé à plat au pied */
      function onSlope(sp){ var x0 = bx + ux * sp * pxm, y0 = by + uy * sp * pxm; return [x0, y0, x0 + nx * bh / 2, y0 + ny * bh / 2]; }
      var sPos = S0 - Math.min(st.s, G.smax), q = onSlope(sPos), cx0 = q[0], cy0 = q[1], cx = q[2], cy = q[3], bang = ang, flat = 0;
      if (st.ph === "sol"){ flat = D.ease(st.ft / 0.3); var qb = onSlope(sBot), fx = bx - bw / 2 - 8, fy = by - bh / 2;
        cx = D.lerp(qb[2], fx, flat); cy = D.lerp(qb[3], fy, flat); bang = D.lerp(ang, 0, flat); cx0 = D.lerp(qb[0], fx, flat); cy0 = D.lerp(qb[1], by, flat); }
      /* traînée : 5 positions à intervalles de temps égaux, posées sur la pente */
      if (cutv && st.ph !== "tenu" && G.a > 0){ var Tsl = Math.sqrt(2 * G.smax / G.a);
        for (i = 0; i < 5; i++){ var sk = 0.5 * G.a * Math.pow(i * Tsl / 5, 2); if (sk > Math.min(st.s, G.smax) - 0.02) break; var qk = onSlope(S0 - sk); ctx.save(); ctx.globalAlpha = 0.2; X.block(ctx, qk[2], qk[3], bw, bh, ang, "#3f6fc6"); ctx.restore(); } }
      /* fil : du bloc au piton du sommet ; quand on le coupe, petit éclair et deux bouts qui se rétractent */
      var peg = [bx + Lx + nx * 4, by - Hh + ny * 4], bf = [cx + ux * bw / 2, cy + uy * bw / 2];
      ctx.fillStyle = "#5f6b7a"; ctx.beginPath(); ctx.arc(peg[0], peg[1], 4.5, 0, 6.2832); ctx.fill();
      if (st.ph === "tenu") D.line(ctx, [bf, [peg[0] + nx * (bh / 2 - 4) - ux * 2, peg[1] + ny * (bh / 2 - 4) - uy * 2], peg], "#4b5563", 2);
      else if (a.value > 0){ var r = D.clamp(1 - st.cutT / 0.45, 0, 1), L1 = 18 + 30 * r;
        D.line(ctx, [peg, [peg[0] - ux * L1 + nx * (8 + 10 * (1 - r)), peg[1] - uy * L1 + ny * (8 + 10 * (1 - r))]], "#4b5563", 2);
        if (r > 0 && st.ph === "glisse") D.line(ctx, [bf, [bf[0] + ux * 30 * r + nx * 6 * (1 - r), bf[1] + uy * 30 * r + ny * 6 * (1 - r)]], "#4b5563", 2);
        if (st.cutT < 0.35){ var fl = 1 - st.cutT / 0.35, mid = [(peg[0] + bf[0]) / 2 + nx * bh * 0.4, (peg[1] + bf[1]) / 2 + ny * bh * 0.4]; ctx.save(); ctx.globalAlpha = fl; ctx.strokeStyle = "#e8590c"; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.beginPath();
          for (var j = 0; j < 8; j++){ var aa = j * Math.PI / 4, r0 = 6, r1 = 16 + 12 * (1 - fl); ctx.moveTo(mid[0] + Math.cos(aa) * r0, mid[1] + Math.sin(aa) * r0); ctx.lineTo(mid[0] + Math.cos(aa) * r1, mid[1] + Math.sin(aa) * r1); } ctx.stroke(); ctx.restore(); } }
      X.block(ctx, cx, cy, bw, bh, bang, "#3f6fc6");
      /* vecteurs (une seule échelle) */
      var eu = [Math.cos(bang), Math.sin(bang)], en = [Math.sin(bang), -Math.cos(bang)], Pa = flat > 0.5 ? 0 : Lpa, Pe = flat > 0.5 ? Lp : Lpe;
      if (flat > 0.5){
        /* au sol : P (depuis le centre) et N (depuis le contact), même échelle ; lettres sur le côté */
        var Lg = Lp;
        X.force(ctx, cx + 10, cy, cx + 10, cy + Lg, C.P, "", {w:4.4, hs:14});
        X.force(ctx, cx - 10, by, cx - 10, by - Lg, C.N, "", {w:4.4, hs:14});
        D.T(ctx, "P", cx + 26, cy + Lg - 12, {s:17, w:800, c:C.P, a:"left", halo:"#ffffff", hw:4});
        D.T(ctx, "N", cx - 10, by - Lg - 14, {s:17, w:800, c:C.N, halo:"#ffffff", hw:4});
      } else {
        var ex = cx - ux * Lpa, ey = cy - uy * Lpa, qx = cx - nx * Lpe, qy = cy - ny * Lpe, sliding = cutv && st.ph === "glisse" && Lpa > 2;
        D.line(ctx, [[ex, ey], [cx, cy + Lp], [qx, qy]], "rgba(200,55,45,.4)", 1.3, [4, 4]);
        X.force(ctx, cx, cy, qx, qy, "rgba(200,55,45,.7)", "", {w:2.6, hs:11, dash:[7, 4], halo:false});
        if (sliding || cutv) X.force(ctx, cx, cy, ex, ey, C.P, "", {w:3.6, hs:14, dash:[9, 5]});
        else X.force(ctx, cx, cy, ex, ey, "rgba(200,55,45,.75)", "", {w:2.6, hs:11, dash:[7, 4], halo:false});
        X.force(ctx, cx, cy, cx, cy + Lp, C.P, "P", a.value > 55 ? {w:4.4, hs:14, side:-1, perp:16, at:0.72, s:17} : {w:4.4, hs:14, gap:15, s:17});
        var steep = a.value > 55; if (Lpa > bw / 2 + 10) D.T(ctx, "P∥", ex - ux * (steep ? 6 : 18) + nx * (steep ? 26 : 10), ey - uy * (steep ? 6 : 18) + ny * (steep ? 26 : 10), {s:cutv ? 18 : 15, w:800, c:C.P, halo:"#ffffff", hw:4});
        if (Lpe > bh / 2 + 22) X.label(ctx, cx, cy, qx, qy, C.P, "P⊥", 0.9, a.value < 24 ? -1 : 1, 17, 14);
        X.force(ctx, cx0, cy0, cx0 + nx * Lpe, cy0 + ny * Lpe, C.N, Lpe > bh * 0.7 ? "N" : "", {w:4.4, hs:14, gap:14, s:17});
        if (!cutv && Lpa > 2) X.force(ctx, cx + ux * bw / 2, cy + uy * bw / 2, cx + ux * (bw / 2 + Lpa), cy + uy * (bw / 2 + Lpa), C.F, "T", {w:4.2, hs:13, side:-1, perp:6, s:17});
      }
      /* étiquette α = … sous le sol, là où aucune flèche ne passe */
      var alab = "α = " + X.fx(a.value, 0) + "°", atw = D.tw(ctx, alab, 15, 800), segsA = [[cx, cy, cx, cy + Lp + 18]];
      if (flat <= 0.5) segsA.push([cx, cy, cx - nx * Lpe, cy - ny * Lpe], [cx, cy, cx - ux * Lpa, cy - uy * Lpa], [cx - ux * Lpa, cy - uy * Lpa, cx, cy + Lp], [cx - nx * Lpe, cy - ny * Lpe, cx, cy + Lp]);
      else segsA.push([cx + 10, cy, cx + 10, cy + Lp], [cx + 20, cy + Lp - 22, cx + 44, cy + Lp - 2]);
      var aly = by + 26, alx = null; for (var yb = by + 26; yb < H - 14 && alx == null; yb += 22){ alx = X.freeX(segsA, [], yb - 11, yb + 11, bx + 10, atw, 16, W - 16, 10); aly = yb; }
      if (alx != null) D.T(ctx, alab, alx, aly, {s:15, w:800, c:"#b45309", halo:"#ffffff", a:"left"});
      ctx.fillStyle = D.INK; ctx.beginPath(); ctx.arc(cx, cy, 3.4, 0, 6.2832); ctx.fill();
      if (!demo.on && !st.touched) X.grip(ctx, G.x, G.y, "#b45309", st.T);
      /* ---- carte de la décomposition (retirée en studio) ---- */
      var rows = [["P = m·g", X.fx(P, 1) + " N"], ["P∥ = P·sin α", X.fx(Ppar, 1) + " N"], ["P⊥ = P·cos α", X.fx(Pper, 1) + " N"], [cutv ? "N = P⊥" : "T = P∥ · N = P⊥", ""]];
      /* carte « décomposition » (ordinateur) : coin haut gauche ou haut droit, celui qu'aucune flèche ni le bloc ne traverse */
      function pickCard(kw, kh){
        var segsC = [[cx0, cy0, cx0 + nx * Lpe, cy0 + ny * Lpe - 22], [cx - bw * 0.7, cy - bh * 0.7, cx + bw * 0.7, cy + bh * 0.7], [cx + bw * 0.7, cy - bh * 0.7, cx - bw * 0.7, cy + bh * 0.7], [bx + Lx - 30, by - Hh - 20, bx + Lx + 10, by - Hh + 10]];
        if (!cutv) segsC.push([cx, cy, cx + ux * (bw / 2 + Lpa + 20), cy + uy * (bw / 2 + Lpa + 20) - 20]);
        function hit(x){ var b = [x, top, x + kw, top + kh]; return segsC.some(function(q){ var x0 = q[0], y0 = q[1], x1 = q[2], y1 = q[3], t0 = 0, t1 = 1, dx = x1 - x0, dy = y1 - y0, pp = [-dx, dx, -dy, dy], qq = [x0 - b[0], b[2] - x0, y0 - b[1], b[3] - y0];
          for (var i = 0; i < 4; i++){ if (pp[i] === 0){ if (qq[i] < 0) return false; } else { var t = qq[i] / pp[i]; if (pp[i] < 0){ if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; } } } return true; }); }
        var L = 12, Rr = W - kw - 12, pref = G.card === "R" ? [Rr, L] : [L, Rr];
        for (var i = 0; i < 2; i++) if (!hit(pref[i])){ G.card = pref[i] === L ? "L" : "R"; return pref[i]; }
        return null;
      }
      if (card && mob){ var kx = 10, ky = 10 + hh + 8, kw = W - 20, kh = 40; D.card(ctx, kx, ky, kw, kh, {fill:"rgba(255,255,255,.94)"});
        [["P = ", P], ["P∥ = ", Ppar], ["P⊥ = ", Pper]].forEach(function(r, i){ var x = kx + 10 + i * (kw - 20) / 3; D.T(ctx, r[0] + X.fx(r[1], 1) + " N", x, ky + kh / 2, {s:12, w:800, a:"left", c:i ? C.P : D.INK}); }); }
      else if (card && pickCard(160, 124) != null){ var kw2 = 160, ky2 = top, kx2 = pickCard(kw2, 124); D.card(ctx, kx2, ky2, kw2, 124, {fill:"rgba(255,255,255,.94)"});
        D.T(ctx, "décomposition de P", kx2 + 10, ky2 + 15, {s:11, w:800, a:"left", c:D.MUT});
        rows.forEach(function(r, i){ var y = ky2 + 37 + i * 22; D.T(ctx, r[0], kx2 + 10, y, {s:i === 3 ? 11 : 12, w:800, a:"left", c:i === 3 ? C.N : C.P}); if (r[1]) D.T(ctx, r[1], kx2 + kw2 - 10, y, {s:12, w:800, a:"right", c:D.INK}); }); }
      /* lectures */
      ro.set(0, X.fx(P, 1) + " N"); ro.set(1, X.fx(Ppar, 1) + " N"); ro.set(2, X.fx(Pper, 1) + " N"); ro.set(3, X.fx(Math.hypot(Ppar, Pper), 1) + " N"); ro.set(4, X.fx(g * Math.sin(al), 2) + " m/s²");
      var d = defis[dfi], ok = d[1] === "par" ? Math.abs(Math.sin(al) - 0.5) < 0.01 : d[1] === "perp" ? Math.abs(Math.cos(al) - 0.5) < 0.01 : Math.abs(Math.sin(al) - Math.cos(al)) < 0.015;
      tgt.set("<b>Défi " + (dfi + 1) + "/3.</b> Règle l'angle pour que " + d[0] + ". " + (ok ? "Réussi : α = " + X.fx(a.value, 0) + " °. Retrouve-le par le calcul avec sin α ou cos α." : "Pas encore."), ok ? "ok" : "");
    }
    k.draw(render);
    var ANG = [30, 50, 20, 40, 60];
    var lp = k.loop(function(dt){
      st.T += dt; st.cutT += dt;
      if (demo.on){
        st.dt += dt; var cyc = Math.floor(st.dt / 8), t = st.dt % 8, tg = ANG[cyc % ANG.length], pv = ANG[(cyc + ANG.length - 1) % ANG.length];
        if (t < 1.6){ a.set(Math.round(D.lerp(pv, tg, D.ease(t / 1.6)))); if (fil.value !== "tendu") fil.set("tendu"); if (st.ph !== "tenu") rearm(); }
        else if (t >= 3.4 && fil.value !== "coupe"){ fil.set("coupe"); cut(); }
      }
      if (fil.value === "tendu"){ if (st.ph !== "tenu") rearm(); }
      else if (a.value > 0){
        if (st.ph === "tenu"){ st.w += dt; if (st.w > 0.6) cut(); }
        else if (st.ph === "glisse"){ var h = dt * SLOW; st.v += G.a * h; st.s += st.v * h; if (st.s >= G.smax){ st.s = G.smax; st.ph = "sol"; st.ft = 0; } }
        else { st.ft += dt; if (!demo.on && st.ft > 1.6) rearm(); }
      }
      render();
    });
    lp.play();
  }
});

/* <v8 p5-c01-remorqueurs> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : le cargo et ses deux remorqueurs sur un carré de mer que l'on tourne ; dessous, les deux forces mises bout à bout */
var Q = D.Q, H = 620, RD = Math.PI / 180, CF = "#d9650f", CR = "#c8372d", CV = "#0f7a5c";
SFA.sim({
  id: "p5-c01-remorqueurs", ch: "c01", tag: "Application",
  titre: "Deux remorqueurs tirent un cargo",
  resume: "Deux forces de 70 kN ne donnent 140 kN que si les câbles sont parallèles : l'angle décide de la traction utile.",
  but: "Attrape un remorqueur pour changer l'angle de son câble, règle sa force, et glisse ailleurs pour tourner la maquette. Regarde la résultante (le vecteur R) : vers l'avant, elle fait avancer le cargo ; de côté, elle le fait dériver.",
  aRetenir: "On additionne des forces comme des vecteurs, pas comme des nombres. Seule la part de chaque force dans le sens du déplacement, F·cos θ, fait avancer le cargo ; les parts latérales F·sin θ se compensent, ou le font dériver.",
  piege: "Deux remorqueurs de 70 kN ne donnent pas 140 kN de traction, sauf si les câbles sont parallèles : pour deux forces égales à ±θ de l'axe, R = 2·F·cos θ. À 60°, deux remorqueurs ne valent plus qu'un seul.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27, tour = 0, T0 = 0, G = {}, mem = {}, tug = 0, orb = Q.orbite(c), fx = 0, fy = 0;
    var f1 = k.slider("Force du remorqueur 1", 0, 100, 5, 70, "kN", stop), t1 = k.slider("Angle du câble 1 (à gauche de l'axe)", 0, 80, 1, 30, "°", stop), f2 = k.slider("Force du remorqueur 2", 0, 100, 5, 70, "kN", stop), t2 = k.slider("Angle du câble 2 (à droite de l'axe)", 0, 80, 1, 30, "°", stop), cp = k.toggle("Montrer la part latérale", true);
    var demo = D.demo(k, function(){ f1.set(70); f2.set(70); orb.remet(); tour = 0; drive(0); }), ro = k.readouts(["Vers l'avant", "De côté", "Résultante R", "F₁ + F₂", "Part utile"]), nt = D.note(k), th = 30;
    function stop(){ demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* les câbles se rouvrent sous la question, au début de la boucle */
    function drive(t){ th = tour && t < 1 ? 30 * D.ease(D.u(t, 0, 0.9)) : va(t, [[8.2, 30], [10.3, 60], [15.2, 60], [17.4, 10], [21.4, 10], [22.2, 0]]); t1.set(Math.round(th)); t2.set(Math.round(th)); }
    function forces(){ var on = demo.on, a1 = (on ? th : +t1.value) * RD, a2 = (on ? th : +t2.value) * RD, A1 = t1.value * RD, A2 = t2.value * RD, F1 = +f1.value, F2 = +f2.value, r = {a1: a1, a2: a2, F1: F1, F2: F2, x: F1 * Math.cos(A1) + F2 * Math.cos(A2), y: F1 * Math.sin(A1) - F2 * Math.sin(A2), l1: F1 * Math.sin(A1), l2: F2 * Math.sin(A2)}; if (Math.abs(r.y) < 0.05) r.y = 0; r.n = Math.hypot(r.x, r.y); r.s = F1 + F2; return r; }
    /* question de départ en grand, sur deux lignes */
    function question(ctx, W, L){ D.raw(ctx, function(){ var s = W < 420 ? 29 : 33, f = function(){ ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; return Math.max(ctx.measureText(L[0]).width, ctx.measureText(L[1]).width); }; ctx.save(); while (f() > W - 32) s -= 0.5; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = D.dk(ctx) ? "#ffffff" : "#10305c"; ctx.fillText(L[0], W / 2, 28); ctx.fillText(L[1], W / 2, 63); ctx.restore(); }); }
    var TI = [[0, ["Deux remorqueurs :", "70 + 70 = 140 kN ?"]],
      [3.4, [["À 30° : "], ["121 kN", CR], [", pas 140"]], ["chaque câble tire aussi de côté, pour rien"]],
      [8.2, "On écarte les câbles"],
      [10.3, [["À 60° : "], ["70 kN", CR], [" seulement"]], ["deux remorqueurs n'en valent plus qu'un seul", "deux remorqueurs en valent un seul"]],
      [15.2, "On resserre les câbles"],
      [17.4, [["À 10° : "], ["138 kN", CR], [" sur 140"]], ["presque toute la force est utile"]],
      [21.4, [["Oui, si les câbles sont "], ["parallèles", CV]], ["plus l'angle est grand, plus on perd de force"]]];
    /* PB = position des deux bittes d'amarrage, écartées de 2·DB : à 0°, les remorqueurs sont côte à côte, avec de l'eau entre eux */
    var A0 = -1.38, A1 = 1.12, B1 = 1.04, PR = 0.18, PB = -0.22, LC = 0.60, DB = 0.25, EX = [[A0, -B1, 0], [A1, -B1, 0], [A1, B1, -0.3], [A0, B1, -0.3], [-1.2, 0, 0.6]], SF = 0.0052;
    c.pointer(function(type, q){ var p = V.pt(q), h = 0, bd = 36; (G.t || []).forEach(function(z, i){ var d = Math.hypot(p.x - z[0], p.y - z[1]); if (d < bd){ bd = d; h = i + 1; } });
      if (orb.geste(type, p, h || p.y > G.yc)) return; if (type === "move"){ c.cv.style.cursor = h ? "grab" : p.y < G.yc ? "move" : "default"; return; } if (type === "down" && h){ tug = h; stop(); }
      if (type === "drag" && tug && G.Y){ var z = G.Y.inv(p.x, p.y, 0.08), s = tug === 1 ? -1 : 1, a = Math.atan2(Math.max(0, s * z[1] - DB), Math.max(1e-3, z[0] - PB)) / RD; (tug === 1 ? t1 : t2).set(D.clamp(Math.round(a), 0, 80)); } if (type === "up") tug = 0; });
    /* solide droit de contour quelconque (convexe), tourné de ang autour de (x, y) */
    function prisme(ctx, Y, L, x, y, ang, z, h, col, haut){ var ca = Math.cos(ang), sa = Math.sin(ang), P = L.map(function(p){ return [x + p[0] * ca - p[1] * sa, y + p[0] * sa + p[1] * ca]; }), i, p, q; for (i = 0; i < P.length; i++){ p = P[i]; q = P[(i + 1) % P.length]; var nx = q[1] - p[1], ny = p[0] - q[0], n = Math.hypot(nx, ny) || 1; if (Y.prof(nx, ny) > 0) Y.poly(ctx, [[p[0], p[1], z], [q[0], q[1], z], [q[0], q[1], z + h], [p[0], p[1], z + h]], D.shade(col, -0.10 - 0.20 * Math.max(0, nx / n) + 0.06 * Math.max(0, ny / n))); } if (haut) Y.poly(ctx, P.map(function(p){ return [p[0], p[1], z + h]; }), haut); }
    function coque(l, b){ return [[-0.5, -0.46], [0.24, -0.5], [0.40, -0.34], [0.5, 0], [0.40, 0.34], [0.24, 0.5], [-0.5, 0.46]].map(function(p){ return [p[0] * l, p[1] * b]; }); }
    function rect(a0, a1, b0, b1){ return [[a0, b0], [a1, b0], [a1, b1], [a0, b1]]; }
    var CC = ["#2f7fd1", "#e07a1f", "#2f9468", "#c0476f", "#e9b93a", "#5b6fc4", "#3aa0b0"];
    function cargo(x, Y){ var l = 1.5, xc = PR - l / 2, r, i, j; prisme(x, Y, coque(l, 0.57), xc, 0, 0, 0, 0.06, "#a9302a"); prisme(x, Y, coque(l, 0.57), xc, 0, 0, 0.06, 0.12, "#2b4468", "#7d8a9b"); prisme(x, Y, coque(l * 0.97, 0.53), xc, 0, 0, 0.181, 0.001, "#7d8a9b", "#a5b0be");
      var L = []; for (r = 0; r < 5; r++) for (i = 0; i < 3; i++) (function(r, i){ L.push([-0.96 + r * 0.155, -0.11 + i * 0.11, function(){ for (j = 0; j < (r === 4 ? 1 : 2); j++) Y.boite(x, -1.03 + r * 0.155, -0.16 + i * 0.11, 0.185 + j * 0.09, 0.142, 0.10, 0.085, CC[(r * 3 + i * 5 + j * 2) % 7]); }]); })(r, i);
      L.push([-1.17, 0, function(){ Y.boite(x, -1.27, -0.17, 0.18, 0.17, 0.34, 0.33, "#eef2f6"); [0.24, 0.32].forEach(function(z){ for (i = 0; i < 5; i++) Y.poly(x, [[-1.10, -0.14 + i * 0.06, z], [-1.10, -0.11 + i * 0.06, z], [-1.10, -0.11 + i * 0.06, z + 0.04], [-1.10, -0.14 + i * 0.06, z + 0.04]], "#3b5f8c"); }); Y.boite(x, -1.265, -0.18, 0.43, 0.17, 0.36, 0.05, "#26446b"); Y.boite(x, -1.27, -0.17, 0.48, 0.17, 0.34, 0.03, "#eef2f6"); Y.cyl(x, -1.20, 0.05, 0.51, 0.035, 0.11, "#c8372d", {haut: "#2b3442"}); }]); Y.trie(x, L);
      [-DB, DB].forEach(function(b){ Y.cyl(x, PB, b, 0.18, 0.016, 0.04, "#3a4656"); }); }
    function remorqueur(x, Y, a, b, ang, col, F, s){ var ca = Math.cos(ang), sa = Math.sin(ang), f = function(u, w){ return [a + u * ca - w * sa, b + u * sa + w * ca]; }, i, p;
      if (F > 0) for (i = 0; i < 7; i++){ var u = (T0 * 0.9 + i / 7 + s * 0.3) % 1; p = f(-0.20 - u * 0.24, Math.sin(i * 2.4) * 0.045 * (1 + u)); Y.disque(x, p[0], p[1], 0.002, (0.022 + 0.045 * u) * (0.5 + F / 140), "#ffffff", 0.75 * (1 - u)); }
      prisme(x, Y, coque(0.44, 0.20), a, b, ang, 0, 0.035, "#20262f"); prisme(x, Y, coque(0.44, 0.20), a, b, ang, 0.035, 0.065, col, "#c9a87a"); prisme(x, Y, rect(-0.05, 0.10, -0.06, 0.06), a, b, ang, 0.10, 0.10, "#f2f5f8", "#ffffff"); prisme(x, Y, rect(-0.045, 0.105, -0.063, 0.063), a, b, ang, 0.145, 0.035, "#33516f"); prisme(x, Y, rect(-0.05, 0.10, -0.06, 0.06), a, b, ang, 0.18, 0.018, "#f2f5f8", "#ffffff"); p = f(-0.085, 0); Y.cyl(x, p[0], p[1], 0.10, 0.024, 0.12, col, {haut: "#2b3442"}); }
    function mer(x, Y, r, dk){ var i, a, b, P0 = [[A0, -B1], [A1, -B1], [A1, B1], [A0, B1]]; x.save(); x.beginPath(); P0.forEach(function(p, j){ var q = Y.I(p[0], p[1], 0); x[j ? "lineTo" : "moveTo"](q[0], q[1]); }); x.clip(); x.lineCap = "round"; x.lineJoin = "round"; var la = A1 - A0 + 0.3, lb = 2 * B1 + 0.3;
      for (i = 0; i < 64; i++){ a = (((i * 0.6180 * la - fx) % la) + la) % la + A0 - 0.15; b = (((i * 0.4142 * 3.1 * lb - fy) % lb) + lb) % lb - B1 - 0.15; var z = 0.05 + 0.022 * Math.sin(T0 * 2 + i), p = Y.I(a - 0.02, b - z, 0), q = Y.I(a + 0.02, b, 0), s = Y.I(a - 0.02, b + z, 0); x.strokeStyle = dk ? "rgba(160,205,240,.45)" : "rgba(255,255,255,.80)"; x.lineWidth = Math.max(1.1, Y.S * 0.013); x.beginPath(); x.moveTo(p[0], p[1]); x.quadraticCurveTo(q[0], q[1], s[0], s[1]); x.stroke(); }
      /* sillage du cargo : deux moustaches d'écume à l'étrave, remous à la poupe */
      var v = D.clamp(r.x / 120, 0, 1.3); if (v > 0.03) [-1, 1].forEach(function(g){ x.strokeStyle = "rgba(255,255,255," + 0.75 * Math.min(1, v + 0.2) + ")"; x.lineWidth = Y.S * 0.028; x.beginPath(); for (var j = 0; j <= 16; j++){ var u = j / 16, w = Y.I(PR + 0.02 - u * 1.5, g * (0.03 + 0.20 * Math.min(1, u * 3.4) + u * 0.16 * v) + 0.008 * Math.sin(u * 30 + T0 * 9), 0); x[j ? "lineTo" : "moveTo"](w[0], w[1]); } x.stroke(); }); x.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), r = forces(), pu = r.s > 0 ? r.x / r.s * 100 : 0, qu = on && t < 3.4, u1 = 1, u2 = 1, dr = Math.abs(r.y) > 2, yc = G.yc = mob ? 376 : 418, n1 = function(v){ return D.nz(v, 1); };
      Q.fond(ctx, c.W, c.H);
      if (on && !h[0]) question(ctx, W, h[1]); else if (on) Q.head(ctx, W, h[1], h[2], 0.4 + 0.6 * D.u(t, h[0], h[0] + 0.25)); else if (r.s === 0) Q.head(ctx, W, "Aucune force : rien ne bouge", ["augmente la force d'un remorqueur"]); else if (dr) Q.head(ctx, W, [["Il dérive vers le "], ["remorqueur " + (r.y > 0 ? "1" : "2"), CR]], [D.fx(Math.abs(r.y), 0) + " kN de côté, " + D.fx(r.x, 0) + " kN vers l'avant"]); else Q.head(ctx, W, [["Vers l'avant : "], [D.fx(r.x, 0) + " kN", CR]], ["sur " + D.fx(r.s, 0) + " kN fournis : " + D.fx(pu, 0) + " % utiles"]);
      var SS = (W - 10) / 4.00, Y = G.Y = Q.cadre(SS, W * 0.5 + 0.113 * SS, (mob ? 224 : 246) + 0.06 * SS, dk, orb, EX, W, 84, yc - 8), cr = dk ? "#ff8a80" : CR, cf = dk ? "#ffb070" : CF;
      var pos = [[r.a1, -1, r.F1, "#2f7fd1"], [r.a2, 1, r.F2, "#1f9d7a"]].map(function(z){ var cs = Math.cos(z[0]), sn = Math.sin(z[0]) * z[1]; return {a: PB + LC * cs, b: z[1] * DB + LC * sn, c: cs, s: sn, g: z[1], F: z[2], ang: z[0] * z[1], col: z[3]}; });
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "m" + Y.S.toFixed(2), function(x){ Y.socle(x, A0, A1, -B1, B1, {sol: dk ? "#2f7fae" : "#5fb0dc", ep: 0.20, tranche: dk ? ["#4d8ab3", "#16456b", "#1f5a86"] : ["#bfe3f5", "#2a78ad", "#3b91c8"]}); });
        mer(ctx, Y, r, dk); var z0 = Y.I(PR + 0.04, 0, 0), z1 = Y.I(A1, 0, 0); D.line(ctx, [z0, z1], "rgba(255,255,255,.9)", 1.6, [5, 5]);
        Y.trie(ctx, [[-0.55, 0, function(){ Y.poly(ctx, coque(1.56, 0.65).map(function(p){ return [p[0] + PR - 0.75 + 0.05, p[1] + 0.05, 0]; }), "rgba(8,40,70,.28)"); cargo(ctx, Y); }]].concat(pos.map(function(p){ return [p.a, p.b, function(){ Y.poly(ctx, coque(0.46, 0.22).map(function(q){ return [p.a + 0.03 + q[0] * Math.cos(p.ang) - q[1] * Math.sin(p.ang), p.b + 0.03 + q[0] * Math.sin(p.ang) + q[1] * Math.cos(p.ang), 0]; }), "rgba(8,40,70,.28)"); remorqueur(ctx, Y, p.a, p.b, p.ang, p.col, p.F, p.g); }]; })));
        pos.forEach(function(p){ Y.tige(ctx, [PB, p.g * DB, 0.21], [p.a - 0.14 * p.c, p.b - 0.14 * p.s, 0.14], 0.013, dk ? "#d6e2ef" : "#4a3b28"); });
        /* forces, à la même échelle */
        pos.forEach(function(p){ if (p.F > 0) Y.fleche(ctx, [PB, p.g * DB, 0.22], [PB + p.F * SF * p.c, p.g * DB + p.F * SF * p.s, 0.20], mob ? 3.6 : 5, cf); });
        /* la résultante part de l'étrave, au ras de l'eau : elle passe entre les deux remorqueurs */
        if (r.n > 1 && !qu) Y.fleche(ctx, [PR + 0.03, 0, 0.01], [PR + 0.03 + r.x * SF, -r.y * SF, 0.01], mob ? 5 : 7, cr);
      });
      G.t = pos.map(function(p){ return Y.I(p.a, p.b, 0.10); }); if (!on) G.t.forEach(function(p, i){ D.appel(ctx, p[0], p[1], mob ? 17 : 24, pos[i].col, T0); });
      if (r.n > 20 && !qu){ var e0 = Y.I(PR + 0.03, 0, 0.01), e = Y.I(PR + 0.03 + r.x * SF, -r.y * SF, 0.01), eL = Math.hypot(e[0] - e0[0], e[1] - e0[1]) || 1, eg = mob ? 21 : 26; e = [e[0] + (e[0] - e0[0]) / eL * eg, e[1] + (e[1] - e0[1]) / eL * eg]; var rs = mob ? 17 : 20, rw = D.M.w(ctx, "*R*", rs) + 14; D.raw(ctx, function(){ D.rr(ctx, e[0] - rw / 2, e[1] - rs * 0.78, rw, rs * 1.5, 7); ctx.fillStyle = dk ? "#1b2c47" : "#ffffff"; ctx.fill(); }); D.M.nomvec(ctx, "R", "", e[0], e[1] + rs * 0.10, rs, CR, "center"); }
      pos.forEach(function(p, i){ var q = G.t[i], dy = i ? (mob ? 31 : 42) : -(mob ? 35 : 46); Q.tag(ctx, q[0] + (i ? -6 : 6), q[1] + dy, [[D.fx(p.F, 0) + " kN à " + D.fx(i ? t2.value : t1.value, 0) + "°", CF, 14]], q[0], q[1] + (i ? 8 : -12), W); });
      if (!SFA.studio) orb.conseil(ctx, 92, yc - 18, T0);
      /* carte : les forces bout à bout, vues de dessus */
      var x0 = 14, w0 = W - 28, yb = H - 52, hh = yb - yc - 44; Q.carte(ctx, x0, yc, w0, H - yc - 14); var mn = Math.min(0, r.y), mx = Math.max(r.l1, 0), mk = r.s > 150 ? 200 : 150, sc = Math.min((w0 - 48) / mk, hh / Math.max(61, mx - mn)), ox = x0 + 24, oy = yb + mn * sc, i;
      var PX = function(v){ return ox + v * sc; }, P1 = [PX(r.F1 * Math.cos(t1.value * RD)), oy - r.l1 * sc], P2 = [PX(r.x), oy - r.y * sc];
      D.line(ctx, [[PX(0), yb + 7], [PX(mk), yb + 7]], D.MUT, 1.3); for (i = 0; i <= mk; i += 50){ D.line(ctx, [[PX(i), yb + 4], [PX(i), yb + 10]], D.MUT, 1.3); D.T(ctx, i + (i === mk ? " kN" : ""), PX(i), yb + 21, {s: 13, w: 700, c: D.MUT}); }
      if (r.F1 > 0 && r.F2 > 0){ var yf = r.y * sc > 24 && r.y * sc < 78 ? P2[1] - 18 : yb - 51; D.line(ctx, [[PX(r.s), yb + 7], [PX(r.s), yf + 11]], CV, 2, [5, 4]); D.T(ctx, "F₁ + F₂ = " + D.fx(r.s, 0), Math.min(PX(r.s), x0 + w0 - 60), yf, {s: 14, w: 800, c: CV}); }
      if (cp.value && r.l1 > 3 && !qu){ D.line(ctx, [[P1[0], oy], P1], D.MUT, 1.5, [4, 4]); D.T(ctx, D.fx(r.l1, 0) + " kN de côté", Math.max(P1[0], x0 + 62), P1[1] - 12, {s: 13.5, w: 700, c: D.MUT}); }
      if (r.F1 > 0 && u1 > 0) D.arrow(ctx, PX(0), oy, D.lerp(PX(0), P1[0], u1), D.lerp(oy, P1[1], u1), CF, 4, 12); if (r.F2 > 0 && u2 > 0) D.arrow(ctx, P1[0], P1[1], D.lerp(P1[0], P2[0], u2), D.lerp(P1[1], P2[1], u2), CF, 4, 12); if (r.n > 1 && !qu) D.arrow(ctx, PX(0), oy, P2[0], P2[1], CR, 5.5, 15);
      var cu = pu > 99.5 ? CV : CR; if (!qu){ if (mob){ D.T(ctx, D.fx(pu, 0) + " %", x0 + w0 - 16, yc + 24, {s: 22, w: 900, c: cu, a: "right"}); D.T(ctx, "utile", x0 + w0 - 16, yc + 45, {s: 14, w: 700, c: D.MUT, a: "right"}); } else { var ux = x0 + w0 - 24, uy = r.s > 150 ? yc + 28 : yc + 48; D.T(ctx, D.fx(pu, 0) + " %", ux, uy, {s: r.s > 150 ? 26 : 36, w: 900, c: cu, a: "right"}); D.T(ctx, "de force utile", ux, uy + (r.s > 150 ? 22 : 30), {s: 15, w: 700, c: D.MUT, a: "right"}); } }
      V.end();
      ro.set(0, qu ? "?" : n1(r.x) + " kN"); ro.set(1, qu ? "?" : n1(Math.abs(r.y)) + " kN" + (r.y > 0.05 ? " vers 1" : r.y < -0.05 ? " vers 2" : "")); ro.set(2, qu ? "?" : n1(r.n) + " kN"); ro.set(3, D.fx(r.s, 0) + " kN"); ro.set(4, qu ? "?" : r.s > 0 ? D.fx(pu, 0) + " %" : "–");
      nt(qu ? "Chaque remorqueur tire avec 70 kN le long de son câble. Mises bout à bout, que donnent les deux forces ?" : r.s === 0 ? "Les deux remorqueurs sont à l'arrêt." : dr ? "Les parts latérales ne se compensent pas : il reste " + n1(Math.abs(r.y)) + " kN vers le remorqueur " + (r.y > 0 ? "1" : "2") + ". Change une force ou un angle pour que F₁·sin θ₁ = F₂·sin θ₂." : "Vers l'avant : F₁·cos θ₁ + F₂·cos θ₂ = " + r.F1 + " × cos " + t1.value + "° + " + r.F2 + " × cos " + t2.value + "°" + D.sg(r.x, 1) + n1(r.x) + " kN. De côté, les deux câbles se compensent.", dr ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(), r = forces(); T0 += dt; fx += r.x * 0.0026 * dt; fy -= r.y * 0.0026 * dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour++; } drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c01-remorqueurs> */

/* <v8 p5-c01-cables> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la lanterne, les deux tensions à l'échelle, T = P/(2 sin α) qui vit et la courbe T(α) avec la limite du câble */
var M = D.M, H = 620, RD = Math.PI / 180;
SFA.sim({
  id: "p5-c01-cables", ch: "c01", tag: "Pour aller plus loin",
  titre: "Pourquoi un câble ne peut jamais être tendu à l'horizontale",
  resume: "Une lanterne au milieu d'un câble : plus on tend le câble, plus la tension monte, jusqu'à la rupture.",
  but: "Glisse la lanterne vers le haut, écarte le poteau de droite ou déplace le point sur la courbe : l'angle α diminue et la tension T grimpe. Change ensuite la masse de la lanterne et la résistance du câble.",
  aRetenir: "À l'équilibre, les deux tensions et le poids se compensent : 2·T·sin α = P = m·g, donc T = P / (2·sin α). Quand α tend vers 0, sin α tend vers 0 et T devient immense : un câble chargé en son milieu ne peut pas être parfaitement horizontal.",
  piege: "La tension n'est pas égale à la moitié du poids : elle ne vaudrait P/2 que si les deux moitiés étaient verticales (α = 90°). À 30°, chaque moitié tire déjà autant que le poids entier.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 26.5, T0 = 0, g = P5.g, G = {}, drag = null, off = [0, 0], brk = null;
    var al = k.slider("Angle α de chaque moitié avec l'horizontale", 2, 80, 0.5, 25, "°", stop), m = k.slider("Masse de la lanterne", 2, 60, 1, 20, "kg", stop), lim = k.slider("Tension maximale du câble", 0.2, 3, 0.1, 1, "kN", stop);
    k.button("Remplacer le câble (α = 30°)", function(){ stop(); al.set(30); A = 30; brk = null; }, true);
    var demo = D.demo(k, function(){ m.set(20); lim.set(1); drive(0); }), ro = k.readouts(["Poids P = m·g", "Tension T dans chaque moitié", "Part verticale T·sin α", "Part horizontale T·cos α", "Angle minimal permis"]), nt = D.note(k), A = 25;
    function stop(){ demo.stop(); A = +al.value; if (val().cas){ if (brk === null) brk = 0; } else brk = null; }
    function val(){ var a = demo.on ? Math.round(A * 2) / 2 : A, P = m.value * g, T = P / (2 * Math.sin(a * RD)), Tm = lim.value * 1000, r = P / (2 * Tm); return {P: P, T: T, Tm: Tm, cas: T > Tm + 1e-6, mn: r <= 1 ? Math.asin(r) / RD : null}; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ A = t < 20.6 ? va(t, [[0, 44], [3, 30], [7.6, 30], [10, 10], [14.2, 10], [16, 5.5]]) : va(t, [[20.6, 25], [23, 10], [25.6, 10], [26.5, 44]]); brk = t >= 16 && t < 20.6 ? t - 16 : null; al.set(Math.round(A * 2) / 2); }
    var TI = [[0, "Un câble horizontal, c'est possible ?"],
      [3.4, [["À 30° : "], ["196 N", "OR"], [" de tension"]], ["chaque moitié tire autant que le poids de la lanterne", "autant que le poids de la lanterne"]],
      [7.6, "On tend le câble"],
      [10.1, [["À 10° : "], ["565 N", "OR"]], ["presque trois fois le poids de la lanterne"]],
      [14.2, "On tend encore"],
      [16, [["À 5,5° : "], ["1 024 N, il casse", "RO"]], ["ce câble supporte 1 000 N au plus"]],
      [20.6, "Non, jamais à l'horizontale", ["à 0°, il faudrait une tension infinie"]]];
    /* ---- gestes : lanterne, poteau de droite, point de la courbe ---- */
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 38; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ drag = best[0]; off = [best[1] - p.x, best[2] - p.y]; stop(); }
      if (drag && type === "drag"){ var n = A, x = p.x + off[0], y = p.y + off[1]; if (drag === "l") n = G.sag(y - G.top - G.dl); if (drag === "p") n = Math.acos(D.clamp((x - G.mx) / G.L0, 0, 1)) / RD; if (drag === "g") n = G.A.ix(x);
        al.set(D.clamp(Math.round(n * 2) / 2, 2, 80)); stop(); }
      if (type === "up") drag = null; });
    /* ---- dessins au trait ---- */
    function lanterne(ctx, x, y, s, rot, lit){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineJoin = "round"; ctx.lineCap = "round"; var en = M.col(ctx, "EN"), n = D.dk(ctx), p = function(L, f){ ctx.beginPath(); L.forEach(function(q, i){ ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = en; ctx.lineWidth = 1.6; ctx.stroke(); };
        if (lit){ ctx.strokeStyle = M.col(ctx, "CL"); ctx.lineWidth = 1.5; for (var i = 0; i < 8; i++){ var a = (i < 4 ? -32 + i * 21.5 : 147 + (i - 4) * 21.5) * RD; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 25, 30 + Math.sin(a) * 27); ctx.lineTo(Math.cos(a) * 32, 30 + Math.sin(a) * 34); ctx.stroke(); } }
        ctx.strokeStyle = en; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(0, 4, 4, 0, 6.2832); ctx.stroke(); var fd = n ? "#101a2b" : "#ffffff", gr = n ? "#3a475c" : "#dfe4ea";
        p([[-5, 9], [5, 9], [16, 20], [-16, 20]], gr); p([[-13, 20], [13, 20], [9.5, 46], [-9.5, 46]], lit ? (n ? "#4a3d1c" : "#fff3cf") : fd); p([[-11, 46], [11, 46], [8, 51], [-8, 51]], gr); ctx.restore(); }); }
    function poteau(ctx, x, top, sol){ var w = 4; M.line(ctx, [[x - w, sol], [x - w, top - 8], [x + w, top - 8], [x + w, sol]], "EN", 1.6); M.line(ctx, [[x - 11, sol - 6], [x + 11, sol - 6]], "EN", 1.6); M.line(ctx, [[x - 11, sol], [x - 11, sol - 6]], "EN", 1.6); M.line(ctx, [[x + 11, sol], [x + 11, sol - 6]], "EN", 1.6); M.pt(ctx, x, top, "EN", 3.4); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, v = val(), cas = on ? brk !== null : v.cas, fin = on && t >= 20.6, trop = v.mn === null, fa = D.nz(on ? Math.round(A * 2) / 2 : A, 1) + "°", fT = D.fx(v.T, 0) + " N", rap = v.T / v.P;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (trop) M.head(ctx, W, [["Câble trop faible", "RO"]], ["même vertical, il porterait " + D.fx(v.P / 2, 0) + " N par moitié"]); else if (cas) M.head(ctx, W, [["À " + fa + " : "], [fT + ", il casse", "RO"]], ["ce câble supporte " + D.fx(v.Tm, 0) + " N au plus"]);
      else M.head(ctx, W, [["À " + fa + " : "], [fT, "OR"], [" de tension"]], [Math.abs(rap - 1) < 0.005 ? "chaque moitié tire autant que le poids" : D.fx(rap, rap < 9.95 ? 2 : 0) + " fois le poids de la lanterne"]);
      /* la formule, toujours à la même place */
      var s0 = mob ? 32 : 38, fr = {f: [["*P*"], ["2 sin ", ["*α*", "VE"]]]};
      if (fin && t > 21) M.eq(ctx, [["*α*", "VE"], " → 0° :   ", ["*T*", "OR"], " → ", ["∞", "RO"]], W / 2, 122, {s: s0, mx: W - 40});
      else M.eq(ctx, [["*T*", "OR"], " = ", fr, " ≈ ", [fT, cas ? "RO" : "OR"]], W / 2, 122, {s: s0, mx: W - 40});
      /* scène : cable, poteaux, lanterne, forces à la même échelle */
      var top = 190, sol = 400, mx = W / 2, L0 = W * 0.435, hm = 108, l = Math.min(L0, hm / Math.sin(A * RD)), ca = Math.cos(A * RD), sa = Math.sin(A * RD), dx = l * ca, sag = l * sa, xl = mx - dx, xr = mx + dx, ly = top + sag, ls = mob ? 1.1 : 1.4, bas = sol - 51 * ls;
      G.mx = mx; G.top = top; G.L0 = L0; G.dl = 30 * ls; G.sag = function(y){ return Math.asin(D.clamp(y / L0, 0, hm / L0 - 1e-6)) / RD + Math.max(0, (y - hm) * 0.8); };
      M.sol(ctx, 14, W - 14, sol, "EN"); poteau(ctx, xl, top, sol); poteau(ctx, xr, top, sol);
      M.line(ctx, [[xl, top], [xr, top]], fin ? "RO" : "GR", fin ? 1.8 : 1.1, [6, 5]);
      if (fin && t > 21.2) M.T(ctx, "câble horizontal : impossible", mx, top - 15, {s: mob ? 15 : 16.5, c: "RO", st: "i", a: "center"});
      if (cas){ /* les deux moitiés tombent en balançant, la lanterne chute */
        var b = brk === null ? 9 : brk, an = (90 - (90 - A) * Math.exp(-1.5 * b) * Math.cos(4.6 * b)) * RD;
        [[xl, 1], [xr, -1]].forEach(function(z){ var hp = sol - top, u = Math.min(l, hp / Math.max(0.05, Math.sin(an))), P = [[z[0], top], [z[0] + z[1] * u * Math.cos(an), top + u * Math.sin(an)]]; if (l - u > 2) P.push([P[1][0] + z[1] * (l - u), sol - 1.5]); M.line(ctx, P, "RO", 2.4); });
        var y1 = Math.min(bas, ly + 460 * b * b), pose = y1 >= bas; lanterne(ctx, mx, y1, ls, 0, false); if (pose) [-1, 1].forEach(function(z){ [0, 1].forEach(function(j){ M.line(ctx, [[mx + z * (24 + j * 7), sol - 5 - j * 7], [mx + z * (32 + j * 9), sol - 9 - j * 11]], "RO", 1.8); }); });
      } else {
        M.line(ctx, [[xl, top], [mx, ly], [xr, top]], "EN", 2);
        lanterne(ctx, mx, ly, ls, 0.045 * Math.sin(T0 * 1.9), true);
        var sc = Math.min(0.95 * L0 / v.Tm, 46 / v.P, 0.92 * l / v.T), q = v.T * sc, yg = ly + 36 * ls, yp = Math.max(yg + v.P * sc, yg + 12);
        M.fl(ctx, mx, yg, mx, yp, "EN", 3.2); M.pt(ctx, mx, yg, "EN", 3.2); M.nomvec(ctx, "P", 0, mx + 14, Math.max(yp - 2, ly + 62 * ls), 19, "EN", "left");
        [-1, 1].forEach(function(z){ M.fl(ctx, mx, ly, mx + z * q * ca, ly - q * sa, "OR", 3.2); var e = Math.max(q * 0.62, mob ? 40 : 46); M.nomvec(ctx, "T", 0, mx + z * (e * ca + 21 * sa), ly - e * sa + 21 * ca, 19, "OR", "center"); });
        M.pt(ctx, mx, ly, "EN", 3.4);
      }
      /* angle α, au poteau de gauche */
      if (!cas){ M.angle(ctx, xl, top, Math.min(54, l * 0.5), 0, A * RD, "VE"); if (!(fin && t > 21)) M.T(ctx, "*α* = " + fa, Math.max(18, Math.min(xl + 12, mx - 40)), top - 16, {s: 17.5, c: "VE"}); }
      /* courbe T(α) */
      var y1m = Math.max(v.Tm * 1.45, v.P * 0.8), N = D.nice(y1m / 2.6), yt = [], i; for (i = 0; i * N < y1m * 0.97; i++) yt.push([i * N, D.fx(i * N, 0)]);
      var gL = mob ? 62 : 72, gr = G.A = M.axes(ctx, {L: gL, R: W - 30, T: 452, B: H - (mob ? 74 : 62), x0: 0, x1: 86, y0: 0, y1: y1m, xt: [0, 20, 40, 60, 80].map(function(z){ return [z, z + "°"]; }), yt: yt, nx: "*α*"}); M.T(ctx, "*T* (N)", gL + 24, 440, {s: 17});
      var yl = gr.Y(v.Tm); M.zone(ctx, function(x){ x.rect(gL, gr.T, gr.R - gL, yl - gr.T); }, "RO", 0.08); M.line(ctx, [[gL, yl], [gr.R, yl]], "RO", 1.5, [6, 4]); M.T(ctx, mob ? "le câble casse" : "au-dessus : le câble casse", gr.R - 4, (gr.T + yl) / 2, {s: 15, c: "RO", st: "i", a: "right"});
      M.courbe(ctx, function(x){ return v.P / (2 * Math.sin(Math.max(x, 0.4) * RD)); }, gr, 0.5, 86, "OR", 2.8, null, 400);
      var px = gr.X(A), py = gr.Y(Math.min(v.T, y1m)); G.h = []; M.line(ctx, [[px, gr.B], [px, py]], "VE", 1.3, [4, 4]);
      if (on) M.pt(ctx, px, py, cas ? "RO" : "OR", 6.5); else { M.poi(ctx, px, py, cas ? "RO" : "OR", 8, T0); if (!cas) M.poi(ctx, xr, top, "GR", 6.5); } G.h.push(["g", px, py]); if (!cas) G.h.push(["l", mx, ly + 30 * ls], ["p", xr, top]);
      M.leg(ctx, W, H - (mob ? 27 : 20), [["*T* : tension", "OR"], ["*P* : poids", "EN"], ["*α* : angle avec l'horizontale", "VE"]], mob ? 14.5 : 16); V.end();
      ro.set(0, D.fx(v.P, 0) + " N"); ro.set(1, cas ? "câble cassé" : fT); ro.set(2, cas ? "–" : D.fx(v.P / 2, 0) + " N (= P/2)"); ro.set(3, cas ? "–" : D.fx(v.T * ca, 0) + " N"); ro.set(4, trop ? "aucun" : D.fx(v.mn, 1) + "°");
      nt(trop ? "Même avec deux moitiés verticales, chacune porterait P/2 = " + D.fx(v.P / 2, 0) + " N, plus que les " + D.fx(v.Tm, 0) + " N permis : choisis un câble plus résistant." : cas ? "À α = " + fa + ", il faudrait T = P/(2 sin α) ≈ " + fT + ". Le câble tient tant que sin α ≥ P/(2·T max), soit α ≥ " + D.fx(v.mn, 1) + "°." : "Vers le haut, chaque moitié fournit toujours P/2 = " + D.fx(v.P / 2, 0) + " N. Plus le câble est plat, plus il doit tirer fort pour y arriver.", cas || trop ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (brk !== null) brk += dt; render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c01-cables> */
