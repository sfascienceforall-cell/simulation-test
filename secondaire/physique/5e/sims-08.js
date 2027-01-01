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
  resume: "Promène une charge d'essai près de deux charges : leurs deux flèches s'additionnent, et il existe un point où elles s'annulent.",
  but: "Fais glisser la charge d'essai P. Les vecteurs champ E₁ et E₂ s'additionnent ; la courbe du bas donne la valeur du champ total E le long du pointillé. Cherche le point où E = 0, puis recommence avec d'autres charges. Lâche enfin la charge : elle part sous l'effet de la force électrique.",
  aRetenir: "Une charge source Q crée en un point à la distance r un champ de valeur E = k·|Q|/r², qui s'éloigne d'une charge + et pointe vers une charge −. Le champ total est la somme des vecteurs E₁ et E₂ ; une charge d'essai q y subit une force de valeur F = |q|·E (même sens que le champ si q > 0, sens opposé si q < 0).",
  piege: "Champ ne veut pas dire force : le champ existe même sans charge d'essai, et il ne dépend pas de q. Un point où E = 0 n'est pas un point « sans charges autour » : les deux contributions s'y compensent exactement. Avec deux charges de signes contraires, ce point est en dehors du segment, du côté de la plus petite charge.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 24, tour = 0, T0 = 0, G = {}, drag = false, rel = null, fq = false, v = {a: 3, b: 3, x: 0.25, y: 0.35}, z = {h: 1, v: 0.62, c: 0.65};
    var q1 = k.slider("Charge q₁ (à gauche)", -5, 5, 0.5, 3, "µC", stop), q2 = k.slider("Charge q₂ (à droite)", -5, 5, 0.5, 3, "µC", stop), qt = k.slider("Charge d'essai q", -5, 5, 0.5, 1, "nC", function(){ stop(1); fq = true; }), xt = k.slider("Position x de la charge d'essai", -1.5, 1.5, 0.01, 0.25, "m", stop), yt = k.slider("Position y de la charge d'essai", -0.9, 0.9, 0.01, 0.35, "m", stop);
    k.button("Aller au point où E = 0", function(){ stop(1); var p = zero(); if (p && Math.abs(p[0]) <= 1.5){ v.x = p[0]; v.y = 0; xt.set(Math.round(p[0] * 100) / 100); yt.set(0); } else perdu = 4; }, true);
    k.button("Lâcher la charge d'essai", function(){ stop(1); rel = {x: v.x, y: v.y, vx: 0, vy: 0, tr: [[v.x, v.y]], t: 0, end: ""}; });
    k.button("4 µC et −1 µC", function(){ stop(1); q1.set(4); q2.set(-1); v.a = 4; v.b = -1; });
    var demo = D.demo(k, function(){ rel = null; fq = false; qt.set(1); tour = 0; drive(0); }), ro = k.readouts(["E₁", "E₂", "E total", "Force F = q·E", "Direction de E (depuis l'axe x)"]), nt = D.note(k), perdu = 0;
    function stop(g){ demo.stop(); rel = null; if (g !== 1 || !fini()) lire(); }
    function fini(){ return Math.abs(v.x - xt.value) < 0.0051 && Math.abs(v.y - yt.value) < 0.0051 && v.a === +q1.value && v.b === +q2.value; }
    function lire(){ v = {a: +q1.value, b: +q2.value, x: +xt.value, y: +yt.value}; }
    /* point de l'axe où les deux champs se compensent */
    function zero(){ var a = Math.sqrt(Math.abs(v.a)), b = Math.sqrt(Math.abs(v.b)); if (!a || !b) return null; if (v.a * v.b > 0) return [-0.5 + a / (a + b)]; return Math.abs(a - b) < 1e-9 ? null : a > b ? [0.5 + b / (a - b)] : [-0.5 - a / (b - a)]; }
    function e1(x, y, xs, q){ var dx = x - xs, r2 = dx * dx + y * y + 1e-6, w = KC * q * 1e-9 / (r2 * Math.sqrt(r2)); return [w * dx, w * y]; }   /* en kN/C */
    function champ(x, y){ var a = e1(x, y, -0.5, v.a), b = e1(x, y, 0.5, v.b); return [a[0] + b[0], a[1] + b[1]]; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ var s = Math.sin(D.u(t, 0, 3.2) * 6.2832) * 0.10, z0 = tour && t < 2; /* au deuxième tour, tout revient au départ sous la question */
      v = {a: va(t, z0 ? [[0.3, 4], [1.7, 3]] : [[14.4, 3], [15.6, 4]]), b: va(t, z0 ? [[0.3, 1], [1.7, 3]] : [[14.4, 3], [15.6, 1]]), x: va(t, z0 ? [[0.3, 1 / 6], [1.7, 0.25]] : [[8, 0.25], [10.2, 0], [15.9, 0], [18, 1 / 6]]) + s, y: va(t, z0 ? [[0.3, 0], [1.7, 0.35]] : [[8, 0.35], [10.2, 0]]) + s * 0.6};
      q1.set(Math.round(v.a * 2) / 2); q2.set(Math.round(v.b * 2) / 2); xt.set(Math.round(v.x * 100) / 100); yt.set(Math.round(v.y * 100) / 100); }
    var QU = ["Entre deux charges + :", "où la poussée s'annule-t-elle ?"], TI = [[0, ""],
      [3.4, "Chaque charge + pousse de son côté", ["le champ E en P : la somme des deux flèches", "le champ E : la somme des flèches"]],
      [8, "On amène P au milieu", ""],
      [10.2, [["Au milieu : "], ["E = 0", CE]], ["108 kN/C contre 108 kN/C : rien ne pousse plus", "108 kN/C contre 108 kN/C"]],
      [14.4, "Et avec 4 µC contre 1 µC ?", ""],
      [18, [["Plus près de la "], ["petite charge", CE]], ["E = 0 à 67 cm de q_{1}, à 33 cm de q_{2}", "67 cm de q_{1}, 33 cm de q_{2}"]]];
    /* la question : en grand, à gauche, sur deux lignes s'il le faut */
    function quest(ctx, W, al){ var mob = W < 420, s = mob ? 24 : 28, u = QU.join(" "); D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= al; if (D.tw(ctx, u, s, 800) <= W - 48) D.T(ctx, u, 24, 47, {s: s, w: 800, a: "left"}); else { s = mob ? 22 : 25; while (s > 16 && Math.max(D.tw(ctx, QU[0], s, 800), D.tw(ctx, QU[1], s, 800)) > W - 48) s -= 0.5; QU.forEach(function(q, i){ D.T(ctx, q, 24, 32 + i * 29, {s: s, w: 800, a: "left"}); }); } ctx.restore(); }
    c.pointer(function(type, q){ var p = V.pt(q); if (!G.X) return; var P = Math.hypot(p.x - G.px, p.y - G.py) < 34, g = p.y > G.gt - 10 && p.y < G.gb + 16; if (type === "move"){ c.cv.style.cursor = P ? "grab" : g ? "ew-resize" : "default"; return; }
      if (type === "down" && (P || g)){ stop(); drag = P ? "p" : "g"; } if (drag && (type === "drag" || type === "down" && drag === "g")){ var x = D.clamp(G.ix(p.x), -1.5, 1.5), y = D.clamp(G.iy(p.y), -0.9, 0.9), m = zero(); if (drag === "p"){ if (Math.abs(y) < 0.035) y = 0; v.y = y; yt.set(Math.round(y * 100) / 100); } if (m && Math.abs(v.y) < 1e-6 && Math.abs(x - m[0]) < 0.022) x = m[0]; v.x = x; xt.set(Math.round(x * 100) / 100); } if (type === "up") drag = false; });
    /* nom d'un vecteur : au lycée, une flèche au-dessus de la lettre */
    function nom(ctx, t, x, y, col, s){ s = s || 17; D.T(ctx, t, x, y, {s: s, w: 800, c: col, halo: true}); var x0 = x - D.tw(ctx, t, s, 800) / 2, x1 = x0 + D.tw(ctx, t.charAt(0), s, 800) + 3, ya = y - s * 0.74; D.raw(ctx, function(){ D.line(ctx, [[x0 - 1, ya], [x1 + 1, ya]], D.halo(ctx), 5); D.arrow(ctx, x0 - 1, ya, x1 + 2, ya, D.nt(ctx, col), 1.7, 6); }); }
    function charge(ctx, x, y, q, n, mob){ var col = q > 0 ? CP : q < 0 ? CM : "#8a95a3", r = (mob ? 15 : 19) + 2.6 * Math.abs(q); D.raw(ctx, function(){ D.disc(ctx, x, y, r + 7, D.rgba(col, 0.16)); D.disc(ctx, x, y, r, col); ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r - 3.5, 0, 6.2832); ctx.stroke(); var e = r * 0.44; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); if (q){ ctx.moveTo(x - e, y); ctx.lineTo(x + e, y); } if (q > 0){ ctx.moveTo(x, y - e); ctx.lineTo(x, y + e); } ctx.stroke(); });
      D.T(ctx, n + " = " + (q > 0 ? "+" : "") + D.nz(Math.round(q * 2) / 2, 1) + " µC", x, y + r + 20, {s: mob ? 14.5 : 16, w: 800, c: q ? col : D.MUT, halo: true}); return r; }
    function kn(e){ return e >= 99.5 ? D.fx(e, 0) : e >= 9.95 ? D.fx(e, 1) : D.fx(e, 2); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), px = rel ? rel.x : v.x, py = rel ? rel.y : v.y, a = e1(px, py, -0.5, v.a), b = e1(px, py, 0.5, v.b), e = [a[0] + b[0], a[1] + b[1]], n1 = Math.hypot(a[0], a[1]), n2 = Math.hypot(b[0], b[1]), n = Math.hypot(e[0], e[1]), nul = Math.max(n1, n2) > 1 && n < 0.01 * Math.max(n1, n2), q = +qt.value;
      var hT = function(s){ return s.replace("E₁", "E_{1}"); };
      if (on && t < 3.4) quest(ctx, W, D.u(t, 0, 0.3)); else if (on && !h[2]){ var sq = mob ? 24 : 31; while (sq > 16 && D.tw(ctx, h[1], sq, 800) > W - 44) sq -= 0.5; D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= D.u(t, h[0], h[0] + 0.3); D.T(ctx, h[1], 24, 47, {s: sq, w: 800, a: "left"}); ctx.restore(); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, rel ? [["Lâchée, "], ["elle accélère", CF]] : nul ? [["E = 0", CE], [" : les flèches s'annulent"]] : [["E = " + kn(n) + " kN/C", CE], [" en P"]], perdu > 0 ? [zero() ? "le point nul est à x = " + D.nz(zero()[0], 1) + " m, hors de la carte" : "avec ces charges, E n'est nul nulle part", "pas de point nul ici"] : rel ? [rel.end || "la charge lâchée part sous l'effet de F = q·E", "F = q·E la met en mouvement"] : nul ? ["E₁ et E₂ : " + kn(n1) + " kN/C chacun, sens opposés", kn(n1) + " kN/C, sens opposés"] : ["E₁ = " + kn(n1) + " kN/C et E₂ = " + kn(n2) + " kN/C : on additionne les flèches", "E₁ = " + kn(n1) + " ; E₂ = " + kn(n2) + " kN/C"]);
      /* scène : même échelle horizontale que la courbe du bas */
      var x0 = 10, x1 = W - 10, y0 = 92, y1 = 432, s = Math.min((x1 - x0) / (2 * z.h), (y1 - y0) / (2 * z.v), (y1 - y0) * 0.6 / z.v), cx = W / 2, cy = y0 + (y1 - y0) * z.c, X = G.X = function(x){ return cx + x * s; }, Y = function(y){ return cy - y * s; }; G.ix = function(p){ return (p - cx) / s; }; G.iy = function(p){ return (cy - p) / s; };
      D.card(ctx, x0, y0, x1 - x0, y1 - y0);
      ctx.save(); D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 12); ctx.clip();
      /* carte du champ : un trait fléché par point, d'autant plus marqué que E est grand */
      var pas = mob ? 27 : 32, i, j, LM = mob ? 15 : 18, cc = dk ? "130,175,235" : "70,100,150"; D.raw(ctx, function(){ ctx.lineCap = "round"; for (i = Math.ceil((x0 - cx) / pas - 0.5); cx + (i + 0.5) * pas < x1; i++) for (j = Math.ceil((y0 - cy) / pas - 0.5); cy + (j + 0.5) * pas < y1; j++){ var xx = cx + (i + 0.5) * pas, yy = cy + (j + 0.5) * pas, f = champ(G.ix(xx), G.iy(yy)), m = Math.hypot(f[0], f[1]); if (m < 0.5) continue; var ux = f[0] / m, uy = -f[1] / m, al = D.clamp(0.16 + 0.34 * Math.log10(1 + m / 12), 0.12, 0.75), w = D.clamp(1 + 0.8 * Math.log10(1 + m / 20), 1, 2.3), l = LM * D.clamp(0.45 + m / 120, 0.45, 1) / 2; if (Math.hypot(xx - X(-0.5), yy - Y(0)) < 44 || Math.hypot(xx - X(0.5), yy - Y(0)) < 44 || yy > Y(0) && yy < Y(0) + 66 && Math.min(Math.abs(xx - X(-0.5)), Math.abs(xx - X(0.5))) < 56) continue; var gl = 0.5 + 0.5 * Math.sin(T0 * 2.4 - Math.min(Math.hypot(xx - X(-0.5), yy - Y(0)), Math.hypot(xx - X(0.5), yy - Y(0))) * 0.05); al *= (0.72 + 0.4 * gl) * (0.22 + 0.78 * D.ease((Math.hypot(xx - X(px), yy - Y(py)) - 50) / 80));
          ctx.strokeStyle = ctx.fillStyle = "rgba(" + cc + "," + al.toFixed(3) + ")"; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(xx - ux * l, yy - uy * l); ctx.lineTo(xx + ux * (l - 3), yy + uy * (l - 3)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(xx + ux * (l + 2), yy + uy * (l + 2)); ctx.lineTo(xx + ux * (l - 4) - uy * 3.4, yy + uy * (l - 4) + ux * 3.4); ctx.lineTo(xx + ux * (l - 4) + uy * 3.4, yy + uy * (l - 4) - ux * 3.4); ctx.fill(); } });
      D.line(ctx, [[x0, Y(py)], [x1, Y(py)]], D.rgba(CE, 0.55), 1.5, [6, 5]);
      D.line(ctx, [[X(px), Y(py)], [X(px), y1]], D.rgba(CE, 0.55), 1.5, [6, 5]);
      charge(ctx, X(-0.5), Y(0), v.a, "q_{1}", mob); charge(ctx, X(0.5), Y(0), v.b, "q_{2}", mob);
      if (rel) D.line(ctx, rel.tr.map(function(p){ return [X(p[0]), Y(p[1])]; }), CF, 2.4);
      /* flèches au point P : échelle fixe dans la démo, adaptée ensuite si elles sortent */
      var PX = G.px = X(px), PY = G.py = Y(py), sc = mob ? 0.47 : 0.58, u = 1, big = Math.max(n1, n2, n); if (!on) while (big * sc / u > (mob ? 92 : 118)) u *= 2; if (!on) while (big * sc / u < (mob ? 42 : 52) && u > 1 / 64) u /= 2; if (!on) for (i = 0; i < 3; i++){ var f9 = [a, b, e][i], m9 = Math.hypot(f9[0], f9[1]) || 1, ux9 = f9[0] / m9, uy9 = -f9[1] / m9, lib = Math.min(ux9 > 0.01 ? (x1 - 34 - PX) / ux9 : ux9 < -0.01 ? (x0 + 34 - PX) / ux9 : 1e9, uy9 > 0.01 ? (y1 - 30 - PY) / uy9 : uy9 < -0.01 ? (y0 + 34 - PY) / uy9 : 1e9); lib = Math.max(26, lib); while (m9 * sc / u > lib) u *= 2; } sc /= u; var ap = D.ease(on && !tour ? D.u(t, 0.2, 0.8) : 1), dit = on ? Math.max(tour ? 1 - D.u(t, 0, 0.3) : 0, D.u(t, 3.4, 3.9)) : 1;
      function fl(f, col, w, d, nm, side){ var m = Math.hypot(f[0], f[1]), L = m * sc * ap; if (L < 2) return; var ux = f[0] / m, uy = -f[1] / m, ox = -uy * d, oy = ux * d, tx = PX + ox + ux * L, ty = PY + oy + uy * L; D.raw(ctx, function(){ D.arrow(ctx, PX + ox, PY + oy, tx, ty, dk ? "#101a2b" : "#ffffff", w + 3.4, 15 + w); }); D.arrow(ctx, PX + ox, PY + oy, tx, ty, col, w, 10 + w); if (nm && par && f !== e && !mm) NM.push([nm, D.clamp(PX + ux * Math.max(30, L * 0.72), x0 + 18, x1 - 18), PY - 17, col]); else if (nm && par && !mm && f === e && Math.abs(ux) > 0.9){ if (L > (mob ? 33 : 18)) NM.push([nm, D.clamp(PX + ux * (mob ? L * 0.42 : Math.max(26, L * 0.6)), x0 + 18, x1 - 18), PY + 35, col]); } else if (nm && L > 9) NM.push([nm, D.clamp(tx + ux * 15 - uy * (side || 0), x0 + 22, x1 - 22), D.clamp(ty + uy * 15 + ux * (side || 0), y0 + 22, y1 - 16), col]); }
      var NM = [], par = Math.abs(a[0] * b[1] - a[1] * b[0]) < 0.02 * (n1 * n2 + 1e-9), mm = a[0] * b[0] + a[1] * b[1] > 0;
      ctx.save(); ctx.globalAlpha *= dit; if (!rel && dit > 0 && n1 > 0.1 && n2 > 0.1 && !par && ap > 0.9){ var A = [PX + a[0] * sc, PY - a[1] * sc], B = [PX + b[0] * sc, PY - b[1] * sc], C = [PX + e[0] * sc, PY - e[1] * sc]; D.line(ctx, [A, C], CE2, 1.7, [5, 4]); D.line(ctx, [B, C], CE1, 1.7, [5, 4]); }
      if (!rel && dit > 0) fl(e, CE, 5.4, par && !mm ? (e[0] > 0 || Math.abs(e[0]) < 1e-6 && e[1] > 0 ? 13 : -13) : 0, "E", 0); ctx.restore(); if (!rel){ var cr = a[0] * e[1] - a[1] * e[0] > 0 ? 1 : -1; fl(a, CE1, 3.2, par && mm ? 9 : 0, "E_{1}", par ? 15 : 13 * cr); fl(b, CE2, 3.2, par && mm ? -9 : 0, "E_{2}", par ? -15 : -13 * cr); }
      if ((rel || !on && (fq || q < 0)) && q && n > 0.02){ var fs = q > 0 ? 1 : -1, LF = D.clamp(Math.abs(q) * n * sc * 0.5, 16, 70) / n / sc; fl([fs * e[0] * LF, fs * e[1] * LF], CF, 3, fs > 0 ? -8 : 0, "F", fs > 0 ? -17 : 0); }
      /* deux noms trop proches s'écartent */
      if (!on) for (var ps = 0; ps < 4; ps++) NM.forEach(function(m, i9){ NM.forEach(function(o, j9){ if (j9 <= i9) return; var dy = o[2] - m[2], sg = dy >= 0 ? 1 : -1, ec = 25 - Math.abs(dy); if (Math.abs(o[1] - m[1]) < 27 && ec > 0){ o[2] = D.clamp(o[2] + sg * ec / 2, y0 + 22, y1 - 16); m[2] = D.clamp(m[2] - sg * ec / 2, y0 + 22, y1 - 16); } }); });
      ctx.save(); ctx.globalAlpha *= dit; if (dit > 0) NM.forEach(function(m){ nom(ctx, m[0], m[1], m[2], m[3], mob ? 16 : 18); }); ctx.restore();
      if (nul && !rel){ ctx.save(); ctx.strokeStyle = CE; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(PX, PY, 17 + 1.5 * Math.sin(T0 * 4), 0, 6.2832); ctx.stroke(); ctx.restore(); D.T(ctx, "E = 0", D.clamp(PX, x0 + 40, x1 - 40), PY - 46, {s: mob ? 18 : 21, w: 800, c: CE, halo: true}); }
      if (!on && !rel) D.appel(ctx, PX, PY, 11, CF, T0); D.raw(ctx, function(){ D.disc(ctx, PX, PY, 10.5, "#ffffff"); D.disc(ctx, PX, PY, 8.5, q >= 0 ? CF : "#3f7de0"); D.line(ctx, [[PX - 4, PY], [PX + 4, PY]], "#ffffff", 2.2); if (q > 0) D.line(ctx, [[PX, PY - 4], [PX, PY + 4]], "#ffffff", 2.2); });
      /* à la fin de la démo : les deux distances au point nul */
      if (on && t > 18){ ctx.save(); ctx.globalAlpha *= D.u(t, 18, 18.5); var yd = Y(0) + (mob ? 60 : 70), ds = mob ? 15 : 17; [[X(-0.5), PX, "67 cm", "left"], [PX, X(0.5), "33 cm", "right"]].forEach(function(w){ D.raw(ctx, function(){ D.line(ctx, [[w[0] + 3, yd], [w[1] - 3, yd]], dk ? "#101a2b" : "#ffffff", 7); }); D.arrow(ctx, (w[0] + w[1]) / 2, yd, w[0] + 3, yd, D.INK, 2, 8); D.arrow(ctx, (w[0] + w[1]) / 2, yd, w[1] - 3, yd, D.INK, 2, 8); D.T(ctx, w[2], (w[0] + w[1]) / 2, yd + 15, {s: ds, w: 800, halo: true}); }); D.line(ctx, [[X(-0.5), yd - 7], [X(-0.5), yd + 7]], D.INK, 2); D.line(ctx, [[X(0.5), yd - 7], [X(0.5), yd + 7]], D.INK, 2); D.line(ctx, [[PX, yd - 7], [PX, yd + 7]], D.INK, 2); ctx.restore(); }
      var cP = [e[0] > 0 ? -18 : 18, e[1] > 0 ? 15 : -13]; if (!on){ var mx9 = -1; [[-18, 15], [18, 15], [-18, -14], [18, -14]].forEach(function(q){ var x9 = PX + q[0], y9 = PY + q[1], d9 = x9 < x0 + 12 || x9 > x1 - 12 || y9 < y0 + 14 || y9 > y1 - 12 ? 0 : 200; NM.forEach(function(m){ d9 = Math.min(d9, Math.hypot(m[1] - x9, m[2] - y9)); }); [a, b, e].forEach(function(f){ var m = Math.hypot(f[0], f[1]) || 1; d9 = Math.min(d9, 60 - 40 * (f[0] * q[0] - f[1] * q[1]) / m / Math.hypot(q[0], q[1])); }); if (d9 > mx9){ mx9 = d9; cP = q; } }); }
      if (!nul && !rel) D.T(ctx, "P", PX + cP[0], PY + cP[1], {s: 16, w: 800, c: CF, halo: true});
      ctx.restore();
      ctx.save(); ctx.globalAlpha *= dit; var ue = 100 * u, le = ue * sc; while (le > 90){ ue /= 2; le /= 2; } D.raw(ctx, function(){ D.rr(ctx, 16, 97, le + 30 + D.tw(ctx, D.nz(ue, 2) + " kN/C", 13, 700), 22, 11); ctx.fillStyle = dk ? "rgba(22,36,58,.9)" : "rgba(255,255,255,.9)"; ctx.fill(); }); D.arrow(ctx, 24, 108, 24 + le, 108, D.INK, 2.2, 8); D.T(ctx, D.nz(ue, 2) + " kN/C", 32 + le, 108.5, {s: 13, w: 700, a: "left"}); ctx.restore();
      /* courbe : valeur de E le long du pointillé */
      var gt = G.gt = 474, gb = G.gb = 580; D.card(ctx, x0, 440, x1 - x0, H - 450); var qm = Math.max(Math.abs(v.a), Math.abs(v.b)), ym = on ? 250 : Math.max(10, qm > 2 && qm <= 4 ? 250 : D.nice(75 * Math.max(0.5, qm))), L = mob ? 46 : 52, R = x1 - 14; 
      var YG = function(w){ return gb - Math.min(w, ym * 1.3) / ym * (gb - gt); }, g = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; D.raw(ctx, function(){ [0.5, 1].forEach(function(f){ D.line(ctx, [[L, YG(ym * f)], [R, YG(ym * f)]], g, 1); }); }); [0, 0.5, 1].forEach(function(f){ D.T(ctx, D.nz(ym * f, 1), L - 8, YG(ym * f), {s: 12.5, w: 600, c: D.MUT, a: "right"}); });
      var pa = z.h > 1.15 ? 1 : 0.5; for (i = -2; i <= 2; i++){ var xg = X(i * pa); if (xg > L + 6 && xg < R - 6){ D.raw(ctx, function(){ D.line(ctx, [[xg, gt], [xg, gb]], g, 1); }); D.T(ctx, D.nz(i * pa, 1) + (i === 0 ? " m" : ""), xg, gb + 12, {s: 12.5, w: 600, c: D.MUT}); } }
      ctx.save(); ctx.beginPath(); ctx.rect(L, gt - 6, R - L, gb - gt + 6); ctx.clip(); var K = [], xx; for (xx = L; xx <= R; xx += 1.5){ var f = champ(G.ix(xx), py); K.push([xx, YG(Math.hypot(f[0], f[1]))]); } D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(L, gb); K.forEach(function(p){ ctx.lineTo(p[0], p[1]); }); ctx.lineTo(R, gb); ctx.closePath(); ctx.fillStyle = D.rgba(CE, 0.10); ctx.fill(); }); D.line(ctx, K, CE, 3); ctx.restore();
      D.line(ctx, [[L, gb], [R, gb]], D.MUT, 1.4); if (PX > L && PX < R){ var yp = Math.max(gt - 2, YG(n)); D.line(ctx, [[PX, 440], [PX, yp]], D.rgba(CE, 0.55), 1.5, [6, 5]); var hs = n > ym * 1.06; if (hs) yp = gt + 12; D.dot(ctx, PX, yp, CE, 7); var rr = PX > W * 0.6; ctx.save(); ctx.globalAlpha *= dit; if (!nul) D.T(ctx, (hs ? "↑ " : "") + kn(n), PX + (rr ? -14 : 14), yp - (hs ? 0 : 4), {s: 15, w: 800, c: CE, a: rr ? "right" : "left", halo: true}); else D.T(ctx, "0", PX + (PX > W - 50 ? -14 : 14), gb - 14, {s: 17, w: 800, c: CE, a: PX > W - 50 ? "right" : "left", halo: true}); ctx.restore(); }
      D.T(ctx, "valeur du champ E sur le pointillé (kN/C)", L - 24, 457, {s: 13.5, w: 700, c: D.MUT, a: "left", halo: true});
      V.end();
      var U = function(w){ return kn(w) + " kN/C"; }; ro.set(0, U(n1)); ro.set(1, U(n2)); ro.set(2, nul ? "0" : U(n)); var Fm = Math.abs(q) * n * 1e-3; ro.set(3, nul || !q ? "0 N" : Fm >= 0.995 ? D.fx(Fm, 2) + " mN" : D.fx(Fm * 1000, Fm >= 0.0995 ? 0 : 1) + " µN"); ro.set(4, nul || n < 1e-6 ? "aucune" : D.nz(Math.atan2(e[1], e[0]) * 180 / Math.PI, 0) + "°");
      nt(rel ? "Charge lâchée : " + (q > 0 ? "q > 0, elle part dans le sens du champ." : q < 0 ? "q < 0, elle part dans le sens opposé au champ." : "q = 0, elle ne subit aucune force.") + " Masse et durée inventées, seule l'allure compte." : nul ? "Les vecteurs E₁ et E₂ ont la même valeur et des sens opposés : une charge d'essai posée ici ne subit aucune force." : "k = 9,0·10⁹ N·m²/C² ; charges à x = −0,50 m et x = +0,50 m. " + (q > 0 ? "La force a le sens du champ car q > 0." : q < 0 ? "La force est opposée au champ car q < 0 ; le champ, lui, n'a pas changé." : "Sans charge d'essai (q = 0), le champ existe toujours."), nul && !on ? "ok" : ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(), i; T0 += dt; if (perdu > 0) perdu -= dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour = 1; } drive(demo.t); }
      if (rel && !rel.end){ for (i = 0; i < 20; i++){ var f = champ(rel.x, rel.y), w = qt.value * 2e-2 * dt / 20; rel.vx += f[0] * w; rel.vy += f[1] * w; var sp = Math.hypot(rel.vx, rel.vy); if (sp > 2.5){ rel.vx *= 2.5 / sp; rel.vy *= 2.5 / sp; } rel.x += rel.vx * dt / 20; rel.y += rel.vy * dt / 20; } rel.tr.push([rel.x, rel.y]); rel.t += dt; var hit = Math.min(Math.hypot(rel.x + 0.5, rel.y), Math.hypot(rel.x - 0.5, rel.y)) < 0.1; if (hit){ var xs = Math.abs(rel.x + 0.5) < Math.abs(rel.x - 0.5) ? -0.5 : 0.5, L0 = rel.tr[rel.tr.length - 2] || rel.tr[0], dd = Math.hypot(L0[0] - xs, L0[1]) || 1; rel.x = xs + (L0[0] - xs) / dd * 0.1; rel.y = L0[1] / dd * 0.1; rel.tr[rel.tr.length - 1] = [rel.x, rel.y]; } if (hit) rel.end = "elle a touché une des deux charges"; else if (Math.abs(rel.x) > 1.5 || Math.abs(rel.y) > 0.9) rel.end = "elle est partie, poussée par F = q·E"; else if (rel.t > 6) rel.end = "elle bouge à peine : F est trop faible"; }
      var P = rel || v, hx = Math.max(1, Math.abs(P.x) + 0.45), hy = Math.max(0.62, Math.abs(P.y) + 0.32), kz = drag ? 0.04 : 1 - Math.exp(-dt * 5); var hc = 0.5 + 0.1 * D.clamp(P.y / 0.2 + 0.5, -1, 1); if (demo.on){ z.h = 1; z.v = 0.62; z.c = 0.65; } else { z.h += (hx - z.h) * kz; z.v += (hy - z.v) * kz; z.c += (hc - z.c) * kz; }
      render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c08-charge-essai> */

