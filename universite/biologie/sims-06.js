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
/* Biologie BA1 · chapitre 6 : métabolisme énergétique */
(function(){
var P = function(S){ return S.draw.palette; };
function rng(seed){ var a = seed >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function axIn(S, c, r, o){ o = o || {}; o.l = r.x + (o.pl == null ? 44 : o.pl); o.r = Math.max(4, c.W - r.x - r.w + (o.pr == null ? 10 : o.pr)); o.t = r.y + (o.pt == null ? 16 : o.pt); o.b = Math.max(4, c.H - r.y - r.h + (o.pb == null ? 32 : o.pb)); return S.draw.axes(c, o); }
function cl(x){ return Math.max(0, Math.min(1, x)); }
function ease(t){ t = cl(t); return t * t * (3 - 2 * t); }
/* jeton moléculaire : pastille arrondie avec texte */
function tok(c, S, x, y, txt, col, al, sz){ var ctx = c.ctx; sz = sz || 9.5; ctx.save(); ctx.globalAlpha = al == null ? 1 : al; ctx.font = "800 " + sz + "px Mulish, system-ui, sans-serif"; var w = ctx.measureText(txt).width + 8, h = sz + 6;
  ctx.fillStyle = col; S.draw.rrect(c, x - w / 2, y - h / 2, w, h, h / 2); ctx.fill(); ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, x, y + 0.5); ctx.restore(); }
/* position le long d'une ligne brisée pts à la fraction u */
function along(pts, u){ u = cl(u); var L = 0, i, seg = []; for (i = 1; i < pts.length; i++){ var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  var s = u * L; for (i = 0; i < seg.length; i++){ if (s <= seg[i] || i === seg.length - 1){ var f = seg[i] ? Math.min(1, s / seg[i]) : 1; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; } s -= seg[i]; } return pts[pts.length - 1]; }
/* flux de particules : spawn(rate) + avance le long d'un chemin */
function Stream(path, dur, col, txt, sz){ this.path = path; this.dur = dur; this.col = col; this.txt = txt; this.sz = sz; this.ps = []; this.acc = 0; }
Stream.prototype.step = function(dt, rate){ this.acc += dt * rate; while (this.acc > 1){ this.acc--; this.ps.push(0); } for (var i = 0; i < this.ps.length; i++) this.ps[i] += dt / this.dur; this.ps = this.ps.filter(function(u){ return u < 1; }); };
Stream.prototype.draw = function(c, S, path){ var self = this; if (path) this.path = path; this.ps.forEach(function(u){ var p = along(self.path, u), al = u > 0.85 ? (1 - u) / 0.15 : u < 0.08 ? u / 0.08 : 1;
  if (self.txt == null) ball(c, p[0], p[1], self.sz || 4, self.col, al); else tok(c, S, p[0], p[1], self.txt, self.col, al, self.sz); }); };
function ball(c, x, y, r, col, al){ var ctx = c.ctx; ctx.save(); ctx.globalAlpha = al == null ? 1 : al; var g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(.35, col); g.addColorStop(1, col); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); }
function route(c, pts, col){ var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha = 0.22; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore(); }
function keyRow(c, S, items, x, y, W){ var cx = x; items.forEach(function(it){ c.ctx.save(); c.ctx.font = "700 10px Mulish, system-ui, sans-serif"; var w = c.ctx.measureText(it[1]).width; c.ctx.restore(); if (cx + w + 18 > W){ cx = x; y += 15; } ball(c, cx + 4, y, 4, it[0]); S.draw.text(c, it[1], cx + 11, y, {size:10, align:"left", color:"#2c3a4e"}); cx += w + 24; }); }
function mito(c, x, y, w, h){ var ctx = c.ctx; ctx.save(); ctx.fillStyle = "#fde7d4"; ctx.strokeStyle = "#c46a2b"; ctx.lineWidth = 2.5; S0rr(ctx, x, y, w, h, Math.min(h / 2, 40)); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(196,106,43,.6)"; ctx.fillStyle = "#f9d6b8"; ctx.lineWidth = 1.4; var n = Math.max(3, Math.floor(w / 40)), dep = Math.min(26, h * 0.2); for (var i = 0; i < n; i++){ var cx = x + w * (i + 0.5) / n, up = i % 2 === 0, y0 = up ? y + 3 : y + h - 3, y1 = up ? y + 3 + dep : y + h - 3 - dep; ctx.beginPath(); ctx.moveTo(cx - 5, y0); ctx.lineTo(cx - 4, y1); ctx.arc(cx, y1, 4, Math.PI, 0, !up); ctx.lineTo(cx + 5, y0); ctx.fill(); ctx.stroke(); }
  ctx.restore(); }
function S0rr(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

/* 1. Bilan de l'oxydation complète du glucose */
/* <v8 ub-c06-bilan-glucose> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : une grande mitochondrie en coupe, les six carbones du glucose suivis un par un, et un plateau où chaque pastille vaut un ATP */
var H = 620, TAU = 6.283185307, FIN = 19.2, TF = 25.6, AMB = "#d98a12", CYT = "#6aa5dc", MIT = "#c46a2b";
SFA.sim({
  id:"ub-c06-bilan-glucose", ch:"c06", tag:"Bilan",
  titre:"Bilan ATP d'une molécule de glucose",
  resume:"Suis les six carbones d'un glucose, du cytosol à la chaîne respiratoire : 4 ATP faits directement, 12 porteurs d'électrons, et le plateau se remplit jusqu'à 32.",
  but:"Glisse le curseur sous la mitochondrie pour avancer ou reculer dans l'oxydation : glycolyse, cycle de Krebs, chaîne respiratoire. Touche la navette, sur la membrane, pour en changer, puis règle les rendements par coenzyme : chaque pastille vaut un ATP.",
  aRetenir:"Par glucose : 4 ATP (ou GTP) de phosphorylation au niveau du substrat (2 nets en glycolyse + 2 au cycle de Krebs), 10 NADH et 2 FADH₂. Avec 2,5 ATP/NADH et 1,5 ATP/FADH₂ : 4 + 25 + 3 = 32 ATP (navette malate-aspartate) ; avec la navette glycérol-phosphate, les 2 NADH cytosoliques ne valent plus que 1,5 : 30 ATP. Les anciennes valeurs 3 et 2 donnaient 36 à 38.",
  piege:"Les 2 NADH de la glycolyse sont cytosoliques : ils ne traversent pas la membrane interne, leur rendement dépend de la navette. Et le carbone : 2 CO₂ viennent de la pyruvate déshydrogénase, 4 du cycle de Krebs, 0 de la chaîne respiratoire (l'O₂ finit en H₂O). C'est un bilan : en vrai, les 2 CO₂ d'un tour de Krebs ne sont pas les 2 carbones qui viennent d'entrer.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), T0 = 0, tl = 0, G = {}, drag = false;
    var nav = k.seg("Navette des NADH cytosoliques", [["ma", "Malate-aspartate"], ["gp", "Glycérol-phosphate"]], "ma", touche), pn = k.slider("ATP par NADH (matrice)", 1.5, 3, 0.1, 2.5, "", touche), pf = k.slider("ATP par FADH₂", 1, 2, 0.1, 1.5, "", touche);
    var demo = D.demo(k, function(){ nav.set("ma"); pn.set(2.5); pf.set(1.5); tl = 0; }), ro = k.readouts(["ATP directs (substrat)", "ATP de la chaîne", "Total / glucose", "CO₂ libérés"]), nt = D.note(k);
    function touche(){ demo.stop(); tl = FIN; }
    /* temps de la démo → temps de l'histoire (celui du curseur) : plus vite dans la mitochondrie, plus lent quand il y a un résultat à lire */
    var HT = [[0, 0], [6.1, 6.1], [9.3, 10.5], [12.3, 12.3], [16.2, 15.8], [19.9, FIN], [25.6, FIN + 5.7]]; function hist(t){ var i = 1; while (i < HT.length - 1 && t > HT[i][0]) i++; return D.lerp(HT[i - 1][1], HT[i][1], D.u(t, HT[i - 1][0], HT[i][0])); }
    var TI = [[0, "Combien d'ATP pour un glucose ?", ""],
      [3.4, [["Glycolyse : "], ["2 ATP seulement", AMB]], ""],
      [6, "La suite, dans la mitochondrie", ""],
      [10.3, [["Krebs : "], ["2 ATP de plus", AMB]], ""],
      [12.3, [["Le vrai butin : "], ["12 porteurs d'électrons", D.BLUE]], ""],
      [15.8, [["Ils se déchargent", D.BLUE], [" à la chaîne"]], ""],
      [FIN, [["Total : "], ["32 ATP", D.GREEN], [", 28 par la chaîne"]], ["4 + 10 × 2,5 + 2 × 1,5 = 32"]]];
    c.pointer(function(type, q){ var p = V.pt(q), a = G.nav && D.inBox(G.nav, p, 8), b = G.bar && p.y > G.bar[1] - 16 && p.y < G.bar[1] + 32 && p.x > G.bar[0] - 14 && p.x < G.bar[2] + 14; if (type === "move"){ c.cv.style.cursor = b ? "ew-resize" : a ? "pointer" : "default"; return; }
      if (type === "down"){ drag = b; if (a) nav.set(nav.value === "ma" ? "gp" : "ma"), touche(); } if (drag && (type === "down" || type === "drag")){ demo.stop(); tl = D.clamp((p.x - G.bar[0]) / (G.bar[2] - G.bar[0]), 0, 1) * FIN; } if (type === "up") drag = false; });
    function boule(ctx, x, y, r, col){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.5, [[0, D.shade(col, 0.55)], [0.5, col], [1, D.shade(col, -0.3)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
    function liens(ctx, P){ D.line(ctx, P, "#8f9bab", 4); } var NO = "#4a5668";
    function co2(ctx, x, y, a){ if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; boule(ctx, x - 9, y, 5.6, "#d2453a"); boule(ctx, x + 9, y, 5.6, "#d2453a"); boule(ctx, x, y, 7, NO); ctx.restore(); }
    function jeton(ctx, x, y, t, col, a){ if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(20,40,80,.28)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; D.rr(ctx, x - 23, y - 9, 46, 18, 9); ctx.fillStyle = col; ctx.fill(); ctx.restore(); D.T(ctx, t, x, y + 0.5, {s:12.8, w:800, c:"#ffffff"}); }); ctx.restore(); }
    function piece(ctx, x, y, r, col){ D.raw(ctx, function(){ D.disc(ctx, x, y + 1.5, r, D.shade(col, -0.3)); ctx.fillStyle = D.lin(ctx, 0, y - r, 0, y + r, [[0, D.shade(col, 0.28)], [1, col]]); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }); }
    function L2(a, b, u){ return [D.lerp(a[0], b[0], u), D.lerp(a[1], b[1], u)]; }
    /* mitochondrie en coupe : membrane externe, espace, membrane interne et ses crêtes */
    function mito(ctx, x, y, w, h, F){ var r = 60; ctx.save(); D.raw(ctx, function(){ ctx.shadowColor = D.dk(ctx) ? "rgba(0,0,0,.5)" : "rgba(110,60,20,.28)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.dk(ctx) ? "#3b2a22" : "#f3c094"; ctx.fill(); }); ctx.restore();
      D.raw(ctx, function(){ var dk = D.dk(ctx), e1 = dk ? "#d98b52" : "#bd6128", fd = dk ? "#4a3226" : "#f5c9a2", mt = dk ? ["#22262f", "#2c2624"] : ["#fff8ef", "#ffeeda"]; ctx.strokeStyle = D.lin(ctx, 0, y, 0, y + h, [[0, D.shade(e1, 0.3)], [1, e1]]); ctx.lineWidth = 5; D.rr(ctx, x + 2.5, y + 2.5, w - 5, h - 5, r - 2); ctx.fillStyle = fd; ctx.fill(); ctx.stroke(); var i = 14; D.rr(ctx, x + i, y + i, w - 2 * i, h - 2 * i, r - i); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, mt[0]], [1, mt[1]]]); ctx.fill(); ctx.strokeStyle = e1; ctx.lineWidth = 3; ctx.stroke();
        F.forEach(function(f){ var up = f[1] > 0, yb = up ? y + i : y + h - i, d = f[1], hw = 8; ctx.beginPath(); ctx.moveTo(f[0] - hw - 1, yb - (up ? 3 : -3)); ctx.lineTo(f[0] - hw, yb + d - (up ? hw : -hw)); ctx.arc(f[0], yb + d - (up ? hw : -hw), hw, Math.PI, 0, up); ctx.lineTo(f[0] + hw + 1, yb - (up ? 3 : -3)); ctx.fillStyle = fd; ctx.fill(); ctx.stroke(); }); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = on ? Math.min(tl, FIN + 2) : tl, mob = W < 420, h = D.titre(tl, TI), n = +pn.value, f = +pf.value, gp = nav.value === "gp", cy = gp ? 2 * f : 2 * n, tot = 4 + cy + 8 * n + 2 * f, i, j, E = D.ease, U = D.u;
      var fin = t >= FIN - 0.01, dir = (t >= 3.1 ? 1 : 0) + (t >= 3.3 ? 1 : 0) + (t >= 9 ? 1 : 0) + (t >= 10.3 ? 1 : 0), ox = (tot - 4) * (fin ? 1 : U(t, 16.3, 18.9)), nT = D.nz(tot, 1);
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(tl, h[0], h[0] + 0.3)); else if (fin) D.head(ctx, W, [["Total : "], [nT + " ATP", D.GREEN], [" par glucose"]], gp ? ["4 directs + 8 NADH × " + D.nz(n, 1) + " + 4 FADH_{2} × " + D.nz(f, 1) + " = " + nT, "4 + 8 × " + D.nz(n, 1) + " + 4 × " + D.nz(f, 1) + " = " + nT] : ["4 directs + 10 NADH × " + D.nz(n, 1) + " + 2 FADH_{2} × " + D.nz(f, 1) + " = " + nT, "4 + 10 × " + D.nz(n, 1) + " + 2 × " + D.nz(f, 1) + " = " + nT]); else D.head(ctx, W, [["À ce stade : "], [D.nz(dir + ox, ox ? 1 : 0) + " ATP", ox ? D.GREEN : AMB]], t < 2.2 ? "le glucose est encore entier" : t < 6 ? "glycolyse, dans le cytosol" : t < 10.4 ? "pyruvates, puis cycle de Krebs, dans la matrice" : t < 15.8 ? "les 12 porteurs d'électrons sont chargés" : "les électrons vont à l'O_{2}");
      /* ---- décor ---- */
      var mx = 12, my = 208, mw = W - 24, mh = 208, bot = my + mh - 14, kx = W * (mob ? 0.41 : 0.42), ky = 314, kR = 42, sx = W * 0.5; mito(ctx, mx, my, mw, mh, [[W * 0.26, 34], [W * 0.18, -30], [W * 0.29, mob ? -20 : -26]].concat(mob ? [] : [[W * 0.13, 46], [W * 0.40, -20]]));
      D.T(ctx, "cytosol", W - 20, 100, {s:14, w:700, c:D.MUT, a:"right"}); D.T(ctx, "matrice", mob ? 31 : W * 0.08, 348, {s:14, w:700, c:"#9a4d17", a:"left"});
      /* cycle de Krebs */
      var sp = (t > 7.8 && t < 10.5) || fin ? 1 : 0, wa = T0 * 0.5 + (t > 7.8 ? Math.min(t, 10.4) * 2.4 : 0); ctx.strokeStyle = "#e7b58c"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(kx, ky, kR, 0, TAU); ctx.stroke(); ctx.strokeStyle = MIT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(kx, ky, kR + 5, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(kx, ky, kR - 5, 0, TAU); ctx.stroke(); for (i = 0; i < 3; i++){ var a = wa + i * TAU / 3; D.arrow(ctx, kx + Math.cos(a) * kR, ky + Math.sin(a) * kR, kx + Math.cos(a + 0.34) * kR, ky + Math.sin(a + 0.34) * kR, MIT, 2.6, 9); }
      D.T(ctx, "cycle", kx, ky - 9, {s:14, w:800, c:"#9a4d17"}); D.T(ctx, "de Krebs", kx, ky + 9, {s:14, w:800, c:"#9a4d17"});
      /* chaîne respiratoire et ATP synthase sur la membrane interne */
      var c0 = W * 0.50, c1 = Math.min(W - 118, W * 0.74), ys = bot, xs = Math.min(W - 82, W * 0.82), act = (t > 16 && t < 19) || (fin && !on) || (on && tl > FIN); ["#7a5bc0", "#2f8f6f", "#2f6fb5", "#1f8c9a"].forEach(function(q, z){ var x = D.lerp(c0, c1, z / 3); ctx.fillStyle = D.lin(ctx, 0, ys - 13, 0, ys + 12, [[0, D.shade(q, 0.25)], [1, q]]); D.rr(ctx, x - 8, ys - 13, 16, 24, 6); ctx.fill(); if (z < 3 && act){ var ee = (T0 * 1.6 + z * 0.3) % 1, xe = D.lerp(x, D.lerp(c0, c1, (z ? z + 1 : 2) / 3), ee); D.disc(ctx, xe, ys - 1, 3.2, "#f2c230"); } });
      ctx.fillStyle = "#2f8f6f"; D.rr(ctx, xs - 9, ys - 6, 18, 14, 5); ctx.fill(); ctx.fillStyle = "#1f6f55"; ctx.fillRect(xs - 2.5, ys - 20, 5, 16); var ra = act ? T0 * 5 : T0 * 0.2; for (i = 0; i < 3; i++){ var g = ra + i * TAU / 3; boule(ctx, xs + Math.cos(g) * 6.5, ys - 26 + Math.sin(g) * 4, 7.5, ["#2f8f6f", "#57b592", "#1f7558"][i]); }
      var aC = fin ? U(t, FIN - 0.01, FIN + 0.5) : 1 - U(t, 15.5, 15.8); if (fin && !on) aC = 1; ctx.save(); ctx.globalAlpha *= aC; D.T(ctx, "chaîne respiratoire", xs - 20, ys - 28, {s:14, w:800, c:"#9a4d17", a:"right"});
      if (fin){ var xr = W - (mob ? 88 : 122); D.T(ctx, D.nz(tot - 4, 1) + " ATP", xr, 278, {s:mob ? 26 : 38, w:800, c:D.GREEN}); D.T(ctx, "par la chaîne", xr, mob ? 304 : 312, {s:mob ? 15 : 17, w:800, c:D.GREEN}); D.T(ctx, "+ 2 ATP", mob ? W * 0.385 : W * 0.41, 257, {s:15, w:800, c:D.OTX}); D.T(ctx, "glycolyse : + 2 ATP", 24, 126, {s:mob ? 15 : 17, w:800, c:D.OTX, a:"left"}); } ctx.restore();
      /* navette : une porte sur les deux membranes */
      ctx.fillStyle = D.lin(ctx, sx - 11, 0, sx + 11, 0, [[0, D.shade(gp ? D.GREEN : D.BLUE, 0.35)], [1, gp ? D.GREEN : D.BLUE]]); D.rr(ctx, sx - 11, my - 5, 22, 27, 7); ctx.fill(); D.raw(ctx, function(){ ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(sx - 2, my - 1, 4, 19); }); G.nav = [sx - 16, my - 10, sx + 16, my + 24]; if (!on) D.appel(ctx, sx, my + 8, 15, gp ? D.GREEN : D.BLUE, T0);
      var cn = gp ? D.GREEN : D.BLUE, l2 = gp ? "glycérol-phosphate" : "malate-aspartate"; if (mob){ D.T(ctx, "navette", sx + 27, my - 33, {s:14, w:800, c:cn, a:"left"}); D.fit(ctx, l2, sx + 27, my - 15, W - sx - 43, {s:14, w:800, c:cn, a:"left"}); } else D.T(ctx, "navette " + l2, sx + 30, my - 16, {s:14.5, w:800, c:cn, a:"left"});
      /* ---- carbones ---- */
      var gx = mob ? 64 : 72, gy = 147, uS = E(U(t, 2.2, 2.9)), P = [0, 1].map(function(z){ var s = z ? 1 : -1, A = []; for (i = 0; i < 3; i++){ var an = -1.5708 + s * (0.5236 + i * 1.0472); A.push([gx + Math.cos(an) * 33, gy + Math.sin(an) * 33]); } return A; });
      function tenue(z){ return [gx - 8, gy - 24 + z * 48]; } function chaine(p, m, s){ var A = []; for (var z = 0; z < m; z++) A.push([p[0] + (z - 1) * 15 * s, p[1] + (z % 2 ? 6 : -4) * s]); return A; }
      var nc = 0; [0, 1].forEach(function(z){ var q = chaine(tenue(z), 3, 1.32), dz = (1 - z) * 0.25, pdh = [W * (mob ? 0.19 : 0.19), 274 + z * 30], uT = E(U(t, 6 + dz, 7 + dz)), t7 = 7.1 + dz, tw = 7.8 + z * 1.3, m, A;
        if (t < 2.9){ A = P[z].map(function(p, y){ return L2(p, q[y], uS); }); if (z === 0 && uS < 0.02) liens(ctx, P[0].concat([P[1][2], P[1][1], P[1][0], P[0][0]])); else liens(ctx, A); A.forEach(function(p){ boule(ctx, p[0], p[1], 13, NO); }); }
        else if (t < tw){ var o = tenue(z), ctr = uT < 1 ? L2(o, pdh, uT) : L2(pdh, [kx - kR, ky], E(U(t, t7 + 0.15, tw))); A = chaine(ctr, t < t7 ? 3 : 2, D.lerp(1.32, 0.9, uT)); liens(ctx, A); A.forEach(function(p){ boule(ctx, p[0], p[1], D.lerp(13, 9, uT), NO); }); }
        else if (t < tw + 1.3){ var ut = (t - tw) / 1.3; m = ut < 0.35 ? 2 : ut < 0.6 ? 1 : 0; for (i = 0; i < m; i++){ var an = Math.PI + ut * TAU - i * 0.3; boule(ctx, kx + Math.cos(an) * kR, ky + Math.sin(an) * kR, 8.5, NO); } }
        [[t7, pdh[0], pdh[1] - 8, -12], [tw + 0.45, kx - 12, ky - kR - 10, -8], [tw + 0.78, kx - 24, ky - kR - 6, -14]].forEach(function(e, y){ if (t >= e[0]) nc++; var u = (t - e[0]) / 1.5; if (u > 0 && u < 1) co2(ctx, e[1] + e[3] * u * 1.5, e[2] - (e[2] - 102) * E(u), 1 - U(u, 0.75, 1)); }); });
      if (t < 2.2) D.T(ctx, "glucose : 6 carbones", gx + 56, gy, {s:mob ? 15 : 17, w:800, a:"left"}); else if (t > 3.6 && t < 6) D.T(ctx, mob ? "2 pyruvates" : "2 pyruvates, 3 carbones chacun", gx + 36, gy - 32, {s:15, w:800, a:"left"});
      /* ---- transporteurs : 2 du cytosol, 8 NADH et 2 FADH2 de la matrice ---- */
      var x0 = W - (mob ? 112 : 146), K = [], ch = [D.lerp(c0, c1, 0.1), ys - 14]; function pose(s){ return [x0 + (s % 2) * 48, 242 + Math.floor(s / 2) * 20]; }
      [0, 1].forEach(function(z){ var tw = 7.8 + z * 1.3; K.push({t:7.1 + (1 - z) * 0.25, p:[W * 0.2 + 12, 252 + z * 24], s:z, n:"NADH", c:D.BLUE}); [0.3, 0.52, 0.95].forEach(function(q, y){ K.push({t:tw + q * 1.3, p:[kx + kR + 24, ky - 4], s:[3, 2, 5, 4, 7, 6][z * 3 + y], n:"NADH", c:D.BLUE}); }); K.push({t:tw + 0.95, p:[kx + kR + 24, ky + 27], s:9 - z, n:"FADH_{2}", c:D.GREEN}); var tg = 12.65 + (1 - z) * 0.6; K.unshift({t:3, p:[gx + 62, gy - 24 + z * 48], s:10 + z, n:gp && t > tg ? "FADH_{2}" : "NADH", c:gp && t > tg ? D.GREEN : CYT, cy:1}); });
      K.forEach(function(q){ if (t < q.t) return; var b = pose(q.s), d = 15.9 + (11 - q.s) * 0.2, p, al = 1; if (q.cy){ var zz = q.s - 10, w1 = [sx, 154 + zz * 24], u1 = E(U(t, q.t, q.t + 0.7)), u2 = U(t, 12.9 - zz * 0.6, 13.6 - zz * 0.6); p = u2 <= 0 ? L2(q.p, w1, u1) : u2 < 0.5 ? L2(w1, [sx, my + 8], E(u2 * 2)) : L2([sx, my + 8], b, E(u2 * 2 - 1)); } else p = L2(q.p, b, E(U(t, q.t, q.t + 0.7)));
        if (t > d){ var u3 = E(U(t, d, d + 0.5)); p = L2(p, [D.lerp(c0, c1, q.c === D.GREEN ? 0.33 : 0), ch[1]], u3); al = 1 - U(t, d + 0.35, d + 0.6); } if (!(fin && !on) || al > 0) jeton(ctx, p[0], p[1], q.n, q.c, al); });
      /* ---- curseur du temps ---- */
      var b0 = mob ? 30 : 40, b1 = W - b0, by = 432, ub = Math.min(1, tl / FIN), xb = D.lerp(b0, b1, ub); G.bar = [b0, by, b1]; D.line(ctx, [[b0, by], [b1, by]], "#c6d0dd", 6); D.line(ctx, [[b0, by], [xb, by]], D.BLUE, 6); [[0, 6, "glycolyse"], [6, 13.1, "Krebs"], [13.1, FIN, "chaîne"]].forEach(function(z){ var cu = tl >= z[0] && (tl < z[1] || z[1] === FIN); D.T(ctx, z[2], D.lerp(b0, b1, (z[0] + z[1]) / 2 / FIN), by + 19, {s:14, w:cu ? 800 : 700, c:cu ? D.BLUE : D.MUT}); if (z[0]) D.line(ctx, [[D.lerp(b0, b1, z[0] / FIN), by - 6], [D.lerp(b0, b1, z[0] / FIN), by + 6]], "#8fa0b6", 2); }); D.dot(ctx, xb, by, D.BLUE, 8); D.appel(ctx, xb, by, 9, D.BLUE, T0);
      /* ---- plateau : une pastille = un ATP ---- */
      var cY = 464; D.card(ctx, 10, cY, W - 20, H - cY - 10); var NC = 16, pit = Math.min(34, (W - 52) / NC), r = Math.min(10.5, pit * 0.42), pj = Math.max(18, Math.min(22, 2 * r + 2)), px = W / 2 - pit * (NC - 1) / 2, py = cY + 45, GR = [[4, AMB, dir], [cy, CYT, 0], [8 * n, D.BLUE, 0], [2 * f, D.GREEN, 0]], rest = ox, acc = 0; for (i = 1; i < 4; i++){ GR[i][2] = Math.min(rest, GR[i][0]); rest -= GR[i][2]; }
      D.seg(ctx, [["ATP produits : "], [D.nz(dir + (fin ? tot - 4 : Math.floor(ox)), 1), ox ? D.GREEN : AMB]], 24, cY + 18, 16, "left"); D.T(ctx, "1 pastille = 1 ATP", W - 24, cY + 18, {s:mob ? 12.5 : 14, c:D.MUT, a:"right"});
      D.rr(ctx, px - r - 5, py - r - 4, pit * (NC - 1) + 2 * r + 10, pj * (tot > 32 ? 2 : 1) + 2 * r + 9, r + 4); ctx.fillStyle = "#f0f3f7"; ctx.fill();   /* seules les pastilles gagnées sont dessinées */
      GR.forEach(function(q){ var a0 = acc, a1 = acc + q[2]; acc += q[0]; for (j = Math.floor(a0 + 1e-6); j < a1 - 1e-6; j++){ var l = Math.max(a0, j) - j, m = Math.min(a1, j + 1) - j, qx = px + (j % NC) * pit, qy = py + Math.floor(j / NC) * pj; ctx.save(); if (m - l < 0.999){ ctx.beginPath(); ctx.rect(qx - r + 2 * r * l, qy - r - 2, 2 * r * (m - l), 2 * r + 5); ctx.clip(); } piece(ctx, qx, qy, r, D.nt(ctx, q[1])); ctx.restore(); } });
      /* ATP qui tombent dans le plateau */
      [[3.1, gx, gy, 0], [3.3, gx, gy, 1], [9, kx - 32, ky + 30, 2], [10.3, kx - 32, ky + 30, 3]].forEach(function(q){ var u = U(t, q[0] - 0.55, q[0]); if (u > 0 && u < 1){ var p = L2([q[1], q[2]], [px + q[3] * pit, py], E(u)); piece(ctx, p[0], p[1], r, D.nt(ctx, AMB)); } }); if (!fin && t > 16.3 && t < 18.9) for (i = 0; i < 3; i++){ var uf = (T0 * 1.2 + i / 3) % 1; ctx.save(); ctx.globalAlpha *= Math.sin(uf * Math.PI); piece(ctx, D.lerp(xs + 8, W - 40, uf), D.lerp(ys - 34, ys - 78, uf), 8, D.nt(ctx, D.BLUE)); ctx.restore(); }
      var vu = fin || t > 18.9, q3 = function(a, b){ return vu ? [a + " × " + D.nz(b, 1) + " = " + D.nz(a * b, 1), D.nz(a * b, 1)] : ["?"]; }, LG = [["directs", [String(dir)], D.OTX, AMB], ["NADH du cytosol", q3(2, gp ? f : n), "#3d7fbd", CYT], ["NADH", q3(8, n), D.BLUE, D.BLUE], ["FADH_{2}", q3(2, f), D.GREEN, D.GREEN]], X2 = [24, mob ? 142 : W * 0.5], M2 = [mob ? 98 : W * 0.5 - 50, W - X2[1] - 42];
      LG.forEach(function(z, o){ var x = X2[o % 2], y = cY + 109 + Math.floor(o / 2) * 20; D.disc(ctx, x + 6, y, 5.5, z[3]); D.T(ctx, D.pick(ctx, z[1].map(function(e){ return z[0] + " : " + e; }), 14, 700, M2[o % 2]), x + 17, y, {s:14, w:700, c:z[2], a:"left"}); });
      V.end();
      ro.set(0, dir + " / 4"); ro.set(1, vu ? D.nz(tot - 4, 1) : ox ? "…" : "0"); ro.set(2, vu ? nT : "?"); ro.set(3, nc + " / 6");
      nt(gp ? "Navette glycérol-phosphate : les 2 NADH du cytosol cèdent leurs électrons à un FAD, ils ne valent donc que " + D.nz(f, 1) + " ATP chacun." : "Navette malate-aspartate : les 2 NADH du cytosol rendent autant que ceux de la matrice. Touche la porte de la membrane pour passer à l'autre navette.", ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; tl = hist(demo.t); } render(); }).play();
  }
});
})();
/* </v8 ub-c06-bilan-glucose> */

/* 2. Chimiosmose */
/* <v8 ub-c06-chimiosmose> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un morceau de mitochondrie découpé ; trois pompes, une fuite et l'ATP synthase sur la tranche de la membrane ; la maquette se tourne */
var Q = D.Q, H = 620, TAU = 6.283185307, F = 96.485, NH = 3.7, B = 1.15, M0 = 0.86, M1 = 1.09, HT = 1.74, ROT = -0.36, HP = "#dd4438", CB = "#2f6fb5", CO = "#dd8418";
SFA.sim({
  id:"ub-c06-chimiosmose", ch:"c06", tag:"Chimiosmose",
  titre:"Force protonmotrice et ATP synthase",
  resume:"Un bloc de mitochondrie découpé : des pompes chassent les protons, leur retour fait tourner l'ATP synthase. Δp = ΔΨ + 61,5·ΔpH : assez d'énergie pour fabriquer l'ATP ? Découplant, oligomycine, cyanure.",
  but:"Tourne la maquette, puis touche le complexe IV (cyanure), la fuite (découplant) ou l'ATP synthase (oligomycine). Glisse la poignée de la barre pour changer la tension : sous le seuil, l'ATP synthase s'arrête.",
  aRetenir:"Force protonmotrice (37 °C) : Δp = ΔΨ + 2,303·RT/F·ΔpH = ΔΨ + 61,5 mV × ΔpH, avec ΔΨ la valeur absolue du potentiel (matrice négative) et ΔpH = pH matrice − pH espace intermembranaire. Les protons qui rentrent fournissent n·F·Δp par ATP (n ≈ 3,7 H⁺ : ≈ 2,7 pour l'ATP synthase humaine + 1 pour le transport du phosphate). Même pont qu'en chimie avec l'équation de Nernst (électrochimie).",
  piege:"Un découplant (DNP, UCP1) ne bloque pas la chaîne : il la fait tourner plus vite (plus d'O₂ consommé) mais l'énergie part en chaleur. L'oligomycine, elle, bloque l'ATP synthase : Δp monte et la respiration ralentit (contrôle respiratoire). Modèle simplifié : le gradient est imposé, pas calculé à partir des flux.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), orb = Q.orbite(c), TF = 28, T0 = 0, G = {}, mem = {}, drag = false, pp = 0, ps = 0, pl = 0, pa = 0, rot = 0, nuage = 10, v = {psi:60, ph:0.2, d:0};
    var dph = k.slider("ΔpH (matrice − espace)", 0, 1.2, 0.05, 0.5, "", function(){ stop("h"); }), dpsi = k.slider("ΔΨ (valeur absolue)", 0, 200, 5, 150, "mV", function(){ stop("p"); }), dnp = k.slider("Découplant (fuite de protons)", 0, 100, 5, 0, "%", function(){ stop("d"); }), dg = k.slider("ΔG de synthèse de l'ATP (cellule)", 40, 70, 1, 55, "kJ/mol", function(){ stop(); }), cond = k.seg("Condition", [["n", "Normale"], ["o", "Oligomycine"], ["c", "Cyanure"]], "n", function(){ stop(); });
    var demo = D.demo(k, function(){ dg.set(55); cond.set("n"); orb.remet(); drive(0); }), ro = k.readouts(["Δp", "n·F·Δp par ATP", "Marge", "État"]), nt = D.note(k);
    /* la démo s'arrête : la commande touchée garde sa valeur, les autres reprennent leur réglage de départ */
    function stop(q){ if (!demo.on) return; demo.stop(); if (q !== "p") dpsi.set(150); if (q !== "h") dph.set(0.5); if (q !== "d") dnp.set(0); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v.psi = va(t, [[0.8, 60], [7, 150]]); v.ph = va(t, [[0.8, 0.2], [7, 0.5]]); v.d = va(t, [[16, 0], [17.8, 0.6], [21.6, 0.6], [22.6, 0]]); dpsi.set(Math.round(v.psi / 5) * 5); dph.set(Math.round(v.ph * 20) / 20); dnp.set(Math.round(v.d * 20) * 5); }
    var TI = [[0, "D'où vient l'énergie de l'ATP ?", null],
      [3.4, [["Des pompes chassent les "], ["protons", HP]], ["l'énergie vient des électrons du NADH et du FADH₂", "elles utilisent les électrons du NADH"]],
      [7.3, [["Les protons poussent : "], ["181 mV", "#1f5fa8"]], ["150 mV de tension + 31 mV dus à la différence de pH", "150 mV de tension + 31 mV dus au pH"]],
      [11.6, [["En rentrant, ils "], ["font tourner la roue", "#1c7a58"]], ["65 kJ fournis par mole d'ATP, pour 55 exigés"]],
      [15.9, "On ouvre une fuite à protons", null],
      [18, [["Fuite : 72 mV, "], ["l'ATP s'arrête", "#b3261e"]], ["sous 154 mV, la roue s'arrête ; l'énergie part en chaleur", "sous 154 mV, la roue s'arrête"]],
      [22.8, [["L'ATP vient du "], ["retour des protons", HP]], ["et il faut plus de 154 mV à travers la membrane", "il faut plus de 154 mV"]]];
    /* ---- gestes : objets à toucher, poignée de la barre, sinon la maquette tourne ---- */
    c.pointer(function(type, q){ var p = V.pt(q), b = G.h && Math.abs(p.y - G.h[1]) < 24 && p.x > G.b0 - 12 && p.x < G.b1 + 12, o = null; (G.z || []).forEach(function(z){ if (Math.hypot(p.x - z[0], (p.y - z[1]) * 0.7) < z[2]) o = z[3]; }); if (type === "move" && !orb.tient){ c.cv.style.cursor = b ? "ew-resize" : o ? "pointer" : p.y < 434 ? "grab" : "default"; return; }
      if (type === "down" && o){ stop(); if (o === "l"){ cond.set("n"); dnp.set(+dnp.value > 0 ? 0 : 60); } else cond.set(cond.value === o ? "n" : o); return; }
      if (orb.geste(type, p, b || p.y > 440)) return; if (type === "down") drag = b; if (drag && (type === "down" || type === "drag")){ stop(); dpsi.set(D.clamp(Math.round((p.x - G.b0) / (G.b1 - G.b0) * 280 / Math.max(0.05, G.k) / 5) * 5, 0, 200)); } if (type === "up") drag = false; });
    function plus(ctx, x, y, r){ ctx.strokeStyle = "#ffffff"; ctx.lineWidth = Math.max(1.2, r * 0.32); ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y); ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5); ctx.stroke(); }
    function prot(ctx, Y, a, b, z, al, r){ if (al <= 0.02) return; ctx.save(); ctx.globalAlpha *= Math.min(1, al); Y.bille(ctx, a, b, z, r || 0.068, HP); var p = Y.I(a, b, z); plus(ctx, p[0], p[1], (r || 0.068) * Y.S * 1.1); ctx.restore(); }
    /* protéine : capsule qui traverse la membrane, entière, posée sur la tranche */
    function caps(ctx, Y, a, b, z0, z1, r, col, t){ Y.bille(ctx, a, b, z0, r * 1.1135, D.shade(col, -0.12)); Y.cyl(ctx, a, b, z0, r, z1 - z0, col); Y.bille(ctx, a, b, z1, r * 1.1135, col); if (t){ var p = Y.I(a, b, (z0 + z1) / 2 - 0.02); D.T(ctx, t, p[0], p[1], {s:Math.max(14, Y.S * 0.2), w:800, c:"#ffffff"}); } }
    function decor(x, Y, A){ var n = Y.n, st = 0.15, i, j, cA = n ? "#2b2a3c" : "#fde3bd", cB = n ? "#242336" : "#f8d3a0", mA = n ? "#1d3350" : "#cfe3f7", mB = n ? "#182b45" : "#b6d3ee";
      Y.socle(x, 0, A, 0, B, {sol:n ? "#1c3a5c" : "#dcebfa"}); Y.poly(x, [[0, 0, 0], [A, 0, 0], [A, 0, M0], [0, 0, M0]], mA); Y.poly(x, [[0, 0, 0], [0, B, 0], [0, B, M0], [0, 0, M0]], mB); Y.poly(x, [[0, 0, M1], [A, 0, M1], [A, 0, HT], [0, 0, HT]], cA); Y.poly(x, [[0, 0, M1], [0, B, M1], [0, B, HT], [0, 0, HT]], cB);
      var cr = n ? ["#6b5a48", "#55473a", "#40362d"] : ["#ffffff", "#f3e4cf", "#e6d2b4"]; Y.boite(x, -0.05, -0.05, HT, A + 0.05, 0.05, 0.03, cr); Y.boite(x, -0.05, -0.05, HT, 0.05, B + 0.05, 0.03, cr);
      /* bicouche : têtes dessus et sur la tranche, queues entre les deux */
      Y.boite(x, 0, 0, M0, A, B, M1 - M0, n ? ["#a8894a", "#6e5a33", "#5c4a2a"] : ["#f3d48d", "#f0dcae", "#dfc489"]);
      for (j = 0; j < B / st - 0.3; j++) for (i = 0; i < A / st - 0.3; i++){ var p = Y.I((i + 0.5) * st, (j + 0.5) * st, M1); x.fillStyle = n ? "#8a7040" : "#e4b85a"; x.beginPath(); x.ellipse(p[0], p[1], 0.062 * Y.rx, 0.062 * Y.ry, 0, 0, TAU); x.fill(); x.fillStyle = n ? "#b8985a" : "#fae7b8"; x.beginPath(); x.ellipse(p[0] - 0.006 * Y.S, p[1] - 0.012 * Y.S, 0.048 * Y.rx, 0.046 * Y.ry, 0, 0, TAU); x.fill(); }
      function tete(a, b){ var h = (M1 - M0), q = Y.I(a, b, M1 - 0.035), w = Y.I(a, b, M0 + 0.035), r = 0.052 * Y.S; x.strokeStyle = n ? "#c0a468" : "#c99a3f"; x.lineWidth = Math.max(1, Y.S * 0.014); x.beginPath(); x.moveTo(q[0], q[1]); x.lineTo(q[0], q[1] + h * 0.42 * Y.vz); x.moveTo(w[0], w[1]); x.lineTo(w[0], w[1] - h * 0.42 * Y.vz); x.stroke(); [q, w].forEach(function(e){ D.disc(x, e[0], e[1], r, n ? "#a07c35" : "#cf9227"); D.disc(x, e[0] - r * 0.2, e[1] - r * 0.25, r * 0.72, n ? "#d3ac5c" : "#f1bf57"); }); }
      for (j = 0; j < B / 0.125 - 0.4; j++) tete(A, (j + 0.5) * 0.125); for (i = 0; i < A / 0.125 - 0.4; i++) tete((i + 0.5) * 0.125, B); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, n = D.dk(ctx), h = D.titre(t, TI), mob = W < 420, i, psi = on ? v.psi : +dpsi.value, ph = on ? v.ph : +dph.value, d = on ? v.d : dnp.value / 100, cd = cond.value, DG = +dg.value, cy = cd === "c", ol = cd === "o", kk = cy ? 0 : 1 - d, dp = (psi + 61.5 * ph) * kk, E = NH * F * dp / 1000, mg = E - DG, seuil = DG / (NH * F) * 1000, run = cd === "n" && mg >= 0;
      pp += dt * (cy ? 0 : ol && d < 0.01 ? 0.22 : 0.5 + 0.25 * d); ps += dt * (run ? 0.75 : 0); pl += dt * (cy ? 0 : 0.8 * Math.min(1, d * 1.5)); pa += dt * (run ? 0.75 * 4 / NH / 3 : 0); rot += dt * (run ? 0.75 * 4 / NH / 3 * TAU : 0); nuage += ((cy ? 4 : 8 + 26 * Math.min(1, dp / 250)) - nuage) * (dt ? Math.min(1, dt * 2) : 0);
      Q.fond(ctx, W, H);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (ol) Q.head(ctx, W, [["Oligomycine : "], ["la roue est bloquée", "#b3261e"]], d > 0 ? ["mais les protons passent quand même, par la fuite", "mais la fuite laisse passer les protons"] : ["les protons ne rentrent plus, et les pompes ralentissent", "les pompes ralentissent"]); else if (cy) Q.head(ctx, W, [["Cyanure : "], ["le pompage s'arrête", "#b3261e"]], ["le complexe IV est bloqué : ni gradient, ni ATP", "ni gradient, ni ATP"]); else Q.head(ctx, W, mg >= 0 ? [[D.nz(dp, 0) + " mV : ", "#1f5fa8"], ["l'ATP se forme", "#1c7a58"]] : [[D.nz(dp, 0) + " mV : ", "#1f5fa8"], ["pas assez d'énergie", "#b3261e"]], [D.nz(E, 0) + " kJ fournis par mole d'ATP, pour " + D.nz(DG, 0) + " exigés", D.nz(E, 0) + " kJ/mol fournis, " + D.nz(DG, 0) + " exigés"]);
      /* ---- cadrage : la maquette s'allonge avec la largeur ---- */
      var al = Math.PI / 4 + ROT, ca = Math.cos(al) * 1.2247, sa = Math.sin(al) * 1.2247, h0 = 112, h1 = 420, A = 3.3, Sz = function(a){ return Math.min((W - 26) / (a * ca + B * sa), (h1 - h0) / (HT + 0.2 + (a * sa + B * ca) * 0.577)); }; while (A < 6 && (h1 - h0) / (HT + 0.2 + (A * sa + B * ca) * 0.577) < (W - 26) / (A * ca + B * sa)) A += 0.05; var s = Sz(A), ow = {a:D.clamp(orb.a + ROT, -0.74, 0.34), e:orb.e}, a2 = Math.PI / 4 + ow.a, e2o = 0.6154797 + ow.e, c2 = Math.cos(a2) * 1.2247, s2 = Math.sin(a2) * 1.2247, vz = Math.cos(e2o) * 1.2247, CX = W / 2 - (A * c2 - B * s2) * s / 2, hh = ((HT + 0.2) * vz + (A * s2 + B * c2) * Math.sin(e2o)) * s, CY = h0 + Math.max(0, h1 - h0 - hh) * 0.55 + (HT + 0.03) * vz * s;
      var Y = Q.cadre(s, CX, CY, n, ow, [[-0.05, -0.05, HT], [A, -0.05, HT], [-0.05, B, HT], [A, B, -0.2], [-0.05, B, -0.2], [A, 0, -0.2]], W, h0 - 6, h1 + 8);
      var aI = A * 0.13, a3 = A * 0.31, a4 = A * 0.49, aU = A * 0.655, aS = A * 0.845, re = A > 4 ? 0.19 : 0.165, bF = B - 0.02;
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "m" + A.toFixed(2) + "/" + Y.S.toFixed(2) + "/" + Y.CX.toFixed(1) + "/" + Y.CY.toFixed(1), function(x){ decor(x, Y, A); }, ow);
        /* matrice : quelques protons sur le sol, devant */
        for (i = 0; i < 4; i++){ prot(ctx, Y, A * (0.06 + 0.17 * i) + 0.07 * Math.sin(T0 * 0.6 + i * 2), B * 0.72 + 0.1 * Math.cos(T0 * 0.5 + i), 0.16 + 0.08 * Math.sin(T0 * 0.8 + i * 1.7), 1); }
        var L = [], N = Math.max(0, nuage); for (i = 0; i < N; i++) (function(i){ var a = 0.12 + (A - 0.24) * ((i * 0.618034 + 0.21 + 0.012 * Math.sin(T0 * 0.9 + i * 2.1)) % 1), b = 0.1 + (B - 0.34) * ((i * 0.754878 + 0.37) % 1) + 0.04 * Math.sin(T0 * 0.8 + i * 1.3), z = M1 + 0.1 + (HT - M1 - 0.16) * ((i * 0.569840 + 0.13) % 1) + 0.035 * Math.sin(T0 * 1.1 + i); L.push([a, b, function(){ prot(ctx, Y, a, b, z, D.clamp(N - i, 0, 1)); }]); })(i);
        /* pompes : les protons montent à travers */
        [[aI, "#7a5bc0", "I", 0.06], [a3, CB, "III", 0], [a4, cy ? "#8d97a6" : "#1f8c9a", "IV", 0.02]].forEach(function(z, j){ L.push([z[0], bF, function(){ caps(ctx, Y, z[0], bF, M0 - 0.10 - z[3], M1 + 0.16 + z[3], re, z[1], z[2]); for (var q = 0; q < 2; q++){ var u = (pp + j * 0.31 + q * 0.5) % 1, zz = D.lerp(0.34, HT - 0.12, u); prot(ctx, Y, z[0] + re * 1.05, bF + 0.10, zz, cy ? 0 : Math.min(D.u(u, 0, 0.12), 1 - D.u(u, 0.86, 1))); } }]); });
        /* fuite (découplant) */
        L.push([aU, bF, function(){ var w = d > 0.01; Y.cyl(ctx, aU, bF, M0 - 0.05, 0.115, M1 - M0 + 0.10, w ? CO : "#b9c4d2", {haut:w ? "#7a3f05" : "#7d8a9c"}); if (w && !cy) for (var q = 0; q < 3; q++){ var u = (pl + q / 3) % 1; prot(ctx, Y, aU, bF + 0.05, D.lerp(M1 + 0.42, 0.28, u), Math.min(D.u(u, 0, 0.1), 1 - D.u(u, 0.85, 1)) * Math.min(1, d * 4)); } }]);
        /* ATP synthase : anneau dans la membrane, axe qui tourne, tête à six lobes */
        L.push([aS, bF + 0.01, function(){ var g, z, rr = 0.19, zh = 0.40, LB = [], ve = ["#2f9a70", "#7cc7a4"], be = Math.floor(rot * 3 / TAU) % 3; for (g = 0; g < 6; g++) LB.push([aS + rr * Math.cos(g * TAU / 6 + 0.3), bF + rr * Math.sin(g * TAU / 6 + 0.3), g]); LB.sort(function(p, q){ return Y.prof(p[0], p[1]) - Y.prof(q[0], q[1]); }); LB.slice(0, 3).forEach(function(q){ Y.bille(ctx, q[0], q[1], zh, 0.155, ol ? "#98a4b0" : ve[q[2] % 2]); });
          Y.cyl(ctx, aS, bF, zh, 0.055, M0 - zh, "#d9a520"); var cm = Y.I(aS + 0.06 * Math.cos(rot), bF + 0.06 * Math.sin(rot), 0.66); D.disc(ctx, cm[0], cm[1], 0.055 * Y.S, "#f6cf52");
          LB.slice(3).forEach(function(q){ var ac = run && q[2] % 2 === 0 && q[2] / 2 === be; if (ac){ var e = Y.I(q[0], q[1], zh); D.disc(ctx, e[0], e[1], 0.24 * Y.S, "rgba(255,214,90,.55)"); } Y.bille(ctx, q[0], q[1], zh, 0.155, ol ? "#98a4b0" : ve[q[2] % 2]); });
          /* bras fixe */ Y.tige(ctx, [aS + 0.28, bF + 0.02, M1 - 0.02], [aS + 0.33, bF + 0.02, zh + 0.05], 0.05, "#5b7f73"); Y.tige(ctx, [aS + 0.33, bF + 0.02, zh + 0.05], [aS + 0.22, bF + 0.04, zh - 0.02], 0.05, "#5b7f73");
          Y.cyl(ctx, aS, bF, M0 - 0.04, 0.175, M1 - M0 + 0.11, ol ? "#98a4b0" : "#1f8a62"); var p0 = Y.I(aS, bF, M0 - 0.03), p1 = Y.I(aS, bF, M1 + 0.06); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = Math.max(1.2, Y.S * 0.022); for (g = 0; g < 8; g++){ z = -rot + g * TAU / 8; if (Math.sin(z) > 0.05){ var xx = Math.cos(z) * 0.175 * Y.rx, yy = Math.sin(z) * 0.175 * Y.ry; ctx.beginPath(); ctx.moveTo(p0[0] + xx, p0[1] + yy); ctx.lineTo(p1[0] + xx, p1[1] + yy); ctx.stroke(); } }
          for (g = 0; g < 4; g++){ var u = (ps + g / 4) % 1; prot(ctx, Y, aS - 0.20 * (1 - u * 0.2), bF + 0.13, D.lerp(HT - 0.1, 0.70, u), run ? Math.min(D.u(u, 0, 0.12), 1 - D.u(u, 0.85, 1)) : 0); }
          if (ol){ var bo = Y.I(aS, bF, M1 + 0.16); Y.bille(ctx, aS, bF, M1 + 0.13, 0.13, "#b3261e"); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.4; z = 0.05 * Y.S; ctx.beginPath(); ctx.moveTo(bo[0] - z, bo[1] - z + 2); ctx.lineTo(bo[0] + z, bo[1] + z + 2); ctx.moveTo(bo[0] + z, bo[1] - z + 2); ctx.lineTo(bo[0] - z, bo[1] + z + 2); ctx.stroke(); } }]);
        Y.trie(ctx, L);
        /* électrons qui passent de complexe en complexe */
        if (!cy) for (i = 0; i < 4; i++){ var ue = (pp * 0.7 + i / 4) % 1; Y.bille(ctx, D.lerp(aI, a4, ue), bF + 0.19, 0.97, 0.034, "#ffc928"); }
        if (cy){ var bc = Y.I(a4, bF, M1 + 0.2); ctx.save(); D.rr(ctx, bc[0] - 21, bc[1] - 34, 42, 21, 7); ctx.fillStyle = "#b3261e"; ctx.fill(); D.T(ctx, "CN⁻", bc[0], bc[1] - 23, {s:14, w:800, c:"#ffffff"}); ctx.restore(); }
        /* ATP qui s'éloigne de la tête */
        for (i = 0; i < 2; i++){ var ua = (pa + i / 2) % 1, q = Y.I(aS - 0.30 - 1.35 * ua, B + 0.02, 0.30 - 0.12 * ua); ctx.save(); ctx.globalAlpha *= run || ua > 0.05 ? (run ? 1 : 0) * Math.min(D.u(ua, 0, 0.12), 1 - D.u(ua, 0.8, 1)) : 0; D.rr(ctx, q[0] - 20, q[1] - 10, 40, 20, 10); ctx.fillStyle = "#1c7a58"; ctx.fill(); D.T(ctx, "ATP", q[0], q[1] + 0.5, {s:14, w:800, c:"#ffffff"}); ctx.restore(); } });
      /* ---- étiquettes ---- */
      var e1 = Y.I(A * 0.10, 0.25, HT - 0.18), e2 = Y.I(A * 0.20, B - 0.02, 0.14), e3 = Y.I(aS, bF + 0.2, 0.27), yb = Math.min(424, Math.max(e3[1] + 46, 392)); Q.tag(ctx, mob ? 78 : e1[0] + 62, mob ? 103 : 96, mob ? [["espace", "#9a5a06", 14], ["intermembranaire", "#9a5a06", 14]] : [["espace intermembranaire", "#9a5a06", 14]], e1[0], e1[1], W); Q.tag(ctx, e2[0] - 4, Math.min(e2[1] + 46, 392), [["matrice", "#1f5fa8", 14]], e2[0], e2[1], W); Q.tag(ctx, e3[0] - (mob ? 92 : 120), yb, [["ATP synthase", "#1c7a58", 14]], e3[0] - 6, e3[1] + 4, W);
      if (!SFA.studio) orb.conseil(ctx, W - 92, 98, T0);
      var z4 = Y.I(a4, bF, 0.98), zU = Y.I(aU, bF, 0.98), zS = Y.I(aS, bF, 0.75); G.z = [[z4[0], z4[1], 26, "c"], [zU[0], zU[1], 20, "l"], [zS[0], zS[1], 30, "o"]]; if (!on) D.raw(ctx, function(){ var u = T0 * 0.5 % 3, r = G.z[Math.floor(u)], w = u % 1; ctx.strokeStyle = "rgba(255,255,255," + (0.9 * (1 - w)).toFixed(2) + ")"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(r[0], r[1], r[2] * (0.7 + 0.5 * w), 0, TAU); ctx.stroke(); });
      /* ---- carte : la force protonmotrice face au seuil ---- */
      var cY = 446, b0 = 26, b1 = W - 26, X = function(m){ return b0 + (b1 - b0) * m / 280; }, by = cY + 42, bh = 26, x1 = X(psi * kk), x2 = X(dp); Q.carte(ctx, 10, cY, W - 20, H - cY - 10); G.b0 = b0; G.b1 = b1; G.k = kk; G.h = [x1, by + bh / 2];
      D.seg(ctx, [[mob ? "Force des protons : " : "Force protonmotrice Δp : "], [D.nz(dp, 0) + " mV", cy || mg < 0 ? "#b3261e" : "#1c7a58"]], b0, cY + 20, 16, "left"); ctx.save(); D.rr(ctx, b0, by, b1 - b0, bh, 7); ctx.clip(); ctx.fillStyle = "#e6ebf2"; ctx.fillRect(b0, by, b1 - b0, bh); if (kk < 1){ ctx.fillStyle = "#f4c9c4"; ctx.fillRect(x2, by, X(psi + 61.5 * ph) - x2, bh); } ctx.fillStyle = CB; ctx.fillRect(b0, by, x1 - b0, bh); ctx.fillStyle = CO; ctx.fillRect(x1, by, x2 - x1, bh); ctx.restore();
      if (x1 - b0 > 74) D.raw(ctx, function(){ D.T(ctx, "tension", b0 + 10, by + bh / 2 + 0.5, {s:14, w:800, c:"#ffffff", a:"left"}); }); if (kk < 1 && X(psi + 61.5 * ph) - x2 > 62) D.T(ctx, cy ? "perdu" : "chaleur", x2 + 14, by + bh / 2 + 0.5, {s:14, w:800, c:"#b3261e", a:"left"});
      var xs = X(seuil); D.line(ctx, [[xs, by - 6], [xs, by + bh + 8]], D.INK, 2.6); D.T(ctx, "seuil : " + D.nz(seuil, 0) + " mV", xs, by + bh + 21, {s:14, w:800}); if (kk > 0){ D.dot(ctx, x1, by + bh / 2, CB, 8); if (!on) D.appel(ctx, x1, by + bh / 2, 9, CB, T0); }
      var yL = by + bh + 47, l1 = "tension : " + D.nz(psi * kk, 0) + " mV", p2 = 61.5 * ph * kk, l2 = mob || kk < 1 ? "pH : " + D.nz(p2, 0) + " mV" : "pH : 61,5 × " + D.nz(ph, 2) + D.sg(p2, 0) + D.nz(p2, 0) + " mV"; if (kk < 1 && !cy) D.T(ctx, (mob ? "fuite " : "fuite : ") + D.nz(d * 100, 0) + " %", b1, cY + 20, {s:14, w:800, c:"#b3261e", a:"right"}); D.disc(ctx, b0 + 5, yL, 5.5, CB); D.T(ctx, l1, b0 + 16, yL, {s:14, c:CB, a:"left"}); D.disc(ctx, b0 + (mob ? 142 : 170), yL, 5.5, CO); D.T(ctx, l2, b0 + (mob ? 153 : 181), yL, {s:14, c:D.OTX, a:"left"});
      D.T(ctx, (mob ? "3,7 H⁺ par ATP : " : "3,7 protons par ATP, soit ") + D.nz(E, 0) + " kJ/mol fournis" + (mob ? "" : " pour " + D.nz(DG, 0) + " exigés"), b0, yL + 25, {s:14, w:800, c:mg >= 0 && !cy ? "#1c7a58" : "#b3261e", a:"left"});
      V.end();
      ro.set(0, D.fx(dp, 0) + " mV"); ro.set(1, D.fx(E, 1) + " kJ/mol"); ro.set(2, D.fx(mg, 1) + " kJ/mol"); ro.set(3, ol ? "ATP synthase bloquée" : mg >= 0 ? "Synthèse d'ATP" : "Synthèse impossible");
      nt(ol && d > 0 ? "Oligomycine et découplant ensemble : l'ATP synthase est bloquée, mais les protons passent par la fuite ; Δp baisse quand même et la respiration repart." : ol ? "Oligomycine : les protons ne peuvent plus rentrer par l'ATP synthase. Δp reste élevé, la chaîne se heurte à ce gradient et l'O₂ consommé chute (contrôle respiratoire)." : cy ? "Cyanure : le complexe IV est bloqué, le pompage de H⁺ s'arrête : Δp s'effondre, plus d'ATP mitochondrial." : mg < 0 ? "n·F·Δp est inférieur au ΔG exigé : l'ATP synthase ne peut plus synthétiser (elle pourrait même hydrolyser l'ATP)." : d > 0 ? "Découplage partiel : la chaîne tourne, une partie du gradient est dissipée ; l'énergie de l'oxydation part en chaleur (thermogenèse)." : "L'énergie des protons dépasse celle qu'exige la synthèse. Maquette schématique : le complexe II, qui ne pompe pas, n'est pas représenté.", ol || cy || mg < 0 ? "warn" : ""); }
    k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c06-chimiosmose> */

