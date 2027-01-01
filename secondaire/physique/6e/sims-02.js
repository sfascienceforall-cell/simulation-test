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
  aRetenir: "F = |q|·v·B·sin θ, et la force est perpendiculaire au vecteur vitesse et au vecteur champ (règle de la main droite pour q > 0, sens inversé pour q < 0). Si la vitesse est perpendiculaire au champ : trajectoire circulaire de rayon r = m·v/(|q|·B). La période T = 2π·m/(|q|·B) ne dépend pas de la vitesse.",
  piege: "La force magnétique ne travaille pas : elle ne peut ni accélérer ni ralentir la particule, seulement la dévier. Une charge immobile (v = 0) ne subit aucune force magnétique. Regarde l'échelle sous le dessin : pour la même vitesse, le cercle du proton est 1 836 fois plus grand que celui de l'électron. Le mouvement est montré au ralenti.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28.6, tour = 0, T0 = 0, G = {}, drag = false, ph = 0, ech = 3.5e-3, N = 3.5e-3, P0 = 4.4;
    var parts = {e: {n: "Électron", m: 9.109e-31, q: -1.602e-19}, p: {n: "Proton", m: 1.6726e-27, q: 1.602e-19}, a: {n: "Particule α", m: 6.6447e-27, q: 3.204e-19}};
    var sel = k.seg("Particule", [["e", "Électron"], ["p", "Proton"], ["a", "Particule α"]], "e", stop), v = k.slider("Vitesse v", 0.5, 10, 0.5, 3, "·10⁶ m/s", stop), B = k.slider("Champ B", 1, 100, 1, 10, "mT", stop), dirB = k.seg("Sens de B", [["in", "⊗ entrant"], ["out", "⊙ sortant"]], "in", stop), duo = k.toggle("Ajouter une charge deux fois plus rapide", true, stop);
    var demo = D.demo(k, function(){ sel.set("e"); v.set(3); dirB.set("in"); duo.set(true); N = ech = 3.5e-3; tour = 0; drive(0); }), ro = k.readouts(["Rayon r", "Période T", "Sens de rotation"]), nt = D.note(k), st = {B: 10, lap: 0, tours: 0};
    function stop(){ if (demo.on){ B.set(Math.round(st.B)); ph = st.lap; } demo.stop(); }
    /* ---- démo : départs à 0,6 ; 7,6 ; 17,6 (champ doublé) ; lap = nombre de tours ; au deuxième tour, le champ revient à 10 mT sous la question ---- */
    function drive(t){ var b = 10, l = 0; if (t < 7.6){ l = D.clamp((t - 0.6) / P0, 0, 1); if (tour) b = D.lerp(20, 10, D.ease(D.u(t, 0.05, 0.55))); } else if (t < 16.4) l = (t - 7.6) / P0; else if (t < 17.6){ l = 2; b = D.lerp(10, 20, D.ease(D.u(t, 16.5, 17.4))); } else { b = 20; l = (t - 17.6) / (P0 / 2); }
      st = {B: b, lap: l}; var bb = Math.round(b); if (+B.value !== bb) B.set(bb); }
    var TI = [[0, null, null, [[["Deux électrons, un 2 fois"]], [["plus rapide : "], ["qui gagne ?", "RO"]]]],
      [5, [["Égalité : "], ["3,57 ns", "RO"]], ["un tour bouclé en même temps"]],
      [7.6, null, null, [[["Vitesse × 2", "BL"], [" :"]], [["cercle 2 fois plus grand", "VE"]]]],
      [11.8, [["La "], ["force", "OR"], [" dévie la charge"]], ["toujours perpendiculaire à la vitesse"]],
      [16.4, "Et si on double le champ ?", null],
      [19.8, [["Champ × 2 : "], ["durée ÷ 2", "RO"]], ["et des cercles deux fois plus petits"]],
      [24.2, null, null, [[["Personne ne gagne :"]], [["ils finissent "], ["ensemble", "RO"]]]]];
    /* titre en grand, sur une ligne s'il tient, sinon sur deux ; morceaux [texte, couleur] */
    function grand(ctx, W, L, al){ var s = W < 420 ? 26 : 30, U = L[0].concat([[" "]], L[1]), lg = function(P, z){ return P.reduce(function(a, p){ return a + M.w(ctx, p[0], z, "b"); }, 0); }, un = lg(U, s - 2) <= W - 40, R = un ? [U] : L; if (un) s -= 2; else while (s > 18 && Math.max(lg(L[0], s), lg(L[1], s)) > W - 38) s -= 0.5; ctx.save(); ctx.globalAlpha *= al; R.forEach(function(P, i){ var x = 20; P.forEach(function(p){ x += M.T(ctx, p[0], x, un ? 40 : 30 + 34 * i, {s: s, st: "b", c: p[1]}); }); }); ctx.restore(); }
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
      if (on && h[3]) grand(ctx, W, h[3], D.u(t, h[0], h[0] + 0.3)); else if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [[p.n + " : cercle de "], [len(r), "VE"]], ["un tour en " + dur(T) + ", dans le sens " + (ccw ? "inverse des" : "des") + " aiguilles d'une montre", "un tour en " + dur(T) + ", sens " + (ccw ? "inverse des" : "des") + " aiguilles", "un tour en " + dur(T)]);
      /* formule : toujours à la même place */
      var s = mob ? 30 : 36, yE = 118, fr = {f: [[["2π*m*"]], [["|*q*|·"], ["*B*"]]]}, eR = [["*r*", "VE"], [" = "], {f: [[["*m*·"], ["*v*", "BL"]], [["|*q*|·*B*"]]]}], eT = [["*T* = "], fr], L;
      if (!on) L = eR.concat([[" ≈ "], [len(r), "VE"]]); else if (t < 5) L = [["temps écoulé : "], [D.fx(st.lap * 3.5726, 2) + " ns", "RO"]]; else if (t < 7.6) L = [["*T*_{1}"], [" = "], ["*T*_{2}"], [" ≈ "], ["3,57 ns", "RO"]]; else if (t < 11.8) L = eR; else if (t < 16.4) L = [["*F*", "OR"], [" = |*q*|·"], ["*v*", "BL"], ["·*B*"]]; else L = eT.concat([[t < 19.8 ? " = " : " ≈ "], [t < 19.8 ? "?" : "1,79 ns", "RO"]]);
      M.eq(ctx, L, W / 2, yE, {s: s, mx: W - 32});
      if (!on) M.T(ctx, M.pick(ctx, ["*T* = 2π*m*/(|*q*|·*B*) = " + dur(T) + ", quelle que soit la vitesse", "*T* = 2π*m*/(|*q*|·*B*) = " + dur(T)], 16, "", W - 32), W / 2, mob ? 166 : 169, {s: 16, a: "center"});
      /* la bobine, vue de face, et son champ */
      var cx = W / 2, Ro = Math.min((W - 24) / 2, 190), cy = 568 - Ro - (mob ? 20 : 0), Ri = Ro - 13, Ra = Ri - 20, i, sy = cy - Ra; if (mob) cy -= 2;
      M.cercle(ctx, cx, cy, Ro, "GR", 1.4); M.cercle(ctx, cx, cy, Ri, "GR", 1.4); D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, M.pale(ctx, "GR", 0.35)); ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i < 150; i++){ var a = i / 150 * 6.28319; ctx.moveTo(cx + Ri * Math.cos(a), cy + Ri * Math.sin(a)); ctx.lineTo(cx + Ro * Math.cos(a + 0.05), cy + Ro * Math.sin(a + 0.05)); } ctx.stroke(); ctx.restore(); });
      if (!on && !drag){ var q0 = rM / N; if (q0 > 1.001 || q0 < 0.3){ N = rM / 0.72; } ech *= Math.pow(N / ech, 0.12); if (Math.abs(ech / N - 1) < 0.002) ech = N; ech = Math.max(ech, rM); } else if (on) ech = N = 3.5e-3;
      var sc = Ra / ech, R1 = r * sc, R2 = 2 * R1; G.sc = sc; G.S = [cx, sy]; var c1 = sy + R1, c2 = sy + R2, out = dirB.value === "out";
      /* textes fixes dans le champ : on n'y dessine pas de symbole */
      var box = [], sA = on ? Math.max(1 - D.u(t, 7.3, 7.6), D.u(t, 16.4, 16.6)) : 1, sB = on ? Math.min(D.u(t, 7.6, 8), 1 - D.u(t, 11.5, 11.8)) : 0, tx = function(z, x, y, sz, col, a){ var w = M.w(ctx, z, sz); box.push([x - w / 2 - 8, y - 16, x + w / 2 + 8, y + 16]); return function(){ part(ctx, a, function(){ M.T(ctx, z, x, y, {s: sz, c: col, a: "center"}); }); }; }, TX = [], vs = function(z){ return D.nz(z, 1) + "·" + SUP(6) + " m/s"; };
      if (sA > 0){ var w1 = 2 * R1 - 44; var tl = w1 > 92 && (!on || t < 16.4); if (w1 > 40) TX.push(tx(tl ? vs(+v.value) : "*v*", cx, on ? c1 : c1 - Math.min(18, R1 * 0.3), tl ? 15.5 : 20, "BL", sA)); if (two && R2 > 60) TX.push(tx(tl ? vs(2 * v.value) : "2*v*", cx, c2 + R2 * 0.55, tl ? 15.5 : 20, "BL", sA)); }
      if (sB > 0){ TX.push(tx("1,71 mm", cx - R1 * (mob ? 0.36 : 0.48), c1 - 13, mob ? 14.5 : 15.5, "VE", sB)); TX.push(tx("3,41 mm", cx + R2 * (mob ? 0.74 : 0.59), c2 - 13, mob ? 14.5 : 16, "VE", sB)); }
      var pas = mob ? 38 : 44, nn = Math.ceil(Ri / pas), ix, iy; for (ix = -nn; ix <= nn; ix++) for (iy = -nn; iy <= nn; iy++){ var X = cx + (ix + 0.5) * pas, Y = cy + (iy + 0.5) * pas; if (Math.hypot(X - cx, Y - cy) > Ri - 12) continue; if (box.some(function(b){ return X > b[0] - 6 && X < b[2] + 6 && Y > b[1] - 6 && Y < b[3] + 6; })) continue; symb(ctx, X, Y, out, M.pale(ctx, "GR", 0.5), 5.5); }
      /* cercles : trajectoire complète en tirets, chemin déjà parcouru en trait plein */
      var n = Math.min(1, lap), A0 = -Math.PI / 2, chem = function(R, yc, w){ if (R < 2) return; D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, M.pale(ctx, "EN", 0.55)); ctx.lineWidth = 1.3; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(cx, yc, R, 0, 6.2832); ctx.stroke(); ctx.restore(); if (n > 0.002){ ctx.save(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = w; ctx.beginPath(); ctx.arc(cx, yc, R, A0, A0 + g * n * 6.28318, g < 0); ctx.stroke(); ctx.restore(); } }); };
      if (two) chem(R2, c2, 2.2); chem(R1, c1, 2.2); M.line(ctx, [[cx, sy - 9], [cx, sy + 9]], "RO", 2.6);
      if (sB > 0) part(ctx, sB, function(){ M.pt(ctx, cx, c1, "VE", 3.5); M.fl(ctx, cx, c1, cx - R1, c1, "VE", 1.8, 9); M.pt(ctx, cx, c2, "VE", 3.5); M.fl(ctx, cx, c2, cx + R2, c2, "VE", 1.8, 9); });
      TX.forEach(function(f){ f(); });
      /* charges, vitesses, forces ; au départ et à l'arrivée elles sont dessinées côte à côte */
      var u = lap - Math.floor(lap), cote = two ? 10 * Math.max(1 - Math.min(u, 1 - u) / 0.035, 0) : 0, sv = 20 + 1.8 * v.value, sf = Math.min(D.clamp(23 + 9 * Math.log10(Bt / 0.01), 14, 34), Math.max(8, R1 - 18)), fF = on ? Math.min(D.u(t, 11.8, 12.2), 1 - D.u(t, 16.1, 16.4)) : 1, mv = function(R, yc, f, d, pl){ var a = A0 + g * u * 6.283185, ca = Math.cos(a), sa = Math.sin(a), x = cx + R * ca, y = yc + R * sa - d, vx = -sa * g, vy = ca * g;
        if (!(on && d > 9 && t > 4.9 && t < 7.6)) M.fl(ctx, x + vx * 12, y + vy * 12, x + vx * (12 + sv * f), y + vy * (12 + sv * f), "BL", 2.6, 10);
        part(ctx, fF, function(){ M.fl(ctx, x - ca * 12, y - sa * 12, x - ca * (12 + sf * f), y - sa * (12 + sf * f), "OR", 2.6, 10); if (on ? f === 2 : !two && R > 100){ M.nomvec(ctx, "F", "", x - ca * (26 + sf * f), y - sa * (26 + sf * f), 18, "OR", "center"); M.nomvec(ctx, "v", "", x + vx * (26 + sv * f), y + vy * (26 + sv * f), 18, "BL", "center"); } });
        charge(ctx, x, y, p.q > 0, pl); };
      if (two) mv(R2, c2, 2, cote, true); mv(R1, c1, 1, -cote, false);
      if (on && t > 5 && t < 7.6) D.appel(ctx, cx, sy, 26, M.col(ctx, "RO"), (t - 5) * 1.1);
      /* poignée verte : diamètre du cercle */
      G.h = null; if (!on){ G.h = [cx, sy + 2 * R1]; M.line(ctx, [[cx, c1], [cx, sy + 2 * R1]], "VE", 1.8); M.pt(ctx, cx, c1, "VE", 3.5); if (R1 > 44) M.T(ctx, "*r*", cx + 9, c1 + R1 * 0.5, {s: 19, c: "VE"}); M.poi(ctx, cx, sy + 2 * R1, "VE", 8, T0); }
      /* champ et échelle, dans les coins */
      var yb = mob ? (on ? 186 : 200) : 200, wb; if (on && !mob) yb = 192; symb(ctx, 28, yb, out, "EN", 8); wb = M.T(ctx, "*B* = " + D.fx(Bt * 1e3, 0) + " mT", 43, yb, {s: 16.5}); if (!mob) M.T(ctx, out ? "vers toi" : "vers l'arrière", 20, yb + 21, {s: 14.5, c: "GR", st: "i"}); G.b = [18, yb - 13, 46 + wb, yb + 14];
      var nb = D.nice(ech * 0.45), lb = nb * sc; if (lb > 92){ nb /= 2; lb /= 2; } var xb = mob ? W - 20 : W - 20, ybb = mob ? 568 : 562; M.line(ctx, [[xb - lb, ybb - 4], [xb - lb, ybb], [xb, ybb], [xb, ybb - 4]], "VE", 2); M.T(ctx, D.nz(nb >= 0.9995 ? nb : nb >= 0.00995 ? nb * 100 : nb >= 0.995e-4 ? nb * 1000 : nb * 1e6, 2) + (nb >= 0.9995 ? " m" : nb >= 0.00995 ? " cm" : nb >= 0.995e-4 ? " mm" : " µm"), xb, ybb - 15, {s: 15, c: "VE", a: "right"});
      var gz = ech > 20; M.T(ctx, mob ? (gz ? "zone de champ" : "bobine, de face") : gz ? "zone" : "bobine,", 20, mob ? 566 : 543, {s: 14.5, c: "GR", st: "i"}); if (!mob) M.T(ctx, gz ? "de champ" : "vue de face", 20, 561, {s: 14.5, c: "GR", st: "i"});
      M.leg(ctx, W, H - 24, [["*v* : vitesse", "BL"], ["*F* : force", "OR"], ["*r* : rayon", "VE"], ["*T* : durée d'un tour", "RO"]].filter(function(q, i){ return i !== 1 || fF > 0.02; }), mob ? 14 : 15.5); V.end();
      ro.set(0, len(r)); ro.set(1, on && (t < 5 || t > 16.4 && t < 19.8) ? "?" : dur(T)); ro.set(2, ccw ? "↺ anti-horaire" : "↻ horaire");
      nt(on && t < 5 ? "Deux électrons partent en même temps du trait rouge. Le noir va deux fois plus vite que le blanc. Tout est montré très au ralenti." : two ? "Charge 1 : v = " + D.nz(+v.value, 1) + "·10⁶ m/s, r = " + len(r) + ". Charge 2 : 2v = " + D.nz(2 * v.value, 1) + "·10⁶ m/s, r = " + len(2 * r) + ". Même durée pour un tour : " + dur(T) + " (ici, très au ralenti)." : "r = m·v/(|q|·B) = " + len(r) + ". Un tour dure " + dur(T) + " (ici, très au ralenti)."); }
    function symb(ctx, x, y, out, col, R){ M.cercle(ctx, x, y, R, col, 1.3); if (out) D.raw(ctx, function(){ D.disc(ctx, x, y, R * 0.3, M.col(ctx, col)); }); else { var d = R * 0.7; M.line(ctx, [[x - d, y - d], [x + d, y + d]], col, 1.3); M.line(ctx, [[x - d, y + d], [x + d, y - d]], col, 1.3); } }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t -= TF; tour = 1; } drive(demo.t); } else ph += dt / D.clamp(P0 * Math.sqrt(10 / B.value), 2, 7); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c02-particule-champ> */