/* <v8 p5-c08-condensateur> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : deux plaques en grand, E = U/d au-dessus, F = q·E dessous, l'électron laisse une trace à intervalles de temps égaux */
var M = D.M, H = 620, QE = 1.6e-19, ME = 9.11e-31, MP = 1.67e-27, LP = 4;
SFA.sim({
  id: "p5-c08-condensateur", ch: "c08", tag: "Champ uniforme",
  titre: "Entre deux plaques : champ uniforme et déviation d'une particule",
  resume: "Une tension crée un champ E = U/d, le même partout entre les plaques : l'électron y subit une force constante et décrit une parabole.",
  but: "Un électron traverse deux plaques chargées. Tire la plaque du haut pour changer d, ou la pointe bleue pour changer la vitesse. Triple la tension : que devient la déviation ? Essaie ensuite un proton. À partir de quelle tension la particule touche-t-elle une plaque ?",
  aRetenir: "Entre deux plaques : E = U/d (uniforme). Force constante F = q·E : la particule suit une parabole (comme un projectile) : a = q·E/m et y = ½·a·t² avec t = x/v₀. La déviation est d'autant plus grande que E est grand et v₀ petite.",
  piege: "Le champ uniforme n'est valable qu'entre les plaques (loin des bords). L'électron est dévié vers la plaque +, le proton vers la plaque −. À même champ, le proton, 1 836 fois plus massif, est bien moins dévié (modèle sans pesanteur, qui est négligeable ici).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.5, T0 = 0, ph = 0, G = {}, drag = null, v = {U: 100, d: 3, v: 15, p: "e", s: 1};
    var U = k.slider("Tension entre les plaques U", 10, 300, 5, 100, "V", stop), d = k.slider("Distance entre les plaques d", 1, 5, 0.5, 3, "cm", stop), v0 = k.slider("Vitesse d'entrée v₀", 5, 30, 1, 15, "·10⁶ m/s", stop), part = k.seg("Particule", [["e", "Électron (−)"], ["p", "Proton (+)"]], "e", stop), pol = k.seg("Plaque du haut", [[1, "+"], [-1, "−"]], 1, stop);
    var demo = D.demo(k, function(){ ph = 0; pol.set(1); drive(0); }), ro = k.readouts(["Champ E = U/d", "Force F = e·E", "Accélération a = F/m", "Durée entre les plaques", "Déviation à la sortie"]), nt = D.note(k);
    function lire(){ v = {U: +U.value, d: +d.value, v: +v0.value, p: part.value, s: +pol.value}; }
    function stop(){ if (demo.on) ph = pha(demo.t); demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function pha(t){ return t < 18.2 ? (t / 3.1) % 1 : t < 22.6 ? ((t - 18.2) / 2.9) % 1 : ((t - 22.6) / 3.1) % 1; }
    function drive(t){ v = {U: va(t, [[12.2, 100], [13.8, 300], [27, 300], [27.5, 100]]), d: 3, v: 15, p: t >= 18.2 && t < 22.6 ? "p" : "e", s: 1}; U.set(Math.round(v.U / 5) * 5); d.set(3); v0.set(15); if (part.value !== v.p) part.set(v.p); ph = pha(t); }
    var TI = [[0, "Où va cet électron ?"],
      [3.3, [["Même champ partout : "], ["3 330 V/m", "RO"]], ["entre les plaques, toutes les flèches sont égales"]],
      [7.6, [["Une "], ["force constante", "OR"], [", vers la plaque +"]], ["sa charge est négative : la force est opposée au champ", "charge négative : force opposée au champ"]],
      [12.2, "On triple la tension"],
      [14, [["Tension × 3 : "], ["déviation × 3", "VE"]], ["6,2 mm au lieu de 2,1 mm à la sortie"]],
      [18.2, "Et un proton ? Presque tout droit", ["1 800 fois plus lourd ; il dévie à peine, vers la plaque −", "1 800 fois plus lourd que l'électron"]],
      [22.6, [["L'électron "], ["dévie vers la plaque +", "RO"]], ["force constante, donc parabole, comme une balle lancée", "une parabole, comme une balle lancée"]]];
    function phys(){ var E = v.U / (v.d / 100), m = v.p === "e" ? ME : MP, F = QE * E, a = F / m, w = v.v * 1e6, T = LP / 100 / w, y = 0.5 * a * T * T, hit = y > v.d / 200, up = (v.p === "e" ? 1 : -1) * v.s > 0 ? 1 : -1, xh = hit ? w * Math.sqrt(v.d / 100 / a) * 100 : LP; return {E: E, F: F, a: a, T: T, y: y, hit: hit, up: up, xh: xh, w: w, pente: a * T / w, yat: function(x){ return x <= 0 ? 0 : x <= LP ? 50 * a * Math.pow(x / 100 / w, 2) * up : (y * 100 + a * T / w * (x - LP)) * up; }}; }
    function sci(x, n){ var e = Math.floor(Math.log10(x) + 1e-12), m = x / Math.pow(10, e); if (+m.toFixed(n) >= 10){ m /= 10; e++; } return D.fx(m, n) + "·10^{" + (e < 0 ? "−" + -e : e) + "}"; }
    function tx(s){ return s.replace(/\^\{([^}]*)\}/g, function(m, e){ return e.split("").map(function(z){ return z === "−" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[+z]; }).join(""); }); }
    function dev(y){ var mm = y * 1e3; return mm >= 0.0995 ? D.fx(mm, 1) + " mm" : mm >= 0.00095 ? D.fx(mm * 1e3, 1) + " µm" : D.fx(mm * 1e6, 0) + " nm"; }
    function champ(E){ return D.fx(E >= 995 ? Math.round(E / 10) * 10 : E, 0); }
    c.pointer(function(type, q){ var p = V.pt(q), h = null; if (!G.u) return; if (Math.hypot(p.x - G.hx, p.y - G.hy) < 30) h = "d"; else if (Math.hypot(p.x - G.vx, p.y - G.vy) < 30) h = "v"; else if (p.x > G.x0 - 6 && p.x < G.x1 + 6 && Math.abs(p.y - G.top) < 16) h = "d"; if (type === "move"){ c.cv.style.cursor = h === "d" ? "ns-resize" : h === "v" ? "ew-resize" : "default"; return; }
      if (type === "down" && h){ stop(); drag = h; G.dec = h === "d" ? p.y - G.top : p.x - G.vx; G.u0 = G.u; } if (type === "drag" && drag === "d") d.set(D.clamp(Math.round((G.cy - p.y + G.dec) / G.u0 * 2 * 2) / 2, 1, 5)); if (type === "drag" && drag === "v") v0.set(D.clamp(Math.round((p.x - G.dec - G.va) / G.kv), 5, 30)); if (drag) lire(); if (type === "up") drag = null; });
    function bille(ctx, x, y, r, p){ M.cercle(ctx, x, y, r, p === "e" ? "BL" : "RO", 2, M.pale(ctx, p === "e" ? "BL" : "RO", 0.75)); M.line(ctx, [[x - r * 0.5, y], [x + r * 0.5, y]], p === "e" ? "BL" : "RO", 2.2); if (p === "p") M.line(ctx, [[x, y - r * 0.5], [x, y + r * 0.5]], "RO", 2.2); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), P = phys(), nm = v.p === "e" ? "électron" : "proton", al = function(a){ return on ? D.u(t, a, a + 0.5) : 1; }, q1 = on && t < 3.3, q2 = on && t < 7.6, i;
      M.page(ctx, W, H); if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, P.hit ? [["L'" + nm + " "], ["touche la plaque", "RO"]].map(function(z, j){ return j || v.p === "e" ? z : ["Le proton "]; }) : [[v.p === "e" ? "L'électron sort dévié de " : "Le proton dévie de "], [dev(P.y), "VE"]], P.hit ? ["après " + D.fx(P.xh, 1) + " cm : baisse U, écarte les plaques ou lance-le plus vite", "après " + D.fx(P.xh, 1) + " cm entre les plaques"] : ["vers la plaque " + (v.p === "e" ? "+" : "−") + ", en " + D.fx(P.T * 1e9, 1) + " milliardièmes de seconde", "vers la plaque " + (v.p === "e" ? "+" : "−")]);
      /* E = U/d */
      M.eq(ctx, [["*E*", "RO"], " = ", {f: [["*U*"], [["*d*", "VE"]]]}, " = ", {f: [[D.fx(v.U, 0) + " V"], [[D.nz(v.d / 100, 3) + " m", "VE"]]]}, Math.abs(P.E - Math.round(P.E / 10) * 10) < 0.01 || q1 ? " = " : " ≈ ", [q1 ? "?" : champ(P.E) + " V/m", "RO"]], W / 2, 120, {s: mob ? 32 : 37, mx: W - 32});
      /* géométrie : même échelle en largeur et en hauteur */
      var u = Math.min((W - (mob ? 118 : 196)) / LP, 236 / v.d), cy = mob ? 302 : 312, x0 = mob ? (W - 72 - LP * u) * 0.85 : (W - LP * u) / 2 - 22, X = function(x){ return x0 + x * u; }, Y = function(y){ return cy - y * u; }, top = Y(v.d / 2), bot = Y(-v.d / 2), ep = 11, x1 = X(LP), xg = Math.max(8, x0 - 92); G.u = u; G.cy = cy; G.top = top; G.x0 = x0; G.x1 = x1;
      function plaque(y, plus, haut){ var cc = plus ? "RO" : "BL", ya = haut ? y - ep : y; D.raw(ctx, function(){ ctx.fillStyle = M.pale(ctx, cc, 0.72).slice(1); ctx.strokeStyle = M.col(ctx, cc); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.rect(x0, ya, x1 - x0, ep); ctx.fill(); ctx.stroke(); }); for (var j = 0; j < 8; j++){ var xx = x0 + (x1 - x0) * (j + 0.5) / 8, yy = haut ? y - ep - 12 : y + ep + 12; M.line(ctx, [[xx - 5, yy], [xx + 5, yy]], cc, 2); if (plus) M.line(ctx, [[xx, yy - 5], [xx, yy + 5]], cc, 2); } }
      plaque(top, v.s > 0, true); plaque(bot, v.s < 0, false);
      /* champ : flèches égales, du + vers le − */
      var aE = on ? 0.35 + 0.65 * al(3.3) : 1, n = 5; ctx.save(); ctx.globalAlpha *= aE * (on && t > 7.6 ? 0.55 : 0.8); for (i = 0; i < n; i++){ var xe = x0 + (x1 - x0) * (i + 0.5) / n, a0 = v.s > 0 ? top + 7 : bot - 7, a1 = v.s > 0 ? bot - 7 : top + 7; M.fl(ctx, xe, a0, xe, a1, "RO", 1.5, 10); } ctx.restore(); M.nomvec(ctx, "E", "", x0 + (x1 - x0) * 0.1 - 15, bot - cy < 60 ? cy + (v.s > 0 ? 1 : -1) * 20 : v.s > 0 ? bot - 24 : top + 30, bot - cy < 60 ? 16 : mob ? 19 : 22, "RO", "center");
      /* axe d'entrée */
      M.line(ctx, [[xg, cy], [W - 12, cy]], "GR", 1.1, [3, 4]);
      /* trajectoire et trace à intervalles de temps égaux */
      var xa = (xg - x0) / u, xz = (W - 16 - x0) / u, fin = P.hit ? P.xh : xz, pos = D.lerp(xa, fin, Math.min(1, ph / 0.94)), K = [], j; for (j = 0; j <= 90; j++){ var xc = D.lerp(xa, fin, j / 90); K.push([X(xc), Y(P.yat(xc))]); } M.line(ctx, K, M.pale(ctx, "EN", 0.62), 1.6);
      var K2 = []; for (j = 0; j <= 90; j++){ xc = D.lerp(xa, pos, j / 90); K2.push([X(xc), Y(P.yat(xc))]); } M.line(ctx, K2, "EN", 2.4); var pt = 0.5, px = X(pos), py = Y(P.yat(pos)), ds = pos > 0 && pos < LP, aF = al(7.6), LF = D.clamp((mob ? 17 : 24) * P.E / 3333, 8, Math.abs(top - cy) * 0.6), sF = -P.up;
      for (j = Math.ceil(xa / pt); j * pt < pos - 0.16; j++){ var xj = j * pt, yj = Y(P.yat(xj)), din = xj > 0.01 && xj < LP - 0.01; if (aF > 0 && din && j % 2 === 0 && Math.abs(yj + sF * LF - cy) < bot - cy - 5){ ctx.save(); ctx.globalAlpha *= aF * 0.5; M.fl(ctx, X(xj), yj, X(xj), yj + sF * LF, "OR", 2, 9); ctx.restore(); } M.pt(ctx, X(xj), yj, M.pale(ctx, v.p === "e" ? "BL" : "RO", 0.35), 3.4); }
      /* déviation à la sortie */
      if (!P.hit && (!on || t > 8.4)){ var ys = Y(P.yat(LP)), xd = x1 + (mob ? 15 : 20), yl = cy - P.up * -17; M.line(ctx, [[x1, ys], [xd + 6, ys]], "VE", 1, [3, 3]); if (Math.abs(ys - cy) > 8){ M.fl(ctx, xd, (ys + cy) / 2, xd, ys, "VE", 1.6, 7); M.fl(ctx, xd, (ys + cy) / 2, xd, cy, "VE", 1.6, 7); } M.T(ctx, dev(P.y), xd - (mob ? 8 : 6), yl, {s: mob ? 15.5 : 18, c: "VE"}); }
      if (P.hit){ var xc2 = X(P.xh), yc2 = P.up > 0 ? top : bot; M.line(ctx, [[xc2 - 7, yc2 - 7], [xc2 + 7, yc2 + 7]], "RO", 3); M.line(ctx, [[xc2 - 7, yc2 + 7], [xc2 + 7, yc2 - 7]], "RO", 3); }
      /* cote d */
      var xq = W - 14; M.line(ctx, [[x1 + 4, top], [xq + 5, top]], "VE", 1, [3, 4]); M.line(ctx, [[x1 + 4, bot], [xq + 5, bot]], "VE", 1, [3, 4]); M.fl(ctx, xq, cy, xq, top, "VE", 1.3, 8); M.fl(ctx, xq, cy, xq, bot, "VE", 1.3, 8); M.T(ctx, "*d* = " + D.nz(v.d, 1) + " cm", xq - 8, bot - cy < 75 ? bot + 19 : P.up > 0 || P.hit ? D.lerp(cy, bot, 0.62) : D.lerp(cy, top, 0.62), {s: mob ? 15 : 17, c: "VE", a: "right"});
      /* particule : vitesse en bleu, force en orange */
      if (ph < 0.985){ if (ds && aF > 0){ ctx.save(); ctx.globalAlpha *= aF; M.fl(ctx, px, py, px, py + sF * LF, "OR", 3.4, 12); M.nomvec(ctx, "F", "", px + 16, py + sF * Math.max(20, LF * 0.72), mob ? 18 : 21, "OR", "center"); ctx.restore(); } bille(ctx, px, py, mob ? 9.5 : 11.5, v.p); }
      /* v₀ : flèche d'entrée, à tirer */
      var vy = cy - 30, va0 = mob ? 12 : xg + 4, kv = (x0 - va0 - (mob ? 2 : 14)) / 30; G.va = va0; G.kv = kv; G.vx = va0 + kv * v.v; G.vy = vy; M.fl(ctx, va0, vy, G.vx, vy, "BL", 2.6, 10); M.T(ctx, "*v*_{0}", va0 + 2, vy - 21, {s: mob ? 17 : 19, c: "BL"});
      G.hx = x1 - 12; G.hy = top - ep / 2; if (!on){ M.poi(ctx, G.hx, G.hy, "VE", 7, T0); M.poi(ctx, G.vx, vy, "BL", 6, T0); }
      /* F = q·E */
      M.eq(ctx, [["*F*", "OR"], " = ", "*e*", " × ", ["*E*", "RO"], q2 || Math.abs(P.F - +P.F.toExponential(1)) < 1e-20 ? " = " : " ≈ ", q2 ? ["?", "OR"] : [sci(P.F, 1) + " N", "OR"]], W / 2, mob ? 504 : 512, {s: mob ? 29 : 34, mx: W - 32}); M.T(ctx, "*e* = 1,6·10^{−19} C : " + (v.p === "e" ? "l'électron porte la charge −*e*" : "le proton porte la charge +*e*"), W / 2, mob ? 542 : 552, {s: mob ? 14.5 : 16, c: "GR", a: "center", st: "i", mx: W - 28});
      M.leg(ctx, W, H - 17, [["*E* : champ", "RO"], ["*F* : force", "OR"], ["*d* : longueur", "VE"], ["*v*_{0} : vitesse", "BL"]].slice(0, mob ? 3 : 4), mob ? 13.5 : 15.5); V.end();
      ro.set(0, q1 ? "?" : champ(P.E) + " V/m"); ro.set(1, q2 ? "?" : tx(sci(P.F, 2)) + " N"); ro.set(2, q2 ? "?" : tx(sci(P.a, 2)) + " m/s²"); ro.set(3, D.fx(P.T * 1e9, 2) + " ns"); ro.set(4, q2 ? "?" : P.hit ? "touche la plaque" : dev(P.y));
      nt(P.hit ? "La déviation dépasserait d/2 = " + D.nz(v.d * 5, 1) + " mm avant la sortie : la particule touche la plaque " + (v.p === "e" ? "+" : "−") + "." : "Plaques longues de 4 cm. Les points marquent la position à intervalles de temps égaux ; le poids est négligeable devant F.", P.hit ? "warn" : ""); }
    k.draw(function(){ if (!demo.on && !drag) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { ph += dt / 3.1 * D.clamp(v.v / 15, 0.55, 1.6); if (ph > 1) ph = 0; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c08-condensateur> */


/* <v8 p5-c08-millikan> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 (labo épuré clair) : la chambre de Millikan vue de face, la gouttelette en grand avec ses deux forces, et l'axe des charges où chaque goutte tombe sur un nombre entier */
var H = 620, QE = 1.6e-19, GR = 9.81, RHO = 875, ETA = 1.8e-5, DP = 0.01, GT = {A: {r: 1.0, n: 4}, B: {r: 1.2, n: 6}, C: {r: 0.8, n: 2}, D: {r: 1.5, n: 11}}, NO = ["A", "B", "C", "D"], CF = "#d9650f", CP = "#1a5fa8";
SFA.sim({
  id: "p5-c08-millikan", ch: "c08", tag: "Expérience",
  titre: "Les gouttelettes de Millikan : mesurer la charge élémentaire",
  resume: "Règle la tension pour immobiliser la gouttelette : sa charge se calcule, et c'est toujours un nombre entier de fois e.",
  but: "Une gouttelette d'huile chargée est entre deux plaques distantes de 1,0 cm. Monte la tension jusqu'à ce qu'elle reste immobile. Alors q·E = m·g : sa charge s'inscrit sur l'axe du bas. Fais-le pour les quatre gouttelettes : que remarques-tu ?",
  aRetenir: "À l'équilibre : q·E = m·g avec E = U/d, donc q = m·g·d/U. En mesurant plusieurs gouttelettes, Millikan a trouvé des charges toujours multiples entiers d'une même valeur : la charge élémentaire e = 1,6·10⁻¹⁹ C.",
  piege: "Si la tension est trop faible, la gouttelette descend ; trop forte, elle monte (vitesse limite due aux frottements de l'air). On ne mesure q que lorsqu'elle est immobile : sinon le calcul q = m·g·d/U donne des valeurs non entières en multiples de e.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 29, tour = 0, T0 = 0, G = {}, drag = null, v = {g: "A", U: 300}, y = -0.85, carnet = {}, vu = {};
    var sel = k.seg("Gouttelette", NO.map(function(n){ return [n, n]; }), "A", function(){ stop(); y = -0.85; }), U = k.slider("Tension U entre les plaques", 0, 800, 1, 300, "V", stop);
    k.button("U − 1 V", function(){ stop(); U.set(Math.max(0, U.value - 1)); lire(); }); k.button("U + 1 V", function(){ stop(); U.set(Math.min(800, U.value + 1)); lire(); });
    k.button("Immobiliser la goutte", function(){ stop(); U.set(Math.round(par(v.g, v.U).eq)); lire(); }, true); k.button("Effacer les mesures", function(){ stop(); carnet = {}; });
    var tg = k.toggle("Montrer les électrons en trop sur la goutte", false);
    var demo = D.demo(k, function(){ carnet = {}; tour = 0; drive(0); }), ro = k.readouts(["Rayon de la goutte", "Poids m·g", "Force électrique q·E", "Charge q = m·g·d/U", "q / e"]), nt = D.note(k);
    function par(n, u){ var g = GT[n], m = 4 / 3 * Math.PI * Math.pow(g.r * 1e-6, 3) * RHO, P = m * GR, F = g.n * QE * u / DP; return {r: g.r, n: g.n, m: m, P: P, F: F, eq: P * DP / (g.n * QE), vd: (P - F) / (6 * Math.PI * ETA * g.r * 1e-6) * 1e6}; }
    function lire(){ v = {g: sel.value, U: +U.value}; }
    function stop(){ if (demo.on){ carnet = {}; NO.forEach(function(n){ if (vu[n]) carnet[n] = 1; }); } demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* démo : tension et gouttelette selon le temps ; la position de A vient de la vitesse (chute accélérée à l'écran) */
    var TG = [[0, "A"], [17.6, "B"], [19.8, "C"], [22, "D"]], U3 = {B: Math.round(par("B", 1).eq), C: Math.round(par("C", 1).eq), D: Math.round(par("D", 1).eq)}, UA = Math.round(par("A", 1).eq);
    function Ut(t, q){ return q && t < 1.5 ? va(t, [[0.3, U3.D], [1.4, 300]]) : t < 17.6 ? va(t, [[6.6, 300], [9.1, UA]]) : t < 19.8 ? va(t, [[17.6, UA], [18.5, U3.B]]) : t < 22 ? va(t, [[19.8, U3.B], [20.7, U3.C]]) : va(t, [[22, U3.C], [22.9, U3.D]]); }
    var YA = (function(){ var L = [-0.85], a = -0.85, i; for (i = 1; i <= 180; i++){ a += 0.1 * 0.0024 * (Math.abs(Ut(i / 10) - UA) < 0.5 ? 0 : par("A", Ut(i / 10)).vd); L.push(a); } return L; })();
    function drive(t){ var g = "A", t0 = 0; TG.forEach(function(z){ if (t >= z[0]){ g = z[1]; t0 = z[0]; } }); v = {g: g, U: Ut(t, tour)}; if (g === "A"){ var i = Math.min(179, Math.floor(t * 10)); y = D.lerp(YA[i], YA[i + 1], t * 10 - i); } else y = D.lerp(-0.95, 0.02, 1 - Math.pow(1 - D.u(t, t0, t0 + 0.9), 2)); U.set(Math.round(v.U)); if (sel.value !== g) sel.set(g); vu = {A: t > 13.2, B: t > 18.7, C: t > 20.9, D: t > 23.1}; }
    var TI = [[0, "Un électron : quelle charge ?"],
      [3.3, [["À 300 V, "], ["la goutte tombe", "#c8372d"]], ["le poids l'emporte sur la force électrique"]],
      [6.6, "On monte la tension"],
      [9.2, [["À 562 V, "], ["elle s'immobilise", "#0f7a5c"]], ["la force électrique équilibre le poids"]],
      [13.2, [["Sa charge : "], ["4 électrons en trop", "#0f7a5c"]], ["6,4·10^{−19} C en tout : on divise par 4"]],
      [17.6, "On immobilise trois autres gouttes"],
      [23.8, [["Un électron : "], ["1,6·10^{−19} C", "#0f7a5c"]], ["toujours un nombre entier d'électrons en trop", "toujours un nombre entier d'électrons"]]];
    function sci(x, n){ var e = Math.floor(Math.log10(x) + 1e-12), m = x / Math.pow(10, e); if (+m.toFixed(n) >= 10){ m /= 10; e++; } return D.fx(m, n) + "·10^{" + (e < 0 ? "−" + -e : e) + "}"; }
    function tx(s){ return s.replace(/\^\{([^}]*)\}/g, function(m, e){ return e.split("").map(function(z){ return z === "−" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[+z]; }).join(""); }); }
    c.pointer(function(type, q){ var p = V.pt(q), h = null; if (!G.tx) return; if (Math.abs(p.x - G.tx) < 34 && p.y > G.t0 - 16 && p.y < G.t1 + 16) h = "u"; else if (p.y < 160 && p.y > 88 && p.x < G.cm + 30) h = "s"; else if (p.y > 430) NO.forEach(function(n){ var b = G["b" + n]; if (b && Math.hypot(p.x - b[0], p.y - b[1]) < 19) h = n; });
      if (type === "move"){ c.cv.style.cursor = h === "u" ? "ns-resize" : h ? "pointer" : "default"; return; } if (type === "down" && h){ stop(); if (h === "u") drag = "u"; else { var s = h === "s" ? NO[(NO.indexOf(v.g) + 1) % 4] : h; sel.set(s); y = -0.85; lire(); } } if (drag && (type === "down" || type === "drag")){ U.set(D.clamp(Math.round((G.t1 - p.y) / (G.t1 - G.t0) * 800), 0, 800)); lire(); } if (type === "up") drag = null; });
    function metal(ctx, x, yy, w, h, dk){ D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } D.rr(ctx, x, yy, w, h, 4); ctx.fillStyle = D.lin(ctx, 0, yy, 0, yy + h, dk ? [[0, "#8f9db2"], [0.35, "#667388"], [1, "#3a4558"]] : [[0, "#f3f5f8"], [0.35, "#c9d0d9"], [1, "#8d97a5"]]); ctx.fill(); ctx.restore(); }); }
    function signe(ctx, x, yy, plus, col, s){ D.line(ctx, [[x - s, yy], [x + s, yy]], col, 2.4); if (plus) D.line(ctx, [[x, yy - s], [x, yy + s]], col, 2.4); }
    function goutte(ctx, x, yy, r, n, al){ D.raw(ctx, function(){ ctx.save(); D.disc(ctx, x, yy, r + 9, "rgba(235,170,40,.18)"); ctx.beginPath(); ctx.arc(x, yy, r, 0, 6.2832); ctx.fillStyle = D.rad(ctx, x - r * 0.35, yy - r * 0.4, r * 0.1, r * 1.5, [[0, "#fff3c4"], [0.35, "#f7cc55"], [0.8, "#dc9a1c"], [1, "#a96c08"]]); ctx.fill(); ctx.strokeStyle = "rgba(130,80,5,.65)"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.globalAlpha *= 0.8; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.ellipse(x - r * 0.38, yy - r * 0.46, r * 0.24, r * 0.14, -0.6, 0, 6.2832); ctx.fill(); ctx.restore();
        if (n && al > 0){ ctx.save(); ctx.globalAlpha *= al; for (var i = 0; i < n; i++){ var ro1 = n < 3 ? 0.42 : i < Math.min(n, 7) && n > 7 || n <= 7 ? 0.62 : 0.2, nn = n > 7 ? (i < 7 ? 7 : n - 7) : n, a = (n > 7 && i >= 7 ? i - 7 : i) * 6.2832 / nn + 0.5, xx = x + Math.cos(a) * r * ro1, yz = yy + Math.sin(a) * r * ro1, q = Math.min(5.4, r * 0.23); D.disc(ctx, xx, yz, q, "#1f5fbf"); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(xx - q * 0.55, yz); ctx.lineTo(xx + q * 0.55, yz); ctx.stroke(); } ctx.restore(); } }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), P = par(v.g, v.U), eqb = Math.abs(v.U - P.eq) / P.eq < 0.006, i, qm = v.U > 0 ? P.P * DP / v.U : 0, cn = on ? vu : carnet, lu = on ? t >= 13.2 && vu[v.g] : eqb; if (!on && eqb) carnet[v.g] = 1;
      if (on && !h[2]){ var sq = mob ? 24 : 29; while (sq > 16 && D.tw(ctx, h[1], sq, 800) > W - 44) sq -= 0.5; D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= D.u(t, h[0], h[0] + 0.3); D.T(ctx, h[1], 24, 47, {s: sq, w: 800, a: "left"}); ctx.restore(); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3));
      else D.head(ctx, W, eqb ? [["Immobile : "], ["q = " + P.n + " e", D.GREEN]] : [[P.vd > 0 ? "La goutte descend" : "La goutte monte", D.RED]], eqb ? ["q = m·g·d/U ≈ " + sci(qm, 1) + " C avec U = " + D.fx(v.U, 0) + " V", "U = " + D.fx(v.U, 0) + " V"] : P.vd > 0 ? ["le poids l'emporte : augmente la tension"] : ["la force électrique l'emporte : baisse la tension"]);
      /* ---- chambre ---- */
      D.card(ctx, 10, 92, W - 20, 336); var rc = mob ? 92 : 128, a = 24, b = W - 20 - rc, cm = G.cm = (a + b) / 2, yt = 172, yb = 388, ep = 15;
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, a, 0, b, 0, dk ? [[0, "rgba(120,170,230,.16)"], [0.12, "rgba(120,170,230,.05)"], [0.88, "rgba(120,170,230,.05)"], [1, "rgba(120,170,230,.16)"]] : [[0, "rgba(120,170,215,.30)"], [0.1, "rgba(160,200,235,.10)"], [0.9, "rgba(160,200,235,.10)"], [1, "rgba(120,170,215,.30)"]]); ctx.fillRect(a + 6, yt, b - a - 12, yb - yt); ctx.strokeStyle = dk ? "rgba(150,190,240,.5)" : "rgba(90,130,175,.55)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(a + 6, yt); ctx.lineTo(a + 6, yb); ctx.moveTo(b - 6, yt); ctx.lineTo(b - 6, yb); ctx.stroke(); ctx.strokeStyle = dk ? "rgba(255,255,255,.12)" : "rgba(255,255,255,.9)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(b - 14, yt + 22); ctx.lineTo(b - 14, yb - 22); ctx.stroke(); });
      /* champ, du + vers le − */
      var fa = D.clamp(v.U / 800, 0, 1); ctx.save(); ctx.globalAlpha *= 0.16 + 0.3 * fa; for (i = 0; i < 6; i++){ var xf = a + 44 + (b - a - 74) * i / 5; if (Math.abs(xf - cm) > 26 && v.U > 5) D.arrow(ctx, xf, yt + 20, xf, yb - 9, "#c8372d", 1.6, 8); } ctx.restore();
      /* plaques : celle du haut est percée */
      metal(ctx, a - 4, yt - ep, cm - 8 - a + 4, ep, dk); metal(ctx, cm + 8, yt - ep, b + 4 - cm - 8, ep, dk); metal(ctx, a - 4, yb, b - a + 8, ep, dk); D.line(ctx, [[a, yt], [cm - 9, yt]], "#c8372d", 3.2); D.line(ctx, [[cm + 9, yt], [b, yt]], "#c8372d", 3.2); D.line(ctx, [[a, yb], [b, yb]], "#1f5fbf", 3.2);
      var ns = mob ? 4 : 6; for (i = 0; i < ns; i++){ [[a + 12, cm - 20], [cm + 20, b - 12]].forEach(function(z, j){ if (i % 2 === j) signe(ctx, D.lerp(z[0], z[1], (i + 0.5) / ns), yt + 11, true, "#c8372d", 4); }); signe(ctx, a + 14 + (b - a - 28) * (i + 0.5) / ns, yb - 11, false, "#1f5fbf", 4.5); }
      /* pulvérisateur et brouillard d'huile */
      D.raw(ctx, function(){ var bx = a + 13, by = 120, pr = on ? (t < 0.5 || t >= 17.6 && t < 18 || t >= 19.8 && t < 20.2 || t >= 22 && t < 22.4) : y < -0.6, sq2 = pr ? 0.82 : 1; ctx.fillStyle = D.rad(ctx, bx - 4, by - 6, 2, 20, [[0, "#e98a7c"], [1, "#a83424"]]); ctx.beginPath(); ctx.ellipse(bx, by, 15 * sq2, 17, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#9fb0c8" : "#7f8b9b"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(bx + 15, by); ctx.lineTo(cm - 30, by); ctx.stroke(); ctx.strokeStyle = dk ? "#d5dfec" : "#e6ebf1"; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = "#c9982f"; ctx.beginPath(); ctx.moveTo(cm - 32, by - 6); ctx.lineTo(cm - 20, by - 3); ctx.lineTo(cm - 20, by + 3); ctx.lineTo(cm - 32, by + 6); ctx.fill();
        for (i = 0; i < 26; i++){ var u = (T0 * 0.35 + i / 26) % 1, xx = cm - 18 + u * 30 + Math.sin(i * 7.3) * 12 * u, yy = by + Math.sin(i * 3.1) * 7 * u + u * u * 30; if (yy < yt - ep - 2) D.disc(ctx, xx, yy, 1.5 + (i % 3) * 0.4, "rgba(214,148,28," + (0.75 * (1 - u)).toFixed(2) + ")"); } });
      /* cote d */
      var xc = a + (mob ? 20 : 26), ym = (yt + yb) / 2; D.arrow(ctx, xc, ym, xc, yt + 21, D.MUT, 1.5, 7); D.arrow(ctx, xc, ym, xc, yb - 21, D.MUT, 1.5, 7); D.T(ctx, "1,0 cm", xc + 6, ym + 62, {s: 13, w: 700, c: D.MUT, a: "left", halo: true});
      /* gouttelette et ses deux forces */
      var r = (mob ? 8 : 9) + 11 * P.r, yg = ym + D.clamp(y, -0.97, 0.95) * ((yb - yt) / 2 - r - 4), ke = tg.value || on && t >= 13.2 ? 1 : 0, L = 58 / P.P, Lp = P.P * L, Lf = Math.min(P.F * L, 92), jx = Math.sin(T0 * 21) * 0.5, fs = on ? D.u(t, 2.9, 3.5) : 1; if (on && v.g !== "A") fs = 1;
      if (!on) Lf = Math.min(Lf, yg - r - yt - 20); var af = (y < -0.72 ? 0 : D.u(y, -0.72, -0.6)) * (on ? D.u(yg - r - Lf, yt + 2, yt + 18) : 1); goutte(ctx, cm + jx, yg, r, P.n, ke * (on && t < 13.9 ? D.u(t, 13.2, 13.8) : 1));
      if (fs * af > 0){ ctx.save(); ctx.globalAlpha *= fs * af; var hb = Math.min(Lp, yb - 8 - yg); D.arrow(ctx, cm, yg + r + 1, cm, yg + r + hb, D.INK, 4, 12); D.T(ctx, "poids", cm + 13, yg + r + 24, {s: mob ? 14.5 : 16, w: 800, a: "left", halo: true}); if (Lf > 9){ D.arrow(ctx, cm, yg - r - 1, cm, yg - r - Lf, CF, 4, Math.min(12, Lf)); D.T(ctx, mob ? "force élec." : "force électrique", cm + 13, yg - r - Math.max(15, Lf * 0.5), {s: mob ? 14 : 16, w: 800, c: CF, a: "left", halo: true}); } ctx.restore(); }
      /* ---- générateur ---- */
      var gx = W - 10 - rc + 14, gw = rc - 24, gy = 128, gh = 268; D.raw(ctx, function(){ ctx.lineCap = "round"; ctx.lineJoin = "round"; [["#c8372d", yt - ep / 2, gy - 10], ["#1f5fbf", yb + ep / 2, gy + gh + 12]].forEach(function(z, j){ ctx.strokeStyle = z[0]; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(b + 4, z[1]); if (j){ ctx.lineTo(b + 4, z[2]); ctx.arcTo(gx + gw / 2, z[2], gx + gw / 2, gy + gh, 8); } else { ctx.lineTo(b + 9, z[1]); ctx.arcTo(b + 9, z[2], gx, z[2], 8); ctx.lineTo(gx + gw / 2 - 6, z[2]); ctx.arcTo(gx + gw / 2, z[2], gx + gw / 2, gy, 6); } ctx.lineTo(gx + gw / 2, j ? gy + gh : gy); ctx.stroke(); });
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; D.rr(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = D.lin(ctx, 0, gy, 0, gy + gh, dk ? [[0, "#33476b"], [1, "#1c2b45"]] : [[0, "#3c5275"], [1, "#22344f"]]); ctx.fill(); ctx.restore(); D.rr(ctx, gx + 7, gy + 12, gw - 14, 42, 6); ctx.fillStyle = "#0c1712"; ctx.fill(); });
      D.raw(ctx, function(){ D.T(ctx, D.fx(v.U, 0) + " V", gx + gw / 2, gy + 34, {s: mob ? 19 : 25, w: 800, c: "#8ff0b4"}); D.T(ctx, "tension", gx + gw / 2, gy + 70, {s: 13.5, w: 700, c: "#d6e2f2"}); });
      var txx = G.tx = gx + gw / 2 - (mob ? 9 : 12), t0 = G.t0 = gy + 96, t1 = G.t1 = gy + gh - 22, yu = t1 - (t1 - t0) * v.U / 800; D.raw(ctx, function(){ D.rr(ctx, txx - 4, t0, 8, t1 - t0, 4); ctx.fillStyle = "#101d31"; ctx.fill(); D.rr(ctx, txx - 4, yu, 8, t1 - yu, 4); ctx.fillStyle = "#e08a1e"; ctx.fill(); [0, 200, 400, 600, 800].forEach(function(z){ var yy = t1 - (t1 - t0) * z / 800; D.line(ctx, [[txx + 9, yy], [txx + 15, yy]], "#9db1cc", 1.5); D.T(ctx, String(z), txx + 18, yy + 0.5, {s: 12.2, w: 700, c: "#c3d2e6", a: "left"}); }); D.disc(ctx, txx, yu, 11, "#ffffff"); D.disc(ctx, txx, yu, 6.5, "#e08a1e"); }); if (!on) D.appel(ctx, txx, yu, 13, "#ffb45e", T0);
      /* ---- axe des charges ---- */
      D.card(ctx, 10, 438, W - 20, H - 448); D.T(ctx, mob ? "électrons en trop sur chaque goutte (e⁻)" : "électrons en trop sur chaque goutte (e⁻ : un électron)", 24, 459, {s: mob ? 14 : 15, w: 700, c: D.MUT, a: "left"});
      var xa = 34, xb = W - 38, ya = 568, Xn = function(n){ return xa + (xb - xa) * n / 12; }; D.arrow(ctx, xa - 8, ya, xb + 18, ya, D.INK, 2, 9); for (i = 0; i <= 12; i++){ D.line(ctx, [[Xn(i), ya - 5], [Xn(i), ya + 5]], D.INK, 1.8); D.T(ctx, String(i), Xn(i), ya + 18, {s: mob ? 13 : 14.5, w: 800, c: D.INK}); }
      NO.forEach(function(n, j){ var g = GT[n], x = Xn(g.n), rr = mob ? 12 : 14, t9 = {A: 13.2, B: 18.7, C: 20.9, D: 23.1}[n], ar = on ? D.ease(D.u(t, t9, t9 + 0.7)) : 1; G["b" + n] = [x, 528]; if (cn[n]){ var yy = D.lerp(yg + r, 528, ar), xx = D.lerp(cm, x, ar); if (ar > 0.98) D.line(ctx, [[x, 528 + rr], [x, ya - 3]], D.GREEN, 2, [3, 3]); goutte(ctx, xx, yy, rr, 0, 0); D.raw(ctx, function(){ D.T(ctx, n, xx, yy + 0.5, {s: rr + 1, w: 800, c: "#4a2c00"}); }); if (ar > 0.98) D.T(ctx, g.n + " e⁻", x, 528 - rr - 14, {s: mob ? 15 : 17, w: 800, c: D.GREEN}); } });
      var fin = on && tour ? 1 - D.u(t, 0.1, 0.7) : 0; if (fin > 0){ ctx.save(); ctx.globalAlpha *= fin; NO.forEach(function(n){ var x = Xn(GT[n].n), rr = mob ? 12 : 14; goutte(ctx, x, 528, rr, 0, 0); D.raw(ctx, function(){ D.T(ctx, n, x, 528.5, {s: rr + 1, w: 800, c: "#4a2c00"}); }); D.T(ctx, GT[n].n + " e⁻", x, 528 - rr - 14, {s: mob ? 15 : 17, w: 800, c: D.GREEN}); }); ctx.restore(); }
      if (fin < 0.05 && !cn.A && !cn.B && !cn.C && !cn.D) D.T(ctx, on ? "?" : "immobilise une goutte pour la placer ici", W / 2, 520, {s: on ? 30 : 15, w: 700, c: D.MUT});
      V.end();
      ro.set(0, D.fx(P.r, 1) + " µm"); ro.set(1, tx(sci(P.P, 2)) + " N"); ro.set(2, on && t < 3.3 ? "?" : v.U < 0.5 ? "0 N" : tx(sci(P.F, 2)) + " N"); ro.set(3, lu ? tx(sci(qm, 2)) + " C" : "pas encore immobile"); ro.set(4, lu ? D.fx(qm / QE, 2) : "—"); if (on && t >= 9.2 && t < 13.2){ ro.set(3, "à calculer"); }
      nt(lu ? "m = " + tx(sci(P.m, 2)) + " kg, d = 0,010 m, U = " + D.fx(v.U, 0) + " V : q = m·g·d/U ≈ " + tx(sci(qm, 2)) + " C, soit " + P.n + " électrons en trop, avec e = 1,6·10⁻¹⁹ C (valeur absolue : un électron porte −e)." : "La charge ne se calcule par q = m·g·d/U que si la goutte est immobile. Goutte très agrandie, mouvement accéléré ; poussée de l'air négligée.", lu && !on ? "ok" : ""); }
    k.draw(function(){ if (!demo.on && !drag) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour = 1; } drive(demo.t); } else { var P = par(v.g, v.U); if (Math.abs(v.U - P.eq) / P.eq < 0.006) y += (D.clamp(y, -0.35, 0.35) - y) * Math.min(1, dt * 1.5); else { y += D.clamp(P.vd * 0.0036, -0.9, 0.9) * dt; if (y > 1.02) y = -0.95; if (y < -1.02) y = 0.95; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c08-millikan> */
})();
