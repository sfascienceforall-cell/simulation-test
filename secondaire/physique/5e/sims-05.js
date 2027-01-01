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
/* Chapitre 5 · Frottements, plan incliné et projectiles */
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
  id: "p5-c05-incline-frott", ch: "c05", tag: "Classique",
  titre: "Plan incliné avec frottement : glisse ou ne glisse pas ?",
  resume: "On incline peu à peu une planche : le bloc tient, puis décroche quand tan α dépasse μs.",
  but: "Une planche articulée est relevée par un support élévateur. Augmente doucement l'angle α (curseur, ou tire le bout de la planche) : à quel angle le bloc se met-il à glisser ? Compare avec tan α = μ<sub>s</sub> sur le rapporteur et sur le graphique. Change la masse : l'angle limite change-t-il ? Pour aller plus loin : le modèle du frottement solide (μ<sub>s</sub>, μ<sub>c</sub>) dépasse le programme de Première.",
  aRetenir: "Le bloc reste immobile tant que tan α ≤ μ<sub>s</sub> : le frottement statique vaut alors exactement P·sin α. Au-delà, il glisse avec a = g·(sin α − μ<sub>c</sub>·cos α). L'angle limite vérifie tan α<sub>lim</sub> = μ<sub>s</sub> : il ne dépend pas de la masse. La réaction normale vaut N = m·g·cos α (pas m·g).",
  piege: "Le frottement n'est pas toujours μ·N : au repos, il vaut exactement ce qu'il faut pour équilibrer (au plus μ<sub>s</sub>·N). Le frottement maximal ne dépend pas de l'aire de contact ; l'angle limite ne dépend pas de la masse.",
  build: function(k, S){
    var D = LABC, X = PLF, C = X.C, c = X.canvas(k, 1.1, 1.62, {"#c99a5e":"#6e5133", "#a9773f":"#563d24"});
    function stop(){ demo.stop(); }
    var al = k.slider("Angle α du plan", 0, 60, 1, 25, "°", stop);
    var ms = k.slider("Coefficient statique μ<sub>s</sub>", 0.1, 1, 0.05, 0.5, "", stop);
    var mk = k.slider("Coefficient cinétique μ<sub>c</sub>", 0.05, 1, 0.05, 0.3, "", stop);
    var m = k.slider("Masse du bloc", 1, 10, 0.5, 4, "kg", stop);
    var demo = D.demo(k, function(){ st.dt = 0; st.ph = 0; st.s = 0; st.v = 0; al.set(8); });
    k.button("Remettre le bloc en haut", function(){ st.s = 0; st.v = 0; st.wait = 0; });
    var ro = k.readouts(["Réaction normale N", "Frottement f", "Composante parallèle du poids", "Accélération", "Angle limite (tan α = μ<sub>s</sub>)"]);
    var nt = k.note("", "");
    /* st.s : distance glissée (m) sur la planche de 1,2 m ; le bloc part à 1,0 m de l'articulation */
    var LP = 1.2, S0 = 0.9, SLOW = 1 / 2.5, st = {T:0, dt:0, ph:0, s:0, v:0, wait:0, touched:false}, G = {hx:0, hy:0, ex:0, ey:0, smax:0.8};
    function sol(){
      var A = al.value * Math.PI / 180, g = X.g, mkE = Math.min(mk.value, ms.value), N = m.value * g * Math.cos(A), Pp = m.value * g * Math.sin(A);
      var lim = Math.tan(A) > ms.value + 1e-9, moving = st.v > 1e-9 || (lim && st.s < G.smax - 1e-9);
      var butee = lim && !moving, a = moving ? g * (Math.sin(A) - mkE * Math.cos(A)) : 0, f = moving ? mkE * N : butee ? ms.value * N : Pp;
      return {N:N, Pp:Pp, lim:lim, moving:moving, butee:butee, a:a, f:f, mkE:mkE, alim:Math.atan(ms.value) * 180 / Math.PI};
    }
    X.drag(c, function(){ return [{x:G.ex, y:G.ey, r:28, cur:"ns-resize", set:function(p){ al.set(Math.round(D.clamp(Math.atan2(G.hy - p.y, Math.max(1, p.x - G.hx)) * 180 / Math.PI, 0, 60))); k.redraw(); }}]; }, function(){ demo.stop(); st.touched = true; });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, s = sol(), A = al.value * Math.PI / 180, P = m.value * X.g, i;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut ---- */
      var hh = mob ? 66 : 60; D.card(ctx, 10, 10, W - 20, hh);
      var big = s.moving ? (s.a >= 0 ? "il glisse : a = " : "il ralentit : a = ") + X.fx(s.a, 2) + " m/s²" : s.butee ? "retenu par la butée" : "immobile : f = P∥ = " + X.fx(s.f, 1) + " N";
      D.T(ctx, big, 26, 10 + hh * 0.38, {s:mob ? 19 : 23, w:800, a:"left", c:s.moving ? C.S : D.INK});
      if (s.butee) D.T(ctx, "f au plus μs·N : la butée fournit le reste", 26, 10 + hh * 0.76, {s:12, w:600, a:"left", c:"#9a4a08"}); else D.T(ctx, "tan α = " + X.fx(Math.tan(A), 2) + (s.lim ? " > " : " ≤ ") + "μs = " + X.fx(ms.value, 2) + (s.moving ? " · ralenti ×2,5" : mob ? "" : " · seuil : α lim = " + X.fx(s.alim, 1) + "°"), 26, 10 + hh * 0.76, {s:12, w:600, a:"left", c:s.lim ? "#9a4a08" : D.MUT});
      var hal = "α = " + X.fx(al.value, 0) + "°"; if (26 + D.tw(ctx, big, mob ? 19 : 23, 800) + 16 < W - 26 - D.tw(ctx, hal, 15, 800)) D.T(ctx, hal, W - 26, 10 + hh * 0.38, {s:15, w:800, a:"right", c:"#b45309"});
      /* ---- banc : table, articulation, planche, support élévateur (vue resserrée : la planche remplit le cadre) ---- */
      var gh = mob ? 190 : 166, sy0 = 10 + hh + 8, sy1 = H - gh - 18, Lp = mob ? 86 : 110, hx = mob ? 30 : 40, hy = sy1 - (Lp - 34);
      var bw = mob ? 66 : 84, bh = mob ? 42 : 52, Lpx = Math.min(W - hx - 44, (hy - sy0 - bh - 18) / Math.sin(Math.max(A, 30 * Math.PI / 180))), ux = Math.cos(A), uy = -Math.sin(A), nx = uy, ny = -ux, pth = 13;
      var pxm = Lpx / LP; G.smax = Math.max(0.05, S0 - (bw / 2 + 16) / pxm);
      G.hx = hx; G.hy = hy; G.ex = hx + ux * Lpx; G.ey = hy + uy * Lpx;
      /* table de labo : plateau et pieds */
      ctx.fillStyle = "#aab4c1"; ctx.fillRect(28, hy + 18, 8, sy1 - hy - 14); ctx.fillRect(W - 36, hy + 18, 8, sy1 - hy - 14);
      ctx.fillStyle = D.lin(ctx, 0, hy + 6, 0, hy + 18, [[0, "#d9dfe7"], [1, "#c3cbd6"]]); ctx.fillRect(12, hy + 6, W - 24, 12); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.strokeRect(12.5, hy + 6.5, W - 25, 11);
      /* support élévateur (ciseaux) sous le bout de la planche */
      var jx = hx + ux * Lpx * 0.95, jt = hy + uy * Lpx * 0.95 + pth / Math.max(0.5, ux), jb = hy + 6, jw = mob ? 38 : 46, jh = Math.max(0, jb - jt - 8);
      D.box(ctx, jx - jw / 2 - 4, jb - 6, jw + 8, 6, "#8d98a6", 2);
      if (jh > 4){ ctx.strokeStyle = "#5b6576"; ctx.lineWidth = 3; ctx.lineCap = "round"; var nseg = Math.max(1, Math.round(jh / 34)), hs = jh / nseg; ctx.beginPath(); for (i = 0; i < nseg; i++){ var y0 = jb - 6 - i * hs, y1 = y0 - hs; ctx.moveTo(jx - jw / 2 + 4, y0); ctx.lineTo(jx + jw / 2 - 4, y1); ctx.moveTo(jx + jw / 2 - 4, y0); ctx.lineTo(jx - jw / 2 + 4, y1); } ctx.stroke(); ctx.lineCap = "butt"; }
      D.box(ctx, jx - jw / 2, jt - 2, jw, 6, "#8d98a6", 2);
      /* angle : un arc et sa valeur, rien d'autre ; repère orange de l'angle limite */
      var rr = bw + (mob ? 30 : 40);
      X.arc(ctx, hx, hy, rr, -A, 0, "#b45309", 2.4);
      var la = -s.alim * Math.PI / 180, nearLim = Math.abs(al.value - s.alim) < 1.6 || s.lim;
      if (s.alim <= 60){ ctx.strokeStyle = "#d9771e"; ctx.lineWidth = nearLim ? 3 : 2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(hx + Math.cos(la) * (rr - 14), hy + Math.sin(la) * (rr - 14)); ctx.lineTo(hx + Math.cos(la) * (rr + 14), hy + Math.sin(la) * (rr + 14)); ctx.stroke(); ctx.setLineDash([]); }
      /* planche (bois) et butée */
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(-A);
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; D.rr(ctx, -6, 0, Lpx + 6, pth, 3); ctx.fillStyle = D.lin(ctx, 0, 0, 0, pth, [[0, "#c99a5e"], [1, "#a9773f"]]); ctx.fill(); ctx.restore();
      ctx.strokeStyle = "rgba(110,75,35,.35)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i < 6; i++){ var gx0 = 20 + i * Lpx / 6; ctx.moveTo(gx0, 3 + (i % 2) * 5); ctx.lineTo(gx0 + Lpx / 9, 3 + (i % 2) * 5); } ctx.stroke();
      ctx.fillStyle = D.lin(ctx, 4, 0, 16, 0, [[0, "#4a5566"], [1, "#2f3846"]]); D.rr(ctx, 4, -22, 12, 22, 2); ctx.fill();
      ctx.restore();
      ctx.fillStyle = "#3a4656"; ctx.beginPath(); ctx.arc(hx, hy + 2, 6, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#c9d1dc"; ctx.beginPath(); ctx.arc(hx, hy + 2, 2.2, 0, 6.2832); ctx.fill();
      /* bloc en bois clair, posé à plat sur la face supérieure de la planche */
      var sp = (S0 - Math.min(st.s, G.smax)) * pxm, cx0 = hx + ux * sp, cy0 = hy + uy * sp, cx = cx0 + nx * bh / 2, cy = cy0 + ny * bh / 2;
      X.block(ctx, cx, cy, bw, bh, -A, "#dcbb8e", {r:3});
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-A); ctx.strokeStyle = "rgba(140,98,50,.35)"; ctx.lineWidth = 1.1; ctx.beginPath();
      for (i = 0; i < 3; i++){ var yy = -bh / 2 + bh * (i + 1) / 4; ctx.moveTo(-bw / 2 + 6, yy); ctx.bezierCurveTo(-bw / 6, yy - 3, bw / 6, yy + 3, bw / 2 - 6, yy); } ctx.stroke(); ctx.restore();
      /* forces : P de longueur fixe, N et f à la même échelle, partant du milieu de la face de contact ; seulement des lettres */
      var sc = Lp / P, SEGX = [];
      X.force(ctx, cx, cy, cx, cy + Lp, C.P, "P", {w:4.2, hs:13, side:-1, perp:13, at:0.86, s:16});
      X.force(ctx, cx0, cy0, cx0 + nx * s.N * sc, cy0 + ny * s.N * sc, C.N, "N", {w:4.2, hs:13, gap:13, s:16});
      if (s.f > 0.01) SEGX.push([cx0, cy0, cx0 + ux * s.f * sc, cy0 + uy * s.f * sc]); if (s.f > 0.01) X.force(ctx, cx0 - nx * 4, cy0 - ny * 4, cx0 - nx * 4 + ux * s.f * sc, cy0 - ny * 4 + uy * s.f * sc, C.f, "f", {w:5, hs:15, side:(Math.abs(cx0 + ux * s.f * sc + Math.sin(A) * 15 - jx) < jw / 2 + 16 ? -1 : 1), perp:15, at:1, s:17});
      if (s.moving && Math.abs(s.a) > 0.01){ var net = m.value * s.a, kz = 1; while (Math.abs(net) * sc * kz < 50 && kz < 1000) kz *= 2; var Ln = net * sc * kz, tx = cx - ux * Ln, ty = cy - uy * Ln;
        SEGX.push([cx, cy, tx, ty]); X.force(ctx, cx, cy, tx, ty, C.S, "", {w:5, hs:15});
        var lt = "ΣF = " + X.fx(Math.abs(net), 1) + " N", fs = mob ? 14 : 15, tw = D.tw(ctx, lt, fs, 800), lx = cx + nx * (bh / 2 + 22) - ux * bw * 0.38, ly = cy + ny * (bh / 2 + 22) - uy * bw * 0.38, al2 = "right";
        if (lx - tw < 12){ lx = cx + nx * (bh / 2 + 22) + ux * bw * 0.3; ly = cy + ny * (bh / 2 + 22) + uy * bw * 0.3; al2 = "left"; }
        D.T(ctx, lt, lx, ly, {s:fs, w:800, c:C.S, a:al2, halo:"#ffffff", hw:4});
        if (kz > 1) D.T(ctx, "flèche ×" + kz, lx, ly + 16, {s:11, w:700, c:C.S, a:al2, halo:"#ffffff"}); }
      if (s.butee){ var Rb = s.Pp - s.f, kb = 1; while (Rb * sc * kb < 40 && kb < 512) kb *= 2;
        if (Rb > 1e-6){ var Lb = Rb * sc * kb, rb0x = cx + nx * bh * 0.25, rb0y = cy + ny * bh * 0.25, rx1 = rb0x + ux * Lb, ry1 = rb0y + uy * Lb; X.force(ctx, rb0x, rb0y, rx1, ry1, "#5b6576", "", {w:4.4, hs:13}); SEGX.push([rb0x, rb0y, rx1, ry1]);
          D.T(ctx, "R_{butée}", rx1 + nx * 16 + ux * 6, ry1 + ny * 16 + uy * 6, {s:15, w:800, c:"#3a4656", a:"left", halo:"#ffffff", hw:4});
          if (kb > 1) D.T(ctx, "flèche ×" + kb, rx1 + nx * 16 + ux * 6, ry1 + ny * 16 + uy * 6 + 15, {s:11, w:700, c:"#3a4656", a:"left", halo:"#ffffff"}); } }

      /* étiquette α = … : sous la planche, au bout de l'arc, déplacée si une flèche passe là */
      var alab = "α = " + X.fx(al.value, 0) + "°", atw = D.tw(ctx, alab, 16, 800), segsA = [[cx, cy, cx, cy + Lp + 16], [cx0, cy0, cx0 + nx * s.N * sc, cy0 + ny * s.N * sc - 16]].concat(SEGX), boxA = [[jx - jw / 2 - 8, jx + jw / 2 + 8], [cx + 6, cx + 32]];
      /* bandes candidates : sous la planche au bout de l'arc, au-dessus de la planche le long de l'arc, sous le plateau ; sinon α reste lisible dans l'en-tête */
      var aly = hy - 11, alx = A > 0.12 ? X.freeX(segsA, boxA, aly - 11, aly + 11, hx + rr + 8, atw, hx + 21 / Math.tan(A) + 6, W - 12, 10) : null;
      if (alx == null){ var px2 = hx + ux * (rr + 10) + nx * 18, py2 = hy + uy * (rr + 10) + ny * 18; alx = X.freeX(segsA, boxA, py2 - 11, py2 + 11, px2, atw, px2 - 30, px2 + atw + 30, 10); if (alx != null) aly = py2 + (alx - px2) * Math.tan(-A); }
      if (alx == null){ aly = hy + 36; alx = X.freeX(segsA, [[22, 42], [W - 42, W - 22]], aly - 11, aly + 11, hx + rr - atw / 2, atw, 46, W - 46, 10); }
      if (alx != null) D.T(ctx, alab, alx, aly, {s:16, w:800, a:"left", c:"#b45309", halo:"#ffffff", hw:4});
      ctx.fillStyle = D.INK; ctx.beginPath(); ctx.arc(cx, cy, 3, 0, 6.2832); ctx.fill();
      if (!demo.on && !st.touched) X.grip(ctx, G.ex, G.ey, "#b45309", st.T);
      /* ---- graphique : frottement selon α ---- */
      var gy0 = H - gh - 10; D.card(ctx, 10, gy0, W - 20, gh);
      var ymax = P <= 10 ? Math.ceil(P / 2) * 2 : P <= 50 ? Math.ceil(P / 10) * 10 : Math.ceil(P / 20) * 20, ys = ymax <= 10 ? 2 : ymax <= 50 ? 10 : 20;
      var pl = X.plot(ctx, {x:10, y:gy0, w:W - 20, h:gh, x0:0, x1:60, y0:0, y1:ymax, sx:10, sy:ys, yl:"forces (N)", xl:"α (°)", pt:30, pl:40});
      function curve(fn, col, w, dash){ var pts = []; for (var q = 0; q <= 120; q++){ var x = q / 2, r = x * Math.PI / 180; pts.push([pl.X(x), pl.Y(Math.min(fn(r), ymax * 1.02))]); } D.line(ctx, pts, col, w, dash); }
      var Mg = P, a0 = s.alim;
      curve(function(r){ return Mg * Math.sin(r); }, "rgba(200,55,45,.7)", 1.6, [5, 4]);
      curve(function(r){ return ms.value * Mg * Math.cos(r); }, "rgba(217,119,30,.75)", 1.6, [2, 3]);
      curve(function(r){ return Math.tan(r) > ms.value ? s.mkE * Mg * Math.cos(r) : Mg * Math.sin(r); }, C.f, 3);
      if (a0 <= 60){ var hl = nearLim; D.line(ctx, [[pl.X(a0), pl.B], [pl.X(a0), pl.T]], hl ? "rgba(217,119,30,.9)" : "rgba(95,107,122,.6)", hl ? 2 : 1.2, [4, 4]);
        D.tag(ctx, "α lim = " + X.fx(a0, 1) + "°", pl.X(a0) + (a0 > 40 ? -6 : 6), pl.T + 4, {s:hl ? 13 : 11, a:a0 > 40 ? "right" : "left", c:hl ? "#ffffff" : D.MUT, bg:hl ? "#d9771e" : undefined});
        if (hl){ var y1 = pl.Y(Math.min(ymax, Mg * Math.sin(a0 * Math.PI / 180))), y2 = pl.Y(s.mkE * Mg * Math.cos(a0 * Math.PI / 180)); D.line(ctx, [[pl.X(a0), y1], [pl.X(a0), y2]], C.f, 5);
          var pr = 9 + 3 * Math.sin(st.T * 6); ctx.strokeStyle = "rgba(217,119,30,.7)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(pl.X(a0), y1, pr, 0, 6.2832); ctx.stroke();
          D.T(ctx, "décrochage", pl.X(a0) + (a0 > 40 ? -14 : 14), (y1 + y2) / 2, {s:12, w:800, a:a0 > 40 ? "right" : "left", c:"#9a4a08", halo:"#ffffff"}); } }
      D.T(ctx, "P∥", pl.X(58), pl.Y(Math.min(ymax, Mg * Math.sin(58 * Math.PI / 180))) - 10, {s:12, w:800, a:"right", c:C.P, halo:"#ffffff"});
      D.T(ctx, "μs·N", pl.X(4), pl.Y(Math.min(ymax, ms.value * Mg)) + (ms.value * Mg > ymax * 0.8 ? 12 : -10), {s:12, w:800, a:"left", c:"#b05f12", halo:"#ffffff"});
      D.T(ctx, "f", pl.X(Math.min(57, a0 + 7)), pl.Y(s.mkE * Mg * Math.cos(Math.min(57, a0 + 7) * Math.PI / 180)) + 12, {s:13, w:800, c:C.f, halo:"#ffffff"});
      D.ball(ctx, pl.X(al.value), pl.Y(s.f), 5.5, s.moving ? C.S : C.f);
      /* lectures */
      ro.set(0, X.fx(s.N, 1) + " N"); ro.set(1, X.fx(s.f, 1) + " N" + (s.moving ? " (glissement)" : s.butee ? " (au plus μs·N)" : " (statique)")); ro.set(2, X.fx(s.Pp, 1) + " N");
      ro.set(3, X.fx(s.a, 2) + " m/s²"); ro.set(4, X.fx(s.alim, 1) + " °");
      if (mk.value > ms.value) nt.set("On a pris μc = μs : en pratique, μc ≤ μs.", "warn");
      else if (s.moving) nt.set((s.lim ? "tan α = " + X.fx(Math.tan(A), 2) + " > μs = " + X.fx(ms.value, 2) + " : le bloc glisse. " : "tan α = " + X.fx(Math.tan(A), 2) + " ≤ μs, mais le bloc glisse déjà : seul μc compte. ") + (s.a > 0.005 ? "Il accélère (tan α > μc) : " : s.a < -0.005 ? "Il ralentit (tan α < μc) : " : "Vitesse constante (tan α = μc) : ") + "a = g·(sin α − μc·cos α) = " + X.fx(s.a, 2) + " m/s², et f = μc·N = " + X.fx(s.f, 1) + " N.", "");
      else if (s.butee) nt.set("tan α = " + X.fx(Math.tan(A), 2) + " > μs = " + X.fx(ms.value, 2) + " : le bloc a glissé jusqu'à la butée. Le frottement vaut au plus μs·N = " + X.fx(s.f, 1) + " N ; la butée fournit le reste : R<sub>butée</sub> = P∥ − f = " + X.fx(s.Pp - s.f, 1) + " N.", "");
      else nt.set("tan α = " + X.fx(Math.tan(A), 2) + " ≤ μs = " + X.fx(ms.value, 2) + " : équilibre. Le frottement statique compense exactement P∥ : f = " + X.fx(s.f, 1) + " N (au plus μs·N = " + X.fx(ms.value * s.N, 1) + " N).", "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){
        st.dt += dt;
        if (st.ph === 0){ if (al.value < 60 && Math.tan(al.value * Math.PI / 180) <= ms.value + 1e-9) { st.acc = (st.acc || 0) + dt; if (st.acc >= 0.18){ st.acc = 0; al.set(Math.min(60, Math.round(al.value) + 1)); } } else st.ph = 1; }
        else if (st.ph === 1 && st.s >= G.smax - 1e-9){ st.wait += dt; if (st.wait > 1.0){ st.ph = 2; st.wait = 0; st.p2 = 0; st.a2 = al.value; } }
        else if (st.ph === 2){ st.p2 += dt; al.set(D.lerp(st.a2, 8, D.ease(st.p2 / 1.2))); if (st.p2 >= 1.2){ st.ph = 0; st.s = 0; st.v = 0; al.set(8); } }
      }
      var s = sol();
      if (s.moving && st.s < G.smax){ var h = dt * SLOW; st.v = Math.max(0, st.v + s.a * h); if (st.v <= 0 && !s.lim) st.v = 0; st.s = Math.min(G.smax, st.s + st.v * h); if (st.s >= G.smax) st.v = 0; }
      if (!demo.on && st.s >= G.smax - 1e-9){ st.wait += dt; if (st.wait > 1){ st.wait = 0; st.s = 0; st.v = 0; } }
      render();
    });
    lp.play();
  }
});

