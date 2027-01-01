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
/* Biologie BA1 · chapitre 7 : expression et perpétuation du génome */
(function(){
var CODE = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG", B = "UCAG";
function aaOf(c){ var i = B.indexOf(c[0]), j = B.indexOf(c[1]), l = B.indexOf(c[2]); return (i < 0 || j < 0 || l < 0) ? "?" : CODE[16 * i + 4 * j + l]; }
function codons(s){ var r = []; for (var i = 0; i + 2 < s.length; i += 3) r.push(s.substr(i, 3)); return r; }
function prot(cs){ var r = []; for (var i = 0; i < cs.length; i++){ var a = aaOf(cs[i]); r.push(a); if (a === "*") break; } return r; }
var AA3 = {F:"Phe",L:"Leu",S:"Ser",Y:"Tyr","*":"Stop",C:"Cys",W:"Trp",P:"Pro",H:"His",Q:"Gln",R:"Arg",I:"Ile",M:"Met",T:"Thr",N:"Asn",K:"Lys",V:"Val",A:"Ala",D:"Asp",E:"Glu",G:"Gly"};

/* 1. Traduction et mutations */
/* <v8 ub-c07-traduction-mutations> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma plat animé » : le ribosome lit l'ARNm en grand, la chaîne d'acides aminés sort par le haut ; dessous, protéine normale et protéine mutée alignées */
var H = 620, CB = {A:"#1f7a4d", U:"#9a5f08", G:"#2a62ba", C:"#a1387a"}, CPL = {A:"U", U:"A", G:"C", C:"G"}, BN = "#5a82bd", MU = "#d0392e", AMB = "#e0961b";
SFA.sim({
  id:"ub-c07-traduction-mutations", ch:"c07", tag:"Mutations",
  titre:"Lire le code : mutations ponctuelles et décalage du cadre",
  resume:"Le ribosome lit l'ARNm en grand, codon par codon : change une lettre et regarde la protéine, intacte, modifiée, coupée ou toute décalée.",
  but:"Touche une lettre de l'ARNm (fais glisser la bande pour voir la suite), puis choisis la mutation : substitution, insertion ou délétion. Compare les deux protéines du bas, acide aminé par acide aminé. Essaie de trouver une mutation silencieuse, un codon stop prématuré, et une insertion qui ne décale pas le cadre.",
  aRetenir:"Substitution : silencieuse (même acide aminé, code dégénéré), faux-sens (autre acide aminé) ou non-sens (codon stop prématuré). Insertion/délétion d'un nombre de nucléotides non multiple de 3 : décalage du cadre, tout l'aval change. Multiple de 3 : le cadre est conservé (acide aminé en plus ou en moins). Exemple réel : Glu→Val en position 6 de la β-globine (GAG→GUG) = drépanocytose (position 6 sans compter la Met initiale ; c'est le 7<sup>e</sup> codon du fragment ici, nucléotides 19 à 21).",
  piege:"Une mutation silencieuse change la séquence d'ADN mais pas la protéine (elle peut cependant affecter l'épissage ou la vitesse de traduction). Une substitution au 3<sup>e</sup> nucléotide d'un codon est le plus souvent silencieuse (dégénérescence) ; au 2<sup>e</sup>, jamais : l'acide aminé change, ou un stop apparaît. Le code est lu sur l'ARNm 5'→3' à partir de l'AUG.",
  build:function(k, S){
    var SQ = {a:{n:"Peptide fictif", s:"AUGGCUGAACGUAAAUUCGGACCUUGGAAGUGA"}, b:{n:"Début de β-globine (fragment, stop ajouté)", s:"AUGGUGCACCUGACUCCUGAGGAGAAGUCUUAA"}};
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 30.2, T0 = 0, G = {}, st = {tp:6, but:6, mu:1, lire:false, m:null, avec:true, nor:99}, pan = null;
    var sel = k.select("Fragment d'ARNm", [["a", SQ.a.n], ["b", SQ.b.n]], "b", neuf), typ = k.seg("Mutation", [["s", "Substitution"], ["i", "Insertion"], ["d", "Délétion"]], "s", neuf);
    var pos = k.slider("Position (nucléotide)", 1, 33, 1, 20, "", neuf), base = k.select("Nucléotide", ["A", "C", "G", "U"], "U", neuf), sz = k.slider("Taille de l'indel", 1, 3, 1, 1, "nt", neuf);
    k.button("Relire l'ARNm depuis l'AUG", function(){ quitte(); st.lire = true; st.tp = 0; st.att = 0.6; }, true); k.button("Drépanocytose", function(){ sel.set("b"); typ.set("s"); pos.set(20); base.set("U"); neuf(); });
    var demo = D.demo(k, function(){ sel.set("b"); sz.set(1); drive(0); }), ro = k.readouts(["Type", "Protéine normale", "Protéine mutée"]), nt = D.note(k);
    function quitte(){ demo.stop(); st.m = null; st.avec = true; st.nor = 99; st.mu = 1; st.lire = false; }
    function neuf(){ quitte(); st.mu = 0; var r = calc(regl()); st.but = r.ci; }
    function regl(){ return {t:typ.value, p:pos.value, b:base.value, n:sz.value}; }
    function va(t, P){ var i, r = P[0][1]; for (i = 1; i < P.length; i++) if (t > P[i - 1][0]) r = D.lerp(P[i - 1][1], P[i][1], D.ease(D.u(t, P[i - 1][0], P[i][0]))); return r; }
    function drive(t){ st.lire = false; st.tp = va(t, [[0.7, 0], [1.3, 1], [1.9, 1], [2.5, 2], [3.3, 2], [3.9, 3], [4.6, 3], [5.2, 4], [5.9, 4], [6.5, 5], [7.9, 5], [8.6, 6]]); if (t > 9.6) st.tp = D.lerp(6, 10, D.u(t, 9.6, 11.3)); if (t > 12.4) st.tp = va(t, [[12.4, 10], [13.1, 5], [13.8, 5], [14.4, 6]]); if (t > 15) st.tp = D.lerp(6, 10, D.u(t, 15, 16)); if (t > 16.8) st.tp = va(t, [[16.8, 10], [17.5, 5], [18.2, 5], [18.8, 6], [21, 6], [21.5, 5], [22.4, 5], [23, 6]]); if (t > 23.3) st.tp = D.lerp(6, 10, D.u(t, 23.3, 24.5));
      /* chaque scène (titre, mutation, ribosome) commence au même instant : 6,9 ; 12,4 ; 16,8 ; 21 ; 25,4 s */
      var z = t < 12.4 ? ["s", 20, "U", 6.9, 7.6] : t < 16.8 ? ["s", 21, "A", 13.1, 13.6] : t < 21 ? ["s", 19, "U", 17.5, 18] : ["i", 20, "U", 21.5, 22.2]; st.m = {t:z[0], p:z[1], b:z[2], n:1}; st.mu = D.u(t, z[3], z[4]); st.avec = t >= 6.9; st.nor = t < 6.9 ? st.tp : 99; if (typ.value !== z[0]) typ.set(z[0]); if (pos.value !== z[1]) pos.set(z[1]); if (base.value !== z[2]) base.set(z[2]); }
    var TI = [[0, "Une lettre change : la protéine aussi ?", ""],
      [3.3, [["3 lettres", D.BLUE], [" = 1 acide aminé"]], ["Glu, Val : des acides aminés"]],
      [6.9, [["Glu devient "], ["Val", D.RED]], ["A remplacé par U : drépanocytose"], 8.6, true],
      [12.4, [["GAA veut dire "], ["Glu, lui aussi", D.GREEN]], ["mutation silencieuse : même protéine"], 14.4],
      [16.8, [["UAG veut dire "], ["stop", D.RED]], ["6 acides aminés au lieu de 10"], 18.8],
      [21, [["Une lettre en plus : "], ["tout se décale", D.RED]], "", 23],
      [25.4, [["Pas toujours : "], ["quatre effets", D.BLUE]], ["un seul laisse la protéine intacte"]]];
    /* 4e élément : instant où l'image montre le résultat ; la fin du titre (et le sous-titre, sauf si le 5e élément est vrai) s'écrit alors, à sa place */
    function bandeau(ctx, W, h, t){ var att = h[3] && t < h[3]; D.head(ctx, W, att ? h[1].map(function(p, i){ return i ? [p[0], "rgba(0,0,0,0)"] : p; }) : h[1], att && !h[4] ? "" : h[2], null, D.u(t, h[0], h[0] + 0.3)); }
    /* ---- lecture du code ---- */
    function calc(m){ var s0 = SQ[sel.value].s, p = Math.min(m.p, s0.length) - 1, ne = m.t === "d" ? Math.min(m.n, s0.length - p) : m.n, s1 = m.t === "s" ? s0.slice(0, p) + m.b + s0.slice(p + 1) : m.t === "i" ? s0.slice(0, p + 1) + new Array(m.n + 1).join(m.b) + s0.slice(p + 1) : s0.slice(0, p) + s0.slice(p + ne), dec = s1.indexOf("AUG"), c0 = codons(s0), c1 = dec < 0 ? codons(s1) : codons(s1.slice(dec)), p0 = prot(c0), p1 = dec < 0 ? [] : prot(c1), i, r = {s0:s0, s1:s1, p:p, ne:ne, dec:Math.max(0, dec), c0:c0, c1:c1, p0:p0, p1:p1, m:m, df:[]};
      var a = 0, b = 0, phase = m.t === "s" || ne % 3 === 0; while (a < p0.length && a < p1.length && p0[a] === p1[a]) a++; if (phase && m.t !== "s") while (b < p0.length - a && b < p1.length - a && p0[p0.length - 1 - b] === p1[p1.length - 1 - b]) b++; for (i = 0; i < p1.length; i++) r.df.push(m.t === "s" ? p1[i] !== p0[i] : i >= a && i < p1.length - b); r.nd = r.df.filter(Boolean).length;
      r.ci = D.clamp(Math.floor((p + (m.t === "i" ? 1 : 0) - r.dec) / 3), 0, Math.max(0, c1.length - 1)); var ci = Math.floor(p / 3); r.k0 = c0[ci]; r.ca = ci; r.k1 = codons(s1)[ci] || ""; r.a0 = aaOf(r.k0); r.a1 = r.k1 ? aaOf(r.k1) : "?"; r.l0 = p0.length - (p0[p0.length - 1] === "*" ? 1 : 0); r.stop = p1[p1.length - 1] === "*"; r.l1 = p1.length - (r.stop ? 1 : 0); var id = p0.join() === p1.join();
      r.typ = s0 === s1 ? "nul" : dec < 0 ? "depart" : id ? "sil" : m.t === "s" ? (r.a1 === "*" ? "non" : r.a0 === "*" ? "perte" : "faux") : ne % 3 ? "dec" : "phase"; return r; }
    function nom(a){ return a === "*" ? "stop" : AA3[a]; }
    /* ---- gestes : toucher une lettre, faire glisser la bande, toucher un acide aminé ---- */
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(ty, q){ var p = V.pt(q), g = G.t; if (!g) return; var bd = p.y > g.y - 12 && p.y < g.y + g.h + 12, pe = -1; (G.b || []).forEach(function(b){ if (Math.hypot(p.x - b[0], p.y - b[1]) < 15) pe = b[2]; }); if (ty === "move"){ c.cv.style.cursor = bd || pe >= 0 ? "pointer" : "default"; return; }
      if (ty === "down"){ if (bd){ var v = demo.on; if (v){ var z = st.m; quitte(); st.but = st.tp; } st.lire = false; pan = {x:p.x, tp:st.tp, n:0}; } else if (pe >= 0){ quitte(); st.but = pe; } }
      if (ty === "drag" && pan){ pan.n = Math.max(pan.n, Math.abs(p.x - pan.x)); if (pan.n > 7) st.tp = st.but = D.clamp(pan.tp - (p.x - pan.x) / g.cw, 0, g.r.c1.length - 1); }
      if (ty === "up" && pan){ if (pan.n <= 7){ var i = Math.floor((p.x - g.x0) / g.nw), r = g.r, m = r.m, o = m.t === "i" && i > r.p ? Math.max(r.p, i - m.n) : m.t === "d" && i >= r.p ? i + r.ne : i; if (i >= 0 && i < r.s1.length){ pos.set(D.clamp(o + 1, 1, 33)); neuf(); } } else st.but = Math.round(st.tp); pan = null; } if (ty !== "move") k.redraw(); });
    /* ---- dessins à plat ---- */
    /* lettre de l'ARNm : case gris très clair, lettre en couleur ; seule la lettre changée est pleine, en rouge */
    function brique(x, X, Y, w, h, al, r, neuve){ var dk = D.dk(x); x.save(); x.globalAlpha *= al; D.rr(x, X, Y, w, h, r); x.fillStyle = neuve ? MU : dk ? "#2b3d5c" : "#f1f4f8"; x.fill(); if (!neuve){ x.strokeStyle = dk ? "#48608a" : "#c9d2de"; x.lineWidth = 1.2; x.stroke(); } x.restore(); }
    function teinte(ctx, b){ return D.dk(ctx) ? D.shade(CB[b], 0.55) : CB[b]; }
    function lettre(ctx, X, Y, b, s, al, col){ ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ D.T(ctx, b, X, Y, {s:s, w:900, c:col || "#ffffff"}); }); ctx.restore(); }
    function octo(x, X, Y, r){ x.beginPath(); for (var i = 0; i < 8; i++){ var a = Math.PI / 8 + i * Math.PI / 4; x[i ? "lineTo" : "moveTo"](X + Math.cos(a) * r, Y + Math.sin(a) * r); } x.closePath(); }
    function perle(ctx, X, Y, r, a, col, s, al, bord){ if (al <= 0.01) return; ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ if (a === "*"){ octo(ctx, X, Y, r * 1.08); ctx.fillStyle = MU; ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.fillRect(X - r * 0.34, Y - r * 0.34, r * 0.68, r * 0.68); } else { D.disc(ctx, X, Y, r, col); if (bord){ ctx.strokeStyle = bord; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(X, Y, r - 0.6, 0, 6.2832); ctx.stroke(); } if (s) D.T(ctx, AA3[a] || "?", X, Y + 0.5, {s:s, w:800, c:"#ffffff"}); } }); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, h = D.titre(t, TI), m = st.m || regl(), r = calc(m), mu = D.ease(st.mu), cx = W / 2, i, tp = Math.abs(st.tp - Math.round(st.tp)) < 0.004 ? Math.round(st.tp) : st.tp;
      if (on) bandeau(ctx, W, h, t); else { var cod = "codon " + (r.ca + 1) + " : " + r.k0 + " → " + r.k1, H1 = {nul:[["Aucun changement", D.INK]], depart:[["Départ perdu : ", D.INK], ["pas de protéine", D.RED]], sil:[["Silencieuse : ", D.INK], [m.t === "s" ? nom(r.a0) + " reste " + nom(r.a1) : "protéine intacte", D.GREEN]], faux:[["Faux-sens : ", D.INK], [nom(r.a0) + " → " + nom(r.a1), D.RED]], non:[["Non-sens : ", D.INK], ["stop au codon " + (r.ca + 1), D.RED]], perte:[["Stop perdu : ", D.INK], ["lecture trop longue", D.RED]], dec:[["Cadre décalé : ", D.INK], [r.nd + " codon" + (r.nd > 1 ? "s" : "") + " touché" + (r.nd > 1 ? "s" : ""), D.RED]], phase:[["Cadre conservé : ", D.INK], [(m.t === "i" ? "+" : "−") + r.ne / 3 + " acide aminé", D.OTX]]}[r.typ]; D.head(ctx, W, H1, r.typ === "nul" ? ["c'est déjà cette lettre : choisis-en une autre"] : r.typ === "depart" ? ["sans AUG, le ribosome ne commence pas ici"] : m.t === "s" ? [cod] : [(m.t === "i" ? "insertion de " : "délétion de ") + r.ne + " nucléotide" + (r.ne > 1 ? "s" : "") + (r.ne % 3 ? " : pas un multiple de 3" : " : un codon entier"), (m.t === "i" ? "insertion de " : "délétion de ") + r.ne + " nt"]); }
      /* ---- scène : ribosome et ARNm ---- */
      var y0 = 90, y1 = 412, cw = mob ? 78 : 102, nw = cw / 3, yT = 304, hT = mob ? 38 : 42, rb = mob ? 15.5 : 18.5; D.card(ctx, 10, y0, W - 20, y1 - y0); var x0 = cx - (r.dec + 3 * tp + 1.5) * nw; G.t = {y:yT, h:hT, x0:x0, nw:nw, cw:cw, r:r}; function XC(i){ return x0 + (r.dec + 3 * i + 1.5) * nw; }
      ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, y1 - y0 - 2, 12); ctx.clip();
      D.raw(ctx, function(){ var g1 = dk ? "#2c4163" : "#d3dff0", g2 = dk ? "#243654" : "#bccce3", w = cw * 1.22; /* grande sous-unité, tunnel, petite sous-unité */
        ctx.fillStyle = g1; ctx.beginPath(); ctx.moveTo(cx - w, yT + 2); ctx.bezierCurveTo(cx - w * 1.18, yT - 66, cx - w * 0.92, yT - 140, cx - w * 0.30, yT - 136); ctx.bezierCurveTo(cx - w * 0.10, yT - 150, cx + w * 0.16, yT - 150, cx + w * 0.34, yT - 134); ctx.bezierCurveTo(cx + w * 0.96, yT - 132, cx + w * 1.16, yT - 62, cx + w, yT + 2); ctx.closePath(); ctx.fill();
        ctx.fillStyle = dk ? "#1b2c47" : "#f3f7fc"; ctx.beginPath(); ctx.moveTo(cx - rb - 5, yT); ctx.lineTo(cx - rb - 5, yT - 139); ctx.lineTo(cx + rb + 5, yT - 142); ctx.lineTo(cx + rb + 5, yT); ctx.closePath(); ctx.fill(); ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(cx - w * 0.92, yT + hT - 4); ctx.lineTo(cx + w * 0.92, yT + hT - 4); ctx.bezierCurveTo(cx + w * 0.98, yT + hT + 34, cx + w * 0.5, yT + hT + 40, cx, yT + hT + 36); ctx.bezierCurveTo(cx - w * 0.5, yT + hT + 40, cx - w * 0.98, yT + hT + 34, cx - w * 0.92, yT + hT - 4); ctx.closePath(); ctx.fill();
        /* brin d'ARNm */
        D.line(ctx, [[Math.max(0, x0 - 40), yT + hT - 5], [Math.min(W, x0 + r.s1.length * nw + 40), yT + hT - 5]], dk ? "#61779b" : "#8b9ab0", 7); });
      var fl = mob ? 20 : 25, n1 = r.s1.length, ins = m.t === "i", de = m.t === "d", L = []; for (i = 0; i < n1; i++){ var X = x0 + i * nw, al = 1, sub = m.t === "s" && i === r.p && r.s0 !== r.s1, neu = sub || (ins && i > r.p && i <= r.p + m.n); if (ins && i > r.p + m.n) X -= (1 - mu) * m.n * nw; if (de && i >= r.p) X += (1 - mu) * r.ne * nw; L.push([X, r.s1[i], neu, sub]); }
      if (de && mu < 1) for (i = 0; i < r.ne; i++) L.push([x0 + (r.p + i) * nw, r.s0[r.p + i], false, false, D.clamp(1 - 2.6 * mu, 0, 1)]);
      L.forEach(function(z){ if (z[0] < -nw || z[0] > W) return; var dy = 0, bo = D.clamp((Math.min(z[0], W - z[0] - nw) - 2) / 14, 0, 1), al = (z[4] == null ? 1 : z[4]) * bo; if (z[2]){ al = mu * bo; dy = (1 - mu) * 46; } if (al <= 0.02) { if (z[3]){ D.raw(ctx, function(){ brique(ctx, z[0] + 1.5, yT, nw - 3, hT, 1, 6); }); lettre(ctx, z[0] + nw / 2, yT + hT / 2 + 0.5, r.s0[r.p], fl, 1, teinte(ctx, r.s0[r.p])); } return; }
        if (z[3] && mu < 1){ D.raw(ctx, function(){ brique(ctx, z[0] + 1.5, yT - mu * 40, nw - 3, hT, 1 - mu, 6); }); lettre(ctx, z[0] + nw / 2, yT + hT / 2 + 0.5 - mu * 40, r.s0[r.p], fl, 1 - mu, teinte(ctx, r.s0[r.p])); }
        D.raw(ctx, function(){ brique(ctx, z[0] + 1.5, yT + dy, nw - 3, hT, al, 6, z[2]); }); lettre(ctx, z[0] + nw / 2, yT + dy + hT / 2 + 0.5, z[1], fl, al, z[2] ? "#ffffff" : teinte(ctx, z[1])); });
      if (x0 > 40) D.T(ctx, "5′", x0 - 14, yT + hT / 2, {s:15, w:800, c:D.MUT}); if (x0 + n1 * nw < W - 40) D.T(ctx, "3′", x0 + n1 * nw + 14, yT + hT / 2, {s:15, w:800, c:D.MUT});
      if (!on && de && mu >= 1){ var xd = x0 + r.p * nw; D.line(ctx, [[xd, yT - 7], [xd, yT + hT + 7]], D.RED, 3.4); }
      if (!on && !st.lire) { var xs = x0 + r.p * nw + nw / 2; if (m.t === "s" && xs > 16 && xs < W - 16) D.appel(ctx, xs, yT + hT / 2, nw * 0.62, D.RED, T0); }
      /* cadre de lecture : un trait sous chaque codon, le codon lu est encadré */
      for (i = 0; i < r.c1.length; i++){ var xa = XC(i) - cw / 2 + 4; if (xa > W || xa + cw < 0) continue; var lu = Math.abs(i - tp) < 0.5; D.line(ctx, [[xa, yT + hT + 8], [xa + cw - 8, yT + hT + 8]], lu ? D.INK : D.MUT, lu ? 3 : 1.6); }
      /* ARNt : anticodon, tige ; l'acide aminé rejoint la chaîne */
      var i0 = Math.floor(tp + 1e-6), u = tp - i0, yB = yT - 84, pr = r.p1; function trna(i, al, dy){ if (al <= 0.01 || i < 0 || i >= pr.length) return; var X = XC(i), co = r.c1[i]; if (pr[i] === "*"){ perle(ctx, X, yT - 40 + dy, mob ? 21 : 25, "*", MU, 0, al); D.T(ctx, "stop", X, yT - 78 + dy, {s:mob ? 15 : 17, w:900, c:D.RED}); return; }
          ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ var k0 = dk ? "#8fa3c8" : "#7687a8", a = yT - 22 + dy, w = cw * 0.40; ctx.strokeStyle = k0; ctx.lineWidth = mob ? 8 : 10; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(X, a - 4); ctx.lineTo(X, yB + rb + dy); ctx.moveTo(X - 5, a - 23); ctx.lineTo(X - w * 0.42, a - 23); ctx.moveTo(X + 5, a - 23); ctx.lineTo(X + w * 0.42, a - 23); ctx.stroke(); ctx.lineWidth = mob ? 4.5 : 5.5; [-1, 1].forEach(function(g){ ctx.beginPath(); ctx.arc(X + g * w * 0.62, a - 23, mob ? 7.5 : 9, 0, 6.2832); ctx.stroke(); }); for (var j = 0; j < 3; j++){ D.rr(ctx, X - cw / 2 + j * nw + 3, a - 2, nw - 6, 20, 5); ctx.fillStyle = k0; ctx.fill(); } }); for (var j = 0; j < 3; j++) lettre(ctx, X - cw / 2 + (j + 0.5) * nw, yT - 13.5 + dy, CPL[co[j]], mob ? 13 : 15, 1); ctx.restore(); }
      trna(i0, 1 - u * 1.7, 0); if (u > 0) trna(i0 + 1, D.u(u, 0.1, 0.55), -26 * (1 - D.ease(D.u(u, 0.1, 0.75))));
      /* chaîne qui sort par le tunnel */
      var pas = rb * 2.02, haut = 126; function ch(d){ var z = d * pas, v = yB - haut - 20; if (z <= v) return [cx, yB - z]; z -= v; var q = 20 * Math.PI / 2; if (z < q){ var a = z / 20; return [cx - 20 + 20 * Math.cos(a), haut + 20 - 20 * Math.sin(a)]; } return [cx - 20 - (z - q), haut]; }
      var CH = []; for (i = 0; i < pr.length; i++){ var d = tp - i; if (pr[i] === "*" || d < -0.95) continue; var P = d >= 0 ? ch(d) : [XC(i), yB - 26 * (1 - D.ease(D.u(u, 0.1, 0.75)))], a1 = d >= 0 ? 1 : D.u(u, 0.1, 0.55); CH.push([P, i, a1, d]); } D.raw(ctx, function(){ for (i = 0; i < CH.length - 1; i++) if (CH[i + 1][3] >= 0 && CH[i][0][0] > 30) D.line(ctx, [CH[i][0], CH[i + 1][0]], dk ? "#7c8fb0" : "#93a2b8", 5); });
      var change = st.avec && mu > 0.5; CH.slice().forEach(function(z){ perle(ctx, z[0][0], z[0][1], rb, pr[z[1]], change && r.df[z[1]] ? MU : BN, mob ? 12.6 : 14.5, z[2] * D.clamp((z[0][0] - 16) / 24, 0, 1)); });
      ctx.restore();
      D.T(ctx, "ribosome", W - 22, yT - 122, {s:mob ? 13.5 : 15.5, w:800, c:D.MUT, a:"right"}); D.T(ctx, "ARNm", 22, yT - 22, {s:mob ? 13.5 : 15.5, w:800, a:"left"});
      var il = D.clamp(Math.round(tp), 0, r.c1.length - 1), kl = r.c1[il], ko = r.c0[il], txt = "codon " + (il + 1) + " : " + (change && r.dec === 0 && kl !== ko && ko ? ko + " → " + kl : (mu < 0.5 || !st.avec ? ko : kl)); D.T(ctx, txt, cx, yT + hT + 51, {s:mob ? 15 : 17, w:800, c:change && kl !== ko ? D.RED : D.INK, halo:true});
      /* ---- protéines comparées ---- */
      var yc = y1 + 8; D.card(ctx, 10, yc, W - 20, H - 10 - yc); G.b = []; var N = Math.max(r.p0.length, r.p1.length, 11), pa = Math.min((W - 46) / N, 40), rr = Math.min(pa * 0.47, 16), sx = cx - pa * (N - 1) / 2, ts = rr < 13.2 ? 12.2 : 13.5;
      if (on && t >= 25.4){ var K = [["silencieuse", {t:"s", p:21, b:"A", n:1}, D.GREEN], ["faux-sens", {t:"s", p:20, b:"U", n:1}, D.RED], ["non-sens", {t:"s", p:19, b:"U", n:1}, D.RED], ["décalage", {t:"i", p:20, b:"U", n:1}, D.RED]], xl = mob ? 110 : 132, pb = (W - 30 - xl) / 11, rk = Math.min(pb * 0.42, 11); K.forEach(function(z, j){ var q = calc(z[1]), yy = yc + 28 + j * 42, al = D.u(t, 25.4 + j * 0.4, 25.8 + j * 0.4); ctx.save(); ctx.globalAlpha = al; D.T(ctx, z[0], 24, yy, {s:mob ? 14.5 : 16.5, w:800, c:z[2], a:"left"}); D.raw(ctx, function(){ D.line(ctx, [[xl + pb / 2, yy], [xl + pb * (q.p1.length - 0.5), yy]], dk ? "#4a5d80" : "#b6c2d2", 3); }); for (var i = 0; i < 11; i++){ var X = xl + pb * (i + 0.5); if (i < q.p1.length) perle(ctx, X, yy, rk, q.p1[i], q.df[i] ? MU : BN, 0, 1); else D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#4a5d80" : "#c3cddb"; ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(X, yy, rk, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); }); } ctx.restore(); }); }
      else [["protéine normale", r.p0, yc + 53, st.nor, 0], ["protéine mutée", r.p1, yc + 141, on || st.lire ? tp : 99, 1]].forEach(function(z){ if (z[4] && !st.avec){ D.T(ctx, z[0], 22, z[2] - 31, {s:14, w:800, c:D.MUT, a:"left"}); D.raw(ctx, function(){ D.line(ctx, [[sx, z[2]], [sx + pa * (N - 1), z[2]]], dk ? "#31435f" : "#dbe2ec", 3, [4, 6]); }); return; }
        var vis = z[1].filter(function(a, i){ return i <= z[3] + 0.4; }).length, tous = vis >= z[1].length, sp = z[1][z[1].length - 1] === "*", na = Math.min(vis, z[1].length - (sp ? 1 : 0)); D.T(ctx, z[0], 22, z[2] - 31, {s:14, w:800, c:z[4] && mu > 0.5 && r.typ !== "sil" && r.typ !== "nul" ? D.RED : D.INK, a:"left"}); if (tous) D.T(ctx, z[1].length ? (sp ? na + " acides aminés" : mob ? na + " aa, pas de stop" : na + " acides aminés, pas de stop") : "aucun acide aminé", W - 22, z[2] - 31, {s:13.5, w:700, c:D.MUT, a:"right"});
        D.raw(ctx, function(){ if (vis > 1) D.line(ctx, [[sx, z[2]], [sx + pa * (vis - 1), z[2]]], dk ? "#4a5d80" : "#b6c2d2", 4); }); z[1].forEach(function(a, i){ var al = D.clamp(z[3] - i + 1, 0, 1); if (al <= 0) return; var X = sx + pa * i, df = z[4] && mu > 0.5 && r.df[i], mm = z[4] && mu > 0.5 && !df && r.typ === "sil" && m.t === "s" && i === r.ca; perle(ctx, X, z[2], rr, a, df ? MU : BN, ts, al, mm ? AMB : null); if (a === "*" && al > 0.5) D.T(ctx, "stop", X, z[2] + rr + 10, {s:12.4, w:800, c:D.RED}); if (z[4]) G.b.push([X, z[2], i]); }); });
      V.end();
      var nomT = {nul:"Aucun changement", depart:"Codon de départ perdu", sil:"Silencieuse", faux:"Faux-sens", non:"Non-sens", perte:"Perte du stop", dec:"Décalage du cadre", phase:"Indel en phase (" + (ins ? "+" : "−") + r.ne / 3 + " aa)"}[r.typ], cache = on && (t < 8.6 || (t > 12.4 && t < 14.4) || (t > 16.8 && t < 18.8) || (t > 21 && t < 23)); ro.set(0, cache ? "?" : nomT); ro.set(1, r.l0 + " aa"); ro.set(2, cache ? "?" : r.l1 + " aa" + (r.stop || !r.l1 ? "" : " (pas de stop)"));
      nt(on ? "Fragment de la β-globine (stop ajouté). La mutation est dans l'ADN ; on la montre ici sur l'ARNm qui en est la copie. Le ribosome lit de 5′ vers 3′ à partir de l'AUG. En rouge : ce qui diffère de la protéine normale ; carré blanc sur fond rouge : codon stop." : {nul:"La lettre choisie est déjà celle de l'ARNm.", depart:"Le codon AUG est détruit et il n'y a pas d'autre AUG dans ce fragment : la traduction ne démarre pas.", sil:"Code dégénéré : plusieurs codons pour le même acide aminé. La protéine ne change pas.", faux:"Un acide aminé est remplacé : l'effet dépend de sa position et de sa nature (ex. Glu→Val en β-globine).", non:"Codon stop prématuré : protéine tronquée, et l'ARNm est souvent dégradé avant (NMD).", perte:"Le stop est devenu un codon ordinaire : le ribosome continue au-delà.", dec:"Décalage : tous les codons en aval changent ; un stop apparaît vite par hasard (3 codons stop sur 64).", phase:"Un multiple de 3 : le cadre de lecture est conservé, les acides aminés suivants restent les mêmes."}[r.typ], on || r.typ === "sil" || r.typ === "nul" ? "" : "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { st.mu = Math.min(1, st.mu + dt / 0.6); if (st.lire){ var r = calc(regl()), fin = r.p1.length ? r.p1.length - 1 : 0; if (st.att > 0) st.att -= dt; else { var i = Math.floor(st.tp + 1e-6), f = (st.f || 0) + dt / 0.55; if (f >= 1){ st.tp = Math.min(fin, i + 1); st.f = 0; st.att = 0.18; } else { st.f = f; st.tp = Math.min(fin, i + D.ease(f)); } if (st.tp >= fin){ st.lire = false; st.but = fin; st.f = 0; } } } else if (!pan) st.tp += (st.but - st.tp) * Math.min(1, dt * 6); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c07-traduction-mutations> */

/* 2. Réplication */
SFA.sim({
  id:"ub-c07-replication", ch:"c07", tag:"Réplication",
  titre:"Réplication : fourches, origines et fragments d'Okazaki",
  resume:"Combien de temps, combien d'origines, combien de fragments pour copier un génome ?",
  but:"Lance la réplication : les bulles s'ouvrent à partir de chaque origine et les fourches avancent. Choisis un organisme (ou règle les curseurs) : durée de réplication, origines nécessaires, nombre de fragments d'Okazaki.",
  aRetenir:"Une origine bidirectionnelle = 2 fourches. Durée t = G / (2·N·v), avec G taille répliquée (pb), N origines actives, v vitesse d'une fourche (nt/s). Brin avancé : synthèse continue ; brin retardé : fragments d'Okazaki (≈ 1 000 à 2 000 nt chez les procaryotes, ≈ 100 à 200 nt chez les eucaryotes), chacun amorcé par une amorce d'ARN. E. coli : une origine, ≈ 40 min ; humain : des milliers d'origines.",
  piege:"« Temps minimal » : il suppose que toutes les origines s'activent en même temps ; chez l'humain elles s'activent de façon échelonnée, la phase S dure ≈ 8 h et ≈ 30 000 à 50 000 origines sont utilisées. Les vitesses sont des ordres de grandeur.",
  build:function(k,S){
    var c = k.canvas(400), B = S.bio, pal = S.draw.palette, prog = 0, play = true;
    var org = k.seg("Organisme", [["e","E. coli"],["h","Cellule humaine (2n)"]], "e", function(v){
      if (v === "e"){ vit.set(1000); ori.set(1); frag.set(1500); } else { vit.set(50); ori.set(40000); frag.set(200); } prog = 0; play = true;
    });
    var vit = k.slider("Vitesse d'une fourche", 10, 1000, 10, 1000, "nt/s");
    var ori = k.slider("Origines actives", 1, 50000, 1, 1, "");
    var frag = k.slider("Taille d'un fragment d'Okazaki", 100, 2000, 100, 1500, "nt");
    var ro = k.readouts(["Durée minimale","Origines pour S = 8 h","Fragments d'Okazaki","Amorces d'ARN"]);
    function fmtT(t){ return t < 1 ? S.fmt(t * 1000, 1) + " ms" : t < 120 ? S.fmt(t, 1) + " s" : t < 7200 ? S.fmt(t / 60, 1) + " min" : S.fmt(t / 3600, 1) + " h"; }
    function fmtN(n){ return Math.round(n).toLocaleString("fr-BE"); }
    c.pointer(function(t, p){ if(t === "down" || t === "drag"){ play = false; prog = Math.max(0, Math.min(1, (p.x - 20) / (c.W - 40))); k.redraw(); } });
    function frame(dt){
      var ctx = c.ctx, W = c.W, H = c.H; c.clear(); B.bg(c, "#fbfdff", "#eef3f9");
      var g = org.value === "e" ? 4.6e6 : 6.4e9, N = ori.value, v = vit.value, L = frag.value;
      var t = g / (2 * N * v), need = g / (2 * v * 28800), nfr = g / L, forks = 2 * N;
      if (play){ prog = Math.min(1, prog + dt / 5); if (prog >= 1) play = false; }
      var n = Math.min(N, 5), x0 = 24, x1 = W - 24, seg = (x1 - x0) / n, y = 118, th = 12;
      S.draw.text(c, n < N ? "Chromosome (" + n + " origines dessinées sur " + fmtN(N) + ")" : org.value === "e" ? "Chromosome circulaire d'E. coli (représenté à plat)" : "Un chromosome humain (représenté à plat)", x0, 20, {align:"left", size:11.5, color:pal.ink});
      /* ADN parental */
      ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.moveTo(x0, y + 22); ctx.lineTo(x1, y + 22); ctx.stroke();
      for (var i = 0; i < n; i++){
        var cx = x0 + seg * (i + .5), half = seg / 2 * prog;
        /* bulle : deux brins parentaux écartés, brins fils */
        var bh = 16 * Math.min(1, prog * 6) + 4;
        if (half > 1){
          ctx.fillStyle = "#fbfdff"; ctx.fillRect(cx - half, y - 1, half * 2, 24);
          ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx - half, y); ctx.quadraticCurveTo(cx, y - bh, cx + half, y); ctx.moveTo(cx - half, y + 22); ctx.quadraticCurveTo(cx, y + 22 + bh, cx + half, y + 22); ctx.stroke();
          /* brins fils : avancé vers la fourche, retardé en fragments */
          ctx.lineWidth = 3; ctx.strokeStyle = pal.green; ctx.beginPath(); ctx.moveTo(cx, y - bh * .5 + 2); ctx.lineTo(cx + half - 2, y - 2); ctx.stroke();
          ctx.strokeStyle = pal.green; ctx.beginPath(); ctx.moveTo(cx, y + 22 + bh * .5 - 2); ctx.lineTo(cx - half + 2, y + 24); ctx.stroke();
          var nf = Math.max(2, Math.min(14, Math.round(half / 14)));
          ctx.strokeStyle = pal.red; ctx.lineWidth = 3; for (var q = 0; q < nf; q++){ var u0 = (q + .1) / nf, u1 = (q + .85) / nf; ctx.beginPath(); ctx.moveTo(cx + half * u1, y - 3 - bh * .5 * (1 - u1) + 0); ctx.lineTo(cx + half * u0, y - 3 - bh * .5 * (1 - u0)); ctx.stroke(); }
          for (q = 0; q < nf; q++){ var w0 = (q + .1) / nf, w1 = (q + .85) / nf; ctx.beginPath(); ctx.moveTo(cx - half * w0, y + 25 + bh * .5 * (1 - w0)); ctx.lineTo(cx - half * w1, y + 25 + bh * .5 * (1 - w1)); ctx.stroke(); }
          B.ball(c, cx + half, y + 11, 6.5, pal.violet); B.ball(c, cx - half, y + 11, 6.5, pal.violet);
        }
        B.ball(c, cx, y + 11, 4.5, pal.amber); if (prog < .12) S.draw.label(c, "origine", cx, y + 46, {size:9.5, color:pal.amber});
      }
      /* légende */
      S.draw.legend(c, [[pal.green, "brin avancé (continu)"], [pal.red, "brin retardé : fragments d'Okazaki"], [pal.violet, "hélicase (fourche)"]], 14, 168, {box:false});
      /* barre durée */
      var by = H - 100, bw = W - 40, fr = Math.min(1, t / 28800);
      S.draw.text(c, "Durée comparée à la phase S (8 h)", 20, by - 12, {align:"left", size:12, color:pal.ink});
      ctx.fillStyle = "#e3e7ed"; S.draw.rrect(c, 20, by, bw, 18, 9); ctx.fill(); ctx.fillStyle = t <= 28800 ? pal.green : pal.red; S.draw.rrect(c, 20, by, Math.max(14, fr * bw), 18, 9); ctx.fill();
      S.draw.text(c, (t > 28800 ? "dépasse la phase S : " : "") + fmtT(t), fr > .6 ? 30 : 20 + fr * bw + 10, by + 9, {align:"left", size:11, color:fr > .6 ? "#fff" : pal.ink});
      /* curseur de lecture */
      var sx = 20 + prog * (W - 40); ctx.strokeStyle = pal.acc; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, 34); ctx.lineTo(sx, y - 14); ctx.stroke(); B.ball(c, sx, 32, 5, pal.acc);
      S.draw.label(c, "t = " + fmtT(t * prog) + " · " + Math.round(prog * 100) + " % copié · " + fmtN(nfr * prog) + " fragments", W / 2, H - 38, {size:11.5, color:pal.acc});
      S.draw.text(c, "Fourches actives : " + fmtN(forks), 20, H - 14, {align:"left", size:11.5, color:pal.ink});
      if (W > 560) S.draw.text(c, "glisse sur le schéma pour avancer dans le temps", W - 20, H - 14, {align:"right", size:10, color:pal.grey});
      ro.set(0, fmtT(t)); ro.set(1, Math.max(1, Math.ceil(need)).toLocaleString("fr-BE")); ro.set(2, fmtN(nfr)); ro.set(3, S.sci(nfr + forks, 2));
    }
    k.button("▶ Lancer la réplication", function(){ prog = 0; play = true; }, true);
    k.draw(function(){ frame(0); });
    var lp = k.loop(function(dt){ frame(dt); }); lp.play();
  }
});

/* 3. Transcription et maturation */
/* refonte vague 7 (29/12/2026) : la polymérase copie le gène, l'ARN sort avec ses introns en grandes boucles (longueurs à l'échelle), reçoit coiffe et queue, puis le splicéosome retire chaque intron en lasso ; sauter un exon change le cadre */
(function(){
var D = BIOX, EX = [120, 90, 100, 60, 209], IN = [1800, 2500, 900, 3200], TOT = 8979, COL = ["#1f5fae", "#0f8a86", "#7a53c4", "#2f8f55", "#b9502a"], GRI = "#93a1b5", PA = "#c2417c", CO = "#efbf1f", CT = "#806200";
var AA = {GAU: "Asp", CGG: "Arg", ACU: "Thr", AUC: "Ile", GGA: "Gly", CUC: "Leu", UGC: "Cys", CAA: "Gln", AUU: "Ile", GCC: "Ala", AAC: "Asn"}, SEQ = {3: "AUCGGACUC", 4: "AUUGCCAAC"};
/* pétale : contour en goutte de longueur L (px), ondulé pour garder la vraie longueur quand la place manque */
var AR = 0.27, CP = (function(){ var s = 0, p = null, i, f, q; for (i = 0; i <= 400; i++){ f = i / 400 * 2 * Math.PI; q = [1 - Math.cos(f), AR * 1.3 * Math.sin(f) * Math.sin(f / 2)]; if (p) s += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; } return s; })();
SFA.sim({
  id:"ub-c07-maturation-arn", ch:"c07", tag:"Épissage",
  titre:"Maturation de l'ARN pré-messager : coiffe, épissage, queue poly(A)",
  resume:"8 979 nucléotides copiés, 579 gardés : regarde la coiffe, la queue poly(A) et le splicéosome qui retire les introns. Puis saute un exon : le cadre de lecture tient-il ?",
  but:"Regarde l'ARN sortir de la polymérase, puis ses introns partir un par un. Clique sur l'exon 2, 3 ou 4 pour le sauter (épissage alternatif) et lis ce qui arrive au cadre de lecture. Retire la coiffe ou raccourcis la queue poly(A) : que devient l'ARNm ?",
  aRetenir:"Chez les eucaryotes, le pré-ARNm est coiffé en 5′ (7-méthylguanosine), épissé (introns retirés par le splicéosome) et polyadénylé en 3′. Coiffe et queue poly(A) protègent l'ARNm de la dégradation et favorisent l'initiation de la traduction. L'épissage alternatif produit plusieurs ARNm (donc protéines) à partir d'un gène ; un exon dont la longueur n'est pas multiple de 3 déplace le cadre de lecture s'il est sauté.",
  piege:"Les introns sont retirés de l'ARN, pas de l'ADN ; les exons sont conservés (« exons = expressed »). Le saut d'un exon de longueur multiple de 3 conserve le cadre ; sinon décalage. Gène didactique : longueurs choisies pour l'exercice, les parties 5′ et 3′ non traduites ne sont pas séparées.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), GE = {hit: []}, MEM = {}, st = {T: 0, tr: TOT, mg: 1, s: [1, 1, 1, 1], q: 99, z: 1, cap: 1, pa: 1, dna: 0, deg: 0, tuiles: 1, al: 1};
    var cap = k.toggle("Coiffe en 5′", true, function(){ stop(); st.q = Math.min(st.q, fin()); st.deg = 0; }), pa = k.slider("Queue poly(A)", 0, 250, 10, 200, "nt", function(){ stop(); st.deg = 0; }), sk = [2, 3, 4].map(function(i){ return k.toggle("Sauter l'exon " + i, false, function(){ stop(); rejoue(); }); });
    k.button("Rejouer l'épissage", function(){ stop(); rejoue(); }, true); k.button("Depuis la transcription", function(){ stop(); st.q = -5.4; st.deg = 0; });
    var demo = D.demo(k, prep), ro = k.readouts(["Pré-ARNm", "ARNm mature (sans la queue)", "Cadre de lecture", "Stabilité"]), nt = D.note(k);
    function rejoue(){ st.q = 0; st.deg = 0; }
    function saute(){ return [false, sk[0].value, sk[1].value, sk[2].value, false]; }
    function evts(){ var K = saute(), E = [], a = 0, b; for (b = 1; b < 5; b++) if (!K[b]){ E.push([a, b]); a = b; } return E; }
    function liste(L){ return L.length < 3 ? L.join(" et ") : L.slice(0, -1).join(", ") + " et " + L[L.length - 1]; }
    function fin(){ return 0.7 + evts().length * 1.35 + 0.3; }
    function stop(){ if (demo.on){ demo.stop(); st.q = 99; st.al = 1; st.tuiles = 1; st.deg = 0; vie(0); } }
    function pose3(a, b, d){ sk[0].set(a); sk[1].set(b); sk[2].set(d); }
    function prep(){ cap.set(true); pa.set(200); pose3(false, false, false); st.deg = 0; drive(0); }
    /* ---- démo ---- */
    var T2 = 5.5, T3 = 8, T4 = 14.6, T5 = 17.4, T6 = 21.7, T7 = 24.6, T8 = 28, TF = 31;
    function drive(t){ var i, E = 0; st.s = [0, 0, 0, 0]; st.mg = 0; st.tuiles = t >= T5 ? 1 : 0;
      st.dna = 1 - D.e(t, 5.2, 5.9); st.tr = TOT * Math.pow(D.u(t, -0.1, 5), 1.5); st.cap = D.u(t, 0.15, 0.65); st.pa = D.e(t, 6, 7.2); st.al = Math.min(D.u(t, -0.2, 0.2), 1 - D.u(t, TF - 0.3, TF));
      if (t < T5){ pose3(false, false, false); st.s = [D.u(t, 8.1, 11), D.u(t, 11, 12.5), D.u(t, 12.1, 13.5), D.u(t, 13, 14.4)]; st.z = D.e(t, 14, 14.8); }
      else { var t0 = t < T7 ? T5 : T7, s3 = t < T7; pose3(!s3, s3, false); st.al = Math.min(st.al, t < T7 ? D.u(t, T5, T5 + 0.35) : D.u(t, T7, T7 + 0.35)); if (t < T5 + 0.36 && t >= T5 || t >= T7 && t < T7 + 0.36) { } st.mg = D.e(t, t0 + 0.5, t0 + 1.4); st.s = [D.u(t, t0 + 1.4, t0 + 2.6), D.u(t, t0 + 1.9, t0 + 3.1), D.u(t, t0 + 2.4, t0 + 3.6), 0]; st.z = D.e(t, t0 + 3.3, t0 + 4); }
      return t > TF; }
    /* hors démo : q < 0 transcription, puis 0 à fin() épissage */
    function vie(dt){ var q = st.q = Math.min(st.q + dt, 1e3), n = evts().length, i; st.dna = q < 0 ? 1 - D.e(q, -0.5, 0) : 0; st.tr = q < 0 ? TOT * Math.pow(D.u(q, -5.4, -0.7), 1.5) : TOT; st.cap = q < 0 ? D.u(q, -5.2, -4.7) : 1; st.pa = q < 0 ? D.e(q, -0.7, 0) : 1; st.mg = D.e(q, 0.05, 0.7); st.s = [0, 0, 0, 0]; for (i = 0; i < n; i++) st.s[i] = D.u(q, 0.7 + i * 1.1, 0.7 + i * 1.1 + 1.6); st.z = D.e(q, fin() - 0.6, fin() + 0.2); st.tuiles = 1;
      var mal = q > fin() + 0.4 && (!cap.value || pa.value < 30); st.deg = mal ? Math.min(1, st.deg + dt / 5) : 0; if (st.deg >= 1){ st.hold = (st.hold || 0) + dt; if (st.hold > 1.6){ st.deg = 0.001; st.hold = 0; } } }
    D.ptr(c, V, function(ty, p){ var h = null; GE.hit.forEach(function(b){ if (p.x > b[0] && p.x < b[2] && p.y > b[1] && p.y < b[3]) h = b[4]; }); if (ty === "move") c.cv.style.cursor = h != null ? "pointer" : "default"; if (ty === "down" && h != null){ stop(); sk[h - 1].set(!sk[h - 1].value); rejoue(); } });
    /* protéines en volume */
    var PR = {}; function prot(ctx, nm, x, y, w, h, cols, al, n){ if (al <= 0.01) return; if (!PR[nm]){ var r = D.rng(nm.length * 131 + 7), i, a, b, q, L = []; for (i = 0; i < (n || 150); i++){ a = r() * 6.2832; b = Math.acos(2 * r() - 1); q = 0.8 + 0.2 * r(); L.push([Math.sin(b) * Math.cos(a) * q, Math.sin(b) * Math.sin(a) * q, Math.cos(b) * q, 0.16 + 0.05 * r(), i % cols.length]); } PR[nm] = L; }
      var R = PR[nm].map(function(b){ return [b[0] * w * 0.42, b[1] * h * 0.42, b[2] * w * 0.36, b[3] * w * 0.5, cols[b[4]]]; }); ctx.save(); ctx.globalAlpha *= al; D.putSurf(ctx, nm, R, x, y, w + 8, h + 8, {edge: w * 0.05, prof: w * 0.5}); ctx.restore(); }
    /* double hélice d'ADN horizontale */
    function adn(ctx, x0, x1, y, al, ph){ if (al <= 0.01) return; ctx.save(); ctx.globalAlpha *= al; var i, x, A = 8, la = 34, P = [[], []], f; for (x = x0; x <= x1; x += 5.7){ f = (x - ph) / la * 2 * Math.PI; var a = Math.sin(f) * A, b = Math.sin(f + 2.4) * A; ctx.strokeStyle = "#b8c4d4"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y + a); ctx.lineTo(x, y + b); ctx.stroke(); }
      [2.4, 0].forEach(function(d, m){ for (var pass = 0; pass < 2; pass++){ P = []; for (x = x0; x <= x1 + 2; x += 2){ f = (x - ph) / la * 2 * Math.PI + d; if ((Math.cos(f) > 0) === !!pass) P.push([x, y + Math.sin(f) * A]); else if (P.length){ if (P.length > 1) D.tube(ctx, P, 4.4, m ? "#5d7aa5" : "#7f97ba", {cap: "butt"}); P = []; } } if (P.length > 1) D.tube(ctx, P, 4.4, m ? "#5d7aa5" : "#7f97ba", {cap: "butt"}); } }); ctx.restore(); }
    /* position d'un point de pétale : L longueur (px), th inclinaison, f fraction parcourue ; hx = hauteur maximale */
    function petale(L, th, f, hx, ph, gap){ var b = Math.min(L / 1.3 / CP, hx / 2), ka = b > 0 ? Math.max(1, L / (CP * b)) : 1, g = f * 2 * Math.PI, u = b * (1 - Math.cos(g)), v = -AR * 1.3 * b * Math.sin(g) * Math.sin(g / 2), la = 21, am = Math.min(9.5, la / Math.PI * Math.sqrt(ka - 1) * 1.12), en = Math.min(1, Math.min(f, 1 - f) * L / 60), w = am * en * Math.sin(f * CP * b / la * 2 * Math.PI + ph), tx = Math.sin(g), ty = -AR * 1.3 * (Math.cos(g) * Math.sin(g / 2) + 0.5 * Math.sin(g) * Math.cos(g / 2)), l = Math.hypot(tx, ty) || 1; u += -ty / l * w; v += tx / l * w; return [v * Math.cos(th) + u * Math.sin(th) + (f - 0.5) * gap, -(u * Math.cos(th) - v * Math.sin(th))]; }
    function angles(L){ var W = L.map(function(l){ return D.clamp(l / 260, 0, 1); }), s = W.reduce(function(a, b){ return a + b; }, 0) || 1, x = 0, sp = 0.41 * s; return W.map(function(w){ var th = ((x + w / 2) / s - 0.5) * sp; x += w; return th; }); }
    /* ---- l'ARN entier : liste de morceaux avec leur ligne, dans le repère de la ligne des exons (0 = début de E1) ---- */
    function arn(pn, pl, hx, gapN){ var K = saute(), E = evts(), tr = st.tr, mg = K.some(Boolean) ? st.mg : 1, i, j, off = 0, SG = [], pre = [], ph = st.T * 1.3; for (i = 0; i < 5; i++){ pre.push({k: "e", i: i, a: off, l: EX[i]}); off += EX[i]; if (i < 4){ pre.push({k: "i", i: i, a: off, l: IN[i]}); off += IN[i]; } }
      pre.forEach(function(q){ q.v = D.clamp(tr - q.a, 0, q.l); });
      var th0 = angles(pre.filter(function(q){ return q.k === "i"; }).map(function(q){ return q.v; })), th1 = angles(E.map(function(e, m){ var L = 0; pre.forEach(function(q){ if (q.a >= pre[2 * e[0]].a + EX[e[0]] - 0.5 && q.a < pre[2 * e[1]].a - 0.5) L += q.v; }); return L * (1 - D.u(st.s[m], 0.55, 0.95)); }));
      /* abscisses de la ligne : configuration 0 (tous les exons posés), configuration 1 (exons sautés dans la boucle) */
      var x0 = 0, x1 = 0, GA = 0; for (i = 0; i < 5; i++){ var e = pre[2 * i], g = 0; e.x0 = x0; x0 += e.v * pn; if (i < 4){ g = pre[2 * i + 1].v > 0 ? gapN : 0; pre[2 * i + 1].x0 = x0 + g / 2; pre[2 * i + 1].g0 = g; x0 += g; } }
      E.forEach(function(e, m){ var q = pre[2 * e[0]]; if (m === 0){ q.x1 = 0; x1 = q.v * pn; } var g = pre[2 * e[0] + 1].v > 0 ? gapN * (1 - D.e(st.s[m], 0.3, 0.62)) : 0; e.x = x1 + g / 2; e.g = g; x1 += g; pre[2 * e[1]].x1 = x1; x1 += pre[2 * e[1]].v * pn; });
      pre.forEach(function(q, n){ if (q.v <= 0) return; if (q.k === "e" && !K[q.i]){ var X = D.lerp(q.x0, q.x1 == null ? q.x0 : q.x1, mg); SG.push({k: "e", i: q.i, P: [[X, 0], [X + q.v * pn, 0]], x: X, w: q.v * pn, c: COL[q.i], v: q.v / q.l}); } });
      E.forEach(function(e, m){ var G = pre.slice(2 * e[0] + 1, 2 * e[1]), Lt = 0, acc = 0, s = st.s[m], out = [], C = null; G.forEach(function(q){ Lt += q.v; }); if (Lt <= 0) return; var up = D.e(s, 0.62, 1), cl = D.e(s, 0.3, 0.5), O = petale(Lt * pl, th1[m], 0.955, hx, ph + m, e.g), O0 = petale(Lt * pl, th1[m], 0, hx, ph + m, e.g);
        G.forEach(function(q){ var n = Math.max(2, Math.ceil(q.v * pl / 3.2)), P = [], h; for (h = 0; h <= n; h++){ var fl = h / n, ft = (acc + fl * q.v) / Lt, p1 = petale(Lt * pl, th1[m], ft, hx, ph + m, e.g), p0 = q.k === "i" ? petale(q.v * pl, th0[q.i], fl, hx, ph + q.i, q.g0) : [q.x0 + fl * q.v * pn, 0]; p1 = [p1[0] + e.x, p1[1]]; if (q.k === "i") p0 = [p0[0] + q.x0, p0[1]];
              if (cl > 0){ var de = cl * Math.max(0, 1 - ft / 0.12); p1 = [p1[0] + (O[0] - O0[0]) * de * de, p1[1] + (O[1] - O0[1]) * de * de]; } P.push([D.lerp(p0[0], p1[0], mg), D.lerp(p0[1], p1[1], mg)]); } acc += q.v;
          out.push({k: q.k === "i" ? "i" : "x", i: q.i, P: P, c: q.k === "i" ? GRI : COL[q.i], al: 1 - 0.3 * D.u(s, 0.72, 1), m: m, v: q.v, up: up, th: th1[m]}); });
        var cx = 0, cy = 0, nn = 0, yy = 0; out.forEach(function(q){ q.P.forEach(function(p){ cx += p[0]; cy += p[1]; nn++; yy = Math.min(yy, p[1]); }); }); out.forEach(function(q){ q.ce = [cx / nn, cy / nn]; SG.push(q); });
        e.s = s; e.th = th1[m]; });
      return {S: SG, w: D.lerp(x0, x1, mg), E: E}; }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), t = demo.on ? demo.t : -1, K = saute(), len = 0, i, big, sm, ha = D.halo(ctx); for (i = 0; i < 5; i++) if (!K[i]) len += EX[i]; var ok = len % 3 === 0, cod = Math.floor(len / 3), E0 = evts(), fini = demo.on ? t >= T4 - 0.1 && t < T5 || t >= T6 - 0.4 && t < T7 || t >= T8 - 0.1 : st.q >= fin() - 0.3, nS = [2, 3, 4].filter(function(j){ return K[j - 1]; }), som = 0; nS.forEach(function(j){ som += EX[j - 1]; });
      /* ---- bandeau ---- */
      if (demo.on){ var H = D.at(t, [[0, "Un gène de 8 979 nucléotides", ["que va-t-il en rester dans l'ARN messager ?", "qu'en reste-t-il dans l'ARNm ?"]], [1.7, "La coiffe est déjà posée", ["en 5′, après 20 à 30 nucléotides copiés"]], [3.7, "Pré-ARNm : exons et introns", ["5 exons en couleur, 4 introns en gris, à l'échelle"]], [T2 + 0.3, "Queue poly(A) : 200 A", ["ajoutés en 3′ après coupure, sans modèle ADN"]], [T3, "Épissage : un intron s'en va", ["le splicéosome le referme en lasso et recolle les exons", "refermé en lasso par le splicéosome"]], [11.1, "Exon contre exon", ["les introns quittent l'ARN, pas l'ADN"]], [T4 - 0.1, "ARNm : 579 nt sur 8 979", ["il reste 6,4 % du pré-ARNm, soit 193 codons"], "G"], [T5, "Et si on saute l'exon 3 ?", ["il part avec ses deux introns : épissage alternatif", "il part avec ses deux introns"]], [T6 - 0.4, "479 nt : cadre décalé", ["100 n'est pas un multiple de 3 : la suite est mal lue", "100 n'est pas un multiple de 3"], "R"], [T7, "On saute plutôt l'exon 2", ["90 nucléotides : multiple de 3 ?"]], [T8 - 0.1, "489 nt : cadre conservé", ["90 = 3 × 30 : une protéine plus courte, bien lue"], "G"]]); big = [[H[1], H[3] === "G" ? D.GREEN : H[3] === "R" ? D.RED : D.INK]]; sm = H[2]; }
      else if (st.q < 0){ big = "Transcription en cours"; sm = ["l'ARN polymérase copie le gène ; la coiffe se pose en 5′", "la polymérase copie le gène"]; }
      else if (!fini){ big = "Épissage en cours"; sm = [nS.length ? "exon" + (nS.length > 1 ? "s " : " ") + liste(nS) + " sauté" + (nS.length > 1 ? "s" : "") + " : " + (nS.length > 1 ? "ils partent" : "il part") + " avec les introns" : "le splicéosome retire les introns un par un"]; }
      else if (!cap.value){ big = [["Sans coiffe : vite dégradé", D.RED]]; sm = ["exonucléases 5′ → 3′, et le ribosome se fixe mal"]; }
      else if (pa.value < 30){ big = [["Queue trop courte : dégradé", D.RED]]; sm = [pa.value ? pa.value + " A ne suffisent pas à protéger le bout 3′" : "sans queue poly(A), le bout 3′ est attaqué"]; }
      else { big = [[len + " nt : cadre " + (ok ? "conservé" : "décalé"), ok ? D.GREEN : D.RED]]; sm = [!nS.length ? "579 = 3 × 193 codons, sur 8 979 nt copiés" : (nS.length > 1 ? "exons " : "exon ") + liste(nS) + " : " + som + " nt" + (ok ? " = 3 × " + som / 3 + ", la suite est bien lue" : ", pas un multiple de 3"), som + (ok ? " = 3 × " + som / 3 : " n'est pas un multiple de 3")]; }
      D.head(ctx, W, big, sm, null);
      /* ---- noyau : ADN, polymérase, ARN ---- */
      var X0 = 10, w = W - 20, Y1 = 90, H1 = 334, Y2 = 432, H2 = 178, p0 = mob ? 0.175 : 0.235, pm = Math.min(0.56, (w - 96) / (len + pa.value)), pn = D.lerp(p0, pm, st.z), gN = 11, hx = 216, yb = Y1 + H1 - 78 - 42 * st.z, R = arn(pn, p0, hx, gN), th = D.lerp(mob ? 11 : 12.5, 17, st.z), paL = pa.value * pn * st.pa, dna = st.dna, HT = []; D.card(ctx, X0, Y1, w, H1); D.card(ctx, X0, Y2, w, H2);
      var bg = 0, bd = R.w + paL; R.S.forEach(function(q){ if (q.k === "i" && q.up < 1) q.P.forEach(function(p){ bg = Math.min(bg, p[0] * (1 - q.up)); bd = Math.max(bd, D.lerp(p[0], R.w + paL, q.up)); }); }); var xp = D.lerp(X0 + 66, W / 2 + (mob ? 16 : 24), st.tr / TOT); xp = Math.max(xp, Math.min(X0 + 14 + Math.max(-bg, 74) + R.w, X0 + w - 10 - (bd - R.w))); var xc = (W - (bd - bg)) / 2 - bg + (bg > -20 ? 4 : 0) + Math.max(0, D.lerp(64 + bg, 0, st.z) * 0.5), xr = D.lerp(xc, xp - R.w, dna > 0 ? D.ease(dna) : 0), yd = Y1 + H1 - 34;
      var nE = R.E.length, kp = Math.min(0.6, 0.9 * w / nE / 92); function sx(q){ return [xr + q[0], yb + q[1]]; }
      /* lasso libéré : il se redresse et se range en haut, à la même échelle pour tous */
      function px(q, p){ var a = sx(p); if (!q.up) return a; var C = sx(q.ce), g = -q.th * q.up, dx = a[0] - C[0], dy = a[1] - C[1], z = D.lerp(1, kp, q.up), pk = [X0 + w * (q.m + 0.5) / nE, Y1 + 100]; return [D.lerp(C[0], pk[0], q.up) + (dx * Math.cos(g) - dy * Math.sin(g)) * z, D.lerp(C[1], pk[1], q.up) + (dx * Math.sin(g) + dy * Math.cos(g)) * z]; }
      function trait(q){ return q.S || (q.S = q.P.map(function(p){ return px(q, p); })); }
      var LB = [], ecl = D.lerp(0, 0.72, D.ease(st.deg)), dS = !cap.value ? ecl * R.w : 0, dE = cap.value && st.deg ? ecl * (R.w + paL) : 0;
      D.clip(ctx, X0 + 1, Y1 + 1, w - 2, H1 - 2, 12, function(){ D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, Y1, 0, Y1 + H1, dk ? [[0, "#17273f"], [1, "#122036"]] : [[0, "#fbfcfe"], [1, "#eef2f8"]]); ctx.fillRect(X0, Y1, w, H1); ctx.globalAlpha *= st.al;
        adn(ctx, X0 - 4, X0 + w + 4, yd, dna, 0);
        if (dna > 0.01) prot(ctx, "pol2x", xp + 14, yd - 8, 74, 60, ["#c7a9d6", "#bb9ccd", "#d0b5dd"], dna);
        /* splicéosomes derrière l'ARN */
        R.E.forEach(function(e, m){ if (e.s == null) return; var a = Math.min(D.u(e.s, 0, 0.18), 1 - D.u(e.s, 0.7, 0.95)); if (a > 0){ var q = sx([e.x, 0]), z = D.e(e.s, 0, 0.2); prot(ctx, "splice", q[0] + (1 - z) * 60, q[1] - 14 - (1 - z) * 50, mob ? 58 : 70, mob ? 48 : 58, ["#8cc7bd", "#7dbbb1", "#9bd0c7"], a); } });
        /* introns, puis exons, coiffe et queue */
        R.S.forEach(function(q){ if (q.k !== "e"){ ctx.save(); ctx.globalAlpha *= q.al; D.tube(ctx, trait(q), (q.k === "x" ? th : mob ? 4.4 : 5.2) * D.lerp(1, 0.75, q.up), q.c, {cap: q.k === "x" ? "butt" : "round"}); ctx.restore(); if (q.k === "x" && q.al > 0.3){ var mi = trait(q)[q.P.length >> 1]; LB.push(["E" + (q.i + 1), mi[0], mi[1], q.c, q.al, 1]); } } });
        if (paL > 1 && dE < R.w + paL){ var pe = Math.max(0, paL - dE); if (pe > 0.5) D.tube(ctx, [sx([R.w - 1, 0]), sx([R.w + pe, 0])], th * 0.62, PA, {cap: "butt"}); }
        R.S.forEach(function(q){ if (q.k !== "e") return; var a = Math.max(q.x, dS), b = Math.min(q.x + q.w, R.w + paL - dE); if (b - a > 0.4) D.tube(ctx, [sx([a, 0]), sx([b, 0])], th, q.c, {cap: "butt"}); LB.push(["E" + (q.i + 1), sx([q.x + q.w / 2, 0])[0], yb + th / 2 + 12, q.c, b - a > 0.5 * q.w && q.v >= 1 ? 1 : 0, 0]); if (q.i > 0 && q.i < 4 && q.v >= 1) HT.push([sx([q.x, 0])[0] - 5, yb - 16, sx([q.x + q.w, 0])[0] + 5, yb + 26, q.i]); });
        /* coiffe */
        var ca = cap.value ? st.cap : 0; if (ca > 0 && st.tr > 40){ var zc = D.ease(ca), cx = xr - th * 0.45 - (1 - zc) * 50, cy = yb - (1 - zc) * 70; D.ball(ctx, cx, cy, th * 0.72, CO, Math.min(1, ca * 3)); GE.co = [cx, cy]; } else GE.co = null;
        /* dégradation */
        if (st.deg > 0.001){ var xd = !cap.value ? xr + dS : xr + R.w + paL - dE; prot(ctx, "nucle", xd + (cap.value ? 10 : -10), yb, 46, 42, ["#e0a7a0", "#d6958d", "#e8b8b1"], 1, 110); for (i = 0; i < 9; i++){ var fz = (st.T * 0.55 + i / 9) % 1; D.disc(ctx, xd + (cap.value ? 1 : -1) * (14 + 36 * fz) , yb + (i % 2 ? 1 : -1) * (6 + 46 * fz) * (0.5 + (i % 3) * 0.25), 2.4 * (1 - fz * 0.6), COL[i % 5]); } }
        if (dna > 0.01) prot(ctx, "polav", xp + 4, yd - 26, 44, 28, ["#d9c1e4", "#ceb3dc", "#c4a6d4"], dna, 70); }); });
      GE.hit = HT;
      /* textes de la scène */
      ctx.save(); ctx.globalAlpha = st.al; var PO = D.poser(ctx, [X0 + 6, Y1 + 5, X0 + w - 6, Y1 + H1 - 5]), ls = mob ? 13.5 : 15, prevx = -99; R.S.forEach(function(q){ if (q.k !== "e" && q.al > 0.25) PO.line(trait(q), 4); }); PO.line([sx([0, 0]), sx([R.w + paL, 0])], th / 2 + 2); if (dna > 0.05) PO.O.push([X0, yd - 13, X0 + w, yd + 12, 1]);
      LB.forEach(function(q){ if (q[4] < 0.3) return; ctx.save(); ctx.globalAlpha *= q[4]; var L = D.tw(ctx, q[0], 13.5, 800); if (q[5]) PO.put(q[0], [[q[1] + 11, q[2]], [q[1] - 11, q[2], "right"], [q[1], q[2] - 16, "center"], [q[1], q[2] + 18, "center"]], {s: 13.5, c: q[3], tient: 25, mem: MEM, key: "x" + q[0]}); else { if (dna > 0.05) q[1] = Math.min(q[1], xp - 27 - L / 2); if (q[1] - L / 2 < prevx + 4) q[1] = prevx + 4 + L / 2; if (dna > 0.05 && q[1] + L / 2 > xp - 25){ ctx.restore(); return; } D.T(ctx, q[0], q[1], q[2], {s: 13.5, w: 800, c: q[3], halo: ha}); prevx = q[1] + L / 2; PO.O.push([q[1] - L / 2, q[2] - 8, q[1] + L / 2, q[2] + 8, 1]); } ctx.restore(); });
      if (dna > 0.6){ D.T(ctx, "ADN", 24, yd + 21, {s: 13.5, w: 800, c: "#4a6793", a: "left", halo: ha}); var tp0 = D.pick(ctx, ["ARN polymérase"], 13.5, 800, 999), lp0 = D.tw(ctx, tp0, 13.5, 800), PQ = D.poser(ctx, [X0 + 6, Y1 + 5, X0 + w - 6, Y1 + H1 - 4]); R.S.forEach(function(q){ if (q.k === "i") PQ.line(trait(q), 3); }); PQ.O.push([xp - 24, yd - 42, xp + 52, yd + 26, 1], [X0, yd - 11, X0 + w, yd + 11], [X0, yd + 12, 54, yd + 32, 1]); PQ.put(tp0, [[xp + 58, yd - 32], [W - 24, yd - 32, "right"], [W - 24, yd - 20, "right"], [W - 24, yd + 21, "right"], [xp - 30, yd + 21, "right"], [xp + 58, yd + 21]], {s: 13.5, c: "#7d5596", mem: MEM, key: "pol"}); }
      if (GE.co && st.cap > 0.8 && !(st.deg > 0)) PO.put("coiffe", [[GE.co[0] - th * 0.72 - 5, yb + 2, "right"], [GE.co[0] - th * 0.72 - 5, yb + 10, "right"], [GE.co[0], yb + th / 2 + 30, "center"], [GE.co[0] - 8, yb - 20, "right"], [GE.co[0], yb - 26, "center"]], {s: 13.5, c: CT, mem: MEM, key: "co"});
      if (paL > 6 && st.pa > 0.7 && !(dE > paL * 0.7)) PO.put("poly(A)", [[xr + R.w + paL / 2 + 8, yb - th / 2 - 12, "center"], [xr + R.w + paL + 6, yb], [xr + R.w + paL / 2 + 6, yb + th / 2 + 30, "center"], [xr + R.w + paL / 2, yb - 34, "center"]], {s: 13.5, c: PA, mem: MEM, key: "pa"});
      { R.S.forEach(function(q){ if (q.k !== "i" || q.up > 0.02 || q.v < IN[q.i] * 0.999 || st.mg > 0.45 && R.E[q.m][1] - R.E[q.m][0] > 1) return; var m = [0, 0], a = trait(q), i1 = a[a.length >> 1]; a.forEach(function(p){ m[0] += p[0] / a.length; m[1] += p[1] / a.length; }); var bx = PO.put(D.fx(IN[q.i], 0) + " nt", [[m[0], m[1] - 6, "center"], [i1[0], i1[1] - 13, "center"], [i1[0] + 12, i1[1] - 13, "center"], [i1[0] - 12, i1[1] - 13, "center"], [i1[0] + 24, i1[1] - 14, "center"], [i1[0] - 24, i1[1] - 14, "center"], [i1[0] + 10, i1[1]], [i1[0] - 10, i1[1], "right"], [i1[0], i1[1] + 18, "center"], [i1[0] + 14, i1[1] + 22], [i1[0] - 14, i1[1] + 22, "right"], [i1[0], i1[1] - 24, "center"], [i1[0], i1[1] - 36, "center"], [i1[0], i1[1] - 50, "center"]], {s: 13, c: D.MUT, seul: 1, mem: MEM, key: "i" + q.i}); if (bx && i1[1] - bx[3] > 9) D.line(ctx, [[(bx[0] + bx[2]) / 2, bx[3] + 1], [i1[0], i1[1] - 5]], D.MUT, 1.3); }); R.E.forEach(function(e, m){ if (e[1] - e[0] > 1 && st.mg > 0.45){ var Lt = 0, a = 1e9, ax = 0, G = R.S.filter(function(q){ return q.m === m; }), cx = 0, cy = 0, nn = 0; if (G.length && !(G[0].up > 0.98)){ G.forEach(function(q){ Lt += q.v; trait(q).forEach(function(p){ cx += p[0]; cy += p[1]; nn++; if (p[1] < a){ a = p[1]; ax = p[0]; } }); }); cx /= nn; cy /= nn; PO.put(D.fx(Lt, 0) + " nt", [[ax, a - 13, "center"], [cx, a - 13, "center"], [ax, a - 24, "center"], [ax - 22, a - 13, "center"], [ax - 40, a - 8, "center"], [cx, cy - 6, "center"]], {s: 13.5, c: D.INK, mem: MEM, key: "tt" + m}); } } var a = 1e9, bs = 0, L = 0; R.S.forEach(function(q){ if (q.m !== m || !(q.up > 0.98)) return; L += q.v; trait(q).forEach(function(p){ a = Math.min(a, p[1]); bs = Math.max(bs, p[1]); }); }); if (L) PO.put(D.fx(L, 0) + " nt", [[X0 + w * (m + 0.5) / nE, a - 13, "center"], [X0 + w * (m + 0.5) / nE, a - 26, "center"], [X0 + w * (m + 0.5) / nE - 24, a - 13, "center"], [X0 + w * (m + 0.5) / nE - 42, a - 8, "center"], [X0 + w * (m + 0.5) / nE, bs + 13, "center"], [X0 + w * (m + 0.5) / nE, bs + 24, "center"]], {s: 13, c: D.MUT, seul: 1}); }); }
      R.E.forEach(function(e){ if (e.s > 0.12 && e.s < 0.72 && (demo.on ? t < 11 : true)){ var q = sx([e.x, 0]); PO.put("splicéosome", [[q[0], yb + th / 2 + 32, "center"], [q[0] + 6, yb + th / 2 + 32], [q[0] + 18, yb + th / 2 + 34], [q[0] + 44, yb - 18], [q[0] - 44, yb - 18, "right"]], {s: 13.5, c: "#1f7d70", seul: 1, mem: MEM, key: "sp" + e.x1}); } });
      if (R.E.every(function(e){ return e.s >= 1; })) D.T(ctx, nE > 1 ? "en haut : introns retirés" : "en haut : le lasso retiré", W / 2 + 4, Y1 + H1 - 20, {s: 13, w: 700, c: D.MUT, halo: ha});
      if (st.deg > 0.001) PO.put(cap.value ? "exosome 3′ → 5′" : "exonucléase 5′ → 3′", [[W / 2, yb - 46, "center"], [W / 2, yb + 50, "center"]], {s: 14, c: D.RED});
      /* échelle, en nucléotides */
      if (dna < 0.2){ var nb = pn > 0.36 ? 100 : pn > 0.24 ? 200 : 500, bp = nb * pn; D.line(ctx, [[24, Y1 + H1 - 14], [24 + bp, Y1 + H1 - 14]], D.INK, 3); D.T(ctx, nb + " nt", 24, Y1 + H1 - 27, {s: 13, w: 700, a: "left", halo: ha}); D.T(ctx, "noyau", W - 24, Y1 + H1 - 20, {s: 13, w: 700, a: "right", c: D.MUT, halo: ha}); }
      ctx.restore();
      /* ---- ARN messager agrandi ---- */
      var rs = Math.min(0.62, (W - 48 - 16) / 829), x = 24 + 15, yr = Y2 + 34, hr = 24, done, xs = [], TI = ["ARNm", " : " + len + " nt"], fr = !ok; D.T(ctx, fini ? "ARNm mature : " + len + " nt" : demo.on && t < T5 ? "les exons mis bout à bout" : !nS.length ? "ARNm : ? nt" : "sans " + (nS.length > 1 ? "les exons " : "l'exon ") + liste(nS) + " : ? nt", 24, Y2 + 17, {s: mob ? 14 : 15, w: 800, a: "left"});
      if (st.tuiles || t >= T4 - 0.1) D.T(ctx, !fini ? "? codons" : ok ? cod + " codons" : "3 × " + cod + " + " + len % 3, W - 24, Y2 + 17, {s: mob ? 14 : 15, w: 800, a: "right", c: !fini ? D.MUT : ok ? D.GREEN : D.RED}); else if (demo.on) D.T(ctx, st.tr < TOT ? "copié : " + D.fx(Math.round(st.tr), 0) + " nt" : "8\u202f979 nt copiés", W - 24, Y2 + 17, {s: mob ? 13.5 : 14.5, w: 800, a: "right", c: D.MUT});
      ctx.save(); ctx.globalAlpha = st.al; D.raw(ctx, function(){ if (cap.value && st.cap > 0.5) D.ball(ctx, 24 + 7, yr + hr / 2, 8, CO); for (i = 0; i < 5; i++){ if (K[i]) continue; var ev = 0, on = 1, off = 0, j; for (j = 0; j < i; j++) off += EX[j] + IN[j]; if (st.tr < off + EX[i]) continue; E0.forEach(function(e, m){ if ((e[0] === i || e[1] === i) && st.s[m] < 0.6) on = 0; }); var wi = EX[i] * rs, cc = D.nt(ctx, COL[i]); ctx.save(); ctx.globalAlpha *= on ? 1 : 0.4; ctx.fillStyle = D.lin(ctx, 0, yr, 0, yr + hr, [[0, D.shade(cc, 0.25)], [1, D.shade(cc, -0.12)]]); D.rr(ctx, x, yr, wi - 1, hr, 4); ctx.fill(); ctx.restore(); xs.push([i, x, wi, on]); if (i > 0 && i < 4) GE.hit.push([x, yr - 2, x + wi, yr + hr + 16, i]); x += wi; }
        if (pa.value && st.pa > 0){ var wa = pa.value * rs * st.pa; ctx.fillStyle = D.nt(ctx, PA); D.rr(ctx, x, yr + 6, wa, hr - 12, 4); ctx.fill(); xs.push(["A", x, wa, 1]); } });
      xs.forEach(function(q){ if (q[0] === "A"){ if (q[2] > 40) D.T(ctx, q[2] > 92 ? "poly(A) : " + pa.value : "" + pa.value + " A", q[1] + q[2] / 2, yr + hr + 10, {s: 13, w: 700, c: PA}); return; } D.raw(ctx, function(){ D.T(ctx, "E" + (q[0] + 1), q[1] + q[2] / 2, yr + hr / 2 + 0.5, {s: 13.5, w: 800, c: dk ? (q[3] ? "#0d1421" : "#ffffff") : q[3] ? "#ffffff" : "#22304a"}); }); D.T(ctx, "" + EX[q[0]], q[1] + q[2] / 2, yr + hr + 10, {s: 13, w: 700, c: D.MUT}); }); ctx.restore();
      /* soit la part des exons et des introns, soit la lecture après la jonction */
      var ye = Y2 + 92; if (!st.tuiles){ var ne = 0, ni = 0, of2 = 0; for (i = 0; i < 5; i++){ ne += D.clamp(st.tr - of2, 0, EX[i]); of2 += EX[i]; if (i < 4){ ni += D.clamp(st.tr - of2, 0, IN[i]); of2 += IN[i]; } } var bw = W - 48, kb = bw / 8400; ne = Math.round(ne); ni = Math.round(ni);
        D.T(ctx, fini ? "exons gardés : " + D.fx(ne, 0) + " nt" : "exons", 24, ye, {s: 14, w: 800, a: "left", c: D.BLUE}); D.T(ctx, fini ? "introns retirés : " + D.fx(ni, 0) + " nt" : "introns", 24, ye + 42, {s: 14, w: 800, a: "left", c: D.MUT}); D.raw(ctx, function(){ var x = 24; EX.forEach(function(v, i){ var of3 = 0; for (var j = 0; j < i; j++) of3 += EX[j] + IN[j]; var q = D.clamp(st.tr - of3, 0, v) * kb; ctx.fillStyle = D.nt(ctx, COL[i]); ctx.fillRect(x, ye + 11, q, 13); x += q; }); ctx.fillStyle = dk ? "#8494ab" : GRI; D.rr(ctx, 24, ye + 53, Math.max(1, ni * kb), 13, 3); ctx.fill(); }); }
      else tuiles(ctx, W, mob, ye, K, ok, fini);
      V.end();
      ro.set(0, "8 979 nt"); ro.set(1, fini ? len + " nt" : "?"); ro.set(2, !fini ? "?" : ok ? "conservé (" + (len / 3 - 1) + " acides aminés + stop)" : "décalé"); ro.set(3, !cap.value ? "très faible, mal traduit" : pa.value < 30 ? "faible" : "bonne");
      nt("Longueurs d'ARN à l'échelle (au-delà de 4 000 nt, la boucle est resserrée), gène fictif ; épaisseur de l'ARN, polymérase et splicéosome grossis, ADN raccourci. Chaque intron part en lasso : son bout 5′ se lie à une adénine proche du bout 3′. Dans la cellule, une bonne part de l'épissage a lieu pendant la transcription ; on le montre après pour le suivre. Les lassos rangés en haut sont réduits ; la barre d'échelle vaut pour l'ARNm. Séquence des tuiles inventée. " + (ok || !fini ? "" : "<b>Cadre décalé :</b> les codons suivants changent tous, un codon stop apparaît souvent trop tôt."), ok || !fini ? "" : "warn"); }
    /* lecture par triplets au début de l'exon qui suit la jonction : la lecture normale, puis celle de l'ARNm choisi (en gris tant que l'épissage n'est pas fini) */
    function tuiles(ctx, W, mob, y, K, ok, fini){ var e = K[3] ? 4 : 3, s = SEQ[e], saut = K[1] || K[2] || K[3], dk = D.dk(ctx), la = mob ? 52 : 66, x0 = 24 + la, lw = (W - 24 - x0) / 3, tw = mob ? 14.6 : 20, h = mob ? 21 : 24, nm = K[1] && !K[2] && !K[3] ? "sans E2" : K[2] && !K[1] && !K[3] ? "sans E3" : K[3] && !K[1] && !K[2] ? "sans E4" : "nouveau";
      function rang(yy, lab, L, c1, col, gris){ D.T(ctx, lab, 24, yy + h / 2, {s: mob ? 12.6 : 14, w: 800, a: "left", c: gris ? D.MUT : col}); for (var i = 0; i < 3; i++){ var X = x0 + i * lw; for (var j = 0; j < 3; j++){ var cc = gris ? (dk ? "#33435e" : "#dde3eb") : D.nt(ctx, i + j === 0 ? c1 : COL[e]); D.raw(ctx, function(){ D.rr(ctx, X + j * tw + 0.75, yy, tw - 1.5, h, 4); ctx.fillStyle = cc; ctx.fill(); }); D.raw(ctx, function(){ D.T(ctx, gris ? "?" : L[3 * i + j], X + (j + 0.5) * tw, yy + h / 2 + 0.5, {s: mob ? 13 : 15, w: 800, c: gris ? (dk ? "#93a4bf" : "#7a8799") : dk ? "#0d1421" : "#ffffff"}); }); } D.T(ctx, gris ? "?" : AA[L.substr(3 * i, 3)], X + 3 * tw + (mob ? 4 : 7), yy + h / 2 + 0.5, {s: mob ? 13 : 15, w: 800, a: "left", c: gris ? D.MUT : col}); } }
      D.T(ctx, "lecture au début de E" + (e + 1), 24, y - 3, {s: mob ? 13 : 14, w: 700, a: "left", c: D.MUT}); y += 8; rang(y, "normal", "G" + s, COL[e - 1], D.INK, 0); if (!saut){ D.fit(ctx, ["G : dernière lettre de E3, puis le début de E4", "G vient de E3"], 24, y + h + 18, W - 48, {s: mob ? 13 : 14, w: 700, a: "left", c: D.MUT}); return; }
      rang(y + h + 6, nm, (ok ? "G" : "") + s, K[2] ? COL[e] : COL[2], ok ? D.GREEN : D.RED, !fini); D.fit(ctx, !fini ? ["le découpage en triplets va-t-il changer ?"] : ok ? ["même découpage : les codons prévus sont lus"] : ["lecture décalée d'une lettre : tous les codons suivants changent", "décalage d'une lettre : la suite change", "décalage d'une lettre"], 24, y + 2 * h + 19, W - 48, {s: mob ? 13 : 14, w: 700, a: "left", c: !fini ? D.MUT : ok ? D.GREEN : D.RED}); }
    prep(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; prep(); } } else vie(dt); render(dt); }).play();
  }
});
})();

