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
/* Chapitre 10 · Physique et santé ; climat et énergie */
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
/* <v8 p6-c10-echographie> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un bloc de tissus coupé net sous la sonde ; l'ultrason descend, son écho remonte, le signal et l'image se tracent */
var Q = D.Q, H = 620, BL = "#1f66c9", VE = "#0f7a5c", RO = "#c8372d", INK = "#10305c";
SFA.sim({
  id: "p6-c10-echographie", ch: "c10", tag: "Imagerie",
  titre: "Échographie : temps d'écho, fréquence et profondeur",
  resume: "Un ultrason part, se réfléchit sur une interface et revient : d = v·t/2. Fréquence plus haute = image plus fine, mais portée plus courte.",
  but: "Une impulsion descend sous la sonde, se réfléchit sur l'interface et remonte. Glisse le point bleu pour changer la profondeur de l'interface, choisis ce qui est derrière, la fréquence et le gel de contact. Lis le temps d'écho, le niveau de l'écho (dB) et regarde l'image obtenue. Glisse la maquette pour la tourner.",
  aRetenir: "L'échographie utilise des ultrasons (f > 20 kHz, typiquement 2 à 15 MHz), pas des rayons. La profondeur se déduit du temps d'écho : d = v·t/2, avec v ≈ 1 540 m/s dans les tissus mous. Une interface réfléchit d'autant plus que les impédances acoustiques Z = ρ·v diffèrent. La résolution est de l'ordre de λ = v/f : une fréquence plus élevée donne une image plus fine, mais l'atténuation (≈ 0,5 dB par cm et par MHz dans chaque sens) limite la profondeur.",
  piege: "L'échographie n'utilise ni rayons X ni rayonnement ionisant : ce sont des ondes mécaniques. Sans gel, l'air entre la sonde et la peau réfléchit presque tout : on ne voit rien. L'os et les poumons (air) bloquent les ultrasons. Le temps mesuré est celui de l'aller-retour : n'oublie pas de diviser par 2. Valeurs d'ordre de grandeur (milieu homogène, interface plane) ; trajet très ralenti.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 24.5, T0 = 0, t1 = 0, G = {}, orb = Q.orbite(c), drag = false, VS = 1540, Z1 = 1.63, VA = 5.5, THR = -90, dd = 8;
    var d = k.slider("Profondeur de l'interface", 1, 20, 0.5, 8, "cm", stop), tg = k.select("Ce qui est derrière l'interface", [["gr", "Graisse (Z = 1,38)"], ["mu", "Muscle (Z = 1,70)"], ["os", "Os (Z = 7,8)"], ["ai", "Air / poumon (Z = 0,0004)"]], "gr", stop), f = k.slider("Fréquence de la sonde", 1, 15, 0.5, 5, "MHz", stop), gel = k.toggle("Gel de contact", true, stop);
    k.button("Chercher l'image la plus fine", function(){ stop(); gel.set(true); var q = 1, z; for (z = 1; z <= 15; z += 0.5) if (niveau(+d.value, z, tg.value, true) > THR) q = z; f.set(q); }, true);
    var demo = D.demo(k, function(){ tg.set("gr"); f.set(5); gel.set(true); orb.remet(); drive(0); }), ro = k.readouts(["Temps d'écho t = 2d/v", "Longueur d'onde (finesse)", "Réflexion R de l'interface", "Niveau de l'écho reçu"]), nt = D.note(k);
    var ZZ = {gr: 1.38, mu: 1.70, os: 7.8, ai: 0.0004}, NOM = {gr: "graisse", mu: "muscle", os: "os", ai: "air"}, COL = {gr: ["#f8e3a0", "#eecb6a", "#dcb450"], mu: ["#d98380", "#b9504f", "#a34342"], os: ["#f7f3e8", "#e2dac6", "#cfc5ad"], ai: ["#eef6fc", "#d3e6f5", "#bdd7eb"]};
    function stop(){ if (demo.on) demo.stop(); t1 = 0; }
    function refl(q){ return Math.pow((ZZ[q] - Z1) / (ZZ[q] + Z1), 2); }
    function niveau(p, ff, q, g){ return 10 * Math.log10(refl(q)) - ff * p - (g ? 0 : 60); }
    /* ---- démo : trajet parcouru (cm) à l'instant t, et profondeur ---- */
    var TR = [[0.35, 8], [3.35, 8], [11.4, 12]];
    function trajet(t){ var r = null; TR.forEach(function(q){ if (t >= q[0]) r = (t - q[0]) * VA; }); return r; }
    function drive(t){ dd = t < 10 ? 8 : D.lerp(8, 12, D.ease(D.u(t, 10, 11.2))); d.set(Math.round(dd * 2) / 2); }
    var TI = [[0, "Comment voir sous la peau ?"],
      [3.3, [["Un ultrason", BL], [" descend"]]],
      [4.85, [["Son écho", VE], [" remonte"]]],
      [6.4, [["Retour après "], ["104 µs", VE], [" : 8 cm"]]],
      [10, "Et un obstacle plus profond ?"],
      [15.85, [["156 µs", VE], [" : il est à 12 cm"]]],
      [19.8, [["En chronométrant "], ["l'écho", VE]], ["profondeur = vitesse × durée ÷ 2"]]];
    /* ---- géométrie : profondeur 0 en haut du bloc, 20 cm en bas ---- */
    var A = 1.15, B = 0.42, ZT = 1.40; function zp(p){ return ZT * (1 - p / 20); }
    c.pointer(function(type, q){ var p = V.pt(q), Y = G.Y; if (!Y) return; var e = G.p, h = e && Math.hypot(p.x - e[0], p.y - e[1]) < 26; if (orb.geste(type, p, h || p.y > G.cy)) return; if (type === "move"){ c.cv.style.cursor = h ? "ns-resize" : p.y < G.cy ? "grab" : "default"; return; }
      if (type === "down" && h){ stop(); drag = true; } if (drag && type === "drag"){ var z0 = Y.I(A, B, ZT)[1], z1 = Y.I(A, B, 0)[1]; d.set(D.clamp(Math.round((p.y - z0) / (z1 - z0) * 40) / 2, 1, 20)); t1 = 0; } if (type === "up") drag = false; render(); });
    function hz(i){ var s = Math.sin(i * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); }
    /* texture dessinée sur les deux faces coupées, entre les profondeurs p0 et p1 */
    function texture(ctx, Y, q, p0, p1, dk){ var i; [[[-A, B, 0], [1, 0, 0], 2 * A, 11], [[A, B, 0], [0, -1, 0], 2 * B, 71]].forEach(function(F){ Y.plan(ctx, [F[0][0], F[0][1], ZT], F[1], [0, 0, -1], function(x){ x.save(); x.beginPath(); x.rect(0, p0 * ZT / 20, F[2], (p1 - p0) * ZT / 20); x.clip(); x.lineWidth = 0.012; x.lineCap = "round";
        if (q === "t"){ x.strokeStyle = "rgba(160,62,58,.30)"; for (i = 0; i < 46; i++){ var u = hz(i + F[3]) * F[2], v = (i % 23 + hz(i + 50 + F[3])) / 23 * ZT; x.beginPath(); x.moveTo(u, v); x.quadraticCurveTo(u + 0.09, v - 0.03, u + 0.18, v + 0.005); x.stroke(); } }
        else if (q === "gr"){ for (i = 0; i < 150; i++){ x.beginPath(); x.ellipse((i % 25 + hz(i + F[3]) * 0.5) / 25 * 2.8, (Math.floor(i / 25) + 0.5 + hz(i + 9) * 0.4) / 6 * ZT, 0.050, 0.055 + 0.03 * hz(i), 0.3, 0, 6.2832); x.strokeStyle = "rgba(168,118,20,.34)"; x.stroke(); } }
        else if (q === "mu"){ x.strokeStyle = "rgba(110,20,24,.38)"; for (i = 0; i < 30; i++){ var y = i / 30 * ZT; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(F[2] * 0.3, y + 0.035, F[2] * 0.6, y - 0.035, F[2], y + 0.01); x.stroke(); } }
        else if (q === "os"){ for (i = 0; i < 120; i++){ x.beginPath(); x.ellipse(hz(i + F[3]) * F[2], p0 * ZT / 20 + 0.07 + hz(i + 200) * ZT, 0.022 + 0.02 * hz(i + 5), 0.016 + 0.012 * hz(i + 8), hz(i) * 3, 0, 6.2832); x.fillStyle = "rgba(140,118,80,.36)"; x.fill(); } }
        else { for (i = 0; i < 130; i++){ x.beginPath(); x.arc((i % 22 + hz(i + F[3]) * 0.6) / 22 * 2.8, (Math.floor(i / 22) + hz(i + 30) * 0.8) / 6 * ZT + 0.05, 0.045 + 0.03 * hz(i), 0, 6.2832); x.strokeStyle = "rgba(70,120,165,.38)"; x.stroke(); } }
        x.restore(); }); }); }
    function couche(ctx, Y, p0, p1, C, dk){ if (p1 - p0 < 0.01) return; Y.boite(ctx, -A, -B, zp(p1), 2 * A, 2 * B, zp(p0) - zp(p1), dk ? C.map(function(q){ return D.shade(q, -0.2); }) : C); }
    /* front d'onde dans le plan de coupe : p = profondeur, s = sens (1 descend, -1 remonte) */
    function front(ctx, Y, p, s, col, al, w){ if (al <= 0.01) return; var P = [], i, e = 0.30 + p * 0.018; for (i = -10; i <= 10; i++){ var u = i / 10, q = Y.I(u * e, B + 0.002, zp(p) + s * 0.075 * u * u); P.push(q); } ctx.save(); ctx.globalAlpha *= al; D.line(ctx, P, "rgba(255,255,255,.75)", w + 3); D.line(ctx, P, col, w); ctx.restore(); }
    function train(ctx, Y, p, s, col, al, pas, lim){ for (var i = 0; i < 4; i++){ var q = p - s * i * pas; if (q < 0.1 || (s > 0 ? q > lim[1] || q < lim[0] : q > lim[1])) continue; front(ctx, Y, q, s, col, al * (1 - i * 0.2), 4.6 - i * 0.5); } }
    function sonde(ctx, Y, dk){ var g = dk ? ["#c9d6ea", "#7e93b3", "#64799a"] : ["#ffffff", "#dfe6ef", "#c3cddb"], i, P = [[0, B - 0.15, ZT + 0.68], [0.05, 0.20, ZT + 0.80], [0.27, 0.02, ZT + 0.66], [0.52, -0.22, ZT + 0.22], [0.68, -B, ZT + 0.01]], L = []; for (i = 0; i <= 24; i++){ var u = i / 24 * (P.length - 1), j = Math.min(P.length - 2, Math.floor(u)), v = u - j, a = P[Math.max(0, j - 1)], b = P[j], e = P[j + 1], h = P[Math.min(P.length - 1, j + 2)], R = [0, 1, 2].map(function(z){ return 0.5 * (2 * b[z] + (e[z] - a[z]) * v + (2 * a[z] - 5 * b[z] + 4 * e[z] - h[z]) * v * v + (3 * b[z] - a[z] - 3 * e[z] + h[z]) * v * v * v); }); L.push(Y.I(R[0], R[1], R[2])); } D.line(ctx, L, dk ? "#51647f" : "#3b4a60", Y.S * 0.05);
      if (gel.value) Y.boite(ctx, -0.38, B - 0.33, ZT, 0.76, 0.33, 0.045, dk ? ["#8fd0f0", "#4f9fca", "#3f8ab5"] : ["#c9ecfb", "#8ed1f0", "#74c0e4"]);
      /* corps évasé : contour de la face coupée, poussé vers l'arrière */
      var z = ZT + 0.045, b1 = B - 0.01, b2 = B - 0.29, CT = [[0.33, 0], [0.33, 0.07], [0.31, 0.16], [0.20, 0.27], [0.15, 0.36], [0.14, 0.62], [0.10, 0.67]], F = CT.map(function(q){ return [q[0], b1, z + q[1]]; }).concat(CT.slice().reverse().map(function(q){ return [-q[0], b1, z + q[1]]; }));
      for (i = 0; i < CT.length - 1; i++) Y.poly(ctx, [[CT[i][0], b1, z + CT[i][1]], [CT[i + 1][0], b1, z + CT[i + 1][1]], [CT[i + 1][0], b2, z + CT[i + 1][1]], [CT[i][0], b2, z + CT[i][1]]], i === 0 ? (dk ? "#22324c" : "#33425a") : i === 2 || i === 3 || i === 5 ? g[0] : g[2]); Y.poly(ctx, [[-0.10, b1, z + 0.67], [0.10, b1, z + 0.67], [0.10, b2, z + 0.67], [-0.10, b2, z + 0.67]], g[0]);
      Y.poly(ctx, F, g[1]); Y.poly(ctx, [[-0.33, b1, z], [0.33, b1, z], [0.33, b1, z + 0.07], [-0.33, b1, z + 0.07]], dk ? "#33455f" : "#4a5a72"); Y.poly(ctx, [[-0.055, b1, z + 0.42], [0.055, b1, z + 0.42], [0.055, b1, z + 0.48], [-0.055, b1, z + 0.48]], BL); D.line(ctx, [Y.I(-0.15, b1, z + 0.36), Y.I(0.15, b1, z + 0.36)], dk ? "#5b7196" : "#b3bfcd", 1.3); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx); if (!on) dd = +d.value; var q = tg.value, F = +f.value, R = refl(q), lev = niveau(dd, F, q, gel.value), vu = lev > THR, te = 2 * dd / 100 / VS * 1e6, lam = VS / (F * 1e6) * 1000;
      /* trajet : 0 à d descend, d à 2d remonte */
      var tr, fait; if (on){ tr = trajet(t); fait = tr !== null && tr >= 2 * dd - 0.01 && !(t >= 10 && t < 11.4); if (t >= 10 && t < 11.4) tr = null; } else { var per = 2 * dd / VA + 1.3; tr = (t1 % per) * VA; fait = t1 >= 2 * dd / VA; }
      var cache = on && t < 6.4, secret = on && (t < 6.4 || t >= 10 && t < 15.85);
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, !gel.value ? [["Sans gel : "], ["pas d'écho", RO]] : !vu ? [["Écho "], ["trop faible", RO]] : [["Écho après "], [D.fx(te, 0) + " µs", VE]], !gel.value ? ["l'air sous la sonde renvoie presque tout"] : !vu ? ["baisse la fréquence ou rapproche l'interface"] : ["1 540 m/s × " + D.fx(te, 0) + " µs ÷ 2 ≈ " + D.nz(dd, 1) + " cm", D.fx(te, 0) + " µs aller-retour : " + D.nz(dd, 1) + " cm"]);
      var cy = G.cy = 440, SS = Math.min(W / 3.5, 109), Y = G.Y = Q.cadre(SS, W * 0.5 + (mob ? 15 : 0), cy - 14 - 0.94 * SS, dk, orb, [[-1.19, 0.46, 0], [1.19, -0.46, 0], [-1.19, -0.46, ZT], [1.19, 0.46, -0.12], [0, B - 0.2, ZT + 0.84]], W, 80, cy - 8, mob ? 44 : 50);
      Q.scene(ctx, function(){ Y.socle(ctx, -A - 0.02, A + 0.02, -B - 0.02, B + 0.02, {sol: dk ? "#dfe6ef" : "#eef2f7", ep: 0.10});
        var C0 = ["#f7cdbb", "#eba48f", "#d98d78"]; couche(ctx, Y, dd, 20, COL[q], dk); texture(ctx, Y, q, dd, 20, dk); couche(ctx, Y, 0.55, dd, C0, dk); texture(ctx, Y, "t", 0.55, dd, dk); couche(ctx, Y, 0, 0.55, ["#fbe3d4", "#f2c3a8", "#e2ab8e"], dk);
        /* interface */
        D.line(ctx, [Y.I(-A, B, zp(dd)), Y.I(A, B, zp(dd)), Y.I(A, -B, zp(dd))], dk ? "#ffffff" : "#5b2a22", 2.2);
        /* règle de profondeur, gravée au bord gauche de la coupe */
        for (var g = 0; g <= 20; g++) D.line(ctx, [Y.I(-A, B, zp(g)), Y.I(-A + (g % 5 ? 0.045 : 0.10), B, zp(g))], "rgba(40,20,16,.75)", g % 5 ? 1 : 1.8);
        /* ultrason */
        var pas = Math.max(0.8, lam * 2.4); if (tr !== null){ var ab = gel.value ? 1 : 0.22; if (tr < dd + 4 * pas) train(ctx, Y, tr, 1, BL, ab, pas, [0, dd]); if (tr > dd){ var tm = (1 - R) * (q === "ai" ? 0 : q === "os" ? 0.45 : 0.55) * ab; train(ctx, Y, tr, 1, BL, tm * D.clamp(1 - (tr - dd) / 9, 0, 1), pas, [dd, 20]); var pr = 2 * dd - tr; if (pr > -4 * pas) train(ctx, Y, pr, -1, VE, vu ? D.clamp(0.45 + (lev + 90) / 90, 0.45, 1) : 0.10, pas, [0, dd]); } }
        sonde(ctx, Y, dk); });
      [0, 5, 10, 15, 20].forEach(function(g){ var p = Y.I(-A, B, zp(g)); D.T(ctx, g + (g === 0 || g === 20 && !mob ? " cm" : ""), p[0] - 8, p[1] + (g === 0 ? -4 : g === 20 ? -3 : 0), {s: 13.5, w: 800, c: INK, a: "right"}); });
      var pp = G.p = Y.I(A, B, zp(dd)); if (!on && !SFA.studio) D.appel(ctx, pp[0], pp[1], 9, BL, T0); D.dot(ctx, pp[0], pp[1], BL, 7.5);
      var pt = Y.I(A, -B * 0.1, zp(dd) - 0.14), haut = pp[1] > cy - 60; Q.tag(ctx, pp[0] + (mob ? 50 : 84), pp[1] + (haut ? -50 : mob ? 42 : 38), [[secret ? "? cm" : D.nz(Math.round(dd * 2) / 2, 1) + " cm", BL, mob ? 15 : 17], ["derrière : " + NOM[q], INK, mob ? 13 : 14]], pp[0] + 9, pp[1] + (haut ? -4 : 4), W);
      if (!SFA.studio) orb.conseil(ctx, mob ? 92 : 100, cy - 16, T0);
      /* ---- carte : signal reçu, puis image ---- */
      var x0 = 14, w0 = W - 28, iw = mob ? 74 : 116, xi = x0 + w0 - iw - 14, yi = cy + 32, hi = H - 14 - yi - 14; Q.carte(ctx, x0, cy, w0, H - cy - 14); D.T(ctx, "signal reçu par la sonde", x0 + 14, cy + 18, {s: 14, w: 800, c: INK, a: "left"}); D.T(ctx, "image", xi + iw / 2, cy + 18, {s: 14, w: 800, c: INK});
      var X0 = x0 + 18, X1 = xi - 20, yb = H - 42, ym = (yi + yb) / 2 - 2, ha = (yb - yi) / 2 - 4, tx = function(z){ return X0 + z / 280 * (X1 - X0); }; D.line(ctx, [[X0, yb], [X1, yb]], D.MUT, 1.4); [0, 100, 200].forEach(function(z){ D.line(ctx, [[tx(z), yb], [tx(z), yb + 4]], D.MUT, 1.4); D.T(ctx, "" + z, tx(z), yb + 14, {s: 13, w: 700, c: D.MUT}); }); D.T(ctx, "t (µs)", X1, yb + 14, {s: 13, w: 700, c: D.MUT, a: "right"});
      var tc = tr === null ? 0 : tr / (2 * dd) * te, lim = tr === null ? (on ? 0 : 280) : fait ? Math.min(280, on ? tc : 280) : on ? tc : t1 < 2 * dd / VA ? tc : 280, am = vu ? D.clamp((lev - THR) / 60, 0.12, 1) : 0, Pb = [], Pv = [], z; for (z = 0; z <= lim; z += 0.5){ var n = (hz(Math.floor(z * 2)) - 0.5) * 3.4, e1 = Math.exp(-Math.pow((z - 7) / 4.2, 2)) * Math.sin(z * 1.35) * ha, e2 = am * Math.exp(-Math.pow((z - te) / 5, 2)) * Math.sin((z - te) * 1.35 + 1.3) * ha, pt2 = [tx(z), ym - e1 - e2 - n]; if (z <= Math.max(te - 14, Math.min(te / 2, 14))) Pb.push(pt2); else { if (!Pv.length && Pb.length) Pv.push(Pb[Pb.length - 1]); Pv.push(pt2); } } if (Pb.length > 1) D.line(ctx, Pb, BL, 1.9); if (Pv.length > 1) D.line(ctx, Pv, vu ? VE : D.MUT, 2.1);
      if (tr !== null && tc < 280 && tc <= te + 2) D.line(ctx, [[tx(tc), yi], [tx(tc), yb]], D.rgba(D.dk(ctx) ? "#7db2ff" : BL, 0.5), 1.4);
      if (fait && vu && !cache) D.T(ctx, D.fx(te, 0) + " µs", D.clamp(tx(te), X0 + 30, X1 - 26), Math.max(yi + 4, ym - am * ha - 15), {s: mob ? 15 : 16, w: 800, c: VE, halo: true});
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, xi, yi, iw, hi, 7); ctx.fillStyle = "#070c15"; ctx.fill(); ctx.clip(); var lu = on ? tr === null ? 0 : D.clamp(tr / 2, 0, 20) : fait ? 20 : D.clamp(tr / 2, 0, 20), i; if (on && fait) lu = Math.min(20, tr / 2 + (tr / 2 - dd) * 4);
        for (i = 0; i < 420; i++){ var py = hz(i + 900), dp = py * 20; if (dp > lu) continue; var a = Math.pow(10, -F * dp * 0.5 / 30) * (gel.value ? 1 : 0.05) * (dp < dd ? 0.75 : q === "ai" || q === "os" ? 0.06 : 0.5) * (0.3 + 0.7 * hz(i + 400)); ctx.fillStyle = "rgba(205,216,232," + Math.min(0.95, a * 1.5) + ")"; ctx.fillRect(xi + hz(i) * iw, yi + py * hi, D.clamp(3.4 - F * 0.16, 1, 3.4), D.clamp(lam * 4, 1, 3.5)); }
        if (fait && vu){ var yy = yi + dd / 20 * hi, bl = D.clamp(lam * 9, 1.6, 9), gg = D.clamp(0.5 + (lev + 90) / 70, 0.5, 1); ctx.fillStyle = D.lin(ctx, 0, yy - bl, 0, yy + bl, [[0, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255," + gg + ")"], [1, "rgba(255,255,255,0)"]]); ctx.fillRect(xi, yy - bl, iw, 2 * bl); } ctx.restore(); });
      V.end();
      ro.set(0, secret ? "?" : "≈ " + D.nz(te, 0) + " µs"); ro.set(1, "≈ " + D.nz(lam, 2) + " mm"); ro.set(2, "≈ " + D.nz(R * 100, R < 0.01 ? 2 : 1) + " %"); ro.set(3, secret ? "?" : "≈ " + D.nz(lev, 1) + " dB");
      nt(!gel.value ? "Sans gel : l'air coincé entre la sonde et la peau réfléchit presque tout, l'écho est perdu dans le bruit." : !vu ? "Écho trop faible : diminue la fréquence (moins d'atténuation) ou rapproche l'interface." : q === "ai" ? "Presque tout est réfléchi : l'air et les poumons empêchent de voir derrière." : q === "os" ? "L'os réfléchit environ 43 % : écho net, mais on voit mal derrière lui." : on ? "Une petite partie de l'ultrason revient (en vert) ; le reste continue. Trajet très ralenti : en vrai, 104 millionièmes de seconde." : "Une fréquence plus haute affine l'image, mais l'écho s'affaiblit : seuil de détection ≈ −90 dB.", !gel.value || !vu ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag) t1 += dt; render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c10-echographie> */

/* <v8 p6-c10-radiographie> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré » : les rayons X traversent un genou vu en coupe ; le cliché montre la chair en gris et l'os en blanc */
var H = 620;
SFA.sim({
  id: "p6-c10-radiographie", ch: "c10", tag: "Imagerie",
  titre: "Radiographie : atténuation, énergie des rayons X et contraste",
  resume: "I = I₀·e^(−μ·x) : l'os absorbe plus que les tissus, surtout à basse énergie.",
  but: "Des rayons X traversent un genou (vu en coupe) posé sur le détecteur. Règle l'énergie, l'épaisseur de tissu et l'épaisseur d'os, puis prends la radio : l'os ressort en blanc, d'autant plus que le contraste est grand. Glisse la loupe sur le cliché pour lire la transmission de l'air, des tissus ou de l'os.",
  aRetenir: "Un faisceau de rayons X traversant une épaisseur x d'un matériau est atténué : I = I₀·e^(−μ·x). Le coefficient μ dépend du matériau (os > tissus mous > air) et de l'énergie des photons. À basse énergie (30 à 50 keV), l'os absorbe beaucoup plus que les tissus : fort contraste, mais le patient absorbe plus d'énergie. À haute énergie, le faisceau traverse mieux, au prix d'un contraste plus faible. La radiographie utilise un rayonnement ionisant : on applique le principe ALARA (dose aussi basse que raisonnablement possible).",
  piege: "Sur un cliché, une zone claire est une zone qui a reçu peu de rayons X : l'os « blanc » est l'os qui absorbe ; l'air, qui laisse tout passer, est noir. Les valeurs de μ sont tirées de tables usuelles (eau et os cortical) ; le modèle ignore la diffusion et le rayonnement secondaire et prend la même épaisseur de tissu partout. Cliché simulé : exposition réglée pour que les tissus soient gris foncé, la clarté de l'os traduit le contraste calculé.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 24.5, T0 = 9, G = {}, drag = false, dev = 1, flash = 0, lp = [0, 0.3], im = {};
    var BL = "#1f66c9", OR = "#b8560a", VE = "#0f7a5c", INK = D.INK, MU = D.MUT;
    var en = k.select("Énergie des rayons X", [["30", "30 keV"], ["40", "40 keV"], ["50", "50 keV"], ["60", "60 keV"], ["80", "80 keV"], ["100", "100 keV"]], "60", function(){ stop(); prise(); }), tis = k.slider("Épaisseur de tissus mous", 5, 25, 1, 15, "cm", stop), os = k.slider("Épaisseur d'os", 0, 4, 0.25, 2, "cm", stop);
    k.button("Prendre la radio", function(){ stop(); prise(); }, true);
    var demo = D.demo(k, function(){ tis.set(15); os.set(2); dev = 1; drive(0); }), ro = k.readouts(["Transmission : tissus seuls", "Transmission : tissus + os", "Contraste os / tissus", "Absorbé par les tissus"]), nt = D.note(k);
    var tab = {"30": [0.3756, 1.331], "40": [0.2683, 0.6655], "50": [0.2269, 0.4242], "60": [0.2059, 0.3148], "80": [0.1837, 0.2229], "100": [0.1707, 0.1855]}, RHOB = 1.92;
    function stop(){ demo.stop(); } function prise(){ dev = 0; flash = 1; }
    function tr(e, x, o){ var t = tab[e]; return {m1: t[0], m2: t[1] * RHOB, a: Math.exp(-t[0] * x), b: Math.exp(-t[0] * (x - o) - t[1] * RHOB * o)}; }
    /* pourcentage à deux chiffres utiles ; très petit : puissance de dix */
    function pc(v, html){ var p = v * 100, e; if (p >= 99.95) return "100 %"; if (p >= 0.01){ e = Math.max(0, 1 - Math.floor(Math.log10(p))); return D.fx(+p.toPrecision(2), Math.min(e, 3)) + " %"; } e = Math.floor(Math.log10(p)); var m = D.fx(+(p / Math.pow(10, e)).toPrecision(2), 1), x = "−" + Math.abs(e); return m + "·10" + (html ? "<sup>" + x + "</sup>" : "^{" + x + "}") + " %"; }
    /* ---- démo ---- */
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ en.set(t >= 13.2 && t < 19 ? "100" : "60"); lp = [va(t, [[0, 0.0], [2.4, 0.0], [3.2, -0.50], [7, -0.50], [8, 0.0]]), va(t, [[0, 0.28], [2.4, 0.28], [3.2, 0.42], [7, 0.42], [8, 0.28]])]; }
    var TI = [[0, "Pourquoi l'os est-il blanc ?"],
      [3.2, [["Chair : "], ["4,6 %", BL], [" des rayons X passent"]]],
      [7, "Et à travers l'os ?"],
      [8.4, [["Os : "], ["2,1 %", BL], [", deux fois moins"]]],
      [12.4, "Des rayons X plus énergiques"],
      [14.6, "L'os devient moins blanc", ["31 % d'écart entre l'os et la chair, au lieu de 55 %", "31 % d'écart au lieu de 55 %"]],
      [19, "L'os arrête plus de rayons X", ["la plaque en reçoit moins : la zone reste blanche", "moins de rayons reçus : zone blanche"]]];
    /* ---- anatomie du genou vu de face, en unités de demi-largeur ---- */
    var FEM = new Path2D("M-.17 -2 L-.17 -.2 C-.17 .2 -.21 .38 -.36 .52 C-.47 .62 -.46 .82 -.27 .84 C-.14 .85 -.11 .75 0 .74 C.11 .75 .14 .85 .27 .84 C.46 .82 .47 .62 .36 .52 C.21 .38 .17 .2 .17 -.2 L.17 -2 Z"), TIB = new Path2D("M-.41 .94 C-.27 .90 -.12 .94 -.07 .87 L0 .91 L.07 .87 C.12 .94 .27 .90 .41 .94 C.45 1.06 .24 1.17 .18 1.36 L.14 2 L.14 3.4 L-.14 3.4 L-.14 2 L-.18 1.36 C-.24 1.17 -.45 1.06 -.41 .94 Z"), FIB = new Path2D("M.37 1.05 C.41 1.0 .50 1.03 .50 1.12 C.50 1.22 .445 1.28 .44 1.42 L.42 3.4 L.345 3.4 L.36 1.42 C.36 1.3 .33 1.12 .37 1.05 Z"), ROT = new Path2D("M0 .33 C.13 .33 .19 .42 .17 .51 C.15 .60 .06 .67 0 .67 C-.06 .67 -.15 .60 -.17 .51 C-.19 .42 -.13 .33 0 .33 Z"), TIS = new Path2D("M-.74 -2 L-.72 -.4 C-.70 .1 -.60 .45 -.60 .78 C-.60 1.02 -.66 1.2 -.66 1.5 C-.66 2 -.56 2.6 -.54 3.4 L.54 3.4 C.56 2.6 .64 2 .65 1.5 C.66 1.2 .60 1.02 .60 .78 C.60 .45 .70 .1 .72 -.4 L.74 -2 Z"), px = document.createElement("canvas").getContext("2d");
    function zone(u, v){ if (+os.value > 0 && [FEM, TIB, FIB].some(function(q){ return px.isPointInPath(q, u, v); })) return 2; return px.isPointInPath(TIS, u, v) ? 1 : 0; }
    function gris(v){ var g = Math.round(8 + 244 * D.clamp(v, 0, 1)); return "rgb(" + g + "," + Math.min(255, g + 1) + "," + Math.min(255, g + 5) + ")"; }
    function hz(i, j){ var s = Math.sin(i * 127.1 + (j || 0) * 311.7) * 43758.5453; return s - Math.floor(s); }
    /* cliché calculé hors écran, refait seulement quand les gris changent */
    function cliche(w, h, f, gT, gB, o){ var q = [Math.round(w), Math.round(h), f.toFixed(2), gT.toFixed(3), gB.toFixed(3), o > 0].join(); if (im.q === q) return im.cv; var cv = im.cv || document.createElement("canvas"); cv.width = Math.round(w * f); cv.height = Math.round(h * f); var x = cv.getContext("2d"), U = w / 1.56, i; x.fillStyle = gris(0); x.fillRect(0, 0, cv.width, cv.height); x.setTransform(U * f, 0, 0, U * f, w / 2 * f, (h / 2 - 0.72 * U) * f);
      x.save(); x.filter = "blur(" + (1.6 * f).toFixed(1) + "px)"; x.fillStyle = gris(gT); x.fill(TIS); x.filter = "none"; x.clip(TIS); x.filter = "blur(" + (7 * f).toFixed(1) + "px)"; x.strokeStyle = gris(gT * 0.35); x.lineWidth = 0.10; x.stroke(TIS); x.restore();
      if (o > 0){ [FIB, TIB, FEM].forEach(function(P){ x.save(); x.filter = "blur(" + (0.9 * f).toFixed(1) + "px)"; x.fillStyle = gris(D.lerp(gT, gB, 0.80)); x.fill(P); x.filter = "none"; x.clip(P); x.filter = "blur(" + (2.4 * f).toFixed(1) + "px)"; x.strokeStyle = gris(gB); x.lineWidth = 0.085; x.stroke(P); x.filter = "none"; x.strokeStyle = gris(gB); x.globalAlpha = 0.14; x.lineWidth = 0.008; for (i = 0; i < 46; i++){ var u = (hz(i) - 0.5) * 0.9, v = 0.3 + hz(i, 2) * 1.0; x.beginPath(); x.moveTo(u, v); x.quadraticCurveTo(u + 0.03, v + 0.08, u - 0.01, v + 0.17); x.stroke(); } x.restore(); }); x.save(); x.filter = "blur(" + (1.6 * f).toFixed(1) + "px)"; x.globalAlpha = 0.34; x.fillStyle = gris(gB + (1 - gB) * 0.5); x.fill(ROT); x.restore(); }
      x.setTransform(f, 0, 0, f, 0, 0); for (i = 0; i < 900; i++){ x.fillStyle = hz(i, 5) > 0.5 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.08)"; x.fillRect(hz(i) * w, hz(i, 3) * h, 1.4, 1.4); } im.q = q; im.cv = cv; return cv; }
    /* ---- geste : la loupe sur le cliché ---- */
    c.pointer(function(type, q){ var p = V.pt(q), g = G.r, h = g && p.x > g[0] && p.x < g[0] + g[2] && p.y > g[1] && p.y < g[1] + g[3]; if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; } if (type === "down" && h){ stop(); drag = true; } if (drag && (type === "down" || type === "drag")){ var U = g[2] / 1.56; lp = [D.clamp((p.x - g[0] - g[2] / 2) / U, -0.74, 0.74), D.clamp((p.y - g[1] - g[3] / 2) / U + 0.72, 0.72 - g[3] / 2 / U + 0.08, 0.72 + g[3] / 2 / U - 0.08)]; render(); } if (type === "up") drag = false; });
    function tete(ctx, W, big, small, al){ if (small) return D.head(ctx, W, big, small, null, al); var s = W < 420 ? 23 : 27, B = typeof big === "string" ? [[big]] : big; D.card(ctx, 10, 10, W - 20, 72); while (s > 15 && D.segW(ctx, B, s) > W - 48) s -= 0.5; ctx.save(); ctx.globalAlpha *= al; D.seg(ctx, B, 24, 47, s, "left"); ctx.restore(); }
    /* ---- dessins ---- */
    function tube(ctx, x, y, w, dk){ var h = w * 0.34, g = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#aebfd8"], [0.45, "#6f84a5"], [1, "#3f5170"]] : [[0, "#ffffff"], [0.45, "#dde4ec"], [1, "#9aa7b8"]]); ctx.fillStyle = dk ? "#51647f" : "#9aa7b8"; ctx.fillRect(x - 6, y - 12, 12, 16); ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; D.rr(ctx, x - w / 2, y, w, h, h * 0.42); ctx.fillStyle = g; ctx.fill(); ctx.restore(); [-1, 1].forEach(function(s){ D.rr(ctx, x + s * w * 0.44 - 5, y + h * 0.14, 10, h * 0.72, 3); ctx.fillStyle = dk ? "#33455f" : "#5f6f86"; ctx.fill(); });
      ctx.beginPath(); ctx.moveTo(x - w * 0.17, y + h); ctx.lineTo(x + w * 0.17, y + h); ctx.lineTo(x + w * 0.125, y + h * 1.42); ctx.lineTo(x - w * 0.125, y + h * 1.42); ctx.closePath(); ctx.fillStyle = dk ? "#33455f" : "#56657b"; ctx.fill(); return y + h * 1.42; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), e = en.value, x = +tis.value, o = +os.value, T = tr(e, x, o), ct = 1 - T.b / T.a, zo = zone(lp[0], lp[1]), i;
      if (on) tete(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else { var vz = zo === 2 ? T.b : zo === 1 ? T.a : 1; tete(ctx, W, [[zo === 2 ? "Os : " : zo === 1 ? "Chair : " : "Air : "], [pc(vz), BL], [mob ? " passent" : " des rayons X passent"]], o === 0 ? ["sans os, aucun contraste sur le cliché", "sans os, aucun contraste"] : ["à " + e + " keV, l'os en laisse passer " + D.fx(ct * 100, 0) + " % de moins que la chair", "contraste os / chair : " + D.fx(ct * 100, 0) + " %"], 1); }
      /* ---- à gauche : le tube, le faisceau, le genou en coupe, la plaque ---- */
      var xl = 10, wl = mob ? W * 0.52 : W * 0.53, cx = xl + wl * (mob ? 0.60 : 0.58), yp = 386, tw = mob ? 96 : 138, ps = Math.min(10.4, 205 / x), hs = x * ps, sw = mob ? 118 : 184, y1 = yp - hs, ho = o * ps, wo = mob ? 42 : 62, ym = yp - hs / 2, yt = 104; D.card(ctx, xl, 92, wl, 332);
      D.raw(ctx, function(){ var yc = yt + tw * 0.34 * 1.42, bw = sw * 0.30, b0 = tw * 0.105;
        /* plaque : elle prend les gris du cliché */
        var gT = 0.2 + 0.25 * Math.min(1, -Math.log(T.a) / Math.LN10 / 3), gB = gT + (1 - gT) * Math.pow(Math.max(0, ct), 0.7); G.g = [gT, gB]; D.rr(ctx, cx - sw / 2 - 6, yp + 1, sw + 12, 19, 4); ctx.fillStyle = dk ? "#51647f" : "#8593a6"; ctx.fill(); var pr = D.lerp(0, 1, dev); ctx.fillStyle = gris(0.03); ctx.fillRect(cx - sw / 2, yp + 4, sw, 12); ctx.fillStyle = gris(gT * pr); ctx.fillRect(cx - bw, yp + 4, bw * 2, 12); if (o > 0){ ctx.fillStyle = D.lin(ctx, cx - wo / 2 - 3, 0, cx + wo / 2 + 3, 0, [[0, gris(gT * pr)], [0.09, gris(gB * pr)], [0.91, gris(gB * pr)], [1, gris(gT * pr)]]); ctx.fillRect(cx - wo / 2 - 3, yp + 4, wo + 6, 12); }
        /* genou en coupe */
        var rr = Math.min(hs * 0.48, sw * 0.20); ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; D.rr(ctx, cx - sw / 2, y1, sw, hs, rr); ctx.fillStyle = dk ? "#c79a80" : "#f3c6a8"; ctx.fill(); ctx.restore(); D.rr(ctx, cx - sw / 2 + 4, y1 + 4, sw - 8, hs - 8, rr - 4); ctx.fillStyle = D.lin(ctx, 0, y1, 0, yp, dk ? [[0, "#b8695f"], [1, "#8f4842"]] : [[0, "#ea9c8c"], [1, "#d27a6c"]]); ctx.fill(); ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(120,40,34,.20)"; ctx.lineWidth = 1.2; for (i = 0; i < 34; i++){ var fx = cx - sw / 2 + hz(i) * sw, fy = y1 + hz(i, 2) * hs; ctx.beginPath(); ctx.arc(fx, fy, 7 + 6 * hz(i, 4), 0.4 + hz(i, 6) * 3, 2.2 + hz(i, 6) * 3); ctx.stroke(); } ctx.restore();
        if (o > 0){ D.rr(ctx, cx - wo / 2, ym - ho / 2, wo, ho, Math.min(ho / 2, wo * 0.3)); ctx.fillStyle = D.lin(ctx, 0, ym - ho / 2, 0, ym + ho / 2, [[0, "#fffdf4"], [0.5, "#efe6cf"], [1, "#cdbf9f"]]); ctx.fill(); ctx.strokeStyle = "#a8987a"; ctx.lineWidth = 1.3; ctx.stroke(); ctx.fillStyle = "rgba(150,128,90,.35)"; for (i = 0; i < 14; i++) if (ho > 9) D.disc(ctx, cx + (hz(i, 8) - 0.5) * wo * 0.78, ym + (hz(i, 9) - 0.5) * ho * 0.6, 1.3, "rgba(150,128,90,.45)"); }
        /* faisceau : il pâlit en traversant, plus vite dans l'os */
        var K = dk ? "125,178,255" : "31,102,201", NB = 24, fl = 0.20 + 0.25 * flash, I = function(y, dans){ if (y <= y1) return 1; var d = Math.min(x, (y - y1) / ps), a = (x - o) / 2; if (!dans) return Math.exp(-T.m1 * d); var d2 = D.clamp(d - a, 0, o); return Math.exp(-T.m1 * (d - d2) - T.m2 * d2); };
        ctx.fillStyle = "rgba(" + K + "," + fl + ")"; ctx.beginPath(); ctx.moveTo(cx - b0, yc); ctx.lineTo(cx + b0, yc); ctx.lineTo(cx + bw, y1); ctx.lineTo(cx - bw, y1); ctx.closePath(); ctx.fill(); [[-bw, o > 0 ? -wo / 2 : 0, 0], [o > 0 ? wo / 2 : 0, bw, 0], [-wo / 2, wo / 2, 1]].forEach(function(z){ if (z[2] && !o) return; for (i = 0; i < NB; i++){ var ya = D.lerp(y1, yp, i / NB), yb = D.lerp(y1, yp, (i + 1) / NB); ctx.fillStyle = "rgba(" + K + "," + (fl + 0.14) * Math.pow(I((ya + yb) / 2, z[2]), 0.5) + ")"; ctx.fillRect(cx + z[0], ya, z[1] - z[0], yb - ya + 0.3); } });
        /* photons : chacun tire au sort la profondeur où il est absorbé */
        ctx.lineCap = "round"; var N = mob ? 90 : 130, per = 1.5; for (i = 0; i < N; i++){ var ph = T0 / per + i / N, m = Math.floor(ph), u = ph - m, k2 = i + m * 131, xb = (hz(k2) * 2 - 1) * bw * 0.97, tau = -Math.log(1 - hz(k2, 3)), dans = o > 0 && Math.abs(xb) < wo / 2, a = (x - o) / 2, dm; if (!dans) dm = tau / T.m1; else dm = tau < T.m1 * a ? tau / T.m1 : tau < T.m1 * a + T.m2 * o ? a + (tau - T.m1 * a) / T.m2 : o + (tau - T.m2 * o) / T.m1; var yF = dm < x ? y1 + dm * ps : yp + 2, y = yc + u * (yp + 26 - yc); if (y < yF){ var s = D.u(y, yc, y1), X = cx + D.lerp(xb * b0 / bw, xb, s); D.line(ctx, [[X, Math.max(yc, y - 9)], [X, y]], dk ? "#a9ccff" : BL, 1.9); } else if (y - yF < 26){ var z = 1 - (y - yF) / 26; D.disc(ctx, cx + xb, yF, dm < x ? 1.5 + 3 * (1 - z) : 3.2, dm < x ? "rgba(255,255,255," + 0.75 * z + ")" : "rgba(255,214,70," + z + ")"); } }
        /* le trajet montré par la loupe */
        var xz = zo === 2 ? cx : zo === 1 ? cx + (lp[0] < 0 ? -1 : 1) * (wo / 2 + bw) / 2 : cx + (lp[0] < 0 ? -1 : 1) * (sw / 2 + 9); if (o === 0 && zo) xz = cx; D.line(ctx, [[xz, y1 - 12], [xz, yp + 3]], "#ffffff", 4); D.line(ctx, [[xz, y1 - 12], [xz, yp + 3]], "#e0701c", 2, [6, 4]);
        tube(ctx, cx, yt, tw, dk); });
      /* cotes et noms */
      var xc = cx - sw / 2 - 11; D.arrow(ctx, xc, ym, xc, y1 + 1, VE, 1.6, 7); D.arrow(ctx, xc, ym, xc, yp - 1, VE, 1.6, 7); D.T(ctx, D.nz(x, 0) + " cm", xc + (mob ? 13 : 6), y1 - 11, {s: 14, w: 800, c: VE, a: "right"}); if (o > 0) D.raw(ctx, function(){ D.T(ctx, "os", cx + wo / 2 + (mob ? 13 : 17), ym + 0.5, {s: mob ? 14 : 16, w: 800, c: "#ffffff", halo: "rgba(110,40,34,.75)", hw: 3}); }); D.fit(ctx, ["genou en coupe, sur la plaque", "genou en coupe"], xl + wl / 2, yp + 29, wl - 16, {s: 13.5, w: 700, c: MU}); D.raw(ctx, function(){ D.T(ctx, e + " keV", cx, yt + tw * 0.17 + 0.5, {s: mob ? 14 : 17, w: 800, c: dk ? "#0f1b2e" : "#1d4f91"}); });
      /* ---- à droite : le cliché ---- */
      var rx = xl + wl + 10 + 6, rw = W - 16 - rx, ry = 100, rh = 276, zx = ctx.getTransform().a; G.r = [rx, ry, rw, rh]; var U = rw / 1.56, lx = rx + rw / 2 + lp[0] * U, ly = ry + rh / 2 + (lp[1] - 0.72) * U, rl = mob ? 15 : 19;
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.30)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; D.rr(ctx, rx - 6, ry - 6, rw + 12, rh + 12, 7); ctx.fillStyle = dk ? "#51647f" : "#ffffff"; ctx.fill(); ctx.restore(); ctx.fillStyle = gris(0); ctx.fillRect(rx, ry, rw, rh); ctx.globalAlpha = D.ease(dev); ctx.drawImage(cliche(rw, rh, zx, G.g[0], G.g[1], o), rx, ry, rw, rh); ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(lx, ly, rl, 0, 6.2832); ctx.lineWidth = 5; ctx.strokeStyle = "rgba(0,0,0,.45)"; ctx.stroke(); ctx.lineWidth = 2.8; ctx.strokeStyle = "#ff9a3d"; ctx.stroke(); if (!on && !SFA.studio) D.appel(ctx, lx, ly, rl, "#ffb27a", T0); });
      var yg = ry + rh + 20; D.raw(ctx, function(){ D.rr(ctx, rx, yg, rw, 9, 4); ctx.fillStyle = D.lin(ctx, rx, 0, rx + rw, 0, [[0, gris(1)], [1, gris(0)]]); ctx.fill(); ctx.strokeStyle = "rgba(95,107,122,.6)"; ctx.lineWidth = 1; ctx.stroke(); }); D.T(ctx, mob ? "peu" : "peu de rayons X", rx, yg + 21, {s: 13.5, w: 700, c: MU, a: "left"}); D.T(ctx, "beaucoup", rx + rw, yg + 21, {s: 13.5, w: 700, c: MU, a: "right"});
      /* ---- en bas : ce qui arrive sur la plaque ---- */
      var y0 = 434, mx = 100; [50, 20, 10, 5, 2, 1, 0.5, 0.2, 0.1, 0.05, 0.02, 0.01].forEach(function(z){ if (T.a * 100 * 1.12 <= z) mx = z; }); D.card(ctx, 10, y0, W - 20, H - y0 - 12); D.T(ctx, "rayons X qui arrivent sur la plaque", 24, y0 + 20, {s: 14, w: 800, c: INK, a: "left"}); var bx = mob ? 112 : 136, bw2 = W - 24 - (mob ? 62 : 76) - bx;
      [[mob ? "chair" : "chair seule", T.a, 3.2, "#e48f7f"], [mob ? "chair + os" : "chair + os", T.b, 8.4, "#efe6cf"]].forEach(function(r, j){ var y = y0 + 52 + j * 36, ca = on && t < r[2] || on && t >= 13.2 && t < 14.6, v = ca ? 0 : r[1] * 100 / mx * (on && t < r[2] + 0.5 ? D.ease(D.u(t, r[2], r[2] + 0.5)) : 1); D.raw(ctx, function(){ D.rr(ctx, 24, y - 7, 14, 14, 4); ctx.fillStyle = r[3]; ctx.fill(); ctx.strokeStyle = "rgba(95,80,60,.55)"; ctx.lineWidth = 1; ctx.stroke(); D.rr(ctx, bx, y - 10, bw2, 20, 6); ctx.fillStyle = dk ? "#24344f" : "#e6ecf3"; ctx.fill(); if (v > 0){ ctx.save(); D.rr(ctx, bx, y - 10, bw2, 20, 6); ctx.clip(); ctx.fillStyle = dk ? "#7db2ff" : BL; ctx.fillRect(bx, y - 10, Math.max(1.5, bw2 * Math.min(1, v)), 20); ctx.restore(); } }); D.T(ctx, r[0], 44, y + 0.5, {s: 14, w: 700, c: INK, a: "left"}); D.fit(ctx, ca ? "?" : pc(r[1]), W - 24, y + 0.5, mob ? 60 : 74, {s: mob ? 17 : 19, w: 800, c: ca ? MU : BL, a: "right"}); });
      D.T(ctx, "0", bx, y0 + 113, {s: 13, w: 700, c: MU}); D.T(ctx, D.nz(mx, 2) + " %", bx + bw2, y0 + 113, {s: 13, w: 700, c: MU}); var cc = on && (t < 8.4 || t >= 13.2 && t < 14.6); D.seg(ctx, [[mob ? "écart os / chair : " : "contraste (écart entre l'os et la chair) : ", INK], [cc ? "?" : D.fx(ct * 100, 0) + " %", OR]], 24, y0 + 145, mob ? 15 : 16, "left", 800);
      V.end();
      var c1 = on && t < 3.2 || on && t >= 13.2 && t < 14.6; ro.set(0, c1 ? "?" : "≈ " + pc(T.a, 1)); ro.set(1, cc ? "?" : "≈ " + pc(T.b, 1)); ro.set(2, cc ? "?" : "≈ " + D.fx(ct * 100, 0) + " %"); ro.set(3, c1 ? "?" : "≈ " + D.nz((1 - T.a) * 100, 1) + " %");
      nt(o === 0 ? "Sans os, les deux plages sont identiques : pas de contraste." : e === "30" || e === "40" ? "Basse énergie : l'os absorbe beaucoup plus que les tissus (fort contraste), mais les tissus absorbent aussi plus : dose plus élevée pour le patient." : e === "100" ? "Haute énergie : le faisceau traverse presque aussi bien l'os que les tissus : contraste faible." : "Blanc = peu de rayons X reçus. À 60 keV : compromis courant en radiographie, assez de contraste sans trop irradier."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; flash = Math.max(0, flash - dt * 2); dev = Math.min(1, dev + dt / 1.1); if (demo.on){ var a = demo.t; demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); if (a < 13.2 && demo.t >= 13.2 || a < 19 && demo.t >= 19) flash = 1; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 p6-c10-radiographie> */

SFA.sim({
  id: "p6-c10-doses", ch: "c10", tag: "Niche · Doses",
  titre: "Ma dose annuelle : examens, vols et rayonnement naturel",
  resume: "Une année au dosimètre : le rayonnement naturel s'accumule chaque jour, un vol ou un examen médical ajoute sa dose d'un coup. Compare en mSv.",
  but: "Regarde la courbe de l'année se tracer : la dose due au rayonnement naturel (rayons cosmiques, radon venu du sol…) monte jour après jour, et chaque examen ou vol ajoute sa dose d'un coup (une marche). Compose ton année avec les curseurs (nombre d'examens et de vols), puis compare le total à la dose naturelle moyenne et aux limites réglementaires. Glisse sur le graphique pour revenir à une date.",
  aRetenir: "La dose efficace se mesure en sievert (Sv), souvent en mSv. Le rayonnement naturel (radon, sol, rayons cosmiques, alimentation) représente en moyenne mondiale ≈ 2,4 mSv par an. Un examen médical a un bénéfice diagnostique : on l'utilise quand il est justifié et avec la plus faible dose raisonnable. Une radio dentaire ou un vol sont de l'ordre de quelques µSv à quelques dizaines de µSv ; un scanner de plusieurs mSv. Limites annuelles (hors médical et naturel) : 1 mSv pour le public, 20 mSv pour les travailleurs exposés.",
  piege: "Toutes les radiations ne se valent pas : on compare des doses efficaces, pas le nombre d'examens. Un scanner n'est pas « 350 radios » à proportion fixe pour tous. Et les limites réglementaires ne s'appliquent pas aux doses médicales (décidées au cas par cas par le médecin). Valeurs : ordres de grandeur moyens, qui varient selon l'appareil, le patient et le protocole (UNSCEAR, rapport 2008, pour la moyenne mondiale de 2,4 mSv/an ; en France, l'IRSN estime l'exposition moyenne totale à environ 4,5 mSv/an, radon et examens médicaux compris, rapport 2021 ; limites : directive Euratom 2013/59).",
  build: function(k, S){
    var D = LABC, c = k.canvas(480, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(600, Math.round(w * 1.36)) : Math.round(w * 0.84); });
    var items = [
      {id: "den", n: "Radios dentaires", short: "radio dentaire", d: 0.005, max: 10, col: "#0e7490"},
      {id: "tho", n: "Radios du thorax", short: "radio du thorax", d: 0.02, max: 10, col: "#1e3f8f"},
      {id: "mam", n: "Mammographies", short: "mammographie", d: 0.4, max: 2, col: "#6236c4"},
      {id: "sca", n: "Scanners du thorax", short: "scanner du thorax", d: 7, max: 3, col: "#b42318"},
      {id: "vol", n: "Vols Paris–New York (aller)", short: "vol Paris–New York", d: 0.04, max: 20, col: "#B45309"}
    ];
    function stop(){ demo.stop(); }
    var sl = {}; items.forEach(function(it){ sl[it.id] = k.slider(it.n + " (" + S.fmt(it.d, 3) + " mSv chacun)", 0, it.max, 1, it.id === "tho" ? 1 : it.id === "vol" ? 2 : 0, "", stop); });
    var nat = k.toggle("Ajouter le rayonnement naturel moyen (2,4 mSv/an)", true, stop);
    var demo = D.demo(k, function(){ st.year = 0; st.y = 0; st.hold = 0; sl.sca.set(1); });
    sl.sca.set(1);   /* démonstration : un scanner la première année, pour voir une vraie marche ; aucun l'année suivante */
    var ro = k.readouts(["Dose ajoutée par ces actes", "Total de l'année", "Équivalent en jours de rayonnement naturel", "Comparé à la dose naturelle annuelle (2,4 mSv)"]);
    var nt = k.note("", "ok");
    var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], INI = ["j", "f", "m", "a", "m", "j", "j", "a", "s", "o", "n", "d"], ABR = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
    var COLN = "#8d97a5", COLM = "#c8372d", COLV = "#d98a1a";
    var st = {T:0, y:0, pause:0, pdur:1, hold:0, year:0, scrub:0, drag:false, blink:0}, G = null;
    /* calendrier : les actes répartis régulièrement dans l'année, types mélangés */
    function schedule(){ var L = []; items.forEach(function(it){ for (var i = 0; i < sl[it.id].value; i++) L.push({it:it, i:i}); });
      L.sort(function(a, b){ return (a.i + 0.5) / sl[a.it.id].value - (b.i + 0.5) / sl[b.it.id].value || a.it.d - b.it.d; });
      return L.map(function(e, j){ return {it:e.it, t:(j + 0.5) / L.length, key:e.it.id + e.i}; }); }
    c.pointer(function(type, p){
      if (!G) return;
      var on = p.x >= G.L - 10 && p.x <= G.R + 10 && p.y >= G.T - 10 && p.y <= G.B + 24;
      if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ st.drag = true; demo.stop(); }
      if ((type === "down" || type === "drag") && st.drag){ st.y = D.clamp((p.x - G.L) / (G.R - G.L), 0, 0.999); st.scrub = 3; st.pause = 0; st.hold = 0; render(); }
      if (type === "up") st.drag = false;
    });
    function dTxt(d){ return d < 0.1 ? "+" + Math.round(d * 1000) + " µSv" : "+" + d.toFixed(2).replace(".", ",") + " mSv"; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, i, sch = schedule(), base = nat.value ? 2.4 : 0;
      var add = 0; items.forEach(function(it){ add += sl[it.id].value * it.d; });
      var tot = add + base, y = st.hold > 0 ? 1 : st.y, cur = null;
      /* couches cumulées à la date t : naturel, médical, vols */
      function layers(t){ var m = 0, v = 0; sch.forEach(function(e){ if (e.t <= t + 1e-9){ if (e.it.id === "vol") v += e.it.d; else m += e.it.d; } }); return [base * t, m, v]; }
      var Ly = layers(y), cum = Ly[0] + Ly[1] + Ly[2];
      if (st.last && st.T - st.last.T < 2.4 && st.last.e.t <= y + 1e-9 && st.hold <= 0) cur = st.last.e;
      c.clear(); D.paper(ctx, W, H);
      /* carte du haut : le dosimètre */
      var ch = mob ? 76 : 60, ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], dd = Math.min(364, Math.floor(y * 365)), mo = 0; while (dd >= ML[mo]){ dd -= ML[mo]; mo++; }
      var l1 = st.hold > 0 ? "bilan de l'année" : "dose cumulée au " + (dd === 0 ? "1er" : dd + 1) + " " + MOIS[mo], l2 = "total de l'année : " + tot.toFixed(2).replace(".", ",") + " mSv";
      if (mob){ D.card(ctx, 10, 10, W - 20, ch); D.T(ctx, cum.toFixed(2).replace(".", ",") + " mSv", 26, 10 + 22, {s:22, w:800, a:"left"}); D.T(ctx, l1, 26, 10 + 46, {s:12, w:600, a:"left", c:D.MUT}); D.T(ctx, l2, 26, 10 + 62, {s:12, w:600, a:"left", c:D.MUT}); }
      else { D.head(ctx, 10, 10, W - 20, ch, cum.toFixed(2).replace(".", ",") + " mSv", l1 + " · " + l2, {bs:24}); D.T(ctx, cur ? cur.it.short + " : " + dTxt(cur.it.d) : "dosimètre", W - 26, 10 + ch / 2, {s:13, w:800, a:"right", c:cur ? (cur.it.id === "vol" ? COLV : COLM) : D.MUT}); }
      /* graphique */
      var L = 46, R = W - 18, T = 10 + ch + 34, B = H - (mob ? 92 : 64);
      G = {L:L, R:R, T:T, B:B};
      var ym = Math.max(3, Math.ceil(tot)), stp = ym <= 4 ? 0.5 : ym <= 10 ? 1 : ym <= 20 ? 2 : 5;
      function X(t){ return L + t * (R - L); } function Y(v){ return B - v / ym * (B - T); }
      ctx.strokeStyle = "#edf0f4"; ctx.lineWidth = 1; ctx.beginPath();
      for (var v = stp; v <= ym + 1e-9; v += stp){ ctx.moveTo(L, Math.round(Y(v)) + 0.5); ctx.lineTo(R, Math.round(Y(v)) + 0.5); }
      for (i = 1; i < 12; i++){ ctx.moveTo(Math.round(X(i / 12)) + 0.5, T); ctx.lineTo(Math.round(X(i / 12)) + 0.5, B); } ctx.stroke();
      for (v = 0; v <= ym + 1e-9; v += stp) D.T(ctx, S.fmt(v, 1), L - 7, Y(v), {s:11, w:700, c:D.MUT, a:"right"});
      D.T(ctx, "dose cumulée (mSv)", L - 36, T - 18, {s:12, w:800, c:D.MUT, a:"left"});
      D.T(ctx, "● acte passé · ○ à venir", R, T - 18, {s:11, w:700, c:D.MUT, a:"right"});
      for (i = 0; i < 12; i++) D.T(ctx, mob ? INI[i] : ABR[i], X((i + 0.5) / 12), B + 11, {s:11, w:700, c:i === mo ? D.INK : D.MUT});
      /* repère : rayonnement naturel seul sur l'année */
      if (base > 0){ D.line(ctx, [[X(0), Y(0)], [X(1), Y(base)]], "rgba(95,107,122,.75)", 1.5, [5, 4]); D.T(ctx, "naturel seul : 2,4 mSv/an", X(1) - 4, Y(base) - 11, {s:11, w:700, c:D.MUT, a:"right", halo:"#ffffff"}); }
      /* aires empilées tracées jusqu'à la date : naturel, médical, vols */
      var ts = [0]; sch.forEach(function(e){ if (e.t <= y) ts.push(e.t); }); ts.push(y);
      function poly(lo, hi, col){ ctx.fillStyle = col; ctx.beginPath(); var j, q;
        for (j = 0; j < ts.length; j++){ q = ts[j]; var pre = layers(q - 1e-7), post = layers(q); if (j) ctx.lineTo(X(q), Y(hi(pre))); else ctx.moveTo(X(q), Y(hi(pre))); ctx.lineTo(X(q), Y(hi(post))); }
        for (j = ts.length - 1; j >= 0; j--){ q = ts[j]; var pre2 = layers(q - 1e-7), post2 = layers(q); ctx.lineTo(X(q), Y(lo(post2))); ctx.lineTo(X(q), Y(lo(pre2))); }
        ctx.closePath(); ctx.fill(); }
      poly(function(){ return 0; }, function(l){ return l[0]; }, D.rgba(COLN, 0.35));
      poly(function(l){ return l[0]; }, function(l){ return l[0] + l[1]; }, D.rgba(COLM, 0.45));
      poly(function(l){ return l[0] + l[1]; }, function(l){ return l[0] + l[1] + l[2]; }, D.rgba(COLV, 0.55));
      var line = []; ts.forEach(function(q){ var pre = layers(q - 1e-7), post = layers(q); line.push([X(q), Y(pre[0] + pre[1] + pre[2])]); line.push([X(q), Y(post[0] + post[1] + post[2])]); });
      D.line(ctx, line, D.INK, 2.6);
      /* marches à venir : petits repères sur l'axe */
      sch.forEach(function(e){ var ex = X(e.t), past = e.t <= y, tc = e.it.id === "vol" ? COLV : COLM; ctx.fillStyle = past ? tc : "#ffffff"; ctx.strokeStyle = tc; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(ex, B - 6, e.it.id === "sca" ? 5 : 3.6, 0, 6.2832); ctx.fill(); ctx.stroke(); });
      ctx.strokeStyle = D.LINE; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, B + 0.5); ctx.lineTo(R, B + 0.5); ctx.moveTo(L - 0.5, T - 6); ctx.lineTo(L - 0.5, B); ctx.stroke();
      /* curseur de date */
      var cx = X(y), cy = Y(cum);
      ctx.strokeStyle = "rgba(19,35,58,.5)"; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(cx, T - 4); ctx.lineTo(cx, B); ctx.stroke(); ctx.setLineDash([]);
      if (st.blink > 0.02) D.glow(ctx, cx, cy, 14 + 20 * st.blink, cur ? cur.it.col : D.INK, 0.6 * st.blink);
      D.ball(ctx, cx, cy, 5.5, D.INK);
      if (cur){ var lab = cur.it.short + " : " + dTxt(cur.it.d), lw = D.tagW(ctx, lab, {s:12}); var ex2 = X(cur.t), ey2 = Y(layers(cur.t)[0] + layers(cur.t)[1] + layers(cur.t)[2]), fa = Math.min(1, (2.4 - (st.T - st.last.T)) / 0.5); ctx.save(); ctx.globalAlpha = fa; D.tag(ctx, lab, D.clamp(ex2, L + lw / 2, R - lw / 2), Math.max(T + 10, ey2 - 24), {s:12, c:"#ffffff", bg:cur.it.id === "vol" ? COLV : COLM, stroke:"rgba(0,0,0,0)"}); ctx.restore(); }
      if (!demo.on && st.scrub <= 0 && st.y < 0.02) D.tag(ctx, "glisse sur le graphique pour changer de date", (L + R) / 2, T + 10, {s:12, c:D.MUT});
      /* légende : les trois parts à la date affichée */
      var lgY = B + 34, parts = [["naturel", Ly[0], COLN, 0], ["examens", Ly[1], COLM, 1], ["vols", Ly[2], COLV, 1]];
      function sw(x, y, p){ ctx.fillStyle = D.rgba(p[2], 0.75); D.rr(ctx, x, y - 5, 10, 10, 2); ctx.fill(); if (p[3]){ ctx.fillStyle = p[2]; ctx.beginPath(); ctx.arc(x + 17, y, 3.8, 0, 6.2832); ctx.fill(); return 26; } return 15; }
      if (mob){ parts.forEach(function(p, j){ var lx = 14 + j * (W - 28) / 3, o = sw(lx, lgY, p); D.T(ctx, p[0], lx + o, lgY, {s:11, w:700, c:D.MUT, a:"left"}); D.T(ctx, p[1].toFixed(p[1] < 0.1 && p[1] > 0 ? 3 : 2).replace(".", ",") + " mSv", lx, lgY + 17, {s:12, w:800, a:"left"}); }); }
      else { var lx2 = L; parts.forEach(function(p){ var o = sw(lx2, lgY, p), t = p[0] + " " + p[1].toFixed(p[1] < 0.1 && p[1] > 0 ? 3 : 2).replace(".", ",") + " mSv"; lx2 += o + 14 + D.T(ctx, t, lx2 + o, lgY, {s:12, w:700, a:"left"}); }); }
      ro.set(0, S.fmt(add, 3) + " mSv"); ro.set(1, S.fmt(tot, 2) + " mSv"); ro.set(2, S.fmt(add / (2.4 / 365), 0) + " jours"); ro.set(3, S.fmt(add / 2.4 * 100, 0) + " %");
      nt.set(add === 0 ? "Choisis des examens ou des vols." : "Total de l'année : " + S.fmt(tot, 2) + " mSv. Les actes choisis ajoutent " + S.fmt(add, 3) + " mSv, soit l'équivalent d'environ " + S.fmt(add / (2.4 / 365), 0) + " jours de rayonnement naturel (" + S.fmt(add / 2.4 * 100, 0) + " % de la dose naturelle annuelle moyenne). Les limites réglementaires (1 mSv par an pour le public, 20 mSv pour les travailleurs exposés) ne s'appliquent ni aux doses médicales ni au rayonnement naturel : un examen est décidé au cas par cas, quand son bénéfice dépasse le risque.", "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.blink = Math.max(0, st.blink - dt * 1.6);
      if (st.scrub > 0){ if (!st.drag) st.scrub -= dt; }
      else if (st.hold > 0){ st.hold -= dt; if (st.hold <= 0){ st.y = 0; st.year++; if (demo.on) sl.sca.set(st.year % 2 ? 0 : 1); } }
      else if (st.pause > 0){ st.pause -= dt; }
      else {
        var sch = schedule(), y0 = st.y, y1 = y0 + dt / 16;
        var hit = sch.filter(function(e){ return e.t > y0 && e.t <= y1; })[0];
        if (hit){ st.y = hit.t; st.blink = 1; st.last = {e:hit, T:st.T}; st.pdur = Math.min(2.2, 14 / Math.max(1, sch.length)); st.pause = st.pdur; }
        else if (y1 >= 1){ st.y = 0.999; st.hold = 3; }
        else st.y = y1;
      }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "p6-c10-effet-serre", ch: "c10", tag: "Climat",
  titre: "L'effet de serre : un modèle à une couche",
  resume: "Le schéma des flux d'énergie : la lumière du Soleil chauffe le sol, le sol rayonne de l'infrarouge que l'atmosphère renvoie en partie. Sans atmosphère −18 °C, avec elle environ +14 °C.",
  but: "Le Soleil apporte 340 W/m² en moyenne ; une partie est réfléchie (albédo). La surface émet de l'infrarouge (rouge), que l'atmosphère absorbe en partie (opacité ε) et réémet vers le haut (orange) et vers le bas (violet). La largeur de chaque flèche est proportionnelle au flux. Règle ε (ou glisse verticalement sur l'atmosphère) et l'albédo, et lis les flux et la température de surface. En bas, une estimation du réchauffement pour une concentration de CO₂ donnée.",
  aRetenir: "À l'équilibre, ce que la Terre reçoit (S/4)·(1 − albédo) ≈ 238 W/m² est égal à ce qu'elle renvoie dans l'espace. Une atmosphère qui absorbe l'infrarouge renvoie une partie de l'énergie vers le sol : la surface doit alors être plus chaude pour évacuer la même puissance. Sans atmosphère : ≈ −18 °C ; avec l'effet de serre naturel : environ +14 °C dans ce modèle. Augmenter les gaz à effet de serre (CO₂, CH₄…) renforce l'effet de serre et réchauffe le climat.",
  piege: "L'effet de serre n'est pas un « problème » en soi : sans lui, la Terre serait gelée. C'est son renforcement par l'activité humaine qui modifie le climat. Il ne faut pas le confondre avec le trou de la couche d'ozone (UV), phénomène distinct. Modèle simplifié (une seule couche, pas de convection, pas de nuages ni d'océans) : à utiliser pour comprendre, pas pour prévoir. Les grains de lumière dessinés illustrent les flux ; leur nombre n'est qu'à peu près proportionnel aux valeurs.",
  build: function(k, S){
    var D = LABC, c = k.canvas(480, {studio:true}), SIG = 5.670e-8, S0 = 1361;
    S.studioDark(c, {"#b9a37a":"#4d4130", "#9c8560":"#3a3125", "#7f9a5a":"#5e7a45"});   /* studio : sol en terre sombre */
    D.adapt(c, function(w){ return w < 460 ? Math.min(600, Math.round(w * 1.36)) : Math.round(w * 0.86); });
    function stop(){ demo.stop(); }
    var preset = k.select("Atmosphère", [["", "— régler soi-même —"], ["0", "Aucune atmosphère (ε = 0)"], ["0.77", "Terre actuelle (ε ≈ 0,77)"], ["1", "Atmosphère totalement opaque à l'IR (ε = 1)"]], "", function(v){ demo.stop(); if (v !== "") eps.set(parseFloat(v)); });
    var eps = k.slider("Opacité infrarouge de l'atmosphère ε", 0, 1, 0.01, 0.77, "", stop);
    var alb = k.slider("Albédo (part réfléchie)", 0.1, 0.5, 0.01, 0.3, "", stop);
    var co2 = k.slider("Concentration en CO₂ (pour l'estimation)", 280, 1120, 10, 420, "ppm", stop);
    var demo = D.demo(k, function(){ st.dt = 0; });
    var ro = k.readouts(["Température de surface", "Température sans atmosphère", "Effet de serre (écart)", "Émission de la surface σT⁴", "Température de la couche"]);
    var nt = k.note("", "ok");
    var st = {T:0, dt:0, drag:null, touched:false}, G = null, SEQ = [[0, 0.77], [6, 0], [11, 0.77], [16, 1], [21, 0.77], [26, 0.77]];
    function model(){ var e = eps.value, a = alb.value, inc = S0 / 4, refl = a * inc, abs = inc - refl, surf = abs / (1 - e / 2), Ts = Math.pow(surf / SIG, 0.25), Te = Math.pow(abs / SIG, 0.25), Ta = Ts / Math.pow(2, 0.25);
      return {e:e, a:a, inc:inc, refl:refl, abs:abs, surf:surf, Ts:Ts, Te:Te, Ta:Ta, olr:(1 - e / 2) * surf, down:e * surf / 2, up:e * surf / 2, gone:(1 - e) * surf}; }
    c.pointer(function(type, p){
      if (!G) return;
      var onA = p.y > G.a0 - 12 && p.y < G.a1 + 12 && p.x < G.xT - 20;
      if (type === "move"){ c.cv.style.cursor = onA ? "ns-resize" : "default"; return; }
      if (type === "down" && onA){ st.drag = {y:p.y, e:eps.value}; st.touched = true; demo.stop(); preset.set(""); }
      if (type === "drag" && st.drag){ eps.set(Math.round(D.clamp(st.drag.e + (st.drag.y - p.y) / 160, 0, 1) * 100) / 100); k.redraw(); }
      if (type === "up") st.drag = null;
    });
    /* flèche large (bande) de A vers B, largeur w, avec pointe */
    function band(ctx, A, B, w, col, al){ if (w < 0.6) return; var L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, nx = -uy, ny = ux, hw = w / 2, hl = Math.min(L * 0.4, Math.max(10, w * 0.55)), hb = hw + Math.max(5, w * 0.25);
      var Bx = B[0] - ux * hl, By = B[1] - uy * hl;
      ctx.save(); ctx.globalAlpha = al == null ? 1 : al; ctx.fillStyle = col; ctx.beginPath();
      ctx.moveTo(A[0] + nx * hw, A[1] + ny * hw); ctx.lineTo(Bx + nx * hw, By + ny * hw); ctx.lineTo(Bx + nx * hb, By + ny * hb); ctx.lineTo(B[0], B[1]); ctx.lineTo(Bx - nx * hb, By - ny * hb); ctx.lineTo(Bx - nx * hw, By - ny * hw); ctx.lineTo(A[0] - nx * hw, A[1] - ny * hw); ctx.closePath(); ctx.fill(); ctx.restore(); }
    /* petites ondes régulières le long de l'axe d'une flèche, de la couleur de la flèche (plus foncée) : n ∝ flux */
    function grains(ctx, A, B, flux, col, wavy, sp){ var n = Math.round(flux / 60); if (n < 1) return; var L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L;
      ctx.save(); ctx.strokeStyle = D.shade(col, -0.28); ctx.lineWidth = 1.8; ctx.lineCap = "round";
      for (var j = 0; j < n; j++){ var f = (st.T * (sp || 0.3) + j / n) % 1, x = A[0] + ux * L * (0.06 + f * 0.8), y = A[1] + uy * L * (0.06 + f * 0.8);
        ctx.beginPath(); for (var q = 0; q <= 12; q++){ var t = q / 12, s2 = wavy ? Math.sin(t * Math.PI * 4) * 2.4 : 0, xx = x - ux * 18 * t - uy * s2, yy = y - uy * 18 * t + ux * s2; if (q) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke(); }
      ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, M = model(), tC = M.Ts - 273.15, i;
      c.clear(); D.paper(ctx, W, H);
      var ch = mob ? 74 : 60, strip = 10 + ch + 8, top = strip + 22, yG = H - (mob ? 34 : 34), a1 = top + (yG - top) * 0.52, th = 36, a0 = a1 - th, kk = (mob ? 40 : 50) / 480;
      var xT = W - (mob ? 30 : 40);
      G = {a0:a0, a1:a1, xT:xT};
      /* espace, atmosphère, sol */
      ctx.fillStyle = D.lin(ctx, 0, top, 0, a0, [[0, "#eef2f8"], [1, "#f7f9fc"]]); ctx.fillRect(0, top, W, a0 - top);
      ctx.fillStyle = D.rgba("#5b8fd6", 0.08 + 0.32 * M.e); ctx.fillRect(0, a0, W, th);
      ctx.strokeStyle = D.rgba("#3a6db5", 0.35 + 0.4 * M.e); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, a0 + 0.5); ctx.lineTo(W, a0 + 0.5); ctx.moveTo(0, a1 + 0.5); ctx.lineTo(W, a1 + 0.5); ctx.stroke();
      ctx.fillStyle = D.lin(ctx, 0, yG, 0, H, [[0, "#b9a37a"], [1, "#9c8560"]]); ctx.fillRect(0, yG, W, H - yG);
      ctx.fillStyle = "#7f9a5a"; ctx.fillRect(0, yG, W, 3);
      D.T(ctx, "espace", W - 12, a0 - 12, {s:11, w:800, c:D.MUT, a:"right", halo:"#ffffff"});
      if (D.dk(ctx)) D.raw(ctx, function(){ D.T(ctx, "sol", 12, yG + (H - yG) / 2 + 1, {s:12, w:800, c:"#e9dfcb", a:"left"}); });
      else D.T(ctx, "sol", 12, yG + (H - yG) / 2 + 1, {s:12, w:800, c:"#ffffff", a:"left"});
      /* flux, largeur ∝ W/m² */
      var sun = [mob ? 28 : 36, top + 24], pin = [W * 0.24, yG], xB = W * 0.5, xC = W * 0.64, xD = W * 0.77;
      var rTop = [W * 0.34, top + 4], rBot = [W * 0.255 + 4, yG - 6];
      band(ctx, [sun[0] + 10, sun[1] + 12], pin, M.inc * kk, "#f2c230", 0.85);
      band(ctx, rBot, rTop, M.refl * kk, "#f6dc80", 0.95);
      ctx.fillStyle = D.rgba("#e0533c", 0.88); ctx.fillRect(xB - M.surf * kk / 2, a1, M.surf * kk, yG - a1);   /* l'IR du sol monte jusqu'à la couche */
      if (M.gone > 1) band(ctx, [xB, a1], [xB, top + 4], M.gone * kk, "#e0533c", 0.88);   /* la part non absorbée continue, sans coupure */
      if (M.up > 1) band(ctx, [xC, a0], [xC, top + 4], M.up * kk, "#f08a52", 0.9);
      if (M.down > 1) band(ctx, [xD, a1], [xD, yG - 1], M.down * kk, "#9a5cc8", 0.85);
      grains(ctx, [sun[0] + 10, sun[1] + 12], pin, M.inc, "#f2c230", false, 0.3);
      grains(ctx, rBot, rTop, M.refl, "#f6dc80", false, 0.3);
      grains(ctx, [xB, yG], [xB, a1], M.surf, "#e0533c", true, 0.4);
      if (M.gone > 1) grains(ctx, [xB, a1], [xB, top], M.gone, "#e0533c", true, 0.4);
      if (M.up > 1) grains(ctx, [xC, a0], [xC, top], M.up, "#f08a52", true, 0.4);
      if (M.down > 1) grains(ctx, [xD, a1], [xD, yG], M.down, "#9a5cc8", true, 0.4);
      D.T(ctx, "atmosphère · ε = " + S.fmt(M.e, 2), 12, a0 + th / 2, {s:12, w:800, c:"#24477a", a:"left", halo:"rgba(255,255,255,.95)", hw:4});
      /* Soleil */
      ctx.fillStyle = "#f5b82e"; ctx.beginPath(); ctx.arc(sun[0], sun[1], 14, 0, 6.2832); ctx.fill();
      /* étiquettes (W/m²) posées sur leur flèche */
      function on(A, B, f){ return [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]; }
      var LB = [], ps = on([sun[0] + 10, sun[1] + 12], pin, mob ? 0.2 : 0.16), pr = on(rBot, rTop, mob ? 0.86 : 0.84);
      LB.push([ps[0], ps[1], "Soleil " + S.fmt(M.inc, 0), "#7a5200"]);
      LB.push([pr[0], pr[1], "réfléchi " + S.fmt(M.refl, 0), "#7a5a00"]);
      LB.push([xB, yG - 16, "IR du sol " + S.fmt(M.surf, 0), "#a02a18"]);
      if (M.gone > 1) LB.push([xB, top + (mob ? 84 : 34), "traverse " + S.fmt(M.gone, 0), "#a02a18"]);
      if (M.up > 1) LB.push([xC, a0 - 18, "réémis " + S.fmt(M.up, 0), "#a8451a"]);
      if (M.down > 1) LB.push([xD, yG - (mob ? 46 : 42), "retour " + S.fmt(M.down, 0), "#5b2d86"]);
      LB.forEach(function(L){ var w = D.tagW(ctx, L[2]); D.tag(ctx, L[2], D.clamp(L[0], w / 2 + 4, W - w / 2 - 4), L[1], {c:L[3]}); });
      /* bilan en haut à droite */
      D.T(ctx, "bilan : vers l'espace " + S.fmt(M.olr, 0) + " W/m² = absorbé " + S.fmt(M.abs, 0) + " W/m²", W / 2, strip + 10, {s:mob ? 11 : 12, w:800, c:D.MUT});
      /* thermomètre posé sur le sol */
      var tb = yG - 2, tt = Math.max(top + 30, a1 + 14), tw = 7, tmin = -40, tmax = 60;
      if (mob) tt = a1 + 22;
      D.shadow(ctx, xT + 3, tb + 4, 12, 3, 0.3);
      ctx.fillStyle = "#ffffff"; D.rr(ctx, xT - tw, tt, tw * 2, tb - tt, tw); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.stroke();
      var lvl = tb - 12 - (D.clamp(tC, tmin, tmax) - tmin) / (tmax - tmin) * (tb - tt - 22);
      ctx.fillStyle = "#d8402c"; D.rr(ctx, xT - 3, lvl, 6, tb - 6 - lvl, 3); ctx.fill(); D.ball(ctx, xT, tb - 8, 8, "#d8402c");
      [-40, 0, 40].forEach(function(v){ var yv = tb - 12 - (v - tmin) / (tmax - tmin) * (tb - tt - 22); ctx.strokeStyle = D.MUT; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xT - tw - 5, yv); ctx.lineTo(xT - tw, yv); ctx.stroke(); D.T(ctx, String(v).replace("-", "−"), xT - tw - 8, yv, {s:11, w:700, c:D.MUT, a:"right", halo:"#ffffff"}); });
      D.T(ctx, "°C", xT, tt - 10, {s:11, w:800, c:D.MUT});
      /* carte : la température et l'effet de serre en grand */
      var dT = M.Ts - M.Te;
      D.card(ctx, 10, 10, W - 20, ch);
      D.T(ctx, "surface : " + S.fmt(tC, 1) + " °C", 26, 10 + (mob ? 24 : 23), {s:mob ? 21 : 24, w:800, a:"left", c:tC > 25 ? "#b42318" : tC < 0 ? D.BLUE : D.INK});
      var sTxt = "effet de serre : +" + S.fmt(dT, 0) + " °C", s2 = "sans atmosphère : " + S.fmt(M.Te - 273.15, 1) + " °C";
      if (mob){ D.T(ctx, sTxt, 26, 10 + 46, {s:13, w:800, a:"left", c:"#9a4a08"}); D.T(ctx, s2, 26, 10 + 63, {s:12, w:600, a:"left", c:D.MUT}); }
      else { D.T(ctx, sTxt + " · " + s2, 26, 10 + 45, {s:13, w:600, a:"left", c:D.MUT}); D.T(ctx, "+" + S.fmt(dT, 0) + " °C", W - 26, 10 + ch / 2, {s:20, w:800, a:"right", c:"#9a4a08"}); }
      if (!demo.on && !st.touched) D.tag(ctx, "glisse verticalement sur l'atmosphère", W * 0.42, a1 + 16, {s:12, c:D.MUT});
      ro.set(0, S.fmt(tC, 1) + " °C (" + S.fmt(M.Ts, 0) + " K)"); ro.set(1, S.fmt(M.Te - 273.15, 1) + " °C"); ro.set(2, "+" + S.fmt(M.Ts - M.Te, 1) + " K"); ro.set(3, S.fmt(M.surf, 0) + " W/m²"); ro.set(4, S.fmt(M.Ta - 273.15, 0) + " °C");
      var dF = 5.35 * Math.log(co2.value / 280), dTc = 0.8 * dF;
      nt.set("Flux en W/m² : " + S.fmt(M.gone, 0) + " passent sans être absorbés. Estimation indicative (à l'équilibre, autres facteurs fixes) pour " + S.fmt(co2.value, 0) + " ppm de CO₂ : forçage ΔF = 5,35·ln(C/280) = " + S.fmt(dF, 2) + " W/m², soit un réchauffement d'équilibre d'environ 0,8 × ΔF ≈ " + S.fmt(dTc, 1) + " °C. Le réchauffement observé est plus faible car les océans mettent des décennies à s'équilibrer et les aérosols refroidissent.", "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt; var tt = st.dt % 26, j = 0; while (j < SEQ.length - 2 && tt >= SEQ[j + 1][0]) j++;
        var u = D.ease((tt - (SEQ[j + 1][0] - 1.6)) / 1.6); eps.set(Math.round(D.lerp(SEQ[j][1], SEQ[j + 1][1], u) * 100) / 100); }
      render();
    });
    lp.play();
  }
});
