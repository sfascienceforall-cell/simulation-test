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
/* Biologie BA1 · chapitre 1 : molécules du vivant et eau */

/* ---------- aides de dessin partagées par tous les chapitres de biologie (SFA.bio) ---------- */
(function(S){
  if (S.bio) return;
  var B = S.bio = {};
  function mix(h, f){ var n = parseInt(h.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function m(v){ return Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f); } return "rgb(" + m(r) + "," + m(g) + "," + m(b) + ")"; }
  B.mix = mix;
  /* notation scientifique en texte brut (exposants Unicode) pour le canevas */
  B.sci = function(x, d){ if (!isFinite(x) || x === 0) return S.fmt(x, d); var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
    if (e >= -2 && e <= 4) return S.fmt(x, x < 10 ? 2 : 0); var sup = {"-":"⁻","0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹"};
    return S.fmt(m, d == null ? 1 : d) + "·10" + String(e).split("").map(function(ch){ return sup[ch]; }).join(""); };
  /* fond doux dégradé (vertical) : bg(c, haut, bas) */
  B.bg = function(c, top, bot){ var g = c.ctx.createLinearGradient(0, 0, 0, c.H); g.addColorStop(0, top || "#f6f9fd"); g.addColorStop(1, bot || "#eaf1f9"); c.ctx.fillStyle = g; c.ctx.fillRect(0, 0, c.W, c.H); };
  /* bille ombrée (molécule, ion, atome) */
  B.ball = function(c, x, y, r, col, opt){ var ctx = c.ctx; opt = opt || {};
    var g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, mix(col, .6)); g.addColorStop(.55, col); g.addColorStop(1, mix(col, -.38));
    ctx.save(); if (opt.alpha != null) ctx.globalAlpha = opt.alpha; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore();
    if (opt.text) S.draw.text(c, opt.text, x, y + .5, {size: opt.size || Math.max(9, r * .95), color: opt.tcolor || "#fff", weight: 800}); };
  /* globule rouge biconcave vu de dessus/de profil : rbc(c, x, y, r, {mode:"disque"|"crenele"|"turgescent"|"lyse", col}) */
  B.rbc = function(c, x, y, r, opt){ var ctx = c.ctx; opt = opt || {}; var col = opt.col || "#d94a52", mode = opt.mode || "disque";
    ctx.save(); ctx.translate(x, y);
    if (mode === "crenele"){ var n = 16; ctx.beginPath(); for (var i = 0; i < n * 2; i++){ var a = i * Math.PI / n, rr = i % 2 ? r * .82 : r * 1.0; ctx.lineTo(rr * Math.cos(a), rr * Math.sin(a)); } ctx.closePath(); }
    else if (mode === "lyse"){ ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(217,74,82,.5)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.2832); ctx.stroke(); ctx.restore(); return; }
    else { ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.2832); }
    var g = ctx.createRadialGradient(0, 0, r * .05, 0, 0, r);
    if (mode === "disque"){ g.addColorStop(0, mix(col, .35)); g.addColorStop(.38, mix(col, .1)); g.addColorStop(.62, col); g.addColorStop(1, mix(col, -.3)); }
    else { g.addColorStop(0, mix(col, .45)); g.addColorStop(.7, col); g.addColorStop(1, mix(col, -.3)); }
    ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = mix(col, -.4); ctx.stroke();
    if (mode === "disque"){ ctx.beginPath(); ctx.arc(0, 0, r * .62, 0, 6.2832); ctx.strokeStyle = "rgba(120,20,30,.28)"; ctx.lineWidth = r * .1; ctx.stroke();
      var g2 = ctx.createRadialGradient(0, 0, 0, 0, 0, r * .5); g2.addColorStop(0, "rgba(255,225,225,.75)"); g2.addColorStop(1, "rgba(255,225,225,0)"); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(0, 0, r * .5, 0, 6.2832); ctx.fill(); }
    ctx.restore(); };
  /* bicouche de phospholipides entre x0 et x1 centrée en y : membrane(c, x0, x1, y, {ep, gap}) */
  B.membrane = function(c, x0, x1, y, opt){ opt = opt || {}; var ctx = c.ctx, ep = opt.ep || 22, step = opt.step || 13, skip = opt.skip || [];
    ctx.save(); for (var x = x0 + step / 2; x < x1; x += step){
      var out = skip.some(function(s){ return x > s[0] && x < s[1]; }); if (out) continue;
      [[-1, y - ep / 2], [1, y + ep / 2]].forEach(function(p){ var hy = p[1], ty = hy + (p[0] < 0 ? 1 : -1) * ep * .55;
        ctx.strokeStyle = "#c7a96b"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - 2, hy); ctx.lineTo(x - 2.5, ty); ctx.moveTo(x + 2, hy); ctx.lineTo(x + 2.5, ty); ctx.stroke();
        B.ball(c, x, hy, 4.2, "#e8b94a"); }); }
    ctx.restore(); };
  /* chromosome à 1 ou 2 chromatides : chrom(c, x, y, L, col, {dbl, angle, w}) ; dbl = 2 chromatides jointes au centromère (X) */
  B.chrom = function(c, x, y, L, col, opt){ opt = opt || {}; var ctx = c.ctx, w = opt.w || Math.max(3, L * .16); ctx.save(); ctx.translate(x, y); ctx.rotate(opt.angle || 0); ctx.lineCap = "round";
    function arm(sg){ ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(-sg * L * .17, -L / 2); ctx.quadraticCurveTo(0, 0, sg * L * .17, L / 2); ctx.stroke(); }
    if (opt.dbl){ arm(1); arm(-1); } else { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(0, -L / 2); ctx.lineTo(0, L / 2); ctx.stroke(); }
    ctx.fillStyle = mix(col, -.35); ctx.beginPath(); ctx.arc(0, 0, w * .62, 0, 6.2832); ctx.fill(); ctx.restore(); };
  /* flèche courbe fine (flux) */
  B.flow = function(c, x1, y1, x2, y2, col, w){ S.draw.arrow(c, x1, y1, x2, y2, col || "#7b8694", w || 2); };
  /* bandeau de défi : état "ok" ou en cours, dessiné en haut du canevas */
  /* AIDES-REFONTE-BEGIN */
  /* découpe du canevas : dessin (d) + graphique (g) ; côte à côte si le canevas est large, sinon l'un sous l'autre */
  B.split = function(c, frac, wideMin){ var W = c.W, H = c.H, f = frac || .56;
    if (W >= (wideMin || 700)){ var dw = Math.round(W * f); return {wide:true, d:{x:0, y:0, w:dw, h:H}, g:{x:dw, y:0, w:W - dw, h:H}}; }
    var dh = Math.round(H * f); return {wide:false, d:{x:0, y:0, w:W, h:dh}, g:{x:0, y:dh, w:W, h:H - dh}}; };
  /* repère dans un rectangle R = {x,y,w,h} du canevas (même API que S.draw.axes, coordonnées absolues) */
  B.axes = function(c, R, opt){ var ctx = c.ctx; opt = opt || {};
    if (opt.panel !== false) S.draw.panel(c, R.x + 3, R.y + 3, R.w - 6, R.h - 6, {shadow:false});
    ctx.save(); ctx.translate(R.x, R.y); var a = opt.frame ? B.frameAxes({ctx:ctx, W:R.w, H:R.h}, opt) : S.draw.axes({ctx:ctx, W:R.w, H:R.h}, opt); ctx.restore();
    var ax = {x0:a.x0, x1:a.x1, y0:a.y0, y1:a.y1, L:a.L + R.x, R:a.R + R.x, T:a.T + R.y, B:a.B + R.y};
    ax.X = function(x){ return R.x + a.X(x); }; ax.Y = function(y){ return R.y + a.Y(y); };
    ax.ix = function(px){ return a.ix(px - R.x); }; ax.iy = function(py){ return a.iy(py - R.y); };
    ax.has = function(p, m){ m = m == null ? 14 : m; return p.x >= ax.L - m && p.x <= ax.R + m && p.y >= ax.T - m && p.y <= ax.B + m; };
    ax.cx = function(x){ return Math.max(ax.L, Math.min(ax.R, ax.X(x))); }; ax.cy = function(y){ return Math.max(ax.T, Math.min(ax.B, ax.Y(y))); };
    return ax; };
  /* courbe donnée par une liste de points [[x,y],…] dans un repère ax (découpée au cadre) */
  B.poly = function(c, ax, pts, col, w, dash){ var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T - 2, ax.R - ax.L, ax.B - ax.T + 4); ctx.clip();
    ctx.strokeStyle = col; ctx.lineWidth = w || 2.4; ctx.lineJoin = "round"; ctx.setLineDash(dash || []); ctx.beginPath();
    pts.forEach(function(p, i){ var x = ax.X(p[0]), y = Math.max(-2 * c.H, Math.min(3 * c.H, ax.Y(p[1]))); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.restore(); };
  /* défi chiffré : make(n) → objet défi {txt}, test(défi) → {ok, info} ; bouton « Nouveau défi » ; premier défi lancé d'office */
  B.defi = function(k, make, test, label){ var st = {cur:null, ok:false, won:0, n:0};
    st.next = function(){ st.cur = make(st.n++); st.ok = false; };
    st.check = function(){ if (!st.cur) return null; var r = test(st.cur) || {}; if (r.ok && !st.ok){ st.ok = true; st.won++; } r.ok = st.ok || r.ok; return r; };
    st.banner = function(c, y){ if (!st.cur) return; var r = st.check(); B.wrapGoal(c, (r.ok ? "✓ Réussi : " : "◎ Défi : ") + st.cur.txt, r.ok, y); return r; };
    st.btn = k.button(label || "Nouveau défi", function(){ st.next(); });
    st.next(); return st; };
  /* petit générateur pseudo-aléatoire reproductible */
  B.rng = function(seed){ var s = seed || 7; return function(){ s = (s * 16807) % 2147483647; return s / 2147483647; }; };
  /* ion / molécule étiquetée */
  B.ion = function(c, x, y, r, col, txt, a){ B.ball(c, x, y, r, col, {text:txt, size:Math.max(6.5, r * .95), alpha:a}); };
  /* afficheur à aiguille (voltmètre) : dial(c, x, y, r, v, vmin, vmax, {unit, ticks, label, zones:[[a,b,col]]}) */
  B.dial = function(c, x, y, r, v, v0, v1, o){ var ctx = c.ctx; o = o || {}; var a0 = Math.PI * 1.1, a1 = Math.PI * 1.9;
    function A(u){ return a0 + (Math.max(v0, Math.min(v1, u)) - v0) / (v1 - v0) * (a1 - a0); }
    ctx.save(); S.draw.panel(c, x - r - 10, y - r - 12, 2 * r + 20, r + 40, {radius:10});
    (o.zones || []).forEach(function(z){ ctx.strokeStyle = z[2]; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r - 4, A(z[0]), A(z[1])); ctx.stroke(); });
    ctx.strokeStyle = "#a3adba"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke();
    (o.ticks || []).forEach(function(t){ var a = A(t); ctx.beginPath(); ctx.moveTo(x + (r - 2) * Math.cos(a), y + (r - 2) * Math.sin(a)); ctx.lineTo(x + (r + 3) * Math.cos(a), y + (r + 3) * Math.sin(a)); ctx.stroke();
      S.draw.text(c, S.fmt(t, 0), x + (r + 10) * Math.cos(a), y + (r + 10) * Math.sin(a), {size:8.5, color:"#7b8694", weight:600}); });
    var a = A(v); ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r - 6) * Math.cos(a), y + (r - 6) * Math.sin(a)); ctx.stroke();
    ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(x, y, 3.5, 0, 6.2832); ctx.fill(); ctx.restore();
    S.draw.text(c, (o.fmt ? o.fmt(v) : S.fmt(v, 0)) + (o.unit ? " " + o.unit : ""), x, y + 14, {size:12, color:"#0f1b2d", mono:true, weight:600});
    if (o.label) S.draw.text(c, o.label, x, y - r - 3, {size:9.5, color:"#5f6b7a"}); };
  /* couleur d'un indicateur universel selon le pH */
  B.phColor = function(ph){ var st = [[3,"#d62f2f"],[4.5,"#ee7a2a"],[5.5,"#f2b632"],[6.5,"#d7d23c"],[7.2,"#5cae4a"],[8,"#2f9e86"],[9,"#2f6fbf"],[10.5,"#5a3fa8"]];
    if (ph <= st[0][0]) return st[0][1]; for (var i = 1; i < st.length; i++) if (ph <= st[i][0]){ var u = (ph - st[i - 1][0]) / (st[i][0] - st[i - 1][0]);
      var p = parseInt(st[i - 1][1].slice(1), 16), q = parseInt(st[i][1].slice(1), 16); function ch(n, s){ return (n >> s) & 255; }
      return "rgb(" + [16, 8, 0].map(function(s){ return Math.round(ch(p, s) + (ch(q, s) - ch(p, s)) * u); }).join(",") + ")"; } return st[st.length - 1][1]; };
  /* bandeau de défi sur une ou deux lignes (coupé aux mots) */
  B.wrapGoal = function(c, txt, ok, y){ var ctx = c.ctx, col = ok ? S.draw.palette.green : S.draw.palette.amber, maxW = c.W - 26, words = txt.split(" "), lines = [""];
    ctx.save(); ctx.font = "800 11px Mulish, system-ui, sans-serif";
    words.forEach(function(w){ var tr = lines[lines.length - 1] ? lines[lines.length - 1] + " " + w : w; if (ctx.measureText(tr).width > maxW && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = tr; });
    ctx.restore(); y = y == null ? 13 : y;
    lines.slice(0, 3).forEach(function(l, i){ S.draw.label(c, l, c.W / 2, y + i * 17, {color:col, size:11}); }); return y + lines.length * 17; };
  /* nombre à décimales fixes (virgule belge, signe −) : 7,40 */
  B.f = function(x, d){ if (!isFinite(x)) return "—"; var s = Math.abs(x).toFixed(d).replace(".", ","); return (x < 0 && +Math.abs(x).toFixed(d) !== 0 ? "−" : "") + s; };
  /* repère « cadre » : axes toujours à gauche et en bas (utile quand 0 est au milieu de l'échelle) */
  B.frameAxes = function(c, o){ var ctx = c.ctx, L = o.l || 46, Rr = o.r || 16, T = o.t || 16, Bm = o.b || 34, W = c.W, H = c.H;
    var a = {x0:o.x0, x1:o.x1, y0:o.y0, y1:o.y1, L:L, R:W - Rr, T:T, B:H - Bm};
    a.X = function(x){ return L + (x - o.x0) / (o.x1 - o.x0) * (W - L - Rr); }; a.Y = function(y){ return H - Bm - (y - o.y0) / (o.y1 - o.y0) * (H - T - Bm); };
    a.ix = function(px){ return o.x0 + (px - L) / (W - L - Rr) * (o.x1 - o.x0); }; a.iy = function(py){ return o.y0 + (H - Bm - py) / (H - T - Bm) * (o.y1 - o.y0); };
    var sx = o.stepX || (o.x1 - o.x0) / 5, sy = o.stepY || (o.y1 - o.y0) / 5, v;
    ctx.save(); ctx.lineWidth = 1; ctx.strokeStyle = "#eef1f5"; ctx.beginPath();
    for (v = Math.ceil(o.x0 / sx - 1e-9) * sx; v <= o.x1 + 1e-9; v += sx){ ctx.moveTo(Math.round(a.X(v)) + .5, T); ctx.lineTo(Math.round(a.X(v)) + .5, H - Bm); }
    for (v = Math.ceil(o.y0 / sy - 1e-9) * sy; v <= o.y1 + 1e-9; v += sy){ ctx.moveTo(L, Math.round(a.Y(v)) + .5); ctx.lineTo(W - Rr, Math.round(a.Y(v)) + .5); }
    ctx.stroke(); ctx.strokeStyle = "#a3adba"; ctx.lineWidth = 1.25; ctx.beginPath(); ctx.moveTo(L + .5, T); ctx.lineTo(L + .5, H - Bm + .5); ctx.lineTo(W - Rr, H - Bm + .5); ctx.stroke();
    ctx.font = "600 10.5px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#7b8694"; ctx.textAlign = "center"; ctx.textBaseline = "top";
    var lastX = -1e9; for (v = Math.ceil(o.x0 / sx - 1e-9) * sx; v <= o.x1 + 1e-9; v += sx){ var lx = o.fx ? o.fx(v) : S.fmt(Math.abs(v) < 1e-9 ? 0 : v, 3), px = a.X(v), w = ctx.measureText(lx).width; if (px - w / 2 < lastX + 6) continue; ctx.fillText(lx, px, H - Bm + 5); lastX = px + w / 2; }
    ctx.textAlign = "right"; ctx.textBaseline = "middle"; for (v = Math.ceil(o.y0 / sy - 1e-9) * sy; v <= o.y1 + 1e-9; v += sy) ctx.fillText(o.fy ? o.fy(v) : S.fmt(Math.abs(v) < 1e-9 ? 0 : v, 3), L - 5, a.Y(v));
    ctx.font = "700 11px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#2c3a4e";
    if (o.xl){ ctx.textAlign = "right"; ctx.textBaseline = "top"; ctx.fillText(o.xl, W - Rr, H - Bm + 19); }
    if (o.yl){ ctx.textAlign = "left"; ctx.textBaseline = "bottom"; ctx.fillText(o.yl, Math.max(4, L - 30), T - 3); }
    ctx.restore(); return a; };
  /* AIDES-REFONTE-END */
  B.goal = function(c, txt, ok, y){ var col = ok ? S.draw.palette.green : S.draw.palette.amber; S.draw.label(c, (ok ? "✓ " : "◎ ") + txt, c.W / 2, y == null ? 16 : y, {color: col, size: 12}); };
})(window.SFA);

