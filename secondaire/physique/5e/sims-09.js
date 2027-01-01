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
/* Chapitre 9 · Potentiel, énergie électrique et condensateur */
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
var K = 9.0e9, QE = 1.6e-19, ME = 9.11e-31, MP = 1.67e-27, MA = 6.64e-27, C0 = 3.0e8;

SFA.sim({
  id: "p5-c09-equipotentielles", ch: "c09", tag: "Carte",
  titre: "Carte des équipotentielles et travail entre deux points",
  resume: "Équipotentielles et lignes de champ de deux charges ou d'un condensateur plan ; une sonde qu'on déplace lit le potentiel, et le travail de A à B se calcule par W = q·U<sub>AB</sub>.",
  but: "La sonde A se promène sur la carte : le long d'une équipotentielle, son potentiel ne change pas ; quand elle suit une ligne de champ dans le sens du champ, il baisse. Attrape la sonde A ou le point B et place-les où tu veux. Lis V<sub>A</sub>, V<sub>B</sub>, la tension U<sub>AB</sub> et le travail de la force électrique sur une charge q qui va de A à B. Passe ensuite au condensateur plan.",
  aRetenir: "Une équipotentielle relie les points de même potentiel ; elle est perpendiculaire aux lignes de champ. Le potentiel baisse dans le sens du champ E. U<sub>AB</sub> = V<sub>A</sub> − V<sub>B</sub>, et le travail de la force électrique sur une charge q qui va de A à B vaut W<sub>AB</sub> = q·U<sub>AB</sub> : il ne dépend pas du chemin suivi. Entre les armatures d'un condensateur plan, le champ est uniforme : E = U/d, et les équipotentielles sont des plans parallèles aux armatures, régulièrement espacés.",
  piege: "V = 0 ne veut pas dire E = 0 : entre deux charges opposées, au milieu, V = 0 mais le champ y est intense, dirigé de + vers −. Le travail est nul le long d'une équipotentielle (la force est perpendiculaire au déplacement), pas forcément ailleurs. Et le potentiel n'est pas l'énergie potentielle : E<sub>p</sub> = q·V.",
  build: function(k, S){
    var D = LABC, c = k.canvas(470, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(660, Math.round(w * 1.48)) : Math.round(w * 0.94); });
    var KC = 9.0e9, DCOND = 0.05;
    function stop(){ demo.stop(); }
    /* en-tête : 2 lignes + message à droite si tout tient (pire cas mesuré), sinon message en 3e ligne */
    function hdrThree(ctx, W, bigs, subs, msgs){ if (W < 460) return true; var a = 0, m = 0; bigs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 24, 800)); }); subs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 13, 600)); }); msgs.forEach(function(t){ m = Math.max(m, D.tw(ctx, t, 15, 800)); }); return 16 + a + 32 + m + 16 > W - 20; }
    function hdrDraw(ctx, W, three, big, sub, msg, o){ o = o || {};
      if (!three){ D.head(ctx, 10, 10, W - 20, 60, big, sub, {bs:24, ss:13, c:o.bc, sc:o.sc}); if (msg) D.T(ctx, msg, W - 26, 40, {s:o.ms || 14, w:800, a:"right", c:o.mc || D.BLUE}); return 60; }
      var mob = W < 460; D.card(ctx, 10, 10, W - 20, 84); D.T(ctx, big, 26, 35, {s:mob ? 22 : 24, w:800, a:"left", c:o.bc || D.INK}); D.T(ctx, sub, 26, 60, {s:mob ? 12 : 13, w:600, a:"left", c:o.sc || D.MUT}); if (msg) D.T(ctx, msg, 26, 80, {s:mob ? 12 : 13, w:800, a:"left", c:o.mc || D.BLUE}); return 84; }
    var mode = k.select("Situation", [["2q", "Deux charges ponctuelles"], ["cond", "Condensateur plan (d = 5 cm)"]], "2q", function(){ show(); reset(); });
    var q1 = k.slider("Charge q₁ (à gauche)", -5, 5, 0.5, 4, "nC", stop);
    var q2 = k.slider("Charge q₂ (à droite)", -5, 5, 0.5, -4, "nC", stop);
    var uc = k.slider("Tension entre les armatures U", 10, 200, 10, 100, "V", stop);
    var qt = k.slider("Charge q qui va de A à B", -5, 5, 0.5, 1, "nC", stop);
    var demo = D.demo(k, function(){ reset(); });
    var ro = k.readouts(["V en A (sonde)", "V en B", "U<sub>AB</sub> = V<sub>A</sub> − V<sub>B</sub>", "Travail W<sub>AB</sub> = q·U<sub>AB</sub>", "Champ E en A"]);
    var nt = k.note("", "");
    function ctlOf(s){ return s.el.closest ? s.el.closest(".ctl") : s.el.parentNode; }
    function show(){ var two = mode.value !== "cond"; ctlOf(q1).style.display = two ? "" : "none"; ctlOf(q2).style.display = two ? "" : "none"; ctlOf(uc).style.display = two ? "none" : ""; }
    var st = {T:0, dt:0, drag:null, A:null, B:null, hist:[], off:null, key:"", touched:false}, G = null;
    function cond(){ return mode.value === "cond"; }
    /* points de départ (en mètres) */
    function reset(keep){ st.dt = 0; if (!keep) st.hist = []; if (cond()){ st.A = [-0.017, -0.011]; st.B = [0.016, 0.006]; } else { st.A = [0, 0.62]; st.B = [-0.78, -0.3]; } st.Vt = null; }
    reset(); show();
    function chs(){ return [[-0.5, 0, q1.value], [0.5, 0, q2.value]]; }
    function V(x, y){
      if (cond()){ var u = D.clamp((x + DCOND / 2) / DCOND, 0, 1); return uc.value * (1 - u); }   /* armature + à gauche (V = U), − à droite (0 V) */
      var s = 0; chs().forEach(function(z){ if (z[2]) s += KC * z[2] * 1e-9 / Math.max(Math.hypot(x - z[0], y - z[1]), 0.03); }); return s;
    }
    function Ef(x, y){
      if (cond()) return [uc.value / DCOND, 0];
      var ex = 0, ey = 0; chs().forEach(function(z){ if (!z[2]) return; var dx = x - z[0], dy = y - z[1], r = Math.max(Math.hypot(dx, dy), 0.03), a = KC * z[2] * 1e-9 / (r * r * r); ex += a * dx; ey += a * dy; }); return [ex, ey];
    }
    /* pas des équipotentielles : environ k·q/(1,8 m), arrondi à une valeur simple */
    function step(){ if (cond()) return uc.value / 10; var qm = Math.max(Math.abs(q1.value), Math.abs(q2.value)); if (!qm) return 10; var t = qm * 5, L = [1, 2, 2.5, 5, 10, 15, 20, 25, 50], b = L[0]; L.forEach(function(v){ if (Math.abs(v - t) < Math.abs(b - t)) b = v; }); return b; }
    function f1(v){ return S.fmt(v, Math.abs(v) < 100 ? 1 : 0); }
    function inR(p, r){ return r && p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3]; }
    c.pointer(function(type, p){
      if (!G) return;
      var a = G.w2s(st.A), b = G.w2s(st.B), hit = Math.hypot(p.x - a[0], p.y - a[1]) < 22 ? "A" : Math.hypot(p.x - b[0], p.y - b[1]) < 22 ? "B" : null;
      if (type === "move"){ c.cv.style.cursor = hit ? "grab" : "default"; return; }
      if (type === "down"){ st.drag = hit; if (hit){ demo.stop(); st.touched = true; } }
      if ((type === "down" || type === "drag") && st.drag){ var w = G.s2w(p.x, p.y); w[0] = D.clamp(w[0], G.x0, G.x1); w[1] = D.clamp(w[1], G.y0, G.y1); if (st.drag === "A" && Math.hypot(w[0] - st.A[0], w[1] - st.A[1]) > 0.08) st.brk = true; st[st.drag] = w; k.redraw(); }
      if (type === "up") st.drag = null;
    });
    /* carte (fond teinté, équipotentielles, lignes de champ) dessinée une fois dans un canevas hors écran */
    function buildMap(L, dk){
      var dpr = c.cv.width / c.W, cv = document.createElement("canvas"); cv.width = Math.round(L.fw * dpr); cv.height = Math.round(L.fh * dpr);
      var g = cv.getContext("2d"); g.scale(dpr, dpr);
      var dV = step(), cs = 4, nx = Math.ceil(L.fw / cs) + 1, ny = Math.ceil(L.fh / cs) + 1, Vg = [], i, j;
      var RED = dk ? [255, 122, 122] : [200, 55, 45], BLU = dk ? [106, 168, 255] : [26, 95, 168];
      for (j = 0; j < ny; j++){ var row = []; for (i = 0; i < nx; i++){ var w = L.s2w(L.fx + i * cs, L.fy + j * cs); row.push(V(w[0], w[1])); } Vg.push(row); }
      /* fond : teinte douce rouge (V > 0) ou bleue (V < 0) */
      var Vs = cond() ? uc.value : 5 * dV;
      var tc = document.createElement("canvas"); tc.width = nx; tc.height = ny; var tg = tc.getContext("2d"), im = tg.createImageData(nx, ny);
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++){ var v = Vg[j][i], t = Math.tanh((cond() ? v - uc.value / 2 : v) / Vs), cl = t > 0 ? RED : BLU, o = (j * nx + i) * 4; im.data[o] = cl[0]; im.data[o + 1] = cl[1]; im.data[o + 2] = cl[2]; im.data[o + 3] = Math.round(255 * Math.abs(t) * (dk ? 0.16 : 0.13)); }
      tg.putImageData(im, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(tc, 0, 0, nx * cs, ny * cs);
      /* équipotentielles : carrés marchants avec interpolation linéaire */
      var lev = [], n0 = cond() ? 0 : -10, n1 = 10; for (var m = n0; m <= n1; m++) lev.push(m * dV);
      lev = lev.filter(function(lv){ return cond() || Math.abs(lv) <= 100.001; });
      lev.forEach(function(lv){
        if (cond() && (lv <= 0 || lv >= uc.value)) return;
        var col = Math.abs(lv) < 1e-9 ? (dk ? "rgba(200,210,225,.75)" : "rgba(95,107,122,.85)") : (cond() ? (dk ? "rgba(244,197,66,.95)" : "rgba(180,83,9,.85)") : "rgba(" + (lv > 0 ? RED : BLU).join(",") + ",.9)");
        g.strokeStyle = col; g.lineWidth = Math.abs(lv) < 1e-9 ? 1.4 : 1.7; g.setLineDash(Math.abs(lv) < 1e-9 ? [5, 4] : []); g.beginPath();
        for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++){
          var a = Vg[j][i] - lv, b = Vg[j][i + 1] - lv, cc = Vg[j + 1][i + 1] - lv, d = Vg[j + 1][i] - lv, P = [];
          if ((a > 0) !== (b > 0)) P.push([i + a / (a - b), j]);
          if ((b > 0) !== (cc > 0)) P.push([i + 1, j + b / (b - cc)]);
          if ((d > 0) !== (cc > 0)) P.push([i + d / (d - cc), j + 1]);
          if ((a > 0) !== (d > 0)) P.push([i, j + a / (a - d)]);
          if (P.length >= 2){ g.moveTo(P[0][0] * cs, P[0][1] * cs); g.lineTo(P[1][0] * cs, P[1][1] * cs); if (P.length === 4){ g.moveTo(P[2][0] * cs, P[2][1] * cs); g.lineTo(P[3][0] * cs, P[3][1] * cs); } }
        }
        g.stroke(); g.setLineDash([]);
      });
      /* lignes de champ */
      var fl = [];
      if (cond()){ var nl = 7; for (i = 0; i < nl; i++){ var yy = L.y0 + (L.y1 - L.y0) * (i + 0.5) / nl; fl.push([[-DCOND / 2, yy], [DCOND / 2, yy]]); } }
      else {
        var C = chs().filter(function(z){ return z[2]; }), r0 = 15 / L.s, ds = 3 / L.s;
        C.forEach(function(z, ci){ var n = Math.max(2, Math.round(2.4 * Math.abs(z[2]))), o = C[1 - ci], base = o ? Math.atan2(o[1] - z[1], o[0] - z[0]) : 0, sg = z[2] > 0 ? 1 : -1;
          for (var jj = 0; jj < n; jj++){ var an = base + 2 * Math.PI * (jj + 0.5) / n, x = z[0] + r0 * Math.cos(an), y = z[1] + r0 * Math.sin(an), pts = [[x, y]], hitOpp = false;
            for (var it = 0; it < 900; it++){ var e = Ef(x, y), en = Math.hypot(e[0], e[1]); if (en < 1e-3) break; x += sg * e[0] / en * ds; y += sg * e[1] / en * ds; pts.push([x, y]);
              if (x < L.x0 - 0.05 || x > L.x1 + 0.05 || y < L.y0 - 0.05 || y > L.y1 + 0.05) break;
              var stp = false; C.forEach(function(q){ if (q[2] * sg < 0 && Math.hypot(x - q[0], y - q[1]) < 12 / L.s) stp = true; }); if (stp){ hitOpp = true; break; } }
            if (sg < 0 && hitOpp) continue; if (sg < 0) pts.reverse(); fl.push(pts); } });
      }
      var lc = dk ? "rgba(190,205,225,.55)" : "rgba(60,72,90,.5)";
      fl.forEach(function(pts){ var sp = pts.map(function(q){ var s2 = L.w2s(q); return [s2[0] - L.fx, s2[1] - L.fy]; });
        g.strokeStyle = lc; g.lineWidth = 1.1; g.beginPath(); sp.forEach(function(q, ii){ if (ii) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke();
        var tot = 0; for (i = 1; i < sp.length; i++) tot += Math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1]); if (tot < 40) return;
        var acc = 0; for (i = 1; i < sp.length; i++){ var l = Math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1]); if (acc + l >= tot * 0.42){ var an2 = Math.atan2(sp[i][1] - sp[i - 1][1], sp[i][0] - sp[i - 1][0]); g.save(); g.translate(sp[i][0], sp[i][1]); g.rotate(an2); g.fillStyle = lc; g.beginPath(); g.moveTo(5, 0); g.lineTo(-4, -3.6); g.lineTo(-4, 3.6); g.closePath(); g.fill(); g.restore(); break; } acc += l; } });
      /* étiquettes de quelques équipotentielles, le long d'une ligne horizontale */
      var labs = [], yl = cond() ? L.fy + 46 : L.w2s([0, -0.62])[1];
      if (yl < L.fy + L.fh - 10){ var jl = Math.round((yl - L.fy) / cs), lastX = -99, done = {};
        for (i = 0; i < nx - 1; i++){ lev.forEach(function(lv){ if (cond() && (lv <= 0 || lv >= uc.value)) return; var a = Vg[jl] ? Vg[jl][i] - lv : 0, b = Vg[jl] ? Vg[jl][i + 1] - lv : 0; if ((a > 0) !== (b > 0)){ var xx = (i + a / (a - b)) * cs; if (xx - lastX > 40 && xx > 22 && xx < L.fw - 22 && !done[lv]){ labs.push([xx, yl - L.fy, lv]); lastX = xx; done[lv] = 1; } } }); } }
      return {cv:cv, labs:labs, dV:dV, Vg:Vg, nx:nx, ny:ny, cs:cs};
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, dk = D.dk(ctx), i;
      c.clear(); D.bg(ctx, W, H, 24);
      var VA = V(st.A[0], st.A[1]), VB = V(st.B[0], st.B[1]), U = VA - VB, Wab = qt.value * U, eA = Ef(st.A[0], st.A[1]), EA = Math.hypot(eA[0], eA[1]);
      /* carte du haut */
      var th = hdrThree(ctx, W, ["V_A = −1500 V"], ["U_{AB} = −1500 V · W_{AB} = q·U_{AB} = −7500 nJ"], ["le long d'une équipotentielle : V constant", "dans le sens de E : V baisse"]);
      var ch = hdrDraw(ctx, W, th, "V_A = " + f1(VA) + " V", "U_{AB} = " + f1(U) + " V · W_{AB} = q·U_{AB} = " + f1(Wab) + " nJ", st.msg);
      /* zones */
      var gh = mob ? 112 : Math.max(96, Math.round(H * 0.2)), fx = 10, fy = 10 + ch + 10, fw = W - 20, fh = H - fy - 20 - gh;
      D.card(ctx, fx, fy, fw, fh, {fill:"rgba(255,255,255,.92)"});
      var s, cx = fx + fw / 2, cy = fy + fh / 2;
      if (cond()) s = Math.min((fw - 120) / DCOND, (fh - 30) / 0.04); else s = Math.min(fw / 2.5, fh / 1.75);
      function w2s(q){ return [cx + q[0] * s, cy - q[1] * s]; } function s2w(x, y){ return [(x - cx) / s, (cy - y) / s]; }
      var x0 = cond() ? -DCOND / 2 + 3 / s : -(fw / 2 - 26) / s, x1 = -x0, y0 = -(fh / 2 - (cond() ? 40 : 22)) / s, y1 = -y0;
      G = {w2s:w2s, s2w:s2w, x0:x0, x1:x1, y0:y0, y1:y1};
      var L = {fx:fx, fy:fy, fw:fw, fh:fh, s:s, w2s:w2s, s2w:s2w, x0:cond() ? -DCOND / 2 : x0, x1:cond() ? DCOND / 2 : x1, y0:y0, y1:y1};
      st.A = [D.clamp(st.A[0], x0, x1), D.clamp(st.A[1], y0, y1)]; st.B = [D.clamp(st.B[0], x0, x1), D.clamp(st.B[1], y0, y1)];
      var key = [mode.value, q1.value, q2.value, uc.value, fw, fh, c.cv.width, dk].join("|");
      if (st.key !== key){ st.key = key; st.off = buildMap(L, dk); }
      ctx.save(); if (cond()){ ctx.beginPath(); ctx.rect(fx, fy + 30, fw, fh - 60); } else D.rr(ctx, fx + 1, fy + 1, fw - 2, fh - 2, 11); ctx.clip(); ctx.drawImage(st.off.cv, fx, fy, fw, fh); ctx.restore();
      var dV = st.off.dV;
      /* équipotentielle suivie par la sonde (phases « V constant ») : surlignée */
      if (demo.on && st.eq && st.Vt != null){ var O = st.off, lv0 = st.Vt, segs = []; for (var jj = 0; jj < O.ny - 1; jj++) for (var ii2 = 0; ii2 < O.nx - 1; ii2++){
          var a0 = O.Vg[jj][ii2] - lv0, b0 = O.Vg[jj][ii2 + 1] - lv0, c0 = O.Vg[jj + 1][ii2 + 1] - lv0, d0 = O.Vg[jj + 1][ii2] - lv0, P = [];
          if ((a0 > 0) !== (b0 > 0)) P.push([ii2 + a0 / (a0 - b0), jj]); if ((b0 > 0) !== (c0 > 0)) P.push([ii2 + 1, jj + b0 / (b0 - c0)]); if ((d0 > 0) !== (c0 > 0)) P.push([ii2 + d0 / (d0 - c0), jj + 1]); if ((a0 > 0) !== (d0 > 0)) P.push([ii2, jj + a0 / (a0 - d0)]);
          if (P.length >= 2) segs.push(P); }
        ctx.save(); ctx.beginPath(); ctx.rect(fx + 1, fy + (cond() ? 30 : 26), fw - 2, fh - (cond() ? 60 : 30)); ctx.clip(); ctx.lineCap = "round";
        ctx.strokeStyle = D.GREEN; ctx.lineWidth = 2.4; ctx.beginPath(); segs.forEach(function(P){ ctx.moveTo(fx + P[0][0] * O.cs, fy + P[0][1] * O.cs); ctx.lineTo(fx + P[1][0] * O.cs, fy + P[1][1] * O.cs); if (P.length === 4){ ctx.moveTo(fx + P[2][0] * O.cs, fy + P[2][1] * O.cs); ctx.lineTo(fx + P[3][0] * O.cs, fy + P[3][1] * O.cs); } }); ctx.stroke();
        ctx.restore(); }
      st.off.labs.forEach(function(l){ D.tag(ctx, (l[2] > 0 ? "+" : "") + S.fmt(l[2], l[2] % 1 ? 1 : 0) + " V", fx + l[0], fy + l[1], {s:11, c:l[2] > 0 ? "#a3271f" : l[2] < 0 ? D.BLUE : D.MUT}); });
      var a = w2s(st.A), b = w2s(st.B), ta = "A : " + f1(VA) + " V", taw = D.tagW(ctx, ta, {s:12});
      /* flèche E en A : raccourcie pour rester dans le cadre (pointe et lettre « E ») */
      var eux = EA > 1e-6 ? eA[0] / EA : 0, euy = EA > 1e-6 ? -eA[1] / EA : 0, eL = 44, inC = function(x, y, m){ return x > fx + m && x < fx + fw - m && y > fy + m && y < fy + fh - m; };
      while (eL > 16 && !inC(a[0] + eux * (eL + 13), a[1] + euy * (eL + 13), 8)) eL -= 2;
      /* pastille de A : sous la sonde de préférence, jamais sur la flèche E, la sonde ou la légende */
      var hang = Math.atan2((a[1] < fy + 66 ? 1 : -1) * 0.68, (a[0] > fx + fw - 66 ? -1 : 1) * 0.73), hux = Math.cos(hang), huy = Math.sin(hang), cands = [[a[0], a[1] + 26], [a[0] - taw / 2 - 14, a[1] + 4], [a[0] + taw / 2 + 14, a[1] + 4], [a[0] - taw / 2 - 10, a[1] - 24], [a[0] + taw / 2 + 10, a[1] - 24], [a[0], a[1] - 30], [a[0], a[1] + 50], [a[0] - taw / 2 - 12, a[1] + 30], [a[0] + taw / 2 + 12, a[1] + 30]], tax = cands[0][0], tay = cands[0][1];
      function hitR(cx0, cy0){ var hw = taw / 2 + 4, hh2 = 15, j, n = 0; if (!inC(cx0 - hw, cy0 - hh2, 2) || !inC(cx0 + hw, cy0 + hh2, 2)) n += 5; if (cx0 - hw < fx + 220 && cy0 - hh2 < fy + 26) n += 3;
        for (j = 0; j <= 12; j++){ var t = j / 12, px = a[0] + eux * (eL + 14) * t, py = a[1] + euy * (eL + 14) * t, qx = a[0] + hux * 62 * t, qy = a[1] + huy * 62 * t; if (Math.abs(px - cx0) < hw && Math.abs(py - cy0) < hh2) n++; if (Math.abs(qx - cx0) < hw + 3 && Math.abs(qy - cy0) < hh2 + 3) n++; } return n; }
      var best = 1e9; for (var ci = 0; ci < cands.length; ci++){ var sc = hitR(cands[ci][0], cands[ci][1]) + ci * 0.01; if (sc < best){ best = sc; tax = cands[ci][0]; tay = cands[ci][1]; } }
      tax = D.clamp(tax, fx + taw / 2 + 4, fx + fw - taw / 2 - 4); tay = D.clamp(tay, fy + 14, fy + fh - 14);
      var tb = "B : " + f1(VB) + " V", tbw = D.tagW(ctx, tb, {s:12}), tbx = D.clamp(b[0], fx + tbw / 2 + 4, fx + fw - tbw / 2 - 4), tby = b[1] + (b[1] > fy + fh - 30 ? -20 : 20);
      function clash(x, y, w){ return [[tax, tay, taw], [tbx, tby, tbw], [a[0], a[1], 16], [b[0], b[1], 16]].some(function(r){ return Math.abs(r[0] - x) < (r[2] + w) / 2 + 2 && Math.abs(r[1] - y) < 22; }); }
      D.line(ctx, [a, b], "rgba(91,33,182,.55)", 1.6, [5, 4]);
      /* sources : charges ou armatures */
      if (cond()){ var xa = w2s([-DCOND / 2, 0])[0], xb = w2s([DCOND / 2, 0])[0], pt = fy + 30, pb = fy + fh - 30;
        [[xa, D.RED, "+", "V = " + S.fmt(uc.value, 0) + " V"], [xb, D.BLUE, "−", "0 V"]].forEach(function(p, ii){ var px = p[0] - 5 + (ii ? 1 : -1) * 4;
          ctx.fillStyle = D.lin(ctx, px, 0, px + 10, 0, [[0, "#8f9aa6"], [0.5, "#eef2f6"], [1, "#6d7884"]]); D.rr(ctx, px, pt, 10, pb - pt, 3); ctx.fill();
          ctx.strokeStyle = p[1]; ctx.lineWidth = 2; D.rr(ctx, px, pt, 10, pb - pt, 3); ctx.stroke();
          for (var jj = 0; jj < 6; jj++) if (jj !== 2 && jj !== 3) D.T(ctx, p[2], p[0] + (ii ? 1 : -1) * 20, pt + 12 + jj * (pb - pt - 24) / 5, {s:14, w:800, c:p[1]});
          var tw0 = D.tagW(ctx, p[3], {s:11}); D.tag(ctx, p[3], D.clamp(p[0] + (ii ? 1 : -1) * 24, fx + tw0 / 2 + 3, fx + fw - tw0 / 2 - 3), fy + fh / 2, {s:11, c:p[1]}); });
        var yd = fy + fh - 13; D.arrow(ctx, (xa + xb) / 2 - 30, yd, xa + 2, yd, D.MUT, 1.2, 6); D.arrow(ctx, (xa + xb) / 2 + 30, yd, xb - 2, yd, D.MUT, 1.2, 6);
        D.T(ctx, "d = 5 cm", (xa + xb) / 2, yd, {s:11, w:800, c:D.MUT, halo:"#ffffff"});
      } else chs().forEach(function(z, ii){ var p = w2s(z), col = z[2] > 0 ? D.RED : z[2] < 0 ? D.BLUE : "#8a95a3"; D.shadow(ctx, p[0] + 2, p[1] + 14, 13, 4, 0.2); D.ball(ctx, p[0], p[1], 12, col); D.raw(ctx, function(){ D.T(ctx, z[2] > 0 ? "+" : z[2] < 0 ? "−" : "0", p[0], p[1] + 1, {s:15, w:800, c:"#ffffff"}); });
        var ql = (ii ? "q₂ = " : "q₁ = ") + S.fmt(z[2], 1) + " nC", qw = D.tagW(ctx, ql, {s:11}), ty = p[1] + 27; if (clash(p[0], ty, qw)) ty = p[1] - 27; if (clash(p[0], ty, qw)) ty = p[1] + 27;
        D.tag(ctx, (ii ? "q₂ = " : "q₁ = ") + S.fmt(z[2], 1) + " nC", p[0], ty, {s:11, c:z[2] > 0 ? "#a3271f" : z[2] < 0 ? D.BLUE : D.MUT}); });
      /* segment A → B */
      /* point B */
      D.ball(ctx, b[0], b[1], 6.5, "#6236c4");
      D.tag(ctx, tb, tbx, tby, {s:12, c:"#5b21b6"});
      /* sonde A : pointe et manche */
      ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(hang);
      ctx.fillStyle = D.lin(ctx, 0, -5, 0, 5, [[0, "#3a4656"], [0.5, "#7d8896"], [1, "#222a35"]]); D.rr(ctx, 12, -4.5, 46, 9, 4); ctx.fill();
      ctx.fillStyle = "#c8372d"; ctx.fillRect(48, -4.5, 6, 9);
      ctx.fillStyle = "#9aa4b1"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(13, -2.6); ctx.lineTo(13, 2.6); ctx.closePath(); ctx.fill(); ctx.restore();
      D.ball(ctx, a[0], a[1], 4, D.INK);
      /* vecteur champ en A (perpendiculaire à l'équipotentielle) */
      if (EA > 1e-6){ D.arrow(ctx, a[0], a[1], a[0] + eux * eL, a[1] + euy * eL, D.GREEN, 2.8, 10); var elx = a[0] + eux * (eL + 12), ely = a[1] + euy * (eL + 12);
        if (ely > fy + 10 && ely < fy + fh - 10 && elx > fx + 10 && elx < fx + fw - 10) if (cond() || !chs().some(function(z){ var q = w2s(z); return z[2] && Math.hypot(elx - q[0], ely - q[1]) < 30; })) D.T(ctx, "E", elx, ely, {s:14, w:800, c:D.GREEN, halo:"#ffffff"}); }
      D.tag(ctx, ta, tax, tay, {s:12, c:D.INK});
      if (!mob && !demo.on && !st.touched) D.T(ctx, "attrape la sonde A ou le point B", fx + fw - 10, fy + 16, {s:11, w:700, a:"right", c:D.MUT, halo:"#ffffff"});
      D.T(ctx, "équipotentielles tous les " + S.fmt(dV, dV % 1 ? 1 : 0) + " V", fx + 10, fy + 16, {s:11, w:800, a:"left", c:D.MUT, halo:"#ffffff"});
      /* graphique : potentiel lu par la sonde au cours du temps */
      var gx = 10, gy = fy + fh + 10, gw = W - 20;
      D.card(ctx, gx, gy, gw, gh);
      var gl = gx + 48, gr2 = gx + gw - 14, gt = gy + 30, gb = gy + gh - 14, vm = Math.abs(VA), span = 10; st.hist.forEach(function(q){ vm = Math.max(vm, Math.abs(q[1])); }); var NV = [20, 40, 60, 80, 100, 150, 200, 300, 500, 1000, 2000]; for (var ni = 0; ni < NV.length && NV[ni] < vm * 1.08; ni++); vm = NV[Math.min(ni, NV.length - 1)];
      var vmin = cond() ? 0 : -vm, vmax = cond() ? uc.value : vm;
      function GY(v){ return gb - (D.clamp(v, vmin, vmax) - vmin) / (vmax - vmin) * (gb - gt); }
      D.T(ctx, "potentiel lu par la sonde A (V)", gx + 12, gy + 15, {s:12, w:800, a:"left", c:D.MUT});
      ctx.strokeStyle = D.LINE; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gl - 0.5, gt - 4); ctx.lineTo(gl - 0.5, gb); ctx.stroke();
      [vmin, cond() ? uc.value / 2 : 0, vmax].forEach(function(v){ var y = GY(v); ctx.strokeStyle = "rgba(120,135,160,.18)"; ctx.beginPath(); ctx.moveTo(gl, y + 0.5); ctx.lineTo(gr2, y + 0.5); ctx.stroke(); D.T(ctx, S.fmt(v, 0), gl - 5, y, {s:11, w:700, c:D.MUT, a:"right"}); });
      var hs = st.hist; if (hs.length > 1){ ctx.save(); ctx.beginPath(); ctx.rect(gl, gt - 3, gr2 - gl, gb - gt + 6); ctx.clip(); ctx.strokeStyle = D.INK; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.beginPath(); hs.forEach(function(q, j){ var x = gr2 - (st.T - q[0]) / span * (gr2 - gl), y = GY(q[1]); if (!j || q[2]) ctx.moveTo(x, y); else ctx.lineTo(x, y); }); ctx.stroke(); ctx.restore(); }
      D.ball(ctx, gr2, GY(VA), 5, D.INK);
      /* lectures */
      ro.set(0, f1(VA) + " V"); ro.set(1, f1(VB) + " V"); ro.set(2, f1(U) + " V"); ro.set(3, f1(Wab) + " nJ"); ro.set(4, S.fmt(EA, 0) + " V/m");
      var near = !cond() && [st.A, st.B].some(function(P){ return chs().some(function(z){ return z[2] && Math.hypot(P[0] - z[0], P[1] - z[1]) < 0.05; }); });
      nt.set((near ? "<b>Attention :</b> un point est presque sur une charge ponctuelle (r → 0) : V et E y deviennent immenses, les valeurs sont limitées à r = 3 cm. Éloigne-le. " : "") + "W<sub>AB</sub> = q·U<sub>AB</sub> = " + S.fmt(qt.value, 1) + " nC × " + (U < 0 ? "(" + f1(U) + " V)" : f1(U) + " V") + " = " + f1(Wab) + " nJ : " + (Math.abs(Wab) < 0.05 ? "travail quasi nul, A et B sont presque sur la même équipotentielle." : Wab > 0 ? "travail moteur : la force électrique fournit de l'énergie à la charge qui va de A vers B." : "travail résistant, il faut fournir de l'énergie pour amener la charge de A vers B.") + (cond() ? " Champ uniforme : E = U/d = " + S.fmt(uc.value, 0) + " V / 0,05 m = " + S.fmt(uc.value / DCOND, 0) + " V/m." : ""), near ? "warn" : "");
    }
    k.draw(render);
    /* démonstration : la sonde suit une équipotentielle (V constant), puis une ligne de champ (V baisse), puis à nouveau une équipotentielle */
    function moveEq(dt, sp){ var e = Ef(st.A[0], st.A[1]), en = Math.hypot(e[0], e[1]); if (en < 1e-9) return; if (st.Vt == null) st.Vt = V(st.A[0], st.A[1]);
      st.A[0] += -e[1] / en * sp * dt; st.A[1] += e[0] / en * sp * dt;
      for (var it = 0; it < 3; it++){ var e2 = Ef(st.A[0], st.A[1]), n2 = e2[0] * e2[0] + e2[1] * e2[1]; if (n2 < 1e-9) break; var dv = V(st.A[0], st.A[1]) - st.Vt; st.A[0] += dv * e2[0] / n2; st.A[1] += dv * e2[1] / n2; } }
    function moveE(dt, sp){ var e = Ef(st.A[0], st.A[1]), en = Math.hypot(e[0], e[1]); if (en < 1e-9) return; st.A[0] += e[0] / en * sp * dt; st.A[1] += e[1] / en * sp * dt; st.Vt = null; }
    var lp = k.loop(function(dt){
      st.T += dt; dt = Math.min(dt, 0.05);
      if (demo.on && G){ st.dt += dt; var cyc = st.dt % 12, cd = cond(), sp = cd ? 0.012 : 0.32;
        if (cyc < dt * 1.5){ reset(true); st.dt = dt; st.brk = true; }
        if (cyc < 3.5){ st.eq = true; moveEq(dt, cd ? 0.005 : -0.16); st.msg = "le long d'une équipotentielle : V constant"; }
        else if (cyc < 5.5){ st.eq = false; moveE(dt, cd ? 0.008 : 0.075); st.msg = "dans le sens de E : V baisse"; st.Vt = null; }
        else if (cyc < 10){ st.eq = true; moveEq(dt, cd ? -0.0045 : 0.25); st.msg = "le long d'une équipotentielle : V constant"; }
        else { st.msg = ""; st.eq = false; }
        var near = !cd && chs().some(function(z){ return z[2] && Math.hypot(st.A[0] - z[0], st.A[1] - z[1]) < 0.16; });
        if (near || st.A[0] < G.x0 || st.A[0] > G.x1 || st.A[1] < G.y0 || st.A[1] > G.y1){ st.A = [D.clamp(st.A[0], G.x0, G.x1), D.clamp(st.A[1], G.y0, G.y1)]; if (near) st.dt = Math.max(st.dt, Math.floor(st.dt / 12) * 12 + 10.5); }
      } else st.msg = "";
      st.hist.push([st.T, V(st.A[0], st.A[1]), st.brk]); st.brk = false; while (st.hist.length && st.T - st.hist[0][0] > 10.2) st.hist.shift(); if (st.hist[0][0] > st.T - 10.1) st.hist.unshift([st.T - 10.15, st.hist[0][1]]);
      render();
    });
    lp.play();
  }
});

