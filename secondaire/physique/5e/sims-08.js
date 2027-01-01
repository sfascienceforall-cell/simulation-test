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
/* Chapitre 8 · Champ et force électriques */
(function(){
var K = 9.0e9, QE = 1.6e-19, ME = 9.11e-31, MP = 1.67e-27;

function Efield(ch, x, y){
  var ex = 0, ey = 0;
  ch.forEach(function(c){ var dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy + 1e-9, r = Math.sqrt(r2), q = K * c.q / (r2 * r); ex += q * dx; ey += q * dy; });
  return [ex, ey];
}
/* ligne de champ partant de (x0,y0) ; sens +1 (suit E) ou −1 */
function trace(ch, x0, y0, sgn, bnd){
  var pts = [[x0, y0]], x = x0, y = y0, ds = 0.012;
  for (var i = 0; i < 1200; i++){
    var e = Efield(ch, x, y), n = Math.hypot(e[0], e[1]); if (n < 1e-9) break;
    var mx = x + sgn * e[0] / n * ds / 2, my = y + sgn * e[1] / n * ds / 2, e2 = Efield(ch, mx, my), n2 = Math.hypot(e2[0], e2[1]); if (n2 < 1e-9) break;
    x += sgn * e2[0] / n2 * ds; y += sgn * e2[1] / n2 * ds; pts.push([x, y]);
    if (x < bnd.x0 || x > bnd.x1 || y < bnd.y0 || y > bnd.y1) break;
    var stop = false; ch.forEach(function(c){ if (c.q * sgn < 0 && Math.hypot(x - c.x, y - c.y) < 0.045) stop = true; if (c.q * sgn > 0 && false) stop = false; });
    if (stop) break;
  }
  return pts;
}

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
  id: "p5-c08-deux-charges", ch: "c08", tag: "Classique",
  titre: "Deux charges : force de Coulomb et lignes de champ",
  resume: "Deux charges qu'on déplace à la souris : lignes de champ, forces de Coulomb égales et opposées, et une petite charge test qui suit les lignes.",
  but: "Attrape une charge et déplace-la : les lignes de champ se redessinent et la distance d change. Regarde la petite charge test (positive) : elle glisse le long d'une ligne de champ, dans le sens du vecteur champ E. Que devient la force quand d double ? Règle aussi le signe et la valeur des charges.",
  aRetenir: "Loi de Coulomb : F = k·|q₁·q₂|/d² avec k = 9,0·10⁹ N·m²/C². Même signe : répulsion ; signes contraires : attraction. Les deux forces ont toujours la même valeur (F<sub>1/2</sub> = F<sub>2/1</sub>), même si les charges sont différentes. Si d double, F est divisée par 4. Le champ s'exprime en N/C, c'est-à-dire en V/m (1 N/C = 1 V/m, l'unité utilisée avec le potentiel). Les lignes de champ partent des charges + et arrivent sur les charges − ; le vecteur champ E leur est tangent.",
  piege: "Les lignes de champ ne sont pas des trajectoires : ici la charge test est guidée le long d'une ligne pour montrer la direction de E, mais une charge réellement libre, qui a de l'inertie, s'en écarterait dès que la ligne est courbe. Et la plus grande charge ne subit pas une plus grande force : les deux forces ont la même valeur.",
  build: function(k, S){
    var D = LABC, c = k.canvas(470, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(640, Math.round(w * 1.42)) : Math.round(w * 0.9); });
    var KC = 9.0e9;
    function stop(){ demo.stop(); }
    /* en-tête : 2 lignes + message à droite si tout tient (pire cas mesuré), sinon message en 3e ligne */
    function hdrThree(ctx, W, bigs, subs, msgs){ if (W < 460) return true; var a = 0, m = 0; bigs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 24, 800)); }); subs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 13, 600)); }); msgs.forEach(function(t){ m = Math.max(m, D.tw(ctx, t, 15, 800)); }); return 16 + a + 32 + m + 16 > W - 20; }
    function hdrDraw(ctx, W, three, big, sub, msg, o){ o = o || {};
      if (!three){ D.head(ctx, 10, 10, W - 20, 60, big, sub, {bs:24, ss:13, c:o.bc, sc:o.sc}); if (msg) D.T(ctx, msg, W - 26, 40, {s:o.ms || 14, w:800, a:"right", c:o.mc || D.BLUE}); return 60; }
      var mob = W < 460; D.card(ctx, 10, 10, W - 20, 84); D.T(ctx, big, 26, 35, {s:mob ? 22 : 24, w:800, a:"left", c:o.bc || D.INK}); D.T(ctx, sub, 26, 60, {s:mob ? 12 : 13, w:600, a:"left", c:o.sc || D.MUT}); if (msg) D.T(ctx, msg, 26, 80, {s:mob ? 12 : 13, w:800, a:"left", c:o.mc || D.BLUE}); return 84; }
    var q1 = k.slider("Charge q₁ (à gauche)", -5, 5, 0.5, 3, "µC", stop);
    var q2 = k.slider("Charge q₂ (à droite)", -5, 5, 0.5, -3, "µC", stop);
    var d = k.slider("Distance entre les charges", 0.2, 2, 0.05, 1, "m", function(){ stop(); place(); });
    var grid = k.toggle("Vecteurs champ sur une grille", false);
    var demo = D.demo(k, function(){ st.dt = 0; });
    var ro = k.readouts(["Force sur chaque charge", "Nature", "F si d double", "F si d/2", "Champ E à la charge test"]);
    var nt = k.note("", "");
    /* positions en mètres ; P1 à gauche, P2 à droite au départ */
    var st = {T:0, dt:0, drag:null, P:[[-0.5, 0], [0.5, 0]], tp:null, trail:[], line:0, src:0, age:0, cache:null}, G = null;
    function place(){ var a = st.P[0], b = st.P[1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, h = d.value / 2;
      st.P[0] = [mx - dx / L * h, my - dy / L * h]; st.P[1] = [mx + dx / L * h, my + dy / L * h]; st.cache = null; }
    function charges(){ return [{x:st.P[0][0], y:st.P[0][1], q:q1.value}, {x:st.P[1][0], y:st.P[1][1], q:q2.value}].filter(function(z){ return z.q !== 0; }); }
    /* champ en N/C, charges en µC */
    function Ef(ch, x, y){ var ex = 0, ey = 0; ch.forEach(function(z){ var dx = x - z.x, dy = y - z.y, r2 = dx * dx + dy * dy + 1e-12, r = Math.sqrt(r2), a = KC * z.q * 1e-6 / (r2 * r); ex += a * dx; ey += a * dy; }); return [ex, ey]; }
    /* écriture scientifique : 8,10·10⁻² ; html : avec <sup> */
    var SUP = {"-":"⁻", "0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹"};
    function sci(x, html){ if (!isFinite(x) || x === 0) return "0"; var e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995){ m /= 10; e++; }
      if (e >= -1 && e <= 2) return S.fmt(x, 2 - e);
      var ms = m.toFixed(2).replace(".", ","); if (e === 0) return ms; var es = String(e); return ms + "·10" + (html ? "<sup>" + es.replace("-", "−") + "</sup>" : es.split("").map(function(ch){ return SUP[ch]; }).join("")); }
    function inR(p, r){ return r && p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3]; }
    /* ligne de champ (monde) à partir de (x0,y0) ; sg = +1 suit E, −1 remonte E ; s'arrête sur une charge de signe opposé au sens */
    function trace(ch, x0, y0, sg, B, ds){
      var pts = [[x0, y0]], x = x0, y = y0, end = null;
      for (var i = 0; i < 900; i++){
        var e = Ef(ch, x, y), n = Math.hypot(e[0], e[1]); if (n < 1e-3) break;
        var mx = x + sg * e[0] / n * ds / 2, my = y + sg * e[1] / n * ds / 2, e2 = Ef(ch, mx, my), n2 = Math.hypot(e2[0], e2[1]); if (n2 < 1e-3) break;
        x += sg * e2[0] / n2 * ds; y += sg * e2[1] / n2 * ds; pts.push([x, y]);
        if (x < B[0] || x > B[1] || y < B[2] || y > B[3]){ end = "bord"; break; }
        for (var j = 0; j < ch.length; j++) if (ch[j].q * sg < 0 && Math.hypot(x - ch[j].x, y - ch[j].y) < B[4]){ end = j; pts.push([ch[j].x, ch[j].y]); break; }
        if (end !== null) break;
      }
      return {pts:pts, end:end};
    }
    function lines(L){
      var key = [q1.value, q2.value, st.P[0][0], st.P[0][1], st.P[1][0], st.P[1][1], L.s, L.bw, L.bh].join("|");
      if (st.cache && st.cache.key === key) return st.cache;
      var ch = charges(), B = [-L.bw - 0.05, L.bw + 0.05, -L.bh - 0.05, L.bh + 0.05, 12 / L.s], r0 = 17 / L.s, ds = 3 / L.s, out = [], starts = [];
      ch.forEach(function(z, i){
        var n = Math.max(2, Math.round(4 * Math.abs(z.q))), o = ch[1 - i], base = o ? Math.atan2(o.y - z.y, o.x - z.x) : 0, sg = z.q > 0 ? 1 : -1;
        for (var j = 0; j < n; j++){
          var a = base + 2 * Math.PI * (j + 0.5) / n, x0 = z.x + r0 * Math.cos(a), y0 = z.y + r0 * Math.sin(a), t = trace(ch, x0, y0, sg, B, ds);
          if (sg < 0 && typeof t.end === "number") continue;   /* déjà tracée depuis la charge + */
          if (sg < 0) t.pts.reverse();   /* toujours dans le sens de E */
          out.push(t.pts); var rel = Math.atan2(Math.sin(a - base), Math.cos(a - base)); starts.push({pts:t.pts, sg:sg, toq:typeof t.end === "number", off:Math.abs(rel) > 0.55});
        }
      });
      st.cache = {key:key, L:out, starts:starts, ch:ch}; return st.cache;
    }
    function spawn(){ var cc = st.cache; st.trail = []; st.age = 0; if (!cc || !cc.starts.length){ st.tp = null; return; }
      /* on part du début d'une ligne déjà tracée : la charge test suit exactement cette ligne */
      var pool = cc.starts.filter(function(z){ return z.sg > 0 && z.toq && z.off; }); if (!pool.length) pool = cc.starts.filter(function(z){ return z.sg > 0 && z.toq; }); if (!pool.length) pool = cc.starts.filter(function(z){ return z.sg > 0; }); if (!pool.length) pool = cc.starts; var n = pool.length; st.k = (st.k || 0) + 1; st.line = Math.floor(((st.k * 0.618034 + 0.31) % 1) * n); var s0 = pool[st.line].pts[0]; st.tp = [s0[0], s0[1]]; }
    c.pointer(function(type, p){
      if (!G) return;
      var hit = null, i;
      if (st.tp){ var t0p = G.w2s(st.tp); if (Math.hypot(p.x - t0p[0], p.y - t0p[1]) < 13) hit = "t"; }
      for (i = 0; i < 2 && !hit; i++){ var sp = G.w2s(st.P[i]); if (Math.hypot(p.x - sp[0], p.y - sp[1]) < 24) hit = "q" + i; }
      if (!hit && st.tp){ var tp = G.w2s(st.tp); if (Math.hypot(p.x - tp[0], p.y - tp[1]) < 20) hit = "t"; }
      if (!hit && inR(p, G.gr)) hit = "g";
      if (type === "move"){ c.cv.style.cursor = hit === "g" ? "ew-resize" : hit ? "grab" : "default"; return; }
      if (type === "down"){ st.drag = hit; if (hit) demo.stop(); }
      if ((type === "down" || type === "drag") && st.drag){
        if (st.drag === "g"){ d.set(Math.round(D.clamp((p.x - G.gl) / (G.gr2 - G.gl) * 2, 0.2, 2) * 20) / 20); place(); }
        else {
          var w = G.s2w(p.x, p.y); w[0] = D.clamp(w[0], -G.bw + 0.12, G.bw - 0.12); w[1] = D.clamp(w[1], -G.bh + 0.12, G.bh - 0.12);
          if (st.drag === "t"){ st.tp = w; st.trail = []; st.age = 0; }
          else { var j = st.drag === "q0" ? 0 : 1, o = st.P[1 - j], dx = w[0] - o[0], dy = w[1] - o[1], L = Math.hypot(dx, dy) || 1e-6, dd = D.clamp(L, 0.2, 2);
            st.P[j] = [o[0] + dx / L * dd, o[1] + dy / L * dd]; d.set(Math.round(dd * 100) / 100); st.cache = null; }
        }
        k.redraw();
      }
      if (type === "up") st.drag = null;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, i;
      c.clear(); D.bg(ctx, W, H, 24);
      var a = q1.value, b = q2.value, dd = d.value, F = KC * Math.abs(a * b) * 1e-12 / (dd * dd), attr = a * b < 0;
      /* carte du haut */
      var phase = st.ph || "", th = hdrThree(ctx, W, ["F = 9,99·10⁻² N"], ["répulsion · F = k·|q₁·q₂|/d² · d = 0,45 m"], ["d × 2 → F ÷ 4"]);
      var ch = hdrDraw(ctx, W, th, F > 0 ? "F = " + sci(F) + " N" : "F = 0 N", F > 0 ? (attr ? "attraction" : "répulsion") + " · F = k·|q₁·q₂|/d² · d = " + S.fmt(dd, 2) + " m" : "une charge est nulle : aucune force", phase, {ms:15});
      /* zones : carte du champ, puis graphique F(d) */
      var gh = mob ? 138 : Math.max(118, Math.round(H * 0.25)), fx = 10, fy = 10 + ch + 10, fw = W - 20, fh = H - fy - 10 - gh - 10;
      D.card(ctx, fx, fy, fw, fh, {fill:"rgba(255,255,255,.92)"});
      var s = Math.min(fw / 3.5, fh / 2.25), cx = fx + fw / 2, cy = fy + fh / 2, bw = (fw / 2 - 6) / s, bh = (fh / 2 - 6) / s;
      function w2s(q){ return [cx + q[0] * s, cy - q[1] * s]; }
      G = {w2s:w2s, s2w:function(x, y){ return [(x - cx) / s, (cy - y) / s]; }, bw:bw, bh:bh};
      /* les charges restent dans le cadre (changement de taille du canevas) */
      for (i = 0; i < 2; i++){ var P = st.P[i]; if (Math.abs(P[0]) > bw - 0.1 || Math.abs(P[1]) > bh - 0.1){ st.P[i] = [D.clamp(P[0], -bw + 0.1, bw - 0.1), D.clamp(P[1], -bh + 0.1, bh - 0.1)]; st.cache = null; } }
      var LL = lines({s:s, bw:bw, bh:bh}), chs = LL.ch;
      ctx.save(); D.rr(ctx, fx + 1, fy + 1, fw - 2, fh - 2, 11); ctx.clip();
      /* grille de vecteurs champ (facultative) */
      if (grid.value && chs.length){ var stp = mob ? 34 : 38;
        for (var gx0 = fx + stp / 2; gx0 < fx + fw; gx0 += stp) for (var gy0 = fy + stp / 2; gy0 < fy + fh; gy0 += stp){
          var ww = G.s2w(gx0, gy0), near = chs.some(function(z){ return Math.hypot(ww[0] - z.x, ww[1] - z.y) < 22 / s; }); if (near) continue;
          var e = Ef(chs, ww[0], ww[1]), en = Math.hypot(e[0], e[1]); if (en < 1) continue;
          var al = D.clamp(0.25 + 0.18 * Math.log10(en / 1e3), 0.2, 0.9), Lg = stp * 0.36;
          D.arrow(ctx, gx0 - e[0] / en * Lg, gy0 + e[1] / en * Lg, gx0 + e[0] / en * Lg, gy0 - e[1] / en * Lg, "rgba(15,122,92," + al.toFixed(2) + ")", 1.6, 6); } }
      /* lignes de champ : traits continus, une flèche au milieu */
      LL.L.forEach(function(pts){
        if (pts.length < 3) return;
        var sp = pts.map(w2s); D.line(ctx, sp, "#7d8ba0", 1.4);
        var tot = 0, seg = []; for (var j = 1; j < sp.length; j++){ var l = Math.hypot(sp[j][0] - sp[j - 1][0], sp[j][1] - sp[j - 1][1]); seg.push(l); tot += l; }
        if (tot < 40) return;
        var tgt = tot * 0.5, acc = 0; for (j = 0; j < seg.length; j++){ if (acc + seg[j] >= tgt){ var A = sp[j], Bq = sp[j + 1], an = Math.atan2(Bq[1] - A[1], Bq[0] - A[0]); ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(an); ctx.fillStyle = "#5f6b7a"; ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-4, -4.2); ctx.lineTo(-4, 4.2); ctx.closePath(); ctx.fill(); ctx.restore(); break; } acc += seg[j]; }
      });
      /* trace de la charge test */
      if (st.trail.length > 1){ for (i = 1; i < st.trail.length; i++){ var t0 = w2s(st.trail[i - 1]), t1 = w2s(st.trail[i]); ctx.strokeStyle = "rgba(196,176,110," + ((0.12 + 0.45 * i / st.trail.length) * (st.ph ? 0.4 : 1)).toFixed(3) + ")"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(t0[0], t0[1]); ctx.lineTo(t1[0], t1[1]); ctx.stroke(); } ctx.lineCap = "butt"; }
      ctx.restore();
      /* forces de Coulomb : même valeur, sens opposés ; longueur ∝ F (référence : F à d = 0,7 m) */
      var p1 = w2s(st.P[0]), p2 = w2s(st.P[1]), ux = (p2[0] - p1[0]) / (Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) || 1), uy = (p2[1] - p1[1]) / (Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) || 1);
      var sep = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), rb = D.clamp(sep / 2 - 2, 7, 14);
      /* forces de Coulomb : longueur proportionnelle à F (30 px pour 0,081 N), F₂/₁ sous l'axe, F₁/₂ au-dessus ; au-delà de 130 px, flèche plafonnée */
      var unsc = false;
      if (F > 0){ var ks = s / 118, Lf = 30 * F / 0.081 * ks, sg1 = attr ? 1 : -1, nx = -uy, ny = ux, off = 26;
        if (ny < 0){ nx = -nx; ny = -ny; }
        if (Lf > 130 * ks){ Lf = 130 * ks; unsc = true; } if (Lf < 6){ Lf = 6; unsc = true; }
        [[p1, sg1, "F_{2/1}", p2, 1], [p2, -sg1, "F_{1/2}", p1, -1]].forEach(function(f){ var o2 = off * f[4], x0 = f[0][0] + nx * o2, y0 = f[0][1] + ny * o2, x1 = x0 + ux * f[1] * Lf, y1 = y0 + uy * f[1] * Lf;
          D.arrow(ctx, x0, y0, x1, y1, D.ORANGE, 3.4, Math.min(11, Lf * 0.9));
          /* étiquette : au bout le plus éloigné de l'autre charge, un peu plus loin de l'axe */
          var far = Math.hypot(x0 - f[3][0], y0 - f[3][1]) > Math.hypot(x1 - f[3][0], y1 - f[3][1]) ? [x0, y0] : [x1, y1], away = far[0] === x0 && far[1] === y0 ? -f[1] : f[1];
          var tx = far[0] + ux * away * 22 + nx * f[4] * 12, ty = far[1] + uy * away * 22 + ny * f[4] * 12;
          D.T(ctx, f[2], tx, ty + 1, {s:13, w:800, c:"#b45309", halo:"#ffffff"}); }); }
      /* charge test et vecteur champ */
      var Et = 0;
      if (st.tp){ var tp = w2s(st.tp), e2 = Ef(chs, st.tp[0], st.tp[1]); Et = Math.hypot(e2[0], e2[1]);
        ctx.save(); if (st.ph) ctx.globalAlpha = 0.35;
        if (Et > 0){ var ex = tp[0] + e2[0] / Et * 46, ey = tp[1] - e2[1] / Et * 46, lx = tp[0] + e2[0] / Et * 60, ly = tp[1] - e2[1] / Et * 60;
          D.arrow(ctx, tp[0], tp[1], ex, ey, D.GREEN, 2.8, 10);
          var nearQ = [p1, p2].some(function(q){ return Math.hypot(lx - q[0], ly - q[1]) < 58; });
          if (!nearQ && lx > fx + 10 && lx < fx + fw - 10 && ly > fy + 10 && ly < fy + fh - 10) D.T(ctx, "E", lx, ly, {s:14, w:800, c:D.GREEN, halo:"#ffffff"}); }
        D.shadow(ctx, tp[0] + 1, tp[1] + 9, 8, 2.5, 0.2); D.ball(ctx, tp[0], tp[1], 8, "#e8b21e"); D.raw(ctx, function(){ D.T(ctx, "+", tp[0], tp[1] + 0.5, {s:11, w:800, c:"#5a3d00"}); });
        ctx.restore(); G.tpS = tp; }
      /* charges : boules en volume */
      [[st.P[0], a, "q₁"], [st.P[1], b, "q₂"]].forEach(function(z){ var p = w2s(z[0]), col = z[1] > 0 ? D.RED : z[1] < 0 ? D.BLUE : "#8a95a3";
        D.shadow(ctx, p[0] + 2, p[1] + rb + 2, rb + 1, 4, 0.22); D.ball(ctx, p[0], p[1], rb, col);
        D.raw(ctx, function(){ D.T(ctx, z[1] > 0 ? "+" : z[1] < 0 ? "−" : "0", p[0], p[1] + 1, {s:17, w:800, c:"#ffffff"}); });
        var lab = z[2] + " = " + S.fmt(z[1], 1) + " µC", up = z[2] === "q₁", ly = up ? (p[1] - 50 < fy + 12 ? p[1] + 52 : p[1] - 50) : (p[1] + 52 > fy + fh - 10 ? p[1] - 50 : p[1] + 52);
        D.tag(ctx, lab, D.clamp(p[0], fx + D.tagW(ctx, lab, {s:11}) / 2 + 4, fx + fw - D.tagW(ctx, lab, {s:11}) / 2 - 4), ly, {s:11, c:col === "#8a95a3" ? D.MUT : z[1] > 0 ? "#a3271f" : D.BLUE}); });
      /* légende de la carte */
      var lg = "E est tangent aux lignes de champ";
      D.tag(ctx, st.tp && Et > 0 ? (mob ? "" : "charge test : ") + "E = " + sci(Et) + " N/C" : "pas de champ", fx + 8, fy + 16, {s:11, a:"left", c:D.GREEN, dot:"#e8b21e"});
      if (!mob) D.T(ctx, lg, fx + fw - 10, fy + fh - 12, {s:11, w:700, a:"right", c:D.MUT});
      if (unsc) D.T(ctx, "flèches F non à l'échelle", fx + 10, fy + fh - 12, {s:11, w:700, a:"left", c:"#9a5a0e"});
      if (!demo.on && !st.drag && !st.touched) D.T(ctx, mob ? "attrape une charge" : "attrape une charge ou la charge test", fx + fw - 10, fy + 16, {s:11, w:700, a:"right", c:D.MUT});
      /* graphique F(d) */
      var gx = 10, gy = fy + fh + 10, gw = W - 20;
      D.card(ctx, gx, gy, gw, gh);
      var gl = gx + 66, gr2 = gx + gw - 18, gt = gy + 32, gb = gy + gh - 24, F1 = KC * Math.abs(a * b) * 1e-12, Fmax = Math.max(F1 * 4.4, F * 1.2);
      G.gr = [gx, gy, gw, gh]; G.gl = gl; G.gr2 = gr2;
      function GX(x){ return gl + x / 2 * (gr2 - gl); } function GY(f){ return gb - f / Fmax * (gb - gt); }
      D.T(ctx, "F (N) selon la distance d (m)", gx + 12, gy + 15, {s:12, w:800, a:"left", c:D.MUT});
      ctx.strokeStyle = D.LINE; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gl, gb + 0.5); ctx.lineTo(gr2, gb + 0.5); ctx.moveTo(gl - 0.5, gt - 4); ctx.lineTo(gl - 0.5, gb); ctx.stroke();
      [0, 0.5, 1, 1.5, 2].forEach(function(x){ D.T(ctx, S.fmt(x, x % 1 ? 1 : 0), GX(x), gb + 11, {s:11, w:700, c:D.MUT, a:x === 2 ? "right" : "center"}); });
      if (F1 > 0){
        D.T(ctx, sci(Fmax), gl - 5, gt, {s:11, w:700, c:D.MUT, a:"right"}); D.T(ctx, "0", gl - 5, gb, {s:11, w:700, c:D.MUT, a:"right"});
        ctx.save(); ctx.beginPath(); ctx.rect(gl, gt - 2, gr2 - gl, gb - gt + 2); ctx.clip();
        var cv = []; for (i = 0; i <= 90; i++){ var x = 0.2 + 1.8 * i / 90; cv.push([GX(x), GY(F1 / (x * x))]); } D.line(ctx, cv, D.ORANGE, 2.4); ctx.restore();
        if (2 * dd <= 2.001){ D.line(ctx, [[GX(2 * dd), gb], [GX(2 * dd), GY(F / 4)]], "rgba(26,95,168,.55)", 1.2, [3, 3]); D.ball(ctx, GX(2 * dd), GY(F / 4), 4, D.BLUE);
          D.T(ctx, "2d : F ÷ 4", GX(2 * dd) + (GX(2 * dd) > gr2 - 70 ? -6 : 6), GY(F / 4) - 12, {s:11, w:800, c:D.BLUE, a:GX(2 * dd) > gr2 - 70 ? "right" : "left", halo:"#ffffff"}); }
        var yF = Math.max(gt, GY(F)); D.line(ctx, [[GX(dd), gb], [GX(dd), yF]], "rgba(224,138,30,.6)", 1.2, [3, 3]); D.grip(ctx, GX(dd), yF, D.ORANGE, 6.5);
        var dl = "d = " + S.fmt(dd, 2) + " m", dlw = D.tagW(ctx, dl, {s:11}), dlx = D.clamp(GX(dd), gl + dlw / 2, gr2 - dlw / 2), dly = yF - 18 < gy + 26 ? yF + 18 : yF - 18; D.tag(ctx, dl, dlx, dly, {s:11, c:"#9a5a0e"});
      } else D.T(ctx, "une charge est nulle : F = 0 quelle que soit d", (gl + gr2) / 2, (gt + gb) / 2, {s:12, w:700, c:D.MUT});
      /* lectures */
      ro.set(0, F > 0 ? sci(F, true) + " N" : "0 N"); ro.set(1, F === 0 ? "—" : attr ? "attraction" : "répulsion");
      ro.set(2, F > 0 ? sci(F / 4, true) + " N" : "0 N"); ro.set(3, F > 0 ? sci(F * 4, true) + " N" : "0 N"); ro.set(4, st.tp && Et > 0 ? sci(Et, true) + " N/C" : "—");
      nt.set(F === 0 ? "Une des charges est nulle : aucune force, et seule l'autre charge crée un champ." : "F = k·|q₁·q₂|/d² = 9,0·10⁹ × " + S.fmt(Math.abs(a * b), 2) + "·10<sup>−12</sup> / " + S.fmt(dd, 2) + "² = " + sci(F, true) + " N, la même sur les deux charges." + (Math.abs(a) !== Math.abs(b) ? " Les charges sont inégales : il part plus de lignes de la plus grande, mais les deux forces ont la même valeur." : ""), "");
    }
    k.draw(render);
    /* démonstration : d = 1 m, puis 2 m (F ÷ 4), puis 0,5 m (F × 4) ; la charge test suit les lignes en continu */
    function dAt(t){ if (t < 3) return 1; if (t < 5) return D.lerp(1, 2, D.ease((t - 3) / 2)); if (t < 8.5) return 2; if (t < 10.5) return D.lerp(2, 0.5, D.ease((t - 8.5) / 2)); if (t < 14) return 0.5; if (t < 16) return D.lerp(0.5, 1, D.ease((t - 14) / 2)); return 1; }
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt; var cy = st.dt % 17, nv = Math.round(dAt(cy) * 100) / 100;
        if (Math.abs(nv - d.value) > 1e-9){ d.set(nv); place(); }
        st.ph = cy >= 5 && cy < 8.5 ? "d × 2 → F ÷ 4" : cy >= 10.5 && cy < 14 ? "d ÷ 2 → F × 4" : ""; }
      else st.ph = "";
      if (st.drag && st.drag !== "g") st.touched = true;
      /* charge test : avance le long de E (vitesse d'affichage constante), repart d'une charge + au bout de la ligne */
      if (G && st.cache && st.drag !== "t"){
        var chs = st.cache.ch, sp = 0.85 * Math.min(1, 140 / (G.w2s([1, 0])[0] - G.w2s([0, 0])[0])), n = 6, ok = true;
        if (!st.tp) spawn();
        if (st.tp){
          for (var i = 0; i < n && ok; i++){ var e = Ef(chs, st.tp[0], st.tp[1]), en = Math.hypot(e[0], e[1]); if (en < 1){ ok = false; break; }
            st.tp[0] += e[0] / en * sp * dt / n; st.tp[1] += e[1] / en * sp * dt / n;
            if (Math.abs(st.tp[0]) > G.bw + 0.1 || Math.abs(st.tp[1]) > G.bh + 0.1) ok = false;
            chs.forEach(function(z){ if (z.q < 0 && Math.hypot(st.tp[0] - z.x, st.tp[1] - z.y) < 0.09) ok = false; }); }
          st.age += dt; st.trail.push([st.tp[0], st.tp[1]]); if (st.trail.length > 70) st.trail.shift();
          if (!ok || st.age > 14) spawn();
        }
      }
      render();
    });
    lp.play();
  }
});

