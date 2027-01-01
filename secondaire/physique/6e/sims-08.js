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
/* Chapitre 8 · Ondes électromagnétiques, interférences, spectres */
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
SFA.sim({
  id: "p6-c08-spectre-em", ch: "c08", tag: "Classique",
  titre: "Le spectre électromagnétique : c = λ·f",
  resume: "De l'onde radio aux rayons γ : même nature, même vitesse c, longueurs d'onde très différentes et énergies de photon très différentes (E = h·ν).",
  but: "L'onde du haut change de longueur d'onde quand tu glisses le curseur sur l'échelle logarithmique (de 10⁻¹³ m à 10⁴ m), ou sur le zoom du visible. Lis la fréquence ν = c/λ, l'énergie du photon E = h·ν, le domaine et des exemples d'usage. Les repères rapides te placent sur des cas concrets.",
  aRetenir: "Toutes les ondes électromagnétiques se propagent dans le vide à la même vitesse c = 3,00·10⁸ m/s et vérifient c = λ·ν. De la radio aux rayons γ, la fréquence augmente quand la longueur d'onde diminue. La lumière visible n'occupe qu'un étroit domaine (≈ 400 à 800 nm). L'énergie d'un photon E = h·ν = h·c/λ (h = 6,63·10⁻³⁴ J·s) augmente avec la fréquence : les X et γ sont ionisants, pas les ondes radio.",
  piege: "Radio, micro-ondes, lumière, rayons X sont de même nature : seule la fréquence change. Et un four à micro-ondes n'émet pas de rayonnement ionisant : l'énergie du photon est trop faible. Les limites entre domaines sont conventionnelles (elles varient légèrement selon les sources). Une échelle logarithmique : chaque graduation multiplie λ par 10.",
  build: function(k, S){
    var D = LABC, c = k.canvas(500, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? 10 + 62 + 10 + 150 + 10 + 214 + 24 + 84 + 10 : 10 + 60 + 10 + 160 + 10 + 186 + 24 + 84 + 10; });
    var CL = 3.00e8, HP = 6.63e-34, EV = 1.60e-19;
    var LV0 = Math.log10(4e-7), LV1 = Math.log10(8e-7);
    var BANDS = [[-13, -11, "rayons γ", "γ", "#6d28d9"], [-11, -8, "rayons X", "X", "#7c3aed"], [-8, LV0, "ultraviolet", "UV", "#9b7be8"], [LV0, LV1, "lumière visible", "", "#16a34a"], [LV1, -3, "infrarouge", "IR", "#c8372d"], [-3, 0, "micro-ondes", "micro-ondes", "#e08a1e"], [0, 4, "ondes radio", "ondes radio", "#0e7490"]];
    var EX = [[-12.2, "radioactivité"], [-10, "radiographie"], [-6.5, "bronzage"], [-6.26, "visible (vision)"], [-5, "caméra IR"], [-0.92, "four, Wi-Fi"], [0.5, "radio FM"], [3.2, "grandes ondes"]];
    var SIZE = [[-13, "λ ≈ 100 fois la taille d'un noyau d'atome"], [-10, "λ ≈ taille d'un atome"], [-9, "λ ≈ taille d'une molécule"], [-7, "λ ≈ taille d'un virus"], [-6, "λ ≈ taille d'une bactérie"], [-5, "λ ≈ taille d'une cellule"], [-4, "λ ≈ épaisseur d'un cheveu"], [-3, "λ ≈ taille d'une puce"], [-2, "λ ≈ taille d'une pièce de monnaie"], [-1, "λ ≈ taille d'une main"], [0, "λ ≈ taille d'une personne"], [1, "λ ≈ taille d'une maison"], [2, "λ ≈ taille d'un terrain de football"], [3, "λ ≈ taille d'un village"], [4, "λ ≈ taille d'une ville"]];
    function stop(){ demo.stop(); }
    var x = k.slider("Exposant : λ = 10ˣ mètres", -13, 4, 0.01, -6.26, "", stop);
    k.select("Repère rapide", [["", "— choisir —"], ["-12", "Rayons γ d'un noyau (≈ 10⁻¹² m)"], ["-10", "Rayons X médicaux (≈ 0,1 nm)"], ["-6.52", "Ultraviolet (≈ 300 nm)"], ["-6.26", "Lumière verte (550 nm)"], ["-5", "Infrarouge du corps humain (≈ 10 µm)"], ["-0.92", "Four à micro-ondes et Wi-Fi (12 cm)"], ["0.5", "Radio FM (≈ 3 m)"], ["3.2", "Radio grandes ondes (≈ 1,6 km)"]], "", function(v){ if (v !== ""){ demo.stop(); x.set(parseFloat(v)); } });
    var demo = D.demo(k, function(){ st.di = 0; st.dt = 0; st.from = null; x.set(-6.26); });
    var NU = '<i style="font-family:\'STIX Two Text\',\'Times New Roman\',serif;font-size:1.12em">ν</i>';
    var ro = k.readouts(["Longueur d'onde λ", "Fréquence " + NU + " = c/λ", "Énergie du photon E = h·" + NU, "Domaine"]);
    var nt = k.note("", "");
    var st = {T:0, ph:0, di:0, dt:0, from:null, drag:null}, G = null;
    var SEQ = [-6.26, 0.5, -0.92, -5, -6.26, -6.5, -10, -12.2];
    function sup(n){ return String(n).replace("-", "⁻").replace(/\d/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]; }); }
    function sci(v, d){ var e = Math.floor(Math.log10(Math.abs(v)) + 1e-9), m = v / Math.pow(10, e); if (+m.toFixed(d) >= 10){ m /= 10; e++; } return S.fmt(m, d) + "·10" + sup(e); }
    function lam(l){ return l < 1e-9 ? S.fmt(l * 1e12, l < 1e-11 ? 2 : 0) + " pm" : l < 1e-6 ? S.fmt(l * 1e9, l < 1e-8 ? 2 : 0) + " nm" : l < 1e-3 ? S.fmt(l * 1e6, 1) + " µm" : l < 1 ? S.fmt(l * 1e3, 1) + " mm" : l < 1e3 ? S.fmt(l, 1) + " m" : S.fmt(l / 1e3, 1) + " km"; }
    function frq(f){ return f >= 1e18 ? sci(f, 2) + " Hz" : f >= 1e12 ? sci(f, 2) + " Hz" : f >= 1e9 ? S.fmt(f / 1e9, 2) + " GHz" : f >= 1e6 ? S.fmt(f / 1e6, 1) + " MHz" : S.fmt(f / 1e3, 1) + " kHz"; }
    function eV(E){ return E >= 1e3 ? sci(E, 2) + " eV" : E >= 0.01 ? S.fmt(E, 2) + " eV" : sci(E, 2) + " eV"; }
    /* texte où la lettre ν est dessinée en italique à empattements (sinon elle ressemble à un v) */
    function TN(ctx, t, x, y, s, w, col){ var parts = String(t).split("ν"), xx = x; parts.forEach(function(pt, i){ if (pt) xx += D.T(ctx, pt, xx, y, {s:s, w:w, c:col, a:"left"}); if (i < parts.length - 1){ ctx.save(); ctx.font = "italic " + (w > 650 ? 700 : 400) + " " + Math.round(s * 1.15) + "px 'STIX Two Text', 'Times New Roman', serif"; ctx.fillStyle = col; ctx.textBaseline = "middle"; ctx.fillText("ν", xx, y); xx += ctx.measureText("ν").width + 1; ctx.restore(); } }); return xx - x; }
    function band(v){ for (var i = 0; i < BANDS.length; i++) if (v >= BANDS[i][0] - 1e-9 && v < BANDS[i][1] + (i === BANDS.length - 1 ? 1e-9 : 0)) return BANDS[i]; return BANDS[BANDS.length - 1]; }
    function colOf(v){ var b = band(v); return b[2] === "lumière visible" ? P6.rgb(Math.pow(10, v) * 1e9) : b[4]; }
    c.pointer(function(tp, p){
      if (!G) return;
      var onB = p.y >= G.by && p.y <= G.by + G.bh, onZ = p.y >= G.zy && p.y <= G.zy + G.zh;
      if (tp === "move"){ c.cv.style.cursor = onB || onZ ? "ew-resize" : "default"; return; }
      if (tp === "down"){ st.drag = onB ? "b" : onZ ? "z" : null; if (st.drag) demo.stop(); }
      if ((tp === "down" || tp === "drag") && st.drag){
        if (st.drag === "b") x.set(Math.round(D.clamp(G.iX(p.x), -13, 4) * 100) / 100);
        else { var nm = 800 - D.clamp((p.x - G.z0) / (G.z1 - G.z0), 0, 1) * 400; x.set(Math.round(Math.log10(nm * 1e-9) * 1000) / 1000); }
        render(); }
      if (tp === "up") st.drag = null;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, v = x.value, l = Math.pow(10, v), f = CL / l, EJ = HP * f, E = EJ / EV, b = band(v), col = colOf(v), i;
      c.clear(); D.bg(ctx, W, H, 24);
      var ch = mob ? 62 : 60, wy = 10 + ch + 10, wh = mob ? 150 : 160, by = wy + wh + 10, bh = mob ? 214 : 186, zy = by + bh + 24, zh = H - zy - 10;
      /* ---- l'onde ---- */
      D.card(ctx, 10, wy, W - 20, wh);
      var wx0 = 24, wx1 = W - 24, wc = wy + wh * 0.46, amp = wh * 0.26, N = 1 + 0.9 * (4 - v), kx = N * 6.2832 / (wx1 - wx0);
      D.raw(ctx, function(){
        var cc = D.dk(ctx) ? D.shade(col, 0.25) : col;
        ctx.save(); ctx.beginPath(); ctx.rect(wx0, wy + 8, wx1 - wx0, wh - 16); ctx.clip();
        ctx.strokeStyle = D.rgba(cc, 0.1); ctx.lineWidth = 5; ctx.beginPath(); for (var q = wx0; q <= wx1; q += 1){ var yy = wc - amp * Math.sin(kx * (q - wx0) - st.ph); if (q === wx0) ctx.moveTo(q, yy); else ctx.lineTo(q, yy); } ctx.stroke();
        ctx.strokeStyle = cc; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
      });
      D.line(ctx, [[wx0, wc], [wx1, wc]], "rgba(95,107,122,.35)", 1, [4, 4]);
      /* une longueur d'onde repérée entre deux crêtes */
      var lamPx = (wx1 - wx0) / N, ph0 = ((st.ph / 6.2832) % 1 + 1) % 1, xc0 = wx0 + (0.25 + ph0) * lamPx; while (xc0 - lamPx > wx0) xc0 -= lamPx;
      var xm = (wx0 + wx1) / 2, xcA = xc0; while (xcA + lamPx < xm - lamPx * 0.5) xcA += lamPx;
      var ylab = wc + amp + 16;
      if (xcA + lamPx <= wx1){ ctx.strokeStyle = D.INK; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(xcA, wc - amp); ctx.lineTo(xcA, ylab); ctx.moveTo(xcA + lamPx, wc - amp); ctx.lineTo(xcA + lamPx, ylab); ctx.stroke();
        D.arrow(ctx, xcA + lamPx / 2, ylab, xcA + 1, ylab, D.INK, 1.4, Math.min(7, lamPx / 3)); D.arrow(ctx, xcA + lamPx / 2, ylab, xcA + lamPx - 1, ylab, D.INK, 1.4, Math.min(7, lamPx / 3));
        D.T(ctx, "λ", xcA + lamPx / 2, ylab + 13, {s:13, w:800, c:D.INK}); }
      var cmp = SIZE.reduce(function(a, q){ return Math.abs(q[0] - v) < Math.abs(a[0] - v) ? q : a; }, SIZE[0]);
      D.T(ctx, cmp[1], 22, wy + 16, {s:11, w:700, c:D.MUT, a:"left"});
      if (!mob) D.T(ctx, S.fmt(N, 1) + " périodes affichées · vitesse c = 3,00·10⁸ m/s", W - 22, wy + 16, {s:11, w:700, c:D.MUT, a:"right"}); else D.T(ctx, "vitesse c", W - 22, wy + 16, {s:11, w:700, c:D.MUT, a:"right"});
      /* ---- échelle logarithmique des domaines (bande du visible élargie à 14 px au moins) ---- */
      D.card(ctx, 10, by, W - 20, bh);
      var x0 = 24, x1 = W - 24, bandY = by + (mob ? 64 : 54), bandH = 34, fs = mob ? 11 : 12;
      function Xb(e){ return x1 - (e + 13) / 17 * (x1 - x0); }
      var va0 = Xb(LV1), vb0 = Xb(LV0), vcx = (va0 + vb0) / 2, VW = Math.max(14, vb0 - va0), xa = vcx - VW / 2, xb = vcx + VW / 2;
      function X(e){ return e >= LV1 ? xa - (e - LV1) / (4 - LV1) * (xa - x0) : e <= LV0 ? xb + (LV0 - e) / (LV0 + 13) * (x1 - xb) : xb - (e - LV0) / (LV1 - LV0) * (xb - xa); }
      function iX(px){ return px <= xa ? LV1 + (xa - px) / (xa - x0) * (4 - LV1) : px >= xb ? LV0 - (px - xb) / (x1 - xb) * (LV0 + 13) : LV0 + (xb - px) / (xb - xa) * (LV1 - LV0); }
      G = {by:by, bh:bh, zy:zy, zh:zh, iX:iX};
      /* axe des fréquences en haut */
      TN(ctx, "ν (Hz)", x0, by + 14, 11, 700, D.MUT);
      [6, 9, 12, 18, 21].forEach(function(ef){ var xf = X(Math.log10(CL) - ef); if (xf < x0 + 8 || xf > x1 - 4) return; D.T(ctx, "10" + sup(ef), D.clamp(xf, x0 + 10, x1 - 10), by + 32, {s:fs, w:700, c:D.MUT}); ctx.fillStyle = "rgba(95,107,122,.6)"; ctx.fillRect(xf - 0.5, bandY - 7, 1, 6); });
      /* deux traits qui ouvrent la bande du visible vers le zoom */
      var z0 = 24, z1 = W - 24, zs = zy + 12, zsh = zh - 52; G.z0 = z0; G.z1 = z1;
      /* (les traits « visible → zoom » partent sous la carte, plus bas) */
      D.raw(ctx, function(){
        BANDS.forEach(function(q){ var xl = X(q[1]), xr = X(q[0]);
          if (q[2] === "lumière visible"){ var g = ctx.createLinearGradient(xl, 0, xr, 0); for (var s2 = 0; s2 <= 10; s2++) g.addColorStop(s2 / 10, P6.rgb(800 - 400 * s2 / 10)); ctx.fillStyle = g; }
          else ctx.fillStyle = D.dk(ctx) ? D.shade(q[4], -0.15) : q[4];
          ctx.fillRect(xl, bandY, xr - xl + 0.5, bandH);
          var nm = mob && q[3] === "micro-ondes" ? "µ-ondes" : mob && q[3] === "ondes radio" ? "radio" : q[3];
          if (nm && xr - xl > D.tw(ctx, nm, fs, 800) + 4) D.T(ctx, nm, (xl + xr) / 2, bandY + bandH / 2 + 0.5, {s:fs, w:800, c:"#ffffff"}); });
      });
      ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, bandY + 0.5, x1 - x0 - 1, bandH - 1);
      /* accolade « visible » */
      ctx.strokeStyle = D.GREEN; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(xa, bandY - 2); ctx.lineTo(xa, bandY - 6); ctx.lineTo(vcx - 3, bandY - 6); ctx.lineTo(vcx, bandY - 10); ctx.lineTo(vcx + 3, bandY - 6); ctx.lineTo(xb, bandY - 6); ctx.lineTo(xb, bandY - 2); ctx.stroke();
      D.T(ctx, "visible", vcx, bandY - 19, {s:fs, w:800, c:D.GREEN, halo:"#ffffff"});
      /* axe des longueurs d'onde en bas */
      ctx.strokeStyle = D.INK; ctx.lineWidth = 1; ctx.beginPath(); for (i = -13; i <= 4; i++){ ctx.moveTo(Math.round(X(i)) + 0.5, bandY + bandH); ctx.lineTo(Math.round(X(i)) + 0.5, bandY + bandH + (i % 3 === 0 ? 7 : 4)); } ctx.stroke();
      for (i = -9; i <= 3; i += 3) D.T(ctx, "10" + sup(i), X(i), bandY + bandH + 18, {s:fs, w:700, c:D.MUT, halo:"#ffffff"});
      D.T(ctx, "λ (m)", x1, bandY + bandH + 18, {s:fs, w:700, c:D.MUT, a:"right", halo:"#ffffff"});
      D.T(ctx, mob ? "← λ grande" : "← grandes longueurs d'onde", x0, by + bh - 12, {s:11, w:700, c:D.MUT, a:"left", halo:"#ffffff"});
      D.T(ctx, mob ? "énergie grande →" : "photons plus énergétiques →", x1, by + bh - 12, {s:11, w:700, c:D.MUT, a:"right", halo:"#ffffff"});
      /* exemples d'usage, sur deux rangées (moins nombreux sur téléphone) */
      EX.forEach(function(q, j){ if (mob && (j === 1 || j === 4 || j === 7)) return; var xx = D.clamp(X(q[0]), x0 + 36, x1 - 36), row = mob ? j % 2 : [0, 1, 2, 1, 0, 1, 0, 1][j], yy = bandY + bandH + (mob ? 38 : 38) + row * 17, on = Math.abs(q[0] - v) < 0.4;
        ctx.fillStyle = "rgba(95,107,122,.45)"; ctx.fillRect(Math.round(X(q[0])) - 0.5, bandY + bandH + 9, 1, yy - bandY - bandH - 16);
        D.T(ctx, q[1], xx, yy, {s:fs, w:on ? 800 : 600, c:on ? D.INK : D.MUT, halo:"#ffffff"}); });
      /* curseur */
      var px = X(v);
      D.line(ctx, [[px, bandY - 3], [px, bandY + bandH + 3]], D.INK, 2.4);
      D.grip(ctx, px, bandY + bandH / 2, D.INK, 6.5);
      /* ---- zoom sur le visible : même sens que l'échelle (grandes λ à gauche), 400 à 800 nm, lumière qui s'éteint vers les bords ---- */
      /* deux traits qui ouvrent le visible vers le zoom, dans l'espace libre entre les deux cartes */
      D.card(ctx, 10, zy, W - 20, zh);
      ctx.fillStyle = "rgba(15,122,92,.10)"; ctx.beginPath(); ctx.moveTo(xa, by + bh); ctx.lineTo(xb, by + bh); ctx.lineTo(z1, zs); ctx.lineTo(z0, zs); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(15,122,92,.45)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(xa, by + bh); ctx.lineTo(z0, zs); ctx.moveTo(xb, by + bh); ctx.lineTo(z1, zs); ctx.stroke();
      ctx.fillStyle = D.GREEN; ctx.beginPath(); ctx.moveTo(vcx, by + bh - 1); ctx.lineTo(vcx - 5, by + bh - 7); ctx.lineTo(vcx + 5, by + bh - 7); ctx.closePath(); ctx.fill();
      function ZX(w){ return z0 + (800 - w) / 400 * (z1 - z0); }
      D.T(ctx, "zoom sur le visible (nm)", z0, zy + zh - 11, {s:fs, w:800, c:D.GREEN, a:"left"});
      D.raw(ctx, function(){ var g = ctx.createLinearGradient(z0, 0, z1, 0); for (var w2 = 800; w2 >= 400; w2 -= 5){ var cc = P6.rgb(Math.min(w2, 780)).match(/\d+/g).map(Number), fd = D.clamp((w2 - 400) / 35, 0, 1) * D.clamp((800 - w2) / 100, 0, 1); fd = fd * fd * (3 - 2 * fd); g.addColorStop((800 - w2) / 400, "rgb(" + cc.map(function(z){ return Math.round(z * fd); }).join(",") + ")"); } ctx.fillStyle = g; D.rr(ctx, z0, zs, z1 - z0, zsh, 3); ctx.fill(); });
      for (var wv = 400; wv <= 800; wv += 50){ if (mob && wv % 100) continue; D.T(ctx, String(wv), D.clamp(ZX(wv), z0 + 10, z1 - 10), zs + zsh + 11, {s:fs, w:700, c:D.MUT}); }
      var nmv = l * 1e9, vis = v >= LV0 - 1e-9 && v <= LV1 + 1e-9;
      if (vis){ var zx = ZX(nmv); D.line(ctx, [[zx, zs - 3], [zx, zs + zsh + 3]], D.INK, 2.4); D.grip(ctx, zx, zs + zsh / 2, D.INK, 5.5); }
      else D.T(ctx, mob ? "hors du visible" : v < LV0 ? "λ plus petite : hors du visible" : "λ plus grande : hors du visible", z1, zy + zh - 11, {s:11, w:700, c:D.MUT, a:"right"});
      /* ---- carte du haut ---- */
      D.head(ctx, 10, 10, W - 20, ch, "λ = " + lam(l), " ", {bs:mob ? 22 : 24}); TN(ctx, "ν = " + frq(f) + " · E = h·ν = " + eV(E), 26, 10 + ch * 0.74, mob ? 11.5 : 13, 600, D.MUT);
      D.raw(ctx, function(){ var cc = b[2] === "lumière visible" ? (D.dk(ctx) ? D.shade(col, 0.2) : D.shade(col, -0.25)) : D.dk(ctx) ? D.shade(col, 0.35) : col; D.T(ctx, b[2], W - 26, 10 + ch * 0.38, {s:mob ? 12 : 14, w:800, a:"right", c:cc}); });
      ro.set(0, lam(l)); ro.set(1, frq(f)); ro.set(2, sci(EJ, 2) + " J = " + eV(E)); ro.set(3, b[2]);
      var info = {"rayons γ": "Rayons γ : émis par des noyaux radioactifs ; très ionisants ; radiothérapie, stérilisation.", "rayons X": "Rayons X : radiographie, scanner ; ionisants.", "ultraviolet": "Ultraviolets : bronzage, coups de soleil ; les UV-C stérilisent. Les plus énergétiques sont ionisants.", "lumière visible": "Lumière visible : le seul domaine que l'œil perçoit. Violet ≈ 400 nm, rouge ≈ 700 nm.", "infrarouge": "Infrarouge : chaleur rayonnée par les corps, télécommandes, caméras thermiques.", "micro-ondes": "Micro-ondes : four (2,45 GHz), Wi-Fi, téléphones mobiles, radar.", "ondes radio": "Ondes radio : radio FM (≈ 100 MHz), télévision, communications."};
      nt.set(info[b[2]] + " Ici : " + NU + " = c/λ = 3,00·10⁸ / " + sci(l, 2) + " = " + frq(f) + " ; E = h·" + NU + " = 6,63·10⁻³⁴ × " + sci(f, 2) + " = " + sci(EJ, 2) + " J, soit " + eV(E) + " (1 eV = 1,60·10⁻¹⁹ J).", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.ph += dt * 3.2;
      if (demo.on){ st.dt += dt;
        if (st.dt > 4.4){ st.dt = 0; st.from = x.value; st.di = (st.di + 1) % SEQ.length; }
        if (st.from != null){ var u = D.ease(st.dt / 1.6); x.set(D.lerp(st.from, SEQ[st.di], u)); if (u >= 1) st.from = null; } }
      render();
    });
    lp.play();
  }
});