/* 3. Fermentation contre respiration */
/* <v8 ub-c06-fermentation> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma plat animé » : la largeur de chaque bande est proportionnelle au débit ; sans O2, la bande de glucose enfle 16 fois */
var H = 620, TAU = 6.283185307, GLU = "#c47a1c", PYR = "#2f8f6f", LAC = "#c8372d", NAD = "#6a4fb3", OXY = "#2b78c8";
SFA.sim({
  id:"ub-c06-fermentation", ch:"c06", tag:"Effort",
  titre:"Fermentation lactique et respiration : le prix de l'anaérobie",
  resume:"Un muscle demande toujours autant d'ATP : moins il reçoit d'O₂, plus la bande de glucose enfle, jusqu'à 16 fois, et plus il rend de lactate au sang.",
  but:"Glisse le point rouge sur la courbe pour changer la part d'ATP produite sans O₂. La largeur de chaque bande est proportionnelle au débit : compare ce qui part vers la mitochondrie et ce qui revient au sang en lactate. Change ensuite le besoin en ATP.",
  aRetenir:"Fermentation lactique : 2 ATP par glucose et 2 lactates ; respiration : 30 à 32 ATP par glucose. Si une fraction f de l'ATP vient de la fermentation, la consommation de glucose est multipliée par 1 + (Y/2 − 1)·f, soit 1 + 15·f pour Y = 32. Le lactate formé vaut exactement f × (ATP demandé) en mmol (1 lactate par ATP). Rôle de la fermentation : régénérer le NAD⁺ pour que la glycolyse continue sans O₂.",
  piege:"La fermentation ne produit pas d'ATP par elle-même : c'est la glycolyse qui en fait 2 ; la réduction du pyruvate en lactate sert uniquement à régénérer le NAD⁺. L'acidification du muscle vient surtout de l'hydrolyse de l'ATP qui libère des H⁺ : le lactate est le marqueur, pas la seule cause.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.5, T0 = 0, ph = 0, rn = 0, mu = 0, G = {}, drag = false, v = {f:0};
    var d = k.slider("Besoin en ATP", 10, 200, 10, 100, "mmol/min", stop), f = k.slider("Part d'ATP produite sans O₂", 0, 100, 1, 20, "%", stop), y = k.slider("Rendement aérobie", 30, 32, 1, 32, "ATP/glucose", stop);
    var demo = D.demo(k, function(){ d.set(100); y.set(32); drive(0); }), ro = k.readouts(["Glucose consommé", "Lactate formé", "Facteur / aérobie pur", "ATP moyen par glucose"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v.f = va(t, [[7.4, 0], [9, 20], [13.5, 20], [16, 100]]); f.set(Math.round(v.f)); }
    var TI = [[0, "Sans O_{2}, combien de glucose en plus ?", ""],
      [3.4, [["Avec O_{2} : ", OXY], ["3,1 mmol par minute"]], ["le muscle demande 100 mmol d'ATP ; un glucose en donne 32", "un glucose donne 32 ATP"]],
      [7.4, "L'oxygène se fait rare", ""],
      [9.1, [["20 % sans O_{2} : "], ["4 fois plus", D.OTX]], ["12,5 mmol de glucose par minute, pour autant d'ATP", "12,5 mmol par minute, pour autant d'ATP"]],
      [13.5, "L'oxygène manque tout à fait", ""],
      [16.1, [["Sans O_{2} : "], ["16 fois plus", D.OTX]], ["50 mmol par minute : un glucose ne donne plus que 2 ATP", "un glucose ne donne plus que 2 ATP"]],
      [20.6, [["Le prix : × 16, "], ["et du lactate", LAC]], ["le former recycle le NAD⁺ : la glycolyse peut continuer", "le former recycle le NAD⁺"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 12 && p.y < A.B + 24; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; } if (type === "down" && h){ drag = true; stop(); } if (drag && (type === "down" || type === "drag")) f.set(D.clamp(Math.round(A.ix(p.x)), 0, 100)); if (type === "up") drag = false; });
    /* chemin arrondi : points, rayon des coudes → ligne brisée fine */
    function chemin(P, r){ var L = [P[0]], i, j; for (i = 1; i < P.length - 1; i++){ var a = P[i - 1], b = P[i], e = P[i + 1], u = Math.hypot(b[0] - a[0], b[1] - a[1]), w = Math.hypot(e[0] - b[0], e[1] - b[1]), q = Math.min(r, u * 0.98, w * 0.98), s0 = [b[0] + (a[0] - b[0]) / u * q, b[1] + (a[1] - b[1]) / u * q], s1 = [b[0] + (e[0] - b[0]) / w * q, b[1] + (e[1] - b[1]) / w * q], o = [s0[0] + s1[0] - b[0], s0[1] + s1[1] - b[1]], a0 = Math.atan2(s0[1] - o[1], s0[0] - o[0]), da = Math.atan2(s1[1] - o[1], s1[0] - o[0]) - a0; if (da > Math.PI) da -= TAU; if (da < -Math.PI) da += TAU; for (j = 0; j <= 14; j++) L.push([o[0] + q * Math.cos(a0 + da * j / 14), o[1] + q * Math.sin(a0 + da * j / 14)]); } L.push(P[P.length - 1]); return L; }
    function bez(a, b, e, g){ var L = [], i; for (i = 0; i <= 30; i++){ var u = i / 30, w = 1 - u; L.push([0, 1].map(function(z){ return w * w * w * a[z] + 3 * w * w * u * b[z] + 3 * w * u * u * e[z] + u * u * u * g[z]; })); } return L; }
    function bande(ctx, L, w, col){ if (w > 0.3) D.line(ctx, L, D.dk(ctx) ? D.rgba(D.nt(ctx, col), 0.36) : D.mix(col, "#ffffff", 0.62), w); }
    /* particules : rangées parallèles, espacées de pas px */
    function grains(ctx, L, w, pas, fn, des){ if (w <= 0.3) return; var S0 = [0], i, n = Math.max(1, Math.round(w / 15)), tot = 0; for (i = 1; i < L.length; i++){ tot += Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); S0.push(tot); }
      for (var l = 0; l < n; l++){ var off = n > 1 ? (l - (n - 1) / 2) * (w / n) : 0; for (var s = ((ph * 42 + l * pas * 0.38) % pas); s < tot; s += pas){ for (i = 1; i < L.length - 1 && S0[i] < s; i++); var g = S0[i] - S0[i - 1] || 1, u = (s - S0[i - 1]) / g, dx = (L[i][0] - L[i - 1][0]) / g, dy = (L[i][1] - L[i - 1][1]) / g; ctx.save(); ctx.globalAlpha *= Math.min(1, s / 12, (tot - s) / 12) * (des || 1); fn(ctx, L[i - 1][0] + (L[i][0] - L[i - 1][0]) * u - dy * off, L[i - 1][1] + (L[i][1] - L[i - 1][1]) * u + dx * off); ctx.restore(); } } }
    function hexa(ctx, x, y, r, col){ ctx.fillStyle = col; ctx.beginPath(); for (var j = 0; j < 6; j++) ctx.lineTo(x + r * Math.cos(j * TAU / 6 + 0.52), y + r * Math.sin(j * TAU / 6 + 0.52)); ctx.closePath(); ctx.fill(); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, i, ff = on ? v.f / 100 : f.value / 100, De = +d.value, Y = +y.value, ga = De * (1 - ff) / Y, gn = De * ff / 2, g = ga + gn, lac = ff * De, fac = 1 + (Y / 2 - 1) * ff, pc = Math.round(ff * 100), nF = D.nz(fac, fac < 10 ? 2 : 1);
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, pc ? [["Glucose consommé : "], ["× " + nF, D.OTX]] : [["Tout à l'O_{2} : ", OXY], ["glucose × 1"]], [D.nz(g, 1) + " mmol de glucose par minute pour " + De + " mmol d'ATP", D.nz(g, 1) + " mmol/min pour " + De + " mmol d'ATP"]);
      /* ---- géométrie ---- */
      var cw = mob ? 42 : 52, cx = 12 + cw / 2, xg = cx + cw / 2, xn = mob ? 116 : W * 0.30, xv = mob ? 178 : W * 0.475, y0 = 186, y1 = 334, mL = mob ? 232 : W * 0.66, mR = W - 16, sc = 1.4 * Math.min(1, 100 / De), w = g * sc, wa = ga * sc, wn = gn * sc, yA = y0 - w / 2 + wa / 2, yN = y0 + w / 2 - wn / 2, gs = function(z){ return Math.max(z, z > 0 ? 2.4 : 0); };
      /* ---- bandes ---- */
      var LG = [[xg - 6, y0], [xn, y0]], LA = bez([xn + (mob ? 34 : 42), yA], [xv + 40, yA], [mL - 30, y0 - 2], [mL + 8, y0 - 2]), LN = chemin([[xn, yN], [xv, yN], [xv, y1], [xg - 6, y1]], 46); bande(ctx, LG, gs(w), GLU); bande(ctx, LA, gs(wa), PYR); bande(ctx, LN, gs(wn), LAC);
      grains(ctx, LG, w, 24, function(x, a, b){ hexa(x, a, b, 6, GLU); }); grains(ctx, LA, wa, 24, function(x, a, b){ D.disc(x, a, b, 4.2, PYR); }); grains(ctx, LN, wn, 17, function(x, a, b){ D.disc(x, a, b, 4.2, LAC); });
      if (wn > 0.3){ var ar = 7 + wn * 0.18; ctx.fillStyle = LAC; ctx.beginPath(); ctx.moveTo(xg + 1, y1); ctx.lineTo(xg + ar, y1 - ar * 0.8); ctx.lineTo(xg + ar, y1 + ar * 0.8); ctx.closePath(); ctx.fill(); }
      /* O2 : du sang à la mitochondrie, autant que la respiration en demande */
      var LO = chemin([[xg - 4, 112], [mL + 18, 112], [mL + 34, 150]], 18), po = 1 - ff; D.line(ctx, LO, po > 0.005 ? OXY : "#b9c4d2", 1.6, [3, 5]); if (po > 0.005) grains(ctx, LO, 6, 26 / Math.max(0.12, po), function(x, a, b){ D.disc(x, a - 3, b, 3.6, OXY); D.disc(x, a + 3, b, 3.6, OXY); }); D.T(ctx, po > 0.005 ? "O_{2}" : "pas d'O_{2}", xg + 10, 97, {s:14, w:800, c:po > 0.005 ? OXY : LAC, a:"left"});
      /* ---- capillaire ---- */
      D.raw(ctx, function(){ D.rr(ctx, 12, 90, cw, 304, 14); ctx.fillStyle = D.dk(ctx) ? "#5a2530" : "#f3b9bd"; ctx.fill(); ctx.strokeStyle = D.dk(ctx) ? "#b9606c" : "#cf6a72"; ctx.lineWidth = 3; ctx.stroke(); ctx.save(); ctx.clip(); for (i = 0; i < 5; i++){ var yy = 84 + (i * 66 + T0 * 26) % 330, gx = cx + (i % 2 ? 5 : -5); ctx.fillStyle = "#d4434d"; ctx.beginPath(); ctx.ellipse(gx, yy, 13, 11, 0.3, 0, TAU); ctx.fill(); ctx.fillStyle = "#b32d38"; ctx.beginPath(); ctx.ellipse(gx, yy, 6, 4.6, 0.3, 0, TAU); ctx.fill(); } ctx.restore(); });
      /* ---- mitochondrie ---- */
      var mw = mR - mL, mt = 142, mh = 88, am = 0.35 + 0.65 * Math.min(1, po * 3); ctx.save(); ctx.globalAlpha *= am; D.raw(ctx, function(){ var dk = D.dk(ctx); D.rr(ctx, mL, mt, mw, mh, 42); ctx.fillStyle = dk ? "#4a3226" : "#f7cfa9"; ctx.fill(); ctx.strokeStyle = "#c46a2b"; ctx.lineWidth = 3; ctx.stroke(); ctx.lineWidth = 2.4; var n = mob ? 5 : 8, st = (mw - 36) / n, z; for (z = 0; z < n; z++){ var X = mL + 18 + st * (z + 0.5), up = z % 2; ctx.beginPath(); ctx.moveTo(X - 4, up ? mt + 4 : mt + mh - 4); ctx.lineTo(X - 4, up ? mt + 20 : mt + mh - 20); ctx.arc(X, up ? mt + 20 : mt + mh - 20, 4, Math.PI, 0, !!up); ctx.lineTo(X + 4, up ? mt + 4 : mt + mh - 4); ctx.stroke(); } }); D.T(ctx, "+ " + (Y - 2) + " ATP", (mL + mR) / 2, mt + mh / 2 + 0.5, {s:mob ? 17 : 20, w:800, c:"#8a3f0d"}); ctx.restore(); D.T(ctx, "mitochondrie", (mL + mR) / 2, mt + mh + 15, {s:14, w:800, c:"#9a4d17"});
      /* ---- glycolyse ---- */
      var gw = mob ? 82 : 96; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(20,40,80,.22)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 2; D.rr(ctx, xn - gw / 2, y0 - 22, gw, 44, 11); ctx.fillStyle = D.dk(ctx) ? "#8a5410" : "#ffffff"; ctx.fill(); ctx.restore(); D.rr(ctx, xn - gw / 2, y0 - 22, gw, 44, 11); ctx.strokeStyle = GLU; ctx.lineWidth = 2; ctx.stroke(); var cg = D.dk(ctx) ? "#ffffff" : "#7d4606"; D.T(ctx, "glycolyse", xn, y0 - 9, {s:14, w:800, c:cg}); D.T(ctx, "+ 2 ATP", xn, y0 + 10, {s:15, w:800, c:cg}); });
      /* ---- roue du NAD+ : entraînée par la fabrication du lactate, elle fait tourner la glycolyse ---- */
      var nx = mob ? 101 : (xg + xv - 35) / 2, ny = 259, rN = 27, cn = ff > 0.004 ? NAD : "#9aa6b6"; ctx.strokeStyle = cn; ctx.lineWidth = 4; for (i = 0; i < 2; i++){ var a0 = rn + i * Math.PI; ctx.beginPath(); ctx.arc(nx, ny, rN, a0 + 0.35, a0 + Math.PI - 0.25); ctx.stroke(); var ae = a0 + Math.PI - 0.12; D.arrow(ctx, nx + Math.cos(ae - 0.25) * rN, ny + Math.sin(ae - 0.25) * rN, nx + Math.cos(ae + 0.08) * rN, ny + Math.sin(ae + 0.08) * rN, cn, 4, 12); } D.T(ctx, "NAD⁺", nx, ny, {s:14, w:800, c:cn});
      /* ---- muscle : un sarcomère qui se contracte, toujours au même rythme ---- */
      var sx0 = mL + 2, sx1 = mR - 2, sm = (sx0 + sx1) / 2, ys = 316, half = (sx1 - sx0) / 2, ct = 0.5 - 0.5 * Math.cos(mu), zz = half * (1 - 0.15 * ct); D.T(ctx, "muscle", sm, 277, {s:14, w:800, c:"#8d2f38"}); D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? "#3a2030" : "#fbe3e4"; D.rr(ctx, sm - zz, ys - 27, zz * 2, 54, 5); ctx.fill(); }); for (i = 0; i < 4; i++){ var ya = ys - 21 + i * 14; [-1, 1].forEach(function(z){ D.line(ctx, [[sm + z * zz, ya], [sm + z * (zz - half * 0.62), ya]], OXY, 2.4); }); } for (i = 0; i < 3; i++){ ya = ys - 14 + i * 14; D.line(ctx, [[sm - half * 0.55, ya], [sm + half * 0.55, ya]], "#b8404a", 5); } [-1, 1].forEach(function(z){ D.line(ctx, [[sm + z * zz, ys - 29], [sm + z * zz, ys + 29]], "#6b2029", 5); });
      D.T(ctx, De + (mob ? " mmol" : " mmol d'ATP"), sm, 364, {s:16, w:800, c:"#8d2f38"}); D.T(ctx, mob ? "d'ATP/min" : "par minute", sm, 384, {s:14, w:700, c:"#8d2f38"});
      /* ---- débits écrits ---- */
      D.T(ctx, "glucose : " + D.nz(g, 1), xg + 9, 134, {s:15, w:800, c:D.OTX, a:"left"}); D.T(ctx, "lactate : " + D.nz(lac, 1), xg + 9, 385, {s:15, w:800, c:lac > 0 ? LAC : D.MUT, a:"left"}); if (!mob) D.T(ctx, "mmol/min", xg + 9 + D.tw(ctx, "lactate : " + D.nz(lac, 1), 15, 800) + 7, 385, {s:14, c:D.MUT, a:"left"});
      /* ---- courbe ---- */
      var cY = 408; D.card(ctx, 10, cY, W - 20, H - cY - 10); D.T(ctx, mob ? "glucose, × l'aérobie" : "glucose consommé, par rapport à l'aérobie", 24, cY + 17, {s:14, w:700, c:D.MUT, a:"left"}); var A = D.plot(ctx, {L:54, R:W - 38, T:cY + 36, B:H - 47, x0:0, x1:100, y0:0, y1:17, xt:[[0, "0"], [20, "20 %"], [40, "40 %"], [60, "60 %"], [80, "80 %"], [100, "100 %"]], yt:[[1, ff < 0.03 ? null : "× 1"], [4, "× 4"], [8, "× 8"], [12, "× 12"], [16, "× 16"]]}), X = A.X(ff * 100), Yp = A.Y(fac); G.A = A; D.T(ctx, "part d'ATP produite sans O_{2}", A.R + 6, H - 21, {s:14, c:D.MUT, a:"right"});
      var F0 = function(z){ return A.Y(1 + (Y / 2 - 1) * z / 100); }; ctx.fillStyle = D.rgba("#e08a1e", 0.16); ctx.beginPath(); ctx.moveTo(A.X(0), A.B); ctx.lineTo(A.X(0), F0(0)); ctx.lineTo(X, Yp); ctx.lineTo(X, A.B); ctx.closePath(); ctx.fill(); D.line(ctx, [[A.X(0), F0(0)], [A.X(100), F0(100)]], D.BLUE, 3); D.line(ctx, [[A.L, Yp], [X, Yp]], D.ORANGE, 1.6, [4, 4]); D.line(ctx, [[X, Yp], [X, A.B]], D.ORANGE, 1.6, [4, 4]); D.dot(ctx, X, Yp, D.RED, 8); D.appel(ctx, X, Yp, 9, D.RED, T0); var lf = X > A.R - 90; if (ff < 0.03) D.T(ctx, "× " + nF, A.L - 13, Yp, {s:14, w:800, c:D.OTX, a:"right"}); else D.T(ctx, "× " + nF, X + (lf ? -14 : 14), Yp + (lf ? -4 : A.B - Yp < 30 ? -15 : 13), {s:18, w:800, c:D.OTX, a:lf ? "right" : "left", halo:true});
      V.end(); ro.set(0, D.fx(g, 2) + " mmol/min"); ro.set(1, D.nz(lac, 1) + " mmol/min"); ro.set(2, "× " + nF); ro.set(3, D.fx(De / g, 1));
      nt("Largeur des bandes proportionnelle au débit de glucose" + (De > 100 ? " (échelle réduite au-delà de 100 mmol d'ATP par minute)" : "") + " ; 1 glucose donne 2 pyruvates, donc 2 lactates. " + (pc >= 100 ? "Sans O₂ : tout le NAD⁺ est régénéré quand le pyruvate devient lactate." : pc ? "La roue violette tourne d'autant plus vite que le lactate se forme." : "Avec assez d'O₂, la mitochondrie réoxyde elle-même le NADH."), ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; ph += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } var z = demo.on ? v.f / 100 : f.value / 100; rn += dt * (z > 0.004 ? 0.5 + 4 * z : 0); mu += dt * (1.6 + d.value / 60); render(); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c06-fermentation> */

