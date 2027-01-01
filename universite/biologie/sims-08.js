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
/* Biologie BA1 · chapitre 8 : cycle cellulaire, division et embryologie */
(function(){
function rng(seed){ var a = seed >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function axIn(S, c, r, o){ o = o || {}; o.l = r.x + (o.pl == null ? 44 : o.pl); o.r = Math.max(4, c.W - r.x - r.w + (o.pr == null ? 10 : o.pr)); o.t = r.y + (o.pt == null ? 16 : o.pt); o.b = Math.max(4, c.H - r.y - r.h + (o.pb == null ? 32 : o.pb)); return S.draw.axes(c, o); }
function glyph(c, x, y, chromatids, col){
  var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = "round";
  if (chromatids === 2){ ctx.beginPath(); ctx.moveTo(x - 5, y - 11); ctx.lineTo(x + 5, y + 11); ctx.moveTo(x + 5, y - 11); ctx.lineTo(x - 5, y + 11); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(x, y - 11); ctx.lineTo(x, y + 11); ctx.stroke(); }
  ctx.restore();
}

/* 1. Mitose contre méiose */
SFA.sim({
  id:"ub-c08-mitose-meiose", ch:"c08", tag:"Piège classique",
  titre:"Mitose contre méiose : chromosomes, chromatides, ADN",
  resume:"À chaque étape : combien de chromosomes, de chromatides, de cellules, quelle quantité d'ADN ?",
  but:"Choisis le type de division et le nombre 2n, avance dans le processus (curseur ou bouton) et regarde les chromosomes se déplacer et lis les quatre nombres à chaque étape.",
  aRetenir:"On compte les chromosomes par les centromères. Mitose : 2n → 2n ; l'anaphase double momentanément le nombre de chromosomes (4n) car les chromatides sœurs deviennent des chromosomes. Méiose : l'anaphase I sépare les homologues (le nombre de chromosomes passe de 2n à n par cellule, chaque chromosome garde 2 chromatides), l'anaphase II sépare les chromatides. Quantité d'ADN (c = ADN d'un gamète) : G1 2c ; après S 4c ; après méiose I 2c par cellule ; gamète 1c.",
  piege:"« Une cellule en métaphase II a n chromosomes à 2 chromatides, donc 2c ». À l'anaphase II elle a 2n chromosomes (chromatides séparées), mais toujours 2c d'ADN. Ne confonds pas le nombre de chromosomes (centromères) avec le nombre de chromatides.",
  build:function(k,S){
    var c = k.canvas(380), pal = S.draw.palette, B = S.bio, an = 0;
    var mode = k.seg("Division", [["mi","Mitose"],["me","Méiose"]], "mi");
    var dn = k.select("Nombre de chromosomes 2n", [["4","4 (modèle)"],["6","6"],["8","8"],["46","46 (humain)"]], "4");
    var av = k.slider("Avancement", 0, 100, 1, 10, "%");
    var ro = k.readouts(["Étape","Chromosomes / cellule","Chromatides / cellule","ADN / cellule","Cellules"]);
    var note = k.note("", "ok");
    var MI = [["G1",2,2,"2c",1,1],["Fin de S / G2",2,4,"4c",1,2],["Prophase – métaphase",2,4,"4c",1,2],["Anaphase",4,4,"4c",1,1],["Télophase et cytocinèse (par cellule fille)",2,2,"2c",2,1]];
    var ME = [["G1",2,2,"2c",1,1],["Prophase I (bivalents, crossing-over)",2,4,"4c",1,2],["Métaphase I",2,4,"4c",1,2],["Anaphase I",2,4,"4c",1,2],["Fin de la méiose I (par cellule)",1,2,"2c",2,2],["Métaphase II (par cellule)",1,2,"2c",2,2],["Anaphase II (par cellule)",2,2,"2c",2,1],["Gamètes (par cellule)",1,1,"1c",4,1]];

    function seeded(i){ var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
    /* chromosome : dbl = deux chromatides ; pos en px */
    function chr(x, y, L, col, dbl, ang, swap){ B.chrom(c, x, y, L, col, {dbl:dbl, angle:ang || 0, w:Math.max(3, L * .17)}); if (swap){ var ctx = c.ctx; ctx.save(); ctx.translate(x, y); ctx.rotate(ang || 0); ctx.strokeStyle = swap; ctx.lineWidth = Math.max(3, L * .17); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-L * .08, -L * .45); ctx.lineTo(-L * .1, -L * .2); ctx.stroke(); ctx.restore(); } }
    function cellShape(cx, cy, rx, ry, nuc, hot){
      var ctx = c.ctx, g = ctx.createRadialGradient(cx - rx * .3, cy - ry * .3, 4, cx, cy, Math.max(rx, ry)); g.addColorStop(0, "#fffaf0"); g.addColorStop(1, "#f3e6cc");
      ctx.fillStyle = g; ctx.strokeStyle = "#c7a96b"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 7); ctx.fill(); ctx.stroke();
      if (nuc){ ctx.fillStyle = "rgba(210,225,248,.75)"; ctx.strokeStyle = "#7a9ad6"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(cx, cy, rx * .62, ry * .62, 0, 0, 7); ctx.fill(); ctx.stroke(); }
    }
    function spindle(cx, cy, rx, ry, ori){ var ctx = c.ctx; ctx.save(); ctx.strokeStyle = "rgba(90,110,140,.45)"; ctx.lineWidth = 1.2;
      var p = ori === "h" ? [[-rx * .82, 0], [rx * .82, 0]] : [[0, -ry * .82], [0, ry * .82]];
      for (var q = -3; q <= 3; q++){ [0, 1].forEach(function(s){ ctx.beginPath(); ctx.moveTo(cx + p[s][0], cy + p[s][1]); var mx = ori === "h" ? 0 : q * rx * .16, my = ori === "h" ? q * ry * .16 : 0; ctx.quadraticCurveTo(cx + mx * 1.6, cy + my * 1.6, cx + (ori === "h" ? 0 : q * 4), cy + (ori === "h" ? q * 4 : 0)); ctx.stroke(); }); }
      ctx.restore(); p.forEach(function(pp){ B.ball(c, cx + pp[0], cy + pp[1], 4, pal.amber); }); }
    /* un état de cellule : kind décrit la disposition */
    function drawCell(cx, cy, rx, ry, kind, np, L, ori, dbl, pairs){
      var ctx = c.ctx, j, ang, col = [pal.red, pal.acc];
      var nuc = kind === "interphase" || kind === "telo";
      cellShape(cx, cy, rx, ry, nuc);
      var n = np;
      if (kind === "interphase"){ for (j = 0; j < n * (pairs ? 2 : 1); j++){ chr(cx + (seeded(j * 3 + 1) - .5) * rx * .8, cy + (seeded(j * 3 + 2) - .5) * ry * .8, L * .55, col[j % 2], dbl, (seeded(j) - .5) * 2); } return; }
      if (kind === "prophaseI"){ for (j = 0; j < n; j++){ var px = cx + (seeded(j + 5) - .5) * rx * 1.0, py = cy + (seeded(j + 9) - .5) * ry * 1.0; chr(px - L * .13, py, L * .8, col[0], true, 0, col[1]); chr(px + L * .13, py, L * .8, col[1], true, 0, col[0]); } return; }
      if (kind !== "telo" && kind !== "haploid") spindle(cx, cy, rx, ry, ori);
      var along = function(t){ return ori === "h" ? [cx + t, 0] : [0, cy + t]; };
      if (kind === "metaI"){ for (j = 0; j < n; j++){ var off = (j - (n - 1) / 2) * L * .9, sx = ori === "h" ? cx : cx + off, sy = ori === "h" ? cy + off : cy; chr(ori === "h" ? sx - L * .15 : sx, ori === "h" ? sy : sy - L * .15, L * .8, col[0], true, ori === "h" ? 1.57 : 0, col[1]); chr(ori === "h" ? sx + L * .15 : sx, ori === "h" ? sy : sy + L * .15, L * .8, col[1], true, ori === "h" ? 1.57 : 0, col[0]); } return; }
      if (kind === "meta"){ for (j = 0; j < n; j++){ var off2 = (j - (n - 1) / 2) * L * .62; chr(ori === "h" ? cx : cx + off2, ori === "h" ? cy + off2 : cy, L * .8, col[j % 2], true, ori === "h" ? 1.57 : 0); } return; }
      if (kind === "anaI"){ for (j = 0; j < n; j++){ var off3 = (j - (n - 1) / 2) * L * .6, d = rx * .55; chr(ori === "h" ? cx - d : cx + off3, ori === "h" ? cy + off3 : cy - ry * .55, L * .8, col[0], true, ori === "h" ? 1.57 : 0); chr(ori === "h" ? cx + d : cx + off3, ori === "h" ? cy + off3 : cy + ry * .55, L * .8, col[1], true, ori === "h" ? 1.57 : 0); } return; }
      if (kind === "ana"){ for (j = 0; j < n; j++){ var off4 = (j - (n - 1) / 2) * L * .6, d2 = (ori === "h" ? rx : ry) * .5, cc = col[j % 2]; if (ori === "h"){ chr(cx - d2, cy + off4, L * .6, cc, false, 1.57); chr(cx + d2, cy + off4, L * .6, cc, false, 1.57); } else { chr(cx + off4, cy - d2, L * .6, cc, false, 1.57); chr(cx + off4, cy + d2, L * .6, cc, false, 1.57); } } return; }
      if (kind === "telo" || kind === "haploid"){ for (j = 0; j < n; j++){ chr(cx + (seeded(j * 3 + 11) - .5) * rx * .7, cy + (seeded(j * 3 + 12) - .5) * ry * .7, L * .55, col[(kind === "haploid" ? 0 : j) % 2] === col[0] ? col[j % 2] : col[0], dbl, (seeded(j + 20) - .5) * 2); } }
    }
    var VIS = {};
    function plan(isMi, i, np){   /* renvoie [{kind, ori, dbl, pairs, n}, ...] cellules */
      if (isMi){
        if (i === 0) return [{kind:"interphase", dbl:false, n:np, pairs:true}];
        if (i === 1) return [{kind:"interphase", dbl:true, n:np, pairs:true}];
        if (i === 2) return [{kind:"meta", ori:"h", n:2 * np}];
        if (i === 3) return [{kind:"ana", ori:"h", n:2 * np, wide:true}];
        return [{kind:"telo", dbl:false, n:2 * np}, {kind:"telo", dbl:false, n:2 * np}];
      }
      if (i === 0) return [{kind:"interphase", dbl:false, n:np, pairs:true}];
      if (i === 1) return [{kind:"prophaseI", n:np}];
      if (i === 2) return [{kind:"metaI", ori:"h", n:np}];
      if (i === 3) return [{kind:"anaI", ori:"h", n:np, wide:true}];
      if (i === 4) return [{kind:"telo", dbl:true, n:np}, {kind:"telo", dbl:true, n:np}];
      if (i === 5) return [{kind:"meta", ori:"v", n:np}, {kind:"meta", ori:"v", n:np}];
      if (i === 6) return [{kind:"ana", ori:"v", n:np}, {kind:"ana", ori:"v", n:np}];
      return [0, 1, 2, 3].map(function(){ return {kind:"haploid", dbl:false, n:np}; });
    }
    function frame(dt){
      var ctx = c.ctx, W = c.W, H = c.H; c.clear(); B.bg(c, "#fbfdff", "#eef3f9");
      var isMi = mode.value === "mi", L0 = isMi ? MI : ME, i = Math.min(L0.length - 1, Math.floor(av.value / 100 * L0.length)), st = L0[i], n2 = parseInt(dn.value, 10), nn = n2 / 2;
      var chrs = st[1] * nn, chrt = st[2] * nn, cells = st[4];
      var np = Math.min(nn, 5), pl = plan(isMi, i, np), p0n = np;
      S.draw.text(c, st[0], W / 2, 18, {size:14, color:pal.ink});
      var cnt = pl.length, rx, ry, pos = [];
      var topY = 40, areaH = H - topY - 40;
      if (cnt === 1){ rx = Math.min(W * (pl[0].wide ? .44 : .34), 190); ry = Math.min(areaH / 2, rx * .95); pos = [[W / 2, topY + areaH / 2]]; if (pl[0].wide) ry *= .85; }
      else if (cnt === 2){ rx = Math.min(W * .22, 130); ry = Math.min(areaH / 2 - 6, rx * 1.1); pos = [[W * .27, topY + areaH / 2], [W * .73, topY + areaH / 2]]; }
      else { rx = Math.min(W * .21, 110); ry = Math.min(areaH / 4 - 4, rx); pos = [[W * .3, topY + areaH * .25], [W * .7, topY + areaH * .25], [W * .3, topY + areaH * .75], [W * .7, topY + areaH * .75]]; }
      var L = Math.max(14, Math.min(66, Math.min(rx, ry) * (cnt > 2 ? .6 : .55) * (p0n > 4 ? .75 : 1)));
      pl.forEach(function(p, q){
        var ang = 0;
        drawCell(pos[q][0], pos[q][1], rx, ry, p.kind, p.n, L, p.ori || "h", p.dbl, p.pairs);
      });
      if (nn > np) S.draw.text(c, np + " paires dessinées sur " + nn + " (schéma simplifié)", W - 12, H - 14, {size:10, color:pal.grey, align:"right"});
      S.draw.legend(c, [[pal.red, "origine maternelle"], [pal.acc, "origine paternelle"]], 12, H - 40, {box:false});
      ro.set(0, i + 1 + "/" + L0.length); ro.set(1, chrs); ro.set(2, chrt); ro.set(3, st[3]); ro.set(4, cells);
      note.set(isMi ? "Mitose : deux cellules filles génétiquement identiques, 2n chromosomes chacune." : "Méiose : une cellule 2n donne 4 cellules haploïdes (n) génétiquement différentes (crossing-over : petits segments échangés en prophase I).", "ok");
    }
    k.button("▶ Animer la division", function(){ av.set(0); (function go(v){ if (!k._alive) return; if (v <= 100){ av.set(v); k.redraw(); setTimeout(function(){ go(v + 1.5); }, 55); } })(0); }, true);
    k.draw(function(){ frame(0); });
  }
});

/* 2. Cycle cellulaire et points de contrôle */
SFA.sim({
  id:"ub-c08-cycle-controle", ch:"c08", tag:"Cancer",
  titre:"Cycle cellulaire, p53 et accumulation de mutations",
  resume:"Des cellules tournent sur l'anneau du cycle ; au point de contrôle G1/S, p53 arrête les cellules lésées (réparation ou apoptose). Sans p53, les lésions passent et s'accumulent.",
  but:"Règle la durée des phases et la fréquence des lésions de l'ADN, active ou non p53, et regarde ce qui arrive aux cellules lésées (éclair) au point de contrôle G1/S. Glisse le temps sur le graphique. Défi : sans p53, trouve le plus petit δ pour qu'après 10 jours plus de la moitié des cellules portent une lésion non éliminée.",
  aRetenir:"Cycle = G1 + S + G2 + M. Les points de contrôle (G1/S, G2/M, métaphase-anaphase) arrêtent le cycle tant que l'ADN est lésé ou incomplet : p53 active p21, inhibiteur des CDK, puis réparation ou apoptose. Si p53 est inactivée (mutée dans environ la moitié des cancers), les cellules lésées prolifèrent : les mutations s'accumulent. Fraction de lignées touchées après k cycles : 1 − (1 − δ(1 − a))<sup>k</sup>.",
  piege:"Population : N = N₀·2<sup>t/T</sup> sans perte ; l'apoptose réduit le facteur de 2 à 2(1 − δ·a) par cycle. Les phases n'ont pas la même durée : G1 est la plus variable (la phase M ne dure que ≈ 1 h). Modèle très simplifié : δ constant, a = 90 % des lésions éliminées si p53 est fonctionnelle (hypothèse pédagogique) ; l'anneau montre quelques cellules, les nombres viennent du modèle.",
  build:function(k,S){
    var pal = S.draw.palette, c = k.canvas(600), rs = rng(17), cells = [], kids = [], tD = 0, playing = true, geo = null, drag = false, bPlay;
    c.cv.style.touchAction = "none";
    var g1 = k.slider("G1", 2, 16, 1, 10, "h");
    var s = k.slider("S", 4, 12, 1, 8, "h");
    var g2 = k.slider("G2", 1, 6, 1, 4, "h");
    var m = k.slider("M", 0.5, 2, 0.5, 1, "h");
    var dl = k.slider("Cellules lésées à chaque cycle (δ)", 0, 30, 1, 10, "%");
    var p53 = k.toggle("p53 fonctionnelle", true);
    bPlay = k.button("⏸ Pause", function(){ if (tD >= 10) tD = 0; playing = !playing; }, true);
    k.button("↺ Jour 0", function(){ tD = 0; });
    var ro = k.readouts(["Durée du cycle T", "Cycles en 10 j", "Population après 10 j", "Lésions non éliminées", "Éliminées par cycle"]);
    var note = k.note("", "");
    for (var i = 0; i < 16; i++) cells.push({th:i / 16 + rs() * 0.03, les:0, hold:0, die:-1, ro:(rs() - 0.5) * 16});
    function T(){ return g1.value + s.value + g2.value + m.value; }
    function mutf(days, d, a){ return 1 - Math.pow(1 - d * (1 - a), days * 24 / T()); }
    c.pointer(function(t, p){
      if (!geo) return;
      if (t === "down") drag = p.y > geo.ax.T - 6 && p.y < geo.ax.B + 20;
      if ((t === "down" || t === "drag") && drag){ tD = Math.max(0, Math.min(10, geo.ax.ix(p.x))); playing = false; k.redraw(); }
      if (t === "up") drag = false;
      if (t === "down" && !drag && p.y < geo.top) playing = !playing;
    });
    function cellG(x, y, r, st, al, dividing){
      var ctx = c.ctx; ctx.save(); ctx.globalAlpha = al;
      var body = st === 3 ? "#f3c9c3" : st === 2 ? "#f8dfb7" : "#dcebd8", nuc = st === 3 ? pal.red : st === 2 ? pal.amber : "#4e8a6a";
      if (dividing){ ctx.fillStyle = body; ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.lineWidth = 1; [-1, 1].forEach(function(sg){ ctx.beginPath(); ctx.arc(x + sg * r * 0.55, y, r * 0.75, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.fillStyle = nuc; ctx.beginPath(); ctx.arc(x + sg * r * 0.55, y, r * 0.3, 0, 6.2832); ctx.fill(); ctx.fillStyle = body; }); }
      else { ctx.fillStyle = body; ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.fillStyle = nuc; ctx.beginPath(); ctx.arc(x, y, r * 0.45, 0, 6.2832); ctx.fill(); }
      if (st === 1){ ctx.fillStyle = "#f4c542"; ctx.strokeStyle = "#8a6d1c"; ctx.beginPath(); ctx.moveTo(x + 2, y - r - 6); ctx.lineTo(x - 3, y - r + 1); ctx.lineTo(x + 1, y - r + 1); ctx.lineTo(x - 2, y - r + 7); ctx.lineTo(x + 4, y - r - 1); ctx.lineTo(x, y - r - 1); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.restore();
    }
    function step(dt){
      var Tv = T(), hps = 12, b1 = g1.value / Tv, d = dl.value / 100;
      cells.forEach(function(z){
        if (z.die >= 0){ z.die += dt; if (z.die > 0.9){ z.die = -1; z.th = rs() * 0.05; z.les = rs() < d ? 1 : 0; } return; }
        if (z.hold > 0){ z.hold -= dt; if (z.hold <= 0){ if (rs() < 0.9){ z.die = 0; } else { z.les = 2; z.th = b1 + 0.001; } } return; }
        var old = z.th; z.th += dt * hps / Tv;
        if (old < b1 && z.th >= b1 && z.les === 1){ if (p53.value){ z.th = b1 - 0.0005; z.hold = 0.9; } else z.les = 3; }
        if (z.th >= 1){ z.th -= 1; kids.push({th:0, st:z.les >= 2 ? z.les : 0, t:0}); if (z.les < 2) z.les = rs() < d ? 1 : 0; }
      });
      kids.forEach(function(q){ q.t += dt; }); kids = kids.filter(function(q){ return q.t < 0.9; });
    }
    function render(dt){
      var ctx = c.ctx, W = c.W, H = c.H, Tv = T(), d = dl.value / 100, a = p53.value ? 0.9 : 0, i;
      if (dt) step(dt);
      c.clear();
      var top = 316, R = Math.max(68, Math.min(98, W * 0.24)), cx = R + 30, cy = 26 + R + 10;
      S.draw.text(c, "Cycle cellulaire · " + S.fmt(Tv, 1) + " h", 6, 12, {size:11.5, align:"left", color:pal.ink});
      var ph = [["G1", g1.value, "#6d93d6"], ["S", s.value, "#e0a01b"], ["G2", g2.value, "#4ea37f"], ["M", m.value, "#c0321d"]], ang = -Math.PI / 2;
      ph.forEach(function(p){ var da = p[1] / Tv * 6.2832; ctx.strokeStyle = p[2]; ctx.lineWidth = 16; ctx.lineCap = "butt"; ctx.beginPath(); ctx.arc(cx, cy, R, ang, ang + da); ctx.stroke();
        var mid = ang + da / 2; S.draw.text(c, p[0], cx + Math.cos(mid) * (R - 24), cy + Math.sin(mid) * (R - 24), {size:11, color:p[2]}); ang += da; });
      /* point de contrôle G1/S */
      var aG = -Math.PI / 2 + g1.value / Tv * 6.2832, gx = cx + Math.cos(aG) * R, gy = cy + Math.sin(aG) * R;
      ctx.save(); ctx.translate(gx, gy); ctx.rotate(aG); ctx.fillStyle = p53.value ? "#1f4b9e" : "#b8c0cc"; ctx.fillRect(-14, -3, 28, 6); ctx.restore();
      var sx = cx + Math.cos(aG) * (R + 26), sy = cy + Math.sin(aG) * (R + 26);
      ctx.fillStyle = p53.value ? "#1f4b9e" : "#b8c0cc"; ctx.beginPath(); ctx.moveTo(sx, sy - 11); ctx.lineTo(sx + 10, sy - 6); ctx.lineTo(sx + 8, sy + 6); ctx.lineTo(sx, sy + 12); ctx.lineTo(sx - 8, sy + 6); ctx.lineTo(sx - 10, sy - 6); ctx.closePath(); ctx.fill();
      S.draw.text(c, "p53", sx, sy, {size:8.5, color:"#fff"});
      S.draw.text(c, p53.value ? "contrôle G1/S actif" : "p53 inactivée", sx, sy + 22, {size:9.5, color:p53.value ? pal.acc : pal.grey, halo:"#fff"});
      /* cellules */
      cells.forEach(function(z){ var an = -Math.PI / 2 + z.th * 6.2832, rr = R + z.ro * 0.4, x = cx + Math.cos(an) * rr, y = cy + Math.sin(an) * rr;
        if (z.die >= 0){ var f = z.die / 0.9; for (var q = 0; q < 5; q++){ var aa = q * 1.256 + z.ro; cellG(x + Math.cos(aa) * f * 12, y + Math.sin(aa) * f * 12, 3.2, 1, 1 - f, false); } return; }
        cellG(x, y, 7, z.les, 1, z.th > 1 - m.value / Tv * 0.6);
        if (z.hold > 0) S.draw.glow(c, x, y, 16, "#1f4b9e", 0.35); });
      /* population (dessin lié au modèle) */
      var px = cx + R + 40, pw = W - px - 8, ncyc = tD * 24 / Tv, N = Math.pow(2 * (1 - d * a), ncyc), mf = mutf(tD, d, a);
      if (pw > 90){
        S.draw.panel(c, px, 26, pw, 2 * R + 20, {shadow:false, title:"Jour " + S.fmt(tD, 1)});
        var cols = 10, cw = Math.min((pw - 16) / cols, 15), nred = Math.round(mf * 100);
        for (i = 0; i < 100; i++){ var xx = px + 8 + cw * (i % cols + 0.5), yy = 52 + cw * (Math.floor(i / cols) + 0.5); cellG(xx, yy, cw * 0.38, i < nred ? (p53.value ? 2 : 3) : 0, 1, false); }
        S.draw.text(c, "N ≈ " + (N < 1e5 ? S.fmt(N, 0) : S.bio && S.bio.sci ? S.bio.sci(N, 2) : S.fmt(N, 0)) + " cellules", px + pw / 2, 52 + cw * 10 + 14, {size:10.5, color:pal.ink});
        S.draw.text(c, nred + " % à lésion non éliminée", px + pw / 2, 52 + cw * 10 + 30, {size:10, color:p53.value ? "#a8740c" : pal.red});
        kids.forEach(function(q){ var an = -Math.PI / 2, x0 = cx + Math.cos(an) * R, y0 = cy + Math.sin(an) * R, e = q.t / 0.9; cellG(x0 + (px + pw / 2 - x0) * e, y0 + (40 + R - y0) * e - Math.sin(e * 3.14) * 18, 4, q.st, 1 - e * 0.6, false); });
      }
      /* légende */
      var ly = cy + R + 64; cellG(16, ly, 5, 1, 1, false); S.draw.text(c, "lésée", 25, ly, {size:10, align:"left"}); cellG(70, ly, 5, 2, 1, false); S.draw.text(c, "lésion passée", 79, ly, {size:10, align:"left"}); cellG(160, ly, 5, 3, 1, false); S.draw.text(c, "mutée (sans p53)", 169, ly, {size:10, align:"left"});
      /* graphique */
      var ax = axIn(S, c, {x:0, y:top, w:W, h:H - top}, {x0:0, x1:10, y0:0, y1:100, xl:"jours", yl:"% de cellules à lésion non éliminée", stepX:1, stepY:25, pt:20});
      geo = {ax:ax, top:top};
      S.draw.fn(c, ax, function(x){ return 100 * mutf(x, d, 0.9); }, pal.green, p53.value ? 3 : 1.6, p53.value ? null : [5, 4]);
      S.draw.fn(c, ax, function(x){ return 100 * mutf(x, d, 0); }, pal.red, p53.value ? 1.6 : 3, p53.value ? [5, 4] : null);
      S.draw.legend(c, [[pal.green, "p53 fonctionnelle"], [pal.red, "p53 inactivée"]], ax.R - 4, ax.T + 20, {align:"right"});
      S.draw.line(c, ax.L, ax.Y(50), ax.R, ax.Y(50), pal.grey, 1, [2, 4]);
      S.draw.line(c, ax.X(tD), ax.T, ax.X(tD), ax.B, pal.ink, 1.2, [4, 3]);
      S.draw.dot(c, ax.X(tD), ax.Y(100 * mf), 6, p53.value ? pal.green : pal.red);
      var m10 = mutf(10, d, a);
      ro.set(0, S.fmt(Tv, 1) + " h"); ro.set(1, S.fmt(240 / Tv, 1)); ro.set(2, S.sci(Math.pow(2 * (1 - d * a), 240 / Tv), 2)); ro.set(3, S.fmt(mf * 100, 1) + " % (j " + S.fmt(tD, 1) + ")"); ro.set(4, S.fmt(d * a * 100, 1) + " %");
      bPlay.textContent = playing ? "⏸ Pause" : "▶ Lancer";
      var ok = !p53.value && m10 > 0.5 && mutf(10, Math.max(0, d - 0.01), 0) <= 0.5;
      note.set(ok ? "✓ <b>Défi réussi</b> : avec δ = " + dl.value + " % par cycle et sans p53, " + S.fmt(m10 * 100, 0) + " % des cellules portent une lésion après 10 jours (" + S.fmt(240 / Tv, 1) + " cycles). Avec p53 fonctionnelle, ce serait " + S.fmt(mutf(10, d, 0.9) * 100, 0) + " %."
        : "◎ <b>Défi</b> : désactive p53 et trouve le plus petit δ (en %) pour qu'après 10 jours plus de la moitié des cellules portent une lésion non éliminée (courbe rouge au-dessus de 50 % au jour 10). Actuellement : " + S.fmt(m10 * 100, 1) + " %.", ok ? "ok" : "");
    }
    k.draw(function(){ render(0); });
    var lp = k.loop(function(dt){ if (playing){ tD += dt * 0.5; if (tD >= 10){ tD = 10; playing = false; } } render(dt); }); lp.play();
  }
});

/* 3. Brassage génétique */
SFA.sim({
  id:"ub-c08-brassage", ch:"c08", tag:"Combinatoire",
  titre:"Brassage génétique : combien de gamètes différents ?",
  resume:"En métaphase I, chaque paire d'homologues s'oriente au hasard : touche les bivalents pour les faire basculer, forme les gamètes et remplis la galerie des 2ⁿ combinaisons.",
  but:"Touche un bivalent pour choisir quel homologue (maternel en rouge, paternel en bleu) part vers le pôle du gamète, puis « Former ce gamète ». « Méiose au hasard » tire toutes les orientations. Défi : obtiens tous les gamètes différents possibles (galerie complète).",
  aRetenir:"Brassage interchromosomique : n paires → 2<sup>n</sup> gamètes ; humain (n = 23) : 2²³ = 8 388 608. Chaque paire avec un crossing-over entre deux locus hétérozygotes fournit 4 types de chromatides au lieu de 2 : gamètes = 2<sup>n+c</sup>. Fécondation : (2<sup>n+c</sup>)² zygotes possibles, soit (2²³)² ≈ 7·10¹³ sans crossing-over.",
  piege:"« 2ⁿ » suppose que chaque paire est hétérozygote pour au moins un gène : le nombre réel de gamètes différents dépend de l'hétérozygotie. Le crossing-over n'a d'effet de brassage que s'il se produit entre deux locus hétérozygotes. Deux frères ont une probabilité (1/2)ⁿ de recevoir le même gamète d'un parent. Le dessin montre au plus 6 paires.",
  build:function(k,S){
    var pal = S.draw.palette, c = k.canvas(620), RED = "#c0392b", BLU = "#2563c9", rs = rng(3), st = [], found = {}, anim = -1, first = true, auto = false, key = "", geo = null, last = null;
    c.cv.style.touchAction = "manipulation";
    var n = k.slider("Paires de chromosomes n", 1, 23, 1, 3, "");
    var cc = k.slider("Paires avec un crossing-over informatif c", 0, 23, 1, 0, "");
    k.button("Méiose au hasard", function(){ if (anim < 0){ randomize(); anim = 0; } }, true);
    k.button("Former ce gamète", function(){ if (anim < 0) anim = 0; });
    var bA = k.button("▶ En continu", function(){ auto = !auto; if (auto && anim < 0){ randomize(); anim = 0; } });
    k.button("Vider la galerie", function(){ found = {}; last = null; });
    var ro = k.readouts(["Gamètes différents 2<sup>n+c</sup>", "Zygotes possibles", "P(gamète « tout maternel »)", "Galerie"]);
    var note = k.note("", "");
    function dims(){ var nd = Math.min(n.value, 6), cd = Math.min(cc.value, n.value, nd); return {nd:nd, cd:cd}; }
    function reset(){ var D = dims(); st = []; for (var i = 0; i < D.nd; i++) st.push({o:0, r:0}); found = {}; last = null; }
    function randomize(){ st.forEach(function(z, i){ z.o = rs() < 0.5 ? 0 : 1; z.r = i < dims().cd && rs() < 0.5 ? 1 : 0; }); }
    function code(){ var D = dims(); return st.map(function(z, i){ return z.o + (i < D.cd ? "" + z.r : ""); }).join(""); }
    c.pointer(function(t, p){
      if (t !== "down" || !geo || anim >= 0) return;
      for (var i = 0; i < geo.ys.length; i++){ if (Math.abs(p.y - geo.ys[i]) < geo.sp / 2 && Math.abs(p.x - geo.cx) < geo.rx * 0.7){ var z = st[i]; if (i < dims().cd){ var v = z.o * 2 + z.r + 1; z.o = (v >> 1) & 1; z.r = v & 1; } else z.o = 1 - z.o; k.redraw(); return; } }
    });
    function chromX(x, y, L, colA, colB, tipA, tipB){
      var ctx = c.ctx, w = Math.max(3, L * 0.2); ctx.save(); ctx.lineCap = "round";
      [[-1, colA, tipA], [1, colB, tipB]].forEach(function(q){ var sg = q[0]; ctx.strokeStyle = q[1]; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x + sg * L * 0.17, y - L / 2); ctx.quadraticCurveTo(x, y, x + sg * L * 0.17, y + L / 2); ctx.stroke();
        if (q[2]){ ctx.strokeStyle = q[2]; ctx.beginPath(); ctx.moveTo(x + sg * L * 0.17, y - L / 2); ctx.quadraticCurveTo(x + sg * L * 0.1, y - L * 0.3, x + sg * L * 0.06, y - L * 0.22); ctx.stroke(); } });
      ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.beginPath(); ctx.arc(x, y, w * 0.6, 0, 6.2832); ctx.fill(); ctx.restore();
    }
    function mini(x, y, cd, nd, codeS, r){ /* gamète miniature */
      var ctx = c.ctx; ctx.save(); ctx.fillStyle = "#fffaf0"; ctx.strokeStyle = "#c7a96b"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.stroke();
      var j = 0, bw = Math.min(4, r * 1.4 / nd), sx = x - (nd - 1) * bw * 0.75;
      for (var i = 0; i < nd; i++){ var o = +codeS[j++], rr = i < cd ? +codeS[j++] : 0, col = o ? BLU : RED, xx = sx + i * bw * 1.5;
        ctx.strokeStyle = col; ctx.lineWidth = bw; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xx, y - r * 0.5); ctx.lineTo(xx, y + r * 0.5); ctx.stroke();
        if (rr){ ctx.strokeStyle = o ? RED : BLU; ctx.beginPath(); ctx.moveTo(xx, y - r * 0.5); ctx.lineTo(xx, y - r * 0.15); ctx.stroke(); } }
      ctx.restore();
    }
    function render(dt){
      var ctx = c.ctx, W = c.W, H = c.H, D = dims(), i;
      var kk = n.value + "|" + cc.value; if (kk !== key){ key = kk; reset(); if (first){ first = false; randomize(); anim = 0; } }
      if (anim >= 0){ anim += (dt || 0) / 1.6; if (anim >= 1){ var cd0 = code(); found[cd0] = 1; last = cd0; anim = -1; if (auto){ randomize(); anim = 0; } } }
      c.clear();
      /* ---- cellule en métaphase I / anaphase I ---- */
      var cx = W / 2, cy = 122, rx = Math.min(W * 0.46, 210), ry = 100, e = anim < 0 ? 0 : Math.min(1, anim / 0.6);
      var gr = ctx.createRadialGradient(cx - rx * .3, cy - ry * .3, 4, cx, cy, rx); gr.addColorStop(0, "#fffaf0"); gr.addColorStop(1, "#f3e6cc");
      ctx.fillStyle = gr; ctx.strokeStyle = "#c7a96b"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
      S.draw.text(c, anim < 0 ? "Métaphase I : touche un bivalent pour le faire basculer" : "Anaphase I : les homologues migrent vers les pôles", W / 2, 10, {size:W < 420 ? 10 : 11.5, color:pal.ink});
      var pL = cx - rx * 0.86, pR = cx + rx * 0.86;
      S.draw.dot(c, pL, cy, 5, pal.amber); S.draw.dot(c, pR, cy, 5, pal.amber);
      S.draw.text(c, "pôle du gamète", pL + 4, cy + ry * 0.62, {size:9.5, color:"#8a6d1c", align:"left"});
      S.draw.line(c, cx, cy - ry * 0.85, cx, cy + ry * 0.85, "rgba(120,120,120,.35)", 1, [3, 4]);
      var sp = Math.min(48, ry * 1.6 / D.nd), L = Math.min(40, sp * 0.92), ys = [];
      for (i = 0; i < D.nd; i++){
        var y = cy - (D.nd - 1) * sp / 2 + i * sp, z = st[i], co = i < D.cd, dx = L * 0.42 + e * (rx * 0.55);
        ys.push(y);
        var leftCol = z.o ? BLU : RED, rightCol = z.o ? RED : BLU;
        ctx.save(); ctx.strokeStyle = "rgba(90,110,140,.35)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pL, cy); ctx.lineTo(cx - dx, y); ctx.moveTo(pR, cy); ctx.lineTo(cx + dx, y); ctx.stroke(); ctx.restore();
        /* chromatide recombinante : pointe échangée ; z.r = 1 : la recombinante part dans le gamète */
        chromX(cx - dx, y, L, leftCol, leftCol, co && z.r ? rightCol : null, co && !z.r ? rightCol : null);
        chromX(cx + dx, y, L, rightCol, rightCol, co ? leftCol : null, null);
        if (co && e === 0) S.draw.text(c, "CO", cx, y - L * 0.55, {size:8.5, color:pal.violet});
      }
      geo = {ys:ys, sp:sp, cx:cx, rx:rx};
      if (n.value > D.nd) S.draw.text(c, D.nd + " paires dessinées sur " + n.value, cx + rx - 6, cy + ry - 8, {size:9.5, align:"right", color:pal.grey});
      /* gamète formé */
      if (anim > 0.6){ var u = (anim - 0.6) / 0.4; ctx.save(); ctx.globalAlpha = 0.6 * (1 - u); ctx.strokeStyle = pal.green; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx - L * 0.42 - rx * 0.55, cy, L, ry * 0.8, 0, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      /* ---- galerie ---- */
      var tot = Math.pow(2, D.nd + D.cd), gy = 238, nf = Object.keys(found).length;
      S.draw.text(c, "Galerie des gamètes obtenus (" + nf + (tot <= 64 ? " / " + tot : "") + ")", 6, gy, {size:11, align:"left", color:pal.ink});
      var slotR = tot > 16 ? 10 : 13, cols = Math.max(1, Math.floor((W - 12) / (2 * slotR + 6))), gTop = gy + 22, rows = 0;
      if (tot <= 64){
        for (i = 0; i < tot; i++){ var bits = "", v = i; for (var q = 0; q < D.nd + D.cd; q++){ bits = (v & 1) + bits; v >>= 1; }
          var sx = 6 + slotR + (i % cols) * (2 * slotR + 6), sy = gTop + slotR + Math.floor(i / cols) * (2 * slotR + 6); rows = Math.floor(i / cols) + 1;
          if (found[bits]){ mini(sx, sy, D.cd, D.nd, bits, slotR); if (bits === last){ ctx.strokeStyle = pal.green; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sx, sy, slotR + 3, 0, 6.2832); ctx.stroke(); } }
          else { ctx.strokeStyle = "#cfd6e0"; ctx.setLineDash([3, 3]); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(sx, sy, slotR, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); }
        }
      } else { rows = 1; S.draw.text(c, "Trop de combinaisons pour une galerie (" + (tot < 1e6 ? tot.toLocaleString("fr-BE") : S.fmt(tot, 0)) + ") : " + nf + " gamètes différents obtenus.", 6, gTop + 12, {size:10.5, align:"left", color:pal.grey}); }
      /* ---- courbe ---- */
      var top = gTop + rows * (2 * slotR + 6) + 12, nn = n.value, ct = Math.min(cc.value, nn);
      var ax = axIn(S, c, {x:0, y:top, w:W, h:H - top}, {x0:0, x1:23, y0:0, y1:15, xl:"n (paires)", yl:"log₁₀(gamètes)", stepX:5, stepY:3, pt:16});
      S.draw.fn(c, ax, function(x){ return x * Math.log10(2); }, pal.acc, 2.4);
      S.draw.fn(c, ax, function(x){ return 2 * x * Math.log10(2); }, pal.violet, 2, [5, 4]);
      S.draw.text(c, "c = 0 : 2ⁿ", ax.X(18), ax.Y(18 * 0.301) + 14, {size:10.5, color:pal.acc, halo:"#fff"});
      S.draw.text(c, "c = n : 4ⁿ", ax.X(9), ax.Y(18 * 0.301) - 10, {size:10.5, color:pal.violet, halo:"#fff"});
      S.draw.dot(c, ax.X(nn), ax.Y((nn + ct) * Math.log10(2)), 6.5, pal.ink);
      var g = Math.pow(2, nn + ct);
      ro.set(0, g < 1e6 ? Math.round(g).toLocaleString("fr-BE") : S.sci(g, 2)); ro.set(1, S.sci(g * g, 2)); ro.set(2, "1/" + (Math.pow(2, nn) < 1e6 ? Math.pow(2, nn).toLocaleString("fr-BE") : S.sci(Math.pow(2, nn), 2)) + (ct ? " (1/" + (g < 1e6 ? Math.round(g).toLocaleString("fr-BE") : S.sci(g, 2)) + " avec CO)" : "")); ro.set(3, nf + (tot <= 64 ? " / " + tot : ""));
      bA.textContent = auto ? "⏸ Arrêter" : "▶ En continu";
      var ok = tot <= 64 && nf === tot && n.value === D.nd;
      note.set(ok ? "✓ <b>Galerie complète</b> : les " + tot + " gamètes possibles = 2<sup>" + (D.nd + D.cd) + "</sup>. Chaque paire double le nombre de combinaisons ; avec 23 paires, on dépasse 8 millions." + (cc.value > n.value ? " (c ramené à n)" : "")
        : n.value > 6 ? "◎ <b>Défi</b> : avec n = " + n.value + ", la galerie n'est plus dessinable. Ramène n à 3 ou 4 (et c à 0 ou 1) pour remplir la galerie complète." : "◎ <b>Défi</b> : obtiens les " + tot + " gamètes différents. Fais basculer les bivalents puis « Former ce gamète » : c'est plus rapide que le hasard ! " + (D.cd ? "Bivalent avec crossing-over : 4 états (chromatide parentale ou recombinante)." : ""), ok ? "ok" : "");
    }
    k.draw(function(){ render(0); });
    var lp = k.loop(function(dt){ render(dt); }); lp.play();
  }
});

/* 4. Non-disjonction et caryotype */
/* ---- vague 7 (29/12/2026) : deux simulations refaites ; leurs aides restent dans cette fonction ---- */
(function(){
/* aides de dessin (refonte vague 7, 29/12/2026) : bandeau, textes, cartes, graphes, nuit comprise (mode studio) ; propres à ce bloc, aucune variable globale */
var D = (function(){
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
  /* hasard reproductible */
  X.rng = function(s){ return function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }; };
  /* cordon en volume le long d'une ligne : bord sombre, corps, reflet */
  X.tube = function(ctx, P, w, col, o){ o = o || {}; if (P.length < 2) return; X.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = o.cap || "round"; if (o.al != null) ctx.globalAlpha *= o.al; function tr(c, l, dx, dy){ ctx.strokeStyle = c; ctx.lineWidth = l; ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0] + dx, q[1] + dy); else ctx.moveTo(q[0] + dx, q[1] + dy); }); ctx.stroke(); }
      tr(X.shade(col, -0.36), w, 0, 0); tr(col, w * 0.76, -w * 0.03, -w * 0.05); if (w > 3.4) tr(X.shade(col, 0.42), w * 0.26, -w * 0.1, -w * 0.17); ctx.restore(); }); };
  /* rotations : [x, y, z] tourné de a autour de x, de b autour de y */
  X.rx = function(v, a){ var c = Math.cos(a), s = Math.sin(a); return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c]; }; X.ry = function(v, a){ var c = Math.cos(a), s = Math.sin(a); return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]; }; X.rz = function(v, a){ var c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]; };
  X.e = function(t, a, b){ return X.ease(X.u(t, a, b)); };
  /* suite d'images clés : K = [[t, valeur], …], adoucie entre deux clés */
  X.keys = function(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return X.lerp(K[i - 1][1], K[i][1], X.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
  /* même chose, sans adoucir : la durée de chaque étape reste maîtrisée */
  X.keys2 = function(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return X.lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; };
  /* titre courant d'une démo : L = [[début, …], …] */
  X.at = function(t, L){ var r = L[0]; L.forEach(function(z){ if (t >= z[0]) r = z; }); return r; };
  /* la première version d'un titre qui tient en grand (corps 20) */
  X.tit = function(ctx, W, L){ L = [].concat(L); for (var i = 0; i < L.length; i++) if (X.tw(ctx, L[i], 20, 800) <= W - 50) return L[i]; return L[L.length - 1]; };
  X.clip = function(ctx, x, y, w, h, r, fn){ ctx.save(); X.rr(ctx, x, y, w, h, r); ctx.clip(); fn(); ctx.restore(); };
  /* pose des étiquettes : première place libre ; O = obstacles [[x0, y0, x1, y1], …], cadre B ; C = [[x, y, alignement], …] de la meilleure à la moins bonne */
  X.poser = function(ctx, B){ var O = [], q = {O:O}; q.line = function(P, r){ r = r || 3; for (var i = 1; i < P.length; i++){ var a = P[i - 1], b = P[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5)); for (var j = 0; j <= n; j++){ var x = X.lerp(a[0], b[0], j / n), y = X.lerp(a[1], b[1], j / n); O.push([x - r, y - r, x + r, y + r]); } } }; q.dot = function(x, y, r){ O.push([x - r, y - r, x + r, y + r]); };
    q.put = function(t, C, o){ var s = o.s || 13.5, L = X.tw(ctx, t, s, o.w || 800), bc = 1e9, b0 = null; C.forEach(function(c, i){ var x0 = c[2] === "right" ? c[0] - L : c[2] === "center" ? c[0] - L / 2 : c[0], b = [x0 - 3, c[1] - s * 0.55, x0 + L + 3, c[1] + s * 0.5], k = i * 0.2; if (b[0] < B[0] + 2 || b[2] > B[2] - 2 || b[1] < B[1] || b[3] > B[3]) k += 1000; O.forEach(function(z){ if (Math.min(b[2], z[2]) > Math.max(b[0], z[0]) && Math.min(b[3], z[3]) > Math.max(b[1], z[1])) k += z[4] ? 300 : 4; }); var brut = k; if (o.mem && o.mem[o.key] === i) k -= 3.7; if (k < bc){ bc = k; b0 = [c, b, i, brut]; } }); if (o.mem) o.mem[o.key] = b0[2]; if (o.seul && b0[3] >= 4) return null; b0[1].push(1); O.push(b0[1]); X.T(ctx, t, b0[0][0], b0[0][1], {s:s, w:o.w || 800, c:o.c, a:b0[0][2] || "left", halo:o.halo === undefined ? true : o.halo}); return b0[1]; }; return q; };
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
/* cellules qui se divisent, chromosomes en volume, fuseau, spermatozoïde. Couleurs : MA et PA = les deux homologues, TR = chromosome apporté par l'autre gamète */
var G = (function(){
  var g = {}, TAU = 6.28319;
  g.MA = "#c4502f"; g.PA = "#2a66b8"; g.TR = "#2f8f63"; g.GR = "#8b97a8";
  g.ST = { cel: {f: ["#fbfdff", "#dde8f5", "#a9bfda"], e: "#7793b8", df: ["#456794", "#2a4467", "#152740"], de: "#8db0df"},
    ovo: {f: ["#fffaf0", "#f6e8c9", "#dcbd80"], e: "#b98f48", df: ["#7d6640", "#574629", "#33290f"], de: "#deb670"},
    glo: {f: ["#fbfaf6", "#e6e2d6", "#bdb59e"], e: "#968b70", df: ["#6b6450", "#4a4536", "#2a2719"], de: "#c9bf9f"},
    off: {f: ["#fafbfc", "#e9edf2", "#ccd4de"], e: "#a5b0bf", df: ["#2c3b52", "#22304a", "#18243a"], de: "#53657f"} };
  /* contour de deux cercles A et B = [x, y, r] reliés par un sillon de rayon rho ; renvoie 0 (un cercle), 1 (reliés), 2 (séparés) */
  g.duo = function(ctx, A, B, rho){ var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ph = Math.atan2(dy, dx), big = A[2] >= B[2] ? A : B; ctx.beginPath();
    if (L <= Math.abs(A[2] - B[2]) + 0.05){ ctx.arc(big[0], big[1], big[2], 0, TAU); return 0; }
    var a = A[2] + rho, b = B[2] + rho, xh = (a * a - b * b + L * L) / (2 * L), h2 = a * a - xh * xh, h = h2 > 0 ? Math.sqrt(h2) : 0;
    if (h <= rho + 0.05 && xh > L){ ctx.arc(big[0], big[1], big[2], 0, TAU); return 0; }
    if (h <= rho + 0.05){ ctx.arc(A[0], A[1], A[2], 0, TAU); ctx.closePath(); ctx.moveTo(B[0] + B[2], B[1]); ctx.arc(B[0], B[1], B[2], 0, TAU); ctx.closePath(); return 2; }
    function P(x, y){ var c = Math.cos(ph), s = Math.sin(ph); return [A[0] + x * c - y * s, A[1] + x * s + y * c]; } var F1 = P(xh, -h), F2 = P(xh, h), t1 = Math.atan2(h, xh), t2 = Math.atan2(h, xh - L);
    ctx.arc(A[0], A[1], A[2], ph + t1, ph + TAU - t1); ctx.arc(F1[0], F1[1], rho, ph + Math.atan2(h, -xh), ph + Math.atan2(h, L - xh), true); ctx.arc(B[0], B[1], B[2], ph - t2, ph + t2); ctx.arc(F2[0], F2[1], rho, ph + Math.atan2(-h, L - xh), ph + Math.atan2(-h, -xh), true); ctx.closePath(); return 1; };
  var GN = []; (function(){ var r = D.rng(41), i; for (i = 0; i < 26; i++) GN.push([Math.sqrt(r()) * 0.9, r() * TAU, r(), r()]); })();
  /* cellule en volume, seule (A) ou en train de se diviser (A, B, rho) ; o = {al, T (temps, pour les granules), gr (nombre de granules), lw, plat} */
  g.cell = function(ctx, st, A, B, rho, o){ o = o || {}; var dk = D.dk(ctx), s = g.ST[st], f = dk ? s.df : s.f, R = B ? [A, B] : [A], L = B ? Math.hypot(B[0] - A[0], B[1] - A[1]) : 0; if (B && L <= Math.abs(A[2] - B[2]) + 0.05){ R = [A[2] >= B[2] ? A : B]; B = null; A = R[0]; }
    function tr(){ if (B) g.duo(ctx, A, B, rho); else { ctx.beginPath(); ctx.arc(A[0], A[1], A[2], 0, TAU); } }
    D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.save(); if (!dk && !o.plat){ ctx.shadowColor = "rgba(40,60,95,.26)"; ctx.shadowBlur = 5 + A[2] * 0.14; ctx.shadowOffsetY = 2 + A[2] * 0.05; } tr(); ctx.fillStyle = f[1]; ctx.fill(); ctx.restore();
      ctx.save(); tr(); ctx.clip(); R.forEach(function(q, i){ ctx.save(); if (B){ var O = R[1 - i], a = q[2] + rho, b = O[2] + rho, x = D.clamp((a * a - b * b + L * L) / (2 * L), -a, a), ph = Math.atan2(O[1] - q[1], O[0] - q[0]); ctx.translate(q[0], q[1]); ctx.rotate(ph); ctx.beginPath(); ctx.rect(-4 * a, -4 * a, 4 * a + x + 0.4, 8 * a); ctx.clip(); ctx.rotate(-ph); ctx.translate(-q[0], -q[1]); }
          var r = q[2]; ctx.fillStyle = D.rad(ctx, q[0] - r * 0.3, q[1] - r * 0.36, r * 0.04, r * 0.95, [[0, D.rgba(f[0], 1)], [1, D.rgba(f[0], 0)]]); ctx.fillRect(q[0] - 1.6 * r, q[1] - 1.6 * r, 3.2 * r, 3.2 * r); ctx.fillStyle = D.rad(ctx, q[0], q[1], r * 0.62, r * 1.01, [[0, D.rgba(f[2], 0)], [0.6, D.rgba(f[2], 0.28)], [1, D.rgba(f[2], 0.95)]]); ctx.fillRect(q[0] - 1.6 * r, q[1] - 1.6 * r, 3.2 * r, 3.2 * r);
          var n = o.gr == null ? Math.round(D.clamp(r / 5, 0, 22)) : o.gr, T = o.T || 0; ctx.fillStyle = dk ? D.rgba(s.de, 0.3) : D.rgba(f[2], 0.55); for (var j = 0; j < n; j++){ var z = GN[j], an = z[1] + 0.25 * Math.sin(T * (0.3 + 0.4 * z[2]) + j), ra = (z[0] + 0.03 * Math.sin(T * 0.9 + j * 2)) * r; ctx.beginPath(); ctx.arc(q[0] + ra * Math.cos(an), q[1] + ra * Math.sin(an), Math.max(0.7, r * (0.012 + 0.014 * z[3])), 0, TAU); ctx.fill(); }
          ctx.restore(); }); ctx.restore();
      tr(); ctx.strokeStyle = dk ? s.de : s.e; ctx.lineWidth = o.lw || Math.max(1.4, Math.min(2.6, A[2] * 0.03)); ctx.stroke(); ctx.restore(); }); };
  /* noyau : enveloppe et volume */
  g.noyau = function(ctx, x, y, r, al, col){ if (!(al > 0.01)) return; var dk = D.dk(ctx); col = col || "#a893d4"; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = D.rad(ctx, x - r * 0.3, y - r * 0.3, r * 0.05, r * 1.02, dk ? [[0, "#6f60a0"], [0.7, "#51447f"], [1, "#392f5e"]] : [[0, "#f4f0fb"], [0.7, "#dfd6f0"], [1, "#c2b4e0"]]); D.disc(ctx, x, y, r, ctx.fillStyle); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.strokeStyle = dk ? "#b5a3e6" : "#8d74c0"; ctx.lineWidth = Math.max(1, Math.min(2.2, r * 0.05)); ctx.stroke(); ctx.restore(); }); };
  /* ligne moyenne d'une chromatide, du bout p au bout q (2n + 1 points, centromère au milieu de la liste).
     o = {x, y (centromère), a (angle, 0 = bras q vers le bas), lp, lq, v (décalage latéral), b (courbure latérale des bras, rad), b0 (angle au centromère)} */
  var NB = 14; g.mid = function(o){ var a = o.a || 0, ux = -Math.sin(a), uy = Math.cos(a), vx = Math.cos(a), vy = Math.sin(a), b0 = o.b0 || 0, b1 = o.b || 0, v0 = o.v || 0, P = [], sd, i, L, u, v, q; function pt(u, v){ return [o.x + ux * u + vx * (v + v0), o.y + uy * u + vy * (v + v0)]; }
    for (sd = -1; sd <= 1; sd += 2){ L = sd < 0 ? o.lp : o.lq; u = 0; v = 0; q = []; for (i = 1; i <= NB; i++){ var th = b0 + b1 * (i - 0.5) / NB; u += L / NB * Math.cos(th); v += L / NB * Math.sin(th); q.push(pt(sd * u, v)); } if (sd < 0) P = q.reverse().concat([pt(0, 0)]); else P = P.concat(q); } return P; };
  /* chromatine décondensée : pelote de 2n + 1 points autour de (x, y) */
  g.pel = function(x, y, r, sd){ var P = [], n = 2 * NB, i, s, z = D.rng(sd * 977 + 13), a = z() * TAU, b = z() * TAU, c = z() * TAU, d = z() * TAU; for (i = 0; i <= n; i++){ s = i / n; P.push([x + r * (0.62 * Math.sin(TAU * 1.1 * s + a) + 0.42 * Math.sin(TAU * 2.7 * s + b)), y + r * (0.62 * Math.cos(TAU * 0.9 * s + c) + 0.42 * Math.sin(TAU * 3.1 * s + d))]); } return P; };
  g.mix = function(A, B, u){ return u <= 0 ? A : u >= 1 ? B : A.map(function(p, i){ return [D.lerp(p[0], B[i][0], u), D.lerp(p[1], B[i][1], u)]; }); };
  /* tige en volume le long de P ; cols = couleur ou [[fraction de départ, couleur], …] ; o = {ce (fraction du centromère), al, tex (bandes)} */
  g.tig = function(ctx, P, w, cols, o){ o = o || {}; if (!(w > 0.2)) return; var S = [0], i, n = P.length; for (i = 1; i < n; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var T = S[n - 1]; if (T < 0.3) return; if (typeof cols === "string") cols = [[0, cols]]; var dk = D.dk(ctx);
    function at(d){ for (var j = 1; j < n - 1; j++) if (S[j] >= d) break; var f = (d - S[j - 1]) / ((S[j] - S[j - 1]) || 1); return [D.lerp(P[j - 1][0], P[j][0], f), D.lerp(P[j - 1][1], P[j][1], f)]; }
    function sous(a, b){ var q = [at(a)]; for (var j = 1; j < n - 1; j++) if (S[j] > a + 0.01 && S[j] < b - 0.01) q.push(P[j]); q.push(at(b)); return q; }
    function st(q, c, l, dx, cap){ ctx.strokeStyle = c; ctx.lineWidth = l; ctx.lineCap = cap; ctx.beginPath(); q.forEach(function(p, j){ if (j) ctx.lineTo(p[0] + dx, p[1] + dx); else ctx.moveTo(p[0] + dx, p[1] + dx); }); ctx.stroke(); }
    function bras(f0, f1){ var L = []; cols.forEach(function(c, j){ var a = Math.max(f0, c[0]), b = Math.min(f1, j + 1 < cols.length ? cols[j + 1][0] : 1); if (b - a > 1e-4) L.push([sous(a * T, b * T), dk ? D.shade(c[1], 0.24) : c[1]]); }); if (!L.length) return; var one = L.length === 1, m = L.length - 1, A = L[0][0][0], Z = L[m][0], B = Z[Z.length - 1];
      [[-0.4, 1, 0], [0, 0.78, -0.035], [0.42, 0.27, -0.14]].forEach(function(z, pass){ if (pass === 2 && w < 3.2) return; L.forEach(function(q){ st(q[0], D.shade(q[1], z[0]), w * z[1], w * z[2], one ? "round" : "butt"); }); if (!one){ D.disc(ctx, A[0] + w * z[2], A[1] + w * z[2], w * z[1] / 2, D.shade(L[0][1], z[0])); D.disc(ctx, B[0] + w * z[2], B[1] + w * z[2], w * z[1] / 2, D.shade(L[m][1], z[0])); } if (pass === 1 && w >= 6 && o.tex !== 0){ ctx.save(); ctx.setLineDash([w * 0.2, w * 0.34]); L.forEach(function(q){ st(q[0], "rgba(10,18,35,.13)", w * 0.76, 0, "butt"); }); ctx.restore(); } }); }
    D.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; if (o.al != null) ctx.globalAlpha *= o.al; if (o.ce == null) bras(0, 1); else { var d = Math.min(0.12, w * 0.52 / T), c0 = null; cols.forEach(function(c){ if (c[0] <= o.ce + 1e-6) c0 = c[1]; }); if (dk) c0 = D.shade(c0, 0.24); var q = sous(Math.max(0, (o.ce - d * 1.2)) * T, Math.min(1, o.ce + d * 1.2) * T); st(q, D.shade(c0, -0.45), w * 0.62, 0, "butt"); st(q, D.shade(c0, -0.12), w * 0.36, 0, "butt"); if (o.ce - d > 0.01) bras(0, o.ce - d); if (o.ce + d < 0.99) bras(o.ce + d, 1); } ctx.restore(); }); };
  /* chromosome complet : une ou deux chromatides. o = mid + {w, c1, c2 (couleurs des chromatides −v et +v ; c2 absent : une seule), sep (écart entre centres des chromatides, 1 = accolées), br (ouverture des bras)} */
  g.chr = function(ctx, o){ var ce = o.lp / (o.lp + o.lq), q, k, w = o.w; function un(c, sg){ q = {}; for (k in o) q[k] = o[k]; if (sg){ q.v = (o.v || 0) + sg * w * 0.56 * (o.sep || 1); q.b = (o.b || 0) + sg * (o.br == null ? 0.22 : o.br); } g.tig(ctx, g.mid(q), w, c, {ce: ce, al: o.al, tex: o.tex}); } if (o.c2 == null) un(o.c1, 0); else { un(o.c1, -1); un(o.c2, 1); } };
  /* kinétochore */
  g.kin = function(ctx, x, y, r, al){ D.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; D.disc(ctx, x, y, r, "#6b4a10"); D.disc(ctx, x, y, r * 0.68, "#f0b84a"); ctx.restore(); }); };
  /* fuseau : pôles p et q, demi-hauteur h ; K = fibres [[pôle (0, 1), x, y], …] ; o = {al, cen (centrosomes), n} */
  g.fus = function(ctx, p, q, h, K, o){ o = o || {}; var al = o.al == null ? 1 : o.al; if (al <= 0.01) return; var dk = D.dk(ctx), c = dk ? "#7fc4b4" : "#4f8f82", i, n = o.n || 7, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.lineCap = "round"; ctx.strokeStyle = c;
      ctx.save(); ctx.globalAlpha *= 0.42; ctx.lineWidth = o.lw || 1.1; for (i = 0; i < n; i++){ var z = (i / (n - 1) * 2 - 1) * h * 2; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(mx + nx * z, my + ny * z, q[0], q[1]); ctx.stroke(); }
      if (o.cen) [p, q].forEach(function(e, s){ var a0 = Math.atan2(my - e[1], mx - e[0]) + Math.PI; for (i = 0; i < 7; i++){ var a = a0 + (i - 3) * 0.36, l = h * 0.34 * (1 - 0.1 * Math.abs(i - 3)); ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(e[0] + l * Math.cos(a), e[1] + l * Math.sin(a)); ctx.stroke(); } }); ctx.restore();
      ctx.lineWidth = (o.lw || 1.1) * 1.5; ctx.globalAlpha *= 0.95; K.forEach(function(k){ var e = k[0] ? q : p; ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(k[1], k[2]); ctx.stroke(); });
      if (o.cen) [p, q].forEach(function(e){ D.disc(ctx, e[0], e[1], o.rc || 3.4, dk ? "#c9efe6" : "#2f6d61"); }); ctx.restore(); }); };
  /* spermatozoïde à l'échelle : tête 5 × 3 µm, pièce intermédiaire 6 µm, flagelle ≈ 45 µm ; (x, y) = centre de la tête, a = direction, k = px/µm ; o = {q (flagelle sorti, 0 à 1), T, ph, hd (grossissement de la tête), al, amp} */
  g.spz = function(ctx, x, y, a, k, o){ o = o || {}; var q = o.q == null ? 1 : o.q, T = o.T || 0, hd = o.hd || 1, dk = D.dk(ctx), i, n = 34, P = [], M = [], A = 2.5 * k * hd, B = 1.6 * k * hd; D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.translate(x, y); ctx.rotate(a);
      function wv(d){ return (o.amp || 1) * 3.4 * k * Math.min(1, d / 26) * Math.sin(d / 30 * TAU - T * 9 + (o.ph || 0)); } var L = 51 * q; for (i = 0; i <= n; i++){ var d = L * i / n; P.push([-A * 0.94 - d * k, wv(d)]); if (d <= 6.5) M.push(P[i]); }
      function tr(Q, c, w){ if (Q.length < 2) return; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); Q.forEach(function(p, j){ if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
      if (q > 0.01){ tr(P, dk ? "#9dbbe6" : "#6c86ad", Math.max(1.1, 0.42 * k)); tr(M, dk ? "#c3d5f0" : "#48658f", Math.max(1.8, 0.95 * k)); }
      ctx.beginPath(); ctx.ellipse(0, 0, A, B, 0, 0, TAU); ctx.fillStyle = D.rad(ctx, A * 0.1, -B * 0.4, B * 0.1, A * 1.15, o.clair ? (dk ? [[0, "#5f7fb0"], [0.7, "#3b5582"], [1, "#2b4066"]] : [[0, "#f6f9fe"], [0.6, "#dbe6f6"], [1, "#b3c7e4"]]) : dk ? [[0, "#b5cdf2"], [0.6, "#6f95cf"], [1, "#3b5b92"]] : [[0, "#c8d8f0"], [0.55, "#6d90c4"], [1, "#34558c"]]); ctx.fill();
      ctx.save(); ctx.clip(); ctx.fillStyle = dk ? "rgba(230,238,252,.42)" : "rgba(255,255,255,.42)"; ctx.fillRect(A * 0.18, -B, A, 2 * B); ctx.restore(); ctx.beginPath(); ctx.ellipse(0, 0, A, B, 0, 0, TAU); ctx.strokeStyle = dk ? "#d4e2f8" : "#2b4a7c"; ctx.lineWidth = Math.max(0.8, Math.min(2, 0.22 * k * hd)); ctx.stroke(); ctx.restore(); }); };
  return g;
})();
/* Non-disjonction : la paire étudiée est suivie à travers les deux divisions, un gamète est choisi, fécondé, et le caryotype du zygote se range en 23 paires */
(function(){
/* longueur (Mb) et position du centromère (Mb), génome humain de référence GRCh38, arrondis */
var MB = {1: [249, 123], 2: [242, 94], 3: [198, 91], 4: [190, 50], 5: [182, 49], 6: [171, 60], 7: [159, 60], 8: [145, 45], 9: [138, 43], 10: [134, 40], 11: [135, 53], 12: [133, 36], 13: [114, 18], 14: [107, 17], 15: [102, 19], 16: [90, 37], 17: [83, 25], 18: [80, 18], 19: [59, 26], 20: [64, 28], 21: [47, 12], 22: [51, 15], X: [156, 61], Y: [57, 10]};
var NOM = {XX: "46,XX", XY: "46,XY", XXX: "47,XXX", XXY: "47,XXY", XYY: "47,XYY", X: "45,X", Y: "45,Y"};
SFA.sim({
  id:"ub-c08-caryotype", ch:"c08", tag:"Anomalies",
  titre:"Non-disjonction : trisomie 21, syndromes de Turner et de Klinefelter",
  resume:"Une paire ne se sépare pas pendant la méiose : suis ses chromosomes jusqu'aux quatre cellules formées, puis lis le caryotype du zygote.",
  but:"Choisis la paire, le parent et la division où l'erreur se produit, puis clique sur une des quatre cellules : elle devient le gamète qui participe à la fécondation, l'autre parent apporte un gamète normal, et le caryotype du zygote se range sous tes yeux. Tu peux aussi cliquer sur la paire 21 ou sur la paire X/Y dans le caryotype.",
  aRetenir:"Non-disjonction en méiose I : les 4 cellules formées sont anormales (2 avec n+1, 2 avec n−1). En méiose II : 2 normales, 1 n+1, 1 n−1 (chez la femme, une seule des quatre devient l'ovule). Après fécondation par un gamète normal : trisomie (2n+1) ou monosomie (2n−1). Monosomie autosomique : non viable ; syndrome de Turner 45,X ; Klinefelter 47,XXY ; trisomie 21 : 47,+21.",
  piege:"Le gamète n+1 d'une non-disjonction en méiose I contient les deux homologues du parent, l'un hérité de sa mère, l'autre de son père ; en méiose II, il contient deux chromatides sœurs, identiques sauf aux endroits échangés par crossing-over. Une monosomie 45,Y (sans X) n'est pas viable : le X porte des gènes essentiels.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), GE = {gam: [], pair: []}, st = {T: 0, q: 0, f: 0, sel: 0, up: 0};
    var pr = k.seg("Paire", [["a", "Chromosome 21"], ["g", "Paire sexuelle"]], "a", libre), pa = k.seg("Parent chez qui l'erreur se produit", [["m", "Mère (XX)"], ["p", "Père (XY)"]], "m", libre), dv = k.seg("Division", [["1", "Méiose I"], ["2", "Méiose II"]], "1", libre);
    var xy = k.seg("Père, méiose II : cellule II portant", [["X", "X"], ["Y", "Y"]], "X", libre), cxy = k.ctrl.lastElementChild, sx = k.seg("Le spermatozoïde porte", [["X", "X"], ["Y", "Y"]], "X", function(){ stop(); if (st.q >= QH) st.f = 0; }), csx = k.ctrl.lastElementChild;
    k.button("Rejouer la méiose", function(){ libre(); }, true);
    var demo = D.demo(k, prep), ro = k.readouts(["Cellules anormales sur 4", "Cellule choisie", "Caryotype du zygote", "Chromosomes du zygote"]), nt = D.note(k);
    var QE = 5.6, QH = 7.1, FE = 3, FZ = 2.4;
    function stop(){ if (demo.on) demo.stop(); }
    function libre(){ stop(); st.q = 0; st.f = 0; st.up = 0; for (var i = 3; i >= 0; i--) if (contenu(i).length === 2) st.sel = i; }
    function prep(){ st.f = 0; st.up = 0; st.q = 0; st.sel = 0; drive(0); }
    /* ---- démo : erreur en méiose I (paire 21), puis en méiose II (paire sexuelle) ---- */
    var TB = 14.2, TF = 31.4;
    function drive(t){ var b = t >= TB, u = b ? t - TB : t; pr.set(b ? "g" : "a"); pa.set("m"); dv.set(b ? "2" : "1"); xy.set("X"); st.q = D.keys2(u, [[0, 0], [1.6, 0.9], [3.8, 2.7], [6.2, 4.9], [7, QE]]);
      st.up = b ? D.e(u, 8.2, 8.8) : D.e(u, 8.4, 9);
      if (!b){ sx.set("X"); st.sel = 0; st.f = D.keys2(u, [[8.4, 0], [10.8, FZ], [11.4, FE]]); }
      else if (u < 12.6){ sx.set("Y"); st.sel = 0; st.f = D.keys2(u, [[8.2, 0], [10.2, FZ], [10.8, FE]]); }
      else { sx.set("X"); st.sel = 1; st.f = D.keys2(u, [[12.6, 0], [14.5, FZ], [15.1, FE]]); }
      return t > TF; }
    /* ---- modèle : homologues, erreur, contenu des quatre gamètes ---- */
    function homo(){ return pr.value === "a" ? ["21", "21"] : pa.value === "m" ? ["X", "X"] : ["X", "Y"]; }
    function errII(){ return pr.value === "g" && pa.value === "p" && xy.value === "Y" ? 1 : 0; }
    /* destination de la chromatide s de l'homologue h : [cellule II, gamète 0 à 3] */
    function dest(h, s){ var e = errII(); if (dv.value === "1") return [0, s]; return [h, h === e ? (h ? 3 : 0) : 2 * h + s]; }
    function contenu(i){ var L = [], H = homo(), h, s; for (h = 0; h < 2; h++) for (s = 0; s < 2; s++) if (dest(h, s)[1] === i) L.push({t: H[h], c: h ? G.PA : G.MA, h: h, s: s}); return L; }
    function apport(){ return {t: pr.value === "a" ? "21" : pa.value === "m" ? sx.value : "X", c: G.TR}; }
    function zygote(i){ var L = contenu(i).concat([apport()]), sexe, n = L.length; if (pr.value === "a"){ sexe = "X" + sx.value; return {L: L, n: 44 + n, nom: n === 3 ? "47," + sexe + ",+21" : n === 2 ? "46," + sexe : "45," + sexe + ",−21", sexe: sexe, quoi: n === 3 ? "trisomie 21" : n === 2 ? "sans anomalie" : "non viable"}; }
      var z = L.map(function(q){ return q.t; }).sort().join(""); return {L: L, n: 44 + n, nom: NOM[z], sexe: z, quoi: {XXY: "Klinefelter", X: "Turner", XXX: "triple X", XYY: "un Y de plus", Y: "non viable"}[z] || "sans anomalie"}; }
    function long(z){ return {"trisomie 21": ["3 chromosomes 21 au lieu de 2 : 47 en tout (syndrome de Down)", "3 chromosomes 21 : 47 en tout"], Klinefelter: ["syndrome de Klinefelter : deux X et un Y", "syndrome de Klinefelter : 2 X et 1 Y"], Turner: ["syndrome de Turner : un seul X, 45 chromosomes", "syndrome de Turner : un seul X"], "triple X": ["trois X : souvent peu ou pas de signes", "trois X, souvent peu de signes"], "un Y de plus": ["un X et deux Y : souvent peu ou pas de signes", "un X, deux Y, souvent peu de signes"], "non viable": [z.sexe === "Y" ? "aucun X : le développement s'arrête très tôt" : "un seul chromosome 21 : arrêt très précoce", "arrêt très précoce du développement"]}[z.quoi] || ["2 chromosomes de chaque paire : 46 en tout", "46 chromosomes"]; }
    D.ptr(c, V, function(ty, p){ var h = null, z = null; GE.gam.forEach(function(b, i){ if (Math.hypot(p.x - b[0], p.y - b[1]) < b[2]) h = i; }); GE.pair.forEach(function(b){ if (D.inBox(b, p, 2)) z = b[4]; }); if (ty === "move") c.cv.style.cursor = h != null || z ? "pointer" : "default"; if (ty === "down"){ if (h != null){ stop(); st.sel = h; st.q = QH; st.f = 0; } else if (z){ pr.set(z); libre(); } } });
    /* ---- une chromatide de la scène ---- */
    function tige(ctx, t, x, y, L0, w, lat, b, a, col, al){ var m = MB[t], lp = L0 * m[1] / m[0], lq = L0 - lp; a = a || 0; var dc = (lp - lq) / 2; G.tig(ctx, G.mid({x: x - Math.sin(a) * dc, y: y + Math.cos(a) * dc, lp: lp, lq: lq, v: lat, b: b, a: a}), w, col, {ce: m[1] / m[0], al: al}); }
    /* ---- caryotype : 24 cases sur deux rangées, longueurs relatives réelles ---- */
    var BD = {}; Object.keys(MB).forEach(function(n, i){ var r = D.rng(300 + 17 * i), m = MB[n][0], x = 0, L = []; while (x < m){ var a = 5 + 11 * r(), b = 5 + 9 * r(); L.push([x + a, Math.min(m, x + a + b), 0.25 + 0.6 * r()]); x += a + b; } BD[n] = L; });
    function mini(ctx, n, x, yc, s, w, col, al){ var m = MB[n], y0 = yc - m[1] * s, y1 = yc + (m[0] - m[1]) * s, g = Math.min(2.2, w * 0.3), dk = D.dk(ctx), base = col || (dk ? "#8798b3" : "#9aa7ba"); if (dk && col) base = D.shade(col, 0.24); ctx.save(); if (al != null) ctx.globalAlpha *= al; [[y0, yc - g * 0.35], [yc + g * 0.35, y1]].forEach(function(z){ if (z[1] - z[0] < 1.2) z[z[0] < yc ? 0 : 1] += z[0] < yc ? -1.2 : 1.2; D.rr(ctx, x - w / 2, z[0], w, z[1] - z[0], w * 0.45); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(base, 0.34)], [0.45, D.shade(base, 0.08)], [1, D.shade(base, -0.3)]]); ctx.fill(); ctx.save(); ctx.clip(); BD[n].forEach(function(b){ ctx.fillStyle = "rgba(12,20,38," + b[2] * (dk ? 0.6 : 0.62) + ")"; ctx.fillRect(x - w / 2, y0 + b[0] * s, w, Math.max(0.8, (b[1] - b[0]) * s)); }); ctx.restore(); }); ctx.restore(); }
    function caryo(ctx, W, Y, H, mob, Z, u){ var z0 = 24, sl = (W - 48) / 12, w = mob ? 5.6 : 7.4, s = 0.285, R1 = Y + 33 + 123 * s, R2 = Y + H - 22 - 96 * s, i, own = pr.value === "a" ? "21" : "XY", H0 = homo(), par = {}, L; GE.pair = [];
      for (i = 1; i <= 22; i++) par[i] = [null, null]; par.X = []; par.Y = []; var sexe = Z ? Z.sexe : pa.value === "m" ? "XX" : "XY", lab = Z ? Z.L.map(function(q){ return q; }) : [{t: H0[0], c: G.MA}, {t: H0[1], c: G.PA}];
      if (pr.value === "a"){ par[21] = lab.map(function(q){ return q.c; }); sexe.split("").forEach(function(x){ par[x].push(null); }); } else lab.forEach(function(q){ par[q.t].push(q.c); });
      for (i = 0; i < 24; i++){ var n = i < 22 ? i + 1 : i === 22 ? "X" : "Y", x = z0 + sl * ((i % 12) + 0.5), yc = i < 12 ? R1 : R2, yl = i < 12 ? R1 + 149 * s + 10 : R2 + 97 * s + 10, me = i === 20 && own === "21" || i > 21 && own === "XY"; L = par[n];
        if (me && (i !== 23 || true)){ var gx = i === 20, w2 = mob ? 6.4 : 9.5, bw = Math.max(sl / 2 - 1, 1.5 * w2 + (mob ? 3.2 : 4.5)), bx = gx ? [x - bw, R2 - 18, x + bw, yl + 8, "a"] : null; if (i === 22) bx = [x - sl / 2 + 1, R2 - 19, x + 1.5 * sl - 1, yl + 8, "g"]; if (bx) D.raw(ctx, function(){ D.rr(ctx, bx[0], bx[1], bx[2] - bx[0], bx[3] - bx[1], 7); ctx.fillStyle = D.dk(ctx) ? "rgba(224,170,80,.16)" : "rgba(224,150,40,.13)"; ctx.fill(); ctx.strokeStyle = D.dk(ctx) ? "rgba(244,197,66,.6)" : "rgba(190,120,20,.55)"; ctx.lineWidth = 1.2; ctx.stroke(); }); }
        if (i === 20) GE.pair.push([x - sl / 2, R2 - 18, x + sl / 2, yl + 8, "a"]); if (i === 22) GE.pair.push([x - sl / 2, R2 - 18, x + 1.5 * sl, yl + 8, "g"]);
        var zo = me && i === 20; if (zo) D.T(ctx, "agrandi × 2,5", x, R2 - 27, {s: 12.2, w: 800, c: D.OTX}); var wm = zo ? w2 : w, pas = zo ? wm + (mob ? 0.8 : 1.3) : Math.min(w + 1.8, (sl - w) / Math.max(1, L.length - 1)); D.raw(ctx, function(){ L.forEach(function(col, j){ var nv = Z && u < 1 && col === G.TR ? u : 1; mini(ctx, n, x + (j - (L.length - 1) / 2) * pas, yc - (1 - nv) * 14, zo ? s * 2.5 : s, wm, col, nv); }); }); D.T(ctx, "" + n, x, yl, {s: 12.2, w: me ? 800 : 700, c: me ? D.OTX : D.MUT}); } }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, t = demo.on ? demo.t : -1, q = st.q, f = st.f, H = homo(), i, h, s, big, sm, ha = D.halo(ctx), X0 = 10, w = W - 20, Y1 = 90, H1 = 300, Y2 = 398, H2 = 212, cx = W / 2, cyA = Y1 + 156, mI = dv.value === "1", mere = pa.value === "m", a21 = pr.value === "a", fini = q >= QE - 0.05, zok = f >= FZ, Z = zygote(st.sel), bon = mI ? 0 : 2;
      cxy.style.display = !a21 && !mere && !mI ? "" : "none"; csx.style.display = !a21 && !mere ? "none" : "";
      /* ---- bandeau ---- */
      var nomp = a21 ? "21" : mere ? "X" : "X et Y", de = mere ? "de la mère" : "du père";
      if (demo.on){ var TT = D.at(t, [[0, "Un chromosome en trop ?", ["méiose chez la mère : on suit la paire 21"]], [1.6, "Les deux 21 partent ensemble", ["non-disjonction en méiose I"]], [3.8, "Méiose II : elle se passe bien", ["les chromatides se séparent, mais l'erreur reste"]], [6.2, "Aucune cellule normale sur 4", ["une seule deviendra l'ovule"], 1], [8.4, "L'ovule n + 1 est fécondé", ["le spermatozoïde, normal, apporte un 21"]], [10.8, "47,XX,+21 : trisomie 21", ["3 chromosomes 21 : 47 en tout (syndrome de Down)", "3 chromosomes 21 : 47 en tout"], 1], [TB, "Et une erreur en méiose II ?", ["cette fois, on suit la paire sexuelle de la mère"]], [TB + 1.6, "Méiose I : tout va bien", ["un X à deux chromatides dans chaque cellule"]], [TB + 3.8, "Un X garde ses 2 chromatides", ["elles partent ensemble : non-disjonction en méiose II", "non-disjonction en méiose II"]], [TB + 6.2, "2 cellules normales sur 4", ["une seule deviendra l'ovule"], 1], [TB + 8.2, "L'ovule XX est fécondé", ["par un spermatozoïde porteur de Y"]], [TB + 10.2, "47,XXY : Klinefelter", ["syndrome de Klinefelter : deux X et un Y"], 1], [TB + 12.6, "Et si l'ovule n'a pas de X ?", ["fécondé par un spermatozoïde porteur de X"]], [TB + 14.5, "45,X : Turner", ["syndrome de Turner : un seul X, 45 chromosomes", "syndrome de Turner : un seul X"], 1]]); big = [[TT[1], TT[3] ? D.BLUE : D.INK]]; sm = TT[2]; }
      else if (q < 0.9){ big = "Méiose " + de; sm = [a21 ? "la paire 21 : deux homologues, deux chromatides chacun" : mere ? "la paire sexuelle : deux X, deux chromatides chacun" : "la paire sexuelle : un X et un Y, deux chromatides chacun", a21 ? "la paire 21 : deux homologues" : mere ? "la paire sexuelle : deux X" : "la paire sexuelle : un X et un Y"]; }
      else if (q < 2.7){ big = mI ? (a21 ? "Les deux 21 partent ensemble" : mere ? "Les deux X partent ensemble" : "X et Y partent ensemble") : "Méiose I : tout va bien"; sm = [mI ? "non-disjonction en méiose I" : "les deux homologues se séparent"]; }
      else if (!fini){ big = mI ? "Méiose II : elle se passe bien" : "Un " + (a21 ? "21" : H[errII()]) + " garde ses 2 chromatides"; sm = [mI ? "les chromatides se séparent, mais l'erreur reste" : "non-disjonction en méiose II, dans une seule cellule", mI ? "mais l'erreur reste" : "non-disjonction en méiose II"]; }
      else if (!zok){ big = bon ? "2 cellules normales sur 4" : "Aucune cellule normale sur 4"; sm = mere ? ["une seule devient l'ovule : fécondation en cours", "une seule devient l'ovule"] : ["quatre spermatozoïdes, un seul féconde l'ovule", "un seul spermatozoïde féconde l'ovule"]; }
      else { big = [[Z.nom + " : " + Z.quoi, D.BLUE]]; sm = long(Z); }
      D.head(ctx, W, big, sm, null); D.card(ctx, X0, Y1, w, H1); D.card(ctx, X0, Y2, w, H2);
      /* ---- géométrie des cellules ---- */
      var R0 = Math.min(104, w * 0.298), r1 = R0 * 0.794, x1 = r1 + 3, r2 = R0 * 0.63, g2 = w / 8, rf = Math.min(38, g2 - 8.5), yR = Y1 + 12 + rf, u1 = D.e(q, 1.7, 2.7), u2 = D.e(q, 4, 4.9), up = D.ease(st.up), cy = cyA, rr = D.lerp(r2, rf, up), CI = [cx - x1, cx + x1], y2 = r2 + 2.5, xg = Math.max(r2 + 3, x1 * 0.9), GX = [0, 1, 2, 3].map(function(j){ return D.lerp(cx + (j < 2 ? -1 : 1) * (q < 4.9 ? D.lerp(x1, xg, u2) : xg), cx + (2 * j - 3) * g2, up); }), GY = [0, 1, 2, 3].map(function(j){ return D.lerp(cyA + (j % 2 ? 1 : -1) * y2, yR, up); }); GE.gam = [];
      var L0 = a21 ? 74 : 112, w0 = 14, nII = mI ? 2 : 1, S2 = 0.9 * Math.min(0.8, 0.8 * 2 * r1 / (nII * L0 + (nII - 1) * 8)), S4 = Math.min(a21 ? 0.86 : 0.76, rr * (mob && up < 0.5 ? 1.16 : 1.42) / L0), LZ = a21 ? 0.8 : 0.68, base = a21 ? 1 : 1 / MB.X[0] * 156;
      function lon(tt){ return a21 ? L0 : L0 * MB[tt][0] / 156; }
      ctx.save(); D.rr(ctx, X0 + 1, Y1 + 1, w - 2, H1 - 2, 11); ctx.clip();
      /* cellules : une, puis deux, puis quatre */
      if (q < 2.75){ var d1 = x1 * u1, ra = D.lerp(R0, r1, u1); G.cell(ctx, "cel", [cx - d1, cy, ra], [cx + d1, cy, ra], D.lerp(R0 * 4, 1.5, Math.pow(u1, 0.45)), {T: st.T}); }
      else for (i = 0; i < 2; i++){ var d2 = y2 * u2, rb = D.lerp(r1, r2, u2); if (u2 >= 1) [0, 1].forEach(function(j){ var id = 2 * i + j; G.cell(ctx, !(mere && fini && f > 0) ? "cel" : id === st.sel ? "ovo" : "glo", [GX[id], GY[id], rr], null, 0, {T: st.T + id, gr: 8}); }); else G.cell(ctx, "cel", [GX[2 * i], cyA - d2, rb], [GX[2 * i], cyA + d2, rb], D.lerp(r1 * 4, 1.5, Math.pow(u2, 0.45)), {T: st.T + i}); }
      /* fuseaux */
      var a1 = Math.min(D.u(q, 0, 0.6), 1 - D.u(q, 2, 2.4)), aI = D.e(q, 0.95, 2.2), aII = D.e(q, 3.45, 4.5), a2 = Math.min(D.u(q, 2.8, 3.3), 1 - D.u(q, 4.3, 4.7)), KN = [], CH = [], K1 = [], K2 = [[], []];
      for (h = 0; h < 2; h++) for (s = 0; s < 2; s++){ var sg = s ? 1 : -1, de2 = dest(h, s), LL = lon(H[h]), ce = MB[H[h]], hx = (h ? 1 : -1) * (w0 * 1.42), sideI = de2[0] ? 1 : -1, xo2 = !mI ? 0 : h ? lon(H[0]) * S2 / 2 + 4 : -lon(H[1]) * S2 / 2 - 4, A2 = Math.PI / 2;
        var errH = !mI && h === errII(), gid = de2[1], sideII = gid % 2 ? 1 : -1, cII = CI[de2[0]], P = {};
        /* étapes : métaphase I, fin d'anaphase I, métaphase II, fin d'anaphase II, gamète */
        var nap = 0.1 * Math.sin(st.T * 1.7 + h * 2) * (1 - aI), E0 = [cx + hx + nap * 10, cyA + nap * 14, 1, sg * 0.56, sg * 0.2, 0], ex = mI ? cx - R0 * 0.5 + (h ? 1 : -1) * w0 * 1.25 : cx + sideI * R0 * 0.52, E1 = [ex, cyA, 0.94, sg * 0.54, sg * 0.14 + (mI ? 0.55 : -sideI * 0.55), 0], E2 = [cII + xo2, cyA, S2, sg * 0.56, sg * 0.2, A2], E3 = [GX[gid] + xo2 * 0.9, cyA + sideII * r1 * 0.62 + (errH ? sg * w0 * S2 * 0.62 : 0), S2 * 0.9, 0, -sideII * 0.6, A2];
        var ct = contenu(gid), n4 = ct.length, j4 = 0; ct.forEach(function(z, m){ if (z.h === h && z.s === s) j4 = m; }); var E4 = [GX[gid] + (j4 - (n4 - 1) / 2) * w0 * S4 * 1.75, GY[gid] - (mob ? (1 - up) * 5 : 0), S4, 0, 0, 0];
        function mx(A, B, e){ return A.map(function(v, m){ return D.lerp(v, B[m], e); }); }
        P = q < 0.95 ? E0 : q < 2.3 ? mx(E0, E1, aI).map(function(v, m){ return m === 2 && q > 1.9 ? D.lerp(E1[2], E2[2], D.e(q, 1.9, 2.5)) : v; }) : q < 3.45 ? mx(E1, E2, D.e(q, 2.3, 3.2)).map(function(v, m){ return m === 2 ? D.lerp(E1[2], E2[2], D.e(q, 1.9, 2.5)) : v; }) : q < 4.55 ? mx(E2, E3, aII) : mx(E3, E4, D.e(q, 4.55, 5.2)); if (errH && q >= 3.45 && q < 4.55) P[3] = E2[3] * (1 - aII);
        CH.push({t: H[h], c: h ? G.PA : G.MA, P: P, L: LL * P[2], w: w0 * P[2], s: s, h: h, gid: gid, sideII: sideII, cel: de2[0], err: errH}); }
      /* centromère de la chromatide z, décalé de d vers le pôle (axe latéral) */
      function cen(z, d){ var m = MB[z.t], dc = z.L * m[1] / m[0] - z.L / 2, a = z.P[5], v = z.P[3] * z.w + d; return [z.P[0] - Math.sin(a) * dc + Math.cos(a) * v, z.P[1] + Math.cos(a) * dc + Math.sin(a) * v]; }
      if (a1 > 0){ CH.forEach(function(z){ if (z.s === (z.h ? 1 : 0)){ var pol = mI ? 0 : z.cel, zz = mI && z.h ? CH[2] : z, ck = cen(zz, (pol ? 1 : -1) * z.w * 0.4); K1.push([pol, ck[0], ck[1]]); } }); var dp = R0 * 0.8 + x1 * u1 * 0.4; G.fus(ctx, [cx - dp, cyA], [cx + dp, cyA], R0 * 0.62, K1, {al: a1, cen: !mere, rc: 4}); }
      if (a2 > 0) for (i = 0; i < 2; i++){ var xs = GX[2 * i], sp = r1 * 0.78 + y2 * u2 * 0.3; CH.forEach(function(z){ if (z.cel === i){ var ck = cen(z, z.sideII * z.w * 0.4); K2[i].push([z.sideII > 0 ? 1 : 0, ck[0], ck[1]]); } }); G.fus(ctx, [xs, cyA - sp], [xs, cyA + sp], r1 * 0.6, K2[i], {al: a2, cen: !mere, rc: 3.4, n: 6}); }
      CH.forEach(function(z){ var P = z.P; tige(ctx, z.t, P[0], P[1], z.L, z.w, P[3] * z.w, P[4], P[5], z.c, 1); });
      CH.forEach(function(z){ var ak = q < 2.6 ? (mI ? z.s === 0 : z.s === (z.h ? 1 : 0)) ? a1 : 0 : a2; if (ak > 0.05){ var ck = cen(z, (q < 2.6 ? mI || !z.cel ? -1 : 1 : z.sideII) * z.w * 0.36); G.kin(ctx, ck[0], ck[1], Math.max(2.4, z.w * 0.24), ak); } });
      /* gamètes : étiquettes et choix */
      var lb = D.u(q, 5.1, QE - 0.1); if (lb > 0){ ctx.save(); ctx.globalAlpha *= lb; for (i = 0; i < 4; i++){ var n = contenu(i).length; if (!n){ var vi = a21 ? ["aucun", "21"] : mere ? ["aucun", "X"] : ["ni X", "ni Y"]; if (mob && up > 0.5) vi.forEach(function(z, l){ D.T(ctx, z, GX[i], GY[i] + (l ? 8.5 : -8.5), {s: 14, w: 700, c: D.MUT}); }); else D.fit(ctx, vi.join(" "), GX[i], GY[i], 2 * rr - 12, {s: 14, w: 700, c: D.MUT}); } if (!(i === st.sel && mere && f > 0 && f < 0.6)) D.T(ctx, n === 2 ? "n + 1" : n ? "n" : "n − 1", GX[i] + (mob ? 0 : D.lerp((i < 2 ? -1 : 1) * (rr + 8), 0, up)), GY[i] + D.lerp(mob ? rr * 0.8 : 0, rr + 14, up), {s: D.lerp(mob ? 15 : 17, 14, up), a: mob || up > 0.5 ? "center" : i < 2 ? "right" : "left", w: 800, c: n === 1 ? D.GREEN : D.RED}); if (fini) GE.gam.push([GX[i], GY[i], rr + 4]); }
        if (f > 0){ ctx.strokeStyle = D.OTX; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(GX[st.sel], GY[st.sel], rr + 3, 0, 7); ctx.stroke(); } ctx.restore(); }
      /* les trois cellules grises */
      if (fini && mere && f > 0){ ctx.save(); ctx.globalAlpha *= D.u(f, 0, 0.3) * D.u(st.up, 0.85, 1); var gd = st.sel < 2; D.T(ctx, "globules polaires", gd ? W - 24 : 24, yR + rf + 31, {s: mob ? 13.5 : 14.5, w: 800, a: gd ? "right" : "left", c: D.MUT, halo: ha}); ctx.restore(); }
      /* textes des divisions */
      if (q < 5){ var et = q < 0.95 ? "métaphase I" : q < 1.75 ? "anaphase I" : q < 2.75 ? "fin de méiose I" : q < 3.45 ? "métaphase II" : q < 4.3 ? "anaphase II" : "fin de méiose II"; ctx.save(); ctx.globalAlpha *= 1 - D.u(q, 4.8, 5); D.T(ctx, et, 24, Y1 + 19, {s: mob ? 14 : 15, w: 800, a: "left", halo: ha}); D.T(ctx, a21 ? "chromosome 21" : "chromosomes " + (mere ? "X" : "X et Y"), W - 24, Y1 + 19, {s: mob ? 14 : 15, w: 700, a: "right", c: D.MUT, halo: ha});
        var ly = Y1 + H1 - 18; ctx.globalAlpha *= 1 - D.u(q, 3.85, 4.1); [[a21 || mere ? "homologue 1" : "chromosome X", G.MA], [a21 || mere ? "homologue 2" : "chromosome Y", G.PA]].forEach(function(z, j){ var tw = D.tw(ctx, z[0], 13.5, 800), xt = j ? cx + 34 : cx - 20; D.T(ctx, z[0], xt, ly, {s: 13.5, w: 800, a: j ? "left" : "right", c: z[1], halo: ha}); var xb = j ? cx + 22 : cx - 20 - tw - 12; D.raw(ctx, function(){ G.tig(ctx, [[xb, ly - 8], [xb, ly + 8]], 7, z[1], {tex: 0}); }); }); ctx.restore(); }
      /* ---- fécondation ---- */
      if (fini && f > 0){ var yz = Y1 + H1 - 92, Rz = 74, e0 = D.e(f, 0, 0.9), e1 = D.e(f, 0.8, 1.7), fu = D.e(f, 1.7, FZ), g0 = [GX[st.sel], GY[st.sel]], ct2 = contenu(st.sel), xo = cx, ap = apport(), out = mob ? 104 : 120, A0 = 34, xs0 = W + 70, xsp, ysp, alS, SP = 0.44; ctx.save();
        /* ovule */
        var ox = mere ? D.lerp(g0[0], xo, D.e(f, 0.4, 1)) : xo, oy = mere ? D.lerp(g0[1], yz, D.e(f, 0, 0.7)) : yz, oR = mere ? D.lerp(rr, Rz, D.e(f, 0.45, 1)) : Rz, oa = mere ? 1 : D.u(f, 0, 0.35); G.cell(ctx, "ovo", [ox, oy, oR], null, 0, {al: oa, T: st.T, lw: 2.6}); ctx.save(); ctx.globalAlpha *= oa * D.u(oR, rf, Rz); D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(ox, oy, oR + 6, 0, 7); ctx.strokeStyle = D.dk(ctx) ? "rgba(222,182,112,.4)" : "rgba(185,143,72,.38)"; ctx.lineWidth = 8; ctx.stroke(); }); ctx.restore();
        /* spermatozoïde : grossi pour voir ce qu'il porte */
        if (mere){ xsp = D.lerp(xs0, xo + Rz + A0 - 8, e1); ysp = yz + 6 * Math.sin(st.T * 2) * (1 - e1); alS = 1; } else { xsp = D.lerp(g0[0], xo + Rz + A0 - 8, e0); ysp = D.lerp(g0[1], yz, D.e(f, 0.1, 1.1)); alS = 1; if (e0 < 1){ xsp = D.lerp(g0[0], xo + Rz + A0 + 6, e0); } else xsp = D.lerp(xo + Rz + A0 + 6, xo + Rz + A0 - 8, e1); }
        var cp = mere ? [ap] : ct2, co = mere ? ct2 : [ap], tail = mere ? 1 : e0, dans = xsp - fu * (Rz + 6); if (fu < 1) G.spz(ctx, xsp - fu * 20, ysp, mere ? Math.PI : Math.PI / 2 * (1 + e0), 2.5, {T: st.T, hd: 5.4, q: tail, al: (1 - D.u(fu, 0.45, 1)) * alS, clair: 1});
        /* chromosomes : ceux de l'ovule, puis ceux du spermatozoïde qui entrent */
        var tot = co.length + cp.length; function slot(m){ return cx + (m - (tot - 1) / 2) * w0 * LZ * 2.05; } co.forEach(function(z, m){ var gz = mere ? D.lerp(S4, LZ, D.e(f, 0.45, 1)) : LZ, x0 = ox + (m - (co.length - 1) / 2) * w0 * gz * 1.9, sc = gz; tige(ctx, z.t, D.lerp(x0, slot(m), fu), oy, lon(z.t) * sc, w0 * sc, 0, 0, 0, z.c, oa); });
        cp.forEach(function(z, m){ var yy = ysp + (m - (cp.length - 1) / 2) * w0 * SP * 1.75, sc = D.lerp(SP, LZ, fu), a = (1 - fu) * Math.PI / 2, L = lon(z.t) * sc; var X = D.lerp(xsp, slot(co.length + m), fu), al = 1; if (!mere && e0 < 1){ a = e0 * Math.PI / 2; var de = (m - (cp.length - 1) / 2) * w0 * SP * 1.75; X = xsp + de * Math.cos(a); yy = ysp + de * Math.sin(a); } tige(ctx, z.t, X, D.lerp(yy, oy, fu), L, w0 * sc, 0, 0, a, z.c, al); });
        if (fu >= 1){ var LL2 = 0; Z.L.forEach(function(z, m){ LL2 = Math.max(LL2, lon(z.t) * LZ); }); (mere ? co.concat(cp) : co.concat(cp)).forEach(function(z, m){ D.T(ctx, z.t, slot(m), oy + LL2 / 2 + 13, {s: 13.5, w: 800, c: z.c}); }); }
        ctx.restore();
        var yl = Y1 + H1 - 17; if (f > 0.9 && fu <= 0){ D.T(ctx, "ovule", cx - Rz - 14, yz - 8, {s: 14, w: 800, a: "right", c: D.OTX, halo: ha}); D.T(ctx, mob ? "spermato." : "spermatozoïde", Math.min(W - 24, cx + Rz + 14 + (mob ? 84 : 110)), yz + 42, {s: 14, w: 800, a: "right", c: D.BLUE, halo: ha}); }
        if (fu >= 1){ D.T(ctx, "zygote", cx - Rz - 14, yz - 8, {s: 14, w: 800, a: "right", halo: ha}); D.T(ctx, Z.L.length === 3 ? "2n + 1" : Z.L.length === 2 ? "2n" : "2n − 1", cx + Rz + 14, yz - 8, {s: 16, w: 800, a: "left", c: Z.L.length === 2 ? D.GREEN : D.RED, halo: ha}); } }
      ctx.restore();
      /* ---- caryotype ---- */
      D.T(ctx, zok ? "Caryotype du zygote" : D.pick(ctx, ["Caryotype " + de, "Caryotype"], 15, 800, W * 0.62), 24, Y2 + 18, {s: mob ? 14 : 15, w: 800, a: "left"}); D.T(ctx, zok ? Z.n + (mob ? " chrom." : " chromosomes") : mob ? "46 chrom." : "46 chromosomes", W - 24, Y2 + 18, {s: mob ? 14 : 15, w: 800, a: "right", c: zok && Z.n !== 46 ? D.OTX : D.MUT});
      caryo(ctx, W, Y2, H2, mob, zok ? Z : null, D.u(f, FZ, FZ + 0.45)); V.end();
      var nn = contenu(st.sel).length; ro.set(0, fini ? 4 - bon + " / 4" : "…"); ro.set(1, fini && (f > 0 || !demo.on) ? (nn === 2 ? "n + 1" : nn ? "n (normale)" : "n − 1") : "…"); ro.set(2, zok ? Z.nom : "…"); ro.set(3, zok ? Z.n : "…");
      nt("Seule la paire étudiée est dessinée dans les cellules ; les 22 autres se séparent normalement. " + (mere ? "Chez la femme, une seule des quatre cellules devient l'ovule ; les autres sont des globules polaires, dessinés ici à la même taille. Chez la femme, la méiose II ne finit qu'à la fécondation ; les étapes sont séparées ici pour la clarté. Clique sur une autre cellule pour voir ce qui se passerait si c'était elle. " : "") + "Dans le caryotype, les longueurs des chromosomes sont à l'échelle" + (a21 ? " (la case 21 est agrandie 2,5 fois)" : "") + ", les bandes sont schématiques et chaque chromosome a deux chromatides (métaphase)." + (zok && Z.quoi === "Turner" ? " La plupart des grossesses 45,X s'arrêtent spontanément ; les personnes nées avec ce caryotype ont un seul X dans tout ou partie de leurs cellules." : zok && a21 && mere && Z.n === 47 ? " Le risque de non-disjonction augmente avec l'âge de l'ovocyte, bloqué en prophase I depuis la vie fœtale." : ""), ""); }
    prep(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; prep(); } } else if (st.q < QH) st.q = Math.min(QH, st.q + dt * 1.05); else if (st.up < 1 && (st.up = Math.min(1, st.up + dt / 0.6)) < 1){ } else st.f = Math.min(FE, st.f + dt); render(dt); }).play();
  }
});
})();
/* embryon : positions des cellules en µm (verif/embryon.py) ; volume cellulaire total constant */
var EMB = {N:[1, 2, 4, 8, 16, 32, 64, 100], R:[60.0, 54.0, 41.1, 31.4, 24.3, 19.6, 15.7, 14.1], P:[[0,0,0],[30,16,7,-30,-16,-7],[5,31,7,29,-15,-3,-17,-14,24,-16,-3,-28],[20,34,5,-26,28,11,3,-36,-16,37,-14,8,-29,-22,16,5,1,40,-28,2,-29,19,8,-34],[19,32,27,17,37,-15,-44,7,11,-18,41,10,7,-29,-35,-7,-46,1,44,5,13,33,-33,-1,-25,-25,29,0,0,0,-14,13,42,16,-18,36,-33,-19,-21,-31,23,-25,37,1,-28,0,10,-45],[18,43,21,28,10,28,14,35,-13,-1,17,13,-33,21,2,-49,-6,13,-17,42,24,-16,48,-10,17,-38,-26,-19,-2,-47,-6,-51,-3,-13,-25,-23,43,27,2,50,-6,9,36,-36,2,8,-22,4,-29,-25,34,0,-42,29,-19,-9,7,22,3,-6,-28,10,34,2,23,45,0,-9,35,30,-23,32,-37,-35,-1,-40,-5,-20,-8,8,-17,-30,26,-32,35,18,-32,43,-15,-24,13,-7,-38,3,25,-43],[33,34,22,10,35,34,26,8,20,29,17,43,14,44,8,20,42,-18,5,19,13,4,22,-12,-42,14,7,-18,24,-1,-26,-7,13,-52,-10,14,-35,32,24,-10,40,18,-5,46,-8,-31,46,1,14,-41,-20,2,-16,-21,-18,-5,-52,-24,-16,-30,-16,-47,0,-11,-39,-25,-3,-25,-45,-19,-21,-6,51,18,10,27,23,-1,49,-25,2,49,-6,22,27,-18,14,27,-42,4,6,-27,2,15,-1,-1,-36,-22,33,-12,-31,44,5,-12,52,4,-49,16,-13,-28,19,-7,1,-2,40,0,-3,19,3,-23,-39,6,33,-16,13,21,5,10,38,-15,27,42,3,-7,20,-16,-5,39,11,-30,31,28,-10,39,-37,-32,8,-35,-38,-18,-29,3,-12,-45,-15,-11,-16,31,-27,-8,6,-28,-41,27,-16,-33,11,-36,31,10,-44,41,19,-22,27,-21,-12,44,-7,-28,23,-20,-38,7,0,-47,-11,20,-50,11,25,-36],[28,44,13,36,31,-3,2,37,40,5,44,18,19,8,29,33,-6,13,21,31,30,38,17,37,14,26,7,13,44,-4,6,40,-26,29,42,-22,15,5,10,1,23,24,4,17,-27,-4,12,5,-38,9,13,-46,21,-6,-23,19,-3,-12,10,-16,-38,-14,7,-21,-7,22,-43,-9,28,-55,0,1,-34,32,11,-36,24,32,-17,37,27,-10,33,7,-1,27,-9,-9,48,-11,-21,51,9,-30,38,-11,4,-42,-22,23,-32,-32,13,-17,-20,1,-2,-29,-9,-11,-46,-30,-1,-47,-28,-21,-36,-21,-4,-26,-16,-44,12,-16,-40,-10,-8,-23,-25,-16,-41,-33,2,-31,-43,15,-12,-42,-26,-19,-12,-6,-9,-10,34,18,15,51,14,0,30,9,-5,18,24,-14,42,-29,-18,38,-27,4,50,4,21,34,-26,26,21,-38,13,15,-13,24,22,-36,-9,4,-48,0,-1,-9,10,1,-27,-5,17,-17,3,9,3,-9,-24,-18,42,-31,-29,23,-12,-37,33,-4,-16,31,-2,-24,51,13,-7,45,4,-50,23,1,-30,15,-17,-23,7,-20,-1,3,51,-9,1,22,4,-26,-29,4,38,-19,15,20,8,15,46,-14,20,41,-2,3,27,-9,-1,48,13,-32,35,34,-6,36,-35,-36,2,-36,-37,-21,-35,1,-10,-48,-18,-13,-15,31,-26,-14,13,-39,-32,17,-25,-44,-3,-29,30,5,-46,39,21,-23,31,-11,-10,47,1,-19,35,-13,-32,7,8,-48,-1,30,-45,21,25,-37]], B:[39,66,12,63,46,-2,-1,57,54,4,74,25,28,1,73,68,-24,30,31,57,43,42,30,59,19,57,7,13,77,-7,12,66,-40,42,61,-24,28,49,24,7,55,25,8,54,-26,-1,60,8,-71,28,18,-69,32,-15,-31,51,-12,-12,56,-20,-69,-31,21,-28,45,30,-68,1,38,-78,-1,3,-53,55,13,-53,34,46,-31,60,39,-17,58,0,3,60,-9,-17,72,-25,-25,74,7,-48,58,-20,8,-68,-37,32,-48,-52,10,34,-32,-6,46,-39,-12,-7,-77,-47,2,-62,-32,-31,-64,-26,45,-31,-23,-72,18,-25,-72,-16,-9,34,-22,-22,-58,-48,2,-41,-66,22,-16,-73,-30,32,-3,-11,43,-5,60,39,31,76,17,-9,37,48,4,23,55,-11,62,-38,-29,62,-48,4,74,10,22,47,-51,36,35,-69,11,14,44,40,39,-64,-22,7,-78,-5,2,45,8,0,26,2,20,36,8,9,40,-11,-25,-27,69,-52,-26,52,-15,-55,53,-44,-53,37,59,3,51,8,-27,73,8,-71,31,4,33,24,-16,36,15,-33,50,10,76,-17,-3,27,46,-29,-43,5,65,-14,56,20,10,31,71,-25,34,66,-8,47,37,-10,4,77,19,-52,55,44,-26,59,-52,-58,4,-49,-53,-30,-71,3,-32,-71,-30,-13,-29,53,-50,-24,24,-70,-54,31,-46,-59,-25,-45,46,12,-62,61,33,-36,30,35,-11,69,-2,-36,50,-21,-56,14,17,-75,1,46,-63,34,43,-55], K:"0000000010001111001101000001100000110001001000110011000001001111000000011101010010000000000000100000", a:24.2, b:6.2, ri:12.9, rs:78};
/* Gamétogenèse et premiers jours : la même méiose dans une cellule qui se partage en quatre, puis dans un ovocyte géant qui garde tout ; ensuite l'embryon, en volume, à volume cellulaire constant */
(function(){
var TAU = 6.28319, ZL = [[4, 0.46], [3, 0.36], [2.1, 0.2]], WC = 0.78, FL = [0, 1, 0], FX = [0.8, 0.8, 0.72], Y1L = [0.45, -4.05, 4.5], XM2 = [0.45, -4.05, 4.5];   /* trois paires sur 23 : longueur (µm), centromère */
var U = {sp: 10, ov: 13, em: 16};
/* étapes : [début, titre, phrases, stade, ploïdie, ADN par cellule, cellules] */
var ET = {
  sp: [[0, "Spermatogonie : 2n, 2c", ["elle se divise par mitose depuis la puberté"], "Spermato\u00adgonie", "2n", "2c", "1"], [0.9, "Phase S : l'ADN est copié", ["2c → 4c, toujours 2n chromosomes"], "Phase S", "2n", "2c → 4c", "1"], [1.9, "Spermatocyte I : 2n, 4c", ["prophase I : les homologues s'apparient, crossing-over", "prophase I : crossing-over"], "Spermato\u00adcyte I", "2n", "4c", "1"], [3.2, "Méiose I : les paires se séparent", ["un homologue de chaque paire vers chaque pôle"], "Méiose I", "2n", "4c", "1"], [5.2, "2 spermatocytes II : n, 2c", ["chaque chromosome a encore ses 2 chromatides"], "Spermato\u00adcytes II", "n", "2c", "2"], [6, "Méiose II : les chromatides aussi", ["les chromatides sœurs se séparent"], "Méiose II", "n", "2c", "2"], [7.1, "4 spermatides : n, 1c", ["1 spermatocyte I a donné 4 cellules haploïdes", "4 cellules haploïdes"], "Spermatides", "n", "1c", "4"], [7.8, "Spermiogenèse", ["le noyau se condense, le flagelle pousse"], "Spermio\u00adgenèse", "n", "1c", "4"], [9.4, "4 spermatozoïdes : n, 1c", ["tous les quatre peuvent devenir fonctionnels", "quatre gamètes pour une cellule"], "Spermato\u00adzoïdes", "n", "1c", "4"]],
  ov: [[0, "Ovogonie : 2n, 2c", ["avant la naissance : elle se multiplie par mitose"], "Ovogonie", "2n", "2c", "1"], [0.7, "Phase S : l'ADN est copié", ["2c → 4c, toujours avant la naissance"], "Phase S", "2n", "2c → 4c", "1"], [1.5, "Ovocyte I : 2n, 4c", ["prophase I : crossing-over, avant la naissance"], "Ovocyte I", "2n", "4c", "1"], [2.3, "Bloqué en prophase I", ["depuis la vie fœtale, ≈ 35 µm : des années de pause", "depuis la vie fœtale, ≈ 35 µm"], "Ovocyte I (bloqué)", "2n", "4c", "1"], [3.9, "Il grossit : de 35 à 120 µm", ["dans les mois avant l'ovulation, toujours en prophase I", "dans les mois avant l'ovulation"], "Ovocyte I (croissance)", "2n", "4c", "1"], [5.4, "Méiose I : division très inégale", ["le 1^{er} globule polaire emporte n chromosomes"], "Méiose I", "2n", "4c", "1"], [7.7, "Ovocyte II bloqué : n, 2c", ["ovulé, il attend en métaphase II"], "Ovocyte II (métaphase II)", "n", "2c", "1 + 1 globule"], [9.4, "Fécondation : la méiose II finit", ["le spermatozoïde apporte n chromosomes, 1c"], "Méiose II", "n + n", "3c", "1 + 1 globule"], [10.8, "", null, "Ovule fécondé", "n + n", "2c", ""], [12.2, "Zygote : 2n, 2c", ["les deux pronoyaux n + n se rejoignent"], "Zygote (J0)", "2n", "2c", ""]],
  em: [[0, "J0 : zygote, 1 cellule", ["2n, 120 µm : la plus grosse cellule de l'embryon"], "J0 · zygote", "2n", "", "1"], [1, "J1 : 2 cellules", ["26 h : division sans croissance (segmentation)", "26 h : division sans croissance"], "J1 · segmentation", "2n", "", "2"], [2.3, "J2 : 4 cellules", ["44 h : chacune a 1/4 du volume du zygote", "44 h : 1/4 du volume chacune"], "J2 · segmentation", "2n", "", "4"], [3.6, "J3 : 8 cellules", ["68 h : elles vont se serrer (compaction)"], "J3 · segmentation", "2n", "", "8"], [4.85, "J4 : morula, 16 à 32 cellules", ["vers 92 h : une boule pleine, qui n'a pas grossi", "vers 92 h : l'embryon n'a pas grossi"], "J4 · morula", "2n", "", "16"], [5.65, "J4 : morula, 16 à 32 cellules", ["vers 92 h : une boule pleine, qui n'a pas grossi", "vers 92 h : l'embryon n'a pas grossi"], "J4 · morula", "2n", "", "32"], [6.925, "J5 : une cavité se creuse", ["du liquide entre : les cellules se rangent autour"], "J5 · cavitation", "2n", "", "64 à 100"], [8.9, "J5–J6 : blastocyste", ["une soixantaine de cellules à J5, une centaine à J6", "≈ 60 cellules à J5, ≈ 100 à J6"], "J5–J6 · blastocyste", "2n", "", "≈ 60 à 100"], [10.1, "J6 : il sort de la zone pellucide", ["éclosion, juste avant l'implantation"], "J6 · éclosion", "2n", "", "≈ 100"], [11.3, "J6–J7 : implantation", ["le trophoblaste s'accroche à l'endomètre"], "J6–J7 · implantation", "2n", "", "> 100"], [12.6, "Semaine 2 : disque à 2 feuillets", ["épiblaste et hypoblaste, entre deux cavités"], "Semaine 2 · disque didermique", "2n", "", "des milliers"], [14.3, "Semaine 3 : gastrulation", ["3 feuillets : ectoderme, mésoderme, endoderme"], "Semaine 3 · gastrulation", "2n", "", "des milliers"]] };
var TN = [[0.7, 1.3], [2, 2.6], [3.3, 3.9], [4.6, 5.1], [5.4, 5.9], [6.7, 7.15], [7.25, 7.7]], TJ = [[0, 0], [0.7, 0.95], [1.3, 1.08], [2, 1.7], [2.6, 1.83], [3.3, 2.7], [3.9, 2.83], [4.6, 3.35], [5.1, 3.6], [5.4, 3.7], [5.9, 3.83], [6.7, 4.6], [7.15, 4.95], [7.25, 5], [7.7, 5.3], [8.9, 5.6], [10.1, 6.1], [11.3, 6.6], [12.6, 7.6], [14.3, 8.6], [16, 9.4]];
SFA.sim({
  id:"ub-c08-gametogenese-embryon", ch:"c08", tag:"Embryologie",
  titre:"Gamétogenèse et premiers jours du développement",
  resume:"Une cellule donne quatre spermatozoïdes, une autre un seul ovule géant : suis les chromosomes, la quantité d'ADN, puis l'embryon jusqu'à la gastrulation.",
  but:"Choisis une filière et fais avancer le temps, avec le curseur ou en glissant sur le graphique : les chromosomes, la ploïdie, la quantité d'ADN et le nombre de cellules suivent. Fais tourner l'embryon à la souris.",
  aRetenir:"Spermatogenèse : 1 spermatocyte I → 4 spermatozoïdes. Ovogenèse : 1 ovocyte I → 1 ovule + 2 ou 3 globules polaires (selon que le 1<sup>er</sup> se divise ou non) ; l'ovocyte I est bloqué en prophase I jusqu'à l'ovulation, puis l'ovocyte II en métaphase II jusqu'à la fécondation. Segmentation : divisions rapides sans croissance (blastomères de plus en plus petits), morula vers J4, blastocyste vers J5, implantation vers J6–7, gastrulation en 3<sup>e</sup> semaine : ectoderme, mésoderme, endoderme.",
  piege:"L'ovule « achève » sa méiose II seulement à la fécondation : l'ovocyte II ovulé n'est pas un gamète mûr. Les jours donnés sont des ordres de grandeur (J0 = fécondation, développement humain) et le nombre de cellules après J5 n'est pas une puissance de 2 exacte.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), GE = {}, st = {T: 0, u: 0, yaw: 0.5, pit: 0.25, play: true, drag: null, al: 1};
    var mode = k.seg("Filière", [["sp", "Spermatogenèse"], ["ov", "Ovogenèse"], ["em", "Embryon précoce"]], "sp", function(){ stop(); st.u = 0; st.play = true; st.yaw = 0.05; st.pit = 0.25; }), av = k.slider("Avancement", 0, 100, 1, 0, "%", function(){ stop(); st.u = av.value / 100 * U[mode.value]; st.play = false; });
    var gp = k.toggle("Le 1<sup>er</sup> globule polaire se divise", false, function(){ stop(); if (st.u < 10.8){ st.play = true; } }), cgp = k.ctrl.lastElementChild;
    var bL = k.button("Lecture", function(){ var d = demo.on; stop(); if (d) st.play = false; else { st.play = !st.play; if (st.play && st.u > U[mode.value] - 0.05) st.u = 0; } }, true);
    var demo = D.demo(k, prep), ro = k.readouts(["Stade", "Ploïdie", "ADN par cellule", "Cellules"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); st.al = 1; } }
    function prep(){ gp.set(false); st.pit = 0.25; drive(0); }
    /* ---- démo ---- */
    var TA = 9.1, TB = 21.2, TF = 31.8, DT = [[0, "1 cellule : combien de gamètes ?", ["spermatogenèse : l'ADN est copié, puis 2 divisions"]], [1.6, "Méiose I : les paires se séparent", ["1 spermatocyte I → 2 spermatocytes II"]], [4.3, "Méiose II : les chromatides aussi", ["2 cellules → 4 spermatides"]], [7, "4 spermatozoïdes", ["chacun : n chromosomes, 1c d'ADN"], 1],
      [TA, "Et du côté de l'ovocyte ?", ["même départ : 2n, 4c, en prophase I"]], [10.7, "Des années de pause", ["bloqué en prophase I depuis la vie fœtale, ≈ 35 µm", "en prophase I depuis la vie fœtale, ≈ 35 µm"]], [12.4, "Il grossit : de 35 à 120 µm", ["dans les mois avant l'ovulation"]], [14.1, "Une division très inégale", ["le 1^{er} globule polaire emporte n chromosomes"]], [16.1, "Il attend le spermatozoïde", ["ovocyte II bloqué en métaphase II : n, 2c"]], [17.7, "Fécondation : la méiose II finit", ["un 2^{e} globule polaire sort à son tour"]], [19.2, "1 ovule, 2 globules polaires", ["une seule cellule garde presque tout le cytoplasme"], 1],
      [TB, "J0 à J3 : 1, 2, 4, 8 cellules", ["l'embryon ne grossit pas"]], [25.4, "J4 : morula, 16 à 32 cellules", ["une boule pleine, toujours de la même taille"]], [27.5, "J5 : une cavité se creuse", ["les cellules se rangent autour du liquide"]], [29.1, "J5–J6 : blastocyste", ["une soixantaine de cellules à J5, une centaine à J6", "≈ 60 cellules à J5, ≈ 100 à J6"], 1]];
    function drive(t){ if (t < TA){ mode.set("sp"); st.u = D.keys2(t, [[0, 0.75], [1.6, 2.5], [2.2, 3.4], [4.3, 5.2], [6.1, 7.1], [7, 9], [8, 10]]); } else if (t < TB){ mode.set("ov"); st.u = D.keys2(t, [[TA, 1.7], [10.4, 2.1], [11, 2.75], [12.4, 3.9], [13.8, 5.15], [14.1, 5.4], [16.1, 7.75], [16.4, 8], [17.7, 9.45], [19.2, 10.85], [20.7, 12.4], [TB, 13]]); } else { mode.set("em"); st.u = D.keys2(t, [[TB, 0.1], [21.9, 0.68], [22.3, 1.3], [23.1, 1.98], [23.5, 2.6], [24.3, 3.28], [24.7, 3.9], [25.15, 4.58], [25.4, 4.85], [25.8, 5.1], [26.3, 5.38], [26.8, 5.9], [27.3, 6.68], [27.5, 6.925], [27.9, 7.2], [29.1, 8.9], [TF, 9.8]]); st.yaw = 0.36 + (t - 22.7) * 0.22; }
      st.al = Math.min(D.u(t, 0, 0.25), t < TA ? 1 - D.u(t, TA - 0.25, TA) : t < TB ? Math.min(D.u(t, TA, TA + 0.25), 1 - D.u(t, TB - 0.25, TB)) : Math.min(D.u(t, TB, TB + 0.25), 1 - D.u(t, TF - 0.25, TF))); if (t < 0.02) st.al = 0.02; return t > TF; }
    D.ptr(c, V, function(ty, p){ var g = D.inBox(GE.plot, p, 8), s = mode.value === "em" && st.u < 11.6 && D.inBox(GE.sc, p); if (ty === "move"){ c.cv.style.cursor = g ? "ew-resize" : s ? "grab" : "default"; return; }
      if (ty === "down"){ if (g){ stop(); st.play = false; st.drag = {k: "g"}; } else if (s){ stop(); st.drag = {k: "r", x: p.x, y: p.y}; } }
      if (ty !== "up" && st.drag){ if (st.drag.k === "g") st.u = GE.inv(p.x); else { st.yaw += (p.x - st.drag.x) * 0.012; st.pit = D.clamp(st.pit - (p.y - st.drag.y) * 0.012, -1.4, 1.4); st.drag.x = p.x; st.drag.y = p.y; } } if (ty === "up") st.drag = null; });
    /* ---- quantité d'ADN (en c) dans la cellule suivie ---- */
    function adn(m, u){ if (m === "sp") return u < 1.9 ? 2 + 2 * D.u(u, 0.9, 1.9) : u < 5.05 ? 4 : u < 5.2 ? D.lerp(4, 2, D.u(u, 5.05, 5.2)) : u < 6.95 ? 2 : D.lerp(2, 1, D.u(u, 6.95, 7.1)); return u < 1.5 ? 2 + 2 * D.u(u, 0.7, 1.5) : u < 7.55 ? 4 : u < 7.7 ? D.lerp(4, 2, D.u(u, 7.55, 7.7)) : u < 9.3 ? 2 : u < 9.4 ? D.lerp(2, 3, D.u(u, 9.3, 9.4)) : u < 10.65 ? 3 : D.lerp(3, 2, D.u(u, 10.65, 10.8)); }
    function ncel(u){ var n = 1; TN.forEach(function(z, i){ if (u >= (z[0] + z[1]) / 2 - 1e-9) n = EMB.N[i + 1]; }); return n; }
    /* ---- chromosomes : chromatide (paire j, homologue h, sœur s), dans l'axe d'une division de pôles −x et +x (µm, centre de la plaque) ---- */
    function coul(j, h, s, co){ var a = h ? G.PA : G.MA, b = h ? G.MA : G.PA, g = (h ^ FL[j]) === 0; return co && (g ? s === 1 : s === 0) ? [[0, a], [FX[j], b]] : a; }
    function trait(ctx, z, k0){ G.tig(ctx, z.P.map(function(p){ return [p[0] * k0, p[1] * k0]; }), z.w * k0, z.c, {ce: z.ce, tex: z.w * k0 > 7 ? 1 : 0}); }
    function mid(j, x, y, lat, b, a){ var L = ZL[j][0], lp = L * ZL[j][1], dc = lp - L / 2; return G.mid({x: x - Math.sin(a) * dc, y: y + Math.cos(a) * dc, lp: lp, lq: L - lp, v: lat, b: b, a: a}); }
    function vec(A, B, e){ return A.map(function(v, i){ return D.lerp(v, B[i], e); }); }
    /* cadre du microscope : échelle graduée, à la bonne longueur */
    function barre(ctx, x, y, kk, ha, lim, dr){ var L = D.nice((lim || 62) / kk), bp = L * kk; if (bp > (lim || 62) * 1.35){ L /= 2; bp /= 2; } if (dr) x -= bp; D.line(ctx, [[x, y], [x + bp, y]], D.INK, 3); D.T(ctx, D.tr(L, 1) + " µm", dr ? x + bp : x, y - 13, {s: 13.5, w: 700, a: dr ? "right" : "left", halo: ha}); }
    /* ======== spermatogenèse ======== */
    function sperme(ctx, W, X0, Y, w, H, mob, u, ha){ var k0 = Math.min(13.4, (w - 12) / 26.4), cx = W / 2, cy = Y + H / 2 + 4, r = u < 1.9 ? D.lerp(6.35, 8, D.e(u, 0.5, 1.9)) : 8, u1 = D.e(u, 4.3, 5.2), u2 = D.e(u, 6.4, 7.1), r1 = 6.35, r2 = 5.04, x1 = 6.5, X, Yc = 5.25, i, j, h, s, T = st.T, sz = D.e(u, 7.8, 9.3), out = D.u(u, 7.9, 8.8);
      var con = D.u(u, 1.9, 2.8), dec = D.u(u, 7.05, 7.7), aI = D.e(u, 3.75, 4.75), aII = D.e(u, 6, 6.8), mv = D.e(u, 4.85, 5.6), CH = [], F = Math.min(D.u(u, 2.9, 3.4), 1 - D.u(u, 4.6, 4.95)), F2 = Math.min(D.u(u, 5.3, 5.7), 1 - D.u(u, 6.6, 6.95)), rN = r * 0.64, sync = u < 0.9 ? 0 : 1;
      X = D.lerp(x1, 5.55, u2); var pos = [[-X, -Yc], [-X, Yc], [X, -Yc], [X, Yc]];
      ctx.save(); ctx.translate(cx, cy);
      if (u < 5.2) G.cell(ctx, "cel", [-x1 * u1 * k0, 0, D.lerp(r, r1, u1) * k0], [x1 * u1 * k0, 0, D.lerp(r, r1, u1) * k0], D.lerp(4 * r, 0.1, Math.pow(u1, 0.45)) * k0, {T: T});
      else if (u < 7.1) [-1, 1].forEach(function(z){ G.cell(ctx, "cel", [z * X * k0, -Yc * u2 * k0, D.lerp(r1, r2, u2) * k0], [z * X * k0, Yc * u2 * k0, D.lerp(r1, r2, u2) * k0], D.lerp(4 * r1, 0.1, Math.pow(u2, 0.45)) * k0, {T: T + z}); });
      var kz = D.lerp(k0, Math.min(6.6, (w - 34) / 63), sz), Q = [0, 1, 2, 3].map(function(i){ return [D.lerp(pos[i][0] * k0, (w / 2 - 20 - 3 * kz) - (i % 2 ? 0 : 0) - [0, 26, 12, 34][i] * (w > 360 ? 1 : 0.55), sz), D.lerp(pos[i][1] * k0, (i - 1.5) * H * 0.215 - 18, sz)]; });
      if (u >= 7.1){ for (i = 0; i < 4; i++){ var q = Q[i], rc = D.lerp(r2, 2.2, D.e(u, 7.9, 8.8)) * k0; if (out < 1){ G.cell(ctx, "cel", [q[0], q[1], rc], null, 0, {T: T + i, al: 1 - D.u(out, 0.55, 1)}); G.noyau(ctx, q[0], q[1], D.lerp(r2 * 0.6 * k0, 2 * kz, D.e(u, 7.7, 8.5)), D.u(u, 7.1, 7.5) * (1 - D.u(out, 0.3, 0.7))); } if (out > 0.25) G.spz(ctx, q[0] + Math.sin(T * 1.3 + i * 2) * 4 * sz, q[1] + Math.sin(T * 0.9 + i) * 3, 0.05 * Math.sin(T * 1.1 + i), kz, {T: T, ph: i * 1.7, q: D.e(u, 8, 9.4), hd: D.lerp(1.7, 1, sz), al: D.u(out, 0.25, 0.7)}); } }
      G.noyau(ctx, 0, 0, rN * k0, 1 - D.u(u, 2.7, 3.1));
      /* chromatides */
      for (j = 0; j < 3; j++) for (h = 0; h < 2; h++) for (s = 0; s < 2; s++){ var g = (h ^ FL[j]) ? 1 : -1, sg = s ? 1 : -1, id = 2 * j + h, a0 = id * TAU / 6 + 0.4, P0 = G.pel(Math.cos(a0) * rN * 0.46, Math.sin(a0) * rN * 0.46, rN * 0.44, id + 1), nap = 0.12 * Math.sin(T * 1.6 + j * 2);
        if (s && u < 0.9) continue; if (s) P0 = P0.map(function(p){ return [p[0] + 0.28 * D.u(u, 0.9, 1.9), p[1] + 0.22 * D.u(u, 0.9, 1.9)]; });
        var E1 = [g * (1.22 + 0.5 * (1 - D.e(u, 2.9, 3.5)) * 0) , Y1L[j] + nap, sg * 0.56 * WC, sg * 0.2, 0], E2 = [g * 4.4, Y1L[j] * 0.92, sg * 0.54 * WC, sg * 0.1 - g * 0.6, 0], E3 = [g * X + XM2[j], 0, sg * 0.56 * WC, sg * 0.2, Math.PI / 2], E4 = [g * X + XM2[j] * D.lerp(0.72, 0.6, D.e(u, 6.4, 7)), sg * 3.9 + (u > 6.4 ? sg * (Yc - 3.9) * D.e(u, 6.4, 7.1) : 0), 0, -sg * D.lerp(0.85, 1.2, D.e(u, 6.4, 7)), Math.PI / 2], e = u < 4.8 ? vec(E1, E2, aI) : u < 6 ? vec(E2, E3, mv) : vec(E3, E4, aII), P = mid(j, e[0], e[1], e[2], e[3], e[4]), wv = 1;
        if (u < 2.8){ P = G.mix(P0, P, D.ease(con)); wv = D.lerp(0.3, 1, con); } if (dec > 0){ var cc = pos[(g > 0 ? 2 : 0) + s], P5 = G.pel(cc[0] + [0.9, -1, 0.2][j], cc[1] + [-0.7, -0.4, 1.1][j], 1.5, 20 + j + 5 * s + 11 * (g > 0 ? 1 : 0)); P = G.mix(P, P5, D.ease(dec)); wv = D.lerp(1, 0.34, dec); }
        CH.push({P: P, w: WC * wv, c: coul(j, h, s, u > 2.75), ce: con < 0.6 || dec > 0.4 ? null : ZL[j][1], g: g, sg: sg, j: j}); }
      function cen(z){ return z.P[z.P.length >> 1]; }
      if (F > 0) G.fus(ctx, [-D.lerp(6.7, 9, u1) * k0, 0], [D.lerp(6.7, 9, u1) * k0, 0], 5.2 * k0, CH.filter(function(z){ return z.sg === z.g; }).map(function(z){ var q = cen(z); return [z.g > 0 ? 1 : 0, (q[0] + z.g * 0.3) * k0, q[1] * k0]; }), {al: F, cen: 1, rc: 3.6});
      if (F2 > 0) [-1, 1].forEach(function(g){ var sp = D.lerp(5.1, 7.6, u2); G.fus(ctx, [g * X * k0, -sp * k0], [g * X * k0, sp * k0], 4.6 * k0, CH.filter(function(z){ return z.g === g; }).map(function(z){ var q = cen(z); return [z.sg > 0 ? 1 : 0, q[0] * k0, (q[1] + z.sg * 0.3) * k0]; }), {al: F2, cen: 1, rc: 3.2, n: 6}); });
      ctx.save(); ctx.globalAlpha *= 1 - D.u(u, 7.75, 8.2); CH.forEach(function(z){ trait(ctx, z, k0); }); ctx.restore();
      ctx.restore(); return u > 8.5 ? kz : k0; }
    /* ======== ovogenèse ======== */
    function ovule(ctx, W, X0, Y, w, H, mob, u, ha){ var T = st.T, k0 = Math.min(13.4, (w - 12) / 26.4), kO = mob ? 1.17 : Math.min(1.5, 1.17 + (w - 400) * 0.0045), z = D.e(u, 2.1, 2.7), zg = D.e(u, 3.9, 5.1), kk = Math.exp(D.lerp(Math.log(k0), Math.log(kO), z)), RO = D.lerp(D.lerp(8, 17.5, z), 60, zg) * (u < 1.5 ? D.lerp(0.8, 1, D.e(u, 0.4, 1.5)) : 1), RL = mob ? 68 : 92, kl = mob ? 5.5 : 7.2, mg = D.lerp(103, 88, D.e(u, 5.2, 5.8)) * kO + 9, ox = D.lerp(W / 2, X0 + mg, zg), oy = D.lerp(Y + H / 2 + 4, Y + H - mg, zg), lx = X0 + w - RL - 14, ly = Y + RL + 14, ph = Math.atan2(ly - oy, lx - ox), i, j, h, s, zp = D.e(u, 4.3, 5.1), dk = D.dk(ctx), nb = gp.value ? 2 : 1;
      var rP = 60 * kk; ctx.save();
      /* réserve de follicules primordiaux, à la même échelle : un seul va grossir */
      var plat = D.u(u, 2.25, 2.7) * (1 - D.u(zg, 0.05, 0.4)), rs = plat * (1 - D.u(zg, 0, 0.3)); function assise(x, y, R, al){ if (al <= 0.01) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; for (var q = 0; q < 11; q++){ var a = q / 11 * TAU + 0.3, rr = (R + 2.8) * kk; ctx.save(); ctx.translate(x + rr * Math.cos(a), y + rr * Math.sin(a)); ctx.rotate(a + Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, 0, 5.6 * kk, 2.3 * kk, 0, 0, TAU); ctx.fillStyle = dk ? "#5f7fae" : "#b9cbe4"; ctx.fill(); ctx.strokeStyle = dk ? "#8db0df" : "#7793b8"; ctx.lineWidth = 0.8; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 2.6 * kk, 1.1 * kk, 0, 0, TAU); ctx.fillStyle = dk ? "#b5a3e6" : "#8d74c0"; ctx.fill(); ctx.restore(); } ctx.restore(); }); }
      if (rs > 0.01){ ctx.save(); ctx.globalAlpha *= 0.5 * rs; [[-0.37, -0.33], [-0.14, -0.36], [-0.4, 0.02], [-0.2, -0.05], [-0.3, 0.28], [-0.05, 0.31], [0.19, 0.25], [0.21, -0.03], [0.4, 0.07]].forEach(function(q, n){ var x = X0 + w / 2 + q[0] * w + 1.5 * Math.sin(T * 0.5 + n), y = Y + H / 2 + q[1] * H + 1.5 * Math.cos(T * 0.4 + n * 2); assise(x, y, 17.5, 1); G.cell(ctx, "ovo", [x, y, 17.5 * kk], null, 0, {T: T + n, gr: 5, plat: 1}); G.noyau(ctx, x, y, 8.5 * kk, 1); }); ctx.restore(); }
      assise(ox, oy, RO, plat);
      /* cellules folliculaires, zone pellucide */
      var fo = zp * (1 - D.e(u, 5.2, 5.9)); if (fo > 0.01) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= fo; for (i = 0; i < 44; i++){ var a = i / 44 * TAU + 0.02 * Math.sin(T + i), rr = (RO + 34 + (i % 2) * 2) * kk; D.ball(ctx, ox + rr * Math.cos(a), oy + rr * Math.sin(a), 6 * kk, dk ? "#5f7fae" : "#b9cbe4", 1); D.disc(ctx, ox + rr * Math.cos(a), oy + rr * Math.sin(a), 2.4 * kk, dk ? "#b5a3e6" : "#8d74c0"); } ctx.restore(); });
      if (zp > 0) zone(ctx, ox, oy, (RO + 13) * kk, (RO + 28) * kk, zp);
      /* positions des globules polaires dans le repère du cortex : [x vers l'extérieur, y le long du bord, rayon] (µm) */
      var e1 = D.e(u, 6.75, 7.83), s1 = D.e(u, 7.7, 8.6), e2 = D.e(u, 10.05, 10.9), dv = nb === 2 ? D.e(u, 8.4, 9.2) : 0, PB = [];
      if (e1 > 0.02){ if (dv > 0) [-1, 1].forEach(function(q){ PB.push([D.lerp(-5, 6.4, e1), -14.5 * s1 + q * 4.7 * dv, D.lerp(6.6, 5.2, dv), 1]); }); else PB.push([D.lerp(-7, 6.4, e1), -14.5 * s1, 6.6, 1]); } if (e2 > 0.02) PB.push([D.lerp(-6, 5.6, e2), 0, 5.8, 2]);
      function loc(x, y){ var a = y / 66; return [(60 + x) * Math.cos(a) - 60, (60 + x) * Math.sin(a)]; }
      function corps(ctx, k1, lab){ var B = PB.map(function(b){ var q = loc(b[0], b[1]); return [q[0] * k1, q[1] * k1, b[2] * k1, b[3]]; }), vif = null; B.forEach(function(b){ if ((b[3] === 1 && e1 < 0.96) || (b[3] === 2 && e2 < 0.96)) vif = b; }); B.forEach(function(b){ if (b !== vif) G.cell(ctx, "ovo", b, null, 0, {T: T, gr: 5, plat: 1}); }); var e = vif && vif[3] === 1 ? e1 : e2; G.cell(ctx, "ovo", [-60 * k1, 0, 60 * k1], vif, D.lerp(5, 0.3, e) * k1, {T: T, gr: lab ? 0 : 22, plat: lab, lw: lab ? 2.4 : 0}); if (!lab) return; }
      if (u < 5.6 || PB.length === 0){ G.cell(ctx, "ovo", [ox, oy, RO * kk], null, 0, {T: T, gr: 22}); } else { ctx.save(); ctx.translate(ox, oy); ctx.rotate(ph); ctx.translate(60 * kk, 0); corps(ctx, kk, 0); ctx.restore(); }
      /* noyau et chromosomes avant la croissance, puis vésicule germinale */
      var rN = D.lerp(D.lerp(RO * 0.64, 8.5, z), 14, zg) * kk; G.noyau(ctx, ox, oy, rN, 1 - D.u(u, 5.3, 5.8));
      var con = D.u(u, 1.5, 2.3) * (1 - 0.35 * z); if (u < 5.8){ ctx.save(); ctx.globalAlpha *= 1 - D.u(u, 5.3, 5.8); for (j = 0; j < 3; j++) for (h = 0; h < 2; h++) for (s = 0; s < 2; s++){ if (s && u < 0.7) continue; var g = (h ^ FL[j]) ? 1 : -1, sg = s ? 1 : -1, id = 2 * j + h, a0 = id * TAU / 6 + 0.4, r0 = rN / k0, P0 = G.pel(Math.cos(a0) * r0 * 0.46, Math.sin(a0) * r0 * 0.46, r0 * 0.44, id + 1), sc = Math.min(1, r0 / 5.1); if (s) P0 = P0.map(function(p){ return [p[0] + 0.28 * D.u(u, 0.7, 1.5), p[1] + 0.22 * D.u(u, 0.7, 1.5)]; });
          var P1 = mid(j, g * 0.85, Y1L[j] + 0.1 * Math.sin(T * 1.6 + j * 2), sg * 0.5 * WC, sg * 0.24, 0).map(function(p){ return [p[0] * sc, p[1] * sc * 0.9]; }), P = G.mix(P0, P1, D.ease(con)); G.tig(ctx, P.map(function(p){ return [ox + p[0] * k0, oy + p[1] * k0]; }), WC * D.lerp(0.3, 0.95, con) * k0 * sc, coul(j, h, s, u > 2.1), {ce: con < 0.6 ? null : ZL[j][1], tex: 0}); } ctx.restore(); }
      /* fuseau vu à la loupe : pôles sur le rayon, un homologue (puis une chromatide) de chaque paire vers l'extérieur */
      function chro(ctx, k1){ var aI = D.e(u, 6.4, 7.2), mv = D.e(u, 7.5, 8.2), aII = D.e(u, 9.65, 10.35), dd = D.u(u, 10.75, 11.3), al = D.u(u, 5.6, 6.1), F = Math.min(D.u(u, 5.7, 6.2), 1 - D.u(u, 7.2, 7.6)), F2 = Math.min(D.u(u, 7.9, 8.4), 1 - D.u(u, 10.3, 10.7)), L = []; if (al <= 0) return;
        for (j = 0; j < 3; j++) for (h = 0; h < 2; h++) for (s = 0; s < 2; s++){ var g = (h ^ FL[j]) ? 1 : -1, sg = s ? 1 : -1, nap = 0.1 * Math.sin(T * 1.6 + j * 2), q1 = loc(D.lerp(-7, 6.4, e1), -14.5 * s1), yj = Y1L[j], E1 = [-7.4 + g * 1.22, yj + nap, sg * 0.56 * WC, sg * 0.2, 1], E2 = g > 0 ? [Math.max(-3.2, q1[0]) * 1, D.lerp(yj, yj * 0.62, e1) + q1[1], sg * 0.5 * WC, sg * 0.1 - 0.5 * (1 - e1), 1] : [-11.6, yj * 0.85, sg * 0.54 * WC, sg * 0.1 + 0.6, 1], e;
          if (g > 0){ e = vec(E1, E2, aI); if (dv > 0 && nb === 2){ e[1] += sg * 4.7 * dv; e[2] *= 1 - dv; } } else { var E3 = [-7.4, yj + nap, sg * 0.56 * WC, sg * 0.2, 1], q2 = loc(D.lerp(-6, 5.6, e2), 0), E4 = sg > 0 ? [Math.max(-3.4, q2[0]), yj * 0.6, 0, -0.5 * (1 - e2), 1] : [-11.4, yj * 0.8, 0, 0.6, 1]; e = u < 7.45 ? vec(E1, E2, aI) : u < 9.6 ? vec(E2, E3, mv) : vec(E3, E4, aII); }
          var P = mid(j, e[0], e[1], e[2], e[3], 0), wv = 1; if (dd > 0 && g < 0){ var out = sg > 0; P = G.mix(P, G.pel(out ? 5.6 : D.lerp(-11.4, -14, dd), (out ? 0 : 0) + [-1.4, 0.3, 1.6][j], out ? 1.7 : 2.6, 40 + j + 3 * s), D.ease(dd)); wv = D.lerp(1, 0.4, dd); }
          L.push({P: P, w: WC * wv, c: coul(j, h, s, 1), ce: dd > 0.4 && g < 0 ? null : ZL[j][1], g: g, sg: sg}); }
        function ce(z){ return z.P[z.P.length >> 1]; } ctx.save(); ctx.globalAlpha *= al;
        if (F > 0) G.fus(ctx, [-13.4 * k1, 0], [(-1.3 + Math.max(0, e1 * 4)) * k1, 0], 5 * k1, L.filter(function(z){ return z.sg === z.g; }).map(function(z){ var q = ce(z); return [z.g > 0 ? 1 : 0, (q[0] + z.g * 0.3) * k1, q[1] * k1]; }), {al: F, lw: 1});
        if (F2 > 0) G.fus(ctx, [-13.4 * k1, 0], [(-1.3 + e2 * 4) * k1, 0], 5 * k1, L.filter(function(z){ return z.g < 0; }).map(function(z){ var q = ce(z); return [z.sg > 0 ? 1 : 0, (q[0] + z.sg * 0.3) * k1, q[1] * k1]; }), {al: F2, lw: 1});
        L.forEach(function(z){ var a = z.g < 0 && z.sg < 0 ? 1 - D.u(u, 10.9, 11.3) : 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; trait(ctx, z, k1); ctx.restore(); }); ctx.restore(); }
      var lo = Math.min(D.e(u, 5.2, 5.7), 1 - D.e(u, 11.3, 11.8));
      if (u >= 5.6){ ctx.save(); ctx.translate(ox, oy); ctx.rotate(ph); ctx.translate(60 * kk, 0); chro(ctx, kk); ctx.restore(); }
      /* spermatozoïdes : le premier fusionne */
      if (u > 7.8 && u < 11.2){ var aS = [0.2, 0.29, 1.02, 1.3], vs; for (i = 0; i < 4; i++){ var a = aS[i], ar = D.e(u, 7.9 + i * 0.12, 9.3 + (i ? 0.5 : 0)), rd = i ? D.lerp(190, 91 + i, ar) : D.lerp(190, 59, ar), ent = i ? 0 : D.u(u, 9.3, 10), al = D.u(u, 7.8, 8.1) * (i ? 1 - D.u(u, 10.4, 11.1) : 1 - D.u(u, 9.6, 10.1)); if (al > 0) G.spz(ctx, ox + rd * kk * Math.cos(a), oy + rd * kk * Math.sin(a), a + Math.PI, kk, {T: T, ph: i * 2, al: al, hd: 1.35, amp: 1 - 0.5 * ent}); GE.sp0 = [ox + rd * kk * Math.cos(a), oy + rd * kk * Math.sin(a)]; }
      }
      /* pronoyaux : le mâle vient du spermatozoïde, le femelle du fuseau */
      if (u > 9.6){ var pm = D.e(u, 9.7, 11.2), pf = D.e(u, 10.8, 11.6), mi = D.e(u, 11, 12.3), am = 0.2, M0 = [ox + 50 * kk * Math.cos(am), oy + 50 * kk * Math.sin(am)], F0 = [ox + 46 * kk * Math.cos(ph), oy + 46 * kk * Math.sin(ph)], fu = D.e(u, 12.3, 13) * 0.25; [[M0, pm, G.PA, 1], [F0, pf, G.MA, -1]].forEach(function(q, n){ var x = D.lerp(q[0][0], ox + q[3] * (12.5 - fu * 8) * kk * Math.cos(0.5), mi), y = D.lerp(q[0][1], oy + q[3] * (12.5 - fu * 8) * kk * Math.sin(0.5), mi), r = D.lerp(3, 12, q[1]) * kk; if (q[1] <= 0) return; G.noyau(ctx, x, y, r, q[1]); if (q[1] > 0.5) for (j = 0; j < 3; j++) G.tig(ctx, G.pel(x + [-0.3, 0.35, 0][j] * r, y + [-0.3, -0.1, 0.4][j] * r, r * 0.42, 60 + j + 7 * n), Math.max(1.3, 0.9 * kk), n ? coul(j, FL[j], 0, 1) : G.TR, {al: D.u(q[1], 0.5, 1), tex: 0}); }); }
      /* loupe */
      if (lo > 0){ var cxm = ox + 58 * kk * Math.cos(ph), cym = oy + 58 * kk * Math.sin(ph), rm = RL / kl * kk, dl = Math.hypot(lx - cxm, ly - cym), an = Math.acos(D.clamp((RL - rm) / dl, -1, 1)); ctx.save(); ctx.globalAlpha *= lo; D.raw(ctx, function(){ var col = dk ? "#8a97aa" : "#5f6b7a"; ctx.strokeStyle = col; ctx.lineWidth = 1.3; [1, -1].forEach(function(q){ var a = ph + q * an; ctx.beginPath(); ctx.moveTo(cxm + rm * Math.cos(a), cym + rm * Math.sin(a)); ctx.lineTo(lx + RL * Math.cos(a), ly + RL * Math.sin(a)); ctx.stroke(); }); ctx.beginPath(); ctx.arc(cxm, cym, rm, 0, TAU); ctx.stroke();
            ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, RL, 0, TAU); ctx.fillStyle = dk ? "#101b2d" : "#fdfefe"; ctx.fill(); ctx.clip(); ctx.translate(lx, ly); ctx.rotate(ph); ctx.translate(2 * kl, 0); ctx.save(); ctx.translate(-60 * kl, 0); zone(ctx, 0, 0, 73 * kl, 88 * kl, 1); ctx.restore(); corps(ctx, kl, 1); chro(ctx, kl); ctx.restore(); ctx.beginPath(); ctx.arc(lx, ly, RL, 0, TAU); ctx.strokeStyle = dk ? "#b9c6da" : "#3a4a62"; ctx.lineWidth = 3; ctx.stroke(); }); ctx.restore(); }
      ctx.restore();
      /* textes */
      var s0 = mob ? 13.5 : 14.5; if (u > 2.6 && u < 3.95){ ctx.save(); ctx.globalAlpha *= D.u(u, 2.6, 2.9) * (1 - D.u(u, 3.75, 3.95)); D.T(ctx, "follicules en réserve", X0 + 14, Y + H - 16, {s: s0, w: 700, a: "left", c: D.MUT, halo: ha}); var tx = X0 + w - 14; D.raw(ctx, function(){ var cc = dk ? "#ffab5e" : "#a85a00"; D.rr(ctx, tx - 26, Y + 16, 9, 26, 2.5); ctx.fillStyle = cc; ctx.fill(); D.rr(ctx, tx - 11, Y + 16, 9, 26, 2.5); ctx.fill(); }); D.T(ctx, "en pause", tx - 36, Y + 29, {s: mob ? 15 : 17, w: 800, a: "right", c: D.OTX, halo: ha}); D.T(ctx, "ovulation entre", tx, Y + 58, {s: s0, w: 700, a: "right", halo: ha}); D.T(ctx, "12 et 50 ans environ", tx, Y + 76, {s: s0, w: 700, a: "right", halo: ha}); ctx.restore(); }
      if (lo > 0.6){ ctx.save(); ctx.globalAlpha *= D.u(lo, 0.6, 1); var ly2 = ly + RL + 16, lab = u < 6.4 ? "métaphase I" : u < 7.7 ? mob ? "1^{er} globule" : "1^{er} globule polaire" : u < 9.4 ? "métaphase II" : mob ? "2^{e} globule" : "2^{e} globule polaire"; D.T(ctx, lab, X0 + w - 14, ly2, {s: s0, w: 800, a: "right", halo: ha}); ctx.restore(); }
      if (u > 11.8){ var nn = 1 + nb; D.T(ctx, nn + " globules", X0 + w - 14, Y + 26, {s: mob ? 15 : 16, w: 800, a: "right", c: D.OTX, halo: ha}); D.T(ctx, "polaires", X0 + w - 14, Y + 45, {s: mob ? 15 : 16, w: 800, a: "right", c: D.OTX, halo: ha}); D.line(ctx, [[X0 + w - 14 - (mob ? 78 : 84), Y + 34], [ox + 78 * kk * Math.cos(ph - 0.08), oy + 78 * kk * Math.sin(ph - 0.08) - 4]], D.OTX, 1.4); if (mob) D.T(ctx, "2 pronoyaux", X0 + w - 14, Y + H - 48, {s: 14, w: 800, a: "right", halo: ha}); else D.T(ctx, "2 pronoyaux : n + n", X0 + w - 14, Y + H - 60, {s: 14.5, w: 800, a: "right", halo: ha}); }
      return kk; }
    function zone(ctx, x, y, r0, r1, al){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.beginPath(); ctx.arc(x, y, r1, 0, TAU); ctx.arc(x, y, r0, 0, TAU, true); ctx.closePath(); ctx.fillStyle = D.rad(ctx, x, y, r0, r1, dk ? [[0, "rgba(205,190,150,.5)"], [0.5, "rgba(205,190,150,.3)"], [1, "rgba(205,190,150,.55)"]] : [[0, "rgba(214,196,150,.75)"], [0.5, "rgba(232,221,190,.55)"], [1, "rgba(206,188,142,.8)"]]); ctx.fill(); ctx.strokeStyle = dk ? "rgba(222,205,160,.75)" : "rgba(150,128,78,.75)"; ctx.lineWidth = 1.2; [r0, r1].forEach(function(r){ ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); }); ctx.restore(); }); }
    /* ======== embryon : cellules en volume, calculées point par point (ellipsoïdes, profondeur, noyaux vus par transparence) ======== */
    var BUF = null, KEY = "", CC = {b: [201, 214, 235], t: [118, 186, 180], i: [172, 145, 226], n: [122, 96, 178]};
    function cellules(u){ var g = 0, e = 0, L = [], i, N; TN.forEach(function(z, m){ if (u >= z[0]){ g = m; e = D.e(u, z[0], z[1]); } }); var fr = u < TN[0][0]; if (fr){ g = 0; e = 0; } N = e > 0 ? EMB.N[g + 1] : EMB.N[g]; var A = EMB.P[g], B = EMB.P[g + 1], R0 = EMB.R[g], R1 = EMB.R[g + 1], cav = D.e(u, 7.7, 8.8);
      for (i = 0; i < N; i++){ var p = e > 0 ? (EMB.N[g + 1] === 2 * EMB.N[g] ? i >> 1 : i < 72 ? i >> 1 : i - 36) : i, q = [0, 1, 2].map(function(m){ return e > 0 ? D.lerp(A[3 * p + m], B[3 * i + m], e) : A[3 * p + m]; }), a = e > 0 ? D.lerp(R0, R1, e) : R0, b = a, n = [0, 0, 1], col = CC.b, l; if (g === 0 && e > 0){ b = D.lerp(60, 37, e); a = D.lerp(60, 54, e); l = Math.hypot(q[0], q[1], q[2]) || 1; n = [q[0] / l, q[1] / l, q[2] / l]; } if (g === 1){ b = D.lerp(37, 41.1, e); a = D.lerp(54, 41.1, e); l = Math.hypot(A[3 * p], A[3 * p + 1], A[3 * p + 2]); n = [A[3 * p] / l, A[3 * p + 1] / l, A[3 * p + 2] / l]; }
        if (N === 100 && u > 7.7){ var te = EMB.K[i] === "0", Bq = [EMB.B[3 * i], EMB.B[3 * i + 1], EMB.B[3 * i + 2]]; q = vec(q, Bq, cav); if (te){ l = Math.hypot(Bq[0], Bq[1], Bq[2]); n = [Bq[0] / l, Bq[1] / l, Bq[2] / l]; a = D.lerp(R1, EMB.a, cav); b = D.lerp(R1, EMB.b, cav); } else a = b = D.lerp(R1, EMB.ri, cav); col = [0, 1, 2].map(function(m){ return D.lerp(CC.b[m], CC[te ? "t" : "i"][m], cav); }); q.te = te ? 1 : 0; } L.push({q: q, a: a, b: b, n: n, c: col, te: q.te || 0}); } return L; }
    function volume(ctx, x, y, kk, u, yaw, pit, roll){ var cut = D.e(u, 7.8, 8.7), res = D.clamp(ctx.getTransform().a * 1.2, 1.4, 1.6), R = 96, n = Math.ceil(2 * R * kk * res), key = [u.toFixed(3), yaw.toFixed(3), pit.toFixed(3), roll.toFixed(3), n].join("|"); if (!BUF || BUF.n !== n){ var q = document.createElement("canvas"); q.width = q.height = n; BUF = {n: n, cv: q, x: q.getContext("2d"), Z: new Float32Array(n * n), I: new Int16Array(n * n)}; BUF.im = BUF.x.createImageData(n, n); KEY = ""; }
      if (key !== KEY){ KEY = key; var Z = BUF.Z, I = BUF.I, d = BUF.im.data, s = kk * res, L = cellules(u), zc = D.lerp(110, 12, cut), cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), cr = Math.cos(roll), sr = Math.sin(roll), M = []; Z.fill(-1e6); I.fill(-1);
        function rot(v){ var X = v[0] * cr - v[1] * sr, Y = v[0] * sr + v[1] * cr, W = v[2], X2 = X * cy + W * sy, W2 = -X * sy + W * cy; return [X2, Y * cp - W2 * sp, Y * sp + W2 * cp]; }
        L.forEach(function(o){ var p = rot(o.q), nn = rot(o.n), f = o.te ? D.clamp((zc + 16 - p[2]) / 16, 0, 1) : 1; if (f <= 0.02) return; M.push([p, nn, o.a * f, o.b * f, o.c]); });
        M.forEach(function(o, m){ var p = o[0], v = o[1], ia = 1 / (o[2] * o[2]), ka = 1 / (o[3] * o[3]) - ia, A = ia + ka * v[2] * v[2], cx = (p[0] + R) * s, cyy = (p[1] + R) * s, ra = Math.max(o[2], o[3]) * s, x0 = Math.max(0, Math.floor(cx - ra)), x1 = Math.min(n - 1, Math.ceil(cx + ra)), y0 = Math.max(0, Math.floor(cyy - ra)), y1 = Math.min(n - 1, Math.ceil(cyy + ra)); for (var py = y0; py <= y1; py++){ var dy = (py - cyy) / s; for (var px = x0; px <= x1; px++){ var dx = (px - cx) / s, t = dx * v[0] + dy * v[1], B = ka * t * v[2], C = (dx * dx + dy * dy) * ia + ka * t * t - 1, De = B * B - A * C; if (De <= 0) continue; var z = p[2] + (-B + Math.sqrt(De)) / A, id = py * n + px; if (z > Z[id]){ Z[id] = z; I[id] = m; } } } });
        for (var py = 0; py < n; py++) for (var px = 0; px < n; px++){ var id = py * n + px, i4 = id * 4, m = I[id]; if (m < 0){ d[i4 + 3] = 0; continue; } var o = M[m], p = o[0], v = o[1], ia = 1 / (o[2] * o[2]), ka = 1 / (o[3] * o[3]) - ia, dx = px / s - R - p[0], dy = py / s - R - p[1], dz = Z[id] - p[2], t = dx * v[0] + dy * v[1] + dz * v[2], nx = dx * ia + ka * t * v[0], ny = dy * ia + ka * t * v[1], nz = dz * ia + ka * t * v[2], l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; nx /= l; ny /= l; nz /= l;
          var li = 0.7 + 0.36 * Math.max(0, -0.46 * nx - 0.58 * ny + 0.67 * nz), g = 0, lim = 0, k4, a; for (k4 = 0; k4 < 4; k4++){ var qx = px + (k4 === 0 ? 1 : k4 === 1 ? -1 : 0), qy = py + (k4 === 2 ? 1 : k4 === 3 ? -1 : 0); if (qx < 0 || qy < 0 || qx >= n || qy >= n || I[a = qy * n + qx] < 0){ lim++; continue; } if (I[a] !== m && Z[id] <= Z[a]) g = 1; }
          li *= lim ? 0.7 : g ? 0.66 : 1; var ce = o[4], rn = Math.min(o[2], o[3]) * (o[3] < o[2] * 0.6 ? 0.8 : 0.42), rw = o[3] < o[2] * 0.6 ? o[2] * 0.42 : rn, tt = o[3] < o[2] * 0.6 ? Math.max(0, 1 - (dx * dx + dy * dy + dz * dz - t * t) / (rw * rw)) : Math.max(0, 1 - (dx * dx + dy * dy) / (rn * rn)), w = tt > 0 ? 0.62 * Math.min(1, tt * 3.2) : 0, fo = Z[id] < 0 ? Math.min(0.42, -Z[id] / 190) * cut : 0, sl = li > 1 ? (li - 1) * 150 : 0; for (a = 0; a < 3; a++){ var vv = (ce[a] * (1 - w) + CC.n[a] * w) * li + sl; vv = vv * (1 - fo) + (a === 0 ? 74 : a === 1 ? 108 : 140) * fo; d[i4 + a] = vv > 255 ? 255 : vv; } d[i4 + 3] = lim > 1 ? 105 : lim ? 185 : 255; }
        BUF.x.putImageData(BUF.im, 0, 0); }
      ctx.drawImage(BUF.cv, x - R * kk, y - R * kk, 2 * R * kk, 2 * R * kk); }
    function embryon(ctx, W, X0, Y, w, H, mob, u, ha){ var T = st.T, kk = Math.min(1.58, (w - 26) / 186), cx = W / 2, cy = Y + H / 2, dk = D.dk(ctx), ecl = D.e(u, 10.1, 11.1), imp = D.e(u, 11.2, 12.2), fin = D.e(u, 12.45, 12.8), i, s0 = mob ? 13.5 : 14.5;
      if (fin < 1){ ctx.save(); ctx.globalAlpha *= 1 - fin; var ex = D.e(u, 7.9, 8.8), ri = D.lerp(74, 85, ex), ro2 = Math.cbrt(88 * 88 * 88 - 74 * 74 * 74 + ri * ri * ri), en = D.e(u, 10.5, 11.5), yE = Y + H - 74 * kk * 0.62 * en, k2 = kk * D.lerp(1, 0.86, ecl), oy = cy + D.lerp(0, yE - 82 * k2 + 14 * k2 * imp - cy, D.e(u, 10.4, 11.6)), roll = D.lerp(2.5, 0, D.e(u, 10.2, 11.4));
        if (en > 0) endometre(ctx, X0, yE, w, Y + H, kk, cx, imp, en, T);
        if (ecl < 1){ ctx.save(); ctx.globalAlpha *= 1 - D.u(ecl, 0.5, 1); zone(ctx, cx - ecl * 40, cy - ecl * 50, ri * kk, ro2 * kk, 1); ctx.restore(); }
        if (u < 0.75){ /* zygote : pronoyaux qui s'effacent avant la première division */ G.cell(ctx, "ovo", [cx, cy, 60 * kk], null, 0, {T: T, gr: 24, al: 1 - D.u(u, 0.6, 0.75)}); var ap = 1 - D.u(u, 0.35, 0.6); [-1, 1].forEach(function(q){ G.noyau(ctx, cx + q * 9 * kk * 0.88, cy + q * 9 * kk * 0.48, 12 * kk, ap); }); }
        if (u > 0.6){ ctx.save(); ctx.globalAlpha *= D.u(u, 0.6, 0.75); volume(ctx, cx, oy, k2, u, st.yaw, st.pit * (1 - ecl), roll); ctx.restore(); }
        if (u > 1 && u < 10.3) [[-0.9, 6.6], [-0.7, 5.8]].forEach(function(b, i){ G.cell(ctx, "glo", [cx + 67 * kk * Math.cos(b[0]) * ri / 74, cy + 67 * kk * Math.sin(b[0]) * ri / 74, b[1] * kk], null, 0, {gr: 0, plat: 1, al: 1 - D.u(u, 7, 8)}); });
        /* repères du blastocyste */
        if (u > 8.7 && u < 11.4){ ctx.save(); ctx.globalAlpha *= D.u(u, 8.7, 9) * (1 - D.u(u, 11, 11.4)); var Yb = Y + 18, Yc = Y + H - 16; if (u < 10.1){ (mob ? ["bouton"] : ["bouton", "embryonnaire"]).forEach(function(z, i){ D.T(ctx, z, X0 + 14, Yb + 17 * i, {s: s0, w: 800, a: "left", c: "#6b4cb3", halo: ha}); }); D.T(ctx, "trophoblaste", X0 + w - 14, Yb, {s: s0, w: 800, a: "right", c: "#1f7d70", halo: ha}); D.T(ctx, "cavité", X0 + w - 14, Yc, {s: s0, w: 800, a: "right", c: D.MUT, halo: ha}); } ctx.restore(); }
        if (u < 7.4 && u > 0.05) D.T(ctx, "zone pellucide", X0 + w - 14, Y + H - 18, {s: s0, w: 700, a: "right", c: "#8a6d2c", halo: ha}); if (u > 11.3 && u < 12.5) D.T(ctx, "endomètre", X0 + w - 14, Y + H - 16, {s: s0, w: 800, a: "right", c: "#9b4a45", halo: ha}); ctx.restore(); }
      if (fin > 0){ ctx.save(); ctx.globalAlpha *= fin; var z3 = D.e(u, 14, 14.6); if (z3 < 1){ ctx.save(); ctx.globalAlpha *= 1 - z3; didermique(ctx, cx, cy, X0, Y, w, H, mob, ha, T, s0); ctx.restore(); } if (z3 > 0){ ctx.save(); ctx.globalAlpha *= z3; gastrula(ctx, cx, cy, X0, Y, w, H, mob, ha, T, D.u(u, 14.4, 16), s0); ctx.restore(); } ctx.restore(); return D.lerp(0.98, 2.9, z3); }
      return kk; }
    /* une cellule en coupe : rectangle arrondi, noyau */
    function cc(ctx, x, y, w, h, a, col, dk){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); D.rr(ctx, -w / 2, -h / 2, w, h, Math.min(w, h) * 0.38); var c0 = dk ? D.shade(col, -0.18) : col; ctx.fillStyle = D.lin(ctx, 0, -h / 2, 0, h / 2, [[0, D.shade(c0, 0.38)], [1, D.shade(c0, 0.02)]]); ctx.fill(); ctx.strokeStyle = D.shade(col, -0.38); ctx.lineWidth = 1.1; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, h * 0.06, w * 0.24, Math.min(h * 0.26, w * 0.42), 0, 0, TAU); ctx.fillStyle = D.shade(col, -0.45); ctx.fill(); ctx.restore(); }
    function endometre(ctx, X0, y, w, yb, kk, cx, imp, al, T){ var dk = D.dk(ctx), cw = 11 * kk, n = Math.ceil(w / cw), i; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = dk ? "#4a2f3a" : "#f3d9d3"; ctx.fillRect(X0, y + 10 * kk, w, yb - y); var r = D.rng(5); for (i = 0; i < 46; i++){ var sx = X0 + r() * w, sy = y + (26 + r() * 60) * kk; if (sy < yb + 6) D.disc(ctx, sx, sy, 2.7 * kk, dk ? "#7d5566" : "#d79f98"); } for (i = 0; i < n; i++){ var x = X0 + (i + 0.5) * cw, d = Math.abs(x - cx) / kk, cr = imp * D.clamp(1 - (d - 26) / 14, 0, 1); if (cr > 0.95) continue; cc(ctx, x + (x < cx ? -1 : 1) * cr * 6, y + 10 * kk + cr * 5, cw * 0.96, 21 * kk * (1 - cr * 0.7), 0, "#e19a90", dk); } ctx.restore(); }); }
    /* semaine 2 : coupe du disque didermique, amnios en haut (échelle 0,98 px par µm environ) */
    function didermique(ctx, cx, cy, X0, Y, w, H, mob, ha, T, s0){ var dk = D.dk(ctx), k = 0.98, i, n = 15, R = 136 * k, cyy = cy - 4; D.raw(ctx, function(){ var j; ctx.fillStyle = dk ? "#3c2832" : "#f6e3de"; ctx.fillRect(X0, Y, w, H); ctx.beginPath(); for (i = 0; i <= 90; i++){ var a = i / 90 * TAU, r = R + 9 + 5 * Math.sin(7 * a + T * 0.3) + 3.4 * Math.sin(13 * a + 1); ctx.lineTo(cx + r * Math.cos(a) * 1.02, cyy + r * Math.sin(a)); } ctx.closePath(); ctx.fillStyle = dk ? "#2b5650" : "#a9d3cc"; ctx.fill(); D.disc(ctx, cx, cyy, R - 8, dk ? "#22394c" : "#e4edf5"); n = 58; for (i = 0; i < n; i++){ var b = i / n * TAU; cc(ctx, cx + (R - 6) * Math.cos(b), cyy + (R - 6) * Math.sin(b), 13.4, 12, b + Math.PI / 2, "#5fae9f", dk); }
        var dw = 100 * k, yd = cyy - 22; ctx.beginPath(); ctx.ellipse(cx, yd - 8, dw, 62, 0, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = dk ? "#1c4260" : "#cfe6f8"; ctx.fill(); ctx.strokeStyle = "#7f8fd0"; ctx.lineWidth = 3; ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx, yd + 18, dw, 92, 0, 0, Math.PI); ctx.closePath(); ctx.fillStyle = dk ? "#4b4526" : "#fbf0c9"; ctx.fill(); ctx.strokeStyle = "#c2a23e"; ctx.stroke(); var m = 14; for (i = 0; i < m; i++){ var x = cx - dw + (i + 0.5) * 2 * dw / m, o = 0.8 * Math.sin(T * 1.2 + i); cc(ctx, x, yd + o * 0.4, 2 * dw / m - 0.8, 25, 0, "#a58be0", dk); } for (i = 0; i < m + 1; i++) cc(ctx, cx - dw + i * 2 * dw / m, yd + 19 + 0.4 * Math.sin(T * 1.2 + i * 2), 2 * dw / m - 0.8, 11, 0, "#d8b74e", dk); });
      D.T(ctx, D.pick(ctx, ["cavité amniotique", "amnios"], s0, 800, 150), cx, cyy - 56, {s: s0, w: 800, c: D.BLUE}); D.T(ctx, "vésicule vitelline", cx, cyy + 44, {s: s0, w: 800, c: "#7d6413"}); [["trophoblaste", X0 + w - 14, Y + 20, "right", "#1f7d70"], ["épiblaste", X0 + 14, Y + H - 16, "left", "#6b4cb3"], ["hypoblaste", X0 + w - 14, Y + H - 16, "right", "#7d6413"]].forEach(function(z){ D.T(ctx, z[0], z[1], z[2], {s: s0, w: 800, a: z[3], c: z[4], halo: ha}); }); }
    /* semaine 3 : des cellules de l'épiblaste plongent par la ligne primitive et s'étalent */
    function gastrula(ctx, cx, cy, X0, Y, w, H, mob, ha, T, g, s0){ var dk = D.dk(ctx), k = 2.9, cw = 11 * k, yE = Y + 96, yM = Y + 172, yN = Y + 232, HX = w / 2 + cw, i, sd, F = D.lerp(0.25, 1, D.ease(g)) * HX; function yh(x){ return yE + 26 * Math.exp(-x * x / (0.9 * cw * cw * 2)); }
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#1a3a55" : "#e2f0fb"; ctx.fillRect(X0, Y, w, yE - Y); ctx.fillStyle = dk ? "#1d2a40" : "#f2f5f9"; ctx.fillRect(X0, yE, w, yN - yE); ctx.fillStyle = dk ? "#443f24" : "#fcf4d8"; ctx.fillRect(X0, yN, w, Y + H - yN);
        var n = Math.ceil(HX / cw) + 1, v = T * 7; for (i = -n; i <= n; i++){ var x = i * cw; cc(ctx, cx + x, yN + 1.4 * Math.sin(T + i), cw * 0.97, 17, 0, Math.abs(x) < F * 0.8 ? "#e3b93c" : "#c9bf95", dk); }
        [-1, 1].forEach(function(sd){ var m = Math.ceil(HX / (cw * 0.92)), i; for (i = 0; i <= m; i++){ var x = ((i * cw * 0.92 + v * 1.1) % (m * cw * 0.92 + cw)); if (x > F) continue; var b = D.clamp(x / (cw * 1.1), 0, 1), y = D.lerp(yE + 46, yM + 7 * Math.sin(i * 2.1), D.ease(b)); cc(ctx, cx + sd * x, y, D.lerp(17, 25, b), D.lerp(30, 21, b), sd * D.lerp(0, 0.35 + 0.3 * Math.sin(i * 1.7), b), "#d8564a", dk); } });
        [-1, 1].forEach(function(sd){ var m = Math.ceil(HX / cw), i; for (i = 0; i <= m; i++){ var x = (((i + 1) * cw - v) % ((m + 1) * cw) + (m + 1) * cw) % ((m + 1) * cw), y = yh(x), a = Math.atan2(yh(x + 2) - yh(x - 2), 4) * sd; if (x < cw * 0.42) cc(ctx, cx + sd * x * 0.6, y + 6, cw * 0.62, 50, sd * -0.12, "#6f63c9", dk); else cc(ctx, cx + sd * x, y, cw * 0.97, 46, a * 0.8, "#3f7fd0", dk); } }); });
      D.T(ctx, "ligne primitive", cx, Y + 24, {s: mob ? 14.5 : 15.5, w: 800, halo: ha}); D.line(ctx, [[cx, Y + 36], [cx, yE - 16]], D.INK, 1.6); D.line(ctx, [[cx - 5, yE - 23], [cx, yE - 15], [cx + 5, yE - 23]], D.INK, 1.6);
      [["ectoderme", yE - 34, "#1f5fae"], ["mésoderme", yM + 27, "#b0362b"], ["endoderme", yN + 25, "#7d6413"]].forEach(function(z, i){ D.T(ctx, z[0], X0 + w - 14, z[1], {s: s0 + 0.5, w: 800, a: "right", c: z[2], halo: ha}); }); }
    /* ---- rendu ---- */
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, m = mode.value, u = st.u, X0 = 10, w = W - 20, Y1 = 90, H1 = 322, Y2 = 420, H2 = 190, ha = D.halo(ctx), E = ET[m][0], i, big, sm, kk, nb = gp.value ? 3 : 2; ET[m].forEach(function(z){ if (u >= z[0] - 1e-6) E = z; }); cgp.style.display = m === "ov" ? "" : "none";
      if (!demo.on || Math.abs(av.value - u / U[m] * 100) > 0.4) av.set(u / U[m] * 100); var tL = demo.on || st.play && u < U[m] - 0.01 ? "Pause" : "Lecture"; if (bL.textContent !== tL) bL.textContent = tL;
      if (demo.on){ var H = D.at(demo.t, DT); big = [[H[1], H[3] ? D.GREEN : D.INK]]; sm = H[2]; } else { big = m === "ov" && u >= 10.8 && u < 12.2 ? "1 ovule, " + nb + " globules polaires" : E[1]; sm = E[2] || [gp.value ? "le 1^{er} globule s'est divisé : 3 en tout" : "un seul gamète, qui garde presque tout le cytoplasme", gp.value ? "le 1^{er} globule s'est divisé" : "un seul gamète, très gros"]; }
      D.head(ctx, W, big, sm, null); D.card(ctx, X0, Y1, w, H1); D.card(ctx, X0, Y2, w, H2); GE.sc = [X0, Y1, X0 + w, Y1 + H1];
      D.clip(ctx, X0 + 1, Y1 + 1, w - 2, H1 - 2, 11, function(){ ctx.save(); ctx.globalAlpha *= st.al; kk = m === "sp" ? sperme(ctx, W, X0, Y1, w, H1, mob, u, ha) : m === "ov" ? ovule(ctx, W, X0, Y1, w, H1, mob, u, ha) : embryon(ctx, W, X0, Y1, w, H1, mob, u, ha); var dr = m === "ov" && u > 2.1; barre(ctx, dr ? W - 24 : 24, m === "em" && u > 10.25 ? Y1 + 42 : Y1 + H1 - 14, kk, ha, m === "sp" ? 62 : dr ? 36 : 50, dr); if (m !== "em" && u < 7.6 && !(m === "ov" && u > 2.1)) D.T(ctx, "3 paires sur 23", W - 24, Y1 + H1 - 16, {s: 13, w: 700, a: "right", c: D.MUT, halo: ha}); ctx.restore(); });
      if (m === "em") gN(ctx, W, Y2, H2, mob, u, ha); else gA(ctx, W, Y2, H2, mob, m, u, ha); V.end();
      var a = adn(m, u), J = E[6] || "1 + " + nb + " globules"; if (m === "ov" && gp.value && u >= 8.8 && u < 10.8) J = "1 + 2 globules"; ro.set(0, E[3]); ro.set(1, E[4]); ro.set(2, m === "em" ? "2c (4c avant division)" : E[5]); ro.set(3, J);
      nt(m === "sp" ? "Tailles à l'échelle de la barre : le volume se partage en deux à chaque division. Trois paires de chromosomes sont dessinées sur 23, colorées selon leur origine (rouge : maternelle, bleu : paternelle), avec un échange par paire. Les quatre spermatides restent reliées par de petits ponts, non dessinés." : m === "ov" ? "Tailles à l'échelle de la barre ; fuseau et chromosomes agrandis dans la loupe, trois paires dessinées sur 23 ; en vert, les chromosomes du spermatozoïde. L'ovocyte mesure environ 35 µm pendant la pause, 120 µm à l'ovulation. À la fécondation, l'ovocyte II (2c) reçoit le spermatozoïde (1c) : 3c, jusqu'au départ du 2<sup>e</sup> globule polaire. Le plus souvent, le 1<sup>er</sup> globule ne se divise pas ; s'il se divise, il y en a trois." : u < 12.45 ? "Le volume total des cellules reste celui du zygote (120 µm de diamètre) : le diamètre d'une cellule vaut 120 µm divisé par la racine cubique du nombre de cellules. " + (u > 7.8 ? "La moitié avant du trophoblaste est enlevée pour voir la cavité. Un blastocyste compte environ 60 à 130 cellules entre J5 et J7 ; on en a dessiné 100." : "Fais tourner l'embryon pour compter les cellules cachées.") : "Coupes schématiques. Les jours et les nombres de cellules sont des ordres de grandeur (développement humain).", ""); }
    /* quantité d'ADN : le tracé suit la cellule */
    var ZN = {sp: [[0, 0.9, 1.9, 5.2, 7.1, 10], [0.55, 0.7, 1.5, 1.55, 1.6], [["G1"], ["S"], ["méiose I"], ["méiose II"], ["spermiogenèse", "flagelle"]]], ov: [[0, 0.7, 1.5, 5.4, 7.7, 9.4, 10.8, 13], [0.42, 0.45, 1.15, 1.3, 1.15, 1.35, 1.15], [["G1"], ["S"], ["pause"], ["méiose I"], ["pause"], ["méiose II"], ["zygote"]]]};
    function gA(ctx, W, Y, H, mob, m, u, ha){ var L = 54, R = W - 24, T = Y + 36, B = Y + H - 30, Z = ZN[m], tot = Z[1].reduce(function(a, b){ return a + b; }, 0), xs = [L], i, dk = D.dk(ctx); Z[1].forEach(function(v){ xs.push(xs[xs.length - 1] + v / tot * (R - L)); }); function X(v){ for (var i = 0; i < Z[1].length - 1; i++) if (v < Z[0][i + 1]) break; return D.lerp(xs[i], xs[i + 1], D.u(v, Z[0][i], Z[0][i + 1])); } function Yv(q){ return B - q / 4.5 * (B - T); } GE.plot = [L, T, R, B]; GE.inv = function(x){ for (var i = 0; i < Z[1].length - 1; i++) if (x < xs[i + 1]) break; return D.lerp(Z[0][i], Z[0][i + 1], D.u(x, xs[i], xs[i + 1])); };
      D.T(ctx, "ADN par cellule", 24, Y + 18, {s: mob ? 14 : 15, w: 800, a: "left"}); var a = adn(m, u); D.T(ctx, (Math.abs(a - Math.round(a)) < 0.02 ? Math.round(a) : D.fx(a, 1)) + "c", W - 24, Y + 18, {s: 17, w: 800, a: "right", c: D.BLUE});
      D.raw(ctx, function(){ for (i = 0; i < Z[1].length; i++) if (i % 2){ ctx.fillStyle = dk ? "rgba(130,160,210,.09)" : "rgba(26,95,168,.055)"; ctx.fillRect(xs[i], T - 4, xs[i + 1] - xs[i], B - T + 4); } [1, 2, 4].forEach(function(q){ D.line(ctx, [[L, Yv(q)], [R, Yv(q)]], dk ? "rgba(130,160,210,.2)" : "rgba(19,35,58,.1)", 1); }); D.line(ctx, [[L, T - 6], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); [1, 2, 4].forEach(function(q){ D.T(ctx, q + "c", L - 9, Yv(q), {s: 13.5, w: 800, a: "right", c: D.MUT}); });
      Z[2].forEach(function(z, i){ var on = u >= Z[0][i] && (u < Z[0][i + 1] || i === Z[2].length - 1), mx = xs[i + 1] - xs[i] - 2, t = D.pick(ctx, z.concat(z[0].indexOf("méiose") === 0 ? [z[0].replace("méiose", "méi.")] : []), 12.6, on ? 800 : 600, mx); D.T(ctx, t, (xs[i] + xs[i + 1]) / 2, B + 14, {s: 12.6, w: on ? 800 : 600, c: on ? D.INK : D.MUT}); });
      var P = [], n = 240; for (i = 0; i <= n; i++){ var v = u * i / n; P.push([X(v), Yv(adn(m, v))]); } D.line(ctx, P, D.BLUE, 3); D.dot(ctx, X(u), Yv(a), D.BLUE, 6.5); if (m === "ov" && u >= 9.4) D.T(ctx, D.pick(ctx, ["spermatozoïde : + 1c", "spermato. : + 1c"], 13.5, 800, R - X(7.7) - 8), R, Yv(3.66), {s: 13.5, w: 800, a: "right", c: D.BLUE, halo: ha}); }
    /* nombre de cellules selon les jours */
    function gN(ctx, W, Y, H, mob, u, ha){ var L = 58, R = W - 24, T = Y + 36, B = Y + H - 30, dk = D.dk(ctx), i, J = D.keys2(u, TJ), N = ncel(u); function X(d){ return L + d / 9.5 * (R - L - 12); } function Yv(n){ return B - Math.log(n) / Math.log(2) / 8.6 * (B - T); } GE.plot = [L, T, R, B]; GE.inv = function(x){ var d = D.clamp((x - L) / (R - L - 12) * 9.5, 0, 9.4), i; for (i = 1; i < TJ.length - 1; i++) if (d < TJ[i][1]) break; return D.lerp(TJ[i - 1][0], TJ[i][0], D.u(d, TJ[i - 1][1], TJ[i][1])); };
      D.T(ctx, "nombre de cellules", 24, Y + 18, {s: mob ? 14 : 15, w: 800, a: "left"}); if (u < 10.1) D.T(ctx, (mob ? "une cellule : " : "diamètre d'une cellule : ") + (N === 100 ? "≈ " : "") + D.fx(120 / Math.cbrt(N), 0) + " µm", W - 24, Y + 18, {s: mob ? 14 : 15, w: 800, a: "right", c: D.OTX});
      D.raw(ctx, function(){ [1, 4, 16, 64].forEach(function(q){ D.line(ctx, [[L, Yv(q)], [R, Yv(q)]], dk ? "rgba(130,160,210,.2)" : "rgba(19,35,58,.1)", 1); }); D.line(ctx, [[L, T - 6], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); [1, 4, 16, 64].forEach(function(q){ D.T(ctx, "" + q, L - 9, Yv(q), {s: 13, w: 700, a: "right", c: D.MUT}); });
      var jr = [1, 2.3, 3.6, 4.85, 6.925, 10.1, 11.9].filter(function(z){ return u >= z - 1e-6; }).length; for (i = 0; i < 10; i++){ var on = i < 8 ? u < 12.6 && (jr === i || i === 6 && u >= 8.9 && u < 10.1) : i === 8 ? u >= 12.6 && u < 14.3 : u >= 14.3; D.T(ctx, i < 8 ? "J" + i : i === 8 ? (mob ? "S2" : "sem. 2") : mob ? "S3" : "sem. 3", X(i < 8 ? i : i === 8 ? 8.05 : 9.2), B + 14, {s: 12.6, w: on ? 800 : 600, c: on ? D.INK : D.MUT}); }
      var P = [], q = 1, d; P.push([X(0), Yv(1)]); TN.slice(0, 6).forEach(function(z, i){ if (u < z[0]) return; var a = D.keys2(z[0], TJ), b = D.keys2(Math.min(u, z[1]), TJ), f = D.u(u, z[0], z[1]); P.push([X(a), Yv(EMB.N[i])]); P.push([X(b), Yv(Math.pow(2, D.lerp(Math.log(EMB.N[i]) / Math.LN2, Math.log(EMB.N[i + 1]) / Math.LN2, f)))]); }); P.push([X(Math.min(J, 5)), P[P.length - 1][1]]); D.line(ctx, P, D.BLUE, 3); function apres(d){ return Yv(Math.pow(2, D.keys2(d, [[5, 6], [6, 6.49], [7, 6.97], [8, 8.6]]))); } if (J > 5){ var Q = []; for (i = 0; i <= 30; i++) Q.push([X(D.lerp(5, J, i / 30)), apres(D.lerp(5, J, i / 30))]); D.line(ctx, Q, D.BLUE, 2.4, [6, 5]); } D.dot(ctx, X(J), J > 5 ? apres(J) : P[P.length - 1][1], D.BLUE, 6.5); if (J > 7.55) D.T(ctx, "des milliers", X(7.35), T + 1, {s: 13.5, w: 800, a: "right", c: D.BLUE, halo: ha}); }
    prep(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; prep(); } } else { if (st.play) st.u = Math.min(U[mode.value], st.u + dt); if (mode.value === "em" && !st.drag && st.u > 0.7) st.yaw += dt * 0.2; } render(dt); }).play();
  }
});
})();
})();
})();