/* aides de dessin des simulations de biologie refaites en vague 7 (29/12/2026) : style « labo épuré » et « schéma 2D », nuit comprise (mode studio) ; chargées ici, servies à tous les chapitres */
var BIOX = window.BIOX = (function(){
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
  var KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {}, PN = 0;
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : [m[2], 2]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++PN > 3000){ PC = {}; PN = 0; } return (PC[t] = out); }
  X.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = X.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  /* o = {s (corps), w (graisse), c (couleur), a (left, right, center), halo, hw} ; renvoie la largeur */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = X.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width; }); }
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
  X.head = function(ctx, W, big, small, chip, al){ var mob = W < 420, s = mob ? 23 : 27, cs = mob ? 12.5 : 13.5, ct = chip ? [].concat(chip.t) : [], cw = 0, ss = mob ? 13.5 : 15; if (typeof big === "string") big = [[big]];
    X.card(ctx, 10, 10, W - 20, 72); var tb = X.segW(ctx, big, 19), t = ct.filter(function(z){ return tb + X.tagW(ctx, z, cs) + 10 <= W - 50; })[0]; if (chip && !t && al < 1){ t = ct[0]; big = []; } if (t) cw = X.tagW(ctx, t, cs) + 10;
    while (s > 15 && X.segW(ctx, big, s) + cw > W - 50) s -= 0.5; if (t) X.tag(ctx, t, W - 22, 37.5, {s:cs, a:"right", c:chip.c || X.MUT});
    ctx.save(); if (al != null) ctx.globalAlpha *= al; X.seg(ctx, big, 24, 37.5, s, "left"); X.fit(ctx, small, 24, 65, W - 46, {s:ss, w:700, a:"left"}); ctx.restore(); };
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
    o.xt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], a.X(t[0]), B + 11, {s:12.2, w:600, c:X.MUT}); }); o.yt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], L - 9, a.Y(t[0]), {s:o.sy || 12.2, w:600, c:X.MUT, a:"right"}); });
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
  /* ---- volume ---- */
  /* bille ombrée : image préparée une fois par couleur, puis recopiée à la taille voulue */
  var SP = {}; X.sprite = function(col){ if (SP[col]) return SP[col]; var q = document.createElement("canvas"), s = 128, g, x; q.width = q.height = s; x = q.getContext("2d"); g = x.createRadialGradient(s * 0.36, s * 0.32, s * 0.02, s * 0.5, s * 0.5, s * 0.5); g.addColorStop(0, X.shade(col, 0.72)); g.addColorStop(0.32, X.shade(col, 0.22)); g.addColorStop(0.68, col); g.addColorStop(1, X.shade(col, -0.42)); x.fillStyle = g; x.beginPath(); x.arc(s / 2, s / 2, s / 2 - 1, 0, 6.2832); x.fill(); return (SP[col] = q); };
  X.ball = function(ctx, x, y, r, col, al){ if (!(r > 0.3) || al <= 0.01) return; if (al < 1){ ctx.save(); ctx.globalAlpha *= al; } ctx.drawImage(X.sprite(col), x - r, y - r, 2 * r, 2 * r); if (al < 1) ctx.restore(); };
  /* surface de protéine : réunion de billes S = [[x, y, z, r, couleur], …] éclairée point par point, contour sombre aux ruptures de relief ; image gardée en mémoire */
  var SF = {}, SN = 0; X.surf = function(ctx, key, S, w, h, o){ o = o || {}; var sc = o.sc || Math.min(3, Math.max(1.5, Math.round(ctx.getTransform().a * 2) / 2)), k = key + "|" + sc + "|" + Math.round(w) + "|" + Math.round(h); if (SF[k]) return SF[k]; if (++SN > 160){ SF = {}; SN = 0; }
    var W = Math.ceil(w * sc), H = Math.ceil(h * sc), q = document.createElement("canvas"), x = q.getContext("2d"), Z = new Float32Array(W * H).fill(-1e9), I = new Int16Array(W * H).fill(-1), im = x.createImageData(W, H), d = im.data, i, j, px, py, n, C = S.map(function(b){ return hex(b[4]); }), ed = (o.edge || 5) * sc; q.width = W; q.height = H;
    S.forEach(function(b, m){ var cx = (b[0] + w / 2) * sc, cy = (b[1] + h / 2) * sc, r = b[3] * sc, z0 = b[2] * sc, x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(W - 1, Math.ceil(cx + r)), y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(H - 1, Math.ceil(cy + r)); for (py = y0; py <= y1; py++) for (px = x0; px <= x1; px++){ var dx = px - cx, dy = py - cy, e = r * r - dx * dx - dy * dy; if (e <= 0) continue; var z = z0 + Math.sqrt(e); n = py * W + px; if (z > Z[n]){ Z[n] = z; I[n] = m; } } });
    for (py = 0; py < H; py++) for (px = 0; px < W; px++){ n = py * W + px; if (I[n] < 0) continue; var b = S[I[n]], r = b[3] * sc, nx = (px - (b[0] + w / 2) * sc) / r, ny = (py - (b[1] + h / 2) * sc) / r, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)), li = 0.66 + 0.4 * Math.max(0, -0.45 * nx - 0.6 * ny + 0.66 * nz), c = C[I[n]], g = 0, lim = 0;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function(t){ var a = px + t[0], e = py + t[1], m = e * W + a; if (a < 0 || e < 0 || a >= W || e >= H || I[m] < 0){ lim = 1; return; } if (Z[n] < Z[m] - ed) g = 1; else if (I[m] !== I[n] && Z[n] < Z[m]) g = Math.max(g, 0.35); });
      li *= lim ? 0.6 : 1 - 0.34 * g; li *= X.clamp(0.86 + 0.14 * Z[n] / ((o.prof || 40) * sc), 0.7, 1.06); i = n * 4; for (j = 0; j < 3; j++) d[i + j] = Math.max(0, Math.min(255, c[j] * li + (li > 1 ? (li - 1) * 120 : 0))); d[i + 3] = 255; }
    x.putImageData(im, 0, 0); return (SF[k] = q); };
  X.putSurf = function(ctx, key, S, x, y, w, h, o){ var q = X.surf(ctx, key, S, w, h, o); ctx.drawImage(q, x - w / 2, y - h / 2, w, h); };
  /* hasard reproductible */
  X.rng = function(s){ return function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }; };
  /* cordon en volume le long d'une ligne : bord sombre, corps, reflet */
  X.tube = function(ctx, P, w, col, o){ o = o || {}; if (P.length < 2) return; X.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = o.cap || "round"; if (o.al != null) ctx.globalAlpha *= o.al; function tr(c, l, dx, dy){ ctx.strokeStyle = c; ctx.lineWidth = l; ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0] + dx, q[1] + dy); else ctx.moveTo(q[0] + dx, q[1] + dy); }); ctx.stroke(); }
      tr(X.shade(col, -0.36), w, 0, 0); tr(col, w * 0.76, -w * 0.03, -w * 0.05); if (w > 3.4) tr(X.shade(col, 0.42), w * 0.26, -w * 0.1, -w * 0.17); ctx.restore(); }); };
  /* bâton entre deux atomes, moitié de chaque couleur */
  X.bond = function(ctx, a, b, w, c1, c2){ var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; function tr(p, q, col){ ctx.strokeStyle = X.shade(col, -0.3); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.strokeStyle = X.shade(col, 0.22); ctx.lineWidth = w * 0.45; ctx.beginPath(); ctx.moveTo(p[0] - w * 0.1, p[1] - w * 0.12); ctx.lineTo(q[0] - w * 0.1, q[1] - w * 0.12); ctx.stroke(); } ctx.lineCap = "butt"; tr(a, [mx, my], c1); tr([mx, my], b, c2); };
  /* couleurs des atomes */
  X.EL = {C:"#5a6577", H:"#e9edf3", O:"#d63a2f", N:"#3566c4", P:"#d98a1f", S:"#d9b52e"}; X.RA = {C:0.4, H:0.27, O:0.42, N:0.42, P:0.54, S:0.5};
  /* rotations : [x, y, z] tourné de a autour de x, de b autour de y */
  X.rx = function(v, a){ var c = Math.cos(a), s = Math.sin(a); return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c]; }; X.ry = function(v, a){ var c = Math.cos(a), s = Math.sin(a); return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]; }; X.rz = function(v, a){ var c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]; };
  X.e = function(t, a, b){ return X.ease(X.u(t, a, b)); };
  /* suite d'images clés : K = [[t, valeur], …], adoucie entre deux clés */
  X.keys = function(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return X.lerp(K[i - 1][1], K[i][1], X.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
  /* titre courant d'une démo : L = [[début, …], …] */
  X.at = function(t, L){ var r = L[0]; L.forEach(function(z){ if (t >= z[0]) r = z; }); return r; };
  X.clip = function(ctx, x, y, w, h, r, fn){ ctx.save(); X.rr(ctx, x, y, w, h, r); ctx.clip(); fn(); ctx.restore(); };
  /* n chiffres significatifs, puissance de dix si besoin (exposant dessiné) */
  X.sg = function(x, n){ if (!x) return "0"; var e = Math.floor(Math.log10(Math.abs(+x.toPrecision(n))) + 1e-12); if (e >= -3 && e < 5) return X.fx(+x.toPrecision(n), Math.max(0, n - 1 - e)); var p = x.toExponential(n - 1).split("e"); return p[0].replace(".", ",").replace("-", "−") + "·10^{" + p[1].replace("+", "").replace("-", "−") + "}"; };
  X.htm = function(s){ return String(s).replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>").replace(/_\{([^}]*)\}/g, "<sub>$1</sub>"); };
  /* pose des étiquettes : première place libre ; O = obstacles [[x0, y0, x1, y1], …], cadre B ; C = [[x, y, alignement], …] de la meilleure à la moins bonne */
  X.poser = function(ctx, B){ var O = [], q = {O:O}; q.line = function(P, r){ r = r || 3; for (var i = 1; i < P.length; i++){ var a = P[i - 1], b = P[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5)); for (var j = 0; j <= n; j++){ var x = X.lerp(a[0], b[0], j / n), y = X.lerp(a[1], b[1], j / n); O.push([x - r, y - r, x + r, y + r]); } } }; q.dot = function(x, y, r){ O.push([x - r, y - r, x + r, y + r]); };
    q.put = function(t, C, o){ var s = o.s || 13.5, L = X.tw(ctx, t, s, o.w || 800), bc = 1e9, b0 = null; C.forEach(function(c, i){ var x0 = c[2] === "right" ? c[0] - L : c[2] === "center" ? c[0] - L / 2 : c[0], b = [x0 - 3, c[1] - s * 0.55, x0 + L + 3, c[1] + s * 0.5], k = i * 0.2; if (b[0] < B[0] + 2 || b[2] > B[2] - 2 || b[1] < B[1] || b[3] > B[3]) k += 1000; O.forEach(function(z){ if (Math.min(b[2], z[2]) > Math.max(b[0], z[0]) && Math.min(b[3], z[3]) > Math.max(b[1], z[1])) k += z[4] ? 300 : 4; }); var brut = k; if (o.mem && o.mem[o.key] === i) k -= o.tient || 3.7; if (k < bc){ bc = k; b0 = [c, b, i, brut]; } }); if (o.mem) o.mem[o.key] = b0[2]; if (o.seul && b0[3] >= 4) return null; b0[1].push(1); O.push(b0[1]); X.T(ctx, t, b0[0][0], b0[0][1], {s:s, w:o.w || 800, c:o.c, a:b0[0][2] || "left", halo:o.halo === undefined ? true : o.halo}); return b0[1]; }; return q; };
  /* souris et doigt en coordonnées logiques ; un geste interrompu (défilement de la page) se termine comme un geste fini */
  X.ptr = function(c, V, fn){ var last = {x:0, y:0}, on = false; c.pointer(function(ty, z){ last = V.pt(z); if (ty === "down") on = true; if (ty === "up") on = false; fn(ty, last); }); c.cv.addEventListener("pointercancel", function(){ if (on){ on = false; fn("up", last); } }); };
  /* décimales utiles seulement : 6 ; 0,125 */
  X.tr = function(v, d){ var s = X.fx(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };
  /* note mise à jour seulement si elle change */
  X.note = function(k){ var n = k.note("", ""), v = null; return function(h, kd){ if (v !== h + kd){ v = h + kd; n.set(h, kd || ""); } }; };
  /* curseur, bouton : cacher ou montrer sa case */
  X.show = function(o, on){ var e = o && (o.el || o); while (e && !(e.classList && e.classList.contains("ctl"))) e = e.parentNode; if (e){ var v = on ? "" : "none"; if (e.style.display !== v) e.style.display = v; } };
  return X;
})();
/* géométries des monomères (Å), produites par verif/geo.py : brin β, amylose α(1→4), brin d’ADN étiré ; x = axe de la chaîne, d = pas, tw = rotation par monomère */
var GEO1 = {"aa":{"d":3.416,"tw":-178.05,"at":[["N",-1.23,0.28,0.31],["C",-0.01,0.79,-0.3],["C",1.23,0.27,0.43],["O",1.31,0.35,1.65],["H",-1.35,0.36,1.31],["H",0.03,0.44,-1.33],["R",-0.01,2.79,-0.3]],"b":[[0,1,1],[1,2,1],[2,3,2],[0,4,1],[1,5,1],[1,6,1]],"lien":[2,0],"av":[["O",2.2,-0.27,-0.33],["H",2.9,-0.56,0.28]],"ap":[["H",-1.96,-0.15,-0.24]],"p":1.33},"glc":{"d":4.343,"tw":-158.66,"at":[["C",-2.09,-0.82,-0.0],["C",-1.3,-1.21,1.26],["C",0.13,-0.68,1.18],["C",0.78,-1.12,-0.13],["C",-0.09,-0.69,-1.32],["O",-1.43,-1.22,-1.2],["C",0.48,-1.2,-2.64],["O",-0.38,-0.83,-3.72],["O",-1.92,-0.68,2.44],["O",0.91,-1.19,2.28],["O",2.09,-0.54,-0.22]],"b":[[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],[4,6,1],[6,7,1],[1,8,1],[2,9,1],[3,10,1]],"lien":[10,0],"av":[["H",2.2,0.35,0.14]],"ap":[["O",-2.25,0.58,0.01],["H",-2.85,0.82,-0.72]],"cyc":[0,1,2,3,4,5]},"nuc":{"d":6.3,"tw":0.0,"var":{"A":{"at":[["P",-2.73,-0.68,0.05],["O",-2.88,-1.34,1.38],["O",-3.05,-1.64,-1.04],["O",-1.21,-0.21,-0.11],["C",-0.73,0.28,-1.37],["C",0.6,0.98,-1.18],["O",0.38,2.41,-1.15],["C",1.31,0.65,0.12],["O",2.73,0.68,-0.05],["C",0.94,1.83,1.03],["C",0.92,3.0,0.05],["N",0.08,4.12,0.49],["C",0.41,5.45,0.36],["C",-1.15,4.06,1.1],["N",-1.62,5.29,1.35],["C",-0.65,6.16,0.89],["N",1.47,6.08,-0.16],["C",1.36,7.4,-0.07],["N",0.35,8.12,0.44],["C",-0.73,7.51,0.96],["N",-1.73,8.2,1.46]],"b":[[0,1,2],[0,2,1],[0,3,1],[3,4,1],[4,5,1],[5,6,1],[5,7,1],[7,8,1],[7,9,1],[9,10,1],[10,6,1],[10,11,1],[11,12,1],[11,13,1],[12,15,1],[12,16,1],[13,14,1],[14,15,1],[15,19,1],[16,17,1],[17,18,1],[18,19,1],[19,20,1]],"cyc":[[11,12,15,14,13],[12,16,17,18,19,15]]},"T":{"at":[["P",-2.73,-0.68,0.05],["O",-2.88,-1.34,1.38],["O",-3.05,-1.64,-1.04],["O",-1.21,-0.21,-0.11],["C",-0.73,0.28,-1.37],["C",0.6,0.98,-1.18],["O",0.38,2.41,-1.15],["C",1.31,0.65,0.12],["O",2.73,0.68,-0.05],["C",0.94,1.83,1.03],["C",0.92,3.0,0.05],["N",0.08,4.12,0.49],["C",0.51,5.42,0.31],["N",-0.28,6.46,0.72],["C",-1.47,6.25,1.3],["C",-1.9,4.91,1.48],["C",-1.14,3.9,1.09],["O",1.6,5.63,-0.23],["O",-2.14,7.22,1.65],["C",-3.21,4.57,2.12]],"b":[[0,1,2],[0,2,1],[0,3,1],[3,4,1],[4,5,1],[5,6,1],[5,7,1],[7,8,1],[7,9,1],[9,10,1],[10,6,1],[10,11,1],[11,12,1],[11,16,1],[12,13,1],[12,17,1],[13,14,1],[14,15,1],[14,18,1],[15,16,1],[15,19,1]],"cyc":[[11,12,13,14,15,16]]},"G":{"at":[["P",-2.73,-0.68,0.05],["O",-2.88,-1.34,1.38],["O",-3.05,-1.64,-1.04],["O",-1.21,-0.21,-0.11],["C",-0.73,0.28,-1.37],["C",0.6,0.98,-1.18],["O",0.38,2.41,-1.15],["C",1.31,0.65,0.12],["O",2.73,0.68,-0.05],["C",0.94,1.83,1.03],["C",0.92,3.0,0.05],["N",0.08,4.12,0.49],["C",0.41,5.45,0.36],["C",-1.15,4.06,1.1],["N",-1.62,5.29,1.35],["C",-0.65,6.16,0.89],["N",1.47,6.08,-0.16],["C",1.36,7.4,-0.07],["N",0.35,8.12,0.44],["C",-0.73,7.51,0.96],["O",-1.69,8.07,1.45],["N",2.37,8.11,-0.56]],"b":[[0,1,2],[0,2,1],[0,3,1],[3,4,1],[4,5,1],[5,6,1],[5,7,1],[7,8,1],[7,9,1],[9,10,1],[10,6,1],[10,11,1],[11,12,1],[11,13,1],[12,15,1],[12,16,1],[13,14,1],[14,15,1],[15,19,1],[16,17,1],[17,18,1],[17,21,1],[18,19,1],[19,20,1]],"cyc":[[11,12,15,14,13],[12,16,17,18,19,15]]},"C":{"at":[["P",-2.73,-0.68,0.05],["O",-2.88,-1.34,1.38],["O",-3.05,-1.64,-1.04],["O",-1.21,-0.21,-0.11],["C",-0.73,0.28,-1.37],["C",0.6,0.98,-1.18],["O",0.38,2.41,-1.15],["C",1.31,0.65,0.12],["O",2.73,0.68,-0.05],["C",0.94,1.83,1.03],["C",0.92,3.0,0.05],["N",0.08,4.12,0.49],["C",0.51,5.42,0.31],["N",-0.28,6.46,0.72],["C",-1.47,6.25,1.3],["C",-1.9,4.91,1.48],["C",-1.14,3.9,1.09],["O",1.61,5.6,-0.23],["N",-2.23,7.28,1.7]],"b":[[0,1,2],[0,2,1],[0,3,1],[3,4,1],[4,5,1],[5,6,1],[5,7,1],[7,8,1],[7,9,1],[9,10,1],[10,6,1],[10,11,1],[11,12,1],[11,16,1],[12,13,1],[12,17,1],[13,14,1],[14,15,1],[14,18,1],[15,16,1]],"cyc":[[11,12,13,14,15,16]]}},"lien":[8,0],"av":[["H",3.24,-0.14,0.01]],"ap":[["O",-3.55,0.65,-0.05],["H",-3.51,0.97,-0.97]],"suc":[10,9,7,5,6]}};


/* refonte vague 7 (29/12/2026) : les monomères, en vraies molécules, s'accrochent un par un ; chaque liaison libère une H₂O qui tombe dans le compte ; la chaîne se ferme, puis l'eau revient et la défait */
(function(){
var D = BIOX, NV = 10, NR = 6, FAR = 4.6, GAP = 3.4, CUT = 0.36;
var RC = ["#2f8a74", "#8b6cc0", "#c58a2c", "#4f86bd", "#b8607a", "#7a9440"], BC = {A: "#3c8f62", T: "#b8607a", G: "#c58a2c", C: "#4f86bd"}, SQ = "ATGCTAGC";
var TY = {
  aa: {m: 128, ex: 0, un: "acide aminé", pl: "acides aminés", li: "liaison peptidique", a: "H_{2}N", b: "COOH", roll: 0, rx: 0.42, rk: 1.12, note: "Masse moyenne d'un acide aminé libre : 128 g/mol. R : chaîne latérale, différente d'un acide aminé à l'autre. Formes neutres dessinées ; à pH 7, un acide aminé libre porte NH<sub>3</sub><sup>+</sup> et COO<sup>−</sup>."},
  glc: {m: 180.16, ex: 2, un: "glucose", pl: "glucoses", li: "liaison glycosidique", a: "bout réducteur", b: "bout non réducteur", roll: 1.5708, rx: 0.95, rk: 1.05, note: "Glucose α, liaisons α(1→4) comme dans le glycogène et l'amidon. La chaîne s'allonge par son bout non réducteur (OH du carbone 4). Fermée en cercle de 6 à 8 glucoses, c'est une cyclodextrine."},
  nuc: {m: 327, ex: 0, un: "nucléotide", pl: "nucléotides", li: "liaison phosphodiester", a: "5′", b: "3′", roll: -1.5708, rx: 0.2, rk: 1.2, note: "Masse moyenne d'un nucléotide d'ADN : 327 g/mol. Un seul brin, étiré ; il s'allonge par son bout 3′."}
};
SFA.sim({
  id:"ub-c01-condensation", ch:"c01", tag:"Macromolécules",
  titre:"Condensation et hydrolyse : compter les liaisons et l'eau",
  resume:"Les monomères s'accrochent un par un : à chaque liaison, une molécule d'eau s'en va. Combien de liaisons, combien d'eau, quelle masse ?",
  but:"Regarde la chaîne s'allonger : chaque liaison libère une H<sub>2</sub>O. Clique une liaison pour l'hydrolyser, clique encore pour la refaire, ferme la chaîne en cercle, change de monomère. Fais glisser la molécule pour la tourner. Défi : retrouve n à partir de la masse.",
  aRetenir:"Une chaîne linéaire de n monomères contient n − 1 liaisons ; sa formation libère n − 1 molécules d'eau (condensation) et son hydrolyse complète en consomme n − 1. Masse du polymère = n·M − (n − 1)·18,02. Une chaîne cyclique a n liaisons. En général : liaisons = monomères − nombre de chaînes ouvertes.",
  piege:"« n monomères, n liaisons » est faux pour une chaîne linéaire (n − 1), mais juste pour une chaîne circulaire (plasmide, peptide cyclique).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), GE = {}, st = {n: 8, P: [], pc: null, k: 0, kg: 0, sc: 0, cx: 0, cy: 0, rx: 0, ry: 0, fx: 99, T: 0, goal: null, fade: 1, hy: null, co: 0, ph: 0, tof: 0, ids: []};
    var tp = k.seg("Monomère", [["aa", "Acide aminé"], ["glc", "Glucose"], ["nuc", "Nucléotide"]], "aa", function(){ stop(); st.goal = null; pleine(+nn.value); });
    var nn = k.slider("Nombre de monomères n", 2, 300, 1, 8, "", function(v){ stop(); pleine(v); });
    var cy = k.toggle("Chaîne cyclique (circulaire)", false, function(v){ stop(); if (v){ if (st.n < NR) pleine(NR, false); st.hy = null; st.kg = 1; st.pc.g = 1; st.P.forEach(function(q){ q.g = 1; }); } else { if (st.pc.p >= 0.9) hydro(); st.kg = 0; st.pc.g = CUT; } cy.set(v); });
    k.button("＋ Un monomère (condensation)", function(){ stop(); purge(); if (st.n >= 300) return; if (cy.value){ pleine(st.n + 1, true); return; } st.hy = null; st.n++; st.ids.push(st.ids[st.ids.length - 1] + 1); st.P.push(bond(0, 1)); st.fx = 999; nn.set(st.n); }, true);
    k.button("− Un monomère (hydrolyse)", function(){ stop(); purge(); if (st.n <= (cy.value ? NR : 2)) return; if (cy.value){ pleine(st.n - 1, true); return; } hydro(); st.P[st.n - 2].g = 0; st.fx = 999; });
    k.button("Tout hydrolyser", function(){ stop(); purge(); hydro(); var ann = st.pc.p >= 0.9 ? 2 : 0; if (cy.value){ cy.set(false); st.kg = 0; st.pc.g = CUT; } st.P.forEach(function(q, i){ q.g = CUT; q.d = ann + Math.min(i * 0.25, 2.5); }); });
    k.button("Défi : retrouver n", function(){ stop(); var N = 3 + Math.floor(Math.random() * 40); st.goal = {n: N, t: tp.value}; pleine(2, false); });
    var demo = D.demo(k, prep), ro = k.readouts(["Liaisons formées", "H₂O libérées", "Masse du polymère (g/mol)", "Somme des monomères libres (g/mol)"]), nt = D.note(k);
    function bond(p, g){ return {p: p, g: g, w: p >= 1 ? 1 : 0, d: 0, z: 0}; }
    /* hydrolyse : chaque liaison qui se rompt compte une eau consommée */
    function hydro(){ if (st.hy === null){ st.hy = 1; st.co = 0; } }
    function pleine(n, on){ on = (on === undefined ? cy.value : on) && n >= NR; st.hy = null; st.n = n; st.P = []; st.ids = []; st.ph = st.tof = 0; for (var i = 0; i < n; i++){ st.ids.push(i); if (i < n - 1) st.P.push(bond(1, 1)); } cy.set(on); st.k = st.kg = on ? 1 : 0; st.pc = on ? bond(1, 1) : bond(CUT, CUT); st.fx = 999; st.snap = 1; nn.set(n); }
    /* un geste termine les départs en cours : le monomère qui s'en allait est parti */
    function parti(){ if (st.P.pop().p >= 0.9) st.co++; st.ids.pop(); st.n--; nn.set(st.n); }
    function purge(){ while (st.P.length > 1 && st.P[st.P.length - 1].g === 0) parti(); }
    function stop(){ if (demo.on){ var r = st.pc.p >= 0.9; demo.stop(); st.fade = 1; pleine(8, r); } st.wake = 9; }
    /* première coupure d'un anneau, à la liaison i : la chaîne est renumérotée à partir de là, sans que l'image saute (ph : rotation de l'anneau, tof : torsion) */
    function ouvre(i){ var n = st.n, m = i + 1, g = GEO1[tp.value], T = st.P.concat([st.pc]);
      if (m < n){ T = T.slice(m).concat(T.slice(0, m)); st.pc = T.pop(); st.P = T; st.ids = st.ids.slice(m).concat(st.ids.slice(0, m)); st.ph = tour(st.ph + m * 2 * Math.PI / n); st.tof = tour(st.tof - (Math.abs(g.tw) < 1 ? 0 : m * 2 * Math.PI * Math.round(n * Math.abs(g.tw) / 360) / n)); if (n > NV) st.f0 = st.fx = (((st.f0 - m) % n) + n) % n; }
      cy.set(false); st.kg = 0; st.pc.g = CUT; }
    function tour(a){ return a - 2 * Math.PI * Math.round(a / 2 / Math.PI); }
    /* ---- démo ---- */
    var N0 = 8, T1 = 0.1, D1 = 3.2, TL = 3.03, T2 = 4.7, DT = 0.62, DB = 1.15, TV = T2 + 5 * DT + 0.9 * DB, TM = TV + 2.1, TC = TM + 2.6, TW = TC + 2.35, TH = TW + 2.7, DH = 0.6, TI = TH + 1.75, TE = TI + 6 * DH + 0.55, TF = TE + 2.6;
    function prep(){ tp.set("aa"); cy.set(false); st.goal = null; pleine(N0); st.rx = st.ry = 0; st.drag = null; drive(0); st.snap = 1; }
    function deb(i){ return i ? T2 + (i - 1) * DT : T1; }
    function drive(t){ var i, q, b, d, h;
      for (i = 0; i < N0 - 1; i++){ q = st.P[i]; b = deb(i); d = i ? DB : D1; h = TI + i * DH;
        if (t < h){ q.p = i ? D.u(t, b, b + d) : D.keys(t, [[b, 0], [1.25, 0.35], [2, 0.5], [2.6, 0.72], [b + d, 1]]); q.w = D.u(t, i ? b + 0.72 * d : 2.6, (i ? b + 0.72 * d : 2.6) + 0.85); }
        else { q.w = 1 - D.u(t, h, h + 0.48); q.p = 1 - (1 - CUT) * D.u(t, h + 0.48, h + 0.9); } q.z = D.u(t, h + 0.85, h + 1.5); }
      st.k = t < TH ? D.e(t, TC + 0.2, TC + 1.7) : 1 - D.e(t, TH + 1, TH + 1.8); q = st.pc;
      if (t < TH){ q.p = CUT + (1 - CUT) * D.u(t, TC + 1.5, TC + 2.5); q.w = D.u(t, TC + 2.1, TC + 2.95); } else { q.w = 1 - D.u(t, TH + 0.25, TH + 0.85); q.p = 1 - (1 - CUT) * D.u(t, TH + 0.85, TH + 1.2); }
      st.fade = Math.min(D.u(t, -0.12, 0.25), 1 - D.u(t, TF - 0.3, TF)); cy.set(st.k > 0.5); return t > TF; }
    function vis(){ var v = 1; if (!demo.on || demo.t > TV) return st.n; while (v < st.n && st.P[v - 1].p > 0) v++; return v; }
    /* ---- hors démo : chaque liaison va vers son but ---- */
    function vie(dt){ var i, q, L = st.P.concat([st.pc]), p0; /* l'anneau ne s'ouvre qu'une fois la liaison rompue */ if (!(st.kg < st.k && st.pc.p > CUT)) st.k += D.clamp(st.kg - st.k, -dt / 1.3, dt / 1.3); if (Math.abs(st.kg - st.k) < 1e-3) st.k = st.kg;
      for (i = 0; i < L.length; i++){ q = L[i]; p0 = q.p; if (q === st.pc && q.g === 1 && st.k < 0.98) continue; if (q.d > 0){ q.d -= dt; continue; } if (q.g === CUT && q.p === CUT && q !== st.pc) q.z = Math.min(1, q.z + dt / 0.7); else if (q.z > 0){ q.z = Math.max(0, q.z - dt / 0.6); if (q.g === 1) continue; } if (q.g === 1){ if (q.p < 1) q.p = Math.min(1, q.p + dt / 1.6); if (q.p > 0.72) q.w = Math.min(1, q.w + dt / 0.8); } else if (q.w > 0) q.w = Math.max(0, q.w - dt / 0.7); else if (q.p !== q.g) q.p = q.p > q.g ? Math.max(q.g, q.p - dt / 0.8) : q.g; if (p0 >= 0.9 && q.p < 0.9) st.co++; }
      while (st.P.length > 1 && st.P[st.P.length - 1].g === 0 && st.P[st.P.length - 1].p <= 0) parti();
      if (st.hy !== null && !st.co && !L.some(function(q){ return q.g !== 1 && q.p >= 0.9; })) st.hy = null; }
    function compte(){ var o = {l: 0, w: 0, ch: 1}; st.P.forEach(function(q){ if (q.p >= 0.9) o.l++; else if (q.p > 0 || !demo.on) o.ch++; }); if (st.pc.p >= 0.9){ o.l++; o.ch--; } o.w = o.l; o.c = demo.on ? (demo.t >= TH ? N0 - o.l : null) : st.hy === null ? null : st.co; return o; }
    /* écart entre deux voisins selon l'avancement p : arrivée, attente, départ de l'eau, accrochage */
    function ecart(p){ return p >= 1 ? 0 : p > 0.72 ? GAP * (1 - D.ease((p - 0.72) / 0.28)) : p > 0.35 ? GAP : GAP + (FAR - GAP) * (1 - D.ease(p / 0.35)); }
    D.ptr(c, V, function(ty, p){ var i, h = null, S0 = GE.sc; if (ty !== "move") st.wake = 9;
      (GE.li || []).forEach(function(q){ if (Math.hypot(p.x - q[0], p.y - q[1]) < q[2]) h = q[3]; }); var inS = D.inBox(S0, p), inB = D.inBox(GE.co, p, 2) && st.n > NV;
      if (ty === "move"){ c.cv.style.cursor = h != null ? "pointer" : inS || inB ? "grab" : "default"; return; }
      if (ty === "down"){ st.drag = {x: p.x, y: p.y, h: h, m: 0, s: inS, b: inB}; if (h != null || inS || inB) stop(); }
      if (ty === "drag" && st.drag){ var q = st.drag, dx = p.x - q.x, dy = p.y - q.y; q.m += Math.abs(dx) + Math.abs(dy); if (q.b) st.fx = foc(p); else if (q.s && q.m > 4){ st.ry = D.clamp(st.ry + dx * 0.01, -1.3, 1.3); st.rx += dy * 0.012; } q.x = p.x; q.y = p.y; }
      if (ty === "up" && st.drag){ if (st.drag.m <= 5 && st.drag.h != null){ i = st.drag.h; purge(); var B = i >= st.n - 1 ? st.pc : st.P[i];
        if (st.pc.g === 1 && st.pc.p >= 0.9){ hydro(); ouvre(Math.min(i, st.n - 1)); }
        else if (B !== st.pc){ if (cy.value){ cy.set(false); st.kg = 0; st.pc.g = CUT; } if (B.g === 1){ if (B.p >= 0.9) hydro(); B.g = CUT; } else { st.hy = null; B.g = 1; } } } else if (st.drag.b && st.drag.m <= 5) st.fx = foc(p); st.drag = null; } });
    function foc(p){ var b = 1e9, j = 0; (GE.be || []).forEach(function(q, i){ var d = Math.hypot(p.x - q[0], p.y - q[1]); if (d < b){ b = d; j = i; } }); return j; }
    /* ---- la chaîne en 3D ---- */
    function chaine(ctx, X0, Y0, w, h, dt){
      function BP(j){ j = ((j % n) + n) % n; return j < n - 1 ? st.P[j] : st.pc; }
      var ty = tp.value, g = GEO1[ty], Y = TY[ty], n = st.n, nv = vis(), a = 0, b = nv - 1, win = n > NV, i, j, s = [0], gc = ecart(st.pc.p), A = [], B = [], R = [], LI = [], WA = [];
      var yy = [0], sg = 1; for (i = 1; i < nv; i++){ var zz = D.ease(st.P[i - 1].z); s.push(s[i - 1] + g.d + ecart(st.P[i - 1].p) * (1 - zz) + 0.6 * zz); yy.push(yy[i - 1] + sg * zz * (ty === "nuc" ? 15 : 10.5)); if (zz > 0) sg = -sg; }
      if (win){ var f = st.k > 0.5 ? D.clamp(st.fx, 0, n - 1) : D.clamp(st.fx, 3.5, n - 4.5); st.f0 = st.f0 == null || st.snap ? f : st.f0 + (f - st.f0) * (1 - Math.exp(-dt / 0.15)); a = Math.floor(st.f0 - 5); b = Math.ceil(st.f0 + 5); if (!(st.k > 0)){ a = Math.max(0, a); b = Math.min(n - 1, b); } s = []; yy = []; for (i = a; i <= b; i++){ zz = i > a ? BP(i - 1) : null; s[i] = zz ? s[i - 1] + g.d + ecart(zz.p) : 0; yy[i] = 0; } }
      var L = n * g.d + gc + (win ? 0 : (s[nv - 1] - (nv - 1) * g.d) * D.u(st.k, 0.17, 0.5)), K = Math.max(st.k, win ? 0 : 0.17) * 2 * Math.PI / L, s0 = win ? D.lerp(s[Math.floor(st.f0)], s[Math.min(b, Math.floor(st.f0) + 1)], st.f0 % 1) : (s[0] + s[nv - 1]) / 2, tn = g.tw, tc = -360 * Math.round(n * Math.abs(g.tw) / 360) / n, tw = (Math.abs(g.tw) < 1 ? 0 : D.lerp(tn, tc, st.k)) * Math.PI / 180;
      var sp = ty === "aa" ? {6: 0.64, 7: 0.12, 8: 0.54, 9: 0.14, 10: -0.16}[n] || 0 : 0, rx = st.rx + D.lerp(Y.rx, ty === "aa" && n % 2 === 0 ? 1.28 : Y.rk, win ? 0 : st.k) + 0.1 * Math.sin(st.T * 0.9), ry = st.ry - 0.14 + sp * (win ? 0 : st.k) + 0.07 * Math.sin(st.T * 0.6), roll = Y.roll * (win ? 0 : st.k) + st.tof * st.k, ph = win ? 0 : st.ph * st.k;
      function place(j, v){ var q = D.rx([v[0], v[1], v[2]], j * tw + roll), e = s[j] - s0, t = K * e + ph, C = Math.cos(t), N = Math.sin(t), cx = K > 1e-6 ? N / K : e, cz = K > 1e-6 ? (1 - C) / K : 0; var v3 = D.rx(D.ry([cx + q[0] * C - q[2] * N, q[1], cz + q[0] * N + q[2] * C], ry), rx); v3[1] += yy[j]; return v3; }
      for (j = a; j <= b; j++){ var jm = ((j % n) + n) % n, G = g.var ? g.var[SQ[st.ids[jm] % 8]] : g, base = A.length, pb = BP(j), pa = BP(j - 1), al = jm && pa.p < 0.3 ? pa.p / 0.3 : 1, cr = RC[(st.ids[jm] * 5 + 1) % 6];
        if (win) al *= D.clamp(5 - Math.abs(j - st.f0), 0, 1) * (j < 0 || j > n - 1 ? D.u(st.k, 0.05, 0.6) : 1); G.at.forEach(function(z, i){ A.push({e: z[0], q: place(j, [z[1], z[2], z[3]]), al: al, c: z[0] === "R" ? cr : null}); }); G.b.forEach(function(z){ B.push([base + z[0], base + z[1], z[2], 0]); });
        var liA = base + g.lien[0], liB = base + g.lien[1], x;
        R.push({j: jm, o: liA, i: liB, av: null, ap: null, base: base, al: al}); x = R[R.length - 1];
        if (pb.p < 0.5 || (jm === nv - 1 && jm < n - 1)){ x.av = g.av.map(function(z, i){ A.push({e: z[0], q: place(j, [z[1], z[2], z[3]]), al: al, g: 1}); return A.length - 1; }); B.push([liA, x.av[0], 1, 0]); if (x.av[1]) B.push([x.av[0], x.av[1], 1, 0]); }
        if (pa.p < 0.5){ x.ap = g.ap.map(function(z, i){ A.push({e: z[0], q: place(j, [z[1], z[2], z[3]]), al: al, g: 1}); return A.length - 1; }); B.push([liB, x.ap[0], 1, 0]); if (x.ap[1]) B.push([x.ap[0], x.ap[1], 1, 0]); } }
      /* cadrage : tous les atomes visibles (hors fenêtre : les monomères du milieu) */
      var ZM = 0; A.forEach(function(z){ ZM = Math.max(ZM, Math.abs(z.q[2])); }); var PD = Math.max(60, 4.2 * ZM), my = 30, B0 = X0 + 7, B1 = X0 + w - 7, C0 = Y0 + 31 + (st.k < 0.02 ? 4 : 0), C1 = Y0 + h - 9 - (win ? 20 : 0) - (st.k < 0.02 ? 6 : 0), gr = 1, se = 27, x0, x1, y0, y1, it, f = st.snap || !st.sc ? 1 : 1 - Math.exp(-dt / 0.17);
      function bornes(){ x0 = y0 = 1e9; x1 = y1 = -1e9; [1, 0].forEach(function(net){ var a0 = x0, a1 = x1, b0 = y0, b1 = y1; A.forEach(function(z){ if ((z.al > 0.99) !== !!net) return; var pf = PD / (PD - z.q[2]), R = (z.e === "R" ? 0.92 : D.RA[z.e]) * gr * pf, X = z.q[0] * pf, Y = z.q[1] * pf, u = net || a1 < a0 ? 1 : D.clamp(z.al / 0.55, 0, 1); x0 = Math.min(x0, u < 1 ? D.lerp(a0, X - R, u) : X - R); x1 = Math.max(x1, u < 1 ? D.lerp(a1, X + R, u) : X + R); y0 = Math.min(y0, u < 1 ? D.lerp(b0, Y - R, u) : Y - R); y1 = Math.max(y1, u < 1 ? D.lerp(b1, Y + R, u) : Y + R); }); }); }
      for (it = 0; it < 3; it++){ bornes(); se = Math.min((B1 - B0) / (x1 - x0), (C1 - C0) / (y1 - y0), 27); gr = D.clamp(17 / se, 1, 1.4); } bornes();
      if (demo.on && nv === 1) x1 += 9;
      /* assemblage : la caméra recule avant l'arrivée du troisième monomère, puis ne rezoome plus */
      if (demo.on && demo.t < TV){ if (demo.t < 3.7) st.s2 = st.sc || se; else se = Math.min(se, D.lerp(st.s2, Math.min(st.s2, (B1 - B0) / 26), D.e(demo.t, 3.7, 5.2))); if (demo.t > T2) se = Math.min(se, st.sc); }
      var ox = X0 + w / 2, oy = (C0 + C1) / 2; st.sc += (se - st.sc) * f; st.cx += ((x0 + x1) / 2 - st.cx) * f; st.cy += ((y0 + y1) / 2 - st.cy) * f; st.snap = 0;
      { st.sc = Math.min(st.sc, (B1 - B0) / (x1 - x0), (C1 - C0) / (y1 - y0)); var hx = (B1 - B0) / 2 / st.sc, hy = (C1 - C0) / 2 / st.sc; st.cx = D.clamp(st.cx, x1 - hx, x0 + hx); st.cy = D.clamp(st.cy, y1 - hy, y0 + hy); }
      var sc = st.sc; function scr(q){ var pf = PD / (PD - q[2]); return [ox + (q[0] * pf - st.cx) * sc, oy - (q[1] * pf - st.cy) * sc, pf]; }
      A.forEach(function(z){ z.s = scr(z.q); });
      var T = [];   /* tout trier par profondeur */
      B.forEach(function(z){ var p = A[z[0]], q = A[z[1]]; if (q.e === "R"){ var u = 1 - 0.8 * 0.92 * gr / 2; q = {e: "R", c: q.c, al: q.al, q: q.q, s: [D.lerp(p.s[0], q.s[0], u), D.lerp(p.s[1], q.s[1], u), q.s[2]]}; } T.push([(p.q[2] + q.q[2]) / 2 - 0.05, 1, p, q, z[2]]); });
      function lien(o, i, p, id){ var P1 = A[o], P2 = A[i], l = Math.hypot(P1.q[0] - P2.q[0], P1.q[1] - P2.q[1], P1.q[2] - P2.q[2]) / l0, u = D.u(p, 0.82, 1) * (1 - D.u(l, 1.35, 1.5)) * Math.min(P1.al, P2.al); if (u > 0) T.push([(P1.q[2] + P2.q[2]) / 2 + 0.05, 2, P1, P2, u]); LI.push([(P1.s[0] + P2.s[0]) / 2, (P1.s[1] + P2.s[1]) / 2, Math.max(9, sc * 0.9), id, l, u]); }
      /* longueur normale de la liaison : deux voisins sur une chaîne droite */ var l0; { var G0 = (g.var ? g.var[SQ[0]] : g).at, z1 = G0[g.lien[0]], z2 = G0[g.lien[1]], q2 = D.rx([z2[1], z2[2], z2[3]], (Math.abs(g.tw) < 1 ? 0 : g.tw) * Math.PI / 180); l0 = Math.hypot(z1[1] - q2[0] - g.d, z1[2] - q2[1], z1[3] - q2[2]); }
      for (i = 0; i < R.length - 1; i++) lien(R[i].o, R[i + 1].i, BP(R[i].j).p, R[i].j);
      if (!win && st.k > 0.6 && R.length === n) lien(R[n - 1].o, R[0].i, st.pc.p, n - 1);
      /* molécules d'eau : OH d'un côté + H de l'autre, puis chute vers le compte */
      function eau(q, r1, r2, id){ if (q.p < 0.5 || q.p <= CUT) return; if (q.w >= 1) return; var u = D.ease((q.p - 0.5) / 0.22), m1 = A[r1.o].s, m2 = A[r2.i].s, up = [(m1[0] + m2[0]) / 2, (m1[1] + m2[1]) / 2 + sc * 2.6 + 8]; WA.push({id: id, u: u, w: D.ease(q.w), m: up, at: [m1, m2]}); }
      for (i = 0; i < R.length - 1; i++) eau(BP(R[i].j), R[i], R[i + 1], R[i].j); if (!win && st.k > 0.6 && R.length === n) eau(st.pc, R[n - 1], R[0], n - 1);
      /* halo orange : les deux groupes qui vont partir */
      R.forEach(function(r, m){ var nx = R[m + 1] || (st.k > 0.9 && !win && m === n - 1 ? R[0] : null); if (!nx || !r.av || !nx.ap) return; var p = BP(r.j).p, gl = Math.min(D.u(p, 0.2, 0.34), 1) * (p < 0.5 && (demo.on ? demo.t < TH : BP(r.j).g === 1) ? 1 : 0); if (gl > 0) r.av.concat(nx.ap).forEach(function(q){ var z = A[q]; T.push([z.q[2] - 0.6, 3, z, gl]); }); r.gl = gl; });
      A.forEach(function(z){ T.push([z.q[2], 0, z]); }); if (g.cyc) R.forEach(function(r){ T.push([-90, 4, g.cyc.map(function(q){ return A[r.base + q].s; }), "#b9c4d6", 0.35 * r.al]); });
      if (g.var) R.forEach(function(r){ var kd = SQ[st.ids[r.j] % 8]; g.var[kd].cyc.forEach(function(cy2){ var P = cy2.map(function(q){ return A[r.base + q]; }), z = 0; P.forEach(function(q){ z += q.q[2]; }); T.push([z / P.length - 0.1, 4, P.map(function(q){ return q.s; }), BC[kd], 0.55 * r.al]); }); });
      T.sort(function(p, q){ return p[0] - q[0]; }); GE.li = LI; GE.at = A;
      D.clip(ctx, X0 + 1, Y0 + 1, w - 2, h - 2, 12, function(){ D.raw(ctx, function(){
        T.forEach(function(z){ var p = z[2], q = z[3], r;
          if (z[1] === 1){ var bw = Math.max(1.6, sc * 0.17 * gr), c1 = p.c || D.EL[p.e], c2 = q.c || D.EL[q.e]; ctx.save(); ctx.globalAlpha *= Math.min(p.al, q.al); if (z[4] === 2){ var dx = q.s[0] - p.s[0], dy = q.s[1] - p.s[1], l = Math.hypot(dx, dy) || 1, ex = -dy / l * bw * 0.75, ey = dx / l * bw * 0.75; D.bond(ctx, [p.s[0] + ex, p.s[1] + ey], [q.s[0] + ex, q.s[1] + ey], bw * 0.72, c1, c2); D.bond(ctx, [p.s[0] - ex, p.s[1] - ey], [q.s[0] - ex, q.s[1] - ey], bw * 0.72, c1, c2); } else D.bond(ctx, p.s, q.s, bw, c1, c2); ctx.restore(); }
          else if (z[1] === 2){ ctx.save(); ctx.globalAlpha *= z[4]; D.bond(ctx, p.s, q.s, Math.max(3.4, sc * 0.3) * (1 + D.u(sc, 21, 16)), "#1f9d6b", "#1f9d6b"); ctx.restore(); }
          else if (z[1] === 3){ ctx.save(); ctx.globalAlpha *= q * 0.95; D.disc(ctx, p.s[0], p.s[1], D.RA[p.e] * sc * gr * p.s[2] + Math.max(3.4, sc * 0.17), "#f0a432"); ctx.restore(); }
          else if (z[1] === 4){ ctx.save(); ctx.globalAlpha *= z[4]; ctx.fillStyle = z[3]; ctx.beginPath(); p.forEach(function(m, i){ if (i) ctx.lineTo(m[0], m[1]); else ctx.moveTo(m[0], m[1]); }); ctx.closePath(); ctx.fill(); ctx.restore(); }
          else { r = (p.e === "R" ? 0.92 : D.RA[p.e]) * sc * gr * p.s[2]; D.ball(ctx, p.s[0], p.s[1], r, p.c || D.EL[p.e], p.al); if (r > 7.4 || (p.e === "R" && r > 7)){ var ts = Math.min(r * 1.12, 15); if (ts >= 11) { ctx.save(); ctx.globalAlpha *= p.al; D.T(ctx, p.e, p.s[0], p.s[1] + 0.5, {s: ts, w: 800, c: p.e === "H" ? "#33415a" : "#ffffff"}); ctx.restore(); } } } }); }); });
      return {W: WA, R: R, A: A, sc: sc, nv: nv, win: win, a: a, b: b}; }
    /* molécule d'eau à l'écran : O rouge, deux H à 104,5° ; e = px par Å */
    function h2o(ctx, x, y, e, al, an){ an = an || 0; [[-0.912], [0.912]].forEach(function(q, i){ var a = Math.PI / 2 + q[0] + an; D.bond(ctx, [x, y], [x + Math.cos(a) * e * 0.96, y + Math.sin(a) * e * 0.96], Math.max(1.4, e * 0.2), D.EL.O, D.EL.H); D.ball(ctx, x + Math.cos(a) * e * 0.96, y + Math.sin(a) * e * 0.96, e * 0.34, D.EL.H, al); }); D.ball(ctx, x, y, e * 0.5, D.EL.O, al); }
    var LB1 = ro.el.querySelectorAll("small")[1]; function lab1(t){ if (LB1.textContent !== t) LB1.textContent = t; }
    function mas(v){ return D.fx(v, TY[tp.value].ex); }
    function num(j){ var n = st.n; return st.pc.p >= 0.9 ? ((j % n) + n) % n + 1 : D.clamp(j, 0, n - 1) + 1; }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, ty = tp.value, Y = TY[ty], n = st.n, t = demo.on ? demo.t : -1, o = compte(), eq = Y.ex ? "= " : "≈ ", cyc = st.pc.p >= 0.9, i, big, sm, chip = null, dk = D.dk(ctx);
      /* ---- bandeau ---- */
      var nl = N0 + " acides aminés";
      if (demo.on){ var H = D.at(t, [[0, "Relier 8 acides aminés", ["combien de molécules d'eau libérées ?"]], [1.55, "Un OH et un H s'en vont", ["un de chaque acide aminé"]], [TL, "Une H_{2}O est libérée", ["c'est la condensation : une liaison peptidique se forme", "condensation : une liaison se forme"]], [T2 + 0.35, "Une H_{2}O par liaison", ["chaque acide aminé ajouté en libère une"]], [TV, "7 liaisons, 7 H_{2}O", ["8 acides aminés en chaîne linéaire : n − 1"], "G"], [TM, "Chaîne : M ≈ 898 g/mol", ["8 × 128 − 7 × 18,02 : on retire l'eau partie", "8 × 128 − 7 × 18,02"], "B"], [TC, "Et si la chaîne se ferme ?", ["les deux bouts se relient à leur tour"]], [TW, "8 liaisons, 8 H_{2}O", ["chaîne cyclique : n monomères, n liaisons"], "G"], [TH, "Hydrolyse : l'eau revient", ["une H_{2}O consommée par liaison coupée"]], [TE, "8 H_{2}O consommées", ["hydrolyse complète : 8 acides aminés libres", "8 acides aminés libres"], "B"]]);
        big = [[H[1], H[3] === "G" ? D.GREEN : H[3] === "B" ? D.BLUE : D.INK]]; sm = H[2]; }
      else if (st.goal && st.goal.t === ty){ var ok = n === st.goal.n && o.l === n - 1, cib = st.goal.n * Y.m - (st.goal.n - 1) * 18.02; big = ok ? [["Réussi : n = " + n, D.GREEN]] : [["M " + eq + mas(cib) + " g/mol", D.OTX]]; sm = ok ? [(n - 1) + " liaisons, " + (n - 1) + " H_{2}O : la masse est la bonne", "la masse est la bonne"] : ["règle n : quelle chaîne linéaire a cette masse ?", "quel n donne cette masse ?"]; chip = {t: "défi", c: ok ? D.GREEN : D.OTX}; }
      else if (o.c !== null){ big = [[o.c + " H_{2}O consommée" + (o.c > 1 ? "s" : ""), D.BLUE]]; sm = o.l === 0 ? ["hydrolyse complète : " + n + " " + Y.pl + " libres", n + " " + Y.pl + " libres"] : [n + " monomères − " + o.ch + " morceau" + (o.ch > 1 ? "x" : "") + " = " + o.l + (o.l > 1 ? " liaisons" : " liaison") + " qui reste" + (o.l > 1 ? "nt" : ""), n + " − " + o.ch + " morceau" + (o.ch > 1 ? "x" : "") + " = " + o.l + (o.l > 1 ? " liaisons" : " liaison")]; if (cyc) sm = ["chaîne cyclique de " + n + " " + Y.pl + " : n liaisons", "chaîne cyclique : n liaisons"]; else if (o.l !== n - o.ch) sm = ["il reste " + o.l + (o.l > 1 ? " liaisons" : " liaison")]; }
      else { big = [[o.l + (o.l > 1 ? " liaisons, " : " liaison, ") + o.w + " H_{2}O", o.l ? D.GREEN : D.INK]]; sm = cyc ? ["chaîne cyclique de " + n + " " + Y.pl + " : n liaisons", "chaîne cyclique : n liaisons"] : o.l === n - 1 ? ["chaîne linéaire de " + n + " " + Y.pl + " : n − 1 liaisons", "chaîne linéaire : n − 1 liaisons"] : o.l === 0 ? [n + " " + Y.pl + " libres"] : [n + " monomères − " + o.ch + " morceaux = " + o.l + (o.l > 1 ? " liaisons" : " liaison"), n + " − " + o.ch + " = " + o.l]; if (o.ch > 1 && o.l && o.l !== n - o.ch) sm = [n + " " + Y.pl]; }
      D.head(ctx, W, big, sm, chip);
      /* ---- cartes ---- */
      var X0 = 10, w = W - 20, Y1 = 90, H1 = 272, Y2 = 370, H2 = 134, Y3 = 512, H3 = 98; D.card(ctx, X0, Y1, w, H1); D.card(ctx, X0, Y2, w, H2); D.card(ctx, X0, Y3, w, H3); GE.sc = [X0, Y1, X0 + w, Y1 + H1]; GE.co = [X0, Y2, X0 + w, Y2 + H2];
      ctx.save(); ctx.globalAlpha = st.fade; var Q = chaine(ctx, X0, Y1, w, H1, dt), L1 = GE.li.slice(); ctx.restore();
      /* ---- compte : monomères numérotés, une H₂O sous chaque liaison ---- */
      var vu = Q.nv, SL = [], BE = [], es = Math.min(13, (w - 32) / n * 0.25), yb = Y2 + 60, ys = Y2 + 108, cw = (w - 32) / n, r;
      function vol(){ ctx.save(); ctx.globalAlpha = st.fade; D.raw(ctx, function(){ Q.W.forEach(function(q){ var S1 = SL[q.id], x = D.lerp(q.m[0], S1[0], D.ease(Math.min(1, q.w * 1.8))), y = D.lerp(q.m[1], S1[1] - 3, q.w * q.w), e = D.lerp(Q.sc, n <= 12 ? es : 7, q.w); if (q.u < 1){ x = D.lerp((q.at[0][0] + q.at[1][0]) / 2, q.m[0], q.u); y = D.lerp((q.at[0][1] + q.at[1][1]) / 2, q.m[1], q.u); } h2o(ctx, x, y, e, 1); }); }); ctx.restore(); }
      if (n <= 12){ r = Math.min(16, cw * 0.33); for (i = 0; i < n; i++) BE.push([26 + cw * (i + 0.5), yb]); for (i = 0; i < n; i++) SL.push([26 + cw * (i + 1) - (i === n - 1 ? cw * 0.22 : 0), ys]); vol();
        D.raw(ctx, function(){ for (i = 0; i < n - 1; i++){ var p = st.P[i].p; if (i + 1 < vu && p >= 0.9) D.line(ctx, [[BE[i][0] + r, yb], [BE[i + 1][0] - r, yb]], "#1f9d6b", 5); else if (i + 1 < vu) D.line(ctx, [[BE[i][0] + r + 3, yb], [BE[i + 1][0] - r - 3, yb]], dk ? "#4a5a75" : "#c9d1dc", 1.6, [3, 3]); }
          if (cyc) D.line(ctx, [[BE[n - 1][0] + r, yb], [BE[n - 1][0] + r + 5, yb], [BE[n - 1][0] + r + 5, yb - r - 4], [BE[0][0] - r - 5, yb - r - 4], [BE[0][0] - r - 5, yb], [BE[0][0] - r, yb]], "#1f9d6b", 3.4); });
        for (i = 0; i < Math.min(n, vu); i++){ D.raw(ctx, function(){ D.ball(ctx, BE[i][0], BE[i][1], r, D.nt(ctx, ty === "aa" ? "#2c62a8" : ty === "glc" ? "#b0762a" : "#3c8f62")); }); if (r > 8) D.raw(ctx, function(){ D.T(ctx, "" + (i + 1), BE[i][0], BE[i][1] + 0.5, {s: r > 13 ? 15 : 12.5, w: 800, c: dk ? "#0d1421" : "#ffffff"}); }); }
        for (i = 0; i < n - 1; i++) if (st.P[i].p > 0.3) GE.li.push([(BE[i][0] + BE[i + 1][0]) / 2, yb, cw * 0.3, i]); if (cyc) GE.li.push([BE[n - 1][0] + r + 5, yb - r, 11, n - 1]); }
      else { var LP = serp(26, Y2 + 40, w - 32, 80, cyc && st.k > 0.5), sp = LP.L / (cyc ? n : n - 1); r = Math.min(8.5, sp * 0.4); for (i = 0; i < n; i++) BE.push(LP.at(i * sp)); for (i = 0; i < n; i++) SL.push([W - 60, Y2 + 17]); vol();
        D.raw(ctx, function(){ for (i = 0; i < n - 1; i++) if (st.P[i].p >= 0.9) D.line(ctx, [BE[i], BE[i + 1]], "#1f9d6b", Math.max(1.4, r * 0.7)); if (cyc) D.line(ctx, [BE[n - 1], BE[0]], "#1f9d6b", Math.max(1.4, r * 0.7)); var c0 = D.nt(ctx, ty === "aa" ? "#2c62a8" : ty === "glc" ? "#b0762a" : "#3c8f62"); for (i = 0; i < n; i++) D.ball(ctx, BE[i][0], BE[i][1], r, Math.abs((((i - st.f0) % n) + 1.5 * n) % n - n / 2) <= 4.3 ? "#f0a432" : c0); }); }
      GE.be = BE;
      /* eaux arrivées, puis eaux en route (elles passent d'une carte à l'autre) */
      if (n <= 12) D.raw(ctx, function(){ for (i = 0; i < n; i++){ var q = i < n - 1 ? st.P[i] : st.pc; if (q.w >= 1 && q.p > 0.5) h2o(ctx, SL[i][0], SL[i][1] - 3, es, 1); } });
      var ha = D.halo(ctx), ps = mob ? 13.5 : 15.5, t1 = o.c !== null && D.tw(ctx, n + " " + Y.pl, ps, 800) + D.tw(ctx, "10 liaisons" + "10 H_{2}O consommées", ps, 800) + 72 > W ? "n = " + vu : vu + " " + (vu > 1 ? Y.pl : Y.un), t2 = o.l + (o.l > 1 ? " liaisons" : " liaison"), w1 = D.tw(ctx, t1, ps, 800), w2 = D.tw(ctx, t2, ps, 800), hc = o.c !== null, nw = hc ? o.c : o.w, t3 = D.pick(ctx, [nw + " H_{2}O " + (hc ? "consommée" : "libérée") + (nw > 1 ? "s" : ""), nw + " H_{2}O"], ps, 800, W - 48 - w1 - w2 - 24), w3 = D.tw(ctx, t3, ps, 800);
      D.T(ctx, t1, 24, Y2 + 17, {s: ps, w: 800, a: "left", halo: ha}); D.T(ctx, t2, D.clamp(W / 2 + 10, 24 + w1 + 12 + w2 / 2, W - 24 - w3 - 12 - w2 / 2), Y2 + 17, {s: ps, w: 800, c: D.GREEN, halo: ha}); D.T(ctx, t3, W - 24, Y2 + 17, {s: ps, w: 800, c: hc ? D.BLUE : D.RED, a: "right", halo: ha});
      /* ---- masse ---- */
      var muet = demo.on && t < TM, nm = vu, tot = nm * Y.m, eauM = o.l * 18.02, pol = tot - eauM, bx = 24, bt = W - 48, bw = bt * nm / n, by = Y3 + 34, bh = 24, fr = eauM / tot, xw = bx + bw * (1 - fr);
      D.fit(ctx, [nm + " × " + D.fx(Y.m, Y.ex) + " = " + mas(tot) + " g/mol de monomères", nm + " × " + D.fx(Y.m, Y.ex) + " = " + mas(tot) + " g/mol"], bx, Y3 + 18, bt, {s: mob ? 13.5 : 14.5, w: 700, a: "left", c: D.MUT});
      D.raw(ctx, function(){ var cb = D.nt(ctx, D.BLUE), co = D.nt(ctx, D.RED); if (nm < n){ D.rr(ctx, bx, by, bt, bh, 6); ctx.fillStyle = dk ? "rgba(130,160,210,.12)" : "#eef1f5"; ctx.fill(); } D.rr(ctx, bx, by, bw, bh, 6); ctx.fillStyle = D.lin(ctx, 0, by, 0, by + bh, [[0, D.shade(cb, 0.2)], [1, D.shade(cb, -0.1)]]); ctx.fill(); if (fr > 0){ ctx.save(); D.rr(ctx, bx, by, bw, bh, 6); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, by, 0, by + bh, [[0, D.shade(co, 0.28)], [1, D.shade(co, -0.05)]]); ctx.fillRect(xw, by, bx + bw - xw, bh); ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(xw - 1, by, 2, bh); ctx.restore(); } });
      var ec = o.l ? ["eau : " + o.l + " × 18,02 " + (o.l * 18.02 === +(o.l * 18.02).toFixed(Y.ex) || Y.ex ? "= " : "≈ ") + mas(eauM), "eau : " + mas(eauM)] : [""], lc = (o.l === 0 ? "monomères libres" : o.ch <= 1 ? "chaîne : " + (Y.ex ? "" : "≈ ") + mas(pol) + " g/mol" : "morceaux : " + (Y.ex ? "" : "≈ ") + mas(pol) + " g/mol"), ls = mob ? 13.5 : 14.5; if (muet && o.l) lc = "chaîne : ? g/mol"; var lw = D.T(ctx, lc, bx, by + bh + 17, {s: ls, w: 800, a: "left", c: D.BLUE});
      if (o.l) D.fit(ctx, ec, bx + bt, by + bh + 17, bt - lw - 14, {s: ls, w: 800, a: "right", c: D.RED});
      /* ---- étiquettes de la scène ---- */
      ctx.save(); ctx.globalAlpha = st.fade; var r0 = Q.R[0], rl = Q.R[Q.R.length - 1], ls2 = mob ? 13.5 : 15, one = Q.R.filter(function(r){ return r.gl > 0.5; })[0];
      if (one && Q.sc > 15){ var A1 = Q.A[one.av[0]].s, nx = Q.R[Q.R.indexOf(one) + 1] || r0, A2 = Q.A[nx.ap[0]].s, H1a = ty === "aa" ? "OH" : "H", H2a = ty === "aa" ? "H" : "OH"; var PG = D.poser(ctx, [X0 + 6, Y1 + 32, X0 + w - 6, Y1 + H1 - 8]); Q.A.forEach(function(z){ PG.dot(z.s[0], z.s[1], (z.e === "R" ? 0.92 : D.RA[z.e]) * Q.sc + 1); }); [[H1a, A1, ty === "aa" ? 1 : -1, "g1"], [H2a, A2, -1, "g2"]].forEach(function(z){ var d = Q.sc * 1.65, C = [[0, z[2] * d], [0, -z[2] * d], [d * 1.1, 0], [-d * 1.1, 0], [d, z[2] * d], [-d, z[2] * d], [d, -z[2] * d], [-d, -z[2] * d], [0, 1.4 * z[2] * d], [0, -1.4 * z[2] * d]].map(function(q){ return [z[1][0] + q[0], z[1][1] + q[1], "center"]; }); PG.put(z[0], C, {s: 16, c: D.OTX, halo: ha, mem: st, key: z[3]}); }); }
      var bas = Y1 + 17, ferme = st.k > 0.02;
      var lg = o.l && Q.nv > 1 ? Y.li : null, tf = Q.win ? "monomères " + num(Math.round(st.f0) - 4) + " à " + num(Math.round(st.f0) + 4) + " sur " + n : null, PR = [];
      if (lg){ var wl = D.tw(ctx, lg, mob ? 13 : 14, 800) / 2 + 14; PR.push([W / 2 - wl, Y1, W / 2 + wl, Y1 + 33]); } if (tf){ var wf = D.tw(ctx, tf, 13.5, 700) / 2 + 6; PR.push([W / 2 - wf, Y1 + H1 - 28, W / 2 + wf, Y1 + H1]); }
      /* nom d'un bout : la place libre la plus proche de lui, jamais sur la pastille, le texte du bas ou l'autre nom */
      function bout(cle, t, s0, u){ var tw = D.tw(ctx, t, ls2, 800), best = 1e9, bp = null, M = st[cle]; [u, 0, 35, -35, 70, -70].forEach(function(du, m){ var x = D.clamp(s0[0] + du, 24 + tw / 2, W - 24 - tw / 2); [1, -1].forEach(function(g){ for (var d = 20; d < 102; d += 9){ var y = s0[1] + g * d, co = d * 0.12 + Math.abs(du - u) * 0.12 + (M && M[0] === g && M[1] === m ? 0 : 6);
          if (y < Y1 + 14 || y > Y1 + H1 - 14 || PR.some(function(b){ return x + tw / 2 > b[0] && x - tw / 2 < b[2] && y + 9 > b[1] && y - 9 < b[3]; })) continue;
          Q.A.forEach(function(z){ var ex = Math.max(0, Math.abs(z.s[0] - x) - tw / 2), ey = Math.max(0, Math.abs(z.s[1] - y) - 9), rr = (z.e === "R" ? 1.35 : 0.6) * Q.sc + 1; if (ex * ex + ey * ey < rr * rr) co += 60; }); if (co < best){ best = co; bp = [x, y, g, m]; } } }); });
        if (!bp) return; st[cle] = [bp[2], bp[3]]; var V0 = st[cle + "y"], f = V0 && !(demo.on && demo.t < 0.1) ? 1 - Math.exp(-dt / 0.12) : 1, V1 = V0 ? [D.lerp(V0[0], bp[0] - s0[0], f), D.lerp(V0[1], bp[1] - s0[1], f)] : [bp[0] - s0[0], bp[1] - s0[1]]; st[cle + "y"] = V1; var xx = D.clamp(s0[0] + V1[0], 24 + tw / 2, W - 24 - tw / 2), y2 = D.clamp(s0[1] + V1[1], Y1 + 14, Y1 + H1 - 14); D.T(ctx, t, xx, y2, {s: ls2, w: 800, c: D.MUT, halo: ha}); PR.push([bp[0] - tw / 2 - 6, bp[1] - 9, bp[0] + tw / 2 + 6, bp[1] + 9]); }
      if (!ferme && Q.nv === n && o.ch === 1 && Q.sc < 21){ if (!Q.win || Q.a === 0) bout("ba", Y.a, Q.A[r0.ap ? r0.ap[0] : r0.i].s, ty === "glc" ? 30 : 0); if (!Q.win || Q.b === n - 1) bout("bb", Y.b, Q.A[rl.av ? rl.av[0] : rl.o].s, ty === "glc" ? -30 : 0); }
      if (lg) D.tag(ctx, lg, W / 2, bas, {s: mob ? 13 : 14, c: D.GREEN});
      if (tf) D.T(ctx, tf, W / 2, Y1 + H1 - 16, {s: 13.5, w: 700, c: D.MUT, halo: ha});
      ctx.restore(); V.end();
      /* ---- lectures ---- */
      ro.set(0, "" + o.l); ro.set(1, "" + nw); lab1(hc ? "H₂O consommées" : "H₂O libérées"); ro.set(2, muet ? "?" : o.l === 0 ? "—" : (Y.ex ? "" : "≈ ") + mas(pol)); ro.set(3, mas(tot));
      nt("Bilan d'une liaison : un OH et un H partent ensemble, en une H<sub>2</sub>O. " + Y.note + " Les H qui ne réagissent pas ne sont pas tous dessinés. Dans la cellule, les monomères arrivent activés (ARNt chargé, UDP-glucose, nucléoside triphosphate) : le bilan reste une liaison formée et une H<sub>2</sub>O en moins par monomère ajouté." + (cy.value ? " Chaîne fermée : à partir de " + NR + " monomères ici." : ""), ""); }
    /* longue chaîne : ligne en serpentin (ouverte) ou boucle fermée, paramétrée par la longueur parcourue */
    var SC = {}; function serp(x, y, w, h, cl){ var ke = [x, y, w, h, cl].map(Math.round).join(), P = [], i, a, r, m = 40; if (SC[ke]) return SC[ke];
      function arc(cx, cy, r, a0, a1){ for (var j = 1; j <= m; j++){ var a = a0 + (a1 - a0) * j / m; P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } }
      if (!cl){ r = h / 6; P.push([x + r, y + r - r * 0.0]); P.push([x + w - 2 * r, y + r]); arc(x + w - 2 * r, y + 2 * r + r * 0, r, -Math.PI / 2, Math.PI / 2); P.push([x + 2 * r, y + 3 * r]); arc(x + 2 * r, y + 4 * r, r, -Math.PI / 2, -3 * Math.PI / 2); P.push([x + w - r, y + 5 * r]); }
      else { r = h / 2; var q = r * 0.34; P.push([x + r, y]); P.push([x + w - r, y]); arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2); P.push([x + w * 0.5 + q * 2, y + h]); arc(x + w * 0.5 + q * 2, y + h - q, q, Math.PI / 2, 3 * Math.PI / 2); P.push([x + w - r, y + h - 2 * q]); arc(x + w - r, y + r, r - 2 * q, Math.PI / 2, -Math.PI / 2); P.push([x + r, y + 2 * q]); arc(x + r, y + r, r - 2 * q, -Math.PI / 2, -3 * Math.PI / 2); P.push([x + w * 0.5 - q * 2, y + h - 2 * q]); arc(x + w * 0.5 - q * 2, y + h - q, q, -Math.PI / 2, Math.PI / 2); P.push([x + r, y + h]); arc(x + r, y + r, r, Math.PI / 2, 3 * Math.PI / 2); }
      var S = [0]; for (i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      return (SC[ke] = {L: S[S.length - 1], at: function(d){ var lo = 0, hi = S.length - 1; while (hi - lo > 1){ var md = (lo + hi) >> 1; if (S[md] <= d) lo = md; else hi = md; } var u = S[hi] > S[lo] ? D.clamp((d - S[lo]) / (S[hi] - S[lo]), 0, 1) : 0; return [D.lerp(P[lo][0], P[hi][0], u), D.lerp(P[lo][1], P[hi][1], u)]; }}); }
    prep(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; prep(); } } else vie(dt); render(dt); }).play();
  }
});
})();

