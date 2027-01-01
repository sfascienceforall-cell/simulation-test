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
/* Biologie BA1 · chapitre 4 : communication cellulaire, excitabilité et homéostasie */

SFA.sim({
  id:"ub-c04-potentiel-action", ch:"c04", tag:"Excitabilité · classique",
  titre:"Potentiel d'action : seuil, tout ou rien et période réfractaire",
  resume:"Modèle de Hodgkin-Huxley : un stimulus sous le seuil ne donne rien ; au-dessus, un pic de même taille.",
  but:"Glisse sur la courbe pour suivre un instant : les canaux Na⁺ et K⁺ s'ouvrent ou se ferment sous tes yeux. Fais varier l'intensité du stimulus, active un second stimulus à intervalle réglable et bloque les canaux Na⁺ (TTX) ou K⁺ (TEA).",
  aRetenir:"Seuil : en dessous, la dépolarisation s'éteint ; au-dessus, un potentiel d'action d'amplitude fixe (≈ 100 mV) se déclenche : loi du tout ou rien. L'intensité est codée par la fréquence, pas par l'amplitude. Phase ascendante : ouverture des canaux Na⁺ voltage-dépendants ; repolarisation : inactivation de Na⁺ et ouverture de K⁺ ; période réfractaire : canaux Na⁺ inactivés. TTX bloque Na⁺ (pas de pic) ; TEA bloque K⁺ (repolarisation retardée).",
  piege:"Un stimulus plus fort ne donne pas un potentiel d'action plus grand, mais éventuellement plus fréquent. Pendant la période réfractaire absolue, aucun stimulus (même très fort) ne déclenche un second potentiel d'action.",
  build:function(k,S){
    var P=S.draw.palette, c=k.canvas(470);
    var I1=k.slider("Intensité du stimulus",0,40,0.5,10,"µA/cm²");
    var du=k.slider("Durée du stimulus",0.2,5,0.1,1,"ms");
    var tw=k.toggle("Second stimulus identique",false);
    var dl=k.slider("Délai du second stimulus",3,24,0.5,6,"ms");
    var dr=k.seg("Toxine",[["none","Aucune"],["ttx","TTX (bloque Na⁺)"],["tea","TEA (bloque K⁺)"]],"none");
    var B=S.bio, tcur=0, auto=true, cache=null, ckey='';
    var ro=k.readouts(["Potentiel maximal","Nombre de potentiels d'action","Verdict"]);
    function run(){
      var gNa=120*(dr.value==="ttx"?0:1), gK=36*(dr.value==="tea"?0:1), gL=0.3, ENa=50, EK=-77, EL=-54.387, dt=0.01, V=-65;
      function an(V){var x=V+55;return Math.abs(x)<1e-6?0.1:0.01*x/(1-Math.exp(-x/10));}
      function bn(V){return 0.125*Math.exp(-(V+65)/80);}
      function am(V){var x=V+40;return Math.abs(x)<1e-6?1:0.1*x/(1-Math.exp(-x/10));}
      function bm(V){return 4*Math.exp(-(V+65)/18);}
      function ah(V){return 0.07*Math.exp(-(V+65)/20);}
      function bh(V){return 1/(1+Math.exp(-(V+35)/10));}
      var n=an(V)/(an(V)+bn(V)), m=am(V)/(am(V)+bm(V)), h=ah(V)/(ah(V)+bh(V)), out=[], om=[], oh=[], on=[], sp=0, up=false, mx=-100;
      for(var i=0;i<=3000;i++){
        var t=i*dt, I=0;
        if(t>=2&&t<2+du.value) I+=I1.value;
        if(tw.value&&t>=2+dl.value&&t<2+dl.value+du.value) I+=I1.value;
        var dV=I-gNa*m*m*m*h*(V-ENa)-gK*n*n*n*n*(V-EK)-gL*(V-EL);
        m+=dt*(am(V)*(1-m)-bm(V)*m); h+=dt*(ah(V)*(1-h)-bh(V)*h); n+=dt*(an(V)*(1-n)-bn(V)*n); V+=dt*dV;
        if(!isFinite(V)) V=-65;
        if(V>mx) mx=V; if(V>0&&!up){sp++;up=true;} if(V<-20) up=false;
        if(i%10===0){ out.push(V); om.push(m); oh.push(h); on.push(n); }
      }
      return {v:out,m:om,h:oh,n:on,sp:sp,mx:mx};
    }
    c.pointer(function(t,p){ if(t==="down"||t==="drag"){ auto=false; var gh=c.H*.58, px=Math.max(0,Math.min(1,(p.x-46)/(c.W-62))); tcur=px*30; k.redraw(); } });
    function frame(dt){
      var ctx=c.ctx, W=c.W, H=c.H, GH=Math.round(H*.58); c.clear(); B.bg(c,"#fbfdff","#f1f5fa");
      var key=[I1.value,du.value,tw.value,dl.value,dr.value].join(); if(key!==ckey){ ckey=key; cache=run(); auto=true; tcur=0; }
      var r=cache; if(auto){ tcur+=dt*5; if(tcur>32) tcur=0; }
      var tc=Math.max(0,Math.min(29.99,tcur)), ix=Math.min(r.v.length-1,Math.round(tc*10));
      var fake={ctx:ctx,W:W,H:GH}, ax=S.draw.axes(fake,{x0:0,x1:30,y0:-80,y1:50,stepX:5,stepY:20,xl:"temps (ms)",yl:"Vm (mV)",t:26});
      ctx.fillStyle="rgba(180,83,9,.18)"; ctx.fillRect(ax.X(2),ax.T,Math.max(2,ax.X(2+du.value)-ax.X(2)),ax.B-ax.T);
      if(tw.value) ctx.fillRect(ax.X(2+dl.value),ax.T,Math.max(2,ax.X(2+dl.value+du.value)-ax.X(2+dl.value)),ax.B-ax.T);
      S.draw.line(c,ax.L,ax.Y(-65),ax.R,ax.Y(-65),"#c8d1de",1,[4,4]); S.draw.text(c,"repos −65",ax.R-4,ax.Y(-65)+10,{size:9.5,color:P.grey,align:"right"});
      S.draw.line(c,ax.L,ax.Y(-55),ax.R,ax.Y(-55),"rgba(192,50,29,.4)",1,[2,4]); S.draw.text(c,"seuil ≈ −55",ax.L+6,ax.Y(-55)-7,{size:9.5,color:P.red,align:"left"});
      ctx.save(); ctx.beginPath(); ctx.rect(ax.L,ax.T,ax.R-ax.L,ax.B-ax.T); ctx.clip(); ctx.strokeStyle=P.acc; ctx.lineWidth=2.6; ctx.beginPath();
      r.v.forEach(function(v,i){ var x=ax.X(i*0.1), y=ax.Y(v); if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y); }); ctx.stroke(); ctx.restore();
      S.draw.line(c,ax.X(tc),ax.T,ax.X(tc),ax.B,P.ink,1.2,[3,3]); S.draw.dot(c,ax.X(tc),ax.Y(r.v[ix]),6,P.red);
      S.draw.label(c,S.fmt(r.v[ix],0)+" mV",Math.min(ax.X(tc)+10,ax.R-40),Math.max(ax.T+10,ax.Y(r.v[ix])-14),{color:P.red,align:"left"});
      S.draw.text(c,"orange : stimulus · glisse pour explorer",ax.R-4,ax.T+8,{size:9.5,color:P.amber,align:"right"});
      /* coupe de membrane : canaux */
      var my=GH+78, m=r.m[ix], h=r.h[ix], nn=r.n[ix];
      var act=Math.pow(m,3), inact=1-h, kopen=Math.pow(nn,4);
      ctx.fillStyle="#fff1d6"; ctx.fillRect(8,GH+14,W-16,my-GH-14-14); ctx.fillStyle="#d8e6fa"; ctx.fillRect(8,my+14,W-16,H-my-22);
      ctx.fillStyle="#f2e3b8"; ctx.fillRect(8,my-14,W-16,28); for(var x=14;x<W-8;x+=12){ B.ball(c,x,my-12,3.6,"#e8b94a"); B.ball(c,x,my+12,3.6,"#e8b94a"); }
      S.draw.text(c,"extérieur (Na⁺ ++)",14,GH+26,{align:"left",size:10,color:"#a2650c"}); S.draw.text(c,"cytoplasme (K⁺ ++)",14,H-16,{align:"left",size:10,color:"#2c5aa0"});
      function channel(cx,col,open,label,ion,dirDown,plug){
        var gap=6+open*18; ctx.fillStyle=col; ctx.fillRect(cx-gap/2-18,my-18,18,36); ctx.fillRect(cx+gap/2,my-18,18,36); ctx.fillStyle="rgba(255,255,255,.0)";
        /* porte d'activation */
        ctx.fillStyle=B.mix(col,-.2); ctx.fillRect(cx-8-0,my-22,0,0);
        S.draw.rrect(c,cx-gap/2,my-3+(open>.15?-17:-3)*(dirDown?1:-1)*0-(open>.15?24:0),gap,6,3); ctx.fillStyle="#2c3a4e"; ctx.fill();
        if(plug!=null){ B.ball(c,cx,my+22-plug*0,0.01,col); var by=my+20-plug*0; ctx.save(); ctx.globalAlpha=Math.min(1,.2+plug); B.ball(c,cx+4,my+19,8,P.violet); ctx.restore(); }
        S.draw.text(c,label,cx,my-30,{size:11,color:col});
        var flux=open*(plug!=null?(1-plug):1); var nf=Math.round(flux*6);
        for(var q=0;q<nf;q++){ var u=((tt0*1.2+q/Math.max(1,nf))%1), y=dirDown?my-40+u*80:my+40-u*80; B.ball(c,cx+(q%2?4:-4),y,5.5,ion==="Na"?P.acc:P.amber,{text:ion==="Na"?"Na⁺":"K⁺",size:6.5}); }
      }
      var tt0=tc;
      channel(W*.3,P.acc,act,"canal Na⁺",  "Na",true,inact);
      channel(W*.7,P.amber,kopen,"canal K⁺","K",false,null);
      /* jauges */
      var gx=W*.5, gy=GH+34; [["m³ (activation Na⁺)",act,P.acc],["1−h (inactivation Na⁺)",inact,P.violet],["n⁴ (ouverture K⁺)",kopen,P.amber]].forEach(function(g,q){ var yy=GH+22+q*0; });
      var gw=Math.min(110,W*.2), x0=W-gw-14; [["m³",act,P.acc],["1−h",inact,P.violet],["n⁴",kopen,P.amber]].forEach(function(g,q){ var yy=my+30+q*12; if(W>420){ ctx.fillStyle="rgba(255,255,255,.7)"; ctx.fillRect(x0,yy-4,gw,8); ctx.fillStyle=g[2]; ctx.fillRect(x0,yy-4,gw*g[1],8); S.draw.text(c,g[0],x0-6,yy,{size:9.5,color:g[2],align:"right"}); } });
      var verdict = dr.value==="ttx"?"aucun pic (Na⁺ bloqué)":r.sp===0?"sous le seuil : pas de potentiel d'action":r.sp===1?"un potentiel d'action":r.sp+" potentiels d'action";
      if(tw.value&&r.sp===1) verdict+=" : le 2ᵉ stimulus tombe en période réfractaire";
      ro.set(0,S.fmt(r.mx,1)+" mV"); ro.set(1,String(r.sp)); ro.set(2,verdict);
    }
    k.button("▶ Rejouer",function(){ auto=true; tcur=0; },true);
    k.draw(function(){ frame(0); });
    var lp=k.loop(function(dt){ frame(dt); }); lp.play();
    k.note("Modèle d'axone géant de calmar à 6,3 °C (Hodgkin-Huxley, 1952), tension de repos −65 mV. À 37 °C chez les mammifères, tout est beaucoup plus rapide (pic en < 1 ms). Seuil de ≈ 7 µA/cm² pour un stimulus de 1 ms. Les canaux dessinés montrent les variables de portes du modèle (m³, 1−h, n⁴).","warn");
  }
});

SFA.sim({
  id:"ub-c04-propagation-myeline", ch:"c04", tag:"Conduction nerveuse",
  titre:"Vitesse de conduction : diamètre, myéline et sclérose en plaques",
  resume:"Course entre une fibre amyélinique et une fibre myélinisée : l'onde continue contre les sauts de nœud en nœud, et ce que la démyélinisation leur fait perdre.",
  but:"Règle le diamètre (curseur ou point du graphique), la distance et le taux de démyélinisation, puis lance la course : le potentiel d'action (lueur rouge) avance en continu dans la fibre nue et saute de nœud de Ranvier en nœud dans la fibre myélinisée.",
  aRetenir:"Fibre amyélinique : v ≈ 1,1·√d (m/s, d en µm). Fibre myélinisée : v ≈ 6·d (m/s) : conduction saltatoire de nœud en nœud de Ranvier (≈ 100·d entre deux nœuds). Pour d = 10 µm, ≈ 60 m/s contre 3,5 m/s. La démyélinisation ralentit puis peut bloquer la conduction (sclérose en plaques).",
  piege:"La myéline n'isole pas pour « garder le courant » : elle diminue la capacité de membrane et force les canaux Na⁺ à se concentrer aux nœuds. Gros diamètre = plus rapide, mais la myéline est bien plus rentable en place.",
  build:function(k,S){
    var P=S.draw.palette, B=S.bio, c=k.canvas(560);
    var d=k.slider("Diamètre de la fibre d",0.2,20,0.2,10,"µm");
    var L=k.slider("Distance à parcourir",0.05,1.5,0.05,1,"m");
    var dm=k.slider("Démyélinisation",0,100,5,0,"%");
    var ro=k.readouts(["v amyélinique","v myélinisée","Latence amyélinique","Latence myélinisée"]);
    var nt=k.note("","");
    var tA=-1, t=0, ax=null, drag=false;
    function V(){ var vu=1.1*Math.sqrt(d.value), vm=6*d.value; return {vu:vu,vm:vm,vx:vu+(1-dm.value/100)*(vm-vu)}; }
    function fmtT(s){ return s<1?S.fmt(s*1000,1)+" ms":S.fmt(s,2)+" s"; }
    var df=B.defi(k,function(n){ return [{id:0,txt:"réflexe : latence ≤ 20 ms sur 1 m dans une fibre myélinisée saine : quel diamètre minimal ? (pas de 0,2 µm)"},
        {id:1,txt:"sclérose en plaques (d = 10 µm, 1 m) : quel taux de démyélinisation minimal fait dépasser 50 ms de latence ?"},
        {id:2,txt:"trouve le diamètre de fibre AMYÉLINIQUE qui conduit aussi vite qu'une fibre myélinisée de 0,6 µm (± 0,05 m/s)"}][n%3]; },
      function(q){ var v=V();
        if(q.id===0) return {ok:dm.value===0&&L.value===1&&L.value/v.vx<=0.02&&L.value/(6*(d.value-0.2))>0.02};
        if(q.id===1) return {ok:d.value===10&&L.value===1&&L.value/v.vx>0.05&&L.value/(v.vu+(1-(dm.value-5)/100)*(v.vm-v.vu))<=0.05};
        return {ok:Math.abs(v.vu-3.6)<=0.05}; });
    k.button("▶ Lancer la course",function(){ tA=0; },true);
    c.pointer(function(tp,p){ if(!ax) return; if(tp==="down") drag=ax.has(p,8); if((tp==="down"||tp==="drag")&&drag){ d.set(Math.round(Math.max(0.2,Math.min(20,ax.ix(p.x)))*5)/5); k.redraw(); } if(tp==="up") drag=false; });
    function frame(dt){
      t+=dt; if(tA>=0) tA+=dt; var ctx=c.ctx, W=c.W, Ls=B.split(c,.5), D=Ls.d, v=V(), Tu=L.value/v.vu, Tm=L.value/v.vx, Tmax=Math.max(Tu,Tm), sc=6/Tmax;
      c.clear(); B.bg(c,"#fbfdff","#eef3f9");
      var top=D.y+44, x0=D.x+30, x1=D.x+D.w-26, nn=10, seg=(x1-x0)/nn, rr=Math.max(4,Math.min(10,3+d.value*.4));
      function prog(T){ return tA<0?0:Math.min(1,tA/(T*sc)); }
      [[top+40,false,Tu,P.amber,"Amyélinique"],[top+(D.h-44)*.66,true,Tm,P.acc,"Myélinisée"+(dm.value>0?" ("+dm.value+" % démyélinisée)":"")]].forEach(function(o){
        var y=o[0], u=prog(o[2]); S.draw.text(c,o[4]+" · v = "+S.fmt(o[1]?v.vx:v.vu,o[1]?1:2)+" m/s",x0-14,y-rr-22,{size:11,color:o[3],align:"left"});
        /* axone */
        ctx.save(); var g=ctx.createLinearGradient(0,y-rr,0,y+rr); g.addColorStop(0,"#e6dcf7"); g.addColorStop(.5,"#cdbdf0"); g.addColorStop(1,"#a993de"); ctx.fillStyle=g; S.draw.rrect(c,x0-12,y-rr,x1-x0+24,2*rr,rr); ctx.fill(); ctx.restore();
        /* gaines de myéline (cellules de Schwann) */
        if(o[1]) for(var i=0;i<nn;i++){ var a=0.15+0.8*(1-dm.value/100)*(i%3===1&&dm.value>0?.4:1); ctx.save(); ctx.globalAlpha=a; S.draw.rrect(c,x0+i*seg+5,y-rr-6,seg-10,2*rr+12,rr+6); ctx.fillStyle="#fbf3dd"; ctx.fill(); ctx.strokeStyle="#d6c08a"; ctx.lineWidth=1.2; ctx.stroke();
            ctx.strokeStyle="rgba(190,160,100,.5)"; for(var q=1;q<4;q++){ ctx.beginPath(); ctx.moveTo(x0+i*seg+9,y-rr-6+q*(2*rr+12)/4); ctx.lineTo(x0+(i+1)*seg-9,y-rr-6+q*(2*rr+12)/4); ctx.stroke(); } ctx.restore(); }
        if(o[1]) for(var j=0;j<=nn;j++) S.draw.dot(c,x0+j*seg,y,3,P.red);
        /* potentiel d'action */
        if(tA>=0){ var px=o[1]?x0+Math.min(nn,Math.floor(u*nn+1e-9))*seg:x0+u*(x1-x0);
          if(o[1]&&dm.value>=50) px=x0+u*(x1-x0);
          var gl=ctx.createLinearGradient(px-50,0,px+6,0); gl.addColorStop(0,"rgba(192,50,29,0)"); gl.addColorStop(1,"rgba(192,50,29,.55)"); ctx.fillStyle=gl; ctx.fillRect(Math.max(x0-12,px-50),y-rr,Math.min(56,px-x0+18),2*rr);
          S.draw.glow(c,px,y,18,P.red,.7); for(var m=0;m<3;m++){ var w=((t*3+m/3)%1); B.ball(c,px+(m-1)*5,y-rr-14+w*14,2.6,P.blue); }
          if(u>=1) S.draw.label(c,"arrivée : "+fmtT(o[2]),x1-30,y+rr+16,{color:o[3],size:10}); }
      });
      S.draw.text(c,"stimulus",x0-14,D.y+D.h-14,{size:9.5,color:P.grey,align:"left"}); S.draw.text(c,"enregistrement à "+S.fmt(L.value,2)+" m",x1+10,D.y+D.h-14,{size:9.5,color:P.grey,align:"right"});
      S.draw.text(c,"crème : myéline · rouge : nœuds de Ranvier · bleu : Na⁺ qui entre",D.x+D.w/2,D.y+D.h-30,{size:9.5,color:P.grey});
      /* vitesse en fonction du diamètre */
      ax=B.axes(c,Ls.g,{frame:true,t:24,b:36,l:42,x0:0,x1:20,y0:0,y1:125,stepX:2,stepY:25,xl:"diamètre d (µm)",yl:"vitesse (m/s)"});
      S.draw.fn(c,ax,function(x){ return 6*x; },P.acc,2.4); S.draw.fn(c,ax,function(x){ return 1.1*Math.sqrt(x); },P.amber,2.4);
      if(dm.value>0) S.draw.fn(c,ax,function(x){ return 1.1*Math.sqrt(x)+(1-dm.value/100)*(6*x-1.1*Math.sqrt(x)); },P.red,1.8,[5,4]);
      S.draw.line(c,ax.X(d.value),ax.T,ax.X(d.value),ax.B,P.ink,1,[3,3]);
      S.draw.dot(c,ax.X(d.value),ax.cy(v.vx),8,P.acc); S.draw.dot(c,ax.X(d.value),ax.Y(v.vu),7,P.amber);
      S.draw.legend(c,[[P.acc,"myélinisée : 6·d"],[P.amber,"amyélinique : 1,1·√d"],[P.red,"démyélinisée",1]],ax.L+6,ax.T+4);
      var q=df.banner(c,13);
      ro.set(0,S.fmt(v.vu,2)+" m/s"); ro.set(1,S.fmt(v.vx,1)+" m/s"); ro.set(2,fmtT(Tu)); ro.set(3,fmtT(Tm));
      nt.set((q&&q.ok?"<b>Défi réussi.</b> ":"")+"Lois empiriques approchées (d = diamètre total) ; l'interpolation linéaire selon le taux de démyélinisation est un modèle qualitatif et le blocage complet de la conduction n'est pas modélisé. Animation : la fibre la plus lente met 6 s.",q&&q.ok?"ok":"ok");
    }
    k.draw(function(){ frame(0); });
    var lp=k.loop(function(dt){ frame(dt); }); lp.play();
  }
});

