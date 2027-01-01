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
/* Chapitre 9 · Atome, noyau et radioactivité */
/* <v8 p6-c09-bohr> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : l'atome, l'échelle des énergies et le spectre ; chaque saut de l'électron allume sa raie */
var M = D.M, H = 600;
SFA.sim({
  id: "p6-c09-bohr", ch: "c09", tag: "Classique",
  titre: "L'atome de Bohr : niveaux d'énergie et photons",
  resume: "E_n = −13,6 eV/n² : un saut d'un niveau à l'autre émet ou absorbe un photon de couleur précise.",
  but: "Clique sur un niveau d'énergie (ou sur une orbite) : l'électron de l'atome d'hydrogène y saute. S'il descend, un photon est émis ; s'il monte, un photon est absorbé. Lis l'énergie du photon, sa longueur d'onde, et regarde la raie dans le spectre.",
  aRetenir: "Dans le modèle de Bohr, l'énergie de l'électron de l'hydrogène est quantifiée : E_n = −13,6 eV / n². Lors d'un saut, le photon échangé a l'énergie |ΔE| = h·f = h·c/λ, donc λ = 1 240 eV·nm / |ΔE|. Retour au niveau n = 2 : raies visibles de la série de Balmer ; au niveau n = 1 : ultraviolet (Lyman) ; au niveau n = 3 : infrarouge (Paschen).",
  piege: "Les niveaux sont discrets : l'atome n'absorbe qu'un photon d'énergie exactement égale à un écart entre deux niveaux (pas n'importe quelle couleur). Le modèle de Bohr est une première approche : l'électron n'est pas vraiment sur une orbite ; il n'explique bien que l'hydrogène (et les ions à un électron). Sur le dessin, le rayon des orbites n'est pas à l'échelle et l'axe des énergies est coupé entre n = 1 et n = 2.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.5, T0 = 0, G = {}, t1 = 0, sur = 0;
    var ni = k.slider("Niveau de départ n", 1, 6, 1, 3, "", stop), nf = k.slider("Niveau d'arrivée n'", 1, 6, 1, 2, "", stop);
    k.button("Faire le saut inverse", function(){ var a = ni.value, b = nf.value; stop(); ni.set(b); nf.set(a); t1 = 0; }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Énergie de départ", "Énergie d'arrivée", "Énergie du photon", "Longueur d'onde", "Domaine"]), nt = D.note(k);
    /* ---- physique ---- */
    function E(n){ return -13.6 / (n * n); } function ecart(a, b){ return Math.abs(E(a) - E(b)); } function lam(a, b){ return 1239.84 / ecart(a, b); }
    function nm(l){ return D.fx(l >= 1000 ? Math.round(l / 10) * 10 : l, 0); } function ev(d, n){ return D.nz(d, n || (d < 1 ? 4 : 3)); }
    function nom(l){ return l < 380 ? "ultraviolet" : l > 750 ? "infrarouge" : l < 430 ? "violet" : l < 480 ? "bleu" : l < 500 ? "bleu-vert" : l < 570 ? "vert" : l < 620 ? "orange" : "rouge"; }
    function serie(a, b){ var m = Math.min(a, b); return m === 1 ? "série de Lyman" : m === 2 ? "série de Balmer" : m === 3 ? "série de Paschen" : ""; }
    /* couleur d'une lumière de longueur d'onde l (nm) */
    function teinte(l){ var r = 0, g = 0, b = 0, f = 1; if (l < 380 || l > 750) return null; if (l < 440){ r = (440 - l) / 60; b = 1; } else if (l < 490){ g = (l - 440) / 50; b = 1; } else if (l < 510){ g = 1; b = (510 - l) / 20; } else if (l < 580){ r = (l - 510) / 70; g = 1; } else if (l < 645){ r = 1; g = (645 - l) / 65; } else r = 1; if (l < 420) f = 0.55 + 0.45 * (l - 380) / 40; if (l > 700) f = 1 - 0.6 * (l - 700) / 50; return "#" + [r, g, b].map(function(v){ return ("0" + Math.round(255 * Math.pow(Math.max(0, v) * f, 0.8)).toString(16)).slice(-2); }).join(""); }
    /* ---- démo : [départ, arrivée, début, instant de fin du saut, arrivée du photon] ---- */
    var EP = [[3, 2, 0, 5, 6.9], [4, 2, 10.6, 12.8, 14.6], [5, 2, 17.4, 18.6, 19.8], [6, 2, 20.3, 21.4, 22.6]];
    function ep(t){ var e = EP[0]; EP.forEach(function(z){ if (t >= z[2]) e = z; }); return e; }
    function drive(t){ var e = ep(t); ni.set(e[0]); nf.set(e[1]); }
    function stop(){ demo.stop(); t1 = 0; }
    var TI = [[0, "D'où viennent ces quatre couleurs ?"],
      [3.2, [["L'électron", "BL"], [" saute de 3 à 2"]]],
      [7, [["Il perd "], ["1,89 eV", "OR"], [" : du rouge"]]],
      [10.6, [["L'électron", "BL"], [" saute de 4 à 2"]]],
      [14.7, [["Il perd "], ["2,55 eV", "OR"], [" : du bleu-vert"]]],
      [17.4, [["L'électron", "BL"], [" saute de 5, puis de 6"]]],
      [22.7, "De quatre sauts de l'électron", ["à chaque écart d'énergie, sa couleur"]]];
    /* ---- gestes : on clique sur un niveau ou une orbite ---- */
    function vise(p){ var n, b = 0, bd = 13, d; if (!G.Y) return 0; if (p.x > G.x0 - 22 && p.x < G.x1 + 48) for (n = 1; n <= 6; n++){ d = Math.abs(p.y - G.Y[n]); if (d < bd){ bd = d; b = n; } } else { var r = Math.hypot(p.x - G.cx, p.y - G.cy); bd = 9; for (n = 1; n <= 6; n++){ d = Math.abs(r - G.r(n)); if (d < bd){ bd = d; b = n; } } } return b; }
    c.pointer(function(type, q){ var n = vise(V.pt(q)); if (type === "move"){ sur = n; c.cv.style.cursor = n ? "pointer" : "default"; } if (type === "down" && n){ var dep = nf.value; stop(); if (n !== dep){ ni.set(dep); nf.set(n); } t1 = 0; } });
    /* ---- dessin ---- */
    /* paquet d'onde qui suit une courbe de A à B, tirée vers le point C */
    function onde(ctx, A, C, B, u, col, l){ var K = [], lg = [0], i, j = 0; for (i = 0; i <= 40; i++){ var v = i / 40, w = 1 - v; K.push([w * w * A[0] + 2 * w * v * C[0] + v * v * B[0], w * w * A[1] + 2 * w * v * C[1] + v * v * B[1]]); if (i) lg.push(lg[i - 1] + Math.hypot(K[i][0] - K[i - 1][0], K[i][1] - K[i - 1][1])); }
      var L = lg[40], per = D.clamp(l / 40, 5, 30), h = 62, P = [], s0 = u * (L + 6) - h; for (i = 0; i <= 90; i++){ var q = i / 90, s = s0 + q * h; if (s < 0 || s > L) continue; while (j < 39 && lg[j + 1] < s) j++; var g = (s - lg[j]) / (lg[j + 1] - lg[j]), ux = (K[j + 1][0] - K[j][0]) / (lg[j + 1] - lg[j]), uy = (K[j + 1][1] - K[j][1]) / (lg[j + 1] - lg[j]), a = 8 * Math.sin(Math.PI * q) * Math.sin(6.2832 * (s / per - T0 * 2.2)); P.push([D.lerp(K[j][0], K[j + 1][0], g) - uy * a, D.lerp(K[j][1], K[j + 1][1], g) + ux * a]); } if (P.length > 2) M.line(ctx, P, col, 2.8); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), e = on ? ep(t) : [ni.value, nf.value], a = e[0], b = e[1], same = a === b, em = a > b, l = same ? 500 : lam(a, b), dE = same ? 0 : ecart(a, b), cv = teinte(l), cp = cv ? "=" + (dk ? D.shade(cv, 0.12) : cv) : "GR", z, n;
      M.page(ctx, W, H);
      /* avancement : s = saut (0 à 1), ph = photon, vu = raie visible */
      var s, ph, vu, ang, per = 4; if (on){ s = D.ease(D.u(t, e[3] - 0.55, e[3])); ph = D.u(t, e[3] - 0.15, e[4]); vu = D.u(t, e[4], e[4] + 0.25); ang = Math.PI / 2 - (t - e[3]) * 6.2832 / per; } else { z = t1 % 7; if (em){ s = D.ease(D.u(z, 1.2, 1.75)); ph = D.u(z, 1.6, 3.3); vu = t1 >= 7 ? 1 : D.u(z, 3.3, 3.5); ang = Math.PI / 2 - (z - 1.75) * 6.2832 / per; } else { s = D.ease(D.u(z, 2.6, 3.15)); ph = D.u(z, 0.8, 2.6); vu = t1 >= 7 ? 1 : D.u(z, 2.6, 3); ang = Math.PI / 2 - (z - 2.6) * 6.2832 / per; } if (same){ s = 0; ph = 0; vu = 1; } }
      var su = vu > 0.5, fin = on && t >= 22.7, ini = on && t < 3.2;
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (same) M.head(ctx, W, "Même niveau : aucun photon", ["choisis un autre niveau d'arrivée"]); else M.head(ctx, W, [[em ? "Émission" : "Absorption"], [" : "], [su ? "λ ≈ " + nm(l) + " nm" : "λ = ?", "VE"]], [(em ? "l'électron descend de " : "l'électron monte de ") + a + " à " + b + " : " + (su ? (cv ? "lumière " + (nom(l) === "violet" ? "violette" : nom(l) === "bleu" ? "bleue" : nom(l)) : nom(l)) : "quel photon ?"), "de " + a + " à " + b + " : " + (su ? nom(l) : "quel photon ?")]);
      /* ---- formule ---- */
      var f0 = [["*λ*", "VE"], " = ", {f: ["*h* *c*", ["Δ*E*", "OR"]]}], eq = same || ini || fin ? f0 : su ? [["*λ*", "VE"], " = ", {f: ["1 240 eV·nm", [ev(dE) + " eV", "OR"]]}, " ≈ ", [nm(l) + " nm", "VE"]] : f0.concat([" = ", s > 0.98 || !em ? {f: ["1 240 eV·nm", [ev(dE) + " eV", "OR"]]} : "?"]); M.eq(ctx, eq, W / 2, 112, {s: mob ? 29 : 34, mx: W - 36});
      /* ---- atome ---- */
      var R = mob ? Math.min(82, W * 0.24) : Math.min(124, W * 0.232), cx = mob ? 16 + R : 26 + R + (W - 538) * 0.2, cy = 290, rad = function(n){ return R * (0.10 + 0.15 * n); }; G.cx = cx; G.cy = cy; G.r = rad;
      for (n = 1; n <= 6; n++){ var act = n === a || n === b || fin && n > 1; M.cercle(ctx, cx, cy, rad(n), act ? "BL" : sur === n ? "GR" : "CL", act ? 2.2 : sur === n ? 2 : 1.3); }
      var LB = []; [1, 2, 3, 4, 5, 6].forEach(function(n){ var act = n === a || n === b || fin && n > 1; if (mob && !act) return; var q = -0.86, r = rad(n) + (mob ? 7.5 : 8.5); LB.push([n, cx + r * Math.cos(q), cy + r * Math.sin(q), act]); });
      M.cercle(ctx, cx, cy, mob ? 7 : 9, "EN", 1, "EN"); M.T(ctx, "+", cx, cy - 1, {s: mob ? 13 : 16, c: "FD", a: "center", st: "b"});
      /* entrée en scène d'un nouveau saut : l'électron s'efface puis réapparaît plus haut */
      var ap = on && e[2] > 0 ? D.u(t, e[2] + 0.15, e[2] + 0.5) : on ? 1 : D.u(t1 < 7 ? 1 : z, 0, 0.35), rc = D.lerp(rad(a), rad(b), same ? 0 : s), ex = cx + rc * Math.cos(ang), ey = cy + rc * Math.sin(ang);
      /* numéros des orbites : effacés quand l'électron passe dessus */
      LB.forEach(function(q){ var v = D.clamp((Math.hypot(q[1] - ex, q[2] - ey) - 14) / 8, 0, 1); if (v <= 0) return; ctx.save(); ctx.globalAlpha *= v; M.T(ctx, "" + q[0], q[1], q[2], {s: mob ? 13 : 13.5, c: q[3] ? "BL" : "GR", a: "center", st: q[3] ? "b" : ""}); ctx.restore(); });
      ctx.save(); ctx.globalAlpha *= ap;
      for (n = 1; n < 12; n++){ ctx.save(); ctx.globalAlpha *= 0.30 * (1 - n / 12); M.line(ctx, [[cx + rc * Math.cos(ang + n * 0.055), cy + rc * Math.sin(ang + n * 0.055)], [cx + rc * Math.cos(ang + n * 0.055 + 0.055), cy + rc * Math.sin(ang + n * 0.055 + 0.055)]], "BL", 5 - n * 0.3); ctx.restore(); }
      M.pt(ctx, ex, ey, "BL", mob ? 6.5 : 8); ctx.restore();
      /* ---- échelle des énergies, coupée entre n = 1 et n = 2 ---- */
      var nx = mob ? W * 0.56 : W * 0.60, x0 = G.x0 = nx + 13, x1 = G.x1 = W - 20 - 47, ye = 178, Y = G.Y = [0]; for (n = 1; n <= 6; n++) Y.push(n === 1 ? 410 : ye - E(n) * 55);
      M.T(ctx, "*n*", nx, ye - 21, {s: 16, a: "center"}); M.T(ctx, "*E* (eV)", W - 18, ye - 21, {s: 15, a: "right"});
      M.line(ctx, [[x0, ye], [x1, ye]], "GR", 1.2, [4, 4]); M.T(ctx, "0", x1 + 8, ye - 3, {s: 13.5, c: "GR"});
      var yl = Y.slice(); yl[6] = Y[6] - 3; yl[5] = Y[5] - 0; yl[4] = Y[4] + 2;
      for (n = 1; n <= 6; n++){ act = n === a || n === b || fin && n > 1; M.line(ctx, [[x0, Y[n]], [x1, Y[n]]], act ? "BL" : sur === n ? "GR" : "CL", act ? 2.6 : 1.8); M.T(ctx, "" + n, nx, yl[n], {s: 14, c: act ? "BL" : "GR", a: "center", st: act ? "b" : ""}); M.T(ctx, D.fx(E(n), n === 1 ? 1 : 2), x1 + 8, yl[n], {s: 13.5, c: act ? "BL" : "GR"}); }
      z = (Y[1] + Y[2]) / 2; var xb = x1 + 24; M.line(ctx, [[xb - 7, z - 1], [xb - 2, z - 6], [xb + 3, z + 1], [xb + 8, z - 4]], "GR", 1.3); M.line(ctx, [[xb - 7, z + 5], [xb - 2, z], [xb + 3, z + 7], [xb + 8, z + 2]], "GR", 1.3);
      if (fin) EP.forEach(function(q, i){ var x = D.lerp(x0 + 8, x1 - 8, i / 3), tt = teinte(lam(q[0], 2)); M.fl(ctx, x, Y[q[0]], x, Y[2] - 1, "=" + (dk ? D.shade(tt, 0.12) : tt), 2.8); });
      else if (!same){ var xa = x0 + 14, yy = D.lerp(Y[a], Y[b], s); if (s > 0.02) M.fl(ctx, xa, Y[a], xa, yy, "OR", 2.6); ctx.save(); ctx.globalAlpha *= ap; M.pt(ctx, xa, yy, "BL", 5.5); ctx.restore();
        /* écart écrit dans le plus grand intervalle libre */
        var lo = Math.min(a, b), hi = Math.max(a, b), g = 0, yg = 0; for (n = lo; n < hi; n++) if (Y[n] - Y[n + 1] > g){ g = Y[n] - Y[n + 1]; yg = (Y[n] + Y[n + 1]) / 2; } if (g > 21 && s > 0.98) M.T(ctx, D.nz(dE, 2) + " eV", xa + 12, yg, {s: mob ? 15 : 17, c: "OR", mx: x1 - xa - 12}); }
      if (!on && !SFA.studio && !(ph > 0 && ph < 1)) M.T(ctx, "clique sur un niveau", (x0 + x1) / 2, 430, {s: 13.5, st: "i", c: "GR", a: "center"});
      /* ---- spectre ---- */
      var sx = 20, sw = W - 40, zw = mob ? 42 : 56, ys = 454, hs = 60, vx = function(l){ return sx + zw + (l - 380) / (750 - 380) * (sw - 2 * zw); }, xr = function(l){ return l < 380 ? sx + 7 + (l - 90) / 35 * (zw - 14) : l > 750 ? sx + sw - zw + 7 + Math.log(l / 1000) / Math.log(7.6) * (zw - 14) : vx(l); };
      var raie = function(l, al){ var x = xr(l), tt = teinte(l) || "#dfe5ee"; ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = D.lin(ctx, x - 9, 0, x + 9, 0, [[0, D.rgba(tt, 0)], [0.5, D.rgba(tt, 0.55)], [1, D.rgba(tt, 0)]]); ctx.fillRect(x - 9, ys, 18, hs); ctx.fillStyle = D.shade(tt, 0.18); ctx.fillRect(x - 1.7, ys, 3.4, hs); ctx.restore(); };
      var abs = !on && !em && !same; D.raw(ctx, function(){ ctx.fillStyle = dk ? "#05090f" : "#10161f"; ctx.fillRect(sx, ys, sw, hs); ctx.fillStyle = "#39424f"; ctx.fillRect(sx, ys, zw, hs); ctx.fillRect(sx + sw - zw, ys, zw, hs); if (abs){ var st = []; for (var j = 0; j <= 24; j++) st.push([j / 24, teinte(380 + 370 * j / 24)]); ctx.fillStyle = D.lin(ctx, vx(380), 0, vx(750), 0, st); ctx.fillRect(sx + zw, ys, sw - 2 * zw, hs); }
        if (on) EP.forEach(function(q){ var o = ini ? 1 : Math.max(0.16 + 0.84 * (1 - D.u(t, 3.2, 3.7)), t >= q[4] ? D.u(t, q[4], q[4] + 0.25) : 0); raie(lam(q[0], 2), o); });
        else if (!same){ if (abs){ var xx = xr(l); ctx.globalAlpha = vu; ctx.fillStyle = cv ? "#0a0d12" : "#05070a"; ctx.fillRect(xx - 2, ys, 4, hs); ctx.globalAlpha = 1; } else { [3, 4, 5, 6].forEach(function(q){ raie(lam(q, 2), q === a && b === 2 ? 0 : 0.16); }); raie(l, vu); } } });
      M.T(ctx, "UV", sx + zw / 2, ys + hs + 14, {s: 13.5, c: "GR", a: "center"}); M.T(ctx, mob ? "IR" : "infrarouge", sx + sw - zw / 2, ys + hs + 14, {s: 13.5, c: "GR", a: "center"});
      [400, 500, 600, 700].forEach(function(q){ M.line(ctx, [[vx(q), ys + hs], [vx(q), ys + hs + 5]], "EN", 1.2); if (!mob || q !== 700) M.T(ctx, q + (q === 400 || mob && q === 600 ? "" : ""), vx(q), ys + hs + 15, {s: 13.5, c: "GR", a: "center"}); }); M.T(ctx, "*λ* (nm)", vx(mob ? 690 : 650), ys + hs + 15, {s: 14, c: "VE", a: "center"});
      /* ---- photon : il part de l'électron et rejoint sa raie ; à l'absorption il arrive sur l'électron ---- */
      if (!same && ph > 0 && ph < 1){ var bas = [cx, cy + rad(b) + 9], X = xr(l); if (em) onde(ctx, bas, [cx + (X - cx) * 0.12, ys - 20], [X, ys - 2], ph, cp, l); else onde(ctx, [-24, cy + R + 26], [cx * 0.5, cy + R * 0.8 + 10], [cx - 3, cy + rad(a) + 8], ph, cp, l); }
      M.leg(ctx, W, mob ? 562 : 568, [["électron", "BL"], ["Δ*E* : énergie échangée", "OR"], ["*λ* : longueur d'onde", "VE"]], mob ? 14.5 : 16); V.end();
      /* ---- cases et note ---- */
      var c0 = on && (ini || !su); ro.set(0, D.fx(E(a), a === 1 ? 1 : 2) + " eV"); ro.set(1, D.fx(E(b), b === 1 ? 1 : 2) + " eV"); ro.set(2, same ? "aucun photon" : c0 || s < 0.98 && em && !on && t1 < 7 ? "?" : D.nz(dE, 2) + " eV"); ro.set(3, same ? "aucune" : !su ? "?" : "≈ " + nm(l) + " nm"); ro.set(4, same ? "aucun" : !su ? "?" : (cv ? "visible (" + nom(l) + ")" : nom(l)) + (serie(a, b) ? ", " + serie(a, b) : ""));
      nt(same ? "Même niveau au départ et à l'arrivée : aucun photon échangé." : on ? "Les quatre raies visibles de l'hydrogène : quatre sauts qui finissent au niveau 2 (série de Balmer)." : em ? "Émission : l'atome perd de l'énergie, le photon l'emporte. Une raie apparaît dans le spectre d'émission" + (cv ? "." : ", mais l'œil ne la voit pas : c'est de l'" + nom(l) + ".") : "Absorption : seul un photon qui a exactement cette énergie est absorbé. Il manque alors dans le spectre" + (cv ? " : une raie noire." : ", dans l'" + nom(l) + ".")); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else t1 += dt; render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c09-bohr> */

/* <v8 p6-c09-decroissance> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré » : un échantillon réel, une loupe sur ses noyaux, et le nombre de noyaux restants qui se trace */
var H = 620;
SFA.sim({
  id: "p6-c09-decroissance", ch: "c09", tag: "Hasard",
  titre: "La décroissance radioactive : hasard et loi exponentielle",
  resume: "Chaque noyau se désintègre au hasard, mais l'ensemble suit N = N₀·2^(−t/T½).",
  but: "La loupe montre quelques noyaux radioactifs de l'échantillon. À chaque instant, chacun a la même probabilité de se désintégrer. Glisse le point le long de la courbe pour avancer ou reculer dans le temps, change l'échantillon, puis compare peu et beaucoup de noyaux à la loi exponentielle.",
  aRetenir: "Un noyau instable se désintègre de façon aléatoire, sans « horloge » ni mémoire. Sur un grand nombre de noyaux, la loi est régulière : N(t) = N₀·2^(−t/T½), où la demi-vie T½ est la durée au bout de laquelle la moitié des noyaux restants s'est désintégrée. Après 2 T½ il en reste 1/4, après 3 T½ 1/8 : la loi n'atteint jamais zéro en un temps fini.",
  piege: "Une demi-vie n'est pas « la moitié du temps pour que tout disparaisse ». Au bout de 2 demi-vies, il reste encore 25 % des noyaux, pas 0 %. Et pour un petit nombre de noyaux, le hasard fait fortement dévier la courbe de la loi : la loi n'est précise que pour de grands nombres.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, x = 0, xp = 0, drag = false, seed = 1655, neuf = 0, flash = {}, spr = {};
    var BL = "#1f66c9", OR = "#e0701c", VE = "#0f7a5c", GR = "#5f6b7a";
    var N0 = k.slider("Nombre de noyaux N₀", 20, 800, 20, 200, "", function(){ stop(); repart(); });
    var iso = k.select("Échantillon", [["h", "Technétium 99m : T½ = 6,0 heures"], ["d", "Iode 131 : T½ = 8,0 jours"], ["a", "Carbone 14 : T½ = 5 730 ans"], ["u", "Uranium 238 : T½ = 4,47 milliards d'années"]], "a", function(){ stop(); repart(); });
    var multi = k.toggle("Refaire l'expérience 4 fois (courbes pâles)", true, stop);
    k.button("Nouvel échantillon", function(){ stop(); seed = 1 + Math.floor(Math.random() * 1e6); repart(); }, true);
    var demo = D.demo(k, function(){ seed = 1655; N0.set(200); iso.set("a"); multi.set(true); x = xp = 0; flash = {}; }), ro = k.readouts(["Temps écoulé", "Noyaux restants", "Fraction restante", "Prévue par la loi"]), nt = D.note(k);
    var ISO = {h: {u: "h", T: 6, n: "flacon de technétium 99m", c: "flacon", b: "technétium 99m"}, d: {u: "jours", T: 8, n: "gélule d'iode 131", c: "gélule", b: "iode 131"}, a: {u: "ans", T: 5730, n: "vieux charbon de bois", c: "vieux charbon", b: "carbone 14"}, u: {u: "milliards d'années", T: 4.47, n: "minerai d'uranium", c: "minerai", b: "uranium 238"}};
    function stop(){ if (demo.on){ demo.stop(); } } function repart(){ x = xp = 0; flash = {}; neuf = 0; }
    /* ---- hasard : chaque noyau tire sa durée de vie (en demi-vies), loi exponentielle ---- */
    function rng(s){ return function(){ s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    var MV = {}; function vies(s, n){ var q = s + "/" + n; if (!MV[q]){ if (Object.keys(MV).length > 24) MV = {}; var r = rng(s), L = []; for (var i = 0; i < n; i++) L.push(-Math.log(1 - r()) / Math.LN2); MV[q] = {v: L, o: L.slice().sort(function(a, b){ return a - b; })}; } return MV[q]; }
    function reste(o, t){ var a = 0, b = o.length; while (a < b){ var m = (a + b) >> 1; if (o[m] > t) b = m; else a = m + 1; } return o.length - a; }
    function loi(t){ return Math.pow(2, -t); }
    /* ---- démo ---- */
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    function drive(t){ x = va(t, [[0, 0], [3.2, 0.5], [6, 1], [9, 1], [11.4, 2], [14.8, 2], [20.4, 6]]); }
    var TI = [[0, "Radioactif jusqu'à quand ?"],
      [3.2, ["On laisse passer 5 730 ans", "5 730 ans passent"]],
      [6, [["Il en reste la moitié", BL]]],
      [9, ["On attend encore 5 730 ans", "Encore 5 730 ans"]],
      [11.4, [["Pas zéro : "], ["un quart", BL]]],
      [14.8, "On attend, encore et encore"],
      [20.4, [["Après 34 380 ans, "], ["il en reste 3", BL]], ["la moitié part tous les 5 730 ans", "la moitié part tous les 5 730 ans"]]];
    /* ---- geste : le point sur la courbe règle le temps ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 14 && p.x < A.R + 16 && p.y > A.T - 14 && p.y < A.B + 24; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; } if (type === "down" && h){ stop(); drag = true; } if (drag && (type === "down" || type === "drag")){ x = D.clamp(A.ix(p.x), 0, 6); neuf = 99; render(); } if (type === "up") drag = false; });
    /* ---- dessins ---- */
    /* un noyau : grappe de nucléons, gardée en mémoire */
    function grappe(r, etat, dk, f){ var q = [r.toFixed(1), etat, dk, f].join(); if (spr[q]) return spr[q]; if (Object.keys(spr).length > 40) spr = {}; var w = Math.ceil(r * 2 + 4), cv = document.createElement("canvas"); cv.width = cv.height = Math.max(2, Math.ceil(w * f)); var z = cv.getContext("2d"), C = etat === 0 ? ["#2f74d6", "#1b4f9e"] : etat === 1 ? ["#ff9a3d", "#e0601a"] : dk ? ["#4a5a74", "#3a4860"] : ["#d3dae4", "#bcc6d3"], R = r * 0.47, i; z.scale(f, f); z.translate(w / 2, w / 2);
      function bo(a, b, col){ z.beginPath(); z.arc(a, b, R, 0, 6.2832); z.fillStyle = D.rad(z, a - R * 0.35, b - R * 0.4, R * 0.1, R * 1.25, [[0, D.shade(col, etat === 2 ? 0.25 : 0.5)], [0.55, col], [1, D.shade(col, -0.25)]]); z.fill(); }
      for (i = 0; i < 6; i++) bo(Math.cos(i * 1.0472 + 0.3) * r * 0.55, Math.sin(i * 1.0472 + 0.3) * r * 0.55, C[i % 2]); bo(0, 0, C[0]); return (spr[q] = {cv: cv, w: w}); }
    /* places des noyaux dans la loupe : réseau serré, du centre vers le bord */
    var PL = {}; function places(n, R){ var q = n + "/" + R.toFixed(1); if (PL.q === q) return PL; var d = R * Math.sqrt(3.6276 / n), L = [], i, j, m = Math.ceil(R / d) + 3; for (;;){ L = []; for (i = -m; i <= m; i++) for (j = -m; j <= m; j++){ var a = (i + (j & 1) / 2 + 0.25) * d, b = j * d * 0.866; if (Math.hypot(a, b) < R - d * 0.48) L.push([a, b]); } if (L.length >= n) break; d *= 0.985; } L.sort(function(a, b){ return Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1]); }); return (PL = {q: q, d: d, L: L.slice(0, n)}); }
    /* échantillon posé dans une coupelle */
    function coupelle(ctx, X, Y, w, dk){ ctx.fillStyle = D.rad(ctx, X, Y + w * 0.2, 2, w * 0.66, [[0, "rgba(15,27,45,.26)"], [1, "rgba(15,27,45,0)"]]); ctx.save(); ctx.translate(0, (Y + w * 0.2) * 0.72); ctx.scale(1, 0.28); ctx.beginPath(); ctx.arc(X, Y + w * 0.2, w * 0.66, 0, 6.2832); ctx.restore(); ctx.fill();
      var e = w * 0.5, f = w * 0.15, h = w * 0.085; ctx.beginPath(); ctx.ellipse(X, Y + h, e * 0.94, f, 0, 0, Math.PI); ctx.lineTo(X - e, Y); ctx.ellipse(X, Y, e, f, 0, Math.PI, 0, true); ctx.closePath(); ctx.fillStyle = dk ? "rgba(150,185,230,.28)" : "rgba(160,190,220,.42)"; ctx.fill(); ctx.beginPath(); ctx.ellipse(X, Y, e, f, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(190,215,245,.20)" : "rgba(255,255,255,.75)"; ctx.fill(); ctx.strokeStyle = dk ? "#8fa5c4" : "#8ba0b8"; ctx.lineWidth = 1.6; ctx.stroke(); }
    function echantillon(ctx, X, Y, w, t, dk){ coupelle(ctx, X, Y, w, dk); var i;
      if (t === "a"){ var B = [[-0.16, -0.05, 0.34, -0.25], [0.15, -0.02, 0.33, 0.2], [0.0, -0.15, 0.40, -0.06]]; B.forEach(function(b){ ctx.save(); ctx.translate(X + b[0] * w, Y + b[1] * w); ctx.rotate(b[3]); var L = b[2] * w, r = w * 0.085; ctx.beginPath(); ctx.moveTo(-L / 2, -r); ctx.lineTo(-L * 0.2, -r * 1.12); ctx.lineTo(L * 0.12, -r * 0.92); ctx.lineTo(L / 2, -r); ctx.ellipse(L / 2, 0, r * 0.55, r, 0, -1.5708, 1.5708); ctx.lineTo(L * 0.05, r * 1.1); ctx.lineTo(-L / 2, r); ctx.ellipse(-L / 2, 0, r * 0.55, r, 0, 1.5708, 4.7124); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, -r, 0, r, [[0, dk ? "#7d8796" : "#6a6f78"], [0.35, "#3c4048"], [1, "#16181d"]]); ctx.fill(); ctx.strokeStyle = "rgba(190,200,215,.28)"; ctx.lineWidth = 1; for (i = -1; i <= 2; i++){ ctx.beginPath(); ctx.moveTo(-L * 0.42, -r * 0.55 + i * r * 0.36); ctx.lineTo(L * 0.1 + i * 3, -r * 0.5 + i * r * 0.36); ctx.stroke(); } ctx.beginPath(); ctx.ellipse(L / 2, 0, r * 0.5, r * 0.92, 0, 0, 6.2832); ctx.fillStyle = "#4a4f59"; ctx.fill(); ctx.strokeStyle = "rgba(200,210,225,.5)"; for (i = 1; i < 4; i++){ ctx.beginPath(); ctx.ellipse(L / 2, 0, r * 0.13 * i, r * 0.24 * i, 0, 0, 6.2832); ctx.stroke(); } ctx.restore(); }); }
      else if (t === "u"){ ctx.save(); ctx.translate(X, Y - w * 0.07); [[[-0.33, 0.07], [-0.27, -0.13], [-0.08, -0.24], [0.13, -0.21], [0.29, -0.06], [0.33, 0.09], [0.1, 0.16], [-0.18, 0.15]]].forEach(function(P){ function tr(L, col){ ctx.beginPath(); L.forEach(function(p, j){ ctx[j ? "lineTo" : "moveTo"](p[0] * w, p[1] * w); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); } tr(P, "#59606b"); tr([[-0.27, -0.13], [-0.08, -0.24], [0.13, -0.21], [0.02, -0.06], [-0.15, -0.03]], "#8b93a0"); tr([[0.13, -0.21], [0.29, -0.06], [0.33, 0.09], [0.12, 0.05], [0.02, -0.06]], "#6c7480"); tr([[-0.33, 0.07], [-0.27, -0.13], [-0.15, -0.03], [-0.13, 0.12]], "#737b87"); }); for (i = 0; i < 26; i++){ var a = Math.sin(i * 12.99) * 43758.5, b = Math.sin(i * 78.2) * 12543.7, u = (a - Math.floor(a) - 0.5) * 0.50, v = (b - Math.floor(b) - 0.5) * 0.26 - 0.02; ctx.beginPath(); ctx.ellipse(u * w, v * w, w * (0.012 + 0.012 * (i % 3)), w * (0.007 + 0.005 * (i % 2)), i * 1.3, 0, 6.2832); ctx.fillStyle = i % 3 ? "#e6c64a" : "#b9962a"; ctx.fill(); } ctx.restore(); }
      else if (t === "d"){ ctx.save(); ctx.translate(X, Y - w * 0.05); ctx.rotate(-0.18); var l = w * 0.56, r = w * 0.115; D.rr(ctx, -l / 2, -r, l, 2 * r, r); ctx.save(); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, -r, 0, r, [[0, "#fff1d8"], [0.4, "#f0b95e"], [1, "#b9771d"]]); ctx.fillRect(-l / 2, -r, l / 2, 2 * r); ctx.fillStyle = D.lin(ctx, 0, -r, 0, r, [[0, "#ffffff"], [0.45, "#e6ebf2"], [1, "#a9b4c3"]]); ctx.fillRect(0, -r, l / 2, 2 * r); ctx.fillStyle = "rgba(15,27,45,.20)"; ctx.fillRect(-1, -r, 2.4, 2 * r); ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(-l * 0.4, -r * 0.62, l * 0.8, r * 0.22); ctx.restore(); ctx.restore(); }
      else { var bw = w * 0.34, bh = w * 0.52, yb = Y + w * 0.05, y0 = yb - bh; D.rr(ctx, X - bw / 2, y0, bw, bh, w * 0.05); ctx.fillStyle = dk ? "rgba(190,215,245,.22)" : "rgba(255,255,255,.85)"; ctx.fill(); ctx.save(); D.rr(ctx, X - bw / 2, y0, bw, bh, w * 0.05); ctx.clip(); ctx.fillStyle = D.lin(ctx, X - bw / 2, 0, X + bw / 2, 0, [[0, "#7fb4e8"], [0.35, "#cfe5fa"], [1, "#6ea3da"]]); ctx.fillRect(X - bw / 2, y0 + bh * 0.42, bw, bh); ctx.restore(); D.rr(ctx, X - bw / 2, y0, bw, bh, w * 0.05); ctx.strokeStyle = dk ? "#b9cdea" : "#7f93ab"; ctx.lineWidth = 1.6; ctx.stroke(); D.rr(ctx, X - bw * 0.36, y0 - w * 0.10, bw * 0.72, w * 0.11, 3); ctx.fillStyle = D.lin(ctx, X - bw * 0.36, 0, X + bw * 0.36, 0, [[0, "#8a97a8"], [0.35, "#eef2f6"], [1, "#77859a"]]); ctx.fill(); ctx.fillStyle = "#f4c542"; ctx.fillRect(X - bw / 2, y0 + bh * 0.52, bw, bh * 0.26); D.disc(ctx, X, y0 + bh * 0.65, bh * 0.09, "#13233a"); D.disc(ctx, X, y0 + bh * 0.65, bh * 0.035, "#f4c542"); } }
    function duree(t, q){ var v = t * q.T; return q.T === 5730 ? D.fx(Math.round(v), 0) + " ans" : q.T === 4.47 ? D.nz(v, 1) + " milliards d'années" : D.nz(v, 1) + " " + q.u; }
    function tete(ctx, W, big, small, al){ if (small) return D.head(ctx, W, big, small, null, al); var s = W < 420 ? 23 : 27, B = typeof big === "string" ? [[big]] : big; D.card(ctx, 10, 10, W - 20, 72); while (s > 15 && D.segW(ctx, B, s) > W - 48) s -= 0.5; ctx.save(); ctx.globalAlpha *= al; D.seg(ctx, B, 24, 47, s, "left"); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), n = +N0.value, q = ISO[iso.value], vv = vies(seed, n), N = reste(vv.o, x), i;
      var gt = h[1]; if (Array.isArray(gt) && typeof gt[0] === "string") gt = D.pick(ctx, gt, mob ? 23 : 27, 800, W - 48);
      if (on) tete(ctx, W, gt, h[2], D.u(t, h[0], h[0] + 0.3)); else tete(ctx, W, [["Il reste "], [D.fx(N, 0) + (N > 1 ? " noyaux" : " noyau"), BL], [" sur " + n]], ["après " + duree(x, q) + ", la loi en prévoit " + D.nz(n * loi(x), 1), "la loi en prévoit " + D.nz(n * loi(x), 1)], 1);
      /* ---- échantillon et loupe ---- */
      var R = mob ? 101 : 122, LX = W - R - (mob ? 14 : 24) - (W > 538 ? (W - 538) * 0.3 : 0), LY = mob ? 205 : 220, w = mob ? 96 : 172, EX = mob ? 60 : 100 + (W > 538 ? (W - 538) * 0.3 : 0), EY = LY + (mob ? 18 : 22), a0 = Math.atan2(LY - (EY - w * 0.06), LX - EX), dL = Math.hypot(LX - EX, LY - EY), be = Math.acos(D.clamp(R / dL, -1, 1)), T1 = [LX - R * Math.cos(a0 - be) * 1, LY - R * Math.sin(a0 - be)], T2 = [LX - R * Math.cos(a0 + be), LY - R * Math.sin(a0 + be)], p0 = [EX + w * 0.05, EY - w * 0.08];
      D.raw(ctx, function(){ echantillon(ctx, EX, EY, w, iso.value, dk);
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(T1[0], T1[1]); ctx.lineTo(T2[0], T2[1]); ctx.closePath(); ctx.fillStyle = dk ? "rgba(125,178,255,.10)" : "rgba(31,102,201,.08)"; ctx.fill(); D.line(ctx, [T1, p0, T2], dk ? "rgba(160,195,240,.55)" : "rgba(60,95,140,.45)", 1.2); D.disc(ctx, p0[0], p0[1], 3, dk ? "#cfe0f6" : "#2c5d96");
        ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(15,27,45,.22)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 5; D.disc(ctx, LX, LY, R, dk ? "#16243a" : "#ffffff"); ctx.restore(); ctx.beginPath(); ctx.arc(LX, LY, R, 0, 6.2832); ctx.lineWidth = 4; ctx.strokeStyle = D.lin(ctx, LX - R, LY - R, LX + R, LY + R, [[0, dk ? "#9db3d3" : "#e4eaf1"], [1, dk ? "#5b7196" : "#9dabbd"]]); ctx.stroke();
        var P = places(n, R - 4), r = Math.min(15, P.d * 0.46), f = ctx.getTransform().a, s0 = grappe(r, 0, dk, f), s1 = grappe(r, 1, dk, f), s2 = grappe(r * 0.86, 2, dk, f); for (i = 0; i < n; i++){ var p = P.L[i], viv = vv.v[i] > x, fl = flash[i], z = viv ? s0 : fl > 0.55 ? s1 : s2; ctx.drawImage(z.cv, LX + p[0] - z.w / 2, LY + p[1] - z.w / 2, z.w, z.w); }
        ctx.save(); ctx.beginPath(); ctx.arc(LX, LY, R - 3, 0, 6.2832); ctx.clip();
        /* ce qui s'échappe : une particule part de chaque noyau qui se désintègre */
        for (i in flash){ var e = flash[i]; if (e <= 0 || !P.L[i]) continue; var u = 1 - e, g = (i * 2.399963) % 6.2832, a = P.L[i], d0 = r + u * 70, d1 = r + Math.max(0, u - 0.18) * 70, cg = Math.cos(g), sg = Math.sin(g), A = [LX + a[0] + cg * d1, LY + a[1] + sg * d1], B = [LX + a[0] + cg * d0, LY + a[1] + sg * d0]; ctx.globalAlpha = Math.min(1, e * 1.6); D.line(ctx, [A, B], "#ff8a2b", 2.2); D.disc(ctx, B[0], B[1], 2.8, "#e0601a"); ctx.globalAlpha = 1; } ctx.restore(); });
      D.T(ctx, mob ? q.c : q.n, mob ? Math.max(EX, D.tw(ctx, q.c, 14, 700) / 2 + 10) : EX, EY + (mob ? 42 : 66), {s: 14, w: 700, c: D.INK}); var sb = mob ? 14.5 : 19; D.T(ctx, q.b, Math.max(EX, D.tw(ctx, q.b, sb, 800) / 2 + 10), EY - w * (iso.value === "h" ? 0.72 : 0.47), {s: sb, w: 800, c: BL});
      /* légende de la loupe */
      var ly = mob ? 326 : 360, L = [[0, "intact"], [1, "se désintègre"], [2, "désintégré"]], ws = L.map(function(l){ return D.tw(ctx, l[1], 14, 700) + 20; }), tot = ws[0] + ws[1] + ws[2] + 2 * (mob ? 14 : 24), xl = (W - tot) / 2; L.forEach(function(l, j){ D.raw(ctx, function(){ var z = grappe(6.5, l[0], dk, ctx.getTransform().a); ctx.drawImage(z.cv, xl - 1, ly - z.w / 2, z.w, z.w); }); D.T(ctx, l[1], xl + 20, ly + 0.5, {s: 14, w: 700, c: l[0] === 0 ? BL : l[0] === 1 ? "#a85a00" : GR, a: "left"}); xl += ws[j] + (mob ? 14 : 24); });
      /* ---- courbe ---- */
      var y0 = mob ? 346 : 382; D.card(ctx, 10, y0, W - 20, H - y0 - 12); var A = G.A = D.plot(ctx, {L: 56, R: W - 32, T: y0 + 40, B: H - 58, x0: 0, x1: 6, y0: 0, y1: n, xt: [0, 1, 2, 3, 4, 5, 6].map(function(z){ return [z, "" + z]; }), yt: [0, 0.25, 0.5, 0.75, 1].map(function(z){ return [z * n, D.fx(z * n, 0)]; })});
      D.T(ctx, "noyaux restants", 24, y0 + 18, {s: 14, w: 800, c: BL, a: "left"}); D.T(ctx, mob ? "demi-vies écoulées" : "demi-vies écoulées (1 demi-vie = " + duree(1, q) + ")", A.R, A.B + 30, {s: 14, w: 700, c: GR, a: "right"}); if (mob) D.T(ctx, "- - loi", W - 24, y0 + 18, {s: 14, w: 800, c: VE, a: "right"}); else D.seg(ctx, [["- -  N = N₀·2", VE], ["^{−t/T½}", VE]], W - 24, y0 + 21, 17, "right", 800);
      function esc(o, lim){ var P = [[A.X(0), A.Y(n)]], m = n; for (var j = 0; j < o.length && o[j] <= lim; j++){ var X = A.X(o[j]); P.push([X, A.Y(m)]); m--; P.push([X, A.Y(m)]); } P.push([A.X(lim), A.Y(m)]); return P; }
      if (multi.value) [1, 2, 3, 4].forEach(function(j){ D.line(ctx, esc(vies(seed * 7 + j * 101, n).o, x), D.dk(ctx) ? "rgba(125,178,255,.30)" : "rgba(31,102,201,.26)", 1.5); });
      var K = [], fl = on && t < 20.4 ? x : 6; for (i = 0; i <= fl * 20 + 1e-6; i++) K.push([A.X(i / 20), A.Y(n * loi(i / 20))]); D.line(ctx, K, VE, 2.2, [7, 5]); D.line(ctx, esc(vv.o, x), BL, 3);
      [[1, "moitié"], [2, "quart"], [3, "huitième"]].forEach(function(m, j){ if (x < m[0] - 1e-6) return; var X = A.X(m[0]), Y = A.Y(n * loi(m[0])); D.line(ctx, [[X, A.B], [X, Y]], VE, 1.3, [3, 4]); D.dot(ctx, X, Y, VE, 4); D.T(ctx, m[1], X + 9, Y - 13, {s: 14, w: 800, c: VE, a: "left"}); });
      var px = A.X(x), py = A.Y(N); if (!on && !drag && !SFA.studio) D.appel(ctx, px, py, 8, BL, T0); D.dot(ctx, px, py, BL, 7.5); if (!on && !SFA.studio && x >= 3.4 || x < 0.02 && !on) D.T(ctx, "glisse le point", A.R, A.T + 14, {s: 14, w: 700, c: GR, a: "right"});
      V.end();
      ro.set(0, D.nz(x, 2) + " T½ = " + duree(x, q)); ro.set(1, N + " sur " + n); ro.set(2, D.nz(N / n * 100, 1) + " %"); ro.set(3, D.nz(n * loi(x), 1) + " noyaux (" + D.nz(loi(x) * 100, 1) + " %)");
      nt(n <= 60 ? "Peu de noyaux : le hasard se voit, la courbe s'écarte de la loi. Refais l'essai avec 800 noyaux." : on ? "Impossible de dire quel noyau partira le prochain. Mais sur 200 noyaux, la moitié part à chaque demi-vie, à quelques noyaux près." : "Chaque essai est différent, mais toutes les courbes restent près de la loi N = N₀·2^(−t/T½)".replace("2^(−t/T½)", "2<sup>−t/T½</sup>") + "."); }
    function avance(dt){ for (var i in flash){ flash[i] -= dt * 1.5; if (flash[i] <= 0) delete flash[i]; } if (x > xp + 1e-9 && x - xp < 0.6){ var v = vies(seed, +N0.value).v; for (i = 0; i < v.length; i++) if (v[i] > xp && v[i] <= x) flash[i] = 1; } else if (x < xp - 1e-9) flash = {}; xp = x; }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; x = xp = 0; flash = {}; } drive(demo.t); } else if (!drag && neuf < 99 && x < 6) x = Math.min(6, x + dt / 3.5); avance(dt); render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c09-decroissance> */

SFA.sim({
  id: "p6-c09-carbone14", ch: "c09", tag: "Datation",
  titre: "Datation au carbone 14 : comment on date un fossile",
  resume: "Âge = T½ · log₂(N₀/N) : de la fraction de carbone 14 restante à l'âge d'un os, d'un bois, d'un tissu.",
  but: "Choisis un objet célèbre ou règle l'âge (ou la fraction de ¹⁴C restante). Le temps défile depuis la mort de l'organisme : ses atomes de ¹⁴C se désintègrent un à un (ils deviennent de l'azote 14), le compteur descend et le point parcourt la courbe. Glisse sur la courbe pour remonter ou avancer le temps. Les demi-vies de 5 730 ans sont repérées.",
  aRetenir: "Les êtres vivants échangent du carbone avec l'atmosphère : leur teneur en ¹⁴C est constante. À leur mort, elle décroît avec la demi-vie de 5 730 ans. En mesurant la fraction restante f = N/N₀, on déduit l'âge : t = T½·log₂(1/f) = 5 730 × ln(1/f)/ln 2. La méthode s'applique à des matières organiques de moins de 50 000 ans environ.",
  piege: "La méthode ne date que la mort de l'organisme, pas la fabrication d'un outil, et elle ne marche pas sur la pierre ou les métaux. Au-delà de ~50 000 ans il reste moins de 0,3 % du ¹⁴C : trop peu pour mesurer. Les âges réels sont corrigés par étalonnage (cernes d'arbres) : modèle simplifié ici. Les atomes dessinés sont grossis et beaucoup trop nombreux : en réalité, environ 1 atome de carbone sur 10¹² seulement est du ¹⁴C.",
  build: function(k, S){
    var P = S.draw.palette, T = 5730, N0 = 200, A0 = 13.6;   /* A0 : activité du carbone « vivant » ≈ 13,6 désintégrations par minute et par gramme de C */
    /* canevas dont le rapport hauteur/largeur change sur téléphone */
    function rcv(desk, phone){
      var cv = k.canvas(0, {ratio: desk});
      Object.defineProperty(cv, "ratio", {get: function(){ var w = cv.cv.parentNode ? cv.cv.parentNode.clientWidth : 600; return w < 460 ? phone : desk; }, configurable: true});
      cv.resize(); return cv;
    }
    function yrs(x){ return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    function mix(a, b, u){ var h = function(s){ return [1, 3, 5].map(function(i){ return parseInt(s.substr(i, 2), 16); }); }, x = h(a), y = h(b); return "rgb(" + [0, 1, 2].map(function(i){ return Math.round(x[i] + (y[i] - x[i]) * u); }).join(",") + ")"; }
    var SH = {"": "os", "5300": "os", "4600": "bois", "2000": "parchemin", "17000": "charbon", "40000": "os"};
    var NM = {"": "Os fossile", "5300": "Ötzi · fragment d'os", "4600": "Khéops · bois du mortier", "2000": "Rouleau · parchemin", "17000": "Lascaux · charbon de bois", "40000": "Outil en os"};
    var GEN = {os: "Os fossile", bois: "Morceau de bois", parchemin: "Parchemin", charbon: "Charbon de bois"};
    var shape = "os", lab = NM[""];
    var c = rcv(0.76, 1.24), g = k.canvas(220);
    var obj = k.select("Objet (âge approximatif)", [["", "— à régler soi-même —"], ["5300", "Ötzi, l'homme des glaces (≈ 5 300 ans)"], ["4600", "Pyramide de Khéops (≈ 4 600 ans)"], ["2000", "Rouleaux de la mer Morte (≈ 2 000 ans)"], ["17000", "Peintures de Lascaux (≈ 17 000 ans)"], ["40000", "Outil en os du Paléolithique (≈ 40 000 ans)"]], "", function(v){
      if (v){ mode.set("age"); age.set(parseFloat(v)); }
      shape = SH[v] || shape; lab = v ? NM[v] : GEN[shape]; start();
    });
    var mode = k.seg("Je règle", [["age", "l'âge"], ["frac", "la fraction restante"]], "age", function(){ start(); });
    var age = k.slider("Âge de l'échantillon", 0, 60000, 100, 5300, "ans", function(){ mode.set("age"); manual(); });
    var fr = k.slider("Fraction de ¹⁴C restante", 0.1, 100, 0.1, 50, "%", function(){ mode.set("frac"); manual(); });
    k.button("▶ Faire passer le temps", function(){ start(); }, true);
    var boucle = k.toggle("Rejouer en boucle", true);
    var ro = k.readouts(["Fraction restante f", "Âge t", "Nombre de demi-vies", "Reste à mesurer"]);
    var nt = k.note("", "ok");

    /* --- état de l'animation : st.t = temps écoulé depuis la mort (ans) --- */
    var st = {t: 0, anim: true, hold: 0}, clock = 0, led = -9, fx = [];
    function target(){ return mode.value === "age" ? age.value : T * Math.log(100 / fr.value) / Math.LN2; }
    function start(){ st.t = 0; st.anim = true; st.hold = 0; }
    function manual(){ obj.set(""); lab = GEN[shape]; st.anim = false; st.hold = 0; }

    /* --- atomes : positions tirées une fois par forme ; ¹⁴C à « durées de vie » réparties (rang i → seuil (i + ½)/N₀) --- */
    var seed = 7;
    function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var SHP = {
      os: {hu: 1.12, hv: 0.5, inside: function(u, v){
        if (Math.abs(u) <= 0.8 && Math.abs(v) <= 0.15 + 0.07 * u * u) return true;
        var e = [[-0.8, -0.19, 0.25], [-0.84, 0.17, 0.27], [0.8, -0.19, 0.25], [0.84, 0.17, 0.27]];
        for (var i = 0; i < 4; i++){ var du = u - e[i][0], dv = v - e[i][1]; if (du * du + dv * dv < e[i][2] * e[i][2]) return true; }
        return false; }},
      bois: {hu: 1.05, hv: 0.5, inside: function(u, v){ if (u >= -0.95 && u <= 0.82 && Math.abs(v) <= 0.36) return true; var du = (u - 0.82) / 0.14, dv = v / 0.4; return du * du + dv * dv < 1; }},
      parchemin: {hu: 1.05, hv: 0.5, inside: function(u, v){ return Math.abs(u) <= 0.8 && Math.abs(v) <= 0.36; }}
    };
    SHP.charbon = SHP.bois;
    var cache = {};
    function atoms(sh){
      if (cache[sh]) return cache[sh];
      var D = SHP[sh], pts = [], tries = 0, dmin = 0.085, i, j;
      seed = sh.length * 977 + 13;
      while (pts.length < N0 && tries < 40000){
        tries++; var u = (rnd() * 2 - 1) * D.hu, v = (rnd() * 2 - 1) * D.hv;
        if (!D.inside(u, v) || !D.inside(u + 0.05, v) || !D.inside(u - 0.05, v) || !D.inside(u, v + 0.05) || !D.inside(u, v - 0.05)) continue;
        var ok = true; for (j = 0; j < pts.length; j++){ var a = pts[j].u - u, b = pts[j].v - v; if (a * a + b * b < dmin * dmin){ ok = false; break; } }
        if (ok || tries > 30000) pts.push({u: u, v: v});
      }
      var rank = pts.map(function(p, i){ return i; });
      for (i = rank.length - 1; i > 0; i--){ j = Math.floor(rnd() * (i + 1)); var q = rank[i]; rank[i] = rank[j]; rank[j] = q; }
      pts.forEach(function(p, i){ p.th = (rank[i] + 0.5) / N0; p.alive = true; p.ph = rnd() * 6.28; p.dir = rnd() * 6.28; });
      var c12 = [];
      while (c12.length < 160){ var u2 = (rnd() * 2 - 1) * D.hu, v2 = (rnd() * 2 - 1) * D.hv; if (D.inside(u2, v2)) c12.push({u: u2, v: v2}); }
      cache[sh] = {c14: pts, c12: c12};
      return cache[sh];
    }
    /* décor : cailloux et nuages fixes */
    seed = 4242; var peb = [], clouds = [];
    for (var i = 0; i < 70; i++) peb.push({x: rnd(), y: rnd(), r: 1.5 + rnd() * 3.5, s: rnd()});
    for (i = 0; i < 3; i++) clouds.push({x: rnd(), y: 0.25 + rnd() * 0.5, s: 0.7 + rnd() * 0.5, v: 0.006 + rnd() * 0.01});

    var lp = k.loop(function(dt){
      clock += dt;
      var tg = target();
      if (st.anim){
        var dur = Math.max(3, Math.min(5.5, tg / T * 2.2)), rate = Math.max(1, tg / dur);   /* environ 2,2 s par demi-vie, entre 3 et 5,5 s en tout */
        st.t = Math.min(tg, st.t + rate * dt);
        if (st.t >= tg){ st.anim = false; st.hold = 0; }
      } else if (boucle.value){
        st.hold += dt; if (st.hold > 2.6 && tg > 0) start();
      }
      for (var j = fx.length - 1; j >= 0; j--){ fx[j].a += dt; if (fx[j].a > 0.8) fx.splice(j, 1); }
      k.redraw();
    });
    lp.play();

    /* glisser sur la courbe = régler l'âge à la main */
    var GA = {};
    g.cv.style.touchAction = "none"; g.cv.style.cursor = "ew-resize";
    g.pointer(function(tp, p){
      if ((tp === "down" || tp === "drag") && GA.ax){
        var a = Math.max(0, Math.min(60000, GA.ax.ix(p.x)));
        mode.set("age"); age.set(Math.round(a / 100) * 100); manual(); k.redraw();
      }
    });

    /* --- dessins --- */
    function drawShape(ctx, sh, X, Y, s, aged){
      ctx.save(); ctx.lineJoin = "round";
      if (sh === "os"){
        var col = mix("#f3e7c9", "#b8925e", aged), dark = mix("#c9b183", "#7a5a32", aged);
        var ends = [[-0.8, -0.19, 0.25], [-0.84, 0.17, 0.27], [0.8, -0.19, 0.25], [0.84, 0.17, 0.27]];
        function shaft(){ ctx.beginPath(); for (var q = 0; q <= 32; q++){ var u = -0.82 + 1.64 * q / 32; ctx.lineTo(X(u), Y(-(0.15 + 0.07 * u * u))); } for (q = 32; q >= 0; q--){ var u2 = -0.82 + 1.64 * q / 32; ctx.lineTo(X(u2), Y(0.15 + 0.07 * u2 * u2)); } ctx.closePath(); }
        /* ombre portée */
        ctx.save(); ctx.translate(6, 9); ctx.fillStyle = "rgba(40,24,10,.28)"; shaft(); ctx.fill(); ends.forEach(function(e){ ctx.beginPath(); ctx.arc(X(e[0]), Y(e[1]), e[2] * s, 0, 7); ctx.fill(); }); ctx.restore();
        /* contour (trait épais dessous) puis remplissage */
        ctx.strokeStyle = mix("#8a7350", "#4a3418", aged); ctx.lineWidth = 3;
        shaft(); ctx.stroke(); ends.forEach(function(e){ ctx.beginPath(); ctx.arc(X(e[0]), Y(e[1]), e[2] * s, 0, 7); ctx.stroke(); });
        var gr = ctx.createLinearGradient(0, Y(-0.45), 0, Y(0.45)); gr.addColorStop(0, mix("#fffaf0", "#d2b080", aged)); gr.addColorStop(0.35, col); gr.addColorStop(1, dark);
        ctx.fillStyle = gr; shaft(); ctx.fill(); ends.forEach(function(e){ ctx.beginPath(); ctx.arc(X(e[0]), Y(e[1]), e[2] * s, 0, 7); ctx.fill(); });
        /* reflet et fissures */
        ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = Math.max(2, s * 0.03); ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(X(-0.62), Y(-0.1)); ctx.quadraticCurveTo(X(0), Y(-0.07), X(0.62), Y(-0.1)); ctx.stroke();
        ctx.strokeStyle = "rgba(90,60,30," + (0.25 + 0.4 * aged) + ")"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(X(-0.3), Y(0.05)); ctx.lineTo(X(-0.22), Y(0.12)); ctx.lineTo(X(-0.25), Y(0.18)); ctx.moveTo(X(0.35), Y(-0.15)); ctx.lineTo(X(0.42), Y(-0.05)); ctx.moveTo(X(0.86), Y(0.05)); ctx.lineTo(X(0.95), Y(0.12)); ctx.stroke();
      } else if (sh === "bois" || sh === "charbon"){
        var ch = sh === "charbon", bark = ch ? "#2b2622" : "#6b4527", barkD = ch ? "#141210" : "#3f2814", face = ch ? "#3a3430" : "#d9b47c";
        ctx.fillStyle = "rgba(40,24,10,.28)"; ctx.beginPath(); ctx.ellipse(X(-0.05), Y(0.44), 0.95 * s, 0.07 * s, 0, 0, 7); ctx.fill();
        var gb = ctx.createLinearGradient(0, Y(-0.36), 0, Y(0.36)); gb.addColorStop(0, mix(bark, "#ffffff", 0.18)); gb.addColorStop(0.45, bark); gb.addColorStop(1, barkD);
        ctx.fillStyle = gb; ctx.strokeStyle = "#2a1a0c"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(X(0.82), Y(-0.36)); ctx.lineTo(X(-0.9), Y(-0.36)); ctx.quadraticCurveTo(X(-1.0), Y(0), X(-0.9), Y(0.36)); ctx.lineTo(X(0.82), Y(0.36)); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = ch ? "rgba(255,255,255,.08)" : "rgba(30,15,5,.35)"; ctx.lineWidth = 1.4;
        for (var b = 0; b < 9; b++){ var vv = -0.3 + b * 0.075; ctx.beginPath(); ctx.moveTo(X(-0.88), Y(vv)); for (var q2 = 1; q2 <= 12; q2++){ var uu = -0.88 + q2 * 0.14; ctx.lineTo(X(uu), Y(vv + 0.02 * Math.sin(q2 * 1.7 + b))); } ctx.stroke(); }
        if (ch){ ctx.fillStyle = "rgba(255,255,255,.06)"; for (b = 0; b < 14; b++){ ctx.fillRect(X(-0.8 + b * 0.115), Y(-0.36), 1.5, 0.72 * s); } }
        var gf = ctx.createRadialGradient(X(0.8), Y(-0.1), 2, X(0.82), Y(0), 0.42 * s); gf.addColorStop(0, mix(face, "#ffffff", 0.25)); gf.addColorStop(1, face);
        ctx.fillStyle = gf; ctx.beginPath(); ctx.ellipse(X(0.82), Y(0), 0.14 * s, 0.4 * s, 0, 0, 7); ctx.fill(); ctx.strokeStyle = barkD; ctx.lineWidth = 3; ctx.stroke();
        ctx.strokeStyle = ch ? "rgba(255,255,255,.12)" : "rgba(120,70,25,.55)"; ctx.lineWidth = 1;
        for (var r = 1; r <= 5; r++){ ctx.beginPath(); ctx.ellipse(X(0.82), Y(0), 0.14 * s * r / 6, 0.4 * s * r / 6, 0, 0, 7); ctx.stroke(); }
      } else {
        var pp = "#efe0b9";
        ctx.fillStyle = "rgba(40,24,10,.25)"; ctx.fillRect(X(-0.8) + 6, Y(-0.36) + 9, 1.6 * s, 0.72 * s);
        var gp = ctx.createLinearGradient(X(-0.8), 0, X(0.8), 0); gp.addColorStop(0, "#d9c391"); gp.addColorStop(0.5, pp); gp.addColorStop(1, "#d9c391");
        ctx.fillStyle = gp; ctx.fillRect(X(-0.8), Y(-0.36), 1.6 * s, 0.72 * s); ctx.strokeStyle = "#8a7350"; ctx.lineWidth = 1.5; ctx.strokeRect(X(-0.8), Y(-0.36), 1.6 * s, 0.72 * s);
        ctx.strokeStyle = "rgba(60,40,20,.28)"; ctx.lineWidth = 2;
        for (var l = 0; l < 7; l++){ var y0 = -0.27 + l * 0.09; ctx.beginPath(); for (var w = 0; w < 6; w++){ var x0 = -0.68 + w * 0.23; ctx.moveTo(X(x0), Y(y0)); ctx.lineTo(X(x0 + 0.12 + 0.06 * ((l + w) % 3) / 2), Y(y0)); } ctx.stroke(); }
        [-1, 1].forEach(function(sd){
          var x1 = sd < 0 ? -0.95 : 0.8, gr2 = ctx.createLinearGradient(X(x1), 0, X(x1 + 0.15), 0);
          gr2.addColorStop(0, "#b89a63"); gr2.addColorStop(0.5, "#f5e8c6"); gr2.addColorStop(1, "#a88a55");
          ctx.fillStyle = gr2; S.draw.rrect({ctx: ctx}, X(x1), Y(-0.44), 0.15 * s, 0.88 * s, 0.07 * s); ctx.fill(); ctx.strokeStyle = "#7a6440"; ctx.lineWidth = 1.5; ctx.stroke();
        });
      }
      ctx.restore();
    }
    function drawScene(t, f, alive){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, ph = W < 460;
      var gy = Math.round(H * (ph ? 0.12 : 0.16));
      /* ciel, collines, nuages */
      var sk = ctx.createLinearGradient(0, 0, 0, gy); sk.addColorStop(0, "#cfe5f7"); sk.addColorStop(1, "#f4f9fd"); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, gy);
      S.draw.glow(c, W * 0.9, gy * 0.35, gy * 0.9, "#f4c542", 0.45); ctx.fillStyle = "#ffd866"; ctx.beginPath(); ctx.arc(W * 0.9, gy * 0.35, gy * 0.2, 0, 7); ctx.fill();
      clouds.forEach(function(cl){ var x = ((cl.x + clock * cl.v) % 1.2) * W * 1.0 - 0.1 * W, y = cl.y * gy, s = cl.s * gy / 70; ctx.fillStyle = "rgba(255,255,255,.9)"; [[0, 0, 14], [14, -6, 17], [32, 0, 13], [16, 4, 14]].forEach(function(q){ ctx.beginPath(); ctx.arc(x + q[0] * s, y + q[1] * s, q[2] * s, 0, 7); ctx.fill(); }); });
      ctx.fillStyle = "#a9c98b"; ctx.beginPath(); ctx.moveTo(0, gy); for (var x = 0; x <= W; x += 12) ctx.lineTo(x, gy - gy * 0.22 - gy * 0.12 * Math.sin(x / W * 5 + 1)); ctx.lineTo(W, gy); ctx.fill();
      /* strates du sol */
      var lay = [["#7aa95a", "#6a9a4c", 0], ["#c9a77c", "#bd9a6e", 0.035], ["#b48a5f", "#a67c52", 0.3], ["#9c7450", "#8c6646", 0.62], ["#7f5d40", "#6f5037", 0.86]];
      lay.forEach(function(L, i){
        var y0 = gy + (H - gy) * L[2], y1 = i < lay.length - 1 ? gy + (H - gy) * lay[i + 1][2] : H + 4;
        var gl = ctx.createLinearGradient(0, y0, 0, y1); gl.addColorStop(0, L[0]); gl.addColorStop(1, L[1]); ctx.fillStyle = gl;
        ctx.beginPath(); ctx.moveTo(0, H + 4);
        for (var xx = 0; xx <= W + 10; xx += 10) ctx.lineTo(xx, y0 + (i ? 3 * Math.sin(xx / 37 + i * 2) : 0));
        ctx.lineTo(W, H + 4); ctx.closePath(); ctx.fill();
      });
      ctx.fillStyle = "#5f8f42"; for (x = 4; x < W; x += 7){ ctx.beginPath(); ctx.moveTo(x, gy + 2); ctx.lineTo(x + 2, gy - 4 - (x * 7 % 5)); ctx.lineTo(x + 4, gy + 2); ctx.fill(); }
      peb.forEach(function(p){ var py = gy + (H - gy) * (0.08 + 0.9 * p.y); ctx.fillStyle = p.s < 0.5 ? "rgba(90,66,44,.45)" : "rgba(235,220,195,.45)"; ctx.beginPath(); ctx.ellipse(p.x * W, py, p.r * 1.4, p.r, p.s * 3, 0, 7); ctx.fill(); });
      /* zone de fouille : géométrie de l'objet */
      var fx0, fx1, fy0, fy1;
      if (ph){ fx0 = 14; fx1 = W - 14; fy0 = gy + (H - gy) * 0.1; fy1 = gy + (H - gy) * 0.5; }
      else { fx0 = 16; fx1 = W * 0.63; fy0 = gy + (H - gy) * 0.14; fy1 = gy + (H - gy) * 0.8; }
      var D = SHP[shape], s = Math.min((fx1 - fx0 - 20) / (2 * D.hu), (fy1 - fy0 - 20) / (2 * D.hv)), cx = (fx0 + fx1) / 2, cy = (fy0 + fy1) / 2 + 6;
      function X(u){ return cx + u * s; } function Y(v){ return cy + v * s; }
      /* fosse : creux plus sombre avec ombre interne */
      ctx.save(); S.draw.rrect(c, fx0, fy0, fx1 - fx0, fy1 - fy0 + 8, 18); ctx.fillStyle = "rgba(60,40,22,.28)"; ctx.fill(); ctx.clip();
      var gi = ctx.createLinearGradient(0, fy0, 0, fy0 + 30); gi.addColorStop(0, "rgba(40,25,12,.35)"); gi.addColorStop(1, "rgba(40,25,12,0)"); ctx.fillStyle = gi; ctx.fillRect(fx0, fy0, fx1 - fx0, 30); ctx.restore();
      /* piquets et ficelle du carroyage */
      ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1; ctx.setLineDash([5, 3]); ctx.strokeRect(fx0 - 4, fy0 - 4, fx1 - fx0 + 8, fy1 - fy0 + 16); ctx.setLineDash([]);
      [[fx0 - 4, fy0 - 4], [fx1 + 4, fy0 - 4]].forEach(function(q){ ctx.fillStyle = "#c0321d"; ctx.fillRect(q[0] - 2, q[1] - 12, 4, 14); });
      /* truelle posée au sol */
      if (!ph){ ctx.save(); ctx.translate(W * 0.1, gy + 4); ctx.rotate(-0.25); ctx.fillStyle = "#8a5a2b"; S.draw.rrect(c, -26, -3, 20, 6, 3); ctx.fill(); ctx.fillStyle = "#9aa6b5"; ctx.beginPath(); ctx.moveTo(-6, -1); ctx.lineTo(18, -7); ctx.lineTo(24, 0); ctx.lineTo(18, 7); ctx.lineTo(-6, 1); ctx.fill(); ctx.restore(); }
      var aged = Math.min(1, t / 40000);
      drawShape(ctx, shape, X, Y, s, aged);
      /* atomes */
      var A = atoms(shape), rA = Math.max(3.2, Math.min(6, s * 0.032));
      ctx.fillStyle = "rgba(60,60,70,.32)";
      A.c12.forEach(function(p){ ctx.beginPath(); ctx.arc(X(p.u), Y(p.v), rA * 0.42, 0, 7); ctx.fill(); });
      A.c14.forEach(function(p, i){
        var px = X(p.u), py = Y(p.v);
        if (alive[i]){
          var tw = 0.75 + 0.25 * Math.sin(clock * 3 + p.ph);
          S.draw.glow(c, px, py, rA * 2.6, "#38c172", 0.35 * tw);
          var ga = ctx.createRadialGradient(px - rA * 0.35, py - rA * 0.35, 0.5, px, py, rA);
          ga.addColorStop(0, "#d9ffe8"); ga.addColorStop(0.45, "#2fb36b"); ga.addColorStop(1, "#14663a");
          ctx.fillStyle = ga; ctx.beginPath(); ctx.arc(px, py, rA, 0, 7); ctx.fill();
        } else {
          ctx.fillStyle = "rgba(47,127,209,.75)"; ctx.beginPath(); ctx.arc(px, py, rA * 0.62, 0, 7); ctx.fill();
        }
      });
      /* désintégrations récentes : éclair + électron β⁻ qui s'échappe */
      fx.forEach(function(e){
        var p = A.c14[e.i]; if (!p) return; var px = X(p.u), py = Y(p.v), u = e.a / 0.8;
        ctx.strokeStyle = "rgba(244,197,66," + (1 - u) + ")"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(px, py, rA + 16 * u, 0, 7); ctx.stroke();
        var ex = px + Math.cos(p.dir) * 46 * u, ey = py + Math.sin(p.dir) * 46 * u;
        ctx.strokeStyle = "rgba(192,50,29," + (0.6 * (1 - u)) + ")"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke();
        S.draw.dot(c, ex, ey, 2.6, P.red);
        if (e.lbl && u < 0.75) S.draw.text(c, "β⁻", ex + 9, ey - 8, {size: 11, color: P.red, weight: 800});
      });
      S.draw.label(c, lab, cx, fy0 + 12, {color: "#5a3d1e", size: 11.5, fill: "rgba(255,248,232,.92)"});
      /* compteur et horloge */
      var nAlive = 0; alive.forEach(function(a){ if (a) nAlive++; });
      var bx, by, bw, bh, tx, ty, tw2;
      if (ph){ bx = 14; bw = W * 0.5 - 20; by = gy + (H - gy) * 0.56; bh = (H - gy) * 0.3; tx = W * 0.75; ty = by + bh * 0.42; tw2 = W * 0.44; }
      else { bx = W * 0.665; bw = W - bx - 14; by = gy + (H - gy) * 0.06; bh = (H - gy) * 0.5; tx = bx + bw / 2; ty = by + bh + (H - gy) * 0.17; tw2 = bw; }
      /* câble de la sonde vers l'objet */
      ctx.strokeStyle = "#2b3a50"; ctx.lineWidth = 3; ctx.lineCap = "round";
      var sx0 = ph ? bx + bw * 0.5 : bx, sy0 = ph ? by : by + bh * 0.7, ex1 = ph ? X(0.35) : X(D.hu * 0.82), ey1 = ph ? Y(0.32) : Y(-0.1);
      ctx.beginPath(); ctx.moveTo(sx0, sy0); ctx.bezierCurveTo(sx0 - (ph ? 0 : 30), sy0 + (ph ? -30 : 40), ex1 + 30, ey1 + 40, ex1 + 8, ey1 + 4); ctx.stroke();
      ctx.fillStyle = "#4b5a70"; ctx.beginPath(); ctx.arc(ex1 + 6, ey1 + 3, 6, 0, 7); ctx.fill();
      /* boîtier */
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
      var gb = ctx.createLinearGradient(0, by, 0, by + bh); gb.addColorStop(0, "#33455f"); gb.addColorStop(1, "#13233a");
      S.draw.rrect(c, bx, by, bw, bh, 12); ctx.fillStyle = gb; ctx.fill(); ctx.restore();
      ctx.fillStyle = "rgba(255,255,255,.08)"; S.draw.rrect(c, bx + 3, by + 3, bw - 6, bh * 0.25, 10); ctx.fill();
      S.draw.text(c, "COMPTEUR ¹⁴C", bx + 12, by + 14, {size: 10, color: "#c9d3df", align: "left", weight: 800});
      var on = clock - led < 0.12; if (on) S.draw.glow(c, bx + bw - 16, by + 14, 14, "#ff5a3c", 0.9);
      ctx.fillStyle = on ? "#ff5a3c" : "#5b2a22"; ctx.beginPath(); ctx.arc(bx + bw - 16, by + 14, 4.5, 0, 7); ctx.fill();
      var sy = by + 26, sh2 = bh * 0.44;
      S.draw.rrect(c, bx + 10, sy, bw - 20, sh2, 6); ctx.fillStyle = "#dff2e6"; ctx.fill();
      var big = Math.max(18, Math.min(34, sh2 * 0.5));
      S.draw.text(c, String(nAlive), bx + bw / 2, sy + sh2 * 0.42, {size: big, mono: true, weight: 600, color: "#13233a"});
      S.draw.text(c, "/ " + N0 + " atomes de ¹⁴C", bx + bw / 2, sy + sh2 * 0.82, {size: 10.5, color: "#2c3a4e", weight: 700});
      var my = sy + sh2 + 10, mw = bw - 20;
      S.draw.rrect(c, bx + 10, my, mw, 9, 4.5); ctx.fillStyle = "#0b1626"; ctx.fill();
      if (f > 0.002){ S.draw.rrect(c, bx + 10, my, Math.max(9, mw * f), 9, 4.5); ctx.fillStyle = "#38c172"; ctx.fill(); }
      S.draw.text(c, "activité ≈ " + S.fmt(A0 * f, A0 * f < 1 ? 2 : 1) + " dés./min par g de C", bx + bw / 2, my + 22, {size: 9.5, color: "#c9d3df", weight: 700});
      S.draw.display(c, yrs(t) + " ans", tx, ty, {w: Math.min(tw2, 190), h: ph ? 50 : 56, caption: "DEPUIS LA MORT · " + S.fmt(t / T, 2) + " T½", size: ph ? 17 : 20});
      /* légende */
      var ly = H - 13, lx = 14;
      ctx.save(); S.draw.rrect(c, 8, H - 26, W - 16, 20, 8); ctx.fillStyle = "rgba(255,248,232,.88)"; ctx.fill(); ctx.restore();
      [["#2fb36b", "¹⁴C radioactif"], ["#2f7fd1", "¹⁴N (après β⁻)"], ["#555a66", "¹²C stable"]].forEach(function(q){
        S.draw.dot(c, lx + 4, ly, 4, q[0]); S.draw.text(c, q[1], lx + 12, ly, {size: 10.5, align: "left", color: "#2c3a4e"});
        ctx.font = "700 10.5px Mulish, system-ui, sans-serif"; lx += ctx.measureText(q[1]).width + 26;
      });
      if (W - lx > 150) S.draw.text(c, "atomes grossis, nombre exagéré", W - 14, ly, {size: 10, align: "right", color: "#6b5a44", weight: 600});
    }
    function drawGraph(t, f){
      g.clear(); var ctx = g.ctx;
      var ax = S.draw.axes(g, {x0: 0, x1: 60000, y0: 0, y1: 100, xl: "âge (ans)", yl: "¹⁴C restant (%)", l: 52, t: 18, stepX: 10000, stepY: 25}); GA.ax = ax;
      S.draw.area(g, ax, function(x){ return 100 * Math.pow(2, -x / T); }, 0, Math.min(60000, t), "#38c172", 0.16);
      S.draw.fn(g, ax, function(x){ return 100 * Math.pow(2, -x / T); }, "rgba(31,75,158,.35)", 2, [5, 4]);
      if (t > 0) S.draw.fn(g, ax, function(x){ return x <= t ? 100 * Math.pow(2, -x / T) : NaN; }, P.acc, 3.2);
      for (var j = 1; j <= 5; j++){ var tj = j * T; S.draw.line(g, ax.X(tj), ax.B, ax.X(tj), ax.Y(100 * Math.pow(2, -j)), P.grey, 1, [3, 4]); if (ax.X(T) - ax.X(0) > 40) S.draw.text(g, j + " T½", ax.X(tj), ax.B - 10, {size: 11, color: P.grey}); }
      S.draw.line(g, ax.X(50000), ax.T, ax.X(50000), ax.B, P.red, 1.5, [6, 4]); S.draw.text(g, g.W > 420 ? "limite pratique ≈ 50 000 ans" : "limite ≈ 50 000 ans", ax.X(50000) - 4, ax.T + 10, {size: 11, color: P.red, align: "right"});
      if (t <= 60000){
        S.draw.line(g, ax.L, ax.Y(100 * f), ax.X(t), ax.Y(100 * f), P.red, 1.6, [4, 3]); S.draw.line(g, ax.X(t), ax.Y(100 * f), ax.X(t), ax.B, P.red, 1.6, [4, 3]);
        S.draw.dot(g, ax.X(t), ax.Y(100 * f), 7, P.red);
        var lx = ax.X(t) + 12, al = "left"; if (lx > g.W - 110){ lx = ax.X(t) - 12; al = "right"; }
        S.draw.label(g, S.fmt(f * 100, f < 0.01 ? 2 : 1) + " %", lx, Math.max(ax.T + 26, ax.Y(100 * f) - 12), {color: P.red, size: 11.5, align: al});
      }
      if (g.W >= 460) S.draw.text(g, "glisse sur la courbe pour régler l'âge", ax.R - 4, ax.T + 28, {size: 10.5, color: P.grey, align: "right", weight: 600});
    }
    k.draw(function(){
      var t, f;
      if (st.anim){ t = st.t; f = Math.pow(2, -t / T); }
      else if (mode.value === "age"){ t = age.value; f = Math.pow(2, -t / T); }
      else { f = fr.value / 100; t = T * Math.log(1 / f) / Math.LN2; }
      var A = atoms(shape), alive = [];
      A.c14.forEach(function(p, i){
        var a = p.th < f;
        if (p.alive && !a){ if (fx.length < 40) fx.push({i: i, a: 0, lbl: fx.length < 6}); led = clock; }
        p.alive = a; alive.push(a);
      });
      drawScene(t, f, alive); drawGraph(t, f);
      ro.set(0, S.fmt(f * 100, f < 0.01 ? 3 : 2) + " %"); ro.set(1, yrs(t) + " ans"); ro.set(2, S.fmt(t / T, 2)); ro.set(3, f < 0.003 ? "moins de 0,3 % : mesure très difficile" : "mesurable");
      nt.set(t > 50000 ? "Au-delà de 50 000 ans, la méthode du carbone 14 n'est plus fiable : on utilise d'autres isotopes (potassium-argon, uranium-plomb…)." : t < 100 ? "Échantillon récent : l'incertitude relative sur l'âge est grande." : "Contrôle : t = 5 730 × log₂(1/f) = 5 730 × " + S.fmt(Math.log(1 / f) / Math.LN2, 2) + " ≈ " + yrs(t) + " ans.", t > 50000 ? "warn" : "ok");
    });
  }
});

/* <v8 p6-c09-rayonnements> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : trois sources α, β, γ côte à côte, un écran qu'on change, un détecteur qu'on éloigne */
var Q = D.Q, H = 620, AL = "#d9650f", BE = "#1f66c9", GA = "#6a3fc4", INK = "#10305c";
SFA.sim({
  id: "p6-c09-rayonnements", ch: "c09", tag: "Protection",
  titre: "Rayonnements α, β, γ : temps, distance, écran",
  resume: "Quel écran arrête quel rayonnement ? Joue avec le temps, la distance et l'écran : la dose reçue est affichée.",
  but: "Trois sources envoient des rayonnements α, β et γ vers un détecteur. Choisis le matériau et l'épaisseur de l'écran, glisse le détecteur le long de la règle pour changer la distance, puis règle la durée. Les barres montrent ce qui arrive ; les cases donnent la dose reçue pour le rayonnement choisi. Glisse la maquette pour la tourner.",
  aRetenir: "α (noyaux d'hélium) : très ionisants mais peu pénétrants (une feuille de papier ou la peau les arrête ; quelques cm dans l'air). β (électrons ou positons) : arrêtés par quelques mm d'aluminium. γ (photons très énergétiques) : très pénétrants, atténués de façon exponentielle par un matériau dense (plomb, béton). Trois moyens de se protéger : limiter le temps, augmenter la distance (la dose varie en 1/d²), interposer un écran.",
  piege: "« Peu pénétrant » ne veut pas « peu dangereux » : un émetteur α avalé ou inhalé (contamination) irradie directement les tissus. Irradiation = exposition à un rayonnement ; contamination = présence de la substance radioactive sur ou dans le corps. Modèle simplifié : sources ponctuelles, particules d'énergie de l'ordre du MeV, α : portée 4 cm dans l'air, β : portée ≈ 4,5 m dans l'air (0,54 g/cm² ÷ 1,2 mg/cm³) ; décroissance de la transmission β schématisée comme linéaire. Débit de référence (100 µSv/h à 1 m) purement illustratif. La règle de la maquette est resserrée : de 1 cm à 5 m.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 24.5, T0 = 20, G = {}, mem = {}, orb = Q.orbite(c), drag = false, pose = 1, hit = [0, 0, 0];
    var ty = k.seg("Rayonnement (cases)", [["a", "α"], ["b", "β"], ["g", "γ"]], "g", stop), mt = k.select("Écran", [["pa", "Papier / carton"], ["al", "Aluminium"], ["pb", "Plomb"], ["be", "Béton"]], "pb", stop), ep = k.slider("Épaisseur de l'écran", 0, 100, 1, 10, "mm", stop), di = k.slider("Distance source–détecteur", 1, 500, 1, 100, "cm", stop), tm = k.slider("Durée d'exposition", 1, 120, 1, 30, "min", stop);
    var demo = D.demo(k, function(){ ty.set("g"); di.set(100); tm.set(30); orb.remet(); drive(0); }), ro = k.readouts(["Traverse l'écran", "Débit au détecteur", "Dose reçue (illustrative)", "Épaisseur qui arrête la moitié"]), nt = D.note(k);
    var MAT = {pa: {rho: 0.8, mu: 0.0637, n: "papier", le: "le papier", c: ["#fffaf0", "#eadfc6", "#dccfae"]}, al: {rho: 2.7, mu: 0.0615, n: "aluminium", le: "l'aluminium", c: ["#eef2f7", "#b9c5d4", "#9fadc0"]}, pb: {rho: 11.35, mu: 0.0710, n: "plomb", le: "le plomb", c: ["#7d8798", "#4d5768", "#3c4554"]}, be: {rho: 2.3, mu: 0.0637, n: "béton", le: "le béton", c: ["#d5cdc0", "#aea493", "#978d7c"]}};
    var TY = [["a", "α", "alpha", AL, 4], ["b", "β", "bêta", BE, 450], ["g", "γ", "gamma", GA, Infinity]], LB = [-0.34, 0, 0.34], ZB = 0.27, A0 = -1.16, A1 = 1.40;
    function stop(){ demo.stop(); pose = 1; }
    /* part qui traverse une épaisseur x (cm) ; portée β : 0,54 g/cm² */
    function trans(j, m, x){ return j === 0 ? (x >= 0.01 ? 0 : 1) : j === 1 ? Math.max(0, 1 - x * m.rho / 0.54) : Math.exp(-m.mu * m.rho * x); }
    function pos(d){ return A0 + (A1 - A0) * (0.1 + 0.9 * Math.log(Math.max(1, d)) / Math.log(500)); }
    function dist(a){ return Math.exp(((a - A0) / (A1 - A0) - 0.1) / 0.9 * Math.log(500)); }
    function hz(i, j){ var s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); }
    function dtx(d){ return d < 100 ? D.fx(d, 0) + " cm" : D.nz(d / 100, 2) + " m"; }
    function pc(v){ var p = v * 100; return p === 0 ? "0 %" : p < 0.01 ? "< 0,01 %" : p >= 99.95 ? D.nz(p, 1) + " %" : D.nz(p, p < 1 ? 2 : p < 10 ? 1 : 0) + " %"; }
    /* ---- démo ---- */
    function drive(t){ var al = t < 13.0; mt.set(al ? "al" : "pb"); ep.set(t < 6.8 ? 0 : al ? 5 : 10); pose = t < 6.8 ? 0 : t < 12.3 ? D.ease(D.u(t, 6.8, 7.9)) : al ? 1 - D.ease(D.u(t, 12.3, 13)) : D.ease(D.u(t, 13, 14)); }
    var TI = [[0, "Quel rayonnement traverse tout ?"],
      [3.2, [["Alpha", AL], [" : arrêté par l'air"]], ["il ne va pas plus loin que 4 cm"]],
      [6.8, "On pose 5 mm d'aluminium"],
      [8.8, [["Bêta", BE], [" : arrêté par l'aluminium"]]],
      [12.3, "On essaie 10 mm de plomb"],
      [15, [["Gamma", GA], [" : 45 % passent encore"]]],
      [19, [["Le "], ["gamma", GA], [" traverse tout"]], ["le plomb l'affaiblit, sans l'arrêter"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), Y = G.Y, h = null; if (!Y) return; if (G.p && Math.hypot(p.x - G.p[0], p.y - G.p[1]) < 24) h = "d"; (G.s || []).forEach(function(z){ if (Math.hypot(p.x - z[1], p.y - z[2]) < 17) h = z[0]; });
      if (orb.geste(type, p, h || p.y > G.cy)) return; if (type === "move"){ c.cv.style.cursor = h === "d" ? "ew-resize" : h ? "pointer" : p.y < G.cy ? "grab" : "default"; return; }
      if (type === "down" && h){ stop(); if (h === "d") drag = true; else ty.set(h); } if (drag && type === "drag"){ var a = Y.inv(p.x, p.y, 0)[0], d = D.clamp(dist(a), 1, 500); di.set(d > 20 ? Math.round(d / 5) * 5 : Math.round(d)); } if (type === "up") drag = false; render(); });
    /* ---- objets ---- */
    function rond(ctx, Y, a, b, z, r, col){ Y.plan(ctx, [a, b, z], [0, r, 0], [0, 0, r], function(x){ x.fillStyle = col; x.beginPath(); x.arc(0, 0, 1, 0, 6.2832); x.fill(); }); }
    function trefle(ctx, Y, a, b, z, r){ Y.plan(ctx, [a, b, z], [r, 0, 0], [0, 0, -r], function(x){ x.fillStyle = "#f4c542"; x.beginPath(); x.arc(0, 0, 1, 0, 6.2832); x.fill(); x.fillStyle = "#1a2433"; for (var i = 0; i < 3; i++){ var g = -1.5708 + i * 2.0944; x.beginPath(); x.arc(0, 0, 0.84, g - 0.5236, g + 0.5236); x.arc(0, 0, 0.27, g + 0.5236, g - 0.5236, true); x.closePath(); x.fill(); } x.beginPath(); x.arc(0, 0, 0.17, 0, 6.2832); x.fill(); }); }
    function source(ctx, Y, dk){ var g = dk ? ["#62728c", "#33425a", "#2a374c"] : ["#8e99aa", "#5a6677", "#4a5566"]; Y.poly(ctx, [[A0, 0.53, 0.002], [A0 + 0.20, 0.58, 0.002], [A0 + 0.20, -0.40, 0.002], [A0, -0.53, 0.002]], dk ? "#000814" : "#3b2a17", 0.16); Y.boite(ctx, A0 - 0.28, -0.53, 0, 0.28, 1.06, 0.48, g); Y.boite(ctx, A0 - 0.24, -0.48, 0.48, 0.18, 0.96, 0.03, dk ? ["#7286a4", "#44556f", "#37465e"] : ["#a9b3c1", "#727f92", "#627083"]); trefle(ctx, Y, A0 - 0.14, 0.532, 0.24, 0.10);
      TY.forEach(function(r, j){ rond(ctx, Y, A0 + 0.002, LB[j], ZB, 0.115, r[3]); rond(ctx, Y, A0 + 0.004, LB[j], ZB, 0.082, "#141c28"); }); }
    function ecran(ctx, Y, ae, w, m, z, dk){ var C = dk ? m.c.map(function(q){ return D.shade(q, -0.22); }) : m.c; if (z < 0.02) Y.poly(ctx, [[ae - w / 2 + 0.03, 0.56, 0.002], [ae + w / 2 + 0.16, 0.60, 0.002], [ae + w / 2 + 0.16, -0.44, 0.002], [ae + w / 2, -0.54, 0.002]], dk ? "#000814" : "#3b2a17", 0.16); Y.boite(ctx, ae - w / 2, -0.54, z, w, 1.08, 0.45, C); if (z < 0.02){ Y.boite(ctx, ae - w / 2 - 0.03, -0.57, 0, w + 0.06, 0.05, 0.10, dk ? "#42587a" : "#8796ab"); Y.boite(ctx, ae - w / 2 - 0.03, 0.52, 0, w + 0.06, 0.05, 0.10, dk ? "#42587a" : "#8796ab"); } }
    function detecteur(ctx, Y, ad, P, dk){ var g = dk ? ["#a8b7cc", "#4d6284", "#3a4d6b"] : ["#ffffff", "#cfd9e5", "#b9c6d6"], j, i; Y.poly(ctx, [[ad + 0.16, 0.53, 0.002], [ad + 0.30, 0.58, 0.002], [ad + 0.30, -0.43, 0.002], [ad + 0.16, -0.53, 0.002]], dk ? "#000814" : "#3b2a17", 0.16); Y.boite(ctx, ad, -0.53, 0, 0.16, 1.06, 0.40, g);
      for (j = 0; j < 3; j++){ Y.poly(ctx, [[ad + 0.162, LB[j] - 0.12, 0.06], [ad + 0.162, LB[j] + 0.12, 0.06], [ad + 0.162, LB[j] + 0.12, 0.34], [ad + 0.162, LB[j] - 0.12, 0.34]], "#141c28"); for (i = 0; i < 5; i++){ var on = P[j] > i * 0.2 + 0.001 || i === 0 && P[j] > 0.001; Y.poly(ctx, [[ad + 0.164, LB[j] - 0.085, 0.085 + i * 0.048], [ad + 0.164, LB[j] + 0.085, 0.085 + i * 0.048], [ad + 0.164, LB[j] + 0.085, 0.118 + i * 0.048], [ad + 0.164, LB[j] - 0.085, 0.118 + i * 0.048]], on ? D.shade(TY[j][3], 0.25 + 0.3 * hit[j]) : "#2c3849"); }
        var l = Y.I(ad + 0.08, LB[j], 0.42); if (hit[j] > 0.04) D.disc(ctx, l[0], l[1], Y.S * (0.07 + 0.07 * hit[j]), D.rgba(TY[j][3], 0.34 * hit[j])); Y.cyl(ctx, ad + 0.08, LB[j], 0.40, 0.035, 0.05, hit[j] > 0.04 ? D.shade(TY[j][3], 0.15 + 0.45 * hit[j]) : dk ? "#51647f" : "#93a1b5"); } }
    /* particules : tout vient de l'horloge ; chacune tire au sort la profondeur où elle s'arrête */
    var VIT = [0.52, 0.95, 1.25], ESP = [0.17, 0.19, 0.30];
    function grain(ctx, Y, j, a, b, al){ var p = Y.I(a, b, ZB), u = Y.S; ctx.save(); ctx.globalAlpha *= al; if (j === 0){ [[-1, 0, 0], [0.9, -0.5, 1], [0.1, 0.95, 0], [0, -1, 1]].forEach(function(z){ D.disc(ctx, p[0] + z[0] * u * 0.021, p[1] + z[1] * u * 0.021, u * 0.029, z[2] ? "#ffb27a" : AL); }); } else if (j === 1){ D.disc(ctx, p[0], p[1], u * 0.038, BE); D.disc(ctx, p[0] - u * 0.01, p[1] - u * 0.011, u * 0.011, "#cfe3ff"); } else { var P = []; for (var i = 0; i <= 22; i++){ var q = i / 22, e = Y.I(a - 0.13 + q * 0.26, b, ZB); P.push([e[0], e[1] + Math.sin(q * 18.85 + T0 * 9) * u * 0.042 * Math.sin(Math.PI * q)]); } D.line(ctx, P, Y.n ? "#b79bff" : GA, Math.max(1.8, u * 0.022)); } ctx.restore(); }
    function flux(ctx, Y, E, zone){ TY.forEach(function(r, j){ var fin = Math.min(E.ad, pos(r[4] === Infinity ? 1e9 : r[4])), n0 = Math.floor((T0 * VIT[j]) / ESP[j]), i, sel = demo.on || ty.value === r[0] ? 1 : 0.55; hit[j] *= 0.93;
        for (i = 0; i * ESP[j] < E.ad - A0 + ESP[j]; i++){ var m = n0 - i, a = A0 + T0 * VIT[j] - m * ESP[j], h = hz(m, j), b = LB[j] + (hz(m, j + 7) - 0.5) * 0.05, al = 1, st; if (a < A0 || a > E.ad + 0.02) continue; if (r[4] < 500 && a > fin){ al = 1 - (a - fin) / 0.07; if (al <= 0) continue; }
          if (E.w > 0 && a > E.ae - E.w / 2){ st = j === 0 ? 0.003 : j === 1 ? 0.54 / E.m.rho * h : -Math.log(1 - h) / (E.m.mu * E.m.rho); if (st < E.x){ var as = E.ae - E.w / 2 + E.w * st / E.x; if (a > as){ al *= 1 - (a - as) / 0.10; if (al <= 0) continue; if (zone === 1){ var o = Y.I(as, b, ZB); D.disc(ctx, o[0], o[1], Y.S * (0.03 + 0.05 * (1 - al)), D.rgba(r[3], 0.45 * al)); } continue; } } }
          var z = E.w > 0 ? (a < E.ae - E.w / 2 ? 0 : a < E.ae + E.w / 2 ? 1 : 2) : a < E.ae ? 0 : 2; if (z !== zone) continue; if (a > E.ad - 0.03) hit[j] = 1; grain(ctx, Y, j, a, b, al * (zone === 1 ? 0.5 : 1) * sel); } }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), m = MAT[mt.value], x = ep.value / 10, d = +di.value, j0 = {a: 0, b: 1, g: 2}[ty.value], air = TY.map(function(r){ return d <= r[4] ? 1 : 0; }), TR = TY.map(function(r, j){ return trans(j, m, x); }), P = TR.map(function(v, j){ return v * air[j]; }), rel = P[j0] * Math.pow(100 / d, 2), dose = 100 * rel * tm.value / 60, r0 = TY[j0], Nm = r0[2].charAt(0).toUpperCase() + r0[2].slice(1);
      var dz = function(v){ return v === 0 ? "0 µSv" : v >= 1000 ? D.nz(v / 1000, v >= 1e5 ? 0 : 1) + " mSv" : v < 0.01 ? "< 0,01 µSv" : D.nz(v, v < 1 ? 2 : v < 10 ? 1 : 0) + " µSv"; };
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, !air[j0] ? [[Nm, r0[3]], [" : arrêté par l'air"]] : TR[j0] === 0 ? [[Nm, r0[3]], [" : arrêté par " + m.le]] : [[Nm, r0[3]], [" : " + pc(P[j0]) + (x ? (P[j0] * 100 >= 1.95 ? " passent" : " passe") : " arrivent")]], ["dose en " + tm.value + " min à " + dtx(d) + " : " + dz(dose)]);
      var cy = G.cy = 424, SS = Math.min(W / 3.74, 116), CY = mob ? 246 : 250, Y = G.Y = Q.cadre(SS, W * 0.5, CY, dk, orb, [[-1.5, -0.64, 0.5], [-1.5, 0.64, -0.2], [1.5, -0.64, 0.4], [1.5, 0.64, -0.3], [-1.5, 0.64, 0.5]], W, 80, cy - 8);
      var ad = pos(d), ae = (A0 + ad) / 2, w = ep.value > 0 ? 0.035 + ep.value * 0.0035 : 0; w = Math.min(w, (ad - A0) * 0.7); var E = {ad: ad, ae: ae, w: pose > 0.9 ? w : 0, m: m, x: x};
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "b", function(z){ Y.socle(z, -1.5, 1.5, -0.64, 0.64, {sol: dk ? "#dfe6ef" : "#eef2f7", ep: 0.13}); TY.forEach(function(r, j){ Y.poly(z, [[A0, LB[j] - 0.09, 0.002], [A1 + 0.06, LB[j] - 0.09, 0.002], [A1 + 0.06, LB[j] + 0.09, 0.002], [A0, LB[j] + 0.09, 0.002]], r[3], dk ? 0.26 : 0.13); });
          Y.poly(z, [[A0, 0.555, 0.003], [A1 + 0.06, 0.555, 0.003], [A1 + 0.06, 0.625, 0.003], [A0, 0.625, 0.003]], dk ? "#8fa5c4" : "#c3cedb"); [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 200, 300, 400, 500].forEach(function(q){ var a = pos(q), g = q === 1 || q === 10 || q === 100 || q === 500; Y.poly(z, [[a - 0.005, g ? 0.555 : 0.59, 0.004], [a + 0.005, g ? 0.555 : 0.59, 0.004], [a + 0.005, 0.625, 0.004], [a - 0.005, 0.625, 0.004]], dk ? "#0f1b2e" : "#33455f"); }); });
        source(ctx, Y, dk); flux(ctx, Y, E, 0); if (w > 0 && pose > 0.01){ ctx.save(); ctx.globalAlpha *= D.clamp(pose * 1.5, 0, 1); ecran(ctx, Y, ae, w, m, (1 - pose) * 0.6, dk); ctx.restore(); } flux(ctx, Y, E, 1); flux(ctx, Y, E, 2); detecteur(ctx, Y, ad, P, dk); });
      /* lettres des trois sources, graduations, étiquettes */
      G.s = []; TY.forEach(function(r, j){ var p = Y.I(A0 - 0.02, LB[j], 0.60), sel = !on && j === j0; D.raw(ctx, function(){ D.disc(ctx, p[0], p[1], sel ? 14.5 : 12.5, "#ffffff"); D.disc(ctx, p[0], p[1], sel ? 12.5 : 11, r[3]); }); D.raw(ctx, function(){ D.T(ctx, r[1], p[0], p[1] - 0.5, {s: 16, w: 800, c: "#ffffff"}); }); G.s.push([r[0], p[0], p[1]]); });
      [[1, "1 cm"], [10, "10 cm"], [100, "1 m"], [500, "5 m"]].forEach(function(q){ var p = Y.I(pos(q[0]), 0.66, -0.13), z0 = Y.I(0, 0, 0), z1 = Y.I(0, 1, 0), L = Math.hypot(z1[0] - z0[0], z1[1] - z0[1]); D.T(ctx, q[1], p[0] + (z1[0] - z0[0]) / L * 20, p[1] + (z1[1] - z0[1]) / L * 14 + 5, {s: 13.5, w: 800, c: INK}); });
      var pres = ad < 0.15; if (w > 0 && pose > 0.9 && !pres){ var pe = Y.I(ae, -0.2, 0.45); Q.tag(ctx, pe[0] + (mob ? (ad < 0.5 ? 44 : 16) : 26), pe[1] - (mob ? 36 : 44), [[m.n + " " + ep.value + " mm", INK, mob ? 14 : 15.5]], pe[0], pe[1] - 2, W); }
      var pd = Y.I(ad + 0.16, -0.5, 0.40); if (pres && w > 0 && pose > 0.9) Q.tag(ctx, pd[0] + (mob ? 84 : 112), pd[1] + 10, [[m.n + " " + ep.value + " mm", INK, mob ? 14 : 15.5], ["puis détecteur", INK, mob ? 13.5 : 14.5]], pd[0] + 3, pd[1] + 4, W); else Q.tag(ctx, Math.min(pd[0] + 6, W - 66), pd[1] - (mob ? 30 : 34), [["détecteur", INK, mob ? 13.5 : 14.5]], pd[0], pd[1] - 2, W);
      var pp = G.p = Y.I(ad + 0.08, 0.59, 0.01); if (!on && !SFA.studio) D.appel(ctx, pp[0], pp[1], 9, BE, T0); D.dot(ctx, pp[0], pp[1], BE, 7.5); if (!SFA.studio) orb.conseil(ctx, mob ? 92 : 100, cy - 20, T0);
      /* ---- carte : ce qui arrive ---- */
      var x0 = 14, w0 = W - 28; Q.carte(ctx, x0, cy, w0, H - cy - 14); D.T(ctx, on ? "ce qui arrive au détecteur" : mob ? "ce qui arrive (sans compter 1/d²)" : "part qui arrive au détecteur (hors effet de la distance)", x0 + 16, cy + 21, {s: 14, w: 800, c: INK, a: "left"}); var vu = [3.2, 8.8, 15], bx = x0 + (mob ? 100 : 110), bw = w0 - (bx - x0) - (mob ? 72 : 88);
      TY.forEach(function(r, j){ var y = cy + 58 + j * 42, ca = on && t < vu[j], sel = !on && j === j0, v = ca ? 0 : P[j] * (on ? D.ease(D.u(t, vu[j], vu[j] + 0.5)) : 1); if (sel) D.raw(ctx, function(){ D.rr(ctx, x0 + 7, y - 18, w0 - 14, 36, 9); ctx.fillStyle = D.rgba(r[3], dk ? 0.22 : 0.09); ctx.fill(); }); D.T(ctx, r[1], x0 + 24, y, {s: 19, w: 800, c: r[3]}); D.T(ctx, r[2], x0 + 38, y + 0.5, {s: 14.5, w: 800, c: INK, a: "left"});
        D.raw(ctx, function(){ D.rr(ctx, bx, y - 10, bw, 20, 6); ctx.fillStyle = dk ? "#24344f" : "#e6ecf3"; ctx.fill(); if (v > 0){ ctx.save(); D.rr(ctx, bx, y - 10, bw, 20, 6); ctx.clip(); ctx.fillStyle = dk ? D.shade(r[3], 0.2) : r[3]; ctx.fillRect(bx, y - 10, Math.max(2, bw * v), 20); ctx.restore(); } }); D.T(ctx, ca ? "?" : pc(P[j]), x0 + w0 - 16, y + 0.5, {s: mob ? 17 : 19, w: 800, c: ca ? D.MUT : r[3], a: "right"}); });
      V.end();
      var cg = on && t < 15; ro.set(0, cg ? "?" : pc(TR[j0])); ro.set(1, cg ? "?" : air[j0] ? (rel > 1.001 ? D.fx(rel, rel < 10 ? 1 : 0) + " fois la référence" : D.nz(rel * 100, rel < 0.01 ? 2 : rel < 0.1 ? 1 : 0) + " % de la référence") : "0 % (portée dépassée)"); ro.set(2, cg ? "?" : dz(dose)); ro.set(3, j0 === 2 ? D.nz(Math.log(2) / (m.mu * m.rho) * 10, 1) + " mm " + (/^[aeiou]/.test(m.n) ? "d'" : "de ") + m.n : "pour γ seulement");
      nt(on ? "Un écran n'arrête pas tous les rayonnements de la même façon. Référence des cases : 100 µSv/h à 1 m, sans écran." : j0 === 0 ? "α : une simple feuille suffit, et 4 cm d'air aussi. Le danger vient d'une source avalée ou respirée." : j0 === 1 ? "β : portée ≈ 0,54 g/cm² divisée par la masse volumique, soit 2 mm d'aluminium. Dans l'air, environ 4,5 m." : "γ : jamais complètement arrêté. Deux fois plus loin : dose divisée par 4. Pour comparer, une radio du thorax : environ 20 µSv."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c09-rayonnements> */

