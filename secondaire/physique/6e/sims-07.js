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
/* Chapitre 7 · Le son */
/* <v8 p6-c07-generateur> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : générateur, haut-parleur, air, micro et oscilloscope ; un bouton règle la force du son, l'autre la note */
var H = 620, BL = "#1a5fa8", OR = "#c45a08", VE = "#0f7a5c", NOM = ["do", "do♯", "ré", "ré♯", "mi", "fa", "fa♯", "sol", "sol♯", "la", "la♯", "si"], BT = [1e-5, 2e-5, 5e-5, 1e-4, 2e-4, 5e-4, 1e-3, 2e-3, 5e-3, 1e-2, 2e-2];
SFA.sim({
  id: "p6-c07-generateur", ch: "c07", tag: "Classique",
  titre: "Générateur de fréquences : hauteur, intensité, note",
  resume: "La fréquence donne la hauteur, l'amplitude donne l'intensité : deux grandeurs indépendantes.",
  but: "Le générateur fait vibrer le haut-parleur, l'air vibre, le micro envoie le signal à l'oscilloscope. Tourne les deux boutons du générateur (glisse vers le haut ou le bas), ou attrape l'anneau orange de l'écran et l'anneau bleu de la règle. Coche « Écouter » pour entendre le son (volume modéré).",
  aRetenir: "Un son pur est une onde sinusoïdale. Sa fréquence f (en hertz) fixe la hauteur : plus f est grande, plus le son est aigu. Son amplitude fixe l'intensité (le « volume ») : à fréquence égale, une amplitude plus grande donne un son plus fort. Dans l'air, λ = v/f avec v ≈ 340 m/s. L'oreille humaine perçoit environ de 20 Hz à 20 kHz : en dessous, ce sont des infrasons ; au-dessus, des ultrasons.",
  piege: "Fort ne veut pas dire aigu : amplitude et fréquence sont deux réglages indépendants. Doubler l'amplitude n'a aucun effet sur la note. Monter d'une octave, c'est doubler la fréquence (pas ajouter 100 Hz).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 24, T0 = 0, G = {}, drag = null, ph = 0, tb = 1e-3, v = {f: 440, A: 0.6};
    var gam = k.seg("Gamme", [["1", "20 Hz à 2 kHz"], ["10", "200 Hz à 20 kHz"]], "1", stop), f = k.slider("Fréquence (× gamme)", 20, 2000, 10, 440, "Hz", stop), A = k.slider("Amplitude", 0.1, 1, 0.1, 0.6, "", stop), ear = k.toggle("Écouter (volume modéré)", false, function(on){ audio(on); });
    var demo = D.demo(k, function(){ gam.set("1"); f.set(440); A.set(0.6); tb = 1e-3; }), ro = k.readouts(["Fréquence", "Période", "Longueur d'onde dans l'air", "Note la plus proche", "Niveau (0 dB : amplitude 1)"]), nt = D.note(k), cA = null, osc = null, gain = null, timer = null;
    var PT = [], sd = 77; function al(){ sd = (sd * 16807) % 2147483647; return sd / 2147483647; } for (var ip = 0; ip < 260; ip++) PT.push([(ip + al()) / 260, al()]);
    function stop(){ demo.stop(); v = {f: f.value * parseFloat(gam.value), A: +A.value}; }
    function setHz(h){ h = D.clamp(h, 20, 20000); if (h > 2000 || gam.value === "10" && h >= 200){ gam.set("10"); f.set(Math.round(h / 100) * 10); } else { gam.set("1"); f.set(Math.round(h / 10) * 10); } stop(); }
    function setA(a){ A.set(Math.round(D.clamp(a, 0.1, 1) * 10) / 10); stop(); }
    /* ---- son ---- */
    function audio(on){ try { if (!on) return coupe(); if (!cA) cA = new (window.AudioContext || window.webkitAudioContext)(); if (cA.resume) cA.resume(); osc = cA.createOscillator(); gain = cA.createGain(); osc.type = "sine"; osc.frequency.value = v.f; gain.gain.value = 0.12 * v.A; osc.connect(gain); gain.connect(cA.destination); osc.start(); timer = setInterval(function(){ if (!document.body.contains(c.cv)) coupe(); }, 400); } catch (e) { coupe(); } }
    function coupe(){ try { if (osc){ osc.stop(); osc.disconnect(); } if (gain) gain.disconnect(); if (cA){ cA.close(); cA = null; } } catch (e) {} osc = null; gain = null; if (timer){ clearInterval(timer); timer = null; } }
    /* ---- démo ---- */
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v = {A: va(t, [[3.2, 0.6], [3.8, 0.3], [6.8, 0.3], [7.4, 0.6]]), f: 440 * Math.pow(2, va(t, [[10.2, 0], [10.9, 1], [14.4, 1], [15.3, -1], [18.8, -1], [19.5, 0]]))}; gam.set("1"); f.set(Math.round(v.f / 10) * 10); A.set(Math.round(v.A * 10) / 10); }
    var TI = [[0, "Plus fort ou plus aigu ?", ""],
      [3.2, [["Amplitude ÷ 2 : ", OR], ["plus faible"]], "toujours 440 Hz : la même note"],
      [6.8, [["Amplitude × 2 : ", OR], ["plus fort"]], "toujours 440 Hz : la même note"],
      [10.2, [["Fréquence × 2 : ", BL], ["plus aigu"]], ["de 440 à 880 Hz : une octave plus haut", "880 Hz : une octave plus haut"]],
      [14.4, [["Fréquence ÷ 4 : ", BL], ["plus grave"]], ["de 880 à 220 Hz : deux octaves plus bas", "220 Hz : deux octaves plus bas"]],
      [18.8, [["Fort", OR], [" : l'amplitude. "], ["Aigu", BL], [" : la fréquence."]], "deux réglages indépendants"]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = null; if (!G.R) return; (G.h || []).forEach(function(z){ if (!h && Math.abs(p.x - z[1]) < z[3] && Math.abs(p.y - z[2]) < z[4]) h = z; }); if (type === "move"){ c.cv.style.cursor = h ? (h[0] === "r" ? "ew-resize" : "ns-resize") : "default"; return; }
      if (type === "down" && h){ stop(); drag = {k: h[0], y: p.y, x: p.x, f: v.f, A: v.A}; c.cv.style.touchAction = "none"; } if (drag && (type === "drag" || type === "down" && h && h[0] === "r")){ var d = drag.y - p.y + (drag.k[0] === "k" ? p.x - drag.x : 0); if (drag.k === "kf") setHz(drag.f * Math.pow(10, d / 70)); else if (drag.k === "ka") setA(drag.A + d / 110); else if (drag.k === "a") setA(drag.A + d / G.am); else if (drag.k === "r") setHz(Math.pow(10, 1 + D.clamp((p.x - G.R[0]) / (G.R[1] - G.R[0]), 0, 1) * 4)); k.redraw(); }
      if (type === "up") drag = null; });
    c.cv.style.touchAction = "pan-y";
    /* ---- objets ---- */
    function bouton(ctx, x, y, r, u, col, dk){ var a = (-135 + 270 * u) * Math.PI / 180, i; D.raw(ctx, function(){ for (i = 0; i <= 10; i++){ var z = (-135 + 27 * i) * Math.PI / 180; D.line(ctx, [[x + Math.sin(z) * (r + 3), y - Math.cos(z) * (r + 3)], [x + Math.sin(z) * (r + 6), y - Math.cos(z) * (r + 6)]], dk ? "#6f86a8" : "#9aa7b8", 1.3); } ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; D.disc(ctx, x, y, r, dk ? "#3a4b66" : "#46546a"); ctx.restore(); D.disc(ctx, x, y, r - 2.5, D.lin(ctx, x, y - r, x, y + r, dk ? [[0, "#5b6f90"], [1, "#2b3a52"]] : [[0, "#73839b"], [1, "#3b485c"]])); }); D.line(ctx, [[x + Math.sin(a) * r * 0.25, y - Math.cos(a) * r * 0.25], [x + Math.sin(a) * r * 0.82, y - Math.cos(a) * r * 0.82]], col, 3.6); }
    function boitier(ctx, x, y, w, h, r, dk){ D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(15,27,45,.22)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#3a4d6b"], [1, "#24344d"]] : [[0, "#fbfcfe"], [1, "#d6dde7"]]); ctx.fill(); ctx.restore(); D.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r); ctx.strokeStyle = dk ? "#56709a" : "#b4bfcd"; ctx.lineWidth = 1; ctx.stroke(); }); }
    function ecran(ctx, x, y, w, h, r){ D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, "#14243c"], [1, "#0c1728"]]); ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = 1.5; ctx.stroke(); }); }
    function hz(z){ return z >= 9999.5 ? D.nz(z / 1000, 1) + " kHz" : D.fx(z, 0) + " Hz"; }
    function ms(T){ return T >= 0.01 ? D.fx(T * 1e3, 1) + " ms" : T >= 0.001 ? D.fx(T * 1e3, 2) + " ms" : D.fx(T * 1e6, 0) + " µs"; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, h = D.titre(t, TI), fr = v.f, a = v.A, T = 1 / fr, i, x, y; G.h = [];
      if (osc) try { osc.frequency.value = fr; gain.gain.value = 0.12 * a; } catch (e) {}
      var n12 = Math.round(12 * Math.log(fr / 440) / Math.LN2), midi = n12 + 69, oc = Math.floor(midi / 12) - 2, nom = NOM[((midi % 12) + 12) % 12] + "_{" + (oc > 0 ? oc : "−" + (1 - oc)) + "}", fn = 440 * Math.pow(2, n12 / 12), ct = 1200 * Math.log(fr / fn) / Math.LN2, lam = 340 / fr;
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.25)); else D.head(ctx, W, [[hz(fr), BL], [Math.abs(ct) < 8 ? ", note " + nom : ", proche du " + nom]], fr < 200 ? "son grave" : fr < 2000 ? "son ni grave ni très aigu" : fr <= 16000 ? "son aigu" : ["très aigu : beaucoup d'adultes ne l'entendent plus", "très aigu, peu d'adultes l'entendent"], {t: ["amplitude " + D.fx(a, 1), "A = " + D.fx(a, 1)], c: OR});
      /* ---- paillasse ---- */
      D.card(ctx, 10, 92, W - 20, 212); var yt = 276, cy = 200, gx = mob ? 20 : 26, gw = mob ? 110 : 140, hx = gx + gw + (mob ? 12 : 26), hw = mob ? 38 : 50, ax0 = hx + hw + 5, mx = W - (mob ? 36 : 46), ax1 = mx - 17;
      D.raw(ctx, function(){ D.rr(ctx, 18, yt, W - 36, 7, 3.5); ctx.fillStyle = dk ? "#3a4d6b" : "#c9d2de"; ctx.fill(); });
      /* air : zones serrées et zones étalées qui avancent */
      var lp = D.clamp((mob ? 52 : 78) * 440 / fr, 13, 460), kk = 2 * Math.PI / lp, N = mob ? 150 : 250, am = a * Math.min(11, lp * 0.125), st = [], m = Math.min(110, Math.ceil((ax1 - ax0) / 2.5)); for (i = 0; i <= m; i++){ var z = ax0 + (ax1 - ax0) * i / m; st.push([i / m, "rgba(" + (dk ? "110,170,255," : "40,110,200,") + (0.05 + 0.40 * a * (0.5 - 0.5 * Math.cos(kk * (z - ax0) - ph))).toFixed(3) + ")"]); }
      D.raw(ctx, function(){ D.rr(ctx, ax0, cy - 58, ax1 - ax0, 116, 8); ctx.fillStyle = D.lin(ctx, ax0, 0, ax1, 0, st); ctx.fill(); });
      for (i = 0; i < N; i++){ var u = PT[mob ? Math.floor(i * 260 / N) : i][0], w = PT[i][1], x0 = ax0 + 6 + u * (ax1 - ax0 - 12); x = x0 + am * Math.sin(kk * (x0 - ax0) - ph); if (x > ax0 + 2 && x < ax1 - 2) D.disc(ctx, x, cy - 53 + 106 * w, 1.7, dk ? "#a9c9f5" : "#24588f"); }
      D.T(ctx, mob ? "air, au ralenti" : "l'air vibre (au ralenti)", (ax0 + ax1) / 2, 126, {s: 13, w: 700, c: D.MUT});
      if (!on && lp > 42 && lp < (ax1 - ax0) * 0.72){ var q0 = ax0 + lp * (0.5 + ((ph / 6.2832) % 1)), ql; while (q0 + lp > ax1 - 3) q0 -= lp; if (q0 > ax0 + 2){ ql = (lam >= 1 ? D.fx(lam, 2) + " m" : D.fx(lam * 100, 0) + " cm"); D.arrow(ctx, q0 + lp / 2, cy + 48, q0, cy + 48, VE, 2, 7); D.arrow(ctx, q0 + lp / 2, cy + 48, q0 + lp, cy + 48, VE, 2, 7); D.T(ctx, "λ" + D.sg(lam, 2) + ql, q0 + lp / 2, cy + 33, {s: 14, w: 800, c: VE, halo: true}); } }
      /* câbles */
      function cable(P, col){ D.raw(ctx, function(){ ctx.save(); ctx.lineCap = "round"; [[4.4, D.shade(col, -0.25)], [2, D.shade(col, 0.25)]].forEach(function(s){ ctx.strokeStyle = s[1]; ctx.lineWidth = s[0]; ctx.beginPath(); ctx.moveTo(P[0], P[1]); ctx.bezierCurveTo(P[2], P[3], P[4], P[5], P[6], P[7]); ctx.stroke(); }); ctx.restore(); }); }
      cable([gx + gw - 2, 250, gx + gw + 14, 250, hx - 14, 216, hx + 2, 216], dk ? "#8a97aa" : "#56657b"); cable([mx, yt - 2, mx + 20, yt + 14, mx - 30, 300, mx - 26, 322], dk ? "#8a97aa" : "#56657b");
      /* générateur */
      boitier(ctx, gx, 122, gw, 154, 10, dk); ecran(ctx, gx + 9, 131, gw - 18, 36, 6); D.raw(ctx, function(){ D.T(ctx, hz(fr), gx + gw / 2, 150, {s: mob ? 18 : 21, w: 800, c: "#8fd0ff"}); });
      var kr = mob ? 13 : 17, kx = gx + (mob ? 22 : 32), ky = [199, 246]; bouton(ctx, kx, ky[0], kr, Math.log(fr / 20) / Math.log(1000), dk ? "#8fc4ff" : "#7fc0ff", dk); bouton(ctx, kx, ky[1], kr, (a - 0.1) / 0.9, "#ffb061", dk); D.T(ctx, "fréquence", kx + kr + (mob ? 8 : 10), ky[0], {s: mob ? 12.2 : 14, w: 800, c: BL, a: "left"}); D.T(ctx, "amplitude", kx + kr + (mob ? 8 : 10), ky[1], {s: mob ? 12.2 : 14, w: 800, c: OR, a: "left"}); G.h.push(["kf", gx + gw / 2, ky[0], gw / 2, 22], ["ka", gx + gw / 2, ky[1], gw / 2, 22]);
      /* haut-parleur vu en coupe : la membrane avance et recule */
      boitier(ctx, hx, 126, hw, 150, 6, dk); var dx = a * 6.5 * Math.sin(-ph), x1 = hx + hw - 1, bo = mob ? 15 : 20; D.raw(ctx, function(){ D.rr(ctx, hx + 5, cy - 62, hw - 5, 124, 4); ctx.fillStyle = dk ? "#101c30" : "#8d9bb0"; ctx.fill(); D.rr(ctx, hx + 4, cy - 25, bo - 3, 50, 3); ctx.fillStyle = D.lin(ctx, 0, cy - 25, 0, cy + 25, [[0, "#6b7a91"], [0.5, "#aab6c6"], [1, "#4b5a70"]]); ctx.fill();
        D.rr(ctx, hx + bo - 4 + dx, cy - 11, 9, 22, 2); ctx.fillStyle = "#d98a3a"; ctx.fill(); ctx.beginPath(); ctx.moveTo(hx + bo + 3 + dx, cy - 12); ctx.lineTo(x1 - 3 + dx, cy - 54); ctx.lineTo(x1 - 3 + dx, cy + 54); ctx.lineTo(hx + bo + 3 + dx, cy + 12); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, cy - 54, 0, cy + 54, dk ? [[0, "#c3cfdf"], [0.5, "#7f91ab"], [1, "#4e5f79"]] : [[0, "#4d5b70"], [0.5, "#26313f"], [1, "#161e29"]]); ctx.fill(); D.line(ctx, [[x1 - 3 + dx, cy - 54], [x1, cy - 62]], "#c4572b", 4); D.line(ctx, [[x1 - 3 + dx, cy + 54], [x1, cy + 62]], "#c4572b", 4); ctx.beginPath(); ctx.ellipse(hx + bo + 10 + dx, cy, 6, 13, 0, -1.5708, 1.5708); ctx.fillStyle = dk ? "#e3e9f1" : "#8a98ab"; ctx.fill(); });
      /* micro */
      D.raw(ctx, function(){ var s = a * 1.6 * Math.sin(kk * (ax1 - ax0) - ph); D.rr(ctx, mx - 15, yt - 5, 30, 6, 3); ctx.fillStyle = dk ? "#8a97aa" : "#56657b"; ctx.fill(); D.line(ctx, [[mx, cy + 8], [mx, yt - 4]], dk ? "#8a97aa" : "#56657b", 4); D.rr(ctx, mx - 4, cy - 9, 30 - (mob ? 8 : 0), 18, 8); ctx.fillStyle = D.lin(ctx, 0, cy - 9, 0, cy + 9, [[0, "#8796ab"], [1, "#3f4c60"]]); ctx.fill(); D.disc(ctx, mx - 3 + s, cy, 14, D.rad(ctx, mx - 7 + s, cy - 5, 1, 16, [[0, "#f3f6fa"], [0.6, "#aab6c6"], [1, "#6b7a91"]])); ctx.strokeStyle = "rgba(40,52,70,.45)"; ctx.lineWidth = 1; for (var j = -2; j <= 2; j++){ ctx.beginPath(); ctx.ellipse(mx - 3 + s, cy, 14, Math.abs(j) * 5 + 0.5, 0, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.ellipse(mx - 3 + s, cy, Math.abs(j) * 5 + 0.5, 14, 0, 0, 6.2832); ctx.stroke(); } });
      D.T(ctx, "haut-parleur", hx + hw / 2, 293, {s: 12.5, w: 700, c: D.MUT}); D.T(ctx, "micro", mx - 2, 112, {s: 12.5, w: 700, c: D.MUT}); D.T(ctx, "générateur", gx + gw / 2, 108, {s: 12.5, w: 700, c: D.MUT});
      /* ---- oscilloscope ---- */
      var P = f.value * parseFloat(gam.value), np = fr * 10 * tb; if (np < 1.9 || np > 12){ for (i = 0; i < BT.length; i++) if (fr * 10 * BT[i] >= 2 - 1e-9) break; tb = BT[Math.min(i, BT.length - 1)]; } var sy = 318, sh = 206, L = mob ? 66 : 86, R = W - 26, TT = 330, B = 490, w0 = R - L, cm = (TT + B) / 2, dv = (B - TT) / 6, yA = cm - a * 2.02 * dv; G.am = 2.02 * dv;
      boitier(ctx, 10, sy, W - 20, sh, 14, dk); ecran(ctx, L, TT, w0, B - TT, 8);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, L, TT, w0, B - TT, 8); ctx.clip(); for (i = 1; i < 10; i++) D.line(ctx, [[L + w0 * i / 10, TT], [L + w0 * i / 10, B]], "rgba(150,190,240," + (i === 5 ? 0.32 : 0.14) + ")", 1); for (i = 1; i < 6; i++) D.line(ctx, [[L, TT + dv * i], [R, TT + dv * i]], "rgba(150,190,240," + (i === 3 ? 0.42 : 0.14) + ")", 1);
        D.line(ctx, [[L, yA], [R, yA]], "rgba(255,176,97,.75)", 1.4, [5, 5]); var Q = [], ns = Math.min(900, Math.round(w0 * 2)), sg = function(u){ return cm - a * 2.02 * dv * Math.sin(2 * Math.PI * fr * 10 * tb * u); }; for (i = 0; i <= ns; i++) Q.push([L + w0 * i / ns, sg(i / ns)]); D.line(ctx, Q, "rgba(127,200,255,.22)", 9); D.line(ctx, Q, "#8fd0ff", 3);
        var ub = (T0 * 0.3) % 1, bx = L + w0 * ub, by = sg(ub); D.disc(ctx, bx, by, 15, D.rad(ctx, bx, by, 0, 15, [[0, "rgba(255,255,255,.9)"], [0.3, "rgba(170,220,255,.5)"], [1, "rgba(170,220,255,0)"]]));
        /* période entre deux crêtes */
        var pT = w0 / (fr * 10 * tb), c0 = L + pT / 4, c1 = c0 + pT, yb = TT + 13; [c0, c1].forEach(function(z){ D.line(ctx, [[z, yb - 5], [z, yA]], "rgba(111,224,170,.6)", 1.2, [3, 3]); }); D.line(ctx, [[c0, yb], [c1, yb]], "#6fe0aa", 2.4); D.line(ctx, [[c0, yb - 5], [c0, yb + 5]], "#6fe0aa", 2.4); D.line(ctx, [[c1, yb - 5], [c1, yb + 5]], "#6fe0aa", 2.4); D.T(ctx, "T" + (Math.abs(T * (T < 1e-3 ? 1e6 : T < 1e-2 ? 1e5 : 1e4) - Math.round(T * (T < 1e-3 ? 1e6 : T < 1e-2 ? 1e5 : 1e4))) < 1e-6 ? " = " : " ≈ ") + ms(T), c1 + 8, yb, {s: 14.5, w: 800, c: "#6fe0aa", a: "left"}); ctx.restore(); });
      /* amplitude : flèche dans la marge, anneau à glisser */
      var xa = L - (mob ? 17 : 24); D.arrow(ctx, xa, cm, xa, yA, OR, 3, 9); D.line(ctx, [[xa - 6, cm], [L, cm]], D.MUT, 1.2, [3, 3]); D.T(ctx, D.fx(a, 1), xa - (mob ? 7 : 8), (cm + yA) / 2, {s: 15, w: 800, c: OR, a: "right"}); if (!mob) D.T(ctx, "amplitude", 17, cm + 16, {s: 12.6, w: 800, c: OR, a: "left"}); if (!on) D.appel(ctx, L, yA, 9, OR, T0); D.dot(ctx, L, yA, OR, 7); G.h.push(["a", L, yA, 26, 22]);
      var tx = tb >= 1e-3 ? D.fx(tb * 1e3, 0) + " ms" : D.fx(tb * 1e6, 0) + " µs"; D.raw(ctx, function(){ D.disc(ctx, 30, 508, 4, "#46c98a"); }); D.T(ctx, "oscilloscope", 42, 508, {s: 13, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "1 carreau = " + tx, R, 508, {s: 14, w: 800, c: VE, a: "right"});
      /* ---- domaine audible ---- */
      D.card(ctx, 10, 534, W - 20, 76); var r0 = G.R0 = 32, r1 = W - 32, lg = function(z){ return r0 + (Math.log10(z) - 1) / 4 * (r1 - r0); }; G.R = [r0, r1]; D.raw(ctx, function(){ [[10, 20, "#e9a49a"], [20, 2e4, "#8fd0ae"], [2e4, 1e5, "#b9a6e6"]].forEach(function(z){ ctx.fillStyle = dk ? D.shade(z[2], -0.3) : z[2]; ctx.fillRect(lg(z[0]), 566, lg(z[1]) - lg(z[0]), 11); }); });
      D.T(ctx, "infrasons", r0 - 8, 550, {s: 12.5, w: 800, c: D.RED, a: "left"}); D.T(ctx, mob ? "sons audibles" : "sons audibles : 20 Hz à 20 kHz", (lg(20) + lg(2e4)) / 2, 550, {s: 12.5, w: 800, c: VE}); D.T(ctx, "ultrasons", r1 + 8, 550, {s: 12.5, w: 800, c: "#6236c4", a: "right"});
      [[10, "10 Hz"], [100, "100 Hz"], [1000, "1 kHz"], [1e4, "10 kHz"], [1e5, "100 kHz"]].forEach(function(z, j){ D.T(ctx, z[1], j === 0 ? r0 - 8 : j === 4 ? r1 + 8 : lg(z[0]), 594, {s: 12.2, w: 600, c: D.MUT, a: j === 0 ? "left" : j === 4 ? "right" : "center"}); }); if (!on) D.appel(ctx, lg(fr), 571.5, 9, BL, T0); D.dot(ctx, lg(fr), 571.5, BL, 8); G.h.push(["r", (r0 + r1) / 2, 571, (r1 - r0) / 2 + 10, 18]);
      V.end();
      ro.set(0, D.fx(fr, 0) + " Hz"); ro.set(1, ms(T)); ro.set(2, lam >= 1 ? D.fx(lam, 2) + " m" : D.fx(lam * 100, 1) + " cm"); ro.set(3, nom.replace(/_\{(.+)\}/, function(m, d){ return "<sub>" + d + "</sub>"; }) + " (" + D.fx(fn, 1) + " Hz)"); ro.set(4, Math.abs(a - 1) < 1e-9 ? "0 dB" : D.fx(20 * Math.log10(a), 1) + " dB");
      nt(fr > 16000 ? "Très aigu : beaucoup d'adultes n'entendent plus cette fréquence." : on ? "Une seule grandeur change à la fois : regarde la hauteur de la courbe, puis l'écart entre ses crêtes." : Math.abs(ct) < 0.5 ? "C'est exactement la note indiquée. Repère : le la₃ du diapason vaut 440 Hz." : "La fréquence est " + (ct > 0 ? "un peu au-dessus" : "un peu au-dessous") + " de la note indiquée (écart " + D.fx(Math.abs(ct), 0) + " centième" + (Math.abs(ct) >= 1.5 ? "s" : "") + " de demi-ton). Repère : la₃ = 440 Hz.", ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } var lp = D.clamp(78 * 440 / v.f, 13, 460); ph += 2 * Math.PI * dt * Math.min(3.2, 85 / lp); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c07-generateur> */

/* <v8 p6-c07-doppler> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la rue, l'ambulance et le passant ; les ondes s'étalent sur le sol, la note entendue se trace dessous */
var Q = D.Q, H = 620, VS = 340, CV = 0.64, LA = 0.25, LB = 0.34, BL = "#1f66c9", OR = "#c45a08", VE = "#0f7a5c", RO = "#c8372d";
SFA.sim({
  id: "p6-c07-doppler", ch: "c07", tag: "Animation · Doppler",
  titre: "Effet Doppler et mur du son",
  resume: "Une ambulance passe devant toi : ondes serrées devant (son aigu), étirées derrière (son grave). Au-delà de 340 m/s, c'est le mur du son. Conduis-la toi-même.",
  but: "La source émet toujours la même fréquence f₀. Regarde les ondes sur le sol et la note entendue par le passant. Règle la vitesse, ou attrape l'ambulance et conduis-la. Glisse la maquette pour la tourner. Au-delà de 120 m/s, un avion remplace l'ambulance : dépasse 340 m/s pour voir le cône de Mach.",
  aRetenir: "Si la source s'approche à la vitesse v_s (< v), on entend f' = f₀·v/(v − v_s), plus aigu ; si elle s'éloigne, f' = f₀·v/(v + v_s), plus grave. La fréquence émise ne change pas : ce sont les ondes qui se serrent devant et s'étirent derrière. À v_s > v apparaît un cône de Mach, d'angle sin α = v/v_s, avec une onde de choc (le « bang »).",
  piege: "L'ambulance ne change pas de note : elle émet toujours f₀, c'est le son reçu qui change. Et la formule ne s'applique pas à v_s ≥ v : devant la source, il n'y a plus de son avant son arrivée. Dessin : le son est très ralenti et la vitesse par défaut (100 m/s) exagérée pour bien voir ; à 90 km/h, 500 Hz devient environ 540 Hz puis 466 Hz.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25.6, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c);
    var f0 = k.slider("Fréquence émise f₀", 200, 1000, 10, 500, "Hz", stop), vs = k.slider("Vitesse de la source v_s", 0, 600, 10, 100, "m/s", function(){ man = false; stop(); refait(); });
    k.button("Nouveau passage", function(){ stop(); man = false; passe(); }, true);
    var demo = D.demo(k, function(){ f0.set(500); vs.set(100); man = false; orb.remet(); }), ro = k.readouts(["Nombre de Mach v_s/v", "Devant la source (dans l'axe)", "Derrière la source (dans l'axe)", "Demi-angle du cône"]), nt = D.note(k);
    var U = CV / VS, T1 = 11.5, T5 = 20.6, LENT = 0.08, XD = -1.03, man = false, cible = 0, vm = 0, st = {tau: 0, x: 0}, his = [], gr = [], bang = -9, sonne = true;
    /* ---- mouvement : la démo est une fonction du temps ; ensuite on garde l'histoire de la source ---- */
    function etat(t){ if (t < T1) return {tau: t, x0: XD, te: 0}; var s = t - T1, d = T5 - T1, u = s < d ? LENT * s : LENT * d + s - d; return {tau: 100 + u, x0: -0.27, te: 100}; }
    function pos(te){ if (demo.on){ var e = etat(demo.t); return e.x0 + 100 * U * (te - e.te); } var n = his.length, a = 0, b = n - 1, m; if (!n) return st.x; if (te <= his[0][0]) return his[0][1] + his.v0 * (te - his[0][0]); if (te >= his[b][0]) return his[b][1]; while (b - a > 1){ m = (a + b) >> 1; if (his[m][0] <= te) a = m; else b = m; } return D.lerp(his[a][1], his[b][1], (te - his[a][0]) / (his[b][0] - his[a][0] || 1)); }
    /* fréquence entendue au temps tau : on remonte jusqu'à l'instant où ce son a été émis */
    function entend(tau, X, f){ var h = 0.04, te = tau, g1 = tau + Math.hypot(LA - X(tau), LB) / CV, g0, i; for (i = 0; i < 260; i++){ te -= h; g0 = te + Math.hypot(LA - X(te), LB) / CV; if (g0 <= tau) return f * h / (g1 - g0); g1 = g0; } return null; }
    function stop(){ if (!demo.on) return; var e = etat(demo.t), i; his = []; for (i = 0; i <= 8; i++) his.push([e.tau - 8 + i, pos(e.tau - 8 + i)]); his.v0 = 100 * U; st = {tau: e.tau, x: pos(e.tau)}; gr = []; demo.stop(); }
    /* vitesse changée : on repart comme si la source avait toujours eu cette vitesse, les ondes dessinées suivent */
    function refait(){ if (vs.value >= VS && st.x > -0.4) st.x = -1.42; his = [[st.tau, st.x]]; his.v0 = vs.value * U; gr = []; sonne = true; }
    function passe(){ st.x = -1.42; his = [[st.tau, st.x]]; his.v0 = vs.value * U; gr.push(null); }
    var KD = (function(){ var L = [], t; for (t = 0; t <= T1 + 0.01; t += 0.1) L.push([t, entend(t, function(te){ return XD + 100 * U * te; }, 500)]); return L; })();
    function avance(dt){ var v = vs.value * U, x1; if (man){ x1 = D.clamp(st.x + (cible - st.x) * Math.min(1, dt * 7), st.x - 0.85 * CV * dt, st.x + 0.85 * CV * dt); } else x1 = st.x + v * dt;
      vm = D.lerp(vm, dt > 0 ? (x1 - st.x) / dt : 0, 0.35); st.tau += dt; st.x = x1; his.push([st.tau, x1]); while (his.length > 2 && his[1][0] < st.tau - 9) his.shift(); if (!man && x1 > 1.5 + Math.max(0, vs.value / VS - 0.9) * 2) passe();
      var f = entend(st.tau, pos, +f0.value); if (f !== null && !sonne) bang = st.tau; sonne = f !== null; gr.push([st.tau, f === null ? null : f / f0.value]); while (gr.length && (!gr[0] || gr[0][0] < st.tau - 12)) gr.shift(); return f; }
    var TI = [[0, "Pourquoi la note change-t-elle ?"],
      [3.2, [["Elle arrive : "], ["son plus aigu", BL]], "la sirène émet pourtant 500 Hz"],
      [6.1, [["Elle passe : "], ["la note descend", BL]]],
      [8.5, [["Elle s'éloigne : "], ["son plus grave", BL]]],
      [T1, [["Devant, ondes serrées : "], ["708 Hz", BL]], "au ralenti : 340 m/s ÷ 0,48 m ≈ 708 Hz"],
      [16, [["Derrière, ondes étirées : "], ["386 Hz", BL]], "au ralenti : 340 m/s ÷ 0,88 m ≈ 386 Hz"],
      [T5, "Serrées : aigu. Étirées : grave.", "la sirène, elle, n'a pas changé de note"]];
    c.pointer(function(type, q){ var p = V.pt(q), Y = G.Y; if (!Y) return; var h = G.src && Math.abs(p.x - G.src[0]) < G.src[2] && Math.abs(p.y - G.src[1]) < G.src[2] * 0.72; if (orb.geste(type, p, h || man || p.y > G.cy)) return;
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < G.cy ? "grab" : "default"; return; }
      if (type === "down" && h){ stop(); man = true; G.dx = Y.inv(p.x, p.y, 0.2)[0] - st.x; } if (man && (type === "down" || type === "drag")) cible = D.clamp(Y.inv(p.x, p.y, 0.2)[0] - G.dx, -1.1, 1.1); if (type === "up" && man){ man = false; his.v0 = 0; } });
    /* ---- objets ---- */
    function roue(ctx, Y, a, b, tour){ var r = 0.072; Y.plan(ctx, [a, b, r], [r, 0, 0], [0, 0, r], function(x){ D.disc(x, 0, 0, 1, Y.n ? "#0a1322" : "#1c2a3c"); D.disc(x, 0, 0, 0.58, Y.n ? "#9fb3d1" : "#dbe3ec"); x.strokeStyle = Y.n ? "#0a1322" : "#4b5c72"; x.lineWidth = 0.16; for (var i = 0; i < 5; i++){ var z = -tour / r + i * 1.25664; x.beginPath(); x.moveTo(0, 0); x.lineTo(0.55 * Math.cos(z), 0.55 * Math.sin(z)); x.stroke(); } }); }
    function ambulance(ctx, Y, a, T){ var w = 0.18, n = Y.n, bl = n ? "#c9d5e6" : "#f7f9fc", vi = n ? "#14243f" : "#27405f", or = n ? "#c96a1c" : "#ec7a1c", fl = n ? "#2f5fae" : "#2567c0", x0 = a - 0.43, x1 = a + 0.43, z = 0.46, on = Math.floor(T * 4) % 2;
      Y.poly(ctx, [[x0, -w, 0.002], [x1 + 0.08, -w, 0.002], [x1 + 0.08, w * 1.45, 0.002], [x0, w * 1.45, 0.002]], n ? "#000814" : "#26384d", 0.26); [-0.27, 0.27].forEach(function(f){ roue(ctx, Y, a + f, -w + 0.02, a); });
      var P = [[x0, 0.07], [x0, z], [a + 0.16, z], [a + 0.17, 0.41], [a + 0.30, 0.235], [x1, 0.20], [x1, 0.07]];
      function f2(i, c0){ Y.poly(ctx, [[P[i][0], -w, P[i][1]], [P[i + 1][0], -w, P[i + 1][1]], [P[i + 1][0], w, P[i + 1][1]], [P[i][0], w, P[i][1]]], c0); }
      f2(1, D.shade(bl, 0.4)); f2(2, D.shade(bl, -0.12)); f2(3, D.shade(bl, -0.06)); Y.poly(ctx, [[a + 0.18, -w + 0.03, 0.40], [a + 0.29, -w + 0.03, 0.25], [a + 0.29, w - 0.03, 0.25], [a + 0.18, w - 0.03, 0.40]], vi); f2(4, D.shade(bl, 0.1)); f2(5, D.shade(bl, -0.16)); Y.poly(ctx, [[x1 + 0.001, -w, 0.07], [x1 + 0.001, w, 0.07], [x1 + 0.001, w, 0.105], [x1 + 0.001, -w, 0.105]], D.shade(vi, 0.1)); [-w + 0.03, w - 0.09].forEach(function(b){ Y.poly(ctx, [[x1 + 0.002, b, 0.125], [x1 + 0.002, b + 0.06, 0.125], [x1 + 0.002, b + 0.06, 0.165], [x1 + 0.002, b, 0.165]], "#ffe08a"); });
      Y.poly(ctx, P.map(function(p){ return [p[0], w, p[1]]; }), D.shade(bl, -0.07)); function pl(l, col){ Y.poly(ctx, l.map(function(p){ return [a + p[0], w + 0.002, p[1]]; }), col); }
      pl([[-0.43, 0.20], [-0.43, 0.27], [0.27, 0.27], [0.30, 0.235], [0.36, 0.22], [0.36, 0.20]], or); pl([[-0.43, 0.175], [-0.43, 0.19], [0.43, 0.19], [0.43, 0.175]], fl); pl([[0.05, 0.285], [0.05, 0.40], [0.155, 0.40], [0.235, 0.285]], vi);
      Y.plan(ctx, [a - 0.20, w + 0.003, 0.36], [0.01, 0, 0], [0, 0, -0.01], function(x){ x.fillStyle = n ? "#173764" : "#1f4f97"; x.font = "900 13px Mulish, system-ui, sans-serif"; x.textBaseline = "middle"; x.textAlign = "center"; x.fillText("SAMU", 0, 0); });
      [-0.27, 0.27].forEach(function(f){ roue(ctx, Y, a + f, w + 0.008, a); });
      [[-0.15, 0], [0.03, 1]].forEach(function(g){ var q = Y.I(a + 0.07, g[0] + 0.05, z + 0.03), al = on === g[1]; if (al) D.disc(ctx, q[0], q[1], Y.S * 0.16, D.rad(ctx, q[0], q[1], 0, Y.S * 0.16, [[0, "rgba(70,140,255,.75)"], [1, "rgba(70,140,255,0)"]])); Y.boite(ctx, a + 0.03, g[0], z, 0.08, 0.12, 0.05, al ? "#5aa2ff" : "#1c4f9c"); }); }
    function avion(ctx, Y, a){ var n = Y.n, g = n ? "#c3d0e3" : "#f4f7fb", z = 0.36, e = n ? "#56709a" : "#7f97b8", bl = n ? "#2f5fae" : "#2567c0", om = n ? "#000814" : "#26384d"; Y.poly(ctx, [[a - 0.45, -0.05, 0.002], [a + 0.50, 0, 0.002], [a - 0.45, 0.05, 0.002]], om, 0.28); Y.poly(ctx, [[a + 0.12, 0, 0.002], [a - 0.30, -0.36, 0.002], [a - 0.30, 0.36, 0.002]], om, 0.22);
      Y.poly(ctx, [[a + 0.16, -0.04, z], [a - 0.22, -0.40, z], [a - 0.34, -0.40, z], [a - 0.28, -0.04, z]], e); Y.poly(ctx, [[a - 0.34, -0.03, z + 0.02], [a - 0.47, -0.17, z + 0.02], [a - 0.53, -0.17, z + 0.02], [a - 0.48, -0.03, z + 0.02]], e);
      var P = [[-0.50, 0.030], [-0.44, 0.060], [-0.10, 0.075], [0.22, 0.066], [0.42, 0.036], [0.58, 0.004]], i, H0 = [], B0 = []; P.forEach(function(p){ var q = Y.I(a + p[0], 0, z); H0.push([q[0], q[1] - p[1] * Y.S]); B0.unshift([q[0], q[1] + p[1] * Y.S]); }); var q0 = Y.I(a, 0, z); ctx.beginPath(); H0.concat(B0).forEach(function(q, j){ ctx[j ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = D.lin(ctx, q0[0], q0[1] - 0.075 * Y.S, q0[0], q0[1] + 0.075 * Y.S, [[0, D.shade(g, 0.4)], [0.55, g], [1, D.shade(g, -0.34)]]); ctx.fill();
      Y.poly(ctx, [[a + 0.20, 0.04, z - 0.02], [a - 0.18, 0.42, z - 0.02], [a - 0.30, 0.42, z - 0.02], [a - 0.24, 0.04, z - 0.02]], D.shade(e, 0.22)); Y.poly(ctx, [[a - 0.30, 0.03, z], [a - 0.43, 0.18, z], [a - 0.50, 0.18, z], [a - 0.45, 0.03, z]], D.shade(e, 0.22)); Y.poly(ctx, [[a - 0.24, 0, z + 0.05], [a - 0.42, 0, z + 0.27], [a - 0.52, 0, z + 0.27], [a - 0.48, 0, z + 0.03]], bl);
      for (i = 0; i < 5; i++){ var w = Y.I(a - 0.16 + i * 0.08, 0, z + 0.03); D.disc(ctx, w[0], w[1], Y.S * 0.013, n ? "#27405f" : "#3a5f8d"); } var k0 = Y.I(a + 0.33, 0, z + 0.035); ctx.beginPath(); ctx.ellipse(k0[0], k0[1], Y.S * 0.06, Y.S * 0.022, Math.atan2(Y.I(1, 0, 0)[1] - Y.I(0, 0, 0)[1], Y.I(1, 0, 0)[0] - Y.I(0, 0, 0)[0]), 0, 6.2832); ctx.fillStyle = n ? "#27405f" : "#2b4a72"; ctx.fill(); }
    function passant(ctx, Y, a, b){ var e = 0.86, n = Y.n, pa = n ? "#33466a" : "#2c3a52", pu = n ? "#8ca3c4" : "#5d7596", pe = n ? "#c99a78" : "#e0ab84", s = Y.S * e; Y.ombre(ctx, a, b, 0.09, 0.3); [-0.03, 0.03].forEach(function(d){ Y.tige(ctx, [a, b + d * e, 0.01], [a, b + d * 0.75 * e, 0.20 * e], 0.046 * e, pa); });
      var p = Y.I(a, b, 0.20 * e), q = Y.I(a, b, 0.375 * e), w0 = 0.052 * e * Y.rx, w1 = 0.070 * e * Y.rx; ctx.fillStyle = D.lin(ctx, p[0] - w1, 0, p[0] + w1, 0, [[0, D.shade(pu, 0.2)], [0.55, pu], [1, D.shade(pu, -0.25)]]); ctx.beginPath(); ctx.moveTo(p[0] - w0, p[1]); ctx.lineTo(q[0] - w1, q[1] + 0.03 * s); ctx.quadraticCurveTo(q[0] - w1, q[1] - 0.012 * s, q[0] - w1 * 0.45, q[1] - 0.018 * s); ctx.lineTo(q[0] + w1 * 0.45, q[1] - 0.018 * s); ctx.quadraticCurveTo(q[0] + w1, q[1] - 0.012 * s, q[0] + w1, q[1] + 0.03 * s); ctx.lineTo(p[0] + w0, p[1]); ctx.quadraticCurveTo(p[0], p[1] + 0.025 * s, p[0] - w0, p[1]); ctx.fill();
      Y.tige(ctx, [a, b + 0.068 * e, 0.34 * e], [a + 0.01, b + 0.08 * e, 0.20 * e], 0.032 * e, D.shade(pu, -0.14)); Y.bille(ctx, a, b, 0.455 * e, 0.052 * e, pe); var h = Y.I(a, b, 0.455 * e), R = 0.057 * s; ctx.beginPath(); ctx.arc(h[0], h[1], R * 1.06, Math.PI * 1.02, Math.PI * 1.98); ctx.fillStyle = n ? "#4b3826" : "#4a3526"; ctx.fill(); }
    /* ---- dessin ---- */
    function dix(f){ return Math.round(f / 10) * 10; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), e = on ? etat(t) : null, tau = on ? e.tau : st.tau, xs = on ? pos(tau) : st.x, F = on ? 500 : +f0.value, vv = on ? 100 : man ? Math.abs(vm) / U : +vs.value, M = vv / VS, sens = !on && man && vm < 0 ? -1 : 1, lent = on && t >= T1 && t < T5;
      var fd = M < 0.9999 ? F / (1 - M) : null, fb = F / (1 + M), fe = on ? entend(tau, pos, 500) : (gr.length && gr[gr.length - 1] ? gr[gr.length - 1][1] && gr[gr.length - 1][1] * F : null), h = D.titre(t, TI), jet = vv > 120 && !man, bb = tau - bang < 0.7 && !on;
      Q.fond(ctx, c.W, c.H); var hz = function(z){ return D.fx(z, 0) + "\u00a0Hz"; };
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (man) Q.head(ctx, W, M < 0.02 ? "Conduis l'ambulance" : [["Le passant entend "], [fe === null ? "…" : "≈ " + D.fx(dix(fe), 0) + "\u00a0Hz", BL]], ["rapproche-la ou éloigne-la : la note change", "approche-la, éloigne-la"]);
      else if (M < 0.01) Q.head(ctx, W, [["Immobile : "], [hz(F) + " partout", BL]], "les ondes sont aussi écartées devant que derrière"); else if (fd !== null) Q.head(ctx, W, [["Devant "], [hz(fd), BL], [", derrière "], [hz(fb), BL]], ["la source émet " + hz(F) + " et avance à " + vv + " m/s", "émis : " + hz(F) + ", à " + vv + " m/s"]);
      else if (vv === VS) Q.head(ctx, W, [["340 m/s : "], ["le mur du son", RO]], ["les ondes s'empilent devant la source"]); else Q.head(ctx, W, [["Mach " + D.nz(M, 2) + " : "], ["il devance son bruit", RO]], ["rien avant le « bang », puis " + hz(fb) + " quand il s'éloigne", "rien avant le « bang »"]);
      var a0 = -1.45, a1 = 1.45, b0 = -0.70, b1 = 0.62, cy = G.cy = mob ? 376 : 430, SS = Math.min(W / 3.74, 126), Y = G.Y = Q.cadre(SS, W * 0.485, mob ? 220 : 268, dk, orb, [[a0, b0, 0.45], [a1, b0, 0.3], [a0, b1, 0], [a1, b1, -0.16], [a0, b1, -0.16]], W, 78, cy - 8);
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "r", function(x){ Y.socle(x, a0, a1, b0, b1, {sol: dk ? "#e3e9f1" : "#e6ecf3", ep: 0.14}); Y.poly(x, [[a0, b0, 0], [a1, b0, 0], [a1, -0.44, 0], [a0, -0.44, 0]], dk ? "#1f4a3a" : "#b5d89a"); Y.poly(x, [[a0, -0.27, 0], [a1, -0.27, 0], [a1, 0.25, 0], [a0, 0.25, 0]], dk ? "#22324a" : "#b9c4d2"); [-0.27, 0.235].forEach(function(b){ Y.poly(x, [[a0, b, 0], [a1, b, 0], [a1, b + 0.015, 0], [a0, b + 0.015, 0]], dk ? "#8fa5c4" : "#ffffff"); });
          for (var i = 0; i < 10; i++) Y.poly(x, [[a0 + 0.06 + i * 0.29, -0.012, 0], [a0 + 0.22 + i * 0.29, -0.012, 0], [a0 + 0.22 + i * 0.29, 0.008, 0], [a0 + 0.06 + i * 0.29, 0.008, 0]], dk ? "#5f789c" : "#eef3f8"); });
        /* ondes : cercles sur le sol, centrés là où la source était quand elle les a émis */
        ctx.save(); ctx.beginPath(); [[a0, b0], [a1, b0], [a1, b1], [a0, b1]].forEach(function(p, i){ var q = Y.I(p[0], p[1], 0); ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.clip(); var Te = 0.5 * 500 / F, n = Math.floor(tau / Te), i, r, q, tou = 0, co = dk ? "125,178,255" : "31,102,201"; G.fr = [];
        for (i = n; i > n - 40; i--){ r = CV * (tau - i * Te); if (r > 3.3) break; if (r < 0.01) continue; var xe = pos(i * Te); q = Y.I(xe, 0, 0); G.fr.push([xe, r, i]); var al = D.clamp(1.05 - r / 3.4, 0.34, 1), dl = Math.hypot(LA - xe, LB); if (r >= dl && r < dl + 0.16) tou = Math.max(tou, 1 - (r - dl) / 0.16);
          [[7, 0.17], [2.6, 0.85]].forEach(function(z){ ctx.beginPath(); ctx.ellipse(q[0], q[1], r * Y.rx, r * Y.ry, 0, 0, 6.2832); ctx.strokeStyle = "rgba(" + co + "," + z[1] * al + ")"; ctx.lineWidth = z[0] * (mob ? 0.8 : 1); ctx.stroke(); }); }
        if (M > 1 && !man){ var s1 = 1 / M, c1 = Math.sqrt(1 - s1 * s1), p0 = Y.I(xs, 0, 0); [-1, 1].forEach(function(g){ var p1 = Y.I(xs - 4 * c1, g * 4 * s1, 0); D.line(ctx, [p0, p1], dk ? "#ff8a80" : RO, 4); }); }
        /* au ralenti : distance entre deux ondes, devant puis derrière */
        ctx.restore(); G.cote = null; if (lent){ var av = t < 16, sg = av ? 1 : -1, Lf = G.fr.slice().sort(function(u, v){ return v[2] - u[2]; }), L = Lf.map(function(z){ return z[0] + sg * z[1]; }), lo = av ? 0.56 : 0.86; for (i = 0; i < L.length - 1; i++) if (sg * L[i] > lo){ break; } var ap = D.ease(D.u(t, av ? T1 + 0.1 : 16.1, av ? T1 + 0.5 : 16.5)); if (i < L.length - 1){ var z0 = L[i], z1 = L[i + 1], zm = (z0 + z1) / 2; ctx.save(); ctx.globalAlpha = ap; ctx.beginPath(); [[a0, b0], [a1, b0], [a1, b1], [a0, b1]].forEach(function(p, j){ var q = Y.I(p[0], p[1], 0); ctx[j ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.clip(); [Lf[i], Lf[i + 1]].forEach(function(z){ var q = Y.I(z[0], 0, 0), w = Math.min(1.1, 0.5 / z[1]), an = Math.atan2((Y.I(z[0] + sg, 0, 0)[1] - q[1]) / Y.ry, (Y.I(z[0] + sg, 0, 0)[0] - q[0]) / Y.rx); ctx.beginPath(); ctx.ellipse(q[0], q[1], z[1] * Y.rx, z[1] * Y.ry, 0, an - w, an + w); ctx.strokeStyle = dk ? "#5fd39a" : VE; ctx.lineWidth = mob ? 4 : 5; ctx.stroke(); }); Y.fleche(ctx, [zm, 0, 0.01], [z0, 0, 0.01], 3.4, dk ? "#5fd39a" : VE); Y.fleche(ctx, [zm, 0, 0.01], [z1, 0, 0.01], 3.4, dk ? "#5fd39a" : VE); ctx.restore(); G.cote = [Y.I(zm, 0, 0), av ? "0,48 m" : "0,88 m", ap, av]; } }
        /* objets rangés du fond vers l'avant */
        var al2 = 1 - D.u(Math.abs(xs), 1.08, 1.42), O = [[-1.16, -0.56, 0.34, 0.20, 0.32, "#e9c08f"], [-0.62, -0.57, 0.26, 0.20, 0.44, "#9db9da"], [0.60, -0.57, 0.32, 0.20, 0.30, "#e6d2b4"]].map(function(m){ return [m[0] + m[2] / 2, m[1] + m[3] / 2, function(){ Y.maison(ctx, m[0], m[1], m[2], m[3], m[4], m[5], {toit: m[4] < 0.4 ? "pente" : "plat"}); }]; });
        [[-0.20, -0.56, 0.34], [0.24, -0.58, 0.28], [1.14, -0.56, 0.36]].forEach(function(m){ O.push([m[0], m[1], function(){ Y.arbre(ctx, m[0], m[1], m[2], T0); }]); });
        O.push([LA, LB, function(){ var g = Y.I(LA, LB, 0), f = bb ? 1 : tou; if (f > 0){ ctx.beginPath(); ctx.ellipse(g[0], g[1], (0.11 + 0.10 * (1 - f)) * Y.rx, (0.11 + 0.10 * (1 - f)) * Y.ry, 0, 0, 6.2832); ctx.strokeStyle = bb ? RO : "rgba(" + co + "," + f + ")"; ctx.lineWidth = 3.4; ctx.stroke(); } passant(ctx, Y, LA, LB); }]);
        if (al2 > 0) O.push([xs, 0, function(){ ctx.save(); ctx.globalAlpha = al2; if (sens < 0){ /* recule : même dessin */ } if (jet) avion(ctx, Y, xs); else ambulance(ctx, Y, xs, T0); ctx.restore(); }]); Y.trie(ctx, O); });
      var sp = Y.I(xs, 0, jet ? 0.34 : 0.24); G.src = Math.abs(xs) < 1.25 ? [sp[0], sp[1], Y.S * 0.46] : null; if (G.src && !on && !man && !SFA.studio) { var po = Y.I(xs, 0, 0.66); if (!jet){ D.appel(ctx, po[0], po[1], 10, BL, T0); D.dot(ctx, po[0], po[1], BL, 8); } }
      /* étiquettes : la note entendue, ou l'écart entre deux ondes */
      if (G.cote){ ctx.save(); ctx.globalAlpha = G.cote[2]; var g0 = G.cote[0]; if (G.cote[3]) Q.tag(ctx, g0[0] - Y.S * 0.34, g0[1] + Y.S * 0.60, [[G.cote[1], VE, 17], ["entre deux ondes", null, 13]], g0[0], g0[1] - 4, W); else Q.tag(ctx, g0[0] - 4, g0[1] + Y.S * 0.62, [[G.cote[1], VE, 17], ["entre deux ondes", null, 13]], g0[0], g0[1] + 4, W); ctx.restore(); }
      else { var pi = Y.I(LA, LB, 0); Q.tag(ctx, pi[0] - (mob ? 20 : 26), pi[1] + Y.S * 0.37, [[bb ? "bang !" : fe === null ? "rien encore" : "≈ " + D.fx(dix(fe), 0) + "\u00a0Hz", bb ? RO : BL, 17], ["entendu ici", null, 13]], pi[0] - 1, pi[1] + 5, W); }
      if (!SFA.studio) orb.conseil(ctx, 90, cy - 18, T0);
      /* carte : la note entendue au cours du temps */
      var x0 = 14, w0 = W - 28; Q.carte(ctx, x0, cy, w0, H - cy - 14); D.T(ctx, mob ? "fréquence entendue (Hz)" : "fréquence entendue par le passant (Hz)", x0 + 14, cy + 20, {s: 14, w: 800, c: BL, a: "left"});
      var Mg = on ? 100 / VS : man ? 0.5 : M, y1 = F * Math.min(3, Math.max(1.62, Mg < 1 ? 1.16 / (1 - Mg) : 3)), y0 = F * Math.min(0.55, 0.8 / (1 + Mg)), pas = D.nice((y1 - y0) / 5), yt = [], z, A; for (z = Math.ceil(y0 / pas) * pas; z < y1; z += pas) if (Math.abs(z - F) > (y1 - y0) * 0.09) yt.push([z, D.fx(z, 0)]);
      A = D.plot(ctx, {L: x0 + 54, R: x0 + w0 - 16, T: cy + 42, B: H - 42, x0: 0, x1: on ? T1 : 12, y0: y0, y1: y1, xt: [], yt: yt}); D.T(ctx, "temps", A.R, A.B + 14, {s: 14, w: 700, c: D.MUT, a: "right"}); D.T(ctx, D.fx(F, 0), A.L - 9, A.Y(F), {s: 14, w: 800, c: OR, a: "right"}); D.line(ctx, [[A.L, A.Y(F)], [A.R, A.Y(F)]], OR, 2, [6, 5]); D.T(ctx, on ? "émise par la sirène" : "émise", A.L + 8, A.Y(F) + 13, {s: 14, w: 800, c: OR, a: "left"});
      var P = [], lst = null, X0 = st.tau - 12; if (on){ KD.forEach(function(p){ if (p[0] <= t || t >= T1) P.push([A.X(p[0]), A.Y(p[1])]); }); if (t < T1) P.push([A.X(t), A.Y(fe)]); if (P.length > 1) D.line(ctx, P, BL, 3.4); lst = P[P.length - 1];
          if (t >= T1){ [[708.33, T1 + 0.1, "708 Hz devant", 1, A.R - 4, "right"], [386.36, 16.1, "386 Hz derrière", -1, A.L + 8, "left"]].forEach(function(z){ var o = D.u(t, z[1], z[1] + 0.4); if (o > 0){ ctx.save(); ctx.globalAlpha = o; D.line(ctx, [[A.L, A.Y(z[0])], [A.R, A.Y(z[0])]], VE, 2, [3, 4]); D.T(ctx, z[2], z[4], A.Y(z[0]) + (z[3] > 0 ? 13 : 12), {s: 14, w: 800, c: VE, a: z[5]}); ctx.restore(); } }); } }
      else { ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T - 6, A.R - A.L + 8, A.B - A.T + 8); ctx.clip(); gr.forEach(function(p){ if (p && p[1] !== null) { P.push([A.X(p[0] - X0), Math.max(A.T - 60, A.Y(p[1] * F))]); lst = P[P.length - 1]; } else { if (P.length > 1) D.line(ctx, P, BL, 3.4); P = []; lst = null; } }); if (P.length > 1) D.line(ctx, P, BL, 3.4); ctx.restore(); }
      if (lst && lst[1] > A.T - 6 && (!on || t < T1)) D.dot(ctx, lst[0], lst[1], BL, 6.5);
      V.end();
      ro.set(0, D.nz(M, 2)); ro.set(1, fd === null ? "pas de son avant le passage" : hz(fd)); ro.set(2, hz(fb)); ro.set(3, M > 1 ? D.fx(Math.asin(1 / M) * 180 / Math.PI, 1) + "°" : M === 1 ? "90° (onde plane)" : "pas de cône");
      nt(M < 0.01 ? "Source immobile : ondes concentriques, on entend f₀ partout." : M > 1 ? "Plus vite que le son : la source devance ses propres ondes. Elles s'ajoutent sur un cône : c'est l'onde de choc, le « bang »." : vv === VS ? "Mach 1 : les ondes s'accumulent devant la source." : man ? "Tu conduis : la note dépend de ta vitesse vers le passant, pas de la distance." : "Dans l'axe de la route : f₀·v/(v − v_s) devant, f₀·v/(v + v_s) derrière. Le passant est au bord : il entend un peu moins d'écart.", M >= 1 ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } else avance(Math.min(dt, 0.1)); render(); }).play();
  }
});
})();
/* </v8 p6-c07-doppler> */

