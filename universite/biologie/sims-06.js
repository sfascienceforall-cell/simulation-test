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
SFA.sim({
  id:"ub-c06-bilan-glucose", ch:"c06", tag:"Bilan",
  titre:"Bilan ATP d'une molécule de glucose",
  resume:"Suis une molécule de glucose du cytosol à la chaîne respiratoire : chaque NADH, FADH₂ et ATP apparaît à sa place et remplit le compteur.",
  but:"Regarde l'oxydation d'un glucose : glycolyse, pyruvate déshydrogénase, cycle de Krebs puis chaîne respiratoire. Touche la navette (sur la membrane mitochondriale) ou choisis-la, règle les rendements par coenzyme et relève les défis du bilan.",
  aRetenir:"Par glucose : 4 ATP (ou GTP) de phosphorylation au niveau du substrat (2 nets en glycolyse + 2 au cycle de Krebs), 10 NADH et 2 FADH₂. Avec 2,5 ATP/NADH et 1,5 ATP/FADH₂ : 4 + 25 + 3 = 32 ATP (navette malate-aspartate) ; avec la navette glycérol-phosphate, les 2 NADH cytosoliques ne valent plus que 1,5 : 30 ATP. Les anciennes valeurs 3 et 2 donnaient 36 à 38.",
  piege:"Les 2 NADH de la glycolyse sont cytosoliques : ils ne traversent pas la membrane interne, leur rendement dépend de la navette. Et le carbone : 2 CO₂ viennent de la pyruvate déshydrogénase, 4 du cycle de Krebs, 0 de la chaîne respiratoire (l'O₂ finit en H₂O).",
  build:function(k,S){
    var c = k.canvas(480), pal = P(S), tl = 0, playing = true, di = 0, geo = null;
    c.cv.style.touchAction = "manipulation";
    var nav = k.seg("Navette des NADH cytosoliques", [["ma","Malate-aspartate"],["gp","Glycérol-phosphate"]], "ma");
    var pn = k.slider("ATP par NADH (matrice)", 1.5, 3, 0.1, 2.5, "");
    var pf = k.slider("ATP par FADH₂", 1, 2, 0.1, 1.5, "");
    k.button("▶ Rejouer l'oxydation", function(){ tl = 0; playing = true; }, true);
    k.button("Défi suivant", function(){ di = (di + 1) % DEF.length; });
    var ro = k.readouts(["ATP substrat", "ATP oxydatif", "Total / glucose", "CO₂ libérés"]);
    var note = k.note("", "");
    var DEF = [
      {t:"retrouve le bilan « historique » des anciens manuels : 38 ATP par glucose.", ok:function(T){ return Math.abs(T - 38) < 0.05; }, sol:"3 ATP par NADH, 2 par FADH₂ et navette malate-aspartate : 4 + 10 × 3 + 2 × 2 = 38."},
      {t:"avec les rendements actuels (2,5 et 1,5), obtiens 30 ATP.", ok:function(T, n, f){ return Math.abs(T - 30) < 0.05 && Math.abs(n - 2.5) < 0.01 && Math.abs(f - 1.5) < 0.01; }, sol:"Navette glycérol-phosphate : les 2 NADH cytosoliques cèdent leurs électrons au FAD (1,5 ATP chacun) : 4 + 3 + 20 + 3 = 30."},
      {t:"navette malate-aspartate et 1,5 ATP par FADH₂ : quel rendement par NADH donne 34 ATP ?", ok:function(T, n, f, g){ return !g && Math.abs(f - 1.5) < 0.01 && Math.abs(T - 34) < 0.05; }, sol:"4 + 10n + 3 = 34 ⇒ n = 2,7 ATP par NADH."}
    ];
    c.pointer(function(t, p){ if (t === "down" && geo && Math.hypot(p.x - geo.sx, p.y - geo.sy) < 22){ nav.set(nav.value === "ma" ? "gp" : "ma"); k.redraw(); } });
    function render(dt){
      var ctx = c.ctx, W = c.W, H = c.H, n = pn.value, f = pf.value, gp = nav.value === "gp";
      if (playing){ tl += (dt || 0); if (tl > 9.5){ tl = 9.5; playing = false; } }
      c.clear();
      var cyt = gp ? 2 * f : 2 * n, items = [["Substrat (glycolyse 2 + Krebs 2)", 4, pal.amber, 0], ["NADH glycolyse (×2)", cyt, pal.teal, 1], ["NADH pyruvate DH (×2)", 2 * n, pal.acc, 2], ["NADH Krebs (×6)", 6 * n, pal.violet, 3], ["FADH₂ Krebs (×2)", 2 * f, pal.green, 4]];
      var tot = 0; items.forEach(function(it){ tot += it[1]; });
      /* ---- cellule ---- */
      var top = 318;
      ctx.fillStyle = "#f4f8ee"; S.draw.rrect(c, 2, 2, W - 4, top - 6, 14); ctx.fill(); ctx.strokeStyle = "#9cc08a"; ctx.lineWidth = 2; ctx.stroke();
      S.draw.text(c, "cytosol", 10, 14, {size:10, align:"left", color:"#5c7d4c"});
      var gx = Math.max(46, W * 0.14), mx = Math.max(gx + 44, W * 0.3), my = 40, mw = W - mx - 10, mh = top - my - 14;
      mito(c, mx, my, mw, mh);
      S.draw.text(c, "mitochondrie (matrice)", mx + mw / 2, my + 14, {size:10, color:"#9a4d17"});
      /* glycolyse */
      var gY0 = 30, gY1 = 170;
      S.draw.line(c, gx, gY0 + 10, gx, gY1 - 10, "#b8c7aa", 3);
      S.draw.text(c, "glycolyse", gx, gY1 + 34, {size:9.5, color:"#5c7d4c"});
      var pdh = [mx + mw * 0.2, my + 52], kr = [mx + mw * 0.58, my + mh * 0.42], kR = Math.min(38, mw * 0.18), ch = [mx + 18, my + mh - 18], syn = [mx + mw - 26, my + mh - 18];
      /* chaîne respiratoire sur la membrane interne (bas) */
      ctx.fillStyle = "#f2e3b8"; ctx.fillRect(mx + 8, my + mh - 30, mw - 16, 14);
      ["I", "II", "III", "IV"].forEach(function(lab, i){ var x = mx + 22 + i * (mw - 80) / 4; ctx.fillStyle = [pal.violet, pal.green, pal.acc, pal.teal][i]; S.draw.rrect(c, x, my + mh - 36, 20, 26, 5); ctx.fill(); S.draw.text(c, lab, x + 10, my + mh - 23, {size:9, color:"#fff"}); });
      ctx.fillStyle = "#24775a"; S.draw.rrect(c, syn[0] - 9, my + mh - 40, 18, 32, 6); ctx.fill(); S.draw.text(c, "ATP synthase", syn[0] - 4, my + mh - 50, {size:9, color:pal.green, align:"right"});
      /* cycle de Krebs */
      var spin = tl > 3.8 && tl < 6.2 ? (tl - 3.8) * 3 : 0;
      ctx.save(); ctx.strokeStyle = "#c46a2b"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(kr[0], kr[1], kR, 0, 6.2832); ctx.stroke();
      for (var q = 0; q < 8; q++){ var a = spin + q * 0.785; S.draw.dot(c, kr[0] + Math.cos(a) * kR, kr[1] + Math.sin(a) * kR, 2.6, "#c46a2b"); } ctx.restore();
      S.draw.text(c, "cycle de", kr[0], kr[1] - 6, {size:9.5, color:"#9a4d17"}); S.draw.text(c, "Krebs", kr[0], kr[1] + 7, {size:9.5, color:"#9a4d17"});
      S.draw.text(c, "PDH", pdh[0], pdh[1] - 16, {size:9.5, color:"#9a4d17"});
      /* navette (cliquable) */
      var sx = mx, sy = 230; S.draw.dot(c, sx, sy, 9, gp ? pal.green : pal.teal); S.draw.text(c, gp ? "G3P" : "M-A", sx, sy + 18, {size:9, color:pal.ink}); S.draw.text(c, "navette ↻", sx - 12, sy - 15, {size:9, color:pal.grey, align:"right"});
      geo = {sx:sx, sy:sy};
      /* ---- jetons selon la ligne du temps ---- */
      var t = tl;
      if (t < 2.0){ var u0 = ease(t / 0.8), yG = gY0 + (gY1 - 40 - gY0) * ease((t - 0.8) / 1.2); tok(c, S, gx, t < 0.8 ? 10 + 30 * u0 : yG, "glucose C₆", "#7a5c2e"); }
      if (t >= 1.6 && t < 3.2){ for (var i = 0; i < 2; i++){ var u = ease((t - 2.0) / 1.0), p = along([[gx, gY1 - 30 + i * 18], [gx + 10, gY1 + i * 18 - 12], [pdh[0], pdh[1] + (i ? 10 : -10)]], u); tok(c, S, p[0], p[1], "pyruvate", "#8a6a3a", 1, 8.5); } }
      if (t >= 1.7 && t < 3.6){ for (i = 0; i < 2; i++){ var u2 = ease((t - 1.7) / 1.6), p2 = along([[gx, 120 + i * 14], [sx - 20, sy + (i ? 8 : -8)], [sx + 30, sy + (i ? 8 : -8)], [ch[0] + 10, my + mh - 46]], u2); tok(c, S, p2[0], p2[1], u2 > 0.6 && gp ? "FADH₂" : "NADH", u2 > 0.6 && gp ? pal.green : pal.teal, 1, 8.5); } }
      if (t >= 1.7){ for (i = 0; i < 2; i++){ var u3 = ease((t - 1.7) / 0.9); tok(c, S, gx - (gx - 22) * u3, 210 + i * 18 - (1 - u3) * 90, "ATP", pal.amber, t > 9 ? 0.4 : 1, 8.5); } }
      if (t >= 3.2 && t < 4.4){ for (i = 0; i < 2; i++){ var u4 = ease((t - 3.2) / 1.2), p4 = along([pdh, [kr[0] - kR, kr[1] - (i ? 0 : 12)]], u4); tok(c, S, p4[0], p4[1], "acétyl-CoA", "#8a6a3a", 1, 8); } }
      function puff(t0, n2, txt, col, from, to, sz){ if (t < t0) return; for (var j = 0; j < n2; j++){ var uu = ease((t - t0 - j * 0.12) / 1.3); if (uu <= 0) continue; var dx = (j - (n2 - 1) / 2) * 13, p5 = along([from, [to[0] + dx, to[1]]], uu); tok(c, S, p5[0], p5[1], txt, col, t > 9 && txt !== "CO₂" ? 0.35 : 1, sz || 8); } }
      puff(3.3, 2, "CO₂", "#7b8694", pdh, [pdh[0], my + 6]);
      puff(3.4, 2, "NADH", pal.acc, pdh, [ch[0] + 50, my + mh - 46]);
      puff(4.2, 4, "CO₂", "#7b8694", kr, [kr[0] + kR * 0.3, my - 4]);
      puff(4.4, 6, "NADH", pal.violet, kr, [mx + mw * 0.45, my + mh - 46]);
      puff(4.6, 2, "FADH₂", pal.green, kr, [mx + 54, my + mh - 54]);
      puff(4.6, 2, "GTP", pal.amber, kr, [kr[0] + kR + 24, kr[1] - kR]);
      /* ATP de la chaîne */
      var ox = tot - 4, nOx = Math.round(ox), shown = Math.floor(cl((t - 6.2) / 2.2) * nOx);
      if (t > 6.2){ var pulses = Math.min(nOx, shown); for (i = 0; i < Math.min(8, pulses); i++){ var ua = ((t * 1.3 + i * 0.13) % 1); tok(c, S, syn[0] - 4 + 0, my + mh - 50 - ua * 60, "ATP", pal.green, 1 - ua, 8.5); } S.draw.glow(c, syn[0], my + mh - 24, 26, pal.green, 0.35); }
      S.draw.display(c, S.fmt(2 * cl((t - 1.7) / 0.9) + 2 * cl((t - 4.6) / 1.3) + ox * cl((t - 6.2) / 2.2), 1), Math.max(40, gx - 4), top - 34, {w:76, h:38, caption:"ATP produits"});
      if (!playing && t >= 9.5) S.draw.text(c, "bilan : C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O", mx + mw / 2, my + mh * 0.78, {size:10, color:"#9a4d17", halo:"#fde7d4"});
      /* ---- comptabilité (barre empilée) ---- */
      var x0 = 14, wmax = W - 28, sc = wmax / 40, y = top + 30, x = x0;
      S.draw.text(c, "Total : " + S.fmt(tot, 1) + " ATP par glucose", W / 2, top + 12, {size:14});
      var starts = [1.7, 6.2, 6.4, 6.8, 7.2];
      items.forEach(function(it, j){ var fill = j === 0 ? (t >= 1.7 ? (t >= 4.6 ? 1 : 0.5) : 0) : cl((t - starts[j]) / 1.4), w = it[1] * sc;
        ctx.fillStyle = "#eef1f5"; ctx.fillRect(x, y, w, 40); ctx.fillStyle = it[2]; ctx.fillRect(x, y, w * fill, 40); ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, 40);
        if (w > 26) S.draw.text(c, S.fmt(it[1], 1), x + w / 2, y + 20, {color:fill > 0.5 ? "#fff" : pal.grey, size:12}); x += w; });
      items.forEach(function(it, j){ var yy = y + 54 + Math.floor(j / (W < 480 ? 1 : 2)) * 20, xx = x0 + (W < 480 ? 0 : (j % 2) * (W / 2)); ctx.fillStyle = it[2]; ctx.fillRect(xx, yy - 6, 12, 12); S.draw.text(c, it[0] + " : " + S.fmt(it[1], 1), xx + 18, yy, {align:"left", size:11, weight:600}); });
      ro.set(0, "4"); ro.set(1, S.fmt(tot - 4, 1)); ro.set(2, S.fmt(tot, 1)); ro.set(3, "6 (2 PDH + 4 Krebs)");
      var d = DEF[di], ok = d.ok(tot, n, f, gp);
      note.set(ok ? "✓ <b>Défi " + (di + 1) + "/3 réussi</b> : " + d.sol : "◎ <b>Défi " + (di + 1) + "/3</b> : " + d.t + " Total actuel : " + S.fmt(tot, 1) + " ATP.", ok ? "ok" : "");
    }
    k.draw(function(){ render(0); });
    var lp = k.loop(function(dt){ render(dt); }); lp.play();
  }
});

