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
/* Chapitre 3 · Induction électromagnétique */
/* <v8 p6-c03-aimant-bobine> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : grande bobine de cuivre, aimant qui la traverse, lampe et voltmètre à aiguille ; flux et tension se tracent ensemble */
var H = 620, FI = "#6236c4";
SFA.sim({
  id: "p6-c03-aimant-bobine", ch: "c03", tag: "Classique",
  titre: "Un aimant traverse une bobine : la tension induite",
  resume: "e = −N·ΔΦ/Δt : pas de variation de flux, pas de tension. Fais passer l'aimant toi-même et regarde la lampe s'allumer.",
  but: "Attrape l'aimant et fais-le glisser dans la bobine (ou lance un passage automatique à vitesse réglée). Le premier graphe donne le flux Φ, le second la tension e = −N·dΦ/dt. Va vite, lentement, change de sens, arrête-toi : que devient la lampe ?",
  aRetenir: "Loi de Faraday : e = −N·dΦ/dt. La tension dépend de la vitesse de variation du flux, pas du flux lui-même : elle est maximale là où Φ change le plus vite (pente maximale) et nulle quand Φ est maximal ou constant. Doubler N ou doubler la vitesse double la tension.",
  piege: "Un aimant immobile dans la bobine, même très puissant, n'induit aucune tension : le flux est grand mais constant. Et la tension change de signe pendant le passage : d'abord le flux augmente, ensuite il diminue. Modèle simplifié : aimant ponctuel (dipôle) sur l'axe d'une bobine plate de 2 cm de rayon ; valeurs d'exemple, dessin agrandi.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 26.4, T0 = 0, G = {}, LEN = 15;
    var N = k.slider("Nombre de spires N", 50, 500, 50, 200, "", chg), v = k.slider("Vitesse (passage automatique)", 0.1, 2, 0.1, 1, "m/s", function(){ chg(); if (mode === "man") lance(); }), pole = k.seg("Pôle en tête", [["N", "Nord"], ["S", "Sud"]], "N", chg);
    var PHI0 = 100e-6, a = 0.02, Z = 0.12, mode = "auto", at = 0, sens = 1, drag = false, z = -Z, vz = 0, lastZ = 0, lastT = 0, TR = [], st = {z: -Z, vz: 0, tr: 0, N: 200, al: 1};
    function phi(x){ return PHI0 * Math.pow(a * a / (a * a + x * x), 1.5); }
    function dphi(x){ return -3 * x * PHI0 * Math.pow(a, 3) / Math.pow(a * a + x * x, 2.5); }
    function V2(x){ return Math.abs(x) < 0.005 ? "0" : D.fx(x, 2); }
    function sg(){ return pole.value === "N" ? 1 : -1; }
    k.button("Passage automatique", function(){ chg(); lance(); }, true);
    k.button("Immobile au centre", function(){ chg(); mode = "man"; z = 0; vz = 0; TR = []; });
    var demo = D.demo(k, function(){ v.set(1); pole.set("N"); mode = "auto"; drive(0); }), ro = k.readouts(["Flux maximal", "Tension max (passage à cette vitesse)", "Tension à l'instant", "Vitesse"]), nt = D.note(k);
    function lance(){ mode = "auto"; at = -0.3; sens = 1; }
    function chg(){ if (demo.on){ demo.stop(); N.set(Math.round(st.N / 50) * 50); at = -0.3; sens = 1; } }
    /* ---- démo : [départ, durée à l'écran, vitesse, sens, fin (1 = traverse, 0 = s'arrête au centre)] ; film ralenti 25 fois au premier passage (la lampe brille quand « Oui » s'affiche), puis 15 fois ; retour à 200 spires au début de la boucle, sous la question ---- */
    var FF = [6.5, 11.7, 14.1, 16.45, 21.35, 26.15], PA = [[0.25, 6, 1, 1, 1], [7, 3.6, 1, -1, 0], [12.2, 1.8, 2, 1, 1], [14.4, 1.8, 2, -1, 1], [17.3, 3.6, 1, 1, 1], [21.85, 3.6, 1, -1, 1]];
    function drive(t){ var i, p = PA[0]; for (i = 0; i < PA.length; i++) if (t >= PA[i][0] - 0.25) p = PA[i]; var u = D.clamp((t - p[0]) / p[1], 0, 1), w = p[4] ? u : Math.min(u, 0.5), mv = t >= p[0] && (p[4] ? u < 1 : u < 0.5);
      st = {z: p[3] * Z * (2 * w - 1), vz: mv ? p[3] * p[2] : 0, tr: u * 2 * Z / p[2], v: p[2], go: t >= p[0], cu: 1 - D.u(t, FF[PA.indexOf(p)], FF[PA.indexOf(p)] + 0.2), sens: p[3], fin: p[4], al: t > 11.7 && t < 12.2 ? (t < 11.95 ? 1 - D.u(t, 11.7, 11.95) : D.u(t, 11.95, 12.2)) : 1, N: D.lerp(200, 400, D.ease(D.u(t, 16.8, 17.5)))};
      var n = Math.round(st.N / 50) * 50; if (+N.value !== n) N.set(n); if (+v.value !== st.v) v.set(st.v); }
    /* le 4e terme « suite » : même titre qui se complète, sans fondu */
    var TI = [[0, ["Une lampe peut-elle", "briller sans pile ?"], "Q"],
      [3, [["Oui, "], ["quand l'aimant bouge", D.RED]], "0,86 V au maximum"],
      [6.8, [["Et s'il s'arrête au milieu ?"]], null],
      [8.9, [["À l'arrêt : "], ["0 V", D.RED]], "le flux ne change plus"],
      [11.95, [["Vitesse × 2 : "], ["tension ?", D.RED]], null],
      [13.3, [["Vitesse × 2 : "], ["tension × 2", D.RED]], null, 1],
      [16.7, [["Spires × 2 : "], ["tension ?", D.RED]], null],
      [19.45, [["Spires × 2 : "], ["tension × 2", D.RED]], null, 1],
      [21.6, [["Sans pile, "], ["le mouvement suffit", D.RED]], "un flux qui varie crée une tension"]];
    function bandeau(ctx, W, h, t){ var s = W < 420 ? 22 : 26, al = h[3] ? 1 : 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25); if (h[2] && h[2] !== "Q"){ D.head(ctx, W, h[1], h[2], null, al); return; }
      D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= h[2] ? 1 : al; if (h[2]) h[1].forEach(function(z, i){ D.T(ctx, z, 24, 32 + 28 * i, {s: s, w: 800, a: "left"}); }); else { s = 27; while (s > 15 && D.segW(ctx, h[1], s) > W - 48) s -= 0.5; D.seg(ctx, h[1], 24, 46, s, "left"); } ctx.restore(); }
    c.pointer(function(type, q){ var p = V.pt(q), on = G.m && Math.abs(p.x - G.m[0]) < G.m[2] && Math.abs(p.y - G.m[1]) < 44; if (type === "move"){ c.cv.style.cursor = on ? "grab" : "default"; return; }
      var zz = D.clamp((p.x - G.cx) / G.sp, -1, 1) * Z, now = performance.now(); if (type === "down" && on){ chg(); mode = "man"; drag = true; z = lastZ = zz; lastT = now; vz = 0; TR = []; c.cv.style.cursor = "grabbing"; }
      else if (type === "drag" && drag){ var dd = Math.max(0.008, (now - lastT) / 1000); vz = 0.55 * vz + 0.45 * D.clamp((zz - lastZ) / dd, -3, 3); z = zz; lastZ = zz; lastT = now; } else if (type === "up") drag = false; });
    function spire(ctx, x, cy, rx, ry, w, av){ var i, A0 = av ? Math.PI / 2 : -Math.PI / 2; D.raw(ctx, function(){ [[w + 1.6, av ? "#7c3f12" : "#5f300e"], [w, av ? "#c9732a" : "#9a5520"], [w * 0.42, av ? "#f4b67c" : "#b96f34"]].forEach(function(s, j){ ctx.strokeStyle = s[1]; ctx.lineWidth = s[0]; ctx.lineCap = "round"; ctx.beginPath(); ctx.ellipse(x - (j === 2 ? w * 0.16 : 0), cy, rx, ry, 0, A0, A0 + Math.PI); ctx.stroke(); }); }); }
    function lampe(ctx, x, y, r, l, dk, f){ D.raw(ctx, function(){ if (l > 0.02){ var rh = r * (1.7 + 1.1 * l + 1.1 * f); D.disc(ctx, x, y, rh, D.rad(ctx, x, y, r * 0.6, rh, [[0, "rgba(255,196,30," + 0.95 * l + ")"], [0.35, "rgba(255,205,60," + 0.5 * l + ")"], [1, "rgba(255,210,70,0)"]])); }
        ctx.fillStyle = D.lin(ctx, x - r * 0.5, 0, x + r * 0.5, 0, [[0, "#8f9bab"], [0.4, "#e7ecf2"], [1, "#717d8e"]]); D.rr(ctx, x - r * 0.48, y + r * 0.86, r * 0.96, r * 0.75, 3); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.4)"; ctx.lineWidth = 1; [1.08, 1.3].forEach(function(f){ ctx.beginPath(); ctx.moveTo(x - r * 0.48, y + r * f); ctx.lineTo(x + r * 0.48, y + r * f); ctx.stroke(); });
        ctx.beginPath(); ctx.arc(x, y, r, Math.PI * 0.72, Math.PI * 0.28); ctx.lineTo(x + r * 0.42, y + r * 0.9); ctx.lineTo(x - r * 0.42, y + r * 0.9); ctx.closePath(); ctx.fillStyle = D.rad(ctx, x - r * 0.3, y - r * 0.35, 0, r * 1.5, l > 0.02 ? [[0, "#fffdf0"], [0.5, D.mix("#eef3f9", "#ffdc4a", l)], [1, D.mix("#c9d5e3", "#ffab0f", l)]] : [[0, "#ffffff"], [0.6, "#e6edf5"], [1, "#bfcbd9"]]); ctx.globalAlpha *= dk ? 0.92 : 1; ctx.fill(); ctx.strokeStyle = "rgba(60,80,110,.55)"; ctx.lineWidth = 1.3; ctx.stroke(); ctx.globalAlpha = 1;
        D.line(ctx, [[x - r * 0.22, y + r * 0.85], [x - r * 0.3, y + r * 0.1], [x - r * 0.12, y - r * 0.12], [x, y + r * 0.08], [x + r * 0.12, y - r * 0.12], [x + r * 0.3, y + r * 0.1], [x + r * 0.22, y + r * 0.85]], l > 0.02 ? D.mix("#7c8797", "#ff8a00", l) : "#7c8797", 1.6); }); }
    function aimant(ctx, x, y, L, h, s){ D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(19,35,58,.30)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 5; D.rr(ctx, x - L / 2, y - h / 2, L, h, 7); ctx.fillStyle = "#555"; ctx.fill(); ctx.restore(); ctx.save(); D.rr(ctx, x - L / 2, y - h / 2, L, h, 7); ctx.clip(); [[-1, s > 0 ? "#2f6fc0" : "#d23b2c"], [1, s > 0 ? "#d23b2c" : "#2f6fc0"]].forEach(function(q){ ctx.fillStyle = D.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, D.shade(q[1], 0.38)], [0.28, D.shade(q[1], 0.06)], [1, D.shade(q[1], -0.34)]]); ctx.fillRect(q[0] < 0 ? x - L / 2 : x, y - h / 2, L / 2, h); }); ctx.fillStyle = "rgba(255,255,255,.30)"; ctx.fillRect(x - L / 2, y - h / 2 + 4, L, 3); ctx.restore();
        D.T(ctx, "S", x - s * L * 0.3, y + 1, {s: h * 0.52, w: 900, c: "#ffffff"}); D.T(ctx, "N", x + s * L * 0.3, y + 1, {s: h * 0.52, w: 900, c: "#ffffff"}); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), s = sg(), Nn = on ? st.N : +N.value, vv = +v.value, cache = on && (t < 3 || t >= 11.95 && t < 13.3 || t >= 16.7 && t < 19.45), man = !on && mode === "man";
      var zp = on ? st.z : z, vp = on ? st.vz : vz, al = on ? st.al : 1, e = -Nn * s * dphi(zp) * vp, epk = Math.round(N.value) * 0.858650 * PHI0 / a * vv, tm = 2 * Z / vv;
      if (on) bandeau(ctx, W, h, t); else D.head(ctx, W, man ? [["Tension : "], [V2(e) + " V", D.RED]] : [["Tension maximale : "], [D.fx(epk, 2) + " V", D.RED]], man ? [Math.abs(vp) < 0.01 ? (Math.abs(zp) < 0.03 ? "le flux est grand, mais il ne change pas" : "aimant immobile : attrape-le et fais-le glisser") : "le flux change : la tension suit la vitesse", Math.abs(vp) < 0.01 ? "l'aimant ne bouge pas" : "le flux change"] : [D.nz(Nn, 0) + " spires, aimant à " + D.nz(vv, 1) + " m/s"]);
      /* scène */
      var ys = 92, hs = 284, cx = W / 2, sp = W / 2 - (mob ? 60 : 78), ry = mob ? 60 : 69, rx = mob ? 13 : 17, lc = mob ? 84 : 116, cy = ys + 18 + ry, L = mob ? 94 : 128, hm = mob ? 44 : 52, x = cx + zp / Z * sp; G.cx = cx; G.sp = sp; G.m = [x, cy, L / 2 + 8]; D.card(ctx, 10, ys, W - 20, hs, 12);
      var nb = Math.round(3 + Nn / 40), i, wf = Math.min(mob ? 7.5 : 9, lc / nb * 0.60), X = function(i){ return cx - lc / 2 + lc * (nb > 1 ? i / (nb - 1) : 0.5); }, lum = D.clamp(Math.pow(Math.abs(e) / 0.8, 0.7), 0, 1), fort = D.clamp(Math.abs(e) / 0.86 - 1, 0, 1), by = cy + ry + 12;
      /* socle transparent et fils */
      var rl = mob ? 25 : 30, xl = mob ? cx + 114 : cx + 156, y2 = ys + hs - 10, yl = y2 - 6 - rl * 1.6, xg = cx, rg = 50, yg = y2 - 20, wx = mob ? 72 : 80, y1 = by + 17, FIL = function(P){ D.line(ctx, P, dk ? "#8a4f20" : "#8a4a18", 4); D.line(ctx, P, "#d98a45", 2); };
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, by, 0, by + 11, dk ? [[0, "#5a6f90"], [1, "#2b3d5a"]] : [[0, "#eef2f6"], [1, "#b4bfcc"]]); D.rr(ctx, cx - lc / 2 - 26, by, lc + 52, 11, 4); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.28)"; ctx.lineWidth = 1; ctx.stroke(); [-1, 1].forEach(function(q){ ctx.fillStyle = dk ? "rgba(150,185,230,.30)" : "rgba(150,175,205,.45)"; D.rr(ctx, cx + q * (lc / 2 + 10) - 5, cy + ry * 0.3, 10, ry * 0.7 + 12, 3); ctx.fill(); }); });
      FIL([[X(0), cy + ry], [X(0), y1], [cx - wx, y1], [cx - wx, y2], [xl, y2], [xl, yl + rl * 1.5]]); FIL([[X(nb - 1), cy + ry], [X(nb - 1), y1], [xl - rl - 9, y1], [xl - rl - 9, yl + rl * 1.25], [xl - rl * 0.4, yl + rl * 1.25]]); FIL([[cx + wx, y1], [cx + wx, yg - 12], [cx + rg, yg - 12]]); FIL([[cx - wx, yg - 12], [cx - rg, yg - 12]]); [[cx - wx, yg - 12], [cx + wx, y1]].forEach(function(q){ D.disc(ctx, q[0], q[1], 4, "#8a4a18"); });
      /* lignes de champ de l'aimant */
      ctx.save(); D.rr(ctx, 11, ys + 1, W - 22, hs - 2, 12); ctx.clip(); ctx.globalAlpha *= al; var xn = x + s * L / 2, xs = x - s * L / 2; [0.5, 1, 1.6].forEach(function(f){ [1, -1].forEach(function(q){ var R = f * (mob ? 54 : 66); ctx.strokeStyle = D.rgba(FI, dk ? 0.5 : 0.26); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(xn, cy + q * 6); ctx.bezierCurveTo(xn + s * R * 1.1, cy + q * R * 1.25, xs - s * R * 1.1, cy + q * R * 1.25, xs, cy + q * 6); ctx.stroke(); }); }); ctx.restore();
      for (i = 0; i < nb; i++) spire(ctx, X(i), cy, rx, ry, wf, false);
      ctx.save(); ctx.globalAlpha *= al; aimant(ctx, x, cy, L, hm, s); ctx.restore();
      for (i = 0; i < nb; i++) spire(ctx, X(i), cy, rx, ry, wf, true);
      if (!on && !drag){ D.raw(ctx, function(){ D.appel(ctx, x, cy, 15, "#ffffff", T0); }); D.appel(ctx, x, cy, hm / 2 + 4, D.BLUE, T0); }
      /* lampe et voltmètre à zéro central */
      ctx.save(); D.rr(ctx, 11, ys + 1, W - 22, hs - 2, 12); ctx.clip(); lampe(ctx, xl, yl, rl, lum, dk, fort); ctx.restore(); var Ym = on ? 2 : [0.1, 0.2, 0.5, 1, 2, 5].filter(function(q){ return q >= Math.max(man ? 0.99 : 0, epk); })[0] || 5; if (man) Ym = Math.max(Ym, 1);
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(19,35,58,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; D.rr(ctx, xg - rg - 6, yg - rg - 5, 2 * rg + 12, rg + 20, 9); ctx.fillStyle = dk ? "#2b3d5a" : "#3b4b63"; ctx.fill(); ctx.restore(); D.rr(ctx, xg - rg - 1, yg - rg, 2 * rg + 2, rg + 9, 6); ctx.fillStyle = "#fbf8ee"; ctx.fill(); var q, an; for (q = -4; q <= 4; q++){ an = -Math.PI / 2 + q / 4 * 1.05; D.line(ctx, [[xg + (rg - 9) * Math.cos(an), yg + 4 + (rg - 9) * Math.sin(an)], [xg + (rg - (q % 2 ? 13 : 16)) * Math.cos(an), yg + 4 + (rg - (q % 2 ? 13 : 16)) * Math.sin(an)]], "#34435a", q % 2 ? 1.2 : 1.8); }
        D.T(ctx, "−", xg - rg + 10, yg + 1, {s: 15, w: 900, c: "#2f6fc0"}); D.T(ctx, "+", xg + rg - 10, yg + 1, {s: 15, w: 900, c: "#d23b2c"}); D.T(ctx, "V", xg + 21, yg + 1, {s: 13.5, w: 800, c: "#34435a"}); an = -Math.PI / 2 + D.clamp(e / Ym, -1, 1) * 1.05; D.line(ctx, [[xg, yg + 5], [xg + (rg - 11) * Math.cos(an), yg + 5 + (rg - 11) * Math.sin(an)]], "#c8372d", 2.4); D.disc(ctx, xg, yg + 5, 4, "#34435a"); });
      /* vitesse et nombre de spires, dans les coins */
      D.T(ctx, D.nz(Math.round(Nn / 50) * 50, 0) + " spires", W - 24, ys + 19, {s: 15, w: 800, c: D.OTX, a: "right"}); var vt = Math.abs(vp) < 0.005 ? "0 m/s" : D.nz(Math.abs(vp), man ? 2 : 1) + " m/s"; D.T(ctx, vt, 24, ys + 19, {s: 15, w: 800, c: D.BLUE, a: "left"}); if (Math.abs(vp) > 0.005){ var wv = Math.min(mob ? 46 : 60, 20 + 20 * Math.abs(vp)), d = vp > 0; D.arrow(ctx, d ? 24 : 24 + wv, ys + 38, d ? 24 + wv : 24, ys + 38, D.BLUE, 3.4, 11); }
      /* flux et tension, même axe des temps */
      var yc = ys + hs + 8, x1 = man ? 4 : on ? 0.24 : 0.24 * (vv >= 0.95 ? 1 : vv >= 0.45 ? 2 : vv >= 0.25 ? 5 : 10), PX = {L: 58, R: W - 26}; D.card(ctx, 10, yc, W - 20, H - yc - 10, 12); var u1 = x1 <= 0.5 ? 1000 : 1, gr = [0, 1, 2, 3, 4].map(function(q){ return [x1 * q / 4, null]; }), gx = [0, 1, 2, 3, 4].map(function(q){ return [x1 * q / 4, man ? (q === 4 ? "0" : "−" + D.nz(4 - q, 0)) : D.nz(x1 * q / 4 * u1, 1)]; });
      var A = D.plot(ctx, {L: PX.L, R: PX.R, T: yc + 30, B: yc + 88, x0: 0, x1: x1, y0: s > 0 ? 0 : -110, y1: s > 0 ? 110 : 0, xt: gr, yt: s > 0 ? [[0, "0"], [50, "50"], [100, "100"]] : [[-100, "−100"], [-50, "−50"], [0, "0"]]}), E = D.plot(ctx, {L: PX.L, R: PX.R, T: yc + 124, B: H - 40, x0: 0, x1: x1, y0: -Ym, y1: Ym, xt: gx, yt: [[-Ym, D.fx(-Ym, Ym < 1 ? 1 : 0)], [0, "0"], [Ym, D.fx(Ym, Ym < 1 ? 1 : 0)]]});
      D.T(ctx, "flux Φ (µWb)", 24, yc + 15, {s: 14, w: 800, c: FI, a: "left"}); D.T(ctx, "tension e (V)", 24, yc + 108, {s: 14, w: 800, c: D.RED, a: "left"}); D.T(ctx, man ? "durée écoulée (s)" : u1 === 1000 ? "durée (ms)" : "durée (s)", W - 24, yc + 108, {s: 13, w: 700, c: D.MUT, a: "right"}); D.raw(ctx, function(){ D.line(ctx, [[E.L, E.Y(0)], [E.R, E.Y(0)]], dk ? "rgba(160,185,225,.5)" : "rgba(19,35,58,.35)", 1.2); });
      var ref = on && t >= 11.95 && t < 21.6; function zT(tt, vq, fin, sn){ var w = tt * vq / (2 * Z); if (!fin) w = Math.min(w, 0.5); return sn * Z * (2 * Math.min(1, w) - 1); }
      if (ref){ var R0 = []; for (i = 0; i <= 120; i++){ var tr0 = 0.24 * i / 120; R0.push([E.X(tr0), E.Y(-200 * s * dphi(zT(tr0, 1, 1, 1)) * 1)]); } D.line(ctx, R0, D.MUT, 1.6, [4, 4]); D.T(ctx, t < 16.7 ? "à 1 m/s" : "200 spires", E.R - 4, E.T + 9, {s: 13, w: 700, c: D.MUT, a: "right", halo: true}); }
      if (!man){ var tr = on ? st.tr : D.clamp(at / dur(), 0, 1) * tm, vq = on ? st.v : vv, fin = on ? st.fin : 1, sn = on ? st.sens : sens, F1 = [], E1 = [], n = Math.max(2, Math.round(150 * tr / x1)), vit, kk = on ? Math.round(st.N) : Nn, go = tr > 0.0005; for (i = 0; i <= n; i++){ var ti = tr * i / n, zi = zT(ti, vq, fin, sn); vit = !fin && ti * vq / (2 * Z) > 0.5 ? 0 : sn * vq; F1.push([A.X(ti), A.Y(s * phi(zi) * 1e6)]); E1.push([E.X(ti), E.Y(-kk * s * dphi(zi) * vit)]); }
        ctx.save(); ctx.globalAlpha *= on ? st.cu : 1; if (go && (!on || st.cu > 0.01)){ D.line(ctx, F1, FI, 2.8); D.line(ctx, E1, D.RED, 2.8); var px = A.X(tr), yf = F1[n][1], ye = E.Y(e); D.line(ctx, [[px, A.T], [px, A.B]], D.MUT, 1.1, [3, 4]); D.line(ctx, [[px, E.T], [px, E.B]], D.MUT, 1.1, [3, 4]); D.dot(ctx, px, yf, FI, 5.5); D.dot(ctx, px, ye, D.RED, 5.5); }
        /* valeur du pic, une fois atteint */
        var tk = (Z + a / 2) / vq, ep = kk * 0.858650 * PHI0 / a * vq; if (fin && (!on || st.cu > 0.01) && tr > tk + 0.012 / vq && (!on || t > 3)){ var xk = E.X(tk), yk = E.Y(s * ep); D.T(ctx, (s > 0 ? "+" : "−") + D.fx(ep, 2) + " V", s > 0 ? xk + (mob ? 8 : 4) : xk + 13, s > 0 ? yk - (mob ? 9 : 13) : yk - 4, {s: 14.5, w: 800, c: D.RED, halo: true, a: s > 0 && !mob ? "center" : "left"}); } ctx.restore(); }
      else { var F2 = [], E2 = []; TR.forEach(function(q){ var xx = 4 - (T0 - q[0]); if (xx < 0) return; F2.push([A.X(xx), A.Y(q[1] * 1e6)]); E2.push([E.X(xx), E.Y(D.clamp(q[2], -Ym, Ym))]); }); if (F2.length > 1){ D.line(ctx, F2, FI, 2.8); D.line(ctx, E2, D.RED, 2.8); } D.dot(ctx, A.R, A.Y(s * phi(zp) * 1e6), FI, 5.5); D.dot(ctx, E.R, E.Y(D.clamp(e, -Ym, Ym)), D.RED, 5.5); }
      V.end();
      ro.set(0, cache ? "?" : D.fx(PHI0 * 1e6, 0) + " µWb"); ro.set(1, cache ? "?" : D.fx(epk, 2) + " V"); ro.set(2, cache ? "?" : V2(e) + " V"); ro.set(3, D.nz(Math.abs(vp), man ? 2 : 1) + " m/s");
      var ra = dur() / tm; nt(cache ? t < 3 ? "Une bobine, une lampe, un aimant : aucun générateur dans ce circuit. Regarde la lampe." : "Regarde la lampe, l'aiguille du voltmètre et la hauteur de la courbe rouge." : man ? (Math.abs(vp) < 0.01 ? "Flux : " + D.fx(s * phi(zp) * 1e6, 0) + " µWb, constant. Pas de variation, pas de tension." : "Plus tu vas vite, plus le flux change vite, et plus la tension est grande.") : "e = −N·dΦ/dt : " + D.nz(+N.value, 0) + " spires à " + D.nz(vv, 1) + " m/s, tension maximale " + D.fx(epk, 2) + " V. " + (on ? "Film ralenti " + (t < 6.75 ? 25 : 15) + " fois." : ra > 1.05 ? "Film ralenti " + D.nz(ra, 0) + " fois." : ""), man && Math.abs(vp) < 0.01 ? "warn" : ""); }
    function dur(){ return D.clamp(2 * Z / v.value * LEN, 1.8, 6); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else if (mode === "auto"){ at += dt; var d = dur(), u = D.clamp(at / d, 0, 1); z = sens * Z * (2 * u - 1); vz = at > 0 && u < 1 ? sens * v.value : 0; if (at > d + 0.9){ at = -0.25; sens = -sens; } }
      else { if (drag && performance.now() - lastT > 60) vz *= Math.pow(0.0001, dt); else if (!drag) vz = 0; if (Math.abs(vz) < 0.01) vz = 0; TR.push([T0, sg() * phi(z), -N.value * sg() * dphi(z) * vz]); while (TR.length && T0 - TR[0][0] > 4) TR.shift(); }
      render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c03-aimant-bobine> */

/* <v8 p6-c03-alternateur> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : la scène 3D est gardée et agrandie, le flux se voit (lignes qui traversent la bobine), les deux courbes se tracent dessous */
var H = 620;
SFA.sim({
  id: "p6-c03-alternateur", ch: "c03", tag: "Alternateur",
  titre: "Spire tournante : flux, tension et alternateur",
  resume: "Une bobine tourne entre deux pôles d'aimant : la tension est maximale quand le flux est nul.",
  but: "Une bobine tourne entre les pôles d'un aimant. Compte les lignes de champ qui la traversent (le flux, en bleu) et regarde la lampe et la tension (en rouge). Glisse la bobine ou le point du graphe pour la tourner à la main, glisse à côté pour tourner la vue. Règle le champ, les spires, l'aire et la fréquence.",
  aRetenir: "Une bobine de N spires d'aire A tournant à la vitesse angulaire ω = 2π·f dans un champ B produit e(t) = N·B·A·ω·sin(ω·t). La tension est maximale quand le flux est nul (variation la plus rapide) et nulle quand le flux est maximal. Valeur maximale : N·B·A·ω ; valeur efficace : N·B·A·ω/√2.",
  piege: "La tension est maximale quand le flux est nul, pas quand il est maximal : ce n'est pas le flux qui compte, c'est sa variation. L'animation est ralentie pour qu'on voie la bobine tourner ; le graphe est gradué en temps réel.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 21.8, T0 = 0, G = {}, cam = {a: -0.40, b: 0.25}, tour = 0, mode = "", last = null, TAU = 2 * Math.PI, YE = 40, YP = 1.2;
    var B = k.slider("Champ B", 0.05, 0.5, 0.05, 0.1, "T", stop), N = k.slider("Nombre de spires N", 10, 300, 10, 100, "", stop), A = k.slider("Aire d'une spire", 50, 200, 10, 100, "cm²", stop), f = k.slider("Fréquence de rotation f", 1, 60, 1, 50, "Hz", stop);
    k.button("Comme la prise : environ 230 V", function(){ stop(); B.set(0.3); N.set(230); A.set(150); f.set(50); });
    var demo = D.demo(k, function(){ B.set(0.1); N.set(100); A.set(100); cam.a = -0.40; cam.b = 0.25; drive(0); }), ro = k.readouts(["e max = N·B·A·ω", "e efficace", "Période T"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function seg(t, L){ var r = L[0][1], i; for (i = 1; i < L.length; i++) if (t >= L[i - 1][0]) r = L[i][2] ? D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))) : D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    /* nombre de tours depuis le début de la fenêtre du graphe ; tout se déduit de t */
    function drive(t){ if (+f.value !== 50) f.set(50); tour = t < 4 ? t * 0.5 : seg(t, [[4, 0], [7.1, 0], [8.5, 0.25, 1], [11.7, 0.25], [13.5, 0.75, 1], [16.7, 0.75], [19, 1.25, 1], [30, 1.25]]); }
    var RO = "#c8372d", BL = "#1a5fa8";
    var TI = [[0, ["Alternateur : quand la lampe", "brille-t-elle le plus ?"], "Q"],
      [4, [["Flux maximal : "], ["0 V", RO]], "la lampe est éteinte"],
      [7, [["Et un quart de tour après ?"]], ""],
      [8.5, [["Flux nul : "], ["31,4 V", RO]], "la lampe brille au maximum"],
      [11.6, [["Et encore un demi-tour ?"]], ""],
      [13.5, [["Flux nul : "], ["−31,4 V", RO]], "même éclat, courant inversé"],
      [16.6, [["Elle brille le plus "], ["à flux nul", RO]], ["c'est là que le flux change le plus vite", "le flux y change le plus vite"]]];
    function bandeau(ctx, W, h, t){ var s = W < 420 ? 22 : 26, al = 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25); if (h[2] && h[2] !== "Q"){ D.head(ctx, W, h[1], h[2], null, al); return; }
      D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= h[2] ? 1 : al; if (h[2]){ while (D.tw(ctx, h[1][0], s, 800) > W - 46) s -= 0.5; h[1].forEach(function(z, i){ D.T(ctx, z, 24, 32 + 28 * i, {s: s, w: 800, a: "left"}); }); } else { s = 27; while (s > 15 && D.segW(ctx, h[1], s) > W - 48) s -= 0.5; D.seg(ctx, h[1], 24, 46, s, "left"); } ctx.restore(); }
    function ral(F){ return F >= 25 ? 100 : F >= 10 ? 40 : F >= 4 ? 16 : 4; }
    function nice(v){ var d = Math.pow(10, Math.floor(Math.log10(v) + 1e-9)), m = v / d, L = [1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12], i = 0; while (L[i] < m - 1e-9) i++; return L[i] * d; }
    function fen(F){ var L = [40, 100, 200, 400, 1000], i = 0; while (L[i] < 1000 / F - 1e-6) i++; return L[i]; }
    function num(v){ var a = Math.abs(v); return D.nz(v, a >= 99.95 ? 0 : a >= 9.995 ? 1 : a >= 0.995 ? 2 : 3); }
    c.pointer(function(type, q){ var p = V.pt(q), g = G.g, h = g && p.y > g.T - 8 && p.y < g.B + 20 && p.x > g.L - 12 && p.x < g.R + 12, b = G.c && Math.hypot(p.x - G.c[0], p.y - G.c[1]) < G.c[2];
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < 406 && p.y > 86 ? "grab" : "default"; return; }
      if (type === "down"){ mode = h ? "t" : b ? "b" : p.y < 406 ? "v" : ""; last = p; if (mode === "t" || mode === "b") demo.stop(); }
      if ((type === "down" || type === "drag") && mode === "t") tour = D.clamp(g.ix(p.x), 0, g.x1) * f.value / 1000;
      if (type === "drag" && last){ if (mode === "b"){ tour += (p.x - last.x) * 0.0032; if (tour < 0) tour += G.nt || 2; } if (mode === "v"){ cam.a = D.clamp(cam.a + (p.x - last.x) * 0.008, -0.62, 0.62); cam.b = D.clamp(cam.b + (p.y - last.y) * 0.007, 0.06, 0.60); } last = p; }
      if (type === "up"){ mode = ""; last = null; } });
    /* ampoule à filament sur sa douille ; lum de 0 à 1 */
    function lampe(ctx, x, y, r, l, dk){ var g; if (l > 0.02){ g = D.rad(ctx, x, y, r * 0.5, r * 4.2, [[0, "rgba(255,206,84," + 0.75 * l + ")"], [0.4, "rgba(255,206,84," + 0.28 * l + ")"], [1, "rgba(255,206,84,0)"]]); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 4.2, 0, TAU); ctx.fill(); }
      ctx.fillStyle = D.lin(ctx, x - r * 0.6, 0, x + r * 0.6, 0, [[0, "#6d7683"], [0.4, "#d5dbe3"], [1, "#59616d"]]); D.rr(ctx, x - r * 0.5, y + r * 0.75, r, r * 0.95, 3); ctx.fill(); ctx.strokeStyle = "rgba(40,48,60,.55)"; ctx.lineWidth = 1; [1.05, 1.28].forEach(function(z){ ctx.beginPath(); ctx.moveTo(x - r * 0.5, y + r * z); ctx.lineTo(x + r * 0.5, y + r * (z + 0.06)); ctx.stroke(); });
      ctx.beginPath(); ctx.arc(x, y, r, 0.30 * Math.PI, 0.70 * Math.PI, true); ctx.quadraticCurveTo(x - r * 0.5, y + r * 0.95, x - r * 0.42, y + r * 1.02); ctx.lineTo(x + r * 0.42, y + r * 1.02); ctx.quadraticCurveTo(x + r * 0.5, y + r * 0.95, x + Math.cos(0.3 * Math.PI) * r, y + Math.sin(0.3 * Math.PI) * r); ctx.closePath();
      ctx.fillStyle = D.rad(ctx, x - r * 0.3, y - r * 0.35, r * 0.1, r * 1.5, [[0, D.mix(dk ? "#35507a" : "#ffffff", "#fffbe2", l)], [1, D.mix(dk ? "#1c2f4d" : "#cfdbe8", "#ffc93c", l)]]); ctx.fill(); ctx.strokeStyle = dk ? "#9db7d3" : "#5f6b7a"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.strokeStyle = l > 0.05 ? D.mix("#8a5a1f", "#ff8a00", l) : dk ? "#9db7d3" : "#5f6b7a"; ctx.lineWidth = 1.7; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x - r * 0.24, y + r * 0.9); ctx.lineTo(x - r * 0.4, y); [-0.2, 0, 0.2, 0.4].forEach(function(u, i){ ctx.lineTo(x + r * u, y + (i % 2 ? 0 : -r * 0.28)); }); ctx.lineTo(x + r * 0.24, y + r * 0.9); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.beginPath(); ctx.ellipse(x - r * 0.42, y - r * 0.45, r * 0.2, r * 0.11, -0.8, 0, TAU); ctx.fill(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), F = +f.value, w = TAU * F, Ar = A.value * 1e-4, em = N.value * B.value * Ar * w, pm = B.value * Ar * 1000, a = tour * TAU, ca = Math.cos(a), sa = Math.sin(a); if (Math.abs(ca) < 1e-9) ca = 0; if (Math.abs(sa) < 1e-9) sa = 0;
      var e = em * sa, ph = pm * ca; if (on){ YE = 40; YP = 1.2; } else { if (em > YE || em < 0.3 * YE) YE = nice(em * 1.05); if (pm > YP || pm < 0.3 * YP) YP = nice(pm * 1.05); }
      var cache = on && (t < 4 || t >= 7 && t < 8.5 || t >= 11.6 && t < 13.5); if (on) bandeau(ctx, W, D.titre(t, TI), t);
      else D.head(ctx, W, [["Tension maximale : "], [num(em) + " V", RO]], ["elle arrive quand le flux passe par zéro, " + 2 * F + " fois par seconde", "quand le flux passe par zéro"]);
      /* ---- scène 3D : projection faite à la main ---- */
      var s = Math.min(W / 6.5, 57), cx = W * 0.5, cy = 224, ct = Math.cos(cam.a), st = Math.sin(cam.a), cp = Math.cos(cam.b), sp = Math.sin(cam.b), DI = 13, CV = [-cp * st, sp, cp * ct], yb = -2.05;
      function P(x, y, z){ var x1 = x * ct + z * st, z1 = -x * st + z * ct, y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp, q = DI / (DI - z2); return [cx + x1 * q * s, cy - y2 * q * s, z2]; }
      function path(L){ ctx.beginPath(); L.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); }
      function boite(x0, x1, y0, y1, z0, z1, col, lab){ var X = [x0, x1], Y = [y0, y1], Z = [z0, z1], n = dk ? D.shade(col, -0.22) : col;
        [[0, -1, 0.05, [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]]], [0, 1, -0.20, [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]]], [2, -1, -0.2, [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]]], [2, 1, 0.02, [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], [1, 1, 0.26, [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]]]].forEach(function(u){ var q = u[3].map(function(z){ return P(X[z[0]], Y[z[1]], Z[z[2]]); }), ar = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0]); if (ar >= 0) return;
          path(q); ctx.closePath(); ctx.fillStyle = D.lin(ctx, q[3][0], q[3][1], q[1][0], q[1][1], [[0, D.shade(n, u[2] + 0.12)], [1, D.shade(n, u[2] - 0.12)]]); ctx.fill(); ctx.strokeStyle = D.shade(n, u[2] + 0.3); ctx.lineWidth = 0.9; ctx.stroke();
          if (lab && u[0] === 2 && u[1] === 1){ var m = [0, 1].map(function(i){ return (q[0][i] + q[1][i] + q[2][i] + q[3][i]) / 4; }); ctx.font = "900 " + Math.round(s * 0.52) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#ffffff"; ctx.fillText(lab, m[0], m[1]); } }); }
      var kA = Math.sqrt(A.value / 100), wc = 1.15 * kA, hc = 1.04 * kA, n = [ca, 0, sa], tt = [-sa, 0, ca], devant = n[0] * CV[0] + n[2] * CV[2] >= 0 ? 1 : -1;
      D.raw(ctx, function(){
        /* ombre et socle en bois */
        ctx.save(); ctx.filter = "blur(9px)"; path([P(-2.9, yb - 0.4, -1.2), P(3.05, yb - 0.4, -1.2), P(3.05, yb - 0.4, 1.7), P(-2.9, yb - 0.4, 1.7)]); ctx.fillStyle = dk ? "rgba(0,6,18,.6)" : "rgba(40,50,70,.30)"; ctx.fill(); ctx.restore();
        boite(-2.95, 2.95, yb - 0.24, yb, -1.3, 1.6, "#b98a58"); ctx.save(); ctx.strokeStyle = "rgba(90,58,24,.22)"; ctx.lineWidth = 1; [-0.72, -0.14, 0.44, 1.02].forEach(function(z){ path([P(-2.95, yb, z), P(2.95, yb, z)]); ctx.stroke(); }); ctx.restore();
        boite(-2.5, 2.5, yb, yb + 0.12, -0.95, 0.95, "#8d97a5");
        function mag(d){ if (d < 0) boite(-2.5, -1.75, yb + 0.12, 1.25, -0.95, 0.95, "#cf3a2c", "N"); else boite(1.75, 2.5, yb + 0.12, 1.25, -0.95, 0.95, "#2a62b5", "S"); }
        var gl = P(-2.1, 0, 0)[2] < P(2.1, 0, 0)[2]; mag(gl ? -1 : 1);
        /* lignes de champ : vives si elles traversent la bobine ; coupées par le plan de la bobine pour passer devant ou derrière */
        var LZ = [-0.85, -0.51, -0.17, 0.17, 0.51, 0.85], LY = [-0.66, 0, 0.66], nbl = 0;
        function lignes(cote){ LY.forEach(function(y){ LZ.forEach(function(z){ var tv = Math.abs(z * kA) < wc * Math.abs(ca) - 1e-6, yy = y * kA, zz = z * kA, xc = Math.abs(ca) > 1e-3 ? D.clamp(zz * sa / -ca, -1.72, 1.72) : (zz * sa > 0 ? -1.72 : 1.72) * 1; /* plan de la bobine : x·cos a + z·sin a = 0 */
            var sg = devant * (ca >= 0 ? 1 : -1), a0 = -1.72, a1 = 1.72; if (Math.abs(ca) <= 1e-3){ if ((zz * sa * devant > 0) !== (cote > 0)) return; } else if (cote * sg > 0) a0 = xc; else a1 = xc; if (a1 - a0 < 0.02) return; if (cote < 0) nbl += tv ? 1 : 0;
            ctx.save(); ctx.strokeStyle = tv ? (dk ? "#6db4ff" : "#1f7fe0") : (dk ? "rgba(125,160,210,.34)" : "rgba(70,110,160,.30)"); ctx.lineWidth = tv ? 2.3 : 1.2; ctx.setLineDash(tv ? [9, 6] : [4, 8]); ctx.lineDashOffset = -T0 * 26 - (a0 + 1.72) * s * -1; path([P(a0, yy, zz), P(a1, yy, zz)]); ctx.stroke(); ctx.restore(); }); }); }
        lignes(-1);
        /* axe d'acier, bagues, balais */
        function tige(p, q, e, c0){ ctx.lineCap = "round"; ctx.strokeStyle = D.shade(c0, -0.25); ctx.lineWidth = e; path([p, q]); ctx.stroke(); ctx.strokeStyle = D.shade(c0, 0.45); ctx.lineWidth = e * 0.34; path([[p[0] - e * 0.15, p[1]], [q[0] - e * 0.15, q[1]]]); ctx.stroke(); }
        tige(P(0, yb + 0.1, 0), P(0, 1.70, 0), s * 0.11, "#8a95a3");
        [-1.84, -1.58].forEach(function(y){ var q = P(0, y, 0), r = s * 0.26 * DI / (DI - q[2]), ry = Math.max(2, r * sp), hb = s * 0.13; ctx.fillStyle = D.lin(ctx, q[0] - r, 0, q[0] + r, 0, [[0, "#8a4f18"], [0.35, "#f5c184"], [1, "#8a4f18"]]); ctx.beginPath(); ctx.ellipse(q[0], q[1], r, ry, 0, 0, Math.PI); ctx.lineTo(q[0] - r, q[1] - hb); ctx.ellipse(q[0], q[1] - hb, r, ry, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.ellipse(q[0], q[1] - hb, r, ry, 0, 0, TAU); ctx.fillStyle = "#f7cf9c"; ctx.fill(); });
        /* surface traversée, puis les spires */
        function co(i, o){ var z = [[1, 1], [-1, 1], [-1, -1], [1, -1]][i % 4]; return P(z[1] * wc * tt[0] + o * n[0], z[0] * hc, z[1] * wc * tt[2] + o * n[2]); }
        path([co(0, 0), co(1, 0), co(2, 0), co(3, 0)]); ctx.closePath(); ctx.fillStyle = "rgba(47,140,240," + (0.05 + 0.22 * Math.abs(ca)).toFixed(3) + ")"; ctx.fill();
        var nb = Math.round(D.clamp(2 + N.value / 33, 2, 11)), i, j, o, pr = [];
        for (i = 0; i < nb; i++){ o = (i - (nb - 1) / 2) * 0.052 * devant; pr = [0, 1, 2, 3].map(function(j){ return co(j, o); }); path(pr); ctx.closePath(); ctx.lineJoin = "round"; ctx.strokeStyle = "#7a4210"; ctx.lineWidth = s * 0.10; ctx.stroke(); ctx.strokeStyle = i === nb - 1 ? "#f6b56b" : "#d98a3c"; ctx.lineWidth = s * 0.055; ctx.stroke(); }
        /* charges : elles avancent puis reculent, comme le courant */
        var lo = [], tot = 0, nq = 18, am = D.clamp(em / 31.4, 0.15, 1.3) * 0.30; for (j = 0; j < 4; j++){ var u0 = pr[j], u1 = pr[(j + 1) % 4]; lo.push(tot); tot += (j % 2 ? wc : hc) * 2; } lo.push(tot);
        for (i = 0; i < nq; i++){ var z = (((i / nq) * tot + (1 - ca) * am * 2.2) % tot + tot) % tot; j = 0; while (z > lo[j + 1]) j++; var v = (z - lo[j]) / (lo[j + 1] - lo[j]), p0 = pr[j], p1 = pr[(j + 1) % 4]; D.disc(ctx, D.lerp(p0[0], p1[0], v), D.lerp(p0[1], p1[1], v), s * 0.062, Math.abs(sa) > 0.03 ? "#fff27a" : "#d8a860"); }
        /* manivelle */
        var m0 = P(0, 1.70, 0), m1 = P(0.50 * n[0], 1.70, 0.50 * n[2]), m2 = P(0.50 * n[0], 2.00, 0.50 * n[2]); tige(m0, m1, s * 0.11, "#8a95a3"); tige(m1, m2, s * 0.19, "#c0392b");
        lignes(1);
        mag(gl ? 1 : -1);
        /* balais et fils au premier plan ; la lampe est au coin du socle, pour laisser voir les bagues */
        var L0 = P(2.35, yb, 1.22), lr = s * 0.44, ly = L0[1] - lr * 1.72, lum = Math.pow(D.clamp(Math.abs(e) / 31.5, 0, 1), 1.5);
        [[-1.84, -0.10], [-1.58, 0.10]].forEach(function(q){ var b0 = P(0.16, q[0] + 0.06, 0.22), b1 = P(0.42, q[0] + 0.06, 0.52), b2 = P(1.15 + q[1], yb, 1.35 + q[1]), b3 = [L0[0] + q[1] * s * 1.6, L0[1] - lr * 0.35]; ctx.lineCap = "round"; ctx.strokeStyle = dk ? "#c3d2e8" : "#39424f"; ctx.lineWidth = s * 0.10; path([b0, b1]); ctx.stroke(); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(b1[0], b1[1]); ctx.quadraticCurveTo(b2[0], b2[1], b3[0], b3[1]); ctx.stroke(); });
        ctx.fillStyle = dk ? "#0c1830" : "#39424f"; ctx.beginPath(); ctx.ellipse(L0[0], L0[1], lr * 0.95, lr * 0.95 * Math.max(0.3, sp), 0, 0, TAU); ctx.fill(); lampe(ctx, L0[0], ly, lr, lum, dk);
      });
      var C0 = P(0, 0, 0); G.c = [C0[0], C0[1], s * Math.max(wc, hc) * 1.15];
      var ty = 102; D.tag(ctx, cache ? "Φ = ?" : "Φ = " + D.fx(Math.abs(ph) < 0.005 ? 0 : ph, Math.abs(ph) < 0.005 ? 0 : 2) + " mWb", 12, ty, {s: mob ? 14 : 15, a: "left", c: BL}); var ev = Math.abs(e) < em * 0.004 ? 0 : e; D.tag(ctx, cache ? "e = ?" : "e = " + num(ev) + " V", W - 12, ty, {s: mob ? 14 : 15, a: "right", c: RO});
      if (!SFA.studio && !on) D.T(ctx, "glisse la bobine", 16, 127, {s: 12.5, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "ralenti " + ral(F) + " fois", W - 16, 127, {s: 12.5, w: 700, c: D.MUT, a: "right"});
      /* ---- graphe : Φ et e sur la même échelle de temps ---- */
      var y0 = 410, tm = fen(F), g = G.g = {L: 54, R: W - 58, T: y0 + 40, B: H - 44, x1: tm}; D.card(ctx, 10, y0, W - 20, H - y0 - 10); G.nt = tm * F / 1000; var ym = (g.T + g.B) / 2, hh = (g.B - g.T) / 2;
      g.X = function(v){ return g.L + v / tm * (g.R - g.L); }; g.ix = function(p){ return (p - g.L) / (g.R - g.L) * tm; };
      D.T(ctx, "flux Φ (mWb)", 22, y0 + 19, {s: 14, w: 800, c: BL, a: "left"}); D.T(ctx, "tension e (V)", W - 22, y0 + 19, {s: 14, w: 800, c: RO, a: "right"});
      var gr = dk ? "rgba(130,160,210,.18)" : "rgba(19,35,58,.09)"; D.raw(ctx, function(){ for (var i = 0; i <= 4; i++) D.line(ctx, [[g.X(tm * i / 4), g.T], [g.X(tm * i / 4), g.B]], gr, 1); [-1, 1].forEach(function(u){ D.line(ctx, [[g.L, ym - u * hh], [g.R, ym - u * hh]], gr, 1); }); D.line(ctx, [[g.L, ym], [g.R, ym]], dk ? "#8a97aa" : "#5f6b7a", 1.5); });
      [1, 0, -1].forEach(function(u){ D.T(ctx, D.nz(u * YP, 2), g.L - 11, ym - u * hh, {s: 12.5, w: 700, c: BL, a: "right"}); D.T(ctx, D.nz(u * YE, 2), g.R + 11, ym - u * hh, {s: 12.5, w: 700, c: RO, a: "left"}); });
      for (var i = 0; i <= 4; i++) D.T(ctx, D.nz(tm * i / 4, 1) + (i === 4 ? " ms" : ""), g.X(tm * i / 4), g.B + 15, {s: 12.5, w: 600, c: D.MUT});
      var nt2 = G.nt, tu = tour % nt2; if (tour === nt2) tu = nt2; var tc = tu / F * 1000;
      function courbe(fn, x1, col, lw){ var Q = [], m = 180; for (var i = 0; i <= m; i++){ var x = x1 * i / m; Q.push([g.X(x), ym - hh * fn(w * x / 1000)]); } D.line(ctx, Q, col, lw); }
      var fp = function(z){ return pm / YP * Math.cos(z); }, fe = function(z){ return em / YE * Math.sin(z); };
      courbe(fp, tm, D.rgba(BL, 0.22), 2); courbe(fe, tm, D.rgba(RO, 0.22), 2); if (tc > 0){ courbe(fp, tc, BL, 3.2); courbe(fe, tc, RO, 3.2); }
      if (!on || t >= 16.6) [0.25, 0.75, 1.25, 1.75, 2.25].forEach(function(u){ if (u > nt2) return; var x = u / F * 1000; if (on && x > tc) return; D.line(ctx, [[g.X(x), ym], [g.X(x), ym - hh * fe(u * TAU)]], "#0f7a5c", 2, [5, 4]); });
      D.line(ctx, [[g.X(tc), g.T - 4], [g.X(tc), g.B]], D.MUT, 1.3, [3, 4]); D.dot(ctx, g.X(tc), ym - hh * fp(tu * TAU), BL, 6.5); D.dot(ctx, g.X(tc), ym - hh * fe(tu * TAU), RO, 6.5); if (!on) D.appel(ctx, g.X(tc), ym - hh * fe(tu * TAU), 8, RO, T0);
      V.end();
      var q0 = on && t < 8.5; ro.set(0, q0 ? "?" : num(em) + " V"); ro.set(1, q0 ? "?" : num(em / Math.SQRT2) + " V"); ro.set(2, D.nz(1000 / F, 1) + " ms");
      nt(q0 ? "Compte les lignes bleues qui traversent la bobine (le flux) et regarde la lampe." : "e max = N·B·A·ω = " + D.nz(N.value, 0) + " × " + D.nz(B.value, 2) + " T × " + D.fx(Ar, 3) + " m² × 2π × " + F + " Hz" + D.sg(em, 1) + num(em) + " V. Glisse la bobine pour la tourner à la main, glisse à côté pour tourner la vue." + (em > 60 ? " La petite lampe de 24 V grillerait ici." : ""), em > 60 ? "warn" : q0 ? "" : "ok"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!mode || mode === "v"){ tour += dt * f.value / ral(+f.value); if (tour > 1e4) tour = 0; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c03-alternateur> */

/* <v8 p6-c03-lenz> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une bobine suspendue recule ou suit l'aimant ; la face qui devient pôle se lit dans la bobine, le flux et le courant se tracent dessous */
var Q = D.Q, H = 620;
SFA.sim({
  id: "p6-c03-lenz", ch: "c03", tag: "Sens du courant",
  titre: "La loi de Lenz : le courant induit s'oppose à la cause",
  resume: "Une bobine suspendue repousse l'aimant qui arrive et retient celui qui part : regarde quelle face devient Nord.",
  but: "Attrape l'aimant et fais-le glisser sur son rail, ou lance « Il arrive » et « Il part ». La lettre dans la bobine dit quel pôle elle devient face à l'aimant, les grains jaunes montrent le sens du courant, la flèche verte la force que l'aimant exerce sur la bobine, et le pointillé sa position de repos. Glisse à côté pour tourner la maquette.",
  aRetenir: "Le courant induit a un sens tel que ses effets s'opposent à la variation de flux qui lui donne naissance. Si on approche un pôle Nord, la face de la bobine qui lui fait face devient Nord (répulsion) ; si on l'éloigne, elle devient Sud (attraction). Dans les deux cas, il faut fournir un travail : c'est l'énergie qui devient électrique.",
  piege: "« S'opposer » ne signifie pas « s'opposer au champ de l'aimant » : la bobine s'oppose à la VARIATION du flux. Si on éloigne l'aimant, le courant crée un champ de même sens que celui de l'aimant (il cherche à maintenir le flux). Sans mouvement, pas de courant.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25.6, T0 = 0, mem = {}, orb = Q.orbite(c), G = {}, TAU = 2 * Math.PI, NEAR = 0.32, FAR = 0.96, RB = 0.42, C0 = 0.62, AC = -0.62;
    var pole = k.seg("Pôle de l'aimant tourné vers la bobine", [["N", "Nord"], ["S", "Sud"]], "N", stop), vit = k.slider("Durée du geste", 0.4, 2, 0.2, 1.6, "s", stop), fer = k.toggle("Circuit fermé", true, stop);
    k.button("Il arrive", function(){ geste(NEAR); }, true); k.button("Il part", function(){ geste(FAR); });
    var demo = D.demo(k, function(){ pole.set("N"); vit.set(1.6); fer.set(true); orb.remet(); drive(0); }), ro = k.readouts(["Face de la bobine tournée vers l'aimant", "Courant (vu de l'aimant)", "Force entre l'aimant et la bobine"]), nt = D.note(k);
    /* manuel : position g de l'aimant gardée en mémoire ; cible ou geste minuté */
    var tau = 0, hist = [], g = FAR, cible = null, mv = null, drag = null, arret = false, YI = 1.2;
    function stop(){ if (demo.on){ demo.stop(); hist = []; for (var i = 0; i <= 130; i++) hist.push([tau - 6.5 + i * 0.05, gd(tau - 6.5 + i * 0.05)]); g = gd(tau); cible = null; mv = null; arret = false; } }
    function geste(b){ stop(); if (Math.abs(g - b) < 0.03) g = b === NEAR ? FAR : NEAR, hist = [[tau - 7, g], [tau, g]]; mv = {t: tau + 0.3, d: +vit.value, a: g, b: b}; cible = null; }
    /* démo : position de l'aimant selon le temps physique ; le temps s'arrête pendant les arrêts sur image */
    var MV = [[0.5, 1.6, FAR, NEAR], [6.4, 1.6, NEAR, FAR], [8.4, 1.6, FAR, NEAR], [10.2, 0.8, NEAR, FAR], [11.8, 0.8, FAR, NEAR], [13.6, 1.6, NEAR, FAR], [15.6, 1.6, FAR, NEAR], [17.6, 1.6, NEAR, FAR]];
    var ST = [[6.81, 1.8], [9.59, 2.0], [12.40, 1.6]];   /* arrêts sur image : [temps physique, durée] */
    function gd(x){ var r = FAR, i; for (i = 0; i < MV.length; i++) if (x >= MV[i][0]) r = D.lerp(MV[i][2], MV[i][3], D.ease((x - MV[i][0]) / MV[i][1])); return r; }
    function drive(t){ var x = 0, r = t, i; arret = false; for (i = 0; i < ST.length; i++){ var d = ST[i][0] - x; if (r < d) break; r -= d; x = ST[i][0]; if (r < ST[i][1]){ r = 0; arret = true; break; } r -= ST[i][1]; } tau = x + r; }
    function gAt(x){ if (demo.on) return gd(x); var n = hist.length, i; if (!n) return g; if (x <= hist[0][0]) return hist[0][1]; for (i = n - 1; i > 0; i--) if (hist[i - 1][0] <= x) { var a = hist[i - 1], b = hist[i]; return x >= b[0] ? b[1] : D.lerp(a[1], b[1], (x - a[0]) / Math.max(1e-6, b[0] - a[0])); } return g; }
    function phi(q){ return Math.pow(1 + q * q / (RB * RB), -1.5); }
    function flux(x){ return phi(gAt(x)) * (pole.value === "N" ? 1 : -1); }
    var I0 = 1.1366; function cour(x){ var h = 0.03; return fer.value ? (flux(x) - flux(x - h)) / h / I0 : 0; }   /* > 0 : la face tournée vers l'aimant devient Nord */
    function force(x){ var s = 0, i, z, d; for (i = 0; i < 7; i++){ z = x - i * 0.045; d = gAt(z); s += cour(z) * (pole.value === "N" ? 1 : -1) * 3 * d / RB * Math.pow(1 + d * d / (RB * RB), -2.5) / 0.571; } return s / 7; }   /* > 0 : répulsion */
    var TI = [[0, "La bobine recule : pourquoi ?", "Q"], [3.4, "Aimant arrêté : plus de courant", ""],
      [6.4, [["L'aimant part : elle le "], ["retient", "#1f4b9e"]], ""], [10.2, [["L'aimant arrive : elle le "], ["repousse", "#c8372d"]], ""],
      [14, "Et deux fois plus vite ?", ""], [15.6, "Courant deux fois plus fort", ""], [19, "La bobine s'oppose au changement", "c'est la loi de Lenz"]];
    /* question d'ouverture en grand : sur deux lignes au téléphone */
    function q2(ctx, W){ ["La bobine recule :", "pourquoi ?"].forEach(function(z, i){ ctx.save(); ctx.translate(0, i * 31 - 3); Q.head(ctx, W, z, null, 1); ctx.restore(); }); }
    c.pointer(function(type, q){ var p = V.pt(q), m = G.m, h = m && p.x > m[0] - 12 && p.x < m[2] + 12 && p.y > m[1] - 14 && p.y < m[3] + 18, a;
      if (orb.geste(type, p, h || p.y > 404 || drag != null)) return; if (type === "move"){ c.cv.style.cursor = h ? "grab" : p.y < 404 ? "move" : "default"; return; }
      if (type === "down" && h){ stop(); a = G.Y.inv(p.x, p.y, C0)[0]; drag = g - a; mv = null; cible = g; } else if (type === "drag" && drag != null){ cible = D.clamp(G.Y.inv(p.x, p.y, C0)[0] + drag, NEAR, FAR); } else if (type === "up") drag = null; });
    function lampe(ctx, x, y, r, l, dk){ var g; if (l > 0.02){ g = D.rad(ctx, x, y, r * 0.5, r * 4, [[0, "rgba(255,206,84," + 0.75 * l + ")"], [0.4, "rgba(255,206,84," + 0.28 * l + ")"], [1, "rgba(255,206,84,0)"]]); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 4, 0, TAU); ctx.fill(); }
      ctx.fillStyle = D.lin(ctx, x - r * 0.6, 0, x + r * 0.6, 0, [[0, "#6d7683"], [0.4, "#d5dbe3"], [1, "#59616d"]]); D.rr(ctx, x - r * 0.48, y + r * 0.75, r * 0.96, r * 0.85, 3); ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, r, 0.30 * Math.PI, 0.70 * Math.PI, true); ctx.quadraticCurveTo(x - r * 0.5, y + r * 0.95, x - r * 0.42, y + r * 1.02); ctx.lineTo(x + r * 0.42, y + r * 1.02); ctx.quadraticCurveTo(x + r * 0.5, y + r * 0.95, x + Math.cos(0.3 * Math.PI) * r, y + Math.sin(0.3 * Math.PI) * r); ctx.closePath();
      ctx.fillStyle = D.rad(ctx, x - r * 0.3, y - r * 0.35, r * 0.1, r * 1.5, [[0, D.mix(dk ? "#35507a" : "#ffffff", "#fffbe2", l)], [1, D.mix(dk ? "#1c2f4d" : "#cfdbe8", "#ffc93c", l)]]); ctx.fill(); ctx.strokeStyle = dk ? "#9db7d3" : "#5f6b7a"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.strokeStyle = l > 0.05 ? D.mix("#8a5a1f", "#ff8a00", l) : dk ? "#9db7d3" : "#5f6b7a"; ctx.lineWidth = 1.7; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x - r * 0.24, y + r * 0.9); ctx.lineTo(x - r * 0.4, y); [-0.2, 0, 0.2, 0.4].forEach(function(u, i){ ctx.lineTo(x + r * u, y + (i % 2 ? 0 : -r * 0.28)); }); ctx.lineTo(x + r * 0.24, y + r * 0.9); ctx.stroke(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), gg = on ? gd(tau) : g, i0 = cour(tau), fo = force(tau), sens = Math.abs(i0) < 0.03 ? 0 : i0 > 0 ? 1 : -1, nord = pole.value === "N", ap = sens === 0 ? 0 : sens * (nord ? 1 : -1), ro0 = "#c8372d", bl = "#1f4b9e";
      Q.fond(ctx, c.W, c.H); if (on){ var h = D.titre(t, TI); if (h[2] === "Q" && mob) q2(ctx, W); else Q.head(ctx, W, h[1], h[2] === "Q" ? "" : h[2], h[2] === "Q" ? 1 : 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); }
      else if (!fer.value) Q.head(ctx, W, "Circuit ouvert : rien ne résiste", ["une tension apparaît, mais aucun courant ne circule", "pas de courant, pas de force"]);
      else if (!sens) Q.head(ctx, W, "Aimant immobile : pas de courant", ["fais glisser l'aimant vers la bobine", "fais glisser l'aimant"]);
      else Q.head(ctx, W, ap > 0 ? [["L'aimant arrive : elle le "], ["repousse", ro0]] : [["L'aimant part : elle le "], ["retient", bl]], "face " + (sens > 0 ? "Nord" : "Sud") + " devant le pôle " + (nord ? "Nord" : "Sud") + " : ils s" + (ap > 0 ? "e repoussent" : "'attirent"));
      var SS = Math.min((W - 10) / 3.36, 108), Y = Q.cadre(SS, W * 0.5 - SS * 0.03, 281, dk, orb, [[-1.2, -0.62, -0.16], [1.28, -0.62, -0.16], [1.28, 0.70, -0.16], [-1.2, 0.70, -0.16], [AC, -0.52, 1.26], [AC, 0.52, 1.26]], W, 78, 398), I3 = Y.I, de = D.clamp(-0.8 * fo, -0.40, D.clamp(gg - 0.20, 0, 0.30)), ac = AC + de, zc = 1.18 - Math.sqrt(0.3136 - de * de), am = AC + gg;
      G.Y = Y;
      function cercle(x, a, r, c1, e){ x.beginPath(); for (var i = 0; i <= 44; i++){ var z = i / 44 * TAU, p = I3(a, -r * Math.cos(z), zc + r * Math.sin(z)); x[i ? "lineTo" : "moveTo"](p[0], p[1]); } if (c1){ x.strokeStyle = c1; x.lineWidth = e; x.stroke(); } }
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d" + SS.toFixed(1) + Y.S.toFixed(2) + Y.CY.toFixed(1), function(x){ Y.socle(x, -1.2, 1.28, -0.62, 0.70, {sol: "parquet", ep: 0.14}); Y.poly(x, [[-0.28, 0.10, 0.001], [1.20, 0.10, 0.001], [1.20, 0.16, 0.001], [-0.28, 0.16, 0.001]], "rgba(60,40,20,.20)"); Y.boite(x, -0.30, -0.07, 0, 1.48, 0.14, 0.05, dk ? "#6b7c96" : "#aeb8c5"); for (var i = 0; i < 14; i++) Y.poly(x, [[-0.2 + i * 0.1, 0.0705, 0.012], [-0.19 + i * 0.1, 0.0705, 0.012], [-0.19 + i * 0.1, 0.0705, i % 5 ? 0.030 : 0.044], [-0.2 + i * 0.1, 0.0705, i % 5 ? 0.030 : 0.044]], "#39424f"); }, orb);
        var bois = dk ? "#7d5a35" : "#c58b4e", LB = -0.62, lb = 0.52, LA = [LB + 0.34, lb], pr = [];
        function poteau(b){ return [AC, b, function(x){ Y.ombre(x, AC, b, 0.09, 0.22); Y.boite(x, AC - 0.11, b - 0.07, 0, 0.22, 0.14, 0.05, bois); Y.boite(x, AC - 0.035, b - 0.035, 0.05, 0.07, 0.07, 1.13, bois); }]; }
        Y.trie(ctx, [poteau(-0.52), [AC, 0, function(x){
            var e = Y.S * 0.034, nb = 10, i, p, q; Y.disque(x, ac + 0.1, 0.06, 0.001, 0.30, "#3b2a17", 0.14);
            /* fils de suspension, puis spires du fond vers l'avant ; la lettre du pôle est peinte dans l'ouverture */
            [-RB - 0.02, RB + 0.02].forEach(function(b){ p = I3(AC, b, 1.18); q = I3(ac, b, zc); D.line(x, [p, q], dk ? "#c3d2e8" : "#5f6b7a", 1.6); });
            /* position de repos en pointillé : derrière la bobine si elle avance, devant si elle recule */
            function repos(){ if (Math.abs(de) < 0.015) return; x.save(); x.globalAlpha *= D.clamp((Math.abs(de) - 0.015) * 14, 0, 1); x.setLineDash([6, 5]); var j, z, u; x.beginPath(); for (j = 0; j <= 44; j++){ z = j / 44 * TAU; u = I3(AC + 0.126, -RB * Math.cos(z), C0 + RB * Math.sin(z)); x[j ? "lineTo" : "moveTo"](u[0], u[1]); } x.strokeStyle = dk ? "#dbe7f7" : "#24384f"; x.lineWidth = 2; x.stroke(); x.restore(); }
            if (de > 0) repos();
            for (i = 0; i < nb; i++){ var aa = ac - 0.14 + i * 0.028; cercle(x, aa, RB, "#7a4210", e * 1.9); cercle(x, aa, RB, i % 2 ? "#e39a4c" : "#cf8034", e * 1.15); }
            if (sens){ var al = D.clamp(Math.abs(i0) * 2.4, 0, 1), co = sens > 0 ? "#d23b2d" : "#2a62b5"; x.save(); x.globalAlpha = 0.85 * al; cercle(x, ac + 0.125, RB * 0.93); x.fillStyle = co; x.fill(); x.globalAlpha = al; Y.plan(x, [ac + 0.126, 0.5, zc + 0.5], [0, -1, 0], [0, 0, -1], function(z){ z.font = "900 0.46px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillStyle = "#ffffff"; z.scale(1, 1); z.fillText(sens > 0 ? "N" : "S", 0.40, 0.44); }); x.restore(); }
            cercle(x, ac + 0.126, RB, "#7a4210", e * 2.2); cercle(x, ac + 0.126, RB, "#f2b063", e * 1.5);
            /* grains de courant : sens inverse des aiguilles d'une montre vu de l'aimant si la face est Nord */
            var ph = flux(tau) * 1.4 * (fer.value ? 1 : 0); for (i = 0; i < 12; i++){ var z = (i / 12 + ph) * TAU, u = I3(ac + 0.135, -RB * Math.cos(z), zc + RB * Math.sin(z)); D.disc(x, u[0], u[1], Y.S * 0.030, sens ? "#fff27a" : "#d8a860"); }
            if (sens) [0.16, 0.50].forEach(function(o){ var P = [], j, z1; for (j = 0; j <= 12; j++){ z1 = o * TAU + sens * (j / 12 - 0.5) * 1.0; P.push(I3(ac + 0.13, -(RB + 0.10) * Math.cos(z1), zc + (RB + 0.10) * Math.sin(z1))); } var co = dk ? "#ffe27a" : "#b85c00"; D.line(x, P.slice(0, 11), co, 3.4); D.arrow(x, P[9][0], P[9][1], P[12][0], P[12][1], co, 3.4, 13); }); if (de < 0) repos(); }],
          poteau(0.52), [AC + 0.001, 0.53, function(x){ Y.boite(x, AC - 0.035, -0.60, 1.18, 0.07, 1.20, 0.06, bois); }],
          [am + 0.36, 0, function(x){ var nn = nord ? "#cf3a2c" : "#2a62b5", ss = nord ? "#2a62b5" : "#cf3a2c"; if (dk){ nn = D.shade(nn, -0.1); ss = D.shade(ss, -0.1); }
            Y.boite(x, am + 0.12, -0.11, 0.05, 0.48, 0.22, 0.10, bois); Y.boite(x, am + 0.28, -0.06, 0.15, 0.16, 0.12, C0 - 0.28, D.shade(bois, 0.05)); Y.boite(x, am, -0.13, C0 - 0.13, 0.36, 0.26, 0.26, nn); Y.boite(x, am + 0.36, -0.13, C0 - 0.13, 0.36, 0.26, 0.26, ss);
            [[am, nord ? "N" : "S"], [am + 0.36, nord ? "S" : "N"]].forEach(function(q){ Y.plan(x, [q[0], 0.1305, C0 + 0.13], [0.36, 0, 0], [0, 0, -0.36], function(z){ z.font = "900 0.60px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillStyle = "#ffffff"; z.fillText(q[1], 0.5, 0.39); }); }); }],
          [LA[0], LA[1], function(x){ var p = I3(LA[0], LA[1], 0.07), r = Y.S * 0.15; Y.ombre(x, LA[0], LA[1], 0.14, 0.22); var w0 = I3(ac - 0.12, 0.04, zc - RB), w1 = I3(ac + 0.12, -0.04, zc - RB); x.strokeStyle = dk ? "#c3d2e8" : "#39424f"; x.lineWidth = 2; x.lineCap = "round"; [[w0, -0.07], [w1, 0.07]].forEach(function(w){ x.beginPath(); x.moveTo(w[0][0], w[0][1]); x.bezierCurveTo(w[0][0], w[0][1] + Y.S * 0.30, p[0] + w[1] * Y.S * 2, p[1] - Y.S * 0.10, p[0] + w[1] * Y.S, p[1]); if (fer.value || w[1] > 0) x.stroke(); else { x.setLineDash([3, 7]); x.stroke(); x.setLineDash([]); } });
            Y.cyl(x, LA[0], LA[1], 0, 0.12, 0.07, dk ? "#22324c" : "#39424f"); lampe(x, p[0], p[1] - r * 1.45, r, Math.pow(D.clamp(Math.abs(i0), 0, 1), 0.9), dk); }]]);
        /* force de l'aimant sur la bobine : posée en haut de la bobine, à l'échelle de l'effort */
        if (Math.abs(fo) > 0.08){ ctx.save(); ctx.globalAlpha *= D.clamp((Math.abs(fo) - 0.08) * 9, 0, 1); var L = D.clamp(Math.abs(fo) * 1.1, 0.16, 0.55) * (fo > 0 ? -1 : 1), m = ac + (fo > 0 ? -0.10 : 0.10), zf = zc + RB + (fo > 0 ? 0.06 : 0.17); Y.fleche(ctx, [m, 0, zf], [m + L, 0, zf], 6.5, dk ? "#5fd39a" : "#0f7a5c"); var fp = I3(m + L, 0, zf); D.T(ctx, "force", fo > 0 ? Math.max(32, fp[0] - 4) : fp[0] + 10, fo > 0 ? fp[1] + 21 : fp[1] - 6, {s: 15, w: 800, c: dk ? "#5fd39a" : "#0b6a4f", halo: dk ? "#16243a" : "#dbeaf9", a: fo > 0 ? "center" : "left"}); ctx.restore(); }
      });
      var a0 = I3(am, 0.13, C0 - 0.13), a1 = I3(am + 0.72, 0.13, C0 - 0.13), a2 = I3(am, -0.13, C0 + 0.13), a3 = I3(am + 0.72, -0.13, C0 + 0.13); G.m = [Math.min(a0[0], a1[0], a2[0]), Math.min(a0[1], a1[1], a2[1], a3[1]), Math.max(a1[0], a3[0]), Math.max(a0[1], a1[1])];
      if (!on && !sens && cible == null){ var q = I3(am + 0.72, 0, C0); D.raw(ctx, function(){ D.appel(ctx, q[0], q[1], 13, "#c8372d", T0); }); }
      if (!SFA.studio) orb.conseil(ctx, 92, 386, T0); if (on && arret) D.T(ctx, "arrêt sur image", W - 14, 96, {s: 13.5, w: 800, c: "#2c5d96", a: "right"});
      /* ---- carte : flux et courant qui défilent ---- */
      var y0 = 406, WN = 6, L0 = 24, R0 = W - 40, X = function(x){ return R0 - (tau - x) / WN * (R0 - L0); }, b1 = {T: y0 + 32, B: y0 + 82}, b2 = {T: y0 + 112, B: y0 + 184}, OR = "#c96a00", BL = "#1a5fa8"; Q.carte(ctx, 12, y0, W - 24, H - y0 - 12);
      var z1 = nord ? b1.B : b1.T, z2 = (b2.T + b2.B) / 2, gr = dk ? "rgba(130,160,210,.18)" : "rgba(19,35,58,.09)"; D.raw(ctx, function(){ for (var s = Math.ceil(tau - WN); s <= tau; s++) D.line(ctx, [[X(s), b1.T], [X(s), b2.B]], gr, 1); D.line(ctx, [[L0, z1], [R0, z1]], dk ? "#8a97aa" : "#5f6b7a", 1.3); D.line(ctx, [[L0, z2], [R0, z2]], dk ? "#8a97aa" : "#5f6b7a", 1.3); });
      var mx = 0; if (on) YI = 1.2; else { for (var s1 = 0; s1 < 60; s1++) mx = Math.max(mx, Math.abs(cour(tau - s1 * 0.1))); YI += (Math.max(1.2, mx * 1.12) - YI) * 0.12; } function trace(fn, yy, col){ var P = [], i, n = 170; for (i = 0; i <= n; i++){ var x = tau - WN + WN * i / n; P.push([X(x), yy(fn(x))]); } D.line(ctx, P, col, 3); D.dot(ctx, P[n][0], P[n][1], col, 6); }
      trace(flux, function(v){ return z1 - v / 0.55 * (b1.B - b1.T); }, BL); trace(cour, function(v){ return z2 - D.clamp(v / YI, -1, 1) * (b2.B - b2.T) / 2; }, OR);
      D.T(ctx, "flux dans la bobine", L0, y0 + 17, {s: 14, w: 800, c: BL, a: "left"}); D.T(ctx, "courant", L0, y0 + 101, {s: 14, w: 800, c: OR, a: "left"}); D.T(ctx, "1 carreau = 1 s", W - 24, y0 + 17, {s: 13, w: 700, c: D.MUT, a: "right"});
      D.T(ctx, "↑ face Nord", L0 + 70, y0 + 101, {s: 13.5, w: 800, c: ro0, a: "left"}); D.T(ctx, "↓ face Sud", L0 + 164, y0 + 101, {s: 13.5, w: 800, c: bl, a: "left"});
      V.end();
      ro.set(0, sens === 0 ? "aucune" : sens > 0 ? "Nord" : "Sud"); ro.set(1, sens === 0 ? "aucun" : sens > 0 ? "↺ sens antihoraire" : "↻ sens horaire"); ro.set(2, ap === 0 ? "aucune" : ap > 0 ? "répulsion (freine l'approche)" : "attraction (freine l'éloignement)");
      nt(!fer.value ? "Circuit ouvert : l'aimant crée encore une tension aux bornes de la bobine, mais sans courant il n'y a ni pôle induit ni force." : "Dans tous les cas la bobine lutte contre le changement de flux. Courbes calculées avec un modèle simple d'aimant : leur allure est juste, sans unité.", !fer.value ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { var n = Math.max(1, Math.ceil(dt / 0.02)), i; for (i = 0; i < n; i++){ tau += dt / n; if (mv){ g = D.lerp(mv.a, mv.b, D.ease((tau - mv.t) / mv.d)); if (tau > mv.t + mv.d) mv = null; } else if (cible != null){ var s = 2.0 * dt / n; g += D.clamp((cible - g) * Math.min(1, 14 * dt / n), -s, s); } hist.push([tau, g]); } while (hist.length > 700) hist.shift(); }
      render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c03-lenz> */

/* <v8 p6-c03-aimant-tube> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : deux tubes ouverts en coupe, deux aimants lâchés ensemble ; les courants induits freinent celui du cuivre */
var Q = D.Q, H = 620, BL = "#1a5fa8", ORG = "#d9650f", CP = "#3b78b5";
SFA.sim({
  id: "p6-c03-aimant-tube", ch: "c03", tag: "Niche · Foucault",
  titre: "Un aimant dans un tube de cuivre : la chute ralentie",
  resume: "Deux aimants lâchés ensemble : dans le plastique, 0,35 s ; dans le cuivre, 6,1 s. Des courants induits freinent la chute.",
  but: "Deux aimants identiques tombent : l'un dans le tube que tu choisis, l'autre dans un tube en plastique, comme en chute libre. Change le matériau, l'épaisseur du tube, la hauteur et la masse de l'aimant. Attrape l'aimant de gauche pour le relâcher d'où tu veux. Les anneaux bleus montrent les courants induits (courants de Foucault).",
  aRetenir: "Dans le tube conducteur, l'aimant en mouvement fait varier le flux : des courants induits (courants de Foucault) apparaissent et, selon Lenz, s'opposent au mouvement. La force de freinage augmente avec la vitesse jusqu'à compenser le poids : l'aimant atteint une vitesse limite constante. L'énergie potentielle perdue se transforme en chaleur dans le tube.",
  piege: "Un tube en plastique ne freine pas : il isole, aucun courant ne circule. Le freinage n'est pas dû au magnétisme du tube (le cuivre n'est pas attiré par un aimant) mais à l'induction. Modèle simplifié : force de freinage proportionnelle à la vitesse, k ∝ conductivité × épaisseur (ordre de grandeur) ; les tubes sont dessinés en coupe, mais ils sont entiers.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28.4, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), g = 9.81;
    var mat = k.select("Matériau du tube", [["cu", "Cuivre"], ["al", "Aluminium"], ["lt", "Laiton"], ["pl", "Plastique (isolant)"]], "cu", chg), ep = k.slider("Épaisseur du tube", 1, 5, 0.5, 2, "mm", chg), ms = k.slider("Masse de l'aimant", 5, 50, 5, 10, "g", chg), hh = k.slider("Hauteur de chute", 0.3, 1, 0.1, 0.6, "m", chg);
    k.button("Rejouer la chute", chg, true);
    var demo = D.demo(k, function(){ ep.set(2); ms.set(10); hh.set(0.6); orb.remet(); drive(0); }), ro = k.readouts(["Vitesse limite", "Durée dans le tube", "Durée en chute libre", "Énergie transformée en chaleur"]), nt = D.note(k);
    var MT = {cu: {n: "cuivre", s: 1, c: "#d07f45", t: "#a8501a"}, al: {n: "aluminium", s: 0.63, c: "#b4bfcc", t: "#56677d"}, lt: {n: "laiton", s: 0.25, c: "#d9b545", t: "#8a6a08"}, pl: {n: "plastique", s: 0, c: "#a9cdec", t: CP}}, lib = {t: -0.5, x0: 0, hold: 0}, st = {t: 0, m: "cu", al: 1};
    function chg(){ demo.stop(); drag = false; lib = {t: -0.5, x0: 0, hold: 0}; }
    /* modèle : m·dv/dt = m·g − k·v, avec k = 0,5 × conductivité relative × épaisseur (mm), en kg/s */
    function modele(mt, h){ var m = ms.value / 1000, kk = 0.5 * MT[mt].s * ep.value, fr = kk === 0, vt = fr ? Infinity : m * g / kk, ta = fr ? Infinity : m / kk, M = {m: m, vt: vt, fr: fr, x: function(t){ return t <= 0 ? 0 : fr ? 0.5 * g * t * t : vt * t - vt * ta * (1 - Math.exp(-t / ta)); }, v: function(t){ return t <= 0 ? 0 : fr ? g * t : vt * (1 - Math.exp(-t / ta)); }}, lo = 0, hi = 400, i, z; M.duree = function(h){ lo = 0; hi = 400; for (i = 0; i < 60; i++){ z = (lo + hi) / 2; if (M.x(z) < h) lo = z; else hi = z; } return lo; }; M.T = M.duree(h); M.Q = m * g * h - 0.5 * m * Math.pow(M.v(M.T), 2); return M; }
    /* ---- démo, en vitesse réelle : [départ, matériau] ---- */
    var CH = [[0.6, "cu"], [10.4, "cu"], [18, "lt"], [23.4, "cu"]];
    function drive(t){ var i, q = CH[0]; for (i = 0; i < CH.length; i++) if (t >= CH[i][0] - 0.5) q = CH[i]; var n = CH[CH.indexOf(q) + 1], f = n ? n[0] - 0.75 : TF - 0.25; st = {t: t - q[0], m: t > 17.3 && t < 22.9 ? "lt" : "cu", al: Math.min(q === CH[0] ? 1 : D.u(t, q[0] - 0.5, q[0] - 0.25), 1 - D.u(t, f, f + 0.22)), u: t < 20 ? D.u(t, 17.2, 17.5) : D.u(t, 22.8, 23.1)}; if (n && t > n[0] - 0.5) st.t = 0; if (mat.value !== st.m) mat.set(st.m); }
    var TI = [[0, "Pourquoi tombe-t-il au ralenti ?", null],
      [3.3, [["Le tube de "], ["cuivre", "#a8501a"], [" le freine"]], ["dans le plastique, le même aimant est déjà arrivé", "dans le plastique, il est déjà arrivé"]],
      [6.9, [["6,1 s", "#a8501a"], [" au lieu de "], ["0,35 s", CP]], ["même aimant, même hauteur : 60 cm"]],
      [10.2, [["Il fait naître "], ["des courants", BL]], ["le champ change dans le cuivre : des courants y tournent", "des courants tournent dans le cuivre"]],
      [13.4, [["Vitesse constante : "], ["9,8 cm/s", "#a8501a"]], ["la force de freinage F équilibre le poids P", "le freinage F équilibre le poids P"]],
      [17.2, [["Laiton : "], ["freinage plus faible", "#8a6a08"]], ["il conduit quatre fois moins bien que le cuivre", "il conduit 4 fois moins bien"]],
      [22.6, [["Ses propres courants "], ["le freinent", BL]], ["sans contact, et sans que le cuivre soit magnétique", "sans contact, le cuivre n'est pas magnétique"]]];
    c.pointer(function(type, q){ var p = V.pt(q), m = G.m, on = m && Math.abs(p.x - m[0]) < 34 && Math.abs(p.y - m[1]) < 34; if (orb.geste(type, p, on || p.y > 412)) return; if (type === "move"){ c.cv.style.cursor = on || p.y < 412 ? "grab" : "default"; return; }
      if (type === "down" && on){ chg(); drag = true; } if (drag && (type === "down" || type === "drag")){ var z = (G.y0 - p.y) / G.vz; lib.x0 = D.clamp((G.ch - z) / (G.ch - G.cb), 0, 0.95) * hh.value; lib.t = 0; lib.hold = 0; } if (type === "up") drag = false; });
    function dx(s){ return D.fx(s, s < 9.995 ? 2 : 1); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), mk = on ? st.m : mat.value, mt = MT[mk], Hc = on ? 0.6 : +hh.value, M = modele(mk, Hc), F = modele("pl", Hc), x0 = on ? 0 : lib.x0, Dm = M.duree(Hc - x0), tc = Math.max(0, on ? st.t : lib.t), al = on ? st.al : lib.hold > 1.7 ? 1 - D.u(lib.hold, 1.7, 2) : 1, cache = on && t < 3.3;
      var x1 = Math.min(Hc, x0 + M.x(tc)), xf = Math.min(Hc, F.x(tc)), fini = tc >= Dm, v1 = fini || tc <= 0 ? 0 : M.v(tc);
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], t > 19.6 && t < 22.6 ? ["1,6 s : il conduit quatre fois moins bien que le cuivre", "1,6 s au lieu de 6,1 s"] : h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, M.fr ? "Plastique : aucun freinage" : [[mt.n[0].toUpperCase() + mt.n.slice(1) + " : ", mt.t], [dx(M.T) + " s"], [" pour tomber"]], M.fr ? ["il isole : pas de courant, l'aimant tombe en " + D.fx(M.T, 2) + " s", "pas de courant : " + D.fx(M.T, 2) + " s"] : M.v(M.T) < 0.95 * M.vt ? ["il touche le fond avant d'atteindre sa vitesse limite", "vitesse limite pas atteinte"] : ["vitesse limite de " + D.fx(M.vt * 100, 1) + " cm/s ; en chute libre : " + D.fx(F.T, 2) + " s", "chute libre : " + D.fx(F.T, 2) + " s"]);
      /* maquette */
      var hT = 1.25 + (Hc - 0.3), SS = Math.min(W / 2.95, 322 / (hT + 1.42)), e = 0.022 + 0.017 * ep.value, r1 = 0.235, c0 = 0.07, Y = Q.cadre(SS, W * 0.5, 407 - 0.90 * SS, dk, orb, [[-1.1, -0.5, -0.14], [1.1, -0.5, -0.14], [1.1, 0.5, -0.14], [-1.1, 0.5, -0.14], [-0.75, -0.2, hT + 0.1], [0.75, 0.2, hT + 0.1]], W, 82, 410), I3 = Y.I, hm = 0.36, rm = 0.135, ch = c0 + hT - hm / 2 - 0.04, cb = c0 + hm / 2 + 0.02, A1 = -0.52, A2 = 0.52, zc = function(x){ return D.lerp(ch, cb, x / Hc); }; G.ch = ch; G.cb = cb; G.vz = Y.vz; G.y0 = I3(A1, 0, 0)[1]; G.m = I3(A1, 0, zc(x1));
      var OU = 1.02, N = 44, ang = []; for (var i = 0; i <= N; i++) ang.push(Math.PI / 4 + OU + (2 * Math.PI - 2 * OU) * i / N);
      function pan(a, b, r, t0, t1, z0, z1, col, o){ Y.poly(ctx, [[a + r * Math.cos(t0), b + r * Math.sin(t0), z0], [a + r * Math.cos(t1), b + r * Math.sin(t1), z0], [a + r * Math.cos(t1), b + r * Math.sin(t1), z1], [a + r * Math.cos(t0), b + r * Math.sin(t0), z1]], col, o); }
      /* lumière venant de la gauche de l'écran */
      function ton(tm, s){ var q0 = I3(0, 0, 0), q = I3(Math.cos(tm), Math.sin(tm), 0), u = s * (q[0] - q0[0]) / Y.rx; return 0.30 * Math.pow(Math.max(0, 1 - Math.abs(u + 0.42) / 0.75), 1.6) - 0.06 - 0.28 * Math.max(0, u); }
      function tube(a, b, col, ver, dedans){ var j, tm, r0 = r1 - (ver ? 0.035 : e), o = ver ? 0.34 : null; for (j = 0; j < N; j++){ tm = (ang[j] + ang[j + 1]) / 2; if (Y.prof(Math.cos(tm), Math.sin(tm)) < 0.05) pan(a, b, r0, ang[j], ang[j + 1], c0, c0 + hT, D.shade(col, ton(tm, -1) - (ver ? 0 : 0.20)), o); }
        dedans(); [0, N].forEach(function(q){ var t = ang[q]; Y.poly(ctx, [[a + r0 * Math.cos(t), b + r0 * Math.sin(t), c0], [a + r1 * Math.cos(t), b + r1 * Math.sin(t), c0], [a + r1 * Math.cos(t), b + r1 * Math.sin(t), c0 + hT], [a + r0 * Math.cos(t), b + r0 * Math.sin(t), c0 + hT]], D.shade(col, q ? 0.42 : 0.26), ver ? 0.7 : null); });
        for (j = 0; j < N; j++){ tm = (ang[j] + ang[j + 1]) / 2; if (Y.prof(Math.cos(tm), Math.sin(tm)) >= 0.05) pan(a, b, r1, ang[j], ang[j + 1], c0, c0 + hT, D.shade(col, ton(tm, 1)), o); }
        for (j = 0; j < N; j++) Y.poly(ctx, [[a + r0 * Math.cos(ang[j]), b + r0 * Math.sin(ang[j]), c0 + hT], [a + r1 * Math.cos(ang[j]), b + r1 * Math.sin(ang[j]), c0 + hT], [a + r1 * Math.cos(ang[j + 1]), b + r1 * Math.sin(ang[j + 1]), c0 + hT], [a + r0 * Math.cos(ang[j + 1]), b + r0 * Math.sin(ang[j + 1]), c0 + hT]], D.shade(col, 0.5), ver ? 0.7 : null); }
      function aimant(a, b, z){ ctx.save(); ctx.globalAlpha *= al; Y.cyl(ctx, a, b, z - hm / 2, rm, hm / 2, "#d23b2c"); Y.cyl(ctx, a, b, z, rm, hm / 2, "#2f6fc0"); var s = Math.max(12.5, Y.S * 0.135); [["N", -hm / 4], ["S", hm / 4]].forEach(function(q){ var p = I3(a, b, z + q[1]); D.T(ctx, q[0], p[0], p[1] + rm * Y.ry * 0.9, {s: s, w: 900, c: "#ffffff"}); }); ctx.restore(); }
      /* anneaux de courant : sens opposés au-dessus et au-dessous de l'aimant */
      function anneau(a, b, z, sn, f, av){ if (z < c0 + 0.04 || z > c0 + hT - 0.03 || f < 0.03) return; var r = r1 - e * 0.5, j, P = [], n = 40; for (j = 0; j <= n; j++){ var w = j / n * 6.28319, pr = Y.prof(Math.cos(w), Math.sin(w)) >= 0; if (pr === av && (!av || Math.abs(((w - Math.PI / 4 + 9.42478) % 6.28319) - 3.14159) < OU - 0.06)) P.push([w, I3(a + r * Math.cos(w), b + r * Math.sin(w), z)]); else P.push(null); }
        ctx.save(); ctx.globalAlpha *= al * f * (av ? 0.95 : 0.9); var S0 = []; P.forEach(function(q){ if (q) S0.push(q[1]); else if (S0.length){ if (S0.length > 1) tr(S0); S0 = []; } }); if (S0.length > 1) tr(S0); function tr(L){ D.line(ctx, L, "rgba(255,255,255,.85)", mob ? 5.5 : 6.5); D.line(ctx, L, "#1f7be0", mob ? 3 : 3.6); }
        for (j = 0; j < 4; j++){ var w1 = (sn * T0 * 2.6 + j * 1.5708) % 6.28319; if ((Y.prof(Math.cos(w1), Math.sin(w1)) >= 0) !== av || av && Math.abs(((w1 - Math.PI / 4 + 15.708) % 6.28319) - 3.14159) > OU - 0.3) continue; var A = I3(a + r * Math.cos(w1 - sn * 0.28), b + r * Math.sin(w1 - sn * 0.28), z), B = I3(a + r * Math.cos(w1 + sn * 0.1), b + r * Math.sin(w1 + sn * 0.1), z), an = Math.atan2(B[1] - A[1], B[0] - A[0]), hh = mob ? 9 : 11; ctx.fillStyle = "#ffffff"; fl(B, an, hh + 4); ctx.fillStyle = "#0f5fc0"; fl(B, an, hh); } ctx.restore(); }
      function fl(B, an, q){ ctx.beginPath(); ctx.moveTo(B[0] + Math.cos(an) * q * 0.55, B[1] + Math.sin(an) * q * 0.55); ctx.lineTo(B[0] - Math.cos(an - 0.62) * q * 0.75, B[1] - Math.sin(an - 0.62) * q * 0.75); ctx.lineTo(B[0] - Math.cos(an + 0.62) * q * 0.75, B[1] - Math.sin(an + 0.62) * q * 0.75); ctx.closePath(); ctx.fill(); }
      var z1 = zc(x1), f1 = M.fr ? 0 : D.clamp(v1 / Math.max(0.02, M.vt), 0, 1), col1 = on && st.u > 0 && st.u < 1 ? D.mix(t < 20 ? MT.cu.c : MT.lt.c, t < 20 ? MT.lt.c : MT.cu.c, st.u) : mt.c;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d" + Y.S.toFixed(2) + Y.CX.toFixed(1) + Y.CY.toFixed(1) + hT, function(x){ Y.socle(x, -1.05, 1.05, -0.45, 0.45, {sol: "parquet", ep: 0.14}); [A1, A2].forEach(function(a){ Y.ombre(x, a + 0.03, 0.03, 0.34, 0.24); Y.cyl(x, a, 0, 0, 0.32, 0.05, dk ? "#3a4d6c" : "#6a7a90"); Y.cyl(x, a, 0, 0.05, r1 - 0.03, 0.02, dk ? "#26364f" : "#3d4b60"); });
          /* règle verticale, derrière, entre les deux tubes */
          Y.boite(x, -0.07, -0.37, 0, 0.14, 0.03, c0 + hT, dk ? ["#e8d8a8", "#cdbb86", "#a99a6c"] : ["#fff6d8", "#fdefc4", "#dccb98"]); var i, n = Math.round(Hc * 10); for (i = 0; i <= n; i++){ var z = D.lerp(ch, cb, i / n); Y.poly(x, [[-0.07, -0.339, z - 0.006], [i % 2 ? -0.02 : 0.01, -0.339, z - 0.006], [i % 2 ? -0.02 : 0.01, -0.339, z + 0.006], [-0.07, -0.339, z + 0.006]], "#4a4230"); } });
        Y.trie(ctx, [[A1, 0, function(){ tube(A1, 0, col1, mk === "pl", function(){ anneau(A1, 0, z1 + 0.30, 1, f1, false); anneau(A1, 0, z1 - 0.30, -1, f1, false); aimant(A1, 0, z1); anneau(A1, 0, z1 + 0.30, 1, f1, true); anneau(A1, 0, z1 - 0.30, -1, f1, true); }); }], [A2, 0, function(){ tube(A2, 0, MT.pl.c, true, function(){ aimant(A2, 0, zc(xf)); }); }]]);
        /* poids et freinage */
        var vf = on ? Math.min(D.u(t, 13.4, 13.8), 1 - D.u(t, 16.3, 16.5)) : !fini && tc > 0 && !M.fr ? 1 : 0; if (vf > 0.01){ var pm = I3(A1, 0, z1), lp = Y.S * 0.32, fx = pm[0] + (mob ? 2 : 2), kF = D.clamp(v1 / M.vt, 0, 1), hv = Y.S * 0.19, hw = Y.S * 0.33, fle = function(y0, y1, cc){ ctx.save(); ctx.strokeStyle = ctx.fillStyle = "#ffffff"; ctx.lineCap = "round"; D.arrow(ctx, fx, y0, fx, y1 + (y1 > y0 ? 3 : -3), "#ffffff", 9, 19); D.arrow(ctx, fx, y0, fx, y1, cc, 5, 14); ctx.restore(); }; ctx.save(); ctx.globalAlpha *= vf * al; fle(pm[1] + hw, pm[1] + hw + lp, "#22324a"); if (kF > 0.1) fle(pm[1] - hv, pm[1] - hv - lp * kF, ORG); D.T(ctx, "P", fx + 16, pm[1] + hw + lp - 4, {s: 17, w: 900, c: "#22324a", halo: "#ffffff"}); if (kF > 0.1) D.T(ctx, "F", fx + 16, pm[1] - hv - lp * kF + 6, {s: 17, w: 900, c: ORG, halo: "#ffffff"}); ctx.restore(); } });
      if (!on && !drag && (tc <= 0 || fini)) D.appel(ctx, G.m[0], G.m[1], 20, BL, T0);
      /* étiquettes : matériau et chronomètre */
      var p1 = I3(A1, 0, c0 + hT * 0.86), p2 = I3(A2, 0, c0 + hT * 0.80), rx = r1 * Y.rx, s1 = mob ? 13.5 : 15.5, s2 = mob ? 17 : 21, xa = p1[0] - rx, xb = p2[0] + rx; Q.tag(ctx, mob ? xa - 42 : xa - 62, p1[1], [[mob && mk === "al" ? "alu" : mt.n, mt.t, s1], [D.fx(x0 > 0 && !on ? Math.min(tc, Dm) : Math.min(tc, M.T), 2) + " s", 0, s2]], xa + 3, p1[1], W); Q.tag(ctx, mob ? xb + 42 : xb + 62, p2[1], [["plastique", CP, s1], [D.fx(Math.min(tc, F.T), 2) + " s", 0, s2]], xb - 3, p2[1], W);
      var g0 = I3(0, -0.36, c0 + hT); D.T(ctx, D.nz(Hc * 100, 0) + " cm", g0[0] + 4, g0[1] - 11, {s: 13.5, w: 800, c: "#10305c"}); if (!SFA.studio) orb.conseil(ctx, 96, 402, T0);
      /* carte : hauteur des deux aimants au cours du temps */
      var x2 = 14, y0 = 420, w0 = W - 28; Q.carte(ctx, x2, y0, w0, H - y0 - 12); var tM = on ? 7 : Math.max(F.T * 1.25, M.T * 1.06), pas = D.nice(tM / 6), gx = [], i; for (i = 0; i * pas <= tM * 1.001; i++) gx.push([i * pas, D.nz(i * pas, 2)]); var hM = Hc * 100, gy = [[0, "0"], [hM / 2, D.nz(hM / 2, 0)], [hM, D.nz(hM, 0)]], A = D.plot(ctx, {L: x2 + 44, R: x2 + w0 - 24, T: y0 + 42, B: H - 52, x0: 0, x1: tM, y0: 0, y1: hM * 1.04, xt: gx, yt: gy});
      D.T(ctx, "hauteur de l'aimant (cm)", x2 + 16, y0 + 20, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "durée (s)", A.R, A.B + 26, {s: 13.5, w: 700, c: D.MUT, a: "right"});
      function courbe(m, tf, x0, cc, w, dash){ var P = [], n = 60, j, z; for (j = 0; j <= n; j++){ z = tf * j / n; P.push([A.X(z), A.Y((Hc - Math.min(Hc, x0 + m.x(z))) * 100)]); } D.line(ctx, P, cc, w, dash); return P[n]; }
      if (on && t > 17.3 && t < 22.6){ var R = modele("cu", Hc); courbe(R, R.T, 0, D.rgba(MT.cu.t, 0.75), 2, [5, 4]); D.T(ctx, "cuivre", A.X(4.4), A.Y(20) + -8, {s: 14, w: 800, c: MT.cu.t, a: "left", halo: true}); }
      ctx.save(); ctx.globalAlpha *= al; if (tc > 0){ var k2 = courbe(F, Math.min(tc, F.T), 0, CP, 3), k1 = courbe(M, Math.min(tc, Dm), x0, mt.t, 3.2); D.dot(ctx, k2[0], k2[1], CP, 5.5); D.dot(ctx, k1[0], k1[1], mt.t, 6); if (tc > F.T && !M.fr && M.T > 6 * F.T && x0 < 0.2 * Hc) D.T(ctx, "plastique", A.X(F.T) + 10, A.B - 12, {s: 14, w: 800, c: CP, a: "left", halo: true}); if (!M.fr && tc > M.T * 0.55 && M.T > 3 * F.T){ var wq = D.tw(ctx, mt.n, 14, 800), px = Math.min(k1[0] + 12, A.R - wq); D.T(ctx, mt.n, px, Math.max(A.T + 8, k1[1] - 16), {s: 14, w: 800, c: mt.t, a: "left", halo: true}); } } ctx.restore();
      V.end();
      ro.set(0, cache ? "?" : M.fr ? "pas de limite" : D.fx(M.vt * 100, 1) + " cm/s"); ro.set(1, on && t < 6.72 ? "?" : dx(M.T) + " s"); ro.set(2, cache ? "?" : D.fx(F.T, 2) + " s"); ro.set(3, cache ? "?" : M.fr ? "0 mJ" : D.fx(M.Q * 1000, 1) + " mJ sur " + D.fx(M.m * g * Hc * 1000, 1) + " mJ");
      var fs = film(M); nt(cache ? "Deux aimants identiques, lâchés en même temps dans deux tubes de 60 cm. À droite, du plastique. Film en vitesse réelle." : M.fr ? "Le plastique est un isolant : le flux change, mais aucun courant ne peut circuler. Pas de freinage." : "Poids : P = m·g = " + D.fx(M.m * g * 1000, 0) + " mN. Quand F = P, la vitesse reste à " + D.fx(M.vt * 100, 1) + " cm/s. " + (on || Math.abs(fs - 1) < 0.05 ? "Film en vitesse réelle." : fs > 1 ? "Film accéléré " + D.nz(fs, 1) + " fois." : "Film ralenti " + D.nz(1 / fs, 1) + " fois."), M.fr && !cache ? "warn" : ""); }
    function film(M){ return M.T > 8 ? M.T / 8 : M.T < 1.2 ? M.T / 1.2 : 1; }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag){ var M = modele(mat.value, +hh.value), d = Math.max(M.duree(hh.value - lib.x0), 0); if (lib.t >= d && lib.t >= Math.sqrt(2 * hh.value / g)){ lib.hold += dt; if (lib.hold > 2) lib = {t: -0.5, x0: 0, hold: 0}; } else lib.t += lib.t < 0 ? dt : dt * film(M); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c03-aimant-tube> */

