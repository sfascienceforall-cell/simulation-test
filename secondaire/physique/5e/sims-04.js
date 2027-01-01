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
/* flèche (vecteur, sens) ; M.vec ajoute le nom sous une flèche : nom "F", o.i indice, o.dx, o.dy décalage du nom */
M.fl = function(ctx, x0, y0, x1, y1, c, w, h){ var L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); if (L < 1) return; w = w || 2; h = Math.min(h || 6 + w * 2.6, L); X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = ctx.fillStyle = M.col(ctx, c); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * h * 0.75, y1 - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, x1, y1, a, h, h * 0.40); ctx.restore(); }); };
M.nomvec = function(ctx, n, i, x, y, s, c, a){ var w = M.w(ctx, "*" + n + "*", s), wi = i ? M.w(ctx, "_{" + i + "}", s) : 0, x0 = a === "center" ? x - (w + wi) / 2 : a === "right" ? x - w - wi : x; M.T(ctx, "*" + n + "*" + (i ? "_{" + i + "}" : ""), x0, y, {s:s, c:c}); M.fl(ctx, x0 + 1, y - s * 0.56, x0 + w + 1, y - s * 0.56, c, Math.max(1, s * 0.07), s * 0.32); return w + wi; };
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
/* Chapitre 4 · Troisième loi de Newton et quantité de mouvement */
/* <v8 p5-c04-chocs> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un banc de chocs sur une table ; ressort (choc élastique) ou pâte à modeler (choc mou) ; p et Ec en barres empilées par chariot */
var Q = D.Q, H = 620, BL = "#2f6fc4", RG = "#d8503f", CH = "#e8902a", nz = function(v){ return D.nz(Math.abs(v) < 5e-7 ? 0 : v, 2); };
SFA.sim({
  id: "p5-c04-chocs", ch: "c04", tag: "Classique",
  titre: "Deux chariots sur un rail : p se conserve, pas toujours Ec",
  resume: "Un ressort, puis de la pâte à modeler entre deux chariots : la quantité de mouvement totale ne change jamais, l'énergie cinétique si.",
  but: "Attrape une flèche de vitesse et étire-la, puis lâche : le choc part. Glisse la maquette pour la tourner. Change les masses et le type de choc (0 = choc mou, les chariots restent collés ; 1 = choc élastique) et compare p et Ec avant et après.",
  aRetenir: "Dans un système isolé, la quantité de mouvement totale p = m₁v₁ + m₂v₂ se conserve toujours. L'énergie cinétique ne se conserve que dans un choc élastique ; sinon, elle diminue (chaleur, déformation).",
  piege: "« Rien ne se perd » ne veut pas dire que Ec se conserve : dans un choc mou, une partie de l'énergie cinétique est transformée en chaleur et en déformation. La quantité de mouvement totale du système isolé, elle, ne change pas.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {h: []}, mem = {}, drag = null, orb = Q.orbite(c), tau = -1.7, TA = 1.7;
    var m1 = k.slider("Masse du chariot 1 (bleu)", 0.5, 5, 0.1, 2, "kg", stop), v1 = k.slider("Vitesse du chariot 1", -4, 6, 0.1, 3, "m/s", stop), m2 = k.slider("Masse du chariot 2 (rouge)", 0.5, 5, 0.1, 1, "kg", stop), v2 = k.slider("Vitesse du chariot 2", -4, 4, 0.1, 0, "m/s", stop), es = k.slider("Type de choc : e (0 mou … 1 élastique)", 0, 1, 0.05, 1, "", stop);
    k.button("Lancer / rejouer", function(){ stop(); }, true);
    var demo = D.demo(k, function(){ orb.remet(); drive(0); }), ro = k.readouts(["Quantité de mvt avant", "Quantité de mvt après", "Ec avant", "Ec après", "Énergie perdue"]), nt = D.note(k), TS = 1.7;
    function stop(){ demo.stop(); TS = 1.7; tau = -TS; }
    function met(a, b, x, y, e){ m1.set(a); v1.set(b); m2.set(x); v2.set(y); es.set(e); }
    /* ---- choc : vitesses après, puis place du choc et échelle du mouvement pour que tout tienne sur le rail ---- */
    var LC = 0.58, D0 = 0.625, LR = 0.97, AS = 1.4;
    function choc(){ var a = +m1.value, b = +m2.value, x = +v1.value, y = +v2.value, e = +es.value, P = a * x + b * y, hit = x - y > 1e-9, u1 = hit ? (P + b * e * (y - x)) / (a + b) : x, u2 = hit ? (P + a * e * (x - y)) / (a + b) : y; return {a: a, b: b, x: x, y: y, e: e, P: P, hit: hit, u1: u1, u2: u2, Eb: (a * x * x + b * y * y) / 2, Ea: (a * u1 * u1 + b * u2 * u2) / 2}; }
    /* durée avant qu'un chariot parti de p à la vitesse v atteigne un bout */
    function bout(p, v){ return Math.abs(v) < 1e-9 ? 1e9 : ((v > 0 ? LR - p : LR + p) / Math.abs(v)); }
    function plan(r){ var best = null, i, x, q; if (!r.hit){ q = Math.min(bout(-0.60, r.x), bout(0.28, r.y), 6); return {xc: 0, s: q / (2 * TS), q: q}; }
      for (i = -40; i <= 40; i++){ x = i * 0.02; q = Math.min(bout(x - D0 / 2, -r.x), bout(x + D0 / 2, -r.y), bout(x - D0 / 2, r.u1), bout(x + D0 / 2, r.u2), 6); if (!best || q > best.q) best = {xc: x, q: q}; } best.s = best.q / TS; return best; }
    function places(r, p, t){ if (!r.hit){ var z = D.clamp(t + TS, 0, 2 * TS) * p.s; return [-0.60 + r.x * z, 0.28 + r.y * z]; } var w = D.clamp(t, -TS, TS) * p.s; return w < 0 ? [p.xc - D0 / 2 + r.x * w, p.xc + D0 / 2 + r.y * w] : [p.xc - D0 / 2 + r.u1 * w, p.xc + D0 / 2 + r.u2 * w]; }
    /* ---- démo : trois chocs ---- */
    function drive(t){ if (t < 8){ TS = 2.9; met(2, 3, 1, 0, 1); tau = t - 2.9; } else if (t < 18.6){ TS = 2.6; met(2, 3, 1, 0, 0); tau = t - 11.4; } else { TS = 2.6; met(2, 2, 1, -4, 0); tau = t - 22.1; } }
    var TI = [[0, "Que garde-t-on dans un choc ?"],
      [3.1, [["Avec un ressort : "], ["tout est gardé", "#0f7a5c"]], ["p reste à 6 kg·m/s, Ec reste à 9 J"]],
      [8, "Et avec de la pâte à modeler ?"],
      [11.7, [["Collés : "], ["3 J perdus", "#c8372d"]], ["Ec passe de 9 J à 6 J"]],
      [15.1, [["Mais p reste à "], ["6 kg·m/s", "#0f7a5c"]], ["p = masse × vitesse = 3 × 2"]],
      [18.6, "Et de face, à 2 et 4 m/s ?", ["4 d'un côté, 4 de l'autre"]],
      [22.4, [["4 − 4 = 0 : "], ["tout s'arrête", "#c8372d"]], ["p est gardée, les 12 J partent en chaleur"]]];
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 32; G.h.forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (orb.geste(type, p, best || p.y > 442)) return; if (type === "move"){ c.cv.style.cursor = best ? "ew-resize" : p.y < 442 ? "grab" : "default"; return; }
      if (type === "down" && best){ stop(); drag = best; }
      if (type === "drag" && drag){ var g = G["c" + drag], a = G.Y.inv(p.x, p.y, g[1])[0], v = Math.round((a - g[0]) / KV * 10) / 10; (drag === 1 ? v1 : v2).set(D.clamp(v, -4, drag === 1 ? 6 : 4)); tau = -TS; }
      if (type === "up" && drag){ drag = null; tau = -TS; } render(); });
    /* ---- objets ---- */
    var Z0 = 0.15, KV = 0.13;
    function roue(x, Y, a, b, z, r, ang){ Y.plan(x, [a, b, z], [1, 0, 0], [0, 0, 1], function(w){ function d(R, col){ w.fillStyle = col; w.beginPath(); w.arc(0, 0, R, 0, 6.2832); w.fill(); } d(r, "#20293a"); d(r * 0.66, "#c9d2de"); w.strokeStyle = "#5d6a7e"; w.lineWidth = r * 0.17; for (var i = 0; i < 3; i++){ var g = -ang + i * 2.0944; w.beginPath(); w.moveTo(0, 0); w.lineTo(Math.cos(g) * r * 0.62, Math.sin(g) * r * 0.62); w.stroke(); } d(r * 0.2, "#39455a"); }); }
    function chariot(x, Y, a, col, m){ var w = 0.155, l = LC / 2, z = Z0, i, n = (m - 0.5) / 0.5, h = 0.035, t = z + 0.265, rr = 0.064, e = 0.18;
      Y.poly(x, [[a - l, -w, Z0 + 0.002], [a + l + 0.02, -w, Z0 + 0.002], [a + l + 0.02, w + 0.01, Z0 + 0.002], [a - l, w + 0.01, Z0 + 0.002]], "#0b1626", 0.28);
      [-e, e].forEach(function(d){ roue(x, Y, a + d, w - 0.02, z + rr, rr, a / rr); });
      Y.boite(x, a - l, -w, z + 0.065, LC, 2 * w, 0.03, D.shade(col, -0.42)); Y.boite(x, a - l + 0.008, -w + 0.006, z + 0.095, LC - 0.016, 2 * w - 0.012, 0.17, col);
      Y.poly(x, [[a - l + 0.03, w - 0.006, z + 0.17], [a + l - 0.03, w - 0.006, z + 0.17], [a + l - 0.03, w - 0.006, z + 0.205], [a - l + 0.03, w - 0.006, z + 0.205]], "rgba(255,255,255,.82)");
      [-e, e].forEach(function(d){ roue(x, Y, a + d, w + 0.012, z + rr, rr, a / rr); });
      for (i = 0; i < n - 1e-6; i++){ var q = Math.min(1, n - i); Y.cyl(x, a, 0, t + i * h, 0.12, h * q * 0.90, "#d9a441", {haut: i % 2 ? "#f0cd83" : "#e9c070"}); } Y.cyl(x, a, 0, t + Math.max(0, n) * h, 0.024, 0.035, "#aeb9c8"); return t + Math.max(0, n) * h + 0.04; }
    /* entre les chariots : ressort (e > 0) ou pâte (e = 0), fixé à l'avant du chariot bleu ; g = vide entre les chariots */
    function tampon(x, Y, a, g, e, ch){ var z = Z0 + 0.18, i, L; if (e > 0.001){ L = Math.min(0.17, g); var P = [], R = 0.060, n = 84; for (i = 0; i <= n; i++){ var f = i / n * 5 * 6.2832; P.push(Y.I(a + 0.01 + (L - 0.03) * i / n, R * Math.cos(f), z + R * Math.sin(f))); } D.line(x, P, "#4a566a", Math.max(2, Y.S * 0.025)); D.line(x, P, "#dfe6ef", Math.max(0.8, Y.S * 0.009)); Y.boite(x, a + L - 0.02, -0.07, z - 0.07, 0.02, 0.14, 0.14, "#8fa0b6"); }
      else { L = Math.min(0.12, g); var r0 = 0.072 * Math.sqrt(0.12 / Math.max(0.03, L)); for (i = 0; i <= 12; i++){ var u = i / 12, r = r0 * (0.72 + 0.28 * Math.sin(Math.PI * u)); Y.plan(x, [a + L * u, 0, z], [0, 1, 0], [0, 0, 1], function(w){ w.fillStyle = D.shade("#8f6bc9", -0.22 + 0.34 * u); w.beginPath(); w.arc(0, 0, r, 0, 6.2832); w.fill(); }); } }
      if (ch > 0.01){ var p = Y.I(a + L / 2, 0.02, z), R2 = Y.S * (0.20 + 0.16 * ch); x.save(); x.globalAlpha *= Math.min(1, ch); x.fillStyle = D.rad(x, p[0], p[1], 0, R2, [[0, "rgba(255,170,60,.95)"], [0.45, "rgba(255,120,40,.45)"], [1, "rgba(255,90,30,0)"]]); x.beginPath(); x.arc(p[0], p[1], R2, 0, 6.2832); x.fill(); x.restore(); } }
    function decor(x, Y, dk){ var i; Y.socle(x, -AS, AS, -0.40, 0.40, {sol: "parquet", ep: 0.13}); Y.poly(x, [[-1.26, -0.10, 0.002], [1.34, -0.10, 0.002], [1.34, 0.27, 0.002], [-1.26, 0.27, 0.002]], "#3b2a17", 0.20);
      [-1.10, -0.06, 0.98].forEach(function(a){ Y.boite(x, a, -0.19, 0, 0.12, 0.38, 0.05, dk ? "#33445e" : "#5d6f88"); }); var al = dk ? "#7f8fa6" : "#c3ccd8"; Y.boite(x, -1.34, -0.18, 0.05, 2.68, 0.36, Z0 - 0.05, al);
      [-0.145, 0.105].forEach(function(b){ Y.poly(x, [[-1.34, b, Z0], [1.34, b, Z0], [1.34, b + 0.04, Z0], [-1.34, b + 0.04, Z0]], dk ? "#5b6a81" : "#98a5b6"); });
      for (i = 0; i <= 52; i++){ var a = -1.30 + i * 0.05, h = i % 10 === 0 ? 0.07 : i % 5 === 0 ? 0.05 : 0.03; Y.poly(x, [[a, 0.18, Z0 - 0.008], [a + (i % 10 ? 0.006 : 0.011), 0.18, Z0 - 0.008], [a + (i % 10 ? 0.006 : 0.011), 0.18, Z0 - 0.008 - h], [a, 0.18, Z0 - 0.008 - h]], dk ? "#16243a" : "#2f3d52"); }
      butee(x, Y, -1.33, 1); }
    function butee(x, Y, a, s){ Y.boite(x, a, -0.11, Z0, 0.06, 0.22, 0.22, "#3f4d63"); if (s > 0) Y.boite(x, a + 0.06, -0.05, Z0 + 0.10, 0.02, 0.10, 0.09, "#1d2636"); }
    /* masses de rechange posées devant */
    function poids(x, Y){ [[-1.02, 0.30, 3], [-0.79, 0.31, 1], [1.10, 0.30, 2]].forEach(function(q){ Y.ombre(x, q[0], q[1], 0.09, 0.24); for (var i = 0; i < q[2]; i++) Y.cyl(x, q[0], q[1], i * 0.034, 0.085, 0.031, "#d9a441", {haut: i % 2 ? "#f0cd83" : "#e9c070"}); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), r = choc(), pl = plan(r), lost = r.Eb - r.Ea, apres = r.hit && tau >= 0, montre = !on || apres, A;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else if (!r.hit) Q.head(ctx, W, "Ils ne se touchent pas", ["le bleu ne rattrape pas le rouge : rien ne change", "le bleu ne rattrape pas le rouge"]);
      else Q.head(ctx, W, lost < 5e-4 ? [["Choc élastique : "], ["rien de perdu", "#0f7a5c"]] : [[r.e < 0.001 ? "Choc mou : " : "Choc inélastique : "], [nz(lost) + " J perdus", "#c8372d"]], lost < 5e-4 ? ["avant et après : p = " + nz(r.P) + " kg·m/s et Ec = " + nz(r.Eb) + " J", "p = " + nz(r.P) + " kg·m/s, Ec = " + nz(r.Eb) + " J"] : ["p reste à " + nz(r.P) + " kg·m/s, Ec passe de " + nz(r.Eb) + " à " + nz(r.Ea) + " J", "p : " + nz(r.P) + " kg·m/s ; Ec : " + nz(r.Eb) + " → " + nz(r.Ea) + " J"]);
      var al = Math.PI / 4 + orb.a, ep = 0.61548 + orb.e, la = 2 * AS + 0.1, lw0 = 1.2247 * (la * Math.cos(al) + 0.9 * Math.sin(al)), lh = 1.2247 * ((la * Math.sin(al) + 0.9 * Math.cos(al)) * Math.sin(ep) + 0.62 * Math.cos(ep)), SS = Math.min((W - 12) / lw0, 356 / lh, 142), Y = G.Y = Q.vue(SS, W * 0.5, 284, dk, orb), X = places(r, pl, tau), gap = X[1] - X[0] - LC, zz, chal = apres ? Math.min(1, lost / 3) * (0.25 + 0.75 * Math.exp(-Math.max(0, tau) * 0.9)) : 0;
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ decor(x, Y, dk); });
        zz = [chariot(ctx, Y, X[0], BL, r.a)]; tampon(ctx, Y, X[0] + LC / 2, Math.max(0.03, gap), r.e, chal); zz.push(chariot(ctx, Y, X[1], RG, r.b)); butee(ctx, Y, 1.27, -1); poids(ctx, Y); });
      /* vitesses : flèches et étiquettes */
      G.h = []; var vv = apres ? [r.u1, r.u2] : [r.x, r.y], TG = []; [0, 1].forEach(function(i){ var z = zz[i] + 0.09, a = X[i], v = vv[i], col = D.nt(ctx, i ? "#c8372d" : "#1a5fa8"), q = Y.I(a + KV * v, 0, z), o = Y.I(a, 0, Math.abs(v) > 0.05 ? z : z - 0.05); G["c" + (i + 1)] = [a, z]; Q.scene(ctx, function(){ if (Math.abs(v) > 0.05){ D.line(ctx, [Y.I(a, 0, z), Y.I(a + KV * v * 0.9, 0, z)], dk ? "#0c1830" : "#ffffff", 8); Y.fleche(ctx, [a, 0, z], [a + KV * v, 0, z], 4, col); } });
        if (!on && !apres){ D.appel(ctx, q[0], q[1], 8, i ? "#c8372d" : "#1a5fa8", T0); D.dot(ctx, q[0], q[1], i ? D.RED : D.BLUE, 7); G.h.push([i + 1, q[0], q[1]]); } TG.push([o[0] + (i ? 1 : -1) * (mob ? 26 : 34), Math.max(mob ? 106 : 104, Math.min(o[1], q[1]) - (mob ? 32 : 36)), o]); });
      [0, 1].forEach(function(i){ var g = TG[i]; Q.tag(ctx, g[0], g[1], [[nz(vv[i]) + " m/s", i ? "#c8372d" : "#1a5fa8", mob ? 14.5 : 16], [nz(i ? r.b : r.a) + " kg", "#5f6b7a", 14]], g[2][0], g[2][1] - 5, W); });
      if (!SFA.studio) orb.conseil(ctx, 96, 432, T0);
      /* carte : p et Ec, avant et après, une couleur par chariot */
      var y0 = 450, x0 = 14, w0 = W - 28, bx = x0 + 58, bw = w0 - 58 - 16, bh = 16; Q.carte(ctx, x0, y0, w0, H - y0 - 12);
      var p1 = r.a * r.x, p2 = r.b * r.y, q1 = r.a * r.u1, q2 = r.b * r.u2, neg = Math.max(0, -Math.min(p1, 0) - Math.min(p2, 0), -Math.min(q1, 0) - Math.min(q2, 0)), pos = Math.max(0, Math.max(p1, 0) + Math.max(p2, 0), Math.max(q1, 0) + Math.max(q2, 0)), sp = Math.max(neg + pos, 1e-6), gr = montre ? (on ? D.ease(D.u(tau, 0, 0.6)) : 1) : 0;
      function ligne(y, nom, u, v, zero, ech, al){ D.T(ctx, nom, bx - 8, y + bh / 2, {s: 14, w: 700, c: D.MUT, a: "right"}); D.raw(ctx, function(){ D.rr(ctx, bx, y, bw, bh, 4); ctx.fillStyle = dk ? "rgba(140,170,215,.12)" : "#edf2f8"; ctx.fill(); ctx.save(); ctx.beginPath(); ctx.rect(bx, y, bw * al + 0.01, bh); ctx.clip(); var a = zero, b = zero; [[u, BL], [v, RG]].forEach(function(z){ var l = z[0] * ech; ctx.fillStyle = z[1]; if (l > 0){ ctx.fillRect(a, y, l, bh); a += l; } else if (l < 0){ ctx.fillRect(b + l, y, -l, bh); b += l; } }); ctx.restore(); }); if (!al) D.T(ctx, "?", bx + 15, y + bh / 2, {s: 14, w: 800, c: D.MUT}); }
      function nom(L, val){ while (L.length > 1 && D.segW(ctx, [[L[0]], [val]], mob ? 14.5 : 15) > w0 - 28) L.shift(); return L[0]; }
      var ya = y0 + 19, zp = bx + neg / sp * bw, ep = bw / sp, mk = zp + r.P * ep; vp = nz(r.P) + " → " + (montre ? nz(r.P) : "?") + " kg·m/s", ve = nz(r.Eb) + " → " + (montre ? nz(r.Ea) : "?") + " J"; D.seg(ctx, [[nom(["quantité de mouvement p = masse × vitesse : ", "p totale (masse × vitesse) : ", "p (masse × vitesse) : ", "p totale : "], vp)], [vp, D.GREEN]], x0 + 14, ya, mob ? 14.5 : 15, "left", 800);
      ligne(ya + 12, "avant", p1, p2, zp, ep, 1); ligne(ya + 32, "après", q1, q2, zp, ep, gr); if (neg > 0) D.line(ctx, [[zp, ya + 10], [zp, ya + (montre ? 50 : 29)]], D.MUT, 1.6);
      if (sp > 1e-3){ var am = on ? D.u(tau, 0.2, 0.6) : 1; if (am > 0 && r.hit){ ctx.save(); ctx.globalAlpha = am; D.line(ctx, [[D.clamp(mk, bx + 1.5, bx + bw - 1.5), ya + 9], [D.clamp(mk, bx + 1.5, bx + bw - 1.5), ya + 51]], D.GREEN, 3); ctx.restore(); } }
      var yb = ya + 70, me = Math.max(r.Eb, 1e-6), ee = bw / me; D.seg(ctx, [[nom(["énergie cinétique Ec totale : ", "énergie cinétique Ec : "], ve)], [ve, montre && lost > 5e-4 ? D.RED : D.GREEN]], x0 + 14, yb, mob ? 14.5 : 15, "left", 800);
      ligne(yb + 12, "avant", r.a * r.x * r.x / 2, r.b * r.y * r.y / 2, bx, ee, 1); ligne(yb + 32, "après", r.a * r.u1 * r.u1 / 2, r.b * r.u2 * r.u2 / 2, bx, ee, gr);
      if (montre && lost > 5e-4){ var lx = bx + r.Ea * ee, lw = lost * ee * gr; D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(lx, yb + 32, lw, bh); ctx.clip(); ctx.fillStyle = dk ? "#5a3a14" : "#fbe0bd"; ctx.fillRect(lx, yb + 32, lw, bh); ctx.strokeStyle = CH; ctx.lineWidth = 2; for (var i = -20; i < lw + 20; i += 8){ ctx.beginPath(); ctx.moveTo(lx + i, yb + 32 + bh); ctx.lineTo(lx + i + bh, yb + 32); ctx.stroke(); } ctx.restore(); }); var tx = D.pick(ctx, ["chaleur, déformation : " + nz(lost) + " J", "perdus : " + nz(lost) + " J", nz(lost) + " J"], 14, 800, lw - 16); if (gr > 0.95 && D.tw(ctx, tx, 14, 800) < lw - 12) D.raw(ctx, function(){ var w = D.tw(ctx, tx, 14, 800) + 10; ctx.fillStyle = dk ? "#5a3a14" : "#fbe0bd"; ctx.fillRect(lx + lw / 2 - w / 2, yb + 32, w, bh); D.T(ctx, tx, lx + lw / 2, yb + 32 + bh / 2 + 0.5, {s: 14, w: 800, c: dk ? "#ffcf94" : "#8a4b00"}); }); }
      V.end();
      ro.set(0, nz(r.P) + " kg·m/s"); ro.set(1, montre ? nz(r.P) + " kg·m/s" : "?"); ro.set(2, nz(r.Eb) + " J"); ro.set(3, montre ? nz(r.Ea) + " J" : "?"); ro.set(4, montre ? nz(lost) + " J" : "?");
      if (!r.hit) nt("Le chariot 1 n'est pas plus rapide que le chariot 2 (v₁ ≤ v₂) : ils ne se rencontrent pas, rien ne change.", "warn"); else if (!montre) nt("Film ralenti, frottements négligés. Chaque petit disque doré vaut 0,5 kg, comme le chariot vide.");
      else if (lost < 5e-4) nt("Choc élastique : p et Ec se conservent tous les deux. Les chariots s'éloignent avec la même vitesse relative qu'à l'approche (" + nz(r.x - r.y) + " m/s).", "ok");
      else nt((r.e < 0.001 ? "Choc mou : les chariots restent collés et ont la même vitesse, " + nz(r.u1) + " m/s. " : "Choc inélastique : ") + "p se conserve, mais Ec diminue de " + nz(lost) + " J (" + D.fx(100 * lost / r.Eb, 0) + " % de l'énergie cinétique de départ), transformés en chaleur et en déformation."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag){ tau += dt; if (tau > TS + 1.6) tau = -TS - 0.5; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c04-chocs> */

SFA.sim({
  id: "p5-c04-patineurs", ch: "c04", tag: "Action-réaction",
  titre: "Deux patineurs qui se repoussent",
  resume: "Masses → vitesses opposées, forces égales sur des corps différents.",
  but: "Deux patineurs immobiles sur la glace se repoussent pendant une courte durée. Change leurs masses et la force de poussée, puis pousse. Les traces laissées sur la glace (une marque toutes les 0,25 s) montrent les vitesses : plus les marques sont espacées, plus le patineur va vite. Compare les forces, les vitesses et les énergies cinétiques. Glisse sur la scène pour tourner la vue.",
  aRetenir: "Troisième loi : la force de A sur B est égale et opposée à celle de B sur A, mais elles s'exercent sur deux corps différents. Chacun reçoit la même impulsion F·Δt : celui qui a la plus petite masse prend la plus grande vitesse (m₁v₁ = m₂v₂).",
  piege: "Les deux forces sont égales mais les effets ne le sont pas : a = F/m est plus grande pour le plus léger. Et les forces d'une paire action-réaction ne s'annulent jamais, car elles agissent sur des corps différents.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.7});
    if (c.W < 470){ c.ratio = 0.95; c.resize(); }
    var m1 = k.slider("Masse du patineur A", 30, 100, 1, 50, "kg");
    var m2 = k.slider("Masse du patineur B", 30, 100, 1, 80, "kg");
    var F = k.slider("Force de poussée", 50, 300, 10, 150, "N");
    var dt = k.slider("Durée de la poussée", 0.2, 1, 0.05, 0.5, "s");
    var ro = k.readouts(["Vitesse de A", "Vitesse de B", "Quantité de mvt de A", "Quantité de mvt de B", "Ec de A", "Ec de B"]);
    var nt = k.note("", ""), t = -0.6, T = 3, view = {yaw: 0, pitch: 0.3, span: 4};
    var lp = k.loop(function(d){ t += d; if (t > T + 1.5) lp.pause(); k.redraw(); });
    k.button("Pousser !", function(){ t = -0.4; lp.play(); }, true);
    lp.play();
    P5d.orbit(c, k, view, {p0: 0.12, p1: 1.3});
    /* public dans les gradins (positions et couleurs fixes) */
    var crowd = [], s0 = 5;
    for (var i = 0; i < 90; i++){ s0 = (s0 * 9301 + 49297) % 233280; var cx = -29 + 58 * s0 / 233280; s0 = (s0 * 9301 + 49297) % 233280; var row = Math.floor(4 * s0 / 233280); s0 = (s0 * 9301 + 49297) % 233280; crowd.push([cx, row, ["#c0321d", "#2f7fd1", "#f4c542", "#24775a", "#e07a1f", "#ffffff", "#6236c4"][s0 % 7]]); }
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, Fo = F.value, d = dt.value, a1 = Fo / m1.value, a2 = Fo / m2.value, vA = a1 * d, vB = a2 * d;
      var tt = Math.max(0, Math.min(t, T)), small = c.W < 470;
      function pos(a, v, s){ return s < d ? 0.5 * a * s * s : 0.5 * a * d * d + v * (s - d); }
      var xa = -0.42 - pos(a1, vA, tt), xb = 0.42 + pos(a2, vB, tt), pushing = t >= 0 && t < d;
      /* caméra : suit les deux patineurs et recule quand ils s'écartent */
      var ex = t >= d ? 1 : Math.max(0, t / d), lA = xa - ex * (0.5 + Math.min(3.5, vA * 0.5) + 1.3), lB = xb + ex * (0.5 + Math.min(3.5, vB * 0.5) + 1.3);   /* cadre : patineurs + flèches */
      var span = Math.max(3.5, lB - lA), mid = (lA + lB) / 2;
      ctx.fillStyle = P5x.lin(ctx, 0, 0, 0, c.H, [[0, "#1d2a44"], [0.45, "#33476b"], [1, "#46597d"]]); ctx.fillRect(0, 0, c.W, c.H);
      var cam = {yaw: view.yaw, pitch: view.pitch, dist: 3.2 + span * 1.0, target: [mid, 0.8, 0], focal: Math.min(c.W * 1.05, c.H * 1.5), cx: c.W / 2, cy: c.H * 0.58};
      /* 1. glace, lignes, bandes */
      var L = P5d.scene(c, cam), RX = 30, RZ = 13;
      L.poly([[-RX, 0, -RZ], [RX, 0, -RZ], [RX, 0, RZ], [-RX, 0, RZ]], "#e8f3fb", {flat: true});
      for (i = -6; i < 6; i++) L.poly([[i * 5, 0.001, -RZ], [i * 5 + 5, 0.001, -RZ], [i * 5 + 5, 0.001, RZ], [i * 5, 0.001, RZ]], i % 2 ? "#e2eef8" : "#edf6fc", {flat: true});
      L.poly([[-0.15, 0.002, -RZ], [0.15, 0.002, -RZ], [0.15, 0.002, RZ], [-0.15, 0.002, RZ]], "#d9534f", {flat: true});
      [-9, 9].forEach(function(x){ L.poly([[x - 0.15, 0.002, -RZ], [x + 0.15, 0.002, -RZ], [x + 0.15, 0.002, RZ], [x - 0.15, 0.002, RZ]], "#3b7dd8", {flat: true}); });
      for (i = 0; i < 40; i++){ var e0 = i / 40 * 2 * Math.PI, e1 = (i + 1) / 40 * 2 * Math.PI; L.tube([4.5 * Math.cos(e0), 0.003, 4.5 * Math.sin(e0)], [4.5 * Math.cos(e1), 0.003, 4.5 * Math.sin(e1)], 0.1, "#3b7dd8", {plain: true, butt: true}); }
      L.draw();
      /* 2. traces des patins et marques toutes les 0,25 s */
      var T2 = P5d.scene(c, cam);
      [[-0.42, xa, a1, vA, -1, pal.acc], [0.42, xb, a2, vB, 1, pal.red]].forEach(function(q){
        if (Math.abs(q[1] - q[0]) > 0.02){ [-0.1, 0.1].forEach(function(z){ T2.tube([q[0], 0.004, z], [q[1], 0.004, z], 0.03, "#ffffff", {plain: true, alpha: 0.9}); T2.tube([q[0], 0.003, z + 0.02], [q[1], 0.003, z + 0.02], 0.02, "#a9c6df", {plain: true, alpha: 0.7}); }); }
        for (var s = 0.25; s <= tt + 1e-9; s += 0.25){ var xm = q[0] + q[4] * pos(q[2], q[3], s); T2.poly([[xm - 0.04, 0.005, -0.28], [xm + 0.04, 0.005, -0.28], [xm + 0.04, 0.005, 0.28], [xm - 0.04, 0.005, 0.28]], q[5], {flat: true, alpha: 0.75}); }
      });
      T2.draw();
      /* 3. bandes, gradins, public, patineurs */
      var sc = P5d.scene(c, cam);
      sc.box([0, 0.55, -RZ - 0.1], [RX, 0.55, 0.1], ["#ffffff", "#ffffff", "#ffffff", "#ffffff", "#f4c542", "#ccc"]);
      for (i = -10; i < 10; i++) sc.poly([[i * 3 + 0.1, 0.25, -RZ + 0.001], [i * 3 + 2.9, 0.25, -RZ + 0.001], [i * 3 + 2.9, 0.85, -RZ + 0.001], [i * 3 + 0.1, 0.85, -RZ + 0.001]], ["#1f4b9e", "#c0321d", "#24775a", "#e07a1f"][(i + 20) % 4], {flat: true, bias: -0.01});
      sc.poly([[-RX, 1.1, -RZ - 0.2], [RX, 1.1, -RZ - 0.2], [RX, 5.5, -RZ - 4.5], [-RX, 5.5, -RZ - 4.5]], "#2a3550", {flat: true, bias: 5});
      crowd.forEach(function(p){ sc.ball([p[0], 1.6 + p[1] * 1.05, -RZ - 0.7 - p[1] * 1.05], 0.28, p[2], {bias: 2}); });
      function skater(x, face, mass, shirt, pants, push, dir, hair){
        var h = 1.5 + (mass - 30) / 70 * 0.38, wide = 0.85 + (mass - 30) / 70 * 0.45;
        var pose = push ? {elL: [-0.16, 0.74, 0.18], elR: [0.16, 0.74, 0.18], haL: [-0.13, 0.74, 0.27], haR: [0.13, 0.74, 0.27], kneeL: [-0.07, 0.27, 0.07], kneeR: [0.07, 0.27, 0.03], footR: [0.07, 0, -0.06]}
          : (t > 0 ? {elL: [-0.2, 0.62, -0.06], elR: [0.2, 0.62, -0.06], haL: [-0.24, 0.5, -0.1], haR: [0.24, 0.5, -0.1], kneeL: [-0.07, 0.26, 0.06], kneeR: [0.07, 0.26, 0.06]}
          : {elL: [-0.16, 0.74, 0.16], elR: [0.16, 0.74, 0.16], haL: [-0.12, 0.76, 0.25], haR: [0.12, 0.76, 0.25]});
        var who = P5d.person(sc, {at: [x, 0.07, 0], face: face, h: h, wide: wide, lean: push ? 0.12 : (t > 0 ? 0.08 : 0.04), shirt: shirt, pants: pants, hair: hair, shoes: "#1f2937", pose: pose});
        ["footL", "footR"].forEach(function(f){ var p = who.J(f); sc.tube([p[0] - 0.16 * dir, 0.02, p[2]], [p[0] + 0.2 * dir, 0.02, p[2]], 0.025, "#c7ced8", {plain: true}); sc.tube([p[0], 0.02, p[2]], [p[0], 0.08, p[2]], 0.03, "#8a95a3", {plain: true}); });
        return {h: h, who: who};
      }
      var A = skater(xa, Math.PI / 2, m1.value, "#2f7fd1", "#1f3f6e", pushing || t < 0, 1, "#5b3b25");
      var B = skater(xb, -Math.PI / 2, m2.value, "#c0321d", "#4a2320", pushing || t < 0, -1, "#2b2118");
      sc.label([xa, A.h + 0.25, 0], "A · " + S.fmt(m1.value, 0) + " kg", pal.acc, {size: 11.5});
      sc.label([xb, B.h + 0.25, 0], "B · " + S.fmt(m2.value, 0) + " kg", pal.red, {size: 11.5});
      if (pushing){
        var L0 = 0.25 + Fo / 300 * 1.1, yy = 1.15;
        sc.arrow([xa + 0.05, yy, 0.25], [xa + 0.05 - L0, yy, 0.25], pal.acc, "F de B sur A", {w: 4.5, size: 11.5, dy: -12});
        sc.arrow([xb - 0.05, yy, 0.25], [xb - 0.05 + L0, yy, 0.25], pal.red, "F de A sur B", {w: 4.5, size: 11.5, dy: -12});
      } else if (t >= d){
        var sv = 0.5;
        sc.arrow([xa - 0.2, 0.06, 0.75], [xa - 0.3 - Math.min(3.5, vA * sv), 0.06, 0.75], pal.acc, "vA = " + S.fmt(vA, 2) + " m/s", {w: 4, size: 11.5, dy: 16});
        sc.arrow([xb + 0.2, 0.06, 0.75], [xb + 0.3 + Math.min(3.5, vB * sv), 0.06, 0.75], pal.red, "vB = " + S.fmt(vB, 2) + " m/s", {w: 4, size: 11.5, dy: 16});
      }
      sc.draw();
      /* bandeau d'état et bilan */
      var tl = pushing ? ["Pendant la poussée", pal.ink, "Forces égales et opposées, sur des corps différents"] : t >= d ? ["Après la poussée", pal.green, "Plus de force horizontale : mouvement rectiligne uniforme"] : ["Au repos, mains contre mains", pal.grey, "p totale = 0"];
      P5d.card(c, 10, 10, tl[0], [tl[2]], tl[1], {size: small ? 10.5 : 12});
      var EA = 0.5 * m1.value * vA * vA, EB = 0.5 * m2.value * vB * vB, by = c.H - 16;
      var tp = Math.max(0, Math.min(t, d)), vAt = a1 * tp, vBt = a2 * tp;   /* pendant la poussée : v = (F/m)·t */
      P5x.tag(c, "p : A " + S.fmt(-m1.value * vAt, 0) + " + B " + S.fmt(m2.value * vBt, 0) + " = 0 kg·m/s", 10, by, pal.ink, {align: "left", size: small ? 10.5 : 11.5});
      P5x.tag(c, "Ec : " + S.fmt(0.5 * m1.value * vAt * vAt + 0.5 * m2.value * vBt * vBt, 0) + " J", c.W - 10, by, pal.amber, {align: "right", size: 11.5});
      S.draw.text(c, "▮ une marque toutes les 0,25 s", c.W - 12, small ? c.H - 40 : 18, {align: "right", size: 11, color: small ? "#2c3a4e" : "#dfe7f2", weight: 700});
      if (!small) S.draw.text(c, "Glisse pour tourner la vue", c.W - 12, 36, {align: "right", size: 10.5, color: "rgba(223,231,242,.75)", weight: 600});
      ro.set(0, S.fmt(-vA, 2) + " m/s"); ro.set(1, S.fmt(vB, 2) + " m/s"); ro.set(2, S.fmt(-m1.value * vA, 1) + " kg·m/s"); ro.set(3, S.fmt(m2.value * vB, 1) + " kg·m/s");
      ro.set(4, S.fmt(EA, 1) + " J"); ro.set(5, S.fmt(EB, 1) + " J");
      nt.set("p total : " + S.fmt(-m1.value * vA + m2.value * vB, 1) + " kg·m/s = 0 (avant aussi). Rapport des vitesses vA/vB = mB/mA = " + S.fmt(vA / vB, 2) + ". L'énergie cinétique totale (" + S.fmt(EA + EB, 1) + " J) vient du travail musculaire : elle n'est pas conservée. <small>(Frottement de la glace négligé.)</small>", "");
    });
  }
});