/* <v8 p5-c05-tir> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la trajectoire au trait, ses deux projections, v_x et v_y dans l'équation, sur la balle et sur le graphe de dessous */
var M = D.M, H = 620, g = 9.81;
SFA.sim({
  id: "p5-c05-tir", ch: "c05", tag: "Projectile",
  titre: "Tir oblique : x(t) uniforme, y(t) uniformément accéléré",
  resume: "À 25 m/s et 45° : 17,7 m/s à l'horizontale du début à la fin, 9,81 m/s de moins chaque seconde à la verticale, 63,7 m de portée.",
  but: "Tire la pointe de la flèche de départ pour régler l'angle et la vitesse, glisse le point du graphe pour choisir l'instant. Regarde les marques au sol (pas égaux) et sur l'axe vertical (pas inégaux). Essaie deux angles complémentaires (par exemple 30° et 60°) : que remarques-tu sur la portée ?",
  aRetenir: "Sans frottement : v<sub>x</sub> = v₀·cos α reste constante ; v<sub>y</sub> = v₀·sin α − g·t varie linéairement. Portée (départ au sol) R = v₀²·sin(2α)/g, maximale à 45°. Flèche H = v₀²·sin²α/(2g).",
  piege: "À une vitesse de départ donnée, α et 90° − α donnent la même portée (si le départ est au sol), mais pas la même flèche ni la même durée. Au sommet, v<sub>y</sub> = 0 mais v<sub>x</sub> ≠ 0 : la vitesse n'est pas nulle.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 23.4, T0 = 0, G = {}, drag = null, tau = 0, hold = 0, play = true;
    var al = k.slider("Angle de tir", 5, 85, 1, 45, "°", tire), v0 = k.slider("Vitesse initiale", 5, 40, 1, 25, "m/s", tire), h0 = k.slider("Hauteur de départ", 0, 20, 1, 0, "m", tire), cp = k.toggle("Montrer l'angle complémentaire (90° − α)", false, tire);
    k.button("Tirer", tire, true);
    var demo = D.demo(k, function(){ v0.set(25); h0.set(0); cp.set(false); drive(0); }), ro = k.readouts(["Portée", "Flèche (hauteur max)", "Durée du vol", "Vitesse à l'arrivée", "vₓ (constante)"]), nt = D.note(k);
    function tire(){ demo.stop(); if (!drag){ tau = 0; hold = 0; play = true; } }
    function calc(a){ var A = a * Math.PI / 180, r = {a: a, v: +v0.value, h: +h0.value}; r.vx = r.v * Math.cos(A); r.vy = r.v * Math.sin(A); r.T = (r.vy + Math.sqrt(r.vy * r.vy + 2 * g * r.h)) / g; r.R = r.vx * r.T; r.H = r.h + r.vy * r.vy / (2 * g); r.ve = Math.sqrt(r.v * r.v + 2 * g * r.h); return r; }
    function en(r, t){ t = D.clamp(t, 0, r.T); return [r.vx * t, Math.max(0, r.h + r.vy * t - g * t * t / 2), r.vy - g * t]; }
    /* ---- démo ---- */
    /* trois vols, puis un arrêt au sommet ; sous la conclusion, la balle finit ce même vol : la scène ne repart de zéro que sous la question */
    function drive(t){ var s = 1.802; if (+al.value !== 45) al.set(45);
      tau = t < 4.4 ? t - 0.5 : t < 8.4 ? t - 4.5 : t < 12.4 ? t - 8.5 : t < 18.2 ? Math.min(s, (t - 12.5) * 1.5) : s + (t - 18.2) * 0.65; if (tau < 0) tau = 0; }
    var TI = [[0, ["Balle lancée :", "quelle vitesse change ?"]],
      [4.4, [["Horizontale : "], ["toujours 17,7 m/s", "BL"]], ["des pas égaux au sol"]],
      [8.4, [["Verticale : "], ["elle diminue", "OR"]], ["9,81 m/s de moins chaque seconde"]],
      [12.4, "Et au sommet ?"],
      [13.7, [["Au sommet : "], ["verticale à zéro", "OR"]], ["la balle avance encore, à 17,7 m/s"]],
      [18.2, [["Seule la "], ["verticale", "OR"], [" change"]], ["le poids tire vers le bas : rien ne freine l'horizontale", "le poids tire seulement vers le bas"]]];
    /* question de départ en grand, sur deux lignes */
    function question(ctx, W, L){ var s = W < 420 ? 28 : 32; while (Math.max(M.w(ctx, L[0], s, "b"), M.w(ctx, L[1], s, "b")) > W - 40) s -= 0.5; M.T(ctx, L[0], 20, 29, {s: s, st: "b"}); M.T(ctx, L[1], 20, 63, {s: s, st: "b"}); }
    /* ---- gestes ---- */
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(type, z){ var p = V.pt(z), A = G.A, B = G.B, n = G.tip && Math.hypot(p.x - G.tip[0], p.y - G.tip[1]) < 30 ? "v" : B && p.x > B.L - 10 && p.x < B.R + 10 && p.y > B.T - 10 && p.y < B.B + 18 ? "t" : null; if (type === "move"){ c.cv.style.cursor = n === "v" ? "grab" : n ? "ew-resize" : "default"; return; }
      if (type === "down" && n){ drag = n; demo.stop(); play = false; if (n === "v") tau = 0; }
      if (drag === "v" && type === "drag"){ var dx = Math.max(2, p.x - A.X(0)), dy = A.Y(+h0.value) - p.y; al.set(D.clamp(Math.round(Math.atan2(dy, dx) * 180 / Math.PI), 5, 85)); v0.set(D.clamp(Math.round(Math.hypot(dx, dy) / KV), 5, 40)); tau = 0; } if (drag === "t" && (type === "down" || type === "drag")) tau = D.clamp(B.ix(p.x), 0, calc(+al.value).T);
      if (type === "up"){ if (drag === "v"){ tau = 0; play = true; hold = 0; } drag = null; } });
    var KV = 2.5;
    function vecteur(ctx, x, y, dx, dy, col, i, al2, d, W){ if (Math.hypot(dx, dy) < 7 || al2 < 0.02) return; if (W && x + dx + d[0] > W - 20) d = [-dx / 2 + 4, -17]; ctx.save(); ctx.globalAlpha *= al2; M.fl(ctx, x, y, x + dx, y + dy, col, 2.8); M.nomvec(ctx, "v", i, x + dx + d[0], y + dy + d[1], 18, col, "center"); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), r = calc(+al.value), r2 = calc(90 - r.a), duo = on ? false : cp.value && r.a !== 45, f1 = function(v){ return D.fx(v, 1); }, f2 = function(v){ return D.fx(v, v < 1 ? 2 : 1); }, tt = D.clamp(tau, 0, r.T), q = en(r, tt), n = function(a, b){ return on ? Math.min(D.u(t, a, a + 0.4), 1 - D.u(t, b - 0.3, b)) : 0; }, i;
      M.page(ctx, W, H); if (on && !h[0]) question(ctx, W, h[1]); else if (on) M.head(ctx, W, h[1], h[2], 0.4 + 0.6 * D.u(t, h[0], h[0] + 0.25)); else M.head(ctx, W, [["Portée : "], [f2(r.R) + " m", "VE"]], duo ? ["à " + r.a + "° comme à " + r2.a + "°" + (r.h ? " ? non : " + f2(r2.R) + " m, car le départ est en hauteur" : " : la même"), r.h ? "à " + r2.a + "° : " + f2(r2.R) + " m" : "la même à " + r2.a + "°"] : ["sommet à " + D.fx(r.H, r.H < 0.1 ? 3 : r.H < 1 ? 2 : 1) + " m, vol de " + D.fx(r.T, 2) + " s"]);
      /* ---- équations, à la même place : vitesses, ou portée ---- */
      var por = !on && !drag && !r.h && tt >= r.T - 1e-6, es = mob ? 24 : 30; if (por){ M.eq(ctx, [["*R*", "VE"], " = ", {f: [["*v*_{0}^{2} sin 2*α*"], "*g*"]}, " ≈ ", [f2(r.R) + " m", "VE"]], W / 2 + 8, mob ? 124 : 128, {s: mob ? 27 : 34, mx: W - 60}); }
      else { var fx0 = on && t >= 8.4 && t < 12.4 ? 0.35 : 1, fy0 = on && t >= 4.4 && t < 8.4 ? 0.35 : 1, E1 = [["*v*_{x}", "BL"], " = *v*_{0} cos *α* " + (on && t < 4.4 ? "= " : "≈ "), [(on && t < 4.4 ? "?" : f1(r.vx)) + " m/s", "BL"]], E2 = [["*v*_{y}", "OR"], " = *v*_{0} sin *α* − *g* *t* " + (on && t < 8.4 || Math.abs(q[2]) < 0.05 ? "= " : "≈ "), [(on && t < 8.4 ? "?" : Math.abs(q[2]) < 0.05 ? "0" : f1(q[2])) + " m/s", "OR"]], w2, xl; while ((w2 = M.eqb(ctx, [["*v*_{y}", "OR"], " = *v*_{0} sin *α* − *g* *t* = −00,0 m/s"], es).w) > W - 42) es -= 0.5; xl = (W - w2) / 2; ctx.save(); ctx.globalAlpha *= fx0; M.eq(ctx, E1, xl, 104, {s: es, a: "left"}); ctx.restore(); ctx.save(); ctx.globalAlpha *= fy0; M.eq(ctx, E2, xl, mob ? 138 : 143, {s: es, a: "left"}); ctx.restore(); }
      /* ---- trajectoire, même échelle sur les deux axes ---- */
      var xm = on ? 74 : Math.max(r.R, duo ? r2.R : 0, 6) * 1.16, ym = on ? 25.5 : Math.max(r.H, duo ? r2.H : 0, 2) * 1.08, L = 46, yG = mob ? 332 : 374, u = Math.min((W - L - 26) / xm, (yG - (mob ? 184 : 188)) / ym), st = D.nice(Math.max(xm * 0.19, 34 / u)), xt = [], yt = []; xm = (W - L - 26) / u; ym = Math.max(ym, 30 / u); for (i = 1; i * st <= xm; i++) xt.push([i * st, (xm - i * st) * u < 46 ? null : D.nz(i * st, 1)]); for (i = 1; i * st <= ym; i++) yt.push([i * st, r.h > 0 && Math.abs(i * st - r.h) * u < 13 ? null : D.nz(i * st, 1)]);
      var A = G.A = M.axes(ctx, {L: L, R: L + xm * u, T: yG - ym * u, B: yG, x0: 0, x1: xm, y0: 0, y1: ym, xt: xt, yt: yt, nx: "*x* (m)", nxb: 1}); M.T(ctx, "*y* (m)", 14, A.T - 20, {s: 14.5}); if (r.h > 0){ M.line(ctx, [[A.X(0), yG], [A.X(0), A.Y(r.h)]], "EN", 4); M.appui(ctx, A.X(0), A.Y(r.h), A.X(0) - 22, A.Y(r.h), "EN"); }
      function arc(s, tmax, col, w, dash){ var P = [], j, m = 90; for (j = 0; j <= m; j++){ var e = en(s, tmax * j / m); P.push([A.X(e[0]), A.Y(e[1])]); } M.line(ctx, P, col, w, dash); }
      arc(r, r.T, M.pale(ctx, "EN", 0.72), 1.6, [5, 5]); if (duo) arc(r2, r2.T, M.pale(ctx, "EN", 0.72), 1.6, [5, 5]);
      /* positions toutes les 0,4 s et leurs projections */
      var dt = [0.01, 0.02, 0.05, 0.1, 0.2, 0.4, 0.8].filter(function(z){ return r.T / z <= 13; })[0] || 0.8, px = on ? Math.max(n(4.4, 8.4), n(18.2, 99)) : 1, py = on ? Math.max(n(8.4, 12.4), n(18.2, 99)) : 1; if (!duo) for (i = 0; i * dt <= tt + 1e-9; i++){ var e = en(r, i * dt), X = A.X(e[0]), Y = A.Y(e[1]); if (px > 0){ ctx.save(); ctx.globalAlpha *= px; M.line(ctx, [[X, Y], [X, yG]], M.pale(ctx, "BL", 0.55), 1); M.line(ctx, [[X, yG - 7], [X, yG + 1]], "BL", 3); ctx.restore(); } if (py > 0){ ctx.save(); ctx.globalAlpha *= py; M.line(ctx, [[X, Y], [A.X(0), Y]], M.pale(ctx, "OR", 0.6), 1); M.line(ctx, [[A.X(0) - 1, Y], [A.X(0) + 7, Y]], "OR", 3); ctx.restore(); } }
      arc(r, tt, "EN", 2.8); if (!duo) for (i = 0; i * dt <= tt + 1e-9; i++){ e = en(r, i * dt); M.pt(ctx, A.X(e[0]), A.Y(e[1]), M.pale(ctx, "EN", 0.35), 3); }
      if (duo){ var t2 = D.clamp(tau, 0, r2.T), e2 = en(r2, t2); arc(r2, t2, "EN", 2.8); var a1 = en(r, r.T / 2), a2 = en(r2, r2.T / 2); M.T(ctx, r.a + "°", A.X(a1[0]), A.Y(a1[1]) + (r.a < 45 ? 18 : -16), {s: 18, c: "VE", a: "center"}); M.T(ctx, r2.a + "°", A.X(a2[0]), A.Y(a2[1]) + (r2.a < 45 ? 18 : -16), {s: 18, c: "VE", a: "center"}); M.pt(ctx, A.X(e2[0]), A.Y(e2[1]), "EN", 6.5); }
      /* balle et ses deux vitesses */
      var bx = A.X(q[0]), by = A.Y(q[1]), vole = tt < r.T - 1e-6, av = 1, z0 = tt < 0.02 && !on; if (vole && av > 0 && !z0 && !duo){ var bas = q[2] < 0 ? D.clamp((yG + 4 - (by - q[2] * KV)) / 12, 0, 1) : 1; vecteur(ctx, bx, by, r.vx * KV, 0, "BL", "x", (on && t >= 8.4 && t < 12.4 ? 0.3 : 1) * D.clamp((yG - by - 8) / 8, 0, 1), [17, r.vx * KV > 12 ? 1 : 10], W); vecteur(ctx, bx, by, 0, -q[2] * KV, "OR", "y", (on && t >= 4.4 && t < 8.4 ? 0.3 : 1) * bas, [q[2] > 0 ? 0 : -18, q[2] > 0 ? -12 : -2]); } M.pt(ctx, bx, by, "EN", 7);
      if (on && t >= 13.7 && t < 18.2) M.T(ctx, "sommet", bx, by + 20, {s: 16, c: "GR", a: "center", st: "i"});
      /* flèche de départ et angle */
      G.tip = null; if (!on && (drag === "v" || tt < 0.02 || !play && drag !== "t" && tt < 0.02)){ var g0 = A.X(0), g1 = A.Y(r.h), ca = Math.cos(r.a * Math.PI / 180), sa = Math.sin(r.a * Math.PI / 180), xx = g0 + r.v * KV * ca, yy = g1 - r.v * KV * sa; M.fl(ctx, g0, g1, xx, yy, "EN", 3); M.angle(ctx, g0, g1, 26, -r.a * Math.PI / 180, 0, "VE"); M.T(ctx, r.a + "°", g0 + 34, g1 - 9, {s: 16, c: "VE"}); M.poi(ctx, xx, yy, "EN", 7, drag ? null : T0); G.tip = [xx, yy]; }
      else if (!on && vole){ var x1 = A.X(0) + r.v * KV * Math.cos(r.a * Math.PI / 180), y1 = A.Y(r.h) - r.v * KV * Math.sin(r.a * Math.PI / 180); M.fl(ctx, A.X(0), A.Y(r.h), x1, y1, M.pale(ctx, "EN", 0.5), 2); M.poi(ctx, x1, y1, "EN", 6); G.tip = [x1, y1]; } else if (!on){ x1 = A.X(0) + r.v * KV * Math.cos(r.a * Math.PI / 180); y1 = A.Y(r.h) - r.v * KV * Math.sin(r.a * Math.PI / 180); M.fl(ctx, A.X(0), A.Y(r.h), x1, y1, "EN", 2.4); M.poi(ctx, x1, y1, "EN", 7, T0); G.tip = [x1, y1]; }
      /* portée cotée */
      var cr = on || vole ? 0 : 1; if (cr > 0 && r.R * u > 20){ ctx.save(); ctx.globalAlpha *= cr; M.line(ctx, [[A.X(0), yG + 4], [A.X(0), yG + 42]], "VE", 1); M.line(ctx, [[A.X(r.R), yG + 4], [A.X(r.R), yG + 42]], "VE", 1); M.cote(ctx, A.X(0), yG + 35, A.X(r.R), yG + 35, "*R* ≈ " + f2(r.R) + " m", "VE", 17); ctx.restore(); }
      /* ---- v(t) ---- */
      var vm = Math.max(r.v, Math.abs(r.vy - g * r.T), duo ? r2.v : 0, 4) * 1.06, Tm = on ? 4.5 : Math.max(r.T, duo ? r2.T : 0, 0.3) * 1.04, sx = D.nice(Tm / 4.5), sy = D.nice(vm / 1.4), yv = [], B = {L: 46, R: W - 52, T: yG + 72, B: 566}; for (i = -2; i <= 2; i++) if (Math.abs(i * sy) <= vm && i) yv.push([i * sy, D.nz(i * sy, 1)]);
      B = G.B = M.axes(ctx, {L: B.L, R: B.R, T: B.T, B: B.B, x0: 0, x1: Tm, y0: -vm, y1: vm, yt: yv}); M.T(ctx, "vitesse (m/s)", B.L + 10, B.T - 11, {s: 15}); M.T(ctx, "*t* (s)", W - 16, B.B + 13, {s: 16, a: "right"}); for (i = 1; i * sx <= Tm; i++){ M.line(ctx, [[B.X(i * sx), B.ay - 3.5], [B.X(i * sx), B.ay + 3.5]], "EN", 1.2); M.line(ctx, [[B.X(i * sx), B.B], [B.X(i * sx), B.B + 4]], "GR", 1); M.T(ctx, D.nz(i * sx, 2), B.X(i * sx), B.B + 13, {s: 14, c: "GR", a: "center"}); }
      if (!duo || !on){ M.line(ctx, [[B.X(0), B.Y(r.vx)], [B.X(r.T), B.Y(r.vx)]], M.pale(ctx, "BL", 0.65), 1.4); M.line(ctx, [[B.X(0), B.Y(r.vy)], [B.X(r.T), B.Y(r.vy - g * r.T)]], M.pale(ctx, "OR", 0.65), 1.4);
        M.line(ctx, [[B.X(0), B.Y(r.vx)], [B.X(tt), B.Y(r.vx)]], "BL", 3); M.line(ctx, [[B.X(0), B.Y(r.vy)], [B.X(tt), B.Y(q[2])]], "OR", 3); if (on) { M.pt(ctx, B.X(tt), B.Y(r.vx), "BL", 5.5); M.pt(ctx, B.X(tt), B.Y(q[2]), "OR", 5.5); } else { M.line(ctx, [[B.X(tt), B.Y(r.vx)], [B.X(tt), B.Y(q[2])]], "GR", 1, [3, 3]); M.poi(ctx, B.X(tt), B.Y(r.vx), "BL", 6); M.poi(ctx, B.X(tt), B.Y(q[2]), "OR", 6, drag ? null : T0); }
        var ye = B.Y(r.vx), yf = B.Y(r.vy - g * r.T), xe = Math.min(W - 22, B.X(r.T) + (on ? 12 : 15)); if (Math.abs(ye - yf) < 18) yf = ye + 18; M.T(ctx, "*v*_{x}", xe, ye - 1, {s: 18, c: "BL"}); M.T(ctx, "*v*_{y}", xe, Math.min(B.B - 2, yf - 3), {s: 18, c: "OR"}); }
      else { [[r, tau], [r2, tau]].forEach(function(s){ var e = D.clamp(s[1], 0, s[0].T); M.line(ctx, [[B.X(0), B.Y(s[0].vx)], [B.X(e), B.Y(s[0].vx)]], "BL", 2.6); M.line(ctx, [[B.X(0), B.Y(s[0].vy)], [B.X(e), B.Y(s[0].vy - g * e)]], "OR", 2.6); M.pt(ctx, B.X(e), B.Y(s[0].vx), "BL", 4.5); M.pt(ctx, B.X(e), B.Y(s[0].vy - g * e), "OR", 4.5); if (B.X(e) > B.L + 120) M.T(ctx, s[0].a + "°", B.X(e) + 9, B.Y(s[0].vx) - 12, {s: 15, c: "BL"}); }); }
      M.leg(ctx, W, 603, mob ? [["*v*_{x} : horizontale", "BL"], ["*v*_{y} : verticale", "OR"], ["*R* : portée", "VE"]].slice(0, on ? 2 : 3) : [["*v*_{x} : vitesse horizontale", "BL"], ["*v*_{y} : vitesse verticale", "OR"], ["*R* : portée", "VE"]].slice(0, on ? 2 : 3), mob ? 14 : 16); V.end();
      var a = on && t < 21; ro.set(0, a ? "?" : f2(r.R) + " m"); ro.set(1, a ? "?" : D.fx(r.H, r.H < 0.1 ? 3 : r.H < 1 ? 2 : 1) + " m"); ro.set(2, a ? "?" : D.fx(r.T, 2) + " s"); ro.set(3, a ? "?" : D.fx(r.ve, 1) + " m/s"); ro.set(4, on && t < 4.4 ? "?" : D.fx(r.vx, 1) + " m/s");
      nt(a ? "Une marque toutes les 0,4 s. Frottement de l'air négligé." : r.h ? "Départ à " + r.h + " m de haut : la balle arrive plus vite (" + f1(r.ve) + " m/s) qu'elle n'est partie, et la formule R = v₀²·sin(2α)/g ne suffit plus. Frottement de l'air négligé." : "R = v₀²·sin(2α)/g = " + r.v + "² × sin(" + 2 * r.a + "°) / 9,81 ≈ " + f2(r.R) + " m. Une marque toutes les " + D.nz(dt, 2) + " s. Frottement de l'air négligé."); }
    k.draw(render);
    k.loop(function(){ var d = tick(); T0 += d; if (demo.on){ demo.t += d; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (play && !drag){ var T = Math.max(calc(+al.value).T, cp.value ? calc(90 - +al.value).T : 0); if (hold < 0.9) hold += d; else if (tau < T) tau = Math.min(T, tau + d * Math.max(1, T / 4.5)); else if ((hold += d) > 3.6){ hold = 0; tau = 0; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c05-tir> */

SFA.sim({
  id: "p5-c05-blocs", ch: "c05", tag: "Course",
  titre: "Course de blocs sur une pente : quel matériau gagne ?",
  resume: "Trois blocs de matériaux différents sur la même rampe : qui démarre, qui arrive le premier ?",
  but: "Trois blocs sont lâchés en même temps sur une rampe de 3 m, chacun sur son couloir. Choisis le couple de matériaux de chaque bloc et règle l'angle (curseur, ou tire le haut de la rampe). Certains ne démarrent pas ! Teste aussi la face étroite du bloc 1 : change-t-elle quelque chose ? Pour aller plus loin : le modèle du frottement solide (μ<sub>s</sub>, μ<sub>c</sub>) dépasse le programme de Première.",
  aRetenir: "Un bloc glisse seulement si tan α > μ<sub>s</sub> ; alors a = g·(sin α − μ<sub>c</sub>·cos α) et le temps de descente vaut t = √(2L/a). Plus μ<sub>c</sub> est petit, plus a est grand. La masse et la surface de contact ne comptent pas dans le modèle du frottement sec.",
  piege: "Un bloc qui ne démarre pas n'est pas « sans force » : le frottement statique équilibre P∥. Et le coefficient dépend du couple de matériaux (pas d'un seul) ; les valeurs données ici sont des ordres de grandeur arrondis.",
  build: function(k, S){
    var D = LABC, X = PLF, C = X.C, c = X.canvas(k, 0.98, 1.5);
    var mats = [["rub", "Caoutchouc sur béton (μs 1,0 ; μc 0,8)"], ["bois", "Bois sur bois (μs 0,5 ; μc 0,3)"], ["acier", "Acier sur acier sec (μs 0,7 ; μc 0,5)"], ["tef", "Téflon sur acier (μs 0,05 ; μc 0,04)"], ["glace", "Acier sur glace (μs 0,03 ; μc 0,02)"]];
    var val = {rub:[1.0, 0.8], bois:[0.5, 0.3], acier:[0.7, 0.5], tef:[0.05, 0.04], glace:[0.03, 0.02]};
    var nom = {rub:"Caoutchouc / béton", bois:"Bois / bois", acier:"Acier / acier", tef:"Téflon / acier", glace:"Acier / glace"};
    var tex = {rub:"#2d3138", bois:"#b98a52", acier:"#9aa4b1", tef:"#e9edf1", glace:"#a8c8de"};
    function stop(){ demo.stop(); }
    var al = k.slider("Angle de la pente", 5, 50, 1, 30, "°", function(){ stop(); race(); });
    var s1 = k.select("Bloc 1 (bleu)", mats, "bois", function(){ stop(); race(); }), s2 = k.select("Bloc 2 (rouge)", mats, "tef", function(){ stop(); race(); }), s3 = k.select("Bloc 3 (vert)", mats, "rub", function(){ stop(); race(); });
    var etr = k.toggle("Bloc 1 posé sur sa face étroite (surface ÷ 4)", false, stop);
    var demo = D.demo(k, function(){ st.ri = 0; al.set(30); race(); });
    k.button("Départ !", function(){ race(); }, true);
    var ro = k.readouts(["Bloc 1", "Bloc 2", "Bloc 3"]);
    var nt = k.note("", "");
    var LM = 3, SLOWX = 2, COL = ["#1a5fa8", "#c8372d", "#0f7a5c"], NAMES = ["bleu", "rouge", "vert"];
    var st = {T:0, t:0, hold:0, ri:0, touched:false}, G = {ax:0, ay:0, hx:0, hy:0};
    function race(){ st.t = 0; st.hold = 0; }
    function res(sel){ var A = al.value * Math.PI / 180, g = X.g, v = val[sel.value], slide = Math.tan(A) > v[0] + 1e-12, a = slide ? g * (Math.sin(A) - v[1] * Math.cos(A)) : 0; return {slide:slide, a:a, T:slide ? Math.sqrt(2 * LM / a) : Infinity, v:v, key:sel.value}; }
    X.drag(c, function(){ return [{x:G.hx, y:G.hy, r:28, cur:"ns-resize", set:function(p){ al.set(Math.round(D.clamp(Math.atan2(G.ay - p.y, Math.max(1, p.x - G.ax)) * 180 / Math.PI, 5, 50))); race(); k.redraw(); }}]; }, function(){ demo.stop(); st.touched = true; });
    function poly(ctx, pts, fill, stroke){ ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.lineJoin = "round"; ctx.stroke(); } }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, A = al.value * Math.PI / 180, R = [res(s1), res(s2), res(s3)], i;
      c.clear(); D.bg(ctx, W, H, 24);
      var order = [0, 1, 2].filter(function(j){ return R[j].slide; }).sort(function(p, q){ return R[p].T - R[q].T; });
      /* ---- carte du haut ---- */
      var hh = mob ? 66 : 60; D.card(ctx, 10, 10, W - 20, hh);
      var fin = order.length && st.t >= R[order[0]].T;
      D.T(ctx, fin ? "1er : bloc " + NAMES[order[0]] + " en " + X.fx(R[order[0]].T, 2) + " s" : order.length ? "t = " + X.fx(st.t, 2) + " s" : "aucun bloc ne glisse", 26, 10 + hh * 0.38, {s:mob ? 20 : 23, w:800, a:"left", c:fin ? COL[order[0]] : D.INK});
      D.T(ctx, "rampes de 3 m à " + X.fx(al.value, 0) + "° · tan α = " + X.fx(Math.tan(A), 2) + " · ralenti ×" + SLOWX, 26, 10 + hh * 0.76, {s:12, w:600, a:"left", c:D.MUT});
      if (fin && !mob) D.T(ctx, "t = " + X.fx(st.t, 2) + " s", W - 26, 10 + hh * 0.38, {s:14, w:800, a:"right", c:D.INK});
      /* ---- trois rampes identiques, vues de profil, décalées vers le haut : une par bloc ---- */
      var cardH = mob ? 82 : 70, sy0 = 10 + hh + 12, sy1 = H - cardH - 22, dy = mob ? 50 : 62, dx = mob ? 10 : 14, LS = 3.6, mx = 16;
      var Lpx = Math.min((W - 2 * mx - 2 * dx - 10) / Math.cos(A), (sy1 - sy0 - 2 * dy - 36) / Math.sin(A)), Lx = Lpx * Math.cos(A), Hh = Lpx * Math.sin(A), pxm = Lpx / LS;
      var ax = (W - Lx - 2 * dx) / 2, ay = sy1 - 4, u = [Math.cos(A), -Math.sin(A)], n = [-Math.sin(A), -Math.cos(A)];
      G.ax = ax; G.ay = ay; G.hx = ax + Lx; G.hy = ay - Hh;
      function P2(k, sv, h){ return [ax + k * dx + u[0] * sv * pxm + n[0] * h, ay - k * dy + u[1] * sv * pxm + n[1] * h]; }
      var sStart = 3.3, sEnd = sStart - LM, bl = 0.36 * pxm, bhh = mob ? 24 : 28;
      var TAGS = [];
      for (i = 2; i >= 0; i--){
        var k0 = [ax + i * dx, ay - i * dy], k1 = [k0[0] + Lx, k0[1]], k2 = [k0[0] + Lx, k0[1] - Hh], sh = 0.06 * i;
        if (i === 0) D.shadow(ctx, k0[0] + Lx * 0.55, ay + 5, Lx * 0.6, 8, 0.2);
        if (D.dk(ctx)){ var c0 = ["#2c3646", "#263040", "#212a38"][i]; D.raw(ctx, function(){ poly(ctx, [k0, k1, k2], D.lin(ctx, 0, k2[1], 0, k0[1], [[0, c0], [1, "#151c27"]]), "rgba(150,180,230,.3)"); }); }
        else poly(ctx, [k0, k1, k2], D.lin(ctx, 0, k2[1], 0, k0[1], [[0, D.shade("#dfe5ec", sh)], [1, D.shade("#c4ccd8", sh)]]), "rgba(19,35,58,.45)");
        D.line(ctx, [k0, k2], D.shade(COL[i], 0.15), 3);
        /* départ et arrivée (damier) sur la pente */
        var fa = P2(i, sEnd - 0.2, 0); for (var q = 0; q < 4; q++){ var s0 = sEnd - 0.26 + 0.06 * (q % 2), hq = 5 * Math.floor(q / 2); poly(ctx, [P2(i, s0, hq), P2(i, s0 + 0.06, hq), P2(i, s0 + 0.06, hq + 5), P2(i, s0, hq + 5)], "#26303d"); }
        D.line(ctx, [P2(i, sStart + 0.2, 0), P2(i, sStart + 0.2, 12)], "rgba(19,35,58,.5)", 2);
        /* bloc, posé à plat dans son couloir */
        var r = R[i], dist = r.slide ? Math.min(0.5 * r.a * st.t * st.t, LM) : 0, sc = sStart - dist, nar = i === 0 && etr.value, blv = nar ? bl * 0.55 : bl, bhv = nar ? bhh * 1.8 : bhh;
        var ctr = P2(i, sc, bhv / 2);
        D.shadow(ctx, ctr[0] - n[0] * bhv / 2, ctr[1] - n[1] * bhv / 2 + 2, blv * 0.55, 3, 0.22);
        X.block(ctx, ctr[0], ctr[1], blv, bhv, -A, COL[i], {r:3});
        var sm0 = P2(i, sc - blv / pxm / 2, 0), sm1 = P2(i, sc + blv / pxm / 2, 0); D.line(ctx, [sm0, sm1], tex[r.key], 4);
        D.T(ctx, "" + (i + 1), ctr[0], ctr[1], {s:12, w:800, c:"#ffffff"});
        if (r.slide && st.t >= r.T){ var tp = P2(i, sc + blv / pxm / 2 + 0.14, bhv * 0.5); TAGS.push([X.fx(r.T, 2) + " s", tp[0], tp[1], {s:12, c:COL[i], a:"left"}]); }
        else if (!r.slide){ var tq = P2(i, sc, bhv + 15); TAGS.push(["immobile", tq[0], tq[1], {s:11, c:D.MUT}]); }
      }
      TAGS.forEach(function(q){ D.tag(ctx, q[0], q[1], q[2], q[3]); });
      if (!demo.on && !st.touched) X.grip(ctx, G.hx, G.hy, D.INK, st.T);
      X.arc(ctx, ax, ay, 42, -A, 0, "#b45309", 2); D.T(ctx, "α", ax + 52 * Math.cos(A / 2) + 4, ay - 52 * Math.sin(A / 2), {s:14, w:800, c:"#b45309", halo:"#ffffff"});
      /* ---- classement en gros : 1er / 2e / 3e ---- */
      var ky = H - cardH - 10, cw = (W - 20) / 3; D.card(ctx, 10, ky, W - 20, cardH);
      var ranks = order.concat([0, 1, 2].filter(function(j){ return !R[j].slide; }));
      ranks.forEach(function(j, p){ var x0 = 10 + p * cw + (mob ? 10 : 12), r = R[j], done = r.slide && st.t >= r.T;
        if (!r.slide){ D.T(ctx, (j + 1) + " · immobile", x0, ky + 22, {s:mob ? 14 : 18, w:800, a:"left", c:COL[j]}); }
        else { D.T(ctx, p === 0 ? "1er" : (p + 1) + "e", x0, ky + 22, {s:mob ? 18 : 22, w:800, a:"left", c:COL[j]});
          var tt = done ? X.fx(r.T, 2) + " s" : "…";
          if (mob) D.T(ctx, tt, x0, ky + 45, {s:15, w:800, a:"left", c:D.INK}); else D.T(ctx, tt, x0 + 52, ky + 22, {s:16, w:800, a:"left", c:D.INK}); }
        D.T(ctx, (j + 1) + " · " + (mob ? nom[r.key].split(" / ")[0] : nom[r.key]), x0, ky + (mob ? 66 : 48), {s:11, w:700, a:"left", c:D.MUT}); });
      for (var j0 = 0; j0 < 3; j0++) ro.set(j0, R[j0].slide ? "t = " + X.fx(R[j0].T, 2) + " s (a = " + X.fx(R[j0].a, 2) + " m/s²)" : "ne démarre pas");
      nt.set(!order.length ? "Aucun bloc ne glisse : tan α = " + X.fx(Math.tan(A), 2) + " est inférieur ou égal à tous les μs. Augmente l'angle." : "Gagnant sur 3 m : bloc " + NAMES[order[0]] + " en " + X.fx(R[order[0]].T, 2) + " s. Seuil : un bloc glisse si tan α = " + X.fx(Math.tan(A), 2) + " dépasse son μs." + (etr.value ? " Le bloc 1 sur sa face étroite a exactement le même temps." : ""), !order.length ? "warn" : "");
    }
    k.draw(render);
    var ANG = [30, 50, 20];
    var lp = k.loop(function(dt){
      st.T += dt; var R = [res(s1), res(s2), res(s3)], tend = 0, any = false;
      R.forEach(function(r){ if (r.slide){ any = true; tend = Math.max(tend, r.T); } });
      if (!any) tend = 2.5; tend = Math.min(tend, 8);
      if (st.t < tend) st.t = Math.min(tend, st.t + dt / SLOWX);
      else { st.hold += dt; if (st.hold > 2.2){ if (demo.on){ st.ri = (st.ri + 1) % ANG.length; al.set(ANG[st.ri]); } race(); } }
      render();
    });
    lp.play();
  }
});

/* <v8 p5-c05-golf> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un trou de golf en miniature ; deux balles partent ensemble, l'une sans air, l'autre freinée par l'air ; le profil du vol se trace dans la carte */
var Q = D.Q, H = 620, BV = "#c9590a", BA = "#1a5fa8", g = 9.81, KD = 0.5 * 1.2 * 0.25 * 1.432e-3 / 0.0459;
SFA.sim({
  id: "p5-c05-golf", ch: "c05", tag: "Réaliste",
  titre: "Balle de golf : trajectoire idéale et trajectoire avec l'air",
  resume: "À 65 m/s et 20° : 277 m sans air, 157 m avec l'air, et une chute plus raide que la montée.",
  but: "Frappe une balle de golf : l'une vole sans air (orange), l'autre dans l'air (bleu). Tire la pointe de la flèche noire pour changer l'angle et la vitesse, glisse la maquette pour la tourner. Trouve l'angle qui donne la plus grande portée dans chaque cas.",
  aRetenir: "Sans frottement, la portée maximale s'obtient à 45° et la trajectoire est une parabole symétrique. Avec la résistance de l'air, la portée est nettement plus petite, la trajectoire est dissymétrique (descente plus raide) et l'angle optimal est inférieur à 45°.",
  piege: "Les formules du tir oblique (portée = v₀²·sin 2α/g) sont des modèles du vide : à 65 m/s, une balle de golf perd souvent 40 à 60 % de sa portée à cause de l'air. Ce modèle ne contient pas la rotation de la balle (backspin), qui la fait voler plus loin dans la réalité.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 23.4, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), z = 0, drag = false, MV = {}, MB = {}, U = null, YM = null, KH = null, EV = false;
    var v0 = k.slider("Vitesse initiale", 20, 80, 1, 65, "m/s", frappe), al = k.slider("Angle de tir", 5, 80, 1, 20, "°", frappe), air = k.toggle("Résistance de l'air (trajectoire réelle)", true, frappe);
    k.button("Frapper la balle", frappe, true); k.button("Comparer les angles", function(){ demo.stop(); air.set(true); EV = true; z = 0; U = YM = KH = null; });
    var demo = D.demo(k, function(){ v0.set(65); al.set(20); air.set(true); EV = false; U = YM = KH = null; orb.remet(); drive(0); }), ro = k.readouts(["Portée idéale (vide)", "Portée avec l'air", "Flèche avec l'air", "Durée avec l'air", "Angle optimal avec l'air", "Perte de portée"]), nt = D.note(k);
    function frappe(){ if (demo.on || EV) U = YM = KH = null; EV = false; demo.stop(); z = 0; }
    /* ---- vol : Runge-Kutta, traînée en v² ; points [x, y, t] ---- */
    function vol(Vi, a, kd){ var key = Vi + "|" + a + "|" + (kd ? 1 : 0); if (MV[key]) return MV[key]; var A = a * Math.PI / 180, s = [0, 0, Vi * Math.cos(A), Vi * Math.sin(A)], h = 0.01, P = [[0, 0, 0]], hm = 0, t = 0, i, n, f, pas = Math.max(1, Math.round(2 * s[3] / g / h / 110));
      function d(q){ var w = Math.hypot(q[2], q[3]); return [q[2], q[3], -kd * w * q[2], -g - kd * w * q[3]]; } function pl(q, r, m){ return q.map(function(x, j){ return x + r[j] * m; }); }
      for (i = 0; i < 4000; i++){ var k1 = d(s), k2 = d(pl(s, k1, h / 2)), k3 = d(pl(s, k2, h / 2)), k4 = d(pl(s, k3, h)); n = s.map(function(x, j){ return x + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]); }); if (n[1] < 0){ f = s[1] / (s[1] - n[1]); P.push([s[0] + (n[0] - s[0]) * f, 0, t + h * f]); break; } s = n; t += h; hm = Math.max(hm, s[1]); if (i % pas === pas - 1) P.push([s[0], s[1], t]); }
      if (!kd){ hm = Math.pow(Vi * Math.sin(A), 2) / (2 * g); } return (MV[key] = {P: P, R: P[P.length - 1][0], T: P[P.length - 1][2], H: hm, chute: Math.atan2(-n[3], n[2]) * 180 / Math.PI}); }
    function meilleur(Vi){ if (MB[Vi]) return MB[Vi]; var b = null, a; for (a = 20; a <= 50; a++){ var r = vol(Vi, a, KD); if (!b || r.R > b.R) b = {a: a, R: r.R}; } return (MB[Vi] = b); }
    function ou(F, t){ var P = F.P, i; if (t >= F.T) return P[P.length - 1]; for (i = 1; i < P.length - 1 && P[i][2] < t; i++); var u = D.clamp((t - P[i - 1][2]) / (P[i][2] - P[i - 1][2] || 1), 0, 1); return [D.lerp(P[i - 1][0], P[i][0], u), D.lerp(P[i - 1][1], P[i][1], u), t]; }
    /* ---- démo ---- */
    /* premier coup sous la question ; second coup à 11,4 s, puis on reste sur cette image jusqu'à la fin de la boucle */
    function drive(t){ var s = {te: -1, club: 0, fan: 0}; if (t < 11.4){ s.te = (t - 0.9) * 1.335; s.club = t - 0.9; } else { s.te = (t - 12.1) * 1.1; s.club = t - 12.1; } return s; }
    var TI = [[0, ["Une balle de golf :", "que change l'air ?"]],
      [4.3, [["Sans air : "], ["277 m", BV]], ["frappée à 65 m/s et 20°"]],
      [7.7, [["Avec l'air : "], ["157 m", BA]], ["43 % de portée en moins"]],
      [11.4, "Regarde la chute"],
      [15.6, [["Elle tombe "], ["plus raide", BA]], ["départ à 20°, chute à 31°"]],
      [19, [["L'air coupe "], ["120 m", "#c8372d"]], ["et la balle tombe plus raide"]]];
    /* question de départ en grand, sur deux lignes */
    function question(ctx, W, L){ D.raw(ctx, function(){ var s = W < 420 ? 29 : 33, f = function(){ ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; return Math.max(ctx.measureText(L[0]).width, ctx.measureText(L[1]).width); }; ctx.save(); while (f() > W - 32) s -= 0.5; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = D.dk(ctx) ? "#ffffff" : "#10305c"; ctx.fillText(L[0], W / 2, 28); ctx.fillText(L[1], W / 2, 63); ctx.restore(); }); }
    /* ---- gestes : pointe de la flèche de départ ---- */
    var A0 = -1.30;
    c.pointer(function(type, q){ var p = V.pt(q), h = G.tip && Math.hypot(p.x - G.tip[0], p.y - G.tip[1]) < 32; if (orb.geste(type, p, h || p.y > G.yc)) return; if (type === "move"){ c.cv.style.cursor = h ? "pointer" : p.y < G.yc ? "grab" : "default"; return; } if (type === "down" && h){ drag = true; frappe(); }
      if (drag && type === "drag" && G.Y){ var Y = G.Y, o = Y.I(0, 0, 0), e = Y.I(1, 0, 0), ua = e[0] - o[0], a = (p.x - o[0]) / ua, y0 = Y.I(a, 0, 0)[1], cc = (y0 - p.y) / Y.vz, da = Math.max(0.01, a - A0); al.set(D.clamp(Math.round(Math.atan2(cc / (KH || 1), da) * 180 / Math.PI), 5, 80)); v0.set(D.clamp(Math.round(Math.hypot(cc, da) / KF), 20, 80)); z = 0; } if (type === "up") drag = false; });
    var KF = 0.0098;
    /* ---- maquette ---- */
    function ell(x, Y, a, b, ra, rb, col, al2){ Y.plan(x, [a, b, 0.002], [ra, 0, 0], [0, rb, 0], function(w){ w.globalAlpha *= al2 == null ? 1 : al2; w.fillStyle = col; w.beginPath(); for (var i = 0; i <= 40; i++){ var t = i / 40 * 6.2832, r = 1 + 0.07 * Math.sin(3 * t + a * 9) + 0.05 * Math.sin(5 * t + b * 7); w[i ? "lineTo" : "moveTo"](r * Math.cos(t), r * Math.sin(t)); } w.fill(); }); }
    function decor(x, Y, dk){ Y.socle(x, -1.5, 1.5, -0.42, 0.42, {sol: dk ? "#2f5a3c" : "#86b96a", ep: 0.15, tranche: dk ? ["#4a7a55", "#3a2c1c", "#4c3a26"] : ["#a8d48c", "#8a6238", "#a87a49"]}); var i;
      for (i = 0; i < 14; i++) Y.poly(x, [[-1.42 + i * 0.2, -0.22, 0.001], [-1.22 + i * 0.2, -0.22, 0.001], [-1.22 + i * 0.2, 0.22, 0.001], [-1.42 + i * 0.2, 0.22, 0.001]], dk ? (i % 2 ? "#437a4f" : "#3b6f47") : (i % 2 ? "#b4dc92" : "#a6d182"));
      ell(x, Y, 1.25, 0, 0.21, 0.24, dk ? "#5aa06a" : "#cdeeae"); ell(x, Y, 0.90, -0.31, 0.15, 0.07, dk ? "#8a7a55" : "#f0dfae"); ell(x, Y, 0.90, -0.305, 0.12, 0.05, dk ? "#9c8b63" : "#f8ecc6");
      /* départ */ Y.boite(x, -1.46, -0.15, 0, 0.30, 0.30, 0.022, dk ? ["#4d8a5a", "#33603f", "#284c33"] : ["#98cb74", "#6fa351", "#5c8b43"]); [-0.11, 0.11].forEach(function(b){ Y.bille(x, -1.22, b, 0.045, 0.022, "#f4f6fa"); }); }
    function drapeau(x, Y, a, b, t){ Y.ombre(x, a, b, 0.05, 0.25); Y.tige(x, [a, b, 0], [a, b, 0.42], 0.014, "#f2f5f9"); var p = Y.I(a, b, 0.42), q = Y.I(a, b, 0.29), w = Y.S * 0.19; x.fillStyle = "#d8402f"; x.beginPath(); x.moveTo(p[0], p[1]); x.quadraticCurveTo(p[0] + w * 0.5, p[1] + Y.S * (0.02 + 0.02 * Math.sin(t * 3)), p[0] + w, p[1] + Y.S * 0.055); x.lineTo(q[0], q[1]); x.fill(); }
    /* club : manche et tête, tourne autour d'un point au-dessus du tee */
    function club(x, Y, age, dk){ var an = age < -0.75 ? -0.02 : age < -0.3 ? D.lerp(-0.02, -0.62, D.ease((age + 0.75) / 0.45)) : age < 0 ? D.lerp(-0.62, 0.04, Math.pow((age + 0.3) / 0.3, 1.8)) : age < 0.35 ? D.lerp(0.04, 1.6, 1 - Math.pow(1 - age / 0.35, 2)) : 1.6, L = 0.62, pa = A0 - 0.075, hc = 0.69, e = [pa + L * Math.sin(an), 0.05, hc - L * Math.cos(an)], m = [pa + 0.30 * L * Math.sin(an), 0.05, hc - 0.30 * L * Math.cos(an)]; if (age < -1.9 || age > 0.62) return; if (age > 0.3){ x.save(); x.globalAlpha *= 1 - D.u(age, 0.3, 0.6); }
      Y.tige(x, [pa, 0.05, hc], e, 0.028, dk ? "#c4cfdf" : "#7f8ca0"); Y.tige(x, [pa, 0.05, hc], m, 0.052, "#232b38"); var h = [e[0] + 0.05 * Math.cos(an), e[1] - 0.045, e[2] + 0.05 * Math.sin(an) + 0.012], ph = Y.I(h[0], h[1], h[2]); x.save(); x.translate(ph[0], ph[1]); x.rotate(-an + 0.35); x.fillStyle = D.rad(x, -3, -4, 1, Y.S * 0.11, [[0, "#6d7c93"], [0.6, "#2c3648"], [1, "#151b26"]]); x.beginPath(); x.ellipse(0, 0, Y.S * 0.105, Y.S * 0.068, 0, 0, 6.2832); x.fill(); x.restore(); if (age > 0.3) x.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), Vi = +v0.value, an = +al.value, sa = !!air.value, vi = vol(Vi, an, 0), re = vol(Vi, an, KD), s = on ? drive(t) : EV ? {te: 99, club: -3, fan: Math.max(0.01, D.u(z, 0.2, 3))} : {te: drag ? 0 : (z - 0.55) * Math.max(0.9, vi.T / 4.2), club: z - 0.55, fan: 0}, fan = s.fan > 0, R0 = Vi * Vi * Math.sin(2 * an * Math.PI / 180) / g, perte = 100 * (1 - re.R / vi.R), best = meilleur(Vi), m0 = function(x){ return D.fx(x, x < 100 ? 1 : 0); }, fe = function(x){ return D.fx(x, x < 20 ? 1 : 0); }, pr0 = D.fx(perte, 0);
      var fin = s.fan > 0.95; Q.fond(ctx, c.W, c.H); if (on && !h[0]) question(ctx, W, h[1]); else if (on) Q.head(ctx, W, h[1], h[2], 0.4 + 0.6 * D.u(t, h[0], h[0] + 0.25)); else if (fan) Q.head(ctx, W, fin ? [["Avec l'air : "], [best.a + "°, pas 45°", "#c8372d"]] : "Quel angle envoie le plus loin ?", fin ? ["au mieux " + fe(best.R) + " m, à " + Vi + " m/s"] : ["à " + Vi + " m/s, avec l'air, de 15° à 60°"]); else Q.head(ctx, W, sa ? [["Avec l'air : "], [fe(re.R) + " m", BA]] : [["Sans air : "], [fe(vi.R) + " m", BV]], sa ? ["sans air : " + fe(vi.R) + " m ; l'air en enlève " + pr0 + " %", "sans air : " + fe(vi.R) + " m (−" + pr0 + " %)"] : ["parabole symétrique, la plus longue à 45°"]);
      /* échelle : mètres par unité ; suit les réglages en douceur */
      var h6 = fan ? vol(Vi, 60, KD).H : 0, uc = fan ? Math.max(best.R * 1.12 / 2.57, h6 / 1.0, 12) : Math.max(vi.R / 2.57, (1.1 * vi.H - 0.17 * vi.R) / 0.67, 12), yc = fan ? h6 * 1.15 : vi.H * 1.2, kc = fan ? 1 : Math.floor(D.clamp(0.8 * uc / Math.max(0.1, vi.H), 1, 3) + 1e-9); if (KH == null) KH = kc; else if (!drag) KH += (kc - KH) * 0.18; if (Math.abs(KH - kc) < 0.02) KH = kc; U = U == null ? uc : U + (uc - U) * 0.18; YM = YM == null ? yc : YM + (yc - YM) * 0.14; if (Math.abs(U - uc) < uc * 0.002) U = uc; if (Math.abs(YM - yc) < yc * 0.002) YM = yc;
      var y0 = G.yc = mob ? 340 : 404, ov = {a: Math.max(-0.70, orb.a - 0.085), e: Math.max(-0.46, orb.e - 0.165)}, SS = (W - 10) / 3.52, hmx = Math.max(0.5, vi.H * KH / U, 0.62), pts = [[-1.55, -0.47, -0.25], [1.55, -0.47, -0.25], [1.55, 0.5, -0.25], [-1.55, 0.5, -0.25], [-1.3, 0, 0.9], [0, 0, hmx], [1.28, 0, 0.5]], Y = G.Y = !orb.a && !orb.e ? Q.vue(SS, W * 0.5, y0 - (mob ? 110 : 145), dk, ov) : Q.cadre(SS, W * 0.5, y0 - (mob ? 110 : 145), dk, ov, pts, W, 84, y0 - 6), X = function(x){ return A0 + x / U; };
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ decor(x, Y, dk); }, ov);
        /* repères de distance */
        var st = D.nice(vi.R / 3.4), i; for (i = 1; i * st <= vi.R * 1.05; i++){ var a = X(i * st); if (a < 1.5) Y.poly(ctx, [[a - 0.006, -0.22, 0.003], [a + 0.006, -0.22, 0.003], [a + 0.006, 0.26, 0.003], [a - 0.006, 0.26, 0.003]], dk ? "rgba(255,255,255,.55)" : "rgba(255,255,255,.95)"); }
        Y.trie(ctx, [[-0.72, -0.34, 0.30], [0.46, -0.33, 0.25]].map(function(a){ return [a[0], a[1], function(){ Y.arbre(ctx, a[0], a[1], a[2], T0); }]; }).concat([[1.30, 0, function(){ drapeau(ctx, Y, 1.30, -0.06, T0); }]])); });
      for (var i = 1, lx0 = null, st = D.nice(vi.R / 3.4); i * st <= vi.R * 1.05; i++) if (X(i * st) < 1.45){ var q0 = Y.I(X(i * st), 0.335, 0), co = false; if (!fan) [[vi, s.te >= vi.T], [re, sa && s.te >= re.T]].forEach(function(z){ if (z[1]){ var b = Y.I(X(z[0].R), 0, 0); if (Math.abs(b[0] - (z[0] === re ? (mob ? 30 : 42) : 0) - q0[0]) < 62 && q0[1] > b[1] + 8 && q0[1] < b[1] + 84) co = true; } }); if (co || lx0 != null && Math.hypot(q0[0] - lx0[0], q0[1] - lx0[1]) < 44) continue; lx0 = q0; D.raw(ctx, function(){ D.T(ctx, D.fx(i * st, 0) + (i === 1 ? " m" : ""), q0[0], q0[1], {s: 13, w: 800, c: dk ? "#dff2d2" : "#24502a", halo: dk ? "rgba(24,48,32,.9)" : "rgba(214,238,196,.95)", hw: 3}); }); }
      /* vols : ombre au sol, traînée, balle */
      function trace(F, te, col, w, dash, al2, sansO){ var P = [], O = [], i; for (i = 0; i < F.P.length && F.P[i][2] <= te; i++){ P.push(Y.I(X(F.P[i][0]), 0, F.P[i][1] * KH / U)); O.push(Y.I(X(F.P[i][0]), 0, 0.004)); } if (te < F.T){ var q = ou(F, te); P.push(Y.I(X(q[0]), 0, q[1] * KH / U)); O.push(Y.I(X(q[0]), 0, 0.004)); } if (P.length < 2) return; ctx.save(); ctx.globalAlpha *= al2 == null ? 1 : al2; if (!sansO) D.line(ctx, O, dk ? "rgba(0,0,0,.5)" : "rgba(20,50,25,.45)", w * 1.5); D.line(ctx, P, dk ? "rgba(8,16,32,.8)" : "rgba(255,255,255,.85)", w + 2.6, dash); D.line(ctx, P, col, w, dash); ctx.restore(); }
      function balle(F, te, col){ var q = ou(F, Math.max(0, te)), zb = q[1] * KH / U; Y.disque(ctx, X(q[0]), 0, 0.005, 0.055, dk ? "#000814" : "#14321a", 0.5); if (zb > 0.08){ var b0 = Y.I(X(q[0]), 0, 0.005), b1 = Y.I(X(q[0]), 0, zb); D.line(ctx, [b0, b1], dk ? "rgba(255,255,255,.6)" : "rgba(19,35,58,.5)", 1.4, [3, 4]); } Y.bille(ctx, X(q[0]), 0, zb + 0.046, 0.050, "#ffffff"); var p = Y.I(X(q[0]), 0, zb + 0.046); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p[0], p[1], 0.050 * Y.S * 1.1 + 1.4, 0, 6.2832); ctx.stroke(); }
      var cv = dk ? "#ffa25c" : BV, ca = dk ? "#7db2ff" : BA; Q.scene(ctx, function(){
        if (fan){ for (var a = 15; a <= 60; a += 3){ if (a === best.a) continue; var u = D.u(s.fan, (a - 15) / 55, (a - 15) / 55 + 0.2); if (u > 0) trace(vol(Vi, a, KD), u * 99 * (u >= 1 ? 1 : vol(Vi, a, KD).T / 99), dk ? "#5f86bb" : "#6fa0d8", 1.6, null, 0.8, 1); } if (fin) trace(vol(Vi, best.a, KD), 99, "#d8402f", 3.4); }
        else { if (s.te > 0){ trace(vi, s.te, cv, 3, [7, 5]); if (sa) trace(re, s.te, ca, 3.6); } club(ctx, Y, s.club, dk); if (s.te < 0) Y.tige(ctx, [A0, 0, 0], [A0, 0, 0.035], 0.012, "#f4f6fa"); if (sa) balle(re, s.te, s.te > 0 ? ca : "#8d99ab"); if (s.te > 0 || !sa) balle(vi, s.te, cv); } });
      /* flèche de départ */
      var A = an * Math.PI / 180, Ad = Math.atan2(KH * Math.sin(A), Math.cos(A)), tp = Y.I(A0 + Vi * KF * Math.cos(Ad), 0, Vi * KF * Math.sin(Ad) + 0.034), og = Y.I(A0, 0, 0.034); G.tip = null; if (!fan && (!on || s.te < 1.2 && s.te > -0.6)){ Q.scene(ctx, function(){ D.arrow(ctx, og[0], og[1], tp[0], tp[1], dk ? "#0b1526" : "#ffffff", 8, 18); D.arrow(ctx, og[0], og[1], tp[0], tp[1], dk ? "#eef3fb" : "#13233a", 4, 14); }); if (!on){ if (!drag) D.appel(ctx, tp[0], tp[1], 8, "#13233a", T0); D.dot(ctx, tp[0], tp[1], D.INK, 7); G.tip = tp; } }
      /* étiquettes des points de chute */
      var pv = Y.I(X(vi.R), 0, 0.01), pr = Y.I(X(re.R), 0, 0.01), ts = mob ? 14 : 15.5; if (!fan){ var fv = s.te >= vi.T, fr = sa && s.te >= re.T, e = pv[0] - pr[0], sv = [fe(vi.R) + " m", BV, ts + 1], sr = [on && t < 7.7 ? "? m" : fe(re.R) + " m", BA, ts + 1]; if (on && t < 4.3) fv = fr = false; if (sa && e < 26 && pv[1] - pr[1] > 44){ if (fr) Q.tag(ctx, pr[0] - 84, pr[1] + 4, [sr, ["avec l'air", "#5f6b7a", 13.5]], pr[0] - 8, pr[1], W); if (fv) Q.tag(ctx, pv[0] + 84, pv[1] - 6, [sv, ["sans air", "#5f6b7a", 13.5]], pv[0] + 8, pv[1], W); } else if (sa && e < 26){ if (fv) Q.tag(ctx, pv[0] - 6, pv[1] + 37, [[fe(vi.R) + " m sans air", BV, 14], [fe(re.R) + " m avec l'air", BA, 14]], pv[0], pv[1] + 3, W); } else { var xr = pr[0] - (mob ? 30 : 42), xv = Math.max(pv[0] - (mob ? 12 : 4), sa ? xr + (mob ? 84 : 94) : 0); if (fv) Q.tag(ctx, xv, pv[1] + (mob ? 44 : 48), [sv, ["sans air", "#5f6b7a", 13.5]], pv[0], pv[1] + 3, W); if (fr) Q.tag(ctx, xr, pr[1] + (mob ? 46 : 52), [sr, ["avec l'air", "#5f6b7a", 13.5]], pr[0], pr[1] + 3, W); } }
      else if (fin){ var pb = vol(Vi, best.a, KD), mi = ou(pb, pb.T * 0.5), pm = Y.I(X(mi[0]), 0, mi[1] * KH / U); Q.tag(ctx, pm[0] + (mob ? 52 : 74), pm[1] - 24, [[best.a + "° : " + fe(pb.R) + " m", "#c8372d", ts + 1]], pm[0] + 4, pm[1] - 2, W); }
      if (KH === kc && kc > 1) D.raw(ctx, function(){ D.T(ctx, "hauteur × " + kc, W - 16, 92, {s: 14, w: 800, c: dk ? "#b9cdea" : "#2c5d96", a: "right"}); });
      if (!SFA.studio) orb.conseil(ctx, 92, y0 - 16, T0);
      /* ---- carte : profil du vol ---- */
      var x0 = 14, w0 = W - 28; Q.carte(ctx, x0, y0, w0, H - y0 - 10); var xm = vi.R * 1.04, xs = D.nice(vi.R / (mob ? 3.2 : 5)), ys = D.nice(YM / 2.2), xt = [], yt = [], j; for (j = 0; j * xs <= xm; j++) xt.push([j * xs, D.fx(j * xs, 0)]); for (j = 0; j * ys <= YM; j++) yt.push([j * ys, D.nz(j * ys, 1)]);
      var P = D.plot(ctx, {L: x0 + 42, R: x0 + w0 - 18, T: y0 + 34, B: H - 48, x0: 0, x1: xm, y0: 0, y1: YM, xt: xt, yt: yt}); D.T(ctx, "hauteur (m)", x0 + 12, y0 + 15, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "distance (m)", P.R, H - 24, {s: 14, w: 700, c: D.MUT, a: "right"});
      function prof(F, te, col, w, dash, al2){ var L = [], i; for (i = 0; i < F.P.length && F.P[i][2] <= te; i++) L.push([P.X(F.P[i][0]), P.Y(F.P[i][1])]); var q = ou(F, Math.max(0, te)); if (te < F.T) L.push([P.X(q[0]), P.Y(q[1])]); ctx.save(); ctx.globalAlpha *= al2 == null ? 1 : al2; if (L.length > 1) D.line(ctx, L, col, w, dash); ctx.restore(); return [P.X(q[0]), P.Y(q[1])]; }
      ctx.save(); ctx.beginPath(); ctx.rect(P.L - 8, P.T - 14, P.R - P.L + 20, P.B - P.T + 24); ctx.clip();
      if (fan){ for (var a = 15; a <= 60; a += 3) if (a !== best.a && D.u(s.fan, (a - 15) / 55, (a - 15) / 55 + 0.2) >= 1) prof(vol(Vi, a, KD), 99, "#6fa0d8", 1.4); if (fin) prof(vol(Vi, best.a, KD), 99, D.RED, 3.2); }
      else { if (!on){ prof(vi, 99, BV, 1.4, [3, 4], 0.5); if (sa) prof(re, 99, BA, 1.4, [3, 4], 0.5); } var bv = prof(vi, s.te, BV, 2.8, [7, 5]), ba = sa ? prof(re, s.te, BA, 3.4) : null; if (s.te > 0){ D.dot(ctx, bv[0], bv[1], BV, 5.5); if (ba) D.dot(ctx, ba[0], ba[1], BA, 5.5); }
        if (on && t >= 15.6 && sa){ var pc = P.X(re.R), tg = Math.tan(re.chute * Math.PI / 180), kx = (P.X(1) - P.X(0)), ky = (P.Y(0) - P.Y(1)), d = 26 / kx; D.line(ctx, [[pc, P.B], [pc - d * kx, P.B - d * tg * ky]], D.RED, 2.4); D.line(ctx, [[P.L, P.B], [P.L + d * kx, P.B - d * Math.tan(A) * ky]], D.RED, 2.4); D.T(ctx, D.fx(re.chute, 0) + "°", pc + 20, P.B - 16, {s: 15, w: 800, c: D.RED, halo: true}); D.T(ctx, an + "°", P.L + 46, P.B - 13, {s: 15, w: 800, c: D.RED, halo: true}); } }
      ctx.restore(); if (!fan){ D.T(ctx, "sans air", x0 + w0 - 16, y0 + 15, {s: 14, w: 800, c: BV, a: "right"}); if (sa) D.T(ctx, "avec l'air", x0 + w0 - 16 - D.tw(ctx, "sans air", 14, 800) - 18, y0 + 15, {s: 14, w: 800, c: BA, a: "right"}); } else D.T(ctx, "avec l'air, de 15° à 60°", x0 + w0 - 16, y0 + 15, {s: 14, w: 800, c: BA, a: "right"});
      V.end(); var q0i = on && t < 4.3, q1 = on && t < 7.7; ro.set(0, q0i ? "?" : m0(R0) + " m"); ro.set(1, !sa ? "—" : q1 ? "?" : m0(re.R) + " m"); ro.set(2, !sa ? "—" : q1 ? "?" : D.fx(re.H, 1) + " m"); ro.set(3, !sa ? "—" : q1 ? "?" : D.fx(re.T, 2) + " s"); ro.set(4, !sa ? "45°" : q1 || !on && fan && !fin ? "?" : best.a + "° (idéal : 45°)"); ro.set(5, !sa ? "—" : q1 ? "?" : pr0 + " %");
      if (!sa) nt("Sans frottement : parabole parfaite, portée v₀²·sin(2α)/g = " + D.fx(R0, 1) + " m. Active la résistance de l'air pour voir la trajectoire réelle (simplifiée).", "ok"); else if (q1) nt("Les deux balles partent ensemble, à " + Vi + " m/s et " + an + "°."); else nt("Force de l'air opposée à la vitesse, proportionnelle à v² (modèle simplifié, sans la rotation de la balle). " + (fan ? "Bouton « Frapper la balle » pour revenir au vol." : "Départ à " + an + "°, chute à " + D.fx(re.chute, 0) + "°." + (kc > 1 ? " Dans la maquette, les hauteurs sont multipliées par " + kc + "." : ""))); }
    k.draw(render); k.loop(function(){ var d = tick(); T0 += d; orb.pas(d); if (demo.on){ demo.t += d; if (demo.t > TF) demo.t = 0; } else if (!drag){ z += d; if (!EV && z > 8.5) z = 0; } render(); }).play();
  }
});
})();
/* </v8 p5-c05-golf> */