/* 2. Chimiosmose */
SFA.sim({
  id:"ub-c06-chimiosmose", ch:"c06", tag:"Chimiosmose",
  titre:"Force protonmotrice et ATP synthase",
  resume:"Δp = ΔΨ + 61,5·ΔpH : assez d'énergie pour fabriquer l'ATP ? Découplant, oligomycine, cyanure.",
  but:"Règle le gradient de la membrane interne, ajoute un inhibiteur ou un découplant, et compare l'énergie fournie par les protons à celle qu'exige la synthèse d'ATP.",
  aRetenir:"Force protonmotrice (37 °C) : Δp = ΔΨ + 2,303·RT/F·ΔpH = ΔΨ + 61,5 mV × ΔpH, avec ΔΨ la valeur absolue du potentiel (matrice négative) et ΔpH = pH matrice − pH espace intermembranaire. Les protons qui rentrent fournissent n·F·Δp par ATP (n ≈ 3,7 H⁺ : ≈ 2,7 pour l'ATP synthase humaine + 1 pour le transport du phosphate). Même pont qu'en chimie avec l'équation de Nernst (électrochimie).",
  piege:"Un découplant (DNP, UCP1) ne bloque pas la chaîne : il la fait tourner plus vite (plus d'O₂ consommé) mais l'énergie part en chaleur. L'oligomycine, elle, bloque l'ATP synthase : Δp monte et la respiration ralentit (contrôle respiratoire). Modèle simplifié : le gradient est imposé, pas calculé à partir des flux.",
  build:function(k,S){
    var c = k.canvas(440), pal = P(S), B = S.bio, ps = [], cloud = [], acc = {p:0, s:0, l:0}, rot = 0, atps = [], rnd = Math.random;
    for (var q = 0; q < 34; q++) cloud.push({x:rnd(), y:rnd(), vx:rnd() - .5, vy:rnd() - .5});
    var dph = k.slider("ΔpH (matrice − espace)", 0, 1.2, 0.05, 0.5, "");
    var dpsi = k.slider("ΔΨ (valeur absolue)", 0, 200, 5, 150, "mV");
    var dnp = k.slider("Découplant (fuite de protons)", 0, 100, 5, 0, "%");
    var dg = k.slider("ΔG de synthèse de l'ATP (cellule)", 40, 70, 1, 55, "kJ/mol");
    var cond = k.seg("Condition", [["n","Normale"],["o","Oligomycine"],["c","Cyanure"]], "n");
    var ro = k.readouts(["Δp","n·F·Δp par ATP","Marge","État"]);
    var note = k.note("", "ok");
    function frame(dt){
      var ctx = c.ctx, W = c.W, H = c.H; c.clear();
      var d = dnp.value / 100, n = 3.7, F = 96.485;
      var dp = (dpsi.value + 61.5 * dph.value) * (1 - d); if (cond.value === "c") dp = 0;
      var E = n * F * dp / 1000, marge = E - dg.value;
      /* géométrie */
      var my = H * .42, mh = 26, mx0 = 8, mx1 = W - 8;
      var xI = W * .17, xIII = W * .34, xIV = W * .5, xU = W * .64, xS = W * .82;
      /* fond */
      var g1 = ctx.createLinearGradient(0, 0, 0, my); g1.addColorStop(0, "#fff7e6"); g1.addColorStop(1, "#ffecc9"); ctx.fillStyle = g1; ctx.fillRect(mx0, 8, mx1 - mx0, my - mh / 2 - 8);
      var g2 = ctx.createLinearGradient(0, my, 0, my + 170); g2.addColorStop(0, "#e1ecfb"); g2.addColorStop(1, "#cfdff5"); ctx.fillStyle = g2; ctx.fillRect(mx0, my + mh / 2, mx1 - mx0, H * .3);
      S.draw.text(c, "Espace intermembranaire · pH bas, charge +", mx0 + 8, 22, {align:"left", size:11, color:"#a2650c"});
      S.draw.text(c, "Matrice · pH plus haut, charge −", mx0 + 8, my + mh / 2 + 30, {align:"left", size:11, color:"#2c5aa0"});
      /* membrane */
      ctx.fillStyle = "#f2e3b8"; ctx.fillRect(mx0, my - mh / 2, mx1 - mx0, mh); for (var x = mx0 + 6; x < mx1; x += 12){ B.ball(c, x, my - mh / 2 + 2, 3.6, "#e8b94a"); B.ball(c, x, my + mh / 2 - 2, 3.6, "#e8b94a"); }
      /* complexes */
      var blocked = cond.value === "c";
      function cplx(x, w, h, col, lab){ ctx.fillStyle = blocked && lab === "IV" ? "#9aa6b6" : col; S.draw.rrect(c, x - w / 2, my - h / 2, w, h, 8); ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 1.5; ctx.stroke(); S.draw.text(c, lab, x, my, {size:12, color:"#fff"}); }
      cplx(xI, 40, 56, pal.violet, "I"); cplx(xIII, 40, 56, pal.acc, "III"); cplx(xIV, 40, 56, pal.teal, "IV");
      if (blocked) S.draw.text(c, "✕ CN⁻", xIV, my - 42, {size:11, color:pal.red});
      /* UCP */
      ctx.fillStyle = d > 0 ? pal.amber : "#c9d3df"; S.draw.rrect(c, xU - 11, my - mh / 2 - 2, 22, mh + 4, 5); ctx.fill(); S.draw.text(c, "fuite", xU, my + mh / 2 + 14, {size:9.5, color:d > 0 ? pal.amber : pal.grey});
      /* ATP synthase : stator + rotor */
      var run = cond.value === "n" && marge >= 0, spin = run ? 3 * (1 - d * .3) : 0; rot += dt * spin;
      ctx.fillStyle = "#c9d3df"; S.draw.rrect(c, xS - 15, my - mh / 2 - 4, 30, mh + 8, 6); ctx.fill();
      ctx.fillStyle = pal.green; S.draw.rrect(c, xS - 7, my + mh / 2, 14, 24, 3); ctx.fill();
      ctx.save(); ctx.translate(xS, my + mh / 2 + 52); for (var q = 0; q < 3; q++){ var a = rot + q * 2.0944; ctx.fillStyle = [pal.green, "#4aa383", "#7cc3a8"][q]; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 30, a, a + 1.75); ctx.closePath(); ctx.fill(); } ctx.restore();
      S.draw.text(c, "ATP synthase", xS, my + mh / 2 + 98, {size:10.5, color:pal.green}); S.draw.text(c, "ADP + Pi → ATP", xS, my + mh / 2 + 112, {size:9.5, color:pal.grey});
      /* particules H+ */
      var pump = blocked ? 0 : cond.value === "o" ? 3 : 6, flow = run ? 7 * (1 - d) : 0, leak = blocked ? 0 : d * 8;
      acc.p += dt * pump; acc.s += dt * flow; acc.l += dt * leak;
      while (acc.p > 1){ acc.p--; ps.push({k:"p", x:[xI, xIII, xIV][Math.floor(rnd() * 3)] + (rnd() - .5) * 14, y:my, t:0, ty:30 + rnd() * (my - 70)}); }
      while (acc.s > 1){ acc.s--; ps.push({k:"s", x:xS, y:my - mh / 2 - 36, t:0}); }
      while (acc.l > 1){ acc.l--; ps.push({k:"l", x:xU, y:my - mh / 2 - 36, t:0}); }
      ps.forEach(function(p){ p.t += dt * 1.1; var u = Math.min(1, p.t), y;
        if (p.k === "p"){ y = p.y + (p.ty - p.y) * u; } else { y = p.y + (mh + 90) * u; }
        p.draw = [p.x, y, p.k === "p" ? 1 : 1 - u * .3]; });
      ps = ps.filter(function(p){ if (p.t >= 1){ if (p.k === "s" && rnd() < .5) atps.push({x:xS + 20, y:my + 80, t:0}); if (p.k === "p") cloud.push({x:Math.max(0, Math.min(1, (p.x - 8) / (W - 16))), y:Math.max(0, Math.min(1, (p.ty - 20) / (my - 40))), vx:rnd() - .5, vy:rnd() - .5}); return false; } return true; });
      var nC = blocked ? 4 : Math.round(8 + 26 * Math.min(1, dp / 250)); while (cloud.length > nC) cloud.shift();
      cloud.forEach(function(p){ p.x += p.vx * dt * .08; p.y += p.vy * dt * .08; if (p.x < 0 || p.x > 1) p.vx *= -1; if (p.y < 0 || p.y > 1) p.vy *= -1; p.vx += (rnd() - .5) * dt * 3; p.vy += (rnd() - .5) * dt * 3; B.ball(c, mx0 + 6 + p.x * (mx1 - mx0 - 12), 34 + p.y * (my - mh / 2 - 48), 5.2, pal.red, {text:"H⁺", size:6.5}); });
      ps.forEach(function(p){ B.ball(c, p.draw[0], p.draw[1], 5.2, pal.red, {text:"H⁺", size:6.5, alpha:p.draw[2]}); });
      atps.forEach(function(a){ a.t += dt; a.x += dt * 24; S.draw.label(c, "ATP", a.x, a.y + 10 * Math.sin(a.t * 3), {color:pal.green, size:10}); }); atps = atps.filter(function(a){ return a.t < 2.2; });
      /* flèches de légende */
      S.draw.arrow(c, xI, my - 36, xI, my - 62, pal.red, 2); S.draw.text(c, "pompes à H⁺ (chaîne respiratoire)", xIII, my - 80 > 40 ? 38 : 38, {size:10, color:pal.grey}); 
      /* barres d'énergie */
      var by = H - 50, bx = 110, bw = W - bx - 26, sc = bw / 100;
      S.draw.text(c, "fournie", 14, by, {align:"left", size:11, color:pal.ink});
      ctx.fillStyle = "#e3e7ed"; S.draw.rrect(c, bx, by - 9, bw, 18, 9); ctx.fill(); ctx.fillStyle = marge >= 0 ? pal.green : pal.red; S.draw.rrect(c, bx, by - 9, Math.max(14, Math.min(100, E) * sc), 18, 9); ctx.fill();
      S.draw.text(c, S.fmt(E, 0) + " kJ/mol", E < 25 ? bx + Math.max(14, E * sc) + 8 : bx + 8, by, {align:"left", size:10.5, color:E < 25 ? pal.ink : "#fff"});
      S.draw.line(c, bx + dg.value * sc, by - 20, bx + dg.value * sc, by + 20, pal.ink, 2, [4, 3]);
      S.draw.text(c, "exigée : " + dg.value, bx + dg.value * sc, by + 30, {size:11, color:pal.ink});
      var state = cond.value === "o" ? "ATP synthase bloquée" : (marge >= 0 ? "Synthèse d'ATP" : "Synthèse impossible (hydrolyse)");
      ro.set(0, S.fmt(dp, 0) + " mV"); ro.set(1, S.fmt(E, 1) + " kJ"); ro.set(2, S.fmt(marge, 1) + " kJ"); ro.set(3, state);
      if (cond.value === "o") note.set("Oligomycine : les protons ne peuvent plus rentrer par l'ATP synthase. Δp reste élevé, la chaîne se heurte à ce gradient et l'O₂ consommé chute (contrôle respiratoire).", "warn");
      else if (cond.value === "c") note.set("Cyanure : le complexe IV est bloqué, plus de pompage de H⁺ en aval : Δp s'effondre, plus d'ATP mitochondrial.", "warn");
      else if (marge < 0) note.set("Avec cette fuite, n·F·Δp est inférieur au ΔG exigé : l'ATP synthase ne peut plus synthétiser (elle pourrait même hydrolyser l'ATP).", "warn");
      else if (d > 0) note.set("Découplage partiel : la chaîne tourne, le gradient est dissipé ; l'énergie de l'oxydation part en chaleur (thermogenèse).", "warn");
      else note.set("Situation normale : l'énergie des protons dépasse celle exigée pour synthétiser l'ATP.", "ok");
    }
    k.draw(function(){ frame(0); });
    var lp = k.loop(function(dt){ frame(dt); }); lp.play();
  }
});

