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
/* Chapitre 2 · Force de Lorentz et force de Laplace */
/* <v8 p6-c02-particule-champ> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : deux charges partent ensemble, l'une deux fois plus vite que l'autre ; elles bouclent leur tour en même temps */
var M = D.M, H = 620, SUP = function(n){ return "10^{" + n + "}"; };
SFA.sim({
  id: "p6-c02-particule-champ", ch: "c02", tag: "Classique",
  titre: "Une charge dans un champ magnétique uniforme",
  resume: "Deux électrons partent ensemble, l'un deux fois plus vite : son cercle est deux fois plus grand, mais ils bouclent leur tour en même temps.",
  but: "Choisis la particule, la vitesse et le champ (entrant ⊗ ou sortant ⊙). Tire le point vert pour agrandir le cercle : la vitesse suit. Compare avec une charge deux fois plus rapide : qui finit son tour en premier ?",
  aRetenir: "F = |q|·v·B·sin θ, perpendiculaire à v et à B (règle de la main droite pour q > 0, sens inversé pour q < 0). Pour v ⟂ B : trajectoire circulaire de rayon r = m·v/(|q|·B). La période T = 2π·m/(|q|·B) ne dépend pas de la vitesse.",
  piege: "La force magnétique ne travaille pas : elle ne peut ni accélérer ni ralentir la particule, seulement la dévier. Une charge immobile (v = 0) ne subit aucune force magnétique. Regarde l'échelle sous le dessin : pour la même vitesse, le cercle du proton est 1 836 fois plus grand que celui de l'électron. Le mouvement est montré au ralenti.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.8, T0 = 0, G = {}, drag = false, ph = 0, ech = 3.5e-3, N = 3.5e-3, P0 = 4.4;
    var parts = {e: {n: "Électron", m: 9.109e-31, q: -1.602e-19}, p: {n: "Proton", m: 1.6726e-27, q: 1.602e-19}, a: {n: "Particule α", m: 6.6447e-27, q: 3.204e-19}};
    var sel = k.seg("Particule", [["e", "Électron"], ["p", "Proton"], ["a", "Particule α"]], "e", stop), v = k.slider("Vitesse v", 0.5, 10, 0.5, 3, "·10⁶ m/s", stop), B = k.slider("Champ B", 1, 100, 1, 10, "mT", stop), dirB = k.seg("Sens de B", [["in", "⊗ entrant"], ["out", "⊙ sortant"]], "in", stop), duo = k.toggle("Ajouter une charge deux fois plus rapide", true, stop);
    var demo = D.demo(k, function(){ sel.set("e"); v.set(3); dirB.set("in"); duo.set(true); N = ech = 3.5e-3; drive(0); }), ro = k.readouts(["Rayon r", "Période T", "Sens de rotation"]), nt = D.note(k), st = {B: 10, lap: 0, tours: 0};
    function stop(){ if (demo.on){ B.set(Math.round(st.B)); ph = st.lap; } demo.stop(); }
    /* ---- démo : départs à 0,2 ; 6 ; 16 (champ doublé) ; 23,4 s ; lap = fraction de tour ---- */
    function drive(t){ var b = 10, l = 0; if (t < 6) l = D.clamp((t - 0.2) / P0, 0, 1); else if (t < 14.8) l = (t - 6) / P0; else if (t < 16){ l = 2; b = D.lerp(10, 20, D.ease(D.u(t, 14.9, 15.8))); } else if (t < 22.6){ b = 20; l = (t - 16) / (P0 / 2); } else if (t < 23.4){ l = 0; b = D.lerp(20, 10, D.ease(D.u(t, 22.6, 23.3))); } else l = (t - 23.4) / P0;
      st = {B: b, lap: l}; var bb = Math.round(b); if (+B.value !== bb) B.set(bb); }
    var TI = [[0, "Qui finit son tour en premier ?", null],
      [4.6, [["Égalité : "], ["3,57 ns", "RO"]], ["deux fois plus vite, mais le cercle est deux fois plus grand", "deux fois plus vite, cercle deux fois plus grand"]],
      [8.4, [["Vitesse × 2", "BL"], [" : "], ["rayon × 2", "VE"]], ["1,71 mm, puis 3,41 mm : tout petits cercles"]],
      [11.7, [["La "], ["force", "OR"], [" dévie la charge"]], ["toujours perpendiculaire : la vitesse garde sa valeur", "perpendiculaire : la vitesse garde sa valeur"]],
      [14.8, "Et si on double le champ ?", null],
      [18.2, [["Champ × 2 : "], ["durée ÷ 2", "RO"]], ["un tour en 1,79 ns, et des cercles deux fois plus petits", "1,79 ns, cercles deux fois plus petits"]],
      [22.6, [["Ils finissent toujours "], ["ensemble", "RO"]], ["dans la durée d'un tour, la vitesse n'apparaît pas", "la vitesse n'est pas dans la formule"]]];
    function sig(x){ return D.fx(x, x >= 99.95 ? 0 : x >= 9.995 ? 1 : 2); }
    function len(m){ return m >= 0.9995 ? sig(m) + " m" : m >= 0.00995 ? sig(m * 100) + " cm" : m >= 0.995e-4 ? sig(m * 1000) + " mm" : sig(m * 1e6) + " µm"; }
    function dur(T){ return T < 0.9995e-6 ? sig(T * 1e9) + " ns" : sig(T * 1e6) + " µs"; }
    c.pointer(function(type, q){ var p = V.pt(q), h = G.h, b = G.b, on = h && Math.hypot(p.x - h[0], p.y - h[1]) < 26, ob = D.inBox(b, p, 6);
      if (type === "move"){ c.cv.style.cursor = on ? "ns-resize" : ob ? "pointer" : "default"; return; }
      if (type === "down" && ob){ stop(); dirB.set(dirB.value === "in" ? "out" : "in"); return; }
      if (type === "down" && on){ stop(); drag = true; }
      if (type === "drag" && drag){ var r = (p.y - G.S[1]) / 2 / G.sc, pp = parts[sel.value]; v.set(D.clamp(Math.round(r * Math.abs(pp.q) * B.value * 1e-3 / pp.m / 1e6 * 2) / 2, 0.5, 10)); }
      if (type === "up") drag = false; });
    function part(ctx, a, f){ if (a > 0.01){ ctx.save(); ctx.globalAlpha *= a; f(); ctx.restore(); } }
    function charge(ctx, x, y, plus, plein){ var R = 12; D.raw(ctx, function(){ D.disc(ctx, x, y, R + 2, M.col(ctx, "FD")); D.disc(ctx, x, y, R, M.col(ctx, plein ? "EN" : "FD")); }); M.cercle(ctx, x, y, R, "EN", 2); var col = plein ? "FD" : "EN"; M.line(ctx, [[x - 5.5, y], [x + 5.5, y]], col, 2.4); if (plus) M.line(ctx, [[x, y - 5.5], [x, y + 5.5]], col, 2.4); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), p = parts[sel.value], vv = v.value * 1e6, Bt = (on ? st.B : +B.value) * 1e-3, aq = Math.abs(p.q), r = p.m * vv / (aq * Bt), T = 2 * Math.PI * p.m / (aq * Bt), ccw = (p.q > 0) === (dirB.value === "in"), g = ccw ? -1 : 1, two = duo.value, rM = two ? 2 * r : r, lap = on ? st.lap : ph, nx = on ? 1e9 : 0;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [[p.n + " : cercle de "], [len(r), "VE"]], ["un tour en " + dur(T) + ", dans le sens " + (ccw ? "inverse des" : "des") + " aiguilles d'une montre", "un tour en " + dur(T) + ", sens " + (ccw ? "inverse des" : "des") + " aiguilles", "un tour en " + dur(T)]);
      /* formule : toujours à la même place */
      var s = mob ? 30 : 36, yE = 118, fr = {f: [[["2π*m*"]], [["|*q*|·"], ["*B*"]]]}, eR = [["*r*", "VE"], [" = "], {f: [[["*m*·"], ["*v*", "BL"]], [["|*q*|·*B*"]]]}], eT = [["*T* = "], fr], L;
      if (!on) L = eR.concat([[" = "], [len(r), "VE"]]); else if (t < 4.6) L = [["temps écoulé : "], [D.fx(st.lap * 3.5726, 2) + " ns", "RO"]]; else if (t < 8.4) L = [["*T*_{1}"], [" = "], ["*T*_{2}"], [" = "], ["3,57 ns", "RO"]]; else if (t < 11.7) L = eR; else if (t < 14.8) L = [["*F*", "OR"], [" = |*q*|·"], ["*v*", "BL"], ["·*B*"]]; else L = eT.concat([[" = "], [t < 18.2 && t > 14.9 ? "?" : t < 22.6 ? "1,79 ns" : "3,57 ns", "RO"]]);
      if (on && t >= 22.6 && t < 23.4) L = eT; M.eq(ctx, L, W / 2, yE, {s: s, mx: W - 32});
      if (!on) M.T(ctx, M.pick(ctx, ["*T* = 2π*m*/(|*q*|·*B*) = " + dur(T) + ", quelle que soit la vitesse", "*T* = 2π*m*/(|*q*|·*B*) = " + dur(T)], 16, "", W - 32), W / 2, mob ? 166 : 169, {s: 16, a: "center"});
      /* la bobine, vue de face, et son champ */
      var cx = W / 2, Ro = Math.min((W - 24) / 2, 190), cy = 568 - Ro - (mob ? 20 : 0), Ri = Ro - 13, Ra = Ri - 20, i, sy = cy - Ra; if (mob) cy -= 2;
      M.cercle(ctx, cx, cy, Ro, "GR", 1.4); M.cercle(ctx, cx, cy, Ri, "GR", 1.4); D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, M.pale(ctx, "GR", 0.35)); ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i < 150; i++){ var a = i / 150 * 6.28319; ctx.moveTo(cx + Ri * Math.cos(a), cy + Ri * Math.sin(a)); ctx.lineTo(cx + Ro * Math.cos(a + 0.05), cy + Ro * Math.sin(a + 0.05)); } ctx.stroke(); ctx.restore(); });
      if (!on && !drag){ var q0 = rM / N; if (q0 > 1.001 || q0 < 0.3){ N = rM / 0.72; } ech *= Math.pow(N / ech, 0.12); if (Math.abs(ech / N - 1) < 0.002) ech = N; ech = Math.max(ech, rM); } else if (on) ech = N = 3.5e-3;
      var sc = Ra / ech, R1 = r * sc, R2 = 2 * R1; G.sc = sc; G.S = [cx, sy]; var c1 = sy + R1, c2 = sy + R2, out = dirB.value === "out";
      /* textes fixes dans le champ : on n'y dessine pas de symbole */
      var box = [], sA = on ? Math.min(1, Math.max(1 - D.u(t, 8.1, 8.4), D.u(t, 14.8, 15), 0)) * (t > 14.7 ? 1 : 1) : 1, sB = on ? Math.min(D.u(t, 8.4, 8.8), 1 - D.u(t, 11.4, 11.7)) : 0, tx = function(z, x, y, sz, col, a){ var w = M.w(ctx, z, sz); box.push([x - w / 2 - 8, y - 16, x + w / 2 + 8, y + 16]); return function(){ part(ctx, a, function(){ M.T(ctx, z, x, y, {s: sz, c: col, a: "center"}); }); }; }, TX = [], vs = function(z){ return D.nz(z, 1) + "·" + SUP(6) + " m/s"; };
      if (sA > 0){ var w1 = 2 * R1 - 44; var tl = w1 > 92 && (!on || t < 14.8 || t > 23.3); if (w1 > 40) TX.push(tx(tl ? vs(+v.value) : "*v*", cx, on ? c1 : c1 - Math.min(18, R1 * 0.3), tl ? 15.5 : 20, "BL", sA)); if (two && R2 > 60) TX.push(tx(tl ? vs(2 * v.value) : "2*v*", cx, c2 + R2 * 0.55, tl ? 15.5 : 20, "BL", sA)); }
      if (sB > 0){ TX.push(tx("1,71 mm", cx - R1 * 0.48, c1 - 13, 15.5, "VE", sB)); TX.push(tx("3,41 mm", cx + R2 * 0.59, c2 - 13, 16, "VE", sB)); }
      var pas = mob ? 38 : 44, nn = Math.ceil(Ri / pas), ix, iy; for (ix = -nn; ix <= nn; ix++) for (iy = -nn; iy <= nn; iy++){ var X = cx + (ix + 0.5) * pas, Y = cy + (iy + 0.5) * pas; if (Math.hypot(X - cx, Y - cy) > Ri - 12) continue; if (box.some(function(b){ return X > b[0] - 6 && X < b[2] + 6 && Y > b[1] - 6 && Y < b[3] + 6; })) continue; symb(ctx, X, Y, out, M.pale(ctx, "GR", 0.5), 5.5); }
      /* cercles : trajectoire complète en tirets, chemin déjà parcouru en trait plein */
      var n = Math.min(1, lap), A0 = -Math.PI / 2, chem = function(R, yc, w){ if (R < 2) return; D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, M.pale(ctx, "EN", 0.55)); ctx.lineWidth = 1.3; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(cx, yc, R, 0, 6.2832); ctx.stroke(); ctx.restore(); if (n > 0.002){ ctx.save(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = w; ctx.beginPath(); ctx.arc(cx, yc, R, A0, A0 + g * n * 6.28318, g < 0); ctx.stroke(); ctx.restore(); } }); };
      if (two) chem(R2, c2, 2.2); chem(R1, c1, 2.2); M.line(ctx, [[cx, sy - 9], [cx, sy + 9]], "RO", 2.6);
      if (sB > 0) part(ctx, sB, function(){ M.pt(ctx, cx, c1, "VE", 3.5); M.fl(ctx, cx, c1, cx - R1, c1, "VE", 1.8, 9); M.pt(ctx, cx, c2, "VE", 3.5); M.fl(ctx, cx, c2, cx + R2, c2, "VE", 1.8, 9); });
      TX.forEach(function(f){ f(); });
      /* charges, vitesses, forces ; au départ et à l'arrivée elles sont dessinées côte à côte */
      var u = lap - Math.floor(lap), cote = two ? 10 * Math.max(1 - Math.min(u, 1 - u) / 0.035, 0) : 0, sv = 20 + 1.8 * v.value, sf = Math.min(D.clamp(23 + 9 * Math.log10(Bt / 0.01), 14, 34), Math.max(8, R1 - 18)), fF = on ? Math.min(D.u(t, 11.7, 12.1), 1 - D.u(t, 14.5, 14.8)) : 1, mv = function(R, yc, f, d, pl){ var a = A0 + g * u * 6.283185, ca = Math.cos(a), sa = Math.sin(a), x = cx + R * ca, y = yc + R * sa - d, vx = -sa * g, vy = ca * g;
        if (!(on && d > 9 && t > 4.5 && t < 6)) M.fl(ctx, x + vx * 12, y + vy * 12, x + vx * (12 + sv * f), y + vy * (12 + sv * f), "BL", 2.6, 10);
        part(ctx, fF, function(){ M.fl(ctx, x - ca * 12, y - sa * 12, x - ca * (12 + sf * f), y - sa * (12 + sf * f), "OR", 2.6, 10); if (on ? f === 2 : !two && R > 100){ M.nomvec(ctx, "F", "", x - ca * (26 + sf * f), y - sa * (26 + sf * f), 18, "OR", "center"); M.nomvec(ctx, "v", "", x + vx * (26 + sv * f), y + vy * (26 + sv * f), 18, "BL", "center"); } });
        charge(ctx, x, y, p.q > 0, pl); };
      if (two) mv(R2, c2, 2, cote, true); mv(R1, c1, 1, -cote, false);
      if (on && t > 4.6 && t < 6) D.appel(ctx, cx, sy, 26, M.col(ctx, "RO"), (t - 4.6) * 1.1);
      /* poignée verte : diamètre du cercle */
      G.h = null; if (!on){ G.h = [cx, sy + 2 * R1]; M.line(ctx, [[cx, c1], [cx, sy + 2 * R1]], "VE", 1.8); M.pt(ctx, cx, c1, "VE", 3.5); if (R1 > 44) M.T(ctx, "*r*", cx + 9, c1 + R1 * 0.5, {s: 19, c: "VE"}); M.poi(ctx, cx, sy + 2 * R1, "VE", 8, T0); }
      /* champ et échelle, dans les coins */
      var yb = mob ? (on ? 186 : 200) : 200, wb; if (on && !mob) yb = 192; symb(ctx, 28, yb, out, "EN", 8); wb = M.T(ctx, "*B* = " + D.fx(Bt * 1e3, 0) + " mT", 43, yb, {s: 16.5}); if (!mob) M.T(ctx, out ? "vers toi" : "vers l'arrière", 20, yb + 21, {s: 14.5, c: "GR", st: "i"}); G.b = [18, yb - 13, 46 + wb, yb + 14];
      var nb = D.nice(ech * 0.45), lb = nb * sc; if (lb > 92){ nb /= 2; lb /= 2; } var xb = mob ? W - 20 : W - 20, ybb = mob ? 568 : 562; M.line(ctx, [[xb - lb, ybb - 4], [xb - lb, ybb], [xb, ybb], [xb, ybb - 4]], "VE", 2); M.T(ctx, D.nz(nb >= 0.9995 ? nb : nb >= 0.00995 ? nb * 100 : nb >= 0.995e-4 ? nb * 1000 : nb * 1e6, 2) + (nb >= 0.9995 ? " m" : nb >= 0.00995 ? " cm" : nb >= 0.995e-4 ? " mm" : " µm"), xb, ybb - 15, {s: 15, c: "VE", a: "right"});
      var gz = ech > 20; M.T(ctx, mob ? (gz ? "zone de champ" : "bobine, de face") : gz ? "zone" : "bobine,", 20, mob ? 566 : 543, {s: 14.5, c: "GR", st: "i"}); if (!mob) M.T(ctx, gz ? "de champ" : "vue de face", 20, 561, {s: 14.5, c: "GR", st: "i"});
      M.leg(ctx, W, H - 24, [["*v* : vitesse", "BL"], ["*F* : force", "OR"], ["*r* : rayon", "VE"], ["*T* : durée d'un tour", "RO"]], mob ? 14 : 15.5); V.end();
      ro.set(0, len(r)); ro.set(1, on && (t < 4.6 || t > 14.8 && t < 18.2) ? "?" : dur(T)); ro.set(2, ccw ? "↺ anti-horaire" : "↻ horaire");
      nt(on && t < 4.6 ? "Deux électrons partent en même temps du trait rouge. Le noir va deux fois plus vite que le blanc. Tout est montré très au ralenti." : two ? "Charge 1 : v = " + D.nz(+v.value, 1) + "·10⁶ m/s, r = " + len(r) + ". Charge 2 : 2v = " + D.nz(2 * v.value, 1) + "·10⁶ m/s, r = " + len(2 * r) + ". Même durée pour un tour : " + dur(T) + " (ici, très au ralenti)." : "r = m·v/(|q|·B) = " + len(r) + ". Un tour dure " + dur(T) + " (ici, très au ralenti)."); }
    function symb(ctx, x, y, out, col, R){ M.cercle(ctx, x, y, R, col, 1.3); if (out) D.raw(ctx, function(){ D.disc(ctx, x, y, R * 0.3, M.col(ctx, col)); }); else { var d = R * 0.7; M.line(ctx, [[x - d, y - d], [x + d, y + d]], col, 1.3); M.line(ctx, [[x - d, y + d], [x + d, y - d]], col, 1.3); } }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t -= TF; drive(demo.t); } else ph += dt / D.clamp(P0 * Math.sqrt(10 / B.value), 2, 7); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c02-particule-champ> */

