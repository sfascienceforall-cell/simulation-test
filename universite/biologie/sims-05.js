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
/* Biologie BA1 · chapitre 5 : énergie et enzymes */

/* <v8 ub-c05-michaelis-menten> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : dix enzymes qui travaillent, l'équation de Michaelis-Menten et sa courbe ; une couleur par grandeur */
var M = D.M, H = 620, TAU = 6.283185307, SS = [5, 10, 20, 40, 80, 160], NO = [1.04, 0.97, 1.03, 0.96, 1.05, 0.98];
SFA.sim({
  id:"ub-c05-michaelis-menten", ch:"c05", tag:"Cinétique · classique",
  titre:"Michaelis-Menten : v, Vmax, Km et double inverse de Lineweaver-Burk",
  resume:"Dix enzymes qui captent le substrat, le transforment et le relâchent : quand toutes sont occupées, v plafonne à Vmax. Km est la concentration qui donne la moitié de Vmax.",
  but:"Glisse le point rouge sur la courbe (ou règle [S]) : la fraction d'enzymes occupées vaut [S]/(Km + [S]) et les produits (hexagones rouges) sortent au rythme v. Change ensuite [E], kcat et Km, puis bascule en double inverse.",
  aRetenir:"v = Vmax·[S]/(Km + [S]) avec Vmax = kcat·[E]. Quand [S] = Km, v = Vmax/2 : la moitié des enzymes sont occupées. Doubler [E] double Vmax mais ne change pas Km. Lineweaver-Burk : 1/v = (Km/Vmax)·(1/[S]) + 1/Vmax : droite d'ordonnée à l'origine 1/Vmax et d'abscisse à l'origine −1/Km. Efficacité catalytique : kcat/Km. Pont : chimie ch. 11 (cinétique).",
  piege:"Km n'est pas la vitesse maximale ni une mesure de « force » de l'enzyme : c'est la concentration de substrat pour laquelle v = Vmax/2. Dans le double inverse, les mesures à faible [S] (grand 1/[S]) pèsent trop sur l'ajustement : les erreurs sont déformées.",
  build:function(k, S){
    var B = S.bio, c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, ph = 0.03, G = {}, drag = false;
    var E = k.slider("Concentration d'enzyme [E]", 1, 100, 1, 10, "nmol/L", stop), kc = k.slider("kcat", 10, 1000, 10, 100, "s⁻¹", stop), Km = k.slider("Km", 1, 100, 1, 20, "µmol/L", stop), s = k.slider("Concentration de substrat [S]", 0, 200, 1, 20, "µmol/L", stop);
    var lb = k.toggle("Double inverse (Lineweaver-Burk)", false, stop), me = k.toggle("Mesures simulées (bruit 5 %)", false, stop);
    var demo = D.demo(k, function(){ kc.set(100); Km.set(20); me.set(false); ph = 0.03; drive(0); }), ro = k.readouts(["Vmax = kcat·[E]", "v à cette [S]", "Enzymes occupées v / Vmax", "kcat / Km"]), nt = D.note(k), v = {s:5, u:0, sm:5};
    function stop(){ demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ var d = t >= 22.5; v.s = d ? va(t, [[24.5, 10], [26, 40], [27.4, 20]]) : va(t, [[3.2, 5], [5.8, 20], [10, 20], [12.7, 180]]); v.u = d ? 0 : D.ease(D.u(t, 17, 18.5)); v.sm = d ? 200 : Math.max(v.s, 200 * D.ease(D.u(t, 13.6, 15))); s.set(Math.round(v.s)); E.set(t >= 17.7 && !d ? 20 : 10); lb.set(d); }
    var MI = [["À mi-vitesse, "], ["[S]", "VE"], [" = "], ["*K*_{m}", "OR"]];
    var TI = [[0, "Pourquoi la vitesse plafonne-t-elle ?"],
      [3.2, "On ajoute du substrat"],
      [6, MI, ["5 enzymes sur 10 sont occupées"]],
      [10, "Encore plus de substrat"],
      [12.8, [["La vitesse plafonne à "], ["*V*_{max}", "BL"]], ["9 enzymes sur 10 sont déjà occupées"]],
      [17, "Deux fois plus d'enzyme"],
      [18.5, [["Deux fois plus d'enzyme : "], ["*V*_{max} × 2", "BL"]], ["*K*_{m} ne change pas : toujours 20 µmol/L", "*K*_{m} ne change pas"]],
      [22.5, "En double inverse : une droite", ["elle coupe les axes en 1/*V*_{max} et en −1/*K*_{m}", "elle donne 1/*V*_{max} et −1/*K*_{m}"]]];
    /* ---- geste : le point rouge suit le pointeur ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 12 && p.x < A.R + 14 && p.y > A.T - 14 && p.y < A.B + 26; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; }
      if (type === "down" && h){ drag = true; stop(); } if (drag && (type === "down" || type === "drag")){ var x = A.ix(p.x); if (lb.value) x = x > 0.005 ? 1 / x : 200; s.set(D.clamp(Math.round(x), lb.value ? 1 : 0, 200)); } if (type === "up") drag = false; });
    /* trois chiffres significatifs, et le signe qui convient */
    function dec(x){ return x ? D.clamp(2 - Math.floor(Math.log10(Math.abs(x)) + 1e-9), 0, 6) : 0; } function f3(x){ return D.nz(x, dec(x)); } function sg(x){ return D.sg(x, dec(x)); }
    /* places des n enzymes : la grille qui donne les plus grandes */
    function lay(n, W){ var x0 = 24, w = W - 48, y0 = 170, h = 116, best = 0, nr = 1, r, P = [], i; for (r = 1; r <= 7; r++){ var z = Math.min(w / Math.ceil(n / r), h / r); if (z > best + 0.01){ best = z; nr = r; } } var nc = Math.ceil(n / nr);
      for (i = 0; i < n; i++){ var a = Math.floor(i / nc), m = a === nr - 1 ? n - nc * (nr - 1) : nc, b = i % nc; P.push([x0 + w * (b + 0.5 + (nc - m) / 2) / nc + (nr > 1 && m === nc && n <= 20 ? (a % 2 ? 1 : -1) * Math.min(9, best * 0.12) : 0), y0 + h * (a + 0.5) / nr]); } return {P:P, R:Math.min(25, best * 0.41)}; }
    function disque(ctx, x, y, r, col){ D.raw(ctx, function(){ D.disc(ctx, x, y, r, M.col(ctx, col)); }); }
    function hexa(ctx, x, y, r, a){ D.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, "RO"); ctx.beginPath(); for (var j = 0; j < 6; j++) ctx.lineTo(x + r * Math.cos(a + j * 1.0472), y + r * Math.sin(a + j * 1.0472)); ctx.closePath(); ctx.fill(); }); }
    /* enzyme au trait : un corps arrondi, avec un site actif à la forme du substrat */
    function enzyme(ctx, x, y, R, dir, occ){ D.raw(ctx, function(){ var d = R * 0.74, rho = R * 0.42, al = 0.383, be = 2.07, i, n = 46; ctx.save(); ctx.translate(x, y); ctx.rotate(dir); ctx.beginPath();
        for (i = 0; i <= n; i++){ var g = al + (TAU - 2 * al) * i / n, f = Math.sin((g - al) / (TAU - 2 * al) * Math.PI), q = R * (1 + f * (0.055 * Math.cos(3 * g + 0.6) + 0.045 * Math.cos(2 * g))); ctx[i ? "lineTo" : "moveTo"](q * Math.cos(g), q * Math.sin(g)); }
        ctx.arc(d, 0, rho, -(Math.PI - be), Math.PI - be, true); ctx.closePath(); ctx.fillStyle = M.col(ctx, M.pale(ctx, "EN", occ ? 0.80 : 1)); ctx.fill(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = D.clamp(R * 0.085, 1, 2); ctx.lineJoin = "round"; ctx.stroke(); ctx.restore(); }); }
    /* chemin libre depuis le site actif de l'enzyme i : longueur (en rayons) avant de toucher une autre enzyme, dans la direction a */
    function libre(L, i, a, x, y){ var R = L.R, l, j, N = L.P.length; for (l = 0.5; l < 2; l += 0.125){ var X = x + Math.cos(a) * R * l, Y = y + Math.sin(a) * R * l; for (j = 0; j < N; j++) if (j !== i && Math.hypot(X - L.P[j][0], Y - L.P[j][1]) < R * 1.52) return Math.max(0.5, l - 0.125); } return 2; }
    function sortie(L, i, dir, x, y){ var best = -1, a = 0; [-0.45, 0.45, -0.8, 0.8, -0.1, -1.15, 1.15].forEach(function(z){ var l = libre(L, i, dir + z, x, y); if (l > best + 0.06){ best = l; a = z; } }); return [dir + a, best]; }
    function scene(ctx, W, n, sv, th, u){ var L1 = lay(n, W), L = L1, i, T = 1.7 * Math.pow(100 / kc.value, 0.35) / Math.max(th, 1e-6), g = D.nice, occ = 0, pr = 1, Z = [];
      if (u > 0){ var L2 = lay(2 * n, W); L = {R:D.lerp(L1.R, L2.R, u), P:L2.P.map(function(q, j){ var o = L1.P[j % n]; return [D.lerp(o[0], q[0], u), D.lerp(o[1], q[1], u)]; })}; } var N = L.P.length, R = L.R;
      for (i = Math.max(1, Math.round(N * 0.62)); i < N + 3; i++){ var a = i, b = N; while (b){ var z = a % b; a = b; b = z; } if (a === 1){ pr = i; break; } }
      /* substrat libre : un point pour 2,5 µmol/L ; il contourne les enzymes */
      var nS = Math.round(sv / 2.5), W2 = W - 44; for (i = 0; i < nS; i++){ var x = 22 + W2 * ((i * 0.618034 + 0.13 + 0.022 * Math.sin(T0 * 0.5 + i * 1.9)) % 1), y = 164 + 124 * ((i * 0.754878 + 0.31 + 0.05 * Math.sin(T0 * 0.62 + i * 2.7) + 1) % 1); for (var j = 0; j < N; j++){ var dx = x - L.P[j][0], dy = y - L.P[j][1], dd = Math.hypot(dx, dy) || 1, m = R * 1.12 + 5; if (dd < m){ x = L.P[j][0] + dx / dd * m; y = L.P[j][1] + dy / dd * m; } } disque(ctx, D.clamp(x, 16, W - 16), D.clamp(y, 160, 292), 3.1, "VE"); }
      for (i = 0; i < N; i++){ var p = (i * pr % N / N + ph) % 1, on = p < th && th > 0, q = on ? p / th : 0, al = i >= n ? D.ease(2 * u - 1) : 1, dir = -1.5708 + 0.42 * Math.sin(i * 2.3 + 0.5) + 0.07 * Math.sin(T0 * 0.9 + i), ex = L.P[i][0] + Math.min(2.5, R * 0.1) * Math.sin(T0 * 0.8 + i * 2), ey = L.P[i][1] + Math.min(2.5, R * 0.1) * Math.cos(T0 * 0.7 + i * 1.7), cx = Math.cos(dir), cy = Math.sin(dir), rs = R * 0.36; if (on) occ++;
        ctx.save(); ctx.globalAlpha *= al; enzyme(ctx, ex, ey, R, dir, on); var sx = ex + cx * R * 0.74, sy = ey + cy * R * 0.74; if (on){ if (q < 0.72) disque(ctx, sx, sy, rs, "VE"); else hexa(ctx, sx, sy, rs * 1.06, dir); }
        /* arrivée du substrat, départ du produit */
        var ta = (1 - p) * T, tr = ((p - th + 1) % 1) * T; var ls = !on && ta < 0.6 ? Math.min(1.3, libre(L, i, dir + 0.7, sx, sy)) : 0, so = th > 0 && tr < 1.1 ? sortie(L, i, -1.5708 + 0.42 * Math.sin(i * 2.3 + 0.5), L.P[i][0] + cx * R * 0.74, L.P[i][1] + cy * R * 0.74) : null; if (!on && ta < 0.6 && sv > 0) Z.push(["s", sx + Math.cos(dir + 0.7) * R * ls * ta / 0.6, sy + Math.sin(dir + 0.7) * R * ls * ta / 0.6, rs, al * (1 - 0.5 * ta / 0.6)]); if (th > 0 && tr < 1.1 && !(on && q > 0.99)) Z.push(["p", sx + Math.cos(so[0]) * R * (0.5 + (so[1] - 0.5) * tr / 1.1), sy + Math.sin(so[0]) * R * (0.5 + (so[1] - 0.5) * tr / 1.1), rs, al * (1 - Math.pow(tr / 1.1, 2)), tr * 2]); ctx.restore(); }
      Z.forEach(function(z){ ctx.save(); ctx.globalAlpha *= z[4] * D.u(z[2], 150, 164); if (z[0] === "s") disque(ctx, z[1], z[2], z[3], "VE"); else hexa(ctx, z[1], z[2], z[3] * 1.06, z[5]); ctx.restore(); });
      return [occ, N]; }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, K = +Km.value, e0 = on ? 10 : +E.value, e = on ? 10 * (1 + v.u) : e0, Vm = kc.value * e / 1000, sv = on ? v.s : +s.value, th = sv / (K + sv), vv = Vm * th, inv = lb.value, f = function(x){ return Vm * x / (K + x); };
      M.page(ctx, W, H); var eg = Math.abs(sv - K) < 1e-9, pc = D.nz(th * 100, th > 0.985 || th < 0.05 ? 1 : 0);
      if (on) M.head(ctx, W, h[1], h[2], h[0] === 18.5 ? 1 : D.u(t, h[0], h[0] + 0.3));
      else if (eg) M.head(ctx, W, MI, ["la moitié des enzymes sont occupées, quelle que soit [E]", "la moitié des enzymes sont occupées"]);
      else M.head(ctx, W, sv ? [[pc + " %", "RO"], [" des enzymes occupées"]] : [["Sans substrat, "], ["*v* = 0", "RO"]], sv ? ["[S]/(*K*_{m} + [S])" + sg(th) + f3(th) + ", et *v* est la même fraction de *V*_{max}", "*v*" + sg(th) + f3(th) + " × *V*_{max}"] : "toutes les enzymes attendent");
      /* ---- équation : les lettres, puis les nombres ---- */
      var cs = ["[S]", "VE"], cK = ["*K*_{m}", "OR"], cV = ["*V*_{max}", "BL"], nS = D.nz(sv, 0), nV = f3(Vm), L;
      if (inv) L = [{f:["1", ["*v*", "RO"]]}, " = ", {f:[cK, cV]}, " × ", {f:["1", cs]}, " + ", {f:["1", cV]}];
      else { L = [["*v*", "RO"], " = ", {f:[[cV, [" × [S]", "VE"]], [cK, " + ", cs]]}]; if (!mob) L = L.concat([" = ", {f:[[[nV, "BL"], [" × " + nS, "VE"]], [[D.nz(K, 0), "OR"], " + ", [nS, "VE"]]]}]); L = L.concat([sg(vv), [f3(vv), "RO"]]); }
      M.eq(ctx, L, W / 2, 113, {s:mob ? 31 : 32, mx:W - (mob ? 40 : 64)});
      /* ---- les enzymes au travail ---- */
      var oc = scene(ctx, W, e0, sv, th, on ? v.u : 0), np = oc[0] > 1 ? "s" : ""; M.T(ctx, M.pick(ctx, [oc[0] + " enzyme" + np + " occupée" + np + " sur " + oc[1] + ", les produits sortent au rythme *v*", oc[0] + " enzyme" + np + " occupée" + np + " sur " + oc[1]], 16, "i", W - 40), W / 2, 306, {s:16, st:"i", a:"center"});
      /* ---- la courbe, ou la droite du double inverse ---- */
      var box = {L:mob ? 52 : 62, R:W - 34, T:346, B:528}, A, mes = SS.map(function(x, i){ return [x, f(x) * NO[i]]; }), dk = D.dk(ctx), pul = T0, part = function(o, fx){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= o; fx(); ctx.restore(); } };
      if (!inv){ var y1 = Vm * 1.2, st = D.nice(y1 / 5), yt = [], y; for (y = st; y < y1 * 0.97; y += st) yt.push([y, D.nz(y, 6)]);
        A = M.axes(ctx, {L:box.L, R:box.R, T:box.T, B:box.B, x0:0, x1:200, y0:0, y1:y1, quad:true, xt:[50, 100, 150, 200].map(function(z){ return [z, String(z)]; }), yt:yt, ny:"*v* (µmol/L/s)"});
        if (on && v.u > 0){ M.courbe(ctx, function(x){ return x / (K + x); }, A, 0, 200, M.pale(ctx, "EN", 0.55), 1.6, [3, 4]); part(v.u, function(){ M.T(ctx, "[E] = 10 nmol/L", A.X(112), A.Y(112 / 132) + 18, {s:14.5, c:"GR", a:"center"}); M.T(ctx, "[E] = 20 nmol/L", A.X(112), A.Y(Vm * 112 / 132) + 21, {s:14.5, a:"center"}); }); }
        part(on ? D.u(t, 12.8, 13.4) : 1, function(){ M.line(ctx, [[A.L, A.Y(Vm)], [A.R, A.Y(Vm)]], "BL", 1.6, [7, 5]); M.T(ctx, "*V*_{max}" + sg(Vm) + nV, A.R, A.Y(Vm) - 13, {s:17, c:"BL", a:"right"}); });
        M.courbe(ctx, f, A, 0, on ? v.sm : 200, "EN", 3); var X = A.X(sv), Y = A.Y(vv);
        if (!eg) M.line(ctx, [[X, Y], [X, A.B]], "VE", 1.6, [4, 4]); part(on ? D.u(t, 6, 6.5) : 1, function(){ var xk = A.X(K), yk = A.Y(Vm / 2), gk = xk + 180 > A.R; M.line(ctx, [[A.L, yk], [xk, yk]], "BL", 1.6, [4, 4]); M.line(ctx, [[xk, yk], [xk, A.B]], "OR", 2.4); M.T(ctx, "*V*_{max}/2", xk + 15, yk + 5 + K / 12, {s:16, c:"BL", fond:X > xk + 10 && X < xk + 64}); M.T(ctx, "*K*_{m} = " + D.nz(K, 0), gk ? xk - 7 : xk + 7, A.B - 17, {s:17, c:"OR", fond:1, a:gk ? "right" : "left"}); if (!eg) M.pt(ctx, xk, yk, "OR", 4); }); 
        if (me.value) mes.forEach(function(q){ M.cercle(ctx, A.X(q[0]), A.Y(q[1]), 4.5, "EN", 1.8, true); });
        M.line(ctx, [[A.L, A.B], [X, A.B]], "VE", 4); if (!eg) M.line(ctx, [[A.L, Y], [X, Y]], "RO", 1.6, [4, 4]); M.T(ctx, "[S] (µmol/L)", A.R + 12, A.B - 15, {s:17, a:"right", fond:1}); M.poi(ctx, X, Y, "RO", 8, pul); M.T(ctx, "[S] = " + nS, D.clamp(X, A.L + 24, A.R - 24), A.B + 34, {s:17, c:"VE", a:"center"}); }
      else { var xm = Math.max(4 / K, 0.22), x0 = -Math.max(1.5 / K, 0.29 * xm), iv = 1 / Vm, ym = 1.12 * (K * xm + 1) * iv, sx = D.nice((xm - x0) / 6), sy = D.nice(ym / 5), xt = [], yt2 = [], i; for (i = Math.ceil(x0 / sx); i * sx <= xm; i++) if (i && Math.abs(i * sx + 1 / K) > (xm - x0) * 0.13) xt.push([i * sx, D.nz(i * sx, 4)]); for (i = 1; i * sy < ym * 0.97; i++) if (Math.abs(i * sy - iv) > ym * 0.09) yt2.push([i * sy, D.nz(i * sy, 6)]);
        A = M.axes(ctx, {L:box.L - 24, R:box.R, T:box.T, B:box.B, x0:x0, x1:xm, y0:-0.3 * iv, y1:ym, quad:true, xt:xt, yt:yt2, ny:"1/*v* (s·L/µmol)"}); var g = function(x){ return (K / Vm) * x + iv; }, xa = Math.max(x0, -1.25 / K), q = on ? D.ease(D.u(t, 22.6, 24.1)) : 1;
        M.courbe(ctx, g, A, xa, D.lerp(xa, xm, q), "EN", 3); M.pt(ctx, A.X(-1 / K), A.Y(0), "OR", 6); M.T(ctx, "−1/*K*_{m}", A.X(-1 / K), A.Y(0) + 20, {s:17, c:"OR", a:"center"}); if (!on || t > 23.1){ M.pt(ctx, A.X(0), A.Y(iv), "BL", 6); M.T(ctx, mob ? "1/*V*_{max}" : "1/*V*_{max}" + sg(iv) + f3(iv), A.X(0) - 12, A.Y(iv) - 11, {s:17, c:"BL", a:"right"}); }
        if (me.value) mes.forEach(function(m){ if (1 / m[0] <= xm) M.cercle(ctx, A.X(1 / m[0]), A.Y(1 / m[1]), 4.5, "EN", 1.8, true); });
        if (sv > 0 && 1 / sv <= xm && q > 0.98){ var X2 = A.X(1 / sv), Y2 = A.Y(1 / vv); M.line(ctx, [[X2, Y2], [X2, A.Y(0)]], "VE", 1.6, [4, 4]); M.T(ctx, "1/[S] (L/µmol)", A.R + 12, A.Y(0) - 15, {s:17, a:"right", fond:1}); M.poi(ctx, X2, Y2, "RO", 8, pul); M.T(ctx, "[S] = " + nS, D.clamp(X2, A.X(0) + 30, A.R - 24), A.Y(0) + 38, {s:17, c:"VE", a:"center"}); } else M.T(ctx, "1/[S] (L/µmol)", A.R + 12, A.Y(0) - 15, {s:17, a:"right"}); }
      G.A = A;
      M.leg(ctx, W, H - 24, [["*v* : vitesse", "RO"], ["[S] : substrat", "VE"], ["*V*_{max} : plafond", "BL"]], mob ? 14.5 : 15.5); V.end();
      /* cases et note */
      ro.set(0, D.nz(Vm, 3) + " µmol/L/s"); ro.set(1, D.nz(vv, Vm < 0.1 ? 4 : 3) + " µmol/L/s"); ro.set(2, pc + " %"); ro.set(3, B.sci(kc.value / (K * 1e-6), 2) + " L/mol/s");
      var n = mes.length, sx1 = 0, sy1 = 0, sxx = 0, sxy = 0; mes.forEach(function(p){ var x = 1 / p[0], y = 1 / p[1]; sx1 += x; sy1 += y; sxx += x * x; sxy += x * y; }); var sl = (n * sxy - sx1 * sy1) / (n * sxx - sx1 * sx1), ic = (sy1 - sl * sx1) / n;
      nt((me.value ? "Six mesures simulées (cercles), bruit de 5 %. L'ajustement du double inverse donne Km ≈ " + f3(sl / ic) + " µmol/L et Vmax ≈ " + f3(1 / ic) + " µmol/L/s. " : "") + "Une enzyme dessinée = 1 nmol/L ; un point vert = 2,5 µmol/L de substrat (il y en a bien plus que d'enzymes). Cycles fortement ralentis : en vrai, chaque enzyme saturée fait kcat = " + D.fx(+kc.value, 0) + " tours par seconde.", ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; ph = 0.03; } drive(demo.t); } var sv = demo.on ? v.s : +s.value; ph = (ph + dt * sv / (+Km.value + sv) / (1.7 * Math.pow(100 / kc.value, 0.35))) % 1; render(); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c05-michaelis-menten> */