/* 4. Photosynthèse */
/* <v8 ub-c06-photosynthese> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un morceau de thylakoïde coupé (membrane, lumen, protéines) et, devant, le cycle de Calvin en plateau tournant ; la ressource la plus rare fixe la vitesse */
var Q = D.Q, H = 620, CN = "#2563b8", CA = "#c96a0c", CR = "#c8372d", CV = "#0f7a5c";
SFA.sim({
  id:"ub-c06-photosynthese", ch:"c06", tag:"Photosynthèse",
  titre:"Réactions claires et cycle de Calvin : quel facteur limite ?",
  resume:"Un thylakoïde en coupe fournit ATP et NADPH au cycle de Calvin : la plus rare des trois ressources (ATP, NADPH, CO₂) fixe la vitesse.",
  but:"Glisse la maquette pour la tourner. Glisse le point sur la courbe pour changer la lumière, puis règle le CO₂ et le détour des électrons autour du PSI : la ressource la plus rare, en rouge, fixe la vitesse du cycle de Calvin.",
  aRetenir:"Calvin : chaque CO₂ fixé coûte 3 ATP et 2 NADPH (soit 18 ATP + 12 NADPH par glucose) : il faut ATP/NADPH = 1,5. Le flux linéaire d'électrons donne ≈ 1,3 ATP par NADPH (valeur théorique ≈ 1,29 pour des ATP synthases à 14 sous-unités c) : il manque ≈ 0,2 ATP/NADPH, comblé en partie par le flux cyclique autour du photosystème I (ATP sans NADPH ni O₂).",
  piege:"L'O₂ vient de l'eau (photolyse au PSII), pas du CO₂. La phase « sombre » n'est pas indépendante de la lumière : elle consomme l'ATP et le NADPH des réactions claires. Modèle simplifié (unités arbitraires) : pas de photorespiration ni de régulation stomatique.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.6, det = 0, T0 = 0, G = {}, m1 = {}, m2 = {}, drag = false, orb = Q.orbite(c), v = {L:6, cy:0.1, co:6}, wheel = 0, rot = 0, ST = {e:[], y:[], n:[], a:[], c:[], g:[], o:[], h:[]}, ac = {}, vmax = 0;
    var L = k.slider("Lumière (NADPH produit)", 0, 10, 0.5, 6, "u/s", stop), cy = k.slider("Détour des électrons : ATP cyclique ajouté", 0, 0.6, 0.01, 0.1, "ATP/NADPH", function(){ stop(); det = 5; }), co = k.slider("CO₂ disponible", 0, 6, 0.25, 6, "u/s", stop);
    k.button("3 ATP pour 2 NADPH", function(){ stop(); cy.set(0.21); lire(); det = 5; }, true);
    var demo = D.demo(k, function(){ orb.remet(); drive(0); }), ro = k.readouts(["ATP produit", "ATP / NADPH", "CO₂ fixé", "Facteur limitant"]), nt = D.note(k);
    function lire(){ v = {L:+L.value, cy:+cy.value, co:+co.value}; }
    function stop(){ demo.stop(); lire(); }
    function va(t, P){ var i, r = P[0][1]; for (i = 1; i < P.length; i++) if (t > P[i - 1][0]) r = D.lerp(P[i - 1][1], P[i][1], D.ease(D.u(t, P[i - 1][0], P[i][0]))); return r; }
    function drive(t){ v = {L:va(t, [[3.4, 2], [6.4, 4.3], [7.4, 4.3], [10, 8]]), co:va(t, [[12.4, 2], [14.6, 6], [18.6, 6], [19.6, 2]]), cy:0.1}; L.set(Math.round(v.L * 2) / 2); co.set(Math.round(v.co * 4) / 4); cy.set(Math.round(v.cy * 100) / 100); }
    var TI = [[0, "Plus de lumière, plus de sucre ?", ""],
      [3.4, [["On augmente "], ["la lumière", "#a86a00"]], ["plus d'énergie : le cycle accélère"]],
      [7.4, [["Plafond : "], ["le CO₂ manque", CR]], ["la lumière monte, le cycle ne suit plus"]],
      [12.4, "On ajoute du CO₂", ""],
      [14.8, [["Le cycle "], ["repart", CV]], ["presque 2 fois plus de sucre"]],
      [18.6, [["Non : "], ["le CO₂ finit par manquer", CR]], ["la ressource la plus rare fixe la vitesse"]]];
    c.pointer(function(ty, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 16 && p.y < A.B + 24; if (orb.geste(ty, p, h || p.y > 414)) return; if (ty === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < 414 ? "grab" : "default"; return; } if (ty === "down" && h) drag = true; if (drag && (ty === "down" || ty === "drag")){ L.set(D.clamp(Math.round(A.ix(p.x) * 2) / 2, 0, 10)); stop(); } if (ty === "up") drag = false; });
    /* ---- géométrie de la maquette ---- */
    var A0 = -1.28, A1 = 1.28, B0 = -0.74, B1 = -0.02, C1 = 0.11, C2 = 0.42, C3 = 0.54, BP = -0.36, P2 = -0.94, PB = -0.30, P1 = 0.30, PS = 0.93, DA = 0.10, DB = 0.44, RD = 0.36;
    function nu(h, dk, f){ return dk ? D.shade(h, f == null ? -0.34 : f) : h; }
    /* protéine : cylindre à calotte ; bas = vrai pour la partie qui dépasse dans le lumen */
    function prot(x, Y, a, b, r, z0, z1, col, bas){ var p = Y.I(a, b, z0), q = Y.I(a, b, z1), rx = r * Y.rx, ry = r * Y.ry, h = rx * 0.55; x.beginPath(); if (bas){ x.moveTo(q[0] - rx, q[1]); x.lineTo(p[0] - rx, p[1]); x.bezierCurveTo(p[0] - rx, p[1] + h * 1.6, p[0] + rx, p[1] + h * 1.6, p[0] + rx, p[1]); x.lineTo(q[0] + rx, q[1]); } else { x.moveTo(p[0] - rx, p[1]); x.lineTo(q[0] - rx, q[1]); x.bezierCurveTo(q[0] - rx, q[1] - h * 1.7, q[0] + rx, q[1] - h * 1.7, q[0] + rx, q[1]); x.lineTo(p[0] + rx, p[1]); x.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); } x.closePath(); x.fillStyle = D.lin(x, p[0] - rx, 0, p[0] + rx, 0, [[0, D.shade(col, -0.12)], [0.3, D.shade(col, 0.34)], [0.62, col], [1, D.shade(col, -0.34)]]); x.fill(); if (!bas){ x.fillStyle = "rgba(255,255,255,.28)"; x.beginPath(); x.ellipse(q[0] - rx * 0.28, q[1] - h * 0.5, rx * 0.34, ry * 0.34, -0.3, 0, 6.2832); x.fill(); } }
    function nom(x, Y, a, b, z, t, s){ var p = Y.I(a, b, z); x.save(); x.font = "800 " + s + "px Mulish, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#ffffff"; x.fillText(t, p[0], p[1]); x.restore(); }
    function pile(x, X, Y, t, col, s){ x.save(); x.font = "800 " + s + "px Mulish, system-ui, sans-serif"; var w = x.measureText(t).width + s * 0.9; D.rr(x, X - w / 2, Y - s * 0.78, w, s * 1.56, s * 0.78); x.fillStyle = D.lin(x, 0, Y - s * 0.8, 0, Y + s * 0.8, [[0, D.shade(col, 0.22)], [1, D.shade(col, -0.1)]]); x.fill(); x.strokeStyle = "rgba(255,255,255,.85)"; x.lineWidth = 1.2; x.stroke(); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#fff"; x.fillText(t, X, Y + 0.5); x.restore(); }
    function boule(x, X, Y, r, col){ x.fillStyle = D.rad(x, X - r * 0.3, Y - r * 0.35, 0, r * 1.3, [[0, D.shade(col, 0.55)], [0.5, col], [1, D.shade(col, -0.3)]]); x.beginPath(); x.arc(X, Y, r, 0, 6.2832); x.fill(); }
    function dio(x, X, Y, r, an){ var d = r * 1.35, a = Math.cos(an) * d, b = Math.sin(an) * d * 0.6; boule(x, X - a, Y - b, r * 0.86, "#d5483b"); boule(x, X, Y, r, "#4b5870"); boule(x, X + a, Y + b, r * 0.86, "#d5483b"); }
    function membrane(x, Y, z0, z1, dk, S){ var t = nu("#8fca6e", dk), g = nu("#a7d68a", dk, -0.42), d = nu("#7dba5c", dk, -0.5), i, n; Y.boite(x, A0, B0, z0, A1 - A0, B1 - B0, z1 - z0, [t, g, d]); var r = 0.026 * S, e = 0.055, hc = nu("#4f9a45", dk, -0.1);
      function tete(a, b){ [[z0 + 0.02, 1], [z1 - 0.02, -1]].forEach(function(q){ var p = Y.I(a, b, q[0]), w = Y.I(a, b, q[0] + q[1] * (z1 - z0) * 0.40); x.strokeStyle = dk ? "#6b8f5a" : "#e3f2d6"; x.lineWidth = Math.max(0.8, S * 0.011); x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(w[0], w[1]); x.stroke(); D.disc(x, p[0], p[1], r, hc); D.disc(x, p[0] - r * 0.25, p[1] - r * 0.3, r * 0.4, "rgba(255,255,255,.45)"); }); }
      n = Math.round((A1 - A0) / e); for (i = 0; i <= n; i++) tete(A0 + (A1 - A0) * i / n, B1); n = Math.round((B1 - B0) / e); for (i = 1; i <= n; i++) tete(A1, B1 - (B1 - B0) * i / n); }
    /* chemins (a, b, c) et position au long d'un chemin */
    function sur(P, u){ var i, l = [0]; for (i = 1; i < P.length; i++) l.push(l[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2])); var z = u * l[l.length - 1]; for (i = 1; i < P.length - 1 && l[i] < z; i++); var f = (z - l[i - 1]) / Math.max(1e-6, l[i] - l[i - 1]); return [0, 1, 2].map(function(j){ return D.lerp(P[i - 1][j], P[i][j], f); }); }
    function arc(p, q, h, u){ return [D.lerp(p[0], q[0], u), D.lerp(p[1], q[1], u), D.lerp(p[2], q[2], u) + h * 4 * u * (1 - u)]; }
    var EL = [[P2 + 0.13, BP + 0.13, 0.58], [P2 + 0.24, BP + 0.19, 0.57], [P1 - 0.24, BP + 0.19, 0.57], [P1 - 0.15, BP + 0.13, 0.59]], CYC = (function(){ var P = [], j; for (j = 0; j <= 20; j++) P.push(arc([P1, BP + 0.05, 0.84], [PB + 0.02, BP + 0.02, 0.76], 0.15, j / 20)); return P; })();
    function vit(l){ return Math.min(l / 2, l * (1.29 + v.cy) / 3, v.co); }
    /* ---- molécules en route : débits du modèle, à l'échelle de l'animation ---- */
    function pas(dt){ var w = vit(v.L), D0 = {e:[v.L * 0.42, 2.6], y:[v.L * v.cy * 1.9, 1.7], n:[w * 2 * 0.115, 1.9], a:[w * 3 * 0.115, 1.9], c:[w * 0.22, 1.8], g:[w / 3 * 0.34, 2.1], o:[v.L * 0.09, 2], h:[v.L * 0.25, 1.1]}; wheel += dt * w * 0.42; rot += dt * v.L * (1.29 + v.cy) * 0.24;
      Object.keys(ST).forEach(function(z){ ac[z] = Math.min(1.5, (ac[z] || 0) + dt * D0[z][0]); ST[z].forEach(function(b){ b.u += dt / D0[z][1]; }); ST[z] = ST[z].filter(function(b){ return b.u < 1; }); if (ac[z] >= 1){ ac[z] -= 1; ST[z].push({u:0}); } }); }
    function fondu(u){ return D.clamp(Math.min(u * 7, (1 - u) * 7), 0, 1); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), nad = v.L, atp = v.L * (1.29 + v.cy), val = [nad / 2, atp / 3, v.co], mn = Math.min.apply(null, val), lim = val.map(function(z){ return v.L > 0.01 && Math.abs(z - mn) < 0.006; }), nl = lim.filter(Boolean).length, i;
      Q.fond(ctx, c.W, c.H); var nomL = nad < 0.01 ? "pas de lumière" : nl > 1 ? (lim[2] ? "équilibre" : "ATP et NADPH à égalité") : ["le NADPH limite", "l'ATP limite", "le CO₂ limite"][lim.indexOf(true)];
      if (on) Q.head(ctx, W, h[1], h[2] || null, D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [[D.nz(mn, 2) + (mob || nl > 1 ? " CO₂/s : " : " CO₂ par seconde : ")], [nomL, nl > 1 ? CV : CR]], nad < 0.01 ? ["sans lumière, ni ATP ni NADPH : le cycle s'arrête"] : ["chaque CO₂ coûte 3 ATP et 2 NADPH"]);
      var SS = Math.min(W / 3.62, 113), Y = Q.cadre(SS, W * 0.5 + 0.05 * SS, mob ? 268 : 271, dk, orb, [[A0, B0, 0.95], [A0, 0.84, -0.15], [A1, 0.84, -0.15], [A1, B0, 0.95], [A0, B0, -0.15], [A1, B0, -0.15]], W, 84, 412), I = Y.I, s = Y.S, fs = mob ? 12.2 : 13;
      Q.scene(ctx, function(){
        /* socle (stroma), membrane du bas, parois du lumen */
        Q.calque(m1, ctx, W, H, "a", function(x){ Y.socle(x, A0 - 0.04, A1 + 0.04, B0 - 0.04, 0.84, {sol:dk ? "#8fb07c" : "#e6f3da", ep:0.14, tranche:dk ? ["#5d8a55", "#274a2c", "#34603a"] : ["#f3faec", "#3d8a4a", "#57a860"]}); Y.ombre(x, DA, DB, RD * 1.1, 0.16); membrane(x, Y, 0, C1, dk, s); Y.poly(x, [[A0, B0, C1], [A1, B0, C1], [A1, B1, C1], [A0, B1, C1]], nu("#cfe9f2", dk, -0.55)); Y.poly(x, [[A0, B0, C1], [A1, B0, C1], [A1, B0, C2], [A0, B0, C2]], nu("#bfe0ee", dk, -0.6)); Y.poly(x, [[A0, B0, C1], [A0, B1, C1], [A0, B1, C2], [A0, B0, C2]], nu("#aed5e6", dk, -0.66)); });
        /* lumen : protons et bas des protéines */
        var Z = [], n = Math.round(5 + v.L * 3.2); for (i = 0; i < n; i++) (function(i){ var a = A0 + 0.86 + ((i * 0.6180 + 0.13) % 1) * (A1 - A0 - 0.94) + Math.sin(T0 * 0.9 + i * 1.7) * 0.03, b = B1 - 0.05 - ((i * 0.7549 + 0.3) % 1) * 0.30, z = C1 + 0.045 + ((i * 0.5698 + 0.5) % 1) * (C2 - C1 - 0.09) + Math.sin(T0 * 1.3 + i) * 0.015; Z.push([a, b, function(x){ var p = I(a, b, z); boule(x, p[0], p[1], s * 0.036, "#d5483b"); }]); })(i);
        [[P2, 0.15, "#2f8f4e"], [PB, 0.11, "#7a62c9"], [P1, 0.14, "#237f6d"]].forEach(function(q){ Z.push([q[0], BP, function(x){ prot(x, Y, q[0], BP, q[1], C2 - 0.06, C2 + 0.02, nu(q[2], dk, -0.15), true); }]); }); Z.push([PS, BP, function(x){ Y.cyl(x, PS, BP, C2 - 0.05, 0.10, 0.08, "#e0913a"); }]); Y.trie(ctx, Z);
        /* eau cassée au PSII : le dioxygène sort */
        ST.o.forEach(function(b){ var q = arc([P2, BP + 0.16, 0.34], [P2 - 0.22, B1 + 0.16, 0.95], 0.06, b.u), p = I(q[0], q[1], q[2]); b.p = p; });
        Q.calque(m2, ctx, W, H, "b", function(x){ Y.poly(x, [[A0, B1, C1], [A1, B1, C1], [A1, B1, C2], [A0, B1, C2]], dk ? "rgba(120,180,220,.10)" : "rgba(190,226,242,.30)"); membrane(x, Y, C2, C3, dk, s); Y.disque(x, P2, BP, C3 + 0.002, 0.25, nu("#5fae55", dk)); Y.disque(x, P1, BP, C3 + 0.002, 0.24, nu("#5fae55", dk)); });
        /* soleil et rayons : autant de grains de lumière que l'intensité le demande */
        var sx = mob ? 34 : 46, sy = mob ? 116 : 122, sr = mob ? 15 : 18, f = v.L / 10; ctx.fillStyle = D.rad(ctx, sx, sy, sr * 0.6, sr * (1.5 + 1.3 * f), [[0, "rgba(255,196,40," + (0.25 + 0.6 * f) + ")"], [1, "rgba(255,196,40,0)"]]); ctx.beginPath(); ctx.arc(sx, sy, sr * 4, 0, 6.2832); ctx.fill(); boule(ctx, sx, sy, sr, v.L > 0 ? "#ffbf1f" : "#aab4c2"); var nr = Math.round(v.L * 0.75);
        for (i = 0; i < nr; i++){ var ci = I(i % 3 === 2 ? P1 - 0.05 : P2, BP, i % 3 === 2 ? 0.98 : 0.84), u = (T0 * 0.55 + i / Math.max(1, nr)) % 1, an = Math.atan2(ci[1] - sy, ci[0] - sx), dd = Math.hypot(ci[0] - sx, ci[1] - sy), d0 = sr + 6 + (dd - sr - 30) * u; ctx.save(); ctx.globalAlpha = fondu(u); ctx.translate(sx + Math.cos(an) * d0, sy + Math.sin(an) * d0); ctx.rotate(an); ctx.strokeStyle = dk ? "#ffd75e" : "#e39a00"; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.beginPath(); for (var g = -9; g <= 7; g++) ctx[g > -9 ? "lineTo" : "moveTo"](g, Math.sin(g * 0.9) * 3); ctx.stroke(); ctx.restore(); }
        function plat(a, b, z, u, w, t, h, col){ Y.plan(ctx, [a, b, z], u, w, function(x){ x.scale(0.01, 0.01); x.font = "800 " + h + "px Mulish, system-ui, sans-serif"; x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = col; x.fillText(t, 0, 0); }); }
        plat(A0 + 0.10, B1 + 0.002, (C1 + C2) / 2, [1, 0, 0], [0, 0, -1], "lumen : H⁺", 15, dk ? "#a9d4ee" : "#1d5f86"); plat(0.66, 0.14, 0.002, [1, 0, 0], [0, 1, 0], "stroma", 15, dk ? "#b9dba6" : "#3d7a3a");
        /* dessus : protéines, électrons, ATP synthase */
        var U = [], ve = function(z){ return nu(z, dk, -0.12); };
        U.push([P2, BP - 0.1, function(x){ prot(x, Y, P2 - 0.01, BP - 0.1, 0.145, C3, 0.66, ve("#2f8f4e")); }]); U.push([P2, BP + 0.07, function(x){ prot(x, Y, P2 + 0.01, BP + 0.07, 0.145, C3, 0.66, ve("#3a9d5b")); if (!on) nom(x, Y, P2 + 0.01, BP + 0.07, 0.66, "PSII", fs); }]);
        U.push([PB, BP, function(x){ prot(x, Y, PB, BP, 0.12, C3, 0.62, ve("#7a62c9")); if (!on) nom(x, Y, PB, BP, 0.60, "b₆f", fs); }]);
        U.push([P1, BP - 0.08, function(x){ prot(x, Y, P1 - 0.06, BP - 0.09, 0.13, C3, 0.68, ve("#1c6f60")); }]); U.push([P1, BP + 0.04, function(x){ prot(x, Y, P1 + 0.02, BP + 0.05, 0.155, C3, 0.70, ve("#237f6d")); if (!on) nom(x, Y, P1 + 0.02, BP + 0.05, 0.69, "PSI", fs); }]);
        U.push([PS, BP, function(x){ Y.cyl(x, PS, BP, C3, 0.10, 0.05, "#e0913a"); Y.cyl(x, PS, BP, C3 + 0.05, 0.035, 0.16, "#b86f1c"); var K = []; for (var j = 0; j < 6; j++){ var an = rot + j * 1.0472; K.push([PS + Math.cos(an) * 0.105, BP + Math.sin(an) * 0.105, j]); } Y.trie(x, K.map(function(q){ return [q[0], q[1], function(x){ var p = I(q[0], q[1], 0.84); boule(x, p[0], p[1], s * 0.118, q[2] % 2 ? "#f0a94e" : "#d9822b"); }]; })); }]);
        ST.e.forEach(function(b){ var q = sur(EL, b.u); U.push([q[0], q[1] + 0.05, function(x){ var p = I(q[0], q[1], q[2]); x.save(); x.globalAlpha = fondu(b.u); boule(x, p[0], p[1], s * 0.045, "#ffc928"); x.restore(); }]); });
        /* protons qui remontent dans l'ATP synthase */
        ST.h.forEach(function(b){ U.push([PS + 0.05, BP + 0.1, function(x){ var p = I(PS + 0.06, BP + 0.10, D.lerp(C2, 0.72, b.u)); x.save(); x.globalAlpha = fondu(b.u); boule(x, p[0], p[1], s * 0.034, "#d5483b"); x.restore(); }]); }); Y.trie(ctx, U);
        ST.o.forEach(function(b){ ctx.save(); ctx.globalAlpha = fondu(b.u); boule(ctx, b.p[0] - s * 0.032, b.p[1], s * 0.045, "#7cc7ee"); boule(ctx, b.p[0] + s * 0.032, b.p[1], s * 0.045, "#7cc7ee"); ctx.restore(); });
        /* ---- devant : cycle de Calvin, plateau tournant ---- */
        Y.cyl(ctx, DA, DB, 0, RD, 0.07, nu("#5b7fb0", dk, -0.2), {haut:nu("#eaf1f9", dk, -0.62)}); Y.disque(ctx, DA, DB, 0.072, RD * 0.56, nu("#d3e0ee", dk, -0.68)); var R = RD * 0.79, W6 = []; for (i = 0; i < 6; i++){ var an6 = wheel - i * 1.0472; W6.push([DA + Math.cos(an6) * R, DB + Math.sin(an6) * R, i]); }
        var pc = I(DA, DB, 0.075); ctx.save(); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = dk ? "#dbe7f7" : "#1d3f6d"; ctx.font = "800 " + (mob ? 12.2 : 14) + "px Mulish, system-ui, sans-serif"; ctx.fillText("Calvin", pc[0], pc[1]); ctx.restore();
        Y.trie(ctx, W6.map(function(q){ return [q[0], q[1], function(x){ var p = I(q[0], q[1], 0.11); boule(x, p[0], p[1], s * 0.062, q[2] % 2 ? "#4f9a45" : "#6fb45f"); }]; }));
        /* CO₂ disponible : une molécule dessinée par unité */
        var nc = Math.floor(v.co + 1e-6), fr = v.co - nc; for (i = 0; i < 6; i++){ var ag = i < nc ? 1 : i === nc ? fr : 0; if (ag < 0.05) continue; var pg = I(-1.06 + (i % 3) * 0.21, 0.30 + Math.floor(i / 3) * 0.30, 0.16 + Math.sin(T0 * 1.4 + i * 2) * 0.03); ctx.save(); ctx.globalAlpha = ag; dio(ctx, pg[0], pg[1], s * 0.058, 0.35 + Math.sin(T0 * 0.5 + i) * 0.4); ctx.restore(); }
        ST.c.forEach(function(b){ var q = arc([-0.52, 0.42, 0.18], [DA - RD * 0.7, DB, 0.16], 0.10, b.u), p = I(q[0], q[1], q[2]); ctx.save(); ctx.globalAlpha = fondu(b.u); dio(ctx, p[0], p[1], s * 0.058, 0.3); ctx.restore(); });
        /* sucre : triose-phosphate, trois carbones */
        ST.g.forEach(function(b){ var q = arc([DA + RD * 0.85, DB + 0.08, 0.10], [0.86, 0.66, 0.07], 0.03, b.u), p = I(q[0], q[1], q[2]); ctx.save(); ctx.globalAlpha = fondu(b.u); [-1, 0, 1].forEach(function(j){ boule(ctx, p[0] + j * s * 0.085, p[1] + (j ? 0 : -s * 0.045), s * 0.058, "#8a5a2b"); }); ctx.restore(); }); var pz = I(1.08, 0.60, 0); ctx.save(); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "800 " + (mob ? 13 : 14.5) + "px Mulish, system-ui, sans-serif"; ctx.fillStyle = dk ? "#f2d3ac" : "#7a4a1c"; ctx.fillText("sucre", pz[0], pz[1] + 2); ctx.restore();
        /* ATP et NADPH descendent vers le plateau */
        ST.n.forEach(function(b){ var q = arc([P1 + 0.05, BP + 0.26, 0.62], [DA - 0.22, DB - 0.14, 0.20], 0.10, b.u), p = I(q[0], q[1], q[2]); ctx.save(); ctx.globalAlpha = fondu(b.u); boule(ctx, p[0], p[1], s * 0.052, "#3b7fd6"); ctx.restore(); });
        ST.a.forEach(function(b){ var q = arc([PS + 0.02, BP + 0.22, 0.76], [DA + 0.33, DB - 0.14, 0.20], 0.10, b.u), p = I(q[0], q[1], q[2]); ctx.save(); ctx.globalAlpha = fondu(b.u); boule(ctx, p[0], p[1], s * 0.052, "#ee8a22"); ctx.restore(); });
        /* détour des électrons (hors démo) : arc jaune du PSI vers b₆f ; quand on vient de le régler, le reste pâlit */
        if (!on && v.cy > 0.005){ var dv = D.clamp(det, 0, 1); if (dv > 0){ ctx.save(); ctx.globalAlpha = 0.55 * dv; if (dk) ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = dk ? "#000000" : D.lin(ctx, 0, 0, 0, H, [[0, "#d3e6f8"], [1, "#aecdeb"]]); ctx.fillRect(-400, 84, W + 800, 330); ctx.restore(); }
          var PC = CYC.map(function(q){ return I(q[0], q[1], q[2]); }), wl = 2.5 + 9 * Math.min(0.3, v.cy) + 2 * dv, pe = PC[20], pd = PC[17], ae = Math.atan2(pe[1] - pd[1], pe[0] - pd[0]); ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; [["#9a6200", wl + 2.6], ["#ffc928", wl]].forEach(function(z, j){ ctx.strokeStyle = ctx.fillStyle = z[0]; ctx.lineWidth = z[1]; ctx.beginPath(); PC.slice(0, 19).forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.stroke(); var hl = 9 + wl + (j ? 0 : 2), ex = pe[0] + Math.cos(ae) * (j ? 1 : 3), ey = pe[1] + Math.sin(ae) * (j ? 1 : 3); ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - Math.cos(ae - 0.5) * hl, ey - Math.sin(ae - 0.5) * hl); ctx.lineTo(ex - Math.cos(ae + 0.5) * hl, ey - Math.sin(ae + 0.5) * hl); ctx.closePath(); ctx.fill(); }); ctx.restore();
          ST.y.forEach(function(b){ var q = sur(CYC, b.u * 0.92), p = I(q[0], q[1], q[2]); ctx.save(); ctx.globalAlpha = fondu(b.u); boule(ctx, p[0], p[1], s * 0.06, "#fff0b0"); ctx.strokeStyle = "#9a6200"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(p[0], p[1], s * 0.06, 0, 6.2832); ctx.stroke(); ctx.restore(); }); } });
      /* étiquettes : ce que chaque ressource permet de fixer */
      var vt = on ? D.u(t, 3.4, 3.9) : 1, q1 = I(P1, BP, 0.86), q2 = I(PS, BP, 0.98), q3 = I(-1.0, 0.62, 0.12); if (vt > 0){ ctx.save(); ctx.globalAlpha = vt; var z1 = mob ? 13.5 : 15, z2 = mob ? 13 : 14; function tx(j){ return (lim[j] && nl < 2 ? "limite : " : "pour ") + D.nz(val[j], 1) + " CO₂"; } function et(nm, col, j, x, y, p){ Q.tag(ctx, x, y, [[nm, col, z1], [tx(j), lim[j] ? (nl > 1 ? CV : CR) : D.MUT, z2]], p[0], p[1], W); }
var wd = function(nm, j){ return Math.max(D.tw(ctx, nm, z1, 800), D.tw(ctx, tx(j), z2, 800)) + 22; }, wA = wd("ATP", 1), xA = Math.min(q2[0] + 18, W - 9 - wA / 2), yA = q2[1] - (mob ? 42 : 44), xN = Math.min(q1[0], xA - wA / 2 - wd("NADPH", 0) / 2 - 5);
        et("NADPH", CN, 0, xN, Math.min(mob ? 106 : 110, q1[1] - 34), q1); et("ATP", CA, 1, xA, yA, q2); et("CO₂", D.INK, 2, Math.min(q3[0], I(DA, DB, 0)[0] - RD * Y.rx - wd("CO₂", 2) / 2 - 7), q3[1] + (mob ? 62 : 66), q3); ctx.restore(); }
      if (!SFA.studio) orb.conseil(ctx, W - 92, 402, T0);
      /* ---- carte : réponse à la lumière ---- */
      var y0 = 420; Q.carte(ctx, 14, y0, W - 28, H - y0 - 14); var A = G.A = D.plot(ctx, {L:52, R:W - 34, T:y0 + 40, B:H - 54, x0:0, x1:10, y0:0, y1:6.3, xt:[0, 2, 4, 6, 8, 10].map(function(z){ return [z, !z && v.L < 0.6 ? null : z + ""]; }), yt:[[0, "0"], [2, "2"], [4, "4"], [6, "6"]]});
      D.T(ctx, mob ? "CO₂ fixé (par s)" : "CO₂ fixé par seconde", 28, y0 + 18, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, mob ? "lumière (unités d'exemple)" : "lumière (unités d'exemple)", A.R, A.B + 27, {s:13.5, w:700, c:D.MUT, a:"right"});
      var F = [function(l){ return l / 2; }, function(l){ return l * (1.29 + v.cy) / 3; }, function(){ return v.co; }], xl = W - 30; ctx.save(); ctx.globalAlpha = vt; [["CO₂", D.MUT, 2], ["ATP", CA, 1], ["NADPH", CN, 0]].forEach(function(z){ D.line(ctx, [[A.X(0), A.Y(F[z[2]](0))], [A.X(10), A.Y(F[z[2]](10))]], z[1], 1.7, [5, 4]); xl -= D.T(ctx, z[0], xl, y0 + 18, {s:14, w:800, c:z[1], a:"right"}) + 12; }); ctx.restore();
      var P = [], lm = on ? v.L : 10, l; for (l = 0; l < lm; l += 0.1) P.push([A.X(l), A.Y(vit(l))]); P.push([A.X(lm), A.Y(vit(lm))]); D.line(ctx, P, CV, 4); var px = A.X(v.L), py = A.Y(mn); D.line(ctx, [[px, A.B], [px, py]], CV, 1.6, [4, 4]); if (!on) D.appel(ctx, px, py, 9, CV, T0); D.dot(ctx, px, py, CV, 7.5); if (!on || t > 3.4) D.tag(ctx, D.nz(mn, 1), D.clamp(px, A.L + 20, A.R - 20), py < A.T + 28 ? py + 24 : py - 22, {s:15, c:CV});
      V.end();
      var ca = on && t < 3.4; ro.set(0, D.fx(atp, 2) + " u/s"); ro.set(1, nad > 0.01 ? D.fx(1.29 + v.cy, 2) : "—"); ro.set(2, D.fx(mn, 2) + " u/s"); ro.set(3, ca ? "?" : nad < 0.01 ? "pas de lumière" : nl > 1 ? "équilibre" : ["NADPH", "ATP", "CO₂"][lim.indexOf(true)]);
      nt("Jaune : électrons ; rouge : H⁺ du lumen ; bleu clair : O₂ tiré de l'eau ; billes bleues : NADPH ; billes orange : ATP. Le détour des électrons autour du PSI" + (on ? "" : " (flèche jaune)") + " ajoute " + D.fx(v.cy, 2) + " ATP par NADPH : rapport ATP/NADPH = " + D.fx(1.29 + v.cy, 2) + " pour 1,5 demandé. Unités d'exemple."); }
    k.draw(function(){ if (!demo.on) lire(); render(); }); k.loop(function(){ var dt = tick(); T0 += dt; det = Math.max(0, det - dt); orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } pas(dt); render(); }).play(); drive(0); for (var z = 0; z < 50; z++) pas(0.08);
  }
});
})();
/* </v8 ub-c06-photosynthese> */