/* <v8 ub-c04-cascade-amplification> */
(function(){
var D = SFA.LX8;
/* aides de dessin communes aux pages du chapitre 4 (vague 9, 01/01/2027) : billes et cordons en volume, organes, courbes de temps */
var E = (function(){
  var X = {shade: D.shade, lerp: D.lerp, ease: D.ease, u: D.u, raw: D.raw};
  var SP = {}; X.sprite = function(col){ if (SP[col]) return SP[col]; var q = document.createElement("canvas"), s = 128, g, x; q.width = q.height = s; x = q.getContext("2d"); g = x.createRadialGradient(s * 0.36, s * 0.32, s * 0.02, s * 0.5, s * 0.5, s * 0.5); g.addColorStop(0, X.shade(col, 0.72)); g.addColorStop(0.32, X.shade(col, 0.22)); g.addColorStop(0.68, col); g.addColorStop(1, X.shade(col, -0.42)); x.fillStyle = g; x.beginPath(); x.arc(s / 2, s / 2, s / 2 - 1, 0, 6.2832); x.fill(); return (SP[col] = q); };
  X.ball = function(ctx, x, y, r, col, al){ if (!(r > 0.3) || al <= 0.01) return; if (al < 1){ ctx.save(); ctx.globalAlpha *= al; } ctx.drawImage(X.sprite(col), x - r, y - r, 2 * r, 2 * r); if (al < 1) ctx.restore(); };
  X.rng = function(s){ return function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }; };
  /* cordon en volume le long d'une ligne : bord sombre, corps, reflet */
  X.tube = function(ctx, P, w, col, o){ o = o || {}; if (P.length < 2) return; X.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = o.cap || "round"; if (o.al != null) ctx.globalAlpha *= o.al; function tr(c, l, dx, dy){ ctx.strokeStyle = c; ctx.lineWidth = l; ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0] + dx, q[1] + dy); else ctx.moveTo(q[0] + dx, q[1] + dy); }); ctx.stroke(); }
      tr(X.shade(col, -0.36), w, 0, 0); tr(col, w * 0.76, -w * 0.03, -w * 0.05); if (w > 3.4) tr(X.shade(col, 0.42), w * 0.26, -w * 0.1, -w * 0.17); ctx.restore(); }); };
  X.keys2 = function(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return X.lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; };
  X.ptr = function(c, V, fn){ var last = {x:0, y:0}, on = false; c.pointer(function(ty, z){ last = V.pt(z); if (ty === "down") on = true; if (ty === "up") on = false; fn(ty, last); }); c.cv.addEventListener("pointercancel", function(){ if (on){ on = false; fn("up", last); } }); };
  /* textes de titre : [début, grand, petit, couleur] */
  X.clip = function(ctx, x, y, w, h, r, fn){ ctx.save(); D.rr(ctx, x, y, w, h, r); ctx.clip(); fn(); ctx.restore(); };
  return X;
})();
/* refonte vague 9 (01/01/2027) : la cascade en grand, du récepteur aux substrats ; en bas, soit l'amplification comptée en points (1, 10, 500, 10 000), soit [AMPc] au cours du temps */
SFA.sim({
  id: "ub-c04-cascade-amplification", ch: "c04", tag: "Transduction",
  titre: "Cascade AMPc : amplification et durée du signal",
  resume: "Une hormone se lie à son récepteur : protéine G, adénylyl cyclase, AMPc, PKA… chaque étage multiplie le signal, la phosphodiestérase l'éteint.",
  but: "Glisse l'hormone (violette) sur le récepteur pour lancer la cascade. Règle l'amplification de chaque étage et compte les points. Passe ensuite à la durée : tire le bord de la zone violette, ou clique la PDE pour la freiner avec de la caféine ; essaie aussi la toxine cholérique (Gs bloquée active).",
  aRetenir: "Chaque étage d'une cascade multiplie le signal : 1 ligand × n₁ protéines G × n₂ AMPc × n₃ substrats phosphorylés. L'AMPc est dégradé par la phosphodiestérase : [AMPc] suit d[AMPc]/dt = production − k·[AMPc] ; sa demi-vie est ln 2 / k. À forte dose, la caféine ralentit cette dégradation et prolonge le signal ; la toxine cholérique empêche l'arrêt de Gs : production d'AMPc permanente.",
  piege: "Amplifier ne veut pas dire « plus de ligand » : un faible nombre de récepteurs activés peut produire une réponse énorme. Inversement, un signal qui ne s'éteint pas est pathologique (choléra).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), GE = {}, TF = 29.5, VI = "#6a4fc4", TE = "#12879a", OR = "#e0952a", GR = "#2f8a62", BL = "#2c6fbe";
    var st = {T: 0, ts: 21, play: false, vue: "amp", lig: null, drag: 0, off: 0};
    var n0 = k.slider("Molécules d'hormone liées", 1, 1000, 1, 10, "", function(){ libre("amp"); });
    var n1 = k.slider("n₁ : protéines G activées par récepteur", 1, 100, 1, 10, "", function(){ libre("amp"); });
    var n2 = k.slider("n₂ : AMPc produites par protéine G active", 1, 500, 1, 50, "", function(){ libre("amp"); });
    var n3 = k.slider("n₃ : substrats phosphorylés par la PKA pour chaque AMPc", 1, 200, 1, 20, "", function(){ libre("amp"); });
    var du = k.slider("Durée de présence de l'hormone", 5, 40, 1, 20, "s", function(){ libre("dur"); });
    var dr = k.seg("Condition", [["none", "Normal"], ["caf", "Caféine"], ["cho", "Toxine cholérique"]], "none", function(){ libre("dur"); });
    k.button("Libérer l'hormone", function(){ lance(); }, true);
    k.button("Amplification / durée", function(){ var v = st.vue === "amp" ? "dur" : "amp"; libre(v); });
    var demo = D.demo(k, start), ro = k.readouts(["Amplification pour 1 hormone", "Substrats, toutes hormones liées", "[AMPc] maximale", "Demi-vie de l'AMPc"]), nt = D.note(k);
    function libre(v){ if (demo.on){ demo.stop(); st.ts = 21; } st.play = false; st.vue = v; if (v === "dur") st.ts = dr && dr.value === "cho" ? 100 : Math.min(100, 2.2 + du.value + Math.LN2 / kk(dr.value)); else st.ts = D.clamp(21, 2, 2 + du.value); }
    function lance(){ demo.stop(); st.ts = 0; st.play = true; st.lig = null; }
    function start(){ st.play = false; st.lig = null; drive(0); }
    /* ---- modèle : d[AMPc]/dt = s − k·([AMPc] − 0,05), solution exacte ; hormone liée de t = 2 s à 2 s + durée ---- */
    function kk(d){ return d === "caf" ? 0.1 : 0.2; }
    function modele(d){ var q = kk(d), s = 0.3 + 0.1 * Math.log10(n0.value * n1.value * n2.value), te = d === "cho" ? 1e9 : du.value, o = {k: q, s: s, te: te}; o.f = function(t){ var z = t - 2; if (z <= 0) return 0.05; return 0.05 + (z <= te ? s / q * (1 - Math.exp(-q * z)) : s / q * (1 - Math.exp(-q * te)) * Math.exp(-q * (z - te))); }; o.mx = o.f(Math.min(100, 2 + te)); return o; }
    var COL = {none: TE, caf: "#a85a00", cho: D.RED}, NOM = {none: "normal", caf: "caféine", cho: "toxine cholérique"};
    /* ---- démo ---- */
    function drive(t){ n0.set(10); n1.set(10); n2.set(50); n3.set(20); du.set(20); var d = t < 18.2 ? "none" : t < 24.2 ? "caf" : "cho"; if (dr.value !== d) dr.set(d); st.vue = t < 12.4 ? "amp" : "dur";
      st.ts = t < 18.2 ? E.keys2(t, [[0, 0.1], [1.6, 2], [3.4, 5.4], [5.8, 13], [8.5, 21], [12.4, 21.6], [16.4, 60], [17, 100]]) : t < 24.2 ? E.keys2(t, [[18.3, 0], [18.9, 2], [20.2, 22], [22, 60], [22.6, 100]]) : E.keys2(t, [[24.3, 0], [24.8, 2], [26, 22], [27, 60], [27.6, 100]]); }
    function titre(t){ return D.titre(t, [[0, "Une seule hormone : quel effet ?", ["elle se lie à son récepteur, à la surface de la cellule", "elle se lie à son récepteur"]],
        [1.7, [["10 protéines G activées", BL]], ["le même récepteur les active l'une après l'autre", "l'une après l'autre, par le même récepteur"]],
        [3.6, "Puis 50 AMPc par protéine G", ["l'adénylyl cyclase, allumée par α, fabrique l'AMPc", "l'adénylyl cyclase allumée les fabrique"]],
        [5.8, [["500 molécules d'AMPc", TE]], ["elles libèrent les sous-unités C de la PKA (protéine kinase A)", "elles activent la PKA (protéine kinase A)"]],
        [8.6, [["1 hormone → 10 000 substrats", D.OTX]], ["10 × 50 × 20 = 10 000 : chaque étage multiplie", "10 × 50 × 20 : chaque étage multiplie"], D.OTX],
        [12.5, "L'hormone part : et après ?", ["la phosphodiestérase (PDE) détruit l'AMPc", "la PDE détruit l'AMPc"]],
        [15, [["[AMPc] ÷ 2 toutes les 3,5 s", TE]], ["demi-vie = ln 2 / k = 0,693/0,2 s⁻¹ ≈ 3,5 s", "demi-vie = ln 2 / k ≈ 3,5 s"], TE],
        [18.3, "Et avec de la caféine ?", ["elle freine la PDE : k passe de 0,2 à 0,1 s⁻¹", "elle freine la PDE : k est divisé par 2"]],
        [21.4, [["Demi-vie doublée : 6,9 s", "#a85a00"]], ["l'AMPc monte plus haut et le signal dure plus longtemps", "le signal est plus haut et plus long"], "#a85a00"],
        [24.3, "Et la toxine cholérique ?", ["elle bloque la protéine Gs dans son état actif", "elle bloque Gs dans son état actif"]],
        [26.4, [["Le signal ne s'arrête plus", D.RED]], ["l'hormone est partie, l'AMPc reste à 3,4 µmol/L", "hormone partie, AMPc toujours à 3,4 µmol/L"], D.RED]]); }
    /* ---- gestes : hormone, durée, instant, PDE, vue ---- */
    function zone(p){ var a = GE.ax; if (GE.lig && !GE.lie && Math.hypot(p.x - GE.lig[0], p.y - GE.lig[1]) < 24) return 1; if (GE.pde && Math.hypot(p.x - GE.pde[0], p.y - GE.pde[1]) < 30) return 4; if (D.inBox(GE.tab, p, 4)) return 5; if (st.vue === "dur" && a){ if (Math.abs(p.x - a.X(Math.min(100, 2 + du.value))) < 14 && p.y > a.T - 22 && p.y < a.T + 22) return 2; if (p.x > a.L - 10 && p.x < a.R + 10 && p.y > a.T - 6 && p.y < a.B + 14) return 3; } return 0; }
    E.ptr(c, V, function(ty, p){ var z = zone(p), a = GE.ax;
      if (ty === "move"){ c.cv.style.cursor = z === 1 ? "grab" : z === 2 || z === 3 ? "ew-resize" : z ? "pointer" : "default"; return; }
      if (ty === "down"){ st.drag = z; if (!z) return; if (z === 1){ demo.stop(); st.play = false; st.ts = 0; st.lig = [p.x, p.y]; } if (z === 2) libre("dur"); if (z === 3){ demo.stop(); st.play = false; } if (z === 4){ var d = dr.value === "caf" ? "none" : "caf"; dr.set(d); libre("dur"); dr.set(d); libre("dur"); } if (z === 5) libre(st.vue === "amp" ? "dur" : "amp"); }
      if (ty === "drag" && st.drag === 1) st.lig = [D.clamp(p.x, 20, 580), D.clamp(p.y, 98, 360)];
      if (st.drag === 2 && ty === "drag"){ du.set(D.clamp(Math.round(a.ix(p.x) - 2), 5, 40)); libre("dur"); }
      if (st.drag === 3 && ty !== "up") st.ts = D.clamp(a.ix(p.x), 0, 100);
      if (ty === "up"){ if (st.drag === 1){ if (Math.hypot(p.x - GE.rx, p.y - GE.ry) < 52){ st.ts = 1.9; st.play = true; } else st.ts = 0; st.lig = null; } st.drag = 0; } k.redraw(); });
    /* ---- dessins ---- */
    function lipides(ctx, x0, x1, y, skip, dk){ var x, i; ctx.lineWidth = 1.7; ctx.lineCap = "round"; ctx.strokeStyle = dk ? "#8a7440" : "#d8b978"; ctx.beginPath(); for (i = 0, x = x0; x <= x1; x += 11, i++){ if (skip.some(function(s){ return x > s[0] && x < s[1]; })) continue; var w = 1.6 * Math.sin(st.T * 1.4 + i); [[-2.4, 1], [2.4, 1], [-2.4, -1], [2.4, -1]].forEach(function(q){ ctx.moveTo(x + q[0], y - q[1] * 14); ctx.quadraticCurveTo(x + q[0] + w * q[1], y - q[1] * 8, x + q[0], y - q[1] * 1.5); }); } ctx.stroke(); for (x = x0; x <= x1; x += 11){ if (skip.some(function(s){ return x > s[0] && x < s[1]; })) continue; E.ball(ctx, x, y - 18, 5.6, "#e2b04a"); E.ball(ctx, x, y + 18, 5.6, "#e2b04a"); } }
    function helices(ctx, x, y, n, pas, h, col, creux){ for (var i = 0; i < n; i++){ var xx = x + (i - (n - 1) / 2) * pas, a = (i % 2 ? 1.6 : -1.6), d = creux ? 11 * Math.exp(-Math.pow((i - (n - 1) / 2) / 1.1, 2)) : 0; if (i){ var b = i % 2 ? 1 : -1, ye = y + b * h / 2; ctx.strokeStyle = D.shade(col, -0.25); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xx - pas, ye - b * 3); ctx.bezierCurveTo(xx - pas, ye + b * 9, xx, ye + b * 9, xx, ye - b * 3); ctx.stroke(); } E.tube(ctx, [[xx - a, y - h / 2 + d], [xx + a, y + h / 2]], pas * 0.94, i % 2 ? col : D.mix(col, "#ffffff", 0.14)); } }
    function bille(ctx, x, y, r, col, t, al){ E.ball(ctx, x, y, r, col, al); if (t){ ctx.save(); if (al < 1) ctx.globalAlpha *= al; D.T(ctx, t, x, y + 0.5, {s: r * 1.05, w: 800, c: "#ffffff"}); ctx.restore(); } }
    /* phosphodiestérase : enzyme à poche */
    function pde(ctx, x, y, r, frein){ var a = frein ? "#b9a29d" : "#c8483c", m = 0.34 + (frein ? 0.05 : 0.16) * Math.abs(Math.sin(st.T * (frein ? 1.2 : 4))); ctx.save(); ctx.shadowColor = "rgba(70,20,15,.35)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; ctx.beginPath(); ctx.moveTo(x - r * 0.15, y); ctx.arc(x, y, r, Math.PI + m, Math.PI - m + 6.2832); ctx.closePath(); ctx.lineJoin = "round"; ctx.fillStyle = D.rad(ctx, x + r * 0.15, y - r * 0.4, 2, r * 1.35, [[0, D.shade(a, 0.45)], [0.6, a], [1, D.shade(a, -0.3)]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = D.shade(a, -0.45); ctx.lineWidth = 1.3; ctx.stroke(); if (frein) E.ball(ctx, x - r * 0.68, y, r * 0.3, "#8a5a2b"); }
    function flux(P, n, q, v, fn){ if (q < 0.03) return; for (var i = 0; i < n; i++){ var u = (st.T * v + i / n) % 1, d = u * (P.length - 1), j = Math.min(P.length - 2, Math.floor(d)); fn(D.lerp(P[j][0], P[j + 1][0], d - j), D.lerp(P[j][1], P[j + 1][1], d - j), Math.min(1, u * 6, (1 - u) * 6) * D.clamp(q * n - i, 0, 1), u); } }
    /* nuage de points : n points rangés dans un cadre, apparition dans un ordre tiré au hasard ; image gardée une fois complète */
    var RD = (function(){ var r = E.rng(77), L = []; for (var i = 0; i < 10000; i++) L.push(r()); return L; })(), IM = {};
    function points(ctx, N, x, y, w, h, q, col, rmx){ if (q <= 0) return; var pas = Math.min(Math.sqrt(w * h / N), rmx * 2.7), nx = Math.max(1, Math.floor(w / pas)), ny = Math.ceil(N / nx); while (ny * pas > h + 0.5 && nx < N){ pas *= 0.985; nx = Math.floor(w / pas); ny = Math.ceil(N / nx); } var r = Math.min(rmx, pas * 0.36), i;
      if (r > 2.6){ for (i = 0; i < N; i++) if (RD[i] * 0.85 <= q) E.ball(ctx, x + (i % nx + 0.5) * pas, y + (Math.floor(i / nx) + 0.5) * pas, r * D.ease(D.clamp((q - RD[i] * 0.85) / 0.15, 0, 1)), col); return; }
      /* petits points : calés sur les pixels de l'écran, pour une trame régulière */
      var m = ctx.getTransform(), ds = Math.max(1, Math.floor(pas * m.a + 0.02)), cote = Math.max(1, Math.round(ds * 0.62)); nx = Math.floor(w * m.a / ds); var X0 = Math.round(x * m.a + m.e), Y0 = Math.round(y * m.d + m.f); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (q < 1){ ctx.fillStyle = col; for (i = 0; i < N; i++) if (RD[i] <= q) ctx.fillRect(X0 + (i % nx) * ds, Y0 + Math.floor(i / nx) * ds, cote, cote); }
      else { var key = [N, nx, ds, col].join(); if (!IM[key]){ var im = document.createElement("canvas"); im.width = nx * ds; im.height = Math.ceil(N / nx) * ds; var z = im.getContext("2d"); z.fillStyle = col; for (i = 0; i < N; i++) z.fillRect((i % nx) * ds, Math.floor(i / nx) * ds, cote, cote); im._night = true; if (Object.keys(IM).length > 20) IM = {}; IM[key] = im; } ctx.drawImage(IM[key], X0, Y0); }
      ctx.restore(); }
    /* le plus grand nombre de points lisibles dans un cadre (deux pixels d'écran par point) */
    function place(ctx, w, h){ var m = ctx.getTransform().a; return Math.floor(w * m / 2) * Math.floor(h * m / 2); }
    function sci(v){ return v < 1e6 ? D.fx(v, 0) : v < 1e9 ? D.nz(v / 1e6, 2) + " million" + (v < 2e6 ? "" : "s") : D.nz(v / 1e9, 2) + " milliard" + (v < 2e9 ? "" : "s"); }
    function unite(N, mx){ var u = 1; while (N / u > mx) u *= 10; return u; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), dem = demo.on, t = demo.t, d = dr.value, M = modele(d), ts = st.ts, x = M.f(ts), lie = ts >= 2 && ts < 2 + du.value && st.drag !== 1, act = lie || (d === "cho" && ts >= 2), N1 = n1.value, N2 = N1 * n2.value, N3 = N2 * n3.value, xq = M.f(ts - 2.5), pk = xq / (xq + 1.5), i, amp = st.vue === "amp", th = Math.LN2 / M.k;
      /* ---- bandeau ---- */
      if (dem){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (amp) D.head(ctx, W, st.ts < 2 ? "Glisse l'hormone sur son récepteur" : [["1 hormone → " + D.fx(N3, 0) + " substrat" + (N3 > 1 ? "s" : ""), D.OTX]], st.ts < 2 ? ["la cascade démarre dès qu'elle est liée"] : n0.value > 1 ? [N1 + " × " + n2.value + " × " + n3.value + " ; avec " + D.fx(n0.value, 0) + " hormones liées : " + D.fx(n0.value * N3, 0) + " substrats", "pour " + D.fx(n0.value, 0) + " hormones : " + sci(n0.value * N3) + " substrats"] : [N1 + " × " + n2.value + " × " + n3.value + " : chaque étage multiplie"]);
      else D.head(ctx, W, [["[AMPc] = " + D.fx(x, 2) + " µmol/L", COL[d]], [" à " + D.nz(ts, 1) + " s", D.INK]], ts < 2 ? ["avant l'hormone : [AMPc] de base"] : lie ? ["hormone liée : l'adénylyl cyclase fabrique l'AMPc", "l'adénylyl cyclase fabrique l'AMPc"] : d === "cho" ? ["hormone partie, mais Gs reste active : pas d'arrêt", "hormone partie, Gs reste active"] : ["hormone partie : divisée par 2 toutes les " + D.fx(th, 1) + " s", "hormone partie : ÷ 2 toutes les " + D.fx(th, 1) + " s"]);
      /* ---- scène ---- */
      var Y0 = 90, HS = 300, ym = 178, rx = mob ? 70 : W * 0.2, ax = mob ? 212 : W * 0.56, px = W - (mob ? 46 : 74), py = 262, kx = mob ? 62 : W * 0.17, ky = 318, sx0 = mob ? 150 : W * 0.44, yb = Y0 + HS; D.card(ctx, 10, Y0, W - 20, HS); GE.rx = rx; GE.ry = ym - 24; GE.pde = [px, py];
      var lx, ly, ex = mob ? 128 : rx + 92, ey = 112; if (st.lig){ lx = st.lig[0]; ly = st.lig[1]; } else if (ts < 2){ var u = D.ease(ts / 2); lx = D.lerp(ex, rx, u); ly = D.lerp(ey, ym - 25, u * u); } else if (ts < 2 + du.value){ lx = rx; ly = ym - 25; } else { u = D.ease(D.clamp((ts - 2 - du.value) / 5, 0, 1)); lx = D.lerp(rx, ex, u); ly = D.lerp(ym - 25, ey, Math.sqrt(u)); } GE.lig = [lx, ly]; GE.lie = lie;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 11, Y0 + 1, W - 22, HS - 2, 11); ctx.clip();
        ctx.fillStyle = D.lin(ctx, 0, Y0, 0, ym, dk ? [[0, "#173150"], [1, "#1b3a5c"]] : [[0, "#eaf4fc"], [1, "#d8eaf8"]]); ctx.fillRect(10, Y0, W, ym - Y0); ctx.fillStyle = D.lin(ctx, 0, ym, 0, yb, dk ? [[0, "#2b2a33"], [1, "#1f2431"]] : [[0, "#fdf3e2"], [1, "#fbeed9"]]); ctx.fillRect(10, ym, W, yb - ym);
        var ah = mob ? 34 : 38; lipides(ctx, 14, W - 12, ym, [[rx - 40, rx + 40], [ax - ah - 6, ax + ah + 6]], dk);
        /* AMPc dans le cytoplasme : nombre proportionnel à la concentration */
        var nC = x * 9, xl = 26, xr = W - 26, yt = 226, yd = yb - 30; for (i = 0; i < Math.min(64, nC); i++){ var a = i * 2.399, qx = (i * 0.61803399 + 0.03 * Math.sin(st.T * 0.55 + a) + 0.012 * st.T * (i % 2 ? 1 : -1)) % 1, qy = (i * 0.7548777 + 0.06 * Math.sin(st.T * 0.7 + 1.7 * a)) % 1; qx = (qx + 1) % 1; qy = Math.abs(qy); E.ball(ctx, xl + qx * (xr - xl), yt + qy * (yd - yt), mob ? 4.2 : 4.8, TE, D.clamp(nC - i, 0, 1) * D.clamp(Math.min(qx, 1 - qx) * 14, 0, 1)); }
        /* adénylyl cyclase : deux fois six hélices et deux domaines catalytiques */
        if (act) D.disc(ctx, ax, ym + 40, 44, D.rad(ctx, ax, ym + 40, 2, 44, [[0, "rgba(46,170,110,.5)"], [1, "rgba(46,170,110,0)"]])); helices(ctx, ax - ah * 0.52, ym, 4, 8, 46, GR); helices(ctx, ax + ah * 0.52, ym, 4, 8, 46, GR); var ec = act ? 2.5 * Math.sin(st.T * 9) : 0; E.ball(ctx, ax - 15 - ec * 0.4, ym + 41, 19, "#3a9a70"); E.ball(ctx, ax + 15 + ec * 0.4, ym + 42, 19, "#57b187"); if (act) flux([[ax, ym + 52], [ax + 6, ym + 78], [ax + 20, ym + 104]], 4, 1, 1.5, function(a, b, al){ E.ball(ctx, a, b, mob ? 4.2 : 4.8, TE, al); });
        /* récepteur, hormone, protéine G */
        if (lie) D.disc(ctx, rx, ym - 20, 42, D.rad(ctx, rx, ym - 20, 2, 42, [[0, "rgba(150,110,240,.55)"], [1, "rgba(150,110,240,0)"]])); helices(ctx, rx, ym, 7, 10, 52, VI, true);
        D.disc(ctx, lx, ly, 20, D.rad(ctx, lx, ly, 2, 20, [[0, "rgba(140,90,230,.45)"], [1, "rgba(140,90,230,0)"]])); bille(ctx, lx, ly, 12, "#7b3fd0", "H", 1);
        var gy = ym + 41; E.ball(ctx, rx + 17, gy + 9, 12, "#7f97b8"); E.ball(ctx, rx + 31, gy + 11, 8, "#9db0ca"); bille(ctx, rx - 4, gy + 4, 15, d === "cho" && act ? "#c8483c" : BL, "α", 1);
        if (act) flux([[rx + 4, gy + 3], [(rx + ax) / 2, gy + 9], [ax - 38, gy + 2]], 3, 1, 0.55, function(a, b, al){ bille(ctx, a, b, 11.5, d === "cho" ? "#c8483c" : BL, "α", al); });
        /* PDE : elle transforme l'AMPc en AMP (gris) */
        if (x > 0.15) flux([[px - 62, py + 6], [px - 34, py + 2], [px - 14, py]], 3, D.clamp(x / 2, 0.3, 1), d === "caf" ? 0.45 : 1, function(a, b, al){ E.ball(ctx, a, b, mob ? 4.2 : 4.8, TE, al); }); pde(ctx, px, py, 24, d === "caf"); if (x > 0.15) flux([[px + 2, py + 24], [px - 6, py + 48], [px + 4, py + 66]], 2, 1, d === "caf" ? 0.35 : 0.75, function(a, b, al){ E.ball(ctx, a, b, 3.8, "#8b97a8", al); });
        /* PKA : deux sous-unités R, deux C qui se libèrent */
        var sep = D.ease(pk / 0.75) * (mob ? 15 : 20); E.ball(ctx, kx - 9, ky - 12, 14, "#8e6b3a"); E.ball(ctx, kx - 9, ky + 12, 14, "#8e6b3a"); var nb = Math.round(4 * D.clamp(pk / 0.55, 0, 1)); [[-17, -16], [-4, -5], [-17, 16], [-4, 6]].forEach(function(z, j){ if (j < nb) E.ball(ctx, kx + z[0], ky + z[1], 4.2, TE); }); [-1, 1].forEach(function(s){ bille(ctx, kx + 13 + sep, ky + s * (13 + sep * 0.25), 12.5, OR, "C", 1); });
        if (pk > 0.12) flux([[kx + 30, ky], [(kx + sx0) / 2 + 20, ky + 14], [sx0 - 8, ky + 24]], 2, pk * 1.4, 0.5, function(a, b, al){ bille(ctx, a, b, 9.5, OR, "C", al); });
        /* substrats : phosphorylés, ils portent P */
var nS = mob ? 5 : 7; for (i = 0; i < nS; i++){ var q = (pk - 0.05) * 1.17 * nS, al = D.clamp(q - i, 0, 1), xx = sx0 + 16 + i * (W - 50 - sx0) / (nS - 0.7), yy = yb - 30 + (i % 2 ? 6 : -4); E.ball(ctx, xx, yy, 14.5, al > 0.5 ? "#4f8f3a" : "#93a2b6"); if (al > 0.05){ E.ball(ctx, xx + 11, yy - 10, 9.5 * al, "#d8980f"); if (al > 0.9) D.T(ctx, "P", xx + 11, yy - 9.5, {s: 12.4, w: 800, c: "#3d2600"}); } }
        ctx.restore(); });
      var H13 = {s: 13.2, w: 800, halo: true}; function et(tx, x, y, col, a){ D.T(ctx, tx, x, y, {s: 13.2, w: 800, c: col, a: a || "center", halo: dk ? "rgba(27,36,52,.9)" : "rgba(255,255,255,.85)", hw: 3.5}); }
      et("récepteur", rx + 38, ym - 35, VI, "left"); et("adénylyl cyclase", mob ? W - 20 : ax, ym - 35, GR, mob ? "right" : "center"); et("protéine G", rx - 4, ym + 73, d === "cho" && act ? D.RED : BL); et("AMPc", ax - 30, ym + 86, TE, "right"); et(d === "caf" ? "PDE freinée" : "PDE", mob ? W - 20 : px, py - 34, D.RED, mob ? "right" : "center"); et("PKA", kx - 9, ky + 37, "#7a5620"); et("substrats", sx0 + (W - 30 - sx0) * 0.5, yb - 66, "#3f7a2c");
      if (!dem && ts < 2 && !st.lig){ D.appel(ctx, lx, ly, 14, VI, st.T); D.arrow(ctx, lx - 16, ly + 6, rx + 14, ym - 44, VI, 2, 8); }
      if (!lie && ly < 124 && (dem || ts >= 2 || ts < 0.5)) et("hormone", lx + 18, ly, VI, "left");
      /* ---- en bas : amplification en points, ou courbe ---- */
      var Y1 = 398, HB = 212; D.card(ctx, 10, Y1, W - 20, HB); var tb = amp ? ["voir la durée ›", "durée ›"] : ["voir l'amplification ›", "compter ›"]; GE.tab = null;
      if (amp){ GE.ax = null; var w = W - 44, q1 = D.u(ts, 2, 5.2), q2 = D.u(ts, 4.6, 12.8), q3 = D.u(ts, 7, 20.4), U1 = unite(N1, 100), U2 = unite(N2, 1000), U3;
        function pt(u){ return u > 1 ? " (1 point = " + D.fx(u, 0) + ")" : ""; }
        U3 = unite(N3, Math.min(10000, place(ctx, w, 94))); function nq(N, q){ return D.fx(Math.round(N * D.clamp(q, 0, 1)), 0); } function cadre(x, y, w, h, q){ if (q > 0) return; D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, 7); ctx.fillStyle = dk ? "rgba(140,165,210,.08)" : "rgba(19,35,58,.045)"; ctx.fill(); }); D.T(ctx, "?", x + w / 2, y + h / 2, {s: Math.min(30, h * 0.72), w: 800, c: D.MUT}); }
        var y = Y1 + 20, w0 = D.T(ctx, "1 hormone", 22, y, {s: 14, w: 800, c: VI, a: "left"}); D.raw(ctx, function(){ E.ball(ctx, 22 + w0 + 14, y, 7.5, "#7b3fd0", ts >= 1.9 ? 1 : 0.35); });
        var xg = 22 + w0 + 34, n1t = nq(N1, q1), wg = D.T(ctx, "× " + N1 + " → " + (q1 ? n1t : "?") + " protéine" + (N1 > 1 ? "s" : "") + " G", xg, y, {s: 14, w: 800, c: BL, a: "left"}), xp = xg + wg + 10, wp = W - 22 - xp; D.raw(ctx, function(){ if (N1 <= 12 && wp > N1 * 9) points(ctx, N1, xp, y - 7, wp, 14, q1, BL, 5); else points(ctx, N1, xp, y - 10, wp, 20, q1, BL, 5); });
        var y2 = Y1 + 44; D.fit(ctx, ["× " + n2.value + " → " + (q2 ? nq(N2, q2) : "?") + " AMPc" + pt(U2)], 22, y2, w, {s: 14, w: 800, c: TE, a: "left"}); cadre(22, y2 + 11, w, 30, q2); D.raw(ctx, function(){ points(ctx, Math.round(N2 / U2), 22, y2 + 11, w, 30, q2, dk ? "#3fb9cc" : TE, 5); });
        var y3 = Y1 + 97, nt3 = q3 ? nq(N3, q3) : "?"; D.fit(ctx, ["× " + n3.value + " → " + nt3 + (N3 > 1 ? " substrats phosphorylés" : " substrat phosphorylé") + pt(U3), "× " + n3.value + " → " + nt3 + " substrats" + pt(U3)], 22, y3, w, {s: 14, w: 800, c: D.OTX, a: "left"}); cadre(22, y3 + 12, w, 92, q3); D.raw(ctx, function(){ points(ctx, Math.round(N3 / U3), 22, y3 + 11, w, 94, q3, dk ? "#f0ad45" : "#b35f00", 5); }); }
      else { var ym1 = d === "caf" || (dem && t > 18.2) ? Math.max(6, Math.ceil(modele("caf").mx * 1.1)) : Math.max(4, Math.ceil(M.mx * 1.1)), sy = D.nice(ym1 / 4.01), yl = [], z; for (z = 0; z <= ym1 + 1e-6; z += sy) yl.push([z, D.nz(z, 1)]);
        var g = GE.ax = D.plot(ctx, {L: 46, R: W - 34, T: Y1 + 48, B: Y1 + HB - 26, x0: 0, x1: 100, y0: 0, y1: ym1, yt: yl, xt: [0, 20, 40, 60, 80, 100].map(function(q){ return [q, q === 100 ? "100 s" : String(q)]; })}); D.T(ctx, "[AMPc] (µmol/L)", 22, Y1 + 18, {s: 13.5, w: 800, a: "left"});
        var x0 = g.X(2), x1 = g.X(Math.min(100, 2 + du.value)); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(150,120,240,.20)" : "rgba(106,79,196,.12)"; ctx.fillRect(x0, g.T, x1 - x0, g.B - g.T); }); D.line(ctx, [[x1, g.T - 8], [x1, g.B]], VI, 1.6, [4, 3]); if (x1 - x0 > 104) D.T(ctx, "hormone liée", x1 - 13, g.T - 11, {s: 12.6, w: 800, c: VI, a: "right"}); else D.T(ctx, "hormone liée", x1 + 13, g.T - 11, {s: 12.6, w: 800, c: VI, a: "left"}); D.dot(ctx, x1, g.T - 9, VI, 7); if (!dem && !st.drag) D.appel(ctx, x1, g.T - 9, 8, VI, st.T);
        function trace(o, t1, cl, w, dash, al){ var P = [], n = Math.max(1, Math.round(t1 * 1.5)); for (var i = 0; i <= n; i++) P.push([g.X(t1 * i / n), g.Y(o.f(t1 * i / n))]); [2, 2 + du.value].forEach(function(b){ if (b < t1) P.push([g.X(b), g.Y(o.f(b))]); }); P.sort(function(a, b){ return a[0] - b[0]; }); ctx.save(); if (al) ctx.globalAlpha = al; D.line(ctx, P, cl, w, dash); ctx.restore(); }
        var lg = []; if (d !== "none"){ trace(modele("none"), 100, TE, 2, [5, 4], 0.8); lg.push(["pointillé : normal", TE]); } if (dem && t > 24.2) trace(modele("caf"), 100, COL.caf, 2, [5, 4], 0.7); if (!dem) trace(M, 100, COL[d], 2, null, 0.35); trace(M, ts, COL[d], 3.6);
        if (lg.length) D.T(ctx, lg[0][0], W - 22, Y1 + 18, {s: 13, w: 800, c: TE, a: "right"});
        /* demi-vie marquée sur la descente */
        var te = 2 + du.value, xA = M.f(te), se = ts > te + th && (!dem || (d === "none" ? t >= 15 : t >= 21.4)); if (se && d !== "cho" && te + th < 100){ var yA = g.Y(xA), yB = g.Y(0.05 + (xA - 0.05) / 2), xB = g.X(te + th); D.line(ctx, [[x1, yA], [x1 + 0.01, yB], [xB, yB]], COL[d], 1.4, [3, 3]); D.raw(ctx, function(){ D.disc(ctx, x1, yA, 3.8, COL[d]); D.disc(ctx, xB, yB, 3.8, COL[d]); }); D.T(ctx, "½ en " + D.fx(th, 1) + " s", xB + 9, yB - 2, {s: 14, w: 800, c: COL[d], a: "left", halo: true}); }
        D.dot(ctx, g.X(ts), g.Y(x), COL[d], 6.5); }
      if (!dem){ var tt = D.pick(ctx, tb, 12.8, 800, W - ex - 130), wt = D.tagW(ctx, tt, 12.8), yt2 = Y0 + 17; GE.tab = [W - 20 - wt, yt2 - 12, W - 20, yt2 + 12]; D.tag(ctx, tt, W - 20, yt2, {s: 12.8, a: "right", c: amp ? TE : D.OTX}); }
      V.end();
      /* ---- cases et note ---- */
      var va = !dem || t >= 8.6, vd = !dem || t >= 15 && t < 18.3 || t >= 21.4;
      ro.set(0, va ? "× " + sci(N3) : "?"); ro.set(1, va ? sci(n0.value * N3) : "?"); ro.set(2, !dem || t >= 12.5 && t < 18.3 || t >= 21.4 && t < 24.3 || t >= 26.4 ? D.fx(M.mx, 2) + " µmol/L" : "?"); ro.set(3, vd ? D.fx(th, 1) + " s" : "?");
      var mod = " Valeurs d'exemple : production d'AMPc croissante avec le logarithme du signal, k = 0,2 s⁻¹ (0,1 s⁻¹ avec caféine).";
      if (amp) nt("Les points comptent ce qu'une seule hormone liée a déclenché ; « Substrats, toutes hormones liées » multiplie par le nombre d'hormones liées (" + D.fx(n0.value, 0) + "). Dans la scène, le nombre de billes d'AMPc suit sa concentration." + mod);
      else if (d === "cho") nt("Toxine cholérique : Gsα reste liée au GTP, donc active. L'adénylyl cyclase ne s'arrête plus, même sans hormone ; dans l'intestin, c'est la cause de la diarrhée du choléra." + mod, "warn");
      else if (d === "caf") nt("Caféine : elle freine la PDE. La dégradation est deux fois plus lente, donc l'AMPc monte plus haut et redescend deux fois moins vite." + mod, "ok");
      else nt("Tant que l'hormone est liée, l'AMPc tend vers un palier où production et dégradation se compensent. Quand elle part, seule reste la dégradation : une exponentielle." + mod);
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.play){ var fin = st.vue === "amp" ? Math.min(21, 1.9 + du.value) : 100; st.ts = Math.min(fin, st.ts + dt * (st.vue === "amp" ? 2.6 : 8)); if (st.ts >= fin) st.play = false; } render(); }).play();
  }
});
})();
/* </v8 ub-c04-cascade-amplification> */

