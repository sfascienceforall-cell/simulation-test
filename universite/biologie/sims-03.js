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
/* Biologie BA1 · chapitre 3 : membranes et transports */

SFA.sim({
  id:"ub-c03-diffusion-fick", ch:"c03", tag:"Diffusion · classique",
  titre:"Diffusion à travers la membrane : P = D·K/ε et temps d'équilibration",
  resume:"Perméabilité, flux et temps caractéristique d'une cellule selon la solubilité dans les lipides.",
  but:"Fais varier le coefficient de partage K (solubilité lipidique), l'épaisseur ε et le rayon de la cellule. Lis P, le flux par unité de surface et la courbe de remplissage.",
  aRetenir:"Loi de Fick : J = P·ΔC avec P = D·K/ε. Une molécule liposoluble (K élevé : O₂, CO₂, éthanol) traverse vite ; un ion ou un sucre (K très faible) traverse très lentement sans transporteur. Temps caractéristique d'une cellule sphérique : τ = r/(3P) : il croît avec r (S/V = 3/r). Pont : chimie, diffusion et concentrations.",
  piege:"J est un flux par unité de surface (mol·m⁻²·s⁻¹) ; le flux total vaut J × surface. La diffusion simple ne se sature jamais et va toujours du plus concentré vers le moins concentré.",
  build:function(k,S){
    var P=S.draw.palette, c=k.canvas(430);
    var Dm=k.slider("D dans la membrane",0.1,10,0.1,1,"·10⁻¹² m²/s");
    var lk=k.slider("log₁₀ du coefficient de partage K",-6,1,0.5,0,"");
    var ep=k.slider("Épaisseur ε de la membrane",2,100,1,5,"nm");
    var r=k.slider("Rayon de la cellule",1,30,1,10,"µm");
    var dc=k.slider("ΔC (extérieur − intérieur)",0.1,20,0.1,5,"mmol/L");
    var ro=k.readouts(["K","P (cm/s)","Flux J (mol·m⁻²·s⁻¹)","Flux total entrant","τ = r / 3P"]);
    var nt=k.note("",""), B=S.bio, tt=0, ins=[], outs=[], cross=[], rr=Math.random;
    for(var q=0;q<44;q++) outs.push({x:rr(),y:rr(),vx:rr()-.5,vy:rr()-.5});
    function model(){ var K=Math.pow(10,lk.value), p=Dm.value*1e-12*K/(ep.value*1e-9), tau=(r.value*1e-6)/(3*p), J=p*dc.value, A=4*Math.PI*Math.pow(r.value*1e-6,2); return {K:K,p:p,tau:tau,J:J,Phi:J*A}; }
    var N=40;
    function frame(dt){
      var ctx=c.ctx, W=c.W, H=c.H, m=model(); c.clear(); B.bg(c,"#fbfdff","#eef3f9");
      var T=5, speed=T/7; tt+=dt*speed; if(tt>T+1){ tt=0; ins=[]; cross=[]; }
      var f=1-Math.exp(-Math.min(tt,T)), want=Math.round(f*N);
      var zh=H*.52, mx=W/2, mt=Math.max(10,Math.min(40,ep.value*.5+8));
      /* compartiments */
      ctx.fillStyle="rgba(168,210,240,.28)"; ctx.fillRect(10,10,mx-mt/2-10,zh-10); ctx.fillStyle="rgba(190,230,205,.35)"; ctx.fillRect(mx+mt/2,10,W-10-mx-mt/2,zh-10);
      S.draw.text(c,"extérieur · Ce",10+(mx-mt/2-10)/2,24,{size:11.5,color:P.acc}); S.draw.text(c,"intérieur · Ci",mx+mt/2+(W-10-mx-mt/2)/2,24,{size:11.5,color:P.green});
      /* membrane (lipides) */
      ctx.fillStyle="#f2e3b8"; ctx.fillRect(mx-mt/2,10,mt,zh-10); for(var yy=18;yy<zh;yy+=13){ B.ball(c,mx-mt/2+1,yy,4.4,"#e8b94a"); B.ball(c,mx+mt/2-1,yy,4.4,"#e8b94a"); }
      S.draw.text(c,"membrane "+S.fmt(ep.value,0)+" nm",mx,zh+10,{size:10,color:P.grey});
      /* particules dehors */
      outs.forEach(function(p){ p.x+=p.vx*dt*.25; p.y+=p.vy*dt*.25; if(p.x<0||p.x>1) p.vx*=-1; if(p.y<0||p.y>1) p.vy*=-1; p.x=Math.max(0,Math.min(1,p.x)); p.y=Math.max(0,Math.min(1,p.y)); p.vx+=(rr()-.5)*dt*3; p.vy+=(rr()-.5)*dt*3; });
      var vis=Math.max(6,Math.round(Math.min(1,dc.value/20*.9+.1)*N));
      for(var i=0;i<vis;i++){ var p=outs[i]; B.ball(c,16+p.x*(mx-mt/2-30),30+p.y*(zh-50),4.6,P.acc); }
      /* entrée */
      while(ins.length+cross.length<want){ cross.push({t:0,y:.1+rr()*.8,x:rr(),vx:rr()-.5,vy:rr()-.5}); }
      cross.forEach(function(q){ q.t+=dt*2.2; var u=Math.min(1,q.t), x=mx-mt/2-14+u*(mt+28), y=30+q.y*(zh-50); B.ball(c,x,y,4.6,P.acc); });
      cross.filter(function(q){ return q.t>=1; }).forEach(function(q){ ins.push({x:0.05,y:q.y,vx:rr()-.2,vy:rr()-.5}); });
      cross=cross.filter(function(q){ return q.t<1; });
      ins.forEach(function(p){ p.x+=p.vx*dt*.25; p.y+=p.vy*dt*.25; if(p.x<0||p.x>1) p.vx*=-1; if(p.y<0||p.y>1) p.vy*=-1; p.x=Math.max(0,Math.min(1,p.x)); p.y=Math.max(0,Math.min(1,p.y)); p.vx+=(rr()-.5)*dt*3; p.vy+=(rr()-.5)*dt*3; B.ball(c,mx+mt/2+10+p.x*(W/2-mt/2-30),30+p.y*(zh-50),4.6,P.acc); });
      /* courbe */
      var gx0=44, gy0=zh+34, gw=W-gx0-18, gh=H-gy0-34; S.draw.panel(c,gx0-30,gy0-12,gw+44,gh+52,{shadow:false});
      function X(x){ return gx0+x/5*gw; } function Y(y){ return gy0+gh-y*gh; }
      ctx.strokeStyle="#eef1f5"; ctx.lineWidth=1; ctx.beginPath(); for(var gx=0;gx<=5;gx++){ ctx.moveTo(X(gx),gy0); ctx.lineTo(X(gx),gy0+gh);} for(var gy=0;gy<=1;gy+=.25){ ctx.moveTo(gx0,Y(gy)); ctx.lineTo(gx0+gw,Y(gy)); } ctx.stroke();
      ctx.strokeStyle="#a3adba"; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(gx0,gy0); ctx.lineTo(gx0,gy0+gh); ctx.lineTo(gx0+gw,gy0+gh); ctx.stroke();
      for(gx=0;gx<=5;gx++) S.draw.text(c,gx,X(gx),gy0+gh+11,{size:10,color:P.grey}); [0,.5,1].forEach(function(v){ S.draw.text(c,S.fmt(v,1),gx0-9,Y(v),{size:10,color:P.grey}); });
      S.draw.text(c,"temps (en unités de τ)",gx0+gw/2,gy0+gh+25,{size:10.5,color:P.ink}); S.draw.text(c,"Ci / Ce",gx0+2,gy0-2,{size:10.5,color:P.ink,align:"left"});
      ctx.strokeStyle=P.acc; ctx.lineWidth=2.6; ctx.beginPath(); for(var x=0;x<=Math.min(tt,T);x+=.05){ var y=1-Math.exp(-x); x===0?ctx.moveTo(X(x),Y(y)):ctx.lineTo(X(x),Y(y)); } ctx.stroke();
      ctx.save(); ctx.setLineDash([4,4]); ctx.strokeStyle="#c8d1de"; ctx.beginPath(); ctx.moveTo(X(1),Y(0)); ctx.lineTo(X(1),Y(.632)); ctx.moveTo(gx0,Y(.632)); ctx.lineTo(X(1),Y(.632)); ctx.stroke(); ctx.restore();
      S.draw.label(c,"t = τ : 63 %",X(1)+8,Y(.45),{color:P.red,align:"left",size:10.5});
      S.draw.dot(c,X(Math.min(tt,T)),Y(f),5.5,P.red);
      ro.set(0,S.sci(m.K,2)); ro.set(1,S.sci(m.p*100,2)); ro.set(2,S.sci(m.J,2)); ro.set(3,S.sci(m.Phi*1e15,2)+" fmol/s");
      var tau=m.tau; ro.set(4,tau<1?(tau<1e-3?S.sci(tau*1000,2)+" ms":S.fmt(tau*1000,2)+" ms"):(tau<3600?S.fmt(tau,1)+" s":S.fmt(tau/3600,1)+" h"));
      nt.set("Courbe : Ci(t) = Ce·(1 − e<sup>−t/τ</sup>) si la cellule démarre à 0 (Ce fixe) ; l'animation rejoue 5τ. Ordre de grandeur : "+(tau<0.1?"équilibre quasi instantané (gaz, éthanol).":tau<60?"équilibre en secondes à minutes.":"très lent : un transporteur ou un canal est indispensable."),tau<60?"ok":"warn");
    }
    k.button("O₂ / éthanol",function(){ lk.set(0.5); },true);
    k.button("Glucose",function(){ lk.set(-4.5); });
    k.button("Ion Na⁺",function(){ lk.set(-6); });
    k.button("↺ Rejouer",function(){ tt=0; ins=[]; cross=[]; });
    k.draw(function(){ frame(0); });
    var lp=k.loop(function(dt){ frame(dt); }); lp.play();
    k.note("Modèle simplifié : membrane homogène, D constant, pas de couche d'eau non agitée, concentration extérieure maintenue constante.","warn");
  }
});

SFA.sim({
  id:"ub-c03-osmose-gr", ch:"c03", tag:"Osmose · tonicité",
  titre:"Globule rouge : osmolarité contre tonicité",
  resume:"NaCl, glucose, urée : un soluté qui traverse la membrane change l'osmolarité mais pas la tonicité.",
  but:"Compose une solution et lis le volume relatif du globule rouge, d'abord juste après l'immersion, puis à l'équilibre.",
  aRetenir:"L'eau suit l'osmolarité des solutés NON pénétrants : la tonicité efficace = 2·[NaCl] + [glucose] (solutés qui ne traversent pas). Un soluté qui traverse (urée) compte dans l'osmolarité totale, pas dans la tonicité. Volume à l'équilibre : V/V₀ = 300 / tonicité (mOsm/L). Pont : chimie, propriétés colligatives (Π = i·c·R·T).",
  piege:"Une solution d'urée à 300 mmol/L est isoosmotique mais HYPOtonique : l'urée entre, l'eau la suit, la cellule gonfle et éclate. Isoosmotique ≠ isotonique.",
  build:function(k,S){
    var P=S.draw.palette, c=k.canvas(450);
    var na=k.slider("NaCl",0,300,1,154,"mmol/L");
    var gl=k.slider("Glucose (supposé non pénétrant ici)",0,400,1,0,"mmol/L");
    var ur=k.slider("Urée (traverse librement)",0,400,1,0,"mmol/L");
    var tm=k.seg("Moment",[["imm","Juste après l'immersion"],["eq","À l'équilibre"]],"eq");
    var ro=k.readouts(["Osmolarité extérieure (mOsm/L)","Tonicité efficace (mOsm/L)","V / V₀","Verdict"]);
    var nt=k.note("",""), B=S.bio, Vc=1, parts=[], rnd=(function(){var s=7;return function(){s=(s*16807)%2147483647;return s/2147483647;};})(), swirl=0;
    for(var q=0;q<90;q++) parts.push({x:rnd(),y:rnd(),ph:rnd()*6.28,k:rnd()});
    function model(){ var osm=2*na.value+gl.value+ur.value, ton=2*na.value+gl.value; var V=tm.value==="imm"?(osm>0?300/osm:9):(ton>0?300/ton:9); return {osm:osm,ton:ton,V:Math.min(V,9)}; }
    function frame(dt){
      var ctx=c.ctx, W=c.W, H=c.H, m=model(), ver=m.V>1.5?"lyse":m.V<0.8?"rétraction (hypertonique)":m.V>1.1?"gonflement (hypotonique)":"isotonique";
      Vc+=(Math.min(m.V,1.7)-Vc)*Math.min(1,dt*2.2); swirl+=dt;
      c.clear(); B.bg(c,"#fbfdff","#eef3f9");
      var tx=10, ty=10, tw=W-20, th=H*.6;
      var dens=Math.min(1,(na.value+gl.value+ur.value)/500);
      ctx.save(); S.draw.rrect(c,tx,ty,tw,th,16); var g=ctx.createLinearGradient(0,ty,0,ty+th); g.addColorStop(0,"rgba(168,210,240,"+(.25+.2*dens)+")"); g.addColorStop(1,"rgba(96,160,214,"+(.35+.25*dens)+")"); ctx.fillStyle=g; ctx.fill(); ctx.strokeStyle="#9ab8d6"; ctx.lineWidth=2; ctx.stroke(); ctx.clip();
      /* solutés */
      var nNa=Math.round(na.value/300*34), nGl=Math.round(gl.value/400*22), nUr=Math.round(ur.value/400*22), idx=0;
      function put(n,col,rad,txt){ for(var i=0;i<n;i++,idx++){ var p=parts[idx%parts.length], x=tx+14+((p.x+.04*Math.sin(swirl*.8+p.ph))%1)*(tw-28), y=ty+14+((p.y+.04*Math.cos(swirl*.7+p.ph*1.3))%1)*(th-28); if(Math.hypot(x-W/2,(y-ty-th/2)*1.1)<62) continue; B.ball(c,x,y,rad,col,{text:txt,size:8}); } }
      put(nNa,P.acc,5.5,"Na"); put(nGl,P.amber,6,""); put(nUr,P.violet,4.5,"");
      /* globule */
      var cx=W/2, cy=ty+th/2, r=42*Math.pow(Math.max(.3,Vc),1/3);
      var mode=Vc>1.45?"lyse":Vc<.82?"crenele":Vc>1.12?"turgescent":"disque";
      var dir=Vc-1;
      if(mode!=="lyse"){ var na2=Math.min(8,Math.round(Math.abs(dir)*14)+(Math.abs(dir)>.04?2:0)); for(var j=0;j<na2;j++){ var a=j*6.2832/na2+swirl*.4, ph=((swirl*.9+j/na2)%1), rr=dir>0?r+34-ph*30:r+4+ph*30; var wx=cx+rr*Math.cos(a), wy=cy+rr*Math.sin(a); ctx.save(); ctx.globalAlpha=1-Math.abs(ph-.5)*1.2; B.ball(c,wx,wy,3.6,"#5ab4ea"); ctx.restore(); } }
      B.rbc(c,cx,cy,r,{mode:mode});
      if(mode==="lyse"){ for(var h=0;h<16;h++){ var aa=h*2.4+swirl*.3, rd=14+((h*37)%44); B.ball(c,cx+rd*Math.cos(aa),cy+rd*Math.sin(aa),3,"#e07a7a"); } }
      ctx.restore();
      S.draw.label(c,mode==="lyse"?"hémolyse : la membrane éclate":mode==="crenele"?"crénelé : l'eau sort (V = "+S.fmt(Vc,2)+" V₀)":mode==="turgescent"?"gonflé : l'eau entre (V = "+S.fmt(Vc,2)+" V₀)":"disque biconcave (V = "+S.fmt(Vc,2)+" V₀)",cx,ty+th-14,{color:mode==="disque"?P.green:P.red,size:11.5});
      (function(){ var it=[[P.acc,"Na⁺ / Cl⁻"],[P.amber,"glucose"],[P.violet,"urée"],["#5ab4ea","eau"]], x=tx+14; it.forEach(function(q){ B.ball(c,x,ty+16,4.5,q[0]); S.draw.text(c,q[1],x+8,ty+16,{size:10.5,color:P.ink,align:"left"}); x+=q[1].length*6.2+30; }); })();
      /* barres horizontales */
      var by=ty+th+22, bx=96, bw=W-bx-40, sc=bw/600;
      [["Osmolarité",m.osm,P.acc],["Tonicité",m.ton,P.green]].forEach(function(b,i){ var yy=by+i*38; S.draw.text(c,b[0],bx-8,yy+11,{size:11,color:P.ink,align:"right"});
        ctx.fillStyle="#e9eef4"; ctx.fillRect(bx,yy,bw,22); ctx.fillStyle=b[2]; ctx.fillRect(bx,yy,Math.min(b[1],600)*sc,22); S.draw.text(c,S.fmt(b[1],0),bx+Math.min(b[1],600)*sc+(b[1]>520?-6:6),yy+11,{size:11,color:b[1]>520?"#fff":P.ink,align:b[1]>520?"right":"left"}); });
      S.draw.line(c,bx+300*sc,by-8,bx+300*sc,by+72,P.red,1.6,[5,4]); S.draw.text(c,"300 : intérieur",bx+300*sc,by+84,{size:10,color:P.red});
      ro.set(0,S.fmt(m.osm,0)); ro.set(1,S.fmt(m.ton,0)); ro.set(2,m.V>=9?"∞":S.fmt(m.V,2)); ro.set(3,ver);
      nt.set(ur.value>0&&tm.value==="imm"?"Juste après l'immersion l'urée n'est pas encore entrée : l'eau suit l'osmolarité TOTALE. Passe à « À l'équilibre » pour voir l'effet de l'entrée d'urée.":"Ligne rouge : intérieur du globule rouge, ≈ 300 mOsm/L de solutés non pénétrants (modèle de l'osmomètre idéal : V = 300/tonicité ; lyse indicative à V > 1,5 V₀).",ver==="isotonique"?"ok":"warn");
    }
    function preset(a,b,d){ na.set(a); gl.set(b); ur.set(d); }
    k.button("Sérum physiologique",function(){ preset(154,0,0); },true);
    k.button("Eau pure",function(){ preset(0,0,0); });
    k.button("NaCl concentré",function(){ preset(300,0,0); });
    k.button("Urée 300 (piège)",function(){ preset(0,0,300); });
    k.draw(function(){ frame(0); });
    var lp=k.loop(function(dt){ frame(dt); }); lp.play();
    k.note("Modèle d'osmomètre idéal : NaCl dissocié (i = 2), pas de coefficient osmotique, pas de volume non osmotique. Le glucose est supposé non pénétrant par simplification (il est en réalité transporté par GLUT1 puis métabolisé).","warn");
  }
});