/* 4. Opéron lac */
SFA.sim({
  id:"ub-c07-operon-lac", ch:"c07", tag:"Régulation",
  titre:"L'opéron lactose : induction, répression, mutants",
  resume:"Lactose, glucose et mutants lacI, lacO, lacP, lacZ : niveau d'expression.",
  but:"Choisis la souche, la présence de lactose et de glucose, puis lis le niveau de β-galactosidase.",
  aRetenir:"Le répresseur LacI se fixe à l'opérateur et bloque l'ARN polymérase ; l'allolactose (dérivé du lactose) l'inactive : induction. Le complexe CAP–AMPc, présent quand le glucose manque, stimule la transcription : répression catabolique. Expression maximale = lactose présent ET glucose absent. Mutants : lacI⁻ constitutif ; lacI<sup>s</sup> (super-répresseur, insensible à l'allolactose) jamais induit ; lacO<sup>c</sup> constitutif (cis-dominant) ; lacP⁻ jamais exprimé.",
  piege:"Le lactose ne se fixe pas directement sur le répresseur : c'est l'allolactose. Glucose + lactose : l'opéron n'est que faiblement exprimé. Niveaux donnés en unités relatives qualitatives (répression ≈ 1, induction maximale ≈ 100).",
  build:function(k,S){
    var c = k.canvas(360), pal = S.draw.palette, B = S.bio, tt = 0, mol = [], rnd = Math.random;
    for (var q = 0; q < 26; q++) mol.push({x:rnd(), y:rnd(), vx:rnd() - .5, vy:rnd() - .5});
    var st = k.select("Souche", [["wt","Sauvage"],["I-","lacI⁻ (répresseur inactif)"],["Is","lacIˢ (super-répresseur)"],["Oc","lacOᶜ (opérateur muté)"],["P-","lacP⁻ (promoteur muté)"],["Z-","lacZ⁻ (gène de la β-galactosidase muté)"]], "wt");
    var lac = k.toggle("Lactose présent", true);
    var glu = k.toggle("Glucose présent", false);
    var ro = k.readouts(["Répresseur sur l'opérateur","CAP–AMPc","β-galactosidase"]);
    var note = k.note("", "ok");
    function model(){ var m = st.value, cap = !glu.value;
      var repActive = (m === "I-") ? false : (m === "Is") ? true : !lac.value, opOk = m !== "Oc", bound = repActive && opOk;
      var tr = (m === "P-") ? 0 : bound ? 1 : (cap ? 100 : 5); return {m:m, cap:cap, bound:bound, tr:tr, lev:m === "Z-" ? 0 : tr, repActive:repActive}; }
    function frame(dt){
      var ctx = c.ctx, W = c.W, H = c.H, M = model(), m = M.m, tr = M.tr, lev = M.lev; tt += dt; c.clear();
      B.bg(c, "#fbfdff", "#eef3f9");
      ctx.fillStyle = "rgba(190,230,205,.22)"; S.draw.rrect(c, 8, 8, W - 16, H - 16, 18); ctx.fill();
      S.draw.text(c, "Cytoplasme de la bactérie", 18, 22, {align:"left", size:11, color:pal.grey});
      /* ADN */
      var small = W < 520, sc = Math.min(1, (W - 20) / 520), y = H * .5, x0 = Math.max(10, (W - 500 * sc) / 2);
      var parts = [["lacI",70,"#8a95a3"],["P",34,m === "P-" ? pal.red : pal.amber],["O",30,m === "Oc" ? pal.red : pal.violet],["lacZ",90,m === "Z-" ? pal.red : pal.green],["lacY",72,pal.teal],["lacA",72,pal.teal]], x = x0;
      ctx.strokeStyle = "#5b6b80"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 - 4, y + 22); ctx.lineTo(x0 + 400 * sc + 80, y + 22); ctx.stroke();
      parts.forEach(function(p){ var w = p[1] * sc; ctx.fillStyle = p[2]; S.draw.rrect(c, x, y, w, 22, 5); ctx.fill(); S.draw.text(c, p[0], x + w / 2, y + 11, {color:"#fff", size:small ? 9.5 : 11}); p[3] = x; p[4] = w; x += w + 5 * sc; });
      var xP = parts[1][3] + parts[1][4] / 2, xO = parts[2][3] + parts[2][4] / 2, xZ = parts[3][3], xEnd = parts[5][3] + parts[5][4];
      /* CAP */
      if (M.cap && m !== "P-"){ var cx = parts[1][3] - 12 * sc; ctx.fillStyle = pal.green; ctx.beginPath(); ctx.moveTo(cx - 9, y - 6); ctx.lineTo(cx + 9, y - 6); ctx.lineTo(cx, y - 24); ctx.closePath(); ctx.fill(); S.draw.text(c, "CAP", cx, y - 10, {size:8, color:"#fff"}); B.ball(c, cx + 12, y - 28, 4, pal.amber); S.draw.text(c, "AMPc", cx + 20, y - 36, {size:9, color:pal.green, align:"left"}); }
      /* répresseur */
      var bound = M.bound;
      function repressor(rx, ry, act, ally){ B.ball(c, rx - 9, ry, 10, pal.red); B.ball(c, rx + 9, ry, 10, pal.red); B.ball(c, rx, ry - 9, 9, B.mix(pal.red, .15)); S.draw.text(c, "LacI", rx, ry + 1, {size:8.5, color:"#fff"}); if (ally) B.ball(c, rx + 16, ry - 13, 4.2, pal.pink); }
      if (bound){ repressor(xO, y - 16, true, false); S.draw.label(c, "LacI bloque l'opérateur", xO, y - 48 - (M.cap ? 10 : 0), {size:10.5, color:pal.red}); }
      else if (m !== "Oc" || true){
        var fl = m === "I-" ? .0 : 1; if (m !== "I-"){ var rx = xO + 30 + 60 * ((tt * .25) % 1), ry = y - 60 - 8 * Math.sin(tt * 2); if (!M.repActive || true) repressor(Math.min(rx, W - 30), ry, false, lac.value && m !== "Is"); S.draw.text(c, lac.value && m !== "Is" ? "répresseur + allolactose : décroché" : m === "Oc" ? "LacI libre (l'opérateur muté ne le fixe plus)" : "répresseur libre", Math.min(W - 10, rx + 24), ry - 18, {size:9.5, color:pal.red, align:"left"}); }
        else S.draw.text(c, "LacI non fonctionnel", xO + 20, y - 52, {size:10, color:pal.grey});
      }
      /* ARN polymérase + ARNm */
      if (m === "P-"){ S.draw.text(c, "l'ARN polymérase ne reconnaît plus le promoteur", xP, y + 58, {size:10.5, color:pal.red}); B.ball(c, xP - 12, y + 40, 12, "#9aa6b6"); }
      else if (tr <= 1){ B.ball(c, xP - 4, y + 40, 12, pal.acc); ctx.save(); ctx.strokeStyle = pal.red; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xO + 4, y + 30); ctx.lineTo(xO + 4, y + 52); ctx.stroke(); ctx.restore(); S.draw.text(c, "ARN polymérase bloquée", xP, y + 66, {size:10.5, color:pal.red}); }
      else { var span = xEnd - xP, u = (tt * (tr > 5 ? .35 : .12)) % 1, px = xP + span * u; B.ball(c, px, y + 36, 12, pal.acc);
        ctx.strokeStyle = pal.green; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(xP, y + 36); for (var xx = xP; xx < px - 8; xx += 4) ctx.lineTo(xx, y + 36 + 9 * Math.sin(xx * .28 + 1) * ((xx - xP) / span + .2)); ctx.stroke();
        S.draw.text(c, tr > 5 ? "transcription forte" : "transcription faible", xP, y + 70, {size:10.5, color:pal.acc, align:"left"}); }
      /* molécules : lactose, glucose */
      mol.forEach(function(p, i){ p.x += p.vx * dt * .07; p.y += p.vy * dt * .07; if (p.x < 0 || p.x > 1) p.vx *= -1; if (p.y < 0 || p.y > 1) p.vy *= -1; p.vx += (rnd() - .5) * dt * 2; p.vy += (rnd() - .5) * dt * 2;
        var px = 20 + p.x * (W - 40), py = H - 90 + p.y * 56; if (i < 10 && lac.value){ ctx.save(); ctx.fillStyle = pal.pink; ctx.translate(px, py); ctx.beginPath(); ctx.rect(-5, -5, 10, 10); ctx.fill(); ctx.restore(); } else if (i >= 10 && i < 18 && glu.value){ ctx.save(); ctx.translate(px, py); ctx.fillStyle = pal.amber; ctx.beginPath(); for (var a = 0; a < 6; a++) ctx.lineTo(6 * Math.cos(a * 1.047), 6 * Math.sin(a * 1.047)); ctx.fill(); ctx.restore(); }
        else if (i >= 18 && lev > 0 && i - 18 < Math.round(lev / 100 * 8) + (lev > 0 ? 1 : 0)){ B.ball(c, px, py, 6, pal.green, {text:"β", size:8}); } });
      var lg = [[pal.pink, "lactose"], [pal.amber, "glucose"], [pal.green, "β-galactosidase"]]; var lx = 18; lg.forEach(function(q){ ctx.fillStyle = q[0]; ctx.fillRect(lx, H - 24, 9, 9); S.draw.text(c, q[1], lx + 14, H - 19, {size:10, color:pal.ink, align:"left"}); lx += 28 + q[1].length * 6; });
      S.draw.label(c, "β-galactosidase : " + S.fmt(lev, 0) + " / 100", W - 18, W < 520 ? H - 44 : H - 19, {align:"right", size:11, color:lev > 20 ? pal.green : lev > 0 ? pal.amber : pal.grey});
      ro.set(0, bound ? "oui" : "non"); ro.set(1, M.cap && m !== "P-" ? "oui (glucose absent)" : "non"); ro.set(2, S.fmt(lev, 0) + " / 100");
      note.set(m === "Z-" ? "lacZ⁻ : l'opéron est transcrit comme chez le sauvage, mais la β-galactosidase est inactive (la perméase lacY et la transacétylase lacA peuvent encore être faites)." : m === "P-" ? "lacP⁻ : l'ARN polymérase ne reconnaît pas le promoteur, aucune expression." : lev === 100 ? (m === "wt" ? "Lactose présent ET glucose absent : induction maximale." : "Expression constitutive : le répresseur ne bloque plus l'opérateur (mutation), et sans glucose CAP–AMPc stimule la transcription : expression maximale même sans lactose.") : lev === 5 ? "Pas de répression par LacI, mais sans CAP–AMPc (glucose présent) la transcription reste faible." : "Opérateur occupé par le répresseur : expression basale.", "ok");
    }
    k.draw(function(){ frame(0); });
    var lp = k.loop(function(dt){ frame(dt); }); lp.play();
  }
});

