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
/* flèche (vecteur, sens) ; M.vec ajoute le nom sous une flèche : nom "F", o.i indice, o.dx, o.dy décalage du nom */
M.fl = function(ctx, x0, y0, x1, y1, c, w, h){ var L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); if (L < 1) return; w = w || 2; h = Math.min(h || 6 + w * 2.6, L); X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = ctx.fillStyle = M.col(ctx, c); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * h * 0.75, y1 - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, x1, y1, a, h, h * 0.40); ctx.restore(); }); };
M.nomvec = function(ctx, n, i, x, y, s, c, a){ var w = M.w(ctx, "*" + n + "*", s), wi = i ? M.w(ctx, "_{" + i + "}", s) : 0, x0 = a === "center" ? x - (w + wi) / 2 : a === "right" ? x - w - wi : x; M.T(ctx, "*" + n + "*" + (i ? "_{" + i + "}" : ""), x0, y, {s:s, c:c}); M.fl(ctx, x0 + 1, y - s * 0.56, x0 + w + 1, y - s * 0.56, c, Math.max(1, s * 0.07), s * 0.32); return w + wi; };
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
/* Biologie BA1 · chapitre 4 : communication cellulaire, excitabilité et homéostasie */

/* <v8 ub-c04-potentiel-action> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la courbe du potentiel d'action se trace, les deux canaux s'ouvrent dessous, et la hauteur du pic ne dépend pas du stimulus */
var M = D.M, H = 620;
SFA.sim({
  id:"ub-c04-potentiel-action", ch:"c04", tag:"Excitabilité · classique",
  titre:"Potentiel d'action : seuil, tout ou rien et période réfractaire",
  resume:"Modèle de Hodgkin-Huxley : un stimulus sous le seuil ne donne presque rien ; au-dessus, un pic de même taille, même si tu doubles le stimulus.",
  but:"Glisse le point sur la courbe pour suivre un instant : les canaux Na⁺ et K⁺ s'ouvrent ou se ferment sous tes yeux. Fais varier l'intensité du stimulus, active un second stimulus à intervalle réglable et bloque les canaux Na⁺ (TTX) ou K⁺ (TEA).",
  aRetenir:"Seuil : en dessous, la dépolarisation s'éteint ; au-dessus, un potentiel d'action d'amplitude fixe (≈ 100 mV) se déclenche : loi du tout ou rien. L'intensité est codée par la fréquence, pas par l'amplitude. Phase ascendante : ouverture des canaux Na⁺ voltage-dépendants ; repolarisation : inactivation de Na⁺ et ouverture de K⁺ ; période réfractaire : canaux Na⁺ encore inactivés et canaux K⁺ encore ouverts. TTX bloque Na⁺ (pas de pic) ; TEA bloque K⁺ (repolarisation retardée).",
  piege:"Un stimulus plus fort ne donne pas un potentiel d'action plus grand, mais éventuellement plus fréquent. Pendant la période réfractaire absolue, aucun stimulus (même très fort) ne déclenche un second potentiel d'action.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 30, T0 = 0, G = {}, drag = false, auto = true, tc = 0, cache = {}, fNa = 0, fK = 0, ghosts = [], lim = 99;
    var I1 = k.slider("Intensité du stimulus", 0, 40, 0.5, 10, "µA/cm²", stop), du = k.slider("Durée du stimulus", 0.2, 5, 0.1, 1, "ms", stop), tw = k.toggle("Second stimulus identique", false, stop), dl = k.slider("Délai du second stimulus", 3, 24, 0.5, 6, "ms", stop);
    var dr = k.seg("Toxine", [["none", "Aucune"], ["ttx", "TTX (bloque Na⁺)"], ["tea", "TEA (bloque K⁺)"]], "none", stop);
    k.button("▶ Rejouer la courbe", function(){ stop(); }, true);
    var demo = D.demo(k, function(){ du.set(1); dl.set(6); dr.set("none"); drive(0); }), ro = k.readouts(["Potentiel maximal", "Nombre de potentiels d'action", "Verdict"]), nt = D.note(k), SX = "";
    function stop(){ demo.stop(); auto = true; tc = 0; }
    /* Hodgkin-Huxley (1952), pas de 0,002 5 ms ; TEA : 90 % de l'ouverture des canaux K⁺ supprimée, la conductance de repos reste */
    function calc(i1, d1, two, dly, tox){ var key = [i1, d1, two, dly, tox].join(); if (cache[key]) return cache[key]; var gNa = tox === "ttx" ? 0 : 120, fk = tox === "tea" ? 0.1 : 1, dt = 0.0025, v = -65, out = {v:[], m3:[], h:[], n4:[], sp:0, mx:-100, tm:0, ts:[]}, up = false, i;
      function an(V){ var x = V + 55; return Math.abs(x) < 1e-6 ? 0.1 : 0.01 * x / (1 - Math.exp(-x / 10)); } function bn(V){ return 0.125 * Math.exp(-(V + 65) / 80); } function am(V){ var x = V + 40; return Math.abs(x) < 1e-6 ? 1 : 0.1 * x / (1 - Math.exp(-x / 10)); } function bm(V){ return 4 * Math.exp(-(V + 65) / 18); } function ah(V){ return 0.07 * Math.exp(-(V + 65) / 20); } function bh(V){ return 1 / (1 + Math.exp(-(V + 35) / 10)); }
      var n = an(v) / (an(v) + bn(v)), m = am(v) / (am(v) + bm(v)), h = ah(v) / (ah(v) + bh(v)), n0 = Math.pow(n, 4);
      for (i = 0; i <= 12000; i++){ var t = i * dt, I = 0, g4 = n0 + fk * (Math.pow(n, 4) - n0); if (i % 20 === 0){ out.v.push(v); out.m3.push(m * m * m); out.h.push(h); out.n4.push(g4); } if (v > out.mx){ out.mx = v; out.tm = t; } if (v > 0 && !up){ out.sp++; out.ts.push(t); up = true; } if (v < -20) up = false;
        if (t >= 2 - 1e-9 && t < 2 + d1 - 1e-9) I += i1; if (two && t >= 2 + dly - 1e-9 && t < 2 + dly + d1 - 1e-9) I += i1; var dV = I - gNa * m * m * m * h * (v - 50) - 36 * g4 * (v + 77) - 0.3 * (v + 54.387);
        m += dt * (am(v) * (1 - m) - bm(v) * m); h += dt * (ah(v) * (1 - h) - bh(v) * h); n += dt * (an(v) * (1 - n) - bn(v) * n); v += dt * dV; }
      var q = out.ts[0] ? Math.min(600, Math.round(out.ts[0] * 20) + 120) : 600, j, b = -100; if (out.sp){ for (j = 0; j <= q; j++) if (out.v[j] > b){ b = out.v[j]; out.tp = j / 20; } out.p1 = b; } else { out.tp = out.tm; out.p1 = out.mx; } return (cache[key] = out); }
    var R6 = calc(6, 1, false, 6, "none"), R10 = calc(10, 1, false, 6, "none"), R20 = calc(20, 1, false, 6, "none"), am = function(r){ return Math.round(r.p1) + 65; };
    function regle(i, two){ var s = i + "/" + two; if (SX !== s){ SX = s; I1.set(i); tw.set(two); } }
    /* démo : le stimulus et l'instant viennent du temps */
    function drive(t){ ghosts = []; lim = 99; if (t < 6){ regle(6, false); tc = D.u(t, 0.3, 5.4) * 15; } else if (t < 15){ regle(10, false); tc = t < 6.5 ? 2 * D.u(t, 6, 6.5) : t < 7.7 ? D.lerp(2, 4.0, D.u(t, 6.5, 7.7)) : t < 10.2 ? D.lerp(4.0, 4.55, D.u(t, 7.7, 10.2)) : t < 13 ? D.lerp(4.55, 7.3, D.u(t, 10.2, 13)) : D.lerp(7.3, 15, D.u(t, 13, 14.8)); }
      else if (t < 20.2){ regle(20, false); ghosts = [R10]; tc = t < 15.8 ? 2 * D.u(t, 15, 15.6) : t < 17.2 ? D.lerp(2, 3.55, D.u(t, 15.8, 17.2)) : D.lerp(3.55, 15, D.u(t, 17.2, 19.8)); }
      else if (t < 25.2){ regle(10, true); tc = t < 21.2 ? D.lerp(6.6, 8, D.u(t, 20.4, 21.2)) : D.lerp(8, 11, D.u(t, 21.2, 25.1)); } else { regle(10, false); ghosts = [R6, R20]; tc = ((t - 25.2) * 4) % 16; if (tc > 15) tc = 15; lim = 0; } if (t >= 25.2) lim = -1; }
    var TI = [[0, "Stimulus plus fort : pic plus haut ?"], [3.2, [["Trop faible : ", 0], ["presque rien", "RO"]], ["+" + am(R6) + " mV, puis retour au repos"]], [6, [["Un peu plus fort : ", 0], ["Na⁺ entre", "BL"]], ["seuil franchi : les canaux Na⁺ s'ouvrent, *V* monte", "les canaux Na⁺ s'ouvrent, *V* monte"]], [10.3, [["K⁺ sort", "OR"], [" : il redescend", 0]], ["pic de " + am(R10) + " mV ; les canaux Na⁺ s'inactivent", "les canaux Na⁺ s'inactivent"]],
      [15, "Stimulus deux fois plus fort"], [17.3, [["Deux fois plus fort : ", 0], ["même pic", "RO"]], [am(R20) + " mV au lieu de " + am(R10) + " mV : presque aucune différence", am(R20) + " mV au lieu de " + am(R10) + " mV"]], [20.2, "Un second stimulus, 6 ms après"], [22.6, [["Trop tôt : ", 0], ["aucun second pic", "RO"]], ["canaux Na⁺ encore inactivés : période réfractaire", "c'est la période réfractaire"]],
      [25.2, [["Non : ", 0], ["c'est tout ou rien", "RO"]], ["sous le seuil, presque rien ; au-dessus, toujours ≈ 105 mV", "sous le seuil, presque rien"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 20 && p.y < A.B + 20; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; } if (type === "down" && h){ drag = true; if (demo.on) demo.stop(); auto = false; } if (drag && (type === "down" || type === "drag")){ tc = D.clamp(A.ix(p.x), 0, G.x1); render(0); } if (type === "up") drag = false; });
    /* ---- membrane au trait ---- */
    var rnd = S.bio.rng(12), ION = []; for (var z = 0; z < 44; z++) ION.push([rnd(), rnd(), rnd() * 6.28]);
    function lipides(ctx, x0, x1, y, trous){ for (var x = x0 + 5; x < x1; x += 10.6){ if (trous.some(function(q){ return Math.abs(x - q) < 29; })) continue; [-1, 1].forEach(function(s){ M.line(ctx, [[x - 2, y + s * 14], [x - 2.6, y + s * 3]], "CL", 1.3); M.line(ctx, [[x + 2, y + s * 14], [x + 2.6, y + s * 3]], "CL", 1.3); M.cercle(ctx, x, y + s * 18, 4.3, "GR", 1.2, true); }); } }
    function canal(ctx, x, y, o, col){ var g = 2.5 + 8 * o; D.raw(ctx, function(){ [-1, 1].forEach(function(s){ ctx.beginPath(); ctx.moveTo(x + s * g, y - 20); ctx.bezierCurveTo(x + s * (g + 2), y - 30, x + s * (g + 17), y - 31, x + s * (g + 17), y - 16); ctx.bezierCurveTo(x + s * (g + 15), y - 4, x + s * (g + 15), y + 4, x + s * (g + 17), y + 16); ctx.bezierCurveTo(x + s * (g + 17), y + 31, x + s * (g + 2), y + 30, x + s * g, y + 20); ctx.closePath(); ctx.fillStyle = M.col(ctx, M.pale(ctx, col, 0.80)); ctx.fill(); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = 1.8; ctx.stroke(); }); }); if (o < 0.12) M.line(ctx, [[x - 2, y + 15], [x + 2, y + 15]], col, 3); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), two = tw.value, r = calc(+I1.value, +du.value, two, +dl.value, dr.value), i; M.page(ctx, W, H);
      var pic = Math.round(r.p1), dv = pic + 65, last = r.ts[r.ts.length - 1] || 0, need = Math.max(two ? 2 + dl.value + 6.9 : 13, last ? last + 7 : 0, dr.value === "tea" ? 20 : 0), x1 = G.x1 = on ? 15 : need <= 15 ? 15 : need <= 20 ? 20 : 30; if (tc > x1) tc = x1; var ix = Math.min(600, Math.round(tc * 20)), vu = !on || (tc >= r.tp && t >= 3.2) || lim < 0, bloc = lim < 0 || !on;
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, dr.value === "ttx" ? [["Na⁺ bloqué : ", 0], ["aucun pic", "RO"]] : !r.sp ? [["Sous le seuil : ", 0], ["presque rien", "RO"]] : dr.value === "tea" ? [["K⁺ bloqué : ", 0], ["retour plus lent", "RO"]] : two ? (r.sp === 1 ? [["Trop tôt : ", 0], ["un seul pic", "RO"]] : [["Assez tard : ", 0], [r.sp + " pics", "RO"]]) : [["Seuil franchi : ", 0], ["pic de " + dv + " mV", "RO"]], ["à *t* = " + D.fx(tc, 1) + " ms, *V* = " + D.fx(r.v[ix], 0) + " mV"]);
      /* la hauteur du pic, en équation */
      M.eq(ctx, [["Δ*V*", "RO"], " = *V*_{pic} − *V*_{repos}"], W / 2, 112, {s:mob ? 30 : 34, mx:W - 40}); if (vu) M.eq(ctx, [[dv + " mV", "RO"], " = " + D.fx(pic, 0) + " − (−65)"], W / 2, 150, {s:mob ? 19 : 21}); else M.T(ctx, "*V* = " + D.fx(r.v[ix], 0) + " mV", W / 2, 150, {s:mob ? 19 : 21, a:"center"});
      /* courbe */
      var A = G.A = M.axes(ctx, {L:52, R:W - 30, T:184, B:392, x0:0, x1:x1, y0:0, y1:150, xt:(x1 === 15 ? [0, 5, 10, 15] : x1 === 20 ? [0, 5, 10, 15, 20] : [0, 10, 20, 30]).map(function(q){ return [q, "" + q]; }), yt:[[34, "−65"], [99, "0"], [139, "40"]], nx:"*t* (ms)", ny:"*V* (mV)"}), Y = function(v){ return A.Y(v + 99); };
      M.line(ctx, [[A.L, Y(-65)], [A.R, Y(-65)]], "CL", 1.3); M.line(ctx, [[A.L, Y(-55)], [A.R, Y(-55)]], "GR", 1.2, [5, 4]); M.T(ctx, "seuil ≈ −55", A.R, Y(-55) - 11, {s:14.5, c:"GR", a:"right"});
      var hs = 4 + 10 * Math.sqrt(I1.value / 40), pu = function(t0){ var X0 = A.X(t0), X1 = Math.max(X0 + 3, A.X(t0 + du.value)); M.zone(ctx, function(x){ x.rect(X0, A.B - hs, X1 - X0, hs); }, "VE", 0.9); return X1; }, e1 = pu(2), e2 = two ? pu(2 + dl.value) : 0, tx = D.nz(I1.value, 1) + " µA/cm²", wt = M.w(ctx, tx, 14.5); if (!two || A.X(2 + dl.value) - e1 > wt + 12) M.T(ctx, tx, e1 + 6, A.B - 10, {s:14.5, c:"VE"}); else M.T(ctx, tx, e2 + 6, A.B - 10, {s:14.5, c:"VE"});
      function trace(q, n, w, mono){ var P = [], co = null, i; for (i = 0; i <= n && i / 20 <= x1 + 1e-6; i++){ var v = q.v[i], a = 120 * q.m3[i] * q.h[i] * (dr.value === "ttx" ? 0 : 1) * (50 - v), b = 36 * q.n4[i] * (v + 77), cc = mono || (v > -52 && a > b ? "BL" : q.n4[i] > 0.09 || (v > -52 && b >= a) ? "OR" : "EN"); if (cc !== co){ if (P.length > 1) M.line(ctx, P.concat([[A.X(i / 20), Y(v)]]), co, w); P = []; co = cc; } P.push([A.X(i / 20), Y(v)]); } if (P.length > 1) M.line(ctx, P, co, w); }
      ghosts.forEach(function(g){ trace(g, 600, 1.7, M.pale(ctx, "GR", 0.45)); }); trace(r, bloc ? 600 : ix, 3);
      /* cote de ΔV, à droite du premier pic */
      var ac = bloc ? 1 : D.u(tc, r.tp, r.tp + 0.5); if (ac > 0 && r.sp){ var xc = A.X(r.tp + x1 * 0.27); ctx.save(); ctx.globalAlpha = ac; M.line(ctx, [[A.X(r.tp) + 7, Y(r.p1)], [xc + 6, Y(r.p1)]], M.pale(ctx, "RO", 0.45), 1.2, [4, 4]); M.cote(ctx, xc, Y(r.p1), xc, Y(-65), "Δ*V*", "RO", 18); ctx.restore(); }
      var X = A.X(tc), yy = Y(r.v[ix]); M.line(ctx, [[X, A.B], [X, yy]], "CL", 1.2, [3, 4]); if (on) M.pt(ctx, X, yy, "EN", 6); else M.poi(ctx, X, yy, "EN", 8, T0);
      /* membrane et canaux */
      var y = 502, xN = W * (mob ? 0.40 : 0.36), xK = W * (mob ? 0.79 : 0.74), m3 = r.m3[ix], hh = r.h[ix], n4 = r.n4[ix], ttx = dr.value === "ttx", tea = dr.value === "tea", oN = ttx ? 0 : D.clamp(m3 * 1.7, 0, 1), oK = D.clamp((n4 - 0.03) / 0.22, 0, 1), pl = D.clamp((0.45 - hh) / 0.16, 0, 1) * (1 - D.clamp((m3 * hh - 0.08) / 0.10, 0, 1)), eN = ttx ? "bloqué" : pl > 0.15 ? "inactivé" : oN > 0.15 ? "ouvert" : "fermé", eK = tea ? "bloqué" : oK > 0.25 ? "ouvert" : "fermé";
      var sc = mob ? 14.5 : 16; M.T(ctx, "canal Na⁺ : " + eN, xN, 437, {s:sc, c:"BL", a:"center"}); M.T(ctx, "canal K⁺ : " + eK, xK, 437, {s:sc, c:"OR", a:"center"}); lipides(ctx, 18, W - 18, y, [xN, xK]); canal(ctx, xN, y, oN, "BL"); canal(ctx, xK, y, oK, "OR");
      /* bouchon d'inactivation du canal Na⁺ */
      var bx = D.lerp(xN + 34, xN, D.ease(pl)), by = D.lerp(y + 42, y + 33, D.ease(pl)), ax = xN + 12 + 8 * oN; D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "BL"); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(ax, y + 27); ctx.quadraticCurveTo(ax + 10, y + 50, bx, by); ctx.stroke(); ctx.restore(); }); M.pt(ctx, bx, by, "BL", 7.5);
      if (ttx || tea){ var xb = ttx ? xN : xK, yb = ttx ? y - 27 : y + 27; M.cercle(ctx, xb, yb, 8.5, "RO", 2.2, true); M.line(ctx, [[xb - 4, yb - 4], [xb + 4, yb + 4]], "RO", 2.2); M.line(ctx, [[xb - 4, yb + 4], [xb + 4, yb - 4]], "RO", 2.2); }
      M.T(ctx, "dehors", 18, 464, {s:15, st:"i", c:"GR"}); M.T(ctx, "dedans", 18, 548, {s:15, st:"i", c:"GR"});
      for (i = 0; i < 34; i++){ var q = ION[i], hi = i % 2 === 0, na = i < 28 ? hi : !hi, xx = 80 + (W - 100) * ((i * 0.5 + 0.25 + q[0] * 0.5) / 17), yo = (hi ? 454 : 540) + q[1] * 13; if (Math.abs(xx - (hi ? xN : xN + 14)) < (hi ? 17 : 42) || Math.abs(xx - xK) < 17) continue; M.pt(ctx, xx + 2.5 * Math.sin(T0 * 1.7 + q[2]), yo + 2 * Math.cos(T0 * 1.4 + q[2]), na ? "BL" : "OR", 4); }
      /* ions qui traversent : nombre et vitesse suivent la conductance */
      var gN = ttx ? 0 : D.clamp(m3 * hh / 0.24, 0, 1) * (1 - pl), gK = D.clamp((n4 - 0.03) / 0.3, 0, 1); if (tea) gK *= 0.3; fNa += (dt || 0) * (0.5 + 0.9 * gN); fK += (dt || 0) * (0.5 + 0.9 * gK); function flux(x0, f, a, s, col){ if (a < 0.05) return; for (var j = 0; j < 5; j++){ var u = (f + j / 5) % 1; ctx.save(); ctx.globalAlpha = Math.min(1, a * 3) * Math.min(1, u * 6, (1 - u) * 6); M.pt(ctx, x0 + Math.sin(u * 9 + j * 2) * 2, y + s * (u - 0.5) * 92, col, 4.5); ctx.restore(); } } flux(xN, fNa, gN, 1, "BL"); flux(xK, fK, gK, -1, "OR");
      M.leg(ctx, W, 592, [["*V* : potentiel de membrane", "EN"], ["Δ*V* : hauteur du pic", "RO"], ["stimulus", "VE"]], mob ? 14.5 : 16); V.end();
      var vd = ttx ? "aucun pic (Na⁺ bloqué)" : r.sp === 0 ? "sous le seuil : pas de potentiel d'action" : r.sp === 1 ? "un potentiel d'action" : r.sp + " potentiels d'action"; if (two && r.sp === 1) vd += " : le 2ᵉ stimulus tombe en période réfractaire"; if (two && on && t < 22.6) vd = "?";
      ro.set(0, vu ? D.fx(r.mx, 1) + " mV" : "?"); ro.set(1, vu ? String(r.sp) : "?"); ro.set(2, vu ? vd : "?");
      nt("Modèle d'axone géant de calmar à 6,3 °C (Hodgkin-Huxley, 1952), repos à −65 mV. À 37 °C chez les mammifères, tout est beaucoup plus rapide (pic en moins de 1 ms). Pour un stimulus de 1 ms, le seuil est vers 7 µA/cm²." + (tea ? " TEA : 90 % de l'ouverture des canaux K⁺ est supprimée." : "")); }
    k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { ghosts = []; lim = 99; if (auto && !drag){ tc += dt * (tc > 2.5 && tc < 8 ? 1.6 : 4); if (tc > (G.x1 || 15)) tc = 0; } } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c04-potentiel-action> */