/* 5. Régulation : nourri / jeûne */
/* <v8 ub-c06-jeune> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : un grand foie coupé, ses grains de glycogène, le sang qui porte le glucose au cerveau ; la courbe se trace au fil des heures */
var H = 620, ORC = "#e08a1e", BLC = "#2f6fd1", VEC = "#12856a", VIC = "#7a4fd0";
SFA.sim({
  id:"ub-c06-jeune", ch:"c06", tag:"Régulation",
  titre:"De l'état nourri au jeûne : glycogène puis néoglucogenèse",
  resume:"Le foie vide ses réserves de glycogène en un jour, puis fabrique le glucose à partir du lactate, de l'alanine et du glycérol ; ensuite viennent les corps cétoniques.",
  but:"Glisse le repère sur la courbe pour avancer dans le jeûne : les grains de glycogène du foie fondent, le glucose orange (réserves) laisse la place au glucose bleu (fabriqué), et le cerveau reçoit des corps cétoniques. Change le glycogène de départ : l'heure où les deux sources s'égalent se déplace.",
  aRetenir:"Après les repas, l'insuline domine : stockage (glycogène, lipides). Le jeûne court fait monter le glucagon : le foie libère du glucose par glycogénolyse, puis, quand le glycogène hépatique (≈ 80 à 100 g) s'épuise, par néoglucogenèse (lactate, glycérol, acides aminés). Au-delà de 1 à 2 jours, les corps cétoniques épargnent le glucose au cerveau.",
  piege:"Le glycogène musculaire n'alimente pas la glycémie (pas de glucose-6-phosphatase dans le muscle). Les acides gras ne donnent pas de glucose net chez l'être humain (pas de conversion nette de l'acétyl-CoA en oxaloacétate). Les valeurs du modèle sont des ordres de grandeur, pas des mesures individuelles.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 31, T0 = 0, G = {}, drag = false, h = 0, mod = null, modG = -1, L1 = [], L2 = [], ac = [0, 0, 0, 0, 0], em = 0, np = 0;
    var t = k.slider("Temps de jeûne (depuis la fin de la digestion)", 0, 72, 0.5, 0, "h", function(){ stop(); }), g0 = k.slider("Glycogène du foie au départ", 50, 120, 10, 90, "g", function(){ stop(); });
    k.button("Aller au moment moitié-moitié", function(){ stop(); h = modele().tc; t.set(Math.round(h * 2) / 2); }, true);
    var demo = D.demo(k, function(){ g0.set(90); drive(0); }), ro = k.readouts(["Glycogène restant", "Réserves (glycogénolyse)", "Fabriqué (néoglucogenèse)", "Hormones"]), nt = D.note(k);
    function stop(){ demo.stop(); h = +t.value; }
    /* ---- modèle : le foie libère 8,4 g/h le premier jour, puis un peu moins (le cerveau passe aux corps cétoniques) ; part des réserves = G/(G + 30) ---- */
    function besoin(x){ return x <= 24 ? 8.4 : 8.4 - 3.4 * (x - 24) / 48; }
    function modele(){ var g = +g0.value; if (modG === g) return mod; var dt = 0.02, A = [g], x, n = Math.round(72 / dt), i, y = g, f = function(x, y){ return -besoin(x) * y / (y + 30); }, tc = 0; for (i = 0; i < n; i++){ x = i * dt; var k1 = f(x, y), k2 = f(x + dt / 2, y + dt / 2 * k1); y = Math.max(0, y + dt * k2); if (A[i] > 30 && y <= 30) tc = x + dt * (A[i] - 30) / (A[i] - y); A.push(y); } modG = g; return (mod = {A:A, tc:tc, G:function(x){ var q = D.clamp(x, 0, 72) / dt, j = Math.min(n - 1, Math.floor(q)); return D.lerp(A[j], A[j + 1], q - j); }}); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(s){ h = va(s, [[3.4, 0], [7.6, modele().tc], [11.6, modele().tc], [13.6, 24], [21, 24], [23.8, 72]]); t.set(Math.round(h * 2) / 2); }
    var TI = [[0, "Sans manger, d'où vient ton glucose ?", ""],
      [3.4, [["Ton foie "], ["vide ses réserves", D.OTX]], ["90 g de glycogène, rangés en grains"]],
      [7.6, [["11 h de jeûne : "], ["moitié-moitié", BLC]], ["le foie fabrique déjà la moitié du glucose", "la moitié du glucose est déjà fabriquée"]],
      [11.6, [["24 h : "], ["réserves presque vides", D.OTX]], ["il reste 2 g sur 90"], 13.6],
      [16.8, [["Fabriqué "], ["avec quoi ?", VEC]], ["lactate et alanine du muscle, glycérol des graisses", "lactate, alanine et glycérol"]],
      [21, [["2 à 3 jours : "], ["autre carburant", VIC]], ["le foie envoie au cerveau des corps cétoniques", "des corps cétoniques pour le cerveau"]],
      [26, [["Réserves", D.OTX], [" d'abord, "], ["fabrication", BLC], [" ensuite"]], ["glycogénolyse, puis néoglucogenèse"]]];   /* 4e élément : instant où le résultat s'écrit sous le titre */
    c.pointer(function(ty, q){ var p = V.pt(q), A = G.A; if (!A) return; var on = p.y > A.T - 22 && p.y < A.B + 24 && p.x > A.L - 16; if (ty === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; } if (ty === "down") drag = on; if (drag && (ty === "down" || ty === "drag")){ demo.stop(); h = D.clamp(Math.round(A.ix(p.x) * 2) / 2, 0, 72); t.set(h); } if (ty === "up") drag = false; });
    /* ---- dessins ---- */
    var FOIE = [[0.03, 0.60], [-0.01, 0.25, 0.14, 0.02, 0.36, 0.02], [0.58, 0.02, 0.74, 0.10, 0.93, 0.09], [1.03, 0.10, 1.01, 0.25, 0.92, 0.33], [0.78, 0.45, 0.67, 0.52, 0.55, 0.67], [0.44, 0.83, 0.30, 0.99, 0.16, 0.99], [0.05, 0.99, 0.05, 0.80, 0.03, 0.60]];
    function trace(x, P, X, Y){ x.beginPath(); P.forEach(function(q, i){ if (!i) x.moveTo(X(q[0]), Y(q[1])); else x.bezierCurveTo(X(q[0]), Y(q[1]), X(q[2]), Y(q[3]), X(q[4]), Y(q[5])); }); x.closePath(); }
    /* grains de glycogène : places fixes dans la tranche, 2 g par grain, 60 au plus */
    var GR = (function(){ var P = [], i, j, pol = [], a = FOIE[0], sd = 5, rnd = function(){ sd = (sd * 16807) % 2147483647; return sd / 2147483647; }; for (i = 1; i < FOIE.length; i++){ var b = FOIE[i]; for (j = 0; j < 14; j++){ var u = j / 14, v = 1 - u; pol.push([v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * b[2] + u * u * u * b[4], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * b[3] + u * u * u * b[5]]); } a = [b[4], b[5]]; }
      function dans(x, y){ var s = false, i, j; for (i = 0, j = pol.length - 1; i < pol.length; j = i++) if ((pol[i][1] > y) !== (pol[j][1] > y) && x < (pol[j][0] - pol[i][0]) * (y - pol[i][1]) / (pol[j][1] - pol[i][1]) + pol[i][0]) s = !s; if (!s) return false; return pol.every(function(q){ return Math.hypot((q[0] - x) * 1.75, q[1] - y) > 0.125; }); }
      while (P.length < 60){ var best = null, bd = -1; for (i = 0; i < 70; i++){ var x = rnd(), y = rnd(); if (!dans(x, y)) continue; var d = 9; P.forEach(function(q){ d = Math.min(d, Math.hypot((q[0] - x) * 1.75, q[1] - y)); }); if (d > bd){ bd = d; best = [x, y, rnd() * 6.28]; } } if (best) P.push(best); }
      return P; })();
    /* grain de glycogène : une grappe serrée de glucoses ambre, dessinée une fois puis recopiée */
    var GRA = null; function grappe(){ var cv = document.createElement("canvas"), x = cv.getContext("2d"), i, n = 19; cv.width = cv.height = 96; x.translate(48, 48); D.disc(x, 0, 2, 37, "#8a4f0a"); for (i = n - 1; i >= 0; i--){ var d = 36 * Math.sqrt((i + 0.15) / n), b = i * 2.39996; boule(x, Math.cos(b) * d, Math.sin(b) * d, 10.5, i % 3 ? "#dd9420" : "#c97c12"); } return cv; }
    function grain(x, X, Y, r, a, al){ GRA = GRA || grappe(); x.save(); x.globalAlpha *= al; x.translate(X, Y); x.rotate(a); x.drawImage(GRA, -r * 1.14, -r * 1.14, r * 2.28, r * 2.28); x.restore(); }
    /* heures : « 11 h » pour l'instant moitié-moitié, sinon au pas du curseur */
    function hh(x){ return Math.abs(x * 2 - Math.round(x * 2)) < 1e-6 ? D.nz(x, 1) : D.fx(x, 0); }
    function boule(x, X, Y, r, col){ x.fillStyle = D.rad(x, X - r * 0.3, Y - r * 0.35, 0, r * 1.3, [[0, D.shade(col, 0.5)], [0.5, col], [1, D.shade(col, -0.25)]]); x.beginPath(); x.arc(X, Y, r, 0, 6.2832); x.fill(); }
    /* glucose : hexagone ; les autres molécules : billes */
    function gluc(x, X, Y, r, col){ x.beginPath(); for (var i = 0; i < 6; i++) x[i ? "lineTo" : "moveTo"](X + Math.cos(i * 1.0472) * r, Y + Math.sin(i * 1.0472) * r); x.closePath(); x.fillStyle = D.lin(x, 0, Y - r, 0, Y + r, [[0, D.shade(col, 0.3)], [1, D.shade(col, -0.12)]]); x.fill(); x.strokeStyle = "#ffffff"; x.lineWidth = 1.3; x.stroke(); }
    function tuyau(x, P, w, dk){ [[w + 3, dk ? "#5d2530" : "#c98a86"], [w, dk ? "#7f3440" : "#f0c3bd"], [w * 0.55, dk ? "#8e3f4b" : "#f7d8d3"]].forEach(function(q){ x.strokeStyle = q[1]; x.lineWidth = q[0]; x.lineCap = "butt"; x.lineJoin = "round"; P.forEach(function(L){ x.beginPath(); L.forEach(function(p, i){ x[i ? "lineTo" : "moveTo"](p[0], p[1]); }); x.stroke(); }); }); }
    function cerveau(x, cx, cy, s, dk){ var X = function(u){ return cx + u * s; }, Y = function(v){ return cy + v * s; }, B = dk ? "#c98498" : "#eda9b8", tr = dk ? "#8f5364" : "#c7768a"; x.save(); if (!dk){ x.shadowColor = "rgba(15,27,45,.22)"; x.shadowBlur = 8; x.shadowOffsetY = 4; }
      x.fillStyle = D.shade(B, -0.16); x.beginPath(); x.moveTo(X(0.02), Y(0.22)); x.lineTo(X(0.20), Y(0.20)); x.lineTo(X(0.16), Y(0.66)); x.lineTo(X(0.02), Y(0.66)); x.closePath(); x.fill(); x.beginPath(); x.ellipse(X(0.34), Y(0.33), 0.25 * s, 0.16 * s, -0.25, 0, 6.2832); x.fill();
      trace(x, [[-0.60, 0.10], [-0.66, -0.20, -0.42, -0.46, -0.10, -0.48], [0.28, -0.52, 0.62, -0.30, 0.62, 0.0], [0.62, 0.22, 0.44, 0.28, 0.24, 0.24], [0.10, 0.22, 0.02, 0.40, -0.18, 0.36], [-0.32, 0.34, -0.34, 0.24, -0.40, 0.24], [-0.52, 0.24, -0.59, 0.20, -0.60, 0.10]], X, Y); x.fillStyle = D.rad(x, X(-0.15), Y(-0.28), 0, s * 0.95, [[0, D.shade(B, 0.35)], [0.6, B], [1, D.shade(B, -0.2)]]); x.fill(); x.restore();
      x.strokeStyle = tr; x.lineWidth = Math.max(1.2, s * 0.032); x.lineCap = "round"; [[[-0.38, 0.14], [-0.20, 0.02, 0.02, 0.06, 0.28, -0.06]], [[-0.02, -0.46], [-0.10, -0.30, 0.06, -0.20, 0.0, -0.06]], [[-0.30, -0.38], [-0.36, -0.24, -0.20, -0.18, -0.26, -0.04]], [[-0.50, -0.20], [-0.44, -0.12, -0.48, -0.02, -0.38, 0.0]], [[0.22, -0.44], [0.14, -0.30, 0.28, -0.24, 0.20, -0.12]], [[0.44, -0.32], [0.34, -0.22, 0.48, -0.14, 0.40, -0.04]], [[0.58, -0.08], [0.48, 0.0, 0.46, 0.08, 0.32, 0.10]], [[-0.22, 0.24], [-0.10, 0.16, 0.02, 0.22, 0.12, 0.12]]].forEach(function(q){ x.beginPath(); x.moveTo(X(q[0][0]), Y(q[0][1])); x.bezierCurveTo(X(q[1][0]), Y(q[1][1]), X(q[1][2]), Y(q[1][3]), X(q[1][4]), Y(q[1][5])); x.stroke(); }); [0.27, 0.34, 0.41].forEach(function(v){ x.beginPath(); x.moveTo(X(0.16), Y(v)); x.quadraticCurveTo(X(0.34), Y(v + 0.02), X(0.54), Y(v - 0.07)); x.lineWidth = Math.max(1, s * 0.018); x.stroke(); }); }
    function muscle(x, cx, cy, w, hh, dk){ var col = dk ? "#a8454f" : "#cf5b62", i; x.save(); x.strokeStyle = dk ? "#9fb0c8" : "#e9e3da"; x.lineWidth = hh * 0.26; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - w * 0.5, cy); x.lineTo(cx + w * 0.5, cy); x.stroke(); function cont(f){ x.beginPath(); x.moveTo(cx - w * 0.42, cy); x.bezierCurveTo(cx - w * 0.2, cy - hh * f, cx + w * 0.2, cy - hh * f, cx + w * 0.42, cy); x.bezierCurveTo(cx + w * 0.2, cy + hh * f, cx - w * 0.2, cy + hh * f, cx - w * 0.42, cy); } cont(0.68); x.fillStyle = D.lin(x, 0, cy - hh / 2, 0, cy + hh / 2, [[0, D.shade(col, 0.25)], [0.5, col], [1, D.shade(col, -0.25)]]); x.fill(); x.strokeStyle = "rgba(255,255,255,.38)"; x.lineWidth = 1.1; [0.15, 0.42].forEach(function(f){ cont(f); x.stroke(); }); x.restore(); }
    function gras(x, cx, cy, r, dk){ [[-0.95, 0.18, 1], [0.95, 0.12, 0.95], [0, -0.55, 1], [0.02, 0.72, 0.85]].forEach(function(q){ var X = cx + q[0] * r, Y = cy + q[1] * r, R = r * 0.78 * q[2], col = dk ? "#c9a23f" : "#f4d470"; x.fillStyle = D.rad(x, X - R * 0.3, Y - R * 0.35, 0, R * 1.35, [[0, D.shade(col, 0.55)], [0.65, col], [1, D.shade(col, -0.2)]]); x.beginPath(); x.arc(X, Y, R, 0, 6.2832); x.fill(); x.strokeStyle = D.shade(col, -0.28); x.lineWidth = 1.2; x.stroke(); x.fillStyle = D.shade(col, -0.45); x.beginPath(); x.ellipse(X + R * 0.72, Y + R * 0.45, R * 0.2, R * 0.11, -1, 0, 6.2832); x.fill(); }); }
    function sur(P, u){ var i, L = [0]; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var z = u * L[P.length - 1]; for (i = 1; i < P.length - 1 && L[i] < z; i++); var f = (z - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [D.lerp(P[i - 1][0], P[i][0], f), D.lerp(P[i - 1][1], P[i][1], f)]; }
    /* ---- molécules en route : nombre proportionnel aux débits du modèle ---- */
    function pas(dt){ var s = besoin(h), gl = s * modele().G(h) / (modele().G(h) + 30), ng = s - gl, ke = h > 24 ? (h - 24) / 48 : 0; L1.forEach(function(b){ b.u += dt / 4.6; }); L2.forEach(function(b){ b.u += dt / 3.2; }); L1 = L1.filter(function(b){ return b.u < 1; }); L2 = L2.filter(function(b){ return b.u < 1; }); em += dt; if (em < 0.26) return; em = 0;
      ac[0] += gl / 8.4; ac[1] += ng / 8.4; ac[2] += ke * 1.1; ac[3] += ng / 8.4 * 0.9; var m = [0, 1, 2].sort(function(a, b){ return ac[b] - ac[a]; })[0]; if (ac[m] >= 1){ L1.push({u:0, k:m}); ac[m] -= 1; } if (ac[3] >= 1){ ac[3] -= 1; L2.push({u:0, k:np++ % 3 === 2 ? 1 : 0}); } for (var i = 0; i < 4; i++) ac[i] = Math.min(ac[i], 1.6); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, s = demo.t, dk = D.dk(ctx), q = D.titre(s, TI), M = modele(), g = M.G(h), B = besoin(h), gl = B * g / (g + 30), ng = B - gl, pf = 100 * ng / B, i, jo = h >= 48 ? D.nz(h / 24, 1) + " jours" : hh(h) + " h";
      if (on) D.head(ctx, W, q[1], q[3] && s < q[3] ? "" : q[2], null, D.u(s, q[0], q[0] + 0.3)); else D.head(ctx, W, [[jo + " de jeûne : "], [D.fx(pf, 0) + " % fabriqué", BLC]], h < 24 ? ["glycogène du foie : " + D.fx(g, 0) + " g sur " + D.fx(+g0.value, 0)] : ["le foie envoie aussi des corps cétoniques", "et des corps cétoniques"]);
      /* ---- scène ---- */
      var y0 = 90, hs = 318, VY = y0 + 205, wv = 25; D.card(ctx, 10, y0, W - 20, hs); var fw = Math.min(W * 0.66, 366), fh = Math.min(fw * 0.56, 178), fx = mob ? 16 : W * 0.045, fy = y0 + 14 + (178 - fh) * 0.35, X = function(u){ return fx + u * fw; }, Y = function(v){ return fy + v * fh; };
      var xi = X(0.13), xo = X(0.69), sb = Math.min(W * 0.215, 112), bx = W - 20 - sb * 0.64, by = y0 + 20 + sb * 0.62, xb = bx + sb * 0.09, xm = mob ? 58 : 76, xg = mob ? 127 : Math.max(W * 0.30, 160), yo = VY + 56;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 10, y0, W - 20, hs, 12); ctx.clip();
        tuyau(ctx, [[[0, VY], [W + 10, VY]], [[xi, Y(0.75)], [xi, VY]], [[xo, Y(0.4)], [xo, VY]], [[xb, by + sb * 0.5], [xb, VY]], [[xm, VY], [xm, yo]], [[xg, VY], [xg, yo]]], wv, dk); ctx.restore();
        /* foie : surface, puis tranche claire où se voient les grains */
        var F = dk ? "#8a3a2c" : "#a5452f"; ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(60,20,10,.30)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 7; trace(ctx, FOIE, X, Y); ctx.fillStyle = D.lin(ctx, 0, Y(0), 0, Y(1), [[0, D.shade(F, 0.16)], [0.5, F], [1, D.shade(F, -0.3)]]); ctx.fill(); ctx.restore();
        var X2 = function(u){ return X(0.435 + (u - 0.44) * 0.93); }, Y2 = function(v){ return Y(0.44 + (v - 0.45) * 0.88); }; trace(ctx, FOIE, X2, Y2); var F2 = dk ? "#b2664f" : "#d98c70"; ctx.fillStyle = D.lin(ctx, X(0), Y(0), X(0.7), Y(1), [[0, D.shade(F2, 0.28)], [0.6, F2], [1, D.shade(F2, -0.12)]]); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.30)"; ctx.lineWidth = 1.2; ctx.stroke();
        /* vaisseaux de la tranche */
        ctx.strokeStyle = dk ? "#8a4337" : "#bb6a53"; ctx.lineCap = "round"; [[0.20, 0.86, 0.24, 0.5, 0.15, 0.3, 5], [0.24, 0.55, 0.34, 0.45, 0.38, 0.2, 3.4], [0.66, 0.42, 0.52, 0.34, 0.40, 0.42, 5], [0.60, 0.37, 0.62, 0.28, 0.74, 0.22, 3.4]].forEach(function(v){ ctx.lineWidth = v[6] * fw / 366; ctx.beginPath(); ctx.moveTo(X(v[0]), Y(v[1])); ctx.quadraticCurveTo(X(v[2]), Y(v[3]), X(v[4]), Y(v[5])); ctx.stroke(); });
        var n = g / 2, rg = fw * 0.0235; for (i = 0; i < 60; i++){ var a = D.clamp(n - i, 0, 1); if (a > 0.02) grain(ctx, X2(GR[i][0]), Y2(GR[i][1]), rg * (0.45 + 0.55 * a), GR[i][2] + Math.sin(T0 * 0.8 + i) * 0.12, a); else { ctx.strokeStyle = "rgba(255,255,255,.34)"; ctx.lineWidth = 1; if (i < +g0.value / 2){ ctx.beginPath(); ctx.arc(X2(GR[i][0]), Y2(GR[i][1]), rg * 0.55, 0, 6.2832); ctx.stroke(); } } }
        cerveau(ctx, bx, by, sb, dk); muscle(ctx, xm, yo + 8, mob ? 74 : 94, mob ? 36 : 42, dk); gras(ctx, xg, yo + 9, mob ? 13.5 : 16.5, dk);
        /* molécules */
        var P1 = [[xo, Y(0.5)], [xo, VY], [xb, VY], [xb, by + sb * 0.42]], rb = mob ? 6.2 : 7.4; L1.forEach(function(b){ var p = sur(P1, b.u), al = Math.min(1, b.u * 9, (1 - b.u) * 9), dy = Math.sin(b.u * 31) * 1.6; ctx.save(); ctx.globalAlpha = Math.max(0, al); if (b.k < 2) gluc(ctx, p[0], p[1] + dy, rb, b.k ? BLC : ORC); else boule(ctx, p[0], p[1] + dy, rb * 0.82, VIC); ctx.restore(); });
        L2.forEach(function(b){ var P = [[b.k ? xg : xm, yo - 8], [b.k ? xg : xm, VY], [xi, VY], [xi, Y(0.72)]], p = sur(P, b.u); ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(1, b.u * 9, (1 - b.u) * 9)); boule(ctx, p[0], p[1], rb * 0.78, VEC); ctx.restore(); }); });
      /* textes de la scène */
      var s13 = mob ? 13 : 14.5; D.T(ctx, "foie", 24, y0 + 16, {s:s13, w:800, a:"left"}); D.T(ctx, "muscle", xm, yo + 43, {s:s13, w:800}); D.T(ctx, "graisse", xg, yo + 43, {s:s13, w:800}); D.T(ctx, "cerveau", bx - sb * 0.12, y0 + 15, {s:s13, w:800});
      var xq = (xo + xb) / 2; D.T(ctx, "glycogène", xq, VY - 66, {s:s13, w:800, c:D.MUT}); D.T(ctx, D.fx(g, 0) + " g", xq, VY - 39, {s:mob ? 25 : 31, w:900, c:D.OTX});
      /* hormones du pancréas */
      var hx0 = xg + (mob ? 36 : 50), hw = W - 26 - hx0, lb = D.tw(ctx, "glucagon", s13, 800) + 9, ins = Math.max(0.1, 1 - h / 3), glu = h <= 24 ? 0.22 + 0.5 * Math.min(1, h / 12) : Math.min(1, 0.72 + 0.28 * (h - 24) / 24); D.fit(ctx, ["hormones du pancréas", "hormones"], hx0, yo - 14, hw, {s:s13, w:700, c:D.MUT, a:"left"});
      [["insuline", ins, D.MUT, "#8592a6"], ["glucagon", glu, D.RED, "#d5533f"]].forEach(function(z, j){ var yy = yo + 9 + j * 27; D.T(ctx, z[0], hx0, yy, {s:s13, w:800, c:z[2], a:"left"}); D.raw(ctx, function(){ D.rr(ctx, hx0 + lb, yy - 7, hw - lb, 14, 7); ctx.fillStyle = dk ? "#25354f" : "#e6ebf2"; ctx.fill(); D.rr(ctx, hx0 + lb, yy - 7, Math.max(14, (hw - lb) * z[1]), 14, 7); ctx.fillStyle = D.lin(ctx, 0, yy - 7, 0, yy + 7, [[0, D.shade(z[3], 0.25)], [1, z[3]]]); ctx.fill(); }); });
      if (on && s > 16.8 && s < 21){ ctx.save(); ctx.globalAlpha = Math.min(D.u(s, 16.8, 17.2), 1 - D.u(s, 20.7, 21)); var u = 0.5 + 0.5 * Math.sin(s * 5); ctx.strokeStyle = VEC; ctx.lineWidth = 2 + u; [[xm, mob ? 40 : 49, 24], [xg, mob ? 26 : 30, 26]].forEach(function(z){ ctx.beginPath(); ctx.ellipse(z[0], yo + 9, z[1], z[2], 0, 0, 6.2832); ctx.stroke(); }); ctx.restore(); }
      /* ---- courbe : débit de glucose, réserves en orange, fabriqué en bleu ---- */
      var yc = y0 + hs + 8, A; D.card(ctx, 10, yc, W - 20, H - 10 - yc); A = G.A = D.plot(ctx, {L:44, R:W - 30, T:yc + 46, B:H - 46, x0:0, x1:72, y0:0, y1:9, xt:[0, 12, 24, 36, 48, 60, 72].map(function(z){ return [z, z + ""]; }), yt:[[0, "0"], [4, "4"], [8, "8"]]});
      D.fit(ctx, ["glucose libéré par le foie (g/h)", "glucose du foie (g/h)"], 22, yc + 17, W - 210, {s:13.5, w:700, c:D.MUT, a:"left"}); if (!on || h > 0.3){ var wf = D.T(ctx, "fabriqué", W - 24, yc + 17, {s:14, w:800, c:BLC, a:"right"}); D.T(ctx, "réserves", W - 38 - wf, yc + 17, {s:14, w:800, c:D.OTX, a:"right"}); } D.T(ctx, "heures de jeûne", A.R, A.B + 26, {s:13, w:700, c:D.MUT, a:"right"});
      function aire(x1, al){ var x, P = [], R = []; for (x = 0; x < x1; x += 0.5) P.push(x); P.push(x1); ctx.save(); ctx.globalAlpha = al; function z(f0, f1, col){ ctx.beginPath(); P.forEach(function(x, i){ ctx[i ? "lineTo" : "moveTo"](A.X(x), A.Y(f1(x))); }); P.slice().reverse().forEach(function(x){ ctx.lineTo(A.X(x), A.Y(f0(x))); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); } var r = function(x){ var y = M.G(x); return besoin(x) * y / (y + 30); }; z(function(){ return 0; }, r, ORC); z(r, besoin, BLC); ctx.restore(); return r; }
      var r = aire(h, 0.82); if (!on) aire(72, 0.16); var px = A.X(h); D.line(ctx, [[px, A.B], [px, A.T - 4]], D.RED, 2); if (!on || h > M.tc - 0.01){ var xc = A.X(M.tc), yq = A.Y(4.2); D.line(ctx, [[xc, A.B], [xc, yq]], D.INK, 1.5, [4, 3]); D.dot(ctx, xc, yq, D.INK, 5); if (!on || s > 8) D.tag(ctx, D.fx(M.tc, 0) + " h", xc + 12, yq, {s:13.5, a:"left", c:D.INK}); }
       if (!on) D.appel(ctx, px, A.T - 4, 7, D.RED, T0); D.dot(ctx, px, A.T - 4, D.RED, 6.5); D.T(ctx, (on ? D.fx(h, 0) : hh(h)) + " h", h > 62 ? px - 12 : px + 12, A.T - 5, {s:15, w:800, c:D.RED, a:h > 62 ? "right" : "left", halo:true});
      V.end();
      var cache = on && s < 3.4; ro.set(0, D.fx(g, 0) + " g"); ro.set(1, cache ? "?" : D.fx(gl, 1) + " g/h (" + D.fx(100 - Math.round(pf), 0) + " %)"); ro.set(2, cache ? "?" : D.fx(ng, 1) + " g/h (" + D.fx(pf, 0) + " %)"); ro.set(3, h < 3 ? "insuline ↓, glucagon ↑" : h < 24 ? "glucagon ↑, cortisol ↑" : "glucagon ↑↑, insuline très basse");
      nt("Un grain = 2 g de glycogène. Hexagones : glucose tiré des réserves (orange) ou fabriqué (bleu) ; billes vertes : lactate, alanine, glycérol ; billes violettes : corps cétoniques. La glycémie baisse peu : d'environ 5 à 3,5 mmol/L en trois jours. Modèle simplifié, ordres de grandeur."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; } drive(demo.t); } pas(dt); render(); }).play(); for (var z = 0; z < 60; z++) pas(0.08); drive(0);
  }
});
})();
/* </v8 ub-c06-jeune> */
})();