SFA.sim({
  id:"ub-c03-transporteur-saturation", ch:"c03", tag:"Transports",
  titre:"Diffusion simple contre transporteur : saturation et compétition",
  resume:"Des transporteurs qui basculent un par un : quand ils sont tous occupés, le flux plafonne à Jmax ; un compétiteur leur vole la place.",
  but:"Augmente la concentration extérieure (curseur ou point du graphique) : les transporteurs se remplissent jusqu'à la saturation, tandis que la diffusion simple à travers les lipides reste proportionnelle. Ajoute un compétiteur (rouge) et observe Km apparent.",
  aRetenir:"Diffusion simple : J = k·C (droite, jamais saturée). Transport facilité (uniport, symport) : J = Jmax·C / (Km + C), saturable et spécifique ; Jmax = nombre de transporteurs × vitesse de cycle. Un compétiteur augmente Km apparent (Km·(1 + I/Ki)) sans changer Jmax. Un canal ou un transporteur facilité va dans le sens du gradient ; seul le transport actif (pompe) travaille CONTRE le gradient, au prix d'ATP (Na⁺/K⁺ : 3 Na⁺ sortent, 2 K⁺ entrent par ATP).",
  piege:"Le transport facilité est PASSIF : il n'utilise pas d'ATP et s'arrête à l'équilibre. Saturé ne veut pas dire actif.",
  build:function(k,S){
    var P=S.draw.palette, B=S.bio, c=k.canvas(590);
    var jm=k.slider("Jmax (nombre de transporteurs × vitesse)",20,200,5,100,"µmol/min");
    var km=k.slider("Km du transporteur",0.5,10,0.5,2,"mmol/L");
    var kd=k.slider("Constante de diffusion simple k",0,10,0.1,2,"µmol/min par mmol/L");
    var I=k.slider("Concentration du compétiteur I",0,20,0.5,0,"mmol/L");
    var Ki=k.slider("Ki du compétiteur",0.5,10,0.5,2,"mmol/L");
    var C=k.slider("Concentration extérieure C",0,20,0.5,5,"mmol/L");
    var ro=k.readouts(["Km apparent","Flux facilité","Flux diffusion simple","Transporteurs occupés par le substrat"]);
    var nt=k.note("","");
    var t=0, ax=null, drag=false, rnd=B.rng(9), car=[], out=[], inside=[], cross=[], cnt={f:0,d:0,t0:0,F:0,Dd:0};
    for(var q=0;q<70;q++) out.push({x:rnd(),y:rnd(),ph:rnd()*6.28});
    for(var n=0;n<6;n++) car.push({s:0,st:"vide",tm:rnd()*0.8,load:null});
    function M(){ var kma=km.value*(1+I.value/Ki.value), cv=C.value; return {kma:kma,jf:jm.value*cv/(kma+cv),jd:kd.value*cv,ths:(cv/km.value)/(1+cv/km.value+I.value/Ki.value),thi:(I.value/Ki.value)/(1+C.value/km.value+I.value/Ki.value)}; }
    var df=B.defi(k,function(n){ var id=n%3;
        if(id===0){ var ii=4+Math.floor(rnd()*7); I.set(ii); var F=Math.round(jm.value*(.35+.3*rnd())); return {id:0,F:F,txt:"compétiteur à "+ii+" mmol/L : règle C pour un flux facilité de "+F+" µmol/min (± 3 %)"}; }
        if(id===1) return {id:1,txt:"trouve la concentration C où diffusion simple et transporteur donnent le même flux (± 3 %)"};
        return {id:2,txt:"place C au demi-flux maximal (Jmax/2) : tu lis alors Km apparent (± 2 %)"}; },
      function(d){ var m=M(); if(d.id===0) return {ok:Math.abs(m.jf-d.F)<=0.03*d.F};
        if(d.id===1) return {ok:C.value>0&&m.jd>0&&Math.abs(m.jd-m.jf)<=0.03*m.jf};
        return {ok:Math.abs(m.jf-jm.value/2)<=0.02*jm.value/2}; });
    c.pointer(function(tp,p){ if(!ax) return; if(tp==="down") drag=ax.has(p,8);
      if((tp==="down"||tp==="drag")&&drag){ C.set(Math.round(Math.max(0,Math.min(20,ax.ix(p.x)))*2)/2); k.redraw(); } if(tp==="up") drag=false; });
    function carrier(x,y,s,w,h,load){
      var ctx=c.ctx, gt=8*(1-s)+2, gb=2+8*s;
      [-1,1].forEach(function(sg){ ctx.save(); ctx.beginPath(); ctx.moveTo(x+sg*gt/2,y-h/2); ctx.lineTo(x+sg*w/2,y-h/2+6); ctx.lineTo(x+sg*w/2,y+h/2-6); ctx.lineTo(x+sg*gb/2,y+h/2); ctx.closePath();
        var g=ctx.createLinearGradient(x-w/2,0,x+w/2,0); g.addColorStop(0,"#8f7bd8"); g.addColorStop(1,"#5b43b0"); ctx.fillStyle=g; ctx.fill(); ctx.strokeStyle="#3f2d86"; ctx.lineWidth=1.2; ctx.stroke(); ctx.restore(); });
      if(load) B.ball(c,x,y-h*.28+s*h*.56,5.5,load==="s"?P.green:P.red);
    }
    function frame(dt){
      t+=dt; var ctx=c.ctx, W=c.W, L=B.split(c,.5), D=L.d, m=M();
      c.clear(); B.bg(c,"#fbfdff","#eef3f9");
      var top=D.y+40, my=top+(D.h-40)*.5, mx0=D.x+8, mx1=D.x+D.w-8, ep=30;
      ctx.fillStyle="rgba(168,210,240,.25)"; ctx.fillRect(mx0,top,mx1-mx0,my-ep/2-top); ctx.fillStyle="rgba(190,230,205,.28)"; ctx.fillRect(mx0,my+ep/2,mx1-mx0,D.y+D.h-8-my-ep/2);
      S.draw.text(c,"extérieur",mx0+6,top+10,{size:10.5,color:P.acc,align:"left"}); S.draw.text(c,"cytoplasme",mx0+6,D.y+D.h-18,{size:10.5,color:P.green,align:"left"});
      var nC=car.length, gap=(mx1-mx0)/nC, cw=24, skips=car.map(function(_,i){ var x=mx0+gap*(i+.5); return [x-cw/2-2,x+cw/2+2]; });
      B.membrane(c,mx0,mx1,my,{ep:ep,step:12,skip:skips});
      /* transporteurs : cycle lier → basculer → libérer → revenir (durée visuelle ∝ 1/Jmax) */
      var cyc=Math.max(.35,1.6*100/jm.value);
      car.forEach(function(r,i){ var x=mx0+gap*(i+.5); r.tm+=dt;
        if(r.st==="vide"&&r.tm>cyc*.25){ r.tm=0; var u=rnd(); if(u<m.ths){ r.st="aller"; r.load="s"; } else if(u<m.ths+m.thi){ r.st="bloque"; r.load="i"; } }
        else if(r.st==="aller"){ r.s=Math.min(1,r.tm/(cyc*.35)); if(r.s>=1){ inside.push({x:x,y:my+ep/2+6,vy:12+rnd()*10,vx:(rnd()-.5)*14,a:1}); cnt.f++; r.load=null; r.st="retour"; r.tm=0; } }
        else if(r.st==="retour"){ r.s=Math.max(0,1-r.tm/(cyc*.35)); if(r.s<=0){ r.st="vide"; r.tm=0; } }
        else if(r.st==="bloque"&&r.tm>cyc*.9){ r.st="vide"; r.load=null; r.tm=0; }
        carrier(x,my,r.s,cw,ep+12,r.load); });
      /* diffusion simple à travers la bicouche */
      if(rnd()<dt*kd.value*C.value/8) cross.push({x:mx0+rnd()*(mx1-mx0),u:0});
      cross.forEach(function(q){ q.u+=dt*.7; B.ball(c,q.x,my-ep/2-8+q.u*(ep+16),3.6,"#6fbf8f"); if(q.u>=1){ inside.push({x:q.x,y:my+ep/2+8,vy:10,vx:(rnd()-.5)*10,a:1}); cnt.d++; } });
      cross=cross.filter(function(q){ return q.u<1; });
      inside.forEach(function(q){ q.x+=q.vx*dt; q.y+=q.vy*dt; q.a-=dt*.35; }); inside=inside.filter(function(q){ return q.a>0&&q.y<D.y+D.h-10; });
      inside.forEach(function(q){ ctx.save(); ctx.globalAlpha=Math.max(0,q.a); B.ball(c,q.x,q.y,4,P.green); ctx.restore(); });
      /* molécules extérieures : substrat (vert) et compétiteur (rouge) */
      var nS=Math.round(C.value/20*34), nI=Math.round(I.value/20*24);
      for(var j=0;j<nS+nI&&j<out.length;j++){ var o=out[j], x=mx0+8+((o.x+.02*Math.sin(t+o.ph))%1+1)%1*(mx1-mx0-16), y=top+22+((o.y+.03*Math.cos(t*.8+o.ph))%1+1)%1*(my-ep/2-top-34);
        B.ball(c,x,y,j<nS?4.6:4.2,j<nS?P.green:P.red); }
      if(t-cnt.t0>5){ cnt.F=cnt.f/(t-cnt.t0)*60; cnt.Dd=cnt.d/(t-cnt.t0)*60; cnt.f=0; cnt.d=0; cnt.t0=t; }
      S.draw.label(c,"occupés : "+S.fmt(m.ths*100,0)+" % (substrat) · "+S.fmt(m.thi*100,0)+" % (compétiteur)",mx0+(mx1-mx0)/2,my-ep/2-12,{color:P.violet,size:10});
      /* graphique J(C) */
      ax=B.axes(c,L.g,{frame:true,t:24,b:36,l:42,x0:0,x1:20,y0:0,y1:210,stepX:5,stepY:50,xl:"C extérieure (mmol/L)",yl:"flux (µmol/min)"});
      S.draw.fn(c,ax,function(x){ return kd.value*x; },"#6fbf8f",2,[5,4]);
      S.draw.fn(c,ax,function(x){ return jm.value*x/(km.value+x); },P.violet,I.value>0?1.4:2.6,I.value>0?[3,3]:null);
      if(I.value>0) S.draw.fn(c,ax,function(x){ return jm.value*x/(m.kma+x); },P.red,2.6);
      S.draw.line(c,ax.L,ax.Y(jm.value),ax.R,ax.Y(jm.value),P.ink,1,[3,4]); S.draw.text(c,"Jmax",ax.R-4,ax.Y(jm.value)-8,{size:10,color:P.ink,align:"right",halo:true});
      S.draw.line(c,ax.X(m.kma),ax.B,ax.X(m.kma),ax.Y(jm.value/2),P.amber,1.2,[4,3]); S.draw.text(c,"Km'",ax.X(m.kma),ax.B-8,{size:9.5,color:P.amber,halo:true});
      S.draw.dot(c,ax.X(C.value),ax.Y(m.jd),5,"#3f9d6a"); S.draw.dot(c,ax.X(C.value),ax.Y(m.jf),8,I.value>0?P.red:P.violet);
      S.draw.legend(c,[[P.violet,"transporteur"],[P.red,"avec compétiteur"],["#6fbf8f","diffusion simple",1]],ax.R-4,ax.T+18,{align:"right"});
      var d=df.banner(c,13);
      ro.set(0,S.fmt(m.kma,2)+" mmol/L"); ro.set(1,S.fmt(m.jf,1)+" µmol/min"); ro.set(2,S.fmt(m.jd,1)+" µmol/min"); ro.set(3,S.fmt(m.ths*100,0)+" %");
      nt.set((d&&d.ok?"<b>Défi réussi.</b> ":"")+"Chaque transporteur bascule une molécule à la fois : quand presque tous sont occupés, ajouter du substrat n'accélère plus rien. Le compétiteur (rouge) occupe des transporteurs sans être transporté. Animation : vitesses de cycle ralenties ; occupations exactes (C/Km)/(1 + C/Km + I/Ki).",d&&d.ok?"ok":"ok");
    }
    k.draw(function(){ frame(0); });
    var lp=k.loop(function(dt){ frame(dt); }); lp.play();
  }
});

