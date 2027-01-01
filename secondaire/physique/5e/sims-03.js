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
/* Chapitre 3 · Deuxième loi de Newton */
SFA.sim({
  id: "p5-c03-chariot", ch: "c03", tag: "Classique",
  titre: "Le chariot tiré par une masse suspendue",
  resume: "Masse du chariot et masse suspendue → accélération mesurée.",
  but: "Fais varier la masse du chariot M, la masse suspendue m et le frottement. Prévois l'accélération avec ΣF = m·a avant de lâcher le chariot, puis compare au graphe.",
  aRetenir: "Le système (chariot + masse suspendue) est accéléré par la seule force motrice m·g : (M + m)·a = m·g − f. Donc a < g toujours, et plus on ajoute de masse au chariot, plus a diminue.",
  piege: "La tension du fil n'est pas égale à m·g : la masse suspendue accélère, donc T = m·(g − a) < m·g. Elle n'égale m·g que si a = 0.",
  build: function(k, S){
    var c = k.canvas(250), gr = k.canvas(190);
    var M = k.slider("Masse du chariot M", 0.2, 2, 0.1, 1, "kg");
    var m = k.slider("Masse suspendue m", 0.02, 0.5, 0.01, 0.1, "kg");
    var mu = k.slider("Frottement du chariot (μ)", 0, 0.3, 0.01, 0, "");
    var ro = k.readouts(["Force motrice m·g", "Accélération a", "Tension T du fil", "Vitesse v", "a / g"]);
    var nt = k.note("", "");
    var t = 0, x = 0, v = 0, L = 1.2;
    function acc(){ var mg = m.value * P5.g, f = mu.value * M.value * P5.g; return mg > f ? (mg - f) / (M.value + m.value) : 0; }
    var lp = k.loop(function(dt){
      var a = acc(); if (x < L){ v += a * dt; x += v * dt; t += dt; } else lp.pause();
      if (x >= L){ x = L; }
      k.redraw();
    });
    k.button("Lâcher le chariot", function(){ t = 0; x = 0; v = 0; lp.play(); }, true);
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, g = P5.g, a = acc();
      c.clear(); P5x.sky(c, "#eef3fa", "#f9fbfe");
      var X0 = 24, tw = c.W - 110, ty = 98;
      /* table */
      ctx.fillStyle = P5x.lin(ctx, 0, ty, 0, ty + 12, [[0, "#d9b98c"], [1, "#b8945f"]]); ctx.fillRect(X0 - 10, ty, tw + 30, 12);
      ctx.fillStyle = "#a07c4c"; ctx.fillRect(X0 + 6, ty + 12, 10, c.H - ty - 12); ctx.fillRect(X0 + tw - 6, ty + 12, 10, c.H - ty - 12);
      for (var gx = 0; gx <= 12; gx++){ var mx = X0 + 20 + gx * (tw - 90) / 12; ctx.fillStyle = "rgba(15,27,45,.35)"; ctx.fillRect(mx, ty + 12, 1.5, gx % 5 ? 4 : 8); }
      var cw = 62, ch = 38, px = X0 + 20 + (x / L) * (tw - 90) - cw / 2 + cw / 2;
      var pulx = X0 + tw + 14, puly = ty - 14;
      /* poulie */
      S.draw.line(c, pulx, puly + 10, pulx, ty + 2, pal.grey, 3);
      ctx.fillStyle = "#9aa6b6"; ctx.beginPath(); ctx.arc(pulx, puly, 13, 0, 2 * Math.PI); ctx.fill(); ctx.fillStyle = "#e8edf3"; ctx.beginPath(); ctx.arc(pulx, puly, 8, 0, 2 * Math.PI); ctx.fill(); S.draw.dot(c, pulx, puly, 3, pal.ink);
      var hang = 46 + (x / L) * 70, mby = ty + hang + 30;
      S.draw.line(c, px + cw / 2, ty - ch / 2 - 4 + 0, pulx, puly - 13, pal.ink, 1.6);
      S.draw.line(c, pulx + 13, puly, pulx + 13, mby - 30, pal.ink, 1.6);
      P5x.cart(c, px, ty, cw, ch, pal.acc, "M", {size: 13});
      var mw = 20 + 40 * (m.value - 0.02) / 0.48;
      P5x.box(c, pulx + 13, mby, mw, 20 + 12 * m.value / 0.5 + 10, pal.red, "m", {size: 12});
      /* forces sur le chariot (échelle : 10 px par N) et sur la masse */
      var sc = 22;
      var Tn = a > 0 ? M.value * (a + mu.value * g) : m.value * g;
      if (a > 0 || m.value * g > 0){ P5.vec(c, px + 6, ty - ch - 8, px + 6 + Math.min(70, Tn * sc), ty - ch - 8, pal.green, "T", {dy: -6}); }
      if (a > 0) P5.vec(c, pulx + 36, mby - 14, pulx + 36, mby - 14 + Math.min(60, m.value * g * sc), pal.ink, "m·g", {dx: 6});
      S.draw.label(c, "x = " + S.fmt(x, 2) + " m   t = " + S.fmt(t, 2) + " s   v = " + S.fmt(v, 2) + " m/s", 10, 16, {color: pal.acc, size: 12, align: "left"});
      /* graphe a(m) */
      gr.clear();
      var Mv = M.value, mus = mu.value;
      var ax = S.draw.axes(gr, {x0: 0, x1: 0.5, y0: 0, y1: 10, xl: "m (kg)", yl: "a (m/s²)", stepX: 0.1, stepY: 2});
      S.draw.fn(gr, ax, function(mm){ var F = mm * g - mus * Mv * g; return F > 0 ? F / (Mv + mm) : 0; }, pal.acc);
      S.draw.line(gr, ax.X(0), ax.Y(g), ax.X(0.5), ax.Y(g), pal.red, 1.5, [6, 4]); S.draw.text(gr, "g", ax.X(0.49), ax.Y(g) - 9, {color: pal.red, size: 12});
      S.draw.dot(gr, ax.X(m.value), ax.Y(a), 6, pal.green);
      var T = a > 0 ? Mv * (a + mus * g) : m.value * g;
      ro.set(0, S.fmt(m.value * g, 2) + " N"); ro.set(1, S.fmt(a, 2) + " m/s²"); ro.set(2, S.fmt(T, 2) + " N"); ro.set(3, S.fmt(v, 2) + " m/s"); ro.set(4, S.fmt(a / g, 3));
      if (a === 0) nt.set("Le chariot ne démarre pas : la force motrice m·g est inférieure ou égale au frottement μ·M·g.", "warn");
      else nt.set("(M + m)·a = m·g − μ·M·g : a = " + S.fmt(a, 2) + " m/s², soit " + S.fmt(100 * a / g, 0) + " % de g. Le fil tire le chariot avec T = " + S.fmt(T, 2) + " N, moins que m·g = " + S.fmt(m.value * g, 2) + " N.", "");
    });
  }
});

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
  id: "p5-c03-forces", ch: "c03", tag: "Défi",
  titre: "Diagramme de forces : trouve la résultante et l'accélération",
  resume: "Un bloc tiré à droite et à gauche, avec frottement : bilan des forces bout à bout, résultante ΣF, puis a = ΣF/m.",
  but: "Le système étudié est le bloc. On fait le bilan des forces qui s'exercent sur lui : P et N (verticales), F₁ et F₂ (les cordes), f (le frottement du sol). Sur l'axe horizontal, les forces sont mises bout à bout : on obtient ΣF, puis a = ΣF/m. Règle les forces (curseurs, ou tire la pointe des flèches) et relève les défis : obtiens l'accélération demandée.",
  aRetenir: "On additionne les forces avec leur signe (vers la droite +, vers la gauche −) : on obtient ΣF, puis a = ΣF/m. Le poids et la réaction normale se compensent ici (mouvement horizontal) : ils n'interviennent pas dans a. Si ΣF est dans le sens du mouvement, v augmente de ΣF/m chaque seconde (Δv = a·Δt).",
  piege: "Le frottement s'oppose au mouvement, il ne le crée pas, et il ne peut pas faire repartir le bloc en arrière : si les forces des cordes ne dépassent pas le frottement maximal, le bloc reste immobile, f compense exactement et a = 0.",
  build: function(k, S){
    var D = LABC, X = PLF, C = X.C, c = X.canvas(k, 1.24, 1.82);
    var F1C = C.F, F2C = "#a3407a";
    function stop(){ demo.stop(); }
    var m = k.slider("Masse du bloc", 0.5, 10, 0.5, 4, "kg", function(){ stop(); reset(); });
    var fd = k.slider("Force F₁ vers la droite", 0, 50, 1, 20, "N", function(){ stop(); reset(); });
    var fg = k.slider("Force F₂ vers la gauche", 0, 50, 1, 5, "N", function(){ stop(); reset(); });
    var fr = k.slider("Frottement maximal", 0, 30, 1, 3, "N", function(){ stop(); reset(); });
    var demo = D.demo(k, function(){ st.dt = 0; st.pi = -1; });
    var ro = k.readouts(["Forces des cordes (→ +)", "Frottement f", "ΣF", "Accélération a", "v après 5 s"]);
    var tg = [2, 0.5, 4, 0], di = 0, nt = k.note("", "");
    k.button("Nouveau défi", function(){ stop(); di = (di + 1) % tg.length; });
    var st = {T:0, dt:0, pi:-1, x:0, v:0, tr:0, touched:false}, G = {cx:0, rx:0, lx:0, y:0, u:1, bw:1};
    function reset(){ st.x = 0; st.v = 0; st.tr = 0; }
    function sol(){
      var app = fd.value - fg.value, f = 0, a = 0, v = st.v;
      if (Math.abs(v) < 1e-9 && Math.abs(app) <= fr.value){ f = -app; a = 0; }
      else { var s = Math.abs(v) > 1e-9 ? Math.sign(v) : Math.sign(app); f = -s * fr.value; a = (app + f) / m.value; }
      return {app:app, f:f, net:app + f, a:a};
    }
    X.drag(c, function(){ return [
      {x:G.rx, y:G.y, r:26, cur:"ew-resize", set:function(p){ fd.set(Math.round(D.clamp((p.x - G.cx - G.bw / 2) / G.u, 0, 50))); reset(); k.redraw(); }},
      {x:G.lx, y:G.y, r:26, cur:"ew-resize", set:function(p){ fg.set(Math.round(D.clamp((G.cx - G.bw / 2 - p.x) / G.u, 0, 50))); reset(); k.redraw(); }}]; },
      function(){ demo.stop(); st.touched = true; });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, s = sol(), P = m.value * X.g, i;
      c.clear(); D.paper(ctx, W, H);
      /* ---- carte du haut ---- */
      var hh = mob ? 66 : 60; D.card(ctx, 10, 10, W - 20, hh);
      D.T(ctx, "a = ΣF/m = " + X.fx(s.a, 2) + " m/s²", 26, 10 + hh * 0.38, {s:mob ? 20 : 24, w:800, a:"left", c:C.S});
      D.T(ctx, Math.abs(s.net) < 1e-9 ? (Math.abs(s.app) > 0 ? "f compense les cordes : ΣF = 0, le bloc reste immobile" : fd.value > 0 ? "les forces horizontales se compensent : ΣF = 0" : "aucune force horizontale : ΣF = 0") : "ΣF = " + X.fx(s.net, 1) + " N" + (s.net > 0 ? " vers la droite" : " vers la gauche") + ", m = " + X.fx(m.value, 1) + " kg", 26, 10 + hh * 0.76, {s:12, w:600, a:"left", c:D.MUT});
      if (!mob) D.T(ctx, "v = " + X.fx(Math.abs(st.v), 1) + " m/s", W - 26, 10 + hh * 0.38, {s:14, w:800, a:"right", c:C.v});
      /* ---- scène : le bloc, ses cordes, ses forces (une seule échelle) ---- */
      var sy0 = 10 + hh + 8, sh = H - (10 + hh + 8) - 194, bw = mob ? 96 : 124, bh = (mob ? 54 : 62) + m.value * 2.2, cyb = sy0 + sh / 2, yg = cyb + bh / 2;
      var u = Math.min(4.5, (W / 2 - bw / 2 - 20) / Math.max(fd.value, fg.value, Math.abs(sol().net), 10), (sh / 2 - 18) / P);
      /* le bloc avance vraiment : décalage à l'écran, ramené au centre à chaque cycle */
      var lim = Math.max(20, W / 2 - bw / 2 - Math.max(fd.value, fg.value) * u - 16); G.lim = lim; G.pxm = D.clamp(lim / Math.max(0.5 * Math.abs(s.a) * 9, 1e-6), 4, 40);
      var cx = W / 2 + D.clamp(st.x * G.pxm, -lim, lim); G.u = u; G.cx = cx; G.bw = bw; G.y = cyb;
      X.ground(ctx, 10, W - 10, yg, 0);
      for (var gm = -6; gm <= 6; gm++){ var gxm = W / 2 + gm * 40; if (gxm > 14 && gxm < W - 14) D.line(ctx, [[gxm, yg + 1], [gxm, yg + 6]], "rgba(43,54,70,.5)", 1.2); }
      /* système isolé : cadre pointillé qui s'arrête au sol, étiquette au-dessus */
      var fx0 = cx - bw / 2 - 10, fy0 = cyb - bh / 2 - 10;
      ctx.save(); ctx.strokeStyle = "rgba(95,107,122,.6)"; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(fx0, yg); ctx.lineTo(fx0, fy0); ctx.lineTo(fx0 + bw + 20, fy0); ctx.lineTo(fx0 + bw + 20, yg); ctx.stroke(); ctx.restore();
      D.T(ctx, "système : le bloc", cx - 10, fy0 - 10, {s:12, w:800, a:"right", c:D.MUT, halo:"#ffffff"});
      /* cordes (vers les tireurs, hors du cadre) */
      if (fd.value > 0) D.line(ctx, [[cx + bw / 2, cyb], [W - 10, cyb]], "#b08a5a", 2.2);
      if (fg.value > 0) D.line(ctx, [[cx - bw / 2, cyb], [10, cyb]], "#b08a5a", 2.2);
      /* P et N : même point de départ (centre), en retrait, le bloc dessiné devant */
      var vis = P * u > bh / 2 + 12;
      if (vis){ X.force(ctx, cx, cyb, cx, cyb + P * u, "rgba(200,55,45,.5)", "P", {w:3, hs:11, halo:false, side:(s.net > 1e-9 ? 1 : -1), perp:12, at:0.88, s:14});
        X.force(ctx, cx, cyb, cx, cyb - P * u, "rgba(26,95,168,.5)", "N", {w:3, hs:11, halo:false, side:-1, perp:12, at:0.88, s:14}); }
      X.block(ctx, cx, cyb, bw, bh, 0, "#8d99a8", {r:4});
      ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1; D.rr(ctx, cx - bw / 2 + 6, cyb - bh / 2 + 6, bw - 12, bh - 12, 3); ctx.stroke();
      if (vis) D.T(ctx, X.fx(m.value, 1) + " kg", cx, cyb + 1, {s:mob ? 14 : 16, w:800, c:"#ffffff"});
      else { /* bloc léger : P et N plus courts que le bloc, dessinés par-dessus */
        D.T(ctx, X.fx(m.value, 1) + " kg", cx - bw / 2 + 8, cyb + bh / 2 - 11, {s:12, w:800, a:"left", c:"#ffffff"});
        X.force(ctx, cx, cyb, cx, cyb + P * u, C.P, "", {w:3, hs:10}); X.force(ctx, cx, cyb, cx, cyb - P * u, C.N, "", {w:3, hs:10});
        D.T(ctx, "P", cx + 12, cyb + P * u - 4, {s:14, w:800, c:C.P, a:"left", halo:"#ffffff", hw:4}); D.T(ctx, "N", cx + 12, cyb - P * u + 4, {s:14, w:800, c:C.N, a:"left", halo:"#ffffff", hw:4}); }
      var rx = cx + bw / 2 + fd.value * u, lx = cx - bw / 2 - fg.value * u; G.rx = rx; G.lx = lx;
      if (fd.value > 0) X.force(ctx, cx + bw / 2, cyb, rx, cyb, F1C, "F₁", {w:4.6, hs:14, side:-1, perp:16, s:16, at:Math.max(0.5, 1 - 14 / Math.max(1, fd.value * u))});
      if (fg.value > 0) X.force(ctx, cx - bw / 2, cyb, lx, cyb, F2C, "F₂", {w:4.6, hs:14, side:1, perp:16, s:16, at:Math.max(0.5, 1 - 14 / Math.max(1, fg.value * u))});
      /* f : au contact, sur le sol, à côté du bloc */
      if (Math.abs(s.f) > 1e-9){ var fs = Math.sign(s.f), f0 = cx + fs * bw / 2; X.force(ctx, f0, yg - 4, f0 + s.f * u, yg - 4, C.f, "", {w:4.6, hs:13}); D.T(ctx, "f", f0 + s.f * u * 0.5 + (Math.abs(s.f * u) < 24 ? fs * 10 : 0), yg + 17, {s:16, w:800, c:C.f, halo:"#ffffff", hw:4}); }
      if (Math.abs(s.net) > 1e-9){ var sy = yg + 44; X.force(ctx, cx, sy, cx + s.net * u, sy, C.S, "", {w:5, hs:15}); var sgn = Math.sign(s.net), slab = "ΣF = " + X.fx(s.net, 1) + " N", stw = D.tw(ctx, slab, 15, 800), tipx = cx + s.net * u, slx, sly = sy;
        if (sgn > 0){ if (tipx + 10 + stw <= W - 12) slx = tipx + 10; else { slx = Math.min(Math.max(cx + 10, tipx - stw), W - 12 - stw); sly = sy + 21; } }
        else { if (tipx - 10 - stw >= 12) slx = tipx - 10 - stw; else { slx = Math.max(Math.min(cx - 10 - stw, tipx), 12); sly = sy + 21; } }
        D.T(ctx, slab, slx, sly, {s:15, w:800, c:C.S, a:"left", halo:"#ffffff", hw:4}); }
      if (!demo.on && !st.touched){ if (fd.value > 0) X.grip(ctx, rx, cyb, F1C, st.T); if (fg.value > 0) X.grip(ctx, lx, cyb, F2C, st.T); }
      /* échelle */
      var e10 = 10 * u; D.line(ctx, [[16, sy0 + sh - 8], [16 + e10, sy0 + sh - 8]], D.INK, 2); D.line(ctx, [[16, sy0 + sh - 12], [16, sy0 + sh - 4]], D.INK, 1.5); D.line(ctx, [[16 + e10, sy0 + sh - 12], [16 + e10, sy0 + sh - 4]], D.INK, 1.5);
      D.T(ctx, "10 N", 22 + e10, sy0 + sh - 8, {s:11, w:700, a:"left", c:D.MUT});
      if (mob) D.T(ctx, "v = " + X.fx(Math.abs(st.v), 1) + " m/s", W - 16, sy0 + sh - 8, {s:12, w:800, a:"right", c:C.v});
      /* ---- bilan sur l'axe horizontal : flèches bout à bout ---- */
      var by0 = sy0 + sh + 6, bh2 = H - by0 - 10; D.card(ctx, 10, by0, W - 20, bh2);
      D.T(ctx, "bilan horizontal (vers la droite : +)", 22, by0 + 15, {s:11, w:800, a:"left", c:D.MUT});
      var ax0 = 10 + (mob ? 70 : 84), ax1 = W - 24, mid = (ax0 + ax1) / 2, u2 = (ax1 - ax0) / 100, ay = by0 + bh2 - (mob ? 56 : 52);
      ctx.strokeStyle = "#5b6576"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ax0, ay + 0.5); ctx.lineTo(ax1, ay + 0.5); ctx.stroke();
      for (var q = -50; q <= 50; q += 10){ var xq = mid + q * u2; ctx.beginPath(); ctx.moveTo(Math.round(xq) + 0.5, ay - (q === 0 ? 6 : 3)); ctx.lineTo(Math.round(xq) + 0.5, ay + (q === 0 ? 6 : 3)); ctx.stroke(); if (mob ? q % 40 === 0 : q % 20 === 0) D.T(ctx, X.fx(q, 0), xq, ay + 13, {s:11, w:700, c:D.MUT}); }
      var pb = st.tr, rows = [[fd.value, F1C, "F₁"], [-fg.value, F2C, "F₂"], [s.f, C.f, "f"]], acc = 0, top = ay - 18 - 3 * 20;
      rows.forEach(function(r, j){ var y = top + j * 20, gr = D.ease((pb - 0.3 - 0.55 * j) / 0.45);
        D.T(ctx, r[2] + " = " + (r[0] > 0 ? "+" : "") + X.fx(r[0], 0) + " N", 20, y, {s:12, w:800, a:"left", c:r[1]});
        if (Math.abs(r[0]) > 1e-9 && gr > 0){ D.arrow(ctx, mid + acc * u2, y, mid + (acc + r[0] * gr) * u2, y, r[1], 3, 8); if (gr >= 1) D.line(ctx, [[mid + (acc + r[0]) * u2, y + 4], [mid + (acc + r[0]) * u2, ay]], "rgba(95,107,122,.35)", 1, [2, 3]); }
        acc += r[0] * D.clamp(gr, 0, 1); });
      var gS = D.ease((pb - 2.1) / 0.5);
      if (gS > 0 && Math.abs(s.net) > 1e-9) D.arrow(ctx, mid, ay - 1, mid + s.net * gS * u2, ay - 1, C.S, 4.4, 10);
      if (gS > 0){ D.ball(ctx, mid + s.net * gS * u2, ay, 4.5, C.S); }
      D.T(ctx, "ΣF = " + X.fx(s.net, 1) + " N  →  a = " + X.fx(s.net, 1) + " / " + X.fx(m.value, 1) + " = " + X.fx(s.a, 2) + " m/s²", (ax0 + ax1) / 2 - (mob ? 30 : 0), ay + 31, {s:mob ? 12 : 13, w:800, c:C.S});
      /* lectures */
      ro.set(0, X.fx(s.app, 1) + " N"); ro.set(1, X.fx(s.f, 1) + " N"); ro.set(2, X.fx(s.net, 1) + " N"); ro.set(3, X.fx(s.a, 2) + " m/s²"); ro.set(4, X.fx(s.a * 5, 1) + " m/s");
      var ok = Math.abs(s.a - tg[di]) < 0.03 && (tg[di] !== 0 || fd.value + fg.value > 0);
      nt.set("<b>Défi " + (di + 1) + "/4.</b> Obtiens a = " + X.fx(tg[di], 1) + " m/s²" + (tg[di] === 0 ? " avec des cordes qui tirent" : "") + ". " + (ok ? "Réussi : ΣF = m·a = " + X.fx(m.value * tg[di], 1) + " N." : "Pas encore : il te faut ΣF = m·a = " + X.fx(m.value * tg[di], 1) + " N."), ok ? "ok" : "");
    }
    k.draw(render);
    var PRE = [[20, 5, 6], [10, 8, 3.5], [6, 24, 6]];
    var lp = k.loop(function(dt){
      st.T += dt; st.tr += dt;
      if (demo.on && Math.abs(st.x * (G.pxm || 1)) > (G.lim || 1e9) + 1) reset();
      if (demo.on){ st.dt += dt; var cyc = st.dt % 15.5, ci = cyc < 6 ? 0 : cyc < 9.5 ? 1 : 2; if (ci !== st.pi){ st.pi = ci; fd.set(PRE[ci][0]); fg.set(PRE[ci][1]); fr.set(3); m.set(4); reset(); } }
      else if (st.tr > 6.5 || Math.abs(st.x * (G.pxm || 1)) > (G.lim || 1e9) + 1) reset();
      var s = sol(), vn = st.v + s.a * dt;
      if (st.v !== 0 && vn * st.v <= 0 && Math.abs(s.app) <= fr.value) vn = 0;
      st.v = vn; st.x += st.v * dt;
      render();
    });
    lp.play();
  }
});