/* BIO3D-BEGIN:s_c06_atpsynthase.js */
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
  id:"ub-c06-3d-atp-synthase", ch:"c06", tag:"ATP synthase · 3D",
  titre:"L'ATP synthase en 3D : un moteur rotatif alimenté par les protons",
  resume:"Les H⁺ font tourner l'anneau c et l'axe γ ; à chaque tiers de tour, un ATP est libéré (changement de liaison de Boyer).",
  but:"Fais pivoter le moteur. Règle la force protonmotrice Δp, la taille de l'anneau c et l'énergie qu'exige l'ATP, puis observe le sens et la vitesse de rotation, et les trois états des sous-unités β.",
  aRetenir:"Les protons passent de l'espace intermembranaire vers la matrice par le canal de la sous-unité a et font tourner l'anneau c (Fo) ; l'axe γ tourne avec lui dans F1 et force les 3 sous-unités β à changer de conformation : ouverte (libère l'ATP), lâche (fixe ADP + Pi), serrée (forme l'ATP). Un tour complet = 3 ATP ; un anneau de n sous-unités c consomme n H⁺ par tour, soit n/3 H⁺ par ATP (8 chez les mammifères : 2,7 ; 10 chez la levure ; 14 dans le chloroplaste : 4,7). Pour synthétiser, il faut Δp ≥ ΔG(ATP) / (n·F).",
  piege:"Ce n'est pas le flux de H⁺ qui « fabrique » l'ATP chimiquement : il fait tourner une pièce mécanique, et la rotation déforme les sites catalytiques. L'enzyme est réversible : si Δp tombe sous le seuil, elle hydrolyse l'ATP et pompe des H⁺ (d'où des inhibiteurs comme IF1). L'oligomycine bloque Fo : la rotation s'arrête. Vitesse d'animation fortement ralentie (le moteur réel tourne à des dizaines de tours par seconde) ; le rendement ATP/NADH réel inclut aussi le transport du phosphate (≈ +1 H⁺ par ATP).",
  build:function(k,S){
    var c = k.canvas(430), pal = P(S), v = V3(c, S, {yaw:0.5, pit:0.42, D:13, sc:46, auto:false});
    var dp = k.slider("Force protonmotrice Δp", 80, 250, 5, 220, "mV");
    var dg = k.slider("ΔG de synthèse de l'ATP", 40, 65, 1, 50, "kJ/mol");
    var csz = k.seg("Anneau c (nombre de sous-unités)", [["8","c₈ mammifère"],["10","c₁₀ levure"],["14","c₁₄ chloroplaste"]], "8");
    var oli = k.toggle("Oligomycine (bloque Fo)", false);
    var ro = k.readouts(["H⁺ par ATP", "Δp minimal", "Sens", "ATP net produits"]);
    var info = k.note("", "ok");
    var phi = 0, nATP = 0, tt = 0, seed = 5, parts = [], emit = 0, bg = [];
    function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < 40; i++) bg.push({x:-3 + rnd() * 6, y:1.0 + rnd() * 2.2, z:-2.2 + rnd() * 4.4});
    for (i = 0; i < 6; i++) bg.push({x:-3 + rnd() * 6, y:-3.4 + rnd() * 0.6, z:-2.2 + rnd() * 4.4});
    var mem = [];
    for (i = -5; i <= 5; i++) for (var j = -4; j <= 4; j++){ if (Math.hypot(i * 0.62, j * 0.62) < 1.75) continue; mem.push([i * 0.62, j * 0.62]); }
    var TWO = 2 * Math.PI;
    function omega(){
      var n = +csz.value, nH = n / 3, thr = dg.value * 1000 / (nH * 96485) * 1000;
      if (oli.value) return 0;
      return Math.max(-1, Math.min(1, (dp.value - thr) / 40)) * 1.9;
    }
    function R(){
      c.clear(); v.sc = Math.min(52, c.W / 6.2); v.oy = -8;
      var n = +csz.value, nH = n / 3, thr = dg.value * 1000 / (nH * 96485) * 1000, w = omega();
      var rc = 0.3 + 0.047 * n, cw = Math.min(0.28, TWO * rc / n * 0.42);
      /* membrane */
      mem.forEach(function(m){ v.ball(m[0], 0.5, m[1], 0.12, "#e3b13a", 0.8); v.ball(m[0], -0.5, m[1], 0.12, "#e3b13a", 0.8); v.seg([m[0], 0.5, m[1]], [m[0], 0.1, m[1]], 0.06, "#cfc7a6", 0.9); v.seg([m[0], -0.5, m[1]], [m[0], -0.1, m[1]], 0.06, "#cfc7a6", 0.9); });
      /* anneau c */
      for (var q = 0; q < n; q++){
        var th = phi + q / n * TWO, ex = ((th - 0) % TWO + TWO) % TWO / TWO;
        var x = rc * Math.cos(th), z = rc * Math.sin(th), prot = ex < 1 - 1 / n;
        v.seg([x, -0.5, z], [x, 0.5, z], cw, q === 0 ? "#dc2626" : "#0e7490", 1);
        if (prot) v.ball(x * 1.18, 0.22, z * 1.18, 0.1, "#ffffff");
      }
      /* sous-unité a avec ses demi-canaux */
      var ax = (rc + cw + 0.18);
      v.seg([ax, -0.5, 0.18], [ax, 0.5, 0.18], 0.5, "#b42318", 1); v.seg([ax, -0.5, -0.2], [ax, 0.5, -0.2], 0.5, "#b42318", 1);
      v.label("a", ax + 0.35, 0.1, 0, "#7f1d1d", 12);
      /* bras périphérique b (stator) jusqu'à F1 */
      v.seg([ax + 0.1, -0.5, 0], [ax + 0.3, -1.9, 0], 0.13, "#6b7280", 1);
      v.label("b (stator)", ax + 0.9, -1.2, 0, pal.grey, 10);
      /* axe γ (tourne) */
      v.seg([0, -0.5, 0], [0, -1.35, 0], 0.15, "#5B21B6", 1);
      v.seg([0, -1.35, 0], [0.3 * Math.cos(phi), -2.15, 0.3 * Math.sin(phi)], 0.15, "#5B21B6", 1);
      v.seg([0, -0.5, 0], [rc * 0.9 * Math.cos(phi), -0.52, rc * 0.9 * Math.sin(phi)], 0.1, "#5B21B6", 1);
      /* F1 : 3 α (gris) + 3 β (colorés par l'état) sur deux étages */
      var stateTxt = [];
      for (q = 0; q < 3; q++){
        var ab = Math.PI / 2 + q * TWO / 3 + 0.2, aa = ab + TWO / 6;
        var d = (((phi - ab) % TWO) + TWO) % TWO / TWO, st = d < 1 / 3 ? 0 : d < 2 / 3 ? 1 : 2;
        var colB = ["#16a34a", "#f59e0b", "#dc2626"][st];
        [-1.5, -2.0].forEach(function(y){ v.ball(0.62 * Math.cos(ab), y, 0.62 * Math.sin(ab), 0.4, colB); v.ball(0.62 * Math.cos(aa), y, 0.62 * Math.sin(aa), 0.4, "#9ca3af"); });
      }
      /* protons */
      bg.forEach(function(b){ b.x += (rnd() - 0.5) * 0.05; b.z += (rnd() - 0.5) * 0.05; b.y += (rnd() - 0.5) * 0.05; if (Math.abs(b.x) > 3) b.x *= 0.98; if (Math.abs(b.z) > 2.3) b.z *= 0.98; if (b.y > 0) { if (b.y < 0.9) b.y = 0.9; if (b.y > 3.2) b.y = 3.2; } else { if (b.y > -2.9) b.y = -2.9; if (b.y < -3.8) b.y = -3.8; }
        v.ball(b.x, b.y, b.z, 0.07, "#fb923c", 0.85); });
      parts.forEach(function(p){ var y = w >= 0 ? 1.4 - p.t * 2.5 : -1.1 + p.t * 2.5; if (p.t >= 0 && p.t <= 1) v.ball(ax + 0.02, y, 0.0, 0.1, "#fb923c"); });
      v.label("Espace intermembranaire : H⁺ nombreux", 0, 3.5, 0, pal.ink, 11);
      v.label("Matrice : peu de H⁺", 1.4, -3.9, 0, pal.ink, 11);
      v.flush();
      /* légende */
      [["#16a34a","β ouverte (libère ATP)"],["#f59e0b","β lâche (ADP + Pi)"],["#dc2626","β serrée (forme ATP)"]].forEach(function(l, i){
        c.ctx.fillStyle = l[0]; c.ctx.beginPath(); c.ctx.arc(10, c.H - 58 + i * 16, 5, 0, 6.3); c.ctx.fill(); S.draw.text(c, l[1], 20, c.H - 58 + i * 16, {size:10.5, align:"left", color:pal.ink}); });
      ro.set(0, S.fmt(nH, 1)); ro.set(1, S.fmt(thr, 0) + " mV"); ro.set(2, oli.value ? "bloqué" : w > 0.02 ? "synthèse" : w < -0.02 ? "hydrolyse" : "équilibre"); ro.set(3, S.fmt(nATP, 0));
      if (oli.value) info.set("Oligomycine : Fo est bloqué, l'anneau c ne tourne plus, le gradient de H⁺ n'est plus dissipé par l'ATP synthase.", "warn");
      else if (w > 0.02) info.set("Δp (" + dp.value + " mV) dépasse le seuil de " + S.fmt(thr, 0) + " mV : les protons font tourner le rotor, 1 ATP libéré à chaque tiers de tour (" + n + " H⁺ par tour).", "ok");
      else if (w < -0.02) info.set("Δp est sous le seuil (" + S.fmt(thr, 0) + " mV) : l'enzyme tourne à l'envers, hydrolyse l'ATP et pompe des H⁺ (vitesse réduite).", "bad");
      else info.set("Δp ≈ seuil : synthèse et hydrolyse s'équilibrent, pas de rotation nette.", "warn");
    }
    k.button("Tourner la vue : auto / manuel", function(){ v.auto = !v.auto; });
    k.draw(R);
    var lp = k.loop(function(dt){
      tt += dt; v.spin(dt); var w = omega(), step = Math.floor(phi / (TWO / 3));
      phi += w * dt; var st2 = Math.floor(phi / (TWO / 3)); nATP += st2 - step; if (nATP < 0) nATP = 0;
      emit += Math.abs(w) / TWO * (+csz.value) * dt;
      while (emit > 1){ emit -= 1; parts.push({t:0}); }
      parts.forEach(function(p){ p.t += dt * 1.5; }); parts = parts.filter(function(p){ return p.t < 1; });
      R();
    }); lp.play();
  }
});

})();
/* BIO3D-END:s_c06_atpsynthase.js */