/* <v8 ub-c05-inhibition-enzymatique> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma plat animé » : une seule grande enzyme, son emploi du temps (libre, au travail, bloquée) et la courbe v([S]) ou le double inverse */
var H = 620, TAU = 6.283185307, TC = 6, TH = -0.62, GA = 3.42, LIB = "#8b9ab0";
SFA.sim({
  id:"ub-c05-inhibition-enzymatique", ch:"c05", tag:"Inhibition · lecture des graphiques",
  titre:"Inhibition enzymatique : Km et Vmax apparents, double inverse",
  resume:"Une grande enzyme qui coupe son substrat, et un inhibiteur qui bouche son site actif ou l'éteint à distance : regarde le temps perdu, puis la signature sur la courbe et dans le double inverse.",
  but:"Choisis le type d'inhibition (ou touche le site actif ou le site allostérique de l'enzyme), puis glisse le point de la courbe pour changer [S]. La bande montre la part du temps où l'enzyme est libre, au travail ou bloquée : la part « au travail » vaut v/Vmax. Bascule en double inverse pour reconnaître la signature.",
  aRetenir:"Avec α = 1 + [I]/Ki : compétitive : Vmax inchangé, Km apparent = α·Km (droites qui se croisent sur l'axe des 1/v). Non compétitive pure : Vmax apparent = Vmax/α, Km inchangé (droites qui se croisent sur l'axe des 1/[S]). Incompétitive : Vmax/α et Km/α (droites parallèles). Un compétiteur peut être surmonté en augmentant [S] ; pas un non compétitif.",
  piege:"Dans le double inverse, « droites parallèles » = incompétitive ; « même ordonnée à l'origine » = compétitive ; « même abscisse à l'origine » = non compétitive. Ne pas confondre Ki (affinité de l'inhibiteur) et Km (affinité du substrat).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 30, T0 = 0, ph = 0, G = {}, drag = false, gris = 0, v = {s:40, i:0, m:0};
    var ty = k.seg("Type d'inhibition", [["comp", "Compétitive"], ["nonc", "Non compétitive"], ["inc", "Incompétitive"]], "comp", stop);
    var I = k.slider("[I]", 0, 100, 1, 20, "µmol/L", function(){ stop("i"); }), Ki = k.slider("Ki", 2, 50, 1, 10, "µmol/L", stop), Km = k.slider("Km (sans inhibiteur)", 1, 100, 1, 20, "µmol/L", stop), s = k.slider("Concentration de substrat [S]", 1, 200, 1, 40, "µmol/L", stop), lb = k.toggle("Double inverse (Lineweaver-Burk)", false, stop);
    var demo = D.demo(k, function(){ Ki.set(10); Km.set(20); lb.set(false); drive(0); }), ro = k.readouts(["α = 1 + [I]/Ki", "Vmax apparent (Vmax = 1)", "Km apparent", "Inhibition à cette [S]"]), nt = D.note(k);
    function stop(q){ if (!demo.on) return; demo.stop(); if (q !== "i" && v.i < 19.5) I.set(20); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* avance du cycle pendant la démo : l'intrus arrive avec son titre et reste en place presque toute la scène (le temps y est ralenti, la bande garde les vraies proportions) */
    var PH = [[0, .7933], [3.4, 1.36], [3.7, 1.4], [8.4, 1.8], [11.2, 2.6], [15.4, 3.06], [15.8, 3.0955], [20.2, 3.66], [24.6, 4.25], [30, 4.68]];
    function drive(t){ var i = 1; while (i < PH.length - 1 && t > PH[i][0]) i++; ph = D.lerp(PH[i - 1][1], PH[i][1], D.u(t, PH[i - 1][0], PH[i][0])) % 1; v.i = va(t, [[3.4, 0], [3.7, 20]]); v.s = va(t, [[8.4, 40], [10.6, 200]]); v.m = va(t, [[15.4, 0], [15.8, 1]]); s.set(Math.round(v.s)); I.set(Math.round(v.i)); ty.set(t < 15.4 ? "comp" : "nonc"); }
    var TI = [[0, "Comment freine-t-on une enzyme ?", ""],
      [3.4, [["Un intrus", D.OTX], [" prend la place"]], ["la vitesse tombe de 67 % à 40 %"]],
      [8.4, [["On ajoute du "], ["substrat", D.GREEN]], ["substrat : ce que l'enzyme transforme"]],
      [11.2, [["Le substrat", D.GREEN], [" reprend sa place"]], ["l'enzyme travaille de nouveau 77 % du temps", "elle travaille de nouveau 77 % du temps"]],
      [15.4, [["Un autre intrus", D.OTX], [" l'éteint à distance"]], ["il se fixe loin du site actif"]],
      [20.2, [["Le plafond est "], ["divisé par 3", D.OTX]], ["même avec beaucoup de substrat : 33 %"]],
      [24.6, [["On bouche son site, ou on l'éteint"]], ["seul le bouchon cède si on ajoute du substrat"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 12 && p.x < A.R + 14 && p.y > A.T - 12 && p.y < A.B + 22, a = G.a && Math.hypot(p.x - G.a[0], p.y - G.a[1]) < 30, b = G.b && Math.hypot(p.x - G.b[0], p.y - G.b[1]) < 28; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : a || b ? "pointer" : "default"; return; }
      if (type === "down"){ drag = h; if (a || b){ stop(); ty.set(a ? "comp" : ty.value === "nonc" ? "inc" : "nonc"); if (+I.value < 1) I.set(20); } if (h) stop(); } if (drag && (type === "down" || type === "drag")){ var x = A.ix(p.x); if (lb.value) x = x > 0.005 ? 1 / x : 200; s.set(D.clamp(Math.round(x), 1, 200)); } if (type === "up") drag = false; });
    /* fractions d'équilibre ; m = 0 compétitive, 1 non compétitive (transition de la démo) */
    function fr(tp, sv, iv, m){ var x = sv / Km.value, i = iv / Ki.value, ei = tp === "inc" ? 0 : i, esi = tp === "comp" ? 0 : x * i; if (m != null){ ei = i; esi = x * i * m; } var z = 1 + x + ei + esi; return {E:1 / z, ES:x / z, EI:ei / z, ESI:esi / z}; }
    /* emploi du temps d'un cycle : autant de coupures que le temps « au travail » en permet */
    function plan(F){ var N = D.clamp(Math.round(F.ES * TC / 0.75), 1, 9), mid = Math.floor((N - 1) / 2), L = [], t = 0, i; function add(st, d, P){ if (d > 1e-4){ L.push({st:st, a:t, b:t + d, P:P}); t += d; } } for (i = 0; i < N; i++){ add("E", F.E / N); if (i === mid && F.ESI > 1e-4){ add("ES", F.ES / N / 2); add("ESI", F.ESI); add("ES", F.ES / N / 2, 1); } else add("ES", F.ES / N, 1); if (i === mid) add("EI", F.EI); } return L; }
    /* ---- dessins ---- */
    function corps(ctx, R, rho, d){ var i, n = 90, al = 0.383, be = 2.07, d2 = 0.93 * R, r2 = 0.24 * R, de = 0.239, x2 = d2 * Math.cos(GA), y2 = d2 * Math.sin(GA), fait = 0; ctx.beginPath();
      for (i = 0; i <= n; i++){ var g = al + (TAU - 2 * al) * i / n; if (g > GA - de && g < GA + de){ if (!fait){ fait = 1; ctx.lineTo(R * Math.cos(GA - de), R * Math.sin(GA - de)); var a0 = Math.atan2(R * Math.sin(GA - de) - y2, R * Math.cos(GA - de) - x2), a1 = Math.atan2(R * Math.sin(GA + de) - y2, R * Math.cos(GA + de) - x2); ctx.arc(x2, y2, r2, a0, a1, true); } continue; }
        var f = Math.sin((g - al) / (TAU - 2 * al) * Math.PI) * (1 - Math.exp(-Math.pow((g - GA) / 0.42, 2))), q = R * (1 + f * (0.075 * Math.cos(3 * g + 0.6) + 0.055 * Math.cos(2 * g))); ctx.lineTo(q * Math.cos(g), q * Math.sin(g)); }
      ctx.arc(d, 0, rho, -(Math.PI - be), Math.PI - be, true); ctx.closePath(); }
    /* substrat : un disque en deux moitiés soudées ; e = écart des moitiés (après la coupure) */
    function sub(ctx, x, y, r, a, e, al){ ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; ctx.translate(x, y); ctx.rotate(a); [-1, 1].forEach(function(z){ ctx.beginPath(); ctx.arc(z * (e || 0), 0, r, z > 0 ? -1.5708 : 1.5708, z > 0 ? 1.5708 : 4.7124); ctx.closePath(); ctx.fillStyle = z > 0 ? D.GREEN : "#3ba37f"; ctx.fill(); }); if (!e){ ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = Math.max(1, r * 0.09); ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke(); } ctx.restore(); }
    /* inhibiteur : un bouchon, tête ronde et queue carrée tournée vers l'extérieur (direction a) */
    function inh(ctx, x, y, r, a, al){ ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; ctx.translate(x, y); ctx.rotate(a); D.rr(ctx, r * 0.15, -r * 0.55, r * 1.45, r * 1.1, r * 0.25); ctx.fillStyle = "#b96a0c"; ctx.fill(); D.disc(ctx, 0, 0, r, D.ORANGE); ctx.restore(); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, tp = ty.value, sv = on ? v.s : +s.value, iv = on ? v.i : +I.value, K = +Km.value, al = 1 + iv / Ki.value, m = on ? v.m : null, F = fr(tp, sv, iv, m), i, W2 = W / 2;
      var v0 = sv / (K + sv), v1 = F.ES, Va = on ? 1 / (1 + (al - 1) * v.m) : tp === "comp" ? 1 : 1 / al, Ka = on ? K * al / (1 + (al - 1) * v.m) : tp === "comp" ? K * al : tp === "nonc" ? K : K / al, pc = function(z){ return Math.round(z * 100); }, pl = plan(F), u = ph % 1, cur = pl[pl.length - 1]; pl.forEach(function(q){ if (u >= q.a && u < q.b) cur = q; });
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, iv > 0 ? [["Vitesse : "], [pc(v1) + " %", D.OTX], [" au lieu de "], [pc(v0) + " %", D.BLUE]] : [["Vitesse : "], [pc(v0) + " %", D.BLUE], [" du maximum"]], iv <= 0 ? "aucun inhibiteur : règle [I] pour freiner l'enzyme" : tp === "comp" ? ["le bouchon prend la place du substrat : il faut " + D.nz(al, 2) + " fois plus de substrat", "il faut " + D.nz(al, 2) + " fois plus de substrat"] : tp === "nonc" ? ["fixé loin du site actif : le plafond est divisé par " + D.nz(al, 2), "le plafond est divisé par " + D.nz(al, 2)] : ["il ne se fixe que si le substrat est là : K_{m} et V_{max} divisés par " + D.nz(al, 2), "K_{m} et V_{max} divisés par " + D.nz(al, 2)]);
      /* ---- la grande enzyme ---- */
      var R = mob ? 82 : 88, cx = W2 - 6, cy = 212, rho = R * 0.42, dd = R * 0.74, blo = cur.st === "EI" || cur.st === "ESI"; gris += ((blo ? 1 : 0) - gris) * Math.min(1, dt * 9 + (dt ? 0 : 1)); var ang = TH + 0.03 * Math.sin(T0 * 0.9), P0 = [cx + Math.cos(ang) * dd, cy + Math.sin(ang) * dd], dg = ang + GA, P2 = [cx + Math.cos(dg) * R * 0.93, cy + Math.sin(dg) * R * 0.93], comp = on ? v.m < 0.5 : tp === "comp"; G.a = P0; G.b = P2;
      /* molécules libres : 1 dessin pour 10 µmol/L, autour de l'enzyme */
      function libre(j, g){ for (var z = 0, n = 0; z < 300; z++){ var x = 24 + (W - 48) * ((z * 0.618034 + 0.11 + g * 0.43) % 1), y = 106 + 210 * ((z * 0.754878 + 0.37 + g * 0.19) % 1); if (Math.hypot(x - cx, y - cy) < R * 1.36 || Math.hypot(x - P0[0], y - P0[1]) < R * 0.82 || (Math.abs(x - cx) < 74 && y > 300) || (g ? 0 : x > W - 104 && y < 122)) continue; if (n++ === j) return [x + 5 * Math.sin(T0 * 0.8 + z * 1.7), y + 5 * Math.cos(T0 * 0.7 + z * 2.3)]; } return [-50, -50]; }
      var nS = sv / 10, nI = iv / 10; for (i = 0; i < nS; i++){ var p = libre(i * 2, 0); sub(ctx, p[0], p[1], 8, i * 1.3 + T0 * 0.3, 0, 0.9 * D.clamp(nS - i, 0, 1)); } for (i = 0; i < nI; i++){ p = libre(i * 2 + 1, 0); inh(ctx, p[0], p[1], 7, i * 2.1 + T0 * 0.25, D.clamp(nI - i, 0, 1)); }
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); var col = D.mix("#3d74b4", "#8792a3", gris); D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = D.dk(ctx) ? "rgba(0,0,0,.5)" : "rgba(20,45,85,.26)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; corps(ctx, R, rho, dd); ctx.fillStyle = col; ctx.fill(); ctx.restore(); corps(ctx, R, rho, dd); ctx.fillStyle = D.rad(ctx, -R * 0.2 * Math.cos(ang) - R * 0.35 * -Math.sin(-ang), -R * 0.35, R * 0.1, R * 1.5, [[0, D.shade(D.mix("#3d74b4", "#8792a3", gris), 0.22)], [0.6, col], [1, D.shade(col, -0.2)]]); ctx.fill(); ctx.strokeStyle = D.shade(col, -0.34); ctx.lineWidth = 2; ctx.stroke(); }); ctx.restore();
      /* ---- arrivées, départs, liaisons : tout vient de la phase ---- */
      function dans(a){ return ((u - a) % 1 + 1) % 1 * TC; } function avant(a){ return ((a - u) % 1 + 1) % 1 * TC; }
      var ox = Math.cos(ang), oy = Math.sin(ang), is = comp ? P0 : P2, ia = comp ? ang : dg, ir = comp ? rho * 0.93 : R * 0.22, qx = Math.cos(ia), qy = Math.sin(ia);
      pl.forEach(function(q){ if (q.P){ var d = dans(q.b), a1; if (d < 0.9){ a1 = 1 - Math.pow(d / 0.9, 2); var zo = D.lerp(1, 0.36, D.ease(d / 0.6)); [-1, 1].forEach(function(z){ var an = ang + z * 0.75, L = 4 + 92 * d / 0.9; ctx.save(); ctx.globalAlpha *= a1; ctx.translate(P0[0] + Math.cos(an) * L, P0[1] + Math.sin(an) * L); ctx.rotate(ang + z * d * 0.8); ctx.beginPath(); ctx.arc(0, 0, rho * 0.93 * zo, z > 0 ? -1.5708 : 1.5708, z > 0 ? 1.5708 : 4.7124); ctx.closePath(); ctx.fillStyle = z > 0 ? D.GREEN : "#3ba37f"; ctx.fill(); ctx.restore(); }); } } });
      if (cur.st === "ES" || cur.st === "ESI"){ var w = cur.P ? D.u(u, cur.a + (cur.b - cur.a) * 0.55, cur.b) : 0; if (cur.P && w > 0) D.raw(ctx, function(){ D.disc(ctx, P0[0], P0[1], rho * (1 + 0.55 * w), "rgba(255,214,90," + (0.42 * Math.sin(w * Math.PI)).toFixed(3) + ")"); }); sub(ctx, P0[0], P0[1], rho * 0.93, ang + 1.5708 * 0, w > 0.55 ? (w - 0.55) * 9 : 0); }
      if (blo) inh(ctx, is[0], is[1], ir, ia);
      pl.forEach(function(q, j){ var pv = pl[(j + pl.length - 1) % pl.length], nx = pl[(j + 1) % pl.length], d;
        if (q.st === "ES" && (pv.st === "E" || pv.st === "EI")){ d = avant(q.a); if (d < 0.35 && cur.st === "E"){ var e = d / 0.35; sub(ctx, P0[0] + (ox * 0.8 + oy * 0.6) * 58 * e, P0[1] + (oy * 0.8 - ox * 0.6) * 58 * e, rho * 0.93 * (1 - 0.62 * e), ang + e, 0, 1 - e * 0.5); } }
        if ((q.st === "EI" || q.st === "ESI") && iv > 0){ if (pv.st !== "EI" && pv.st !== "ESI"){ d = avant(q.a); if (d < 0.4 && d < (pv.b - pv.a) * TC + 0.05){ e = d / 0.4; inh(ctx, is[0] + qx * 62 * e, is[1] + qy * 62 * e, ir * (1 - 0.5 * e), ia, 1 - e * 0.6); } } if (nx.st !== "EI" && nx.st !== "ESI"){ d = dans(q.b); if (d < 0.5){ e = d / 0.5; inh(ctx, is[0] + qx * 62 * e, is[1] + qy * 62 * e, ir * (1 - 0.5 * e), ia, 1 - e); } } } });
      var et = blo ? "bloquée" : cur.st === "ES" ? "au travail" : "libre"; D.raw(ctx, function(){ D.T(ctx, et, cx + 7, cy + 27, {s:19, w:800, c:"#ffffff"}); });
      if (!on){ var zz = comp ? P2 : P0; D.appel(ctx, zz[0], zz[1], comp ? R * 0.24 : rho, D.ORANGE, T0); }
      /* ---- emploi du temps ---- */
      var bx = 24, bw = W - 48, by = 338, CO = {E:LIB, ES:D.GREEN, EI:D.ORANGE, ESI:D.ORANGE}; ctx.save(); D.rr(ctx, bx, by, bw, 17, 8.5); ctx.clip(); pl.forEach(function(q){ ctx.fillStyle = CO[q.st]; ctx.fillRect(bx + q.a * bw, by, (q.b - q.a) * bw + 0.6, 17); }); ctx.restore(); var xc = bx + u * bw; D.raw(ctx, function(){ D.rr(ctx, xc - 3.5, by - 5, 7, 27, 3.5); ctx.fillStyle = "#ffffff"; ctx.fill(); }); ctx.strokeStyle = D.INK; ctx.lineWidth = 2; D.rr(ctx, xc - 3.5, by - 5, 7, 27, 3.5); ctx.stroke();
      var pL = pc(F.E), pT = pc(F.ES), pB = Math.max(0, 100 - pL - pT), st = mob ? 13.5 : 15, SG = [["libre " + pL + " %", D.MUT], ["      "], ["au travail " + pT + " %", D.GREEN], ["      "], ["bloquée " + pB + " %", D.OTX]]; if (iv <= 0) SG.length = 3; D.seg(ctx, SG, W2, 372, st, "center");
      /* ---- courbe ou double inverse ---- */
      var cY = 388, A, box = {L:60, R:lb.value ? W - 30 : W - 62, T:cY + 30, B:H - 40}; D.card(ctx, 10, cY, W - 20, H - cY - 10);
      var ff = function(x){ return x / (K + x); }, fi = function(x){ return Va * x / (Ka + x); }, dr = function(f, x0, x1, co, w2, da){ var P = [], j, x, y; for (j = 0; j <= 120; j++){ x = x0 + (x1 - x0) * j / 120; y = f(x); P.push([A.X(x), D.clamp(A.Y(y), A.T - 2, A.B + 2)]); } D.line(ctx, P, co, w2, da); }, Y0, Y1, X;
      if (!lb.value){ A = D.plot(ctx, {L:box.L, R:box.R, T:box.T, B:box.B, x0:0, x1:210, y0:0, y1:1.08, xt:[50, 100, 150, 200].map(function(z){ return [z, String(z)]; }), yt:[[0, "0"], [0.25, null], [0.5, "50 %"], [0.75, null], [1, "100 %"]]});
        D.T(ctx, mob ? "vitesse (% du max)" : "vitesse (% du maximum)", A.L - 36, cY + 15, {s:13.5, a:"left", c:D.MUT}); D.T(ctx, "[S] (µmol/L)", A.R, A.B + 27, {s:13.5, a:"right", c:D.MUT});
        if (on && t > 24.6) dr(function(x){ return x / (K * al + x); }, 0, 210, "#eab676", 2.4, [6, 4]);
        if (Va < 0.99 && iv > 0) D.line(ctx, [[A.L, A.Y(Va)], [A.R, A.Y(Va)]], "#eab676", 1.5, [5, 4]); if (Va < 0.99 && iv > 0 && (!on || (t > 20.2 && t < 24.6))) D.T(ctx, "plafond " + pc(Va) + " %", A.X(on || sv >= 190 ? 112 : sv > 90 ? 55 : 150), A.Y(Va) - 11, {s:14, w:800, c:D.OTX, halo:true});
        X = A.X(sv); Y0 = A.Y(v0); Y1 = A.Y(v1); D.line(ctx, [[X, A.T], [X, A.B]], "#9fb0c6", 1.2, [3, 4]); dr(ff, 0, 210, D.BLUE, 3); if (iv > 0) dr(fi, 0, 210, D.ORANGE, 3.4);
        /* Km, lus à mi-plafond */
        if (!on){ var dr2 = X > A.R - 70, y1t = A.B - Y1 < 50 ? Y1 - 14 : Y1 + 15, BX = [[X - 10, Y0 - 10, X + 10, Y0 + 10]]; if (X - A.L <= 46) BX.push([X + 10, Y0 - 5, X + 52, Y0 + 13]); if (iv > 0) BX.push([X - 10, Y1 - 10, X + 10, Y1 + 10], [X + 12, y1t - 9, X + 55, y1t + 9]);
          [[K, 0.5, D.BLUE, "K_{m} " + D.nz(K, 0)], [Ka, Va / 2, D.OTX, "K_{m} app. " + D.nz(Ka, 1)]].forEach(function(z, j){ if (z[0] > 205 || (j && (iv <= 0 || Math.abs(Ka - K) < 0.01))) return; var xk = A.X(z[0]), dx = xk > A.R - 90; D.line(ctx, [[xk, A.Y(z[1])], [xk, A.B]], z[2], 1.5, [4, 4]); D.disc(ctx, xk, A.Y(z[1]), 4, z[2]); var tw = D.tw(ctx, z[3], 13.5, 800), xt0 = dx ? xk - 6 - tw : xk + 6, ty0 = A.B - 11 - j * 17; if (!BX.some(function(b){ return xt0 < b[2] && xt0 + tw > b[0] && ty0 - 8 < b[3] && ty0 + 10 > b[1]; })) D.T(ctx, z[3], xk + (dx ? -6 : 6), ty0, {s:13.5, w:800, c:z[2], a:dx ? "right" : "left", halo:true}); }); }
        if (iv > 0 && Y1 - Y0 > 26) D.arrow(ctx, X, Y0 + 9, X, Y1 - 10, D.OTX, 2.6, 9); var bout2 = X > A.R - 90, ec = Math.max(0, 19 - (Y1 - Y0)) / 2; /* au bout des courbes, les deux valeurs se rangent à droite */ D.dot(ctx, X, Y0, D.BLUE, 6.5); if (bout2) D.T(ctx, pc(v0) + " %", X + 19, Y0 - (iv > 0 ? ec : 0), {s:15, w:800, c:D.BLUE, a:"left", halo:true}); else if (X - A.L > 46) D.T(ctx, pc(v0) + " %", X - 7, Math.max(A.T + 1, Y0 - 14), {s:15, w:800, c:D.BLUE, a:"right", halo:true}); else D.T(ctx, pc(v0) + " %", X + 12, Y0 + 4, {s:15, w:800, c:D.BLUE, a:"left", halo:true});
        if (iv > 0){ D.dot(ctx, X, Y1, D.ORANGE, 7.5); D.appel(ctx, X, Y1, 8, D.ORANGE, T0); if (Y1 - Y0 > 15) D.T(ctx, pc(v1) + " %", X + (bout2 ? 19 : 14), bout2 ? Y1 + ec : A.B - Y1 < 50 ? Y1 - 14 : Y1 + 15, {s:15, w:800, c:D.OTX, a:"left", halo:true}); } else D.appel(ctx, X, Y0, 8, D.BLUE, T0);
        if (on && t > 24.6){ D.T(ctx, "site bouché", A.X(112), A.Y(112 / (K * al + 112)) + 20, {s:14, w:800, c:D.OTX, halo:true}); D.T(ctx, "éteinte", A.X(112), A.Y(Va * 112 / (K + 112)) + 17, {s:14, w:800, c:D.OTX, halo:true}); } }
      else { var m0 = Math.min(K, Ka), xm = Math.max(4 / m0, 1.1 / sv, 0.1), x0 = -1.45 / m0, yc = Math.max(K * xm + 1, (Ka * xm + 1) / Va), ym = Math.min(yc * 1.06, 60), sx = D.nice((xm - x0) / 6), sy = D.nice(ym / 4), xt = [], yt = []; for (i = Math.ceil(x0 / sx); i * sx <= xm; i++) xt.push([i * sx, i % 2 && xm - x0 > sx * 6.5 ? null : D.nz(i * sx, 3)]); for (i = 0; i * sy <= ym; i++) yt.push([i * sy, D.nz(i * sy, 2)]);
        A = D.plot(ctx, {L:box.L - 8, R:box.R, T:box.T, B:box.B, x0:x0, x1:xm, y0:-0.06 * ym, y1:ym, xt:xt, yt:yt}); D.T(ctx, "V_{max} / *v*".replace(/\*/g, ""), A.L - 26, cY + 15, {s:13.5, a:"left", c:D.MUT}); D.T(ctx, "1/[S] (L/µmol)", A.R, A.B + 27, {s:13.5, a:"right", c:D.MUT}); D.line(ctx, [[A.X(0), A.T], [A.X(0), A.B]], "#8a97aa", 1.4); D.line(ctx, [[A.L, A.Y(0)], [A.R, A.Y(0)]], "#8a97aa", 1.4);
        var g0 = function(x){ return K * x + 1; }, g1 = function(x){ return (Ka * x + 1) / Va; }, bout = function(g, pen, co, w2){ var xa = Math.max(x0, -1 / pen), xb = Math.min(xm, (ym - g(0)) / (g(1) - g(0))); D.line(ctx, [[A.X(xa), A.Y(g(xa))], [A.X(xb), A.Y(g(xb))]], co, w2); }; bout(g0, K, D.BLUE, 3); if (iv > 0) bout(g1, Ka, D.ORANGE, 3.4);
        D.disc(ctx, A.X(0), A.Y(1), 4.5, D.BLUE); D.disc(ctx, A.X(-1 / K), A.Y(0), 4.5, D.BLUE); if (iv > 0){ D.disc(ctx, A.X(0), A.Y(1 / Va), 4.5, D.ORANGE); D.disc(ctx, A.X(-1 / Ka), A.Y(0), 4.5, D.ORANGE); }
        X = A.X(1 / sv); D.line(ctx, [[X, A.T], [X, A.B]], "#9fb0c6", 1.2, [3, 4]); if (1 / v0 <= ym) D.dot(ctx, X, A.Y(1 / v0), D.BLUE, 6); if (iv > 0 && 1 / v1 <= ym){ D.dot(ctx, X, A.Y(1 / v1), D.ORANGE, 7.5); D.appel(ctx, X, A.Y(1 / v1), 8, D.ORANGE, T0); }
        if (iv > 0) D.T(ctx, tp === "comp" ? "elles se croisent sur l'axe vertical" : tp === "nonc" ? "elles se croisent sur l'axe horizontal" : "droites parallèles", A.R, cY + 15, {s:mob ? 12.5 : 14, w:800, c:D.OTX, a:"right"}); }
      if (!lb.value) D.seg(ctx, iv > 0 ? [["sans", D.BLUE], ["  et  "], ["avec inhibiteur", D.OTX]] : [["sans inhibiteur", D.BLUE]], W - 24, cY + 15, mob ? 12.5 : 14, "right");
      G.A = A; V.end();
      ro.set(0, D.nz(al, 2)); ro.set(1, D.fx(Va, 3) + (Va < 0.9995 ? " (↓)" : " (=)")); ro.set(2, D.nz(Ka, 1) + " µmol/L" + (Ka > K + 1e-6 ? " (↑)" : Ka < K - 1e-6 ? " (↓)" : " (=)")); ro.set(3, pc(1 - v1 / v0) + " %");
      nt((iv <= 0 ? "Sans inhibiteur, l'enzyme alterne entre libre et au travail. " : tp === "comp" ? "Compétitive : substrat et inhibiteur se disputent le site actif ; à [S] très grande, le substrat l'emporte et Vmax est retrouvé. " : tp === "nonc" ? "Non compétitive : l'inhibiteur se fixe au site allostérique de E comme de ES ; Vmax baisse quelle que soit [S], Km ne change pas. " : "Incompétitive : l'inhibiteur ne se fixe qu'au complexe ES ; Vmax et Km baissent dans le même rapport (droites parallèles). ") + "Temps fortement ralenti ; un dessin = 10 µmol/L.", ""); }
    k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else ph = (ph + dt / TC) % 1; render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c05-inhibition-enzymatique> */

SFA.sim({
  id:"ub-c05-ph-temperature", ch:"c05", tag:"Conditions d'activité",
  titre:"Activité enzymatique : pH optimal, température et dénaturation",
  resume:"Pepsine, trypsine, amylase, polymérase thermostable : règle le pH et la température sur le dessin, vois les charges du site actif changer et la protéine se dérouler… pour de bon.",
  but:"Glisse le curseur de la bande de pH et le thermomètre (ou les curseurs). Le site actif n'est efficace que si ses deux résidus ont la bonne charge ; au-delà de sa température de dénaturation, l'enzyme se déroule et ne se replie pas en refroidissant (bouton « Enzyme neuve »).",
  aRetenir:"Le pH modifie l'ionisation des groupes du site actif et la structure : courbe en cloche autour d'un pH optimal (pepsine ≈ 2, amylase salivaire ≈ 7, trypsine ≈ 8). La vitesse augmente avec T (Arrhenius), puis chute brusquement quand l'enzyme se dénature : un optimum de température apparent, qui dépend de la durée de l'essai. Une enzyme thermostable (Taq) reste active vers 72 °C : base de la PCR.",
  piege:"La dénaturation thermique est généralement irréversible : refroidir ne restaure pas l'activité. Au contraire, un froid intense ralentit mais ne détruit pas l'enzyme.",
  build:function(k,S){
    var P=S.draw.palette, B=S.bio, c=k.canvas(620);
    var EZ={pep:["Pepsine (estomac)",2.0,55],tryp:["Trypsine (intestin)",8.0,55],amy:["Amylase salivaire",6.8,52],taq:["ADN polymérase thermostable (Taq)",8.5,98]};
    var en=k.select("Enzyme",Object.keys(EZ).map(function(x){ return [x,EZ[x][0]]; }),"pep",function(){ N=1; });
    var ph=k.slider("pH",0,12,0.1,7,"");
    var tp=k.slider("Température",0,100,1,37,"°C");
    var ro=k.readouts(["Activité due au pH","Effet de la température (essai de 30 s)","Enzyme encore native","Activité actuelle"]);
    var nt=k.note("","");
    var N=1, t=0, mode=null, geo={}, rnd=B.rng(81), subs=[], prods=[], fold=[];
    for(var q=0;q<26;q++){ var a=q/26*6.2832; fold.push([Math.cos(a)*(1+.28*Math.sin(5*a))+.15*Math.sin(3*a),Math.sin(a)*(.8+.25*Math.cos(4*a))]); }
    function pk(e){ return [e[1]-1.2,e[1]+1.2]; }
    function fpH(e,p){ var k2=pk(e), f=function(x){ return 1/(1+Math.pow(10,k2[0]-x))/(1+Math.pow(10,x-k2[1])); }; return f(p)/f(e[1]); }
    function kd(e,T){ return 0.5*Math.exp((T-e[2])/2); }
    function arr(T){ return Math.exp(-50000/8.314*(1/(T+273.15)-1/310.15)); }
    function gT(e,T){ return arr(T)*Math.exp(-kd(e,T)*30); }
    function gmax(e){ var m=0,b=0; for(var T=0;T<=100;T+=0.5){ var v=gT(e,T); if(v>m){ m=v; b=T; } } return [m,b]; }
    var df=B.defi(k,function(n){ var id=n%3, e=EZ[en.value]; return [{id:0,txt:"trouve le pH optimal de l'enzyme choisie (± 0,2)"},{id:1,txt:"trouve la température optimale (essai de 30 s) de l'enzyme choisie (± 2 °C)"},{id:2,txt:"dénature l'enzyme (plus de 80 % déroulée), puis refroidis à 37 °C : l'activité revient-elle ?"}][id]; },
      function(d){ var e=EZ[en.value]; if(d.id===0) return {ok:Math.abs(ph.value-e[1])<=0.2}; if(d.id===1) return {ok:Math.abs(tp.value-gmax(e)[1])<=2}; return {ok:N<0.2&&tp.value===37}; });
    k.button("Enzyme neuve",function(){ N=1; });
    c.pointer(function(t2,p){
      if(t2==="down") mode=(geo.th&&Math.abs(p.x-geo.th.x)<24&&p.y>geo.th.y0-12&&p.y<geo.th.y1+14)?"T":(geo.ph&&p.y>geo.ph.y-16&&p.y<geo.ph.y+22&&p.x>geo.ph.x0-8&&p.x<geo.ph.x1+8)?"pH":null;
      if((t2==="down"||t2==="drag")&&mode==="T"){ tp.set(Math.round(Math.max(0,Math.min(100,(geo.th.y1-p.y)/(geo.th.y1-geo.th.y0)*100)))); k.redraw(); }
      if((t2==="down"||t2==="drag")&&mode==="pH"){ ph.set(Math.round(Math.max(0,Math.min(12,(p.x-geo.ph.x0)/(geo.ph.x1-geo.ph.x0)*12))*10)/10); k.redraw(); }
      if(t2==="up") mode=null; });
    function frame(dt){
      t+=dt; var ctx=c.ctx, W=c.W, L=B.split(c,.5), D=L.d, e=EZ[en.value], T=tp.value, pH=ph.value, k2=pk(e);
      N*=Math.exp(-kd(e,T)*dt); var gm=gmax(e), aph=fpH(e,pH), aT=gT(e,T)/gm[0], act=aph*arr(T)/arr(gm[1])*N;
      c.clear(); B.bg(c,"#fbfdff","#eef3f9");
      var top=D.y+42, cx=D.x+(D.w-60)*.5, cy=top+(D.h-100)*.5+6, R=Math.min(70,(D.w-60)*.28,(D.h-110)*.45), un=1-N;
      /* chaîne : repliée (forme compacte) → déroulée (zigzag) selon la fraction dénaturée */
      ctx.save(); ctx.lineWidth=7; ctx.lineCap="round"; ctx.lineJoin="round"; ctx.strokeStyle=B.mix("#6a8fd0",-un*.3); ctx.beginPath();
      fold.forEach(function(f,i){ var ex=-1.6+i/25*3.2, ey=(i%2?.18:-.18)+.25*Math.sin(i*1.3+t*un*2), x=cx+R*(f[0]*(1-un)+ex*un), y=cy+R*(f[1]*(1-un)+ey*un); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke(); ctx.restore();
      /* site actif : deux résidus dont la charge dépend du pH */
      var sx=cx+R*.95*(1-un)+un*R*1.4, sy=cy-R*.1, aDep=pH>k2[0], bPro=pH<k2[1];
      if(un<.6){ ctx.save(); ctx.globalAlpha=1-un; ctx.fillStyle="rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(sx,sy,15,0,6.2832); ctx.fill();
        B.ball(c,sx-8,sy-9,7,aDep?P.red:"#b9c3cf",{text:aDep?"−":"",size:11}); B.ball(c,sx-8,sy+9,7,bPro?P.blue:"#b9c3cf",{text:bPro?"+":"",size:11}); ctx.restore();
        S.draw.text(c,"site actif",sx+8,sy-22,{size:9.5,color:P.ink,align:"left",halo:true});
        S.draw.text(c,(aDep?"COO⁻":"COOH")+" · "+(bPro?"NH⁺":"N"),sx+8,sy+24,{size:9,color:P.grey,align:"left",halo:true}); }
      /* substrats convertis au rythme de l'activité */
      if(rnd()<dt*(.4+4*act)) subs.push({u:0,a:rnd()*6.28,ok:rnd()<act/(.1+act)});
      subs.forEach(function(s){ s.u+=dt*1.1; var r=(1-Math.min(1,s.u))*70+18, x=sx+r*Math.cos(s.a), y=sy+r*Math.sin(s.a); if(s.u<1) B.ball(c,x,y,4.5,P.green); else if(s.ok){ prods.push({x:sx,y:sy,a:s.a,u:0}); s.done=1; } else s.done=1; });
      subs=subs.filter(function(s){ return !s.done; });
      prods.forEach(function(p){ p.u+=dt*.9; var x=p.x+Math.cos(p.a)*p.u*80, y=p.y+Math.sin(p.a)*p.u*80; ctx.save(); ctx.globalAlpha=Math.max(0,1-p.u); B.ball(c,x-3,y,3.6,P.amber); B.ball(c,x+4,y+2,3.6,P.amber); ctx.restore(); });
      prods=prods.filter(function(p){ return p.u<1; });
      S.draw.label(c,N>0.98?"enzyme native":N>0.2?"en cours de dénaturation : "+S.fmt(un*100,0)+" % déroulée":"dénaturée (irréversible)",cx,cy+R+18,{color:N>0.98?P.green:P.red,size:10});
      /* thermomètre glissable */
      var thx=D.x+D.w-30, ty0=top+4, ty1=D.y+D.h-64; geo.th={x:thx,y0:ty0,y1:ty1}; var Ty=function(v){ return ty1-(v/100)*(ty1-ty0); };
      ctx.save(); S.draw.rrect(c,thx-6,ty0-4,12,ty1-ty0+8,6); ctx.fillStyle="#fff"; ctx.fill(); ctx.strokeStyle="#9aa6b6"; ctx.stroke(); ctx.fillStyle=P.red; ctx.fillRect(thx-3,Ty(T),6,ty1-Ty(T)+4); ctx.beginPath(); ctx.arc(thx,ty1+8,8,0,6.2832); ctx.fill(); ctx.restore();
      S.draw.line(c,thx-12,Ty(e[2]),thx+12,Ty(e[2]),P.amber,2); S.draw.label(c,S.fmt(T,0)+" °C",thx-4,Math.max(top,Ty(T)-12),{color:P.red,size:10});
      /* bande de pH glissable */
      var px0=D.x+20, px1=D.x+D.w-60, py=D.y+D.h-30; geo.ph={x0:px0,x1:px1,y:py};
      for(var i=0;i<60;i++){ ctx.fillStyle=B.phColor(i/60*12); ctx.fillRect(px0+i*(px1-px0)/60,py,(px1-px0)/60+1,12); }
      [0,2,4,6,8,10,12].forEach(function(v){ S.draw.text(c,String(v),px0+v/12*(px1-px0),py+20,{size:9,color:P.grey}); });
      var pxx=px0+pH/12*(px1-px0); ctx.fillStyle=P.ink; ctx.beginPath(); ctx.moveTo(pxx,py-1); ctx.lineTo(pxx-6,py-10); ctx.lineTo(pxx+6,py-10); ctx.closePath(); ctx.fill();
      S.draw.text(c,"pH "+S.fmt(pH,1),pxx,py-17,{size:10,color:P.ink,halo:true});
      /* deux graphiques empilés */
      var G=L.g, h1=Math.round(G.h/2), A1=B.axes(c,{x:G.x,y:G.y,w:G.w,h:h1},{frame:true,t:22,b:32,l:40,x0:0,x1:12,y0:0,y1:1.1,stepX:1,stepY:.5,xl:"pH",yl:"activité (pH)"});
      S.draw.fn(c,A1,function(x){ return fpH(e,x); },P.teal,2.6); S.draw.dot(c,A1.X(pH),A1.Y(aph),7,P.red);
      var A2=B.axes(c,{x:G.x,y:G.y+h1,w:G.w,h:G.h-h1},{frame:true,t:22,b:32,l:40,x0:0,x1:100,y0:0,y1:1.1,stepX:10,stepY:.5,xl:"T (°C)",yl:"activité (essai de 30 s)"});
      S.draw.fn(c,A2,function(x){ return gT(e,x)/gm[0]; },P.amber,2.6); S.draw.dot(c,A2.X(T),A2.Y(aT),7,P.red);
      var d=df.banner(c,13);
      ro.set(0,S.fmt(aph*100,0)+" %"); ro.set(1,S.fmt(aT*100,0)+" %"); ro.set(2,S.fmt(N*100,0)+" %"); ro.set(3,S.fmt(Math.min(1,act)*100,0)+" % du maximum");
      nt.set((d&&d.ok?"<b>Défi réussi.</b> "+(N<0.2?"L'activité ne revient pas : la dénaturation est irréversible. ":""):"")+"Modèle illustratif : cloche de pH due à deux résidus du site actif (pKa = pH optimal ∓ 1,2) ; Arrhenius (Ea = 50 kJ/mol) ; dénaturation irréversible au rythme 0,5·e<sup>(T − Td)/2</sup> s⁻¹ (Td ≈ 52-55 °C pour les enzymes humaines, 98 °C pour la Taq).",d&&d.ok?"ok":N<0.5?"warn":"ok");
    }
    k.draw(function(){ frame(0); });
    var lp=k.loop(function(dt){ frame(dt); }); lp.play();
  }
});

/* molécules (Å) produites par verif/geo5.py : x, y, z, rayon, groupe */
var MOL5 = {"atp":[[-8.11,-0.63,0.47,1.65,"A"],[-7.09,0.3,0.29,1.75,"A"],[-7.36,1.6,0.56,1.65,"A"],[-6.37,2.51,0.4,1.75,"A"],[-5.1,2.3,-0.02,1.65,"A"],[-4.9,1.0,-0.29,1.75,"A"],[-5.81,-0.04,-0.17,1.75,"A"],[-5.23,-1.23,-0.55,1.65,"A"],[-4.0,-0.92,-0.89,1.75,"A"],[-3.75,0.41,-0.74,1.65,"A"],[-2.52,1.13,-0.99,1.75,"R"],[-1.57,0.26,-1.66,1.6,"R"],[-0.32,0.38,-0.96,1.75,"R"],[0.53,-0.87,-1.12,1.75,"R"],[1.83,-0.63,-0.6,1.6,"R"],[2.36,-1.55,0.6,1.95,"1"],[2.34,-3.02,0.32,1.6,"1"],[1.4,-1.12,1.8,1.6,"1"],[3.76,-0.93,1.03,1.6,"1"],[5.0,-0.84,0.06,1.95,"2"],[5.26,-1.99,-0.87,1.6,"2"],[4.81,0.56,-0.69,1.6,"2"],[6.23,-0.54,1.02,1.6,"2"],[7.71,-0.63,0.47,1.95,"3"],[8.79,-0.14,1.38,1.6,"3"],[7.9,-2.12,-0.07,1.6,"3"],[7.68,0.21,-0.9,1.6,"3"],[-0.71,0.68,0.48,1.75,"R"],[0.36,1.22,1.25,1.6,"R"],[-1.85,1.66,0.29,1.75,"R"],[-1.29,2.97,0.11,1.6,"R"]],"glu":[[-0.36,-1.43,0.36,1.65,"g"],[-0.84,-0.0,0.4,1.75,"g"],[-0.03,0.85,-0.58,1.75,"g"],[1.39,1.18,-0.1,1.75,"g"],[2.41,0.05,0.01,1.75,"g"],[1.95,-1.11,-0.24,1.6,"c"],[3.56,0.38,0.37,1.6,"c"],[-2.36,0.05,0.01,1.75,"g"],[-2.76,-1.08,-0.44,1.6,"g"],[-2.97,1.12,0.21,1.6,"g"]],"gln":[[-1.07,-1.86,0.14,1.65,"g"],[-1.12,-0.39,0.51,1.75,"g"],[0.13,0.31,-0.01,1.75,"g"],[1.39,-0.1,0.75,1.75,"g"],[2.62,0.22,-0.06,1.75,"g"],[3.27,-0.65,-0.63,1.6,"c"],[2.96,1.53,-0.13,1.65,"n"],[-2.43,0.22,-0.06,1.75,"g"],[-3.17,-0.73,-0.5,1.6,"g"],[-2.57,1.46,-0.01,1.6,"g"]]};
/* refonte vague 7 (29/12/2026) : une enzyme dans le cytosol, molécules à la même échelle ; seule, la réaction n'avance pas ; avec l'ATP, elle passe, tant que la cellule garde beaucoup d'ATP pour peu d'ADP */
(function(){
var D = BIOX, RT = 8.314462618 * 310.15 / 1000, G0 = -30.5, LN = Math.LN10 * RT, CG = {A: "#4a72b5", R: "#8fa0b6", "1": "#efb04a", "2": "#e6952b", "3": "#dc7a12", g: "#4f9a62", c: "#357f4b", n: "#3a67c9", V: "#9366c2", W: "#ab9cc4"};
SFA.sim({
  id:"ub-c05-couplage-atp", ch:"c05", tag:"Énergétique · ΔG",
  titre:"ATP et couplage : ΔG réel de l'hydrolyse et réactions défavorables",
  resume:"Une enzyme fabrique de la glutamine : seule, la réaction a ΔG > 0 et n'avance pas ; couplée à l'ATP (−50 kJ/mol dans la cellule, bien plus que −30,5), elle passe. Si le rapport ATP/ADP s'effondre, elle s'arrête.",
  but:"Regarde l'enzyme avec puis sans ATP. Fais glisser le point du graphique pour changer le rapport ATP/ADP de la cellule, clique l'enzyme pour la voir de près, règle [Pi] et le ΔG°′ de la réaction réactif → produit : à partir de quel rapport le couplage ne suffit-il plus ?",
  aRetenir:"ΔG = ΔG°′ + RT·ln([ADP][Pi]/[ATP]) (concentrations en mol/L, 37 °C : RT = 2,58 kJ/mol). Dans la cellule, [ATP] ≫ [ADP] : ΔG ≈ −50 à −60 kJ/mol. Une réaction défavorable (ΔG°′ > 0) couplée à l'hydrolyse atteint [produit]/[réactif] = exp[−(ΔG°′ + ΔG<sub>ATP</sub>)/RT], bien supérieur à exp(−ΔG°′/RT). Pont : chimie ch. 9 (ΔG, K).",
  piege:"ΔG°′ (conditions standard) ≠ ΔG (conditions cellulaires). Une réaction est spontanée si ΔG < 0, pas si ΔG°′ < 0. L'ATP ne « contient » pas d'énergie dans une liaison : l'énergie vient de l'écart à l'équilibre, que la cellule entretient.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), GE = {}, MEM = {}, st = {T: 0, ph: 0, ty: "seul", zf: 0, zg: 0, na: 10, nd: 1, np: 10, drag: 0, goal: null, vs: 1, va: 1, vc: 1};
    var cp = k.toggle("Coupler à l'hydrolyse de l'ATP", true, stop);
    var at = k.slider("[ATP]", 0.5, 10, 0.1, 5, "mmol/L", regle), ad = k.slider("[ADP]", 0.01, 5, 0.01, 0.5, "mmol/L", regle), pi = k.slider("[Pi]", 1, 10, 0.5, 5, "mmol/L", regle);
    var g0 = k.slider("ΔG°′ de la réaction seule (réactif → produit)", 0, 60, 0.1, 14.2, "kJ/mol", regle);
    k.button("Défi : le rapport minimal", function(){ stop(); st.goal = [45, 48, 52, 55][Math.floor(Math.random() * 4)]; g0.set(st.goal); cp.set(true); pi.set(5); at.set(5); ad.set(0.5); }, true);
    var demo = D.demo(k, prep), ro = k.readouts(["ΔG de l'hydrolyse de l'ATP", "ATP / ADP", "ΔG de la réaction couplée", "log₁₀([produit]/[réactif]) à l'équilibre : seule / couplée"]), nt = D.note(k);
    function regle(){ var d = demo.on; stop(); if (d) cp.set(true); }
    function stop(){ if (demo.on){ demo.stop(); st.vs = st.va = st.vc = 1; } st.drag = 0; if (st.goal !== null && Math.abs(g0.value - st.goal) > 0.04) st.goal = null; }
    function dg(){ return G0 + RT * Math.log(ad.value * 1e-3 * pi.value * 1e-3 / (at.value * 1e-3)); }
    function sg(v){ return (v > 0.0499 ? "+" : "") + D.fx(v, 1); }
    function sg0(){ return (g0.value > 0 ? "+" : "") + D.tr(g0.value, 1); }
    function prep(){ cp.set(false); at.set(5); ad.set(0.5); pi.set(5); g0.set(14.2); st.goal = null; st.ph = 0; st.ty = "seul"; st.na = 10; st.nd = 1; st.np = 10; drive(0, 0); }
    /* ---- démo ---- */
    var T1 = 1.8, T2 = 6.2, T3 = 10.2, T4 = 13.4, TM = 15.9, T5 = 18.4, T6 = 22.4, TN = T6 + 1.75, T7 = 26.4, TR = T7 + 1.38, TF = 30.6, CY = [[T2, 4.9, "oui"], [11.1, 3.7, "oui"], [14.8, 3.55, "oui"], [19.3, 3.1, "oui"], [T6, 4, "non"], [T7, 4.2, "oui"]];
    function ratio(v){ var a = Math.pow(10, v), A = 5.5 * a / (1 + a); at.set(Math.round(A * 10) / 10); ad.set(Math.round((5.5 - Math.round(A * 10) / 10) * 100) / 100); }
    function drive(t){ st.vs = D.e(t, T1, T1 + 0.8); st.va = D.e(t, T3 - 1.5, T3); st.zg = 0; st.zf = D.e(t, T2 + 0.1, T2 + 1) - D.e(t, T3, T3 + 0.8) + 0.62 * (D.e(t, TN - 0.1, TN + 0.7) - D.e(t, TF - 0.8, TF - 0.1)); st.vc = D.e(t, T4 + 0.3, T4 + 2); cp.set(t >= T2);
      g0.set(Math.round(D.lerp(14.2, 45, D.e(t, T5 + 0.05, T5 + 0.75)) * 10) / 10); ratio(1 - 2 * D.e(t, T6 + 0.2, T6 + 1.9) + 2 * D.e(t, T7 + 0.1, T7 + 1.5));
      if (t < T2){ st.ph = (t + 0.45) / 3.325 % 1; st.ty = "seul"; } else { var C = D.at(t, CY); st.ph = Math.min(0.9999, (t - C[0]) / C[1]); st.ty = C[2]; }
      return t > TF; }
    D.ptr(c, V, function(ty, p){ var on = D.inBox(GE.plot, p, 6); var oe = D.inBox(st.zg ? GE.sc : GE.enz, p); if (ty === "move"){ c.cv.style.cursor = on ? "ew-resize" : oe ? (st.zg ? "zoom-out" : "zoom-in") : "default"; return; } if (ty === "down" && on){ regle(); st.drag = 1; } else if (ty === "down" && oe){ regle(); st.zg = st.zg ? 0 : 1; }
      if (st.drag && ty !== "up"){ var x = D.clamp(GE.ax.ix(p.x), -1, 3), s = D.clamp(at.value + ad.value, 0.6, 10), a = Math.pow(10, x), A = D.clamp(s * a / (1 + a), 0.5, 10), B = D.clamp(A / a, 0.01, 5); A = D.clamp(B * a, 0.5, 10); at.set(Math.round(A * 10) / 10); ad.set(Math.max(0.01, Math.round(at.value / a * 100) / 100)); if (st.goal !== null && Math.abs(g0.value - st.goal) > 0.04) st.goal = null; }
      if (ty === "up") st.drag = 0; });
    /* ---- molécules en volume : images préparées, tournées dans le plan ---- */
    function mol(ctx, nm, x, y, e, an, al, tour){ var L = nm === "adp" ? MOL5.atp.filter(function(a){ return a[4] !== "3"; }).map(function(a){ return a[4] === "A" ? [a[0], a[1], a[2], a[3], "V"] : a[4] === "R" ? [a[0], a[1], a[2], a[3], "W"] : a; }) : nm === "pi" ? MOL5.atp.filter(function(a){ return a[4] === "3"; }) : nm === "nh4" ? [[0, 0, 0, 1.9, "n"]] : MOL5[nm], cx = nm === "pi" ? ctr(L) : [0, 0, 0], q = Math.round((tour || 0) * 8) % 8, r = nm === "pi" || nm === "nh4" ? 4 : nm === "glu" || nm === "gln" ? 8 : 14, w = 2 * r * e + 4; if (al <= 0.01) return; ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.rotate(an);
      var im = D.surf(ctx, nm + q + "e" + Math.round(e * 10), L.map(function(a){ var v = D.rx([a[0] - cx[0], a[1] - cx[1], a[2] - cx[2]], q * Math.PI / 4); return [v[0] * e, v[1] * e, v[2] * e, a[3] * e, CG[a[4]]]; }), w, w, {edge: 3.4 * e / 2.6, prof: 20, sc: QS}); ctx.drawImage(im, -w / 2, -w / 2, w, w); ctx.restore(); }
    function ctr(L){ var s = [0, 0, 0]; L.forEach(function(a){ s[0] += a[0] / L.length; s[1] += a[1] / L.length; s[2] += a[2] / L.length; }); return s; }
    /* enzyme : réunion de billes de la taille d'un acide aminé, avec une poche ; le volet se referme sur les substrats */
    var QS = 2, ENZ = null, VOL = null; function enzyme(){ if (ENZ) return; var h = D.rng(4242), i, a, b, r, col = ["#b7c8dc", "#adc0d8", "#c1cfe0", "#b2c4d8"]; ENZ = []; VOL = [];
      for (i = 0; i < 520; i++){ a = h() * 6.2832; b = Math.acos(2 * h() - 1); r = 0.72 + 0.28 * Math.cbrt(h()); var x = 29 * r * Math.sin(b) * Math.cos(a), y = 25 * r * Math.sin(b) * Math.sin(a) + 1.5, z = 19 * r * Math.cos(b) - 6; if (Math.pow((x - 1) / 20, 2) + Math.pow((y - 2) / 9.5, 2) < 1 && z > -10) continue; ENZ.push([x, y, z, 3.4 + 0.9 * h(), col[i % 4]]); }
      for (i = 0; i < 60; i++) ENZ.push([1 + (h() - 0.5) * 42, 2 + (h() - 0.5) * 20, -17 - 3 * h(), 3.8, "#8ea3c0"]);
      for (i = 0; i < 130; i++){ a = h() * 6.2832; b = Math.acos(2 * h() - 1); r = Math.cbrt(h()); VOL.push([21 * r * Math.sin(b) * Math.cos(a) + 1, 7.5 * r * Math.sin(b) * Math.sin(a) - 14, 8 * r * Math.cos(b) + 14, 3.3 + 0.8 * h(), i % 2 ? "#97b0d0" : "#8ca7ca"]); } }
    function bloc(ctx, nm, L, x, y, e, al){ var w = 72 * e, h = 64 * e; ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; ctx.drawImage(D.surf(ctx, nm + Math.round(e * 10), L.map(function(b){ return [b[0] * e, b[1] * e, b[2] * e, b[3] * e, b[4]]; }), w, h, {edge: 2.2 * e, prof: 26 * e, sc: QS}), x - w / 2, y - h / 2, w, h); ctx.restore(); }
    /* places du cytosol : chacune la plus loin possible des précédentes, hors de l'enzyme */
    var PL = {}; function places(w, h, ex, ey, rx, ry){ var ke = [w, h].map(Math.round).join(); if (PL[ke]) return PL[ke]; var r = D.rng(99), P = [], i, j, q, d, b, bd; for (i = 0; i < 62; i++){ b = null; bd = -1; for (j = 0; j < 70; j++){ q = [30 + r() * (w - 60), 18 + r() * (h - 36)]; if (Math.pow((q[0] - ex) / (rx + 24), 2) + Math.pow((q[1] - ey) / (ry + 14), 2) < 1) continue; d = Math.min(Math.min(q[0], w - q[0]) * 0.9, 1e9); P.forEach(function(p){ d = Math.min(d, Math.hypot((q[0] - p[0]) * 0.5, q[1] - p[1])); }); if (d > bd){ bd = d; b = q; } } P.push([b[0], b[1], r(), r(), r()]); } return (PL[ke] = P); }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), t = demo.on ? demo.t : -1, g = dg(), tot = g0.value + g, on = cp.value, ra = at.value / ad.value, vrai = Math.abs(g0.value - 14.2) < 0.04, i, big, sm, chip = null, ha = D.halo(ctx), LG = Math.log10(ra);
      if (!demo.on){ st.ph += dt / (on ? 4 : 3.3); var but = !on ? "seul" : tot < -0.05 ? "oui" : "non"; if (st.ph >= 1){ st.ph = st.ph % 1; st.ty = but; } if (st.ty !== but){ if (st.ty === "seul" || but === "seul" || st.ph > 0.29) st.ph = 0; st.ty = but; } st.zf += D.clamp((st.zg || 0) - st.zf, -dt / 0.6, dt / 0.6); }   /* un réglage change le sort de la réaction : l'enzyme repart tout de suite à zéro */
      /* ---- bandeau ---- */
      var eq0 = Math.abs(tot) < 0.05;
      if (demo.on){ var H = D.at(t, [[0, "Fabriquer de la glutamine", ["glutamate + NH_{4}^{+} : la réaction avance-t-elle seule ?", "glutamate + NH_{4}^{+} : avance-t-elle seule ?"]], [T1, "Seule : ΔG = +14,2 kJ/mol", ["ΔG > 0 : elle n'avance pas dans ce sens"], "R"], [T2, "La même, couplée à l'ATP", ["un phosphate passe de l'ATP au glutamate"]], [T3, "ΔG = −35,9 kJ/mol", ["+14,2 − 50,1 = −35,9 : elle avance"], "G"], [T4, "Pourquoi −50,1 et pas −30,5 ?", ["−30,5 : conditions standard, chaque soluté à 1 mol/L", "−30,5 : conditions standard"]], [TM, "10 ATP pour 1 ADP : −50,1", ["la cellule reste loin de l'équilibre"], "O"], [T5, "Une réaction plus coûteuse", ["ΔG°′ = +45 kJ/mol : l'ATP suffit-il encore ?"]], [T5 + 2, "ΔG = −5,1 : ça passe encore", ["+45 − 50,1 = −5,1 kJ/mol"], "G"], [T6, "L'ATP s'épuise…", ["presque tout l'ATP devient de l'ADP"]], [TN, "ΔG = +6,8 : elle s'arrête", ["ATP/ADP = 0,1 : l'ATP ne donne plus que −38,2", "ATP/ADP = 0,1 : plus assez d'énergie"], "R"], [T7, "On recharge l'ATP…", ["les mitochondries refont l'ATP à partir de l'ADP", "les mitochondries refont l'ATP"]], [TR, "ATP/ADP = 10 : elle repart", ["c'est ce rapport (et Pi) qui décide, pas l'ATP seul", "ce rapport (et Pi) décide, pas l'ATP seul"], "G"]]);
        big = [[H[1], H[3] === "G" ? D.GREEN : H[3] === "R" ? D.RED : H[3] === "O" ? D.OTX : D.INK]]; sm = H[2]; }
      else if (st.goal !== null && on){ var ok = (tot <= 0 || eq0) && tot >= -1; big = ok ? [["Réussi : ATP/ADP = " + D.sg(ra, 2), D.GREEN]] : [["Trouve le rapport minimal", D.OTX]]; sm = ok ? [eq0 ? "ΔG = 0 : à l'équilibre" : "ΔG = " + sg(tot) + " kJ/mol : juste assez pour avancer"] : [(tot > 0 ? "ΔG = " + sg(tot) + " : pas assez, " : "ΔG = " + sg(tot) + " : plus qu'il ne faut, ") + "vise entre −1 et 0", "ΔG = " + sg(tot) + ", vise entre −1 et 0"]; chip = {t: "défi", c: ok ? D.GREEN : D.OTX}; }
      else if (!on){ big = [["Seule : ΔG = " + sg0() + " kJ/mol", g0.value > 0 ? D.RED : D.INK]]; sm = [g0.value > 0 ? "ΔG > 0 : elle n'avance pas dans ce sens" : "ΔG = 0 : à l'équilibre"]; }
      else { big = [["ΔG = " + sg(tot) + " kJ/mol", eq0 ? D.INK : tot < 0 ? D.GREEN : D.RED]]; sm = [sg0() + " " + (g < 0 ? "− " : "+ ") + D.fx(Math.abs(g), 1) + " = " + sg(tot) + (eq0 ? " : à l'équilibre" : tot < 0 ? " : la réaction couplée avance" : " : l'ATP ne suffit pas"), eq0 ? "à l'équilibre" : tot < 0 ? "la réaction couplée avance" : "l'ATP ne suffit pas"]; }
      D.head(ctx, W, big, sm, chip);
      /* ---- cytosol ---- */
      var X0 = 10, w = W - 20, Y1 = 90, H1 = 282, Y2 = 380, H2 = 230, e = D.clamp((w - 20) / 122, 2.5, 3.72), ex = X0 + w / 2, ey = Y1 + (H1 - 34) / 2 + 4; GE.sc = [X0, Y1, X0 + w, Y1 + H1]; D.card(ctx, X0, Y1, w, H1); D.card(ctx, X0, Y2, w, H2); enzyme();
      var hc = H1 - 36, P = places(w, hc, w / 2, ey - Y1, 29 * e, 25 * e), f = 1 - Math.exp(-dt / 0.12), nA = at.value / 0.5, nD = ad.value / 0.5, nP = pi.value / 0.5; st.na += (nA - st.na) * (demo.on ? 1 : f); st.nd += (nD - st.nd) * (demo.on ? 1 : f); st.np += (nP - st.np) * (demo.on ? 1 : f);
      D.clip(ctx, X0 + 1, Y1 + 1, w - 2, H1 - 2, 12, function(){ D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, Y1, 0, Y1 + H1, dk ? [[0, "#17273f"], [1, "#122036"]] : [[0, "#f4f7fb"], [1, "#e9eff6"]]); ctx.fillRect(X0, Y1, w, H1); var zf = D.ease(st.zf), Z = 1 + (mob ? 0.8 : 0.72) * zf, fx = ex + 1 * e, fy = ey + 1 * e, LP = GE.L || []; QS = Math.min(3, Math.max(1.5, Math.round(ctx.getTransform().a * 3.4) / 2)); ctx.save(); ctx.translate(fx, D.lerp(fy, Y1 + hc / 2, zf)); ctx.scale(Z, Z); ctx.translate(-fx, -fy); function ZX(x){ return fx + (x - fx) * Z; } function ZY(y){ return D.lerp(fy, Y1 + hc / 2, zf) + (y - fy) * Z; }
        P.forEach(function(q, i){ /* rangs pairs : adénylates (ATP puis ADP) ; impairs : Pi */ var j = i >> 1, ad2 = i % 2 === 0, rA = Math.round(st.na), rD = Math.round(st.nd), rP = Math.round(st.np), nm = null; if (ad2){ if (j < rA) nm = "atp"; else if (j < rA + rD) nm = "adp"; } else if (j < rP) nm = "pi"; if (!nm) return; var s = 0.72 + 0.2 * q[2], T = st.T; var mx = X0 + q[0] + 7 * Math.sin(T * (0.7 + 0.5 * q[3]) + i), my = Y1 + q[1] + 6 * Math.cos(T * (0.6 + 0.5 * q[4]) + i * 2), pr = 1; LP.forEach(function(l){ if (l[4] > 0.05) pr = Math.min(pr, 1 - l[4] * D.clamp(1.5 - Math.hypot((ZX(mx) - l[1]) / (l[5] / 2 + 26), (ZY(my) - l[2]) / 26), 0, 1)); }); mol(ctx, nm, mx, my, e * (mob ? 0.74 : 0.76) * s, (q[3] - 0.5) * 1.1 + 0.25 * Math.sin(T * 0.5 + i) + (q[4] > 0.5 ? Math.PI : 0), (dk ? 0.85 : 0.8) * (1 - 0.6 * zf) * pr, q[2]); });
        /* cycle de l'enzyme */
        var u = st.ph, ty = st.ty, cl = 0, X = function(v){ return ex + v * e; }, Y = function(v){ return ey + v * e; }, go = function(a, b, u0, u1){ var z = D.e(u, u0, u1); return [D.lerp(a[0], b[0], z), D.lerp(a[1], b[1], z)]; }, far = w / 2 / e + 14;
        ctx.save(); ctx.globalAlpha *= 0.35; D.disc(ctx, ex, ey, 0, "#000"); ctx.restore(); bloc(ctx, "enz", ENZ, ex, ey, e);
        var L = []; function pose(nm, p, an, al, lab, c0, dy){ if (al <= 0.01) return; mol(ctx, nm, X(p[0]), Y(p[1]), e, an, al, 0.12); if (lab){ var lx = ZX(X(p[0])), ly = ZY(Y(p[1])) + (dy > 0 ? 1 : -1) * (5.5 * e * Z + 14), yc = D.clamp(ly, Y1 + 14, Y1 + H1 - 46); L.push([lab, lx, yc, c0, al * D.u(Math.min(lx - X0, X0 + w - lx), 2, 16) * (1 - D.u(Math.abs(ly - yc), 4, 16)), D.tw(ctx, lab, mob ? 14 : 15, 800)]); } }
        var nR = vrai ? "glutamate" : "réactif", nQ = vrai ? "glutamine" : "produit", nX = vrai ? "glutamyl-phosphate" : "réactif + phosphate", fin = Math.min(1, (1 - u) / 0.08), deb = Math.min(1, u / 0.08), SR = [-far, 9], DR = [-8, 3], SA = [far + 4, -4], DA = [11.5, 1.5], p, q;
        if (ty === "seul"){ p = u < 0.5 ? go(SR, DR, 0, 0.26) : go(DR, [-far, 16], 0.68, 0.98); q = u < 0.5 ? go([-far, -16], [3, 1.5], 0.04, 0.32) : go([3, 1.5], [-far * 0.7, -26], 0.66, 0.96); cl = D.e(u, 0.32, 0.42) - D.e(u, 0.58, 0.68); pose("glu", p, 0.12, deb * fin, nR, "#2c7a45", 9); if (vrai) pose("nh4", q, 0, deb * fin, "NH_{4}^{+}", "#2f5fc0", -6); }
        else { var oui = ty === "oui", tr = oui ? D.e(u, 0.3, 0.38) : 0, prod = oui && u > 0.67; cl = D.e(u, 0.22, 0.29) - D.e(u, oui ? 0.41 : 0.55, oui ? 0.5 : 0.65);
          p = u < 0.4 ? go(SR, DR, 0, 0.2) : oui ? go(DR, [-far, 17], 0.77, 0.98) : go(DR, [-far, 16], 0.66, 0.96); pose(prod ? "gln" : "glu", p, 0.12, deb * fin, prod ? nQ : tr > 0.98 ? nX : nR, "", 9);
          q = u < 0.4 ? go(SA, DA, 0.02, 0.2) : oui ? go(DA, [far + 6, 20], 0.5, 0.76) : go(DA, [far + 6, -10], 0.66, 0.96); pose(tr < 0.02 ? "atp" : "adp", q, Math.PI + 0.06, deb * (oui ? 1 - D.u(u, 0.7, 0.76) : fin), tr < 0.02 ? "ATP" : "ADP", "", -9);
          if (tr >= 0.02){ var a0 = [q[0] - 9.4, q[1] - 0.6], a1 = [p[0] + 6.2, p[1] - 1.5], z = u < 0.45 ? [D.lerp(DA[0] - 9.4, a1[0], tr), D.lerp(DA[1] - 0.6, a1[1], tr)] : a1; if (u > 0.66) z = [D.lerp(DR[0] + 6.2, 13, D.e(u, 0.66, 0.9)), D.lerp(DR[1] - 1.5, -31, D.e(u, 0.66, 0.9))]; if (tr < 0.97) D.glow(ctx, X(z[0]), Y(z[1]), 8 * e, "#f6b23c", 0.85); pose("pi", z, 0, 1 - D.u(u, 0.9, 0.97), u > 0.67 ? "Pi" : null, "", -6); }
          if (oui && vrai) pose("nh4", go([-far, -16], [-8.5, -3.2], 0.4, 0.62), 0, D.u(u, 0.4, 0.44) * (1 - D.u(u, 0.64, 0.68)), u < 0.625 ? "NH_{4}^{+}" : null, "", -6); }
        bloc(ctx, "vol", VOL, ex, ey + cl * 6.5 * e, e, (1 - 0.65 * zf) * (1 - 0.4 * cl * (1 - zf))); ctx.restore(); GE.L = L; GE.enz = [ex - 30 * e, ey - 26 * e, ex + 30 * e, ey + 26 * e]; }); });
      /* textes du cytosol */
      GE.L.forEach(function(q){ ctx.save(); ctx.globalAlpha *= q[4]; var tw = D.tw(ctx, q[0], mob ? 14 : 15, 800); D.T(ctx, q[0], D.clamp(q[1], 20 + tw / 2, W - 20 - tw / 2), D.clamp(q[2], Y1 + 14, Y1 + H1 - 46), {s: mob ? 14 : 15, w: 800, c: D.INK, halo: ha, hw: 5}); ctx.restore(); });
      var yl = Y1 + H1 - 17, cs = [["atp", "ATP " + D.tr(at.value, 1), "ATP"], ["adp", "ADP " + D.tr(ad.value, 2), "ADP"], ["pi", "Pi " + D.tr(pi.value, 1), "Pi"]], ls = mob ? 13.5 : 14.5, xx; D.raw(ctx, function(){ ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(X0 + 1, Y1 + H1 - 35, w - 2, 28); D.rr(ctx, X0 + 1, Y1 + H1 - 35, w - 2, 34, 0); ctx.save(); D.rr(ctx, X0 + 1, Y1 + 1, w - 2, H1 - 2, 12); ctx.clip(); ctx.fillRect(X0 + 1, Y1 + H1 - 35, w - 2, 34); ctx.restore(); });
      var we = [27, 23, 13].map(function(v){ return v * (mob ? 1.05 : 1.35); }), tt = cs.map(function(q){ return D.tw(ctx, q[1], ls, 800); }), un = "mmol/L", wu = D.tw(ctx, un, ls, 700), ga0 = 0; while (ls > 12.3 && w - 28 - we[0] - we[1] - we[2] - tt[0] - tt[1] - tt[2] - wu < 30){ ls -= 0.2; tt = cs.map(function(q){ return D.tw(ctx, q[1], ls, 800); }); wu = D.tw(ctx, un, ls, 700); } var lib = w - 28 - we[0] - we[1] - we[2] - tt[0] - tt[1] - tt[2] - wu, ga = D.clamp((lib - 18) / 3, 3, 22); xx = 24; cs.forEach(function(q, i){ D.raw(ctx, function(){ mol(ctx, q[0], xx + we[i] / 2, yl, mob ? 1.2 : 1.42, 0, 1, 0.12); }); xx += we[i] + 6; D.T(ctx, q[1], xx, yl, {s: ls, w: 800, a: "left"}); xx += tt[i] + ga; }); D.T(ctx, un, W - 24, yl, {s: ls, w: 700, a: "right", c: D.MUT});
      /* ---- graphique : ΔG selon ATP/ADP ---- */
      var y1 = 68, y0 = -68, a = D.plot(ctx, {L: 62, R: W - 26, T: Y2 + 42, B: Y2 + H2 - 28, x0: -1.15, x1: 3.05, y0: y0, y1: y1, xt: [[-1, "0,1"], [0, "1"], [1, "10"], [2, mob ? null : "100"], [3, null]], yt: [[-60, "−60"], [-30, "−30"], [0, "0"], [30, "+30"], [60, "+60"]]}), PO = D.poser(ctx, [a.L, a.T - 2, a.R, a.B]); GE.ax = a; GE.plot = [a.L, a.T, a.R, a.B];
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(62,207,154,.10)" : "rgba(15,122,92,.07)"; ctx.fillRect(a.L, a.Y(0), a.R - a.L, a.B - a.Y(0)); ctx.fillStyle = dk ? "rgba(255,122,122,.09)" : "rgba(200,55,45,.055)"; ctx.fillRect(a.L, a.T, a.R - a.L, a.Y(0) - a.T); D.line(ctx, [[a.L, a.Y(0)], [a.R, a.Y(0)]], dk ? "#b8c4d6" : "#33415a", 1.8); });
      var fg = D.pick(ctx, ["ΔG_{ATP} = −30,5 + 2,58 × ln([ADP][Pi]/[ATP]) = " + D.fx(g, 1), "ΔG_{ATP} = " + D.fx(g, 1) + " kJ/mol"], 14, 800, W - 48 - 0), mt = demo.on && t < T3, mq = demo.on && t >= T5 + 0.05 && t < T5 + 2; D.T(ctx, mt ? "ΔG (kJ/mol)" : fg, 24, Y2 + 18, {s: 14, w: 800, a: "left", c: mt ? D.INK : D.OTX}); D.T(ctx, "ATP/ADP", a.R, a.B + 12, {s: 13.5, w: 800, a: "right"}); if (!mt && !mob) D.T(ctx, "kJ/mol", W - 24, Y2 + 18, {s: 13, w: 700, c: D.MUT, a: "right"});
      function cvx(l){ return g0.value + G0 + RT * Math.log(pi.value * 1e-3 / Math.pow(10, l)); }
      if (st.vs > 0){ D.line(ctx, [[a.L, a.Y(g0.value)], [D.lerp(a.L, a.R, st.vs), a.Y(g0.value)]], D.RED, 2.4, [7, 5]); PO.line([[a.L, a.Y(g0.value)], [a.R, a.Y(g0.value)]], 3); }
      PO.line([[a.L, a.Y(0)], [a.R, a.Y(0)]], 2);
      if (on && st.vc > 0){ var CV = []; for (i = 0; i <= 60; i++){ var l = -1 + 4 * i / 60 * st.vc, v = cvx(l); if (v >= y0 && v <= y1) CV.push([a.X(l), a.Y(v)]); } if (CV.length > 1){ D.line(ctx, CV, D.BLUE, 2.8); PO.line(CV, 4); } }
      var X = a.X(D.clamp(LG, -1, 3)), Yt = a.Y(D.clamp(tot, y0, y1)), Ys = a.Y(g0.value); PO.dot(X, Yt, 11);
      if (on && st.va > 0){ var Ye = D.lerp(Ys, Yt, st.va); if (Math.abs(Ye - Ys) > 12) D.raw(ctx, function(){ fleche(ctx, X, Ys, X, Ye + (Ye > Ys ? -7 : 7), D.nt(ctx, "#d07a12"), 4); }); PO.line([[X, Ys], [X, Yt]], 7); }
      if (st.vs >= 1) PO.put("seule : " + sg0(), [[a.R - 8, Ys - 12, "right"], [a.L + 8, Ys - 12], [a.R - 8, Ys + 13, "right"], [a.L + 8, Ys + 13], [a.X(2), Ys - 12]], {s: 14, c: D.RED});
      if (on && st.va >= 1){ D.dot(ctx, X, Yt, mq ? D.OTX : tot < 0 ? D.GREEN : D.RED, 7.5);  var ym = (Ys + Yt) / 2, CA = [], CT = [], Y00 = a.Y(0); [0, -8, 8, -16, 16, -24, 24, -32, 32, 40, -40].forEach(function(d){ CA.push([X + 12, ym + d], [X - 12, ym + d, "right"]); }); CA.push([X + 64, ym - 4], [X - 64, ym - 4, "right"], [X + 70, ym - 18], [X + 70, ym + 12]);
        (tot > 0 ? [-13, -20, -28, -36, 0] : [13, 20, 27, 34, 42, 0, -14, -24, -36]).forEach(function(d){ var y = Yt + d; y = tot > 0 ? Math.min(y, Y00 - 11) : Math.max(y, Y00 + 12); CT.push([X + 14, y], [X - 14, y, "right"]); }); PO.put(mq ? "?" : sg(tot), CT, {s: 16, c: mq ? D.OTX : tot < 0 ? D.GREEN : D.RED, mem: MEM, key: tot > 0 ? "tp" : "tn"}); PO.put("ATP : " + D.fx(g, 1), CA, {s: 14, c: D.OTX, mem: MEM, key: "a"}); }
      else if (!on && st.vs >= 1 && !demo.on) D.dot(ctx, X, Ys, D.RED, 7);
      PO.put("ΔG < 0 : elle avance", [[a.L + 8, a.B - 11], [a.R - 8, a.B - 11, "right"], [a.R - 8, a.Y(0) + 14, "right"], [a.L + 8, a.Y(0) + 14]], {s: 13, c: D.GREEN, seul: 1}); PO.put("ΔG > 0 : n'avance pas", [[a.L + 8, a.T + 10], [a.R - 8, a.T + 10, "right"], [a.R - 8, a.Y(0) - 13, "right"]], {s: 13, c: D.RED, seul: 1});
      V.end();
      ro.set(0, mt ? "?" : D.fx(g, 1) + " kJ/mol"); ro.set(1, D.sg(ra, 3)); ro.set(2, mt || mq ? "?" : sg(tot) + " kJ/mol"); ro.set(3, D.fx(-g0.value / LN, 2) + " / " + (mt || mq ? "?" : D.fx(-tot / LN, 2)));
      nt("Une molécule dessinée dans le cytosol pour 0,5 mmol/L ; molécules et enzyme à la même échelle. " + (vrai ? "Enzyme : une sous-unité de la glutamine synthétase (glutamate + NH<sub>4</sub><sup>+</sup> + ATP → glutamine + ADP + Pi ; ΔG°′ de l'étape seule : +14,2 kJ/mol ; mécanisme simplifié). " : "Réactif et produit : réaction quelconque, dessinée comme glutamate → glutamine. ") + "ΔG calculé à [produit]/[réactif] = 1" + (vrai ? " et NH<sub>4</sub><sup>+</sup> à 1 mol/L" : "") + ", à 37 °C ; ΔG°′ de l'hydrolyse : −30,5 kJ/mol à pH 7 avec Mg<sup>2+</sup>. Le calcul dit le sens possible, rien sur la vitesse. [Pi] est gardé constant dans la démo. L'ATP consommé est refait en permanence, surtout par les mitochondries.", ""); }
    D.glow = D.glow || function(ctx, x, y, r, col, al){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = D.rad(ctx, x, y, 0, r, [[0, col], [1, D.rgba(col, 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); };
    function fleche(ctx, x0, y0, x1, y1, col, w){ var a = Math.atan2(y1 - y0, x1 - x0), h = 11; D.line(ctx, [[x0, y0], [x1 - Math.cos(a) * h * 0.8, y1 - Math.sin(a) * h * 0.8]], col, w); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(a - 0.5) * h * 1.15, y1 - Math.sin(a - 0.5) * h * 1.15); ctx.lineTo(x1 - Math.cos(a + 0.5) * h * 1.15, y1 - Math.sin(a + 0.5) * h * 1.15); ctx.closePath(); ctx.fill(); }
    prep(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; prep(); } } render(dt); }).play();
  }
});
})();

