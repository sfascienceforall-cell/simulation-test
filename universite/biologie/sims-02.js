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
/* Biologie BA1 · chapitre 2 : cellule, organites et techniques d'observation */

SFA.sim({
  id:"ub-c02-microscopie", ch:"c02", tag:"Observation · classique",
  titre:"Échelles, grossissement et résolution",
  resume:"Regarde un vrai tissu à travers l'oculaire : le grossissement agrandit, mais seule la résolution 0,61·λ/NA révèle les détails.",
  but:"Choisis la technique, λ, l'ouverture numérique et le grossissement, puis glisse dans le champ pour te déplacer dans le tissu. Le profil d'intensité de deux billes voisines montre si elles sont séparées (critère de Rayleigh).",
  aRetenir:"Résolution optique : d ≈ 0,61·λ / NA (≈ 0,2-0,3 µm en lumière visible). Le grossissement ne crée pas de détails : au-delà de la résolution, c'est du « grossissement vide ». Taille sur l'image = taille réelle × grossissement. La microscopie électronique (λ d'électron très petite) résout la fraction de nanomètre à quelques nm en biologie.",
  piege:"Résolution ≠ grossissement. Un ribosome (≈ 25 nm) ne se voit pas en microscopie optique, même à ×10 000 : il se voit en microscopie électronique à transmission.",
  build:function(k,S){
    var P=S.draw.palette, B=S.bio, c=k.canvas(580);
    var mode=k.seg("Technique",[["opt","Optique (λ, NA)"],["tem","Électronique à transmission"]],"opt");
    var lam=k.slider("Longueur d'onde λ",400,700,10,550,"nm");
    var na=k.slider("Ouverture numérique NA",0.1,1.4,0.05,0.65,"");
    var G=k.select("Grossissement",[[40,"× 40"],[100,"× 100"],[400,"× 400"],[1000,"× 1 000"],[10000,"× 10 000"],[50000,"× 50 000"]],400);
    var ro=k.readouts(["Résolution d","Champ observé (diamètre)","Mitochondrie (1 µm) sur l'image","Billes voisines séparées ?"]);
    var nt=k.note("","");
    var cx=3, cy=5.2, fw=50, drag=null, off=document.createElement("canvas"), oc=off.getContext("2d"), sep=250, t=0;
    function h(i,j,s){ var x=Math.sin(i*127.1+j*311.7+s*74.7)*43758.5453; return x-Math.floor(x); }
    var DEF=[function(){ sep=[180,200,230,260][Math.floor(Math.random()*4)]; return {id:1,txt:"au microscope optique, sépare les deux billes distantes de "+sep+" nm (règle λ et NA)"}; },
      function(){ return {id:2,txt:"fais apparaître les ribosomes (25 nm) le long du réticulum"}; },
      function(){ return {id:3,txt:"grossissement minimal pour qu'une mitochondrie (1 µm) mesure au moins 5 mm sur l'image"}; }];
    function res(){ return mode.value==="opt"?0.61*lam.value/na.value:0.5; }
    var df=B.defi(k,function(n){ return DEF[n%3](); },function(d){ var dd=res(), g=+G.value;
      if(d.id===1) return {ok:mode.value==="opt"&&dd<=sep};
      if(d.id===2) return {ok:dd<=12&&25e-3*(2*Rp/fw)>=1.5};
      return {ok:g===10000}; });
    var Rp=100;
    k.button("Recentrer",function(){ cx=3; cy=5.2; });
    c.pointer(function(tp,p){ if(tp==="down") drag=Math.hypot(p.x-drag0.x,p.y-drag0.y)<Rp?{x:p.x,y:p.y}:null;
      else if(tp==="drag"&&drag){ var um=fw/(2*Rp); cx-=(p.x-drag.x)*um; cy-=(p.y-drag.y)*um; drag={x:p.x,y:p.y}; }
      else if(tp==="up") drag=null; });
    var drag0={x:0,y:0};
    function specimen(ctx,R,tem){
      /* coordonnées : µm, centre du champ (cx,cy), échelle R/(fw/2) px/µm */
      var s=R/(fw/2), cell=25, i0=Math.floor((cx-fw/2)/cell)-1, i1=Math.floor((cx+fw/2)/cell)+1, j0=Math.floor((cy-fw/2)/cell)-1, j1=Math.floor((cy+fw/2)/cell)+1;
      function X(x){ return R+(x-cx)*s; } function Y(y){ return R+(y-cy)*s; }
      ctx.fillStyle=tem?"#c9c9c9":"#f3dbe6"; ctx.fillRect(0,0,2*R,2*R);
      for(var i=i0;i<=i1;i++) for(var j=j0;j<=j1;j++){
        if(Math.abs(i)>14||Math.abs(j)>14) continue;
        var ox=i*cell+(i||j?(h(i,j,1)-.5)*3:0), oy=j*cell+(i||j?(h(i,j,2)-.5)*3:0);
        /* membrane plasmique */
        ctx.strokeStyle=tem?"#555":"#c27aa0"; ctx.lineWidth=Math.max(.6,0.008*s); ctx.beginPath(); ctx.rect(X(ox-cell/2+.3),Y(oy-cell/2+.3),(cell-.6)*s,(cell-.6)*s); ctx.stroke();
        /* noyau + nucléole */
        ctx.fillStyle=tem?"#8d8d8d":"#7c5aa8"; ctx.beginPath(); ctx.arc(X(ox-3),Y(oy-2),4.2*s,0,6.2832); ctx.fill();
        ctx.fillStyle=tem?"#5a5a5a":"#4b2f7a"; ctx.beginPath(); ctx.arc(X(ox-2.2),Y(oy-1.4),1.1*s,0,6.2832); ctx.fill();
        if(s>3){ ctx.strokeStyle=tem?"#6b6b6b":"#6a4b98"; ctx.lineWidth=Math.max(.5,.01*s); ctx.beginPath(); ctx.arc(X(ox-3),Y(oy-2),4.2*s,0,6.2832); ctx.stroke(); }
        /* mitochondries (1 µm × 0,45 µm) avec crêtes */
        for(var m=0;m<14;m++){ var mx=ox+(h(i,j,10+m)-.5)*20, my=oy+(h(i,j,40+m)-.5)*20; if(Math.hypot(mx-ox+3,my-oy+2)<5.2) continue; var a=h(i,j,70+m)*3.14;
          ctx.save(); ctx.translate(X(mx),Y(my)); ctx.rotate(a); ctx.fillStyle=tem?"#9a9a9a":"#c8577a"; ctx.beginPath(); ctx.ellipse(0,0,.5*s,.22*s,0,0,6.2832); ctx.fill();
          if(s>20){ ctx.strokeStyle=tem?"#4a4a4a":"#8e2f52"; ctx.lineWidth=Math.max(.5,.012*s); ctx.beginPath(); for(var q=-3;q<=3;q++){ ctx.moveTo(q*.12*s,-.2*s); ctx.lineTo(q*.12*s,(q%2?.05:-.02)*s); } ctx.stroke(); }
          ctx.restore(); }
        /* réticulum rugueux : citernes + ribosomes de 25 nm */
        for(var r=0;r<3;r++){ var ry=oy+5+r*.35, rx0=ox+1, rx1=ox+8; ctx.strokeStyle=tem?"#6f6f6f":"#b06b97"; ctx.lineWidth=Math.max(.4,.03*s); ctx.beginPath(); ctx.moveTo(X(rx0),Y(ry)); ctx.lineTo(X(rx1),Y(ry)); ctx.stroke();
          if(.025*s>=.6){ ctx.fillStyle=tem?"#2b2b2b":"#7a3d6a"; for(var x=rx0;x<rx1;x+=.06){ if(X(x)<-5||X(x)>2*R+5) continue; ctx.beginPath(); ctx.arc(X(x),Y(ry-.05),.0125*s,0,6.2832); ctx.fill(); } } }
      }
      /* virus (100 nm) dans la cellule centrale et paire de billes fluorescentes */
      ctx.fillStyle=tem?"#3a3a3a":"#5b2d6b"; for(var v=0;v<9;v++){ ctx.beginPath(); ctx.arc(X(3.55+(v%3)*.13+.004*Math.sin(t+v)),Y(4.62+Math.floor(v/3)*.13),.05*s,0,6.2832); ctx.fill(); }
      ctx.fillStyle=tem?"#111":"#1d6b3a"; [-sep/2000,sep/2000].forEach(function(d){ ctx.beginPath(); ctx.arc(X(3+d),Y(5.17),Math.max(.6,.02*s),0,6.2832); ctx.fill(); });
    }
    function frame(dt){
      t+=dt; var ctx=c.ctx, W=c.W, L=B.split(c,.58), D=L.d, tem=mode.value==="tem", g=+G.value, d=res();
      var target=20000/g; fw+=(target-fw)*Math.min(1,dt*4+(dt===0?1:0));
      c.clear(); B.bg(c,"#f6f8fb","#e9eef5");
      Rp=Math.min(D.w*.36,(D.h-70)/2); var fx=D.x+(L.wide?D.w/2:W*.42), fy=D.y+44+Rp; drag0={x:fx,y:fy};
      var dpr=window.devicePixelRatio||1, sz=Math.ceil(2*Rp*dpr); if(off.width!==sz){ off.width=sz; off.height=sz; }
      oc.setTransform(dpr,0,0,dpr,0,0); oc.clearRect(0,0,2*Rp,2*Rp); specimen(oc,Rp,tem);
      var sig=Math.min(40,0.34*d*(2*Rp/(fw*1000)));
      ctx.save(); ctx.beginPath(); ctx.arc(fx,fy,Rp,0,6.2832); ctx.clip(); ctx.filter=sig>0.3?"blur("+sig.toFixed(2)+"px)":"none"; ctx.drawImage(off,fx-Rp,fy-Rp,2*Rp,2*Rp); ctx.filter="none";
      var vg=ctx.createRadialGradient(fx,fy,Rp*.7,fx,fy,Rp); vg.addColorStop(0,"rgba(0,0,0,0)"); vg.addColorStop(1,"rgba(0,0,0,.35)"); ctx.fillStyle=vg; ctx.fillRect(fx-Rp,fy-Rp,2*Rp,2*Rp); ctx.restore();
      ctx.save(); ctx.lineWidth=7; ctx.strokeStyle="#1e2a3a"; ctx.beginPath(); ctx.arc(fx,fy,Rp+3,0,6.2832); ctx.stroke(); ctx.restore();
      /* barre d'échelle */
      var um=fw*.25, e=Math.pow(10,Math.floor(Math.log10(um))), nice=um/e>=5?5*e:um/e>=2?2*e:e, bl=nice/fw*2*Rp;
      S.draw.line(c,fx-bl/2,fy+Rp-18,fx+bl/2,fy+Rp-18,"#fff",4); S.draw.text(c,nice>=1?S.fmt(nice,1)+" µm":S.fmt(nice*1000,0)+" nm",fx,fy+Rp-30,{size:10.5,color:"#fff",halo:"rgba(0,0,0,.6)"});
      /* légende à droite */
      var lx=fx+Rp+16, ly=fy-Rp+10, lw=W-lx-6;
      if(lw>70){ [["noyau",tem?"#8d8d8d":"#7c5aa8","8 µm"],["mitochondrie",tem?"#9a9a9a":"#c8577a","1 µm"],["virus",tem?"#3a3a3a":"#5b2d6b","100 nm"],["ribosome",tem?"#2b2b2b":"#7a3d6a","25 nm"],["2 billes",tem?"#111":"#1d6b3a",sep+" nm"]].forEach(function(o,i){
          B.ball(c,lx+6,ly+i*30,5,o[1]); S.draw.text(c,o[0],lx+16,ly+i*30-5,{size:10,color:P.ink,align:"left"}); S.draw.text(c,o[2],lx+16,ly+i*30+8,{size:9.5,color:P.grey,align:"left"}); }); }
      S.draw.text(c,(tem?"MET":"optique")+" × "+S.fmt(g,0)+" · glisse pour te déplacer",fx,fy+Rp+16,{size:10,color:P.grey});
      /* profil d'intensité des deux billes */
      var Rg=Math.max(1.7*sep,3.2*d), sg=Math.max(d/0.61*0.21,Rg/120);
      var ax=B.axes(c,L.g,{frame:true,t:24,b:36,l:40,x0:-Rg,x1:Rg,y0:0,y1:1.25,stepX:Rg>800?500:Rg>300?100:Rg>60?20:2,stepY:.25,xl:"position (nm)",yl:"intensité"});
      function I1(x,x0){ var u=(x-x0)/sg; return Math.exp(-u*u/2); }
      function I(x){ return I1(x,-sep/2)+I1(x,sep/2); }
      var mx=0; for(var x=-Rg;x<=Rg;x+=Rg/200) mx=Math.max(mx,I(x));
      S.draw.fn(c,ax,function(x){ return I1(x,-sep/2)/mx; },"#9aa6b6",1.2,[4,3]); S.draw.fn(c,ax,function(x){ return I1(x,sep/2)/mx; },"#9aa6b6",1.2,[4,3]);
      S.draw.fn(c,ax,function(x){ return I(x)/mx; },P.green,2.6);
      var dip=1-I(0)/mx, ok=sep>=d;
      S.draw.text(c,ok?"creux de "+S.fmt(dip*100,0)+" % : deux taches distinctes":"une seule tache : non résolues",ax.X(0),ax.T+8,{size:10.5,color:ok?P.green:P.red,halo:true});
      S.draw.line(c,ax.X(-d/2),ax.B-6,ax.X(d/2),ax.B-6,P.red,2.5); S.draw.text(c,"d = "+(d<10?S.fmt(d,1):S.fmt(d,0))+" nm",ax.X(d/2)+4,ax.B-14,{size:9.5,color:P.red,align:"left",halo:true});
      var dd=df.banner(c,13);
      ro.set(0,d<10?S.fmt(d,2)+" nm":S.fmt(d,0)+" nm"); ro.set(1,target>=1?S.fmt(target,target<10?1:0)+" µm":S.fmt(target*1000,0)+" nm"); ro.set(2,S.fmt(g/1000,g<1000?2:0)+" mm"); ro.set(3,(ok?"oui":"non")+" ("+sep+" nm)");
      nt.set((dd&&dd.ok?"<b>Défi réussi.</b> ":"")+(g>=10000&&!tem&&d>100?"Grossissement vide : l'image est plus grande, mais pas plus nette (d = "+S.fmt(d,0)+" nm). ":"")+"Flou calculé à partir de d (tache d'Airy assimilée à une gaussienne). Champ = 20 mm / grossissement. MET : 0,5 nm indicatif pour des coupes biologiques (limité par la préparation, pas par λ). Le tissu est schématique, mais ses dimensions sont à l'échelle.",dd&&dd.ok?"ok":(g>=10000&&!tem&&d>100)?"warn":"ok");
    }
    k.draw(function(){ frame(0); });
    var lp=k.loop(function(dt){ frame(dt); }); lp.play();
  }
});