/* <v8 ub-c01-gaz-sang> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : poumons et rein en grand ; l'échelle de pH et le diagramme pCO2 – HCO3 suivent */
var ROSE = "#c9566a", RTX = "#a63a4e", BRUN = "#9a4a34", GC = "#525d6c", CO = "CO_{2}", BI = "HCO_{3}^{−}", F = D.fx;
/* situations types, valeurs d'exemple : [pCO2 en mmHg, HCO3 en mmol/L] */
var CAS = {n: [40, 24], a: [25, 24], h: [25, 17], b: [60, 31], d: [25, 10], v: [47, 36]};
function nz(v){ return D.nz(v, 1); }
function phDe(H, p){ return 6.1 + Math.log10(H / (0.03 * p)); }
/* le rein explique-t-il l'écart de HCO3 ? oui quand il compense un trouble respiratoire ; sinon l'acide (ou sa perte) a changé HCO3 */
function parRein(H, p){ var v = phDe(H, p); return p < 40 && H < 24 && v >= 7.4 || p > 40 && H > 24 && v <= 7.402; }
/* trouble d'après le pH arrondi au centième, comme il est affiché : [nom, précision, signe] */
function trouble(H, p){ var v = Math.round(phDe(H, p) * 100) / 100;
  if (v < 7.35) return H < 22 && p > 45 ? ["acidose mixte", "métabolique et respiratoire", -1] : p > 45 ? ["acidose respiratoire", H > 26 ? "compensée en partie par le rein" : "le CO_{2} s'accumule", -1] : H < 22 ? ["acidose métabolique", p < 35 ? "compensée en partie par les poumons" : "le HCO_{3}^{−} manque", -1] : ["acidémie", "deux valeurs à la limite", -1];
  if (v > 7.45) return H > 26 && p < 35 ? ["alcalose mixte", "métabolique et respiratoire", 1] : H > 26 ? ["alcalose métabolique", p > 45 ? "compensée en partie par les poumons" : "le HCO_{3}^{−} est en excès", 1] : p < 35 ? ["alcalose respiratoire", H < 22 ? "compensée en partie par le rein" : "le CO_{2} manque", 1] : ["alcalémie", "deux valeurs à la limite", 1];
  return H >= 22 && H <= 26 && p >= 35 && p <= 45 ? ["normal", "équilibre", 0] : ["normal", "trouble compensé, ou deux troubles opposés", 0]; }
