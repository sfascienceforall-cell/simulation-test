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
/* Chapitre 1 · Magnétisme et champ magnétique */
/* Aides partagées du cours de physique 6e (chargées avec sims-01.js, utilisées par les autres chapitres) */
window.PH6 = window.PH6 || (function(){
  var H = {};
  function hex(c){ var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [128, 128, 128]; }
  /* mélange deux couleurs hexadécimales : t = 0 → a, t = 1 → b */
  H.mix = function(a, b, t){ var x = hex(a), y = hex(b); return "rgb(" + [0, 1, 2].map(function(i){ return Math.round(x[i] + (y[i] - x[i]) * t); }).join(",") + ")"; };
  /* fond de scène : léger dégradé */
  H.bg = function(c, a, b){ var g = c.ctx.createLinearGradient(0, 0, 0, c.H); g.addColorStop(0, a || "#f8fafd"); g.addColorStop(1, b || "#edf1f7"); c.ctx.fillStyle = g; c.ctx.fillRect(0, 0, c.W, c.H); };
  /* pièce « métal » : rectangle arrondi à dégradé vertical */
  H.metal = function(c, x, y, w, h, r, col){
    var ctx = c.ctx, g = ctx.createLinearGradient(0, y, 0, y + h); col = col || "#aab3c0";
    g.addColorStop(0, H.mix(col, "#ffffff", 0.45)); g.addColorStop(0.5, col); g.addColorStop(1, H.mix(col, "#000000", 0.28));
    ctx.save(); SFA.draw.rrect(c, x, y, w, h, r); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(19,35,58,.45)"; ctx.stroke(); ctx.restore();
  };
  /* aimant droit : pôle N rouge (côté +x avant rotation), pôle S bleu ; ang en radians (écran, y vers le bas) */
  H.magnet = function(c, cx, cy, len, th, ang, o){
    o = o || {}; var ctx = c.ctx, P = SFA.draw.palette, r = Math.min(7, th / 3);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang || 0);
    function half(x0, w, col){ var g = ctx.createLinearGradient(0, -th / 2, 0, th / 2); g.addColorStop(0, H.mix(col, "#ffffff", 0.4)); g.addColorStop(0.55, col); g.addColorStop(1, H.mix(col, "#000000", 0.3)); ctx.fillStyle = g; ctx.fillRect(x0, -th / 2, w, th); }
    ctx.save(); SFA.draw.rrect(c, -len / 2, -th / 2, len, th, r); ctx.clip();
    half(-len / 2, len / 2, P.acc); half(0, len / 2, P.red); ctx.restore();
    SFA.draw.rrect(c, -len / 2, -th / 2, len, th, r); ctx.lineWidth = 1.3; ctx.strokeStyle = "rgba(19,35,58,.7)"; ctx.stroke();
    if (o.letters !== false){ ctx.fillStyle = "#fff"; ctx.font = "800 " + Math.max(12, Math.round(th * 0.5)) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.save(); ctx.translate(-len / 4, 0); ctx.rotate(-(ang || 0)); ctx.fillText("S", 0, 1); ctx.restore();
      ctx.save(); ctx.translate(len / 4, 0); ctx.rotate(-(ang || 0)); ctx.fillText("N", 0, 1); ctx.restore(); }
    ctx.restore();
  };
  /* bobine vue de côté : spires (arrière en retrait, avant plus marqué) entre x0 et x1, centrées en cy, demi-hauteur ry */
  H.coil = function(c, x0, x1, cy, ry, turns, col, lw){
    var ctx = c.ctx, dx = (x1 - x0) / turns, rx = Math.min(10, dx * 0.9); lw = lw || 3; col = col || SFA.draw.palette.amber;
    ctx.save(); ctx.lineCap = "round";
    for (var pass = 0; pass < 2; pass++) for (var i = 0; i < turns; i++){
      var x = x0 + (i + 0.5) * dx; ctx.beginPath();
      ctx.ellipse(x, cy, rx, ry, 0, pass ? 0 : Math.PI, pass ? Math.PI : 2 * Math.PI);
      ctx.strokeStyle = pass ? col : H.mix(col, "#ffffff", 0.55); ctx.lineWidth = pass ? lw : lw * 0.7; ctx.stroke();
    }
    ctx.restore();
  };
  /* ampoule : r = rayon, lum de 0 à 1 */
  H.bulb = function(c, x, y, r, lum, label){
    var ctx = c.ctx;
    if (lum > 0.02) SFA.draw.glow(c, x, y, r * (2 + 2.5 * lum), "#ffd54a", 0.25 + 0.55 * lum);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7);
    var g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, H.mix("#f4f6f9", "#fff3b0", Math.min(1, lum * 1.3))); g.addColorStop(1, H.mix("#cfd6e0", "#ffc83d", Math.min(1, lum * 1.2)));
    ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#13233a"; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.strokeStyle = lum > 0.05 ? "#b45309" : "#6b7686"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - r * 0.4, y + r * 0.55); ctx.lineTo(x - r * 0.25, y - r * 0.1); ctx.lineTo(x, y + r * 0.1); ctx.lineTo(x + r * 0.25, y - r * 0.1); ctx.lineTo(x + r * 0.4, y + r * 0.55); ctx.stroke(); ctx.restore();
    if (label) SFA.draw.text(c, label, x, y + r + 12, {size: 12, color: SFA.draw.palette.grey});
  };
  /* caméra 3D (perspective simple). st = {a: lacet, b: tangage} ; renvoie pr(x, y, z) → [px, py, profondeur] avec x droite, y haut, z vers le spectateur */
  H.cam = function(st, s, cx, cy, dist){
    var ca = Math.cos(st.a), sa = Math.sin(st.a), cb = Math.cos(st.b), sb = Math.sin(st.b); dist = dist || 7;
    return function(x, y, z){
      var x1 = x * ca + z * sa, z1 = -x * sa + z * ca, y1 = y * cb - z1 * sb, z2 = y * sb + z1 * cb, f = dist / (dist - z2);
      return [cx + x1 * s * f, cy - y1 * s * f, z2];
    };
  };
  /* rotation à la souris / au doigt : glisser sur le canevas fait tourner la scène */
  H.orbit = function(c, st, redraw, onTouch){
    var last = null; c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    c.pointer(function(t, p){
      if (t === "down"){ last = p; if (onTouch) onTouch(); }
      else if (t === "drag" && last){ st.a += (p.x - last.x) * 0.012; st.b = Math.max(-1.3, Math.min(1.3, st.b + (p.y - last.y) * 0.012)); last = p; redraw(); }
      else if (t === "up") last = null;
    });
  };
  /* trait 3D entre deux points projetés */
  H.l3 = function(c, a, b, col, w, dash){ SFA.draw.line(c, a[0], a[1], b[0], b[1], col, w, dash); };
  /* petit repère « sens de lecture » : indication discrète en bas du canevas */
  H.hint = function(c, s){ SFA.draw.text(c, s, c.W / 2, c.H - 10, {size: 11.5, color: "#7b8694", weight: 600}); };
  return H;
})();

/* <v8 p6-c01-aimant-boussoles> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : un aimant droit posé sur une feuille, de vraies boussoles, la limaille, puis les lignes de champ */
var H = 604, AL = 5, AE = 0.95, AP = 4.3;
/* champ de l'aimant dans son repère (cm, pôle Nord du côté x > 0, y vers le bas), en mT : deux pôles de 3 points chacun, réglé pour 1 mT à 10 cm du centre sur l'axe */
function brut(x, y){ var bx = 0, by = 0, i, j, dx, dy, r2, k; for (i = -1; i <= 1; i += 2) for (j = -1; j <= 1; j++){ dx = x - i * AP; dy = y - j * 0.6; r2 = dx * dx + dy * dy + 0.05; k = i / (r2 * Math.sqrt(r2)); bx += k * dx; by += k * dy; } return [bx, by]; }
var K1 = 1 / brut(10, 0)[0];
function champ(x, y){ var b = brut(x, y); return [b[0] * K1, b[1] * K1]; }
function dansAimant(x, y){ return Math.abs(x) < AL && Math.abs(y) < AE; }
/* suit la ligne de champ depuis (x, y) ; s = +1 dans le sens du champ, −1 à l'envers ; s'arrête dans l'aimant ou loin du cadre */
function suivre(x, y, s, lim){ var P = [[x, y]], i, b, l, h = 0.14, xm, ym; for (i = 0; i < 1400; i++){ b = champ(x, y); l = Math.hypot(b[0], b[1]) || 1; xm = x + s * b[0] / l * h / 2; ym = y + s * b[1] / l * h / 2; b = champ(xm, ym); l = Math.hypot(b[0], b[1]) || 1; x += s * b[0] / l * h; y += s * b[1] / l * h; P.push([x, y]); if (Math.abs(x) < AL - 0.25 && Math.abs(y) < AE - 0.2) break; if (Math.hypot(x, y) > (lim || 26)) break; } return P; }
function ligne(x, y){ return suivre(x, y, -1).reverse().concat(suivre(x, y, 1).slice(1)); }
var LIG = null, LIM = null, CH = null;
function prepare(){ if (LIG) return; var i, a; LIG = []; [1.9, 3.1, 4.7, 7.0, 10.6].forEach(function(h){ LIG.push(ligne(0, h)); LIG.push(ligne(0, -h)); }); LIG.push(suivre(AL + 0.05, 0, 1)); LIG.push(suivre(-AL - 0.05, 0, -1).reverse()); [[0.5, 1], [0.5, -1]].forEach(function(q){ var p = suivre(AL - 0.1 + 0.15, q[1] * 0.42, 1), m = p.map(function(z){ return [-z[0], z[1]]; }).reverse(); LIG.push(p); LIG.push(m); });
  /* limaille : grains plus nombreux là où le champ est intense ; chaque grain épouse la ligne */
  var g = 7; function rnd(){ g = (g * 16807) % 2147483647; return g / 2147483647; } LIM = []; for (i = 0; i < 9000 && LIM.length < 1250; i++){ var r = 17.5 * Math.sqrt(rnd()), th = rnd() * 6.2832, x = r * Math.cos(th), y = r * Math.sin(th), b = champ(x, y), B = Math.hypot(b[0], b[1]), pr = rnd(); if (Math.abs(x) < AL + 0.1 && Math.abs(y) < AE + 0.1) continue; if (pr > 0.16 + 0.62 * Math.pow(B, 0.42)) continue; var n = 2 + Math.floor(rnd() * 3 + Math.min(3, B * 1.2)), P = [[x, y]], j, h = 0.15; for (j = 0; j < n; j++){ b = champ(x, y); B = Math.hypot(b[0], b[1]); x += b[0] / B * h; y += b[1] / B * h; if (dansAimant(x, y)) break; P.push([x, y]); } if (P.length > 1) LIM.push({P: P, d: rnd(), a: rnd() * 3.14, k: Math.floor(rnd() * 3)}); }
  /* chemin de la grande boussole : du pôle Nord au pôle Sud, au-dessus de l'aimant */
  CH = ligne(0, -5.9).filter(function(p){ return !(Math.abs(p[0]) < AL + 1.5 && Math.abs(p[1]) < AE + 1.5); }); }