/* <v8 ub-c05-allosterie> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : deux hémoglobines (poumons, muscle) qui prennent et lâchent leurs O2, l'équation de Hill et la courbe en S ; une couleur par grandeur */
var M = D.M, H = 620, TAU = 6.283185307;
SFA.sim({
  id:"ub-c05-allosterie", ch:"c05", tag:"Régulation · sigmoïde",
  titre:"Allostérie : sigmoïde de Hill, effecteurs et rétro-inhibition",
  resume:"Une hémoglobine pleine dans les poumons, la même dans un muscle : quand un O₂ part, les autres suivent. La coopérativité (n) et les effecteurs (effet Bohr, BPG) décident de la quantité livrée.",
  but:"Glisse le point rouge sur la courbe : la pO₂ du muscle baisse et les sites se vident. Ramène n à 1 pour supprimer l'entraide entre les sites, puis change le P₅₀ avec l'effecteur. En mode enzyme, compare le tétramère sans et avec effecteur.",
  aRetenir:"Hill : Y = [S]ⁿ / (K₀,₅ⁿ + [S]ⁿ). n > 1 : coopérativité positive, courbe sigmoïde ; le passage de 10 % à 90 % de saturation demande un rapport [S]₉₀/[S]₁₀ = 81^(1/n) (81 pour n = 1, ≈ 5 pour n = 2,7). Hémoglobine : n ≈ 2,7 et P₅₀ ≈ 26 mmHg ; augmenter le P₅₀ (H⁺ et CO₂ : effet Bohr ; ou BPG) libère plus d'O₂ aux tissus. Rétro-inhibition : le produit final se lie à l'enzyme de tête de voie et augmente son K₀,₅.",
  piege:"La coopérativité ne rend pas l'enzyme « plus rapide » : elle la rend plus SENSIBLE à de petites variations de substrat autour de K₀,₅. Un effecteur allostérique ne se fixe pas au site actif.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = false, v = {x:100, n:2.7}, A1 = [1, 1, 1, 1], A2 = [1, 1, 1, 1], q1 = 0, q2 = 0, sep = 0;
    var pr = k.seg("Système", [["hb", "Hémoglobine / O₂"], ["enz", "Enzyme allostérique"], ["mic", "Michaélien (n = 1)"]], "hb", stop);
    var n = k.slider("Coefficient de Hill n", 1, 4, 0.1, 2.7, "", stop), K = k.slider("K₀,₅ (P₅₀ pour l'hémoglobine)", 1, 50, 0.5, 26, "", stop);
    var f = k.slider("Effecteur : facteur sur K₀,₅ (< 1 activateur, > 1 inhibiteur)", 0.25, 4, 0.05, 1, "×", stop), tis = k.slider("Repère : pO₂ des tissus (Hb) ou [S]", 1, 100, 1, 40, "", stop);
    var demo = D.demo(k, function(){ pr.set("hb"); K.set(26); f.set(1); drive(0); }), ro = k.readouts(["K₀,₅ effectif", "Saturation / activité au repère", "[S]₉₀ / [S]₁₀ = 81^(1/n)", "O₂ livré poumons (100) → repère"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function Yf(x, m, Ke){ return 1 / (1 + Math.pow(Ke / Math.max(x, 1e-9), m)); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v.x = va(t, [[2, 100], [4.4, 40], [8.9, 40], [10.9, 20], [26.2, 20], [26.9, 100]]); v.n = va(t, [[15.4, 2.7], [16.8, 1], [20.4, 1], [21.3, 2.7]]); tis.set(Math.round(v.x)); n.set(Math.round(v.n * 10) / 10); }
    var TI = [[0, "Comment le sang lâche-t-il son O_{2} ?", null],
      [4.6, [["Au repos, "], ["21 % des sites", "OR"], [" se vident"]], ["pO_{2} de 100 à 40 mmHg : de 97 % à 76 % de sites pleins", "de 97 % à 76 % de sites pleins"]],
      [8.8, "Pendant l'effort, l'O_{2} chute encore", null],
      [11.1, [["À l'effort, "], ["64 % des sites", "OR"], [" se vident"]], ["pO_{2} = 20 mmHg : il ne reste que 33 % de sites pleins", "il ne reste que 33 % de sites pleins"]],
      [15.2, "Et si les sites s'ignoraient ?", null],
      [17, [["Sans entraide : "], ["36 % seulement", "OR"]], ["la courbe n'est plus en S : elle descend trop doucement", "la courbe n'est plus en S"]],
      [21.3, "Un O_{2} part, les autres suivent", ["cette entraide s'appelle la coopérativité : 64 % au lieu de 36 %", "c'est la coopérativité : 64 % livrés"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 12 && p.x < A.R + 16 && p.y > A.T - 14 && p.y < A.B + 26; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; }
      if (type === "down" && h){ drag = true; stop(); } if (drag && (type === "down" || type === "drag")) tis.set(D.clamp(Math.round(A.ix(p.x)), 1, 100)); if (type === "up") drag = false; });
    function disque(ctx, x, y, r, col){ D.raw(ctx, function(){ D.disc(ctx, x, y, r, M.col(ctx, col)); }); }
    /* ligand : O2 (deux atomes accolés) ou substrat (un disque) */
    function lig(ctx, x, y, r, hb, a, al){ if (al <= 0.01) return; ctx.save(); ctx.globalAlpha *= al; if (hb){ var e = r * 0.62; disque(ctx, x - Math.cos(a) * e, y - Math.sin(a) * e, r * 0.8, "BL"); disque(ctx, x + Math.cos(a) * e, y + Math.sin(a) * e, r * 0.8, "BL"); } else disque(ctx, x, y, r, "BL"); ctx.restore(); }
    var SG = [[-1, -1], [1, 1], [1, -1], [-1, 1]];
    /* tétramère : deux dimères αβ ; q = 1 forme tendue (les dimères pivotent, la cavité s'ouvre, les sites se ferment) ; z = écartement des sous-unités indépendantes */
    function tetra(ctx, cx, cy, R, occ, q, z, hb){ var i, j, N = 50; for (i = 0; i < 4; i++){ var s = SG[i], al = s[0] * (0.15 * q), d = R * (0.475 + 0.045 * q + 0.14 * z) * (1 + 0.012 * Math.sin(T0 * 1.3 + i)), X0 = s[0] * d, Y0 = s[1] * d, x = cx + X0 * Math.cos(al) - Y0 * Math.sin(al), y = cy + X0 * Math.sin(al) + Y0 * Math.cos(al), r = R * (0.5 - 0.05 * z), a0 = Math.atan2(s[1], s[0]) + al;
        D.raw(ctx, function(){ ctx.beginPath(); for (j = 0; j <= N; j++){ var g = TAU * j / N, rr = r * (1 + 0.045 * Math.cos(3 * (g - a0)) + 0.03 * Math.cos(2 * (g - a0) + 1)); ctx[j ? "lineTo" : "moveTo"](x + rr * Math.cos(g), y + rr * Math.sin(g)); } ctx.closePath(); ctx.fillStyle = M.col(ctx, M.pale(ctx, "EN", i % 2 === 0 ? 0.90 : 0.80)); ctx.fill(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.8; ctx.stroke(); });
        /* site : poche, étroite dans la forme tendue */
        var px = x + Math.cos(a0) * r * 0.30, py = y + Math.sin(a0) * r * 0.30, rp = R * (0.215 - 0.045 * q); M.cercle(ctx, px, py, rp, "EN", 1.3, true); var o = occ[i], e = 1 - o, w = D.ease(e); lig(ctx, px + Math.cos(a0) * R * 1.0 * w, py + Math.sin(a0) * R * 1.0 * w, R * 0.105, hb, 0.6 + T0 * 0.5 + i * 1.6, 1 - D.u(e, 0.55, 1)); } }
    /* ligands libres : nombre proportionnel à la concentration, toujours hors du tétramère */
    function libres(ctx, x0, x1, y0, y1, nb, cx, cy, R, hb, g){ var i = 0, j = 0, w = x1 - x0 - 22, hh = y1 - y0 - 22, L = R * 1.12 + 5; for (; i < nb && j < 400; j++){ var x = x0 + 11 + w * ((j * 0.618034 + 0.17 + g * 0.37) % 1), y = y0 + 11 + hh * ((j * 0.754878 + 0.29 + g * 0.23) % 1), dx = x - cx, dy = y - cy; if (Math.pow(Math.abs(dx), 4) + Math.pow(Math.abs(dy), 4) < Math.pow(L, 4)) continue; i++; lig(ctx, D.clamp(x + 4 * Math.sin(T0 * 0.9 + j * 1.9), x0 + 8, x1 - 8), D.clamp(y + 4 * Math.sin(T0 * 0.8 + j * 2.7), y0 + 8, y1 - 8), 3.3, hb, T0 * 0.8 + j * 2, D.clamp(nb - i + 1, 0, 1) * 0.85); } }
    function pas(A, nb, dt){ for (var i = 0; i < 4; i++){ var g = i < nb ? 1 : 0; A[i] += D.clamp(g - A[i], -dt * 1.5, dt * 1.5); } }
    function render(dt){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, m = pr.value, hb = m === "hb", nn = on ? v.n : m === "mic" ? 1 : +n.value, x = on ? v.x : +tis.value, K0 = +K.value, fe = +f.value, Ke = K0 * fe, eff = Math.abs(fe - 1) > 0.02, Yx = Yf(x, nn, Ke), Y1 = hb ? Yf(100, nn, Ke) : Yf(x, nn, K0), pc = function(z){ return Math.round(z * 100); }, liv = pc(Y1) - pc(Yx), nK = D.nz(Ke, 2), nX = D.nz(x, 0), nN = D.nz(nn, 1);
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else if (hb) M.head(ctx, W, liv > 0 ? [[liv + " % des sites", "OR"], [" se vident dans le muscle"]] : "Aucun O_{2} n'est livré", ["de " + pc(Y1) + " % de sites pleins dans les poumons à " + pc(Yx) + " %", "de " + pc(Y1) + " % à " + pc(Yx) + " % de sites pleins"]);
      else M.head(ctx, W, [["*v*", "RO"], [D.sg(Yx * 100, 0)], [pc(Yx) + " %", "RO"], [" de *V*_{max}"]], !eff ? (nn > 1.05 ? ["les quatre sites s'entraident : courbe en S"] : ["les quatre sites sont indépendants : pas de S"]) : fe > 1 ? ["l'inhibiteur freine : " + pc(Y1) + " % sans lui, à la même [S]", "l'inhibiteur freine : " + pc(Y1) + " % sans lui"] : ["l'activateur aide : " + pc(Y1) + " % sans lui, à la même [S]", "l'activateur aide : " + pc(Y1) + " % sans lui"]);
      /* ---- équation de Hill ---- */
      var Xs = hb ? "pO_{2}" : "[S]", Ks = hb ? "P_{50}" : nn > 1.001 ? "K_{0,5}" : "K_{m}", en = "^{*n*}", L = [hb ? ["*Y*", "RO"] : {f:[["*v*", "RO"], "*V*_{max}"]}, " = ", {f:[[Xs + en, "BL"], [[Ks + en, "VE"], " + ", [Xs + en, "BL"]]]}], ex = "^{" + nN + "}";
      if (!mob) L = L.concat([" = ", {f:[[nX + ex, "BL"], [[nK + ex, "VE"], " + ", [nX + ex, "BL"]]]}]); L = L.concat([" ≈ ", [D.fx(Yx, 2), "RO"]]); M.eq(ctx, L, W / 2, 106, {s:mob ? 29 : 31, mx:W - (mob ? 40 : 60)});
      /* ---- deux milieux, le même tétramère ---- */
      var gap = mob ? 26 : 44, pw = (W - 40 - gap) / 2, y0 = 176, y1 = 312, R = Math.min(56, pw * 0.335), cy = (y0 + y1) / 2, xa = 20 + pw / 2, xb = W - 20 - pw / 2;
      pas(A1, Math.round(4 * Y1), dt); pas(A2, Math.round(4 * Yx), dt); var co = nn > 1.3, tq = function(Y){ return co && Math.round(4 * Y) < 2 ? 1 : 0; }; q1 += (tq(Y1) - q1) * Math.min(1, dt * 4); q2 += (tq(Yx) - q2) * Math.min(1, dt * 4); sep += ((nn < 1.05 ? 1 : 0) - sep) * Math.min(1, dt * 4);
      [[20, xa, A1, q1, hb ? 100 : x, 0, Y1], [W - 20 - pw, xb, A2, q2, x, 1, Yx]].forEach(function(z){ D.raw(ctx, function(){ D.rr(ctx, z[0], y0, pw, y1 - y0, 10); ctx.strokeStyle = M.col(ctx, "GR"); ctx.lineWidth = 1.2; ctx.stroke(); }); libres(ctx, z[0], z[0] + pw, y0, y1, z[4] / 4, z[1], cy, R, hb, z[5]); tetra(ctx, z[1], cy, R, z[2], z[3], sep, hb);
        /* effecteur : un triangle fixé loin des sites, entre les deux dimères */
        if (eff && (hb || z[5])) D.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, "OR"); var e = R * 0.15; ctx.beginPath(); ctx.moveTo(z[1], cy - e * 1.15); ctx.lineTo(z[1] + e, cy + e * 0.7); ctx.lineTo(z[1] - e, cy + e * 0.7); ctx.closePath(); ctx.fill(); });
        M.T(ctx, M.pick(ctx, ["en moyenne " + D.fx(4 * z[6], 1) + (hb ? " O_{2}" : " S") + " pour 4 sites", D.fx(4 * z[6], 1) + (hb ? " O_{2}" : " S") + " pour 4 sites"], 16, "i", pw + 10), z[1], y1 + 16, {s:16, st:"i", a:"center"}); });
      var la = hb ? ["poumons", "pO_{2} = 100 mmHg", "100 mmHg"] : ["sans effecteur", "[S] = " + nX, "[S] = " + nX], lb = hb ? ["muscle", "pO_{2} = " + nX + " mmHg", nX + " mmHg"] : [eff ? "avec effecteur" : "sans effecteur", "[S] = " + nX, "[S] = " + nX]; G.P = [la, lb];
      M.fl(ctx, W / 2 - gap / 2 + 4, cy, W / 2 + gap / 2 - 3, cy, "EN", 2);
      /* ---- courbe ---- */
      var A = M.axes(ctx, {L:mob ? 54 : 62, R:W - 36, T:372, B:530, x0:0, x1:hb ? 110 : 105, y0:0, y1:1.2, quad:true, xt:[20, 40, 60, 80, 100].map(function(z){ return [z, String(z)]; }), yt:[[0.25, "25"], [0.5, "50"], [0.75, "75"], [1, "100"]], ny:hb ? "*Y*, sites pleins (%)" : "*v* (% de *V*_{max})"}), X = A.X(x), Y = A.Y(Yx), cr = function(mm, kk){ return function(z){ return z <= 0 ? 0 : Yf(z, mm, kk); }; }; G.A = A;
      if (on && v.n < 2.65) M.courbe(ctx, cr(2.7, Ke), A, 0, 110, M.pale(ctx, "EN", 0.5), 1.6, [4, 4]); if (!on && eff) M.courbe(ctx, cr(nn, K0), A, 0, 110, M.pale(ctx, "EN", 0.5), 1.6, [4, 4]);
      if (Ke <= 104){ var xk = A.X(Ke), yk = A.Y(0.5); M.line(ctx, [[A.L, yk], [xk, yk], [xk, A.B]], "VE", 1.6, [4, 4]); M.pt(ctx, xk, yk, "VE", 4); var dK = xk > A.R - 40; M.T(ctx, Ks, dK ? xk - 7 : xk + 7, A.B - 14, {s:17, c:"VE", a:dK ? "right" : "left"}); }
      M.courbe(ctx, cr(nn, Ke), A, 0, hb ? 110 : 105, "EN", 3);
      if (hb){ var yh = A.Y(Y1), xh = A.X(100); M.line(ctx, [[xh, yh], [X, yh]], "OR", 1.5, [4, 4]); if (Y - yh > 16){ M.fl(ctx, X, yh, X, Y - 9, "OR", 3, 11); M.T(ctx, liv + (on && v.n < 2.65 ? " %" : " % livrés"), X > xh - 92 ? xh : X - 2, yh - 14, {s:18, c:"OR", st:"b", a:X > xh - 92 ? "right" : "left"}); } M.pt(ctx, xh, yh, "BL", 6); M.T(ctx, "poumons", xh + 8, yh + 20, {s:16, c:"BL", a:"right"}); }
      M.line(ctx, [[A.L, A.B], [X, A.B]], "BL", 4); M.T(ctx, hb ? "pO_{2} (mmHg)" : "[S] (unités arbitraires)", A.R + 12, A.B + 34, {s:16, a:"right"}); M.poi(ctx, X, Y, "RO", 8, T0);
      M.leg(ctx, W, H - 25, hb ? [["pO_{2} : pression d'oxygène", "BL"], ["P_{50} : moitié des sites pleins", "VE"], ["*Y* : sites pleins", "RO"]] : [["[S] : substrat", "BL"], [Ks + " : [S] qui donne *V*_{max}/2", "VE"], ["*v* : vitesse", "RO"]], mob ? 14.5 : 15.5);
      [[xa, la], [xb, lb]].forEach(function(z){ M.T(ctx, M.pick(ctx, [z[1][0] + " : " + z[1][1], z[1][0] + " : " + z[1][2]], 16, "", pw + gap * 0.5), z[0], y0 - 13, {s:16, a:"center", mx:pw + gap * 0.5}); });
      V.end();
      ro.set(0, D.nz(Ke, 2) + (hb ? " mmHg" : "")); ro.set(1, pc(Yx) + " %"); ro.set(2, D.fx(Math.pow(81, 1 / nn), 1)); ro.set(3, hb ? liv + " points de saturation" : "—");
      nt(hb ? (eff ? (fe > 1 ? "H⁺, CO₂ ou BPG : P₅₀ passe de " + D.nz(K0, 1) + " à " + D.nz(Ke, 2) + " mmHg, la courbe glisse à droite (tirets : sans effecteur). Ici, elle glisse aussi aux poumons, comme avec le BPG ; H⁺ et CO₂, eux, montent surtout dans le muscle. " : "P₅₀ plus bas : l'hémoglobine retient davantage son O₂, comme l'hémoglobine fœtale. ") : nn < 1.05 ? "n = 1 : chaque site travaille seul, comme dans la myoglobine ; la courbe est une hyperbole. " : "Forme relâchée (R) : sites ouverts, O₂ bien tenu. Forme tendue (T) : les deux moitiés pivotent et les sites se ferment. ") + "Dessin schématique : on arrondit au nombre entier d'O₂ le plus proche ; la moyenne est écrite dessous." : (eff ? (fe > 1 ? "Rétro-inhibition : le produit final (triangle) se fixe loin des sites actifs et K₀,₅ passe de " + D.nz(K0, 1) + " à " + D.nz(Ke, 2) + ". À faible [S], la voie s'éteint." : "Activateur (triangle) : K₀,₅ passe de " + D.nz(K0, 1) + " à " + D.nz(Ke, 2) + ", l'enzyme travaille dès les faibles [S].") : "Bouge l'effecteur : il se fixe entre les sous-unités, pas dans un site actif, et déplace K₀,₅.") + " Tirets : sans effecteur.", ""); }
    k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c05-allosterie> */