SFA.sim({
  id:"ub-c04-synapse-sommation", ch:"c04", tag:"Synapse · sommation",
  titre:"Sommation spatiale et temporelle de potentiels post-synaptiques",
  resume:"Un neurone et ses boutons synaptiques : les PPSE (verts) et PPSI (rouges) voyagent jusqu'au soma et s'additionnent ; au seuil, l'axone décharge.",
  but:"Règle le nombre et la fréquence des synapses excitatrices et inhibitrices, ou touche un bouton synaptique pour l'activer toi-même (tapote vite : sommation temporelle). L'oscilloscope montre Vm au cône d'émergence, ralenti 20 fois.",
  aRetenir:"Le neurone intègre : chaque PPSE (+) ou PPSI (−) décroît avec la constante de temps τ ; ils s'additionnent dans l'espace (plusieurs synapses simultanées) et dans le temps (arrivées rapprochées). Dépolarisation moyenne ≈ (Σ n·f·a)·τ. Seuil ≈ −55 mV depuis −70 mV (15 mV).",
  piege:"Un seul PPSE de 1 mV est loin d'un seuil de 15 mV : c'est la sommation qui compte. Une synapse inhibitrice ne « bloque » pas : elle soustrait.",
  build:function(k,S){
    var P=S.draw.palette, B=S.bio, c=k.canvas(600);
    var ne=k.slider("Synapses excitatrices",0,30,1,6,"");
    var fe=k.slider("Fréquence de chaque synapse excitatrice",1,100,1,40,"Hz");
    var ae=k.slider("Amplitude d'un PPSE",0.2,3,0.1,1,"mV");
    var ni=k.slider("Synapses inhibitrices",0,15,1,0,"");
    var fi=k.slider("Fréquence de chaque synapse inhibitrice",1,100,1,40,"Hz");
    var tau=k.slider("Constante de temps τ",2,30,1,10,"ms");
    var ro=k.readouts(["Dépolarisation moyenne prévue","Fréquence de décharge (calcul sur 1 s)","Potentiels d'action à l'écran"]);
    var nt=k.note("","");
    var rest=-70, th=-55, tm=0, V=rest, ref=0, buf=[], spikes=[], waves=[], flash={}, man=[], cache={}, bt=[], rnd=B.rng(41);
    function offline(n1,n2){ var key=[n1,fe.value,ae.value,n2,fi.value,tau.value].join(); if(cache[key]!=null) return cache[key];
      var ev=[], T=1000, i, t2; for(i=0;i<n1;i++){ var per=1000/fe.value, ph=((i*0.618034)%1)*per; for(t2=ph;t2<T;t2+=per) ev.push([t2,ae.value]); }
      for(i=0;i<n2;i++){ var p2=1000/fi.value, h2=((i*0.381966+0.17)%1)*p2; for(t2=h2;t2<T;t2+=p2) ev.push([t2,-ae.value]); }
      ev.sort(function(a,b){ return a[0]-b[0]; }); var v=rest, ei=0, rf=0, sp=0;
      for(var s=0;s<=T*10;s++){ var t=s/10; v=rest+(v-rest)*Math.exp(-0.1/tau.value); while(ei<ev.length&&ev[ei][0]<=t){ if(rf<=0) v=Math.max(-85,v+ev[ei][1]); ei++; } rf-=0.1; if(v>=th&&rf<=0){ sp++; v=rest; rf=3; } }
      return (cache[key]=sp); }
    var df=B.defi(k,function(n){ return [{id:0,txt:"fais décharger le neurone à 40 Hz (± 5 Hz)"},{id:1,txt:"sans inhibition et avec au plus 3 synapses excitatrices, obtiens au moins 20 potentiels d'action par seconde"},{id:2,txt:"ajoute juste assez de synapses inhibitrices pour faire taire un neurone qui reçoit 20 synapses excitatrices"}][n%3]; },
      function(d){ var f=offline(ne.value,ni.value);
        if(d.id===0) return {ok:Math.abs(f-40)<=5}; if(d.id===1) return {ok:ni.value===0&&ne.value<=3&&f>=20};
        return {ok:ne.value===20&&f===0&&ni.value>0&&offline(ne.value,ni.value-1)>0}; });
    k.button("Tout réinitialiser",function(){ ne.set(6); fe.set(40); ae.set(1); ni.set(0); fi.set(40); tau.set(10); });
    c.pointer(function(tp,p){ if(tp!=="down") return; bt.forEach(function(b){ if(Math.hypot(p.x-b.x,p.y-b.y)<14){ man.push({tm:tm,amp:b.exc?ae.value:-ae.value}); flash[b.k]=0.25; waves.push({b:b,u:0}); } }); });
    function syncEvents(t0,t1,fn){ /* événements des trains réguliers dans ]t0, t1] */
      [[ne.value,fe.value,1,0.618034,0],[ni.value,fi.value,-1,0.381966,0.17]].forEach(function(g){ var per=1000/g[1];
        for(var i=0;i<g[0];i++){ var ph=((i*g[3]+g[4])%1)*per, n=Math.floor((t1-ph)/per); if(n<0) continue; var te=ph+n*per; if(te>t0) fn(g[2],i); } }); }
    function frame(dt){
      var ctx=c.ctx, W=c.W, L=B.split(c,.5), D=L.d, dm=dt*50, t0=tm; tm+=dm;
      /* intégration à pas de 0,1 ms */
      var nE=0;
      for(var s=t0;s<tm;s+=0.1){ var s1=Math.min(tm,s+0.1); V=rest+(V-rest)*Math.exp(-(s1-s)/tau.value);
        syncEvents(s,s1,function(sg,i){ if(ref<=0) V=Math.max(-85,V+sg*ae.value); var key=(sg>0?"e":"i")+(i%10); flash[key]=0.18; if(nE++<6){ var b=bt.filter(function(q){ return q.k===key; })[0]; if(b) waves.push({b:b,u:0}); } });
        man=man.filter(function(m){ if(m.tm<=s1){ if(ref<=0) V=Math.max(-85,V+m.amp); return false; } return true; });
        ref-=(s1-s); if(V>=th&&ref<=0){ spikes.push({t:s1,u:0}); V=rest; ref=3; buf.push([s1,30]); } buf.push([s1,V]); }
      while(buf.length&&buf[0][0]<tm-200) buf.shift(); spikes=spikes.filter(function(q){ return q.t>tm-200; });
      c.clear(); B.bg(c,"#fbfdff","#eef3f9");
      var top=D.y+40, sx=D.x+D.w*.58, sy=top+(D.h-40)*.5, sr=Math.min(30,D.h*.13);
      /* dendrites */
      var den=[[-1,-.9],[-1,-.35],[-1,.3],[-1,.85],[-.3,-1.1],[-.4,1.1]], tips=[];
      ctx.save(); ctx.strokeStyle="#c9b2e8"; ctx.lineCap="round";
      den.forEach(function(d){ var ex=sx+d[0]*D.w*.48, ey=sy+d[1]*(D.h-60)*.42; ex=Math.max(D.x+16,ex); ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(sx,sy); ctx.quadraticCurveTo((sx+ex)/2,(sy+ey)/2+(d[1]>0?-14:14),ex,ey); ctx.stroke(); tips.push([ex,ey]); });
      /* axone */
      var axx1=D.x+D.w-10; ctx.lineWidth=6; ctx.strokeStyle="#c9b2e8"; ctx.beginPath(); ctx.moveTo(sx+sr,sy); ctx.lineTo(axx1,sy); ctx.stroke(); ctx.restore();
      for(var m=0;m<4;m++){ var mx=sx+sr+22+m*(axx1-sx-sr-30)/4; ctx.fillStyle="rgba(46,107,85,.35)"; S.draw.rrect(c,mx,sy-7,(axx1-sx-sr-30)/4-8,14,6); ctx.fill(); }
      /* soma coloré selon Vm */
      var f=Math.max(0,Math.min(1,(V-rest)/(th-rest))), scol=V<rest?"#6c8fd6":"rgb("+Math.round(150+105*f)+","+Math.round(120-40*f)+","+Math.round(210-150*f)+")";
      S.draw.glow(c,sx,sy,sr*1.8,f>0.7?P.red:P.violet,.25+.3*f); B.ball(c,sx,sy,sr,scol); B.ball(c,sx-sr*.2,sy-sr*.15,sr*.38,"#5b3fa0");
      S.draw.text(c,S.fmt(V,0)+" mV",sx,sy+sr+12,{size:10.5,color:P.ink,halo:true});
      /* boutons synaptiques : 10 dessinés au plus par type */
      bt=[]; var nEd=Math.min(10,ne.value), nId=Math.min(10,ni.value);
      for(var i=0;i<nEd+nId;i++){ var exc=i<nEd, j=exc?i:i-nEd, tp=tips[(j*2+(exc?0:1))%tips.length], u=0.55+0.4*((j*0.37+(exc?0:.2))%1), bx=sx+(tp[0]-sx)*u, by=sy+(tp[1]-sy)*u+(exc?-9:9);
        bt.push({x:bx,y:by,exc:exc,k:(exc?"e":"i")+j}); }
      bt.forEach(function(b){ var fl=flash[b.k]||0; if(fl>0) S.draw.glow(c,b.x,b.y,16,b.exc?P.green:P.red,.6); B.ball(c,b.x,b.y,7.5,b.exc?P.green:P.red,{text:b.exc?"+":"−",size:10}); });
      Object.keys(flash).forEach(function(q){ flash[q]-=dt; });
      if(ne.value>10) S.draw.text(c,"1 bouton vert = "+S.fmt(ne.value/10,1)+" synapses",D.x+8,D.y+D.h-12,{size:9.5,color:P.green,align:"left"});
      /* ondes PPSE / PPSI vers le soma */
      waves.forEach(function(w){ w.u+=dt*2.2; var x=w.b.x+(sx-w.b.x)*w.u, y=w.b.y+(sy-w.b.y)*w.u; ctx.save(); ctx.globalAlpha=1-w.u*.6; B.ball(c,x,y,3.4,w.b.exc?"#4fbf7f":"#e06a5a"); ctx.restore(); });
      waves=waves.filter(function(w){ return w.u<1; }); if(waves.length>60) waves=waves.slice(-60);
      /* potentiels d'action sur l'axone */
      spikes.forEach(function(q){ var u=(tm-q.t)/6; if(u>1) return; var x=sx+sr+u*(axx1-sx-sr); S.draw.glow(c,x,sy,14,P.amber,.8); B.ball(c,x,sy,5,P.amber); });
      S.draw.text(c,"touche un bouton (+ ou −) pour l'activer",D.x+D.w/2,top+6,{size:9.5,color:P.grey,halo:true});
      /* oscilloscope */
      var ax=B.axes(c,L.g,{frame:true,t:24,b:36,l:42,x0:-200,x1:0,y0:-90,y1:40,stepX:50,stepY:20,xl:"temps (ms, 0 = maintenant)",yl:"Vm au cône d'émergence (mV)"});
      S.draw.line(c,ax.L,ax.Y(th),ax.R,ax.Y(th),P.red,1.3,[6,4]); S.draw.text(c,"seuil −55",ax.L+6,ax.Y(th)-8,{size:9.5,color:P.red,align:"left",halo:true});
      S.draw.line(c,ax.L,ax.Y(rest),ax.R,ax.Y(rest),"#c8d1de",1,[3,4]);
      B.poly(c,ax,buf.map(function(q){ return [q[0]-tm,q[1]]; }),P.acc,1.8);
      var mean=(ne.value*fe.value*ae.value-ni.value*fi.value*ae.value)/1000*tau.value, fr=offline(ne.value,ni.value);
      var d=df.banner(c,13);
      ro.set(0,(mean>=0?"+":"")+S.fmt(mean,1)+" mV"); ro.set(1,S.fmt(fr,0)+" Hz"); ro.set(2,String(spikes.length));
      nt.set((d&&d.ok?"<b>Défi réussi.</b> ":"")+"Modèle d'intégrateur à fuite : repos −70 mV, seuil −55 mV, retour à −70 mV après chaque potentiel d'action (pics dessinés à +30 mV), réfractaire 3 ms, hyperpolarisation limitée à −85 mV. Trains réguliers déphasés ; l'animation est ralentie 20 fois.",d&&d.ok?"ok":"ok");
    }
    k.draw(function(){ frame(0); });
    var lp=k.loop(function(dt){ frame(dt); }); lp.play();
  }
});