/* <v8 p6-c02-rail-laplace> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : générateur, deux rails, une rangée d'aimants et une tige qui file ; on incline la tige pour faire varier l'angle avec le champ */
var Q = D.Q, H = 620, VI = "#6236c4", BL = "#1a5fa8", ORG = "#d9650f", VE = "#0f7a5c";
SFA.sim({
  id: "p6-c02-rail-laplace", ch: "c02", tag: "Animation",
  titre: "Le rail de Laplace : un courant dans un champ pousse la tige",
  resume: "F = B·I·L·sin θ : une tige posée sur deux rails part toute seule dès que le courant passe. Double le courant, inverse-le, incline la tige.",
  but: "Une tige conductrice est posée sur deux rails, au-dessus d'aimants : le champ magnétique est vertical. Glisse la maquette pour la tourner. Tire l'anneau vert pour incliner la tige par rapport au champ, touche le générateur pour inverser le courant, attrape la tige pour la replacer.",
  aRetenir: "La force de Laplace sur un fil rectiligne : F = B·I·L·sin θ. Elle est maximale quand le fil est perpendiculaire au champ (θ = 90°), nulle quand il lui est parallèle. En inversant le courant ou le champ, on inverse la force. C'est le principe des moteurs et des haut-parleurs.",
  piege: "La force n'est ni dans la direction du champ ni dans celle du courant : elle est perpendiculaire aux deux. Dans la simulation il n'y a pas de frottement et le courant est supposé constant (en réalité l'induction le modifie : chapitre suivant). Le film est ralenti ou accéléré, et l'écart entre les rails est agrandi : lis les valeurs.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 22.2, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c);
    var B = k.slider("Champ B", 0.05, 0.5, 0.05, 0.2, "T", stop), I = k.slider("Intensité I", 0.5, 10, 0.5, 5, "A", stop), L = k.slider("Largeur des rails L", 5, 30, 1, 10, "cm", stop), m = k.slider("Masse de la tige m", 20, 200, 10, 50, "g", stop), th = k.slider("Angle θ entre la tige et le champ", 0, 90, 5, 90, "°", stop), sg = k.seg("Sens du courant dans la tige", [["up", "vers le fond"], ["down", "vers l'avant"]], "up", stop);
    var demo = D.demo(k, function(){ B.set(0.2); L.set(10); m.set(50); orb.remet(); drive(0); }), ro = k.readouts(["Force F", "Accélération", "Durée pour 1 m", "Vitesse après 1 m"]), nt = D.note(k);
    var st = {I: 5, th: 90, dir: 1, p: 0, al: 1, run: 0}, lib = {t: 0, x0: 0, hold: 0};
    function stop(){ if (demo.on){ I.set(Math.round(st.I * 2) / 2); th.set(Math.round(st.th / 5) * 5); } demo.stop(); lib.t = 0; lib.x0 = 0; lib.hold = 0; }
    /* ---- démo : [la tige réapparaît, elle part, durée à l'écran] ; le film est ralenti 2 fois ; remise à zéro (5 A, sens de départ) au début de la boucle, sous la question ---- */
    var RU = [[-1, 0.6, 2], [3.4, 3.8, 2], [7, 8.8, 1.414], [12.2, 14, 1.414], [17.2, 17.6, 1.414]];
    function drive(t){ var i, r = RU[0], n; for (i = 0; i < RU.length; i++) if (t >= RU[i][0]) r = RU[i]; n = RU[RU.indexOf(r) + 1]; var u = D.clamp((t - r[1]) / r[2], 0, 1);
      st.p = u * u; st.run = u; st.al = Math.min(D.u(t, r[0], r[0] + 0.25), n ? 1 - D.u(t, n[0] - 0.25, n[0]) : 1); st.dir = t >= 12.2 ? -1 : 1; st.I = D.lerp(5, 10, D.ease(D.u(t, 7.2, 8.2))); st.th = 90;
      var a = Math.round(st.I * 2) / 2, b = Math.round(st.th / 5) * 5, d = st.dir > 0 ? "up" : "down"; if (+I.value !== a) I.set(a); if (+th.value !== b) th.set(b); if (sg.value !== d) sg.set(d); }
    var TI = [[0, ["Un courant peut-il", "pousser une tige ?"], "Q"],
      [3.4, [["Oui : "], ["0,10 N", ORG]], "courant et champ : la tige part"],
      [7, "Et deux fois plus de courant ?", null],
      [8.8, [["Courant × 2 : "], ["force × 2", ORG]], null],
      [12.2, "Et si on inverse le courant ?", null],
      [14, [["La force "], ["s'inverse aussi", ORG]], null],
      [17.2, [["Courant + champ = "], ["force", ORG]], "c'est ce qui fait tourner un moteur"]];
    /* question d'ouverture sur deux lignes, même corps */
    function q2(ctx, W, L){ L.forEach(function(z, i){ ctx.save(); ctx.translate(0, i * 31 - 3); D.Q.head(ctx, W, z, null, 1); ctx.restore(); }); }
    c.pointer(function(type, q){ var p = V.pt(q), h = G.h, on = h && Math.hypot(p.x - h[0], p.y - h[1]) < 24, og = G.g && Math.hypot(p.x - G.g[0], p.y - G.g[1]) < 30, ot = G.t && Math.hypot(p.x - G.t[0], p.y - G.t[1]) < 30, i, best, bd;
      if (type === "down" && og && !on){ stop(); sg.set(sg.value === "up" ? "down" : "up"); return; }
      if (orb.geste(type, p, on || ot || p.y > 412)) return;
      if (type === "move"){ c.cv.style.cursor = on || ot ? "grab" : og ? "pointer" : p.y < 412 ? "grab" : "default"; return; }
      if (type === "down"){ if (on){ stop(); drag = "h"; } else if (ot){ stop(); drag = "t"; } }
      if (type === "drag" && drag === "h"){ bd = 1e9; for (i = 0; i <= 90; i += 5){ var z = G.hp(i), d = Math.hypot(z[0] - p.x, z[1] - p.y); if (d < bd){ bd = d; best = i; } } th.set(best); }
      if (type === "drag" && drag === "t"){ var w = G.Y.inv(p.x, p.y, 0.45), x = D.clamp((w[0] + 0.9) / 2, 0, 1); lib.x0 = sg.value === "up" ? Math.min(0.9, x) : Math.min(0.9, 1 - x); lib.t = 0; }
      if (type === "up") drag = null; });
    function nA(a){ return a < 1e-9 ? "0" : D.fx(a, a < 0.1 ? 4 : a < 9.995 ? 2 : 1); }
    function f2(v, d){ return D.fx(v, d); }
    function nF(F){ if (F < 1e-9) return "0"; var d = 2; while (d < 4 && F > 0 && (F < 2 * Math.pow(10, -d) || Math.abs(F * Math.pow(10, d) - Math.round(F * Math.pow(10, d))) > 1e-6 && F < 10 * Math.pow(10, -d))) d++; return D.fx(F, d); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), Bv = +B.value, Iv = on ? st.I : +I.value, Id = Math.round(Iv * 2) / 2, Lv = L.value / 100, mv = m.value / 1000, tv = on ? st.th : +th.value, si = Math.sin(tv * Math.PI / 180), dir = on ? st.dir : sg.value === "up" ? 1 : -1;
      var F = Bv * Iv * Lv * (tv === 0 ? 0 : si), ac = F / mv, t1 = ac > 0 ? Math.sqrt(2 / ac) : Infinity, v1 = Math.sqrt(2 * ac), Dd = isFinite(t1) ? D.clamp(2 * t1, 1.6, 6) : 4, cache = on && t < 3.4, flou = on && (t >= 7 && t < 8.8 || t >= 12.2 && t < 14);
      var pos = on ? st.p : Math.min(1, lib.x0 + (ac > 0 ? Math.pow(lib.t / Dd, 2) : 0)), al = on ? st.al : lib.hold > 0.55 ? 1 - D.u(lib.hold, 0.55, 0.8) : lib.x0 ? 1 : D.u(lib.t, -0.3, 0), run = on ? st.run * 1 : ac > 0 ? Math.sqrt(Math.max(0, pos - lib.x0)) : 0;
      if (!on && lib.t < 0) pos = lib.x0;
      Q.fond(ctx, c.W, c.H); if (on && h[2] === "Q") q2(ctx, W, h[1]); else if (on) Q.head(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else Q.head(ctx, W, F > 0 ? [["Force : "], [nF(F) + " N", ORG]] : [["Tige parallèle au champ : "], ["0 N", ORG]], F > 0 ? ["la tige parcourt 1 m en " + f2(t1, 2) + " s et arrive à " + f2(v1, 1) + " m/s", "1 m en " + f2(t1, 2) + " s, arrivée à " + f2(v1, 1) + " m/s"] : ["le courant passe, mais aucune force ne pousse la tige", "aucune force ne la pousse"]);
      var SS = Math.min(W / 3.74, 110), Lu = 0.52 + 0.34 * (L.value - 5) / 25, bf = Lu / 2, c0 = 0.4, bb = bf - Lu * si, cb = c0 + Lu * Math.cos(tv * Math.PI / 180), Y = G.Y = Q.cadre(SS, W * 0.5 - SS * 0.06, mob ? 258 : 264, dk, orb, [[-1.47, -0.53, -0.16], [1.75, -0.53, -0.16], [1.75, 0.67, -0.16], [-1.47, 0.67, -0.16], [-1.3, -0.3, 1], [1.2, -0.3, 1]], W, 84, 412), I3 = Y.I;
      var X = function(u){ return dir > 0 ? -0.9 + 2 * u : 1.1 - 2 * u; }, xr = X(pos), r0 = 0.115, eT = 0.2, acier = dk ? "#93a6c2" : "#8794a6", AR = [-0.185, 0.715], gb = 0.22, A0 = -1.02, A1 = 1.24;
      G.hp = function(i){ var a = i * Math.PI / 180; return I3(A1, bf - Lu * Math.sin(a), c0 + Lu * Math.cos(a)); };
      function poteau(x, a, b, hh){ Y.boite(x, a - 0.045, b - 0.045, 0, 0.09, 0.09, 0.03, dk ? "#31496d" : "#5f7088"); Y.tige(x, [a, b, 0.03], [a, b, hh], 0.032, acier); }
      function fl(a){ Y.fleche(ctx, [a, 0, 0.17], [a, 0, 0.17 + 0.72], mob ? 3 : 3.8, D.nt(ctx, VI)); }
      /* tige ronde en cuivre poli : reflet le long de la tige, bout clair */
      function cuivre(x, p, q, bout){ var A = I3(p[0], p[1], p[2]), B = I3(q[0], q[1], q[2]), e = eT * Y.S, l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, nx = -(B[1] - A[1]) / l * e / 2, ny = (B[0] - A[0]) / l * e / 2; if (ny > 0){ nx = -nx; ny = -ny; }
        x.save(); x.lineCap = "round"; x.lineWidth = e; x.strokeStyle = D.lin(x, A[0] + nx, A[1] + ny, A[0] - nx, A[1] - ny, [[0, "#c9642a"], [0.2, "#f29a5c"], [0.36, "#ffe3c8"], [0.5, "#f08c48"], [0.8, "#bf5a22"], [1, "#8a3b12"]]); x.beginPath(); x.moveTo(A[0], A[1]); x.lineTo(B[0], B[1]); x.stroke();
        if (bout){ x.fillStyle = "#f7b083"; x.strokeStyle = "#a04a1a"; x.lineWidth = 1.2; x.beginPath(); x.ellipse(B[0] + (B[0] - A[0]) / l * e * 0.16, B[1] + (B[1] - A[1]) / l * e * 0.16, e * 0.26, e * 0.42, Math.atan2(B[1] - A[1], B[0] - A[0]), 0, 6.2832); x.fill(); x.stroke(); } x.restore(); }
      Q.scene(ctx, function(){
        /* décor fixe : plateau, règle, aimants, générateur */
        Q.calque(mem, ctx, W, H, "d" + Y.S.toFixed(2) + Y.CX.toFixed(1) + Y.CY.toFixed(1), function(x){ Y.socle(x, -1.42, 1.7, -0.48, 0.62, {sol: "parquet", ep: 0.14}); var i;
          /* règle graduée, à plat devant les rails */
          Y.poly(x, [[-0.94, 0.49, 0.004], [1.14, 0.49, 0.004], [1.14, 0.59, 0.004], [-0.94, 0.59, 0.004]], dk ? "#c9b98a" : "#fff6d8"); for (i = 0; i <= 20; i++) Y.poly(x, [[-0.903 + i * 0.1, 0.49, 0.006], [-0.897 + i * 0.1, 0.49, 0.006], [-0.897 + i * 0.1, i % 10 ? 0.525 : 0.56, 0.006], [-0.903 + i * 0.1, i % 10 ? 0.525 : 0.56, 0.006]], "#4a4230");
          Y.poly(x, [[-0.96, -0.2, 0.003], [1.24, -0.2, 0.003], [1.24, 0.32, 0.003], [-0.96, 0.32, 0.003]], dk ? "#0d1830" : "#c9a877");
          for (i = 0; i < 7; i++){ var a = -0.92 + i * 0.3; Y.boite(x, a, -0.24, 0, 0.27, 0.48, 0.16, dk ? "#5b6b84" : "#a9b4c2"); if (i === 4) Y.plan(x, [a + 0.135, 0, 0.161], [0.1, 0, 0], [0, 0.1, 0], function(z){ z.scale(0.05, 0.05); z.fillStyle = dk ? "#f2f6fb" : "#1d2b40"; z.font = "800 52px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillText("N", 0, 0); }); } });
        /* générateur : la borne + est rouge, la borne − bleue ; elles changent de place quand on inverse */
        Y.ombre(ctx, -1.18, gb, 0.24, 0.2); Y.boite(ctx, -1.38, gb - 0.2, 0, 0.32, 0.4, 0.34, dk ? "#8a6428" : "#e0a53f"); Y.plan(ctx, [-1.06, gb + 0.17, 0.29], [0, -0.34, 0], [0, 0, -0.17], function(z){ z.fillStyle = "#b9832a"; z.fillRect(0.1, 0.1, 0.8, 0.14); z.fillRect(0.1, 0.44, 0.8, 0.14); z.fillRect(0.1, 0.78, 0.8, 0.14); });
        Y.plan(ctx, [-1.35, gb + 0.2, 0.29], [0.26, 0, 0], [0, 0, -0.17], function(z){ z.fillStyle = "#10241f"; z.fillRect(0, 0, 1, 1); z.scale(1 / 26, 1 / 17); z.fillStyle = "#7df0c0"; z.font = "800 12.5px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillText(D.nz(Id, 1) + " A", 13, 9.3, 24); });
        var bor = [[gb + 0.1, dir > 0], [gb - 0.1, dir < 0]], bt = bor.map(function(b){ Y.cyl(ctx, -1.16, b[0], 0.34, 0.035, 0.07, b[1] ? "#d23b2c" : "#2f6fc0"); return I3(-1.16, b[0], 0.41); });
        /* rail du fond, sur ses pieds */
        [-0.84, 0.13, 1.1].forEach(function(a){ poteau(ctx, a, bb, cb - 0.015); }); Y.tige(ctx, [A0, bb, cb], [A1, bb, cb], 0.04, acier);
        D.line(ctx, [bt[1], I3(-1.1, (bb - 0.1) / 2, Math.max(0.5, cb + 0.06)), I3(A0, bb, cb)], dk ? "#4d6a93" : "#2f6fc0", mob ? 2.4 : 3);
        /* tige entre les flèches du champ */
        var mi = [xr, (bf + bb) / 2, (c0 + cb) / 2 + r0], e1 = 0.1, db = (bf - bb) / Lu, dc = (c0 - cb) / Lu, P1 = [xr, bf + db * e1, c0 + dc * e1 + r0], P2 = [xr, bb - db * e1, cb - dc * e1 + r0];
        AR.forEach(function(a){ if (a < xr) fl(a); });
        ctx.save(); ctx.globalAlpha *= al; Y.poly(ctx, [[xr - 0.07, bf - 0.02, 0.165], [xr + 0.1, bf - 0.02, 0.165], [xr + 0.1, bb + 0.02, 0.165], [xr - 0.07, bb + 0.02, 0.165]], "#16202e", 0.24); cuivre(ctx, P2, P1, 1); ctx.restore();
        AR.forEach(function(a){ if (a >= xr) fl(a); });
        /* rail de devant */
        [-0.84, 0.13, 1.1].forEach(function(a){ poteau(ctx, a, bf, c0 - 0.015); }); Y.tige(ctx, [A0, bf, c0], [A1, bf, c0], 0.04, acier); D.line(ctx, [bt[0], I3(-1.08, (bf + 0.1) / 2, 0.5), I3(A0, bf, c0)], dk ? "#a04a3c" : "#d23b2c", mob ? 2.4 : 3); if (dir < 0) D.line(ctx, [bt[0], I3(-1.08, (bf + 0.1) / 2, 0.5), I3(A0, bf, c0)], "#2f6fc0", mob ? 2.4 : 3); if (dir < 0) D.line(ctx, [bt[1], I3(-1.1, (bb - 0.1) / 2, Math.max(0.5, cb + 0.06)), I3(A0, bb, cb)], "#d23b2c", mob ? 2.4 : 3);
        ctx.save(); ctx.globalAlpha *= al; cuivre(ctx, [xr, bf - db * 0.1, c0 - dc * 0.1 + r0], P1, 1); ctx.restore();
        /* sens du courant : chevrons bleus le long du circuit, jusqu'à la tige seulement */
        var C = [[A0, bf, c0 + 0.03], [xr, bf, c0 + 0.03], [xr, bf, c0 + r0 + 0.05], [xr, bb, cb + r0 + 0.05], [xr, bb, cb + 0.03], [A0, bb, cb + 0.03]].map(function(p){ return I3(p[0], p[1], p[2]); }), tot = [0], i; if (dir < 0) C.reverse(); for (i = 1; i < C.length; i++) tot.push(tot[i - 1] + Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]));
        var lg = tot[C.length - 1], pa = mob ? 24 : 30, dec = (T0 * (10 + 5 * Iv)) % pa, z = mob ? 4.4 : 5.4; ctx.save(); ctx.globalAlpha *= al; for (i = 0; i * pa + dec < lg; i++){ var s = i * pa + dec, j = 1; while (j < tot.length - 1 && tot[j] < s) j++; var u = (s - tot[j - 1]) / Math.max(1e-6, tot[j] - tot[j - 1]), x = D.lerp(C[j - 1][0], C[j][0], u), y = D.lerp(C[j - 1][1], C[j][1], u), an = Math.atan2(C[j][1] - C[j - 1][1], C[j][0] - C[j - 1][0]), w; for (w = 0; w < 2; w++) D.line(ctx, [[x - Math.cos(an - 0.75) * z, y - Math.sin(an - 0.75) * z], [x, y], [x - Math.cos(an + 0.75) * z, y - Math.sin(an + 0.75) * z]], w ? (dk ? "#8fc0ff" : BL) : (dk ? "#0c1830" : "#ffffff"), w ? 2.6 : 5); } ctx.restore();
        /* force */
        var fL = F > 0 ? D.clamp(4 * F, 0.14, 1) * dir : 0, pm = I3(mi[0], mi[1], mi[2]); G.t = pm; if (fL && !flou && !cache || on && cache && t > 0.5 && F) { ctx.save(); ctx.globalAlpha *= al; Y.fleche(ctx, [xr + 0.05 * dir, mi[1], mi[2]], [xr + 0.05 * dir + fL, mi[1], mi[2]], mob ? 5 : 6.5, dk ? "#ffa25c" : ORG); ctx.restore(); }
        G.g = I3(-1.22, gb, 0.3); });
      /* étiquettes */
      var bw = D.T(ctx, " : champ", W - 18, 98, {s: 14, w: 800, c: VI, a: "right"}); D.M.nomvec(ctx, "B", "", W - 18 - bw, 97, 17, VI, "right"); D.T(ctx, "I : courant", W - 18, 118, {s: 14, w: 800, c: BL, a: "right"}); var pf = I3(xr, (bf + bb) / 2, (c0 + cb) / 2 + 0.05), ty = Math.min(pf[1] - (mob ? 62 : 72), I3(xr, bb, cb)[1] - 34); ctx.save(); ctx.globalAlpha *= al; Q.tag(ctx, pf[0], Math.max(104, ty), [[cache || flou ? "F = ?" : "F = " + nF(F) + " N", ORG, mob ? 15 : 17]], pf[0], pf[1] - 6, W); ctx.restore();
      /* cote de L : sur le bois, devant le bout des rails, parallèle à la tige */
      var k0 = I3(1.34, bf, 0.005), k1 = I3(1.34, bb, 0.005 + cb - c0), vL = D.nt(ctx, VE), km = [(k0[0] + k1[0]) / 2, (k0[1] + k1[1]) / 2]; D.raw(ctx, function(){ D.line(ctx, [I3(1.17, bf, 0.005), I3(1.39, bf, 0.005)], vL, 1.4); D.line(ctx, [I3(1.17, bb, 0.005 + cb - c0), I3(1.39, bb, 0.005 + cb - c0)], vL, 1.4); D.arrow(ctx, km[0], km[1], k0[0], k0[1], vL, 2.2, 8); D.arrow(ctx, km[0], km[1], k1[0], k1[1], vL, 2.2, 8); });
      D.T(ctx, "L = " + D.nz(+L.value, 0) + " cm", Math.min(W - 44, km[0] + 0.19 * Y.S), km[1] + 0.18 * Y.S, {s: 14.5, w: 800, c: VE, halo: true});
      var g0 = I3(-1.03, 0.54, 0), g1 = I3(1.27, 0.54, 0); D.raw(ctx, function(){ var cr = dk ? "#f0dfc2" : "#3d2c12"; D.T(ctx, "0", g0[0], g0[1], {s: 14, w: 800, c: cr}); D.T(ctx, "1 m", g1[0], g1[1], {s: 14, w: 800, c: cr}); });
      /* angle entre la tige et le champ */
      if (tv < 89.5){ ctx.save(); ctx.globalAlpha *= al; var ar = [], i9, zz = c0 + r0; for (i9 = 0; i9 <= 12; i9++){ var f9 = tv * Math.PI / 180 * i9 / 12; ar.push(I3(xr, bf - 0.34 * Math.sin(f9), zz + 0.34 * Math.cos(f9))); } D.line(ctx, [I3(xr, bf, zz), I3(xr, bf, zz + 0.62)], VI, 2, [5, 4]); D.line(ctx, ar, VE, 2.4); var q9 = I3(xr, bf, zz + 0.44); D.T(ctx, "θ = " + D.fx(tv, 0) + "°", Math.max(74, q9[0] - 6), q9[1], {s: 15.5, w: 800, c: VE, a: "right", halo: true}); ctx.restore(); }
      var qh = G.h = G.hp(tv); D.raw(ctx, function(){ D.disc(ctx, qh[0], qh[1], 7.5, "#ffffff"); }); ctx.save(); ctx.strokeStyle = D.GREEN; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(qh[0], qh[1], 7.5, 0, 6.2832); ctx.stroke(); ctx.restore(); if (!on) D.appel(ctx, qh[0], qh[1], 9, "#0f7a5c", T0);
      if (!SFA.studio) orb.conseil(ctx, 96, 402, T0);
      /* carte : calcul, puis vitesse de la tige au cours du temps */
      var x0 = 14, y0 = 420, w0 = W - 28, by = x0 + 16, un = W > 440, c1 = mob ? 13.8 : 15.5; Q.carte(ctx, x0, y0, w0, H - y0 - 12);
      var P = [["F = ", ORG], [D.nz(Bv, 2) + (un ? " T" : ""), VI], [" × ", D.MUT], [D.nz(Id, 1) + (un ? " A" : ""), BL], [" × ", D.MUT], [f2(Lv, 2) + (un ? " m" : ""), VE], [" × ", D.MUT], ["sin " + D.fx(tv, 0) + "°", VE], [" = ", D.MUT], [cache || flou ? "?" : nF(F) + " N", ORG]]; while (D.segW(ctx, P, c1) > w0 - 28) c1 -= 0.2; D.seg(ctx, P, by, y0 + 20, c1, "left");
      var xm = on ? 1.5 : isFinite(t1) ? D.nice(t1 * 0.999) * (D.nice(t1 * 0.999) / 2 >= t1 ? 0.5 : 1) : 2, ym = on ? 3 : v1 > 0 ? D.nice(v1 * 0.999) : 1, gr = function(M, n){ var o = [], i; for (i = 0; i <= n; i++) o.push([M * i / n, D.nz(M * i / n, M < 0.5 ? 2 : M < 1 ? 2 : 1)]); return o; };
      var A = D.plot(ctx, {L: by + 30, R: x0 + w0 - 24, T: y0 + 62, B: H - 54, x0: 0, x1: xm, y0: 0, y1: ym, xt: on ? gr(1.5, 3) : gr(xm, xm / Math.pow(10, Math.floor(Math.log10(xm) + 1e-9)) > 1.5 && xm / Math.pow(10, Math.floor(Math.log10(xm) + 1e-9)) < 2.5 ? 4 : 5), yt: on ? gr(3, 3) : gr(ym, 2)});
      D.T(ctx, "vitesse de la tige (m/s)", by, y0 + 43, {s: 13.5, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "durée (s)", A.R, A.B + 25, {s: 13.5, w: 700, c: D.MUT, a: "right"});
      var ref = on && t >= 8.8 && t < 12.2; if (ref){ D.line(ctx, [[A.X(0), A.Y(0)], [A.X(1), A.Y(2)]], D.MUT, 1.8, [5, 4]); D.T(ctx, "5 A", A.X(1) + 7, A.Y(2) - 2, {s: 13.5, w: 800, c: D.MUT, a: "left"}); }
      var tr = isFinite(t1) ? t1 * run : 0, vr = ac * tr, px = A.X(Math.min(xm, tr)), py = A.Y(Math.min(ym, vr)); if (F > 0 && !flou){ ctx.save(); ctx.globalAlpha *= al; D.line(ctx, [[A.X(0), A.Y(0)], [px, py]], BL, 3.2); if (run > 0.02) D.dot(ctx, px, py, BL, 6); if (run > 0.995 && !cache) { var dr = px + 78 < W - 16; D.T(ctx, D.fx(vr, 1) + " m/s", dr ? px + 13 : px + 6, dr ? py : py + 21, {s: 15, w: 800, c: BL, a: dr ? "left" : "right", halo: true}); } ctx.restore(); }
      V.end();
      cache = cache || flou; ro.set(0, cache ? "?" : nF(F) + " N"); ro.set(1, cache ? "?" : nA(ac) + " m/s²"); ro.set(2, cache ? "?" : isFinite(t1) ? f2(t1, 2) + " s" : "elle ne part pas"); ro.set(3, cache ? "?" : F > 0 ? f2(v1, 1) + " m/s" : "0 m/s");
      var ra = on ? 2 : Dd / t1; nt(cache ? "Les aimants donnent un champ vertical de 0,2 T ; le générateur débite un courant constant. Regarde la tige." : F > 0 ? "F = B·I·L·sin θ = " + nF(F) + " N ; a = F/m = " + nA(ac) + " m/s². " + (Math.abs(ra - 1) < 0.05 ? "Film en vitesse réelle." : ra > 1 ? "Film ralenti " + D.nz(ra, 1) + " fois." : "Film accéléré " + D.nz(1 / ra, 1) + " fois.") : "La tige est parallèle au champ : sin 0° = 0, donc F = 0, même avec un grand courant.", F > 0 ? "" : "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag){ var F = B.value * I.value * L.value / 100 * Math.sin(th.value * Math.PI / 180), t1 = F > 1e-9 ? Math.sqrt(2 * m.value / 1000 / F) : 0, Dd = D.clamp(2 * t1, 1.6, 6); if (!t1) lib.t = 0; else if (lib.x0 + Math.pow(Math.max(0, lib.t) / Dd, 2) >= 1){ lib.hold += dt; if (lib.hold > 0.8){ lib.hold = 0; lib.t = -0.3; lib.x0 = 0; } } else lib.t += dt; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c02-rail-laplace> */

/* <v8 p6-c02-moteur-cc> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : le moteur en miniature, ouvert : aimants, spire, bagues, balais et pile ; on tourne la maquette, on attrape la spire */
var Q = D.Q, H = 622, Z0 = 0.70, WB = 0.51, LB = 0.60, AIRE = 0.01, JM = 0.005, FR = 0.02;
SFA.sim({
  id: "p6-c02-moteur-cc", ch: "c02", tag: "Moteur",
  titre: "Le moteur à courant continu et son commutateur",
  resume: "Une spire dans un champ : le couple change avec l'angle. Lâche le moteur, saisis la spire à la main, compare avec et sans commutateur.",
  but: "Deux forces opposées font tourner la spire entre les aimants. Attrape-la pour la placer à un angle, puis lâche-la, avec et sans commutateur : le graphe montre le couple selon l'angle. Glisse dans le vide pour tourner la maquette.",
  aRetenir: "Une spire de N tours, d'aire A, dans un champ B : couple Γ = N·B·I·A·cos α (α = angle entre le plan de la spire et B). Sans commutateur, le couple s'inverse après 90° et la spire se stabilise (plan perpendiculaire à B). Le commutateur inverse le courant à chaque demi-tour : le couple garde le même sens, la spire tourne.",
  piege: "Le couple n'est pas constant : il s'annule quand le plan de la spire est perpendiculaire au champ (« point mort »). Un vrai moteur utilise plusieurs bobines décalées pour lisser le couple. La vitesse est calculée avec un frottement visqueux simple (modèle simplifié).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.2, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), al = 0, om = 0, omf = 0, hold = false, run = true, ph = 0, RA = Math.PI / 180;
    var N = k.slider("Nombre de spires N", 20, 200, 10, 100, "", stop), B = k.slider("Champ B", 0.05, 0.5, 0.05, 0.1, "T", stop), I = k.slider("Intensité I", 0.5, 5, 0.5, 2, "A", stop);
    var comm = k.seg("Collecteur", [["avec", "Avec commutateur"], ["sans", "Sans commutateur"]], "avec", function(){ stop(); if (Math.abs(om) < 0.3) om = 0.6; });
    k.button("Lâcher / arrêter le moteur", function(){ stop(); run = !run; if (!run) om = 0; }, true); k.button("Remettre à 20°", function(){ stop(); al = 20 * RA; om = omf = 0; });
    var demo = D.demo(k, function(){ N.set(100); B.set(0.1); I.set(2); orb.remet(); run = true; drive(0); }), ro = k.readouts(["Couple maximal", "Couple moyen sur un tour", "Vitesse de rotation", "Couple à l'instant"]), nt = D.note(k);
    function stop(){ if (demo.on){ om = omf = 2; run = true; } demo.stop(); }
    /* angle de la démo, en degrés */
    function aD(t){ if (t < 3.2){ var u = t / 3.2; return -400 + 348 * (1 - Math.pow(1 - u, 1.7)); } if (t < 6) return -52 + 62 * (t - 3.2) / 2.8; if (t < 7) return 10 + 80 * D.ease(t - 6); if (t < 11) return 90; if (t < 16){ var s = t - 11; return 90 + 78 * Math.exp(-0.85 * s) * Math.sin(4.6 * s); } if (t < 21.2) return 90 + 272 * Math.pow((t - 16) / 5.2, 1.25); return 362 + 1758 * (0.38 * (t - 21.2) / 6 + 0.62 * Math.pow((t - 21.2) / 6, 2)); }
    function drive(t){ var w = t >= 11 && t < 16 ? "sans" : "avec"; if (comm.value !== w) comm.set(w); al = aD(t) * RA; }
    var QU = [[["Pourquoi un moteur"]], [["tourne-t-il ?"]]], FI = [[["Le courant "], ["s'inverse", "#0f7a5c"]], [["à chaque demi-tour"]]], TI = [[0, ""],
      [3.2, [["Deux forces opposées : "], ["elle tourne", "#c2570c"]], ["dans la spire, le courant va puis revient"]],
      [7, [["À 90°, "], ["rien ne la fait tourner", "#c8372d"]], ["le couple, ce qui fait tourner, est nul"]],
      [11, [["Sans inverseur, "], ["elle se bloque", "#c8372d"]], ["après 90°, les forces la ramènent en arrière", "après 90°, les forces la ramènent"]],
      [16, [["L'inverseur "], ["retourne le courant", "#0f7a5c"]], ["son vrai nom : le commutateur"]],
      [21.2, ""]];
    /* question et conclusion : en grand, sur une ligne si elle tient, sinon sur deux ; morceaux [texte, couleur] */
    function grand(ctx, W, L, al){ var dk = D.dk(ctx), s = W < 420 ? 27 : 30, U = L[0].concat([[" "]], L[1]); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; function lg(P){ return P.reduce(function(a, p){ return a + ctx.measureText(p[0]).width; }, 0); } var R = lg(U) <= W - 32 ? [U] : L; R.forEach(function(P, i){ var x = (W - lg(P)) / 2; P.forEach(function(p){ ctx.fillStyle = dk ? (p[1] ? D.nt(ctx, p[1]) : "#ffffff") : p[1] || "#10305c"; ctx.fillText(p[0], x, R.length > 1 ? 30 + 33 * i : 42); x += ctx.measureText(p[0]).width; }); }); ctx.restore(); }); }
    /* ---- gestes : la spire s'attrape dans le plan vertical qui passe par b = 0 ---- */
    function plan(p){ var Y = G.Y, o = Y.I(0, 0, Z0), a = Y.I(1, 0, Z0), z = Y.I(0, 0, Z0 + 1), ax = a[0] - o[0], ay = a[1] - o[1], zx = z[0] - o[0], zy = z[1] - o[1], dt = ax * zy - zx * ay, X = p.x - o[0], Yy = p.y - o[1]; return [(X * zy - zx * Yy) / dt, (ax * Yy - ay * X) / dt]; }
    c.pointer(function(type, q){ if (!G.Y) return; var p = V.pt(q), o = G.Y.I(0, 0, Z0), pr = Math.hypot(p.x - o[0], p.y - o[1]) < G.Y.S * 0.66, sA = G.A && D.inBox([G.A.L - 8, G.A.T - 10, G.A.R + 8, G.A.B + 14], p); if (orb.geste(type, p, pr || sA || hold || p.y > 424)) return;
      if (type === "move"){ c.cv.style.cursor = sA ? "ew-resize" : p.y < 424 ? "grab" : "default"; return; } if (type === "down" && (pr || sA)){ stop(); hold = pr ? "s" : "g"; om = 0; }
      if (hold && type !== "up"){ if (hold === "s"){ var z = plan(p); if (Math.hypot(z[0], z[1]) > 0.06) al = Math.atan2(z[1], z[0]); } else al = D.clamp(G.A.ix(p.x), 0, 359.5) * RA; } if (type === "up") hold = false; });
    /* ---- dessins ---- */
    function mag(x, Y, a, col, L, al2){ x.save(); x.globalAlpha *= al2; Y.boite(x, a, -0.46, 0.08, 0.30, 0.92, 1.08, [D.shade(col, 0.22), D.shade(col, -0.04), D.shade(col, -0.20)]); x.restore(); var E = [[a, 0.46, 0.08], [a + 0.30, 0.46, 0.08], [a + 0.30, 0.46, 1.16], [a, 0.46, 1.16], [a, 0.46, 0.08]], F = [[a + 0.30, 0.46, 1.16], [a + 0.30, -0.46, 1.16], [a + 0.30, -0.46, 0.08], [a + 0.30, 0.46, 0.08]], T = [[a, 0.46, 1.16], [a, -0.46, 1.16], [a + 0.30, -0.46, 1.16]]; x.save(); x.globalAlpha *= al2 < 1 ? 0.85 : 0.35; [E, F, T].forEach(function(P){ D.line(x, P.map(function(p){ return Y.I(p[0], p[1], p[2]); }), al2 < 1 ? D.shade(col, Y.n ? 0.35 : -0.15) : "#ffffff", 1.4); }); x.restore();
      function let_(o, u, v){ Y.plan(x, o, u, v, function(z){ z.scale(0.01, 0.01); z.fillStyle = "#ffffff"; z.font = "900 30px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillText(L, 0, 1); }); } if (al2 === 1){ if (orb.a > 0.2) let_([a + 0.302, 0.30, 0.98], [0, -1, 0], [0, 0, -1]); else let_([a + 0.15, 0.462, 0.96], [1, 0, 0], [0, 0, -1]); } if (al2 < 1) let_([a + 0.302, 0.04, 0.90], [0, -1.3, 0], [0, 0, -1.3]); }
    function decor(x, Y, n){ Y.socle(x, -1.28, 1.28, -0.86, 1.56, {sol: "beton", ep: 0.14}); Y.poly(x, [[-1.0, -0.42, 0.001], [1.16, -0.42, 0.001], [1.16, 0.56, 0.001], [-1.0, 0.56, 0.001]], n ? "#000814" : "#1c2f4a", 0.2); Y.boite(x, -1.08, -0.46, 0, 2.16, 0.92, 0.08, n ? "#5a6f90" : "#98a4b4"); Y.boite(x, -0.07, -0.74, 0, 0.14, 0.09, Z0 + 0.07, n ? "#5a6f90" : "#8793a5"); mag(x, Y, -1.06, n ? "#c43a2c" : "#dd4534", "N", 1); }
    function chev(x, px, py, an, e){ x.save(); x.translate(px, py); x.rotate(an); x.fillStyle = "#ffe14a"; x.strokeStyle = "#6b3608"; x.lineWidth = 1; x.beginPath(); x.moveTo(e, 0); x.lineTo(-e * 0.7, -e * 0.85); x.lineTo(-e * 0.25, 0); x.lineTo(-e * 0.7, e * 0.85); x.closePath(); x.fill(); x.stroke(); x.restore(); }
    function suite(x, L, s0, dir, pas, e){ var tot = [0], i, m = 1; for (i = 1; i < L.length; i++) tot.push(tot[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); var lg = tot[tot.length - 1], d = ((s0 * dir) % pas + pas) % pas; for (; d < lg; d += pas){ while (m < tot.length - 1 && tot[m] < d) m++; while (m > 1 && tot[m - 1] > d) m--; var f = (d - tot[m - 1]) / Math.max(1e-6, tot[m] - tot[m - 1]), A = L[m - 1], Z = L[m]; if (Math.hypot(Z[0] - A[0], Z[1] - A[1]) < 2) continue; chev(x, D.lerp(A[0], Z[0], f), D.lerp(A[1], Z[1], f), Math.atan2(Z[1] - A[1], Z[0] - A[0]) + (dir < 0 ? Math.PI : 0), e); } }
    function barre(x, A, Z, col, w){ x.save(); x.strokeStyle = D.shade(col, -0.45); x.lineWidth = w + 2; x.lineCap = "butt"; x.beginPath(); x.moveTo(A[0], A[1]); x.lineTo(Z[0], Z[1]); x.stroke(); x.restore(); D.line(x, [A, Z], col, w); D.line(x, [[A[0] - w * 0.16, A[1] - w * 0.16], [Z[0] - w * 0.16, Z[1] - w * 0.16]], D.shade(col, 0.42), w * 0.3); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), avec = comm.value === "avec", tm = N.value * B.value * I.value * AIRE, ca = Math.cos(al), sa = Math.sin(al), sg = avec ? (ca >= -1e-9 ? 1 : -1) : 1, inst = tm * ca * sg; if (Math.abs(inst) < tm * 1e-6) inst = 0; var deg = ((al / RA) % 360 + 360) % 360, n3 = function(z){ return D.nz(z, tm < 0.0995 ? 3 : 2); };
      Q.fond(ctx, c.W, c.H); var rpm = Math.abs(omf) * 60 / 6.28318;
      if (on && !h[1]) grand(ctx, W, h[0] ? FI : QU, D.u(t, h[0], h[0] + 0.3)); else if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else if (hold || !run) Q.head(ctx, W, [["Couple : "], [n3(inst) + " N·m", Math.abs(ca) < 0.1 ? "#c8372d" : "#c2570c"]], ["spire " + (hold ? "tenue" : "arrêtée") + " à α = " + D.fx(Math.round(deg) % 360, 0) + "°" + (Math.abs(ca) < 0.1 ? " : point mort" : "")]);
      else if (avec) Q.head(ctx, W, [["Elle tourne à "], [D.fx(rpm, 0) + " tr/min", "#0f7a5c"]], ["le commutateur inverse le courant à chaque demi-tour", "le courant s'inverse à chaque demi-tour"]);
      else Q.head(ctx, W, Math.abs(om) < 0.25 && Math.abs(ca) < 0.2 ? [["Elle se bloque à "], ["90°", "#c8372d"]] : "Elle oscille autour de 90°", ["sans commutateur, le couple change de sens"]);
      var SS = Math.min(W / 4.55, 92), CX = W / 2 + 0.30 * SS, CY = 82 + 1.90 * SS + Math.max(0, 332 - 3.50 * SS) * 0.5, PT = [[-1.33, -0.91, 0.05], [1.33, -0.91, 0.05], [1.33, 1.61, -0.3], [-1.33, 1.61, -0.3], [-1.33, 1.61, 0], [1.33, -0.91, -0.3], [-1.06, -0.46, 1.2], [1.06, -0.46, 1.2], [1.06, 0.46, 1.2], [-1.06, 0.46, 1.2]], Y = G.Y = Q.cadre(SS, CX, CY, dk, orb, PT, W, 82, 412), P = Y.I, U = Y.S, ep = 0.6154797 + orb.e, prof = function(a, b, z){ return (Y.prof(a, b) / (1.2247449 * Y.S)) * Math.cos(ep) * 1.2247449 * 1 + z * Math.sin(ep) * 1.2247449; }, bleu = dk ? "#7db2ff" : "#1f5fbf", cuiv = "#d27f2c", lw = Math.max(5, U * 0.085), fil = Math.max(2.6, U * 0.036), px1;
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ decor(x, Y, dk); });
        /* champ B : du pôle N vers le pôle S */
        [[-0.30, 0.34], [0.30, 0.34], [-0.30, 0.98], [0.30, 0.98]].forEach(function(q){ var s; ctx.save(); ctx.globalAlpha *= 0.62; Y.fleche(ctx, [-0.72, q[0], q[1]], [0.70, q[0], q[1]], 2, bleu); ctx.restore(); });
        /* axe, spire, bagues, balais : rangés du fond vers l'avant */
        var s1 = [WB * ca, WB * sa], s2 = [-WB * ca, -WB * sa], L = [], i, pt = function(s, b){ return [s[0], b, Z0 + s[1]]; };
        function seg(p, q, col, w){ var n = 4, j; for (j = 0; j < n; j++)(function(j){ var A = p.map(function(v, m){ return D.lerp(v, q[m], j / n); }), Z = p.map(function(v, m){ return D.lerp(v, q[m], (j + 1) / n); }); L.push([prof((A[0] + Z[0]) / 2, (A[1] + Z[1]) / 2, (A[2] + Z[2]) / 2), function(){ barre(ctx, P(A[0], A[1], A[2]), P(Z[0], Z[1], Z[2]), col, w); }]); })(j); }
        seg([0, -0.70, Z0], [0, 1.16, Z0], dk ? "#9db1cf" : "#9aa6b6", fil * 1.5); seg(pt(s1, -LB), pt(s1, LB), cuiv, lw); seg(pt(s2, -LB), pt(s2, LB), cuiv, lw); seg(pt(s1, -LB), pt(s2, -LB), cuiv, lw);
        [[s1, 1], [s2, -1]].forEach(function(q){ var s = q[0], e = [s[0] * 0.22, s[1] * 0.22]; seg(pt(s, LB), pt(e, LB), cuiv, lw); seg(pt(e, LB), pt(e, 0.76), cuiv, lw * 0.6); });
        /* bagues : un anneau fendu (avec) ou deux anneaux entiers (sans) */
        var RB = 0.145; function bague(b0, b1, c0, demi){ var n = 24, j, FC = []; for (j = 0; j < n; j++){ var g0 = j / n * 6.28319, g1 = (j + 1) / n * 6.28319, gm = (g0 + g1) / 2, m = Math.cos(gm - al), col = demi ? (Math.abs(m) < 0.13 ? "#2b3646" : m > 0 ? c0 : "#a85f12") : c0, pts = [[RB * Math.cos(g0), b0, Z0 + RB * Math.sin(g0)], [RB * Math.cos(g1), b0, Z0 + RB * Math.sin(g1)], [RB * Math.cos(g1), b1, Z0 + RB * Math.sin(g1)], [RB * Math.cos(g0), b1, Z0 + RB * Math.sin(g0)]]; if (prof(Math.cos(gm), 0, Math.sin(gm)) > 0) Y.poly(ctx, pts, D.shade(col, 0.34 * Math.sin(gm) + 0.05)); FC.push([[RB * Math.cos(g0), b1, Z0 + RB * Math.sin(g0)], [RB * Math.cos(g1), b1, Z0 + RB * Math.sin(g1)], [0.06 * Math.cos(g1), b1, Z0 + 0.06 * Math.sin(g1)], [0.06 * Math.cos(g0), b1, Z0 + 0.06 * Math.sin(g0)], D.shade(col, -0.08)]); } FC.forEach(function(f){ Y.poly(ctx, f.slice(0, 4), f[4]); }); }
        L.push([prof(0, 0.86, Z0), function(){ if (avec) bague(0.74, 0.98, "#eda04a", true); else { bague(0.74, 0.84, "#a85f12"); bague(0.89, 0.99, "#eda04a"); } }]);
        /* balais et leurs supports : + à gauche, − à droite */
        var gb = avec ? [0.86, 0.86] : [0.79, 0.94]; [[-1, gb[0], "#d6402f"], [1, gb[1], "#2f6bd0"]].forEach(function(q){ var a = q[0], b = q[1]; L.push([prof(a * 0.22, b, Z0) + (a < 0 ? -0.05 : 0.05), function(){ Y.boite(ctx, a * 0.245 - 0.035, b - 0.035, 0, 0.07, 0.07, Z0 - 0.05, dk ? "#3a4e6b" : "#4a5a70"); Y.boite(ctx, a > 0 ? 0.15 : -0.28, b - 0.05, Z0 - 0.05, 0.13, 0.10, 0.10, q[2]); }]); });
        L.sort(function(p, q){ return p[0] - q[0]; }).forEach(function(q){ q[1](); });
        /* sens du courant dans la spire (chevrons) */
        var loop = [pt(s2, LB), pt(s2, -LB), pt(s1, -LB), pt(s1, LB)].map(function(p){ return P(p[0], p[1], p[2]); }), ech = D.clamp(U * 0.07, 5, 7); suite(ctx, loop, ph, sg, 36, ech * 0.92);
        /* étincelle au moment où le courant s'inverse */
        if (avec && Math.abs(ca) < 0.16 && (on ? t > 15.9 : run && !hold)) [-0.155, 0.155].forEach(function(a){ var p = P(a, 0.90, Z0 + 0.02); D.disc(ctx, p[0], p[1], U * 0.10, "rgba(255,225,74,.55)"); D.disc(ctx, p[0], p[1], U * 0.045, "#ffffff"); });
        /* support avant de l'axe, aimant S ouvert (transparent) */
        Y.boite(ctx, -0.055, 1.08, 0, 0.11, 0.07, Z0 + 0.06, dk ? "#5a6f90" : "#8793a5"); mag(ctx, Y, 0.76, dk ? "#3d78d6" : "#2f6bd0", "S", 0.34);
        /* forces sur les deux côtés */
        var lf = 0.30 + 0.16 * Math.min(1, tm / 0.4), of = "#f07a13"; [[s1, sg], [s2, -sg]].forEach(function(q){ var s = q[0], A = [s[0], 0, Z0 + s[1] + q[1] * 0.05], Z = [s[0], 0, Z0 + s[1] + q[1] * (0.05 + lf)]; var p = P(A[0], A[1], A[2]), z = P(Z[0], Z[1], Z[2]); ctx.save(); ctx.lineWidth = 8; Y.fleche(ctx, A, Z, 5.4, of); ctx.restore(); });
        /* pile et fils */
        [[-1, gb[0]], [1, gb[1]]].forEach(function(q){ var a = q[0], M = [[a * 0.245, q[1] + 0.03, 0.02], [a * 0.46, q[1] + 0.10, 0.02], [a * 0.46, 1.26, 0.02], [a * 0.20, 1.30, 0.20], [a * 0.20, 1.34, 0.36]], R = [], j, u; for (j = 0; j < M.length - 1; j++) for (u = 0; u < 1; u += 0.125) R.push(P(D.lerp(M[j][0], M[j + 1][0], u), D.lerp(M[j][1], M[j + 1][1], u), D.lerp(M[j][2], M[j + 1][2], u))); R.push(P(M[4][0], M[4][1], M[4][2])); D.line(ctx, R, a < 0 ? "#8f2117" : "#1d4079", fil + 1.4); D.line(ctx, R, a < 0 ? "#e0604f" : "#5f93e6", fil * 0.7); suite(ctx, R, ph, a, 27, ech * 0.82); });
        Y.ombre(ctx, 0.05, 1.42, 0.26, 0.2); Y.boite(ctx, -0.36, 1.27, 0, 0.72, 0.22, 0.30, dk ? ["#3a4e6b", "#22324c", "#1a2740"] : ["#56657c", "#2e3b4f", "#222c3c"]); Y.poly(ctx, [[-0.36, 1.491, 0.05], [0, 1.491, 0.05], [0, 1.491, 0.25], [-0.36, 1.491, 0.25]], "#d6402f"); Y.poly(ctx, [[0, 1.491, 0.05], [0.36, 1.491, 0.05], [0.36, 1.491, 0.25], [0, 1.491, 0.25]], "#2f6bd0"); [[-0.20, "#d6402f", 1], [0.20, "#2f6bd0", 0]].forEach(function(q){ Y.cyl(ctx, q[0], 1.36, 0.30, 0.045, 0.06, q[1]); var p = orb.a > 0.3 ? P(q[0], 1.36, 0.36).map(function(v, m){ return m ? v : v - 15; }) : P(q[0] + (q[2] ? 0.02 : -0.02), 1.495, 0.15); if (orb.a > 0.3) D.disc(ctx, p[0], p[1], 8, q[1]); D.line(ctx, [[p[0] - 5, p[1]], [p[0] + 5, p[1]]], "#ffffff", 2.6); if (q[2]) D.line(ctx, [[p[0], p[1] - 5], [p[0], p[1] + 5]], "#ffffff", 2.6); });
        px1 = [P(s1[0], 0, Z0 + s1[1] + sg * (0.05 + lf)), P(s2[0], 0, Z0 + s2[1] - sg * (0.05 + lf))]; });
      /* noms des vecteurs */
      function nom(t2, x, y, col){ var w = D.tw(ctx, t2, 17, 900), cc = dk ? D.nt(ctx, col) : col; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(20,60,110,.30)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 2; ctx.fillStyle = dk ? "#1b2c47" : "#ffffff"; D.rr(ctx, x - w / 2 - 7, y - 15, w + 15, 30, 8); ctx.fill(); ctx.restore(); D.T(ctx, t2, x, y + 4, {s: 17, w: 900, c: cc}); D.arrow(ctx, x - w / 2 - 1, y - 9, x + w / 2 + 3, y - 9, cc, 1.8, 6); }); }
      var nF = [[D.clamp(px1[0][0] + 21, 24, W - 24), D.clamp(px1[0][1], 100, 396)], [D.clamp(px1[1][0] - 21, 24, W - 24), D.clamp(px1[1][1], 100, 396)]], dy = nF[1][1] - nF[0][1], ec = Math.max(0, 34 - Math.abs(dy)) * (1 - D.u(Math.abs(nF[1][0] - nF[0][0]), 26, 34)) / 2 * (dy >= 0 ? 1 : -1); /* deux noms trop proches s'écartent */
      nom("F", nF[0][0], nF[0][1] - ec, "#c2570c"); nom("F", nF[1][0], nF[1][1] + ec, "#c2570c"); var pb = P(0.60, -0.30, 0.98); nom("B", pb[0] + 14, pb[1] - 30, "#1a5fa8"); if (on ? t > 16 && t < 21 : false){ var pc = P(0.06, 0.94, Z0 - 0.06), pt2 = P(0.52, 1.20, 0.16); ctx.save(); ctx.globalAlpha *= D.u(t, 16, 16.3) * (1 - D.u(t, 20.8, 21)); Q.tag(ctx, pt2[0], pt2[1], [["commutateur", "#a85a00", 14.5]], pc[0], pc[1], W); ctx.restore(); }
      if (!S.studio) orb.conseil(ctx, 94, 404, T0);
      /* carte : couple selon l'angle */
      var x0 = 14, y0 = 424; Q.carte(ctx, x0, y0, W - 28, H - y0 - 12); var mx = tm * 1.18, A = G.A = D.plot(ctx, {L: x0 + 54, R: W - 32, T: y0 + 34, B: H - 50, x0: 0, x1: 360, y0: -mx, y1: mx, xt: [[0, "0°"], [90, "90°"], [180, "180°"], [270, "270°"], [360, "360°"]], yt: [[-tm, "−" + n3(tm)], [0, "0"], [tm, n3(tm)]]});
      D.T(ctx, on && t < 11 ? "couple, ce qui fait tourner (N·m)" : "couple (N·m)", x0 + 12, y0 + 17, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "angle de la spire α", A.R, A.B + 27, {s: 14, w: 700, c: D.MUT, a: "right"}); D.line(ctx, [[A.L, A.Y(0)], [A.R, A.Y(0)]], D.MUT, 1.3);
      function courbe(f, a1, col, w, da){ var K = [], x; for (x = 0; x <= a1 + 0.01; x += 2) K.push([A.X(x), A.Y(f(x))]); if (K.length > 1) D.line(ctx, K, col, w, da); } var fs = function(x){ return tm * Math.cos(x * RA); }, fa = function(x){ return Math.abs(fs(x)); }, rouge = "#c8372d", bl = "#1a5fa8", vert = "#0f7a5c", dd = deg, cp = avec ? vert : bl, mont = true;
      if (on && t < 3.2){ mont = false; D.T(ctx, "?", (A.L + A.R) / 2, A.Y(0) - 22, {s: 30, w: 900, c: "#b6c0cd"}); } else if (on && t < 11){ { var ad = aD(t), Kv = [], xv; for (xv = 308; xv <= Math.min(360, 360 + ad) + 0.01; xv += 1) Kv.push([A.X(xv), A.Y(fa(xv))]); if (Kv.length > 1) D.line(ctx, Kv, vert, 3.2); if (ad > 0) courbe(fa, ad, vert, 3.2); } } else if (on && t < 16) courbe(fs, 360, bl, 3); else { courbe(fs, 360, bl, avec ? 1.8 : 3, avec ? [6, 5] : null); if (avec) courbe(fa, on && t < 21.2 ? Math.min(360, aD(t)) : 360, vert, 3.2); }
      if (!on || t >= 11){ var lb = avec ? [["avec", vert], ["sans commutateur", bl]] : [["sans commutateur", bl]], xr = A.R; lb.slice().reverse().forEach(function(q){ xr -= D.T(ctx, q[0], xr, y0 + 17, {s: 14, w: 800, c: q[1], a: "right"}) + 16; }); }
      if (mont){ var gx = A.X(dd), gy = A.Y(inst); D.line(ctx, [[gx, A.Y(0)], [gx, gy]], cp, 2, [4, 3]); if (!on && !run || hold) D.appel(ctx, gx, gy, 8, cp, T0); D.dot(ctx, gx, gy, cp, 7); if (on && t > 7 && t < 11) D.T(ctx, "couple nul", gx + 12, A.Y(0) - 16, {s: 15, w: 900, c: rouge, a: "left", halo: true}); }
      V.end();
      ro.set(0, D.nz(tm, 3) + " N·m"); ro.set(1, avec ? D.fx(2 / Math.PI * tm, 3) + " N·m" : "0 (sur un tour)"); ro.set(2, on ? "démo au ralenti" : D.fx(rpm, 0) + " tr/min"); ro.set(3, D.nz(inst, 3) + " N·m");
      nt("Γ max = N·B·I·A = " + D.fx(N.value, 0) + " × " + D.nz(B.value, 2) + " × " + D.nz(I.value, 1) + " × 0,01 = " + D.nz(tm, 3) + " N·m (spire de 100 cm²). Chevrons jaunes : sens conventionnel du courant. L'aimant S est dessiné transparent pour voir la spire."); }
    k.draw(render);
    k.loop(function(){ var dt = Math.min(tick(), 0.1); T0 += dt; ph += dt * 30 * Math.min(2, 0.5 + I.value / 4); orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else if (run && !hold){ var t0 = N.value * B.value * I.value * AIRE, n = 10, h = dt / n, i; for (i = 0; i < n; i++){ var cs = Math.cos(al), gm = comm.value === "avec" ? t0 * Math.abs(cs) : t0 * cs; om += (gm - FR * om) / JM * h; al += om * h; } al = ((al % 6.283185) + 6.283185) % 6.283185; omf += (om - omf) * Math.min(1, dt * 1.4); } else omf = 0; render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c02-moteur-cc> */

/* <v8 p6-c02-spectrometre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : l'instrument ouvert, vu de dessus ; les ions tournent, tombent sur la plaque, et la loupe les compte */
var H = 620, CO = ["#1f6fc4", "#e08a1e", "#0f8a68"];
SFA.sim({
  id: "p6-c02-spectrometre", ch: "c02", tag: "Niche · Chimie",
  titre: "Spectromètre de masse : trier des isotopes",
  resume: "Des ions accélérés puis déviés par B se posent à 2r du point d'entrée : r = (1/B)·√(2·m·U/q). Les plus lourds tombent plus loin.",
  but: "Choisis un élément. La tension U accélère les ions, le champ B les fait tourner en demi-cercle. Plus l'ion est lourd, plus il tombe loin. La loupe agrandit la plaque et compte les ions. Fais glisser le collecteur sous la plaque pour récolter un seul isotope.",
  aRetenir: "Accélération : q·U = ½·m·v². Déviation : r = m·v/(q·B). D'où r = (1/B)·√(2·m·U/q). À U et B fixés, r est proportionnel à √m : les isotopes lourds tombent plus loin. La hauteur des pics donne l'abondance de chaque isotope.",
  piege: "La tension U ne trie pas les isotopes : à U fixée, tous les ions de même charge reçoivent la même énergie cinétique, les plus lourds vont simplement moins vite. Le tri vient de la déviation dans B : l'ion le plus lourd a la plus grande quantité de mouvement, donc le plus grand rayon. Modèle : isotope ²¹Ne (0,3 %) non montré, ions simplement chargés (q = +e), dans le vide, sans relativité. Le vol est montré très au ralenti.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, drag = false, u = 1.66054e-27, e = 1.60218e-19, CAD = 0.26, ACC = 0.55;
    var els = {Ne: {n: "néon", s: "Ne", iso: [[20, 19.99244, 90.5], [22, 21.99139, 9.3]]}, Cl: {n: "chlore", s: "Cl", iso: [[35, 34.96885, 75.8], [37, 36.96590, 24.2]]}, Mg: {n: "magnésium", s: "Mg", iso: [[24, 23.98504, 79.0], [25, 24.98584, 10.0], [26, 25.98259, 11.0]]}, Cu: {n: "cuivre", s: "Cu", iso: [[63, 62.92960, 69.2], [65, 64.92779, 30.8]]}};
    var SU = "⁰¹²³⁴⁵⁶⁷⁸⁹", sup = function(a){ return String(a).split("").map(function(z){ return SU[+z]; }).join(""); };
    var el = k.select("Élément", [["Ne", "Néon (²⁰Ne, ²²Ne)"], ["Cl", "Chlore (³⁵Cl, ³⁷Cl)"], ["Mg", "Magnésium (²⁴Mg, ²⁵Mg, ²⁶Mg)"], ["Cu", "Cuivre (⁶³Cu, ⁶⁵Cu)"]], "Ne", stop), U = k.slider("Tension d'accélération U", 200, 5000, 100, 2000, "V", stop), B = k.slider("Champ B", 0.05, 0.5, 0.01, 0.2, "T", stop);
    k.button("Collecter l'isotope le plus lourd", function(){ stop(); var q = els[el.value].iso; slit = 2 * rad(q[q.length - 1][1]); }, true);
    var demo = D.demo(k, function(){ el.set("Ne"); U.set(2000); slit = null; drag = false; Xm = XM = 0.335; drive(0); }), ro = k.readouts(["Rayon (isotope léger)", "Rayon (isotope lourd)", "Écart entre les impacts", "Dans le collecteur"]), nt = D.note(k);
    var slit = null, st = {B: 0.2}, tv = 0, tz = 0, Xm = 0.335, XM = 0.335;
    function rad(mu){ return Math.sqrt(2 * mu * u * U.value / e) / (demo.on ? st.B : B.value); }
    function stop(){ if (demo.on) B.set(Math.round(st.B * 100) / 100); demo.stop(); tz = tv; }
    function drive(t){ st.B = t < 20 ? D.lerp(0.2, 0.25, D.ease(D.u(t, 15.6, 16.6))) : D.lerp(0.25, 0.2, D.ease(D.u(t, 20.4, 21.3))); var b = Math.round(st.B * 100) / 100; if (+B.value !== b) B.set(b); tv = t + 2; tz = t < 15.6 ? 2 : t < 20.4 ? 18.6 : 23.3; }
    var TI = [[0, "Comment trier deux atomes jumeaux ?", null],
      [3.2, [["Un champ magnétique "], ["les fait tourner", "#6236c4"]], ["tous ont reçu la même énergie : 2 000 V", "même énergie pour tous : 2 000 V"]],
      [7.4, [["Le plus lourd "], ["tombe plus loin", D.OTX]], ["^{22}Ne à 30,2 cm, ^{20}Ne à 28,8 cm : 1,4 cm d'écart", "à 30,2 cm, et le léger à 28,8 cm"]],
      [11.6, [["Neuf sur dix "], ["sont légers", D.BLUE]], ["le néon contient 90,5 % de ^{20}Ne et 9,3 % de ^{22}Ne", "90,5 % de ^{20}Ne, 9,3 % de ^{22}Ne"]],
      [15.6, [["Champ plus fort, "], ["virage plus serré", "#6236c4"]], ["de 0,2 T à 0,25 T : ils tombent plus près", "de 0,2 T à 0,25 T"]],
      [21.3, [["C'est "], ["la masse", D.RED], [" qui les trie"]], ["même charge, même énergie : le plus lourd tourne plus large", "le plus lourd tourne plus large"]]];
    c.pointer(function(type, q){ var p = V.pt(q), on = G.sc && p.y > G.yd - 30 && p.y < G.yd + 62 && p.x > G.x0 + 64; if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; } if (type === "down" && on){ stop(); drag = true; } if (drag && (type === "down" || type === "drag")) slit = D.clamp((p.x - G.x0) / G.sc, 96 / G.sc, Xm); if (type === "up") drag = false; });
    /* n-ième ion émis : son isotope, tiré à l'avance selon l'abondance */
    function lequel(E, n){ var z = ((n * 0.6180339 + 0.14) % 1) * 100, s = 0, j; for (j = 0; j < E.iso.length; j++){ s += E.iso[j][2]; if (z < s) return j; } return E.iso.length - 1; }
    function cm(m){ return m >= 0.9995 ? D.fx(m, 2) + " m" : D.fx(m * 100, 1) + " cm"; }
    function bille(ctx, x, y, r, col){ D.disc(ctx, x + 1, y + 1.6, r, "rgba(19,35,58,.18)"); D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, 0, r * 1.5, [[0, D.shade(col, 0.55)], [0.45, col], [1, D.shade(col, -0.32)]])); }
    function metal(ctx, x, y, w, h, r, a){ a = a || "#aeb9c7"; ctx.save(); ctx.shadowColor = "rgba(19,35,58,.22)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, D.shade(a, 0.45)], [0.35, a], [1, D.shade(a, -0.28)]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "rgba(19,35,58,.28)"; ctx.lineWidth = 1; D.rr(ctx, x, y, w, h, r); ctx.stroke(); }
    function arche(ctx, x, y, w, h, r){ r = Math.min(r, w / 2, h); ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r); ctx.lineTo(x + w, y + h); ctx.closePath(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), E = els[el.value], iso = E.iso, nb = iso.length, Bv = on ? st.B : +B.value, rs = iso.map(function(i){ return rad(i[1]); }), rl = rs[nb - 1], ec = 2 * (rl - rs[0]), cache = on && t < 7.4, glisse = on && (t > 15.6 && t < 16.6 || t > 20.4 && t < 21.3);
      if (on && !h[2]){ D.card(ctx, 10, 10, W - 20, 72); D.fit(ctx, h[1], 24, 46, W - 48, {s: 27, w: 800, a: "left"}); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, [["Écart : "], [ec >= 0.0995 ? cm(ec) : D.fx(ec * 1000, 1) + " mm", D.RED]], ["^{" + iso[0][0] + "}" + E.s + " tombe à " + cm(2 * rs[0]) + ", ^{" + iso[nb - 1][0] + "}" + E.s + " à " + cm(2 * rl), cm(2 * rs[0]) + " et " + cm(2 * rl)]);
      /* échelle : elle ne change que si les impacts sortent de la plaque ou s'y tassent */
      if (!on){ if (2 * rl > XM * 0.985 || 2 * rl < XM * 0.36) XM = 2 * rl / 0.86; Xm *= Math.pow(XM / Xm, 0.14); if (Math.abs(Xm / XM - 1) < 0.002) Xm = XM; Xm = Math.max(Xm, 2 * rl * 1.01); } else Xm = XM = 0.335;
      var x0 = mob ? 46 : 54, av = W - x0 - (mob ? 30 : 36), sc = av / Xm, yd = mob ? 262 : 300, top = Math.max(98, yd - av / 2 - 36), cx = x0 + av / 2; G = {sc: sc, x0: x0, yd: yd};
      /* chambre à vide : bride en acier, boulons, intérieur clair, champ vers toi */
      var xa = mob ? 12 : 16, wa = W - 2 * xa, R0 = Math.min(150, av / 2 - 10); ctx.save(); ctx.shadowColor = "rgba(19,35,58,.20)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; arche(ctx, xa, top, wa, yd - top, R0); ctx.fillStyle = D.lin(ctx, xa, top, xa + wa, yd, [[0, "#dfe5ec"], [0.4, "#b9c4d1"], [1, "#8d9aab"]]); ctx.fill(); ctx.restore();
      var ep = mob ? 11 : 13; arche(ctx, xa + ep, top + ep, wa - 2 * ep, yd - top - ep, R0 - ep); ctx.fillStyle = D.lin(ctx, 0, top, 0, yd, [[0, "#e6edf6"], [0.25, "#f6f9fc"], [1, "#eef3f9"]]); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.30)"; ctx.lineWidth = 1.2; ctx.stroke();
      var i, j, bo = function(x, y){ D.disc(ctx, x, y + 0.8, 3.4, "rgba(19,35,58,.35)"); D.disc(ctx, x, y, 3, D.rad(ctx, x - 1, y - 1, 0, 4, [[0, "#ffffff"], [1, "#7c8a9c"]])); }; for (i = 0; i <= 4; i++){ var an = Math.PI / 2 * (i + 0.5) / 5, rb = R0 - ep / 2; bo(xa + R0 - rb * Math.cos(an), top + R0 - rb * Math.sin(an)); bo(xa + wa - R0 + rb * Math.cos(an), top + R0 - rb * Math.sin(an)); } for (i = 0; i < 3; i++) bo(xa + R0 + (wa - 2 * R0) * (i + 0.5) / 3, top + ep / 2); [0.35, 0.8].forEach(function(f){ bo(xa + ep / 2, D.lerp(top + R0, yd, f)); bo(xa + wa - ep / 2, D.lerp(top + R0, yd, f)); });
      /* champ : symboles ⊙ discrets */
      ctx.save(); arche(ctx, xa + ep + 4, top + ep + 4, wa - 2 * ep - 8, yd - top - ep - 4, R0 - ep - 4); ctx.clip(); var xl = x0 + rs[0] * sc; if (rs[0] * sc < (mob ? 80 : 92)) xl = Math.min(W - (mob ? 100 : 110), x0 + 2 * rl * sc + 95); var pas = mob ? 34 : 40, fx0 = (wa % pas) / 2; for (i = xa + fx0; i < xa + wa; i += pas) for (j = yd - 22; j > top; j -= pas){ if (Math.abs(i - xl) < (mob ? 72 : 88) && j > yd - 84) continue; ctx.strokeStyle = "rgba(98,54,196,.24)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(i, j, 5, 0, 6.2832); ctx.stroke(); D.disc(ctx, i, j, 1.5, "rgba(98,54,196,.34)"); } ctx.restore();
      D.T(ctx, "B = " + D.nz(Math.round(Bv * 100) / 100, 2) + " T", xl, yd - 58, {s: mob ? 15.5 : 17, w: 800, c: D.VI}); D.T(ctx, "champ vers toi", xl, yd - 37, {s: 13, w: 700, c: D.MUT});
      /* trajectoires */
      rs.forEach(function(r, q){ var R = r * sc; ctx.save(); ctx.strokeStyle = D.rgba(CO[q], dk ? 0.75 : 0.55); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x0 + R, yd, R, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.restore(); });
      /* source et plaques accélératrices, sous la plaque percée */
      var ya = yd + 16, yb = yd + 46, ys = yd + 56; D.line(ctx, [[x0, ys], [x0, yd]], "rgba(31,111,196,.20)", 9); metal(ctx, x0 - 30, ys, 60, 42, 8, "#c2ccd8"); D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, x0, ys + 24, 0, 26, [[0, "#3a5a86"], [1, "#16243a"]]); D.rr(ctx, x0 - 22, ys + 9, 44, 26, 6); ctx.fill(); }); for (i = 0; i < 6; i++) D.raw(ctx, function(){ var q = lequel(E, i + 3); D.disc(ctx, x0 + 16 * Math.sin(T0 * 1.9 + i * 2.1), ys + 22 + 8 * Math.cos(T0 * 2.3 + i * 1.7), 3.3, D.shade(CO[i === 4 ? nb - 1 : q], 0.25)); });
      [[yb, "#d23b2c", "+"], [ya, "#2f6fc0", "−"]].forEach(function(z){ metal(ctx, x0 - 28, z[0] - 3.5, 23, 7, 2, "#d8b45c"); metal(ctx, x0 + 5, z[0] - 3.5, 23, 7, 2, "#d8b45c"); D.T(ctx, z[2], x0 + 38, z[0], {s: 18, w: 900, c: z[1]}); }); D.T(ctx, D.fx(+U.value, 0) + " V", x0 + 32, (ya + yb) / 2 + 0.5, {s: mob ? 14 : 15, w: 800, c: D.OTX, a: "left"}); D.T(ctx, "source d'ions", x0 + 38, ys + 24, {s: 13.5, w: 700, c: D.MUT, a: "left"});
      /* loupe : faisceau qui relie la plaque à la carte du bas */
      var yl = mob ? 376 : 414, hl = H - yl - 12, half = Math.max(ec * 0.9, 1e-4), xc = rs[0] + rl, x1 = xc - half, x2 = xc + half; ctx.save(); ctx.fillStyle = D.lin(ctx, 0, yd + 12, 0, yl, [[0, "rgba(31,111,196,.30)"], [1, "rgba(31,111,196,.06)"]]); ctx.beginPath(); ctx.moveTo(x0 + x1 * sc, yd + 12); ctx.lineTo(x0 + x2 * sc, yd + 12); ctx.lineTo(W - 14, yl + 6); ctx.lineTo(x0 + 150, yl + 6); ctx.closePath(); ctx.fill(); ctx.restore();
      /* plaque percée, règle en centimètres */
      metal(ctx, 10, yd - 2, x0 - 15, 13, 3); metal(ctx, x0 + 5, yd - 2, W - x0 - 15, 13, 3); D.raw(ctx, function(){ ctx.fillStyle = "#22324a"; D.rr(ctx, x0 + 14, yd - 3, W - x0 - 32, 4, 2); ctx.fill(); });
      var gp = D.nice(Xm * 0.22), mv = gp >= 0.5; for (i = 1; i * gp < Xm * 0.99; i++){ var gx = x0 + i * gp * sc; D.line(ctx, [[gx, yd + 3], [gx, yd + 10]], "#22324a", 1.6); if (gx > x0 + (mob ? 92 : 84) && gx < W - 24) D.T(ctx, D.nz(i * gp * (mv ? 1 : 100), 1) + (i * gp + gp >= Xm * 0.99 ? (mv ? " m" : " cm") : ""), gx, yd + 22, {s: 13.5, w: 700, c: D.MUT, halo: true}); }
      /* ions en vol et comptage */
      var n0 = Math.max(0, Math.floor((tv - 9) / CAD)), cpt = iso.map(function(){ return 0; }), fl = [], nx = Math.floor(tv / CAD), n; function vol(q){ return 2.1 * Math.pow(rs[q] / rs[0], 2) * (on ? 1 : 1); }
      for (n = on ? 0 : Math.max(0, Math.floor(tz / CAD) - 30); n <= nx; n++){ var q = lequel(E, n), a = tv - n * CAD; if (a < 0) continue; var dv = a - ACC - vol(q); if (dv > 0){ if (n * CAD + ACC + vol(q) > tz) cpt[q]++; if (dv < 0.35) fl.push([q, dv]); } else if (n >= n0){ var R = rs[q] * sc, m; if (a < ACC){ var z = a / ACC; bille(ctx, x0, D.lerp(ys + 6, yd, z * z), 5, CO[q]); } else { var w = (a - ACC) / vol(q); for (m = 5; m >= 0; m--){ var ww = w - m * 0.016; if (ww < 0) continue; var th = Math.PI * (1 + ww); if (m) D.disc(ctx, x0 + R + R * Math.cos(th), yd + R * Math.sin(th), 4.6 - m * 0.55, D.rgba(CO[q], 0.34 - m * 0.05)); else bille(ctx, x0 + R + R * Math.cos(th), yd + R * Math.sin(th) - 1, mob ? 5.4 : 6.2, CO[q]); } } } }
      rs.forEach(function(r, q){ if (cpt[q]){ var X = x0 + 2 * r * sc; D.disc(ctx, X, yd - 1, 4.2, CO[q]); } }); fl.forEach(function(f){ ctx.save(); ctx.strokeStyle = D.rgba(CO[f[0]], 1 - f[1] / 0.35); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x0 + 2 * rs[f[0]] * sc, yd - 2, 5 + 30 * f[1], Math.PI, 2 * Math.PI); ctx.stroke(); ctx.restore(); });
      /* collecteur à glisser : rangé à droite s'il sort de la plaque */
      if (slit !== null && (slit * sc < (mob ? 84 : 92) || slit > Xm) && !drag) slit = null;
      var tol = slit === null ? 0 : Math.max(0.004, slit * 0.012), dans = null, all = []; if (slit !== null) rs.forEach(function(r, q){ if (Math.abs(2 * r - slit) <= tol) all.push(q); });
      if (!on){ var sx = slit === null ? W - 30 : x0 + slit * sc, wc = Math.max(8, tol * sc), yc = yd + 34; if (slit !== null){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "#0d1626" : "#ffffff"; ctx.fillRect(sx - wc / 2, yd - 3, wc, 14); }); } metal(ctx, sx - 13, yc, 26, 20, 5, all.length ? CO[all[all.length - 1]] : "#9fb0c4"); D.appel(ctx, sx, yc + 10, 13, D.BLUE, T0); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(sx, yc + 10, 15, 0, 6.2832); ctx.stroke(); D.arrow(ctx, sx - 18, yc + 10, sx - 28, yc + 10, D.BLUE, 2.2, 7); if (sx < W - 32) D.arrow(ctx, sx + 18, yc + 10, sx + 28, yc + 10, D.BLUE, 2.2, 7); if (slit === null) D.T(ctx, "collecteur", sx - 34, yc + 10, {s: 13.5, w: 800, c: D.BLUE, a: "right", halo: true}); }
      /* carte du bas : la plaque agrandie, un pic par isotope */
      D.card(ctx, 10, yl, W - 20, hl, 12); var tot = cpt.reduce(function(a, b){ return a + b; }, 0), A = {L: 30, R: W - 30, B: H - 42, T: yl + 48}; A.X = function(v){ return A.L + (v - x1) / (x2 - x1) * (A.R - A.L); };
      D.T(ctx, mob ? "plaque agrandie (cm)" : "plaque agrandie, distances en cm", 24, yl + 18, {s: 14.5, w: 800, a: "left"}); D.T(ctx, glisse ? "" : tot + " ions comptés", W - 24, yl + 18, {s: 13.5, w: 700, c: D.MUT, a: "right"});
      metal(ctx, A.L - 8, A.B, A.R - A.L + 16, 7, 3); var pg = D.nice((x2 - x1) * 0.28), dc = pg >= 0.00999 ? 0 : pg >= 0.000999 ? 1 : 2; for (i = Math.ceil(x1 / pg); i * pg <= x2; i++){ var X = A.X(i * pg); if (X < A.L + 2 || X > A.R - 12) continue; D.line(ctx, [[X, A.B + 2], [X, A.B + 9]], "#22324a", 1.5); D.T(ctx, D.fx(i * pg * 100, dc), X, A.B + 19, {s: 13.5, w: 700, c: D.MUT}); }
      var par = mob ? 4 : 5, rb = mob ? 5.4 : 5.6, wb = par * rb * 2 + 6, ht = A.B - A.T - 6, nmax = Math.min(40, tot); iso.forEach(function(z, q){ var X = A.X(2 * rs[q]), nq = glisse ? 0 : tot > 40 ? Math.round(40 * cpt[q] / tot) : cpt[q], lab = "^{" + z[0] + "}" + E.s, cq = q === 1 ? D.OTX : CO[q], yh = A.B - ht, i;
        D.raw(ctx, function(){ D.rr(ctx, X - wb / 2, yh, wb, ht, 6); ctx.fillStyle = D.lin(ctx, X - wb / 2, 0, X + wb / 2, 0, dk ? [[0, "rgba(150,190,240,.16)"], [0.3, "rgba(150,190,240,.05)"], [1, "rgba(150,190,240,.14)"]] : [[0, "rgba(120,150,190,.24)"], [0.3, "rgba(160,185,215,.08)"], [1, "rgba(120,150,190,.22)"]]); ctx.fill(); ctx.strokeStyle = dk ? "rgba(170,200,240,.5)" : "rgba(80,110,150,.5)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X - wb / 2, yh); ctx.lineTo(X - wb / 2, A.B); ctx.moveTo(X + wb / 2, yh); ctx.lineTo(X + wb / 2, A.B); ctx.stroke(); });
        for (i = 0; i < nq; i++) bille(ctx, X - wb / 2 + 3 + rb + (i % par) * 2 * rb, A.B - rb - 0.5 - Math.floor(i / par) * (2 * rb - 0.4), rb - 0.5, CO[q]);
        D.T(ctx, lab, X, yh - 12, {s: 16.5, w: 800, c: cq}); if (!glisse && (!on || t > 11.6 && t < 15.6 || t > 25)) D.T(ctx, D.nz(z[2], 1) + " %", X, yh + 12, {s: mob ? 12.6 : 14.5, w: 800, c: cq}); });
      var vc = on ? Math.min(D.u(t, 7.4, 7.8), 1 - D.u(t, 11.3, 11.6)) : 0; if (vc > 0.01){ ctx.save(); ctx.globalAlpha *= vc; var Xa = A.X(2 * rs[0]), Xb = A.X(2 * rl), yy = A.B - ht * 0.6, g0 = wb / 2 + 3; D.arrow(ctx, (Xa + Xb) / 2, yy, Xa + g0, yy, D.GREEN, 2.2, 8); D.arrow(ctx, (Xa + Xb) / 2, yy, Xb - g0, yy, D.GREEN, 2.2, 8); D.T(ctx, "1,4 cm", (Xa + Xb) / 2, yy - 14, {s: 16, w: 800, c: D.GREEN, halo: true}); ctx.restore(); }
      V.end();
      ro.set(0, cache ? "?" : cm(rs[0])); ro.set(1, cache ? "?" : cm(rl)); ro.set(2, cache ? "?" : ec >= 0.0995 ? cm(ec) : D.fx(ec * 1000, 1) + " mm"); ro.set(3, slit === null ? "pas encore placé" : all.length ? all.map(function(q){ return sup(iso[q][0]) + E.s; }).join(" + ") : "rien");
      nt(cache ? "Des ions de néon, tous chargés +e, traversent 2 000 V puis entrent dans un champ magnétique de 0,2 T." : slit !== null && !on ? "Collecteur à " + cm(slit) + " : " + (all.length === 1 ? "il ne reçoit que " + sup(iso[all[0]][0]) + E.s + "." : all.length ? "il reçoit plusieurs isotopes. Pour mieux les séparer, augmente U ou diminue B." : "aucun ion n'y tombe.") : "r = (1/B)·√(2·m·U/q) : " + iso.map(function(z, q){ return cm(rs[q]) + " pour " + sup(z[0]) + E.s; }).join(", ") + ". Les ions tombent à 2r de l'entrée.", slit !== null && !on ? (all.length === 1 ? "ok" : "warn") : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else tv += dt; render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c02-spectrometre> */

