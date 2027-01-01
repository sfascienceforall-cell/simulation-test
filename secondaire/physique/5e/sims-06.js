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
/* Chapitre 6 · Mouvement circulaire uniforme */
/* <v8 p5-c06-pierre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : un lanceur vu de dessus fait tourner une pierre sur la glace ; bleu = vitesse, orange = force de la corde, vert = rayon ; la force en fonction de la vitesse se trace dessous */
var M = D.M, H = 620, TAU = 2 * Math.PI, nz = function(v, d){ return D.nz(v, d == null ? 2 : d); };
SFA.sim({
  id: "p5-c06-pierre", ch: "c06", tag: "Classique",
  titre: "La pierre au bout d'une corde : vitesse constante, accélération non nulle",
  resume: "Une pierre tourne à vitesse constante : sa flèche vitesse change sans cesse de direction, et la corde doit tirer vers le centre.",
  but: "Glisse la pierre pour changer le rayon, ou la pointe de la flèche bleue pour changer la vitesse. Regarde la force de la corde : que devient-elle quand la vitesse double ? Et quand le rayon double ?",
  aRetenir: "Mouvement circulaire uniforme : v = ω·R = 2πR/T. L'accélération est centripète : a = v²/R = ω²·R, dirigée vers le centre. La force qui la produit (ici la tension de la corde) vaut F = m·v²/R. Doubler la vitesse multiplie cette force par 4.",
  piege: "« Vitesse constante, donc a = 0 » est faux : a mesure le changement du vecteur vitesse, direction comprise. Et aucune force n'est dirigée vers l'extérieur sur la pierre. Ici elle glisse sur la glace : son poids est compensé par la glace, seule la corde agit dans le plan (frottements négligés).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25.8159, T0 = 0, G = {}, drag = null, th = 0.5, TH0 = 0.5;
    var Rs = k.slider("Rayon R de la trajectoire", 0.6, 2, 0.1, 1, "m", stop), vs = k.slider("Vitesse v (valeur constante)", 0.5, 12, 0.5, 4, "m/s", stop), ms = k.slider("Masse de la pierre", 0.1, 1, 0.05, 0.3, "kg", stop);
    var sp = k.seg("Temps", [[1, "Réel"], [0.2, "Ralenti ×5"]], 0.2, stop);
    var demo = D.demo(k, function(){ Rs.set(1); ms.set(0.3); sp.set && sp.set(0.2); drive(0); }), ro = k.readouts(["Période (un tour)", "Fréquence", "Vitesse angulaire", "Accélération centripète", "Tension de la corde"]), nt = D.note(k), vv = 4;
    function stop(){ if (demo.on) vs.set(Math.round(vv * 2) / 2); demo.stop(); }
    /* démo : 4 m/s, puis 8 m/s, puis retour ; l'angle est l'intégrale exacte (temps ralenti 5 fois), quatre tours juste en une boucle */
    function rampe(t, a){ var u = D.u(t, a, a + 1.2); return (u * u * u - u * u * u * u / 2) * 1.2 + Math.max(0, t - a - 1.2); }
    function drive(t){ vv = 4 + 4 * (D.ease(D.u(t, 15.6, 16.8)) - D.ease(D.u(t, 21.2, 22.4))); th = TH0 + 0.8 * (t + rampe(t, 15.6) - rampe(t, 21.2)); vs.set(Math.round(vv * 2) / 2); }
    var TI = [[0, "Faut-il une force pour tourner ?"],
      [3.2, [["Toujours 4 m/s, mais "], ["la flèche tourne", "BL"]]],
      [7.4, "L'accélération vise le centre", ["la corde fait tourner la flèche vitesse"]],
      [11.6, [["La corde tire : "], ["4,8 N", "OR"]], ["sans elle, la pierre irait tout droit"]],
      [15.6, "On double la vitesse"],
      [17, [["Vitesse × 2 : "], ["force × 4", "OR"]], ["de 4,8 N à 19,2 N"]],
      [21.2, [["Oui : une force "], ["vers le centre", "OR"]], ["elle grandit avec le carré de la vitesse", "elle grandit comme *v*^{2}"]]];
    function rp(R){ return G.f * (150 - 50 / R); }   /* rayon à l'écran : la scène dézoome un peu quand R grandit */
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 30; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if ((type === "drag" || type === "down") && drag){ var dx = p.x - G.cx, dy = G.cy - p.y;
        if (drag === "p" && type === "drag"){ th = Math.atan2(dy, dx); Rs.set(D.clamp(Math.round(500 / Math.max(25, 150 - Math.hypot(dx, dy) / G.f)) / 10, 0.6, 2)); }
        if (drag === "v" && type === "drag"){ var l = (p.x - G.sx) * -Math.sin(th) + (p.y - G.sy) * -Math.cos(th); vs.set(D.clamp(Math.round(l / G.kv * 2) / 2, 0.5, 12)); }
        if (drag === "g") vs.set(D.clamp(Math.round(G.A.ix(p.x) * 2) / 2, 0.5, 12)); }
      if (type === "up") drag = null; if (!demo.on) vv = +vs.value; render(); });
    /* ---- dessins ---- */
    /* lanceur vu de dessus, à l'échelle u (px par mètre), tourné vers la pierre */
    function lanceur(ctx, x, y, u, a){ ctx.save(); ctx.translate(x, y); ctx.rotate(-a); D.raw(ctx, function(){ var en = M.col(ctx, "EN"), f = M.pale(ctx, "GR", 0.72).slice(1), g = M.pale(ctx, "GR", 0.45).slice(1), lw = 1.7; ctx.lineJoin = ctx.lineCap = "round"; ctx.strokeStyle = en; ctx.lineWidth = lw;
      function el(px, py, rx, ry, col, rot){ ctx.beginPath(); ctx.ellipse(px * u, py * u, rx * u, ry * u, rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); ctx.stroke(); }
      el(0.10, -0.15, 0.135, 0.05, g, -0.15); el(0.10, 0.15, 0.135, 0.05, g, 0.15);
      [-1, 1].forEach(function(s){ var P = [[0.02, 0.205 * s], [0.25, 0.155 * s], [0.455, 0.018 * s]]; [[0.088 * u + 2 * lw, en], [0.088 * u, f]].forEach(function(z){ ctx.strokeStyle = z[1]; ctx.lineWidth = z[0]; ctx.beginPath(); ctx.moveTo(P[0][0] * u, P[0][1] * u); ctx.quadraticCurveTo(P[1][0] * u, P[1][1] * u, P[2][0] * u, P[2][1] * u); ctx.stroke(); }); }); ctx.strokeStyle = en; ctx.lineWidth = lw;
      el(0, 0, 0.115, 0.255, f); el(0.462, 0, 0.055, 0.052, f); el(0.045, 0, 0.113, 0.098, g); ctx.beginPath(); ctx.arc(0.045 * u, 0, 0.05 * u, 2.2, 4.1); ctx.lineWidth = 1.2; ctx.stroke(); }); ctx.restore(); }
    function pierre(ctx, x, y, r, a){ var K = [1, 0.90, 1.04, 0.93, 1.02, 0.88, 1.05, 0.95], P = K.map(function(z, i){ var g = i * TAU / 8 - a; return [x + Math.cos(g) * r * z, y + Math.sin(g) * r * z]; }); D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); P.forEach(function(p, i){ var n = P[(i + 1) % 8], m = [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2]; if (!i){ var l = P[7]; ctx.moveTo((l[0] + p[0]) / 2, (l[1] + p[1]) / 2); } ctx.quadraticCurveTo(p[0], p[1], m[0], m[1]); }); ctx.closePath(); ctx.fillStyle = M.pale(ctx, "EN", 0.28).slice(1); ctx.fill(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.arc(x - r * 0.25, y - r * 0.28, r * 0.42, 3.3, 5.0); ctx.strokeStyle = M.col(ctx, "FD"); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }); }
    function part(ctx, o, fx){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); fx(); ctx.restore(); } }
    var GL = [[-0.86, -0.62], [0.80, -0.78], [-0.70, 0.80], [0.90, 0.60], [-0.30, -0.50], [0.42, 0.52], [1.16, -0.10], [-1.20, 0.14]];
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, R = +Rs.value, m = +ms.value, v = on ? vv : +vs.value, vd = on ? Math.round(v * 2) / 2 : v, a = vd * vd / R, F = m * a, T = TAU * R / vd, df = F < 0.1 ? 3 : F < 10 ? 2 : 1, da = a < 1 ? 3 : a < 10 ? 2 : 1, al = function(a0, a1, z0, z1){ return Math.min(D.u(t, a0, a1), 1 - D.u(t, z0, z1)); };
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["La corde tire : "], [nz(F, df) + " N", "OR"]], ["accélération de " + nz(a, da) + " m/s^{2} vers le centre", "accélération : " + nz(a, da) + " m/s^{2}"]);
      G.f = mob ? 1 : 1.14; var cx = G.cx = W / 2, cy = G.cy = 323, r = rp(R), u = r / R, kv = G.kv = Math.min(10.5, Math.sqrt(Math.pow(Math.min(156, W / 2 - 16), 2) - r * r) / 12), Lv = kv * v, x = G.sx = cx + r * Math.cos(th), y = G.sy = cy - r * Math.sin(th), tx = -Math.sin(th), ty = -Math.cos(th), nx = -Math.cos(th), ny = Math.sin(th), ps = 9.5 + 5.5 * m, i;
      /* glace : petits traits de patin */
      GL.forEach(function(g, j){ var X = cx + g[0] * 124 * G.f, Y = cy + g[1] * 124 * G.f; for (i = 0; i < 2 + j % 2; i++) M.line(ctx, [[X + i * 7, Y + i * 3], [X + 15 + i * 7, Y - 12 + i * 3]], "CL", 1.3); });
      if (!mob) M.T(ctx, "vue de dessus,", 20, 440, {s: 14.5, st: "i", c: "GR"}); M.T(ctx, mob ? "vue de dessus" : "sur la glace", 20, 458, {s: 14.5, st: "i", c: "GR"});
      /* trajectoire, sillage, rayon */
      D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "GR"); ctx.lineWidth = 1.5; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = "round"; for (i = 0; i < 24; i++){ var q = 1 - i / 24, e = D.clamp(v / 8, 0.25, 1) * 0.05; ctx.globalAlpha = 0.5 * q; ctx.strokeStyle = M.col(ctx, "GR"); ctx.lineWidth = 6.5 * q + 0.5; ctx.beginPath(); ctx.arc(cx, cy, r, -th + i * e, -th + (i + 1) * e); ctx.stroke(); } ctx.restore(); });
      /* flèches vitesse déjà passées */
      part(ctx, on ? al(3.3, 3.6, 7.1, 7.5) : 0, function(){ var q0 = TH0 + 0.8 * 3.3, q; for (q = Math.ceil(q0 / (Math.PI / 4)) * Math.PI / 4; q < th - 0.12; q += Math.PI / 4){ var X = cx + r * Math.cos(q), Y = cy - r * Math.sin(q); M.pt(ctx, X, Y, M.pale(ctx, "BL", 0.35), 3.5); M.fl(ctx, X, Y, X - Math.sin(q) * Lv, Y - Math.cos(q) * Lv, M.pale(ctx, "BL", 0.35), 2.2); } });
      lanceur(ctx, cx, cy, u, th);
      var b0 = 0.50 * u; M.line(ctx, [[cx + Math.cos(th) * b0, cy - Math.sin(th) * b0], [x, y]], "EN", 2.2);
      /* angle droit entre la corde et la vitesse */
      var q = ps + 8; part(ctx, on ? al(3.5, 3.9, 11.2, 11.6) : 0, function(){ M.line(ctx, [[x + nx * q, y + ny * q], [x + nx * q + tx * 11, y + ny * q + ty * 11], [x + tx * 11 + nx * (ps - 2), y + ty * 11 + ny * (ps - 2)]], "GR", 1.4); });
      /* force de la corde, à l'échelle indiquée */
      var EC = [[5, 5], [1.25, 20], [0.3, 100]], ec = F < 1 ? (F < 0.2 ? [400, 0.05] : [60, 0.5]) : EC.filter(function(z){ return z[0] * F * G.f <= r - 3; })[0] || EC[2], Lf = ec[0] * G.f * (on ? m * v * v / R : F), fo = on ? D.u(t, 11.6, 12) : 1, ac = on ? al(7.5, 7.9, 11.5, 11.8) : 0;
            function nom(n, L, col, o){ var d = Math.min(L * 0.5 + ps * 0.5, r * 0.62); M.nomvec(ctx, n, "", x + nx * d - tx * 20, y + ny * d - ty * 20, 21, col, "center"); }
      part(ctx, ac, function(){ M.fl(ctx, x + nx * ps, y + ny * ps, x + nx * (ps + 40), y + ny * (ps + 40), "EN", 3.2); nom("a", 40 + ps, "EN"); });
      pierre(ctx, x, y, ps, th);
      part(ctx, fo, function(){ var f0 = 0; M.fl(ctx, x + nx * f0, y + ny * f0, x + nx * Math.max(Lf, f0 + 5), y + ny * Math.max(Lf, f0 + 5), "OR", 3.6); nom("F", Math.max(Lf, 30), "OR"); });
      /* vitesse, tangente au cercle */
      var vx = x + tx * Lv, vy = y + ty * Lv, v0 = Math.min(ps, Lv * 0.3); if (Lv < ps + 10) M.fl(ctx, x, y, vx, vy, "BL", 2.6); else M.fl(ctx, x + tx * v0, y + ty * v0, vx, vy, "BL", 3.2);
      if (!on) M.poi(ctx, vx, vy, "BL", 6.5, T0); M.nomvec(ctx, "v", "", D.clamp(x + tx * (Math.max(Lv, ps + 4) + (on ? 15 : 22)), 20, W - 20), D.clamp(y + ty * (Math.max(Lv, ps + 4) + (on ? 15 : 22)), 172, 478), 21, "BL", "center");
      if (!on && !drag) D.raw(ctx, function(){ var z = (T0 * 0.8) % 1; ctx.save(); ctx.globalAlpha = 0.5 * (1 - z); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, ps + 3 + 8 * z, 0, TAU); ctx.stroke(); ctx.restore(); });
      part(ctx, fo, function(){ var l = ec[0] * ec[1] * G.f, X = W - 20; M.T(ctx, nz(ec[1]) + " N", X, 458, {s: 14.5, c: "OR", a: "right"}); var w = M.w(ctx, nz(ec[1]) + " N", 14.5); M.fl(ctx, X - w - 8 - l, 458, X - w - 8, 458, "OR", 2.2, 8); });
      /* graphe : d'abord v au cours du temps, puis F selon v */
      var gT = 496, gB = 562, gL = 52, gR = W - 34, g1 = on ? 1 - D.u(t, 11.2, 11.6) : 0, g2 = on ? D.u(t, 11.6, 12) : 1, A;
      part(ctx, g1, function(){ var tr = t * 0.2; A = M.axes(ctx, {L: gL, R: gR, T: gT, B: gB, x0: 0, x1: 2.4, y0: 0, y1: 8, xt: [[0, "0"], [1, "1"], [2, "2"]], yt: [[0, "0"], [4, "4"], [8, "8"]], nx: "temps (s)", ny: "valeur de *v* (m/s)"}); M.line(ctx, [[A.X(0), A.Y(4)], [A.X(tr), A.Y(4)]], "BL", 2.8); M.pt(ctx, A.X(tr), A.Y(4), "BL", 5.5); });
      part(ctx, g2, function(){ var mx = m * 144 / R, pas = D.nice(mx / 2.4), y1 = on ? 45 : mx * 1.04, fx = function(z){ return m * z * z / R; }, yt = [[0, "0"]], z; if (on) pas = 20; for (z = pas; z <= y1 * 1.001; z += pas) yt.push([z, nz(z, 1)]); A = G.A = M.axes(ctx, {L: gL, R: gR, T: gT, B: gB, x0: 0, x1: mob ? 16.6 : 15, y0: 0, y1: y1, xt: [[0, "0"], [4, "4"], [8, "8"], [12, "12"]], yt: yt, ny: "*F* (N)", nx: "*v* (m/s)", nxb: true});
        var fin = on ? Math.max(4, t < 21.2 ? v : 8) : 12; if (on) M.courbe(ctx, fx, A, 0, 12, M.pale(ctx, "OR", 0.72), 1.6, [4, 4]); M.courbe(ctx, fx, A, 0, fin, "OR", 2.8);
        function rep(z, col){ M.line(ctx, [[A.X(z), A.Y(0)], [A.X(z), A.Y(fx(z))]], "BL", 1.3, [4, 3]); M.line(ctx, [[A.X(0), A.Y(fx(z))], [A.X(z), A.Y(fx(z))]], "OR", 1.3, [4, 3]); }
        if (on && t > 15.6){ rep(4); M.pt(ctx, A.X(4), A.Y(fx(4)), "OR", 4.5); } rep(v); if (on) M.pt(ctx, A.X(v), A.Y(fx(v)), "OR", 6.5); else M.poi(ctx, A.X(v), A.Y(fx(v)), "OR", 7, T0);
        if (on && t > 17 && t < 21.2) M.T(ctx, "19,2 N", A.X(8) - 12, A.Y(19.2) - 13, {s: 16, c: "OR", a: "right"}); if (on && (t < 15.6 || t > 17)) M.T(ctx, "4,8 N", A.X(4) - 9, A.Y(4.8) - 13, {s: 16, c: "OR", a: "right"}); });
      G.h = [["p", x, y], ["v", vx, vy]]; if (g2 && A) G.h.push(["g", A.X(v), A.Y(m * v * v / R)]);
      /* l'équation */
      var s = mob ? 31 : 37, vt = nz(vd, 1), L; if (on && t < 3.2) L = [["*F*", "OR"], " = ?"]; else if (on && t < 7.4) L = [["*v*", "BL"], " = ", {f: ["distance", "durée"]}, " = ", ["4 m/s", "BL"]];
      else if (on && t < 11.6) L = ["*a* = ", {f: [[["*v*^{2}", "BL"]], [["*R*", "VE"]]]}, " = ", {f: [[["4^{2}", "BL"]], [["1", "VE"]]]}, " = 16 m/s^{2}"];
      else { L = [["*F*", "OR"], " = ", {f: [["*m*·", ["*v*^{2}", "BL"]], [["*R*", "VE"]]]}, " = ", {f: [[nz(m) + " × ", [vt + "^{2}", "BL"]], [[nz(R, 1), "VE"]]]}]; if (on && t > 15.6 && t < 17) L.push(" = …"); else L.push(D.sg(F, df), [nz(F, df) + " N", "OR"]); }
      M.eq(ctx, L, W / 2, 122, {s: s, mx: W - 32});
      M.leg(ctx, W, H - 19, [["*v* : vitesse", "BL"], ["*F* : force de la corde", "OR"], ["*R* = " + nz(R, 1) + " m", "VE"]], mob ? 14 : 15.5); V.end();
      ro.set(0, nz(T) + " s"); ro.set(1, nz(1 / T) + " Hz"); ro.set(2, nz(vd / R) + " rad/s"); ro.set(3, on && t < 7.4 ? "?" : nz(a, da) + " m/s²"); ro.set(4, on && t < 11.6 ? "?" : nz(F, df) + " N");
      nt(on ? (t < 7.4 ? "La valeur de la vitesse ne change pas, mais sa direction change à chaque instant : la flèche bleue reste tangente au cercle." : t < 11.6 ? "Changer de direction, c'est accélérer. Ici l'accélération pointe vers le centre : a = v²/R = 4²/1 = 16 m/s²." : "La pierre glisse sur la glace : son poids est compensé. Seule la corde agit dans le plan, et elle tire vers le centre.") : "a = v²/R = " + vt + "²/" + nz(R, 1) + D.sg(a, da) + nz(a, da) + " m/s², donc F = m·a" + D.sg(F, df) + nz(F, df) + " N. Si tu doublais v, la corde tirerait 4 fois plus : " + nz(4 * F, 4 * F < 0.1 ? 3 : 4 * F < 10 ? 2 : 1) + " N."); }
    k.draw(function(){ if (!demo.on) vv = +vs.value; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (drag !== "v" && drag !== "p") th += +vs.value / +Rs.value * dt * sp.value; render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c06-pierre> */


/* <v8 p5-c06-rupture> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une pierre de curling tourne autour d'un piquet sur une patinoire ; on coupe la corde, elle file tout droit ; le même mouvement vu de dessus dans la carte */
var Q = D.Q, H = 620, TAU = 2 * Math.PI, R = 1.5, HA = 2.75, HB = 1.95, RC = 0.8, BL = "#1a5fa8", VE = "#0f7a5c", RO = "#c8372d", nz = function(v){ return D.nz(v, 2); };
SFA.sim({
  id: "p5-c06-rupture", ch: "c06", tag: "Inertie",
  titre: "Rupture de corde : la pierre part tout droit, tangente au cercle",
  resume: "Coupe la corde au bon instant pour envoyer la pierre dans le but : elle file tout droit, le long de la tangente.",
  but: "Une pierre glisse sur la glace, attachée à un piquet par une corde. Touche la patinoire (ou le bouton) pour couper la corde : où faut-il couper pour que la pierre entre dans le but ? Glisse le but le long du bord pour changer de cible, glisse la patinoire pour la tourner.",
  aRetenir: "Sans force, plus de virage : la pierre repart en ligne droite, avec la même vitesse, dans la direction qu'elle avait au moment de la coupure, c'est-à-dire tangente au cercle (principe d'inertie).",
  piege: "La pierre ne part jamais « vers l'extérieur », dans le prolongement de la corde. Elle ne continue pas non plus en rond : elle suit la tangente. (Modèle : la glace porte la pierre, et on néglige les frottements.)",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25.6, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), drag = null, tap = null;
    var ws = k.slider("Vitesse angulaire ω", 0.5, 3, 0.1, 1.2, "rad/s", function(){ stop(); if (cut) relance(); });
    var tg = k.toggle("Montrer la tangente", true, stop), sol = k.toggle("Montrer la meilleure position de coupe", false, stop);
    var BUTS = [[-2.25, -0.85], [1.2, -1.5], [2.25, 0.85], [-1.2, 1.5]], bi = 0, but = {a: -2.25, b: -0.85};
    k.button("Couper la corde !", function(){ stop(); if (cut) relance(); coupe(); }, true); k.button("Recommencer", function(){ stop(); relance(); }); k.button("Déplacer le but", function(){ stop(); bi = (bi + 1) % 4; pose(BUTS[bi][0], BUTS[bi][1]); relance(); });
    var demo = D.demo(k, function(){ orb.remet(); drive(0); }), ro = k.readouts(["Vitesse avant la coupure", "Vitesse après la coupure", "Angle entre la corde et la vitesse", "Trajectoire après la coupure"]), nt = D.note(k);
    var th = 0.6, cut = false, s = 0, tc = 0, W0 = 1.2, tr = {len: 9, hit: false}, fade = 1;
    /* ---- but : posé contre un bord, tourné vers l'intérieur ; f = normale vers la glace, LB largeur, PB profondeur ---- */
    var LB = 1.24, PB = 0.40;
    function pose(a, b){ var g = (HA - Math.abs(a)) < (HB - Math.abs(b)) * 1.05; but = g ? {a: a < 0 ? -2.25 : 2.25, b: D.clamp(b, -1.0, 1.0), f: [a < 0 ? 1 : -1, 0]} : {a: D.clamp(a, -1.75, 1.75), b: b < 0 ? -1.5 : 1.5, f: [0, b < 0 ? 1 : -1]}; }
    pose(-2.25, -0.85);
    function P(a){ return [R * Math.cos(a), -R * Math.sin(a)]; } function dir(a){ return [-Math.sin(a), -Math.cos(a)]; }
    /* angle où couper : la tangente, dans le sens du mouvement, passe par le milieu du but */
    function mieux(){ var r = Math.hypot(but.a, but.b); return Math.atan2(-but.b, but.a) - Math.acos(Math.min(1, R / r)); }
    function dehors(a, b){ var x = Math.abs(a), y = Math.abs(b), h = HA - 0.2, l = HB - 0.2, r = RC - 0.2; if (x > h || y > l) return true; return x > HA - RC && y > HB - RC && Math.hypot(x - HA + RC, y - HB + RC) > r; }
    function trajet(a){ var p = P(a), d = dir(a), f = but.f, z, u0 = 9, x, y, u, w, dans = false; for (z = 0; z < 7; z += 0.01){ x = p[0] + d[0] * z; y = p[1] + d[1] * z; u = (x - but.a) * f[0] + (y - but.b) * f[1]; w = Math.abs((x - but.a) * f[1] - (y - but.b) * f[0]); if (dans){ if (u < 0.2 - PB) return {len: z, hit: true}; } else if (u <= 0.0 && u > -PB - 0.1 && w < LB / 2 + 0.1){ if (u0 > 0 && w < LB / 2 - 0.08) dans = true; else return {len: z, hit: false}; } if (!dans && dehors(x, y)) return {len: z, hit: false}; u0 = u; } return {len: 7, hit: false}; }
    function coupe(){ if (cut) return; cut = true; s = 0; tc = 0; W0 = +ws.value; tr = trajet(th); }
    function relance(){ cut = false; s = 0; tc = 0; fade = 0; }
    function stop(){ if (demo.on){ demo.stop(); fade = 1; } }
    /* ---- démo : trois coupures ; tout se déduit de t ---- */
    var A1 = 330 * Math.PI / 180;
    function drive(t){ pose(-2.25, -0.85); bi = 0; ws.set(1.2); W0 = 1.2; var z = t < 9 ? [3.6, A1, 0] : t < 20.6 ? [16.6, mieux(), 9] : [22.1, A1, 20.6], x = t - z[0]; cut = x >= 0; th = cut ? z[1] : z[1] + 1.2 * x; tc = Math.max(0, x); tr = trajet(z[1]); s = Math.min(tr.len, tc * 1.8); fade = z[2] ? D.u(t, z[2], z[2] + 0.35) : 1; }
    var TI = [[0, "La corde casse : où part la pierre ?"],
      [3.3, "On coupe la corde"],
      [5.5, [["Elle part "], ["tout droit", VE]], ["pas vers l'extérieur, pas en rond"]],
      [9, [["La vitesse est à "], ["90° de la corde", BL]], ["cette direction s'appelle la tangente"]],
      [12.8, "Quand couper pour marquer ?"],
      [17.1, [["Quand la tangente "], ["vise le but", VE]]],
      [20.8, [["Sans corde : "], ["tout droit, à 1,8 m/s", VE]], ["plus rien ne dévie la pierre : c'est l'inertie", "plus rien ne dévie la pierre"]]];
    c.pointer(function(type, q){ var p = V.pt(q), g = G.but, h = !!g && Math.hypot(p.x - g[0], p.y - g[1]) < 30, bas = p.y > 414;
      if (type === "down") tap = bas || h ? null : [p.x, p.y, performance.now()];
      if (type === "up" && tap){ if (Math.hypot(p.x - tap[0], p.y - tap[1]) < 6 && performance.now() - tap[2] < 400){ stop(); if (cut) relance(); else coupe(); } tap = null; }
      if (orb.geste(type, p, h || bas)) return; if (type === "move"){ c.cv.style.cursor = h ? "move" : bas ? "default" : "grab"; return; }
      if (type === "down" && h){ stop(); drag = 1; if (cut) relance(); } if (type === "drag" && drag && G.Y){ var z = G.Y.inv(p.x, p.y, 0); pose(D.clamp(z[0], -HA, HA), D.clamp(z[1], -HB, HB)); } if (type === "up") drag = null; render(); });
    /* ---- dessin de la patinoire ---- */
    function contour(e){ var L = [], i, j, q = [[1, 1], [-1, 1], [-1, -1], [1, -1]]; for (i = 0; i < 4; i++) for (j = 0; j <= 7; j++){ var g = (i + j / 7) * Math.PI / 2; L.push([q[i][0] * (HA - RC) + Math.cos(g) * (RC + e), q[i][1] * (HB - RC) + Math.sin(g) * (RC + e)]); } return L; }
    var C0 = contour(0), C1 = contour(0.085), HT = 0.27;
    function bandes(x, Y, avant){ var n = Y.n, bl = n ? "#c3d2e6" : "#ffffff", ba = n ? "#3b6cae" : "#2f6fc4"; C0.forEach(function(p, i){ var j = (i + 1) % C0.length, q = C0[j], u = C1[i], w = C1[j], na = q[1] - p[1], nb = p[0] - q[0], L = Math.hypot(na, nb) || 1, f = Y.prof(na, nb) > 0; if (f !== avant || L < 1e-6) return; var o = D.clamp(na / L * 0.5 - nb / L * 0.5, -1, 1), A = f ? [u, w] : [p, q];
        function face(z0, z1, col){ Y.poly(x, [[A[0][0], A[0][1], z0], [A[1][0], A[1][1], z0], [A[1][0], A[1][1], z1], [A[0][0], A[0][1], z1]], D.shade(col, -0.10 - 0.10 * (o + 0.5))); } face(0, HT, bl); face(0, 0.055, "#f0b429"); face(0.19, 0.225, ba); Y.poly(x, [[p[0], p[1], HT], [q[0], q[1], HT], [w[0], w[1], HT], [u[0], u[1], HT]], n ? "#7f9cc4" : "#4f8ad6"); }); }
    function trait(x, Y, L, col, w, dash, al){ D.raw(x, function(){ x.save(); if (al != null) x.globalAlpha *= al; D.line(x, L.map(function(p){ return Y.I(p[0], p[1], p[2] || 0); }), col, w, dash); x.restore(); }); }
    function cercle(x, Y, r, col, w, dash, a0, a1, al){ var L = [], i, n = 60; a0 = a0 == null ? 0 : a0; a1 = a1 == null ? TAU : a1; for (i = 0; i <= n; i++){ var g = a0 + (a1 - a0) * i / n; L.push([r * Math.cos(g), -r * Math.sin(g)]); } trait(x, Y, L, col, w, dash, al); }
    function decor(x, Y, n){ Y.socle(x, -HA - 0.2, HA + 0.2, -HB - 0.2, HB + 0.2, {sol: n ? "#22324c" : "#cfd9e4", ep: 0.16}); Y.poly(x, C0.map(function(p){ return [p[0], p[1], 0]; }), n ? "#36587c" : "#eef7fd"); x.save(); x.beginPath(); C0.forEach(function(p, i){ var q = Y.I(p[0], p[1]); x[i ? "lineTo" : "moveTo"](q[0], q[1]); }); x.closePath(); x.clip();
      var i, L = [[-2.2, 1.4], [-1.9, 0.2], [0.9, 1.5], [1.9, -1.3], [2.1, 0.4], [-0.6, -0.5], [0.4, 0.7], [0.7, -0.8]]; L.forEach(function(p){ for (i = 0; i < 3; i++) trait(x, Y, [[p[0] + i * 0.10, p[1] + i * 0.02], [p[0] + i * 0.10 + 0.30, p[1] - 0.34 + i * 0.02]], n ? "#5f86ad" : "#ffffff", 1.6); });
      trait(x, Y, [[0, -HB], [0, HB]], n ? "#a8524b" : "#eea29b", 4); [-1.05, 1.05].forEach(function(a){ trait(x, Y, [[a, -HB], [a, HB]], n ? "#5b86c4" : "#a9c8ef", 4); }); [-2.25, 2.25].forEach(function(a){ trait(x, Y, [[a, -HB], [a, HB]], n ? "#a8524b" : "#f1b7b1", 1.6); }); x.restore(); }
    function filet(x, Y, n, vibre){ var f = but.f, g = [-f[1], f[0]], w = LB / 2, h = 0.52, col = n ? "#ffb35c" : "#e8761a", i, j; function pt(u, v, z){ return [but.a + f[0] * u + g[0] * v, but.b + f[1] * u + g[1] * v, z]; } var d = vibre * 0.05 * Math.sin(T0 * 22);
      Y.poly(x, [pt(0, -w, 0.002), pt(0, w, 0.002), pt(-PB, w, 0.002), pt(-PB, -w, 0.002)], "#5f86ad", 0.28);
      function ligne(a, b){ trait(x, Y, [a, b], n ? "#dbe7f5" : "#7f95ad", 0.9, null, 0.75); } for (i = 0; i <= 10; i++){ var v = -w + LB * i / 10; ligne(pt(0, v, h), pt(-PB * 0.7 - d, v, h * 0.86)); ligne(pt(-PB * 0.7 - d, v, h * 0.86), pt(-PB - d, v, 0)); } for (j = 1; j <= 4; j++){ var z = j / 5, u = -PB + 0.3 * PB * z; ligne(pt(u - d, -w, h * 0.86 * z), pt(u - d, w, h * 0.86 * z)); [-w, w].forEach(function(q){ ligne(pt(0, q, h * z), pt(u, q, h * 0.86 * z)); }); } for (j = 1; j < 4; j++) [-w, w].forEach(function(q){ ligne(pt(-PB * j / 4, q, 0), pt(-PB * j / 4 * 0.72, q, h * (1 - 0.14 * j / 4))); });
      [[pt(0, -w, 0), pt(0, -w, h)], [pt(0, w, 0), pt(0, w, h)], [pt(0, -w, h), pt(0, w, h)], [pt(0, -w, 0), pt(-PB, -w, 0)], [pt(-PB, -w, 0), pt(-PB, w, 0)], [pt(-PB, w, 0), pt(0, w, 0)]].forEach(function(z, i){ Y.tige(x, z[0], z[1], i < 3 ? 0.065 : 0.035, col); }); }
    function pierre(x, Y, a, b){ Y.disque(x, a + 0.06, b + 0.06, 0.002, 0.22, "#1c426e", 0.28); Y.cyl(x, a, b, 0, 0.20, 0.07, "#67717f", {haut: "#8d97a5"}); Y.cyl(x, a, b, 0.07, 0.20, 0.06, "#828d9b", {haut: "#b9c2cd"}); Y.cyl(x, a, b, 0.13, 0.115, 0.03, "#2f6fc4", {haut: "#5b93e0"}); Y.tige(x, [a - 0.06, b, 0.19], [a + 0.07, b, 0.19], 0.055, "#1f5296"); }
    var CO = "#b06a1e";
    function corde(x, Y, L, w){ var n = Y.n; trait(x, Y, L, n ? "#5d3a12" : "#7a4712", w + 1.6); trait(x, Y, L, n ? "#f0b777" : "#e0a25a", w); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), n = D.dk(ctx), w = on ? 1.2 : cut ? W0 : +ws.value, v = w * R, p0 = P(th), d = dir(th), p = cut ? [p0[0] + d[0] * s, p0[1] + d[1] * s] : p0, fini = cut && s >= tr.len - 1e-6, al = function(a0, a1, z0, z1){ return Math.min(D.u(t, a0, a1), 1 - D.u(t, z0, z1)); }, vt = nz(v) + " m/s", i;
      Q.fond(ctx, c.W, c.H); var dl = th - mieux(); dl = dl - TAU * Math.round(dl / TAU);
      if (on) Q.head(ctx, W, h[1], h[2], t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.3)); else if (!cut) Q.head(ctx, W, [["Coupe quand "], ["la tangente vise le but", VE]], ["touche la patinoire pour couper la corde"]); else if (!fini) Q.head(ctx, W, [["Elle file tout droit, "], ["à " + vt, VE]], ["elle suit la tangente au cercle"]); else if (tr.hit) Q.head(ctx, W, [["Dans le but !", VE]], ["la tangente passait par le but : touche pour recommencer", "touche pour recommencer"]); else Q.head(ctx, W, [["À côté : "], ["coupée trop " + (dl < 0 ? "tôt" : "tard"), RO]], ["elle est partie tout droit, le long de la tangente : recommence", "touche pour recommencer"]);
      var SS = (W - 12) / 8.86, Y = G.Y = Q.cadre(SS, W * 0.5, mob ? 240 : 236, n, orb, [[-3, -2.2, 0.3], [3, -2.2, 0.3], [3, 2.2, -0.2], [-3, 2.2, -0.2], [3, 2.2, 0.3], [-3, -2.2, -0.2]], W, 82, 408), LV = 0.32 * (on && cut && fini ? 0 : v);
      var vis = on ? Math.max(al(9.2, 9.6, 20.4, 20.6), 0) : tg.value && !cut ? 1 : 0, faux = on ? al(5.6, 6, 8.8, 9) : 0, droit = on ? Math.max(al(5.6, 5.9, 8.8, 9), al(17.1, 17.4, 20.4, 20.6), D.u(t, 23, 23.3)) : cut ? 1 : 0;
      function bord(z){ var q = 0; while (q < 6 && !dehors(p0[0] + d[0] * (q + 0.02) * z, p0[1] + d[1] * (q + 0.02) * z)) q += 0.02; return q; }
      var l1 = bord(1), l0 = bord(-1), TP = [], m, pas = w * 0.25; if (cut){ for (m = 5; m >= 0; m--) TP.push(P(th - m * pas)); for (m = 1; m * 0.25 * v <= s + 1e-6; m++) TP.push([p0[0] + d[0] * m * 0.25 * v, p0[1] + d[1] * m * 0.25 * v]); } else { var q0 = Math.floor(th / pas); for (m = 5; m >= 0; m--) TP.push(P((q0 - m) * pas)); }
      var bd = [p0[0] * 1, p0[1] * 1], nr = Math.hypot(p0[0], p0[1]), er = [p0[0] / nr, p0[1] / nr], le = 0; while (le < 3 && !dehors(p0[0] + er[0] * (le + 0.02), p0[1] + er[1] * (le + 0.02))) le += 0.02;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d" + SS.toFixed(2), function(x){ decor(x, Y, n); });
        cercle(ctx, Y, R, n ? "#9db7d3" : "#5d7fa6", 1.8, [6, 5]);
        TP.forEach(function(q, j){ Y.disque(ctx, q[0], q[1], 0.003, 0.075, n ? "#9fd0ff" : "#1a5fa8", 0.30 + 0.45 * j / TP.length); });
        /* tangente et trajectoire, à plat sur la glace */
        ctx.save(); ctx.globalAlpha *= fade; if (vis > 0) trait(ctx, Y, [[p0[0] - d[0] * l0, p0[1] - d[1] * l0], [p0[0] + d[0] * l1, p0[1] + d[1] * l1]], n ? "#5fd39a" : VE, 2.4, [8, 6], vis);
        if (droit > 0) trait(ctx, Y, [p0, p], n ? "#5fd39a" : VE, 4, null, droit); if (faux > 0) trait(ctx, Y, [p0, [p0[0] + er[0] * le, p0[1] + er[1] * le]], RO, 3, [7, 6], faux);
        if (vis > 0 && !cut || on && t > 17.1 && t < 20.6){ var e = 0.24, g = P(th), b = [g[0] - er[0] * e, g[1] - er[1] * e], K = [b, [b[0] + d[0] * e, b[1] + d[1] * e], [g[0] + d[0] * e, g[1] + d[1] * e]]; if (!cut) K = K.map(function(z){ return [z[0], z[1], 0.06]; }); trait(ctx, Y, K, n ? "#ffffff" : "#13233a", 2); } ctx.restore();
        if (!on && sol.value && !cut){ var mi = P(mieux()); Y.disque(ctx, mi[0], mi[1], 0.004, 0.20, "#8a5cd6", 0.55); }
        bandes(ctx, Y, false);
        var L = [[but.a - but.f[0] * 0.05, but.b - but.f[1] * 0.05, function(){ filet(ctx, Y, n, cut && tr.hit && fini ? Math.max(0, 1 - (tc * v - tr.len) / v / 0.7) : 0); }], [0, 0, function(){ Y.disque(ctx, 0.05, 0.05, 0.002, 0.11, "#1c426e", 0.28); Y.cyl(ctx, 0, 0, 0, 0.10, 0.05, "#5d6f88"); Y.cyl(ctx, 0, 0, 0.05, 0.05, 0.36, "#d9dfe7", {haut: "#f4f7fa"}); Y.cyl(ctx, 0, 0, 0.16, 0.052, 0.09, "#e8902a"); Y.cyl(ctx, 0, 0, 0.09, 0.075, 0.03, "#8fa0b6"); }]], zc = 0.10;
        /* corde entière, ou ses deux morceaux */
        if (!cut) L.push([p[0] * 0.5, p[1] * 0.5, function(){ ctx.save(); ctx.globalAlpha *= fade; corde(ctx, Y, [[er[0] * 0.075, er[1] * 0.075, zc], [p[0] - er[0] * 0.18, p[1] - er[1] * 0.18, 0.09]], mob ? 2 : 2.8); ctx.restore(); }]);
        else { var z1 = D.ease(tc / 0.5), A = [], B = [], LC = 0.68; for (i = 0; i <= 12; i++){ var u = i / 12; A.push([er[0] * (0.075 + 0.60 * u) + d[0] * 0.09 * z1 * Math.sin(u * 6), er[1] * (0.075 + 0.60 * u) + d[1] * 0.09 * z1 * Math.sin(u * 6), zc * (1 - z1 * Math.min(1, u * 3)) + 0.01]); } var bx = [D.lerp(-er[0], -d[0], z1), D.lerp(-er[1], -d[1], z1)], bl = Math.hypot(bx[0], bx[1]) || 1; for (i = 0; i <= 12; i++){ u = i / 12; var ro2 = LC * u / bl, si = 0.05 * z1 * Math.sin(u * 7); B.push([p[0] + bx[0] / bl * 0.17 + bx[0] * ro2 + er[0] * si, p[1] + bx[1] / bl * 0.17 + bx[1] * ro2 + er[1] * si, 0.08 * (1 - z1 * Math.min(1, u * 3)) + 0.01]); }
          L.push([er[0] * 0.3, er[1] * 0.3, function(){ corde(ctx, Y, A, mob ? 2 : 2.8); }]); L.push([p[0] + bx[0] * 0.4, p[1] + bx[1] * 0.4, function(){ corde(ctx, Y, B, mob ? 2 : 2.8); }]); }
        L.push([p[0], p[1], function(){ ctx.save(); ctx.globalAlpha *= fade; pierre(ctx, Y, p[0], p[1]); ctx.restore(); }]); if (faux > 0){ var zf = ((t - 5.8) % 1.6) / 1.1, pf = [p0[0] + er[0] * le * Math.min(1, zf), p0[1] + er[1] * le * Math.min(1, zf)]; L.push([pf[0], pf[1], function(){ ctx.save(); ctx.globalAlpha *= 0.38 * faux; pierre(ctx, Y, pf[0], pf[1]); ctx.restore(); }]); }
        Y.trie(ctx, L);
        if (!fini){ ctx.save(); ctx.globalAlpha *= fade; Y.fleche(ctx, [p[0] + d[0] * 0.14, p[1] + d[1] * 0.14, 0.12], [p[0] + d[0] * (0.20 + LV), p[1] + d[1] * (0.20 + LV), 0.12], mob ? 3.6 : 4.6, n ? "#7db2ff" : "#1a5fa8"); ctx.restore(); }
        bandes(ctx, Y, true);
        /* éclat à l'endroit de la coupure */
        if (cut && tc < 0.45){ var ec = Y.I(p0[0] * 0.5, p0[1] * 0.5, 0.1), r1 = SS * (0.12 + tc * 0.7); ctx.save(); ctx.globalAlpha = 1 - tc / 0.45; for (i = 0; i < 9; i++){ var g9 = i * TAU / 9 + 0.3; D.line(ctx, [[ec[0] + Math.cos(g9) * r1 * 0.55, ec[1] + Math.sin(g9) * r1 * 0.55], [ec[0] + Math.cos(g9) * r1, ec[1] + Math.sin(g9) * r1]], "#e8761a", 3); } ctx.restore(); }
      });
      /* but à glisser */
      var gb = Y.I(but.a, but.b, 0.26); G.but = gb; if (!on && !cut && !drag) D.appel(ctx, gb[0], gb[1], 15, "#e8761a", T0); if (!on && !cut){ D.raw(ctx, function(){ D.disc(ctx, gb[0], gb[1], 8, n ? "#1b2c47" : "#ffffff"); }); D.dot(ctx, gb[0], gb[1], "#e8761a", 7); }
      if (faux > 0.5){ var ff = Y.I(p0[0] + er[0] * le, p0[1] + er[1] * le, 0.1); Q.tag(ctx, ff[0] - 74, ff[1] - 2, [["pas par là", RO, 14]], ff[0] - 10, ff[1], W); }
      if (on && t > 9.5 && t < 12.6){ var mt = Y.I(p[0], p[1], 0.3); Q.tag(ctx, D.clamp(mt[0], 50, W - 50), mt[1] - 36, [[vt, BL, 15]], mt[0], mt[1] - 4, W); }
      if (!SFA.studio) orb.conseil(ctx, 92, 399, T0);
      /* ---- carte : vue de dessus ---- */
      var x0 = 14, y0 = 418, w0 = W - 28, h0 = H - y0 - 14, mk = Math.min(141 / (2 * HB), w0 * (mob ? 0.57 : 0.50) / (2 * HA)), X0 = x0 + 14 + HA * mk, Y0 = y0 + 30 + HB * mk + (141 - 2 * HB * mk) / 2, X = function(q){ return [X0 + q[0] * mk, Y0 + q[1] * mk]; }; Q.carte(ctx, x0, y0, w0, h0); D.T(ctx, "vu de dessus", x0 + 15, y0 + 17, {s: 14, w: 700, c: D.MUT, a: "left"});
      D.raw(ctx, function(){ ctx.beginPath(); C0.forEach(function(q, i){ var z = X(q); ctx[i ? "lineTo" : "moveTo"](z[0], z[1]); }); ctx.closePath(); ctx.fillStyle = n ? "#22405f" : "#eef6fc"; ctx.fill(); ctx.strokeStyle = n ? "#7f9cc4" : "#4f8ad6"; ctx.lineWidth = 2; ctx.stroke(); ctx.save(); ctx.strokeStyle = n ? "#9db7d3" : "#5d7fa6"; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(X0, Y0, R * mk, 0, TAU); ctx.stroke(); ctx.restore(); });
      var f = but.f, g2 = [-f[1], f[0]], GB = [[0, -1], [-1, -1], [-1, 1], [0, 1]].map(function(z){ return X([but.a + f[0] * z[0] * PB + g2[0] * z[1] * LB / 2, but.b + f[1] * z[0] * PB + g2[1] * z[1] * LB / 2]); }); D.line(ctx, GB, "#e8761a", 3);
      TP.forEach(function(q){ var z = X(q); D.disc(ctx, z[0], z[1], 2.4, D.rgba(n ? "#9fd0ff" : "#1a5fa8", 0.55)); });
      ctx.save(); ctx.globalAlpha *= fade; if (vis > 0){ ctx.save(); ctx.globalAlpha *= vis; D.line(ctx, [X([p0[0] - d[0] * l0, p0[1] - d[1] * l0]), X([p0[0] + d[0] * l1, p0[1] + d[1] * l1])], VE, 1.8, [6, 5]); ctx.restore(); } if (droit > 0){ ctx.save(); ctx.globalAlpha *= droit; D.line(ctx, [X(p0), X(p)], VE, 3); ctx.restore(); } if (faux > 0){ ctx.save(); ctx.globalAlpha *= faux; D.line(ctx, [X(p0), X([p0[0] + er[0] * le, p0[1] + er[1] * le])], RO, 2.2, [5, 4]); ctx.restore(); }
      if (!on && sol.value && !cut){ var mz = X(P(mieux())); D.disc(ctx, mz[0], mz[1], 6, "rgba(138,92,214,.6)"); }
      var z0 = X(p), zo = X([0, 0]); if (!cut || on && (t < 9 || t > 17.1 && t < 20.6)) D.line(ctx, [zo, X(p0)], cut ? "rgba(176,106,30,.45)" : CO, 2.2, cut ? [3, 3] : null); D.disc(ctx, zo[0], zo[1], 3.6, D.INK);
      if (vis > 0 && !cut || on && t > 17.1 && t < 20.6){ var e2 = 0.24, s0 = X([p0[0] - er[0] * e2, p0[1] - er[1] * e2]), s1 = X([p0[0] - er[0] * e2 + d[0] * e2, p0[1] - er[1] * e2 + d[1] * e2]), s2 = X([p0[0] + d[0] * e2, p0[1] + d[1] * e2]); D.line(ctx, [s0, s1, s2], D.INK, 1.5); }
      if (!fini) D.arrow(ctx, z0[0], z0[1], z0[0] + d[0] * mk * (0.20 + LV), z0[1] + d[1] * mk * (0.20 + LV), BL, 2.6, 8); D.disc(ctx, z0[0], z0[1], 0.2 * mk, D.INK); ctx.restore();
      /* lectures à droite du plan */
      var xr = X0 + HA * mk + (mob ? 14 : 24), wr = x0 + w0 - 10 - xr, mont = !on || t > 9.2; [[["vitesse avant la coupure", "vitesse avant", "avant"], vt, BL], [["vitesse après la coupure", "vitesse après", "après"], cut && tc > 0.3 ? vt : "?", VE], [["angle corde-vitesse", "angle"], mont ? "90°" : "?", D.INK]].forEach(function(l, i){ var y = y0 + 30 + i * 52; D.fit(ctx, l[0], xr, y, wr, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, l[1], xr, y + 21, {s: mob ? 18 : 20, w: 800, c: l[1] === "?" ? D.MUT : l[2], a: "left"}); });
      V.end();
      ro.set(0, vt); ro.set(1, cut && tc > 0.3 ? vt : "?"); ro.set(2, mont ? "90°" : "?"); ro.set(3, cut ? "droite (tangente)" : mont ? "la tangente" : "?");
      nt(!cut ? (on && t < 9 ? "La corde tire sans cesse la pierre vers le piquet : c'est elle qui la fait tourner. v = ω·R = " + nz(w) + " × 1,5 = " + vt + "." : "La vitesse est tangente au cercle, à angle droit avec la corde. v = ω·R = " + nz(w) + " × 1,5 = " + vt + ". Coupe quand la tangente passe par le but.") : tr.hit && fini ? "Dans le but : au moment de la coupure, la tangente au cercle passait par le but. La pierre a gardé sa vitesse, en ligne droite." : fini && !on ? "La pierre est partie tout droit le long de la tangente, mais cette droite ne passait pas par le but. Recommence." : "Plus de corde, plus de force vers le centre : la pierre garde sa vitesse de " + vt + " et va tout droit. Les points bleus sont espacés de la même distance : un tous les quarts de seconde.", !on && fini ? (tr.hit ? "ok" : "warn") : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { fade = Math.min(1, fade + dt * 3); if (!cut) th += +ws.value * dt; else { tc += dt; s = Math.min(tr.len, tc * W0 * R); } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c06-rupture> */

/* <v8 p5-c06-virage> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la voiture vue de l'arrière sur la route inclinée, P et N qui s'ajoutent, et le graphe (vitesse, pente) où l'on voit ce qui tient ; bleu = vitesse, vert = pente, orange = force vers le centre */
var M = D.M, H = 620, TAU = 2 * Math.PI, g = 9.81, RD = Math.PI / 180, nz = function(v, d){ return D.nz(v, d == null ? 2 : d); };
SFA.sim({
  id: "p5-c06-virage", ch: "c06", tag: "Application",
  titre: "Le virage relevé : à quelle vitesse tient-on sans frottement ?",
  resume: "Une route inclinée pousse la voiture vers le centre du virage : à la bonne vitesse, elle tourne sans aucun frottement.",
  but: "La voiture est vue de l'arrière ; le centre du virage est à gauche. Glisse le bout de la route pour l'incliner, et glisse le point du graphe pour changer la vitesse. Trouve le réglage qui tient sur le verglas (adhérence 0), puis ajoute de l'adhérence : la zone verte s'élargit.",
  aRetenir: "Sans frottement : tan θ = v²/(R·g), donc v = √(R·g·tan θ). La somme de N et de P est horizontale et pointe vers le centre : c'est elle la force centripète. Moins vite, la voiture glisse vers l'intérieur ; plus vite, vers l'extérieur. Le frottement élargit la plage de vitesses.",
  piege: "Aucune force vers l'extérieur ne « pousse la voiture dehors » : elle tend à continuer tout droit (inertie), et elle sort quand la force vers le centre est trop petite. La masse n'intervient pas.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.6, T0 = 0, G = {}, drag = null, d = 0, dv = 0, out = 0, ph = 2.2, st = {th: 10, R: 80, mu: 0.4, v: 60};
    var ts = k.slider("Angle du virage θ", 0, 30, 0.5, 10, "°", stop), Rs = k.slider("Rayon R du virage", 20, 200, 5, 80, "m", stop), ms = k.slider("Adhérence μ (0 = verglas)", 0, 1, 0.05, 0.4, "", stop), vs = k.slider("Vitesse du véhicule", 10, 150, 1, 60, "km/h", stop), fo = k.toggle("Forces sur la voiture", true, stop);
    k.button("Mettre la vitesse idéale", function(){ stop(); vs.set(D.clamp(Math.round(calc(lis()).vi * 3.6), 10, 150)); stop(); }, true);
    var demo = D.demo(k, function(){ Rs.set(80); ms.set(0); drive(0); }), ro = k.readouts(["Vitesse idéale (sans frottement)", "Vitesse minimale", "Vitesse maximale", "Réaction N", "Frottement nécessaire", "Frottement maximal"]), nt = D.note(k);
    function lis(){ return (st = {th: +ts.value, R: +Rs.value, mu: +ms.value, v: +vs.value}); }
    function stop(){ if (demo.on){ ts.set(Math.round(st.th * 2) / 2); vs.set(Math.round(st.v)); demo.stop(); } d = dv = out = 0; lis(); }
    /* par kg ; f > 0 : vers le haut de la pente (extérieur du virage) ; φ = angle de frottement : ça tient si la pente idéale est à moins de φ de la pente réelle */
    function calc(s){ var T = s.th * RD, v = s.v / 3.6, a = v * v / s.R, t = Math.tan(T), N = g * Math.cos(T) + a * Math.sin(T), f = g * Math.sin(T) - a * Math.cos(T), vi = Math.sqrt(s.R * g * t), vmax = 1 - s.mu * t > 1e-9 ? Math.sqrt(s.R * g * (t + s.mu) / (1 - s.mu * t)) : Infinity, vmin = t > s.mu ? Math.sqrt(s.R * g * (t - s.mu) / (1 + s.mu * t)) : 0; return {T: T, v: v, a: a, N: N, f: f, fm: s.mu * N, vi: vi, vmax: vmax, vmin: vmin, trop: v > vmax + 0.14, lent: v < vmin - 0.14}; }
    /* ---- démo : 60 km/h, rayon 80 m, verglas ---- */
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ st = {th: va(t, [[3.2, 19.5], [4, 0], [7, 0], [9.2, 19.5]]), R: 80, mu: 0, v: va(t, [[18.8, 60], [19.8, 80], [22.8, 80], [23.6, 60]])}; ts.set(Math.round(st.th * 2) / 2); vs.set(Math.round(st.v)); ms.set(0); d = 0; out = 0; function part(t0, t1, ac){ if (t >= t0 && t < t1){ var x = t - t0; d = Math.min(3, ac * x * x / 2); } } part(4, 5.5, 3.47); part(5.5, 6.95, 3.47); part(19.9, 21.3, 2.54); part(21.3, 22.8, 2.54); }
    var TI = [[0, "Pourquoi incliner un virage ?"],
      [3.2, [["Route plate et verglas : "], ["dehors", "RO"]]],
      [6.9, "On incline la route"],
      [9.5, [["La route pousse "], ["vers le centre", "OR"]], ["la force *N* penche avec la route"]],
      [14, [["À 60 km/h, il faut "], ["19,5°", "VE"]], ["virage de 80 m de rayon, aucun frottement", "rayon de 80 m, aucun frottement"]],
      [19.6, [["À 80 km/h : "], ["elle sort", "RO"]], ["la force vers le centre est trop petite"]],
      [23, [["Incliner : "], ["tourner sans frottement", "OR"]], ["à chaque vitesse sa pente"]]];
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 30; (G.h || []).forEach(function(h){ var z = Math.hypot(p.x - h[1], p.y - h[2]); if (z < bd){ bd = z; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if (type === "drag" && drag === "r") ts.set(D.clamp(Math.round(Math.atan2(G.cy - p.y, p.x - G.cx) / RD * 2) / 2, 0, 30));
      if (type === "drag" && drag === "g"){ vs.set(D.clamp(Math.round(G.A.ix(p.x)), 10, 150)); ts.set(D.clamp(Math.round(G.A.iy(p.y) * 2) / 2, 0, 30)); }
      if (drag){ d = dv = out = 0; lis(); } if (type === "up") drag = null; render(); });
    /* ---- voiture vue de l'arrière, q px par mètre, posée en (0, 0) ---- */
    function voiture(ctx, q){ D.raw(ctx, function(){ var en = M.pale(ctx, "EN", 0.42).slice(1), fd = M.col(ctx, "FD"), p1 = M.pale(ctx, "GR", 0.84).slice(1), p2 = M.pale(ctx, "GR", 0.62).slice(1); ctx.lineJoin = ctx.lineCap = "round"; ctx.strokeStyle = en; ctx.lineWidth = 2;
      function F(L, col, w){ ctx.beginPath(); L.forEach(function(z, i){ if (z.length === 2) ctx[i ? "lineTo" : "moveTo"](z[0] * q, -z[1] * q); else ctx.quadraticCurveTo(z[0] * q, -z[1] * q, z[2] * q, -z[3] * q); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); if (w !== 0){ ctx.lineWidth = w || 2; ctx.stroke(); } }
      function R(x, y, w, h, r, col, lw){ D.rr(ctx, x * q, -(y + h) * q, w * q, h * q, r * q); ctx.fillStyle = col; ctx.fill(); if (lw !== 0){ ctx.lineWidth = lw || 2; ctx.stroke(); } }
      [-1, 1].forEach(function(s){ R(s * 0.70 - 0.12, 0, 0.24, 0.52, 0.06, en, 0); R(s * 0.70 - 0.07, 0.02, 0.02, 0.2, 0.01, p2, 0); R(s * 0.70 + 0.05, 0.02, 0.02, 0.2, 0.01, p2, 0); });
      F([[-0.66, 0.88], [-0.60, 1.30, -0.50, 1.38], [0, 1.43, 0.50, 1.38], [0.60, 1.30, 0.66, 0.88]], p1); F([[-0.56, 0.90], [-0.50, 1.26, -0.44, 1.29], [0, 1.33, 0.44, 1.29], [0.50, 1.26, 0.56, 0.90]], p2, 1.5); F([[-0.30, 0.92], [-0.18, 1.28], [-0.02, 1.29], [-0.14, 0.92]], fd, 0);
      F([[-0.84, 0.34], [-0.92, 0.60, -0.84, 0.84], [-0.80, 0.93, -0.66, 0.93], [0.66, 0.93], [0.80, 0.93, 0.84, 0.84], [0.92, 0.60, 0.84, 0.34], [0.82, 0.24, 0.72, 0.24], [-0.72, 0.24], [-0.82, 0.24, -0.84, 0.34]], fd); R(-0.84, 0.24, 1.68, 0.17, 0.06, p1, 1.5);
      [-1, 1].forEach(function(s){ R(s < 0 ? -0.80 : 0.54, 0.62, 0.26, 0.15, 0.05, p2, 1.5); }); R(-0.21, 0.48, 0.42, 0.14, 0.03, fd, 1.4); ctx.beginPath(); ctx.moveTo(-0.5 * q, -0.84 * q); ctx.lineTo(0.5 * q, -0.84 * q); ctx.lineWidth = 1.2; ctx.stroke(); R(0.42, 0.20, 0.13, 0.07, 0.03, p2, 1.2);
      [[-1, 1.02], [1, 1.02]].forEach(function(z){ R(z[0] * 0.75 - 0.07, 0.93, 0.14, 0.10, 0.03, p1, 1.5); }); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, r = calc(st), i, al = function(a0, a1, z0, z1){ return Math.min(D.u(t, a0, a1), 1 - D.u(t, z0, z1)); }, part = function(o, fx){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); fx(); ctx.restore(); } };
      var ok = !r.trop && !r.lent, ideal = Math.abs(r.v - r.vi) < 0.14, tk = Math.tan(r.T), ti = r.a / g, vi = nz(r.vi * 3.6, 0), vx = isFinite(r.vmax) ? nz(r.vmax * 3.6, 0) : null, vn = nz(r.vmin * 3.6, 0);
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.3)); else { var pl = st.mu > 0 ? [vx ? "ça tient de " + vn + " à " + vx + " km/h" : "ça tient à partir de " + vn + " km/h"] : st.th > 0 ? ["sur le verglas, seule vitesse possible : " + vi + " km/h", "verglas : seulement à " + vi + " km/h"] : ["route plate et verglas : impossible de tourner"]; M.head(ctx, W, ideal && st.th > 0 ? [["Ça tient "], ["sans frottement", "OR"]] : ok ? [["Ça tient "], ["grâce au frottement", "OR"]] : r.trop ? [["Trop vite : "], ["elle sort du virage", "RO"]] : [["Trop lent : "], ["elle glisse vers le bas", "RO"]], pl); }
      /* ---- route inclinée, coupe ---- */
      var q = mob ? 62 : 82, L = mob ? 142 : 196, cx = G.cx = W / 2 + (mob ? 12 : 18), cy = G.cy = 378 - Math.max(0, L * Math.sin(r.T) - (mob ? 48 : 72)), co = Math.cos(r.T), si = Math.sin(r.T), pt = function(s, z){ return [cx + s * co - z * si, cy - s * si - z * co]; }, e0 = pt(-L, 0), e1 = pt(L, 0), ver = st.mu < 1e-9;
      M.zone(ctx, function(x){ var a = pt(-L, 0), b = pt(L, 0), b2 = pt(L, -11), a2 = pt(-L, -11); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.lineTo(b2[0], b2[1]); x.lineTo(a2[0], a2[1]); x.closePath(); }, ver ? "BL" : "GR", ver ? 0.22 : 0.35); var h0 = pt(-L, -11), h1 = pt(L, -11); M.appui(ctx, h1[0], h1[1], h0[0], h0[1], "EN"); M.line(ctx, [e0, e1], ver ? "BL" : "EN", 2.4);
      if (r.T > 0.01){ var x1 = h0[0] + L * 0.86, yy = h0[1]; M.line(ctx, [[h0[0], yy], [x1, yy]], "GR", 1.2, [5, 4]); var ra = mob ? 62 : 74; M.angle(ctx, h0[0], yy, ra, -r.T, 0, "VE"); var ta = "*θ* = " + D.fx(st.th, Math.abs(st.th * 2 % 2) < 1e-9 ? 0 : 1) + "°"; M.T(ctx, on && t > 4 && t < 9.2 || on && t < 3.2 ? "*θ*" : ta, d < -0.12 ? x1 + 8 : mob || ra * Math.tan(r.T) < 25 ? h0[0] + 22 : h0[0] + ra + 9, d < -0.12 ? yy - 2 : mob || ra * Math.tan(r.T) < 25 ? yy + 14 : yy - 12, {s: mob ? 17 : 18, c: "VE"}); }
      M.T(ctx, ver ? d < -0.12 ? "verglas" : "verglas, aucun frottement" : "adhérence *μ* = " + nz(st.mu), W - 20, 462, {s: 14.5, st: "i", c: ver ? "BL" : "GR", a: "right", mx: W * 0.55});
      /* ---- vu de dessus : la voiture tourne autour du centre ---- */
      var rr = mob ? 34 : 46, xo = mob ? 54 : 74, yo = mob ? 222 : 226, lim = (L - 0.9 * q) / q, sort = D.clamp(d / lim, -1, 1.6), rk = rr + (d > 0 ? sort * sort * 20 : sort * 7), al2 = Math.abs(d) > lim ? D.clamp(1 - (Math.abs(d) - lim) / 0.6, 0, 1) : 1;
      M.cercle(ctx, xo, yo, rr + 7, "GR", 1.2, M.pale(ctx, "CL", 0.45)); M.cercle(ctx, xo, yo, rr - 7, "GR", 1.2, true); M.line(ctx, [[xo - 4, yo], [xo + 4, yo]], "GR", 1.3); M.line(ctx, [[xo, yo - 4], [xo, yo + 4]], "GR", 1.3); var px = xo + rk * Math.cos(ph), py = yo - rk * Math.sin(ph);
      part(al2, function(){ D.raw(ctx, function(){ ctx.save(); ctx.translate(px, py); ctx.rotate(-ph - Math.PI / 2); D.rr(ctx, -8, -4.5, 16, 9, 3); ctx.fillStyle = M.col(ctx, "EN"); ctx.fill(); ctx.fillStyle = M.col(ctx, "FD"); ctx.fillRect(1.5, -3, 3, 6); ctx.restore(); }); }); part(D.clamp(1 + (d + 0.25) * 3, 0, 1), function(){ M.T(ctx, "vu de dessus", xo, yo + rr + 23, {s: 13.5, st: "i", c: "GR", a: "center"}); });
      var yc = mob ? 322 : 330; part(mob && r.a / g > 0.6 && d < 0.3 ? 0 : D.clamp(1 + (d + 0.25) * 3, 0, 1), function(){ M.fl(ctx, mob ? 46 : 60, yc, 18, yc, "GR", 1.6, 9); M.T(ctx, "centre", mob ? 52 : 67, yc, {s: 14.5, st: "i", c: "GR"}); });
      /* ---- voiture et forces ---- */
      var vib = 0.6 * Math.sin(T0 * 31) + 0.4 * Math.sin(T0 * 47), pc = pt(d * q, 0);
      part(al2, function(){ ctx.save(); ctx.translate(pc[0], pc[1]); ctx.rotate(-r.T); ctx.translate(0, vib); voiture(ctx, q); ctx.restore(); });
      var fA = D.clamp(r.f, -r.fm, r.fm), sc = Math.min(mob ? 92 : 112, (mob ? 128 : 142) / (r.N / g)) / g, Gp = pt(d * q, 0.62 * q), Fx = -r.N * si + fA * co, Fy = r.N * co + fA * si - g, mo = on || fo.value, FF = Math.hypot(Fx, Fy), nb = on ? t > 3.4 ? 1 : 0 : 1;
      part(mo ? al2 * (on ? D.u(t, 3.9, 4.2) : 1) : 0, function(){ var P1 = [Gp[0], Gp[1] + g * sc], N1 = [Gp[0] - r.N * si * sc, Gp[1] - r.N * co * sc], R1 = [Gp[0] + Fx * sc, Gp[1] - Fy * sc]; M.fl(ctx, Gp[0], Gp[1], P1[0], P1[1], "EN", 2.8); M.nomvec(ctx, "P", "", P1[0] + 14, P1[1] - 8, 20, "EN"); M.fl(ctx, Gp[0], Gp[1], N1[0], N1[1], "EN", 2.8); M.nomvec(ctx, "N", "", N1[0] + 16, Math.max(178, N1[1] + 8), 20, "EN");
        if (r.fm > 0 && Math.abs(fA) > 0.03 * g){ var c0 = pt(d * q, 8), c1 = pt(d * q + fA * sc, 8); M.fl(ctx, c0[0], c0[1], c1[0], c1[1], "EN", 2.8); var c2 = pt(d * q + fA * sc * 0.6, -30); M.nomvec(ctx, "f", "", c2[0] + (fA > 0 ? 10 : -10), c2[1], 20, "EN", "center"); }
        else if (FF > 0.05 * g){ M.line(ctx, [N1, R1], "GR", 1.2, [4, 3]); M.line(ctx, [P1, R1], "GR", 1.2, [4, 3]); }
        if (FF > 0.04 * g){ M.fl(ctx, Gp[0], Gp[1], R1[0], R1[1], "OR", 4.2, 13); var fx = Math.abs(Fx * sc); M.nomvec(ctx, "F", "", fx > 24 ? (Gp[0] + R1[0]) / 2 - 4 : R1[0] - 13, fx > 24 ? (Gp[1] + R1[1]) / 2 - 16 : Gp[1] - 2, 21, "OR", "center"); } M.pt(ctx, Gp[0], Gp[1], "EN", 4); });
      if (!on) M.poi(ctx, e1[0], e1[1], "VE", 7.5, drag ? null : T0);
      /* ---- graphe : pente nécessaire selon la vitesse ---- */
      var A = G.A = M.axes(ctx, {L: 50, R: W - 32, T: 498, B: 562, x0: 0, x1: mob ? 212 : 194, y0: 0, y1: 31, xt: [[0, "0"], [50, "50"], [100, "100"], [150, "150"]], yt: [[0, "0"], [15, "15°"], [30, "30°"]], nx: "*v* (km/h)", nxb: true, ny: "pente *θ*"}), id = function(z){ return Math.atan(Math.pow(z / 3.6, 2) / st.R / g) / RD; }, fi = Math.atan(st.mu) / RD, cv = on ? D.u(t, 14, 16) : 1;
      if (fi > 0) M.zone(ctx, function(x){ var z, n = 0; x.rect; for (z = 0; z <= 150; z += 2){ x[n++ ? "lineTo" : "moveTo"](A.X(z), A.Y(D.clamp(id(z) + fi, 0, 31))); } for (z = 150; z >= 0; z -= 2) x.lineTo(A.X(z), A.Y(D.clamp(id(z) - fi, 0, 31))); x.closePath(); }, "VE", 0.2);
      var gxv = A.X(st.v); if (cv > 0) M.courbe(ctx, function(z){ var y = id(z); return y > 31.5 ? NaN : y; }, A, 0, 150 * cv, "EN", 2.4); if (on && t > 15.6 || !on){ var vS = Math.sqrt(st.R * g * Math.tan(Math.min(89, 9 + fi) * RD)) * 3.6, vG = Math.sqrt(Math.max(0, st.R * g * Math.tan(Math.max(0, 26 - fi) * RD))) * 3.6; if (A.X(vS) + 14 < W - 84 && Math.abs(st.th - 9) > 4.5 | st.v < vS - 4) M.T(ctx, "trop vite", W - 24, A.Y(9), {s: 15, c: "RO", a: "right", st: "i"}); if (A.X(vG) - A.L > 76 && !(gxv < A.L + 74 && st.th > 16) && Math.abs(st.th - 26) > 4.5) M.T(ctx, "trop lent", A.L + 8, A.Y(26), {s: 15, c: "RO", st: "i"}); }
      var gx = A.X(st.v), gy = A.Y(st.th); M.line(ctx, [[gx, A.B], [gx, gy]], "BL", 1.4, [4, 3]); M.line(ctx, [[A.L, gy], [gx, gy]], "VE", 1.4, [4, 3]); if (on) M.pt(ctx, gx, gy, t > 14 && !ok ? "RO" : "VE", 6.5); else M.poi(ctx, gx, gy, ok ? "VE" : "RO", 7.5, drag ? null : T0);
      G.h = [["r", e1[0], e1[1]], ["g", gx, gy]];
      /* ---- équation ---- */
      var s = mob ? 30 : 36, f3 = function(z){ return z < 0.0005 ? "0" : D.fx(z, 3); }, E, vq = {f: [[["*v*^{2}", "BL"]], "*R*·*g*"]}, tt = ["tan *θ*", "VE"];
      if (on && t < 3.2) E = [["*θ*", "VE"], " = ?"]; else if (on && t < 7) E = [{v: "P"}, " + ", {v: "N"}, " = ", {v: "0"}]; else if (on && t < 14) E = [{v: "P"}, " + ", {v: "N"}, " = ", {v: "F", c: "OR"}];
      else if (on && t < 18.8) E = [tt, " = ", vq, " = ", {f: [[["16,67^{2}", "BL"]], "80 × 9,81"]}, " ≈ ", "0,354"]; else if (on && t > 19.8 && t < 22.8) E = [tt, " < ", vq, " : ", [f3(tk), "VE"], " < ", [f3(ti), "BL"]]; else if (on) E = [tt, t < 22.8 ? "   " : " = ", vq];
      else E = [tt, ideal && st.th > 0 ? " ≈ " : tk < ti ? " < " : " > ", vq, " : ", [f3(tk), "VE"], ideal && st.th > 0 ? " ≈ " : tk < ti ? " < " : " > ", [f3(ti), "BL"]];
      M.eq(ctx, E, W / 2, 122, {s: s, mx: W - 32});
      M.leg(ctx, W, H - 17, [["*v* = " + nz(st.v, 0) + " km/h", "BL"], ["*θ* : pente", "VE"], [mob ? "*F* : vers le centre" : "*F* : force vers le centre", "OR"]], mob ? 13.8 : 15.5); V.end();
      var u = function(z){ return nz(z / g) + " m·g"; }, ca = on && t < 14; ro.set(0, ca ? "?" : vi + " km/h"); ro.set(1, ca ? "?" : vn + " km/h"); ro.set(2, ca ? "?" : vx ? vx + " km/h" : "aucune"); ro.set(3, u(r.N)); ro.set(4, u(Math.abs(r.f))); ro.set(5, u(r.fm));
      nt(on ? (t < 7 ? "Sur une route plate et verglacée, N et P se compensent : rien ne pousse la voiture vers le centre, elle continue tout droit." : t < 14 ? "Route inclinée : N penche. La somme de N et de P est une force horizontale, vers le centre du virage." : "Rayon 80 m, aucun frottement : 60 km/h = 16,67 m/s demande une pente de 19,5°. Plus vite, il faudrait une pente plus forte.") : ideal && st.th > 0 ? "v = √(R·g·tan θ) ≈ " + vi + " km/h : N et P suffisent, aucun frottement n'est nécessaire." : ok ? "Le frottement fait le complément : il faut " + u(Math.abs(r.f)) + " vers " + (r.f > 0 ? "l'extérieur" : "le centre") + ", et il peut aller jusqu'à μ·N = " + u(r.fm) + ". Sans frottement, il faudrait rouler à " + vi + " km/h." : r.trop ? "La force vers le centre est trop petite pour cette vitesse : la voiture s'écarte vers l'extérieur du virage." : "La pente est trop forte pour cette vitesse : la voiture glisse vers l'intérieur du virage.", on ? "" : ok ? "ok" : "warn"); }
    k.draw(function(){ if (!demo.on) lis(); render(); });
    k.loop(function(){ var dt = Math.min(0.1, tick()); T0 += dt; ph += dt * 1.25 * (st.v / 60) * Math.sqrt(80 / st.R); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var r = calc(st), L = (c.W < 420 ? 142 : 196) / (c.W < 420 ? 62 : 82) - 0.9; if (drag || !r.trop && !r.lent){ dv = 0; d *= Math.max(0, 1 - 3 * dt); } else { var ex = Math.max(0.5, Math.abs(r.f) - r.fm); dv += (r.trop ? 1 : -1) * ex * dt; d += dv * dt; if (Math.abs(d) > L + 1.2){ d = dv = 0; } } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c06-virage> */

/* <v8 p5-c06-rotor> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : la scène 3D du manège est gardée et agrandie ; démo en boucle (plancher ouvert, forces au ralenti, glissade), jauge de rotation que l'on glisse */
var H = 620, TAU = 2 * Math.PI, nz = function(v, d){ return D.nz(v, d == null ? 2 : d); }, M = D.M, NO = "#1f3a5f", OR = "#d9650f", VE = "#0f7a5c", RO = "#c8372d";
SFA.sim({
  id: "p5-c06-rotor", ch: "c06", tag: "Pour aller plus loin",
  titre: "Le manège Rotor : plaqué à la paroi, sans plancher",
  resume: "Le manège tourne, le plancher s'ouvre : au-dessus d'une certaine rotation, les passagers restent collés au mur.",
  but: "Touche le manège (ou le bouton) pour ouvrir le plancher : les passagers restent-ils collés au mur ? Glisse ensuite le curseur sous le manège pour ralentir la rotation et trouve la limite. Change le rayon et l'adhérence, et glisse la scène pour tourner autour.",
  aRetenir: "La paroi pousse la personne vers le centre avec N = m·ω²·R (c'est la force centripète). Le frottement statique vertical, f ≤ μ·N, doit équilibrer le poids : on ne glisse pas si μ·ω²·R ≥ g, c'est-à-dire ω ≥ √(g/(μ·R)).",
  piege: "La personne n'est pas « poussée contre le mur par la force centrifuge » : c'est le mur qui la pousse vers le centre. Ce qu'elle ressent comme une gravité vers l'extérieur est la réaction N de la paroi. Et la masse n'intervient pas dans la rotation minimale.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25.6, T0 = 0, G = {}, g = 9.81, DROP = 1.3, TOP = 2.25, BOT = -1.55, NP = 6, RPM = TAU / 60, cam = {yaw: 0, pitch: 0.44}, dr = null;
    var R = k.slider("Rayon du cylindre", 2, 5, 0.1, 3, "m", stop), tr = k.slider("Rotation", 5, 40, 1, 32, "tr/min", stop), mu = k.slider("Adhérence μ (vêtement/paroi)", 0.1, 0.8, 0.05, 0.4, "", stop), sp = k.seg("Temps", [[1, "Réel"], [0.2, "Ralenti ×5"]], 1, stop), fo = k.toggle("Forces sur le passager en jaune", true, stop);
    var bF = k.button("Ouvrir le plancher", function(){ stop(); plancher(); }, true), demo = D.demo(k, function(){ R.set(3); mu.set(0.4); cam.yaw = 0; cam.pitch = 0.44; drive(0); }), ro = k.readouts(["Vitesse angulaire", "Vitesse linéaire", "Accélération centripète", "Réaction / poids", "Frottement nécessaire / maximal", "Rotation minimale"]), nt = D.note(k);
    var st = {w: 32 * RPM, ang: 0, f: 0, fT: 0, h: 0, v: 0, sf: 1};
    function plancher(){ st.fT = st.fT < 0 ? 0 : -DROP; bF.textContent = st.fT < 0 ? "Remonter le plancher" : "Ouvrir le plancher"; }
    function stop(){ if (demo.on){ demo.stop(); tr.set(Math.round(st.w / RPM)); bF.textContent = st.fT < 0 ? "Remonter le plancher" : "Ouvrir le plancher"; } }
    /* un pas de calcul : rotation, plancher, glissade (glissement : même μ qu'à l'arrêt) */
    function pas(s, dt, wT, rr, m){ var dw = 1.4 * dt; s.w += D.clamp(wT - s.w, -dw, dw); s.ang += s.w * dt; var df = 1.0 * dt; s.f += D.clamp(s.fT - s.f, -df, df); var a = s.w * s.w * rr; if (s.h > s.f + 1e-6){ if (m * a >= g - 1e-9 && s.v === 0) s.v = 0; else { s.v = Math.min(0, s.v - (g - m * a) * dt); s.h += s.v * dt; } } if (s.h <= s.f){ s.h = s.f; s.v = 0; } }
    /* ---- démo calculée une fois, puis lue à l'instant t ---- */
    var TB = [], DT = 0.01; (function(){ var s = {w: 32 * RPM, ang: 0, f: 0, fT: 0, h: 0, v: 0}, i, n = Math.round(TF / DT), t, sf; for (i = 0; i <= n; i++){ t = i * DT; /* plancher ouvert à 3,3 s ; on passe de 32 à 25 tours entre 16 et 17,8 s : la glissade commence à 17,2 s, au ralenti ; à 20,4 s on accélère et le mur les retient, avant le plancher */
        sf = t < 6 ? 1 : t < 7 ? D.lerp(1, 0.06, t - 6) : t < 15.3 ? 0.06 : t < 16 ? D.lerp(0.06, 1, (t - 15.3) / 0.7) : t < 17.1 ? 1 : t < 17.4 ? D.lerp(1, 0.24, (t - 17.1) / 0.3) : t < 20.4 ? 0.24 : t < 20.8 ? D.lerp(0.24, 0.5, (t - 20.4) / 0.4) : t < 22.2 ? 0.5 : t < 22.8 ? D.lerp(0.5, 1, (t - 22.2) / 0.6) : 1; TB.push([s.ang, s.w, s.f, s.h, s.v, sf]); s.fT = t < 3.3 ? 0 : -DROP; var q = sf < 1 && t < 7 ? 1 : sf; pas(s, DT * q, (t < 16 ? 32 : t < 17.8 ? D.lerp(32, 25, (t - 16) / 1.8) : t < 20.4 ? 25 : 32) * RPM, 3, 0.4); }
      var a7 = TB[700][0], dec = 168 / 180 * Math.PI - 0.3 - a7, fin = TB[n][0], co = Math.round(fin / TAU) * TAU - fin; TB.forEach(function(z, i){ z[0] += dec + co * D.ease(D.u(i * DT, 16, TF)); }); })();
    function drive(t){ var z = TB[Math.min(TB.length - 1, Math.round(t / DT))]; st.ang = z[0]; st.w = z[1]; st.f = z[2]; st.h = z[3]; st.v = z[4]; st.sf = z[5]; st.fT = t < 3.3 ? 0 : -DROP; tr.set(Math.round(st.w / RPM)); }
    var TI = [[0, ["Manège sans plancher :", "tombe-t-on ?"]],
      [3.3, "On ouvre le plancher", ""],
      [5, [["Ils restent "], ["collés au mur", VE]], ["le mur les pousse : 3,4 fois leur poids"]],
      [11, [["Le frottement "], ["porte leur poids", VE]], ["il pourrait porter jusqu'à 1,37 fois ce poids"]],
      [15.5, "On ralentit le manège", ""],
      [17.2, [["Trop lent : "], ["ils glissent", RO]], ""],
      [20.4, [["Non, "], ["au-dessus de 27,3 tours/min", VE]], ["pour ce manège de 3 m de rayon"]]];
    /* petite pastille « glisse pour tourner », la même que sur les maquettes */
    function conseil(ctx, x, y, nu){ D.raw(ctx, function(){ ctx.save(); var t = "glisse pour tourner", w = D.tw(ctx, t, 12.5, 800) + 50, z = x - w / 2 + 17 + Math.sin(T0 * 2.2) * 3, cc = nu ? "#cfe0f6" : "#2c5d96"; ctx.globalAlpha *= 0.95; D.rr(ctx, x - w / 2, y - 12, w, 24, 12); ctx.fillStyle = nu ? "rgba(27,44,71,.92)" : "#ffffff"; ctx.fill(); D.T(ctx, t, x - w / 2 + 38, y + 0.5, {s: 12.5, w: 800, c: cc, a: "left"}); ctx.strokeStyle = cc; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.beginPath(); ctx.ellipse(z, y, 8, 3.6, 0, 0.5, 5.6); ctx.stroke(); D.arrow(ctx, z + 5.6, y - 2.6, z + 8, y + 2.6, cc, 1, 6); ctx.restore(); }); }
    function jauge(p){ var A = G.J; return !!A && p.y > A.y - 24 && p.y < A.y + 30 && p.x > A.x - 16 && p.x < A.x + A.w + 16; }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(type, q){ var p = V.pt(q), J = jauge(p), sc = p.y > 88 && p.y < 468; if (type === "move"){ c.cv.style.cursor = J ? "ew-resize" : sc ? "grab" : "default"; return; }
      if (type === "down"){ if (J){ stop(); dr = {j: 1}; } else if (sc) dr = {x: p.x, y: p.y, yaw: cam.yaw, pitch: cam.pitch, t: performance.now(), m: false}; }
      if (dr && dr.j && type !== "up") tr.set(D.clamp(Math.round(5 + (p.x - G.J.x) / G.J.w * 35), 5, 40));
      if (dr && !dr.j && type === "drag"){ if (Math.hypot(p.x - dr.x, p.y - dr.y) > 5) dr.m = true; if (dr.m){ cam.yaw = dr.yaw - (p.x - dr.x) * 0.008; cam.pitch = D.clamp(dr.pitch + (p.y - dr.y) * 0.006, 0.14, 1.1); cam.fait = true; } }
      if (type === "up"){ if (dr && !dr.j && !dr.m && performance.now() - dr.t < 400){ stop(); plancher(); } dr = null; } render(); });
    /* vêtements gris et bleus ; une seule couleur vive, sur le passager qui porte les flèches */
    var COL = ["#f4c542", "#5f7fa6", "#8492a5", "#46658c", "#97a4b4", "#6b7f99"], PANTS = ["#2c3a4e", "#36445a", "#414d5f", "#2c3a4e", "#333f52", "#3d4a5e"], HAIR = ["#3a2a1e", "#1f1a17", "#4a3728", "#2b2118", "#33261c", "#3a2a1e"];
    /* ---- scène 3D (moteur P5d du cours) : rend la position à l'écran des flèches ---- */
    function manege(ctx, W, y0, y1, Rv, n, flech){ var i, Rr = Math.max(Rv, 2.6), dist = 3.3 * Rr + 5, hs = (TOP - BOT + 0.35) * Math.cos(cam.pitch) + 2 * Rr * 1.12 * Math.sin(cam.pitch), px = Math.min((W - 14) / (2 * Rr * 1.13), (y1 - y0) / hs), o = {yaw: cam.yaw, pitch: cam.pitch, dist: dist, target: [0, (TOP + BOT) / 2 + 0.05, 0], focal: px * dist, cx: W / 2, cy: (y0 + y1) / 2 + 4}, L, fy = st.f, SK = BOT + 0.14;
      function cer(a, r, y){ return [r * Math.cos(a), y, r * Math.sin(a)]; }
      L = P5d.scene(c, o); L.disc([0.25, BOT, 0.2], Rv * 1.17 + 0.25, 44, n ? "#0a1526" : "#c3ccd8", {flat: true, alpha: 0.55}); L.disc([0, BOT + 0.002, 0], Rv * 1.10 + 0.1, 44, n ? "#2a3a52" : "#aeb9c7", {flat: true}); L.draw();
      L = P5d.scene(c, o); L.disc([0, BOT + 0.05, 0], Rv, 32, "#2b3445", {flat: true}); L.wall([0, 0, 0], Rv, BOT + 0.05, fy - 0.05, 36, function(j){ return j % 2 ? "#566173" : "#5f6b7e"; }, {cull: true, rot: st.ang}); L.draw();
      L = P5d.scene(c, o); for (i = 0; i < 24; i++) L.poly([[0, fy, 0], cer(st.ang + i / 24 * TAU, Rv * 0.985, fy), cer(st.ang + (i + 1) / 24 * TAU, Rv * 0.985, fy)], i % 2 ? "#8b9bb3" : "#a9b7ca", {flat: true}); L.disc([0, fy + 0.005, 0], 0.35, 18, "#5d6878", {flat: true});
      for (i = 0; i < NP; i++){ var gp = st.h - fy; L.shadow(cer(st.ang + i * TAU / NP + 0.3, Rv - 0.35, fy + 0.01), 0.3 + gp * 0.12, 0.3 + gp * 0.12, Math.max(0.06, 0.26 - gp * 0.1)); } L.draw();
      L = P5d.scene(c, o); if (fy < -0.02) L.wall([0, 0, 0], Rv, fy, 0, 36, function(j){ return j % 2 ? "#76828f" : "#6a7585"; }, {cull: true, rot: st.ang}); L.wall([0, 0, 0], Rv, Math.max(fy, 0), TOP, 36, function(j){ return (Math.floor(j / 2) % 2) ? "#f5ead6" : "#d2503f"; }, {cull: true, rot: st.ang}); for (i = 0; i < 36; i++) L.tube(cer(i / 36 * TAU, Rv * 0.995, 0), cer((i + 1) / 36 * TAU, Rv * 0.995, 0), 0.05, "#e8c35a", {butt: true, plain: true}); L.draw();
      var sc = P5d.scene(c, o), phi0 = st.ang + 0.3;
      for (i = 0; i < NP; i++){ var phi = phi0 + i * TAU / NP, po = cer(phi, Rv - 0.2, st.h), face = Math.atan2(-Math.cos(phi), -Math.sin(phi)), sol = st.h <= st.f + 1e-4, gl = st.v < -0.01;
        var pose = sol ? {haL: [-0.19, 0.5, -0.04], haR: [0.19, 0.5, -0.04], elL: [-0.17, 0.64, -0.05], elR: [0.17, 0.64, -0.05]} : gl ? {elL: [-0.24, 0.9, -0.08], elR: [0.24, 0.9, -0.08], haL: [-0.3, 1.04, -0.1], haR: [0.3, 1.04, -0.1], footL: [-0.11, 0, 0.04], footR: [0.11, 0, 0.04]} : {elL: [-0.26, 0.76, -0.1], elR: [0.26, 0.76, -0.1], haL: [-0.36, 0.84, -0.12], haR: [0.36, 0.84, -0.12], footL: [-0.1, 0, -0.02], footR: [0.1, 0, -0.02], kneeL: [-0.08, 0.27, 0.01], kneeR: [0.08, 0.27, 0.01]};
        P5d.person(sc, {at: po, face: face, h: 1.68, lean: -0.04, shirt: COL[i], pants: PANTS[i], hair: HAIR[i], pose: pose, shadow: false}); }
      for (i = 0; i < 36; i++){ var b0 = st.ang + i / 36 * TAU, b1 = st.ang + (i + 1) / 36 * TAU, p0 = cer(b0, Rv, 0), p1 = cer(b1, Rv, 0); sc.poly([[p1[0], SK, p1[2]], [p0[0], SK, p0[2]], [p0[0], TOP, p0[2]], [p1[0], TOP, p1[2]]], "#8fb3dd", {cull: true, alpha: 0.13, stroke: i % 3 ? null : "rgba(70,95,130,.28)", lw: 1}); sc.poly([[p1[0], BOT, p1[2]], [p0[0], BOT, p0[2]], [p0[0], SK, p0[2]], [p1[0], SK, p1[2]]], i % 2 ? "#a93a2f" : "#b8463a", {cull: true}); sc.tube([p0[0], TOP, p0[2]], [p1[0], TOP, p1[2]], 0.12, "#4b5563", {butt: true, plain: true}); sc.tube([p0[0], SK, p0[2]], [p1[0], SK, p1[2]], 0.07, "#e8c35a", {butt: true, plain: true}); }
      sc.draw(); var C0 = sc.cam, ux = [-Math.cos(phi0), 0, -Math.sin(phi0)], q = cer(phi0, Rv - 0.2, st.h + 1.0), E = function(z){ var w = C0.p(z); return [w.x, w.y]; }, K = 0.78, aC = st.w * st.w * Rv / g, Ln = Math.min(Rv * 0.9, aC * K), mv = D.clamp(st.h <= st.f + 1e-4 ? 1 : mu.value * aC, 0, 1);
      var qb = cer(phi0, Rv - 0.03, st.h + 1.0); return {c: E(q), cf: E(qb), N: E([q[0] + ux[0] * Ln, q[1], q[2] + ux[2] * Ln]), P: E([q[0], q[1] - K, q[2]]), f: E([qb[0], qb[1] + K * mv, qb[2]]), tete: E(cer(phi0, Rv - 0.2, st.h + 1.9)), sol: st.h <= st.f + 1e-4, axe: [W / 2, Math.max(y0 + 2, Math.min(C0.p(cer(Math.atan2(-Math.cos(cam.yaw), -Math.sin(cam.yaw)), Rv, TOP)).y - 15, 400))], px: px, r1: 62, r2: 8}; }
    function fleche(ctx, a, b, col, w){ D.raw(ctx, function(){ D.arrow(ctx, a[0], a[1], b[0], b[1], "#ffffff", w + 3.5, 14 + w); var L = Math.hypot(b[0] - a[0], b[1] - a[1]); D.arrow(ctx, a[0], a[1], b[0], b[1], col, w, Math.min(L * 0.6, 8 + w * 1.6)); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, n = D.dk(ctx), Rv = +R.value, m = +mu.value, wr = st.w / RPM, trn = on ? wr : +tr.value, w = on ? st.w : trn * RPM, a = w * w * Rv, N = a / g, wm = Math.sqrt(g / (m * Rv)), tm = wm / RPM, tient = m * a >= g - 1e-9, ouv = st.f < -0.05, sol = st.h <= st.f + 1e-4, al = function(a0, a1, z0, z1){ return Math.min(D.u(t, a0, a1), 1 - D.u(t, z0, z1)); }, tx = nz(tm, 1);
      if (on && !h[0]){ var sz = mob ? 27 : 30; D.card(ctx, 10, 10, W - 20, 72); while (Math.max(D.tw(ctx, h[1][0], sz, 800), D.tw(ctx, h[1][1], sz, 800)) > W - 48) sz -= 0.5; D.T(ctx, h[1][0], 24, 31, {s: sz, w: 800, a: "left"}); D.T(ctx, h[1][1], 24, 63, {s: sz, w: 800, a: "left"}); } else if (on && !h[2]){ var tt = typeof h[1] === "string" ? [[h[1]]] : h[1], sy = mob ? 25 : 29; D.card(ctx, 10, 10, W - 20, 72); while (D.segW(ctx, tt, sy) > W - 48) sy -= 0.5; ctx.save(); ctx.globalAlpha *= 0.4 + 0.6 * D.u(t, h[0], h[0] + 0.25); D.seg(ctx, tt, 24, 47, sy, "left"); ctx.restore(); } else if (on) D.head(ctx, W, h[1], h[2], null, 0.4 + 0.6 * D.u(t, h[0], h[0] + 0.25)); else if (!ouv) D.head(ctx, W, nz(trn, 0) + " tours par minute", ["le plancher est en place : ouvre-le, que se passe-t-il ?", "ouvre le plancher : que se passe-t-il ?"]); else if (!sol && st.v === 0) D.head(ctx, W, [["Ils restent "], ["collés au mur", VE]], ["le frottement pourrait porter " + nz(m * N) + " fois leur poids"]); else if (sol && tient) D.head(ctx, W, "Ils sont sur le plancher", ["assez vite maintenant : remonte le plancher, puis rouvre-le", "remonte le plancher, puis rouvre-le"]); else D.head(ctx, W, sol ? [["Ils sont "], ["retombés sur le plancher", RO]] : [["Trop lent : "], ["ils glissent", RO]], tm > 40 ? ["il faudrait au moins " + tx + " tours par minute"] : ["il faut au moins " + tx + " tours par minute"]);
      var F; D.raw(ctx, function(){ F = manege(ctx, W, mob ? 104 : 100, 444, Rv, n); });
      /* sens de rotation, au-dessus du manège */
      var A = F.axe, e = D.mix("#6236c4", "#b9a4f2", n ? 1 : 0), i, L = []; for (i = 0; i <= 24; i++){ var z = 0.5 + i / 24 * 4.3; L.push([A[0] + F.r1 * Math.cos(z), A[1] + F.r2 * Math.sin(z)]); } D.raw(ctx, function(){ D.line(ctx, L, e, 3.4); D.arrow(ctx, L[22][0], L[22][1], L[24][0], L[24][1], e, 3.4, 12); });
      /* forces sur le passager en jaune */
      var fo1 = on ? al(6.9, 7.3, 15.2, 15.5) : fo.value ? 1 : 0, fo2 = on ? al(11.2, 11.6, 15.2, 15.5) : fo1; var cote = F.N[0] < F.c[0] ? 1 : -1; function nom(s, x, y, col){ var mot = s.length > 1, lw = (mot ? D.tw(ctx, s, 15, 800) : M.w(ctx, "*" + s + "*", 20)) + 13; x = D.clamp(x, 14 + lw / 2, W - 14 - lw / 2); D.raw(ctx, function(){ D.rr(ctx, x - lw / 2, y - 14, lw, 28, 8); ctx.fillStyle = n ? "rgba(14,26,46,.9)" : "rgba(255,255,255,.94)"; ctx.fill(); }); if (mot) D.T(ctx, s, x, y, {s: 15, w: 800, c: col}); else M.nomvec(ctx, s, "", x, y + 2, 20, col, "center"); }
      if (fo2 > 0){ ctx.save(); ctx.globalAlpha = fo2; fleche(ctx, F.c, F.P, n ? "#9db7d3" : NO, 4.5); nom("P", F.P[0] + cote * 26, F.P[1] - 2, NO); if (Math.hypot(F.f[0] - F.cf[0], F.f[1] - F.cf[1]) > 6){ fleche(ctx, F.cf, F.f, n ? "#5fd39a" : VE, 4.5); nom(F.sol && !on ? "sol" : "f", F.f[0] + cote * (F.sol && !on ? 30 : 22), F.f[1] + 4, VE); } ctx.restore(); }
      if (fo1 > 0){ ctx.save(); ctx.globalAlpha = fo1; fleche(ctx, F.c, F.N, n ? "#ffa25c" : OR, 5.5); nom("N", F.N[0] - cote * 24, F.N[1], OR); ctx.restore(); }
      if (on && (t > 6.6 && t < 15.6 || t > 17.3 && t < 22.5)) D.tag(ctx, "ralenti", W - 18, 104, {a: "right", s: 14, c: D.MUT}); if (!SFA.studio && !cam.fait) conseil(ctx, 102, 459, n);
      /* ---- carte : poids et frottement possible, puis jauge de rotation ---- */
      var x0 = 12, y0 = 476, w0 = W - 24, xb = x0 + (mob ? 126 : 156), vis = !on || t > 11.2, mn = m * N, mx = Math.max(1.75, mn * 1.05), bw = x0 + w0 - 14 - xb, yb = y0 + 12, su = on ? D.u(t, 20.4, 21) : 1; D.card(ctx, x0, y0, w0, 134);
      function barre(y, lab, v, col, txt){ D.T(ctx, lab, x0 + 14, y + 8, {s: 14, w: 700, c: D.INK, a: "left"}); D.raw(ctx, function(){ D.rr(ctx, xb, y, bw, 16, 5); ctx.fillStyle = n ? "#22324c" : "#edf1f6"; ctx.fill(); if (v > 0){ D.rr(ctx, xb, y, Math.max(5, bw * v / mx), 16, 5); ctx.fillStyle = col; ctx.fill(); } }); var q = xb + bw * v / mx, l = D.tw(ctx, txt, 14, 800); if (v <= 0) D.T(ctx, txt, xb + 12, y + 8.5, {s: 14, w: 800, c: D.MUT, a: "left"}); else if (bw * v / mx > l + 14) D.raw(ctx, function(){ D.T(ctx, txt, xb + 8 + (v > 1 && bw / mx < l + 12 ? bw / mx : 0), y + 8.5, {s: 14, w: 800, c: "#ffffff", a: "left"}); }); else D.T(ctx, txt, Math.max(q, xb + bw / mx) + 7, y + 8.5, {s: 14, w: 800, c: D.INK, a: "left"}); }
      barre(yb, "poids", 1, n ? "#4f7fb5" : NO, "1"); barre(yb + 23, mob ? "frottement max" : "frottement maximal", vis ? mn : 0, tient ? "#12815f" : "#cf4332", vis ? nz(mn) + (mob ? " fois" : " fois le poids") : "?"); D.line(ctx, [[xb + bw / mx, yb - 3], [xb + bw / mx, yb + 42]], D.INK, 1.5, [4, 3]);
      var J = G.J = {x: x0 + 20, y: y0 + 92, w: w0 - 40}, X = function(v){ return J.x + (D.clamp(v, 5, 40) - 5) / 35 * J.w; }, xs = X(tm); D.raw(ctx, function(){ D.rr(ctx, J.x, J.y - 6, J.w, 12, 6); ctx.fillStyle = n ? "#31496d" : "#d9e0e9"; ctx.fill(); if (su > 0){ ctx.save(); ctx.globalAlpha *= su; D.rr(ctx, J.x, J.y - 6, J.w, 12, 6); ctx.clip(); ctx.fillStyle = n ? "#8a4038" : "#f0b5ac"; ctx.fillRect(J.x, J.y - 6, xs - J.x, 12); ctx.fillStyle = n ? "#1f7a5c" : "#8fd1b6"; ctx.fillRect(xs, J.y - 6, J.x + J.w - xs, 12); ctx.restore(); } });
      D.T(ctx, "rotation : " + nz(trn, 0) + " tr/min", J.x - 6, J.y + 26, {s: 14, w: 800, c: D.BLUE, a: "left"}); if (su > 0.5){ if (tm <= 40) D.line(ctx, [[xs, J.y - 9], [xs, J.y + 9]], D.INK, 2); D.T(ctx, "minimum : " + tx, J.x + J.w + 6, J.y + 26, {s: 14, w: 800, c: VE, a: "right"}); }
      if (!on) D.appel(ctx, X(trn), J.y, 10, "#1a5fa8", T0); D.dot(ctx, X(trn), J.y, D.BLUE, 9); V.end();
      var q1 = on && t < 7, q2 = on && t < 11.2, q3 = on && t < 20.4; ro.set(0, nz(w) + " rad/s"); ro.set(1, nz(w * Rv, 1) + " m/s"); ro.set(2, nz(a, 1) + " m/s²"); ro.set(3, q1 ? "?" : nz(N)); ro.set(4, q2 ? "?" : nz(g / (m * a) * 100, 0) + " %"); ro.set(5, q3 ? "?" : tx + " tr/min");
      nt(on ? (t < 11 ? "Le mur courbe pousse chaque passager vers le centre : c'est cette force (le vecteur N) qui le fait tourner." : t < 15.5 ? "Le frottement (vecteur f) est dirigé vers le haut et équilibre le poids (vecteur P). Il peut valoir jusqu'à μ·N = 0,4 × 3,43 ≈ 1,37 fois le poids." : t < 20.4 ? "N dépend du carré de la rotation : en ralentissant, le frottement maximal passe sous le poids." : "ω minimale = √(g/(μ·R)) = √(9,81/(0,4 × 3)) ≈ 2,86 rad/s, soit 27,3 tours par minute. La masse n'intervient pas.") : tient ? "μ·N = " + nz(m * N) + " fois le poids : le frottement peut porter le passager (il en utilise " + nz(g / (m * a) * 100, 0) + " %). ω minimale = √(g/(μ·R)) ≈ " + nz(wm) + " rad/s, soit " + tx + " tr/min." : "μ·N = " + nz(m * N) + " fois le poids : c'est trop peu. " + (tm > 40 ? "Même à 40 tr/min, ils glisseraient : il faudrait " + tx + " tr/min." : "Il faut au moins " + tx + " tr/min."), on ? "" : tient ? "ok" : "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(), i; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else for (i = 0; i < 4; i++) pas(st, dt * sp.value / 4, tr.value * RPM, +R.value, +mu.value); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c06-rotor> */
