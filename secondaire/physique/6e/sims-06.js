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
/* Chapitre 6 · Ondes mécaniques */
/* <v8 p6-c06-corde-onde> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : vibreur, corde tressée, amortisseur, poulie et masse ; bleu = célérité, vert = longueur d'onde, orange = fréquence (le vibreur), rouge = le point M */
var M = D.M, H = 620, TAU = 2 * Math.PI, LM = 12, N2 = function(v){ return D.nz(v, 2); };
SFA.sim({
  id: "p6-c06-corde-onde", ch: "c06", tag: "Classique",
  titre: "Une onde sur une corde : v = λ·f",
  resume: "Longueur d'onde, fréquence, célérité : la corde ne bouge que sur place, l'onde avance.",
  but: "Regarde le point rouge M : il monte et descend sur place, l'onde avance. Glisse l'anneau vert pour changer la longueur d'onde, M le long de la corde, ou tire sur la masse pour tendre la corde. Passe en onde longitudinale pour voir compressions et dilatations.",
  aRetenir: "Une onde progressive transporte de l'énergie sans transporter de matière : chaque point oscille autour de sa position de repos. Relation fondamentale : v = λ·f. La célérité v est fixée par le milieu (ici v = √(T/μ)) ; si on augmente la fréquence, c'est la longueur d'onde qui diminue. Transversale : déformation perpendiculaire à la propagation ; longitudinale : déformation parallèle (son, ressort).",
  piege: "Changer la fréquence ne change pas la vitesse de l'onde dans la corde : λ s'adapte. Et la matière ne voyage pas : suis le point rouge, il reste à sa place. Dessin : l'amplitude est exagérée.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 29, TT = 0, time = 0, G = {h: []}, drag = null, seg = [], xu = 2.8 / 12, debut = true;
    var typ = k.seg("Type d'onde", [["tr", "Transversale"], ["lo", "Longitudinale"]], "tr", stop), f = k.slider("Fréquence f", 0.5, 4, 0.1, 1, "Hz", stop), Tn = k.slider("Tension T de la corde", 1, 20, 1, 4, "N", stop), mu = k.slider("Masse linéique μ", 0.05, 0.5, 0.05, 0.2, "kg/m", stop), A = k.slider("Amplitude A", 1, 5, 0.5, 3, "cm", stop);
    var demo = D.demo(k, function(){ typ.set && typ.set("tr"); mu.set(0.2); A.set(3); xu = 2.8 / 12; drive(0); }), ro = k.readouts(["Célérité v = √(T/μ)", "Longueur d'onde λ = v/f", "Période 1/f", "Contrôle λ·f"]), nt = D.note(k);
    /* ---- histoire du vibreur : chaque tronçon garde sa fréquence et sa célérité ; un changement se propage le long de la corde ---- */
    function troncon(t){ var L = seg, i = L.length - 1; while (i > 0 && L[i].t > t) i--; return L[i]; }
    function ajoute(t, v, fr){ if (!seg.length){ seg.push({t: t, X: 0, p: 0, v: v, f: fr}); return; } var s = seg[seg.length - 1]; if (Math.abs(s.v - v) < 1e-9 && Math.abs(s.f - fr) < 1e-9) return; seg.push({t: t, X: s.X + s.v * (t - s.t), p: s.p + TAU * s.f * (t - s.t), v: v, f: fr}); if (seg.length > 60){ seg.shift(); debut = false; } }
    /* instant où le vibreur a émis ce qui passe en x à l'instant t ; phase à cet instant (null : rien n'est encore arrivé) */
    function emis(x, t){ var s = troncon(t), X = s.X + s.v * (t - s.t) - x, i = seg.length - 1; while (i > 0 && (seg[i].X > X || seg[i].t > t)) i--; return seg[i].t + (X - seg[i].X) / seg[i].v; }
    function phase(x, t){ var z = emis(x, t), s = seg[0]; if (debut && z < 0) return null; if (z > s.t) s = troncon(z); return s.p + TAU * s.f * (z - s.t); }
    function depl(x, t){ var p = phase(x, t); if (p === null) return 0; return Math.sin(p) * (debut ? D.ease(p / (TAU * 0.25)) : 1); }
    function cel(){ return Math.sqrt(Tn.value / mu.value); }
    function stop(){ arret(); regle(); }
    function arret(){ if (!demo.on) return; demo.stop(); seg = seg.filter(function(s){ return s.t <= time; }); }
    function regle(){ ajoute(time, cel(), +f.value); TT = 2; }
    function drive(t){ var v1 = Math.sqrt(20), v2 = Math.sqrt(80); time = t; debut = true; seg = [{t: 0, X: 0, p: 0, v: v1, f: 1}, {t: 13, X: 13 * v1, p: TAU * 13, v: v1, f: 2}, {t: 19.8, X: 19.8 * v1, p: TAU * 26.6, v: v2, f: 2}]; f.set(t < 13 ? 1 : 2); Tn.set(t < 19.8 ? 4 : 16); }
    var TI = [[0, "La corde avance-t-elle avec l'onde ?"],
      [3, [["L'onde avance, "], ["*M* reste là", "RO"]], ["le point rouge monte et descend"]],
      [7.8, [["Longueur d'onde : "], ["*λ* ≈ 4,47 m", "VE"]], ["*M* et *M*′ bougent ensemble"]],
      [12.8, [["On double la "], ["fréquence", "OR"]]],
      [14.6, [["Longueur d'onde divisée par 2", "VE"]], ["la célérité reste 4,47 m/s"]],
      [19.6, [["Corde 4 fois plus tendue : "], ["*v* × 2", "BL"]]],
      [24.2, "L'onde avance, pas la corde", ["et toujours *v* = *λ* × *f*"]]];
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 28; G.h.forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } }); TT = 3;
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ arret(); regle(); drag = best; G.y0 = p.y; G.t0 = +Tn.value; }
      if (type === "drag" && drag){ if (drag === "m") xu = D.clamp((p.x - G.x0) / G.px / LM, 0.05, 0.93); if (drag === "l"){ f.set(D.clamp(Math.round(cel() / Math.max(0.3, (p.x - G.x0) / G.px - xu * LM) * 10) / 10, 0.5, 4)); regle(); } if (drag === "t"){ Tn.set(D.clamp(Math.round(G.t0 + (p.y - G.y0) / 5), 1, 20)); regle(); } }
      if (type === "up") drag = null; render(); });
    /* ---- dessins au trait ---- */
    function corde(ctx, P){ M.line(ctx, P, "EN", 7.5); M.line(ctx, P, "FD", 4.4); D.raw(ctx, function(){ ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.1; ctx.beginPath(); for (var i = 2; i < P.length - 2; i += 2){ ctx.moveTo(P[i][0] - 2.2, P[i][1] + 2.3); ctx.lineTo(P[i][0] + 2.2, P[i][1] - 2.3); } ctx.stroke(); }); }
    function rect(ctx, x, y, w, h, c0, lw, fond){ D.raw(ctx, function(){ ctx.beginPath(); ctx.rect(x, y, w, h); if (fond){ ctx.fillStyle = M.col(ctx, fond); ctx.fill(); } ctx.strokeStyle = M.col(ctx, c0); ctx.lineWidth = lw || 1.8; ctx.stroke(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = time, h = D.titre(demo.t, TI), dt = demo.t, mob = W < 420, lo = typ.value === "lo", s = seg[seg.length - 1]; if (on) s = troncon(t); var v = s.v, fr = s.f, lam = v / fr, am = +A.value, sg = function(z){ return Math.abs(z - +z.toFixed(2)) < 1e-9 ? " = " : " ≈ "; }, i, x, y; LM = lam >= 1.33 ? 12 : Math.ceil(9 * lam); var xm = Math.round(xu * LM * 100) / 100;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(dt, h[0], h[0] + 0.3)); else M.head(ctx, W, [["*v*" + sg(v) + N2(v) + " m/s", "BL"], [" ; "], ["*λ*" + sg(lam) + N2(lam) + " m", "VE"]], lo ? ["chaque spire va et vient sur place, parallèlement à l'onde", "chaque spire va et vient sur place"] : ["chaque point monte et descend sur place, l'onde avance", "chaque point reste sur place, l'onde avance"]);
      /* équation : lettres, puis nombres */
      var ex = Math.abs(v - +v.toFixed(2)) < 1e-9 && Math.abs(lam - +lam.toFixed(2)) < 1e-9, eq = ex ? " = " : " ≈ "; M.eq(ctx, [["*v*", "BL"], " = ", ["*λ*", "VE"], " × ", ["*f*", "OR"]], W / 2, 107, {s: 40});
      /* en démo, λ s'écrit quand la corde a pris sa nouvelle forme */
      var fige = on && s.t > 0 && t - s.t < (xm + lam) / v; M.eq(ctx, [[N2(v) + " m/s", "BL"], eq, [fige ? "…" : N2(lam) + " m", "VE"], " × ", [N2(fr) + " Hz", "OR"]], W / 2, 149, {s: mob ? 23 : 26, mx: W - 36});
      /* montage : table, vibreur, corde, amortisseur, poulie, masse */
      var cy = 256, yT = 348, x0 = mob ? 36 : 44, xa = W - 84, px = (xa - x0) / LM, ap = 12 * am, X = function(z){ return x0 + z * px; }, xT = xa + 30, xp = xT + 16; G.x0 = x0; G.px = px;
      M.sol(ctx, 12, xT, yT, "EN");
      var y0 = lo ? 0 : ap * depl(0, t), sx = lo ? 9 * depl(0, t) : 0, P = [], n = Math.round((xa - x0) / 2.6);
      if (!lo){ for (i = 0; i <= n; i++) P.push([X(LM * i / n), cy - ap * depl(LM * i / n, t)]); for (i = 1; i <= 4; i++) P.push([xa + i * 3, cy - ap * depl(LM + i * 3 / px, t)]); P.push([xa + 14, cy], [xa + 20, cy], [xp - 6, cy], [xp, cy], [xp + 0.1, cy]); M.line(ctx, [[x0, cy], [xa, cy]], "GR", 1, [5, 5]);
        corde(ctx, P); M.line(ctx, [[xp, cy], [xp + 2, cy]], "EN", 7.5); }
      /* vibreur : socle, bobine, tige */
      rect(ctx, x0 - 20, yT - 29, 40, 29, "EN", 2, "FD"); for (i = 0; i < 3; i++) M.line(ctx, [[x0 - 14, yT - 22 + i * 7.5], [x0 + 14, yT - 22 + i * 7.5]], "OR", 2);
      if (!lo){ M.line(ctx, [[x0, yT - 29], [x0, cy - y0 + 5]], "EN", 3.4); M.cercle(ctx, x0, cy - y0, 6, "OR", 2.4, true); }
      else { M.line(ctx, [[x0, yT - 29], [x0 - 6 + sx, cy + 34]], "EN", 3.4); M.line(ctx, [[x0 - 6 + sx, cy - 34], [x0 - 6 + sx, cy + 34]], "OR", 5); }
      M.T(ctx, mob ? "*f* = " + N2(fr) + " Hz" : "vibreur, *f* = " + N2(fr) + " Hz", x0 - 21, yT + 22, {s: 16, c: "OR"}); M.T(ctx, (mob ? "" : "échelle : ") + LM + " m " + (lo ? "de ressort" : "de corde"), (x0 + xa) / 2 + (mob ? 0 : 30), yT + 22, {s: 14.5, st: "i", c: "GR", a: "center"});
      if (!lo){ /* amortisseur : rien ne revient en arrière */
        var hb = Math.max(ap, 30) + 9; rect(ctx, xa + 6, cy - hb, 15, yT - cy + hb, "EN", 1.8, "FD"); M.hach(ctx, function(z){ z.rect(xa + 6, cy - hb, 15, yT - cy + hb); }, "EN", 6, [xa, cy - hb, xa + 30, yT]); M.T(ctx, "amortisseur", W - 20, cy - hb - 13, {s: 14.5, c: "GR", a: "right"});
        M.line(ctx, [[xT, yT - 2], [xT, cy + 15], [xp, cy + 14]], "EN", 2.4); M.line(ctx, [[xp + 13, cy + 14], [xp + 13, cy + 62]], "EN", 3); M.cercle(ctx, xp, cy + 14, 13, "EN", 2.2, true); M.pt(ctx, xp, cy + 14, "EN", 3);
        var mh = 20 + 1.5 * (on ? D.lerp(4, 16, D.ease(D.u(dt, 19.8, 20.3))) : +Tn.value), mw = 26; rect(ctx, xp + 13 - mw / 2, cy + 62, mw, mh, "EN", 2, "FD"); M.hach(ctx, function(z){ z.rect(xp + 13 - mw / 2, cy + 62, mw, mh); }, "EN", 5, [xp - 20, cy + 50, xp + 50, cy + 140]); if (!on) M.poi(ctx, xp + 13, cy + 62 + mh, "EN", 6, t); G.h = on ? [] : [["t", xp + 13, cy + 62 + mh]]; M.T(ctx, "*T* = " + N2(Tn.value) + " N", W - 16, Math.max(yT + 22, cy + 62 + mh + 23), {s: 16, c: "EN", a: "right"}); }
      else { /* ressort : chaque spire garde sa place moyenne */
        G.h = []; var ns = Math.round((xa + 14 - x0) / (mob ? 7.5 : 8.6)), am2 = Math.min(0.13 * lam * px, am * 3.4), sp = function(z){ return X(z) + am2 * depl(z, t); }, im = Math.round(xm / LM * ns); D.raw(ctx, function(){ for (var i = 0; i <= ns; i++){ var z = LM * i / ns, u = sp(z) * 1 + (i / ns) * 14 * 0, r = i === im; ctx.strokeStyle = M.col(ctx, r ? "RO" : "EN"); ctx.lineWidth = r ? 3.4 : 1.7; ctx.beginPath(); ctx.ellipse(u, cy, 5.5, 27, 0.12, 0, TAU); ctx.stroke(); } }); M.appui(ctx, xa + 8, cy + 44, xa + 8, cy - 44, "EN"); }
      /* l'onde qui avance : une flèche suit une crête (ou une compression) */
      var fa = on ? D.u(dt, 2.8, 3.1) : 1, cib = lo ? 0 : 0.25, ph0 = phase(0, t); if (fa > 0 && ph0 !== null){ var nb = Math.max(1, Math.ceil(LM / lam + 0.3)), j = Math.floor((ph0 / TAU - cib) / nb) * nb + cib, l0, l1; for (i = 0; i < 3; i++, j -= nb){ /* position de la crête numéro j */ var lo2 = 0, hi = LM, q = phase(LM, t); if (q !== null && q > j * TAU) continue; if (j * TAU < 0 && on) break; for (var w = 0; w < 26; w++){ var mi = (lo2 + hi) / 2, pm = phase(mi, t); if (pm !== null && pm > j * TAU) lo2 = mi; else hi = mi; } x = lo2; var al = Math.min(D.u(X(x), x0 + 3, x0 + 14), 1 - D.u(X(x), W - (mob ? 186 : 214), W - (mob ? 168 : 190))) * fa; if (al > 0.02){ ctx.save(); ctx.globalAlpha *= al; y = lo ? cy - 46 : cy - ap - 19; M.fl(ctx, X(x), y, X(x) + (mob ? 42 : 56), y, "BL", 3); M.nomvec(ctx, "v", "", X(x) + (mob ? 54 : 70), y, 20, "BL", "center"); if (lo) M.T(ctx, "zone comprimée", X(x), y - 22, {s: 15, c: "BL", a: "left"}); ctx.restore(); } break; } }
      /* point M et point M′, à une longueur d'onde */
      var mx = X(xm), dm = depl(xm, t), my = cy - ap * dm, stable = t - s.t > (xm + lam) / v, oM = 1, oL = (on ? D.u(dt, 7.7, 8) * (dt > 12.8 && !stable ? 0 : 1) * (stable ? D.u(t - s.t - (xm + lam) / v, 0, 0.3) : 0) : stable ? 1 : 0.35), yc = cy + (lo ? 46 : Math.max(ap, 30) + 20);
      if (oM > 0){ ctx.save(); ctx.globalAlpha *= oM; if (!lo){ M.line(ctx, [[mx, cy - ap - 8], [mx, cy + ap + 8]], "RO", 1.3, [4, 4]); if (on) M.pt(ctx, mx, my, "RO", 8); else { M.poi(ctx, mx, my, "RO", 8); } } G.mob = mob; M.T(ctx, "*M*", mx - (lo ? 0 : 15), lo ? cy + 42 : yc, {s: 20, c: "RO", a: "center"}); if (!on) G.h.push(["m", mx, lo ? cy : my]); ctx.restore(); }
      if (oL > 0.02){ var x1 = X(xm + lam), ok = xm + lam <= LM - 0.1; ctx.save(); ctx.globalAlpha *= oL; if (ok){ if (!lo) M.pt(ctx, x1, cy - ap * depl(xm + lam, t), "RO", 6.5); M.line(ctx, [[mx, cy + (lo ? 54 : 6)], [mx, yc + 6]], "VE", 0.9); M.line(ctx, [[x1, cy + (lo ? 30 : 6)], [x1, yc + 6]], "VE", 0.9); /* valeur dans la cote si elle y tient ; sinon dessous, centrée ; à côté si la table est trop près */
        var cw = x1 - mx, lg = cw > 118, so = !lg && !lo && yc + 30 < yT, tx = lg ? "*λ*" + sg(lam) + N2(lam) + " m" : so ? "" : cw > 34 ? "*λ*" : ""; if (so) M.T(ctx, "*λ*" + sg(lam) + N2(lam) + " m", (mx + x1) / 2, yc + 20, {s: 17, c: "VE", a: "center"}); M.cote(ctx, lo ? mx + 12 : mx, yc, x1, yc, tx, "VE", 17); M.T(ctx, "*M*′", x1 + (on ? 15 : 22), lo ? cy + 42 : yc, {s: 20, c: "RO", a: "center"}); if (!lg && !so && x1 + 120 < xa) M.T(ctx, "*λ*" + sg(lam) + N2(lam) + " m", x1 + (on ? 32 : 40), yc, {s: 17, c: "VE"}); if (!on){ M.poi(ctx, x1, yc, "VE", 7, t); G.h.push(["l", x1, yc]); } } ctx.restore(); }
      /* mouvement de M au cours du temps, tracé comme à l'oscilloscope */
      var tw = mob ? 3 : 4, a = M.axes(ctx, {L: 48, R: W - 58, T: 428, B: 548, x0: 0, x1: tw, y0: -5.6, y1: 5.6, xt: (mob ? [1, 2, 3] : [1, 2, 3, 4]).map(function(z){ return [z]; }), yt: [-5, 5].map(function(z){ return [z, D.fx(z, 0)]; })}), tq = t % tw, t0 = t - tq;
      for (i = 1; i <= tw; i++) M.T(ctx, "" + i, a.X(i), a.B + 13, {s: 14.5, c: "GR", a: "center"}); M.T(ctx, "*t* (s)", a.R + 16, a.ay, {s: 17});
      M.T(ctx, M.pick(ctx, lo ? ["déplacement de *M* (cm)"] : ["hauteur de *M* (cm)"], 16, "i", W - 70), 60, a.T - 12, {s: 16, st: "i", c: "RO"});
      if (t0 >= tw - 1e-6 || !on) M.courbe(ctx, function(z){ return z > tq + 0.08 ? am * depl(xm, t0 - tw + z) : NaN; }, a, 0, tw, M.pale(ctx, "RO", 0.72), 1.6, null, 220);
      M.courbe(ctx, function(z){ return am * depl(xm, t0 + z); }, a, 0, tq, "RO", 2.8, null, 200); M.pt(ctx, a.X(tq), a.Y(am * dm), "RO", 5.5);
      /* une période */
      var pe = 1 / fr, oT = on ? D.u(dt, 9.2, 9.5) * (stable ? 1 : 0) : stable ? 1 : 0; if (oT > 0){ var z0 = null, ps = phase(xm, t0); /* première crête de la fenêtre */ var k0 = Math.ceil(ps / TAU - 0.25 - 1e-6) + 0.25, z1 = (k0 - ps / TAU) * pe; if (phase(xm, t0) !== null && t0 - s.t > (xm + 0.01) / v && z1 + pe < tw - 0.02) z0 = z1; if (z0 !== null && tq > z0 + pe){ ctx.save(); ctx.globalAlpha *= D.u(tq, z0 + pe, z0 + pe + 0.15); M.line(ctx, [[a.X(z0), a.Y(am)], [a.X(z0), a.Y(-5) + 4]], "OR", 0.9); M.line(ctx, [[a.X(z0 + pe), a.Y(am)], [a.X(z0 + pe), a.Y(-5) + 4]], "OR", 0.9); var big = a.X(pe) - a.X(0) > 84, yb = a.Y(-4.7); M.cote(ctx, a.X(z0), yb, a.X(z0 + pe), yb, big ? "1/*f*" + sg(pe) + N2(pe) + " s" : "", "OR", 16); if (!big) M.T(ctx, "1/*f*" + sg(pe) + N2(pe) + " s", a.X(z0 + pe) + 8, yb, {s: 16, c: "OR", fond: am > 4}); ctx.restore(); } }
      M.leg(ctx, W, H - 24, [["*λ* : longueur d'onde", "VE"], ["*f* : fréquence", "OR"], ["*v* : célérité", "BL"]], mob ? 14 : 16); V.end();
      ro.set(0, N2(v) + " m/s"); ro.set(1, N2(lam) + " m"); ro.set(2, N2(1 / fr) + " s"); ro.set(3, N2(lam * fr) + " m/s");
      nt(lo ? "Onde longitudinale : chaque spire se déplace dans le sens de l'onde, puis revient. Pour comparer, ce ressort a la même célérité que la corde." : "v = √(T/μ) = √(" + N2(Tn.value) + "/" + N2(mu.value) + ")" + (Math.abs(v - +v.toFixed(2)) < 1e-9 ? " = " : " ≈ ") + N2(v) + " m/s. " + (lam > LM - xm ? "Une longueur d'onde dépasse la partie visible de la corde." : "La fréquence vient du vibreur, la célérité vient de la corde, et λ = v/f s'adapte.")); }
    drive(0); k.draw(function(){ render(); }); k.loop(function(){ var d = tick(); if (demo.on){ demo.t += d; if (demo.t > TF) demo.t = 0; drive(demo.t); } else time += d; render(); }).play();
  }
});
})();
/* </v8 p6-c06-corde-onde> */

