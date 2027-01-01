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
/* Chapitre 4 · Courant alternatif, transformateur et réseau */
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
/* <v8 p6-c04-oscilloscope> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : un vrai oscilloscope en grand, ses deux boutons qu'on tourne, et la source branchée dessous */
var H = 620;
SFA.sim({
  id: "p6-c04-oscilloscope", ch: "c04", tag: "Classique",
  titre: "L'oscilloscope : lire une tension alternative",
  resume: "Compte les carreaux : en hauteur tu lis les volts, en largeur tu lis la durée d'un cycle.",
  but: "Compte les carreaux. En hauteur : du milieu au sommet, multiplie par les volts par carreau. En largeur : un cycle complet, multiplie par les millisecondes par carreau. Tourne les deux boutons de l'appareil (glisse ou clique dessus), tire le sommet de la courbe pour changer la tension, ou branche la prise du secteur.",
  aRetenir: "On lit la période T sur l'axe horizontal (nombre de divisions × base de temps), puis f = 1/T ; on lit l'amplitude U_max sur l'axe vertical (divisions × sensibilité). La valeur efficace est U_eff = U_max/√2 : c'est la tension continue qui chaufferait autant. La prise du secteur : U_eff = 230 V, U_max ≈ 325 V, f = 50 Hz, T = 20 ms.",
  piege: "Les 230 V d'une prise sont une valeur efficace, pas la valeur maximale (325 V). Le voltmètre indique U_eff, l'oscilloscope montre U_max. Tourner un bouton change le dessin, jamais la tension : adapte les réglages si le signal paraît écrasé ou trop serré.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 19.6, T0 = 0, G = {}, TAU = 2 * Math.PI, TB = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20], SV = [0.5, 1, 2, 5, 10, 50, 100];
    var U = k.slider("Tension maximale U_max", 1, 340, 1, 5, "V", stop), f = k.slider("Fréquence f", 5, 1000, 5, 100, "Hz", stop);
    var tb = k.select("Base de temps", TB.map(function(v){ return [String(v), D.nz(v, 1) + " ms/div"]; }), "2", stop), sv = k.select("Sensibilité verticale", SV.map(function(v){ return [String(v), D.nz(v, 1) + " V/div"]; }), "2", stop);
    var eff = k.toggle("Montrer U_eff (pointillés)", false, stop);
    k.button("Prise du secteur : 230 V, 50 Hz", function(){ stop(); pose(325, 50, 5, 100); }, true); k.button("Signal de départ", function(){ stop(); pose(5, 100, 2, 2); });
    var demo = D.demo(k, function(){ eff.set(false); drive(0); }), ro = k.readouts(["Période T", "Fréquence f", "U_max", "U_eff = U_max/√2", "U crête à crête"]), nt = D.note(k);
    var aT = 4, aV = 2, pr = 0, drag = null;   /* positions affichées des deux boutons, et source : 0 générateur, 1 prise */
    function stop(){ if (demo.on){ demo.stop(); coupe = false; } } var coupe = false;
    function pose(u, F, t, v){ U.set(u); f.set(F); tb.set(String(t)); sv.set(String(v)); }
    /* démo : la prise du secteur, vue à travers une sonde isolée ; on compte les carreaux jusqu'au sommet, puis la valeur efficace apparaît */
    function drive(t){ pose(325, 50, 5, 100); coupe = false; pr = 1; eff.set(t >= 9.3); }
    var JA = "#ffc53d", BC = "#6cc4ff", JT = "#a85a00", BT = "#1a5fa8", RO = "#c8372d";
    var TI = [[0, ["Prise 230 V : jusqu'à", "combien de volts ?"], "Q"], [3.6, [["Son sommet ?"]], ""], [5.6, [["Son sommet : "], ["325 V", JT]], "3,25 carreaux × 100 V"],
      [9.3, [["Et les 230 V, alors ?"]], ""], [11.1, [["230 V : "], ["valeur efficace", "#0f7a5c"]], "230 V continus chaufferaient autant"], [14.6, [["Prise 230 V : "], ["325 V au sommet", JT]], ""]];
    function bandeau(ctx, W, h, t){ var s = W < 420 ? 22 : 26, al = 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25); if (h[2] && h[2] !== "Q"){ D.head(ctx, W, h[1], h[2], null, al); return; }
      D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= h[2] ? 1 : al; if (h[2]){ while (D.tw(ctx, h[1][0], s, 800) > W - 46) s -= 0.5; h[1].forEach(function(z, i){ D.T(ctx, z, 24, 32 + 28 * i, {s: s, w: 800, a: "left"}); }); } else { s = 27; while (s > 15 && D.segW(ctx, h[1], s) > W - 48) s -= 0.5; D.seg(ctx, h[1], 24, 46, s, "left"); } ctx.restore(); }
    c.pointer(function(type, q){ var p = V.pt(q), K = G.K, on = null, i, v; if (!K) return; K.forEach(function(z){ if (Math.hypot(p.x - z[0], p.y - z[1]) < z[2] + 12) on = z[3]; }); if (!on && G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 20) on = "U"; if (!on && G.h2 && Math.hypot(p.x - G.h2[0], p.y - G.h2[1]) < 20) on = "T";
      if (type === "move"){ c.cv.style.cursor = on === "U" ? "ns-resize" : on === "T" ? "ew-resize" : on ? "grab" : "default"; return; }
      if (type === "down" && on){ stop(); drag = {k: on, x: p.x, y: p.y, i: on === "b" ? TB.indexOf(+tb.value) : SV.indexOf(+sv.value), m: 0}; return; } if (!drag) return;
      if (type === "drag"){ if (drag.k === "U"){ v = (G.ym - p.y) / G.gh * sv.value; U.set(D.clamp(Math.round(v), 1, 340)); } else if (drag.k === "T"){ v = D.clamp((p.x - G.L) / G.gw, 0.6, 10) * tb.value / G.fr; f.set(D.clamp(Math.round(1000 / v / 5) * 5, 5, 1000)); } else { v = Math.round(((p.x - drag.x) - (p.y - drag.y)) / 22); if (v) drag.m = 1; tourne(drag.k, drag.i + v); } }
      if (type === "up"){ if ((drag.k === "b" || drag.k === "v") && !drag.m) tourne(drag.k, drag.i + 1, 1); drag = null; } });
    function tourne(w, i, tour){ var L = w === "b" ? TB : SV; if (tour && i >= L.length) i = 0; i = D.clamp(i, 0, L.length - 1); (w === "b" ? tb : sv).set(String(L[i])); }
    function bouton(ctx, x, y, r, a, n, sel, col, dk){ var i, t; for (i = 0; i < n; i++){ t = (-225 + 270 * i / (n - 1)) * Math.PI / 180; ctx.strokeStyle = i === sel ? col : dk ? "#6c83a6" : "#8d99a8"; ctx.lineWidth = i === sel ? 4 : 2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + Math.cos(t) * (r + 6), y + Math.sin(t) * (r + 6)); ctx.lineTo(x + Math.cos(t) * (r + 11), y + Math.sin(t) * (r + 11)); ctx.stroke(); }
      ctx.save(); ctx.shadowColor = "rgba(10,18,32,.45)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 5; ctx.fillStyle = "#3a4657"; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(x, y); ctx.rotate(a * Math.PI / 180); for (i = 0; i < 28; i++){ ctx.rotate(TAU / 28); ctx.fillStyle = i % 2 ? "#2a3443" : "#56647a"; ctx.fillRect(-1.6, -r, 3.2, 5); } ctx.restore();
      ctx.fillStyle = D.lin(ctx, x - r, y - r, x + r, y + r, [[0, "#7e8da3"], [0.45, "#46546a"], [1, "#222b39"]]); ctx.beginPath(); ctx.arc(x, y, r - 5, 0, TAU); ctx.fill(); ctx.fillStyle = D.lin(ctx, x, y - r, x, y + r, [[0, "#4e5d74"], [1, "#333f51"]]); ctx.beginPath(); ctx.arc(x, y, r - 9, 0, TAU); ctx.fill();
      t = (a - 225) * Math.PI / 180; ctx.strokeStyle = col; ctx.lineWidth = 4.5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + Math.cos(t) * (r * 0.28), y + Math.sin(t) * (r * 0.28)); ctx.lineTo(x + Math.cos(t) * (r - 8), y + Math.sin(t) * (r - 8)); ctx.stroke(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), u = +U.value, F = +f.value, tv = +tb.value, v = +sv.value, Tm = 1000 / F, nT = Tm / tv, nU = u / v, secteur = u === 325 && F === 50, i;
      if (on) bandeau(ctx, W, D.titre(t, TI), t);
      else if (nU > 4.001) D.head(ctx, W, [["La courbe sort de l'écran", RO]], ["il faut plus de volts par carreau : tourne le bouton jaune", "plus de volts par carreau : bouton jaune"]);
      else if (nT < 0.5) D.head(ctx, W, [["Cycles trop serrés", RO]], ["il faut moins de millisecondes par carreau : tourne le bouton bleu", "moins de ms par carreau : bouton bleu"]);
      else if (nT > 10.001) D.head(ctx, W, [["Moins d'un cycle visible", RO]], ["il faut plus de millisecondes par carreau : tourne le bouton bleu", "plus de ms par carreau : bouton bleu"]);
      else if (nU < 0.4) D.head(ctx, W, [["Courbe trop écrasée", RO]], ["il faut moins de volts par carreau : tourne le bouton jaune", "moins de volts par carreau : bouton jaune"]);
      else D.head(ctx, W, [["Sommet "], [D.nz(u, 0) + " V", JT], [", cycle "], [D.nz(Tm, Tm < 1 ? 3 : 2) + " ms", BT]], [D.nz(nU, 2) + " carreaux × " + D.nz(v, 1) + " V en hauteur, " + D.nz(nT, 2) + " × " + D.nz(tv, 1) + " ms en largeur", D.nz(nU, 2) + " × " + D.nz(v, 1) + " V et " + D.nz(nT, 2) + " × " + D.nz(tv, 1) + " ms"]);
      if (!on) pr += ((secteur ? 1 : 0) - pr) * 0.12; var iT = TB.indexOf(tv), iV = SV.indexOf(v); aT += (iT - aT) * 0.22; aV += (iV - aV) * 0.22;
      var x0 = 8, x1 = W - 8, y0 = 92, y1 = 500, L = x0 + 18, R = x1 - 18, T = y0 + 18, B = T + 256, gw = (R - L) / 10, gh = (B - T) / 8, ym = (T + B) / 2, kx = [W * 0.225, W * 0.775], ky = 452, r = 31; G.L = L; G.gw = gw; G.gh = gh; G.ym = ym; G.K = [[kx[0], ky, r, "v"], [kx[1], ky, r, "b"]];
      D.raw(ctx, function(){ var j;
        /* table, source sous l'appareil */
        ctx.fillStyle = D.lin(ctx, 0, 506, 0, H, dk ? [[0, "#22324c"], [1, "#16233a"]] : [[0, "#dfe5ec"], [1, "#cdd5df"]]); ctx.fillRect(-300, 508, W + 600, H - 508);
        ctx.fillStyle = D.lin(ctx, 0, 500, 0, 524, [[0, "rgba(20,30,48,.34)"], [1, "rgba(20,30,48,0)"]]); ctx.fillRect(x0 + 10, 500, x1 - x0 - 20, 24);
        var gx = D.lerp(W / 2, -140, pr), px = D.lerp(W + 140, W / 2, pr), sy = 534;
        /* générateur */
        if (pr < 0.99){ ctx.save(); ctx.globalAlpha *= Math.min(1, (1 - pr) * 1.4); ctx.save(); ctx.shadowColor = "rgba(20,30,48,.35)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5; D.rr(ctx, gx - 104, sy, 208, 74, 9); ctx.fillStyle = dk ? "#31496d" : "#f7f9fc"; ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#4d6a93" : "#c3ccd8"; ctx.lineWidth = 1.2; ctx.stroke();
        D.rr(ctx, gx - 92, sy + 12, 70, 50, 6); ctx.fillStyle = "#10261e"; ctx.fill(); ctx.strokeStyle = "#7dffa9"; ctx.lineWidth = 2.4; ctx.beginPath(); for (j = 0; j <= 40; j++) ctx[j ? "lineTo" : "moveTo"](gx - 86 + j * 1.45, sy + 37 - 14 * Math.sin(j / 40 * TAU * 2 - (on ? t : T0) * 3)); ctx.stroke();
        ctx.fillStyle = dk ? "#dbe7f8" : "#13233a"; ctx.font = "800 14px Mulish, system-ui, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; if (pr < 0.5) ctx.fillText("générateur", gx - 10, sy + 24); [[4, "#7e8da3"], [32, "#7e8da3"], [60, "#c8372d"]].forEach(function(z){ ctx.fillStyle = D.rad(ctx, gx + z[0] - 3, sy + 49, 1, 11, [[0, D.shade(z[1], 0.4)], [1, D.shade(z[1], -0.35)]]); ctx.beginPath(); ctx.arc(gx + z[0], sy + 52, 8.5, 0, TAU); ctx.fill(); }); ctx.restore(); }
        if (pr > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, pr * 1.4);
        /* prise murale de type E : deux trous et une broche de terre */
        ctx.save(); ctx.shadowColor = "rgba(20,30,48,.35)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5; D.rr(ctx, px - 37, sy - 2, 78, 78, 10); ctx.fillStyle = dk ? "#dfe7f2" : "#ffffff"; ctx.fill(); ctx.restore(); ctx.fillStyle = D.rad(ctx, px + 2, sy + 31, 6, 32, [[0, "#c6cfdb"], [0.85, "#e3e9f0"], [1, "#b3bdca"]]); ctx.beginPath(); ctx.arc(px + 2, sy + 37, 31, 0, TAU); ctx.fill(); ctx.fillStyle = "#1a2331"; [-12, 16].forEach(function(z){ ctx.beginPath(); ctx.arc(px + z, sy + 41, 4.6, 0, TAU); ctx.fill(); }); ctx.fillStyle = D.lin(ctx, px - 3, 0, px + 7, 0, [[0, "#8a95a3"], [0.5, "#eef2f6"], [1, "#77818e"]]); ctx.beginPath(); ctx.arc(px + 2, sy + 20, 4.6, 0, TAU); ctx.fill();
        /* sonde isolée et fiche moulée : aucun fil nu */
        ctx.save(); ctx.shadowColor = "rgba(20,30,48,.35)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; D.rr(ctx, px - 152, sy + 12, 96, 50, 9); ctx.fillStyle = D.lin(ctx, 0, sy + 12, 0, sy + 62, [[0, "#ffd566"], [0.5, "#f3b21c"], [1, "#cf8a08"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "rgba(90,55,0,.45)"; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.fillStyle = "#2a1c02"; ctx.font = "800 14px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("sonde", px - 104, sy + 29); ctx.fillText("isolée", px - 104, sy + 46);
        ctx.lineCap = "round"; [["#10161f", 9], ["#4b596d", 3]].forEach(function(z){ ctx.strokeStyle = z[0]; ctx.lineWidth = z[1]; ctx.beginPath(); ctx.moveTo(px - 56, sy + 37); ctx.lineTo(px - 14, sy + 37); ctx.stroke(); });
        ctx.save(); ctx.shadowColor = "rgba(10,18,32,.5)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 4; ctx.fillStyle = D.rad(ctx, px - 5, sy + 29, 2, 28, [[0, "#6d7d95"], [0.6, "#37445a"], [1, "#1c2533"]]); ctx.beginPath(); ctx.arc(px + 2, sy + 37, 22, 0, TAU); ctx.fill(); ctx.restore(); ctx.strokeStyle = "rgba(190,205,225,.35)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(px + 2, sy + 37, 15, 0, TAU); ctx.stroke();
        if (pr > 0.97){ ctx.textAlign = "left"; ctx.fillStyle = dk ? "#dbe7f8" : "#13233a"; ctx.font = "800 14px Mulish, system-ui, sans-serif"; ctx.fillText("prise 230 V", px + 51, sy + 14); ctx.fillStyle = dk ? "#ff9a90" : "#b3261e"; if (mob) ctx.font = "800 13.4px Mulish, system-ui, sans-serif"; ctx.fillText("Ne le fais", px + 51, sy + 39); ctx.fillText("jamais chez toi", px + 51, sy + 57); }
        ctx.restore(); }
        /* boîtier de l'oscilloscope */
        ctx.fillStyle = "#39424f"; [x0 + 26, x1 - 66].forEach(function(z){ D.rr(ctx, z, y1 - 6, 40, 14, 4); ctx.fill(); });
        ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.6)" : "rgba(25,38,60,.32)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 7; D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 16); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y1, dk ? [[0, "#3d547a"], [1, "#263a5a"]] : [[0, "#f9fbfd"], [0.6, "#e6ebf1"], [1, "#d3dae3"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#5d7aa3" : "#bfc9d5"; ctx.lineWidth = 1.2; ctx.stroke();
        D.rr(ctx, L - 9, T - 9, R - L + 18, B - T + 18, 11); ctx.fillStyle = "#1d2735"; ctx.fill(); D.rr(ctx, L - 3, T - 3, R - L + 6, B - T + 6, 5); ctx.fillStyle = D.rad(ctx, (L + R) / 2, ym, 20, (R - L) * 0.62, [[0, "#123a2e"], [1, "#0b1f1b"]]); ctx.fill();
        ctx.lineWidth = 1; for (i = 0; i <= 10; i++) D.line(ctx, [[L + i * gw, T], [L + i * gw, B]], i === 5 ? "rgba(150,230,190,.62)" : "rgba(130,215,175,.28)", 1); for (i = 0; i <= 8; i++) D.line(ctx, [[L, T + i * gh], [R, T + i * gh]], i === 4 ? "rgba(150,230,190,.62)" : "rgba(130,215,175,.28)", 1); for (i = 0; i <= 50; i++) D.line(ctx, [[L + i * gw / 5, ym - 2.5], [L + i * gw / 5, ym + 2.5]], "rgba(150,230,190,.5)", 1); for (i = 0; i <= 40; i++) D.line(ctx, [[L + 5 * gw - 2.5, T + i * gh / 5], [L + 5 * gw + 2.5, T + i * gh / 5]], "rgba(150,230,190,.5)", 1);
        /* mesures : carreaux comptés en hauteur (jaune) et en largeur (bleu) */
        var mU = on ? (t < 9.3 ? D.ease(D.u(t, 3.7, 5.4)) : D.ease(D.u(t, 14.7, 15.7))) : 1, mT = on ? 0 : 1, pk = nT <= 8 ? 0.25 : 0, xp = L + nT * gw * 0.25, okU = nU <= 4.001 && nU >= 0.4 && nT >= 0.5 && xp < R, okT = nT >= 0.9 && nT <= 10.001;
        ctx.save(); ctx.beginPath(); ctx.rect(L, T, R - L, B - T); ctx.clip();
        if (okU && mU > 0.01){ ctx.fillStyle = "rgba(255,197,61,.24)"; var hh = nU * mU * gh, bx = xp - gw / 2; ctx.fillRect(bx, ym - hh, gw, hh); ctx.strokeStyle = "rgba(255,197,61,.85)"; ctx.lineWidth = 1.2; for (i = 0; i < nU * mU - 0.02; i++) ctx.strokeRect(bx, ym - Math.min(hh, (i + 1) * gh), gw, Math.min(hh, (i + 1) * gh) - i * gh); }
        /* trace : courbe qui reste allumée, et point brillant qui balaie l'écran */
        var P = [], n = Math.round((R - L) / 1.5), sw = ((on ? t : T0) * 0.62) % 1.25, yu = function(z){ return ym - (coupe ? 0 : D.clamp(nU * Math.sin(TAU * z / nT), -9, 9) * gh); }, xs = L + sw * (R - L), Ps = []; for (i = 0; i <= n; i++){ var z = i / n * 10; P.push([L + z * gw, yu(z)]); } D.line(ctx, P, "rgba(110,255,160,.22)", 8); D.line(ctx, P, "#55e08a", 2.6);
        for (i = 0; i <= n; i++) if (P[i][0] <= xs && P[i][0] > xs - gw * 2.2) Ps.push(P[i]); if (Ps.length > 1){ D.line(ctx, Ps, "#c9ffd9", 3.4); if (sw <= 1){ var e = Ps[Ps.length - 1]; D.disc(ctx, e[0], e[1], 9, "rgba(180,255,205,.35)"); D.disc(ctx, e[0], e[1], 4.5, "#ffffff"); } }
        if (eff.value){ var ue = u / Math.SQRT2 / v * gh, ae = on ? D.u(t, 9.4, 10) : 1; ctx.globalAlpha = ae; [1, -1].forEach(function(s){ D.line(ctx, [[L, ym - s * ue], [R, ym - s * ue]], "#ffffff", 2, [7, 6]); }); ctx.globalAlpha = 1; }
        ctx.restore();
        function et(tx, x, y, col, al){ ctx.save(); ctx.globalAlpha = al; ctx.font = "800 14.5px Mulish, system-ui, sans-serif"; var w = ctx.measureText(tx).width + 14; x = D.clamp(x, L + w / 2 + 2, R - w / 2 - 2); ctx.fillStyle = "rgba(8,24,20,.90)"; D.rr(ctx, x - w / 2, y - 12, w, 24, 6); ctx.fill(); ctx.fillStyle = col; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(tx, x, y + 0.5); ctx.restore(); }
        function pl(z){ return D.nz(z, 2) + (z >= 2 ? " carreaux" : " carreau"); }
        if (okU && mU > 0.05){ D.arrow(ctx, xp, ym, xp, ym - nU * mU * gh, JA, 3, 12); if (mU > 0.98) et(pl(nU), xp, (4 - nU) * gh > 22 && (on || nU <= 2.9 || !okT || !pk) ? ym - nU * gh - (on ? 13 : Math.min(18, (4 - nU) * gh - 11)) : ym + 18, JA, 1); }
        G.fr = pk ? 1.25 : 1; if (okT && mT > 0.01){ var yt = pk ? ym + Math.min(nU, 4) * gh - 2 : ym, xa = L + nT * (pk ? 0.25 : 0) * gw, xb = xa + nT * gw, xe = D.lerp(xa, xb, mT), yb = nU > 2.9 && pk ? ym - Math.min(nU, 4) * gh : B - 20; if (pk){ [xa, xb].forEach(function(q, i){ if (i === 0 || mT > 0.95) D.line(ctx, [[q, ym - Math.min(nU, 4) * gh], [q, yb > ym ? yb - 8 : ym]], "rgba(108,196,255,.75)", 1.5, [4, 4]); }); } D.arrow(ctx, (xa + xe) / 2, yb, xe, yb, BC, 3, 11); D.arrow(ctx, (xa + xe) / 2, yb, xa, yb, BC, 3, 11); if (mT > 0.98) et((on ? "" : "T : ") + pl(nT), (xa + xb) / 2, yb - 1, BC, 1); }
        if (eff.value && (!on || t >= 10) && nU <= 4.001) et((mob ? "" : "efficace ") + D.nz(u / Math.SQRT2, u < 20 ? 2 : 0) + " V", L + gw * (nT * 1.75 <= 9 ? nT * 1.75 : nT * 0.75), ym - u / Math.SQRT2 / v * gh - 15, "#ffffff", 1);
        G.h = okU ? [xp, ym - nU * gh] : null; G.h2 = okT && pk ? [L + nT * 1.25 * gw, ym - nU * gh] : null; if (!on && !drag){ if (G.h) D.appel(ctx, G.h[0], G.h[1], 7, JA, T0); if (G.h2) D.appel(ctx, G.h2[0], G.h2[1], 7, BC, T0 + 0.5); }
        if (!on){ if (G.h){ D.disc(ctx, G.h[0], G.h[1], 6.5, "#ffffff"); D.disc(ctx, G.h[0], G.h[1], 4, JA); } if (G.h2){ D.disc(ctx, G.h2[0], G.h2[1], 6.5, "#ffffff"); D.disc(ctx, G.h2[0], G.h2[1], 4, BC); } }
        /* boutons, afficheurs, entrée */
        var lw = Math.min(138, W * 0.37); [[kx[0], D.nz(v, 1) + " V", JA], [kx[1], D.nz(tv, 1) + " ms", BC]].forEach(function(z){ D.rr(ctx, z[0] - lw / 2, 382, lw, 26, 6); ctx.fillStyle = "#16202e"; ctx.fill(); ctx.textBaseline = "middle"; ctx.textAlign = "left"; ctx.font = "800 15px Mulish, system-ui, sans-serif"; var w1 = ctx.measureText(z[1]).width; ctx.font = "700 12.5px Mulish, system-ui, sans-serif"; var w2 = ctx.measureText(" par carreau").width, xx = z[0] - (w1 + w2) / 2; ctx.font = "800 15px Mulish, system-ui, sans-serif"; ctx.fillStyle = z[2]; ctx.fillText(z[1], xx, 395.5); ctx.font = "700 12.5px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#c9d6e6"; ctx.fillText(" par carreau", xx + w1, 396); });
        bouton(ctx, kx[0], ky, r, aV / (SV.length - 1) * 270, SV.length, iV, "#f0a500", dk); bouton(ctx, kx[1], ky, r, aT / (TB.length - 1) * 270, TB.length, iT, "#2b8ee0", dk); if (!on && !drag) D.appel(ctx, kx[0], ky, r + 4, "#f0a500", T0); if (!on && !drag) D.appel(ctx, kx[1], ky, r + 4, "#2b8ee0", T0 + 0.6);
        var ex = W / 2, ey = 462; ctx.fillStyle = D.rad(ctx, ex - 4, ey - 5, 2, 18, [[0, "#f4f7fa"], [1, "#8792a1"]]); ctx.beginPath(); ctx.arc(ex, ey, 15, 0, TAU); ctx.fill(); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.fillStyle = "#1a2331"; ctx.beginPath(); ctx.arc(ex, ey, 7, 0, TAU); ctx.fill(); ctx.font = "800 13px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = dk ? "#dbe7f8" : "#39424f"; ctx.fillText("entrée", ex, 434);
        /* câble : vers le générateur, ou vers la sonde isolée */
        function cable(xe, ye, col, lw, dx){ ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.bezierCurveTo(ex + (dx || 0), ey + 46, xe, ye - 46, xe, ye); ctx.stroke(); }
        if (pr < 0.5){ cable(gx, sy - 2, "#1a2331", 6); cable(gx, sy - 2, "#4b596d", 2); ctx.fillStyle = "#8792a1"; D.rr(ctx, gx - 8, sy - 10, 16, 12, 3); ctx.fill(); } else { cable(px - 104, sy + 11, "#1a2331", 6); cable(px - 104, sy + 11, "#4b596d", 2); ctx.fillStyle = "#8792a1"; D.rr(ctx, px - 112, sy + 3, 16, 11, 3); ctx.fill(); }
      });
      V.end();
      var q = "?", cU = on && t < 5.6, cT = false, cE = on && t < 11.1;
      ro.set(0, cT ? q : D.nz(Tm, Tm < 1 ? 3 : 2) + " ms"); ro.set(1, cT ? q : D.nz(F, 0) + " Hz"); ro.set(2, cU ? q : D.nz(u, 0) + " V"); ro.set(3, cE ? q : D.nz(u / Math.SQRT2, u < 20 ? 2 : 0) + " V"); ro.set(4, cU ? q : D.nz(2 * u, 0) + " V");
      nt(on ? "L'image est au ralenti : le vrai point balaie l'écran des dizaines de fois par seconde. Ne branche jamais rien toi-même sur une prise : ici, une sonde isolée protège l'appareil et celui qui mesure." : "1 carreau = 1 division. Hauteur : " + D.nz(nU, 2) + " × " + D.nz(v, 1) + " V = " + D.nz(u, 0) + " V. Un cycle : " + D.nz(nT, 2) + " × " + D.nz(tv, 1) + " ms = " + D.nz(Tm, Tm < 1 ? 3 : 2) + " ms, donc f = 1/T = " + D.nz(F, 0) + " Hz." + (secteur ? " Ne branche jamais un oscilloscope directement sur une prise : il faut une sonde isolée." : ""), !on && (nU > 4.001 || nU < 0.4 || nT < 0.5 || nT > 10.001) ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c04-oscilloscope> */

/* <v8 p6-c04-transformateur> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un transformateur ouvert entre la prise et la lampe ; un anneau dessiné = 50 spires ; entrée et sortie comparées dans la carte */
var Q = D.Q, H = 620;
SFA.sim({
  id: "p6-c04-transformateur", ch: "c04", tag: "Transformateur",
  titre: "Le transformateur : tensions, intensités, puissances",
  resume: "Dix fois moins de spires à la sortie : dix fois moins de tension, dix fois plus de courant, même puissance.",
  but: "Tire une bobine vers le haut ou vers le bas pour changer son nombre de spires, clique sur la source pour passer de la prise à la pile, glisse à côté pour tourner la maquette. Compare l'entrée (bleu) et la sortie (orange) : tension, intensité, puissance.",
  aRetenir: "Transformateur idéal alimenté en alternatif : U₂/U₁ = N₂/N₁. La puissance se conserve : U₁·I₁ = U₂·I₂, donc I₂/I₁ = N₁/N₂ : si la tension est multipliée, l'intensité est divisée. Un transformateur réel a des pertes : P₂ = η·P₁ avec η < 1. Il ne fonctionne qu'en régime variable (alternatif).",
  piege: "Un transformateur ne crée pas d'énergie : si U₂ > U₁, c'est I₂ < I₁. Branché sur une pile (courant continu), il ne donne rien à la sortie : le flux ne varie pas, donc pas d'induction. Modèle : tensions et intensités efficaces, charge purement résistive.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25.8, T0 = 0, mem = {}, orb = Q.orbite(c), G = {}, drag = null, TAU = 2 * Math.PI, BL = "#1a5fa8", OR = "#c75a00", RO = "#c8372d";
    var N1 = k.slider("Spires du primaire N₁", 100, 2000, 100, 1000, "", stop), N2 = k.slider("Spires du secondaire N₂", 50, 2000, 50, 100, "", stop), U1 = k.slider("Tension du primaire U₁ (efficace)", 10, 400, 10, 230, "V", stop), R = k.slider("Résistance de la charge R", 5, 500, 5, 50, "Ω", stop), eta = k.slider("Rendement η", 80, 100, 1, 100, "%", stop);
    var src = k.seg("Source", [["ac", "Alternatif (prise)"], ["dc", "Continu (pile)"]], "ac", stop);
    var demo = D.demo(k, function(){ R.set(50); eta.set(100); N1.set(1000); orb.remet(); drive(0); }), ro = k.readouts(["U₂", "I₂", "I₁", "P₂ (reçue par la charge)", "P₁ (fournie)"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function drive(t){ var dc = t >= 17.6 && t < 21; src.set(dc ? "dc" : "ac"); U1.set(dc ? 10 : 230); N2.set(t >= 13.6 && t < 17.6 ? 200 : 100); }
    var TI = [[0, "230 V entrent : et à la sortie ?"], [3.4, [["10 fois moins de spires : "], ["23 V", OR]], ["1 000 spires à l'entrée, 100 à la sortie", "1 000 à l'entrée, 100 à la sortie"]], [7, [["Mais "], ["10 fois plus", OR], [" de courant"]], "0,046 A à l'entrée, 0,46 A à la sortie"], [10.6, "Et la même puissance", "230 × 0,046 = 23 × 0,46 ≈ 10,6 W"],
      [13.6, [["Deux fois plus de spires : "], ["46 V", OR]], "la lampe brille davantage"], [17.6, [["Avec une pile : "], ["0 V", RO]], "flux constant : rien à la sortie"], [21, [["Moins de spires, moins de volts", "#0f7a5c"]], "U₂/U₁ = N₂/N₁, en alternatif seulement"]];
    c.pointer(function(type, q){ var p = V.pt(q), w = null; (G.b || []).forEach(function(z){ if (Math.abs(p.x - z[0]) < z[2] && Math.abs(p.y - z[1]) < z[3]) w = z[4]; }); if (orb.geste(type, p, w || p.y > 404 || drag)) return;
      if (type === "move"){ c.cv.style.cursor = w === "s" ? "pointer" : w ? "ns-resize" : p.y < 404 ? "grab" : "default"; return; } if (type === "down" && w === "s"){ stop(); if (src.value === "ac"){ src.set("dc"); U1.set(10); } else { src.set("ac"); U1.set(230); } return; }
      if (type === "down" && w) { stop(); drag = {k: w, y: p.y, n: (w === "1" ? N1 : N2).value}; } else if (type === "drag" && drag){ var st = drag.k === "1" ? 100 : 50, v = drag.n + Math.round((drag.y - p.y) / 7) * st; (drag.k === "1" ? N1 : N2).set(D.clamp(v, st, 2000)); } else if (type === "up") drag = null; });
    function lampe(ctx, x, y, r, l, dk){ var g; if (l > 0.02){ g = D.rad(ctx, x, y, r * 0.5, r * 4.4, [[0, "rgba(255,206,84," + 0.8 * l + ")"], [0.4, "rgba(255,206,84," + 0.3 * l + ")"], [1, "rgba(255,206,84,0)"]]); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 4.4, 0, TAU); ctx.fill(); }
      ctx.fillStyle = D.lin(ctx, x - r * 0.6, 0, x + r * 0.6, 0, [[0, "#6d7683"], [0.4, "#d5dbe3"], [1, "#59616d"]]); D.rr(ctx, x - r * 0.48, y + r * 0.75, r * 0.96, r * 0.85, 3); ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, r, 0.30 * Math.PI, 0.70 * Math.PI, true); ctx.quadraticCurveTo(x - r * 0.5, y + r * 0.95, x - r * 0.42, y + r * 1.02); ctx.lineTo(x + r * 0.42, y + r * 1.02); ctx.quadraticCurveTo(x + r * 0.5, y + r * 0.95, x + Math.cos(0.3 * Math.PI) * r, y + Math.sin(0.3 * Math.PI) * r); ctx.closePath();
      ctx.fillStyle = D.rad(ctx, x - r * 0.3, y - r * 0.35, r * 0.1, r * 1.5, [[0, D.mix(dk ? "#35507a" : "#ffffff", "#fffbe2", l)], [1, D.mix(dk ? "#1c2f4d" : "#cfdbe8", "#ffc93c", l)]]); ctx.fill(); ctx.strokeStyle = dk ? "#9db7d3" : "#5f6b7a"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.strokeStyle = l > 0.05 ? D.mix("#8a5a1f", "#ff8a00", l) : dk ? "#9db7d3" : "#5f6b7a"; ctx.lineWidth = 1.7; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x - r * 0.24, y + r * 0.9); ctx.lineTo(x - r * 0.4, y); [-0.2, 0, 0.2, 0.4].forEach(function(u, i){ ctx.lineTo(x + r * u, y + (i % 2 ? 0 : -r * 0.28)); }); ctx.lineTo(x + r * 0.24, y + r * 0.9); ctx.stroke(); }
    function val(v, u){ var a = Math.abs(v); if (u === "A" && a > 0 && a < 0.01){ v *= 1000; a *= 1000; u = "mA"; } else if (u === "W" && a >= 1e6){ v /= 1e6; a /= 1e6; u = "MW"; } else if (u === "W" && a >= 1e4){ v /= 1000; a /= 1000; u = "kW"; } var d = a >= 99.95 ? 0 : a >= 9.995 ? 1 : a >= 0.9995 ? 2 : 3; return D.nz(v, d) + " " + u; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), ac = src.value === "ac", m = N2.value / N1.value, u1 = +U1.value, u2 = ac ? u1 * m : 0, i2 = u2 / R.value, p2 = u2 * i2, p1 = p2 / (eta.value / 100), i1 = p1 / u1, T = on ? t : T0;
      Q.fond(ctx, c.W, c.H); if (on){ var h = D.titre(t, TI); Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.25)); }
      else if (!ac) Q.head(ctx, W, [["Courant continu : "], ["0 V à la sortie", RO]], ["le flux ne varie pas : pas d'induction", "le flux ne varie pas"]);
      else Q.head(ctx, W, [[D.nz(u1, 0) + " V à l'entrée, "], [val(u2, "V") + " à la sortie", OR]], m === 1 ? "autant de spires des deux côtés" : D.nz(m > 1 ? m : 1 / m, 2) + " fois " + (m > 1 ? "plus" : "moins") + " de spires, " + D.nz(m > 1 ? m : 1 / m, 2) + " fois " + (m > 1 ? "plus" : "moins") + " de volts");
      var SS = Math.min((W - 10) / 3.42, 113), Y = Q.cadre(SS, W * 0.5 - SS * 0.07, mob ? 262 : 270, dk, orb, [[-1.36, -0.5, -0.16], [1.36, -0.5, -0.16], [1.36, 0.66, -0.16], [-1.36, 0.66, -0.16], [-0.62, -0.15, 1.18], [0.62, -0.15, 1.18]], W, 80, 398), I3 = Y.I, e = Y.S;
      var ACI = dk ? "#62738e" : "#b4bdca", AL = 0.49, hw = 0.13, hb = 0.15, c1 = 0.30, c2 = 0.94, c3 = 1.20, rr = 0.255, L1 = [-1.03, 0.36], L2 = [1.02, 0.34], B = [];
      function spires(N, a0, col, k){ var n = Math.max(1, Math.round(N / 50)), pas = Math.min(0.60 / n, 0.085), ep = Math.min(pas * 0.92, 0.058), z0 = (c1 + c2) / 2 - (n - 1) * pas / 2, o = {n: n, h0: z0, h1: z0 + (n - 1) * pas, a: a0, k: k};
        /* demi-anneaux : derrière puis devant le fer */
        o.demi = function(x, dv){ var al = Math.atan2(Y.prof(0, 1), Y.prof(1, 0)), i, j, p; for (i = 0; i < n; i++){ for (var s = 0; s < 2; s++){ x.beginPath(); for (j = 0; j <= 18; j++){ var f = al + (dv ? -1 : 1) * Math.PI / 2 + Math.PI * j / 18; p = I3(a0 + rr * Math.cos(f), rr * Math.sin(f), z0 + i * pas); x[j ? "lineTo" : "moveTo"](p[0], p[1]); } x.lineCap = "round"; x.strokeStyle = s ? D.shade(col, dv ? 0.16 + (i % 2) * 0.14 : -0.25) : D.shade(col, -0.42); x.lineWidth = Math.max(0.8, ep * e * (s ? 0.62 : 1.08)); x.stroke(); } } };
        /* grains de courant sur l'anneau : va-et-vient en alternatif */
        o.grains = function(x, amp, r){ var al = Math.atan2(Y.prof(0, 1), Y.prof(1, 0)), pas2 = Math.max(1, Math.round(n / 5)), i, j; for (i = 0; i < n; i += pas2) for (j = 0; j < 4; j++){ var f = (j / 4 * Math.PI + (ac ? Math.sin(T * 3.4) * amp : T * amp) + 50 * Math.PI) % Math.PI, p = I3(a0 + rr * Math.cos(al - Math.PI / 2 + f), rr * Math.sin(al - Math.PI / 2 + f), z0 + i * pas); D.disc(x, p[0], p[1], r, "#fff27a"); } };
        return o; }
      var S1 = spires(N1.value, -AL, dk ? "#3f7fd0" : "#2f74c9", "1"), S2 = spires(N2.value, AL, dk ? "#d9772a" : "#e07a25", "2"), lum = Math.pow(D.clamp(p2 / 44, 0, 1), 0.55), gri = p2 > 200;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d" + Y.S.toFixed(2) + Y.CY.toFixed(1) + Y.CX.toFixed(1), function(x){ Y.socle(x, -1.36, 1.36, -0.5, 0.66, {sol: dk ? "#2b3b55" : "#e3e9f0", ep: 0.14}); x.save(); x.globalAlpha = 0.5; for (var i = 1; i < 11; i++){ var a = -1.36 + i * 0.2473, p = I3(a, -0.5, 0), q = I3(a, 0.66, 0); D.line(x, [p, q], dk ? "#3a4d6c" : "#d2dae4", 1); } for (i = 1; i < 5; i++){ p = I3(-1.36, -0.5 + i * 0.232, 0); q = I3(1.36, -0.5 + i * 0.232, 0); D.line(x, [p, q], dk ? "#3a4d6c" : "#d2dae4", 1); } x.restore();
          Y.poly(x, [[-0.66, -0.06, 0.001], [0.78, -0.06, 0.001], [0.78, 0.30, 0.001], [-0.66, 0.30, 0.001]], "rgba(30,45,70,.18)"); }, orb);
        function feuil(x, a0, a1, z){ for (var i = 1; i < 7; i++){ var b = -hb + i * hb / 3.5; D.line(x, [I3(a0, b, z), I3(a1, b, z)], "rgba(40,55,80,.28)", 0.8); } }
        function bout(x, a, z0, z1){ for (var i = 1; i < 7; i++){ var b = -hb + i * hb / 3.5; D.line(x, [I3(a, b, z0), I3(a, b, z1)], "rgba(20,30,50,.30)", 0.8); } }
        function source(x){ var a = L1[0], b = L1[1]; if (ac){ Y.ombre(x, a, b, 0.17, 0.2); Y.boite(x, a - 0.17, b - 0.07, 0, 0.34, 0.14, 0.44, dk ? "#8fa5c4" : "#f4f7fb"); Y.plan(x, [a - 0.14, b + 0.071, 0.41], [0.28, 0, 0], [0, 0, -0.28], function(z){ z.fillStyle = dk ? "#6b7c96" : "#cdd6e1"; z.beginPath(); z.arc(0.5, 0.5, 0.46, 0, TAU); z.fill(); z.fillStyle = dk ? "#a9bbd6" : "#e9eef4"; z.beginPath(); z.arc(0.5, 0.5, 0.38, 0, TAU); z.fill(); z.fillStyle = "#1a2331"; [0.32, 0.68].forEach(function(u){ z.beginPath(); z.arc(u, 0.55, 0.075, 0, TAU); z.fill(); }); z.fillStyle = "#8a95a3"; z.beginPath(); z.arc(0.5, 0.27, 0.065, 0, TAU); z.fill(); }); }
          else { Y.ombre(x, a, b, 0.18, 0.22); Y.boite(x, a - 0.18, b - 0.10, 0, 0.36, 0.20, 0.34, dk ? "#3a4657" : "#39424f"); Y.boite(x, a - 0.18, b - 0.10, 0.10, 0.36, 0.2005, 0.14, dk ? "#b98a2f" : "#e9b13f"); Y.cyl(x, a - 0.09, b, 0.34, 0.035, 0.05, "#c8372d"); Y.cyl(x, a + 0.09, b, 0.34, 0.035, 0.05, "#2a62b5"); Y.plan(x, [a - 0.18, b + 0.101, 0.24], [0.36, 0, 0], [0, 0, -0.14], function(z){ z.font = "900 0.8px Mulish, system-ui, sans-serif"; z.scale(0.39, 1); z.textAlign = "center"; z.textBaseline = "middle"; z.fillStyle = "#b3261b"; z.fillText("+", 0.62, 0.52); z.fillStyle = "#1f4b9e"; z.fillText("−", 1.94, 0.50); }); } }
        function transfo(x){ Y.boite(x, -0.62, -hb, 0.04, 1.24, 2 * hb, c1 - 0.04, ACI); feuil(x, -0.62, 0.62, c1); bout(x, 0.62, 0.04, c1);
          [S1, S2].sort(function(p, q){ return Y.prof(p.a, 0) - Y.prof(q.a, 0); }).forEach(function(s){ s.demi(x, 0); Y.boite(x, s.a - hw, -hb, c1, 2 * hw, 2 * hb, c2 - c1, ACI); s.demi(x, 1); });
          Y.boite(x, -0.62, -hb, c2, 1.24, 2 * hb, c3 - c2, ACI); feuil(x, -0.62, 0.62, c3); bout(x, 0.62, c2, c3);
          S1.grains(x, 0.5, e * 0.018); if (ac) S2.grains(x, 1.3, e * 0.026);
          /* flux : flèches violettes qui circulent dans le fer, dans un sens puis dans l'autre */
          var per = [[-AL, 0.17], [-AL, 1.07], [AL, 1.07], [AL, 0.17]], A = ac ? Math.sin(T * 3.4) : 1, cf = dk ? "#c5a8ff" : "#6236c4"; [[0, 1, 0.22], [0, 1, 0.50], [0, 1, 0.78], [2, 3, 0.22], [2, 3, 0.50], [2, 3, 0.78]].forEach(function(z){ var hor = 0; var yb = z[0] === 0 ? 1.07 : 0.17, d = (z[0] === 0 ? 1 : -1) * (A >= 0 ? 1 : -1), a = D.lerp(-AL, AL, z[2]), l = 0.085 * (0.35 + 0.65 * Math.abs(A)); x.save(); x.globalAlpha = 0.25 + 0.75 * Math.abs(A); Y.fleche(x, [a - d * l, hb + 0.002, yb], [a + d * l, hb + 0.002, yb], 3.2, cf); x.restore(); }); }
        /* fils */
        function fil(a, b, co, d){ ctx.strokeStyle = D.shade(co, -0.25); ctx.lineWidth = e * 0.036; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.bezierCurveTo(a[0] + d[0] * e, a[1] + d[1] * e, b[0] + d[2] * e, b[1] + d[3] * e, b[0], b[1]); ctx.stroke(); ctx.strokeStyle = D.shade(co, 0.2); ctx.lineWidth = e * 0.014; ctx.stroke(); }
        var noir = dk ? "#9db7d3" : "#4b596d", a = L1[0], b = L1[1], al = Math.atan2(Y.prof(0, 1), Y.prof(1, 0)), g = al + 1.15, d = al - 1.05, q1 = I3(-AL + rr * Math.cos(g), rr * Math.sin(g), S1.h1), q0 = I3(-AL + rr * Math.cos(g), rr * Math.sin(g), S1.h0), s1 = I3(AL + rr * Math.cos(d), rr * Math.sin(d), S2.h1), s0 = I3(AL + rr * Math.cos(d), rr * Math.sin(d), S2.h0), lp = I3(L2[0], L2[1], 0.05);
        function charge(x){ var p = I3(L2[0], L2[1], 0.08), r = e * 0.165; Y.ombre(x, L2[0], L2[1], 0.15, 0.2); fil(s1, [lp[0] + e * 0.06, lp[1] - e * 0.02], noir, [0.34, 0.0, 0.34, 0.02]); fil(s0, [lp[0] - e * 0.06, lp[1] + e * 0.02], noir, [0.14, 0.14, 0.02, -0.3]); Y.cyl(x, L2[0], L2[1], 0, 0.14, 0.08, dk ? "#22324c" : "#39424f"); lampe(x, p[0], p[1] - r * 1.45, r, gri ? 1 : lum, dk); }
        Y.trie(ctx, [[L1[0], L1[1], source], [0, 0, transfo], [L2[0], L2[1], charge]]);
        if (ac){ fil(q1, I3(a - 0.05, b + 0.072, 0.256), noir, [-0.15, 0.1, 0.1, 0.24]); fil(q0, I3(a + 0.05, b + 0.072, 0.256), noir, [-0.1, 0.2, 0.1, 0.2]); } else { fil(q1, I3(a - 0.09, b, 0.39), "#c8372d", [-0.15, -0.05, 0, -0.22]); fil(q0, I3(a + 0.09, b, 0.39), "#2a62b5", [-0.1, 0.02, 0, -0.14]); }
      });
      var P1 = I3(-AL, 0, (S1.h0 + S1.h1) / 2), P2 = I3(AL, 0, (S2.h0 + S2.h1) / 2), Ps = I3(L1[0], L1[1], 0.22); G.b = [[P1[0], P1[1], e * 0.30, e * 0.40, "1"], [P2[0], P2[1], e * 0.30, e * 0.40, "2"], [Ps[0], Ps[1], e * 0.24, e * 0.30, "s"]];
      var cu = on && t < 3.4, fs = mob ? 14 : 15.5, gx = I3(-AL - 0.18, 0.18, S1.h1), dx = I3(AL + 0.18, -0.18, S2.h1); Q.tag(ctx, mob ? 62 : 74, 132, [["U₁ = " + D.nz(u1, 0) + " V", BL, fs], [D.nz(N1.value, 0) + " spires", BL, fs - 1]], gx[0], gx[1], W); Q.tag(ctx, W - (mob ? 60 : 80), mob ? 150 : 150, [["U₂ = " + (cu ? "?" : val(u2, "V")), OR, fs], [D.nz(N2.value, 0) + " spires", OR, fs - 1]], dx[0], dx[1], W);
      if (!on && !drag) D.raw(ctx, function(){ D.appel(ctx, P1[0], I3(-AL, 0, S1.h1)[1], 14, BL, T0); D.appel(ctx, P2[0], I3(AL, 0, S2.h1)[1], 14, OR, T0 + 0.5); });
      if (!SFA.studio) orb.conseil(ctx, 92, 388, T0);
      /* ---- carte : entrée et sortie comparées ---- */
      var y0 = 406, xb = mob ? 108 : 116, xm = W - (mob ? 92 : 104), LG = [["tension", u1, u2, "V", 3.4], ["courant", i1, i2, "A", 7], ["puissance", p1, p2, "W", 10.6]]; Q.carte(ctx, 12, y0, W - 24, H - y0 - 12); D.T(ctx, "entrée", xb, y0 + 17, {s: 14, w: 800, c: BL, a: "left"}); D.T(ctx, "sortie", xb + 62, y0 + 17, {s: 14, w: 800, c: OR, a: "left"});
      LG.forEach(function(z, j){ var y = y0 + 32 + j * 55, big = Math.max(z[1], z[2], 1e-12), ch = on && t < z[4], mx = xm - xb, dcI = !ac && j > 0; D.T(ctx, z[0], 26, y + 21, {s: 14.5, w: 800, c: D.INK, a: "left"});
        D.raw(ctx, function(){ if (!(j > 0 && ch) && !dcI){ D.rr(ctx, xb, y, Math.max(3, mx * z[1] / big), 18, 4); ctx.fillStyle = dk ? "#4f8fe0" : "#2f74c9"; ctx.fill(); } if (!ch && !(dcI)){ D.rr(ctx, xb, y + 22, Math.max(3, mx * z[2] / big), 18, 4); ctx.fillStyle = dk ? "#f08a3a" : "#e07a25"; ctx.fill(); } });
        if (dcI){ D.T(ctx, j === 1 ? "0 A à la sortie" : "0 W à la sortie", xb, y + 30, {s: 14, w: 800, c: OR, a: "left"}); return; }
        D.T(ctx, j > 0 && ch ? "?" : val(z[1], z[3]), (j > 0 && ch ? xb : xb + Math.max(3, mx * z[1] / big)) + 8, y + 9.5, {s: 14, w: 800, c: BL, a: "left"}); D.T(ctx, ch ? "?" : val(z[2], z[3]), (ch ? xb : xb + Math.max(3, mx * z[2] / big)) + 8, y + 31.5, {s: 14, w: 800, c: OR, a: "left"}); });
      V.end();
      ro.set(0, cu ? "?" : val(u2, "V")); ro.set(1, on && t < 7 ? "?" : val(i2, "A")); ro.set(2, on && t < 7 ? "?" : ac ? val(i1, "A") : "U₁ / résistance du fil"); ro.set(3, on && t < 10.6 ? "?" : val(p2, "W")); ro.set(4, on && t < 10.6 ? "?" : ac ? val(p1, "W") : "perdue en chaleur");
      nt(!ac ? "En continu, le flux est constant : aucune tension à la sortie. À l'entrée, seule la résistance du fil limite le courant (I₁ = U₁/r) : un vrai transformateur branché ainsi chauffe et peut griller." : gri ? "Puissance de " + val(p2, "W") + " : une petite lampe grillerait. Le calcul reste juste, mais il faudrait un transformateur bien plus gros." : "Un anneau dessiné = 50 spires. U₂ = U₁ × N₂/N₁ = " + D.nz(u1, 0) + " × " + D.nz(N2.value, 0) + "/" + D.nz(N1.value, 0) + " = " + val(u2, "V") + (on && t < 7 ? "." : ", I₂ = U₂/R = " + val(i2, "A") + "." + (eta.value < 100 ? " Pertes : P₁ = P₂/η = " + val(p1, "W") + "." : "")), !ac || gri ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c04-transformateur> */

/* <v8 p6-c04-ligne-ht> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la centrale, la ligne et la ville en miniature ; la ligne rougit quand l'intensité est grande */
var Q = D.Q, H = 620;
SFA.sim({
  id: "p6-c04-ligne-ht", ch: "c04", tag: "Réseau",
  titre: "Pourquoi transporter l'énergie sous très haute tension",
  resume: "Pour la même puissance, multiplier la tension par 4 divise l'intensité par 4 et les pertes de la ligne par 16.",
  but: "Une centrale envoie une puissance P à une ville par une ligne de résistance R. Glisse la maquette pour la tourner. Glisse le point le long de la courbe pour changer la tension : regarde l'intensité, la couleur de la ligne et les fenêtres de la ville.",
  aRetenir: "Pour transporter P = U·I, l'intensité vaut I = P/U. La ligne dissipe P_perdue = R·I² = R·P²/U² : doubler U divise les pertes par 4. Voilà pourquoi on élève la tension à 225 ou 400 kV pour les longues distances, puis on l'abaisse avec des transformateurs.",
  piege: "Ce ne sont pas les volts qui chauffent la ligne mais l'intensité : les pertes dépendent de I², pas de U. Modèle simplifié : ligne monophasée, facteur de puissance 1 (le réseau réel est triphasé).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c);
    var Pw = k.slider("Puissance envoyée P", 1, 200, 1, 100, "MW", stop), Rl = k.slider("Résistance de la ligne R", 1, 30, 1, 10, "Ω", stop), Uk = k.slider("Tension de transport U", 20, 400, 5, 400, "kV", stop);
    k.button("Perdre exactement 1 %", function(){ var u = Math.sqrt(Rl.value * Pw.value * 1e6 / 0.01) / 1e3; stop(); if (u <= 400){ Uk.set(D.clamp(u, 20, 400)); U = u; } else { U = 400; Uk.set(400); } }, true);
    var demo = D.demo(k, function(){ Pw.set(100); Rl.set(10); orb.remet(); drive(0); }), ro = k.readouts(["Intensité I = P/U", "Perte R·I²", "Part perdue", "Puissance reçue"]), nt = D.note(k), U = 100;
    function stop(){ demo.stop(); U = +Uk.value; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ U = va(t, [[7.2, 100], [11.4, 400], [20.6, 400], [22.2, 50], [25, 50], [26, 100]]); Uk.set(Math.round(U / 5) * 5); }
    var TI = [[0, "Pourquoi 400 000 volts ?", ["une centrale envoie 100 MW à la ville par une longue ligne", "100 MW à envoyer par une longue ligne"]],
      [2.6, [["À 100 kV : ", 0], ["10 % de perdus", "#c8372d"]], ["1 000 A dans la ligne : elle chauffe, 10 MW s'envolent", "1 000 A : la ligne chauffe"]],
      [7.2, "On monte la tension", ["la puissance envoyée reste la même : l'intensité baisse", "même puissance, moins d'intensité"]],
      [11.5, [["À 400 kV : ", 0], ["0,63 % de perdus", "#0f7a5c"]], ["250 A seulement : la ligne reste froide", "250 A : la ligne reste froide"]],
      [16, "Tension × 4, pertes ÷ 16", ["10 MW perdus à 100 kV, 0,63 MW à 400 kV", "10 MW perdus, puis 0,63 MW"]],
      [20.8, [["À 50 kV : ", 0], ["40 % de perdus", "#c8372d"]], ["la ville manque d'électricité : des fenêtres s'éteignent", "des fenêtres s'éteignent en ville"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 16 && p.y < A.B + 22; if (orb.geste(type, p, h || p.y > 412)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < 412 ? "grab" : "default"; return; } if (type === "down" && h) drag = true; if (drag && (type === "down" || type === "drag")){ var u = D.clamp(Math.round(A.ix(p.x) / 5) * 5, 20, 400); demo.stop(); Uk.set(u); U = u; } if (type === "up") drag = false; });
    /* tour aéroréfrigérante : profil resserré */
    function tour(x, W, a, b, r, h, t){ var i, p = [], L, g = W.n ? "#3b4d6a" : "#e6ebf1"; for (i = 0; i <= 14; i++){ var z = i / 14, e = r * (0.70 + 0.62 * Math.pow(Math.abs(z - 0.72) / 0.72, 1.8) * (z < 0.72 ? 0.48 : 0.9)); p.push([z * h, e]); } W.ombre(x, a, b, r * 1.15, 0.26);
      var P = W.I(a, b, 0); x.save(); x.fillStyle = D.lin(x, P[0] - r * W.rx, 0, P[0] + r * W.rx, 0, [[0, D.shade(g, -0.04)], [0.3, D.shade(g, 0.5)], [0.62, g], [1, D.shade(g, -0.26)]]); x.beginPath(); p.forEach(function(q, j){ x[j ? "lineTo" : "moveTo"](P[0] - q[1] * W.rx, P[1] - q[0] * W.vz); }); p.slice().reverse().forEach(function(q){ x.lineTo(P[0] + q[1] * W.rx, P[1] - q[0] * W.vz); }); x.ellipse(P[0], P[1], p[0][1] * W.rx, p[0][1] * W.ry, 0, 0, Math.PI); x.fill(); L = p[14]; x.beginPath(); x.ellipse(P[0], P[1] - h * W.vz, L[1] * W.rx, L[1] * W.ry, 0, 0, 6.2832); x.fillStyle = W.n ? "#22324c" : "#b9c4d2"; x.fill(); x.restore(); }
    function vapeur(x, W, a, b, h, t, ph){ for (var i = 0; i < 7; i++){ var u = ((t * 0.16 + i / 7 + ph) % 1), p = W.I(a, b, h); D.disc(x, p[0] + u * u * W.S * 0.30, p[1] - u * W.S * 0.40, W.S * (0.07 + 0.11 * u), (W.n ? "rgba(150,175,210," : "rgba(255,255,255,") + (0.62 * Math.sin(Math.PI * Math.min(1, u * 1.08 + 0.02))) + ")"); } }
    var PY = [-0.52, 0.08, 0.68], ZP = 0.86;
    function pylone(x, W, a, b){ var h = ZP + 0.16, e = 0.085, c0 = W.n ? "#8fa5c4" : "#5f7088", q = [[-e, -e], [e, -e], [e, e], [-e, e]], i, j; W.ombre(x, a, b, 0.11, 0.2); for (i = 0; i < 4; i++) W.tige(x, [a + q[i][0], b + q[i][1], 0], [a + q[i][0] * 0.16, b + q[i][1] * 0.16, h], 0.014, c0); for (j = 0; j < 4; j++){ var z0 = h * j / 4, z1 = h * (j + 1) / 4, f = function(z){ return 1 - 0.84 * z / h; }; for (i = 1; i < 4; i++){ var m = q[i], n = q[(i + 1) % 4]; if (i === 1 || i === 2){ W.tige(x, [a + m[0] * f(z0), b + m[1] * f(z0), z0], [a + n[0] * f(z1), b + n[1] * f(z1), z1], 0.008, c0); W.tige(x, [a + n[0] * f(z0), b + n[1] * f(z0), z0], [a + m[0] * f(z1), b + m[1] * f(z1), z1], 0.008, c0); } } } W.tige(x, [a, b - 0.24, ZP], [a, b + 0.24, ZP], 0.022, c0); [-0.21, 0.21].forEach(function(d){ W.tige(x, [a, b + d, ZP], [a, b + d, ZP - 0.07], 0.018, W.n ? "#b9dcff" : "#3fa08a"); }); }
    function transfo(x, W, a, b){ W.ombre(x, a + 0.1, b + 0.08, 0.16, 0.2); W.boite(x, a, b, 0, 0.20, 0.17, 0.20, W.n ? "#8a6428" : "#e0a53f"); for (var i = 0; i < 4; i++) W.poly(x, [[a + 0.025 + i * 0.045, b + 0.17, 0.03], [a + 0.045 + i * 0.045, b + 0.17, 0.03], [a + 0.045 + i * 0.045, b + 0.17, 0.17], [a + 0.025 + i * 0.045, b + 0.17, 0.17]], W.n ? "#5d431a" : "#b57f27"); [0.05, 0.15].forEach(function(d){ W.cyl(x, a + d, b + 0.085, 0.20, 0.016, 0.10, W.n ? "#b9dcff" : "#3fa08a"); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), P = +Pw.value, R = +Rl.value, I = P * 1e3 / U, lo = R * I * I / 1e6, pc = lo / P * 100, imp = lo >= P, rec = imp ? 0 : P - lo, heat = D.clamp(pc / 14, 0, 1);
      Q.fond(ctx, c.W, c.H); var su = lo >= 100 ? 0 : lo >= 9.95 ? 1 : 2, pcs = imp ? "plus de 100" : D.nz(pc, pc >= 9.95 ? 1 : 2);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [["À " + D.nz(U, 0) + " kV : "], [pcs + " % de perdus", pc > 5 ? "#c8372d" : "#0f7a5c"]], imp ? ["la ligne dissiperait plus que ce que la centrale envoie", "transport impossible"] : [D.fx(I, 0) + " A dans la ligne, " + D.nz(lo, su) + " MW de chaleur", D.fx(I, 0) + " A, " + D.nz(lo, su) + " MW de chaleur"]);
      var SS = Math.min(W / 3.62, 113), Y = Q.vue(SS, W * 0.5, mob ? 272 : 284, dk, orb), I3 = Y.I, bl = 0.06;
      Q.scene(ctx, function(){
        /* décor fixe : terrain, route, centrale */
        Q.calque(mem, ctx, W, H, "d", function(x){ Y.socle(x, -1.5, 1.5, -0.55, 0.55, {sol: "herbe", ep: 0.14}); Y.poly(x, [[-1.5, 0.36, 0], [1.5, 0.36, 0], [1.5, 0.47, 0], [-1.5, 0.47, 0]], dk ? "#2a3a52" : "#c3cad3"); for (var i = 0; i < 15; i++) Y.poly(x, [[-1.44 + i * 0.2, 0.41, 0], [-1.36 + i * 0.2, 0.41, 0], [-1.36 + i * 0.2, 0.42, 0], [-1.44 + i * 0.2, 0.42, 0]], dk ? "#8fa5c4" : "#ffffff");
          Y.trie(x, [[-1.26, -0.30, function(){ tour(x, Y, -1.26, -0.30, 0.20, 0.62); }], [-0.84, -0.36, function(){ tour(x, Y, -0.84, -0.36, 0.17, 0.52); }], [-1.18, 0.14, function(){ Y.ombre(x, -1.2, 0.16, 0.2, 0.2); Y.boite(x, -1.42, 0.02, 0, 0.36, 0.24, 0.30, dk ? "#3a5580" : "#8fb0d6"); Y.boite(x, -1.06, 0.06, 0, 0.14, 0.18, 0.18, dk ? "#31496d" : "#7ea2cb"); for (var i = 0; i < 4; i++) Y.poly(x, [[-1.38 + i * 0.085, 0.26, 0.13], [-1.33 + i * 0.085, 0.26, 0.13], [-1.33 + i * 0.085, 0.26, 0.22], [-1.38 + i * 0.085, 0.26, 0.22]], "#ffd75e"); }]]); });
        vapeur(ctx, Y, -1.26, -0.30, 0.62, T0, 0); vapeur(ctx, Y, -0.84, -0.36, 0.52, T0, 0.4);
        Y.trie(ctx, [[-0.74, 0.1, function(){ transfo(ctx, Y, -0.84, 0.02); }]].concat([[-0.30, -0.40, 0.34], [0.34, -0.42, 0.30], [0.80, -0.44, 0.26]].map(function(a){ return [a[0], a[1], function(){ Y.arbre(ctx, a[0], a[1], a[2], T0); }]; }), PY.map(function(a){ return [a, bl, function(){ pylone(ctx, Y, a, bl); }]; })));
        /* câbles : la couleur et l'épaisseur suivent l'échauffement */
        var froid = dk ? "#9db7d3" : "#3b4b60", col = heat < 0.5 ? D.mix(froid, "#ff7a1f", heat * 2) : D.mix("#ff7a1f", "#ff2d1a", heat * 2 - 1), pts = [];
        [-0.21, 0.21].forEach(function(d){ var N = [[-0.74, 0.105 + d * 0.2, 0.30]].concat(PY.map(function(a){ return [a, bl + d, ZP - 0.07]; })).concat([[1.03, bl + d * 0.3, 0.30]]), L = []; for (var i = 0; i < N.length - 1; i++) for (var j = 0; j <= 16; j++){ var u = j / 16, s = 4 * u * (1 - u) * (i === 0 || i === N.length - 2 ? 0.03 : 0.10); L.push(I3(D.lerp(N[i][0], N[i + 1][0], u), D.lerp(N[i][1], N[i + 1][1], u), D.lerp(N[i][2], N[i + 1][2], u) - s)); }
          if (heat > 0.05) D.line(ctx, L, "rgba(255,90,30," + (0.14 + 0.30 * heat) + ")", 7 + 7 * heat); D.line(ctx, L, col, 1.8 + 1.5 * heat); pts.push(L); });
        /* charges : plus l'intensité est grande, plus il en passe */
        var L0 = pts[1], tot = [0], i; for (i = 1; i < L0.length; i++) tot.push(tot[i - 1] + Math.hypot(L0[i][0] - L0[i - 1][0], L0[i][1] - L0[i - 1][1])); var nb = Math.round(D.clamp(5 * Math.pow(I / 250, 0.8), 3, 34)), lg = tot[tot.length - 1]; for (i = 0; i < nb; i++){ var z = ((i / nb + T0 * 0.11) % 1) * lg, m = 1; while (m < tot.length - 1 && tot[m] < z) m++; var f = (z - tot[m - 1]) / Math.max(1e-6, tot[m] - tot[m - 1]); D.disc(ctx, D.lerp(L0[m - 1][0], L0[m][0], f), D.lerp(L0[m - 1][1], L0[m][1], f), mob ? 2.5 : 3.1, "#ffc61a"); }
        /* chaleur qui s'échappe */
        if (heat > 0.05) for (i = 0; i < 5 + 12 * heat; i++){ var q0 = pts[i % 2][(i * 17 + 9) % pts[0].length], w = (T0 * 0.5 + i * 0.37) % 1; ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * w) * (0.35 + 0.6 * heat); ctx.strokeStyle = "#ff5a2a"; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.beginPath(); for (var g = 0; g <= 8; g++){ var gy = q0[1] - 8 - w * SS * 0.34 - g * SS * 0.016, gx = q0[0] + Math.sin(g * 0.9 + T0 * 3 + i) * SS * 0.02; ctx[g ? "lineTo" : "moveTo"](gx, gy); } ctx.stroke(); ctx.restore(); }
        /* ville : les fenêtres s'éteignent avec la puissance perdue ; objets rangés du fond vers l'avant, quelle que soit la vue */
        var lum = imp ? 0 : D.clamp(rec / P, 0, 1); lum = lum > 0.985 ? 1 : lum;
        Y.trie(ctx, [[1.02, 0.085, function(){ transfo(ctx, Y, 0.92, 0.0); }], [0.40, 0.52, function(){ Y.arbre(ctx, 0.40, 0.52, 0.17, T0); }], [-0.36, 0.52, function(){ Y.arbre(ctx, -0.36, 0.52, 0.18, T0 + 2); }]].concat([[1.20, -0.48, 0.22, 0.20, 0.62, "#e9a66b"], [0.96, -0.46, 0.17, 0.17, 0.40, "#b9c8dd"], [1.24, -0.20, 0.20, 0.19, 0.46, "#8fb0d6"], [1.22, 0.06, 0.22, 0.20, 0.34, "#e8d3ad"]].map(function(b){ return [b[0] + b[2] / 2, b[1] + b[3] / 2, function(){ Y.ombre(ctx, b[0] + b[2] / 2 + 0.03, b[1] + b[3] / 2 + 0.03, b[2] * 0.72, 0.18); Y.maison(ctx, b[0], b[1], b[2], b[3], b[4], b[5], {lum: lum}); }]; })));
      });
      /* étiquettes */
      var pl = I3(PY[1], bl, ZP + 0.16); Q.tag(ctx, pl[0], pl[1] - (mob ? 34 : 38), [["U = " + D.nz(U, 0) + " kV", "#1a5fa8", mob ? 14 : 15.5], ["I = " + D.fx(I, 0) + " A", heat > 0.35 ? "#c8372d" : "#10305c", mob ? 14 : 15.5]], pl[0], pl[1] - 2, W); if (!SFA.studio) orb.conseil(ctx, 96, 400, T0);
      /* carte du bas : puissance reçue et perdue, puis la courbe des pertes */
      var x0 = 14, y0 = 418, w0 = W - 28, hb = 22, yb = y0 + 13; Q.carte(ctx, x0, y0, w0, H - y0 - 14); var bx = x0 + 16, bw = w0 - 32, fr = imp ? 0 : rec / P; D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx, yb, bw, hb, 7); ctx.clip(); ctx.fillStyle = "#e0452f"; ctx.fillRect(bx, yb, bw, hb); ctx.fillStyle = dk ? "#1f8f6c" : "#128a66"; ctx.fillRect(bx, yb, bw * fr, hb); ctx.restore(); });
      D.raw(ctx, function(){ if (fr > 0.45) D.T(ctx, "reçu par la ville : " + D.nz(rec, 1) + " MW", bx + 10, yb + hb / 2 + 0.5, {s: 14, w: 800, c: "#ffffff", a: "left"}); }); D.T(ctx, "perdu en chaleur : " + (imp ? "tout" : D.nz(lo, su) + " MW"), bx + bw, yb + hb + 14, {s: 14, w: 800, c: D.RED, a: "right"});
      var A = G.A = D.plot(ctx, {L: bx + 34, R: bx + bw - 8, T: yb + hb + 34, B: H - 50, x0: 0, x1: 400, y0: 0, y1: 50, xt: [[0, "0"], [100, "100"], [200, "200"], [300, "300"], [400, "400"]], yt: [[0, "0"], [25, "25"], [50, "50"]]}); D.T(ctx, mob ? "perte (%)" : "part perdue (%)", bx, A.T - 15, {s: 13, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "tension U (kV)", A.R, A.B + 24, {s: 13, w: 700, c: D.MUT, a: "right"});
      var K = [], u; for (u = 20; u <= 400; u += 2.5){ var pu = R * P * 1e6 / (u * u * 1e6) * 100; if (pu <= 50) K.push([A.X(u), A.Y(pu)]); } D.line(ctx, K, "#c8372d", 3); var vis = on ? D.u(t, 15.8, 16.4) * (1 - D.u(t, 20.6, 21)) : 0;
      if (vis > 0){ ctx.save(); ctx.globalAlpha = vis; D.line(ctx, [[A.X(100), A.Y(10)], [A.X(400), A.Y(10)]], D.MUT, 1.6, [5, 4]); D.arrow(ctx, A.X(400) - 1, A.Y(10), A.X(400) - 1, A.Y(0.63) - 9, D.GREEN, 2.6, 9); D.T(ctx, "÷ 16", A.X(400) - 12, A.Y(5), {s: 17, w: 800, c: D.GREEN, a: "right", halo: true}); D.T(ctx, "U × 4", A.X(250), A.Y(10) - 12, {s: 17, w: 800, c: D.BLUE, halo: true}); D.dot(ctx, A.X(100), A.Y(10), "#c8372d", 5); ctx.restore(); }
      var py = A.Y(Math.min(50, pc)), px = A.X(D.clamp(U, 0, 400)); if (!on) D.appel(ctx, px, py, 9, "#1a5fa8", T0); D.line(ctx, [[px, A.B], [px, py]], D.BLUE, 1.6, [4, 4]); D.dot(ctx, px, py, D.BLUE, 7.5); if (pc > 50) D.T(ctx, "↑ " + pcs + " %", px + 14, A.T + 6, {s: 14, w: 800, c: D.RED, a: "left", halo: true});
      V.end();
      ro.set(0, D.fx(I, 0) + " A"); ro.set(1, imp ? "plus que P" : D.nz(lo, su) + " MW"); ro.set(2, pcs + " %"); ro.set(3, imp ? "0 MW" : D.nz(rec, su === 2 ? 2 : 1) + " MW");
      nt(imp ? "Avec ces valeurs, la ligne dissiperait plus que la puissance envoyée : le transport est impossible. Augmente la tension." : "P perdue = R·P²/U² = " + D.nz(R, 0) + " × (" + D.nz(P, 0) + "·10⁶)² / (" + D.nz(U, 0) + "·10³)²" + D.sg(lo, su) + D.nz(lo, su) + " MW. En France, les grandes lignes sont à 225 ou 400 kV.", imp ? "bad" : pc > 10 ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c04-ligne-ht> */

SFA.sim({
  id: "p6-c04-redressement", ch: "c04", tag: "Niche · Électronique",
  titre: "Redresser et lisser : du réseau au continu",
  resume: "Diode, pont de diodes, condensateur : le circuit et l'oscilloscope montrent comment l'alternatif devient (presque) continu.",
  but: "Regarde le circuit : les diodes qui conduisent s'allument et le courant circule dans la boucle active. L'oscilloscope trace en ralenti la tension d'entrée u<sub>e</sub> (jaune) et la tension de sortie u<sub>s</sub> aux bornes de R (verte). Choisis une diode ou un pont de 4 diodes, ajoute le condensateur et vois l'ondulation diminuer quand C ou R augmentent. Glisse sur l'écran pour choisir un instant.",
  aRetenir: "Une diode ne laisse passer le courant que dans un sens. Avec une diode, on ne garde que les alternances positives (valeur moyenne U<sub>max</sub>/π) ; avec un pont de 4 diodes, deux diodes conduisent à chaque alternance et la charge reçoit toujours le courant dans le même sens (valeur moyenne 2·U<sub>max</sub>/π). Un condensateur en parallèle sur la charge se recharge au sommet de chaque alternance et se décharge dans R entre deux sommets : plus R·C est grand devant la période, plus la tension est lisse.",
  piege: "Redressé ne veut pas dire continu : la tension reste pulsée. Et la valeur moyenne d'un signal redressé n'est pas U<sub>eff</sub>. Modèle : diodes idéales (en vrai, chute d'environ 0,6 à 0,7 V par diode passante), source de 50 Hz sans résistance interne.",
  build: function(k, S){
    var D = LABC, c = k.canvas(510, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? 10 + 62 + 10 + 214 + 10 + 206 + 10 : 10 + 60 + 10 + 212 + 10 + 214 + 10; });
    function stop(){ demo.stop(); }
    function fitR(a, as, b, bs2, lab){ var x = c.ctx; return Math.max(D.tw(x, a, as, 800), D.tw(x, b, bs2, 600)) + D.tw(x, lab, 13, 800) + 80 < c.W; }   /* étiquette de droite de l'en-tête : seulement si elle a la place */
    var Um = k.slider("Tension maximale U<sub>max</sub>", 5, 20, 1, 12, "V", stop);
    var type = k.seg("Redressement", [["none", "Aucun"], ["half", "Une diode (simple alternance)"], ["full", "Pont de 4 diodes"]], "full", stop);
    var lis = k.toggle("Condensateur de lissage", true, stop);
    var C = k.slider("Capacité C", 100, 5000, 100, 1000, "µF", stop);
    var R = k.slider("Charge R", 50, 500, 10, 100, "Ω", stop);
    var demo = D.demo(k, function(){ st.di = 0; st.dt = 0; apply(SEQ[0]); });
    var ro = k.readouts(["Valeur moyenne (sortie)", "Ondulation (max − min)", "Constante de temps τ = R·C", "Période de u<sub>e</sub>"]);
    var nt = k.note("", "");
    var f = 50, Tp = 1 / f, dt = 5e-5, tw = 3 * Tp, SLOW = 6.5;   /* 60 ms de signal balayés en 6,5 s */
    var st = {T:0, cur:0, scrub:false, held:0, di:0, dt:0}, G = null, data = null, key = "";
    var SEQ = [["none", false, 1000], ["half", false, 1000], ["full", false, 1000], ["full", true, 1000]];   /* démo : aucun → une diode → pont → pont + condensateur */
    function apply(q){ type.set(q[0]); lis.set(q[1]); C.set(q[2]); }
    apply(SEQ[0]);
    function compute(){
      var kk = [Um.value, type.value, lis.value, C.value, R.value].join("|"); if (kk === key && data) return data; key = kk;
      var tau = R.value * C.value * 1e-6, vc = 0, warm = 12 * Tp, steps = Math.round((warm + tw) / dt), pts = [], ins = [], cd = [], sum = 0, cnt = 0, mn = 1e9, mx = -1e9, ty = type.value;
      function rect(u){ return ty === "half" ? Math.max(u, 0) : ty === "full" ? Math.abs(u) : u; }
      for (var i = 0; i <= steps; i++){
        var t = i * dt, u = Um.value * Math.sin(2 * Math.PI * f * t), r = rect(u), out, on;
        if (lis.value && ty !== "none"){ if (r >= vc){ vc = r; on = r > 0.01; } else { vc *= Math.exp(-dt / tau); on = false; } out = vc; } else { out = r; on = ty === "none" ? true : r > 0.01; }
        if (t >= warm){ pts.push(out); ins.push(u); cd.push(on); if (t >= warm + 2 * Tp){ sum += out; cnt++; mn = Math.min(mn, out); mx = Math.max(mx, out); } }
      }
      data = {pts:pts, ins:ins, cd:cd, mean:sum / cnt, mn:mn, mx:mx, tau:tau}; return data;
    }
    c.pointer(function(tp, p){
      if (!G) return;
      var inS = p.x >= G.sl && p.x <= G.sr && p.y >= G.oy && p.y <= G.oy + G.oh;
      if (tp === "move"){ c.cv.style.cursor = inS ? "ew-resize" : "default"; return; }
      if (tp === "down" && inS){ demo.stop(); st.scrub = true; }
      if ((tp === "down" || tp === "drag") && st.scrub){ st.cur = D.clamp((p.x - G.sl) / (G.sr - G.sl), 0, 1); st.held = 0; render(); }
      if (tp === "up"){ st.scrub = false; st.held = 0.001; }
    });
    /* diode : triangle + barre, orientée de a vers b ; allumée si elle conduit */
    function diode(ctx, x, y, ang, on, lab){
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
      if (on){ D.glow(ctx, 0, 0, 20, "#ffd27a", 0.75); }
      ctx.fillStyle = on ? "#f4c542" : "#eef1f5"; ctx.strokeStyle = on ? "#9a5a08" : "#5f6b7a"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-8, -9); ctx.lineTo(-8, 9); ctx.lineTo(8, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(9, -10); ctx.lineTo(9, 10); ctx.stroke(); ctx.restore();
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, d = compute(), ty = type.value, i;
      var n = d.pts.length, j = Math.min(n - 1, Math.round(st.cur * (n - 1))), u = d.ins[j], uo = d.pts[j], on = d.cd[j], smooth = lis.value && ty !== "none";
      c.clear(); D.bg(ctx, W, H, 24);
      var ch = mob ? 62 : 60, cy0 = 10 + ch + 10, chh = mob ? 214 : 212, oy = cy0 + chh + 10, oh = H - oy - 10;
      /* ---- circuit ---- */
      D.card(ctx, 10, cy0, W - 20, chh, {fill:"rgba(255,255,255,.92)"});
      var yT = cy0 + 40, yB = cy0 + chh - 30, ym = (yT + yB) / 2, cw = W - 20;
      var xa = 10 + cw * (mob ? 0.11 : 0.09), xb = 10 + cw * (mob ? 0.43 : 0.37), xC = 10 + cw * (mob ? 0.6 : 0.56), xR = 10 + cw * (mob ? 0.74 : 0.71), xM = 10 + cw * 0.93;
      var WIRE = "#3a4656", HOT = "#c26a0c";
      function wire(pts, hot){ D.line(ctx, pts, hot ? HOT : WIRE, hot ? 3 : 2.2); }
      var pos = u >= 0, cond = ty !== "none" && on;
      /* chemins du courant (sens conventionnel) pour les grains qui circulent */
      var path = null, pathC = null;
      if (ty === "full"){
        /* pont en échelle : branche gauche (xa) et droite (xb), source entre les deux, rails + (haut) et − (bas) */
        var m1 = [xa, ym], m2 = [xb, ym];
        wire([[xa, yT], [xR, yT]], cond); wire([[xa, yB], [xR, yB]], cond);
        wire([[xa, yT], [xa, yB]], false); wire([[xb, yT], [xb, yB]], false);
        var sx = (xa + xb) / 2, sr = Math.min(18, (xb - xa) * 0.18);
        wire([m1, [sx - sr, ym]], cond); wire([[sx + sr, ym], m2], cond);
        D.ball(ctx, xa, ym, 3.5, WIRE); D.ball(ctx, xb, ym, 3.5, WIRE);
        var dU = (yT + ym) / 2, dL = (ym + yB) / 2;
        diode(ctx, xa, dU, -Math.PI / 2, cond && pos, null); diode(ctx, xa, dL, -Math.PI / 2, cond && !pos, null);
        diode(ctx, xb, dU, -Math.PI / 2, cond && !pos, null); diode(ctx, xb, dL, -Math.PI / 2, cond && pos, null);
        [[xa, dU, "D₁"], [xa, dL, "D₃"], [xb, dU, "D₂"], [xb, dL, "D₄"]].forEach(function(q){ var lit = cond && ((q[2] === "D₁" || q[2] === "D₄") ? pos : !pos); D.T(ctx, q[2], q[0] - 14, q[1], {s:11, w:800, c:lit ? "#9a5a08" : D.MUT, a:"right", halo:"#ffffff"}); });
        /* source alternative */
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(sx, ym, sr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.beginPath(); for (i = 0; i <= 20; i++){ var xx = sx - sr * 0.55 + i * sr * 0.055, yy = ym - sr * 0.3 * Math.sin(i / 20 * 6.2832); if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke();
        D.T(ctx, "u_e", sx, ym - sr - 11, {s:12, w:800, c:D.BLUE, halo:"#ffffff"});
        if (cond) path = pos ? [[sx - sr, ym], m1, [xa, yT], [xR, yT], [xR, yB], [xb, yB], m2, [sx + sr, ym]] : [[sx + sr, ym], m2, [xb, yT], [xR, yT], [xR, yB], [xa, yB], m1, [sx - sr, ym]];
      } else {
        /* source verticale à gauche, diode éventuelle sur le rail du haut */
        var sxx = xa, srr = 18;
        wire([[sxx, yT], [sxx, ym - srr]], cond || ty === "none"); wire([[sxx, ym + srr], [sxx, yB]], cond || ty === "none");
        if (ty === "half"){ var xd = (xa + xC) / 2 - 10; wire([[sxx, yT], [xd - 10, yT]], cond); wire([[xd + 10, yT], [xR, yT]], cond); diode(ctx, xd, yT, 0, cond, null); D.T(ctx, "D", xd, yT + 19, {s:11, w:800, c:cond ? "#9a5a08" : D.MUT}); }
        else wire([[sxx, yT], [xR, yT]], true);
        wire([[sxx, yB], [xR, yB]], cond || ty === "none");
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(sxx, ym, srr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.beginPath(); for (i = 0; i <= 20; i++){ var x2 = sxx - srr * 0.55 + i * srr * 0.055, y2 = ym - srr * 0.3 * Math.sin(i / 20 * 6.2832); if (i) ctx.lineTo(x2, y2); else ctx.moveTo(x2, y2); } ctx.stroke();
        D.T(ctx, "u_e", sxx + srr + 8, ym, {s:12, w:800, c:D.BLUE, a:"left", halo:"#ffffff"});
        if (ty === "none" || cond){ var fw = [[sxx, ym - srr], [sxx, yT], [xR, yT], [xR, yB], [sxx, yB], [sxx, ym + srr]]; path = ty === "none" && !pos ? fw.slice().reverse() : fw; }
      }
      /* condensateur (si présent) et charge R */
      if (smooth){
        wire([[xC, yT], [xC, ym - 6]], false); wire([[xC, ym + 6], [xC, yB]], false);
        [[-1, "#c8372d"], [1, D.BLUE]].forEach(function(q){ var yy = ym + q[0] * 6; ctx.fillStyle = D.lin(ctx, 0, yy - 3, 0, yy + 3, [[0, "#8f9aa6"], [0.5, "#e4e9ee"], [1, "#6d7884"]]); ctx.fillRect(xC - 18, yy - 2.5, 36, 5); });
        D.T(ctx, "C", xC - 24, ym - 9, {s:12, w:800, c:D.INK, a:"right"}); if (!mob) D.T(ctx, S.fmt(C.value, 0) + " µF", xC - 24, ym + 9, {s:11, w:700, c:D.MUT, a:"right"});
        if (!cond && ty !== "none") pathC = [[xC, ym - 6], [xC, yT], [xR, yT], [xR, yB], [xC, yB], [xC, ym + 6]];
      }
      var hotR = cond || ty === "none" || !!pathC; wire([[xR, yT], [xR, ym - 22]], hotR); wire([[xR, ym + 22], [xR, yB]], hotR);
      ctx.fillStyle = "#ffffff"; D.rr(ctx, xR - 9, ym - 22, 18, 44, 3); ctx.fill(); ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.stroke();
      D.T(ctx, "R", xR + 15, ym - (mob ? 0 : 9), {s:12, w:800, c:D.INK, a:"left"}); if (!mob) D.T(ctx, S.fmt(R.value, 0) + " Ω", xR + 15, ym + 9, {s:11, w:700, c:D.MUT, a:"left"});
      if (pathC){ wire([[xC, yT], [xR, yT]], true); wire([[xC, yB], [xR, yB]], true); }
      /* grains de courant */
      var gp = path || pathC, spd = path ? 0.55 : 0.3;
      if (gp){ for (i = 0; i < 7; i++){ var pp = D.along(gp, (st.T * spd + i / 7) % 1); ctx.fillStyle = "#e08a1e"; ctx.beginPath(); ctx.arc(pp[0], pp[1], 3.2, 0, 6.2832); ctx.fill(); } }
      /* voltmètre aux bornes de R */
      var vw = mob ? 54 : 66, vx = Math.min(xM - vw / 2, W - 16 - vw), vh = 48;
      if (!mob || true){ D.box(ctx, vx, ym - vh / 2, vw, vh, "#e9edf2", 7); D.lcd(ctx, vx + 5, ym - vh / 2 + 6, vw - 10, 22, S.fmt(uo, 1), 13); D.T(ctx, "u_s (V)", vx + vw / 2, ym + vh / 2 - 9, {s:11, w:800, c:D.MUT}); }
      D.line(ctx, [[xR, yT], [vx + vw / 2, yT], [vx + vw / 2, ym - vh / 2]], "rgba(58,70,86,.55)", 1.3); D.line(ctx, [[xR, yB], [vx + vw / 2, yB], [vx + vw / 2, ym + vh / 2]], "rgba(58,70,86,.55)", 1.3);
      /* état */
      var stTxt = ty === "none" ? "pas de diode : la charge reçoit l'alternatif" : on ? (ty === "full" ? (pos ? "D₁ et D₄ conduisent" : "D₂ et D₃ conduisent") : "la diode conduit") : smooth ? (ty === "half" ? "diode bloquée : C alimente R" : "diodes bloquées : C alimente R") : ty === "half" ? "diode bloquée : u_s = 0" : "diodes bloquées";
      D.T(ctx, stTxt, 22, cy0 + 16, {s:12, w:800, c:on && ty !== "none" ? "#9a5a08" : smooth && !on ? D.BLUE : D.MUT, a:"left"});
      /* ---- oscilloscope ---- */
      var raw0 = ctx._raw, dkS = D.dk(ctx); if (dkS) ctx._raw = true;
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; D.rr(ctx, 10, oy, W - 20, oh, 10); ctx.fillStyle = "#18222c"; ctx.fill(); ctx.restore();
      if (dkS){ D.rr(ctx, 10.5, oy + 0.5, W - 21, oh - 1, 10); ctx.strokeStyle = D.N.edge; ctx.lineWidth = 1; ctx.stroke(); }
      var sl = 10 + 40, sr2 = W - 22, stp = oy + (mob ? 42 : 30), sb = oy + oh - 24, ymax = Um.value * 1.2, Ys = function(v){ return (stp + sb) / 2 - v / ymax * (sb - stp) / 2; }, Xs = function(f0){ return sl + f0 * (sr2 - sl); };
      G = {sl:sl, sr:sr2, oy:oy, oh:oh};
      ctx.strokeStyle = "rgba(160,220,190,.12)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i <= 12; i++){ var gx = Math.round(Xs(i / 12)) + 0.5; ctx.moveTo(gx, stp); ctx.lineTo(gx, sb); } for (i = 0; i <= 4; i++){ var gy = Math.round(stp + (sb - stp) * i / 4) + 0.5; ctx.moveTo(sl, gy); ctx.lineTo(sr2, gy); } ctx.stroke();
      ctx.strokeStyle = "rgba(160,220,190,.28)"; ctx.beginPath(); ctx.moveTo(sl, Math.round(Ys(0)) + 0.5); ctx.lineTo(sr2, Math.round(Ys(0)) + 0.5); ctx.stroke();
      D.T(ctx, mob ? "oscilloscope (ralenti, 3 périodes)" : "oscilloscope (ralenti)", 22, oy + 13, {s:11, w:800, c:"#9fd8b8", a:"left"});
      /* légende avec échantillons de trait */
      var lgy = mob ? oy + 29 : oy + 13, mTxt = "moyenne " + S.fmt(d.mean, 1) + " V", lgw = 3 * 36 + D.tw(ctx, "u_e (entrée)", 11, 800) + D.tw(ctx, "u_s (sortie)", 11, 800) + D.tw(ctx, mTxt, 11, 800), lgx = mob ? 22 : W - 22 - lgw;
      function lg(x, col, dash, w, txt){ D.line(ctx, [[x, lgy], [x + 18, lgy]], col, w, dash); return 24 + D.T(ctx, txt, x + 23, lgy, {s:11, w:800, c:col, a:"left"}) + 12; }
      lgx += lg(lgx, "#f4d35e", [5, 3], 1.8, "u_e (entrée)"); lgx += lg(lgx, "#7dffb0", null, 2.4, "u_s (sortie)"); lg(lgx, "#ff9a88", [6, 4], 1.4, "moyenne " + S.fmt(d.mean, 1) + " V");
      [Um.value, 0, -Um.value].forEach(function(v){ D.T(ctx, S.fmt(v, 0) + " V", sl - 6, Ys(v), {s:11, w:700, c:"#9fd8b8", a:"right"}); });
      for (i = 0; i <= 3; i++) D.T(ctx, (i * 20) + (i === 3 ? " ms" : ""), Xs(i / 3), sb + 12, {s:11, w:700, c:"#9fd8b8", a:i === 3 ? "right" : "center"});
      ctx.save(); ctx.beginPath(); ctx.rect(sl, stp - 4, sr2 - sl, sb - stp + 8); ctx.clip();
      /* trace déjà balayée (vive) et reste de la trace précédente (pâle) */
      function trace(arr, col, a0, a1, w, glow, dash){ ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); if (glow){ ctx.shadowColor = col; ctx.shadowBlur = 6; } ctx.beginPath(); var i0 = Math.round(a0 * (n - 1)), i1 = Math.round(a1 * (n - 1)), stepI = 1; for (var q = i0; q <= i1; q += stepI){ var x = Xs(q / (n - 1)), y = Ys(arr[q]); if (q === i0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } if (i1 > i0){ ctx.lineTo(Xs(i1 / (n - 1)), Ys(arr[i1])); } ctx.stroke(); ctx.shadowBlur = 0; ctx.setLineDash([]); }
      ctx.globalAlpha = 0.3; trace(d.ins, "#f4d35e", st.cur, 1, 1.6, false, [5, 3]); trace(d.pts, "#7dffb0", st.cur, 1, 2, false); ctx.globalAlpha = 1;
      trace(d.ins, "#f4d35e", 0, st.cur, 1.6, false, [5, 3]); trace(d.pts, "#7dffb0", 0, st.cur, 2.4, true);
      /* valeur moyenne */
      ctx.strokeStyle = "rgba(255,154,136,.8)"; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(sl, Ys(d.mean)); ctx.lineTo(sr2, Ys(d.mean)); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      var hx = Xs(st.cur); ctx.strokeStyle = "rgba(230,240,255,.35)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(hx, stp); ctx.lineTo(hx, sb); ctx.stroke();
      D.ball(ctx, hx, Ys(u), 3.5, "#f4d35e"); D.ball(ctx, hx, Ys(uo), 4.5, "#7dffb0");
      ctx._raw = raw0;
      /* ---- carte du haut ---- */
      var ripple = d.mx - d.mn, sub = ty === "none" ? "aucune diode : alternatif, valeur moyenne nulle" : (ty === "full" ? "pont de 4 diodes" : "une diode") + (smooth ? " + condensateur · ondulation " + S.fmt(ripple, 1) + " V" : " · tension redressée, pulsée");
      D.head(ctx, 10, 10, W - 20, ch, "U_{moy} = " + S.fmt(d.mean, 1) + " V", mob ? sub.replace("pont de 4 diodes", "pont").replace(" · tension redressée, pulsée", " · pulsée") : sub, {bs:mob ? 22 : 24, ss:mob ? 11.5 : 13});
      if (!mob && fitR("U_{moy} = " + S.fmt(d.mean, 1) + " V", 24, sub, 13, "U_{max} = 20 V")) D.T(ctx, "U_{max} = " + S.fmt(Um.value, 0) + " V", W - 26, 10 + ch / 2, {s:13, w:800, a:"right", c:D.BLUE});
      var th = ty === "half" ? Um.value / Math.PI : ty === "full" ? 2 * Um.value / Math.PI : 0;
      ro.set(0, S.fmt(d.mean, 2) + " V" + (!smooth ? " (théorie : " + S.fmt(th, 2) + " V)" : "")); ro.set(1, S.fmt(ripple, 2) + " V"); ro.set(2, S.fmt(d.tau * 1000, 0) + " ms"); ro.set(3, "20 ms");
      nt.set(ty === "none" ? "Sans diode, u<sub>s</sub> = u<sub>e</sub> : la valeur moyenne est nulle (autant de positif que de négatif)."
        : !smooth ? (ty === "half" ? "Une seule alternance sur deux passe : valeur moyenne U<sub>max</sub>/π = " + S.fmt(th, 2) + " V." : "Les deux alternances passent, toujours dans le même sens dans R : valeur moyenne 2·U<sub>max</sub>/π = " + S.fmt(th, 2) + " V. Ajoute le condensateur pour lisser.")
        : "τ = R·C = " + S.fmt(d.tau * 1000, 0) + " ms, à comparer à l'intervalle entre deux recharges (" + (ty === "full" ? "10" : "20") + " ms) : ondulation de " + S.fmt(ripple, 2) + " V. Augmente C ou R pour lisser davantage.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dtt){
      st.T += dtt;
      if (st.held > 0){ st.held += dtt; if (st.held > 2.5) st.held = 0; }
      if (!st.scrub && st.held === 0){ st.cur += dtt / SLOW; if (st.cur > 1){ st.cur = 0; if (demo.on){ st.dt++; if (st.dt >= 1){ st.dt = 0; st.di = (st.di + 1) % SEQ.length; apply(SEQ[st.di]); } } } }
      render();
    });
    lp.play();
  }
});