/* refonte vague 7 (29/12/2026) : la cellule coupée en deux grandit à l'échelle ; le soluté diffuse vraiment dedans (solution exacte de la sphère), seul puis dans 64 petites cellules de même volume */
(function(){
var D = BIOX, PI = Math.PI, FR = [0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8, 10, 15, 20, 30, 40, 60], MARK = [[1, "bactérie"], [12, "hépatocyte"], [60, "ovocyte"]];
/* concentration relative à la distance x·a du centre d'une sphère de rayon a plongée dans un milieu constant ; tau = D·t/a² */
function conc(x, tau){ if (tau <= 0) return x >= 1 ? 1 : 0; if (tau < 0.012){ var z = (1 - x) / (2 * Math.sqrt(tau)); return Math.min(1, erfc(z) / Math.max(x, 0.02)); } var s = 0, n, e; for (n = 1; n < 40; n++){ e = Math.exp(-n * n * PI * PI * tau); if (e < 1e-7) break; s += (n % 2 ? -1 : 1) * e * (x < 1e-3 ? 1 : Math.sin(n * PI * x) / (n * PI * x)); } return D.clamp(1 + 2 * s, 0, 1); }
function erfc(z){ var t = 1 / (1 + 0.3275911 * z); return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z); }
function mel(a, b, u){ var p = a, q = b; return "rgb(" + [0, 1, 2].map(function(i){ return Math.round(p[i] + (q[i] - p[i]) * u); }).join(",") + ")"; }
var VID = [238, 243, 248], PLEIN = [38, 132, 190];
SFA.sim({
  id:"ub-c02-surface-volume", ch:"c02", tag:"Taille cellulaire",
  titre:"Rapport surface/volume : pourquoi les cellules sont petites",
  resume:"Une cellule grandit : son volume augmente plus vite que sa surface, et son centre se retrouve loin de tout. Découpe-la en 64 : même volume, mais tout est servi.",
  but:"Tire le bord de la cellule (ou le curseur) pour la faire grandir, découpe-la en 8 ou en 64 petites cellules de même volume total, ajoute des microvillosités. Clique dans la cellule pour relancer la diffusion et compare les temps.",
  aRetenir:"Sphère : S = 4πr², V = 4/3·πr³, S/V = 3/r. Doubler r divise S/V par 2 mais multiplie le temps de diffusion par 4 (t ≈ r²/6D). À volume donné, la sphère a la plus petite surface ; les microvillosités multiplient la surface d'échange sans changer beaucoup le volume.",
  piege:"Une grande cellule n'est pas « impossible » : elle compense (cytoplasme en mouvement, multinucléation, forme aplatie ou allongée, repliements membranaires).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), GE = {}, st = {T: 0, t: 0, F: 20, z: 20, y1: 0.9, n: 1, un: 1, u2: 0, drag: null, tr: []};
    var r = k.slider("Rayon de la cellule sphérique", 0.5, 60, 0.5, 10, "µm", function(){ stop(); st.t = 0; });
    var np = k.seg("Même volume total, en", [[1, "1 cellule"], [8, "8 cellules"], [64, "64 cellules"]], 1, function(){ stop(); st.t = 0; });
    var mv = k.slider("Facteur de microvillosités (surface ×)", 1, 30, 1, 1, "", function(){ stop(); });
    var Df = k.slider("Coefficient de diffusion D", 10, 1000, 10, 100, "µm²/s", function(){ stop(); st.t = 0; });
    var gr = k.seg("Graphique", [["sv", "S/V selon le rayon"], ["t", "Concentration au centre"]], "sv", function(){ stop(); });
    k.button("Rejouer la diffusion", function(){ stop(); st.t = 0; gr.set("t"); }, true);
    var demo = D.demo(k, prep), ro = k.readouts(["Surface S (totale)", "Volume V (total)", "S/V", "S/V du cube de même volume", "Temps de diffusion t = r²/6D"]), nt = D.note(k);
    function stop(){ st.drag = null; if (demo.on){ demo.stop(); st.duo = 0; st.F = cadre(r.value); } }
    function cadre(v){ for (var i = 0; i < FR.length; i++) if (v <= FR[i] * 1.0001) return FR[i]; return 60; }
    function prep(){ r.set(5); np.set(1); mv.set(1); Df.set(100); gr.set("sv"); st.F = st.z = 20; st.t = 0; st.tr = []; st.un = 1; st.n = 1; st.u2 = 0; st.y1 = 0.9; drive(0); }
    /* ---- démo : la taille, le temps, le découpage, les replis ---- */
    var TA = 4.5, TB = 7.2, TP = 9.6, TG = 13.4, TC = 16.2, TQ = 19.7, TD = 22.5, TR = 25, TF = 28.6;
    function drive(t){
      if (t < TB){ np.set(1); mv.set(1); gr.set("sv"); r.set(t < TA ? Math.min(19.9, Math.floor(10 * D.lerp(5, 20, D.e(t, 0.7, TA)) + 1e-9) / 10) : 20); st.t = 0; st.duo = 0; st.F = 20; }
      else if (t < TC){ np.set(1); gr.set("t"); r.set(20); st.duo = Math.min(D.e(t, TB, TB + 0.6), 1 - D.e(t, TC - 0.4, TC)); st.t = t < TP ? D.lerp(0, 1 / 24, D.u(t, 7.7, TP)) : D.lerp(1 / 24, 2 / 3, D.keys(t, [[11.3, 0], [12.2, 0.2], [TG, 1]])); }
      else if (t < TD){ np.set(64); gr.set("sv"); r.set(20); st.duo = 0; st.t = D.lerp(0, 1 / 24, D.u(t, 18.2, TQ)); }
      else { np.set(1); gr.set("sv"); r.set(10); st.F = 10; st.duo = 0; mv.set(1 + Math.floor(19 * D.e(t, 23.4, TR) + 1e-9)); st.t = 0.0001 + D.lerp(0, 0.4, D.u(t, TR, 28.4)); }
      return t > TF; }
    function temps(rs){ return rs * rs / (6 * Df.value); }
    function dms(v){ return v < 0.00000995 ? 4 : v < 0.0000995 ? 3 : 2; }
    function ms(v){ return v < 0.000995 ? D.fx(v * 1000, dms(v)) + " ms" : v < 0.00995 ? D.fx(v * 1000, 1) + " ms" : v < 0.9995 ? D.fx(v * 1000, 0) + " ms" : D.fx(v, 2) + " s"; }
    D.ptr(c, V, function(ty, p){ var g = GE.g, onE = false, inC = false, inG = D.inBox(GE.plot, p, 4); if (g && np.value == 1){ var d = Math.hypot(p.x - g.x, p.y - g.y); onE = Math.abs(d - g.R) < 15; inC = d < g.R; }
      if (ty === "move"){ c.cv.style.cursor = onE ? "ew-resize" : inC ? "pointer" : inG ? "ew-resize" : "default"; return; }
      if (ty === "down"){ if (onE){ stop(); st.drag = {k: "r", d: Math.hypot(p.x - g.x, p.y - g.y) - g.R}; } else if (inG){ stop(); st.drag = {k: "g"}; } else if (D.inBox(GE.sc, p)){ stop(); st.t = 0; } }
      if (ty !== "up" && st.drag){ if (st.drag.k === "r"){ var v = (Math.hypot(p.x - g.x, p.y - g.y) - st.drag.d) / g.s; r.set(Math.round(D.clamp(v, 0.5, Math.min(60, st.F * 1.15)) * 2) / 2); st.t = 0; } else if (gr.value === "sv") r.set(Math.round(D.clamp(GE.ax.ix(p.x), 0.5, Math.min(60, GE.ax.ix(GE.ax.R))) * 2) / 2); else st.t = Math.max(0, GE.ax.ix(p.x)); }
      if (ty === "up"){ st.drag = null; } });
    /* ---- une cellule coupée en deux : dôme extérieur en bas, face de coupe tournée vers nous ---- */
    var TI = 0.88, MI = [[0.52, -0.5, 0.5], [-0.6, 0.32, 1.2], [0.3, 0.6, 2.4], [-0.35, -0.66, 0.2], [0.72, -0.26, 1.7], [-0.72, -0.2, 0.9], [0.05, 0.78, 0.1], [0.2, -0.78, 2.9], [-0.42, 0.68, 2.1], [0.6, 0.56, 0.8], [-0.08, -0.6, 1.4], [-0.8, 0.02, 2.2]];
    function cellule(ctx, x, y, R, rs, tau, o){ var i, a, dk = D.dk(ctx), m0 = dk ? "#a9793c" : "#d9b06a", px = R / rs; o = o || {};
      if (o.mv > 1) villi(ctx, x, y, R, px, o.mv, m0);
      /* dôme */
      ctx.beginPath(); ctx.arc(x, y, R, 0, PI); ctx.ellipse(x, y, R, R * TI, 0, PI, 2 * PI); ctx.closePath(); ctx.fillStyle = D.rad(ctx, x - R * 0.3, y + R * 0.2, R * 0.2, R * 1.15, [[0, D.shade(m0, 0.35)], [0.6, m0], [1, D.shade(m0, -0.38)]]); ctx.fill();
      /* face de coupe */
      ctx.save(); ctx.translate(x, y); ctx.scale(1, TI); var ri = Math.max(0.3, R - Math.max(1.6, R * 0.028)), G = ctx.createRadialGradient(0, 0, 0, 0, 0, ri), ns = o.ns || 14; for (i = 0; i <= ns; i++) G.addColorStop(i / ns, mel(VID, PLEIN, 0.94 * conc(i / ns, tau))); D.disc(ctx, 0, 0, R, D.shade(m0, 0.52)); D.disc(ctx, 0, 0, ri + Math.max(0.5, R * 0.006), D.shade(m0, -0.25)); D.disc(ctx, 0, 0, ri, G);
      if (!o.petit){ if (rs >= 2.6){ /* noyau : environ 6 µm, moins dans une petite cellule */ var rn = Math.min(3, rs * 0.42) * px, nx = -rs * 0.12 * px, ny = -rs * 0.06 * px, nl = Math.min(12, Math.round(3 + rs * 0.55)); ctx.save(); ctx.globalAlpha *= 0.92; ctx.fillStyle = D.rad(ctx, nx - rn * 0.3, ny - rn * 0.3, rn * 0.1, rn, [[0, "#b9a5de"], [0.75, "#8d74c0"], [1, "#6a50a4"]]); ctx.beginPath(); ctx.arc(nx, ny, rn, 0, 7); ctx.fill(); ctx.strokeStyle = "#54408a"; ctx.lineWidth = Math.max(1, 0.12 * px); ctx.stroke(); D.disc(ctx, nx + rn * 0.28, ny + rn * 0.2, rn * 0.24, "#54408a"); ctx.restore();
          for (i = 0; i < nl; i++){ var q = MI[i], w = Math.min(1.3 * px, R * 0.17), h = w * 0.42, qx = q[0] * R * 0.97, qy = q[1] * R * 0.97; ctx.save(); ctx.translate(qx, qy); ctx.rotate(q[2] + 0.12 * Math.sin(st.T * 0.8 + i)); ctx.fillStyle = "#c4573f"; D.rr(ctx, -w / 2 - 0.5, -h / 2 - 0.5, w + 1, h + 1, h / 2); ctx.fill(); if (h > 3.4){ ctx.fillStyle = "#f0b39e"; D.rr(ctx, -w / 2 + 1, -h / 2 + 1, w - 2, h - 2, h / 2); ctx.fill(); ctx.strokeStyle = "#c4573f"; ctx.lineWidth = Math.max(0.8, h * 0.1); ctx.beginPath(); for (a = 1; a < 5; a++){ var X = -w / 2 + w * a / 5; ctx.moveTo(X, (a % 2 ? -1 : 1) * (h / 2 - 1)); ctx.lineTo(X, (a % 2 ? 1 : -1) * h * 0.08); } ctx.stroke(); } ctx.restore(); } }
        else { /* bactérie : ADN replié sans noyau, ribosomes */ ctx.strokeStyle = "#6a50a4"; ctx.lineWidth = Math.max(1.2, R * 0.022); ctx.beginPath(); for (i = 0; i <= 90; i++){ a = i / 90 * 2 * PI; var ra = R * (0.3 + 0.14 * Math.sin(5 * a + 0.4) + 0.05 * Math.sin(11 * a)); ctx.lineTo(ra * Math.cos(a) * 1.15, ra * Math.sin(a)); } ctx.stroke(); for (i = 0; i < 46; i++){ a = i * 2.39996; var rb = R * (0.5 + 0.42 * Math.sqrt((i + 0.5) / 46)); D.disc(ctx, rb * Math.cos(a), rb * Math.sin(a), Math.max(1, Math.min(3, 0.0125 * px)), "#7b6a52"); } } }
      ctx.restore(); }
    /* microvillosités : 1 µm de long, 0,1 µm de diamètre, d'autant plus serrées que la surface augmente */
    function villi(ctx, x, y, R, px, f, col){ var L = D.clamp(px, 3, 16), es = Math.max(2.3, px / Math.sqrt((f - 1) / 0.314)), n = Math.round(2 * PI * R / es), i, a, C, N; ctx.save(); ctx.lineCap = "round"; [[D.shade(col, -0.3), Math.max(1.5, 0.14 * px)], [D.shade(col, 0.25), Math.max(0.8, 0.07 * px)]].forEach(function(z){ ctx.strokeStyle = z[0]; ctx.lineWidth = z[1]; ctx.beginPath(); for (i = 0; i < n; i++){ a = i / n * 2 * PI; C = Math.cos(a); N = Math.sin(a) * (Math.sin(a) < 0 ? TI : 1); ctx.moveTo(x + C * (R - 1), y + N * (R - 1)); ctx.lineTo(x + C * (R + L), y + N * (R + L)); } ctx.stroke(); }); ctx.restore(); }
    /* molécules du soluté dehors : elles dérivent ; à l'intérieur, c'est la couleur qui compte */
var HZ = D.rng(77), PZ = []; for (var iz = 0; iz < 95; iz++) PZ.push([HZ(), HZ(), HZ(), HZ()]);
    function solute(ctx, x0, y0, w, h, F, B){ PZ.forEach(function(q, i){ var T = st.T * 0.55, x = x0 + 5 + ((q[0] + 0.05 * Math.sin(T * (1 + q[2]) + i) + 0.02 * Math.sin(T * 2.7 + i * 3) + 1) % 1) * (w - 10), y = y0 + 5 + ((q[1] + 0.06 * Math.cos(T * (1.2 + q[3]) + i * 2) + 0.02 * Math.sin(T * 3.1 + i) + 1) % 1) * (h - 10); if (F.some(function(z){ return Math.hypot(x - z[0], y - z[1]) < z[2] + 4; }) || B.some(function(b){ return x > b[0] - 5 && x < b[2] + 5 && y > b[1] - 5 && y < b[3] + 5; })) return; D.ball(ctx, x, y, 3.1, "#2684be", 1); }); }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), n = +np.value, t = demo.on ? demo.t : -1, R0 = r.value, rs = R0 / Math.cbrt(n), f = mv.value, S1 = n * 4 * PI * rs * rs * f, Vo = 4 / 3 * PI * R0 * R0 * R0, sv = 3 / rs * f, td = temps(rs), i, big, sm, ha = D.halo(ctx);
      if (!st.drag && !demo.on) st.F = n > 1 ? R0 : cadre(R0); var e = 1 - Math.exp(-dt / 0.22); st.z = dt ? Math.exp(D.lerp(Math.log(st.z), Math.log(st.F), e)) : st.z; if (n === 1 && !demo.on) st.z = Math.max(st.z, R0 / 1.12); st.u2 = D.clamp(st.u2 + (n > 1 ? dt : -dt) / 0.9, 0, 1); if (n > 1) st.n = n; if (st.un !== n){ st.un = n; }
      if (!demo.on){ st.t += dt * td * 0.42; if (st.t > td * 2.6 && !st.drag) st.t = 0; }
      /* ---- bandeau ---- */
      if (demo.on){ var H = D.at(t, [[0, "Pourquoi des cellules si petites ?", ["la plupart mesurent de 1 à 100 µm"]], [1.6, "La cellule grandit : r × 4", ["de 5 à 20 µm de rayon"]], [TA, "Surface × 16, volume × 64", ["S/V tombe de 0,60 à 0,15 µm^{−1}"], "R"], [TB, "Le centre est-il servi ?", ["une petite molécule entre par diffusion", "un soluté entre par diffusion"]], [TP, "Petite cellule : 42 ms", ["r = 5 µm : son centre est à 62 % du dehors"], "G"], [11.3, "La grande attend encore", ["même molécule, mais 4 fois plus loin"]], [TG, "Grande cellule : 667 ms", ["rayon × 4 : temps × 16 (t = r²/6D)"], "R"], [TC, "On la découpe en 64", ["même volume total, r = 5 µm chacune"]], [TQ, "Surface × 4, centre en 42 ms", ["S/V remonte de 0,15 à 0,60 µm^{−1}"], "G"], [TD, "Une autre cellule, r = 10 µm", ["sa membrane se plisse : microvillosités de 1 µm"]], [TR, "Surface × 20, presque même volume", ["S/V : 0,30 → 6,0 µm^{−1} si toute la surface est plissée", "S/V : de 0,30 à 6,0 µm^{−1}"], "G"]]);
        big = [[H[1], H[3] === "G" ? D.GREEN : H[3] === "R" ? D.RED : D.INK]]; sm = H[2]; }
      else { big = [["S/V = " + D.sg(sv, 2) + " µm^{−1}", D.BLUE]]; sm = [(n > 1 ? n + " cellules de rayon " : "r = ") + D.tr(rs, 3) + " µm" + (f > 1 ? ", surface × " + f : "") + " : centre à 62 % en " + ms(td), (n > 1 ? n + " × r = " : "r = ") + D.tr(rs, 3) + " µm : centre en " + ms(td)]; }
      D.head(ctx, W, big, sm, null);
      /* ---- scène ---- */
      var X0 = 10, w = W - 20, Y1 = 90, H1 = 322, Y2 = 420, H2 = 190; D.card(ctx, X0, Y1, w, H1); D.card(ctx, X0, Y2, w, H2); GE.sc = [X0, Y1, X0 + w, Y1 + H1];
      var u2 = D.ease(st.u2), duo = st.duo || 0, Rm = Math.min(116, w * 0.36) * (1 - (mob ? 0.2 : 0.13) * u2) * (1 - (mob ? 0.17 : 0) * duo), s = Rm / st.z, cx = W / 2 - duo * (mob ? 52 : 66), cy = Y1 + H1 / 2 + 2 + (mob ? 12 : 0) * u2, Rp = R0 * s, FX = [];
      GE.g = {x: cx, y: cy, R: Rp, s: s};
      if (duo > 0.01){ var xd = D.lerp(W + 50, W - 30 - 5 * s * 1.25, duo), yd = cy + 34; FX.push([xd, yd, 5 * s]); }
      if (u2 < 1) FX.push([cx, cy, Rp + (f > 1 ? D.clamp(s, 3, 16) : 0)]);
      var P3 = []; if (u2 > 0){ var m = Math.round(Math.cbrt(st.n)), rq = R0 / m, ec = 2 * rq * 1.06, ya = 0.33 + 0.12 * Math.sin(st.T * 0.45), a, b; for (i = 0; i < st.n; i++){ var v = [(i % m - (m - 1) / 2) * ec, (Math.floor(i / m) % m - (m - 1) / 2) * ec, (Math.floor(i / m / m) - (m - 1) / 2) * ec]; v = D.rx(D.ry(v, ya), 0.22); var pf = 1 / (1 - v[2] / (R0 * 11)); P3.push([cx + v[0] * u2 * s * pf, cy + v[1] * u2 * s * pf, v[2], rq * s * pf]); } P3.sort(function(p, q){ return p[2] - q[2]; }); P3.forEach(function(q){ FX.push([q[0], q[1], q[3]]); }); }
      D.clip(ctx, X0 + 1, Y1 + 1, w - 2, H1 - 2, 12, function(){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "#13263a" : "#f3f8fc"; ctx.fillRect(X0, Y1, w, H1); solute(ctx, X0, Y1, w, H1, FX, [[X0, Y1, X0 + w, Y1 + 32], [X0, Y1 + 30, X0 + 78, Y1 + 56], [X0 + w - 90, Y1 + 30, X0 + w, Y1 + 56], [X0, Y1 + H1 - 40, X0 + 110, Y1 + H1], [X0 + w - 120, Y1 + H1 - 40, X0 + w, Y1 + H1]].concat(duo > 0.3 ? [[cx - 42, cy - Rp * TI - 24, cx + 42, cy - Rp * TI], [xd - 40, yd - 5 * s - 24, xd + 40, yd]] : u2 < 0.02 ? [[cx + Rp, cy - 12, cx + Rp + 105, cy + 12], [cx - 46, cy - Rp * TI - 42, cx + 46, cy - Rp * TI]] : []));
        if (u2 < 1){ ctx.save(); ctx.globalAlpha *= 1 - D.u(u2, 0.3, 0.62); D.shadow2(ctx, cx, cy + Rp * 1.02, Rp * 0.8, 9); cellule(ctx, cx, cy, Rp, R0, Df.value * st.t / (R0 * R0), {mv: f}); ctx.restore(); }
        if (duo > 0.01) cellule(ctx, xd, yd, 5 * s, 5, Df.value * st.t / 25, {});
        if (u2 > 0){ var tp2 = Df.value * st.t / (rq * rq), al = D.u(u2, 0.3, 0.62); P3.forEach(function(q){ ctx.save(); ctx.globalAlpha *= al; cellule(ctx, q[0], q[1], q[3], rq, tp2, {petit: st.n > 8, ns: st.n > 8 ? 7 : 12, mv: f}); if (st.n > 8 && rq >= 1.5){ D.ball(ctx, q[0] - q[3] * 0.1, q[1] - q[3] * 0.06, q[3] * 0.36, "#8d74c0"); } var om = D.clamp(0.16 - 0.2 * q[2] / R0 * 0.8, 0, 0.36); if (om > 0.02){ ctx.globalAlpha *= om; D.disc(ctx, q[0], q[1], q[3], dk ? "#0d1421" : "#dfe8f1"); } ctx.restore(); }); }
        /* rayon et poignée */
        if (u2 < 0.02 && !duo){ var ga = 0.32 + 0.16 * Math.sin(st.T * 3); D.line(ctx, [[cx, cy], [cx + Rp, cy]], "#13233a", 1.8, [5, 3]); ctx.save(); ctx.globalAlpha *= demo.on ? 0 : ga; D.disc(ctx, cx + Rp, cy, 14, "#e08a1e"); ctx.restore(); if (!demo.on) D.dot(ctx, cx + Rp, cy, "#c06f10", 7); } }); });
      /* textes de la scène : bandes libres en haut et en bas */
      var ps = mob ? 13.5 : 15, cS = D.GREEN, dcm = function(x){ return x < 9.995 ? 2 : x < 999.5 ? 0 : 0; }, m0 = demo.on && t < TB;
      var tait = demo.on && t >= TC && t < TQ; D.T(ctx, tait ? "S = ?" : "S = " + D.fx(S1, dcm(S1)) + " µm²", 24, Y1 + 19, {s: ps, w: 800, c: cS, a: "left", halo: ha}); D.T(ctx, "V = " + D.fx(Vo, dcm(Vo)) + " µm³", W - 24, Y1 + 19, {s: ps, w: 800, c: D.OTX, a: "right", halo: ha});
      if (demo.on && t >= TA && t < TB){ D.tag(ctx, "× 16", 24, Y1 + 42, {s: ps, a: "left", c: cS}); D.tag(ctx, "× 64", W - 24, Y1 + 42, {s: ps, a: "right", c: D.OTX}); }
      if (demo.on && t >= TQ && t < TD){ D.tag(ctx, "× 4", 24, Y1 + 42, {s: ps, a: "left", c: cS}); D.tag(ctx, "inchangé", W - 24, Y1 + 42, {s: ps, a: "right", c: D.OTX}); }
      if (demo.on && t >= TR){ D.tag(ctx, "× 20", 24, Y1 + 42, {s: ps, a: "left", c: cS}); }
      /* barre d'échelle */
      var bL = D.nice(58 / s), bp = bL * s; if (bp > 84){ bL /= 2; bp /= 2; } D.line(ctx, [[24, Y1 + H1 - 14], [24 + bp, Y1 + H1 - 14]], D.INK, 3); D.T(ctx, D.sg(bL, bL === 0.25 || bL === 2.5 || bL === 25 ? 2 : 1) + " µm", 24, Y1 + H1 - 28, {s: 13.5, w: 700, a: "left", halo: ha});
      var tr0 = "r = " + D.tr(R0, 1) + " µm", wr = D.tw(ctx, tr0, ps, 800), haut = demo.on && t < TB || !(wr < 0.72 * Rp) && cx + Rp + 34 + wr > W - 16, din = !haut && wr < 0.72 * Rp;
      if (duo > 0.93){ D.T(ctx, "r = 20 µm", cx, cy - Rp * TI - 13, {s: ps, w: 800, halo: ha}); D.T(ctx, "r = 5 µm", xd, yd - 5 * s - 13, {s: ps, w: 800, halo: ha}); }
      else if (u2 < 0.02 && !(duo > 0.02)) (din ? D.raw : function(c0, fn){ fn(); })(ctx, function(){ D.T(ctx, tr0, haut ? cx : din ? cx + Rp * 0.6 : cx + Rp + 18 + (f > 1 ? 12 : 0), haut ? cy - Rp * TI - 13 - (f > 1 ? D.clamp(s, 3, 16) : 0) : din ? cy + 16 : cy, {s: ps, w: 800, a: haut || din ? "center" : "left", halo: din ? "#ffffff" : ha, c: din ? "#13233a" : D.INK}) });
      if (!demo.on || t >= TB && t < TD && !(t >= TC && t < 18.2)){ var lt = demo.on || st.t < 1 ? D.fx(st.t * 1000, !demo.on && td < 0.000995 ? dms(td) : st.t < 0.00995 ? 1 : 0) + " ms" : D.fx(st.t, 2) + " s"; chrono(ctx, W - 24, Y1 + H1 - 21, lt, ps); }
      /* ---- graphique ---- */
      if (gr.value === "sv") gSV(ctx, W, Y2, H2, mob, dt, tait ? 3 / R0 : sv, tait ? R0 : rs, f, tait ? 1 : n); else gT(ctx, W, Y2, H2, mob, rs, td, n);
      V.end();
      ro.set(0, tait ? "?" : D.fx(S1, dcm(S1)) + " µm²"); ro.set(1, D.fx(Vo, dcm(Vo)) + " µm³"); ro.set(2, tait ? "?" : D.sg(sv, 3) + " µm⁻¹"); ro.set(3, D.sg(6 / Math.cbrt(Vo), 3) + " µm⁻¹"); ro.set(4, tait ? "?" : ms(td));
      nt("Le bleu montre la concentration du soluté, calculée dans une sphère dont le bord reste à la concentration du dehors ; la membrane ne freine pas et la cellule ne consomme rien. À t = r²/6D, le centre est à 62 % de la concentration du dehors : on le dit « servi ». La cellule est à l'échelle de la barre ; noyau d'environ 6 µm. À volume égal, un cube a 24 % de surface en plus qu'une sphère." + (n > 1 ? " On suppose que le liquide circule entre les petites cellules." : "") + (rs < 0.2 ? " <b>Ces cellules seraient à la limite des plus petites bactéries connues.</b>" : ""), ""); }
    D.shadow2 = D.shadow2 || function(ctx, x, y, a, b){ ctx.save(); ctx.translate(x, y); ctx.scale(1, b / a); ctx.fillStyle = D.rad(ctx, 0, 0, 0, a, [[0, "rgba(15,27,45,.28)"], [1, "rgba(15,27,45,0)"]]); ctx.beginPath(); ctx.arc(0, 0, a, 0, 7); ctx.fill(); ctx.restore(); };
    function chrono(ctx, x, y, t, s){ var w = D.tw(ctx, t, s, 800) + 34; D.raw(ctx, function(){ D.rr(ctx, x - w, y - 13, w, 26, 7); ctx.fillStyle = "#1c2b26"; ctx.fill(); ctx.strokeStyle = "#8ff0b4"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x - w + 14, y + 0.5, 5.6, 0, 7); ctx.moveTo(x - w + 14, y + 0.5); ctx.lineTo(x - w + 14, y - 3); ctx.stroke(); D.T(ctx, t, x - 8, y + 0.5, {s: s, w: 800, c: "#a6f0c0", a: "right"}); }); }
    /* S/V selon r */
    function gSV(ctx, W, Y, H, mob, dt, sv, rs, f, n){ var x1 = st.F * 1.5 > 60 ? 66 : st.F * 1.5, yb = Math.max(18 / st.F, sv > 18 / st.F ? sv * 1.2 : 0); if (!st.drag) st.y1 = dt ? Math.exp(D.lerp(Math.log(st.y1), Math.log(yb), 1 - Math.exp(-dt / 0.2)))  : st.y1; if (sv > st.y1 / 1.15 && !st.drag) st.y1 = sv * 1.15; st.x1 = st.x1 == null || !dt ? x1 : Math.exp(D.lerp(Math.log(st.x1), Math.log(x1), 1 - Math.exp(-dt / 0.2)));
      var y1 = st.y1, sx = D.nice(st.x1 / 4.2), sy = D.nice(y1 / 3.4), xt = [], yt = [], i, v, lim = 1 - 64 / (W - 100), d1 = Math.max(0, -Math.floor(Math.log10(sx) + 1e-9)), d2 = Math.max(0, -Math.floor(Math.log10(sy) + 1e-9)); for (i = 0; i * sx <= st.x1 * 1.0001; i++) xt.push([i * sx, i * sx > st.x1 * lim ? null : i ? D.fx(i * sx, d1) : "0"]); for (i = 0; i * sy <= y1 * 1.0001; i++) yt.push([i * sy, i ? D.fx(i * sy, d2) : "0"]);
      var L = 24 + Math.max(34, D.tw(ctx, yt[yt.length - 1][1], 12.2, 600) + 14), a = D.plot(ctx, {L: L, R: W - 26, T: Y + 34, B: Y + H - 26, x0: 0, x1: st.x1, y0: 0, y1: y1, xt: xt, yt: yt}), ha = D.halo(ctx), P = [], Q = [], x; GE.ax = a; GE.plot = [a.L, a.T, a.R, a.B];
      D.T(ctx, "S/V (µm^{−1})", 24, Y + 17, {s: 14, w: 800, a: "left"}); D.T(ctx, "r (µm)", a.R, a.B + 12, {s: 13.5, w: 800, a: "right"});
      function cv(m, lim){ var P = []; for (i = 0; i <= 160; i++){ x = 3 * m / y1 + (st.x1 - 3 * m / y1) * i / 160; if (x > lim) break; P.push([a.X(x), a.Y(3 * m / x)]); } return P; }
      D.line(ctx, cv(1, 1e9), D.BLUE, 2.6); if (f > 1) D.line(ctx, cv(f, 1e9), D.GREEN, 2.6);
      /* étiquettes : première place libre, loin des courbes et du point */
      var X = a.X(rs), Yp = a.Y(sv), OB = [[X - 9, Yp - 9, X + 9, Yp + 9]]; [1, f].forEach(function(m){ cv(m, 1e9).forEach(function(q){ OB.push([q[0] - 2, q[1] - 2, q[0] + 2, q[1] + 2]); }); });
      function pose(t, C, o){ var L = D.tw(ctx, t, o.s, 800), b0 = null, bc = 1e9; C.forEach(function(q, i){ var x0 = q[2] === "right" ? q[0] - L : q[0], b = [x0 - 3, q[1] - o.s * 0.55, x0 + L + 3, q[1] + o.s * 0.5], c = i * 0.2; if (b[0] < a.L + 2 || b[2] > a.R + 2 || b[1] < a.T - 4 || b[3] > a.B - 2) c += 1000; OB.forEach(function(z){ if (Math.min(b[2], z[2]) > Math.max(b[0], z[0]) && Math.min(b[3], z[3]) > Math.max(b[1], z[1])) c += z[4] ? 300 : 4; }); if (c < bc){ bc = c; b0 = [q, b]; } }); b0[1].push(1); OB.push(b0[1]); D.T(ctx, t, b0[0][0], b0[0][1], {s: o.s, w: 800, c: o.c, a: b0[0][2], halo: ha}); }
      MARK.forEach(function(q){ if (q[0] < st.x1 * 0.93 && q[0] > st.x1 * 0.045) D.line(ctx, [[a.X(q[0]), a.B], [a.X(q[0]), a.T + 6]], "#aab6c6", 1.2, [3, 4]); });
      if (n > 1){ var rb = r.value; if (rb <= st.x1){ D.line(ctx, [[a.X(rb), a.Y(3 / rb)], [a.X(rs), a.Y(sv)]], D.MUT, 1.4, [4, 4]); D.disc(ctx, a.X(rb), a.Y(Math.min(y1, 3 / rb)), 4, D.MUT); } }
      D.dot(ctx, X, Yp, D.RED, 6.5); pose(D.sg(sv, 2), [[X + 12, Yp - 14, "left"], [X + 14, Yp, "left"], [X - 12, Yp + 15, "right"], [X + 12, Yp + 17, "left"], [X - 13, Yp, "right"], [X - 12, Yp - 15, "right"], [X + 14, Yp - 26, "left"]], {s: 15, c: D.RED});
      MARK.forEach(function(q){ if (q[0] < st.x1 * 0.93 && q[0] > st.x1 * 0.045){ var x = a.X(q[0]), C = []; [a.T + 10, a.T + 30, a.T + 52, a.T + 74, a.B - 14].forEach(function(y){ C.push([x + 6, y, "left"], [x - 6, y, "right"]); }); pose(q[1], C, {s: 13, c: D.MUT}); } });
      if (f > 1) D.T(ctx, "surface × " + f, a.R, Y + 17, {s: 13.5, w: 800, a: "right", c: D.GREEN}); else D.T(ctx, "S/V = 3/r", a.R, Y + 17, {s: 13.5, w: 800, a: "right", c: D.BLUE}); }
    /* concentration au centre selon t */
    function gT(ctx, W, Y, H, mob, rs, td, n){ var duo = demo.on, tm = duo ? 0.8 : td * 2.6, ud = tm > 1 ? 1 : 1000, sx = D.nice(tm * ud / 4.4), xt = [], i, lim = 1 - 60 / (W - 96), dx = Math.max(0, -Math.floor(Math.log10(sx) + 1e-9)); for (i = 0; i * sx <= tm * ud * 1.0001; i++) xt.push([i * sx / ud, i * sx > tm * ud * lim ? null : i ? D.fx(i * sx, dx) : "0"]);
      var a = D.plot(ctx, {L: 70, R: W - 26, T: Y + 34, B: Y + H - 26, x0: 0, x1: tm, y0: 0, y1: 1.08, xt: xt, yt: [[0, "0 %"], [0.5, "50 %"], [1, "100 %"]]}), ha = D.halo(ctx); GE.ax = a; GE.plot = [a.L, a.T, a.R, a.B];
      D.T(ctx, mob ? "concentration au centre" : "concentration au centre (% du dehors)", 24, Y + 17, {s: 14, w: 800, a: "left"}); D.T(ctx, ud === 1 ? "t (s)" : "t (ms)", a.R, a.B + 12, {s: 13.5, w: 800, a: "right"});
      function cb(ra, col, lim){ var P = [], i, x; for (i = 0; i <= 150; i++){ x = tm * i / 150; if (x > lim) x = lim; P.push([a.X(x), a.Y(conc(0, Df.value * x / (ra * ra)))]); if (x >= lim) break; } D.line(ctx, P, col, 2.8); return P[P.length - 1]; }
      D.line(ctx, [[a.L, a.Y(0.617)], [a.R, a.Y(0.617)]], "#8a97aa", 1.5, [4, 4]); var t62 = mob ? "servi : 62 %" : "centre servi : 62 %";
      if (duo){ var p1 = cb(5, D.GREEN, st.t), p2 = cb(20, D.RED, st.t); [[5, D.GREEN, "42 ms"], [20, D.RED, "667 ms"]].forEach(function(q){ var tq = q[0] * q[0] / 600; if (st.t >= tq * 0.999){ var X = a.X(tq); D.line(ctx, [[X, a.B], [X, a.Y(0.617)]], q[1], 1.4, [3, 3]); D.disc(ctx, X, a.Y(0.617), 4, q[1]); D.T(ctx, q[2], X + (q[0] === 5 ? 9 : -9), a.Y(0.617) + (q[0] === 5 ? 15 : -13), {s: 14, w: 800, c: q[1], a: q[0] === 5 ? "left" : "right", halo: ha}); } }); if (a.X(st.t) > a.L + 13){ D.dot(ctx, p1[0], p1[1], D.GREEN, 5.5); D.dot(ctx, p2[0], p2[1], D.RED, 5.5); } D.T(ctx, t62, a.X(0.085), a.Y(0.617) - 11, {s: 13.5, w: 800, c: D.INK, a: "left", halo: ha}); if (st.t > 0.1) D.T(ctx, "r = 5 µm", a.X(0.2), a.Y(1) + 15, {s: 14, w: 800, c: D.GREEN, a: "left", halo: ha}); if (st.t > 0.3) D.T(ctx, "r = 20 µm", a.X(2 / 3) - 7, a.B - 11, {s: 14, w: 800, c: D.RED, a: "right", halo: ha}); }
      else { var PO = D.poser(ctx, [a.L, a.T - 8, a.R + 2, a.B]), p = cb(rs, D.BLUE, Math.min(st.t, tm)), X = a.X(td), F = [], i; ctx.save(); ctx.globalAlpha *= 0.28; cb(rs, D.BLUE, 1e9); ctx.restore(); for (i = 0; i <= 60; i++) F.push([a.X(tm * i / 60), a.Y(conc(0, Df.value * tm * i / 60 / (rs * rs)))]); PO.line(F, 3); PO.dot(p[0], p[1], 9); PO.line([[X, a.B], [X, a.Y(0.617)]], 3); if (n > 1){ ctx.save(); ctx.globalAlpha *= 0.7; cb(r.value, D.MUT, 1e9); ctx.restore(); F = []; for (i = 0; i <= 40; i++) F.push([a.X(tm * i / 40), a.Y(conc(0, Df.value * tm * i / 40 / (r.value * r.value)))]); PO.line(F, 2.5); }
        D.line(ctx, [[X, a.B], [X, a.Y(0.617)]], D.BLUE, 1.4, [3, 3]); D.disc(ctx, X, a.Y(0.617), 4, D.BLUE); if (p[0] > a.L + 13) D.dot(ctx, p[0], p[1], D.BLUE, 6); PO.line([[a.L, a.Y(0.617)], [a.R, a.Y(0.617)]], 2); PO.put("r²/6D = " + ms(td), [[X + 11, a.Y(0.617) + 16], [X + 11, a.Y(0.617) + 28]], {s: 14, c: D.BLUE}); PO.put(t62, [[a.R - 4, a.Y(0.617) - 10, "right"], [a.R - 4, a.Y(0.617) + 12, "right"], [a.R - 4, a.Y(0.617) + 26, "right"], [a.R - 4, a.Y(0.32), "right"]], {s: 13.5, c: D.INK}); if (n > 1) PO.put(mob ? "1 cellule" : "une seule cellule", (function(){ var yc = a.Y(conc(0, Df.value * tm / (r.value * r.value))), C = []; [[-10, a.R - 4], [-14, a.R - 4], [-18, a.R - 4], [12, a.R - 4], [16, a.R - 4], [-22, a.R - 4], [-10, a.R - 30], [-16, a.R - 30], [-30, a.R - 4]].forEach(function(q){ C.push([q[1], Math.min(yc, a.B) + q[0], "right"]); }); C.push([X + 8, a.B - 13], [X + 8, a.B - 17], [X + 20, a.B - 17]); return C; })(), {s: 13, c: D.MUT}); } }
    prep(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; prep(); } } render(dt); }).play();
  }
});
})();

