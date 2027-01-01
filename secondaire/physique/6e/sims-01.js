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
  var g = 7; function rnd(){ g = (g * 16807) % 2147483647; return g / 2147483647; } LIM = []; for (i = 0; i < 9000 && LIM.length < 2500; i++){ var r = 17.5 * Math.sqrt(rnd()), th = rnd() * 6.2832, x = r * Math.cos(th), y = r * Math.sin(th), b = champ(x, y), B = Math.hypot(b[0], b[1]), pr = rnd(); if (Math.abs(x) < AL + 0.1 && Math.abs(y) < AE + 0.1) continue; if (pr > 0.16 + 0.62 * Math.pow(B, 0.42)) continue; var n = 2 + Math.floor(rnd() * 3 + Math.min(3, B * 1.2)), P = [[x, y]], j, h = 0.15; for (j = 0; j < n; j++){ b = champ(x, y); B = Math.hypot(b[0], b[1]); x += b[0] / B * h; y += b[1] / B * h; if (dansAimant(x, y)) break; P.push([x, y]); } if (P.length > 1) LIM.push({P: P, d: rnd(), a: rnd() * 3.14, k: Math.floor(rnd() * 3)}); }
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
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, drag = null, off = 0;
    var ang = k.slider("Orientation de l'aimant", 0, 355, 5, 0, "°", stop);
    var lines = k.toggle("Lignes de champ", true, stop), grid = k.toggle("Petites boussoles", true, stop), lim = k.toggle("Limaille de fer", false, stop);
    var demo = D.demo(k, function(){ lines.set(true); grid.set(true); lim.set(false); drive(0); }), ro = k.readouts(["Angle de l'aiguille", "Distance au centre", "Champ B"]), nt = D.note(k), A0 = 0, C = [0, -5.9], memo = {};
    function stop(){ demo.stop(); A0 = +ang.value; repousse(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function loc(p){ var a = A0 * Math.PI / 180, x = Math.cos(a), y = -Math.sin(a); return [p[0] * x + p[1] * y, -p[0] * y + p[1] * x]; }
    function glo(p){ var a = A0 * Math.PI / 180, x = Math.cos(a), y = -Math.sin(a); return [p[0] * x - p[1] * y, p[0] * y + p[1] * x]; }
    /* la boussole ne peut pas entrer dans l'aimant ni sortir de la feuille */
    function repousse(){ var q = loc(C), mx = AL + 1.55 - Math.abs(q[0]), my = AE + 1.55 - Math.abs(q[1]); if (mx > 0 && my > 0){ if (mx < my) q[0] += (q[0] < 0 ? -1 : 1) * mx; else q[1] += (q[1] < 0 ? -1 : 1) * my; C = glo(q); } if (G.u){ var lx = G.W / 2 / G.u - 2.1, ly = G.h2 / G.u - 1.8; C = [D.clamp(C[0], -lx, lx), D.clamp(C[1], -ly, ly)]; } }
    function surCh(u){ var n = CH.length - 1, z = D.clamp(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(z)); return [D.lerp(CH[i][0], CH[i + 1][0], z - i), D.lerp(CH[i][1], CH[i + 1][1], z - i)]; }
    function trajet(t){ return t < 20 ? D.ease(D.u(t, 3.5, 8.6)) : D.ease(D.u(t, 24.2, 27.6)); }
    function drive(t){ A0 = va(t, [[19, 0], [23, 360]]) % 360; ang.set(Math.round(A0 / 5) * 5 % 360); var d = surCh(0), f = surCh(1);
      if (t < 9) C = surCh(trajet(t)); else if (t < 12.1) C = f; else if (t < 13.4){ var w = D.ease(D.u(t, 12.1, 13.3)), R = D.lerp(Math.hypot(f[0], f[1]), 7, w), g0 = Math.atan2(f[1], f[0]), g1 = g0 < 0 ? 0 : 6.2832; C = [(R + 2.4 * Math.sin(Math.PI * w)) * Math.cos(D.lerp(g0, g1, w)), (R + 2.4 * Math.sin(Math.PI * w)) * Math.sin(D.lerp(g0, g1, w))]; } else if (t < 23) C = [va(t, [[16.1, 7], [16.8, 9]]), 0]; else if (t < 24.2){ var v = D.ease(D.u(t, 23, 24.1)); C = [D.lerp(9, d[0], v), D.lerp(0, d[1], v)]; } else C = surCh(trajet(t)); }
    var TI = [[0, "Où pointe la boussole ?"],
      [3.2, [["Du pôle "], ["Nord", "#c8372d"], [" vers le pôle "], ["Sud", "#1a5fa8"]], ["l'aiguille reste alignée sur son chemin", "l'aiguille suit son chemin"]],
      [9.2, "La limaille dessine les chemins", ["ces chemins s'appellent les lignes de champ", "ce sont les lignes de champ"]],
      [13.3, "Près du pôle : lignes serrées", ["champ intense : 4,8 mT à 7 cm du centre", "champ intense : 4,8 mT"]],
      [16.8, [["2 cm plus loin : "], ["3,1 fois moins", "#c8372d"]], ["1,5 mT à 9 cm : les lignes s'écartent", "1,5 mT : les lignes s'écartent"]],
      [19, "L'aimant tourne, tout suit"],
      [23.4, "Elle suit la ligne de champ", ["du pôle Nord vers le pôle Sud, partout autour de l'aimant", "du pôle Nord vers le pôle Sud"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ if (!G.u) return; var p = V.pt(q), x = (p.x - G.W / 2) / G.u, y = (p.y - G.cy) / G.u, l = loc([x, y]), surB = Math.hypot(x - C[0], y - C[1]) < 2.1, surA = Math.abs(l[0]) < AL + 0.7 && Math.abs(l[1]) < AE + 0.7, dans = Math.abs(y) < G.h2 / G.u;
      if (type === "move"){ c.cv.style.cursor = surB || surA ? "grab" : dans ? "pointer" : "default"; return; }
      if (type === "down"){ if (!dans) return; stop(); drag = surB ? "b" : surA ? "a" : "b"; if (drag === "a") off = Math.atan2(-y, x) * 180 / Math.PI - A0; }
      if (drag === "b"){ C = [x, y]; repousse(); } if (drag === "a" && type === "drag"){ A0 = ((Math.round((Math.atan2(-y, x) * 180 / Math.PI - off) / 5) * 5) % 360 + 360) % 360; ang.set(A0); repousse(); }
      if (type === "up") drag = null; render(); });
    /* ---- dessins ---- */
    function tete(ctx, W, big, small, al){ var P = typeof big === "string" ? [[big]] : big, s = W < 420 ? 23 : 27; D.card(ctx, 10, 10, W - 20, 72); while (s > 14 && D.segW(ctx, P, s) > W - 44) s -= 0.5; ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; D.seg(ctx, P, W / 2, small ? 36 : 46, s, "center", 900); if (small) D.fit(ctx, small, W / 2, 63, W - 40, {s: W < 420 ? 14.5 : 16, w: 700, c: D.MUT}); ctx.restore(); }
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
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), u = Math.min(W / 22, 24), y0 = 92, y1 = H - 92, cy = (y0 + y1) / 2, cx = W / 2, a = A0 * Math.PI / 180, i; G = {W: W, u: u, cy: cy, h2: (y1 - y0) / 2};
      if (!on) repousse(); var q = loc(C), b = champ(q[0], q[1]), lev = on ? 1 - D.ease(D.u(t, 0.35, 1.05)) : 0, B = Math.hypot(b[0], b[1]) * (1 - lev), d = Math.hypot(C[0], C[1]), ab = Math.atan2(b[1], b[0]) - a, bt = D.fx(B, B < 0.995 ? 2 : 1);
      if (on) tete(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.3) * (t < 16.8 ? 1 - D.u(t, 16, 16.2) : 1) : 1); else tete(ctx, W, [["Ici, le champ vaut "], [bt + " mT", "#c8372d"]], ["à " + D.nz(d, 1) + " cm du centre ; l'aiguille suit la ligne", "à " + D.nz(d, 1) + " cm du centre"]);
      D.card(ctx, 10, y0, W - 20, y1 - y0, 12); ctx.save(); D.rr(ctx, 10, y0, W - 20, y1 - y0, 12); ctx.clip();
      var aG = on ? Math.max(1 - D.u(t, 9.2, 9.9), D.u(t, 18.5, 19)) : grid.value ? 1 : 0, aM = on ? D.u(t, 9.3, 9.5) * (1 - D.u(t, 18.3, 18.9)) : lim.value ? 1 : 0, pL = on ? D.ease(D.u(t, 10.7, 12.3)) : 1, aL = on ? (t > 10.6 ? 1 : 0) : lines.value ? 1 : 0;
      function P(p){ var g = glo(p); return [cx + g[0] * u, cy + g[1] * u]; }
      /* limaille : tombe puis s'aligne */
      if (aM > 0) D.raw(ctx, function(){ var kx; for (kx = 0; kx < 3; kx++){ ctx.save(); ctx.translate(cx, cy); ctx.rotate(-a); ctx.scale(u, u); ctx.globalAlpha *= aM * [0.42, 0.6, 0.78][kx]; ctx.strokeStyle = dk ? "#aebbd0" : "#3a4453"; ctx.lineWidth = [1.1, 1.3, 1.5][kx] / u; ctx.lineCap = "round"; ctx.beginPath(); LIM.forEach(function(g){ if (g.k !== kx) return; var z = on ? D.u(t, 9.3 + g.d * 1.1, 9.75 + g.d * 1.1) : 1; if (z <= 0) return; var p = g.P; if (z >= 1){ ctx.moveTo(p[0][0], p[0][1]); for (var j = 1; j < p.length; j++) ctx.lineTo(p[j][0], p[j][1]); return; } var m = p[p.length >> 1], al = Math.atan2(p[p.length - 1][1] - p[0][1], p[p.length - 1][0] - p[0][0]) + g.a * (1 - z), y = m[1] - 3.2 * (1 - z) * (1 - z), l = 0.28; ctx.moveTo(m[0] - Math.cos(al) * l, y - Math.sin(al) * l); ctx.lineTo(m[0] + Math.cos(al) * l, y + Math.sin(al) * l); }); ctx.stroke(); ctx.restore(); } });
      /* lignes de champ, tracées du Nord vers le Sud */
      if (aL > 0) LIG.forEach(function(L){ var n = Math.max(2, Math.round(L.length * pL)), z = L.slice(0, n).map(P); D.line(ctx, z, "rgba(26,95,168,.62)", 1.9); [0.5].forEach(function(f){ var m = Math.round((L.length - 1) * f); if (L.length < 260 && Math.hypot(L[L.length - 1][0], L[L.length - 1][1]) > 20) m = Math.min(L.length - 2, 24); if (Math.hypot(L[0][0], L[0][1]) > 20) m = Math.max(1, L.length - 24); if (m < n - 1 && m > 0) D.arrow(ctx, z[Math.max(0, m - 3)][0], z[Math.max(0, m - 3)][1], z[Math.min(n - 1, m + 3)][0], z[Math.min(n - 1, m + 3)][1], "#1a5fa8", 2.2, 12); }); });
      var X = cx + C[0] * u, Y = cy + C[1] * u, Rb = u * 1.5, tr = null;
      D.raw(ctx, function(){ aimant(ctx, cx, cy, u, a, lev);
        /* petites boussoles */
        if (aG > 0){ var p0 = u * 2.7, r = p0 * 0.35, nx = Math.round((W / 2 - 18 - r) / p0), ny = Math.round((G.h2 - 9 - r) / p0), px = (W / 2 - 18 - r) / nx, py = (G.h2 - 9 - r) / ny, ix, iy; ctx.save(); ctx.globalAlpha *= aG; for (ix = -nx; ix <= nx; ix++) for (iy = -ny; iy <= ny; iy++){ var gx = ix * px, gy = iy * py, l = loc([gx / u, gy / u]), ex = Math.max(Math.abs(l[0]) - AL, 0), ey = Math.max(Math.abs(l[1]) - AE, 0); if (Math.hypot(ex, ey) < 1.05 || Math.hypot(cx + gx - X, cy + gy - Y) < Rb + r + 3) continue; var w = champ(l[0], l[1]), al = Math.atan2(w[1], w[0]) - a;
          if (on && t < 4){ var td = t - 0.75 - Math.hypot(gx, gy) / u * 0.035, df = Math.atan2(Math.sin(-Math.PI / 2 - al), Math.cos(-Math.PI / 2 - al)); al += td < 0 ? df : df * Math.exp(-2.1 * td) * Math.cos(7.5 * td); } else al += 0.02 * Math.sin(T0 * 3 + ix * 1.7 + iy * 2.3); petite(ctx, cx + gx, cy + gy, r, al); } ctx.restore(); }
        var ag = ab; if (on && t < 4){ var t2 = t - 1, d2 = Math.atan2(Math.sin(-Math.PI / 2 - ab), Math.cos(-Math.PI / 2 - ab)); ag += t2 < 0 ? d2 : d2 * Math.exp(-1.9 * t2) * Math.cos(6.5 * t2); } else ag += 0.012 * Math.sin(T0 * 4); G.ag = ag; });
      /* ligne qui passe par la grande boussole */
      if (on){ var f = trajet(t), ch = t > 3.5 && t < 9.9 || t > 24.2; if (ch){ tr = CH.slice(0, Math.max(2, Math.ceil(f * (CH.length - 1)) + 1)); tr[tr.length - 1] = surCh(f); } ctx.save(); ctx.globalAlpha *= t < 20 ? 1 - D.u(t, 9.4, 9.9) : 1; if (tr) D.line(ctx, tr.map(P), "#1a5fa8", 4); ctx.restore(); }
      else { var key = q[0].toFixed(3) + "/" + q[1].toFixed(3); if (memo.k !== key){ memo.k = key; memo.L = ligne(q[0], q[1]).filter(function(p){ return !dansAimant(p[0], p[1]); }); } D.line(ctx, memo.L.map(P), "#1a5fa8", 3.6); }
      /* distance au centre */
      var aD = on ? D.u(t, 13.3, 13.7) * (1 - D.u(t, 18.6, 19)) : drag === "b" ? 1 : 0; if (aD > 0 && d > 2){ ctx.save(); ctx.globalAlpha *= aD; var ux = C[0] / d, uy = C[1] / d, e0 = AE * u + 20, hz = on, xa = cx, ya = hz ? cy + e0 : cy, xb = hz ? X : X - ux * Rb, yb = hz ? cy + e0 : Y - uy * Rb; if (hz){ D.line(ctx, [[cx, cy], [cx, ya + 5]], "#0f7a5c", 1.3, [3, 3]); D.line(ctx, [[X, cy + Rb], [X, ya + 5]], "#0f7a5c", 1.3, [3, 3]); } D.line(ctx, [[xa, ya], [xb, yb]], "#0f7a5c", 2); if (hz){ D.arrow(ctx, xa + 20, ya, xa, ya, "#0f7a5c", 2, 9); D.arrow(ctx, xb - 20, yb, xb, yb, "#0f7a5c", 2, 9); D.tag(ctx, D.nz(d, 1) + " cm", (xa + xb) / 2, ya, {s: 14.5, c: "#0f7a5c"}); } ctx.restore(); }
      D.raw(ctx, function(){ grande(ctx, X, Y, Rb, G.ag); });
      if (!on){ D.appel(ctx, X, Y, Rb + 2, "#1a5fa8", T0); var pn = P([AL + 0.35, 0]); if (!S.studio || !dk) D.appel(ctx, pn[0], pn[1], 8, "#c8372d", T0 + 0.5); D.dot(ctx, pn[0], pn[1], "#c8372d", 7); }
      ctx.restore();
      /* jauge */
      D.card(ctx, 10, H - 82, W - 20, 72, 12); var gl = 26, gr = W - 26, gy0 = H - 47, mx = 5, X1 = function(v){ return D.lerp(gl, gr, D.clamp(v / mx, 0, 1)); };
      D.T(ctx, "champ à la grande boussole", gl, H - 64, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, bt + " mT", gr, H - 64, {s: 17, w: 900, c: "#c8372d", a: "right"});
      D.raw(ctx, function(){ D.rr(ctx, gl, gy0, gr - gl, 11, 5.5); ctx.fillStyle = dk ? "#26364f" : "#e3e8ef"; ctx.fill(); D.rr(ctx, gl, gy0, Math.max(11, X1(B) - gl), 11, 5.5); ctx.fillStyle = D.lin(ctx, gl, 0, gr, 0, [[0, "#f2a65a"], [1, "#c8372d"]]); ctx.fill(); });
      for (i = 0; i <= 5; i++) D.T(ctx, i === 5 ? "5 mT" : D.fx(i, 0), D.clamp(X1(i), gl, gr), H - 24, {s: 12.5, w: 700, c: D.MUT, a: i === 0 ? "left" : i === 5 ? "right" : "center"});
      V.end();
      var dg = ((-ab * 180 / Math.PI) % 360 + 360) % 360; ro.set(0, D.fx(Math.round(dg) % 360, 0) + " °"); ro.set(1, D.nz(d, 1) + " cm"); ro.set(2, bt + " mT");
      nt("Valeurs d'exemple : aimant droit de 10 cm, 1 mT à 10 cm du centre, sur l'axe. Le champ de la Terre (environ 0,05 mT) est négligé. Angle compté depuis la droite, dans le sens inverse des aiguilles d'une montre."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c01-aimant-boussoles> */

SFA.sim({
  id: "p6-c01-fil-boussoles", ch: "c01", tag: "Fil",
  titre: "Champ d'un fil et boussoles : l'effet d'Œrsted",
  resume: "Un courant dans un fil dévie les boussoles : calcule B = 2·10⁻⁷·I/r et compare au champ terrestre.",
  but: "Le fil est vu par-dessus, perpendiculaire à la feuille. Change l'intensité, la distance et le sens du courant. Les boussoles montrent la direction du champ total (fil + Terre).",
  aRetenir: "Un fil rectiligne crée des lignes de champ circulaires autour de lui : B = μ₀·I/(2π·r) = 2·10⁻⁷·I/r (SI). Le champ double si I double, il est divisé par 2 si r double. Le sens se trouve avec la règle de la main droite : pouce dans le sens du courant, doigts qui s'enroulent dans le sens du champ.",
  piege: "Le champ du fil n'est pas dirigé vers le fil ni le long du fil : il est tangent à des cercles. Et si le champ du fil est plus faible que celui de la Terre (≈ 19 µT en horizontal chez nous), la boussole ne bascule pas : elle dévie seulement.",
  build: function(k, S){
    var c = k.canvas(350), g = k.canvas(190), P = S.draw.palette, Pm = PH6;
    var I = k.slider("Intensité I", 0, 20, 0.5, 10, "A");
    var r = k.slider("Distance r au fil (ou glisse sur le dessin)", 1, 20, 0.5, 5, "cm");
    var sens = k.seg("Sens du courant", [["out", "⊙ vers toi"], ["in", "⊗ vers la feuille"]], "out");
    var terre = k.toggle("Tenir compte du champ terrestre (≈ 19 µT vers le nord)", true);
    var ro = k.readouts(["B du fil", "Déviation de la boussole nord", "B du fil / B terrestre horizontal"]);
    var BH = 19, geo = {}, tm = 0;
    function Bw(i, rr){ return 20 * i / rr; }  /* µT, r en cm */
    var lp = k.loop(function(dt){ tm += dt; k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "crosshair";
    c.pointer(function(t, p){ if (t === "move" || t === "up" || !geo.cx) return; var d = Math.sqrt(Math.pow(p.x - geo.cx, 2) + Math.pow(p.y - geo.cy, 2)); r.set(Math.round(Math.max(1, Math.min(20, (d - 20) / (geo.scale - 20) * 20)) * 2) / 2); k.redraw(); });
    k.draw(function(){
      c.clear(); g.clear(); Pm.bg(c, "#f8fafd", "#e9eff7");
      var ctx = c.ctx, cx = c.W / 2, cy = c.H / 2, sg = sens.value === "out" ? 1 : -1;
      var scale = Math.min(c.W, c.H) / 2 - 22, rp = r.value / 20 * (scale - 20) + 20; geo.cx = cx; geo.cy = cy; geo.scale = scale;
      var b = Bw(I.value, r.value);
      /* lignes de champ : cercles avec flèches qui tournent */
      [1, 2, 3, 4].forEach(function(j){ var rr = 20 + (scale - 20) * j / 4; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.strokeStyle = "rgba(31,75,158,.22)"; ctx.lineWidth = 1.4; ctx.stroke();
        for (var q = 0; q < 6; q++){ var an = (q / 6) * 2 * Math.PI + sg * tm * 0.5 * Math.min(2, 0.2 + I.value / 10) / Math.sqrt(j), ax_ = cx + rr * Math.cos(an), ay = cy - rr * Math.sin(an), tdx = -Math.sin(an) * sg, tdy = -Math.cos(an) * sg; S.draw.arrow(c, ax_ - tdx * 4, ay - tdy * 4, ax_ + tdx * 4, ay + tdy * 4, "rgba(31,75,158,.5)", 1.6); } });
      ctx.beginPath(); ctx.arc(cx, cy, rp, 0, 7); ctx.strokeStyle = "rgba(31,75,158,.8)"; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]);
      /* fil */
      S.draw.glow(c, cx, cy, 34, "#e0861a", Math.min(0.5, I.value / 40));
      var fg = ctx.createRadialGradient(cx - 3, cy - 3, 2, cx, cy, 13); fg.addColorStop(0, "#f1c58a"); fg.addColorStop(1, "#b56a14"); ctx.beginPath(); ctx.arc(cx, cy, 13, 0, 7); ctx.fillStyle = fg; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 2; ctx.stroke();
      if (sg > 0){ S.draw.dot(c, cx, cy, 4, P.ink); } else { S.draw.line(c, cx - 6, cy - 6, cx + 6, cy + 6, P.ink, 2.5); S.draw.line(c, cx - 6, cy + 6, cx + 6, cy - 6, P.ink, 2.5); }
      /* boussoles sur le cercle de rayon r */
      for (var j = 0; j < 8; j++){
        var th = j * Math.PI / 4 + Math.PI / 2, px = cx + rp * Math.cos(th), py = cy - rp * Math.sin(th);
        var tx = -Math.sin(th) * sg, ty = -Math.cos(th) * sg, vx = tx * b, vy = ty * b;
        if (terre.value){ vy += -BH; }
        var l = Math.sqrt(vx * vx + vy * vy); if (l < 1e-9){ vx = 0; vy = -1; l = 1; }
        ctx.save(); ctx.translate(px, py); ctx.beginPath(); ctx.arc(0, 0, 19, 0, 7); ctx.fillStyle = "rgba(255,255,255,.92)"; ctx.fill(); ctx.strokeStyle = "#9aa6b6"; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.rotate(Math.atan2(vy, vx));
        ctx.fillStyle = P.red; ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(0, -5); ctx.lineTo(0, 5); ctx.closePath(); ctx.fill();
        ctx.fillStyle = P.acc; ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(0, -5); ctx.lineTo(0, 5); ctx.closePath(); ctx.fill(); ctx.restore();
        S.draw.dot(c, px, py, 2.2, "#fff");
      }
      /* boussole du nord : déviation */
      var dev = Math.atan(b / BH) * 180 / Math.PI;
      S.draw.label(c, "Nord ↑", cx + rp * 0 + 0, cy - rp - 30, {color: P.grey, size: 11});
      if (terre.value) S.draw.label(c, "δ = " + S.fmt(dev, 0) + " °", cx + 40, cy - rp - 2, {color: P.red, size: 11.5, align: "left"});
      S.draw.legend(c, [[P.red, "pôle Nord de l'aiguille"], [P.acc, "pôle Sud"], ["rgba(31,75,158,.6)", "lignes de champ"]], 8, 8, {});
      S.draw.label(c, "B = " + S.fmt(b, 1) + " µT à " + S.fmt(r.value, 1) + " cm", c.W - 10, c.H - 14, {color: P.acc, size: 12, align: "right"});
      ro.set(0, S.fmt(b, 1) + " µT"); ro.set(1, terre.value ? S.fmt(dev, 0) + " °" : "—"); ro.set(2, S.fmt(b / BH, 2));
      /* graphe B(r) */
      var ymax = Math.max(40, Math.ceil(20 * I.value / 1 / 10) * 10);
      var ax = S.draw.axes(g, {x0: 0, x1: 20, y0: 0, y1: ymax, xl: "r (cm)", yl: "B (µT)", l: 52, t: 22});
      S.draw.fn(g, ax, function(x){ return x < 0.2 ? NaN : Bw(I.value, x); }, P.acc);
      S.draw.line(g, ax.L, ax.Y(BH), ax.R, ax.Y(BH), P.amber, 1.5, [5, 4]);
      S.draw.label(g, "champ terrestre horizontal ≈ 19 µT", ax.R - 4, Math.max(ax.T + 12, ax.Y(BH) - 14), {size: 11.5, color: P.amber, align: "right"});
      S.draw.dot(g, ax.X(r.value), ax.Y(b), 6, P.red);
    });
    k.note("Tangente de la déviation : tan δ = B<sub>fil</sub> / B<sub>horizontal terrestre</sub> (au point situé au nord du fil).");
  }
});

SFA.sim({
  id: "p6-c01-solenoide", ch: "c01", tag: "Bobine",
  titre: "Le solénoïde : B = μ₀·N·I/L et le noyau de fer",
  resume: "Spires, courant, longueur, noyau de fer : une bobine devient un électroaimant. Fais-la tourner en 3D et relève le défi.",
  but: "Glisse sur la bobine pour la faire tourner en 3D. Règle N, I et L, puis ajoute un noyau de fer doux : les lignes de champ, le pôle Nord et le graphe B(I) se mettent à jour. Défi : atteins une valeur de B précise.",
  aRetenir: "À l'intérieur d'un long solénoïde, le champ est quasi uniforme : B = μ₀·(N/L)·I avec μ₀ = 4π·10⁻⁷ T·m/A. Un noyau de fer doux multiplie B par plusieurs centaines (jusqu'à saturation) : c'est le principe de l'électroaimant. La face qui, vue de face, est parcourue dans le sens anti-horaire est un pôle Nord.",
  piege: "B dépend du nombre de spires par mètre (N/L), pas de N seul : 200 spires étalées sur 40 cm font deux fois moins de champ que sur 20 cm. Modèle simplifié : solénoïde long, la saturation du fer est représentée par un plafond lisse vers 1,6 T.",
  build: function(k, S){
    var c = k.canvas(300), g = k.canvas(200), P = S.draw.palette, Pm = window.PH6, MU0 = 4 * Math.PI * 1e-7;
    var N = k.slider("Nombre de spires N", 50, 1000, 50, 400, "");
    var I = k.slider("Intensité I", 0, 5, 0.1, 2, "A");
    var L = k.slider("Longueur L", 10, 40, 1, 20, "cm");
    var fer = k.toggle("Noyau de fer doux (μr ≈ 300)", false);
    var sens = k.seg("Vu de la droite, le courant tourne", [["ccw", "↺ anti-horaire"], ["cw", "↻ horaire"]], "ccw");
    var st = {a: -0.55, b: 0.32}, goal = null, t = 0, spin = true;
    k.button("Défi : obtiens un champ précis", function(){ var tg = [5, 8, 12, 20, 30][Math.floor(Math.random() * 5)]; goal = tg; fer.set(false); N.set(200); I.set(1); L.set(20); }, true);
    var ro = k.readouts(["Spires par mètre", "B au centre", "B ÷ champ terrestre (≈ 0,05 mT)"]);
    var nt = k.note("Glisse sur le dessin pour tourner la bobine.");
    function B(i, n, l, iron){
      var b0 = MU0 * (n / (l / 100)) * i;
      if (!iron) return b0;
      var bs = 1.6; return bs * Math.tanh(300 * b0 / bs);
    }
    var lp = k.loop(function(dt){ t += dt; if (spin) st.a += dt * 0.05; k.redraw(); }); lp.play();
    Pm.orbit(c, st, function(){ k.redraw(); }, function(){ spin = false; });
    k.draw(function(){
      c.clear(); g.clear(); Pm.bg(c); var ctx = c.ctx, W = c.W, H = c.H, b = B(I.value, N.value, L.value, fer.value);
      var north = sens.value === "ccw" ? 1 : -1, Lw = 1.3 + 1.7 * (L.value - 10) / 30, Rw = 0.42, sc = Math.min(W * 0.2, H * 0.42, 110) * 1.0;
      var pr = Pm.cam(st, sc, W / 2, H * 0.5 + 6, 6), zc = pr(0, 0, 0)[2];
      var turns = Math.max(5, Math.min(26, Math.round(N.value / 40))), seg = turns * 16, back = [], front = [], i;
      function hp(s){ var x = -Lw / 2 + Lw * s, ph = s * turns * 2 * Math.PI * north * -1; return [x, Rw * Math.cos(ph), Rw * Math.sin(ph), ph]; }
      var pts = []; for (i = 0; i <= seg; i++){ var h = hp(i / seg), q = pr(h[0], h[1], h[2]); pts.push({p: q, z: q[2], x: h[0], ph: h[3]}); }
      /* axe et fils de sortie */
      var endL = pr(-Lw / 2, 0, 0), endR = pr(Lw / 2, 0, 0);
      /* noyau de fer (cylindre) */
      if (fer.value){
        var ring = function(x){ var a = []; for (var q = 0; q <= 40; q++){ var ph = q / 40 * 2 * Math.PI; a.push(pr(x, Rw * 0.78 * Math.cos(ph), Rw * 0.78 * Math.sin(ph))); } return a; };
        var r1 = ring(-Lw / 2 - 0.08), r2 = ring(Lw / 2 + 0.08);
        ctx.beginPath(); r1.forEach(function(p, q){ q ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); for (i = r2.length - 1; i >= 0; i--) ctx.lineTo(r2[i][0], r2[i][1]); ctx.closePath();
        var cg = ctx.createLinearGradient(0, H * 0.3, 0, H * 0.7); cg.addColorStop(0, "#d3d8e0"); cg.addColorStop(1, "#8f99a8"); ctx.fillStyle = cg; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
        [r1, r2].forEach(function(r){ ctx.beginPath(); r.forEach(function(p, q){ q ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.strokeStyle = "rgba(19,35,58,.5)"; ctx.lineWidth = 1.2; ctx.stroke(); });
      }
      function drawHelix(isFront){
        ctx.lineCap = "round"; ctx.lineWidth = isFront ? 3.2 : 2.2;
        for (var j = 0; j < seg; j++){ var a = pts[j], b2 = pts[j + 1], zf = (a.z + b2.z) / 2 >= zc; if (zf !== isFront) continue;
          ctx.strokeStyle = isFront ? P.amber : Pm.mix("#c26a0c", "#ffffff", 0.55); ctx.beginPath(); ctx.moveTo(a.p[0], a.p[1]); ctx.lineTo(b2.p[0], b2.p[1]); ctx.stroke(); }
      }
      /* lignes de champ : boucles extérieures */
      var Bs = I.value > 0 ? 1 : 0, nx = north;
      function loop3(psi, ext){
        var arr = []; for (var q = 0; q <= 40; q++){ var th = q / 40 * Math.PI, X = nx * (Lw / 2 + 0.25) * Math.cos(th), rho = (Rw + ext) * Math.sin(th); arr.push(pr(X, rho * Math.cos(psi), rho * Math.sin(psi))); }
        return arr;
      }
      /* boucles : de N vers S à l'extérieur */
      var loops = []; [0, 1.57, 3.14, 4.71].forEach(function(ps){ [0.35, 0.75].forEach(function(ex){ loops.push(loop3(ps, ex)); }); });
      function drawLoops(isFront){
        if (!Bs) return;
        loops.forEach(function(arr){ var mid = arr[20], fr = mid[2] >= zc; if (fr !== isFront) return;
          ctx.beginPath(); arr.forEach(function(p, q){ q ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.strokeStyle = isFront ? "rgba(31,75,158,.55)" : "rgba(31,75,158,.22)"; ctx.lineWidth = 1.7; ctx.stroke();
          /* flèche vers le pôle Sud (le long de la boucle : de N vers S à l'extérieur) */
          var a = arr[19], b3 = arr[22]; S.draw.arrow(c, a[0], a[1], b3[0], b3[1], isFront ? "rgba(31,75,158,.9)" : "rgba(31,75,158,.45)", 2); });
      }
      drawLoops(false); drawHelix(false);
      /* champ intérieur : flèches le long de l'axe, de S vers N */
      if (Bs){ var ww = 0.5 + Math.min(1.2, Math.log10(1 + b * 1000) * 0.55); [-0.18, 0, 0.18].forEach(function(o, j){ var a1 = pr(-nx * Lw * 0.38, o, 0), a2 = pr(nx * Lw * 0.38, o, 0); S.draw.arrow(c, a1[0], a1[1], a2[0], a2[1], "rgba(31,75,158,.95)", 1.4 + ww * 1.2); }); }
      drawHelix(true); drawLoops(true);
      /* fils vers la source */
      var wa = pr(-Lw / 2, Rw, 0), wb = pr(Lw / 2, Rw * Math.cos(turns * 2 * Math.PI * north * -1), Rw * Math.sin(turns * 2 * Math.PI * north * -1));
      /* pôles */
      var pN = pr(nx * (Lw / 2 + 0.5), 0, 0), pS = pr(-nx * (Lw / 2 + 0.5), 0, 0);
      S.draw.label(c, "N", pN[0], pN[1], {color: P.red, size: 17}); S.draw.label(c, "S", pS[0], pS[1], {color: P.acc, size: 17});
      S.draw.label(c, "L = " + S.fmt(L.value, 0) + " cm · N = " + N.value, W / 2, H - 14, {color: P.ink, size: 12});
      ro.set(0, S.fmt(N.value / (L.value / 100), 0) + " m⁻¹");
      ro.set(1, b >= 0.1 ? S.fmt(b, 2) + " T" : S.fmt(b * 1000, 2) + " mT");
      ro.set(2, S.fmt(b / 48e-6, 0));
      if (goal !== null){ var ok = Math.abs(b * 1000 - goal) <= goal * 0.05; nt.set("<b>Défi :</b> règle N, I et L pour obtenir B = " + goal + " mT (à 5 % près). " + (ok ? "Réussi : B = " + S.fmt(b * 1000, 2) + " mT, avec " + S.fmt(N.value / (L.value / 100), 0) + " spires par mètre et " + S.fmt(I.value, 1) + " A." : "Actuellement : " + S.fmt(b * 1000, 2) + " mT. Rappel : B = μ₀·(N/L)·I."), ok ? "ok" : "warn"); }
      /* graphe B(I) */
      var bmax = Math.max(0.01, B(5, N.value, L.value, fer.value) * 1.05, B(5, N.value, L.value, false) * 1.05);
      var ax = S.draw.axes(g, {x0: 0, x1: 5, y0: 0, y1: bmax * 1000, xl: "I (A)", yl: "B (mT)", l: 54, t: 22});
      S.draw.fn(g, ax, function(i2){ return B(i2, N.value, L.value, false) * 1000; }, P.acc, 2.8);
      if (fer.value) S.draw.fn(g, ax, function(i2){ return B(i2, N.value, L.value, true) * 1000; }, P.red, 2.8, [6, 4]);
      if (goal !== null && !fer.value) S.draw.line(g, ax.L, ax.Y(goal), ax.R, ax.Y(goal), P.green, 1.6, [5, 4]);
      S.draw.legend(g, fer.value ? [[P.acc, "sans noyau"], [P.red, "avec noyau de fer", true]] : [[P.acc, "sans noyau"]], g.W - 10, g.H - (fer.value ? 78 : 60), {align: "right"});
      S.draw.dot(g, ax.X(I.value), ax.Y(b * 1000), 7, fer.value ? P.red : P.acc);
    });
  }
});

SFA.sim({
  id: "p6-c01-boussole-terre", ch: "c01", tag: "Niche · Terre",
  titre: "Une boussole qui plonge : l'inclinaison du champ terrestre",
  resume: "Glisse la boussole sur la Terre, du pôle à l'équateur : le champ s'incline de 90° à 0°. Défi : retrouve une inclinaison donnée.",
  but: "Fais glisser le point rouge autour de la Terre (ou règle la latitude). La boussole d'inclinaison montre l'angle entre l'aiguille et l'horizontale. Lance le défi pour trouver la latitude qui donne une inclinaison imposée.",
  aRetenir: "La Terre agit comme un énorme aimant. Aux pôles le champ est vertical (inclinaison 90°), à l'équateur il est horizontal (0°). Dans le modèle du dipôle : tan I = 2·tan φ. Chez nous, I ≈ 66° : une boussole ordinaire ne montre que la composante horizontale.",
  piege: "Le « pôle Nord magnétique » situé près du pôle Nord géographique est, physiquement, un pôle SUD d'aimant : c'est lui qui attire le pôle Nord de l'aiguille. Modèle du dipôle centré simplifié : le champ réel est irrégulier et les pôles se déplacent.",
  build: function(k, S){
    var c = k.canvas(520), P = S.draw.palette, Pm = window.PH6;
    var lat = k.slider("Latitude magnétique φ", -90, 90, 1, 50, "°");
    var side = 1, goal = null, tried = false;
    k.button("Équateur", function(){ lat.set(0); }); k.button("Lille (≈ 50°)", function(){ lat.set(50); }); k.button("Pôle Nord", function(){ lat.set(90); });
    k.button("Défi : trouve l'inclinaison…", function(){ var c0 = [20, 35, 45, 60, 72, -40, -65]; goal = c0[Math.floor(Math.random() * c0.length)]; tried = false; }, true);
    var ro = k.readouts(["Inclinaison I", "Champ total", "Composante horizontale", "Composante verticale"]);
    var nt = k.note("Valeurs avec B<sub>équateur</sub> ≈ 31 µT (ordre de grandeur réel). Inclinaison positive = l'aiguille plonge vers le sol.");
    var geo = {};
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "pointer";
    c.pointer(function(t, p){
      if (t === "move" || t === "up") return;
      var dx = p.x - geo.cx, dy = p.y - geo.cy; if (dx * dx + dy * dy < 9) return;
      side = dx < 0 ? -1 : 1; lat.set(Math.round(Math.atan2(-dy, Math.abs(dx)) * 180 / Math.PI)); tried = true; k.redraw();
    });
    function inclin(l){ return Math.atan(2 * Math.tan(l)) * 180 / Math.PI; }
    k.draw(function(){
      c.clear(); Pm.bg(c); var ctx = c.ctx, W = c.W, H = c.H, wide = W >= 560;
      var Re = Math.min(W * 0.165, H * 0.2);
      var cx = W / 2, cy = H * 0.27; geo.cx = cx; geo.cy = cy;
      var l = lat.value * Math.PI / 180, absl = Math.abs(l), sd = side;
      function pt(r, la){ return [cx + sd * r * Math.cos(la), cy - r * Math.sin(la)]; }
      /* lignes de champ du dipôle (r = r0·cos²λ), des deux côtés */
      [1.5, 2.1, 2.8].forEach(function(r0){ [1, -1].forEach(function(s2){
        ctx.beginPath(); var st = false;
        for (var la = -1.52; la <= 1.52; la += 0.02){ var r = r0 * Re * Math.cos(la) * Math.cos(la); if (r < Re * 1.01) { st = false; continue; } var x = cx + s2 * r * Math.cos(la), y = cy - r * Math.sin(la); if (!st){ ctx.moveTo(x, y); st = true; } else ctx.lineTo(x, y); }
        ctx.strokeStyle = "rgba(31,75,158,.30)"; ctx.lineWidth = 1.5; ctx.stroke();
      }); });
      /* flèches de sens sur une ligne (de S vers N de l'aimant : sortent près de l'équateur, rentrent au pôle Nord géographique) */
      [1, -1].forEach(function(s2){ var r0 = 2.1, la = 0.55, r = r0 * Re * Math.cos(la) * Math.cos(la), x = cx + s2 * r * Math.cos(la), y = cy - r * Math.sin(la);
        /* tangente (vers le nord géographique en haut) : dérivée de (r cos la, r sin la) par rapport à la */
        var dr = -2 * r0 * Re * Math.cos(la) * Math.sin(la), tx = dr * Math.cos(la) - r * Math.sin(la), ty = dr * Math.sin(la) + r * Math.cos(la), tl = Math.hypot(tx, ty);
        /* sur la ligne, le champ va de l'équateur vers le pôle Nord géographique pour la branche supérieure : sens de la croissance de la ... non : à l'extérieur il va du pôle Sud géographique vers le Nord */
        var ux = s2 * tx / tl, uy = -ty / tl; S.draw.arrow(c, x - ux * 7, y - uy * 7, x + ux * 7, y + uy * 7, "rgba(31,75,158,.75)", 2); });
      /* Terre */
      var gr = ctx.createRadialGradient(cx - Re * 0.35, cy - Re * 0.4, Re * 0.1, cx, cy, Re * 1.05); gr.addColorStop(0, "#d9ecfa"); gr.addColorStop(0.6, "#8fc1e6"); gr.addColorStop(1, "#4f8fc4");
      ctx.beginPath(); ctx.arc(cx, cy, Re, 0, 7); ctx.fillStyle = gr; ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, Re, 0, 7); ctx.clip();
      ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1;
      for (var q = -60; q <= 60; q += 30){ var yy = cy - Re * Math.sin(q * Math.PI / 180); ctx.beginPath(); ctx.moveTo(cx - Re, yy); ctx.lineTo(cx + Re, yy); ctx.stroke(); }
      ctx.restore(); ctx.beginPath(); ctx.arc(cx, cy, Re, 0, 7); ctx.lineWidth = 2.2; ctx.strokeStyle = P.ink; ctx.stroke();
      /* aimant intérieur : pôle S (bleu) en haut, pôle N (rouge) en bas */
      Pm.magnet(c, cx, cy, Re * 1.25, Re * 0.34, Math.PI / 2, {letters: true});
      S.draw.text(c, "Nord géographique", cx, cy - Re - 14, {size: 12.5, color: P.ink});
      /* ligne de champ passant par le point */
      if (absl > 0.12 && absl < 1.55){
        var r0 = Re / (Math.cos(l) * Math.cos(l)); ctx.beginPath(); var s3 = false;
        for (var la2 = -absl; la2 <= absl + 1e-9; la2 += 0.01){ var rr = r0 * Math.cos(la2) * Math.cos(la2), pp2 = pt(rr, la2); if (!s3){ ctx.moveTo(pp2[0], pp2[1]); s3 = true; } else ctx.lineTo(pp2[0], pp2[1]); }
        ctx.strokeStyle = P.acc; ctx.lineWidth = 2.6; ctx.stroke();
      }
      /* point, horizontale locale et aiguille */
      var pp = pt(Re, l), er = [sd * Math.cos(l), -Math.sin(l)], eN = [-sd * Math.sin(l), -Math.cos(l)];
      var Br = -2 * Math.sin(l), Bn = Math.cos(l), vx = Br * er[0] + Bn * eN[0], vy = Br * er[1] + Bn * eN[1], vl = Math.hypot(vx, vy), ux = vx / vl, uy = vy / vl, nl = Re * 0.62;
      S.draw.line(c, pp[0] - eN[0] * nl, pp[1] - eN[1] * nl, pp[0] + eN[0] * nl, pp[1] + eN[1] * nl, P.grey, 1.5, [3, 3]);
      S.draw.line(c, pp[0] - ux * nl * 0.6, pp[1] - uy * nl * 0.6, pp[0], pp[1], P.acc, 5);
      S.draw.arrow(c, pp[0], pp[1], pp[0] + ux * nl * 0.7, pp[1] + uy * nl * 0.7, P.red, 5);
      S.draw.dot(c, pp[0], pp[1], 7, P.red);
      var incl = Math.abs(lat.value) === 90 ? (lat.value > 0 ? 90 : -90) : inclin(l);
      var bt = 31 * Math.sqrt(1 + 3 * Math.sin(l) * Math.sin(l)), bh = 31 * Math.cos(l), bv = 2 * 31 * Math.sin(l);
      S.draw.label(c, "φ = " + S.fmt(lat.value, 0) + " °", pp[0] + sd * (Re * 0.35 + 36), pp[1] + (pp[1] < cy ? -18 : 18), {color: P.red, size: 12.5});
      /* boussole d'inclinaison (zoom) */
      var R2 = Math.min(74, W * 0.19), bx = W / 2, by = H - R2 - 48;
      S.draw.panel(c, bx - R2 - 14, by - R2 - 30, 2 * R2 + 28, 2 * R2 + 56, {title: "Inclinaison (nord à droite)"});
      ctx.beginPath(); ctx.arc(bx, by, R2, 0, 7); var g2 = ctx.createRadialGradient(bx, by - R2 * 0.3, R2 * 0.1, bx, by, R2); g2.addColorStop(0, "#fff"); g2.addColorStop(1, "#e3ebf5"); ctx.fillStyle = g2; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = P.ink; ctx.stroke();
      S.draw.line(c, bx - R2 * 0.92, by, bx + R2 * 0.92, by, P.grey, 1.5, [4, 4]);
      /* aiguille : angle I sous l'horizontale (I > 0 : plonge) */
      var ia = incl * Math.PI / 180, nx = Math.cos(ia), ny = Math.sin(ia);
      S.draw.line(c, bx - nx * R2 * 0.72, by - ny * R2 * 0.72, bx, by, P.acc, 6);
      S.draw.arrow(c, bx, by, bx + nx * R2 * 0.8, by + ny * R2 * 0.8, P.red, 6);
      ctx.beginPath(); ctx.arc(bx, by, R2 * 0.38, 0, ia, ia < 0); ctx.strokeStyle = P.amber; ctx.lineWidth = 3; ctx.stroke();
      S.draw.dot(c, bx, by, 4, "#fff");
      S.draw.label(c, "I = " + S.fmt(incl, 0) + " °", bx, by + R2 + 18, {color: P.amber, size: 13});
      ro.set(0, S.fmt(incl, 1) + " °"); ro.set(1, S.fmt(bt, 1) + " µT"); ro.set(2, S.fmt(bh, 1) + " µT"); ro.set(3, S.fmt(bv, 1) + " µT");
      /* défi */
      if (goal !== null){
        var ok = Math.abs(incl - goal) <= 1.5;
        nt.set("<b>Défi :</b> place la boussole là où l'inclinaison vaut <b>" + S.fmt(goal, 0) + " °</b> (à 1,5° près)." + (tried ? (ok ? " Bravo : φ = " + S.fmt(lat.value, 0) + " ° convient." : " Pour l'instant : I = " + S.fmt(incl, 1) + " °. Rappel : tan I = 2·tan φ.") : ""), ok && tried ? "ok" : "warn");
      }
      Pm.hint(c, "Glisse sur le dessin pour déplacer la boussole");
    });
  }
});

