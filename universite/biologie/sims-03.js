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
/* Biologie BA1 · chapitre 3 : membranes et transports */

/* <v8 ub-c03-diffusion-fick> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : trois molécules devant la même membrane, une seule horloge qui va de la milliseconde au jour ; P = D·K/ε avec ses nombres */
var M = D.M, H = 620, LN10 = Math.LN10;
function ex(n){ return "10^{" + (n < 0 ? "−" + (-n) : n) + "}"; }
function sc(v){ if (v >= .0995 && v < 1000) return D.nz(+v.toPrecision(3), 2); var e = Math.floor(Math.log10(v) + 1e-9), m = Math.round(v / Math.pow(10, e) * 100) / 100; if (m >= 10){ m = 1; e++; } return (m === 1 ? "" : D.nz(m, 2) + "·") + ex(e); }
function ht(v){ return sc(v).replace(/\^\{([^}]*)\}/, "<sup>$1</sup>"); }
function duree(s){ var q = s < 1e-3 ? [s * 1e6, "µs"] : s < .9995 ? [s * 1e3, "ms"] : s < 60 ? [s, "s"] : s < 3600 ? [s / 60, "min"] : s < 86400 ? [s / 3600, "h"] : [s / 86400, "j"], v = q[0]; return D.nz(v >= 99.5 ? Math.round(v) : +v.toPrecision(2), 1) + " " + q[1]; }
function tri(v){ v = ((v % 2) + 2) % 2; return v < 1 ? v : 2 - v; }
SFA.sim({
  id:"ub-c03-diffusion-fick", ch:"c03", tag:"Diffusion · classique",
  titre:"Diffusion à travers la membrane : P = D·K/ε et temps d'équilibration",
  resume:"O₂, glucose, Na⁺ devant la même membrane : 5 ms, 9 minutes, plus de 4 heures. Tout vient de K, la solubilité dans les lipides.",
  but:"Fais varier le coefficient de partage K (solubilité dans les lipides), l'épaisseur ε et le rayon de la cellule, ou glisse le point rouge de la courbe pour changer K. Lis P, le flux par unité de surface et le temps de remplissage.",
  aRetenir:"Loi de Fick : J = P·ΔC avec P = D·K/ε. Une molécule liposoluble (K élevé : O₂, CO₂, éthanol) traverse vite ; un ion ou un sucre (K très faible) traverse très lentement sans transporteur. Temps caractéristique d'une cellule sphérique : τ = r/(3P) : il croît avec r (S/V = 3/r). Pont : chimie, diffusion et concentrations.",
  piege:"J est un flux par unité de surface (mol·m⁻²·s⁻¹) ; le flux total vaut J × surface. La diffusion simple ne se sature jamais et va toujours du plus concentré vers le moins concentré (pour un ion, le potentiel de membrane compte aussi).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, TU = 0, G = {}, drag = false, X = -3.5, forme = "autre";
    function mod(){ forme = "autre"; stop(); }
    var Dm = k.slider("D dans la membrane", 0.1, 10, 0.1, 1, "·10⁻¹² m²/s", stop), lk = k.slider("log₁₀ du coefficient de partage K", -6, 1, 0.5, 0, "", mod), ep = k.slider("Épaisseur ε de la membrane", 2, 100, 1, 5, "nm", stop), r = k.slider("Rayon de la cellule", 1, 30, 1, 10, "µm", stop), dc = k.slider("ΔC (extérieur − intérieur)", 0.1, 20, 0.1, 5, "mmol/L", stop);
    k.button("O₂ / éthanol", function(){ va1(0.5, "o2"); }, true); k.button("Glucose", function(){ va1(-4.5, "glu"); }); k.button("Ion Na⁺", function(){ va1(-6, "na"); }); k.button("↺ Rejouer", function(){ stop(); TU = 0; });
    function va1(v, f){ stop(); lk.set(v); forme = f; TU = 0; }
    var demo = D.demo(k, function(){ Dm.set(1); ep.set(5); r.set(10); dc.set(5); lk.set(0); drive(0); }), ro = k.readouts(["K", "P (cm/s)", "Flux J (mol·m⁻²·s⁻¹)", "Flux total entrant", "τ = r / 3P"]), nt = D.note(k);
    k.note("Modèle simplifié : membrane homogène, D constant, pas de couche d'eau non agitée, concentration extérieure maintenue constante. Valeurs de K : ordres de grandeur d'exemple ; pour un ion, K est en réalité encore plus petit.", "warn");
    function stop(){ if (demo.on){ TU = 0; forme = "autre"; } demo.stop(); }
    function model(l){ var K = Math.pow(10, l), P = Dm.value * 1e-12 * K / (ep.value * 1e-9), J = P * dc.value; return {K:K, P:P, J:J, tau:r.value * 1e-6 / (3 * P), Phi:J * 4 * Math.PI * Math.pow(r.value * 1e-6, 2)}; }
    function va(t, L){ var i, q = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) q = D.lerp(L[i - 1][1], L[i][1], L[i][2] ? D.u(t, L[i - 1][0], L[i][0]) : D.ease(D.u(t, L[i - 1][0], L[i][0]))); return q; }
    /* ---- démo : X = log₁₀ du temps (s), déduit de t ---- */
    /* l'horloge s'arrête sur la durée annoncée et ne repart qu'avec le titre suivant */
    function drive(t){ var a = TR.map(function(q){ return Math.log10(model(q[1]).tau); }); X = va(t, [[.6, -3.5], [3.4, a[0]], [7, a[0]], [9.8, a[1]], [14, a[1]], [15.9, a[2]]]); }
    var TR = [["O₂", .5, "o2", 3.4], ["glucose", -4.5, "glu", 9.8], ["Na⁺", -6, "na", 15.9]], TI = [[0, null], [3.4, [["Oxygène : "], ["5 millisecondes", "RO"]], ["pour remplir la cellule à 63 %"]], [7, "Et le sucre ?", ""], [9.8, [["Glucose : "], ["9 minutes", "RO"]], ["100 000 fois moins soluble dans la graisse"]], [14, "Et l'ion sodium ?", ""], [15.9, [["Sodium : "], ["plus de 4 heures", "RO"]], ["presque insoluble dans la graisse"]], [19.8, [["Tout dépend de "], ["la graisse", "OR"]], ["l'oxygène s'y dissout : il entre en premier"]]];
    /* question sur deux lignes, même corps */
    function titre2(ctx, W, L, al){ var s = W < 420 ? 25 : 29; while (s > 17 && M.w(ctx, L[0], s, "b") > W - 40) s -= .5; ctx.save(); ctx.globalAlpha *= al; L.forEach(function(z, i){ M.T(ctx, z, 20, 31 + i * 33, {s:s, st:"b"}); }); ctx.restore(); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, pr = G.pt && Math.hypot(p.x - G.pt[0], p.y - G.pt[1]) < 26, gr = A && p.y > A.T - 14 && p.y < A.B + 20; if (type === "move"){ c.cv.style.cursor = pr || gr ? "ew-resize" : "default"; return; }
      if (type === "down" && (pr || gr)){ stop(); drag = true; forme = "autre"; } if (drag && (type === "down" || type === "drag")){ var lt = A.ix(p.x) + G.x0, K = r.value * 1e-6 * ep.value * 1e-9 / (3 * Dm.value * 1e-12 * Math.pow(10, lt)); lk.set(D.clamp(Math.round(Math.log10(K) * 2) / 2, -6, 1)); forme = "autre"; } if (type === "up") drag = false; k.redraw(); });
    /* ---- dessin ---- */
    function mol(ctx, f, x, y, R, al){ ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; var fd = M.pale(ctx, "BL", .78), i; if (f === "o2"){ M.cercle(ctx, x - R * .55, y, R * .72, "BL", 1.6, fd); M.cercle(ctx, x + R * .55, y, R * .72, "BL", 1.6, fd); } else if (f === "glu"){ D.raw(ctx, function(){ ctx.beginPath(); for (i = 0; i < 6; i++) ctx[i ? "lineTo" : "moveTo"](x + R * 1.05 * Math.cos(i * 1.0472), y + R * 1.05 * Math.sin(i * 1.0472)); ctx.closePath(); ctx.fillStyle = M.col(ctx, fd); ctx.fill(); ctx.strokeStyle = M.col(ctx, "BL"); ctx.lineWidth = 1.6; ctx.lineJoin = "round"; ctx.stroke(); }); } else { M.cercle(ctx, x, y, R * (f === "na" ? 1 : .85), "BL", 1.6, fd); if (f === "na"){ M.line(ctx, [[x - R * .48, y], [x + R * .48, y]], "BL", 1.7); M.line(ctx, [[x, y - R * .48], [x, y + R * .48]], "BL", 1.7); } } ctx.restore(); }
    function couloir(ctx, x0, x1, ma, mb, y0, y1, f, lt, n, R, s){ var i, q = function(i, a, b, g){ return [a + (b - a) * tri(i * .731 + g + T0 * (.17 + .05 * (i % 4)) * 120 / (b - a)), y0 + R + (y1 - y0 - 2 * R) * tri(i * .457 + g * 1.7 + T0 * (.21 + .04 * (i % 3)) * 50 / (y1 - y0))]; };
      for (i = 0; i < n; i++){ var p = q(i, x0 + R + 3, ma - R - 7, .13 + s); mol(ctx, f, p[0], p[1], R); }
      for (i = 0; i < n; i++){ var lj = lt + Math.log10(-Math.log(1 - (i + .5) / (n + .5))), u = D.clamp((X - lj + .14) / .28, 0, 1); if (u <= 0) continue; var z = q(i + 3, mb + R + 7, x1 - R - 3, .41 + s), yy = y0 + R + (y1 - y0 - 2 * R) * ((i * .618 + .2 + s) % 1), w = D.ease(Math.max(0, u * 2 - 1)), xc = D.lerp(ma - R - 4, mb + R + 7, Math.min(1, u * 2)); mol(ctx, f, D.lerp(xc, z[0], w), D.lerp(yy, z[1], w), R, Math.min(1, u * 8)); } }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, mob = W < 420, ti = D.titre(t, TI), fin = on && t >= 19.8, suit = t < 7 ? 0 : t < 14 ? 1 : 2, cur = on ? (t < 3.4 || t >= 7 && t < 9.8 || t >= 14 && t < 15.9 ? -1 : suit) : 0, lv = on ? (cur < 0 ? null : TR[cur][1]) : +lk.value, m = model(lv == null ? .5 : lv), nom = {o2:"O_{2}", glu:"glucose", na:"Na^{+}", autre:"ta molécule"}[forme];
      M.page(ctx, W, H); if (on && !ti[1]) titre2(ctx, W, ["Oxygène, sucre, sodium :", "qui entre en premier ?"], D.u(t, 0, .3)); else if (on) M.head(ctx, W, ti[1], ti[2], D.u(t, ti[0], ti[0] + .3)); else M.head(ctx, W, [["Remplie à 63 % en "], [duree(m.tau), "RO"]], m.tau < 1 ? ["elle traverse la membrane toute seule"] : m.tau < 60 ? ["elle traverse seule, sans se presser"] : ["trop lent : il faut un transporteur ou un canal", "il faut un transporteur ou un canal"]);
      /* équation : même place du début à la fin */
      var s = mob ? 27 : 32, y1 = 120; M.eq(ctx, ["*J* = ", ["*P* ", "RO"], ["Δ*C*", "BL"], "  avec  ", ["*P*", "RO"], " = ", {f:[["*D* ", ["*K*", "OR"]], ["*ε*", "VE"]]}], W / 2, y1, {s:s, mx:W - 36});
      /* la membrane : double couche de phospholipides, au trait */
      var xa = 18, xb = W - 18, mx = W / 2, mt = (mob ? 52 : 74) + 18 * Math.log10(ep.value / 2), ma = mx - mt / 2, mb = mx + mt / 2, yh = 186, yb = 399, i, nh = 14, ph = (yb - yh) / nh; M.zone(ctx, function(z){ z.rect(xa, yh, ma - xa, yb - yh); }, "BL", .05); M.zone(ctx, function(z){ z.rect(mb, yh, xb - mb, yb - yh); }, "BL", .05); M.zone(ctx, function(z){ z.rect(ma, yh, mt, yb - yh); }, "OR", fin ? .1 + .2 * D.ease(D.u(t, 19.8, 20.6)) : .1);
      for (i = 0; i < nh; i++){ var yy = yh + (i + .5) * ph; [-1, 1].forEach(function(g){ var xh = mx + g * (mt / 2 - 1), L = mt / 2 - 10; [-2.7, 2.7].forEach(function(d){ var P = [], j; for (j = 0; j <= 5; j++) P.push([xh - g * (6 + (L - 1) * j / 5), yy + d + (j % 2 ? .9 : -.9) + .5 * Math.sin(T0 * 2 + i + j)]); M.line(ctx, P, "OR", 1.4); }); M.cercle(ctx, xh, yy, 6, "OR", 1.7, M.pale(ctx, "OR", .7)); }); }
      M.T(ctx, "dehors", (xa + ma) / 2, 173, {s:16, st:"i", c:"GR", a:"center"}); M.T(ctx, "dedans", (mb + xb) / 2, 173, {s:16, st:"i", c:"GR", a:"center"}); M.T(ctx, "graisse", mx, 173, {s:16, st:"i", c:"OR", a:"center"}); M.fl(ctx, mx, 410, ma, 410, "VE", 1.2, 7); M.fl(ctx, mx, 410, mb, 410, "VE", 1.2, 7); M.T(ctx, "*ε* = " + D.nz(+ep.value, 0) + " nm", mb + 9, 411, {s:16, c:"VE"});
      /* couloirs : trois molécules (démo) ou la tienne */
      if (on) TR.forEach(function(q, j){ var a = yh + j * 71, mo = model(q[1]), lt = Math.log10(mo.tau); if (j) [[xa, ma - 7], [mb + 7, xb]].forEach(function(z){ M.line(ctx, [[z[0], a], [z[1], a]], "CL", 1); }); couloir(ctx, xa, xb, ma, mb, a + 23, a + 69, q[2], lt, mob ? 7 : 8, mob ? 8.8 : 10.5, j * .27); });
      if (on) TR.forEach(function(q, j){ var a = yh + j * 71 + 13, mo = model(q[1]); M.T(ctx, q[0].replace("₂", "_{2}").replace("⁺", "^{+}"), xa + 5, a, {s:17, st:"b", c:"BL"}); if (t >= q[3]) { var al = D.u(t, q[3], q[3] + .3); ctx.save(); ctx.globalAlpha *= al; M.T(ctx, duree(mo.tau), xb - 5, a, {s:17, st:"b", c:"RO", a:"right"}); var kt = "*K* = " + sc(mo.K), ks = mob ? 14 : 15; if (mb + 10 + M.w(ctx, kt, ks) + M.w(ctx, duree(mo.tau), 17, "b") + 14 < xb) M.T(ctx, kt, mb + 10, a, {s:ks, c:"OR"}); ctx.restore(); } });
      else { var n = Math.round(6 + dc.value / 20 * 16); couloir(ctx, xa, xb, ma, mb, yh + 26, yb - 3, forme, Math.log10(m.tau), n, 10, 0); M.T(ctx, nom, xa + 6, yh + 13, {s:17, st:"b", c:"BL"}); M.T(ctx, "*K* = " + sc(m.K), xb - 6, yh + 13, {s:16, c:"OR", a:"right"}); }
      /* courbe de remplissage, temps en échelle logarithmique */
      var ltu = Math.log10(m.tau), x0 = on ? -3.5 : Math.min(-3.5, Math.floor(ltu) - 1), x1 = on ? 5.5 : Math.max(5.5, Math.ceil(ltu) + 1), tk = [[-6, "1 µs"], [-3, "1 ms"], [0, "1 s"], [1.778, "1 min"], [3.556, "1 h"], [4.937, "1 j"], [6.413, "1 mois"]].filter(function(z){ return z[0] >= x0 && z[0] <= x1 && (x1 - x0 < 10 || z[0] !== 3.556 && z[0] !== 1.778 || W > 420); }), A = G.A = M.axes(ctx, {L:60, R:W - 32, T:456, B:558, x0:0, x1:x1 - x0, y0:0, y1:1.06, s:14, xt:tk.map(function(z){ return [z[0] - x0, z[1]]; }), yt:[[0, "0"], [.632, "63 %"], [1, "100 %"]]}); G.x0 = x0;
      M.T(ctx, "cellule remplie", A.L - 40, 436, {s:15, st:"i", c:"GR"}); M.line(ctx, [[A.L, A.Y(.632)], [A.R, A.Y(.632)]], "CL", 1.2, [5, 4]); M.line(ctx, [[A.L, A.Y(1)], [A.R, A.Y(1)]], "CL", 1.2, [5, 4]);
      function co(tau, a, b, cl, w, da){ if (b > a) M.courbe(ctx, function(v){ return 1 - Math.exp(-Math.pow(10, v + x0) / tau); }, A, a - x0, b - x0, cl, w, da, 200); }
      var xc = D.clamp(X, x0, x1); TR.forEach(function(q, j){ var mo = model(q[1]), lt = Math.log10(mo.tau), act = on && (suit === j || fin); if (on) co(mo.tau, x0, fin ? D.lerp(xc, x1, D.ease(D.u(t, 19.8, 21))) : xc, act ? "BL" : M.pale(ctx, "BL", .45), act ? 3 : 2.2); else { co(mo.tau, x0, x1, "CL", 1.6, [4, 4]); } if (lt > x1 - .1 || lt < x0 + .3 || !on && Math.abs(lt - ltu) < .7) return; if (!on){ var lx = A.X(lt - x0) + (j === 1 ? -75 : 5), pxx = A.X(ltu - x0); if (lx < pxx + 104 && lx + 70 > pxx - (pxx > A.R - 110 ? 104 : 0)) return; } if ((!on || t >= q[3]) && A.X(lt - x0) + 42 < W - 12) { M.T(ctx, q[0].replace("₂", "_{2}").replace("⁺", "^{+}"), A.X(lt - x0) + (j === 1 ? -21 : 9), A.Y(j === 1 ? .42 : .22), {s:15, st:"b", c:on ? "BL" : "GR", a:j === 1 ? "right" : "left"}); } if (on && t >= q[3]) M.pt(ctx, A.X(lt - x0), A.Y(.632), "RO", 5.5); });
      if (!on){ co(m.tau, x0, x1, M.pale(ctx, "BL", .6), 2); co(m.tau, x0, xc, "BL", 3); var px = A.X(ltu - x0), py = A.Y(.632); G.pt = [px, py]; M.line(ctx, [[px, py], [px, A.B]], "RO", 1.3, [4, 4]); M.poi(ctx, px, py, "RO", 8.5, T0); M.T(ctx, "*τ* = " + duree(m.tau), px + (px > A.R - 110 ? -9 : 9), py + 23, {s:16, c:"RO", a:px > A.R - 110 ? "right" : "left"}); } else G.pt = null;
      /* horloge */
      if (X > x0 - .05 && X <= x1 + .01 && !fin){ var hx = A.X(xc - x0); var hy = A.Y(1 - Math.exp(-Math.pow(10, xc) / (on ? model(TR[suit][1]).tau : m.tau))); M.line(ctx, [[hx, A.T - 8], [hx, on ? hy : Math.min(hy, A.T + 4)]], "EN", 1.3); if (hy < A.B) M.pt(ctx, hx, hy, "EN", 3.5); M.T(ctx, duree(Math.pow(10, xc)), D.clamp(hx, A.L + 108, A.R - 22), 436, {s:16, st:"b", a:"center"}); }
      if (fin){ ctx.save(); ctx.globalAlpha *= D.u(t, 20.2, 20.9); var q1 = A.X(Math.log10(model(.5).tau) - x0), q2 = A.X(Math.log10(model(-4.5).tau) - x0), yq = A.Y(.632); M.fl(ctx, q1 + 10, yq, q2 - 10, yq, "OR", 2.4, 10); M.T(ctx, "*K* ÷ 100 000", (q1 + q2) / 2 + 12, yq - 15, {s:16, c:"OR", a:"center"}); ctx.restore(); }
      M.leg(ctx, W, 602, mob ? [["*K* : solubilité", "OR"], ["*ε* : épaisseur", "VE"], ["*P* : perméabilité", "RO"]] : [["*K* : solubilité dans les lipides", "OR"], ["*ε* : épaisseur", "VE"], ["*P* : perméabilité", "RO"]], mob ? 14 : 15.5); V.end();
      /* cases */
      if (lv == null){ for (i = 0; i < 5; i++) ro.set(i, "?"); } else { ro.set(0, ht(m.K)); ro.set(1, ht(m.P * 100)); ro.set(2, ht(m.J)); ro.set(3, ht(m.Phi * 1e15) + " fmol/s"); ro.set(4, duree(m.tau)); }
      nt(on && lv == null ? "Trois molécules, la même membrane de 5 nm, la même cellule de 10 µm de rayon. L'horloge accélère : chaque graduation multiplie le temps." : "Courbe : Ci(t) = Ce·(1 − e<sup>−t/τ</sup>) si la cellule est vide au départ. Le temps est en échelle logarithmique. Ordre de grandeur : " + (m.tau < .1 ? "équilibre quasi instantané (gaz, éthanol)." : m.tau < 60 ? "équilibre en quelques secondes." : "très lent : un transporteur ou un canal est indispensable."), m.tau < 60 || lv == null ? "" : "warn"); }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { if (!drag) TU += dt; if (TU > 10.5) TU = 0; var l = Math.log10(model(+lk.value).tau); X = D.lerp(Math.min(-3.5, Math.floor(l) - 1), Math.max(5.5, Math.ceil(l) + 1), D.u(TU, .2, 8.5)); } render(); }).play();
  }
});
})();
/* </v8 ub-c03-diffusion-fick> */