/* <v8 ub-c02-centrifugation> */
(function(){
var D = SFA.LX8;
D.CEL = D.CEL || (function(){
  var g = {q: 25, dk: false, rot: 0}, TAU = 6.28319;
  var LI = { cyt: ["#fffdfa", "#fdf0e3", "#efceb0"], cb: "#d9a884", memb: "#a65f3b", tete: "#c98a5f",
    noy: ["#f3f6fe", "#ccd8f6", "#97ade3"], noyM: "#3c56a8", chro: "#5b74c6", nuc: ["#8199df", "#3b519f"],
    rer: ["#d8f2f4", "#1a7f92"], rib: "#2d3a55", rel: ["#e2effb", "#4a8cc4"], gol: ["#eee6fc", "#6a3fc6"], ves: ["#ffffff", "#ddcff8", "#7a55d0"],
    mit: ["#fff0d4", "#f7c982", "#d98f38"], mitI: ["#ffd9a0", "#e98f35"], mitM: "#a9560a", lys: ["#fdeaf3", "#eba3c6", "#cf5f98"], lysM: "#a02560",
    chl: ["#d6f0c8", "#86cc7c", "#4c9f55"], chlM: "#246d38", gra: ["#3f9a4d", "#1c6330"], ami: "#fbfdf2", vac: ["#f2fafe", "#cde7f8", "#93c6e8"], vacM: "#3486c4",
    par: ["#e6efc6", "#c3d694", "#93ae5b"], parM: "#6d8a38", omb: "rgba(70,45,25,.22)", bri: "rgba(255,255,255,.75)" };
  var NU = { cyt: ["#35496f", "#26385a", "#162641"], cb: "#0e1a2f", memb: "#e3a57f", tete: "#ffc9a4",
    noy: ["#5a72ba", "#40569a", "#26376b"], noyM: "#a8bcf6", chro: "#9db2f4", nuc: ["#d0dafd", "#7d94e4"],
    rer: ["#17505d", "#58c8d9"], rib: "#eef3fd", rel: ["#1f4468", "#83c0ee"], gol: ["#46307e", "#bb9ff8"], ves: ["#a88cec", "#5d43a4", "#cdb9fb"],
    mit: ["#8a5a20", "#6f4413", "#4b2c08"], mitI: ["#dd8f34", "#a8611a"], mitM: "#ffca78", lys: ["#e58fb8", "#a8436f", "#702546"], lysM: "#fba6cc",
    chl: ["#5aa661", "#357c40", "#1d5429"], chlM: "#9be6a4", gra: ["#174f25", "#0b3216"], ami: "#dff2cf", vac: ["#37638e", "#254a70", "#173350"], vacM: "#83c6f5",
    par: ["#7f9a4c", "#617a34", "#445a20"], parM: "#bcd880", omb: "rgba(0,0,0,.35)", bri: "rgba(255,255,255,.32)" };
  g.rng = function(s){ var a = s >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  g.set = function(ctx, q){ g.q = q; g.dk = D.dk(ctx); g.p = g.dk ? NU : LI; return g.p; };
  g.lw = function(w, px){ return Math.max(w, (px || 1) / g.q); };
  g.pts = function(ctx, P, close){ ctx.beginPath(); for (var i = 0; i < P.length; i++){ if (i) ctx.lineTo(P[i][0], P[i][1]); else ctx.moveTo(P[i][0], P[i][1]); } if (close) ctx.closePath(); };
  function hl(){ var a = -2.27 - g.rot; return [Math.cos(a), Math.sin(a)]; }   /* direction de la lumière dans le repère tourné : toujours en haut à gauche à l'écran */
  g.boule = function(ctx, x, y, r, C, m, lw){ var h = hl(); ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.fillStyle = D.rad(ctx, x + h[0] * r * 0.4, y + h[1] * r * 0.4, r * 0.05, r * 1.25, [[0, C[0]], [0.55, C[1]], [1, C[2]]]); ctx.fill(); if (m){ ctx.strokeStyle = m; ctx.lineWidth = lw || g.lw(0.04, 1.1); ctx.stroke(); } };
  /* tube creux : membrane, lumière */
  g.tube = function(ctx, P, w, C, m, e){ e = Math.min(w * 0.36, e || g.lw(0.045, 1)); ctx.lineJoin = ctx.lineCap = "round"; g.pts(ctx, P); ctx.strokeStyle = m; ctx.lineWidth = w; ctx.stroke(); ctx.strokeStyle = C; ctx.lineWidth = Math.max(0.01, w - 2 * e); ctx.stroke(); };
  /* points posés des deux côtés d'une ligne, au pas donné */
  g.rang = function(P, w, pas){ var o = [], i, d = pas / 2, L; for (i = 1; i < P.length; i++){ var a = P[i - 1], b = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!l) continue; var nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; while (d < l){ var x = a[0] + (b[0] - a[0]) * d / l, y = a[1] + (b[1] - a[1]) * d / l; o.push([x + nx * w, y + ny * w], [x - nx * w, y - ny * w]); d += pas; } d -= l; } return o; };
  /* ribosome : petite et grande sous-unités quand il est assez gros, sinon un point */
  g.ribs = function(ctx, L, r, cull){ r = r || Math.max(0.021, 0.85 / g.q); var big = r * g.q > 2, i, p, pas = g.q < 15 ? 5 : g.q < 40 ? 2 : 1; ctx.fillStyle = g.p.rib; ctx.beginPath(); for (i = 0; i < L.length; i++){ if (pas > 1 && L.dense && i % (2 * pas) > 1) continue; p = L[i]; if (cull && !cull(p[0], p[1])) continue; ctx.moveTo(p[0] + r, p[1]); ctx.arc(p[0], p[1], Math.max(0, r), 0, TAU); if (big){ ctx.moveTo(p[0] + r * 1.2, p[1] - r * 0.95); ctx.arc(p[0] + r * 0.5, p[1] - r * 0.95, Math.max(0, r * 0.7), 0, TAU); } } ctx.fill(); };
  /* réticulum rugueux : un seul sac replié autour du noyau (cx, cy) */
  g.rerP = function(cx, cy, r0, dr, n, a0, a1, hm){ var P = [], i, j, N = 46; for (i = 0; i < n; i++){ var r = r0 + i * dr, b0 = a0 + 0.08 * (i % 3), b1 = a1 - 0.07 * ((i + 1) % 3); if (hm){ var mx = Math.asin(Math.min(1, hm / r)); b0 = Math.max(b0, -mx); b1 = Math.min(b1, mx); } for (j = 0; j <= N; j++){ var u = i % 2 ? 1 - j / N : j / N, a = D.lerp(b0, b1, u), rr = r + 0.07 * Math.sin(a * 9 + i * 1.7); P.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); }
      if (i < n - 1){ var e = i % 2 ? b0 : b1, s = i % 2 ? -1 : 1; for (j = 1; j < 6; j++){ var z = j / 6 * Math.PI, m = r + dr * (1 - Math.cos(z)) / 2, ae = e + s * Math.sin(z) * dr * 0.5 / r; P.push([cx + m * Math.cos(ae), cy + m * Math.sin(ae)]); } } } return P; };
  g.rer = function(ctx, P, R, w, cull, r){ g.tube(ctx, P, w, g.p.rer[0], g.p.rer[1]); R.dense = 1; g.ribs(ctx, R, r, cull); };
  /* réticulum lisse : réseau de tubes sans ribosomes */
  g.rel = function(ctx, x, y, s, a){ ctx.save(); ctx.translate(x, y); ctx.rotate(a || 0); ctx.scale(s, s); var w = 0.24, e = Math.min(0.085, g.lw(0.045, 1) / s), i, L = [[[-1.7, 0.1], [-1.1, -0.55], [-0.4, -0.2], [0.2, -0.65], [0.9, -0.3], [1.6, -0.55]], [[-1.5, 0.75], [-0.8, 0.35], [-0.1, 0.7], [0.6, 0.25], [1.2, 0.6], [1.75, 0.2]], [[-1.1, -0.55], [-0.8, 0.35]], [[0.2, -0.65], [-0.1, 0.0], [-0.1, 0.7]], [[0.9, -0.3], [0.6, 0.25]], [[1.6, -0.55], [1.75, 0.2]], [[-1.7, 0.1], [-1.5, 0.75]]];
    function tr(P){ ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); if (P.length < 3){ ctx.lineTo(P[1][0], P[1][1]); return; } for (var j = 1; j < P.length - 1; j++){ var c = P[j], n = j < P.length - 2 ? [(c[0] + P[j + 1][0]) / 2, (c[1] + P[j + 1][1]) / 2] : P[j + 1]; ctx.quadraticCurveTo(c[0], c[1], n[0], n[1]); } }
    var ys = [[-1.7, 0.1], [-1.1, -0.42], [-0.8, 0.45], [0.2, -0.52], [-0.1, 0.58], [0.9, -0.38], [0.6, 0.36], [1.6, -0.55], [1.75, 0.2], [-1.5, 0.75]]; L[2] = [ys[1], ys[2]]; L[3] = [ys[3], [-0.15, 0], ys[4]]; L[4] = [ys[5], ys[6]]; ctx.lineCap = ctx.lineJoin = "round";
    for (i = 0; i < 2; i++){ ctx.strokeStyle = i ? g.p.rel[0] : g.p.rel[1]; ctx.lineWidth = i ? Math.max(0.02, w - 2 * e) : w; L.forEach(function(P){ tr(P); ctx.stroke(); }); } ctx.restore(); };
  /* appareil de Golgi : pile de sacs aplatis ; face d'arrivée à gauche, de sortie à droite ; s = longueur des sacs */
  g.golgi = function(ctx, x, y, s, a, n){ n = n || 5; ctx.save(); ctx.translate(x, y); ctx.rotate(a || 0); var w = s * 0.075, e = Math.min(w * 0.36, g.lw(0.045, 1)), p = s * 0.115, i; for (i = n - 1; i >= 0; i--){ var h = s / 2 * [0.84, 0.97, 1, 0.93, 0.8, 0.7][i], xx = (i - (n - 1) / 2) * p, b = s * 0.17, C = g.dk ? D.mix("#6a4fb4", "#3a2570", i / (n - 1)) : D.mix("#f4eefe", "#cdb8f4", i / (n - 1)); ctx.lineCap = "round";
        for (var z = 0; z < 2; z++){ var k = z ? e : 0, col = z ? C : g.p.gol[1]; ctx.beginPath(); ctx.moveTo(xx + b, -h); ctx.quadraticCurveTo(xx - b, 0, xx + b, h); ctx.strokeStyle = col; ctx.lineWidth = Math.max(0.01, w - 2 * k); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(xx + b, -h, Math.max(0, w * 0.78 - k), 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(xx + b, h, Math.max(0, w * 0.78 - k), 0, TAU); ctx.fill(); if (z){ ctx.beginPath(); ctx.moveTo(xx + b, -h); ctx.quadraticCurveTo(xx - b, 0, xx + b, h); ctx.strokeStyle = C; ctx.lineWidth = Math.max(0.01, w - 2 * k); ctx.stroke(); } } } ctx.restore(); };
  g.ves = function(ctx, x, y, r){ g.boule(ctx, x, y, r, g.p.ves, g.p.ves[2], g.lw(0.035, 1.1)); };
  /* mitochondrie : membrane externe, membrane interne repliée en crêtes, matrice ; L × h en µm */
  g.mito = function(ctx, x, y, L, h, a){ var A = L / 2, B = h / 2, e = h * 0.1, i, p = g.p; ctx.save(); ctx.translate(x, y); ctx.rotate(a); var up = Math.sin(a + g.rot + Math.PI / 2) >= 0 ? 1 : -1; ctx.lineJoin = "round";
    D.rr(ctx, -A, -B, L, h, B); ctx.fillStyle = D.lin(ctx, 0, -B * up, 0, B * up, [[0, p.mit[0]], [0.55, p.mit[1]], [1, p.mit[2]]]); ctx.fill(); ctx.strokeStyle = p.mitM; ctx.lineWidth = g.lw(0.035, 1.1); ctx.stroke();
    var a1 = A - e, b1 = B - e, x0 = -a1 + b1, x1 = a1 - b1, n = Math.max(3, Math.round((x1 - x0 + b1) / (h * 0.36))), c = h * 0.052, st = (x1 - x0 + b1 * 0.7) / n; ctx.beginPath(); ctx.moveTo(x0, -b1);
    for (i = 0; i < n; i++) if (i % 2 === 0){ var u = x0 - b1 * 0.35 + (i + 0.5) * st, d = b1 * (0.42 + 0.12 * ((i * 7) % 3)), yy = u < x0 || u > x1 ? -Math.sqrt(Math.max(0, b1 * b1 - Math.pow(u < x0 ? x0 - u : u - x1, 2))) : -b1; ctx.lineTo(Math.max(x0, u - c * 2.2), yy); ctx.quadraticCurveTo(u - c, yy, u - c, yy + c * 1.6); ctx.lineTo(u - c, d - c); ctx.arc(u, d - c, Math.max(0, c), Math.PI, 0, true); ctx.lineTo(u + c, yy + c * 1.6); ctx.quadraticCurveTo(u + c, yy, Math.min(x1, u + c * 2.2), yy); }
    ctx.lineTo(x1, -b1); ctx.arc(x1, 0, Math.max(0, b1), -Math.PI / 2, Math.PI / 2);
    for (i = n - 1; i >= 0; i--) if (i % 2 === 1){ u = x0 - b1 * 0.35 + (i + 0.5) * st; d = -b1 * (0.42 + 0.12 * ((i * 5) % 3)); if (u > x1 || u < x0) continue; ctx.lineTo(u + c * 2.2, b1); ctx.quadraticCurveTo(u + c, b1, u + c, b1 - c * 1.6); ctx.lineTo(u + c, d + c); ctx.arc(u, d + c, Math.max(0, c), 0, Math.PI, true); ctx.lineTo(u - c, b1 - c * 1.6); ctx.quadraticCurveTo(u - c, b1, u - c * 2.2, b1); }
    ctx.lineTo(x0, b1); ctx.arc(x0, 0, Math.max(0, b1), Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, -B * up, 0, B * up, [[0, p.mitI[0]], [1, p.mitI[1]]]); ctx.fill(); ctx.lineWidth = g.lw(0.025, 0.8); ctx.stroke(); ctx.restore(); };
  g.lyso = function(ctx, x, y, r){ g.boule(ctx, x, y, r, g.p.lys, g.p.lysM); ctx.fillStyle = g.p.lysM; [[-0.3, 0.1, 0.13], [0.25, 0.32, 0.1], [0.2, -0.28, 0.12], [-0.1, 0.5, 0.08], [0.5, 0, 0.08], [-0.25, -0.4, 0.07]].forEach(function(z){ ctx.beginPath(); ctx.arc(x + z[0] * r, y + z[1] * r, Math.max(0, z[2] * r), 0, TAU); ctx.fill(); }); };
  /* chloroplaste : double enveloppe, stroma, piles de thylakoïdes (grana), grain d'amidon */
  g.chloro = function(ctx, x, y, L, h, a){ var A = L / 2, B = h / 2, p = g.p, h0; ctx.save(); ctx.translate(x, y); ctx.rotate(a); var up = Math.sin(a + g.rot + Math.PI / 2) >= 0 ? 1 : -1; ctx.lineJoin = "round";
    function f(k){ ctx.beginPath(); ctx.moveTo(-A + k, 0); ctx.bezierCurveTo(-A + k, -B * 1.05 + k, -A * 0.45, -B + k, 0, -B + k); ctx.bezierCurveTo(A * 0.45, -B + k, A - k, -B * 1.05 + k, A - k, 0); ctx.bezierCurveTo(A - k, B * 1.05 - k, A * 0.45, B - k, 0, B - k); ctx.bezierCurveTo(-A * 0.45, B - k, -A + k, B * 1.05 - k, -A + k, 0); ctx.closePath(); }
    f(0); ctx.fillStyle = D.lin(ctx, 0, -B * up, 0, B * up, [[0, p.chl[0]], [0.5, p.chl[1]], [1, p.chl[2]]]); ctx.fill(); ctx.strokeStyle = p.chlM; ctx.lineWidth = g.lw(0.06, 1.2); ctx.stroke(); if (g.q * L > 90){ f(h * 0.055); ctx.lineWidth = g.lw(0.035, 0.8); ctx.stroke(); }
    ctx.strokeStyle = p.gra[0]; ctx.lineWidth = g.lw(0.05, 0.7); ctx.beginPath(); [[-0.72, -0.12, 0.7, -0.2], [-0.7, 0.14, 0.74, 0.12], [-0.4, 0.42, 0.45, 0.44], [-0.45, -0.46, 0.5, -0.44]].forEach(function(z){ ctx.moveTo(z[0] * A, z[1] * B); ctx.lineTo(z[2] * A, z[3] * B); }); ctx.stroke();
    [[-0.66, 0, 4], [-0.36, -0.16, 6], [-0.05, 0.1, 6], [0.3, -0.12, 6], [0.62, 0.06, 4]].forEach(function(z){ var w = L * 0.115, n = z[2], e = h * 0.105; for (var i = 0; i < n; i++){ var yy = z[1] * B + (i - (n - 1) / 2) * e; D.rr(ctx, z[0] * A - w / 2, yy - e * 0.36, w, e * 0.72, e * 0.34); ctx.fillStyle = i % 2 ? p.gra[0] : p.gra[1]; ctx.fill(); } });
    ctx.beginPath(); ctx.ellipse(0.13 * A, 0.62 * B, Math.max(0, L * 0.075), Math.max(0, h * 0.085), 0, 0, TAU); ctx.fillStyle = p.ami; ctx.fill(); ctx.restore(); };
  /* noyau : enveloppe double percée de pores, chromatine, nucléole */
  var CH = (function(){ var r = g.rng(77), o = [], i, j; for (i = 0; i < 26; i++){ var a = r() * TAU, d = Math.sqrt(r()) * 0.8, x = d * Math.cos(a), y = d * Math.sin(a), th = r() * TAU, P = [[x, y]]; for (j = 0; j < 16; j++){ th += (r() - 0.5) * 1.9; x += 0.055 * Math.cos(th); y += 0.055 * Math.sin(th); if (Math.hypot(x, y) > 0.86){ th += 2.2; x *= 0.95; y *= 0.95; } P.push([x, y]); } o.push(P); } return o; })();
  g.noyau = function(ctx, x, y, r, o){ o = o || {}; var p = g.p, i, np = o.np || 22, h = hl(); ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.arc(0, 0, Math.max(0, r), 0, TAU); ctx.fillStyle = D.rad(ctx, h[0] * r * 0.4, h[1] * r * 0.4, r * 0.08, r * 1.3, [[0, p.noy[0]], [0.55, p.noy[1]], [1, p.noy[2]]]); ctx.fill();
    ctx.lineCap = ctx.lineJoin = "round"; ctx.save(); ctx.globalAlpha *= 0.62; ctx.strokeStyle = p.chro; ctx.lineWidth = g.lw(0.055, 1); CH.forEach(function(P, j){ ctx.beginPath(); P.forEach(function(q, k){ var w = 0.012 * Math.sin((o.T || 0) * 1.1 + j + k * 0.5); if (k) ctx.lineTo((q[0] + w) * r, (q[1] - w) * r); else ctx.moveTo((q[0] + w) * r, (q[1] - w) * r); }); ctx.stroke(); }); ctx.restore();
    /* chromatine serrée contre l'enveloppe */
    ctx.save(); ctx.globalAlpha *= 0.5; ctx.strokeStyle = p.chro; ctx.lineWidth = r * 0.07; for (i = 0; i < np; i++) if (i % 3 !== 1){ ctx.beginPath(); ctx.arc(0, 0, Math.max(0, r * 0.915), (i + 0.24) / np * TAU, (i + 0.76) / np * TAU); ctx.stroke(); } ctx.restore();
    if (o.nu !== 0) g.boule(ctx, -r * 0.2, r * 0.16, r * 0.24, [p.nuc[0], p.nuc[1], p.nuc[1]]);
    var e = Math.max(0.11, 1.6 / g.q), ga = 0.075 / r; ctx.lineCap = "butt"; ctx.strokeStyle = g.dk ? "#2a3d74" : "#e9eefc"; ctx.lineWidth = e * 1.5; ctx.beginPath(); ctx.arc(0, 0, Math.max(0, r), 0, TAU); ctx.stroke(); ctx.lineCap = "round"; ctx.strokeStyle = p.noyM; ctx.lineWidth = g.lw(0.045, 1.2);
    for (i = 0; i < np; i++){ var a0 = i / np * TAU + ga, a1 = (i + 1) / np * TAU - ga; if (g.q > 45){ ctx.beginPath(); ctx.arc(0, 0, Math.max(0, r + e / 2), a0, a1); ctx.quadraticCurveTo((r) * Math.cos(a1 + ga * 0.7), r * Math.sin(a1 + ga * 0.7), (r - e / 2) * Math.cos(a1), (r - e / 2) * Math.sin(a1)); ctx.arc(0, 0, Math.max(0, r - e / 2), a1, a0, true); ctx.quadraticCurveTo(r * Math.cos(a0 - ga * 0.7), r * Math.sin(a0 - ga * 0.7), (r + e / 2) * Math.cos(a0), (r + e / 2) * Math.sin(a0)); ctx.stroke(); } else { ctx.lineWidth = g.lw(0.09, 2); ctx.beginPath(); ctx.arc(0, 0, Math.max(0, r), a0, a1); ctx.stroke(); } }
    ctx.restore(); };
  /* corps d'une cellule animale : contour P (points), demi-axes a, b ; tranche de la coupe dessous */
  g.corps = function(ctx, P, a, b, cull){ var p = g.p, h = hl(), d = [-h[0] * 0.42, -h[1] * 0.42]; if (!cull){ ctx.save(); if (!g.dk){ ctx.shadowColor = p.omb; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; } ctx.translate(d[0], d[1]); g.pts(ctx, P, 1); ctx.fillStyle = p.cb; ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(d[0], d[1]); g.pts(ctx, P, 1); ctx.strokeStyle = p.memb; ctx.lineWidth = g.lw(0.05, 1.2); ctx.stroke(); ctx.restore(); }
    g.pts(ctx, P, 1); ctx.save(); ctx.clip(); ctx.fillStyle = p.cyt[1]; ctx.fillRect(-a * 1.3, -b * 1.3, a * 2.6, b * 2.6); ctx.save(); ctx.scale(a * 1.06, b * 1.06); ctx.fillStyle = D.rad(ctx, h[0] * 0.25, h[1] * 0.25, 0.05, 1.2, [[0, p.cyt[0]], [0.62, p.cyt[1]], [1, p.cyt[2]]]); ctx.fillRect(-1.4, -1.4, 2.8, 2.8); ctx.restore(); ctx.restore(); g.memb(ctx, P, cull); };
  /* membrane : deux feuillets ; de près, une double rangée de têtes */
  g.memb = function(ctx, P, cull, col){ var p = g.p, i, j; ctx.lineJoin = "round"; if (g.q < 48 || !cull){ g.pts(ctx, P, 1); ctx.strokeStyle = col || p.memb; ctx.lineWidth = g.lw(0.11, 2.6); ctx.stroke(); ctx.strokeStyle = g.dk ? "#8a5a3c" : "#e9c3a4"; ctx.lineWidth = g.lw(0.04, 0.9); ctx.stroke(); return; }
    var e = 0.05, Q = []; for (i = 0; i < P.length; i++){ var A = P[i], B = P[(i + 1) % P.length], l = Math.hypot(B[0] - A[0], B[1] - A[1]); if (!cull(A[0], A[1]) && !cull(B[0], B[1])) continue; var nx = -(B[1] - A[1]) / l, ny = (B[0] - A[0]) / l, n = Math.max(1, Math.round(l / 0.048)); for (j = 0; j < n; j++){ var u = (j + 0.5) / n; Q.push([A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, nx, ny]); } }
    ctx.lineCap = "butt"; g.pts(ctx, P, 1); ctx.strokeStyle = g.dk ? "#5b3d2b" : "#f7e3d1"; ctx.lineWidth = 2 * e; ctx.stroke(); ctx.strokeStyle = col || p.memb; ctx.lineWidth = g.lw(0.012, 0.7); ctx.beginPath(); Q.forEach(function(q){ ctx.moveTo(q[0] + q[2] * e, q[1] + q[3] * e); ctx.lineTo(q[0] + q[2] * 0.008, q[1] + q[3] * 0.008); ctx.moveTo(q[0] - q[2] * e, q[1] - q[3] * e); ctx.lineTo(q[0] - q[2] * 0.008, q[1] - q[3] * 0.008); }); ctx.stroke();
    ctx.fillStyle = p.tete; ctx.strokeStyle = col || p.memb; ctx.beginPath(); Q.forEach(function(q){ [e, -e].forEach(function(s){ var x = q[0] + q[2] * s, y = q[1] + q[3] * s; ctx.moveTo(x + 0.019, y); ctx.arc(x, y, 0.019, 0, TAU); }); }); ctx.fill(); ctx.stroke(); };
  /* loupe : anneau, reflet, manche (angle a) */
  g.loupe = function(ctx, x, y, R, a, H){ var dk = D.dk(ctx), c = Math.cos(a), s = Math.sin(a); ctx.save(); ctx.translate(x, y); ctx.save(); ctx.rotate(a); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5; } D.rr(ctx, R + 1, -5, 12, 10, 2); ctx.fillStyle = D.lin(ctx, 0, -5, 0, 5, [[0, "#eef2f7"], [0.5, "#9aa8ba"], [1, "#5d6b7e"]]); ctx.fill(); D.rr(ctx, R + 11, -8, H, 16, 7); ctx.fillStyle = D.lin(ctx, 0, -8, 0, 8, dk ? [[0, "#7f93b3"], [0.45, "#4b5f80"], [1, "#2c3a54"]] : [[0, "#5a6d8c"], [0.4, "#2b3b57"], [1, "#141f33"]]); ctx.fill(); ctx.restore();
    if (!dk){ ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; } ctx.beginPath(); ctx.arc(0, 0, Math.max(0, R + 1.5), 0, TAU); ctx.strokeStyle = D.lin(ctx, -R, -R, R, R, dk ? [[0, "#e6eefb"], [0.5, "#8497b6"], [1, "#4d5f7e"]] : [[0, "#ffffff"], [0.35, "#b9c5d4"], [0.7, "#7a889b"], [1, "#4b586b"]]); ctx.lineWidth = 7; ctx.stroke(); ctx.shadowColor = "transparent"; ctx.beginPath(); ctx.arc(0, 0, Math.max(0, R - 2), 0, TAU); ctx.strokeStyle = dk ? "rgba(10,18,32,.6)" : "rgba(25,40,65,.35)"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, Math.max(0, R - 9), -2.75, -1.95); ctx.strokeStyle = g.p.bri; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, Math.max(0, R - 9), -1.8, -1.68); ctx.stroke(); ctx.restore(); };
  return g;
})();
/* refonte vague 9 (01/01/2027) : une centrifugeuse, un grand tube où les organites tombent, trois culots récoltés l'un après l'autre ; axe des temps de chute (log) dont la durée se glisse */
SFA.sim({
  id: "ub-c02-centrifugation", ch: "c02", tag: "Technique · fractionnement",
  titre: "Centrifugation différentielle : qui sédimente à quelle vitesse ?",
  resume: "Un broyat de cellules, une centrifugeuse : les noyaux tombent d'abord, puis les mitochondries, puis les microsomes. Récolte les culots un à un.",
  but: "Choisis l'accélération, glisse la durée sur l'axe des temps, puis clique la centrifugeuse. Ce qui est à gauche de ta durée est entièrement au fond. Garde le surnageant et recommence plus fort pour isoler les mitochondries. Modèle de Stokes dans du saccharose 0,25 M (ρ = 1,03 g/mL, η = 2,0 mPa·s), chute de 6 cm.",
  aRetenir: "Vitesse de sédimentation (Stokes) : v = 2r²(ρ<sub>p</sub> − ρ<sub>m</sub>)·a / 9η, avec a = RCF × 9,81 m/s². Elle croît avec le carré du rayon : noyaux d'abord (≈ 1 000 g), puis mitochondries (≈ 10 000-20 000 g), puis microsomes (≈ 100 000 g), enfin ribosomes (> 100 000 g, plusieurs heures). Chaque étape garde le SURNAGEANT pour l'étape suivante ; le surnageant final contient le cytosol.",
  piege: "Une seule centrifugation ne purifie pas : un culot contient tout ce qui a eu le temps de descendre, y compris une partie des particules plus petites parties du bas du tube (ici les lysosomes avec les mitochondries). Le modèle suppose des particules sphériques isolées et une accélération constante dans le tube.",
  build: function(k, S){
    var g = D.CEL, H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TAU = 6.28319, G = {}, TF = 26.5;
    /* r en µm, ρ en g/mL ; N = nombre dessiné, e = rayon dessiné (tube de rayon 1) */
    var O = [{n: "noyaux", r: 3, d: 1.30, c: "#3c56a8", N: 7, e: 0.235}, {n: "mitochondries", r: 0.4, d: 1.19, c: "#a85a00", N: 14, e: 0.17}, {n: "lysosomes", r: 0.25, d: 1.12, c: "#a02560", N: 12, e: 0.105}, {n: "microsomes", r: 0.05, d: 1.15, c: "#147083", N: 22, e: 0.078}, {n: "ribosomes", r: 0.0125, d: 1.60, c: "#44526e", N: 34, e: 0.042}];
    function vit(i, a){ return 2 * Math.pow(O[i].r * 1e-6, 2) * (O[i].d - 1.03) * 1000 * a * 9.81 / (9 * 2.0e-3); }   /* m/s */
    function t6(i, a){ return 0.06 / vit(i, a); }   /* s pour 6 cm */
    function rng(s){ return function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }; }
    /* une centrifugation : quantités avant (am), accélération, durée (min) → culot (pel), particules dessinées et leur place au fond */
    function etape(am, a, T, sd){ var r = rng(sd * 977 + 13), P = [], e = {am: am, g: a, T: T, pel: am.map(function(v, i){ return v * Math.min(1, T * 60 / t6(i, a)); })}, pos = [], hm = 0;
      O.forEach(function(o, i){ var n = Math.round(o.N * am[i]), j, f = Math.min(1, T * 60 / t6(i, a)), X = []; for (j = 0; j < n; j++) X.push(((j + 0.5) / n) * 1.72 - 0.86); for (j = n - 1; j > 0; j--){ var m = Math.floor(r() * (j + 1)), z = X[j]; X[j] = X[m]; X[m] = z; }
        for (j = 0; j < n; j++) P.push({i: i, z0: (j + 0.5) / n, f: T * 60 / t6(i, a), bot: (j + 0.5) / n + f >= 1 - 1e-9, x: X[j] * (1 - o.e) / 0.86 * 0.92, a: (r() - 0.5) * 3, ph: r() * 6.28}); });
      P.filter(function(p){ return p.bot; }).sort(function(p, q){ return (1 - p.z0) * t6(p.i, a) - (1 - q.z0) * t6(q.i, a); }).forEach(function(p){ var R = O[p.i].e, bh = 1e9, bx = 0, q; for (q = 0; q <= 26; q++){ var x = (q / 26 * 2 - 1) * (1 - R) * 0.995, h = 1 - Math.sqrt(Math.max(0, (1 - R) * (1 - R) - x * x)); pos.forEach(function(s){ var dx = Math.abs(s[0] - x), d = (s[2] + R) * 0.94; if (dx < d) h = Math.max(h, s[1] + Math.sqrt(d * d - dx * dx)); }); if (h < bh - 1e-6){ bh = h; bx = x; } }
        pos.push([bx, bh, R]); p.sx = bx; p.sh = bh; p.sa = p.i === 1 ? Math.asin(D.clamp(bx * 0.8, -1, 1)) * -0.9 : p.a; hm = Math.max(hm, bh + R); });
      e.P = P; e.h = hm; return e; }
    function compo(e){ var t = e.pel.reduce(function(a, b){ return a + b; }, 0); return {t: t, p: e.pel.map(function(v){ return t > 1e-6 ? v / t : 0; })}; }
    function reste(e){ return e.am.map(function(v, i){ return v - e.pel[i]; }); }
    function top(q){ var b = 0; q.p.forEach(function(v, i){ if (v > q.p[b]) b = i; }); return b; }
    function pct(v){ return D.fx(v * 100, 0) + " %"; }
    function duree(s){ if (s < 0.95) return D.fx(s, 1) + " s"; if (s < 9.95) return D.nz(s, 1) + " s"; if (s < 59.5) return D.fx(s, 0) + " s"; if (s < 597){ s = Math.round(s); return Math.floor(s / 60) + " min" + (s % 60 ? " " + (s % 60) + " s" : ""); } if (s < 3570) return D.fx(s / 60, 0) + " min"; if (s < 36000){ s = Math.round(s / 60); return Math.floor(s / 60) + " h" + (s % 60 ? " " + ("0" + s % 60).slice(-2) : ""); } return D.fx(s / 3600, 0) + " h"; }
    var PLEIN = [1, 1, 1, 1, 1], DS = [etape(PLEIN, 1000, 5, 3)]; DS.push(etape(reste(DS[0]), 10000, 4, 5)); DS.push(etape(reste(DS[1]), 100000, 30, 7)); var FIN = etape(reste(DS[2]), 100000, 0.0001, 9);
    var st = {T: 0, cur: DS[0], ph: "pret", u: 0, sp: 0, ang: 0.5, hist: [], tr: 0, old: null, ax: 1, lg: 3, drag: 0, pris: 0, sd: 20, bloc: 0};
    var gs = k.select("Accélération relative (RCF)", [[1000, "1 000 g"], [5000, "5 000 g"], [10000, "10 000 g"], [20000, "20 000 g"], [100000, "100 000 g"], [150000, "150 000 g"]], 1000, function(){ stop(); regle(); });
    var tm = k.slider("Durée", 0.5, 60, 0.5, 5, "min", function(){ stop(); regle(); });
    k.button("▶ Centrifuger", function(){ stop(); lancer(); }, true);
    k.button("Garder le surnageant", function(){ stop(); garder(); });
    k.button("Recommencer (homogénat)", function(){ stop(); neuf(); });
    var demo = D.demo(k, start), ro = k.readouts(["Culot (composition)", "Pureté en mitochondries", "Rendement en mitochondries", "Étape"]), nt = D.note(k);
    function acc(){ return parseFloat(gs.value); }
    function stop(){ if (!demo.on) return; demo.stop(); st.ax = 1; if (st.ph === "trans"){ st.ph = "pret"; st.old = null; } if (st.fin){ st.fin = 0; st.ph = "pret"; st.cur = etape(reste(DS[2]), acc(), tm.value, 9); } st.lg = null; }
    /* réglage changé avant le départ : on recalcule ce qui va se passer ; pendant une centrifugation ou devant un culot, il vaut pour la suivante */
    function regle(){ if (st.ph === "pret") st.cur = etape(st.cur.am, acc(), tm.value, st.sd); }
    function lancer(){ if (st.ph === "run" || st.ph === "trans") return; st.sd++; st.cur = etape(st.cur.am, acc(), tm.value, st.sd); st.ph = "run"; st.u = 0; }
    function garder(){ if (st.ph !== "culot") return; st.old = st.cur; st.hist = st.hist.concat([st.cur]); st.sd++; st.cur = etape(reste(st.old), acc(), tm.value, st.sd); st.ph = "trans"; st.tr = 0; }
    function neuf(){ st.hist = []; st.old = null; st.ph = "pret"; st.u = 0; st.sd++; st.cur = etape(PLEIN, acc(), tm.value, st.sd); }
    function start(){ st.fin = 0; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var R1 = [[1.9, 5.1], [9.2, 11.7], [16.6, 19.4]], KE = [[7.5, 8.9], [15, 16.3], [22.2, 23.5]];
    function drive(t){ var n = t < KE[0][0] ? 0 : t < KE[1][0] ? 1 : t < KE[2][0] ? 2 : 3, tr = n > 0 && t < KE[n - 1][1]; st.fin = n === 3; st.cur = n < 3 ? DS[n] : FIN; st.hist = DS.slice(0, n); st.old = tr ? DS[n - 1] : null; st.tr = tr ? D.u(t, KE[n - 1][0], KE[n - 1][1]) : 0;
      st.u = n < 3 ? D.u(t, R1[n][0], R1[n][1]) : 0; st.ph = tr ? "trans" : n === 3 ? "pret" : st.u <= 0 ? "pret" : st.u < 1 ? "run" : "culot"; st.ax = D.u(t, 1.6, 2.1);
      var m = Math.min(2, n), q = n && n < 3 ? D.ease(D.u(t, KE[n - 1][0] + 0.5, KE[n - 1][1])) : 1, a0 = m ? Math.log10(DS[m - 1].g) : 3; st.lg = D.lerp(a0, Math.log10(DS[m].g), q); if (gs.value !== String(DS[m].g)) gs.set(DS[m].g); tm.set(q < 1 ? D.lerp(DS[m - 1].T, DS[m].T, q) : DS[m].T); }
    var C = DS.map(compo), RP = (O[0].r / O[1].r), t1 = duree(t6(0, 1000)), t2 = duree(t6(1, 10000)), t3 = duree(t6(3, 100000));
    function titre(t){ return D.titre(t, [[0, "Isoler des mitochondries ?", ["un broyat de cellules : tous les organites sont mélangés", "dans ce broyat, tout est mélangé"]],
      [1.6, [["1 000 g : les noyaux tombent", O[0].c]], ["les plus gros d'abord : " + t1 + " pour descendre les 6 cm", "les plus gros : " + t1 + " pour 6 cm"]],
      [5.1, [["Culot 1 : " + pct(C[0].p[0]) + " de noyaux", O[0].c]], [pct(DS[0].pel[1]) + " des mitochondries sont tombées avec eux", pct(DS[0].pel[1]) + " des mitochondries sont avec eux"]],
      [7.5, "On garde le surnageant", ["un tube propre, et on recommence dix fois plus fort", "et on recommence dix fois plus fort"]],
      [9.2, [["10 000 g : les mitochondries", O[1].c]], [t2 + " suffisent maintenant pour les 6 cm", t2 + " suffisent pour les 6 cm"]],
      [11.7, [["Culot 2 : " + pct(C[1].p[1]) + " de mitochondries", O[1].c]], ["on en récupère " + pct(DS[1].pel[1]) + ", avec quelques lysosomes", "on en récupère " + pct(DS[1].pel[1])]],
      [15, [["100 000 g : les microsomes", O[3].c]], ["tout petits : il faut " + t3 + " à cette accélération", "tout petits : " + t3 + " pour 6 cm"]],
      [19.4, [["Culot 3 : " + pct(C[2].p[3]) + " de microsomes", O[3].c]], ["avec les lysosomes restés dans le surnageant", "avec les lysosomes restants"]],
      [22.2, "Plus c'est gros, plus ça tombe vite", ["v varie comme r² : noyaux, mitochondries, microsomes", "v varie comme le carré du rayon"]]]); }
    /* ---- images des organites, préparées une fois ---- */
    var SP = {}; function spr(ctx, i){ var dk = D.dk(ctx), key = i + (dk ? "n" : "j"); if (SP[key]) return SP[key]; var q = document.createElement("canvas"), s = 132, x; q.width = q.height = s; x = q.getContext("2d"); x.translate(s / 2, s / 2); var k1 = s / 2 * 0.94, r0 = g.rot; g.rot = 0;
      if (i === 0){ g.set(ctx, k1 / 3.1); x.scale(g.q, g.q); g.noyau(x, 0, 0, 3, {np: 12}); } else if (i === 1){ g.set(ctx, k1 / 1.16); x.scale(g.q, g.q); g.mito(x, 0, 0, 2.26, 0.98, 0); } else if (i === 2){ g.set(ctx, k1 / 0.5); x.scale(g.q, g.q); g.lyso(x, 0, 0, 0.47); }
      else if (i === 3){ g.set(ctx, k1 / 0.5); x.scale(g.q, g.q); g.boule(x, 0, 0, 0.42, dk ? ["#2f7f8d", "#1c5a67", "#123e48"] : ["#f2fcfd", "#c8ecf0", "#86c6cf"], dk ? "#6fdcea" : "#1a7f92", 0.085); } else { g.set(ctx, k1 / 0.5); x.scale(g.q, g.q); g.boule(x, 0, 0, 0.46, dk ? ["#ffffff", "#dbe5f8", "#a9b9d8"] : ["#8b9ab8", "#4a5978", "#2b3750"], null); }
      g.rot = r0; return (SP[key] = q); }
    var EX = [1.06, 1.36, 1.12, 1.15, 1.1];
    function org(ctx, i, x, y, r, a){ var s = r * EX[i]; ctx.save(); ctx.translate(x, y); if (i < 2) ctx.rotate(a || 0); ctx.drawImage(spr(ctx, i), -s, -s, 2 * s, 2 * s); ctx.restore(); }
    /* ---- tube : (cx, yb) = centre et fond intérieurs, R = rayon intérieur, h = hauteur de liquide ; nv = niveau (0 à 1) ---- */
    function verre(ctx, cx, yb, R, yt){ ctx.beginPath(); ctx.moveTo(cx - R, yt); ctx.lineTo(cx - R, yb - R); ctx.arc(cx, yb - R, R, Math.PI, 0, true); ctx.lineTo(cx + R, yt); }
    function tube(ctx, e, cx, yb, R, yt, o){ var dk = D.dk(ctx), T = o.T, yl = yt + R * 0.42 + (1 - (o.nv == null ? 1 : o.nv)) * (yb - yt - R * 0.9), hl = (yb - yl) / R; ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al;
      ctx.save(); if (!dk){ ctx.shadowColor = "rgba(30,45,75,.22)"; ctx.shadowBlur = R * 0.28; ctx.shadowOffsetY = R * 0.1; } verre(ctx, cx, yb, R * 1.07, yt); ctx.closePath(); ctx.fillStyle = dk ? "#1d2d48" : "#f4f8fc"; ctx.fill(); ctx.restore();
      ctx.save(); verre(ctx, cx, yb, R, yt); ctx.clip(); ctx.fillStyle = D.lin(ctx, cx - R, 0, cx + R, 0, dk ? [[0, "#2e4060"], [0.3, "#3b5076"], [1, "#22314c"]] : [[0, "#f3e3c3"], [0.32, "#fdf6e6"], [0.75, "#f8ecd2"], [1, "#e9d5ab"]]); ctx.fillRect(cx - R, yl, 2 * R, yb - yl); ctx.beginPath(); ctx.ellipse(cx, yl, R, R * 0.13, 0, 0, TAU); ctx.fillStyle = dk ? "#5a73a0" : "#fffaf0"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(240,220,190,.35)" : "rgba(170,130,60,.4)"; ctx.lineWidth = 1; ctx.stroke();
      var s = o.s, hp = Math.max(0, o.fond || 0), L = [];
      e.P.forEach(function(p){ var R1 = O[p.i].e, z = Math.min(1, p.z0 + p.f * s), ar = p.bot && z >= 1, h1 = p.bot ? p.sh : Math.max(R1 + 0.06, e.h + R1 * 0.5), ht = D.lerp(hl - 0.22 - R1, h1, z), x = p.x, a = p.a, w = ar ? 0 : 1; if (p.bot){ var q = D.ease(D.u(ht, 1.6, p.sh)); x = D.lerp(p.x, p.sx, q); a = D.lerp(p.a, p.sa, q); } else if (ht < 1){ var lim = Math.sqrt(Math.max(0, (1 - R1) * (1 - R1) - (1 - ht) * (1 - ht))); x = D.clamp(x, -lim, lim); }
        if (o.nv != null && o.nv < 1 && ht > hl - R1) return; x += w * 0.018 * Math.sin(T * 1.7 + p.ph); ht += w * 0.02 * Math.cos(T * 1.3 + p.ph * 2); if (o.seul && !p.bot) return; L.push([p.i, cx + x * R, yb - ht * R, R1 * R, a + w * 0.16 * Math.sin(T * 0.8 + p.ph), w]); });
      L.sort(function(a, b){ return b[0] - a[0]; }); L.forEach(function(q){ org(ctx, q[0], q[1], q[2], q[3], q[4]); });
      ctx.restore();
      verre(ctx, cx, yb, R * 1.035, yt); ctx.strokeStyle = dk ? "#9db4da" : "#8fa3bd"; ctx.lineWidth = Math.max(1.4, R * 0.055); ctx.stroke(); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx - R * 0.74, yt + R * 0.5); ctx.lineTo(cx - R * 0.74, yb - R * 1.15); ctx.strokeStyle = dk ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.8)"; ctx.lineWidth = R * 0.1; ctx.stroke();
      if (!o.nu){ ctx.beginPath(); ctx.ellipse(cx, yt, R * 1.08, R * 0.15, 0, 0, TAU); ctx.fillStyle = dk ? "rgba(160,190,235,.18)" : "rgba(226,236,247,.9)"; ctx.fill(); ctx.strokeStyle = dk ? "#9db4da" : "#8fa3bd"; ctx.lineWidth = Math.max(1.4, R * 0.045); ctx.stroke(); } ctx.restore(); }
    /* ---- centrifugeuse vue de trois quarts : cuve, rotor à nacelles (elles se relèvent quand il tourne), écran ---- */
    function machine(ctx, x, y, w, h, sp, ang, t1, t2, bt){ var dk = D.dk(ctx), cx = x + w / 2, he = 48, mr = (h - he - 34) / 2, rx = Math.min(w * 0.445, mr * 1.9), ry = Math.min(mr, rx * 0.6), pk = ry / rx, cy = y + 11 + mr, ec = rx / 88, i;
      ctx.save(); if (!dk){ ctx.shadowColor = "rgba(20,35,60,.28)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6; } D.rr(ctx, x, y, w, h, 20); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#4a5f85"], [0.6, "#35486a"], [1, "#24344f"]] : [[0, "#ffffff"], [0.58, "#e6ecf4"], [0.62, "#d3dce8"], [1, "#b9c5d5"]]); ctx.fill(); ctx.restore(); D.rr(ctx, x + 0.7, y + 0.7, w - 1.4, h - 1.4, 20); ctx.strokeStyle = dk ? "#7f97c2" : "#a3b2c6"; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.fillStyle = dk ? "#1a2740" : "#7d8ca3"; ctx.fill(); ctx.beginPath(); ctx.ellipse(cx, cy + 3, rx - 5, ry - 4, 0, 0, TAU); ctx.fillStyle = D.rad(ctx, cx, cy + ry * 0.5, 4, rx, [[0, dk ? "#33466a" : "#51617c"], [0.75, dk ? "#1b2942" : "#2f3d57"], [1, dk ? "#111b2e" : "#1e2a40"]]); ctx.fill(); ctx.strokeStyle = dk ? "#9db4da" : "#f4f7fb"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy + 3, rx - 5, ry - 4, 0, 0, TAU); ctx.clip(); var ph = Math.PI / 2 * D.ease(Math.min(1, sp * 1.6)), r0 = 30 * ec, Lb = 42 * ec;
      function pr(r, a, z){ return [cx + r * Math.cos(a), cy + r * Math.sin(a) * pk - z * 0.84]; }
      function nac(a, al){ var p = pr(r0, a, 0), q = pr(r0 + Lb * Math.sin(ph), a, -Lb * Math.cos(ph)), m = pr(r0 + Lb * 0.16 * Math.sin(ph), a, -Lb * 0.16 * Math.cos(ph)), W1 = 17 * ec; ctx.save(); ctx.globalAlpha *= al; ctx.lineCap = "round"; [[dk ? "#0d1626" : "#141d2e", W1 + 3, 0], [dk ? "#7f93b8" : "#8e9db3", W1, 0], [dk ? "#aebfdd" : "#cfd9e6", W1 * 0.5, -W1 * 0.14], ["rgba(255,255,255,.55)", W1 * 0.14, -W1 * 0.26]].forEach(function(z){ ctx.strokeStyle = z[0]; ctx.lineWidth = z[1]; ctx.beginPath(); ctx.moveTo(m[0], m[1] + z[2]); ctx.lineTo(q[0], q[1] + z[2]); ctx.stroke(); }); ctx.beginPath(); ctx.arc(p[0], p[1], 5 * ec, 0, TAU); ctx.fillStyle = dk ? "#f0c27a" : "#e9a63f"; ctx.fill(); ctx.restore(); }
      var vf = D.u(sp, 0.35, 1); if (vf > 0){ ctx.save(); ctx.globalAlpha *= 0.34 * vf; [[r0 + Lb + 4 * ec, "#c3d0e2"], [r0 + Lb * 0.55, "#dfe7f1"]].forEach(function(z){ ctx.beginPath(); ctx.ellipse(cx, cy, z[0], z[0] * pk, 0, 0, TAU); ctx.fillStyle = z[1]; ctx.fill(); }); ctx.restore(); }
      var A = [0, 1, 2, 3].map(function(j){ return ang + j * Math.PI / 2; }).sort(function(a, b){ return Math.sin(a) - Math.sin(b); }); if (vf > 0) for (i = 3; i > 0; i--) A.forEach(function(a){ nac(a - i * 0.2, vf * 0.17); }); A.forEach(function(a){ nac(a, 1 - 0.45 * vf); });
      ctx.restore(); A.forEach(function(a){ var p = pr(4 * ec, a, 4 * ec), q = pr(r0, a, 1); ctx.lineCap = "round"; ctx.strokeStyle = dk ? "#dbe5f6" : "#eef2f7"; ctx.lineWidth = 6 * ec; ctx.globalAlpha = 1 - 0.5 * vf; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.globalAlpha = 1; });
      ctx.beginPath(); ctx.ellipse(cx, cy - 4 * ec, 13 * ec, 8 * ec, 0, 0, TAU); ctx.fillStyle = D.rad(ctx, cx - 4 * ec, cy - 8 * ec, 1, 16 * ec, dk ? [[0, "#ffffff"], [1, "#7f93b8"]] : [[0, "#ffffff"], [1, "#9aa8bc"]]); ctx.fill(); ctx.strokeStyle = dk ? "#1a2740" : "#5c6b82"; ctx.lineWidth = 1.2; ctx.stroke();
      var ye = y + h - 12 - he, we = w - 30 - he - 8; D.rr(ctx, x + 15, ye, we, he, 8); ctx.fillStyle = dk ? "#0b1322" : "#16233a"; ctx.fill(); D.T(ctx, t1, x + 15 + we / 2, ye + he * 0.33, {s: Math.min(20, he * 0.4), w: 800, c: "#7fe3c4"}); D.fit(ctx, t2, x + 15 + we / 2, ye + he * 0.74, we - 8, {s: 13.5, w: 700, c: "#d6e2f5"});
      var bx = x + w - 15 - he / 2, by = ye + he / 2, br = he * 0.42; D.disc(ctx, bx, by, br, dk ? "#0b1322" : "#8b9ab0"); D.disc(ctx, bx, by, br - 2.5, D.rad(ctx, bx - br * 0.3, by - br * 0.4, 1, br * 1.2, bt ? [[0, "#6fd3ae"], [1, "#0f7a5c"]] : [[0, "#ec8f86"], [1, "#b93428"]])); ctx.fillStyle = "#ffffff"; if (bt){ ctx.beginPath(); ctx.moveTo(bx - br * 0.28, by - br * 0.42); ctx.lineTo(bx + br * 0.46, by); ctx.lineTo(bx - br * 0.28, by + br * 0.42); ctx.closePath(); ctx.fill(); } else ctx.fillRect(bx - br * 0.3, by - br * 0.3, br * 0.6, br * 0.6); return [bx, by, br]; }
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), on = demo.on, t = demo.t, e = st.cur, mob = W < 420, run = st.ph === "run", cul = st.ph === "culot", q = compo(e), tot = q.t > 0.001, m = top(q), ga = run || cul ? e.g : on ? DS[Math.min(2, st.hist.length)].g : acc(), n = st.hist.length + (st.ph === "trans" ? 0 : 1), sec = e.T * 60 * Math.pow(st.u, 2.5), i;
      if (st.ph === "trans") n = st.hist.length + 1;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (run) D.head(ctx, W, [[D.fx(e.g, 0) + " g : ", D.INK], [duree(sec), D.BLUE]], ["les plus gros arrivent au fond les premiers"]);
      else if (cul && tot){ var au = q.p.map(function(v, j){ return [v, j]; }).filter(function(z){ return z[1] !== m && z[0] >= 0.005; }).sort(function(a, b){ return b[0] - a[0]; }).slice(0, 2).map(function(z){ return pct(z[0]) + " de " + O[z[1]].n; }); D.head(ctx, W, [["Culot " + n + " : " + pct(q.p[m]) + " de " + O[m].n, O[m].c]], au.length ? ["avec " + au.join(" et "), "avec " + au[0]] : ["rien d'autre n'est arrivé au fond"]); }
      else if (cul) D.head(ctx, W, "Culot " + n + " : vide", ["rien n'a eu le temps d'atteindre le fond", "rien n'est arrivé au fond"]);
      else D.head(ctx, W, "Étape " + n + " : " + D.fx(ga, 0) + " g, " + D.nz(tm.value, 1) + " min", [st.hist.length ? "dans le tube : le surnageant de l'étape " + (n - 1) : "règle la durée, puis clique la centrifugeuse", "clique la centrifugeuse"]);
      /* ---- scène ---- */
      var Y0 = 90, HS = 342, R = mob ? 41 : 55, tx = W - 20 - R * 1.12 - (mob ? 2 : 10), yt = Y0 + 24, yb = Y0 + HS - 20, xl = 20, wl = tx - R * 1.12 - (mob ? 16 : 52) - xl; D.card(ctx, 10, Y0, W - 20, HS);
      var spd = st.sp, hm = 178; ctx.save(); D.raw(ctx, function(){ G.bt = machine(ctx, xl, Y0 + 12, wl, hm, spd, st.ang, D.fx(run || cul ? e.g : st.lg != null ? arr(Math.pow(10, st.lg)) : ga, 0) + " g", run ? duree(sec) : cul ? ["arrêt après " + D.nz(e.T, 1) + " min", "stop : " + D.nz(e.T, 1) + " min"] : ["durée : " + D.nz(Math.round(tm.value * 2) / 2, 1) + " min"], !run); }); ctx.restore(); G.ma = [xl, Y0 + 12, xl + wl, Y0 + 12 + hm];
      if (!on && st.ph === "pret") D.appel(ctx, G.bt[0], G.bt[1], G.bt[2] + 1, D.GREEN, st.T);
      /* l'ancien tube part vers la récolte */
      G.tu = [tx - R * 1.3, yt - 12, tx + R * 1.3, yb + 8]; if (st.ph === "trans") D.raw(ctx, function(){ var v = st.tr, a = D.ease(D.u(v, 0, 0.5)); if (a < 1){ var k1 = D.lerp(1, 0.31, a), j = Math.min(2, st.hist.length - 1), ex = D.lerp(tx, xl + 20, a), ey = D.lerp(yb, Y0 + hm + 22 + j * 44 + 39, a); ctx.save(); tube(ctx, st.old, ex, ey, R * k1, ey - (yb - yt) * D.lerp(1, 0.13, a), {s: 1, T: st.T, al: 1 - D.u(a, 0.75, 1), seul: a > 0.15, nv: D.lerp(1, 0.25, D.u(v, 0, 0.3))}); ctx.restore(); } });
      /* culots récoltés */
      var yr = Y0 + hm + 22, hr = 44, L = st.hist.slice(-3), n0 = st.hist.length - L.length; if (cul && L.length < 3) L = L.concat([e]); else if (cul){ L = L.slice(1).concat([e]); n0++; }
      for (i = 0; i < 3; i++){ var yy = yr + i * hr, z = L[i], rr = 17, vis = z ? 1 : 0; if (st.ph === "trans" && z === st.old) vis = 1;
        if (!z){ ctx.save(); ctx.globalAlpha = 0.55; ctx.strokeStyle = D.MUT; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]); D.rr(ctx, xl + 1, yy + 3, wl - 2, hr - 8, 9); ctx.stroke(); ctx.restore(); D.T(ctx, "culot " + (n0 + i + 1), xl + wl / 2, yy + hr / 2 - 1, {s: 13, w: 700, c: D.MUT}); continue; }
        var qz = compo(z), mz = top(qz), xz = xl + rr + 3; D.raw(ctx, function(){ tube(ctx, z, xz, yy + hr - 5, rr, yy + 1, {s: 1, T: 0, seul: 1, nu: 1}); });
        D.fit(ctx, [(n0 + i + 1) + ". " + D.fx(z.g, 0) + " g, " + D.nz(z.T, 1) + " min", D.fx(z.g, 0) + " g, " + D.nz(z.T, 1) + " min"], xl + 44, yy + 8, wl - 46, {s: 12.8, w: 700, c: D.MUT, a: "left"}); D.fit(ctx, qz.t > 0.001 ? [O[mz].n + " : " + pct(qz.p[mz]), O[mz].n + " " + pct(qz.p[mz])] : "vide", xl + 44, yy + 23, wl - 46, {s: 14.5, w: 800, c: qz.t > 0.001 ? O[mz].c : D.MUT, a: "left"});
        if (qz.t > 0.001){ var xb = xl + 44, wb = wl - 48; ctx.save(); D.rr(ctx, xb, yy + 33, wb, 6, 3); ctx.clip(); qz.p.forEach(function(v, j){ ctx.fillStyle = O[j].c; ctx.fillRect(xb, yy + 33, wb * v + 0.5, 6); xb += wb * v; }); ctx.restore(); } }
      /* le grand tube */
      D.raw(ctx, function(){ if (st.ph === "trans"){ var b = D.ease(D.u(st.tr, 0.35, 1)); if (b > 0) tube(ctx, e, tx + (1 - b) * (mob ? 4 : 10), yb, R, yt, {s: 0, T: st.T, nv: b, al: D.u(b, 0, 0.3)}); }
        else tube(ctx, e, tx, yb, R, yt, {s: cul ? 1 : run ? Math.pow(st.u, 2.5) : 0, T: st.T}); });
      if (!mob){ var xm = tx - R * 1.07 - 18, y1 = yt + R * 0.42, y2 = yb; D.line(ctx, [[xm - 5, y1], [xm + 5, y1]], D.MUT, 1.4); D.line(ctx, [[xm - 5, y2], [xm + 5, y2]], D.MUT, 1.4); D.line(ctx, [[xm, y1], [xm, y2]], D.MUT, 1.4); D.T(ctx, "6 cm", xm, (y1 + y2) / 2, {s: 13, w: 700, c: D.MUT, halo: true, hw: 7}); }
      if (cul || st.ph === "pret" && (!on || t < 1.6)){ var tl = cul ? "surnageant" : st.hist.length ? "surnageant" : "broyat"; D.tag(ctx, tl, tx, yt + R * 0.42 + 26, {s: 13, c: D.INK}); }
      if (cul && tot) D.tag(ctx, "culot", tx, yb - Math.min(e.h, 2.6) * R - 16, {s: 13, c: O[m].c});
      if (!on && cul) D.tag(ctx, "garder ▸", tx, yt + R * 0.42 + 53, {s: 13, bg: dk ? "#1d8f6d" : D.GREEN});
      /* ---- axe des temps de chute ---- */
      var YA = Y0 + HS + 8, HA = H - 10 - YA, L0 = 26, R0 = W - 26, ya = YA + 89, lg = st.lg != null ? st.lg : Math.log10(ga); D.card(ctx, 10, YA, W - 20, HA); function X(s){ return L0 + D.clamp(Math.log10(s) / 6, 0, 1) * (R0 - L0); } G.ax = {L: L0, R: R0, y: ya, T: YA + 24, B: YA + HA};
      D.fit(ctx, ["temps pour sédimenter de 6 cm, à " + D.fx(arr(Math.pow(10, lg)), 0) + " g (échelle logarithmique)", "temps pour sédimenter de 6 cm, à " + D.fx(arr(Math.pow(10, lg)), 0) + " g (éch. log)", "temps pour 6 cm, à " + D.fx(arr(Math.pow(10, lg)), 0) + " g"], 22, YA + 16, W - 44, {s: 13.5, w: 800, a: "left"});
      var Z = [[1, 60, "secondes"], [60, 3600, "minutes"], [3600, 86400, "heures"], [86400, 1e6, "jours"]], xh = X((run || cul ? e.T : tm.value) * 60), xs = run ? X(Math.max(1, sec)) : cul ? xh : L0; D.raw(ctx, function(){ Z.forEach(function(z, j){ ctx.fillStyle = dk ? (j % 2 ? "rgba(140,170,220,.13)" : "rgba(140,170,220,.06)") : (j % 2 ? "rgba(26,60,110,.085)" : "rgba(26,60,110,.035)"); ctx.fillRect(X(z[0]), ya - 60, X(z[1]) - X(z[0]), HA - 89 + 60 - 4); }); });
      Z.forEach(function(z){ D.T(ctx, z[2], (X(z[0]) + X(z[1])) / 2, YA + HA - 13, {s: 12.5, w: 700, c: D.MUT}); });
      D.line(ctx, [[L0, ya], [R0, ya]], dk ? "#5f7397" : "#a9b6c8", 3); if (st.ax > 0){ if (xs > L0 + 1) D.line(ctx, [[L0, ya], [xs, ya]], D.GREEN, 5);
        ctx.save(); ctx.globalAlpha = st.ax; O.forEach(function(o, j){ var s = 0.06 / (vit(j, 1) * Math.pow(10, lg)), xx = X(s), up = j === 1 || j === 3, dy = up ? -1 : 1, fa = s <= (run || cul ? e.T : tm.value) * 60, re = [11, 10, 8.5, 7.5, 5.5][j]; D.line(ctx, [[xx, ya], [xx, ya + dy * 12]], o.c, 2); D.raw(ctx, function(){ org(ctx, j, xx, ya + dy * 19, re, 0); }); var w1 = Math.max(D.tw(ctx, o.n, 13, 800), D.tw(ctx, duree(s), 13, 700)) / 2, x2 = D.clamp(xx, 17 + w1, W - 17 - w1); D.T(ctx, o.n, x2, ya + dy * (up ? 52 : 38), {s: 13, w: 800, c: o.c}); D.T(ctx, duree(s), x2, ya + dy * (up ? 37 : 53), {s: 13, w: 700, c: fa ? D.GREEN : D.INK}); });
        D.line(ctx, [[xh, ya - 28], [xh, ya + 28]], D.INK, 1.8, [4, 3]); var tg = D.nz(run || cul ? e.T : Math.round(tm.value * 2) / 2, 1) + " min", wt = D.tagW(ctx, tg, 13.5) / 2; if (!on && !st.pris && !run) D.appel(ctx, xh, ya, 15, D.ORANGE, st.T); D.tag(ctx, tg, xh, ya, {s: 13.5, bg: dk ? "#2f6fb8" : "#13233a"}); G.xh = xh; ctx.restore(); }
      V.end();
      /* ---- cases et note ---- */
      ro.set(0, cul ? (tot ? q.p.map(function(v, j){ return [v, O[j].n]; }).filter(function(z){ return z[0] >= 0.01; }).map(function(z){ return z[1] + " " + pct(z[0]); }).join(" · ") : "vide") : run ? "centrifugation…" : "pas encore de culot"); ro.set(1, cul && tot ? pct(q.p[1]) : "—"); ro.set(2, cul ? pct(e.pel[1]) : "—"); ro.set(3, String(n));
      nt((cul && e.pel[1] >= 0.8 && q.p[1] >= 0.75 ? "Bon compromis : " + pct(e.pel[1]) + " des mitochondries de départ, pures à " + pct(q.p[1]) + ". " : cul && st.hist.length === 0 && e.pel[0] > 0.999 && !on ? "Garde le surnageant, puis cherche la durée qui fait tomber les mitochondries sans trop de lysosomes. " : "") + "Valeurs d'exemple : autant de chaque organite au départ ; rayon et masse volumique : noyau 3 µm, 1,30 g/mL ; mitochondrie 0,4 µm, 1,19 ; lysosome 0,25 µm, 1,12 ; microsome 50 nm, 1,15 ; ribosome 12,5 nm, 1,60. Chaque centrifugation repart d'un tube bien mélangé. Tailles non respectées sur le dessin.", cul && e.pel[1] >= 0.8 && q.p[1] >= 0.75 ? "ok" : ""); }
    function arr(v){ var p = Math.pow(10, Math.floor(Math.log10(v) + 1e-9) - 1); return Math.round(v / p) * p; }
    /* ---- gestes ---- */
    c.pointer(function(type, z){ var p = V.pt(z), a = G.ax, ia = a && p.y > a.T && p.y < a.B && p.x > a.L - 12 && p.x < a.R + 12, im = D.inBox(G.ma, p, 0), it = D.inBox(G.tu, p, 0) && st.ph === "culot"; if (type === "move"){ c.cv.style.cursor = ia ? "ew-resize" : im || it ? "pointer" : "default"; return; }
      if (type === "down"){ if (ia){ stop(); st.drag = 1; st.pris = 1; } else if (im){ stop(); lancer(); } else if (it){ stop(); garder(); } }
      if (type !== "up" && st.drag && a && st.ph !== "run"){ var mn = Math.pow(10, (p.x - a.L) / (a.R - a.L) * 6) / 60; tm.set(D.clamp(Math.round(mn * 2) / 2, 0.5, 60)); if (st.ph === "culot") st.ph = "pret"; regle(); } if (type === "up") st.drag = 0; k.redraw(); });
    start(); k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else { if (st.ph === "run"){ st.u += dt / 2.8; if (st.u >= 1){ st.u = 1; st.ph = "culot"; } } else if (st.ph === "trans"){ st.tr += dt / 1.2; if (st.tr >= 1){ st.ph = "pret"; st.old = null; } } else if (st.ph === "pret") st.u = 0; }
      var cs = st.ph === "run" && (demo.on ? st.u < 0.93 : st.u < 0.93) ? 1 : 0; st.sp += (cs - st.sp) * Math.min(1, dt * 3.2); st.ang = (st.ang + dt * st.sp * (9 + 3 * Math.log10(st.cur.g))) % TAU; render(); }).play();
  }
});
})();
/* </v8 ub-c02-centrifugation> */