/* <v8 p5-c09-accelerateur> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un tube à vide sur sa paillasse, l'électron part arrêté de la plaque −, accélère jusqu'à la plaque + percée, puis file vers l'écran ; la courbe v(U) se trace dessous */
var Q = D.Q, H = 620, QE = 1.6e-19, PA = {e: {m: 9.11e-31, z: 1, n: "électron", de: "L'électron", s: -1}, p: {m: 1.67e-27, z: 1, n: "proton", de: "Le proton", s: 1}, a: {m: 6.64e-27, z: 2, n: "particule α", de: "La particule α", s: 1}};
SFA.sim({
  id: "p5-c09-accelerateur", ch: "c09", tag: "Accélérateur",
  titre: "Accélérateur de particules : de la tension à la vitesse",
  resume: "Un électron accéléré par une tension U gagne l'énergie e·U : pour aller deux fois plus vite, il faut quatre fois plus de tension.",
  but: "L'électron part arrêté de la plaque de gauche et traverse la tension U. Glisse la maquette pour la tourner. Fais glisser le point de la courbe : que devient la vitesse quand la tension double ? Et quand elle est multipliée par 4 ? Compare avec un proton.",
  aRetenir: "Une charge q accélérée depuis le repos par une tension U gagne l'énergie cinétique E<sub>c</sub> = q·U, donc v = √(2qU/m). Un électron accéléré par 1 V gagne 1 eV = 1,6·10⁻¹⁹ J. La vitesse est proportionnelle à √U : 4 fois plus de tension, 2 fois plus de vitesse.",
  piege: "Doubler U ne double pas v : v est proportionnelle à √U. Après la plaque percée, la particule n'accélère plus : elle garde sa vitesse. Et la formule ½·m·v² = q·U suppose une vitesse petite devant celle de la lumière : pour un électron, elle convient jusqu'à quelques milliers de volts.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, ds = 0, G = {}, drag = false, mem = {}, orb = Q.orbite(c), U = 1000, pa = "e";
    var part = k.seg("Particule", [["e", "Électron"], ["p", "Proton"], ["a", "Particule α"]], "e", stop), Us = k.slider("Tension d'accélération U", 100, 5000, 100, 1000, "V", stop);
    k.button("Tension × 4", function(){ stop(); Us.set(Math.min(5000, U * 4)); lire(); }, true); k.button("Tension × 2", function(){ stop(); Us.set(Math.min(5000, U * 2)); lire(); });
    var demo = D.demo(k, function(){ orb.remet(); drive(0); }), ro = k.readouts(["Tension U", "Énergie cinétique gagnée", "Vitesse v = √(2qU/m)", "Part de la vitesse de la lumière"]), nt = D.note(k);
    function lire(){ U = +Us.value; pa = part.value; } function stop(){ demo.stop(); lire(); }
    function vit(p, u){ return Math.sqrt(2 * PA[p].z * QE * u / PA[p].m); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function Ut(t){ return va(t, [[7.8, 1000], [9.4, 2000], [13.6, 2000], [15.4, 4000], [27.2, 4000], [28, 1000]]); }
    function drive(t){ U = Ut(t); pa = "e"; Us.set(Math.round(U / 100) * 100); if (part.value !== "e") part.set("e"); }
    var TI = [[0, "Tension doublée : vitesse doublée ?"],
      [3.3, [["1 000 V : "], ["18 700 km/s", "#1a5fa8"]], ["parti arrêté, l'électron a gagné l'énergie e·U", "l'électron a gagné l'énergie e·U"]],
      [7.8, "On double la tension"],
      [9.6, [["2 000 V : "], ["26 500 km/s", "#1a5fa8"]], ["pas le double : 1,4 fois plus vite seulement", "1,4 fois plus vite seulement"]],
      [13.6, "On double encore"],
      [15.6, [["Tension × 4 : "], ["vitesse × 2", "#1a5fa8"]], ["37 500 km/s au lieu de 18 700 km/s"]],
      [20.6, [["Non : il faut "], ["4 fois la tension", "#b85f00"]], ["pour aller 2 fois plus vite, car e·U = ½·m·v²", "pour aller 2 fois plus vite"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 14 && p.x < A.R + 16 && p.y > A.T - 14 && p.y < A.B + 22; if (orb.geste(type, p, h || drag || p.y > 412)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < 412 ? "grab" : "default"; return; }
      if (type === "down" && h){ stop(); drag = true; } if (drag && (type === "down" || type === "drag")){ Us.set(D.clamp(Math.round(A.ix(p.x) / 100) * 100, 100, 5000)); lire(); } if (type === "up") drag = false; });
    var B0 = -0.14, C0 = 0.50, RT = 0.20, AK = -0.92, AA = 0.02, AE = 1.16, A0 = -1.14;
    /* cercle vertical, perpendiculaire à l'axe du tube */
    function disq(x, Y, a, r, fn){ Y.plan(x, [a, B0, C0], [0, 1, 0], [0, 0, 1], function(z){ fn(z, r); }); }
    function bords(Y){ var i, mx = -1e9, mn = 1e9, hi = 0, lo = 0, o = Y.I(0, B0, C0), d = Y.I(1, B0, C0), ux = d[0] - o[0], uy = d[1] - o[1]; for (i = 0; i < 64; i++){ var g = i * Math.PI / 32, p = Y.I(0, B0 + RT * Math.cos(g), C0 + RT * Math.sin(g)), w = (p[0] - o[0]) * uy - (p[1] - o[1]) * ux; if (w > mx){ mx = w; hi = g; } if (w < mn){ mn = w; lo = g; } } return [hi, lo]; }
    function pt(Y, a, g, r){ return Y.I(a, B0 + r * Math.cos(g), C0 + r * Math.sin(g)); }
    function paroi(x, Y, a0, a1, g, r){ x.beginPath(); var i; for (i = 0; i <= 24; i++){ var e = D.lerp(g[0], g[1] > g[0] ? g[1] : g[1] + 6.28319, i / 24), p = pt(Y, a0, e, r); x[i ? "lineTo" : "moveTo"](p[0], p[1]); } for (i = 24; i >= 0; i--){ e = D.lerp(g[0], g[1] > g[0] ? g[1] : g[1] + 6.28319, i / 24); p = pt(Y, a1, e, r); x.lineTo(p[0], p[1]); } x.closePath(); }
    function plaque(x, Y, a, col, trou){ disq(x, Y, a - 0.022, RT * 0.84, function(z, r){ z.fillStyle = D.shade(col, -0.35); z.beginPath(); z.arc(0, 0, r, 0, 6.2832); z.fill(); }); disq(x, Y, a, RT * 0.84, function(z, r){ z.fillStyle = D.lin(z, 0, r, 0, -r, [[0, D.shade(col, 0.35)], [1, col]]); z.beginPath(); z.arc(0, 0, r, 0, 6.2832); if (trou) z.arc(0, 0, r * 0.26, 0, 6.2832, true); z.fill("evenodd"); if (trou){ z.fillStyle = D.shade(col, -0.6); z.beginPath(); z.arc(0, 0, r * 0.26, 0, 6.2832); z.fill(); } z.strokeStyle = D.shade(col, -0.3); z.lineWidth = 0.008; z.beginPath(); z.arc(0, 0, r, 0, 6.2832); z.stroke(); }); }
    function signe(x, px, py, plus, col, r){ D.disc(x, px, py, r + 2, "#ffffff"); D.disc(x, px, py, r, col); D.line(x, [[px - r * 0.5, py], [px + r * 0.5, py]], "#ffffff", 2.6); if (plus) D.line(x, [[px, py - r * 0.5], [px, py + r * 0.5]], "#ffffff", 2.6); }
    function fil(x, P, col){ x.save(); x.strokeStyle = D.shade(col, -0.25); x.lineWidth = 5; x.lineCap = "round"; x.beginPath(); x.moveTo(P[0][0], P[0][1]); x.bezierCurveTo(P[1][0], P[1][1], P[2][0], P[2][1], P[3][0], P[3][1]); x.stroke(); x.strokeStyle = D.shade(col, 0.2); x.lineWidth = 2; x.stroke(); x.restore(); }
    function kms(v){ var z = v / 1000; return D.fx(z >= 995 ? Math.round(z / 100) * 100 : z, 0); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), P = PA[pa], v = vit(pa, U), cache = on && t < 3.3, i, bouge = on && (t > 7.8 && t < 9.6 || t > 13.6 && t < 15.6);
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [[D.fx(U, 0) + " V : "], [kms(v) + " km/s", "#1a5fa8"]], [P.de + " a gagné " + D.fx(P.z * U, 0) + " eV, l'énergie " + (P.z > 1 ? "2·e·U" : "e·U"), "énergie gagnée : " + D.fx(P.z * U, 0) + " eV"]);
      var SS = Math.min(W / 3.3, 138), Y = Q.cadre(SS, W * 0.5, mob ? 268 : 286, dk, orb, [[-1.36, -0.5, -0.2], [1.36, -0.5, -0.2], [1.36, 0.5, -0.2], [-1.36, 0.5, -0.2], [-1.2, B0, 0.8], [1.2, B0, 0.8]], W, 100, 404), I3 = Y.I, cK = P.s < 0 ? "#1f5fbf" : "#c8372d", cA = P.s < 0 ? "#c8372d" : "#1f5fbf", g = bords(Y);
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "s", function(x){ Y.socle(x, -1.3, 1.3, -0.44, 0.44, {sol: "carrelage", ep: 0.14, pas: 0.26}); });
        /* ombre du tube, supports */
        Y.poly(ctx, [[A0 + 0.06, B0 - 0.10, 0], [AE + 0.06, B0 - 0.10, 0], [AE + 0.06, B0 + 0.24, 0], [A0 + 0.06, B0 + 0.24, 0]], dk ? "#000814" : "#3b2a17", 0.16);
        [-1.0, 0.86].forEach(function(a){ Y.boite(ctx, a, B0 - 0.13, 0, 0.12, 0.26, 0.05, dk ? "#4a5d7c" : "#7c8ca3"); Y.boite(ctx, a + 0.03, B0 - 0.05, 0.05, 0.06, 0.10, C0 - RT - 0.03, dk ? "#62779a" : "#a9b6c8"); });
        /* fils cachés derrière le générateur, tube de verre : fond */
        disq(ctx, Y, A0, RT, function(z, r){ z.fillStyle = dk ? "#3b4d6a" : "#8d9bb0"; z.beginPath(); z.arc(0, 0, r, 0, 6.2832); z.fill(); });
        ctx.save(); var g2 = [g[1], g[0]]; paroi(ctx, Y, A0, AE, g, RT); var m0 = I3(0, B0, C0 + RT), m1 = I3(0, B0, C0 - RT); ctx.fillStyle = D.lin(ctx, 0, m0[1] - 40, 0, m1[1] + 40, dk ? [[0, "rgba(150,195,245,.26)"], [1, "rgba(90,130,190,.16)"]] : [[0, "rgba(255,255,255,.72)"], [1, "rgba(190,215,240,.55)"]]); ctx.fill(); ctx.restore(); void g2;
        /* écran fluorescent : le point brille quand une particule arrive */
        var gl = 0.5 + 0.5 * Math.sin(T0 * 7); disq(ctx, Y, AE - 0.03, RT * 0.97, function(z, r){ z.fillStyle = D.rad(z, 0, 0, 0.005, r, dk ? [[0, "rgba(190,255,215," + (0.75 + 0.25 * gl) + ")"], [0.25, "#2f8d63"], [1, "#174534"]] : [[0, "rgba(255,255,255," + (0.8 + 0.2 * gl) + ")"], [0.22, "#6fdc9f"], [1, "#2f9d6a"]]); z.beginPath(); z.arc(0, 0, r, 0, 6.2832); z.fill(); });
        var cap = function(a){ disq(ctx, Y, a, RT, function(z, r){ z.strokeStyle = dk ? "rgba(200,225,255,.85)" : "rgba(60,100,145,.85)"; z.lineWidth = 0.014; z.beginPath(); z.arc(0, 0, r, 0, 6.2832); z.stroke(); }); };
        /* plaques et particules, du fond vers l'avant */
        plaque(ctx, Y, AK, cK, false); var L = [], lg = AA - AK, ld = AE - 0.05 - AA, tg = 2 * lg, tt = tg + ld, esp = 0.46, n = Math.ceil(tt / esp);
        for (i = 0; i < n; i++){ var ta = ((ds + i * esp) % (n * esp)); if (ta > tt) continue; var w = Math.min(1, ta / tg), a = ta < tg ? AK + 0.03 + (lg - 0.03) * w * w : AA + (ta - tg); L.push([a, w]); } L.sort(function(p, q){ return p[0] - q[0]; });
        function part2(q){ var p = I3(q[0], B0, C0), z = I3(Math.max(AK, q[0] - 0.24 * q[1]), B0, C0), R = (pa === "e" ? 0.047 : pa === "p" ? 0.056 : 0.066) * Y.S * 1.1, col = pa === "e" ? "#2f7fe0" : pa === "p" ? "#d8402f" : "#8a4bb8"; if (q[1] > 0.1){ ctx.save(); ctx.lineCap = "round"; ctx.lineWidth = R * 1.3; ctx.strokeStyle = D.lin(ctx, z[0], z[1], p[0], p[1], [[0, D.rgba(col, 0)], [1, D.rgba(col, 0.6)]]); ctx.beginPath(); ctx.moveTo(z[0], z[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.restore(); } D.disc(ctx, p[0], p[1], R, D.shade(col, -0.25)); D.disc(ctx, p[0] - R * 0.1, p[1] - R * 0.12, R * 0.88, col); D.line(ctx, [[p[0] - R * 0.48, p[1]], [p[0] + R * 0.48, p[1]]], "#ffffff", Math.max(1.4, R * 0.28)); if (pa !== "e") D.line(ctx, [[p[0], p[1] - R * 0.48], [p[0], p[1] + R * 0.48]], "#ffffff", Math.max(1.4, R * 0.28)); }
        L.forEach(function(q){ if (q[0] <= AA) part2(q); }); plaque(ctx, Y, AA, cA, true); L.forEach(function(q){ if (q[0] > AA) part2(q); });
        /* verre de devant : bords et reflet */
        cap(A0); cap(AE); [g[0], g[1]].forEach(function(e){ D.line(ctx, [pt(Y, A0, e, RT), pt(Y, AE, e, RT)], dk ? "rgba(200,225,255,.8)" : "rgba(60,100,145,.8)", 1.8); }); D.line(ctx, [pt(Y, A0 + 0.08, 1.25, RT * 0.9), pt(Y, AE - 0.1, 1.25, RT * 0.9)], dk ? "rgba(255,255,255,.28)" : "rgba(255,255,255,.95)", Math.max(3, SS * 0.035));
        /* générateur et ses deux fils */
        var ga = -0.76, gb = 0.10, GA = 0.68, GB = 0.28, GH = 0.30; Y.poly(ctx, [[ga + 0.05, gb + 0.05, 0], [ga + GA + 0.10, gb + 0.05, 0], [ga + GA + 0.10, gb + GB + 0.08, 0], [ga + 0.05, gb + GB + 0.08, 0]], dk ? "#000814" : "#3b2a17", 0.22); Y.boite(ctx, ga, gb, 0, GA, GB, GH, dk ? ["#c48a35", "#8a5c18", "#a8701f"] : ["#ffcf70", "#e39a2c", "#f0ae45"]);
        Y.plan(ctx, [ga, gb + GB + 0.001, GH], [GA, 0, 0], [0, 0, -GH], function(z){ z.scale(1 / 66, 1 / 30); z.fillStyle = "#14233a"; z.fillRect(5, 5, 56, 20); z.font = "900 14.5px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillStyle = "#8ff0b4"; z.fillText(D.fx(U, 0) + " V", 33, 15.8); });
        [[ga + 0.13, cK, AK, 0], [ga + GA - 0.12, cA, AA, 1]].forEach(function(f){ Y.cyl(ctx, f[0], gb + 0.10, GH, 0.035, 0.05, f[1]); var p0 = I3(f[0], gb + 0.10, GH + 0.05), p3 = I3(f[2], B0, C0 - RT); fil(ctx, [p0, [p0[0], p0[1] - SS * 0.22], [p3[0], p3[1] + SS * 0.26], p3], f[1]); });
      });
      /* bornes et étiquettes */
      var pk = I3(AK, B0, C0 + RT), pp = I3(AA, B0, C0 + RT), rb = mob ? 9.5 : 12; D.raw(ctx, function(){ signe(ctx, pk[0], pk[1] - rb - 5, P.s > 0, cK, rb); signe(ctx, pp[0], pp[1] - rb - 5, P.s < 0, cA, rb); });
      var pv = I3(0.62, B0, C0 + RT * 0.9), yv = Math.max(mob ? 104 : 108, pv[1] - (mob ? 60 : 72)); Q.tag(ctx, Math.max(pv[0] + (mob ? 20 : 30), pp[0] + rb + (mob ? 74 : 88)), yv, [[cache || bouge && Math.abs(U / 1000 - Math.round(U / 1000)) > 0.02 ? "v = … km/s" : "v = " + kms(v) + " km/s", "#1a5fa8", mob ? 14.5 : 16.5]].map(function(l){ return cache ? ["v = ?", l[1], l[2]] : l; }), pv[0], pv[1], W);
      { var pe = I3(AE, B0, C0 - RT); Q.tag(ctx, Math.min(pe[0] - 4, W - 46), pe[1] + (mob ? 38 : 46), [["écran", "#10305c", 13.5]], pe[0], pe[1] + 2, W); }
      if (!SFA.studio) orb.conseil(ctx, 96, 404, T0);
      /* carte : courbe v(U) */
      Q.carte(ctx, 14, 420, W - 28, H - 434); D.T(ctx, "vitesse (km/s)", 30, 439, {s: 14, w: 800, c: "#1a5fa8", a: "left"}); D.T(ctx, "v = √{2·q·U/m}", W - 32, 439, {s: mob ? 14 : 16, w: 800, c: D.INK, a: "right"});
      var vm = pa === "e" ? 45000 : pa === "p" ? 1200 : 750, pas = vm / 3, A = G.A = D.plot(ctx, {L: 84, R: W - 40, T: 464, B: H - 54, x0: 0, x1: 5000, y0: 0, y1: vm, xt: [0, 1000, 2000, 3000, 4000, 5000].map(function(z){ return [z, mob && z % 2000 === 1000 ? null : D.fx(z, 0)]; }), yt: [0, 1, 2, 3].map(function(z){ return [z * pas, D.fx(z * pas, 0)]; })}); D.T(ctx, "tension U (V)", A.R + 6, A.B + 27, {s: 13.5, w: 700, c: D.MUT, a: "right"});
      var um = cache ? 1000 * D.ease(D.u(t, 0.4, 3.1)) : 5000, K = []; for (i = 0; i <= 120; i++){ var u = um * i * i / 14400; K.push([A.X(u), A.Y(vit(pa, u) / 1000)]); } D.line(ctx, K, "#1a5fa8", 3); var X = A.X(U), y = A.Y(v / 1000);
      if (on && t > 7.8){ var x1 = A.X(1000), y1 = A.Y(vit("e", 1000) / 1000); D.dot(ctx, x1, y1, "#1a5fa8", 5); if (t > 9.6){ var cible = t < 15.5 ? 2000 : 4000, x2 = A.X(cible), y2 = A.Y(vit("e", cible) / 1000), ok = t > 9.6 && t < 13.6 || t > 15.6; if (ok){ D.line(ctx, [[x1, y1], [x2, y1]], "#c45f0c", 1.8, [5, 4]); D.line(ctx, [[x2, y1], [x2, y2 + 8]], "#1a5fa8", 1.8, [5, 4]); D.T(ctx, t < 15 ? "U × 2" : "U × 4", (x1 + x2) / 2, y1 + 15, {s: mob ? 14.5 : 17, w: 800, c: "#b85f00", halo: true}); D.T(ctx, t < 15 ? "v × 1,4" : "v × 2", x2 + 9, (y1 + y2) / 2 + 2, {s: mob ? 14.5 : 17, w: 800, c: "#1a5fa8", a: "left", halo: true}); } } }
      if (!cache){ D.line(ctx, [[X, A.B], [X, y]], D.MUT, 1.4, [4, 4]); if (!on) D.appel(ctx, X, y, 9, "#1a5fa8", T0); D.dot(ctx, X, y, "#1a5fa8", 7.5); }
      V.end();
      var E = P.z * QE * U, e10 = Math.floor(Math.log10(E)); ro.set(0, D.fx(U, 0) + " V"); ro.set(1, D.fx(P.z * U, 0) + " eV = " + D.fx(E / Math.pow(10, e10), 2) + "·10⁻" + String(-e10).split("").map(function(z){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+z]; }).join("") + " J"); ro.set(2, cache ? "?" : kms(v) + " km/s"); var pc = v / 3e8 * 100; ro.set(3, cache ? "?" : D.fx(pc, pc < 1 ? 2 : 1) + " %");
      nt((pa === "e" ? "q = e = 1,6·10⁻¹⁹ C, m = 9,11·10⁻³¹ kg." : pa === "p" ? "q = e = 1,6·10⁻¹⁹ C, m = 1,67·10⁻²⁷ kg : même énergie que l'électron, mais 43 fois moins vite." : "q = 2e = 3,2·10⁻¹⁹ C, m = 6,64·10⁻²⁷ kg : deux fois plus d'énergie que le proton, mais quatre fois plus lourde.") + " Le mouvement est très ralenti à l'écran."); }
    k.draw(function(){ if (!demo.on && !drag) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } ds += dt * 0.62 * Math.sqrt(U / 1000) * (pa === "e" ? 1 : pa === "p" ? 0.34 : 0.27); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c09-accelerateur> */

/* <v8 p5-c09-rc> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une vraie platine (pile, interrupteur à deux positions, résistance, condensateur ouvert à deux armatures, voltmètre) et la courbe de U_C ou de I qui se trace dessous */
var Q = D.Q, H = 620, COD = ["#1c1c1c", "#7a4a21", "#d23a2e", "#ee7d22", "#f2c81f", "#3a9a4b", "#2d6fd0", "#8a4bb8", "#8d949c", "#f5f5f5"], CU = "#0f7a5c", CI = "#1a5fa8";
SFA.sim({
  id: "p5-c09-rc", ch: "c09", tag: "Charge et décharge",
  titre: "Charge et décharge d'un condensateur : la constante de temps RC",
  resume: "Bascule l'interrupteur : les charges s'accumulent sur les deux armatures, la tension monte vite puis de plus en plus lentement, et le courant s'éteint.",
  but: "Touche l'interrupteur pour charger, puis décharger le condensateur. Regarde les charges s'accumuler sur les armatures pendant que la courbe se trace. Glisse le point de la courbe pour revenir en arrière. Double R, puis C : combien de temps dure la charge ? Les grains jaunes montrent le sens du courant.",
  aRetenir: "Charge : U<sub>C</sub> = E·(1 − e<sup>−t/τ</sup>) et I = (E − U<sub>C</sub>)/R décroît ; décharge : U<sub>C</sub> = U₀·e<sup>−t/τ</sup>. τ = R·C : à t = τ, on a atteint 63 % de la charge (ou il reste 37 %) ; après 5τ, on est à moins de 1 % de la valeur finale. Charge stockée Q = C·U, énergie ½·C·U².",
  piege: "Le condensateur ne se charge pas instantanément et le courant n'est pas constant : il est maximal (E/R) au début et tend vers 0. τ n'est pas la durée totale de la charge : il faut environ 5τ. Et aucune charge ne traverse l'isolant entre les armatures : le courant circule dans les fils.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 21.8, tour = 0, T0 = 0, G = {}, drag = false, mem = {}, orb = Q.orbite(c), Z = [{t: 0, U: 0, m: 1}], tt = 0, lev = 1;
    var R = k.slider("Résistance R", 1, 100, 1, 10, "kΩ", neuf), C = k.slider("Capacité C", 10, 1000, 10, 100, "µF", neuf), E = k.slider("Tension de la pile E", 1, 12, 0.5, 9, "V", neuf), vue = k.seg("Courbe tracée", [["u", "Tension U_C"], ["i", "Courant I"]], "u", function(){ });
    k.button("Basculer l'interrupteur", bascule, true); k.button("Vider et recharger", neuf);
    var demo = D.demo(k, function(){ R.set(10); C.set(100); E.set(9); vue.set("u"); orb.remet(); tour = 0; drive(0); }), ro = k.readouts(["τ = R·C", "t", "Tension U_C", "Courant I", "Charge Q = C·U_C", "Énergie ½·C·U_C²"]), nt = D.note(k);
    function tau(){ return R.value * C.value * 1e-3; }
    function ph(t){ var i, z = Z[0]; for (i = 0; i < Z.length; i++) if (t >= Z[i].t - 1e-9) z = Z[i]; return z; }
    function uc(t){ var z = ph(t), f = z.m ? E.value : 0; return f + (z.U - f) * Math.exp(-(t - z.t) / tau()); }
    function neuf(){ demo.stop(); Z = [{t: 0, U: 0, m: 1}]; tt = 0; }
    function bascule(){ demo.stop(); var z = ph(tt), u = uc(tt), T = tau(); Z = Z.filter(function(q){ return q.t <= tt; }); if (tt > 5.6 * T){ Z = [{t: 0, U: u, m: z.m ? 0 : 1}]; tt = 0; } else Z.push({t: tt, U: u, m: z.m ? 0 : 1}); }
    /* ---- démo : temps du circuit (s) en fonction du temps à l'écran ; R·C = 1 s ---- */
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = L[i - 1][1] + (L[i][1] - L[i - 1][1]) * D.u(t, L[i - 1][0], L[i][0]); return r; }
    /* au deuxième tour, la courbe se rembobine et le condensateur se vide sous la question */
    function drive(t){ tt = tour && t < 1.5 ? 5 * (1 - D.ease(D.u(t, 0.2, 1.4))) : va(t, [[tour ? 1.5 : 0.7, 0], [4.6, 1], [8.6, 1], [13, 5]]); Z = [{t: 0, U: 0, m: 1}]; }
    var QU = ["Condensateur :", "chargé d'un coup ?"], TI = [[0, ""],
      [4.6, [["Après 1 s : "], ["63 % de la tension", CU]], ["cette durée vaut R × C"]],
      [8.6, "Puis la charge ralentit", ["plus il est chargé, moins le courant passe"]],
      [13, [["Après 5 s : "], ["99 %", CU]], ["il est chargé, le courant est presque nul"]],
      [17, [["Non : "], ["environ 5 s", CU]], ["il faut 5 fois R × C"]]];
    /* la question : en grand, sur une ligne si elle tient, sinon sur deux */
    function quest(ctx, W, al){ var dk = D.dk(ctx), u = QU.join(" "), s = W < 420 ? 27 : 30, P = [u]; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = dk ? "#ffffff" : "#10305c"; ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; while (s > 27 && ctx.measureText(u).width > W - 32){ s -= 0.5; ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; } if (ctx.measureText(u).width > W - 32) P = QU; P.forEach(function(q, i){ ctx.fillText(q, W / 2, P.length > 1 ? 30 + 33 * i : 42); }); ctx.restore(); }); }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 14 && p.x < A.R + 16 && p.y > A.T - 16 && p.y < A.B + 22, s = G.sw && Math.hypot(p.x - G.sw[0], p.y - G.sw[1]) < 32; if (type === "down" && s){ bascule(); return; } if (orb.geste(type, p, h || s || drag || p.y > 412)) return; if (type === "move"){ c.cv.style.cursor = s ? "pointer" : h ? "ew-resize" : p.y < 412 ? "grab" : "default"; return; }
      if (type === "down" && h){ demo.stop(); drag = true; } if (drag && (type === "down" || type === "drag")) tt = D.clamp(A.ix(p.x), 0, 10 * tau()); if (type === "up") drag = false; });
    /* ---- circuit : points (a, b) du fil, à la hauteur HF ---- */
    var HF = 0.045, P1 = [-0.74, -0.44], P2 = [-0.74, -0.08], PV = [-0.38, -0.26], XR = 0.50, XB = 0.90, BF = 0.45;
    var F1 = [[-1.08, -0.2], [-1.08, -0.44], P1, PV, [XR, -0.26]], F2 = [[XB, 0.1], [XB, BF], [-1.08, BF], [-1.08, 0.2]], F3 = [[XR, -0.26], PV, P2, [-0.74, BF], [XB, BF], [XB, 0.1]];
    function long(P){ var l = 0, i; for (i = 1; i < P.length; i++) l += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return l; }
    function ici(P, s){ var i, l; for (i = 1; i < P.length; i++){ l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s <= l) return [D.lerp(P[i - 1][0], P[i][0], s / l), D.lerp(P[i - 1][1], P[i][1], s / l)]; s -= l; } return P[P.length - 1]; }
    function pile(x, Y, a, b, e){ var n = Y.n, cc = n ? ["#33476b", "#1a2944", "#223556"] : ["#3c5275", "#20304c", "#2a3d5e"], cap = n ? ["#a8402f", "#7d2a1d", "#933423"] : ["#e2604c", "#b93a28", "#cf4a37"], A = 0.15, B = 0.25, h = 0.30; Y.poly(x, [[a - A + 0.05, b - B + 0.05, 0], [a + A + 0.08, b - B + 0.05, 0], [a + A + 0.08, b + B + 0.08, 0], [a - A + 0.05, b + B + 0.08, 0]], n ? "#000814" : "#3b2a17", 0.22); Y.boite(x, a - A, b - B, 0, 2 * A, 0.15, h, cap); Y.boite(x, a - A, b - B + 0.15, 0, 2 * A, 2 * B - 0.15, h, cc);
      [[-B + 0.075, 1], [B - 0.08, 0]].forEach(function(q){ Y.cyl(x, a - 0.07, b + q[0], h, 0.032, 0.04, "#c3cad4"); Y.plan(x, [a + 0.06, b + q[0], h + 0.001], [1, 0, 0], [0, 1, 0], function(z){ z.fillStyle = "#ffffff"; z.fillRect(-0.05, -0.012, 0.10, 0.024); if (q[1]) z.fillRect(-0.012, -0.05, 0.024, 0.10); }); });
      Y.plan(x, [a + A + 0.001, b + B, h], [0, -2 * B + 0.15, 0], [0, 0, -h], function(z){ z.scale(1 / 35, 1 / 30); z.font = "900 " + (e.length > 4 ? 10.5 : 14) + "px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillStyle = "#ffffff"; z.fillText(e, 17.5, 16); }); }
    function resi(x, Y, a0, a1, b, r){ var n = Y.n, be = n ? "#a8916a" : "#ecd7ab", w = 0.16, L = function(u, v, col, l, cap){ var p = Y.I(D.lerp(a0, a1, u), b, 0.10), q = Y.I(D.lerp(a0, a1, v), b, 0.10); x.save(); x.strokeStyle = col; x.lineWidth = l * Y.S; x.lineCap = cap || "butt"; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); x.restore(); }; x.save(); x.globalAlpha *= 0.24; D.line(x, [Y.I(a0 + 0.08, b + 0.05, 0), Y.I(a1, b + 0.05, 0)], n ? "#000814" : "#3b2a17", w * Y.S * 0.9); x.restore();
      L(-0.16, 1.16, n ? "#9aa8bd" : "#b9c2cf", 0.03); L(0.1, 0.9, D.shade(be, -0.2), w, "round"); L(0.1, 0.9, be, w * 0.84, "round"); var d = r < 10 ? [r, 0, 2] : r < 100 ? [Math.floor(r / 10), r % 10, 3] : [1, 0, 4]; [[0.16, COD[d[0]]], [0.33, COD[d[1]]], [0.50, COD[d[2]]], [0.82, "#c9a227"]].forEach(function(q){ L(q[0] - 0.045, q[0] + 0.045, q[1], w * 0.97); }); var p = Y.I(D.lerp(a0, a1, 0.1), b, 0.10), q = Y.I(D.lerp(a0, a1, 0.9), b, 0.10); D.line(x, [[p[0], p[1] - w * Y.S * 0.27], [q[0], q[1] - w * Y.S * 0.27]], "rgba(255,255,255,.5)", w * Y.S * 0.13); }
    function plot(x, Y, a, b){ Y.ombre(x, a, b, 0.06, 0.25); Y.cyl(x, a, b, 0, 0.052, 0.07, "#c9982f"); Y.cyl(x, a, b, 0.07, 0.034, 0.05, "#e6c15c"); }
    var CB0 = -0.34, CB1 = 0.24, CH = 0.66, GRI = [[0.18, 0.2], [0.5, 0.2], [0.82, 0.2], [0.18, 0.5], [0.5, 0.5], [0.82, 0.5], [0.18, 0.8], [0.5, 0.8], [0.82, 0.8]], ORD = [4, 1, 7, 3, 5, 0, 8, 2, 6];
    /* armature : plaque métallique et ses charges, qui apparaissent une à une */
    function arma(x, Y, a, plus, f){ var n = Y.n, m = n ? ["#7d8ca3", "#4b5a72", "#5f7089"] : ["#eef2f6", "#9eabbb", "#c3ccd8"]; Y.boite(x, a - 0.02, CB0, 0.03, 0.04, CB1 - CB0, CH, m); Y.boite(x, a - 0.05, CB0 + 0.2, 0, 0.10, 0.18, 0.04, n ? "#3a4a66" : "#5f6f88"); var col = plus ? "#c8372d" : "#1f5fbf"; ORD.forEach(function(j, i){ var on = D.clamp(f * 9.001 - i, 0, 1); if (on <= 0) return; var g = GRI[j]; Y.plan(x, [a + 0.021, D.lerp(CB1, CB0, g[0]), 0.03 + CH * g[1]], [0, -1, 0], [0, 0, -1], function(z){ z.globalAlpha *= on; z.fillStyle = col; z.beginPath(); z.arc(0, 0, 0.078, 0, 6.2832); z.fill(); z.fillStyle = "#ffffff"; z.fillRect(-0.044, -0.011, 0.088, 0.022); if (plus) z.fillRect(-0.011, -0.044, 0.022, 0.088); }); }); }
    function num(x, d){ return D.fx(x, d); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), e = +E.value, T = tau(), z = ph(tt), u = uc(tt), I = ((z.m ? e : 0) - u) / R.value, pc = u / e * 100, i, mA = Math.abs(I) < 0.0005 ? 0 : I;
      Q.fond(ctx, c.W, c.H); if (on && t < 4.6) quest(ctx, W, D.u(t, 0, 0.3)); else if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else { var dt0 = tt - z.t; Q.head(ctx, W, [[z.m ? "Charge : " : "Décharge : "], [num(u, 2) + " V", CU]], [num(dt0, dt0 < 10 ? 2 : 1) + " s après avoir basculé, soit " + D.nz(dt0 / T, 1) + " fois R × C", "après " + D.nz(dt0 / T, 1) + " fois R × C"]); }
      var SS = Math.min(W / 3.42, 134), Y = Q.cadre(SS, W * 0.5 + SS * 0.05, mob ? 262 : 268, dk, orb, [[-1.38, -0.66, -0.2], [1.2, -0.66, -0.2], [1.2, 0.66, -0.2], [-1.38, 0.66, -0.2], [0.9, -0.34, 0.75], [-1.2, -0.2, 0.35]], W, 92, 404), I3 = Y.I; lev += (z.m - lev) * (on && t < 0.1 ? 1 : 0.25);
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "p", function(x){ Y.socle(x, -1.32, 1.14, -0.60, 0.60, {sol: dk ? "#22436b" : "#e4edf7", ep: 0.13}); for (var a = -1.2; a < 1.1; a += 0.12) for (var b = -0.54; b < 0.56; b += 0.12) Y.disque(x, a, b, 0.001, 0.012, dk ? "#0c1a30" : "#a9bdd6"); });
        /* fils : ombre, gaine, reflet */
        var fils = [F1.slice(0, 3), [PV, [XR, -0.26]], F2, [P2, [-0.74, BF]]], g = dk ? "#8296b5" : "#46566f"; fils.forEach(function(P){ ctx.save(); ctx.globalAlpha *= 0.2; D.line(ctx, P.map(function(p){ return I3(p[0] + 0.025, p[1] + 0.025, 0); }), dk ? "#000814" : "#3b2a17", 0.05 * SS); ctx.restore(); }); fils.forEach(function(P){ var q = P.map(function(p){ return I3(p[0], p[1], HF); }); D.line(ctx, q, g, 0.056 * SS); D.line(ctx, q.map(function(w){ return [w[0] - 0.6, w[1] - 0.011 * SS]; }), D.shade(g, 0.35), 0.016 * SS); });
        /* charges dans les fils : avancée proportionnelle à la charge déjà déplacée, donc vitesse proportionnelle à I */
        var av = u / e * 3.4, bi = function(P, s, al){ var L = long(P), n = Math.round(L / 0.17), es = L / n; for (var j = 0; j < n; j++){ var q = ici(P, (((j * es + s) % L) + L) % L), p = I3(q[0], q[1], HF + 0.012); D.disc(ctx, p[0], p[1], 0.036 * SS, dk ? "#7a4d00" : "#a86b00"); D.disc(ctx, p[0], p[1], 0.028 * SS, "#ffc61a"); } void al; };
        if (z.m){ bi(F1.slice(0, 4).concat([F1[4]]), av); bi(F2, av); bi([P2, [-0.74, BF]], 0); } else { bi(F3, -av); bi(F1.slice(0, 3), 0); bi([[-0.74, BF], [-1.08, BF], [-1.08, 0.2]], 0); }
        /* repères 1 et 2 de l'interrupteur, écrits sur la platine */
        [["1", -0.50, -0.53], ["2", -0.62, 0.02]].forEach(function(q){ Y.plan(ctx, [q[1], q[2], 0.002], [1, 0, 0], [0, 1, 0], function(w){ w.scale(0.01, 0.01); w.font = "900 " + (mob ? 17 : 15) + "px Mulish, system-ui, sans-serif"; w.textAlign = "center"; w.textBaseline = "middle"; w.fillStyle = dk ? "#cfe0f6" : "#1d3354"; w.fillText(q[0], 0, 0); }); });
        var vm = [-0.22, -0.14];
        Y.trie(ctx, [[-1.08, 0, function(){ pile(ctx, Y, -1.08, 0, D.nz(e, 1) + " V"); }], [0.17, BF, function(){ resi(ctx, Y, -0.06, 0.40, BF, +R.value); }],
          [P1[0], P1[1], function(){ plot(ctx, Y, P1[0], P1[1]); }], [P2[0], P2[1], function(){ plot(ctx, Y, P2[0], P2[1]); }],
          [PV[0] - 0.02, PV[1] + 0.02, function(){ plot(ctx, Y, PV[0], PV[1]); var la = D.lerp(P2[0], P1[0], lev), lb = D.lerp(P2[1], P1[1], lev), lh = 0.14 + 0.10 * Math.sin(Math.PI * lev); Y.tige(ctx, [PV[0], PV[1], 0.14], [la, lb, lh], 0.062, "#d9dfe8"); Y.tige(ctx, [D.lerp(PV[0], la, 0.55), D.lerp(PV[1], lb, 0.55), D.lerp(0.14, lh, 0.55)], [D.lerp(PV[0], la, 0.82), D.lerp(PV[1], lb, 0.82), D.lerp(0.14, lh, 0.82) + 0.005], 0.10, "#e07a2e"); }],
          [XR, 0, function(){ arma(ctx, Y, XR, true, u / e); }],
          [XR + 0.2, 0, function(){ ctx.save(); ctx.globalAlpha *= dk ? 0.28 : 0.42; Y.boite(ctx, XR + 0.10, CB0 + 0.05, 0.03, XB - XR - 0.20, CB1 - CB0 - 0.10, CH - 0.08, dk ? ["#a8c4e8", "#6d8db8", "#86a5cf"] : ["#ffffff", "#bcd6ee", "#d8e8f7"]); ctx.restore(); }],
          [XB, 0, function(){ arma(ctx, Y, XB, false, u / e); }],
          [vm[0] + 0.2, vm[1] + 0.13, function(){ [["#c8372d", [0.20, -0.06, 0.10], [XR, -0.02, 0.05]], ["#2b3443", [0.20, 0.05, 0.06], [XB, 0.20, 0.05]]].forEach(function(f, j){ var p = I3(f[1][0], f[1][1], f[1][2]), q = I3(f[2][0], f[2][1], f[2][2]), m = I3((f[1][0] + f[2][0]) / 2, f[1][1] + (j ? 0.14 : 0.08), 0.0); ctx.save(); ctx.strokeStyle = dk && j ? "#9db1cc" : f[0]; ctx.lineWidth = Math.max(2, SS * 0.022); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(m[0], m[1], q[0], q[1]); ctx.stroke(); ctx.restore(); });
            Y.poly(ctx, [[vm[0] + 0.05, vm[1] + 0.05, 0], [vm[0] + 0.50, vm[1] + 0.05, 0], [vm[0] + 0.50, vm[1] + 0.34, 0], [vm[0] + 0.05, vm[1] + 0.34, 0]], dk ? "#000814" : "#3b2a17", 0.2); Y.boite(ctx, vm[0], vm[1], 0, 0.44, 0.26, 0.24, dk ? ["#c48a35", "#8a5c18", "#a8701f"] : ["#ffcf70", "#e39a2c", "#f0ae45"]); Y.plan(ctx, [vm[0], vm[1] + 0.261, 0.24], [0.44, 0, 0], [0, 0, -0.24], function(w){ w.scale(1 / 44, 1 / 24); w.fillStyle = "#14233a"; w.fillRect(3, 4, 38, 16); w.font = "900 11.5px Mulish, system-ui, sans-serif"; w.textAlign = "center"; w.textBaseline = "middle"; w.fillStyle = "#8ff0b4"; w.fillText(num(u, 2) + " V", 22, 12.6); }); }]]);
      });
      /* étiquettes : courant, condensateur */
      G.sw = I3((PV[0] + D.lerp(P2[0], P1[0], lev)) / 2, (PV[1] + D.lerp(P2[1], P1[1], lev)) / 2, 0.16); if (!on) D.appel(ctx, G.sw[0], G.sw[1], 17, "#e07a2e", T0);
      Q.tag(ctx, G.sw[0] + (mob ? 42 : 60), Math.max(mob ? 102 : 104, G.sw[1] - (mob ? 54 : 70)), [[z.m ? "position 1 : charge" : "position 2 : décharge", "#a85a00", mob ? 13.5 : 15]], G.sw[0], G.sw[1] - 8, W);
      var pr = I3(0.17, BF, 0.02); Q.tag(ctx, pr[0] - (mob ? 58 : 84), pr[1] + (mob ? 46 : 58), [["I = " + num(mA, Math.abs(E.value / R.value) < 0.1 ? 3 : 2) + " mA", CI, mob ? 14.5 : 16.5], ["dans R", "#10305c", mob ? 12.5 : 13.5]], pr[0], pr[1] + 4, W);
      /* le pied de l'armature reste visible : l'étiquette est à côté de la platine */
      var pc1 = I3(XB + 0.07, -0.05, 0.02); Q.tag(ctx, Math.min(pc1[0] + (mob ? 24 : 58), W - 58), Math.min(pc1[1] + (mob ? 50 : 40), 402), [["condensateur", "#10305c", mob ? 13.5 : 14.5]], pc1[0] + 3, pc1[1] + 7, W); if (!SFA.studio) orb.conseil(ctx, 96, 404, T0);
      /* ---- carte : courbe ---- */
      var cu = vue.value !== "i", Im = e / R.value, ndI = Im >= 1 ? 1 : Im >= 0.1 ? 2 : 3, col = cu ? CU : CI; Q.carte(ctx, 14, 420, W - 28, H - 434); D.T(ctx, cu ? mob ? "tension U_{C} (V)" : "tension U_{C} du condensateur (V)" : "courant I (mA)", 30, 438, {s: 14, w: 800, c: col, a: "left"}); D.T(ctx, "R × C = " + D.nz(T, T < 1 ? 2 : 1) + " s", W - 32, 438, {s: mob ? 13.5 : 15, w: 800, c: D.INK, a: "right"});
      var nT = on ? 6 : 10, sx = D.nice((on ? 1 : 2) * T * 0.999), xt = []; for (i = 0; i * sx <= nT * T * 1.001; i++) xt.push([i * sx, D.nz(i * sx, 3)]); var A = G.A = D.plot(ctx, {L: cu ? 54 : 66, R: W - 36, T: 460, B: H - 50, x0: 0, x1: nT * T, y0: cu ? 0 : -Im * 1.05, y1: cu ? e * 1.1 : Im * 1.05, xt: xt, yt: (cu ? [0, e / 2, e] : [-Im, 0, Im]).map(function(w){ return [w, cu ? D.nz(w, 2) : num(w, ndI)]; })}); D.T(ctx, "temps (s)", A.R + 4, A.B + 25, {s: 13, w: 700, c: D.MUT, a: "right"});
      var f = function(x){ return cu ? uc(x) : ((ph(x).m ? e : 0) - uc(x)) / R.value; }; if (!cu) D.line(ctx, [[A.L, A.Y(0)], [A.R, A.Y(0)]], D.MUT, 1.2); if (cu) D.line(ctx, [[A.L, A.Y(e)], [A.R, A.Y(e)]], D.MUT, 1.3, [5, 4]);
      /* fin de course : la suite, en gris, seulement pour l'élève qui revient en arrière */
      Z.forEach(function(q, j){ var a = q.t, b = Math.min(tt, j + 1 < Z.length ? Z[j + 1].t : 1e9); if (b <= a) return; var K = [], n = 90, w; for (i = 0; i <= n; i++){ w = a + (b - a) * i / n; var uu = (q.m ? e : 0) + (q.U - (q.m ? e : 0)) * Math.exp(-(w - a) / T); K.push([A.X(w), A.Y(cu ? uu : ((q.m ? e : 0) - uu) / R.value)]); } D.line(ctx, K, col, 3.2); });
      /* repères à τ de chaque phase */
      if (cu) Z.forEach(function(q){ var x = q.t + T, us = (q.m ? e : 0) + (q.U - (q.m ? e : 0)) * Math.exp(-1); if (tt < x - 1e-6 || x > 10 * T || j2(q, x)) return; D.line(ctx, [[A.X(x), A.B], [A.X(x), A.Y(us)]], "#b85f00", 1.6, [4, 4]); D.dot(ctx, A.X(x), A.Y(us), "#b85f00", 4.5); var jus = q.m ? q.U < 0.01 : Math.abs(q.U - e) < 0.02 * e, tx = q.m ? "63 %" : "37 %"; if (jus) D.T(ctx, tx, A.X(x) + 10, A.Y(us) + (q.m ? 9 : -9), {s: mob ? 15 : 17, w: 800, c: "#b85f00", a: "left", halo: true}); });
      function j2(q, x){ var n = Z.indexOf(q); return n + 1 < Z.length && Z[n + 1].t < x; }
      if (tt >= 5 * T - 1e-6 && cu && Z[0].m && Z[0].U < 0.01 && (!Z[1] || Z[1].t >= 5 * T - 1e-6)){ D.T(ctx, "99 %", A.X(5 * T) - 4, A.Y(e) + 17, {s: mob ? 15 : 17, w: 800, c: CU, a: "right", halo: true}); }
      if (on && t > 17){ ctx.save(); ctx.globalAlpha *= D.u(t, 17, 17.5); var yq = A.B - 30, xm = (A.X(0) + A.X(5 * T)) / 2; D.line(ctx, [[A.X(5 * T), A.Y(e)], [A.X(5 * T), A.B]], CU, 1.6, [4, 4]); D.arrow(ctx, xm, yq, A.X(0) + 2, yq, CU, 2.6, 10); D.arrow(ctx, xm, yq, A.X(5 * T) - 2, yq, CU, 2.6, 10); D.T(ctx, "5 fois R × C", (A.X(1.25 * T) + 46 + A.X(5 * T)) / 2, yq - 15, {s: mob ? 16 : 18, w: 800, c: CU, halo: true}); ctx.restore(); }
      var X = A.X(Math.min(tt, 10 * T)), yy = A.Y(f(tt)); if (!on) D.appel(ctx, X, yy, 9, col, T0); D.dot(ctx, X, yy, col, 7.5); V.end();
      var qq = C.value * u * 1e-3, en = 0.5 * C.value * u * u * 1e-3; ro.set(0, D.nz(T, 3) + " s"); ro.set(1, num(tt, T < 0.2 ? 3 : 2) + " s"); ro.set(2, num(u, 2) + " V (" + num(pc, 0) + " %)"); ro.set(3, num(mA, Im < 0.1 ? 3 : 2) + " mA"); ro.set(4, num(qq, qq < 0.1 ? 3 : 2) + " mC"); ro.set(5, num(en, en < 0.1 ? 3 : 2) + " mJ");
      nt(z.m ? "Interrupteur en 1 : la pile charge le condensateur. Le courant part de E/R = " + num(Im, ndI + 1) + " mA, puis diminue : I = (E − U_C)/R. Armatures écartées pour montrer les charges ; temps ralenti ou accéléré à l'écran." : "Interrupteur en 2 : le condensateur se vide dans la résistance. Le courant change de sens (I < 0). Aucune charge ne traverse l'isolant."); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour = 1; } drive(demo.t); } else if (!drag && tt < 10 * tau()){ tt = Math.min(10 * tau(), tt + dt * tau() * 0.55); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p5-c09-rc> */


SFA.sim({
  id: "p5-c09-flash", ch: "c09", tag: "Pour aller plus loin",
  titre: "Le flash d'un appareil photo : énergie ½·C·U²",
  resume: "Le circuit d'un flash : le chargeur charge le condensateur, puis l'énergie ½·C·U² part d'un coup dans le tube à éclats.",
  but: "Regarde le circuit : l'interrupteur est sur « charge », le chargeur (pile + élévateur de tension) charge le condensateur, la tension u monte sur l'oscilloscope. Puis l'interrupteur bascule vers le tube à éclats : le condensateur se vide en une fraction de milliseconde. Règle la capacité C, la tension de charge U et la durée de l'éclair Δt. Touche le tube ou l'interrupteur pour déclencher, glisse le point rouge du graphique pour changer U. Que se passe-t-il quand U double ?",
  aRetenir: "Un condensateur de capacité C chargé sous la tension U stocke Q = C·U et l'énergie E = ½·C·U². Doubler U multiplie l'énergie par 4, doubler C la multiplie par 2. Lâchée en un temps très court Δt, elle donne une puissance P = E/Δt énorme.",
  piege: "Ce n'est pas E = C·U² (oubli du ½) ni E = Q·U : pendant la décharge, la tension baisse de U à 0 ; la tension moyenne vaut U/2, donc E = Q·U/2 = ½·C·U². Et attention : un condensateur de flash garde sa charge longtemps, il peut être dangereux à ouvrir. (Ordres de grandeur : flash compact, quelques centaines de µF sous environ 300 V ; pile AA alcaline ≈ 2,5 Ah sous 1,5 V, soit environ 13,5 kJ. La recharge et l'éclair sont ralentis à l'écran ; l'éclair réel dure environ une milliseconde.)",
  build: function(k, S){
    var D = LABC, c = k.canvas(470, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(620, Math.round(w * 1.5)) : Math.round(w * 0.9); });
    function stop(){ demo.stop(); }
    var C = k.slider("Capacité C", 50, 1000, 10, 120, "µF", stop);
    var U = k.slider("Tension de charge U", 50, 450, 10, 300, "V", stop);
    var dt = k.slider("Durée de l'éclair Δt", 0.1, 5, 0.1, 1, "ms", stop);
    k.button("Déclencher le flash !", function(){ demo.stop(); fire(); }, true);
    var demo = D.demo(k, function(){ st.cyc = 0; U.set(300); st.ph = "charge"; st.u = 0; });
    var ro = k.readouts(["Charge Q = C·U", "Énergie ½·C·U²", "Puissance E/Δt", "Pile AA (≈ 13,5 kJ)", "Soulève 1 kg de"]);
    var nt = k.note("", "");
    var st = {T:0, ph:"charge", tp:0, u:0, cyc:0, drag:false, Ef:0, hist:[]}, G = null;
    function fire(){ if (st.u < 5) return; st.Ef = 0.5 * C.value * 1e-6 * st.u * st.u; st.lastU = st.u; st.ph = "eclair"; st.tp = 0; st.u0 = st.u; }
    function inR(p, r){ return r && p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3]; }
    c.pointer(function(type, p){
      if (!G) return;
      var onG = inR(p, G.gr), onF = inR(p, G.tube) || inR(p, G.sw);
      if (type === "move"){ c.cv.style.cursor = onG ? "ew-resize" : onF ? "pointer" : "default"; return; }
      if (type === "down"){ if (onG){ demo.stop(); st.drag = true; } else if (onF){ demo.stop(); fire(); } }
      if ((type === "down" || type === "drag") && st.drag){ U.set(Math.round(D.clamp((p.x - G.L) / (G.R - G.L) * 450, 50, 450) / 10) * 10); k.redraw(); }
      if (type === "up") st.drag = false;
    });
    function wire(ctx, pts, hot){ D.line(ctx, pts, hot ? "#b45309" : "#3a4656", 2.4); }
    function fj(v){ return v.toFixed(v < 10 ? 2 : 1).replace(".", ","); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, Cf = C.value * 1e-6, E1 = 0.5 * Cf * U.value * U.value, Pw = E1 / (dt.value * 1e-3), h = E1 / P5.g, Eu = 0.5 * Cf * st.u * st.u, i;
      var env = st.ph === "eclair" ? (st.tp < 0.1 ? 1 : Math.exp(-(st.tp - 0.1) / 0.22)) : 0, fl = env * D.clamp(Math.sqrt(st.Ef / 5.4), 0.25, 1.6), ready = st.ph === "pret", charging = st.ph === "charge";
      c.clear(); D.bg(ctx, W, H, 24);
      /* carte du haut */
      var ch = mob ? 62 : 60, stTxt = st.ph === "eclair" ? "éclair (ralenti)" : ready ? "prêt" : "charge en cours";
      var big = st.ph === "eclair" ? "éclair : " + fj(st.Ef) + " J" : ready ? fj(E1) + " J stockés" : fj(Eu) + " J → " + fj(E1) + " J";
      D.head(ctx, 10, 10, W - 20, ch, big, "E = ½·C·U² avec C = " + S.fmt(C.value, 0) + " µF et U = " + S.fmt(U.value, 0) + " V", {bs:mob ? 21 : 24, c:st.ph === "eclair" ? "#9a4a08" : D.INK});
      if (!mob) D.T(ctx, stTxt, W - 26, 10 + ch / 2, {s:15, w:800, a:"right", c:ready ? D.GREEN : st.ph === "eclair" ? "#b45309" : D.MUT});
      /* zones */
      var cx0, cy0, cw, chh, gx, gy, gw, gh, ox, oy, ow, oh;
      if (mob){ cx0 = 10; cy0 = 10 + ch + 10; cw = W - 20; chh = 190; gx = 10; gy = cy0 + chh + 8; gw = W - 20; gh = 104; ox = 10; oy = gy + gh + 8; ow = W - 20; oh = H - oy - 10; }
      else { cx0 = 10; cy0 = 10 + ch + 10; cw = Math.round(W * 0.6); chh = 206; gx = cx0 + cw + 10; gy = cy0; gw = W - gx - 10; gh = chh; ox = 10; oy = cy0 + chh + 10; ow = W - 20; oh = H - oy - 10; }
      /* ---- circuit ---- */
      D.card(ctx, cx0, cy0, cw, chh, {fill:"rgba(255,255,255,.9)"});
      var yT = cy0 + 34, yB = cy0 + chh - 22, xCh = cx0 + cw * 0.16, xK = cx0 + cw * 0.5, xC = xK, xTb = cx0 + cw * 0.84, c1 = [xK - cw * 0.12, yT], c2 = [xK + cw * 0.12, yT];
      var plY = (yT + yB) / 2 + 8, gap = 9, pw = Math.min(64, cw * 0.2);
      var hotC = charging && Math.abs(U.value - st.u) > 1, hotD = st.ph === "eclair" && st.tp < 0.6;
      /* fils */
      wire(ctx, [[xCh, (yT + yB) / 2 - 30], [xCh, yT], [c1[0], yT]], hotC);
      wire(ctx, [[xCh, (yT + yB) / 2 + 30], [xCh, yB], [xTb, yB], [xTb, (yT + yB) / 2 + 30]], hotC || hotD);
      wire(ctx, [[xC, yT + 8], [xC, plY - gap / 2 - 4]], hotC || hotD); wire(ctx, [[xC, plY + gap / 2 + 4], [xC, yB]], hotC || hotD);
      wire(ctx, [[c2[0], yT], [xTb, yT], [xTb, (yT + yB) / 2 - 30]], hotD);
      /* chargeur : pile et élévateur dans un boîtier */
      var bw = Math.min(70, cw * 0.24), bh = 60, bx = xCh - bw / 2, by = (yT + yB) / 2 - bh / 2;
      D.box(ctx, bx, by, bw, bh, "#e9edf2", 8);
      var pcx = xCh, pcy = by + 22; ctx.fillStyle = D.lin(ctx, 0, pcy - 7, 0, pcy + 7, [[0, "#3a3f46"], [0.45, "#7a828c"], [1, "#24282d"]]); D.rr(ctx, pcx - bw * 0.32, pcy - 7, bw * 0.6, 14, 3); ctx.fill();
      ctx.fillStyle = D.lin(ctx, 0, pcy - 7, 0, pcy + 7, [[0, "#b07a10"], [0.45, "#f2c14a"], [1, "#8a5d08"]]); ctx.fillRect(pcx + bw * 0.12, pcy - 7, bw * 0.16, 14); ctx.fillStyle = "#9aa3ad"; ctx.fillRect(pcx + bw * 0.28, pcy - 3, 3, 6);
      D.T(ctx, "1,5 V → U", xCh, by + 44, {s:11, w:800, c:D.MUT});
      D.T(ctx, "chargeur", xCh, by - 11, {s:12, w:800, c:D.INK, halo:"#ffffff"});
      /* interrupteur à deux positions */
      ctx.fillStyle = "#3a4656"; [c1, c2].forEach(function(q){ ctx.beginPath(); ctx.arc(q[0], q[1], 3.5, 0, 6.2832); ctx.fill(); });
      var pivot = [xK, yT + 8], tgt = st.ph === "eclair" ? c2 : c1, ang = Math.atan2(tgt[1] - pivot[1], tgt[0] - pivot[0]);
      ctx.strokeStyle = "#13233a"; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(pivot[0], pivot[1]); ctx.lineTo(pivot[0] + Math.cos(ang) * cw * 0.12, pivot[1] + Math.sin(ang) * cw * 0.12 - 3); ctx.stroke(); ctx.lineCap = "butt";
      D.ball(ctx, pivot[0], pivot[1], 5, "#3a4656");
      D.T(ctx, "charge", c1[0], yT - 13, {s:11, w:800, c:st.ph !== "eclair" ? D.INK : D.MUT}); D.T(ctx, "flash", c2[0], yT - 13, {s:11, w:800, c:st.ph === "eclair" ? "#b45309" : D.MUT});
      G = {sw:[c1[0] - 10, yT - 22, c2[0] - c1[0] + 20, 36]};
      /* condensateur : deux armatures, charges + et − */
      var fr = D.clamp(st.u / 450, 0, 1);
      [[-1, "#c8372d"], [1, "#1a5fa8"]].forEach(function(q){ var yy = plY + q[0] * gap / 2; ctx.fillStyle = D.lin(ctx, 0, yy - 3, 0, yy + 3, [[0, "#8f9aa6"], [0.5, "#e4e9ee"], [1, "#6d7884"]]); ctx.fillRect(xC - pw / 2, yy - 3 + (q[0] < 0 ? -2 : 2), pw, 5); });
      var nq = Math.round(fr * 9);
      for (i = 0; i < nq; i++){ var qx = xC - pw / 2 + 5 + i * (pw - 10) / 8; D.T(ctx, "+", qx, plY - gap / 2 - 13, {s:12, w:800, c:"#c8372d"}); D.T(ctx, "−", qx, plY + gap / 2 + 13, {s:12, w:800, c:D.BLUE}); }
      D.T(ctx, "C", xC + pw / 2 + 8, plY - 10, {s:13, w:800, c:D.INK, a:"left"});
      D.T(ctx, "u = " + S.fmt(st.u, 0) + " V", xC + pw / 2 + 8, plY + 10, {s:12, w:800, c:D.INK, a:"left"});
      /* tube à éclats : verre, électrodes, lueur */
      var tw = 18, th = 60, tx = xTb - tw / 2, ty = (yT + yB) / 2 - th / 2;
      if (fl > 0.02){ D.glow(ctx, xTb, ty + th / 2, 30 + 60 * fl, "#fff4c8", Math.min(1, 0.9 * fl)); D.glow(ctx, xTb, ty + th / 2, 14 + 18 * fl, "#ffffff", Math.min(1, fl)); }
      D.rr(ctx, tx, ty, tw, th, tw / 2); ctx.fillStyle = fl > 0.02 ? "rgba(255,250,225," + Math.min(1, 0.4 + fl) + ")" : D.lin(ctx, tx, 0, tx + tw, 0, [[0, "rgba(200,215,230,.7)"], [0.4, "rgba(250,252,255,.9)"], [1, "rgba(180,195,210,.7)"]]); ctx.fill(); ctx.strokeStyle = "rgba(60,80,100,.55)"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "#5d6773"; ctx.fillRect(xTb - 3, ty + 3, 6, 7); ctx.fillRect(xTb - 3, ty + th - 10, 6, 7);
      D.T(ctx, "tube à éclats", xTb, ty + th + 14, {s:11, w:800, c:D.INK, halo:"#ffffff"});
      G.tube = [tx - 14, ty - 10, tw + 28, th + 20];
      /* courant : grains qui circulent dans la boucle active */
      var loopC = [[xCh, (yT + yB) / 2 - 30], [xCh, yT], [c1[0], yT], [xK, yT + 8], [xC, plY - 9]], loopD = [[xC, plY - 9], [xK, yT + 8], [c2[0], yT], [xTb, yT], [xTb, yB], [xC, yB], [xC, plY + 9]];
      if (hotC){ var sp = 0.25 + 0.6 * (U.value - st.u) / U.value; for (i = 0; i < 5; i++){ var pp = D.along(loopC, (st.T * sp + i / 5) % 1); ctx.fillStyle = "#e08a1e"; ctx.beginPath(); ctx.arc(pp[0], pp[1], 3, 0, 6.2832); ctx.fill(); } }
      if (hotD){ for (i = 0; i < 8; i++){ var pd = D.along(loopD, (st.tp * 2.4 + i / 8) % 1); ctx.fillStyle = "#e08a1e"; ctx.beginPath(); ctx.arc(pd[0], pd[1], 3, 0, 6.2832); ctx.fill(); } }
      /* voyant */
      var lx = cx0 + cw - 18, ly = cy0 + 16; D.glow(ctx, lx, ly, 12, ready ? "#5ad07a" : "#f0a040", 0.6); D.ball(ctx, lx, ly, 5, ready ? "#25a24f" : "#e07a22"); D.T(ctx, ready ? "prêt" : "voyant", lx - 10, ly, {s:11, w:800, c:ready ? D.GREEN : D.MUT, a:"right"});
      /* ---- graphique E(U) ---- */
      D.card(ctx, gx, gy, gw, gh);
      var L = gx + 40, R = gx + gw - 14, T0 = gy + 30, B0 = gy + gh - 22, Emax = 0.5 * Cf * 450 * 450;
      G.gr = [gx, gy, gw, gh]; G.L = L; G.R = R;
      function XX(u){ return L + u / 450 * (R - L); } function YY(e){ return B0 - e / Emax * (B0 - T0); }
      D.T(ctx, "énergie E (J) selon U (V)", gx + 12, gy + 15, {s:12, w:800, a:"left", c:D.MUT});
      ctx.fillStyle = "rgba(26,95,168,.10)"; ctx.beginPath(); ctx.moveTo(XX(0), YY(0)); for (i = 0; i <= 40; i++){ var uu = U.value * i / 40; ctx.lineTo(XX(uu), YY(0.5 * Cf * uu * uu)); } ctx.lineTo(XX(U.value), YY(0)); ctx.closePath(); ctx.fill();
      var cur = []; for (i = 0; i <= 45; i++){ var u2 = i * 10; cur.push([XX(u2), YY(0.5 * Cf * u2 * u2)]); } D.line(ctx, cur, D.BLUE, 2.4);
      ctx.strokeStyle = D.LINE; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, B0 + 0.5); ctx.lineTo(R, B0 + 0.5); ctx.moveTo(L - 0.5, T0 - 4); ctx.lineTo(L - 0.5, B0); ctx.stroke();
      [0, 150, 300, 450].forEach(function(u3){ D.T(ctx, String(u3), XX(u3), B0 + 10, {s:11, w:700, c:D.MUT, a:u3 === 450 ? "right" : u3 ? "center" : "left"}); });
      D.T(ctx, S.fmt(Emax, Emax < 10 ? 1 : 0), L - 6, T0, {s:11, w:700, c:D.MUT, a:"right"}); D.T(ctx, "0", L - 6, B0, {s:11, w:700, c:D.MUT, a:"right"});
      D.line(ctx, [[XX(U.value), B0], [XX(U.value), YY(E1)], [L, YY(E1)]], "rgba(200,55,45,.55)", 1.2, [3, 3]);
      D.ball(ctx, XX(st.u), YY(Eu), 4, D.ORANGE);
      D.grip(ctx, XX(U.value), YY(E1), D.RED, 6.5);
      var eLab = fj(E1) + " J", eW = D.tw(ctx, eLab, 12, 800), eY = YY(E1) - 14, eX;
      if (eY < T0 + 4){ eY = YY(E1) + 1; eX = XX(U.value) - 11 - eW; }   /* en haut du graphique : à gauche du point, jamais sur le titre */
      else eX = D.clamp(XX(U.value) - 10, L + 2, R - eW);
      D.T(ctx, eLab, eX, eY, {s:12, w:800, c:D.RED, a:"left", halo:"#ffffff"});
      if (st.lastU && Math.abs(U.value / st.lastU - 0.5) < 0.01) D.T(ctx, "U ÷ 2 → E ÷ 4", L + 8, T0 + 22, {s:12, w:800, a:"left", c:D.BLUE});
      else if (st.lastU && Math.abs(U.value / st.lastU - 2) < 0.02) D.T(ctx, "U × 2 → E × 4", L + 8, T0 + 22, {s:12, w:800, a:"left", c:D.BLUE});
      /* ---- oscilloscope : u(t) qui se trace en direct (écran déjà sombre : en studio, ses couleurs restent telles quelles) ---- */
      var raw0 = ctx._raw, dkS = D.dk(ctx); if (dkS) ctx._raw = true;
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; D.rr(ctx, ox, oy, ow, oh, 10); ctx.fillStyle = "#18222c"; ctx.fill(); ctx.restore();
      if (dkS){ D.rr(ctx, ox + 0.5, oy + 0.5, ow - 1, oh - 1, 10); ctx.strokeStyle = D.N.edge; ctx.lineWidth = 1; ctx.stroke(); }
      var sl = ox + 46, sr = ox + ow - 12, stp = oy + 22, sb = oy + oh - 18, span = 8;
      ctx.strokeStyle = "rgba(160,220,190,.12)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i <= 8; i++){ var gxx = Math.round(sl + (sr - sl) * i / 8) + 0.5; ctx.moveTo(gxx, stp); ctx.lineTo(gxx, sb); } for (i = 0; i <= 3; i++){ var gyy = Math.round(stp + (sb - stp) * i / 3) + 0.5; ctx.moveTo(sl, gyy); ctx.lineTo(sr, gyy); } ctx.stroke();
      D.T(ctx, "oscilloscope : u aux bornes de C (ralenti)", ox + 12, oy + 11, {s:11, w:800, c:"#9fd8b8", a:"left"});
      [0, 450].forEach(function(v){ D.T(ctx, v + " V", sl - 6, sb - v / 450 * (sb - stp), {s:11, w:700, c:"#9fd8b8", a:"right"}); });
      var hs = st.hist, tnow = st.T;
      ctx.save(); ctx.beginPath(); ctx.rect(sl, stp - 2, sr - sl, sb - stp + 4); ctx.clip();
      ctx.strokeStyle = "rgba(255,120,100,.5)"; ctx.setLineDash([4, 4]); ctx.lineWidth = 1; var yU = sb - U.value / 450 * (sb - stp); ctx.beginPath(); ctx.moveTo(sl, yU); ctx.lineTo(sr, yU); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = "#7dffb0"; ctx.lineWidth = 2; ctx.shadowColor = "#7dffb0"; ctx.shadowBlur = 6; ctx.beginPath();
      hs.forEach(function(q, j){ var x = sr - (tnow - q[0]) / span * (sr - sl), y = sb - q[1] / 450 * (sb - stp); if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke(); ctx.restore();
      D.T(ctx, "U = " + S.fmt(U.value, 0) + " V", sl + 6, yU - 9 < stp + 8 ? yU + 11 : yU - 9, {s:11, w:800, c:"#ff9a88", a:"left", halo:"#18222c", hw:4});
      ctx._raw = raw0;
      /* lectures */
      ro.set(0, S.fmt(Cf * U.value * 1e3, 1) + " mC"); ro.set(1, S.fmt(E1, 2) + " J"); ro.set(2, Pw >= 1000 ? S.fmt(Pw / 1000, 1) + " kW" : S.fmt(Pw, 0) + " W");
      ro.set(3, (E1 / 13500 * 100 < 0.001 ? "< 0,001" : S.fmt(E1 / 13500 * 100, 3)) + " % de l'énergie"); ro.set(4, S.fmt(h * 100, 0) + " cm");
      nt.set("E = ½ × " + S.fmt(C.value, 0) + "·10⁻⁶ F × (" + S.fmt(U.value, 0) + " V)² = " + S.fmt(E1, 2) + " J, libérés en " + S.fmt(dt.value, 1) + " ms : " + (Pw >= 1000 ? S.fmt(Pw / 1000, 1) + " kW" : S.fmt(Pw, 0) + " W") + ", soit environ " + S.fmt(Pw / 60, 0) + " fois une lampe de 60 W, mais pendant très peu de temps. À U/2, il ne resterait que " + S.fmt(E1 / 4, 2) + " J (÷ 4).", "");
    }
    k.draw(render);
    var lp = k.loop(function(d2){
      st.T += d2; st.tp += d2;
      if (st.ph === "eclair"){ st.u = st.u0 * Math.exp(-st.tp / 0.07); if (st.tp > 0.9){ st.ph = "charge"; st.tp = 0; st.u = Math.max(0, st.u); } }
      else { st.u += (U.value - st.u) * Math.min(1, d2 / 0.55); if (Math.abs(U.value - st.u) < 0.01 * U.value + 0.5){ if (st.ph !== "pret"){ st.ph = "pret"; st.tp = 0; } st.u = U.value; } else if (st.ph === "pret" && Math.abs(U.value - st.u) > 0.02 * U.value){ st.ph = "charge"; } }
      if (demo.on && st.ph === "pret" && st.tp > 1.3){ fire(); st.cyc++; }
      if (demo.on && st.ph === "eclair" && st.tp > 0.85){ U.set(st.cyc % 2 ? 150 : 300); }
      st.hist.push([st.T, st.u]); while (st.hist.length && st.T - st.hist[0][0] > 8.3) st.hist.shift();
      render();
    });
    lp.play();
  }
});
})();