/* 3. Fermentation contre respiration */
SFA.sim({
  id:"ub-c06-fermentation", ch:"c06", tag:"Effort",
  titre:"Fermentation lactique et respiration : le prix de l'anaérobie",
  resume:"Une fibre musculaire et son capillaire : sans assez d'O₂, le pyruvate devient lactate pour recycler le NAD⁺, et le glucose est consommé beaucoup plus vite.",
  but:"Fixe le besoin en ATP et la part produite sans oxygène (ou glisse le point sur la courbe) : regarde le glucose entrer, le pyruvate partir vers la mitochondrie ou devenir lactate, et la boucle NAD⁺/NADH tourner. Défi : trouve la part anaérobie qui multiplie par 5 la consommation de glucose.",
  aRetenir:"Fermentation lactique : 2 ATP par glucose et 2 lactates ; respiration : 30 à 32 ATP par glucose. Si une fraction f de l'ATP vient de la fermentation, la consommation de glucose est multipliée par 1 + (Y/2 − 1)·f, soit 1 + 15·f pour Y = 32. Le lactate formé vaut exactement f × (ATP demandé) en mmol (1 lactate par ATP). Rôle de la fermentation : régénérer le NAD⁺ pour que la glycolyse continue sans O₂.",
  piege:"La fermentation ne produit pas d'ATP par elle-même : c'est la glycolyse qui en fait 2 ; la réduction du pyruvate en lactate sert uniquement à régénérer le NAD⁺. L'acidification du muscle vient surtout de l'hydrolyse de l'ATP qui libère des H⁺ : le lactate est le marqueur, pas la seule cause. Les jetons animés sont proportionnels aux flux (échelle arbitraire).",
  build:function(k,S){
    var c = k.canvas(560), pal = P(S), geo = null, drag = false, spin = 0, st = null, bobs = [];
    c.cv.style.touchAction = "none";
    var d = k.slider("Besoin en ATP", 10, 200, 10, 100, "mmol/min");
    var f = k.slider("Part d'ATP produite sans O₂", 0, 100, 1, 20, "%");
    var y = k.slider("Rendement aérobie", 30, 32, 1, 32, "ATP/glucose");
    var ro = k.readouts(["Glucose consommé", "Lactate formé", "Facteur / aérobie pur", "ATP moyen par glucose"]);
    var note = k.note("", "");
    c.pointer(function(t, p){ if (!geo) return; if (t === "down") drag = p.y > geo.ax.T - 10; if ((t === "down" || t === "drag") && drag){ f.set(Math.max(0, Math.min(100, Math.round(geo.ax.ix(p.x))))); k.redraw(); } if (t === "up") drag = false; });
    function paths(W, top){
      var cap = 34, gx = cap + 60, gy0 = 40, gy1 = 150, mx = W * 0.58;
      return {cap:cap, gx:gx, gy1:gy1, mx:mx,
        glu:[[cap * 0.5, 30], [gx, gy0], [gx, gy1]],
        aer:[[gx, gy1], [mx + 20, gy1 - 40], [W - 60, gy1 - 50]],
        lac:[[gx, gy1], [gx, top - 60], [cap * 0.5, top - 40], [cap * 0.5, top - 6]],
        atpG:[[gx, 95], [gx + 70, 95]],
        atpM:[[W - 60, gy1 - 50], [W - 50, 40]],
        o2:[[cap * 0.5, top - 90], [mx + 10, gy1 - 10], [W - 70, gy1 - 40]]};
    }
    function render(dt){
      var ctx = c.ctx, W = c.W, H = c.H, ff = f.value / 100, D = d.value, Y = y.value, top = 300;
      var g = D * ((1 - ff) / Y + ff / 2), lac = ff * D, fac = g / (D / Y), ga = D * (1 - ff) / Y, gn = D * ff / 2;
      c.clear();
      var Pp = paths(W, top);
      if (!st){ st = {glu:new Stream(Pp.glu, 1.6, "#8a5a2b", null, 5), aer:new Stream(Pp.aer, 1.3, "#c9a26b", null, 3.6), lac:new Stream(Pp.lac, 1.8, "#c0321d", null, 3.8), atpG:new Stream(Pp.atpG, 0.9, "#e0a01b", null, 3.2), atpM:new Stream(Pp.atpM, 1.0, "#24775a", null, 3.2), o2:new Stream(Pp.o2, 1.6, "#2f7fd1", null, 3.2)}; }
      ["glu", "aer", "lac", "o2"].forEach(function(kk){ route(c, Pp[kk], st[kk].col); });
      /* fond : fibre musculaire */
      ctx.fillStyle = "#fbeff0"; S.draw.rrect(c, Pp.cap + 6, 4, W - Pp.cap - 10, top - 10, 14); ctx.fill(); ctx.strokeStyle = "#d9a1a6"; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = "rgba(200,120,130,.18)"; ctx.lineWidth = 6; for (var sx = Pp.cap + 24; sx < W - 10; sx += 26){ ctx.beginPath(); ctx.moveTo(sx, 10); ctx.lineTo(sx, top - 10); ctx.stroke(); }
      S.draw.text(c, "fibre musculaire", W - 12, 16, {size:10, align:"right", color:"#a0525a"});
      /* capillaire */
      var gr = ctx.createLinearGradient(0, 0, Pp.cap, 0); gr.addColorStop(0, "#c94a52"); gr.addColorStop(1, "#e7868c"); ctx.fillStyle = gr; S.draw.rrect(c, 2, 4, Pp.cap, top - 8, 10); ctx.fill();
      bobs = bobs.filter(function(b){ return b.y < top; }); if (bobs.length < 7 && Math.random() < 0.05) bobs.push({y:-10}); bobs.forEach(function(b){ b.y += (dt || 0) * 40; S.bio && S.bio.rbc ? S.bio.rbc(c, Pp.cap / 2 + 2, b.y, 9, {mode:"disque"}) : 0; });
      ctx.save(); ctx.translate(12, top / 2); ctx.rotate(-Math.PI / 2); S.draw.text(c, "capillaire", 0, 0, {size:9.5, color:"#fff"}); ctx.restore();
      /* mitochondrie */
      var oxy = 1 - ff; mito(c, Pp.mx, 26, W - Pp.mx - 14, 120);
      ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * oxy; S.draw.text(c, "mitochondrie", Pp.mx + (W - Pp.mx - 14) / 2, 40, {size:10, color:"#9a4d17"}); ctx.restore();
      S.draw.text(c, "+ " + S.fmt(Y - 2, 0) + " ATP / glucose", Pp.mx + (W - Pp.mx - 14) / 2, 138, {size:9.5, color:pal.green, halo:"#fde7d4"});
      /* glycolyse et LDH */
      S.draw.text(c, "glycolyse", Pp.gx + 8, 70, {size:10, align:"left", color:"#5c3b1e"}); S.draw.text(c, "+2 ATP", Pp.gx + 8, 84, {size:9.5, align:"left", color:pal.amber});
      var ldh = [Pp.gx, (Pp.gy1 + top - 60) / 2 + 10];
      S.draw.text(c, "LDH", ldh[0] + 10, ldh[1], {size:10, align:"left", color:pal.red});
      /* boucle NAD+/NADH */
      spin += (dt || 0) * 4 * ff; var lc = [ldh[0] + 70, ldh[1] - 26], lr = 22;
      ctx.save(); ctx.strokeStyle = ff > 0 ? pal.teal : "#cfd6e0"; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(lc[0], lc[1], lr, 0, 6.2832); ctx.stroke(); ctx.restore();
      S.draw.dot(c, lc[0] + Math.cos(spin) * lr, lc[1] + Math.sin(spin) * lr, 4, pal.teal);
      S.draw.text(c, "NAD⁺", lc[0] + lr + 6, lc[1] - 8, {size:9.5, align:"left", color:pal.teal}); S.draw.text(c, "NADH", lc[0] + lr + 6, lc[1] + 10, {size:9.5, align:"left", color:pal.teal});
      /* flux animés : échelle commune 1 jeton = D/40 mmol (glucose ×8 pour rester visible) */
      var k0 = 40 / D;
      st.glu.step(dt || 0, g * k0 * 0.8); st.aer.step(dt || 0, 2 * ga * k0 * 0.8); st.lac.step(dt || 0, lac * k0 * 0.2);
      st.atpG.step(dt || 0, 2 * g * k0 * 0.2); st.atpM.step(dt || 0, ga * (Y - 2) * k0 * 0.2); st.o2.step(dt || 0, 6 * ga * k0 * 0.3);
      ["o2", "glu", "aer", "lac", "atpG", "atpM"].forEach(function(key){ st[key].draw(c, S, Pp[key]); });
      keyRow(c, S, [["#8a5a2b", "glucose"], ["#c9a26b", "pyruvate"], ["#c0321d", "lactate"], ["#2f7fd1", "O₂"], ["#e0a01b", "ATP (glycolyse)"], ["#24775a", "ATP (respiration)"]], Pp.cap + 16, top - 44, W - 10);
      if (ff > 0.6) S.draw.label(c, "O₂ insuffisant", W * 0.62, Pp.gy1 + 30, {color:pal.red, size:10.5});
      /* ---- courbe facteur(f) ---- */
      var ax = axIn(S, c, {x:0, y:top, w:W, h:H - top}, {x0:0, x1:100, y0:0, y1:Y / 2 + 1, xl:"% d'ATP sans O₂", yl:"× glucose (par rapport à l'aérobie)", stepX:10, stepY:4, pt:20});
      geo = {ax:ax};
      S.draw.area(c, ax, function(x){ return 1 + (Y / 2 - 1) * x / 100; }, 0, f.value, pal.red, 0.08);
      S.draw.fn(c, ax, function(x){ return 1 + (Y / 2 - 1) * x / 100; }, pal.acc, 2.6);
      S.draw.line(c, ax.L, ax.Y(5), ax.R, ax.Y(5), pal.grey, 1, [3, 4]); S.draw.text(c, "× 5", ax.R - 4, ax.Y(5) - 8, {size:10, align:"right", color:pal.grey});
      S.draw.dot(c, ax.X(f.value), ax.Y(fac), 7, pal.red);
      S.draw.label(c, "×" + S.fmt(fac, 2) + " ↔", ax.X(f.value) + (f.value > 80 ? -12 : 12), ax.Y(fac) - 14, {align:f.value > 80 ? "right" : "left", color:pal.red, size:10.5});
      ro.set(0, S.fmt(g, 2) + " mmol/min"); ro.set(1, S.fmt(lac, 1) + " mmol/min"); ro.set(2, "×" + S.fmt(fac, 2)); ro.set(3, S.fmt(D / g, 1));
      var ok = Math.abs(fac - 5) <= 0.1;
      note.set(ok ? "✓ <b>Défi réussi</b> : avec " + f.value + " % d'ATP anaérobie, le muscle brûle " + S.fmt(fac, 2) + " fois plus de glucose (1 + (Y/2 − 1)·f = 5 ⇒ f = 4/(Y/2 − 1) = " + S.fmt(400 / (Y / 2 - 1), 1) + " %) et forme " + S.fmt(lac, 0) + " mmol/min de lactate."
        : "◎ <b>Défi</b> : trouve la part d'ATP produite sans O₂ pour laquelle la consommation de glucose est multipliée par 5 (± 0,1). Glisse le point rouge sur la courbe. Actuellement ×" + S.fmt(fac, 2) + ".", ok ? "ok" : "");
    }
    k.draw(function(){ render(0); });
    var lp = k.loop(function(dt){ render(dt); }); lp.play();
  }
});