SFA.sim({
  id: "p6-c02-rail-laplace", ch: "c02", tag: "Animation",
  titre: "Le rail de Laplace : un courant dans un champ pousse la tige",
  resume: "F = B·I·L·sin θ : change B, I, L, la masse de la tige et le sens du courant, et vois la tige partir.",
  but: "Une tige conductrice posée sur deux rails, dans un champ vertical sortant. Règle les grandeurs : la force, l'accélération et la durée pour parcourir 1 m s'affichent. Le schéma du bas montre l'effet de l'angle θ entre le fil et le champ sur la force (pour les mêmes B, I et L).",
  aRetenir: "La force de Laplace sur un fil rectiligne : F = B·I·L·sin θ. Elle est maximale quand le fil est perpendiculaire au champ (θ = 90°), nulle quand il lui est parallèle. En inversant le courant ou le champ, on inverse la force. C'est le principe des moteurs et des haut-parleurs.",
  piege: "La force n'est ni dans la direction du champ ni dans celle du courant : elle est perpendiculaire aux deux. Dans la simulation il n'y a pas de frottement et le courant est supposé constant (en réalité l'induction le modifie : chapitre suivant). L'animation est ralentie ou accélérée : regarde la durée réelle.",
  build: function(k, S){
    var c = k.canvas(240), g = k.canvas(190), P = S.draw.palette;
    var B = k.slider("Champ B", 0.05, 0.5, 0.05, 0.2, "T");
    var I = k.slider("Intensité I", 0.5, 10, 0.5, 5, "A");
    var L = k.slider("Largeur des rails L", 5, 30, 1, 10, "cm");
    var m = k.slider("Masse de la tige m", 20, 200, 10, 50, "g");
    var th = k.slider("Angle θ fil–champ (schéma du bas)", 0, 90, 5, 90, "°");
    var sg = k.seg("Sens du courant dans la tige", [["up", "vers le haut (↑)"], ["down", "vers le bas (↓)"]], "up");
    var ro = k.readouts(["Force F", "Accélération", "Durée pour 1 m", "Vitesse après 1 m"]);
    var tau = 0, D = 2;
    function calc(){
      var F = B.value * I.value * (L.value / 100), a = F / (m.value / 1000);
      return {F: F, a: a, t1: a > 0 ? Math.sqrt(2 / a) : Infinity, v1: Math.sqrt(2 * a)};
    }
    var lp = k.loop(function(dt){ tau += dt; if (tau > D + 0.6) tau = 0; k.redraw(); });
    lp.play();
    k.draw(function(){
      c.clear(); g.clear(); var ctx = c.ctx, W = c.W, H = c.H, q = calc(), dir = sg.value === "up" ? 1 : -1;
      D = Math.max(1.5, Math.min(5, q.t1));
      var x0 = 40, x1 = W - 40, top = 40, bot = H - 40, u = Math.min(1, tau / D), pos = u * u * (q.F > 0 ? 1 : 0);
      var xr = x0 + 30 + pos * (x1 - x0 - 60) * (dir > 0 ? 1 : 1);
      /* champ sortant */
      for (var gx = x0 + 20; gx < x1; gx += 50) for (var gy = top + 20; gy < bot; gy += 50){ ctx.strokeStyle = "#cdd4de"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(gx, gy, 5, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(gx, gy, 1.4, 0, 7); ctx.fillStyle = "#cdd4de"; ctx.fill(); }
      S.draw.line(c, x0, top, x1, top, "#6b7686", 5); S.draw.line(c, x0, bot, x1, bot, "#6b7686", 5);
      /* tige : le sens positif du déplacement est vers la droite si F > 0 pour courant ↑ ; inversé sinon */
      var rx = dir > 0 ? xr : (x1 - (xr - x0));
      S.draw.line(c, rx, top, rx, bot, P.amber, 8);
      var fx = dir > 0 ? 1 : -1;
      var fl = 18 + 70 * Math.min(1, q.F / 1.5);
      S.draw.arrow(c, rx, (top + bot) / 2, rx + fx * fl, (top + bot) / 2, P.red, 4);
      S.draw.text(c, "F", rx + fx * (fl + 14), (top + bot) / 2 - 10, {size: 14, color: P.red, math: true});
      if (dir > 0) S.draw.arrow(c, rx + 22, bot - 6, rx + 22, top + 6, P.acc, 2); else S.draw.arrow(c, rx + 22, top + 6, rx + 22, bot - 6, P.acc, 2);
      S.draw.text(c, "I", rx + 36, (top + bot) / 2 + 30, {size: 14, color: P.acc, math: true});
      S.draw.text(c, "B ⊙ (vers toi)", x0 + 4, H - 14, {size: 12, align: "left", color: P.grey});
      S.draw.text(c, "1 m", x1, H - 14, {size: 12, align: "right", color: P.grey});
      ro.set(0, S.fmt(q.F, 3) + " N"); ro.set(1, S.fmt(q.a, 2) + " m/s²");
      ro.set(2, isFinite(q.t1) ? S.fmt(q.t1, 2) + " s" : "∞"); ro.set(3, S.fmt(q.v1, 1) + " m/s");
      /* schéma 2 : angle */
      var cx = g.W * 0.28, cy = g.H / 2, ctx2 = g.ctx, a = th.value * Math.PI / 180;
      for (var j = -1; j <= 1; j++) S.draw.arrow(g, cx - 80, cy + j * 34, cx + 80, cy + j * 34, "#9fb0c8", 2);
      S.draw.text(g, "B", cx + 90, cy, {size: 14, math: true, color: P.acc});
      S.draw.line(g, cx - Math.cos(a) * 60, cy + Math.sin(a) * 60, cx + Math.cos(a) * 60, cy - Math.sin(a) * 60, P.amber, 6);
      S.draw.text(g, "fil", cx + Math.cos(a) * 70, cy - Math.sin(a) * 70 - 8, {size: 12, color: P.amber});
      ctx2.beginPath(); ctx2.arc(cx, cy, 26, 0, -a, true); ctx2.strokeStyle = P.ink; ctx2.lineWidth = 2; ctx2.stroke();
      S.draw.text(g, "θ", cx + 40, cy - 12, {size: 14, math: true});
      var ax = S.draw.axes(g, {x0: 0, x1: 90, y0: 0, y1: 1, xl: "θ (°)", yl: "F / F max", l: 40 + g.W * 0.45, r: 14, t: 16, b: 30, stepX: 30, stepY: 0.5});
      S.draw.fn(g, ax, function(x){ return Math.sin(x * Math.PI / 180); }, P.red);
      S.draw.dot(g, ax.X(th.value), ax.Y(Math.sin(a)), 6, P.ink);
      S.draw.text(g, "F(θ) = " + S.fmt(q.F * Math.sin(a), 3) + " N", ax.X(45), ax.Y(0.2), {size: 12, color: P.ink});
    });
  }
});

SFA.sim({
  id: "p6-c02-moteur-cc", ch: "c02", tag: "Moteur",
  titre: "Le moteur à courant continu et son commutateur",
  resume: "Une spire dans un champ : le couple change avec l'angle. Lâche le moteur, saisis la spire à la main, compare avec et sans commutateur.",
  but: "Vue de bout : la spire a deux côtés actifs (⊙ et ⊗) qui subissent des forces opposées. Lâche le moteur et compare avec et sans commutateur ; tu peux aussi attraper la spire avec la souris ou le doigt pour la tourner. Le graphe montre le couple selon l'angle.",
  aRetenir: "Une spire de N tours, d'aire A, dans un champ B : couple Γ = N·B·I·A·cos α (α = angle entre le plan de la spire et B). Sans commutateur, le couple s'inverse après 90° et la spire se stabilise (plan perpendiculaire à B). Le commutateur inverse le courant à chaque demi-tour : le couple garde le même sens, la spire tourne.",
  piege: "Le couple n'est pas constant : il s'annule quand le plan de la spire est perpendiculaire au champ (« point mort »). Un vrai moteur utilise plusieurs bobines décalées pour lisser le couple. La vitesse est calculée avec un frottement visqueux simple (modèle simplifié).",
  build: function(k, S){
    var c = k.canvas(330), g = k.canvas(190), P = S.draw.palette, Pm = window.PH6;
    var N = k.slider("Nombre de spires N", 20, 200, 10, 100, "");
    var B = k.slider("Champ B", 0.05, 0.5, 0.05, 0.1, "T");
    var I = k.slider("Intensité I", 0.5, 5, 0.5, 2, "A");
    var comm = k.seg("Collecteur", [["avec", "Avec commutateur"], ["sans", "Sans commutateur"]], "avec");
    var run = true, alpha = 0.35, om = 0, hold = false, A = 0.01, Jm = 0.005, fr = 0.02;
    k.button("Lâcher / arrêter le moteur", function(){ run = !run; if (run) hold = false; else om = 0; }, true);
    k.button("Remettre à 20°", function(){ alpha = 0.35; om = 0; });
    var ro = k.readouts(["Couple maximal", "Couple moyen sur un tour", "Vitesse de rotation", "Couple à l'instant"]);
    var lp = k.loop(function(dt){
      if (run && !hold){
        var T0 = N.value * B.value * I.value * A, n = 4, h = dt / n;
        for (var i = 0; i < n; i++){
          var cs = Math.cos(alpha), gam = comm.value === "avec" ? T0 * Math.abs(cs) : T0 * cs;
          om += (gam - fr * om) / Jm * h; alpha += om * h;
        }
        alpha = ((alpha % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      }
      k.redraw();
    });
    lp.play();
    var geo = {};
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    c.pointer(function(t, p){
      if (t === "down"){ hold = true; om = 0; }
      if (t === "down" || t === "drag"){ if (!hold) return; var dx = p.x - geo.cx, dy = -(p.y - geo.cy); if (dx * dx + dy * dy > 16) alpha = (Math.atan2(dy, dx) + 2 * Math.PI) % (2 * Math.PI); }
      if (t === "up"){ hold = false; }
    });
    k.draw(function(){
      c.clear(); g.clear(); Pm.bg(c); var ctx = c.ctx, W = c.W, H = c.H, cx = W / 2, cy = H / 2 - 6; geo.cx = cx; geo.cy = cy;
      var w = Math.min(78, W * 0.2), tm = N.value * B.value * I.value * A, cosA = Math.cos(alpha), avec = comm.value === "avec";
      var sgn = avec ? (cosA >= 0 ? 1 : -1) : 1;
      /* pôles de l'aimant */
      var pw = Math.max(34, W * 0.1), ph = H * 0.62;
      [[8, P.red, "N"], [W - 8 - pw, P.acc, "S"]].forEach(function(m){
        var gr = ctx.createLinearGradient(m[0], 0, m[0] + pw, 0); gr.addColorStop(0, Pm.mix(m[1], "#ffffff", 0.3)); gr.addColorStop(1, Pm.mix(m[1], "#000000", 0.25));
        S.draw.rrect(c, m[0], cy - ph / 2, pw, ph, 8); ctx.fillStyle = gr; ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.6)"; ctx.lineWidth = 1.3; ctx.stroke();
        S.draw.text(c, m[2], m[0] + pw / 2, cy, {size: 22, color: "#fff", weight: 800});
      });
      /* lignes de champ de N vers S */
      for (var j = -3; j <= 3; j++){ var yy = cy + j * ph / 8; S.draw.arrow(c, 8 + pw + 6, yy, 8 + pw + 30, yy, "#aebfdc", 2); S.draw.arrow(c, W - 8 - pw - 32, yy, W - 8 - pw - 6, yy, "#aebfdc", 2); S.draw.line(c, 8 + pw + 34, yy, W - 8 - pw - 36, yy, "rgba(150,170,205,.35)", 1.5); }
      S.draw.label(c, "B →", cx, cy - ph / 2 - 8, {color: P.acc});
      /* collecteur : bague fendue, balais à gauche (+) et à droite (−) */
      var rr = 19, a1 = alpha;
      if (avec){
        [[a1 - Math.PI / 2, a1 + Math.PI / 2, "#d68a2f"], [a1 + Math.PI / 2, a1 + 3 * Math.PI / 2, "#a85f12"]].forEach(function(h){
          ctx.beginPath(); ctx.arc(cx, cy, rr, -h[1], -h[0]); ctx.lineWidth = 9; ctx.strokeStyle = h[2]; ctx.lineCap = "butt"; ctx.stroke(); });
        ctx.beginPath(); ctx.arc(cx, cy, rr + 5, 0, 7); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(19,35,58,.5)"; ctx.stroke();
      } else { ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.lineWidth = 9; ctx.strokeStyle = "#d68a2f"; ctx.stroke(); }
      [[-1, "+", P.red], [1, "−", P.acc]].forEach(function(b){ Pm.metal(c, cx + b[0] * (rr + 6) - (b[0] < 0 ? 12 : 0), cy - 6, 12, 12, 2, "#5b6573"); S.draw.text(c, b[1], cx + b[0] * (rr + 26), cy - 15, {size: 14, color: b[2], weight: 800}); });
      /* spire */
      var x1 = cx + w * Math.cos(alpha), y1 = cy - w * Math.sin(alpha), x2 = 2 * cx - x1, y2 = 2 * cy - y1;
      S.draw.line(c, x1, y1, x2, y2, "#e0953a", 7); S.draw.line(c, x1, y1, x2, y2, "#f3c585", 2.5);
      S.draw.dot(c, cx, cy, 4, P.ink);
      function sym(x, y, out){ ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 2; ctx.stroke();
        if (out) S.draw.dot(c, x, y, 3.8, P.ink); else { S.draw.line(c, x - 5, y - 5, x + 5, y + 5, P.ink, 2.2); S.draw.line(c, x - 5, y + 5, x + 5, y - 5, P.ink, 2.2); } }
      sym(x1, y1, sgn > 0); sym(x2, y2, sgn < 0);
      /* forces */
      var fl = 18 + 40 * Math.min(1, tm / 4);
      if (Math.abs(cosA) > 0.04 || !avec){ var dirF = (sgn > 0 ? 1 : -1);
        S.draw.arrow(c, x1, y1 - dirF * 16, x1, y1 - dirF * (16 + fl), P.red, 3.5); S.draw.arrow(c, x2, y2 + dirF * 16, x2, y2 + dirF * (16 + fl), P.red, 3.5); }
      S.draw.label(c, "F", x1 + 14, y1 - (sgn > 0 ? 1 : -1) * (16 + fl / 2), {color: P.red, size: 12});
      var ad = alpha * 180 / Math.PI;
      S.draw.label(c, "α = " + S.fmt(ad, 0) + " °", cx, H - 16, {color: P.ink, size: 13});
      if (hold) S.draw.label(c, "tu tiens la spire", cx, 18, {color: P.amber, size: 12});
      var inst = tm * cosA * sgn, mean = avec ? 2 / Math.PI * tm : 0;
      ro.set(0, S.fmt(tm, 3) + " N·m"); ro.set(1, avec ? S.fmt(mean, 3) + " N·m" : "0 (sur un tour)");
      ro.set(2, S.fmt(Math.abs(om) * 60 / (2 * Math.PI), 0) + " tr/min"); ro.set(3, S.fmt(inst, 3) + " N·m");
      /* graphe */
      var ax = S.draw.axes(g, {x0: 0, x1: 360, y0: -tm * 1.15, y1: tm * 1.15, xl: "α (°)", yl: "Γ (N·m)", l: 56, t: 22, stepX: 90});
      S.draw.fn(g, ax, function(x){ return tm * Math.cos(x * Math.PI / 180); }, P.acc, 2.2, [6, 4]);
      S.draw.fn(g, ax, function(x){ return tm * Math.abs(Math.cos(x * Math.PI / 180)); }, P.red, 3);
      S.draw.dot(g, ax.X(ad), ax.Y(inst), 7, P.ink);
      S.draw.legend(g, [[P.red, "avec commutateur"], [P.acc, "sans commutateur", true]], g.W - 10, 4, {align: "right"});
    });
  }
});

SFA.sim({
  id: "p6-c02-spectrometre", ch: "c02", tag: "Niche · Chimie",
  titre: "Spectromètre de masse : trier des isotopes",
  resume: "Des ions accélérés puis déviés par B se posent à 2r du point d'entrée : r = (1/B)·√(2·m·U/q). Place la fente pour collecter un isotope.",
  but: "Choisis un élément. La tension U accélère les ions, le champ B les fait tourner en demi-cercle. Plus l'ion est lourd, plus il tombe loin. Glisse la fente sur la plaque, ou lance le défi : règle U ou B pour qu'un isotope précis passe dans la fente.",
  aRetenir: "Accélération : q·U = ½·m·v². Déviation : r = m·v/(q·B). D'où r = (1/B)·√(2·m·U/q). À U et B fixés, r est proportionnel à √m : les isotopes lourds tombent plus loin. La hauteur des pics donne l'abondance de chaque isotope.",
  piege: "La tension U ne trie pas les isotopes : à U fixée, tous les ions de même charge reçoivent la même énergie cinétique, les plus lourds vont simplement moins vite. Le tri vient de la déviation dans B : l'ion le plus lourd a la plus grande quantité de mouvement, donc le plus grand rayon. Modèle : ions simplement chargés (q = +e), dans le vide, sans relativité.",
  build: function(k, S){
    var c = k.canvas(440), P = S.draw.palette, Pm = window.PH6, u = 1.66054e-27, e = 1.60218e-19;
    var els = {
      Ne: {n: "Néon", s: "Ne", iso: [[20, 19.99244, 90.5], [22, 21.99139, 9.5]]},
      Cl: {n: "Chlore", s: "Cl", iso: [[35, 34.96885, 75.8], [37, 36.96590, 24.2]]},
      Mg: {n: "Magnésium", s: "Mg", iso: [[24, 23.98504, 79.0], [25, 24.98584, 10.0], [26, 25.98259, 11.0]]},
      Cu: {n: "Cuivre", s: "Cu", iso: [[63, 62.92960, 69.2], [65, 64.92779, 30.8]]}
    };
    var sup = {20: "²⁰", 22: "²²", 35: "³⁵", 37: "³⁷", 24: "²⁴", 25: "²⁵", 26: "²⁶", 63: "⁶³", 65: "⁶⁵"};
    var el = k.select("Élément", [["Ne", "Néon (²⁰Ne, ²²Ne)"], ["Cl", "Chlore (³⁵Cl, ³⁷Cl)"], ["Mg", "Magnésium (²⁴Mg, ²⁵Mg, ²⁶Mg)"], ["Cu", "Cuivre (⁶³Cu, ⁶⁵Cu)"]], "Ne", function(){ slit = null; goal = null; });
    var U = k.slider("Tension d'accélération U", 200, 5000, 100, 2000, "V");
    var B = k.slider("Champ B", 0.05, 0.5, 0.01, 0.2, "T");
    var slit = null, goal = null, tt = 0, geo = {};   /* slit : position physique (m) de la fente, mesurée depuis la source */
    function rad(mu, UU, BB){ return Math.sqrt(2 * mu * u * (UU === undefined ? U.value : UU) / e) / (BB === undefined ? B.value : BB); }
    k.button("Défi : fais passer l'isotope le plus lourd dans la fente", function(){
      var E = els[el.value], mu = E.iso[E.iso.length - 1][1], U0 = 400 + Math.round(Math.random() * 40) * 100, B0 = 0.1 + Math.round(Math.random() * 30) / 100;
      slit = 2 * rad(mu, U0, B0); goal = {j: E.iso.length - 1, el: el.value};
      U.set(U.value === U0 ? U0 + 600 : 2000); B.set(B.value === B0 ? B0 + 0.05 : 0.2);
    }, true);
    k.button("Retirer la fente", function(){ slit = null; goal = null; });
    var ro = k.readouts(["Rayon (isotope léger)", "Rayon (isotope lourd)", "Écart entre les impacts", "Dans la fente"]);
    var nt = k.note("Les ions décrivent un demi-cercle de rayon r, puis frappent la plaque à 2r de la source.");
    var lp = k.loop(function(dt){ tt += dt; k.redraw(); }); lp.play();
    function len(m){ return m >= 1 ? S.fmt(m, 2) + " m" : S.fmt(m * 100, 1) + " cm"; }
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "ew-resize";
    c.pointer(function(t, p){
      if ((t === "down" || t === "drag") && geo.sc){ var d = (p.x - geo.x0) / geo.sc; slit = Math.max(0.01, Math.min(d, (c.W - geo.x0 - 8) / geo.sc)); }
    });
    k.draw(function(){
      c.clear(); Pm.bg(c); var ctx = c.ctx, W = c.W, H = c.H, E = els[el.value], iso = E.iso, cols = [P.acc, P.red, P.green];
      var rs = iso.map(function(i){ return rad(i[1]); }), rmax = Math.max.apply(null, rs);
      var yd = H - 130, x0 = 38, avail = W - x0 - 22, sc = Math.min(avail / (2 * rmax), (yd - 56) / rmax); geo.sc = sc; geo.x0 = x0;
      /* champ sortant (points) */
      for (var gx = 28; gx < W - 10; gx += 36) for (var gy = 28; gy < yd - 8; gy += 36){ ctx.strokeStyle = "#c5cfdd"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(gx, gy, 4.6, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(gx, gy, 1.3, 0, 7); ctx.fillStyle = "#c5cfdd"; ctx.fill(); }
      S.draw.label(c, "B ⊙ (vers toi)", 12, 14, {color: P.grey, align: "left", size: 11.5});
      /* plaque */
      Pm.metal(c, 10, yd, W - 20, 8, 3, "#7d8795");
      /* accélérateur : deux plaques et tension */
      Pm.metal(c, x0 - 22, yd + 14, 44, 5, 2, "#c9a24a"); Pm.metal(c, x0 - 22, yd + 24, 44, 5, 2, "#7d8795");
      S.draw.label(c, "U", x0 + 34, yd + 22, {color: P.amber, size: 11.5});
      S.draw.dot(c, x0, yd + 4, 5, P.ink); S.draw.text(c, "source", x0, yd + 40, {size: 11.5, color: P.grey});
      /* trajectoires et ions animés */
      iso.forEach(function(i, j){
        var R = rs[j] * sc, cxx = x0 + R;
        ctx.beginPath(); ctx.arc(cxx, yd, R, Math.PI, 2 * Math.PI); ctx.strokeStyle = Pm.mix(cols[j], "#ffffff", 0.45); ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
        var T = 2.2 + 1.2 * Math.sqrt(rs[j] / rmax), ph = ((tt + j * 0.4) % (T + 0.5)) / T, f = Math.min(1, ph);
        for (var q = 8; q >= 0; q--){ var ff = Math.max(0, f - q * 0.012), aa = Math.PI + ff * Math.PI; if (f >= 1 && q > 0) continue; ctx.globalAlpha = 1 - q * 0.11; S.draw.dot(c, cxx + R * Math.cos(aa), yd + R * Math.sin(aa), q ? 3 : 5.2, cols[j]); }
        ctx.globalAlpha = 1;
        /* impact */
        var X = x0 + 2 * R; S.draw.dot(c, X, yd, 5, cols[j]);
      });
      /* spectre sous la plaque */
      var by = yd + 70;
      S.draw.line(c, 10, by, W - 10, by, "#d5dce6", 1);
      iso.forEach(function(i, j){
        var X = x0 + 2 * rs[j] * sc, hgt = 34 * i[2] / 100 + 3;
        ctx.fillStyle = cols[j]; S.draw.rrect(c, X - 4, by - hgt, 8, hgt, 2); ctx.fill();
        S.draw.line(c, X, yd + 6, X, by - hgt - 1, Pm.mix(cols[j], "#ffffff", 0.55), 1, [2, 3]);
        S.draw.label(c, sup[i[0]] + E.s + "  " + S.fmt(i[2], 1) + " %", Math.min(W - 52, Math.max(52, X)), by + 14 + j * 18, {color: cols[j], size: 11.5});
      });
      /* fente */
      var inSlit = "—";
      if (slit !== null){
        var sx = x0 + slit * sc; ctx.fillStyle = "rgba(19,35,58,.9)"; ctx.fillRect(sx - 14, yd - 2, 10, 12); ctx.fillRect(sx + 4, yd - 2, 10, 12);
        S.draw.arrow(c, sx, yd - 30, sx, yd - 8, P.amber, 2.5); S.draw.label(c, "fente : " + len(slit), sx, yd - 40, {color: P.amber, size: 11.5});
        var tol = Math.max(0.004, slit * 0.012), best = null;
        iso.forEach(function(i, j){ if (Math.abs(2 * rs[j] - slit) <= tol) best = j; });
        inSlit = best === null ? "rien" : sup[iso[best][0]] + E.s;
        if (goal && goal.el === el.value){
          var ok = best === goal.j;
          nt.set("<b>Défi :</b> la fente est fixée à " + len(slit) + ". Règle U et/ou B pour que le ion le plus lourd (" + sup[iso[goal.j][0]] + E.s + ") y entre. " + (ok ? "Réussi : r = " + len(rs[goal.j]) + " et 2r = " + len(2 * rs[goal.j]) + "." : "Pour l'instant, 2r = " + len(2 * rs[goal.j]) + "."), ok ? "ok" : "warn");
        }
      }
      ro.set(0, len(rs[0])); ro.set(1, len(rs[rs.length - 1])); ro.set(2, S.fmt((2 * rs[rs.length - 1] - 2 * rs[0]) * 1000, 1) + " mm"); ro.set(3, inSlit);
    });
  }
});