/* <v8 p5-c03-fusee> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 : la fusée en grand, réservoir ouvert ; la poussée reste la même, la masse baisse, a(t) se trace */
var H = 620, CF = "#c9590a", CA = "#c8372d", CP = "#13233a", CV = "#1a5fa8", g = 9.81;
SFA.sim({
  id: "p5-c03-fusee", ch: "c03", tag: "Pour aller plus loin",
  titre: "La fusée : masse qui diminue, accélération qui augmente",
  resume: "1 200 N pour 32 kg au départ, puis pour 20 kg : l'accélération passe de 27,7 à 50,2 m/s².",
  but: "Regarde le réservoir se vider et la courbe de l'accélération monter. Tire la pointe de la flèche orange pour régler la poussée, glisse le point du graphique pour choisir l'instant. Trouve des réglages où la fusée décolle, puis cherche l'altitude maximale.",
  aRetenir: "ΣF = F − m·g = m·a, donc a = F/m − g. Comme la masse m diminue (le carburant brûle) alors que F reste constante, l'accélération augmente pendant la poussée. La fusée ne décolle que si F > m·g, où m est sa masse à cet instant (carburant compris).",
  piege: "Une poussée égale au poids ne fait pas « monter lentement » : la résultante est nulle et la fusée reste au sol (ou à vitesse constante). Après la fin de la poussée, la fusée monte encore (elle garde sa vitesse), puis retombe : seul son poids agit.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = null, tau = 0, play = true, hold = 0, pad0 = 0;
    var F = k.slider("Poussée F", 200, 3000, 50, 1200, "N", relance), m0 = k.slider("Masse à vide", 5, 40, 1, 20, "kg", relance), mc = k.slider("Masse de carburant", 2, 30, 1, 12, "kg", relance), q = k.slider("Débit de carburant", 0.5, 5, 0.1, 2, "kg/s", relance);
    k.button("Lancer", relance, true);
    var demo = D.demo(k, function(){ F.set(1200); m0.set(20); mc.set(12); q.set(2); drive(0); }), ro = k.readouts(["a au départ", "a avant l'extinction", "Durée de poussée", "Vitesse max", "Altitude max"]), nt = D.note(k);
    function relance(){ demo.stop(); tau = 0; play = true; hold = 0; pad0 = 0.5; }
    /* ---- modèle exact : m = m₀ + mc − q·t, v et h par intégration ---- */
    function calc(){ var M = {F: +F.value, m0: +m0.value, mc: +mc.value, q: +q.value}; M.mt = M.m0 + M.mc; M.tb = M.mc / M.q; M.fly = M.F > M.m0 * g + 1e-9; M.tL = M.fly ? Math.max(0, (M.mt - M.F / g) / M.q) : M.tb; M.mL = M.mt - M.q * M.tL; M.u = M.F / M.q;
      var s = M.tb - M.tL, ln = Math.log(M.mL / M.m0); M.vb = M.fly ? M.u * ln - g * s : 0; M.hb = M.fly ? M.u * (s - M.m0 / M.q * ln) - g * s * s / 2 : 0; M.hm = M.hb + M.vb * M.vb / (2 * g); M.Tr = M.fly ? M.tb + (M.vb + Math.sqrt(M.vb * M.vb + 2 * g * M.hb)) / g : 0; M.x1 = pas(M.tb * 1.7); M.fin = M.fly ? Math.min(M.x1, M.Tr) : M.x1; M.a0 = M.F / M.mt - g; M.a1 = M.F / M.m0 - g; return M; }
    function pas(z){ var d = Math.pow(10, Math.floor(Math.log10(z))), m = z / d; return (m <= 1 ? 1 : m <= 1.2 ? 1.2 : m <= 1.6 ? 1.6 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 3 ? 3 : m <= 4 ? 4 : m <= 5 ? 5 : m <= 6 ? 6 : m <= 8 ? 8 : 10) * d; }
    function etat(M, t){ var o = {m: M.mt - M.q * Math.min(t, M.tb), on: t < M.tb - 1e-9, h: 0, v: 0, a: 0}; o.fu = Math.max(0, o.m - M.m0); o.sol = !M.fly || t < M.tL - 1e-9; if (o.sol) return o; if (t <= M.tb + 1e-9 && o.on){ var s = t - M.tL, ln = Math.log(M.mL / o.m); o.v = M.u * ln - g * s; o.h = M.u * (s - o.m / M.q * ln) - g * s * s / 2; o.a = M.F / o.m - g; } else { var z = Math.min(t, M.Tr) - M.tb; o.v = M.vb - g * z; o.h = Math.max(0, M.hb + M.vb * z - g * z * z / 2); o.a = -g; o.bas = t >= M.Tr - 1e-9; } return o; }
    /* ---- démo : tout vient du temps ---- */
    function drive(t){ tau = t < 1.6 ? 0 : t < 13.6 ? (t - 1.6) * 0.5 : t < 16.8 ? 5.99999 : t < 20.4 ? 6 + (t - 16.8) : D.clamp(t - 20.7, 0, 5.99999); }
    var TI = [[0, ["Pourquoi la fusée accélère-t-elle", "de plus en plus ?"]],
      [3.4, [["Au départ : "], ["27,7 m/s²", CA]], ["1 200 N poussent une fusée de 32 kg", "1 200 N pour pousser 32 kg"]],
      [6.9, [["La poussée "], ["reste la même", CF]], ["toujours 1 200 N"]],
      [10, [["Mais le carburant brûle"]], ["il y a de moins en moins de masse à pousser", "moins de masse à pousser"]],
      [13.6, [["Réservoir vide : "], ["50,2 m/s²", CA]], ["1 200 N ne poussent plus que 20 kg", "1 200 N pour 20 kg"]],
      [16.8, "Moteur éteint : elle ralentit", ["il ne reste que son poids : −9,81 m/s²"]],
      [20.4, [["Parce qu'elle "], ["s'allège", CA]], ["même poussée, moins de masse : de 27,7 à 50,2 m/s²", "même poussée : de 27,7 à 50,2 m/s²"]]];
    /* ---- gestes : pointe de F, graphique ---- */
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(type, z){ var p = V.pt(z), A = G.A, n = G.fx && Math.hypot(p.x - G.fx, p.y - G.fy) < 30 ? "F" : A && p.x > A.L - 12 && p.x < A.R + 12 && p.y > A.T - 12 && p.y < A.B + 20 ? "t" : null; if (type === "move"){ c.cv.style.cursor = n === "F" ? "ns-resize" : n ? "ew-resize" : "default"; return; }
      if (type === "down" && n){ drag = n; demo.stop(); G.y0 = p.y; G.F0 = +F.value; if (n === "F"){ play = true; } }
      if (drag === "F" && type === "drag") { F.set(D.clamp(Math.round((G.F0 + (G.y0 - p.y) * 10) / 50) * 50, 200, 3000)); if (tau > calc().tb) tau = 0; } if (drag === "t" && (type === "down" || type === "drag")){ play = false; tau = D.clamp(A.ix(p.x), 0, calc().fin); } if (type === "up") drag = null; });
    /* ---- dessin de la fusée : (x, yb) bas de la tuyère, s échelle, hauteur 236·s ---- */
    function fusee(ctx, x, yb, s, M, e, dk, T){ var w = 28 * s, y = function(v){ return yb - v * s; }, ac = dk ? ["#8fa3c2", "#dbe6f5", "#5c7096"] : ["#c3cedd", "#ffffff", "#8c9bb1"], body = D.lin(ctx, x - w, 0, x + w, 0, [[0, ac[0]], [0.32, ac[1]], [0.62, ac[1]], [1, ac[2]]]), bl = D.lin(ctx, x - w * 2, 0, x + w * 2, 0, [[0, "#2c6fc0"], [0.5, "#3f8be0"], [1, "#1b4f93"]]);
      /* tuyère */
      ctx.fillStyle = D.lin(ctx, x - 16 * s, 0, x + 16 * s, 0, [[0, "#4b5566"], [0.35, "#98a4b6"], [1, "#2c3442"]]); ctx.beginPath(); ctx.moveTo(x - 9 * s, y(22)); ctx.lineTo(x + 9 * s, y(22)); ctx.quadraticCurveTo(x + 11 * s, y(8), x + 17 * s, y(0)); ctx.lineTo(x - 17 * s, y(0)); ctx.quadraticCurveTo(x - 11 * s, y(8), x - 9 * s, y(22)); ctx.fill(); ctx.fillStyle = "#232a36"; ctx.beginPath(); ctx.ellipse(x, y(0), 17 * s, 3.4 * s, 0, 0, 6.2832); ctx.fill();
      /* ailerons */
      [-1, 1].forEach(function(d){ ctx.fillStyle = bl; ctx.beginPath(); ctx.moveTo(x + d * w * 0.96, y(78)); ctx.quadraticCurveTo(x + d * w * 1.9, y(50), x + d * w * 2, y(10)); ctx.lineTo(x + d * w * 1.62, y(13)); ctx.quadraticCurveTo(x + d * w * 1.35, y(24), x + d * w * 0.96, y(24)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + d * w * 0.98, y(76)); ctx.quadraticCurveTo(x + d * w * 1.86, y(49), x + d * w * 1.97, y(12)); ctx.stroke(); });
      /* corps et ogive */
      ctx.fillStyle = body; ctx.beginPath(); ctx.moveTo(x - w * 0.86, y(18)); ctx.lineTo(x - w, y(30)); ctx.lineTo(x - w, y(176)); ctx.bezierCurveTo(x - w * 0.98, y(206), x - w * 0.42, y(229), x, y(238)); ctx.bezierCurveTo(x + w * 0.42, y(229), x + w * 0.98, y(206), x + w, y(176)); ctx.lineTo(x + w, y(30)); ctx.lineTo(x + w * 0.86, y(18)); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.clip(); ctx.fillStyle = bl; ctx.fillRect(x - w, y(240), 2 * w, 40 * s); ctx.fillRect(x - w, y(184), 2 * w, 5 * s); ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.fillRect(x - w * 0.5, y(240), w * 0.28, 42 * s); ctx.restore();
      /* hublot */
      D.disc(ctx, x, y(163), 9.5 * s, dk ? "#5c7096" : "#8796ac"); D.disc(ctx, x, y(163), 7.3 * s, "#16365f"); D.disc(ctx, x - 2 * s, y(165), 2.4 * s, "rgba(190,225,255,.85)");
      /* réservoir ouvert */
      var rx = x - w * 0.74, rw = w * 1.48, yt = y(144), yh = 106 * s, fr = D.clamp(e.fu / M.mc, 0, 1), yn = yt + yh * (1 - fr); D.rr(ctx, rx - 2.5, yt - 2.5, rw + 5, yh + 5, 9 * s); ctx.fillStyle = dk ? "#43557a" : "#7f8ea6"; ctx.fill(); D.rr(ctx, rx, yt, rw, yh, 7 * s); ctx.fillStyle = "#22304a"; ctx.fill(); ctx.save(); D.rr(ctx, rx, yt, rw, yh, 7 * s); ctx.clip();
      if (fr > 0.002){ var wv = e.on && !G.fige ? 1.6 : 0.5; ctx.fillStyle = D.lin(ctx, rx, 0, rx + rw, 0, [[0, "#f0942c"], [0.35, "#ffc063"], [1, "#d9730f"]]); ctx.beginPath(); ctx.moveTo(rx, yt + yh); for (var i = 0; i <= 12; i++) ctx.lineTo(rx + rw * i / 12, yn + Math.sin(i * 1.1 + T * 9) * wv * Math.min(1, fr * 8)); ctx.lineTo(rx + rw, yt + yh); ctx.fill(); ctx.strokeStyle = "rgba(255,240,210,.9)"; ctx.lineWidth = 1.5; ctx.beginPath(); for (i = 0; i <= 12; i++) ctx[i ? "lineTo" : "moveTo"](rx + rw * i / 12, yn + Math.sin(i * 1.1 + T * 9) * wv * Math.min(1, fr * 8)); ctx.stroke();
        for (i = 0; i < 5; i++){ var z = (i * 0.37 + T * 0.35) % 1, by = yt + yh - z * yh; if (by > yn + 5) D.disc(ctx, rx + rw * (0.2 + 0.15 * i), by, 1.5, "rgba(255,255,255,.45)"); } }
      ctx.fillStyle = "rgba(255,255,255,.14)"; ctx.fillRect(rx + rw * 0.12, yt, rw * 0.14, yh); ctx.restore();
      ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1.2; for (i = 1; i < 4; i++){ ctx.beginPath(); ctx.moveTo(rx + rw - 7 * s, yt + yh * i / 4); ctx.lineTo(rx + rw, yt + yh * i / 4); ctx.stroke(); }
      G.res = [rx, yt, rw, yh, yn]; }
    function flamme(ctx, x, y, L, s, T){ if (L < 3) return; var f = 1 + 0.05 * Math.sin(T * 47) + 0.04 * Math.sin(T * 31), l = L * f; [[1, 19, "rgba(255,130,40,", 0.5], [0.82, 15, "rgba(255,170,50,", 0.9], [0.55, 9.5, "rgba(255,246,205,", 1]].forEach(function(p){ var w = p[1] * s, h = l * p[0]; ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, p[2] + p[3] + ")"], [0.55, p[2] + p[3] * 0.8 + ")"], [1, p[2] + "0)"]]); ctx.beginPath(); ctx.moveTo(x - w * 0.8, y); ctx.bezierCurveTo(x - w * 1.25, y + h * 0.35, x - w * 0.5, y + h * 0.8, x, y + h); ctx.bezierCurveTo(x + w * 0.5, y + h * 0.8, x + w * 1.25, y + h * 0.35, x + w * 0.8, y); ctx.fill(); }); }
    function nuage(ctx, x, y, r, col){ ctx.fillStyle = col; ctx.beginPath(); [[0, 0, 1], [-1.05, 0.28, 0.68], [1.1, 0.24, 0.74], [-0.45, -0.42, 0.72], [0.52, -0.36, 0.7], [1.85, 0.5, 0.42], [-1.8, 0.52, 0.4]].forEach(function(p){ ctx.moveTo(x + p[0] * r + p[2] * r, y + p[1] * r * 0.8); ctx.arc(x + p[0] * r, y + p[1] * r * 0.8, p[2] * r, 0, 6.2832); }); ctx.fill(); }
    function mod(a, b){ return ((a % b) + b) % b; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), M = calc(), e = etat(M, tau), h = D.titre(t, TI), f1 = function(v){ return D.fx(v, 1); }, sg = function(v){ return D.fx(v, Math.abs(v) >= 99.95 ? 0 : 1); }; G.fige = on && t > 13.6 && t < 16.8;
      /* bandeau */
      if (on && h === TI[0]){ var al = D.u(t, 0, 0.3); D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha = Math.max(0.25, al); if (W > 520) D.fit(ctx, h[1].join(" "), 24, 46, W - 46, {s: 27, w: 800, a: "left"}); else { D.T(ctx, h[1][0], 24, 33, {s: mob ? 18.5 : 22, w: 800, a: "left"}); D.T(ctx, h[1][1], 24, 59, {s: mob ? 18.5 : 22, w: 800, a: "left", c: CA}); } ctx.restore(); }
      else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3));
      else if (e.sol) D.head(ctx, W, M.fly ? "Encore trop lourde" : "Elle reste au sol", M.fly ? ["poids " + D.fx(e.m * g, 0) + " N, plus grand que la poussée", "poids " + D.fx(e.m * g, 0) + " N > poussée"] : ["même vide, son poids (" + D.fx(M.m0 * g, 0) + " N) dépasse la poussée", "même vide, elle est trop lourde"], {t: "t = " + f1(tau) + " s"});
      else if (e.bas) D.head(ctx, W, "Elle est retombée", ["montée à " + D.fx(M.hm, M.hm < 10 ? 1 : 0) + " m seulement", "après " + f1(M.Tr) + " s"], {t: "t = " + f1(tau) + " s"});
      else D.head(ctx, W, [["a = "], [e.on ? sg(e.a) + " m/s²" : "−9,81 m/s²", CA]], e.on ? [D.fx(M.F, 0) + " N pour pousser " + f1(e.m) + " kg"] : [e.v > 0 ? "moteur éteint : elle monte encore, mais ralentit" : "moteur éteint : elle retombe", e.v > 0 ? "moteur éteint : elle ralentit" : "elle retombe"], {t: "t = " + f1(tau) + " s"});
      /* ---- scène ---- */
      var X0 = 10, Y0 = 92, SW = W - 20, SH = 306, cx = Math.round(W * 0.5), yb = Y0 + 242, hh = e.h, vmx = Math.max(1, M.vb), sky = D.clamp(hh / 6000, 0, 0.5);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, X0, Y0, SW, SH, 14); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, Y0, 0, Y0 + SH, dk ? [[0, "#0d1a31"], [1, "#274469"]] : [[0, D.mix("#a9d2f3", "#4f8fd0", sky)], [1, D.mix("#e9f5fd", "#a9d0ee", sky)]]); ctx.fillRect(X0, Y0, SW, SH);
        /* nuages, collines : décor qui descend */
        var r = Math.min(1, 220 / vmx), sc = hh * r, i; for (i = 0; i < 5; i++){ var per = 760, yy = mod(i * 167 + sc * (0.9 + 0.16 * i) + 60, per) - 120, xx = X0 + SW * [0.14, 0.86, 0.30, 0.74, 0.97][i]; nuage(ctx, xx, Y0 + yy, (mob ? 17 : 24) + 5 * (i % 3), dk ? "rgba(120,150,200,.16)" : "rgba(255,255,255,.72)"); }
        var gy = Y0 + 280 + hh * 2.2; if (gy < Y0 + SH + 90){ ctx.fillStyle = dk ? "#1c3a3a" : "#a7cfa4"; ctx.beginPath(); ctx.moveTo(X0, gy + 60); ctx.lineTo(X0, gy - 10); ctx.bezierCurveTo(X0 + SW * 0.2, gy - 34, X0 + SW * 0.36, gy - 20, X0 + SW * 0.5, gy - 4); ctx.bezierCurveTo(X0 + SW * 0.7, gy - 22, X0 + SW * 0.85, gy - 36, X0 + SW, gy - 16); ctx.lineTo(X0 + SW, gy + 200); ctx.lineTo(X0, gy + 200); ctx.fill(); }
        /* pas de tir */
        var py = Y0 + 268 + hh * 9; if (py < Y0 + SH + 260){ ctx.fillStyle = dk ? "#23463c" : "#82b884"; ctx.fillRect(X0, py + 20, SW, 400); ctx.fillStyle = D.lin(ctx, 0, py, 0, py + 20, dk ? [[0, "#61728f"], [1, "#3c4a63"]] : [[0, "#c9d1db"], [1, "#98a4b3"]]); ctx.fillRect(cx - 78, py + 6, 156, 16); ctx.fillStyle = dk ? "#8193b0" : "#dfe5ec"; ctx.fillRect(cx - 78, py + 4, 156, 4); [-1, 1].forEach(function(d){ ctx.fillStyle = dk ? "#4b5b78" : "#6d7a8d"; ctx.beginPath(); ctx.moveTo(cx + d * 30, py + 5); ctx.lineTo(cx + d * 48, py + 5); ctx.lineTo(cx + d * 52, py - 30); ctx.lineTo(cx + d * 46, py - 30); ctx.closePath(); ctx.fill(); }); }
        /* fumée : au sol puis en traînée */
        var ig = e.on ? (on && t < 1.6 ? D.ease(D.u(t, 0.1, 1)) : 1) : 0, sp = Math.min(1, e.v / 60); if (e.on){ for (i = 0; i < 26; i++){ var u = mod(T0 * (0.5 + sp * 0.9) + i / 26 * 3.7, 1), dd = (i % 2 ? 1 : -1) * (0.3 + (i * 0.618) % 1), gr = Math.max(0, 1 - hh / 26); if (gr > 0.02){ D.disc(ctx, cx + dd * (12 + 118 * Math.pow(u, 0.7)), py + 2 - 16 * u * (1 - u) - (i % 3) * 7 * u, (6 + 19 * u) * ig, (dk ? "rgba(170,190,220," : "rgba(255,255,255,") + 0.72 * (1 - u) * gr * ig + ")"); } if (hh > 2) D.disc(ctx, cx + dd * 15 * u, yb + 52 + u * 90, 7 + 14 * u, (dk ? "rgba(170,190,220," : "rgba(255,255,255,") + 0.5 * (1 - u) * Math.min(1, hh / 30) + ")"); } }
        /* traits de vitesse */
        if (!e.sol && e.v > 12) for (i = 0; i < 16; i++){ var ln = 8 + 44 * Math.min(1, e.v / vmx), sx = X0 + 62 + ((i * 0.618) % 1) * (SW - 70), ys = mod(i * 71 + sc * 2.1 + T0 * 60 * Math.min(1, e.v / vmx), SH + 70) - 60; if (Math.abs(sx - cx) > 62 && (sx < cx || sx > cx + 168)) D.line(ctx, [[sx, Y0 + ys], [sx, Y0 + ys + ln]], dk ? "rgba(190,215,250,.25)" : "rgba(255,255,255,.85)", 1.6); }
        var vib = e.on && !G.fige ? Math.sin(T0 * 61) * 0.5 : 0; flamme(ctx, cx + vib, yb - 1, ig * (26 + 62 * Math.sqrt(M.F / 3000)), 1, T0); fusee(ctx, cx + vib, yb, 1, M, e, dk, T0);
        ctx.restore(); });
      /* altimètre, à gauche */
      var ax = X0 + 8, ay = Y0 + 34, aw = 46, ah = 176, am = ay + ah * 0.62, pa = D.nice(Math.max(1, vmx / 3)), ppm = 46 / pa, j0 = Math.floor((hh - (ah) / ppm) / pa), j; D.raw(ctx, function(){ D.rr(ctx, ax, ay, aw, ah, 8); ctx.fillStyle = dk ? "rgba(12,24,46,.72)" : "rgba(255,255,255,.82)"; ctx.fill(); ctx.save(); D.rr(ctx, ax, ay, aw, ah, 8); ctx.clip(); for (j = j0; j < j0 + 12; j++){ var v = j * pa, yv = am - (v - hh) * ppm; if (v < 0 || yv < ay - 10 || yv > ay + ah + 10) continue; D.line(ctx, [[ax + aw - 9, yv], [ax + aw, yv]], dk ? "#9fb4d6" : "#5f6b7a", 1.6); D.line(ctx, [[ax + aw - 5, yv - 23], [ax + aw, yv - 23]], dk ? "#9fb4d6" : "#5f6b7a", 1.1); } ctx.restore(); });
      for (j = j0; j < j0 + 12; j++){ var v2 = j * pa, y2 = am - (v2 - hh) * ppm; if (v2 < 0 || y2 < ay + 9 || y2 > ay + ah - 9 || Math.abs(y2 - am) < 21) continue; D.T(ctx, v2 >= 1e4 ? D.nz(v2 / 1e3, 1) + "k" : D.fx(v2, 0), ax + aw - 12, y2, {s: 12.2, w: 700, c: D.MUT, a: "right"}); }
      D.T(ctx, "altitude", ax, ay - 12, {s: 13, w: 800, a: "left"}); D.tag(ctx, hh >= 1e4 ? D.fx(hh / 1e3, 1) + " km" : D.fx(hh, 0) + " m", ax + 1, am, {s: 13.5, a: "left", bg: dk ? "#2f6fbe" : CV});
      /* réservoir : combien il reste */
      var R = G.res, lx = ax + aw + 8, lw = R[0] - 12 - lx, sxx = mob ? 13 : 14, ty = R[1] + R[3] + 2; D.T(ctx, mob ? "reste" : "carburant", R[0] - 14, ty - 70, {s: sxx - 0.5, w: 700, a: "right"}); D.T(ctx, f1(e.fu) + " kg", R[0] - 14, ty - 52, {s: sxx + 1.5, w: 800, a: "right", c: CF}); 
      /* forces : même échelle, depuis un même point */
      var Lf = M.F <= 1250 ? M.F * 0.118 : 147.5 + (M.F - 1250) * 0.02, ks = Lf / M.F, fx = cx + 74, fo = Y0 + 190, P = e.m * g, Fe = e.on ? M.F * ig2() : 0; function ig2(){ return 1; }
      if (Fe > 0) D.arrow(ctx, fx, fo, fx, fo - Lf, CF, 6, 17); D.arrow(ctx, fx, fo, fx, fo + Math.max(16, P * ks), CP, 6, Math.min(15, Math.max(11, P * ks * 0.5))); D.disc(ctx, fx, fo, 5, CP); G.fx = fx; G.fy = e.on ? fo - Lf : -99;
      if (Fe > 0){ var ly = Math.min(fo - Lf + 20, fo - 42); D.T(ctx, "poussée", fx + 13, ly, {s: 13, w: 700, a: "left"}); D.T(ctx, D.fx(M.F, 0) + " N", fx + 13, ly + 19, {s: 16.5, w: 800, a: "left", c: CF}); } else D.T(ctx, "moteur éteint", Math.min(fx + 88, X0 + SW - 12), fo - 24, {s: 13, w: 800, a: "right"});
      D.T(ctx, "poids", fx + 13, fo + 11, {s: 13, w: 700, a: "left"}); D.T(ctx, D.fx(P, 0) + " N", fx + 13, fo + 29, {s: 16.5, w: 800, a: "left"}); D.T(ctx, "masse", fx + 13, fo + 60, {s: 13, w: 700, a: "left"}); D.T(ctx, f1(e.m) + " kg", fx + 13, fo + 78, {s: 16.5, w: 800, a: "left", c: CV});
      if (!on && e.on && !drag) D.appel(ctx, fx, fo - Lf + 2, 9, CF, T0); if (!on && e.on){ D.dot(ctx, fx, fo - Lf + 1, CF, 7); }
      if (on && t > 1.6 && t < 20.4) D.T(ctx, t < 13.6 ? "film ralenti 2 fois" : G.fige ? "arrêt sur image" : "vitesse réelle", X0 + SW - 12, Y0 + 15, {s: 12.5, w: 700, a: "right", c: D.MUT}); else if (on && t >= 20.4) D.T(ctx, "vitesse réelle", X0 + SW - 12, Y0 + 15, {s: 12.5, w: 700, a: "right", c: D.MUT});
      /* ---- carte : formule vivante et a(t) ---- */
      var gy0 = 406, gh = H - gy0 - 10; D.card(ctx, 10, gy0, W - 20, gh); var fs = mob ? 16 : 18, ey = gy0 + 26;
      if (e.sol) D.fit(ctx, ["poussée " + D.fx(M.F, 0) + " N, poids " + D.fx(P, 0) + " N : elle ne bouge pas", D.fx(M.F, 0) + " N contre " + D.fx(P, 0) + " N : immobile"], W / 2, ey, W - 50, {s: 15.5, w: 800}); else if (!e.on) D.eq(ctx, ["a = −", "g", " = ", ["−9,81 m/s²", CA]], W / 2, ey, {s: fs + 1, a: "center"});
      else D.eq(ctx, ["a = ", {f: [[["F", CF]], [["m", CV]]]}, " − g = ", {f: [[[D.fx(M.F, 0), CF]], [[f1(e.m), CV]]]}, " − 9,81 = ", [sg(e.a) + " m/s²", CA]], W / 2, ey, {s: fs, a: "center", mx: W - 44});
      var ymx = Math.max(10, M.fly ? M.a1 : 10) * 1.12, st = D.nice(ymx / 2.6), yt = [], xs = D.nice(M.x1 / 4.1), xt = [], i; for (i = 0; i <= ymx; i += st) yt.push([i, D.nz(i, 1)]); for (i = 0; i <= M.x1 + 1e-9; i += xs) xt.push([i, D.nz(i, 2)]); var mn = -Math.max(14, ymx * 0.27);
      var A = G.A = D.plot(ctx, {L: 54, R: W - 28, T: gy0 + 72, B: H - 42, x0: 0, x1: M.x1, y0: mn, y1: ymx, xt: xt, yt: yt}); D.T(ctx, mob ? "accél. (m/s²)" : "accélération (m/s²)", 24, gy0 + 57, {s: 12.5, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "temps (s)", W - 26, H - 20, {s: 12.5, w: 700, c: D.MUT, a: "right"}); D.line(ctx, [[A.L, A.Y(0)], [A.R, A.Y(0)]], D.MUT, 1.2);
      var tr = on && t >= 20.4 ? M.tb - 1e-6 : tau; function courbe(x1, col, w){ var pts = [], n = 90, z; if (M.fly){ if (M.tL > 0) D.line(ctx, [[A.X(0), A.Y(0)], [A.X(Math.min(x1, M.tL)), A.Y(0)]], col, w); for (z = 0; z <= n; z++){ var x = D.lerp(M.tL, Math.min(x1, M.tb - 1e-6), z / n); if (x1 >= M.tL) pts.push([A.X(x), A.Y(M.F / (M.mt - M.q * x) - g)]); } if (pts.length) D.line(ctx, pts, col, w); if (x1 > M.tb) D.line(ctx, [[A.X(M.tb), A.Y(-g)], [A.X(Math.min(x1, M.Tr)), A.Y(-g)]], col, w); } else D.line(ctx, [[A.X(0), A.Y(0)], [A.X(x1), A.Y(0)]], col, w); }
      if (!on && M.fly) courbe(M.fin, D.rgba(CA, 0.25), 2.4); courbe(tr, CA, 3.4); if (M.fly && tr > M.tb) D.line(ctx, [[A.X(M.tb), A.Y(M.a1)], [A.X(M.tb), A.Y(-g)]], D.rgba(CA, 0.45), 1.4, [3, 4]);
      if (M.fly && M.a0 > 0 && (on ? t > 3.4 : true)){ D.dot(ctx, A.X(0), A.Y(M.a0), CA, 4.5); D.T(ctx, sg(M.a0), A.X(0) + 9, A.Y(M.a0) + (A.Y(M.a0) + 34 > A.Y(0) ? -14 : 15), {s: 14.5, w: 800, c: CA, a: "left", halo: true}); } if (M.fly && tr >= M.tb - 1e-4){ D.dot(ctx, A.X(M.tb), A.Y(M.a1), CA, 4.5); D.T(ctx, sg(M.a1), A.X(M.tb) + 11, A.Y(M.a1) + 2, {s: 14.5, w: 800, c: CA, a: "left", halo: true}); } if (M.fly && tr > M.tb) D.T(ctx, D.pick(ctx, ["moteur éteint : −9,81", "−9,81"], 13.5, 800, A.R - A.X(M.tb) - 12), A.R, A.Y(0) - 12, {s: 13.5, w: 800, c: CA, a: "right"});
      if (!e.bas) { if (!on && !play) D.appel(ctx, A.X(tau), A.Y(e.a), 9, CA, T0); D.dot(ctx, A.X(Math.min(tau, M.x1)), A.Y(e.a), CA, 7); }
      V.end();
      var N0 = M.a0 > 0, N1 = M.fly; var w0 = on && t < 3.4, w1 = on && t < 13.6; ro.set(0, w0 ? "?" : N0 ? D.fx(M.a0, 1) + " m/s²" : "0 (au sol)"); ro.set(1, w1 ? "?" : N1 ? D.fx(M.a1, 1) + " m/s²" : "0 (au sol)"); ro.set(2, D.fx(M.tb, 1) + " s"); ro.set(3, w1 ? "?" : M.fly ? D.fx(M.vb, M.vb < 1 ? 2 : M.vb < 10 ? 1 : 0) + " m/s" : "0 m/s"); ro.set(4, w1 ? "?" : !M.fly ? "0 m" : M.hm >= 1e5 ? D.fx(M.hm / 1e3, 0) + " km" : D.fx(M.hm, M.hm < 1 ? 2 : M.hm < 10 ? 1 : 0) + " m");
      if (!M.fly) nt("F = " + D.fx(M.F, 0) + " N ne dépasse pas m·g = " + D.fx(M.m0 * g, 0) + " N, même réservoir vide : la fusée reste posée, le sol la porte.", "warn"); else if (M.hm >= 1e5) nt("Plus de 100 km d'altitude : en vrai, l'air freinerait beaucoup cette fusée et g diminuerait. Le calcul les ignore, c'est un cas théorique.", "warn"); else if (M.tL > 0.05) nt("Au départ, le poids vaut " + D.fx(M.mt * g, 0) + " N, plus que F = " + D.fx(M.F, 0) + " N. La fusée attend " + D.fx(M.tL, 1) + " s, le temps de brûler assez de carburant, puis décolle. (Modèle simplifié : g constant, pas de frottement de l'air.)", "warn"); else nt("ΣF = F − m·g = m·a. Poussée " + D.fx(M.F, 0) + " N, poids au départ " + D.fx(M.mt * g, 0) + " N. (Modèle simplifié : F et g constants, pas de frottement de l'air.)", ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (play && drag !== "t"){ var M = calc(); if (pad0 > 0) pad0 -= dt; else if (tau < M.fin) tau = Math.min(M.fin, tau + dt * (M.tb / D.clamp(M.tb, 4, 8))); else if ((hold += dt) > 2.2){ hold = 0; tau = 0; pad0 = 0.5; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c03-fusee> */

SFA.sim({
  id: "p5-c03-ascenseur", ch: "c03", tag: "Poids apparent",
  titre: "L'ascenseur et la balance : le poids apparent",
  resume: "Accélération de la cabine → indication de la balance.",
  but: "Une personne se tient sur une balance à aiguille dans une cabine vitrée. Lance le trajet (ou choisis un étage) et regarde l'aiguille au démarrage, à vitesse constante et au freinage. En mode manuel, règle toi-même l'accélération, jusqu'au câble rompu (a = −g). Glisse sur la scène pour tourner autour de la cabine.",
  aRetenir: "La balance mesure la réaction normale N : N − m·g = m·a, donc N = m·(g + a) (a positif vers le haut). a > 0 : plus lourd ; a = 0 : poids normal ; a = −g : N = 0, impondérabilité.",
  piege: "La balance ne donne pas la vitesse : monter ou descendre à vitesse constante donne la même lecture. C'est le signe de l'accélération qui compte (monter en freinant donne a < 0, comme descendre en accélérant).",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.95});
    if (c.W < 470){ c.ratio = 1.15; c.resize(); }
    var gr = k.canvas(0, {ratio: 0.3});
    if (gr.W < 470){ gr.ratio = 0.5; gr.resize(); }
    var g = P5.g, HF = 3, NF = 5, AA = 2, VMAX = 3;
    var st = {y: 0, v: 0, mode: "auto", goal: null, target: null, door: 1, wait: 0, t: 0, hist: [], needle: 1, nv: 0, yaw: -0.5, pitch: 0.16, flag: ""};
    var fl = k.seg("Aller à l'étage", [[0, "RDC"], [1, "1"], [2, "2"], [3, "3"], [4, "4"], [5, "5"]], -1, function(v){ goFloor(+v); });
    var a = k.slider("Accélération de la cabine (+ : vers le haut)", -12, 6, 0.05, 0, "m/s²", function(){ manual(); });
    var m = k.slider("Masse de la personne", 40, 100, 1, 70, "kg");
    var bTrip = k.button("▶ Monter au 5e étage", function(){ goFloor(st.target === NF || (st.target === null && st.y > NF * HF / 2) ? 0 : NF); }, true);
    k.button("Démarrage en montée", function(){ manual(); a.set(2); });
    k.button("Vitesse constante", function(){ manual(); a.set(0); });
    k.button("Câble rompu", function(){ manual(); a.set(-9.81); });
    var ro = k.readouts(["Poids réel m·g", "Réaction N", "La balance indique", "N / (m·g)"]);
    var nt = k.note("", "");
    function manual(){ st.mode = "man"; st.goal = null; st.target = null; st.door = 0; fl.set(-1); }
    function goFloor(f){ st.mode = "auto"; if (Math.abs(st.v) > 0.05 && st.goal === null){ st.goal = null; } st.target = f; st.goal = f * HF; st.wait = 0; fl.set(f); }
    /* commande automatique (comme un vrai ascenseur) : démarrage à +AA, palier à VMAX, freinage pour s'arrêter pile à l'étage */
    function control(h){
      if (st.mode !== "auto"){ return a.value; }
      if (st.goal === null) return 0;
      if (st.door > 0.01) return 0;                                  /* on attend que les portes soient fermées */
      var d = st.goal - st.y, s = d >= 0 ? 1 : -1, vt = st.v * s, ad = Math.abs(d);
      if (ad < 0.003 && Math.abs(st.v) < 0.04){ st.y = st.goal; st.v = 0; st.goal = null; return 0; }
      if (vt < 0) return s * AA;
      var ds = vt * vt / (2 * AA);
      if (ds >= ad - 1e-4){ var req = vt * vt / (2 * Math.max(ad, 1e-4)); return -s * Math.min(req, 1.3 * AA); }
      if (vt < VMAX - 1e-6) return s * Math.min(AA, (VMAX - vt) / h);
      return 0;
    }
    var lp = k.loop(function(dt){
      var n = 4, h = dt / n;
      for (var i = 0; i < n; i++){
        var acc = control(h);
        if (st.mode === "auto"){ a.set(Math.round(acc * 100) / 100); acc = a.value; }
        st.v += acc * h; st.y += st.v * h; st.t += h;
        if (st.mode === "auto" && st.goal === null){ st.v = 0; }
      }
      /* portes : s'ouvrent à l'arrêt en mode automatique */
      var stopped = st.mode === "auto" && st.goal === null && Math.abs(st.v) < 1e-3;
      st.door += (stopped ? 1 : -1) * dt * 1.6; st.door = Math.max(0, Math.min(1, st.door));
      if (stopped && st.target !== null && st.door >= 1) { st.target = null; fl.set(-1); }
      /* aiguille de la balance : petit ressort amorti (elle suit N avec un léger retard, comme une vraie) */
      var goalN = Math.max(0, g + a.value) / g;
      st.nv += ((goalN - st.needle) * 260 - st.nv * 26) * dt; st.needle += st.nv * dt;
      st.hist.push({t: st.t, a: a.value, v: st.v, n: Math.max(0, g + a.value) / g});
      while (st.hist.length && st.hist[0].t < st.t - 12.5) st.hist.shift();
      var tx = (st.target === NF || (st.target === null && st.y > NF * HF / 2)) ? "▶ Redescendre au RDC" : "▶ Monter au 5e étage"; if (bTrip.textContent !== tx) bTrip.textContent = tx;
      k.redraw();
    });
    lp.play();
    P5d.orbit(c, k, st, {p0: -0.25, p1: 0.9});
    function phase(){
      var A = a.value, v = st.v, ev = 0.03;
      if (Math.abs(A + g) < 0.06) return ["Chute libre : a = −g", S.draw.palette.red, "La personne et la balance tombent ensemble : N = 0, impondérabilité."];
      if (A < -g) return ["a < −g : plaquée au plafond", S.draw.palette.red, "La cabine descend plus vite qu'en chute libre : N = 0 sur la balance."];
      if (Math.abs(A) < 0.03){
        if (Math.abs(v) < ev) return ["À l'arrêt", "#13233a", "a = 0 : N = P. La balance indique la vraie masse."];
        return [(v > 0 ? "▲ Montée" : "▼ Descente") + " à vitesse constante", S.draw.palette.green, "a = 0 : N = P, comme à l'arrêt. La vitesse ne change rien."];
      }
      if (A > 0) return [v < -ev ? "▼ Freinage en descendant" : "▲ Démarrage vers le haut", S.draw.palette.acc, "a vers le haut : la balance indique plus que la masse."];
      return [v > ev ? "▲ Freinage en montant" : "▼ Démarrage vers le bas", S.draw.palette.amber, "a vers le bas : la balance indique moins que la masse."];
    }
    function dial(x, y, r, kg, mass){
      var ctx = c.ctx, pal = S.draw.palette, MAX = 160;
      ctx.save();
      ctx.fillStyle = "#13233a"; P5x.rr(ctx, x - r - 12, y - r - 30, 2 * r + 24, 2 * r + 64, 12); ctx.fill();
      S.draw.text(c, "BALANCE", x - r - 2, y - r - 17, {align: "left", size: 10, color: "#9fb0c6", weight: 800});
      if (r > 40) S.draw.text(c, "m = " + S.fmt(mass, 0) + " kg", x + r + 2, y - r - 17, {align: "right", size: 10, color: "#9fb0c6", weight: 700});
      var gd = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); gd.addColorStop(0, "#ffffff"); gd.addColorStop(1, "#dfe5ec");
      ctx.fillStyle = gd; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 2; ctx.stroke();
      var A0 = Math.PI * 0.75, A1 = Math.PI * 2.25;
      function ang(q){ return A0 + (A1 - A0) * Math.max(0, Math.min(1.03, q / MAX)); }
      /* zone de la vraie masse */
      ctx.strokeStyle = "rgba(36,119,90,.35)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r * 0.8, ang(mass - 1.5), ang(mass + 1.5)); ctx.stroke();
      for (var q = 0; q <= MAX; q += 5){ var an = ang(q), big = q % 20 === 0; ctx.strokeStyle = big ? "#13233a" : "#8a95a3"; ctx.lineWidth = big ? 2 : 1;
        ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * (big ? 0.74 : 0.82), y + Math.sin(an) * r * (big ? 0.74 : 0.82)); ctx.lineTo(x + Math.cos(an) * r * 0.9, y + Math.sin(an) * r * 0.9); ctx.stroke();
        if (big && r > 40) S.draw.text(c, "" + q, x + Math.cos(an) * r * 0.58, y + Math.sin(an) * r * 0.58, {size: 9.5, color: "#2c3a4e", weight: 700}); }
      var an2 = ang(kg); ctx.strokeStyle = pal.red; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - Math.cos(an2) * r * 0.12, y - Math.sin(an2) * r * 0.12); ctx.lineTo(x + Math.cos(an2) * r * 0.86, y + Math.sin(an2) * r * 0.86); ctx.stroke();
      ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
      S.draw.text(c, "kg", x, y + r * 0.42, {size: 10, color: "#5f6b7a"});
      ctx.restore();
    }
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, A = a.value, M = m.value, N = Math.max(0, M * (g + A)), P = M * g, small = c.W < 470;
      var yc = st.y, door = st.door;
      ctx.fillStyle = P5x.lin(ctx, 0, 0, 0, c.H, [[0, "#e7edf4"], [1, "#d6dee8"]]); ctx.fillRect(0, 0, c.W, c.H);
      var cam = {yaw: st.yaw, pitch: st.pitch, dist: 8.6, target: [0.2, yc + 1.25, 0], focal: Math.min(c.H * 1.7, c.W * 1.75), cx: c.W * (c.W < 470 ? 0.42 : 0.5), cy: c.H * 0.54};
      var sc = P5d.scene(c, cam), n0 = Math.floor((yc - 5) / HF), n1 = Math.floor((yc + 7) / HF), i, n;
      /* cage : mur du fond, poteaux, poutres, paliers d'étage */
      for (n = n0; n <= n1; n++){
        var y0 = n * HF, y1 = y0 + HF;
        sc.poly([[-1.35, y0, -1.4], [1.35, y0, -1.4], [1.35, y1, -1.4], [-1.35, y1, -1.4]], n % 2 ? "#c9ced6" : "#d3d8df", {bias: 0.5});
        sc.poly([[-1.35, y0, -1.4], [-1.35, y0, 1.3], [-1.35, y0 + 0.25, 1.3], [-1.35, y0 + 0.25, -1.4]], "#9aa3af");
        [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]].forEach(function(q){ sc.tube([q[0], y0, q[1]], [q[0], y1, q[1]], 0.14, "#5f6b7a", {butt: true}); });
        sc.tube([-1.3, y0, 1.3], [1.3, y0, 1.3], 0.12, "#6b7685"); sc.tube([1.3, y0, -1.3], [1.3, y0, 1.3], 0.12, "#6b7685"); sc.tube([-1.3, y0, -1.3], [1.3, y0, -1.3], 0.12, "#6b7685");
        /* palier (dalle d'étage à gauche) avec garde-corps */
        sc.box([-3.6, y0 - 0.18, 0.4], [2.2, 0.18, 1.9], ["#b9c0ca", "#b9c0ca", "#b9c0ca", "#b9c0ca", "#e4e7eb", "#9aa3af"]);
        sc.tube([-5.8, y0 + 1, 2.3], [-1.45, y0 + 1, 2.3], 0.05, "#8a95a3"); sc.tube([-5.8, y0, 2.3], [-5.8, y0 + 1, 2.3], 0.05, "#8a95a3"); sc.tube([-1.45, y0, 2.3], [-1.45, y0 + 1, 2.3], 0.05, "#8a95a3");
        if (n >= 0) sc.label([-0.2, y0 + 2.3, -1.38], n === 0 ? "RDC" : "Étage " + n, "#5f6b7a", {size: 11});
      }
      /* contrepoids (descend quand la cabine monte) */
      var ycw = -yc + 9;
      sc.box([0.85, ycw, -1.15], [0.35, 0.7, 0.12], "#8a6d4f");
      sc.tube([0.85, ycw + 0.7, -1.15], [0.85, yc + 14, -1.15], 0.04, "#3b4250");
      /* cabine : plancher, plafond, montants, parois vitrées, portes coulissantes */
      sc.box([0, yc + 0.06, 0], [1.05, 0.06, 1.05], ["#4b5563", "#4b5563", "#4b5563", "#4b5563", "#9aa6b6", "#374151"]);
      sc.box([0, yc + 2.5, 0], [1.05, 0.07, 1.05], ["#4b5563", "#4b5563", "#4b5563", "#4b5563", "#6b7685", "#e9edf2"]);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function(q){ sc.tube([q[0], yc + 0.1, q[1]], [q[0], yc + 2.45, q[1]], 0.07, "#374151", {butt: true}); });
      sc.poly([[-1, yc + 0.12, -1], [1, yc + 0.12, -1], [1, yc + 2.44, -1], [-1, yc + 2.44, -1]], "#bcd6ee", {alpha: 0.38, stroke: "rgba(120,150,180,.5)"});
      sc.poly([[-1, yc + 0.12, -1], [-1, yc + 0.12, 1], [-1, yc + 2.44, 1], [-1, yc + 2.44, -1]], "#bcd6ee", {alpha: 0.28, stroke: "rgba(120,150,180,.5)"});
      sc.poly([[1, yc + 0.12, -1], [1, yc + 0.12, 1], [1, yc + 2.44, 1], [1, yc + 2.44, -1]], "#bcd6ee", {alpha: 0.28, stroke: "rgba(120,150,180,.5)"});
      sc.tube([-0.9, yc + 0.95, -0.95], [0.9, yc + 0.95, -0.95], 0.04, "#c7ced8");
      var dw = 0.5 * (1 - door) + 0.02;
      [[-1, -1 + dw * 2], [1 - dw * 2, 1]].forEach(function(q){ sc.poly([[q[0], yc + 0.12, 1.01], [q[1], yc + 0.12, 1.01], [q[1], yc + 2.44, 1.01], [q[0], yc + 2.44, 1.01]], "#cfe0f1", {alpha: 0.3, stroke: "rgba(90,110,135,.7)", lw: 1.4}); });
      sc.tube([0, yc + 2.57, 0], [0, yc + 14, 0], 0.05, "#2c3340");
      /* balance et personne */
      sc.box([0.05, yc + 0.155, 0.1], [0.24, 0.035, 0.2], ["#f2f4f7", "#e5e8ec", "#e5e8ec", "#e5e8ec", "#ffffff", "#9aa3af"]);
      var Nr = N / P, sq = Math.max(-0.06, Math.min(0.1, (Nr - 1) * 0.05)), lift = A < -g - 0.06 ? Math.min(0.4, 0.15 + (-g - A) * 0.08) : 0, flt = Math.max(0, Math.min(1, 1 - Nr));
      var arm = 0.5 + flt * 0.32, el = 0.63 + flt * 0.12;
      P5d.person(sc, {at: [0.05, yc + 0.19 + lift, 0.08], face: 0, h: 1.72 * (1 - sq * 0.5), shirt: "#e0a43a", pants: "#4a5568", hair: "#3a2a1e",
        pose: {kneeL: [-0.07, 0.27 - sq * 0.4, 0.02 + sq * 0.6], kneeR: [0.07, 0.27 - sq * 0.4, 0.02 + sq * 0.6], elL: [-0.17 - flt * 0.05, el, -0.01], elR: [0.17 + flt * 0.05, el, -0.01], haL: [-0.18 - flt * 0.1, arm, 0.03], haR: [0.18 + flt * 0.1, arm, 0.03]}, shadow: false});
      /* forces sur la personne (échelle : P ↔ 1,1 m) et accélération de la cabine */
      var u = 1.1 / P, bx = 0.05, bz = 0.55, by = yc + 1.15 + lift;
      sc.arrow([bx - 0.38, by, bz], [bx - 0.38, by - P * u, bz], pal.ink, "P = " + S.fmt(P, 0) + " N", {w: 4, size: 11.5});
      if (N > 0.5) sc.arrow([bx + 0.38, yc + 0.25, bz], [bx + 0.38, yc + 0.25 + Math.min(2.4, N * u), bz], pal.acc, "N = " + S.fmt(N, 0) + " N", {w: 4, size: 11.5});
      if (Math.abs(A) > 0.05) sc.arrow([1.75, yc + 1.25, 0.8], [1.75, yc + 1.25 + Math.max(-1.8, Math.min(1.8, A * 0.25)), 0.8], pal.green, "a", {w: 3.6});
      if (Math.abs(st.v) > 0.05) sc.arrow([2.25, yc + 1.25, 0.8], [2.25, yc + 1.25 + Math.max(-1.8, Math.min(1.8, st.v * 0.3)), 0.8], pal.teal, "v", {w: 3.6});
      sc.draw();
      /* lecture de la phase */
      var ph = phase();
      P5d.card(c, 10, 10, ph[0], [ph[2].length > 46 && small ? ph[2].slice(0, 44) + "…" : ph[2], "N = m(g + a) = " + S.fmt(M, 0) + " × (" + S.fmt(g, 2) + " " + (A < 0 ? "− " : "+ ") + S.fmt(Math.abs(A), 2) + ") = " + S.fmt(N, 0) + " N"], ph[1], {size: small ? 10.5 : 11.5, maxW: small ? c.W * 0.62 : c.W * 0.66});
      /* balance à aiguille + affichage */
      var r = small ? 34 : 52, dx = c.W - r - 22, dy = small ? c.H - r - 50 : r + 42;
      dial(dx, dy, r, st.needle * M, M);
      S.draw.text(c, S.fmt(N / g, 1) + " kg", dx, dy + r + 18, {size: small ? 15 : 17, color: "#ffffff", weight: 800});
      /* indicateur d'étage */
      var flr = Math.round(yc / HF), arrow = st.v > 0.05 ? "▲ " : st.v < -0.05 ? "▼ " : "";
      S.draw.display(c, arrow + (flr === 0 ? "RDC" : flr), 58, c.H - 34, {w: 92, h: 40, size: 16, caption: "ÉTAGE", screen: "#1f2937", color: "#ffb347"});
      S.draw.label(c, "v = " + S.fmt(st.v, 2) + " m/s", 116, c.H - 34, {align: "left", color: pal.teal, size: 11.5});
      P5d.grabHint(c, small ? "Glisse : vue" : "Glisse pour tourner autour de la cabine");
      /* graphes a(t), v(t), indication de la balance */
      gr.clear(); var gx = gr.ctx, Lm = gr.W < 470 ? 44 : 58, Rm = 12, T0 = 6, gap = 6, sh = (gr.H - T0 - 16 - 2 * gap) / 3, pw = gr.W - Lm - Rm, t1 = st.t, tA = t1 - 12;
      var strips = [["a (m/s²)", pal.amber, -12, 6, function(p){ return p.a; }, S.fmt(A, 2) + " m/s²"], ["v (m/s)", pal.teal, -6, 6, function(p){ return Math.max(-6, Math.min(6, p.v)); }, S.fmt(st.v, 2) + " m/s"], ["balance (kg)", pal.acc, 0, 160, function(p){ return p.n * M; }, S.fmt(N / g, 1) + " kg"]];
      strips.forEach(function(s, j){
        var y0 = T0 + j * (sh + gap), Y = function(v){ return y0 + sh - (v - s[2]) / (s[3] - s[2]) * sh; }, X = function(t){ return Lm + (t - tA) / 12 * pw; };
        gx.fillStyle = "#f5f7fa"; gx.fillRect(Lm, y0, pw, sh);
        var ref = j === 2 ? M : 0; gx.strokeStyle = j === 2 ? "rgba(36,119,90,.7)" : "#c3cbd5"; gx.lineWidth = 1; gx.setLineDash(j === 2 ? [5, 4] : []); gx.beginPath(); gx.moveTo(Lm, Y(ref)); gx.lineTo(Lm + pw, Y(ref)); gx.stroke(); gx.setLineDash([]);
        if (j === 2) S.draw.text(gr, "m = " + S.fmt(M, 0) + " kg", Lm + pw * 0.3, Y(ref) - 7, {align: "left", size: 9.5, color: pal.green});
        gx.strokeStyle = s[1]; gx.lineWidth = 2; gx.beginPath(); st.hist.forEach(function(p, q){ var xx = X(p.t), yy = Y(Math.max(s[2], Math.min(s[3], s[4](p)))); if (q) gx.lineTo(xx, yy); else gx.moveTo(xx, yy); }); gx.stroke();
        S.draw.text(gr, s[0], 6, y0 + sh / 2, {align: "left", size: 10.5, color: s[1]});
        S.draw.text(gr, s[5], Lm + pw - 4, y0 + 9, {align: "right", size: 10.5, color: s[1]});
      });
      S.draw.text(gr, "12 dernières secondes →", Lm + pw, gr.H - 6, {align: "right", size: 9.5, color: pal.grey});
      ro.set(0, S.fmt(P, 0) + " N"); ro.set(1, S.fmt(N, 0) + " N"); ro.set(2, S.fmt(N / g, 1) + " kg"); ro.set(3, S.fmt(N / P, 2));
      if (Math.abs(A + g) < 0.06) nt.set("a ≈ −g : chute libre, N ≈ 0 : la personne et la balance tombent ensemble, la balance indique ≈ 0 kg (impondérabilité).", "warn");
      else if (A < -g) nt.set("a < −g : la cabine descend plus vite qu'en chute libre ; la personne est plaquée au plafond et la balance indique 0 (N = 0 sur la balance).", "bad");
      else if (A > 0) nt.set("a > 0 (vers le haut) : la balance indique " + S.fmt(N / g, 1) + " kg, plus que " + S.fmt(M, 0) + " kg : la cabine monte en accélérant ou descend en freinant.", "");
      else if (A < 0) nt.set("a < 0 (vers le bas) : la balance indique " + S.fmt(N / g, 1) + " kg : la cabine monte en freinant ou descend en accélérant.", "");
      else nt.set("a = 0 : N = m·g, la balance indique la masse " + S.fmt(M, 0) + " kg, que la cabine soit à l'arrêt, monte ou descende à vitesse constante." + (st.mode === "man" ? " <small>(Mode manuel : la cage est supposée assez haute pour ne jamais en atteindre le bout.)</small>" : ""), "ok");
    });
  }
});