SFA.sim({
  id: "p6-c06-cuve-ondes", ch: "c06", tag: "Diffraction · interférences",
  titre: "Cuve à ondes : diffraction et interférences",
  resume: "Une onde plane arrive sur une fente (ou deux) : plus la fente est étroite devant λ, plus l'onde s'étale.",
  but: "Une onde plane traverse un obstacle percé d'une ou de deux fentes. Fais varier λ, la largeur a et la distance d entre les fentes. Les pointillés montrent les directions prévues.",
  aRetenir: "Diffraction : une onde qui franchit une ouverture de largeur a s'étale d'autant plus que a est petit par rapport à λ ; le premier minimum est à sin θ = λ/a. Avec deux fentes, les ondes interfèrent : maxima dans les directions sin θ = m·λ/d, minima entre. Interférence constructive : les ondes arrivent en phase (différence de marche = m·λ).",
  piege: "La diffraction n'est pas un « rebond » sur les bords : toute onde la subit, et elle est importante quand a ≈ λ ou moins. Si a ≫ λ, l'onde passe presque droit. Modèle : somme de sources ponctuelles dans la fente (principe de Huygens), onde 2D sans amortissement, image instantanée animée.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.62}), P = S.draw.palette;
    var mode = k.seg("Obstacle", [["1", "Une fente"], ["2", "Deux fentes"]], "1", dirty);
    var lam = k.slider("Longueur d'onde λ", 0.5, 3, 0.25, 1.5, "cm", dirty);
    var a = k.slider("Largeur d'une fente a", 0.5, 6, 0.25, 3, "cm", dirty);
    var d = k.slider("Distance entre fentes d (centre à centre)", 2, 8, 0.5, 5, "cm", dirty);
    var ang = k.toggle("Montrer les directions prévues", true);
    var ro = k.readouts(["Rapport λ/a", "1er minimum (1 fente)", "Maxima (2 fentes) sin θ = m·λ/d"]);
    var nt = k.note("", "ok");
    var cache = null, t = 0, CELL = 5;
    function dirty(){ cache = null; }
    var lp = k.loop(function(dt){ t += dt; k.redraw(); }); lp.play();
    function compute(){
      var W = c.W, H = c.H, ppc = W / 24, xb = 4 * ppc, cols = Math.floor((W - xb) / CELL), rows = Math.floor(H / CELL), kk = 2 * Math.PI / lam.value;
      var srcs = [], step = Math.min(lam.value / 4, 0.5), centers = mode.value === "1" ? [0] : [-d.value / 2, d.value / 2], aw = a.value;
      if (mode.value === "2") aw = Math.min(aw, Math.max(0.5, d.value - 0.5));
      centers.forEach(function(cc){ var n = Math.max(2, Math.ceil(aw / step) + 1); for (var i = 0; i < n; i++) srcs.push(cc - aw / 2 + aw * i / (n - 1)); });
      var re = new Float32Array(cols * rows), im = new Float32Array(cols * rows), mx = 1e-9;
      for (var j = 0; j < rows; j++) for (var i2 = 0; i2 < cols; i2++){
        var X = (xb + (i2 + 0.5) * CELL - xb) / ppc + 0.1, Y = ((j + 0.5) * CELL - H / 2) / ppc, sr = 0, si = 0;
        for (var s = 0; s < srcs.length; s++){ var dy = Y - srcs[s], r = Math.sqrt(X * X + dy * dy), ph = kk * r, w = 1 / Math.sqrt(r + 0.5); sr += w * Math.cos(ph); si += w * Math.sin(ph); }
        re[j * cols + i2] = sr; im[j * cols + i2] = si; var mg = Math.sqrt(sr * sr + si * si); if (mg > mx && X > 3) mx = mg;
      }
      cache = {re: re, im: im, mx: mx, cols: cols, rows: rows, xb: xb, ppc: ppc, srcs: srcs, aw: aw};
    }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H;
      if (!cache || cache.cols !== Math.floor((W - 4 * W / 24) / CELL)) compute();
      var cc = cache, w = 2 * Math.PI * t * 0.5, cw = Math.cos(w), sw = Math.sin(w), kk = 2 * Math.PI / lam.value;
      ctx.fillStyle = "#f4f6fa"; ctx.fillRect(0, 0, W, H);
      /* onde plane incidente (gauche) */
      for (var x = 0; x < cc.xb - 2; x += 3){ var v = Math.cos(kk * (x / cc.ppc) - w); ctx.fillStyle = "rgba(30,63,143," + (0.5 + 0.35 * v) * 0.8 + ")"; ctx.fillRect(x, 0, 3, H); }
      /* champ à droite */
      var sc = 1 / (cc.mx * 0.8);
      for (var j = 0; j < cc.rows; j++) for (var i = 0; i < cc.cols; i++){
        var val = (cc.re[j * cc.cols + i] * cw + cc.im[j * cc.cols + i] * sw) * sc; val = Math.max(-1, Math.min(1, val));
        ctx.fillStyle = "rgba(30,63,143," + (0.5 + 0.4 * val) * 0.8 + ")"; ctx.fillRect(cc.xb + i * CELL, j * CELL, CELL + 0.5, CELL + 0.5);
      }
      /* obstacle */
      var cy = H / 2, centers = mode.value === "1" ? [0] : [-d.value / 2, d.value / 2], aw = cc.aw, gaps = centers.map(function(q){ return [cy + (q - aw / 2) * cc.ppc, cy + (q + aw / 2) * cc.ppc]; });
      ctx.fillStyle = "#13233a"; var yy = 0; gaps.sort(function(p, q){ return p[0] - q[0]; });
      gaps.forEach(function(g){ ctx.fillRect(cc.xb - 5, yy, 10, Math.max(0, g[0] - yy)); yy = g[1]; }); ctx.fillRect(cc.xb - 5, yy, 10, H - yy);
      /* directions prévues */
      var r1 = lam.value / cc.aw, r2 = lam.value / d.value, txt1 = r1 < 1 ? S.fmt(Math.asin(r1) * 180 / Math.PI, 0) + " °" : "aucun (λ > a)";
      if (ang.value){
        var ln = W - cc.xb - 6;
        if (mode.value === "1" && r1 < 1){ [1, -1].forEach(function(s){ var th = Math.asin(r1); S.draw.line(c, cc.xb, cy, cc.xb + ln * Math.cos(th), cy - s * ln * Math.sin(th), P.red, 2, [6, 5]); }); }
        if (mode.value === "2"){ for (var m = 0; m * r2 < 1; m++){ [1, -1].forEach(function(s){ if (m === 0 && s === -1) return; var th = Math.asin(m * r2); S.draw.line(c, cc.xb, cy, cc.xb + ln * Math.cos(th), cy - s * ln * Math.sin(th), P.amber, 2, [6, 5]); }); } }
      }
      var maxs = []; for (var mm = 0; mm * r2 <= 1 && mm < 8; mm++) maxs.push(mm === 0 ? "0°" : S.fmt(Math.asin(Math.min(1, mm * r2)) * 180 / Math.PI, 0) + "°");
      ro.set(0, S.fmt(r1, 2)); ro.set(1, txt1); ro.set(2, mode.value === "2" ? "m = 0, 1, 2… : " + maxs.join(", ") : "—");
      nt.set(r1 >= 1 ? "λ ≥ a : l'onde s'étale dans toutes les directions (presque circulaire)." : r1 > 0.3 ? "λ et a du même ordre : diffraction très visible." : "a ≫ λ : l'onde passe presque en ligne droite.", "ok");
      if (mode.value === "2" && a.value > d.value - 0.5) nt.set("Fentes trop larges pour cet écartement : largeur limitée à d − 0,5 cm.", "warn");
    });
  }
});