/* <v8 p6-c08-young-reseau> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : le montage vu de dessus en grand, l'écran vu de face à côté, et i = λD/a qui change avec lui */
var M = D.M, H = 620;
SFA.sim({
  id: "p6-c08-young-reseau", ch: "c08", tag: "Interférences",
  titre: "Fentes d'Young et réseau de diffraction",
  resume: "i = λ·D/a pour deux fentes ; sin θ = m·λ/d pour un réseau : la lumière interfère.",
  but: "Glisse la poignée verte pour éloigner l'écran, la poignée orange pour écarter les fentes, et le curseur des couleurs pour changer la longueur d'onde : les franges changent en direct. Passe ensuite au réseau, ou augmente le nombre de fentes.",
  aRetenir: "Deux fentes éclairées par la même lumière donnent des franges alternativement brillantes et sombres, d'interfrange i = λ·D/a (petits angles) : plus λ est grande, plus les franges sont larges. Avec N fentes, les maxima restent à la même place mais s'affinent. Un réseau (grand N, pas d = 1/n) disperse la lumière : maxima à sin θ = m·λ/d. La lumière blanche donne des spectres colorés (violet le moins dévié, rouge le plus).",
  piege: "Rouge, vert, bleu n'ont pas le même interfrange : λ intervient. L'interfrange diminue quand on rapproche l'écran (D) mais augmente si on rapproche les fentes l'une de l'autre (a plus petit). Modèle : fentes infiniment fines, lumière monochromatique cohérente, écran lointain. Le dessin n'est pas à l'échelle : en vrai, D vaut des milliers de fois a.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 24.6, T0 = 0, G = {}, drag = null;
    var mode = k.seg("Dispositif", [["y", "Fentes d'Young"], ["g", "Réseau"]], "y", stop), lam = k.slider("Longueur d'onde λ", 400, 700, 10, 600, "nm", stop), white = k.toggle("Lumière blanche (mode réseau)", false, stop), a = k.slider("Écart a entre fentes (Young)", 0.1, 1, 0.05, 0.5, "mm", stop), Ds = k.slider("Distance fentes–écran D (Young)", 1, 4, 0.5, 2, "m", stop), N = k.slider("Nombre de fentes N (Young)", 2, 10, 1, 2, "", stop), n = k.slider("Traits par mm (réseau)", 50, 600, 10, 300, "/mm", stop);
    var demo = D.demo(k, function(){ mode.set("y"); lam.set(600); white.set(false); a.set(0.5); Ds.set(2); N.set(2); n.set(300); }), ro = k.readouts(["Interfrange i = λD/a", "Pas du réseau d", "Angle de l'ordre 1", "Ordre maximal"]), nt = D.note(k), v = {l: 600, D: 2, a: 0.5};
    function stop(){ demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v = {l: va(t, [[10.9, 600], [11.8, 450]]), D: va(t, [[15.3, 2], [16.5, 4]]), a: 0.5}; lam.set(Math.round(v.l / 10) * 10); Ds.set(Math.round(v.D * 2) / 2); a.set(Math.round(v.a * 20) / 20); }
    /* « suite » (4e terme) : même titre qui se complète, sans fondu ; retour au laser orange et à l'écran à 2 m au début de la boucle, sous la question */
    var TI = [[0, ["Deux fentes, un laser :", "pourquoi des rayures ?"], "Q"],
      [3.6, "Deux ondes se croisent", "ensemble : brillant ; opposées : noir"],
      [7.4, [["Ces rayures : des "], ["franges", "RO"]], "une tous les 2,4 mm"],
      [10.9, "Et un laser bleu ?", ""], [12.3, [["Laser bleu : "], ["plus serrées", "BL"]], "1,8 mm au lieu de 2,4 mm", 1],
      [15.3, "Et l'écran plus loin ?", ""], [16.7, [["Écran 2 fois plus loin : "], ["écart × 2", "VE"]], "", 1],
      [19.6, [["Deux ondes, donc "], ["des franges", "RO"]], "brillant là où elles arrivent ensemble"]];
    function q2(ctx, W, L){ var s = W < 420 ? 26 : 31; L.forEach(function(z){ while (M.w(ctx, z, s, "b") > W - 40) s -= 0.5; }); L.forEach(function(z, i){ M.T(ctx, z, 20, 31 + 33 * i, {s: s, st: "b"}); }); }
    function passe(t){ return t < 7.4 || t >= 10.9 && t < 12.3 || t >= 15.3 && t < 16.7; }
    /* couleur d'une longueur d'onde (approximation) */
    function rgb(l){ var r = 0, g = 0, b = 0, f; if (l < 440){ r = (440 - l) / 60 * 0.75; b = 1; } else if (l < 490){ g = (l - 440) / 50; b = 1; } else if (l < 510){ g = 1; b = (510 - l) / 20; } else if (l < 580){ r = (l - 510) / 70; g = 1; } else if (l < 645){ r = 1; g = Math.pow((645 - l) / 65, 1.7); } else r = 1; f = l < 420 ? 0.45 + 0.55 * (l - 380) / 40 : l > 680 ? 0.75 + 0.25 * (720 - l) / 40 : 1; return [r, g, b].map(function(z){ return Math.round(255 * Math.pow(z * f, 0.8)); }); }
    function css(q, al){ return "rgba(" + q.join(",") + "," + (al == null ? 1 : al) + ")"; }
    function nomc(l){ return l < 450 ? "violette" : l < 490 ? "bleue" : l < 570 ? "verte" : l < 590 ? "jaune" : l < 620 ? "orange" : "rouge"; }
    /* ---- gestes ---- */
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(type, q){ var p = V.pt(q), h = null, bd = 24; (G.h || []).forEach(function(z){ var d = Math.hypot(p.x - z[1], p.y - z[2]); if (d < bd){ bd = d; h = z[0]; } }); if (G.bar && Math.abs(p.y - G.bar[2]) < 16 && p.x > G.bar[0] - 10 && p.x < G.bar[1] + 10) h = "l";
      if (type === "move"){ c.cv.style.cursor = h ? (h === "a" ? "ns-resize" : "ew-resize") : "default"; return; } if (type === "down" && h){ if (demo.on){ lam.set(Math.round(v.l / 10) * 10); Ds.set(Math.round(v.D * 2) / 2); a.set(Math.round(v.a * 20) / 20); } stop(); drag = h; }
      if (drag && (type === "down" || type === "drag")){ if (drag === "l") lam.set(Math.round((400 + 300 * D.clamp((p.x - G.bar[0]) / (G.bar[1] - G.bar[0]), 0, 1)) / 10) * 10); else if (drag === "D" && type === "drag") Ds.set(D.clamp(Math.round(G.iD(p.x) * 2) / 2, 1, 4)); else if (drag === "a" && type === "drag") a.set(D.clamp(Math.round(G.ia(p.y) * 20) / 20, 0.1, 1)); k.redraw(); } if (type === "up") drag = null; });
    /* ---- dessin ---- */
    function laser(ctx, x0, x1, cy, q, nom){ D.raw(ctx, function(){ D.rr(ctx, x0, cy - 17, x1 - x0, 34, 4); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2; ctx.stroke(); D.rr(ctx, x1, cy - 6, 6, 12, 1.5); ctx.fillStyle = M.col(ctx, "EN"); ctx.fill(); ctx.fillStyle = css(q); ctx.fillRect(x0 + 5, cy - 3, x1 - x0 - 10, 6); }); M.T(ctx, nom || "laser", Math.max((x0 + x1) / 2, 14 + M.w(ctx, nom || "laser", 15) / 2), cy + 31, {s: 15, c: "EN", a: "center"}); }
    function barre(ctx, W, y, l, blanc){ var x0 = 34, x1 = W - 34, i, X = D.lerp(x0, x1, (l - 400) / 300); G.bar = [x0, x1, y]; D.raw(ctx, function(){ var g = ctx.createLinearGradient(x0, 0, x1, 0); for (i = 0; i <= 30; i++) g.addColorStop(i / 30, css(rgb(400 + 10 * i))); ctx.fillStyle = g; D.rr(ctx, x0 - 6, y - 5, x1 - x0 + 12, 10, 5); ctx.fill(); }); [400, 500, 600, 700].forEach(function(z){ var x = D.lerp(x0, x1, (z - 400) / 300); M.line(ctx, [[x, y + 7], [x, y + 11]], "GR", 1); M.T(ctx, z + (z === 700 ? " nm" : ""), x, y + 21, {s: 13.5, c: "GR", a: "center"}); }); if (!blanc){ M.poi(ctx, X, y, "BL", 8, demo.on ? null : T0); } }
    function young(ctx, W, mob, on, t){ var l = v.l, Dm = v.D, am = v.a, nf = N.value, i = l * 1e-9 * Dm / (am * 1e-3) * 1e3, q = rgb(l), qo = D.dk(ctx) ? q : q.map(function(z){ return Math.round(z * 0.82); }), cy = mob ? 318 : 328, hh = mob ? 132 : 138, xp = mob ? 74 : 106, ws = mob ? 42 : 64, wc = mob ? 42 : 66, xm = W - (mob ? 126 : 180), lp = l / 600 * (mob ? 11 : 14), bouge = on && passe(t), vf = on ? D.u(t, 7.4, 7.9) : 1, al0 = ctx.globalAlpha; function voile(z){ ctx.globalAlpha = al0 * z; }
      var fx = function(z){ return D.nz(z, 2); }; /* la formule, les cotes et la légende arrivent avec le mot « franges » */ voile(vf); if (vf > 0) M.eq(ctx, [["*i* = ", "RO"], {f: [[["*λ*", "BL"], [" *D*", "VE"]], [["*a*", "OR"]]]}, [" = ", "EN"], {f: [[[D.fx(l, 0) + " nm", "BL"], [" × ", "EN"], [D.nz(Dm, 1) + " m", "VE"]], [[fx(am) + " mm", "OR"]]]}, [" = ", "EN"], [bouge ? "…" : D.sg(i, 2).trim() === "=" ? fx(i) + " mm" : " ≈ " + fx(i) + " mm", "RO"]].filter(function(z, j){ return !(j === 4 && !bouge && D.sg(i, 2).trim() !== "="); }), W / 2, 128, {s: mob ? 25 : 31, mx: W - (mob ? 46 : 70)}); voile(1);
      var Dx = function(z){ return xp + (xm - xp) * (0.44 + 0.56 * (z - 1) / 3); }, xs = Dx(Dm), Rm = i < 1.1 ? 3 : i <= 5.3 ? 6 : i <= 10.5 ? 12 : 30, Y = function(z){ return cy - z / Rm * hh; }; G.iD = function(x){ return 1 + 3 * ((x - xp) / (xm - xp) - 0.44) / 0.56; };
      /* laser, onde plane, plaque percée */
      var ap = 22 + am * (mob ? 42 : 54), pa = nf > 2 ? Math.min(ap, (mob ? 150 : 170) / (nf - 1)) : ap, F = [], j, r; for (j = 0; j < nf; j++) F.push(cy + (j - (nf - 1) / 2) * pa); G.ia = function(y){ return ((cy - y) * 2 / (nf - 1) - 22) / (mob ? 42 : 54); }; var hb = Math.max(20, (nf - 1) * pa / 2 + 12), xl = mob ? 44 : 62;
      D.raw(ctx, function(){ ctx.fillStyle = css(q, 0.14); ctx.beginPath(); ctx.moveTo(xl + 6, cy - 5); ctx.lineTo(xp, cy - hb); ctx.lineTo(xp, cy + hb); ctx.lineTo(xl + 6, cy + 5); ctx.closePath(); ctx.fill();
        /* deux ondes rondes qui se croisent : leurs crêtes */
        ctx.save(); ctx.beginPath(); ctx.rect(xp, cy - hh, xs - xp, 2 * hh); ctx.clip(); var g0 = ctx.createLinearGradient(xp, 0, xs, 0); g0.addColorStop(0, css(q, 0.13)); g0.addColorStop(1, css(q, 0.05)); ctx.fillStyle = g0; ctx.fillRect(xp, cy - hh, xs - xp, 2 * hh); F.forEach(function(y){ for (r = (T0 * 1.1 % 1) * lp; r < xs - xp + 40; r += lp){ var al = (nf > 4 ? 0.34 : 0.72) * Math.pow(1 - r / (xs - xp + 60), 0.7); if (r < 1) continue; ctx.strokeStyle = css(qo, al); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(xp, y, r, -1.5708, 1.5708); ctx.stroke(); } }); ctx.restore(); });
      laser(ctx, mob ? 12 : 16, xl, cy, q); var bd = [cy - hh].concat(F, [cy + hh]); for (j = 0; j < bd.length - 1; j++) M.line(ctx, [[xp, bd[j] + (j ? 3.5 : 0)], [xp, bd[j + 1] - (j < bd.length - 2 ? 3.5 : 0)]], "EN", 5);
      /* écran vu de face : les franges, puis l'intensité */
      function I(x){ var f = Math.PI * x / i, s = Math.sin(f); if (Math.abs(s) < 1e-6) return 1; var z = Math.sin(nf * f) / (nf * s); return z * z; }
      D.raw(ctx, function(){ for (var y = -hh; y < hh; y++){ var e = Math.pow(I(-(y + 0.5) / hh * Rm), 0.8); ctx.fillStyle = "rgb(" + q.map(function(z){ return Math.round(12 + (z - 12) * e); }).join(",") + ")"; ctx.fillRect(xs, cy + y, ws, 1.6); } }); M.line(ctx, [[xs, cy - hh], [xs + ws, cy - hh], [xs + ws, cy + hh], [xs, cy + hh], [xs, cy - hh]], "EN", 2);
      var xc = xs + ws + (mob ? 6 : 10), P = []; M.line(ctx, [[xc, cy - hh], [xc, cy + hh]], "CL", 1.2); for (j = 0; j <= 360; j++){ var z = -Rm + 2 * Rm * j / 360; P.push([xc + I(z) * (wc - 8), Y(z)]); } M.line(ctx, P, "EN", 1.9);
      /* pourquoi c'est brillant ou noir, puis l'interfrange : d'une frange brillante à la suivante */
      var xi = xc + wc + (mob ? 3 : 4), ve = on ? D.u(t, 3.6, 4) * (1 - D.u(t, 7.2, 7.4)) : 0; if (ve > 0){ voile(ve); [[0, "ensemble", "EN"], [i / 2, "opposées", "GR"], [i, "ensemble", "EN"]].forEach(function(z){ M.T(ctx, z[1], xc + (z[0] === i / 2 ? 14 : wc), Y(z[0]), {s: mob ? 15 : 17, st: z[2] === "EN" ? "b" : "i", c: z[2]}); }); } voile(vf); [0, i].forEach(function(z){ M.line(ctx, [[xc + wc - 10, Y(z)], [xi + 5, Y(z)]], "RO", 1.2); }); if (Y(0) - Y(i) > 24) M.cote(ctx, xi, Y(0), xi, Y(i), "*i*", "RO", 20); else { M.line(ctx, [[xi, Y(0)], [xi, Y(i)]], "RO", 2.4); M.T(ctx, "*i*", xi + 7, (Y(0) + Y(i)) / 2, {s: 20, c: "RO"}); } voile(1);
      M.T(ctx, mob ? "écran" : "écran, vu de face", xs + ws / 2, cy - hh - 13, {s: 15, c: "EN", a: "center"}); M.T(ctx, 2 * Rm + " mm de haut", xs + 8, cy + hh + 14, {s: 14, st: "i", c: "GR"});
      /* cotes a et D */
      voile(vf); var xa = xp - (mob ? 12 : 15); if (nf === 2) M.cote(ctx, xa, F[1], xa, F[0], pa >= 41 ? "*a*" : "", "OR", 19); else M.cote(ctx, xa, F[1], xa, F[0], "", "OR", 19); if (nf > 2 || pa < 41) M.T(ctx, "*a*", xa - 4, F[0] - 13, {s: 19, c: "OR", a: "center"});
      var yD = cy + hh + (mob ? 34 : 35); M.line(ctx, [[xp, cy + hh + 4], [xp, yD + 6]], M.pale(ctx, "VE", 0.5), 1); M.line(ctx, [[xs, cy + hh + 4], [xs, yD + 6]], M.pale(ctx, "VE", 0.5), 1); M.cote(ctx, xp, yD, xs, yD, "*D*", "VE", 19); voile(1); G.h = []; if (!on){ M.poi(ctx, xs, cy + hh + 2, "VE", 7.5, T0); M.poi(ctx, xp, F[0], "OR", 6.5, T0); } G.h.push(["D", xs, cy + hh + 2], ["a", xp, F[0]]);
      barre(ctx, W, mob ? 526 : 534, l, false); voile(vf); M.leg(ctx, W, H - (mob ? 30 : 24), [["*i* : écart des franges", "RO"], ["*λ* : couleur", "BL"], ["*a* : fentes", "OR"], ["*D* : écran", "VE"]], mob ? 14.5 : 15.5); voile(1); return i; }
    function reseau(ctx, W, mob){ var l = lam.value, d = 1000 / n.value, bl = white.value, s1 = l / 1000 / d, t1 = Math.asin(s1), q = bl ? [150, 150, 150] : rgb(l), cy = mob ? 324 : 332, R = mob ? 136 : 140, xp = mob ? 112 : 180, m, mx = Math.floor(d / ((bl ? 400 : l) / 1000) + 1e-9); G.h = [];
      M.eq(ctx, [["sin *θ*_{1}", "RO"], [" = ", "EN"], {f: [[["*λ*", "BL"]], [["*d*", "OR"]]]}, [" = ", "EN"], {f: [[[l + " nm", "BL"]], [[D.nz(d, 2) + " µm", "OR"]]]}, [" ≈ ", "EN"], [D.fx(s1, 3), "RO"]], W / 2, 128, {s: mob ? 25 : 31, mx: W - (mob ? 46 : 70)});
      /* numéros d'ordre, hors de l'écran, sans se toucher */
      var lo = (bl ? 550 : l) / 1000 / d, LA = [], la = -1; for (m = 0; m <= mx; m++) if (m * lo < 1){ var tl = Math.asin(m * lo); if (tl - la > 0.135 && tl < 1.2){ LA.push([m, tl]); la = tl; } else break; } if (LA.length < 2) LA = [];
      function libre(x){ return LA.every(function(z){ return Math.abs(z[1] - x) > 0.15; }); }
      /* écran en demi-cercle gradué : on lit directement les angles */
      D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(xp, cy, R + 4, -1.5708, 1.5708); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 8; ctx.stroke(); }); for (m = -9; m <= 9; m++){ var an = m * 10 * Math.PI / 180; M.line(ctx, [[xp + Math.cos(an) * (R + 9), cy - Math.sin(an) * (R + 9)], [xp + Math.cos(an) * (R + (m % 3 ? 13 : 16)), cy - Math.sin(an) * (R + (m % 3 ? 13 : 16))]], "GR", 1); if (m && m % 3 === 0 && Math.abs(m) < 9 && libre(Math.abs(an))) M.T(ctx, Math.abs(m * 10) + "°", xp + Math.cos(an) * (R + 31), cy - Math.sin(an) * (R + 31), {s: 13.5, c: "GR", a: "center"}); }
      function rai(th, col, w){ var ex = xp + Math.cos(th) * R, ey = cy - Math.sin(th) * R; D.raw(ctx, function(){ ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(xp, cy); ctx.lineTo(ex, ey); ctx.stroke(); }); }
      function tache(th, col, w){ D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(xp, cy, R + 4, -th - w, -th + w); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke(); }); }
      var dx = (T0 * 1.2) % 1; for (m = -mx; m <= mx; m++){ if (bl && m){ for (var w = 400; w <= 700; w += 6){ var s = m * w / 1000 / d; if (Math.abs(s) < 1){ if (Math.abs(m) < 3) rai(Math.asin(s), css(rgb(w), 0.5), 1.4); tache(Math.asin(s), css(rgb(w)), 0.012); } } } else { var s2 = m * l / 1000 / d; if (Math.abs(s2) > 1) continue; var th = Math.asin(s2), cc = bl ? (D.dk(ctx) ? "#ffffff" : "#9aa3b0") : css(q); var pr = Math.abs(m) < 6; rai(th, pr || bl ? cc : css(q, 0.28), m ? (pr ? 1.8 : 1) : 2.6); tache(th, bl ? "#ffffff" : css(q), 0.022); if (pr) D.raw(ctx, function(){ for (var z = 0; z < 3; z++){ var u = (dx + z) / 3; D.disc(ctx, xp + Math.cos(th) * R * u, cy - Math.sin(th) * R * u, 2.6, cc); } }); }
      }
      LA.forEach(function(z){ [1, -1].forEach(function(g){ if (z[0] || g > 0) M.T(ctx, D.fx(g * z[0], 0), xp + Math.cos(z[1]) * (R + 27), cy - g * Math.sin(z[1]) * (R + 27), {s: 17, st: "b", c: "EN", a: "center"}); }); });
      D.raw(ctx, function(){ ctx.strokeStyle = bl ? (D.dk(ctx) ? "#ffffff" : "#9aa3b0") : css(q); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(mob ? 52 : 78, cy); ctx.lineTo(xp, cy); ctx.stroke(); }); laser(ctx, mob ? 12 : 26, mob ? 46 : 72, cy, q, bl ? "lampe" : "laser");
      for (m = -12; m < 12; m++) M.line(ctx, [[xp, cy + m * 5 + 0.8], [xp, cy + m * 5 + 3.8]], "EN", 4); M.T(ctx, "réseau", xp, cy + 76, {s: 15, c: "EN", a: "right"}); M.T(ctx, n.value + " traits/mm", xp - 4, cy - 78, {s: 15, c: "OR", a: "right"}); M.angle(ctx, xp, cy, mob ? 62 : 68, 0, -t1, "RO"); M.T(ctx, "*θ*_{1}", xp + Math.cos(-t1 / 2) * (mob ? 77 : 83), cy - Math.sin(t1 / 2) * (mob ? 77 : 83), {s: 17, c: "RO", a: "center"});
      barre(ctx, W, mob ? 526 : 534, l, bl); M.leg(ctx, W, H - (mob ? 30 : 24), [["*θ*_{1} : angle de l'ordre 1", "RO"], ["*λ* : couleur", "BL"], ["*d* : pas", "OR"], ["1, 2… : ordre *m*", "EN"]], mob ? 14.5 : 15.5); return {d: d, t: t1 * 180 / Math.PI, mx: mx}; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), y = mode.value === "y"; if (!on) v = {l: lam.value, D: Ds.value, a: a.value}; M.page(ctx, W, H); G.bar = null;
      if (y){ var i = young(ctx, W, mob, on, t), ti = (Math.abs(i * 100 - Math.round(i * 100)) < 1e-6 ? "" : "≈ ") + D.nz(i, 2) + " mm"; if (on && h[2] === "Q") q2(ctx, W, h[1]); else if (on) M.head(ctx, W, h[1], h[2], h[3] ? 1 : 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else M.head(ctx, W, [["Une frange tous les "], [ti, "RO"]], N.value > 2 ? [N.value + " fentes : franges plus fines, même écart"] : ["lumière " + nomc(v.l) + ", deux fentes"]);
        ro.set(0, on && passe(t) ? "?" : ti); ro.set(1, "(réseau)"); ro.set(2, "(réseau)"); ro.set(3, "(réseau)"); var z = N.value - 2; nt(on && t < 3.6 ? "Chaque fente envoie une onde ronde : regarde où elles arrivent ensemble sur l'écran." : z ? "Avec N = " + N.value + " fentes, il y a " + z + (z > 1 ? " petits maxima secondaires" : " petit maximum secondaire") + " entre deux maxima principaux ; l'interfrange ne change pas." : "Frange brillante : les deux ondes arrivent ensemble (différence de marche k·λ). Frange sombre : elles arrivent en opposition."); }
      else { var r = reseau(ctx, W, mob); if (white.value) M.head(ctx, W, "Un spectre de chaque côté", ["à chaque ordre, le violet est le moins dévié, le rouge le plus", "violet le moins dévié, rouge le plus"]); else M.head(ctx, W, [["Ordre 1 : "], ["θ_{1} ≈ " + D.fx(r.t, 1) + "°", "RO"]], ["lumière " + nomc(v.l) + ", " + (2 * r.mx + 1) + " directions brillantes"]);
        ro.set(0, "(fentes d'Young)"); ro.set(1, D.sg(r.d, 2).trim() === "=" ? D.nz(r.d, 2) + " µm" : "≈ " + D.nz(r.d, 2) + " µm"); ro.set(2, D.fx(r.t, 1) + "°" + (white.value ? " à " + v.l + " nm" : "")); ro.set(3, white.value ? "m = " + Math.floor(r.d / 0.7 + 1e-9) + " (rouge) à " + r.mx + " (violet)" : "m = " + r.mx);
        nt(white.value ? "Lumière blanche : l'ordre 0 reste blanc, les autres sont étalés en spectres (violet près du centre, rouge à l'extérieur)." : "sin θ = m·λ/d : un réseau plus fin (plus de traits par mm) écarte davantage les ordres."); }
      V.end(); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c08-young-reseau> */

SFA.sim({
  id: "p6-c08-spectres", ch: "c08", tag: "Spectres · Défi",
  titre: "Spectres de raies : émission, absorption et étoile mystère",
  resume: "Un spectroscope à prisme : chaque gaz a sa signature, les mêmes raies en émission (brillantes) et en absorption (sombres).",
  but: "La lumière de la source traverse une fente puis un prisme, qui l'étale sur l'écran. Choisis des gaz et le type de spectre : lampe à décharge (émission), lampe blanche à travers le gaz froid (absorption) ou lampe seule (continu). Puis relève le défi : l'étoile mystère contient 2 ou 3 de ces gaz ; compare son spectre d'absorption au tien et trouve sa composition.",
  aRetenir: "Un gaz chaud sous faible pression émet des raies brillantes à des longueurs d'onde bien précises (spectre d'émission) ; le même gaz froid, traversé par une lumière blanche, absorbe exactement ces longueurs d'onde (raies noires sur fond coloré). Les raies d'un élément sont sa « carte d'identité » : c'est ainsi qu'on connaît la composition du Soleil ou d'une étoile lointaine. Un solide chaud (filament) donne un spectre continu.",
  piege: "Un spectre d'absorption n'est pas le « négatif » d'un autre élément : les raies noires d'un gaz sont exactement aux λ de ses raies brillantes. Deux gaz présents ensemble ajoutent leurs raies. Le prisme dévie davantage le violet que le rouge (dispersion exagérée sur le schéma pour bien voir l'étalement). L'étoile mystère ne contient que des éléments présents dans les étoiles (H, He, Na). Longueurs d'onde (nm) tirées des tables usuelles ; les intensités sont schématiques.",
  build: function(k, S){
    var D = LABC, c = k.canvas(500, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? 10 + 62 + 10 + 176 + 10 + 124 + 10 + 100 + 10 : 10 + 60 + 10 + 190 + 10 + 132 + 10 + 98 + 10; });
    var GAS = {
      H: {n: "Hydrogène", s: "H", tube: "#ff7ab8", l: [[410.2, .5], [434.0, .6], [486.1, .8], [656.3, 1]]},
      He: {n: "Hélium", s: "He", tube: "#ffb48c", l: [[447.1, .6], [471.3, .4], [492.2, .4], [501.6, .8], [587.6, 1], [667.8, .5]]},
      Na: {n: "Sodium", s: "Na", tube: "#ffb21e", l: [[568.8, .4], [589.0, 1], [589.6, 1], [615.4, .4]]},
      Hg: {n: "Mercure", s: "Hg", tube: "#a8b6ff", l: [[404.7, .6], [435.8, .9], [546.1, 1], [577.0, .7], [579.1, .7]]},
      Ne: {n: "Néon", s: "Ne", tube: "#ff5a2c", l: [[585.2, .8], [588.2, .6], [603.0, .5], [607.4, .6], [614.3, .8], [626.6, .6], [640.2, .9], [650.7, .7]]}
    };
    var KEYS = ["H", "He", "Na", "Hg", "Ne"], STAR = ["H", "He", "Na"], on = {};
    function stop(){ demo.stop(); }
    function fitR(a, as, b, bs2, lab){ var x = c.ctx; return Math.max(D.tw(x, a, as, 800), D.tw(x, b, bs2, 600)) + D.tw(x, lab, 13, 800) + 80 < c.W; }   /* étiquette de droite de l'en-tête : seulement si elle a la place */
    var mode = k.seg("Type de spectre", [["em", "Émission"], ["ab", "Absorption"], ["co", "Continu (lampe)"]], "em", stop);
    KEYS.forEach(function(g){ on[g] = k.toggle(GAS[g].n, g === "H", stop); });
    var myst = null, shown = false;
    function newStar(){ var n = 2 + Math.floor(Math.random() * 2), pool = STAR.slice(), pick = []; while (pick.length < n) pick.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]); myst = pick.sort(function(a, b){ return KEYS.indexOf(a) - KEYS.indexOf(b); }); shown = false; }
    k.button("Nouvelle étoile mystère", function(){ demo.stop(); newStar(); }, true);
    k.button("Révéler la composition", function(){ shown = true; });
    var demo = D.demo(k, function(){ st.di = 0; st.dt = 0; apply(SEQ[0]); });
    var ro = k.readouts(["Raies affichées (nm)", "Étoile mystère"]);
    var nt = k.note("", "");
    var st = {T:0, di:0, dt:0, cur:null}, L0 = 400, L1 = 700, OFF = document.createElement("canvas"), G = null;
    /* démo ; le dernier temps choisit les gaz de l'étoile : ses raies tombent sur celles de l'étoile, puis la composition s'affiche */
    var SEQ = [["em", ["H"]], ["em", ["Na"]], ["ab", ["H"]], ["co", []], ["ab", "*"]];
    function apply(q){ var g2 = q[1] === "*" ? myst : q[1]; mode.set(q[0]); KEYS.forEach(function(g){ on[g].set(g2.indexOf(g) >= 0); }); }
    newStar();
    function sel(){ return KEYS.filter(function(g){ return on[g].value; }); }
    function lines(list){ var out = []; list.forEach(function(g){ GAS[g].l.forEach(function(q){ out.push([q[0], q[1], g]); }); }); return out.sort(function(a, b){ return a[0] - b[0]; }); }
    /* raies distinctes : deux raies à moins de 1 nm (doublet du sodium) comptent pour une */
    function distinct(lns){ var out = []; lns.forEach(function(q){ if (out.length && q[0] - out[out.length - 1][0] < 1) return; out.push(q); }); return out; }
    function mix(list){ if (!list.length) return "#fff6dc"; var r = 0, g2 = 0, b = 0; list.forEach(function(g){ var h = D.hex(GAS[g].tube); r += h[0]; g2 += h[1]; b += h[2]; }); var n = list.length; return "rgb(" + Math.round(r / n) + "," + Math.round(g2 / n) + "," + Math.round(b / n) + ")"; }
    /* couleur d'une raie : celle de λ, éclaircie pour que les raies violettes restent visibles */
    function lcol(w){ var c3 = P6.rgb(w).match(/\d+/g).map(Number), mx = Math.max(c3[0], c3[1], c3[2]), k2 = mx < 190 ? 190 / Math.max(1, mx) : 1; return "rgb(" + c3.map(function(z){ return Math.min(255, Math.round(z * k2)); }).join(",") + ")"; }
    function rainbow(ctx, xa, ya, xb, yb){ var g = ctx.createLinearGradient(xa, ya, xb, yb); for (var w = L0; w <= L1; w += 10) g.addColorStop((w - L0) / (L1 - L0), P6.rgb(w)); return g; }
    /* bande spectrale : x0..x1 ↔ 400..700 nm, dégradé continu */
    function strip(ctx, x0, x1, y, h, lns, kind){
      var X = function(w){ return x0 + (w - L0) / (L1 - L0) * (x1 - x0); };
      D.raw(ctx, function(){
        if (kind === "em"){ ctx.fillStyle = "#05080f"; ctx.fillRect(x0, y, x1 - x0, h); lns.forEach(function(q){ var xx = X(q[0]), cl = lcol(q[0]); ctx.globalAlpha = 0.3 + 0.2 * q[1]; ctx.fillStyle = cl; ctx.fillRect(xx - 4, y, 8, h); ctx.globalAlpha = 0.7 + 0.3 * q[1]; ctx.fillRect(xx - 1.5, y, 3, h); ctx.globalAlpha = 1; }); }
        else { ctx.fillStyle = rainbow(ctx, x0, 0, x1, 0); ctx.fillRect(x0, y, x1 - x0, h);
          if (kind === "ab") lns.forEach(function(q){ ctx.fillStyle = "rgba(5,8,15," + (0.62 + 0.36 * q[1]) + ")"; ctx.fillRect(X(q[0]) - 1.8, y, 3.6, h); }); }
        ctx.strokeStyle = "rgba(19,35,58,.45)"; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y + 0.5, x1 - x0 - 1, h - 1);
      });
      return X;
    }
    function axis(ctx, X, x0, x1, y, mob){ for (var wv = 400; wv <= 700; wv += 50){ ctx.fillStyle = "rgba(19,35,58,.6)"; ctx.fillRect(Math.round(X(wv)) - 0.5, y, 1, 5); if (!mob || wv % 100 === 0) D.T(ctx, String(wv), D.clamp(X(wv), x0 + 10, x1 - 10), y + 12, {s:11, w:700, c:D.MUT}); } }
    /* réfraction (Snell-Descartes) : d unitaire, nrm unitaire tournée vers la lumière incidente */
    function refract(d, nrm, n1, n2){ var ci = -(d[0] * nrm[0] + d[1] * nrm[1]), et = n1 / n2, kk = 1 - et * et * (1 - ci * ci); if (kk < 0) return null; var cf = et * ci - Math.sqrt(kk); return [et * d[0] + cf * nrm[0], et * d[1] + cf * nrm[1]]; }
    function hitLine(P, d, A, B){ var ex = B[0] - A[0], ey = B[1] - A[1], den = d[0] * ey - d[1] * ex; if (Math.abs(den) < 1e-9) return null; var t = ((A[0] - P[0]) * ey - (A[1] - P[1]) * ex) / den; return [P[0] + d[0] * t, P[1] + d[1] * t]; }
    function nGlass(w){ return 1.3566 + 0.02614 / Math.pow(w / 1000, 2); }   /* dispersion exagérée pour bien voir l'étalement */
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, m = mode.value, list = sel(), lns = m === "co" ? [] : lines(list), dl = distinct(lns), i;
      c.clear(); D.bg(ctx, W, H, 24);
      var ch = mob ? 62 : 60, by = 10 + ch + 10, bh = mob ? 176 : 190, sy = by + bh + 10, sh = mob ? 124 : 132, my = sy + sh + 10, mh = H - my - 10;
      /* ---- le spectroscope : prisme équilatéral, faisceau au minimum de déviation pour 550 nm ---- */
      D.card(ctx, 10, by, W - 20, bh, {fill:"rgba(255,255,255,.92)"});
      var ps = mob ? 36 : 48, xP = 10 + (W - 20) * (mob ? 0.5 : 0.5), yP = by + bh * 0.44, hg = 2 * ps * Math.sqrt(3) / 2;
      var pA = [xP, yP - 2 / 3 * hg], pB = [xP - ps, yP + hg / 3], pC = [xP + ps, yP + hg / 3];
      var aIn = Math.asin(nGlass(550) * 0.5) - Math.PI / 6, d0 = [Math.cos(aIn), -Math.sin(aIn)];
      var P1 = [D.lerp(pA[0], pB[0], 0.5), D.lerp(pA[1], pB[1], 0.5)];
      function outN(A, B){ var ex = B[0] - A[0], ey = B[1] - A[1], L = Math.hypot(ex, ey), nx = ey / L, ny = -ex / L, mx = (A[0] + B[0]) / 2 - xP, my2 = (A[1] + B[1]) / 2 - yP; if (nx * mx + ny * my2 < 0){ nx = -nx; ny = -ny; } return [nx, ny]; }
      var nL = outN(pA, pB), nR = outN(pA, pC);
      function trace(w){ var d1 = refract(d0, nL, 1, nGlass(w)); if (!d1) return null; var P2 = hitLine(P1, d1, pA, pC); var d2 = refract(d1, [-nR[0], -nR[1]], nGlass(w), 1); if (!d2) return null; return {P2:P2, d2:d2}; }
      var tm = trace(550), xScrC = W - (mob ? 54 : 70), Ls = (xScrC - tm.P2[0]) / tm.d2[0], Sc = [tm.P2[0] + tm.d2[0] * Ls, tm.P2[1] + tm.d2[1] * Ls], su = [-tm.d2[1], tm.d2[0]];
      function onScr(w){ var t = trace(w); if (!t) return null; return {P2:t.P2, S:hitLine(t.P2, t.d2, Sc, [Sc[0] + su[0], Sc[1] + su[1]])}; }
      var e400 = onScr(L0).S, e700 = onScr(L1).S, sA = [e700[0] - (e400[0] - e700[0]) * 0.18, e700[1] - (e400[1] - e700[1]) * 0.18], sB = [e400[0] + (e400[0] - e700[0]) * 0.18, e400[1] + (e400[1] - e700[1]) * 0.18];
      var xSl = P1[0] - (mob ? 54 : 78), Ssl = [xSl, P1[1] - d0[1] / d0[0] * (P1[0] - xSl)];
      var srcX = 10 + (mob ? 46 : 62), TW = mob ? 56 : 74, lineY = function(x){ return P1[1] - d0[1] / d0[0] * (P1[0] - x); }, bx0 = m === "em" ? srcX + TW / 2 + 15 : srcX + 12, srcY = lineY(bx0);
      var fl = 0.92 + 0.08 * Math.sin(st.T * 23) * Math.sin(st.T * 7.3);
      /* source */
      if (m === "em"){
        var tc = mix(list), tw = TW, tx = srcX - tw / 2, ty = srcY - 4;
        D.raw(ctx, function(){
          if (list.length) D.glow(ctx, srcX, srcY, tw * 0.55, tc, 0.28 * fl);
          ctx.strokeStyle = "#5d6773"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(tx - 9, srcY); ctx.lineTo(tx - 15, srcY); ctx.moveTo(tx + tw + 9, srcY); ctx.lineTo(tx + tw + 15, srcY); ctx.stroke();
          ctx.fillStyle = D.lin(ctx, 0, srcY - 7, 0, srcY + 7, [[0, "#9aa3ad"], [0.5, "#e1e6eb"], [1, "#6f7883"]]); D.rr(ctx, tx - 9, srcY - 7, 10, 14, 3); ctx.fill(); D.rr(ctx, tx + tw - 1, srcY - 7, 10, 14, 3); ctx.fill();
          D.rr(ctx, tx, ty, tw, 8, 4); ctx.fillStyle = list.length ? D.lin(ctx, 0, ty, 0, ty + 8, [[0, "rgba(255,255,255,.85)"], [0.45, tc], [1, D.shade(tc, -0.15)]]) : D.lin(ctx, 0, ty, 0, ty + 8, [[0, "#eef2f6"], [1, "#c6ced8"]]); ctx.globalAlpha = list.length ? fl : 1; ctx.fill(); ctx.globalAlpha = 1;
          ctx.strokeStyle = "rgba(60,80,100,.45)"; ctx.lineWidth = 0.8; ctx.stroke();
        });
        D.T(ctx, list.length ? "tube à " + list.map(function(g){ return GAS[g].s; }).join(" + ") : "tube éteint", srcX, srcY - 18, {s:11, w:800, c:D.INK, halo:"#ffffff"});
      } else {
        D.raw(ctx, function(){ D.glow(ctx, srcX, srcY, 26, "#fff3c8", 0.55 * fl); ctx.fillStyle = D.rad(ctx, srcX - 3, srcY - 3, 1, 12, [[0, "#ffffff"], [0.6, "#fff1b8"], [1, "#f2d27a"]]); ctx.beginPath(); ctx.arc(srcX, srcY, 11, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#8a929c"; ctx.fillRect(srcX - 15, srcY - 5, 5, 10); });
        D.T(ctx, "lampe", srcX, srcY - 22, {s:11, w:800, c:D.INK, halo:"#ffffff"});
        if (m === "ab"){ var cxm = (srcX + xSl) / 2 + 4, cym = P1[1] - d0[1] / d0[0] * (P1[0] - cxm), cw = mob ? 26 : 34, tc2 = mix(list);
          D.raw(ctx, function(){ D.rr(ctx, cxm - cw / 2, cym - 17, cw, 34, 5); ctx.fillStyle = list.length ? D.rgba(D.shade(tc2, 0.2), 0.32) : "rgba(230,236,242,.5)"; ctx.fill(); ctx.strokeStyle = "rgba(60,80,100,.55)"; ctx.lineWidth = 1.2; ctx.stroke(); });
          D.T(ctx, list.length ? "gaz froid" : "cuve vide", cxm, cym + 28, {s:11, w:800, c:D.INK, halo:"#ffffff"}); }
      }
      /* faisceau : source → fente → prisme */
      var beamCol = m === "em" ? mix(list) : "#fff3c8", lit = m !== "em" || list.length;
      /* faisceau fin (léger halo) : bout du tube (ou lampe) → fente → milieu de la face gauche du prisme */
      if (lit) D.raw(ctx, function(){ ctx.lineCap = "round"; ctx.strokeStyle = D.rgba(beamCol, 0.22); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(bx0, srcY); ctx.lineTo(P1[0], P1[1]); ctx.stroke();
        ctx.strokeStyle = D.rgba(D.shade(beamCol, -0.1), 0.95); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx0, srcY); ctx.lineTo(P1[0], P1[1]); ctx.stroke(); ctx.lineCap = "butt"; });
      /* fente */
      ctx.save(); ctx.translate(Ssl[0], Ssl[1]); ctx.rotate(-aIn); ctx.fillStyle = "#3a4656"; ctx.fillRect(-2, -24, 4, 21); ctx.fillRect(-2, 3, 4, 21); ctx.restore(); D.T(ctx, "fente", Ssl[0], Ssl[1] - 34, {s:11, w:800, c:D.MUT, halo:"#ffffff"});
      /* lumière dans le verre puis vers l'écran : dessinée opaque hors champ, puis posée en transparence (pas de coutures) */
      var dpr = ctx.getTransform().a || 1; OFF.width = Math.ceil(W * dpr); OFF.height = Math.ceil(H * dpr); var o = OFF.getContext("2d"); o.setTransform(dpr, 0, 0, dpr, 0, 0); o.clearRect(0, 0, W, H);
      if (lit){
        if (m === "em"){ o.lineWidth = 2; dl.forEach(function(q){ var r = onScr(q[0]); if (!r) return; o.strokeStyle = lcol(q[0]); o.globalAlpha = 0.75 + 0.25 * q[1]; o.beginPath(); o.moveTo(P1[0], P1[1]); o.lineTo(r.P2[0], r.P2[1]); o.lineTo(r.S[0], r.S[1]); o.stroke(); }); o.globalAlpha = 1; }
        else { var prev = onScr(L0); for (var w2 = L0 + 4; w2 <= L1; w2 += 4){ var cur = onScr(w2); o.fillStyle = P6.rgb(w2 - 2); o.beginPath(); o.moveTo(P1[0], P1[1]); o.lineTo(prev.P2[0], prev.P2[1]); o.lineTo(prev.S[0], prev.S[1]); o.lineTo(cur.S[0], cur.S[1]); o.lineTo(cur.P2[0], cur.P2[1]); o.closePath(); o.fill(); o.strokeStyle = o.fillStyle; o.lineWidth = 0.8; o.stroke(); prev = cur; }
          if (m === "ab") dl.forEach(function(q){ var r = onScr(q[0]); o.globalCompositeOperation = "destination-out"; o.strokeStyle = "rgba(0,0,0,1)"; o.lineWidth = 1.8; o.beginPath(); o.moveTo(r.P2[0] + (r.S[0] - r.P2[0]) * 0.3, r.P2[1] + (r.S[1] - r.P2[1]) * 0.3); o.lineTo(r.S[0], r.S[1]); o.stroke(); }); }
      }
      o.globalCompositeOperation = "source-over";
      ctx.save(); ctx.globalAlpha = 0.6; ctx.drawImage(OFF, 0, 0, W, H); ctx.restore();
      /* verre du prisme */
      D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(pB[0], pB[1]); ctx.lineTo(pC[0], pC[1]); ctx.closePath();
        ctx.fillStyle = D.lin(ctx, pB[0], 0, pC[0], 0, [[0, "rgba(170,205,235,.42)"], [0.5, "rgba(235,246,255,.55)"], [1, "rgba(150,190,225,.42)"]]); ctx.fill(); ctx.strokeStyle = D.dk(ctx) ? "rgba(170,200,235,.75)" : "#2c4a6a"; ctx.lineWidth = 1.5; ctx.stroke(); });
      D.T(ctx, mob ? "prisme" : "prisme (dispersion exagérée)", xP, pB[1] + 13, {s:11, w:800, c:D.MUT, halo:"#ffffff"});
      /* écran incliné, face à la lumière, avec le spectre qui s'y dessine */
      D.raw(ctx, function(){
        ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = D.dk(ctx) ? "#2a3646" : "#e7ebf0"; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(sA[0], sA[1]); ctx.lineTo(sB[0], sB[1]); ctx.stroke(); ctx.restore();
        if (m === "em") dl.forEach(function(q){ var r = onScr(q[0]); ctx.fillStyle = lcol(q[0]); ctx.beginPath(); ctx.arc(r.S[0] + tm.d2[0] * 2, r.S[1] + tm.d2[1] * 2, 3, 0, 6.2832); ctx.fill(); });
        else { ctx.strokeStyle = (function(){ var g = ctx.createLinearGradient(e700[0], e700[1], e400[0], e400[1]); for (var w = L1; w >= L0; w -= 10){ var r = onScr(w).S, t = ((r[0] - e700[0]) * (e400[0] - e700[0]) + (r[1] - e700[1]) * (e400[1] - e700[1])) / (Math.pow(e400[0] - e700[0], 2) + Math.pow(e400[1] - e700[1], 2)); g.addColorStop(D.clamp(t, 0, 1), P6.rgb(w)); } return g; })(); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(e700[0] + tm.d2[0] * 2, e700[1] + tm.d2[1] * 2); ctx.lineTo(e400[0] + tm.d2[0] * 2, e400[1] + tm.d2[1] * 2); ctx.stroke();
          if (m === "ab") dl.forEach(function(q){ var r = onScr(q[0]).S; ctx.strokeStyle = "#05080f"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(r[0] + tm.d2[0] * 2 - su[0] * 4, r[1] + tm.d2[1] * 2 - su[1] * 4); ctx.lineTo(r[0] + tm.d2[0] * 2 + su[0] * 4, r[1] + tm.d2[1] * 2 + su[1] * 4); ctx.stroke(); }); }
      });
      D.T(ctx, "écran", sA[0] + 4, sA[1] - 14, {s:11, w:800, c:D.MUT, halo:"#ffffff"});
      D.T(ctx, "rouge", e700[0] + 12, e700[1] - 2, {s:11, w:700, c:D.MUT, a:"left", halo:"#ffffff"}); D.T(ctx, "violet", e400[0] + 12, e400[1] + 2, {s:11, w:700, c:D.MUT, a:"left", halo:"#ffffff"});
      if (lit){ for (i = 0; i < 3; i++){ var u = (st.T * 0.5 + i / 3) % 1; D.glow(ctx, D.lerp(Ssl[0], P1[0], u), D.lerp(Ssl[1], P1[1], u), 6, "#ffe9a8", 0.8); } }
      /* ---- bande du spectre obtenu ---- */
      D.card(ctx, 10, sy, W - 20, sh);
      var x0 = 24, x1 = W - 24, stY = sy + 48, stH = mob ? 40 : 44;
      var kindTxt = m === "em" ? "spectre d'émission" : m === "ab" ? "spectre d'absorption" : "spectre continu";
      D.T(ctx, kindTxt + (m !== "co" && list.length ? " de " + list.map(function(g){ return GAS[g].s; }).join(" + ") : ""), x0, sy + 13, {s:12, w:800, c:D.INK, a:"left"});
      var X = strip(ctx, x0, x1, stY, stH, lns, m);
      var labs = [], lastX = -99, row = 0;
      /* étiquettes de λ : sur deux rangées ; une étiquette qui toucherait ses voisines dans les deux rangées n'est pas écrite (le curseur la donne) */
      var rowEnd = [-1e9, -1e9];
      dl.forEach(function(q){ var xx = D.clamp(X(q[0]), x0 + 10, x1 - 10), t = S.fmt(q[0], 0), hw = D.tw(ctx, t, 11, 700) / 2 + 3;
        for (var r2 = 0; r2 < 2; r2++) if (xx - hw > rowEnd[r2]){ rowEnd[r2] = xx + hw; labs.push([xx, t, r2]); break; } });
      labs.forEach(function(q){ D.T(ctx, q[1], q[0], stY - 7 - q[2] * 12, {s:11, w:700, c:D.INK}); });
      axis(ctx, X, x0, x1, stY + stH, mob);
      /* ---- étoile mystère : axe aligné, et repères de tes raies au-dessus de sa bande ---- */
      D.card(ctx, 10, my, W - 20, mh);
      var ml = myst ? lines(myst) : [], same = myst && m === "ab" && list.length === myst.length && list.every(function(g){ return myst.indexOf(g) >= 0; });
      var mt = "étoile mystère (absorption)" + (shown || same ? " : " + myst.map(function(g){ return GAS[g].n; }).join(" + ") : " : 2 ou 3 gaz ?"), mtw = x1 - x0 - (m !== "co" && dl.length && !mob ? 80 : 0);
      if (D.tw(ctx, mt, 12, 800) > mtw) mt = (mob ? "étoile" : "étoile mystère") + (shown || same ? " : " + myst.map(function(g){ return GAS[g].s; }).join(" + ") : " : 2 ou 3 gaz ?");
      D.T(ctx, mt, x0, my + 13, {s:12, w:800, c:same ? D.GREEN : "#8a4a10", a:"left"});
      var mY = my + 34, mH = mh - 58, X2 = strip(ctx, x0, x1, mY, mH, ml, "ab");
      if (m !== "co" && dl.length) D.raw(ctx, function(){ dl.forEach(function(q){ var xx = X2(q[0]); ctx.fillStyle = D.dk(ctx) ? "#e8eef8" : "#13233a"; ctx.beginPath(); ctx.moveTo(xx, mY - 1); ctx.lineTo(xx - 4, mY - 8); ctx.lineTo(xx + 4, mY - 8); ctx.closePath(); ctx.fill(); }); });
      if (m !== "co" && dl.length && !mob) D.T(ctx, "▾ tes raies", x1, my + 13, {s:11, w:700, c:D.MUT, a:"right"});
      axis(ctx, X2, x0, x1, mY + mH, mob);
      /* curseur λ : on vise une raie sur l'une des deux bandes (mêmes axes) */
      G = {x0:x0, x1:x1, b:[[stY - 4, stY + stH + 4], [mY - 10, mY + mH + 4]]};
      var curTxt = null;
      if (st.cur != null && !demo.on){
        var near = null; lns.concat(ml).forEach(function(q){ if (Math.abs(q[0] - st.cur) <= 1.6 && (!near || Math.abs(q[0] - st.cur) < Math.abs(near[0] - st.cur))) near = q; });
        var lam = near ? near[0] : st.cur, xc = X(lam);
        [[stY, stH], [mY, mH]].forEach(function(b2){ D.line(ctx, [[xc, b2[0] - 4], [xc, b2[0] + b2[1] + 4]], "rgba(255,255,255,.9)", 4); D.line(ctx, [[xc, b2[0] - 4], [xc, b2[0] + b2[1] + 4]], D.dk(ctx) ? "#e8eef8" : D.INK, 1.6); });
        curTxt = "λ = " + S.fmt(lam, near ? 1 : 0) + " nm" + (near ? " · raie de " + GAS[near[2]].s : "");
      }
      D.T(ctx, curTxt || (mob ? "λ (nm)" : "vise une raie : λ (nm)"), x1, sy + 13, {s:11, w:curTxt ? 800 : 700, c:curTxt ? D.INK : D.MUT, a:"right"});
      /* ---- carte du haut ---- */
      var nD = dl.length, hasNa = list.indexOf("Na") >= 0 && m !== "co";
      var big = m === "co" ? "spectre continu" : !list.length ? "aucun gaz choisi" : (list.length === 1 ? GAS[list[0]].n.toLowerCase() : list.length + " gaz") + " : " + nD + " raie" + (nD > 1 ? "s" : "");
      var small = m === "co" ? "un solide chaud émet toutes les couleurs" : !list.length ? "coche au moins un gaz" : (m === "em" ? "raies brillantes sur fond noir" : "raies noires aux mêmes λ que l'émission") + (hasNa && !mob ? " · 589 nm : doublet" : "");
      if (same){ big = "étoile = " + myst.map(function(g){ return GAS[g].s; }).join(" + "); small = mob ? "mêmes raies noires : composition trouvée" : "mêmes raies noires que ton gaz froid : composition trouvée"; }
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 20 : 24, ss:mob ? 11.5 : 13, c:same ? D.GREEN : D.INK});
      if (!mob && fitR(big, 24, small, 13, kindTxt)) D.T(ctx, kindTxt, W - 26, 10 + ch / 2, {s:13, w:800, a:"right", c:m === "em" ? "#8a4a10" : m === "ab" ? D.BLUE : D.MUT});
      ro.set(0, m === "co" ? "aucune (continu)" : lns.length ? lns.map(function(q){ return S.fmt(q[0], 1); }).join(" · ") : "—");
      ro.set(1, shown || same ? myst.map(function(g){ return GAS[g].s; }).join(" + ") : "? (" + myst.length + " gaz)");
      nt.set(same ? "Bravo : ton spectre d'absorption a exactement les mêmes raies que l'étoile mystère. Elle contient " + myst.map(function(g){ return GAS[g].n.toLowerCase(); }).join(", ") + "."
        : m === "co" ? "Lampe à filament seule : toutes les longueurs d'onde du visible sont présentes ; le prisme dévie davantage le violet que le rouge et les étale en arc-en-ciel."
        : m === "em" ? "Le gaz chaud n'émet que quelques longueurs d'onde : le prisme (réfraction à l'entrée et à la sortie) les envoie à des endroits différents de l'écran, le violet plus dévié que le rouge." + (hasNa ? " La raie jaune du sodium est un doublet : 589,0 et 589,6 nm, trop proches pour être séparées ici." : "")
        : "La lumière blanche traverse le gaz froid : il absorbe exactement les longueurs d'onde qu'il émettrait chaud. Pour le défi, compare tes raies (repères ▾) à celles de l'étoile mystère.", same ? "ok" : "");
    }
    c.pointer(function(type, p){
      if (!G) return;
      var inB = p.x >= G.x0 - 6 && p.x <= G.x1 + 6 && G.b.some(function(b2){ return p.y >= b2[0] && p.y <= b2[1]; });
      if (type === "move"){ c.cv.style.cursor = inB ? "crosshair" : "default"; if (inB && !demo.on){ st.cur = L0 + D.clamp((p.x - G.x0) / (G.x1 - G.x0), 0, 1) * (L1 - L0); render(); } return; }
      if ((type === "down" || type === "drag") && inB){ demo.stop(); st.cur = L0 + D.clamp((p.x - G.x0) / (G.x1 - G.x0), 0, 1) * (L1 - L0); render(); }
    });
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt; if (st.dt > (st.di === SEQ.length - 1 ? 5.5 : 2.5)){ st.dt = 0; st.di = (st.di + 1) % SEQ.length; if (st.di === 0) newStar(); apply(SEQ[st.di]); } }
      render();
    });
    lp.play();
  }
});