/* <v8 ub-c03-osmose-gr> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une cuve sous une poche de perfusion, un globule rouge en volume (profil d'Evans et Fung) qui gonfle, éclate ou se ratatine ; on tourne la maquette */
var Q = D.Q, H = 620, NAC = "#2f6fd0", GLC = "#e08a1e", URC = "#8a4fd0", EAU = "#1590d8";
/* globule : profil mélangé entre le disque biconcave (u = 0) et la sphère de même aire (u = 1), rayon 1 = 3,91 µm */
function demi(x){ return Math.sqrt(Math.max(0, 1 - x * x)) * (.81 + 7.83 * x * x - 4.39 * x * x * x * x) / 7.82; }
function prof(th, u){ var s = Math.sin(th), c = Math.cos(th), z = (c < 0 ? -1 : 1) * demi(s); return [s * D.lerp(1, .8354, u), D.lerp(z, .8354 * c, u)]; }
function volu(u){ var v = 0, i, a = prof(0, u), b; for (i = 1; i <= 40; i++){ b = prof(Math.PI * i / 80, u); v += Math.PI * (a[0] * a[0] + a[0] * b[0] + b[0] * b[0]) / 3 * (a[1] - b[1]) * 2; a = b; } return v; }
var VT = (function(){ var L = [], i, v0 = volu(0); for (i = 0; i <= 40; i++) L.push(volu(i / 40) / v0); return L; })();
function forme(V){ if (V <= 1) return 0; for (var i = 1; i <= 40; i++) if (VT[i] >= V) return (i - 1 + (V - VT[i - 1]) / (VT[i] - VT[i - 1])) / 40; return 1; }
function gen(s){ return function(){ s = (s * 16807) % 2147483647; return s / 2147483647; }; }
var RG = .72, ZG = .43, NT = 38, NP = 60, POS = (function(){ var q = gen(23), L = [], n = 0, m = .2; while (L.length < 140 && n++ < 40000){ if (n % 4000 === 0) m *= .9; var a = (q() * 2 - 1) * .93, b = (q() * 2 - 1) * .73, c = .07 + q() * .64, ok = (a * a + b * b) / .36 + Math.pow((c - ZG) / .2, 2) > 1; L.forEach(function(p){ if (Math.hypot(p[0] - a, p[1] - b, (p[2] - c) * 1.2) < m) ok = false; }); if (ok) L.push([a, b, c, q() * 6.28]); } return L; })();
/* piquants du globule ratatiné : 34 points répartis sur la sphère (spirale de Fibonacci) */
var PIC = (function(){ var P = [], T = [], i, j, k; for (k = 0; k < 34; k++){ var z = 1 - (k + .5) / 17, a = k * 2.39996; P.push([Math.sqrt(1 - z * z) * Math.cos(a), Math.sqrt(1 - z * z) * Math.sin(a), z]); } for (i = 0; i <= NT; i++){ var L = []; for (j = 0; j < NP; j++){ var th = Math.PI * i / NT, ph = j / NP * 6.28319, x = Math.sin(th) * Math.cos(ph), y = Math.sin(th) * Math.sin(ph), w = Math.cos(th), m = 0; P.forEach(function(p){ var d = Math.acos(D.clamp(p[0] * x + p[1] * y + p[2] * w, -1, 1)); m = Math.max(m, Math.exp(-d * d / .034)); }); L.push(m); } T.push(L); } return T; })();
SFA.sim({
  id:"ub-c03-osmose-gr", ch:"c03", tag:"Osmose · tonicité",
  titre:"Globule rouge : osmolarité contre tonicité",
  resume:"NaCl, eau pure, urée : un soluté qui traverse la membrane change l'osmolarité mais pas la tonicité. Regarde le globule gonfler, éclater ou se ratatiner.",
  but:"Compose une solution avec les curseurs (ou glisse la poignée bleue de la barre) et regarde le globule rouge, d'abord juste après l'immersion, puis à l'équilibre. Glisse la maquette pour la tourner.",
  aRetenir:"L'eau suit l'osmolarité des solutés NON pénétrants : la tonicité efficace = 2·[NaCl] + [glucose] (solutés qui ne traversent pas). Un soluté qui traverse (urée) compte dans l'osmolarité totale, pas dans la tonicité. Volume à l'équilibre : V/V₀ = 300 / tonicité (mOsm/L). Pont : chimie, propriétés colligatives (Π = i·c·R·T).",
  piege:"Une solution d'urée à 300 mmol/L est isoosmotique mais HYPOtonique : l'urée entre, l'eau la suit, la cellule gonfle et éclate. Isoosmotique ≠ isotonique.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29.5, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), st = {na:154, gl:0, ur:0, V:.974, br:0, ue:0, al:1}, cle = "";
    var na = k.slider("NaCl", 0, 300, 1, 154, "mmol/L", stop), gl = k.slider("Glucose (supposé non pénétrant ici)", 0, 400, 1, 0, "mmol/L", stop), ur = k.slider("Urée (traverse librement)", 0, 400, 1, 0, "mmol/L", stop), tm = k.seg("Moment", [["imm", "Juste après l'immersion"], ["eq", "À l'équilibre"]], "eq", stop);
    function preset(a, b, d){ stop(); na.set(a); gl.set(b); ur.set(d); neuf(); }
    k.button("Sérum physiologique", function(){ preset(154, 0, 0); }, true); k.button("Eau pure", function(){ preset(0, 0, 0); }); k.button("NaCl concentré", function(){ preset(300, 0, 0); }); k.button("Urée 300 (piège)", function(){ preset(0, 0, 300); });
    var demo = D.demo(k, function(){ tm.set("eq"); orb.remet(); drive(0); }), ro = k.readouts(["Osmolarité extérieure (mOsm/L)", "Tonicité efficace (mOsm/L)", "V / V₀", "Verdict"]), nt = D.note(k);
    k.note("Modèle d'osmomètre idéal : NaCl dissocié (i = 2), pas de coefficient osmotique, pas de volume non osmotique (en vrai, l'hémoglobine occupe de la place : dans NaCl 1,8 %, le globule perd plutôt un tiers de son volume). Le glucose est supposé non pénétrant par simplification (il est en réalité transporté par GLUT1 puis métabolisé).", "warn");
    function stop(){ demo.stop(); } function neuf(){ st.V = 1; st.br = 0; st.ue = 0; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : quatre bains, un globule neuf à chaque fois ; tout vient du temps ---- */
    function drive(t){ st.gl = 0; st.ue = 0; if (t < 12.8 || t >= 29){ st.na = t >= 29 ? 154 : va(t, [[7, 154], [7.8, 0]]); st.ur = 0; st.V = t >= 29 ? .974 : va(t, [[7.3, .974], [10.2, 1.55]]); st.br = t >= 29 ? 0 : D.u(t, 10.2, 11.4); } else if (t < 17.4){ st.na = va(t, [[12.8, 154], [13.5, 300]]); st.ur = 0; st.V = va(t, [[13.1, .974], [15.2, .5]]); st.br = 0; } else { st.na = 0; st.ur = 300; st.ue = D.u(t, 20.2, 22.4); st.V = va(t, [[20.5, 1], [22.8, 1.55]]); st.br = D.u(t, 22.8, 24); }
      st.al = Math.min(1, t < 1 ? 1 : 1, Math.abs(t - 12.8) * 4, Math.abs(t - 17.4) * 4, Math.abs(t - 29) * 4); na.set(Math.round(st.na)); gl.set(0); ur.set(Math.round(st.ur)); }
    var TI = [[0, "Qu'est-ce qui fait éclater un globule ?", ""], [3.2, [["NaCl à 0,9 % : "], ["rien ne bouge", "#0f7a5c"]], ["autant de particules dehors que dedans"]], [7.2, [["Eau pure : "], ["elle entre", EAU]], ["le globule gonfle, puis sa membrane cède"]], [13, [["Trop de sel : "], ["il se ratatine", "#c8372d"]], ["l'eau sort, il perd la moitié de son volume"]], [17.6, [["Et avec de l'"], ["urée", URC], [" ?"]], ["300 dehors, 300 dedans : il devrait tenir"]], [20.7, [["L'urée entre", URC], [", l'eau la suit"]], ["elle ne retient pas l'eau dehors : il éclate", "elle ne retient pas l'eau dehors"]], [24.8, [["Il éclate si la "], ["tonicité", "#0f7a5c"], [" est basse"]], ["elle ne compte que ce qui reste dehors", "seul compte ce qui reste dehors"]]];
    c.pointer(function(type, q){ var p = V.pt(q), g = G.g, h = g && Math.abs(p.x - g[0]) < 24 && Math.abs(p.y - g[1]) < 24; if (orb.geste(type, p, h || p.y > 410)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < 410 ? "grab" : "default"; return; } if (type === "down" && h){ stop(); drag = true; } if (drag && (type === "down" || type === "drag")) na.set(D.clamp(Math.round((p.x - G.x0) / G.ec / 2), 0, 300)); if (type === "up") drag = false; });
    function modele(a, b, d){ var o = 2 * a + b + d, t = 2 * a + b, im = tm.value === "imm" && !demo.on, z = im ? o : t; return {osm:o, ton:t, V:z > 0 ? Math.min(9, 300 / z) : 9}; }
    /* ---- le globule : surface de révolution, facettes rangées du fond vers l'avant ---- */
    function globule(x, Y, dk){ var vv = st.V, pic = D.clamp((.92 - vv) / .32, 0, 1), u = vv >= 1 ? forme(vv) : .5 * pic, e = Math.pow(Math.min(1, vv) / (vv >= 1 ? 1 : VT[Math.round(u * 40)]), 1 / 3), i, j, P = [], F = [], se = Y.ry / Y.rx, ce = Math.sqrt(1 - se * se), br = st.br, rot = T0 * .10, ta = (.24 + .05 * Math.sin(T0 * .9)) * (1 - u * .6), ct = Math.cos(ta), si = Math.sin(ta), q2 = Math.SQRT1_2;
      function pose(a, b, z){ var f = (a + b) * q2, g = (a - b) * q2, f2 = f * ct + z * si; return [(f2 + g) * q2, (f2 - g) * q2, z * ct - f * si]; }
      /* demi-largeur de la déchirure à la rangée i : les sommets du trou sont ramenés sur son bord */
      function large(i){ var q = (i * 26 / NT - 9) / 9; return br > 0 && Math.abs(q) < 1 ? (3 + 12 * br) * Math.sqrt(1 - q * q) * (1 + .13 * Math.sin(i * 1.5)) : 0; }
      for (i = 0; i <= NT; i++){ var L = [], th = Math.PI * i / NT, pr = prof(th, u), p1 = prof(Math.min(Math.PI, th + .03), u), p0 = prof(Math.max(0, th - .03), u), nr = -(p1[1] - p0[1]), nz = p1[0] - p0[0], nl = Math.hypot(nr, nz) || 1; var wi = large(i); for (j = 0; j < NP; j++){ var dj = (j - 14 + NP * 1.5) % NP - NP / 2, jj = wi > 0 && Math.abs(dj) < wi ? 14 + (dj >= 0 ? wi : -wi) : j, ph = jj / NP * 6.28319 + rot, b = 1 + pic * (.24 * PIC[i][j] - .06), R = RG * e * b, h = R; if (br > 0){ R *= 1 + .06 * br; h *= 1 - .42 * br * (1 + .25 * Math.sin(ph * 3)); } var v = pose(pr[0] * R * Math.cos(ph), pr[0] * R * Math.sin(ph), pr[1] * h), n = pose(nr / nl * Math.cos(ph), nr / nl * Math.sin(ph), nz / nl); v[2] += ZG + .008 * Math.sin(T0 * 1.7) - .10 * br; L.push([v, n, PIC[i][j]]); } P.push(L); }
      for (i = 0; i < NT; i++) for (j = 0; j < NP; j++){ var A = P[i][j], B = P[i][(j + 1) % NP], C = P[i + 1][(j + 1) % NP], E = P[i + 1][j], n = [(A[1][0] + C[1][0]) / 2, (A[1][1] + C[1][1]) / 2, (A[1][2] + C[1][2]) / 2], q = Y.prof(n[0], n[1]) / Y.rx * ce + n[2] * se; if (br > 0){ if (j === 13 && (large(i) > 0 || large(i + 1) > 0)) continue; } else if (q < -.02 && pic <= 0) continue;
        var g = (Y.prof(1, 0) * n[1] - Y.prof(0, 1) * n[0]) / Y.rx, li = .30 * q + .52 * n[2] + .34 * g, x0 = Math.sin(Math.PI * (i + .5) / NT), cre = (1 - u) * (1 - pic) * D.ease(1 - D.clamp((x0 - .12) / .62, 0, 1)) * (n[2] > 0 ? 1 : 0), bor = (1 - u) * (1 - pic) * Math.exp(-Math.pow((x0 - .80) / .14, 2)) * (n[2] > 0 ? 1 : 0); F.push([Y.prof((A[0][0] + C[0][0]) / 2, (A[0][1] + C[0][1]) / 2) * ce + (A[0][2] + C[0][2]) / 2 * Y.rx * se, A[0], B[0], C[0], E[0], q < 0 ? -.55 : li - .60 * cre + .16 * bor + pic * (.35 * (A[2] + C[2]) / 2 - .16)]); }
      F.sort(function(a, b){ return a[0] - b[0]; }); var base = D.mix("#d3322b", "#eab0a6", br * .85); x.save(); x.lineWidth = .9; x.lineJoin = "round"; F.forEach(function(f){ var l = f[5] - .30, co = l > 0 ? D.shade(base, Math.min(.6, .30 * l + 1.5 * Math.pow(Math.max(0, l - .22), 1.6))) : D.shade(base, Math.max(-.62, .85 * l)); x.fillStyle = x.strokeStyle = co; x.beginPath(); for (var m = 1; m < 5; m++){ var g = Y.I(f[m][0], f[m][1], f[m][2]); x[m === 1 ? "moveTo" : "lineTo"](g[0], g[1]); } x.closePath(); x.fill(); x.stroke(); }); x.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), a = on ? st.na : +na.value, b = on ? 0 : +gl.value, d = on ? st.ur : +ur.value, m = modele(a, b, d), ecl = st.br > .05, vt = D.fx(st.V, 2), i;
      Q.fond(ctx, c.W, c.H); var ver = m.V > 1.5 ? "lyse" : m.V < .8 ? "rétraction (hypertonique)" : m.V > 1.1 ? "gonflement (hypotonique)" : "isotonique";
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + .3)); else Q.head(ctx, W, ecl ? [["Hémolyse : "], ["il a éclaté", "#c8372d"]] : m.V > 1.5 ? [["L'eau entre : "], ["il gonfle", EAU]] : [["Volume : "], [D.fx(m.V, 2) + " V₀", m.V < .8 || m.V > 1.1 ? "#c8372d" : "#0f7a5c"]], ["osmolarité " + D.fx(m.osm, 0) + ", tonicité " + D.fx(m.ton, 0) + " mOsm/L" + (tm.value === "imm" ? " ; juste après l'immersion" : " ; à l'équilibre"), "osmolarité " + D.fx(m.osm, 0) + ", tonicité " + D.fx(m.ton, 0)]);
      var SS = Math.min((W - 20) / 4.05, 103), Y = Q.cadre(SS, W / 2 + .12 * SS, mob ? 262 : 274, dk, orb, [[-1.38, -.98, -.45], [1.18, -.98, -.45], [1.18, 1.15, -.45], [-1.38, 1.15, -.45], [-1.22, 1.0, 1.84], [-1, -.8, .93]], W, 80, 408), I = Y.I;
      Q.scene(ctx, function(){ var eauC = dk ? "#2c6a94" : "#a9d8f2", vr = dk ? "rgba(190,215,245,.8)" : "rgba(50,95,140,.75)", lv = .78, hv = .93;
        Q.calque(mem, ctx, W, H, "d" + W + Y.S.toFixed(1), function(x){ Y.socle(x, -1.38, 1.18, -.98, 1.15, {sol:"carrelage", ep:.15}); Y.poly(x, [[-.95, -.72, 0], [1.1, -.72, 0], [1.1, .92, 0], [-.95, .92, 0]], dk ? "#0b1830" : "#34587f", .2); });
        function arete(p, q, w){ var A = I(p[0], p[1], p[2]), B = I(q[0], q[1], q[2]); D.line(ctx, [A, B], vr, w || 1.6); }
        /* fond de la cuve, parois arrière, eau */
        Y.poly(ctx, [[-1, -.8, 0], [1, -.8, 0], [1, .8, 0], [-1, .8, 0]], D.shade(eauC, -.12)); Y.poly(ctx, [[-1, -.8, 0], [1, -.8, 0], [1, -.8, lv], [-1, -.8, lv]], D.shade(eauC, dk ? -.1 : .28)); Y.poly(ctx, [[-1, -.8, 0], [-1, .8, 0], [-1, .8, lv], [-1, -.8, lv]], D.shade(eauC, dk ? -.2 : .12)); arete([-1, -.8, 0], [-1, -.8, hv]); arete([-1, -.8, 0], [1, -.8, 0], 1); arete([-1, -.8, 0], [-1, .8, 0], 1); arete([-1, -.8, hv], [1, -.8, hv]); arete([-1, -.8, hv], [-1, .8, hv]);
        if (st.br > 0) Y.poly(ctx, [[-1, -.8, .01], [1, -.8, .01], [1, .8, .01], [-1, .8, .01]], "#e0564a", .22 * st.br);
        ctx.save(); ctx.globalAlpha *= st.al; Y.disque(ctx, .04, .04, .012, RG * .92, "#0c2c50", .22);
        /* solutés : une bille = 10 mOsm/L */
        var uf = forme(Math.max(1, st.V)), rg = RG * D.lerp(1, .84, uf) * (st.V < 1 ? .9 : 1) + .06, rz = RG * D.lerp(.34, .84, uf) + .07; var NB = [[Math.round(2 * a / 10), NAC], [Math.round(b / 10), GLC], [Math.round(d / 10), URC]], LL = [], n = 0, pris = 0; NB.forEach(function(z, s){ for (i = 0; i < z[0] && n < POS.length; i++, n++) (function(p, s, i, col){ var f = s === 2 ? D.clamp(st.ue * 1.5 - i / Math.max(1, z[0]) * .5, 0, 1) * .5 : 0, ent = s === 2 && i % 2 === 0 ? D.ease(Math.min(1, f * 2)) : 0, A = D.lerp(p[0], p[0] * .25, ent) + .025 * Math.sin(T0 * 1.1 + p[3]), B = D.lerp(p[1], p[1] * .25, ent) + .025 * Math.cos(T0 * .9 + p[3] * 2), C = D.lerp(p[2], ZG, ent) + .02 * Math.sin(T0 * 1.3 + p[3] * 3), gr = st.br > .5 ? 0 : Math.hypot(Math.hypot(A, B) / rg, (C - ZG) / rz); if (gr < 1 && !ent){ A = D.clamp(A / Math.max(.05, gr), -.94, .94); B = D.clamp(B / Math.max(.05, gr), -.74, .74); C = D.clamp(ZG + (C - ZG) / Math.max(.05, gr), .05, .74); } if (ent >= .97) return; LL.push([Y.prof(A, B), function(){ Y.bille(ctx, A, B, C, s === 0 ? .038 : s === 1 ? .05 : .042, col); }]); })(POS[n], s, i, z[1]); });
        LL.sort(function(p, q){ return p[0] - q[0]; }); var pg = 0; LL.forEach(function(z){ if (!pg && z[0] >= 0){ globule(ctx, Y, dk); pg = 1; } z[1](); }); if (!pg) globule(ctx, Y, dk);
        /* hémoglobine qui s'échappe */
        if (st.br > 0) for (i = 0; i < 46; i++){ var an = .7 + .9 * ((i * .618) % 1) * 2.4 - .6, rr = .3 + st.br * (.25 + .75 * ((i * .414) % 1)) * .85 + .02 * Math.sin(T0 + i), A = D.clamp(rr * Math.cos(an), -.93, .93), B = D.clamp(rr * Math.sin(an), -.73, .73); ctx.save(); ctx.globalAlpha *= Math.min(1, st.br * 3) * .9; Y.bille(ctx, A, B, .12 + .52 * ((i * .27) % 1), .03, "#d8362f"); ctx.restore(); }
        /* flèches de l'eau */
        var dv = on ? (t > 7.3 && t < 10.3 || t > 20.6 && t < 22.9 ? 1 : t > 13.2 && t < 15.6 ? -1 : 0) : Math.abs(m.V - st.V) > .03 && !st.br ? (m.V > st.V ? 1 : -1) : 0; if (dv) [.1, 1.47, 2.75, -1.1].forEach(function(an, j){ var s = (T0 * .9 + j * .2) % 1, r0 = dv > 0 ? 1.12 - .16 * s : .68 + .16 * s, r1 = r0 - dv * .32, al = Math.sin(Math.PI * s), cx = Math.cos(an), cy = Math.sin(an) * .9; ctx.save(); ctx.globalAlpha *= .25 + .75 * al; Y.fleche(ctx, [cx * (r0 + dv * .012), cy * (r0 + dv * .012), ZG + .04], [cx * (r1 - dv * .03), cy * (r1 - dv * .03), ZG + .04], mob ? 7 : 8.5, "#ffffff"); Y.fleche(ctx, [cx * r0, cy * r0, ZG + .04], [cx * r1, cy * r1, ZG + .04], mob ? 4.5 : 5.5, EAU); ctx.restore(); });
        ctx.restore();
        /* surface de l'eau, parois avant */
        Y.poly(ctx, [[-1, -.8, lv], [1, -.8, lv], [1, .8, lv], [-1, .8, lv]], st.br > 0 ? D.mix(dk ? "#4b8fbf" : "#d5effc", "#e88078", st.br * .6) : dk ? "#4b8fbf" : "#d5effc", .20); Y.poly(ctx, [[-1, .8, 0], [1, .8, 0], [1, .8, lv], [-1, .8, lv]], st.br > 0 ? D.mix("#7cc2ea", "#e05a50", st.br * .7) : "#7cc2ea", .17); Y.poly(ctx, [[1, -.8, 0], [1, .8, 0], [1, .8, lv], [1, -.8, lv]], st.br > 0 ? D.mix("#4e9fd0", "#c9443b", st.br * .7) : "#4e9fd0", .20);
        [[[-1, .8, lv], [1, .8, lv]], [[1, .8, lv], [1, -.8, lv]], [[-1, -.8, lv], [1, -.8, lv]], [[-1, -.8, lv], [-1, .8, lv]]].forEach(function(z){ var A = I(z[0][0], z[0][1], z[0][2]), B = I(z[1][0], z[1][1], z[1][2]); D.line(ctx, [A, B], dk ? "rgba(150,205,240,.8)" : "rgba(255,255,255,.95)", 1.8); });
        arete([-1, .8, 0], [1, .8, 0]); arete([1, .8, 0], [1, -.8, 0]); arete([-1, .8, 0], [-1, .8, hv]); arete([1, .8, 0], [1, .8, hv], 2); arete([1, -.8, 0], [1, -.8, hv]); arete([-1, .8, hv], [1, .8, hv], 2); arete([1, .8, hv], [1, -.8, hv], 2); [[.86, .801, .1], [.86, .801, .3]].forEach(function(){}); D.line(ctx, [I(-.86, .8, .08), I(-.86, .8, .62)], "rgba(255,255,255,.55)", 3);
        /* potence et poche de perfusion */
        var mt = dk ? "#9fb4cf" : "#7d8ea3"; Y.ombre(ctx, -1.22, 1.0, .13, .25); Y.cyl(ctx, -1.22, 1.0, 0, .12, .05, mt); Y.tige(ctx, [-1.22, 1.0, .05], [-1.22, 1.0, 1.8], .035, mt); Y.tige(ctx, [-1.22, 1.0, 1.8], [-.84, .62, 1.8], .03, mt); var col = d > 0 ? URC : b > 0 ? GLC : a > 0 ? NAC : "#8fd0f5", p = I(-.84, .62, 1.74), lw = SS * .38, lh = SS * .50, x0 = p[0] - lw / 2, y0 = p[1]; D.line(ctx, [[p[0], p[1] - 4], [p[0], p[1] + 5]], mt, 2); var tb = I(-.84, .62, .92); D.line(ctx, [[p[0], y0 + lh], [p[0], y0 + lh + 10], [tb[0], tb[1]]], dk ? "#cfe0f6" : "#ffffff", 4); D.line(ctx, [[p[0], y0 + lh], [p[0], y0 + lh + 10], [tb[0], tb[1]]], D.mix(col, "#ffffff", .35), 2);
        D.rr(ctx, x0, y0 + 3, lw, lh, 7); ctx.fillStyle = dk ? "rgba(200,220,245,.35)" : "rgba(255,255,255,.88)"; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = D.mix(col, "#ffffff", a + b + d > 0 ? .45 : .2); ctx.globalAlpha *= .85; ctx.fillRect(x0, y0 + 3 + lh * .24, lw, lh); ctx.restore(); D.rr(ctx, x0, y0 + 3, lw, lh, 7); ctx.strokeStyle = vr; ctx.lineWidth = 1.5; ctx.stroke(); for (i = 0; i < 4; i++) D.line(ctx, [[x0 + lw - 8, y0 + 3 + lh * (.36 + .15 * i)], [x0 + lw - 2, y0 + 3 + lh * (.36 + .15 * i)]], vr, 1.2);
        var dg = (T0 * .9) % 1, y1 = I(-.84, .62, .70)[1]; D.disc(ctx, tb[0], D.lerp(tb[1], y1, dg * dg), Math.max(2.2, SS * .026), D.mix(col, "#ffffff", .1)); G.poche = [p[0] + lw / 2, y0 + lh * .5]; });
      /* étiquettes */
      var seul = (a > 0) + (b > 0) + (d > 0) < 2, U1 = seul && !mob ? " mmol/L" : "", L = a + b + d <= 0 ? [["eau pure", EAU]] : on && a > 0 && a < 153.5 || on && a > 154.5 && a < 299.5 ? [["NaCl", NAC]] : [a > 0 ? [Math.round(a) === 154 && !b && !d ? "NaCl 0,9 %" : Math.round(a) === 300 && !b && !d ? "NaCl 1,8 %" : "NaCl " + D.fx(a, 0) + U1, NAC] : 0, b > 0 ? ["glucose " + D.fx(b, 0) + U1, D.OTX] : 0, d > 0 ? ["urée " + D.fx(d, 0) + U1, URC] : 0].filter(Boolean); if ((mob || !seul) && a + b + d > 0 && L[0][0].indexOf("%") < 0 && L[0][0] !== "NaCl") L.push(["mmol/L", "#5f6b7a"]); L = L.map(function(z){ return [z[0], z[1], mob ? 13.5 : 15]; }); Q.tag(ctx, G.poche[0] + (L.some(function(z){ return z[0].length > 12; }) ? 84 : 62), D.clamp(G.poche[1] - 8, 92 + L.length * 9, 360), L, G.poche[0] - 1, G.poche[1], W);
      var g = I(.16, -.5, ZG + .1); Q.tag(ctx, W - 62, mob ? 112 : 108, ecl ? [["il a éclaté", "#c8372d", mob ? 14 : 15]] : [["volume", "#10305c", 14], [D.fx(on ? st.V : Math.min(st.V, 1.55), 2) + " V₀", st.V < .8 || st.V > 1.1 ? "#c8372d" : "#0f7a5c", mob ? 15 : 17]], g[0], g[1], W);
      if (!SFA.studio) orb.conseil(ctx, 92, 396, T0);
      /* carte : ce qui est dehors, ce qui retient l'eau, le volume */
      var yc = 412, x1 = 14, wc = W - 28; Q.carte(ctx, x1, yc, wc, H - yc - 12); var bx = x1 + (mob ? 94 : 108), bw = wc - (mob ? 94 : 108) - 58, mx = Math.max(600, m.osm), ec = bw / mx, hb = 22, y1 = yc + 35, y2 = yc + 67; G.x0 = bx; G.ec = ec;
      D.T(ctx, mob ? "en mOsm/L" : "dehors, en mOsm/L", x1 + 14, yc + 17, {s:13, w:700, c:D.MUT, a:"left"});
      [[y1, "osmolarité", [[2 * a, NAC], [b, GLC], [d, URC]], m.osm], [y2, "tonicité", [[2 * a, NAC], [b, GLC]], m.ton]].forEach(function(z){ D.T(ctx, z[1], bx - 14, z[0] + hb / 2, {s:mob ? 13.5 : 15, w:800, a:"right"}); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx, z[0], bw, hb, 6); ctx.clip(); ctx.fillStyle = dk ? "#22344f" : "#e6ecf3"; ctx.fillRect(bx, z[0], bw, hb); var q = bx; z[2].forEach(function(s){ ctx.fillStyle = s[1]; ctx.fillRect(q, z[0], s[0] * ec, hb); q += s[0] * ec; }); ctx.restore(); }); D.T(ctx, D.fx(z[3], 0), bx + bw + 14, z[0] + hb / 2, {s:16, w:800, a:"left"}); });
      var xi = bx + 300 * ec; D.line(ctx, [[xi, y1 - 5], [xi, y2 + hb + 6]], "#c8372d", 2, [5, 4]); D.T(ctx, "dedans : 300", xi, y2 + hb + 15, {s:13.5, w:800, c:D.RED});
      if (!on){ G.g = [bx + 2 * a * ec, y1 + hb / 2]; D.appel(ctx, G.g[0], G.g[1], 8, NAC, T0); D.dot(ctx, G.g[0], G.g[1], NAC, 8); } else G.g = null;
      var xx = x1 + wc - 14; [["urée", URC], ["glucose", GLC], ["NaCl", NAC]].forEach(function(z){ xx -= D.tw(ctx, z[0], 13, 700); D.T(ctx, z[0], xx, yc + 17, {s:13, w:700, c:D.MUT, a:"left"}); xx -= 9; D.raw(ctx, function(){ D.disc(ctx, xx, yc + 17, 4.5, z[1]); }); xx -= 13; });
      /* réglette du volume */
      var yv = yc + 153, vx = function(v){ return bx + (D.clamp(v, .4, 1.6) - .4) / 1.2 * bw; }; D.T(ctx, "volume", bx - 14, yv, {s:mob ? 13.5 : 15, w:800, a:"right"}); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx, yv - 6, bw, 12, 6); ctx.clip(); [[.4, .8, "#e9a29a"], [.8, 1.1, "#58b894"], [1.1, 1.5, "#8cc7ee"], [1.5, 1.6, "#d8362f"]].forEach(function(z){ ctx.fillStyle = dk ? D.shade(z[2], -.3) : z[2]; ctx.fillRect(vx(z[0]), yv - 6, vx(z[1]) - vx(z[0]) + 1, 12); }); ctx.restore(); });
      [[.5, "½ V₀"], [1, "V₀"], [1.5, "1,5 V₀"]].forEach(function(z){ D.T(ctx, z[1], vx(z[0]), yv + 19, {s:13, w:700, c:z[0] === 1.5 ? D.RED : D.MUT}); }); D.T(ctx, "éclate", vx(1.5), yv - 17, {s:13, w:800, c:D.RED}); D.dot(ctx, vx(st.V), yv, D.INK, 8);
      V.end();
      ro.set(0, D.fx(m.osm, 0)); ro.set(1, D.fx(m.ton, 0)); ro.set(2, m.V >= 9 ? "∞ (il éclate)" : D.fx(m.V, 2)); ro.set(3, ver);
      nt(d > 0 && (tm.value === "imm" && !on || on && t < 20.2) ? "Juste après l'immersion, l'urée n'est pas encore entrée : l'eau suit l'osmolarité totale. Elle entre ensuite, et l'eau la suit." : "Intérieur du globule : ≈ 300 mOsm/L de solutés qui ne sortent pas. À l'équilibre V = 300/tonicité × V₀ ; il éclate vers 1,5 V₀ (sa membrane ne s'étire presque pas).", ver === "isotonique" ? "" : "warn"); }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { st.al = 1; var m = modele(+na.value, +gl.value, +ur.value), im = tm.value === "imm", cb = Math.min(1.56, m.V); if (m.V <= 1.5 && st.br > 0){ st.V = 1; st.br = 0; } st.ue = D.clamp(st.ue + (im || +ur.value === 0 ? -dt * 2 : dt * .5), 0, 1); if (st.br <= 0) st.V += D.clamp(cb - st.V, -.55 * dt, .55 * dt) * (Math.abs(cb - st.V) < .004 ? 1 : 1); if (st.V >= 1.5 && m.V > 1.5) st.br = Math.min(1, st.br + dt * .9); } render(); }).play();
  }
});
})();
/* </v8 ub-c03-osmose-gr> */