/* BIO3D-BEGIN:s_c08_mitose.js */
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

/* <v8 ub-c08-3d-mitose-fuseau> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027 : vraie cellule en volume qu'on tourne (profil de Cassini à volume constant), chromosomes en tubes, fuseau, sillon ; frise des phases à glisser */
var H = 600, TAU = 6.283185307, BL = "#2a66b8", RG = "#c4502f", OR = "#c07a10", VE = "#0f7a5c", RO = "#c8372d", UM = 0.56, US = 0.90;
SFA.sim({
  id:"ub-c08-3d-mitose-fuseau", ch:"c08", tag:"Mitose · 3D",
  titre:"La mitose en 3D : chromosomes, fuseau et cytocinèse",
  resume:"Une cellule 2n = 6 qui se divise, avec son fuseau, ses kinétochores et la séparation des chromatides : joue la division, bloque-la, fais-la rater.",
  but:"Glisse la cellule pour la tourner et le point de la frise pour avancer dans la division. Teste ensuite le nocodazole (poison du fuseau) ou une non-disjonction, et compte les chromosomes de chaque cellule fille.",
  aRetenir:"Prophase : condensation, rupture de l'enveloppe nucléaire (en fin de prophase), centrosomes aux pôles. Prométaphase : les microtubules du fuseau s'attachent aux kinétochores. Métaphase : alignement sur la plaque. Anaphase : la séparase coupe la cohésine, les chromatides sœurs migrent vers les pôles. Télophase : décondensation, enveloppes nucléaires, cytocinèse. Quantité d'ADN : 4c de la fin de S à l'anaphase (2n = 6 chromosomes à 2 chromatides), 2c dans chaque cellule fille (6 chromosomes à 1 chromatide).",
  piege:"On compte un chromosome par centromère : il y en a donc 6, puis 12 dans la cellule entière en anaphase, alors que la quantité d'ADN reste 4c jusqu'à la cytocinèse. Les chromatides sœurs sont identiques (sauf mutation) : ce n'est pas le brassage de la méiose. Le point de contrôle du fuseau empêche l'anaphase tant que tous les kinétochores ne sont pas attachés. Taille des chromosomes et durée très schématiques.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 30, T0 = 0, G = {}, drag = "", last = null, joue = false, cam = {y:0.5, p:0.30, auto:true};
    var prog = k.slider("Progression de la division", 0, 100, 0.5, 4, "%", stop), cond = k.seg("Condition", [["n", "Normale"], ["m", "Nocodazole"], ["d", "Non-disjonction"]], "n", function(){ var d = cond.value; stop(); if (d !== "n"){ prog.set(4); joue = true; } }), fib = k.toggle("Montrer le fuseau", true, function(){ k.redraw(); }), spd = k.slider("Vitesse de lecture", 0.2, 3, 0.1, 1, "×");
    k.button("Lecture / pause", function(){ if (demo.on){ stop(); joue = false; } else { joue = !joue; if (joue && prog.value >= 100) prog.set(0); } });
    var demo = D.demo(k, function(){ cond.set("n"); fib.set(true); spd.set(1); joue = false; cam.auto = true; drive(0); }), ro = k.readouts(["Phase", "Chromosomes", "Chromatides", "ADN par cellule"]), nt = D.note(k), U0 = 0.04;
    function stop(){ demo.stop(); joue = false; } function ss(a, b, u){ return D.ease(D.u(u, a, b)); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    function drive(t){ U0 = va(t, [[0.8, 0.04], [3.2, 0.10], [7, 0.27], [11, 0.44], [14.6, UM], [19, 0.70], [24, US], [26, 1]]); prog.set(Math.round(U0 * 200) / 2); }
    var TI = [[0, "Une cellule en fait deux : comment ?"], [3.2, "Les chromosomes se condensent", ["6 chromosomes, chacun fait de deux chromatides", "6 chromosomes à deux chromatides"]],
      [7, "Un fuseau les accroche", ["chaque chromatide est reliée à un seul pôle", "chaque chromatide est reliée à un pôle"]], [11, "Tous alignés au milieu", ["rien ne bouge tant qu'il en manque un", "rien ne bouge s'il en manque un"]],
      [14.6, [["Séparation : "], ["12 chromosomes", RO]], ["un centromère par chromatide, autant d'ADN qu'avant", "les chromatides se séparent, autant d'ADN"]], [19, "La cellule se pince en deux", ["chaque lot retrouve un noyau"]], [24.1, [["Deux cellules : "], ["6 chromosomes chacune", VE]], ["les mêmes que ceux de la cellule de départ", "les mêmes qu'au départ"]]];
    function phase(u){ return u < 0.1 ? 0 : u < 0.27 ? 1 : u < 0.42 ? 2 : u < UM ? 3 : u < 0.7 ? 4 : u < 0.82 ? 5 : u < US ? 6 : 7; }
    var NOM = ["Phase G2", "Prophase", "Prométaphase", "Métaphase", "Anaphase", "Télophase", "Cytocinèse", "Filles en G1"], BO = [0, 0.1, 0.27, 0.42, UM, 0.7, 0.82, US, 1];
    /* ---- données fixes : tirées une fois ---- */
    var sd = 21; function rnd(){ sd = (sd * 16807) % 2147483647; return sd / 2147483647; } function dir(){ var z = 2 * rnd() - 1, a = rnd() * TAU, r = Math.sqrt(1 - z * z); return [r * Math.cos(a), r * Math.sin(a), z]; }
    var SZ = [1, 1, 0.8, 0.8, 0.55, 0.55], CH = [], GR = []; (function(){ var O = [0, 3, 4, 1, 2, 5]; for (var i = 0; i < 6; i++){ var d = dir(), w = dir(), g = O[i] / 6 * TAU + 0.35, rp = i < 4 ? 0.36 : 0.30, ph = []; for (var j = 0; j < 9; j++) ph.push(rnd() * TAU); var h = Math.acos(1 - 2 * (i + 0.5) / 6), m = i * 2.4; CH.push({S:[0.30 * Math.sin(h) * Math.cos(m), 0.30 * Math.cos(h), 0.30 * Math.sin(h) * Math.sin(m)], W:[0.34 * w[0], 0.26 * w[1], 0.26 * w[2]], M:[0, rp * Math.cos(g), rp * Math.sin(g)], R:[0, Math.cos(g), Math.sin(g)], E:d, F:dir(), ph:ph, at:0.30 + 0.018 * i}); } for (i = 0; i < 26; i++) GR.push([2 * rnd() - 1, 0.45 + 0.5 * rnd(), rnd() * TAU, rnd()]); })();
    var IH = 0; CH.forEach(function(z, i){ if (z.M[1] > CH[IH].M[1]) IH = i; });
    function add(a, b, s){ return [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]; } function mix(a, b, u){ return [D.lerp(a[0], b[0], u), D.lerp(a[1], b[1], u), D.lerp(a[2], b[2], u)]; } function nor(a){ var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; } function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    /* ---- forme de la cellule : ovale de Cassini de révolution, volume constant ; puis deux sphères ---- */
    function corps(q, m){ var i, n = 64, v = 0, e = Math.sqrt(1 + q * q), f = function(x){ return Math.sqrt(Math.max(0, Math.sqrt(4 * q * q * x * x + 1) - x * x - q * q)); }; for (i = 0; i < 200; i++){ var x = e * (i + 0.5) / 200, y = f(x); v += y * y * e / 200; } var b = Math.pow(2 / 3 / v, 1 / 3), L = [], r = Math.pow(0.5, 1 / 3), xc = D.lerp(1.28, r + 0.045, m);
      if (q < 0.9995){ var P = []; for (i = 0; i <= n; i++){ var z = -e * Math.cos(Math.PI * i / n); P.push([z * b, f(z) * b]); } L.push(P); } else [-1, 1].forEach(function(s){ var P = []; for (i = 0; i <= n; i++){ var h = (1 - Math.cos(Math.PI * i / n)) / 2, z = e * h; P.push([s * D.lerp(z * b, r + 0.045 + r * (2 * h - 1), m), D.lerp(f(z) * b, r * Math.sin(Math.PI * i / n), m)]); } if (s < 0) P.reverse(); L.push(P); });
      var X = 0; L.forEach(function(P){ P.forEach(function(p){ X = Math.max(X, Math.abs(p[0])); }); }); return {L:L, ext:X, rad:function(x){ var g = 0; L.forEach(function(P){ for (var j = 1; j < P.length; j++) if (x >= P[j - 1][0] && x <= P[j][0]){ g = D.lerp(P[j - 1][1], P[j][1], (x - P[j - 1][0]) / ((P[j][0] - P[j - 1][0]) || 1)); } }); return g; }, cou:q < 0.9995 ? b * Math.sqrt(1 - q * q) : 0}; }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var h = p.y > 474; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y > 84 ? "grab" : "default"; return; }
      if (type === "down"){ drag = h ? "t" : p.y > 84 ? "r" : ""; last = p; if (drag === "t") stop(); if (drag === "r") cam.auto = false; }
      if (drag === "t" && type !== "up"){ prog.set(D.clamp(Math.round((p.x - A[0]) / (A[1] - A[0]) * 200) / 2, 0, 100)); k.redraw(); } else if (drag === "r" && type === "drag"){ cam.y += (p.x - last.x) * 0.0095; cam.p = D.clamp(cam.p + (p.y - last.y) * 0.008, -1.3, 1.3); last = p; k.redraw(); } if (type === "up") drag = ""; });
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), cd = cond.value, uu = on ? U0 : prog.value / 100, u = cd === "m" ? Math.min(uu, 0.40) : uu, bloc = cd === "m" && uu > 0.40, h = D.titre(t, TI), ph = phase(u), i;
      var q = u < US ? va(u, [[0.57, 0], [0.70, 0.76], [0.82, 0.93], [US - 0.005, 0.9996]]) : 1, B = corps(q, ss(US, 1, u)), yy = cam.y, pp = cam.p, cy = Math.cos(yy), sy = Math.sin(yy), cp = Math.cos(pp), sp = Math.sin(pp);
      var Z = Math.min((W - 30) / (2.06 * Math.max(0.98, B.ext * Math.hypot(cy, 0.55 * sy))), 174), X0 = W / 2, Y0 = 276, DD = 9;
      function P(a){ var x = a[0] * cy + a[2] * sy, z = -a[0] * sy + a[2] * cy, y = a[1] * cp - z * sp; z = a[1] * sp + z * cp; var f = DD / (DD - z); return [X0 + x * f * Z, Y0 - y * f * Z, z, f]; }
      /* direction du regard dans le repère de la cellule */ var vw = [-sy * cp, sp, cy * cp], ph0 = Math.atan2(vw[2], vw[1]), vr = Math.hypot(vw[1], vw[2]) || 1e-6;
      function contour(L, d, dx, dy){ var U = [], Dn = [], n = L.length - 1, pr = null, j;
        if (Math.abs(vw[0]) > 0.68){ var HU = []; for (j = 0; j < 84; j++){ var te = j / 84 * TAU, co = Math.cos(te), si = Math.sin(te), ea = cy * co + sy * sp * si, eb = cp * si, ec = sy * co - cy * sp * si, er = Math.hypot(eb, ec) || 1e-9, mx = -1e9, mj = 0, v; for (var j2 = 0; j2 <= n; j2++){ v = L[j2][0] * ea + L[j2][1] * er; if (v > mx){ mx = v; mj = j2; } } var w3 = L[mj], hp = P([w3[0], w3[1] * eb / er, w3[1] * ec / er]); HU.push([hp[0] - co * d * Z + dx, hp[1] + si * d * Z + dy]); } return d < 0.43 ? HU : []; }
        function ev(z){ var j = Math.min(n - 1, Math.floor(z)), f = z - j, a = L[j], b = L[j + 1], m = L[Math.max(0, j - 1)], o = L[Math.min(n, j + 2)], tx, ty, l, nx, nr, r, cs; function tg(p, q){ var l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; } var t0 = j === 0 ? [0, 1] : tg(m, b), t1 = j === n - 1 ? [0, -1] : tg(a, o); tx = D.lerp(t0[0], t1[0], f); ty = D.lerp(t0[1], t1[1], f); l = Math.hypot(tx, ty) || 1; nx = -ty / l; nr = tx / l; r = D.lerp(a[1], b[1], f) - d * nr; cs = nr > 1e-4 ? -nx * vw[0] / (nr * vr) : nx * vw[0] > 0 ? -9 : 9; return {x:D.lerp(a[0], b[0], f) - d * nx, r:r, cs:cs, ok:r >= 0 && Math.abs(cs) <= 1}; }
        function pose(e, cs){ var g = Math.acos(D.clamp(cs, -1, 1)), p1 = P([e.x, e.r * Math.cos(ph0 + g), e.r * Math.sin(ph0 + g)]), p2 = P([e.x, e.r * Math.cos(ph0 - g), e.r * Math.sin(ph0 - g)]); U.push([p1[0] + dx, p1[1] + dy]); Dn.push([p2[0] + dx, p2[1] + dy]); }
        for (j = 0; j <= n; j++){ var e = ev(j); if (pr && pr.ok !== e.ok && e.r >= 0 && pr.r >= 0){ var lo = pr.ok ? j - 1 : j, hi = pr.ok ? j : j - 1, i2; for (i2 = 0; i2 < 14; i2++){ var md = (lo + hi) / 2; if (ev(md).ok) lo = md; else hi = md; } var bo = lo, z0 = pr.ok ? j - 1 : j, S2 = [0.35, 0.65, 0.85, 0.96, 1]; if (!pr.ok) S2.reverse(); S2.forEach(function(f){ var w = ev(D.lerp(z0, bo, f)); if (w.ok) pose(w, f === 1 ? Math.sign(w.cs) : w.cs); }); } if (e.ok) pose(e, e.cs); pr = e; }
        return U.concat(Dn.reverse()); }
      function tr(Q){ ctx.beginPath(); Q.forEach(function(p, j){ ctx[j ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.closePath(); }
      (function(){ for (var z = 0; z < 2; z++){ var a = 1e9, b = -1e9, g = 1e9, h = -1e9; B.L.forEach(function(L){ contour(L, 0, 0, 0).forEach(function(p){ a = Math.min(a, p[0]); b = Math.max(b, p[0]); g = Math.min(g, p[1]); h = Math.max(h, p[1]); }); }); var f = Math.min(1, (W - 30) / (b - a), 360 / (h - g)), my = (g + h) / 2; Z *= f; X0 = W / 2 - ((a + b) / 2 - X0) * f; Y0 = D.clamp(Y0 + (my - Y0) * (1 - f) , 276, 276) - (my - Y0) * f * (h - g > 300 ? 1 : 0); } })();
      if (on) D.head(ctx, W, h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, bloc ? [["Sans fuseau : "], ["bloquée", RO]] : cd === "d" && u >= US ? [["Cellules filles : "], ["7 et 5", RO]] : [["", 0], [["6 chromosomes, décondensés", "6 chromosomes se condensent", "Le fuseau les accroche", "6 chromosomes alignés", "12 chromosomes", "12 chromosomes, deux lots", "La cellule se pince", "6 chromosomes par cellule"][ph], ph === 4 ? RO : ph === 7 ? VE : D.INK]],
        bloc ? ["nocodazole : pas de microtubules, donc pas d'anaphase", "nocodazole : pas d'anaphase"] : cd === "d" && u >= US ? ["une paire de chromatides est partie du même côté", "deux chromatides du même côté"] : [["chacun est déjà copié : deux chromatides", "prophase : deux chromatides par chromosome", "prométaphase : un kinétochore par chromatide", "métaphase : la cellule vérifie chaque attache", "anaphase : un centromère chacun, toujours 4c d'ADN", "télophase : les noyaux se reforment", "cytocinèse : 12 chromosomes, encore 4c d'ADN", "deux cellules filles identiques, 2c d'ADN chacune"][ph]]);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 84, W, 386); ctx.clip(); D.raw(ctx, function(){
        /* ombre portée */ ctx.save(); ctx.globalAlpha = dk ? 0.5 : 0.20; ctx.fillStyle = dk ? "#00060f" : "#2b456d"; ctx.filter = "blur(9px)"; B.L.forEach(function(L){ var a = P([L[0][0], 0, 0]), b = P([L[64][0], 0, 0]); ctx.beginPath(); ctx.ellipse((a[0] + b[0]) / 2, Math.min(455, Y0 + Z * 0.94), Math.max(20, Math.abs(b[0] - a[0]) / 2 + Z * 0.12) * 0.86, 9, 0, 0, TAU); ctx.fill(); }); ctx.restore();
        /* corps de la cellule : coques emboîtées, du bord vers le cœur */
        var c0 = dk ? "#5d83b8" : "#7f9fc6", c1 = dk ? "#22375a" : "#dbe8f6", c2 = dk ? "#1a2c4a" : "#f3f8fd", N = 13;
        B.L.forEach(function(L){ tr(contour(L, 0, 0, 0)); ctx.fillStyle = D.mix(c0, c1, 0.25); ctx.fill(); for (i = 1; i <= N; i++){ var f = i / N, g = Math.pow(f, 0.55), d = 0.42 * f * f + 0.02 * f, C = contour(L, d, -d * Z * 0.10, -d * Z * 0.14); if (C.length < 8) break; tr(C); ctx.fillStyle = f < 0.5 ? D.mix(c0, c1, 0.25 + 0.75 * g / Math.pow(0.5, 0.55)) : D.mix(c1, c2, (f - 0.5) * 2); ctx.fill(); } });
        var q3 = []; function put(z, fn){ q3.push([z, fn]); }
        /* organites : petites vésicules */ GR.forEach(function(g, j){ var x = g[0] * B.ext * 0.93, r = B.rad(x) * g[1] * 0.92, a = g[2] + 0.10 * Math.sin(T0 * 0.4 + j); if (r < 0.34 && Math.abs(x) < 0.7 && u < 0.3) r = 0.68; if (r < 0.04) return; var p = P([x, r * Math.cos(a), r * Math.sin(a)]); put(p[2], function(){ var s = (1.6 + 2.6 * g[3]) * Z / 150; ctx.globalAlpha = 0.5; D.disc(ctx, p[0], p[1], s, dk ? "#6d93c8" : "#a5bddb"); ctx.globalAlpha = 1; }); });
        /* ---- centrosomes et fuseau ---- */
        var Av = ss(UM, 0.66, u), Bv = ss(0.62, 0.74, u), Tel = ss(0.72, 0.86, u), Dz = ss(US, 1, u), th = D.lerp(0.14, Math.PI / 2, ss(0.08, 0.36, u)), rc = 0.70 + 0.28 * Bv, xn = D.lerp(D.lerp(0.60, 1.08, ss(0.66, 0.82, u)), 0.86, Dz); if (cd === "m") th = D.lerp(0.14, 0.5, ss(0.08, 0.36, u));
        var PO = [-1, 1].map(function(s){ var x = s * rc * Math.sin(th); if (Tel > 0) x = D.lerp(x, s * (xn + 0.34), Tel); return [x, rc * Math.cos(th), 0]; }), fu = fib.value && cd !== "m" ? 1 : 0, aF = fu * ss(0.16, 0.30, u) * (1 - ss(0.76, 0.86, u)), cF = dk ? "#62c9b0" : "#2c8a76";
        function courbe(Q, col, w, al){ ctx.save(); ctx.globalAlpha = al; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); Q.forEach(function(p, j){ ctx[j ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.stroke(); ctx.restore(); }
        if (aF > 0.01){ for (i = 0; i < 9; i++) (function(i){ var a = i / 9 * TAU + 0.2, gr = ss(0.20, 0.40, u), Q = [], hh = 0.50 * (1 - 0.35 * Bv) * (i % 3 === 0 ? 1 : 0.8), j, lim = Math.max(0.02, B.cou * 0.8 + (q < 0.5 ? 1 : 0)); for (j = 0; j <= 18; j++){ var s = j / 18; if (s > gr * 0.72 && s < 1 - gr * 0.72 && gr < 0.99) { if (Q.length > 1){ var Qa = Q; put(Qa[Math.floor(Qa.length / 2)][2], function(){ courbe(Qa, cF, 1.2, 0.5 * aF); }); } Q = []; continue; } var r = hh * Math.sin(Math.PI * s); r = Math.min(r, D.lerp(r, lim, ss(0.66, 0.80, u))); Q.push(P([D.lerp(PO[0][0], PO[1][0], s), r * Math.cos(a) + D.lerp(PO[0][1], PO[1][1], s), r * Math.sin(a)])); } if (Q.length > 1) put(Q[Math.floor(Q.length / 2)][2], function(){ courbe(Q, cF, 1.2, 0.5 * aF); }); })(i);
          PO.forEach(function(o, s){ for (i = 0; i < 9; i++){ var a = i / 9 * TAU, l = 0.20 + 0.05 * Math.sin(i * 2.3 + T0 * 1.5), e = nor([(s ? 1 : -1) * (i % 2 ? 0.35 : 0.9), Math.cos(a), Math.sin(a)]), p0 = P(o), p1 = P(add(o, e, l)); (function(p0, p1){ put(Math.min(p0[2], p1[2]), function(){ courbe([p0, p1], cF, 1.1, 0.55 * aF); }); })(p0, p1); } }); }
        PO.forEach(function(o){ var p = P(o), s = 0.050 * Z * p[3]; put(p[2] + 0.02, function(){ ctx.save(); ctx.globalAlpha = 1 - 0.3 * Dz; ctx.fillStyle = D.rad(ctx, p[0] - s * 0.3, p[1] - s * 0.35, s * 0.1, s * 1.1, [[0, "#d9f7ee"], [0.45, "#2c9a80"], [1, "#14564a"]]); ctx.beginPath(); ctx.arc(p[0], p[1], s, 0, TAU); ctx.fill(); ctx.restore(); }); });
        /* ---- chromosomes ---- */
        var cnd = ss(0.07, 0.25, u) * (1 - ss(0.76, 0.95, u)), go = ss(0.29, 0.45, u), wb = Math.sin(Math.PI * D.u(u, 0.27, 0.45)), KI = [];
        if (cd === "m"){ go = 0; wb = ss(0.27, 0.40, u) * 1.15; }
        CH.forEach(function(ch, i){ var L = 0.78 * SZ[i] * (1 - 0.42 * Tel), base = add(mix(ch.S, ch.M, go), ch.W, wb), e = nor(mix(ch.E, ch.R, go)), n = mix(ch.F, [1, 0, 0], go), nd = cd === "d" && i === 2, j, w = 0.017 + 0.098 * cnd, pr = B.cou > 0 ? 1 : 1; n = nor(add(n, e, -dot(n, e))); var lat = nor([e[1] * n[2] - e[2] * n[1], e[2] * n[0] - e[0] * n[2], e[0] * n[1] - e[1] * n[0]]), osc = (ph === 3 ? 0.014 : 0.006) * Math.sin(T0 * 2.1 + i * 1.7); base = add(base, [1, 0, 0], osc * go * (1 - Av));
          [-1, 1].forEach(function(s){ var po = nd ? 1 : s, kx = base[0] + po * (0.50 - 0.02 * (i % 3)) * Av + po * (xn - 0.60) * ss(0.66, 0.82, u), sq = 1 - 0.30 * Av - 0.28 * Tel; if (u >= 0.82) kx = po * xn + (kx - po * xn) * (1 - Dz * 0.5); var K0 = Av > 0 ? [kx, base[1] * sq, base[2] * sq] : base, K = add(K0, n, s * w * 0.56 * (Av > 0 && !nd ? 1 - Av : 1)), v = 1.05 * Av * (1 - 0.6 * Tel), Q = [], m = cnd < 1 ? 34 : 18;
            for (j = 0; j <= m; j++){ var tt = D.lerp(-0.36, 0.64, j / m) * L, at = Math.sqrt(tt * tt + 0.0022) - 0.047, wv = 0.06 * Math.sin(tt * 5 + ch.ph[0]) * cnd, pt = add(add(add(K, e, tt * Math.cos(v)), [1, 0, 0], -po * at * Math.sin(v)), n, s * at * 0.16 * (1 - Av)); pt = add(pt, lat, wv);
              if (cnd < 1){ /* chromatine décondensée : un long fil dans le noyau */ var z = j / m, f = ch.ph, R = u > 0.5 ? 0.34 : 0.44, o = u > 0.5 ? [po * xn, 0, 0] : [0, 0, 0], pe = [o[0] + R * (0.66 * Math.sin(TAU * 0.9 * z + f[0]) + 0.40 * Math.sin(TAU * 2.6 * z + f[1] + 0.25 * Math.sin(T0 * 0.5))), o[1] + R * (0.66 * Math.cos(TAU * 1.1 * z + f[2]) + 0.40 * Math.sin(TAU * 2.9 * z + f[3] + 0.25 * Math.sin(T0 * 0.6))), o[2] + R * (0.66 * Math.sin(TAU * 1.0 * z + f[4]) + 0.40 * Math.cos(TAU * 2.4 * z + f[5]))]; if (u <= 0.5) pe = add(pe, [0.5, 0.6, 0.6], s * 0.018); pt = mix(pe, pt, cnd); } var ox = u > 0.5 ? po * xn : 0, cl = u > 0.5 ? D.lerp(3, 0.39, ss(0.76, 0.86, u)) : D.lerp(0.53, 3, ss(0.265, 0.30, u)), no = Math.hypot(pt[0] - ox, pt[1], pt[2]); if (no > cl) pt = [ox + (pt[0] - ox) * cl / no, pt[1] * cl / no, pt[2] * cl / no]; Q.push(P(pt)); }
            var kp = P(add(K, [1, 0, 0], po * w * 0.5 * (go > 0.5 ? 1 : 0))), zm = 0; Q.forEach(function(p){ zm += p[2] / Q.length; }); KI.push({p:kp, po:po, a:ch.at, K:K, i:i, s:s}); var col = i % 2 ? RG : BL; if (dk) col = i % 2 ? "#e57a55" : "#5d9be8"; var lw = w * Z * Q[5][3] * (1 - 0.15 * Tel);
            put(zm + s * 0.004, function(){ [[-0.45, 1, 0], [0, 0.76, -0.05], [0.48, 0.26, -0.17]].forEach(function(z){ ctx.strokeStyle = D.shade(col, z[0]); ctx.lineWidth = Math.max(0.8, lw * z[1]); ctx.lineCap = ctx.lineJoin = "round"; var o = lw * z[2]; ctx.beginPath(); Q.forEach(function(p, j){ ctx[j ? "lineTo" : "moveTo"](p[0] + o, p[1] + o); }); ctx.stroke(); }); });
            if (cnd > 0.3) put(zm + 0.03, function(){ ctx.save(); ctx.globalAlpha = D.u(cnd, 0.3, 0.7); D.disc(ctx, kp[0], kp[1], lw * 0.40, "#6b4406"); D.disc(ctx, kp[0] - lw * 0.05, kp[1] - lw * 0.06, lw * 0.29, "#ffc24d"); ctx.restore(); }); }); });
        /* fibres kinétochoriennes : trois microtubules par kinétochore */
        if (fu && u < 0.80) KI.forEach(function(K){ var g = ss(K.a - 0.035, K.a + 0.015, u), al = 1 - ss(0.70, 0.79, u); if (g <= 0 || al <= 0) return; var o = PO[K.po > 0 ? 1 : 0]; [-1, 0, 1].forEach(function(d){ var Q = [], j; for (j = 0; j <= 8; j++){ var s = j / 8 * g, r = 0.030 * d * Math.sin(Math.PI * Math.min(1, s * 0.9)); Q.push(P(add(mix(o, K.K, s), [0, 1, 0.6], r))); } put((Q[0][2] + Q[8][2]) / 2, function(){ courbe(Q, cF, 1.6, 0.9 * al); }); }); });
        /* noyaux : enveloppe translucide, qui se fragmente en fin de prophase */
        function noyau(x, r, a, br){ if (a < 0.02) return; var p = P([x, 0, 0]), s = r * Z * p[3], k0 = dk ? "#8d7be0" : "#7a63c9"; put(-9, function(){ ctx.save(); ctx.globalAlpha = a * (1 - br); ctx.fillStyle = D.rad(ctx, p[0] - s * 0.25, p[1] - s * 0.3, s * 0.1, s * 1.02, dk ? [[0, "#4d4185"], [0.7, "#3d3470"], [1, "#2c2654"]] : [[0, "#fbf9fe"], [0.7, "#ece6f8"], [1, "#cfc4ec"]]); ctx.beginPath(); ctx.arc(p[0], p[1], s, 0, TAU); ctx.fill(); ctx.restore(); });
          put(9, function(){ ctx.save(); ctx.globalAlpha = a * (1 - br * 0.7); ctx.strokeStyle = k0; ctx.lineWidth = 2.4; if (br > 0.01) ctx.setLineDash([Math.max(2, 26 * (1 - br)), 4 + 24 * br]); ctx.beginPath(); ctx.arc(p[0], p[1], s * (1 + 0.10 * br), 0, TAU); ctx.stroke(); ctx.globalAlpha = a * (1 - br) * 0.09; ctx.fillStyle = k0; ctx.fill(); ctx.restore(); }); }
        noyau(0, 0.60, 1 - ss(0.27, 0.31, u), ss(0.20, 0.29, u)); var aN = ss(0.81, 0.89, u); noyau(-xn, 0.44, aN, 0); noyau(xn, 0.44, aN, 0);
        /* anneau contractile au sillon */
        var aR = ss(0.66, 0.72, u) * (1 - ss(0.885, 0.90, u)); if (aR > 0.02){ var r1 = B.cou, A1 = [], j; for (j = 0; j <= 40; j++){ var g = ph0 + Math.PI / 2 + j / 40 * TAU; A1.push(P([0, r1 * Math.cos(g), r1 * Math.sin(g)])); } [[0, 21, 1], [20, 41, 0]].forEach(function(z){ var Q = A1.slice(z[0], z[1]), m = Q[10][2]; put(m > 0 ? 8 : -8, function(){ courbe(Q, "#8a2c1c", 6, (m > 0 ? 1 : 0.5) * aR); courbe(Q, "#e8674a", 3.4, (m > 0 ? 1 : 0.5) * aR); }); }); }
        q3.sort(function(a, b){ return a[0] - b[0]; }).forEach(function(z){ z[1](); });
        /* devant : membrane et reflet */
        B.L.forEach(function(L){ var C = contour(L, 0, 0, 0); ctx.save(); tr(C); ctx.clip(); [[30, 0.10], [18, 0.12], [8, 0.16]].forEach(function(z){ ctx.globalAlpha = z[1]; ctx.strokeStyle = dk ? "#8fb6ee" : "#5f86b8"; ctx.lineWidth = z[0]; tr(C); ctx.stroke(); }); ctx.restore(); ctx.globalAlpha = 1; ctx.strokeStyle = dk ? "#9cc0f2" : "#5b80b0"; ctx.lineWidth = 2; ctx.lineJoin = "round"; tr(C); ctx.stroke(); });
        [-1, 1].forEach(function(s){ var x = s * xn * ss(0.62, 0.85, u), r = D.lerp(1, 0.74, ss(0.62, 0.9, u)), p = P([x, 0, 0]); if (s > 0 && u < 0.62) return; ctx.save(); ctx.translate(p[0] - r * Z * 0.50, p[1] - r * Z * 0.60); ctx.rotate(-0.72); ctx.scale(1, 0.42); ctx.fillStyle = D.rad(ctx, 0, 0, 0, r * Z * 0.34, [[0, dk ? "rgba(200,222,255,.34)" : "rgba(255,255,255,.95)"], [1, "rgba(255,255,255,0)"]]); ctx.beginPath(); ctx.arc(0, 0, r * Z * 0.34, 0, TAU); ctx.fill(); ctx.restore(); });
        /* légendes pointées */
        G.lg = []; function lg(x, y, a, tx, col, b){ G.lg.push([x, y, a, tx, col, b]); } var yB = 452, K1 = KI.filter(function(z){ return z.i === IH && z.s < 0; }), ce = P(PO[1][0] > 0 ? PO[1] : PO[0]);
        if (u < 0.22) { lg(14, 104, "left", "noyau", "#6a52bb", P([-0.28, 0.50, 0])); if (u > 0.13) lg(W - 14, 104, "right", "centrosome", "#1d7f69", P(PO[1])); }
        else if (cd !== "m" && u < 0.34) lg(W - 14, 104, "right", "centrosome", "#1d7f69", ce);
        else if (bloc || (cd === "m" && u > 0.3)) lg(W - 14, 104, "right", "kinétochore libre", "#9a5b00", K1[0].p);
        else if (u < UM){ lg(14, 104, "left", "kinétochore", "#9a5b00", K1[0].p); if (fu) lg(W - 14, yB, "right", "fuseau (microtubules)", "#1d7f69", P([PO[1][0] * 0.62, -0.30, 0.1])); }
        else if (u < 0.72){ if (fu) lg(W - 14, yB, "right", "fibres raccourcies", "#1d7f69", P(mix(PO[1], KI[1].K, 0.35))); }
        else if (u < US - 0.01) lg(14, yB, "left", "anneau d'actine", "#b23c22", P([0, -B.cou, 0]));
      }); ctx.restore();
      (G.lg || []).forEach(function(l){ var s = mob ? 13 : 14, w = D.tagW(ctx, l[3], s), x = l[2] === "left" ? l[0] + w * 0.62 : l[0] - w * 0.62, y = l[1], b = l[5], e = y < 200 ? 11 : -11; D.line(ctx, [[x, y + e], [b[0], b[1]]], l[4], 1.4); D.disc(ctx, b[0], b[1], 3, l[4]); D.tag(ctx, l[3], l[0], y, {s:s, c:l[4], a:l[2]}); });
      /* ---- frise : phase, chromosomes, ADN ---- */
      D.card(ctx, 10, 476, W - 20, 114); var xL = mob ? 122 : 136, xR = W - 30, X = function(v){ return xL + (xR - xL) * v; }, uf = u, ri = (xR - xL); G.A = [xL, xR];
      D.T(ctx, bloc ? "Bloquée" : NOM[ph], 22, 500, {s:mob ? 13.5 : 15, w:800, a:"left", c:bloc ? RO : D.INK}); D.T(ctx, "chromosomes", 22, 533, {s:mob ? 13 : 14, a:"left", c:D.MUT}); D.T(ctx, "ADN", 22, 564, {s:mob ? 13 : 14, a:"left", c:D.MUT});
      for (i = 0; i < 8; i++){ ctx.fillStyle = i % 2 ? "#c9d4e2" : "#dbe3ed"; ctx.fillRect(X(BO[i]) + 0.5, 496, X(BO[i + 1]) - X(BO[i]) - 1, 8); } ctx.fillStyle = D.BLUE; ctx.fillRect(xL, 496, X(uf) - xL, 8);
      function barre(y, L){ D.raw(ctx, function(){ D.rr(ctx, xL, y - 11, ri, 22, 5); ctx.fillStyle = dk ? "rgba(150,180,230,.10)" : "#eef2f7"; ctx.fill(); }); ctx.save(); D.rr(ctx, xL, y - 11, ri, 22, 5); ctx.clip(); L.forEach(function(b){ if (uf < b[0]) return; var x0 = X(b[0]), x1 = X(Math.min(b[1], uf)); D.raw(ctx, function(){ ctx.fillStyle = b[3]; ctx.fillRect(x0, y - 11, Math.max(0, x1 - x0), 22); if (b[0]){ ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fillRect(x0 - 1, y - 11, 2, 22); } var w = D.tw(ctx, b[2], 14, 800); if (x1 - x0 > w + 4) D.T(ctx, b[2], (x0 + x1) / 2, y + 0.5, {s:14, w:800, c:"#ffffff"}); else if (uf < b[1] && x1 + w + 10 < xR) D.T(ctx, b[2], x1 + 7, y + 0.5, {s:14, w:800, c:dk ? D.shade(b[3], 0.45) : b[3], a:"left"}); }); }); ctx.restore(); }
      var dj = cd === "d"; barre(533, [[0, UM, "6", "#3b6fb0"], [UM, US, "12", RO], [US, 1.001, dj ? "7/5" : "6", dj ? RO : "#1d8567"]]); barre(564, [[0, US, "4c", "#5f7088"], [US, 1.001, "2c", dj ? RO : "#1d8567"]]);
      var xh = X(uf); D.line(ctx, [[xh, 508], [xh, 576]], D.INK, 1.4, [3, 3]); D.dot(ctx, xh, 500, D.BLUE, 8); D.appel(ctx, xh, 500, 9, D.BLUE, T0); V.end();
      /* cases et note */
      var fin = u >= US; ro.set(0, bloc ? "Prométaphase (bloquée)" : NOM[ph]); ro.set(1, fin ? (dj ? "7 et 5" : "6 + 6") : u < UM ? "6" : "12"); ro.set(2, fin ? (dj ? "7 et 5" : "6 + 6") : "12"); ro.set(3, fin ? (dj ? "≈ 2,3c et 1,7c" : "2c") : "4c");
      nt(bloc ? "Nocodazole : les microtubules ne s'assemblent pas, aucun kinétochore n'est attaché. Le point de contrôle du fuseau bloque la cellule avant l'anaphase (principe de certaines chimiothérapies)." : fin && dj ? "Non-disjonction : les deux chromatides d'un chromosome moyen sont parties vers le même pôle. Une fille a 7 chromosomes (trisomie), l'autre 5 (monosomie) : aneuploïdie." :
        ["Chaque chromosome est déjà répliqué (2 chromatides sœurs), mais décondensé : on ne voit que des fils. Les centrosomes sont dupliqués.", "Les chromosomes se condensent, les deux centrosomes migrent vers les pôles, puis l'enveloppe nucléaire se fragmente.", "Les microtubules du fuseau capturent les kinétochores, un par chromatide : chaque chromosome est relié aux deux pôles.", "Tous les chromosomes sont sur la plaque équatoriale, sous tension : le point de contrôle du fuseau est satisfait.", "La séparase coupe la cohésine. Chaque chromatide, avec son centromère, compte maintenant pour un chromosome : 12 dans la cellule, toujours 4c d'ADN.", "Les chromosomes se décondensent et une enveloppe se reforme autour de chaque lot.", "L'anneau d'actine et de myosine se resserre et pince la cellule.", "Deux cellules filles identiques à la cellule mère : 2n = 6 chromosomes à une chromatide, 2c d'ADN chacune."][ph] + (on ? " Le temps est très accéléré : une mitose humaine dure environ 1 h." : ""), bloc ? "warn" : fin && dj ? "bad" : ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (cam.auto){ cam.y = (0.42 + 0.34 * Math.sin(T0 * 0.32)) * (1 - 0.6 * ss(0.68, 0.93, demo.on ? U0 : prog.value / 100)); cam.p = 0.28 + 0.07 * Math.sin(T0 * 0.21); } if (demo.on){ demo.t += dt * spd.value; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (joue){ var v = prog.value + dt * 5.5 * spd.value; if (v >= 100){ v = 100; joue = false; } prog.set(v); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c08-3d-mitose-fuseau> */

})();
/* BIO3D-END:s_c08_mitose.js */