/* 4. Photosynthèse */
SFA.sim({
  id:"ub-c06-photosynthese", ch:"c06", tag:"Photosynthèse",
  titre:"Réactions claires et cycle de Calvin : quel facteur limite ?",
  resume:"Une membrane de thylakoïde éclairée : électrons, protons, ATP et NADPH alimentent le cycle de Calvin, freiné par le plus rare des trois (ATP, NADPH, CO₂).",
  but:"Fais varier la lumière (ou glisse le point sur la courbe de réponse), le flux cyclique autour du PSI et le CO₂. Le cycle de Calvin tourne à la vitesse permise par la ressource la plus rare. Défi : règle le flux cyclique pour fournir exactement 3 ATP pour 2 NADPH.",
  aRetenir:"Calvin : chaque CO₂ fixé coûte 3 ATP et 2 NADPH (soit 18 ATP + 12 NADPH par glucose) : il faut ATP/NADPH = 1,5. Le flux linéaire d'électrons donne ≈ 1,3 ATP par NADPH (valeur théorique ≈ 1,29 pour des ATP synthases à 14 sous-unités c) : il manque ≈ 0,2 ATP/NADPH, comblé en partie par le flux cyclique autour du photosystème I (ATP sans NADPH ni O₂).",
  piege:"L'O₂ vient de l'eau (photolyse au PSII), pas du CO₂. La phase « sombre » n'est pas indépendante de la lumière : elle consomme l'ATP et le NADPH des réactions claires. Modèle simplifié (unités arbitraires) : pas de photorespiration ni de régulation stomatique.",
  build:function(k,S){
    var c = k.canvas(580), pal = P(S), geo = null, drag = false, wheel = 0, st = null, tt = 0;
    c.cv.style.touchAction = "none";
    var L = k.slider("Lumière (NADPH produit)", 0, 10, 0.5, 6, "u/s");
    var cy = k.slider("ATP cyclique ajouté", 0, 0.6, 0.05, 0.1, "ATP/NADPH");
    var co = k.slider("CO₂ disponible", 0, 6, 0.25, 6, "u/s");
    var ro = k.readouts(["ATP produit", "ATP / NADPH", "CO₂ fixé", "Facteur limitant"]);
    var note = k.note("", "");
    c.pointer(function(t, p){ if (!geo) return; if (t === "down") drag = p.y > geo.ax.T - 10; if ((t === "down" || t === "drag") && drag){ L.set(Math.max(0, Math.min(10, Math.round(geo.ax.ix(p.x) * 2) / 2))); k.redraw(); } if (t === "up") drag = false; });
    function vOf(l){ return Math.min(l / 2, l * (1.29 + cy.value) / 3, co.value); }
    function render(dt){
      var ctx = c.ctx, W = c.W, H = c.H, nadph = L.value, atp = L.value * (1.29 + cy.value), a = nadph / 2, b = atp / 3, cc = co.value, v = Math.min(a, b, cc), top = 300;
      tt += dt || 0;
      c.clear();
      var my = 150, x2 = W * 0.13, xb = W * 0.33, x1 = W * 0.53, xs = W * 0.74;
      /* stroma et lumen */
      ctx.fillStyle = "#eef7e6"; S.draw.rrect(c, 2, 2, W - 4, my - 12, 12); ctx.fill();
      ctx.fillStyle = "#dceccf"; ctx.fillRect(2, my + 12, W - 4, 70);
      S.draw.text(c, "stroma", W - 10, 14, {size:10, align:"right", color:"#4f7a22"}); S.draw.text(c, "lumen du thylakoïde (H⁺ concentrés)", 10, my + 74, {size:9.5, align:"left", color:"#4f7a22"});
      ctx.fillStyle = "#b9d99b"; ctx.fillRect(2, my - 12, W - 4, 24);
      /* soleil */
      var sunA = L.value / 10; S.draw.glow(c, 22, 22, 26 + 20 * sunA, "#f4c542", 0.2 + 0.6 * sunA); S.draw.dot(c, 22, 22, 9, L.value > 0 ? "#f4c542" : "#cfd6e0");
      for (var q = 0; q < Math.round(L.value / 1.5); q++){ var u = ((tt * 0.9 + q * 0.17) % 1), tx = [x2, x1][q % 2] - 6, px = 22 + (tx - 22) * u, py = 22 + (my - 26 - 22) * u, an = Math.atan2(my - 48, tx - 22); ctx.save(); ctx.translate(px, py); ctx.rotate(an); ctx.strokeStyle = "#e0a400"; ctx.lineWidth = 1.6; ctx.beginPath(); for (var wv = -12; wv <= 0; wv += 1) ctx.lineTo(wv, Math.sin(wv * 1.3) * 2.5); ctx.stroke(); ctx.restore(); }
      for (q = 0; q < Math.round(4 + L.value * 2); q++){ var hxp = 14 + ((q * 53) % Math.max(40, W - 30)), hyp = my + 22 + ((q * 29) % 40); ball(c, hxp, hyp, 2.4, "#c0321d", 0.7); }
      /* complexes */
      function cplx(x, w, h, col, lab){ ctx.fillStyle = col; S.draw.rrect(c, x - w / 2, my - h / 2, w, h, 7); ctx.fill(); S.draw.text(c, lab, x, my, {size:9.5, color:"#fff"}); }
      cplx(x2, 34, 46, "#2f7a4a", "PSII"); cplx(xb, 30, 38, "#6d8a3a", "b₆f"); cplx(x1, 34, 46, "#2f7a4a", "PSI");
      ctx.fillStyle = "#24775a"; S.draw.rrect(c, xs - 10, my - 18, 20, 36, 6); ctx.fill();
      var rot = tt * 4 * (atp / 13); ctx.save(); ctx.translate(xs, my - 34); for (q = 0; q < 3; q++){ var an = rot + q * 2.094; ctx.fillStyle = ["#24775a", "#4aa383", "#7cc3a8"][q]; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 14, an, an + 1.7); ctx.closePath(); ctx.fill(); } ctx.restore();
      S.draw.text(c, "ATP synthase", xs, my + 30, {size:9, color:pal.green});
      /* eau → O₂ au PSII */
      S.draw.text(c, "2 H₂O → O₂ + 4 H⁺", x2, my + 50, {size:9, color:"#2f6fd1"});
      if (L.value > 0) for (q = 0; q < 3; q++){ var ub = ((tt * 0.6 + q * 0.33) % 1); S.draw.dot(c, x2 - 18 - ub * 10, my + 36 - ub * 0, 2.5 + ub * 2, "rgba(47,111,209," + (0.7 - ub * 0.6) + ")"); }
      /* électrons : linéaire PSII → b6f → PSI → NADPH */
      var lin = [[x2, my - 6], [xb, my], [x1, my - 6], [x1 + 30, my - 34]];
      var ne = Math.round(L.value * 1.2); for (q = 0; q < ne; q++){ var ue = ((tt * 0.7 + q / Math.max(1, ne)) % 1), pe = along(lin, ue); S.draw.dot(c, pe[0], pe[1], 3.2, "#f4c542"); }
      /* cyclique autour du PSI */
      if (cy.value > 0 && L.value > 0){ var cyc = [[x1, my + 4], [x1 - 20, my + 22], [xb + 14, my + 14], [xb, my + 4]]; S.draw.text(c, "flux cyclique", (x1 + xb) / 2, my + 32, {size:9, color:"#b07a00"});
        var nc = Math.max(1, Math.round(cy.value * L.value * 3)); for (q = 0; q < nc; q++){ var uc = ((tt * 0.8 + q / nc) % 1), pc = along(cyc, uc); S.draw.dot(c, pc[0], pc[1], 3, "#e0a01b"); } }
      /* cycle de Calvin */
      var cx = W * 0.7, cyy = 70, R = Math.min(42, W * 0.1); wheel += (dt || 0) * v * 0.9;
      ctx.save(); ctx.strokeStyle = "#4f7a22"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cyy, R, 0, 6.2832); ctx.stroke(); for (q = 0; q < 6; q++){ var aw = wheel + q * 1.047; S.draw.dot(c, cx + Math.cos(aw) * R, cyy + Math.sin(aw) * R, 3, "#4f7a22"); } ctx.restore();
      S.draw.text(c, "Calvin", cx, cyy - 6, {size:10, color:"#3d5a2a"}); S.draw.text(c, S.fmt(v, 2) + " CO₂/s", cx, cyy + 8, {size:9.5, color:"#3d5a2a"});
      if (!st) st = {n:new Stream([[x1 + 30, my - 34], [cx - R - 6, cyy + 10]], 1.1, "#2f6fd1", "NADPH", 8), a:new Stream([[xs, my - 50], [cx + 4, cyy + R + 4]], 1.1, pal.amber, "ATP", 8), c:new Stream([[W - 10, 44], [cx + R + 4, cyy - 8]], 1.2, "#7b8694", "CO₂", 8), g:new Stream([[cx - R, cyy - 10], [cx - R - 50, 14]], 1.4, "#7a5c2e", "trioses-P", 8)};
      st.n.step(dt || 0, v * 2 * 0.22); st.a.step(dt || 0, v * 3 * 0.22); st.c.step(dt || 0, v * 0.3); st.g.step(dt || 0, v / 3 * 0.3);
      st.n.draw(c, S, [[x1 + 30, my - 34], [cx - R - 6, cyy + 10]]); st.a.draw(c, S, [[xs, my - 50], [cx + 4, cyy + R + 4]]); st.c.draw(c, S, [[W - 10, 44], [cx + R + 4, cyy - 8]]); st.g.draw(c, S, [[cx - R, cyy - 10], [cx - R - 50, 14]]);
      /* jauges d'approvisionnement */
      var names = ["NADPH ÷ 2", "ATP ÷ 3", "CO₂"], vals = [a, b, cc], cols = ["#2f6fd1", pal.amber, "#7b8694"], mn = Math.min(a, b, cc), mx = Math.max(5.5, a, b, cc), gy = my + 92, gw = W - 120;
      S.draw.text(c, "Ce que chaque ressource permet de fixer (CO₂/s) : le minimum gagne", 8, gy, {size:W < 420 ? 9.5 : 10.5, align:"left", color:pal.ink});
      for (q = 0; q < 3; q++){ var yy = gy + 16 + q * 20, lim = Math.abs(vals[q] - mn) < 1e-9 && L.value > 0;
        S.draw.text(c, names[q], 8, yy, {size:10, align:"left", color:lim ? pal.red : pal.ink}); ctx.fillStyle = "#e3e7ed"; ctx.fillRect(84, yy - 6, gw, 12); ctx.fillStyle = lim ? pal.red : cols[q]; ctx.fillRect(84, yy - 6, vals[q] / mx * gw, 12);
        S.draw.text(c, S.fmt(vals[q], 2) + (lim ? " ◀" : ""), 88 + vals[q] / mx * gw, yy, {size:9.5, align:"left", color:lim ? pal.red : pal.ink}); }
      /* ---- courbe de réponse à la lumière ---- */
      var top2 = gy + 76, ax = axIn(S, c, {x:0, y:top2, w:W, h:H - top2}, {x0:0, x1:10, y0:0, y1:Math.max(6.5, 0.1 + Math.max(vOf(10), 1)), xl:"lumière (u/s)", yl:"CO₂ fixé (u/s)", stepX:1, pt:18});
      geo = {ax:ax};
      S.draw.fn(c, ax, function(l){ return l / 2; }, "#2f6fd1", 1.3, [3, 4]); S.draw.fn(c, ax, function(l){ return l * (1.29 + cy.value) / 3; }, pal.amber, 1.3, [3, 4]);
      S.draw.line(c, ax.L, ax.Y(cc), ax.R, ax.Y(cc), "#7b8694", 1.3, [3, 4]);
      S.draw.fn(c, ax, vOf, pal.green, 3);
      S.draw.dot(c, ax.X(L.value), ax.Y(v), 7, pal.green); S.draw.label(c, "↔ " + S.fmt(v, 2), ax.X(L.value) + (L.value > 8 ? -10 : 10), ax.Y(v) - 14, {align:L.value > 8 ? "right" : "left", color:pal.green, size:10.5});
      S.draw.text(c, "plateau : CO₂ limitant", ax.X(9.6), ax.Y(cc) - 9, {size:9.5, align:"right", color:"#5f6b7a", halo:"#fff"});
      var ratio = nadph > 0 ? atp / nadph : NaN, ties = vals.filter(function(x){ return Math.abs(x - mn) < 1e-9; }).length, lim0 = vals.indexOf(mn);
      ro.set(0, S.fmt(atp, 2)); ro.set(1, nadph > 0 ? S.fmt(ratio, 2) : "—"); ro.set(2, S.fmt(v, 2)); ro.set(3, nadph === 0 ? "pas de lumière" : ties > 1 ? "équilibre" : ["NADPH", "ATP", "CO₂"][lim0]);
      var ok = nadph > 0 && Math.abs(ratio - 1.5) <= 0.02;
      note.set(ok ? "✓ <b>Défi réussi</b> : ATP/NADPH = " + S.fmt(ratio, 2) + ", exactement les 3 ATP pour 2 NADPH qu'exige le cycle de Calvin : ni ATP ni NADPH ne s'accumule. Le flux cyclique ajoute " + S.fmt(cy.value, 2) + " ATP par NADPH."
        : "◎ <b>Défi</b> : règle le flux cyclique pour que la membrane fournisse exactement 3 ATP pour 2 NADPH (ATP/NADPH = 1,5 ± 0,02). Actuellement " + (nadph > 0 ? S.fmt(ratio, 2) : "pas de lumière") + ".", ok ? "ok" : "");
    }
    k.draw(function(){ render(0); });
    var lp = k.loop(function(dt){ render(dt); }); lp.play();
  }
});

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
    function drive(s){ h = va(s, [[3.3, 0], [7.4, modele().tc], [11, modele().tc], [13.6, 24], [20.4, 24], [23.6, 72]]); t.set(Math.round(h * 2) / 2); }
    var TI = [[0, "Sans manger, d'où vient ton glucose ?", ""],
      [3.3, [["Ton foie "], ["vide ses réserves", D.OTX]], ["90 g de glycogène, rangés en grains"]],
      [7.4, [["11 h de jeûne : "], ["moitié-moitié", BLC]], ["le foie fabrique déjà la moitié du glucose", "la moitié du glucose est déjà fabriquée"]],
      [13.6, [["24 h : "], ["réserves presque vides", D.OTX]], ["il reste 2 g de glycogène sur 90", "il reste 2 g sur 90"]],
      [16.8, [["Fabriqué "], ["avec quoi ?", VEC]], ["lactate et alanine du muscle, glycérol des graisses", "lactate, alanine et glycérol"]],
      [22, [["2 à 3 jours : "], ["autre carburant", VIC]], ["le foie envoie au cerveau des corps cétoniques", "des corps cétoniques pour le cerveau"]],
      [26.2, [["Réserves", D.OTX], [" d'abord, "], ["fabrication", BLC], [" ensuite"]], ["glycogénolyse, puis néoglucogenèse"]]];
    c.pointer(function(ty, q){ var p = V.pt(q), A = G.A; if (!A) return; var on = p.y > A.T - 22 && p.y < A.B + 24 && p.x > A.L - 16; if (ty === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; } if (ty === "down") drag = on; if (drag && (ty === "down" || ty === "drag")){ demo.stop(); h = D.clamp(Math.round(A.ix(p.x) * 2) / 2, 0, 72); t.set(h); } if (ty === "up") drag = false; });
    /* ---- dessins ---- */
    var FOIE = [[0.03, 0.60], [-0.01, 0.25, 0.14, 0.02, 0.36, 0.02], [0.58, 0.02, 0.74, 0.10, 0.93, 0.09], [1.03, 0.10, 1.01, 0.25, 0.92, 0.33], [0.78, 0.45, 0.67, 0.52, 0.55, 0.67], [0.44, 0.83, 0.30, 0.99, 0.16, 0.99], [0.05, 0.99, 0.05, 0.80, 0.03, 0.60]];
    function trace(x, P, X, Y){ x.beginPath(); P.forEach(function(q, i){ if (!i) x.moveTo(X(q[0]), Y(q[1])); else x.bezierCurveTo(X(q[0]), Y(q[1]), X(q[2]), Y(q[3]), X(q[4]), Y(q[5])); }); x.closePath(); }
    /* grains de glycogène : places fixes dans la tranche, 2 g par grain, 60 au plus */
    var GR = (function(){ var P = [], i, j, pol = [], a = FOIE[0], sd = 5, rnd = function(){ sd = (sd * 16807) % 2147483647; return sd / 2147483647; }; for (i = 1; i < FOIE.length; i++){ var b = FOIE[i]; for (j = 0; j < 14; j++){ var u = j / 14, v = 1 - u; pol.push([v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * b[2] + u * u * u * b[4], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * b[3] + u * u * u * b[5]]); } a = [b[4], b[5]]; }
      function dans(x, y){ var s = false, i, j; for (i = 0, j = pol.length - 1; i < pol.length; j = i++) if ((pol[i][1] > y) !== (pol[j][1] > y) && x < (pol[j][0] - pol[i][0]) * (y - pol[i][1]) / (pol[j][1] - pol[i][1]) + pol[i][0]) s = !s; if (!s) return false; return pol.every(function(q){ return Math.hypot((q[0] - x) * 1.75, q[1] - y) > 0.125; }); }
      while (P.length < 60){ var best = null, bd = -1; for (i = 0; i < 70; i++){ var x = rnd(), y = rnd(); if (!dans(x, y)) continue; var d = 9; P.forEach(function(q){ d = Math.min(d, Math.hypot((q[0] - x) * 1.75, q[1] - y)); }); if (d > bd){ bd = d; best = [x, y, rnd() * 6.28]; } } if (best) P.push(best); }
      return P; })();
    function grain(x, X, Y, r, a, al){ x.save(); x.globalAlpha *= al; for (var i = 0; i < 6; i++) boule(x, X + Math.cos(a + i * 1.047) * r * 0.66, Y + Math.sin(a + i * 1.047) * r * 0.66, r * 0.46, "#f2b23c"); boule(x, X, Y, r * 0.5, "#ffd070"); x.restore(); }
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
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, s = demo.t, dk = D.dk(ctx), q = D.titre(s, TI), M = modele(), g = M.G(h), B = besoin(h), gl = B * g / (g + 30), ng = B - gl, pf = 100 * ng / B, i, jo = h >= 48 ? D.nz(h / 24, 1) + " jours" : D.nz(h, 1) + " h";
      if (on) D.head(ctx, W, q[1], q[2], null, D.u(s, q[0], q[0] + 0.3)); else D.head(ctx, W, [[jo + " de jeûne : "], [D.fx(pf, 0) + " % fabriqué", BLC]], h < 24 ? ["glycogène du foie : " + D.fx(g, 0) + " g sur " + D.fx(+g0.value, 0)] : ["le foie envoie aussi des corps cétoniques", "et des corps cétoniques"]);
      /* ---- scène ---- */
      var y0 = 90, hs = 318, VY = y0 + 205, wv = 25; D.card(ctx, 10, y0, W - 20, hs); var fw = Math.min(W * 0.66, 366), fh = Math.min(fw * 0.56, 178), fx = mob ? 16 : W * 0.045, fy = y0 + 14 + (178 - fh) * 0.35, X = function(u){ return fx + u * fw; }, Y = function(v){ return fy + v * fh; };
      var xi = X(0.13), xo = X(0.69), sb = Math.min(W * 0.215, 112), bx = W - 20 - sb * 0.64, by = y0 + 20 + sb * 0.62, xb = bx + sb * 0.09, xm = mob ? 58 : 76, xg = mob ? 127 : W * 0.30, yo = VY + 56;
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
      if (on && s > 16.8 && s < 22){ ctx.save(); ctx.globalAlpha = Math.min(D.u(s, 16.8, 17.2), 1 - D.u(s, 21.6, 22)); var u = 0.5 + 0.5 * Math.sin(s * 5); ctx.strokeStyle = VEC; ctx.lineWidth = 2 + u; [[xm, mob ? 40 : 49, 24], [xg, mob ? 26 : 30, 26]].forEach(function(z){ ctx.beginPath(); ctx.ellipse(z[0], yo + 9, z[1], z[2], 0, 0, 6.2832); ctx.stroke(); }); ctx.restore(); }
      /* ---- courbe : débit de glucose, réserves en orange, fabriqué en bleu ---- */
      var yc = y0 + hs + 8, A; D.card(ctx, 10, yc, W - 20, H - 10 - yc); A = G.A = D.plot(ctx, {L:44, R:W - 30, T:yc + 46, B:H - 46, x0:0, x1:72, y0:0, y1:9, xt:[0, 12, 24, 36, 48, 60, 72].map(function(z){ return [z, z + ""]; }), yt:[[0, "0"], [4, "4"], [8, "8"]]});
      D.fit(ctx, ["glucose libéré par le foie (g/h)", "glucose du foie (g/h)"], 22, yc + 17, W - 210, {s:13.5, w:700, c:D.MUT, a:"left"}); if (!on || h > 0.3){ var wf = D.T(ctx, "fabriqué", W - 24, yc + 17, {s:14, w:800, c:BLC, a:"right"}); D.T(ctx, "réserves", W - 38 - wf, yc + 17, {s:14, w:800, c:D.OTX, a:"right"}); } D.T(ctx, "heures de jeûne", A.R, A.B + 26, {s:13, w:700, c:D.MUT, a:"right"});
      function aire(x1, al){ var x, P = [], R = []; for (x = 0; x < x1; x += 0.5) P.push(x); P.push(x1); ctx.save(); ctx.globalAlpha = al; function z(f0, f1, col){ ctx.beginPath(); P.forEach(function(x, i){ ctx[i ? "lineTo" : "moveTo"](A.X(x), A.Y(f1(x))); }); P.slice().reverse().forEach(function(x){ ctx.lineTo(A.X(x), A.Y(f0(x))); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); } var r = function(x){ var y = M.G(x); return besoin(x) * y / (y + 30); }; z(function(){ return 0; }, r, ORC); z(r, besoin, BLC); ctx.restore(); return r; }
      var r = aire(h, 0.82); if (!on) aire(72, 0.16); var px = A.X(h); D.line(ctx, [[px, A.B], [px, A.T - 4]], D.RED, 2); if (!on || h > M.tc - 0.01){ var xc = A.X(M.tc), yq = A.Y(4.2); D.line(ctx, [[xc, A.B], [xc, yq]], D.INK, 1.5, [4, 3]); D.dot(ctx, xc, yq, D.INK, 5); if (!on || s > 8) D.tag(ctx, D.nz(M.tc, 1) + " h", xc + 12, yq, {s:13.5, a:"left", c:D.INK}); }
       if (!on) D.appel(ctx, px, A.T - 4, 7, D.RED, T0); D.dot(ctx, px, A.T - 4, D.RED, 6.5); D.T(ctx, D.nz(h, on ? 0 : 1) + " h", h > 62 ? px - 12 : px + 12, A.T - 5, {s:15, w:800, c:D.RED, a:h > 62 ? "right" : "left", halo:true});
      V.end();
      var cache = on && s < 3.3; ro.set(0, D.fx(g, 0) + " g"); ro.set(1, cache ? "?" : D.fx(gl, 1) + " g/h (" + D.fx(100 - Math.round(pf), 0) + " %)"); ro.set(2, cache ? "?" : D.fx(ng, 1) + " g/h (" + D.fx(pf, 0) + " %)"); ro.set(3, h < 3 ? "insuline ↓, glucagon ↑" : h < 24 ? "glucagon ↑, cortisol ↑" : "glucagon ↑↑, insuline très basse");
      nt("Un grain = 2 g de glycogène. Hexagones : glucose tiré des réserves (orange) ou fabriqué (bleu) ; billes vertes : lactate, alanine, glycérol ; billes violettes : corps cétoniques. La glycémie reste entre 4 et 5 mmol/L environ. Modèle simplifié, ordres de grandeur."); }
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