SFA.sim({
  id: "p6-c01-aimant-boussoles", ch: "c01", tag: "Classique",
  titre: "Un aimant, des boussoles, des lignes de champ",
  resume: "Promène une boussole autour d'un aimant : son aiguille suit la ligne de champ, du pôle Nord vers le pôle Sud.",
  but: "Glisse la grande boussole autour de l'aimant : l'aiguille s'aligne sur la ligne de champ qui passe par elle. Fais tourner l'aimant en tirant sur son pôle Nord, ajoute la limaille de fer, et lis la valeur du champ.",
  aRetenir: "Une ligne de champ sort du pôle Nord de l'aimant et rentre par son pôle Sud ; l'aiguille d'une boussole s'oriente le long de la ligne. Là où les lignes sont serrées, le champ est plus intense. Le champ diminue très vite avec la distance (en 1/r³, loin de l'aimant).",
  piege: "Les lignes de champ ne sont pas des trajectoires de particules : ce sont des lignes tangentes au champ en chaque point. Et un pôle ne se sépare pas : coupe un aimant en deux, tu obtiens deux aimants complets, chacun avec un Nord et un Sud.",
  build: function(k, S){
    prepare();
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28, tour = 0, T0 = 0, G = {}, drag = null, off = 0;
    var ang = k.slider("Orientation de l'aimant", 0, 355, 5, 0, "°", stop);
    var lines = k.toggle("Lignes de champ", true, stop), grid = k.toggle("Petites boussoles", true, stop), lim = k.toggle("Limaille de fer", false, stop);
    var demo = D.demo(k, function(){ lines.set(true); grid.set(true); lim.set(false); tour = 0; drive(0); }), ro = k.readouts(["Angle de l'aiguille", "Distance au centre", "Champ B"]), nt = D.note(k), A0 = 0, C = [0, -5.9], memo = {};
    function stop(){ demo.stop(); A0 = +ang.value; repousse(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function loc(p){ var a = A0 * Math.PI / 180, x = Math.cos(a), y = -Math.sin(a); return [p[0] * x + p[1] * y, -p[0] * y + p[1] * x]; }
    function glo(p){ var a = A0 * Math.PI / 180, x = Math.cos(a), y = -Math.sin(a); return [p[0] * x - p[1] * y, p[0] * y + p[1] * x]; }
    /* la boussole ne peut pas entrer dans l'aimant ni sortir de la feuille */
    function repousse(){ var q = loc(C), mx = AL + 1.55 - Math.abs(q[0]), my = AE + 1.55 - Math.abs(q[1]); if (mx > 0 && my > 0){ if (mx < my) q[0] += (q[0] < 0 ? -1 : 1) * mx; else q[1] += (q[1] < 0 ? -1 : 1) * my; C = glo(q); } if (G.u){ var lx = G.W / 2 / G.u - 2.1, ly = G.h2 / G.u - 1.8; C = [D.clamp(C[0], -lx, lx), D.clamp(C[1], -ly, ly)]; } }
    function surCh(u){ var n = CH.length - 1, z = D.clamp(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(z)); return [D.lerp(CH[i][0], CH[i + 1][0], z - i), D.lerp(CH[i][1], CH[i + 1][1], z - i)]; }
    /* au deuxième tour, la boussole revient près du pôle Nord sous la question */
    function trajet(t){ return tour && t < 2 ? 1 - D.ease(D.u(t, 0.2, 1.7)) : t < 20 ? D.ease(D.u(t, 3.2, 8.6)) : D.ease(D.u(t, 24, 27.2)); }
    function drive(t){ A0 = va(t, [[19.6, 0], [22.6, 360]]) % 360; ang.set(Math.round(A0 / 5) * 5 % 360); var d = surCh(0), f = surCh(1);
      if (t < 9) C = surCh(trajet(t)); else if (t < 12.1) C = f; else if (t < 13.4){ var w = D.ease(D.u(t, 12.1, 13.3)), R = D.lerp(Math.hypot(f[0], f[1]), 7, w), g0 = Math.atan2(f[1], f[0]), g1 = g0 < 0 ? 0 : 6.2832; C = [(R + 2.4 * Math.sin(Math.PI * w)) * Math.cos(D.lerp(g0, g1, w)), (R + 2.4 * Math.sin(Math.PI * w)) * Math.sin(D.lerp(g0, g1, w))]; } else if (t < 22.8) C = [va(t, [[16.1, 7], [16.9, 9]]), 0]; else if (t < 24){ var v = D.ease(D.u(t, 22.8, 23.9)); C = [D.lerp(9, d[0], v), D.lerp(0, d[1], v)]; } else C = surCh(trajet(t)); }
    var TI = [[0, "Où pointe la boussole ?"],
      [3.2, [["Du pôle "], ["Nord", "#c8372d"], [" vers le pôle "], ["Sud", "#1a5fa8"]], ["l'aiguille reste alignée sur son chemin", "l'aiguille suit son chemin"]],
      [9.2, "La limaille dessine les chemins", ["ce sont les lignes de champ"]],
      [12.1, "Près du pôle : lignes serrées", ["là, le champ est intense"]],
      [16.1, [["2 cm plus loin : "], ["3 fois moins", "#c8372d"]]],
      [19.2, "L'aimant tourne, tout suit"],
      [22.8, "Elle suit la ligne de champ", ["du pôle Nord vers le pôle Sud, partout autour de l'aimant", "du pôle Nord vers le pôle Sud"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ if (!G.u) return; var p = V.pt(q), x = (p.x - G.W / 2) / G.u, y = (p.y - G.cy) / G.u, l = loc([x, y]), surB = Math.hypot(x - C[0], y - C[1]) < 2.1, surA = Math.abs(l[0]) < AL + 0.7 && Math.abs(l[1]) < AE + 0.7, dans = Math.abs(y) < G.h2 / G.u;
      if (type === "move"){ c.cv.style.cursor = surB || surA ? "grab" : dans ? "pointer" : "default"; return; }
      if (type === "down"){ if (!dans) return; stop(); drag = surB ? "b" : surA ? "a" : "b"; if (drag === "a") off = Math.atan2(-y, x) * 180 / Math.PI - A0; }
      if (drag === "b"){ C = [x, y]; repousse(); } if (drag === "a" && type === "drag"){ A0 = ((Math.round((Math.atan2(-y, x) * 180 / Math.PI - off) / 5) * 5) % 360 + 360) % 360; ang.set(A0); repousse(); }
      if (type === "up") drag = null; render(); });
    /* ---- dessins ---- */
    function tete(ctx, W, big, small, al){ var P = typeof big === "string" ? [[big]] : big, s = W < 420 ? 23 : 27; if (!small) s += 3; D.card(ctx, 10, 10, W - 20, 72); while (s > 14 && D.segW(ctx, P, s) > W - 44) s -= 0.5; ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; D.seg(ctx, P, W / 2, small ? 36 : 46, s, "center", 900); if (small) D.fit(ctx, small, W / 2, 63, W - 40, {s: W < 420 ? 14.5 : 16, w: 700, c: D.MUT}); ctx.restore(); }
    function aiguille(ctx, L, e){ [["#d6402f", "#a92a1d", 1], ["#3b6fc4", "#264f96", -1]].forEach(function(q){ ctx.fillStyle = q[0]; ctx.beginPath(); ctx.moveTo(q[2] * L, 0); ctx.lineTo(0, -e); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = q[1]; ctx.beginPath(); ctx.moveTo(q[2] * L, 0); ctx.lineTo(0, e); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); }); }
    function petite(ctx, x, y, r, a){ D.disc(ctx, x + 0.8, y + 1.8, r + 0.6, "rgba(15,27,45,.16)"); D.disc(ctx, x, y, r, "#ffffff"); ctx.strokeStyle = "#aeb9c9"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.save(); ctx.translate(x, y); ctx.rotate(a); aiguille(ctx, r * 0.84, r * 0.25); ctx.restore(); D.disc(ctx, x, y, r * 0.12 + 0.6, "#ffffff"); }
    function grande(ctx, x, y, r, a){ var i, g; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.38)"; ctx.shadowBlur = r * 0.35; ctx.shadowOffsetY = r * 0.16; D.disc(ctx, x, y, r, "#b98a3c"); ctx.restore(); ctx.fillStyle = D.lin(ctx, x - r, y - r, x + r, y + r, [[0, "#f6dca4"], [0.45, "#c99745"], [1, "#8a6220"]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); D.disc(ctx, x, y, r * 0.86, "#8a6220"); D.disc(ctx, x, y + r * 0.02, r * 0.83, "#fbfaf5");
      ctx.strokeStyle = "#5a6473"; for (i = 0; i < 24; i++){ g = i * Math.PI / 12; ctx.lineWidth = i % 6 ? 0.9 : 1.8; var r0 = r * (i % 6 ? 0.74 : 0.68); ctx.beginPath(); ctx.moveTo(x + Math.cos(g) * r0, y + Math.sin(g) * r0); ctx.lineTo(x + Math.cos(g) * r * 0.8, y + Math.sin(g) * r * 0.8); ctx.stroke(); }
      ctx.save(); ctx.translate(x + 1.4, y + 2.6); ctx.rotate(a); ctx.globalAlpha *= 0.18; ctx.fillStyle = "#0f1b2d"; ctx.beginPath(); ctx.moveTo(r * 0.72, 0); ctx.lineTo(0, -r * 0.16); ctx.lineTo(-r * 0.72, 0); ctx.lineTo(0, r * 0.16); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.rotate(a); aiguille(ctx, r * 0.74, r * 0.16); ctx.restore(); D.disc(ctx, x, y, r * 0.09, "#c99745"); D.disc(ctx, x - r * 0.02, y - r * 0.03, r * 0.045, "#fff4d8");
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * 0.83, 0, 6.2832); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,.30)"; ctx.beginPath(); ctx.ellipse(x - r * 0.34, y - r * 0.5, r * 0.62, r * 0.28, -0.6, 0, 6.2832); ctx.fill(); ctx.restore(); }
    function aimant(ctx, x, y, u, a, lev){ var e = u * 0.55, i, L = AL * u, l = AE * u; function bar(dx, dy, fn){ ctx.save(); ctx.translate(x + dx, y + dy); ctx.rotate(-a); fn(); ctx.restore(); }
      ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (0.42 - 0.2 * lev) + ")"; ctx.shadowBlur = 12 + 20 * lev; ctx.shadowOffsetX = 2 + 10 * lev; ctx.shadowOffsetY = 7 + 26 * lev; bar(0, 0, function(){ D.rr(ctx, -L, -l, 2 * L, 2 * l, 4); ctx.fillStyle = "#55606f"; ctx.fill(); }); ctx.restore();
      u *= 1 + 0.05 * lev; L = AL * u; l = AE * u; for (i = e; i > 0.4; i -= 0.9) bar(0, i, function(){ D.rr(ctx, -L, -l, 2 * L, 2 * l, 4); ctx.save(); ctx.clip(); ctx.fillStyle = "#1d4079"; ctx.fillRect(-L, -l, L, 2 * l); ctx.fillStyle = "#8f2117"; ctx.fillRect(0, -l, L, 2 * l); ctx.restore(); });
      bar(0, 0, function(){ D.rr(ctx, -L, -l, 2 * L, 2 * l, 4); ctx.save(); ctx.clip(); var ca = Math.cos(a); [[-L, "#3b76d0"], [0, "#dd4534"]].forEach(function(q){ ctx.fillStyle = D.lin(ctx, 0, -l, 0, l, [[0, D.shade(q[1], 0.08 + 0.24 * ca)], [0.5, D.shade(q[1], 0.04)], [1, D.shade(q[1], 0.08 - 0.20 * ca)]]); ctx.fillRect(q[0], -l, L, 2 * l); }); ctx.restore(); D.rr(ctx, -L + 1, -l + 1, 2 * L - 2, 2 * l - 2, 3.5); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.2; ctx.stroke(); });
      D.T(ctx, "S", x - Math.cos(a) * L * 0.6, y + Math.sin(a) * L * 0.6, {s: u * 1.35, w: 900, c: "#ffffff"}); D.T(ctx, "N", x + Math.cos(a) * L * 0.6, y - Math.sin(a) * L * 0.6, {s: u * 1.35, w: 900, c: "#ffffff"}); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), u = Math.min((W - 26) / 21.2, 24), y0 = 92, y1 = H - 92, cy = (y0 + y1) / 2, cx = W / 2, a = A0 * Math.PI / 180, i; G = {W: W, u: u, cy: cy, h2: (y1 - y0) / 2};
      if (!on) repousse(); var q = loc(C), b = champ(q[0], q[1]), lev = on ? (tour ? D.ease(D.u(t, 0, 0.35)) : 1) * (1 - D.ease(D.u(t, tour ? 0.9 : 0.35, tour ? 1.6 : 1.05))) : 0, nord = on && tour ? D.ease(D.u(t, 0, 0.35)) : 1, sor = on && tour ? 1 - D.u(t, 0, 0.35) : 0, B = Math.hypot(b[0], b[1]) * (1 - lev), d = Math.hypot(C[0], C[1]), ab = Math.atan2(b[1], b[0]) - a, bt = D.fx(B, B < 0.995 ? 2 : 1);
      if (on) tete(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else tete(ctx, W, [["Ici, le champ vaut "], [bt + " mT", "#c8372d"]], ["à " + D.nz(d, 1) + " cm du centre ; l'aiguille suit la ligne", "à " + D.nz(d, 1) + " cm du centre"]);
      D.card(ctx, 10, y0, W - 20, y1 - y0, 12); ctx.save(); D.rr(ctx, 10, y0, W - 20, y1 - y0, 12); ctx.clip();
      var aG = on ? Math.max(1 - D.u(t, 9.2, 9.9), D.u(t, 19.2, 19.7)) : grid.value ? 1 : 0, aM = on ? D.u(t, 9.3, 9.5) * (1 - D.u(t, 19.2, 19.7)) : lim.value ? 1 : 0, pL = on && !(sor > 0) ? D.ease(D.u(t, 10.6, 12)) : 1, aL = on ? (t > 10.5 ? 1 : sor) : lines.value ? 1 : 0;
      function P(p){ var g = glo(p); return [cx + g[0] * u, cy + g[1] * u]; }
      /* limaille : tombe puis s'aligne */
      if (aM > 0) D.raw(ctx, function(){ var kx; for (kx = 0; kx < 3; kx++){ ctx.save(); ctx.translate(cx, cy); ctx.rotate(-a); ctx.scale(u, u); ctx.globalAlpha *= aM * [0.42, 0.6, 0.78][kx]; ctx.strokeStyle = dk ? "#7485a0" : "#8c98a8"; ctx.lineWidth = [1.1, 1.3, 1.5][kx] / u; ctx.lineCap = "round"; ctx.beginPath(); LIM.forEach(function(g){ if (g.k !== kx) return; var z = on ? D.u(t, 9.3 + g.d * 1.1, 9.75 + g.d * 1.1) : 1; if (z <= 0) return; var p = g.P; if (z >= 1){ ctx.moveTo(p[0][0], p[0][1]); for (var j = 1; j < p.length; j++) ctx.lineTo(p[j][0], p[j][1]); return; } var m = p[p.length >> 1], al = Math.atan2(p[p.length - 1][1] - p[0][1], p[p.length - 1][0] - p[0][0]) + g.a * (1 - z), y = m[1] - 3.2 * (1 - z) * (1 - z), l = 0.28; ctx.moveTo(m[0] - Math.cos(al) * l, y - Math.sin(al) * l); ctx.lineTo(m[0] + Math.cos(al) * l, y + Math.sin(al) * l); }); ctx.stroke(); ctx.restore(); } });
      /* lignes de champ, tracées du Nord vers le Sud */
      ctx.save(); ctx.globalAlpha *= aL; if (aL > 0) LIG.forEach(function(L){ var n = Math.max(2, Math.round(L.length * pL)), z = L.slice(0, n).map(P); D.line(ctx, z, "rgba(26,95,168,.62)", 1.9); [0.5].forEach(function(f){ var m = Math.round((L.length - 1) * f); if (L.length < 260 && Math.hypot(L[L.length - 1][0], L[L.length - 1][1]) > 20) m = Math.min(L.length - 2, 24); if (Math.hypot(L[0][0], L[0][1]) > 20) m = Math.max(1, L.length - 24); if (m < n - 1 && m > 0) D.arrow(ctx, z[Math.max(0, m - 3)][0], z[Math.max(0, m - 3)][1], z[Math.min(n - 1, m + 3)][0], z[Math.min(n - 1, m + 3)][1], "#1a5fa8", 2.2, 12); }); }); ctx.restore();
      var X = cx + C[0] * u, Y = cy + C[1] * u, Rb = u * 1.5, tr = null;
      D.raw(ctx, function(){ aimant(ctx, cx, cy, u, a, lev);
        /* petites boussoles */
        if (aG > 0){ var p0 = u * 2.7, r = p0 * 0.35, nx = Math.round((W / 2 - 18 - r) / p0), ny = Math.round((G.h2 - 9 - r) / p0), px = (W / 2 - 18 - r) / nx, py = (G.h2 - 9 - r) / ny, ix, iy; ctx.save(); ctx.globalAlpha *= aG; for (ix = -nx; ix <= nx; ix++) for (iy = -ny; iy <= ny; iy++){ var gx = ix * px, gy = iy * py, l = loc([gx / u, gy / u]), ex = Math.max(Math.abs(l[0]) - AL, 0), ey = Math.max(Math.abs(l[1]) - AE, 0); if (Math.hypot(ex, ey) < 1.05 || Math.hypot(cx + gx - X, cy + gy - Y) < Rb + r + 3) continue; var w = champ(l[0], l[1]), al = Math.atan2(w[1], w[0]) - a;
          if (on && t < 4){ var td = t - (tour ? 1.3 : 0.75) - Math.hypot(gx, gy) / u * 0.035, df = Math.atan2(Math.sin(-Math.PI / 2 - al), Math.cos(-Math.PI / 2 - al)); al += td < 0 ? df * nord : df * Math.exp(-2.1 * td) * Math.cos(7.5 * td); } else al += 0.02 * Math.sin(T0 * 3 + ix * 1.7 + iy * 2.3); petite(ctx, cx + gx, cy + gy, r, al); } ctx.restore(); }
        var ag = ab; if (on && t < 4){ var t2 = t - (tour ? 1.55 : 1), d2 = Math.atan2(Math.sin(-Math.PI / 2 - ab), Math.cos(-Math.PI / 2 - ab)); ag += t2 < 0 ? d2 * nord : d2 * Math.exp(-1.9 * t2) * Math.cos(6.5 * t2); } else ag += 0.012 * Math.sin(T0 * 4); G.ag = ag; });
      /* ligne qui passe par la grande boussole */
      if (on){ var f = trajet(t), ch = t > 3.2 && t < 9.9 || t > 24 || sor > 0; if (ch){ tr = CH.slice(0, Math.max(2, Math.ceil(f * (CH.length - 1)) + 1)); tr[tr.length - 1] = surCh(f); } ctx.save(); ctx.globalAlpha *= sor > 0 ? sor : t < 20 ? 1 - D.u(t, 9.2, 9.9) : 1; if (tr) D.line(ctx, tr.map(P), "#1a5fa8", 4); ctx.restore(); }
      else { var key = q[0].toFixed(3) + "/" + q[1].toFixed(3); if (memo.k !== key){ memo.k = key; memo.L = ligne(q[0], q[1]).filter(function(p){ return !dansAimant(p[0], p[1]); }); } D.line(ctx, memo.L.map(P), "#1a5fa8", 3.6); }
      /* distance au centre */
      var aD = on ? D.u(t, 13.3, 13.7) * (1 - D.u(t, 19.2, 19.5)) : drag === "b" ? 1 : 0; if (aD > 0 && d > 2){ ctx.save(); ctx.globalAlpha *= aD; var ux = C[0] / d, uy = C[1] / d, e0 = AE * u + 20, hz = on, xa = cx, ya = hz ? cy + e0 : cy, xb = hz ? X : X - ux * Rb, yb = hz ? cy + e0 : Y - uy * Rb; if (hz){ D.line(ctx, [[cx, cy], [cx, ya + 5]], "#0f7a5c", 1.3, [3, 3]); D.line(ctx, [[X, cy + Rb], [X, ya + 5]], "#0f7a5c", 1.3, [3, 3]); } D.line(ctx, [[xa, ya], [xb, yb]], "#0f7a5c", 2); if (hz){ D.arrow(ctx, xa + 20, ya, xa, ya, "#0f7a5c", 2, 9); D.arrow(ctx, xb - 20, yb, xb, yb, "#0f7a5c", 2, 9); D.tag(ctx, D.nz(d, 1) + " cm", (xa + xb) / 2, ya, {s: 14.5, c: "#0f7a5c"}); } ctx.restore(); }
      D.raw(ctx, function(){ grande(ctx, X, Y, Rb, G.ag); });
      if (!on){ D.appel(ctx, X, Y, Rb + 2, "#1a5fa8", T0); var pn = P([AL + 0.35, 0]); if (!S.studio || !dk) D.appel(ctx, pn[0], pn[1], 8, "#c8372d", T0 + 0.5); D.dot(ctx, pn[0], pn[1], "#c8372d", 7); }
      ctx.restore();
      /* jauge */
      D.card(ctx, 10, H - 82, W - 20, 72, 12); var gl = 26, gr = W - 26, gy0 = H - 47, mx = 8, X1 = function(v){ return D.lerp(gl, gr, D.clamp(v / mx, 0, 1)); };
      D.T(ctx, "champ à la grande boussole", gl, H - 64, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, bt + " mT", gr, H - 64, {s: 17, w: 900, c: "#c8372d", a: "right"});
      D.raw(ctx, function(){ D.rr(ctx, gl, gy0, gr - gl, 11, 5.5); ctx.fillStyle = dk ? "#26364f" : "#e3e8ef"; ctx.fill(); D.rr(ctx, gl, gy0, Math.max(11, X1(B) - gl), 11, 5.5); ctx.fillStyle = D.lin(ctx, gl, 0, gr, 0, [[0, "#f2a65a"], [1, "#c8372d"]]); ctx.fill(); });
      for (i = 0; i <= 8; i += 2) D.T(ctx, i === 8 ? "8 mT" : D.fx(i, 0), D.clamp(X1(i), gl, gr), H - 24, {s: 12.5, w: 700, c: D.MUT, a: i === 0 ? "left" : i === 8 ? "right" : "center"});
      V.end();
      var dg = ((-ab * 180 / Math.PI) % 360 + 360) % 360; ro.set(0, D.fx(Math.round(dg) % 360, 0) + " °"); ro.set(1, D.nz(d, 1) + " cm"); ro.set(2, bt + " mT");
      nt("Valeurs d'exemple : aimant droit de 10 cm, 1 mT à 10 cm du centre, sur l'axe. Le champ de la Terre (environ 0,05 mT) est négligé. Angle compté depuis la droite, dans le sens inverse des aiguilles d'une montre."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour = 1; } drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c01-aimant-boussoles> */

/* <v8 p6-c01-fil-boussoles> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un fil vertical traverse un plateau, six boussoles l'entourent ; le courant les dévie (expérience d'Œrsted) */
var Q = D.Q, H = 620, BH = 19, ZP = 0.16, RC = 0.24, ZT = 0.87, RT = 1.27, GH = 0.24, VU = -0.2618;   /* VU : vue de départ tournée de 15°, le fil passe entre deux boussoles */
SFA.sim({
  id: "p6-c01-fil-boussoles", ch: "c01", tag: "Fil",
  titre: "Champ d'un fil et boussoles : l'effet d'Œrsted",
  resume: "Un courant dans un fil dévie les boussoles : calcule B = 2·10⁻⁷·I/r et compare au champ terrestre.",
  but: "Un fil vertical traverse un plateau couvert de boussoles. Change l'intensité, éloigne une boussole en la glissant, ou touche le générateur pour inverser le courant. Glisse dans le vide pour tourner la maquette.",
  aRetenir: "Un fil rectiligne crée des lignes de champ circulaires autour de lui : B = μ₀·I/(2π·r) = 2·10⁻⁷·I/r (SI). Le champ double si I double, il est divisé par 2 si r double. Le sens se trouve avec la règle de la main droite : pouce dans le sens du courant, doigts qui s'enroulent dans le sens du champ.",
  piege: "Le champ du fil n'est pas dirigé vers le fil ni le long du fil : il est tangent à des cercles. Et si le champ du fil est plus faible que celui de la Terre (partie horizontale : 19 µT dans ce modèle, environ 20 µT dans le nord de la France), la boussole ne bascule pas : elle dévie seulement.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.4, tour = 0, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c);
    var I = k.slider("Intensité I", 0, 20, 0.5, 10, "A", stop), r = k.slider("Distance r au fil", 3, 10, 0.5, 5, "cm", stop);
    var sens = k.seg("Sens du courant dans le fil", [["out", "⊙ vers le haut"], ["in", "⊗ vers le bas"]], "out", stop), terre = k.toggle("Tenir compte du champ terrestre (≈ 19 µT vers le nord)", true, stop);
    var demo = D.demo(k, function(){ terre.set(true); orb.remet(); tour = 0; nord(); drive(0); }), ro = k.readouts(["B du fil", "Déviation de la boussole nord", "B du fil ÷ B terrestre horizontal"]), nt = D.note(k), cur = 10, dist = 5, N = [], ph = 0;
    function nord(){ for (var j = 0; j < 6; j++) N[j] = [-Math.PI / 2 + 0.55, 0]; } nord();
    function stop(){ demo.stop(); lire(); } function lire(){ cur = (sens.value === "out" ? 1 : -1) * I.value; dist = +r.value; }
    function va(t, L){ var i, q = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) q = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return q; }
    /* au deuxième tour, le courant se coupe et les boussoles reviennent à 5 cm sous la question */
    function drive(t){ var q = tour && t < 2; cur = q && t < 1 ? -20 * (1 - D.u(t, 0.1, 0.4)) : t < 18.1 ? va(t, [[2.9, 0], [3.2, 10], [10.8, 10], [11.6, 20]]) : -20; dist = q ? va(t, [[0.3, 10], [1.6, 5]]) : va(t, [[14.2, 5], [15.4, 10]]); I.set(Math.round(Math.abs(cur) * 2) / 2); r.set(Math.round(dist * 2) / 2); sens.set(cur < 0 ? "in" : "out"); }
    var QU = ["Un courant dévie-t-il", "une boussole ?"], TI = [[0, ""],
      [3.2, [["Oui : "], ["elle tourne de 65°", "#c8372d"]]],
      [7.2, "Autour du fil : des cercles", ["ce sont les lignes de champ"]],
      [10.8, [["Courant × 2 : "], ["champ × 2", "#c8372d"]]],
      [14.2, [["Distance × 2 : "], ["champ ÷ 2", "#1a5fa8"]]],
      [18.1, "Courant inversé : champ inversé", ["les aiguilles pointent de l'autre côté"]],
      [22.6, "Un courant crée un champ", ["en cercles autour du fil, plus faible au loin", "en cercles autour du fil"]]];
    /* la question : en grand, sur une ligne si elle tient, sinon sur deux */
    function quest(ctx, W, al){ var dk = D.dk(ctx), u = QU.join(" "), s = W < 420 ? 27 : 30, P = [u]; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = dk ? "#ffffff" : "#10305c"; ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; if (ctx.measureText(u).width > W - 32) P = QU; P.forEach(function(q, i){ ctx.fillText(q, W / 2, P.length > 1 ? 30 + 33 * i : 42); }); ctx.restore(); }); }
    function BW(i, rr){ return 20 * i / rr; }   /* µT, i en A, r en cm */
    /* boussoles : angle dans le plan du plateau (a vers la droite, b vers toi), nord = −b ; 6 boussoles, 3 quand r est petit */
    function place(j){ var g = -Math.PI / 2 + j * Math.PI / 3; return [dist / 10 * Math.cos(g), dist / 10 * Math.sin(g)]; }
    function vis(j){ return dist >= 4.95 || j % 2 === 0; }
    function total(j){ var g = -Math.PI / 2 + j * Math.PI / 3, b = BW(cur, dist); return [Math.sin(g) * b, -Math.cos(g) * b - (demo.on || terre.value ? BH : 0)]; }
    function bouge(dt){ var n = Math.max(1, Math.ceil(dt / 0.01)), h = dt / n, i, j; for (j = 0; j < 6; j++){ var f = total(j), B = Math.hypot(f[0], f[1]), cible = Math.atan2(f[1], f[0]), w2 = B < 0.01 ? 0 : D.clamp(B * 1.5, 30, 130); for (i = 0; i < n; i++){ N[j][1] += (-w2 * Math.sin(N[j][0] - cible) - 5.2 * N[j][1]) * h; N[j][0] += N[j][1] * h; } if (Math.abs(N[j][1]) < 0.01 && Math.abs(Math.sin(N[j][0] - cible)) < 0.01 && Math.cos(N[j][0] - cible) < 0) N[j][1] = 1; } }
    /* ---- gestes ---- */
    function pres(p){ if (!G.Y) return -1; var b = -1, m = 24; for (var j = 0; j < 6; j++) if (vis(j)){ var q = place(j), s = G.Y.I(q[0], q[1], ZP + 0.05), d = Math.hypot(p.x - s[0], p.y - s[1]); if (d < m){ m = d; b = j; } } return b; }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, j = pres(p), g = D.inBox(G.gen, p, 4), h = A && D.inBox([A.L - 8, A.T - 10, A.R + 8, A.B + 14], p); if (orb.geste(type, p, j >= 0 || g || drag || p.y > 430)) return;
      if (type === "move"){ c.cv.style.cursor = j >= 0 || h ? "grab" : g ? "pointer" : p.y < 430 ? "grab" : "default"; return; }
      if (type === "down"){ if (g && j < 0){ stop(); sens.set(sens.value === "out" ? "in" : "out"); lire(); } else if (j >= 0 || h){ stop(); drag = h ? "g" : "b"; } }
      if (drag && type !== "up"){ var d = drag === "g" ? A.ix(p.x) : (function(){ var z = G.Y.inv(p.x, p.y, ZP + 0.05); return Math.hypot(z[0], z[1]) * 10; })(); r.set(D.clamp(Math.round(d * 2) / 2, 3, 10)); lire(); } if (type === "up") drag = false; });
    /* ---- dessins ---- */
    /* socle rond et sa tablette pour le générateur ; plateau rond coupé au bord du cercle de 10 cm */
    function decor(x, Y, n){ var gr = n ? "#5a6f90" : "#8793a5", bo = n ? "#6d5d49" : "#e9cda6", tr = n ? "#264a78" : "#3f79b8", tab = function(z){ return [[-0.58, 1.0, z], [0.30, 1.0, z], [0.30, 1.83, z], [-0.58, 1.83, z]]; };
      x.save(); x.filter = "blur(" + Math.max(5, Y.S * 0.10).toFixed(1) + "px)"; Y.disque(x, 0.10, 0.10, -0.36, 1.36, n ? "#000814" : "#1c426e", 0.45); Y.poly(x, tab(-0.34), n ? "#000814" : "#1c426e", 0.4); x.restore();
      Y.boite(x, -0.58, 1.0, -0.14, 0.88, 0.83, 0.14, [bo, D.shade(tr, -0.22), tr]); Y.cyl(x, 0, 0, -0.14, 1.34, 0.14, tr, {haut: bo}); Y.poly(x, tab(0), bo);
      Y.disque(x, 0.05, 0.06, 0.002, 1.26, n ? "#000814" : "#5b3f1d", 0.30); [0, 45, 90, 135].forEach(function(g){ var w = (g + 10) * Math.PI / 180; Y.cyl(x, 1.13 * Math.cos(w), 1.13 * Math.sin(w), 0, 0.05, ZP - 0.05, gr); });
      /* générateur */
      Y.poly(x, [[-0.45, 1.38, 0.002], [0.26, 1.38, 0.002], [0.26, 1.79, 0.002], [-0.45, 1.79, 0.002]], n ? "#000814" : "#3b2a17", 0.25); Y.boite(x, -0.48, 1.33, 0, 0.66, 0.40, GH, n ? ["#3d5880", "#25395a", "#31496d"] : ["#f3f6fa", "#3a4e6b", "#2b3c56"]); Y.poly(x, [[-0.42, 1.731, 0.05], [-0.06, 1.731, 0.05], [-0.06, 1.731, 0.19], [-0.42, 1.731, 0.19]], n ? "#0c1830" : "#101c2c"); [0, 1, 2].forEach(function(i){ var u = -0.38 + i * 0.11; Y.poly(x, [[u, 1.732, 0.075], [u + 0.05, 1.732, 0.075], [u + 0.05, 1.732, 0.165], [u, 1.732, 0.165]], "#5fe3a1"); }); Y.plan(x, [0.06, 1.732, 0.12], [1, 0, 0], [0, 0, -1], function(z){ z.fillStyle = "#c9d3e0"; z.beginPath(); z.arc(0, 0, 0.055, 0, 6.2832); z.fill(); z.fillStyle = "#33455e"; z.fillRect(-0.008, -0.05, 0.016, 0.05); }); }
    function plateau(x, Y, n){ Y.cyl(x, 0, 0, ZP - 0.05, RT, 0.05, n ? "#3a5178" : "#c7d3e1", {haut: n ? "#2a3d5c" : "#fdfefe"}); Y.plan(x, [0, 0, ZP], [1, 0, 0], [0, 1, 0], function(z){ var i, l = n ? "rgba(170,195,235,.16)" : "rgba(40,80,130,.12)"; z.save(); z.beginPath(); z.arc(0, 0, RT - 0.02, 0, 6.2832); z.clip(); z.strokeStyle = l; z.lineWidth = 0.006; z.beginPath(); for (i = -12; i <= 12; i += 1){ z.moveTo(i / 10, -1.3); z.lineTo(i / 10, 1.3); z.moveTo(-1.3, i / 10); z.lineTo(1.3, i / 10); } z.stroke(); z.restore();
        z.strokeStyle = n ? "rgba(170,195,235,.34)" : "rgba(40,80,130,.26)"; z.lineWidth = 0.011; [0.5, 1].forEach(function(R){ z.beginPath(); z.arc(0, 0, R, 0, 6.2832); z.stroke(); });
        /* nord */ var k1 = n ? "#dbe7fb" : "#33455e"; z.fillStyle = z.strokeStyle = k1; z.lineWidth = 0.022; z.beginPath(); z.moveTo(0.5, -0.87); z.lineTo(0.5, -1.06); z.stroke(); z.beginPath(); z.moveTo(0.5, -1.17); z.lineTo(0.565, -1.03); z.lineTo(0.435, -1.03); z.closePath(); z.fill(); z.font = "800 20px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.save(); z.translate(0.4375, -0.758); z.scale(0.0068, 0.0068); z.fillText("nord", 0, 0); z.restore(); }); }
    function fleche(z, x, y, a, s){ z.beginPath(); z.moveTo(x + Math.cos(a) * s, y + Math.sin(a) * s); z.lineTo(x - Math.cos(a) * s * 0.7 - Math.sin(a) * s * 0.7, y - Math.sin(a) * s * 0.7 + Math.cos(a) * s * 0.7); z.lineTo(x - Math.cos(a) * s * 0.7 + Math.sin(a) * s * 0.7, y - Math.sin(a) * s * 0.7 - Math.cos(a) * s * 0.7); z.closePath(); z.fill(); }
    function boussole(x, Y, a, b, th, n){ Y.ombre(x, a, b, RC * 1.02, 0); Y.cyl(x, a, b, ZP, RC, 0.055, n ? "#a87f38" : "#c99745", {haut: n ? "#d6ab5e" : "#e7bf72"}); Y.plan(x, [a, b, ZP + 0.056], [1, 0, 0], [0, 1, 0], function(z){ z.fillStyle = "#ffffff"; z.beginPath(); z.arc(0, 0, RC * 0.90, 0, 6.2832); z.fill(); z.strokeStyle = "#9aa6b6"; z.lineWidth = 0.008; for (var i = 0; i < 8; i++){ var g = i * Math.PI / 4; z.beginPath(); z.moveTo(Math.cos(g) * RC * 0.77, Math.sin(g) * RC * 0.77); z.lineTo(Math.cos(g) * RC * 0.88, Math.sin(g) * RC * 0.88); z.stroke(); } z.rotate(th); var L = RC * 0.87, e = RC * 0.25; [["#e04432", "#a92a1d", 1], ["#4478cf", "#264f96", -1]].forEach(function(q){ z.fillStyle = q[0]; z.beginPath(); z.moveTo(q[2] * L, 0); z.lineTo(0, -e); z.lineTo(0, 0); z.fill(); z.fillStyle = q[1]; z.beginPath(); z.moveTo(q[2] * L, 0); z.lineTo(0, e); z.lineTo(0, 0); z.fill(); }); z.fillStyle = "#33455e"; z.beginPath(); z.arc(0, 0, RC * 0.09, 0, 6.2832); z.fill(); }); }
    /* chevrons dorés : sens conventionnel du courant, le long d'un chemin de points de l'écran */
    function chemin(x, L, s0, dir, al){ var tot = [0], i, m = 1; for (i = 1; i < L.length; i++) tot.push(tot[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); var lg = tot[tot.length - 1], pas = 25, d = ((s0 % pas) + pas) % pas; for (; d < lg; d += pas){ while (m < tot.length - 1 && tot[m] < d) m++; while (m > 1 && tot[m - 1] > d) m--; var f = (d - tot[m - 1]) / Math.max(1e-6, tot[m] - tot[m - 1]), px = D.lerp(L[m - 1][0], L[m][0], f), py = D.lerp(L[m - 1][1], L[m][1], f), a = Math.atan2(L[m][1] - L[m - 1][1], L[m][0] - L[m - 1][0]) + (dir < 0 ? Math.PI : 0); x.save(); x.globalAlpha *= al; x.translate(px, py); x.rotate(a); x.fillStyle = "#ffd21f"; x.strokeStyle = "#7a4a08"; x.lineWidth = 1; x.beginPath(); x.moveTo(6, 0); x.lineTo(-4, -5); x.lineTo(-1.5, 0); x.lineTo(-4, 5); x.closePath(); x.fill(); x.stroke(); x.restore(); } }
    function cable(x, L, col, w){ D.line(x, L, D.shade(col, -0.2), w); D.line(x, L.map(function(p){ return [p[0] - w * 0.14, p[1] - w * 0.14]; }), D.shade(col, 0.3), w * 0.35); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), i = Math.abs(cur), b = BW(i, dist), tr = on || terre.value, dev = Math.atan(b / BH) * 180 / Math.PI, al = i < 0.01 ? 0 : 1;
      Q.fond(ctx, c.W, c.H); var bt = D.nz(b, b < 9.95 ? 1 : 0);
      if (on && t < 3.2) quest(ctx, W, D.u(t, 0, 0.3)); else if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, i < 0.01 ? "Pas de courant, pas de champ" : [["Champ du fil" + (Math.abs(b - Math.round(b * 10) / 10) < 1e-6 ? " = " : " ≈ ")], [D.nz(b, 1) + " µT", "#c8372d"]], i < 0.01 ? [tr ? "les aiguilles montrent le nord" : "les aiguilles ne sont plus guidées"] : tr ? ["à " + D.nz(dist, 1) + " cm du fil, l'aiguille dévie de " + D.fx(dev, 0) + "°", "l'aiguille dévie de " + D.fx(dev, 0) + "°"] : ["sans la Terre, les aiguilles suivent les cercles", "les aiguilles suivent les cercles"]);
      var SS = Math.min((W - 14) / 3.36, 130), CX = W * 0.5, CY = 92 + (336 - 2.59 * SS) / 2 + 1.33 * SS, ORB = {a: orb.a + VU, e: orb.e}, PT = [[-0.48, 1.33, GH], [0.18, 1.33, GH], [-0.58, 1.83, -0.14], [0.30, 1.83, -0.14], [-1.22, 0, ZT + 0.03]]; for (var w0 = 0; w0 < 24; w0++) PT.push([1.34 * Math.cos(w0 * 0.2618), 1.34 * Math.sin(w0 * 0.2618), -0.14]);
      var Y = Q.cadre(SS, CX, CY, dk, ORB, PT, W, 92, 428), P = Y.I, lw = Math.max(3.2, 0.046 * Y.S); G.Y = Y;
      var A1 = [-0.33, 1.50, GH], A2 = [0.03, 1.50, GH], haut = on ? t < 18.1 && !(tour && t < 0.5) : sens.value === "out", gg = dk ? "#5a6f90" : "#8793a5";
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ decor(x, Y, dk); }); var cu = dk ? "#d08a3a" : "#d9822b", gz = dk ? "#7f93b3" : "#4a5a70";
        /* fil du bas : borne 2 → sous le plateau ; fil du haut : potence → borne 1 */
        /* du pied de la potence au générateur, en longeant le plateau ; puis du générateur au fil, sous le plateau */
        var bas = [], ret = [], mat = [P(-1.22, 0.05, ZT), P(-1.22, 0.05, ZP)], s; for (s = 0; s <= 12; s++){ var gr = (180 - 60 * s / 12) * Math.PI / 180; ret.push(P(1.315 * Math.cos(gr), 1.315 * Math.sin(gr), 0.03)); } for (s = 1; s <= 10; s++){ var u = s / 10; ret.push(P(D.lerp(-0.6575, A1[0], u), D.lerp(1.139, A1[1], u), D.lerp(0.03, GH + 0.07, u) + 0.72 * u * (1 - u))); bas.push(P(D.lerp(0.36, A2[0], u), D.lerp(1.24, A2[1], u), D.lerp(0.02, GH + 0.07, u) + 0.50 * u * (1 - u))); } bas.unshift(P(0.36, 1.24, 0.02));
        cable(ctx, ret, gz, lw * 0.8); [[A1, haut ? -1 : 1], [A2, haut ? 1 : -1]].forEach(function(q){ Y.cyl(ctx, q[0][0], q[0][1], q[0][2], 0.05, 0.07, q[1] > 0 ? "#d6402f" : "#2f6bd0"); });
        ph += 0; if (al) chemin(ctx, ret, ph, haut ? 1 : -1, 1);
        plateau(ctx, Y, dk); cable(ctx, bas, gz, lw * 0.8);
        /* lignes de champ : cercles centrés sur le fil */
        var sor = on && tour ? 1 - D.u(t, 0, 0.35) : 0, aC = (on ? Math.max(sor, D.u(t, 7.2, 8.2)) : 1) * (i > 0.01 ? 1 : 0); if (aC > 0) Y.plan(ctx, [0, 0, ZP + 0.002], [1, 0, 0], [0, 1, 0], function(z){ [2.5, 5, 7.5, 10].concat([dist]).forEach(function(R, q){ var fort = q === 4, e = D.clamp(BW(i, R) / 60, 0.14, 1); z.save(); z.globalAlpha *= aC * (fort ? 1 : 0.22 + 0.5 * e); z.strokeStyle = z.fillStyle = dk ? "#7db2ff" : "#1f5fbf"; z.lineWidth = fort ? 0.026 : 0.012; z.beginPath(); var R1 = R / 10, a0 = on && !(sor > 0) ? 6.2832 * D.ease(D.u(t, 7.2, 8.6)) : 6.2832; z.arc(0, 0, R1, -Math.PI / 2, -Math.PI / 2 - (haut ? 1 : -1) * Math.min(a0, 6.2831), haut); z.stroke(); if (a0 > 6) for (var w = 0; w < 4; w++){ var g = -Math.PI / 2 + Math.PI / 8 + w * Math.PI / 2; fleche(z, R1 * Math.cos(g), R1 * Math.sin(g), g + (haut ? -1 : 1) * Math.PI / 2, fort ? 0.07 : 0.045); } z.restore(); }); });
        /* boussoles et fil, du fond vers l'avant */
        var L = [[0, 0, function(){ Y.cyl(ctx, 0, 0, ZP, 0.055, 0.02, "#6a7687"); if (al) D.line(ctx, [P(0, 0, ZP), P(0, 0, ZT)], "rgba(255,170,40," + (0.10 + 0.016 * i) + ")", lw * 2.6); cable(ctx, [P(0, 0, ZP + 0.02), P(0, 0, ZT)], cu, lw); if (al) chemin(ctx, [P(0, 0, ZP + 0.04), P(0, 0, ZT - 0.03)], ph, haut ? 1 : -1, 1); }], [-1.22, 0, function(){ Y.cyl(ctx, -1.22, 0, ZP, 0.07, 0.03, gg); Y.tige(ctx, [-1.22, 0, ZP + 0.03], [-1.22, 0, ZT + 0.03], 0.045, gg); cable(ctx, mat, gz, lw * 0.8); if (al) chemin(ctx, mat, ph, haut ? 1 : -1, 1); }]];
        for (var j = 0; j < 6; j++) if (vis(j)) (function(j){ var q = place(j); L.push([q[0], q[1], function(){ boussole(ctx, Y, q[0], q[1], N[j][0], dk); }]); })(j); Y.trie(ctx, L);
        /* bras du haut */
        cable(ctx, [P(0, 0, ZT), P(-1.22, 0, ZT)], cu, lw); D.disc(ctx, P(0, 0, ZT)[0], P(0, 0, ZT)[1], lw * 0.62, D.shade(cu, 0.1)); if (al) chemin(ctx, [P(0, 0, ZT), P(-1.22, 0, ZT)], ph, haut ? 1 : -1, 1);
        /* angle de déviation de la boussole nord */
        if (tr && al && (!on || t > 3.2)) Y.plan(ctx, [0, -dist / 10, ZP + 0.058], [1, 0, 0], [0, 1, 0], function(z){ z.strokeStyle = dk ? "#9fb2d0" : "#55647a"; z.lineWidth = 0.013; z.setLineDash([0.035, 0.03]); z.beginPath(); z.moveTo(0, 0); z.lineTo(0, -RC * 1.55); z.stroke(); z.setLineDash([]); z.strokeStyle = "#d9650f"; z.lineWidth = 0.028; z.beginPath(); z.arc(0, 0, RC * 1.2, -Math.PI / 2, N[0][0], N[0][0] < -Math.PI / 2); z.stroke(); });
        if (!on){ var u2 = (T0 * 0.8) % 1; Y.plan(ctx, [0, -dist / 10, ZP + 0.03], [1, 0, 0], [0, 1, 0], function(z){ z.strokeStyle = "rgba(31,95,191," + 0.7 * (1 - u2) + ")"; z.lineWidth = 0.025; z.beginPath(); z.arc(0, 0, RC * (1.05 + 0.35 * u2), 0, 6.2832); z.stroke(); }); }
      });
      var gb = [[-0.48, 1.73, 0], [0.18, 1.73, 0], [0.18, 1.33, 0], [-0.48, 1.33, GH], [0.18, 1.33, GH], [-0.48, 1.73, GH]].map(function(q){ return P(q[0], q[1], q[2]); }); G.gen = [Math.min.apply(null, gb.map(function(q){ return q[0]; })), Math.min.apply(null, gb.map(function(q){ return q[1]; })) - 10, Math.max.apply(null, gb.map(function(q){ return q[0]; })), Math.max.apply(null, gb.map(function(q){ return q[1]; })) + 4];
      /* bornes et étiquettes */
      [[A1, haut ? -1 : 1], [A2, haut ? 1 : -1]].forEach(function(q){ var p = P(q[0][0], q[0][1], GH + 0.07); D.raw(ctx, function(){ D.disc(ctx, p[0] - 13, p[1] - 1, 8.5, q[1] > 0 ? "#d6402f" : "#2f6bd0"); D.line(ctx, [[p[0] - 17, p[1] - 1], [p[0] - 9, p[1] - 1]], "#ffffff", 2.2); if (q[1] > 0) D.line(ctx, [[p[0] - 13, p[1] - 5], [p[0] - 13, p[1] + 3]], "#ffffff", 2.2); }); });
      var m = P(-0.56, 0, ZT); Q.tag(ctx, m[0] + (mob ? 4 : 0), Math.max(100, m[1] - 30), [["I = " + D.nz(i, i < 9.95 && Math.abs(i - Math.round(i)) > 0.04 ? 1 : 0) + " A", "#a85a00", 15]], m[0] + 4, m[1] - 5, W);
      if (tr && al && (!on || t > 3.2)){ var z0 = P(0, -dist / 10, ZP + 0.06), tx = z0[0] + (mob ? 70 : 96), ty = z0[1] - (mob ? 50 : 52); Q.tag(ctx, tx, Math.max(100, ty), [[D.fx(dev, 0) + "°", "#c2570c", 16.5]], z0[0] + RC * Y.rx * 1.05, z0[1] - RC * Y.ry * 0.9, W); }
      if (!S.studio) orb.conseil(ctx, W - 92, 420, T0);
      /* carte : champ du fil selon la distance */
      var x0 = 14, y0 = 436; Q.carte(ctx, x0, y0, W - 28, H - y0 - 14); var A = G.A = D.plot(ctx, {L: x0 + 46, R: W - 34, T: y0 + 34, B: H - 50, x0: 0, x1: 10.5, y0: 0, y1: 120, xt: [[0, "0"], [2, "2"], [4, "4"], [6, "6"], [8, "8"], [10, "10"]], yt: [[0, "0"], [40, "40"], [80, "80"], [120, "120"]]});
      D.T(ctx, "champ du fil (µT)", x0 + 14, y0 + 17, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "distance au fil (cm)", A.R, A.B + 26, {s: 14, w: 700, c: D.MUT, a: "right"});
      if (tr){ D.line(ctx, [[A.L, A.Y(BH)], [A.R, A.Y(BH)]], "#0f7a5c", 1.8, [6, 5]); }
      function courbe(ii, col, w, da){ var K = [], x; for (x = 0.6; x <= 10.5; x += 0.1){ var y = BW(ii, x); if (y <= 120) K.push([A.X(x), A.Y(y)]); } if (K.length > 1) D.line(ctx, K, col, w, da); }
      if (on && t > 10.8 && t < 18.1) courbe(10, "#9aa6b6", 1.8, [4, 4]); if (i > 0.01) courbe(i, "#c8372d", 3); var px = A.X(dist), py = A.Y(Math.min(120, b));
      function mot(o, x, s, col, a){ if (o > 0){ ctx.save(); ctx.globalAlpha *= o; x(); ctx.restore(); } }
      if (on){ var o1 = D.u(t, 11.6, 11.9) * (1 - D.u(t, 14, 14.2)), o2 = D.u(t, 15.4, 15.7) * (1 - D.u(t, 18.1, 18.3)); mot(o1, function(){ D.arrow(ctx, A.X(5), A.Y(40) - 4, A.X(5), A.Y(80) + 10, "#c8372d", 2.6, 9); D.dot(ctx, A.X(5), A.Y(40), "#8a97aa", 5); D.T(ctx, "× 2", A.X(5) + 10, A.Y(58), {s: 17, w: 900, c: "#c8372d", a: "left", halo: true}); }); mot(o2, function(){ D.dot(ctx, A.X(5), A.Y(80), "#8a97aa", 5); D.line(ctx, [[A.X(5) + 7, A.Y(80)], [A.X(10), A.Y(80)]], "#1a5fa8", 1.6, [5, 4]); D.arrow(ctx, A.X(10), A.Y(80), A.X(10), A.Y(40) - 10, "#1a5fa8", 2.6, 9); D.T(ctx, "÷ 2", A.X(10) - 10, A.Y(62), {s: 17, w: 900, c: "#1a5fa8", a: "right", halo: true}); }); }
      D.line(ctx, [[px, A.B], [px, py]], D.BLUE, 1.5, [4, 4]); if (tr) D.T(ctx, "Terre : 19 µT", A.L + 8, A.Y(BH) - 10, {s: 13.5, w: 800, c: "#0f7a5c", a: "left", halo: true}); if (!on && i > 0.01) D.appel(ctx, px, py, 8, "#c8372d", T0); if (i > 0.01) D.dot(ctx, px, py, "#c8372d", 7); if (!on && i > 0.01) D.eq(ctx, ["B = ", {f: ["μ_{0}·I", "2π·r"]}, (Math.abs(b - Math.round(b)) < 1e-6 ? " = " : " ≈ ") + D.nz(b, 1) + " µT"], A.R, A.T + 10, {s: 15, a: "right", mx: W * 0.56}); if (b > 120) D.T(ctx, "↑ " + D.nz(b, 0) + " µT", px - 13, A.T + 4, {s: 14, w: 800, c: "#c8372d", a: "right", halo: true});
      V.end();
      ro.set(0, D.nz(b, 1) + " µT"); ro.set(1, tr ? D.fx(dev, 0) + " °" : "—"); ro.set(2, D.fx(b / BH, 2));
      nt(tr ? "Chevrons jaunes : sens conventionnel du courant. À la boussole placée au nord du fil : tan δ = B<sub>fil</sub> ÷ B<sub>terrestre horizontal</sub> = " + D.nz(b, 1) + " ÷ 19, donc δ ≈ " + D.fx(dev, 0) + "°." : "Chevrons jaunes : sens conventionnel du courant. Sans le champ de la Terre, chaque aiguille est tangente à un cercle centré sur le fil."); }
    k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; ph += dt * 46 * Math.min(1.6, Math.abs(cur) / 10) * (cur < 0 ? -1 : 1); orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour = 1; } drive(demo.t); } bouge(Math.min(dt, 0.1)); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c01-fil-boussoles> */