/* <v8 ub-c03-nernst> */
(function(){
var D = SFA.LX8;
/* membrane en coupe : bicouche, protéines, ions et voltmètre en volume, nuit comprise (vague 9) */
var M = SFA.MB9 = SFA.MB9 || (function(){
  var m = {}, TAU = 6.2832;
  m.rng = function(s){ return function(){ s = (s * 16807) % 2147483647; return s / 2147483647; }; };
  /* milieux : extérieur bleuté au-dessus de ym, cytoplasme crème dessous, dans la carte [x, y, w, h] */
  m.milieux = function(ctx, x, y, w, h, ym){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x + 1, y + 1, w - 2, h - 2, 11); ctx.clip();
      ctx.fillStyle = D.lin(ctx, 0, y, 0, ym, dk ? [[0, "#16283f"], [1, "#1c3a5a"]] : [[0, "#f1f7fd"], [1, "#d5e7f7"]]); ctx.fillRect(x, y, w, ym - y);
      ctx.fillStyle = D.lin(ctx, 0, ym, 0, y + h, dk ? [[0, "#40341f"], [1, "#262536"]] : [[0, "#f8ead2"], [1, "#fdf8ef"]]); ctx.fillRect(x, ym, w, y + h - ym); ctx.restore(); }); };
  /* bicouche de x0 à x1, têtes en ym ± ep / 2 ; skip = [[a, b], …] : place des protéines */
  m.bicouche = function(ctx, x0, x1, ym, ep, skip, T, r){ r = r || 6.6; var dk = D.dk(ctx), p = r * 2 + 0.8, n = Math.floor((x1 - x0) / p), q = (x1 - x0) / n, i, L = [], e = ep / 2;
    D.raw(ctx, function(){ ctx.fillStyle = dk ? "#4b3d22" : "#fbeecb"; skip.concat([[x1, x1]]).reduce(function(a, s){ if (s[0] > a) ctx.fillRect(a, ym - e, s[0] - a, ep); return s[1]; }, x0);
      for (i = 0; i < n; i++){ var x = x0 + (i + 0.5) * q; if (!skip.some(function(s){ return x > s[0] - r * 0.7 && x < s[1] + r * 0.7; })) L.push([x, 1.2 * Math.sin(x * 0.05 + T * 1.3)]); }
      ctx.strokeStyle = dk ? "#b8944a" : "#d3a247"; ctx.lineWidth = 1.7; ctx.lineCap = "round"; ctx.beginPath(); L.forEach(function(l, j){ [-1, 1].forEach(function(s){ var w = 1.5 * Math.sin(T * 2.1 + j * 1.7 + s); [-2.5, 2.5].forEach(function(d){ var xx = l[0] + d; ctx.moveTo(xx, ym + l[1] + s * (e - r * 0.6)); ctx.bezierCurveTo(xx + w, ym + l[1] + s * e * 0.62, xx - w, ym + l[1] + s * e * 0.34, xx + w * 0.7, ym + l[1] + s * 2); }); }); }); ctx.stroke();
      L.forEach(function(l){ [-1, 1].forEach(function(s){ var y = ym + l[1] + s * e; D.disc(ctx, l[0], y, r, dk ? "#8a6a2a" : "#b98524"); D.disc(ctx, l[0] - 0.3, y - 0.4, r - 1, dk ? "#d9b057" : "#edbf57"); D.disc(ctx, l[0] - r * 0.28, y - r * 0.32, r * 0.36, "rgba(255,255,255," + (dk ? 0.4 : 0.62) + ")"); }); }); }); };
  /* canal en coupe : deux lobes et un pore de largeur g (0 = fermé) ; w = demi-largeur, h = hauteur */
  m.canal = function(ctx, x, ym, w, h, g, col){ var dk = D.dk(ctx), c = dk ? D.shade(col, 0.12) : col; D.raw(ctx, function(){ var t = ym - h / 2, b = ym + h / 2, f = w * 0.24;
      ctx.fillStyle = D.lin(ctx, x - w, 0, x + w, 0, [[0, D.shade(c, -0.5)], [0.5, dk ? D.shade(c, -0.62) : D.shade(c, 0.62)], [1, D.shade(c, -0.5)]]); D.rr(ctx, x - w + 4, t + 6, 2 * w - 8, h - 12, 6); ctx.fill();
      [-1, 1].forEach(function(s){ function X(v){ return x + s * v; } var a = g / 2; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(40,30,10,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; }
        ctx.beginPath(); ctx.moveTo(X(a + f), t + 3); ctx.quadraticCurveTo(X(a + f + 4), t, X(a + f + 7), t); ctx.lineTo(X(w - 8), t); ctx.quadraticCurveTo(X(w), t, X(w), t + 9); ctx.bezierCurveTo(X(w - 3), ym - h * 0.16, X(w - 3), ym + h * 0.16, X(w), b - 9); ctx.quadraticCurveTo(X(w), b, X(w - 8), b); ctx.lineTo(X(a + f + 7), b); ctx.quadraticCurveTo(X(a + f + 4), b, X(a + f), b - 3);
        ctx.bezierCurveTo(X(a), ym + h * 0.24, X(a), ym + h * 0.12, X(a), ym); ctx.bezierCurveTo(X(a), ym - h * 0.12, X(a), ym - h * 0.24, X(a + f), t + 3); ctx.closePath();
        ctx.fillStyle = D.lin(ctx, x + (s < 0 ? -w : a), 0, x + (s < 0 ? -a : w), 0, [[0, D.shade(c, s < 0 ? -0.1 : 0.12)], [0.36, D.shade(c, 0.46)], [1, D.shade(c, -0.26)]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = D.shade(c, dk ? 0.3 : -0.42); ctx.lineWidth = 1.3; ctx.stroke(); }); }); };
  /* transporteur à accès alterné : s = 0 ouvert vers l'extérieur, 1 ouvert vers l'intérieur ; w = demi-largeur, h = hauteur, g = largeur du site */
  m.porteur = function(ctx, x, ym, w, h, s, col, g){ var dk = D.dk(ctx), c = dk ? D.shade(col, 0.12) : col, t = ym - h / 2, b = ym + h / 2, gt = 2 + (g * 1.45) * (1 - D.clamp(s * 1.9, 0, 1)), gb = 2 + (g * 1.45) * (1 - D.clamp((1 - s) * 1.9, 0, 1)), k = h * 0.17; D.raw(ctx, function(){
      ctx.fillStyle = D.lin(ctx, x - w, 0, x + w, 0, [[0, D.shade(c, -0.5)], [0.5, dk ? D.shade(c, -0.66) : D.shade(c, 0.66)], [1, D.shade(c, -0.5)]]); D.rr(ctx, x - w + 4, t + 5, 2 * w - 8, h - 10, 6); ctx.fill();
      [-1, 1].forEach(function(z){ function X(v){ return x + z * v; } ctx.save(); if (!dk){ ctx.shadowColor = "rgba(40,30,80,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; }
        ctx.beginPath(); ctx.moveTo(X(gt / 2 + 2), t); ctx.lineTo(X(w - 9), t + 2); ctx.quadraticCurveTo(X(w), t + 3, X(w), t + 13); ctx.bezierCurveTo(X(w - 3), ym - h * 0.15, X(w - 3), ym + h * 0.15, X(w), b - 13); ctx.quadraticCurveTo(X(w), b - 3, X(w - 9), b - 2); ctx.lineTo(X(gb / 2 + 2), b); ctx.quadraticCurveTo(X(gb / 2), b, X(gb / 2), b - 3); ctx.bezierCurveTo(X(gb / 2), b - k, X(g / 2), ym + k, X(g / 2), ym); ctx.bezierCurveTo(X(g / 2), ym - k, X(gt / 2), t + k, X(gt / 2), t + 3); ctx.quadraticCurveTo(X(gt / 2), t, X(gt / 2 + 2), t); ctx.closePath();
        ctx.fillStyle = D.lin(ctx, x + (z < 0 ? -w : 0), 0, x + (z < 0 ? 0 : w), 0, [[0, D.shade(c, z < 0 ? -0.1 : 0.14)], [0.38, D.shade(c, 0.44)], [1, D.shade(c, -0.24)]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = D.shade(c, dk ? 0.34 : -0.42); ctx.lineWidth = 1.3; ctx.stroke(); }); }); };
  /* bille en volume ; o = {l: étiquette, s: corps, al: opacité} */
  m.bille = function(ctx, x, y, r, col, o){ o = o || {}; if (o.al != null && o.al <= 0.01) return; var c = D.dk(ctx) ? D.shade(col, 0.1) : col; D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al;
      ctx.fillStyle = D.rad(ctx, x - r * 0.36, y - r * 0.42, r * 0.08, r * 1.12, [[0, D.shade(c, 0.58)], [0.45, D.shade(c, 0.04)], [1, D.shade(c, -0.34)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      if (o.l) D.T(ctx, o.l, x, y + 0.5, {s: o.s || 12, w: 800, c: "#ffffff"}); ctx.restore(); }); };
  /* charge portée par la membrane */
  m.charge = function(ctx, x, y, pos, al){ if (al <= 0.01) return; var col = pos ? D.RED : D.BLUE; ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ D.disc(ctx, x, y, 7.6, D.dk(ctx) ? "#16243a" : "#ffffff"); }); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 7.6, 0, TAU); ctx.stroke(); D.line(ctx, [[x - 3.9, y], [x + 3.9, y]], col, 2.2); if (pos) D.line(ctx, [[x, y - 3.9], [x, y + 3.9]], col, 2.2); ctx.restore(); };
  /* voltmètre posé sur la membrane, une électrode de chaque côté ; (x, y) = centre */
  m.volt = function(ctx, x, y, w, h, txt, dy){ D.raw(ctx, function(){ var dk = D.dk(ctx), e = dk ? "#9fb0c8" : "#47566b"; [-1, 1].forEach(function(s){ var c = s < 0 ? (dk ? "#7f8da3" : "#2b3646") : D.nt(ctx, D.RED), xx = x + s * w * 0.2; D.line(ctx, [[xx, y + s * h * 0.4], [xx, y + s * (h / 2 + dy - 12)]], c, 2.6); D.rr(ctx, xx - 3.2, y + s * (h / 2 + dy - 6) - 9, 6.4, 18, 3.2); ctx.fillStyle = D.lin(ctx, xx - 3, 0, xx + 3, 0, [[0, "#8796ab"], [0.4, "#eef3f9"], [1, "#77869c"]]); ctx.fill(); ctx.strokeStyle = e; ctx.lineWidth = 1; ctx.stroke(); });
      ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(20,35,60,.3)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; D.rr(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.fillStyle = D.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, "#53627a"], [1, "#2f3b4e"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#8fa2bf" : "#253041"; ctx.lineWidth = 1.2; ctx.stroke();
      D.T(ctx, "Vm", x - w / 2 + 10, y - h / 2 + 12, {s: 12.5, w: 800, c: "#dfe7f2", a: "left"}); D.T(ctx, "mV", x + w / 2 - 10, y - h / 2 + 12, {s: 12.5, w: 800, c: "#dfe7f2", a: "right"}); D.rr(ctx, x - w / 2 + 7, y - h / 2 + 21, w - 14, h - 28, 5); ctx.fillStyle = "#dcebd9"; ctx.fill(); ctx.strokeStyle = "#1e2836"; ctx.lineWidth = 1; ctx.stroke(); var ss = Math.min(24, h * 0.4); ss *= Math.min(1, (w - 24) / D.tw(ctx, txt, ss, 800)); D.T(ctx, txt, x, y + 7.5, {s: ss, w: 800, c: "#14301f"}); }); };
  /* places régulières et mélangées dans [x0, y0, x1, y1], hors des rectangles excl */
  m.places = function(R, excl, pas, seed){ var rnd = m.rng(seed), L = [], nx = Math.max(1, Math.floor((R[2] - R[0]) / pas)), ny = Math.max(1, 1 + Math.floor((R[3] - R[1]) / (pas * 0.9))), i, j; for (j = 0; j < ny; j++) for (i = 0; i < nx; i++){ var x = R[0] + (i + (j % 2 ? 0.72 : 0.28)) * (R[2] - R[0]) / nx, y = ny < 2 ? (R[1] + R[3]) / 2 : R[1] + j * (R[3] - R[1]) / (ny - 1); if (!excl.some(function(e){ return x > e[0] && x < e[2] && y > e[1] && y < e[3]; })) L.push([x, y, rnd() * TAU, 0.6 + rnd() * 0.7]); }
    for (i = L.length - 1; i > 0; i--){ j = Math.floor(rnd() * (i + 1)); var t = L[i]; L[i] = L[j]; L[j] = t; } return L; };
  m.vague = function(p, T, a){ return [p[0] + a * Math.sin(T * 0.9 * p[3] + p[2]), p[1] + a * 0.8 * Math.cos(T * 0.75 * p[3] + p[2] * 1.7)]; };
  return m;
})();
/* refonte vague 9 (01/01/2027) : un grand canal dans la membrane, le voltmètre, les deux forces ; sur le graphe, le point Vm tombe sur la droite de Nernst */
/* ion : nom, charge, [X] intérieur, [X] extérieur (mmol/L), couleur, rayon et corps de l'étiquette */
var ION = {K: ["K⁺", 1, 140, 5, "#c26a0c", 10.8, 12.2], Na: ["Na⁺", 1, 12, 145, "#2f7fd1", 12, 12], Cl: ["Cl⁻", -1, 10, 110, "#24775a", 11, 12.2], Ca: ["Ca²⁺", 2, 1e-4, 2, "#6236c4", 12.4, 11.2]}, CH = "#0b7285";
SFA.sim({
  id: "ub-c03-nernst", ch: "c03", tag: "Potentiel d'équilibre",
  titre: "Équation de Nernst : le potentiel d'équilibre de K⁺, Na⁺, Cl⁻, Ca²⁺",
  resume: "Le K⁺ fuit selon son gradient, l'intérieur devient négatif, le champ électrique le retient : le voltmètre se fige à E = (RT/zF)·ln([X]ₒ/[X]ᵢ).",
  but: "Un seul ion peut passer. Regarde le voltmètre et la flèche du champ électrique jusqu'à l'équilibre, puis attrape le point du graphe : vers la droite ou la gauche, tu changes [X] à l'extérieur ; en mode « Vm imposé », tu le déplaces aussi vers le haut ou le bas et tu compares avec E.",
  aRetenir: "À 37 °C : E = (61,5 mV / z)·log₁₀([X]ₒ/[X]ᵢ). Valeurs usuelles (neurone) : E(K⁺) ≈ −89 mV, E(Na⁺) ≈ +67 mV, E(Cl⁻) ≈ −64 mV, E(Ca²⁺) ≈ +132 mV. À l'équilibre, la force chimique (gradient) et la force électrique (Vm) se compensent. Un ion circule si Vm ≠ E : le flux net est sortant si z(Vm − E) > 0, entrant si z(Vm − E) < 0. Pont : chimie ch. 14, pile de concentration (Nernst).",
  piege: "Le signe de E dépend de z : pour un anion, il faut inverser le rapport (ou changer le signe). À l'équilibre électrochimique (Vm = E), il y a des flux, mais ils sont égaux et opposés (flux net nul). Les concentrations ne changent pratiquement pas : il suffit d'un tout petit nombre d'ions pour charger la membrane.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), TF = 27, G = {}, st = {V: 0, T: 0, op: 1, fly: [], acc: 0, bal: 0, y0: -160, y1: 20, drag: false, lin: 1, pt: 1, tr: null, wait: 0};
    var ion = k.seg("Ion", [["K", "K⁺"], ["Na", "Na⁺"], ["Cl", "Cl⁻"], ["Ca", "Ca²⁺"]], "K", function(){ stop(); st.V = 0; st.fly = []; st.y0 = st.y1 = null; });
    var md = k.seg("Potentiel de membrane", [["free", "Libre (seul cet ion passe)"], ["clamp", "Vm imposé"]], "free", function(){ stop(); });
    var fo = k.slider("Facteur sur [X] extérieur", 0.1, 10, 0.1, 1, "×", stop), fi = k.slider("Facteur sur [X] intérieur", 0.1, 10, 0.1, 1, "×", stop), Te = k.slider("Température", 20, 42, 1, 37, "°C", stop);
    var vm = k.slider("Vm imposé (mode « Vm imposé »)", -100, 60, 1, -70, "mV", function(){ stop(); md.set("clamp"); });
    var demo = D.demo(k, start), ro = k.readouts(["[X] intérieur / extérieur (mmol/L)", "E", "Vm − E", "Flux net"]), nt = D.note(k);
    function stop(){ demo.stop(); st.op = 1; st.lin = 1; st.pt = 1; st.tr = null; }
    function start(){ ion.set("K"); md.set("free"); fo.set(1); fi.set(1); Te.set(37); st.fly = []; st.acc = 0; st.y0 = st.y1 = null; drive(0); }
    function mod(){ var d = ION[ion.value], z = d[1], Ci = d[2] * fi.value, Co = d[3] * fo.value, R = 8.314 * (Te.value + 273.15) / 96485 * 1000; return {d: d, n: d[0], z: z, Ci: Ci, Co: Co, R: R, E: R / z * Math.log(Co / Ci)}; }
    /* ---- démo : tout se déduit de t ---- */
    function drive(t){ var e1 = 1 - Math.pow(1 - D.u(t, 1.8, 10.6), 1.9), x = D.ease(D.u(t, 15.2, 17.6)); fo.set(Math.pow(10, x)); var s = mod(), E1 = s.R * Math.log(5 / 140);
      st.op = D.ease(D.u(t, 1.3, 1.9)); st.V = t < 14 ? E1 * e1 : D.lerp(E1, s.E, D.ease(D.u(t, 15.4, 19.2))) ; st.pt = D.u(t, 10.8, 11.3); st.lin = D.u(t, 22.6, 23.6); st.tr = t < 15.2 ? null : fo.value; }
    function titre(t){ return D.titre(t, [[0, "Le K⁺ va-t-il sortir sans fin ?", ["il est 28 fois plus concentré dans la cellule", "28 fois plus concentré dedans"]],
      [1.7, [["Le K⁺ sort", D.OTX], [" de la cellule", D.INK]], ["son gradient le pousse : 140 mmol/L dedans, 5 dehors", "140 mmol/L dedans, 5 dehors"]],
      [4.6, [["L'intérieur devient négatif", D.BLUE]], ["chaque K⁺ sorti laisse une charge − derrière lui", "chaque K⁺ sorti laisse une charge −"]],
      [7.6, [["Le champ électrique le retient", D.RED]], ["la flèche rouge grandit, la sortie ralentit", "la flèche rouge grandit"]],
      [10.8, [["Équilibre : Vm ≈ −89 mV", D.OTX]], ["autant de K⁺ sortent que rentrent : flux net nul", "autant de K⁺ sortent que rentrent"]],
      [15, "10 fois plus de K⁺ dehors ?", ["[K⁺] extérieur passe de 5 à 50 mmol/L", "de 5 à 50 mmol/L"]],
      [19.2, [["Équilibre : Vm ≈ −27,5 mV", D.OTX]], ["gradient plus faible : il faut moins de champ pour l'annuler", "gradient plus faible, champ plus faible"]],
      [22.6, [["Un facteur 10 vaut ≈ 61,5 mV", D.INK]], ["E = 61,5 · log([K⁺]_{o}/[K⁺]_{i}), à 37 °C"]]]); }
    function sg(v, d){ var r = +v.toFixed(d); return (r > 0 ? "+" : "") + D.fx(r, d); }
    function cc(v){ return v < 0.0095 ? (function(){ var e = Math.floor(Math.log10(v) + 1e-9); return D.nz(v / Math.pow(10, e), 1) + "·10^{" + String(e).replace("-", "−") + "}"; })() : D.nz(v, v < 1 ? 2 : 1); }
    function html(s){ return s.replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>"); }
    /* ---- gestes : le point du graphe ---- */
    c.pointer(function(tp, q){ var p = V.pt(q), a = G.ax; if (!a) return; var on = Math.hypot(p.x - G.px, p.y - G.py) < 24, dans = p.x > a.L - 8 && p.x < a.R + 8 && p.y > a.T - 8 && p.y < a.B + 8;
      if (tp === "move"){ c.cv.style.cursor = on ? "grab" : dans ? "pointer" : "default"; return; }
      if (tp === "down" && (on || dans)){ stop(); st.drag = true; }
      if ((tp === "down" || tp === "drag") && st.drag){ fo.set(D.clamp(Math.round(Math.pow(10, D.clamp(a.ix(p.x), -1, 1)) * 10) / 10, 0.1, 10)); if (md.value === "clamp") vm.set(Math.round(D.clamp(a.iy(p.y), -100, 60))); k.redraw(); }
      if (tp === "up") st.drag = false; });
    /* ---- ions qui traversent : un à un, dans le sens le plus en retard sur sa part du flux ---- */
    function flux(dt, s){ var u = s.z * (st.V - s.E) / s.R, po = 1 / (1 + Math.exp(-u)), R = 1.5 + 3.3 * Math.min(1, Math.abs(st.V - s.E) / 55);
      st.fly.forEach(function(f){ f.u += dt * 1.05; }); st.fly = st.fly.filter(function(f){ return f.u < 1; }); if (st.op < 0.9) return; st.acc += dt * R; if (st.acc < 1) return;
      var dir = st.bal + po >= 0.5 ? 1 : -1; if (st.fly.some(function(f){ return f.dir !== dir; })) return; st.bal = D.clamp(st.bal + po - (dir > 0 ? 1 : 0), -1, 1); st.acc = 0; st.fly.push({u: 0, dir: dir}); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), s = mod(), z = s.z, n = s.n, col = s.d[4], on = demo.on, t = demo.t, i, clamp = md.value === "clamp";
      var gap = st.V - s.E, eq = Math.abs(gap) < 0.5, sens = eq ? 0 : z * gap > 0 ? 1 : -1, Vt = D.fx(st.V, 0), Et = sg(s.E, 1) + " mV", su = on && t < 10.8 || on && t > 15 && t < 19.2;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1); }
      else if (clamp) D.head(ctx, W, [["Vm = " + sg(st.V, 0) + " mV : ", D.INK], [eq ? "flux net nul" : n + (sens > 0 ? " sort" : " entre"), eq ? D.GREEN : D.RED]], [eq ? "Vm = E : autant de " + n + " sortent que rentrent" : "E(" + n + ") ≈ " + Et + " ; écart Vm − E ≈ " + sg(gap, 1) + " mV", "E(" + n + ") ≈ " + Et], null, 1);
      else D.head(ctx, W, [["E(" + n + ") ≈ ", D.INK], [Et, col]], eq ? ["Vm = E : autant de " + n + " sortent que rentrent", "Vm = E : flux net nul"] : ["Vm = " + sg(st.V, 0) + " mV : " + n + (sens > 0 ? " sort" : " entre") + ", la membrane se charge", "Vm = " + sg(st.V, 0) + " mV : " + n + (sens > 0 ? " sort encore" : " entre encore")], null, 1);
      /* ---- membrane ---- */
      var y0 = 90, h0 = 312, ym = y0 + 156, ep = 42, X0 = 11, X1 = W - 11, hw = 34, hc = 78, vw = mob ? 92 : 112, vx = W - 22 - vw / 2, cx = Math.round((X0 + vx - vw / 2) * 0.5), f1 = ym - ep / 2 - 17, f2 = ym + ep / 2 + 17;
      D.card(ctx, 10, y0, W - 20, h0); M.milieux(ctx, 10, y0, W - 20, h0, ym); M.bicouche(ctx, X0, X1, ym, ep, [[cx - hw, cx + hw], [vx - vw / 2 + 4, vx + vw / 2 - 4]], st.T);
      /* populations : nombre de billes proportionnel à la concentration, une au moins */
      var key = W + n; if (G.key !== key){ G.key = key; var pas = s.d[5] * 2 + 4.6, ex = [[cx - 96, y0 + 48, cx + 96, ym], [cx - 24, 0, cx + 24, 999], [vx - vw * 0.2 - 18, ym - 72, vx - vw * 0.2 + 18, ym]], ex2 = [[cx - 92, ym, cx + 92, ym + 100], [cx - 24, 0, cx + 24, 999], [vx + vw * 0.2 - 18, ym, vx + vw * 0.2 + 18, ym + 72]]; G.o = M.places([24 + s.d[5] - 8, y0 + 46, W - 24 - s.d[5] + 8, f1 - 23], ex, pas, 11); G.i = M.places([24 + s.d[5] - 8, f2 + 23, W - 24 - s.d[5] + 8, y0 + h0 - 46], ex2, pas, 23); }
      var mx = Math.max(s.Ci, s.Co), NM = Math.min(20, G.o.length, G.i.length), no = Math.max(s.Co / mx < 0.002 ? 0 : 1, Math.round(NM * s.Co / mx)), ni = Math.max(s.Ci / mx < 0.002 ? 0 : 1, Math.round(NM * s.Ci / mx));
      if (!G.ao || G.ak !== n){ G.ak = n; G.ao = []; G.ai = []; for (i = 0; i < 20; i++){ G.ao.push(i < no ? 1 : 0); G.ai.push(i < ni ? 1 : 0); } }
      for (i = 0; i < 20; i++){ G.ao[i] += ((i < no ? 1 : 0) - G.ao[i]) * Math.min(1, dt * 5); G.ai[i] += ((i < ni ? 1 : 0) - G.ai[i]) * Math.min(1, dt * 5); [[G.o, G.ao], [G.i, G.ai]].forEach(function(z){ if (z[0][i] && z[1][i] > 0.02){ var w = M.vague(z[0][i], st.T, 3.2); M.bille(ctx, w[0], w[1], s.d[5] * (0.5 + 0.5 * z[1][i]), col, {l: n, s: s.d[6], al: z[1][i]}); } }); }
      D.fit(ctx, ["extérieur : " + cc(s.Co) + " mmol/L de " + n, "extérieur : " + cc(s.Co) + " mmol/L"], 24, y0 + 19, W - 46, {s: mob ? 14.5 : 16, w: 800, a: "left", c: D.BLUE}); D.fit(ctx, ["intérieur : " + cc(s.Ci) + " mmol/L de " + n, "intérieur : " + cc(s.Ci) + " mmol/L"], 24, y0 + h0 - 19, W - 46, {s: mob ? 14.5 : 16, w: 800, a: "left", c: D.OTX});
      /* charges le long des deux faces, nombre proportionnel à |Vm| */
      var P = [], xx; for (xx = X0 + 14; xx < vx - vw / 2 - 8; xx += 19.5) if (Math.abs(xx - cx) > hw + 27 || Math.abs(xx - cx) > hw + 8 && Math.abs(Math.abs(xx - cx) - 56) > 12) P.push(xx); P.sort(function(a, b){ return Math.abs(a - cx) - Math.abs(b - cx); });
      var nq = Math.min(1, Math.abs(st.V) / 90) * P.length; P.forEach(function(x, j){ var al = D.clamp(nq - j, 0, 1); M.charge(ctx, x, f1, st.V < 0, al); M.charge(ctx, x, f2, st.V > 0, al); });
      /* ions dans le pore, derrière les lobes du canal */
      M.canal(ctx, cx, ym, hw, hc, 3 + 23 * st.op, col); st.fly.forEach(function(f){ var v = f.u < 0.5 ? D.ease(f.u) : D.ease(f.u), y = ym + f.dir * (78 - 156 * v); M.bille(ctx, cx, y, s.d[5], col, {l: n, s: s.d[6], al: Math.min(1, f.u * 6, (1 - f.u) * 6)}); });
      /* les deux forces qui agissent sur l'ion, à la même échelle */
      var Fc = s.R * Math.log(s.Ci / s.Co), Fe = z * st.V, sc = 72 / Math.max(72, Math.abs(Fc), Math.abs(Fe)); [[Fc, cx - 56, CH, "gradient"], [Fe, cx + 56, D.RED, "champ"]].forEach(function(f, j){ var L = f[0] * sc; if (Math.abs(L) < 4) return; var sgn = L > 0 ? 1 : -1, y1 = ym - L; L = Math.abs(L); D.raw(ctx, function(){ D.line(ctx, [[f[1], ym], [f[1], y1 + sgn * 2]], dk ? "#16243a" : "#ffffff", 10); D.disc(ctx, f[1], ym, 7, dk ? "#16243a" : "#ffffff"); }); D.disc(ctx, f[1], ym, 4.6, f[2]); D.arrow(ctx, f[1], ym, f[1], y1, f[2], 5, 15);
        if (L > 12) D.T(ctx, f[3], f[1], ym - sgn * Math.max(L + 11, ep / 2 + 39), {s: 14, w: 800, c: f[2], halo: true}); });
      M.volt(ctx, vx, ym, vw, 66, sg(st.V, eq && !su ? 1 : 0), 34);
      /* ---- graphe : E en fonction de [X] extérieur, le point est à Vm ---- */
      var b0 = s.d[3], yA = y0 + h0 + 8, E = function(x){ return s.R / z * Math.log(b0 * Math.pow(10, x) / s.Ci); }, lo = Math.min(0, E(-1), E(1), clamp ? -100 : 0), hi = Math.max(0, E(-1), E(1), clamp ? 60 : 0); lo = lo < 0 ? Math.floor((lo - 14) / 20) * 20 : -40; hi = hi > 0 ? Math.ceil((hi + 24) / 20) * 20 : 40;
      if (st.y0 == null){ st.y0 = lo; st.y1 = hi; } var e = Math.min(1, dt * 7); st.y0 += (lo - st.y0) * e; st.y1 += (hi - st.y1) * e; if (Math.abs(st.y0 - lo) + Math.abs(st.y1 - hi) < 0.5){ st.y0 = lo; st.y1 = hi; }
      D.card(ctx, 10, yA, W - 20, 610 - yA); D.fit(ctx, ["potentiel (mV) selon [" + n + "] extérieur (mmol/L, échelle log)", "mV selon [" + n + "] extérieur (mmol/L, éch. log)"], 22, yA + 16, W - 44, {s: 13.5, w: 800, a: "left"});
      var xt = [], yt = [], m, q, pv = hi - lo > 190 ? 50 : 40; for (q = -3; q < 5; q++) [1, 2, 5].forEach(function(g){ var v = Math.log10(g * Math.pow(10, q) / b0); if (v > -1.001 && v < 1.001) xt.push([v, D.nz(g * Math.pow(10, q), 2)]); }); for (m = -400; m <= 400; m += pv) if (m >= st.y0 - 0.1 && m <= st.y1 + 0.1) yt.push([m, D.fx(m, 0)]);
      var a = G.ax = D.plot(ctx, {L: 56, R: W - 26, T: yA + 34, B: 610 - 26, x0: -1, x1: 1, y0: st.y0, y1: st.y1, xt: xt, yt: yt}), px = a.X(Math.log10(fo.value)), py = a.Y(st.V), pe = a.Y(s.E), pts = [], up = z > 0; G.px = px; G.py = py;
      D.raw(ctx, function(){ D.line(ctx, [[a.L, a.Y(0)], [a.R, a.Y(0)]], dk ? "#5b6f92" : "#9aa8ba", 1.4); });
      if (st.lin > 0){ ctx.save(); ctx.globalAlpha = st.lin; D.line(ctx, [[a.L, a.Y(E(-1))], [a.R, a.Y(E(1))]], col, 3.4); ctx.restore(); }
      if (st.tr) D.line(ctx, [[a.X(0), a.Y(E(0))], [px, a.Y(E(Math.log10(fo.value)))]], col, 3.4);
      if (on && t > 22.6){ var u = D.ease(D.u(t, 22.8, 24)), x0 = a.X(0), y5 = a.Y(E(0)), y6 = a.Y(s.E); D.line(ctx, [[x0, y5], [D.lerp(x0, px, Math.min(1, u * 2)), y5]], D.INK, 2, [5, 4]); if (u > 0.5) D.arrow(ctx, px, y5, px, D.lerp(y5, y6 + 9, u * 2 - 1), D.INK, 2.4, 10); ctx.save(); ctx.globalAlpha = D.u(t, 23.4, 24); D.T(ctx, "× 10", (x0 + px) / 2, y5 + 12, {s: 14, w: 800}); D.T(ctx, "+61,5 mV", px - 8, (y5 + y6) / 2 + 9, {s: 14, w: 800, a: "right", halo: true}); D.disc(ctx, x0, y5, 5, col); ctx.restore(); }
      if (on && t < 15.2 || !eq){ D.line(ctx, [[px, a.Y(on && t < 15.2 ? 0 : s.E)], [px, py]], D.RED, 2.4, [5, 4]); }
      if (st.pt > 0 && !(on && t > 15.2 && t < 19.2)){ ctx.save(); ctx.globalAlpha = st.pt; D.disc(ctx, px, pe, 4.5, col); ctx.restore(); }
      D.appel(ctx, px, py, 9, D.RED, st.T); D.dot(ctx, px, py, D.RED, 8.5);
      /* étiquette du point : du côté libre de la droite */
      var ec = pe - py, hors = Math.abs(ec) > 7, rt = px < (a.L + a.R) / 2 + 20, chute = on && t < 15.2, bas = chute || (hors ? ec < 0 : rt === up), lb = eq && !su ? "Vm = E ≈ " + sg(s.E, 1) + " mV" : "Vm = " + sg(st.V, 0) + " mV", yl, xl, lw = D.tw(ctx, lb, 15, 800);
      if (!chute && hors && bas !== (rt === up)){ yl = py + (bas ? 27 : -27); xl = rt ? Math.max(a.L + 6, px - 20) : Math.min(a.R, px + 20); } else { yl = py + (bas ? 19 : -19); xl = px + (rt ? 13 : -13); }
      var x1 = rt ? Math.min(xl, a.R - lw) : Math.max(xl - lw, a.L + 6); yl = D.clamp(yl, a.T + 10, a.B - 11); if (Math.abs(yl - py) < 16) x1 = rt ? px + 13 : px - 13 - lw; D.T(ctx, lb, x1, yl, {s: 15, w: 800, c: D.RED, a: "left", halo: true});
      /* sens du flux de part et d'autre de la droite, si la place est libre */
      if (!on) [[up, a.T + 11, "Vm > E : " + n + (z > 0 ? " sort" : " entre")], [!up, a.B - 11, "Vm < E : " + n + (z > 0 ? " entre" : " sort")]].forEach(function(f){ var w = D.tw(ctx, f[2], 13.5, 800), xa = f[0] ? a.L + 10 : a.R - 10 - w; if (Math.abs(f[1] - yl) < 19 && xa < x1 + lw + 6 && xa + w > x1 - 6) return; if (Math.abs(f[1] - py) < 21 && xa < px + 15 && xa + w > px - 15) return; D.T(ctx, f[2], xa, f[1], {s: 13.5, w: 800, c: D.MUT, a: "left", halo: true}); });
      V.end();
      ro.set(0, html(cc(s.Ci) + " / " + cc(s.Co))); ro.set(1, su ? "?" : Et); ro.set(2, su ? "?" : sg(gap, 1) + " mV"); ro.set(3, st.op < 0.9 ? "canal fermé" : eq ? n + " : nul" : n + " : " + (sens > 0 ? "sortant" : "entrant"));
      if (su || on && t < 15) nt("Flèches sur le canal : force chimique (gradient) et force électrique (champ), à la même échelle. Le nombre de billes suit la concentration ; le passage des ions est très ralenti."); else { var rr = Math.exp(z * gap / s.R); nt("Rapport flux sortant / flux entrant = exp[zF(Vm − E)/RT] ≈ " + (rr >= 1000 || rr < 0.01 ? S.sci(rr, 1) : D.nz(rr, 2)) + ". Concentrations de départ typiques (mmol/L, int./ext.) : K⁺ 140/5 ; Na⁺ 12/145 ; Cl⁻ 10/110 ; Ca²⁺ libre 0,0001/2. Billes : au moins une par côté, sauf si la concentration est plus de 500 fois plus faible.", eq ? "ok" : ""); }
    }
    start(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = Math.min(0.1, tick()); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else { var s = mod(); if (md.value === "clamp") st.V += (vm.value - st.V) * Math.min(1, dt * 14); else st.V += (s.E - st.V) * Math.min(1, dt * 1.5); if (Math.abs(st.V - (md.value === "clamp" ? vm.value : s.E)) < 0.15) st.V = md.value === "clamp" ? vm.value : s.E; } flux(dt, mod()); render(dt); }).play();
  }
});
})();
/* </v8 ub-c03-nernst> */