SFA.sim({
  id:"ub-c06-vis-cycle-krebs", ch:"c06", tag:"Krebs · animé",
  titre:"Le cycle de Krebs animé : suis les carbones",
  resume:"Un jeton parcourt les 8 réactions ; NADH, FADH₂, GTP et CO₂ apparaissent, et chaque carbone est suivi tour après tour.",
  but:"Lance l'animation ou avance réaction par réaction. Coupe l'O₂, ajoute du malonate, augmente la charge énergétique, et regarde d'où viennent réellement les CO₂.",
  aRetenir:"Un tour : acétyl-CoA (C₂) + oxaloacétate (C₄) → citrate (C₆) ; 2 décarboxylations (isocitrate DH et α-cétoglutarate DH) libèrent 2 CO₂ ; on récolte 3 NADH, 1 FADH₂ (succinate DH, complexe II) et 1 GTP/ATP, et l'oxaloacétate est régénéré. Par glucose (2 acétyl-CoA) : 2 tours, soit 6 NADH, 2 FADH₂, 2 GTP, 4 CO₂. Le cycle n'utilise pas O₂ directement, mais dépend de lui pour régénérer NAD⁺ et FAD.",
  piege:"Les 2 CO₂ d'un tour ne proviennent pas des 2 carbones de l'acétyl-CoA qui vient d'entrer, mais de carbones entrés plus tôt (ceux de l'oxaloacétate) : regarde les couleurs. Et sans O₂, le cycle s'arrête, même si aucune de ses réactions ne consomme O₂ : il n'y a plus de NAD⁺. Le modèle donne au cycle un réservoir de NAD⁺ limité (5) et de FAD (2) pour rendre ce blocage visible vite ; une vraie cellule en a plus.",
  build:function(k,S){
    var c = k.canvas(500), pal = P(S);
    var spd = k.slider("Vitesse", 0.3, 3, 0.1, 1.2, "×");
    var chg = k.slider("Charge énergétique (ATP, NADH élevés)", 0, 100, 5, 0, "%");
    var o2 = k.toggle("O₂ présent (chaîne respiratoire active)", true);
    var mal = k.toggle("Malonate (inhibe la succinate déshydrogénase)", false);
    var auto = k.toggle("Animation automatique", true);
    var ro = k.readouts(["Tours", "NADH", "FADH₂", "GTP", "CO₂", "ATP équiv."]);
    var info = k.note("", "ok");
    var NODES = ["Oxaloacétate C₄","Citrate C₆","Isocitrate C₆","α-cétoglutarate C₅","Succinyl-CoA C₄","Succinate C₄","Fumarate C₄","Malate C₄"];
    var ENZ = ["citrate synthase","aconitase","isocitrate déshydrogénase","α-cétoglutarate déshydrogénase","succinyl-CoA synthétase","succinate déshydrogénase","fumarase","malate déshydrogénase"];
    var PROD = ["+ acétyl-CoA (C₂)","isomérisation","NADH + CO₂","NADH + CO₂","GTP (≈ ATP)","FADH₂","+ H₂O","NADH"];
    var PCOL = [pal.amber, pal.grey, pal.red, pal.red, pal.green, pal.violet, pal.grey, pal.red];
    var TC = ["#9ca3af","#2563eb","#dc2626","#16a34a","#f59e0b","#7c3aed","#0891b2"];
    var s = 0, p = 0, turn = 0, nadh = 0, fadh = 0, gtp = 0, co2 = 0, nadPool = 0, fadPool = 0;
    var pool = [0, 0, 0, 0], out = [], stall = "", seed = 11, msg = "";
    function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var newC = [];
    function blocked(){
      if (s === 5 && mal.value) return "Malonate : la succinate déshydrogénase est inhibée (inhibiteur compétitif du succinate) : le succinate s'accumule, le cycle s'arrête ici.";
      if ((s === 2 || s === 3 || s === 7) && nadPool >= 5) return "Plus de NAD⁺ disponible : sans O₂ la chaîne respiratoire ne réoxyde plus le NADH, la déshydrogénase attend.";
      if (s === 5 && fadPool >= 2) return "Plus de FAD disponible : sans O₂, le FADH₂ n'est pas réoxydé.";
      return "";
    }
    function finish(){
      if (s === 0){ turn++; newC = [turn, turn]; msg = "Citrate synthase : l'acétyl-CoA du tour " + turn + " entre (carbones de couleur n°" + turn + "). Le citrate a 6 carbones : 4 anciens + 2 nouveaux."; }
      if (s === 1) msg = "Aconitase : le citrate est isomérisé en isocitrate (même nombre de carbones).";
      if (s === 2 || s === 3){
        var i = Math.floor(rnd() * pool.length), t = pool.splice(i, 1)[0]; out.push(t); co2++; nadh++; nadPool++;
        msg = "Décarboxylation : un CO₂ part, et son carbone vient du tour " + (t === 0 ? "0 (oxaloacétate de départ)" : t) + (t < turn ? ", pas de l'acétyl-CoA qui vient d'entrer (tour " + turn + ")." : ", ce qui est possible seulement après la symétrisation du succinate.") + " 1 NADH formé.";
        if (s === 3){ pool = pool.concat(newC); newC = []; }
      }
      if (s === 4){ gtp++; msg = "Succinyl-CoA synthétase : phosphorylation au niveau du substrat : 1 GTP (≈ 1 ATP)."; }
      if (s === 5){ fadh++; fadPool++; msg = "Succinate déshydrogénase (complexe II, membrane interne) : 1 FADH₂."; }
      if (s === 6) msg = "Fumarase : hydratation de la double liaison, fumarate → malate.";
      if (s === 7){ nadh++; nadPool++; msg = "Malate déshydrogénase : 1 NADH et l'oxaloacétate est régénéré, prêt pour un nouveau tour."; }
      s = (s + 1) % 8; p = 0;
    }
    function pos(i, cx, cy, Rr){ var a = (-90 + i * 45) * Math.PI / 180; return [cx + Rr * Math.cos(a), cy + Rr * Math.sin(a), a]; }
    function R(){
      c.clear(); var ctx = c.ctx;
      var cx = c.W / 2, cy = 190, Rr = Math.min(c.W * 0.31, 140), fs = c.W < 380 ? 9.5 : 11;
      for (var i = 0; i < 8; i++){
        var a0 = (-90 + i * 45 + 11) * Math.PI / 180, a1 = (-90 + (i + 1) * 45 - 11) * Math.PI / 180, on = (i === s);
        ctx.strokeStyle = on ? pal.acc : "#b6c0cd"; ctx.lineWidth = on ? 3 : 2; ctx.beginPath(); ctx.arc(cx, cy, Rr, a0, a1); ctx.stroke();
        var ex = cx + Rr * Math.cos(a1), ey = cy + Rr * Math.sin(a1), tg = a1 + Math.PI / 2;
        ctx.fillStyle = on ? pal.acc : "#b6c0cd"; ctx.beginPath(); ctx.moveTo(ex + 7 * Math.cos(tg), ey + 7 * Math.sin(tg)); ctx.lineTo(ex + 4 * Math.cos(tg + 2.2), ey + 4 * Math.sin(tg + 2.2)); ctx.lineTo(ex + 4 * Math.cos(tg - 2.2), ey + 4 * Math.sin(tg - 2.2)); ctx.fill();
        var am = (-90 + i * 45 + 22.5) * Math.PI / 180, lx = cx + (Rr + 34) * Math.cos(am), ly = cy + (Rr + 34) * Math.sin(am);
        var al = Math.cos(am) > 0.3 ? "left" : Math.cos(am) < -0.3 ? "right" : "center";
        S.draw.text(c, PROD[i], lx + (al === "left" ? -14 : al === "right" ? 14 : 0), ly, {size:fs - 0.5, color:on ? PCOL[i] : "#6b7280", weight:on ? 800 : 700, align:al});
      }
      for (i = 0; i < 8; i++){
        var q = pos(i, cx, cy, Rr), act = (i === s && p < 0.5) || (i === (s + 1) % 8 && p >= 0.5);
        ctx.fillStyle = act ? "#e8eefc" : "#ffffff"; ctx.strokeStyle = act ? pal.acc : "#8a95a3"; ctx.lineWidth = act ? 2.5 : 1.5;
        ctx.beginPath(); ctx.arc(q[0], q[1], 9, 0, 6.3); ctx.fill(); ctx.stroke();
        var out2 = Math.cos(q[2]) > 0.3 ? "left" : Math.cos(q[2]) < -0.3 ? "right" : "center";
        S.draw.text(c, NODES[i], q[0] + (out2 === "left" ? 14 : out2 === "right" ? -14 : 0), q[1] + (out2 === "center" ? (Math.sin(q[2]) < 0 ? -18 : 18) : 0), {size:fs, align:out2 === "left" ? "left" : out2 === "right" ? "right" : "center", color:act ? pal.acc : pal.ink});
      }
      /* jeton */
      var f = (s + p), tq = pos(f, cx, cy, Rr); ctx.fillStyle = "#f4c542"; ctx.strokeStyle = "#92400e"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(tq[0], tq[1], 7, 0, 6.3); ctx.fill(); ctx.stroke();
      S.draw.text(c, "Tour " + turn, cx, cy - 18, {size:16, color:pal.ink});
      S.draw.text(c, ENZ[s], cx, cy + 2, {size:fs - 0.5, color:pal.acc, weight:800});
      S.draw.text(c, "réaction " + (s + 1) + " / 8", cx, cy + 20, {size:fs - 1, color:pal.grey});
      /* carbones */
      var y0 = 372;
      S.draw.text(c, "Carbones du cycle (couleur = tour d'entrée)", 8, y0, {size:fs, align:"left", color:pal.ink});
      var all = pool.concat(newC);
      all.forEach(function(t, j){ ctx.fillStyle = TC[t % 7]; ctx.beginPath(); ctx.arc(20 + j * 22, y0 + 20, 8, 0, 6.3); ctx.fill(); S.draw.text(c, t === 0 ? "0" : String(t), 20 + j * 22, y0 + 20, {size:9, color:"#fff"}); });
      S.draw.text(c, "CO₂ libérés (tour d'origine du carbone)", 8, y0 + 50, {size:fs, align:"left", color:pal.ink});
      out.slice(-14).forEach(function(t, j){ ctx.fillStyle = TC[t % 7]; ctx.beginPath(); ctx.arc(20 + j * 22, y0 + 70, 8, 0, 6.3); ctx.fill(); S.draw.text(c, t === 0 ? "0" : String(t), 20 + j * 22, y0 + 70, {size:9, color:"#fff"}); });
      if (!out.length) S.draw.text(c, "(aucun pour l'instant)", 20, y0 + 70, {size:fs - 1, align:"left", color:pal.grey});
      var b = blocked();
      ro.set(0, turn); ro.set(1, nadh); ro.set(2, fadh); ro.set(3, gtp); ro.set(4, co2); ro.set(5, S.fmt(2.5 * nadh + 1.5 * fadh + gtp, 1));
      if (b && p === 0) info.set("<b>Bloqué.</b> " + b, "bad"); else info.set(msg || "Appuie sur « Étape suivante » ou laisse tourner l'animation.", "ok");
    }
    function rate(){ var r = spd.value; if (s === 2 || s === 3) r *= (1 - 0.88 * chg.value / 100); return r; }
    k.button("Étape suivante", function(){ auto.set(false); if (!blocked()) { p = 1; finish(); } }, true);
    k.button("Remettre à zéro", function(){ s = 0; p = 0; turn = 0; nadh = fadh = gtp = co2 = nadPool = fadPool = 0; pool = [0,0,0,0]; out = []; newC = []; msg = ""; });
    k.draw(R);
    var lp = k.loop(function(dt){
      if (o2.value){ var r = Math.min(nadPool, dt * 3); nadPool -= r; var r2 = Math.min(fadPool, dt * 3); fadPool -= r2; }
      if (auto.value && !blocked()){ p += dt * rate() / 1.1; if (p >= 1){ finish(); } }
      R();
    }); lp.play();
  }
});

})();
/* BIO3D-END:s_c06_krebs.js */