/* <v8 ub-c02-voie-secretion> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : un coin de cellule en grand ; la protéine suivie passe d'un organite au suivant, ligne de parcours glissable ; perturbations visibles. Utilise D.CEL (défini avec ub-c02-centrifugation, même fichier) */
SFA.sim({
  id: "ub-c02-voie-secretion", ch: "c02", tag: "Endomembranes · niche",
  titre: "Voie de sécrétion : où va ma protéine ? (et si ça casse)",
  resume: "Suis une protéine du ribosome à sa destination, dans une cellule en grand, et teste une mutation ou un inhibiteur.",
  but: "Choisis la protéine et une perturbation, puis glisse le point orange sur la ligne de parcours, ou clique un organite. Le trajet s'arrête là où la protéine reste bloquée.",
  aRetenir: "Les protéines sécrétées, membranaires et lysosomales sont synthétisées sur le RE rugueux (peptide signal), puis Golgi (maturation, adressage), puis vésicules. Les protéines cytosoliques, mitochondriales et nucléaires sont synthétisées par des ribosomes libres ; les deux dernières sont importées après traduction grâce à un signal (présequence, signal de localisation nucléaire).",
  piege: "Une mutation du peptide signal d'une protéine sécrétée la laisse dans le cytosol (dégradée), pas dans le RE. L'absence de mannose-6-phosphate ne bloque pas l'enzyme lysosomale : elle est sécrétée par défaut.",
  build: function(k, S){
    var g = D.CEL, H = 612, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TAU = 6.28319, G = {}, TF = 28.5, Y0 = 90, HS = 420;
    var CO = {rib: "#13233a", cyt: "#13233a", rer: "#147083", gol: "#6236c4", ves: "#a85a00", ext: "#0f7a5c", mem: "#a04e24", end: "#2f78b5", lys: "#a02560", mit: "#a85a00", nuc: "#3c56a8", deg: "#c8372d"};
    var LAB = {rib: "Ribosome libre", cyt: "Cytosol", rer: "RE rugueux", gol: "Golgi", ves: "Vésicule de sécrétion", ext: "Extérieur", end: "Endosome tardif", lys: "Lysosome", mit: "Mitochondrie", nuc: "Noyau", deg: "Protéasome"}, CT = {rib: "ribosome", cyt: "cytosol", rer: "RE", gol: "Golgi", ves: "vésicule", ext: "dehors", end: "endosome", lys: "lysosome", mit: "mitochondrie", nuc: "noyau", deg: "protéasome"};
    var prot = k.select("Protéine", [["sec", "Hormone sécrétée (ex. insuline)"], ["mem", "Protéine de la membrane plasmique"], ["lyso", "Enzyme lysosomale"], ["cyt", "Enzyme cytosolique"], ["mit", "Protéine mitochondriale"], ["nuc", "Protéine nucléaire"]], "sec", function(){ stop(); depart(); });
    var per = k.select("Perturbation", [["none", "Aucune"], ["bfa", "Inhibiteur du transport RE → Golgi (brefeldine A)"], ["sig", "Mutation du signal d'adressage"], ["m6p", "Absence de l'étiquette mannose-6-phosphate"]], "none", function(){ stop(); depart(); });
    var sl = k.slider("Étape", 0, 4, 1, 0, "", function(v){ stop(); st.tg = Math.min(v, rt().p.length - 1); st.info = null; });
    k.button("▶ Suivre la protéine", function(){ stop(); st.info = null; st.an = 0; st.tg = rt().p.length - 1; sl.set(st.tg); }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Compartiment actuel", "Destination finale"]), nt = D.note(k);
    var st = {T: 0, an: 0, tg: 0, al: 1, drag: 0, pris: 0, info: null};
    var NOM = {sec: ["L'insuline", "l'insuline"], mem: ["La protéine membranaire", "la protéine"], lyso: ["L'enzyme lysosomale", "l'enzyme"], cyt: ["L'enzyme cytosolique", "l'enzyme"], mit: ["La protéine mitochondriale", "la protéine"], nuc: ["La protéine nucléaire", "la protéine"]};
    var SIG = {sec: "peptide signal", mem: "peptide signal", lyso: "peptide signal", cyt: "aucun signal", mit: "présequence", nuc: "signal nucléaire"};
    /* ---- trajet selon la protéine et la perturbation ---- */
    function rt(p, q){ p = p || prot.value; q = q || per.value; var R = {p: {sec: ["rib", "rer", "gol", "ves", "ext"], mem: ["rib", "rer", "gol", "ves", "ext"], lyso: ["rib", "rer", "gol", "end", "lys"], cyt: ["rib", "cyt"], mit: ["rib", "mit"], nuc: ["rib", "nuc"]}[p], sans: 0},
        F = {sec: ["Sécrétée hors de la cellule", ["exocytose : la vésicule fusionne avec la membrane", "la vésicule fusionne avec la membrane"], "sécrétée dans le milieu extracellulaire"], mem: ["Insérée dans la membrane", ["même route qu'une protéine sécrétée, mais elle reste ancrée", "même route, mais elle reste ancrée"], "insérée dans la membrane plasmique"], lyso: ["Livrée au lysosome", ["l'étiquette mannose-6-phosphate l'a conduite ici", "grâce au mannose-6-phosphate"], "dans la lumière du lysosome"], cyt: ["Elle reste dans le cytosol", ["pas de signal d'adressage : elle travaille sur place", "pas de signal : elle reste sur place"], "reste dans le cytosol"], mit: ["Importée dans la mitochondrie", ["après sa traduction, grâce à sa présequence", "après traduction, par sa présequence"], "importée dans la mitochondrie"], nuc: ["Importée dans le noyau", ["par un pore nucléaire, grâce à son signal", "par un pore nucléaire"], "importée dans le noyau"]}[p];
      if (q === "bfa" && (p === "sec" || p === "mem" || p === "lyso")) return {p: ["rib", "rer"], k: "bfa", f: ["Bloquée dans le RE", ["le Golgi se désorganise : plus aucun transport vers l'avant", "le Golgi se désorganise"], "bloquée dans le RE (transport vers le Golgi arrêté)"], n: "Brefeldine A : le Golgi se désorganise et le transport du RE vers le Golgi cesse. Les protéines s'accumulent dans le RE, plus rien n'est sécrété."};
      if (q === "sig" && p === "nuc") return {p: ["rib", "cyt"], k: "sig", f: ["Elle reste dans le cytosol", ["sans signal, les pores du noyau ne l'importent pas", "sans signal, pas d'import"], "reste dans le cytosol (signal absent)"], n: "Sans signal de localisation nucléaire, la protéine n'est pas importée : elle reste dans le cytosol."};
      if (q === "sig" && p !== "cyt") return {p: ["rib", "cyt", "deg"], k: "sig", f: ["Dégradée par le protéasome", ["sans signal, elle reste dans le cytosol, puis elle est découpée", "sans signal : cytosol, puis découpée"], "restée dans le cytosol, puis dégradée"], n: "Sans signal d'adressage, la protéine n'atteint pas son compartiment : elle reste dans le cytosol, où elle est ubiquitinée puis dégradée par le protéasome."};
      if (q === "m6p" && p === "lyso") return {p: ["rib", "rer", "gol", "ves", "ext"], k: "m6p", f: ["Sécrétée par défaut", ["sans mannose-6-phosphate, le lysosome manque d'enzyme", "le lysosome manque d'enzyme"], "sécrétée hors de la cellule : le lysosome en manque"], n: "Sans l'étiquette mannose-6-phosphate (M6P), les enzymes lysosomales sont sécrétées ; les lysosomes se chargent de substrats non digérés (maladie à inclusions)."};
      R.f = F; if (q !== "none"){ R.sans = 1; R.n = "Cette perturbation ne change rien pour cette protéine : trajet inchangé."; } return R; }
    var TXT = {rib: "Traduction par un ribosome libre. Si un peptide signal du RE apparaît, le ribosome est amené sur le RE (import cotraductionnel).", cyt: "Traduction terminée : la protéine se replie dans le cytosol.", rer: "Translocation dans le RE rugueux : repliement, glycosylation initiale.", gol: "Maturation dans le Golgi ; triage ; ajout du mannose-6-phosphate pour les enzymes lysosomales.", ves: "Une vésicule bourgeonne de la face trans du Golgi et gagne la membrane.", ext: "Fusion de la vésicule avec la membrane : exocytose, ou insertion dans la membrane.", end: "La vésicule fusionne avec l'endosome tardif, plus acide.", lys: "Lysosome : hydrolases actives à pH ≈ 5.", mit: "Import post-traductionnel par les translocases des deux membranes mitochondriales.", nuc: "Entrée par les pores nucléaires (signal de localisation nucléaire).", deg: "Protéine mal adressée : ubiquitinée, puis dégradée par le protéasome."};
    function depart(){ st.an = 0; st.tg = 0; sl.set(0); st.info = null; st.al = 1; sl.el.max = rt().p.length - 1; sl.set(0); }
    function stop(){ if (!demo.on) return; demo.stop(); st.al = 1; sl.el.max = rt().p.length - 1; st.tg = Math.round(st.an); sl.set(st.tg); }
    function start(){ drive(0); }
    /* ---- démo ---- */
    function cle(t, L){ if (t <= L[0][0]) return L[0][1]; for (var i = 1; i < L.length; i++) if (t < L[i][0]) return D.lerp(L[i - 1][1], L[i][1], (t - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); return L[L.length - 1][1]; }
    function drive(t){ var a = t < 12.2 ? 0 : t < 19 ? 1 : 2, p = ["sec", "sec", "lyso"][a], q = ["none", "sig", "m6p"][a]; if (prot.value !== p) prot.set(p); if (per.value !== q) per.set(q);
      st.an = a === 0 ? cle(t, [[1.3, 0], [3.7, 1], [4.1, 1], [5.9, 2], [6.3, 2], [7.9, 3], [8.3, 3], [9.9, 4]]) : a === 1 ? cle(t, [[13.4, 0], [14.9, 1], [15.2, 1], [17, 2]]) : cle(t, [[20.4, 1.6], [20.9, 2], [21.3, 2], [22.9, 3], [23.1, 3], [24.6, 4]]);
      st.al = Math.min(a < 2 ? D.u([12.2, 19][a] - t, 0, 0.3) : D.u(28.5 - t, 0, 0.3), a ? D.u(t, [0, 12.2, 19][a], [0, 12.5, 19.3][a]) : 1); var n = rt().p.length - 1; if (+sl.el.max !== n) sl.el.max = n; sl.set(Math.round(st.an)); st.tg = st.an; }
    function titre(t){ return D.titre(t, [[0, ["Comment l'insuline sort-elle ?", "Comment sort l'insuline ?"], ["une cellule du pancréas la fabrique et l'exporte", "une cellule du pancréas l'exporte"]],
      [1.5, "1. Elle entre dans le RE", ["son peptide signal amène le ribosome sur le RE rugueux", "son peptide signal l'y amène"], "rer"],
      [4, ["2. Le Golgi la modifie, la trie", "2. Le Golgi la trie"], ["elle y arrive dans une vésicule", "elle y arrive dans une vésicule"], "gol"],
      [6.2, "3. Une vésicule l'emporte", ["elle bourgeonne du Golgi, vers la membrane", "du Golgi vers la membrane"], "ves"],
      [8.3, ["4. Exocytose : elle est dehors", "4. Exocytose : dehors !"], ["4 étapes, toujours dans cet ordre", "4 étapes, toujours dans cet ordre"], "ext"],
      [12.2, "Et sans peptide signal ?", ["une mutation l'a effacé : rien ne guide plus le ribosome", "une mutation l'a effacé"]],
      [14.9, ["Jamais exportée : dégradée", "Jamais exportée : dégradée"], ["elle reste dans le cytosol, le protéasome la découpe", "dans le cytosol, puis découpée"], "deg"],
      [19, ["Enzyme du lysosome, sans M6P ?", "Enzyme lysosomale sans M6P ?"], ["l'étiquette mannose-6-phosphate manque à la sortie du Golgi", "l'étiquette du Golgi manque"]],
      [23.1, ["Elle sort : sécrétée par défaut", "Sécrétée par défaut"], ["le lysosome manque alors d'enzyme", "le lysosome manque alors d'enzyme"], "ext"]]); }
    /* ---- plan de la scène, en px logiques ---- */
    function plan(W){ if (G.W === W) return G.L; var mob = W < 430, sw = W - 20, ew = mob ? 60 : Math.round(sw * 0.17), L = {mob: mob, x0: 10, cw: sw - ew, ew: ew, xm: 10 + sw - ew, q: mob ? 15.6 : 19.6}; L.r = 3.1 * L.q; L.nx = 10 + L.r + (mob ? 13 : 22); L.ny = Y0 + L.r + 18; function P(a, b){ return [10 + a * L.cw, Y0 + b * HS]; }
      L.N = {rib: P(0.80, 0.135), cyt: P(mob ? 0.665 : 0.645, 0.315), deg: P(mob ? 0.84 : 0.8, 0.30), gol: P(mob ? 0.68 : 0.66, 0.545), ves: [L.xm - (mob ? 24 : 34), Y0 + 0.72 * HS], end: P(0.54, 0.79), lys: P(0.24, 0.85), mit: P(mob ? 0.21 : 0.2, 0.615), nuc: [L.nx, L.ny], ext: [L.xm + ew * 0.52, Y0 + 0.72 * HS]};
      L.ro = 4.05 + 2 * 0.94; L.P = g.rerP(0, 0, 4.05, 0.94, 3, 0.06, 1.92); L.R = g.rang(L.P, 0.31, 0.34); function re(a, d){ var R = (L.ro + (d || 0)) * L.q; return [L.nx + R * Math.cos(a), L.ny + R * Math.sin(a)]; } L.re = re; L.N.rer = re(0.78); L.dk = re(0.3, 0.56); L.gs = mob ? 82 : 104; L.ga = 0.3; var u = [Math.cos(L.ga), Math.sin(L.ga)], e = L.gs * 0.115; L.cis = [L.N.gol[0] - u[0] * 2 * e, L.N.gol[1] - u[1] * 2 * e]; L.tra = [L.N.gol[0] + u[0] * 2 * e, L.N.gol[1] + u[1] * 2 * e]; L.rv = mob ? 18 : 23; L.rp = mob ? 7.6 : 9.6; G.W = W; G.L = L; return L; }
    function mixp(a, b, u){ return [D.lerp(a[0], b[0], u), D.lerp(a[1], b[1], u)]; }
    function par(a, w, b, u){ var cx = 2 * w[0] - (a[0] + b[0]) / 2, cy = 2 * w[1] - (a[1] + b[1]) / 2, v = 1 - u; return [v * v * a[0] + 2 * u * v * cx + u * u * b[0], v * v * a[1] + 2 * u * v * cy + u * u * b[1]]; }
    /* position de la protéine suivie : an entre deux étapes du trajet */
    function lieu(L, R, an){ var n = R.p.length - 1, i = Math.min(n, Math.floor(an + 1e-6)), s = an - i, A = R.p[i], B = R.p[Math.min(n, i + 1)], N = L.N, o = {env: 0, rib: null, ch: 0, om: 0, frag: 0, al: 1, pl: 1}, q, e; if (i === n) s = 0; if (s < 1e-6 && i > 0){ A = R.p[i - 1]; B = R.p[i]; s = 1; } var a = D.ease(s);
      if (A === "rib" && s === 0){ o.rib = N.rib; o.ch = 0.45; o.p = null; return o; }
      if (A === "rib"){ if (B === "rer"){ if (s < 0.45){ o.rib = mixp(N.rib, L.dk, D.ease(s / 0.45)); o.ch = D.lerp(0.45, 0.55, s / 0.45); o.p = null; } else { e = (s - 0.45) / 0.55; o.rib = L.dk; o.ra = 1 - D.u(e, 0.55, 0.9); o.ch = 0.55; o.tr = D.u(e, 0, 0.45); o.pl = D.ease(D.u(e, 0.2, 0.5)); o.p = L.re(D.lerp(0.3, 0.78, D.ease(D.u(e, 0.35, 1)))); } return o; }
        e = D.ease(D.u(s, 0.3, 1)); o.rib = N.rib; o.ra = 1 - D.u(s, 0.55, 0.9); o.ch = D.lerp(0.45, 1, D.u(s, 0, 0.28)); o.pl = D.ease(D.u(s, 0.24, 0.4)); o.fin = o.pl; var dep = [N.rib[0], N.rib[1] + 22]; o.p = B === "mit" ? par(dep, [L.x0 + 0.56 * L.cw, Y0 + 0.46 * HS], N.mit, e) : B === "nuc" ? mixp(dep, [N.nuc[0] + L.r * 0.34, N.nuc[1] + L.r * 0.1], e) : mixp(dep, N.cyt, e); return o; }
      if (B === "gol"){ e = D.ease(D.u(s, 0, 0.78)); o.p = s < 0.78 ? mixp(N.rer, [L.cis[0] - 10, L.cis[1] - 4], e) : mixp([L.cis[0] - 10, L.cis[1] - 4], N.gol, D.ease((s - 0.78) / 0.22)); o.env = Math.min(D.u(s, 0.02, 0.16), 1 - D.u(s, 0.7, 0.82)); o.er = L.rv * 0.72; return o; }
      if (A === "gol"){ q = B === "end" ? [N.end[0], N.end[1]] : N.ves; o.p = s < 0.3 ? mixp(N.gol, L.tra, D.ease(s / 0.3)) : mixp(L.tra, q, D.ease((s - 0.3) / 0.7)); o.env = D.u(s, 0.26, 0.42); o.er = L.rv * D.lerp(0.7, 1, D.u(s, 0.3, 0.7)); if (B === "end") o.env *= 1 - D.u(s, 0.86, 1); o.jaune = 1; return o; }
      if (A === "ves"){ var bx = L.xm - L.rv; if (s < 0.3){ o.p = mixp(N.ves, [bx, N.ves[1]], D.ease(s / 0.3)); o.env = 1; o.er = L.rv; o.jaune = 1; return o; } e = (s - 0.3) / 0.7; o.om = Math.max(0.5, 2 * L.rv * (1 - D.ease(D.u(e, 0.1, 0.9)))); if (e >= 0.9) o.om = 0; o.p = prot.value === "mem" ? mixp([bx, N.ves[1]], [L.xm, N.ves[1]], D.ease(D.u(e, 0.2, 0.9))) : mixp([bx, N.ves[1]], N.ext, D.ease(D.u(e, 0.15, 1))); return o; }
      if (A === "end"){ o.p = mixp(N.end, N.lys, a); o.env = Math.min(D.u(s, 0.05, 0.25), 1 - D.u(s, 0.75, 0.95)); o.er = L.rv * 0.85; o.bleu = 1; return o; }
      if (B === "deg"){ o.p = mixp(N.cyt, N.deg, D.ease(D.u(s, 0, 0.6))); o.al = 1 - D.u(s, 0.58, 0.76); o.frag = D.u(s, 0.66, 1); return o; }
      o.p = mixp(N[A], N[B], a); return o; }
    function prt(ctx, x, y, r, al, dk){ var p = dk ? ["#ffd9b8", "#ff9a5c", "#d9581f"] : ["#ffd2ae", "#e8622c", "#a83408"], bo = dk ? "#5a1f06" : "#8c2b06"; if (al <= 0.01) return; ctx.save(); ctx.globalAlpha *= al; D.disc(ctx, x, y, r * 3.1, D.rad(ctx, x, y, r * 0.5, r * 3.1, [[0, "rgba(255,150,40,.6)"], [1, "rgba(255,150,40,0)"]])); [[0, 0, 1], [0.72, 0.4, 0.74], [-0.58, 0.62, 0.72]].forEach(function(z){ g.boule(ctx, x + z[0] * r, y + z[1] * r, r * z[2], p, bo, 0.9); }); ctx.restore(); }
    function bulle(ctx, x, y, r, al, kd, dk){ if (al <= 0.01) return; var C = kd === 1 ? (dk ? [["#8a6a3a", "#5d4420", "#3d2b10"], "#ffc877"] : [["#fffaf0", "#fbe6bd", "#eec981"], "#a86b12"]) : kd === 2 ? (dk ? [["#35628f", "#24466a", "#172f4b"], "#8cc6f4"] : [["#f4fafe", "#cfe5f6", "#9cc6e6"], "#2f78b5"]) : [g.p.ves, g.p.ves[2]]; ctx.save(); ctx.globalAlpha *= al; g.boule(ctx, x, y, r, C[0], C[1], 1.6); ctx.restore(); }
    /* ribosome et chaîne naissante ; ang = direction de sortie de la chaîne */
    function ribo(ctx, x, y, R, ch, ang, al, mut, tr, dk){ if (al <= 0.01) return; var n = Math.round(ch * 15), i, C = dk ? ["#f4f7fd", "#c3cfe6", "#8d9dbd"] : ["#7f8fae", "#46567a", "#28344f"], E = dk ? "#e8eefc" : "#1d2740", p = dk ? ["#ffd9b8", "#ff9a5c", "#d9581f"] : ["#ffd2ae", "#e8622c", "#a83408"], s = dk ? ["#d8ffe9", "#5fd3a0", "#1f8f63"] : ["#c9f3de", "#1d9a6c", "#0a5a3d"], gr = dk ? ["#8d9bb3", "#5c6a84", "#3b475e"] : ["#eef1f5", "#aab4c3", "#7f8a9b"], ca = Math.cos(ang), sa = Math.sin(ang), B = []; ctx.save(); ctx.globalAlpha *= al;
      for (i = 0; i < n; i++){ var d = R * 0.9 + (n - i) * 4.6, w = 7 * Math.sin(i * 0.95 + st.T * 1.5) * Math.min(1, (n - i) / 4); B.push([x + ca * d - sa * w, y + sa * d + ca * w, i < 4]); } if (B.length > 1 && !(tr >= 1)){ ctx.save(); ctx.globalAlpha *= 1 - (tr || 0); g.pts(ctx, B.concat([[x, y]])); ctx.strokeStyle = dk ? "#ffb98a" : "#b8481a"; ctx.lineWidth = 1.8; ctx.stroke(); B.forEach(function(b){ g.boule(ctx, b[0], b[1], b[2] ? 3.9 : 3.3, b[2] ? (mut ? gr : s) : p); }); ctx.restore(); }
      g.boule(ctx, x - ca * R * 0.75, y - sa * R * 0.75, R * 0.74, C, E, 1); g.boule(ctx, x, y, R, C, E, 1); ctx.restore(); }
    function proteasome(ctx, x, y, h, dk){ var w = h * 0.62, i, C = dk ? ["#6f89b8", "#9fb6e0", "#4a628f"] : ["#8aa0c2", "#e3ebf6", "#6f86ab"]; [-2, -1, 0, 1, 2].forEach(function(j){ var ou = Math.abs(j) === 2, ww = ou ? w * 0.72 : w, hh = h * 0.2; D.rr(ctx, x - ww / 2, y + j * h * 0.19 - hh / 2, ww, hh, hh * 0.45); ctx.fillStyle = D.lin(ctx, x - ww / 2, 0, x + ww / 2, 0, ou ? (dk ? [[0, "#a2554c"], [0.4, "#e08a80"], [1, "#7c3a33"]] : [[0, "#d98b82"], [0.4, "#fbdcd8"], [1, "#b9564b"]]) : [[0, C[0]], [0.38, C[1]], [1, C[2]]]); ctx.fill(); ctx.strokeStyle = ou ? (dk ? "#ffb3ab" : "#9c3a30") : (dk ? "#c9d8f4" : "#4c6288"); ctx.lineWidth = 1; ctx.stroke(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), on = demo.on, t = demo.t, L = plan(W), R = rt(), N = L.N, n = R.p.length - 1, an = D.clamp(st.an, 0, n), cur = R.p[Math.round(an)], fini = an > n - 0.03, O = lieu(L, R, an), bfa = R.k === "bfa", mut = per.value === "sig" && prot.value !== "cyt", T = st.T, i, mob = L.mob;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, [[D.pick(ctx, h[1], mob ? 23 : 27, 800, W - 50), h[3] ? CO[h[3]] : D.INK]], h[2]); }
      else if (st.info) D.head(ctx, W, [[LAB[st.info] + " : pas sur son trajet", CO[st.info]]], [NOM[prot.value][0] + " n'y passe pas", "elle n'y passe pas"]);
      else if (fini) D.head(ctx, W, [[R.f[0], CO[R.p[n]]]], R.f[1]);
      else D.head(ctx, W, [[(Math.round(an) ? Math.round(an) + ". " : "") + LAB[cur], CO[cur]]], {rib: [NOM[prot.value][0] + " : la traduction commence", "la traduction commence"], cyt: ["elle se replie dans le cytosol"], rer: ["elle y entre, s'y replie et reçoit des sucres", "elle y entre et s'y replie"], gol: ["elle y est modifiée puis triée"], ves: ["elle attend près de la membrane"], end: ["compartiment de tri, déjà acide"], mit: ["elle y entre après sa traduction"], nuc: ["elle y entre par un pore"], deg: ["elle y est découpée en morceaux"], lys: ["l'endosome l'y apporte"], ext: ["la vésicule fusionne avec la membrane"]}[cur]);
      /* ---- la cellule ---- */
      D.card(ctx, 10, Y0, W - 20, HS); G.hit = []; var q = L.q, sur = {}; R.p.forEach(function(z, j){ sur[z] = j; }); function al(z){ return sur[z] != null ? 1 : 0.62; }
      ctx.save(); D.rr(ctx, 11, Y0 + 1, W - 22, HS - 2, 12); ctx.clip(); D.raw(ctx, function(){ g.rot = 0; var p = g.set(ctx, 1); ctx.fillStyle = D.lin(ctx, L.xm, 0, W - 10, 0, dk ? [[0, "#1f4468"], [1, "#1a3049"]] : [[0, "#cfe7f6"], [1, "#eef7fc"]]); ctx.fillRect(10, Y0, W, HS);
        /* contour : bord droit de la cellule, avec la poche d'exocytose */
        var C = [[-20, Y0 - 30], [L.xm - 16, Y0 - 30]], ye = N.ves[1], y; function bx(y){ return L.xm - 5 * Math.pow((y - ye) / (HS * 0.5), 2) * 2.2 + 1.2 * Math.sin(y / 40 + T * 0.8) * Math.min(1, Math.abs(y - ye) / 90); } var pO = O.om, rv = L.rv, gap = pO > rv ? Math.sqrt(Math.max(0, rv * rv - (pO - rv) * (pO - rv))) : pO > 0 ? rv : 0;
        for (y = Y0 - 20; y < ye - Math.max(rv, 20); y += 8) C.push([bx(y), y]); if (pO > 0.3){ var hh = Math.max(gap, 3), r = (hh * hh + pO * pO) / (2 * pO), cx = L.xm - pO + r, a0 = Math.atan2(-hh, pO - r), b0 = -TAU - a0; for (i = 0; i <= 22; i++){ var z = D.lerp(a0, b0, i / 22); C.push([cx + r * Math.cos(z), ye + r * Math.sin(z)]); } } for (y = ye + Math.max(rv, 20); y < Y0 + HS + 30; y += 8) C.push([bx(y), y]); C.push([-20, Y0 + HS + 30]);
        ctx.save(); if (!dk){ ctx.shadowColor = p.omb; ctx.shadowBlur = 12; ctx.shadowOffsetX = 3; } g.pts(ctx, C, 1); ctx.fillStyle = D.rad(ctx, 10 + L.cw * 0.45, Y0 + HS * 0.4, 30, HS * 0.75, [[0, p.cyt[0]], [0.55, p.cyt[1]], [1, p.cyt[2]]]); ctx.fill(); ctx.restore(); g.pts(ctx, C, 1); ctx.strokeStyle = p.memb; ctx.lineWidth = 6.5; ctx.lineJoin = "round"; ctx.stroke(); ctx.strokeStyle = dk ? "#8a5a3c" : "#f3d9c4"; ctx.lineWidth = 2.6; ctx.stroke();
        /* halo de l'étape en cours */
        if (cur !== "rib" && cur !== "cyt" && cur !== "ext"){ var hz = cur === "rer" ? [N.rer[0] - 14, N.rer[1] - 14, 62] : cur === "nuc" ? [N.nuc[0], N.nuc[1], L.r * 1.5] : [N[cur][0], N[cur][1], {gol: L.gs * 0.8, mit: 60, lys: 46, end: 40, deg: 42, ves: 36}[cur]]; D.disc(ctx, hz[0], hz[1], hz[2], D.rad(ctx, hz[0], hz[1], hz[2] * 0.3, hz[2], dk ? [[0, "rgba(255,190,90,.34)"], [1, "rgba(255,190,90,0)"]] : [[0, "rgba(255,170,50,.42)"], [1, "rgba(255,170,50,0)"]])); }
        /* noyau et RE */
        ctx.save(); ctx.translate(L.nx, L.ny); ctx.scale(q, q); g.set(ctx, q); ctx.save(); ctx.globalAlpha *= al("nuc") * 0.5 + 0.5; g.noyau(ctx, 0, 0, 3.1, {T: T, np: 18}); ctx.restore(); ctx.save(); ctx.globalAlpha *= sur.rer != null ? 1 : 0.7; g.tube(ctx, L.P, 0.52, g.p.rer[0], g.p.rer[1]); g.ribs(ctx, L.R, 0.1); ctx.restore(); ctx.restore(); g.set(ctx, 1);
        /* mitochondrie, protéasome, endosome, lysosome */
        ctx.save(); ctx.globalAlpha *= al("mit"); g.mito(ctx, N.mit[0], N.mit[1] + 1.5 * Math.sin(T * 0.8), mob ? 72 : 92, mob ? 30 : 37, -0.2 + 0.03 * Math.sin(T * 0.7)); ctx.restore(); ctx.save(); ctx.globalAlpha *= al("deg"); proteasome(ctx, N.deg[0], N.deg[1], mob ? 40 : 46, dk); ctx.restore();
        ctx.save(); ctx.globalAlpha *= al("end"); bulle(ctx, N.end[0], N.end[1] + Math.sin(T), mob ? 18 : 22, 1, 2, dk); ctx.restore(); ctx.save(); ctx.globalAlpha *= al("lys"); g.lyso(ctx, N.lys[0], N.lys[1] + Math.cos(T * 0.9), mob ? 24 : 29); ctx.restore();
        /* Golgi, en place ou désorganisé */
        if (!bfa) g.golgi(ctx, N.gol[0], N.gol[1], L.gs, L.ga); else { ctx.save(); ctx.globalAlpha *= 0.2; g.golgi(ctx, N.gol[0], N.gol[1], L.gs, L.ga); ctx.restore(); for (i = 0; i < 11; i++){ var ab = i * 2.4 + T * 0.12, rb = L.gs * (0.14 + 0.045 * i); bulle(ctx, N.gol[0] + rb * Math.cos(ab) * 0.8, N.gol[1] + rb * Math.sin(ab), 4 + (i * 7) % 5, 0.9, 0, dk); } }
        /* trafic de fond : petites vésicules */
        if (!bfa) for (i = 0; i < 5; i++){ var u = (T * 0.13 + i * 0.2) % 1, a1 = i % 2 ? L.re(0.5 + 0.1 * i, 0.3) : [L.tra[0], L.tra[1] + (i - 2) * 12], b1 = i % 2 ? [L.cis[0] - 4, L.cis[1] + (i - 2) * 14] : [L.xm - 8, N.ves[1] + (i - 2) * (mob ? 32 : 40) - (i === 2 ? 70 : 0)], pp = mixp(a1, b1, D.ease(u)); bulle(ctx, pp[0], pp[1], mob ? 5 : 6.5, 0.62 * Math.min(1, u * 8, (1 - u) * 8), i % 2 ? 0 : 1, dk); }
        if (bfa){ var xa = mixp(N.rer, L.cis, 0.5); ctx.strokeStyle = dk ? "#ff8a80" : "#c8372d"; ctx.lineWidth = 3.4; ctx.setLineDash([8, 5]); ctx.beginPath(); ctx.moveTo(xa[0] + 20, xa[1] - 34); ctx.quadraticCurveTo(xa[0] + 4, xa[1] + 4, xa[0] - 30, xa[1] + 26); ctx.stroke(); ctx.setLineDash([]); }
        /* la protéine suivie */
        ctx.save(); ctx.globalAlpha *= st.al; if (O.rib){ var ver = R.p[1] === "rer" && an > 0 ? D.ease(D.u(an, 0.15, 0.42)) : 0, dir = D.lerp(Math.PI * 0.62, Math.PI + 0.3, ver); ribo(ctx, O.rib[0], O.rib[1], mob ? 10.5 : 13, O.ch * (1 - (O.fin || 0)), dir, O.ra == null ? 1 : O.ra, mut, O.tr, dk); }
        if (O.p){ bulle(ctx, O.p[0], O.p[1], O.er || rv, O.env, O.jaune ? 1 : O.bleu ? 2 : 0, dk); prt(ctx, O.p[0], O.p[1] + Math.sin(T * 1.6), L.rp * (0.4 + 0.6 * O.pl), O.al * Math.min(1, O.pl * 2), dk); if (prot.value === "lyso" && an >= 2 && O.al > 0.1){ var mp = [O.p[0] + L.rp * 1.5, O.p[1] - L.rp * 1.6]; if (per.value === "m6p"){ ctx.strokeStyle = dk ? "#ff8a80" : "#c8372d"; ctx.lineWidth = 1.6; ctx.setLineDash([2.5, 2]); ctx.beginPath(); ctx.arc(mp[0], mp[1], 5, 0, TAU); ctx.stroke(); ctx.setLineDash([]); } else g.boule(ctx, mp[0], mp[1], 5, dk ? ["#ffffff", "#c9a7ff", "#7b4fd6"] : ["#f2e8ff", "#8b5be0", "#4f2a9c"], dk ? "#e9dcff" : "#3d1f80", 1); } }
        if (O.frag > 0) for (i = 0; i < 7; i++){ var af = (i % 2 ? Math.PI : 0) + (i - 3) * 0.3, rf = (mob ? 24 : 30) * (1 + 0.16 * (i % 3)) * D.ease(O.frag); g.boule(ctx, Math.min(L.xm - 14, N.deg[0] + rf * 1.15 * Math.cos(af)), N.deg[1] + (mob ? 4 : 6) + rf * 0.95 * Math.sin(af), 3.2, dk ? ["#ffd9b8", "#ff9a5c", "#d9581f"] : ["#ffd2ae", "#e8622c", "#a83408"], dk ? "#5a1f06" : "#8c2b06", 0.7); } ctx.restore(); });
      /* ---- noms ---- */
      function nom(z, tx, x, y, a){ var s = mob ? 13 : 14.5, w = D.tw(ctx, tx, s, 800), x1 = a === "left" ? x + w / 2 : a === "right" ? x - w / 2 : x; x1 = D.clamp(x1, 15 + w / 2, (z === "ext" ? W - 13 : L.xm - 5) - w / 2); ctx.save(); ctx.globalAlpha = z === cur ? 1 : sur[z] != null ? 0.92 : 0.72; D.T(ctx, tx, x1, y, {s: s, w: 800, c: CO[z === "ext" && prot.value === "mem" ? "ext" : z], halo: z === "nuc" ? (dk ? "rgba(50,70,130,.95)" : "rgba(222,230,250,.96)") : z === "ext" ? false : dk ? "rgba(26,40,66,.92)" : "rgba(255,249,242,.94)", hw: 4.5}); ctx.restore(); }
      nom("nuc", "noyau", N.nuc[0], N.nuc[1] - L.r * 0.52); nom("rer", "RE rugueux", L.nx + (mob ? -2 : 6), L.ny + (L.ro + 0.95) * q); nom("gol", bfa ? "Golgi désorganisé" : "Golgi", N.gol[0] + (mob ? 8 : 0), N.gol[1] + L.gs * 0.69); nom("mit", "mitochondrie", N.mit[0], N.mit[1] + (mob ? 30 : 36)); nom("deg", "protéasome", N.deg[0], N.deg[1] + (mob ? 32 : 37)); nom("end", "endosome", N.end[0], N.end[1] + (mob ? 30 : 35)); nom("lys", mob ? "lysosome" : "lysosome, pH ≈ 5", N.lys[0], N.lys[1] + (mob ? 36 : 42)); if (sur.ves != null && Math.abs(an - 3) < 0.9) nom("ves", "vésicule", N.ves[0], N.ves[1] + L.rv + 14); if (sur.cyt != null && an > 0.3 && an < 1.6) nom("cyt", "cytosol", N.cyt[0], N.cyt[1] - (mob ? 24 : 30)); nom("ext", mob ? "dehors" : "extérieur", L.xm + L.ew / 2 + 2, Y0 + 22);
      if (an < 0.95 || O.rib && (O.ra == null || O.ra > 0.5)) nom("rib", "ribosome", N.rib[0] + (mob ? 4 : 0), N.rib[1] - (mob ? 30 : 34));
      if (an < 0.3 && st.al > 0.5) D.tag(ctx, mut ? "signal muté" : SIG[prot.value], D.clamp(N.rib[0] - (mob ? 0 : 8), 80, L.xm - 66), N.rib[1] + (mob ? 42 : 48), {s: 13, c: mut ? D.RED : prot.value === "cyt" ? D.MUT : D.GREEN});
      if (bfa){ var xb = mixp(N.rer, L.cis, 0.5); D.tag(ctx, "bloqué", xb[0] + (mob ? 6 : 10), xb[1] + 2, {s: 13.5, bg: dk ? "#b8372e" : "#c8372d"}); }
      if (prot.value === "lyso" && an >= 1.95 && an < 2.4 && st.al > 0.5) D.tag(ctx, per.value === "m6p" ? "pas de M6P" : "étiquette M6P", D.clamp(N.gol[0] - (mob ? 12 : 46), 80, L.xm - 62), N.gol[1] - L.gs * 0.62 - (mob ? 2 : 6), {s: 13, c: per.value === "m6p" ? D.RED : "#6236c4"});
      if (!on && !st.pris && O.p && !fini) D.appel(ctx, O.p[0], O.p[1], 14, D.ORANGE, T);
      ctx.restore(); Object.keys(N).forEach(function(z){ if (z !== "cyt" && (z !== "ves" || sur.ves != null)) G.hit.push([z, N[z][0], N[z][1], {nuc: L.r, rer: 0, gol: L.gs * 0.45, mit: 42, ext: L.ew / 2}[z] || 28]); }); G.hit.push(["rer", N.rer[0] - 16, N.rer[1] - 14, 34], ["rer", L.nx - 4, L.ny + L.ro * q * 0.86, 30]);
      /* ---- ligne de parcours ---- */
      var YA = Y0 + HS + 8, HA = H - 10 - YA; D.card(ctx, 10, YA, W - 20, HA); var xa0 = mob ? 42 : 62, xa1 = W - xa0, yl = YA + 32, X = function(v){ return n ? D.lerp(xa0, xa1, v / n) : xa0; }; G.li = {L: xa0, R: xa1, T: YA, B: YA + HA, n: n};
      D.line(ctx, [[xa0, yl], [xa1, yl]], dk ? "#4b5f82" : "#c3ccd8", 5); D.line(ctx, [[xa0, yl], [X(an), yl]], R.k ? D.RED : D.GREEN, 5); R.p.forEach(function(z, j){ var ok = an >= j - 0.02; D.raw(ctx, function(){ D.disc(ctx, X(j), yl, j ? 11 : 7, ok ? D.nt(ctx, CO[z]) : dk ? "#24344f" : "#ffffff"); }); ctx.strokeStyle = ok ? CO[z] : D.MUT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(j), yl, j ? 11 : 7, 0, TAU); ctx.stroke(); D.raw(ctx, function(){ if (j) D.T(ctx, j, X(j), yl + 0.5, {s: 13, w: 800, c: ok ? (dk ? "#0f1a2c" : "#ffffff") : dk ? "#a9b8d0" : "#5f6b7a"}); });
        var tl = j === n && prot.value === "mem" && z === "ext" ? "membrane" : CT[z], sl2 = mob ? 12.3 : 14, wl2 = D.tw(ctx, tl, sl2, 800) / 2; D.T(ctx, tl, D.clamp(X(j), 17 + wl2, W - 17 - wl2), yl + 30, {s: sl2, w: 800, c: Math.abs(an - j) < 0.5 ? CO[z] : D.MUT}); });
      if (R.k === "bfa"){ D.T(ctx, "✕", xa1 + (mob ? 24 : 30), yl, {s: 17, w: 800, c: D.RED}); }
      if (Math.abs(an - Math.round(an)) > 0.06 || !on){ D.raw(ctx, function(){ D.disc(ctx, X(an), yl, 8, "#ffffff"); D.disc(ctx, X(an), yl, 5.6, "#e8622c"); }); if (!on && !st.pris) D.appel(ctx, X(an), yl, 12, D.ORANGE, T); }
      V.end();
      ro.set(0, Math.abs(an - Math.round(an)) > 0.25 ? "en route…" : cur === "ext" && prot.value === "mem" ? "Membrane plasmique" : LAB[cur]); ro.set(1, fini ? R.f[2] : "?");
      if (st.info) nt("<b>" + LAB[st.info] + ".</b> " + TXT[st.info] + " " + NOM[prot.value][0] + " n'y passe pas dans ce cas."); else nt(TXT[cur] + (R.n && (fini || R.sans) ? " <b>" + R.n + "</b>" : "") + " Schéma : tailles non respectées.", fini && R.k ? "warn" : ""); }
    /* ---- gestes ---- */
    c.pointer(function(type, z){ var p = V.pt(z), li = G.li, il = li && p.y > li.T && p.y < li.B, h = null, bd = 1e9; (G.hit || []).forEach(function(q){ var d = Math.hypot(p.x - q[1], p.y - q[2]); if (d < q[3] && d < bd){ bd = d; h = q[0]; } }); if (type === "move"){ c.cv.style.cursor = il ? "ew-resize" : h ? "pointer" : "default"; return; }
      if (type === "down"){ if (il){ stop(); st.drag = 1; st.pris = 1; st.info = null; } else if (h){ stop(); st.pris = 1; var j = rt().p.indexOf(h); if (j >= 0){ st.tg = j; sl.set(j); st.info = null; } else st.info = h; } }
      if (type !== "up" && st.drag && li){ st.an = st.tg = D.clamp((p.x - li.L) / (li.R - li.L) * li.n, 0, li.n); sl.set(Math.round(st.an)); } if (type === "up" && st.drag){ st.drag = 0; st.tg = Math.round(st.an); } k.redraw(); });
    sl.el.max = 4; start(); k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (!st.drag){ var d = st.tg - st.an; st.an += D.clamp(d, -dt * 1.6, dt * 0.62); } render(); }).play();
  }
});
})();
/* </v8 ub-c02-voie-secretion> */