/* <v8 p6-c08-polariseurs> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un banc d'optique, une lampe, deux ou trois filtres qu'on tourne, un écran ; l'onde se voit dans chaque intervalle */
var Q = D.Q, H = 620, BL = "#1f66c9", OR = "#c45a08", VE = "#0f7a5c", RO = "#c8372d", GR = "#5b6f8c", RA = Math.PI / 180;
SFA.sim({
  id: "p6-c08-polariseurs", ch: "c08", tag: "Polarisation",
  titre: "Polariseurs : la loi de Malus et le troisième polariseur",
  resume: "I = I₀·cos²θ : deux polariseurs croisés éteignent la lumière, un troisième entre eux la rallume. Tourne les filtres à la main.",
  but: "La lumière traverse un polariseur P₁ (axe vertical), éventuellement un polariseur au milieu, puis un analyseur. Attrape le bouton d'un filtre et tourne-le, ou clique sur le cercle pointillé pour ajouter le filtre du milieu. L'onde bleue montre dans quelle direction vibre le champ électrique. Glisse la maquette pour la tourner. Approfondissement : la loi de Malus va plus loin que le programme de spécialité.",
  aRetenir: "La lumière est une onde transversale : elle peut être polarisée. Un polariseur ne laisse passer que la composante du champ parallèle à son axe. Loi de Malus : une lumière polarisée traverse un analyseur à l'angle θ avec l'intensité I = I₀·cos²θ. Une lumière naturelle perd la moitié de son intensité au premier polariseur. Les écrans LCD utilisent des cristaux liquides qui tournent la polarisation entre deux polariseurs croisés.",
  piege: "Deux polariseurs croisés (90°) arrêtent tout, mais en intercalant un troisième à 45° entre eux, la lumière repasse (jusqu'à 12,5 % de l'intensité naturelle) : un polariseur ne « filtre » pas seulement, il projette la vibration sur son axe. La loi de Malus est cos² (pas cos). Modèle : filtres parfaits.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), sel = "a", drag = null;
    var src = k.seg("Lumière incidente", [["n", "Naturelle"], ["p", "Polarisée verticalement"]], "n", stop), al = k.slider("Angle de l'analyseur (par rapport à P₁)", 0, 180, 5, 90, "°", function(){ stop(); sel = "a"; }), mid = k.toggle("Insérer un polariseur au milieu", false, function(){ stop(); sel = mid.value ? "m" : "a"; }), be = k.slider("Angle du polariseur du milieu", 0, 90, 5, 45, "°", function(){ stop(); sel = mid.value ? "m" : "a"; });
    var demo = D.demo(k, function(){ src.set("n"); al.set(90); mid.set(false); be.set(45); sel = "a"; orb.remet(); }), ro = k.readouts(["Après P₁", "Après le filtre du milieu", "Après l'analyseur"]), nt = D.note(k), v = {a: 90, b: 45, m: 0};
    function stop(){ demo.stop(); }
    function chaine(a, b, m, nat){ var i1 = nat ? 0.5 : 1, ca = function(x){ var z = Math.cos(x * RA); return z * z; }; if (!m) return [1, i1, i1, i1 * ca(a)]; var i2 = i1 * ca(b); return [1, i1, i2, i2 * ca(a - b)]; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v = {a: 90, b: va(t, [[13.6, 45], [15.1, 0], [15.3, 0], [18.7, 90], [19, 90], [20.3, 45]]), m: D.ease(D.u(t, 7, 8.6))}; al.set(90); be.set(Math.round(v.b / 5) * 5); mid.set(t >= 7); }
    var TI = [[0, "Un filtre en plus : plus de lumière ?"],
      [3.2, [["Deux filtres croisés : "], ["0 %", RO]], ["le deuxième arrête ce que le premier a laissé passer", "le deuxième arrête tout"]],
      [7, [["On ajoute un filtre "], ["à 45°", VE]]],
      [8.5, [["La lumière revient : "], ["12,5 %", VE]], "50 %, puis 25 %, puis 12,5 %"],
      [13.6, [["On tourne le filtre "], ["du milieu", VE]]],
      [19, [["Le meilleur angle : "], ["45°", VE]], ["il redresse l'onde par étapes", "l'onde tourne par étapes"]],
      [22.4, [["Oui : 0 % sans lui, "], ["12,5 % avec", VE]], ["chaque filtre fait tourner la vibration vers son axe", "chaque filtre fait tourner la vibration"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), Y = G.Y, h = null; if (!Y) return; if (G.A && p.y > G.A.T - 14 && p.y < G.A.B + 20 && p.x > G.A.L - 12 && p.x < G.A.R + 12) h = "g"; (G.f || []).forEach(function(f){ var d = angle(f, p); if (d[1] < 1.35) h = f.k; });
      if (orb.geste(type, p, h || p.y > G.cy)) return; if (type === "move"){ c.cv.style.cursor = h ? "pointer" : p.y < G.cy ? "grab" : "default"; return; }
      if (type === "down" && h){ stop(); if (h === "+"){ mid.set(true); sel = "m"; k.redraw(); return; } drag = h; if (h !== "g") sel = h; }
      if (drag && (type === "down" || type === "drag")){ var g; if (drag === "g") g = G.A.ix(p.x); else { var f = G.f.filter(function(z){ return z.k === drag; })[0]; if (!f) return; g = angle(f, p); if (type === "down" && g[1] < 0.35) return; g = ((g[0] % 180) + 180) % 180; } g = Math.round(g / 5) * 5; if (sel === "a") al.set(drag === "g" ? D.clamp(g, 0, 180) : g >= 180 ? 0 : g); else be.set(g > 135 ? 0 : D.clamp(g, 0, 90)); k.redraw(); } if (type === "up") drag = null; });
    /* angle et distance (en rayons) du pointeur dans le plan d'un filtre */
    function angle(f, p){ var dx = p.x - f.o[0], dy = p.y - f.o[1], dt = f.u[0] * f.w[1] - f.u[1] * f.w[0], x = (dx * f.w[1] - dy * f.w[0]) / dt, y = (f.u[0] * dy - f.u[1] * dx) / dt; return [Math.atan2(x, y) / RA, Math.hypot(x, y)]; }
    /* ---- objets : s = position le long du banc (de la lampe vers l'écran), u = travers, z = hauteur ---- */
    var R = 0.32, Z = 0.57, SL = -1.12, S1 = -0.73, SM = -0.10, S2 = 0.53, SE = 1.26;
    function pied(ctx, Y, s, top, n){ Y.boite(ctx, -0.13, -s - 0.07, 0.05, 0.26, 0.14, 0.05, n ? "#3a4d6b" : "#56657b"); Y.tige(ctx, [0, -s, 0.10], [0, -s, top], 0.045, n ? "#8a97aa" : "#8796ab"); }
    function faisceau(ctx, Y, s0, s1, I){ if (I < 0.002) return; var o = Y.I(0, 0, 0), ax = Y.I(0, -1, 0), eu = Y.I(1, 0, 0), ew = Y.I(0, 0, 1), d = [ax[0] - o[0], ax[1] - o[1]], a = [eu[0] - o[0], eu[1] - o[1]], b = [ew[0] - o[0], ew[1] - o[1]], f = Math.atan2(d[0] * b[1] - d[1] * b[0], d[0] * a[1] - d[1] * a[0]), r = 0.24, px = r * (Math.cos(f) * a[0] + Math.sin(f) * b[0]), py = r * (Math.cos(f) * a[1] + Math.sin(f) * b[1]), A = Y.I(0, -s0, Z), B = Y.I(0, -s1, Z), q = Math.min(0.62, 0.10 + 0.62 * Math.pow(I, 0.7));
      ctx.beginPath(); ctx.moveTo(A[0] + px, A[1] + py); ctx.lineTo(B[0] + px, B[1] + py); ctx.lineTo(B[0] - px, B[1] - py); ctx.lineTo(A[0] - px, A[1] - py); ctx.closePath(); var n = Y.n ? "255,214,90," : "255,196,40,"; ctx.fillStyle = D.lin(ctx, A[0] + px, A[1] + py, A[0] - px, A[1] - py, [[0, "rgba(" + n + q * 0.35 + ")"], [0.5, "rgba(" + n + q + ")"], [1, "rgba(" + n + q * 0.35 + ")"]]); ctx.fill(); }
    function onde(ctx, Y, s0, s1, th, I, o){ var A = 0.27 * Math.sqrt(I), sn = Math.sin(th * RA), cs = Math.cos(th * RA), P = [], i, N = 46, col = Y.n ? "125,178,255" : "31,102,201"; if (A < 0.02) return; for (i = 0; i <= N; i++){ var s = D.lerp(s0, s1, i / N), y = A * Math.sin(17 * s - T0 * 5), p = Y.I(y * sn, -s, Z + y * cs); P.push(p); if (!o && i % 2 === 0){ var b = Y.I(0, -s, Z); D.line(ctx, [b, p], "rgba(" + col + ",.42)", 1.6); } } D.line(ctx, P, "rgba(" + col + "," + (o || 1) + ")", o ? 1.8 : 3); }
    function filtre(ctx, Y, s, th, col, key, zz, al2){ var n = Y.n, o = [0, -s, Z + zz], i; ctx.save(); if (al2 != null) ctx.globalAlpha *= al2; pied(ctx, Y, s, Z + zz - R, n);
      Y.plan(ctx, [0, -s - 0.045, Z + zz], [R, 0, 0], [0, 0, -R], function(x){ x.beginPath(); x.arc(0, 0, 1.10, 0, 6.2832); x.arc(0, 0, 0.86, 0, 6.2832, true); x.fillStyle = D.shade(col, -0.42); x.fill(); });
      Y.plan(ctx, o, [R, 0, 0], [0, 0, -R], function(x){ x.beginPath(); x.arc(0, 0, 0.94, 0, 6.2832); x.fillStyle = n ? "rgba(110,135,175,.34)" : "rgba(96,118,150,.30)"; x.fill(); x.save(); x.clip(); x.rotate(th * RA); x.strokeStyle = n ? "rgba(200,220,250,.55)" : "rgba(30,48,76,.55)"; x.lineWidth = 0.035; for (var j = -4; j <= 4; j++){ x.beginPath(); x.moveTo(j * 0.2, -1); x.lineTo(j * 0.2, 1); x.stroke(); } x.restore();
        x.beginPath(); x.arc(0, 0, 1.12, 0, 6.2832); x.arc(0, 0, 0.88, 0, 6.2832, true); x.fillStyle = col; x.fill(); x.strokeStyle = "rgba(255,255,255,.85)"; for (j = 0; j < 24; j++){ var g = j * 15 * RA, e = j % 6 ? 0.07 : 0.15; x.lineWidth = j % 6 ? 0.025 : 0.045; x.beginPath(); x.moveTo(1.10 * Math.sin(g), -1.10 * Math.cos(g)); x.lineTo((1.10 - e) * Math.sin(g), -(1.10 - e) * Math.cos(g)); x.stroke(); }
        x.rotate(th * RA); x.strokeStyle = col; x.lineWidth = 0.07; x.beginPath(); x.moveTo(0, 0.8); x.lineTo(0, -0.8); x.stroke(); });
      var a = Y.I(Math.sin(th * RA) * R * 1.27, -s, Z + zz + Math.cos(th * RA) * R * 1.27); D.disc(ctx, a[0], a[1], Y.S * 0.066, "#ffffff"); D.disc(ctx, a[0], a[1], Y.S * 0.046, col); ctx.restore();
      if (key){ var c0 = Y.I(0, -s, Z), cu = Y.I(R, -s, Z), cw = Y.I(0, -s, Z + R); G.f.push({k: key, o: c0, u: [cu[0] - c0[0], cu[1] - c0[1]], w: [cw[0] - c0[0], cw[1] - c0[1]]}); if (!demo.on && !SFA.studio) D.appel(ctx, a[0], a[1], Y.S * 0.066, col, T0); } }
    function pc(x){ return D.nz(x * 100, 1) + " %"; }
    function sgp(x){ return Math.abs(x * 1000 - Math.round(x * 1000)) < 1e-6 ? "" : "≈ "; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), nat = src.value === "n"; if (!on) v = {a: +al.value, b: +be.value, m: mid.value ? Math.min(1, v.m + 0.08) : 0}; var mm = on ? v.m > 0.985 : mid.value, I = chaine(v.a, v.b, mm, nat), gr = dk ? "#8fa5c4" : GR, ve = dk ? "#3fb98a" : "#128a66", or = dk ? "#f0924a" : "#e0701c";
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else { var i0 = nat ? "50 %" : "100 %", f = function(x){ return " × cos²(" + D.nz(Math.abs(x), 0) + "°)"; }; Q.head(ctx, W, [["Sur l'écran : "], [sgp(I[3]) + pc(I[3]), I[3] < 0.001 ? RO : VE]], i0 + (mm ? f(v.b) + f(v.a - v.b) : f(v.a))); }
      var cy = G.cy = mob ? 366 : 428, SS = Math.min(W / 3.58, 115), CY = mob ? 246 : 282, Y = G.Y = Q.cadre(SS, W * 0.5, CY, dk, orb, [[-0.5, -1.5, 1.0], [0.5, -1.5, 1.0], [-0.5, 1.5, 0.8], [0.5, 1.5, -0.16], [-0.5, 1.5, -0.16], [0.5, -1.5, 0]], W, 84, cy - 10); G.f = [];
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "b", function(x){ Y.socle(x, -0.5, 0.5, -1.5, 1.5, {sol: dk ? "#dfe6ef" : "#eef2f7", ep: 0.13}); Y.poly(x, [[-0.10, -1.45, 0.002], [0.20, -1.45, 0.002], [0.20, 1.45, 0.002], [-0.10, 1.45, 0.002]], dk ? "#000814" : "#26384d", 0.14); Y.boite(x, -0.09, -1.45, 0, 0.18, 2.9, 0.05, dk ? "#42587a" : ["#c3ccd8", "#9aa7b8", "#8290a4"]); for (var i = 0; i < 29; i++) Y.poly(x, [[0.03, -1.41 + i * 0.1, 0.051], [i % 5 ? 0.06 : 0.085, -1.41 + i * 0.1, 0.051], [i % 5 ? 0.06 : 0.085, -1.40 + i * 0.1, 0.051], [0.03, -1.40 + i * 0.1, 0.051]], dk ? "#c9d5e6" : "#42526a"); });
        /* écran */
        pied(ctx, Y, SE + 0.06, 0.2, dk); Y.boite(ctx, -0.37, -SE - 0.06, 0.20, 0.74, 0.06, 0.69, dk ? ["#8a97aa", "#101a2b", "#22324c"] : ["#c3ccd8", "#1b2738", "#3b4a60"]); var lu = I[3]; if (lu > 0.0005) Y.plan(ctx, [0, -SE + 0.001, Z], [0.36, 0, 0], [0, 0, 0.36], function(x){ var g = Math.min(1, 0.25 + 1.9 * Math.pow(lu, 0.8)), q = x.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, "rgba(255,244,190," + g + ")"); q.addColorStop(0.52, "rgba(255,208,70," + g * 0.92 + ")"); q.addColorStop(0.62, "rgba(255,190,50," + g * 0.30 + ")"); q.addColorStop(1, "rgba(255,180,40,0)"); x.fillStyle = q; x.beginPath(); x.arc(0, 0, 1, 0, 6.2832); x.fill(); });
        /* du plus loin au plus près : chaque intervalle (faisceau, onde), puis le filtre qui le précède */
        faisceau(ctx, Y, S2, SE, I[3]); onde(ctx, Y, S2 + 0.03, SE - 0.03, v.a, I[3]); filtre(ctx, Y, S2, v.a, or, "a", 0);
        if (mm){ faisceau(ctx, Y, SM, S2, I[2]); onde(ctx, Y, SM + 0.03, S2 - 0.05, v.b, I[2]); } else { faisceau(ctx, Y, S1, S2, I[1]); onde(ctx, Y, S1 + 0.03, S2 - 0.05, 0, I[1]); }
        if (v.m > 0) filtre(ctx, Y, SM, v.b, ve, "m", 0.5 * (1 - v.m), D.clamp(v.m * 1.6, 0, 1)); else if (!on || t < 3.2){ var fu = on ? 1 : 0.9; Y.plan(ctx, [0, -SM, Z], [R, 0, 0], [0, 0, -R], function(x){ x.globalAlpha *= fu; x.beginPath(); x.arc(0, 0, 1.02, 0, 6.2832); x.strokeStyle = ve; x.lineWidth = 0.07; x.setLineDash([0.18, 0.14]); x.stroke(); }); var z0 = Y.I(0, -SM, Z); D.disc(ctx, z0[0], z0[1], Y.S * 0.12, dk ? "#1b2c47" : "#ffffff"); D.T(ctx, on ? "?" : "+", z0[0], z0[1] + 1, {s: Y.S * 0.19, w: 900, c: ve}); if (!on){ var cu = Y.I(R, -SM, Z), cw = Y.I(0, -SM, Z + R); G.f.push({k: "+", o: z0, u: [cu[0] - z0[0], cu[1] - z0[1]], w: [cw[0] - z0[0], cw[1] - z0[1]]}); } }
        if (mm){ faisceau(ctx, Y, S1, SM, I[1]); onde(ctx, Y, S1 + 0.03, SM - 0.05, 0, I[1]); }
        filtre(ctx, Y, S1, 0, gr, null, 0); faisceau(ctx, Y, SL, S1, 1); if (nat) [0, 36, 72, 108, 144].forEach(function(a){ onde(ctx, Y, SL + 0.02, S1 - 0.05, a, 0.42, 0.75); }); else onde(ctx, Y, SL + 0.02, S1 - 0.05, 0, 1);
        /* lampe */
        pied(ctx, Y, SL - 0.15, 0.40, dk); Y.boite(ctx, -0.21, -SL, 0.36, 0.42, 0.30, 0.42, dk ? "#42587a" : ["#aab6c6", "#5f6f86", "#77879d"]); for (var g = 0; g < 4; g++) Y.poly(ctx, [[0.211, -SL + 0.05 + g * 0.06, 0.46], [0.211, -SL + 0.075 + g * 0.06, 0.46], [0.211, -SL + 0.075 + g * 0.06, 0.68], [0.211, -SL + 0.05 + g * 0.06, 0.68]], dk ? "#22324c" : "#46546a"); });
      /* étiquettes : angles et résultat */
      var s0 = mob ? 13.5 : 15, lab = [[S1, 0, gr, "0°"], [S2, v.a, or, D.nz(Math.round(v.a), 0) + "°"]]; if (v.m > 0.9) lab.push([SM, v.b, ve, D.nz(Math.round(v.b), 0) + "°"]); lab.forEach(function(l){ var p = Y.I(0, -l[0], Z - R * 1.12), q = Y.I(0.30, -l[0], 0.0); Q.tag(ctx, q[0] + (mob ? 2 : 6), q[1] + (mob ? 14 : 18), [[l[3], dk ? null : l[2] === gr ? "#42526a" : l[2] === ve ? VE : OR, s0]], null, null, W); });
      var pe = Y.I(0.46, -SE, 0), cach = on && t < 3.2; Q.tag(ctx, pe[0], pe[1] + (mob ? 12 : 16), [[cach ? "?" : sgp(I[3]) + pc(I[3]), cach ? null : I[3] < 0.001 ? RO : VE, mob ? 16 : 18]], null, null, W); if (!SFA.studio) orb.conseil(ctx, W - 90, cy - 18, T0);
      /* ---- carte ---- */
      var x0 = 14, w0 = W - 28, ch = H - cy - 14; Q.carte(ctx, x0, cy, w0, ch); var crb = !on || t >= 13.6 && t < 22.4; G.A = null;
      if (crb){ var qm = on || sel === "m" && mm, xm = qm ? 90 : 180, top = on ? 0.15 : nat ? 0.5 : 1, fx = function(x){ return chaine(qm ? v.a : x, qm ? x : v.b, mm, nat)[3]; }; if (!on){ var mxv = 0; for (var z = 0; z <= xm; z += 1) mxv = Math.max(mxv, fx(z)); top = mxv > 0.5 ? 1 : mxv > 0.25 ? 0.5 : mxv > 0.14 ? 0.25 : 0.15; }
        D.T(ctx, mob ? "lumière sur l'écran (%)" : "lumière sur l'écran (%), selon l'angle du filtre " + (qm ? "du milieu" : "orange"), x0 + 14, cy + 20, {s: 14, w: 800, c: qm ? VE : OR, a: "left"});
        var A = D.plot(ctx, {L: x0 + 42, R: x0 + w0 - 22, T: cy + 44, B: H - 52, x0: 0, x1: xm, y0: -0.11 * top, y1: top, xt: (qm ? [0, 15, 30, 45, 60, 75, 90] : [0, 45, 90, 135, 180]).map(function(z){ return [z, z + "°"]; }), yt: (top === 0.15 ? [0, 0.05, 0.1, 0.15] : top === 0.25 ? [0, 0.1, 0.2] : top === 0.5 ? [0, 0.25, 0.5] : [0, 0.5, 1]).map(function(z){ return [z, D.nz(z * 100, 0)]; })}); G.A = on ? null : A; D.T(ctx, mob ? (qm ? "angle du filtre du milieu" : "angle du filtre orange") : "angle", A.R, A.B + 27, {s: 14, w: 700, c: D.MUT, a: "right"});
        var K = [], lo = 0, hi = xm; if (on){ lo = t < 15.1 ? v.b : 0; hi = t < 15.3 ? 45 : t < 19 ? Math.max(45, v.b) : 90; } for (z = lo; z <= hi + 1e-6; z += (hi - lo) / 90 || 1) K.push([A.X(z), A.Y(fx(z))]); if (K.length > 1) D.line(ctx, K, qm ? VE : OR, 3.4); var xv = qm ? v.b : v.a, px = A.X(xv), py = A.Y(fx(xv)); D.line(ctx, [[A.L, A.Y(0)], [A.R, A.Y(0)]], D.MUT, 1); D.line(ctx, [[px, A.B], [px, py]], qm ? VE : OR, 1.6, [4, 4]); if (!on) D.appel(ctx, px, py, 8, qm ? VE : OR, T0); D.dot(ctx, px, py, qm ? VE : OR, 7.5); if (on && t > 20.3) D.T(ctx, "12,5 %", px + 14, py - 2 + 14, {s: 16, w: 800, c: VE, a: "left", halo: true}); }
      else { var N = [["lampe", 1, "#c98a00"], ["gris", I[1], GR], ["milieu", mm ? I[2] : null, VE], ["orange", I[3], OR]], bw = mob ? 44 : 58, yb = H - 44, hb = ch - 92, pas = (w0 - 40) / 4; D.T(ctx, mob ? "lumière restante, filtre après filtre" : "lumière qui reste après chaque filtre", x0 + 14, cy + 20, {s: 14, w: 800, c: "#10305c", a: "left"}); D.line(ctx, [[x0 + 14, yb], [x0 + w0 - 14, yb]], D.MUT, 1.4);
        N.forEach(function(b, i){ var xb = x0 + 20 + pas * (i + 0.5), e = b[1] === null ? 0 : b[1] * (i === 2 && on ? D.u(t, 8.4, 8.8) : 1); if (b[1] !== null){ D.raw(ctx, function(){ D.rr(ctx, xb - bw / 2, yb - Math.max(1.5, hb * e), bw, Math.max(1.5, hb * e), Math.min(5, hb * e / 2)); ctx.fillStyle = D.nt(ctx, b[2]); ctx.fill(); }); D.T(ctx, i === 3 && cach ? "?" : pc(b[1]), xb, yb - hb * e - 13, {s: 16, w: 800, c: b[2]}); } else D.T(ctx, "pas de filtre", xb, yb - 13, {s: mob ? 12.2 : 13, w: 700, c: D.MUT}); D.T(ctx, b[0], xb, yb + 16, {s: 14, w: 700, c: b[2]}); }); }
      V.end();
      ro.set(0, pc(I[1])); ro.set(1, mm ? sgp(I[2]) + pc(I[2]) : "pas de filtre"); ro.set(2, sgp(I[3]) + pc(I[3]));
      nt(!mm && Math.round(v.a) === 90 ? "Filtres croisés : plus de lumière. Ajoute maintenant le filtre du milieu, à 45°." : I[3] < 0.0005 ? "Extinction : l'axe d'un filtre est perpendiculaire à la vibration qui arrive." : "Chaque filtre garde la part de la vibration parallèle à son axe : l'amplitude est multipliée par cos θ, l'intensité par cos² θ."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c08-polariseurs> */