/* <v8 ub-c04-propagation-myeline> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : deux fibres sur le même banc, l'une nue, l'autre gainée de myéline ; le signal court dans les deux */
var Q = D.Q, H = 620;
SFA.sim({
  id:"ub-c04-propagation-myeline", ch:"c04", tag:"Conduction nerveuse",
  titre:"Vitesse de conduction : diamètre, myéline et sclérose en plaques",
  resume:"Deux fibres de même diamètre, un seul départ : dans la fibre nue le signal avance de proche en proche, sous la myéline il saute de nœud en nœud.",
  but:"Règle le diamètre (curseur ou point du graphique), la distance et le taux de démyélinisation, et regarde la course : le potentiel d'action (rouge) avance en continu dans la fibre nue et saute de nœud de Ranvier en nœud dans la fibre myélinisée. Glisse la maquette pour la tourner.",
  aRetenir:"Fibre amyélinique : v ≈ 1,1·√d (m/s, d en µm). Fibre myélinisée : v ≈ 6·d (m/s) : conduction saltatoire de nœud en nœud de Ranvier (≈ 100·d entre deux nœuds). Pour d = 10 µm, ≈ 60 m/s contre 3,5 m/s. La démyélinisation ralentit puis peut bloquer la conduction (sclérose en plaques).",
  piege:"La myéline ne conduit pas le signal : elle isole la fibre. Elle augmente la résistance de la membrane (moins de fuites) et diminue sa capacité ; le courant file donc jusqu'au nœud suivant, où sont concentrés les canaux Na⁺. Gros diamètre = plus rapide, mais la myéline est bien plus rentable en place.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.8, T0 = 0, G = {}, m1 = {}, m2 = {}, drag = false, orb = Q.orbite(c), TM = 0, dv = 0, BL = "#1a5fa8", OR = "#b25c00";
    var d = k.slider("Diamètre de la fibre d", 0.2, 20, 0.2, 10, "µm", stop), L = k.slider("Distance à parcourir", 0.05, 1.5, 0.05, 1, "m", stop), dm = k.slider("Démyélinisation", 0, 100, 5, 0, "%", stop);
    k.button("▶ Relancer la course", function(){ stop(); }, true);
    var demo = D.demo(k, function(){ d.set(10); L.set(1); orb.remet(); drive(0); }), ro = k.readouts(["v amyélinique", "v myélinisée", "Latence amyélinique", "Latence myélinisée"]), nt = D.note(k);
    function stop(){ demo.stop(); TM = 0; dv = +dm.value; }
    function va(t, P){ var i, r = P[0][1]; for (i = 1; i < P.length; i++) if (t > P[i - 1][0]) r = D.lerp(P[i - 1][1], P[i][1], P[i][2] ? D.u(t, P[i - 1][0], P[i][0]) : D.ease(D.u(t, P[i - 1][0], P[i][0]))); return r; }
    function vit(x){ var u = 1.1 * Math.sqrt(d.value), m = 6 * d.value; return {u:u, m:m, x:u + (1 - x / 100) * (m - u)}; }
    function lat(s){ return s < 0.9995 ? D.nz(s * 1000, s < 0.0995 ? 1 : 0) + " ms" : D.nz(s, 2) + " s"; }
    /* démo : horloge de la course (ms) et état de la gaine, déduits du temps */
    function drive(t){ dv = va(t, [[16.6, 0], [17.8, 80], [24, 80], [24.7, 0]]); dm.set(Math.round(dv / 5) * 5);
      TM = t < 2.6 ? Math.max(0, t - 0.5) * 10 : t < 11.8 ? 21 + (290 - 21) * Math.pow(D.u(t, 2.6, 8), 1.35) : t < 16.6 ? Math.max(0, t - 12) * 4 : t < 24 ? Math.max(0, t - 17.8) * 21.5 : Math.max(0, t - 24.9) * 10; }
    var TI = [[0, "Quel message arrive le premier ?"], [3, [["Avec myéline : ", 0], ["1 m en 17 ms", BL]], ["60 m/s : le signal file sous la gaine"]], [8.1, [["Fibre nue : ", 0], ["1 m en 287 ms", OR]], ["3,5 m/s : le signal avance de proche en proche", "3,5 m/s, de proche en proche"]],
      [11.8, "Il saute de nœud en nœud", ["la gaine isole ; il est régénéré à chaque nœud", "régénéré à chaque nœud"]], [16.6, "La myéline s'abîme"], [21.1, [["4 fois plus lent : ", 0], ["68 ms", "#c8372d"]], ["c'est ce qui arrive dans la sclérose en plaques", "comme dans la sclérose en plaques"]],
      [24, [["Avec myéline : ", 0], ["17 fois plus vite", BL]], ["60 m/s contre 3,5 m/s, pour le même diamètre", "60 m/s contre 3,5 m/s"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = !demo.on && G.A, h = A && p.x > A.L - 16 && p.x < A.R + 16 && p.y > A.T - 14 && p.y < A.B + 24; if (orb.geste(type, p, h || p.y > 446)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < 446 ? "grab" : "default"; return; }
      if (type === "down" && h) drag = true; if (drag && (type === "down" || type === "drag")){ d.set(D.clamp(Math.round(A.ix(p.x) * 5) / 5, 0.2, 20)); stop(); } if (type === "up") drag = false; });
    /* géométrie : a le long des fibres */
    var A0 = -1.42, A1 = 1.42, BN = -0.27, BM = 0.30, Z = 0.33, NN = 5, SEG = (A1 - A0) / NN, rnd = S.bio.rng(5), W8 = [0.75, 1.15, 0.85, 1.2, 1];
    /* tronc de cône couché le long de a, de rayon r0 en a0 à r1 en a1 ; bout = anneaux dessinés au bout avant */
    function tronc(x, Y, a0, r0, a1, r1, b, z, col, o){ o = o || {}; var O = Y.I(0, 0, 0), ea = Y.I(1, 0, 0), eb = Y.I(0, 1, 0), ec = Y.I(0, 0, 1), dx = ea[0] - O[0], dy = ea[1] - O[1], l = Math.hypot(dx, dy), nx = dy / l, ny = -dx / l, kb = (eb[0] - O[0]) * nx + (eb[1] - O[1]) * ny, kc = (ec[0] - O[0]) * nx + (ec[1] - O[1]) * ny, h = Math.hypot(kb, kc), cb = kb / h, cc = kc / h;
      var P = Y.I(a0, b, z), q = Y.I(a1, b, z), ux = (eb[0] - O[0]) * cb + (ec[0] - O[0]) * cc, uy = (eb[1] - O[1]) * cb + (ec[1] - O[1]) * cc, R = Math.max(r0, r1) * h;
      function ell(a, r, f){ Y.plan(x, [a, b, z], [0, 1, 0], [0, 0, 1], function(x){ x.beginPath(); x.arc(0, 0, r, 0, 6.2832); }); x.fillStyle = f; x.fill(); }
      var lu = D.clamp(-0.6 * nx - 0.8 * ny, -1, 1) ; x.save(); if (o.al != null) x.globalAlpha *= o.al; var g = D.lin(x, P[0] + nx * R, P[1] + ny * R, P[0] - nx * R, P[1] - ny * R, [[0, D.shade(col, -0.12 + 0.26 * lu)], [0.5 - 0.24 * lu, D.shade(col, 0.46)], [0.62 - 0.1 * Math.abs(lu), D.shade(col, 0.06)], [1, D.shade(col, -0.14 - 0.24 * lu)]].sort(function(p, q){ return p[0] - q[0]; })); ell(a0, r0, g);
      x.fillStyle = g; x.beginPath(); x.moveTo(P[0] + ux * r0, P[1] + uy * r0); x.lineTo(q[0] + ux * r1, q[1] + uy * r1); x.lineTo(q[0] - ux * r1, q[1] - uy * r1); x.lineTo(P[0] - ux * r0, P[1] - uy * r0); x.closePath(); x.fill(); if (!o.nu){ ell(a1, r1, o.bout || D.shade(col, 0.16)); } if (o.an) for (var i = 1; i <= o.an; i++) ell(a1, r1 - (r1 - o.ri) * i / (o.an + 0.6), i % 2 ? D.shade(col, -0.16) : D.shade(col, 0.30)); x.restore(); }
    function rax(){ return 0.062 + 0.0032 * d.value; }
    function sante(i){ return D.clamp(1 - dv / 100 * W8[i], 0, 1) * (dv >= 100 ? 0 : 1); }
    function manchon(x, Y, i, n){ var s = sante(i), r = rax(), R = r + (r * 0.48 + 0.040) * (0.25 + 0.75 * s), g = 0.050 + 0.17 * (1 - s), a0 = A0 + i * SEG + g, a1 = A0 + (i + 1) * SEG - g, m = r + (R - r) * 0.55, col = n ? "#a58f5c" : D.mix("#f4e3b4", "#d9b98a", 1 - s); if (s <= 0.01) return; for (var j = 0, K = 14, pr = function(u){ return m + (R - m) * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(2 * u - 1), 5))); }; j < K; j++) tronc(x, Y, D.lerp(a0, a1, j / K), pr(j / K), D.lerp(a0, a1, (j + 1) / K), pr((j + 1) / K), BM, Z, col, j < K - 1 ? {nu:1} : {an:3, ri:r}); }
    function boite(x, Y, a, n, arr){ Y.boite(x, a, -0.50, 0, 0.17, 1.04, 0.62, n ? "#3a5580" : "#8fa9c8"); }
    function sol(x, Y, n){ var i, r = L.value; Y.socle(x, -1.66, 1.66, -0.56, 0.80, {sol:n ? "#22344f" : "#eaf0f6", ep:0.13}); [[BN, rax() + 0.02], [BM, rax() * 1.62 + 0.03]].forEach(function(f){ x.save(); x.filter = "blur(4px)"; Y.poly(x, [[A0, f[0] - f[1] * 0.6, 0.004], [A1, f[0] - f[1] * 0.6, 0.004], [A1, f[0] + f[1] * 1.5, 0.004], [A0, f[0] + f[1] * 1.5, 0.004]], "#0d2440", n ? 0.5 : 0.17); x.restore(); });
      /* règle peinte au sol */
      Y.poly(x, [[A0, 0.62, 0.003], [A1, 0.62, 0.003], [A1, 0.66, 0.003], [A0, 0.66, 0.003]], n ? "#8fa5c4" : "#5f7088"); for (i = 0; i <= 10; i++){ var a = A0 + (A1 - A0) * i / 10, w = i % 5 ? 0.008 : 0.014, l = i % 5 ? 0.06 : 0.10; Y.poly(x, [[a - w, 0.66 - l, 0.003], [a + w, 0.66 - l, 0.003], [a + w, 0.66, 0.003], [a - w, 0.66, 0.003]], n ? "#8fa5c4" : "#5f7088"); }
      boite(x, Y, A0 - 0.17, n); [[BN], [BM]].forEach(function(f){ var p = Y.I(A0 - 0.085, f[0], 0.62); D.disc(x, p[0], p[1], Y.S * 0.045, n ? "#1b2c47" : "#33475f"); });
      /* berceaux qui portent les fibres */
      [[BN, 1], [BM, 1.5]].forEach(function(f){ [-0.9, 0, 0.9].forEach(function(a){ Y.boite(x, a - 0.03, f[0] - 0.09, 0, 0.06, 0.18, Math.max(0.05, Z - rax() * f[1]), n ? "#4d6a93" : "#b8c5d4"); }); }); }
    /* halo et Na⁺ qui entre, au point actif */
    function actif(x, Y, a, b, r, f){ var p = Y.I(a, b, Z), R = Y.S * (0.20 + r * 0.9); D.disc(x, p[0], p[1], R, D.rad(x, p[0], p[1], 0, R, [[0, "rgba(255,60,30," + 0.85 * f + ")"], [0.45, "rgba(255,80,40," + 0.42 * f + ")"], [1, "rgba(255,90,50,0)"]])); for (var i = 0; i < 4; i++){ var u = (T0 * 1.5 + i / 4) % 1; x.save(); x.globalAlpha *= f * Math.sin(Math.PI * u); Y.bille(x, a + (i - 1.5) * 0.035, b + 0.02, Z + r + 0.26 * (1 - u), 0.026, "#2f7be0"); x.restore(); } }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), n = D.dk(ctx), v = vit(dv), Tu = L.value / v.u, Tm = L.value / v.x, Tc = TM / 1000, pu = Math.min(1, Tc / Tu), pm = Math.min(1, Tc / Tm), r = rax(), i; Q.fond(ctx, c.W, c.H);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else { var rp = v.x / v.u; Q.head(ctx, W, rp < 1.05 ? [["Gaine perdue : ", 0], ["même vitesse", "#c8372d"]] : [[dv > 0 ? "Gaine abîmée : " : "Avec myéline : ", 0], [D.nz(rp, rp < 9.95 ? 1 : 0) + " fois plus vite", dv > 0 ? "#c8372d" : BL]], [D.nz(v.x, 1) + " m/s contre " + D.nz(v.u, 1) + " m/s, pour d = " + D.nz(d.value, 1) + " µm" + (dv > 0 ? ", myéline perdue à " + D.nz(dv, 0) + " %" : ""), D.nz(v.x, 1) + " m/s contre " + D.nz(v.u, 1) + " m/s"]); }
      var SS = Math.min((W - 10) / 4.08, 116), CY = mob ? 266 : 262, Y = Q.cadre(SS, W / 2 + SS * 0.12, CY, n, orb, [[-1.66, -0.56, -0.2], [1.66, -0.56, -0.2], [1.66, 0.80, -0.2], [-1.66, 0.80, -0.2], [-1.6, -0.5, 0.66], [1.6, -0.5, 0.66]], W, 84, 434), key = [d.value, L.value, dv.toFixed(1)].join(), gris = n ? "#c98a3c" : "#eda04a", bleu = n ? "#5c8fd0" : "#6fa3e0";
      Q.scene(ctx, function(){
        Q.calque(m1, ctx, W, H, "a" + key, function(x){ sol(x, Y, n); tronc(x, Y, A0, r, A1, r, BN, Z, gris); });
        /* fibre nue : la zone dépolarisée avance en continu */
        var x0 = A0 + (A1 - A0) * pu, N = 9; if (Tc > 0 && pu < 1){ for (i = 0; i < N; i++){ var a = x0 - 0.30 + 0.30 * i / N, b = a + 0.30 / N; if (b > A0) tronc(ctx, Y, Math.max(A0, a), r * 1.01, b, r * 1.01, BN, Z, "#f0442a", {nu:1, al:(i + 1) / N}); } actif(ctx, Y, x0, BN, r, 1); }
        Q.calque(m2, ctx, W, H, "b" + key, function(x){ tronc(x, Y, A0, r, A1, r, BM, Z, bleu); for (var i = 0; i < NN; i++){ manchon(x, Y, i, n); if (i < NN - 1) tronc(x, Y, A0 + (i + 1) * SEG - 0.022, r * 1.04, A0 + (i + 1) * SEG + 0.022, r * 1.04, BM, Z, n ? "#d98a80" : "#e88d7e", {nu:1}); if (sante(i) > 0.01 && i < NN - 1) tronc(x, Y, A0 + (i + 1) * SEG + 0.022, r, A0 + (i + 1) * SEG + 0.056, r, BM, Z, bleu, {nu:1}); } boite(x, Y, A1, n); });
        /* fibre gainée : régénéré à chaque nœud, le courant file sous la gaine */
        if (Tc > 0 && pm < 1){ var z = pm * NN, j = Math.floor(z), fr = z - j; actif(ctx, Y, A0 + j * SEG, BM, r * 1.3, j === 0 ? 1 : 1 - 0.75 * fr); var s0 = D.clamp(fr - 0.45, 0, 1), s1 = D.clamp(fr + 0.1, 0, 1), q0 = Y.I(A0 + (j + s0) * SEG, BM, Z), q1 = Y.I(A0 + (j + s1) * SEG, BM, Z); ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "rgba(240,60,30,.35)"; ctx.lineWidth = Y.S * 0.15; ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.stroke(); ctx.strokeStyle = "rgba(240,50,25,.9)"; ctx.lineWidth = Y.S * 0.055; ctx.stroke(); ctx.restore(); }
        /* témoins d'arrivée sur le boîtier */
        [[BN, pu], [BM, pm]].forEach(function(f){ var p = Y.I(A1 + 0.085, f[0], 0.62), ok = f[1] >= 1; if (ok) D.disc(ctx, p[0], p[1], Y.S * 0.16, D.rad(ctx, p[0], p[1], 0, Y.S * 0.16, [[0, "rgba(40,210,120,.75)"], [1, "rgba(40,210,120,0)"]])); D.disc(ctx, p[0], p[1], Y.S * 0.055, n ? "#1b2c47" : "#33475f"); D.disc(ctx, p[0], p[1], Y.S * 0.040, ok ? "#2fd080" : Tc > 0 ? "#f0a020" : "#7d8ea5"); });
        /* graduations de la règle */
        [[0, "0"], [0.5, D.nz(L.value / 2, 3)], [1, D.nz(L.value, 2) + " m"]].forEach(function(g){ var p = Y.I(A0 + (A1 - A0) * g[0], 0.73, 0); D.T(ctx, g[1], p[0], p[1], {s:mob ? 12.5 : 14, w:800, c:n ? "#b9cdea" : "#3c4f66"}); }); });
      /* étiquettes */
      var fs = mob ? 14 : 15, on2 = Y.I(-0.15, BN, Z + r), om = Y.I(-0.98, BM, Z - r * 1.5), vn = !on || t >= 8.1, vm = !on || (t >= 3 && t < 16.6) || t >= 21.1; Q.tag(ctx, on2[0] + (mob ? 74 : 92), on2[1] - (mob ? 46 : 56), [["fibre nue", OR, fs]].concat(vn ? [[D.nz(v.u, 1) + " m/s", OR, fs]] : []), on2[0], on2[1], W);
      Q.tag(ctx, om[0] - (mob ? 8 : 40) - 100 * Math.max(0, orb.a), om[1] + (mob ? 112 : 142), [[dv > 0.5 ? "myéline abîmée" : "avec myéline", dv > 0.5 ? "#c8372d" : BL, fs]].concat(vm ? [[D.nz(v.x, 1) + " m/s", dv > 0.5 ? "#c8372d" : BL, fs]] : []), om[0], om[1], W); if (!SFA.studio) orb.conseil(ctx, W - 92, 92, T0);
      var y0 = 448, x0c = 14, wc = W - 28; Q.carte(ctx, x0c, y0, wc, H - y0 - 12); G.A = null;
      if (on){ /* chronomètre : deux barres sur la même échelle */
        var X0 = 30, X1 = W - 34, XT = function(s){ return X0 + (X1 - X0) * Math.min(1, s / 0.3); }; D.T(ctx, "t = " + D.nz(TM, 0) + " ms", X1, y0 + 20, {s:15, w:800, c:D.INK, a:"right"});
        [0, 100, 200, 300].forEach(function(q){ var x = XT(q / 1000); D.line(ctx, [[x, y0 + 32], [x, y0 + 116]], "rgba(95,107,122,.28)", 1); D.T(ctx, "" + q, x, y0 + 126, {s:13, w:700, c:D.MUT}); }); D.T(ctx, "temps (ms)", X1, y0 + 143, {s:13, w:700, c:D.MUT, a:"right"});
        [[pm, Tm, dv > 0.5 ? "myéline abîmée" : "avec myéline", dv > 0.5 ? "#c8372d" : BL, 20, 32], [pu, Tu, "fibre nue", OR, 68, 80]].forEach(function(f, j){ var fin = f[0] >= 1, e = XT(Math.min(Tc, f[1])), dist = f[0] * L.value * 100, s = fin ? lat(f[1]) : Tc > 0 ? D.nz(dist, 0) + " cm" : "", w = D.tw(ctx, s, 15, 800), dehors = e + w + 16 < X1 + 4; D.T(ctx, f[2], X0, y0 + f[4], {s:14, w:800, c:f[3], a:"left"}); D.raw(ctx, function(){ ctx.fillStyle = D.nt(ctx, f[3]); D.rr(ctx, X0, y0 + f[5], Math.max(3, e - X0), 22, 4); ctx.fill(); });
          if (s) D.raw(ctx, function(){ D.T(ctx, s, dehors ? e + 9 : e - 9, y0 + f[5] + 11.5, {s:15, w:800, c:dehors ? D.nt(ctx, f[3]) : n ? "#10203a" : "#ffffff", a:dehors ? "left" : "right"}); }); });
        if (dv > 0.5 && pm > 0.3){ var xg = XT(1 / 60); D.line(ctx, [[xg, y0 + 29], [xg, y0 + 57]], BL, 2.4); } }
      else { var A = G.A = D.plot(ctx, {L:56, R:W - 34, T:y0 + 36, B:H - 50, x0:0, x1:20, y0:0, y1:125, xt:[0, 5, 10, 15, 20].map(function(q){ return [q, q === 0 && d.value < 1.4 ? null : "" + q]; }), yt:[0, 60, 120].map(function(q){ return [q, q === 0 && d.value < 1.4 ? null : "" + q]; })}); D.T(ctx, "vitesse (m/s)", 24, y0 + 17, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "diamètre d (µm)", A.R + 6, A.B + 27, {s:14, w:700, c:D.MUT, a:"right"});
        var P1 = [], P2 = [], x; for (x = 0; x <= 20.001; x += 0.2){ P1.push([A.X(x), A.Y(1.1 * Math.sqrt(x))]); P2.push([A.X(x), A.Y(1.1 * Math.sqrt(x) + (1 - dv / 100) * (6 * x - 1.1 * Math.sqrt(x)))]); } if (dv > 0) D.line(ctx, [[A.X(0), A.Y(0)], [A.X(20), A.Y(120)]], BL, 1.6, [5, 4]); D.line(ctx, P1, OR, 3); D.line(ctx, P2, dv > 0 ? "#c8372d" : BL, 3.2);
        var px = A.X(d.value), py = A.Y(v.x), xl = A.X(d.value > 10 ? 1 : 12); D.line(ctx, [[px, A.B], [px, py]], D.MUT, 1.3, [3, 4]); D.dot(ctx, px, A.Y(v.u), OR, 5); D.appel(ctx, px, py, 9, dv > 0 ? "#c8372d" : BL, T0); D.dot(ctx, px, py, dv > 0 ? "#c8372d" : BL, 7.5); if (d.value <= 10) D.T(ctx, "fibre nue", A.R, A.Y(5) - 13, {s:14, w:800, c:OR, a:"right"}); if (dv === 0) D.T(ctx, "avec myéline", A.X(20 * (d.value > 10 ? 0.42 : 0.72)) - 14, A.Y(120 * (d.value > 10 ? 0.42 : 0.72)) - 10, {s:14, w:800, c:BL, a:"right"}); }
      V.end();
      ro.set(0, vn ? D.nz(v.u, 2) + " m/s" : "?"); ro.set(1, vm ? D.nz(v.x, 1) + " m/s" : "?"); ro.set(2, vn ? lat(Tu) : "?"); ro.set(3, vm ? lat(Tm) : "?");
      nt("Lois empiriques approchées (d = diamètre total). Chez l'être humain, les fibres nues ont moins de 2 µm de diamètre (≈ 1 m/s) ; on compare ici à diamètre égal. Démyélinisation : modèle qualitatif, le blocage complet n'est pas représenté. Cinq gaines dessinées ; en vrai, un nœud tous les ≈ " + D.nz(d.value / 10, 2) + " mm. " + (on ? "" : "Course ralentie : la fibre la plus lente met 6 s.")); }
    k.draw(function(){ if (!demo.on) dv = +dm.value; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var v = vit(dv), M = Math.max(L.value / v.u, L.value / v.x) * 1000; TM += dt * M / 6; if (TM > M * 1.3) TM = 0; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c04-propagation-myeline> */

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

/* <v8 ub-c04-synapse-sommation> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : un grand neurone, des boutons qu'on active, et l'oscilloscope qui montre la somme */
var H = 620, VERT = "#178a5a", ROUGE = "#d0402f";
SFA.sim({
  id:"ub-c04-synapse-sommation", ch:"c04", tag:"Synapse · sommation",
  titre:"Sommation spatiale et temporelle de potentiels post-synaptiques",
  resume:"Un neurone et ses boutons synaptiques : les PPSE (verts) et PPSI (rouges) voyagent jusqu'au soma et s'additionnent ; au seuil, l'axone décharge.",
  but:"Touche un bouton synaptique pour l'activer toi-même (tapote vite : sommation temporelle), ou active-les tous ensemble (sommation spatiale). Règle ensuite le nombre et la fréquence des synapses excitatrices et inhibitrices : l'oscilloscope montre V au cône d'émergence, ralenti 20 fois.",
  aRetenir:"Le neurone intègre : chaque PPSE (+) ou PPSI (−) décroît avec la constante de temps τ ; ils s'additionnent dans l'espace (plusieurs synapses simultanées) et dans le temps (arrivées rapprochées). Dépolarisation moyenne ≈ (Σ n·f·a)·τ. Seuil ≈ −55 mV depuis −70 mV (15 mV).",
  piege:"Un seul PPSE de 1 mV est loin d'un seuil de 15 mV : c'est la sommation qui compte. Une synapse inhibitrice ne « bloque » pas : elle soustrait.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29.5, T0 = 0, G = {b:[]}, REST = -70, TH = -55, tm = 0, v = REST, ref = 0, buf = [], sp = [], man = [], cache = {}, LEAD = 27, KD = 12, KF = 50;
    var ne = k.slider("Synapses excitatrices", 0, 30, 1, 6, "", stop), fe = k.slider("Fréquence de chaque synapse excitatrice", 1, 100, 1, 40, "Hz", stop), ae = k.slider("Amplitude d'un PPSE", 0.2, 3, 0.1, 1, "mV", stop), ni = k.slider("Synapses inhibitrices", 0, 15, 1, 0, "", stop), fi = k.slider("Fréquence de chaque synapse inhibitrice", 1, 100, 1, 40, "Hz", stop), tau = k.slider("Constante de temps τ", 2, 30, 1, 10, "ms", stop);
    k.button("Activer toutes les excitatrices ensemble", function(){ stop(); for (var i = 0; i < ne.value; i++) man.push({te:tm + LEAD, sg:1, i:i}); }, true);
    k.button("Tout réinitialiser", function(){ stop(); ne.set(6); fe.set(40); ae.set(1); ni.set(0); fi.set(40); tau.set(10); });
    var demo = D.demo(k, function(){ fe.set(40); ae.set(1); fi.set(40); tau.set(10); man = []; drive(0); }), ro = k.readouts(["V au cône d'émergence", "Il manque pour le seuil", "Dépolarisation moyenne prévue", "Fréquence de décharge (calcul sur 1 s)"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); tm = 0; v = REST; ref = 0; buf = []; sp = []; man = []; } }
    /* ---- démo : salves à des instants choisis (ms), 1 mV par synapse, τ = 10 ms ; trace calculée une fois ---- */
    var EV = [], PV = [], PS = []; (function(){ function salve(t, n, m, d0){ var i; for (i = 0; i < n; i++) EV.push({te:t * KD, sg:1, i:i + (d0 || 0)}); for (i = 0; i < (m || 0); i++) EV.push({te:t * KD, sg:-1, i:i}); }
      salve(1.7, 1, 0, 2); salve(4.6, 1, 0, 2); salve(7.9, 18); salve(10.6, 18); [0, 1, 2, 3].forEach(function(j){ salve(13.7 + j * 0.25, 6); salve(16.4 + j * 0.25, 6); }); salve(20.0, 18, 5); salve(22.4, 18, 5); salve(25.3, 18); salve(27.9, 18);
      var u = REST, rf = 0, e = 0, L = EV.slice().sort(function(a, b){ return a.te - b.te; }), s; for (s = 0; s <= TF * KD * 10; s++){ var t = s / 10; u = REST + (u - REST) * Math.exp(-0.01); rf -= 0.1; while (e < L.length && L[e].te <= t + 1e-6){ if (rf <= 0) u += L[e].sg; e++; } if (u >= TH && rf <= 0){ PS.push(t); PV.push(30); u = REST; rf = 3; } else PV.push(u); } })();
    function drive(t){ tm = t * KD; var a = t < 6.3 ? 6 : t < 12.6 ? 18 : t < 18.9 ? 6 : 18, b = t > 18.9 && t < 24.3 ? 5 : 0; if (+ne.value !== a) ne.set(a); if (+ni.value !== b) ni.set(b); }
    var TI = [[0, "Un seul message suffit-il ?"], [3.2, [["Un seul : ", 0], ["+1 mV", VERT]], ["il en faudrait 15 au même moment pour atteindre le seuil", "il en faudrait 15 au même moment"]], [8.1, [["18 ensemble : ", 0], ["il décharge", "#c8372d"]], ["sommation spatiale : 18 × 1 mV, c'est plus que 15 mV", "sommation spatiale : 18 mV, plus que 15"]], [12.6, "Six seulement, mais coup sur coup", [""]],
      [14.6, [["Six, coup sur coup : ", 0], ["il décharge", "#c8372d"]], ["sommation temporelle : 4 salves à 3 ms d'écart", "sommation temporelle : 4 salves"]], [18.9, "18 excitent, 5 freinent", [""]], [20.3, [["18 − 5 = 13 mV : ", 0], ["silence", "#1a5fa8"]], ["une synapse inhibitrice soustrait : seuil non atteint", "l'inhibition soustrait : seuil non atteint"]], [24.3, [["Non : ", 0], ["c'est la somme qui décide", "#c8372d"]], ["à +15 mV, le message part ; en dessous, rien", "à +15 mV, le message part"]]];
    /* ---- mode libre : trains réguliers déphasés ---- */
    function train(sg){ return sg > 0 ? [+ne.value, 1000 / fe.value, 0.618034, 0] : [+ni.value, 1000 / fi.value, 0.381966, 0.17]; }
    function phase(g, i){ return ((i * g[2] + g[3]) % 1) * g[1]; }
    function offline(){ var key = [ne.value, fe.value, ae.value, ni.value, fi.value, tau.value].join(); if (cache[key] != null) return cache[key]; var ev = [], i, t; [1, -1].forEach(function(sg){ var g = train(sg); for (i = 0; i < g[0]; i++) for (t = phase(g, i); t < 1000; t += g[1]) ev.push([t, sg * ae.value]); }); ev.sort(function(a, b){ return a[0] - b[0]; }); var u = REST, e = 0, rf = 0, n = 0; for (var s = 0; s <= 10000; s++){ t = s / 10; u = REST + (u - REST) * Math.exp(-0.1 / tau.value); while (e < ev.length && ev[e][0] <= t){ if (rf <= 0) u = Math.max(-85, u + ev[e][1]); e++; } rf -= 0.1; if (u >= TH && rf <= 0){ n++; u = REST; rf = 3; } } return (cache[key] = n); }
    function avance(dt){ var t1 = tm + dt * KF, s, s1; for (s = tm; s < t1 - 1e-9; s = s1){ s1 = Math.min(t1, s + 0.1); v = REST + (v - REST) * Math.exp(-(s1 - s) / tau.value); [1, -1].forEach(function(sg){ var g = train(sg); for (var i = 0; i < g[0]; i++){ var p = phase(g, i), n = Math.floor((s1 - p) / g[1]); if (n >= 0 && p + n * g[1] > s && ref <= 0) v = Math.max(-85, v + sg * ae.value); } }); man = man.filter(function(q){ if (q.te <= s1){ if (ref <= 0) v = Math.max(-85, v + q.sg * ae.value); return false; } return true; }); ref -= s1 - s; if (v >= TH && ref <= 0){ sp.push(s1); buf.push([s1, 30]); v = REST; ref = 3; } buf.push([s1, v]); } tm = t1; while (buf.length && buf[0][0] < tm - 205) buf.shift(); sp = sp.filter(function(q){ return q > tm - 205; }); }
    c.pointer(function(type, q){ var p = V.pt(q), b = null, m = 17; (G.b || []).forEach(function(z){ var d = Math.hypot(p.x - z.x, p.y - z.y); if (d < m){ m = d; b = z; } }); if (type === "move"){ c.cv.style.cursor = b ? "pointer" : "default"; return; } if (type === "down" && b){ if (demo.on) stop(); man.push({te:tm + LEAD * 0.7, sg:b.sg, i:b.i}); } });
    /* ---- neurone ---- */
    function bez(P, u){ var w = 1 - u; return [w * w * P[0][0] + 2 * w * u * P[1][0] + u * u * P[2][0], w * w * P[0][1] + 2 * w * u * P[1][1] + u * u * P[2][1]]; }
    function branche(ctx, P, w0, w1, cols){ [[1, cols[0]], [0.78, cols[1]], [0.26, cols[2]]].forEach(function(z, j){ var L = [], R = [], i, n = 22; for (i = 0; i <= n; i++){ var u = i / n, a = bez(P, u), b = bez(P, Math.min(1, u + 0.01)), c0 = bez(P, Math.max(0, u - 0.01)), dx = b[0] - c0[0], dy = b[1] - c0[1], l = Math.hypot(dx, dy) || 1, w = D.lerp(w0, w1, Math.pow(u, 0.6)) / 2 * z[0], ox = j === 2 ? -w0 * 0.10 * (1 - u * 0.6) : 0, oy = j === 2 ? -w0 * 0.14 * (1 - u * 0.6) : 0; L.push([a[0] - dy / l * w + ox, a[1] + dx / l * w + oy]); R.push([a[0] + dy / l * w + ox, a[1] - dx / l * w + oy]); } ctx.fillStyle = z[1]; ctx.beginPath(); L.concat(R.reverse()).forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.closePath(); ctx.fill(); var e = bez(P, 1); if (j < 2) D.disc(ctx, e[0], e[1], w1 / 2 * z[0], z[1]); }); }
    function bouton(ctx, b, act, n){ var col = b.sg > 0 ? VERT : ROUGE, r = G.rb, x1 = b.x + b.nx * 22, y1 = b.y + b.ny * 22; ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = D.rgba(col, n ? 0.55 : 0.42); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.quadraticCurveTo(b.x + b.nx * 14, b.y + b.ny * 14, x1 - b.ny * 7, y1 + b.nx * 7); ctx.stroke(); ctx.restore(); if (act > 0) D.disc(ctx, b.x, b.y, r * 2.5, D.rad(ctx, b.x, b.y, r * 0.5, r * 2.5, [[0, D.rgba(col, 0.55 * act)], [1, D.rgba(col, 0)]]));
      D.disc(ctx, b.x, b.y, r, D.rad(ctx, b.x - r * 0.35, b.y - r * 0.4, 0, r * 1.5, [[0, D.shade(col, 0.55)], [0.5, D.shade(col, 0.08)], [1, D.shade(col, -0.3)]])); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(b.x - r * 0.45, b.y); ctx.lineTo(b.x + r * 0.45, b.y); if (b.sg > 0){ ctx.moveTo(b.x, b.y - r * 0.45); ctx.lineTo(b.x, b.y + r * 0.45); } ctx.stroke(); }
    function render(dt){ if (!demo.on && dt) avance(dt); var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), n = D.dk(ctx), i, now = on ? PV[Math.min(PV.length - 1, Math.round(tm * 10))] : v, spk = on ? PS.filter(function(q){ return q <= tm && q > tm - 110; }) : sp, lastS = spk.length ? tm - spk[spk.length - 1] : 1e9, kd = on ? KD : KF, fr = on ? 0 : offline(), mean = (ne.value * fe.value - ni.value * fi.value) * ae.value / 1000 * tau.value, vis = now > 0 ? TH : now;
      if (on) D.head(ctx, W, h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, fr > 0 ? [["Il décharge : ", 0], [fr + " fois par seconde", "#c8372d"]] : [["Silence : ", 0], [(mean >= 0 ? "+" : "") + D.nz(mean, 1) + " mV en moyenne", "#1a5fa8"]], fr > 0 ? ["dépolarisation moyenne prévue : " + (mean >= 0 ? "+" : "") + D.nz(mean, 1) + " mV ; le seuil est à +15 mV", "le seuil est à +15 mV"] : ["il faut +15 mV pour atteindre le seuil : active plus de synapses", "il faut +15 mV pour atteindre le seuil"]);
      var y0 = 90, y1 = 384; D.card(ctx, 10, y0, W - 20, y1 - y0); var sx = W * 0.56, sy = y0 + 140, r = mob ? 40 : 47, x0 = 24, xe = W - 18; G.rb = mob ? 7.5 : 8.5;
      var DN = [[[sx, sy], [sx - r * 1.6, sy - 92], [x0 + 20, y0 + 30]], [[sx, sy], [sx - r * 1.9, sy - 20], [x0 + 4, sy - 46]], [[sx, sy], [sx - r * 1.9, sy + 30], [x0 + 4, sy + 42]], [[sx, sy], [sx - r * 1.5, sy + 92], [x0 + 22, y1 - 44]], [[sx, sy], [sx + 4, sy - 80], [sx - r * 0.9, y0 + 28]], [[sx, sy], [sx + 6, sy + 80], [sx - r * 0.8, y1 - 38]], [[sx, sy], [sx + r * 0.9, sy - 66], [sx + r * 1.9, y0 + 36]], [[sx, sy], [sx + r * 0.9, sy + 68], [sx + r * 2.0, y1 - 48]]];
      var f = D.clamp((vis - REST) / 15, -1, 1), pa = lastS < 0.45 * kd ? 1 - lastS / (0.45 * kd) : 0, base = f < 0 ? D.mix("#8d7ad6", "#4f7fd0", -f) : D.mix("#8d7ad6", "#f08a3c", f * f), CO = n ? ["#4a3f86", "#6a5bb5", "#8f80d8"] : ["#a596dd", "#c6bbef", "#e4ddfa"];
      /* boutons : excitateurs loin sur les dendrites, inhibiteurs près du soma */
      var B = G.b = []; function pose(sg, i, d, s, side){ var P = DN[d], a = bez(P, s), b = bez(P, s + 0.01), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * side, ny = dx / l * side, w = D.lerp(17, 6, Math.pow(s, 0.6)) / 2 + G.rb + 1.5; B.push({x:a[0] + nx * w, y:a[1] + ny * w, nx:nx, ny:ny, sg:sg, i:i, d:d, s:s}); }
      var OR = [1, 4, 2, 6, 3, 7, 0, 5]; for (i = 0; i < ne.value; i++){ var cr = Math.floor(i / 8), dd = OR[i % 8]; pose(1, i, dd, dd < 4 ? [0.62, 0.86, 0.74, 0.97][cr] : [0.80, 0.97, 0.62, 0.68][cr], (cr % 2 ? -1 : 1) * (dd < 4 ? (dd < 2 ? 1 : -1) : dd % 2 ? -1 : 1)); } for (i = 0; i < ni.value; i++){ var d2 = [2, 1, 3, 0, 6, 7, 5, 4][i % 8]; pose(-1, i, d2, i < 8 ? 0.45 : 0.33, d2 < 4 ? (d2 < 2 ? 1 : -1) : d2 % 2 ? 1 : -1); }
      function but(sg, i){ for (var j = 0; j < B.length; j++) if (B[j].sg === sg && B[j].i === i) return B[j]; return null; }
      /* messages en route : u = 0 au bouton, 1 au soma */
      var lead = on ? 0.55 * KD : LEAD, MS = [], AC = {}; function msg(te, sg, i){ var u = 1 - (te - tm) / lead; if (u < 0 || u > 1.25) return; var b = but(sg, i); if (!b) return; AC[sg + "/" + i] = Math.max(AC[sg + "/" + i] || 0, u < 0.4 ? 1 : Math.max(0, 1 - (u - 0.4) / 0.5)); if (u < 1) MS.push([b, D.clamp((u - 0.15) / 0.85, 0, 1)]); } if (on) EV.forEach(function(e){ msg(e.te, e.sg, e.i); }); else { [1, -1].forEach(function(sg){ var g = train(sg); for (var i = 0; i < g[0]; i++){ var p = phase(g, i), m0 = Math.max(0, Math.ceil((tm - 0.3 * lead - p) / g[1])), te; for (te = p + m0 * g[1]; te < tm + lead; te += g[1]) msg(te, sg, i); } }); man.forEach(function(q){ msg(q.te, q.sg, q.i); }); }
      D.raw(ctx, function(){
        /* axone gainé, cône d'émergence */
        var ya = sy + 6, g = D.lin(ctx, 0, ya - 7, 0, ya + 7, [[0, CO[2]], [0.5, CO[1]], [1, CO[0]]]); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(sx + r * 0.55, sy - r * 0.62); ctx.quadraticCurveTo(sx + r * 1.15, ya - 9, sx + r * 1.55, ya - 5); ctx.lineTo(xe, ya - 5); ctx.lineTo(xe, ya + 5); ctx.lineTo(sx + r * 1.55, ya + 5); ctx.quadraticCurveTo(sx + r * 1.15, ya + 11, sx + r * 0.55, sy + r * 0.72); ctx.closePath(); ctx.fill();
        var gx = sx + r * 1.62, ng = mob ? 2 : 3, lg = (xe - gx) / ng; for (i = 0; i < ng; i++){ D.rr(ctx, gx + i * lg + 3, ya - 10, lg - 7, 20, 9); ctx.fillStyle = D.lin(ctx, 0, ya - 10, 0, ya + 10, n ? [[0, "#b7a671"], [0.35, "#d9c894"], [1, "#7d6f45"]] : [[0, "#f3e6bf"], [0.35, "#fffaf0"], [1, "#d3bd83"]]); ctx.fill(); ctx.strokeStyle = n ? "#6d6038" : "#cdb67a"; ctx.lineWidth = 1; ctx.stroke(); }
        DN.forEach(function(P){ branche(ctx, P, 20, 6, CO); });
        if (pa > 0) D.disc(ctx, sx, sy, r * 2.1, D.rad(ctx, sx, sy, r * 0.7, r * 2.1, [[0, "rgba(255,120,40," + 0.6 * pa + ")"], [1, "rgba(255,120,40,0)"]]));
        ctx.save(); if (!n){ ctx.shadowColor = "rgba(40,30,90,.30)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; } D.disc(ctx, sx, sy, r, D.rad(ctx, sx - r * 0.35, sy - r * 0.45, r * 0.1, r * 1.5, [[0, D.shade(base, 0.52)], [0.5, D.shade(base, 0.06)], [1, D.shade(base, -0.34)]])); ctx.restore(); D.rr(ctx, sx - r * 0.84, sy - 14, r * 1.68, 28, 14); ctx.fillStyle = "rgba(18,16,44,.62)"; ctx.fill(); D.T(ctx, (now > 0 || pa > 0.45 ? "+30" : D.fx(vis, 0)) + " mV", sx, sy + 0.5, {s:mob ? 16 : 18, w:900, c:"#ffffff"});
        B.forEach(function(b){ bouton(ctx, b, AC[b.sg + "/" + b.i] || 0, n); });
        MS.forEach(function(m){ var s = m[0].s * (1 - m[1]), a = bez(DN[m[0].d], Math.max(0.04, s)); if (Math.hypot(a[0] - sx, a[1] - sy) < r * 1.04) return; var cl = m[0].sg > 0 ? VERT : ROUGE; D.disc(ctx, a[0], a[1], 9, D.rad(ctx, a[0], a[1], 0, 9, [[0, D.rgba(cl, 0.8)], [1, D.rgba(cl, 0)]])); D.disc(ctx, a[0], a[1], 4.2, "#ffffff"); D.disc(ctx, a[0], a[1], 3.2, cl); });
        /* potentiel d'action sur l'axone */
        spk.forEach(function(q){ var u = (tm - q) / (0.9 * kd); if (u > 1) return; var x = D.lerp(sx + r * 1.4, xe - 8, u); D.disc(ctx, x, ya, 22, D.rad(ctx, x, ya, 0, 22, [[0, "rgba(240,60,20,.95)"], [0.4, "rgba(245,110,30,.55)"], [1, "rgba(245,120,40,0)"]])); }); });
      if (pa > 0.05) D.tag(ctx, mob ? "décharge" : "potentiel d'action", W - 24, sy - 34, {s:14, a:"right", bg:"#c8372d"});
      D.T(ctx, "+ excite", 22, y1 - 13, {s:14, w:800, c:VERT, a:"left"}); if (ni.value > 0) D.T(ctx, "− freine", 22 + 70, y1 - 13, {s:14, w:800, c:ROUGE, a:"left"}); if (!on) D.T(ctx, mob ? "touche un bouton" : "touche un bouton pour l'activer", W - 22, y1 - 13, {s:14, w:700, c:D.MUT, a:"right"});
      /* oscilloscope : l'échelle change au-dessus de −50 mV */
      var oy = 392, win = on ? 100 : 200; D.card(ctx, 10, oy, W - 20, H - oy - 10); var L = 56, R = W - 28, T = oy + 38, Bb = H - 46, mm = function(u){ return u <= -50 ? Bb - (u + 80) / 30 * (Bb - T) * 0.80 : T + (30 - u) / 80 * (Bb - T) * 0.20; }, X = function(q){ return R - (tm - q) / win * (R - L); };
      D.T(ctx, "V (mV)", 24, oy + 18, {s:14, w:700, c:D.MUT, a:"left"}); D.raw(ctx, function(){ [0, 0.25, 0.5, 0.75, 1].forEach(function(u){ D.line(ctx, [[L + (R - L) * u, T], [L + (R - L) * u, Bb]], n ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)", 1); }); D.line(ctx, [[L, T - 4], [L, Bb], [R, Bb]], n ? "#8a97aa" : "#5f6b7a", 1.4); D.line(ctx, [[L - 6, mm(-50) + 1], [L + 6, mm(-50) - 5]], n ? "#8a97aa" : "#5f6b7a", 1.4); D.line(ctx, [[L - 6, mm(-50) + 6], [L + 6, mm(-50)]], n ? "#8a97aa" : "#5f6b7a", 1.4); });
      [[30, "+30"], [TH, "−55"], [REST, "−70"]].forEach(function(q){ D.T(ctx, q[1], L - 10, mm(q[0]), {s:13, w:700, c:q[0] === TH ? "#c8372d" : D.MUT, a:"right"}); }); [0, 0.5, 1].forEach(function(u){ D.T(ctx, D.fx(-win * (1 - u), 0), L + (R - L) * u, Bb + 12, {s:13, w:600, c:D.MUT}); }); D.T(ctx, "temps (ms, 0 = maintenant)", R + 4, Bb + 27, {s:13, w:700, c:D.MUT, a:"right"});
      D.line(ctx, [[L, mm(REST)], [R, mm(REST)]], D.MUT, 1.2, [3, 4]); D.line(ctx, [[L, mm(TH)], [R, mm(TH)]], "#c8372d", 1.8, [7, 5]);
      var P = []; if (on){ var a0 = Math.max(0, Math.ceil((tm - win) * 10)), a1 = Math.min(PV.length - 1, Math.round(tm * 10)); for (i = a0; i <= a1; i++) P.push([X(i / 10), mm(PV[i])]); } else buf.forEach(function(q){ if (q[0] >= tm - win) P.push([X(q[0]), mm(q[1])]); }); if (P.length > 1){ D.line(ctx, P, "#1a5fa8", 2.6); } D.T(ctx, "seuil", L + 8, mm(TH) - 11, {s:14, w:800, c:"#c8372d", a:"left", halo:true, hw:6}); D.dot(ctx, R, mm(now), "#1a5fa8", 5.5); V.end();
      ro.set(0, now > 0 ? "potentiel d'action" : D.nz(now, 1) + " mV"); ro.set(1, now > 0 ? "0 mV" : D.nz(Math.max(0, TH - now), 1) + " mV"); ro.set(2, on ? "—" : (mean >= 0 ? "+" : "") + D.nz(mean, 1) + " mV"); ro.set(3, on ? "—" : D.nz(fr, 0) + " Hz");
      nt("Modèle d'intégrateur à fuite : repos −70 mV, seuil −55 mV, retour à −70 mV après chaque potentiel d'action (pics dessinés à +30 mV), réfractaire 3 ms, hyperpolarisation limitée à −85 mV. " + (on ? "Démo : 1 mV par synapse, τ = 10 ms, ralentie environ 80 fois." : "Trains réguliers déphasés ; l'animation est ralentie 20 fois.")); }
    k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(0); } else render(Math.min(dt, 0.1)); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c04-synapse-sommation> */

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

/* <v8 ub-c04-3d-synapse-chimique> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, 3D qu'on tourne, rendu « labo épuré » : deux cellules en verre, une fente, et le message qui la franchit ; tout l'état vient de s (étape + fraction) */
var H = 620, CAL = "#0e9db3", NTC = "#f0ad14", VES = "#8d72dc", REC = "#2f9a72", NAC = "#2f6fe0", CLC = "#d2477a";
SFA.sim({
  id:"ub-c04-3d-synapse-chimique", ch:"c04", tag:"Synapse · 3D",
  titre:"La synapse chimique en 3D : de l'arrivée du PA au PPSE",
  resume:"Le PA ouvre les canaux Ca²⁺, les vésicules fusionnent, le neurotransmetteur traverse la fente et ouvre les récepteurs : suis les 6 étapes.",
  but:"Fais pivoter la synapse en glissant, clique sur une étape de la ligne du bas (ou laisse défiler), change la concentration extracellulaire de Ca²⁺ et le type de synapse, et regarde le potentiel postsynaptique se former.",
  aRetenir:"PA présynaptique → ouverture des canaux Ca²⁺ voltage-dépendants → entrée de Ca²⁺ → fusion des vésicules (exocytose, protéines SNARE) → neurotransmetteur dans la fente (≈ 20 nm) → fixation sur des récepteurs-canaux → entrée de Na⁺ (PPSE, dépolarisant) ou de Cl⁻ (PPSI, hyperpolarisant) → arrêt par recapture ou dégradation enzymatique. La libération dépend très fortement du Ca²⁺ (environ [Ca²⁺]⁴).",
  piege:"C'est le Ca²⁺, pas le Na⁺, qui déclenche l'exocytose. Un neurotransmetteur n'est pas excitateur ou inhibiteur en soi : c'est le récepteur postsynaptique qui décide (le même neurotransmetteur peut ouvrir des canaux différents). Un PPSE n'est pas un PA : il est gradué, et il n'y a PA que si la somme atteint le seuil (≈ −55 mV). Schéma très simplifié : une vraie synapse libère quelques milliers de molécules par vésicule.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29.5, T0 = 0, G = {}, yaw = 0.35, pit = 0.20, libre = false, drag = null, px0 = 0, py0 = 0, s = 0, REL = [1, 1, 0, 1], DUR = [1.3, 1.9, 1.8, 1.8, 2.4, 2.4], arret = false;
    var ca = k.slider("[Ca²⁺] extracellulaire", 0.5, 4, 0.1, 2, "mM", function(){ manuel(0); }), typ = k.seg("Type de synapse", [["e", "Excitatrice (Na⁺)"], ["i", "Inhibitrice (Cl⁻)"]], "e", function(){ manuel(0); }), inh = k.toggle("Inhibiteur de dégradation / recapture", false, function(){ manuel(s); }), auto = k.toggle("Déroulement automatique", true, function(){ manuel(s); });
    k.button("Étape suivante", function(){ auto.set(false); var z = demo.on ? Math.floor(s) : Math.floor(s + 1e-6); manuel((z + 1) % 6); }, true); k.button("Nouveau potentiel d'action", function(){ manuel(0); });
    var demo = D.demo(k, function(){ ca.set(2); typ.set("e"); inh.set(false); libre = false; pit = 0.20; REL = [1, 1, 0, 1]; drive(0); }), ro = k.readouts(["Étape", "P(libération)", "Vésicules libérées", "Pic du potentiel"]), nt = D.note(k), rnd = S.bio.rng(11), sort = S.bio.rng(77);
    function pr(){ var q = Math.pow(ca.value, 4); return q / (q + Math.pow(1.5, 4)); }
    function tire(){ REL = [0, 1, 2, 3].map(function(){ return sort() < pr() ? 1 : 0; }); }
    function manuel(z){ var was = demo.on; demo.stop(); arret = false; if (z < 2 && (z === 0 || was)) tire(); s = z; }
    function nrel(){ return REL[0] + REL[1] + REL[2] + REL[3]; }
    function amp(){ var a = 12 * (1 - Math.exp(-0.75 * nrel())); return (typ.value === "e" ? a : -0.45 * a) * (inh.value ? 1.25 : 1); }
    /* réponse postsynaptique : montée rapide, décroissance exponentielle (plus lente si le neurotransmetteur persiste) */
    function vm(z){ var u = z - 4.15, tr = 0.08, td = inh.value ? 1.6 : 0.5; if (u <= 0) return 0; var sp = tr * td / (td - tr) * Math.log(td / tr); return amp() * (Math.exp(-u / td) - Math.exp(-u / tr)) / (Math.exp(-sp / td) - Math.exp(-sp / tr)); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    function drive(t){ s = va(t, [[0.9, 0.02], [3, 1], [6.8, 2], [10.8, 3.3], [13, 4.1], [15.2, 4.34], [19.6, 5], [24, 5.97]]); if (t >= 24) s = va(t, [[24, 0], [28.6, 4.75], [29.5, 5.1]]); }
    var TI = [[0, "Comment franchir un vide de 20 nm ?"], [3, [["Le message arrive : ", 0], ["Ca²⁺ entre", CAL]], ["les canaux calcium de la terminaison s'ouvrent", "les canaux calcium s'ouvrent"]], [7.1, [["Des vésicules ", 0], ["s'ouvrent", "#6a4cc4"]], ["elles vident leur neurotransmetteur dans la fente", "elles vident leur contenu dans la fente"]], [11.6, [["Le messager ", 0], ["ouvre les récepteurs", "#1d7a5c"]], ["Na⁺ entre dans le neurone suivant"]],
      [15.2, [["Neurone suivant : ", 0], ["+11 mV", "#1a5fa8"]], ["de −70 à −59 mV : encore sous le seuil", "encore sous le seuil"]], [19.6, "Puis tout est nettoyé", ["le neurotransmetteur est dégradé ou recapturé", "dégradé ou recapturé"]], [24, [["Franchi par ", 0], ["un messager chimique", "#a06a00"]], ["électrique, puis chimique, puis électrique à nouveau", "électrique, chimique, électrique"]]];
    var NOM = ["Le potentiel d'action arrive", "Ca²⁺ entre", "Les vésicules fusionnent", "Traversée de la fente", "Les récepteurs s'ouvrent", "Arrêt du signal"], COU = ["PA", "Ca²⁺", "fusion", "fente", "récepteurs", "arrêt"];
    /* ---- géométrie (unités) : fente entre y = g et y = −g ---- */
    var g = 0.45, i, FREE = [], DOCK = [], CH = [], RC = [], NTs = [], CAI = [], BUL = [[0, 1.50], [0.15, 1.68], [0.45, 1.86], [0.8, 1.90], [1.15, 1.72], [1.45, 1.30], [1.7, 0.84], [1.95, 0.58], [2.5, 0.50]], POS = [[0, 1.74], [0.12, 1.80], [0.4, 1.72], [0.75, 1.48], [1.1, 1.25], [1.9, 1.15]];
    for (i = 0; i < 4; i++){ var a = i * 1.5708 + 0.5; DOCK.push([0.80 * Math.cos(a), 0.80 * Math.sin(a)]); CH.push([1.22 * Math.cos(a + 0.78), 1.22 * Math.sin(a + 0.78)]); } for (i = 0; i < 6; i++){ a = i * 1.0472 + 0.25; RC.push([(i % 2 ? 1.12 : 0.72) * Math.cos(a), (i % 2 ? 1.12 : 0.72) * Math.sin(a)]); }
    [[0.1, 1.12, 0.1], [0.95, 1.02, 0.5], [-0.9, 1.10, -0.45], [-0.55, 0.98, 0.95], [0.6, 1.14, -0.85], [0.35, 1.58, 0.25], [-0.45, 1.62, -0.15], [0.0, 2.02, 0.0]].forEach(function(p){ FREE.push([p[0], p[1], p[2], rnd() * 6.28]); });
    for (i = 0; i < 36; i++){ var rr = 1.3 * Math.sqrt(rnd()), th = rnd() * 6.28; NTs.push({x:rr * Math.cos(th), y:-g + 0.22 + rnd() * 0.5, z:rr * Math.sin(th), p:rnd() * 6.28, sa:3.35 + 0.55 * rnd(), m:rnd() < 0.5, q:rnd()}); } for (i = 0; i < 28; i++) CAI.push([rnd(), rnd(), rnd(), rnd() * 6.28]);
    function prof(L, y){ for (var i = 1; i < L.length; i++) if (y <= L[i][0]){ var p0 = L[Math.max(0, i - 2)], p1 = L[i - 1], p2 = L[i], p3 = L[Math.min(L.length - 1, i + 1)], u = (y - p1[0]) / (p2[0] - p1[0]), m1 = (p2[1] - p0[1]) / Math.max(1e-6, p2[0] - p0[0]) * (p2[0] - p1[0]), m2 = (p3[1] - p1[1]) / Math.max(1e-6, p3[0] - p1[0]) * (p2[0] - p1[0]); return (2 * u * u * u - 3 * u * u + 1) * p1[1] + (u * u * u - 2 * u * u + u) * m1 + (3 * u * u - 2 * u * u * u) * p2[1] + (u * u * u - u * u) * m2; } return L[L.length - 1][1]; }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, bas = A && p.y > A.y0; if (type === "move"){ c.cv.style.cursor = bas ? "pointer" : "grab"; return; } if (type === "down"){ drag = bas ? "t" : "v"; px0 = p.x; py0 = p.y; if (bas){ auto.set(false); demo.stop(); arret = true; } } if ((type === "down" || type === "drag") && drag === "t"){ s = D.clamp((p.x - A.L) / (A.R - A.L) * 6, 0, 5.99); } else if (type === "drag" && drag === "v"){ libre = true; yaw += (p.x - px0) * 0.010; pit = D.clamp(pit + (p.y - py0) * 0.006, -0.35, 0.62); px0 = p.x; py0 = p.y; } if (type === "up"){ drag = null; } render(); });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, n = D.dk(ctx), h = D.titre(t, TI), st = Math.min(5, Math.floor(s + 1e-6)), nr = nrel(), A0 = amp(), exc = typ.value === "e", Y0 = 90, Y1 = 440, vN = -70 + vm(s);
      var pic = D.fx(Math.abs(A0), 0), sg = A0 < 0 ? "−" : "+";
      if (on) D.head(ctx, W, h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else { var B2 = (st + 1) + " · " + NOM[st], bg = B2, sm = [["il descend vers la terminaison"], ["les canaux Ca²⁺ voltage-dépendants s'ouvrent", "les canaux calcium s'ouvrent"], s < 2.6 ? ["exocytose : elles vident le neurotransmetteur dans la fente", "exocytose"] : nr ? [nr + (nr > 1 ? " vésicules libérées" : " vésicule libérée") + " sur 4 (le hasard décide, P = " + D.fx(pr() * 100, 0) + " %)", nr + (nr > 1 ? " vésicules libérées" : " vésicule libérée") + " sur 4"] : ["aucune vésicule libérée cette fois : Ca²⁺ trop faible"], nr ? ["le neurotransmetteur diffuse sur 20 nm"] : ["rien à transmettre"], !nr ? ["aucun neurotransmetteur : le potentiel reste à −70 mV", "le potentiel reste à −70 mV"] : exc ? ["Na⁺ entre : PPSE de " + sg + pic + " mV, encore sous le seuil", "Na⁺ entre : PPSE de " + sg + pic + " mV"] : ["Cl⁻ entre : PPSI de " + sg + pic + " mV, on s'éloigne du seuil", "Cl⁻ entre : PPSI de " + sg + pic + " mV"], !nr ? ["rien à nettoyer cette fois"] : inh.value ? ["dégradation et recapture bloquées : la réponse dure", "nettoyage bloqué : la réponse dure"] : ["dégradation par une enzyme ou recapture : le signal est bref", "dégradation ou recapture"]][st]; D.head(ctx, W, bg, sm); }
      D.card(ctx, 10, Y0, W - 20, Y1 - Y0); var yw = libre ? yaw : 0.35 + 0.45 * Math.sin(T0 * 0.28), cy = Math.cos(yw), sy = Math.sin(yw), cp = Math.cos(pit), sp = Math.sin(pit), sc = Math.min((W - 34) / 3.9, 80), CX = W / 2, CY = Y0 + 8 + 2.72 * 80; if (!libre) yaw = yw;
      function P(x, y, z){ var X = x * cy + z * sy, Z = -x * sy + z * cy, k = 11 / (11 - Z * cp - y * sp); return [CX + X * sc * k, CY - (y * cp - Z * sp) * sc * k, Z * cp + y * sp, sc * k]; }
      function boule(p, r, col, al){ var R = r * p[3]; if (al != null && al < 0.02) return; ctx.save(); if (al != null) ctx.globalAlpha *= Math.min(1, al); D.disc(ctx, p[0], p[1], R, D.rad(ctx, p[0] - R * 0.35, p[1] - R * 0.4, 0, R * 1.45, [[0, D.shade(col, 0.62)], [0.45, D.shade(col, 0.06)], [1, D.shade(col, -0.34)]])); ctx.restore(); }
      function disque(y, r, col, al){ var p = P(0, y, 0); ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * p[3], r * p[3] * Math.abs(sp), 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
      /* enveloppe : réunion des cercles de la surface de révolution */
      function env(L, y0, sens, dr, fill){ ctx.beginPath(); for (var i = 0; i <= 46; i++){ var yy = L[L.length - 1][0] * i / 46, p = P(0, y0 + sens * yy, 0), R = (prof(L, yy) + dr) * p[3]; ctx.moveTo(p[0] + R, p[1]); ctx.ellipse(p[0], p[1], R, Math.max(1.5, R * Math.abs(sp)), 0, 0, 6.2832); if (i < 46){ var y2 = L[L.length - 1][0] * (i + 1) / 46, q = P(0, y0 + sens * y2, 0), R2 = (prof(L, y2) + dr) * q[3], hb = sens > 0; if (hb){ ctx.moveTo(p[0] - R, p[1]); ctx.lineTo(q[0] - R2, q[1]); ctx.lineTo(q[0] + R2, q[1]); ctx.lineTo(p[0] + R, p[1]); } else { ctx.moveTo(q[0] - R2, q[1]); ctx.lineTo(p[0] - R, p[1]); ctx.lineTo(p[0] + R, p[1]); ctx.lineTo(q[0] + R2, q[1]); } ctx.closePath(); } } ctx.fillStyle = fill; ctx.fill(); }
      function verre(L, y0, sens, bord, c0, c1, c2){ var X0 = CX - 1.9 * sc, X1 = CX + 1.9 * sc; env(L, y0, sens, 0.035, bord); env(L, y0, sens, 0, D.lin(ctx, X0, 0, X1, 0, [[0, c1], [0.24, c0], [0.55, c1], [1, c2]])); }
      /* rangées de têtes lipidiques au bord d'une membrane */
      function lip(y, r, av, col){ for (var i = 0; i < 72; i++){ var a = i / 72 * 6.2832, p = P(r * Math.cos(a), y, r * Math.sin(a)); if ((p[2] - y * sp > 0) !== av) continue; var R = 0.040 * p[3]; D.disc(ctx, p[0], p[1], R, D.shade(col, -0.18)); D.disc(ctx, p[0] - R * 0.2, p[1] - R * 0.25, R * 0.72, D.shade(col, 0.28)); } }
      /* canal ou récepteur : cylindre à pore */
      function canal(x, z, y, hh, r, col, o){ var a = P(x, y + hh, z), b = P(x, y - hh, z), ra = r * a[3], e = Math.abs(sp), haut = sp >= 0, p = haut ? a : b, q = haut ? b : a; ctx.fillStyle = D.lin(ctx, a[0] - ra, 0, a[0] + ra, 0, [[0, D.shade(col, -0.05)], [0.3, D.shade(col, 0.34)], [0.65, col], [1, D.shade(col, -0.36)]]); ctx.beginPath(); ctx.ellipse(a[0], a[1], ra, ra * e, 0, 0, 6.2832); ctx.ellipse(b[0], b[1], ra, ra * e, 0, 0, 6.2832); ctx.rect(a[0] - ra, a[1], 2 * ra, b[1] - a[1]); ctx.fill("nonzero"); ctx.strokeStyle = D.shade(col, -0.34); ctx.lineWidth = 1; ctx.beginPath(); [-0.34, 0.34].forEach(function(u){ ctx.moveTo(a[0] + u * ra, a[1] + ra * e * 0.9); ctx.lineTo(b[0] + u * ra, b[1] + ra * e * 0.9); }); ctx.stroke(); ctx.fillStyle = D.shade(col, 0.42); ctx.beginPath(); ctx.ellipse(p[0], p[1], ra, ra * e, 0, 0, 6.2832); ctx.fill(); var po = 0.16 + 0.42 * o; ctx.fillStyle = o > 0.3 ? "#0c2438" : D.shade(col, -0.4); ctx.beginPath(); ctx.ellipse(p[0], p[1], ra * po, ra * po * e, 0, 0, 6.2832); ctx.fill();
        if (o > 0.05){ ctx.save(); ctx.globalAlpha *= o * 0.9; ctx.fillStyle = "#0c2438"; ctx.fillRect(a[0] - ra * 0.17 * o, a[1] + ra * e * 0.5, ra * 0.34 * o, b[1] - a[1]); ctx.restore(); } }
      var ouvC = D.ease(D.u(s, 1.02, 1.12)) * (1 - D.ease(D.u(s, 2.05, 2.25))), nb = Math.min(6, Math.floor((nr * 9 * 0.5 + 0.6) / 2)), fin = inh.value ? 0 : D.u(s, 5.05, 5.45), ouvR = D.ease(D.u(s, 4.05, 4.2)) * (1 - fin), ION = exc ? NAC : CLC;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 11, Y0 + 1, W - 22, Y1 - Y0 - 2, 12); ctx.clip();
        /* neurone postsynaptique, puis terminaison : verre teinté */
        verre(POS, -g, -1, n ? "#3f7f72" : "#7fb9a6", n ? "#24564d" : "#eaf7f2", n ? "#1b433d" : "#d3ebe2", n ? "#123029" : "#a9d0c2"); disque(-g, 1.74, n ? "#2a5f55" : "#f1faf6");
        verre(BUL, g, 1, n ? "#a98442" : "#dcae62", n ? "#57492c" : "#fff8ea", n ? "#3d341f" : "#fbe8c6", n ? "#2a2416" : "#eccb92");
        /* potentiel d'action : onde qui descend l'axone */
        var ap = s < 1 ? s : s < 1.5 ? 1 : 0; if (ap > 0 && s > 0.03){ var yb = D.lerp(g + 2.5, g + 0.05, D.ease(D.u(s, 0.03, 0.95))), q = P(0, yb, 0), alp = s < 1 ? 1 : 1 - D.u(s, 1, 1.5); ctx.save(); env(BUL, g, 1, 0, "rgba(0,0,0,0)"); ctx.clip(); ctx.globalAlpha *= alp; var lg = 0.62 * sc; ctx.fillStyle = D.lin(ctx, 0, q[1] - lg, 0, q[1] + lg * 0.5, [[0, "rgba(240,90,30,0)"], [0.62, "rgba(240,80,25,.78)"], [1, "rgba(240,90,30,0)"]]); ctx.fillRect(0, q[1] - lg, W, lg * 1.5); ctx.restore(); }
        disque(g, 1.50, n ? "#6a5226" : "#f6d89c", 0.75); lip(g + 0.06, 1.52, false, n ? "#b58a3c" : "#e3ae4e"); lip(-g, 1.76, false, n ? "#4f9a86" : "#77c0a6");
        /* objets rangés du fond vers l'avant */
        var O = [], add = function(p, fn){ O.push([p[2], fn]); }, j;
        FREE.forEach(function(f){ var y = f[1] + g * 0.9 + 0.035 * Math.sin(T0 * 1.3 + f[3]), p = P(f[0], y, f[2]); add(p, function(){ vesicule(p, 0.215, 1, 1); }); });
        function vesicule(p, r, al, plein){ if (al < 0.02) return; var R = r * p[3]; ctx.save(); ctx.globalAlpha *= al; D.disc(ctx, p[0], p[1], R, D.rad(ctx, p[0] - R * 0.3, p[1] - R * 0.35, 0, R * 1.5, [[0, "#efeaff"], [0.38, "#c3b3f2"], [0.72, VES], [1, "#5d42b0"]])); if (plein > 0.02){ ctx.globalAlpha *= plein; [[0, 0.05], [0.42, 0.2], [-0.4, 0.22], [0.2, -0.38], [-0.24, -0.34], [0.02, 0.52]].forEach(function(u){ D.disc(ctx, p[0] + u[0] * R, p[1] + u[1] * R, R * 0.19, "#8a5a00"); D.disc(ctx, p[0] + u[0] * R - 0.5, p[1] + u[1] * R - 0.6, R * 0.16, "#ffc93a"); }); } ctx.restore(); }
        DOCK.forEach(function(d, j){ var f = REL[j] ? D.u(s, 2.08 + j * 0.06, 2.55 + j * 0.06) : 0, y = D.lerp(g + 0.27, g + 0.04, D.ease(f * 1.3)), p = P(d[0], y, d[1]), retour = REL[j] && s > 5.6 ? D.u(s, 5.6, 5.95) : 0; if (f > 0 && f < 1){ var po = P(d[0], g, d[1]); O.push([-5, function(){ ctx.fillStyle = "rgba(60,30,120,.55)"; ctx.beginPath(); var R = 0.24 * Math.sin(Math.PI * f) * po[3]; ctx.ellipse(po[0], po[1], R, R * Math.abs(sp), 0, 0, 6.2832); ctx.fill(); }]); } add(p, function(){ vesicule(p, 0.235, f < 0.5 ? 1 : 1 - (f - 0.5) * 2, 1 - D.u(f, 0.3, 0.6)); }); if (retour > 0){ var p2 = P(d[0], D.lerp(g + 0.75, g + 0.27, retour), d[1]); add(p2, function(){ vesicule(p2, 0.235, retour, 1); }); } });
        CH.forEach(function(d){ var p = P(d[0], g + 0.05, d[1]); add(p, function(){ canal(d[0], d[1], g + 0.05, 0.15, 0.155, CAL, ouvC); }); });
        /* Ca²⁺ : au repos dehors, puis il entre par les canaux ouverts */
        var nc = Math.round(2 + 2.4 * ca.value); for (j = 0; j < nc; j++) (function(r, j){ var ch = CH[j % 4], z0 = 1.08 + 0.13 * Math.floor(j / 4) + 0.05 * (j % 4), u = D.u(s, z0, z0 + 0.55), al = s > 2.6 ? 1 - D.u(s, 2.6, 3.1) : 1, an = r[0] * 6.28, x, y, z; if (s > 5.4) { u = 0; al = D.u(s, 5.4, 5.9); } var hx = ch[0] * 1.02 + 0.16 * Math.cos(an), hz = ch[1] * 1.02 + 0.16 * Math.sin(an), hy = g - 0.24 - 0.22 * r[1]; if (u < 0.3){ var w = u / 0.3; x = D.lerp(hx, ch[0], w); z = D.lerp(hz, ch[1], w); y = D.lerp(hy, g - 0.1, w); } else if (u < 0.6){ x = ch[0]; z = ch[1]; y = D.lerp(g - 0.1, g + 0.24, (u - 0.3) / 0.3); } else { w = D.ease((u - 0.6) / 0.4); x = D.lerp(ch[0], DOCK[j % 4][0] * 0.9 + 0.3 * Math.cos(an), w); z = D.lerp(ch[1], DOCK[j % 4][1] * 0.9 + 0.3 * Math.sin(an), w); y = D.lerp(g + 0.24, g + 0.30 + 0.3 * r[2], w); } x += 0.02 * Math.sin(T0 * 2.1 + r[3]); y += 0.02 * Math.cos(T0 * 1.9 + r[3]); var p = P(x, y, z); add(p, function(){ boule(p, 0.062, CAL, al); }); })(CAI[j], j);
        /* récepteurs */
        RC.forEach(function(d, j){ var o = j < nb ? ouvR : 0, p = P(d[0], -g, d[1]); add(p, function(){ canal(d[0], d[1], -g + 0.02, 0.17, 0.165, exc ? REC : "#8a5cc2", o); }); if (o > 0.05) for (var q = 0; q < 4; q++) (function(q){ var u = (T0 * 0.55 + q / 4 + j * 0.17) % 1, y = -g + 0.50 - 1.45 * u, sx = d[0] + (u > 0.5 ? (u - 0.5) * 0.5 * Math.sin(j * 2 + q * 3) : 0), p = P(sx, y, d[1]); add(u < 0.35 || u > 0.55 ? p : [0, 0, p[2] - 0.05], function(){ boule(p, 0.066, ION, o * Math.min(1, u * 8, (1 - u) * 5)); }); })(q); });
        /* neurotransmetteur : sort, diffuse, se fixe, puis nettoyage */
        if (s > 2.2) for (var v = 0, m = 0; v < 4; v++) if (REL[v]){ for (j = 0; j < 9; j++, m++) (function(q, j, m, v){ var lie = m < nb * 2, rc = lie ? RC[Math.floor(m / 2)] : null, sd = m % 2 ? 1 : -1, tx = lie ? rc[0] + sd * 0.15 : q.x, tz = lie ? rc[1] + 0.03 : q.z, ty = lie ? -g + 0.235 : q.y, z0 = 2.38 + v * 0.06 + j * 0.03, u = D.u(s, z0, q.sa), al = D.u(s, z0, z0 + 0.06), w = Math.pow(u, 0.75), wb = (1 - (lie ? u : 0.35 * u)) * 0.09, x = D.lerp(DOCK[v][0], tx, w) + wb * Math.sin(T0 * 2.3 + q.p) * Math.min(1, u * 5), z = D.lerp(DOCK[v][1], tz, w) + wb * Math.cos(T0 * 2 + q.p * 2) * Math.min(1, u * 5), y = D.lerp(g - 0.06, ty, D.ease(u)) + (lie ? 0 : 0.05 * Math.sin(T0 * 1.7 + q.p)), r = 0.062; if (al <= 0) return;
            if (s > 5 && !inh.value){ var e = D.u(s, 5 + 0.35 * q.q, 5.5 + 0.4 * q.q); if (q.m){ y = D.lerp(y, g + 0.02, D.ease(e)); x *= 1 + 0.2 * e; z *= 1 + 0.2 * e; al *= 1 - D.u(e, 0.8, 1); } else { y += 0.12 * e; r *= 1 - 0.5 * e; al *= 1 - e; } } var p = P(x, y, z); add([0, 0, p[2] + (lie ? 0.2 : 0)], function(){ boule(p, r, NTC, al); }); })(NTs[m], j, m, v); }
        O.sort(function(a, b){ return a[0] - b[0]; }).forEach(function(o){ o[1](); });
        lip(g + 0.06, 1.52, true, n ? "#d0a24e" : "#eebb5e"); lip(-g, 1.76, true, n ? "#62b39d" : "#8fd0b9");
        /* reflets du verre */
        ctx.save(); env(BUL, g, 1, 0, "rgba(0,0,0,0)"); ctx.clip(); ctx.filter = "blur(5px)"; ctx.strokeStyle = n ? "rgba(255,240,205,.20)" : "rgba(255,255,255,.85)"; ctx.lineWidth = 11; ctx.lineCap = "round"; ctx.beginPath(); for (j = 4; j <= 15; j++){ var yy = j / 10, q1 = P(0, g + yy, 0); ctx[j > 4 ? "lineTo" : "moveTo"](q1[0] - prof(BUL, yy) * 0.86 * sc, q1[1]); } ctx.stroke(); ctx.restore(); ctx.restore(); });
      /* étiquettes */
      var fs = 14, e0 = P(0, g, 0)[1], e1 = P(0, -g, 0)[1], xb = Math.min(CX + 1.72 * sc, W - 68); D.T(ctx, "neurone 1", 22, Y0 + 20, {s:fs, w:800, c:"#9a6412", a:"left"}); D.T(ctx, "neurone 2", 22, Y1 - 16, {s:fs, w:800, c:"#1d7a5c", a:"left"});
      D.line(ctx, [[xb, e0 + 4], [xb, e1 - 4]], D.MUT, 1.6); D.arrow(ctx, xb, e0 + 14, xb, e0 + 1, D.MUT, 1.6, 7); D.arrow(ctx, xb, e1 - 14, xb, e1 - 1, D.MUT, 1.6, 7); D.T(ctx, "20 nm", xb + 6, (e0 + e1) / 2, {s:fs, w:800, c:D.INK, a:"left", halo:true});
      var LG = [[CAL, "Ca²⁺"], [NTC, mob ? "messager" : "neurotransmetteur"], [ION, exc ? "Na⁺" : "Cl⁻"]], lx = W - 22; LG.forEach(function(l, j){ var w = D.tw(ctx, l[1], fs, 700); D.T(ctx, l[1], lx, Y0 + 20 + j * 21, {s:fs, w:700, c:D.INK, a:"right"}); D.raw(ctx, function(){ D.disc(ctx, lx - w - 11, Y0 + 20 + j * 21, 5.5, l[0]); }); });
      if (!libre && !SFA.studio && !mob) ["glisse pour", "tourner"].forEach(function(z, j){ D.T(ctx, z, W - 22, Y1 - 34 + j * 17, {s:13, w:700, c:D.MUT, a:"right"}); });
      /* carte du bas : potentiel du neurone suivant, sur la ligne des six étapes */
      var y0 = 448; D.card(ctx, 10, y0, W - 20, H - y0 - 10); var L = 62, R = W - 26, T = y0 + 32, Bb = H - 56, X = function(z){ return L + z / 6 * (R - L); }, Y = function(u){ return Bb - (u + 76) / 24 * (Bb - T); }; G.A = {L:L, R:R, y0:y0}; D.T(ctx, "potentiel du neurone 2 (mV)", 24, y0 + 16, {s:14, w:700, c:D.MUT, a:"left"});
      D.raw(ctx, function(){ for (var i = 0; i < 6; i++){ if (i === st){ ctx.fillStyle = n ? "rgba(90,150,230,.20)" : "rgba(26,95,168,.10)"; ctx.fillRect(X(i), T, X(1) - X(0), Bb - T); } D.line(ctx, [[X(i + 1), T], [X(i + 1), Bb]], n ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)", 1); } D.line(ctx, [[L, T - 4], [L, Bb], [R, Bb]], n ? "#8a97aa" : "#5f6b7a", 1.4); });
      D.T(ctx, "−55", L - 12, Y(-55), {s:13, w:700, c:"#c8372d", a:"right"}); D.T(ctx, "−70", L - 12, Y(-70), {s:13, w:700, c:D.MUT, a:"right"}); D.line(ctx, [[L, Y(-55)], [R, Y(-55)]], "#c8372d", 1.6, [6, 4]); D.T(ctx, "seuil", L + 8, Y(-55) + 11, {s:13, w:800, c:"#c8372d", a:"left"});
      for (i = 0; i < 6; i++){ var ac = i === st; D.T(ctx, "" + (i + 1), X(i + 0.5), Bb + 13, {s:14, w:ac ? 900 : 700, c:ac ? "#1a5fa8" : D.MUT}); D.T(ctx, mob && i === 4 ? (exc ? "Na⁺" : "Cl⁻") : COU[i], X(i + 0.5), Bb + 30, {s:13, w:ac ? 800 : 600, c:ac ? "#1a5fa8" : D.MUT}); }
      var K = [], z; for (z = 0; z < s; z += 0.02) K.push([X(z), Y(-70 + vm(z))]); K.push([X(s), Y(vN)]); D.line(ctx, K, "#1a5fa8", 3); if (s > 4.33 && nr){ var zp = 4.33, yp = Y(-70 + A0); D.T(ctx, sg + pic + " mV", X(zp) - 10, yp + (A0 > 0 ? 12 : -2), {s:15, w:800, c:"#1a5fa8", a:"right", halo:true}); } D.dot(ctx, X(s), Y(vN), "#1a5fa8", 6.5); V.end();
      ro.set(0, (st + 1) + " / 6"); ro.set(1, D.fx(pr() * 100, 0) + " %"); ro.set(2, s >= 2.6 ? nr + " / 4" : "?"); ro.set(3, s >= 4.33 ? (nr ? D.nz(-70 + A0, 1) + " mV" : "−70 mV (rien libéré)") : "?");
      nt("Schéma très simplifié : amplitudes très exagérées (en vrai, une synapse entre deux neurones donne souvent moins de 1 mV), 9 molécules dessinées par vésicule au lieu de quelques milliers, distances non à l'échelle. " + (inh.value ? "Dégradation et recapture bloquées : le neurotransmetteur reste fixé, la réponse dure." : "La fente mesure environ 20 nm ; en vrai, le passage prend environ 0,5 à 1 ms.")); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (drag !== "t" && !arret){ var z = Math.floor(s + 1e-6), ns = s + dt / DUR[Math.min(5, z)]; if (auto.value){ s = ns; if (s >= 6){ s = 0; tire(); } } else s = Math.min(ns, z + 0.985); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c04-3d-synapse-chimique> */

})();
/* BIO3D-END:s_c04_synapse.js */