/* BIO3D-BEGIN:s_c02_cellule.js */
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

/* <v8 ub-c02-3d-cellule-organites> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027 : une demi-cellule pleine, comme un modèle de classe ; face coupée, organites en volume et coupés eux aussi, qu'on fait tourner ; visite guidée en boucle */
var H = 620, RC = 3.2, PF = .82, NX = -.75, NZ = -.35, RN = 1.12, PAL = {noyau:"#5b62c9", re:"#128a9e", golgi:"#dd9420", ves:"#9a4fd6", mito:"#cf4f38", lyso:"#6f9a2c"};
function gen(s){ return function(){ s = (s * 16807) % 2147483647; return s / 2147483647; }; }
var SP = {}; function bille(ctx, x, y, r, col){ var s = SP[col]; if (!s){ s = SP[col] = document.createElement("canvas"); s.width = s.height = 96; var g = s.getContext("2d"); g._raw = true; D.disc(g, 48, 48, 46.5, D.rad(g, 33, 28, 3, 66, [[0, D.shade(col, .72)], [.28, D.shade(col, .22)], [.64, col], [1, D.shade(col, -.45)]])); } ctx.drawImage(s, x - r, y - r, 2 * r, 2 * r); }
/* plan de la cellule (x, z), en unités du dessin */
var MIT = [[-1.28, 1.92, .5], [.12, 2.12, -.12], [-2.45, .62, 1.35], [-1.0, -2.3, -.25], [1.45, -1.95, .75], [2.2, 1.55, -.95]], LYS = [[1.05, 1.62, .2], [-2.15, -1.55, .18], [2.35, -1.05, .2], [-.5, 2.72, .16], [.35, -2.6, .17]];
var REP = (function(){ var P = [], i, j, r, a; for (i = 0; i < 4; i++){ r = 1.33 + i * .185; for (j = 0; j <= 15; j++){ a = (i % 2 ? 1 - j / 15 : j / 15) * 2 - 1.02; P.push([NX + r * Math.cos(a), NZ + r * Math.sin(a)]); } } return P; })();
var REL = [[[.3, 1.2], [.12, 1.36], [-.12, 1.36], [-.3, 1.22], [-.5, 1.3], [-.66, 1.2]], [[-.12, 1.36], [-.2, 1.55], [-.42, 1.56], [-.5, 1.3]], [[-.3, 1.22], [-.3, 1.03]]];
var GOL = [0, 1, 2, 3, 4].map(function(i){ var P = [], j, r = 1.58 - i * .155, h = .56 - i * .045; for (j = 0; j <= 10; j++){ var a = Math.PI + h * (j / 5 - 1); P.push([3.02 + r * Math.cos(a), .1 + r * Math.sin(a)]); } return P; });
var GRA = (function(){ var q = gen(11), L = []; while (L.length < 90){ var a = q() * 6.283, r = Math.sqrt(q()) * 2.95, x = r * Math.cos(a), z = r * Math.sin(a); if (Math.hypot(x - NX, z - NZ) > 1.25) L.push([x, z]); } return L; })();
var CHR = (function(){ var q = gen(5), L = [], i, j; for (i = 0; i < 15; i++){ var a = q() * 6.283, r = .2 + q() * .6, x = r * Math.cos(a), z = r * Math.sin(a), d = q() * 6.283, P = [[x, z]]; for (j = 0; j < 7; j++){ d += (q() - .5) * 2.2; x += .11 * Math.cos(d); z += .11 * Math.sin(d); if (Math.hypot(x, z) > .84){ d += 2.4; x *= .9; z *= .9; } P.push([x, z]); } L.push(P); } return L; })();
var O = {
  noyau:{n:"Noyau", c:"noyau", size:"5 à 10 µm", role:"ADN, transcription", g:"garde l'ADN", txt:"Noyau : enveloppe double percée de pores, chromatine, nucléole (fabrique les sous-unités des ribosomes). Il contient l'ADN et on y fait la transcription."},
  re:{n:"Réticulum endoplasmique", c:"réticulum", size:"réseau (plusieurs µm)", role:"Synthèse protéique / lipides", g:"fabrique des protéines", txt:"RE : réseau de saccules continu avec l'enveloppe nucléaire. Rugueux (points foncés : les ribosomes) : protéines sécrétées et membranaires ; lisse (petits tubes clairs) : lipides, détoxication, stockage du Ca²⁺."},
  golgi:{n:"Appareil de Golgi", c:"Golgi", size:"1 à 3 µm (piles)", role:"Modification, tri", g:"trie et emballe", txt:"Golgi : pile de saccules aplatis, face cis (réception depuis le RE) et face trans (expédition). Glycosylation, tri, empaquetage en vésicules."},
  ves:{n:"Vésicule de sécrétion", c:"vésicules", size:"50 à 200 nm", role:"Transport vers la membrane", g:"transporte", txt:"Vésicules : bourgeonnent d'un compartiment et fusionnent avec le suivant (RE → Golgi → membrane plasmique : exocytose)."},
  mito:{n:"Mitochondrie", c:"mitochondries", size:"1 à 2 µm", role:"ATP (respiration)", g:"fait l'ATP", txt:"Mitochondries : double membrane, crêtes de la membrane interne (chaîne respiratoire, ATP synthase), matrice (cycle de Krebs), ADN propre : héritage de l'endosymbiose."},
  lyso:{n:"Lysosome", c:"lysosomes", size:"0,1 à 1 µm", role:"Digestion (pH ≈ 5)", g:"digère", txt:"Lysosomes : vésicules acides (pH ≈ 5) pleines d'hydrolases ; digèrent les macromolécules, les organites usés et ce qui est phagocyté."}
}, IDL = ["noyau", "re", "golgi", "ves", "mito", "lyso"];
SFA.sim({
  id:"ub-c02-3d-cellule-organites", ch:"c02", tag:"Cellule · 3D",
  titre:"Visite en 3D d'une cellule eucaryote",
  resume:"Une cellule animale coupée en deux, qu'on fait tourner : repère le noyau, les mitochondries, le RE, le Golgi… et suis une vésicule de sécrétion.",
  but:"Glisse pour faire pivoter la cellule, clique sur un organite (ou sur son nom) pour lire sa fonction et sa taille. Lance le mode quiz pour t'entraîner à les reconnaître.",
  aRetenir:"Le noyau (5 à 10 µm) contient l'ADN ; les mitochondries (≈ 1 à 2 µm) font l'ATP ; le RE rugueux (ribosomes) fabrique les protéines destinées à la sécrétion ou aux membranes ; l'appareil de Golgi les modifie, les trie et les emballe en vésicules ; les lysosomes (pH ≈ 5) digèrent. La voie de sécrétion : RE → vésicule → Golgi (cis → trans) → vésicule → membrane plasmique (exocytose).",
  piege:"Le Golgi n'est pas un « RE de plus » : c'est un empilement de saccules aplatis, avec un côté d'entrée (cis, vers le RE) et un côté de sortie (trans). Et la mitochondrie n'est pas un sac de ribosomes : elle a sa membrane interne en crêtes et son propre ADN circulaire. Les proportions sont schématiques : une vraie cellule contient des centaines de mitochondries.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, sel = null, pick = [], chips = [], uy = 0, up = 0, yaw = .1, rep = 0, drag = false, mv = 0, px0 = 0, py0 = 0, zo = 0, quiz = {on:false, cible:null, rate:null}, st = {};
    var s1 = k.select("Organite à étudier", [["tout", "La cellule entière"]].concat(IDL.map(function(i){ return [i, O[i].n]; })), "tout", function(v){ stop(); sel = v === "tout" ? null : v; zo = 0; }), sec = k.toggle("Animer la voie de sécrétion", true), memb = k.toggle("Membrane plasmique", true);
    k.button("Mode quiz : on / off", function(){ stop(); quiz.on = !quiz.on; quiz.rate = null; choisir(null); if (quiz.on) tire(); }, true);
    var demo = D.demo(k, function(){ quiz.on = false; uy = up = 0; drive(0); }), ro = k.readouts(["Organite", "Taille typique", "Rôle"]), nt = D.note(k);
    function tire(){ var a; do { a = IDL[Math.floor(Math.random() * IDL.length)]; } while (a === quiz.cible); quiz.cible = a; }
    function stop(){ if (demo.on){ yaw = st.yaw; sel = st.sel; } demo.stop(); }
    function choisir(i){ sel = i; s1.set(i || "tout"); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    var ET = [[3.2, "noyau"], [7.2, "re"], [11.2, "golgi"], [15.2, "mito"], [19.2, "lyso"], [23.2, null]], VU = {noyau:[NX, NZ + .1, 1.75], re:[.25, .1, 1.7], golgi:[1.85, .1, 1.85], mito:[-.6, 1.75, 1.85], lyso:[1.05, 1.5, 1.95]};
    function drive(t){ var i, a = null, b = null, t0 = 0; ET.forEach(function(e){ if (t >= e[0]){ a = b; b = e[1]; t0 = e[0]; } }); st.sel = b; st.f = D.ease(D.u(t, t0, t0 + 1)); st.a = a; st.b = b; st.yaw = va(t, [[0, -.95], [3.2, .12], [4.2, .12], [7.2, .3], [8.4, -.55], [11.2, -.75], [12.4, -.95], [15.2, -1.1], [16.4, .28], [19.2, .45], [20.4, -.15], [23.2, -.3], [28, -.95]]); var A = a ? VU[a] : [0, 0, 1], B = b ? VU[b] : [0, 0, 1]; st.cam = [D.lerp(A[0], B[0], st.f), D.lerp(A[1], B[1], st.f), D.lerp(A[2], B[2], st.f)]; s1.set(b || "tout"); }
    var TI = [[0, "Que fait chaque organite ?", ""], [3.2, [["Noyau : ", PAL.noyau], ["il garde l'ADN"]], ["5 à 10 µm : le plus gros organite"]], [7.2, [["Réticulum : ", PAL.re], ["il fabrique"]], ["ses ribosomes assemblent les protéines à exporter", "ses ribosomes assemblent des protéines"]], [11.2, [["Golgi : ", D.OTX], ["il trie et emballe"]], ["il reçoit d'un côté, il expédie de l'autre"]], [15.2, [["Mitochondries : ", PAL.mito], ["l'énergie"]], ["leurs plis internes produisent l'ATP"]], [19.2, [["Lysosomes : ", PAL.lyso], ["ils digèrent"]], ["des sacs acides, pleins d'enzymes"]], [23.2, "À chacun son rôle principal", ["ADN, protéines, tri, énergie, digestion"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), i, h = null, bd = 1e9; chips.forEach(function(z){ if (D.inBox(z[1], p, 2)) h = z[0]; }); var ch = !!h; if (!h && p.y > 88 && p.y < 540) pick.forEach(function(z){ var d = Math.hypot(p.x - z[1], p.y - z[2]) / z[3]; if (d < 1 && d * z[4] < bd){ bd = d * z[4]; h = z[0]; } });
      if (type === "move"){ c.cv.style.cursor = h ? "pointer" : "grab"; return; }
      if (type === "down"){ drag = true; mv = 0; px0 = p.x; py0 = p.y; c.cv.style.cursor = "grabbing"; }
      if (type === "drag" && drag){ var dx = p.x - px0, dy = p.y - py0; mv += Math.abs(dx) + Math.abs(dy); px0 = p.x; py0 = p.y; if (mv > 4){ uy += dx * .009; up = D.clamp(up + dy * .006, -.55, .5); rep = T0 + 3; } }
      if (type === "up"){ drag = false; if (mv <= 5){ stop(); if (quiz.on){ if (h === quiz.cible){ quiz.rate = null; quiz.bon = h; choisir(h); tire(); } else if (h){ quiz.rate = h; quiz.bon = null; choisir(h); } } else if (h || !ch) choisir(h === sel ? null : h); } } k.redraw(); });
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), yA = 88, yB = W < 560 ? 536 : 560, h = D.titre(t, TI), cur = on ? st.sel : sel, e = D.clamp((mob ? 1.06 : .9) + up, .36, 1.4), se = Math.sin(e), ce = Math.cos(e), bas = Math.hypot(se, PF * ce), cam = on ? st.cam : [0, 0, 1], SS = Math.min((W - 26) / 2 / RC, (yB - yA - 34) / RC / (se + bas)), s = SS * cam[2], ps = (on ? st.yaw : yaw) + uy, cp = Math.cos(ps), sp = Math.sin(ps), y0 = yA + 14 + (yB - yA - 28 - RC * SS * (se + bas)) / 2 + RC * SS * se, zk = (cam[2] - 1) / .8, CX, CY;
      function rot(x, z){ return [x * cp + z * sp, -x * sp + z * cp]; } var q0 = rot(cam[0], cam[1]); CX = W / 2 - q0[0] * s * D.clamp(zk, 0, 1); CY = D.lerp(y0, (yA + yB) / 2, D.clamp(zk, 0, 1)) - q0[1] * se * s * D.clamp(zk, 0, 1);
      function P(x, y, z){ var q = rot(x, z); return [CX + q[0] * s, CY + q[1] * se * s - y * ce * s, q[1]]; }
      var CYT = dk ? "#1f3a58" : "#dcebf7", dim = function(id){ return !cur || cur === id ? 0 : .58 * (on ? (st.a && st.a !== id || !st.a ? 1 : 1) * st.f : 1); }, col = function(id, b){ return D.mix(b || PAL[id], CYT, dim(id)); }, K = []; pick = [];
      function sol(y, fn){ var o = P(0, y, 0); ctx.save(); ctx.transform(cp * s, -sp * se * s, sp * s, cp * se * s, o[0], o[1]); fn(ctx); ctx.restore(); }
      function ombre(x, z, r, al){ sol(0, function(g){ D.disc(g, x + .07, z + .07, r, "rgba(20,45,80," + al + ")"); }); }
      /* paroi : ligne brisée au sol, élevée de h, épaisse de th */
      function paroi(L, h, th, cl, id, rib){ for (var i = 0; i < L.length - 1; i++) (function(a, b, i){ var dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, nx = -dz / l * th / 2, nz = dx / l * th / 2, n = rot(nx, nz), sg = n[1] >= 0 ? 1 : -1, mz = rot((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)[1], ex = dx / l * th * .22, ez = dz / l * th * .22, li = .5 + .5 * sg * (-n[0] * .55 + n[1] * .6) / (th / 2);
          K.push([mz, function(){ var a0 = P(a[0] - ex + nx * sg, 0, a[1] - ez + nz * sg), b0 = P(b[0] + ex + nx * sg, 0, b[1] + ez + nz * sg), a1 = P(a[0] - ex + nx * sg, h, a[1] - ez + nz * sg), b1 = P(b[0] + ex + nx * sg, h, b[1] + ez + nz * sg), a2 = P(a[0] - ex - nx * sg, h, a[1] - ez - nz * sg), b2 = P(b[0] + ex - nx * sg, h, b[1] + ez - nz * sg);
            ctx.fillStyle = D.shade(cl, -.46 + .34 * li); ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(b0[0], b0[1]); ctx.lineTo(b1[0], b1[1]); ctx.lineTo(a1[0], a1[1]); ctx.fill(); ctx.fillStyle = D.shade(cl, .3); ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(b1[0], b1[1]); ctx.lineTo(b2[0], b2[1]); ctx.lineTo(a2[0], a2[1]); ctx.fill();
            if (rib) [[.25, .72], [.75, .3]].forEach(function(z){ var q = P(D.lerp(a[0], b[0], z[0]) + nx * sg * 1.25, h * z[1], D.lerp(a[1], b[1], z[0]) + nz * sg * 1.25); D.disc(ctx, q[0], q[1], Math.max(1.3, .03 * s), D.mix("#0b3f52", CYT, dim(id))); }); }]); })(L[i], L[i + 1], i); }
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(-400, yA - 2, W + 800, yB - yA + 4); ctx.clip();
        /* socle d'ombre, bol, face coupée, membrane */
        var R = RC * s, mb = memb.value; ctx.save(); ctx.filter = "blur(9px)"; ctx.fillStyle = dk ? "rgba(0,0,0,.5)" : "rgba(30,60,100,.20)"; ctx.beginPath(); ctx.ellipse(CX + 6, CY + R * bas * .93, R * .8, R * .13, 0, 0, 6.2832); ctx.fill(); ctx.restore();
        ctx.save(); ctx.globalAlpha = mb ? 1 : .35; ctx.beginPath(); ctx.ellipse(CX, CY, R, R * bas, 0, 0, Math.PI); ctx.ellipse(CX, CY, R, R * se, 0, Math.PI, 6.2832); ctx.fillStyle = D.rad(ctx, CX - R * .35, CY + R * .2, R * .1, R * 1.25, dk ? [[0, "#4f83b8"], [.6, "#2f5d8e"], [1, "#1c3c60"]] : [[0, "#9cc6ea"], [.6, "#5f97cd"], [1, "#3a6ea6"]]); ctx.fill(); ctx.restore();
        ctx.beginPath(); ctx.ellipse(CX, CY, R, R * se, 0, 0, 6.2832); ctx.fillStyle = D.rad(ctx, CX - R * .2, CY - R * .2, R * .1, R * 1.15, dk ? [[0, "#2a4c70"], [1, "#182f4a"]] : [[0, "#f2f8fd"], [1, "#c6dcef"]]); ctx.fill();
        if (mb){ [[.035, dk ? "#8fbce8" : "#2f659f", .05], [.085, dk ? "#223f5e" : "#e9f2fa", .05], [.135, dk ? "#8fbce8" : "#2f659f", .05]].forEach(function(z){ ctx.strokeStyle = z[1]; ctx.lineWidth = z[2] * s; ctx.beginPath(); ctx.ellipse(CX, CY, R - z[0] * s, (R - z[0] * s) * se, 0, 0, 6.2832); ctx.stroke(); }); }
        GRA.forEach(function(g){ var q = P(g[0], 0, g[1]); D.disc(ctx, q[0], q[1], Math.max(1, .02 * s), dk ? "rgba(150,190,230,.35)" : "rgba(60,100,150,.28)"); });
        /* ombres portées sur la face */
        ombre(NX, NZ, RN * 1.03, .16); MIT.forEach(function(m){ sol(0, function(g){ g.translate(m[0] + .07, m[1] + .07); g.rotate(m[2]); g.strokeStyle = "rgba(20,45,80,.15)"; g.lineWidth = .56; g.lineCap = "round"; g.beginPath(); g.moveTo(-.26, 0); g.lineTo(.26, 0); g.stroke(); }); }); LYS.forEach(function(l){ ombre(l[0], l[1], l[2], .16); });
        [REP].concat(GOL).forEach(function(L){ sol(0, function(g){ g.strokeStyle = "rgba(20,45,80,.10)"; g.lineWidth = .2; g.lineJoin = "round"; g.beginPath(); L.forEach(function(q, i){ g[i ? "lineTo" : "moveTo"](q[0] + .06, q[1] + .06); }); g.stroke(); }); });
        /* noyau : sphère coupée, enveloppe double percée de pores, chromatine, nucléole */
        var cn = col("noyau"); K.push([rot(NX, NZ)[1], function(){ var i, n = 26, ht = .5, y, r, q; for (i = 0; i <= n; i++){ y = ht * i / n; r = Math.sqrt(RN * RN - y * y); q = P(NX, y, NZ); ctx.fillStyle = D.lin(ctx, q[0] - r * s, 0, q[0] + r * s, 0, [[0, D.shade(cn, -.12)], [.3, D.shade(cn, .22 + .16 * i / n)], [.65, D.shade(cn, -.08)], [1, D.shade(cn, -.42)]]); ctx.beginPath(); ctx.ellipse(q[0], q[1], r * s, r * s * se, 0, 0, 6.2832); ctx.fill(); }
          for (i = 0; i < 22; i++){ var a = i / 22 * 6.283, yy = i % 2 ? .16 : .33, rr = Math.sqrt(RN * RN - yy * yy), d = rot(Math.cos(a), Math.sin(a)); if (d[1] < .12) continue; q = P(NX + rr * Math.cos(a), yy, NZ + rr * Math.sin(a)); ctx.fillStyle = D.shade(cn, -.55); ctx.beginPath(); ctx.ellipse(q[0], q[1], .05 * s * (.35 + .65 * d[1]), .045 * s, 0, 0, 6.2832); ctx.fill(); }
          r = Math.sqrt(RN * RN - ht * ht); sol(ht, function(g){ g.translate(NX, NZ); D.disc(g, 0, 0, r, D.shade(cn, .12)); D.disc(g, 0, 0, r - .05, D.shade(cn, .72)); D.disc(g, 0, 0, r - .09, D.shade(cn, .05)); D.disc(g, 0, 0, r - .135, D.mix(dk ? "#3c4590" : "#e4e6fa", CYT, dim("noyau") * .6)); g.strokeStyle = D.mix(dk ? "#3c4590" : "#e4e6fa", CYT, dim("noyau") * .6); g.lineWidth = .07; for (i = 0; i < 12; i++){ var b = i / 12 * 6.283 + .2; g.beginPath(); g.moveTo((r - .15) * Math.cos(b), (r - .15) * Math.sin(b)); g.lineTo((r + .01) * Math.cos(b), (r + .01) * Math.sin(b)); g.stroke(); }
            g.lineCap = g.lineJoin = "round"; CHR.forEach(function(L, j){ g.strokeStyle = D.mix(j % 3 ? (dk ? "#aab0f5" : "#7b82d8") : (dk ? "#d7dafc" : "#4048a8"), CYT, dim("noyau")); g.lineWidth = .05; g.beginPath(); L.forEach(function(q, i){ var wx = .012 * Math.sin(T0 * 1.4 + i + j), X = q[0] * .96 + wx, Z = q[1] * .96; g[i ? "lineTo" : "moveTo"](X, Z); }); g.stroke(); }); });
          q = P(NX + .22, ht, NZ + .12); bille(ctx, q[0], q[1] - .05 * s, .235 * s, D.mix("#39307f", CYT, dim("noyau"))); }]); (function(){ var q = P(NX, .5, NZ); pick.push(["noyau", q[0], q[1], RN * s, 1.5]); })();
        /* réticulum rugueux, puis lisse */
        paroi([[NX + RN * .93 * Math.cos(-1.02), NZ + RN * .93 * Math.sin(-1.02)]].concat(REP), .34, .085, col("re"), "re", true); K.push([rot(-.15, 1.34)[1], function(){ var cl = col("re", "#62c0cf"), i, n = 9; for (i = 0; i <= n; i++) sol(.15 * i / n, function(g){ g.strokeStyle = D.shade(cl, -.42 + .62 * i / n); g.lineWidth = .15 * Math.sqrt(1.02 - i * i / n / n * .8); g.lineCap = g.lineJoin = "round"; REL.forEach(function(L){ g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (var j = 1; j < L.length - 1; j++) g.quadraticCurveTo(L[j][0], L[j][1], (L[j][0] + L[j + 1][0]) / 2, (L[j][1] + L[j + 1][1]) / 2); g.lineTo(L[L.length - 1][0], L[L.length - 1][1]); g.stroke(); }); }); }]); (function(){ var q = P(-.2, .1, 1.36); pick.push(["re", q[0], q[1], .4 * s, 1]); })(); REP.forEach(function(q, i){ if (i % 5 === 2){ var z = P(q[0], .2, q[1]); pick.push(["re", z[0], z[1], .24 * s, 1]); } });
        /* Golgi : cinq saccules, du jaune (entrée) à l'orange (sortie) */
        GOL.forEach(function(L, i){ var cg = col("golgi", D.mix("#f0bd4e", "#c96f12", i / 4)); paroi(L, .36 - .02 * i, .1, cg, "golgi", false); [L[0], L[10]].forEach(function(q){ K.push([rot(q[0], q[1])[1] + .01, function(){ var z = P(q[0], .15, q[1]); bille(ctx, z[0], z[1], .105 * s, cg); }]); }); }); (function(){ var q = P(1.78, .25, .1); pick.push(["golgi", q[0], q[1], .55 * s, 1.1]); })();
        /* mitochondries coupées : double membrane, crêtes, ADN circulaire */
        MIT.forEach(function(m, im){ var cm = col("mito"); K.push([rot(m[0], m[1])[1], function(){ var i, n = 12, ht = .17, rm = .28; function stade(g, r, c0){ g.strokeStyle = c0; g.lineWidth = 2 * r; g.lineCap = "round"; g.beginPath(); g.moveTo(-.27, 0); g.lineTo(.27, 0); g.stroke(); }
            for (i = 0; i <= n; i++) sol(ht * i / n, function(g){ g.translate(m[0], m[1]); g.rotate(m[2]); stade(g, Math.sqrt(rm * rm - Math.pow(ht * i / n, 2)), D.shade(cm, -.4 + .42 * i / n)); });
            sol(ht, function(g){ g.translate(m[0], m[1]); g.rotate(m[2]); var fd = D.mix(dk ? "#f0b9a0" : "#fbe0d2", CYT, dim("mito") * .7); stade(g, .215, D.shade(cm, .02)); stade(g, .2, fd); stade(g, .178, cm); stade(g, .15, fd); g.strokeStyle = cm; g.lineWidth = .042; for (i = -4; i <= 4; i++){ var x = i * .085, b = i % 2 ? 1 : -1; g.beginPath(); g.moveTo(x, b * .165); g.lineTo(x + .012 * Math.sin(T0 * 2 + i + im), -b * .055); g.stroke(); } }); }]); var q = P(m[0], .1, m[1]); pick.push(["mito", q[0], q[1], .44 * s, 1]); });
        /* lysosomes : sacs avec des débris en cours de digestion */
        LYS.forEach(function(l, j){ K.push([rot(l[0], l[1])[1], function(){ var q = P(l[0], l[2] * .75, l[1]), r = l[2] * s, cl = col("lyso"); bille(ctx, q[0], q[1], r, cl); for (var i = 0; i < 6; i++){ var a = T0 * .5 + i * 1.05 + j, d = r * (.25 + .3 * ((i * .37) % 1)); D.disc(ctx, q[0] + d * Math.cos(a), q[1] + d * Math.sin(a), r * .1, D.shade(cl, -.45)); } }]); var z = P(l[0], l[2] * .75, l[1]); pick.push(["lyso", z[0], z[1], l[2] * s + 7, .8]); });
        /* vésicules : RE → Golgi, puis Golgi → membrane (exocytose) */
        if (sec.value) for (var i = 0; i < 5; i++) (function(u, i){ var A, B, f, al = 1, cargo = 0; if (u < .28){ f = u / .28; A = [1.1, -.25 + .14 * i]; B = [1.44, .02 + .05 * i]; al = Math.min(1, f * 5, (1 - f) * 6); } else if (u < .5) return; else { f = (u - .5) / .5; A = [2.12, -.05 + .07 * i]; B = [3.06, -.25 + .2 * i]; cargo = D.u(f, .78, 1); f = Math.min(1, f / .78); al = Math.min(1, f * 6) * (1 - cargo); } var x = D.lerp(A[0], B[0], D.ease(f)), z = D.lerp(A[1], B[1], f) + .06 * Math.sin(f * 7 + i), d = rot(x, z)[1];
            K.push([d + .05, function(){ var q = P(x, .16, z); ctx.save(); ctx.globalAlpha *= al; bille(ctx, q[0], q[1], .105 * s, col("ves")); ctx.restore(); if (cargo > 0) for (var j = 0; j < 5; j++){ var w = P(x + .1 + cargo * (.34 + .06 * j), .14 + .1 * Math.sin(j * 2.4), z + (j - 2) * .11 * cargo); ctx.save(); ctx.globalAlpha *= 1 - cargo; D.disc(ctx, w[0], w[1], Math.max(2, .035 * s), col("ves", "#b069e8")); ctx.restore(); } }]); var q = P(x, .16, z); if (al > .3) pick.push(["ves", q[0], q[1], .12 * s + 8, .7]); })(((T0 * .075 + i / 5) % 1), i);
        K.sort(function(a, b){ return a[0] - b[0]; }); K.forEach(function(q){ q[1](); }); ctx.restore(); });
      /* bandeau */
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + .3)); else if (quiz.on) D.head(ctx, W, [["Trouve : "], [O[quiz.cible].c, D.BLUE]], quiz.rate ? ["non, ça c'est « " + O[quiz.rate].n.toLowerCase() + " »", "non, ce n'est pas celui-là"] : quiz.bon ? ["oui ! continue avec celui-ci", "oui ! au suivant"] : ["clique dessus dans la cellule ; elle se tourne", "clique dessus dans la cellule"]); else if (cur) D.head(ctx, W, [[D.tw(ctx, O[cur].n, 24, 800) > W - 190 ? O[cur].c.charAt(0).toUpperCase() + O[cur].c.slice(1) : O[cur].n, cur === "golgi" ? D.OTX : PAL[cur]]], [O[cur].size + " · " + O[cur].role]); else D.head(ctx, W, "Une cellule animale, en coupe", ["clique sur un organite pour savoir ce qu'il fait", "clique sur un organite"]);
      /* noms en bas, avec leur couleur */
      chips = []; if (!quiz.on){ var deux = W < 560, rows = deux ? [["noyau", "re", "golgi"], ["ves", "mito", "lyso"]] : [IDL], fs = 14, hh = 27; rows.forEach(function(r, j){ var w = r.map(function(i){ return D.tw(ctx, O[i].c, fs, 800) + (mob ? 25.5 : deux ? 30 : 26); }), tot = w.reduce(function(a, b){ return a + b; }, 0), g = Math.min(deux && !mob ? 22 : 12, (W - 24 - tot) / (r.length - 1)), x = (W - tot - g * (r.length - 1)) / 2, y = (deux ? 549 : 576) + j * 33; r.forEach(function(i, m){ var a = cur === i; D.raw(ctx, function(){ D.rr(ctx, x, y, w[m], hh, 13.5); ctx.fillStyle = a ? PAL[i] : dk ? "#16243a" : "#ffffff"; ctx.fill(); ctx.strokeStyle = a ? PAL[i] : dk ? "#3b5171" : "#c9d5e3"; ctx.lineWidth = 1.2; ctx.stroke(); if (!a) D.disc(ctx, x + 11, y + hh / 2, 4.5, PAL[i]); D.T(ctx, O[i].c, a ? x + w[m] / 2 : x + 18, y + hh / 2 + .5, {s:fs, w:800, c:a ? "#ffffff" : dk ? "#dbe6f5" : D.INK, a:a ? "center" : "left"}); }); chips.push([i, [x, y, x + w[m], y + hh]]); x += w[m] + g; }); }); }
      V.end();
      var z = quiz.on ? (quiz.rate || quiz.bon) : cur; ro.set(0, z ? O[z].n : "aucun choisi"); ro.set(1, z ? O[z].size : "10 à 30 µm (cellule)"); ro.set(2, z ? O[z].role : "clique sur un organite");
      nt(quiz.on ? (quiz.rate ? "Tu as cliqué sur « " + O[quiz.rate].n + " ». Cherche celui-ci : " + O[quiz.cible].role + "." : quiz.bon ? "Oui. " + O[quiz.bon].txt : "Le nom est en haut : fais tourner la cellule et clique sur le bon organite.") : cur ? O[cur].txt : "Cellule animale coupée en deux : la membrane plasmique fait le bord, le cytoplasme remplit l'intérieur. Les points violets sont des vésicules de sécrétion.", quiz.on && quiz.rate ? "bad" : ""); }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag && T0 > rep) yaw += dt * (quiz.on || sel ? .07 : .16); render(); }).play();
  }
});
})();
/* </v8 ub-c02-3d-cellule-organites> */

})();
/* BIO3D-END:s_c02_cellule.js */