/* BIO3D-BEGIN:s_c06_krebs.js */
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

/* <v8 ub-c06-vis-cycle-krebs> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la molécule en grand au centre du cycle, chaque carbone garde la couleur de son tour d'entrée ; les CO₂ sortis s'alignent dessous. Tout se déduit de f = nombre de réactions faites */
var M = D.M, H = 620;
SFA.sim({
  id:"ub-c06-vis-cycle-krebs", ch:"c06", tag:"Krebs · animé",
  titre:"Le cycle de Krebs animé : suis les carbones",
  resume:"La molécule se transforme au centre du cycle ; chaque carbone garde la couleur du tour où il est entré, et on voit lesquels sortent en CO₂.",
  but:"Attrape l'anneau bleu et fais-le tourner autour du cycle, ou clique un intermédiaire : la molécule se transforme, les CO₂ sortent. Coupe l'O₂, ajoute du malonate, augmente la charge énergétique, et regarde d'où viennent réellement les CO₂.",
  aRetenir:"Un tour : acétyl-CoA (C₂) + oxaloacétate (C₄) → citrate (C₆) ; 2 décarboxylations (isocitrate DH et α-cétoglutarate DH) libèrent 2 CO₂ ; on récolte 3 NADH, 1 FADH₂ (succinate DH, complexe II) et 1 GTP/ATP, et l'oxaloacétate est régénéré. Par glucose (2 acétyl-CoA) : 2 tours, soit 6 NADH, 2 FADH₂, 2 GTP, 4 CO₂. Le cycle n'utilise pas O₂ directement, mais dépend de lui pour régénérer NAD⁺ et FAD.",
  piege:"Les 2 CO₂ d'un tour ne proviennent pas des 2 carbones de l'acétyl-CoA qui vient d'entrer, mais de carbones entrés plus tôt (ceux de l'oxaloacétate) : regarde les couleurs. Et sans O₂, le cycle s'arrête, même si aucune de ses réactions ne consomme O₂ : il n'y a plus de NAD⁺. Le modèle donne au cycle un réservoir de NAD⁺ limité (5) et de FAD (2) pour rendre ce blocage visible vite ; une vraie cellule en a plus.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 30, T0 = 0, G = {}, f = 0, cible = null, drag = false, nad = 0, fad = 0, blk = "", wake = 3;
    var spd = k.slider("Vitesse", 0.3, 3, 0.1, 1.2, "×", stop), chg = k.slider("Charge énergétique (ATP, NADH élevés)", 0, 100, 5, 0, "%", stop);
    var o2 = k.toggle("O₂ présent (chaîne respiratoire active)", true, stop), mal = k.toggle("Malonate (inhibe la succinate déshydrogénase)", false, stop), auto = k.toggle("Animation automatique", true, stop);
    k.button("Étape suivante", function(){ stop(); auto.set(false); cible = Math.floor(f + 1e-6) + 1; }, true); k.button("Remettre à zéro", function(){ stop(); f = 0; nad = fad = 0; cible = null; });
    var demo = D.demo(k, function(){ o2.set(true); mal.set(false); chg.set(0); auto.set(true); nad = fad = 0; cible = null; drive(0); }), ro = k.readouts(["Tours", "NADH", "FADH₂", "GTP", "CO₂", "ATP équiv."]), nt = D.note(k);
    function stop(){ demo.stop(); wake = 3; }
    function va(t, P){ var i, r = P[0][1]; for (i = 1; i < P.length; i++) if (t > P[i - 1][0]) r = D.lerp(P[i - 1][1], P[i][1], D.u(t, P[i - 1][0], P[i][0])); return r; }
    function drive(t){ f = va(t, [[3.5, 0], [5.3, 1], [5.9, 1], [6.9, 2], [7.4, 2], [9.2, 3], [10.6, 3], [12.4, 4], [13.6, 4], [14.6, 5], [15, 5], [15.9, 6], [16.2, 6], [17.1, 7], [17.4, 7], [18.6, 8], [20.3, 8], [21.5, 9], [21.7, 9], [22.5, 10], [22.7, 10], [24.3, 11], [25.2, 11], [26.9, 12]]); }
    var TI = [[0, "2 carbones entrent : ressortent-ils ?", ""],
      [3.4, [["Il entre "], ["2 carbones", "BL"]], ["l'acétyl-CoA se fixe sur l'oxaloacétate : 2 + 4 = 6", "sur l'oxaloacétate : 2 + 4 = 6"]],
      [8.5, [["1^{er} CO_{2} : "], ["un ancien carbone", "RO"]], ["ce carbone était déjà dans l'oxaloacétate"]],
      [11.7, [["2^{e} CO_{2} : "], ["encore un ancien", "RO"]], ["les 2 carbones bleus sont toujours là"]],
      [14.8, [["Les 2 "], ["nouveaux", "BL"], [" restent"]], ["récolte d'un tour : 3 NADH, 1 FADH_{2}, 1 GTP", "un tour : 3 NADH, 1 FADH_{2}, 1 GTP"]],
      [20.2, [["Tour 2 : "], ["2 autres", "OR"], [" entrent"]], ["et cette fois, un carbone bleu va sortir", "cette fois, un carbone bleu va sortir"]],
      [24.4, [["Oui, mais "], ["à un tour suivant", "RO"]], ["le CO_{2} sort toujours de carbones entrés plus tôt", "le CO_{2} vient de carbones entrés plus tôt"]]];
    /* ---- chimie : carbones a1 (carbonyle de l'acétyle), a2 (méthyle), o1 à o4 (oxaloacétate) ; lettres du haut vers le bas ; l'atome suivi garde sa place réelle ---- */
    var NOM = ["oxaloacétate", "citrate", "isocitrate", "α-cétoglutarate", "succinyl-CoA", "succinate", "fumarate", "malate"], NC = [4, 6, 6, 5, 4, 4, 4, 4];
    var ENZ = ["citrate synthase", "aconitase", "isocitrate déshydrogénase", "α-cétoglutarate déshydrogénase", "succinyl-CoA synthétase", "succinate déshydrogénase", "fumarase", "malate déshydrogénase"];
    var FAIT = ["l'acétyl-CoA apporte 2 carbones", "le groupe OH change de place", "un CO_{2} part, un NADH se forme", "un CO_{2} part, un NADH se forme", "un GTP se forme (≈ 1 ATP)", "un FADH_{2} se forme", "une molécule d'eau s'ajoute", "un NADH se forme, l'oxaloacétate est de retour"];
    var CX = "OO⁻", AX = 1.35;
    function lay(s, fl){ var q = ["a1", "a2", "o2", "o3"], z = fl ? q.slice().reverse() : q, C = {}, B = [];
      function ch(L, y0, id){ L.forEach(function(d, i){ C[id[i]] = [0, y0 + i, d]; if (i) B.push([id[i - 1], id[i], 1]); }); }
      if (s === 0){ ch([[["r", CX]], [["R", "O", 2]], [["r", "H₂"]], [["r", CX]]], -1.5, ["o1", "o2", "o3", "o4"]); C.a1 = [-AX, -1.1, [["U", "S–CoA", 1], ["L", "O", 2]]]; C.a2 = [-AX, -0.1, [["l", "H₃"]]]; B.push(["a1", "a2", 1]); }
      if (s === 1 || s === 2){ ch([[["r", CX]], [["r", "H₂"]], s === 1 ? [["L", "HO", 1]] : [["L", "H", 1]], s === 1 ? [["r", "H₂"]] : [["L", "HO", 1], ["r", "H"]], [["r", CX]]], -2, ["a1", "a2", "o2", "o3", "o4"]); C.o1 = [1, 0, [["r", CX]]]; B.push(["o2", "o1", 1]); }
      if (s === 3) ch([[["r", CX]], [["r", "H₂"]], [["r", "H₂"]], [["R", "O", 2]], [["r", CX]]], -2, ["a1", "a2", "o2", "o3", "o4"]);
      if (s === 4) ch([[["r", CX]], [["r", "H₂"]], [["r", "H₂"]], [["L", "O", 2], ["R", "S–CoA", 1]]], -1.5, q);
      if (s === 5) ch([[["r", CX]], [["r", "H₂"]], [["r", "H₂"]], [["r", CX]]], -1.5, q);
      if (s === 6){ ch([[["r", CX]], [["r", "H"]], [["r", "H"]], [["r", CX]]], -1.5, z); B[1][2] = 2; }
      if (s === 7) ch([[["r", CX]], [["L", "HO", 1], ["r", "H"]], [["r", "H₂"]], [["r", CX]]], -1.5, z);
      if (s === 8) ch([[["r", CX]], [["R", "O", 2]], [["r", "H₂"]], [["r", CX]]], -1.5, z);
      return {C:C, B:B}; }
    function flip(n){ return n % 2 === 0; }   /* succinate et fumarate sont symétriques : un tour sur deux, la molécule se retourne */
    /* origine des 4 carbones de l'oxaloacétate au début du tour n, et des CO₂ du tour n */
    var OA = [[0, 0, 0, 0]], CO = []; function tour(n){ while (OA.length < n + 1){ var m = OA.length, o = OA[m - 1], r = [m, m, o[1], o[2]]; CO.push(o[0], o[3]); OA.push(flip(m) ? r.reverse() : r); } return OA[n - 1]; }
    function teinte(n){ return n === 0 ? "EN" : ["BL", "OR", "VE", "#8a4fd0", "#b5377e", "#0e8a9a"][(n - 1) % 6]; }
    function nb(x, L){ var n = Math.floor(x + 1e-6), q = Math.floor(n / 8), r = n % 8; return q * L.length + L.filter(function(z){ return z < r; }).length; }
    function bloque(){ var s = Math.floor(f + 1e-6) % 8; if (demo.on || f - Math.floor(f + 1e-6) > 0.02) return ""; if (s === 5 && mal.value) return "malonate"; if ((s === 2 || s === 3 || s === 7) && nad >= 5) return "nad"; if (s === 5 && fad >= 2) return "fad"; return ""; }
    /* avance de x réactions ; s'arrête sur une réaction bloquée */
    function avance(x){ var n; while (x > 1e-9){ if (bloque()) return false; n = Math.floor(f + 1e-6) + 1; if (f + x < n - 1e-9){ f += x; return true; } x -= n - f; f = n; var s = (n - 1) % 8; if (s === 2 || s === 3 || s === 7) nad++; if (s === 5) fad++; } return true; }
    /* ---- gestes ---- */
    c.pointer(function(ty, q){ var p = V.pt(q), g = G.r; if (!g) return; wake = 3; var th = Math.atan2((p.y - g[1]) / g[3], (p.x - g[0]) / g[2]) / (Math.PI / 4) + 2, d = Math.hypot(p.x - G.j[0], p.y - G.j[1]) < 27, st = -1; (G.s || []).forEach(function(z, i){ if (Math.hypot(p.x - z[0], p.y - z[1]) < 23 || (Math.abs(p.x - z[0]) < 42 && Math.abs(p.y - z[2]) < 11)) st = i; });
      if (ty === "move"){ c.cv.style.cursor = d ? "grab" : st >= 0 ? "pointer" : "default"; return; } if (ty === "down"){ if (d){ stop(); auto.set(false); cible = null; drag = true; } else if (st >= 0){ stop(); auto.set(false); var r = (st - f % 8 + 8) % 8; cible = Math.round(f + (r < 0.01 ? 0 : r)); } }
      if (ty === "drag" && drag){ var dl = ((th - f % 8 + 20) % 8) - 4; if (dl > 0) avance(Math.min(dl, 2)); else f = Math.max(0, f + Math.max(dl, -2)); } if (ty === "up") drag = false; if (ty !== "move") k.redraw(); });
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), n0 = Math.floor(f + 1e-6), s = n0 % 8, p0 = Math.max(0, f - n0), p = D.ease(p0), T = Math.floor(n0 / 8) + 1, o = tour(T), i; tour(T + 1); blk = bloque();
      var col = {a1:T, a2:T, o1:o[0], o2:o[1], o3:o[2], o4:o[3]};
      M.page(ctx, W, H); if (on) M.head(ctx, W, h[1], h[2] || null, D.u(t, h[0], h[0] + 0.3)); else if (blk) M.head(ctx, W, [["Bloqué : "], [blk === "malonate" ? "malonate" : blk === "nad" ? "NAD⁺ épuisé" : "FAD épuisé", "RO"]], blk === "malonate" ? ["il prend la place du succinate sur l'enzyme"] : ["sans O_{2}, les transporteurs restent chargés", "sans O_{2}, ils restent chargés"]); else M.head(ctx, W, [["Tour " + T + " : ", "GR"], [ENZ[s]]], FAIT[s]);
      /* nombre de carbones, étape par étape */
      var e = s + (p0 > 0.6 ? 1 : 0), pl = M.pale(ctx, "EN", 0.72); function E(txt, a, cc){ return [txt, a ? cc || "EN" : pl]; }
      M.eq(ctx, [E("C_{2}", 1, teinte(T)), E(" + C_{4}", 1), E("  →  C_{6}", e >= 1), E("  →  C_{5}", e >= 3), E("  →  C_{4}", e >= 4)], W / 2, 101, {s:mob ? 27 : 31, mx:W - 40});
      /* cycle */
      var cx = W / 2, cy = 318, rx = Math.min(W / 2 - 60, 215), ry = 163, P = function(z, k){ var a = -Math.PI / 2 + z * Math.PI / 4; return [cx + (rx + (k || 0)) * Math.cos(a), cy + (ry + (k || 0)) * Math.sin(a)]; }; G.r = [cx, cy, rx, ry]; G.s = [];
      function arcs(a, b, cc, w, fl){ var Z = [], j, m = Math.max(2, Math.ceil((b - a) * 14)); for (j = 0; j <= m; j++) Z.push(P(a + (b - a) * j / m)); M.line(ctx, Z, cc, w); if (fl) M.fl(ctx, Z[m - 1][0], Z[m - 1][1], Z[m][0], Z[m][1], cc, w, 9); }
      for (i = 0; i < 8; i++){ var gp = 22 / (Math.hypot(rx * Math.cos(i * Math.PI / 4), ry * Math.sin(i * Math.PI / 4)) * Math.PI / 4), g2 = 24 / (Math.hypot(rx * Math.cos((i + 1) * Math.PI / 4), ry * Math.sin((i + 1) * Math.PI / 4)) * Math.PI / 4), dn = i < s; arcs(i + gp, i + 1 - g2, dn ? "EN" : M.pale(ctx, "EN", 0.62), dn ? 2 : 1.5, 1); }
      if (p0 > 0.03) arcs(s + 0.17, s + Math.max(0.19, Math.min(p, 1)), "BL", 3);
      /* ce qui entre et ce qui sort, près de chaque flèche */
      var PR = [["+ acétyl-CoA", teinte(T)], null, ["NADH", "VE", "CO_{2}"], ["NADH", "VE", "CO_{2}"], ["GTP", "VE"], ["FADH_{2}", "VE"], ["+ H_{2}O", "GR"], ["NADH", "VE"]], ps = mob ? 13.5 : 15.5;
      PR.forEach(function(q, j){ if (!q) return; var z = P(j + 0.5, 16), al = Math.cos(-Math.PI / 2 + (j + 0.5) * Math.PI / 4) > 0 ? "left" : "right", a = j < s || (j === s && p0 > 0.45), C0 = a || (j === s && p0 > 0.05) ? q[1] : M.pale(ctx, "GR", 0.35), xx = z[0], yy = z[1] + (z[1] < cy - 90 ? -7 : z[1] > cy + 90 ? 7 : 0), w1 = M.w(ctx, q[0], ps); if (al === "left") xx = Math.min(xx, W - 8 - w1); else xx = Math.max(xx, 8 + w1); M.T(ctx, q[0], xx, yy - (q[2] && j === 2 ? 9 : 0), {s:ps, c:C0, a:al}); if (q[2]) M.T(ctx, j === 2 ? q[2] : ", " + q[2], j === 2 ? xx : xx + w1, yy + (j === 2 ? 9 : 0), {s:ps, c:a ? "EN" : M.pale(ctx, "GR", 0.35), a:"left"}); });
      /* étapes : nombre de carbones dans un cercle, nom dessous */
      var ju = P(f); G.j = ju; M.poi(ctx, ju[0], ju[1], "BL", 19 - 11 * Math.sin(Math.PI * p0), on ? null : T0);
      for (i = 0; i < 8; i++){ var z = P(i), act = p0 < 0.5 ? i === s : i === (s + 1) % 8, yn = z[1] + (i === 0 ? -25 : i === 4 ? 25 : i === 2 || i === 6 ? 25 : 0), cs = act ? (mob ? 14 : 16.5) : (mob ? 13.5 : 15.5), cn = act ? "EN" : "GR", sb = act ? "b" : "", dr = i === 1 || i === 3, al = i % 4 === 0 ? "center" : dr || i === 6 ? "left" : "right", xn = z[0] + (i % 4 === 0 ? 0 : dr ? 21 : i === 6 ? 17 : i === 2 ? -17 : -21); M.cercle(ctx, z[0], z[1], 15, act ? "BL" : "GR", act ? 1 : 1.3, true); M.T(ctx, "C_{" + NC[i] + "}", z[0], z[1] + 0.5, {s:16, a:"center", c:act ? "BL" : "GR"}); G.s.push([z[0], z[1], i === 0 || i === 4 ? yn : -99]); (i === 3 ? ["α-céto-", "glutarate"] : [NOM[i]]).forEach(function(l, j, LL){ M.T(ctx, l, xn, yn + (LL.length > 1 ? (j - 0.5) * cs * 1.05 : 0), {s:cs, st:sb, a:al, c:cn}); }); }
      /* ---- la molécule, en grand ---- */
      AX = mob ? 1.2 : 1.35; var U = mob ? 44 : 53, R = mob ? 13.5 : 16.5, fs = mob ? 15.5 : 18.5, A = lay(s, flip(T)), B = lay(s === 7 ? 8 : s + 1, flip(T)), X0 = cx - (s === 0 ? D.lerp(mob ? 0 : -20, mob ? 16 : 14, p) : s === 1 ? (mob ? 16 : 14) : s === 2 ? D.lerp(mob ? 16 : 14, 0, p) : s === 7 ? D.lerp(0, mob ? 0 : -20, p) : 0), Y0 = cy, pos = {}, rot = s === 5 && flip(T);
      var ids = ["a1", "a2", "o1", "o2", "o3", "o4"], fly = s === 2 ? "o1" : s === 3 ? "o4" : null, app = on ? D.ease(D.u(t, 0.1, 2.6)) : 1; ids.forEach(function(d){ var a = A.C[d], b = B.C[d]; if (!a && !b) return; if (!b) b = a; if (!a) a = b; var x = D.lerp(a[0], b[0], p), y = D.lerp(a[1], b[1], p); if (s === 0 && d === "o1") x += Math.sin(Math.PI * p) * 0.55; if (rot){ var an = Math.PI * p; x = a[1] * -Math.sin(an) * 0.9; y = a[1] * Math.cos(an); } if (s === 0 && (d === "a1" || d === "a2") && T === 1 && p0 === 0) { x -= (1 - app) * 0.12; y += Math.sin(T0 * 2.4) * 0.07 * app; } pos[d] = [X0 + x * U, Y0 + y * U]; });
      function bond(a, b, n, al){ if (al <= 0.02 || !a || !b) return; var L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; if (L < R * 2) return; ctx.save(); ctx.globalAlpha *= al; (n === 2 ? [-3, 3] : [0]).forEach(function(d){ M.line(ctx, [[a[0] + ux * R - uy * d, a[1] + uy * R + ux * d], [b[0] - ux * R - uy * d, b[1] - uy * R + ux * d]], "EN", 1.9); }); ctx.restore(); }
      function key(b){ return b[0] < b[1] ? b[0] + b[1] + b[2] : b[1] + b[0] + b[2]; } var kA = A.B.map(key), kB = B.B.map(key); A.B.forEach(function(b){ bond(pos[b[0]], pos[b[1]], b[2], fly && p0 > 0 && (b[0] === fly || b[1] === fly) ? 0 : kB.indexOf(key(b)) >= 0 ? 1 : 1 - p * 3); }); B.B.forEach(function(b){ if (kA.indexOf(key(b)) < 0) bond(pos[b[0]], pos[b[1]], b[2], p * 3 - 2); });
      function sub(q, z, al){ if (al <= 0.02) return; ctx.save(); ctx.globalAlpha *= al; var d = z[0], g = d === "L" || d === "l" ? -1 : 1, l = d === "r" || d === "l" ? 0 : 11; if (d === "U"){ M.line(ctx, [[q[0], q[1] - R], [q[0], q[1] - R - 9]], "EN", 1.9); M.T(ctx, z[1], q[0], q[1] - R - 18, {s:fs - 1, a:"center"}); } else { if (l) (z[2] === 2 ? [-3, 3] : [0]).forEach(function(e){ M.line(ctx, [[q[0] + g * R, q[1] + e], [q[0] + g * (R + l), q[1] + e]], "EN", 1.9); }); M.T(ctx, z[1], q[0] + g * (R + l + 2.5), q[1], {s:fs, a:g > 0 ? "left" : "right"}); } ctx.restore(); }
      ids.forEach(function(d){ var q = pos[d], a = A.C[d], b = B.C[d]; if (!q) return; var sa = a ? a[2] : [], sb = b ? b[2] : [], K = sb.map(String), J = sa.map(String); sa.forEach(function(z){ sub(q, z, d === fly && p0 > 0 ? 0 : b && K.indexOf(String(z)) >= 0 && !rot ? 1 : 1 - p * 3); }); if (d !== fly) sb.forEach(function(z){ if (J.indexOf(String(z)) < 0 || rot) sub(q, z, p * 3 - 2); }); });
      function carb(q, n, al, r){ ctx.save(); ctx.globalAlpha *= al; var k0 = teinte(n); r = r || R; M.cercle(ctx, q[0], q[1], r, k0, 1.9, n ? k0 : true); M.T(ctx, "C", q[0], q[1] + 0.5, {s:r * 1.28, a:"center", c:n ? "FD" : "EN", st:"b"}); ctx.restore(); }
      ids.forEach(function(d){ if (pos[d] && d !== fly) carb(pos[d], col[d], 1); });
      /* au retour de l'oxaloacétate, un nouvel acétyl-CoA arrive */
      if (s === 7 && p > 0.5){ var N = lay(0), al7 = p * 2 - 1, n1 = [X0 - AX * U - (1 - al7) * 14, Y0 - 1.1 * U], n2 = [n1[0], Y0 - 0.1 * U]; bond(n1, n2, 1, al7); N.C.a1[2].forEach(function(z){ sub(n1, z, al7); }); N.C.a2[2].forEach(function(z){ sub(n2, z, al7); }); carb(n1, T + 1, al7); carb(n2, T + 1, al7); }
      /* ---- CO₂ sortis, avec le tour d'entrée de leur carbone ---- */
      var yr = 540, rc = mob ? 11.5 : 13.5, pasx = Math.min(104, (W - 28) / 4), x00 = W / 2 - 2 * pasx, ba = T < 3 ? 0 : 2 * (T - 3) + 2 * (s === 0 ? p : 1), nc = nb(f, [2, 3]);
      function slot(j){ return [x00 + pasx * (j - ba + 0.5), yr]; }
      function dio(q, n, al, r, kO){ if (al <= 0.02) return; var l = r * 2.02; ctx.save(); ctx.globalAlpha *= al; [-1, 1].forEach(function(g){ [-2.5, 2.5].forEach(function(e){ M.line(ctx, [[q[0] + g * r, q[1] + e], [q[0] + g * (l + 2), q[1] + e]], "EN", 1.5); }); M.T(ctx, "O", q[0] + g * (l + 8), q[1] + 0.5, {s:r * 1.3, a:"center"}); }); ctx.restore(); carb(q, n, al, r); }
      for (i = Math.max(0, Math.floor(ba)); i < nc; i++){ var q = slot(i), aj = D.clamp(1 + 2 * (i - ba), 0, 1); if (i < ba + 4) { dio(q, CO[i], aj, rc); } }
      for (i = 0; i < 4; i++){ var j0 = Math.ceil(ba) + i, q5 = slot(j0); if (i % 2 === 0 && j0 - ba < 3.2 && Math.abs(ba - Math.round(ba)) < 0.01) M.T(ctx, "CO_{2} du tour " + (j0 / 2 + 1), (q5[0] + slot(j0 + 1)[0]) / 2, yr + 22, {s:mob ? 14 : 15, c:"GR", a:"center", st:"i"}); if (j0 >= nc && Math.abs(ba - Math.round(ba)) < 0.01) M.cercle(ctx, q5[0], q5[1], rc, "CL", 1.2); }
      /* le CO₂ se détache à côté de la molécule, puis prend place dans la rangée */
      if (fly && p0 > 0){ var p1 = pos[fly], tg = s === 2 ? [cx + (mob ? 60 : 92), cy - (mob ? 62 : 74)] : [cx + (mob ? 20 : 26), cy + (mob ? 108 : 122)], u = D.ease(D.u(p, 0, 0.42)); dio([D.lerp(p1[0], tg[0], u), D.lerp(p1[1], tg[1], u)], CO[nc], 1 - D.u(p, 0.62, 0.82), rc); dio(slot(nc), CO[nc], D.u(p, 0.66, 0.9), rc); } else if (fly) carb(pos[fly], col[fly], 1);
      /* récolte d'énergie */
      var a1 = nb(f, [2, 3, 7]), a2 = nb(f, [5]), a3 = nb(f, [4]), atp = 2.5 * a1 + 1.5 * a2 + a3, re = ["récolte : ", [a1 + " NADH", "VE"], " + ", [a2 + " FADH_{2}", "VE"], " + ", [a3 + " GTP", "VE"]]; if (!mob || atp < 100) re.push("  ≈ " + D.nz(atp, 1) + " ATP"); M.eq(ctx, re, W / 2, 583, {s:mob ? 15.5 : 18, mx:W - 36});
      /* légende : couleur = tour d'entrée */
      var V0 = {}; Object.keys(pos).forEach(function(d){ V0[col[d]] = 1; }); for (i = Math.max(0, Math.round(ba)); i < nc; i++) V0[CO[i]] = 1; var LG = Object.keys(V0).map(Number).sort(function(a, b){ return a - b; }), lt = LG.map(function(n){ return n ? "entré au tour " + n : "déjà là"; }), ls = mob ? 13.5 : 15; if (lt.length > 3) lt = LG.map(function(n){ return n ? "tour " + n : "départ"; }); var gl = lt.length > 3 ? 7 : 16, tw = lt.reduce(function(a, z){ return a + M.w(ctx, z, ls, "i") + 16 + gl; }, -gl), xx = W / 2 - tw / 2; lt.forEach(function(z, j){ var k0 = teinte(LG[j]); M.cercle(ctx, xx + 6, 606, 5.5, k0, 1.6, LG[j] ? k0 : true); xx += 16 + M.T(ctx, z, xx + 16, 606, {s:ls, st:"i", c:k0}) + gl; });
      V.end();
      ro.set(0, Math.floor(f / 8 + 1e-6)); ro.set(1, a1); ro.set(2, a2); ro.set(3, a3); ro.set(4, nc); ro.set(5, D.nz(atp, 1));
      nt(blk === "malonate" ? "Bloqué : le malonate est un inhibiteur compétitif de la succinate déshydrogénase. Le succinate s'accumule, le cycle s'arrête ici." : blk === "nad" ? "Bloqué : sans O₂, la chaîne respiratoire ne réoxyde plus le NADH. Il n'y a plus de NAD⁺ : la déshydrogénase attend." : blk === "fad" ? "Bloqué : sans O₂, le FADH₂ n'est pas réoxydé, il n'y a plus de FAD." : chg.value > 0 && !on ? "Charge énergétique élevée : l'ATP et le NADH freinent l'isocitrate déshydrogénase et l'α-cétoglutarate déshydrogénase (réactions 3 et 4), le cycle ralentit." : "Le carbone qui sort en premier est le COO⁻ porté par le côté de l'isocitrate, le second celui du bas de l'α-cétoglutarate : deux carbones de l'oxaloacétate. Le succinate est symétrique : en vrai, une molécule sur deux se retourne, au hasard ; ici, on la retourne un tour sur deux. 1 NADH ≈ 2,5 ATP, 1 FADH₂ ≈ 1,5 ATP.", blk ? "bad" : ""); }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { if (o2.value){ nad = Math.max(0, nad - dt * 3); fad = Math.max(0, fad - dt * 3); } var s = Math.floor(f + 1e-6) % 8, v = spd.value / 1.1 * (s === 2 || s === 3 ? 1 - 0.88 * chg.value / 100 : 1); if (cible != null){ var r = cible - f; if (r < 1e-6){ f = cible; cible = null; } else if (!avance(Math.min(r, dt * 1.6))) cible = null; } else if (auto.value && !drag) avance(dt * v); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c06-vis-cycle-krebs> */

})();
/* BIO3D-END:s_c06_krebs.js */
