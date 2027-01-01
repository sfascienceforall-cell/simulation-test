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
/* Chapitre 7 · Gravitation universelle et mouvement des astres */
(function(){
var G = 6.674e-11, MT = 5.972e24, RT = 6.371e6, ML = 7.348e22, DL = 3.844e8, GMT = G * MT;
/* <v8 p5-c07-terre-lune> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la Terre et la Lune vues du dessus du pôle Nord, deux flèches égales, F = G·m₁·m₂/r² et sa courbe */
var M = D.M, H = 620, GG = 6.674e-11, MT = 5.972e24, ML = 7.348e22, R0 = 384;
/* contours très simplifiés (longitude, latitude) de l'hémisphère Nord, pour la vue polaire */
var TERRES = [
  [[-17,15],[-16,21],[-10,29],[-6,35],[10,37],[20,32],[32,31],[35,28],[43,12],[51,11],[47,2],[40,0],[10,0],[9,4],[-4,5],[-8,4],[-13,9]],
  [[-9,37],[-9,43],[-1,44],[-4,48],[4,52],[9,54],[11,57],[7,58],[5,61],[14,68],[25,71],[40,67],[55,69],[70,72],[80,73],[105,77],[130,72],[160,70],[180,67],[178,63],[163,60],[157,52],[155,58],[142,59],[137,54],[140,47],[130,42],[129,35],[126,37],[121,39],[122,31],[115,23],[108,20],[109,12],[105,9],[100,13],[103,2],[98,9],[94,17],[89,22],[80,15],[78,8],[73,17],[67,25],[57,26],[50,30],[56,24],[59,22],[52,15],[44,13],[39,21],[34,28],[36,36],[27,37],[23,37],[20,41],[13,45],[18,40],[16,38],[9,44],[3,42],[-2,37]],
  [[-168,66],[-156,71],[-125,70],[-95,69],[-82,67],[-94,60],[-82,54],[-79,62],[-65,59],[-56,52],[-66,45],[-70,42],[-75,36],[-81,31],[-80,25],[-84,30],[-97,27],[-97,20],[-90,21],[-87,16],[-83,10],[-78,8],[-84,9],[-95,16],[-106,22],[-113,30],[-118,34],[-124,42],[-124,48],[-135,58],[-150,60],[-163,55],[-158,59]],
  [[-78,8],[-72,12],[-62,10],[-51,4],[-50,0],[-80,0]], [[-45,60],[-22,70],[-20,80],[-60,82],[-70,77],[-54,70]], [[-5,50],[1,51],[-2,57],[-5,58]], [[140,36],[142,41],[145,44],[141,45],[139,38],[132,34]], [[-22,64],[-14,65],[-18,66]]];
SFA.sim({
  id: "p5-c07-terre-lune", ch: "c07", tag: "Classique",
  titre: "Terre et Lune : la loi de gravitation universelle",
  resume: "Deux astres, deux flèches égales : double la distance, la force est divisée par 4 ; double une masse, elle double.",
  but: "Tire la Lune, ou le point de la courbe : que devient la force quand la distance double ? Change ensuite une masse. Les deux flèches restent-elles égales ?",
  aRetenir: "F = G·m₁·m₂/r². Doubler la distance divise la force par 4 ; doubler une masse double la force. Les deux astres exercent l'un sur l'autre des forces de même valeur (principe des actions réciproques), mais le plus léger accélère le plus.",
  piege: "La force sur la Lune n'est pas plus grande que la force sur la Terre : elles sont égales. C'est l'accélération (a = F/m) qui est plus grande pour la Lune. Et la loi est en 1/r², pas en 1/r.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 21.8, tour = 0, T0 = 0, P = {}, drag = null, v = {r: R0, a: 1, b: 1}, an = 0;
    var d = k.slider("Distance r entre les centres", 50, 800, 1, 384, "·10³ km", stop), fT = k.slider("Masse de la Terre m₁ (1 = vraie masse)", 0.5, 5, 0.1, 1, "", stop), fL = k.slider("Masse de la Lune m₂ (1 = vraie masse)", 0.1, 10, 0.1, 1, "", stop);
    k.button("Distance réelle (384 000 km)", function(){ stop(); d.set(384); lire(); }); k.button("Doubler la distance", function(){ stop(); d.set(Math.min(800, d.value * 2)); lire(); });
    var demo = D.demo(k, function(){ tour = 0; drive(0); }), ro = k.readouts(["Force F (sur chaque astre)", "Accélération de la Lune", "Accélération de la Terre", "Période de révolution", "Vitesse de la Lune"]), nt = D.note(k);
    function lire(){ v = {r: +d.value, a: +fT.value, b: +fL.value}; }
    function stop(){ if (demo.on){ an = ang(demo.t); } demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* au deuxième tour, la Lune revient à 384 000 km sous la question */
    function etat(t, q){ return {r: va(t, q ? [[0.3, 768], [1.9, 384]] : [[8.6, 384], [10.4, 768]]), a: 1, b: 1}; }
    /* angle de la Lune sur son orbite : 1 s à l'écran = 2,4 h ; plus loin, elle tourne moins vite (période en r^1,5) */
    var AN = (function(){ var L = [0], i, a = 0; for (i = 1; i <= 280; i++){ var r = etat(i / 10).r; a += 0.1 * 1.318 * Math.pow(384 / r, 1.5); L.push(a); } return L; })();
    function ang0(t){ var i = Math.min(278, Math.floor(t * 10)), f = t * 10 - i; return (-12 + D.lerp(AN[i], AN[i + 1], D.clamp(f, 0, 1))) * Math.PI / 180; }
    function ang(t){ return tour && t < 1.9 ? D.lerp(ang0(TF), ang0(t), D.ease(D.u(t, 0.3, 1.9))) : ang0(t); }
    function drive(t){ v = etat(t, tour && t < 1.9); d.set(Math.round(v.r)); fT.set(1); fL.set(1); an = ang(t); }
    var QU = ["Terre ou Lune :", "qui attire le plus ?"], TI = [[0, ""],
      [3.6, [["Deux forces égales : "], ["1,99·10^{20} N", "OR"]], ["autant sur la Terre que sur la Lune"]],
      [8.6, "On double la distance"],
      [10.4, [["Distance × 2", "VE"], [" : "], ["force ÷ 4", "OR"]], ["dans la formule, *r* est au carré"]],
      [15.6, [["Aucune : "], ["deux forces égales", "OR"]], ["mais la Lune, 81 fois plus légère, accélère 81 fois plus", "la Lune, 81 fois plus légère, accélère 81 fois plus"]]];
    /* la question : en grand, sur une ligne si elle tient, sinon sur deux */
    function quest(ctx, W, al){ var s = W < 420 ? 27 : 30, u = QU.join(" "); ctx.save(); ctx.globalAlpha *= al; if (M.w(ctx, u, s - 1, "b") <= W - 40) M.T(ctx, u, 20, 40, {s: s - 1, st: "b"}); else QU.forEach(function(q, i){ M.T(ctx, q, 20, 30 + i * 34, {s: s, st: "b"}); }); ctx.restore(); }
    function sci(x, n){ var e = Math.floor(Math.log10(x) + 1e-12), m = x / Math.pow(10, e); if (+m.toFixed(n) >= 10){ m /= 10; e++; } return D.fx(m, n) + "·10^{" + (e < 0 ? "−" + -e : e) + "}"; }
    /* force : toujours en 10²⁰ N entre 0,1 et 999, sinon puissance de dix */
    function fN(F){ var q = F / 1e20; return q >= 0.1 && q < 1000 ? D.fx(q, q >= 100 ? 0 : q >= 10 ? 1 : q >= 0.9995 ? 2 : 3) + "·10^{20}" : sci(F, 2); }
    c.pointer(function(type, q){ var p = V.pt(q), A = P.A, h = null; if (!A) return; if (Math.hypot(p.x - P.mx, p.y - P.my) < P.rl + 16) h = "lune"; else if (p.x > A.L - 10 && p.x < A.R + 14 && p.y > A.T - 14 && p.y < A.B + 20) h = "courbe";
      if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; } if (type === "down"){ drag = h; P.dx = p.x - P.mx; if (h) stop(); }
      if (drag && (type === "drag" || type === "down")){ if (drag === "courbe") d.set(D.clamp(Math.round(A.ix(p.x)), 50, 800)); else if (type === "drag"){ var xl = p.x - P.dx, rr = 2 * (xl - P.W / 2) + P.rl - P.rt; if (P.W / 2 - (rr + P.rl - P.rt) / 2 < 14 + P.rt) rr = xl - 14 - P.rt; d.set(D.clamp(Math.round(rr / P.ech), 50, 800)); } lire(); } if (type === "up") drag = null; });
    /* ---- astres au trait ---- */
    function terre(ctx, x, y, R, rot){ M.cercle(ctx, x, y, R, "BL", 2, M.pale(ctx, "BL", 0.86)); D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.arc(x, y, R - 1, 0, 6.2832); ctx.clip(); ctx.translate(x, y); ctx.fillStyle = M.pale(ctx, "VE", 0.55).slice(1); ctx.strokeStyle = M.col(ctx, "VE"); ctx.lineWidth = Math.max(0.7, R / 70); ctx.lineJoin = "round";
        TERRES.forEach(function(L){ ctx.beginPath(); L.forEach(function(p, i){ var q = L[(i + 1) % L.length], n = Math.ceil(Math.max(1, Math.abs(q[0] - p[0]) / 8)), j; for (j = 0; j < n; j++){ var lo = (p[0] + (q[0] - p[0]) * j / n) * Math.PI / 180 + rot, la = Math.cos((p[1] + (q[1] - p[1]) * j / n) * Math.PI / 180) * R; ctx[i + j ? "lineTo" : "moveTo"](Math.cos(lo) * la, -Math.sin(lo) * la); } }); ctx.closePath(); ctx.fill(); ctx.stroke(); });
        ctx.strokeStyle = M.col(ctx, "BL"); ctx.globalAlpha *= 0.28; ctx.lineWidth = 0.8; [30, 60].forEach(function(l){ ctx.beginPath(); ctx.arc(0, 0, R * Math.cos(l * Math.PI / 180), 0, 6.2832); ctx.stroke(); }); for (var i = 0; i < 12; i++){ ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(rot + i * Math.PI / 6) * R, -Math.sin(rot + i * Math.PI / 6) * R); ctx.stroke(); } ctx.restore(); }); }
    function lune(ctx, x, y, R, rot){ M.cercle(ctx, x, y, R, "EN", 1.8, M.pale(ctx, "GR", 0.78)); [[0.35, 0.3, 0.24], [-0.4, 0.1, 0.17], [0.05, -0.5, 0.2], [-0.15, 0.55, 0.13], [0.55, -0.3, 0.12], [-0.5, -0.42, 0.11]].forEach(function(q){ var a = Math.cos(rot), b = Math.sin(rot); M.cercle(ctx, x + (q[0] * a - q[1] * b) * R, y - (q[0] * b + q[1] * a) * R, q[2] * R, "GR", 1, M.pale(ctx, "GR", 0.6)); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, m1 = MT * v.a, m2 = ML * v.b, r = v.r * 1e6, F = GG * m1 * m2 / (r * r), F20 = F / 1e20, aL = F / m2, aT = F / m1, T = 2 * Math.PI * Math.sqrt(r * r * r / (GG * (m1 + m2))), vL = 2 * Math.PI * r * m1 / (m1 + m2) / T, cache = on && t < 3.6;
      M.page(ctx, W, H); if (cache) quest(ctx, W, D.u(t, 0, 0.3)); else if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["Même force sur les deux : "], [fN(F) + " N", "OR"]], [D.nz(r / 1e6, 0) + " 000 km entre les centres ; en vrai, 1,99·10^{20} N", D.nz(r / 1e6, 0) + " 000 km entre les centres"]);
      M.eq(ctx, [["*F*", "OR"], " = ", {f: [["*G* ", ["*m*_{1}", "BL"], " ", ["*m*_{2}", "BL"]], [["*r*^{2}", "VE"]]]}, cache ? " = " : " ≈ ", cache ? ["?", "OR"] : [fN(F) + " N", "OR"]], W / 2, 122, {s: mob ? 33 : 37, mx: W - 30});
      /* géométrie : rayons des astres agrandis, distances à l'échelle entre elles */
      var RTm = mob ? W * 0.143 : Math.min(84, W * 0.157), e0 = (W - 30 - RTm * 1.3) / 800, rp = v.r * e0, RT = RTm * Math.pow(D.clamp(v.a, 0.5, 1.4), 1 / 3), RL = RTm * 0.273 * Math.pow(v.b, 1 / 3), kk = Math.min(1, rp * 0.86 / (RT + RL)), cy = 303; RT *= kk; RL = Math.max(3.5, RL * kk);
      var ca = Math.cos(an), sa = Math.sin(an), ex = D.clamp(W / 2 - (rp * ca + RL - RT) / 2, 14 + RT, W), ey = cy + rp * sa * 0.5, mx = ex + rp * ca, my = ey - rp * sa; P.ex = ex; P.ey = ey; P.mx = mx; P.my = my; P.rl = RL; P.rt = RT; P.W = W; P.ech = e0;
      /* orbite, puis astres */
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(0, 190, W, 224); ctx.clip(); ctx.strokeStyle = M.col(ctx, "CL"); ctx.lineWidth = 1.4; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(ex, ey, rp, -0.62, 0.62); ctx.stroke(); ctx.restore(); });
      terre(ctx, ex, ey, RT, T0 * 0.6283); lune(ctx, mx, my, RL, an);
      /* cote de la distance, sous les astres */
      var of = RT + (mob ? 20 : 22), ox = sa * of, oy = ca * of; M.line(ctx, [[ex, ey], [ex + ox * 1.06, ey + oy * 1.06]], "VE", 1, [3, 4]); M.line(ctx, [[mx, my], [mx + ox * 1.06, my + oy * 1.06]], "VE", 1, [3, 4]);
      if (rp > 150) M.cote(ctx, ex + ox, ey + oy, mx + ox, my + oy, "*r* = " + D.fx(Math.round(v.r), 0) + " 000 km", "VE", mob ? 15 : 17); else { M.fl(ctx, (ex + mx) / 2 + ox, (ey + my) / 2 + oy, ex + ox, ey + oy, "VE", 1.2, 7); M.fl(ctx, (ex + mx) / 2 + ox, (ey + my) / 2 + oy, mx + ox, my + oy, "VE", 1.2, 7); M.T(ctx, "*r* = " + D.fx(Math.round(v.r), 0) + " 000 km", (ex + mx) / 2 + ox, (ey + my) / 2 + oy + 17, {s: mob ? 15 : 17, c: "VE", a: "center"}); }
      var ec = Math.max(0, (88 - (mx - ex)) / 2), el = Math.max(ec, ex + RT + 42 - mx);
      function nomF(x, y, i){ M.nomvec(ctx, "F", i, D.clamp(x, 52, W - 52), y, mob ? 18 : 19, "OR", "center"); }
      /* flèches : même échelle pour les deux, écrite à côté */
      var u = 1, px = 0.465 * 384 * e0 / 1.981, lim = 0.475 * rp; if (!on && (F20 * px > lim || F20 * px < 0.22 * lim)) u = D.nice(F20 * px / lim); var L = F20 * px / u, part = on && tour ? 1 - D.u(t, 0, 0.3) : 0, ap = on ? Math.max(part, D.ease(D.u(t, 3.6, 4.4))) : 1, bat = on && t > 15.6 ? Math.pow(Math.sin((t - 15.6) * 2.4), 2) * (1 - D.u(t, TF - 0.6, TF)) : 0;
      if (ap > 0){ var ll = L * ap, wv = 3.2 + 1.5 * bat; M.fl(ctx, ex, ey, ex + ca * ll, ey - sa * ll, "OR", wv, Math.min(13, 5 + ll * 0.45)); M.fl(ctx, mx, my, mx - ca * ll, my + sa * ll, "OR", wv, Math.min(13, 5 + ll * 0.45)); M.pt(ctx, ex, ey, "OR", 3 + bat); M.pt(ctx, mx, my, "OR", 3 + bat); ctx.save(); ctx.globalAlpha *= D.u(ap, 0.6, 1); var s = mob ? 17 : 19; nomF(ex - ec, ey - RT - 17, "Lune/Terre"); nomF(mx + el, my - RL - 17, "Terre/Lune"); ctx.restore(); }
      M.T(ctx, "Terre", ex - ec, ey - RT - (ap > 0 ? 42 : 17), {s: mob ? 16 : 18, a: "center"}); M.T(ctx, "Lune", Math.min(mx + el, W - 32), my - RL - (ap > 0 ? 42 : 17), {s: mob ? 16 : 18, a: "center"});
      /* échelle des flèches */
      if (ap > 0){ M.fl(ctx, 20, 434, 20 + px, 434, "OR", 2, 8); M.T(ctx, D.nz(u, 4) + "·10^{20} N", 20 + px + 9, 434, {s: 14, c: "OR"}); }
      M.T(ctx, "astres agrandis, vus du pôle Nord", W - 16, 434, {s: 13.5, c: "GR", a: "right", st: "i"});
      /* courbe F(r) */
      var F0 = GG * m1 * m2 / 1e20, f = function(x){ return F0 / (x * x * 1e12); }, y1 = 4.5, f0 = f(384); if (!on && (f0 > 4.3 || f0 < 0.9)) y1 = D.nice(f0 * 1.9); var st = y1 === 4.5 ? 1 : y1 / 5, yt = [], i; for (i = 1; i * st <= y1 * 0.98; i++) yt.push([i * st, D.nz(i * st, 3)]);
      var A = P.A = M.axes(ctx, {L: mob ? 46 : 56, R: W - 30, T: 464, B: H - 66, x0: 0, x1: 800, y0: 0, y1: y1, xt: [200, 400, 600, 800].map(function(z){ return [z, D.fx(z, 0)]; }), yt: yt, quad: true, nx: "", ny: "*F* (10^{20} N)"}); M.T(ctx, "*r* (milliers de km)", A.R + 12, A.B + 32, {s: 14.5, a: "right"});
      var aC = on ? Math.max(part, D.u(t, 3.6, 4.2)) : 1; if (aC > 0){ ctx.save(); ctx.globalAlpha *= aC; M.courbe(ctx, f, A, 50, 800, "OR", 2.6, null, 260); var yp = Math.min(f(v.r), y1), X = A.X(v.r), Y = A.Y(yp) + (f(v.r) > y1 ? 18 : 0);
        if (on && t > 8.6){ var ref = A.Y(1.981), xr = A.X(384); M.pt(ctx, xr, ref, M.pale(ctx, "OR", 0.5), 5); M.line(ctx, [[xr, ref], [X, ref]], "VE", 1.4, [4, 4]); M.line(ctx, [[X, ref], [X, Y]], "OR", 1.4, [4, 4]); if (t > 10.4){ ctx.save(); ctx.globalAlpha *= D.u(t, 10.4, 10.7); M.T(ctx, "× 2", (xr + X) / 2, ref - 13, {s: 17, c: "VE", a: "center"}); M.T(ctx, "÷ 4", X - 9, (ref + Y) / 2, {s: 17, c: "OR", a: "right"}); ctx.restore(); } }
        M.line(ctx, [[X, A.B], [X, Y]], "VE", 1.3, [4, 4]); if (on) M.pt(ctx, X, Y, "OR", 7); else M.poi(ctx, X, Y, "OR", 8, T0); if (f(v.r) > y1) M.T(ctx, "↑ " + D.nz(f(v.r), 1), X + 15, Y, {s: 15, c: "OR"}); ctx.restore(); }
      if (!on) M.poi(ctx, mx + RL * 0.0, my, "VE", Math.min(7, RL * 0.6), T0);
      M.leg(ctx, W, H - 13, [["*F* : force", "OR"], ["*m* : masses", "BL"], ["*r* : distance", "VE"]], mob ? 14 : 15.5); V.end();
      var tx = function(s){ return s.replace(/\^\{([^}]*)\}/g, function(m, e){ return e.split("").map(function(z){ return z === "−" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[+z]; }).join(""); }); };
      ro.set(0, cache ? "?" : tx(fN(F)) + " N"); ro.set(1, cache ? "?" : tx(sci(aL, 2)) + " m/s²"); ro.set(2, cache ? "?" : tx(sci(aT, 2)) + " m/s²"); ro.set(3, D.fx(T / 86400, 1) + " jours"); ro.set(4, D.fx(vL / 1000, 2) + " km/s");
      nt(cache ? "G = 6,67·10⁻¹¹ N·m²/kg², m₁ = 5,97·10²⁴ kg (Terre), m₂ = 7,35·10²² kg (Lune)." : "F = G·m₁·m₂/r² avec m₁ = " + tx(sci(m1, 2)) + " kg et m₂ = " + tx(sci(m2, 2)) + " kg. Les deux astres subissent la même force ; la Lune accélère " + D.fx(m1 / m2, m1 / m2 < 10 ? 1 : 0) + " fois plus que la Terre."); }
    k.draw(function(){ if (!demo.on && !drag) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (!demo.on) an *= Math.exp(-dt * 3); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour = 1; } drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c07-terre-lune> */


SFA.sim({
  id: "p5-c07-satellite", ch: "c07", tag: "Orbites",
  titre: "Satellite : altitude, vitesse, période et satellite géostationnaire",
  resume: "Altitude → g, vitesse orbitale, période. Trouve l'orbite géostationnaire.",
  but: "Change l'altitude du satellite. Repère à quelle altitude sa période est de 24 h : le satellite reste alors au-dessus du même point de l'équateur (point jaune). Remarque la valeur de g en orbite.",
  aRetenir: "Un satellite en orbite circulaire est en chute libre : la gravité est la force centripète, G·M·m/r² = m·v²/r, donc v = √(G·M/r) et T = 2π·√(r³/(G·M)). Plus on est haut, plus on va lentement et plus la période est longue. Géostationnaire : T = 23 h 56 min, h ≈ 35 800 km.",
  piege: "En orbite, la gravité n'est pas nulle : à 400 km d'altitude, g vaut encore ≈ 8,7 m/s² (89 % de sa valeur au sol). Les astronautes flottent parce qu'ils tombent en même temps que leur vaisseau, pas parce qu'il n'y a plus de gravité.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.86});
    var h = k.slider("Altitude du satellite", 200, 60000, 100, 400, "km");
    k.button("Station spatiale (400 km)", function(){ h.set(400); });
    k.button("GPS (20 200 km)", function(){ h.set(20200); });
    k.button("Géostationnaire (35 786 km)", function(){ h.set(35786); });
    k.button("Remettre la vue", function(){ yaw = 0.5; pit = 0.5; });
    var ro = k.readouts(["g à cette altitude", "Vitesse orbitale", "Période", "g / g au sol"]);
    var nt = k.note("", ""), t = 0, Tsid = 86164, yaw = 0.5, pit = 0.5;
    var lp = k.loop(function(dt){ t += dt * 1800; k.redraw(); }); lp.play();      /* 1 s = 30 min */
    /* vue 3D tournable : on glisse sur la scène */
    var lx = 0, ly = 0;
    c.pointer(function(type, p){
      if (type === "down"){ lx = p.x; ly = p.y; c.cv.style.cursor = "grabbing"; }
      else if (type === "drag"){ yaw += (p.x - lx) * 0.012; pit = P5.clamp(pit + (p.y - ly) * 0.012, -1.35, 1.35); lx = p.x; ly = p.y; k.redraw(); }
      else if (type === "up") c.cv.style.cursor = "grab";
    });
    c.cv.style.cursor = "grab"; c.cv.style.touchAction = "none";
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, H = h.value * 1000, r = RT + H, g = GMT / (r * r), v = Math.sqrt(GMT / r), T = 2 * Math.PI * Math.sqrt(r * r * r / GMT);
      P5x.space(c);
      var cx = c.W / 2, cy = c.H / 2 + 6, R = Math.min(c.W, c.H) / 2 - 26, epx = Math.max(RT / r * R, 9), D = 5 * R;
      var cy0 = Math.cos(yaw), sy0 = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
      function pr(x, y, z){ var x1 = x * cy0 + z * sy0, z1 = -x * sy0 + z * cy0, y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp, f = D / (D - z2); return {x: cx + x1 * f, y: cy - y2 * f, z: z2, f: f}; }
      var eA = 2 * Math.PI * t / Tsid, sA = 2 * Math.PI * t / T;
      function ring(rad, col, w, dash, front){
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []);
        var seg = null; ctx.beginPath();
        for (var i = 0; i <= 120; i++){ var a = i / 120 * 2 * Math.PI, p = pr(rad * Math.cos(a), 0, rad * Math.sin(a)), vis = front ? p.z >= 0 : p.z < 0; if (vis){ if (seg) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); seg = true; } else seg = null; }
        ctx.stroke(); ctx.restore();
      }
      var rg = R * (RT + 35786e3) / r, showGeo = rg <= R * 1.7 && Math.abs(H - 35786e3) > 1500e3;
      if (showGeo){ ring(rg, "rgba(244,197,66,.45)", 1.3, [3, 5], false); }
      ring(R, "rgba(255,120,100,.45)", 2.2, null, false);
      var sp3 = pr(R * Math.cos(sA), 0, R * Math.sin(sA)), sBehind = sp3.z < 0;
      function sat(){
        var p = sp3; S.draw.glow(c, p.x, p.y, 14, "#ff8a78", 0.6);
        ctx.save(); ctx.translate(p.x, p.y); ctx.fillStyle = "#cfd8e6"; ctx.fillRect(-3, -3, 6, 6); ctx.fillStyle = "#4d8be0"; ctx.fillRect(-12, -2, 8, 4); ctx.fillRect(4, -2, 8, 4); ctx.restore();
        var ex = pr(0, 0, 0); var dx = ex.x - p.x, dy = ex.y - p.y, d = Math.hypot(dx, dy) || 1;
        P5.vec(c, p.x, p.y, p.x + dx / d * 34, p.y + dy / d * 34, "#ff8a78", "", {w: 2.2});
      }
      if (sBehind && Math.hypot(sp3.x - cx, sp3.y - cy) > epx) sat();
      /* Terre : sphère, océan, continents (calottes), méridiens */
      P5x.planet(c, cx, cy, epx, "#2f6fc4", "#7fc0ff");
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, epx, 0, 7); ctx.clip();
      function sph(lat, lon){ var la = lat * Math.PI / 180, lo = lon * Math.PI / 180 + eA; return pr(epx * Math.cos(la) * Math.cos(lo), epx * Math.sin(la), epx * Math.cos(la) * Math.sin(lo)); }
      [[48, 15, 26], [5, 20, 30], [40, -100, 28], [-12, -58, 22], [48, 95, 34], [-25, 135, 14]].forEach(function(L){
        var pts = [], vis = 0; for (var i = 0; i < 28; i++){ var a = i / 28 * 2 * Math.PI, lat = L[0] + L[2] * 0.7 * Math.sin(a), lon = L[1] + L[2] * 1.1 * Math.cos(a), p = sph(lat, lon); if (p.z > 0) vis++; pts.push(p); }
        if (vis < 2) return; ctx.fillStyle = "rgba(76,160,96,.8)"; ctx.beginPath();
        pts.forEach(function(p, i){ var X = p.x, Y = p.y; if (p.z <= 0){ var dx = X - cx, dy = Y - cy, d = Math.hypot(dx, dy) || 1; X = cx + dx / d * epx * 0.999; Y = cy + dy / d * epx * 0.999; } if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.closePath(); ctx.fill();
      });
      ctx.lineWidth = 0.9; ctx.strokeStyle = "rgba(255,255,255,.28)";
      for (var lo = 0; lo < 360; lo += 30){ ctx.beginPath(); var on = false; for (var la = -90; la <= 90; la += 6){ var p = sph(la, lo); if (p.z > 0){ if (on) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); on = true; } else on = false; } ctx.stroke(); }
      for (var la2 = -60; la2 <= 60; la2 += 30){ ctx.beginPath(); on = false; for (var lo2 = 0; lo2 <= 360; lo2 += 6){ var p2 = sph(la2, lo2); if (p2.z > 0){ if (on) ctx.lineTo(p2.x, p2.y); else ctx.moveTo(p2.x, p2.y); on = true; } else on = false; } ctx.stroke(); }
      ctx.lineWidth = 2; ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.beginPath(); on = false; for (var lo3 = 0; lo3 <= 360; lo3 += 4){ var p3 = sph(0, lo3); if (p3.z > 0){ if (on) ctx.lineTo(p3.x, p3.y); else ctx.moveTo(p3.x, p3.y); on = true; } else on = false; } ctx.stroke();
      ctx.restore();
      /* un lieu de l'équateur (point jaune) */
      var pj = sph(0, 0); if (pj.z > 0) S.draw.dot(c, pj.x, pj.y, 4.5, pal.yellow);
      /* axe des pôles */
      var pn = pr(0, epx * 1.25, 0), ps = pr(0, 0, 0); S.draw.line(c, pn.x, pn.y, cx + (pn.x - cx) * 0.8, cy + (pn.y - cy) * 0.8, "rgba(255,255,255,.4)", 1.2, [2, 3]); P5x.tag(c, "N", pn.x, pn.y - 8, "#cfdcf5", {size: 11, fill: "rgba(10,20,45,.6)"});
      ring(R, "#ff7864", 2.6, null, true);
      if (showGeo) ring(rg, "rgba(244,197,66,.9)", 1.5, [3, 5], true);
      if (!(sBehind && Math.hypot(sp3.x - cx, sp3.y - cy) > epx) && !(sBehind)) sat();
      else if (sBehind && Math.hypot(sp3.x - cx, sp3.y - cy) <= epx){ /* masqué par la Terre */ }
      if (showGeo){ var gp = pr(rg * Math.cos(eA), 0, rg * Math.sin(eA)); if (gp.z > -epx * 0.3) P5x.tag(c, "géostationnaire", gp.x, gp.y - 12, "#ffd66b", {size: 11, fill: "rgba(10,20,45,.7)"}); }
      P5x.hint(c, "Glisse pour faire tourner la vue 3D", {y: 14, color: "#cfdcf5"});
      P5x.hint(c, "1 s à l'écran = 30 min · point jaune : un lieu de l'équateur", {y: c.H - 10, color: "#9fb4da", size: 11});
      ro.set(0, S.fmt(g, 2) + " m/s²"); ro.set(1, S.fmt(v / 1000, 2) + " km/s (" + S.fmt(v * 3.6, 0) + " km/h)"); ro.set(2, S.fmt(T / 3600, 2) + " h (" + S.fmt(T / 60, 0) + " min)"); ro.set(3, S.fmt(100 * g / 9.82, 0) + " %");
      var geo = Math.abs(T - Tsid) < 120;
      if (geo) P5x.banner(c, "Orbite géostationnaire : le satellite suit le point jaune", "#7be0ae", 40, {fill: "rgba(10,20,45,.8)"});
      nt.set(geo ? "Orbite géostationnaire : T ≈ 24 h (un jour sidéral), le satellite reste au-dessus du même point de l'équateur." : "Le satellite tombe en permanence vers la Terre avec a = g = " + S.fmt(g, 2) + " m/s², mais sa vitesse horizontale est assez grande pour que le sol se « dérobe » : il reste à la même altitude.", geo ? "ok" : "");
    });
  }
});