SFA.sim({
  id: "ub-c01-gaz-sang", ch: "c01", tag: "pH · tampon bicarbonate",
  titre: "Gaz du sang : pH = 6,1 + log([HCO₃⁻] / 0,03·pCO₂)",
  resume: "Tu respires trop vite : le CO₂ part et le pH du sang monte. Le rein, lui, met des jours à compenser. Suis le patient sur le diagramme pCO₂ – HCO₃⁻.",
  but: "Les poumons règlent la pCO₂, le rein règle le bicarbonate : utilise les boutons − et + sous chaque organe, ou attrape le point rouge du diagramme. Lis le pH et le nom du trouble, puis essaie les situations de la liste.",
  aRetenir: "Henderson-Hasselbalch pour CO₂/HCO₃⁻ : pH = 6,1 + log([HCO₃⁻] / (0,03·pCO₂)). Normal : HCO₃⁻ ≈ 24 mmol/L, pCO₂ ≈ 40 mmHg → rapport 20 → pH ≈ 7,40. Le pH dépend du RAPPORT, pas d'une seule valeur : sur le diagramme, chaque droite issue de l'origine est une droite d'iso-pH. Pont avec la chimie : tampons et équilibres acide-base.",
  piege: "Une pCO₂ élevée acidifie (CO₂ + H₂O ⇌ H⁺ + HCO₃⁻) : si elle monte la première, c'est la cause d'une acidose respiratoire. Ne confonds pas avec la légère hausse de pCO₂ qui compense une alcalose métabolique. Rappel : le rein corrige HCO₃⁻ (heures-jours), le poumon corrige pCO₂ (minutes) ; une compensation ramène le pH vers 7,40 sans le corriger complètement.",
  build: function(k, S){
    var VH = 620, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 24, st = {T: 0, ph: 0, rein: 0, drag: false, go: null, tr: 1, exc: 0};
    var hc = k.slider("[HCO₃⁻] (réglé par le rein)", 5, 45, 0.5, 24, "mmol/L", main), pc = k.slider("pCO₂ (réglée par les poumons)", 15, 90, 0.5, 40, "mmHg", main);
    var sel = k.select("Situation", [["n", "Normal"], ["a", "Crise d'angoisse : hyperventilation"], ["h", "Altitude, après quelques jours"], ["b", "BPCO : bronches obstruées"], ["d", "Acidocétose diabétique"], ["v", "Vomissements répétés"], ["x", "Réglage libre"]], "n", function(v){ demo.stop(); st.tr = 1; if (CAS[v]) st.go = {p: pc.value, H: hc.value, q: CAS[v], t: 0}; });
    var demo = D.demo(k, function(){ st.go = null; drive(0); });
    var ro = k.readouts(["Rapport HCO₃⁻ / (0,03·pCO₂)", "pH", "Interprétation"]), nt = D.note(k);
    function main(){ demo.stop(); st.go = null; st.tr = 1; sel.set("x"); for (var z in CAS) if (CAS[z][0] === pc.value && CAS[z][1] === hc.value) sel.set(z); }
    function regle(p, H){ pc.set(D.clamp(Math.round(p * 2) / 2, 15, 90)); hc.set(D.clamp(Math.round(H * 2) / 2, 5, 45)); main(); }
    function drive(t){ pc.set(40 - 15 * D.ease(D.u(t, 2, 5.2))); hc.set(24 - 7 * D.ease(D.u(t, 10.8, 14.2))); sel.set(t < 2 ? "n" : t < 5.2 ? "x" : t < 10.8 ? "a" : t < 14.2 ? "x" : "h"); st.tr = 1; }
    function titre(t){ return D.titre(t, [[0, "Tu respires trop vite : et ton pH ?", ["crise d'angoisse : tu hyperventiles", "tu hyperventiles"]],
      [1.8, "Le CO_{2} s'en va", ["la ventilation augmente, la pCO_{2} du sang baisse", "la pCO_{2} du sang baisse"]],
      [5.3, [["pH : 7,40 → 7,61", D.BLUE]], ["alcalose respiratoire : 24 / (0,03 × 25) = 32 au lieu de 20", "alcalose respiratoire : rapport 32, pas 20", "alcalose : rapport 32, pas 20"]],
      [10.2, "Si cela dure, le rein compense", ["en altitude, en quelques jours, il élimine du HCO_{3}^{−}", "en quelques jours, il élimine du HCO_{3}^{−}"]],
      [14.3, [["pH ≈ 7,46 : presque corrigé", D.BLUE]], ["17 / (0,03 × 25) ≈ 22,7 : le rapport revient vers 20", "rapport ≈ 22,7 : il revient vers 20"]],
      [19, "Poumons : minutes ; rein : jours", ["le pH ne dépend que du rapport HCO_{3}^{−} / (0,03 pCO_{2})", "le pH ne dépend que du rapport"]]]); }
    c.pointer(function(tp, q){ var p = V.pt(q), A = G.ax, i, b = null; if (!A) return; (G.bt || []).forEach(function(z){ if (Math.hypot(p.x - z[0], p.y - z[1]) < 19) b = z; });
      var pr = Math.hypot(p.x - A.X(pc.value), p.y - A.Y(hc.value)) < 26, dans = p.x > A.L - 8 && p.x < A.R + 8 && p.y > A.T - 8 && p.y < A.B + 8;
      if (tp === "move"){ c.cv.style.cursor = b ? "pointer" : pr ? "grab" : dans ? "crosshair" : "default"; return; }
      if (tp === "down"){ if (b) regle(pc.value + b[2], hc.value + b[3]); else st.drag = dans || pr; }
      if (st.drag && (tp === "down" || tp === "drag")) regle(A.ix(p.x), A.iy(p.y));
      if (tp === "up") st.drag = false; k.redraw(); });
    /* ---- poumons : boîte de −62 à 62 sur −66 à 52, à l'échelle s ---- */
    function lobe(ctx, g){ ctx.beginPath(); if (g < 0){ ctx.moveTo(-10, -28); ctx.bezierCurveTo(-12, -50, -28, -56, -38, -42); ctx.bezierCurveTo(-56, -14, -64, 20, -60, 45); ctx.bezierCurveTo(-58, 53, -47, 51, -36, 44); ctx.bezierCurveTo(-26, 38, -14, 41, -9, 36); ctx.bezierCurveTo(-7, 12, -8, -8, -10, -28); }
      else { ctx.moveTo(10, -28); ctx.bezierCurveTo(12, -50, 28, -56, 38, -42); ctx.bezierCurveTo(55, -14, 62, 20, 58, 45); ctx.bezierCurveTo(56, 53, 46, 51, 36, 45); ctx.bezierCurveTo(30, 41, 25, 42, 22, 38); ctx.bezierCurveTo(25, 26, 13, 20, 10, 8); ctx.bezierCurveTo(8, -4, 9, -14, 10, -28); } ctx.closePath(); }
    var BR = [[0, -18, -17, -6, 6], [-17, -6, -28, -24, 3.6], [-28, -24, -30, -38, 2.2], [-28, -24, -40, -26, 2.2], [-17, -6, -33, 6, 4], [-33, 6, -48, 4, 2.4], [-33, 6, -42, 24, 2.8], [-42, 24, -52, 34, 2], [-42, 24, -36, 35, 2], [-17, -6, -20, 16, 3], [-20, 16, -16, 30, 2], [-20, 16, -27, 30, 2]];
    function tree(ctx, g, col){ BR.forEach(function(b){ D.line(ctx, [[-g * b[0], b[1]], [-g * b[2], b[3]]], col, b[4]); }); }
    var PL = [[-26, -30], [28, -32], [-44, 2], [43, 0], [-30, 20], [34, 20], [-50, 34], [50, 36], [-18, 4], [20, -12], [-40, -18], [40, -18], [-22, 34], [32, 36], [-52, 18], [52, 18], [-36, 34], [30, 4]];
    function mol(ctx, x, y, r, a, al){ if (al <= 0.02) return; ctx.save(); ctx.globalAlpha *= al; var i, dk = D.dk(ctx); D.raw(ctx, function(){ for (i = -1; i <= 1; i += 2) boule(ctx, x + i * r * 1.25 * Math.cos(a), y + i * r * 1.25 * Math.sin(a), r * 0.86, dk ? "#9fb0c8" : "#8797ae"); boule(ctx, x, y, r, dk ? "#5f7594" : GC); }); ctx.restore(); }
    function boule(ctx, x, y, r, col){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.45, [[0, D.shade(col, 0.6)], [0.5, col], [1, D.shade(col, -0.35)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
    function poumons(ctx, x, y, s, inf, p){ var dk = D.dk(ctx), g, j; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      D.raw(ctx, function(){ /* trachée et anneaux */ ctx.fillStyle = D.lin(ctx, -7, 0, 7, 0, dk ? [[0, "#8a98b0"], [0.4, "#d3dcea"], [1, "#7d8ba5"]] : [[0, "#c4cedb"], [0.4, "#f6f9fc"], [1, "#b3bfce"]]); D.rr(ctx, -6.5, -66, 13, 50, 3); ctx.fill(); [-1, 1].forEach(function(e){ D.line(ctx, [[0, -20], [e * 6, -14], [e * 17, -6]], dk ? "#a9b6cb" : "#c3cedb", 8); D.line(ctx, [[0, -21], [e * 6, -15], [e * 17, -7]], dk ? "#d3dcea" : "#eef3f8", 3.5); }); for (j = 0; j < 8; j++) D.line(ctx, [[-6, -62 + j * 5.6], [6, -62 + j * 5.6]], dk ? "rgba(40,55,80,.55)" : "rgba(95,115,140,.45)", 1.3); });
      for (g = -1; g <= 1; g += 2){ ctx.save(); ctx.translate(g * 8, -14); ctx.scale(1 + inf * 0.085, 1 + inf * 0.06); ctx.translate(-g * 8, 14);
        D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(120,30,50,.28)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; } lobe(ctx, g); ctx.fillStyle = D.rad(ctx, g * 24, -14, 3, 72, dk ? [[0, "#f0a3ad"], [0.55, "#cc6476"], [1, "#8f3a4c"]] : [[0, "#fbd3d6"], [0.55, "#ea9aa4"], [1, "#c9566a"]]); ctx.fill(); ctx.restore();
          ctx.save(); lobe(ctx, g); ctx.clip(); tree(ctx, g, dk ? "rgba(255,235,238,.42)" : "rgba(255,250,250,.8)"); var fi = dk ? "rgba(70,15,30,.5)" : "rgba(150,45,65,.38)"; if (g < 0){ D.line(ctx, [[-62, -2], [-40, -10], [-9, -14]], fi, 1.2); D.line(ctx, [[-62, -6], [-44, 18], [-24, 44]], fi, 1.2); } else D.line(ctx, [[62, -8], [40, 14], [24, 46]], fi, 1.2); ctx.restore();
          lobe(ctx, g); ctx.strokeStyle = dk ? "#f0a3ad" : "#b4485c"; ctx.lineWidth = 1.1; ctx.stroke(); }); ctx.restore(); }
      var n = p / 5; for (j = 0; j < PL.length; j++){ var q = PL[j]; mol(ctx, q[0] * (1 + inf * 0.07) + 1.2 * Math.sin(st.T * 1.3 + j * 2.1), q[1] + 1.2 * Math.cos(st.T * 1.1 + j * 1.7), 3.3, j * 1.1 + st.T * 0.5, D.clamp(n - j, 0, 1)); }
      /* CO2 expiré, à chaque expiration */
      var u = ((st.ph / 6.2832 - 0.25) % 1 + 1) % 1; for (j = 0; j < 3; j++){ var w = (u - j * 0.1) / 0.45; if (w > 0 && w < 1) mol(ctx, (j - 1) * 2.4 + Math.sin(j * 2 + w * 5) * 1.2, -18 - w * 46, 3.1, j + w * 3, Math.min(1, w * 5, (1 - w) * 4)); }
      ctx.restore(); }
    /* ---- rein en coupe : boîte de −34 à 30 sur −50 à 50, hile à gauche ---- */
    function bean(ctx, e){ ctx.beginPath(); ctx.moveTo(-20 + e, -12); ctx.bezierCurveTo(-34 + e, -22 + e, -34 + e, -50 + e, -6, -50 + e); ctx.bezierCurveTo(24 - e, -50 + e, 32 - e, -22, 32 - e, 0); ctx.bezierCurveTo(32 - e, 22, 24 - e, 50 - e, -6, 50 - e); ctx.bezierCurveTo(-34 + e, 50 - e, -34 + e, 22 - e, -20 + e, 12); ctx.bezierCurveTo(-13 + e, 5, -13 + e, -5, -20 + e, -12); ctx.closePath(); }
    var PY = [[-10, -32, -1.9], [8, -28, -1.15], [18, -10, -0.4], [18, 10, 0.4], [8, 28, 1.15], [-10, 32, 1.9]], HL = [[-8, -33], [10, -26], [18, -9], [19, 9], [10, 27], [-7, 34], [3, -12], [3, 12], [-5, -19], [-5, 20], [24, 0], [0, 0], [4, -38], [4, 38], [20, -22]];
    function rein(ctx, x, y, s, H, lv){ var dk = D.dk(ctx), j; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      D.raw(ctx, function(){ /* vaisseaux et uretère */ D.line(ctx, [[-8, -4], [-lv, -7]], dk ? "#ff8d8d" : "#d1495b", 5); D.line(ctx, [[-8, 3], [-lv, 1]], dk ? "#7cb0f5" : "#4a7fc0", 5); D.line(ctx, [[-4, 8], [-24, 18], [-30, 34], [-30, 66]], dk ? "#e6c877" : "#e0bd62", 7); D.line(ctx, [[-4, 8], [-24, 18], [-30, 34], [-30, 66]], dk ? "#f8e6b4" : "#f7e6b6", 3);
        ctx.save(); if (!dk){ ctx.shadowColor = "rgba(90,35,20,.3)"; ctx.shadowBlur = 11; ctx.shadowOffsetY = 4; } bean(ctx, 0); ctx.fillStyle = D.rad(ctx, 4, -18, 4, 66, dk ? [[0, "#dc8f74"], [0.6, "#b56249"], [1, "#7c3a29"]] : [[0, "#dd957b"], [0.6, "#bd6a50"], [1, "#8e412d"]]); ctx.fill(); ctx.restore();
        bean(ctx, 7); ctx.fillStyle = dk ? "#d99a7e" : "#eab79f"; ctx.fill(); ctx.save(); bean(ctx, 7); ctx.clip();
        PY.forEach(function(q){ ctx.save(); ctx.translate(-5, q[1] * 0.28); ctx.rotate(Math.atan2(q[1], q[0] + 8)); ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(38, -9); ctx.quadraticCurveTo(43, 0, 38, 9); ctx.closePath(); ctx.fillStyle = dk ? "#a5523b" : "#bb6a50"; ctx.fill(); ctx.restore(); }); ctx.restore();
        ctx.beginPath(); ctx.ellipse(-8, 1, 9, 15, 0, 0, 6.2832); ctx.fillStyle = dk ? "#f3dca0" : "#f9e9bd"; ctx.fill(); });
      var n = H / 3; for (j = 0; j < HL.length; j++){ var a = D.clamp(n - j, 0, 1), q = HL[j]; if (a > 0.02){ ctx.save(); ctx.globalAlpha *= a; D.raw(ctx, function(){ boule(ctx, q[0] + Math.sin(st.T * 1.2 + j * 1.9), q[1] + Math.cos(st.T + j * 2.3), 4.5, D.nt(ctx, D.BLUE)); }); ctx.restore(); } }
      /* HCO3 éliminé dans l'urine */
      if (st.exc > 0.03) for (j = 0; j < 3; j++){ var w = (st.T * 0.55 + j / 3) % 1; ctx.save(); ctx.globalAlpha *= st.exc * Math.min(1, w * 5, (1 - w) * 5); D.raw(ctx, function(){ boule(ctx, w < 0.35 ? -8 - 20 * w / 0.35 : -30, w < 0.35 ? 10 + 22 * w / 0.35 : 32 + 34 * (w - 0.35) / 0.65, 4.2, D.nt(ctx, D.BLUE)); }); ctx.restore(); }
      ctx.restore(); }
    /* commande − valeur + sous un organe */
    function regl(ctx, x, y, nom, val, col, dp, dH){ var w = G.pw, i; D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x - w / 2, y - 18, w, 36, 18); ctx.fillStyle = D.dk(ctx) ? "#1e2f4a" : "#f2f5f9"; ctx.fill(); ctx.restore(); }); ctx.strokeStyle = D.rgba(col, 0.35); ctx.lineWidth = 1; D.rr(ctx, x - w / 2 + 0.5, y - 17.5, w - 1, 35, 17.5); ctx.stroke();
      D.T(ctx, nom, x, y - 7.5, {s: 12.6, w: 700, c: D.MUT}); D.T(ctx, val, x, y + 8, {s: w < 140 ? 13.6 : 14.5, w: 800, c: col});
      for (i = -1; i <= 1; i += 2){ var bx = x + i * (w / 2 - 16); D.raw(ctx, function(){ D.disc(ctx, bx, y, 13, D.dk(ctx) ? "#2c4163" : "#ffffff"); }); ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(bx, y, 13, 0, 6.2832); ctx.stroke(); D.line(ctx, [[bx - 5, y], [bx + 5, y]], col, 2.4); if (i > 0) D.line(ctx, [[bx, y - 5], [bx, y + 5]], col, 2.4); G.bt.push([bx, y, i * dp, i * dH]); } }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, p = pc.value, H = hc.value, v = phDe(H, p), vr = Math.round(v * 100) / 100, tb = trouble(H, p), col = tb[2] < 0 ? D.RED : tb[2] > 0 ? D.BLUE : D.GREEN, r = H / (0.03 * p), i; G.bt = [];
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else D.head(ctx, W, [["pH ≈ " + F(v, 2) + " : ", col], [tb[0], D.INK]], [tb[1] + " · rapport " + nz(H) + " / (0,03 × " + nz(p) + ")" + D.sg(r, 1) + F(r, 1), tb[1], "rapport" + D.sg(r, 1) + F(r, 1)]);
      /* ---- scène : poumons et rein ---- */
      var y0 = 90, hs = 328; G.pw = mob ? 134 : 150; D.card(ctx, 10, y0, W - 20, hs); var s = Math.min(1.6, (W - 20) / 205), xl = 10 + (W - 20) * (mob ? 0.345 : 0.335), xr = 10 + (W - 20) * (mob ? 0.815 : 0.77), yo = y0 + 8 + 66 * 1.6 + 8, sr = s * (mob ? 0.86 : 1.06), yb = y0 + 231, vent = 40 / p, inf = Math.sin(st.ph);
      poumons(ctx, xl, yo, s, inf, p); ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, yb - y0); ctx.clip(); rein(ctx, xr, yo + 10, sr, H, mob ? 30 : 46); ctx.restore();
      D.T(ctx, "poumons", 22, y0 + 18, {s: 14.5, w: 800, c: RTX, a: "left"}); D.T(ctx, "en minutes", 22, y0 + 34, {s: 12.6, w: 700, c: D.MUT, a: "left"});
      D.T(ctx, "rein", W - 22, y0 + 18, {s: 14.5, w: 800, c: BRUN, a: "right"}); D.T(ctx, "en jours", W - 22, y0 + 35, {s: 12.6, w: 700, c: D.MUT, a: "right"});
      if (Math.abs(vent - 1) > 0.05) D.T(ctx, "ventilation × " + F(vent, 1), xl + 8 * s + 6, y0 + 18, {s: 13, w: 800, c: RTX, a: "left"}); else D.T(ctx, CO + " expiré", xl + 8 * s + 6, y0 + 18, {s: 13, w: 700, c: GC, a: "left"});
      regl(ctx, mob ? 10 + (W - 20) * 0.285 : xl, yb, "pCO_{2}", nz(Math.round(p * 2) / 2) + " mmHg", GC, -5, 0); G.bt[0][2] = -5; G.bt[1][2] = 5; regl(ctx, mob ? 10 + (W - 20) * 0.745 : xr - 4, yb, BI, nz(Math.round(H * 2) / 2) + " mmol/L", D.BLUE, 0, 2);
      /* ---- échelle de pH ---- */
      var xa = 26, xz = W - 26, yp = y0 + 289, X = function(q){ return xa + (q - 7) / 0.8 * (xz - xa); }, hb = 18, xc = D.clamp(X(v), xa + 1, xz - 1), horsG = v < 7, horsD = v > 7.8;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, xa, yp - hb / 2, xz - xa, hb, 9); ctx.clip(); [[7, 7.35, dk ? ["#8c3b3b", "#6b3a3f"] : ["#eba59e", "#f8dcd8"]], [7.35, 7.45, dk ? ["#2c9a72", "#2c9a72"] : ["#8fd3b6", "#8fd3b6"]], [7.45, 7.8, dk ? ["#31507c", "#3d68a8"] : ["#d8e6f6", "#9cc0e8"]]].forEach(function(z){ ctx.fillStyle = D.lin(ctx, X(z[0]), 0, X(z[1]), 0, [[0, z[2][0]], [1, z[2][1]]]); ctx.fillRect(X(z[0]), yp - hb / 2, X(z[1]) - X(z[0]) + 0.5, hb); }); ctx.restore(); });
      if (xc > X(7.0) + 92) D.T(ctx, "acidémie", X(7.0) + 14, yp + 0.5, {s: 12.6, w: 800, c: D.RED, a: "left"}); if (xc < X(7.8) - 92) D.T(ctx, "alcalémie", X(7.8) - 14, yp + 0.5, {s: 12.6, w: 800, c: D.BLUE, a: "right"});
      [[7, "7,0"], [7.2, "7,2"], [7.35, "7,35"], [7.45, "7,45"], [7.6, "7,6"], [7.8, "7,8"]].forEach(function(z){ var q = X(z[0]), n = z[1].length > 3; D.T(ctx, z[1], D.clamp(q + (z[0] === 7.35 ? -5 : z[0] === 7.45 ? 5 : 0), 32, W - 32), yp + 20, {s: 12.4, w: n ? 800 : 600, c: n ? D.GREEN : D.MUT}); });
      var lb = "pH " + F(v, 2), lw = D.tw(ctx, lb, 18, 800) / 2; D.raw(ctx, function(){ D.disc(ctx, xc, yp, 11.5, dk ? "#0f1b2d" : "#ffffff"); }); D.disc(ctx, xc, yp, 8, col); D.T(ctx, lb, D.clamp(xc, 24 + lw, W - 24 - lw), yp - 24, {s: 18, w: 800, c: col});
      if (horsG || horsD) D.T(ctx, horsG ? "hors de l'échelle" : "hors de l'échelle", horsG ? 30 + 2 * lw : W - 30 - 2 * lw, yp - 23, {s: 12.6, w: 700, c: D.MUT, a: horsG ? "left" : "right"});
      /* ---- diagramme pCO2 – HCO3 ---- */
      var yd = y0 + hs + 8, hd = VH - 10 - yd; D.card(ctx, 10, yd, W - 20, hd); D.T(ctx, BI + " (mmol/L)", 22, yd + 16, {s: 12.8, w: 800, a: "left"}); D.T(ctx, "pCO_{2} (mmHg)", W - 22, yd + hd - 12, {s: 12.8, w: 800, a: "right"});
      var A = G.ax = D.plot(ctx, {L: 46, R: W - 26, T: yd + 30, B: yd + hd - 28, x0: 10, x1: 95, y0: 0, y1: 48, xt: [[20, "20"], [40, "40"], [60, "60"], [80, null]], yt: [[0, "0"], [12, "12"], [24, "24"], [36, "36"], [48, null]]});
      function iso(q){ var m = 0.03 * Math.pow(10, q - 6.1); return [[10, 10 * m], m * 95 > 48 ? [48 / m, 48] : [95, 95 * m]]; }
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T, A.R - A.L, A.B - A.T); ctx.clip(); var a1 = iso(7.35), a2 = iso(7.45);
        ctx.fillStyle = dk ? "rgba(255,122,122,.13)" : "rgba(200,55,45,.10)"; ctx.beginPath(); ctx.moveTo(A.X(10), A.Y(a1[0][1])); ctx.lineTo(A.X(a1[1][0]), A.Y(a1[1][1])); ctx.lineTo(A.R, A.T); ctx.lineTo(A.R, A.B); ctx.lineTo(A.L, A.B); ctx.fill();
        ctx.fillStyle = dk ? "rgba(106,168,255,.15)" : "rgba(26,95,168,.11)"; ctx.beginPath(); ctx.moveTo(A.X(10), A.Y(a2[0][1])); ctx.lineTo(A.X(a2[1][0]), A.Y(a2[1][1])); ctx.lineTo(A.L, A.T); ctx.fill();
        ctx.fillStyle = dk ? "rgba(62,207,154,.3)" : "rgba(15,122,92,.24)"; ctx.fillRect(A.X(35), A.Y(26), A.X(45) - A.X(35), A.Y(22) - A.Y(26)); ctx.restore(); });
      [7.2, 7.4, 7.6].forEach(function(q){ var L = iso(q), g = q === 7.4; D.line(ctx, L.map(function(z){ return [A.X(z[0]), A.Y(z[1])]; }), g ? D.GREEN : "#98a5b6", g ? 2.2 : 1.3, g ? null : [5, 4]); var e = L[1], ex = A.X(e[0]), ey = A.Y(e[1]); if (q !== 7.2 || Math.hypot(A.X(p) - ex + 15, A.Y(H) - ey + 10) > 30) D.T(ctx, (g ? "pH " : "") + F(q, 1), q === 7.2 ? ex - 15 : ex, q === 7.2 ? ey - 10 : ey - 9, {s: 12.4, w: 800, c: g ? D.GREEN : D.MUT, halo: q === 7.2}); });
      /* chemin du patient : poumons à l'horizontale, rein à la verticale */
      var x0 = A.X(40), yy0 = A.Y(24), xp = A.X(p), yh = A.Y(H); if (Math.abs(xp - x0) > 12) D.arrow(ctx, x0, yy0, xp, yy0, GC, 3, 10); if (Math.abs(yh - yy0) > 12) D.arrow(ctx, xp, yy0, xp, yh, D.BLUE, 3, 10);
      D.dot(ctx, x0, yy0, D.GREEN, 4.5); D.appel(ctx, xp, yh, 10, D.RED, st.T); D.raw(ctx, function(){ D.disc(ctx, xp, yh, 10, "#ffffff"); }); D.disc(ctx, xp, yh, 7.5, D.RED);
      if (Math.abs(xp - x0) > 62 && !st.drag) D.T(ctx, "poumons", (x0 + xp) / 2, yy0 + (H > 24 ? 12 : -11), {s: 12.4, w: 800, c: GC, halo: true}); if (Math.abs(yh - yy0) > 16 && !st.drag){ var gd = xp - (parRein(H, p) ? 46 : 66) < A.L; D.T(ctx, parRein(H, p) ? "rein" : BI, xp + (gd ? 14 : -14), (yy0 + yh) / 2 + (yh > yy0 ? 2 : -2), {s: 12.4, w: 800, c: D.BLUE, a: gd ? "left" : "right", halo: true}); }
      V.end();
      ro.set(0, F(r, 1)); ro.set(1, F(v, 2)); ro.set(2, tb[2] === 0 && tb[1] === "équilibre" ? "équilibre normal" : tb[2] === 0 ? "pH normal : trouble compensé" : tb[0] + (tb[1].indexOf("compensée") === 0 ? ", en partie compensée" : ""));
      var fin = " Valeurs d'exemple. Droites du diagramme : pH constant, HCO₃⁻ = 0,03·pCO₂·10<sup>pH − 6,1</sup>.";
      if (on) nt((t < 10.2 ? "Hyperventiler, c'est chasser plus de CO₂ que le corps n'en produit : la pCO₂ baisse, le rapport HCO₃⁻ / (0,03·pCO₂) augmente, le pH monte." : "Le rein élimine du HCO₃⁻ en quelques jours : le rapport redescend vers 20 et le pH vers 7,40, sans y revenir tout à fait.") + fin);
      else nt((v < 6.8 || v > 7.8 ? "<b>pH hors des limites compatibles avec la vie</b> (environ 6,8 à 7,8). " : "") + (tb[2] === 0 ? (tb[1] === "équilibre" ? "Zone verte : HCO₃⁻ de 22 à 26 mmol/L et pCO₂ de 35 à 45 mmHg." : "Le pH est entre 7,35 et 7,45, mais au moins une des deux valeurs sort de la zone verte ou s'en écarte : regarde toujours les trois nombres.") : "Le pH vaut " + F(v, 2) + " car le rapport vaut " + F(r, 1) + " au lieu de 20. Les poumons déplacent le point à l'horizontale (minutes), le rein à la verticale (heures à jours)." + (tb[0] === "acidose métabolique" ? " Ici, le HCO₃⁻ a été consommé en neutralisant un excès d'acide." : tb[0] === "alcalose métabolique" ? " Ici, le HCO₃⁻ est monté parce que de l'acide a été perdu (ou une base apportée)." : "")) + fin, tb[2] === 0 ? "ok" : "warn");
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(), H0 = hc.value; st.T += dt; st.ph += dt * 6.2832 * 0.27 * Math.pow(40 / pc.value, 1.25);
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else if (st.go){ var g = st.go; g.t += dt / 0.9; var e = D.ease(g.t); pc.set(D.lerp(g.p, g.q[0], e)); hc.set(D.lerp(g.H, g.q[1], e)); if (g.t >= 1){ pc.set(g.q[0]); hc.set(g.q[1]); st.go = null; } }
      var ex = hc.value < (demo.on ? H0 - 1e-6 : 23) && parRein(hc.value, pc.value) ? 1 : 0; st.exc += (ex - st.exc) * Math.min(1, dt * 4); render(); }).play();
  }
});
})();
/* </v8 ub-c01-gaz-sang> */