/* <v8 ub-c04-homeostasie-retroaction> */
(function(){
var D = SFA.LX8;
/* aides de dessin communes aux pages du chapitre 4 (vague 9, 01/01/2027) : billes et cordons en volume, organes, courbes de temps */
var E = (function(){
  var X = {shade: D.shade, lerp: D.lerp, ease: D.ease, u: D.u, raw: D.raw};
  var SP = {}; X.sprite = function(col){ if (SP[col]) return SP[col]; var q = document.createElement("canvas"), s = 128, g, x; q.width = q.height = s; x = q.getContext("2d"); g = x.createRadialGradient(s * 0.36, s * 0.32, s * 0.02, s * 0.5, s * 0.5, s * 0.5); g.addColorStop(0, X.shade(col, 0.72)); g.addColorStop(0.32, X.shade(col, 0.22)); g.addColorStop(0.68, col); g.addColorStop(1, X.shade(col, -0.42)); x.fillStyle = g; x.beginPath(); x.arc(s / 2, s / 2, s / 2 - 1, 0, 6.2832); x.fill(); return (SP[col] = q); };
  X.ball = function(ctx, x, y, r, col, al){ if (!(r > 0.3) || al <= 0.01) return; if (al < 1){ ctx.save(); ctx.globalAlpha *= al; } ctx.drawImage(X.sprite(col), x - r, y - r, 2 * r, 2 * r); if (al < 1) ctx.restore(); };
  X.rng = function(s){ return function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }; };
  /* cordon en volume le long d'une ligne : bord sombre, corps, reflet */
  X.tube = function(ctx, P, w, col, o){ o = o || {}; if (P.length < 2) return; X.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = o.cap || "round"; if (o.al != null) ctx.globalAlpha *= o.al; function tr(c, l, dx, dy){ ctx.strokeStyle = c; ctx.lineWidth = l; ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0] + dx, q[1] + dy); else ctx.moveTo(q[0] + dx, q[1] + dy); }); ctx.stroke(); }
      tr(X.shade(col, -0.36), w, 0, 0); tr(col, w * 0.76, -w * 0.03, -w * 0.05); if (w > 3.4) tr(X.shade(col, 0.42), w * 0.26, -w * 0.1, -w * 0.17); ctx.restore(); }); };
  X.keys2 = function(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return X.lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; };
  X.ptr = function(c, V, fn){ var last = {x:0, y:0}, on = false; c.pointer(function(ty, z){ last = V.pt(z); if (ty === "down") on = true; if (ty === "up") on = false; fn(ty, last); }); c.cv.addEventListener("pointercancel", function(){ if (on){ on = false; fn("up", last); } }); };
  /* textes de titre : [début, grand, petit, couleur] */
  X.clip = function(ctx, x, y, w, h, r, fn){ ctx.save(); D.rr(ctx, x, y, w, h, r); ctx.clip(); fn(); ctx.restore(); };
  return X;
})();
/* refonte vague 9 (01/01/2027) : la boucle de régulation montrée avec de vrais organes reliés par le sang ; les billes en trop sont l'écart à la consigne, la courbe se trace en même temps */
SFA.sim({
  id: "ub-c04-homeostasie-retroaction", ch: "c04", tag: "Homéostasie",
  titre: "Rétroaction négative et positive : gain et erreur résiduelle",
  resume: "Un repas ou le froid pousse la variable hors de sa consigne : capteur, centre intégrateur et effecteurs la ramènent. Plus le gain est grand, plus l'écart qui reste est petit.",
  but: "Choisis la boucle et le gain G, puis regarde le sang : chaque hexagone orange est du glucose en trop. Tire la poignée à droite du graphique pour rapprocher la courbe de la consigne, glisse le point pour remonter le temps, clique l'intestin pour arrêter ou reprendre le repas.",
  aRetenir: "Rétroaction négative : x' = D − a(1 + G)·x. À l'équilibre, l'écart vaut D / [a(1 + G)] : l'erreur est réduite d'un facteur 1 + G par rapport à l'absence de régulation, et la correction est plus rapide (constante de temps 1/[a(1 + G)]). Il reste toujours un petit écart. Rétroaction positive : x' = D + a(G − 1)·x : si G > 1, emballement exponentiel (G = 1 : croissance linéaire, sans équilibre ; accouchement, coagulation, potentiel d'action).",
  piege: "« Homéostasie » ne veut pas dire valeur constante : il reste une erreur résiduelle, et la consigne elle-même peut changer (fièvre).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), GE = {}, TF = 27.5, GLU = "#1f6fc4", INS = "#f0b414", TROP = "#e8731a";
    /* ---- trois boucles ; temps du modèle u de 0 à 60 (min, ou 10 h pour l'accouchement) ---- */
    var A1 = 0.1, UP = 5, UF = 30, EX = {
      gly: {D: 0.06, set: 1, sg: 1, un: "g/L", d: 2, y: [0.82, 1.7], yt: [1, 1.2, 1.4, 1.6], yl: "glycémie (g/L)", col: D.BLUE, h: 1},
      tmp: {D: 0.4, set: 37, sg: -1, un: "°C", d: 1, y: [32.4, 37.9], yt: [33, 34, 35, 36, 37], yl: "température (°C)", col: D.BLUE, h: 1},
      acc: {D: 1, set: 0, sg: 1, un: "%", d: 0, y: [0, 106], yt: [0, 25, 50, 75, 100], yl: "force des contractions (%)", col: D.RED, h: 6, pos: 1}};
    var st = {T: 0, u: 60, play: false, drag: 0, per: 1};
    var sc = k.seg("Boucle", [["gly", "Glycémie (négative)"], ["tmp", "Température (négative)"], ["acc", "Accouchement (positive)"]], "gly", function(){ if (demo.on) G.set(4); libre(); });
    var G = k.slider("Gain G de la boucle", 0, 20, 0.5, 4, "", function(){ libre(); });
    var tp = k.toggle("Perturbation temporaire (elle s'arrête à mi-parcours)", false, function(){ if (demo.on) G.set(4); libre(); });
    k.button("Rejouer le film", function(){ demo.stop(); st.u = 0; st.play = true; }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Écart final (ou pic)", "Par rapport à G = 0", "Constante de temps"]), nt = D.note(k);
    function libre(){ demo.stop(); st.play = false; st.u = 60; }
    function start(){ st.play = false; tp.set(false); drive(0); }
    /* solution exacte de x' = D − k·x, avec k = a(1 + G) ou a(1 − G) */
    var MEM = {};
    function run(e, g, t){ var key = e + "|" + g + "|" + t; if (MEM[key]) return MEM[key]; var m = EX[e], kk = A1 * (m.pos ? 1 - g : 1 + g), X = [], I = [0], cap = m.pos ? 100 : 1e9, fin = 600, i;
      function mont(s){ return Math.abs(kk) < 1e-9 ? m.D * s : m.D / kk * (1 - Math.exp(-kk * s)); }
      for (i = 0; i <= 600; i++){ var u = i / 10, x = u <= UP ? 0 : !t || u <= UF ? mont(u - UP) : mont(UF - UP) * Math.exp(-kk * (u - UF)); if (x >= cap && fin === 600) fin = i; X.push(Math.min(x, cap)); if (i) I.push(I[i - 1] + 0.05 * (X[i] + X[i - 1])); }
      return (MEM[key] = {X: X, I: I, fin: fin / 10, m: m, e: e, g: g, t: t, k: kk, x0: m.D / A1, eq: kk > 1e-9 ? m.D / kk : null, pic: Math.max.apply(null, X)}); }
    function at(L, u){ var z = D.clamp(u, 0, 60) * 10, i = Math.min(599, Math.floor(z)); return D.lerp(L[i], L[i + 1], z - i); }
    function nz(v){ return D.nz(v, 1); }
    /* ---- démo ---- */
    function drive(t){ var e = t < 19.2 ? "gly" : "acc", g = t < 7.4 ? 0 : t < 13.6 ? 4 : t < 19.2 ? 14 : 4;
      if (sc.value !== e) sc.set(e); G.set(g);
      st.u = t < 7.4 ? E.keys2(t, [[1.7, 0], [2.2, 5], [5.4, 60]]) : t < 13.6 ? E.keys2(t, [[7.6, 0], [8.2, 5], [10.2, 20], [10.8, 60]]) : t < 19.2 ? E.keys2(t, [[13.8, 0], [14.3, 5], [15.5, 15], [16.1, 60]]) : E.keys2(t, [[20, 0], [21, 5], [24, 16.4], [24.4, 17]]); }
    function titre(t){ return D.titre(t, [[0, "Qui ramène la glycémie ?", ["un repas ajoute sans cesse du glucose dans le sang", "un repas ajoute du glucose dans le sang"]],
        [1.7, "D'abord, sans régulation", ["gain G = 0 : ni foie ni muscle ne rangent le glucose", "G = 0 : le glucose en trop reste dans le sang"]],
        [5.4, [["Sans régulation : 1,60 g/L", D.RED]], ["écart à la consigne : 1,60 − 1,00 = 0,60 g/L", "écart à la consigne : 0,60 g/L"], D.RED],
        [7.5, "Même repas, avec l'insuline", ["gain G = 4 : le pancréas détecte l'écart et répond", "gain G = 4 : le pancréas répond"]],
        [10.5, [["Écart divisé par 5", D.GREEN]], ["1,12 g/L : il reste 0,60/(1 + 4) = 0,12 g/L en trop", "1,12 g/L : il reste 0,12 g/L en trop"], D.GREEN],
        [13.7, "Et avec un gain plus grand ?", ["G = 14 : la boucle répond plus fort au même écart", "G = 14 : la réponse est plus forte"]],
        [15.9, [["Écart divisé par 15", D.GREEN]], ["1,04 g/L : plus petit, mais jamais nul", "1,04 g/L : plus petit, mais jamais nul"], D.GREEN],
        [19.3, "Et si la boucle amplifiait l'écart ?", ["accouchement : le col étiré fait libérer l'ocytocine", "le col étiré fait libérer l'ocytocine"]],
        [22, [["Rétroaction positive", D.RED]], ["contraction, étirement, ocytocine, contraction plus forte…", "chaque contraction en appelle une plus forte"]],
        [24.1, [["Emballement, jusqu'à la naissance", D.RED]], ["seul un événement extérieur arrête la boucle", "un événement extérieur l'arrête"], D.RED]]); }
    /* ---- gestes ---- */
    function zone(p){ var ax = GE.ax; if (GE.h && Math.hypot(p.x - GE.h[0], p.y - GE.h[1]) < 20) return 2; if (ax && p.x > ax.L - 14 && p.x < ax.R + 8 && p.y > ax.T - 10 && p.y < ax.B + 12) return 1; if (D.inBox(GE.per, p)) return 3; return 0; }
    E.ptr(c, V, function(ty, p){ var z = zone(p), ax = GE.ax;
      if (ty === "move"){ c.cv.style.cursor = z === 2 ? "ns-resize" : z === 1 ? "ew-resize" : z === 3 ? "pointer" : "default"; return; }
      if (ty === "down"){ st.drag = z === 3 ? 0 : z; if (z){ demo.stop(); st.play = false; } if (z === 3){ tp.set(!tp.value); st.u = 60; } if (z === 2) st.u = 60; }
      if ((ty === "down" || ty === "drag") && st.drag === 1) st.u = D.clamp(ax.ix(p.x), 0, 60);
      if (ty === "drag" && st.drag === 2){ var m = EX[sc.value], x = (ax.iy(p.y) - m.set) * m.sg, q = m.D / A1 / Math.max(x, 1e-6); G.set(D.clamp(Math.round((m.pos ? 1 - q : q - 1) * 2) / 2, 0, m.pos ? 0.5 : 20)); }
      if (ty === "up") st.drag = 0; k.redraw(); });
/* organes : dessins de la vague 8 (b3-c04-glycemie), repris tels quels */
var SP = {};
function spr(kind, col){ var key = kind + col; if (SP[key]) return SP[key]; var q = document.createElement("canvas"), x = q.getContext("2d"), i; q.width = q.height = 64; x.translate(32, 32); x.beginPath(); if (kind === "h") for (i = 0; i < 6; i++) x.lineTo(28 * Math.cos(i * Math.PI / 3), 28 * Math.sin(i * Math.PI / 3)); else { x.moveTo(0, -29); x.lineTo(23, 0); x.lineTo(0, 29); x.lineTo(-23, 0); } x.closePath(); x.lineJoin = "round"; x.fillStyle = D.lin(x, -20, -26, 16, 26, [[0, D.shade(col, 0.45)], [0.5, col], [1, D.shade(col, -0.18)]]); x.fill(); x.lineWidth = 6; x.strokeStyle = D.shade(col, -0.45); x.stroke(); return (SP[key] = q); }
function ring(g, s){ var L = g.x1 - g.x0 - 2 * g.r, q = Math.PI * g.r, P = 2 * L + 2 * q, d = ((s % 1) + 1) % 1 * P, cx0 = g.x0 + g.r, cx1 = g.x1 - g.r, a;
  if (d < L / 2) return [(cx0 + cx1) / 2 - d, g.yb, -1, 0]; d -= L / 2;
  if (d < q){ a = Math.PI / 2 + d / g.r; return [cx0 + g.r * Math.cos(a), (g.yt + g.yb) / 2 + g.r * Math.sin(a), -Math.sin(a), Math.cos(a)]; } d -= q;
  if (d < L) return [cx0 + d, g.yt, 1, 0]; d -= L;
  if (d < q){ a = -Math.PI / 2 + d / g.r; return [cx1 + g.r * Math.cos(a), (g.yt + g.yb) / 2 + g.r * Math.sin(a), -Math.sin(a), Math.cos(a)]; } d -= q; return [cx1 - d, g.yb, -1, 0]; }
function per(g){ return 2 * (g.x1 - g.x0 - 2 * g.r) + 2 * Math.PI * g.r; }
function on(g, s, lat){ var p = ring(g, s); return [p[0] - p[3] * lat, p[1] + p[2] * lat]; }
function foie(ctx, x, y, w, h){ var a = "#9c4636"; ctx.beginPath(); ctx.moveTo(x + w * 0.03, y + h * 0.62); ctx.bezierCurveTo(x - w * 0.03, y + h * 0.2, x + w * 0.12, y + h * 0.02, x + w * 0.36, y + h * 0.03); ctx.bezierCurveTo(x + w * 0.52, y + h * 0.03, x + w * 0.55, y + h * 0.1, x + w * 0.66, y + h * 0.1); ctx.bezierCurveTo(x + w * 0.84, y + h * 0.1, x + w * 1.02, y + h * 0.18, x + w, y + h * 0.36); ctx.bezierCurveTo(x + w * 0.96, y + h * 0.58, x + w * 0.74, y + h * 0.7, x + w * 0.56, y + h * 0.84); ctx.bezierCurveTo(x + w * 0.4, y + h * 1.0, x + w * 0.1, y + h * 1.08, x + w * 0.03, y + h * 0.62); ctx.closePath();
  ctx.save(); ctx.shadowColor = "rgba(60,20,15,.3)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = D.lin(ctx, x, y, x + w * 0.3, y + h, [[0, D.shade(a, 0.28)], [0.5, a], [1, D.shade(a, -0.32)]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = D.shade(a, -0.45); ctx.lineWidth = 1.4; ctx.stroke();
  ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(255,225,210,.28)"; ctx.lineWidth = h * 0.09; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + w * 0.09, y + h * 0.36); ctx.quadraticCurveTo(x + w * 0.16, y + h * 0.14, x + w * 0.36, y + h * 0.13); ctx.stroke(); ctx.strokeStyle = D.shade(a, -0.35); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x + w * 0.6, y + h * 0.08); ctx.quadraticCurveTo(x + w * 0.64, y + h * 0.4, x + w * 0.57, y + h * 0.86); ctx.stroke(); ctx.restore(); }
function muscle(ctx, x, y, w, h){ var a = "#bf4a47", m = y + h / 2, i; ctx.strokeStyle = "#b9ab8e"; ctx.lineCap = "round"; [[9, "#a89a7c"], [6, "#efe6d2"]].forEach(function(z){ ctx.lineWidth = z[0]; ctx.strokeStyle = z[1]; ctx.beginPath(); ctx.moveTo(x + 5, m + 2); ctx.lineTo(x + w * 0.14, m); ctx.moveTo(x + w - 5, m - 2); ctx.lineTo(x + w * 0.86, m); ctx.stroke(); });
  function f(){ ctx.beginPath(); ctx.moveTo(x + w * 0.07, m); ctx.bezierCurveTo(x + w * 0.17, m - h * 0.36, x + w * 0.27, m - h * 0.55, x + w * 0.5, m - h * 0.5); ctx.bezierCurveTo(x + w * 0.74, m - h * 0.48, x + w * 0.85, m - h * 0.28, x + w * 0.93, m); ctx.bezierCurveTo(x + w * 0.84, m + h * 0.34, x + w * 0.72, m + h * 0.5, x + w * 0.5, m + h * 0.5); ctx.bezierCurveTo(x + w * 0.28, m + h * 0.52, x + w * 0.17, m + h * 0.32, x + w * 0.07, m); ctx.closePath(); }
  ctx.save(); ctx.shadowColor = "rgba(60,20,15,.28)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; f(); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, D.shade(a, 0.3)], [0.45, a], [1, D.shade(a, -0.3)]]); ctx.fill(); ctx.restore(); ctx.save(); f(); ctx.clip(); ctx.lineWidth = 1; for (i = -4; i <= 4; i++){ ctx.strokeStyle = i % 2 ? "rgba(255,220,210,.32)" : "rgba(90,15,20,.3)"; ctx.beginPath(); ctx.moveTo(x + w * 0.07, m); ctx.bezierCurveTo(x + w * 0.25, m + i * h * 0.14, x + w * 0.75, m + i * h * 0.14, x + w * 0.93, m); ctx.stroke(); } ctx.restore(); f(); ctx.strokeStyle = D.shade(a, -0.45); ctx.lineWidth = 1.3; ctx.stroke(); }
function pancreas(ctx, x, y, w, h, act, mal){ var a = mal ? "#c9b893" : "#e3b45f", n = 9, i, u, B = []; for (i = 0; i <= n; i++){ u = i / n; B.push([x + w * (0.1 + 0.82 * u), y + h * (0.62 - 0.3 * Math.sin(u * 2.2) + 0.12 * Math.sin(u * 9)), h * (0.36 - 0.2 * u + 0.03 * Math.sin(i * 2.4))]); }
  if (act > 0.03){ ctx.save(); ctx.globalAlpha *= 0.75 * act; B.forEach(function(b){ D.disc(ctx, b[0], b[1], b[2] + 7, D.rgba(INS, 0.35)); }); ctx.restore(); }
  ctx.save(); ctx.shadowColor = "rgba(60,40,10,.3)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; B.forEach(function(b){ D.disc(ctx, b[0], b[1], b[2] + 1.4, D.shade(a, -0.42)); }); ctx.restore(); B.forEach(function(b){ D.disc(ctx, b[0], b[1], b[2], D.rad(ctx, b[0] - b[2] * 0.3, b[1] - b[2] * 0.4, 1, b[2] * 1.25, [[0, D.shade(a, 0.5)], [0.6, a], [1, D.shade(a, -0.14)]])); });
  B.forEach(function(b, j){ [[-0.35, 0.15], [0.3, -0.3], [0.25, 0.42]].forEach(function(q, m){ if ((j + m) % 2) return; D.disc(ctx, b[0] + q[0] * b[2], b[1] + q[1] * b[2], Math.max(1.6, h * 0.055), mal ? "#a3977d" : "#b8741a"); }); }); return B; }
function intestin(ctx, x0, x1, y0, y1, dk){ var ep = 8, hv = 11, dx = 11, x, i; ctx.fillStyle = dk ? "#33302b" : "#fdf4e3"; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  [[y0, 1], [y1, -1]].forEach(function(b){ ctx.beginPath(); ctx.moveTo(x0, b[0]); ctx.lineTo(x0, b[0] + b[1] * ep); for (x = x0; x < x1 - 1; x += dx){ var e = Math.min(x + dx, x1), m = (x + e) / 2, y = b[0] + b[1] * ep, h = hv + 1.6 * Math.sin(x * 1.3 + st.T * 1.6); ctx.bezierCurveTo(x + 1.4, y, x + 0.8, y + b[1] * h, m, y + b[1] * h); ctx.bezierCurveTo(e - 0.8, y + b[1] * h, e - 1.4, y, e, y); } ctx.lineTo(x1, b[0]); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, b[0], 0, b[0] + b[1] * (ep + hv), [[0, "#cf7f74"], [0.4, "#eba79b"], [1, "#f7c9bd"]]); ctx.fill(); ctx.strokeStyle = "#a8594e"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.strokeStyle = "#c8372d"; ctx.lineWidth = 1.3; ctx.beginPath(); for (x = x0 + dx / 2; x < x1; x += dx){ ctx.moveTo(x, b[0] + b[1] * 3); ctx.lineTo(x, b[0] + b[1] * (ep + hv - 5)); } ctx.stroke(); }); }

    function gl(ctx, x, y, r, trop){ ctx.drawImage(spr("h", trop ? (D.dk(ctx) ? "#ff9a45" : TROP) : D.dk(ctx) ? "#5aa6f0" : GLU), x - r * 1.12, y - r * 1.12, r * 2.24, r * 2.24); }
    function ins(ctx, x, y, r){ ctx.drawImage(spr("d", INS), x - r * 1.1, y - r * 1.1, r * 2.2, r * 2.2); }
    /* encéphale vu de côté ; l'hypothalamus et l'hypophyse s'allument */
    function cerveau(ctx, x, y, w, h, act, hyp){ var a = "#e6b3a8"; function q(u, v){ return [x + w * u, y + h * v]; } function bz(L){ ctx.beginPath(); ctx.moveTo.apply(ctx, q(L[0], L[1])); for (var i = 2; i < L.length; i += 6){ var A = q(L[i], L[i + 1]), B = q(L[i + 2], L[i + 3]), C = q(L[i + 4], L[i + 5]); ctx.bezierCurveTo(A[0], A[1], B[0], B[1], C[0], C[1]); } }
      E.tube(ctx, [q(0.5, 0.6), q(0.56, 0.8), q(0.6, 1.02)], h * 0.19, "#d99f92"); ctx.save(); ctx.shadowColor = "rgba(80,30,30,.28)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; ctx.beginPath(); ctx.ellipse(x + w * 0.79, y + h * 0.74, w * 0.16, h * 0.15, -0.15, 0, 7); ctx.fillStyle = D.lin(ctx, 0, y + h * 0.58, 0, y + h * 0.9, [[0, "#d59a8f"], [1, "#a8695f"]]); ctx.fill();
      bz([0.1, 0.56, -0.03, 0.36, 0.05, 0.08, 0.36, 0.04, 0.62, -0.02, 0.9, 0.06, 0.97, 0.36, 1.0, 0.56, 0.92, 0.68, 0.76, 0.66, 0.66, 0.66, 0.6, 0.7, 0.5, 0.72, 0.36, 0.76, 0.34, 0.66, 0.28, 0.64, 0.2, 0.64, 0.13, 0.62, 0.1, 0.56]); ctx.fillStyle = D.lin(ctx, x, y, x + w * 0.3, y + h * 0.8, [[0, D.shade(a, 0.35)], [0.5, a], [1, D.shade(a, -0.24)]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "#8c5148"; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(140,81,72,.62)"; ctx.lineWidth = 1.5; ctx.lineCap = "round"; [[0.14, 0.44, 0.24, 0.36, 0.16, 0.24, 0.3, 0.2], [0.3, 0.06, 0.3, 0.2, 0.42, 0.18, 0.4, 0.34], [0.5, 0.02, 0.46, 0.14, 0.58, 0.2, 0.54, 0.34], [0.68, 0.04, 0.62, 0.18, 0.76, 0.2, 0.7, 0.36], [0.84, 0.12, 0.78, 0.24, 0.9, 0.3, 0.84, 0.46], [0.24, 0.5, 0.4, 0.38, 0.56, 0.52, 0.78, 0.5], [0.96, 0.4, 0.9, 0.5, 0.82, 0.52, 0.8, 0.62]].forEach(function(z){ bz(z); ctx.stroke(); }); ctx.restore();
      if (act > 0.03) D.disc(ctx, x + w * 0.42, y + h * 0.62, w * 0.2, D.rad(ctx, x + w * 0.42, y + h * 0.62, 1, w * 0.2, [[0, "rgba(240,180,20," + 0.75 * act + ")"], [1, "rgba(240,180,20,0)"]])); E.ball(ctx, x + w * 0.42, y + h * 0.61, h * 0.095, "#d98a12"); if (hyp){ D.line(ctx, [q(0.41, 0.68), q(0.38, 0.84)], "#a8641a", 3); E.ball(ctx, x + w * 0.375, y + h * 0.88, h * 0.085, "#e0a020"); } return q(0.375, 0.88); }
    /* peau en coupe ; haut = vrai : surface vers le haut ; ve = largeur du vaisseau */
    function peau(ctx, x, y, w, h, ve, haut){ E.clip(ctx, x, y, w, h, 9, function(){ ctx.fillStyle = D.lin(ctx, 0, haut ? y : y + h, 0, haut ? y + h : y, [[0, "#f2c9ae"], [0.35, "#f6d9c6"], [1, "#f3c3b6"]]); ctx.fillRect(x, y, w, h); var e = haut ? y : y + h, s = haut ? 1 : -1, i; ctx.beginPath(); ctx.moveTo(x, e); for (i = 0; i <= 24; i++) ctx.lineTo(x + w * i / 24, e + s * (h * 0.2 + 2.6 * Math.sin(i * 1.55))); ctx.lineTo(x + w, e); ctx.closePath(); ctx.fillStyle = "#d9946f"; ctx.fill(); ctx.fillStyle = "#b9714e"; ctx.fillRect(x, haut ? y : y + h - 3.5, w, 3.5);
        if (ve){ var P = []; for (i = 0; i <= 20; i++) P.push([x - 6 + (w + 12) * i / 20, y + h * (haut ? 0.62 : 0.38) + 4 * Math.sin(i * 0.62)]); E.tube(ctx, P, 21, "#c98d84", {cap: "butt"}); E.tube(ctx, P, ve, "#c8372d", {cap: "butt"}); } }); ctx.strokeStyle = "#9b6246"; ctx.lineWidth = 1.2; D.rr(ctx, x, y, w, h, 9); ctx.stroke(); }
    /* utérus en coupe, bébé tête en bas ; f = force de la contraction en cours */
    function uterus(ctx, cx, y, w, h, f, ouv){ var s = 1 - 0.07 * f; function forme(m){ var a = w / 2 * s * m, t = y + (1 - m) * h * 0.55, b = y + h; ctx.beginPath(); ctx.moveTo(cx - w * 0.16, b); ctx.bezierCurveTo(cx - w * 0.2, y + h * 0.84, cx - a, y + h * 0.74, cx - a, y + h * 0.42); ctx.bezierCurveTo(cx - a, t + h * 0.1, cx - a * 0.55, t, cx, t); ctx.bezierCurveTo(cx + a * 0.55, t, cx + a, t + h * 0.1, cx + a, y + h * 0.42); ctx.bezierCurveTo(cx + a, y + h * 0.74, cx + w * 0.2, y + h * 0.84, cx + w * 0.16, b); ctx.closePath(); }
      ctx.save(); ctx.shadowColor = "rgba(80,20,30,.3)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; forme(1); var a = D.mix("#c9605f", "#a82c35", f); ctx.fillStyle = D.lin(ctx, cx - w / 2, y, cx + w / 2, y + h, [[0, D.shade(a, 0.28)], [0.5, a], [1, D.shade(a, -0.28)]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "#6e1f26"; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.save(); forme(0.8); ctx.clip(); ctx.fillStyle = "#fbe6dd"; ctx.fillRect(cx - w, y, 2 * w, h); ctx.restore(); var p = "#e3a987", hy = y + h * 0.73 + h * 0.05 * ouv, r = w * 0.165;
      ctx.save(); forme(0.8); ctx.clip(); ctx.translate(cx + w * 0.02, y + h * 0.4); ctx.rotate(0.12); ctx.beginPath(); ctx.ellipse(0, 0, w * 0.25 * s, h * 0.21, 0, 0, 7); ctx.fillStyle = D.rad(ctx, -w * 0.07, -h * 0.07, 2, w * 0.34, [[0, "#f6cfb6"], [1, p]]); ctx.fill(); ctx.strokeStyle = "#a86a4a"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-w * 0.15, -h * 0.13); ctx.quadraticCurveTo(-w * 0.02, -h * 0.02, w * 0.16, -h * 0.1); ctx.moveTo(-w * 0.2, h * 0.02); ctx.quadraticCurveTo(-w * 0.06, h * 0.1, w * 0.06, h * 0.03); ctx.stroke(); ctx.restore(); E.ball(ctx, cx, hy, r, p); }
    /* col de l'utérus vu d'en bas : l'ouverture grandit */
    function col(ctx, x, y, r, o){ var i, ri = r * (0.14 + 0.62 * o); ctx.save(); ctx.shadowColor = "rgba(80,20,30,.3)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.3, y - r * 0.35, 2, r * 1.3, [[0, "#f0b0a8"], [0.65, "#d77f7a"], [1, "#a74b4d"]])); ctx.restore(); ctx.strokeStyle = "rgba(130,45,50,.45)"; ctx.lineWidth = 1.2; for (i = 0; i < 20; i++){ var a = i * 0.314; D.line(ctx, [[x + Math.cos(a) * (ri + 2), y + Math.sin(a) * (ri + 2)], [x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92]], "rgba(130,45,50,.4)", 1.2); } D.disc(ctx, x, y, ri + 2, "#7c2a30"); ctx.save(); ctx.beginPath(); ctx.arc(x, y, ri, 0, 7); ctx.clip(); D.disc(ctx, x, y, ri, "#4b161b"); E.ball(ctx, x, y + r * 0.1, r * 0.74, "#e3a987", 0.95); ctx.restore(); }
    /* tocographe : trace des contractions */
    function toco(ctx, x, y, w, h, R){ D.rr(ctx, x, y, w, h, 8); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, "#3a4a63"], [1, "#222f44"]]); ctx.fill(); D.rr(ctx, x + 5, y + 5, w - 10, h - 10, 5); ctx.fillStyle = "#0f1b2c"; ctx.fill(); var P = [], i, n = 110, b = y + h - 12, H = h - 24; for (i = 0; i <= n; i++){ var q = st.u - (1 - i / n) * 14, s = Math.pow(Math.max(0, Math.sin((q + 1.6) * 1.9)), 2.2); P.push([x + 10 + (w - 20) * i / n, b - 1.5 - H * s * (q < 0 ? 0 : 0.03 + 0.97 * at(R.X, q) / 100)]); } D.line(ctx, P, "#ff8f84", 2); D.disc(ctx, P[n][0], P[n][1], 3.2, "#ffffff"); }
    /* petits traits de liaison entre organe et circuit */
    function lien(ctx, x, y0, y1, dk){ D.line(ctx, [[x, y0], [x, y1]], "#a83232", 7); D.line(ctx, [[x, y0], [x, y1]], dk ? "#8e3a40" : "#f3b5b0", 4); }
    /* file de billes qui parcourt un trajet : n billes, intensité q */
    function flux(P, n, q, v, fn){ if (q < 0.03) return; for (var i = 0; i < n; i++){ var u = (st.T * v + i / n) % 1, d = u * (P.length - 1), j = Math.min(P.length - 2, Math.floor(d)), a = Math.min(1, u * 6, (1 - u) * 6) * D.clamp(q * n - i, 0, 1); fn(D.lerp(P[j][0], P[j + 1][0], d - j), D.lerp(P[j][1], P[j + 1][1], d - j), a); } }
    function nerf(ctx, P, q, dk){ D.line(ctx, P, dk ? "#6b5a22" : "#c9a53a", 4.4); D.line(ctx, P, dk ? "#a08a3c" : "#f4df97", 2); flux(P, 4, q, 0.9, function(x, y, a){ ctx.globalAlpha = a; D.disc(ctx, x, y, 5.5, "rgba(240,160,20,.35)"); D.disc(ctx, x, y, 3, "#e0860a"); ctx.globalAlpha = 1; }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), dem = demo.on, t = demo.t, e = sc.value, m = EX[e], g0 = G.value, R = run(e, g0, tp.value), u = Math.min(st.u, R.fin), x = at(R.X, u), i, p, pert = u >= UP && (!tp.value || u < UF) && !(m.pos && R.fin < 60 && u >= R.fin), nais = m.pos && R.fin < 60 && u >= R.fin - 0.01, rep = m.pos ? x / 100 : D.clamp(g0 * x / R.x0, 0, 1.2), val = m.set + m.sg * x, cl = m.pos || (!g0 && x > 0.02 * R.x0) ? D.RED : D.BLUE, F = function(v, d){ return D.fx(v, d == null ? m.d : d); };
      /* ---- bandeau ---- */
      if (dem){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else { var plat = R.eq != null && pert && Math.abs(x - R.eq) < 0.012 * R.eq, nom = e === "gly" ? "Glycémie : " : e === "tmp" ? "Température : " : "Contractions : ", ph;
        if (u < UP) ph = m.pos ? ["avant que la tête n'appuie sur le col", "avant l'appui sur le col"] : [(e === "gly" ? "avant le repas" : "avant le froid") + " : à la consigne"];
        else if (nais) ph = ["la naissance arrête la boucle : plus rien n'étire le col", "la naissance arrête la boucle"];
        else if (!pert) ph = m.pos ? (g0 > 1 ? ["l'appui a cessé, mais la boucle continue de s'emballer", "l'appui a cessé, l'emballement continue"] : g0 === 1 ? ["l'appui a cessé : le signal s'entretient sans grandir", "le signal s'entretient sans grandir"] : ["l'appui a cessé : le signal s'éteint", "le signal s'éteint"]) : x < 0.02 * R.pic ? ["perturbation finie : retour à la consigne", "retour à la consigne"] : ["perturbation finie : elle revient vers la consigne", "retour vers la consigne"];
        else if (plat) ph = m.pos ? (g0 ? ["écart multiplié par " + nz(1 / (1 - g0)) + ", mais un équilibre existe"] : ["sans boucle : un équilibre à 10 %"]) : g0 ? ["écart" + D.sg(R.eq, m.d) + F(R.eq) + " " + m.un + " : " + nz(1 + g0) + " fois plus petit que sans régulation", "écart" + D.sg(R.eq, m.d) + F(R.eq) + " " + m.un + ", divisé par " + nz(1 + g0)] : ["aucune régulation : écart de " + F(R.eq) + " " + m.un, "aucune régulation"];
        else ph = m.pos ? (g0 > 1 ? ["chaque contraction en appelle une plus forte"] : g0 === 1 ? ["G = 1 : elle grandit sans fin, à vitesse constante", "G = 1 : croissance sans équilibre"] : ["elle monte vers un équilibre"]) : e === "gly" ? ["le repas ajoute du glucose" + (g0 ? ", le pancréas répond" : ", rien ne répond")] : ["le froid prend de la chaleur" + (g0 ? ", le corps répond" : ", rien ne répond"), "il fait froid" + (g0 ? ", le corps répond" : ", rien ne répond")];
        D.head(ctx, W, [[nom, D.INK], [F(val) + " " + m.un, cl]], ph); }
      /* ---- scène : la boucle ---- */
      var Y0 = 90, HS = 322; D.card(ctx, 10, Y0, W - 20, HS);
      var mg = mob ? 46 : 74, g = {x0: mg, x1: W - mg, yt: 217, yb: 303, r: 43}, hr = mob ? 4.5 : 5, xg = mob ? 22 : 40, lw = mob ? W * 0.45 : W * 0.43, pw = mob ? W * 0.37 : 180, fw = mob ? W * 0.42 : 216, fx = W - (mob ? 20 : 40) - fw, y0 = 329, y1 = 389, xi = mob ? W * 0.52 : W * 0.5, mx = mob ? W * 0.57 : W * 0.57, mw = W - (mob ? 16 : 36) - mx, my = 326, mh = 62, pan, hx, sdt = 0, nerfG, nerfD;
      GE.per = [10, 320, xi, 410];
      var f = m.pos ? Math.pow(Math.max(0, Math.sin((u + 1.6) * 1.9)), 2.2) * (0.15 + 0.85 * x / 100) : 0; if (nais) f = 0;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 11, Y0 + 1, W - 22, HS - 2, 11); ctx.clip();
        var xn = mob ? 19 : 30, xd = W - xn;
        if (e !== "gly"){ nerfG = [[xg + pw * 0.4, 168], [xn + 10, 184], [xn, 196], [xn, 318], [xn + 8, 334], m.pos ? [xi * 0.55 - 28, 350] : [xn + 26, 345]]; nerf(ctx, nerfG.slice().reverse(), D.clamp(x / (m.pos ? 100 : R.x0) * (m.pos ? 1 : 3), 0, 1), dk); if (!m.pos){ nerfD = [[xg + pw * 0.5, 172], [W * 0.5, 199], [xd - 12, 199], [xd, 210], [xd, 318], [xd - 12, 340]]; nerf(ctx, nerfD, rep, dk); } }
        /* centre intégrateur, en haut à gauche */
        if (e === "gly"){ st.T0 = st.T; pan = pancreas(ctx, xg, 122, pw, 66, D.clamp(rep, 0, 1), false); }
        else hx = cerveau(ctx, xg + (mob ? 2 : 18), 113, mob ? 104 : 126, mob ? 80 : 88, D.clamp(rep, 0, 1), m.pos);
        /* effecteur, en haut à droite */
        if (e === "gly") foie(ctx, fx, 112, fw, 88); else if (e === "tmp") peau(ctx, fx + fw * 0.06, 114, fw * 0.9, 78, 17 - 12 * D.clamp(rep, 0, 1), true); else uterus(ctx, W - (mob ? 82 : 128), 112, mob ? 108 : 118, 88, f, x / 100);
        /* en bas à gauche : la perturbation et le capteur ; en bas à droite : l'autre effecteur */
        if (e === "gly") intestin(ctx, 9, xi, y0, y1, dk); else if (e === "tmp") peau(ctx, xg - 4, 328, xi - xg - 6, 46, 0, false); else col(ctx, xi * 0.55, 357, 33, x / 100);
        if (e === "tmp" && pert) for (i = 0; i < 9; i++){ var q = (st.T * 0.5 + i * 0.37) % 1, xf = xg + 4 + (xi - xg - 22) * (i + 0.5) / 9; ctx.globalAlpha = Math.min(1, 4 * q, 3 * (1 - q)); D.arrow(ctx, xf, 392 - 9 * q, xf, 378 - 9 * q, dk ? "#8ec5ff" : "#2f7fd0", 2.2, 7); ctx.globalAlpha = 1; }
        if (!m.pos){ var fr = e === "tmp" ? 1.9 * D.clamp(rep, 0, 1) * Math.sin(st.T * 46) : 0; muscle(ctx, mx + fr, my, mw, mh); if (e === "tmp" && rep > 0.05) for (i = 0; i < 3; i++) for (var zz = -1; zz <= 1; zz += 2){ ctx.globalAlpha = 0.8 * D.clamp(rep, 0, 1); D.line(ctx, [[mx + mw * (0.5 + 0.13 * (i - 1)) - 5, my + mh / 2 + zz * (mh / 2 + 4) + fr], [mx + mw * (0.5 + 0.13 * (i - 1)) + 5, my + mh / 2 + zz * (mh / 2 + 4) + fr]], dk ? "#ff9a8c" : "#c8372d", 2); ctx.globalAlpha = 1; } }
        else toco(ctx, mx, my + 1, mw - (mob ? 6 : 0), mh - 2, R);
        /* petits vaisseaux */
        if (e === "gly") [0.22, 0.5, 0.78].forEach(function(z){ lien(ctx, D.lerp(mg + 30, xi - 12, z), g.yb + 10, y0 + 5, dk); }); var xc = e === "gly" ? [pan[4][0], pan[7][0]] : m.pos ? [hx[0]] : []; if (xc.length) xc.forEach(function(z, j){ lien(ctx, z, e === "gly" ? pan[j ? 7 : 4][1] + 8 : hx[1] + 6, g.yt - 9, dk); });
        var xe = e === "gly" ? [fx + fw * 0.38, fx + fw * 0.58] : e === "tmp" ? [fx + fw * 0.34, fx + fw * 0.66] : [W - (mob ? 82 : 128) + 44], yh = e === "gly" ? 184 : e === "tmp" ? 176 : 172; xe.forEach(function(z){ lien(ctx, z, yh, g.yt - 9, dk); }); var xm = [mx + mw * 0.38, mx + mw * 0.62]; if (!m.pos) xm.forEach(function(z){ lien(ctx, z, g.yb + 10, my + 7, dk); });
        /* le circuit du sang */
        function voie(w, s, o){ D.rr(ctx, g.x0, g.yt + (o || 0), g.x1 - g.x0, g.yb - g.yt, g.r); ctx.strokeStyle = s; ctx.lineWidth = w; ctx.stroke(); }
        ctx.save(); ctx.shadowColor = "rgba(80,20,20,.28)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; voie(33, "#a83232"); ctx.restore(); voie(28, dk ? "#6e2c34" : "#f4bcb6"); voie(14, dk ? "#7d333b" : "#f9d3ce", -3);
        var nr = mob ? 20 : 32; for (i = 0; i < nr; i++){ p = on(g, i / nr + st.T * 0.1, 8 * Math.sin(i * 2.4)); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(i + st.T * 0.5); ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.ellipse(0, 0, 6, 4.3, 0, 0, 7); ctx.fillStyle = "#d9534c"; ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 0, 2.7, 1.8, 0, 0, 7); ctx.fillStyle = "#b63a37"; ctx.fill(); ctx.restore(); }
        function bille(j, al, fn){ var s = (j * 0.61803399 + st.T * 0.09 + 0.014 * Math.sin(st.T * 0.5 + j * 1.7) + 1) % 1, z = on(g, s, 9 * (2 * (j * 0.7548777 % 1) - 1)); ctx.globalAlpha = al; fn(z[0], z[1]); ctx.globalAlpha = 1; }
        if (e === "gly"){ for (i = 0; i < 33; i++) bille(i, 1, function(a, b){ gl(ctx, a, b, hr - 0.5); }); flux([[mg + 30 + (xi - mg - 42) * 0.5, y0 + 16], [mg + 30 + (xi - mg - 42) * 0.5, g.yb + 2]], 3, pert ? 1 : 0, 0.8, function(a, b, al){ [-0.28, 0, 0.28].forEach(function(z){ ctx.globalAlpha = al; gl(ctx, a + z * (xi - mg - 42), b, hr, true); ctx.globalAlpha = 1; }); });
          var sor = D.clamp(g0 * x / R.x0, 0, 1); xe.forEach(function(z, j){ flux([[z, g.yt + 2], [z, 180], [z + (j ? -14 : 10), 162]], 3, sor, 0.7, function(a, b, al){ ctx.globalAlpha = al; gl(ctx, a, b, hr, true); ctx.globalAlpha = 1; }); }); xm.forEach(function(z){ flux([[z, g.yb], [z, my + 18]], 2, sor, 0.9, function(a, b, al){ ctx.globalAlpha = al; gl(ctx, a, b, hr, true); ctx.globalAlpha = 1; }); });
          /* réserve : ce que la boucle a retiré du sang, en chaînes */
          var ns = 32 * A1 * g0 * at(R.I, u) / (m.D * 55), P1 = []; for (i = 0; i < Math.min(32, Math.round(ns)); i++){ var fo = i % 2 === 0, j = i >> 1, n = fo ? 8 : 6, r0 = Math.floor(j / n), q0 = r0 % 2 ? n - 1 - j % n : j % n; P1.push(fo ? [fx + fw * 0.16 + q0 * hr * 2.2 + 4, 139 + r0 * hr * 2.2 + 2 * Math.sin(q0 * 0.9)] : [mx + mw * 0.27 + q0 * hr * 2.2, my + mh / 2 - hr + r0 * hr * 2.2 + 1.5 * Math.sin(q0)]); } ctx.strokeStyle = "#ffe0c2"; ctx.lineWidth = 2; ctx.beginPath(); for (i = 2; i < P1.length; i++){ ctx.moveTo(P1[i - 2][0], P1[i - 2][1]); ctx.lineTo(P1[i][0], P1[i][1]); } ctx.stroke(); P1.forEach(function(z){ gl(ctx, z[0], z[1], hr, true); });
          for (i = 0; i < (pert ? 15 : 0); i++) gl(ctx, 14 + ((i * 0.2137 + st.T * 0.035) % 1) * (xi - 34), y0 + 22 + (i * 0.618 % 1) * 17, hr, true); }
        /* l'écart : 20 billes au plus sans régulation */
        var ne = 20 * x / R.x0; if (!m.pos) for (i = 0; i < 20; i++) if (ne > i + 0.02) bille(i * 1.7 + 50, D.clamp(ne - i, 0, 1), function(a, b){ if (e === "gly") gl(ctx, a, b, hr + 0.3, true); else E.ball(ctx, a, b, hr + 0.6, dk ? "#7fc0ff" : "#2f7fd0"); });
        if (e === "tmp" && pert) flux([[mg + 24, 340], [mg + 24, g.yb]], 2, 1, 0.8, function(a, b, al){ [0, 24, 48].forEach(function(z){ E.ball(ctx, a + z, b, hr + 0.6, dk ? "#7fc0ff" : "#2f7fd0", al); }); });
        if (e === "tmp") xm.forEach(function(z){ flux([[z, my + 20], [z, g.yb]], 2, rep, 0.9, function(a, b, al){ E.ball(ctx, a, b, hr + 0.6, "#e2562f", al); }); });
        /* hormone dans le sang : insuline ou ocytocine */
        if (e !== "tmp") for (i = 0; i < 18; i++){ var al = D.clamp(18 * Math.min(1, rep) - i, 0, 1); if (al > 0.02) bille(i * 2.3 + 200, al, function(a, b){ ins(ctx, a, b, hr + 1); }); } if (e !== "tmp") xc.forEach(function(z){ flux([[z, e === "gly" ? 168 : hx[1] + 4], [z, g.yt]], 2, rep, 0.9, function(a, b, al){ ctx.globalAlpha = al; ins(ctx, a, b, hr + 0.8); ctx.globalAlpha = 1; }); });
        ctx.restore(); });
      /* textes */
      var LT = e === "gly" ? [["pancréas : capteur et centre", "pancréas : capteur, centre"], ["foie : effecteur"], [pert ? "intestin : le repas" : "intestin : à jeun", "repas"], ["muscle : effecteur"]] : e === "tmp" ? [["hypothalamus : centre intégrateur", "hypothalamus : centre"], ["peau : effecteur"], [pert ? "peau : capteurs du froid" : "peau : capteurs", "peau : capteurs"], rep > 0.05 ? ["muscles : frissons", "frissons"] : ["muscles : au repos"]] : [["hypophyse : ocytocine"], ["utérus : effecteur", "utérus"], ["col étiré : capteurs"], ["contractions"]];
      var wr = D.tw(ctx, LT[1][0], 13.5, 800), wb = D.tw(ctx, LT[3][0], 13.5, 800); D.fit(ctx, LT[1], W - 22, 105, W * 0.4, {s: 13.5, w: 800, a: "right"}); D.fit(ctx, LT[0], 22, 105, W - 44 - wr - 12, {s: 13.5, w: 800, a: "left"}); D.fit(ctx, LT[3], W - 22, 401, W * 0.44, {s: 13.5, w: 800, a: "right"}); D.fit(ctx, LT[2], 22, 401, W - 44 - wb - 12, {s: 13.5, w: 800, a: "left", c: pert ? D.OTX : D.INK});
      var cx = W / 2, li = g.x1 - g.x0 - 60, cache = dem && ((t > 7.4 && t < 10.5) || (t > 13.6 && t < 15.9)) ? 0 : 1; D.seg(ctx, [[F(val, m.d), cl], [" " + m.un, D.INK]], cx, 247, 24, "center"); D.fit(ctx, m.pos ? ["du maximum, après " + D.fx(u / 6, 1) + " h"] : ["consigne " + F(m.set) + " · t = " + D.fx(u, 0) + " min"], cx, 270, li, {s: 13.5, w: 700, c: D.MUT});
      /* ---- courbe ---- */
      var Y1 = 420; D.card(ctx, 10, Y1, W - 20, 190); var ax = GE.ax = D.plot(ctx, {L: 54, R: W - 52, T: Y1 + 38, B: Y1 + 164, x0: 0, x1: 60, y0: m.y[0], y1: m.y[1], yt: m.yt.map(function(v){ return [v, D.fx(v, e === "gly" ? 1 : 0)]; }), xt: [0, 1, 2, 3, 4, 5, 6].filter(function(v){ return !m.pos || v < 6; }).map(function(v){ v *= m.pos ? 12 : 10; return [v, v === 60 ? (m.pos ? "10 h" : "60 min") : String(m.pos ? v / 6 : v)]; })});
      D.T(ctx, m.yl, 22, Y1 + 17, {s: 13.5, w: 800, a: "left"}); D.seg(ctx, [["gain G = " + nz(g0), m.pos ? D.RED : g0 ? D.GREEN : D.RED]], W - 22, Y1 + 17, 15, "right");
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,170,80,.10)" : "rgba(232,115,26,.09)"; var xa = ax.X(UP), xb = ax.X(tp.value ? UF : 60); ctx.fillRect(xa, ax.T, xb - xa, ax.B - ax.T); });
      if (!m.pos){ D.line(ctx, [[ax.L, ax.Y(m.set)], [ax.R, ax.Y(m.set)]], D.GREEN, 2, [7, 4]); D.T(ctx, "consigne", ax.R - 2, ax.Y(m.set) + (m.sg > 0 ? 11 : -10), {s: 12.4, w: 800, c: D.GREEN, a: "right", halo: true}); }
      function trace(Q, u1, cc, w, dash, al){ var P = [], n = Math.max(1, Math.round(u1 * 2)), z; for (z = 0; z <= n; z++){ var q = u1 * z / n; P.push([ax.X(q), ax.Y(m.set + m.sg * at(Q.X, q))]); } ctx.save(); if (al) ctx.globalAlpha = al; D.line(ctx, P, cc, w, dash); ctx.restore(); }
      var R0 = run(e, 0, tp.value), R4 = run("gly", 4, false), cc = m.pos ? D.RED : g0 ? D.BLUE : D.RED;
      if (!(dem && t < 7.4) && g0){ trace(R0, 60, D.RED, 2, [5, 4], m.pos ? 0.45 : 0.6); if (m.pos) D.T(ctx, "pointillé : sans boucle", ax.R - 2, ax.T + 9, {s: 12.4, w: 700, c: D.RED, a: "right", halo: true}); else D.T(ctx, "sans régulation", ax.R - 2, ax.Y(m.set + m.sg * (tp.value ? at(R0.X, 42) : at(R0.X, 54))) + (m.sg > 0 && !tp.value ? -11 : m.sg > 0 ? -14 : 12), {s: 12.4, w: 700, c: D.RED, a: "right", halo: true}); }
      if (dem && t >= 13.6 && t < 19.2) trace(R4, 60, D.BLUE, 2, [5, 4], 0.6);
      if (!dem) trace(R, R.fin, cc, 2, null, 0.35); trace(R, u, cc, 3.6);
      if (m.pos && R.fin < 60 && (!dem || nais)){ var xn2 = ax.X(R.fin); D.line(ctx, [[xn2, ax.T], [xn2, ax.B]], D.INK, 1.4, [3, 3]); D.T(ctx, "naissance", xn2 + 11, ax.T + (R.fin > 24 || mob ? 32 : 9), {s: 13.5, w: 800, a: "left", halo: true}); }
      var dx = ax.X(u), dy = ax.Y(val); D.dot(ctx, dx, dy, cc, 6.5);
      /* accolade de l'écart final, entre la consigne et la courbe */
      var ec = !m.pos && !tp.value && u > 57 && R.eq != null; if (ec){ var xb2 = ax.X(50), ya = ax.Y(m.set), yb = ax.Y(m.set + m.sg * R.eq), et = "écart" + D.sg(R.eq, m.d) + F(R.eq); if (Math.abs(yb - ya) > 24) { D.arrow(ctx, xb2, ya, xb2, yb, cc, 2.4, 9); D.T(ctx, et, xb2 - 8, (ya + yb) / 2, {s: 14, w: 800, c: cc, a: "right", halo: true}); } else D.T(ctx, et, ax.X(42), (dem && t >= 13.6 ? ax.Y(1.12) : yb) + (m.sg > 0 ? -12 : 13), {s: 14, w: 800, c: cc, a: "right", halo: true}); }
      /* poignée du gain, à droite : niveau d'équilibre */
      GE.h = null; if (!dem && R.eq != null && !tp.value){ var hy2 = ax.Y(m.set + m.sg * R.eq), hx2 = ax.R + 20; GE.h = [hx2, hy2]; D.line(ctx, [[ax.R + 2, hy2], [hx2 - 11, hy2]], cc, 1.6, [3, 2]); D.dot(ctx, hx2, hy2, cc, 11); D.arrow(ctx, hx2, hy2 + 1, hx2, hy2 - 7, cc, 2, 5); D.arrow(ctx, hx2, hy2 - 1, hx2, hy2 + 7, cc, 2, 5); if (!st.drag) D.appel(ctx, hx2, hy2, 12, cc, st.T); D.T(ctx, "G", hx2, hy2 + (hy2 > ax.B - 24 ? -20 : 20), {s: 13.5, w: 800, c: cc, halo: true}); }
      V.end();
      /* ---- cases et note ---- */
      var q9 = dem && (t < 5.4 || (t >= 7.4 && t < 10.5) || (t >= 13.6 && t < 15.9) || (t >= 19.2 && t < 24.1)), U = " " + m.un, kk = Math.abs(R.k), tau = kk > 1e-9 ? 1 / kk / (m.pos ? 6 : 1) : 0, ut = m.pos ? " h" : " min", d3 = m.pos ? 1 : e === "gly" ? 3 : 2;
      ro.set(0, q9 ? "?" : m.pos && g0 >= 1 && !(tp.value && g0 === 1) ? (R.fin < 60 ? "emballement" : "pas d'équilibre") : tp.value ? D.nz(R.pic, d3) + U : D.nz(R.eq, d3) + U);
      ro.set(1, q9 ? "?" : m.pos ? (g0 < 1 ? (g0 ? "× " + nz(1 / (1 - g0)) : "référence") : "pas de limite") : g0 ? "÷ " + nz(1 + g0) : "référence"); ro.set(2, q9 ? "?" : m.pos && g0 === 1 ? "croissance linéaire" : m.pos && g0 > 1 ? "× 2,7 en " + D.nz(tau, 2) + ut : D.nz(tau, m.pos ? 1 : 2) + ut);
      var mod = " Modèle linéaire à une variable, valeurs d'exemple (a = " + (m.pos ? "0,6 h⁻¹" : "0,1 min⁻¹") + ") ; les vraies boucles ont plusieurs hormones ou effecteurs.";
      if (e === "gly") nt("Un hexagone = 0,03 g/L de glucose dans le sang ; orange : au-dessus de la consigne. Losange jaune : insuline (nombre indicatif). À l'équilibre, le sang perd autant de glucose que le repas en apporte, mais l'écart n'est pas nul : c'est lui qui entretient la réponse." + mod, tp.value ? "ok" : "");
      else if (e === "tmp") nt("Une bille bleue = 0,2 °C perdu. L'hypothalamus commande par les nerfs (en jaune) : les vaisseaux de la peau se resserrent et les muscles frissonnent. L'écart qui reste entretient la réponse." + mod, tp.value ? "ok" : "");
      else nt((g0 > 1 ? "G > 1 : chaque tour de boucle rend l'écart plus grand, jusqu'à la naissance, qui supprime l'étirement du col. " : g0 === 1 ? "G = 1 : la boucle compense juste les pertes, la force augmente à vitesse constante. " : "G < 1 : la boucle amplifie l'écart, mais un équilibre existe encore. ") + "L'ocytocine (losanges jaunes) vient de l'hypothalamus et passe dans le sang par l'hypophyse." + mod, g0 >= 1 ? "warn" : "");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.play){ st.u += dt * 9; if (st.u >= 60){ st.u = 60; st.play = false; } } render(); }).play();
  }
});
})();
/* </v8 ub-c04-homeostasie-retroaction> */