/* <v8 p5-c07-newton> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 3 « schéma 2D plat » : la Terre en grand, un vrai canon et un gros boulet ; les tirs s'ajoutent (4, 6, 7,5 km/s), puis l'orbite et la libération ; jauge de vitesse à trois zones que l'on glisse */
var H = 620, TAU = 2 * Math.PI, GM = 6.674e-11 * 5.972e24, RT = 6.371e6, nz = function(v, d){ return D.nz(v, d == null ? 2 : d); }, BL = "#1a5fa8", OR = "#d9650f", VE = "#0f7a5c", RO = "#c8372d";
SFA.sim({
  id: "p5-c07-newton", ch: "c07", tag: "Pour aller plus loin",
  titre: "Le canon de Newton : de la chute à l'orbite et à l'évasion",
  resume: "Un canon tire à l'horizontale, de plus en plus vite : le boulet retombe plus loin, puis tourne autour de la Terre, puis s'échappe.",
  but: "Glisse la vitesse sur la jauge (ou tire la pointe de la flèche bleue) : le canon tire aussitôt. Repère la vitesse à partir de laquelle le boulet ne retombe plus, puis celle où il s'échappe. Change aussi l'altitude de la montagne.",
  aRetenir: "Tir horizontal à la distance r du centre : si v est trop petite, le boulet retombe ; si v = v_c = √(G·M/r), l'orbite est un cercle ; entre v_c et √2·v_c, c'est une ellipse ; à partir de √2·v_c, il s'échappe (vitesse de libération). Au ras du sol, v_c ≈ 7,9 km/s et √2·v_c ≈ 11,2 km/s.",
  piege: "Satelliser, ce n'est pas monter très haut : c'est surtout aller très vite à l'horizontale. En orbite, le boulet tombe toujours : il est en chute libre, mais le sol s'incurve sous lui. (Modèle : pas d'air, Terre immobile.)",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 29, T0 = 0, G = {}, dr = null, Z = 1, vcd = Math.sqrt(GM / (RT + 3e5)), tir = {v: 6, s: 0, att: 0}, vv = 6;
    var hs = k.slider("Altitude de la montagne", 0, 1500, 50, 300, "km", feu), vs = k.slider("Vitesse horizontale de tir", 1, 12, 0.01, 6, "km/s", feu);
    k.button("Vitesse circulaire", function(){ vs.set(Math.round(Math.sqrt(GM / (RT + hs.value * 1000)) / 10) / 100); feu(); }); k.button("Vitesse de libération", function(){ vs.set(Math.min(12, Math.round(Math.sqrt(2 * GM / (RT + hs.value * 1000)) / 10) / 100)); feu(); }); k.button("Tirer à nouveau", feu, true);
    var demo = D.demo(k, function(){ hs.set(300); drive(0); }), ro = k.readouts(["Vitesse circulaire v_c", "Vitesse de libération", "Résultat", "Altitude minimale", "Altitude maximale"]), nt = D.note(k);
    function feu(){ if (demo.on){ vs.set(Math.round(vv * 100) / 100); demo.stop(); } tir.s = 0; tir.att = 0; }
    /* ---- trajectoire exacte (conique) : r(φ) = q·r0/(1 + (q − 1)·cos φ), q = v²/v_c² ; temps par aires ---- */
    var mem = {};
    function orb(h, v){ var K = h.toFixed(0) + "|" + v.toFixed(5); if (mem[K]) return mem[K]; var r0 = RT + h * 1000, vc = Math.sqrt(GM / r0), q = Math.pow(v * 1000 / vc, 2), e = q - 1, o = {r0: r0, vc: vc / 1000, vl: vc * Math.SQRT2 / 1000, q: q}, per = q < 2 ? r0 * q / (2 - q) : Infinity, fin = TAU, i, n = 720, L = [], t = 0, pr = r0, dp;
      o.sol = q < 1 && per <= RT; o.lib = v * 1000 >= vc * Math.SQRT2 - 5.1; o.rond = Math.abs(v * 1000 - vc) < 12; o.min = o.sol ? RT : Math.min(r0, per); o.max = o.lib ? Infinity : o.sol ? r0 : Math.max(r0, per);
      if (o.sol) fin = h > 0 ? Math.acos(D.clamp((q * r0 / RT - 1) / e, -1, 1)) : 0; if (q >= 2 || o.lib) fin = Math.acos(D.clamp((q / 3 - 1) / e, -1, 1)); o.fin = fin; dp = fin / n;
      for (i = 0; i <= n; i++){ var r = q * r0 / (1 + e * Math.cos(i * dp)); if (i){ var m = (r + pr) / 2; t += m * m / (r0 * v * 1000) * dp; } L.push([t, i * dp, r]); pr = r; } o.L = L; o.T = t; mem[K] = o; return o; }
    /* point à la fraction u du temps total */
    function pos(o, u){ var t = u * o.T, a = 0, b = o.L.length - 1, m; if (b < 1 || o.T <= 0) return [0, o.r0]; while (b - a > 1){ m = (a + b) >> 1; if (o.L[m][0] <= t) a = m; else b = m; } var f = (t - o.L[a][0]) / Math.max(1e-9, o.L[b][0] - o.L[a][0]); return [D.lerp(o.L[a][1], o.L[b][1], D.clamp(f, 0, 1)), D.lerp(o.L[a][2], o.L[b][2], D.clamp(f, 0, 1))]; }
    /* ---- démo : [début, durée du parcours, vitesse, fin du tir] ---- */
    var TR = [[0.5, 1.3, 4, 3.3], [3.5, 1.8, 6, 7], [7.1, 2.9, 7.5, 10.7], [10.9, 5.6, vcd / 1000, 21.3], [21.6, 3.3, vcd * Math.SQRT2 / 1000, 24.7], [24.9, 5.6, vcd / 1000, 30]];
    function encours(t){ var j = 0; TR.forEach(function(z, i){ if (t >= (i ? z[0] - 0.5 : 0)) j = i; }); return j; }
    function drive(t){ var j = encours(t); hs.set(300); vv = TR[j][2]; vs.set(Math.round(vv * 100) / 100); }
    var TI = [[0, "Un boulet peut-il ne jamais retomber ?", ""],
      [3.3, [["À 6 km/s : "], ["il retombe", RO]], ["plus loin qu'à 4 km/s : 2 400 km au lieu de 1 200", "plus loin : 2 400 km au lieu de 1 200"]],
      [7, [["À 7,5 km/s : "], ["encore plus loin", RO]], ["8 400 km : le sol s'incurve sous le boulet"]],
      [11.4, [["À 7,73 km/s : "], ["il ne retombe plus", VE]], ["un tour de la Terre en 90 minutes"]],
      [16.6, [["Il tombe, "], ["sans toucher le sol", VE]], ["son poids le fait tourner, le sol s'incurve autant", "le sol s'incurve autant que sa chute"]],
      [21.3, [["À 10,93 km/s : "], ["il s'échappe", "#6236c4"]], ["c'est la vitesse de libération"]],
      [24.8, [["Oui : "], ["à 7,73 km/s, c'est un satellite", VE]], ["assez vite, il fait le tour sans retomber"]]];
    function surJ(p){ var A = G.J; return !!A && p.y > A.y - 22 && p.y < A.y + 24 && p.x > A.x - 16 && p.x < A.x + A.w + 16; }
    c.pointer(function(type, q){ var p = V.pt(q), F = G.F, f = !!F && Math.hypot(p.x - F[0], p.y - F[1]) < 28, j = surJ(p); if (type === "move"){ c.cv.style.cursor = f || j ? "ew-resize" : "default"; return; } if (type === "down"){ dr = f ? "f" : j ? "j" : null; if (dr) feu(); }
      if (dr && type !== "up"){ var v = dr === "j" ? (p.x - G.J.x) / G.J.w * 12 : (p.x - F[2]) / F[3]; if (type === "drag" || dr === "j"){ vs.set(D.clamp(Math.round(v * 20) / 20, 1, 12)); vv = +vs.value; tir.s = 0; tir.att = 0; } } if (type === "up") dr = null; render(); });
    /* ---- Terre : continents dessinés à la main (latitude, longitude), vus en projection orthographique ---- */
    var CO = [[35, -6, 37, 10, 33, 11, 31, 20, 31, 32, 22, 37, 12, 43, 11, 51, 2, 46, -5, 40, -15, 40, -25, 35, -34, 26, -34, 18, -22, 14, -10, 13, -1, 9, 4, 9, 4, -8, 10, -15, 15, -17, 21, -17, 28, -12],
      [36, -9, 43, -9, 44, -1, 48, -4, 51, 2, 54, 8, 57, 8, 59, 5, 63, 6, 70, 18, 71, 28, 68, 42, 68, 60, 72, 78, 50, 80, 25, 66, 26, 57, 22, 60, 13, 45, 21, 39, 29, 35, 36, 36, 37, 28, 41, 27, 38, 23, 42, 19, 45, 13, 40, 18, 38, 16, 44, 9, 43, 4, 37, -1],
      [60, -95, 58, -80, 62, -75, 60, -65, 52, -56, 47, -60, 45, -65, 41, -71, 35, -76, 30, -81, 25, -80, 30, -85, 29, -95, 20, -97, 18, -92, 21, -87, 15, -84, 9, -80, 8, -83, 16, -98, 30, -115, 55, -130, 70, -130, 70, -100], [12, -72, 10, -62, 4, -51, -1, -48, -5, -36, -9, -35, -23, -42, -34, -53, -38, -58, -52, -69, -55, -68, -45, -75, -18, -71, -5, -81, 1, -79, 8, -77],
      [60, -44, 68, -30, 76, -19, 83, -32, 82, -55, 76, -68, 69, -52], [50, -5, 51, 1, 55, -2, 58, -3, 55, -6], [64, -22, 66, -16, 64, -14], [-13, 49, -17, 50, -25, 47, -22, 43, -16, 45]];
    function terre(ctx, x, y, r, n){ D.raw(ctx, function(){ ctx.save(); ctx.fillStyle = D.rad(ctx, x, y, r * 0.96, r * 1.10, [[0, n ? "rgba(120,180,255,.45)" : "rgba(70,140,220,.38)"], [1, "rgba(70,140,220,0)"]]); ctx.beginPath(); ctx.arc(x, y, r * 1.10, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.5, [[0, "#7cc0f2"], [0.55, "#3f8ad6"], [1, "#1f5aa6"]]); ctx.fill(); ctx.clip(); var la = 14 * Math.PI / 180, lo = -22 * Math.PI / 180;
      CO.forEach(function(L){ ctx.beginPath(); for (var i = 0; i < L.length; i += 2){ var f = L[i] * Math.PI / 180, l = L[i + 1] * Math.PI / 180 - lo, a = Math.cos(f) * Math.sin(l), b = Math.cos(la) * Math.sin(f) - Math.sin(la) * Math.cos(f) * Math.cos(l), z = Math.sin(la) * Math.sin(f) + Math.cos(la) * Math.cos(f) * Math.cos(l), m = z < 0 ? 1.02 / (Math.hypot(a, b) || 1) : 1; ctx[i ? "lineTo" : "moveTo"](x + a * m * r, y - b * m * r); } ctx.closePath(); ctx.lineJoin = "round"; ctx.fillStyle = "#6cb27a"; ctx.fill(); ctx.strokeStyle = "#4f9a66"; ctx.lineWidth = 1.2; ctx.stroke(); });
      ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.3, r * 1.55, [[0, "rgba(255,255,255,.16)"], [0.5, "rgba(10,30,70,0)"], [1, "rgba(8,24,62,.50)"]]); ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.strokeStyle = "#1f5aa6"; ctx.lineWidth = 1.4; ctx.stroke(); }); }
    /* montagne à l'échelle (sommet à la hauteur h) ; canon agrandi, axe du tube au sommet */
    function montagne(ctx, x, y, r, hp, e){ if (hp < 0.6) return; D.raw(ctx, function(){ var w = Math.max(20 * e, hp * 1.5), g = function(u){ return y - Math.sqrt(Math.max(0, r * r - u * u)) + 2; }, yt = y - r - hp; ctx.beginPath(); ctx.moveTo(x - w, g(w)); ctx.lineTo(x - w * 0.62, D.lerp(g(w), yt, 0.5)); ctx.lineTo(x - w * 0.46, D.lerp(g(w), yt, 0.48)); ctx.lineTo(x - 13 * e, yt); ctx.lineTo(x + 13 * e, yt); ctx.lineTo(x + w * 0.5, D.lerp(g(w), yt, 0.42)); ctx.lineTo(x + w * 0.66, D.lerp(g(w), yt, 0.44)); ctx.lineTo(x + w, g(w)); ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - w, 0, x + w, 0, [[0, "#a9b3bf"], [0.5, "#8d98a8"], [1, "#667283"]]); ctx.fill(); ctx.strokeStyle = "#56616f"; ctx.lineWidth = 1.2; ctx.stroke(); }); }
    function canon(ctx, x, y, e, rec, n){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x - (30 + rec * 9) * e, y); ctx.scale(e, e); var ac = D.lin(ctx, 0, -10, 0, 10, [[0, "#8693a6"], [0.3, "#5d6a7e"], [1, "#232c3a"]]), i; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(-34, 17); ctx.lineTo(-22, 2); ctx.lineTo(8, 2); ctx.lineTo(6, 9); ctx.lineTo(-27, 20); ctx.closePath(); ctx.fillStyle = "#8a5a33"; ctx.fill();
      ctx.beginPath(); ctx.moveTo(-28, -9); ctx.lineTo(26, -7); ctx.lineTo(27, -9.5); ctx.lineTo(33, -9.5); ctx.lineTo(33, 9.5); ctx.lineTo(27, 9.5); ctx.lineTo(26, 7); ctx.lineTo(-28, 9); ctx.quadraticCurveTo(-36, 8, -36, 0); ctx.quadraticCurveTo(-36, -8, -28, -9); ctx.closePath(); ctx.fillStyle = ac; ctx.fill(); D.disc(ctx, -38, 0, 4, "#2b3546"); [-22, 0, 16].forEach(function(a){ ctx.fillStyle = "rgba(15,22,34,.55)"; ctx.fillRect(a, -9, 3.2, 18); ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.fillRect(a, -7, 3.2, 3); });
      D.disc(ctx, -6, 10, 13, "#5c3a1e"); D.disc(ctx, -6, 10, 10, n ? "#2a3a52" : "#e9eef4"); ctx.strokeStyle = "#7d5230"; ctx.lineWidth = 2.6; for (i = 0; i < 4; i++){ var g = i * Math.PI / 4 + 0.2; ctx.beginPath(); ctx.moveTo(-6 - Math.cos(g) * 11, 10 - Math.sin(g) * 11); ctx.lineTo(-6 + Math.cos(g) * 11, 10 + Math.sin(g) * 11); ctx.stroke(); } D.disc(ctx, -6, 10, 4, "#4b2f18"); ctx.restore(); }); }
    function boulet(ctx, x, y, r){ D.raw(ctx, function(){ D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.2, [[0, "#a9b4c4"], [0.35, "#515d70"], [1, "#161d29"]])); ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(x, y, r + 0.6, 0, TAU); ctx.stroke(); }); }
    function chemin(ctx, o, X, u, col, w, al, dash){ var t = u * o.T, P = [], i; if (o.T <= 0) return; for (i = 0; i < o.L.length && o.L[i][0] <= t; i++) P.push(X(o.L[i][1], o.L[i][2])); var q = pos(o, u); P.push(X(q[0], q[1])); if (P.length < 2) return; ctx.save(); ctx.globalAlpha *= al; D.line(ctx, P, col, w, dash); ctx.restore(); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, n = D.dk(ctx), hk = on ? 300 : +hs.value, v = on ? vv : +vs.value, j = encours(t), o = orb(hk, v), vt = nz(v) + " km/s", por = RT * o.fin / 1000, u, tps, i;
      var couleur = function(q){ return q.sol ? RO : q.lib ? (n ? "#b9a4f2" : "#6236c4") : VE; };
      if (on){ var z = TR[j], x = t - z[0]; u = x < 0 ? -1 : o.sol ? Math.min(1, x / z[1]) : o.lib ? Math.min(1, x / z[1]) : x / z[1]; tps = x; } else { u = tir.s; tps = tir.s > 0 ? tir.tps : 0; }
      if (on) D.head(ctx, W, h[1], h[2], null, t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.3)); else { var km = D.fx(Math.round(por / (por >= 1000 ? 100 : 10)) * (por >= 1000 ? 100 : 10), 0), ent = function(z){ return D.fx((z - RT) / 1000, 0); }, dur = o.T / 60, dt2 = dur < 180 ? D.fx(dur, 0) + " minutes" : dur < 2880 ? nz(dur / 60, 1) + " heures" : nz(dur / 1440, 0) + " jours";
        D.head(ctx, W, [["À " + vt + " : "], [o.sol ? "il retombe" : o.lib ? "il s'échappe" : o.rond ? "il tourne en rond" : "il tourne en ellipse", o.sol ? RO : o.lib ? "#6236c4" : VE]], o.sol ? (hk > 0 ? ["il touche le sol à " + km + " km du canon", "il tombe à " + km + " km du canon"] : ["tiré au ras du sol, il le touche aussitôt"]) : o.lib ? ["il ne reviendra jamais"] : o.rond ? ["un tour en " + dt2 + ", à " + ent(o.r0) + " km d'altitude", "un tour en " + dt2] : ["entre " + ent(o.min) + " et " + ent(o.max) + " km d'altitude, un tour en " + dt2, "un tour en " + dt2]); }
      /* ---- échelle : la Terre en grand ; on recule si l'orbite s'allonge ---- */
      var yt = 134, R0 = mob ? 128 : 158, bm = o.lib || on ? 0 : o.sol ? 0 : Math.sqrt(o.max * o.min), be = on || o.lib || o.sol ? 1 : D.clamp(Math.min((mob ? 300 : 342) / ((o.r0 + o.max) * R0 / RT), (W - 30) / (2 * bm * R0 / RT)), 0.16, 1); if (!on && !o.sol && !o.lib && hk > 300) be = Math.min(be, 340 / (2 * o.r0 * R0 / RT)); if (on) Z = 1; else Z += (be - Z) * Math.min(1, (dt || 0) * 5); if (o.sol && hk > 300) be = Math.min(1, 340 / (2 * o.r0 * R0 / RT));
      var K = R0 / RT * Z, rt = RT * K, r0 = o.r0 * K, cx = W / 2, cy = yt + r0 + (mob ? 22 : 0) * 1, X = function(a, r){ return [cx + Math.sin(a) * r * K, cy - Math.cos(a) * r * K]; }, sy = cy - r0, e = D.clamp(Z * 1.25, 0.6, 1) * (mob ? 0.84 : 1);
      ctx.save(); ctx.beginPath(); ctx.rect(-200, 84, W + 400, 404); ctx.clip(); terre(ctx, cx, cy, rt, n);
      if (!on || t > 10.9) (function(){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 0.6; ctx.strokeStyle = n ? "#9db7d3" : "#5f6b7a"; ctx.lineWidth = 1.3; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(cx, cy, r0, 0, TAU); ctx.stroke(); ctx.restore(); }); })();
      /* tirs déjà faits */
      if (on) TR.forEach(function(z, i){ if (i >= j || i > 3) return; var q = orb(300, z[2]), f = i === 3 && j < 5 ? 1 : i === 3 ? 0 : 1; if (!f) return; chemin(ctx, q, X, 1, couleur(q), 2.6, i === 3 ? 0.55 : 0.75); if (q.sol){ var p = X(q.fin, RT); impact(p, q.fin, 1, i === 0 ? "4" : i === 1 ? "6" : "7,5 km/s"); } });
      function impact(p, a, al, lab){ ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ D.disc(ctx, p[0], p[1], 5.5, "#ffffff"); D.disc(ctx, p[0], p[1], 3.8, RO); if (lab) D.T(ctx, lab, p[0] - Math.sin(a) * (lab.length > 3 ? 40 : 16), p[1] + Math.cos(a) * 17 + 2, {s: 15, w: 800, c: "#ffffff"}); }); ctx.restore(); }
      montagne(ctx, cx - 26 * e, cy, rt, r0 - rt, e);
      /* tir en cours */
      var col = couleur(o), fini = o.sol && u >= 1, uu = Math.max(0, u), P = pos(o, o.sol || o.lib ? Math.min(1, uu) : uu % 1), B = X(P[0], P[1]), vol = u > 0;
      if (vol) chemin(ctx, o, X, o.sol || o.lib ? Math.min(1, uu) : Math.min(1, uu), col, 3.4, 1); var rb = (mob ? 7.5 : 9) * D.clamp(Z * 1.3, 0.62, 1);
      if (vol && !fini){ boulet(ctx, B[0], B[1], rb); }
      if (fini){ var k2 = tps == null ? 1 : D.u(tps, on ? TR[j][1] : 0, (on ? TR[j][1] : 0) + 0.5); impact(B, o.fin, 1, on ? (j === 0 ? "4" : j === 1 ? "6" : "7,5 km/s") : ""); if (k2 < 1 && on) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 1 - k2; ctx.strokeStyle = "#ff8a3c"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(B[0], B[1], 6 + 22 * k2, 0, TAU); ctx.stroke(); ctx.restore(); }); }
      var ts = on ? t - TR[j][0] : tir.tps || 0, rec = ts > 0 && ts < 0.5 ? Math.sin(Math.PI * Math.min(1, ts / 0.5)) : 0; canon(ctx, cx, sy, e, rec, n);
      if (ts > 0 && ts < 0.75){ D.raw(ctx, function(){ for (i = 0; i < 6; i++){ var q = ts / 0.75, g = (i - 2.5) * 0.28; D.disc(ctx, cx + e * (8 + 44 * q * (0.6 + (i * 0.37) % 0.6)), sy + Math.sin(g) * 30 * q * e, e * (5 + 11 * q), "rgba(" + (n ? "190,205,225," : "140,152,168,") + (0.55 * (1 - q)) + ")"); } if (ts < 0.14) D.disc(ctx, cx + 8 * e, sy, 11 * e, "rgba(255,170,60,.95)"); }); }
      /* poids et vitesse du boulet en vol */
      var fl = vol && !fini && (on ? t > 16.8 && t < 21.3 || t > 26.2 : !o.sol || o.fin > 0.5); if (fl && Math.hypot(B[0] - cx, B[1] - sy) > 46 * e && B[1] < 470 && B[0] > 34 && B[0] < W - 56 && (B[1] > sy + 40 || B[0] > cx)){ var dx = cx - B[0], dy = cy - B[1], l = Math.hypot(dx, dy), o2 = pos(o, (o.sol || o.lib ? Math.min(0.999, uu) : uu % 1) + 0.0008), B2 = X(o2[0], o2[1]), tx = B2[0] - B[0], ty = B2[1] - B[1], m = Math.hypot(tx, ty) || 1, lp = Math.min(44, l * 0.5), A = function(ax, ay, c0, nm){ D.raw(ctx, function(){ D.arrow(ctx, B[0], B[1], ax, ay, "#ffffff", 7.5, 17); D.arrow(ctx, B[0], B[1], ax, ay, c0, 4.2, 14); var L2 = Math.hypot(ax - B[0], ay - B[1]); D.T(ctx, nm, D.clamp(ax + (ax - B[0]) / L2 * 13, 20, W - 20), ay + (ay - B[1]) / L2 * 13, {s: 17, w: 900, c: c0, halo: "rgba(255,255,255,.95)", hw: 5}); }); }; A(B[0] + dx / l * lp, B[1] + dy / l * lp, OR, "P"); A(B[0] + tx / m * 44, B[1] + ty / m * 44, BL, "v"); boulet(ctx, B[0], B[1], rb); }
      ctx.restore();
      /* flèche de la vitesse de tir, au-dessus du canon */
      var fx0 = cx + 14 * e, fk = Math.min(13, (W - 20 - fx0) / 12), fx = fx0 + fk * v, fy = sy - 24 * e; G.F = [fx, fy, fx0, fk]; D.arrow(ctx, fx0, fy, fx, fy, BL, 4, 12); if (!on){ D.appel(ctx, fx, fy, 9, BL, T0); D.dot(ctx, fx, fy, BL, 6.5); } D.T(ctx, vt, cx - 14 * e, fy + 1, {s: 16, w: 800, c: BL, a: "right", halo: true});
      D.T(ctx, "canon agrandi,", 16, 464, {s: 12.5, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "le reste à l'échelle", 16, 480, {s: 12.5, w: 700, c: D.MUT, a: "left"});
      /* ---- jauge de vitesse à trois zones ---- */
      var x0 = 12, y0 = 494, w0 = W - 24, J = G.J = {x: x0 + 20, y: y0 + 51, w: w0 - 40}, xv = function(z){ return J.x + D.clamp(z, 0, 12) / 12 * J.w; }, vm = o.vc * Math.sqrt(2 * RT / (RT + o.r0)), a1 = on ? D.u(t, 3.4, 3.9) : 1, a2 = on ? D.u(t, 11.5, 12) : 1, a3 = on ? D.u(t, 21.6, 22.1) : 1, xa = xv(vm), xb = xv(o.vl), ls = D.tw(ctx, "s'échappe", 14.5, 800), cs = Math.min((xb + J.x + J.w) / 2, x0 + w0 - 12 - ls / 2), l3 = cs - ls / 2 > (xa + xb) / 2 + D.tw(ctx, "orbite", 14.5, 800) / 2 + 8 ? "s'échappe" : "libre"; D.card(ctx, x0, y0, w0, 114);
      D.raw(ctx, function(){ D.rr(ctx, J.x, J.y - 7, J.w, 14, 7); ctx.fillStyle = n ? "#31496d" : "#d9e0e9"; ctx.fill(); ctx.save(); D.rr(ctx, J.x, J.y - 7, J.w, 14, 7); ctx.clip(); [[J.x, xa, n ? "#8a4038" : "#f0b5ac", a1], [xa, xb, n ? "#1f7a5c" : "#8fd1b6", a2], [xb, J.x + J.w, n ? "#5b459c" : "#c9bdf0", a3]].forEach(function(z){ ctx.globalAlpha = z[3]; ctx.fillStyle = z[2]; ctx.fillRect(z[0], J.y - 7, z[1] - z[0], 14); }); ctx.restore(); });
      var lb = [[(J.x + xa) / 2, "retombe", RO, a1], [(xa + xb) / 2, "orbite", VE, a2], [l3 === "libre" ? Math.min((xb + J.x + J.w) / 2, x0 + w0 - 32) : cs, l3, n ? "#b9a4f2" : "#6236c4", a3]]; lb.forEach(function(z){ if (z[3] > 0.02){ ctx.save(); ctx.globalAlpha *= z[3]; D.T(ctx, z[1], z[0], J.y - 28, {s: 14.5, w: 800, c: z[2]}); ctx.restore(); } else D.T(ctx, "?", z[0], J.y - 28, {s: 15, w: 800, c: D.MUT}); });
      [0, 4, 8, 12].forEach(function(z){ D.T(ctx, "" + z, xv(z), J.y + 26, {s: 13.5, w: 700, c: D.MUT}); }); D.T(ctx, "vitesse de tir (km/s)", W / 2, J.y + 43, {s: 14, w: 700, c: D.MUT}); [[xa, a2], [xb, a3]].forEach(function(z){ if (z[1] > 0.5 && z[0] < J.x + J.w) D.line(ctx, [[z[0], J.y - 10], [z[0], J.y + 10]], D.INK, 2); });
      if (!on) D.appel(ctx, xv(v), J.y, 10, BL, T0); D.dot(ctx, xv(v), J.y, BL, 9); V.end();
      var res = o.sol ? "retombe au sol" : o.lib ? "s'échappe" : o.rond ? "orbite circulaire" : "orbite elliptique"; ro.set(0, on && t < 11 ? "?" : nz(o.vc) + " km/s"); ro.set(1, on && t < 21.4 ? "?" : nz(o.vl) + " km/s"); ro.set(2, on && !(o.sol ? u >= 1 : t > (o.lib ? 21.6 : 11.4)) ? "?" : res); ro.set(3, on && t < 3 ? "?" : o.sol ? "0 (impact)" : (o.rond ? D.fx(hk, 0) : D.fx((o.min - RT) / 1000, 0)) + " km"); ro.set(4, o.lib ? "∞" : (o.rond ? D.fx(hk, 0) : D.fx((o.max - RT) / 1000, 0)) + " km");
      nt(on ? (t < 11.2 ? "Plus le boulet part vite, plus il va loin avant de toucher le sol. Modèle de Newton : pas d'air, Terre immobile." : t < 21.3 ? "v_c = √(G·M/r) ≈ 7,73 km/s à 300 km d'altitude. La seule force est le poids P, toujours dirigé vers le centre : le boulet est en chute libre permanente." : t < 24.8 ? "Vitesse de libération : √2 × 7,73 ≈ 10,93 km/s. La trajectoire ne se referme plus." : "Un satellite, c'est un boulet qui tombe sans jamais rencontrer le sol.") : o.lib ? "v ≥ √2·v_c ≈ " + nz(o.vl) + " km/s : le boulet échappe à l'attraction de la Terre (modèle sans air et sans autres astres)." : o.sol ? "Trop lent pour tourner : la trajectoire coupe le sol. Il faudrait au moins " + nz(vm) + " km/s depuis cette altitude ; l'orbite est ronde à v_c = " + nz(o.vc) + " km/s." : o.rond ? "v ≈ v_c = √(G·M/r) ≈ " + nz(o.vc) + " km/s : orbite circulaire. Le boulet tombe en permanence, mais le sol s'incurve sous lui." : v < o.vc ? "v est un peu plus petite que v_c, mais le point le plus bas reste au-dessus du sol : ellipse, le canon est au point le plus haut." : "v est entre v_c et √2·v_c : ellipse, le canon est au point le plus bas.", on ? "" : o.sol ? "warn" : "ok"); }
    k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var o = orb(+hs.value, +vs.value), du = o.sol ? 0.7 + 3.2 * Math.sqrt(o.fin / Math.PI) : o.lib ? 3.4 : D.clamp(5.6 * Math.pow(o.T / 5423, 0.35), 5, 14); if (!dr){ tir.tps = (tir.s > 0 ? tir.tps || 0 : 0) + dt; tir.s += dt / du; if ((o.sol || o.lib) && tir.s > 1 + 1.3 / du){ tir.s = 0; } } else { tir.s = 0; tir.tps = 0; } } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c07-newton> */