/* <v8 p6-c07-decibels> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : des enceintes, un sonomètre et la double échelle (décibels et W/m²) ; 70 dB + 70 dB = 73 dB */
var M = D.M, H = 620;
SFA.sim({
  id: "p6-c07-decibels", ch: "c07", tag: "Santé auditive",
  titre: "Niveau sonore : décibels, distance et nombre de sources",
  resume: "70 dB + 70 dB ≠ 140 dB : l'échelle logarithmique du décibel, et le temps d'exposition admissible.",
  but: "Chaque enceinte donne un niveau connu à 1 m. Ajoute des enceintes, change leur niveau, glisse le sonomètre pour t'éloigner. Lis le niveau reçu sur la double échelle : en haut les décibels, en bas l'intensité du son. La case « durée » donne le temps d'exposition à ne pas dépasser.",
  aRetenir: "Niveau sonore L = 10·log(I/I₀) avec I₀ = 10⁻¹² W/m². Doubler le nombre de sources identiques ajoute seulement 3 dB ; multiplier par 10 ajoute 10 dB. En champ libre, doubler la distance retire 6 dB (L = L₁ − 20·log r, r en mètres). À partir d'environ 85 dB (A), le risque auditif apparaît : chaque +3 dB divise par deux la durée d'exposition tolérable.",
  piege: "Deux sources de 70 dB ne donnent pas 140 dB mais 73 dB : ce sont les intensités qui s'ajoutent. Le niveau en dB n'est pas proportionnel à l'intensité : +10 dB = intensité ×10. Modèle simplifié : source ponctuelle en champ libre, sans réflexion, dB assimilés à des dB(A) ; la durée limite 8 h × 2^(−(L−85)/3) est une règle indicative.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 26.4, T0 = 0, G = {}, drag = null, dx = 0;
    var L1 = k.slider("Niveau d'une enceinte à 1 m", 50, 120, 1, 90, "dB", stop), rs = k.slider("Distance r (ou glisse le sonomètre)", 1, 100, 1, 10, "m", stop), ns = k.slider("Nombre d'enceintes identiques", 1, 64, 1, 1, "", stop);
    var vue = k.seg("Sous la scène", [["e", "double échelle"], ["g", "niveau selon la distance"]], "e", function(){ stop(); });
    var demo = D.demo(k, function(){ vue.set("e"); drive(0); }), ro = k.readouts(["Niveau reçu L", "Intensité I", "Intensité ÷ 1 enceinte à 1 m", "Durée d'exposition max (indicatif)"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function niv(l, n, r){ return l + 10 * Math.log10(n) - 20 * Math.log10(r); }
    var ES = [[0, 1, 10], [3.4, 2, 10], [8.4, 4, 10], [12.4, 10, 10], [16.6, 10, 20], [21, 2, 10]];
    function num(t){ var j = 0; ES.forEach(function(e, i){ if (t >= e[0]) j = i; }); return j; }
    function drive(t){ var e = ES[num(t)]; L1.set(90); ns.set(e[1]); rs.set(e[2]); }
    var TI = [[0, "Deux enceintes : 140 dB ?", null],
      [3.4, [["Deux enceintes : "], ["73 dB", "RO"]], ["le double d'intensité, seulement 3 dB de plus", "intensité × 2, niveau + 3 dB"]],
      [8.4, [["4 enceintes : "], ["76 dB", "BL"]], ["on double encore : encore 3 dB de plus", "encore le double, encore + 3 dB"]],
      [12.4, [["10 enceintes : "], ["80 dB", "BL"]], ["10 fois l'intensité : 10 dB de plus qu'une seule", "10 fois l'intensité : + 10 dB"]],
      [16.6, [["Deux fois plus loin : "], ["74 dB", "BL"]], ["l'intensité est divisée par 4 : 6 dB de moins", "intensité ÷ 4, niveau − 6 dB"]],
      [21, [["Non : "], ["3 dB de plus", "RO"], [", pas 70"]], ["ce sont les intensités qui s'ajoutent, pas les décibels", "les intensités s'ajoutent, pas les dB"]]];
    c.pointer(function(type, q){ var p = V.pt(q), m = G.m && p.x > G.m - 46 && p.x < G.m + 46 && p.y > 170 && p.y < 420, g = vue.value === "g" && G.A && p.y > G.A.T - 14 && p.y < G.A.B + 20 && p.x > G.A.L - 10;
      if (type === "move"){ c.cv.style.cursor = m || g ? "ew-resize" : "default"; return; }
      if (type === "down"){ drag = m ? "m" : g ? "g" : null; if (drag) stop(); dx = p.x - G.m; }
      if (drag && (type === "down" || type === "drag")) rs.set(drag === "m" ? D.clamp(Math.round(Math.pow(100, (p.x - dx - G.a) / (G.b - G.a))), 1, 100) : D.clamp(Math.round(G.A.ix(p.x)), 1, 100));
      if (type === "up") drag = null; });
    function rect(ctx, x, y, w, h, c0, lw, al){ if (al){ M.zone(ctx, function(q){ q.rect(x, y, w, h); }, "FD", 1); M.zone(ctx, function(q){ q.rect(x, y, w, h); }, c0, al); } M.line(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], c0, lw); }
    /* enceinte au trait : caisson, aigu, grave dont la membrane vibre */
    function enceinte(ctx, x, y, w, h, i){ var fin = w < 30, v = 0.5 + 0.5 * Math.sin(T0 * 22 + i); rect(ctx, x, y, w, h, "OR", fin ? 1.3 : 2.2, 0.13); var cx = x + w / 2, r = w * 0.36, yb = y + h * 0.64; M.cercle(ctx, cx, yb, r, "OR", fin ? 1.1 : 2, true); if (w > 15) M.cercle(ctx, cx, yb, r * (0.60 + 0.10 * v), "OR", fin ? 0.9 : 1.5); if (!fin) M.cercle(ctx, cx, yb, r * 0.24, "OR", 1.5, M.pale(ctx, "OR", 0.6)); if (w > 19) M.cercle(ctx, cx, y + h * 0.20, w * 0.15, "OR", fin ? 0.9 : 1.7, true); if (!fin) M.cercle(ctx, cx, y + h * 0.20, w * 0.05, "OR", 1.3, M.pale(ctx, "OR", 0.6)); }
    /* rangement qui donne les plus grandes enceintes dans le cadre bw × bh (place pour deux au moins) */
    function mur(n, bw, bh){ var m = Math.max(2, n), b = {w: 0}, co, e; for (co = 1; co <= m; co++){ e = Math.min(bw / co, bh / Math.ceil(m / co) * 0.64); if (e > b.w + 0.01) b = {c: co, w: e, h: e / 0.64}; } return b; }
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, j = num(t), h = D.titre(t, TI), n = +ns.value, r = +rs.value, l1 = +L1.value, L = niv(l1, n, r), I = Math.pow(10, L / 10 - 12), i, q, tl = D.nz(L, 1) + " dB", eq = Math.abs(L - +L.toFixed(1)) < 1e-9; M.page(ctx, W, H);
      var mn = L > 85 ? 480 * Math.pow(2, -(L - 85) / 3) : null, tx = mn === null ? "pas de limite pour 8 h" : mn >= 60 ? D.nz(mn / 60, 1) + " h" : mn >= 1 ? D.fx(mn, 0) + " min" : D.nz(mn * 60, mn * 60 < 9.5 ? 1 : 0) + " s";
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.25)); else M.head(ctx, W, [["Niveau reçu : "], [tl, L > 85 ? "RO" : "BL"]], L >= 120 ? "douloureux et dangereux, même un instant" : L > 85 ? ["danger pour l'oreille au-delà de " + tx + " par jour", "danger au-delà de " + tx + " par jour"] : L < 40 ? "très calme" : "sans danger pour l'oreille");
      /* égalité du haut */
      if (on && (j < 2 || j === 5)) M.eq(ctx, [["70 dB", "BL"], [" + ", "EN"], ["70 dB", "BL"], [" = ", "EN"], [j ? "73 dB" : "?", "RO"]], W / 2, 120, {s: mob ? 33 : 40, mx: W - 36});
      else M.eq(ctx, [["*L*", "BL"], [" = 10 log ", "EN"], {p: [{f: [[[(on && j < 4 ? n + " " : "") + "*I*", "OR"]], [["*I*_{0}", "GR"]]]}]}, [(on ? " = " : eq ? " = " : " ≈ "), "EN"], [tl, "BL"]], W / 2, 120, {s: mob ? 28 : 34, mx: W - 36});
      /* scène : enceintes, ondes, sonomètre */
      var yS = 396, bw = W * 0.40, bh = 200, z = mur(n, bw, bh), zp = on && j ? mur(ES[j - 1][1], bw, bh) : z, u = on && j ? D.ease((t - ES[j][0]) / 0.45) : 1, ew = D.lerp(zp.w, z.w, u), eh = ew / 0.64, xr = 24 + bw, mw = mob ? 72 : 82, a = xr + 18 + mw / 2, b = W - 20 - mw / 2, rv = on && j ? Math.exp(D.lerp(Math.log(ES[j - 1][2]), Math.log(r), u)) : r, xm = a + (b - a) * Math.log(rv) / Math.log(100), my = 232, mh = 112; G.a = a; G.b = b; G.m = xm;
      M.sol(ctx, 18, W - 18, yS, "EN");
      for (i = 0; i < n; i++){ var co = i % z.c, li = Math.floor(i / z.c), nouv = on && j && i >= ES[j - 1][1]; ctx.save(); if (nouv) ctx.globalAlpha *= u; enceinte(ctx, xr - (co + 1) * ew + 1, yS - (li + 1) * eh + 1 - (nouv ? 10 * (1 - u) : 0), ew - 3, eh - 2, i); ctx.restore(); }
      var ys = 268, x1 = xm - mw / 2 - 6, lg = x1 - xr; X2(function(){ for (q = 0; q < 5; q++){ var p = (T0 * 0.55 + q / 5) % 1, rr = 10 + p * (lg + 22); ctx.strokeStyle = M.col(ctx, "OR"); ctx.globalAlpha = (1 - p * 0.75) * D.clamp((L - 10) / 90, 0.15, 1) * Math.min(1, p * 6); ctx.lineWidth = 1.4 + 2.2 * D.clamp((L - 40) / 80, 0, 1); ctx.beginPath(); ctx.arc(xr - 22, ys, rr + 22, -0.62, 0.62); ctx.stroke(); } });
      function X2(fn){ D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(xr + 4, 170, Math.max(1, lg), 210); ctx.clip(); fn(); ctx.restore(); }); }
      M.line(ctx, [[xm, my + mh], [xm - 24, yS]], "EN", 2); M.line(ctx, [[xm, my + mh], [xm + 24, yS]], "EN", 2); M.line(ctx, [[xm, my + mh], [xm, yS]], "EN", 2);
      M.line(ctx, [[xm - 5, my], [xm - 5, my - 16]], "EN", 1.8); M.line(ctx, [[xm + 5, my], [xm + 5, my - 16]], "EN", 1.8); M.cercle(ctx, xm, my - 26, 12, "EN", 2, true); M.hach(ctx, function(s){ s.arc(xm, my - 26, 11, 0, 6.2832); }, "EN", 5, [xm - 14, my - 40, xm + 14, my - 12]);
      rect(ctx, xm - mw / 2, my, mw, mh, "EN", 2.2, 0.04); rect(ctx, xm - mw / 2 + 7, my + 8, mw - 14, 54, L > 85 ? "RO" : "BL", 1.6, 0.12); M.T(ctx, D.fx(L, 1), xm, my + 27, {s: mob ? 22 : 25, st: "b", c: L > 85 ? "RO" : "BL", a: "center"}); M.T(ctx, "dB", xm, my + 49, {s: 15, c: L > 85 ? "RO" : "BL", a: "center"}); for (i = -1; i < 2; i++) M.cercle(ctx, xm + i * 20, my + 78, 5.5, "EN", 1.5); M.T(ctx, "sonomètre", xm, my + 99, {s: 13.5, st: "i", c: "GR", a: "center"}); if (!on) M.poi(ctx, xm, my - 26, "VE", 7, drag ? null : T0);
      var tr = "*r* = " + D.nz(r, 0) + " m"; if (xm - xr > M.w(ctx, tr, 16.5) + 30) M.cote(ctx, xr, yS + 24, xm, yS + 24, tr, "VE", 16.5); else { M.fl(ctx, xr + 26, yS + 15, xr, yS + 15, "VE", 1.2, 7); M.fl(ctx, xr + 26, yS + 15, xm, yS + 15, "VE", 1.2, 7); M.T(ctx, tr, xm + 4, yS + 31, {s: 16.5, c: "VE", a: "center"}); } M.T(ctx, n + (n > 1 ? " enceintes" : " enceinte"), D.clamp(xr - z.c * ew / 2, 62, xr), yS + 24, {s: 16, st: "i", c: "OR", a: "center"});
      /* double échelle : en haut L, en bas I ; un pas de 10 dB = intensité × 10 */
      if (vue.value === "e"){ var xa = 34, xb = W - 34, Y1 = 500, Y2 = 546, X = function(v){ return xa + (xb - xa) * v / 140; }, xl = X(D.clamp(L, 0, 140)); M.zone(ctx, function(s){ s.rect(X(85), Y1, X(140) - X(85), Y2 - Y1); }, "RO", 0.10);
        M.line(ctx, [[xa, Y1], [xb, Y1]], "BL", 1.8); M.line(ctx, [[xa, Y2], [xb, Y2]], "OR", 1.8); for (i = 0; i <= 140; i += 10){ M.line(ctx, [[X(i), Y1], [X(i), Y1 - (i % 20 ? 4 : 7)]], "BL", 1.3); M.line(ctx, [[X(i), Y2], [X(i), Y2 + (i % 30 ? 4 : 7)]], "OR", 1.3); if (i % 20 === 0) M.T(ctx, "" + i, X(i), Y1 - 17, {s: 14.5, c: "BL", a: "center"}); if (i % 30 === 0) M.T(ctx, i === 120 ? "1" : "10^{−" + (12 - i / 10) + "}", X(i), Y2 + 18, {s: 15, c: "OR", a: "center"}); }
        M.T(ctx, "dB", L < 24 ? xl + 10 : xa + 2, Y1 + 13, {s: 14, st: "i", c: "BL"}); M.T(ctx, "W/m²", xb + 10, Y2 + 18, {s: 14, st: "i", c: "OR", a: "right"});
        [[60, "conversation", "right", 6], [85, "danger", "center", 0], [120, "douleur", "center", 0]].forEach(function(z){ M.T(ctx, z[1], X(z[0]) + z[3], Y1 - 42, {s: 14.5, st: "i", c: z[0] > 60 ? "RO" : "GR", a: z[2]}); M.line(ctx, [[X(z[0]), Y1 - 33], [X(z[0]), Y1 - 26]], z[0] > 60 ? "RO" : "GR", 1.2); });
        if (on && j){ var Lp = niv(90, ES[j - 1][1], ES[j - 1][2]); if (j === 5) Lp = 70; M.line(ctx, [[X(Lp), Y1], [X(Lp), Y2]], "GR", 1.6, [3, 3]); }
        if (on && (j === 1 || j === 5)){ var xk = X(140); M.line(ctx, [[xk - 6, Y1 + 17], [xk + 6, Y1 + 29]], "RO", 3); M.line(ctx, [[xk - 6, Y1 + 29], [xk + 6, Y1 + 17]], "RO", 3); }
        M.line(ctx, [[xl, Y1 + 1], [xl, Y2 - 1]], "EN", 3); M.pt(ctx, xl, Y1, "BL", 6.5); M.pt(ctx, xl, Y2, "OR", 6.5); G.A = null; }
      else { var A = G.A = M.axes(ctx, {L: 54, R: W - 32, T: 462, B: 568, x0: 0, x1: 100, y0: 20, y1: 140, xt: [[20, "20"], [40, "40"], [60, "60"], [80, "80"], [100, "100 m"]], yt: [[20, "20"], [60, "60"], [100, "100"], [140, "140"]], ny: "*L* (dB)"}); M.line(ctx, [[A.L, A.Y(85)], [A.R, A.Y(85)]], "RO", 1.4, [5, 4]); M.zone(ctx, function(s){ s.rect(A.L, A.T, A.R - A.L, A.Y(85) - A.T); }, "RO", 0.08); M.T(ctx, "danger au-dessus de 85 dB", A.R - 4, A.T + 9, {s: 14.5, st: "i", c: "RO", a: "right"});
        function fc(nn){ return function(x){ return niv(l1, nn, Math.max(1, x)); }; } if (n > 1) M.courbe(ctx, fc(1), A, 1, 100, "GR", 1.5, [4, 4]); M.courbe(ctx, fc(n), A, 1, 100, "BL", 2.8); var yp = A.Y(D.clamp(L, 20, 140)); M.line(ctx, [[A.X(r), A.B], [A.X(r), yp]], "VE", 1.4, [3, 3]); M.poi(ctx, A.X(r), yp, "BL", 7, drag ? null : T0); }
      M.leg(ctx, W, 602, [["*L* : niveau", "BL"], ["*I* : intensité", "OR"], ["*r* : distance", "VE"]], mob ? 14.5 : 15.5);
      V.end();
      ro.set(0, D.fx(L, 1) + " dB"); ro.set(1, I >= 0.01 ? D.nz(I, I < 1 ? 3 : 1) + " W/m²" : S.sci(I) + " W/m²"); var rap = Math.pow(10, (L - l1) / 10); ro.set(2, "× " + (rap >= 0.01 ? D.nz(rap, rap < 1 ? 3 : 1) : S.sci(rap))); ro.set(3, tx);
      nt(on && j === 0 ? "Une enceinte donne 70 dB à 10 m (90 dB à 1 m). On en pose une deuxième, identique, à côté : que lit-on sur le sonomètre ?" : L > 120 ? "Au-dessus de 120 dB : seuil de la douleur, lésions possibles en quelques secondes." : L > 85 ? "Au-dessus de 85 dB : risque pour l'audition si l'exposition dure. Durée à ne pas dépasser, à titre indicatif : " + tx + " par jour. Protège-toi ou éloigne-toi." : n > 1 ? n + " enceintes : on ajoute 10 × log " + n + D.sg(10 * Math.log10(n), 1) + D.nz(10 * Math.log10(n), 1) + " dB à ce que donne une seule enceinte." : "Une enceinte de " + D.nz(l1, 0) + " dB à 1 m : à " + D.nz(r, 0) + " m, on retire 20 × log " + D.nz(r, 0) + D.sg(20 * Math.log10(r), 1) + D.nz(20 * Math.log10(r), 1) + " dB.", L > 120 ? "bad" : L > 85 ? "warn" : ""); }
    k.draw(rendu); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } rendu(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c07-decibels> */

/* <v8 p6-c07-tuyau> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : un tuyau, l'air qui vibre dedans, l'amplitude du mouvement dessous, et la formule qui donne la note */
var M = D.M, H = 620, NOM = ["do", "do♯", "ré", "ré♯", "mi", "fa", "fa♯", "sol", "sol♯", "la", "la♯", "si"];
SFA.sim({
  id: "p6-c07-tuyau", ch: "c07", tag: "Instruments",
  titre: "Tuyau sonore : ouvert ou fermé, fondamental et harmoniques",
  resume: "Flûte, orgue, clarinette : f = n·v/(2L) pour un tuyau ouvert ; f = n·v/(4L) avec n impair pour un tuyau fermé. Étire le tuyau à la main, bouche-le, accorde-le.",
  but: "Tire la poignée verte pour changer la longueur, clique sur le bout gauche pour le boucher ou l'ouvrir, clique sur un point de l'échelle pour changer de mode. L'air vibre le plus aux ventres, pas du tout aux nœuds : un bout ouvert est un ventre, un bout fermé est un nœud.",
  aRetenir: "L'air du tuyau vibre en onde stationnaire. Tuyau ouvert aux deux bouts : ventre de déplacement aux deux bouts, f = n·v/(2L) avec n = 1, 2, 3… Tuyau fermé à un bout : nœud au bout fermé, f = n·v/(4L) avec n impair seulement (1, 3, 5…), fondamental une octave plus bas. La vitesse du son dépend de la température : v ≈ 331 + 0,6·θ (m/s, θ en °C).",
  piege: "À longueur égale, le tuyau fermé est une octave plus grave que l'ouvert. Et un instrument à vent se désaccorde quand il chauffe : v augmente donc f aussi. Modèle : correction de bout négligée (en réalité l'extrémité ouverte se comporte comme un tuyau un peu plus long).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 26.4, T0 = 0, G = {}, drag = null, ph = 0, zo = 1.1, g = 1;
    var typ = k.seg("Tuyau", [["o", "Ouvert aux 2 bouts"], ["f", "Fermé à un bout"]], "o", change), L = k.slider("Longueur L", 0.1, 2, 0.005, 1, "m", stop), th = k.slider("Température de l'air", -10, 40, 1, 20, "°C", stop), md = k.seg("Mode", [["1", "1er"], ["2", "2e"], ["3", "3e"]], "1", change);
    k.button("Accorder sur le la₃ (440 Hz)", function(){ stop(); var n = num(); L.set(D.clamp(n * vit() / ((typ.value === "o" ? 2 : 4) * 440), 0.1, 2)); }, true);
    var demo = D.demo(k, function(){ typ.set("o"); L.set(1); th.set(20); md.set("1"); }), ro = k.readouts(["Vitesse du son v", "Fréquence du mode", "Longueur d'onde du mode", "Fondamental"]), nt = D.note(k);
    function stop(){ demo.stop(); } function change(){ stop(); g = 0; }
    function vit(){ return 331.3 + 0.606 * th.value; } function num(){ var j = parseInt(md.value, 10); return typ.value === "o" ? j : 2 * j - 1; }
    /* ---- démo ---- */
    function drive(t){ typ.set(t < 7.95 ? "o" : "f"); md.set(t >= 17 && t < 21.4 ? "2" : "1"); L.set(t < 12.4 || t >= 21.4 ? 1 : D.lerp(1, 0.5, D.ease(D.u(t, 12.4, 13.4)))); g = t < 7.6 ? 1 : t < 7.95 ? 1 - D.u(t, 7.6, 7.95) : t < 17 ? D.u(t, 8.1, 8.9) : D.u(t, 17, 17.5) * (t < 21.4 ? 1 : D.u(t, 21.4, 21.8)); }
    var TI = [[0, "Un bout bouché : quelle note ?", ""],
      [3.2, [["Ouvert aux deux bouts : "], ["172 Hz", "RO"]], "l'air bouge le plus aux deux bouts"],
      [7.6, [["On bouche un bout : "], ["plus grave", "RO"]], "le bouchon bloque l'air à gauche"],
      [12.4, [["Deux fois plus court : "], ["plus aigu", "RO"]], ""],
      [17, [["On souffle plus fort : "], ["515 Hz", "RO"]], ["le son saute au mode suivant, 3 fois plus aigu", "3 fois plus aigu"]],
      [21.4, [["Bouché : "], ["fréquence divisée par 2", "RO"]], "172 Hz ouvert, 86 Hz bouché"]];
    /* ---- gestes ---- */
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(type, q){ var p = V.pt(q), a = null; if (!G.ppm) return; if (Math.abs(p.x - G.x1) < 26 && Math.abs(p.y - G.cy) < G.hh + 16) a = "L"; else if (Math.abs(p.x - G.x0) < 30 && Math.abs(p.y - G.cy) < G.hh + 14) a = "b"; else if (Math.abs(p.y - G.ya) < 24) (G.md || []).forEach(function(z){ if (z[1] < 3 && Math.abs(z[0] - p.x) < 11) a = z[1]; });
      if (type === "move"){ c.cv.style.cursor = a === "L" ? "ew-resize" : a !== null ? "pointer" : "default"; return; }
      if (type === "down" && a !== null){ if (a === "L"){ stop(); drag = {x: p.x}; } else if (a === "b"){ typ.set(typ.value === "o" ? "f" : "o"); change(); } else { md.set(String(a + 1)); change(); } k.redraw(); }
      if (type === "drag" && drag){ L.set(D.clamp(Math.round((L.value + (p.x - drag.x) / G.ppm) * 200) / 200, 0.1, 2)); drag.x = p.x; k.redraw(); } if (type === "up") drag = null; });
    function note(f){ var m = Math.round(69 + 12 * Math.log(f / 440) / Math.LN2), o = Math.floor(m / 12) - 2, ct = Math.round(1200 * Math.log(f / (440 * Math.pow(2, (m - 69) / 12))) / Math.LN2); return [NOM[((m % 12) + 12) % 12] + "_{" + (o > 0 ? o : "−" + (1 - o)) + "}", ct]; }
    function hz(z){ return D.fx(z, 0) + " Hz"; }
    var PT = [], sd = 4242; function al(){ sd = (sd * 16807) % 2147483647; return sd / 2147483647; } for (var ip = 0; ip < 230; ip++) PT.push([(ip + al()) / 230, al() * 2 - 1]);
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), v = vit(), op = typ.value === "o", n = num(), Lm = L.value, q = op ? 2 : 4, f = n * v / (q * Lm), f1 = v / (q * Lm), lam = v / f, nn = note(f), i, x, att = on && t < 3.2, bouge = att || on && (t > 7.6 && t < 8.5 || t > 12.4 && t < 13.5);
      M.page(ctx, W, H); if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [[op ? "Ouvert : " : "Fermé : "], [hz(f), "RO"]], ["mode " + md.value + (md.value === "1" ? ", le plus grave" : "") + " ; note " + (Math.abs(nn[1]) < 8 ? "" : "proche du ") + nn[0]]);
      /* formule : mêmes couleurs que sur le dessin */
      var tv = D.fx(v, 1), tl = D.nz(Lm, 3); M.eq(ctx, [["*f* = ", "RO"], {f: [n > 1 ? [[n + " ", "EN"], ["*v*", "BL"]] : [["*v*", "BL"]], [[q + " ", "EN"], ["*L*", "VE"]]]}, [" = ", "EN"], {f: [n > 1 ? [[n + " × ", "EN"], [tv, "BL"]] : [[tv, "BL"]], [[q + " × ", "EN"], [tl, "VE"]]]}, [bouge ? " = " : " ≈ ", "EN"], [att ? "?" : bouge ? "…" : hz(f), "RO"]], W / 2, 130, {s: mob ? 28 : 35, mx: W - 32});
      /* ---- tuyau ---- */
      var x0 = mob ? 46 : 54, av = W - x0 - (mob ? 48 : 62), ppm = G.ppm = av / zo, Lp = Lm * ppm, x1 = x0 + Lp, cy = mob ? 264 : 268, hh = mob ? 40 : 46, kk = op ? n * Math.PI : n * Math.PI / 2, xi = function(u){ return op ? Math.cos(kk * u) : Math.sin(kk * u); }, nt2 = op ? (n === 2 ? 9 : 7) : (n === 5 ? 11 : 7), am = Math.min(mob ? 17 : 22, 0.62 * Lp / kk, 0.42 * Lp / (nt2 - 1)), cs = Math.cos(ph) * g; G.x0 = x0; G.x1 = x1; G.cy = cy; G.hh = hh;
      M.zone(ctx, function(z){ z.rect(x0, cy - hh, Lp, 2 * hh); }, "BL", 0.07);
      for (i = 0; i < PT.length; i++){ var u = PT[i][0]; if (Lp < 150 && i % 2) continue; x = x0 + u * Lp + am * xi(u) * cs; if (x > x0 + 1 && x < x1 + 10) D.raw(ctx, function(){ D.disc(ctx, x, cy + PT[i][1] * (hh - 7), mob ? 1.7 : 2, M.col(ctx, "GR")); }); }
      /* quelques tranches d'air suivies : leur trajet, court ou long */
      for (i = 0; i < nt2; i++){ u = i / (nt2 - 1); var xr = x0 + u * Lp, ax = Math.abs(am * xi(u)) * g; if (ax > 1.5) M.line(ctx, [[xr - ax, cy], [xr + ax, cy]], M.pale(ctx, "OR", 0.45), 5); M.line(ctx, [[xr + am * xi(u) * cs, cy - hh + 6], [xr + am * xi(u) * cs, cy + hh - 6]], M.pale(ctx, "OR", 0.4), 1.3); M.pt(ctx, xr + am * xi(u) * cs, cy, "OR", 4.5); }
      M.line(ctx, [[x0, cy - hh], [x1, cy - hh]], "EN", 3.2); M.line(ctx, [[x0, cy + hh], [x1, cy + hh]], "EN", 3.2);
      /* son qui sort des bouts ouverts */
      (op ? [[x0, -1], [x1, 1]] : [[x1, 1]]).forEach(function(e){ for (var j = 0; j < 3; j++){ var z = (T0 * 0.55 + j / 3) % 1, r = hh * 0.62 + z * 26; ctx.save(); ctx.globalAlpha *= 0.75 * (1 - z) * g; X(ctx, e[0] - e[1] * hh * 0.45, cy, r + hh * 0.25, e[1] > 0 ? -0.62 : Math.PI - 0.62, e[1] > 0 ? 0.62 : Math.PI + 0.62); ctx.restore(); } });
      function X(ct, a, b, r, a0, a1){ D.raw(ct, function(){ ct.beginPath(); ct.arc(a, b, r, a0, a1); ct.strokeStyle = M.col(ct, "BL"); ct.lineWidth = 1.8; ct.stroke(); }); }
      /* bouchon */
      var bp = on ? (t >= 21.4 ? 1 : D.ease(D.u(t, 7.6, 8.0))) : op ? 0 : 1; if (bp > 0){ ctx.save(); ctx.globalAlpha *= bp; var bx = x0 - 20 - 24 * (1 - bp); D.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, "FD"); ctx.fillRect(bx, cy - hh - 3, 20, 2 * hh + 6); }); M.hach(ctx, function(z){ z.rect(bx, cy - hh - 3, 20, 2 * hh + 6); }, "EN", 7, [bx, cy - hh - 3, bx + 20, cy + hh + 3]); M.line(ctx, [[bx, cy - hh - 3], [bx + 20, cy - hh - 3], [bx + 20, cy + hh + 3], [bx, cy + hh + 3], [bx, cy - hh - 3]], "EN", 2.2); ctx.restore(); }
      if (!on){ M.T(ctx, op ? "clique : boucher" : "clique : ouvrir", Math.max(12, x0 - 30), cy - hh - 16, {s: 14, st: "i", c: "GR"}); }
      /* longueur L */
      var yL = cy - hh - (on ? 20 : 38); M.line(ctx, [[x0, yL - 7], [x0, cy - hh - 3]], M.pale(ctx, "VE", 0.5), 1); M.line(ctx, [[x1, yL - 7], [x1, cy - hh - 3]], M.pale(ctx, "VE", 0.5), 1); M.cote(ctx, x0, yL, x1, yL, "*L* = " + tl + " m", "VE", mob ? 16 : 18);
      if (!on) M.poi(ctx, x1, cy, "VE", 8, T0);
      /* règle */
      var yr = cy + hh + 13, pas = zo > 0.8 ? 0.1 : zo > 0.34 ? 0.02 : 0.01, et = zo > 1.5 ? 0.5 : zo > 0.8 ? 0.2 : zo > 0.34 ? 0.1 : 0.05; M.line(ctx, [[x0, yr], [x0 + av, yr]], M.pale(ctx, "GR", 0.5), 1); for (x = 0; x <= zo + 1e-6; x += pas){ var gr = Math.abs(x / et - Math.round(x / et)) < 1e-6; M.line(ctx, [[x0 + x * ppm, yr], [x0 + x * ppm, yr + (gr ? 7 : 4)]], "GR", 1); if (gr) M.T(ctx, D.nz(x, 2) + (x + et > zo ? " m" : ""), x0 + x * ppm, yr + 17, {s: 13, c: "GR", a: "center"}); }
      /* ---- amplitude du déplacement, sous le tuyau ---- */
      var ye = mob ? 410 : 416, ae = mob ? 30 : 34, E = [[], []], I = [], j; for (i = 0; i <= 120; i++){ u = i / 120; x = x0 + u * Lp; var e = xi(u); E[0].push([x, ye - ae * Math.abs(e)]); E[1].push([x, ye + ae * Math.abs(e)]); I.push([x, ye - ae * e * cs]); }
      M.T(ctx, mob ? "mouvement de l'air" : "de combien l'air bouge, le long du tuyau", x0, ye - ae - 20, {s: 15, st: "i", c: "OR"}); M.line(ctx, [[x0, ye], [x1, ye]], "CL", 1.2); ctx.save(); ctx.globalAlpha *= 0.25 + 0.75 * g; M.zone(ctx, function(z){ E[0].concat(E[1].slice().reverse()).forEach(function(p, r){ z[r ? "lineTo" : "moveTo"](p[0], p[1]); }); }, "OR", 0.10); E.forEach(function(P){ M.line(ctx, P, "OR", 1.8, [5, 4]); }); M.line(ctx, I, "OR", 2.6);
      var np = op ? 2 * n : n, mot = Lp / np > 58; for (j = 0; j <= np; j++){ u = j / np; x = x0 + u * Lp; var ve = Math.abs(xi(u)) > 0.5; M.pt(ctx, x, ye, ve ? "OR" : "EN", ve ? 4.5 : 5.5); M.T(ctx, mot ? (ve ? "ventre" : "nœud") : ve ? "V" : "N", mot ? Math.min(x, W - 36) : x, ye + ae + 15, {s: 15, c: ve ? "OR" : "EN", a: "center"}); } ctx.restore();
      /* ---- fréquences possibles ---- */
      var ya = G.ya = mob ? 538 : 542, lx0 = 26, lx1 = W - 30, lg = function(z){ return lx0 + Math.log(z / 40) / Math.log(200) * (lx1 - lx0); }; M.T(ctx, "notes possibles (Hz)", lx0 - 6, ya - 47, {s: 15, st: "i", c: "GR"}); M.fl(ctx, lx0 - 6, ya, lx1 + 12, ya, "EN", 1.3, 9);
      [50, 100, 200, 500, 1000, 2000, 5000].forEach(function(z){ M.line(ctx, [[lg(z), ya - 3.5], [lg(z), ya + 3.5]], "EN", 1.2); if (!(mob && z === 2000)) M.T(ctx, D.fx(z, 0), lg(z), ya + 17, {s: 13.5, c: "GR", a: "center"}); });
      var gh = on ? (t >= 21.4 ? D.u(t, 21.5, 21.9) : t >= 7.6 && t < 12.4 ? D.u(t, 8.5, 8.9) : 0) : !op && n === 1 ? 1 : 0; G.md = []; for (i = 0; i < 4; i++){ var fi = f1 * (op ? i + 1 : 2 * i + 1); x = lg(fi); G.md.push([x, i]); if (i !== (op ? n - 1 : (n - 1) / 2)) M.cercle(ctx, x, ya, 5, "RO", 1.8, true); }
      if (gh > 0){ ctx.save(); ctx.globalAlpha *= gh; var xo = lg(v / (2 * Lm)), xf = lg(f); M.cercle(ctx, xo, ya, 5, "GR", 1.8, true); M.fl(ctx, xo, ya - 11, xf + 8, ya - 11, "GR", 1.8, 8); M.T(ctx, "÷ 2", (xo + xf) / 2 + 6, ya - 24, {s: 16, c: "GR", a: "center"}); M.T(ctx, "ouvert : " + D.fx(v / (2 * Lm), 0), xo + 9, ya - 13, {s: 14.5, c: "GR"}); ctx.restore(); }
      M.pt(ctx, lg(f), ya, "RO", 7); if (!bouge){ var wt = M.w(ctx, D.fx(f, 0), 17, "b"), xt = gh > 0 ? lg(f) - 6 : lg(f); M.T(ctx, D.fx(f, 0), D.clamp(xt, 14 + wt / 2, W - 14 - wt / 2), ya - 21, {s: 17, st: "b", c: "RO", a: "center"}); }
      M.leg(ctx, W, H - 26, [["*f* : fréquence", "RO"], [mob ? "*v* : vitesse" : "*v* : vitesse du son", "BL"], ["*L* : longueur", "VE"]], mob ? 14 : 16); V.end();
      ro.set(0, tv + " m/s"); ro.set(1, D.fx(f, 1) + " Hz"); ro.set(2, D.nz(lam, 3) + " m"); ro.set(3, D.fx(f1, 1) + " Hz"); var hm = [0, 1, 2, 3].map(function(z){ return D.fx((op ? z + 1 : 2 * z + 1) * f1, 0); });
      nt("Quatre premières notes possibles : " + hm.join(" ; ") + " Hz. " + (op ? "Ouvert : toutes les fréquences multiples du fondamental (n = 1, 2, 3, 4)." : "Fermé à un bout : multiples impairs seulement (n = 1, 3, 5, 7).")); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else g = Math.min(1, g + dt * 2); var f = num() * vit() / ((typ.value === "o" ? 2 : 4) * L.value); ph += 6.2832 * dt * D.clamp(0.62 * Math.pow(f / 172, 0.55), 0.35, 1.7); var z = L.value > 1.06 ? 2.05 : L.value > 0.43 ? 1.1 : L.value > 0.21 ? 0.46 : 0.23; zo += (z - zo) * Math.min(1, dt * 7); if (Math.abs(z - zo) < 0.003) zo = z; render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c07-tuyau> */