/* BIO3D-BEGIN:s_c04_synapse.js */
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
  id:"ub-c04-3d-synapse-chimique", ch:"c04", tag:"Synapse · 3D",
  titre:"La synapse chimique en 3D : de l'arrivée du PA au PPSE",
  resume:"Le PA ouvre les canaux Ca²⁺, les vésicules fusionnent, le neurotransmetteur traverse la fente et ouvre les récepteurs : suis les 6 étapes.",
  but:"Fais pivoter la synapse, avance étape par étape (ou en automatique), change la concentration extracellulaire de Ca²⁺, le type de synapse et regarde le potentiel postsynaptique se former.",
  aRetenir:"PA présynaptique → ouverture des canaux Ca²⁺ voltage-dépendants → entrée de Ca²⁺ → fusion des vésicules (exocytose, protéines SNARE) → neurotransmetteur dans la fente (≈ 20 nm) → fixation sur des récepteurs-canaux → entrée de Na⁺ (PPSE, dépolarisant) ou de Cl⁻ (PPSI, hyperpolarisant) → arrêt par recapture ou dégradation enzymatique. La libération dépend très fortement du Ca²⁺ (environ [Ca²⁺]⁴).",
  piege:"C'est le Ca²⁺, pas le Na⁺, qui déclenche l'exocytose. Un neurotransmetteur n'est pas excitateur ou inhibiteur en soi : c'est le récepteur postsynaptique qui décide (le même neurotransmetteur peut ouvrir des canaux différents). Un PPSE n'est pas un PA : il est gradué, et il n'y a PA que si la somme atteint le seuil (≈ −55 mV). Schéma très simplifié : une vraie synapse libère quelques milliers de molécules par vésicule.",
  build:function(k,S){
    var c = k.canvas(430), pal = P(S), v = V3(c, S, {yaw:0.35, pit:0.22, D:12, sc:46});
    var ca = k.slider("[Ca²⁺] extracellulaire", 0.5, 4, 0.1, 2, "mM");
    var typ = k.seg("Type de synapse", [["e","Excitatrice (Na⁺)"],["i","Inhibitrice (Cl⁻)"]], "e");
    var inh = k.toggle("Inhibiteur de dégradation / recapture", false);
    var auto = k.toggle("Déroulement automatique", true);
    var ro = k.readouts(["Étape", "P(libération)", "Vésicules libérées", "Pic du potentiel"]);
    var info = k.note("", "ok");
    var NAMES = ["1 · Un potentiel d'action arrive dans la terminaison", "2 · Les canaux Ca²⁺ voltage-dépendants s'ouvrent : le Ca²⁺ entre", "3 · Fusion des vésicules avec la membrane : exocytose", "4 · Le neurotransmetteur diffuse dans la fente synaptique", "5 · Il se fixe sur les récepteurs-canaux : entrée d'ions", "6 · Arrêt : dégradation enzymatique ou recapture"];
    var DUR = [1.0, 1.3, 1.2, 1.3, 2.0, 1.6], ph = 0, pt = 0, ct = 0, seed = 3;
    function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var Y1 = 0.7, Y2 = -0.7, RM = 2.1;
    var docked = [], free = [], i;
    for (i = 0; i < 4; i++){ var a0 = i / 4 * 6.28 + 0.4; docked.push({x:0.9 * Math.cos(a0), z:0.9 * Math.sin(a0), alive:true}); }
    for (i = 0; i < 7; i++){ var a1 = rnd() * 6.28, r1 = 0.4 + rnd() * 1.1; free.push({x:r1 * Math.cos(a1), y:1.5 + rnd() * 0.8, z:r1 * Math.sin(a1), ph:rnd() * 6.28}); }
    var chans = [], recs = [];
    for (i = 0; i < 4; i++){ var a2 = i / 4 * 6.28 + 1.0; chans.push({x:1.5 * Math.cos(a2), z:1.5 * Math.sin(a2)}); }
    for (i = 0; i < 4; i++){ var a3 = i / 4 * 6.28 + 0.4; recs.push({x:0.9 * Math.cos(a3), z:0.9 * Math.sin(a3), bound:false}); }
    for (i = 0; i < 2; i++){ var a4 = i * 3.14 + 0.1; recs.push({x:1.6 * Math.cos(a4), z:1.6 * Math.sin(a4), bound:false}); }
    var nt = [], caIons = [], postIons = [], nrel = 0, amp = 0, tStart = 0, peak = 0, depol = 0;
    function enter(p){
      ph = p; pt = 0;
      if (p === 0){ ct = 0; nrel = 0; amp = 0; peak = 0; nt = []; recs.forEach(function(r){ r.bound = false; }); docked.forEach(function(d){ d.alive = true; }); }
      if (p === 1){ for (var q = 0; q < 10; q++) caIons.push({c:chans[q % 4], t:-q * 0.12}); }
      if (p === 2){
        var pr = Math.pow(ca.value, 4) / (Math.pow(ca.value, 4) + Math.pow(1.5, 4)); nrel = 0;
        docked.forEach(function(d){ if (rnd() < pr){ d.alive = false; nrel++; for (var q = 0; q < 6; q++) nt.push({x:d.x + (rnd() - 0.5) * 0.3, y:Y1 - 0.05, z:d.z + (rnd() - 0.5) * 0.3, vy:-0.4 - rnd() * 0.3, bound:-1, a:1}); } });
        var A0 = 16 * (1 - Math.exp(-nrel * 0.75)); amp = typ.value === "e" ? A0 : -0.45 * A0; if (inh.value) amp *= 1.25;
      }
      if (p === 4){ tStart = ct; }
    }
    function tau(){ return inh.value ? 3.2 : 1.0; }
    function vm(s){
      if (s < 0 || amp === 0) return 0;
      var tr = 0.2, td = tau(), sp = tr * td / (td - tr) * Math.log(td / tr), g = Math.exp(-s / td) - Math.exp(-s / tr), gp = Math.exp(-sp / td) - Math.exp(-sp / tr);
      return amp * g / gp;
    }
    function nextStep(){ enter((ph + 1) % 6); }
    function ring(cy, r, N, col, w, al, rz){
      for (var q = 0; q < N; q++){ var a = q / N * 6.2832, b = (q + 1) / N * 6.2832; v.seg([r * Math.cos(a), cy, r * Math.sin(a)], [r * Math.cos(b), cy, r * Math.sin(b)], w, col, al); }
    }
    function R(){
      c.clear(); v.oy = -22; v.sc = Math.min(60, c.W / 5.4);
      var pcol = ph <= 1 ? "#f59e0b" : "#0e7490";
      /* membranes : disques en grillage */
      [2.1, 1.5, 0.9, 0.3].forEach(function(r){ ring(Y1, r, 28, pcol, 0.045, 0.7); ring(Y2, r, 28, "#2e6b55", 0.045, 0.7); });
      for (i = 0; i < 12; i++){ var a = i / 12 * 6.2832; v.seg([0.15 * Math.cos(a), Y1, 0.15 * Math.sin(a)], [2.1 * Math.cos(a), Y1, 2.1 * Math.sin(a)], 0.02, pcol, 0.35); v.seg([0.15 * Math.cos(a), Y2, 0.15 * Math.sin(a)], [2.1 * Math.cos(a), Y2, 2.1 * Math.sin(a)], 0.02, "#2e6b55", 0.35); }
      /* dôme de la terminaison */
      [20, 40, 60, 78].forEach(function(deg){ var f = deg * Math.PI / 180; ring(Y1 + 1.9 * Math.sin(f), 2.1 * Math.cos(f), 28, pcol, 0.03, 0.45); });
      for (i = 0; i < 8; i++){ var th = i / 8 * 6.2832; for (var j = 0; j < 8; j++){ var f1 = j / 8 * 1.5708, f2 = (j + 1) / 8 * 1.5708; v.seg([2.1 * Math.cos(f1) * Math.cos(th), Y1 + 1.9 * Math.sin(f1), 2.1 * Math.cos(f1) * Math.sin(th)], [2.1 * Math.cos(f2) * Math.cos(th), Y1 + 1.9 * Math.sin(f2), 2.1 * Math.cos(f2) * Math.sin(th)], 0.03, pcol, 0.4); } }
      /* canaux Ca2+ (ouverts aux étapes 2-3) */
      chans.forEach(function(ch){ var open = ph === 1 || (ph === 2 && pt < 0.5); for (var m = 0; m < 6; m++){ var aa = m / 6 * 6.28, g = open ? 0.17 : 0.06; v.ball(ch.x + 0.17 * Math.cos(aa), Y1, ch.z + 0.17 * Math.sin(aa), 0.1, "#0891b2"); v.ball(ch.x + g * Math.cos(aa), Y1 + 0.12, ch.z + g * Math.sin(aa), 0.07, "#164e63"); } });
      /* récepteurs */
      var open2 = ph === 4, col2 = typ.value === "e" ? "#16a34a" : "#7c3aed";
      recs.forEach(function(r){
        var g = (r.bound && ph >= 4 && ph < 5) ? 0.16 : 0.06;
        for (var m = 0; m < 6; m++){ var aa = m / 6 * 6.28; v.ball(r.x + 0.17 * Math.cos(aa), Y2, r.z + 0.17 * Math.sin(aa), 0.1, "#2e6b55"); v.ball(r.x + g * Math.cos(aa), Y2 - 0.1, r.z + g * Math.sin(aa), 0.07, col2); }
        v.ball(r.x, Y2 + 0.16, r.z, 0.06, "#6b7280", 0.6);
      });
      /* vésicules */
      free.forEach(function(f){ var yy = f.y + 0.06 * Math.sin(tt + f.ph); v.ball(f.x, yy, f.z, 0.24, "#7c3aed", 0.9); v.ball(f.x + 0.05, yy + 0.04, f.z, 0.06, "#fde68a"); });
      docked.forEach(function(d){
        if (d.alive) { v.ball(d.x, Y1 + 0.3, d.z, 0.26, "#7c3aed"); v.ball(d.x, Y1 + 0.3, d.z + 0.2, 0.06, "#fde68a"); }
        else if (ph === 2 && pt < 0.6){ var s = pt / 0.6; v.ball(d.x, Y1 + 0.1, d.z, 0.26 * (1 - s) + 0.04, "#a78bfa", 1 - s); }
      });
      /* ions Ca2+ */
      caIons.forEach(function(q){ if (q.t >= 0 && q.t <= 1.1){ v.ball(q.c.x + 0.04 * Math.sin(q.t * 10), Y1 - 0.5 + q.t * 1.3, q.c.z, 0.075, "#06b6d4"); } });
      /* neurotransmetteurs */
      nt.forEach(function(n){ if (n.a > 0.02) v.ball(n.x, n.y, n.z, 0.07, "#facc15", n.a); });
      postIons.forEach(function(q){ if (q.t >= 0 && q.t <= 1) v.ball(q.x, Y2 - 0.1 - q.t * 0.9, q.z, 0.08, typ.value === "e" ? "#2563eb" : "#7c3aed", 1 - q.t * 0.6); });
      v.label("Terminaison présynaptique", 0, Y1 + 2.15, 0, pal.ink, 11);
      v.label("fente ≈ 20 nm", 2.6, 0, 0, pal.grey, 10);
      v.label("Neurone postsynaptique", 0, Y2 - 0.95, 0, pal.ink, 11);
      v.flush();
      /* tracé du potentiel postsynaptique */
      var bx = 36, bw = c.W - 52, by = c.H - 58, bh = 48, T = 8.4, ctx = c.ctx;
      ctx.fillStyle = "#f8fafc"; ctx.fillRect(bx, by - 6, bw, bh + 10); ctx.strokeStyle = "#cbd5e1"; ctx.strokeRect(bx, by - 6, bw, bh + 10);
      var vy = function(m){ return by + bh - (m + 78) / 30 * bh; };
      ctx.strokeStyle = "#dc2626"; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(bx, vy(-55)); ctx.lineTo(bx + bw, vy(-55)); ctx.stroke(); ctx.setLineDash([]);
      S.draw.text(c, "seuil", bx + bw - 14, vy(-55) - 6, {size:9, color:"#dc2626"});
      S.draw.text(c, "−70", bx - 14, vy(-70), {size:9, color:pal.grey}); S.draw.text(c, "mV", bx - 14, by - 4, {size:9, color:pal.grey});
      ctx.strokeStyle = typ.value === "e" ? pal.acc : pal.violet; ctx.lineWidth = 2; ctx.beginPath();
      for (var s = 0; s <= ct + 0.001 && s <= T; s += 0.08){ var yv = vy(-70 + vm(s - tStart)), xv = bx + s / T * bw; if (s === 0) ctx.moveTo(xv, yv); else ctx.lineTo(xv, yv); }
      ctx.stroke(); ctx.lineWidth = 1;
      var pk = 0; for (s = 0; s < 8; s += 0.05) if (Math.abs(vm(s)) > Math.abs(pk)) pk = vm(s);
      ro.set(0, (ph + 1) + " / 6"); ro.set(1, S.fmt(100 * Math.pow(ca.value, 4) / (Math.pow(ca.value, 4) + Math.pow(1.5, 4)), 0) + " %"); ro.set(2, ph >= 2 ? nrel + " / 4" : "—");
      ro.set(3, ph >= 4 && amp !== 0 ? S.fmt(-70 + pk, 1) + " mV" : ph >= 4 ? "−70 mV (rien libéré)" : "—");
      var msg = "<b>" + NAMES[ph] + "</b>";
      if (ph === 2 && nrel === 0) msg += "<br>Aucune vésicule n'a fusionné cette fois (Ca²⁺ trop faible) : la libération est probabiliste."; 
      if (ph === 4 && amp !== 0) msg += "<br>" + (typ.value === "e" ? "Entrée de Na⁺ : PPSE (dépolarisation), sous le seuil à lui seul." : "Entrée de Cl⁻ : PPSI (hyperpolarisation), on s'éloigne du seuil.");
      if (ph === 5) msg += inh.value ? "<br>Dégradation bloquée : le neurotransmetteur persiste, le PPS dure plus longtemps." : "<br>Enzyme (ex. acétylcholinestérase) ou recapture : le signal est bref.";
      info.set(msg, "ok");
    }
    var tt = 0;
    k.button("Étape suivante", function(){ auto.set(false); nextStep(); }, true);
    k.button("Nouveau potentiel d'action", function(){ enter(0); });
    k.draw(R);
    enter(0);
    var lp = k.loop(function(dt){
      tt += dt; v.spin(dt * 0.6);
      pt += dt / DUR[ph]; ct += dt;
      if (ph === 0) depol = pt;
      if (auto.value && pt >= 1) { if (ph === 5 && ct > 8.3) enter(0); else if (ph < 5) nextStep(); else pt = 1; }
      if (!auto.value && pt > 1) pt = 1;
      caIons.forEach(function(q){ q.t += dt * 0.9; });
      nt.forEach(function(n){
        if (ph >= 2 && ph <= 4 && n.bound < 0){
          n.vy += (Math.random() - 0.5) * 0.4; n.y += n.vy * dt * 0.9; n.x += (Math.random() - 0.5) * 0.05; n.z += (Math.random() - 0.5) * 0.05;
          if (n.y > Y1 - 0.02){ n.y = Y1 - 0.02; n.vy = -Math.abs(n.vy); }
          if (n.y < Y2 + 0.2){
            var near = null; recs.forEach(function(r){ if (!r.bound && Math.hypot(r.x - n.x, r.z - n.z) < 0.7) near = r; });
            if (near && ph >= 3){ near.bound = true; n.bound = 1; n.x = near.x; n.y = Y2 + 0.22; n.z = near.z; if (ph === 4 && !postIons.length) for (var q = 0; q < 6; q++) postIons.push({x:near.x, z:near.z, t:-q * 0.25}); }
            else { n.y = Y2 + 0.22; n.vy = Math.abs(n.vy) + 0.1; }
          }
          var rr = Math.hypot(n.x, n.z); if (rr > 2) { n.x *= 2 / rr; n.z *= 2 / rr; }
        }
        if (ph === 5){ n.a -= dt * (inh.value ? 0.08 : 0.7); if (n.bound === 1 && ph === 5) { } }
      });
      if (ph === 4 && postIons.length < 14 && Math.random() < dt * 4) { var rb = recs.filter(function(r){ return r.bound; }); if (rb.length){ var r0 = rb[Math.floor(Math.random() * rb.length)]; postIons.push({x:r0.x, z:r0.z, t:0}); } }
      postIons.forEach(function(q){ q.t += dt * 0.8; });
      if (ph === 5 || ph === 0){ postIons = postIons.filter(function(q){ return q.t < 1; }); }
      R();
    }); lp.play();
  }
});

})();
/* BIO3D-END:s_c04_synapse.js */