/* <v8 p6-c06-stationnaire> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : l'expérience de Melde en grand ; sous la corde, l'onde aller et l'onde retour, qui s'annulent aux nœuds, ou l'échelle des fréquences possibles */
var H = 600, BL = "#1a5fa8", OR = "#d9731a", RO = "#c8372d", VE = "#0f7a5c";
SFA.sim({
  id: "p6-c06-stationnaire", ch: "c06", tag: "Ondes stationnaires",
  titre: "Ondes stationnaires : nœuds, ventres et harmoniques",
  resume: "Une corde fixée aux deux bouts ne vibre bien qu'à certaines fréquences : f_n = n·v/(2L).",
  but: "Un vibreur fait osciller une corde tendue par une masse (expérience de Melde). Change l'harmonique n avec les boutons + et − du générateur, glisse le support pour changer la longueur. Repère les nœuds (rouges), qui ne bougent jamais, et les ventres (verts). Dessous, les deux ondes qui se croisent expliquent pourquoi.",
  aRetenir: "Sur une corde de longueur L fixée aux deux extrémités, l'onde se réfléchit et se superpose à elle-même : seules les fréquences f_n = n·v/(2L) donnent une onde stationnaire, avec n fuseaux, n + 1 nœuds (bouts compris) et longueur d'onde λ_n = 2L/n. Le fondamental est n = 1. Raccourcir la corde (ou la tendre) rend le son plus aigu.",
  piege: "Dans une onde stationnaire, l'énergie ne se propage pas : les nœuds restent immobiles. La distance entre deux nœuds voisins est λ/2, pas λ. Animation ralentie : la fréquence réelle est donnée dans les mesures. (Le vibreur bouge très peu : on assimile son extrémité à un nœud.)",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.6, T0 = 0, G = {}, drag = false, dx = 0, am = 1;
    var ns = k.slider("Harmonique n", 1, 8, 1, 3, "", stop), Ls = k.slider("Longueur L de la corde (ou glisse le support)", 0.5, 2, 0.05, 0.65, "m", stop), vs = k.slider("Célérité v des ondes", 50, 300, 10, 120, "m/s", stop);
    var vue = k.seg("Sous la corde", [["o", "les deux ondes"], ["f", "les fréquences"]], "o", function(){ stop(); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Fréquence f_n", "Longueur d'onde λ_n = 2L/n", "Nœuds (bouts compris)", "Fondamental f₁"]), nt = D.note(k);
    function stop(){ demo.stop(); am = 1; }
    /* démo : [début, n, vue] ; la corde se calme puis repart à chaque changement d'harmonique */
    var ES = [[0, 3, "o"], [3.2, 3, "o"], [7.4, 3, "o"], [12.4, 1, "f"], [16.4, 2, "f"], [20.4, 3, "f"], [23, 3, "o"]];
    function drive(t){ var e = ES[0], i, j = 0; for (i = 0; i < ES.length; i++) if (t >= ES[i][0]){ e = ES[i]; j = i; } ns.set(e[1]); vue.set(e[2]); Ls.set(0.65); vs.set(120); am = j && ES[j - 1][1] !== e[1] ? D.ease(D.u(t, e[0], e[0] + 0.8)) : 1; }
    var TI = [[0, "Pourquoi des points restent immobiles ?", null],
      [3.2, [["Deux ondes "], ["se croisent", BL]], ["l'aller se réfléchit au bout : il devient le retour", "l'aller se réfléchit au bout et revient"]],
      [7.4, [["Aux nœuds, "], ["elles s'annulent", RO]], ["l'une pousse vers le haut, l'autre vers le bas", "l'une vers le haut, l'autre vers le bas"]],
      [12.4, [["1 fuseau : "], ["92,3 Hz", VE]], "le son le plus grave de cette corde"],
      [16.4, [["2 fuseaux : "], ["184,6 Hz", VE]], ["deux fois plus vite que le premier", "deux fois plus vite qu'au début"]],
      [20.4, [["3 fuseaux : "], ["276,9 Hz", VE]], ["trois fois plus vite que le premier", "trois fois plus vite qu'au début"]],
      [23, [["Immobiles : "], ["aller + retour = 0", RO]], ["en ces points, les deux ondes s'annulent toujours", "les deux ondes s'y annulent toujours"]]];
    c.pointer(function(type, q){ var p = V.pt(q), h = G.x1 && Math.abs(p.x - G.x1) < 24 && p.y > G.cy - 24 && p.y < G.yB + 14, b = null; (G.bt || []).forEach(function(z){ if (Math.hypot(p.x - z[0], p.y - z[1]) < 20) b = z; });
      if (type === "move"){ c.cv.style.cursor = b ? "pointer" : h ? "ew-resize" : "default"; return; }
      if (type === "down" && b){ stop(); ns.set(D.clamp(ns.value + b[2], 1, 8)); return; }
      if (type === "down" && h){ stop(); drag = true; dx = p.x - G.x1; }
      if (drag && (type === "down" || type === "drag")){ var u = D.clamp((p.x - dx - G.x0) / G.av, 0.86, 1); Ls.set(D.clamp(Math.round((0.5 + (u - 0.86) / 0.14 * 1.5) / 0.05) * 0.05, 0.5, 2)); }
      if (type === "up") drag = false; });
    function corps(ctx, x, y, w, h, r, a, b, e){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, [[0, D.shade(a, -0.12)], [0.3, D.shade(a, 0.22)], [1, b]]); D.rr(ctx, x, y, w, h, r); ctx.fill(); ctx.restore(); if (e){ ctx.strokeStyle = e; ctx.lineWidth = 1; D.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r); ctx.stroke(); } }
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), n = +ns.value, L = +Ls.value, v = +vs.value, f1 = v / (2 * L), f = n * f1, lam = 2 * L / n, w = 2 * Math.PI * 0.55 * T0, i, q;
      if (on && !h[2]){ D.card(ctx, 10, 10, W - 20, 72); D.fit(ctx, h[1], 24, 47, W - 46, {s: mob ? 23 : 27, w: 800, a: "left"}); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.25)); else D.head(ctx, W, [[n + (n > 1 ? " fuseaux : " : " fuseau : ")], [D.fx(f, 1) + " Hz", VE]], [n + " × " + D.fx(f1, 1) + " Hz ; " + (n + 1) + " nœuds, bouts compris"]);
      var cy = 184, yB = 372, x0 = mob ? 52 : 74, xP = W - (mob ? 30 : 36), av = xP - (mob ? 26 : 34) - x0, x1 = x0 + av * (0.86 + 0.14 * (L - 0.5) / 1.5), a = 29, X = function(u){ return x0 + u * (x1 - x0); }, xe = xP - 4; G.x0 = x0; G.x1 = x1; G.av = av; G.cy = cy; G.yB = yB;
      D.raw(ctx, function(){ var bois = dk ? "#4a5c78" : "#e9edf2", m0 = dk ? "#62758f" : "#a9b5c4", m1 = dk ? "#33435a" : "#717f92";
        /* paillasse */
        ctx.fillStyle = dk ? "rgba(0,8,22,.35)" : "rgba(40,60,90,.10)"; ctx.fillRect(10, yB + 52, xe - 2, 6); corps(ctx, 10, yB, xe - 10, 15, 3, dk ? "#5b6f8d" : "#ffffff", dk ? "#45566f" : "#dde4ec", dk ? null : "#c7d0db"); ctx.fillStyle = D.lin(ctx, 0, yB + 15, 0, yB + 52, [[0, dk ? "#26364f" : "#cfd8e3"], [1, dk ? "#1c2a40" : "#dfe6ee"]]); ctx.fillRect(16, yB + 15, xe - 22, 37);
        /* règle graduée, de la lame du vibreur au support */
        ctx.fillStyle = dk ? "#a98d45" : "#f4dd98"; ctx.fillRect(x0, yB + 2, x1 - x0, 11); for (i = 0; i <= L / 0.05 + 1e-6; i++) D.line(ctx, [[X(i * 0.05 / L), yB + 2], [X(i * 0.05 / L), yB + (i % 2 ? 6 : 10)]], "#6b5520", 1);
        /* fil, poulie et masse qui tend la corde */
        var pr = 12, my = yB + 7, mh = 19 + 15 * (v - 50) / 250, mw = 18 + 10 * (v - 50) / 250; D.line(ctx, [[x1, cy], [xP, cy]], dk ? "#dfe8f5" : "#24364f", 2.2); D.line(ctx, [[xP + pr, cy + pr], [xP + pr, my]], dk ? "#dfe8f5" : "#24364f", 2); corps(ctx, xP - 5, cy + pr, 9, yB - cy - pr + 6, 2, m0, m1); corps(ctx, xP - 18, yB - 6, 20, 24, 3, m0, m1); D.disc(ctx, xP, cy + pr, pr, dk ? "#8fa5c4" : "#dbe2eb"); ctx.strokeStyle = dk ? "#22324c" : "#5f6b7a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xP, cy + pr, pr - 1, 0, 6.2832); ctx.stroke(); D.disc(ctx, xP, cy + pr, 3, "#5f6b7a");
        corps(ctx, xP + pr - 3, my - 4, 6, 6, 2, m0, m1); corps(ctx, xP + pr - mw / 2, my, mw, mh, 3, dk ? "#a9793a" : "#d9a04e", dk ? "#6d4a1c" : "#a06f27");
        /* support mobile */
        corps(ctx, x1 - 14, yB - 11, 28, 11, 3, m0, m1); corps(ctx, x1 - 4, cy + 6, 8, yB - cy - 16, 2, m0, m1); corps(ctx, x1 - 8, cy - 9, 16, 18, 4, dk ? "#5b6f8d" : "#4f6078", dk ? "#33435a" : "#2f3c4f");
        /* vibreur sur son pied */
        corps(ctx, x0 - 38, yB - 11, 48, 11, 3, m0, m1); corps(ctx, x0 - 18, cy + 74, 9, yB - cy - 84, 2, m0, m1); corps(ctx, x0 - 40, cy + 28, 53, 50, 7, dk ? "#3f5d86" : "#4a6a95", dk ? "#22375a" : "#29415f"); for (i = 0; i < 4; i++){ ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(x0 - 32, cy + 52 + i * 5.5, 37, 2.4); } var vib = Math.sin(T0 * 42) * 1.4; ctx.fillStyle = dk ? "#dfe8f5" : "#33445c"; D.rr(ctx, x0 - 3, cy - 4 + vib, 6, 32, 2); ctx.fill();
        /* générateur : afficheur et boutons */
        var gw = mob ? 150 : 176, gh = 66, gx = D.clamp((x0 + x1) / 2 - gw / 2, x0 + 16, x1 - gw - 16), gy = yB - gh - 4; ctx.strokeStyle = dk ? "#0b1424" : "#2b3646"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(gx + 4, gy + 46); ctx.bezierCurveTo(gx - 26, gy + 50, x0 + 34, cy + 66, x0 + 12, cy + 62); ctx.stroke(); corps(ctx, gx, gy, gw, gh, 9, dk ? "#33435a" : "#f3f6f9", dk ? "#26364f" : "#d3dbe5", dk ? "#4d6a93" : "#aab6c4"); corps(ctx, gx + 12, gy + gh, 14, 4, 1, m0, m1); corps(ctx, gx + gw - 26, gy + gh, 14, 4, 1, m0, m1);
        ctx.fillStyle = "#0d2b22"; D.rr(ctx, gx + 38, gy + 8, gw - 76, 50, 6); ctx.fill(); D.T(ctx, D.fx(f, 1), gx + gw / 2, gy + 25, {s: mob ? 20 : 23, w: 800, c: "#5df0ae"}); D.T(ctx, "hertz", gx + gw / 2, gy + 46, {s: 13, w: 700, c: "#8fd9b8"});
        G.bt = [[gx + 20, gy + 33, -1], [gx + gw - 20, gy + 33, 1]]; G.bt.forEach(function(z){ var off = z[2] < 0 ? n <= 1 : n >= 8; D.disc(ctx, z[0], z[1], 13, off ? (dk ? "#46566f" : "#b8c2cf") : BL); D.line(ctx, [[z[0] - 5.5, z[1]], [z[0] + 5.5, z[1]]], "#ffffff", 2.6); if (z[2] > 0) D.line(ctx, [[z[0], z[1] - 5.5], [z[0], z[1] + 5.5]], "#ffffff", 2.6); }); });
      /* fuseaux, traces successives, corde */
      var env = [], A2 = 2 * a * am; for (i = 0; i <= 200; i++) env.push([X(i / 200), A2 * Math.abs(Math.sin(n * Math.PI * i / 200))]); ctx.save(); ctx.beginPath(); env.forEach(function(p){ ctx.lineTo(p[0], cy - p[1]); }); env.slice().reverse().forEach(function(p){ ctx.lineTo(p[0], cy + p[1]); }); ctx.closePath(); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(125,178,255,.16)" : "rgba(26,95,168,.11)"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(160,200,255,.45)" : "rgba(26,95,168,.35)"; ctx.lineWidth = 1.3; ctx.setLineDash([4, 4]); ctx.stroke(); }); ctx.restore();
      function corde(ph, col, lw){ var P = []; for (var j = 0; j <= 240; j++) P.push([X(j / 240), cy - A2 * Math.sin(n * Math.PI * j / 240) * Math.cos(ph)]); D.line(ctx, P, col, lw); }
      D.raw(ctx, function(){ [1.5, 1, 0.5].forEach(function(d, j){ corde(w - d, dk ? "rgba(200,220,250," + (0.10 + j * 0.07) + ")" : "rgba(36,54,79," + (0.08 + j * 0.06) + ")", 2); }); corde(w, dk ? "#f2f7ff" : "#1d2c42", 4); corde(w, dk ? "#b9cdea" : "#5d7596", 1.2); });
      for (q = 0; q < n; q++) D.disc(ctx, X((q + 0.5) / n), cy - A2 * Math.sin((q + 0.5) * Math.PI) * Math.cos(w), n > 5 ? 4.5 : 5.5, VE);
      for (q = 0; q <= n; q++){ if (on && t < 3.2 && q && q < n) D.appel(ctx, X(q / n), cy, 8, RO, T0); D.raw(ctx, function(){ D.disc(ctx, X(q / n), cy, n > 5 ? 6.5 : 7.5, "#ffffff"); }); D.disc(ctx, X(q / n), cy, n > 5 ? 5 : 6, RO); }
      if (!on) D.appel(ctx, x1, cy, 10, BL, T0);
      var xn = n > 1 ? X(Math.floor((n + 1) / 2) / n) : X(1), xv = X(0.5 / n), yt = cy - 2 * a - 15; D.T(ctx, "ventre", Math.max(xv, 42), yt, {s: 15, w: 800, c: VE}); D.line(ctx, [[xn, cy + 10], [xn, cy + 2 * a + 6]], RO, 1.2, [3, 3]); D.T(ctx, "nœud", n > 1 ? xn : xn - 30, cy + 2 * a + 17, {s: 15, w: 800, c: RO});
      D.T(ctx, "L = " + D.fx(L, 2) + " m", (x0 + x1) / 2, yB + 32, {s: 15.5, w: 800, c: D.INK}); D.arrow(ctx, (x0 + x1) / 2 - 50, yB + 32, x0, yB + 32, D.MUT, 1.6, 7); D.arrow(ctx, (x0 + x1) / 2 + 50, yB + 32, x1, yB + 32, D.MUT, 1.6, 7);
      /* dessous : l'aller et le retour, alignés avec la corde ; ou l'échelle des fréquences */
      var y0 = 440, hc = 150; D.card(ctx, 10, y0, W - 20, hc);
      if (vue.value === "o"){ var ya = y0 + 90, b = 29, an = on ? D.u(t, 7.4, 7.9) * (1 - D.u(t, 12.2, 12.4)) + D.u(t, 23, 23.5) : 1, da = on ? D.u(t, 3.2, 3.7) : 1, xg = (x0 + x1) / 2;
        D.line(ctx, [[x0, ya], [x1, ya]], D.MUT, 1); for (q = 0; q <= n; q++) D.line(ctx, [[X(q / n), y0 + 44], [X(q / n), y0 + hc - 14]], RO, 1.2, [3, 4]);
        [[1, BL], [-1, OR]].forEach(function(s){ var P = []; for (i = 0; i <= 240; i++) P.push([X(i / 240), ya - b * am * Math.sin(n * Math.PI * i / 240 - s[0] * w)]); D.line(ctx, P, s[1], s[0] > 0 ? 5.5 : 2.8); });
        if (an > 0.02){ ctx.save(); ctx.globalAlpha *= an; for (q = 0; q <= n; q++){ var e = b * am * Math.sin(q * Math.PI - w); if (Math.abs(e) > 7){ D.arrow(ctx, X(q / n), ya, X(q / n), ya - e, BL, 4, 10); D.arrow(ctx, X(q / n), ya, X(q / n), ya + e, OR, 4, 10); } } ctx.restore(); }
        for (q = 0; q <= n; q++){ D.raw(ctx, function(){ D.disc(ctx, X(q / n), ya, 5.5, "#ffffff"); }); D.disc(ctx, X(q / n), ya, 4, RO); }
        ctx.save(); ctx.globalAlpha *= 0.25 + 0.75 * da; D.T(ctx, "onde aller", 24, y0 + 20, {s: 15, w: 800, c: BL, a: "left"}); D.arrow(ctx, 24 + 84, y0 + 20, 24 + 116, y0 + 20, BL, 3, 10); D.T(ctx, "onde retour", W - 24, y0 + 20, {s: 15, w: 800, c: OR, a: "right"}); D.arrow(ctx, W - 24 - 92, y0 + 20, W - 24 - 124, y0 + 20, OR, 3, 10); ctx.restore(); }
      else { var xa = 30, xb = W - 30, fm = 8.5 * f1, yl = y0 + 104, Xf = function(z){ return xa + (xb - xa) * z / fm; }, no = 8; D.T(ctx, mob ? "fréquences possibles (Hz)" : "les seules fréquences qui font de beaux fuseaux (Hz)", 24, y0 + 20, {s: 14, w: 700, c: D.MUT, a: "left"}); D.arrow(ctx, xa - 6, yl, xb + 8, yl, D.MUT, 1.6, 8);
        for (q = 1; q <= 8; q++){ var ok = q <= no, me = q === n, hx = 14 + 30 * (me ? 1 : 0.55); if (!ok) continue; D.line(ctx, [[Xf(q * f1), yl], [Xf(q * f1), yl - hx]], me ? VE : D.dk(ctx) ? "#5f6b7a" : "#aeb8c6", me ? 5 : 3); D.T(ctx, "" + q, Xf(q * f1), yl + 15, {s: me ? 16 : 14, w: 800, c: me ? VE : D.MUT}); } D.T(ctx, "n", xa - 4, yl + 15, {s: 14, w: 700, c: D.MUT});
        var tf = D.fx(f, 1), wf = D.tw(ctx, tf, 15, 800) / 2; D.T(ctx, tf, D.clamp(Xf(f), 24 + wf, W - 24 - wf), yl - 56, {s: 15, w: 800, c: VE}); }
      V.end();
      ro.set(0, D.fx(f, 1) + " Hz"); ro.set(1, D.fx(lam, 3) + " m"); ro.set(2, String(n + 1)); ro.set(3, D.fx(f1, 1) + " Hz");
      nt("f = n·v/(2L) = " + n + " × " + D.nz(v, 0) + " / (2 × " + D.fx(L, 2) + ")" + D.sg(f, 1) + D.fx(f, 1) + " Hz. Entre deux nœuds voisins : λ/2 = L/n" + D.sg(L / n, 3) + D.fx(L / n, 3) + " m. L'animation est très ralentie.", ""); }
    k.draw(rendu); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } rendu(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c06-stationnaire> */

/* <v8 p6-c06-ola> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un morceau de tribune, quatre rangs de seize places ; chacun se lève un peu après son voisin, la bosse avance, personne ne change de place */
var Q = D.Q, H = 620, N = 16, DS = 0.5, NR = 4, OR = "#b85c00", RG = "#c8372d", nz = function(v, d){ return D.nz(v, d == null ? 1 : d); };
SFA.sim({
  id: "p6-c06-ola", ch: "c06", tag: "Niche · Stade",
  titre: "L'ola : une onde qui traverse la foule sans déplacer personne",
  resume: "Clique sur un spectateur pour lancer l'ola : chacun se lève avec un retard sur son voisin, et l'onde avance à v = distance entre sièges / retard.",
  but: "Clique (ou touche) un spectateur pour lancer l'ola depuis son siège ; il devient le spectateur suivi (en rouge). Glisse la tribune pour la tourner. Règle le retard entre voisins et la durée debout. La « photo » montre la bosse dans l'espace, le « film » montre ce que vit un seul spectateur dans le temps.",
  aRetenir: "Une onde est la propagation d'une perturbation de proche en proche. Ici, la vitesse de l'onde est v = (distance entre sièges) / (retard entre voisins), sans que personne ne se déplace. Dans un rang, le nombre de personnes debout en même temps vaut (durée debout) / (retard), et la « longueur » de la bosse est v × durée debout.",
  piege: "On confond souvent la vitesse de l'onde (plusieurs m/s) avec celle des spectateurs (ils font juste un aller-retour vertical). Une onde transporte de l'information et de l'énergie, pas de la matière.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 26.5, T0 = 0, te = 0, w = {t0: 0, i0: 0, dir: 1}, tr = 9, mem = {}, orb = Q.orbite(c), G = {P: []}, dn = null;
    var dl = k.slider("Retard entre voisins", 0.04, 0.5, 0.02, 0.1, "s", stop), du = k.slider("Durée debout", 0.3, 1.5, 0.1, 0.8, "s", stop), dr = k.seg("Sens de l'ola", [["1", "vers la droite →"], ["-1", "← vers la gauche"]], "1", stop), cont = k.toggle("Relancer automatiquement", true);
    k.button("Relancer l'ola depuis le spectateur suivi", function(){ demo.stop(); lance(tr); }, true);
    var demo = D.demo(k, function(){ du.set(0.8); dr.set && dr.set("1"); tr = 9; orb.remet(); drive(0); }), ro = k.readouts(["Vitesse de l'onde", "Personnes debout par rang", "Largeur de la bosse", "Mouvement horizontal d'un spectateur"]), nt = D.note(k);
    function sens(){ return parseInt(dr.value, 10) || 1; }
    function lance(i){ w = {t0: te, i0: i, dir: sens()}; }
    function bord(){ return sens() > 0 ? 0 : N - 1; }
    function stop(){ demo.stop(); lance(bord()); }
    /* hauteur du spectateur i (0 assis, 1 debout) */
    function up(i, t){ var r = (i - w.i0) * w.dir, s = t - w.t0 - r * dl.value; return r >= 0 && s > 0 && s < du.value ? Math.sin(Math.PI * s / du.value) : 0; }
    function fin(){ return w.t0 + (w.dir > 0 ? N - 1 - w.i0 : w.i0) * dl.value + +du.value + 0.5; }
    /* ---- démo : suite d'olas ; celle de 12,2 s est arrêtée au milieu ---- */
    var OL = [0.3, 2.8, 5.3, 7.8, 10, 12.2, 17.5, 21.6];
    function drive(t){ var i = 0; while (i < OL.length - 1 && t >= OL[i + 1]) i++; w = {t0: OL[i], i0: 0, dir: 1}; te = i === 5 ? (t < 13.35 ? t : t < 16.3 ? 13.35 : t - 2.95) : t; dl.set(t < 17.2 ? 0.1 : 0.2); }
    var TI = [[0, "Qui avance dans une ola ?"],
      [3, [["L'onde avance, "], ["pas les gens", RG]], ["le rouge se lève puis se rassoit"]],
      [7.8, [["Pourquoi "], ["5 m/s", OR], [" ?"]], ["0,5 m entre voisins, 0,1 s de retard"]],
      [13.35, [["La bosse mesure "], ["4 m", OR]]],
      [17.2, [["Retard doublé : "], ["2,5 m/s", OR]], ["l'onde va deux fois moins vite"]],
      [21.9, [["Ce qui avance, "], ["c'est l'onde", OR]], ["chacun reste à sa place"]]];
    function cible(p){ var b = null, bd = 20; G.P.forEach(function(q){ var d = Math.hypot(p.x - q[1], p.y - q[2]); if (d < bd){ bd = d; b = q[0]; } }); return b; }
    c.pointer(function(type, q){ var p = V.pt(q); if (type === "down") dn = p.y < 446 ? p : null;
      if (type === "up" && dn && Math.hypot(p.x - dn.x, p.y - dn.y) < 7){ var i = cible(dn); dn = null; if (i !== null){ demo.stop(); tr = i; lance(i); } }
      if (orb.geste(type, p, p.y > 446)) return; if (type === "move") c.cv.style.cursor = cible(p) !== null ? "pointer" : p.y < 446 ? "grab" : "default"; });
    /* ---- maquette ---- */
    var A0 = -1.42, PA = 2.84 / N, DB = 0.165, RZ = 0.115, B0 = -0.52, /* foule assise en bleu sombre, debout en bleu clair : le seul rouge est le spectateur suivi */
      TON = ["#2c4f7f", "#3a6296", "#25446f", "#456ea3", "#33598b"], DEB = "#a6dbff", SU = "#e62e1b", PEAU = ["#f0c9a2", "#d9a577", "#a8734a", "#f3d3b3"], CHEV = ["#3a2a20", "#6b4a2e", "#1f1c1d", "#8a6a45"];
    function xs(i){ return A0 + (i + 0.5) * PA; } function rb(r){ return B0 + (NR - 1 - r) * DB; } function rz(r){ return (r + 1) * RZ; }
    function decor(x, Y, dk){ var r, i, bt = dk ? ["#5b6b84", "#35455f", "#2c3a52"] : ["#dfe5ec", "#b6c0cc", "#a2aebd"]; Y.socle(x, -1.47, 1.47, -0.60, 0.50, {sol: "herbe", ep: 0.13, pas: 0.245});
      Y.poly(x, [[-1.47, 0.155, 0.001], [1.47, 0.155, 0.001], [1.47, 0.265, 0.001], [-1.47, 0.265, 0.001]], dk ? "#3b4a63" : "#c8cfd8"); Y.poly(x, [[-1.47, 0.40, 0.001], [1.47, 0.40, 0.001], [1.47, 0.418, 0.001], [-1.47, 0.418, 0.001]], dk ? "#b9c7db" : "#ffffff");
      Y.boite(x, A0 - 0.02, B0 - 0.05, 0, 2.88, 0.05, rz(NR - 1) + 0.20, dk ? ["#6f86a8", "#2b4468", "#23395a"] : ["#f4f8fc", "#8fb0d6", "#6f95c2"]);
      for (r = NR - 1; r >= 0; r--){ Y.boite(x, A0 - 0.02, rb(r), 0, 2.88, DB, rz(r), bt); for (i = 0; i < N; i++){ var a = xs(i), z = rz(r); Y.boite(x, a - 0.062, rb(r) + 0.012, z, 0.124, 0.018, 0.10, dk ? "#2a4a78" : "#2f5f9e"); Y.boite(x, a - 0.062, rb(r) + 0.03, z + 0.03, 0.124, 0.055, 0.014, dk ? "#33568a" : "#3b71b6"); } } }
    /* panneaux du bord de terrain */
    function panneaux(x, Y, dk){ var i; Y.poly(x, [[-1.47, 0.30, 0.002], [1.47, 0.30, 0.002], [1.47, 0.36, 0.002], [-1.47, 0.36, 0.002]], "#0b1626", 0.18); for (i = 0; i < 4; i++){ var a = -1.44 + i * 0.725; Y.boite(x, a, 0.275, 0, 0.705, 0.022, 0.125, i % 2 ? "#e9eef5" : "#1a5fa8"); Y.plan(x, [a, 0.297, 0.125], [0.705, 0, 0], [0, 0, -0.125], function(g){ g.scale(1 / 70.5, 1 / 12.5); g.font = "900 9.5px Mulish, system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = i % 2 ? "#1a5fa8" : "#ffffff"; g.beginPath(); g.fillRect(8, 4.6, 14, 3.4); g.fillRect(49, 4.6, 14, 3.4); g.beginPath(); g.arc(35.2, 6.3, 3.6, 0, 6.2832); g.fill(); }); } }
    /* un spectateur : jambes, buste, bras, tête ; u = 0 assis, 1 debout bras levés */
    function spect(x, Y, a, b, z, u, col, n, suivi){ var S0 = Y.S, vz = Y.vz, hp = D.lerp(0.060, 0.160, u), q = Y.I(a, b + 0.055, z), sh = hp + 0.100, kb = 0.075 * (1 - u), h0 = Y.I(a, b + 0.055, z + hp), K = Y.I(a, b + 0.055 + kb, z + D.lerp(0.060, 0.080, u)), F = Y.I(a, b + 0.055 + kb, z), dk = Y.n, pe = PEAU[n % 4], lb = S0 * 0.036; x.lineCap = "round"; x.lineJoin = "round";
      function tr2(P, cc, l){ x.strokeStyle = cc; x.lineWidth = l; x.beginPath(); P.forEach(function(p, i){ x[i ? "lineTo" : "moveTo"](p[0], p[1]); }); x.stroke(); }
      tr2([[h0[0] - lb * 0.55, h0[1]], [K[0] - lb * 0.55, K[1]], [F[0] - lb * 0.55, F[1]]], "#2c3a52", lb); tr2([[h0[0] + lb * 0.55, h0[1]], [K[0] + lb * 0.55, K[1]], [F[0] + lb * 0.55, F[1]]], "#222d40", lb);
      var cx = q[0], y1 = q[1] - hp * vz, y0 = q[1] - sh * vz, wb = S0 * 0.088, hx = S0 * D.lerp(0.050, 0.070, u), hy = D.lerp(y1 - S0 * 0.01, y0 - S0 * 0.135, u), ex = S0 * 0.072, ey = D.lerp((y0 + y1) / 2, y0 - S0 * 0.045, u), f = D.shade(col, -0.14), cl = D.shade(col, 0.16);
      tr2([[cx - wb * 0.40, y0 + 1], [cx - ex, ey], [cx - hx, hy]], col, S0 * 0.030); tr2([[cx + wb * 0.40, y0 + 1], [cx + ex, ey], [cx + hx, hy]], f, S0 * 0.030); D.disc(x, cx - hx, hy, S0 * 0.017, pe); D.disc(x, cx + hx, hy, S0 * 0.017, pe);
      tr2([[cx, y1], [cx, y0 + S0 * 0.022]], f, wb); tr2([[cx - wb * 0.13, y1], [cx - wb * 0.13, y0 + S0 * 0.022]], col, wb * 0.72); tr2([[cx - wb * 0.24, y1 - S0 * 0.01], [cx - wb * 0.24, y0 + S0 * 0.03]], cl, wb * 0.22);
      var yh = y0 - S0 * 0.050, rh = S0 * 0.041; D.disc(x, cx, yh, rh, D.shade(pe, -0.10)); D.disc(x, cx - rh * 0.12, yh - rh * 0.06, rh * 0.88, pe); x.fillStyle = suivi ? "#7c1f16" : CHEV[(n * 7) % 4]; x.beginPath(); x.arc(cx, yh - rh * 0.10, rh * 1.03, Math.PI * 1.02, Math.PI * 1.98); x.quadraticCurveTo(cx + rh * 0.2, yh - rh * 0.55, cx - rh, yh - rh * 0.12); x.fill(); return [cx, (y0 + y1) / 2, yh - rh]; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), d = +dl.value, du0 = +du.value, v = DS / d, nb = du0 / d, lg = v * du0, plein = nb > N, i, r;
      Q.fond(ctx, c.W, c.H); var fr = function(z){ return !on || t > z; }; if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [["L'ola avance à "], [nz(v) + " m/s", OR]], plein ? ["tout le rang est debout en même temps"] : [nz(nb) + (nb < 2 ? " personne" : " personnes") + " debout par rang, bosse de " + nz(lg) + " m", nz(nb) + " debout à la fois, bosse de " + nz(lg) + " m"]);
      var K = 1.2247449, al = Math.PI / 4 + orb.a, ep = 0.6154797 + orb.e, sa = Math.sin(al), ca = Math.cos(al), se = Math.sin(ep), ce = Math.cos(ep), lw0 = K * (3.06 * ca + 1.22 * sa), dem = (1.53 * sa + 0.60 * ca) * se, haut = K * Math.max((1.44 * sa + 0.50 * ca) * se + 0.90 * ce, dem + 0.1 * ce), bas = K * (dem + 0.14 * ce), SS = Math.min((W - 18) / lw0, 362 / (haut + bas), 140), CY = 84 + haut * SS + Math.max(0, (362 - (haut + bas) * SS) / 2), Y = Q.vue(SS, W * 0.5 - 0.05 * K * sa * SS, CY, dk, orb), P = [], tete = null;
      /* bosse : du dernier au premier spectateur debout */
      var s0 = (te - w.t0 - du0) / d, s1 = (te - w.t0) / d, m0 = w.dir > 0 ? N - 1 - w.i0 : w.i0, z0 = D.clamp(s0, 0, m0), z1 = D.clamp(s1, 0, m0), vu = z1 - z0 > 0.02, ia = w.i0 + w.dir * z0, ib = w.i0 + w.dir * z1, aa = xs(ia), ab = xs(ib);
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ decor(x, Y, dk); });
        
        var L = []; for (r = NR - 1; r >= 0; r--) for (i = 0; i < N; i++) (function(i, r){ L.push([xs(i), rb(r) + 0.07, function(){ var u = up(i, te), su = r === 0 && i === tr, n = (i * 5 + r * 11 + (i * r) % 3), base = TON[(i * 3 + r * 7 + (i * i + r) % 4) % 5]; if (dk) base = D.mix(base, "#1d3256", 0.45); if (su){ var gl = Y.I(xs(i), rb(r) + 0.055, rz(r) + D.lerp(0.13, 0.25, u)), R2 = Y.S * D.lerp(0.17, 0.25, u); ctx.fillStyle = D.rad(ctx, gl[0], gl[1], 0, R2, [[0, "rgba(255,255,255,.95)"], [0.55, "rgba(255,255,255,.75)"], [1, "rgba(255,255,255,0)"]]); ctx.beginPath(); ctx.arc(gl[0], gl[1], R2, 0, 6.2832); ctx.fill(); } var g = spect(ctx, Y, xs(i), rb(r), rz(r), u, su ? SU : D.mix(base, DEB, D.clamp(u * 1.5, 0, 1)), n, su); G.P[r * N + i] = [i, g[0], g[1]]; if (su) tete = g; }]); })(i, r); Y.trie(ctx, L);
        panneaux(ctx, Y, dk);
        /* au bord du terrain : la bosse vue au sol, flèche dans le sens de l'onde */
        if (vu){ var b0 = 0.325, b1 = 0.375, pt = D.clamp(ab + w.dir * 0.10, -1.46, 1.46); Y.poly(ctx, [[aa, b0, 0.003], [ab, b0, 0.003], [ab, b1, 0.003], [aa, b1, 0.003]], "#f08a1e"); Y.poly(ctx, [[ab, b0 - 0.025, 0.003], [pt, (b0 + b1) / 2, 0.003], [ab, b1 + 0.045, 0.003]], "#f08a1e"); } });
      /* étiquettes : le spectateur suivi, puis la vitesse de la bosse */
      if (fr(3)){ var pd = Y.I(xs(tr), rb(0) + 0.07, rz(0) + 0.05), sl = Y.I(xs(tr), 0.50, -0.13); Q.tag(ctx, sl[0] - (mob ? 26 : 40), Math.min(398, sl[1] + (mob ? 30 : 34)), [["reste à sa place", RG, mob ? 14 : 15.5]], pd[0], pd[1], W); }
      /* l'étiquette de la vitesse suit la bosse, dans le ciel, sans toucher les mains levées */
      if (vu && fr(3)){ var mid = (aa + ab) / 2, lh = function(a){ return Y.I(a, rb(NR - 1), rz(NR - 1) + 0.44); }, h0 = lh(-1), h1 = lh(1), pte = (h1[1] - h0[1]) / (h1[0] - h0[0]), ly = function(x){ return h0[1] + (x - h0[0]) * pte; }, wt = mob ? 104 : 116, bo = lh(mid), tx = D.clamp(bo[0] + (mob ? 54 : 70), 8 + wt / 2, W - 8 - wt / 2); if (pte > 0.2) tx = Math.max(tx, h0[0] + (122 - h0[1]) / pte + wt / 2); tx = Math.min(tx, W - 8 - wt / 2); Q.tag(ctx, tx, Math.max(94, Math.min(ly(tx - wt / 2), ly(tx + wt / 2)) - 27), [["v = " + nz(v) + " m/s", OR, mob ? 15 : 16.5], [nz(DS) + " m ÷ " + nz(d, 2) + " s", "#5f6b7a", 14]], bo[0], bo[1] + 8, W); }
      if (!SFA.studio) orb.conseil(ctx, 96, 434, T0);
      /* carte : photo du rang et film d'un spectateur */
      var y0 = 452, x0 = 14, w0 = W - 28; Q.carte(ctx, x0, y0, w0, H - y0 - 12); var LA = x0 + 64, mi = x0 + w0 * 0.55, Tw = Math.abs(m0) * d + du0, tmax = [2.5, 4, 6, 10].filter(function(z){ return z >= Tw - 1e-9; })[0] || 10, pas = tmax <= 4 ? 1 : 2;
      var xt = function(m, p){ var R = [], z; for (z = 0; z <= m + 1e-9; z += p) R.push([z, nz(z)]); return R; }, plot = function(o){ var a, f = function(q){ return [q[0]]; }; a = D.plot(ctx, {L: o.L, R: o.R, T: o.T, B: o.B, x0: 0, x1: o.x1, y0: 0, y1: o.y1, xt: o.xt.map(f), yt: o.yt.map(f)}); o.xt.forEach(function(q){ D.T(ctx, q[1], a.X(q[0]), a.B + 13, {s: 14, w: 600, c: D.MUT}); }); o.yt.forEach(function(q){ if (q[1]) D.T(ctx, q[1], a.L - 8, a.Y(q[0]), {s: 14, w: 600, c: D.MUT, a: "right"}); }); return a; }, A = plot({L: LA, R: mi - 10, T: y0 + 46, B: H - 52, x1: (N - 1) * DS, y1: 1.12, xt: xt(7.5, 2.5), yt: [[0, "assis"], [1, "debout"]]}), B = plot({L: mi + 20, R: x0 + w0 - 18, T: y0 + 46, B: H - 52, x1: tmax, y1: 1.12, xt: xt(tmax, pas), yt: [[0, null], [1, null]]});
      D.T(ctx, mob ? "PHOTO du rang" : "PHOTO : le rang à cet instant", x0 + 14, y0 + 18, {s: 14, w: 800, c: "#a85a00", a: "left"}); D.T(ctx, mob ? "FILM du rouge" : "FILM : le spectateur rouge", mi + 14, y0 + 18, {s: 14, w: 800, c: D.RED, a: "left"}); D.T(ctx, "place (m)", A.R, A.B + 29, {s: 14, w: 700, c: D.MUT, a: "right"}); D.T(ctx, "temps (s)", B.R, B.B + 29, {s: 14, w: 700, c: D.MUT, a: "right"});
      var C = []; for (i = 0; i <= 150; i++){ var z = i / 150 * (N - 1); C.push([A.X(z * DS), A.Y(up(z, te))]); } D.line(ctx, C, "#e08a1e", 2.6); for (i = 0; i < N; i++) D.disc(ctx, A.X(i * DS), A.Y(up(i, te)), i === tr ? 5 : 3, i === tr ? D.RED : "#e08a1e");
      if (vu && !plein && (on ? t >= 13.35 && t < 16.4 : true) && z1 - z0 > nb - 0.02){ var xa = A.X(Math.min(ia, ib) * DS), xb = A.X(Math.max(ia, ib) * DS), yy = A.Y(1.12) - 8; D.arrow(ctx, (xa + xb) / 2, yy, xa, yy, "#a85a00", 1.8, 7); D.arrow(ctx, (xa + xb) / 2, yy, xb, yy, "#a85a00", 1.8, 7); D.T(ctx, nz(lg) + " m", (xa + xb) / 2, yy, {s: 14, w: 800, c: "#a85a00", halo: true, hw: 6}); }
      var ts = D.clamp(te - w.t0, 0, tmax), F = []; for (i = 0; i <= 160; i++){ z = ts * i / 160; F.push([B.X(z), B.Y(up(tr, w.t0 + z))]); } D.line(ctx, F, D.RED, 2.8); D.disc(ctx, B.X(ts), B.Y(up(tr, w.t0 + ts)), 5, D.RED); V.end();
      ro.set(0, nz(v) + " m/s (" + nz(v * 3.6, 0) + " km/h)"); ro.set(1, plein ? "tout le rang (" + N + ")" : nz(nb)); ro.set(2, nz(lg) + " m" + (plein ? " (plus que le rang)" : "")); ro.set(3, "0 m");
      nt("v = distance entre sièges / retard = 0,5/" + nz(d, 2) + D.sg(v, 1) + nz(v) + " m/s. " + (Math.abs(nb - +nb.toFixed(1)) > 1e-9 ? "Nombres arrondis. " : "") + "Dans un vrai stade, l'ola avance à environ 10 à 12 m/s, soit 20 à 25 sièges par seconde."); }
    k.draw(render); k.loop(function(){ var z = tick(); T0 += z; orb.pas(z); if (demo.on){ demo.t += z; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { te += z; if (cont.value && te > fin()) lance(bord()); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c06-ola> */