/* <v8 ub-c03-transporteur-saturation> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un morceau de membrane vu en coupe, six transporteurs qui basculent ; occupés, ils plafonnent */
var Q = D.Q, H = 620;
SFA.sim({
  id:"ub-c03-transporteur-saturation", ch:"c03", tag:"Transports",
  titre:"Diffusion simple contre transporteur : saturation et compétition",
  resume:"Six transporteurs basculent un par un : quand ils sont tous occupés, le flux plafonne à Jmax ; un compétiteur leur vole des places.",
  but:"Glisse le point le long de la courbe pour changer la concentration extérieure : les transporteurs se remplissent jusqu'à la saturation, tandis que la diffusion simple à travers les lipides reste proportionnelle. Ajoute un compétiteur (rouge) et observe Km apparent. Glisse la maquette pour la tourner.",
  aRetenir:"Diffusion simple : J = k·C (droite, jamais saturée). Transport facilité (uniport) : J = Jmax·C / (Km + C), saturable et spécifique ; Jmax = nombre de transporteurs × vitesse de cycle, et J = Jmax/2 quand C = Km. Un compétiteur augmente Km apparent (Km·(1 + I/Ki)) sans changer Jmax. Un canal ou un transporteur facilité va dans le sens du gradient ; seul le transport actif travaille CONTRE le gradient, au prix d'énergie : l'ATP pour une pompe (Na⁺/K⁺ : 3 Na⁺ sortent, 2 K⁺ entrent par ATP), le gradient de Na⁺ pour un cotransport (Na⁺/glucose).",
  piege:"Le transport facilité est PASSIF : il n'utilise pas d'ATP et s'arrête à l'équilibre. Saturé ne veut pas dire actif.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.6, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c);
    var jm = k.slider("Jmax (nombre de transporteurs × vitesse)", 20, 200, 5, 100, "µmol/min", stop), km = k.slider("Km du transporteur", 0.5, 10, 0.5, 2, "mmol/L", stop), kd = k.slider("Constante de diffusion simple k", 0, 10, 0.1, 2, "µmol/min par mmol/L", stop);
    var I = k.slider("Concentration du compétiteur I", 0, 20, 0.5, 0, "mmol/L", stop), Ki = k.slider("Ki du compétiteur", 0.5, 10, 0.5, 2, "mmol/L", stop), C = k.slider("Concentration extérieure C", 0, 20, 0.5, 5, "mmol/L", stop);
    var demo = D.demo(k, function(){ jm.set(100); km.set(2); kd.set(2); Ki.set(2); orb.remet(); drive(0); }), ro = k.readouts(["Km apparent", "Flux facilité", "Flux diffusion simple", "Transporteurs occupés"]), nt = D.note(k), v = {C:2, I:0};
    function lire(){ v = {C:+C.value, I:+I.value}; }
    function stop(){ demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v = {C:va(t, [[7.2, 2], [10.2, 18]]), I:0}; C.set(Math.round(v.C * 2) / 2); I.set(Math.round(v.I * 2) / 2); }
    function mod(){ var x = v.C / km.value, y = v.I / Ki.value, q = 1 + x + y, kma = km.value * (1 + y); return {kma:kma, jf:jm.value * v.C / (kma + v.C), jd:kd.value * v.C, s:x / q, i:y / q}; }
    /* le compétiteur reste aux curseurs : il ne fait pas partie de la question de la démo */
    var TI = [[0, null], [3.4, [["Peu de sucre : ", 0], ["50 µmol/min", "#6236c4"]], ["3 transporteurs sur 6 sont occupés"]], [7.2, "9 fois plus de sucre dehors"],
      [10.4, [["Seulement ", 0], ["1,8 fois plus vite", "#6236c4"]], ["90 µmol/min : les six sont presque toujours occupés", "90 µmol/min : les six presque tous occupés"]], [15.4, [["Par les lipides : ", 0], ["aucun plafond", "#0f7a5c"]], ["diffusion simple : 36 µmol/min"]],
      [20.2, [["Non : ", 0], ["plafond à 100 µmol/min", "#6236c4"]], ["presque plus aucun transporteur libre"]]];
    /* question sur deux lignes, même corps */
    function titre2(ctx, W, L, al){ var n = D.dk(ctx), s = W < 420 ? 25 : 29; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = n ? "#ffffff" : "#10305c"; do { ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; s -= 0.5; } while (L.some(function(z){ return ctx.measureText(z).width > W - 32; }) && s > 15); L.forEach(function(z, i){ ctx.fillText(z, W / 2, 29 + i * 33); }); ctx.restore(); }); }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 16 && p.x < A.R + 16 && p.y > A.T - 16 && p.y < A.B + 24; if (orb.geste(type, p, h || p.y > 440)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < 440 ? "grab" : "default"; return; }
      if (type === "down" && h) drag = true; if (drag && (type === "down" || type === "drag")){ demo.stop(); C.set(D.clamp(Math.round(A.ix(p.x) * 2) / 2, 0, 20)); lire(); } if (type === "up") drag = false; });
    /* géométrie : la membrane flotte entre le dehors (dessus) et le cytoplasme (dessous) */
    var A0 = -1.5, A1 = 1.5, B0 = -0.5, B1 = 0.36, BS = 0.60, Z0 = 0.42, Z1 = 0.66, ZM = 0.54, ZH = 1.08, NT = 6, rnd = S.bio.rng(9), OFF = [0, 3, 1, 4, 2, 5], EX = [], ph = 0, dedans = [], cross = [], acc = 0, VERT = "#22a06b", ROUGE = "#e0452f", LX = [], OC = [];
    for (var z = 0; z < 62; z++) EX.push([rnd(), rnd(), rnd(), rnd() * 6.28]); for (z = 0; z < NT; z++) LX.push(A0 + (A1 - A0) * (z + 0.5) / NT);
    /* prisme : contour convexe dans le plan (a, c), du fond b0 vers l'avant b1 */
    function prisme(x, Y, L, b0, b1, col){ var al = Math.PI / 4 + orb.a, ep = 0.6154797 + orb.e, n = L.length, i, s = 0; for (i = 0; i < n; i++){ var p = L[i], q = L[(i + 1) % n]; s += p[0] * q[1] - q[0] * p[1]; }
      for (i = 0; i < n; i++){ p = L[i]; q = L[(i + 1) % n]; var da = q[0] - p[0], dc = q[1] - p[1], g = s > 0 ? 1 : -1, na = dc * g, nc = -da * g, f = Math.hypot(na, nc) || 1; if (na * Math.sin(al) * Math.cos(ep) + nc * Math.sin(ep) > 0) Y.poly(x, [[p[0], b0, p[1]], [q[0], b0, q[1]], [q[0], b1, q[1]], [p[0], b1, p[1]]], D.shade(col, nc / f > 0 ? 0.10 + 0.22 * nc / f : -0.30)); }
      Y.poly(x, L.map(function(p){ return [p[0], b1, p[1]]; }), col); }
    function rot(s){ return D.ease(s); }
    /* s = 0 : poche ouverte vers le dehors ; s = 1 : vers le cytoplasme */
    function transp(x, Y, a, s, charge, zc, pale){ var gt = 0.014 + 0.070 * (1 - s), gb = 0.014 + 0.070 * s, h = 0.185, w = 0.155, col = pale ? (Y.n ? "#6f5bb8" : "#a894e6") : (Y.n ? "#8468e0" : "#6f4fd0");
      [-1, 1].forEach(function(g){ prisme(x, Y, [[a + g * gt, ZM + h], [a + g * (w - 0.035), ZM + h + 0.01], [a + g * w, ZM + h * 0.55], [a + g * w, ZM - h * 0.55], [a + g * (w - 0.035), ZM - h - 0.01], [a + g * gb, ZM - h]], B1 - 0.03, B1 + 0.13, col); });
      if (charge) Y.bille(x, a, B1 + 0.12, zc, 0.056, charge); }
    function tete(x, Y, a, b, z1, r, n){ var p = Y.I(a, b, z1), R = r * Y.S; D.disc(x, p[0], p[1], R, n ? "#a8823a" : "#d9a441"); D.disc(x, p[0] - R * 0.2, p[1] - R * 0.24, R * 0.72, n ? "#c69b4c" : "#f0c469"); }
    function decor(x, Y, n){ var i, j, na = 30, nb = 9, da = (A1 - A0) / na, db = (B1 - B0) / nb; Y.socle(x, A0, A1, B0, BS, {sol:n ? "#1f4a42" : "#cfeadb", ep:0.13});
      x.save(); x.filter = "blur(4px)"; Y.poly(x, [[A0 + 0.04, B0, 0.005], [A1, B0, 0.005], [A1, B1 + 0.12, 0.005], [A0 + 0.04, B1 + 0.12, 0.005]], "#0b3a2c", n ? 0.5 : 0.22); x.restore();
      /* dehors : volume d'eau, deux parois du fond */
      Y.poly(x, [[A0, B0, Z1], [A1, B0, Z1], [A1, B0, ZH], [A0, B0, ZH]], n ? "#2f5f9a" : "#ffffff", n ? 0.28 : 0.34); Y.poly(x, [[A0, B0, Z1], [A0, B1, Z1], [A0, B1, ZH], [A0, B0, ZH]], n ? "#2f5f9a" : "#ffffff", n ? 0.20 : 0.24);
      /* deux faces coupées : queues serrées entre deux rangées de têtes */
      var F = n ? "#7d6231" : "#f7dfa6", G1 = n ? "#6a5229" : "#ecca84"; Y.poly(x, [[A0, B1, Z0], [A1, B1, Z0], [A1, B1, Z1], [A0, B1, Z1]], F); Y.poly(x, [[A1, B0, Z0], [A1, B1, Z0], [A1, B1, Z1], [A1, B0, Z1]], G1); x.strokeStyle = n ? "#a8823a" : "#cf9f45"; x.lineWidth = Math.max(0.9, Y.S * 0.011);
      function queue(a, b, ua, ub){ [-1, 1].forEach(function(g){ [[Z1 - 0.045, ZM + 0.012], [Z0 + 0.045, ZM - 0.012]].forEach(function(z){ var p = Y.I(a + ua * g * 0.016, b + ub * g * 0.016, z[0]), q = Y.I(a + ua * g * 0.026, b + ub * g * 0.026, z[1]); x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); }); }); }
      for (i = 0; i < na; i++) queue(A0 + da * (i + 0.5), B1, 1, 0); for (j = 0; j < nb; j++) queue(A1, B0 + db * (j + 0.5), 0, 1);
      Y.poly(x, [[A0, B0, Z1], [A1, B0, Z1], [A1, B1, Z1], [A0, B1, Z1]], n ? "#a8823a" : "#e0ad4e");
      var L = []; for (i = 0; i < na; i++) for (j = 0; j < nb; j++) L.push([A0 + da * (i + 0.5), B0 + db * (j + 0.5)]); for (i = 0; i < na; i++) tete(x, Y, A0 + da * (i + 0.5), B1, Z0 + 0.03, 0.055, n); for (j = 0; j < nb; j++) tete(x, Y, A1, B0 + db * (j + 0.5), Z0 + 0.03, 0.055, n);
      L.sort(function(p, q){ return Y.prof(p[0], p[1]) - Y.prof(q[0], q[1]); }).forEach(function(p){ tete(x, Y, p[0], p[1], Z1, 0.058, n); }); }
    /* temps : chaque transporteur fait un cycle de durée D ∝ 1/Jmax quand il est chargé, puis attend ; rythme des entrées ∝ flux ; lip = scène « par les lipides » : les passages s'y suivent à pas régulier */
    var ng = 0; function avance(dt, m, lip){ var Dc = 1.7 * 100 / jm.value, i, oc = []; ph += dt * m.s / Dc; for (i = 0; i < NT; i++){ var f = (ph + OFF[i] / NT) % 1, e = m.s > 1e-6 && f < m.s ? ["s", f / m.s] : f < m.s + m.i ? ["i", (f - m.s) / m.i] : ["v", 0]; if (OC[i] && OC[i][0] === "s" && OC[i][1] < 0.62 && (e[0] !== "s" || e[1] >= 0.62)) dedans.push({a:LX[i], b:B1 + 0.12, c:ZM - 0.10, va:(rnd() - 0.5) * 0.22, vb:0.02 + rnd() * 0.07, t:0}); oc.push(e); } OC = oc;
      acc += dt * (lip ? 2.3 : m.jd * NT / (1.7 * 100)); while (acc > 1){ acc -= 1; var s = lip ? [0, 2, 4, 1, 3][ng++ % 5] : Math.floor(rnd() * 5); cross.push({a:A0 + 0.5 * (s + 1), u:0}); } cross.forEach(function(q){ q.u += dt / 1.8; if (q.u >= 1) dedans.push({a:q.a, b:B1 + 0.05, c:Z0 - 0.06, va:(rnd() - 0.5) * 0.2, vb:0.03 + rnd() * 0.06, t:0, d:1}); }); cross = cross.filter(function(q){ return q.u < 1; });
      dedans.forEach(function(q){ q.t += dt; q.a = D.clamp(q.a + q.va * dt, A0 + 0.08, A1 - 0.08); q.b = Math.min(BS - 0.07, q.b + q.vb * dt); q.c = Math.max(0.06, q.c - dt * 0.34); }); dedans = dedans.filter(function(q){ return q.t < 4.2; }); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), n = D.dk(ctx), m = mod(), i, lip = on ? D.ease(D.u(t, 15.4, 16)) * (1 - D.ease(D.u(t, 20.2, 20.7))) : 0; avance(dt || 0, m, lip > 0.5); Q.fond(ctx, c.W, c.H); var jt = D.nz(m.jf, 1), cc = D.nz(v.C, 1);
      if (on && !h[1]) titre2(ctx, W, ["9 fois plus de sucre dehors :", "9 fois plus vite dedans ?"], D.u(t, 0, 0.3)); else if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [["À " + cc + " mmol/L : ", 0], [jt + " µmol/min", v.I > 0 ? "#c8372d" : "#6236c4"]], v.I > 0 ? [D.nz(m.s * 100, 0) + " % des transporteurs occupés, " + D.nz(m.i * 100, 0) + " % pris par le rival", D.nz(m.s * 100, 0) + " % occupés, " + D.nz(m.i * 100, 0) + " % pris par le rival"] : [D.nz(m.s * 100, 0) + " % des transporteurs occupés ; par les lipides : " + D.nz(m.jd, 1) + " µmol/min", D.nz(m.s * 100, 0) + " % des transporteurs occupés"]);
      var SS = Math.min((W - 14) / 3.56, 107), Y = Q.cadre(SS, W / 2 + SS * 0.04, 88 + 2.06 * SS, n, orb, [[A0, B0, ZH], [A1, B0, ZH], [A0, B1, ZH], [A1, BS, -0.2], [A0, BS, -0.2], [A1, B0, -0.2]], W, 80, 436);
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ decor(x, Y, n); });
        /* molécules du cytoplasme, derrière les transporteurs en bas */
        var L = []; dedans.forEach(function(q){ L.push([q.a, q.b, function(){ ctx.save(); ctx.globalAlpha *= Math.min(1, (4.2 - q.t) / 1.2); if (q.c < 0.12) Y.disque(ctx, q.a + 0.02, q.b + 0.02, 0.002, 0.045, "#0b3a2c", 0.18); Y.bille(ctx, q.a, q.b, q.c, 0.056, VERT); ctx.restore(); }]); });
        cross.forEach(function(q){ L.push([q.a, B1 + 0.012, function(){ var zb = D.lerp(Z1 + 0.16, Z0 - 0.06, q.u), pb = Y.I(q.a, B1 + 0.06, zb); ctx.save(); ctx.globalAlpha *= Math.min(1, q.u * 8); if (lip > 0) D.disc(ctx, pb[0], pb[1], (0.056 + 0.012 * lip) * Y.S * 1.1 + 2.2 * lip, "#ffffff"); Y.bille(ctx, q.a, B1 + 0.06, zb, 0.056 + 0.012 * lip, VERT); ctx.restore(); }]); });
        if (lip > 0) [0, 1, 2, 3, 4].forEach(function(j){ L.push([A0 + 0.5 * (j + 1), B1 + 0.011, function(){ ctx.save(); ctx.globalAlpha *= lip; Y.fleche(ctx, [A0 + 0.5 * (j + 1), B1 + 0.06, Z1 + 0.20], [A0 + 0.5 * (j + 1), B1 + 0.06, Z0 - 0.16], 4, n ? "#5fd39a" : "#0f7a5c"); ctx.restore(); }]); });
        OC.forEach(function(e, j){ L.push([LX[j], B1 + 0.1, function(){ var u = e[1], s = 0, ch = null, zc = ZM + 0.10; if (e[0] === "s"){ s = u < 0.28 ? 0 : u < 0.56 ? rot((u - 0.28) / 0.28) : u < 0.76 ? 1 : 1 - rot((u - 0.76) / 0.24); if (u < 0.62){ ch = VERT; zc = u < 0.2 ? D.lerp(ZM + 0.42, ZM + 0.09, D.ease(u / 0.2)) : D.lerp(ZM + 0.09, ZM - 0.10, D.ease((u - 0.28) / 0.3)); } } else if (e[0] === "i"){ ch = ROUGE; zc = ZM + 0.10 + 0.25 * (1 - D.ease(Math.min(1, u * 5, (1 - u) * 5))); } ctx.save(); ctx.globalAlpha *= 1 - 0.72 * lip; transp(ctx, Y, LX[j], s, ch, zc, e[0] === "v"); ctx.restore(); }]); });
        Y.trie(ctx, L);
        /* molécules du dehors : leur nombre suit C (vert) et I (rouge) */
        var nS = Math.round(v.C * 2), nI = Math.round(v.I), M = []; for (i = 0; i < nS + nI && i < EX.length; i++) (function(o, r){ var a = A0 + 0.12 + (A1 - A0 - 0.24) * ((o[0] + 0.05 * Math.sin(T0 * 0.5 + o[3]) + 1) % 1), b = B0 + 0.1 + (B1 - B0 - 0.14) * ((o[1] + 0.06 * Math.cos(T0 * 0.43 + o[3]) + 1) % 1), z = Z1 + 0.10 + 0.28 * (0.5 + 0.5 * Math.sin(o[2] * 6.28 + T0 * 0.6)); M.push([a, b, function(){ Y.disque(ctx, a, b, Z1 + 0.05, 0.04, "#5b3a05", 0.16); Y.bille(ctx, a, b, z, 0.056, r ? ROUGE : VERT); }]); })(EX[(i * 7 + (i >= nS ? 3 : 0)) % EX.length], i >= nS); Y.trie(ctx, M); });
      /* étiquettes */
      var p0 = Y.I(A1 - 0.55, B0 + 0.05, ZH - 0.1), p1 = Y.I(A0 + 0.35, BS - 0.05, 0.02), fs = mob ? 14 : 15; Q.tag(ctx, W - 74, 104, [["dehors", "#10305c", fs], [cc + " mmol/L", "#0f7a5c", fs]], null, null, W);
      Q.tag(ctx, p1[0] - (mob ? 0 : 20) - 90 * Math.max(0, orb.a), p1[1] + 62, [["cytoplasme", "#10305c", fs]], p1[0], p1[1], W); if (!SFA.studio) orb.conseil(ctx, 98, 422, T0);
      /* carte : flux en fonction de la concentration, tracé au fur et à mesure pendant la démo */
      var y0 = 444; Q.carte(ctx, 14, y0, W - 28, H - y0 - 12); var ym = jm.value > 100 ? 220 : 110, A = G.A = D.plot(ctx, {L:58, R:W - 34, T:y0 + 36, B:H - 48, x0:0, x1:20, y0:0, y1:ym, xt:[0, 5, 10, 15, 20].map(function(q){ return [q, q === 0 && v.C < 1 ? null : "" + q]; }), yt:[0, ym / 2.2, ym / 1.1].map(function(q){ return [Math.round(q), q < 1 && v.C < 1 ? null : "" + Math.round(q)]; })}), vu = on ? (t < 7.2 ? 2 : Math.max(2, v.C)) : 20, full = on ? D.u(t, 20.2, 21) : 1;
      D.T(ctx, "flux (µmol/min)", 24, y0 + 16, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "C dehors (mmol/L)", A.R + 6, A.B + 26, {s:14, w:700, c:D.MUT, a:"right"});
      function cb(f, x1, col, w, da){ var P = [], x; for (x = 0; x <= x1 + 1e-6; x += 0.1){ var y = f(x); if (y > ym) break; P.push([A.X(x), A.Y(y)]); } if (P.length > 1) D.line(ctx, P, col, w, da); } var f0 = function(x){ return jm.value * x / (km.value + x); }, fi = function(x){ return jm.value * x / (m.kma + x); }, vx = Math.max(vu, 20 * full);
      var aj = on ? D.u(t, 20.2, 20.8) : 1, cj = on ? "#6236c4" : D.MUT; if (aj > 0){ ctx.save(); ctx.globalAlpha = aj; D.line(ctx, [[A.L, A.Y(jm.value)], [A.R, A.Y(jm.value)]], cj, on ? 2.4 : 1.6, [5, 4]); var pg = kd.value * 20 > jm.value; D.T(ctx, "plafond Jmax = " + D.nz(jm.value, 0), pg ? A.L + 8 : A.R, A.Y(jm.value) - 11, {s:14, w:800, c:cj, a:pg ? "left" : "right", halo:true}); ctx.restore(); }
      var ad = on ? D.u(t, 15.4, 16) : 1; if (ad > 0){ ctx.save(); ctx.globalAlpha = ad; cb(function(x){ return kd.value * x; }, on ? 20 * D.u(t, 15.4, 17.2) : 20, "#0f7a5c", 2.6, [7, 4]); ctx.restore(); }
      cb(f0, vx, "#6236c4", v.I > 0 ? 1.8 : 3.2, v.I > 0 ? [4, 4] : null); if (v.I > 0) cb(fi, 20, "#c8372d", 3.2);
      var lo = v.C > 12.5, lw = 112 / (A.R - A.L) * 20, xg = lo ? 3.2 : 20 - lw, xd = xg + lw, yh = A.Y(kd.value * xd) - 12; if (ad > 0.5 && kd.value > 0 && v.I === 0 && yh - 14 > A.Y(f0(xg)) && yh > A.T) D.T(ctx, "diffusion simple", A.X(xg), yh, {s:14, w:800, c:"#0f7a5c", a:"left"});
      var px = A.X(v.C), py = A.Y(m.jf); D.line(ctx, [[px, A.B], [px, py]], D.MUT, 1.3, [3, 4]); if (!on) D.appel(ctx, px, py, 9, "#6236c4", T0); if (ad > 0.5 && m.jd <= ym) D.dot(ctx, px, A.Y(m.jd), "#0f7a5c", 5); D.dot(ctx, px, py, v.I > 0 ? "#c8372d" : "#6236c4", 7.5); V.end();
      ro.set(0, D.nz(m.kma, 2) + " mmol/L"); var q1 = on && t < 3.4; ro.set(1, q1 ? "?" : jt + " µmol/min"); ro.set(2, on && t < 15.4 ? "?" : D.nz(m.jd, 1) + " µmol/min"); ro.set(3, q1 ? "?" : D.nz(m.s * 100, 0) + " %" + (v.I > 0 ? " (rival : " + D.nz(m.i * 100, 0) + " %)" : ""));
      nt(v.I > 0 ? "Le compétiteur (rouge) occupe des transporteurs sans être transporté : Km apparent monte, Jmax ne change pas. Avec assez de substrat, on retrouve le même plafond." : "Transporteur foncé : en plein cycle ; clair : il attend, poche ouverte vers le dehors. Une molécule à la fois : quand presque tous sont occupés, en ajouter dehors ne change presque plus rien. On compte seulement ce qui entre (concentration négligeable dedans). Cycles très ralentis, valeurs d'exemple."); }
    k.draw(function(){ if (!demo.on) lire(); render(0); }); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c03-transporteur-saturation> */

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