/* <v8 ub-c03-goldman> */
(function(){
var D = SFA.LX8;
/* membrane en coupe : bicouche, protéines, ions et voltmètre en volume, nuit comprise (vague 9) */
var M = SFA.MB9 = SFA.MB9 || (function(){
  var m = {}, TAU = 6.2832;
  m.rng = function(s){ return function(){ s = (s * 16807) % 2147483647; return s / 2147483647; }; };
  /* milieux : extérieur bleuté au-dessus de ym, cytoplasme crème dessous, dans la carte [x, y, w, h] */
  m.milieux = function(ctx, x, y, w, h, ym){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x + 1, y + 1, w - 2, h - 2, 11); ctx.clip();
      ctx.fillStyle = D.lin(ctx, 0, y, 0, ym, dk ? [[0, "#16283f"], [1, "#1c3a5a"]] : [[0, "#f1f7fd"], [1, "#d5e7f7"]]); ctx.fillRect(x, y, w, ym - y);
      ctx.fillStyle = D.lin(ctx, 0, ym, 0, y + h, dk ? [[0, "#40341f"], [1, "#262536"]] : [[0, "#f8ead2"], [1, "#fdf8ef"]]); ctx.fillRect(x, ym, w, y + h - ym); ctx.restore(); }); };
  /* bicouche de x0 à x1, têtes en ym ± ep / 2 ; skip = [[a, b], …] : place des protéines */
  m.bicouche = function(ctx, x0, x1, ym, ep, skip, T, r){ r = r || 6.6; var dk = D.dk(ctx), p = r * 2 + 0.8, n = Math.floor((x1 - x0) / p), q = (x1 - x0) / n, i, L = [], e = ep / 2;
    D.raw(ctx, function(){ ctx.fillStyle = dk ? "#4b3d22" : "#fbeecb"; skip.concat([[x1, x1]]).reduce(function(a, s){ if (s[0] > a) ctx.fillRect(a, ym - e, s[0] - a, ep); return s[1]; }, x0);
      for (i = 0; i < n; i++){ var x = x0 + (i + 0.5) * q; if (!skip.some(function(s){ return x > s[0] - r * 0.7 && x < s[1] + r * 0.7; })) L.push([x, 1.2 * Math.sin(x * 0.05 + T * 1.3)]); }
      ctx.strokeStyle = dk ? "#b8944a" : "#d3a247"; ctx.lineWidth = 1.7; ctx.lineCap = "round"; ctx.beginPath(); L.forEach(function(l, j){ [-1, 1].forEach(function(s){ var w = 1.5 * Math.sin(T * 2.1 + j * 1.7 + s); [-2.5, 2.5].forEach(function(d){ var xx = l[0] + d; ctx.moveTo(xx, ym + l[1] + s * (e - r * 0.6)); ctx.bezierCurveTo(xx + w, ym + l[1] + s * e * 0.62, xx - w, ym + l[1] + s * e * 0.34, xx + w * 0.7, ym + l[1] + s * 2); }); }); }); ctx.stroke();
      L.forEach(function(l){ [-1, 1].forEach(function(s){ var y = ym + l[1] + s * e; D.disc(ctx, l[0], y, r, dk ? "#8a6a2a" : "#b98524"); D.disc(ctx, l[0] - 0.3, y - 0.4, r - 1, dk ? "#d9b057" : "#edbf57"); D.disc(ctx, l[0] - r * 0.28, y - r * 0.32, r * 0.36, "rgba(255,255,255," + (dk ? 0.4 : 0.62) + ")"); }); }); }); };
  /* canal en coupe : deux lobes et un pore de largeur g (0 = fermé) ; w = demi-largeur, h = hauteur */
  m.canal = function(ctx, x, ym, w, h, g, col){ var dk = D.dk(ctx), c = dk ? D.shade(col, 0.12) : col; D.raw(ctx, function(){ var t = ym - h / 2, b = ym + h / 2, f = w * 0.24;
      ctx.fillStyle = D.lin(ctx, x - w, 0, x + w, 0, [[0, D.shade(c, -0.5)], [0.5, dk ? D.shade(c, -0.62) : D.shade(c, 0.62)], [1, D.shade(c, -0.5)]]); D.rr(ctx, x - w + 4, t + 6, 2 * w - 8, h - 12, 6); ctx.fill();
      [-1, 1].forEach(function(s){ function X(v){ return x + s * v; } var a = g / 2; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(40,30,10,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; }
        ctx.beginPath(); ctx.moveTo(X(a + f), t + 3); ctx.quadraticCurveTo(X(a + f + 4), t, X(a + f + 7), t); ctx.lineTo(X(w - 8), t); ctx.quadraticCurveTo(X(w), t, X(w), t + 9); ctx.bezierCurveTo(X(w - 3), ym - h * 0.16, X(w - 3), ym + h * 0.16, X(w), b - 9); ctx.quadraticCurveTo(X(w), b, X(w - 8), b); ctx.lineTo(X(a + f + 7), b); ctx.quadraticCurveTo(X(a + f + 4), b, X(a + f), b - 3);
        ctx.bezierCurveTo(X(a), ym + h * 0.24, X(a), ym + h * 0.12, X(a), ym); ctx.bezierCurveTo(X(a), ym - h * 0.12, X(a), ym - h * 0.24, X(a + f), t + 3); ctx.closePath();
        ctx.fillStyle = D.lin(ctx, x + (s < 0 ? -w : a), 0, x + (s < 0 ? -a : w), 0, [[0, D.shade(c, s < 0 ? -0.1 : 0.12)], [0.36, D.shade(c, 0.46)], [1, D.shade(c, -0.26)]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = D.shade(c, dk ? 0.3 : -0.42); ctx.lineWidth = 1.3; ctx.stroke(); }); }); };
  /* transporteur à accès alterné : s = 0 ouvert vers l'extérieur, 1 ouvert vers l'intérieur ; w = demi-largeur, h = hauteur, g = largeur du site */
  m.porteur = function(ctx, x, ym, w, h, s, col, g){ var dk = D.dk(ctx), c = dk ? D.shade(col, 0.12) : col, t = ym - h / 2, b = ym + h / 2, gt = 2 + (g * 1.45) * (1 - D.clamp(s * 1.9, 0, 1)), gb = 2 + (g * 1.45) * (1 - D.clamp((1 - s) * 1.9, 0, 1)), k = h * 0.17; D.raw(ctx, function(){
      ctx.fillStyle = D.lin(ctx, x - w, 0, x + w, 0, [[0, D.shade(c, -0.5)], [0.5, dk ? D.shade(c, -0.66) : D.shade(c, 0.66)], [1, D.shade(c, -0.5)]]); D.rr(ctx, x - w + 4, t + 5, 2 * w - 8, h - 10, 6); ctx.fill();
      [-1, 1].forEach(function(z){ function X(v){ return x + z * v; } ctx.save(); if (!dk){ ctx.shadowColor = "rgba(40,30,80,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; }
        ctx.beginPath(); ctx.moveTo(X(gt / 2 + 2), t); ctx.lineTo(X(w - 9), t + 2); ctx.quadraticCurveTo(X(w), t + 3, X(w), t + 13); ctx.bezierCurveTo(X(w - 3), ym - h * 0.15, X(w - 3), ym + h * 0.15, X(w), b - 13); ctx.quadraticCurveTo(X(w), b - 3, X(w - 9), b - 2); ctx.lineTo(X(gb / 2 + 2), b); ctx.quadraticCurveTo(X(gb / 2), b, X(gb / 2), b - 3); ctx.bezierCurveTo(X(gb / 2), b - k, X(g / 2), ym + k, X(g / 2), ym); ctx.bezierCurveTo(X(g / 2), ym - k, X(gt / 2), t + k, X(gt / 2), t + 3); ctx.quadraticCurveTo(X(gt / 2), t, X(gt / 2 + 2), t); ctx.closePath();
        ctx.fillStyle = D.lin(ctx, x + (z < 0 ? -w : 0), 0, x + (z < 0 ? 0 : w), 0, [[0, D.shade(c, z < 0 ? -0.1 : 0.14)], [0.38, D.shade(c, 0.44)], [1, D.shade(c, -0.24)]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = D.shade(c, dk ? 0.34 : -0.42); ctx.lineWidth = 1.3; ctx.stroke(); }); }); };
  /* bille en volume ; o = {l: étiquette, s: corps, al: opacité} */
  m.bille = function(ctx, x, y, r, col, o){ o = o || {}; if (o.al != null && o.al <= 0.01) return; var c = D.dk(ctx) ? D.shade(col, 0.1) : col; D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al;
      ctx.fillStyle = D.rad(ctx, x - r * 0.36, y - r * 0.42, r * 0.08, r * 1.12, [[0, D.shade(c, 0.58)], [0.45, D.shade(c, 0.04)], [1, D.shade(c, -0.34)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      if (o.l) D.T(ctx, o.l, x, y + 0.5, {s: o.s || 12, w: 800, c: "#ffffff"}); ctx.restore(); }); };
  /* charge portée par la membrane */
  m.charge = function(ctx, x, y, pos, al){ if (al <= 0.01) return; var col = pos ? D.RED : D.BLUE; ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ D.disc(ctx, x, y, 7.6, D.dk(ctx) ? "#16243a" : "#ffffff"); }); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 7.6, 0, TAU); ctx.stroke(); D.line(ctx, [[x - 3.9, y], [x + 3.9, y]], col, 2.2); if (pos) D.line(ctx, [[x, y - 3.9], [x, y + 3.9]], col, 2.2); ctx.restore(); };
  /* voltmètre posé sur la membrane, une électrode de chaque côté ; (x, y) = centre */
  m.volt = function(ctx, x, y, w, h, txt, dy){ D.raw(ctx, function(){ var dk = D.dk(ctx), e = dk ? "#9fb0c8" : "#47566b"; [-1, 1].forEach(function(s){ var c = s < 0 ? (dk ? "#7f8da3" : "#2b3646") : D.nt(ctx, D.RED), xx = x + s * w * 0.2; D.line(ctx, [[xx, y + s * h * 0.4], [xx, y + s * (h / 2 + dy - 12)]], c, 2.6); D.rr(ctx, xx - 3.2, y + s * (h / 2 + dy - 6) - 9, 6.4, 18, 3.2); ctx.fillStyle = D.lin(ctx, xx - 3, 0, xx + 3, 0, [[0, "#8796ab"], [0.4, "#eef3f9"], [1, "#77869c"]]); ctx.fill(); ctx.strokeStyle = e; ctx.lineWidth = 1; ctx.stroke(); });
      ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(20,35,60,.3)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; D.rr(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.fillStyle = D.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, "#53627a"], [1, "#2f3b4e"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#8fa2bf" : "#253041"; ctx.lineWidth = 1.2; ctx.stroke();
      D.T(ctx, "Vm", x - w / 2 + 10, y - h / 2 + 12, {s: 12.5, w: 800, c: "#dfe7f2", a: "left"}); D.T(ctx, "mV", x + w / 2 - 10, y - h / 2 + 12, {s: 12.5, w: 800, c: "#dfe7f2", a: "right"}); D.rr(ctx, x - w / 2 + 7, y - h / 2 + 21, w - 14, h - 28, 5); ctx.fillStyle = "#dcebd9"; ctx.fill(); ctx.strokeStyle = "#1e2836"; ctx.lineWidth = 1; ctx.stroke(); var ss = Math.min(24, h * 0.4); ss *= Math.min(1, (w - 24) / D.tw(ctx, txt, ss, 800)); D.T(ctx, txt, x, y + 7.5, {s: ss, w: 800, c: "#14301f"}); }); };
  /* places régulières et mélangées dans [x0, y0, x1, y1], hors des rectangles excl */
  m.places = function(R, excl, pas, seed){ var rnd = m.rng(seed), L = [], nx = Math.max(1, Math.floor((R[2] - R[0]) / pas)), ny = Math.max(1, 1 + Math.floor((R[3] - R[1]) / (pas * 0.9))), i, j; for (j = 0; j < ny; j++) for (i = 0; i < nx; i++){ var x = R[0] + (i + (j % 2 ? 0.72 : 0.28)) * (R[2] - R[0]) / nx, y = ny < 2 ? (R[1] + R[3]) / 2 : R[1] + j * (R[3] - R[1]) / (ny - 1); if (!excl.some(function(e){ return x > e[0] && x < e[2] && y > e[1] && y < e[3]; })) L.push([x, y, rnd() * TAU, 0.6 + rnd() * 0.7]); }
    for (i = L.length - 1; i > 0; i--){ j = Math.floor(rnd() * (i + 1)); var t = L[i]; L[i] = L[j]; L[j] = t; } return L; };
  m.vague = function(p, T, a){ return [p[0] + a * Math.sin(T * 0.9 * p[3] + p[2]), p[1] + a * 0.8 * Math.cos(T * 0.75 * p[3] + p[2] * 1.7)]; };
  return m;
})();
/* refonte vague 9 (01/01/2027) : trois canaux et la pompe dans une grande membrane ; sur le graphe, Vm se place entre E(K⁺) et E(Na⁺) selon pNa/pK */
var KI = 140, NI = 12, NO = 145, LI = 10, LO = 110, RF = 8.314 * 310.15 / 96485 * 1000, CK = "#c26a0c", CN = "#2f7fd1", CL = "#24775a", CP = "#6a4fc4";
function goldman(K, pn, pc){ return RF * Math.log((K + pn * NO + pc * LI) / (KI + pn * NI + pc * LO)); }
/* courant d'un ion (équation de flux de Goldman), positif quand des charges + sortent */
function courant(p, z, ci, co, V){ var u = z * V / RF; return Math.abs(u) < 1e-6 ? p * z * (ci - co) : p * z * u * (ci - co * Math.exp(-u)) / (1 - Math.exp(-u)); }
/* axe de pNa/pK : de 0 à 0,01 linéaire, puis logarithmique jusqu'à 31,6 */
function ax0(p){ return p <= 0.01 ? p / 0.01 * 0.1 : 0.1 + 0.9 * (Math.log10(p) + 2) / 3.5; }
function axi(x){ return x <= 0.1 ? Math.max(0, x) * 0.1 : Math.pow(10, (x - 0.1) / 0.9 * 3.5 - 2); }
SFA.sim({
  id: "ub-c03-goldman", ch: "c03", tag: "Potentiel de repos",
  titre: "Goldman : le potentiel de repos selon les perméabilités ioniques",
  resume: "K⁺ tire Vm vers −89 mV, Na⁺ vers +67 mV : Vm se place entre les deux, tout près de l'ion le plus perméable. Repos, pic du potentiel d'action, hyperkaliémie.",
  but: "Attrape le point du graphe, ou clique le canal Na⁺ pour l'ouvrir et le fermer : tu changes pNa/pK, et Vm glisse de E(K⁺) vers E(Na⁺). Change aussi [K⁺] extérieur et pCl. À tout moment, regarde les ions : au repos, la sortie de K⁺ compense exactement l'entrée de Na⁺.",
  aRetenir: "GHK à 37 °C : Vm = 61,5·log₁₀[(pK·Kₒ + pNa·Naₒ + pCl·Clᵢ) / (pK·Kᵢ + pNa·Naᵢ + pCl·Clₒ)]. Au repos pK ≫ pNa : Vm ≈ −69 mV, proche de E(K⁺) = −89 mV mais plus positif. Quand pNa/pK passe à ≈ 20 (canaux Na⁺ ouverts), Vm vire vers E(Na⁺) (≈ +67 mV) : phase ascendante du potentiel d'action. Hyperkaliémie : Kₒ augmente, E(K⁺) devient moins négatif : la cellule se dépolarise.",
  piege: "Vm au repos n'est PAS égal à E(K⁺) : un peu de Na⁺ entre en permanence (pNa/pK ≈ 0,04), compensé par la pompe Na⁺/K⁺. Le potentiel de repos n'est pas un équilibre, c'est un état stationnaire : courant net nul, mais flux de K⁺ et de Na⁺ non nuls.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), TF = 27, G = {}, st = {V: -69, T: 0, p: null, op: 1, fly: [], acc: [0, 0, 0], y0: -130, y1: 100, drag: false, pm: 99, go: null, cl: 0, pu: 0};
    var pn = k.slider("log₁₀(pNa/pK) : ouverture des canaux Na⁺", -2, 1.5, 0.05, -1.4, "", stop), pcl = k.slider("pCl/pK", 0, 1, 0.05, 0, "", stop), ko = k.slider("[K⁺] extérieur", 1, 40, 0.5, 5, "mmol/L", stop);
    function regle(a, b){ return function(){ stop(); st.go = a; ko.set(b); pcl.set(0); }; }
    k.button("Repos", regle(-1.4, 5)); k.button("Pic du PA", regle(1.3, 5)); k.button("Hyperkaliémie (10 mmol/L)", regle(-1.4, 10));
    var demo = D.demo(k, start), ro = k.readouts(["pNa/pK", "Vm", "E(K⁺) / E(Na⁺)", "Vm − E(K⁺)"]), nt = D.note(k);
    function stop(){ if (demo.on && st.p < 0.01) pn.set(-1.4); demo.stop(); st.p = null; st.op = 1; st.pm = 99; st.go = null; }
    function start(){ pcl.set(0); ko.set(5); st.fly = []; st.acc = [0, 0, 0]; st.go = null; st.pm = 0; st.cl = 0; drive(0); }
    function P(){ return st.p != null ? st.p : Math.pow(10, pn.value); }
    /* ---- démo : tout se déduit de t ---- */
    var PR = Math.pow(10, -1.4), PP = Math.pow(10, 1.3);
    function drive(t){ var x = D.lerp(0, ax0(PR), D.ease(D.u(t, 5.4, 8.4))); x = D.lerp(x, ax0(PP), D.ease(D.u(t, 16.3, 19.4))); x = D.lerp(x, ax0(PR), D.ease(D.u(t, 23.2, 25.2))); st.p = t < 5.4 ? 0 : axi(x); if (t >= 8.4 && t < 16.3 || t >= 25.2) st.p = PR; if (t >= 19.4 && t < 23.2) st.p = PP;
      pn.set(Math.log10(Math.max(0.01, st.p))); st.pm = Math.max(t < 0.1 ? 0 : st.pm, st.p); st.op = D.ease(D.u(t, 1.4, 1.9)); st.V = goldman(5, st.p, 0) * (1 - Math.pow(1 - D.u(t, 1.8, 4), 2)); }
    function titre(t){ return D.titre(t, [[0, "Qui fixe le potentiel de repos ?", ["K⁺ et Na⁺ tirent Vm en sens opposés"]],
      [1.6, [["K⁺ seul : ", D.INK], ["Vm → −89 mV", D.OTX]], ["seuls les canaux K⁺ sont ouverts : Vm rejoint E(K⁺)", "seuls les canaux K⁺ sont ouverts"]],
      [5.2, [["Un peu de Na⁺ entre", D.BLUE]], ["pNa/pK monte à 0,04 : Na⁺ passe 25 fois moins bien que K⁺", "pNa/pK monte à 0,04"]],
      [8.4, [["Repos : Vm ≈ −69 mV", D.RED]], ["sortie de K⁺ = entrée de Na⁺ : courant net nul", "sortie de K⁺ = entrée de Na⁺"]],
      [12.4, [["La pompe compense les fuites", "#6236c4"]], ["3 Na⁺ dehors, 2 K⁺ dedans, 1 ATP consommé", "3 Na⁺ dehors, 2 K⁺ dedans, 1 ATP"]],
      [16.1, [["Les canaux Na⁺ s'ouvrent", D.BLUE]], ["pNa/pK monte de 0,04 à 20, comme au pic du potentiel d'action", "pNa/pK monte de 0,04 à 20"]],
      [19.4, [["Pic : Vm ≈ +54 mV", D.RED]], ["Vm va vers E(Na⁺), l'ion devenu le plus perméable", "Vm va vers E(Na⁺), le plus perméable"]],
      [23, [["Vm suit l'ion le plus perméable", D.INK]], ["les canaux Na⁺ se ferment : Vm revient vers E(K⁺)", "canaux Na⁺ fermés : retour vers E(K⁺)"]]]); }
    function sg(v, d){ var r = +v.toFixed(d); return (r > 0 ? "+" : "") + D.fx(r, d); }
    function fp(p){ return p >= 9.95 ? D.fx(p, 0) : p >= 0.995 ? D.nz(p, 1) : p >= 0.0995 ? D.nz(p, 2) : D.nz(p, 2); }
    /* ---- gestes ---- */
    c.pointer(function(tp, q){ var p = V.pt(q), a = G.ax; if (!a) return; var on = Math.hypot(p.x - G.px, p.y - G.py) < 24, dans = p.x > a.L - 8 && p.x < a.R + 8 && p.y > a.T - 8 && p.y < a.B + 8, can = D.inBox(G.na, p, 3);
      if (tp === "move"){ c.cv.style.cursor = on ? "grab" : dans || can ? "pointer" : "default"; return; }
      if (tp === "down"){ if (on || dans){ stop(); st.drag = true; } else if (can){ var o = P(); stop(); st.go = o > 1 ? -1.4 : 1.3; } }
      if ((tp === "down" || tp === "drag") && st.drag){ pn.set(D.clamp(Math.round(Math.log10(Math.max(0.01, axi(D.clamp(a.ix(p.x), 0, 1)))) * 20) / 20, -2, 1.5)); k.redraw(); }
      if (tp === "up") st.drag = false; });
    /* pompe : position des ions et bascule au fil du cycle a (0 à 1) */
    function pompe(ctx, x, ym, w, h, a){ var s = a < 0.16 ? 1 : a < 0.38 ? 1 - D.ease(D.u(a, 0.16, 0.38)) : a < 0.64 ? 0 : a < 0.86 ? D.ease(D.u(a, 0.64, 0.86)) : 1, e = h / 2 + 24; M.porteur(ctx, x, ym, w, h, s, CP, 20);
      var y = a < 0.16 ? D.lerp(e, 0, D.ease(a / 0.16)) : a < 0.38 ? 0 : D.lerp(0, -e, D.ease(D.u(a, 0.38, 0.54))), al = Math.min(1, D.u(a, 0, 0.06), 1 - D.u(a, 0.48, 0.54)); [[-6, 5], [6, 5], [0, -5.5]].forEach(function(o){ M.bille(ctx, x + o[0], ym + y + o[1], 6, CN, {al: al}); });
      y = a < 0.64 ? D.lerp(-e, 0, D.ease(D.u(a, 0.5, 0.64))) : a < 0.86 ? 0 : D.lerp(0, e, D.ease(D.u(a, 0.86, 1))); al = Math.min(1, D.u(a, 0.5, 0.56), 1 - D.u(a, 0.95, 1)); [[0, 6], [0, -6]].forEach(function(o){ M.bille(ctx, x + o[0], ym + y + o[1], 6.4, CK, {al: al}); }); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, i, p = P(), pc = pcl.value, K = ko.value, Vb = goldman(K, p, pc), EK = RF * Math.log(K / KI), EN = RF * Math.log(NO / NI), EC = -RF * Math.log(LO / LI), Vi = st.V, fin = Math.abs(Vi - Vb) < 0.5;
      var iK = courant(1, 1, KI, K, Vi), iN = courant(p, 1, NI, NO, Vi), iC = courant(pc, -1, LI, LO, Vi);
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1); }
      else { var pr = p < 0.9 ? "K⁺" : p > 1.1 ? "Na⁺" : ""; D.head(ctx, W, [["Vm ≈ ", D.INK], [sg(Vb, 1) + " mV", D.RED]], [pr ? "pNa/pK ≈ " + fp(p) + " : " + pr + " est le plus perméable, Vm est " + (Math.abs(Vb - (p < 1 ? EK : EN)) < 32 ? "près de" : "tiré vers") + " E(" + pr + ")" : "pNa/pK ≈ 1 : Vm est entre E(K⁺) et E(Na⁺)", pr ? "pNa/pK ≈ " + fp(p) + " : Vm est tiré vers E(" + pr + ")" : "pNa/pK ≈ 1 : Vm est entre les deux"], null, 1); }
      /* ---- membrane ---- */
      var y0 = 90, h0 = 308, ym = y0 + 142, ep = 42, X0 = 11, X1 = W - 11, wi = X1 - X0, hw = mob ? 27 : 33, hc = 78, cl = st.cl, F = function(a, b){ return X0 + wi * D.lerp(a, b, D.ease(cl)); }, xK = F(0.175, 0.125), xN = F(0.5, 0.375), xC = F(0.66, 0.625), xP = F(0.825, 0.875), f1 = ym - ep / 2 - 17, f2 = ym + ep / 2 + 17, sk = [[xK - hw, xK + hw], [xN - hw, xN + hw]];
      if (cl > 0.5) sk.push([xC - hw, xC + hw]); sk.push([xP - hw, xP + hw]); D.card(ctx, 10, y0, W - 20, h0); M.milieux(ctx, 10, y0, W - 20, h0, ym); M.bicouche(ctx, X0, X1, ym, ep, sk, st.T);
      D.fit(ctx, ["extérieur (mmol/L) : Na⁺ 145, Cl⁻ 110, K⁺ " + D.nz(K, 1), "extérieur : Na⁺ 145, Cl⁻ 110, K⁺ " + D.nz(K, 1)], 24, y0 + 18, W - 46, {s: mob ? 14 : 15.5, w: 800, a: "left", c: D.BLUE}); D.fit(ctx, ["intérieur (mmol/L) : K⁺ 140, Na⁺ 12, Cl⁻ 10", "intérieur : K⁺ 140, Na⁺ 12, Cl⁻ 10"], 24, y0 + h0 - 17, W - 46, {s: mob ? 14 : 15.5, w: 800, a: "left", c: D.OTX});
      /* populations : une bille pour 18 mmol/L environ, une au moins */
      if (G.key !== W){ G.key = W; G.o = M.places([24, y0 + 43, W - 24, y0 + 43], [], 28, 5).concat(M.places([24, y0 + 69, W - 24, y0 + 69], [xK, xN, xP].map(function(x){ return [x - 20, 0, x + 20, 999]; }), 28, 7)); G.i = M.places([24, y0 + h0 - 44, W - 24, y0 + h0 - 44], [], 27, 9); }
      var nK = Math.max(1, Math.round(K / 18)), po = [], pi = []; for (i = 0; i < 8; i++) po.push(["Na⁺", CN, 11.6]); for (i = 0; i < 6; i++) po.push(["Cl⁻", CL, 10.8]); po.splice(3, 0, ["K⁺", CK, 10.8]); for (i = 1; i < nK; i++) po.splice(6 * i, 0, ["K⁺", CK, 10.8]); for (i = 0; i < 8; i++) pi.push(["K⁺", CK, 10.8]); pi.splice(2, 0, ["Na⁺", CN, 11.6]); pi.splice(6, 0, ["Cl⁻", CL, 10.8]);
      [[po, G.o], [pi, G.i]].forEach(function(z){ z[0].forEach(function(b, j){ var q = z[1][j]; if (q){ var w = M.vague(q, st.T, 2.2); M.bille(ctx, w[0], w[1], b[2], b[1], {l: b[0], s: 12.1}); } }); });
      /* charges sur les deux faces */
      var bord = sk.map(function(s){ return [s[0] - 9, s[1] + 9]; }), C = [], a0 = X0 + 4; bord.concat([[X1 - 4, 0]]).forEach(function(s){ var n = Math.floor((s[0] - a0) / 18.5), q; for (q = 0; q < n; q++) C.push(a0 + (q + 0.5) * (s[0] - a0) / n); a0 = s[1]; }); C.sort(function(a, b){ return (a * 7.3) % 1 - (b * 7.3) % 1; }); var nq = Math.min(1, Math.abs(Vi) / 70) * C.length; C.forEach(function(x, j){ var al = D.clamp(nq - j, 0, 1); M.charge(ctx, x, f1, Vi < 0, al); M.charge(ctx, x, f2, Vi > 0, al); });
      /* canaux, ions qui passent, pompe */
      var ou = D.clamp((Math.log10(Math.max(p, 1e-3)) + 2.6) / 3.2, 0, 1), oc = pc > 0 ? 0.35 + 0.65 * pc : 0; M.canal(ctx, xK, ym, hw, hc, 2 + 22 * st.op, CK); M.canal(ctx, xN, ym, hw, hc, 2 + 22 * ou, CN); if (cl > 0.5){ ctx.save(); ctx.globalAlpha = cl * 2 - 1; M.canal(ctx, xC, ym, hw, hc, 2 + 22 * oc, CL); ctx.restore(); } G.na = [xN - hw, ym - hc / 2, xN + hw, ym + hc / 2];
      st.fly.forEach(function(f){ var x = [xK, xN, xC][f.i], y = ym + f.dir * (64 - 128 * D.ease(f.u)); M.bille(ctx, x, y, f.i === 1 ? 11.2 : 10.6, [CK, CN, CL][f.i], {l: ["K⁺", "Na⁺", "Cl⁻"][f.i], s: 12, al: Math.min(1, f.u * 7, (1 - f.u) * 7)}); });
      pompe(ctx, xP, ym, hw, hc, st.pu % 1); if (on && t > 12.4 && t < 16){ ctx.save(); ctx.strokeStyle = "#6236c4"; ctx.globalAlpha = 0.5 + 0.4 * Math.sin(st.T * 5); ctx.lineWidth = 3; D.rr(ctx, xP - hw - 5, ym - hc / 2 - 5, hw * 2 + 10, hc + 10, 12); ctx.stroke(); ctx.restore(); }
      if (!on && !st.drag && p < 0.06){ var ur = (st.T * 0.8) % 1; ctx.save(); ctx.globalAlpha = 0.75 * (1 - ur); ctx.strokeStyle = CN; ctx.lineWidth = 2.6; D.rr(ctx, xN - hw - 2 - 6 * ur, ym - hc / 2 - 2 - 6 * ur, hw * 2 + 4 + 12 * ur, hc + 4 + 12 * ur, 12); ctx.stroke(); ctx.restore(); }
      var yt = ym + 84, ser = mob && cl > 0.5, sz = {s: ser ? 12.2 : 13.5}, tg = function(tx, x, col){ sz.c = col; D.tag(ctx, tx, x, yt, sz); }; tg(ser ? "pK 1" : "pK = 1", xK, D.OTX); tg("pNa " + (ser ? "" : p > 0 && Math.abs(p - +p.toFixed(2)) > 1e-9 ? "≈ " : "= ") + fp(p), xN, D.BLUE); if (cl > 0.5) tg("pCl " + (ser ? "" : "= ") + D.nz(pc, 2), xC, CL); tg("pompe", xP, "#6236c4");
      /* ---- graphe : Vm selon pNa/pK, entre E(K⁺) et E(Na⁺) ---- */
      var yA = y0 + h0 + 8, lo = EK < -95 ? -165 : -130, e = Math.min(1, dt * 7); st.y0 += (lo - st.y0) * e; if (Math.abs(st.y0 - lo) < 0.3) st.y0 = lo; D.card(ctx, 10, yA, W - 20, 610 - yA); D.fit(ctx, ["Vm (mV) selon le rapport des perméabilités pNa/pK (échelle log)", "Vm (mV) selon pNa/pK (échelle log)"], 22, yA + 16, W - 44, {s: 13.5, w: 800, a: "left"});
      var yt2 = []; for (i = -150; i <= 100; i += 50) if (i >= st.y0 - 0.1) yt2.push([i, D.fx(i, 0)]); var a = G.ax = D.plot(ctx, {L: 54, R: W - 24, T: yA + 30, B: 610 - 26, x0: -0.045, x1: 1, y0: st.y0, y1: 105, xt: [[0, "0"], [ax0(0.01), "0,01"], [ax0(0.1), "0,1"], [ax0(1), "1"], [ax0(10), "10"]], yt: yt2}), px = a.X(ax0(p)), py = a.Y(Vi); G.px = px; G.py = py;
      function courbe(kk, cc, xm, col, lw, ds){ var L = [], x; for (x = 0; x <= xm + 1e-9; x += Math.max(0.004, xm / 90)) L.push([a.X(x), a.Y(goldman(kk, axi(x), cc))]); if (xm > 0) L.push([a.X(xm), a.Y(goldman(kk, axi(xm), cc))]); if (L.length > 1) D.line(ctx, L, col, lw, ds); }
      D.line(ctx, [[a.L, a.Y(EN)], [a.R, a.Y(EN)]], CN, 2, [7, 5]); D.line(ctx, [[a.L, a.Y(EK)], [a.R, a.Y(EK)]], CK, 2, [7, 5]); if (pc > 0) D.line(ctx, [[a.L, a.Y(EC)], [a.R, a.Y(EC)]], CL, 2, [7, 5]);
      if (K !== 5 || pc > 0) courbe(5, 0, 1, D.rgba(D.MUT, 0.45), 2, [4, 4]); courbe(K, pc, Math.min(1, ax0(st.pm)), D.INK, 3.2);
      D.T(ctx, "E(Na⁺) ≈ " + sg(EN, 0), a.L + 8, a.Y(EN) - 11, {s: 14, w: 800, c: CN, a: "left", halo: true}); D.T(ctx, "E(K⁺) ≈ " + sg(EK, 0), px > a.R - 110 && px > a.L + 110 ? px - 9 : a.R - 4, a.Y(EK) + (a.Y(EK) + 20 < a.B ? 12 : -11), {s: 14, w: 800, c: D.OTX, a: "right", halo: true}); if (pc > 0 && Math.abs(a.Y(EC) - a.Y(EK)) > 9) D.T(ctx, "E(Cl⁻) ≈ " + sg(EC, 0), a.R - 4, a.Y(EC) - (EC > EK ? 11 : -11), {s: 14, w: 800, c: CL, a: "right", halo: true});
      if (!(on && t < 1.6)){ D.line(ctx, [[px, a.Y(EK)], [px, py]], CK, 5); D.line(ctx, [[px, a.Y(EN)], [px, py]], D.rgba(CN, 0.55), 5); } D.appel(ctx, px, py, 9, D.RED, st.T); D.dot(ctx, px, py, D.RED, 8.5);
      var lb = on && t < 1.6 ? "Vm = ?" : "Vm " + (fin ? "≈ " : "= ") + sg(Vi, 0) + " mV", lw = D.tw(ctx, lb, 15.5, 800), dr = px < a.L + (a.R - a.L) * 0.62, xl = dr ? px + 13 : px - 13 - lw, yl = py + (dr ? 15 : -15); if (dr && Math.abs(yl - a.Y(EK)) < 13) yl = Math.min(py - 4, a.Y(EK) - 12, on && ax0(st.pm) < a.ix(xl + 20) ? 999 : a.Y(goldman(K, axi(a.ix(xl + lw + 4)), pc)) - 12); if (!dr && Math.abs(yl - a.Y(EN)) < 12){ yl = a.Y(EN) - 13; xl = Math.min(a.R, px + 36) - lw; } D.T(ctx, lb, D.clamp(xl, a.L + 6, a.R - lw), D.clamp(yl, a.T + 9, a.B - 10), {s: 15.5, w: 800, c: D.RED, a: "left", halo: true});
      V.end();
      ro.set(0, fp(p)); ro.set(1, on && t < 1.6 ? "?" : sg(Vi, 1) + " mV"); ro.set(2, sg(EK, 0) + " / " + sg(EN, 0) + " mV"); ro.set(3, on && t < 1.6 ? "?" : sg(Vi - EK, 1) + " mV");
      if (on) nt("Les canaux laissent passer K⁺ et Na⁺ dans le sens de leur gradient électrochimique ; les débits dessinés suivent l'équation de flux de Goldman, très ralentis. Trait orange : écart Vm − E(K⁺) ; trait bleu : écart avec E(Na⁺).");
      else { var seuil = Vb > -55 && p < 0.06; nt((pc > 0 ? "Avec Cl⁻ : E(Cl⁻) ≈ −64 mV attire aussi Vm. " : "") + (K !== 5 ? "[K⁺] extérieur = " + D.nz(K, 1) + " mmol/L : E(K⁺) ≈ " + sg(EK, 0) + " mV. " : "") + (seuil ? "La cellule dépasse le seuil (≈ −55 mV) alors que ses canaux Na⁺ sont presque fermés. " : "") + "Courants ioniques (unités relatives) : K⁺ " + sg(iK, 1) + ", Na⁺ " + sg(iN, 1) + (pc > 0 ? ", Cl⁻ " + sg(iC, 1) : "") + " ; leur somme est nulle quand Vm est stable." + (K !== 5 || pc > 0 ? " Courbe grise : réglages de départ." : ""), seuil ? "warn" : ""); }
      /* passages d'ions : débit selon le courant de chaque canal */
      if (dt > 0){ st.fly.forEach(function(f){ f.u += dt * 1.15; }); st.fly = st.fly.filter(function(f){ return f.u < 1; }); [iK, iN, iC].forEach(function(I, j){ if (j === 0 && st.op < 0.9 || Math.abs(I) < 0.4){ return; } st.acc[j] += dt * Math.min(4.2, 1.35 * Math.pow(Math.abs(I) / 16, 0.36)); if (st.acc[j] < 1) return; var dir = (I > 0 ? 1 : -1) * (j === 2 ? -1 : 1); if (st.fly.some(function(f){ return f.i === j && (f.dir !== dir || f.u < 0.24); })) return; st.acc[j] = 0; st.fly.push({i: j, dir: dir, u: 0}); }); }
    }
    start(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = Math.min(0.1, tick()); st.T += dt; st.pu += dt / 2.6; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (st.go != null){ var d = st.go - pn.value; pn.set(Math.abs(d) < 0.02 ? st.go : pn.value + D.clamp(d * 4, -2.6, 2.6) * dt); if (pn.value === st.go) st.go = null; } var Vb = goldman(ko.value, P(), pcl.value); st.V += (Vb - st.V) * Math.min(1, dt * 6); if (Math.abs(st.V - Vb) < 0.05) st.V = Vb; }
      st.cl = D.clamp(st.cl + (pcl.value > 0 ? 1 : -1) * dt * 3, 0, 1); render(dt); }).play();
  }
});
})();
/* </v8 ub-c03-goldman> */