/* 5. PCR et électrophorèse */
/* refonte vague 7 (29/12/2026) : la PCR dans son tube (températures, brins, amorces), les copies doublent ; puis le gel : l'ADN négatif migre vers le + et les petits fragments passent devant */
(function(){
var D = BIOX, PL = 1e12, LAD = [3000, 2000, 1500, 1000, 750, 500, 300, 200, 100], NAC = 617.96, NAV = 6.02214e23, CA = "#2f6fb5", CB = "#c8553d", CP = "#1f9d6b";
/* copies après n cycles : doublement (1 + E) tant que N est loin de 10^12, puis plateau (réactifs limités) */
function copies(N0, E, n){ var N = N0, i; for (i = 0; i < n; i++) N = N * (1 + E) / (1 + E * N / PL * N / PL); return N; }
/* moins de 10 000 : à l'unité ; au-delà, deux chiffres significatifs */
function nc(N){ return N < 9999.5 ? D.fx(N, 0) : D.sg(N, 2); }
/* place d'une taille sur le gel, 0 = 3 000 pb, 1 = 100 pb : distance linéaire en log(taille) */
function lg(s){ return (Math.log10(3000) - Math.log10(s)) / (Math.log10(3000) - 2); }
SFA.sim({
  id:"ub-c07-pcr-gel", ch:"c07", tag:"Technique",
  titre:"PCR et gel d'agarose",
  resume:"95, 60, 72 °C : à chaque cycle, le nombre de copies double. Dépose ensuite le tube sur un gel et regarde les fragments courir : les petits vont plus loin.",
  but:"Regarde un cycle de près (dénaturation, hybridation, élongation), puis laisse les copies s'accumuler. Lance la migration, fais glisser le point de la courbe pour changer le nombre de cycles, change l'efficacité et la taille : la bande est-elle visible, et où ?",
  aRetenir:"Si l'efficacité vaut E (1 = 100 %), N<sub>n</sub> = N<sub>0</sub>(1 + E)<sup>n</sup> ; à E = 1, N<sub>n</sub> = N<sub>0</sub>·2<sup>n</sup> (30 cycles ≈ 10<sup>9</sup> fois). Un cycle : dénaturation (≈ 95 °C), hybridation des amorces, élongation par une polymérase thermostable. Sur gel, les fragments migrent vers le pôle + (ADN chargé −) ; la distance parcourue est approximativement linéaire en log(taille) : les petits fragments migrent le plus loin.",
  piege:"La PCR amplifie exponentiellement au début, puis atteint un plateau (réactifs limitants) : on ne peut pas retrouver la quantité de départ à partir d'une bande au plateau. Contamination : de très petites quantités d'ADN étranger sont amplifiées. Modèle simplifié, plateau fixé à 10<sup>12</sup> copies.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), GE = {}, MEM = {}, st = {T: 0, vue: "pcr", cy: 0, u: 0, mg: 1, run: 0, drag: 0, cal: 1, al: 1, cont: 0};
    var vw = k.seg("Étape", [["pcr", "PCR"], ["gel", "Gel d'agarose"]], "pcr", function(v){ stop(); st.vue = v; if (v === "gel") lance(); else st.run = 0; });
    var cy = k.slider("Nombre de cycles", 0, 40, 1, 30, "", cycles), n0 = k.slider("Copies initiales (puissance de 10)", 0, 6, 1, 3, "", libre), ef = k.slider("Efficacité", 70, 100, 5, 100, "%", libre), sz = k.slider("Taille de l'amplicon", 100, 2000, 100, 500, "pb", libre);
    var ct = k.toggle("Contaminer le témoin (10 copies)", false, function(){ stop(); vw.set("gel"); st.vue = "gel"; lance(); });
    k.button("Voir un cycle", function(){ stop(); vw.set("pcr"); st.vue = "pcr"; st.run = 1; cy.set(0); st.cy = 0; st.tc = 1.35; st.u = un(st.tc); }, true); k.button("Lancer la migration", function(){ stop(); vw.set("gel"); st.vue = "gel"; lance(); });
    var demo = D.demo(k, prep), ro = k.readouts(["Copies après n cycles", "Facteur d'amplification", "Masse d'ADN dans le tube", "Bande visible ?"]), nt = D.note(k);
    function lance(){ st.mg = 0; st.run = 2; }
    function stop(garde){ if (demo.on){ demo.stop(); st.al = 1; st.cal = 1; if (!garde) cy.set(30); st.run = 0; st.cy = cy.value; if (st.vue === "gel" && st.mg < 1) st.run = 2; } st.drag = 0; }
    function libre(){ stop(); if (st.run === 1) st.run = 0; st.cy = cy.value; if (st.vue === "gel" && st.mg < 1) st.run = 2; }
    function cycles(){ stop(1); libre(); }
    function masse(N, s){ return N * s * NAC / NAV * 1e9; }   /* en ng */
    function prep(){ cy.set(0); n0.set(3); ef.set(100); sz.set(500); ct.set(false); st.run = 0; drive(0); }
    /* ---- démo : 3 cycles détaillés, puis la courbe, puis le gel ---- */
    var Q1 = 1.55, Q2 = 2.9, Q3 = 4.3, Q4 = 6, CF = 6.9, D2 = 1.5, T2 = 9.9, TB = T2 + 3.6, T4 = 17.2, T5 = 22.9, T6 = 25.7, TF = 28.9, KU = [[0, 0], [1.5, 0.12], [Q1, 0.13], [2.3, 0.28], [Q2, 0.3], [3.2, 0.42], [3.9, 0.54], [Q3, 0.56], [4.6, 0.66], [Q4, 0.93], [CF, 0.999]];
    function phase(tc){ return tc < Q2 ? ["95 °C : les brins se séparent", ["dénaturation"]] : tc < Q3 ? ["60 °C : les amorces se fixent", ["hybridation, une amorce par brin"]] : ["72 °C : on complète les brins", ["élongation 5′ → 3′ par la Taq polymérase"]]; }
    function un(tc){ for (var i = 1; i < KU.length; i++) if (tc < KU[i][0]) return D.lerp(KU[i - 1][1], KU[i][1], (tc - KU[i - 1][0]) / (KU[i][0] - KU[i - 1][0])); return 0.999; }
    function drive(t){ st.al = Math.min(D.u(t, -0.15, 0.2), 1 - D.u(t, TF - 0.3, TF)); var v = t < T4 ? "pcr" : "gel"; if (vw.value !== v) vw.set(v); st.vue = v;
      if (t < CF){ st.m = 1; st.u = un(t); st.cy = t < Q4 ? 0 : 1; } else if (t < T2){ var q = (t - CF) / D2, z = Math.min(1, Math.floor(q)); st.m = 2 << z; st.u = Math.min(0.999, q - z); st.cy = 1 + z + (st.u >= 0.93 ? 1 : 0); } else { st.m = 0; st.cy = 3 + Math.floor(27 * D.u(t, T2, TB) + 1e-9); st.u = 0; }
      cy.set(st.cy); st.mg = D.u(t, T4 + 0.9, T5); st.cal = D.e(t, T5 + 0.1, T5 + 1.1); return t > TF; }
    D.ptr(c, V, function(ty, p){ var on = st.vue === "pcr" && D.inBox(GE.plot, p, 5), og = st.vue === "gel" && D.inBox(GE.gel, p, 0); if (ty === "move"){ c.cv.style.cursor = on ? "ew-resize" : og ? "ns-resize" : "default"; return; }
      if (ty === "down" && (on || og)){ stop(); st.drag = on ? 1 : 2; st.run = 0; } if (!st.drag || ty === "up"){ if (ty === "up"){ if (st.drag === 2 && st.mg < 1) st.run = 2; st.drag = 0; } return; }
      if (st.drag === 1){ cy.set(Math.round(D.clamp(GE.ax.ix(p.x), 0, 40))); st.cy = cy.value; st.u = 0; } else st.mg = D.clamp((p.y - GE.gel[1] - 26) / (GE.gel[3] - GE.gel[1] - 44), 0, 1); });
    /* ---- brin d'ADN : ruban ondulé, dents des bases ; du = 1 : deux brins appariés ---- */
    function brin(ctx, x0, x1, y, col, al, sens, ph, amp){ if (al <= 0.01 || x1 - x0 < 1) return; var P = [], x; ctx.save(); ctx.globalAlpha *= al; ctx.strokeStyle = D.shade(col, 0.45); ctx.lineWidth = 2; ctx.beginPath(); for (x = x0 + 3; x < x1; x += 6.5){ var yy = y + Math.sin(x * 0.045 + ph) * amp; ctx.moveTo(x, yy); ctx.lineTo(x, yy + sens * 7.4); } ctx.stroke(); for (x = x0; x < x1; x += 4) P.push([x, y + Math.sin(x * 0.045 + ph) * amp]); P.push([x1, y + Math.sin(x1 * 0.045 + ph) * amp]); D.tube(ctx, P, 5.4, col, {cap: "butt"}); ctx.restore(); }
    function pol(ctx, x, y, e, al){ if (al <= 0.01) return; if (!GE.pol){ var r = D.rng(31), L = [], i, a, b; for (i = 0; i < 95; i++){ a = r() * 6.2832; b = Math.acos(2 * r() - 1); L.push([Math.sin(b) * Math.cos(a) * 11, Math.sin(b) * Math.sin(a) * 9, Math.cos(b) * 8, 3.4 + r(), i % 2 ? "#e2c27a" : "#d8b566"]); } GE.pol = L; } ctx.save(); ctx.globalAlpha *= al; D.putSurf(ctx, "taq", GE.pol, x, y, 34, 30, {edge: 2.4, prof: 14}); ctx.restore(); }
    /* un cycle vu de près dans la loupe : u de 0 à 1 ; m = molécules double brin au départ (1, 2 ou 4 dessinées) */
    function temp(u){ return D.keys(u, [[0, 60], [0.12, 95], [0.3, 95], [0.42, 60], [0.56, 60], [0.66, 72], [0.94, 72], [1, 72]]); }
    function cycle(ctx, x, y, w, h, m, u, fini){ var se = D.e(u, 0.13, 0.28), am = D.e(u, 0.4, 0.54), el = D.e(u, 0.66, 0.93), n = m, dh = h / (2 * n), i, L = w * 0.86, x0 = x + (w - L) / 2, x1 = x0 + L, lp = L * 0.16, A = Math.min(4, dh * 0.08), gp = Math.min(9.5, dh * 0.3);
      for (i = 0; i < n; i++){ var ym = y + h * (i + 0.5) / n, ya = D.lerp(ym - gp, ym - dh * 0.5 - gp, se), yb = D.lerp(ym + gp, ym + dh * 0.5 + gp, se), ph = i * 1.7 + st.T * 0.7, ag = A * (1 + 0.8 * se * (1 - el));
        brin(ctx, x0, x1, ya, CA, 1, 1, ph, ag); brin(ctx, x0, x1, yb, CB, 1, -1, ph + 0.0 + se * 1.2, ag);
        if (am > 0){ var fy = (1 - am) * dh * 0.45, yA = ya + 2 * gp + fy, yB = yb - 2 * gp - fy, e1 = D.lerp(lp, L, el); /* amorces : bout 3' côté amorce des matrices */ brin(ctx, x1 - e1, x1 - lp, yA, CB, el > 0 ? 1 : 0, -1, ph, ag); brin(ctx, x1 - lp, x1, yA, CP, am, -1, ph, ag); brin(ctx, x0 + lp, x0 + e1, yB, CA, el > 0 ? 1 : 0, 1, ph + se * 1.2, ag); brin(ctx, x0, x0 + lp, yB, CP, am, 1, ph + se * 1.2, ag);
          if (el > 0 && el < 1){ pol(ctx, x1 - e1, yA - gp * 0.6, 1, 1); pol(ctx, x0 + e1, yB + gp * 0.6, 1, 1); } } }
      GE.lab = {x0: x0, x1: x1, ya: ya, yb: yb, gp: gp, am: am, se: se, el: el, lp: lp}; }
    /* tube de PCR posé dans le bloc chauffant */
    function tube(ctx, x, y, h, T, kb){ var w = h * 0.36, g = D.rgba("#ffffff", 0.75), ch = D.clamp((T - 60) / 35, 0, 1), cb = ch > 0.5 ? "#d2603f" : ch > 0.2 ? "#d99548" : "#6d8fb8"; D.rr(ctx, x - w * kb, y + h * 0.42, w * 2 * kb, h * 0.66, 7); ctx.fillStyle = D.lin(ctx, x - w * kb, 0, x + w * kb, 0, [[0, "#8b96a6"], [0.3, "#c5ccd6"], [0.7, "#9aa5b4"], [1, "#6f7b8c"]]); ctx.fill(); ctx.fillStyle = D.rgba(cb, 0.28); D.rr(ctx, x - w * kb, y + h * 0.42, w * 2 * kb, h * 0.66, 7); ctx.fill();
      function forme(){ ctx.beginPath(); ctx.moveTo(x - w * 0.5, y + h * 0.1); ctx.lineTo(x - w * 0.46, y + h * 0.5); ctx.lineTo(x - w * 0.17, y + h * 0.94); ctx.quadraticCurveTo(x, y + h * 1.04, x + w * 0.17, y + h * 0.94); ctx.lineTo(x + w * 0.46, y + h * 0.5); ctx.lineTo(x + w * 0.5, y + h * 0.1); ctx.closePath(); }
      ctx.save(); forme(); ctx.clip(); ctx.fillStyle = "rgba(245,249,253,.93)"; ctx.fillRect(x - w, y, 2 * w, h * 1.1); ctx.fillStyle = D.lin(ctx, 0, y + h * 0.55, 0, y + h, [[0, "#a9cdee"], [1, "#6ea6d8"]]); ctx.fillRect(x - w, y + h * 0.55, 2 * w, h); ctx.fillStyle = g; ctx.fillRect(x - w * 0.33, y + h * 0.1, w * 0.1, h * 0.75); ctx.restore(); forme(); ctx.strokeStyle = "#7f8da0"; ctx.lineWidth = 1.4; ctx.stroke(); D.rr(ctx, x - w * 0.66, y, w * 1.32, h * 0.12, 3); ctx.fillStyle = "#dfe6ee"; ctx.fill(); ctx.stroke(); }
    function lcd(ctx, x, y, w, h, t, s, col){ D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, 6); ctx.fillStyle = "#1c2b26"; ctx.fill(); D.T(ctx, t, x + w / 2, y + h / 2 + 0.5, {s: s, w: 800, c: col || "#a6f0c0"}); }); }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), t = demo.on ? demo.t : -1, N0 = Math.pow(10, n0.value), E = ef.value / 100, n = cy.value, N = copies(N0, E, n), s = sz.value, ng = masse(N, s), vis = ng >= 5, ha = D.halo(ctx), big, sm, X0 = 10, w = W - 20, i;
      if (!demo.on){ if (st.run === 1){ st.tc += dt; st.u = un(st.tc); st.m = 1; if (st.tc >= CF){ st.run = 0; st.cy = 1; cy.set(1); } } if (st.run === 2){ st.mg = Math.min(1, st.mg + dt / 4.5); if (st.mg >= 1) st.run = 0; } }
      /* ---- bandeau ---- */
      if (demo.on){ var P1 = phase(1.6), P2 = phase(Q2), P3 = phase(Q3), H = D.at(t, [[0, "1 000 copies d'ADN : invisibles", ["la PCR recopie l'ADN, cycle après cycle"]], [Q1, P1[0], P1[1]], [Q2, P2[0], P2[1]], [Q3, P3[0], P3[1]], [Q4, "Un cycle : × 2", ["2, puis 4, puis 8 copies pour 1 au départ"]], [T2, "On enchaîne les cycles…", ["chaque cycle double le nombre de copies"]], [TB, "30 cycles : 7,9·10^{11} copies", ["1 000 × 2^{30} donnerait 1,1·10^{12} : le plateau approche", "sans plateau, ce serait 1,1·10^{12}"], "G"], [T4, "Au gel : où est la bande ?", ["l'ADN, chargé −, court vers le pôle +"]], [T4 + 2.6, "Les petits passent devant", ["ils se faufilent mieux dans l'agarose"]], [T5, "La bande est à 500 pb", ["à la hauteur du repère 500 de l'échelle"], "G"], [T6, "La droite donne la taille", ["la distance baisse régulièrement avec log(taille)", "distance et log(taille) : une droite"]]]);
        big = [[H[1], H[3] === "G" ? D.GREEN : D.INK]]; sm = H[2]; }
      else if (st.vue === "pcr"){ if (st.run === 1){ var ph0 = phase(st.tc); big = ph0[0]; sm = ph0[1]; } else { big = [[n + (n > 1 ? " cycles : " : " cycle : ") + nc(N) + (N < 1.5 ? " copie" : " copies"), D.BLUE]]; var idl = N0 * Math.pow(1 + E, n); sm = N > 0.95 * PL ? ["plateau : les réactifs s'épuisent"] : N > 0.1 * PL ? [D.fx(N0, 0) + " × " + D.tr(1 + E, 2) + "^{" + n + "} donnerait " + D.sg(idl, 2) + " : le plateau approche", "sans plateau, ce serait " + D.sg(idl, 2)] : [D.fx(N0, 0) + " × " + D.tr(1 + E, 2) + "^{" + n + "}" + (n ? " : chaque cycle multiplie par " + D.tr(1 + E, 2) : ""), D.fx(N0, 0) + " × " + D.tr(1 + E, 2) + "^{" + n + "}"]; } }
      else if (st.mg < 0.999){ big = "Migration en cours"; sm = ["l'ADN, chargé −, court vers le pôle +"]; }
      else { big = vis ? [["Bande à " + D.fx(s, 0) + " pb", D.GREEN]] : [["Pas de bande visible", D.RED]]; sm = [vis ? D.sg(ng, 2) + " ng d'ADN : assez pour la voir" : D.sg(ng, 2) + " ng d'ADN : il en faut environ 5"]; if (ct.value){ var nw = masse(copies(10, E, n), s) >= 5; if (nw) sm = ["et une bande dans le témoin : contamination", "témoin contaminé !"]; else if (vis) sm = ["témoin contaminé, mais trop peu pour une bande", "témoin : rien de visible"]; } }
      D.head(ctx, W, big, sm, null);
      if (st.vue === "pcr") vuePCR(ctx, W, mob, dk, t, N0, E, n, N, ha); else vueGel(ctx, W, mob, dk, t, N0, E, n, N, s, ng, vis, ha, dt);
      V.end();
      ro.set(0, D.htm(nc(N))); ro.set(1, "× " + D.htm(nc(N / N0))); ro.set(2, ng < 1e-3 ? D.htm(D.sg(ng, 2)) + " ng" : D.sg(ng, 2) + " ng"); ro.set(3, vis ? "oui (≥ 5 ng)" : "non (< 5 ng)");
      nt("PCR : on part ici d'un fragment déjà à la bonne taille ; les brins dessinés ne sont pas à l'échelle, et la loupe se remplit bien moins vite que le tube (échelle logarithmique) ; la température d'hybridation dépend des amorces (60 °C ici). Modèle à plateau : N est multiplié par (1 + E)/(1 + E·(N/10<sup>12</sup>)<sup>2</sup>) à chaque cycle, soit 1 + E tant que N est loin de 10<sup>12</sup>. Gel : tout le tube est déposé ; une bande se voit à partir de 5 ng environ (colorant fluorescent) ; la bande bleue est le colorant de charge, présent dans chaque puits ; distance prise linéaire en log(taille) entre 100 et 3 000 pb." + (ct.value ? " Témoin contaminé : 10 copies au départ, sans ADN ajouté par toi." : ""), ct.value ? "warn" : ""); }
    /* ---- PCR ---- */
    function vuePCR(ctx, W, mob, dk, t, N0, E, n, N, ha){ var X0 = 10, w = W - 20, Y1 = 90, H1 = 300, Y2 = 398, H2 = 212, zoom = demo.on ? t < T2 : st.run === 1, u = st.u, T = demo.on && t >= T2 && t < TB ? null : zoom ? temp(u) : 25, m = zoom ? st.m : 0;
      D.card(ctx, X0, Y1, w, H1); D.card(ctx, X0, Y2, w, H2); var tx = X0 + (mob ? 43 : 60), th = mob ? 108 : 128, lx = X0 + (mob ? 84 : 120), lw = w - (lx - X0) - 12, ly = Y1 + 12, lh = H1 - 24;
      ctx.save(); ctx.globalAlpha = st.al; D.raw(ctx, function(){ tube(ctx, tx, Y1 + 22, th, T === null ? 76 : T, mob ? 0.86 : 1.02); /* loupe */ ctx.strokeStyle = dk ? "rgba(150,180,230,.4)" : "#b7c3d3"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(tx + 4, Y1 + 22 + th * 0.72); ctx.lineTo(lx, ly + 16); ctx.moveTo(tx + 4, Y1 + 22 + th * 0.8); ctx.lineTo(lx, ly + lh - 16); ctx.stroke(); D.disc(ctx, tx + 1, Y1 + 22 + th * 0.76, 4.5, "#e08a1e"); D.rr(ctx, lx, ly, lw, lh, 14); ctx.fillStyle = dk ? "#122338" : "#f1f7fd"; ctx.fill(); ctx.stroke();
        ctx.save(); D.rr(ctx, lx, ly, lw, lh, 14); ctx.clip(); if (zoom) cycle(ctx, lx, ly + 18, lw, lh - 36, m, u, 0); else foule(ctx, lx, ly, lw, lh, N, dk); ctx.restore(); });
      var cT = T === null ? "#ffd27a" : T > 85 ? "#ff9d7a" : T > 66 ? "#ffd27a" : "#a6f0c0"; lcd(ctx, tx - (mob ? 29 : 36), Y1 + 26 + th * 1.12, mob ? 58 : 72, 28, T === null ? "95·60·72" : Math.round(T) + " °C", T === null ? (mob ? 12.5 : 14) : mob ? 15 : 17, cT); var ph = zoom ? (u < 0.32 ? ["dénatur."] : u < 0.58 ? ["hybrid."] : ["élong."]) : null;
      D.T(ctx, "cycle", tx, Y1 + 26 + th * 1.12 + 50, {s: 13.5, w: 700, c: D.MUT}); D.T(ctx, "" + (zoom ? (m === 4 ? 3 : m) : n), tx, Y1 + 26 + th * 1.12 + 74, {s: 24, w: 800, c: D.INK});
      if (zoom){ var L = GE.lab, PO = D.poser(ctx, [lx + 4, ly + 2, lx + lw - 4, ly + lh - 2]), s1 = mob ? 13 : 14; if (m === 1){ if (L.se < 0.05 && u < 0.1) D.T(ctx, "ADN double brin", lx + lw / 2, L.ya - 22, {s: s1, w: 800, c: D.INK, halo: ha}); if (L.se > 0.9){ D.T(ctx, "5′", L.x0 - 2, L.ya - 13, {s: s1, w: 800, c: CA, halo: ha}); D.T(ctx, "3′", L.x1 + 2, L.ya - 13, {s: s1, w: 800, c: CA, halo: ha}); D.T(ctx, "3′", L.x0 - 2, L.yb + 14, {s: s1, w: 800, c: CB, halo: ha}); D.T(ctx, "5′", L.x1 + 2, L.yb + 14, {s: s1, w: 800, c: CB, halo: ha}); }
          if (L.am > 0.8 && L.el < 0.05){ D.T(ctx, "amorce", L.x1 - L.lp / 2 - 4, L.ya + 2 * L.gp + 27, {s: s1, w: 800, c: CP, halo: ha}); D.T(ctx, "amorce", L.x0 + L.lp / 2 + 4, L.yb - 2 * L.gp - 27, {s: s1, w: 800, c: CP, halo: ha}); }
          if (L.el > 0.12 && L.el < 0.98) D.T(ctx, "Taq polymérase", lx + lw / 2, (L.ya + L.yb) / 2, {s: s1, w: 800, c: "#96700f", halo: ha}); if (L.el >= 0.999) D.T(ctx, "2 copies identiques", lx + lw / 2, (L.ya + L.yb) / 2, {s: s1 + 1, w: 800, c: D.GREEN, halo: ha}); } else if (L.el >= 0.999) D.tag(ctx, 2 * m + " copies", lx + lw / 2, ly + lh / 2, {s: 15, c: D.GREEN}); }
      else D.tag(ctx, nc(N) + (N < 1.5 ? " copie" : " copies"), lx + lw / 2, ly + lh - 20, {s: mob ? 14 : 15.5, c: D.BLUE});
      ctx.restore();
      /* courbe */
      var a = D.plot(ctx, {L: 62, R: W - 26, T: Y2 + 36, B: Y2 + H2 - 28, x0: 0, x1: 40.5, y0: -1, y1: 12.9, xt: [[0, "0"], [10, "10"], [20, "20"], [30, "30"], [40, null]], yt: [[0, "1"], [3, "10^{3}"], [6, "10^{6}"], [9, "10^{9}"], [12, "10^{12}"]], sy: 13.6}), P = [], Q = [], j, PO = D.poser(ctx, [a.L, a.T + 5, a.R, a.B]), nn = demo.on ? n : 40, id, y; GE.ax = a; GE.plot = [a.L, a.T, a.R, a.B];
      D.T(ctx, "nombre de copies", 24, Y2 + 17, {s: 14, w: 800, a: "left"}); D.T(ctx, "cycles", a.R, a.B + 12, {s: 13.5, w: 800, a: "right"});
      D.line(ctx, [[a.L, a.Y(12)], [a.R, a.Y(12)]], "#b98a5a", 1.4, [5, 4]); PO.put("plateau", [[a.L + 8, a.Y(12) + 13]], {s: 13, c: "#96651f"}); D.T(ctx, D.pick(ctx, ["au début : × " + D.tr(1 + E, 2) + " par cycle", "× " + D.tr(1 + E, 2) + " par cycle"], 13.5, 800, W - 50 - D.tw(ctx, "nombre de copies", 14, 800) - 14), a.R, Y2 + 17, {s: 13.5, w: 800, a: "right", c: D.BLUE});
      for (j = 0; j <= 40; j++){ id = n0.value + j * Math.log10(1 + E); if (id <= 12.9) Q.push([a.X(j), a.Y(id)]); P.push([a.X(j), a.Y(Math.log10(copies(N0, E, j)))]); }
      if (!demo.on || t >= TB){ D.line(ctx, Q, "#9aa8bb", 1.6, [4, 4]); } if (!demo.on){ ctx.save(); ctx.globalAlpha *= 0.3; D.line(ctx, P, D.BLUE, 2.8); ctx.restore(); } var PP = P.slice(0, n + 1); if (PP.length > 1) D.line(ctx, PP, D.BLUE, 3); PO.line(demo.on ? PP : P, 4); var X = a.X(n), Yp = a.Y(Math.log10(N)); PO.dot(X, Yp, 10); D.dot(ctx, X, Yp, D.BLUE, 7);
      PO.put(nc(N), [[X + 14, Yp + 16], [X + 14, Yp - 28], [X - 13, Yp - 15, "right"], [X + 13, Yp - 15], [X - 14, Yp + 17, "right"], [X + 16, Yp + 30], [a.R - 7, Yp + 19, "right"], [a.R - 7, Yp + 31, "right"], [a.R - 7, Yp + 44, "right"], [a.R - 7, Yp - 15, "right"]], {s: 15, c: D.BLUE, tient: 1, mem: MEM, key: "N"}); }
    /* le tube après n cycles : plus il y a de copies, plus la loupe est remplie (une molécule dessinée = de plus en plus de copies) */
    var FO = []; (function(){ var r = D.rng(12), i, j, b, bd, q, d; for (i = 0; i < 90; i++){ b = null; bd = -1; for (j = 0; j < 24; j++){ q = [r(), r()]; d = 9; FO.forEach(function(p){ d = Math.min(d, Math.hypot(p[0] - q[0], (p[1] - q[1]) * 1.2)); }); if (d > bd){ bd = d; b = q; } } FO.push([b[0], b[1], r() * 3.14, r()]); } })();
    function foule(ctx, x, y, w, h, N, dk){ var m = Math.round(D.clamp(1 + Math.log10(Math.max(1, N)) * 7.4, 1, 90)), i; for (i = 0; i < m; i++){ var q = FO[i], T = st.T, X = x + 16 + q[0] * (w - 32) + 5 * Math.sin(T * (0.8 + q[3]) + i), Y = y + 14 + q[1] * (h - 62) + 5 * Math.cos(T * (0.9 + q[3] * 0.6) + i * 2), a = q[2] + 0.4 * Math.sin(T * 0.6 + i), L = 13, C = Math.cos(a), Z = Math.sin(a); helice(ctx, X - C * L, Y - Z * L, C, Z, 2 * L); } }
    function helice(ctx, x, y, C, Z, L){ [[CA, 0], [CB, Math.PI]].forEach(function(q){ ctx.strokeStyle = q[0]; ctx.lineWidth = 2.3; ctx.lineCap = "round"; ctx.beginPath(); for (var d = 0; d <= L; d += 2){ var v = 3.1 * Math.sin(d * 0.48 + q[1]), px = x + C * d - Z * v, py = y + Z * d + C * v; if (d) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke(); }); }
    /* ---- gel : cuve vue de dessus, puits en haut, sous lumière UV ---- */
    function vueGel(ctx, W, mob, dk, t, N0, E, n, N, s, ng, vis, ha, dt){ var X0 = 10, w = W - 20, Y1 = 90, H1 = 520, gw = Math.round((w - 20) * (mob ? 0.6 : 0.56)), gx = X0 + 12, gy = Y1 + 12, gh = H1 - 24, y0 = gy + 74, y1 = gy + gh - 62, mg = st.mg, i; D.card(ctx, X0, Y1, w, H1); GE.gel = [gx, y0 - 26, gx + gw, y1 + 18];
      function yp(sz2, m){ return y0 + (y1 - y0 - 0) * (0.05 + 0.93 * lg(sz2)) * m; }
      var lx0 = gx + (mob ? 52 : 60), lk = [lx0, lx0 + (gw - (lx0 - gx) - 14) * 0.37 - (mob ? 6 : 3), lx0 + (gw - (lx0 - gx) - 14) * 0.7 - 5], lw = Math.min(mob ? 36 : 46, (gw - (lx0 - gx) - 14) * 0.27), cn = copies(ct.value ? 10 : 0, E, n), ngc = masse(cn, s), al = st.al;
      D.raw(ctx, function(){ /* cuve et tampon */ D.rr(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = D.lin(ctx, gx, 0, gx + gw, 0, [[0, "#33425a"], [0.08, "#53647f"], [0.92, "#4b5c77"], [1, "#2c3a50"]]); ctx.fill(); D.rr(ctx, gx + 6, gy + 30, gw - 12, gh - 60, 5); ctx.fillStyle = "#1a2a47"; ctx.fill();
        /* électrodes */ [[gy + 40, "#aab4c3"], [gy + gh - 40, "#d8644f"]].forEach(function(q){ D.line(ctx, [[gx + 14, q[0]], [gx + gw - 14, q[0]]], q[1], 2.4); });
        if (mg > 0 && mg < 1) for (i = 0; i < 16; i++){ var fz = (st.T * 0.9 + i * 0.37) % 1; ctx.fillStyle = "rgba(220,235,255," + 0.55 * (1 - fz) + ")"; ctx.beginPath(); ctx.arc(gx + 20 + (i * 0.618 % 1) * (gw - 40), (i % 2 ? gy + 40 : gy + gh - 40) - 7 * fz, 1.6, 0, 7); ctx.fill(); }
        /* plaque d'agarose */ D.rr(ctx, gx + 12, gy + 50, gw - 24, gh - 100, 4); ctx.fillStyle = D.lin(ctx, 0, gy + 50, 0, gy + gh - 50, [[0, "#24406f"], [1, "#1b3259"]]); ctx.fill(); ctx.strokeStyle = "rgba(180,210,255,.35)"; ctx.lineWidth = 1.2; ctx.stroke();
        lk.forEach(function(x){ D.rr(ctx, x, y0 - 9, lw, 8, 2); ctx.fillStyle = "#0c1830"; ctx.fill(); ctx.strokeStyle = "rgba(160,195,250,.55)"; ctx.lineWidth = 1; ctx.stroke(); });
        ctx.save(); ctx.globalAlpha *= al;
        /* colorant de charge (bleu), puis bandes fluorescentes */ var yc = yp(250, mg) + (mg > 0 ? 0 : -5); lk.forEach(function(x){ ctx.fillStyle = "rgba(96,140,255,.5)"; D.rr(ctx, x + 2, yc - 2.5, lw - 4, 5, 2.5); ctx.fill(); });
        function bande(x, sz2, f){ if (f <= 0) return; var y = yp(sz2, mg) - (mg > 0 ? 0 : 5), h = 4.2 + 1.8 * f + 3 * (1 - mg); D.glow3(ctx, x + lw / 2, y, lw * 0.8, h * 2.6, "#ffb347", 0.55 * f); ctx.save(); ctx.globalAlpha *= 0.25 + 0.75 * f; D.rr(ctx, x + 1.5, y - h / 2, lw - 3, h, h / 2); ctx.fillStyle = D.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, "#ffd79a"], [0.5, "#fff0d2"], [1, "#ffb85a"]]); ctx.fill(); ctx.restore(); }
        LAD.forEach(function(q){ bande(lk[0], q, q === 500 || q === 1000 ? 0.75 : 0.45); }); if (vis) bande(lk[1], s, D.clamp(0.35 + 0.65 * Math.log10(ng / 5) / 1.7, 0.35, 1)); if (ngc >= 5) bande(lk[2], s, D.clamp(0.35 + 0.65 * Math.log10(ngc / 5) / 1.7, 0.35, 1)); ctx.restore(); });
      /* textes de la cuve */
      D.raw(ctx, function(){ var c1 = "#dbe6f7"; D.T(ctx, "−", gx + gw - 18, gy + 17, {s: 22, w: 800, c: "#dbe6f7"}); D.T(ctx, "+", gx + gw - 18, gy + gh - 15, {s: 22, w: 800, c: "#ffb3a3"}); D.T(ctx, "pôle −", gx + 14, gy + 17, {s: 13, w: 700, c: c1, a: "left"}); D.T(ctx, "pôle +", gx + 14, gy + gh - 15, {s: 13, w: 700, c: "#ffb3a3", a: "left"});
        var hs = mob ? 12.5 : 13.5, yy = y0 - 19; if (mg < 0.02 || true){ var xe = lk[1] + lw / 2 - D.tw(ctx, "PCR", hs, 800) / 2 - 5, le = D.tw(ctx, "échelle", hs, 700); D.T(ctx, "échelle", Math.min(lk[0] + lw / 2, xe - le / 2), yy, {s: hs, w: 700, c: c1}); D.T(ctx, "PCR", lk[1] + lw / 2, yy, {s: hs, w: 800, c: "#ffd79a"}); D.T(ctx, "témoin", lk[2] + lw / 2, yy, {s: hs, w: 700, c: c1}); } if (mg > 0.1){ ctx.save(); ctx.globalAlpha *= D.u(mg, 0.1, 0.2) * al; D.T(ctx, "colorant", Math.min(lk[2] + lw / 2 + D.tw(ctx, "colorant", 12.5, 700) / 2, gx + gw - 16), yp(250, mg) + 12, {s: 12.5, w: 700, c: "#a9c1ff", a: "right"}); ctx.restore(); }
        if (mg > 0.82){ ctx.save(); ctx.restore(); ctx.save(); ctx.globalAlpha *= D.u(mg, 0.82, 0.97) * al; LAD.forEach(function(q){ D.T(ctx, D.fx(q, 0), lk[0] - 6, yp(q, mg), {s: mob ? 12.2 : 13, w: 700, c: "#c9d8ef", a: "right"}); }); ctx.restore(); } });
      /* ---- à droite : fragments dans les mailles, puis droite d'étalonnage ---- */
      var rx = gx + gw + 12, rw = X0 + w - 12 - rx, cal = demo.on ? st.cal : mg >= 0.999 ? 1 : 0; st.cz = demo.on ? cal : (cal ? Math.min(1, (st.cz || 0) + dt * 3) : 0); mailles(ctx, rx, gy, rw, 196, dk, mg, mob); etal(ctx, rx, gy + 208, rw, gh - 208, dk, st.cz, mob, s, vis, mg, ha); }
    D.glow3 = D.glow3 || function(ctx, x, y, a, b, col, al){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.scale(1, b / a); ctx.fillStyle = D.rad(ctx, 0, 0, 0, a, [[0, col], [1, D.rgba(col, 0)]]); ctx.beginPath(); ctx.arc(0, 0, a, 0, 7); ctx.fill(); ctx.restore(); };
    /* loupe : filet d'agarose, un petit et un grand fragment ; le petit avance plus vite */
    var FI = []; (function(){ var r = D.rng(5), i; for (i = 0; i < 26; i++) FI.push([r(), r(), r() * 3.14, 0.25 + 0.35 * r()]); })();
    function mailles(ctx, x, y, w, h, dk, mg, mob){ D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, 10); ctx.fillStyle = dk ? "#122338" : "#eef4fb"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.3)" : "#c3cedd"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.save(); D.rr(ctx, x, y, w, h, 10); ctx.clip();
        FI.forEach(function(q, i){ var cx = x + q[0] * w, cy = y + 24 + q[1] * (h - 24), L = q[3] * w; ctx.strokeStyle = i % 2 ? "rgba(140,160,190,.42)" : "rgba(140,160,190,.6)"; ctx.lineWidth = i % 2 ? 3 : 4.4; ctx.beginPath(); ctx.moveTo(cx - Math.cos(q[2]) * L, cy - Math.sin(q[2]) * L); ctx.quadraticCurveTo(cx + 8, cy - 8, cx + Math.cos(q[2]) * L, cy + Math.sin(q[2]) * L); ctx.stroke(); });
        function frag(cx, d, L, col){ var yy = y + d, P = [[], []], j; for (j = 0; j <= L; j += 2.5){ var bx = cx + (L > 50 ? 9 : 3) * Math.sin(j * 0.09 + st.T * 1.6 + cx), by = yy - j, v = 3.4 * Math.sin(j * 0.45); P[0].push([bx + v, by]); P[1].push([bx - v, by]); } D.line(ctx, P[0], CA, 2.6); D.line(ctx, P[1], CB, 2.6); }
        frag(x + w * 0.3, 50 + (h - 80) * mg, 24, 0); frag(x + w * 0.72, 50 + (h - 80) * 0.44 * mg, 74, 0); ctx.fillStyle = dk ? "#122338" : "#eef4fb"; ctx.fillRect(x + 1, y + 1, w - 2, 24); ctx.restore(); });
      D.fit(ctx, ["dans les mailles", "agarose"], x + w / 2, y + 14, w - 12, {s: 13, w: 800, c: D.INK}); /* chaque mot sous son fragment */ [[["petit : vite", "petit"], 0.3, 1, D.GREEN], [["grand : freiné", "grand"], 0.72, 0.44, D.RED]].forEach(function(q){ var m = D.pick(ctx, q[0], 12.5, 800, w * 0.5), l = D.tw(ctx, m, 12.5, 800); D.T(ctx, m, D.clamp(x + w * q[1], x + 5 + l / 2, x + w - 5 - l / 2), y + 63 + (h - 80) * q[2] * mg, {s: 12.5, w: 800, c: q[3], halo: true, hw: 5}); }); }
    /* distance parcourue selon log(taille) */
    function etal(ctx, x, y, w, h, dk, al, mob, s, vis, mg, ha){ D.T(ctx, "distance", x + 2, y + 10, {s: 13.5, w: 800, a: "left"}); var a = D.plot(ctx, {L: x + 14, R: x + w - 6, T: y + 26, B: y + h - 30, x0: 1.9, x1: 3.55, y0: 0, y1: 1.05, xt: [[2, "100"], [3, "1 000"]], yt: [[0, null], [0.5, null], [1, null]]}), f = function(q){ return (0.05 + 0.93 * lg(q)) * mg; }, PO = D.poser(ctx, [a.L, a.T, a.R + 2, a.B]), l3 = Math.log10(3000);
      D.T(ctx, mob ? "taille (pb)" : "taille (pb), échelle log", x + w / 2 + 2, y + h - 6, {s: 13, w: 700, c: D.INK}); D.line(ctx, [[a.X(2), a.Y(f(100))], [a.X(l3), a.Y(f(3000))]], D.MUT, 2); PO.line([[a.X(2), a.Y(f(100))], [a.X(l3), a.Y(f(3000))]], 4); LAD.forEach(function(q){ D.disc(ctx, a.X(Math.log10(q)), a.Y(f(q)), 3.8, "#c9892e"); }); if (!vis) return; var X = a.X(Math.log10(s)), Y = a.Y(f(s)); if (mg > 0.08) D.dot(ctx, X, Y, D.GREEN, 6.5); if (al <= 0.01) return; ctx.save(); ctx.globalAlpha *= al; D.line(ctx, [[a.L, Y], [X - 7, Y]], D.GREEN, 1.6, [4, 3]); D.line(ctx, [[X, Y + 7], [X, a.B]], D.GREEN, 1.6, [4, 3]); PO.put(D.fx(s, 0) + (mob ? "" : " pb"), [[X + 11, Y - 12], [X - 11, Y + 15, "right"], [X + 12, Y - 22], [X - 10, Y - 12, "right"], [X - 8, Y + 26, "right"], [X + 8, Y + 20], [a.R - 2, a.T + 14, "right"], [a.R - 2, a.T + 40, "right"]], {s: 14.5, c: D.GREEN, mem: MEM, key: "s"}); ctx.restore(); }
    prep(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; prep(); } } render(dt); }).play();
  }
});
})();
})();