/* <v8 p5-c04-canon> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un canon de rempart sur son affût ; tir réel, puis film très ralenti et arrêt sur image ; p et Ec dans la carte */
var Q = D.Q, H = 620, CB = "#c8372d", CC = "#1a5fa8";
SFA.sim({
  id: "p5-c04-canon", ch: "c04", tag: "Pour aller plus loin",
  titre: "Le recul du canon : même p, énergies très différentes",
  resume: "Un boulet de 5 kg part à 400 m/s, le canon de 500 kg recule à 4 m/s : même quantité de mouvement, 100 fois moins d'énergie.",
  but: "Touche le canon pour tirer, touche la pile de boulets pour en changer la masse, glisse la maquette pour la tourner. Fais varier les masses et la vitesse de sortie : compare la quantité de mouvement et l'énergie cinétique du boulet et du canon.",
  aRetenir: "Système canon + projectile initialement immobile : p total = 0, donc M·V = m·v (recul V opposé). L'énergie cinétique se répartit en sens inverse des masses : Ec(canon)/Ec(projectile) = m/M, très petit pour un canon lourd.",
  piege: "Même quantité de mouvement ne veut pas dire même énergie : Ec = p²/(2m) est bien plus grande pour la petite masse. C'est pourquoi le canon recule lentement alors que le projectile emporte presque toute l'énergie.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28.5, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), z = 0, ML = 500, down = null;
    var M = k.slider("Masse du canon M", 50, 2000, 10, 500, "kg", tir), m = k.slider("Masse du projectile m", 0.5, 20, 0.5, 5, "kg", tir), v = k.slider("Vitesse du projectile v", 100, 800, 10, 400, "m/s", tir);
    k.button("Tirer !", tir, true);
    var demo = D.demo(k, function(){ m.set(5); v.set(400); orb.remet(); drive(0); }), ro = k.readouts(["Vitesse de recul V", "Quantité de mvt du projectile", "Quantité de mvt du canon", "Ec projectile", "Ec canon", "Ec canon / Ec proj."]), nt = D.note(k);
    function tir(){ demo.stop(); z = 0; }
    /* ---- état du film : u = trajet du boulet hors du canon (0 à 1), r = part du recul, fx = âge de l'éclair, fum = âge de la fumée, p = flèches visibles ---- */
    function reel(x){ return x < 0 ? 0 : x > 1.2 ? 1 : 1 - Math.pow(1 - x / 1.2, 2.2); }
    function film(x){ /* mode libre : tir ralenti, arrêt sur image, recul, remise en place */ var s = {u: -1, r: 0, fx: -1, fum: -1, p: 0, ec: 1}; if (x < 0.5) return s; x -= 0.5; s.fx = x; s.fum = Math.min(x, 1.2) + Math.max(0, x - 3.8); s.u = x < 4 ? D.ease(Math.min(1, x / 1.3)) * 0.999 : 2; s.p = D.u(x, 0.9, 1.3); s.r = x < 3.8 ? 0 : reel(x - 3.8); if (x > 6.6) { s.r = 1 - D.ease(D.u(x, 6.6, 7.6)); s.p = 1 - D.u(x, 6.6, 6.9); } return s; }
    function drive(t){ var s = {u: -1, r: 0, fx: -1, fum: -1, p: 0, pc: 0, ec: t >= 14.5 ? 1 : 0}, x;
      if (t < 3.3){ x = t - 0.9; if (x > 0){ s.fx = x; s.fum = x; s.u = x < 0.1 ? x * 12 : 2; s.r = reel(x) * (1 - D.ease(D.u(t, 2.6, 3.3))); } }
      else if (t < 18.4){ x = t - 3.5; if (x > 0){ s.fx = x * 0.6; s.fum = Math.min(x, 2.6) * 0.5 + Math.max(0, t - 14.6); s.u = t < 14.6 ? D.ease(Math.min(1, x / 2.4)) * 0.999 : 2; s.p = D.u(t, 4.6, 5.2); s.pc = D.u(t, 7, 7.6); s.r = reel(t - 14.6); if (t > 17.5){ s.r *= 1 - D.ease(D.u(t, 17.5, 18.4)); s.p = s.pc = 1 - D.u(t, 17.5, 17.9); } } }
      else if (t < 23){ x = t - 19.3; if (x > 0){ s.fx = x; s.fum = x; s.u = x < 0.1 ? x * 12 : 2; s.r = reel(x) * (1 - D.ease(D.u(t, 22.3, 23))); s.p = s.pc = D.u(x, 0, 0.3) * (1 - D.u(t, 22.2, 22.6)); } }
      else { x = t - 23.3; if (x > 0){ s.fx = x * 0.8; s.fum = Math.min(x, 1.8) * 0.7; s.u = D.ease(Math.min(1, x / 1.5)) * 0.999; s.p = s.pc = D.u(x, 0.5, 1); } }
      ML = t < 18.4 ? 500 : t < 18.9 ? D.lerp(500, 250, D.ease(D.u(t, 18.4, 18.9))) : t < 22.4 ? 250 : D.lerp(250, 500, D.ease(D.u(t, 22.4, 23))); var w = t >= 18.6 && t < 22.8 ? 250 : 500; if (+M.value !== w) M.set(w); return s; }
    var TI = [[0, "Pourquoi un canon recule-t-il ?"],
      [3.3, [["Le boulet part à "], ["400 m/s", CB]], ["quantité de mouvement : 5 × 400 = 2 000 kg·m/s", "p = 5 × 400 = 2 000 kg·m/s"]],
      [7, [["Le canon recule à "], ["4 m/s", CC]], ["quantité de mouvement : 500 × 4 = 2 000 kg·m/s", "p = 500 × 4 = 2 000 kg·m/s"]],
      [10.8, "Au total : toujours zéro", ["avant le tir aussi, rien ne bougeait"]],
      [14.5, [["Le boulet prend "], ["99 % de l'énergie", CB]], ["400 kJ pour lui, 4 kJ pour le canon"]],
      [18.6, [["Canon 2 fois plus léger : "], ["8 m/s", CC]], ["même boulet, recul 2 fois plus rapide"]],
      [23, "Il compense l'élan du boulet", ["même quantité de mouvement, en sens opposé"]]];
    /* ---- gestes ---- */
    var CY = [1, 2, 5, 10, 20];
    function sur(p){ return G.can && Math.hypot(p.x - G.can[0], p.y - G.can[1]) < G.can[2] ? "c" : G.pile && Math.hypot(p.x - G.pile[0], p.y - G.pile[1]) < 30 ? "b" : null; }
    c.pointer(function(type, q){ var p = V.pt(q), n = sur(p); if (type === "down") down = {n: n, x: p.x, y: p.y}; if (type === "up" && down && down.n && Math.hypot(p.x - down.x, p.y - down.y) < 8){ var n0 = down.n; down = null; orb.geste(type, p, false); if (n0 === "b"){ var i = 0; while (i < 5 && CY[i] <= +m.value) i++; m.set(CY[i % 5]); } tir(); return; } if (orb.geste(type, p, p.y > 446)) return; if (type === "move") c.cv.style.cursor = n ? "pointer" : p.y < 446 ? "grab" : "default"; });
    /* ---- maquette : le canon tire vers −b (en haut à droite), recule vers +b ---- */
    var BM = -1.20, AX = 0.47;
    function prof(s){ /* rayon du fût, s de 0 (culasse) à 1 (bouche) */ var R = s < 0.04 ? 0.205 : s < 0.34 ? 0.185 : s < 0.37 ? 0.20 : s < 0.62 ? 0.168 - (s - 0.37) * 0.05 : s < 0.645 ? 0.172 : s < 0.90 ? 0.150 - (s - 0.645) * 0.07 : s < 0.97 ? 0.133 + (s - 0.90) * 0.55 : 0.168 - (s - 0.97) * 0.4; return R; }
    function disque(x, Y, a, b, cz, R, col, hl){ Y.plan(x, [a, b, cz], [R, 0, 0], [0, 0, R], function(w){ w.fillStyle = D.lin(w, -0.5, 1, 0.4, -1, [[0, D.shade(col, 0.22)], [0.22, D.shade(col, hl || 0.52)], [0.5, col], [1, D.shade(col, -0.48)]]); w.beginPath(); w.arc(0, 0, 1, 0, 6.2832); w.fill(); }); }
    function roue(x, Y, a, b, R, e, ang, dk){ var n = 6, i; for (i = 0; i <= n; i++) Y.plan(x, [a + e * i / n, b, R], [0, R, 0], [0, 0, R], function(w){ w.fillStyle = i < n ? (dk ? "#3b2a1a" : "#5d3d20") : (dk ? "#8a6336" : "#b07a42"); w.beginPath(); w.arc(0, 0, 1, 0, 6.2832); w.fill(); if (i === n){ w.fillStyle = dk ? "#5d4122" : "#875728"; w.lineWidth = 0.10; w.strokeStyle = dk ? "#4b3219" : "#6b431e"; for (var j = 0; j < 3; j++){ w.beginPath(); w.moveTo(Math.cos(ang + j * 1.047) * 0.9, Math.sin(ang + j * 1.047) * 0.9); w.lineTo(-Math.cos(ang + j * 1.047) * 0.9, -Math.sin(ang + j * 1.047) * 0.9); w.stroke(); } w.fillStyle = "#39455a"; w.beginPath(); w.arc(0, 0, 0.27, 0, 6.2832); w.fill(); w.fillStyle = "#9fb0c6"; w.beginPath(); w.arc(0, 0, 0.11, 0, 6.2832); w.fill(); } }); }
    function canon(x, Y, kk, rec, dk){ var L = 1.62 * kk, b0 = BM + L + rec, cz = AX * kk, wd = dk ? "#8a6336" : "#b9814a", i, ang = rec / (0.13 * kk), J = [[-0.98, -0.44, 0.43], [-0.44, -0.14, 0.34], [-0.14, 0.16, 0.25]];
      Y.poly(x, [[-0.33 * kk, b0 - 1.05 * kk, 0.004], [0.38 * kk, b0 - 1.05 * kk, 0.004], [0.38 * kk, b0 + 0.22 * kk, 0.004], [-0.33 * kk, b0 + 0.22 * kk, 0.004]], "#0b1626", 0.26); Y.poly(x, [[-0.08 * kk, BM + rec, 0.004], [0.18 * kk, BM + rec, 0.004], [0.18 * kk, b0 - 1.0 * kk, 0.004], [-0.08 * kk, b0 - 1.0 * kk, 0.004]], "#0b1626", 0.18);
      function joue(a){ J.forEach(function(j){ Y.boite(x, a, b0 + j[0] * kk, 0.14 * kk, 0.075 * kk, (j[1] - j[0]) * kk, (j[2] - 0.14) * kk, wd); }); }
      [-0.82, -0.02].forEach(function(s){ roue(x, Y, -0.335 * kk, b0 + s * kk, 0.13 * kk, 0.06 * kk, ang, dk); }); joue(-0.275 * kk);
      [-0.82, -0.02].forEach(function(s){ Y.boite(x, -0.27 * kk, b0 + (s - 0.05) * kk, 0.09 * kk, 0.54 * kk, 0.10 * kk, 0.09 * kk, D.shade(wd, -0.25)); }); Y.boite(x, -0.20 * kk, b0 - 0.5 * kk, 0.16 * kk, 0.40 * kk, 0.62 * kk, 0.05 * kk, D.shade(wd, -0.12));
      var fer = dk ? "#54627a" : "#4a566b"; var e0 = Y.I(0, b0, cz), e1 = Y.I(0, b0 - L, cz), N = Math.round(D.clamp(Math.hypot(e1[0] - e0[0], e1[1] - e0[1]) / 1.5, 64, 170)); for (i = N; i >= 0; i--){ var s = i / N; disque(x, Y, 0, b0 - s * L, cz, prof(s) * kk, s > 0.335 && s < 0.372 || s > 0.617 && s < 0.648 || s < 0.04 || s > 0.968 ? D.shade(fer, 0.10) : fer); }
      disque(x, Y, 0, b0 + 0.03 * kk, cz, 0.15 * kk, fer); disque(x, Y, 0, b0 + 0.06 * kk, cz, 0.09 * kk, fer); Y.bille(x, 0, b0 + 0.14 * kk, cz, 0.062 * kk, fer); var lu = Y.I(0, b0 - 0.10 * kk, cz + 0.19 * kk); D.disc(x, lu[0], lu[1], Math.max(1.6, 0.022 * Y.S), "#10151e");
      joue(0.20 * kk); Y.boite(x, 0.19 * kk, b0 - 0.72 * kk, 0.40 * kk, 0.095 * kk, 0.11 * kk, 0.05 * kk, "#39455a"); for (i = 0; i < 2; i++){ var bo = Y.I(0.277 * kk, b0 + (-0.86 + i * 0.28) * kk, 0.27 * kk); D.disc(x, bo[0], bo[1], Math.max(1.3, 0.017 * Y.S * kk), dk ? "#c0cde0" : "#39455a"); }
      [-0.82, -0.02].forEach(function(s){ roue(x, Y, 0.28 * kk, b0 + s * kk, 0.13 * kk, 0.06 * kk, ang, dk); }); G.b0 = b0; G.cz = cz; return b0; }
    function decor(x, Y, dk){ var i, j, pi = dk ? "#56627a" : "#c9bfae", A = 0.66, B0 = -1.42, B1 = 1.36; Y.socle(x, -A, A, B0, B1, {sol: pi, ep: 0.2, tranche: dk ? ["#6a7690", "#2c3850", "#3a4862"] : ["#e9e1d3", "#a1927a", "#b9aa91"]});
      for (i = 0; i < 12; i++) for (j = 0; j < 5; j++){ var b = B0 + i * 0.2317, a = -A + j * 0.264 + (i % 2 ? 0.132 : 0), a1 = Math.min(A, a + 0.25); if (a < A) Y.poly(x, [[a + 0.008, b + 0.008, 0.001], [a1, b + 0.008, 0.001], [a1, b + 0.222, 0.001], [a + 0.008, b + 0.222, 0.001]], D.shade(pi, [0.10, 0.02, 0.15, 0.06][(i * 3 + j * 5) % 4])); }
      /* chemin de bois sous les roues */
      [-0.34, 0.24].forEach(function(a){ Y.boite(x, a, -1.12, 0, 0.11, 2.40, 0.014, dk ? "#6b4d2a" : "#a3713d"); for (i = 0; i <= 24; i++) Y.poly(x, [[a, -1.10 + i * 0.1, 0.0155], [a + (i % 5 ? 0.04 : 0.11), -1.10 + i * 0.1, 0.0155], [a + (i % 5 ? 0.04 : 0.11), -1.092 + i * 0.1, 0.0155], [a, -1.092 + i * 0.1, 0.0155]], dk ? "#e9dcc2" : "#fff3dc"); }); }
    /* mur de pierre à embrasure, au fond */
    function mur(x, Y, a0, a1, dk){ var i, j, pi = dk ? "#68758f" : "#d8cebc", b = -1.42, e = 0.2, h = 0.58; Y.boite(x, a0, b, 0, a1 - a0, e, h, pi); for (i = 0; i < 4; i++){ var z0 = i * h / 4; Y.poly(x, [[a0, b + e, z0], [a1, b + e, z0], [a1, b + e, z0 + 0.008], [a0, b + e, z0 + 0.008]], D.shade(pi, -0.32)); var u = a0 + (i % 2 ? 0.13 : 0.24); Y.poly(x, [[u, b + e, z0], [u + 0.009, b + e, z0], [u + 0.009, b + e, z0 + h / 4], [u, b + e, z0 + h / 4]], D.shade(pi, -0.32)); } Y.boite(x, a0 - 0.02, b - 0.02, h, a1 - a0 + 0.04, e + 0.04, 0.05, D.shade(pi, 0.14)); }
    function pile(x, Y, a, b, R, dk){ Y.ombre(x, a, b, R * 2.6, 0.22); var n = 1, i, j, l; for (l = 0; l <= n; l++) for (i = 0; i <= n - l; i++) for (j = 0; j <= n - l; j++) Y.bille(x, a + (i - (n - l) / 2) * 2 * R, b + (j - (n - l) / 2) * 2 * R, R + l * R * 1.35, R * 0.92, dk ? "#9a4a44" : "#a8403a"); }
    function tonneau(x, Y, a, b, dk){ var i, r = 0.10; Y.ombre(x, a, b, 0.13, 0.24); for (i = 0; i < 9; i++) Y.cyl(x, a, b, i * 0.034, r * (0.84 + 0.20 * Math.sin(Math.PI * (i + 0.5) / 9)), 0.036, i === 1 || i === 7 ? "#4a566b" : dk ? "#7d5a33" : "#a8743f", {haut: dk ? "#94703f" : "#c9955a"}); }
    function fumee(x, Y, age, dk){ for (var i = 0; i < 16; i++){ var s = (i * 0.618) % 1, w = (i * 0.383) % 1, u = 1 - Math.exp(-age * 2.4), p = Y.I((w - 0.5) * 0.5 * u, -1.36 - s * 0.62 * u, 0.47 + (i % 4 - 1) * 0.07 * u + age * 0.05), al = 0.62 * (1 - D.u(age, 0.9, 2.6)); if (al > 0.01) D.disc(x, p[0], p[1], Y.S * (0.05 + 0.13 * u * (0.6 + 0.4 * w)), (dk ? "rgba(165,185,215," : "rgba(250,251,253,") + al + ")"); } }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), s = on ? drive(t) : film(z), MM = +M.value, mm = +m.value, vv = +v.value; if (!on){ ML = MM; s.pc = s.p; }
      var U = mm * vv / MM, P = mm * vv, Ep = mm * vv * vv / 2000, Ec = MM * U * U / 2000, part = Ep / (Ep + Ec) * 100, f = function(x, d){ return D.nz(x, d); }, fU = f(U, U < 0.1 ? 3 : U < 10 ? 2 : 1), fE = function(E){ return E >= 1000 ? f(E / 1000, 2) + " MJ" : E < 0.1 ? f(E * 1000, E < 0.01 ? 2 : 0) + " J" : f(E, E < 1 ? 3 : E < 10 ? 2 : E < 100 ? 1 : 0) + " kJ"; };
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [["Le canon recule à "], [fU + " m/s", CC]], ["le boulet, " + D.nz(MM / mm, MM / mm < 20 ? 1 : 0) + " fois plus léger, part à " + D.fx(vv, 0) + " m/s", "boulet : " + D.fx(vv, 0) + " m/s"]);
      var SS = Math.min((W - 8) / 3.66, 114), pts = [[-0.72, -1.48, -0.3], [0.72, -1.48, -0.3], [0.72, 1.42, -0.3], [-0.72, 1.42, -0.3], [-0.72, -1.48, 0.66], [0.72, -1.48, 0.66], [-0.3, 1.2, 0.95], [0, -2.05, 0.5]], Y = Q.cadre(SS, W * (mob ? 0.475 : 0.48), mob ? 298 : 304, dk, orb, pts, W, 82, 438);
      var kk = D.clamp(Math.cbrt(ML / 500), 0.52, 1.17), L = 1.62 * kk, rm = Math.min(0.17 + 0.075 * Math.min(6, U), 1.10 - (BM + L + 0.2 * kk)), ub = Math.min(1, Math.max(0, s.u)), b1 = BM - ub * 0.50, rec = Math.max(0, rm) * s.r + (s.u > 0 && s.u <= 1 ? 0.50 * ub * Math.min(0.2, mm / MM) * (s.r ? 0 : 1) : 0), Rb = Math.min(0.088 * Math.cbrt(mm / 5), 0.125 * kk);
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ decor(x, Y, dk); });
        if (rec > 0.01) [-0.285, 0.295].forEach(function(a){ Y.poly(ctx, [[a - 0.02, BM + L - 0.02 * kk, 0.017], [a + 0.02, BM + L - 0.02 * kk, 0.017], [a + 0.02, BM + L - 0.02 * kk + rec, 0.017], [a - 0.02, BM + L - 0.02 * kk + rec, 0.017]], "#2a1c0e", 0.5); });
        var IT = [[-0.45, -1.32, function(){ mur(ctx, Y, -0.66, -0.25, dk); }], [0.45, -1.32, function(){ mur(ctx, Y, 0.25, 0.66, dk); }]]; if (s.fum >= 0) IT.push([0, -1.9, function(){ fumee(ctx, Y, s.fum, dk); }]);
        if (s.u >= 0 && s.u <= 1) IT.push([0, b1 - 0.02, function(){ var q = Y.I(0, b1, AX * kk), a = Y.I(0, BM, AX * kk); D.line(ctx, [a, q], "rgba(255,170,60,.55)", Rb * Y.S * 1.5); Y.bille(ctx, 0, b1, AX * kk, Rb, "#b8453c"); }]);
        Y.trie(ctx, IT); Y.trie(ctx, [[0.02, 0.1 + rec, function(){ canon(ctx, Y, kk, rec, dk); }], [-0.50, 0.98, function(){ tonneau(ctx, Y, -0.53, 0.90, dk); }], [0.50, 1.18, function(){ pile(ctx, Y, 0.50, 1.18, D.clamp(Rb * 0.80, 0.036, 0.088), dk); }]]);
        /* éclair */
        if (s.fx >= 0 && s.fx < 0.34){ var e = Y.I(0, BM - 0.12, AX * kk), R = Y.S * (0.55 - 0.9 * s.fx); ctx.fillStyle = D.rad(ctx, e[0], e[1], 0, R, [[0, "rgba(255,250,220," + (1 - s.fx * 2.6) + ")"], [0.3, "rgba(255,190,70," + 0.9 * (1 - s.fx * 2.8) + ")"], [1, "rgba(255,120,30,0)"]]); ctx.beginPath(); ctx.arc(e[0], e[1], R, 0, 6.2832); ctx.fill(); } });
      /* flèches p, de même longueur, et étiquettes */
      var LA = 0.40, zf = AX * kk, bc = G.b0 + 0.20 * kk, cen = Y.I(0, G.b0 - 0.7 * kk, 0.35 * kk), pq = Y.I(0.50, 1.18, 0.08); G.can = [cen[0], cen[1], 0.62 * kk * Y.S]; G.pile = pq; Q.scene(ctx, function(){ function fl(p, q, col, al){ if (al < 0.01) return; ctx.save(); ctx.globalAlpha = al; D.line(ctx, [Y.I.apply(null, p), Y.I.apply(null, [p[0], D.lerp(p[1], q[1], 0.88), p[2]])], dk ? "#0c1830" : "#ffffff", 9); Y.fleche(ctx, p, q, 5, col); ctx.restore(); }
        if (s.u >= 0.5 && s.u <= 1) fl([0, b1 - Rb - 0.03, zf], [0, b1 - Rb - 0.03 - LA, zf], dk ? "#ff8a80" : CB, s.p); fl([0, bc, zf], [0, bc + LA, zf], dk ? "#7db2ff" : CC, s.pc); });
      var gs = mob ? 14.5 : 16; if (s.u >= 0.4 && s.u <= 1 && s.p > 0.4){ var qb = Y.I(0, b1, zf + Rb); Q.tag(ctx, qb[0] - (mob ? 34 : 44), qb[1] - (mob ? 42 : 46), [[D.fx(vv, 0) + " m/s", CB, gs], ["boulet, " + f(mm, 1) + " kg", "#5f6b7a", 13.5]], qb[0], qb[1] - 2, W); }
      if (s.pc > 0.4){ var qc = Y.I(0, G.b0 - 0.05 * kk, zf + 0.2 * kk); Q.tag(ctx, qc[0] - (mob ? 30 : 40), qc[1] - (mob ? 46 : 54), [[fU + " m/s", CC, gs], ["canon, " + D.fx(MM, 0) + " kg", "#5f6b7a", 13.5]], qc[0], qc[1] - 2, W); }
      if (!on && s.u < 0){ D.appel(ctx, cen[0], cen[1], 15, "#e0641e", T0); } if (!SFA.studio) orb.conseil(ctx, mob ? 92 : 100, 100, T0);
      var vf = on ? (t < 3.3 || t >= 14.6 && t < 23 ? "vitesse réelle" : t < 5.9 ? "film très ralenti" : t < 14.6 ? "arrêt sur image" : "film très ralenti") : z < 0.5 ? "" : z < 1.8 ? "film très ralenti" : z < 4.3 ? "arrêt sur image" : "vitesse réelle"; D.T(ctx, vf, W - 18, 430, {s: 13, w: 700, a: "right", c: dk ? "#b9cdea" : "#2c5d96"});
      /* ---- carte : p de part et d'autre de zéro, puis l'énergie partagée ---- */
      var y0 = 446, x0 = 14, w0 = W - 28, bx = x0 + 14, bw = w0 - 28, mx = bx + bw / 2, hb = 26; Q.carte(ctx, x0, y0, w0, H - y0 - 10); var s15 = mob ? 14 : 15, gp = s.p, gc = s.pc, yA = y0 + 20;
      D.T(ctx, mob ? "quantité de mouvement p" : "quantité de mouvement p (kg·m/s)", bx, yA, {s: s15, w: 800, a: "left"}); var tot = on ? t >= 10.8 : gc > 0.9; if (tot) D.T(ctx, "total : 0", bx + bw, yA, {s: s15, w: 800, a: "right", c: D.GREEN});
      D.raw(ctx, function(){ D.rr(ctx, bx, yA + 13, bw, hb, 5); ctx.fillStyle = dk ? "rgba(140,170,215,.12)" : "#edf2f8"; ctx.fill(); var l = bw / 2 - 2; ctx.fillStyle = dk ? "#3f86dc" : "#2f6fc4"; ctx.fillRect(mx - l * gc, yA + 13, l * gc, hb); ctx.fillStyle = dk ? "#d5584c" : "#d8503f"; ctx.fillRect(mx, yA + 13, l * gp, hb); ctx.fillStyle = dk ? "#dfe9f8" : "#13233a"; ctx.fillRect(mx - 1.2, yA + 13, 2.4, hb + 5); if (gc > 0.95) D.T(ctx, "canon −" + f(P, 0), mx - l / 2, yA + 13 + hb / 2 + 0.5, {s: 14, w: 800, c: "#ffffff"}); if (gp > 0.95) D.T(ctx, "boulet +" + f(P, 0), mx + l / 2, yA + 13 + hb / 2 + 0.5, {s: 14, w: 800, c: "#ffffff"}); });
      var yB = yA + 67, ge = on ? D.u(t, 14.6, 15.4) : 1; D.T(ctx, "énergie cinétique", bx, yB, {s: s15, w: 800, a: "left"}); if (ge < 0.05) D.raw(ctx, function(){ D.rr(ctx, bx, yB + 13, bw, hb, 5); ctx.fillStyle = dk ? "rgba(140,170,215,.12)" : "#edf2f8"; ctx.fill(); D.T(ctx, "?", bx + bw / 2, yB + 13 + hb / 2, {s: 15, w: 800, c: dk ? "#a3aec0" : "#5f6b7a"}); });
      else { var lc = Math.max(3, bw * (100 - part) / 100), lb = bw - lc, tb = "boulet : " + fE(Ep) + " (" + f(part, part > 99.5 ? 2 : part > 90 ? 1 : 0) + " %)", tc = "canon : " + fE(Ec); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx, yB + 13, bw, hb, 5); ctx.clip(); ctx.fillStyle = dk ? "rgba(140,170,215,.12)" : "#edf2f8"; ctx.fillRect(bx, yB + 13, bw, hb); ctx.fillStyle = dk ? "#d5584c" : "#d8503f"; ctx.fillRect(bx + lc, yB + 13, lb * ge, hb); ctx.fillStyle = dk ? "#3f86dc" : "#2f6fc4"; ctx.fillRect(bx, yB + 13, lc, hb); ctx.restore(); if (ge > 0.95 && D.tw(ctx, tb, 14, 800) < lb - 10) D.T(ctx, tb, bx + lc + lb / 2, yB + 13 + hb / 2 + 0.5, {s: 14, w: 800, c: "#ffffff"}); });
        D.T(ctx, tc, bx + Math.min(lc, 40) * 0, yB + 13 + hb + 14, {s: 14.5, w: 800, a: "left", c: CC}); if (!mob) D.T(ctx, "même p, mais Ec = p²/(2m)", bx + bw, yB + 13 + hb + 14, {s: 14, w: 700, a: "right", c: D.MUT}); }
      V.end(); var q = on && t < 3.3, q2 = on && t < 7, q3 = on && t < 14.6, pro = Ec / Ep;
      ro.set(0, q2 ? "?" : fU + " m/s"); ro.set(1, q ? "?" : f(P, 0) + " kg·m/s"); ro.set(2, q2 ? "?" : "−" + f(P, 0) + " kg·m/s"); ro.set(3, q3 ? "?" : fE(Ep)); ro.set(4, q3 ? "?" : fE(Ec)); ro.set(5, q3 ? "?" : f(pro, pro < 0.001 ? 5 : pro < 0.01 ? 4 : 3));
      nt(q2 ? "Avant le tir, canon et boulet sont immobiles : p totale = 0. (Gaz et frottements négligés au moment du tir.)" : "M·V = m·v donne V = " + D.nz(mm, 1) + " × " + D.fx(vv, 0) + " / " + D.fx(MM, 0) + D.sg(U, U < 0.1 ? 3 : U < 10 ? 2 : 1) + fU + " m/s." + (U > 20 ? " Un canon aussi léger serait projeté vers l'arrière : le calcul reste valable, mais personne ne s'en servirait." : " Ensuite, les frottements arrêtent le canon. (Gaz négligés.)"), U > 20 ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } else { z += dt; if (z > 9) z = 0; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c04-canon> */

/* <v8 p5-c04-airbag> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 : deux essais de choc filmés au ralenti, voitures ouvertes ; même élan perdu, deux durées d'arrêt ; les deux rectangles F × Δt ont la même aire */
var H = 620, CR = "#c8372d", CG = "#0f7a5c", CO = "#c9590a", CV = "#1a5fa8", g = 9.81, REF = 10;
SFA.sim({
  id: "p5-c04-airbag", ch: "c04", tag: "Impulsion",
  titre: "Airbag et crash test : la durée du choc change tout",
  resume: "À 50 km/h, s'arrêter en 100 ms au lieu de 10 ms : la force moyenne passe de 104 à 10,4 kN.",
  but: "En haut, un mannequin sans ceinture ni airbag, arrêté en 10 ms par le tableau de bord. En bas, à toi de choisir la durée Δt de l'arrêt : glisse le point du graphique ou utilise les boutons. Glisse la scène pour avancer ou reculer le film.",
  aRetenir: "Impulsion : F·Δt = Δp = m·Δv. Pour le même changement de quantité de mouvement, augmenter la durée Δt de l'arrêt diminue la force moyenne : F = m·v/Δt. Airbags, zones de déformation et casques allongent Δt.",
  piege: "L'airbag ne diminue pas la quantité de mouvement à absorber (m·v est le même) : il la répartit sur une durée plus longue. Et F est ici une force moyenne : le pic peut être plus grand.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = null, tau = -60, play = true, hold = 0;
    var v = k.slider("Vitesse avant l'impact", 20, 130, 5, 50, "km/h", rejoue), m = k.slider("Masse du passager", 40, 110, 5, 75, "kg", rejoue), dt = k.slider("Durée de l'arrêt Δt", 5, 300, 5, 100, "ms", rejoue);
    k.button("Tableau de bord (10 ms)", function(){ dt.set(10); rejoue(); }); k.button("Ceinture seule (60 ms)", function(){ dt.set(60); rejoue(); }); k.button("Ceinture + airbag (120 ms)", function(){ dt.set(120); rejoue(); }); k.button("Rejouer le choc", rejoue, true);
    var demo = D.demo(k, function(){ v.set(50); m.set(75); dt.set(100); drive(0); }), ro = k.readouts(["Quantité de mouvement m·v", "Force moyenne F", "F / poids", "Décélération", "Distance d'arrêt"]), nt = D.note(k);
    function rejoue(){ demo.stop(); tau = null; play = true; hold = 0; }
    /* ---- film : la voiture s'écrase de L (m) ; chaque mannequin garde sa vitesse, puis s'arrête en T ---- */
    function corps(M, T){ var q = {T: T, kind: T < 30 ? 0 : T < 90 ? 1 : 2}, r = [0.50, 0.17, 0.24][q.kind], x = M.V * T / 2000; q.F = M.p / T * 1000; q.d = x; if (q.kind === 0){ var t1 = Math.sqrt(2 * r * M.tc / 1000 / M.V) * 1000; q.t0 = t1 <= M.tc ? t1 : (r + M.L) / M.V * 1000; } else q.t0 = Math.max(0, (M.L + r - x) / M.V * 1000); q.t1 = q.t0 + T; return q; }
    function calc(){ var M = {V: +v.value / 3.6, m: +m.value, T: +dt.value}; M.p = M.m * M.V; M.L = D.clamp(0.6 * Math.sqrt(M.V / 13.889), 0.35, 0.86); M.tc = 2000 * M.L / M.V; M.A = corps(M, REF); M.B = corps(M, M.T); M.deb = -0.83 / M.V * 1000; M.fin = Math.max(M.A.t1, M.B.t1, M.tc) + 20; return M; }
    function xc(M, t){ return t <= 0 ? M.V * t / 1000 : t >= M.tc ? M.L : M.V * t / 1000 - M.V * t * t / (2000 * M.tc); }
    function xm(M, q, t){ if (t <= q.t0) return M.V * t / 1000; var z = Math.min(t, q.t1) - q.t0; return M.V * (q.t0 + z - z * z / (2 * q.T)) / 1000; }
    function vm(M, q, t){ return t <= q.t0 ? 1 : t >= q.t1 ? 0 : 1 - (t - q.t0) / q.T; }
    /* ---- démo ---- */
    function drive(t){ tau = t < 9.2 ? -60 + t * 20 : t < 11 ? 124 : t < 18.2 ? Math.min(124, -20 + (t - 11) * 20) : t < 21.6 ? 124 : Math.min(124, -44 + (t - 21.6) * 32); }
    var TI = [[0, "Pourquoi un airbag protège-t-il ?"],
      [3.1, "Même voiture, même choc", ["deux mannequins de 75 kg, à 50 km/h"]],
      [7.7, [["Sans protection : "], ["104 kN", CR]], ["arrêté en 10 ms, il subit 142 fois son poids", "en 10 ms : 142 fois son poids"]],
      [11, [["Ceinture et airbag : "], ["10,4 kN", CG]], ["arrêté en 100 ms, il subit 14 fois son poids", "en 100 ms : 14 fois son poids"]],
      [14.8, [["Arrêt "], ["10 fois plus long", CG]], ["donc force moyenne 10 fois plus petite"]],
      [18.2, "Les deux aires sont égales", ["force × durée = masse × vitesse = 1 042 kg·m/s", "F × Δt = m × v = 1 042 kg·m/s"]],
      [21.6, [["Parce qu'il "], ["allonge l'arrêt", CG]], ["même élan perdu, mais une force 10 fois plus petite", "même élan perdu, force 10 fois plus petite"]]];
    /* ---- gestes : point du graphique, film ---- */
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(type, z){ var p = V.pt(z), A = G.A, n = G.px && Math.hypot(p.x - G.px, p.y - G.py) < 34 ? "d" : A && p.y > A.T - 8 && p.y < A.B + 16 && p.x > A.L - 6 ? "d" : p.y > 92 && p.y < 436 ? "f" : null; if (type === "move"){ c.cv.style.cursor = n ? "ew-resize" : "default"; return; }
      if (type === "down" && n){ drag = n; if (demo.on && n === "d") dt.set(100); demo.stop(); play = n === "d"; hold = 0; G.x0 = p.x; G.t0 = tau; G.ax = A.x1; }
      if (drag === "d" && (type === "down" || type === "drag")){ dt.set(D.clamp(Math.round(A.ix(p.x) / 5) * 5, 5, Math.min(300, A.x1))); tau = calc().fin; hold = -1; } if (drag === "f" && type === "drag"){ var M = calc(); tau = D.clamp(G.t0 + (p.x - G.x0) * 0.9, M.deb, M.fin); } if (type === "up") drag = null; });
    /* ---- dessin : tout en mètres, x vers l'avant (avant de la voiture = 0), y vers le haut ---- */
    function voie(ctx, W, Y, hv, M, q, t, dk, col){ var KK = Math.min(78, (W - 58) / 4.02), xw = W - 10 - 36, yg = Y + hv - 14, X = function(x){ return xw + x * KK; }, YY = function(y){ return yg - y * KK; }, i;
      var wc = xc(M, t), pr = D.clamp(t <= 0 ? 0 : wc / M.L, 0, 1), dl = pr * M.L, rel = D.clamp(xm(M, q, t) - wc, 0, 0.46), sh = t > 0 && t < 40 && !G.fige ? Math.sin(t * 2.6) * 0.012 * (1 - t / 40) : 0;
      function fx(x){ if (x > -1.05){ var u = (x + 1.05) / 1.05; x = -1.05 + u * (1.05 - dl); } return X(wc + x); } function pt(x, y){ return [fx(x), YY(y + sh)]; }
      function trace(P){ ctx.beginPath(); P.forEach(function(p, j){ var a = pt(p[0], p[1]); if (!j) ctx.moveTo(a[0], a[1]); else if (p.length > 2){ var b = pt(p[2], p[3]); ctx.quadraticCurveTo(a[0], a[1], b[0], b[1]); } else ctx.lineTo(a[0], a[1]); }); }
      function os(P, w, cc){ ctx.lineCap = ctx.lineJoin = "round"; [[w, D.shade(cc, -0.3)], [w * 0.82, cc], [w * 0.28, D.shade(cc, 0.4)]].forEach(function(s, j){ ctx.strokeStyle = s[1]; ctx.lineWidth = s[0] * KK; ctx.beginPath(); P.forEach(function(p, l){ var a = pt(p[0], p[1]); ctx[l ? "lineTo" : "moveTo"](a[0] - (j === 2 ? w * 0.12 * KK : 0), a[1] - (j === 2 ? w * 0.16 * KK : 0)); }); ctx.stroke(); }); }
      ctx.save(); D.rr(ctx, 10, Y, W - 20, hv, 14); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, Y, 0, Y + hv, dk ? [[0, "#13213a"], [1, "#1c3050"]] : [[0, "#ffffff"], [1, "#eaf0f6"]]); ctx.fillRect(10, Y, W - 20, hv);
      ctx.fillStyle = dk ? "#33445f" : "#b9c3cf"; ctx.fillRect(10, yg, W - 20, 20); ctx.fillStyle = dk ? "#4a5d7d" : "#d6dde5"; ctx.fillRect(10, yg, W - 20, 2.5); for (i = 0; i < 18; i++){ ctx.fillStyle = dk ? "#5d7193" : "#8d99a8"; ctx.fillRect(xw - (i + 1) * 0.25 * KK, yg + 5, 1.2, i % 4 === 3 ? 7 : 4); }
      /* mur de béton et sa plaque */
      ctx.fillStyle = D.lin(ctx, xw, 0, xw + 36, 0, dk ? [[0, "#8796ae"], [1, "#56657e"]] : [[0, "#c4ccd6"], [1, "#929eae"]]); ctx.fillRect(xw, Y, 40, hv - 14); ctx.fillStyle = dk ? "rgba(0,0,0,.25)" : "rgba(70,85,105,.25)"; for (i = 1; i < 6; i++) ctx.fillRect(xw, yg - i * 30, 40, 1.4); ctx.save(); ctx.beginPath(); ctx.rect(xw, yg - 1.02 * KK, 9, 0.9 * KK); ctx.clip(); ctx.fillStyle = "#f2c230"; ctx.fillRect(xw, yg - 110, 9, 110); ctx.strokeStyle = "#232a36"; ctx.lineWidth = 6; for (i = -2; i < 14; i++){ ctx.beginPath(); ctx.moveTo(xw - 4, yg - i * 15); ctx.lineTo(xw + 14, yg - i * 15 - 16); ctx.stroke(); } ctx.restore();
      /* ombre au sol */
      ctx.fillStyle = dk ? "rgba(0,0,0,.35)" : "rgba(25,40,65,.20)"; ctx.beginPath(); ctx.ellipse((fx(0) + fx(-3.75)) / 2, yg + 3, (fx(0) - fx(-3.75)) * 0.52, 5, 0, 0, 6.2832); ctx.fill();
      /* carrosserie */
      var b = pr * 0.16, carrosse = [[0, 0.30], [0.0, 0.62], [-0.02, 0.78, -0.22, 0.83], [-0.45, 0.88 + b * 1.5, -0.62, 0.87 + b * 0.4], [-0.8, 0.90 + b * 0.9, -0.98, 0.96], [-1.30, 1.18, -1.60, 1.41], [-1.75, 1.49, -2.15, 1.50], [-2.75, 1.50, -3.05, 1.34], [-3.3, 1.18, -3.50, 1.02], [-3.72, 0.98, -3.74, 0.80], [-3.77, 0.34], [-3.60, 0.26], [-0.1, 0.24]]; 
      trace(carrosse); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, YY(1.5), 0, YY(0.24), dk ? [[0, "#6fa3ea"], [0.55, "#3f78cb"], [1, "#22497f"]] : [[0, "#7db0f2"], [0.55, "#3f7fd6"], [1, "#2a5aa3"]]); ctx.fill(); ctx.strokeStyle = dk ? "#16305a" : "#234a86"; ctx.lineWidth = 1.6; ctx.lineJoin = "round"; ctx.stroke();
      /* plis de la tôle */
      if (pr > 0.05){ ctx.strokeStyle = "rgba(14,34,70," + 0.55 * pr + ")"; ctx.lineWidth = 1.6; [[-0.25, 0.8], [-0.5, 0.92], [-0.75, 0.9]].forEach(function(z){ ctx.beginPath(); var a = pt(z[0], z[1]), d = pt(z[0] - 0.10, 0.62), e = pt(z[0] + 0.05, 0.42); ctx.moveTo(a[0], a[1]); ctx.lineTo(d[0], d[1]); ctx.lineTo(e[0], e[1]); ctx.stroke(); }); }
      /* phare, pare-chocs */
      var ph = pt(-0.10, 0.66); ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.ellipse(ph[0], ph[1], Math.max(1.5, 0.08 * KK * (1 - 0.6 * pr)), 0.055 * KK, 0, 0, 6.2832); ctx.fill(); var fa = pt(-3.68, 0.80); ctx.fillStyle = "#d8453a"; D.rr(ctx, fa[0] - 0.02 * KK, fa[1] - 0.06 * KK, 0.07 * KK, 0.15 * KK, 2); ctx.fill();
      /* habitacle ouvert */
      var hab = [[-1.02, 0.34], [-1.02, 0.90], [-1.32, 1.14, -1.64, 1.35], [-1.78, 1.42, -2.15, 1.43], [-2.72, 1.43, -2.98, 1.28], [-3.1, 1.2, -3.18, 1.08], [-3.18, 0.34]]; trace(hab); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, YY(1.4), 0, YY(0.3), dk ? [[0, "#2c4164"], [1, "#1a2a45"]] : [[0, "#f6fafe"], [1, "#d3deea"]]); ctx.fill(); ctx.strokeStyle = dk ? "#9fbce6" : "#1e4377"; ctx.lineWidth = 2; ctx.stroke(); ctx.save(); trace(hab); ctx.closePath(); ctx.clip();
      /* pare-brise, tableau de bord, volant */
      ctx.fillStyle = dk ? "#53688c" : "#5d6c82"; trace([[-1.02, 0.34], [-1.02, 0.92], [-1.20, 0.95, -1.34, 0.88], [-1.40, 0.72, -1.30, 0.60], [-1.22, 0.34]]); ctx.closePath(); ctx.fill(); os([[-1.28, 0.74], [-1.50, 0.84]], 0.05, "#5f6b7d"); os([[-1.56, 0.68], [-1.46, 1.01]], 0.045, "#39424f");
      /* siège */
      var si = dk ? "#6f86ad" : "#7f8ca0"; os([[-2.38, 0.52], [-2.56, 1.06]], 0.17, si); os([[-2.58, 1.20], [-2.60, 1.27]], 0.12, si); os([[-2.36, 0.47], [-1.92, 0.50]], 0.17, si); ctx.fillStyle = dk ? "#3b4d6c" : "#98a5b6"; var s0 = pt(-2.36, 0.38), s1 = pt(-1.94, 0.38); ctx.fillRect(s0[0], s0[1], s1[0] - s0[0], 4);
      /* airbag : gonflé dès 15 ms, sous le mannequin */
      var go = q.kind === 2 ? D.ease(D.u(t, 12, 42)) * (1 - 0.18 * D.ease(D.u(t, q.t1 - q.T * 0.3, q.t1 + 15))) : 0;
      /* mannequin : le bassin glisse, le buste bascule */
      var hip = q.kind === 0 ? rel * 0.62 : rel * 0.25, an = q.kind === 0 ? rel * 1.25 : rel * 1.15, J = "#e2a63a", hx = -2.27 + hip, hy = 0.64, ca = Math.cos(an - 0.17), sa = Math.sin(an - 0.17), sx = hx + 0.45 * sa, sy = hy + 0.45 * ca, nx = hx + 0.55 * sa, ny = hy + 0.55 * ca, a2 = an * 1.35 - 0.1, tx = nx + 0.13 * Math.sin(a2), ty = ny + 0.13 * Math.cos(a2);
      var kn = -1.83 + hip * 0.85, mx = q.kind === 0 ? D.lerp(-1.62, -1.44, rel / 0.5) : -1.62 + rel * 0.15, my = 0.95; os([[hx, hy], [kn, 0.72], [-1.52 + hip * 0.25, 0.42], [-1.40 + hip * 0.25, 0.42]], 0.13, D.shade(J, -0.12));
      os([[hx, hy], [sx, sy]], 0.24, J); os([[nx, ny - 0.03], [tx, ty]], 0.08, "#4a4438");
      if (go > 0.02){ var ab = pt(-1.60, 0.90), rx = 0.20 * KK * go, ry = 0.29 * KK * Math.min(1, go * 1.1); ctx.fillStyle = D.rad(ctx, ab[0] - rx * 0.5, ab[1] - ry * 0.5, 2, ry * 1.5, [[0, "#ffffff"], [0.6, dk ? "#dbe6f5" : "#eef3f9"], [1, dk ? "#9fb4d2" : "#b9c8da"]]); ctx.beginPath(); ctx.ellipse(ab[0] - rx * 0.35, ab[1], rx, ry, -0.28, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#7f97ba" : "#8ea1b9"; ctx.lineWidth = 1.4; ctx.stroke(); }
      var te = pt(tx, ty), rt = 0.125 * KK; ctx.save(); ctx.translate(te[0], te[1]); ctx.rotate(a2); ctx.fillStyle = D.rad(ctx, -rt * 0.35, -rt * 0.4, 1, rt * 1.5, [[0, "#ffd98a"], [0.6, J], [1, "#a8721c"]]); ctx.beginPath(); ctx.ellipse(0, 0, rt * 0.92, rt * 1.08, 0, 0, 6.2832); ctx.fill(); var ci = rt * 0.42; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(0, 0, ci + 1, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#1d232d"; [0, Math.PI].forEach(function(z){ ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, ci, z, z + Math.PI / 2); ctx.fill(); }); ctx.restore();
      os([[sx - 0.01, sy - 0.03], [D.lerp(sx, mx, 0.5) - 0.02, D.lerp(sy, my, 0.5) - 0.10], [mx, my]], 0.085, D.shade(J, -0.05));
      /* ceinture */
      if (q.kind >= 1){ ctx.strokeStyle = CR; ctx.lineWidth = Math.max(3, 0.05 * KK); ctx.lineCap = "round"; var c0 = pt(-2.56, 1.16), c1 = pt(sx + 0.03, sy - 0.06), c2 = pt(hx + 0.12, hy + 0.06), c3 = pt(-2.28, 0.50); ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(c1[0], c1[1]); ctx.lineTo(c2[0], c2[1]); ctx.lineTo(c3[0], c3[1]); ctx.stroke(); }
      ctx.restore();
      /* choc de la tête contre le tableau de bord */
      if (q.kind === 0 && t >= q.t0 && t < q.t1 + 26){ var fl = pt(-1.44, 1.10), al = 1 - D.u(t, q.t1, q.t1 + 26); ctx.strokeStyle = D.rgba("#ff7a1f", al); ctx.lineWidth = 2.6; for (i = 0; i < 9; i++){ var z = i / 9 * 6.2832 + 0.2; ctx.beginPath(); ctx.moveTo(fl[0] + Math.cos(z) * 7, fl[1] + Math.sin(z) * 7); ctx.lineTo(fl[0] + Math.cos(z) * (i % 2 ? 13 : 18), fl[1] + Math.sin(z) * (i % 2 ? 13 : 18)); ctx.stroke(); } }
      /* vitre du montant, roues */
      [[-3.03, 0], [-0.74, 1]].forEach(function(r){ var w = pt(r[0], 0.30), ww = [r[1] ? Math.max(w[0], X(wc - 1.0)) : w[0], YY(0.30)], R = 0.30 * KK, an2 = (wc * 3.3); D.disc(ctx, ww[0], ww[1], R + 3, dk ? "#16233c" : "#22406f"); D.disc(ctx, ww[0], ww[1], R, "#1f2631"); D.disc(ctx, ww[0], ww[1], R * 0.62, dk ? "#9fb0c8" : "#c9d2dd"); D.disc(ctx, ww[0], ww[1], R * 0.17, "#4b5566"); ctx.strokeStyle = "#5d697b"; ctx.lineWidth = 2; for (i = 0; i < 5; i++){ var zz = an2 + i * 1.2566; ctx.beginPath(); ctx.moveTo(ww[0] + Math.cos(zz) * R * 0.2, ww[1] + Math.sin(zz) * R * 0.2); ctx.lineTo(ww[0] + Math.cos(zz) * R * 0.58, ww[1] + Math.sin(zz) * R * 0.58); ctx.stroke(); } });
      /* force moyenne sur le mannequin, vers l'arrière */
      if (t >= q.t0 && t <= q.t1 + 0.01){ var L = Math.max(13, q.F / Math.max(M.A.F, M.B.F) * 1.75 * KK), bu = pt(sx, sy - 0.12); D.arrow(ctx, bu[0], bu[1], bu[0] - L, bu[1], "#ffffff", 9, Math.min(20, L)); D.arrow(ctx, bu[0], bu[1], bu[0] - L + 2, bu[1], CO, 6, Math.min(16, L - 2)); }
      ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), M = calc(), h = D.titre(t, TI), kn = function(F){ return D.fx(F / 1000, F >= 99950 ? 0 : 1) + " kN"; }; if (tau == null) tau = M.deb; G.fige = on && (t > 9.2 && t < 11 || t > 18.2 && t < 21.6);
      var B = M.B, A0 = M.A, nb = function(F){ var r = F / (M.m * g); return D.fx(r, r < 10 ? 1 : 0); }, kb = B.F / (M.m * g), cB = kb > 40 ? CR : kb > 15 ? CO : CG;
      if (on && !h[2]){ var bg = typeof h[1] === "string" ? [[h[1]]] : h[1], sz = 27; D.card(ctx, 10, 10, W - 20, 72); while (sz > 15 && D.segW(ctx, bg, sz) > W - 48) sz -= 0.5; ctx.save(); ctx.globalAlpha = D.u(t, h[0], h[0] + 0.3); D.seg(ctx, bg, 24, 47, sz, "left"); ctx.restore(); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, [["Arrêt en " + D.fx(M.T, 0) + " ms : "], [kn(B.F), cB]], ["force moyenne : " + nb(B.F) + " fois le poids du passager", nb(B.F) + " fois le poids du passager"]);
      var hv = 166, Y1 = 92, Y2 = Y1 + hv + 6, lab = ["ni ceinture, ni airbag", "ceinture seule", "ceinture + airbag"]; D.raw(ctx, function(){ voie(ctx, W, Y1, hv, M, A0, tau, dk); voie(ctx, W, Y2, hv, M, B, tau, dk); });
      [[Y1, A0, CR, 1], [Y2, B, on ? CG : cB, 0]].forEach(function(z){ var q = z[1], fin = tau >= q.t1 - 0.01, vv = vm(M, q, tau) * (+v.value), big = W > 470; D.T(ctx, lab[q.kind], 22, z[0] + 17, {s: mob ? 14 : 15, w: 800, a: "left", c: z[2]}); if (fin && !big) D.T(ctx, D.fx(q.T, 0) + " ms, " + kn(q.F), W - 56, z[0] + 17, {s: 14, w: 800, a: "right", c: z[2]}); else D.T(ctx, D.fx(vv, 0) + " km/h", W - 56, z[0] + 17, {s: mob ? 14 : 15, w: 800, a: "right", c: CV}); if (fin && big){ D.T(ctx, kn(q.F), 22, z[0] + 52, {s: 25, w: 800, a: "left", c: z[2]}); D.T(ctx, "pendant " + D.fx(q.T, 0) + " ms", 22, z[0] + 76, {s: 14, w: 700, a: "left"}); } });
      /* ---- carte : F(t), deux rectangles de même aire ---- */
      var gy = Y2 + hv + 8, gh = H - gy - 8; D.card(ctx, 10, gy, W - 20, gh); var x1 = drag === "d" ? G.ax : M.T > 115 ? 310 : 125, ymax = Math.max(A0.F, B.F) / 1000 * 1.16, st = D.nice(ymax / 2.4), yt = [], i; for (i = 0; i <= ymax; i += st) yt.push([i, D.nz(i, 1)]);
      var xt = x1 > 200 ? [[0, "0"], [100, "100"], [200, "200"], [300, M.T > 270 ? null : "300"]] : [[0, "0"], [25, "25"], [50, "50"], [75, "75"], [100, "100"]], A = G.A = D.plot(ctx, {L: 58, R: W - 26, T: gy + 32, B: H - 42, x0: 0, x1: x1, y0: 0, y1: ymax, xt: xt, yt: yt}); A.x1 = x1; D.T(ctx, mob ? "force (kN)" : "force moyenne (kN)", 24, gy + 15, {s: 12.5, w: 700, c: D.MUT, a: "left"}); D.T(ctx, mob ? "durée (ms)" : "durée de l'arrêt (ms)", A.R, H - 20, {s: 12.5, w: 700, c: D.MUT, a: "right"});
      function aire(T, F, col, u, al){ var X0 = A.X(0), xx = A.X(Math.min(T, x1) * u), yy = A.Y(F / 1000); D.raw(ctx, function(){ ctx.fillStyle = D.rgba(D.nt(ctx, col), al); ctx.fillRect(X0, yy, xx - X0, A.B - yy); }); D.line(ctx, [[X0, yy], [xx, yy], [xx, A.B]], col, 2.6); }
      var ua = on && t < 11 ? D.u(tau, A0.t0, A0.t1) : on ? 1 : D.u(tau, A0.t0, A0.t1), ub = on && t >= 11 ? 1 : D.u(tau, B.t0, B.t1); if (!on) [[REF, A0.F, CR], [M.T, B.F, cB]].forEach(function(z){ D.line(ctx, [[A.L, A.Y(z[1] / 1000)], [A.X(Math.min(z[0], x1)), A.Y(z[1] / 1000)], [A.X(Math.min(z[0], x1)), A.B]], D.rgba(z[2], 0.55), 1.5, [4, 4]); }); if (ua > 0) aire(REF, A0.F, CR, ua, 0.22); if (ub > 0) aire(M.T, B.F, on ? CG : cB, ub, 0.24);
      if (ua >= 1) D.T(ctx, kn(A0.F), A.X(REF) + 9, A.Y(A0.F / 1000) + 8, {s: 15, w: 800, c: CR, a: "left", halo: true});
      if (ub >= 1 && M.T !== REF){ var px = A.X(Math.min(M.T, x1)), yb = A.Y(B.F / 1000), dr = px > A.L + 190; D.T(ctx, kn(B.F), dr ? px - 12 : px + 14, dr ? yb - 14 : yb + (B.F > A0.F * 0.8 ? 26 : -3), {s: 15, w: 800, c: on ? CG : cB, a: dr ? "right" : "left", halo: true}); }
      if (on && t > 18.6 && t < 21.6){ var w = D.ease(D.u(t, 18.8, 20.9)), Tm = REF * Math.pow(M.T / REF, w), Fm = M.p / Tm * 1000, xm2 = A.X(Tm), ym2 = A.Y(Fm / 1000); D.raw(ctx, function(){ ctx.fillStyle = D.rgba(CO, 0.25); ctx.fillRect(A.L, ym2, xm2 - A.L, A.B - ym2); }); D.line(ctx, [[A.L, ym2], [xm2, ym2], [xm2, A.B]], CO, 2.6, [6, 4]); if (w > 0.05) D.T(ctx, "même aire", A.X(x1 * 0.52), A.T + 26, {s: 17, w: 800, c: CO, a: "left"}); }
      if (!on){ G.px = A.X(Math.min(M.T, x1)); G.py = A.Y(B.F / 1000); if (!drag) D.appel(ctx, G.px, G.py, 9, cB, T0); D.dot(ctx, G.px, G.py, cB, 7.5); } else G.px = 0;
      if (!on && !drag && !mob) D.T(ctx, "même aire : F·Δt = m·v = " + D.fx(M.p, 0) + " kg·m/s", A.R, gy + 15, {s: 13, w: 800, c: CV, a: "right"});
      V.end();
      var ag = M.V / (M.T / 1000) / g; ro.set(0, D.fx(M.p, 0) + " kg·m/s"); ro.set(1, kn(B.F)); ro.set(2, nb(B.F) + " ×"); ro.set(3, D.fx(ag, ag < 10 ? 1 : 0) + " g"); ro.set(4, D.fx(B.d * 100, 0) + " cm");
      nt("F = m·v/Δt = " + D.fx(M.p, 0) + " / " + D.nz(M.T / 1000, 3) + " ≈ " + kn(B.F) + ". " + (B.d > 1.3 ? "Mais s'arrêter en " + D.fx(M.T, 0) + " ms demande " + D.fx(B.d, 1) + " m : plus que l'avant d'une voiture et l'habitacle réunis." : kb > 40 ? "Au-delà de 40 fois le poids environ, les blessures graves deviennent probables." : kb > 15 ? "C'est beaucoup : sans retenue bien réglée, on est blessé." : "C'est bien mieux supporté.") + " (Film très ralenti, déplacement des mannequins simplifié.)", B.d > 1.3 ? "warn" : kb > 40 ? "bad" : kb > 15 ? "warn" : "ok"); }
    k.draw(render);
    k.loop(function(){ var d = tick(), M; T0 += d; if (demo.on){ demo.t += d; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (play && !drag){ M = calc(); if (tau == null) tau = M.deb; if (tau < M.fin) tau = Math.min(M.fin, tau + d * (M.fin - M.deb) / 7); else if ((hold += d) > 2){ hold = 0; tau = M.deb; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c04-airbag> */