/* <v8 p5-c07-kepler> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : bleu = distances, orange = aires, vert = durées ; l'orbite se trace, deux secteurs se balaient, puis une orbite quatre fois plus grande dure huit fois plus longtemps */
var M = D.M, H = 620, TAU = 2 * Math.PI, N2 = function(v){ return D.nz(v, 2); }, VS = 29.78;
SFA.sim({
  id: "p5-c07-kepler", ch: "c07", tag: "Kepler",
  titre: "Lois de Kepler : ellipse, aires égales et T² = a³",
  resume: "Trois lois, trois couleurs : l'orbite est une ellipse, les aires balayées sont égales, et une orbite 4 fois plus grande dure 8 fois plus longtemps.",
  but: "Glisse l'étoile le long de l'axe pour aplatir l'orbite, glisse la planète pour la déplacer, puis change le demi-grand axe a. Compare les deux aires orange, et regarde le rapport T²/a³ quand a change.",
  aRetenir: "1) Orbite elliptique dont l'étoile occupe un foyer ; 2) aires balayées égales en durées égales (plus rapide près de l'étoile) ; 3) T²/a³ est constant pour un même astre central : T² = a³/M (T en années, a en UA, M en masses solaires).",
  piege: "La période ne dépend pas de l'excentricité : elle est fixée par le demi-grand axe a et par la masse de l'étoile. Et l'étoile est au foyer, pas au centre de l'ellipse.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, drag = null, F = 0, FR = 0, v = {a: 1, e: 0.5, m: 1};
    var as = k.slider("Demi-grand axe a", 0.4, 5, 0.1, 1, "UA", function(){ stop("a"); }), es = k.slider("Excentricité e", 0, 0.8, 0.01, 0.5, "", stop), ms = k.slider("Masse de l'étoile", 0.5, 2, 0.1, 1, "M☉", stop);
    var sp = k.seg("Vitesse du temps", [[0.1, "0,1 an/s"], [0.25, "0,25 an/s"], [1, "1 an/s"]], 0.25, stop), secs = k.toggle("Montrer deux aires balayées pendant la même durée (T/12)", true, stop);
    var demo = D.demo(k, function(){ es.set(0.5); ms.set(1); drive(0); }), ro = k.readouts(["Période T", "T²/a³ (an²/UA³)", "Distance mini", "Distance maxi", "Vitesse au plus près", "Vitesse au plus loin"]), nt = D.note(k);
    function stop(q){ if (demo.on && q !== "a") as.set(Math.round(v.a * 10) / 10); demo.stop(); lire(); }
    function lire(){ v = {a: +as.value, e: +es.value, m: +ms.value}; }
    /* ---- mouvement : f = nombre de tours depuis le passage au plus près (le temps), E = anomalie excentrique (la position) ---- */
    function kep(f, e){ var m = (f - Math.floor(f)) * TAU, E = m + e * Math.sin(m), i; for (i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - m) / (1 - e * Math.cos(E)); return E; }
    function pos(a, e, E){ return [a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E)]; }
    function phase(t){ var q = 1 / 24; if (t < 7.8333) return 1 + t / 4; if (t < 9.6333) return D.lerp(3 - q, 3 + q, (t - 7.8333) / 1.8); if (t < 11.2) return D.lerp(3 + q, 3.5 - q, (t - 9.6333) / 1.5667); if (t < 13) return D.lerp(3.5 - q, 3.5 + q, (t - 11.2) / 1.8); if (t < 16.6) return 3.5 + q + (t - 13) / 4; if (t < 17.8) return D.lerp(3.5 + q + 0.9, 5, (t - 16.6) / 1.2); if (t < 22) return 5 + (t - 17.8) / 4.2; return 6 + (t - 22) / 9; }
    function drive(t){ v = {a: t < 16.6 ? 1 : D.lerp(1, 4, D.ease(D.u(t, 16.6, 17.8))), e: 0.5, m: 1}; F = phase(t); FR = t < 17.8 ? F : 5 + 8 * (F - 5); as.set(Math.round(v.a * 10) / 10); }
    var TI = [[0, "Comment tournent les planètes ?"],
      [3, "1. L'orbite est une ellipse", ["l'étoile est à un foyer, pas au centre"]],
      [7.6, "2. Aires égales, durées égales", ["la même aire balayée chaque mois"]],
      [13.2, [["Au plus près, "], ["3 fois plus vite", "RO"]]],
      [16.6, [["3. Une orbite "], ["4 fois plus grande", "BL"]], ["combien de temps dure un tour ?"]],
      [22, [["Un tour en "], ["8 ans", "VE"], [" : 8 fois plus long"]], ["mais *T*^{2}/*a*^{3} n'a pas changé"]]];
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 30; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if (type === "drag" && drag === "e"){ es.set(D.clamp(Math.round((p.x - G.cx) / (v.a * G.u) * 100) / 100, 0, 0.8)); lire(); }
      if (type === "drag" && drag === "p"){ var E = Math.atan2(-(p.y - G.cy) / Math.sqrt(1 - v.e * v.e), p.x - G.cx); F = Math.floor(F) + (E - v.e * Math.sin(E)) / TAU; }
      if (type === "up") drag = null; render(); });
    /* ---- dessins ---- */
    function etoile(ctx, x, y, r){ for (var i = 0; i < 12; i++){ var g = i * TAU / 12, l = r * (i % 2 ? 1.62 : 1.95); M.line(ctx, [[x + Math.cos(g) * r * 1.3, y + Math.sin(g) * r * 1.3], [x + Math.cos(g) * l, y + Math.sin(g) * l]], "EN", 1.5); } M.cercle(ctx, x, y, r, "EN", 2, true); }
    /* planète : la moitié tournée vers l'étoile est éclairée */
    function planete(ctx, x, y, r, sx, sy, w){ var g = Math.atan2(y - sy, x - sx); if (D.dk(ctx)) g += Math.PI; M.cercle(ctx, x, y, r, "EN", w || 2, true); D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, r, g - Math.PI / 2, g + Math.PI / 2); ctx.ellipse(x, y, r * 0.28, r, g, Math.PI / 2, -Math.PI / 2, false); ctx.closePath(); ctx.fillStyle = M.col(ctx, "EN"); ctx.fill(); }); }
    function horloge(ctx, x, y, r, u, t){ M.cercle(ctx, x, y, r, "VE", 2, true); for (var i = 0; i < 12; i++){ var g = i * TAU / 12; M.line(ctx, [[x + Math.cos(g) * r * 0.80, y + Math.sin(g) * r * 0.80], [x + Math.cos(g) * r * 0.94, y + Math.sin(g) * r * 0.94]], "VE", 1.2); } M.zone(ctx, function(z){ z.moveTo(x, y); z.arc(x, y, r * 0.74, -Math.PI / 2, -Math.PI / 2 + u * TAU / 12); z.closePath(); }, "VE", 0.4); var h = -Math.PI / 2 + u * TAU / 12; M.line(ctx, [[x, y], [x + Math.cos(h) * r * 0.74, y + Math.sin(h) * r * 0.74]], "VE", 2.2); M.T(ctx, t, x, y + r + 16, {s: 17, c: "VE", a: "center"}); }
    function an(T){ return N2(T) + (T < 2 ? " an" : " ans"); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, a = v.a, e = v.e, T = Math.sqrt(a * a * a / v.m), TR = Math.sqrt(1 / v.m), q1 = Math.sqrt(1 - e * e), rn = a * (1 - e), rx = a * (1 + e), vp = VS * Math.sqrt(v.m * (2 / rn - 1 / a)), va = VS * Math.sqrt(v.m * (2 / rx - 1 / a)), air = Math.PI * a * a * q1 / 12;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["Un tour en "], [an(T), "VE"]], e < 0.005 ? "orbite ronde : " + D.nz(vp, 1) + " km/s partout" : [D.nz(vp, 1) + " km/s au plus près de l'étoile, " + D.nz(va, 1) + " au plus loin", D.nz(vp, 1) + " km/s au plus près, " + D.nz(va, 1) + " au plus loin"]);
      var R = Math.min((W - 56) / 2, 166 / q1), am = Math.max(a, 1), u = R / am, cy = mob ? 350 : 344, sx = W / 2 + am * e * u, sy = cy, cx = sx - a * e * u, b = a * q1 * u, X = function(p){ return [sx + p[0] * u, sy - p[1] * u]; }, E = kep(F, e), p0 = pos(a, e, E), P = X(p0), r = a * (1 - e * Math.cos(E));
      var re = Math.min(mob ? 10.5 : 13, 0.27 * rn * u), rp = Math.min(mob ? 12 : 15, 0.36 * rn * u), ref = Math.abs(a - 1) > 0.045, i, pts; G.cx = cx; G.cy = cy; G.u = u;
      var al = function(a0, a1, z0, z1){ return Math.min(D.u(t, a0, a1), 1 - D.u(t, z0, z1)); }, part = function(o, fx){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= o; fx(); ctx.restore(); } };
      function orbite(aa, f0, f1, col, w, dash){ var L = [], j, n = 220; for (j = 0; j <= n; j++) L.push(X(pos(aa, e, D.lerp(f0, f1, j / n) * TAU))); M.line(ctx, L, col, w, dash); }
      function secteur(f0, f1, nom){ var L = [X([0, 0])], j, E0 = kep(f0, e), E1 = kep(f1, e), mi; if (E1 < E0) E1 += TAU; for (j = 0; j <= 40; j++) L.push(X(pos(a, e, D.lerp(E0, E1, j / 40)))); var ch = function(z){ L.forEach(function(q, n){ z[n ? "lineTo" : "moveTo"](q[0], q[1]); }); z.closePath(); }; M.zone(ctx, ch, "OR", 0.22); M.hach(ctx, ch, "OR", 8, [0, cy - 210, W, cy + 210]); M.line(ctx, L.concat([L[0]]), "OR", 2); if (nom){ mi = X(pos(a, e, nom === 1 ? kep(f1 * 0.62, e) : Math.PI)); var z = nom === 1 ? 0.66 : 0.72, hh = Math.abs(L[1][1] - cy) * z, x = D.lerp(sx, mi[0], z), y = D.lerp(sy, mi[1], z); if (rn * u > 34){ if (nom === 1 || hh >= 17) D.raw(ctx, function(){ D.rr(ctx, x - 15, y - 13, 30, 26, 13); ctx.fillStyle = M.col(ctx, M.pale(ctx, "OR", 0.84)); ctx.fill(); }); M.T(ctx, "*A*_{" + nom + "}", x, nom === 2 && hh < 17 ? y - hh - 13 : y, {s: 20, c: "OR", a: "center"}); } } }
      /* nom d'une distance, à côté du trait qui va de A à P, du côté s */
      function nomr(n, A, sd){ var dx = P[0] - A[0], dy = P[1] - A[1], l = Math.hypot(dx, dy) || 1; if (l > 34) M.T(ctx, n, (A[0] + P[0]) / 2 - sd * dy / l * 15, (A[1] + P[1]) / 2 + sd * dx / l * 15, {s: 21, c: "BL", a: "center"}); }
      /* orbite de repère : a = 1 UA, même étoile */
      if (ref){ orbite(1, 0, 1, "GR", 1.5, [4, 4]); var pr = X(pos(1, e, kep(FR, e))), rr = Math.min(7, 0.3 * (1 - e) * u); }
      /* axe, centre, foyers */
      var ax = on ? al(3, 3.4, 7.3, 7.6) : 1; part(ax, function(){ M.line(ctx, [[cx - a * u, cy], [cx + a * u, cy]], "GR", 1, [7, 4, 1.5, 4]); M.line(ctx, [[cx, cy - 6], [cx, cy + 6]], "GR", 1.4); });
      /* aires balayées pendant une même durée */
      var q = 1 / 24, s1 = on ? al(7.8, 7.85, 16.2, 16.7) : secs.value ? 1 : 0, s2 = on ? al(11.2, 11.25, 16.2, 16.7) : secs.value ? 1 : 0;
      part(s1, function(){ secteur(-q, on ? -q + 2 * q * D.u(t, 7.8333, 9.6333) + 1e-5 : q, !on || t > 9.3 ? 1 : 0); }); part(s2, function(){ secteur(0.5 - q, on ? 0.5 - q + 2 * q * D.u(t, 11.2, 13) + 1e-5 : 0.5 + q, !on || t > 12.5 ? 2 : 0); });
      orbite(a, 0, 1, "EN", 2.4);
      /* loi 1 : r + r′ = 2a */
            var bs = P[1] < cy ? 1 : -1; part(on ? al(3, 3.4, 7.3, 7.6) : 0, function(){ var f2 = [sx - 2 * a * e * u, cy]; M.line(ctx, [P, f2], "BL", 2.2); M.pt(ctx, f2[0], f2[1], "GR", 4); M.T(ctx, "2^{e} foyer", f2[0], cy + 17, {s: 14.5, c: "GR", a: "center"}); nomr("*r*′", f2, -bs); });
      part(on && t < 7.6 ? 1 - D.u(t, 7.3, 7.6) : 0, function(){ M.line(ctx, [[sx, sy], P], "BL", 2.2); nomr("*r*", [sx, sy], bs); });
      part(ax, function(){ if (e > 0.06 && (on ? t < 8 : b > 50)) M.T(ctx, "centre", cx, cy + (on ? 17 : 30), {s: 14.5, c: "GR", a: "center"}); });
      etoile(ctx, sx, sy, re); if (on && t < 7.4) M.T(ctx, "étoile", sx, sy + re * 2 + 15, {s: 14.5, a: "center"});
      if (ref) planete(ctx, pr[0], pr[1], rr, sx, sy, 1.6);
      /* loi 2 : les deux vitesses */
      function vit(x, y, vx, vy, vv){ var nn = Math.hypot(vx, vy), dx = vx / nn, dy = -vy / nn, l = (mob ? 70 : 92) * vv / vp + 7, x0 = x + dx * rp, y0 = y + dy * rp, h = Math.abs(dx) > Math.abs(dy); M.fl(ctx, x0, y0, x0 + dx * l, y0 + dy * l, "EN", 2.8); M.nomvec(ctx, "v", "", D.clamp(x0 + dx * (l + (h ? 14 : 0)) + (h ? 0 : x > W / 2 ? 16 : -16), 22, W - 22), D.clamp(y0 + dy * (l + 8), 184, 560), 20, "EN", "center"); }
      var s3 = on ? al(13.2, 13.5, 16.3, 16.7) : 0; part(s3, function(){ var A1 = X([rn, 0]), A2 = X([-rx, 0]), l = mob ? 93 : 123; M.fl(ctx, A1[0], A1[1], A1[0], A1[1] - l, "EN", 3); M.fl(ctx, A2[0], A2[1], A2[0], A2[1] + l / 3, "EN", 3); M.pt(ctx, A1[0], A1[1], "EN", 4.5); M.pt(ctx, A2[0], A2[1], "EN", 4.5); M.T(ctx, D.nz(vp, 1) + " km/s", W - 20, cy - l - 18, {s: 18, a: "right"}); M.T(ctx, D.nz(va, 1) + " km/s", A2[0] + (mob ? 20 : 27), cy + (mob ? 46 : 59), {s: 18}); });
      if (!on) vit(P[0], P[1], -Math.sin(E), q1 * Math.cos(E), VS * Math.sqrt(v.m * (2 / r - 1 / a)));
      planete(ctx, P[0], P[1], rp, sx, sy); G.h = [["p", P[0], P[1]], ["e", sx, sy]];
      if (!on && !drag){ D.raw(ctx, function(){ var z = (T0 * 0.8) % 1; ctx.save(); ctx.globalAlpha = 0.5 * (1 - z); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2; [[P[0], P[1], rp], [sx, sy, re * 1.9]].forEach(function(w){ ctx.beginPath(); ctx.arc(w[0], w[1], w[2] + 3 + 8 * z, 0, TAU); ctx.stroke(); }); ctx.restore(); }); }
      /* durée : un douzième de tour */
      var bas = cy + am * q1 * u; part(on ? al(7.6, 7.9, 16.2, 16.7) : 0, function(){ horloge(ctx, W - (mob ? 58 : 60), bas - (mob ? 2 : 24), mob ? 22 : 25, t < 10.6 ? D.u(t, 7.8333, 9.6333) : D.u(t, 11.2, 13), "Δ*t* = 1 mois"); });
      /* cote du demi-grand axe */
      part(on ? Math.max(al(3.2, 3.6, 7.3, 7.6), al(17.7, 17.9, 40, 41)) : 1, function(){ var y = bas + 24, z = on && t < 8 ? cx - a * u : cx; if (a * u > 12){ var tc = on && t < 8 ? "2*a* = 2 UA" : "*a* = " + N2(Math.round(a * 10) / 10) + " UA", pt = a * u < 112; [z, cx + a * u].forEach(function(x){ M.line(ctx, [[x, cy + (x === cx ? b + 4 : 6)], [x, y + 6]], "BL", 0.9); }); M.cote(ctx, z, y, cx + a * u, y, pt ? "" : tc, "BL", 17); if (pt) M.T(ctx, tc, cx - 9, y, {s: 17, c: "BL", a: "right"}); } });
      /* loi 3 : le temps s'écoule */
      var yb = bas + 48; part(on ? al(17.8, 18.1, 40, 41) : 0, function(){ var n = Math.min(1, F - 5), nr = Math.min(8, Math.floor(FR - 5 + 1e-6)); M.T(ctx, "temps écoulé : " + D.fx(8 * n, 1) + " ans", 22, yb - 24 > bas + 20 ? yb - 24 : yb, {s: 17, c: "VE", mx: W / 2 - 30}); });
      if (ref) M.T(ctx, M.pick(ctx, ["en pointillés : orbite de 1 UA, un tour en " + an(TR), "pointillés : 1 UA, un tour en " + an(TR)], 15, "i", W - 40), W / 2, yb + 2, {s: 15, st: "i", c: "GR", a: "center", mx: W - 40}); else if (v.a === 1) M.T(ctx, "1 UA = distance Terre-Soleil", W / 2, yb + (mob ? 15 : 3), {s: 15.5, st: "i", c: "BL", a: "center"});
      /* l'équation */
      var L, s = mob ? 30 : 36, ex = function(z, d){ return Math.abs(z - +z.toFixed(d)) < 1e-9; }, r2 = Math.round(r * 100) / 100;
      if (on && t < 3) L = [["*r* = " + D.fx(r2, 2) + " UA", "BL"]];
      else if (on && t < 7.6) L = [["*r* + *r*′ = " + D.fx(r2, 2) + " + " + D.fx(2 * a - r2, 2), "BL"], [" = ", "EN"], ["2 UA", "RO"]];
      else if (on && t < 13.2){ var k1 = D.u(t, 7.8333, 9.6333), k2 = D.u(t, 11.2, 13); L = t < 11.2 ? [["*A*_{1} = " + D.fx(air * k1, 2) + " UA^{2}", "OR"]] : k2 < 1 ? [["*A*_{1} = " + D.fx(air, 2), "OR"], ["   "], ["*A*_{2} = …", "OR"]] : [["*A*_{1}", "OR"], [" = ", "EN"], ["*A*_{2}", "OR"], [" = ", "EN"], [D.fx(air, 2) + " UA^{2}", "OR"]]; }
      else if (on && t < 16.8) L = [{f: ["*v*_{1}", "*v*_{2}"]}, " = ", {f: [D.nz(vp, 1), D.nz(va, 1)]}, " = ", ["3", "RO"]];
      else { var fini = !on || t >= 22, aa = on ? 4 : Math.round(a * 10) / 10, et = on || ex(T, 2), rap = 1 / v.m; L = [{f: [["*T*^{2}", "VE"], ["*a*^{3}", "BL"]]}, " = ", {f: [[(fini ? N2(T) : "?") + "^{2}", "VE"], [N2(aa) + "^{3}", "BL"]]}]; if (!et) L[1] = " ≈ "; if (on && fini) L.push(" = ", {f: [["64", "VE"], ["64", "BL"]]}); if (fini) L.push(et && ex(rap, 2) ? " = " : " ≈ ", [N2(rap), "RO"]); }
      M.eq(ctx, L, W / 2, 124, {s: s, mx: W - 36});
      M.leg(ctx, W, H - 24, [["*a*, *r* : distances", "BL"], [mob ? "*A* : aires" : "*A* : aires balayées", "OR"], ["*T*, Δ*t* : durées", "VE"]], mob ? 14.5 : 16); V.end();
      ro.set(0, an(T)); ro.set(1, N2(1 / v.m) + " = 1/M"); if (!ex(1 / v.m, 2)) ro.set(1, "≈ " + N2(1 / v.m) + " (1/M)"); ro.set(2, N2(rn) + " UA"); ro.set(3, N2(rx) + " UA"); ro.set(4, D.nz(vp, 1) + " km/s"); ro.set(5, D.nz(va, 1) + " km/s");
      nt(on ? (t < 7.6 ? "Première loi : la somme des distances aux deux foyers reste égale à 2a. L'étoile occupe un des foyers." : t < 16.8 ? "Deuxième loi : en un mois, la planète balaie toujours la même aire. Près de l'étoile, elle doit donc aller plus vite." : "Troisième loi : T en années, a en UA (1 UA = distance moyenne Terre-Soleil). 8² = 64 et 4³ = 64.") : "T² = a³/M, avec T en années, a en UA et M en masses solaires. " + (e < 0.005 ? "Orbite ronde : la vitesse ne change pas." : "La planète va " + N2(vp / va) + " fois plus vite au plus près qu'au plus loin. L'excentricité change la forme de l'orbite, pas la période.")); }
    k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (drag !== "p"){ F += dt * sp.value / Math.sqrt(v.a * v.a * v.a / v.m); FR += dt * sp.value * Math.sqrt(v.m); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c07-kepler> */
})();