/* <v8 p5-c08-charge-essai> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 3 (schéma plat animé) : deux charges en grand, le champ en chaque point, la somme E₁ + E₂ au point P et la valeur de E tracée juste dessous, à la même échelle */
var H = 620, KC = 9e9, CE1 = "#1a5fa8", CE2 = "#b85f00", CE = "#0f7a5c", CF = "#6236c4", CP = "#c8372d", CM = "#1f5fbf";
SFA.sim({
  id: "p5-c08-charge-essai", ch: "c08", tag: "Vecteurs",
  titre: "Charge d'essai : le champ est une somme de vecteurs",
  resume: "Promène une charge d'essai près de deux charges : les flèches E₁ et E₂ s'additionnent, et il existe un point où elles s'annulent.",
  but: "Fais glisser la charge d'essai P. Les flèches E₁ et E₂ s'additionnent en E ; la courbe du bas donne la valeur de E le long du pointillé. Cherche le point où E = 0, puis recommence avec d'autres charges. Lâche enfin la charge : elle part sous l'effet de F = q·E.",
  aRetenir: "Une charge source Q crée en un point à la distance r un champ de valeur E = k·|Q|/r², qui s'éloigne d'une charge + et pointe vers une charge −. Le champ total est la somme vectorielle E = E₁ + E₂ ; une charge d'essai q y subit F = q·E (même sens que E si q > 0, sens opposé si q < 0).",
  piege: "Champ ne veut pas dire force : le champ existe même sans charge d'essai, et il ne dépend pas de q. Un point où E = 0 n'est pas un point « sans charges autour » : les deux contributions s'y compensent exactement. Avec deux charges de signes contraires, ce point est en dehors du segment, du côté de la plus petite charge.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.5, T0 = 0, G = {}, drag = false, rel = null, fq = false, v = {a: 3, b: 3, x: 0.25, y: 0.35}, z = {h: 1, v: 0.62, c: 0.65};
    var q1 = k.slider("Charge q₁ (à gauche)", -5, 5, 0.5, 3, "µC", stop), q2 = k.slider("Charge q₂ (à droite)", -5, 5, 0.5, 3, "µC", stop), qt = k.slider("Charge d'essai q", -5, 5, 0.5, 1, "nC", function(){ stop(1); fq = true; }), xt = k.slider("Position x de la charge d'essai", -1.5, 1.5, 0.01, 0.25, "m", stop), yt = k.slider("Position y de la charge d'essai", -0.9, 0.9, 0.01, 0.35, "m", stop);
    k.button("Aller au point où E = 0", function(){ stop(1); var p = zero(); if (p && Math.abs(p[0]) <= 1.5){ v.x = p[0]; v.y = 0; xt.set(Math.round(p[0] * 100) / 100); yt.set(0); } else perdu = 4; }, true);
    k.button("Lâcher la charge d'essai", function(){ stop(1); rel = {x: v.x, y: v.y, vx: 0, vy: 0, tr: [[v.x, v.y]], t: 0, end: ""}; });
    k.button("4 µC et −1 µC", function(){ stop(1); q1.set(4); q2.set(-1); v.a = 4; v.b = -1; });
    var demo = D.demo(k, function(){ rel = null; fq = false; qt.set(1); drive(0); }), ro = k.readouts(["E₁", "E₂", "E total", "Force F = q·E", "Direction de E (depuis l'axe x)"]), nt = D.note(k), perdu = 0;
    function stop(g){ demo.stop(); rel = null; if (g !== 1 || !fini()) lire(); }
    function fini(){ return Math.abs(v.x - xt.value) < 0.0051 && Math.abs(v.y - yt.value) < 0.0051 && v.a === +q1.value && v.b === +q2.value; }
    function lire(){ v = {a: +q1.value, b: +q2.value, x: +xt.value, y: +yt.value}; }
    /* point de l'axe où les deux champs se compensent */
    function zero(){ var a = Math.sqrt(Math.abs(v.a)), b = Math.sqrt(Math.abs(v.b)); if (!a || !b) return null; if (v.a * v.b > 0) return [-0.5 + a / (a + b)]; return Math.abs(a - b) < 1e-9 ? null : a > b ? [0.5 + b / (a - b)] : [-0.5 - a / (b - a)]; }
    function e1(x, y, xs, q){ var dx = x - xs, r2 = dx * dx + y * y + 1e-6, w = KC * q * 1e-9 / (r2 * Math.sqrt(r2)); return [w * dx, w * y]; }   /* en kN/C */
    function champ(x, y){ var a = e1(x, y, -0.5, v.a), b = e1(x, y, 0.5, v.b); return [a[0] + b[0], a[1] + b[1]]; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ var s = Math.sin(D.u(t, 0, 3.2) * 6.2832) * 0.10; v = {a: va(t, [[14.6, 3], [15.8, 4], [26.9, 4], [27.5, 3]]), b: va(t, [[14.6, 3], [15.8, 1], [26.9, 1], [27.5, 3]]), x: va(t, [[7.4, 0.25], [9.8, 0], [16, 0], [17.8, 1 / 6], [26.9, 1 / 6], [27.5, 0.25]]) + s, y: va(t, [[7.4, 0.35], [9.8, 0], [26.9, 0], [27.5, 0.35]]) + s * 0.6};
      q1.set(Math.round(v.a * 2) / 2); q2.set(Math.round(v.b * 2) / 2); xt.set(Math.round(v.x * 100) / 100); yt.set(Math.round(v.y * 100) / 100); }
    var TI = [[0, "Où le champ est-il nul ?", ""],
      [3.4, "En P, deux champs s'additionnent", ["chaque charge + pousse de son côté : E est la somme des flèches", "E est la somme des deux flèches"]],
      [10, [["Au milieu : "], ["E = 0", CE]], ["E₁ et E₂ : 108 kN/C chacun, en sens opposés", "108 kN/C contre 108 kN/C"]],
      [14.4, "Et avec 4 µC contre 1 µC ?", ""],
      [18, [["E = 0 "], ["à 67 cm de q_{1}", CE]], ["charge 4 fois plus grande : 2 fois plus loin d'elle", "charge × 4, distance × 2"]],
      [22.4, [["Nul là où "], ["E₁ et E₂", CE], [" s'annulent"]], ["même valeur, sens opposés, plus près de la petite charge", "même valeur, sens opposés"]]];
    c.pointer(function(type, q){ var p = V.pt(q); if (!G.X) return; var P = Math.hypot(p.x - G.px, p.y - G.py) < 34, g = p.y > G.gt - 10 && p.y < G.gb + 16; if (type === "move"){ c.cv.style.cursor = P ? "grab" : g ? "ew-resize" : "default"; return; }
      if (type === "down" && (P || g)){ stop(); drag = P ? "p" : "g"; } if (drag && (type === "drag" || type === "down" && drag === "g")){ var x = D.clamp(G.ix(p.x), -1.5, 1.5), y = D.clamp(G.iy(p.y), -0.9, 0.9), m = zero(); if (drag === "p"){ if (Math.abs(y) < 0.035) y = 0; v.y = y; yt.set(Math.round(y * 100) / 100); } if (m && Math.abs(v.y) < 1e-6 && Math.abs(x - m[0]) < 0.022) x = m[0]; v.x = x; xt.set(Math.round(x * 100) / 100); } if (type === "up") drag = false; });
    function nom(ctx, t, x, y, col, s){ s = s || 17; D.T(ctx, t, x, y, {s: s, w: 800, c: col, halo: true}); var w = D.tw(ctx, t, s, 800) * 0.5 + 1; D.raw(ctx, function(){ D.arrow(ctx, x - w, y - s * 0.78, x + w + 2, y - s * 0.78, D.nt(ctx, col), 1.7, 5.5); }); }
    function charge(ctx, x, y, q, n, mob){ var col = q > 0 ? CP : q < 0 ? CM : "#8a95a3", r = (mob ? 15 : 19) + 2.6 * Math.abs(q); D.raw(ctx, function(){ D.disc(ctx, x, y, r + 7, D.rgba(col, 0.16)); D.disc(ctx, x, y, r, col); ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r - 3.5, 0, 6.2832); ctx.stroke(); var e = r * 0.44; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); if (q){ ctx.moveTo(x - e, y); ctx.lineTo(x + e, y); } if (q > 0){ ctx.moveTo(x, y - e); ctx.lineTo(x, y + e); } ctx.stroke(); });
      D.T(ctx, n + " = " + (q > 0 ? "+" : "") + D.nz(Math.round(q * 2) / 2, 1) + " µC", x, y + r + 20, {s: mob ? 14.5 : 16, w: 800, c: q ? col : D.MUT, halo: true}); return r; }
    function kn(e){ return e >= 99.5 ? D.fx(e, 0) : e >= 9.95 ? D.fx(e, 1) : D.fx(e, 2); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), px = rel ? rel.x : v.x, py = rel ? rel.y : v.y, a = e1(px, py, -0.5, v.a), b = e1(px, py, 0.5, v.b), e = [a[0] + b[0], a[1] + b[1]], n1 = Math.hypot(a[0], a[1]), n2 = Math.hypot(b[0], b[1]), n = Math.hypot(e[0], e[1]), nul = Math.max(n1, n2) > 1 && n < 0.01 * Math.max(n1, n2), q = +qt.value;
      var hT = function(s){ return s.replace("E₁", "E_{1}"); };
      if (on && !h[2]){ var sq = mob ? 24 : 31; while (sq > 16 && D.tw(ctx, h[1], sq, 800) > W - 44) sq -= 0.5; D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= D.u(t, h[0], h[0] + 0.3); D.T(ctx, h[1], W / 2, 47, {s: sq, w: 800}); ctx.restore(); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, rel ? [["Lâchée, "], ["elle accélère", CF]] : nul ? [["E = 0", CE], [" : les flèches s'annulent"]] : [["E = " + kn(n) + " kN/C", CE], [" en P"]], perdu > 0 ? [zero() ? "le point nul est à x = " + D.nz(zero()[0], 1) + " m, hors de la carte" : "avec ces charges, E n'est nul nulle part", "pas de point nul ici"] : rel ? [rel.end || "la charge lâchée part sous l'effet de F = q·E", "F = q·E la met en mouvement"] : nul ? ["E₁ et E₂ : " + kn(n1) + " kN/C chacun, sens opposés", kn(n1) + " kN/C, sens opposés"] : ["E₁ = " + kn(n1) + " kN/C et E₂ = " + kn(n2) + " kN/C : on additionne les flèches", "E₁ = " + kn(n1) + " ; E₂ = " + kn(n2) + " kN/C"]);
      /* scène : même échelle horizontale que la courbe du bas */
      var x0 = 10, x1 = W - 10, y0 = 92, y1 = 432, s = Math.min((x1 - x0) / (2 * z.h), (y1 - y0) / (2 * z.v), (y1 - y0) * 0.6 / z.v), cx = W / 2, cy = y0 + (y1 - y0) * z.c, X = G.X = function(x){ return cx + x * s; }, Y = function(y){ return cy - y * s; }; G.ix = function(p){ return (p - cx) / s; }; G.iy = function(p){ return (cy - p) / s; };
      D.card(ctx, x0, y0, x1 - x0, y1 - y0);
      ctx.save(); D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 12); ctx.clip();
      /* carte du champ : un trait fléché par point, d'autant plus marqué que E est grand */
      var pas = mob ? 27 : 32, i, j, LM = mob ? 15 : 18, cc = dk ? "130,175,235" : "70,100,150"; D.raw(ctx, function(){ ctx.lineCap = "round"; for (i = Math.ceil((x0 - cx) / pas - 0.5); cx + (i + 0.5) * pas < x1; i++) for (j = Math.ceil((y0 - cy) / pas - 0.5); cy + (j + 0.5) * pas < y1; j++){ var xx = cx + (i + 0.5) * pas, yy = cy + (j + 0.5) * pas, f = champ(G.ix(xx), G.iy(yy)), m = Math.hypot(f[0], f[1]); if (m < 0.5) continue; var ux = f[0] / m, uy = -f[1] / m, al = D.clamp(0.16 + 0.34 * Math.log10(1 + m / 12), 0.12, 0.75), w = D.clamp(1 + 0.8 * Math.log10(1 + m / 20), 1, 2.3), l = LM * D.clamp(0.45 + m / 120, 0.45, 1) / 2; if (Math.hypot(xx - X(-0.5), yy - Y(0)) < 44 || Math.hypot(xx - X(0.5), yy - Y(0)) < 44 || yy > Y(0) && yy < Y(0) + 66 && Math.min(Math.abs(xx - X(-0.5)), Math.abs(xx - X(0.5))) < 56) continue; var gl = 0.5 + 0.5 * Math.sin(T0 * 2.4 - Math.min(Math.hypot(xx - X(-0.5), yy - Y(0)), Math.hypot(xx - X(0.5), yy - Y(0))) * 0.05); al *= 0.72 + 0.4 * gl;
          ctx.strokeStyle = ctx.fillStyle = "rgba(" + cc + "," + al.toFixed(3) + ")"; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(xx - ux * l, yy - uy * l); ctx.lineTo(xx + ux * (l - 3), yy + uy * (l - 3)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(xx + ux * (l + 2), yy + uy * (l + 2)); ctx.lineTo(xx + ux * (l - 4) - uy * 3.4, yy + uy * (l - 4) + ux * 3.4); ctx.lineTo(xx + ux * (l - 4) + uy * 3.4, yy + uy * (l - 4) - ux * 3.4); ctx.fill(); } });
      D.line(ctx, [[x0, Y(py)], [x1, Y(py)]], D.rgba(CE, 0.55), 1.5, [6, 5]);
      D.line(ctx, [[X(px), Y(py)], [X(px), y1]], D.rgba(CE, 0.55), 1.5, [6, 5]);
      charge(ctx, X(-0.5), Y(0), v.a, "q_{1}", mob); charge(ctx, X(0.5), Y(0), v.b, "q_{2}", mob);
      if (rel) D.line(ctx, rel.tr.map(function(p){ return [X(p[0]), Y(p[1])]; }), CF, 2.4);
      /* flèches au point P : échelle fixe dans la démo, adaptée ensuite si elles sortent */
      var PX = G.px = X(px), PY = G.py = Y(py), sc = mob ? 0.47 : 0.58, u = 1, big = Math.max(n1, n2, n); if (!on) while (big * sc / u > (mob ? 92 : 118)) u *= 2; if (!on) while (big * sc / u < (mob ? 42 : 52) && u > 1 / 64) u /= 2; if (!on) for (i = 0; i < 3; i++){ var f9 = [a, b, e][i], m9 = Math.hypot(f9[0], f9[1]) || 1, ux9 = f9[0] / m9, uy9 = -f9[1] / m9, lib = Math.min(ux9 > 0.01 ? (x1 - 34 - PX) / ux9 : ux9 < -0.01 ? (x0 + 34 - PX) / ux9 : 1e9, uy9 > 0.01 ? (y1 - 30 - PY) / uy9 : uy9 < -0.01 ? (y0 + 34 - PY) / uy9 : 1e9); lib = Math.max(26, lib); while (m9 * sc / u > lib) u *= 2; } sc /= u; var ap = D.ease(on ? D.u(t, 0.2, 0.8) : 1);
      function fl(f, col, w, d, nm, side){ var m = Math.hypot(f[0], f[1]), L = m * sc * ap; if (L < 2) return; var ux = f[0] / m, uy = -f[1] / m, ox = -uy * d, oy = ux * d, tx = PX + ox + ux * L, ty = PY + oy + uy * L; D.raw(ctx, function(){ D.arrow(ctx, PX + ox, PY + oy, tx, ty, dk ? "#101a2b" : "#ffffff", w + 3.4, 15 + w); }); D.arrow(ctx, PX + ox, PY + oy, tx, ty, col, w, 10 + w); if (nm && par && f !== e && !mm) NM.push([nm, D.clamp(PX + ux * Math.max(30, L * 0.72), x0 + 18, x1 - 18), PY - 17, col]); else if (nm && L > 9) NM.push([nm, D.clamp(tx + ux * 15 - uy * (side || 0), x0 + 22, x1 - 22), D.clamp(ty + uy * 15 + ux * (side || 0), y0 + 22, y1 - 16), col]); }
      var NM = [], par = Math.abs(a[0] * b[1] - a[1] * b[0]) < 0.02 * (n1 * n2 + 1e-9), mm = a[0] * b[0] + a[1] * b[1] > 0;
      if (!rel && n1 > 0.1 && n2 > 0.1 && !par && ap > 0.9){ var A = [PX + a[0] * sc, PY - a[1] * sc], B = [PX + b[0] * sc, PY - b[1] * sc], C = [PX + e[0] * sc, PY - e[1] * sc]; D.line(ctx, [A, C], CE2, 1.7, [5, 4]); D.line(ctx, [B, C], CE1, 1.7, [5, 4]); }
      if (!rel){ fl(e, CE, 5.4, 0, "E", 0); var cr = a[0] * e[1] - a[1] * e[0] > 0 ? 1 : -1; fl(a, CE1, 3.2, par && mm ? 9 : 0, "E_{1}", par ? 15 : 13 * cr); fl(b, CE2, 3.2, par && mm ? -9 : 0, "E_{2}", par ? -15 : -13 * cr); }
      if ((rel || !on && (fq || q < 0)) && q && n > 0.02){ var fs = q > 0 ? 1 : -1, LF = D.clamp(Math.abs(q) * n * sc * 0.5, 16, 70) / n / sc; fl([fs * e[0] * LF, fs * e[1] * LF], CF, 3, fs > 0 ? -8 : 0, "F", fs > 0 ? -17 : 0); }
      NM.forEach(function(m){ nom(ctx, m[0], m[1], m[2], m[3], mob ? 16 : 18); });
      if (nul && !rel){ ctx.save(); ctx.strokeStyle = CE; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(PX, PY, 17 + 1.5 * Math.sin(T0 * 4), 0, 6.2832); ctx.stroke(); ctx.restore(); D.T(ctx, "E = 0", D.clamp(PX, x0 + 40, x1 - 40), PY - 46, {s: mob ? 18 : 21, w: 800, c: CE, halo: true}); }
      if (!on && !rel) D.appel(ctx, PX, PY, 11, CF, T0); D.raw(ctx, function(){ D.disc(ctx, PX, PY, 10.5, "#ffffff"); D.disc(ctx, PX, PY, 8.5, q >= 0 ? CF : "#3f7de0"); D.line(ctx, [[PX - 4, PY], [PX + 4, PY]], "#ffffff", 2.2); if (q > 0) D.line(ctx, [[PX, PY - 4], [PX, PY + 4]], "#ffffff", 2.2); });
      if (!nul && !rel) D.T(ctx, "P", PX + (e[0] > 0 ? -18 : 18), PY + (e[1] > 0 ? 15 : -13), {s: 16, w: 800, c: CF, halo: true});
      ctx.restore();
      var ue = 100 * u, le = ue * sc; while (le > 90){ ue /= 2; le /= 2; } D.raw(ctx, function(){ D.rr(ctx, 16, 97, le + 30 + D.tw(ctx, D.nz(ue, 2) + " kN/C", 13, 700), 22, 11); ctx.fillStyle = dk ? "rgba(22,36,58,.9)" : "rgba(255,255,255,.9)"; ctx.fill(); }); D.arrow(ctx, 24, 108, 24 + le, 108, D.INK, 2.2, 8); D.T(ctx, D.nz(ue, 2) + " kN/C", 32 + le, 108.5, {s: 13, w: 700, a: "left"});
      /* courbe : valeur de E le long du pointillé */
      var gt = G.gt = 474, gb = G.gb = 580; D.card(ctx, x0, 440, x1 - x0, H - 450); var qm = Math.max(Math.abs(v.a), Math.abs(v.b)), ym = on ? 250 : Math.max(10, qm > 2 && qm <= 4 ? 250 : D.nice(75 * Math.max(0.5, qm))), L = mob ? 46 : 52, R = x1 - 14; 
      var YG = function(w){ return gb - Math.min(w, ym * 1.3) / ym * (gb - gt); }, g = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; D.raw(ctx, function(){ [0.5, 1].forEach(function(f){ D.line(ctx, [[L, YG(ym * f)], [R, YG(ym * f)]], g, 1); }); }); [0, 0.5, 1].forEach(function(f){ D.T(ctx, D.nz(ym * f, 1), L - 8, YG(ym * f), {s: 12.5, w: 600, c: D.MUT, a: "right"}); });
      var pa = z.h > 1.15 ? 1 : 0.5; for (i = -2; i <= 2; i++){ var xg = X(i * pa); if (xg > L + 6 && xg < R - 6){ D.raw(ctx, function(){ D.line(ctx, [[xg, gt], [xg, gb]], g, 1); }); D.T(ctx, D.nz(i * pa, 1) + (i === 0 ? " m" : ""), xg, gb + 12, {s: 12.5, w: 600, c: D.MUT}); } }
      ctx.save(); ctx.beginPath(); ctx.rect(L, gt - 6, R - L, gb - gt + 6); ctx.clip(); var K = [], xx; for (xx = L; xx <= R; xx += 1.5){ var f = champ(G.ix(xx), py); K.push([xx, YG(Math.hypot(f[0], f[1]))]); } D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(L, gb); K.forEach(function(p){ ctx.lineTo(p[0], p[1]); }); ctx.lineTo(R, gb); ctx.closePath(); ctx.fillStyle = D.rgba(CE, 0.10); ctx.fill(); }); D.line(ctx, K, CE, 3); ctx.restore();
      D.line(ctx, [[L, gb], [R, gb]], D.MUT, 1.4); if (PX > L && PX < R){ var yp = Math.max(gt - 2, YG(n)); D.line(ctx, [[PX, 440], [PX, yp]], D.rgba(CE, 0.55), 1.5, [6, 5]); var hs = n > ym * 1.06; if (hs) yp = gt + 12; D.dot(ctx, PX, yp, CE, 7); var rr = PX > W * 0.6; if (!nul) D.T(ctx, (hs ? "↑ " : "") + kn(n), PX + (rr ? -14 : 14), yp - (hs ? 0 : 4), {s: 15, w: 800, c: CE, a: rr ? "right" : "left", halo: true}); else D.T(ctx, "0", PX + (PX > W - 50 ? -14 : 14), gb - 14, {s: 17, w: 800, c: CE, a: PX > W - 50 ? "right" : "left", halo: true}); }
      D.T(ctx, "valeur de E sur le pointillé (kN/C)", L - 24, 457, {s: 13.5, w: 700, c: D.MUT, a: "left", halo: true});
      V.end();
      var U = function(w){ return kn(w) + " kN/C"; }; ro.set(0, U(n1)); ro.set(1, U(n2)); ro.set(2, nul ? "0" : U(n)); var Fm = Math.abs(q) * n * 1e-3; ro.set(3, nul || !q ? "0 N" : Fm >= 0.995 ? D.fx(Fm, 2) + " mN" : D.fx(Fm * 1000, Fm >= 0.0995 ? 0 : 1) + " µN"); ro.set(4, nul || n < 1e-6 ? "aucune" : D.nz(Math.atan2(e[1], e[0]) * 180 / Math.PI, 0) + "°");
      nt(rel ? "Charge lâchée : " + (q > 0 ? "q > 0, elle part dans le sens de E." : q < 0 ? "q < 0, elle part dans le sens opposé à E." : "q = 0, elle ne subit aucune force.") + " Masse et durée inventées, seule l'allure compte." : nul ? "E₁ et E₂ ont la même valeur et des sens opposés : une charge d'essai posée ici ne subit aucune force." : "k = 9,0·10⁹ N·m²/C² ; charges à x = −0,50 m et x = +0,50 m. " + (q > 0 ? "F = q·E a le sens de E car q > 0." : q < 0 ? "F = q·E est opposée à E car q < 0 ; le champ, lui, n'a pas changé." : "Sans charge d'essai (q = 0), le champ existe toujours."), nul && !on ? "ok" : ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(), i; T0 += dt; if (perdu > 0) perdu -= dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      if (rel && !rel.end){ for (i = 0; i < 20; i++){ var f = champ(rel.x, rel.y), w = qt.value * 2e-2 * dt / 20; rel.vx += f[0] * w; rel.vy += f[1] * w; var sp = Math.hypot(rel.vx, rel.vy); if (sp > 2.5){ rel.vx *= 2.5 / sp; rel.vy *= 2.5 / sp; } rel.x += rel.vx * dt / 20; rel.y += rel.vy * dt / 20; } rel.tr.push([rel.x, rel.y]); rel.t += dt; var hit = Math.min(Math.hypot(rel.x + 0.5, rel.y), Math.hypot(rel.x - 0.5, rel.y)) < 0.1; if (hit){ var xs = Math.abs(rel.x + 0.5) < Math.abs(rel.x - 0.5) ? -0.5 : 0.5, L0 = rel.tr[rel.tr.length - 2] || rel.tr[0], dd = Math.hypot(L0[0] - xs, L0[1]) || 1; rel.x = xs + (L0[0] - xs) / dd * 0.1; rel.y = L0[1] / dd * 0.1; rel.tr[rel.tr.length - 1] = [rel.x, rel.y]; } if (hit) rel.end = "elle a touché une des deux charges"; else if (Math.abs(rel.x) > 1.5 || Math.abs(rel.y) > 0.9) rel.end = "elle est partie, poussée par F = q·E"; else if (rel.t > 6) rel.end = "elle bouge à peine : F est trop faible"; }
      var P = rel || v, hx = Math.max(1, Math.abs(P.x) + 0.45), hy = Math.max(0.62, Math.abs(P.y) + 0.32), kz = drag ? 0.04 : 1 - Math.exp(-dt * 5); var hc = 0.5 + 0.1 * D.clamp(P.y / 0.2 + 0.5, -1, 1); if (demo.on){ z.h = 1; z.v = 0.62; z.c = 0.65; } else { z.h += (hx - z.h) * kz; z.v += (hy - z.v) * kz; z.c += (hc - z.c) * kz; }
      render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c08-charge-essai> */

SFA.sim({
  id: "p5-c08-condensateur", ch: "c08", tag: "Champ uniforme",
  titre: "Entre deux plaques : champ uniforme et déviation d'une particule",
  resume: "Tension, distance, vitesse → champ E = U/d et trajectoire d'une particule chargée.",
  but: "Une particule traverse deux plaques chargées. Règle la tension et la distance entre les plaques, la vitesse d'entrée, et compare un électron et un proton. À partir de quelle tension la particule touche-t-elle une plaque ?",
  aRetenir: "Entre deux plaques : E = U/d (uniforme). Force constante F = q·E : la particule suit une parabole (comme un projectile) : a = q·E/m et y = ½·a·t² avec t = x/v₀. La déviation est d'autant plus grande que E est grand et v₀ petite.",
  piege: "Le champ uniforme n'est valable qu'entre les plaques (loin des bords). L'électron est dévié vers la plaque +, le proton vers la plaque −. À même champ, le proton, 1 836 fois plus massif, est bien moins dévié (modèle sans pesanteur, qui est négligeable ici).",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.62});
    var U = k.slider("Tension entre les plaques U", 10, 300, 5, 100, "V");
    var d = k.slider("Distance entre les plaques d", 1, 5, 0.5, 3, "cm");
    var v0 = k.slider("Vitesse d'entrée v₀", 5, 30, 1, 15, "·10⁶ m/s");
    var part = k.seg("Particule", [["e", "Électron (−)"], ["p", "Proton (+)"]], "e");
    var pol = k.seg("Plaque du haut", [[1, "+"], [-1, "−"]], 1);
    var ro = k.readouts(["Champ E = U/d", "Accélération a", "Durée dans les plaques", "Déviation à la sortie", "Résultat"]);
    var nt = k.note("", "");
    var Lcm = 4, ph = 0, hits = [], lastKey = "", G0 = {x1: 0, y1: 0, x2: 0, y2: 0, X: null, Y: null, u: 1, hd: 1};
    var lp = k.loop(function(dt){ ph += dt / 2.6; if (ph > 1.15){ ph = 0; } k.redraw(); }); lp.play();
    /* manipulation directe : la plaque du haut (distance d) et la flèche d'entrée (v₀) */
    P5x.drag(c, k, function(){ return [
      {x: G0.x1, y: G0.y1, r: 28, set: function(px, py){ d.set(Math.round(P5.clamp((G0.ym - py) / G0.u * 2, 1, 5) * 2) / 2); }},
      {x: G0.x2, y: G0.y2, r: 26, set: function(px){ v0.set(Math.round(P5.clamp((px - G0.ax - 14) / 1.4, 5, 30))); }}]; });
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx; P5x.sky(c, "#f6f9fd", "#eaf0f8");
      var E = U.value / (d.value / 100), mass = part.value === "e" ? ME : MP, q = (part.value === "e" ? -1 : 1) * QE * pol.value;
      var a = Math.abs(q) * E / mass, V0 = v0.value * 1e6, T = Lcm / 100 / V0;
      var dirUp = (part.value === "e" ? 1 : -1) * pol.value > 0 ? 1 : -1;
      var yL = 0.5 * a * T * T, hit = yL > d.value / 200, tHit = hit ? Math.sqrt(d.value / 100 / a) : T, xHit = V0 * tHit;
      var u = Math.min((c.W - 110) / (Lcm * 1.95), (c.H - 84) / 6.9), x0 = 34, ym = c.H / 2 + 4;
      function X(xcm){ return x0 + (xcm + 0) * u + 34; } function Y(ycm){ return ym - ycm * u; }
      G0.ym = ym; G0.u = u; G0.ax = X(0) - 40;
      var hd = d.value / 2, pc = pol.value > 0 ? pal.red : pal.acc, nc = pol.value > 0 ? pal.acc : pal.red;
      /* lignes de champ entre les plaques (flèches) et plaques métalliques */
      var up = Y(hd), dn = Y(-hd);
      ctx.fillStyle = S.draw.tint(pc, 0.05); ctx.fillRect(X(0), up, Lcm * u, dn - up);
      for (var i = 1; i < 7; i++){ var xx = X(Lcm * i / 7); P5.vec(c, xx, pol.value > 0 ? up + 3 : dn - 3, xx, pol.value > 0 ? dn - 8 : up + 8, "rgba(110,125,150,.55)", "", {w: 1.3}); }
      function plate(y, col, sym, below){ ctx.fillStyle = P5x.lin(ctx, 0, y - 8, 0, y + 8, [[0, P5x.shade(col, 0.3)], [1, col]]); P5x.rr(ctx, X(0), y - 5, Lcm * u, 10, 3); ctx.fill();
        for (var j = 0; j < 8; j++) S.draw.text(c, sym, X(Lcm * (j + 0.5) / 8), y + (below ? 14 : -14), {size: 13, color: col}); }
      plate(up, pc, pol.value > 0 ? "+" : "−", false); plate(dn, nc, pol.value > 0 ? "−" : "+", true);
      P5x.tag(c, "E = " + S.fmt(E, 0) + " V/m, de + vers −", X(Lcm / 2), up - 30, "#4b5868", {size: 11.5});
      /* écran fluorescent et traces */
      var xs = Lcm + 3.5, hS = 3.2, yo = yL * 100 * dirUp, slope = a * T / V0 * dirUp;
      ctx.fillStyle = "#2a3a40"; ctx.fillRect(X(xs) - 2, Y(hS), 5, 2 * hS * u); P5x.tag(c, "écran", X(xs), Y(-hS) + 14, "#4b5868", {size: 11});
      var yS = yo + slope * 3.5, onScreen = !hit && Math.abs(yS) <= hS, keyc = [U.value, d.value, v0.value, part.value, pol.value].join();
      if (keyc !== lastKey){ lastKey = keyc; ph = 0; }
      if (onScreen){ S.draw.glow(c, X(xs), Y(yS), 14, "#46f0a0", 0.5 + 0.3 * (ph > 0.92 ? 1 : 0)); S.draw.dot(c, X(xs), Y(yS), 3.5, "#46f0a0"); }
      /* trajectoire complète en pointillés puis particule animée */
      var xEnd = hit ? xHit * 100 : (Math.abs(yS) <= hS ? xs : Lcm + (hS * Math.sign(yS) - yo) / (slope || 1e-9));
      function yat(xc){ if (xc <= 0) return 0; if (xc <= Lcm) return 100 * 0.5 * a * Math.pow(xc / 100 / V0, 2) * dirUp; return yo + slope * (xc - Lcm); }
      if (hit) xEnd = xHit * 100;
      ctx.strokeStyle = "rgba(224,122,31,.55)"; ctx.lineWidth = 2.2; ctx.setLineDash([5, 4]); ctx.beginPath(); for (var s = 0; s <= 80; s++){ var xc = -2.8 + (xEnd + 2.8) * s / 80, yy = yat(xc); if (s) ctx.lineTo(X(xc), Y(yy)); else ctx.moveTo(X(xc), Y(yy)); } ctx.stroke(); ctx.setLineDash([]);
      var pxc = -2.8 + (xEnd + 2.8) * Math.min(1, ph / 0.92), pyc = yat(pxc);
      if (ph < 1.05){ for (var tr = 6; tr >= 1; tr--){ var xt = pxc - tr * 0.18; if (xt > -2.8) S.draw.dot(c, X(xt), Y(yat(xt)), 2.6, "rgba(224,122,31," + (0.5 - tr * 0.07).toFixed(2) + ")"); }
        P5x.ball(c, X(pxc), Y(pyc), 5.5, part.value === "e" ? "#2f7fd1" : "#c0321d"); S.draw.text(c, part.value === "e" ? "−" : "+", X(pxc), Y(pyc), {size: 9, color: "#fff"}); }
      if (hit && ph >= 0.92) S.draw.glow(c, X(xHit * 100), Y(hd * dirUp), 18, "#ff6b57", 0.8);
      /* poignées : plaque haute et flèche v₀ */
      G0.x1 = X(Lcm) + 4; G0.y1 = up; P5x.handle(c, G0.x1, G0.y1, pc, 7);
      var alen = 14 + v0.value * 1.4; P5.vec(c, X(0) - 40, Y(0), X(0) - 40 + alen, Y(0), pal.green, "v₀", {dy: -14, size: 13, w: 3});
      G0.x2 = X(0) - 40 + alen; G0.y2 = Y(0); P5x.handle(c, G0.x2, G0.y2, pal.green, 6);
      P5x.hint(c, "Tire la plaque du haut (d) ou la flèche verte (v₀)", {y: 14, size: 11.5});
      ro.set(0, S.fmt(E, 0) + " V/m"); ro.set(1, S.sci(a, 2) + " m/s²"); ro.set(2, S.sci(T, 2) + " s");
      ro.set(3, hit ? "—" : S.fmt(yL * 1000, part.value === "e" ? 1 : 3) + " mm"); ro.set(4, hit ? "touche une plaque" : "sort des plaques");
      nt.set(hit ? "La particule touche la plaque (déviation " + S.fmt(yL * 1000, 1) + " mm > d/2 = " + S.fmt(d.value * 5, 1) + " mm). Diminue U, augmente d ou v₀." : "E = U/d = " + S.fmt(E, 0) + " V/m ; la particule est déviée vers la plaque " + (part.value === "e" ? "positive" : "négative") + ". Force électrique ≫ poids (négligé).", hit ? "warn" : "");
    });
  }
});