/* BIO3D-BEGIN:s_c07_adn.js */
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

/* <v8 ub-c07-3d-adn-fourche-replication> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, scène 3D agrandie (style « labo épuré ») : la fourche en grand, debout ; les deux copies descendent, l'une d'un trait, l'autre par fragments ; dessous, la longueur copiée à l'échelle */
var H = 620, P1 = "#2f5fc4", P2 = "#1f93a8", ROU = "#d83a34", ORA = "#f0871c", VIO = "#a63bc4", HEL = "#7a55d6", LIG = "#1b9a6c";
SFA.sim({
  id:"ub-c07-3d-adn-fourche-replication", ch:"c07", tag:"ADN · 3D",
  titre:"La double hélice d'ADN en 3D et la fourche de réplication",
  resume:"La fourche de réplication en grand, en 3D : l'hélicase ouvre l'hélice, un brin est copié d'un trait, l'autre par fragments d'Okazaki que la ligase soude.",
  but:"Glisse la molécule pour la tourner. Compare une bactérie et une cellule eucaryote, retire la ligase ou masque les amorces, et lis combien de tours l'hélicase doit dérouler par seconde.",
  aRetenir:"La double hélice (pas de 3,4 nm, 10,5 pb par tour, deux brins antiparallèles) s'ouvre sous l'hélicase. Les ADN polymérases n'allongent qu'en 5'→3' et à partir d'une amorce d'ARN : un brin est synthétisé en continu (brin avancé), l'autre en fragments d'Okazaki (≈ 1 000 à 2 000 nt chez les procaryotes, 100 à 200 chez les eucaryotes) : amorces retirées, trous comblés, coupures scellées par l'ADN ligase. Chaque ADN fille garde un brin parental : réplication semi-conservative (Meselson et Stahl).",
  piege:"La polymérase ne peut pas démarrer seule : sans amorce d'ARN (primase), pas de réplication. Et les fragments d'Okazaki ne sont pas sur « l'autre côté » par magie : ils sont dus à l'orientation 5'→3' de la polymérase face à un brin matrice antiparallèle. Dans la scène 3D, la vitesse et la longueur des fragments ne sont pas à l'échelle ; les barres du bas le sont.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29, T0 = 0, off = 0, tr = 0, yaw = 0, pit = 0, vy = 0, drag = null, G = {};
    var org = k.seg("Organisme", [["p", "Procaryote"], ["e", "Eucaryote"]], "p", function(){ demo.stop(); tr = 0; }), spd = k.slider("Vitesse d'animation", 0, 2, 0.1, 1, "×", function(){ demo.stop(); });
    var lig = k.toggle("ADN ligase active", true, function(){ demo.stop(); }), prim = k.toggle("Montrer les amorces d'ARN", true, function(){ demo.stop(); }), bas = k.toggle("Montrer les bases (A, T, G, C)", true, function(){ demo.stop(); });
    var demo = D.demo(k, function(){ org.set("p"); spd.set(1); lig.set(true); prim.set(true); yaw = pit = 0; drive(0); }), ro = k.readouts(["Vitesse de la fourche", "Tours déroulés / s", "Taille d'un fragment", "Fragments / s"]), nt = D.note(k);
    function drive(t){ off = 2 + t * 0.26; tr = t * 0.215; }
    var TI = [[0, "Pourquoi un brin en morceaux ?", ""],
      [3.3, [["L'hélicase "], ["ouvre la double hélice", HEL]], ["95 tours par seconde chez une bactérie", "95 tours par seconde (bactérie)"]],
      [7.2, [["La polymérase a "], ["un seul sens", D.RED]], ["elle allonge toujours de 5′ vers 3′"]],
      [11.2, [["À gauche : "], ["d'un seul trait", ROU]], ["elle avance derrière l'hélicase, sans s'arrêter", "elle suit l'hélicase sans s'arrêter"]],
      [15, [["À droite : "], ["par fragments", D.OTX]], ["elle s'éloigne de la fourche, puis recommence plus haut", "elle s'éloigne, puis recommence"]],
      [19.6, [["Les fragments sont "], ["soudés", LIG]], ["l'amorce est remplacée, puis la ligase relie les bouts", "amorce remplacée, puis ligase"]],
      [24, [["Un seul sens", D.RED], [", donc "], ["des morceaux", D.OTX]], ["les deux brins d'origine pointent en sens opposés", "les brins d'origine sont en sens opposés"]]];
    c.pointer(function(ty, q){ var p = V.pt(q), dd = p.y > 92 && p.y < 486; if (ty === "move"){ c.cv.style.cursor = dd ? "grab" : "default"; return; } if (ty === "down" && dd) drag = {x:p.x, y:p.y, a:yaw, e:pit}; if (ty === "drag" && drag){ yaw = drag.a + (p.x - drag.x) * 0.011; pit = D.clamp(drag.e + (p.y - drag.y) * 0.006, -0.7, 0.7); } if (ty === "up") drag = null; if (ty !== "move") k.redraw(); });
    c.cv.style.touchAction = "pan-y";
    /* ---- billes en volume, gardées en mémoire : couleur × profondeur ---- */
    var SP = {}; function spr(col, lv, dk){ var k0 = col + lv + dk; if (SP[k0]) return SP[k0]; var cv = document.createElement("canvas"), x = cv.getContext("2d"), q = D.mix(col, dk ? "#16243a" : "#eef2f8", lv * 0.11); cv.width = cv.height = 48; x.fillStyle = D.rad(x, 17, 15, 0, 34, [[0, D.shade(q, 0.62)], [0.34, D.shade(q, 0.12)], [0.72, D.shade(q, -0.14)], [1, D.shade(q, -0.42)]]); x.beginPath(); x.arc(24, 24, 23, 0, 6.2832); x.fill(); return (SP[k0] = cv); }
    var R = 0.285, GR = 2.45, DS = 1 / 10.5, BC = ["#39b56a", "#e6b422", "#3b9fe0", "#ee7fb4"], TAU = 6.283185;
    function alea(j){ var x = Math.sin(j * 12.9898 + 1.7) * 43758.5453; return Math.floor((x - Math.floor(x)) * 4); }
    function sm(x){ x = D.clamp(x, 0, 1); return x * x * (3 - 2 * x); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, h = D.titre(t, TI), pro = org.value === "p", vit = pro ? 1000 : 50, lf = pro ? 1500 : 150, Lf = pro ? 0.8 : 0.5, sp = 0.52, pl = 0.14, L = 4.5, liga = lig.value, i, j;
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else if (!liga) D.head(ctx, W, [["Sans ligase : "], ["le brin reste coupé", D.RED]], ["les fragments se suivent, mais rien ne les relie", "rien ne relie les fragments"]); else D.head(ctx, W, [[D.nz(vit / 10.5, pro ? 0 : 1) + " tours "], ["déroulés par seconde", HEL]], [D.fx(vit, 0) + " paires de bases par seconde ÷ 10,5 par tour", D.fx(vit, 0) + " pb/s ÷ 10,5 pb par tour"]);
      /* ---- scène ---- */
      var y0 = 90, y1 = 490; D.card(ctx, 10, y0, W - 20, y1 - y0); var cx = W / 2, fy = 208, sc = mob ? 97 : 108, dx = W / 2 - R * sc - (mob ? 36 : 62), A = Math.atan(dx / (y1 - fy)), sA = Math.sin(A), cA = Math.cos(A), ya = yaw + 0.34 * Math.sin(T0 * 0.5), pi = pit + 0.10, cy = Math.cos(ya), sy = Math.sin(ya), cp = Math.cos(pi), spi = Math.sin(pi), F = 9;
      function pj(x, y, z){ var X = x * cy + z * sy, Z = -x * sy + z * cy, Y = y * cp - Z * spi, Q = y * spi + Z * cp, f = F / (F - Q); return [cx + X * f * sc, fy - Y * f * sc, Q, f]; }   /* Q grand = devant */
      /* point d'un brin : sg 0 = ADN parental (s < 0), 1 = copie de gauche, 2 = copie de droite ; r en rayons */
      function pt(sg, s, th, r){ var a = Math.cos(th) * r, b = Math.sin(th) * r; if (!sg) return pj(a, -s, b); var g = sg === 1 ? -1 : 1; return pj(g * sA * s + cA * a, -cA * s + g * sA * a, b); }
      function ang(s){ return TAU * (s - off); }
      /* morceaux du brin discontinu : [début près de la fourche, fin] */
      var ph = off / Lf - Math.floor(off / Lf), fr = [], a0 = sp + Lf * ph; fr.push([a0, a0 + Math.max(Lf * ph, 0.02), 0]); for (i = 1; a0 + i * Lf < L + 1; i++) fr.push([a0 + i * Lf, a0 + (i + 1) * Lf, i]);
      function couv(s){ var v = 0; for (var i = 0; i < fr.length; i++) v = Math.max(v, Math.min(sm((s - fr[i][0]) / 0.2 + 0.5), sm((fr[i][1] - s) / 0.2 + 0.5))); return v; }
      var IT = [], rb = mob ? 5.6 : 6.6; function niv(z){ return Math.round(D.clamp((0.45 - z) * 4.2, 0, 6)); }
      function bille(p, r, col, al){ IT.push([p[2], 0, p, r, col, al]); } function barre(p, q, col, al){ IT.push([(p[2] + q[2]) / 2 - 0.02, 1, p, q, col, al]); }
      var PAS = 1 / 84, s, th, kk, q;
      for (s = -1.4; s < L; s += PAS){ th = ang(s);
        if (s < 0){ bille(pt(0, s, th, R), rb, P1); bille(pt(0, s, th + GR, R), rb, P2); continue; }
        var d1 = sm((s - 0.30) / 0.25), d2 = couv(s); bille(pt(1, s, th, R * (0.45 + 0.55 * Math.max(d1, 1 - sm(s / 0.22)))), rb, P1); bille(pt(2, s, th + GR, R * (0.45 + 0.55 * Math.max(d2, 1 - sm(s / 0.22)))), rb, P2);
        if (s > sp - 0.05) bille(pt(1, s, th + GR, R), rb, ROU);
        for (i = 0; i < fr.length; i++) if (s >= fr[i][0] && s < fr[i][1]){ var e = s - fr[i][0], jo = fr[i][2] >= 2, fait = fr[i][2] > 2 ? 1 : fr[i][2] === 2 ? ph : 0, arn = prim.value && e < pl && (!jo || e > pl * D.clamp(fait / 0.3, 0, 1)), coup = e < 0.05 && !(jo && liga && fait > 0.62); if (!coup) bille(pt(2, s, th, R), rb, arn ? VIO : ORA); } }
      /* bases : une paire de demi-barreaux par paire de bases ; une seule moitié quand le brin est seul */
      var j0 = Math.ceil((-1.4 - off) / DS), j1 = Math.floor((L - off) / DS); for (j = j0; j <= j1; j++){ s = j * DS + off; th = ang(s); var b = alea(j), c1 = bas.value ? BC[b] : "#aebbcf", c2 = bas.value ? BC[b ^ 1] : "#aebbcf"; if (s < 0){ kk = pt(0, s, th + GR / 2, R * 0.33); barre(pt(0, s, th, R), kk, c1); barre(pt(0, s, th + GR, R), kk, c2); continue; }
        if (s > sp){ kk = pt(1, s, th + GR / 2, R * 0.33); barre(pt(1, s, th, R), kk, c1); barre(pt(1, s, th + GR, R), kk, c2); } else if (s > 0.12) barre(pt(1, s, th, R * 0.6), pt(1, s, th, -R * 0.1), c1);
        d2 = couv(s); if (d2 > 0.5){ kk = pt(2, s, th + GR / 2, R * 0.33); barre(pt(2, s, th + GR, R), kk, c2); barre(pt(2, s, th, R), kk, c1); } else if (s > 0.12) barre(pt(2, s, th + GR, R * (0.45 + 0.55 * d2)), pt(2, s, th + GR, -R * 0.1), c2); }
      /* enzymes */
      for (i = 0; i < 6; i++){ var an = -off * TAU * 0.5 + i * TAU / 6; bille(pj(Math.cos(an) * 0.385, 0.08, Math.sin(an) * 0.385), sc * 0.225, HEL, 0.95); }
      function poly(sg, s, col, al){ var g = sg === 1 ? -1 : 1; [[0, 0.15, 0.27], [0.21, -0.02, 0.21], [-0.21, -0.02, 0.21]].forEach(function(z){ var x = g * sA * (s + z[1]) + cA * z[0], y = -cA * (s + z[1]) + g * sA * z[0], p = pj(x, y, -0.05); bille(p, sc * z[2], col, al); IT[IT.length - 1][0] = 0.5; }); }
      poly(1, sp + 0.04, ROU, 0.42); var ap = Math.min(D.u(ph, 0, 0.08), 1 - D.u(ph, 0.93, 1)); poly(2, a0 + Lf * ph, ORA, 0.46 * ap); var sl = a0 + 2 * Lf, al = liga ? Math.min(D.u(ph, 0.34, 0.42), 1 - D.u(ph, 0.72, 0.8)) : 0, pL = pt(2, sl, ang(sl), R); if (al > 0){ bille(pL, sc * 0.17, LIG, 0.75 * al); IT[IT.length - 1][0] = 1; }
      IT.sort(function(a, b){ return a[0] - b[0]; });
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 10.5, y0 + 0.5, W - 21, y1 - y0 - 1, 12); ctx.clip(); ctx.fillStyle = D.rad(ctx, cx, fy + 60, 20, 330, dk ? [[0, "#213452"], [1, "#16243a"]] : [[0, "#ffffff"], [1, "#edf2f9"]]); ctx.fillRect(10, y0, W - 20, y1 - y0); ctx.lineCap = "round";
        IT.forEach(function(z){ var p = z[2], r; if (z[5] === 0) return; if (z[1]){ ctx.strokeStyle = D.mix(z[4], dk ? "#16243a" : "#eef2f8", niv(z[0]) * 0.10); ctx.lineWidth = (mob ? 3.1 : 3.7) * p[3]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(z[3][0], z[3][1]); ctx.stroke(); return; } r = z[3] * p[3]; if (z[5] != null) ctx.globalAlpha = z[5]; ctx.drawImage(spr(z[4], z[3] > 12 ? 0 : niv(p[2]), dk), p[0] - r, p[1] - r, 2 * r, 2 * r); ctx.globalAlpha = 1; });
        /* sans ligase : les coupures restent, en rouge */
        if (!liga) for (i = 2; i < fr.length; i++){ var pc = pt(2, fr[i][0], ang(fr[i][0]), R), u = (T0 * 0.9) % 1; ctx.strokeStyle = D.nt(ctx, D.RED); ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(pc[0], pc[1], 12, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.arc(pc[0], pc[1], 12 + 7 * u, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; }
        ctx.restore(); });
      /* ---- étiquettes : toujours à côté de la molécule ---- */
      var s1 = mob ? 14 : 16, dw = Math.max(0.35, Math.abs(cy)), ok = Math.abs(ya) < 0.75; D.T(ctx, "ADN d'origine", cx - R * sc - 18, 128, {s:s1, w:800, c:P1, a:"right"}); D.T(ctx, "5′", cx - R * sc - 10, 106, {s:15, w:800, c:P1, a:"right"}); D.T(ctx, "3′", cx + R * sc + 10, 106, {s:15, w:800, c:P2, a:"left"});
      D.T(ctx, "hélicase", cx + 0.63 * sc + 10, fy - 22, {s:s1, w:800, c:HEL, a:"left"});
      if (ok){ var ga = on && t >= 7.2 && t < 11.2 ? 1 + 0.25 * Math.sin(t * 6) : 1, of = 0.50, a = function(g, s, o){ return pj(g * (sA * s + cA * o), -cA * s + sA * o, 0); }, q1 = a(-1, 1.55, of), q2 = a(-1, 0.72, of), q3 = a(1, 0.98, of), q4 = a(1, 1.81, of); D.arrow(ctx, q1[0], q1[1], q2[0], q2[1], ROU, 4 * ga, 15 * ga); D.arrow(ctx, q3[0], q3[1], q4[0], q4[1], ORA, 4 * ga, 15 * ga);
        function pile(L, x, y, al, col){ L.forEach(function(z, j){ D.T(ctx, z, x, y + j * s1 * 1.2, {s:s1, w:800, c:col, a:al}); }); }
        pile(["copié", "en continu"], 22, q2[1] - s1 * (mob ? 1.9 : 1.2), "left", ROU); pile(["copié par", "fragments"], W - 22, q3[1] - s1 * (mob ? 2.1 : 1.8), "right", D.OTX); }
      if (Math.abs(ya) < 0.6 && Math.abs(pit) < 0.3){ var bL = cx - dx * dw * 0.93, yb = y1 - 15; D.T(ctx, "3′", Math.max(20, bL - R * sc - 13), yb, {s:15, w:800, c:P1, halo:true}); D.T(ctx, "5′", bL + R * sc + 16, yb, {s:15, w:800, c:ROU, halo:true}); var bR = cx + dx * dw * 0.93; D.T(ctx, "3′", bR - R * sc - 16, yb, {s:15, w:800, c:D.OTX, halo:true}); D.T(ctx, "5′", Math.min(W - 20, bR + R * sc + 13), yb, {s:15, w:800, c:P2, halo:true}); }
      var xm = Math.abs(cy) > 0.8 ? cx - (mob ? 43 : 48) : 24; if (!SFA.studio) (mob ? ["glisse pour", "tourner"] : ["glisse pour tourner"]).forEach(function(z, j){ D.T(ctx, z, W - 24, 129 + j * 15, {s:12.6, w:700, c:D.MUT, a:"right"}); }); if (prim.value) { D.raw(ctx, function(){ ctx.drawImage(spr(VIO, 0, dk), xm, y1 - 58, 12, 12); }); D.T(ctx, "amorce", xm + 18, y1 - 52, {s:s1 - 1, w:800, c:VIO, a:"left"}); }
      if (liga){ D.raw(ctx, function(){ ctx.drawImage(spr(LIG, 0, dk), xm, y1 - 36, 12, 12); }); D.T(ctx, "ligase", xm + 18, y1 - 30, {s:s1 - 1, w:800, c:LIG, a:"left"}); }
      /* ---- longueur copiée, à l'échelle ---- */
      var yc = y1 + 8, mx = 4 * lf, X0 = mob ? 100 : 108, X1 = W - 32, X = function(n){ return X0 + (X1 - X0) * n / mx; }, n = Math.min(mx, tr * vit); D.card(ctx, 10, yc, W - 20, H - 10 - yc); D.fit(ctx, ["longueur copiée, à l'échelle"], 22, yc + 17, W * 0.66, {s:13.5, w:700, c:D.MUT, a:"left"}); D.T(ctx, "en " + D.fx(n / vit, 1) + " s", W - 24, yc + 17, {s:15, w:800, a:"right"});
      var b1 = yc + 41, b2 = yc + 67; D.T(ctx, "continu", 22, b1, {s:13.5, w:800, c:ROU, a:"left"}); D.T(ctx, "fragments", 22, b2, {s:13.5, w:800, c:D.OTX, a:"left"});
      D.raw(ctx, function(){ [[b1, P1], [b2, P2]].forEach(function(z){ D.line(ctx, [[X(0), z[0] + 7], [X(n), z[0] + 7]], D.nt(ctx, z[1]), 2.4); D.line(ctx, [[X(n), z[0] + 7], [X1, z[0] + 7]], dk ? "#31435f" : "#d3dbe6", 2.4); });
        ctx.fillStyle = ROU; if (n > 0) ctx.fillRect(X(0), b1 - 6, X(n) - X(0), 11); for (i = 0; (i + 1) * lf <= n + 1e-6; i++){ var p0 = (i + 1) * lf, ll = Math.min(lf, n - p0), sou = liga && n >= (i + 2) * lf + lf * 0.35, pw = Math.max(3.5, X(lf * 0.07) - X0), rem = n >= (i + 2) * lf + lf * 0.2; ctx.fillStyle = ORA; ctx.fillRect(X(p0 - ll), b2 - 6, X(p0) - X(p0 - ll), 11); if (prim.value && !rem){ ctx.fillStyle = VIO; ctx.fillRect(X(p0) - pw, b2 - 6, pw, 11); } if (!sou){ ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(X(p0) - 0.5, b2 - 7, 2.5, 13); if (!liga && rem){ ctx.fillStyle = D.nt(ctx, D.RED); ctx.fillRect(X(p0) - 0.5, b2 - 9, 2.5, 17); } } } });
      for (i = 0; i <= 4; i++) if (!mob || i % 2 === 0 || !pro) D.T(ctx, D.fx(i * lf, 0) + (i === 4 ? " nt" : ""), i === 4 ? X1 + 8 : X(i * lf), b2 + 22, {s:12.6, w:600, c:D.MUT, a:i === 4 ? "right" : "center"});
      V.end();
      ro.set(0, D.fx(vit, 0) + " pb/s"); ro.set(1, on && t < 3.3 ? "?" : "≈ " + D.fx(vit / 10.5, pro ? 0 : 1)); ro.set(2, "≈ " + D.fx(lf, 0) + " nt"); ro.set(3, "≈ " + D.fx(vit / lf, 2));
      nt(!liga ? "Sans ADN ligase, les coupures entre fragments ne sont pas scellées (cercles rouges) : le brin néoformé reste en morceaux et se casse facilement." : pro ? "Bactérie : fourche très rapide (≈ 1 000 pb/s) et longs fragments d'Okazaki. Chaque copie garde un brin d'origine (bleu) : la réplication est semi-conservative." : "Eucaryote : fourche plus lente (≈ 50 pb/s), fragments courts (≈ 150 nt, environ un par nucléosome), nombreuses origines de réplication.", liga ? "ok" : "bad"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var pr = org.value === "p"; off += dt * spd.value * (pr ? 0.26 : 0.13); tr += dt * spd.value * (pr ? 0.215 : 0.5); if (tr * (pr ? 1000 : 50) > (pr ? 6000 : 600) * 1.06) tr = 0; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c07-3d-adn-fourche-replication> */

})();
/* BIO3D-END:s_c07_adn.js */

/* BIO3D-BEGIN:s_c07_ribosome.js */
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
  id:"ub-c07-3d-ribosome-traduction", ch:"c07", tag:"Traduction · 3D",
  titre:"Le ribosome en 3D : lire l'ARNm, ajouter un acide aminé à la fois",
  resume:"Sites A, P et E, arrivée de l'ARNt, liaison peptidique, translocation, terminaison : suis le cycle d'élongation codon par codon.",
  but:"Choisis un ARNm (sauvage ou muté) ou écris le tien, avance étape par étape ou en automatique, tourne le ribosome et observe la chaîne polypeptidique sortir par le tunnel.",
  aRetenir:"Le ribosome (grande et petite sous-unités) lit l'ARNm de 5' vers 3', un codon à la fois. Cycle d'élongation : (1) l'ARNt aminoacylé dont l'anticodon est complémentaire entre au site A (aidé par EF-Tu·GTP) ; (2) la grande sous-unité catalyse la liaison peptidique (ribozyme) : la chaîne passe sur l'ARNt du site A ; (3) translocation (EF-G·GTP) : l'ARNm avance d'un codon, A → P, P → E, et l'ARNt déchargé quitte. Un codon stop (UAA, UAG, UGA) est reconnu par un facteur de terminaison, pas par un ARNt : la chaîne est libérée.",
  piege:"Aucun ARNt ne reconnaît les codons stop. Une mutation qui insère ou supprime une base (non multiple de 3) décale tout le cadre de lecture en aval ; une substitution, elle, ne change qu'un codon (silencieuse, faux-sens ou non-sens). Les sous-unités sont schématisées par des nuages de billes et le tunnel n'est pas à l'échelle.",
  build:function(k,S){
    var c = k.canvas(430), pal = P(S), v = V3(c, S, {yaw:0.25, pit:0.2, D:12, sc:50, auto:false});
    var WILD = "AUGGCUUACGAACUGAAAUGGUAA";
    var PRE = {w:WILD, s:"AUGGCUUACGAGCUGAAAUGGUAA", m:"AUGGCUUACGUACUGAAAUGGUAA", n:"AUGGCUUAAGAACUGAAAUGGUAA", f:"AUGAGCUUACGAACUGAAAUGGUAA"};
    var NOTE = {w:"ARNm sauvage : Met-Ala-Tyr-Glu-Leu-Lys-Trp puis stop.", s:"Mutation silencieuse : GAA → GAG, toujours Glu : même protéine.", m:"Mutation faux-sens : GAA → GUA : Glu devient Val.", n:"Mutation non-sens : UAC → UAA : stop prématuré, protéine tronquée (Met-Ala).", f:"Décalage du cadre de lecture : un A inséré après AUG : tout le message en aval est changé."};
    var seqIn = null;
    var TAB = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG", B = "UCAG";
    var N3 = {F:"Phe",L:"Leu",S:"Ser",Y:"Tyr",C:"Cys",W:"Trp",P:"Pro",H:"His",Q:"Gln",R:"Arg",I:"Ile",M:"Met",T:"Thr",N:"Asn",K:"Lys",V:"Val",A:"Ala",D:"Asp",E:"Glu",G:"Gly","*":"Stop"};
    var AC = {F:"#f97316",L:"#fb923c",S:"#10b981",Y:"#14b8a6",C:"#eab308",W:"#a855f7",P:"#6366f1",H:"#3b82f6",Q:"#0ea5e9",R:"#2563eb",I:"#f43f5e",M:"#16a34a",T:"#34d399",N:"#06b6d4",K:"#1d4ed8",V:"#ef4444",A:"#f59e0b",D:"#dc2626",E:"#e11d48",G:"#9ca3af"};
    var BC = {A:"#22c55e", U:"#eab308", G:"#0ea5e9", C:"#f472b6"}, COMP = {A:"U", U:"A", G:"C", C:"G"};
    var seq = WILD, nCod = 8, ic = 0, ics = 0, stage = 0, sp = 0, bond = false, done = "", gtp = 0, stepping = false, relT = 0, startOff = 0, seed = 9;
    function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function aaOf(j){ var cd = seq.substr(3 * j, 3); if (cd.length < 3) return null; var a = B.indexOf(cd[0]), b = B.indexOf(cd[1]), d = B.indexOf(cd[2]); if (a < 0 || b < 0 || d < 0) return null; return TAB[16 * a + 4 * b + d]; }
    var sel = k.select("ARNm", [["w","Sauvage"],["s","Mutation silencieuse"],["m","Mutation faux-sens"],["n","Mutation non-sens"],["f","Insertion d'un A (décalage)"]], "w", function(x){ inp.set(PRE[x]); load(PRE[x]); curNote = NOTE[x]; });
    var curNote = NOTE.w;
    var inp = k.input("Ou ta séquence ARNm (5'→3')", WILD, function(x){ load(x); curNote = "Séquence personnalisée."; });
    var spd = k.slider("Vitesse", 0.3, 3, 0.1, 1, "×");
    var auto = k.toggle("Déroulement automatique", false);
    var ro = k.readouts(["Codon A", "Acide aminé", "Longueur de la chaîne", "GTP consommés"]);
    var info = k.note("", "ok");
    function load(x){
      x = String(x).toUpperCase().replace(/T/g, "U").replace(/[^ACGU]/g, "");
      var p = x.indexOf("AUG"); startOff = p < 0 ? 0 : p;
      seq = p < 0 ? x : x.slice(p); nCod = Math.floor(seq.length / 3);
      ic = 0; ics = 0; stage = 0; sp = 0; bond = false; done = (p < 0 || nCod < 1) ? "Pas de codon d'initiation AUG dans cette séquence : le ribosome ne démarre pas." : ""; gtp = 0; stepping = false; relT = 0;
    }
    function isStop(j){ return aaOf(j) === "*"; }
    function peptide(){ var h = bond ? ic + 1 : ic, out = []; for (var j = 0; j <= h; j++){ var a = aaOf(j); if (a && a !== "*") out.push(a); } return out; }
    /* nuages */
    function cloud(n, rx, ry, rz, cy){ var o = []; for (var i = 0; i < n; i++){ var th = rnd() * 6.28, ph = Math.acos(2 * rnd() - 1), r = Math.pow(rnd(), 0.33); o.push([rx * r * Math.sin(ph) * Math.cos(th), cy + ry * r * Math.cos(ph), rz * r * Math.sin(ph) * Math.sin(th), 0.38 + rnd() * 0.12]); } return o; }
    var big = cloud(30, 1.85, 0.8, 1.0, 0.7), small = cloud(22, 1.7, 0.42, 0.85, -0.85);
    var Dx = 1.0, YM = -0.4;
    function trna(j, x, y, z, al, ph2){
      var a = aaOf(j) || "M", cd = seq.substr(3 * j, 3);
      for (var m = 0; m < 3; m++){ var cx = x + (m - 1) * 0.3; v.ball(cx, y + 0.0, z, 0.095, BC[COMP[cd[m]]], al); }
      v.seg([x, y + 0.1, z], [x, y + 0.65, z], 0.1, "#0e7490", al); v.seg([x, y + 0.65, z], [x - 0.22, y + 1.15, z], 0.1, "#0e7490", al); v.seg([x, y + 0.65, z], [x + 0.25, y + 1.0, z + 0.1], 0.08, "#0e7490", al * 0.8);
      v.ball(x - 0.22, y + 1.2, z, 0.16, AC[a] || "#999", al);
      v.label(N3[a], x - 0.55, y + 1.28, z, "#0f1b2d", 10);
      return [x - 0.22, y + 1.2, z];
    }
    var tunnel = [[0, 0], [-0.6, 0.5], [-1.5, 1.0], [-2.4, 1.4], [-3.3, 1.9]];
    function chainDraw(att, aas, rel){
      /* chemin : point d'attache, puis le tunnel vers la gauche et le haut */
      var pts = [[att[0], att[1], att[2]], [att[0] - 0.1, att[1] + 0.8, 0.1], [-1.4, 1.75, 0.0], [-2.3, 2.15, 0.2], [-3.2, 2.55, 0.0], [-4.2, 2.9, 0.3]];
      var cum = [0], i; for (i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
      var prev = null;
      for (var b = 0; b < aas.length; b++){
        var d = Math.min(b * 0.3 + 0.0, cum[cum.length - 1]), q = 1; while (q < cum.length - 1 && cum[q] < d) q++;
        var f = (d - cum[q - 1]) / (cum[q] - cum[q - 1] || 1), P0 = pts[q - 1], P1 = pts[q];
        var px = P0[0] + (P1[0] - P0[0]) * f - (rel ? rel * 1.2 : 0), py = P0[1] + (P1[1] - P0[1]) * f + (rel ? rel * 0.8 : 0), pz = P0[2] + (P1[2] - P0[2]) * f + 0.08 * Math.sin(b * 1.7);
        var al = rel ? Math.max(0, 1 - rel * 0.8) : 1;
        if (prev) v.seg(prev, [px, py, pz], 0.06, "#6b7280", al);
        v.ball(px, py, pz, 0.14, AC[aas[aas.length - 1 - b]] || "#999", al); prev = [px, py, pz];
      }
    }
    function R(){
      c.clear(); v.sc = Math.min(62, c.W / 7.7); v.oy = 22; v.ox = 24;
      /* sous-unités */
      big.forEach(function(b){ v.ball(b[0], b[1], b[2], b[3], "#60a5fa", 0.15); });
      small.forEach(function(b){ v.ball(b[0], b[1], b[2], b[3], "#fbbf24", 0.18); });
      /* ARNm */
      var last = null;
      for (var n = -5 * 3 - 1; n < (nCod + 6) * 3; n++){
        var j = Math.floor(n / 3), x = (j - ics) * Dx + ((n % 3 + 3) % 3 - 1) * 0.3;
        if (x < -3.5 || x > 3.7) { last = null; continue; }
        var ch = n >= 0 && n < nCod * 3 + (seq.length % 3) ? seq[n] : null, pos = [x, YM - 0.35, 0];
        if (n >= 0 && n < seq.length){ if (last) v.seg(last, pos, 0.05, "#475569", 0.95); v.ball(pos[0], pos[1], pos[2], 0.12, BC[ch]); v.label(ch, pos[0], pos[1] - 0.3, 0, "#0f1b2d", 9); last = pos; }
        else if (n < 0 || n >= seq.length){ if (last) v.seg(last, pos, 0.04, "#94a3b8", 0.6); v.ball(pos[0], pos[1], pos[2], 0.07, "#cbd5e1", 0.7); last = pos; }
      }
      v.label("5'", -3.4, YM - 0.35, 0, pal.grey, 11); v.label("3'", 3.55, YM - 0.35, 0, pal.grey, 11);
      v.label("E", -Dx, -1.75, 0, "#475569", 12); v.label("P", 0, -1.75, 0, "#475569", 12); v.label("A", Dx, -1.75, 0, "#475569", 12);
      /* ARNt : codons ic-2 .. ic+1 */
      var holderPos = null, holder = bond ? ic + 1 : ic;
      for (var q = ic - 2; q <= ic + 1; q++){
        if (q < 0 || q >= nCod) continue;
        var xq = (q - ics) * Dx, al = 1, yq = YM + 0.05, zq = 0;
        if (q === ic + 1 && stage === 0 && !isStop(q)){ var e = 1 - Math.pow(1 - Math.min(1, sp), 2); xq = Dx + (1 - e) * 1.6; yq += (1 - e) * 1.4; zq = (1 - e) * 1.5; al = 0.35 + 0.65 * e; }
        else if (q === ic + 1 && isStop(q)) continue;
        if (xq < -1.2 * Dx){ al = Math.max(0, 1 - (-1.2 * Dx - xq) * 1.6); yq += (-1.2 * Dx - xq) * 0.5; zq += (-1.2 * Dx - xq) * 0.7; }
        if (al <= 0.02) continue;
        var at = trna(q, xq, yq, zq, al);
        if (q === holder) holderPos = at;
      }
      /* facteur de terminaison */
      var rf = false;
      if (isStop(ic + 1) && ic + 1 < nCod && !done.length || (isStop(ic + 1) && done)){
        var e2 = stage === 0 ? 1 - Math.pow(1 - Math.min(1, sp), 2) : 1;
        v.ball(Dx + (1 - e2) * 1.6, YM + 0.4 + (1 - e2) * 1.4, (1 - e2) * 1.5, 0.3, "#16a34a", 0.4 + 0.6 * e2); v.label("RF", Dx + (1 - e2) * 1.6, YM + 0.4 + (1 - e2) * 1.4, (1 - e2) * 1.5, "#fff", 11); rf = true;
      }
      /* peptide */
      var aas = peptide();
      if (holderPos) chainDraw(holderPos, aas, 0);
      else if (relT > 0) chainDraw([-0.2, YM + 0.8, 0], aas, relT);
      if (stage === 1 && sp > 0.4 && sp < 0.85 && !isStop(ic + 1)) v.ball(0.5 * Dx, YM + 1.05, 0.2, 0.25, "#fde047", 0.8 * Math.sin((sp - 0.4) / 0.45 * 3.14));
      v.flush();
      if (rf && stage >= 1 && stage <= 2) S.draw.text(c, "Terminaison : le facteur RF libère la chaîne", c.W / 2, c.H - 14, {size:11, color:pal.green});
      var cdA = seq.substr(3 * (ic + 1), 3), aa2 = aaOf(ic + 1);
      ro.set(0, cdA.length === 3 ? cdA : "—"); ro.set(1, aa2 ? (aa2 === "*" ? "Stop (RF)" : N3[aa2]) : "—"); ro.set(2, aas.length + " aa"); ro.set(3, gtp);
      var txt = peptide().map(function(a){ return N3[a]; }).join("–");
      var m = "<b>Chaîne : </b>" + (txt || "—") + "<br>";
      if (done) m += "<b>" + done + "</b>";
      else if (stage === 0) m += isStop(ic + 1) ? "Étape 1 : le codon A est un codon stop : un facteur de terminaison (RF) entre au site A, aucun ARNt ne le reconnaît." : "Étape 1 : un ARNt-" + N3[aa2] + " (anticodon 3'-" + cdA.split("").map(function(x){ return COMP[x]; }).join("") + "-5') se fixe au codon " + cdA + " du site A (EF-Tu·GTP).";
      else if (stage === 1) m += isStop(ic + 1) ? "Étape 2 : hydrolyse de la liaison ARNt–peptide : la chaîne est libérée." : "Étape 2 : liaison peptidique catalysée par l'ARN ribosomique : la chaîne passe sur l'ARNt du site A.";
      else m += isStop(ic + 1) ? "Étape 3 : dissociation des sous-unités, fin de la traduction." : "Étape 3 : translocation (EF-G·GTP) : le ribosome avance d'un codon, l'ARNt déchargé sort par E.";
      info.set(curNote + "<br>" + m, done ? "warn" : "ok");
    }
    function advance(dt){
      if (done) return;
      var run = auto.value || stepping; if (!run) return;
      sp += dt * spd.value / 1.3;
      if (stage === 1 && sp > 0.5) bond = true;
      if (stage === 1 && sp > 0.5 && isStop(ic + 1)){ relT += dt * spd.value * 0.7; }
      if (sp >= 1){
        sp = 0; stepping = false;
        if (stage === 0){ stage = 1; if (!isStop(ic + 1)) gtp++; }
        else if (stage === 1){ stage = 2; }
        else {
          if (isStop(ic + 1)){ done = "Traduction terminée : protéine de " + peptide().length + " acides aminés."; relT = Math.max(relT, 0.01); stage = 2; return; }
          ic++; stage = 0; bond = false; gtp++;
          if (ic + 1 >= nCod || seq.substr(3 * (ic + 1), 3).length < 3){ done = "Fin de l'ARNm sans codon stop : la traduction ne se termine pas correctement (ribosome bloqué, chaîne non libérée)."; }
        }
        if (stage === 2 && isStop(ic + 1)){ stepping = auto.value; }
      }
      if (stage === 2){ var tgt = isStop(ic + 1) ? ic : ic + 1; ics = ic + (isStop(ic + 1) ? 0 : (1 - Math.pow(1 - Math.min(1, sp), 2))); } else ics = ic;
    }
    k.button("Étape suivante", function(){ auto.set(false); if (!done) stepping = true; }, true);
    k.button("Recommencer", function(){ load(inp.value); });
    load(WILD); k.draw(R);
    var lp = k.loop(function(dt){ advance(dt); if (done && relT > 0 && relT < 1.5) relT += dt; v.spin(dt); R(); }); lp.play();
  }
});

})();
/* BIO3D-END:s_c07_ribosome.js */