/* <v8 ub-c01-capacite-tampon> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la relation de Henderson-Hasselbalch avec ses vrais nombres, un bécher de tampon et un bécher d'eau qui reçoivent le même acide, la courbe qui se trace */
var M = D.M, H = 620, RG = [7, 3, 0, 9, 5, 1, 8, 6, 2, 4];
SFA.sim({
  id:"ub-c01-capacite-tampon", ch:"c01", tag:"Tampon · classique",
  titre:"Capacité d'un tampon : où et jusqu'où il protège",
  resume:"Verse le même acide dans un tampon et dans l'eau : l'eau plonge, le tampon change ses A⁻ en HA… jusqu'à l'épuisement.",
  but:"Choisis le couple, sa concentration et le pH de départ. Verse de l'acide (ou de la base) avec les boutons, en cliquant sur un bécher ou en glissant le point vert sur la courbe : les A⁻ (bleus) deviennent HA (orange) et les nombres de l'équation suivent.",
  aRetenir:"Un tampon est efficace pour pH = pKa ± 1, et surtout quand [A⁻] ≈ [HA]. Chaque H⁺ ajouté est capté par un A⁻ (A⁻ + H⁺ → HA) : le pH ne change que par le rapport [A⁻]/[HA]. Sa capacité croît avec la concentration totale. Le phosphate (pKa ≈ 6,8) tamponne le cytosol (pH ≈ 7,2) ; le bicarbonate (pKa 6,1) tamponne le plasma grâce au poumon qui évacue le CO₂. Pont : chimie, tampons et Henderson-Hasselbalch.",
  piege:"Un tampon n'est pas infini : quand tout A⁻ (ou tout HA) est consommé, le pH s'effondre. On ne peut plus calculer le pH avec Henderson-Hasselbalch et les quantités versées : c'est l'acide (ou la base) fort en excès qui le fixe. La courbe est ici calculée par l'électroneutralité complète, valable partout.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = false, gts = [], X = 0;
    var sel = k.select("Couple tampon", [["6.1", "Bicarbonate CO₂/HCO₃⁻ (pKa 6,1)"], ["6.8", "Phosphate H₂PO₄⁻/HPO₄²⁻ (pKa 6,8)"], ["9.25", "Ammonium NH₄⁺/NH₃ (pKa 9,25)"]], "6.8", stop);
    var C = k.slider("Concentration totale du tampon", 5, 100, 1, 20, "mmol/L", stop), p0 = k.slider("pH de départ", 5, 9, 0.05, 7.2, "", stop), h = k.slider("Acide fort ajouté (négatif = base forte)", -40, 40, 0.5, 0, "mmol/L", stop);
    k.button("+ 1 mmol/L d'acide", function(){ verse(1); }, true); k.button("+ 1 mmol/L de base", function(){ verse(-1); }); k.button("Vider", function(){ stop(); h.set(0); });
    var demo = D.demo(k, function(){ sel.set("6.8"); C.set(20); p0.set(7.2); gts = []; drive(0); }), ro = k.readouts(["pH final", "Variation de pH", "[A⁻] / [HA] restants (mmol/L)", "Capacité β au départ (mmol/L par unité pH)"]), nt = D.note(k);
    function stop(){ if (demo.on) h.set(Math.round(X * 2) / 2); demo.stop(); }
    function verse(s){ stop(); var v = D.clamp(h.value + s, -40, 40); if (v !== h.value) gts.push({t:0, s:s}); h.set(v); }
    /* électroneutralité complète : tampon (Ct en mol/L) ou eau seule (Ct = 0) amenés au pH de départ, puis x mmol/L d'acide fort */
    function model(x, Ct){ var pKa = parseFloat(sel.value), Ka = Math.pow(10, -pKa), r = Math.pow(10, p0.value - pKa), A0 = Ct ? Ct * r / (1 + r) : Math.pow(10, p0.value - 14) - Math.pow(10, -p0.value), lo = -14, hi = 0.5, i, m, h0; for (i = 0; i < 60; i++){ m = (lo + hi) / 2; h0 = Math.pow(10, m); if (A0 - x / 1000 + h0 - Ct * Ka / (Ka + h0) - 1e-14 / h0 > 0) hi = m; else lo = m; } h0 = Math.pow(10, (lo + hi) / 2); var A = Ct * Ka / (Ka + h0); return {pH:-Math.log10(h0), A:A * 1000, HA:(Ct - A) * 1000, pKa:pKa}; }
    /* ---- démo : une goutte = un rond = 2 mmol/L ; tout vient du temps ---- */
    var TD = [3.5, 7.9, 9, 10.3, 11.4, 16.15, 17, 17.85];
    function drive(t){ X = 0; TD.forEach(function(z){ X += 2 * D.ease(D.u(t, z, z + .2)); }); X -= 6 * D.ease(D.u(t, 21.9, 23)); h.set(Math.round(X * 2) / 2); }
    var TI = [[0, "Un tampon : jusqu'où résiste-t-il ?", ""], [3.5, [["L'eau tombe à "], ["pH 2,70", "RO"]], ["le tampon perd 0,20"]], [7.15, [["Chaque "], ["H^{+}", "RO"], [" est capté"]], ["un A⁻ devient HA"]], [11.5, [["5 gouttes : "], ["pH 6,24", "VE"]], ["l'eau, elle, est à pH 2"]], [15.4, "Encore 3 gouttes…", ""], [17.95, [["Plus de "], ["A⁻", "BL"], [" : "], ["pH 2,77", "RO"]], ["plus rien ne capte les H⁺"]], [21.9, [["Il tient tant qu'il reste des "], ["A⁻", "BL"]], ["ici : 14 mmol/L d'acide"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, pt = G.pt && Math.hypot(p.x - G.pt[0], p.y - G.pt[1]) < 24, gr = A && p.y > A.T - 8 && p.y < A.B + 22, be = G.be && p.y > G.be[0] && p.y < G.be[1] && p.x > 20; if (type === "move"){ c.cv.style.cursor = pt || gr ? "ew-resize" : be ? "pointer" : "default"; return; }
      if (type === "down"){ if (pt || gr) { stop(); drag = true; } else if (be) verse(1); } if (drag && (type === "down" || type === "drag")) h.set(D.clamp(Math.round((A.ix(p.x) - G.R) * 2) / 2, -40, 40)); if (type === "up") drag = false; k.redraw(); });
    /* ---- dessin ---- */
    function becher(ctx, x, y, w, hh, nom, v, col, mx){ M.zone(ctx, function(z){ z.rect(x + 1, y + 22, w - 2, hh - 23); }, "BL", .07); M.line(ctx, [[x + 1, y + 22], [x + w - 1, y + 22]], M.pale(ctx, "BL", .35), 1.4); M.line(ctx, [[x - 6, y - 4], [x, y + 3], [x, y + hh - 8], [x + 7, y + hh], [x + w - 7, y + hh], [x + w, y + hh - 8], [x + w, y + 3], [x + w + 6, y - 4]], "EN", 2); M.T(ctx, nom + " :  pH " + v, x + w / 2, y + hh + 18, {s:18, st:"b", c:col, a:"center", mx:mx}); }
    function bec(ctx, x, y){ M.zone(ctx, function(z){ z.rect(x - 5, y - 16, 10, 10); }, "RO", .25); M.line(ctx, [[x - 5, y - 16], [x - 5, y - 6], [x - 2, y], [x - 2, y + 7]], "EN", 1.6); M.line(ctx, [[x + 5, y - 16], [x + 5, y - 6], [x + 2, y], [x + 2, y + 7]], "EN", 1.6); M.line(ctx, [[x - 10, y - 4], [x + 10, y - 4]], "EN", 2.6); }
    function ion(ctx, x, y, r, t, col, al){ ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; M.cercle(ctx, x, y, r, col, 1.8, M.pale(ctx, col, .84)); M.T(ctx, t, x, y, {s:r * 1.02, c:col, a:"center", st:"b"}); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, mob = W < 420, ti = D.titre(t, TI), x = on ? X : +h.value, Ct = C.value / 1000, m0 = model(0, Ct), m = model(x, Ct), e = model(x, 0), tot = C.value, dl = m.pH - m0.pH, epA = m.A < .03 * tot, ep = epA || m.HA < .03 * tot, pk = D.nz(m.pKa, 2), acide = x >= 0, i;
      M.page(ctx, W, H); var ab = D.nz(Math.abs(x), 1);
      if (on) M.head(ctx, W, ti[1], ti[2], D.u(t, ti[0], ti[0] + .3)); else M.head(ctx, W, ep ? [["Tampon épuisé : "], ["pH " + D.fx(m.pH, 2), "RO"]] : x === 0 ? [["Tampon à "], ["pH " + D.fx(m.pH, 2), "VE"]] : [["pH " + D.fx(m0.pH, 2) + " → "], [D.fx(m.pH, 2), "VE"]], x === 0 ? ["clique sur un bécher pour verser de l'acide"] : ep ? [(epA ? "plus de A⁻ pour capter les H⁺" : "plus de HA pour neutraliser les OH⁻")] : [ab + " mmol/L " + (acide ? "d'acide" : "de base") + " ; l'eau serait à pH " + D.fx(e.pH, 2), "l'eau serait à pH " + D.fx(e.pH, 2)]);
      /* l'équation, alignée sur le signe égal */
      var s = mob ? 25 : 29, g1 = [" = p*K*_{a} + log ", {f:[["[A⁻]", "BL"], ["[HA]", "OR"]]}], a1 = D.fx(m.A, 1), b1 = D.fx(m.HA, 1), wg = M.w(ctx, "pH", s), wt = M.eqb(ctx, [" = 6,80 + log ", {f:["14,3", "15,7"]}], s).w, xe = (W - wg - wt) / 2 + wg, y1 = mob ? 104 : 105, y2 = y1 + s * 1.9;
      M.T(ctx, "pH", xe, y1, {s:s, c:"VE", a:"right"}); M.eq(ctx, g1, xe, y1, {s:s, a:"left"}); M.T(ctx, D.fx(m.pH, 2), xe, y2, {s:s, c:ep ? "RO" : "VE", a:"right"});
      if (ep) M.T(ctx, epA ? " = −log [H⁺]" : " = 14 + log [OH⁻]", xe, y2, {s:s, c:"RO", mx:W - xe - 18}); else M.eq(ctx, [" " + (Math.abs(m.pKa + Math.log10(+m.A.toFixed(1) / +m.HA.toFixed(1)) - m.pH) < .005 ? "=" : "≈") + " " + D.fx(m.pKa, 2) + " + log ", {f:[[a1, "BL"], [b1, "OR"]]}], xe, y2, {s:s, a:"left"});
      /* béchers */
      var sp = mob ? 35 : 44, r = mob ? 16.2 : 19.8, yb = 230, hb = 145, w1 = 5 * sp + 14, w2 = mob ? 100 : 150, gp = mob ? 20 : 36, xa = (W - w1 - w2 - gp) / 2, xb = xa + w1 + gp, xc1 = xa + w1 / 2, xc2 = xb + w2 / 2, ys = yb + 22, un = C.value / 10, nA = Math.round(10 * m.A / tot); G.be = [yb - 34, yb + hb + 4];
      bec(ctx, xc1, yb - 16); bec(ctx, xc2, yb - 16); M.T(ctx, (acide ? "acide : " : "base : ") + ab + " mmol/L", (xc1 + xc2) / 2, yb - 20, {s:mob ? 15 : 17, c:"RO", a:"center", st:"b", mx:xc2 - xc1 - 30});
      becher(ctx, xa, yb, w1, hb, "tampon", D.fx(m.pH, 2), ep ? "RO" : "VE", w1 + 24); becher(ctx, xb, yb, w2, hb, mob ? "eau" : "eau seule", D.fx(e.pH, 2), Math.abs(e.pH - p0.value) > .5 ? "RO" : "VE", w2 - 2);
      var pos = function(i){ return [xa + 7 + sp / 2 + (i % 5) * sp + 1.2 * Math.sin(T0 * 1.5 + i * 2.3), ys + 25 + Math.floor(i / 5) * 45 + 1.4 * Math.cos(T0 * 1.3 + i * 1.7)]; };
      RG.forEach(function(i, j){ var q = pos(i); ion(ctx, q[0], q[1], r, j < nA ? "A⁻" : "HA", j < nA ? "BL" : "OR"); });
      var rl = mob ? 12.5 : 13.5, nc = mob ? 3 : 5, NC = nc * 3; function cell(i){ var a = NC % 7 ? (i * 7 + 3) % NC : (i * 5 + 3) % NC; return [xb + 5 + (w2 - 10) * ((a % nc) + .5) / nc + .8 * Math.sin(T0 * 2.1 + i * 1.9), ys + 21 + Math.floor(a / nc) * 39 + 2 * Math.cos(T0 * 1.9 + i * 2.7)]; }
      function libre(n, sg){ for (var i = 0; i < Math.min(n, NC); i++){ var q = cell(i); ion(ctx, q[0], q[1], rl, sg, "RO"); } }
      var nl = mob ? 6 : 8; function seul(i){ var a = (i * (nl === 6 ? 5 : 3) + nl / 2) % nl; return [xa + 8 + (w1 - 16) * (a + .5) / nl + 1.2 * Math.sin(T0 * 2 + i), ys + 106 + Math.cos(T0 * 1.7 + i * 2)]; } function seuls(n, sg){ for (var i = 0; i < Math.min(n, nl); i++){ var q = seul(i); ion(ctx, q[0], q[1], 12.5, sg, "RO"); } }
      var fH = Math.pow(10, -m.pH) * 1000, fO = Math.pow(10, m.pH - 14) * 1000, xl = Math.max(0, Math.abs(x)), nE = Math.round(xl / un), nT = Math.round((acide ? fH : fO) / un); libre(nE, acide ? "H⁺" : "OH⁻"); if (ep) seuls(nT, acide ? "H⁺" : "OH⁻");
      /* gouttes : chute, puis capture par un A⁻ */
      if (on) TD.forEach(function(z, j){ var u = D.u(t, z - .75, z - .32), v = D.u(t, z - .32, z); if (t < z - .75 || t >= z + .1) return; var y = D.lerp(yb - 8, ys, u * u), cap = j < 7, q = cap ? pos(RG[6 - j]) : seul(0); ion(ctx, D.lerp(xc1, q[0], D.ease(v)), v > 0 ? D.lerp(ys, q[1], D.ease(v)) : y, rl, "H⁺", "RO"); var z2 = cell(j), f = D.ease(v); ion(ctx, D.lerp(xc2, z2[0], f), v > 0 ? D.lerp(ys, z2[1], f) : y, rl, "H⁺", "RO"); });
      gts.forEach(function(g){ var u = D.clamp(g.t / .45, 0, 1), y = D.lerp(yb - 8, ys - 5, u * u); ion(ctx, xc1, y, rl, g.s > 0 ? "H⁺" : "OH⁻", "RO", 1 - D.u(g.t, .4, .55)); ion(ctx, xc2, y, rl, g.s > 0 ? "H⁺" : "OH⁻", "RO", 1 - D.u(g.t, .4, .55)); });
      /* courbe : pH selon l'acide versé */
      var R = [10, 20, 40].filter(function(z){ return z >= tot * .95 && z >= Math.abs(x); })[0] || 40, xg = x < -R / 2 ? R : R / 2, gx = R / 2, nx = (R + xg) / gx, full = on ? D.ease(D.u(t, 21.9, 23.2)) : 1, L = 46, Rr = W - 30, A = G.A = M.axes(ctx, {L:L, R:Rr, T:424, B:550, x0:0, x1:R + xg, y0:1, y1:13, xt:[0, 1, 2, 3, 4].slice(0, nx + 1).map(function(z){ return [z * gx, D.fx(z * gx - xg, 0)]; }), yt:[2, 4, 6, 8, 10, 12].map(function(z){ return [z, String(z)]; }), ny:"pH", s:14}); G.R = xg; M.T(ctx, acide ? "acide fort versé (mmol/L)" : "acide fort versé (mmol/L)", Rr + 12, 582, {s:mob ? 13.5 : 14.5, st:"i", c:"GR", a:"right"}); M.T(ctx, "1 rond = " + D.nz(un, 2) + " mmol/L", 20, 582, {s:mob ? 13.5 : 14.5, st:"i", c:"GR"});
      function F(f, a, b, co, w, da){ if (b > a) M.courbe(ctx, function(v){ return f(v - xg); }, A, a + xg, b + xg, co, w, da, 220); } var ft = function(v){ return model(v, Ct).pH; }, fe = function(v){ return model(v, 0).pH; };
      if (full > 0){ ctx.save(); ctx.globalAlpha *= full; var ya = A.Y(m0.pKa + 1), yz = A.Y(m0.pKa - 1); M.zone(ctx, function(z){ z.rect(A.L, ya, A.R - A.L, yz - ya); }, "VE", .13); M.line(ctx, [[A.L, A.Y(m0.pKa)], [A.R, A.Y(m0.pKa)]], "VE", 1.3, [6, 5]); M.T(ctx, "p*K*_{a} ± 1 : " + D.nz(m.pKa - 1, 2) + " à " + D.nz(m.pKa + 1, 2), A.R - 2, ya - 11, {s:16, c:"VE", a:"right"}); ctx.restore(); }
      if (on) { if (x > .05) F(fe, 0, x, "GR", 1.8, [4, 4]); F(ft, 0, x, "EN", 3); if (full > 0){ ctx.save(); ctx.globalAlpha *= full; F(ft, -xg, R, "EN", 3); ctx.restore(); } } else { F(fe, -xg, R, "GR", 1.6, [4, 4]); F(ft, -xg, R, "EN", 3); }
      if (!on || x > .9) M.T(ctx, "eau", A.X(xg) + 9, A.Y(4.3), {s:16, st:"i", c:"GR"});
      M.pt(ctx, A.X(xg), A.Y(m0.pH), "EN", 4.5); var px = A.X(D.clamp(x, -xg, R) + xg), py = A.Y(D.clamp(m.pH, 1, 13)); G.pt = [px, py]; if (on) M.pt(ctx, px, py, ep ? "RO" : "VE", 7); else M.poi(ctx, px, py, ep ? "RO" : "VE", 8.5, T0);
      M.leg(ctx, W, 605, [[mob ? "A⁻ base" : "A⁻ : la base", "BL"], [mob ? "HA acide" : "HA : l'acide", "OR"], [acide ? "H⁺ versé" : "OH⁻ versé", "RO"]], mob ? 15 : 16); V.end();
      /* cases */
      var Ka = Math.pow(10, -m0.pKa), Hh = Math.pow(10, -p0.value), beta = 2.303 * tot * Ka * Hh / Math.pow(Ka + Hh, 2); ro.set(0, D.fx(m.pH, 2)); ro.set(1, (dl > .004 ? "+" : "") + D.fx(dl, 2)); ro.set(2, a1 + " / " + b1); ro.set(3, D.fx(beta, 2));
      nt((ep ? "Le tampon est épuisé : il ne reste presque plus de " + (epA ? "base A⁻ pour capter les H⁺" : "acide HA pour neutraliser les OH⁻") + " ; le pH varie brutalement." : acide ? "Chaque H⁺ versé transforme un A⁻ en HA : le pH dépend du rapport [A⁻]/[HA] ≈ " + D.fx(m.A / Math.max(m.HA, 1e-9), 2) + "." : "Chaque OH⁻ versé transforme un HA en A⁻ : le pH dépend du rapport [A⁻]/[HA] ≈ " + D.fx(m.A / Math.max(m.HA, 1e-9), 2) + ".") + " HA et A⁻ désignent l'acide et la base du couple, quelle que soit leur charge (NH₄⁺ et NH₃ pour l'ammonium). Modèle : système fermé, volume constant (le CO₂ n'est pas évacué : pour le bicarbonate réel, le poumon rend le tampon bien plus efficace).", ep ? "warn" : ""); }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; gts = gts.filter(function(g){ return (g.t += dt) < .6; }); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 ub-c01-capacite-tampon> */

/* <v8 ub-c01-acides-gras-fluidite> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : bicouche en grand ; une double liaison cis coude la chaîne, le point de fusion tombe sous 37 °C et la membrane devient fluide */
var AG = [["laurique", "12:0", 12, [], 43.2], ["myristique", "14:0", 14, [], 54.4], ["palmitique", "16:0", 16, [], 62.9], ["stéarique", "18:0", 18, [], 69.6], ["arachidique", "20:0", 20, [], 75.4],
  ["oléique", "18:1 cis Δ9", 18, [9], 13.4], ["élaïdique", "18:1 trans Δ9", 18, [-9], 44], ["linoléique", "18:2 cis Δ9,12", 18, [9, 12], -5], ["α-linolénique", "18:3 cis Δ9,12,15", 18, [9, 12, 15], -11], ["arachidonique", "20:4 cis Δ5,8,11,14", 20, [5, 8, 11, 14], -49.5], ["palmitoléique", "16:1 cis Δ9", 16, [9], 0.5]];
var TEAL = "#0e7490", CH = "#5d6570", TETE = "#dfa63a", VERT = "#16a34a", F = D.fx, NB = ["", "une double liaison", "deux doubles liaisons", "trois doubles liaisons", "quatre doubles liaisons"];
function genre(f){ return !f[3].length ? "sat" : f[3][0] < 0 ? "trans" : "cis"; }
function coul(f){ var g = genre(f); return g === "sat" ? D.INK : g === "cis" ? TEAL : D.RED; }
function court(f){ var g = genre(f); return f[1].split(" ")[0] + (g === "sat" ? "" : " " + g); }
function dg(v){ return D.nz(v, 1) + " °C"; }
SFA.sim({
  id: "ub-c01-acides-gras-fluidite", ch: "c01", tag: "Lipides · niche",
  titre: "Acides gras : longueur, insaturations et fluidité membranaire",
  resume: "Une seule double liaison cis et la chaîne se coude : le point de fusion tombe de 69,6 à 13,4 °C, la membrane figée devient fluide. Onze acides gras réels à comparer.",
  but: "Clique un point du graphique pour choisir l'acide gras, puis glisse le thermomètre : la bicouche passe du gel ordonné à l'état fluide quand T dépasse le point de fusion. Le lipide vert, marqué, montre la diffusion latérale.",
  aRetenir: "Chaîne plus longue → plus d'interactions de van der Waals → point de fusion plus haut. Une double liaison cis coude la chaîne, empêche l'empilement et abaisse fortement le point de fusion (18:0 : 70 °C ; 18:1 cis : 13 °C). Une liaison trans garde une chaîne droite : 44 °C. Dans les membranes, les chaînes insaturées maintiennent la fluidité.",
  piege: "Les acides gras insaturés naturels sont cis. Les « graisses trans » (élaïdique) ressemblent aux saturés par leur forme et leur point de fusion. Le cholestérol, lui, rigidifie les membranes chaudes mais empêche la solidification des froides (effet tampon de fluidité).",
  build: function(k, S){
    var VH = 620, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 26.5, st = {T: 0, fl: 0, ph: 0, kk: 1, Tm: 69.6, mode: null, vib: 0}, jit = [], sd = 7, i0;
    for (i0 = 0; i0 < 120; i0++){ sd = sd * 16807 % 2147483647; jit.push(sd / 2147483647 * 6.2832); }
    var sel = k.select("Acide gras", AG.map(function(f, i){ return [i, (f[0].charAt(0) === "α" ? f[0] : f[0].charAt(0).toUpperCase() + f[0].slice(1)) + " (" + f[1] + ")"]; }), 3, function(){ libre(); st.kk = 0; });
    var tt = k.slider("Température", -60, 90, 1, 37, "°C", libre), demo = D.demo(k, function(){ drive(0); });
    var ro = k.readouts(["Point de fusion Tf", "État à cette température", "Écart T − Tf"]), nt = D.note(k);
    function libre(){ if (demo.on){ demo.stop(); tt.set(Math.round(tt.value)); } st.kk = Math.max(st.kk, 0.999); }
    function drive(t){ var i = t < 5.8 ? 3 : t < 19.2 ? 5 : 6; if (+sel.value !== i) sel.set(i); st.kk = t < 19.2 ? D.ease(D.u(t, 5.9, 7.8)) : 1;
      st.Tm = t < 19.2 ? D.lerp(69.6, 13.4, D.ease(D.u(t, 6.2, 8.3))) : D.lerp(13.4, 44, D.ease(D.u(t, 19.2, 20.8)));
      tt.set(t < 17 ? 37 - 32 * D.ease(D.u(t, 13, 15.6)) : 5 + 32 * D.ease(D.u(t, 18.9, 20.2))); }
    function titre(t){ return D.titre(t, [[0, "Membrane figée ou fluide ?", ["à 37 °C, tout dépend de ses acides gras", "à 37 °C, cela dépend de ses chaînes"]],
      [1.7, "18:0, chaînes droites : gel", ["point de fusion 69,6 °C : à 37 °C, elles restent serrées", "fusion à 69,6 °C : elles restent serrées"]],
      [5.6, "Une double liaison cis arrive", ["elle coude la chaîne : l'empilement se défait", "elle coude la chaîne"]],
      [8.3, [["Fusion : 69,6 → 13,4 °C", TEAL]], ["à 37 °C, 18:1 cis est fluide : le lipide vert voyage", "à 37 °C, 18:1 cis est fluide"]],
      [12.9, "On refroidit à 5 °C", ["sous 13,4 °C, elle se fige à son tour"]],
      [15.6, [["À 5 °C, 18:1 cis est en gel", D.BLUE]], ["modèle : sous le point de fusion de l'acide oléique, 13,4 °C", "modèle : sous la fusion de l'acide, 13,4 °C"]],
      [18.8, "Et une double liaison trans ?", ["retour à 37 °C : la chaîne 18:1 trans reste droite", "18:1 trans : la chaîne reste droite"]],
      [21.3, [["Trans : fusion à 44 °C, donc gel", D.RED]], ["elle s'empile presque comme une chaîne saturée", "elle s'empile comme une saturée"]]]); }
    c.pointer(function(tp, q){ var p = V.pt(q), A = G.ax, B = G.th; if (!A || !B) return; var th = Math.abs(p.x - B.x) < 30 && p.y > B.y0 - 14 && p.y < B.y1 + 20, gr = p.x > A.L - 6 && p.x < W1() && p.y > A.T - 10 && p.y < A.B + 8, best = -1, bd = 17;
      function W1(){ return A.R + 8; } if (gr) AG.forEach(function(f, i){ var d = Math.hypot(A.X(f[2]) - p.x, A.Y(f[4]) - p.y); if (d < bd){ bd = d; best = i; } });
      if (tp === "move"){ c.cv.style.cursor = th ? "ns-resize" : best >= 0 ? "pointer" : gr ? "ns-resize" : "default"; return; }
      if (tp === "down"){ st.mode = th ? "th" : best >= 0 ? null : gr ? "gr" : null; if (best >= 0 && !th){ libre(); if (+sel.value !== best){ sel.set(best); st.kk = 0; } } }
      if (st.mode && (tp === "down" || tp === "drag")){ libre(); tt.set(Math.round(D.clamp(st.mode === "th" ? B.v(p.y) : A.iy(p.y), -60, 90))); }
      if (tp === "up") st.mode = null; k.redraw(); });
    function etat(T, Tm){ return Math.abs(T - Tm) < 0.5 ? 1 : T > Tm ? 2 : 0; }   /* 0 gel, 1 en train de fondre, 2 fluide */
    /* chaîne d'un acide gras : n carbones en zigzag ; dir = +1 vers le bas */
    function chaine(ctx, x, y, dir, lean, f, pv, am, ph, cols){ var n = f[2], P = [[x, y]], a = 0, px = x, py = y, i, j, B = f[3], dbl = {}; B.forEach(function(b, q){ dbl[Math.abs(b)] = b < 0 ? 0 : (q % 2 ? -1 : 1); });
      for (i = 1; i < n; i++){ if (dbl[i]) a += lean * dbl[i] * 0.56 * st.kk; var w = am * Math.min(1, 0.25 + i / n) * (Math.sin(st.T * 2.9 + ph + i * 0.52) * 0.34 + Math.sin(st.T * 1.9 + ph * 2 + i * 0.31) * 0.26), q = a + w; px += Math.sin(q) * pv; py += dir * Math.cos(q) * pv; var z = (i % 2 ? 1 : -1) * 2.3; P.push([px + z * Math.cos(q), py - dir * z * Math.sin(q)]); }
      D.line(ctx, P, cols[0], 2.9); for (j in dbl){ j = +j; var u = P[j - 1], v = P[j], L = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, nx = -(v[1] - u[1]) / L * 4 * lean * dir, ny = (v[0] - u[0]) / L * 4 * lean * dir; ctx.save(); ctx.globalAlpha *= Math.max(0.05, B[0] < 0 ? 1 : st.kk); D.line(ctx, [u, v], cols[1], 3.6); D.line(ctx, [[u[0] + nx, u[1] + ny], [v[0] + nx, v[1] + ny]], cols[1], 2); ctx.restore(); } }
    function boule(ctx, x, y, r, col){ var q = D.nt(ctx, col); D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.45, [[0, D.shade(q, 0.65)], [0.5, q], [1, D.shade(q, -0.35)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, f = AG[+sel.value], T = tt.value, Tm = st.Tm, e = etat(T, Tm), i, s, cache = on && t < 1.7, mue = Math.abs(st.Tm - f[4]) > 0.05, ge = genre(f);
      var ET = [["gel", D.BLUE], ["en train de fondre", D.OTX], ["fluide", TEAL]][e];
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else { var ec = T - f[4]; D.head(ctx, W, [[court(f) + " à " + F(T, 0) + " °C : ", D.INK], [e === 1 ? "fond" : ET[0], ET[1]]], e === 1 ? ["T est au point de fusion, " + dg(f[4])] : ["T est " + D.nz(Math.abs(ec), 1) + " °C " + (ec > 0 ? "au-dessus" : "au-dessous") + " du point de fusion, " + dg(f[4]), (ec > 0 ? "au-dessus" : "au-dessous") + " du point de fusion, " + dg(f[4])]); }
      /* ---- membrane ---- */
      var y0 = 90, hs = 316, xR = W - (mob ? 102 : 108), cy = y0 + hs / 2 + 1, fl = st.fl, pv = 5, r = 10.6, mi = 3 + f[2] * pv * (1 - 0.1 * st.kk * (ge === "cis" ? 1 : 0)) - 4 * fl, hy = mi + r - 1, dens = ge === "cis" ? st.kk : 0;
      D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, xR - 11, hs - 2, 11); ctx.clip();
      D.raw(ctx, function(){ var eau = dk ? ["#1d3a5c", "#1b3049"] : ["#cfe4f7", "#e6f1fb"]; ctx.fillStyle = D.lin(ctx, 0, y0, 0, cy - hy, [[0, eau[1]], [1, eau[0]]]); ctx.fillRect(10, y0, xR, cy - hy - y0); ctx.fillStyle = D.lin(ctx, 0, cy + hy, 0, y0 + hs, [[0, eau[0]], [1, eau[1]]]); ctx.fillRect(10, cy + hy, xR, y0 + hs - cy - hy); ctx.fillStyle = dk ? "#1a2638" : "#fbf7ee"; ctx.fillRect(10, cy - hy, xR, 2 * hy); });
      var sp = 23.2 * (1 + 0.16 * fl + 0.16 * dens), xm = (10 + xR) / 2, nv = Math.ceil((xR - 10) / sp / 2) + 2, N = 2 * nv + 1, mxs = Math.floor((xR - 10) / sp / 2) - 1, tr = nv + mxs * 0.95 * Math.sin(st.ph * 0.5) * Math.cos(st.ph * 0.17), cols = [CH, ge === "trans" ? D.RED : TEAL]; tr = D.lerp(Math.round(tr), tr, Math.min(1, fl * 4));
      function lip(x, y, dir, j, vert){ var q = jit[(j * 7 + (dir > 0 ? 0 : 53)) % 120], am = 0.05 + fl, cs = vert ? [VERT, cols[1]] : cols, le = dir; chaine(ctx, x - 5.4, y + dir * 8, dir, le, f, pv, am, q, cs); chaine(ctx, x + 5.4, y + dir * 8, dir, le, f, pv, am, q + 1.3, cs); boule(ctx, x, y, r, vert ? VERT : TETE); }
      for (s = 1; s >= -1; s -= 2) for (i = 0; i < N; i++){ var jj = jit[(i * 3 + (s > 0 ? 11 : 60)) % 120], dx = fl * 2.4 * Math.sin(st.T * 1.6 + jj), dy = (0.4 + fl * 2.4) * Math.sin(st.T * 2.1 + jj * 2), pos = i;
        if (s > 0){ if (i === N - 1) continue; pos = i + D.ease(D.u(i - tr, -1, 0)); lip(xm + (pos - nv) * sp + dx, cy - hy + dy, 1, i, false); } else lip(xm + (pos - nv) * sp + dx, cy + hy + dy, -1, i, false); }
      /* lipide marqué : il échange sa place avec ses voisins, seulement si la membrane est fluide */
      var fr = tr - Math.floor(tr), xv = xm + (tr - nv) * sp, yv = cy - hy - 7 * Math.sin(Math.PI * fr) * Math.min(1, fl * 3); D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, xv, yv, 3, 24, [[0, "rgba(22,163,74,.55)"], [1, "rgba(22,163,74,0)"]]); ctx.fillRect(xv - 24, yv - 24, 48, 48); }); lip(xv, yv, 1, 200, true); ctx.restore();
      D.T(ctx, court(f), 24, y0 + 19, {s: 17, w: 800, a: "left", c: coul(f)}); var lw = D.tw(ctx, court(f), 17, 800); if (xR - 24 - lw > 90) D.fit(ctx, ["acide " + f[0], f[0]], 24 + lw + 9, y0 + 20, xR - 40 - lw, {s: 13, w: 700, a: "left", c: D.MUT});
      if (!cache) D.fit(ctx, [["gel : chaînes serrées, lipides immobiles", "gel : chaînes serrées"], ["point de fusion : gel et fluide à la fois", "gel et fluide à la fois"], ["fluide : chaînes agitées, lipides mobiles", "fluide : lipides mobiles"]][e], (10 + xR) / 2, y0 + hs - 17, xR - 34, {s: 14, w: 800, c: ET[1]});
      /* ---- thermomètre ---- */
      var xt = W - 34, B = G.th = {x: xt, y0: y0 + 26, y1: y0 + hs - 42}, Y = function(v){ return B.y0 + (90 - v) / 150 * (B.y1 - B.y0); }; B.v = function(y){ return 90 - (y - B.y0) / (B.y1 - B.y0) * 150; };
      D.raw(ctx, function(){ var v; D.rr(ctx, xt - 8, B.y0 - 12, 16, B.y1 - B.y0 + 26, 8); ctx.fillStyle = D.lin(ctx, xt - 8, 0, xt + 8, 0, dk ? [[0, "#223450"], [0.4, "#31496e"], [1, "#1b2a42"]] : [[0, "#e4ebf3"], [0.4, "#ffffff"], [1, "#d8e1ec"]]); ctx.fill(); ctx.strokeStyle = dk ? "#5b7196" : "#9fb0c4"; ctx.lineWidth = 1.2; ctx.stroke(); var rg = dk ? "#ff7a7a" : "#c8372d"; ctx.fillStyle = D.lin(ctx, xt - 4, 0, xt + 4, 0, [[0, D.shade(rg, 0.3)], [1, rg]]); ctx.fillRect(xt - 3.5, Y(T), 7, B.y1 + 14 - Y(T)); D.disc(ctx, xt, B.y1 + 19, 12.5, dk ? "#5b7196" : "#9fb0c4"); ctx.fillStyle = D.rad(ctx, xt - 4, B.y1 + 15, 1, 15, [[0, D.shade(rg, 0.55)], [1, rg]]); ctx.beginPath(); ctx.arc(xt, B.y1 + 19, 11, 0, 6.2832); ctx.fill(); for (v = -60; v <= 90; v += 30) D.line(ctx, [[xt + 9, Y(v)], [xt + 14, Y(v)]], dk ? "#7c90b2" : "#8b9bb0", 1.4); });
      if (!cache){ var ytf = Y(Tm), yl = Math.abs(ytf - Y(T)) < 27 ? Y(T) + (Tm > T ? -27 : 27) : ytf; yl = D.clamp(yl, B.y0 - 4, B.y1 + 20); D.line(ctx, [[xt - 13, ytf], [xt + 10, ytf]], D.ORANGE, 3); D.T(ctx, "fusion", xt - 17, yl - 7, {s: 12.4, w: 800, c: D.OTX, a: "right"}); D.T(ctx, mue && on ? "?" : dg(Tm), xt - 17, yl + 7.5, {s: 12.8, w: 800, c: D.OTX, a: "right"}); }
      D.appel(ctx, xt, Y(T), 9, D.RED, st.T); D.dot(ctx, xt, Y(T), D.RED, 8.5); D.tag(ctx, F(T, 0) + " °C", xt - 15, Y(T), {s: 14, a: "right", c: D.RED});
      /* ---- graphique : point de fusion selon la longueur ---- */
      var yd = y0 + hs + 8, hd = VH - 10 - yd; D.card(ctx, 10, yd, W - 20, hd); D.T(ctx, "point de fusion (°C)", 22, yd + 16, {s: 12.8, w: 800, a: "left"}); D.T(ctx, "nombre de carbones", W - 22, yd + hd - 12, {s: 12.8, w: 800, a: "right"});
      var A = G.ax = D.plot(ctx, {L: 48, R: W - 26, T: yd + 30, B: yd + hd - 28, x0: 11, x1: 24, y0: -60, y1: 90, xt: [[12, "12"], [14, "14"], [16, "16"], [18, mob ? null : "18"], [20, null]], yt: [[-60, "−60"], [-30, "−30"], [0, "0"], [30, "30"], [60, "60"], [90, null]]}), yT = A.Y(T);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(79,214,232,.11)" : "rgba(14,116,144,.09)"; ctx.fillRect(A.L, yT, A.R - A.L, A.B - yT); ctx.fillStyle = dk ? "rgba(106,168,255,.09)" : "rgba(26,95,168,.06)"; ctx.fillRect(A.L, A.T, A.R - A.L, yT - A.T); }); D.line(ctx, [[A.L, yT], [A.R, yT]], D.RED, 2, [6, 4]);
      D.line(ctx, AG.slice(0, 5).map(function(z){ return [A.X(z[2]), A.Y(z[4])]; }), "#98a5b6", 1.6);
      var hl = !cache; if (hl && yT - A.T > 20) D.T(ctx, "gel", A.R - 6, yT - 11, {s: 13, w: 800, c: D.BLUE, a: "right"}); if (hl && A.B - yT > 20) D.T(ctx, "fluide", A.R - 6, yT + 12, {s: 13, w: 800, c: TEAL, a: "right"});
      if (ge !== "sat") D.T(ctx, "saturés", A.X(13.1), A.Y(77), {s: 12.8, w: 800, c: D.INK, halo: true}); if (ge !== "trans") D.T(ctx, "trans", A.X(18) - 11, A.Y(44) - 3, {s: 12.8, w: 800, c: D.RED, a: "right", halo: true}); D.T(ctx, "cis", A.X(17), A.Y(-28), {s: 12.8, w: 800, c: TEAL, halo: true});
      AG.forEach(function(z, j){ if (j !== +sel.value || mue) D.disc(ctx, A.X(z[2]), A.Y(z[4]), 5, D.rgba(coul(z), 0.85)); });
      var xs = A.X(f[2]), ys = A.Y(Tm), cs = mue && on && t < 19 ? TEAL : coul(f); if (mue && on) D.line(ctx, [[xs, A.Y(t < 19 ? 69.6 : 13.4)], [xs, ys]], D.rgba(cs, 0.5), 2.5, [4, 3]); D.appel(ctx, xs, ys, 8, cs, st.T); D.raw(ctx, function(){ D.disc(ctx, xs, ys, 9.5, "#ffffff"); }); D.disc(ctx, xs, ys, 7, cs); if (ge === "sat") D.T(ctx, court(f) + " saturé", Math.max(xs, A.L + 8 + D.tw(ctx, court(f) + " saturé", 13.5, 800) / 2), ys - 18, {s: 13.5, w: 800, c: cs, halo: true}); else D.T(ctx, court(f), xs + (ge === "trans" || f[2] > 18 ? -15 : 15), ys, {s: 13.5, w: 800, c: cs, a: ge === "trans" || f[2] > 18 ? "right" : "left", halo: true});
      V.end();
      ro.set(0, cache || mue && on ? "?" : dg(f[4])); ro.set(1, cache ? "?" : ["gel (figé, ordonné)", "en train de fondre", "fluide"][e]); ro.set(2, cache || mue && on ? "?" : (T - f[4] > 0.04 ? "+" : "") + D.nz(Math.round((T - f[4]) * 10) / 10, 1) + " °C");
      nt((ge === "sat" ? "Chaîne saturée, droite : les chaînes se serrent et les interactions de van der Waals s'additionnent ; plus la chaîne est longue, plus le point de fusion est haut. " : ge === "trans" ? "La double liaison trans garde une chaîne droite : elle s'empile presque comme une chaîne saturée. " : NB[f[3].length].charAt(0).toUpperCase() + NB[f[3].length].slice(1) + " cis : chaque coude gêne l'empilement, le point de fusion baisse. ") + "Modèle : points de fusion des acides gras libres (à quelques degrés près selon les sources). Dans une vraie bicouche, les transitions sont plus basses : environ 55 °C pour un phospholipide 18:0 et −17 °C pour 18:1 cis ; l'ordre reste le même. Mouvements très ralentis.", on ? "" : e === 2 ? "ok" : "warn");
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; st.fl = 0; st.ph = 0; } drive(demo.t); } else { st.kk = Math.min(1, st.kk + dt / 0.6); st.Tm = AG[+sel.value][4]; }
      var T = tt.value, e = etat(T, st.Tm), g = e === 2 ? Math.min(1, 0.5 + (T - st.Tm) / 50) : e === 1 ? 0.28 : 0; st.fl += (g - st.fl) * Math.min(1, dt * 3.2); st.ph += dt * st.fl * 1.5; render(); }).play();
  }
});
})();
/* </v8 ub-c01-acides-gras-fluidite> */