/* BIO3D-BEGIN:s_c03_membrane.js */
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

SFA.sim({
  id:"ub-c03-3d-membrane-pompe-canal", ch:"c03", tag:"Membrane · 3D",
  titre:"La membrane plasmique en 3D : bicouche, canal K⁺ et pompe Na⁺/K⁺",
  resume:"Une bicouche fluide, un canal qui s'ouvre, une pompe qui change de conformation : 3 Na⁺ dehors, 2 K⁺ dedans, 1 ATP.",
  but:"Fais pivoter la membrane. Chauffe-la pour la rendre plus fluide, ouvre le canal K⁺ et suis le cycle de la pompe pas à pas (ou en automatique).",
  aRetenir:"La bicouche est fluide : les phospholipides diffusent latéralement (plus vite à chaud). Le canal K⁺ est un transport passif selon le gradient : K⁺ sort (plus concentré dedans). La pompe Na⁺/K⁺-ATPase est un transport actif primaire : par cycle, 1 ATP hydrolysé, 3 Na⁺ expulsés et 2 K⁺ importés, contre leurs gradients ; elle est électrogène (+1 charge exportée par cycle).",
  piege:"Sans ATP, la pompe se bloque (elle n'est pas un canal qui fuit) ; et le canal, lui, ne consomme pas d'ATP mais ne peut que dissiper un gradient. Le canal laisse sortir K⁺ parce que K⁺ est plus concentré dedans, pas parce qu'il serait « attiré » dehors. Les tailles sont schématiques (une vraie bicouche fait ≈ 5 nm d'épaisseur, une pompe est bien plus grosse qu'un lipide).",
  build:function(k,S){
    var c = k.canvas(400), pal = P(S), v = V3(c, S, {yaw:0.15, pit:0.3, D:12, sc:40});
    var temp = k.slider("Température (fluidité)", 0, 100, 1, 40, "%");
    var opn = k.slider("Ouverture du canal K⁺", 0, 100, 5, 60, "%");
    var atp = k.toggle("ATP disponible", true);
    var auto = k.toggle("Pompe en automatique", true);
    var ro = k.readouts(["Étape de la pompe", "ATP consommés", "Na⁺ expulsés", "K⁺ importés"]);
    var info = k.note("", "ok");
    var tt = 0, seed = 7;
    function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var lip = [], i, j;
    var PUMP = [1.45, -0.2], CHAN = [-1.4, 0.3];
    for (i = 0; i < 11; i++) for (j = 0; j < 8; j++){
      var x = -2.75 + i * 0.55, z = -1.9 + j * 0.55;
      var dp = Math.hypot(x - PUMP[0], z - PUMP[1]), dc = Math.hypot(x - CHAN[0], z - CHAN[1]);
      if (dp < 0.85 || dc < 0.55) continue;
      lip.push({x:x, z:z, ph:rnd() * 6.28, ph2:rnd() * 6.28, f:0.6 + rnd()});
    }
    var ions = [];
    function mk(kind, side, n){ for (var q = 0; q < n; q++) ions.push({k:kind, s:side, x:-2.8 + rnd() * 5.6, y:(side > 0 ? 1 : -1) * (1.0 + rnd() * 1.6), z:-1.9 + rnd() * 3.8}); }
    mk("Na", 1, 12); mk("Na", -1, 3); mk("K", -1, 12); mk("K", 1, 3);
    var cross = [];               /* ions qui traversent le canal */
    var ph = 0, pt = 0, conf = 0, nATP = 0, nNa = 0, nK = 0, kflux = 0, accum = 0;
    var NAMES = ["E1 : ouverte côté cytosol, fixe 3 Na⁺ (et l'ATP)", "Phosphorylation : ATP → ADP + P, changement de conformation", "E2 : ouverte côté extérieur, libère 3 Na⁺, fixe 2 K⁺", "Déphosphorylation (P libéré) : retour à E1", "E1 : libère 2 K⁺ dans le cytosol"];
    var DUR = [1.6, 1.4, 2.0, 1.4, 1.2];
    function release(kind, side){
      var idx = -1;
      for (var q = 0; q < ions.length; q++) if (ions[q].k === kind && ions[q].s === -side){ idx = q; break; }
      if (idx >= 0) ions.splice(idx, 1);
      ions.push({k:kind, s:side, x:PUMP[0] + (rnd() - 0.5) * 0.4, y:side * 1.1, z:PUMP[1] + (rnd() - 0.5) * 0.4});
    }
    function next(){
      if (ph === 0 && !atp.value) return;
      if (ph === 1 && pt < 0.01) nATP++;
      if (ph === 2){ nNa += 3; for (var q = 0; q < 3; q++) release("Na", 1); }
      if (ph === 4){ nK += 2; for (q = 0; q < 2; q++) release("K", -1); }
      ph = (ph + 1) % 5; pt = 0;
    }
    function stepPump(dt){
      if (ph === 0 && !atp.value){ info.set("Sans ATP, la pompe reste bloquée en E1 : elle n'expulse plus le Na⁺ (c'est ce que fait la ouabaïne ou un manque d'énergie).", "warn"); return; }
      info.set("<b>" + NAMES[ph] + "</b>", "ok");
      if (auto.value){ pt += dt / DUR[ph]; if (pt >= 1) { next(); } }
    }
    function pumpDraw(){
      var cx = PUMP[0], cz = PUMP[1];
      /* conformation : 0 = E1 (ouverte dedans), 1 = E2 (ouverte dehors) */
      var target = ph === 2 ? 1 : ph === 3 ? 0.6 : ph === 1 ? 0.5 : 0;
      if (ph === 1) target = 0.5 + 0.5 * Math.min(1, pt * 1.2);
      if (ph === 3) target = 1 - Math.min(1, pt * 1.2);
      if (ph === 4) target = 0;
      conf += (target - conf) * 0.12;
      var col = ph === 1 ? "#d97706" : "#B45309";
      for (var m = 0; m < 10; m++){
        var a = m / 10 * 6.2832;
        var rb = 0.5 - 0.14 * Math.max(0, 1 - conf * 2) * 0, rt = 0.5;
        /* partie basse : se ferme quand conf > 0,4 ; partie haute : s'ouvre quand conf > 0,5 */
        var openB = Math.max(0.12, 0.42 * (1 - conf * 1.1)), openT = Math.max(0.12, 0.12 + 0.34 * Math.max(0, conf * 2 - 0.8));
        v.ball(cx + 0.55 * Math.cos(a), -0.42, cz + 0.55 * Math.sin(a), 0.2, col);
        v.ball(cx + 0.55 * Math.cos(a), 0.42, cz + 0.55 * Math.sin(a), 0.2, col);
        v.ball(cx + (0.12 + 0.38 * (1 - 0)) * Math.cos(a) * 1.05, 0, cz + 0.52 * Math.sin(a), 0.22, "#92400e");
        v.ball(cx + (0.2 + openB) * 0.9 * Math.cos(a + 0.3), -0.26, cz + (0.2 + openB) * 0.9 * Math.sin(a + 0.3), 0.14, "#d97706");
        v.ball(cx + (0.2 + openT) * 0.9 * Math.cos(a + 0.3), 0.26, cz + (0.2 + openT) * 0.9 * Math.sin(a + 0.3), 0.14, "#d97706");
      }
      /* ions liés */
      var sodium = function(y, al, n){ for (var q = 0; q < n; q++){ var aa = q / n * 6.28 + 0.5; v.ball(cx + 0.2 * Math.cos(aa), y, cz + 0.2 * Math.sin(aa), 0.11, "#2563eb", al); } };
      var potas = function(y, al, n){ for (var q = 0; q < n; q++){ var aa = q / n * 6.28 + 1.5; v.ball(cx + 0.18 * Math.cos(aa), y, cz + 0.18 * Math.sin(aa), 0.11, "#ea580c", al); } };
      if (ph === 0) sodium(-0.5 + 0.45 * pt, 1, 3);
      if (ph === 1) sodium(-0.05, 1, 3);
      if (ph === 2){ if (pt < 0.55) sodium(0.1 + 0.9 * pt, 1 - pt, 3); if (pt > 0.4) potas(1.1 - 0.7 * Math.min(1, (pt - 0.4) / 0.6), Math.min(1, (pt - 0.4) * 2), 2); }
      if (ph === 3) potas(0.4 - 0.4 * pt, 1, 2);
      if (ph === 4) potas(-0.0 - 0.5 * pt, 1 - pt * 0.6, 2);
      if (ph === 1 || ph === 2) v.label("P", cx + 0.55, 0.5, cz + 0.55, "#b42318", 13);
    }
    function chanDraw(){
      var cx = CHAN[0], cz = CHAN[1], o = opn.value / 100;
      for (var m = 0; m < 8; m++){
        var a = m / 8 * 6.2832;
        v.ball(cx + 0.38 * Math.cos(a), -0.42, cz + 0.38 * Math.sin(a), 0.17, "#0e7490");
        v.ball(cx + 0.38 * Math.cos(a), 0.42, cz + 0.38 * Math.sin(a), 0.17, "#0e7490");
        v.ball(cx + 0.38 * Math.cos(a), 0, cz + 0.38 * Math.sin(a), 0.17, "#0e7490");
        /* porte : se resserre quand le canal est fermé */
        var g = 0.07 + 0.31 * o; v.ball(cx + g * Math.cos(a), -0.3, cz + g * Math.sin(a), 0.11, "#134e5e");
      }
    }
    function R(){
      c.clear();
      v.sc = Math.min(60, c.W / 10.5);
      /* repères de milieux */
      var A = v.P(-3.1, 1.6, 0), B = v.P(-3.1, -1.6, 0);
      S.draw.text(c, "Extracellulaire", 6, 14, {size:11, color:pal.grey, align:"left"});
      S.draw.text(c, "Cytosol", 6, c.H - 12, {size:11, color:pal.grey, align:"left"});
      var amp = temp.value / 100 * 0.12;
      lip.forEach(function(l){
        var dx = amp * Math.sin(tt * l.f * 2 + l.ph), dz = amp * Math.cos(tt * l.f * 1.7 + l.ph2), ty = 0.05 * temp.value / 100;
        for (var s = -1; s <= 1; s += 2){
          var hx2 = l.x + dx * (s > 0 ? 1 : -1), hz = l.z + dz;
          var top = [hx2, s * 0.58, hz];
          var sway = amp * 0.7 * Math.sin(tt * 3 * l.f + l.ph);
          v.seg(top, [hx2 + 0.06 + sway, s * 0.08, hz + 0.05], 0.04, "#cfc7a6", 0.95);
          v.seg(top, [hx2 - 0.06 - sway, s * 0.08, hz - 0.05], 0.04, "#cfc7a6", 0.95);
          v.ball(hx2, s * 0.62, hz, 0.13, "#e3b13a");
        }
      });
      chanDraw(); pumpDraw();
      /* ions du milieu */
      ions.forEach(function(q){
        q.x += (rnd() - 0.5) * 0.06; q.z += (rnd() - 0.5) * 0.06; q.y += (rnd() - 0.5) * 0.06;
        if (q.x < -2.9 || q.x > 2.9) q.x = Math.max(-2.9, Math.min(2.9, q.x));
        if (q.z < -2 || q.z > 2) q.z = Math.max(-2, Math.min(2, q.z));
        var lo = q.s > 0 ? 0.95 : -2.7, hi = q.s > 0 ? 2.7 : -0.95;
        if (q.y < lo) q.y = lo + (lo - q.y); if (q.y > hi) q.y = hi - (q.y - hi);
        v.ball(q.x, q.y, q.z, 0.1, q.k === "Na" ? "#2563eb" : "#ea580c");
      });
      /* ions traversant le canal : K+ sort selon le gradient */
      cross.forEach(function(q){ v.ball(CHAN[0] + 0.03 * Math.sin(q.t * 9), -1.2 + q.t * 2.6, CHAN[1], 0.1, "#ea580c"); });
      v.flush();
      /* légende */
      var ly = c.H - 30;
      c.ctx.fillStyle = "#2563eb"; c.ctx.beginPath(); c.ctx.arc(c.W - 98, 14, 5, 0, 6.3); c.ctx.fill();
      S.draw.text(c, "Na⁺", c.W - 88, 14, {size:11, align:"left", color:pal.ink});
      c.ctx.fillStyle = "#ea580c"; c.ctx.beginPath(); c.ctx.arc(c.W - 52, 14, 5, 0, 6.3); c.ctx.fill();
      S.draw.text(c, "K⁺", c.W - 42, 14, {size:11, align:"left", color:pal.ink});
      ro.set(0, (ph + 1) + " / 5"); ro.set(1, nATP); ro.set(2, nNa); ro.set(3, nK);
    }
    k.button("Étape suivante (pompe)", function(){ if (ph === 0 && !atp.value) return; pt = 0; next(); auto.set(false); conf = conf; }, true);
    k.button("Remettre à zéro", function(){ ph = 0; pt = 0; nATP = nNa = nK = 0; conf = 0; });
    k.draw(R);
    var lp = k.loop(function(dt){
      tt += dt; v.spin(dt * 0.7); stepPump(dt);
      /* canal K+ : taux ∝ ouverture ; flux net vers l'extérieur */
      accum += dt * opn.value / 100 * 2.2;
      while (accum > 1){ accum -= 1; cross.push({t:0}); kflux++; }
      cross.forEach(function(q){ q.t += dt * 0.7; });
      cross = cross.filter(function(q){ return q.t < 1; });
      R();
    }); lp.play();
  }
});

})();
/* BIO3D-END:s_c03_membrane.js */