SFA.sim({
  id: "p5-c08-millikan", ch: "c08", tag: "Expérience",
  titre: "Les gouttelettes de Millikan : mesurer la charge élémentaire",
  resume: "Règle la tension pour immobiliser la gouttelette, puis calcule sa charge.",
  but: "Une gouttelette d'huile chargée est entre deux plaques distantes de 1,0 cm. Règle la tension jusqu'à ce qu'elle reste immobile. Alors q·E = m·g : calcule q, puis q/e. Fais-le pour les quatre gouttelettes : que remarques-tu ?",
  aRetenir: "À l'équilibre : q·E = m·g avec E = U/d, donc q = m·g·d/U. En mesurant plusieurs gouttelettes, Millikan a trouvé des charges toujours multiples entiers d'une même valeur : la charge élémentaire e = 1,6·10⁻¹⁹ C.",
  piege: "Si la tension est trop faible, la gouttelette descend ; trop forte, elle monte (vitesse limite due aux frottements de l'air). On ne mesure q que lorsqu'elle est immobile : sinon le calcul q = m·g·d/U donne des valeurs non entières en multiples de e.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.72});
    var gouttes = {A: {r: 1.0, n: 4}, B: {r: 1.2, n: 6}, C: {r: 0.8, n: 2}, D: {r: 1.5, n: 11}};
    var sel = k.seg("Gouttelette", [["A", "A"], ["B", "B"], ["C", "C"], ["D", "D"]], "A");
    var U = k.slider("Tension U entre les plaques", 0, 800, 1, 300, "V");
    k.button("U − 1 V", function(){ U.set(U.value - 1); });
    k.button("U + 1 V", function(){ U.set(U.value + 1); });
    k.button("Noter la mesure", function(){ note(); }, true);
    k.button("Effacer le carnet", function(){ carnet = {}; });
    var tg = k.toggle("Révéler le nombre de charges élémentaires n (triche !)", false);
    var ro = k.readouts(["Rayon r", "Masse m", "Vitesse de dérive", "q = m·g·d/U", "q / e"]);
    var nt = k.note("", ""), y = 0, G = 9.81, RHO = 875, ETA = 1.8e-5, D = 0.01, carnet = {}, jit = 0;
    function par(){ var g = gouttes[sel.value], m = 4 / 3 * Math.PI * Math.pow(g.r * 1e-6, 3) * RHO, qE = g.n * QE * U.value / D; return {g: g, m: m, qE: qE, vd: (m * G - qE) / (6 * Math.PI * ETA * g.r * 1e-6), Ueq: m * G * D / (g.n * QE)}; }
    function note(){ var p = par(); if (U.value <= 0) return; var qm = p.m * G * D / U.value; carnet[sel.value] = {x: qm / QE, ok: Math.abs(U.value - p.Ueq) / p.Ueq < 0.03}; }
    var lp = k.loop(function(dt){ var p = par(); y += p.vd * 1e6 * 3 * dt; var H = 100; if (y > H) y -= 2 * H; if (y < -H) y += 2 * H; jit += dt; k.redraw(); });
    lp.play();
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, p = par(), g = p.g, m = p.m, q = g.n * QE, Ueq = p.Ueq, qE = p.qE, vd = p.vd;
      P5x.sky(c, "#f6f9fd", "#eaf0f8");
      var vw = Math.min(c.W * 0.56, c.H - 20), vx = 10 + vw / 2, vy = c.H / 2, rad = vw / 2;
      /* champ du microscope : disque noir, réticule, plaques */
      ctx.save(); ctx.beginPath(); ctx.arc(vx, vy, rad, 0, 7); ctx.clip();
      ctx.fillStyle = P5x.lin(ctx, 0, vy - rad, 0, vy + rad, [[0, "#0d1a2e"], [1, "#060d1a"]]); ctx.fillRect(vx - rad, vy - rad, vw, vw);
      var top = vy - rad * 0.72, bot = vy + rad * 0.72;
      ctx.fillStyle = "#d84a35"; ctx.fillRect(vx - rad, top - 10, vw, 10); ctx.fillStyle = "#3c74d6"; ctx.fillRect(vx - rad, bot, vw, 10);
      ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.font = "800 12px Mulish, sans-serif"; ctx.textAlign = "center"; ctx.fillText("+", vx - rad * 0.55, top - 1); ctx.fillText("−", vx - rad * 0.55, bot + 9);
      ctx.strokeStyle = "rgba(120,220,170,.25)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(vx - rad, vy); ctx.lineTo(vx + rad, vy); ctx.moveTo(vx, top); ctx.lineTo(vx, bot); ctx.stroke();
      for (var t = -5; t <= 5; t++){ var yy = vy + t * (bot - top) / 11; ctx.beginPath(); ctx.moveTo(vx - 6, yy); ctx.lineTo(vx + 6, yy); ctx.stroke(); }
      var cy = (top + bot) / 2 + y * ((bot - top) / 2 - 16) / 100, near = Math.abs(U.value - Ueq) / Ueq < 0.01;
      var jx = Math.sin(jit * 23) * 0.9 * (near ? 1.6 : 0.6), jy = Math.cos(jit * 31) * 0.9;
      S.draw.glow(c, vx + jx, cy + jy, 22 + g.r * 6, "#ffd66b", 0.55);
      S.draw.dot(c, vx + jx, cy + jy, 3 + g.r * 1.8, "#fff2b5");
      /* forces */
      var s = 38 / (m * G);
      P5.vec(c, vx + 22, cy, vx + 22, cy + m * G * s, "#e6eefc", "m·g", {dx: 18, size: 11.5, w: 2.4});
      if (qE > 0) P5.vec(c, vx - 22, cy, vx - 22, cy - Math.min(qE * s, 90), "#ff8a78", "q·E", {dx: -18, size: 11.5, w: 2.4});
      ctx.restore();
      ctx.strokeStyle = "#13233a"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(vx, vy, rad, 0, 7); ctx.stroke(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(vx, vy, rad + 3, 0, 7); ctx.stroke();
      P5x.tag(c, near ? "Immobile : équilibre !" : vd > 0 ? "La goutte descend" : "La goutte monte", vx, top + 24, near ? "#7be0ae" : "#ff9f90", {size: 12, fill: "rgba(6,13,26,.8)"});
      /* appareil : afficheur de tension et carnet de mesures */
      var ix = vx + rad + 18, iw = c.W - ix - 10;
      if (iw > 110){
        S.draw.display(c, S.fmt(U.value, 0) + " V", ix + iw / 2, 40, {w: Math.min(iw, 150), h: 56, caption: "TENSION U"});
        S.draw.text(c, "d = 1,0 cm", ix + iw / 2, 82, {size: 11.5, color: pal.grey});
        S.draw.panel(c, ix, 98, iw, c.H - 108, {title: "Carnet : q / e mesuré", radius: 10});
        var lx0 = ix + 14, lx1 = ix + iw - 14, ly = 98 + (c.H - 108) * 0.62, nmax = 12;
        S.draw.line(c, lx0, ly, lx1, ly, "#9aa6b6", 1.6);
        for (var n = 0; n <= nmax; n++){ var xx = lx0 + (lx1 - lx0) * n / nmax; S.draw.line(c, xx, ly - 4, xx, ly + 4, "#9aa6b6", 1.2); if (n % 2 === 0) S.draw.text(c, n + "", xx, ly + 15, {size: 10.5, color: pal.grey}); }
        Object.keys(carnet).forEach(function(key, i){ var e = carnet[key], xx = lx0 + (lx1 - lx0) * Math.min(e.x, nmax) / nmax, col = e.ok ? pal.green : pal.red; S.draw.dot(c, xx, ly - 14 - (i % 2) * 14, 5.5, col); S.draw.text(c, key, xx, ly - 14 - (i % 2) * 14 - 11, {size: 10.5, color: col}); });
        P5x.hint(c, Object.keys(carnet).length ? "vert : à l'équilibre" : "immobilise, puis « Noter »", {x: ix + 10, y: 98 + (c.H - 108) - 12, size: 10.5});
      }
      var qm = U.value > 0 ? m * G * D / U.value : NaN;
      ro.set(0, S.fmt(g.r, 1) + " µm"); ro.set(1, S.sci(m, 2) + " kg"); ro.set(2, S.fmt(Math.abs(vd) * 1e6, 1) + " µm/s " + (near ? "(≈ 0)" : vd > 0 ? "↓" : "↑"));
      ro.set(3, U.value > 0 ? S.sci(qm, 3) + " C" : "—"); ro.set(4, U.value > 0 ? S.fmt(qm / QE, 2) : "—");
      nt.set(near ? "Équilibre : U = " + S.fmt(U.value, 0) + " V → q = m·g·d/U = " + S.sci(qm, 3) + " C = " + S.fmt(qm / QE, 1) + " · e" + (tg.value ? " (n = " + g.n + ")" : ". Arrondis à l'entier le plus proche !") : "Pas à l'équilibre : la valeur de q/e est quelconque. Ajuste U (boutons ± 1 V pour le réglage fin) pour immobiliser la gouttelette (la poussée d'Archimède de l'air est négligée ; modèle simplifié).", near ? "ok" : "");
    });
  }
});
})();