/* <v8 p6-c01-solenoide> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : la bobine de cuivre en volume, que l'on tourne et que l'on étire ; un noyau de fer coulisse dedans et les clous sautent */
var H = 612, MU0 = 4 * Math.PI * 1e-7, R = 0.50, YB = -0.98, DT = 7.5;
function B0(i, n, l){ return MU0 * (n / (l / 100)) * i; }
function BB(i, n, l, fe){ var b = B0(i, n, l); return fe ? 1.6 * Math.tanh(300 * b / 1.6) : b; }
function LW(l){ return 1 + (l - 10) / 15; }   /* longueur dessinée */
/* lignes de champ à l'extérieur : les deux bouts de la bobine se comportent comme deux disques, l'un Nord (+), l'autre Sud (−) ; tracé dans un demi-plan (x, ρ) */
var DQ = (function(){ var L = [], i, j; [0.14, 0.30, 0.44].forEach(function(r, q){ for (j = 0; j < 10; j++) L.push([r * Math.cos(j * Math.PI / 5), r * Math.sin(j * Math.PI / 5), r]); }); return L; })();
function fld(x, y, h){ var bx = 0, by = 0, i, q, dx, dy, r2, k; for (i = 0; i < DQ.length; i++){ q = DQ[i]; dy = y - q[0]; var z2 = q[1] * q[1] + 0.004; dx = x - h; r2 = dx * dx + dy * dy + z2; k = q[2] / (r2 * Math.sqrt(r2)); bx += k * dx; by += k * dy; dx = x + h; r2 = dx * dx + dy * dy + z2; k = -q[2] / (r2 * Math.sqrt(r2)); bx += k * dx; by += k * dy; } return [bx, by]; }
function trace(h, r0){ var x = h + 0.02, y = r0, P = [[h, r0], [x, y]], i, b, l, s = 0.045; for (i = 0; i < 260; i++){ b = fld(x, y, h); l = Math.hypot(b[0], b[1]) || 1; var xm = x + b[0] / l * s / 2, ym = y + b[1] / l * s / 2; b = fld(xm, ym, h); l = Math.hypot(b[0], b[1]) || 1; x += b[0] / l * s; y += b[1] / l * s; P.push([x, y]); s = Math.min(0.11, s * 1.03); if (x <= 0) break; if (Math.hypot(x, y) > 4.2) break; } if (x <= 0){ var n = P.length; for (i = n - 1; i >= 0; i--) P.push([-P[i][0], P[i][1]]); return {P: P, f: true}; } return {P: P, f: false}; }
SFA.sim({
  id: "p6-c01-solenoide", ch: "c01", tag: "Bobine",
  titre: "Le solénoïde : B = μ₀·N·I/L et le noyau de fer",
  resume: "Spires, courant, longueur, noyau de fer : une bobine devient un électroaimant qui attire des clous. Fais-la tourner en 3D.",
  but: "Glisse sur la bobine pour la tourner en 3D, tire sur l'anneau vert pour l'étirer, puis glisse le noyau de fer dedans avec le bouton. Les lignes de champ, les pôles et le graphe B(I) suivent.",
  aRetenir: "À l'intérieur d'un long solénoïde, le champ est quasi uniforme : B = μ₀·(N/L)·I avec μ₀ = 4π·10⁻⁷ T·m/A. Un noyau de fer doux multiplie B par plusieurs centaines (jusqu'à saturation) : c'est le principe de l'électroaimant. La face qui, vue de face, est parcourue dans le sens anti-horaire est un pôle Nord.",
  piege: "B dépend du nombre de spires par mètre (N/L), pas de N seul : 200 spires étalées sur 40 cm font deux fois moins de champ que sur 20 cm. Modèle simplifié : solénoïde long, la saturation du fer est représentée par un plafond lisse vers 1,6 T.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 22.4, tour = 0, T0 = 0, G = {}, drag = null, last = null, st = {a: -0.6, b: 0.30, libre: false}, ph = 0, memo = {}, clou = 0, noy = 0;
    var N = k.slider("Nombre de spires N", 50, 1000, 50, 400, "", stop), I = k.slider("Intensité I", 0, 5, 0.1, 2, "A", stop), L = k.slider("Longueur L", 10, 40, 1, 20, "cm", stop);
    var fer = k.toggle("Noyau de fer doux (μr ≈ 300)", false, stop), sens = k.seg("Vu de la droite, le courant tourne", [["ccw", "↺ anti-horaire"], ["cw", "↻ horaire"]], "ccw", stop), iOn = 2;
    k.button("Couper ou remettre le courant", function(){ stop(); if (I.value > 0){ iOn = +I.value; I.set(0); } else I.set(iOn || 2); lire(); }, true);
    var demo = D.demo(k, function(){ N.set(400); sens.set("ccw"); st.libre = false; st.b = 0.30; tour = 0; drive(0); }), ro = k.readouts(["Spires par mètre", "B au centre", "B ÷ champ terrestre (≈ 0,05 mT)"]), nt = D.note(k), v = {n: 400, i: 2, l: 20, fe: false};
    function lire(){ v = {n: +N.value, i: +I.value, l: +L.value, fe: !!fer.value}; } function stop(){ demo.stop(); lire(); }
    function va(t, Z){ var i, r = Z[0][1]; for (i = 1; i < Z.length; i++) if (t > Z[i - 1][0]) r = D.lerp(Z[i - 1][1], Z[i][1], D.ease(D.u(t, Z[i - 1][0], Z[i][0]))); return r; }
    /* au deuxième tour, le noyau ressort sous la question, puis le courant revient */
    function drive(t){ var q = tour && t < 2.6; v = {n: 400, i: q ? va(t, [[1.7, 0], [2.3, 2]]) : va(t, [[0.9, 0], [1.5, 2], [7, 2], [7.6, 4], [16.8, 4], [17, 0]]), l: 20, fe: t >= 12.2 || q && t < 1.3}; noy = q ? va(t, [[0.2, 1], [1.3, 0]]) : va(t, [[11, 0], [12.2, 1]]); clou = t < 12.4 ? 0 : t < 17.05 ? D.ease(D.u(t, 12.4, 12.85)) : 1 - Math.pow(D.u(t, 17.05, 17.45), 2); I.set(Math.round(v.i * 10) / 10); L.set(20); fer.set(v.fe); }
    var TI = [[0, "Peut-on éteindre un aimant ?"],
      [3.2, [["400 spires, 2 A : "], ["5,0 mT", "#1a5fa8"]], ["environ 100 fois le champ de la Terre"]],
      [7, [["Courant × 2 : "], ["champ × 2", "#1a5fa8"]], ["10,1 mT au centre de la bobine", "10,1 mT au centre"]],
      [11, "On glisse du fer dedans"],
      [12.4, [["Avec le fer : "], ["1,5 T", "#c8372d"]], ["150 fois plus : les clous sautent"]],
      [16.8, [["Oui : on "], ["coupe le courant", "#c8372d"]], ["un électroaimant : bobine, courant et fer doux", "électroaimant : bobine, courant, fer"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ if (!G.A) return; var p = V.pt(q), A = G.A, sA = D.inBox([A.L - 10, A.T - 10, A.R + 10, A.B + 14], p), sH = G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 20, sS = p.y > 92 && p.y < G.y1;
      if (type === "move"){ c.cv.style.cursor = sH || sS ? "grab" : sA ? "ew-resize" : "default"; return; }
      if (type === "down"){ drag = sH ? "L" : sA ? "I" : sS ? "vue" : null; last = p; if (drag === "L" || drag === "I") stop(); }
      if (drag === "I"){ I.set(D.clamp(Math.round(A.ix(p.x) * 10) / 10, 0, 5)); lire(); }
      if (drag === "L" && type === "drag"){ var o = G.pr(0, 0, 0), e = G.pr(1, 0, 0), ex = e[0] - o[0], ey = e[1] - o[1], x = ((p.x - o[0]) * ex + (p.y - o[1]) * ey) / Math.max(400, ex * ex + ey * ey); L.set(D.clamp(Math.round(10 + 15 * (2 * x - 1)), 10, 40)); lire(); }
      if (drag === "vue" && type === "drag" && last){ st.libre = true; st.a += (p.x - last.x) * 0.010; st.b = D.clamp(st.b + (p.y - last.y) * 0.008, 0.08, 1.05); last = p; }
      if (type === "up") drag = null; render(); });
    /* ---- dessins ---- */
    function tete(ctx, W, big, small, al, deux){ var P = typeof big === "string" ? [[big]] : big, s = W < 420 ? 23 : 27; if (!small) s += 3; D.card(ctx, 10, 10, W - 20, 72); while (s > 14 && D.segW(ctx, P, s) > W - 44) s -= 0.5; ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; if (deux && s < 25){ s = 24; deux.forEach(function(q, i){ D.T(ctx, q, W / 2, 32 + 29 * i, {s: s, w: 900}); }); ctx.restore(); return; } D.seg(ctx, P, W / 2, small ? 36 : 46, s, "center", 900); if (small) D.fit(ctx, small, W / 2, 63, W - 40, {s: W < 420 ? 14.5 : 16, w: 700, c: D.MUT}); ctx.restore(); }
    function face(ctx, L3, col, pr){ var P = L3.map(function(q){ return pr(q[0], q[1], q[2]); }), ar = 0, i, n = P.length; for (i = 0; i < n; i++){ var z = P[(i + 1) % n]; ar += P[i][0] * z[1] - z[0] * P[i][1]; } if (ar <= 0) return; ctx.beginPath(); P.forEach(function(q, j){ ctx[j ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 0.8; ctx.stroke(); }
    function boite(ctx, pr, x0, x1, y0, y1, z0, z1, col){ var s = D.shade; face(ctx, [[x0, y1, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1]], s(col, 0.24), pr); face(ctx, [[x0, y0, z1], [x0, y1, z1], [x1, y1, z1], [x1, y0, z1]], s(col, -0.04), pr); face(ctx, [[x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z0]], s(col, -0.2), pr); face(ctx, [[x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0]], s(col, -0.2), pr); face(ctx, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], s(col, -0.14), pr); }
    function anneau(pr, x, r, n){ var a = [], i; for (i = 0; i <= n; i++) a.push(pr(x, r * Math.cos(i / n * 6.2832), r * Math.sin(i / n * 6.2832))); return a; }
    function poly(ctx, P, col){ ctx.beginPath(); P.forEach(function(q, j){ ctx[j ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
    function cylindre(ctx, pr, x0, x1, r, dk){ var i, n = 28; for (i = 0; i < n; i++){ var g0 = i / n * 6.2832, g1 = (i + 1.06) / n * 6.2832, a = [[x0, r * Math.cos(g0), r * Math.sin(g0)], [x0, r * Math.cos(g1), r * Math.sin(g1)], [x1, r * Math.cos(g1), r * Math.sin(g1)], [x1, r * Math.cos(g0), r * Math.sin(g0)]], m = (g0 + g1) / 2, lum = 0.62 * Math.cos(m) + 0.5 * Math.sin(m); face(ctx, a, D.shade("#8d97a5", lum > 0.66 ? 0.62 : D.clamp(lum * 0.5, -0.24, 0.45)), pr); } var e = pr(x1, 0, 0)[2] > pr(x0, 0, 0)[2] ? x1 : x0; poly(ctx, anneau(pr, e, r, 36), "#c3cad4"); D.line(ctx, anneau(pr, e, r * 0.97, 36), "#eef1f5", 1.6); }
    function clous(ctx, pr, u, x, sc){ var i; for (i = 0; i < 7; i++){ var r0 = [0.66, 1.30, 1.00, 1.42, 1.18, 0.84, 1.50][i], zz = [0.60, 0.40, 0.62, 0.60, 0.14, 0.40, 0.26][i], g = [0.5, 2.1, 1.1, 2.9, 0.1, 2.5, 1.7][i], a0 = [r0 - 0.15 * Math.cos(g), YB + 0.03, zz - 0.15 * Math.sin(g)], a1 = [r0 + 0.15 * Math.cos(g), YB + 0.03, zz + 0.15 * Math.sin(g)], f = i * 2.4, rr = i ? 0.27 : 0, b0 = [x + 0.02, rr * Math.cos(f), rr * Math.sin(f)], b1 = [x + 0.31, rr * 1.75 * Math.cos(f) - 0.03, rr * 1.75 * Math.sin(f)], w = D.clamp(u * 1.35 - i * 0.05, 0, 1), m = function(p, q){ return pr(D.lerp(p[0], q[0], w), D.lerp(p[1], q[1], w) + 0.3 * Math.sin(Math.PI * w), D.lerp(p[2], q[2], w)); }, p = m(a0, b0), q = m(a1, b1); D.line(ctx, [p, q], "#4b5563", sc * 0.044); D.line(ctx, [p, q], "#aab4c2", sc * 0.022); var an = Math.atan2(q[1] - p[1], q[0] - p[0]) + 1.5708; D.line(ctx, [[q[0] - Math.cos(an) * sc * 0.035, q[1] - Math.sin(an) * sc * 0.035], [q[0] + Math.cos(an) * sc * 0.035, q[1] + Math.sin(an) * sc * 0.035]], "#4b5563", sc * 0.03); } }
    function lignes(h){ var ky = h.toFixed(2); if (memo.k !== ky){ memo.k = ky; memo.L = [0.07, 0.19, 0.31, 0.42].map(function(r){ return trace(h, r); }); } return memo.L; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), b = BB(v.i, v.n, v.l, v.fe), y1 = 396, nx = sens.value === "ccw" ? 1 : -1, j, q; G.y1 = y1;
      var fb = function(z){ return z >= 0.0995 ? D.fx(z, on ? 1 : 2) + " T" : D.fx(z * 1000, on || z >= 0.00995 ? 1 : 2) + " mT"; };
      if (on) tete(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3), h[0] ? null : ["Peut-on éteindre", "un aimant ?"]); else tete(ctx, W, v.i < 0.01 ? "Courant coupé : plus d'aimant" : [["Au centre : "], ["B ≈ " + fb(b), v.fe ? "#c8372d" : "#1a5fa8"]], v.i < 0.01 ? [v.fe ? "le fer doux perd son aimantation" : "le champ retombe à zéro"] : [D.fx(v.n / (v.l / 100), 0) + " spires par mètre, " + D.nz(v.i, 1) + " A" + (v.fe ? ", noyau de fer" : ""), D.fx(v.n / (v.l / 100), 0) + " spires/m, " + D.nz(v.i, 1) + " A"]);
      D.card(ctx, 10, 92, W - 20, y1 - 92, 12); ctx.save(); D.rr(ctx, 10, 92, W - 20, y1 - 92, 12); ctx.clip();
      if (!st.libre) st.a = -0.50 + 0.20 * Math.sin(T0 * 0.42); var sc = Math.min((W - 20) / 3.84, 122) * (1 - 0.17 * D.clamp(LW(v.l) - 2, 0, 1)), ca = Math.cos(st.a), sa = Math.sin(st.a), cb = Math.cos(st.b), sb = Math.sin(st.b), X0 = W / 2, Y0 = mob ? 230 : 214;
      var pr = G.pr = function(x, y, z){ var x1 = x * ca + z * sa, z1 = -x * sa + z * ca, yy = y * cb - z1 * sb, z2 = y * sb + z1 * cb, f = DT / (DT - z2); return [X0 + x1 * sc * f, Y0 - yy * sc * f, z2]; };
      var Lw = LW(v.l), hl = Lw / 2, tours = Math.max(2, Math.round(v.n / 25)), pas = Lw / tours, w = D.clamp(pas * sc * 0.74, 2.2, 8.5), ns = 22, xn = (v.fe || noy > 0.5 ? 0.17 : 0);
      if (!on) noy += ((v.fe ? 1 : 0) - noy) * 0.18;
      D.raw(ctx, function(){
        /* socle de bois, ombre, clous au repos */
        boite(ctx, pr, -1.62, 1.66, YB - 0.10, YB, -0.55, 0.76, dk ? "#6f5638" : "#d9b07a"); ctx.save(); ctx.filter = "blur(" + (sc * 0.05).toFixed(1) + "px)"; ctx.globalAlpha *= 0.32; poly(ctx, [[-hl, 0.34], [hl, 0.34], [hl, -0.34], [-hl, -0.34]].map(function(p){ return pr(p[0], YB + 0.002, p[1]); }), "#3a2508"); ctx.restore();
        [-1, 1].forEach(function(s){ boite(ctx, pr, s * hl * 0.62 - 0.05, s * hl * 0.62 + 0.05, YB, -R + 0.03, -0.26, 0.26, dk ? "#8a6a42" : "#e7c899"); });
        var devant = pr(1, 0, 0)[2] >= pr(-1, 0, 0)[2], xc = hl + 0.17; if (clou < 0.5 || !devant) clous(ctx, pr, clou, xc, sc);
        /* bornes et fils */
        [[-1, nx], [1, -nx]].forEach(function(s){ var p0 = [s[0] * hl, -R, 0], p1 = [s[0] * 0.34, YB + 0.10, 0.52], P = []; for (j = 0; j <= 16; j++){ var u = j / 16, m = [s[0] * (hl + 0.05), YB + 0.10, 0.20]; P.push(pr((1 - u) * (1 - u) * p0[0] + 2 * u * (1 - u) * m[0] + u * u * p1[0], (1 - u) * (1 - u) * p0[1] + 2 * u * (1 - u) * m[1] + u * u * p1[1], (1 - u) * (1 - u) * p0[2] + 2 * u * (1 - u) * m[2] + u * u * p1[2])); } D.line(ctx, P, "#7a4210", 4.4); D.line(ctx, P, "#e39a4c", 2.2); });
        /* lignes de champ derrière la bobine */
        var F = D.clamp(Math.log10(1 + b * 1000) / 2.6, 0, 1), LG = v.i > 0.005 ? lignes(hl + 0) : [], PSI = [0.3, 1.35, 2.4, 3.44, 4.49, 5.53], bleu = dk ? "#7db2ff" : "#1f5fbf";
        function boucle(avant){ LG.forEach(function(g, gi){ PSI.forEach(function(ps){ var cs = Math.cos(ps), sn = Math.sin(ps), A = pr(0, cs, sn)[2] - pr(0, 0, 0)[2]; if ((A > 0) !== avant) return; var P = g.P.map(function(p){ return pr(nx * p[0], p[1] * cs, p[1] * sn); }); ctx.save(); ctx.globalAlpha *= (avant ? 0.62 : 0.30) * (0.35 + 0.65 * F); D.line(ctx, P, bleu, 1.5 + 0.8 * F); if (!g.f){ P = g.P.map(function(p){ return pr(-nx * p[0], p[1] * cs, p[1] * sn); }); D.line(ctx, P, bleu, 1.5 + 0.8 * F); } var n = g.P.length, m = g.f ? n >> 1 : Math.min(n - 3, 14), z = g.f ? g.P.map(function(p){ return pr(nx * p[0], p[1] * cs, p[1] * sn); }) : g.P.map(function(p){ return pr(nx * p[0], p[1] * cs, p[1] * sn); }); ctx.globalAlpha = avant ? 0.9 : 0.45; if (gi || !g.f) D.arrow(ctx, z[m - 2][0], z[m - 2][1], z[m + 2][0], z[m + 2][1], bleu, 2, 9); ctx.restore(); }); }); }
        boucle(false);
        /* hélice : demi-spires arrière, puis ce qu'il y a dedans, puis demi-spires avant */
        function pt(s){ var g = Math.PI + s * tours * 6.283185; return [-hl + Lw * s, R * Math.cos(g), R * Math.sin(g), g]; }
        var tot = tours * ns, PP = [], i; for (i = 0; i <= tot; i++){ var a = pt(i / tot), p = pr(a[0], a[1], a[2]), o = pr(a[0], 0, 0); PP.push([p[0], p[1], p[2] - o[2], a[3]]); }
        function demi(avant){ var i = 0; while (i < tot){ if ((PP[i][2] + PP[i + 1][2] > 0) !== avant){ i++; continue; } var d = i; while (i < tot && (PP[i][2] + PP[i + 1][2] > 0) === avant) i++; var seg = PP.slice(d, i + 1); D.line(ctx, seg, avant ? "#6b3608" : D.shade("#8a5422", dk ? -0.2 : 0.18), w + 1.4); for (var m = 0; m < seg.length - 1; m++){ var g = seg[m][3], lum = 0.62 * Math.cos(g) + 0.5 * Math.sin(g); ctx.strokeStyle = D.shade(avant ? "#d27f2c" : "#b9783c", avant ? (lum > 0.7 ? 0.55 : lum * 0.5) : -0.06); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(seg[m][0], seg[m][1]); ctx.lineTo(seg[m + 1][0], seg[m + 1][1]); ctx.stroke(); } } }
        demi(false);
        if (noy < 0.02 && v.i > 0.005) [-0.24, 0, 0.24].forEach(function(o){ var A = pr(-nx * hl * 0.86, o, 0), Z = pr(nx * hl * 0.86, o, 0); D.arrow(ctx, A[0], A[1], Z[0], Z[1], bleu, 2 + 2.4 * F, 9 + 7 * F); });
        if (noy > 0.02){ var dx = (1 - noy) * 2.6; cylindre(ctx, pr, -hl - 0.17 + dx, hl + 0.17 + dx, 0.37, dk); }
        demi(true);
        /* sens du courant : chevrons sur l'avant des spires */
        if (v.i > 0.005){ var nb = Math.round(tours * 0.9), al = nx, pz = 1 / nb, s0 = ((ph % pz) + pz) % pz; for (i = 0; i < nb; i++){ var s = (s0 + i * pz) % 1, k0 = Math.min(tot - 1, Math.floor(s * tot)), fr = s * tot - k0, P0 = PP[k0], P1 = PP[k0 + 1]; if (P0[2] < 0.1) continue; var x = D.lerp(P0[0], P1[0], fr), y = D.lerp(P0[1], P1[1], fr), an = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]) + (al < 0 ? Math.PI : 0), e = D.clamp(w * 0.85, 4.2, 6.6); ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.fillStyle = "#ffe14a"; ctx.strokeStyle = "#6b3608"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(e, 0); ctx.lineTo(-e * 0.7, -e * 0.85); ctx.lineTo(-e * 0.25, 0); ctx.lineTo(-e * 0.7, e * 0.85); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } }
        boucle(true); if (clou >= 0.5 && devant) clous(ctx, pr, clou, xc, sc);
        /* bornes */
        [[-1, nx], [1, -nx]].forEach(function(s){ var x = s[0] * 0.34; boite(ctx, pr, x - 0.05, x + 0.05, YB, YB + 0.11, 0.47, 0.57, s[1] > 0 ? "#d6402f" : "#2f6bd0"); var p = pr(x, YB + 0.02, 0.78); D.disc(ctx, p[0], p[1] - 1, 8, s[1] > 0 ? "#d6402f" : "#2f6bd0"); D.line(ctx, [[p[0] - 4, p[1] - 1], [p[0] + 4, p[1] - 1]], "#ffffff", 2.2); if (s[1] > 0) D.line(ctx, [[p[0], p[1] - 5], [p[0], p[1] + 3]], "#ffffff", 2.2); });
        /* pôles */
        if (v.i > 0.005 && (noy < 0.02 || noy > 0.98)) [[nx, "N", "#d6402f"], [-nx, "S", "#2f6bd0"]].forEach(function(s){ var p = pr(s[0] * (hl + 0.34 + xn + (clou > 0.5 && s[0] > 0 ? 0.28 : 0)), 0, 0), x = D.clamp(p[0], 34, W - 34); ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 2; D.disc(ctx, x, p[1], 13.5, s[2]); ctx.restore(); D.T(ctx, s[1], x, p[1] + 0.5, {s: 17, w: 900, c: "#ffffff"}); });
      });
      /* poignée d'étirement */
      var hp = pr(hl, R + 0.14, 0); G.h = [hp[0], hp[1]]; if (!on){ D.appel(ctx, hp[0], hp[1], 8, "#0f7a5c", T0); D.dot(ctx, hp[0], hp[1], "#0f7a5c", 7.5); }
      D.T(ctx, D.fx(v.n, 0) + " spires sur " + D.fx(Math.round(v.l), 0) + " cm", 24, 110, {s: 14, w: 800, c: "#0f7a5c", a: "left", halo: true}); D.T(ctx, "I = " + D.nz(v.i, 1) + " A", W - 24, 110, {s: 14, w: 800, c: "#a85a00", a: "right", halo: true});
      ctx.restore();
      /* graphe B(I) */
      var cy = y1 + 10; D.card(ctx, 10, cy, W - 20, H - cy - 10, 12); var bm = B0(5, v.n, v.l) * 1000, ym = v.fe ? 2 : on ? 15 : bm <= 15 ? 15 : bm <= 30 ? 30 : 75, tk = v.fe ? [0, 0.5, 1, 1.5, 2] : ym === 15 ? [0, 5, 10, 15] : ym === 30 ? [0, 10, 20, 30] : [0, 25, 50, 75];
      var A = G.A = D.plot(ctx, {L: 56, R: W - 30, T: cy + 47, B: H - 48, x0: 0, x1: 5, y0: 0, y1: ym, xt: [0, 1, 2, 3, 4, 5].map(function(z){ return [z, z || v.i > 0.25 ? D.fx(z, 0) : null]; }), yt: tk.map(function(z){ return [z, z || v.i > 0.25 ? D.nz(z, 1) : null]; })}), uu = v.fe ? 1 : 1000;
      D.T(ctx, "B au centre (" + (v.fe ? "T" : "mT") + ")", 24, cy + 18, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "intensité I (A)", A.R, A.B + 26, {s: 14, w: 700, c: D.MUT, a: "right"});
      if (v.fe){ D.line(ctx, [[A.L, A.Y(1.6)], [A.R, A.Y(1.6)]], "#a85a00", 1.7, [6, 5]); D.T(ctx, "plafond du fer : 1,6 T", A.L + 8, A.Y(1.6) - 11, {s: 13.5, w: 800, c: "#a85a00", a: "left", halo: true}); D.line(ctx, [[A.X(0), A.Y(0)], [A.X(5), A.Y(B0(5, v.n, v.l))]], "#1a5fa8", 2.4); D.T(ctx, "sans noyau", A.R - 4, A.Y(0) - 12, {s: 13.5, w: 800, c: "#1a5fa8", a: "right", halo: true}); }
      var K = []; for (q = 0; q <= 5.001; q += 0.05) K.push([A.X(q), A.Y(BB(q, v.n, v.l, v.fe) * uu)]); D.line(ctx, K, v.fe ? "#c8372d" : "#1a5fa8", 3);
      var px = A.X(v.i), py = A.Y(b * uu), cl = v.fe ? "#c8372d" : "#1a5fa8"; D.line(ctx, [[px, A.B], [px, py], [A.L, py]], cl, 1.3, [4, 4]); if (!on) D.appel(ctx, px, py, 8, cl, T0); D.dot(ctx, px, py, cl, 7);
      if (v.i > 0.005 && (!on || h[0] >= 3)) D.eq(ctx, v.fe ? ["B ≈ " + fb(b)] : ["B = ", {f: ["μ_{0}·N·I", "L"]}, " ≈ " + fb(b)], W - 24, cy + (v.fe ? 18 : 24), {s: v.fe ? 16 : 15, a: "right", mx: W * 0.56, c: cl});
      V.end();
      ro.set(0, D.fx(v.n / (v.l / 100), 0) + " m⁻¹"); ro.set(1, b >= 0.1 ? D.fx(b, 2) + " T" : D.nz(b * 1000, 2) + " mT"); ro.set(2, D.fx(b / 5e-5, 0));
      nt("Chevrons jaunes : sens conventionnel du courant. Une spire dessinée compte pour 25 spires." + (v.fe ? " Avec le fer : B ≈ 300 × B<sub>bobine</sub> tant que le fer n'est pas saturé, puis plafond vers 1,6 T." : " Sans noyau : B = 4π·10⁻⁷ × " + D.fx(v.n, 0) + " × " + D.nz(v.i, 1) + " ÷ " + D.nz(v.l / 100, 2) + " ≈ " + fb(b) + ".")); }
    k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; ph += dt * 0.02 * Math.min(5, v.i) * (sens.value === "ccw" ? 1 : -1); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour = 1; } drive(demo.t); } else clou = D.clamp(clou + (v.fe && BB(v.i, v.n, v.l, true) > 0.1 && noy > 0.9 ? dt * 2.2 : -dt * 3), 0, 1); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c01-solenoide> */

/* <v8 p6-c01-boussole-terre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la Terre en coupe, le champ qui la traverse, la boussole d'inclinaison et la courbe I(φ) ; une couleur par grandeur : φ vert, I orange, B bleu */
var M = D.M, H = 622, BE = 31, RD = Math.PI / 180;
SFA.sim({
  id: "p6-c01-boussole-terre", ch: "c01", tag: "Niche · Terre",
  titre: "Une boussole qui plonge : l'inclinaison du champ terrestre",
  resume: "Promène une boussole du pôle à l'équateur : le champ de la Terre s'incline de 90° à 0°, et l'aiguille plonge avec lui.",
  but: "Attrape le point vert et fais-le glisser autour de la Terre, ou tire le point sur la courbe. La boussole d'inclinaison, en bas à gauche, montre l'angle I entre l'aiguille et l'horizontale.",
  aRetenir: "La Terre agit comme un énorme aimant. Aux pôles le champ est vertical (inclinaison 90°), à l'équateur il est horizontal (0°). Dans le modèle du dipôle : tan I = 2·tan φ. À Lille, I ≈ 67° dans ce modèle (environ 66° en vrai) : une boussole ordinaire ne montre que la composante horizontale.",
  piege: "Le « pôle Nord magnétique » situé près du pôle Nord géographique est, physiquement, un pôle SUD d'aimant : c'est lui qui attire le pôle Nord de l'aiguille. Modèle du dipôle centré simplifié : le champ réel est irrégulier et les pôles se déplacent.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 26.6, tour = 0, T0 = 0, G = {}, drag = null, side = 1, f = 50, th = -0.9, om = 0;
    var lat = k.slider("Latitude magnétique φ", -90, 90, 1, 50, "°", stop);
    k.button("Équateur", function(){ stop(); lat.set(0); f = 0; }); k.button("Lille (≈ 50°)", function(){ stop(); lat.set(50); f = 50; }); k.button("Pôle Nord", function(){ stop(); lat.set(90); f = 90; });
    var demo = D.demo(k, function(){ side = 1; th = -0.9; om = 0; tour = 0; drive(0); }), ro = k.readouts(["Inclinaison I", "Champ total", "Composante horizontale", "Composante verticale"]), nt = D.note(k);
    function stop(){ demo.stop(); f = +lat.value; } function inc(l){ return Math.abs(l) > 89.99 ? (l > 0 ? 90 : -90) : Math.atan(2 * Math.tan(l * RD)) / RD; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* au deuxième tour, le point revient à Lille sous la question */
    function drive(t){ f = tour && t < 2 ? va(t, [[0.2, -50], [1.7, 50]]) : va(t, [[7.2, 50], [9, 0], [12, 0], [13.8, 90], [16.8, 90], [19, -50]]); lat.set(Math.round(f)); }
    var QU = ["L'aiguille d'une boussole", "penche-t-elle ?"], TI = [[0, ""],
      [3.2, [["À Lille, elle "], ["penche de 67°", "OR"]], ["le champ de la Terre entre dans le sol"]],
      [7.2, [["Vers l'équateur, elle "], ["se couche", "OR"]], ["à l'équateur, elle est à plat"]],
      [12, [["Vers le pôle, elle "], ["plonge", "OR"]], ["au pôle, elle est verticale"]],
      [16.8, [["Au sud, elle "], ["montre le ciel", "OR"]], ["là-bas, le champ sort du sol"]],
      [21.6, [["Oui : elle suit "], ["le champ", "BL"]], ["il entre au nord, il sort au sud"]]];
    /* la question : en grand, sur une ligne si elle tient, sinon sur deux */
    function quest(ctx, W, al){ var s = W < 420 ? 27 : 30, u = QU.join(" "); ctx.save(); ctx.globalAlpha *= al; if (M.w(ctx, u, s - 2, "b") <= W - 40) M.T(ctx, u, 20, 40, {s: s - 2, st: "b"}); else QU.forEach(function(q, i){ M.T(ctx, q, 20, 30 + i * 35, {s: s, st: "b"}); }); ctx.restore(); }
    /* légende : le champ est un vecteur, il porte une barre */
    function leg(ctx, W, y, s){ var L = [["φ", 0, " : latitude", "VE"], ["I", 0, " : inclinaison", "OR"], ["B", 1, " : champ", "BL"]], g = 22, w = L.map(function(l){ return M.w(ctx, "*" + l[0] + "*", s) + M.w(ctx, l[2], s, "i"); }), x = (W - w[0] - w[1] - w[2] - 2 * g) / 2; L.forEach(function(l, i){ var a = M.w(ctx, "*" + l[0] + "*", s); if (l[1]) M.nomvec(ctx, l[0], "", x, y, s, l[3]); else M.T(ctx, "*" + l[0] + "*", x, y, {s: s, c: l[3]}); M.T(ctx, l[2], x + a, y, {s: s, st: "i", c: l[3]}); x += w[i] + g; }); }
    c.pointer(function(type, q){ if (!G.R) return; var p = V.pt(q), A = G.A, dx = p.x - G.cx, dy = p.y - G.cy, d = Math.hypot(dx, dy), sT = d > 8 && d < G.R + 46 && p.y > 160 && p.y < 424, sA = D.inBox([A.L - 10, A.T - 10, A.R + 10, A.B + 10], p);
      if (type === "move"){ c.cv.style.cursor = Math.hypot(p.x - G.p[0], p.y - G.p[1]) < 24 ? "grab" : sT ? "pointer" : sA ? "ew-resize" : "default"; return; }
      if (type === "down"){ drag = sT ? "T" : sA ? "A" : null; if (drag) stop(); } if (type === "up"){ drag = null; return; }
      if (drag === "T" && d > 8){ side = dx < 0 ? -1 : 1; lat.set(Math.round(Math.atan2(-dy, Math.abs(dx)) / RD)); f = +lat.value; } if (drag === "A"){ lat.set(D.clamp(Math.round(A.ix(p.x)), -90, 90)); f = +lat.value; } render(); });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), I = inc(f), fr = Math.round(f), Ir = Math.round(inc(fr)), eg = fr === 0 || Math.abs(fr) === 90 ? " = " : " ≈ ", mn = function(z){ return D.fx(z, 0); }, l = f * RD;
      M.page(ctx, W, H);
      var cache = on && t < 3.2; if (cache) quest(ctx, W, D.u(t, 0, 0.3)); else if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["*φ* = " + mn(fr) + "°", "VE"], [" : "], ["*I*" + eg + mn(Ir) + "°", "OR"]], fr === 0 ? "l'aiguille reste horizontale" : Math.abs(fr) === 90 ? "l'aiguille est verticale" : fr > 0 ? "le bout nord de l'aiguille plonge vers le sol" : "le bout nord de l'aiguille se relève vers le ciel");
      /* équation et application */
      if (cache) M.eq(ctx, ["inclinaison ", ["*I* = ?", "OR"]], W / 2, 128, {s: mob ? 30 : 34}); else M.eq(ctx, [["tan *I*", "OR"], " = 2 tan ", ["*φ*", "VE"]], W / 2, 106, {s: mob ? 34 : 40});
      var app = Math.abs(fr) === 90 ? [["*φ* = " + mn(fr) + "°", "VE"], " : aiguille verticale, ", ["*I* = " + mn(Ir) + "°", "OR"]] : [["2 tan ", "EN"], [fr < 0 ? "(" + mn(fr) + "°)" : mn(fr) + "°", "VE"], (fr === 0 ? " = 0" : " ≈ " + D.fx(2 * Math.tan(fr * RD), 2)) + "   donc   ", ["*I*" + eg + mn(Ir) + "°", "OR"]]; if (!cache) M.eq(ctx, app, W / 2, 146, {s: mob ? 18 : 20, mx: W - 36});
      /* la Terre en coupe */
      var R = Math.min(W * 0.265, 110), cx = W / 2, cy = 296, sd = side, y0 = 166, y1 = 428; G.R = R; G.cx = cx; G.cy = cy; var P = function(r, a, s){ return [cx + (s || sd) * r * R * Math.cos(a), cy - r * R * Math.sin(a)]; };
      ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, y1 - y0); ctx.clip();
      [1.35, 1.85, 2.7, 4.6].forEach(function(r0, j){ [-1, 1].forEach(function(s){ var am = Math.acos(Math.sqrt(1 / r0)), L = [], i, a; for (i = 0; i <= 60; i++){ a = -am + 2 * am * i / 60; L.push(P(r0 * Math.cos(a) * Math.cos(a), a, s)); } M.line(ctx, L, M.pale(ctx, "BL", 0.55), 1.3); var m = [34, 40, 47, 53][j]; M.fl(ctx, L[m][0], L[m][1], L[m + 1][0], L[m + 1][1], M.pale(ctx, "BL", 0.35), 1.3, 9); }); });
      M.line(ctx, [[cx, cy - R - 24], [cx, cy + R + 24]], "GR", 1, [6, 3, 1.5, 3]); M.line(ctx, [[cx - R - 10, cy], [cx + R + 10, cy]], "GR", 1, [6, 3, 1.5, 3]);
      M.cercle(ctx, cx, cy, R, "EN", 2, M.pale(ctx, "BL", 0.90)); M.line(ctx, [[cx, cy - R], [cx, cy + R]], "GR", 1, [6, 3, 1.5, 3]); M.line(ctx, [[cx - R, cy], [cx + R, cy]], "GR", 1, [6, 3, 1.5, 3]);
      /* aimant équivalent : pôle Sud sous l'Arctique */
      var mw = R * 0.125, mh = R * 0.38; M.zone(ctx, function(x){ x.rect(cx - mw, cy - mh, 2 * mw, 2 * mh); }, "FD", 1); M.zone(ctx, function(x){ x.rect(cx - mw, cy, 2 * mw, mh); }, "GR", 0.28); M.line(ctx, [[cx - mw, cy - mh], [cx + mw, cy - mh], [cx + mw, cy + mh], [cx - mw, cy + mh], [cx - mw, cy - mh]], "EN", 1.4); M.line(ctx, [[cx - mw, cy], [cx + mw, cy]], "EN", 1.2); M.T(ctx, "S", cx, cy - mh * 0.5, {s: 18, st: "b", a: "center"}); M.T(ctx, "N", cx, cy + mh * 0.5, {s: 18, st: "b", a: "center"});
      var aR = on ? Math.max(tour ? 1 - D.u(t, 0, 0.3) : 0, D.u(t, 3.2, 3.8)) : 1; ctx.save(); ctx.globalAlpha *= aR;
      /* ligne de champ du lieu */
      if (Math.abs(f) > 4 && Math.abs(f) < 88){ var r0 = 1 / (Math.cos(l) * Math.cos(l)), L = [], i, al = Math.abs(l); for (i = 0; i <= 90; i++){ var a = -al + 2 * al * i / 90; L.push(P(r0 * Math.cos(a) * Math.cos(a), a)); } M.line(ctx, L, "BL", 2.2); } ctx.restore();
      /* latitude φ */
      var p = P(1, l); G.p = p; M.line(ctx, [[cx + sd * mw, cy - Math.tan(l) * mw], p].map(function(q){ return Math.abs(f) > 74 ? [D.lerp(cx, p[0], q === p ? 1 : 0.56), D.lerp(cy, p[1], q === p ? 1 : 0.56)] : q; }), "VE", 1.8);
      if (Math.abs(f) > 6) M.angle(ctx, cx, cy, R * 0.45, sd > 0 ? 0 : Math.PI, sd > 0 ? -l : Math.PI + l, "VE"); if (Math.abs(f) > 12){ var am2 = l / 2; M.T(ctx, "*φ*", cx + sd * R * 0.60 * Math.cos(am2), cy - R * 0.60 * Math.sin(am2), {s: 20, c: "VE", a: "center"}); }
      ctx.restore();
      /* au point : horizontale, champ, inclinaison */
      var eN = [-sd * Math.sin(l), -Math.cos(l)], er = [sd * Math.cos(l), -Math.sin(l)], Br = -2 * Math.sin(l), Bn = Math.cos(l), vl = Math.hypot(Br, Bn), u = [(Br * er[0] + Bn * eN[0]) / vl, (Br * er[1] + Bn * eN[1]) / vl], hl = R * 0.62, vL = f < -55 ? 0.40 : 0.54; ctx.save(); ctx.globalAlpha *= aR;
      M.line(ctx, [[p[0] - eN[0] * hl * 0.8, p[1] - eN[1] * hl * 0.8], [p[0] + eN[0] * hl, p[1] + eN[1] * hl]], "EN", 1.5); M.vec(ctx, p[0], p[1], p[0] + u[0] * R * vL, p[1] + u[1] * R * vL, "BL", null, {w: 3.2});
      var aN = Math.atan2(eN[1], eN[0]), aB = Math.atan2(u[1], u[0]), da = Math.atan2(Math.sin(aB - aN), Math.cos(aB - aN)); if (Math.abs(I) > 9){ M.angle(ctx, p[0], p[1], R * 0.33, aN, aN + da, "OR"); var mi = aN + da / 2; M.T(ctx, "*I*", p[0] + Math.cos(mi) * R * 0.47, p[1] + Math.sin(mi) * R * 0.47, {s: 20, c: "OR", a: "center"}); }
      var bx = p[0] + u[0] * R * vL, by = p[1] + u[1] * R * vL; if (f > 78 || f < -55) M.nomvec(ctx, "B", "", p[0] + u[0] * R * 0.3 + (f > 0 ? sd : -sd) * 15, p[1] + u[1] * R * 0.34, 19, "BL", "center"); else M.nomvec(ctx, "B", "", bx + u[0] * 13 + (Math.abs(f) <= 12 ? sd * 16 : 0), by + u[1] * 15 + (f > 12 ? -6 : Math.abs(f) <= 12 ? 14 : 0), 19, "BL", "center");
      ctx.restore(); if (on) M.pt(ctx, p[0], p[1], "VE", 6.5); else M.poi(ctx, p[0], p[1], "VE", 8, T0);
      M.T(ctx, "pôle Nord", cx + (sd > 0 ? -8 : 8), cy - R - 15, {s: 14.5, st: "i", c: "GR", a: sd > 0 ? "right" : "left"}); M.T(ctx, "équateur", cx - sd * (R + (mob ? 8 : 15)), cy - 11, {s: mob ? 13.5 : 14.5, st: "i", c: "GR", a: sd > 0 ? "right" : "left"});
      /* boussole d'inclinaison : cadran vertical, pied sur le sol */
      var zx = mob ? 82 : W * 0.235, r = mob ? 52 : 55, zy = 438 + r, ys = 572, q; M.sol(ctx, zx - r - 10, zx + r + 10, ys, "EN"); M.line(ctx, [[zx - 20, ys], [zx, zy + r], [zx + 20, ys]], "EN", 1.8); M.cercle(ctx, zx, zy, r, "EN", 1.8, true);
      for (q = 0; q < 36; q++){ var g = q * 10 * RD, k0 = q % 9 ? 5 : 9; M.line(ctx, [[zx + Math.cos(g) * r, zy + Math.sin(g) * r], [zx + Math.cos(g) * (r - k0), zy + Math.sin(g) * (r - k0)]], "EN", q % 9 ? 0.9 : 1.6); }
      M.line(ctx, [[zx - r + 11, zy], [zx + r - 11, zy]], "GR", 1.1, [5, 4]); var li = r - 13, e = 5.5, ct = Math.cos(th), st = Math.sin(th); if (!cache && Math.abs(th) > 0.12) M.angle(ctx, zx, zy, r * 0.44, 0, th, "OR"); if (!cache && Math.abs(th) > 0.3) M.T(ctx, "*I*", zx + Math.cos(th / 2) * r * 0.66, zy + Math.sin(th / 2) * r * 0.66, {s: 18, c: "OR", a: "center"});
      M.zone(ctx, function(x){ x.moveTo(zx - ct * li, zy - st * li); x.lineTo(zx - st * e, zy + ct * e); x.lineTo(zx + st * e, zy - ct * e); x.closePath(); }, "FD", 1); M.line(ctx, [[zx - st * e, zy + ct * e], [zx - ct * li, zy - st * li], [zx + st * e, zy - ct * e]], "EN", 1.3); M.zone(ctx, function(x){ x.moveTo(zx + ct * li, zy + st * li); x.lineTo(zx - st * e, zy + ct * e); x.lineTo(zx + st * e, zy - ct * e); x.closePath(); }, "EN", 1); M.pt(ctx, zx, zy, "EN", 2.4);
      M.T(ctx, "N", zx + ct * (r + 11), zy + st * (r + 11), {s: 15, st: "b", a: "center"});
      /* courbe I(φ) */
      var A = G.A = M.axes(ctx, {L: mob ? 176 : W * 0.49, R: W - 34, T: 452, B: 574, x0: -94, x1: 118, y0: -90, y1: 90, xt: [[-90, f < -68 ? null : "−90°"], [90, "90°"]], yt: [[-90, null], [90, "90°"]], nx: "*φ*", ny: "*I*", s: 14}); ctx.save(); ctx.globalAlpha *= aR; M.courbe(ctx, inc, A, -90, 90, "EN", 2.2); var px = A.X(f), py = A.Y(I); M.line(ctx, [[px, A.Y(0)], [px, py]], "VE", 1.6, [4, 3]); M.line(ctx, [[A.X(0), py], [px, py]], "OR", 1.6, [4, 3]); if (on) M.pt(ctx, px, py, "OR", 6); else M.poi(ctx, px, py, "OR", 7); ctx.restore();
      leg(ctx, W, H - 17, mob ? 14.5 : 15.5); V.end();
      var sl = Math.sin(fr * RD), cl = Math.abs(fr) === 90 ? 0 : Math.cos(fr * RD); ro.set(0, cache ? "?" : D.nz(inc(fr), 1) + " °"); ro.set(1, D.nz(BE * Math.sqrt(1 + 3 * sl * sl), 1) + " µT"); ro.set(2, D.nz(BE * cl, 1) + " µT"); ro.set(3, D.nz(2 * BE * sl, 1) + " µT");
      nt("Valeurs avec B ≈ 31 µT à l'équateur (ordre de grandeur réel). Inclinaison positive : le bout nord de l'aiguille plonge vers le sol. Aimant centré, aligné sur l'axe de la Terre : c'est un modèle."); }
    k.draw(function(){ if (!demo.on) f = +lat.value; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour = 1; } drive(demo.t); } var n = Math.max(1, Math.ceil(Math.min(dt, 0.1) / 0.01)), h = Math.min(dt, 0.1) / n, ci = demo.on && demo.t < 3.2 ? 0 : inc(f) * RD, i; for (i = 0; i < n; i++){ om += (-46 * (th - ci) - 4.2 * om) * h; th += om * h; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c01-boussole-terre> */