/* BIO3D-BEGIN:s_c01_helice.js */
(function(){
var P = function(S){ return S.draw.palette; };
/* --- moteur 3D maison (projection perspective, tri en profondeur, rotation à la souris) --- */
function hx(h){ var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function sh(h, f, a){ var q = hx(h); return "rgba(" + q.map(function(v){ return Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f); }).join(",") + "," + (a === undefined ? 1 : a) + ")"; }
function V3(c, S, o){
  o = o || {};
  var v = {yaw:o.yaw === undefined ? 0.5 : o.yaw, pit:o.pit === undefined ? 0.3 : o.pit, D:o.D || 8, sc:o.sc || 60, ox:0, oy:0, auto:o.auto !== false, q:[], moved:false}, last = null, d0 = null;
  c.pointer(function(t, p){
    if (t === "down"){ last = p; d0 = p; v.auto = false; v.moved = false; }
    else if (t === "drag" && last){ if (Math.abs(p.x - d0.x) + Math.abs(p.y - d0.y) > 5) v.moved = true; v.yaw += (p.x - last.x) * 0.01; v.pit = Math.max(-1.45, Math.min(1.45, v.pit + (p.y - last.y) * 0.01)); last = p; }
    else if (t === "up"){ last = null; if (!v.moved && v.onclick) v.onclick(p); }
  });
  v.P = function(x, y, z){
    var cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), cp = Math.cos(v.pit), sp = Math.sin(v.pit);
    var X = x * cy + z * sy, Z = -x * sy + z * cy, Y = y * cp - Z * sp; Z = y * sp + Z * cp;
    var f = v.D / (v.D - Z);
    return {x:c.W / 2 + v.ox + X * f * v.sc, y:c.H / 2 + v.oy - Y * f * v.sc, z:Z, f:f};
  };
  v.add = function(z, fn){ v.q.push([z, fn]); };
  v.flush = function(){ v.q.sort(function(a, b){ return a[0] - b[0]; }); for (var i = 0; i < v.q.length; i++) v.q[i][1](); v.q = []; };
  v.ball = function(x, y, z, r, col, al){
    var p = v.P(x, y, z), R = Math.max(1, r * p.f * v.sc);
    v.add(p.z, function(){
      var g = c.ctx.createRadialGradient(p.x - R * 0.35, p.y - R * 0.35, R * 0.1, p.x, p.y, R);
      g.addColorStop(0, sh(col, 0.55, al)); g.addColorStop(0.55, sh(col, 0, al)); g.addColorStop(1, sh(col, -0.4, al));
      c.ctx.fillStyle = g; c.ctx.beginPath(); c.ctx.arc(p.x, p.y, R, 0, 6.2832); c.ctx.fill();
    });
    p.R = R; return p;
  };
  v.seg = function(a, b, w, col, al, dash){
    var p = v.P(a[0], a[1], a[2]), q = v.P(b[0], b[1], b[2]);
    v.add((p.z + q.z) / 2 - 0.001, function(){
      var x = c.ctx; x.lineCap = "round"; x.strokeStyle = sh(col, 0, al); x.lineWidth = Math.max(1, w * (p.f + q.f) / 2 * v.sc);
      if (dash) x.setLineDash(dash);
      x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke();
      if (!dash && w * v.sc > 6){ x.strokeStyle = sh(col, 0.5, al); x.lineWidth = x.lineWidth * 0.35; x.beginPath(); x.moveTo(p.x - 1, p.y - 1); x.lineTo(q.x - 1, q.y - 1); x.stroke(); }
      if (dash) x.setLineDash([]);
    });
  };
  v.label = function(txt, x, y, z, col, size, bg){
    var p = v.P(x, y, z);
    v.add(p.z + 50, function(){ S.draw.text(c, txt, p.x, p.y, {size:size || 11, color:col || "#0f1b2d", weight:700, bg:bg}); });
  };
  v.spin = function(dt){ if (v.auto) v.yaw += dt * 0.35; };
  return v;
}

/* <v8 ub-c01-3d-helice-alpha> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027 : hélice α en 3D, vrais atomes du squelette (géométrie calculée avec φ = −62°, ψ = −44°, puis chaîne étirée) ; on la tourne, on tire sur le bout, les liaisons H cèdent */
var H = 620, ON = [1, 3, 2, 4, 5], BL = "#2f6fd0", OR = "#f0861a", VE = "#12906a";
/* squelette en coordonnées cylindriques (nm, degrés, nm) : N, H, Cα, C, O, Cβ ; quatre états, de l'hélice (0) à la chaîne étirée (3) */
var KR = [[.157, .150, .231, .172, .201, .337], [.083, .086, .175, .128, .208, .304], [.047, .110, .132, .092, .198, .276], [.046, .137, .096, .057, .173, .245]],
  KA = [[-26, -18, 0, 27, 23, 16], [-17, 27, 0, 33, 34, 16], [17, 67, 0, 43, 53, 13], [57, 85, 0, 66, 87, 12]],
  KZ = [[-.091, -.190, 0, .104, .223, -.077], [-.108, -.186, 0, .118, .211, -.051], [-.117, -.166, 0, .123, .180, -.026], [-.122, -.142, 0, .124, .145, -.003]], RD = Math.PI / 180;
function mul(A, B){ var R = [], i, j; for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) R.push(A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]); return R; }
function rx(a){ var c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, -s, 0, s, c]; } function ry(a){ var c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 1, 0, -s, 0, c]; } function rz(a){ var c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, s, c, 0, 0, 0, 1]; }
/* bille : image gardée en mémoire, une par couleur */
var SP = {}; function bille(ctx, x, y, r, col){ var s = SP[col]; if (!s){ s = SP[col] = document.createElement("canvas"); s.width = s.height = 128; var g = s.getContext("2d"); g._raw = true; D.disc(g, 64, 64, 62, D.rad(g, 44, 38, 4, 88, [[0, D.shade(col, 0.72)], [0.28, D.shade(col, 0.2)], [0.62, col], [1, D.shade(col, -0.5)]])); } ctx.drawImage(s, x - r, y - r, 2 * r, 2 * r); }
SFA.sim({
  id:"ub-c01-3d-helice-alpha", ch:"c01", tag:"Protéines · 3D",
  titre:"L'hélice α en 3D : un ressort tenu par des liaisons H",
  resume:"Fais tourner l'hélice, tire sur son bout, casse ses liaisons hydrogène : 3,6 acides aminés par tour, liaison i → i+4.",
  but:"Glisse pour faire pivoter la molécule. Attrape l'anneau au bout de la chaîne et tire (ou augmente la dénaturation : chaleur, urée) : les liaisons H se rompent et la chaîne s'étire.",
  aRetenir:"Dans l'hélice α, chaque C=O forme une liaison hydrogène avec le N–H situé 4 acides aminés plus loin (i → i+4). Il y a 3,6 résidus par tour, un pas de 0,54 nm (0,15 nm par résidu) et les chaînes latérales pointent vers l'extérieur. Ce sont des liaisons faibles mais nombreuses : leur somme stabilise la structure secondaire.",
  piege:"Ce ne sont pas les chaînes latérales qui tiennent l'hélice, mais les liaisons H du squelette peptidique (donc possibles pour presque tous les acides aminés). Dénaturer ne casse pas les liaisons peptidiques : la séquence (structure primaire) reste intacte. Distances et angles du squelette sont à l'échelle ; chaque chaîne latérale est figurée par une seule bille.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.5, T0 = 0, G = {}, drag = null, px0 = 0, py0 = 0, U = [1, 0, 0, 0, 1, 0, 0, 0, 1], spin = 0, rep = 0, prevOn = true, cam = null;
    var n = k.slider("Acides aminés dans la chaîne", 8, 30, 1, 18, "", stop), den = k.slider("Dénaturation (chaleur, urée)", 0, 100, 1, 0, "%", stop);
    var hb = k.toggle("Montrer les liaisons hydrogène", true), sc = k.toggle("Montrer les chaînes latérales", true), rb = k.toggle("Montrer le ruban", true);
    var demo = D.demo(k, function(){ n.set(18); U = [1, 0, 0, 0, 1, 0, 0, 0, 1]; drive(0); }), ro = k.readouts(["Longueur", "Tours d'hélice", "Liaisons H", "Structure"]), nt = D.note(k), st = {d:0, N:18};
    k.note("Modèle simplifié : l'hélice se déroule ici par ses deux bouts, peu à peu ; en réalité la transition est coopérative (« tout ou presque rien »).", "warn");
    function stop(){ demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    var A0 = -623 * RD + 4 * Math.PI;
    function drive(t){ st.d = va(t, [[18.6, 0], [22.6, 1], [27, 1], [28.4, 0]]); st.spin = va(t, [[0, A0 - 4.6], [6.8, A0 - 0.35], [10.4, A0 + 0.3], [14.4, A0 + 2.6], [18.2, A0 + 3.7], [28.5, A0 - 4.6 + 4 * Math.PI]]); st.pit = va(t, [[14.2, 0], [15.6, 1.5], [17.2, 1.5], [18.5, 0]]); st.zo = va(t, [[6, 0], [7.2, 1], [9.9, 1], [10.9, 0]]); st.hb = D.u(t, 3.3, 5.4); st.tour = Math.min(D.u(t, 10.9, 11.4), 1 - D.u(t, 13.9, 14.3)); den.set(Math.round(st.d * 100)); }
    var TI = [[0, "Qu'est-ce qui tient une hélice α ?", ""], [3.2, [["Des "], ["liaisons hydrogène", D.OTX]], ["une attache entre deux spires voisines"]], [6.2, [["Du n° 7 "], ["au n° 11", D.OTX]], ["toujours 4 acides aminés plus loin"]], [10.5, [["Un tour : "], ["3,6 acides aminés", D.GREEN]], ["l'hélice monte de 0,54 nm"]], [14.2, "Vue du bout", ["les chaînes latérales pointent vers l'extérieur", "chaînes latérales vers l'extérieur"]], [18.2, "On chauffe : tout se déroule", ["les liaisons cèdent une à une, la chaîne s'étire", "les liaisons cèdent, la chaîne s'étire"]], [23, [["14 liaisons H", D.OTX], [" la tenaient"]], ["l'ordre des acides aminés, lui, n'a pas changé", "la séquence, elle, n'a pas changé"]]];
    /* ---- géométrie de la chaîne ---- */
    function chaine(N, d){ var tr = .003 + .011 * Math.min(1, d * 8), w = [], at = [], y = [0], th = [0], i, j, nU = d * N / 2; for (i = 0; i < N; i++) w.push(D.clamp(nU - Math.min(i, N - 1 - i), 0, 1)); for (i = 1; i < N; i++){ var m = (w[i] + w[i - 1]) / 2; y.push(y[i - 1] + D.lerp(.15, .33, m)); th.push(th[i - 1] + D.lerp(100, 180, m)); } var L = y[N - 1];
      for (i = 0; i < N; i++){ var q = w[i] * 3, a = Math.min(2, Math.floor(q)), f = q - a, R = []; for (j = 0; j < 6; j++){ var r = D.lerp(KR[a][j], KR[a + 1][j], f), t = (th[i] + D.lerp(KA[a][j], KA[a + 1][j], f)) * RD; R.push([r * Math.sin(t) + tr * Math.sin(T0 * 9 + i * 2.1 + j), y[i] + D.lerp(KZ[a][j], KZ[a + 1][j], f) - L / 2 + tr * Math.sin(T0 * 11 + i * 1.3 + j * 2), r * Math.cos(t) + tr * Math.cos(T0 * 10 + i * 1.7 + j)]); } var ro = (r + .075), cb = R[5]; R.push([cb[0] / r * ro, cb[1], cb[2] / r * ro]); at.push(R); }
      var h = [], nh = 0; for (i = 0; i + 4 < N; i++){ var mx = 0; for (j = 0; j < 5; j++) mx = Math.max(mx, w[i + j]); h.push(D.clamp(1 - mx * 2.2, 0, 1)); if (mx < 0.45) nh++; } var hel = w.filter(function(z){ return z < 0.5; }).length; return {at:at, w:w, y:y, th:th, L:L, h:h, nh:nh, hel:hel}; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), b = G.bout, sur = b && Math.hypot(p.x - b[0], p.y - b[1]) < 24; if (type === "move"){ c.cv.style.cursor = sur ? "pointer" : "grab"; return; }
      if (type === "down"){ drag = sur ? "bout" : "tour"; if (sur) stop(); px0 = p.x; py0 = p.y; c.cv.style.cursor = "grabbing"; }
      if (type === "drag" && drag){ var dx = p.x - px0, dy = p.y - py0; px0 = p.x; py0 = p.y; if (drag === "tour"){ U = mul(mul(rx(dy * 0.011), ry(dx * 0.011)), U); rep = T0 + 3; } else den.set(D.clamp(+den.value + (dx * b[2] + dy * b[3]) / 2.2, 0, 100)); }
      if (type === "up"){ drag = null; c.cv.style.cursor = "grab"; } k.redraw(); });
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), N = +n.value, d = on ? st.d : den.value / 100, C = chaine(N, d), yh = on ? st.hb : 1, x0 = 0, yA = 90, yB = 500, i, j;
      if (!on) { st.spin = spin; st.pit = 0; st.zo = 0; st.tour = 0; } else spin = st.spin;
      /* inclinaison de l'axe qui remplit le mieux le cadre, puis échelle */
      var bw = W - 24, bh = yB - yA - 8, ll = C.L + .2, la = .84, best = 0, a = 0, z; for (z = 0.35; z < 1.25; z += .02){ var e = Math.min(bw / (2.75 * Math.sin(z) + la * Math.cos(z)), bh / (2.75 * Math.cos(z) + la * Math.sin(z))); if (e > best){ best = e; a = z; } }
      var s1 = Math.min(bw / (ll * Math.sin(a) + la * Math.cos(a)), bh / (ll * Math.cos(a) + la * Math.sin(a))), sE = Math.min(s1 * 1.75, Math.min(bw, bh) / 1.42), sc0 = D.lerp(s1, sE, Math.sin(st.pit)) * D.lerp(1, 1.85, st.zo);
      var M = mul(U, mul(rz(-a), mul(rx(st.pit), ry(st.spin)))), CX = W / 2, CY = (yA + yB) / 2 + 2, cy = 0, ct = [0, 0, 0]; if (st.zo > 0 && N > 10){ var o7 = C.at[6][4], h11 = C.at[10][1]; ct = [0, (o7[1] + h11[1]) / 2 * st.zo, 0]; }
      function P(p){ var x = p[0] - ct[0], y = p[1] - ct[1], zz = p[2] - ct[2], X = M[0] * x + M[1] * y + M[2] * zz, Y = M[3] * x + M[4] * y + M[5] * zz, Z = M[6] * x + M[7] * y + M[8] * zz, f = 7 / (7 - Z); return [CX + X * sc0 * f, CY - Y * sc0 * f, Z, sc0 * f]; }
      var BG = dk ? "#12203a" : "#eef1f6", zm = 0.55 + (C.L / 2) * Math.abs(M[7]) * .9, fog = function(col, Z){ return D.mix(col, BG, Math.round(D.clamp((zm - Z) / (2 * zm), 0, 1) * 6) / 6 * 0.62); }, K = [];
      var cC = dk ? "#8794a8" : "#4c5868", cN = "#2f6fe0", cO = "#dd3a2e", cH = "#f2f4f7", cR = dk ? "#3bb8a4" : "#2a9c8b";
      var gk = D.clamp(150 / sc0, 1, 1.75); function boule(p, r, col){ var q = P(p); r *= gk; K.push([q[2], function(){ bille(ctx, q[0], q[1], r * q[3], fog(col, q[2])); }]); }
      function baton(p, q, r, c1, c2){ var m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]; [[p, m, c1], [m, q, c2]].forEach(function(b){ var A = P(b[0]), B = P(b[1]), zz = (A[2] + B[2]) / 2; K.push([zz - .012, function(){ var w = r * 2 * gk * A[3], co = fog(b[2], zz); ctx.lineCap = "round"; ctx.strokeStyle = D.shade(co, -0.34); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.strokeStyle = D.shade(co, 0.14); ctx.lineWidth = w * .56; ctx.beginPath(); ctx.moveTo(A[0] - w * .1, A[1] - w * .12); ctx.lineTo(B[0] - w * .1, B[1] - w * .12); ctx.stroke(); }]); }); }
      /* ruban : bande qui suit l'axe du squelette ; un tour en vert quand on le mesure */
      if (rb.value){ var n0 = 10, prev = null, t7 = 7; for (i = 0; i <= (N - 1) * n0; i++){ var s = i / n0, i0 = Math.min(N - 2, Math.floor(s)), f = s - i0, w = D.lerp(C.w[i0], C.w[i0 + 1], f), an = D.lerp(C.th[i0], C.th[i0 + 1], f) * RD, r = D.lerp(.2, .035, D.ease(w)), hw = D.lerp(.105, .05, w), y = D.lerp(C.y[i0], C.y[i0 + 1], f) - C.L / 2, sx = r * Math.sin(an), cz = r * Math.cos(an), A = P([sx, y - hw, cz]), B = P([sx, y + hw, cz]), nz = M[6] * Math.sin(an) + M[8] * Math.cos(an), cur = [A, B, nz, s];
          if (prev) (function(A0, B0, A1, B1, nz, s){ var zz = (A0[2] + B0[2] + A1[2] + B1[2]) / 4; K.push([zz - .06, function(){ var vert = st.tour > 0 && s > t7 && s <= t7 + 3.6, base = nz > 0 ? (vert ? "#22b07c" : "#7fa9ea") : (vert ? "#1f8f68" : "#5b86cc"), co = fog(D.mix(base, nz > 0 ? "#ffffff" : "#1d3d78", nz > 0 ? 0.36 * nz * nz : 0.22), zz); ctx.save(); ctx.globalAlpha *= nz > 0 ? (vert ? .92 : .62) : .9; ctx.fillStyle = co; ctx.beginPath(); ctx.moveTo(A0[0], A0[1]); ctx.lineTo(A1[0], A1[1]); ctx.lineTo(B1[0], B1[1]); ctx.lineTo(B0[0], B0[1]); ctx.closePath(); ctx.fill(); ctx.restore(); [[A0, A1], [B0, B1]].forEach(function(z){ D.line(ctx, [[z[0][0], z[0][1]], [z[1][0], z[1][1]]], fog(vert ? VE : "#3f6fbd", zz), 1.5); }); }]); })(prev[0], prev[1], A, B, nz, s); prev = cur; } }
      /* atomes */
      var gr = on && st.zo > 0 ? st.zo : 0; for (i = 0; i < N; i++){ var R = C.at[i]; if (i) baton(C.at[i - 1][3], R[0], .021, cC, cN); baton(R[0], R[1], .016, cN, cH); baton(R[0], R[2], .021, cN, cC); baton(R[2], R[3], .021, cC, cC); baton(R[3], R[4], .023, cC, cO); boule(R[0], .042, cN); boule(R[1], .028, cH); boule(R[2], .044, cC); boule(R[3], .038, cC); boule(R[4], .047, cO); if (sc.value){ baton(R[2], R[6], .02, cC, cR); boule(R[6], .082, cR); } }
      /* liaisons H : O de i vers H de i + 4 */
      var nv = 0; if (hb.value) C.h.forEach(function(al, i){ var vu = D.clamp(yh * C.h.length - i, 0, 1) * al, fo = gr && i !== 6 ? 1 - .75 * gr : 1; if (on && yh * C.h.length - i >= .5 && al > .5) nv++; if (vu <= 0) return; var A = C.at[i][4], B = C.at[i + 4][1], m = 7; for (var j = 1; j < m; j++){ var u = .2 + .62 * (j - 1) / (m - 1), v = u + .062; (function(a, b){ K.push([(a[2] + b[2]) / 2 + .03, function(){ ctx.save(); ctx.globalAlpha *= vu * fo; D.line(ctx, [[a[0], a[1]], [b[0], b[1]]], fog(OR, a[2] + .25), Math.max(3, .034 * a[3])); ctx.restore(); }]); })(P([D.lerp(A[0], B[0], u), D.lerp(A[1], B[1], u), D.lerp(A[2], B[2], u)]), P([D.lerp(A[0], B[0], v), D.lerp(A[1], B[1], v), D.lerp(A[2], B[2], v)])); } });
      K.sort(function(a, b){ return a[0] - b[0]; }); D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(-60, yA - 4, W + 120, yB - yA + 8); ctx.clip(); K.forEach(function(q){ q[1](); });
        ctx.restore(); });
      /* repères de la démo */
      if (gr > .6){ ctx.save(); ctx.globalAlpha = D.u(gr, .6, 1); var cs = P([0, ct[1], 0]); [6, 7, 8, 9, 10].forEach(function(i){ var q = P(C.at[i][2]), dx = q[0] - cs[0], dy = q[1] - cs[1], l = Math.hypot(dx, dy) || 1, ext = i === 6 || i === 10; D.tag(ctx, ext ? "n° " + (i + 1) : String(i + 1), D.clamp(q[0] + dx / l * 34, 40, W - 40), D.clamp(q[1] + dy / l * 30, yA + 14, yB - 14), {s:ext ? 17 : 14, c:ext ? D.OTX : D.MUT}); }); ctx.restore(); }
      if (st.tour > 0){ ctx.save(); ctx.globalAlpha = st.tour; var ya = C.y[7] - C.L / 2, A = P([0, ya, 0]), B = P([0, ya + .54, 0]), l = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / l, uy = (B[1] - A[1]) / l, of = .56 * sc0, nx = uy, ny = -ux; if (ny < 0){ nx = -nx; ny = -ny; } var a1 = [A[0] + nx * of, A[1] + ny * of], b1 = [B[0] + nx * of, B[1] + ny * of], vc = D.nt(ctx, VE); [[A, a1], [B, b1]].forEach(function(z){ D.line(ctx, [[z[0][0] + nx * of * .5, z[0][1] + ny * of * .5], [z[1][0] + nx * 8, z[1][1] + ny * 8]], VE, 1.6, [4, 4]); }); D.arrow(ctx, (a1[0] + b1[0]) / 2, (a1[1] + b1[1]) / 2, b1[0], b1[1], VE, 3, 11); D.arrow(ctx, (a1[0] + b1[0]) / 2, (a1[1] + b1[1]) / 2, a1[0], a1[1], VE, 3, 11); D.tag(ctx, "0,54 nm", D.clamp((a1[0] + b1[0]) / 2 + nx * 30, 50, W - 50), D.clamp((a1[1] + b1[1]) / 2 + ny * 24, yA, yB - 12), {s:17, c:VE}); ctx.restore(); }
      /* anneau au bout de la chaîne */
      var e1 = P(C.at[N - 1][2]), e0 = P([0, 0, 0]), ld = Math.hypot(e1[0] - e0[0], e1[1] - e0[1]) || 1; G.bout = [e1[0], e1[1], (e1[0] - e0[0]) / ld, (e1[1] - e0[1]) / ld]; if (!on){ ctx.strokeStyle = D.OTX; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e1[0], e1[1], 17, 0, 6.2832); ctx.stroke(); D.appel(ctx, e1[0], e1[1], 17, OR, T0); }
      /* bandeau */
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + .3)); else D.head(ctx, W, C.nh ? [[d < .02 ? "Hélice α : " : "Elle se déroule : "], [C.nh + " liaison" + (C.nh > 1 ? "s" : "") + " H", D.OTX]] : [["Chaîne étirée : "], ["plus de liaison H", D.RED]], d < .02 ? ["chaque C=O est lié au N–H, 4 acides aminés plus loin", "C=O lié au N–H, 4 acides aminés plus loin"] : ["l'hélice s'ouvre par ses deux bouts ; la séquence reste intacte", "la séquence, elle, reste intacte"]);
      /* carte du bas : liaisons et longueur */
      var yc = 508, hc = H - yc - 10, gx = mob ? 100 : 112, gd = W - (mob ? 102 : 108), nL = Math.max(1, N - 4), pw = (gd - gx) / nL, nb = on ? (yh < 1 ? nv : C.nh) : C.nh, q = on && t < 3.3; D.card(ctx, 10, yc, W - 20, hc);
      D.T(ctx, "liaisons H", 24, yc + 21, {s:14, w:800, c:D.OTX, a:"left"}); D.raw(ctx, function(){ for (var i = 0; i < nL; i++){ var ok = !q && (on && yh < 1 ? yh * nL - i >= .5 : C.h[i] > .2); D.rr(ctx, gx + i * pw + 1, yc + 14, Math.max(3, pw - 2.5), 14, 4); ctx.fillStyle = ok ? OR : dk ? "#2a3a55" : "#dfe5ed"; ctx.fill(); } }); D.T(ctx, q ? "?" : nb + " sur " + nL, W - 24, yc + 21, {s:15, w:800, a:"right"});
      D.T(ctx, "longueur", 24, yc + 47, {s:14, w:800, c:VE, a:"left"}); D.raw(ctx, function(){ D.rr(ctx, gx, yc + 40, gd - gx, 14, 5); ctx.fillStyle = dk ? "#2a3a55" : "#dfe5ed"; ctx.fill(); D.rr(ctx, gx, yc + 40, (gd - gx) * C.L / ((N - 1) * .33), 14, 5); ctx.fillStyle = VE; ctx.fill(); }); D.T(ctx, D.fx(C.L, 2) + " nm", W - 24, yc + 47, {s:15, w:800, a:"right"});
      var le = [["C", cC], ["N", cN], ["O", cO], ["H", dk ? cH : "#c3ccd8"], [mob ? "chaîne lat." : "chaîne latérale", cR], [mob ? "liaison H" : "liaison hydrogène", OR]], tw = le.reduce(function(a, l){ return a + D.tw(ctx, l[0], 13, 700) + 16; }, 0), gp = Math.min(20, (W - 48 - tw) / (le.length - 1)), xx = (W - tw - gp * (le.length - 1)) / 2; le.forEach(function(l, i){ D.raw(ctx, function(){ if (i === 5) D.line(ctx, [[xx, yc + 79], [xx + 11, yc + 79]], OR, 3.4, [4, 3]); else bille(ctx, xx + 5, yc + 79, 5.5, l[1]); }); xx += 15; xx += D.T(ctx, l[0], xx, yc + 79, {s:13, w:700, c:D.MUT, a:"left"}) + gp + 1; });
      V.end();
      ro.set(0, D.fx(C.L, 2) + " nm"); ro.set(1, C.hel > 3 ? D.fx(C.hel / 3.6, 1) : "aucun"); ro.set(2, q ? "?" : nb + " sur " + nL); ro.set(3, d < .02 ? "hélice α" : C.nh ? "hélice qui se déroule" : "chaîne dénaturée");
      nt(d < .02 ? (q ? "Une chaîne de " + N + " acides aminés enroulée en hélice droite : qu'est-ce qui la garde enroulée ?" : "Chaque O d'un C=O (rouge) attire le H d'un N–H (blanc) placé 4 acides aminés plus loin : " + N + " − 4 = " + nL + " liaisons.") : C.nh ? "Les liaisons H cèdent par les bouts : il en reste " + C.nh + " sur " + nL + "." : "Plus aucune liaison H de l'hélice : la chaîne mesure jusqu'à 0,33 nm par acide aminé au lieu de 0,15. Les liaisons peptidiques, elles, tiennent.", C.nh ? "" : "warn"); }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag && T0 > rep) spin += dt * .45; render(); }).play();
  }
});
})();
/* </v8 ub-c01-3d-helice-alpha> */

})();
/* BIO3D-END:s_c01_helice.js */
