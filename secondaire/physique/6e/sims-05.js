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
/* Chapitre 5 · Oscillations et vibrations */
/* <v8 p6-c05-masse-ressort> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la masse au bout du ressort, sa courbe x(t) et la formule de la période ; on tire plus loin, on alourdit, on raidit */
var M = D.M, H = 620;
SFA.sim({
  id: "p6-c05-masse-ressort", ch: "c05", tag: "Classique",
  titre: "Masse-ressort : période, graphe et énergie",
  resume: "T = 2π·√(m/k) : la période dépend de m et de k, pas de l'amplitude.",
  but: "Une masse oscille sans frottement au bout d'un ressort. Tire la masse et lâche-la, puis change m et k : lis la période entre deux sommets de la courbe x(t). Passe à la vue « énergies » pour voir l'énergie aller du ressort à la masse, et revenir.",
  aRetenir: "Pour un oscillateur masse-ressort, T = 2π·√(m/k) et f = 1/T. Plus la masse est grande, plus la période augmente ; plus le ressort est raide, plus elle diminue. L'amplitude n'a aucune influence sur T. L'énergie mécanique E = ½·k·A² se conserve : elle passe sans cesse de l'élastique au cinétique.",
  piege: "Doubler l'amplitude ne change pas la période : le chemin est deux fois plus long, mais la masse va deux fois plus vite. Pour doubler T, il faut multiplier la masse par 4 (racine carrée !). Modèle : ressort idéal, sans frottement.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 26.8, T0 = 0, G = {}, drag = false, pris = 0, tau = 0, sg = 1;
    var ms = k.slider("Masse m", 0.1, 2, 0.1, 0.5, "kg", function(){ stop(); }), Ks = k.slider("Raideur k", 5, 100, 5, 20, "N/m", function(){ stop(); }), As = k.slider("Amplitude A (ou tire la masse)", 2, 20, 1, 10, "cm", function(){ stop(); });
    var vue = k.seg("Courbe", [["x", "position x(t)"], ["E", "énergies"]], "x", function(){ demo.stop(); }), vec = k.toggle("Montrer la vitesse v et la force F", true);
    var demo = D.demo(k, function(){ vue.set("x"); drive(0); }), ro = k.readouts(["Période T", "Fréquence f", "Vitesse maximale", "Énergie mécanique"]), nt = D.note(k);
    function stop(){ demo.stop(); tau = 0; sg = 1; }
    /* essais de la démo : [début, A, m, k] ; 0,45 s pour tirer, puis on lâche */
    var ES = [[0, 10, 0.5, 20], [3.2, 10, 0.5, 20], [7.6, 20, 0.5, 20], [12.4, 20, 2, 20], [17.2, 20, 2, 80], [21.8, 10, 0.5, 20]], TIRE = 0.45;
    function numero(t){ var i = 0; ES.forEach(function(e, j){ if (t >= e[0]) i = j; }); return i; }
    function per(m, K){ return 2 * Math.PI * Math.sqrt(m / K); }
    function drive(t){ var e = ES[numero(t)]; As.set(e[1]); ms.set(e[2]); Ks.set(e[3]); tau = Math.max(0, t - e[0] - (e[0] ? TIRE : 0)); sg = 1; }
    var TI = [[0, "Tiré deux fois plus loin : plus lent ?", null],
      [3.2, [["Tiré de 10 cm : "], ["0,99 s", "VE"]], ["un aller-retour complet : c'est la période *T*"]],
      [7.6, [["Tiré de 20 cm : "], ["0,99 s aussi", "VE"]], ["chemin double, mais vitesse double", "chemin double, vitesse double"]],
      [12.4, [["Masse × 4 : "], ["1,99 s", "VE"]], ["plus lourde, elle est plus lente à repartir"]],
      [17.2, [["Ressort 4 fois plus raide : "], ["0,99 s", "VE"]], ["il ramène la masse deux fois plus vite"]],
      [21.8, [["Non : "], ["masse", "BL"], [" et "], ["ressort", "OR"], [" décident"]], ["l'amplitude n'est pas dans la formule"]]];
    c.pointer(function(type, q){ var p = V.pt(q), b = G.b, h = b && p.x > b[0] - 12 && p.x < b[2] + 26 && p.y > b[1] - 12 && p.y < b[3] + 12;
      if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; }
      if (type === "down" && h){ demo.stop(); drag = true; pris = p.x - G.xm; }
      if (drag && (type === "down" || type === "drag")){ var x = D.clamp((p.x - pris - G.cx) / G.sc, -20, 20); sg = x < 0 ? -1 : 1; As.set(Math.max(2, Math.round(Math.abs(x)))); tau = 0; }
      if (type === "up") drag = false; });
    /* ressort : les spires passent devant (trait plein) puis derrière (trait pâle) */
    function ressort(ctx, a, b, y, r, n){ var i, q, N = n * 24, av = [], P = [], L = b - a, e = Math.min(7, L / n * 0.55); function pt(i){ var u = i / N, z = u * n * 2 * Math.PI; return [a + 10 + (L - 20 - e) * u + e * (1 - Math.cos(z)) / 2, y - r * Math.sin(z)]; }
      for (q = 0; q < 2; q++) for (i = 0; i < n; i++){ P = []; for (var j = 0; j <= 12; j++) P.push(pt(i * 24 + j + (q ? -6 : 6))); if (q && i === 0) P = P.slice(6); M.line(ctx, P, q ? "OR" : M.pale(ctx, "OR", 0.45), q ? 2.8 : 2); }
      P = []; for (i = N - 6; i <= N; i++) P.push(pt(i)); M.line(ctx, P, "OR", 2.8); M.line(ctx, [[a, y], [a + 10, y]], "OR", 2.8); M.line(ctx, [pt(N), [b, y]], "OR", 2.8); }
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), m = +ms.value, K = +Ks.value, A = +As.value, w = Math.sqrt(K / m), T = per(m, K), E = 0.5 * K * A * A / 1e4; M.page(ctx, W, H);
      var n0 = numero(t), e = ES[n0], tire = on && n0 && t - e[0] < TIRE, x = sg * A * Math.cos(w * tau), v = -sg * A / 100 * w * Math.sin(w * tau), cache = on && n0 === 0, en = vue.value === "E";
      if (tire){ var p0 = ES[n0 - 1], xp = p0[1] * Math.cos(2 * Math.PI / per(p0[2], p0[3]) * (e[0] - p0[0] - (n0 > 1 ? TIRE : 0))); x = D.lerp(xp, A, D.ease((t - e[0]) / TIRE)); v = 0; }
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.25)); else if (en) M.head(ctx, W, [["Énergie totale : "], [D.nz(E * 1e3, 1) + " mJ"]], drag ? "lâche la masse" : ["elle passe du ressort à la masse, puis revient", "du ressort à la masse, puis retour"]); else M.head(ctx, W, [["Période : "], [D.fx(T, 2) + " s", "VE"]], drag ? "lâche la masse" : ["la même pour toute amplitude, de 2 à 20 cm", "la même pour toute amplitude"]);
      /* formule */
      if (en) M.eq(ctx, [["½ *mv*^{2}", "BL"], [" + ", "EN"], ["½ *kx*^{2}", "OR"], [" = ", "EN"], [D.nz(E * 1e3, 1) + " mJ", "EN"]], W / 2, 122, {s: mob ? 30 : 34, mx: W - 40}); else M.eq(ctx, [["*T*", "VE"], [" = 2π ", "EN"], {q: [{f: [[["*m*", "BL"]], [["*k*", "OR"]]]}]}].concat(cache ? [] : [["  ≈ ", "EN"], [D.fx(T, 2) + " s", "VE"]]), W / 2, 122, {s: mob ? 33 : 37, mx: W - 40});
      /* la masse, le ressort, le mur et le sol gradué */
      var s = 44 + 30 * Math.sqrt(m), yS = 322, x0 = 32, sc = (W - 54 - 138) / 40, cx = x0 + 40 + 20 * sc + 43, xm = cx + x * sc, yb = yS - s, yr = yS - 30, i; G.cx = cx; G.sc = sc; G.xm = xm; G.b = [xm - s / 2, yb, xm + s / 2, yS];
      M.appui(ctx, x0, yS, x0, yS - 108, "EN"); M.sol(ctx, x0, W - 20, yS, "EN");
      M.line(ctx, [[cx, yb - 2], [cx, yS]], "GR", 1.1, [4, 4]);
      for (i = -20; i <= 20; i += 10){ M.line(ctx, [[cx + i * sc, yS], [cx + i * sc, yS + 11]], "EN", 1.6); M.T(ctx, i === 20 ? "20 cm" : i < 0 ? "−" + -i : "" + i, cx + i * sc + (i === 20 ? 12 : 0), yS + 23, {s: 14.5, c: "GR", a: "center"}); }
      ressort(ctx, x0, xm - s / 2, yr, 19, 9);
      M.zone(ctx, function(q){ q.rect(xm - s / 2, yb, s, s); }, "FD", 1); M.zone(ctx, function(q){ q.rect(xm - s / 2, yb, s, s); }, "BL", 0.18); M.line(ctx, [[xm - s / 2, yb], [xm + s / 2, yb], [xm + s / 2, yS], [xm - s / 2, yS], [xm - s / 2, yb]], "BL", 2.4); M.T(ctx, D.nz(m, 1) + " kg", xm, yS - s / 2, {s: 18, c: "BL", a: "center"});
      M.line(ctx, [[xm + s / 2, yS - s / 2], [xm + s / 2 + 5, yS - s / 2]], "EN", 2); M.poi(ctx, xm + s / 2 + 11, yS - s / 2, "EN", 6, !on && !drag ? T0 : null);
      M.T(ctx, "*k* = " + D.nz(K, 0) + " N/m", x0 - 8, 182, {s: mob ? 16 : 17.5, c: "OR"});
      if (vec.value && !drag && !tire){ var F = -K * x / 100, px = mob ? 52 : 78, fv = v / (0.2 * w) * px, fF = F / (K * 0.2) * px, y1 = yb - 14, y2 = yb - 36; if (Math.abs(fF) > 5) M.vec(ctx, xm, y1, xm + fF, y1, "OR", "F", {w: 3, s: 17, dx: fF > 0 ? 12 : -12, dy: 2}); if (Math.abs(fv) > 5) M.vec(ctx, xm, y2, xm + fv, y2, "BL", "v", {w: 3, s: 17, dx: fv > 0 ? 11 : -11, dy: 2}); }
      /* courbe : la position, ou les énergies */
      var Tw = on ? 5 : T < 0.35 ? 1 : T < 0.8 ? 2 : 5, a0 = Math.max(0, tau - 0.9 * Tw), gL = mob ? 52 : 58, gR = W - 34, gT = 396, gB = 566, pas = Tw > 2 ? 1 : Tw > 1 ? 0.5 : 0.25, ec = 1e3 * E, um = ec * 1.18, us = D.nice(ec * 0.4), ax = M.axes(ctx, {L: gL, R: gR, T: gT, B: gB, x0: 0, x1: Tw, y0: en ? 0 : -25, y1: en ? um : 29, xt: [], yt: en ? [0, 1, 2, 3].map(function(j){ return [j * us, D.nz(j * us, 1)]; }).filter(function(q){ return q[0] <= um; }) : [[-20, "−20"], [-10, "−10"], [0, "0"], [10, "10"], [20, "20"]], ny: en ? "énergie (mJ)" : "*x* (cm)"}), X = function(z){ return ax.X(z - a0); };
      for (i = Math.ceil(a0 / pas - 1e-6); i * pas <= a0 + Tw + 1e-6; i++){ var z = i * pas, xx = X(z); if (xx < gL - 0.5) continue; M.line(ctx, [[xx, ax.ay - 3.5], [xx, ax.ay + 3.5]], "EN", 1.2); if (z && xx < gR - 6 || z === Tw) M.T(ctx, D.nz(z, 2) + (i * pas === Tw && !a0 ? " s" : ""), xx, gB + 14, {s: 14.5, c: "GR", a: "center"}); }
      M.T(ctx, "*t*", gR + 12, ax.ay - 14, {s: 17, a: "center"});
      function trace(f, col, lw, fin, dash){ var P = [], i, N = 260, u0 = a0, u1 = Math.min(a0 + Tw, fin); for (i = 0; i <= N; i++){ var u = u0 + (u1 - u0) * i / N; P.push([X(u), ax.Y(f(u))]); } if (u1 > u0) M.line(ctx, P, col, lw, dash); }
      if (!tire && !drag){
        if (!en){ if (on && n0 > 1){ var g = ES[n0 - 1], gw = 2 * Math.PI / per(g[2], g[3]); trace(function(u){ return g[1] * Math.cos(gw * u); }, "GR", 1.3, 99, [4, 4]); }
          trace(function(u){ return sg * A * Math.cos(w * u); }, "EN", 2.8, tau); M.pt(ctx, X(tau), ax.Y(x), "BL", 6.5);
          /* période entre deux sommets, dès que la masse est revenue */
          var d = sg > 0 ? 0 : 0.5, np = Math.ceil(a0 / T - d - 1e-6), ta = (np + d) * T, tb = ta + T; if (tau >= tb && !cache){ var yc = ax.Y(A) - 13; M.line(ctx, [[X(ta), yc - 6], [X(ta), ax.Y(A) - 3]], "VE", 1.2); M.line(ctx, [[X(tb), yc - 6], [X(tb), ax.Y(A) - 3]], "VE", 1.2); var lt = "*T* ≈ " + D.fx(T, 2) + " s", la = X(tb) - X(ta); M.cote(ctx, X(ta), yc, X(tb), yc, M.w(ctx, lt, 17) < la - 30 ? lt : "*T*", "VE", 17); } }
        else { trace(function(){ return ec; }, "EN", 1.8, 99, [6, 4]); trace(function(u){ return ec * Math.pow(Math.cos(w * u), 2); }, "OR", 2.8, tau); trace(function(u){ return ec * Math.pow(Math.sin(w * u), 2); }, "BL", 2.8, tau); M.pt(ctx, X(tau), ax.Y(ec * Math.pow(Math.cos(w * tau), 2)), "OR", 6); M.pt(ctx, X(tau), ax.Y(ec * Math.pow(Math.sin(w * tau), 2)), "BL", 6); } }
      M.leg(ctx, W, 604, en ? [["énergie cinétique", "BL"], ["élastique", "OR"], ["somme", "EN"]] : [["*m* : masse", "BL"], ["*k* : raideur", "OR"], ["*T* : période", "VE"]], mob ? 14.5 : 15.5);
      V.end();
      ro.set(0, D.fx(T, 2) + " s"); ro.set(1, D.fx(1 / T, 2) + " Hz"); ro.set(2, D.fx(A / 100 * w, 2) + " m/s"); ro.set(3, D.nz(E * 1e3, 1) + " mJ");
      nt(on && n0 < 2 ? "T = 2π × √(" + D.nz(m, 1) + "/" + D.nz(K, 0) + ") ≈ " + D.fx(T, 2) + " s quand on tire de 10 cm. Et si on tire de 20 cm ?" : drag ? "Lâche la masse : elle repart du même côté, avec la même période." : "T = 2π × √(" + D.nz(m, 1) + "/" + D.nz(K, 0) + ") ≈ " + D.fx(T, 2) + " s. Amplitude " + D.nz(A, 0) + " cm : elle change la vitesse maximale (" + D.fx(A / 100 * w, 2) + " m/s) et l'énergie, pas la période.", ""); }
    k.draw(rendu); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag) tau += dt; rendu(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c05-masse-ressort> */

/* <v8 p6-c05-pendule> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » avec décor du lieu : ton pendule à côté d'un pendule témoin ; on change la masse, l'angle, la longueur, le lieu, et on voit qui se décale */
var H = 620;
SFA.sim({
  id: "p6-c05-pendule", ch: "c05", tag: "Classique",
  titre: "Le pendule simple : qui compte vraiment ?",
  resume: "T ≈ 2π·√(L/g) : longueur et pesanteur comptent ; masse et (petite) amplitude, non.",
  but: "Deux pendules partent ensemble : le témoin (1 m, 10°, sur Terre) et le tien. Change la masse, l'angle de départ, la longueur ou le lieu, et regarde si le tien se décale. Le mouvement est calculé, pas imposé : compare la vraie période à la formule des petits angles.",
  aRetenir: "Pour les petits angles (moins de ≈ 15°), T = 2π·√(L/g) : indépendant de la masse et de l'amplitude. Il faut une longueur 4 fois plus grande pour doubler T. Sur la Lune (g = 1,62 m/s²), le même pendule bat plus lentement.",
  piege: "La masse n'intervient pas du tout. L'amplitude n'a d'effet qu'aux grands angles : à 60°, la vraie période dépasse la formule d'environ 7 %. La formule T = 2π√(L/g) n'est exacte que pour de petits angles.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.8, T0 = 0, G = {}, drag = false, tau = 0, sg = 1, mem = {};
    var LIEU = {"9.81": ["Terre", "sur Terre"], "1.62": ["Lune", "sur la Lune"], "3.71": ["Mars", "sur Mars"], "24.8": ["Jupiter", "sur Jupiter"]};
    var Ls = k.slider("Longueur L", 0.1, 4, 0.1, 1, "m", stop), pl = k.select("Lieu", [["9.81", "Terre (9,81 m/s²)"], ["1.62", "Lune (1,62 m/s²)"], ["3.71", "Mars (3,71 m/s²)"], ["24.8", "Jupiter (24,8 m/s²)"]], "9.81", stop);
    var As = k.slider("Angle de départ θ₀ (ou tire la boule)", 5, 80, 5, 10, "°", stop), ms = k.slider("Masse du pendule", 0.1, 2, 0.1, 1, "kg", stop);
    var cmp = k.seg("Comparer avec", [["t", "pendule témoin"], ["f", "formule des petits angles"]], "t", function(){ stop(); });
    var demo = D.demo(k, function(){ cmp.set("t"); drive(0); }), ro = k.readouts(["T formule (petits angles)", "T réel", "Écart", "Allers-retours par minute"]), nt = D.note(k);
    function stop(){ demo.stop(); tau = 0; sg = 1; }
    /* pendule réel : une période intégrée une fois (Runge-Kutta, g/L = 1), puis lue dans la table ; période exacte par la moyenne arithmético-géométrique */
    function agm(a, b){ for (var i = 0; i < 30; i++){ var n = (a + b) / 2; b = Math.sqrt(a * b); a = n; } return a; }
    function facteur(a0){ return 1 / agm(1, Math.cos(a0 * Math.PI / 360)); }
    function table(a0){ var key = "p" + a0; if (mem[key]) return mem[key]; var N = 720, per = 2 * Math.PI * facteur(a0), h = per / N, x = a0 * Math.PI / 180, v = 0, R = [x], i, f = function(z){ return -Math.sin(z); }; for (i = 0; i < N; i++){ var k1 = v, l1 = f(x), k2 = v + h / 2 * l1, l2 = f(x + h / 2 * k1), k3 = v + h / 2 * l2, l3 = f(x + h / 2 * k2), k4 = v + h * l3, l4 = f(x + h * k3); x += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); v += h / 6 * (l1 + 2 * l2 + 2 * l3 + l4); R.push(x); } return (mem[key] = R); }
    function per0(L, g){ return 2 * Math.PI * Math.sqrt(L / g); }
    function angle(a0, L, g, t){ var R = table(a0), T = per0(L, g) * facteur(a0), u = ((t / T) % 1) * 720, i = Math.floor(u); return D.lerp(R[i], R[Math.min(720, i + 1)], u - i) * 180 / Math.PI; }
    /* démo : [début, L, lieu, angle, masse] ; 0,5 s pour remettre en place, puis les deux partent ensemble */
    var ES = [[0, 1, "9.81", 10, 1], [3.2, 1, "9.81", 10, 2], [7.2, 1, "9.81", 20, 1], [11.2, 4, "9.81", 10, 1], [17.2, 1, "1.62", 10, 1], [23.2, 1, "9.81", 10, 1]], PR = 0.5;
    function numero(t){ var i = 0; ES.forEach(function(e, j){ if (t >= e[0]) i = j; }); return i; }
    function drive(t){ var e = ES[numero(t)]; Ls.set(e[1]); pl.set(e[2]); As.set(e[3]); ms.set(e[4]); tau = Math.max(0, t - e[0] - (e[0] ? PR : 0)); sg = 1; }
    var BL = "#1a5fa8", GR = "#7b8798", VE = "#0f7a5c", RO = "#c8372d";
    var TI = [[0, "Qu'est-ce qui ralentit un pendule ?", null],
      [3.2, [["Masse × 2 : "], ["rien ne change", VE]], "2,01 s par aller-retour, comme le témoin"],
      [7.2, [["Angle × 2 : "], ["presque rien", VE]], "2,02 s au lieu de 2,01 s"],
      [11.2, [["Fil × 4 : "], ["2 fois plus lent", RO]], "4,02 s au lieu de 2,01 s"],
      [17.2, [["Sur la Lune : "], ["2,5 fois plus lent", RO]], ["4,95 s : la pesanteur y est 6 fois plus faible", "4,95 s : pesanteur 6 fois plus faible"]],
      [23.2, [["La longueur", RO], [" et "], ["la pesanteur", RO]], ["ni la masse, ni l'angle s'il reste petit"]]];
    c.pointer(function(type, q){ var p = V.pt(q), h = G.r && Math.hypot(p.x - G.bx, p.y - G.by) < G.r + 14;
      if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; }
      if (type === "down" && h){ demo.stop(); drag = true; G.px0 = G.px; }
      if (drag && (type === "down" || type === "drag")){ var a = Math.atan2(p.x - G.px, Math.max(1, p.y - G.py)) * 180 / Math.PI; sg = a < 0 ? -1 : 1; As.set(D.clamp(Math.round(Math.abs(a) / 5) * 5, 5, 80)); tau = 0; }
      if (type === "up") drag = false; });
    /* décor du lieu, dans le rectangle [x0 ; x1] × [y0 ; y1] */
    function decor(ctx, g, x0, x1, y0, y1, al){ var w = x1 - x0, yh = y0 + (y1 - y0) * 0.80, i, r = function(n){ var z = Math.sin(n * 127.1 + 3.7) * 43758.5453; return z - Math.floor(z); }; ctx.save(); ctx.globalAlpha *= al; ctx.beginPath(); ctx.rect(x0, y0, w, y1 - y0); ctx.clip();
      function ciel(a, b){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, yh, [[0, a], [1, b]]); ctx.fillRect(x0, y0, w, y1 - y0); }
      function relief(h, n, ph, col){ ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x0, y1); for (var x = x0; x <= x1 + 4; x += 4) ctx.lineTo(x, yh - h * (0.5 + 0.5 * Math.sin(x / n + ph)) - h * 0.35 * Math.sin(x / n * 2.3 + ph * 2)); ctx.lineTo(x1 + 4, y1); ctx.fill(); }
      function sol(a, b, h){ ctx.fillStyle = D.lin(ctx, 0, yh, 0, y1, [[0, a], [1, b]]); ctx.fillRect(x0, yh + (h || 0), w, y1 - yh); }
      if (g === "9.81"){ ciel("#c9e1f5", "#f3f9fd"); relief(34, 62, 0.6, "#c5dccb"); relief(18, 44, 2.4, "#b0d0ad"); sol("#a8cd98", "#8fbc80"); for (i = 0; i < Math.round(w / 62); i++){ var xa = x0 + 26 + i * 62 + 16 * r(i), ht = 13 + 9 * r(i + 9); ctx.fillStyle = "#7c6a52"; ctx.fillRect(xa - 1.4, yh - 4, 2.8, 10); D.disc(ctx, xa, yh - ht * 0.75, ht * 0.62, "#79ae78"); D.disc(ctx, xa - ht * 0.18, yh - ht * 0.95, ht * 0.42, "#93c18f"); } }
      else if (g === "1.62"){ ciel("#0e1526", "#26324a"); for (i = 0; i < w / 7; i++) D.disc(ctx, x0 + r(i + 1) * w, y0 + 14 + r(i + 40) * (yh - y0 - 50), 0.5 + 1.1 * r(i + 80), "rgba(255,255,255," + (0.35 + 0.6 * r(i + 11)).toFixed(2) + ")"); var xt = x1 - 40, yt = y0 + 62; D.disc(ctx, xt, yt, 21, "#3f86cf"); ctx.save(); ctx.beginPath(); ctx.arc(xt, yt, 21, 0, 6.2832); ctx.clip(); [[-9, -8, 9, 6], [5, 2, 8, 10], [-5, 13, 7, 4]].forEach(function(z){ ctx.fillStyle = "#6fae6f"; ctx.beginPath(); ctx.ellipse(xt + z[0], yt + z[1], z[2], z[3], 0.5, 0, 6.2832); ctx.fill(); }); ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(xt + 6, yt + 22, 22, 3.6, 5.3); ctx.stroke(); D.disc(ctx, xt + 15, yt + 7, 23, "rgba(6,12,26,.45)"); ctx.restore(); relief(26, 52, 1.1, "#7f8795"); sol("#b4bac4", "#8f96a3"); [[0.14, 0.34, 20], [0.58, 0.2, 13], [0.84, 0.6, 24], [0.38, 0.75, 16]].forEach(function(z){ var x = x0 + z[0] * w, y = yh + z[1] * (y1 - yh); ctx.fillStyle = "#7d8492"; ctx.beginPath(); ctx.ellipse(x, y, z[2], z[2] * 0.3, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#a2a9b5"; ctx.beginPath(); ctx.ellipse(x, y + z[2] * 0.09, z[2] * 0.86, z[2] * 0.2, 0, 0, 6.2832); ctx.fill(); }); }
      else if (g === "3.71"){ ciel("#eec9a4", "#fbeede"); relief(48, 70, 0.4, "#e0aa82"); relief(22, 40, 2.2, "#d08a5f"); sol("#c8764b", "#a95a35"); for (i = 0; i < w / 34; i++){ var xr = x0 + r(i + 3) * w, yr = yh + 8 + r(i + 23) * (y1 - yh - 14), e = 3 + 6 * r(i + 51); ctx.fillStyle = "#8d4728"; ctx.beginPath(); ctx.ellipse(xr, yr, e, e * 0.55, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#d68f66"; ctx.beginPath(); ctx.ellipse(xr - e * 0.2, yr - e * 0.15, e * 0.6, e * 0.3, 0, 0, 6.2832); ctx.fill(); } }
      else { var B = ["#efe0cc", "#dcb995", "#f4e9da", "#cf9f78", "#ead2b4", "#c98d66", "#f0dfc8", "#d8b08a", "#eee0cd", "#c99873"], n = B.length; for (i = 0; i < n; i++){ var ya = y0 + (y1 - y0) * i / n; ctx.fillStyle = B[i]; ctx.beginPath(); ctx.moveTo(x0, y1); for (var x2 = x0; x2 <= x1 + 4; x2 += 4) ctx.lineTo(x2, ya + 4 * Math.sin(x2 / 23 + i * 1.9) + 2 * Math.sin(x2 / 9 + i)); ctx.lineTo(x1 + 4, y1); ctx.fill(); } ctx.fillStyle = "#c46a47"; ctx.beginPath(); ctx.ellipse(x0 + w * 0.24, y0 + (y1 - y0) * 0.72, 32, 14, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#e6b391"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(x0 + w * 0.24, y0 + (y1 - y0) * 0.72, 38, 19, 0, 0, 6.2832); ctx.stroke(); }
      ctx.restore(); }
    function boule(ctx, x, y, r, col, al){ ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; ctx.shadowColor = "rgba(10,20,40,.35)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; ctx.fillStyle = D.rad(ctx, x - r * 0.36, y - r * 0.4, r * 0.08, r * 1.25, [[0, D.shade(col, 0.62)], [0.35, D.shade(col, 0.16)], [1, D.shade(col, -0.34)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.shadowColor = "transparent"; ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(x - r * 0.38, y - r * 0.5, r * 0.24, r * 0.13, -0.6, 0, 6.2832); ctx.fill(); ctx.restore(); }
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), L = +Ls.value, g = +pl.value, a0 = +As.value, m = +ms.value, n0 = numero(t), e = ES[n0], ep = ES[Math.max(0, n0 - 1)], u = on && n0 ? D.ease((t - e[0]) / PR) : 1, tem = cmp.value === "t";
      var Tf = per0(L, g), Tr = Tf * facteur(a0), Tt = per0(1, 9.81) * facteur(10), rap = Tr / Tt;
      var Lv = D.lerp(on ? ep[1] : L, L, u), mv = D.lerp(on ? ep[4] : m, m, u), th = sg * angle(a0, L, g, tau), tt = tem ? angle(10, 1, 9.81, tau) : sg * a0 * Math.cos(2 * Math.PI / Tf * tau);
      if (u < 1){ var tp = e[0] - ep[0] - (n0 > 1 ? PR : 0); th = D.lerp(angle(ep[3], ep[1], +ep[2], tp), a0, u); tt = D.lerp(angle(10, 1, 9.81, tp), 10, u); }
      /* bandeau */
      if (on && !h[2]){ D.card(ctx, 10, 10, W - 20, 72); D.fit(ctx, h[1], 24, 47, W - 46, {s: mob ? 23 : 27, w: 800, a: "left"}); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.25)); else D.head(ctx, W, [["Période : "], [D.fx(Tr, 2) + " s", BL]], drag ? "lâche la boule" : tem ? (Math.abs(rap - 1) < 0.0005 ? "exactement comme le témoin" : D.fx(rap, 2) + " fois celle du témoin") : [D.fx((Tr / Tf - 1) * 100, 1) + " % de plus que la formule des petits angles", D.fx((Tr / Tf - 1) * 100, 1) + " % de plus que la formule"]);
      /* scène */
      var x0 = 10, x1 = W - 10, y0 = 92, y1 = 404, py = 120, cote = tem && a0 <= 20, xm = cote ? W * 0.72 : W / 2, xt = cote ? W * 0.28 : W / 2, br = 18.6 + 7 * Math.sqrt(mv), place = Math.min(x1 - 8 - xm, xm - x0 - 8) - br, sc = Math.min(250 / (tem ? Math.max(1, Lv) : Math.max(0.4, Lv)), place / Math.max(0.01, Lv * Math.sin(D.lerp(on ? ep[3] : a0, a0, u) * Math.PI / 180)));
      var R = Lv * sc, r = Math.min(br, Math.max(11, R * 0.62)), bx = xm + R * Math.sin(th * Math.PI / 180), by = py + R * Math.cos(th * Math.PI / 180), Rt = (tem ? 1 : Lv) * sc, rt = Math.min(25, Math.max(10, Rt * 0.3)), tx = xt + Rt * Math.sin(tt * Math.PI / 180), ty = py + Rt * Math.cos(tt * Math.PI / 180), lu = pl.value, moi = lu === "1.62" || dk; G.bx = bx; G.by = by; G.r = r; G.px = xm; G.py = py;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 14); ctx.clip();
        var xs = cote ? W / 2 : x0; decor(ctx, "9.81", x0, cote && lu !== "9.81" ? xs : x1, y0, y1, 1); if (on && ep[2] !== "9.81" && u < 1) decor(ctx, ep[2], xs, x1, y0, y1, 1 - u); if (lu !== "9.81") decor(ctx, lu, xs, x1, y0, y1, u);
        if (dk){ ctx.fillStyle = "rgba(8,20,48,.66)"; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); }
        if (cote && lu !== "9.81"){ ctx.globalAlpha = u; ctx.fillStyle = dk ? "#8fa5c4" : "#ffffff"; ctx.fillRect(xs - 1.5, y0, 3, y1 - y0); ctx.globalAlpha = 1; }
        /* poutre et pinces */
        ctx.fillStyle = D.lin(ctx, 0, y0, 0, y0 + 20, dk ? [[0, "#8396b2"], [1, "#4a5b76"]] : [[0, "#eef2f7"], [0.5, "#b9c4d2"], [1, "#8794a6"]]); ctx.fillRect(x0, y0, x1 - x0, 20); ctx.fillStyle = "rgba(10,20,40,.22)"; ctx.fillRect(x0, y0 + 20, x1 - x0, 3);
        (cote ? [xt, xm] : [xm]).forEach(function(x){ ctx.fillStyle = D.lin(ctx, x - 9, 0, x + 9, 0, [[0, "#5d6b7f"], [0.4, "#a9b5c5"], [1, "#465367"]]); D.rr(ctx, x - 9, y0 + 12, 18, 18, 3); ctx.fill(); D.disc(ctx, x, py, 3, "#1d2838"); });
        /* secteur balayé par ton pendule */
        var w0 = a0 * Math.PI / 180, ra = Math.min(R * 0.5, 84), cl = moi ? "#cfe0f6" : "#1a5fa8"; ctx.fillStyle = D.rgba(cl, moi ? 0.16 : 0.12); ctx.beginPath(); ctx.moveTo(xm, py); ctx.arc(xm, py, ra, Math.PI / 2 - w0, Math.PI / 2 + w0); ctx.closePath(); ctx.fill(); D.line(ctx, [[xm, py], [xm, py + R]], D.rgba(cl, 0.55), 1.3, [5, 4]);
        /* témoin, puis le tien */
        D.line(ctx, [[xt, py], [tx, ty]], (cote ? dk : moi) ? "#aab9cf" : "#66738a", 2); boule(ctx, tx, ty, rt, "#98a3b3", cote ? 1 : 0.55);
        D.line(ctx, [[xm, py], [bx, by]], moi ? "#e4edf9" : "#1d2838", 2.4); boule(ctx, bx, by, r, "#2c74c4"); if (r >= 19.4) D.T(ctx, D.nz(m, 1) + " kg", bx, by + 1, {s: m >= 1 ? 14 : 12.5, w: 800, c: "#ffffff"});
        if (!on && !drag) D.appel(ctx, bx, by, r + 2, moi ? "#9cc4ff" : "#1a5fa8", T0);
        if (a0 <= 30 && ra + r + 34 < R) D.T(ctx, a0 + "°", xm + (ra + 15) * Math.sin(w0) + 8, py + Math.max(18, (ra + 12) * Math.cos(w0) - 6), {s: 15, w: 800, c: moi ? "#e4edf9" : "#1a5fa8", a: "left", halo: moi ? "rgba(14,21,38,.7)" : "rgba(255,255,255,.8)"});
        ctx.restore(); });
      /* deux cases : ce qui règle chaque pendule, et sa période */
      var yc = 412, hc = 56, wc = (W - 28) / 2; [[10, tem ? ["témoin : 1 m, Terre"] : ["formule 2π√(L/g)"], tem ? Tt : Tf, GR, "#5f6b7a", tem ? 10 : a0], [18 + wc, ["le tien : " + D.nz(L, 1) + " m, " + LIEU[lu][0]], Tr, BL, BL, a0]].forEach(function(z){ D.card(ctx, z[0], yc, wc, hc, 10); ctx.fillStyle = z[3]; D.rr(ctx, z[0] + 9, yc + 11, 5, hc - 22, 2.5); ctx.fill(); D.fit(ctx, z[1], z[0] + 23, yc + 17, wc - 30, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, D.fx(z[2], 2) + " s", z[0] + 23, yc + 39, {s: 21, w: 800, c: z[4], a: "left"}); D.T(ctx, "θ₀ = " + z[5] + "°", z[0] + wc - 10, yc + 40, {s: 14, w: 700, c: D.MUT, a: "right"}); });
      /* courbe angle(t) */
      var Tw = 6, t00 = Math.max(0, tau - Tw * 0.94), am = Math.max(a0, tem ? 10 : a0) * 1.12; D.card(ctx, 10, 476, W - 20, 134); var gx = [], i; for (i = Math.ceil(t00); i <= t00 + Tw + 1e-6; i++) gx.push([i, i === Math.ceil(t00 + Tw - 1) + (t00 ? 0 : 1) || (!t00 && i === 6) ? i + " s" : "" + i]); var A = D.plot(ctx, {L: 52, R: W - 28, T: 498, B: 586, x0: t00, x1: t00 + Tw, y0: -am, y1: am, xt: gx, yt: [[a0, a0 + "°"], [0, "0"], [-a0, "−" + a0 + "°"]]}); D.T(ctx, "angle au fil du temps", 24, 487, {s: 13, w: 700, c: D.MUT, a: "left"});
      function trace(f, T, col, lw){ var P = [], i, N = 240; for (i = 0; i <= N; i++){ var z = D.lerp(t00, tau, i / N); P.push([A.X(z), A.Y(f(z))]); } D.line(ctx, P, col, lw); }
      if (u >= 1 && !drag){ D.raw(ctx, function(){ trace(function(z){ return tem ? angle(10, 1, 9.81, z) : sg * a0 * Math.cos(2 * Math.PI / Tf * z); }, Tt, dk ? "#62718a" : "#aeb8c6", 5.5); }); trace(function(z){ return sg * angle(a0, L, g, z); }, Tr, BL, 2.8); D.disc(ctx, A.X(tau), A.Y(tt), 6, GR); D.disc(ctx, A.X(tau), A.Y(th), 5.5, BL); }
      V.end();
      ro.set(0, D.fx(Tf, 3) + " s"); ro.set(1, D.fx(Tr, 3) + " s"); ro.set(2, "+ " + D.fx((Tr / Tf - 1) * 100, 1) + " %"); ro.set(3, D.fx(60 / Tr, 1));
      nt(on && n0 === 0 ? "Les deux pendules sont identiques : 1 m, 10°, 1 kg, sur Terre. On va changer le tien, une chose à la fois." : "Petits angles : T = 2π × √(" + D.nz(L, 1) + "/" + D.nz(g, 2) + ") ≈ " + D.fx(Tf, 2) + " s. " + (a0 <= 15 ? "À " + a0 + "°, la vraie période est presque la même." : "À " + a0 + "°, la vraie période est plus longue de " + D.fx((Tr / Tf - 1) * 100, 1) + " %.") + " La masse (" + D.nz(m, 1) + " kg) n'est pas dans la formule.", a0 > 45 ? "warn" : ""); }
    k.draw(rendu); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag) tau += dt; rendu(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c05-pendule> */

/* <v8 p6-c05-amortissement> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : une masse au bout d'un ressort dans un liquide ; la courbe part d'elle, le critère b ? 2√(k·m) vit au-dessus, les temps d'arrêt se comparent dessous, sur le même axe */
var M = D.M, H = 600;
SFA.sim({
  id: "p6-c05-amortissement", ch: "c05", tag: "Amortissement",
  titre: "Oscillations amorties : trois régimes",
  resume: "Liquide trop fluide, trop épais ou juste assez : un seul frottement arrête la masse vite et sans rebond.",
  but: "Une masse pend à un ressort dans un liquide. Attrape-la, écarte-la et lâche-la. Change le frottement b : elle oscille de moins en moins loin, puis, au-delà d'une valeur précise, elle revient sans osciller. Cherche le réglage qui l'arrête le plus vite sans rebond.",
  aRetenir: "Un frottement fluide −b·v dissipe l'énergie : l'amplitude décroît comme e^(−b·t/2m) (enveloppe en pointillés). Si b est faible (b < 2√(k·m)), le mouvement est pseudo-périodique, de pseudo-période un peu plus grande que T₀. Au-delà, il n'y a plus d'oscillation : régime critique (retour le plus rapide sans osciller) puis apériodique (retour lent). Les amortisseurs d'une voiture visent un réglage proche du régime critique.",
  piege: "Frotter plus fort n'arrête pas toujours plus vite : au-delà du régime critique, la masse se traîne. Et l'oscillation ne disparaît pas « d'un coup » : l'amplitude décroît progressivement. Modèle : frottement proportionnel à la vitesse.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 22.8, T0 = 0, G = {}, drag = false, A = 10, tr = -0.3, PUL = 0.3, xT = 10;
    var m = k.slider("Masse m", 0.2, 2, 0.1, 0.5, "kg", rst), K = k.slider("Raideur k", 5, 50, 5, 20, "N/m", rst), b = k.slider("Frottement b", 0, 24, 0.1, 1, "kg/s", rst);
    var env = k.toggle("Enveloppe e^(−bt/2m)", true, stop);
    k.button("Frottement critique", function(){ stop(); b.set(Math.round(20 * Math.sqrt(K.value * m.value)) / 10); tr = -PUL; }, true); k.button("Relâcher à nouveau", function(){ stop(); tr = -PUL; });
    var demo = D.demo(k, function(){ m.set(0.5); K.set(20); env.set(true); A = 10; drive(0); }), ro = k.readouts(["Régime", "Pseudo-période", "Temps d'arrêt (à 5 % près)", "Temps pour amplitude ÷ 2", "b critique 2√(k·m)"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); } } function rst(){ stop(); tr = -PUL; }
    /* démo : frottement et temps écoulé depuis le lâcher */
    var RU = [[0, 0.25, 1], [3.6, 3.9, 1], [9, 9.3, 14], [13.8, 14.6, 6.3], [17.6, 18, 6.3]], iR = 0;
    function drive(t){ for (var i = 0; i < RU.length; i++) if (t >= RU[i][0]) iR = i; var r = RU[iR]; if (Math.abs(b.value - r[2]) > 0.01) b.set(r[2]); tr = t - r[1]; }
    /* [début, titre, sous-titre, mot écrit à la place de la formule] ; « suite » (5e terme) : même titre qui se complète, sans fondu */
    var TI = [[0, ["Ressort : comment l'arrêter", "sans rebond ?"], "Q", ["frottement : ?", "OR"]],
      [3.6, "Liquide fluide ?", "", ["frottement : ?", "OR"]], [6.6, [["Liquide fluide : "], ["2,7 s", "RO"]], "", ["frottement trop faible", "RO"], 1],
      [9, "Liquide très épais ?", "", ["frottement : ?", "OR"]], [11.35, [["Liquide très épais : "], ["2 s", "RO"]], "", ["frottement trop fort", "RO"], 1],
      [13.8, "Juste assez épais ?", "", ["frottement : ?", "OR"]], [15.4, [["Juste assez épais : "], ["0,75 s", "VE"]], "", ["frottement critique", "VE"], 1],
      [17.6, [["Ni trop fluide, ni trop épais", "VE"]], "comme l'amortisseur d'une voiture", ["frottement critique", "VE"]]];
    function q2(ctx, W, L){ var s = W < 420 ? 26 : 31; while (M.w(ctx, L[0], s, "b") > W - 40) s -= 0.5; L.forEach(function(z, i){ M.T(ctx, z, 20, 32 + 34 * i, {s: s, st: "b"}); }); }
    /* solution exacte de m·x'' + b·x' + k·x = 0, lâchée de A sans vitesse */
    var memo = {};
    function model(ms, k0, b0){ var key = [ms, k0, b0].join(), M0 = memo[key]; if (M0) return M0; var w0 = Math.sqrt(k0 / ms), g = b0 / (2 * ms), bc = 2 * Math.sqrt(k0 * ms), r, f, T = NaN, wd = 0;
      if (Math.abs(b0 - bc) < 0.051){ r = "critique"; f = function(t){ return (1 + w0 * t) * Math.exp(-w0 * t); }; }
      else if (g < w0){ wd = Math.sqrt(w0 * w0 - g * g); r = b0 > 0 ? "pseudo-périodique" : "périodique"; T = TAU / wd; f = function(t){ return Math.exp(-g * t) * (Math.cos(wd * t) + g / wd * Math.sin(wd * t)); }; }
      else { var s = Math.sqrt(g * g - w0 * w0), l1 = -g + s, l2 = -g - s; r = "apériodique"; f = function(t){ return (l2 * Math.exp(l1 * t) - l1 * Math.exp(l2 * t)) / (l2 - l1); }; }
      var ts = Infinity, th = Infinity, i, tx = g === 0 ? 0 : r === "critique" ? 8 / w0 : g < w0 ? 8 / g : 5 / (g - Math.sqrt(g * g - w0 * w0)), n = 24000; if (tx){ for (i = n; i > 0; i--) if (Math.abs(f(tx * i / n)) > 0.05){ ts = tx * i / n; break; } th = g < w0 && r !== "critique" ? Math.LN2 / g : 0; if (!th){ for (i = 1; i < n; i++) if (f(tx * i / n) < 0.5){ th = tx * i / n; break; } } }
      return (memo[key] = {w0: w0, g: g, bc: bc, T: T, r: r, f: f, ts: ts, th: th, ev: wd ? Math.sqrt(1 + g * g / wd / wd) : 1}); }
    var TAU = 2 * Math.PI;
    function fen(ts, T){ var L = [1, 2, 4, 6, 10, 20, 40, 100, 200, 400], v = isFinite(ts) ? ts * 1.25 : 5 * T, i = 0; while (i < L.length - 1 && L[i] < v) i++; return L[i]; }
    function sec(v){ return !isFinite(v) ? "jamais" : D.nz(v, v < 1 ? 2 : 1) + " s"; }
    c.pointer(function(type, q){ var p = V.pt(q), h = G.x && Math.hypot(p.x - G.x, p.y - G.y) < G.r + 14; if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; } if (type === "down" && h){ stop(); drag = true; G.d = p.y - G.y; } if (type === "drag" && drag){ xT = D.clamp((G.cy - p.y + G.d) / G.u, -10, 10); if (Math.abs(xT) < 1) xT = xT < 0 ? -1 : 1; } if (type === "down" && drag) xT = D.clamp((G.cy - G.y) / G.u, -10, 10); if (type === "up" && drag){ drag = false; A = Math.round(xT * 2) / 2 || 1; tr = 0; } });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, Z = model(+m.value, +K.value, +b.value), rc = model(+m.value, +K.value, Math.round(20 * Math.sqrt(K.value * m.value)) / 10), tm = on ? 4 : fen(Z.ts, Z.T), vit = tm > 10 ? tm / 8 : 1, ti = Math.max(0, tr) * (on ? 1 : vit), crit = Z.r === "critique", osc = Z.r.indexOf("pério") > 0 && Z.r !== "apériodique", h, big, i;
      M.page(ctx, W, H); if (on){ h = D.titre(t, TI); if (h[2] === "Q") q2(ctx, W, h[1]); else M.head(ctx, W, h[1], h[2], h[4] ? 1 : 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); }
      else M.head(ctx, W, !isFinite(Z.ts) ? [["Sans frottement : "], ["jamais d'arrêt", "RO"]] : crit ? [["Frottement critique : "], [sec(Z.ts), "VE"]] : [[osc ? "Elle oscille : arrêt en " : "Elle se traîne : arrêt en "], [sec(Z.ts), "RO"]], !isFinite(Z.ts) ? "l'amplitude ne change pas" : crit ? ["le retour le plus rapide sans rebond", "vite et sans rebond"] : ["le frottement critique l'arrêterait en " + sec(rc.ts) + ", sans rebond", "critique : " + sec(rc.ts) + ", sans rebond"]);
      /* critère : b comparé à 2√(k·m) ; en démo, le même critère en mots */
      var sg = crit ? (Math.abs(b.value - Z.bc) < 1e-9 ? "=" : "≈") : Z.g < Z.w0 ? "<" : ">"; if (on) M.T(ctx, h[3][0], W / 2, 112, {s: mob ? 22 : 25, st: "i", c: h[3][1], a: "center"}); else M.eq(ctx, [["*b* = " + D.nz(+b.value, 1) + " kg/s", "OR"], ["  " + sg + "  ", "RO"], ["2", "VE"], {q: [["*k* × *m*", "VE"]], c: "VE"}, [D.sg(Z.bc, 1) + D.nz(Z.bc, 1) + " kg/s", "VE"]], W / 2, 108, {s: mob ? 25 : 31, mx: W - 30});
      /* géométrie : la masse et sa courbe sont à la même hauteur */
      var T = 200, B = 426, cy = (T + B) / 2, u = (B - T) / 22, r = D.clamp(13 + 9 * Math.sqrt(m.value), 16, 25), wt = mob ? 82 : 116, xm = (mob ? 12 : 20) + wt / 2, L = xm + wt / 2 + (mob ? 42 : 52), R = W - (mob ? 22 : 30); G.cy = cy; G.u = u;
      var x = drag ? xT : tr < 0 ? A * D.ease(1 + tr / PUL) : A * Z.f(ti), ym = cy - x * u, yc = 163, yl = T - 14, yb = B + 14;
      /* cuve, liquide plus foncé quand il est plus épais */
      var xa = xm - wt / 2, xb = xm + wt / 2, ep = Math.pow(b.value / 24, 0.6); if (b.value > 0){ M.zone(ctx, function(z){ z.rect(xa + 1, yl, wt - 2, yb - yl); }, "OR", 0.08 + 0.50 * ep); M.line(ctx, [[xa, yl], [xb, yl]], "OR", 1.6); }
      M.line(ctx, [[xa, yl - 10], [xa, yb], [xb, yb], [xb, yl - 10]], "EN", 2); M.appui(ctx, xm - wt * 0.36, yc, xm + wt * 0.36, yc, "EN");
      /* ressort */
      var y1 = ym - r, P = [[xm, yc], [xm, yc + 7]], nz = 9, a = mob ? 12 : 15, za = yc + 7, zb = y1 - 6; for (i = 0; i < nz * 2; i++) P.push([xm + (i % 2 ? -a : a), za + (zb - za) * (i + 0.5) / (nz * 2)]); P.push([xm, zb], [xm, y1]); M.line(ctx, P, "EN", 1.8);
      M.cercle(ctx, xm, ym, r, "BL", 2.4, M.pale(ctx, "BL", 0.72)); M.T(ctx, "*m*", xm, ym, {s: 19, c: "BL", a: "center"}); G.x = xm; G.y = ym; G.r = r; if (!on && !drag) M.cercle(ctx, xm, ym, r + 4 + 6 * ((T0 * 0.8) % 1), M.pale(ctx, "BL", (T0 * 0.8) % 1), 2);
      /* graphe */
      var ax = {L: L, R: R, T: T, B: B, x0: 0, x1: tm, y0: -11, y1: 11}, tk = tm / 4, xt = []; for (i = 0; i <= 4; i++) xt.push([i * tk, ""]); M.zone(ctx, function(z){ z.rect(L, cy - Math.abs(A) * 0.05 * u, R - L, Math.abs(A) * 0.1 * u); }, "VE", 0.20);
      var g = M.axes(ctx, {L: L, R: R, T: T, B: B, x0: 0, x1: tm, y0: -11, y1: 11, xt: xt, yt: [[10, "10"], [5, ""], [0, "0"], [-5, ""], [-10, "−10"]], quad: true}); M.T(ctx, "*x* (cm)", L + 10, T - 10, {s: 16}); for (i = 0; i <= 4; i++) M.T(ctx, D.nz(i * tk, 2) + (i === 4 ? " s" : ""), g.X(i * tk) - (i === 4 && tm >= 20 ? 6 : 0), B + 13, {s: 14.5, c: "GR", a: "center"});
      function cb(mo, x1, col, w, dash){ M.courbe(ctx, function(z){ return A * mo.f(z); }, g, 0, x1, col, w, dash, 500); }
      var m1 = model(0.5, 20, 1), m14 = model(0.5, 20, 14), m6 = model(0.5, 20, 6.3), gp = M.pale(ctx, "EN", 0.68), fin = on && iR === 4; if (on && iR >= 2) cb(m1, tm, fin ? M.pale(ctx, "EN", 0.45) : gp, 1.8); if (on && iR >= 3) cb(m14, tm, fin ? M.pale(ctx, "EN", 0.45) : gp, 1.8); if (!on && !crit && isFinite(Z.ts)) cb(rc, tm, M.pale(ctx, "VE", 0.35), 1.8, [5, 4]);
      if (env.value && Z.g > 0 && osc && (!on || iR === 1)){ ctx.save(); if (on) ctx.globalAlpha *= D.u(t, 4.6, 5.2); [1, -1].forEach(function(s){ M.courbe(ctx, function(z){ return s * Math.abs(A) * Z.ev * Math.exp(-Z.g * z); }, g, 0, tm, "OR", 1.6, [6, 5], 200); }); ctx.restore(); }
      var tc = Math.min(ti, tm); if (!drag && tr >= 0){ cb(Z, tc, fin || crit ? "VE" : "BL", 3); M.line(ctx, [[xm + r, ym], [L - 31, ym]], "GR", 1, [3, 4]); M.line(ctx, [[L, ym], [g.X(tc), ym]], "GR", 1, [3, 4]); M.pt(ctx, g.X(tc), ym, fin || crit ? "VE" : "BL", 6); } else M.line(ctx, [[xm + r, ym], [L - 31, ym]], "GR", 1, [3, 4]);
      /* temps d'arrêt : barres sur le même axe de temps que la courbe */
      var yB = 480, LI = on ? [["fluide", m1, 1, "RO"], ["très épais", m14, 2, "RO"], ["juste assez", m6, 3, "VE"]] : crit ? [["critique", Z, 0, "VE"]] : [["ton réglage", Z, 0, "RO"], ["critique", rc, -1, "VE"]]; if (!on || iR > 0) M.T(ctx, on || isFinite(Z.ts) ? "temps d'arrêt" : "temps d'arrêt : jamais", L, yB - 20, {s: 15.5, st: "i", c: "GR"});
      LI.forEach(function(z, j){ var y = yB + 5 + j * 27, ok = on ? iR >= z[2] : true, ts = z[1].ts, v = z[2] === -1 ? ts : on && iR > z[2] || on && iR === 4 ? ts : Math.min(ts, Math.max(0, drag ? 0 : ti)), xe; if (!ok || on && iR === 0) return; M.T(ctx, z[0], L - 12, y, {s: mob ? 15 : 16.5, c: "EN", a: "right"}); xe = g.X(Math.min(v, tm)); M.line(ctx, [[L, y - 8], [L, y + 8]], "EN", 1.4); if (xe - L > 2) D.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, M.pale(ctx, z[3], 0.25)); ctx.fillRect(L, y - 6, xe - L, 12); }); if (isFinite(ts) && v >= ts - 1e-9) M.T(ctx, sec(ts), Math.min(xe + 8, R + (mob ? 18 : 26) - M.w(ctx, sec(ts), 17, "b")), y, {s: 17, st: "b", c: z[3]}); });
      M.leg(ctx, W, mob ? 571 : 577, [["bande verte : arrêtée, à 5 % près", "VE"]].concat(!on && vit > 1 ? [["film accéléré " + D.nz(vit, 1) + " fois", "GR"]] : on && iR !== 1 ? [] : !env.value || !osc ? [["*b* : frottement du liquide", "OR"]] : [["pointillés : amplitude", "OR"]]), mob ? 15 : 16);
      V.end();
      var hid = on && t < 6.6, hs = on && ti < Z.ts; ro.set(0, hid ? "?" : Z.r); ro.set(1, hid ? "?" : isNaN(Z.T) ? "pas d'oscillation" : D.fx(Z.T, 2) + " s"); ro.set(2, hid || hs ? "?" : sec(Z.ts)); ro.set(3, hid ? "?" : isFinite(Z.th) ? D.fx(Z.th, 2) + " s" : "jamais"); ro.set(4, D.fx(Z.bc, 2) + " kg/s");
      nt((crit ? "b ≈ 2√(k·m) : régime critique, le retour le plus rapide sans osciller." : Z.g < Z.w0 ? "b < 2√(k·m) : la masse oscille" + (b.value > 0 ? ", et son amplitude est divisée par 2 toutes les " + D.fx(Math.LN2 / Z.g, 2) + " s." : " sans fin, faute de frottement.") : "b > 2√(k·m) : plus d'oscillation, mais le retour est d'autant plus lent que le frottement est grand.") + " Exemple : m = " + D.nz(m.value, 1) + " kg, k = " + D.nz(K.value, 0) + " N/m.", crit ? "ok" : ""); G.fin = tm / vit + 1.4; }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag){ tr += dt; if (G.fin && tr > G.fin) tr = -PUL; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c05-amortissement> */

/* <v8 p6-c05-resonance> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » que l'on tourne : un moteur à excentrique secoue le haut d'un ressort ; la masse descend dans un vase vide, d'eau ou d'huile ; dessous, la courbe de résonance se trace */
var Q = D.Q, H = 620, KK = 80, F0 = 2, LIM = 20;
SFA.sim({
  id: "p6-c05-resonance", ch: "c05", tag: "Résonance",
  titre: "Résonance : trouve la fréquence qui fait tout bouger",
  resume: "Un oscillateur excité à sa fréquence propre atteint une grande amplitude, d'autant plus que l'amortissement est faible.",
  but: "Un moteur secoue le haut du ressort de 2,5 cm seulement, à la fréquence f. Glisse le point sur la courbe pour changer f et regarde la masse. Change aussi la masse (donc f₀) et l'amortissement. Au-delà de 20 cm, la structure cède ! Glisse la maquette pour la tourner.",
  aRetenir: "Quand la fréquence de l'excitation f est proche de la fréquence propre f₀ = (1/2π)·√(k/m), l'amplitude est maximale : c'est la résonance. Moins il y a d'amortissement, plus le pic est haut et étroit. En dessous de f₀, la masse suit le moteur ; au-dessus, elle ne suit presque plus. Le retard du mouvement sur l'excitation passe de 0° à 180° en traversant f₀.",
  piege: "La résonance « casse » seulement si l'amplitude dépasse ce que la structure supporte et si l'amortissement est faible. Le pont de Tacoma (1940), souvent cité en exemple, s'est surtout effondré par un flottement aéroélastique (le vent entretenait les oscillations), pas par une simple excitation à fréquence fixe. Modèle : régime permanent.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28.4, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), ph = 0;
    var fs = k.slider("Fréquence du moteur f (ou glisse sur la courbe)", 0.2, 4, 0.05, 0.5, "Hz", stop), ms = k.slider("Masse m (k = 80 N/m)", 0.5, 2, 0.1, 0.5, "kg", stop), qs = k.seg("Amortissement", [["10", "Faible (Q = 10)"], ["3", "Moyen (Q = 3)"], ["1.2", "Fort (Q = 1,2)"]], "10", stop);
    var demo = D.demo(k, function(){ orb.remet(); drive(0); }), ro = k.readouts(["Fréquence propre f₀", "Amplitude de la masse", "Amplitude ÷ secousse du moteur", "Retard sur le moteur"]), nt = D.note(k);
    function stop(){ if (demo.on){ fs.set(Math.round(fs.value * 20) / 20); } demo.stop(); }
    function amp(f, m, q){ var w0 = Math.sqrt(KK / m), w = 2 * Math.PI * f, b = Math.sqrt(KK * m) / q; return {A: F0 / m / Math.sqrt(Math.pow(w0 * w0 - w * w, 2) + Math.pow(b * w / m, 2)) * 100, r: Math.atan2(b * w / m, w0 * w0 - w * w)}; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ ms.set(0.5); fs.set(va(t, [[7, 0.5], [9.6, 2], [13.8, 2], [15.6, 4], [18.2, 4], [18.6, 2], [27.9, 2], [28.4, 0.5]])); qs.set(t >= 18.2 && t < 23 ? "3" : "10"); }
    var TI = [[0, "Petite secousse, gros dégâts ?", null],
      [3.2, [["Moteur lent : "], ["2,7 cm", "#1a5fa8"]], "la masse suit le moteur, sans plus"],
      [7, "On accélère le moteur", null],
      [9.6, [["Au bon rythme : "], ["25 cm", "#c8372d"]], ["10 fois la secousse du moteur : la limite est dépassée", "10 fois la secousse : limite dépassée"]],
      [13.8, "Trop vite : elle ne suit plus", null],
      [18.2, [["Dans l'eau : "], ["7,5 cm", "#0f7a5c"]], "même rythme, mais l'eau freine la masse"],
      [23, [["Oui, "], ["au rythme propre", "#c8372d"], [" de la masse"]], ["chaque poussée arrive au bon moment et s'ajoute", "chaque poussée arrive au bon moment"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 14 && p.y < A.B + 22; if (orb.geste(type, p, h || p.y > 412)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < 412 ? "grab" : "default"; return; }
      if (type === "down" && h) drag = true; if (drag && (type === "down" || type === "drag")){ var f = D.clamp(Math.round(A.ix(p.x) * 20) / 20, 0.2, 4); stop(); fs.set(f); } if (type === "up") drag = false; });
    /* échelle de la maquette : 1 unité = 75 cm ; la masse au repos est à z = ZR */
    var U = 1 / 75, ZR = 0.88, ZB = 1.66, BP = 0.03;
    function ressort(x, W, z0, z1, r, n){ var N = n * 20, i, q, P, dk = W.n; function pt(i){ var u = i / N, g = u * n * 2 * Math.PI, e = Math.min(1, u * 12, (1 - u) * 12); return W.I(r * e * Math.sin(g), BP + r * e * Math.cos(g), D.lerp(z0, z1, u)); }
      for (q = 0; q < 2; q++) for (i = 0; i <= n; i++){ P = []; for (var j = -5; j <= 5; j++){ var m = i * 20 + (q ? 0 : 10) + j; if (m >= 0 && m <= N) P.push(pt(m)); } if (P.length > 1) D.line(x, P, q ? (dk ? "#dfe8f5" : "#56657c") : (dk ? "#70809a" : "#a9b4c4"), W.S * (q ? 0.030 : 0.024)); } }
    function disque(x, W, a, b, z, r, col){ var P = [], i; for (i = 0; i < 40; i++) P.push([a + r * Math.cos(i * Math.PI / 20), b, z + r * Math.sin(i * Math.PI / 20)]); W.poly(x, P, col); }
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), f = +fs.value, m = +ms.value, q = +qs.value, f0 = Math.sqrt(KK / m) / (2 * Math.PI), R = amp(f, m, q), A = R.A, casse = A > LIM, RG = "#c8372d", BL = "#1a5fa8", na = function(v){ return D.nz(v, 1); };
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.25)); else Q.head(ctx, W, [["Amplitude : "], [na(A) + " cm", casse ? RG : BL]], casse ? "au-delà de 20 cm, la structure cède" : Math.abs(f - f0) < 0.1 * f0 ? "résonance : le moteur est au bon rythme" : f < f0 ? "moteur trop lent pour la résonance" : "moteur trop rapide : la masse ne suit plus");
      var SS = Math.min(W / 2.94, 114), Y = Q.cadre(SS, W / 2, 308, dk, orb, [[-1.2, -0.55, -0.12], [1.2, -0.55, -0.12], [1.2, 0.55, -0.12], [-1.2, 0.55, -0.12], [-0.6, 0, 1.96], [0.6, 0, 1.96]], W, 84, 404), I = Y.I;
      var x = D.clamp(A, 0, 26) * Math.sin(ph - R.r) * U, zm = ZR + x, hm = 0.11 + 0.10 * m, rm = 0.155, xs = F0 / KK * 100 * U, zt = 1.50 + xs * Math.sin(ph), jit = casse ? 0.010 * Math.sin(T0 * 47) : 0, met = dk ? "#8fa5c4" : "#b4c0cf";
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d" + SS.toFixed(1) + Y.CX.toFixed(1) + Y.S.toFixed(2), function(z){ Y.socle(z, -1.15, 1.15, -0.5, 0.5, {sol: "parquet", ep: 0.12}); });
        Y.trie(ctx, [
          /* alimentation du moteur : boîtier, bouton, voyant, câble */
          [-0.86, 0.05, function(){ Y.ombre(ctx, -0.84, 0.1, 0.24, 0.2); D.line(ctx, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function(i){ var u = i / 8; return I(D.lerp(-0.80, -0.54, u), D.lerp(-0.1, -0.1, u), 0.30 + 0.08 * Math.sin(u * 3.1)); }).concat([I(-0.54, -0.1, 0.4), I(-0.54, -0.1, ZB + 0.1), I(-0.14, -0.1, ZB + 0.16)]), dk ? "#0c1526" : "#2b3646", 2.2); Y.boite(ctx, -1.04, -0.12, 0, 0.40, 0.34, 0.30, dk ? "#2c4468" : "#3f5d86"); Y.poly(ctx, [[-1.0, 0.22, 0.14], [-0.80, 0.22, 0.14], [-0.80, 0.22, 0.25], [-1.0, 0.22, 0.25]], "#0d2b22"); for (var i = 0, L = []; i <= 16; i++) L.push(I(-0.985 + 0.17 * i / 16, 0.22, 0.195 + 0.035 * Math.sin(i * 0.8 * (0.5 + f / 2) - ph))); D.line(ctx, L, "#4fe3a1", 1.5); disque(ctx, Y, -0.71, 0.222, 0.19, 0.04, "#e9eef5"); var g = -2.3 * (f - 2) / 1.8 + 1.57; D.line(ctx, [I(-0.71, 0.224, 0.19), I(-0.71 + 0.036 * Math.cos(g), 0.224, 0.19 + 0.036 * Math.sin(g))], "#c8372d", 2); disque(ctx, Y, -0.94, 0.222, 0.07, 0.016, casse ? "#ff5a3c" : "#4fe3a1"); }],
          /* masses de rechange */
          [0.86, 0.1, function(){ Y.ombre(ctx, 0.84, 0.05, 0.16, 0.2); Y.cyl(ctx, 0.84, 0.05, 0, 0.13, 0.13, dk ? "#3d6aa6" : "#3f7fc4"); Y.cyl(ctx, 0.84, 0.05, 0.13, 0.10, 0.09, dk ? "#3d6aa6" : "#3f7fc4"); Y.cyl(ctx, 0.84, 0.05, 0.22, 0.02, 0.06, met); Y.ombre(ctx, 0.92, 0.33, 0.1, 0.2); Y.cyl(ctx, 0.92, 0.33, 0, 0.08, 0.09, dk ? "#3d6aa6" : "#3f7fc4"); Y.cyl(ctx, 0.92, 0.33, 0.09, 0.016, 0.05, met); }],
          /* portique : pieds, montants */
          [-0.54, -0.07, function(){ montant(-0.54); }], [0.54, -0.07, function(){ montant(0.54); }],
          /* règle graduée, dans le plan de la masse */
          [0.33, BP, function(){ var a = 0.27, b = 0.37, z0 = ZR - 30 * U, z1 = ZR + 30 * U, i; Y.boite(ctx, a + 0.02, BP - 0.02, 0, 0.06, 0.02, z0, met); function bande(u, v, col){ Y.poly(ctx, [[a, BP, ZR + u * U], [b, BP, ZR + u * U], [b, BP, ZR + v * U], [a, BP, ZR + v * U]], col); } bande(-30, 30, dk ? "#dbe5f2" : "#ffffff"); bande(LIM, 30, "#f3a79b"); bande(-30, -LIM, "#f3a79b"); var e = Math.min(A, 30); bande(-e, e, casse ? "#e0452f" : "#8dbdf0"); for (i = -30; i <= 30; i += 5) D.line(ctx, [I(a, BP, ZR + i * U), I(a + (i % 10 ? 0.035 : 0.06), BP, ZR + i * U)], "#33445c", i % 10 ? 1 : 1.6); D.line(ctx, [I(a, BP, z0), I(b, BP, z0), I(b, BP, z1), I(a, BP, z1), I(a, BP, z0)], "#5f6b7a", 1.2); }],
          /* vase, disque d'amortissement, masse, ressort, aiguille */
          [0.001, BP, function(){ var liq = q > 5 ? null : q > 2 ? "#5bb4e6" : "#e0a53f", zd = zm - hm / 2 - 0.36; Y.ombre(ctx, 0, BP, 0.26, 0.2); Y.verre(ctx, 0, BP, 0, 0.215, 0.74, liq ? 0.62 : 0, liq, function(){ ctx.save(); ctx.globalAlpha = liq ? 0.75 : 1; Y.cyl(ctx, 0, BP, Math.max(0.03, zd), 0.14, 0.02, dk ? "#9fb0c8" : "#7c8a9d"); ctx.restore(); }); Y.tige(ctx, [0, BP, Math.max(0.05, zd + 0.02)], [0, BP, zm - hm / 2], 0.022, met);
            Y.cyl(ctx, 0, BP, zm - hm / 2, rm, hm, casse ? "#d8432e" : dk ? "#3f7fd0" : "#2f74c0"); D.line(ctx, [I(rm, BP, zm), I(0.28, BP, zm)], "#e0452f", 2.6); var pc = I(0.285, BP, zm); D.disc(ctx, pc[0], pc[1], 2.6, "#e0452f"); Y.cyl(ctx, 0, BP, zm + hm / 2, 0.022, 0.05, met); ressort(ctx, Y, zm + hm / 2 + 0.05, zt, 0.085, 10); }],
          /* traverse, moteur, excentrique, bielle */
          [0.002, BP + 0.002, function(){ Y.boite(ctx, -0.60 + jit, -0.12, ZB - 0.09, 1.20, 0.10, 0.09, met); Y.boite(ctx, -0.14 + jit, -0.26, ZB, 0.28, 0.23, 0.24, dk ? "#a8671c" : "#e58a2b"); for (var i = 0; i < 4; i++) D.line(ctx, [I(0.14 + jit, -0.23 + i * 0.05, ZB + 0.04), I(0.14 + jit, -0.23 + i * 0.05, ZB + 0.20)], dk ? "#6d410f" : "#b0620f", 1.6); disque(ctx, Y, jit, BP - 0.02, ZB + 0.12, 0.125, dk ? "#3a475c" : "#4b5a70"); disque(ctx, Y, jit, BP - 0.01, ZB + 0.12, 0.108, dk ? "#c3cfe0" : "#e3e9f1"); for (i = 0; i < 3; i++){ var g = ph + i * 2.0944; D.line(ctx, [I(jit + 0.03 * Math.cos(g), BP, ZB + 0.12 + 0.03 * Math.sin(g)), I(jit + 0.1 * Math.cos(g), BP, ZB + 0.12 + 0.1 * Math.sin(g))], dk ? "#7c8aa0" : "#a2aebd", 3); }
            var px = jit + xs * Math.cos(ph), pz = ZB + 0.12 + xs * Math.sin(ph); Y.tige(ctx, [px, BP + 0.01, pz], [0, BP + 0.01, zt], 0.022, dk ? "#dfe8f5" : "#56657c"); var pp = I(px, BP + 0.012, pz); D.disc(ctx, pp[0], pp[1], 4.2, "#e0452f"); D.disc(ctx, pp[0] - 1, pp[1] - 1, 1.5, "#ffd3c8"); }]]); });
      function montant(a){ Y.ombre(ctx, a, -0.07, 0.13, 0.18); Y.boite(ctx, a - 0.11, -0.17, 0, 0.22, 0.20, 0.03, met); Y.boite(ctx, a - 0.04 + jit * 0.5, -0.11, 0.03, 0.08, 0.08, ZB - 0.12, met); [-0.085, 0.085].forEach(function(d){ var p = I(a + d, 0.005, 0.03); D.disc(ctx, p[0], p[1], 1.9, dk ? "#2c3c55" : "#5f6b7a"); }); }
      /* graduations et étiquettes */
      [[LIM, "20 cm", RG], [0, "0", "#10305c"], [-LIM, "20 cm", RG]].forEach(function(z){ var p = I(0.37, BP, ZR + z[0] * U); D.T(ctx, z[1], p[0] + 5, p[1] + 1, {s: 12.5, w: 800, c: z[2], a: "left", halo: dk ? "rgba(12,24,48,.8)" : "rgba(200,222,243,.85)", hw: 3}); });
      var pm = I(-rm, BP, ZR), pe = I(0.14, -0.15, ZB + 0.14), g1 = mob ? 14 : 15.5; Q.tag(ctx, pm[0] - (mob ? 66 : 92), pm[1] - 4, [["± " + na(A) + " cm", casse ? RG : BL, g1 + 2]], pm[0] - 4, pm[1], W); Q.tag(ctx, pe[0] + (mob ? 74 : 98), Math.max(104, pe[1] + 2), [["moteur ± 2,5 cm", "#a85a00", g1 - 1], [D.nz(f, on ? 1 : 2) + (f < 2 ? " tour/s" : " tours/s"), "#10305c", g1 - 1]], pe[0] + 2, pe[1], W);
      if (!SFA.studio) orb.conseil(ctx, 92, 394, T0);
      /* carte : courbe de résonance, tracée au fur et à mesure dans la démo */
      var y0 = 412; Q.carte(ctx, 14, y0, W - 28, H - y0 - 12); var B = G.A = D.plot(ctx, {L: 50, R: W - 34, T: y0 + 36, B: H - 50, x0: 0, x1: 4, y0: 0, y1: 30, xt: [[0, "0"], [1, "1"], [2, "2"], [3, "3"], [4, "4"]], yt: [[0, "0"], [10, "10"], [20, "20"], [30, "30"]]});
      D.T(ctx, "amplitude de la masse (cm)", 28, y0 + 16, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, mob ? "tours par seconde (Hz)" : "rythme du moteur : tours par seconde (Hz)", B.R + 4, B.B + 27, {s: 14, w: 700, c: D.MUT, a: "right"});
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(224,69,47,.16)" : "rgba(224,69,47,.10)"; ctx.fillRect(B.L, B.T, B.R - B.L, B.Y(LIM) - B.T); }); D.line(ctx, [[B.L, B.Y(LIM)], [B.R, B.Y(LIM)]], RG, 1.6, [6, 4]); D.T(ctx, "la structure cède", B.R - 4, B.Y(LIM) - 11, {s: 14, w: 800, c: RG, a: "right"});
      var fin = on && t < 15.6 ? Math.max(f, 0.5) : 4, d2 = on ? D.u(t, 9.6, 10) : 1;
      function courbe(qq, col, lw, dash, b){ var P = [], z; for (z = 0.02; z < b; z += 0.02) P.push([B.X(z), B.Y(Math.min(30, amp(z, m, qq).A))]); P.push([B.X(b), B.Y(Math.min(30, amp(b, m, qq).A))]); D.line(ctx, P, col, lw, dash); }
      if (q < 10) courbe(10, D.MUT, 1.6, [4, 4], 4); courbe(q, BL, 3.2, null, fin);
      if (d2 > 0){ ctx.save(); ctx.globalAlpha *= d2; D.line(ctx, [[B.X(f0), B.T], [B.X(f0), B.B]], D.GREEN, 1.6, [4, 4]); var dr = B.X(f0) + 8, tf = "f₀ ≈ " + D.fx(f0, 2) + " Hz"; D.T(ctx, tf, B.X(f0) < B.L + 90 ? dr : B.X(f0) - 8, B.T + 9, {s: 14.5, w: 800, c: D.GREEN, a: B.X(f0) < B.L + 90 ? "left" : "right"}); ctx.restore(); }
      var px = B.X(f), py = B.Y(Math.min(30, A)); if (!on) D.appel(ctx, px, py, 9, BL, T0); D.dot(ctx, px, py, casse ? RG : BL, 7.5);
      V.end();
      ro.set(0, D.fx(f0, 2) + " Hz"); ro.set(1, D.fx(A, 1) + " cm"); ro.set(2, "× " + D.fx(A / 2.5, 1)); ro.set(3, D.fx(R.r * 180 / Math.PI, 0) + " °");
      nt(on && t < 9.6 ? "Le moteur déplace le haut du ressort de 2,5 cm de part et d'autre. Regarde ce que devient l'amplitude de la masse quand il accélère." : casse ? "Le moteur tourne au rythme propre de la masse : chaque poussée ajoute de l'énergie. L'amplitude dépasse 20 cm, la structure est en danger." : Math.abs(f - f0) < 0.1 * f0 ? "Le moteur est au rythme propre, mais l'amortissement dissipe l'énergie de chaque poussée : l'amplitude reste à " + D.fx(A, 1) + " cm." : f < f0 ? "Moteur plus lent que f₀ : la masse suit le haut du ressort, presque sans amplification." : "Moteur plus rapide que f₀ : la masse n'a pas le temps de suivre, l'amplitude chute.", casse ? "bad" : ""); }
    k.draw(rendu); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } ph = (ph + 2 * Math.PI * fs.value * dt) % (2 * Math.PI); rendu(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c05-resonance> */

