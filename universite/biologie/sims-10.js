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
/* Biologie BA1 · chapitre 10 : populations (évolution, génétique des populations, écologie) */
(function(){
function erfc(x){ var z = Math.abs(x), t = 1 / (1 + 0.5 * z); var r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : 2 - r; }
function rng(seed){ var a = seed >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var PI2 = Math.PI * 2, CA = "#2f6fd1", Ca = "#e0a01b";
/* repère dans un sous-rectangle r = {x, y, w, h} du canevas */
function axIn(S, c, r, o){ o = o || {}; o.l = r.x + (o.pl == null ? 44 : o.pl); o.r = Math.max(4, c.W - r.x - r.w + (o.pr == null ? 10 : o.pr)); o.t = r.y + (o.pt == null ? 16 : o.pt); o.b = Math.max(4, c.H - r.y - r.h + (o.pb == null ? 32 : o.pb)); return S.draw.axes(c, o); }
function clip(c, ax){ var x = c.ctx; x.save(); x.beginPath(); x.rect(ax.L, ax.T - 2, ax.R - ax.L, ax.B - ax.T + 4); x.clip(); }
function poly(c, pts, col, w, dash, alpha){ var x = c.ctx; if (!pts.length) return; x.save(); x.strokeStyle = col; x.lineWidth = w || 2; x.lineJoin = "round"; x.lineCap = "round"; if (dash) x.setLineDash(dash); if (alpha != null) x.globalAlpha = alpha; x.beginPath(); pts.forEach(function(p, i){ if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); }); x.stroke(); x.restore(); }
/* individu diploïde : disque à deux moitiés (allèle gauche, allèle droit) ; null = moitié vide */
function ind(c, x, y, r, a1, a2, alpha){ var ctx = c.ctx; ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fillStyle = a1 == null ? "#fff" : (a1 ? CA : Ca); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fillStyle = a2 == null ? "#fff" : (a2 ? CA : Ca); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, r, 0, PI2); ctx.strokeStyle = "rgba(15,27,45,.5)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
function dot(c, x, y, r, col, alpha){ var ctx = c.ctx; ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; var g = ctx.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r); g.addColorStop(0, "#fff"); g.addColorStop(.35, col); g.addColorStop(1, col); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, PI2); ctx.fill(); ctx.restore(); }
function alleleKey(c, S, x, y, la, lb){ la = la || "A"; ind(c, x, y, 5, 1, 1); S.draw.text(c, la, x + 9, y, {size:10.5, align:"left", color:"#2c3a4e"}); c.ctx.save(); c.ctx.font = "700 10.5px Mulish, system-ui, sans-serif"; var w = c.ctx.measureText(la).width; c.ctx.restore(); ind(c, x + w + 24, y, 5, 0, 0); S.draw.text(c, lb || "a", x + w + 33, y, {size:10.5, align:"left", color:"#2c3a4e"}); }
function touch(c){ c.cv.style.touchAction = "none"; }
function playLabel(b, on){ if (b) b.textContent = on ? "⏸ Pause" : "▶ Lancer"; }

/* 1. Hardy-Weinberg */
/* <v8 ub-c10-hardy-weinberg> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : un carré de côté p + q = 1 ; ses aires sont p², 2pq et q². Chaque enfant est un point du carré ; pour q = 0,02 le carré devient 50 × 50 = 2 500 personnes, dont 1 malade et 98 porteurs */
var M = D.M, H = 620, TAU = 6.2832;
function rng(seed){ var a = seed >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
SFA.sim({
  id:"ub-c10-hardy-weinberg", ch:"c10", tag:"Génétique des populations",
  titre:"Hardy-Weinberg : malades, porteurs et test d'équilibre",
  resume:"Un carré dont les aires valent p², 2pq et q² : fais varier q et compare les malades et les porteurs, puis teste un échantillon par le χ².",
  but:"Glisse le point orange pour changer q, la fréquence de l'allèle a : les aires donnent la part de chaque génotype, et 100 enfants tirés au hasard tombent dans le carré. Passe aux courbes pour placer un échantillon observé : s'il est à l'équilibre, ses trois carrés tombent sur les courbes.",
  aRetenir:"À l'équilibre (population grande, panmixie, sans mutation, migration ni sélection) : p + q = 1 ; fréquences AA = p², Aa = 2pq, aa = q². Incidence q² → q = √incidence. Si l'allèle est rare, les porteurs sont bien plus nombreux que les malades : rapport 2pq / q² = 2p/q. Mucoviscidose (incidence ≈ 1/2 500) : q = 0,02, porteurs 2pq ≈ 3,9 % (≈ 1 sur 25,5). 2pq vaut au plus 50 % (p = q = 0,5). Test d'équilibre : χ² sur 3 classes avec 1 degré de liberté (3 classes − 1 − 1 paramètre estimé), seuil à 5 % = 3,84.",
  piege:"Ne pas confondre q (fréquence de l'allèle) et q² (fréquence des malades). Les attendus se calculent avec les fréquences alléliques estimées sur l'échantillon, d'où 1 seul degré de liberté. Être à l'équilibre ne prouve pas l'absence de sélection : il est atteint en une seule génération de panmixie.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, drag = null, seed = 7, tb = 9, mem = {}, qv = 0.3;
    var qs = k.slider("q (fréquence de l'allèle a)", 0.005, 0.95, 0.005, 0.3, "", function(){ stop(); });
    function ech(){ stop(); vue.set("c"); }
    var a1 = k.slider("Échantillon observé : AA", 0, 1000, 10, 640, "", ech), a2 = k.slider("Échantillon observé : Aa", 0, 1000, 10, 310, "", ech), a3 = k.slider("Échantillon observé : aa", 0, 1000, 10, 50, "", ech);
    var vue = k.seg("Dessin", [["r", "Le carré"], ["c", "Courbes et échantillon"]], "r", function(){ demo.stop(); lire(); });
    k.button("100 nouvelles naissances", function(){ stop(); vue.set("r"); seed += 31; tb = 0; });
    var demo = D.demo(k, function(){ seed = 7; a1.set(640); a2.set(310); a3.set(50); drive(0); }), ro = k.readouts(["p · q", "AA · Aa · aa", "Malades (aa)", "Porteurs pour 1 malade", "χ² de l'échantillon (1 ddl)"]), nt = D.note(k);
    function stop(){ if (demo.on) qs.set(Math.round(qv * 200) / 200); demo.stop(); lire(); }
    function lire(){ qv = +qs.value; tb = Math.max(tb, 3); }
    function drive(t){ vue.set("r"); qv = t < 13.3 ? 0.3 : t < 15.7 ? D.lerp(0.3, 0.02, D.ease(D.u(t, 13.3, 15.7))) : 0.02; qs.set(Math.round(qv * 200) / 200); tb = Math.max(0, t - 0.5) * 0.62; }
    var TI = [[0, [["1 malade", "OR"], [" : combien de "], ["porteurs", "VE"], [" ?"]]],
      [3.2, "Chaque enfant reçoit deux allèles", ["un de sa mère, un de son père : ici, 100 enfants"]],
      [6.7, [["Malades : "], ["*q*^{2} = 0,09", "OR"]], ["deux allèles *a* : l'aire du petit carré"]],
      [9.9, [["Porteurs sains : "], ["2*pq* = 0,42", "VE"]], ["un seul allèle *a* : les deux rectangles"]],
      [13.1, [["Et si l'allèle *a* est rare ?"]]],
      [16.2, [["Sur 2 500 personnes : "], ["1 malade", "OR"]], ["*q* = 0,02 : une seule case du carré"]],
      [19.6, [["1 malade", "OR"], [", mais "], ["98 porteurs sains", "VE"]], ["par exemple la mucoviscidose : près de 4 personnes sur 100 sont porteuses", "la mucoviscidose, par exemple"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, pt){ var p = V.pt(pt), h = false; if (G.sq){ var s = G.sq; h = Math.hypot(p.x - s.xs, p.y - s.T) < 24 || (Math.abs(p.x - s.xs) < 13 && p.y > s.T - 20 && p.y < s.T + s.s + 6) ? "x" : Math.abs(p.y - s.ys) < 13 && p.x > s.L - 10 && p.x < s.L + s.s + 6 ? "y" : false; } else if (G.A) h = p.x > G.A.L - 12 && p.x < G.A.R + 14 && p.y > G.A.T - 14 && p.y < G.A.B + 20 ? "c" : false;
      if (type === "move"){ c.cv.style.cursor = h ? (h === "y" ? "ns-resize" : "ew-resize") : "default"; return; }
      if (type === "down" && h){ stop(); drag = h; } if (type === "up") drag = null;
      if (drag && (type === "down" || type === "drag")){ var q = drag === "x" ? 1 - (p.x - G.sq.L) / G.sq.s : drag === "y" ? 1 - (p.y - G.sq.T) / G.sq.s : G.A.ix(p.x); qs.set(D.clamp(Math.round(q * 200) / 200, 0.005, 0.95)); lire(); } });
    /* ---- 100 enfants : le tirage donne le génotype (même tirage que la page d'avant), puis une place libre dans la bonne zone, hors des textes ---- */
    function points(q, L, T, s, B){ var key = [q.toFixed(4), L.toFixed(1), T.toFixed(1), s.toFixed(1), seed].join(); if (mem.k === key) return mem.P; var r = rng(seed), g = rng(seed * 13 + 5), P = [], n = [0, 0, 0], i, j, m = Math.min(5, s * q / 2, s * (1 - q) / 2);
      for (i = 0; i < 100; i++){ var x = r() < 1 - q ? 1 : 0, y = r() < 1 - q ? 1 : 0, ax = x ? L : L + s * (1 - q), bx = x ? L + s * (1 - q) : L + s, ay = y ? T : T + s * (1 - q), by = y ? T + s * (1 - q) : T + s, best = null, bd = -2; n[2 - x - y]++;
        for (j = 0; j < 160; j++){ var u = ax + m + g() * Math.max(0, bx - ax - 2 * m), v = ay + m + g() * Math.max(0, by - ay - 2 * m), d = 99; B.forEach(function(b){ if (u > b[0] - 6 && u < b[2] + 6 && v > b[1] - 6 && v < b[3] + 6) d = -1; }); if (d > 0) P.forEach(function(z){ d = Math.min(d, Math.hypot(z[0] - u, z[1] - v)); }); if (d > bd){ bd = d; best = [u, v]; } if (d > 15) break; }
        if (best) P.push([best[0], best[1], 2 - x - y]); }
      mem = {k:key, P:P, n:n}; return P; }
    var COL = ["BL", "VE", "OR"], NOM = ["AA", "Aa", "aa"];
    function pc(v){ return D.nz(v * 100, v < 0.0002 ? 4 : v < 0.01 ? 2 : 1) + " %"; }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, q = qv, p = 1 - q, f = [p * p, 2 * p * q, q * q], rare = Math.abs(q - 0.02) < 1e-6, i, trans = on && t > 13.1 && t < 15.8;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else M.head(ctx, W, [["Malades "], [pc(f[2]), "OR"], [", porteurs "], [pc(f[1]), "VE"]], [(2 * p / q >= 1.95 ? D.nz(2 * p / q, 1) + " porteurs pour 1 malade" : D.nz(2 * p / q, 2) + " porteur pour 1 malade")]);
      /* l'égalité, et ses nombres dessous */
      var foc = on ? (t >= 6.7 && t < 9.9 ? 2 : t >= 9.9 && t < 13.1 ? 1 : t >= 16.2 && t < 19.6 ? 2 : -1) : -1, C = function(j){ return foc < 0 || foc === j ? COL[j] : M.pale(ctx, COL[j], 0.55); }, gr = foc < 0 ? "EN" : M.pale(ctx, "EN", 0.55), d = Math.abs(q * 100 - Math.round(q * 100)) > 0.01 ? 6 : 4, nb = function(v){ return D.nz(v, d); };
      M.eq(ctx, [["*p*^{2}", C(0)], [" + ", gr], ["2*pq*", C(1)], [" + ", gr], ["*q*^{2}", C(2)], [" = 1", gr]], W / 2, 114, {s:mob ? 37 : 42});
      if (!trans) M.eq(ctx, [[nb(f[0]), C(0)], [" + ", gr], [nb(f[1]), C(1)], [" + ", gr], [nb(f[2]), C(2)], [" = 1", gr]], W / 2, 154, {s:mob ? 21 : 23, mx:W - 36});
      G = {}; if (vue.value === "r") carre(); else courbes();
      M.leg(ctx, W, mob ? H - 42 : H - 20, [["AA : non porteurs", "BL"], ["Aa : porteurs", "VE"], ["aa : malades", "OR"]], mob ? 14.5 : 16);
      function carre(){ var s = Math.min(W - 92, 314), L = (W - s) / 2 + 16, T = 228 + (314 - s) * 0.30, xs = L + s * p, ys = T + s * p, Z = [[L, T, xs, ys, 0], [xs, T, L + s, ys, 1], [L, ys, xs, T + s, 1], [xs, ys, L + s, T + s, 2]], B = [], al; G.sq = {L:L, T:T, s:s, xs:xs, ys:ys};
        Z.forEach(function(z){ var w = z[2] - z[0], hh = z[3] - z[1], g = z[4], fo = foc < 0 || foc === g; M.zone(ctx, function(x){ x.rect(z[0], z[1], w, hh); }, COL[g], foc === g ? 0.36 : fo ? 0.17 : 0.08);
          if (w > 56 && hh > 56 && !(rare && g === 0) && !(s < 260 && Math.min(s * q, s * p) <= 56 && g !== 1)){ var X = (z[0] + z[2]) / 2, Y = (z[1] + z[3]) / 2, e = ["*p*^{2}", "*pq*", "*q*^{2}"][g]; B.push([X - (w > 90 ? 27 : 17), Y - 23, X + (w > 90 ? 27 : 17), Y + 23]); M.T(ctx, NOM[g], X, Y - 12, {s:21, st:"b", c:fo ? COL[g] : M.pale(ctx, COL[g], 0.5), a:"center"}); M.T(ctx, e, X, Y + 13, {s:21, c:fo ? COL[g] : M.pale(ctx, COL[g], 0.5), a:"center"}); } });
        if (!rare && Math.min(s * q, s * p) <= 56){ var xb = L + s * (q < 0.5 ? 0.50 : 0.56) + (q < 0.5 ? -20 : 6); [q < 0.5 ? 0.24 : 0.30, q < 0.5 ? 0.66 : 0.72].forEach(function(e){ B.push([xb - 78, T + s * e - 17, xb + 92, T + s * e + 17]); }); }
        /* 2 500 cases pour q = 0,02 */
        al = rare ? (on ? D.u(t, 15.7, 16.3) : 1) : 0; if (al > 0) D.raw(ctx, function(){ var e = s / 50, a, b; ctx.save(); ctx.globalAlpha *= al; for (a = 0; a < 50; a++) for (b = 0; b < 50; b++){ var g = (a === 49 ? 1 : 0) + (b === 49 ? 1 : 0), pal = on && t < 19.6 && g === 1; ctx.fillStyle = M.col(ctx, pal ? M.pale(ctx, "VE", 0.55) : g ? COL[g] : M.pale(ctx, "BL", 0.62)); ctx.fillRect(L + a * e + 0.6, T + b * e + 0.6, e - 1.2, e - 1.2); } ctx.restore(); });
        /* 100 enfants */
        al = on ? (t < 13.1 ? 1 : 1 - D.u(t, 13.1, 13.4)) : rare ? 0 : 1; if (al > 0){ var P = points(on ? 0.3 : q, L, T, s, B), n = Math.min(100, tb * 100 / 3); ctx.save(); ctx.globalAlpha *= al; for (i = 0; i < n; i++){ var z = P[i], u = D.ease(D.clamp(n - i, 0, 3) / 3), fo = foc < 0 || foc === z[2]; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= u * (fo ? 1 : 0.35); D.disc(ctx, z[0], z[1], (mob ? 3 : 3.7) * (2.2 - 1.2 * u), M.col(ctx, COL[z[2]])); ctx.restore(); }); }
          if (n >= 100) M.T(ctx, M.pick(ctx, ["100 enfants tirés au hasard : " + mem.n[0] + " AA, " + mem.n[1] + " Aa, " + mem.n[2] + " aa", "100 enfants : " + mem.n[0] + " AA, " + mem.n[1] + " Aa, " + mem.n[2] + " aa"], 16, "i", W - 30), W / 2, T + s + 22, {s:16, st:"i", c:"GR", a:"center"}); ctx.restore(); }
        /* contours et côtés : p en bleu, q en orange */
        M.line(ctx, [[L, T], [L + s, T], [L + s, T + s], [L, T + s], [L, T]], "EN", 1.8); M.line(ctx, [[xs, T], [xs, T + s]], "EN", 1.3); M.line(ctx, [[L, ys], [L + s, ys]], "EN", 1.3);
        M.line(ctx, [[L, T - 7], [xs - 1, T - 7]], "BL", 4); M.line(ctx, [[xs + 1, T - 7], [L + s, T - 7]], "OR", 4); M.line(ctx, [[L - 7, T], [L - 7, ys - 1]], "BL", 4); M.line(ctx, [[L - 7, ys + 1], [L - 7, T + s]], "OR", 4);
        var tp = "*p* = " + D.nz(p, 3), tq = "*q* = " + D.nz(q, 3), sz = 18, wp = M.w(ctx, tp, sz), wq = M.w(ctx, tq, sz), cq = Math.min(Math.max(xs + s * q / 2, L + wp + 14 + wq / 2), L + s - wq / 2 + (q < 0.12 ? 14 : 0)), cp = Math.min(L + s * p / 2, cq - wq / 2 - 14 - wp / 2); M.T(ctx, tp, cp, T - 29, {s:sz, c:"BL", a:"center"}); M.T(ctx, tq, cq, T - 29, {s:sz, c:"OR", a:"center"});
        M.T(ctx, "allèle de la mère", L + s / 2, T - 50, {s:15, st:"i", c:"GR", a:"center"}); ctx.save(); ctx.translate(L - 41, T + s / 2); ctx.rotate(-Math.PI / 2); M.T(ctx, "allèle du père", 0, 0, {s:15, st:"i", c:"GR", a:"center"}); ctx.restore();
        M.T(ctx, "*p*", L - 24, Math.max(T + 8, T + s * p / 2), {s:19, c:"BL", a:"center"}); M.T(ctx, "*q*", L - 24, Math.min(T + s - 6, ys + s * q / 2), {s:19, c:"OR", a:"center"});
        if (!on) M.poi(ctx, xs, T - 7, "OR", 8.5, drag ? null : T0);
        /* zones trop fines : texte avec flèche */
        if (!trans && Math.min(s * q, s * p) <= 56){ var bas = q < 0.5, X0 = L + s * (bas ? 0.50 : 0.56), a1b = on ? D.u(t, 16.4, 16.9) : 1, a2b = on ? D.u(t, 19.6, 20.1) : 1, al1 = bas ? (rare ? "1 malade" : "aa : " + pc(f[2])) : "AA : " + pc(f[0]), al2 = bas && rare ? "98 porteurs" : "Aa : " + pc(f[1]);
          function bulle(tx, x, y, col, fl, o){ if (o <= 0) return; ctx.save(); ctx.globalAlpha *= o; var w = M.w(ctx, tx, 22, "b"); D.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, "FD"); D.rr(ctx, x - w / 2 - 10, y - 17, w + 20, 34, 6); ctx.fill(); }); M.T(ctx, tx, x, y, {s:22, st:"b", c:col, a:"center"}); fl.forEach(function(z){ M.fl(ctx, z[0], z[1], z[2], z[3], col, 2.2, 10); }); ctx.restore(); }
          var w1 = M.w(ctx, al1, 22, "b"), w2 = M.w(ctx, al2, 22, "b"), xf, x1;
          if (bas){ xf = X0 - 20 - w2 / 2 + 6; x1 = xf + 24 + w1 / 2; bulle(al1, x1, T + s * 0.66, "OR", [[Math.min(x1 + 24, L + s * 0.9), T + s * 0.66 + 21, L + s - s * q - 3, T + s - s * q - 3]], a1b); bulle(al2, X0 - 20, T + s * 0.24, "VE", [[X0 - 20 + w2 / 2 + 14, T + s * 0.24, xs - 2, T + s * 0.24], [xf, T + s * 0.24 + 21, xf, ys - 2]], a2b); }
          else { xf = X0 + 6 + w2 / 2 - 6; x1 = xf - 24 - w1 / 2; bulle(al1, x1, T + s * 0.30, "BL", [[x1 - 24, T + s * 0.30 - 20, xs + 3, ys + 3]], 1); bulle(al2, X0 + 6, T + s * 0.72, "VE", [[X0 + 6 - w2 / 2 - 14, T + s * 0.72, xs + 2, T + s * 0.72], [xf, T + s * 0.72 - 21, xf, ys + 2]], 1); } }
        if (rare && al <= 0) M.T(ctx, "1 case = 1 personne sur 2 500", W / 2, T + s + 22, {s:16, st:"i", c:"GR", a:"center"}); }
      function courbes(){ var A = G.A = M.axes(ctx, {L:50, R:W - 40, T:206, B:mob ? H - 138 : H - 114, x0:0, x1:1, y0:0, y1:1, quad:true, xt:[[0, "0"], [0.25, "0,25"], [0.5, "0,5"], [0.75, "0,75"], [1, "1"]].map(function(z){ return Math.abs(z[0] - q) < 0.21 ? [z[0], null] : z; }), yt:[[0.25, "0,25"], [0.5, "0,5"], [0.75, "0,75"], [1, "1"]], ny:"part de la population"}), X = A.X(q); M.T(ctx, "*q*", A.R + 19, A.B, {s:18, a:"center"});
        M.line(ctx, [[X, A.T], [X, A.B]], "OR", 1.4, [5, 4]); M.courbe(ctx, function(x){ return (1 - x) * (1 - x); }, A, 0, 1, "BL", 2.8); M.courbe(ctx, function(x){ return 2 * x * (1 - x); }, A, 0, 1, "VE", 2.8); M.courbe(ctx, function(x){ return x * x; }, A, 0, 1, "OR", 2.8);
        M.T(ctx, "AA", A.X(0.045) + 8, A.Y(0.73), {s:18, st:"b", c:"BL", a:"center"}); M.T(ctx, "aa", A.X(0.955) - 8, A.Y(0.73), {s:18, st:"b", c:"OR", a:"center"}); M.T(ctx, "*q* = " + D.nz(q, 3), D.clamp(X, A.L + 14, A.R - 34), A.B + 21, {s:17, c:"OR", a:"center"}); M.T(ctx, "Aa", A.X(Math.abs(q - 0.64) < 0.07 ? 0.36 : 0.64), A.Y(0.53), {s:18, st:"b", c:"VE", a:"center"});
        f.forEach(function(v, j){ M.pt(ctx, X, A.Y(v), COL[j], 5.5); }); M.poi(ctx, X, A.B, "OR", 8.5, drag ? null : T0);
        if (E.n){ E.ob.forEach(function(o, j){ M.line(ctx, [[A.X(E.q) - 7, A.Y(o / E.n) - 7], [A.X(E.q) + 7, A.Y(o / E.n) - 7], [A.X(E.q) + 7, A.Y(o / E.n) + 7], [A.X(E.q) - 7, A.Y(o / E.n) + 7], [A.X(E.q) - 7, A.Y(o / E.n) - 7]], COL[j], 2.4); }); }
        M.T(ctx, E.n ? M.pick(ctx, ["échantillon (carrés) : *q* = " + D.nz(E.q, 3) + ", *χ*^{2} = " + D.fx(E.chi, 2) + (E.chi > 3.841 ? " > 3,84 : pas à l'équilibre" : " ≤ 3,84 : compatible"), "échantillon : *χ*^{2} = " + D.fx(E.chi, 2) + (E.chi > 3.841 ? " > 3,84 : hors équilibre" : " ≤ 3,84 : compatible"), "*χ*^{2} = " + D.fx(E.chi, 2) + (E.chi > 3.841 ? " > 3,84 : hors équilibre" : " ≤ 3,84 : compatible")], 16.5, "", W - 30) : "échantillon vide", W / 2, mob ? H - 84 : H - 56, {s:16.5, c:E.chi > 3.841 ? "RO" : "EN", a:"center"}); }
      V.end();
      /* cases et note */
      ro.set(0, D.nz(p, 3) + " · " + D.nz(q, 3)); ro.set(1, pc(f[0]) + " · " + pc(f[1]) + " · " + pc(f[2])); ro.set(2, "1 sur " + D.nz(1 / f[2], f[2] > 0.01 ? 1 : 0)); ro.set(3, D.nz(2 * p / q, 2 * p / q < 1.95 ? 2 : 1)); ro.set(4, E.n ? D.fx(E.chi, 2) + (E.chi > 3.841 ? " &gt; 3,84" : " ≤ 3,84") : "aucun individu");
      if (vue.value === "c") nt(!E.n ? "Entre un échantillon : au moins un individu." : "Échantillon de " + D.fx(E.n, 0) + " individus : " + (E.chi > 3.841 ? "l'écart à l'équilibre est significatif (p &lt; 0,05)." : "pas d'écart significatif à l'équilibre, les carrés tombent près des courbes.") + (E.low ? " Attention : un effectif attendu est inférieur à 5, le test est peu fiable." : ""), !E.n || E.chi > 3.841 ? "warn" : "");
      else nt(rare || trans ? "q = √(1/2 500) = 0,02. Les porteurs (2pq ≈ 3,9 %) sont 98 fois plus nombreux que les malades (q² = 0,04 %)." : "Les aires donnent les fréquences attendues. 100 enfants tirés au hasard s'en écartent un peu : c'est le hasard de l'échantillonnage."); }
    var E = {}; function test(){ var o = [+a1.value, +a2.value, +a3.value], n = o[0] + o[1] + o[2]; E = {n:n, ob:o, chi:0}; if (!n) return; var ph = (2 * o[0] + o[1]) / (2 * n), qh = 1 - ph, ex = [ph * ph * n, 2 * ph * qh * n, qh * qh * n]; E.q = qh; ex.forEach(function(e, i){ if (e > 1e-9) E.chi += (o[i] - e) * (o[i] - e) / e; if (e < 5) E.low = true; }); }
    k.draw(function(){ test(); if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else tb += dt; test(); render(); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c10-hardy-weinberg> */

/* 2. Dérive génétique */
/* <v8 ub-c10-derive> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : vingt îles identiques au départ ; la couleur des fleurs donne la part de chaque allèle ; par le seul hasard, les îles finissent d'une seule couleur */
var Q = D.Q, H = 620, R = 20, GM = 100, BL = "#2563c9", JA = "#f2b01e", OC = "#a86a00", TAU = 6.2832;
function rng(seed){ var a = seed >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
SFA.sim({
  id:"ub-c10-derive", ch:"c10", tag:"Dérive",
  titre:"Dérive génétique : le hasard dans les petites populations",
  resume:"Vingt îles identiques au départ : à chaque génération, les allèles sont tirés au hasard. Certaines îles deviennent toutes bleues, d'autres toutes jaunes. Fixation, perte, goulot d'étranglement.",
  but:"Regarde les vingt îles : la couleur des fleurs donne la part de chaque allèle. Change l'effectif N et compare la vitesse à laquelle les îles perdent une couleur. Touche une île pour suivre sa courbe, glisse sur le graphique pour remonter le temps, glisse la maquette pour la tourner.",
  aRetenir:"Dérive : variation aléatoire des fréquences alléliques due à l'échantillonnage des gamètes, d'autant plus forte que l'effectif N est petit (variance ≈ p(1−p)/2N par génération). Sans sélection, la probabilité de fixation d'un allèle égale sa fréquence initiale ; l'hétérozygotie décroît comme H<sub>t</sub> = H<sub>0</sub>(1 − 1/2N)<sup>t</sup> (divisée par 2 en ≈ 1,4·N générations). Effet fondateur et goulot d'étranglement : réduction brutale et aléatoire de la diversité.",
  piege:"La dérive ne favorise pas l'allèle « le plus adapté » : elle est aveugle. Ce n'est pas de la sélection. Des populations identiques au départ divergent. Modèle de Wright-Fisher simplifié : effectif constant (sauf goulot), générations séparées, pas de sélection, de mutation ni de migration entre les îles. Dix fleurs au plus sont dessinées par île : elles montrent les proportions, pas l'effectif.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), seed = 4242, cache = {}, tr = null, cur = 0, play = true, hl = 7, drag = null, dn = null;
    var N = k.slider("Effectif N (individus diploïdes par île)", 5, 300, 5, 50, "", stop), p0 = k.slider("Fréquence initiale p₀ (allèle A, bleu)", 0.1, 0.9, 0.05, 0.5, "", stop), gob = k.toggle("Goulot d'étranglement (générations 40 à 49 : N = 5)", false, stop), vit = k.seg("Vitesse", [["l", "Lente"], ["r", "Rapide"]], "r", function(){ demo.stop(); });
    var bP = k.button("Pause", function(){ if (!demo.on && cur >= GM) cur = 0, play = true; else play = !play; }, true); k.button("Revenir au départ", function(){ demo.stop(); cur = 0; play = true; }); k.button("Nouveau tirage", function(){ seed += 1013; stop(); });
    var demo = D.demo(k, function(){ seed = 4242; hl = 7; p0.set(0.5); gob.set(false); vit.set("r"); play = true; orb.remet(); drive(0); }), ro = k.readouts(["Génération", "Part de A (île suivie)", "Îles toutes bleues · toutes jaunes", "H moyenne : observée · théorie"]), nt = D.note(k);
    function stop(){ demo.stop(); cur = 0; play = true; }
    function drive(t){ N.set(t < 13 ? 50 : 10); cur = t < 13 ? GM * D.u(t, 0.8, 10) : GM * D.u(t, 14.6, 20.2); }
    function Ng(g){ return gob.value && g >= 40 && g < 50 ? 5 : +N.value; }
    /* ---- tirages de Wright-Fisher : 2N allèles par génération, même générateur et mêmes graines que l'ancienne page ---- */
    function calc(){ var key = [N.value, p0.value, gob.value, seed].join("|"); if (cache[key]){ tr = cache[key]; return; } if (Object.keys(cache).length > 30) cache = {}; var rnd = rng(seed + N.value * 7 + Math.round(p0.value * 100) + (gob.value ? 5 : 0)), r, g, i; tr = cache[key] = [];
      for (r = 0; r < R; r++){ var n0 = 2 * Ng(0), a = [Math.round(p0.value * n0) / n0]; for (g = 1; g <= GM; g++){ var p = a[g - 1], n2 = 2 * Ng(g), y = 0; if (p > 0 && p < 1){ for (i = 0; i < n2; i++) if (rnd() < p) y++; } else y = p >= 1 ? n2 : 0; a.push(y / n2); } tr.push(a); } }
    function val(r, g){ var i = Math.min(GM - 1, Math.floor(g)); return D.lerp(tr[r][i], tr[r][i + 1], g - i); }
    var TI = [[0, "Vingt îles identiques : même fin ?"],
      [3.2, "Chaque île part de son côté", ["à chaque génération, les allèles sont tirés au hasard", "les allèles sont tirés au hasard"]],
      [10, [["10 îles", "#b3261e"], [" n'ont plus qu'une couleur", 0]], ["après 100 générations, sans aucune sélection"]],
      [13, "Et avec 10 plantes par île ?"],
      [16.4, "Tout va beaucoup plus vite"],
      [20.2, [["Les 20 îles", "#b3261e"], [" n'ont plus qu'une couleur", 0]], ["12 toutes bleues, 8 toutes jaunes"]],
      [23.6, [["Non : petite population, ", 0], ["grand hasard", "#b3261e"]], ["c'est la dérive : aucune couleur n'était meilleure"]]];
    /* ---- place des îles : 5 × 4 ---- */
    var PA = 0.93, A1 = 2.5 * PA + 0.06, B1 = 2 * PA + 0.06, RI = 0.425, IL = []; (function(){ for (var i = 0; i < R; i++) IL.push([((i % 5) - 2) * PA, (Math.floor(i / 5) - 1.5) * PA]); })();
    var FL = []; (function(){ for (var i = 0; i < 10; i++){ var r = 0.325 * Math.sqrt((i + 0.45) / 10), a = i * 2.39996; FL.push([r * Math.cos(a), r * Math.sin(a), 0.16 + 0.05 * ((i * 7) % 5) / 4]); } })();
    /* ---- gestes ---- */
    c.pointer(function(type, pt){ var p = V.pt(pt), bas = p.y > G.y0 - 6, A = G.A;
      if (type === "down") dn = p; if (type === "up" && dn && !bas && Math.hypot(p.x - dn.x, p.y - dn.y) < 6 && G.Y){ var bd = 34, b = -1; IL.forEach(function(q, i){ var s = G.Y.I(q[0], q[1], 0.1), d = Math.hypot(s[0] - p.x, (s[1] - p.y) * 1.5); if (d < bd){ bd = d; b = i; } }); if (b >= 0) hl = b; }
      if (orb.geste(type, p, bas)) return; var h = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 14 && p.y < A.B + 22; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : bas ? "default" : "grab"; return; }
      if (type === "down" && h){ demo.stop(); drag = true; play = false; } if (drag && (type === "down" || type === "drag")) cur = Math.round(D.clamp(A.ix(p.x), 0, GM)); if (type === "up") drag = null; });
    /* ---- maquette ---- */
    function decor(x, W){ var n = W.n, i, j; W.socle(x, -A1, A1, -B1, B1, {sol:n ? "#3f8fc0" : "#62b7e2", ep:0.20});
      x.strokeStyle = n ? "rgba(150,200,235,.30)" : "rgba(255,255,255,.55)"; x.lineWidth = 1.2; x.lineCap = "round"; for (i = 0; i < 46; i++){ var a = -A1 + 0.15 + (2 * A1 - 0.3) * ((i * 0.754878 + 0.2) % 1), b = -B1 + 0.15 + (2 * B1 - 0.3) * ((i * 0.56984 + 0.61) % 1); if (IL.some(function(q){ return Math.hypot(q[0] - a, q[1] - b) < RI + 0.10; })) continue; var p = W.I(a, b, 0); x.beginPath(); x.moveTo(p[0] - 5, p[1]); x.quadraticCurveTo(p[0] - 2.5, p[1] - 2.6, p[0], p[1]); x.quadraticCurveTo(p[0] + 2.5, p[1] - 2.6, p[0] + 5, p[1]); x.stroke(); }
      IL.forEach(function(q){ W.disque(x, q[0], q[1], 0, RI + 0.045, n ? "#58a5cf" : "#9bd6f0"); }); }
    function ile(x, W, q){ var n = W.n; W.cyl(x, q[0], q[1], 0, RI - 0.01, 0.045, n ? "#8d7a52" : "#e6cf9a", {haut:n ? "#a08c62" : "#f2e0b4"}); W.cyl(x, q[0], q[1], 0.045, RI - 0.06, 0.075, n ? "#3b6434" : "#79ad58", {haut:n ? "#477a3f" : "#a3d07f"}); }
    function fleur(x, W, a, b, h, r, bleu){ var p = W.I(a, b, 0.11), q = W.I(a, b, 0.11 + h), i, col = bleu ? BL : JA; x.strokeStyle = W.n ? "#2f5a2c" : "#3f7a35"; x.lineWidth = Math.max(1.1, W.S * 0.022); x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke();
      x.fillStyle = D.shade(col, -0.30); x.beginPath(); for (i = 0; i < 5; i++){ var g = i / 5 * TAU - 1.57, u = q[0] + Math.cos(g) * r * 0.62, v = q[1] + Math.sin(g) * r * 0.56 + 0.8; x.moveTo(u + r * 0.56, v); x.arc(u, v, r * 0.56, 0, TAU); } x.fill(); x.fillStyle = col; x.beginPath(); for (i = 0; i < 5; i++){ g = i / 5 * TAU - 1.57; u = q[0] + Math.cos(g) * r * 0.60; v = q[1] + Math.sin(g) * r * 0.54; x.moveTo(u + r * 0.54, v); x.arc(u, v, r * 0.54, 0, TAU); } x.fill(); D.disc(x, q[0], q[1], r * 0.34, bleu ? "#ffe9a8" : "#8a4b12"); }
    function anneau(x, W, q, r, col, w){ var p = W.I(q[0], q[1], 0); x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.ellipse(p[0], p[1], r * W.rx, r * W.ry, 0, 0, TAU); x.stroke(); }
    /* ---- dessin ---- */
    function render(){ calc(); var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), yc = G.y0 = mob ? 372 : 408, r, i, g0 = Math.round(cur), fb = 0, fj = 0, hs = 0, Ht = 2 * tr[0][0] * (1 - tr[0][0]); Q.fond(ctx, c.W, c.H);
      for (r = 0; r < R; r++){ var v = val(r, cur); if (v >= 1) fb++; else if (v <= 0) fj++; v = tr[r][g0]; hs += 2 * v * (1 - v); } for (i = 1; i <= g0; i++) Ht *= 1 - 1 / (2 * Ng(i)); var uni = fb + fj, T2 = Math.log(0.5) / Math.log(1 - 1 / (2 * N.value));
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, uni ? [[uni + (uni > 1 ? " îles sur 20" : " île sur 20"), "#b3261e"], [uni > 1 ? " : une seule couleur" : " : une seule couleur", 0]] : [["Génération " + g0 + " : ", 0], ["encore deux couleurs", "#0f7a5c"]], gob.value ? ["goulot : 5 plantes par île, générations 40 à 49"] : ["la diversité est divisée par 2 en " + D.fx(T2, T2 < 20 ? 1 : 0) + " générations environ", "diversité divisée par 2 en " + D.fx(T2, T2 < 20 ? 1 : 0) + " générations"]);
      /* la maquette */
      var haut = 82, bas = yc - 10, SS = Math.min((W - 22) / ((A1 + B1 + 0.1) * 2 * 0.8660), (bas - haut) / ((A1 + B1 + 0.1) + 0.55)), CY = haut + (A1 + B1) * 0.5 * SS + 0.42 * SS + ((bas - haut) - ((A1 + B1 + 0.1) + 0.55) * SS) / 2, pts = [[-A1, -B1, 0.3], [A1, -B1, 0.3], [A1, B1, -0.25], [-A1, B1, 0.3], [A1, -B1, -0.25], [-A1, B1, -0.25]], Y = G.Y = Q.cadre(SS, W / 2 - (A1 - B1) * 0.5 * 0.8660 * SS * 0, CY, dk, orb, pts, W, haut, bas);
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "mer", function(z){ decor(z, Y); });
        Y.trie(ctx, IL.map(function(q, r){ return [q[0], q[1], function(){ var v = val(r, cur), nf = Math.min(10, gob.value && cur >= 39.5 && cur < 49.5 ? 5 : N.value), nb = v <= 0 ? 0 : v >= 1 ? nf : D.clamp(Math.round(v * nf), 1, nf - 1), L = [], f = v >= 1 ? BL : v <= 0 ? JA : null;
          if (f){ anneau(ctx, Y, q, RI + 0.035, D.rgba("#ffffff", 0.9), 5); anneau(ctx, Y, q, RI + 0.035, f, 3.2); } if (r === hl){ anneau(ctx, Y, q, RI + 0.085, dk ? "#ffffff" : "#10305c", 2.2); } ile(ctx, Y, q);
          for (var i = 0; i < nf; i++) (function(i){ var z = FL[i], rg = (i * 7 + r * 3) % 10, rang = 0, j; for (j = 0; j < nf; j++) if ((j * 7 + r * 3) % 10 < rg) rang++; L.push([q[0] + z[0], q[1] + z[1], function(){ fleur(ctx, Y, q[0] + z[0], q[1] + z[1], z[2], Math.max(3.4, Y.S * 0.088), rang < nb); }]); })(i); Y.trie(ctx, L); }]; })); });
      if (!SFA.studio) orb.conseil(ctx, 92, yc - 18, T0);
      /* ---- carte : les vingt courbes ---- */
      var bx = 14, bw = W - 28; Q.carte(ctx, bx, yc, bw, H - yc - 14); D.T(ctx, "part du bleu", bx + 14, yc + 19, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, Ng(Math.min(g0, GM)) + " plantes par île", bx + bw - 14, yc + 19, {s:15, w:800, c:D.INK, a:"right"});
      var A = G.A = D.plot(ctx, {L:bx + 50, R:bx + bw - 92, T:yc + 42, B:H - 58, x0:0, x1:GM, y0:0, y1:1, xt:[0, 20, 40, 60, 80, 100].map(function(z){ return [z, null]; }), yt:[0, 0.5, 1].map(function(z){ return [z, null]; })}); [0, 50, 100].forEach(function(z){ D.T(ctx, String(z), A.X(z), A.B + 14, {s:14, w:600, c:D.MUT}); }); [[0, "0 %"], [0.5, "50 %"], [1, "100 %"]].forEach(function(z){ D.T(ctx, z[1], A.L - 6, A.Y(z[0]), {s:z[0] === 1 ? 12.6 : 13.5, w:600, c:D.MUT, a:"right"}); });
      D.T(ctx, "générations", A.X(50), A.B + 30, {s:14, w:700, c:D.MUT}); if (gob.value){ ctx.fillStyle = "rgba(200,55,45,.12)"; ctx.fillRect(A.X(40), A.T, A.X(50) - A.X(40), A.B - A.T); }
      function courbe(r, col, w, al){ var P = [], i; for (i = 0; i <= Math.floor(cur); i++) P.push([A.X(i), A.Y(tr[r][i])]); if (cur > Math.floor(cur)) P.push([A.X(cur), A.Y(val(r, cur))]); ctx.save(); ctx.globalAlpha *= al; if (P.length > 1) D.line(ctx, P, col, w); ctx.restore(); }
      for (r = 0; r < R; r++) if (r !== hl){ v = val(r, cur); courbe(r, v >= 1 ? BL : v <= 0 ? "#d99200" : D.MUT, 1.5, v >= 1 || v <= 0 ? 0.75 : 0.55); } courbe(hl, D.INK, 3.2, 1); if (gob.value) D.T(ctx, "goulot", A.X(45), A.T - 10, {s:14, w:800, c:D.RED});
      D.line(ctx, [[A.X(cur), A.T - 3], [A.X(cur), A.B]], D.MUT, 1.2, [4, 4]); D.dot(ctx, A.X(cur), A.Y(val(hl, cur)), D.INK, 6);
      var xr = bx + bw - 12; D.T(ctx, fb + (fb > 1 ? " bleues" : " bleue"), xr, A.T + 1, {s:15, w:800, c:BL, a:"right"}); D.T(ctx, (R - uni) + (R - uni > 1 ? " mêlées" : " mêlée"), xr, (A.T + A.B) / 2, {s:15, w:800, c:D.MUT, a:"right"}); D.T(ctx, fj + (fj > 1 ? " jaunes" : " jaune"), xr, A.B - 2, {s:15, w:800, c:OC, a:"right"});
      V.end();
      /* cases et note */
      bP.textContent = !demo.on && cur >= GM ? "▶ Rejouer" : play ? "Pause" : "Reprendre"; ro.set(0, g0 + " / " + GM); ro.set(1, D.fx(tr[hl][g0], 2)); ro.set(2, tr.filter(function(a){ return a[g0] >= 1; }).length + " · " + tr.filter(function(a){ return a[g0] <= 0; }).length + " (sur 20)"); ro.set(3, D.fx(hs / R, 3) + " · " + D.fx(Ht, 3));
      nt("Bleu : allèle A ; jaune : allèle a. Trait épais : l'île cerclée. " + (on ? "Les deux essais partent de 50 % de bleu partout ; seul l'effectif change." : "Une île devient toute bleue avec une probabilité égale à la part de bleu au départ : ici " + D.nz(p0.value * 100, 0) + " %.")); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); orb.pas(dt); if (play){ T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag && cur < GM) cur = Math.min(GM, cur + dt * (vit.value === "l" ? 3 : 13)); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c10-derive> */

/* 3. Sélection naturelle */
SFA.sim({
  id:"ub-c10-selection", ch:"c10", tag:"Sélection",
  titre:"Sélection naturelle : avantage de l'hétérozygote",
  resume:"Naissances, survie selon la valeur sélective, gamètes : la drépanocytose se maintient là où sévit le paludisme. Glisse les w directement sur le dessin.",
  but:"Chaque génération : les génotypes naissent en proportions de Hardy-Weinberg, une partie meurt selon sa valeur sélective w (glisse les barres w sur le dessin), les survivants donnent les gamètes. Défi : avec w(Aa) = 1 et w(aa) = 0,2, trouve w(AA) pour que l'allèle a (HbS) se stabilise à q̂ = 0,10.",
  aRetenir:"Valeur sélective (fitness) w : survie et reproduction relatives. q' = (pq·w<sub>Aa</sub> + q²·w<sub>aa</sub>) / w̄ avec w̄ = p²w<sub>AA</sub> + 2pq·w<sub>Aa</sub> + q²w<sub>aa</sub>. Si w<sub>Aa</sub> dépasse les deux homozygotes, un équilibre stable polymorphe existe : q̂ = (w<sub>Aa</sub> − w<sub>AA</sub>) / (2w<sub>Aa</sub> − w<sub>AA</sub> − w<sub>aa</sub>) = s/(s + t) avec s = 1 − w<sub>AA</sub>, t = 1 − w<sub>aa</sub>. Drépanocytose : l'hétérozygote HbAS est protégé du paludisme grave, l'homozygote SS est très défavorisé : l'allèle S se maintient dans les régions impaludées.",
  piege:"Contre un allèle récessif létal (w<sub>aa</sub> = 0), la fréquence de a diminue lentement quand a est rare (les hétérozygotes l'abritent) : q<sub>t</sub> = q₀ / (1 + t·q₀). Les valeurs de w de la drépanocytose sont des ordres de grandeur pédagogiques, variables selon l'environnement. Modèle déterministe (population infinie, panmixie).",
  build:function(k,S){
    var pal = S.draw.palette, c = k.canvas(560), wA, wH, wa, g = 0, u = 0, playing = true, tr = [], key = "", geo = null, drag = null, bPlay;
    touch(c);
    var pre = k.select("Situation type", [["c","Personnalisée"],["s","Drépanocytose en zone impaludée (HbA = A, HbS = a)"],["l","Contre un allèle récessif létal"],["d","Avantage de l'allèle dominant A"],["n","Neutre"]], "s", function(v){
      var P = {s:[0.85,1,0.2], l:[1,1,0], d:[1,1,0.7], n:[1,1,1]}[v];
      if (P){ wA.set(P[0]); wH.set(P[1]); wa.set(P[2]); }
    });
    wA = k.slider("w(AA)", 0, 1, 0.01, 0.85, "");
    wH = k.slider("w(Aa)", 0, 1, 0.01, 1, "");
    wa = k.slider("w(aa)", 0, 1, 0.01, 0.2, "");
    var q0 = k.slider("q₀ (fréquence initiale de a)", 0.01, 0.99, 0.01, 0.02, "");
    var gens = k.slider("Générations", 10, 200, 10, 60, "");
    var vit = k.seg("Animation", [["l","Lente (une génération à la fois)"],["r","Rapide"]], "l");
    bPlay = k.button("▶ Lancer", function(){ if (g >= gens.value){ g = 0; } playing = !playing; u = 0; }, true);
    k.button("↺ Génération 0", function(){ g = 0; u = 1; playing = false; });
    var ro = k.readouts(["Génération", "q = fréquence de a", "q̂ d'équilibre", "w̄", "Régime"]);
    var note = k.note("", "");
    function W3(){ return [wA.value, wH.value, wa.value]; }
    function step(q){ var p = 1 - q, w = W3(), wb = p * p * w[0] + 2 * p * q * w[1] + q * q * w[2]; return wb > 0 ? (p * q * w[1] + q * q * w[2]) / wb : q; }
    function traj(){ tr = [q0.value]; for (var i = 0; i < gens.value; i++) tr.push(step(tr[i])); }
    function check(){ var kk = [W3().join(","), q0.value, gens.value].join("|"); if (kk !== key){ key = kk; traj(); if (g > gens.value) g = gens.value; } }
    function setW(i, v){ v = Math.max(0, Math.min(1, Math.round(v * 100) / 100)); [wA, wH, wa][i].set(v); pre.set("c"); }
    c.pointer(function(t, p){
      if (!geo) return;
      if (t === "down"){ drag = null;
        for (var i = 0; i < 3; i++){ var b = geo.bars[i]; if (p.x > b.x - 10 && p.x < b.x + b.w + 10 && Math.abs(p.y - b.y) < 16) drag = {k:"w", i:i}; }
        if (!drag && geo.ax && p.y > geo.ax.T - 8){ drag = Math.abs(p.x - geo.ax.X(0)) < 22 ? {k:"q0"} : {k:"t"}; }
      }
      if ((t === "down" || t === "drag") && drag){
        if (drag.k === "w"){ var bb = geo.bars[drag.i]; setW(drag.i, (p.x - bb.x) / bb.w); }
        else if (drag.k === "q0"){ q0.set(Math.max(0.01, Math.min(0.99, Math.round(geo.ax.iy(p.y) * 100) / 100))); g = 0; u = 1; playing = false; }
        else { g = Math.max(0, Math.min(gens.value, Math.round(geo.ax.ix(p.x)))); u = 1; playing = false; }
        k.redraw();
      }
      if (t === "up") drag = null;
    });
    function rbc(x, y, r, kind){ var ctx = c.ctx; ctx.save();
      if (kind === 2){ ctx.translate(x, y); ctx.rotate(-0.5); ctx.beginPath(); ctx.moveTo(-r * 1.1, 0); ctx.quadraticCurveTo(0, -r * 1.25, r * 1.1, 0); ctx.quadraticCurveTo(0, -r * 0.35, -r * 1.1, 0); ctx.closePath(); ctx.fillStyle = "#b8323d"; ctx.fill(); ctx.strokeStyle = "#7a1d26"; ctx.lineWidth = 1; ctx.stroke(); }
      else { var gr = ctx.createRadialGradient(x, y, r * .1, x, y, r); gr.addColorStop(0, "#f2a7ab"); gr.addColorStop(.5, "#d94a52"); gr.addColorStop(1, "#a8313a"); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, r, 0, PI2); ctx.fill(); ctx.strokeStyle = "#7a1d26"; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.restore(); }
    function mosquito(x, y){ var ctx = c.ctx; ctx.save(); ctx.strokeStyle = "#3b3f46"; ctx.fillStyle = "#3b3f46"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(x, y, 7, 2.2, -0.3, 0, PI2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - 7, y + 2); ctx.lineTo(x - 13, y + 5); ctx.moveTo(x - 2, y); ctx.lineTo(x - 5, y + 8); ctx.moveTo(x + 2, y - 1); ctx.lineTo(x + 2, y + 8); ctx.moveTo(x + 5, y - 2); ctx.lineTo(x + 9, y + 6); ctx.stroke();
      ctx.fillStyle = "rgba(160,190,230,.6)"; ctx.beginPath(); ctx.ellipse(x - 1, y - 5, 5, 2.5, -0.9, 0, PI2); ctx.fill(); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, i, w = W3(), dr = pre.value === "s";
      c.clear();
      var q = tr[g], p = 1 - q, fb = [p * p, 2 * p * q, q * q], wb = fb[0] * w[0] + fb[1] * w[1] + fb[2] * w[2], qn = g < gens.value ? tr[g + 1] : step(q);
      var e = Math.max(0, Math.min(1, u)), ph1 = Math.min(1, e / 0.35), ph2 = Math.max(0, Math.min(1, (e - 0.35) / 0.35)), ph3 = Math.max(0, Math.min(1, (e - 0.7) / 0.3));
      var phase = e < 0.35 ? "1. naissances (p², 2pq, q²)" : e < 0.7 ? "2. sélection : survie ∝ w" : "3. survivants → gamètes : nouveau q";
      S.draw.text(c, "Génération " + g + " · " + phase, 6, 12, {size:11.5, align:"left", color:pal.ink});
      /* pool de gamètes */
      var qq = q + (qn - q) * ph3, px = W - 22, py = 40;
      ctx.save(); ctx.beginPath(); ctx.moveTo(px, py); ctx.arc(px, py, 15, -Math.PI / 2, -Math.PI / 2 + PI2 * (1 - qq)); ctx.closePath(); ctx.fillStyle = CA; ctx.fill();
      ctx.beginPath(); ctx.moveTo(px, py); ctx.arc(px, py, 15, -Math.PI / 2 + PI2 * (1 - qq), -Math.PI / 2 + PI2); ctx.closePath(); ctx.fillStyle = Ca; ctx.fill(); ctx.restore();
      S.draw.text(c, "gamètes", px - 4, py + 24, {size:9.5, color:pal.grey}); S.draw.text(c, "q = " + S.fmt(qq, 3), W - 4, py + 38, {size:10, align:"right", color:"#a8740c"});
      var colW = (W - 70) / 3, nm = ["AA", "Aa", "aa"], sub = dr ? ["HbA/HbA", "HbA/HbS", "HbS/HbS"] : ["", "", ""], cause = dr ? ["paludisme", "", "anémie falciforme"] : ["", "", ""], base = 250, hmax = 130, bars = [];
      for (i = 0; i < 3; i++){
        var x0 = 6 + i * colW, cx = x0 + colW / 2;
        /* en-tête */
        if (dr){ if (i === 0) rbc(x0 + 12, 36, 8, 0); else if (i === 1){ rbc(x0 + 8, 36, 7, 0); rbc(x0 + 20, 38, 7, 2); } else rbc(x0 + 12, 37, 8, 2); }
        else ind(c, x0 + 12, 36, 8, i < 2 ? 1 : 0, i === 0 ? 1 : 0);
        S.draw.text(c, nm[i], x0 + 30, 31, {size:13, align:"left", math:true});
        if (sub[i]) S.draw.text(c, sub[i], x0 + 30, 45, {size:9, align:"left", color:pal.grey, weight:600});
        /* barre de valeur sélective (manipulable) */
        var bx = x0 + 8, bw = colW - 20, by = 72;
        S.draw.text(c, "w = " + S.fmt(w[i], 2), bx, by - 11, {size:10.5, align:"left", color:pal.green});
        ctx.fillStyle = "#e3e7ed"; S.draw.rrect(c, bx, by - 4, bw, 8, 4); ctx.fill(); ctx.fillStyle = pal.green; S.draw.rrect(c, bx, by - 4, Math.max(8, bw * w[i]), 8, 4); ctx.fill();
        S.draw.dot(c, bx + bw * w[i], by, 6.5, pal.green);
        bars.push({x:bx, w:bw, y:by});
        /* population : naissances puis survivants */
        var hb = fb[i] * hmax * ph1, hs = hb * w[i], bwid = Math.min(46, colW * 0.5), lx = cx - bwid / 2;
        ctx.fillStyle = i === 0 ? "#cfe0f8" : i === 1 ? "#e6dcf4" : "#f8e3b8"; ctx.fillRect(lx, base - hb, bwid, hb);
        if (ph2 > 0 && hb > 0){
          var dead = (hb - hs) * ph2;
          ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = "#fff"; ctx.fillRect(lx, base - hb, bwid, dead); ctx.strokeStyle = "rgba(192,50,29,.55)"; ctx.lineWidth = 1;
          for (var hh = 0; hh < dead; hh += 5){ ctx.beginPath(); ctx.moveTo(lx, base - hb + hh); ctx.lineTo(lx + bwid, base - hb + hh + 5); ctx.stroke(); } ctx.restore();
          if (dead > 3){ ctx.strokeStyle = pal.red; ctx.lineWidth = 1.2; ctx.strokeRect(lx, base - hb, bwid, dead); }
          if (cause[i] && w[i] < 0.99 && ph2 > 0.3){ if (i === 0) mosquito(lx + bwid + 10, base - hb - 4); S.draw.text(c, cause[i], cx, base - hb - 18, {size:9.5, color:pal.red}); }
        }
        ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.lineWidth = 1; ctx.strokeRect(lx, base - hb, bwid, hb);
        S.draw.text(c, S.fmt(fb[i] * 100, fb[i] < 0.1 ? 1 : 0) + " %", cx, base + 12, {size:10.5, color:pal.ink});
        if (ph2 > 0.5) S.draw.text(c, "survivants " + S.fmt(fb[i] * w[i] * 100, fb[i] * w[i] < 0.1 ? 1 : 0) + " %", cx, base + 25, {size:9.5, color:pal.green, weight:600});
      }
      S.draw.line(c, 6, base, W - 64, base, "#a3adba", 1);
      geo = {bars:bars, ax:null};
      /* graphique q(t) */
      var top = 286, ax = axIn(S, c, {x:0, y:top, w:W, h:H - top}, {x0:0, x1:gens.value, y0:0, y1:1, xl:"générations", yl:"q (fréquence de a)", stepY:0.25, pt:18});
      geo.ax = ax;
      var den = 2 * w[1] - w[0] - w[2], qh = NaN, regime;
      if (w[1] > w[0] && w[1] > w[2]){ qh = (w[1] - w[0]) / den; regime = "Avantage de l'hétérozygote : polymorphisme stable"; }
      else if (w[1] < w[0] && w[1] < w[2]){ qh = (w[1] - w[0]) / den; regime = "Désavantage de l'hétérozygote : équilibre instable"; }
      else if (w[0] === w[1] && w[1] === w[2]) regime = "Neutre : q ne change pas";
      else regime = w[2] > w[0] ? "Directionnelle : a tend à se fixer" : "Directionnelle : a tend à disparaître";
      if (!isNaN(qh) && qh >= 0 && qh <= 1){ S.draw.line(c, ax.L, ax.Y(qh), ax.R, ax.Y(qh), pal.red, 1.5, [5, 4]); S.draw.text(c, "q̂ = " + S.fmt(qh, 3), ax.R - 4, ax.Y(qh) - 9, {size:10.5, color:pal.red, align:"right", halo:true}); }
      clip(c, ax);
      var all = tr.map(function(v, j){ return [ax.X(j), ax.Y(v)]; }); poly(c, all, pal.acc, 1.6, [3, 4], 0.45);
      poly(c, all.slice(0, g + 1), pal.acc, 3);
      c.ctx.restore();
      S.draw.dot(c, ax.X(g), ax.Y(q), 6, pal.acc);
      S.draw.dot(c, ax.X(0), ax.Y(q0.value), 5, pal.ink); S.draw.text(c, "q₀ ↕", ax.X(0) + 8, ax.Y(q0.value) - 11, {size:10, align:"left", color:pal.ink, halo:true});
      ro.set(0, g + " / " + gens.value); ro.set(1, S.fmt(q, 3) + " (p = " + S.fmt(p, 3) + ")"); ro.set(2, isNaN(qh) ? "—" : S.fmt(qh, 3)); ro.set(3, S.fmt(wb, 3)); ro.set(4, regime);
      playLabel(bPlay, playing);
      var ok = !isNaN(qh) && w[1] > w[0] && w[1] > w[2] && Math.abs(qh - 0.1) <= 0.005;
      note.set(ok ? "✓ <b>Défi réussi</b> : q̂ = " + S.fmt(qh, 3) + ". Avec t = 1 − w(aa) = " + S.fmt(1 - w[2], 2) + ", il suffit d'un désavantage s = 1 − w(AA) = " + S.fmt(1 - w[0], 2) + " des homozygotes AA (paludisme) pour maintenir HbS à 10 % : q̂ = s/(s + t)."
        : "◎ <b>Défi</b> : avec w(Aa) = 1 et w(aa) = 0,2, trouve w(AA) pour que l'allèle a se stabilise à q̂ = 0,10 (± 0,005). Glisse les barres w sur le dessin ; q̂ actuel : " + (isNaN(qh) ? "pas d'équilibre polymorphe" : S.fmt(qh, 3)) + ".", ok ? "ok" : "");
    }
    k.draw(function(){ check(); render(); });
    var lp = k.loop(function(dt){
      if (playing){ if (vit.value === "r"){ u = 1; g = Math.min(gens.value, g + 1); if (g >= gens.value) playing = false; }
        else { u += dt / 1.8; if (u >= 1){ if (g < gens.value){ g++; u = 0; } else { u = 1; playing = false; } } } }
      render();
    }); lp.play();
  }
});

/* 4. Croissance de population */
SFA.sim({
  id:"ub-c10-logistique", ch:"c10", tag:"Écologie",
  titre:"Croissance exponentielle et logistique ; instabilité du modèle discret",
  resume:"Une boîte de Petri qui se remplit : divisions, ressources qui s'épuisent, capacité de charge K, point d'inflexion ; cycles et chaos du modèle de Ricker.",
  but:"Lance le temps : les cellules se divisent dans la boîte et la gélose s'épuise. Glisse la droite K ou le point N₀ sur le graphique, ou glisse le long du temps. Défi (continu) : trouve r pour que N atteigne K/2 à t = 10. Défi (discret) : trouve le plus petit r qui fait osciller la population.",
  aRetenir:"Exponentielle : dN/dt = rN. Logistique : dN/dt = rN(1 − N/K), N(t) = K / (1 + ((K − N₀)/N₀)·e<sup>−rt</sup>). Vitesse maximale rK/4 pour N = K/2 (point d'inflexion), atteint à t = ln((K − N₀)/N₀)/r. Modèle discret de Ricker N<sub>t+1</sub> = N<sub>t</sub>·e<sup>r(1−N<sub>t</sub>/K)</sup> : équilibre stable si r &lt; 2, cycles de période 2 puis 4 au-delà, comportement chaotique vers r ≈ 2,7.",
  piege:"K n'est pas un maximum « absolu » : c'est l'équilibre dépendant des ressources. Le taux de croissance par individu diminue avec la densité (rétroaction négative) ; la population totale accélère puis ralentit. Dans le modèle discret, un grand r déstabilise : la population dépasse K puis s'effondre. Le dessin est schématique (un point représente plusieurs individus).",
  build:function(k,S){
    var pal = S.draw.palette, c = k.canvas(560), t = 0, playing = true, cells = [], clock = 0, rs = rng(99), geo = null, drag = null, bPlay, key = "";
    touch(c);
    var mode = k.seg("Modèle", [["c","Continu (logistique)"],["d","Discret (Ricker)"]], "c");
    var r = k.slider("Taux de croissance r", 0.1, 3, 0.05, 0.5, "");
    var K = k.slider("Capacité de charge K", 100, 1000, 50, 500, "");
    var n0 = k.slider("Effectif initial N₀", 1, 200, 1, 10, "");
    var T = k.slider("Durée", 20, 100, 10, 40, "");
    bPlay = k.button("▶ Lancer", function(){ if (t >= T.value) t = 0; playing = !playing; }, true);
    k.button("↺ t = 0", function(){ t = 0; playing = false; });
    var ro = k.readouts(["Temps t", "N(t)", "Vitesse max rK/4", "N = K/2 atteint à", "Comportement"]);
    var note = k.note("", "");
    function N0(){ return Math.min(n0.value, K.value * 1.5); }
    function Nc(x){ var a = N0(); return K.value / (1 + (K.value - a) / a * Math.exp(-r.value * x)); }
    function seqD(n){ var a = [N0()]; for (var i = 1; i <= n; i++){ var v = a[i - 1]; a.push(v * Math.exp(r.value * (1 - v / K.value))); } return a; }
    function Nnow(){ return mode.value === "c" ? Nc(t) : seqD(Math.floor(t))[Math.floor(t)]; }
    c.pointer(function(tp, p){
      if (!geo) return;
      var ax = geo.ax;
      if (tp === "down"){
        drag = null;
        if (p.y > ax.T - 10){
          if (Math.hypot(p.x - ax.X(0), p.y - ax.Y(N0())) < 16) drag = "n0";
          else if (Math.abs(p.y - ax.Y(K.value)) < 10 && p.x > ax.L + 20) drag = "K";
          else drag = "t";
        } else if (Math.hypot(p.x - geo.cx, p.y - geo.cy) < geo.R){ if (t >= T.value) t = 0; playing = !playing; }
      }
      if ((tp === "down" || tp === "drag") && drag){
        if (drag === "n0"){ n0.set(Math.max(1, Math.min(200, Math.round(ax.iy(p.y))))); t = 0; }
        else if (drag === "K"){ K.set(Math.max(100, Math.min(1000, Math.round(ax.iy(p.y) / 50) * 50))); }
        else { t = Math.max(0, Math.min(T.value, ax.ix(p.x))); if (mode.value === "d") t = Math.round(t); playing = false; }
        k.redraw();
      }
      if (tp === "up") drag = null;
    });
    function syncCells(N, dt){
      var scale = K.value / 120, target = Math.min(420, Math.round(N / scale)), alive = cells.filter(function(z){ return z.die == null; });
      var R = geo.R - 7;
      function inside(x, y){ return Math.hypot(x - geo.cx, y - geo.cy) < R; }
      var add = target - alive.length;
      for (var i = 0; i < add; i++){
        var par = alive.length ? alive[Math.floor(rs() * alive.length)] : null, x, y, tries = 0;
        if (par && rs() < 0.45) par = null;
        do { var a = rs() * PI2, d = par ? 7 + rs() * 12 : Math.sqrt(rs()) * R; x = (par ? par.x : geo.cx) + Math.cos(a) * d; y = (par ? par.y : geo.cy) + Math.sin(a) * d; tries++; } while (!inside(x, y) && tries < 12);
        if (!inside(x, y)){ var a2 = rs() * PI2, d2 = Math.sqrt(rs()) * R; x = geo.cx + Math.cos(a2) * d2; y = geo.cy + Math.sin(a2) * d2; }
        var z = {x:x, y:y, fx:par ? par.x : x, fy:par ? par.y : y, b:clock}; cells.push(z); alive.push(z);
      }
      for (i = 0; i < -add; i++){ var j = Math.floor(rs() * alive.length); alive[j].die = clock; alive.splice(j, 1); }
      cells = cells.filter(function(z){ return z.die == null || clock - z.die < 0.5; });
    }
    function render(dt){
      var ctx = c.ctx, W = c.W, H = c.H, i, disc = mode.value === "d", N = Nnow(), Kv = K.value;
      clock += dt || 0;
      c.clear();
      var kk = [mode.value, r.value, Kv, n0.value].join("|"); if (kk !== key){ key = kk; cells = []; rs = rng(99); }
      /* ---- boîte de Petri ---- */
      var top = 236, Rd = Math.max(70, Math.min(100, W * 0.27)), cx = Rd + 10, cy = 20 + Rd + 6;
      geo = {cx:cx, cy:cy, R:Rd, ax:null};
      S.draw.text(c, disc ? "Générations successives (Ricker)" : "Culture en boîte de Petri", 6, 12, {size:11.5, align:"left", color:pal.ink});
      var dep = Math.max(0, Math.min(1, N / Kv)), g1 = ctx.createRadialGradient(cx - Rd * .3, cy - Rd * .3, 4, cx, cy, Rd);
      var rich = [246, 226, 168], poor = [214, 210, 198], mix = function(j){ return Math.round(rich[j] + (poor[j] - rich[j]) * dep); };
      g1.addColorStop(0, "rgb(" + Math.min(255, mix(0) + 8) + "," + Math.min(255, mix(1) + 10) + "," + Math.min(255, mix(2) + 14) + ")"); g1.addColorStop(1, "rgb(" + mix(0) + "," + mix(1) + "," + mix(2) + ")");
      ctx.fillStyle = g1; ctx.beginPath(); ctx.arc(cx, cy, Rd, 0, PI2); ctx.fill();
      ctx.strokeStyle = "#9fb0c4"; ctx.lineWidth = 4; ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, Rd - 4, -2.6, -1.2); ctx.stroke();
      syncCells(N, dt || 0);
      cells.forEach(function(z){ var a = Math.min(1, (clock - z.b) / 0.35), al = z.die != null ? Math.max(0, 1 - (clock - z.die) / 0.5) : 1, x = z.fx + (z.x - z.fx) * a, y = z.fy + (z.y - z.fy) * a;
        ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = z.die != null ? "#9a9a9a" : "#6b8e23"; ctx.beginPath(); ctx.ellipse(x, y, 4.2, 3, (z.x * 7) % 3, 0, PI2); ctx.fill(); ctx.strokeStyle = "rgba(60,90,20,.6)"; ctx.lineWidth = 0.8; ctx.stroke();
        if (a < 1){ ctx.strokeStyle = "rgba(107,142,35,.6)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(z.fx, z.fy); ctx.lineTo(x, y); ctx.stroke(); } ctx.restore(); });
      S.draw.text(c, "N ≈ " + S.fmt(N, 0) + " · 1 point ≈ " + S.fmt(Kv / 120, 1) + " ind.", cx, cy + Rd + 12, {size:10, color:pal.grey});
      S.draw.label(c, "ressources : " + (dep < 0.3 ? "abondantes" : dep < 0.85 ? "en baisse" : "limitantes"), cx, cy - Rd + 18, {size:9.5, color:dep < 0.85 ? "#8a6d1c" : pal.red, fill:"rgba(255,255,255,.9)"});
      /* ---- petit graphique à droite : dN/dt = f(N) ou carte de retour ---- */
      var rx = cx + Rd + 14, rw = W - rx - 4;
      if (rw > 110){
        if (!disc){
          var a2 = axIn(S, c, {x:rx, y:6, w:rw, h:top - 6}, {x0:0, x1:Kv * 1.1, y0:0, y1:r.value * Kv / 4 * 1.25, xl:"N", yl:"dN/dt", pl:38, pt:16, pb:30});
          S.draw.fn(c, a2, function(x){ return r.value * x * (1 - x / Kv); }, pal.green, 2.2);
          S.draw.line(c, a2.X(Kv / 2), a2.T, a2.X(Kv / 2), a2.B, pal.grey, 1, [3, 3]); S.draw.text(c, "K/2", a2.X(Kv / 2), a2.B - 8, {size:9.5, color:pal.grey, halo:true});
          S.draw.dot(c, a2.X(Math.min(N, Kv * 1.1)), a2.Y(Math.max(0, r.value * N * (1 - N / Kv))), 5.5, pal.red);
        } else {
          var sq = seqD(Math.max(1, Math.floor(t))), mxv = Math.max(Kv * 2, Math.max.apply(null, sq) * 1.05), a3 = axIn(S, c, {x:rx, y:6, w:rw, h:top - 6}, {x0:0, x1:mxv, y0:0, y1:mxv, xl:"Nₜ", yl:"Nₜ₊₁", pl:38, pt:16, pb:30});
          S.draw.fn(c, a3, function(x){ return x; }, pal.grey, 1, [3, 3]);
          S.draw.fn(c, a3, function(x){ return x * Math.exp(r.value * (1 - x / Kv)); }, pal.green, 2.2);
          clip(c, a3); var pts = [[a3.X(sq[0]), a3.Y(0)]];
          for (i = 0; i < Math.floor(t) && i + 1 < sq.length; i++){ pts.push([a3.X(sq[i]), a3.Y(sq[i + 1])]); pts.push([a3.X(sq[i + 1]), a3.Y(sq[i + 1])]); }
          poly(c, pts, pal.red, 1.4); ctx.restore();
          S.draw.text(c, "toile d'araignée", a3.R - 4, a3.T + 6, {size:9.5, align:"right", color:pal.red, halo:true});
        }
      }
      /* ---- N(t) ---- */
      var ymax = Math.max(Kv * 1.6, 200, n0.value * 1.1, disc && r.value > 1 ? Kv * Math.exp(r.value - 1) / r.value * 1.1 : 0);
      var ax = axIn(S, c, {x:0, y:top, w:W, h:H - top}, {x0:0, x1:T.value, y0:0, y1:ymax, xl:"t", yl:"N", stepX:T.value > 50 ? 20 : 10, pt:18});
      geo.ax = ax;
      S.draw.line(c, ax.L, ax.Y(Kv), ax.R, ax.Y(Kv), pal.grey, 1.8, [6, 4]); S.draw.label(c, "K = " + Kv + " ↕", ax.R - 4, ax.Y(Kv) - 11, {align:"right", size:10, color:pal.grey});
      var beh = "", tinf = NaN, a0 = N0();
      if (!disc){
        S.draw.fn(c, ax, function(x){ return a0 * Math.exp(r.value * x); }, pal.red, 1.6, [4, 4]);
        S.draw.fn(c, ax, function(x){ return x <= t ? NaN : Nc(x); }, pal.acc, 1.6, [2, 4]);
        S.draw.fn(c, ax, function(x){ return x <= t + 1e-9 ? Nc(x) : NaN; }, pal.acc, 3);
        S.draw.text(c, "exponentielle", ax.X(Math.min(T.value * 0.25, Math.log(ymax * 0.8 / a0) / r.value)), ax.Y(ymax * 0.82), {size:10, color:pal.red, halo:true});
        if (a0 < Kv / 2){ tinf = Math.log((Kv - a0) / a0) / r.value; if (tinf <= T.value){ S.draw.line(c, ax.X(tinf), ax.Y(Kv / 2), ax.X(tinf), ax.B, pal.green, 1.2, [3, 3]); S.draw.dot(c, ax.X(tinf), ax.Y(Kv / 2), 4.5, pal.green); S.draw.text(c, "K/2 à t = " + S.fmt(tinf, 1), ax.X(tinf) + 6, ax.Y(Kv / 2) + 12, {size:10, align:"left", color:pal.green, halo:true}); } }
        beh = "Convergence vers K";
      } else {
        var sd = seqD(T.value); clip(c, ax);
        poly(c, sd.map(function(v, j){ return [ax.X(j), ax.Y(v)]; }), pal.acc, 1.2, [2, 3], 0.6);
        sd.forEach(function(v, j){ if (j <= t){ S.draw.line(c, ax.X(j), ax.B, ax.X(j), ax.Y(v), "rgba(31,75,158,.25)", 1); S.draw.dot(c, ax.X(j), ax.Y(v), 3, pal.acc); } });
        ctx.restore();
        beh = r.value <= 2 ? "Équilibre stable" : r.value < 2.52 ? "Cycle de période 2" : r.value < 2.69 ? "Cycles de période ≥ 4" : "Chaotique";
      }
      S.draw.line(c, ax.X(t), ax.T, ax.X(t), ax.B, pal.ink, 1, [4, 3]);
      S.draw.dot(c, ax.X(t), ax.Y(Math.min(N, ymax)), 6, pal.acc);
      S.draw.dot(c, ax.X(0), ax.Y(a0), 5.5, pal.ink); S.draw.text(c, "N₀ ↕", ax.X(0) + 9, ax.Y(a0) - 11, {size:10, align:"left", halo:true});
      ro.set(0, S.fmt(t, disc ? 0 : 1)); ro.set(1, S.fmt(N, 0));
      ro.set(2, disc ? "— (continu)" : S.fmt(r.value * Kv / 4, 1) + " ind./unité"); ro.set(3, disc ? "— (continu)" : a0 < Kv / 2 ? "t = " + S.fmt(tinf, 1) : "déjà dépassé"); ro.set(4, beh);
      playLabel(bPlay, playing);
      var ok, msg;
      if (!disc){ ok = !isNaN(tinf) && Math.abs(tinf - 10) <= 0.5;
        msg = ok ? "✓ <b>Défi réussi</b> : N = K/2 à t = " + S.fmt(tinf, 2) + ". C'est le point d'inflexion : la croissance y est la plus rapide (rK/4 = " + S.fmt(r.value * Kv / 4, 1) + " ind./unité de temps), visible au sommet de la parabole dN/dt."
          : "◎ <b>Défi</b> : trouve r pour que la population atteigne K/2 à t = 10 (± 0,5). Indice : t = ln((K − N₀)/N₀)/r. Actuellement : " + (isNaN(tinf) ? "N₀ ≥ K/2" : "t = " + S.fmt(tinf, 2)) + "."; }
      else { ok = r.value > 2 && r.value <= 2.05 + 1e-9;
        msg = ok ? "✓ <b>Défi réussi</b> : dès r &gt; 2, l'équilibre K devient instable : la population oscille entre deux valeurs (cycle de période 2), visible dans la toile d'araignée."
          : "◎ <b>Défi</b> : en mode discret, trouve la plus petite valeur de r (pas de 0,05) pour laquelle la population ne se stabilise plus mais oscille. Lance le temps et regarde la toile d'araignée."; }
      note.set(msg, ok ? "ok" : "");
    }
    k.draw(function(){ if (t > T.value) t = T.value; render(0); });
    var lp = k.loop(function(dt){
      if (playing){ t += dt * (mode.value === "d" ? 2.2 : T.value / 8); if (t >= T.value){ t = T.value; playing = false; } }
      render(dt);
    }); lp.play();
  }
});

/* 5. Lotka-Volterra */
/* <v8 ub-c10-lotka-volterra> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un pré en miniature que l'on tourne ; lapins et renards y sont aussi nombreux que le calcul le dit, et les courbes se tracent dessous */
var Q = D.Q, H = 620, BLEU = "#2f62ad", ROUX = "#d2560f", HOR = 60, DT = 0.05, T1 = 1.6, RYT = 23.42 / 28.4;
SFA.sim({
  id:"ub-c10-lotka-volterra", ch:"c10", tag:"Dynamique",
  titre:"Proies et prédateurs : oscillations de Lotka-Volterra",
  resume:"Un pré en miniature où lapins et renards se succèdent : le pic des renards suit celui des lapins, puis tout recommence. Courbes dans le temps, portrait de phase, équilibre et capacité de charge.",
  but:"Regarde le pré : lapins et renards suivent les effectifs calculés. Glisse la maquette pour la tourner. Dans le portrait de phase, glisse le point orange pour changer le départ : plus il est près de l'équilibre, plus la boucle est petite.",
  aRetenir:"dx/dt = αx − βxy (proies x), dy/dt = δxy − γy (prédateurs y). Équilibre : x* = γ/δ, y* = α/β. Autour de l'équilibre, la période est ≈ 2π/√(αγ). Le pic des prédateurs suit celui des proies (décalage ≈ 1/4 de période). Avec une capacité de charge K pour les proies, les oscillations s'amortissent vers l'équilibre.",
  piege:"Les oscillations de la version de base sont neutres (l'amplitude dépend des conditions de départ) : modèle idéal, sans capacité de charge ni refuge ni hasard. Dans une vraie population, de petits effectifs mènent à l'extinction. Les prédateurs ne « causent » pas seuls les cycles : le modèle montre une rétroaction négative couplée. Un animal dessiné représente plusieurs individus.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 30, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), X = [], Y = [], tm = 0, key = "", bo = null, play = true;
    var al = k.slider("α (croissance des proies)", 0.2, 1.2, 0.05, 0.6, "", stop), be = k.slider("β (prédation)", 0.01, 0.05, 0.005, 0.025, "", stop), ga = k.slider("γ (mortalité des prédateurs)", 0.2, 1, 0.05, 0.5, "", stop), de = k.slider("δ (conversion)", 0.005, 0.02, 0.001, 0.01, "", stop), x0 = k.slider("Proies initiales", 10, 100, 1, 40, "", stop), y0 = k.slider("Prédateurs initiaux", 5, 60, 1, 15, "", stop);
    var kk = k.toggle("Proies : capacité de charge K", false, stop), Ks = k.slider("K", 60, 400, 10, 150, "", stop), vue = k.seg("Sous la maquette", [["t", "Au fil du temps"], ["p", "Portrait de phase"]], "t", function(){ demo.stop(); });
    var bP = k.button("Pause", function(){ play = !play; }, true); k.button("Revenir à t = 0", function(){ demo.stop(); tm = 0; });
    var demo = D.demo(k, function(){ al.set(0.6); be.set(0.025); ga.set(0.5); de.set(0.01); x0.set(40); y0.set(15); kk.set(false); Ks.set(150); play = true; orb.remet(); calc(); drive(0); }), ro = k.readouts(["Temps t", "Proies · prédateurs", "Équilibre x*, y*", "Période près de l'équilibre : 2π/√(αγ)"]), nt = D.note(k);
    function stop(){ demo.stop(); tm = 0; }
    function drive(t){ tm = Math.max(0, t - T1) * RYT; vue.set(t >= 21.6 ? "p" : "t"); }
    /* ---- calcul : Runge-Kutta d'ordre 4, pas 0,01 ---- */
    function calc(){ var q = [al.value, be.value, ga.value, de.value, x0.value, y0.value, kk.value, kk.value ? Ks.value : 0].join("|"); if (q === key) return; key = q; var h = 0.01, x = x0.value, y = y0.value, A = al.value, B = be.value, g = ga.value, d = de.value, K = kk.value ? Ks.value : 1e99, i, n = HOR / h;
      function f(x, y){ return [A * x * (1 - x / K) - B * x * y, d * x * y - g * y]; } X = [x]; Y = [y];
      for (i = 1; i <= n; i++){ var a = f(x, y), b = f(x + h / 2 * a[0], y + h / 2 * a[1]), e = f(x + h / 2 * b[0], y + h / 2 * b[1]), s = f(x + h * e[0], y + h * e[1]); x = Math.max(1e-9, x + h / 6 * (a[0] + 2 * b[0] + 2 * e[0] + s[0])); y = Math.max(1e-9, y + h / 6 * (a[1] + 2 * b[1] + 2 * e[1] + s[1])); if (i % 5 === 0){ X.push(x); Y.push(y); } }
      var mx = Math.max.apply(null, X), my = Math.max.apply(null, Y), xs = g / d, ys = Math.max(0, A * (1 - xs / K) / B); if (!drag || !bo) bo = {x:Math.max(mx * 1.15, xs * 1.3, 104), y:Math.max(my * 1.25, ys * 1.3, 48)}; bo.h = Math.max(mx, my) * 1.14; bo.n = [1, 2, 5, 10, 20, 50, 100].filter(function(z){ return Math.max(mx, my) / z <= 17; })[0] || 200; bo.min = [Math.min.apply(null, X), Math.min.apply(null, Y)]; }
    function val(L, t){ var u = D.clamp(t / DT, 0, L.length - 1.000001), i = Math.floor(u); return D.lerp(L[i], L[i + 1], u - i); }
    var TI = [[0, "Lapins et renards : qui gagne ?"],
      [3.2, [["Les lapins ", 0], ["se multiplient", BLEU]], ["peu de renards pour les manger"]],
      [6.4, [["Les renards ", 0], ["suivent, en retard", ROUX]]],
      [9.2, [["Trop de renards : ", 0], ["les lapins chutent", BLEU]]],
      [12.7, [["Personne ne gagne : ", 0], ["ils se suivent", "#0f7a5c"]], ["moins de lapins, donc moins de renards"]],
      [17.2, "Et le cycle recommence", ["un cycle dure 11,7 unités de temps"]],
      [21.6, [["Renards selon les lapins : ", 0], ["une boucle", BLEU]], ["elle tourne autour de 50 lapins et 24 renards", "autour de 50 lapins et 24 renards"]]];
    /* ---- gestes : tourner la maquette, déplacer le départ, parcourir le temps ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 14 && p.y < A.B + 20; if (orb.geste(type, p, p.y > G.y0 - 6)) return; if (type === "move"){ c.cv.style.cursor = h ? "grab" : p.y < G.y0 - 6 ? "grab" : "default"; return; }
      if (type === "down" && h){ demo.stop(); drag = vue.value; } if (drag && (type === "down" || type === "drag")){ if (drag === "p"){ x0.set(D.clamp(Math.round(A.ix(p.x)), 10, 100)); y0.set(D.clamp(Math.round(A.iy(p.y)), 5, 60)); tm = 0; } else tm = D.clamp(A.ix(p.x), 0, HOR); k.redraw(); } if (type === "up" && drag){ drag = null; key = ""; calc(); } });
    /* ---- décor : arbres, mare, terrier, clôture ---- */
    var A1 = 1.1, B1 = 0.9, ARB = [[-0.93, -0.72, 0.46], [-0.42, -0.76, 0.38], [0.16, -0.77, 0.42], [0.86, -0.74, 0.34], [-0.97, -0.20, 0.36], [-0.95, 0.42, 0.40]], OB = ARB.map(function(a){ return [a[0], a[1], 0.10]; }).concat([[-0.40, 0.50, 0.27], [0.66, -0.34, 0.22]]), PL = [[[0.62, 0.78], [-0.94, -0.02], [-0.70, -0.72], [-0.02, 0.42], [0.98, 0.40], [0.12, -0.66], [0.60, 0.02], [-0.64, -0.24], [-0.80, 0.44], [0.22, 0.18], [-0.28, -0.74], [0.60, 0.40], [-0.22, 0.02], [0.26, 0.78], [-0.38, -0.42], [0.30, -0.30], [0.34, 0.50]],
      [[-0.02, -0.22], [-0.94, 0.78], [0.98, -0.60], [0.98, 0.78], [-0.94, -0.54], [-0.12, 0.78], [-0.54, 0.14], [0.98, 0.02], [-0.06, -0.50], [-0.68, 0.78], [0.30, -0.04], [-0.74, 0.22], [-0.66, -0.48], [0.84, 0.54], [0.74, 0.26], [-0.40, -0.20], [0.00, 0.20]]];
    /* places calculées à l'avance (lapins, puis renards) : au moins 32 px entre deux animaux à l'effectif maximal du réglage par défaut ; am = ce qu'un animal peut marcher sans approcher son voisin */
    (function(){ var T = PL[0].map(function(q, i){ return [q, i < 16]; }).concat(PL[1].map(function(q, i){ return [q, i < 8]; })); function dx(q, o){ return Math.abs((q[0] - q[1]) - (o[0] - o[1])) * 0.707; } function dy(q, o){ return Math.abs((q[0] + q[1]) - (o[0] + o[1])) * 0.707; }
      T.forEach(function(z){ var q = z[0], am = 0.12, e = 0.707; T.forEach(function(w){ if (w[1] && w !== z && dy(q, w[0]) < 0.26) am = Math.min(am, (dx(q, w[0]) - 0.30) / 2); }); OB.forEach(function(o){ if (dy(q, o) < o[2] + 0.08) am = Math.min(am, dx(q, o) - o[2] - 0.14); }); q.push(Math.min(am, (A1 - 0.11 - q[0]) / e, (B1 - 0.11 - q[1]) / e, (q[0] + A1 - 0.15) / e, (q[1] + B1 - 0.15) / e)); }); })();
    /* un animal marche de gauche à droite puis revient (de profil), ou reste sur place, tourné vers la droite ou la gauche (trois quarts) : quatre directions, et un demi-tour rapide par devant */
    function pas4(s, i, t){ var q = PL[s][i % PL[s].length], pe = 7.5 + (i * 2.7 + s * 1.3) % 4, u = ((t / pe + i * 0.381 + s * 0.5) % 1 + 1) % 1, tr = 0.09, R = -Math.PI / 4, L = 3 * Math.PI / 4, v, d; if (q[2] > 0.035 && i % 5 !== 3){ d = q[2]; v = u < 0.5 - tr ? -d + 2 * d * D.ease(u / (0.5 - tr)) : u < 0.5 ? d : u < 1 - tr ? d - 2 * d * D.ease((u - 0.5) / (0.5 - tr)) : -d; return [q[0] + v * 0.707, q[1] - v * 0.707, u < 0.5 - tr ? R : u < 0.5 ? D.lerp(R, L, D.ease((u - 0.5 + tr) / tr)) : u < 1 - tr ? L : D.lerp(L, R, D.ease((u - 1 + tr) / tr)), (u < 0.5 - tr || (u >= 0.5 && u < 1 - tr)) ? 1 : 0]; }
      return [q[0], q[1], u < 0.5 - tr / 2 ? 0 : u < 0.5 ? D.lerp(0, Math.PI / 2, D.ease((u - 0.5 + tr / 2) / (tr / 2))) : u < 1 - tr / 2 ? Math.PI / 2 : D.lerp(Math.PI / 2, 0, D.ease((u - 1 + tr / 2) / (tr / 2))), 0]; }
    function bete(a, b, h, s, z){ var ca = Math.cos(h), sa = Math.sin(h); return function(d, l, e){ return [a + (d * ca - l * sa) * s, b + (d * sa + l * ca) * s, e * s + (z || 0)]; }; }
    function rond(x, W, p, r, col){ var q = W.I(p[0], p[1], p[2]); D.disc(x, q[0], q[1], r * W.S, col); }
    function lapin(x, W, a, b, h, s, z){ var g = bete(a, b, h, s, z), n = W.n, c1 = n ? "#8f9bb0" : "#c9cfda", c2 = n ? "#a5b0c3" : "#dde1e9", dv = W.prof(Math.cos(h), Math.sin(h)) > 0, sd = W.prof(-Math.sin(h), Math.cos(h)) > 0 ? 1 : -1; W.disque(x, a, b, 0, 0.075 * s, n ? "#000814" : "#274018", 0.26);
      function queue(){ rond(x, W, g(-0.085, 0, 0.065), 0.023 * s, n ? "#dfe6f0" : "#ffffff"); } function corps(){ W.tige(x, g(-0.035, 0, 0.056), g(0.030, 0, 0.050), 0.092 * s, c1); W.tige(x, g(-0.045, 0.034 * sd, 0.018), g(-0.005, 0.036 * sd, 0.012), 0.026 * s, c2); } function oreilles(){ W.tige(x, g(0.072, -0.016, 0.115), g(0.034, -0.026, 0.195), 0.022 * s, c2); W.tige(x, g(0.072, 0.016, 0.115), g(0.034, 0.026, 0.195), 0.022 * s, c2); } function tete(){ rond(x, W, g(0.080, 0, 0.092), 0.042 * s, D.shade(c1, -0.14)); rond(x, W, g(0.077, 0, 0.097), 0.037 * s, c2); rond(x, W, g(0.096, 0.022 * sd, 0.101), 0.0085 * s, "#1c2635"); }
      if (dv){ queue(); corps(); oreilles(); tete(); } else { tete(); oreilles(); corps(); queue(); } }
    /* membre arrondi, sans reflet en bande : dessous sombre, dessus clair */
    function rondin(x, W, p, q, w, col){ var A = W.I(p[0], p[1], p[2]), B = W.I(q[0], q[1], q[2]), e = w * W.S; x.save(); x.lineCap = "round"; [[D.shade(col, -0.20), 1, 0], [col, 0.84, -0.07], [D.shade(col, 0.14), 0.42, -0.20]].forEach(function(z){ x.strokeStyle = z[0]; x.lineWidth = e * z[1]; x.beginPath(); x.moveTo(A[0], A[1] + e * z[2]); x.lineTo(B[0], B[1] + e * z[2]); x.stroke(); }); x.restore(); }
    function renard(x, W, a, b, h, s, t, mv){ var g = bete(a, b, h, s, 0), n = W.n, o1 = n ? "#c8601f" : "#e5702a", nr = "#4a2a1a", bl = n ? "#dfe6f0" : "#fff6ec", dv = W.prof(Math.cos(h), Math.sin(h)) > -0.02 * W.S, sd = W.prof(-Math.sin(h), Math.cos(h)) > 0 ? 1 : -1, m = mv ? Math.sin(t * 7) * 0.020 : 0, bq = Math.sin(t * 1.7) * 0.014; W.disque(x, a, b, 0, 0.085 * s, n ? "#000814" : "#274018", 0.28); W.disque(x, g(-0.10, 0, 0)[0], g(-0.10, 0, 0)[1], 0, 0.05 * s, n ? "#000814" : "#274018", 0.18);
      function queue(){ rondin(x, W, g(-0.050, 0, 0.088), g(-0.100, 0.006 + bq * 0.5, 0.076), 0.040 * s, o1); rondin(x, W, g(-0.108, 0.008 + bq * 0.6, 0.076), g(-0.140, 0.012 + bq, 0.088), 0.066 * s, o1); rondin(x, W, g(-0.164, 0.012 + bq * 1.2, 0.103), g(-0.172, 0.012 + bq * 1.3, 0.109), 0.042 * s, bl); } function patte(q, d, k){ W.tige(x, g(d, 0.026 * q, 0.060), g(d + k, 0.028 * q, 0.007), 0.020 * s, nr); } function pattes(q){ patte(q, -0.042, m * q); patte(q, 0.040, -m * q); }
      function corps(){ pattes(-sd); rondin(x, W, g(-0.032, 0, 0.082), g(0.034, 0, 0.088), 0.078 * s, o1); pattes(sd); }
      function tete(){ [-sd, sd].forEach(function(q){ var P = W.I.apply(null, g(0.074, 0.030 * q, 0.166)), z = W.I.apply(null, g(0.070, 0.040 * q, 0.226)), e = 0.019 * s * W.S; x.fillStyle = q === sd ? D.shade(o1, -0.10) : D.shade(o1, -0.34); x.beginPath(); x.moveTo(P[0] - e, P[1]); x.lineTo(z[0], z[1]); x.lineTo(P[0] + e, P[1]); x.closePath(); x.fill(); }); rondin(x, W, g(0.050, 0, 0.092), g(0.058, 0, 0.108), 0.052 * s, bl); function museau(){ W.tige(x, g(0.112, 0, 0.126), g(0.134, 0, 0.118), 0.036 * s, bl); rond(x, W, g(0.152, 0, 0.118), 0.012 * s, "#1c1512"); } if (!dv) museau(); rond(x, W, g(0.083, 0, 0.136), 0.050 * s, D.shade(o1, -0.16)); rond(x, W, g(0.082, 0, 0.140), 0.045 * s, o1); if (dv) museau(); rond(x, W, g(0.108, 0.025 * sd, 0.146), 0.009 * s, "#1c1512"); if (dv && Math.abs(W.prof(-Math.sin(h), Math.cos(h))) < 0.55 * W.S) rond(x, W, g(0.108, -0.025 * sd, 0.146), 0.009 * s, "#1c1512"); }
      if (dv){ queue(); corps(); tete(); } else { tete(); corps(); queue(); } }
    function terrier(x, W, a, b){ var p = W.I(a, b, 0), r = 0.20, n = W.n, v = n ? "#3a5a32" : "#8dba6c"; W.disque(x, a + 0.05, b + 0.05, 0, r * 1.12, n ? "#000814" : "#274018", 0.20); x.save(); x.fillStyle = D.lin(x, p[0] - r * W.rx, p[1] - 0.16 * W.vz, p[0] + r * W.rx, p[1], [[0, D.shade(v, 0.22)], [0.5, v], [1, D.shade(v, -0.24)]]); x.beginPath(); x.ellipse(p[0], p[1], r * W.rx, r * W.ry, 0, 0, Math.PI); x.bezierCurveTo(p[0] - r * W.rx, p[1] - 0.20 * W.vz - r * W.ry * 0.9, p[0] + r * W.rx, p[1] - 0.20 * W.vz - r * W.ry * 0.9, p[0] + r * W.rx, p[1]); x.fill(); x.restore();
      var q = W.I(a + 0.105, b + 0.105, 0.030); x.save(); x.translate(q[0], q[1]); x.fillStyle = n ? "#4b3826" : "#a9784a"; x.beginPath(); x.ellipse(0, 0, 0.082 * W.S, 0.068 * W.S, 0, 0, 6.2832); x.fill(); x.fillStyle = n ? "#0d0a08" : "#3a2414"; x.beginPath(); x.ellipse(0, 0.004 * W.S, 0.062 * W.S, 0.050 * W.S, 0, 0, 6.2832); x.fill(); x.restore(); }
    function decor(x, W){ var n = W.n, i, j; W.socle(x, -A1, A1, -B1, B1, {sol:"herbe", ep:0.14, pas:0.20});
      /* mare */ W.disque(x, -0.40, 0.50, 0, 0.255, n ? "#40553a" : "#d9c79a"); W.disque(x, -0.40, 0.50, 0, 0.225, n ? "#1f4a6b" : "#6fbfe6"); W.disque(x, -0.44, 0.45, 0, 0.13, n ? "#2a5f86" : "#a5daf2", 0.8);
      /* touffes d'herbe et fleurs */ for (i = 0; i < 90; i++){ var a = -1.02 + 2.04 * ((i * 0.754878 + 0.11) % 1), b = -0.82 + 1.64 * ((i * 0.56984 + 0.73) % 1); if (Math.hypot(a + 0.40, b - 0.50) < 0.28) continue; var p = W.I(a, b, 0), h = 0.030 * W.vz; x.strokeStyle = n ? "#4d7040" : "#6fa04e"; x.lineWidth = 1.3; x.lineCap = "round"; x.beginPath(); for (j = -1; j < 2; j++){ x.moveTo(p[0] + j * 1.5, p[1]); x.lineTo(p[0] + j * 3.4, p[1] - h * (j ? 0.8 : 1.2)); } x.stroke(); if (i % 6 === 0) D.disc(x, p[0] + 3, p[1] - h * 1.3, 2, i % 12 ? "#f6d365" : "#ffffff"); }
      /* clôture du fond */ var cl = n ? "#6f5638" : "#c99a63"; function haie(f, l){ for (j = 0; j < 2; j++) W.tige(x, f(0).concat(0.055 + 0.055 * j), f(l).concat(0.055 + 0.055 * j), 0.018, cl); for (j = 0; j <= Math.round(l / 0.22); j++){ var q = f(Math.min(l, j * 0.22)); W.tige(x, q.concat(0), q.concat(0.145), 0.030, cl); } }
      haie(function(u){ return [-A1 + 0.05, -B1 + 0.04 + u]; }, 2 * B1 - 0.08); haie(function(u){ return [-A1 + 0.05 + u, -B1 + 0.04]; }, 2 * A1 - 0.10); }
    function pre(ctx, W, nx, ny){ var L = []; ARB.forEach(function(a){ L.push([a[0], a[1], function(){ W.arbre(ctx, a[0], a[1], a[2], T0); }]); }); L.push([0.66, -0.34, function(){ terrier(ctx, W, 0.66, -0.34); }]);
      [nx, ny].forEach(function(n, s){ for (var i = 0; i < Math.min(n, 17); i++) (function(i){ var z = D.ease(Math.min(1, n - i)), p; if (z < 0.03) return; p = pas4(s, i, T0); L.push([p[0], p[1], function(){ if (s) renard(ctx, W, p[0], p[1], p[2], 1.14 * z, T0 + i, p[3]); else lapin(ctx, W, p[0], p[1], p[2], 1.06 * z, p[3] ? 0.030 * Math.abs(Math.sin(T0 * 4.2 + i * 1.7)) : 0); }]); })(i); });
      W.trie(ctx, L); }
    /* ---- dessin ---- */
    function render(){ calc(); var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), x = val(X, tm), y = val(Y, tm), useK = kk.value, K = Ks.value, xs = ga.value / de.value, ys = (useK ? al.value * (1 - xs / K) : al.value) / be.value, yc = G.y0 = mob ? 372 : 412; Q.fond(ctx, c.W, c.H);
      var vx = al.value * (useK ? 1 - x / K : 1) - be.value * y, vy = de.value * x - ga.value, eqt = ys > 0 ? "équilibre : " + D.nz(xs, 1) + " lapins et " + D.nz(ys, 1) + " renards" : "équilibre : " + D.nz(K, 0) + " lapins, sans renards";
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else Q.head(ctx, W, x < 1 ? [["Presque plus de lapins", "#c8372d"]] : y < 1 ? [["Presque plus de renards", "#c8372d"]] : Math.abs(vx) < 0.015 && Math.abs(vy) < 0.015 ? [["À l'équilibre : ", 0], ["effectifs stables", "#0f7a5c"]] : vx > 0 ? vy > 0 ? [["Beaucoup de proies : ", 0], ["les renards montent", ROUX]] : [["Peu de renards : ", 0], ["les lapins montent", BLEU]] : vy > 0 ? [["Trop de renards : ", 0], ["les lapins chutent", BLEU]] : [["Moins de proies : ", 0], ["les renards chutent", ROUX]], [eqt]);
      /* la maquette, à la plus grande taille qui tient dans la place, quelle que soit la vue */
      var a0 = Math.PI / 4 + orb.a, e0 = 0.6154797 + orb.e, kS = 1.2247449, pr = kS * Math.sin(e0) * (2 * A1 * Math.sin(a0) + 2 * B1 * Math.cos(a0)), cz = kS * Math.cos(e0), haut = 84, bas = yc - 10, tot = pr + 0.30 * cz + 0.14 * cz, SS = Math.min((W - 30) / (kS * 2 * Math.hypot(A1, B1)), (bas - haut) / tot, 138), CY = (haut + bas) / 2 + (0.30 - 0.14) * cz * SS / 2, M3 = Q.vue(SS, W / 2 - (A1 - B1) * 0, CY, dk, orb);
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "pre", function(z){ decor(z, M3); }); pre(ctx, M3, x / bo.n, y / bo.n); });
      var ts = mob ? 15 : 16.5; Q.tag(ctx, mob ? 58 : 66, mob ? 102 : 108, [[D.fx(x, 0) + " lapin" + (Math.round(x) > 1 ? "s" : ""), BLEU, ts]]); Q.tag(ctx, W - (mob ? 62 : 70), mob ? 102 : 108, [[D.fx(y, 0) + " renard" + (Math.round(y) > 1 ? "s" : ""), ROUX, ts]]);
      if (!SFA.studio) orb.conseil(ctx, 92, yc - 18, T0);
      if (bo.n > 1) D.T(ctx, mob ? "1 dessin = " + bo.n : "1 dessin = " + bo.n + " animaux", W - 18, yc - 18, {s:14, w:800, c:dk ? "#b9cdea" : "#2c5d96", a:"right"});
      /* ---- carte du bas ---- */
      var bx = 14, bw = W - 28; Q.carte(ctx, bx, yc, bw, H - yc - 14); var st = D.nice(bo.h / 4.2), A, i, yt = [], xt = [], P; function grad(o){ var gx = o.xt, gy = o.yt, B; o.xt = gx.map(function(z){ return [z[0], null]; }); o.yt = gy.map(function(z){ return [z[0], null]; }); B = D.plot(ctx, o); gx.forEach(function(z){ D.T(ctx, z[1], B.X(z[0]), B.B + 13, {s:14, w:600, c:D.MUT}); }); gy.forEach(function(z){ D.T(ctx, z[1], B.L - 8, B.Y(z[0]), {s:14, w:600, c:D.MUT, a:"right"}); }); return B; } function pas(m, n){ var s = D.nice(m / n), L = [], z; for (z = 0; z <= m; z += s) L.push([z, D.fx(z, 0)]); return L; }
      if (vue.value === "t"){ var w0 = D.clamp(tm - 17, 0, HOR - 20), pd = on ? tm : HOR; for (i = Math.ceil(w0 / 5); i * 5 <= w0 + 20.01; i++) xt.push([i * 5, String(i * 5)]);
        A = grad({L:bx + 46, R:bx + bw - 20, T:yc + 38, B:H - 54, x0:w0, x1:w0 + 20, y0:0, y1:bo.h, xt:xt, yt:pas(bo.h, 4.2)}); D.T(ctx, "effectif", bx + 14, yc + 20, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "temps t", A.R, A.B + 29, {s:14, w:700, c:D.MUT, a:"right"}); D.seg(ctx, [["lapins", BLEU], ["   renards", ROUX]], A.R, yc + 20, 14.5, "right");
        ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T - 6, A.R - A.L, A.B - A.T + 7); ctx.clip();
        [[X, BLEU], [Y, ROUX]].forEach(function(o){ var i0 = Math.max(0, Math.floor(w0 / DT) - 1), i1 = Math.min(X.length - 1, Math.ceil((w0 + 20) / DT) + 1), m = D.clamp(tm / DT, 0, X.length - 1); if (!on){ P = []; for (i = i0; i <= i1; i += 2) P.push([A.X(i * DT), A.Y(o[0][i])]); ctx.save(); ctx.globalAlpha *= 0.32; D.line(ctx, P, o[1], 2.2); ctx.restore(); } P = []; for (i = i0; i <= Math.min(i1, m); i++) P.push([A.X(i * DT), A.Y(o[0][i])]); P.push([A.X(tm), A.Y(val(o[0], tm))]); D.line(ctx, P, o[1], 3.2); });
        if (on && t > 9.1 && t < 13){ var ar = Math.min(D.u(t, 9.1, 9.6), 1 - D.u(t, 12.6, 13)); ctx.save(); ctx.globalAlpha *= ar; D.line(ctx, [[A.X(3.82), A.Y(80.9)], [A.X(3.82), A.B]], BLEU, 1.6, [4, 4]); D.line(ctx, [[A.X(6.15), A.Y(37.4)], [A.X(6.15), A.B]], ROUX, 1.6, [4, 4]); D.arrow(ctx, A.X(3.82), A.Y(6), A.X(6.15), A.Y(6), D.INK, 2.4, 8); D.T(ctx, "retard", A.X(6.15) + 7, A.Y(6), {s:14, w:800, a:"left", halo:true}); ctx.restore(); }
        if (on && t > 17.2 && t < 21.6){ var ap = D.u(t, 17.2, 17.7), xa = A.X(0.94), xb = A.X(12.66), ya = A.Y(6); ctx.save(); ctx.globalAlpha *= ap; D.line(ctx, [[xa, A.Y(14.3)], [xa, A.B]], D.MUT, 1.4, [4, 4]); D.line(ctx, [[xb, A.Y(14.3)], [xb, A.B]], D.MUT, 1.4, [4, 4]); D.arrow(ctx, (xa + xb) / 2, ya, xa, ya, D.INK, 2.4, 8); D.arrow(ctx, (xa + xb) / 2, ya, xb, ya, D.INK, 2.4, 8); D.T(ctx, "11,7", (xa + xb) / 2, ya - 1, {s:15, w:800, halo:true, hw:7}); ctx.restore(); }
        ctx.restore(); if (!on) D.line(ctx, [[A.X(tm), A.T - 2], [A.X(tm), A.B]], D.MUT, 1.3, [4, 4]); D.dot(ctx, A.X(tm), A.Y(x), BLEU, 6); D.dot(ctx, A.X(tm), A.Y(y), ROUX, 6); }
      else { A = grad({L:bx + 46, R:bx + bw - 20, T:yc + 38, B:H - 54, x0:0, x1:bo.x, y0:0, y1:bo.y, xt:pas(bo.x, 5.5), yt:pas(bo.y, 3.5)}); D.T(ctx, "renards", bx + 14, yc + 20, {s:14, w:800, c:ROUX, a:"left"}); D.T(ctx, "lapins", A.R, A.B + 29, {s:14, w:800, c:BLEU, a:"right"});
        ctx.save(); ctx.beginPath(); ctx.rect(A.L - 1, A.T - 6, A.R - A.L + 8, A.B - A.T + 7); ctx.clip(); var n1 = Math.min(X.length - 1, Math.floor(tm / DT)), n0 = on ? Math.max(0, n1 - 235) : 0; P = []; if (!on){ for (i = 0; i < X.length; i += 2) P.push([A.X(X[i]), A.Y(Y[i])]); ctx.save(); ctx.globalAlpha *= 0.32; D.line(ctx, P, D.INK, 1.8); ctx.restore(); P = []; } for (i = n0; i <= n1; i++) P.push([A.X(X[i]), A.Y(Y[i])]); P.push([A.X(x), A.Y(y)]); D.line(ctx, P, D.INK, 3); ctx.restore();
        function mot(s, mx, my, col, a){ var l = D.tw(ctx, s, 14, 800), cx = a === "left" ? mx + l / 2 : a === "right" ? mx - l / 2 : mx, e = Math.max(Math.abs(A.X(x) - cx) - l / 2, Math.abs(A.Y(y) - my) - 8); ctx.save(); ctx.globalAlpha *= 0.15 + 0.85 * D.u(e, 6, 16); D.T(ctx, s, mx, my, {s:14, w:800, c:col, a:a, halo:true}); ctx.restore(); }   /* le mot s'efface quand le point passe dessus */
        if (ys > 0){ var ex = A.X(xs), ey = A.Y(ys); D.line(ctx, [[ex, ey], [ex, A.B]], BLEU, 1.4, [4, 4]); D.line(ctx, [[A.L, ey], [ex, ey]], ROUX, 1.4, [4, 4]); D.disc(ctx, ex, ey, 5, "#0f7a5c"); mot("équilibre", ex + (ex > A.R - 90 ? -10 : 10), ey, "#0f7a5c", ex > A.R - 90 ? "right" : "left"); }
        var sx = A.X(x0.value), sy = A.Y(y0.value); if (!on) D.appel(ctx, sx, sy, 9, "#e08a1e", T0); D.dot(ctx, sx, sy, "#e08a1e", 7.5); mot("départ", sx, sy + (sy > A.B - 26 ? -18 : 19), D.OTX); D.disc(ctx, A.X(x), A.Y(y), 6.5, D.INK); }
      G.A = A; V.end();
      /* cases et note */
      bP.textContent = play ? "Pause" : "Reprendre"; ro.set(0, D.fx(tm, 1)); ro.set(1, D.fx(x, 0) + " · " + D.fx(y, 0)); ro.set(2, ys > 0 ? D.nz(xs, 1) + " · " + D.nz(ys, 1) : D.nz(K, 0) + " · 0 (K ≤ γ/δ)"); ro.set(3, D.nz(2 * Math.PI / Math.sqrt(al.value * ga.value), 1) + (useK ? " (sans K, indicatif)" : ""));
      var ext = bo.min[0] < 1 || bo.min[1] < 1; nt((bo.n > 1 ? "Un animal dessiné représente " + bo.n + " individus. " : "") + "Modèle idéal, valeurs d'exemple, temps en unités arbitraires. " + (ext ? "Attention : un effectif descend sous 1 individu (" + (bo.min[0] < 1 ? "proies" : "prédateurs") + ") ; dans une vraie population, ce serait l'extinction." : useK ? "Avec une capacité de charge, la boucle devient une spirale qui rentre vers l'équilibre." : "Sans capacité de charge, la boucle se referme : l'amplitude dépend seulement du départ."), ext ? "warn" : ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); orb.pas(dt); if (play){ T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag){ tm += dt * 1.2; if (tm > HOR) tm = 0; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 ub-c10-lotka-volterra> */
})();

/* BIO3D-BEGIN:s_c10_selection.js */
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
  id:"ub-c10-vis-selection-phalenes", ch:"c10", tag:"Sélection · animé",
  titre:"Sélection naturelle sur une population : les phalènes du bouleau",
  resume:"Des oiseaux mangent les phalènes les plus visibles : suis génération après génération la fréquence de l'allèle sombre, avec la dérive en prime.",
  but:"Règle la couleur de l'écorce (pollution), la pression de prédation et la taille de la population, puis lance les générations : compare la population simulée à la prédiction déterministe.",
  aRetenir:"Sélection naturelle : les génotypes dont les porteurs survivent mieux (valeur sélective w plus élevée) deviennent plus fréquents. Avec l'allèle sombre D dominant (DD et Dd sombres, dd clair), p' = p·w<sub>sombre</sub> / w̄ avec w̄ = (1 − q²)·w<sub>sombre</sub> + q²·w<sub>clair</sub>. Sur écorce claire, le clair est favorisé ; sur écorce noircie, le sombre. Dans une petite population, la dérive ajoute du hasard : la fréquence peut s'écarter de la prédiction, voire fixer un allèle.",
  piege:"La sélection n'a pas de but et les individus ne s'adaptent pas : ils survivent ou non, ce sont les fréquences alléliques de la population qui changent. L'environnement (couleur de l'écorce) fixe quel phénotype est avantagé, il ne « fabrique » pas la mutation. Et un allèle dominant n'est pas forcément le plus fréquent : seule la valeur sélective compte. Modèle simplifié : accouplement au hasard, générations discrètes, prédation selon le contraste avec l'écorce.",
  build:function(k,S){
    var c = k.canvas(470), pal = P(S);
    var bark = k.slider("Écorce (0 = claire, 100 = noircie)", 0, 100, 5, 20, "");
    var pre = k.slider("Pression de prédation", 10, 90, 5, 60, "%");
    var nn = k.slider("Taille de la population (individus)", 20, 200, 10, 60, "");
    var p0 = k.slider("Fréquence initiale de l'allèle sombre (D)", 0.05, 0.95, 0.05, 0.3, "");
    var auto = k.toggle("Enchaîner les générations", false);
    var ro = k.readouts(["Génération", "Fréquence p(D)", "Fitness sombres / clairs", "Phénotype sombre"]);
    var info = k.note("", "ok");
    var seed = 4;
    function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var moths = [], hist = [], gen = 0, p = p0.value, phase = 0, tm = 0, birds = [], running = false, tt = 0, lastN = 0;
    function fit(){
      var b = bark.value / 100, s = pre.value / 100;
      var vd = Math.abs(0.12 - (0.9 - 0.8 * b)), vl = Math.abs(0.85 - (0.9 - 0.8 * b));   /* contraste avec l'écorce (ton 0 = noir, 1 = blanc) */
      return {wd:1 - s * vd / 0.9 * 1.0, wl:1 - s * vl / 0.9 * 1.0, vd:vd, vl:vl};
    }
    function spawn(){
      moths = [];
      var N = nn.value;
      for (var i = 0; i < N; i++){
        var g = (rnd() < p ? 1 : 0) + (rnd() < p ? 1 : 0);   /* nombre d'allèles D */
        moths.push({g:g, dark:g > 0, x:30 + rnd() * (c.W - 60), y:30 + rnd() * (c.H * 0.56 - 40), r:rnd() * 6.28, eaten:false, a:1, tgt:null});
      }
      lastN = N;
    }
    function reset(){ seed = 4; p = p0.value; gen = 0; hist = [p]; phase = 0; tm = 0; birds = []; running = false; spawn(); }
    function predict(from, n){
      var f = fit(), out = [from], q = from;
      for (var i = 0; i < n; i++){ var qq = 1 - q, wb = (1 - qq * qq) * f.wd + qq * qq * f.wl; q = q * f.wd / wb; out.push(q); }
      return out;
    }
    function R(){
      c.clear(); var ctx = c.ctx, H1 = Math.round(c.H * 0.6);
      var b = bark.value / 100, tone = Math.round(235 - 190 * b);
      /* écorce */
      ctx.fillStyle = "rgb(" + tone + "," + tone + "," + Math.round(tone * 0.95) + ")"; ctx.fillRect(0, 0, c.W, H1);
      ctx.strokeStyle = "rgba(0,0,0,0.13)"; ctx.lineWidth = 2;
      for (var x = 8; x < c.W; x += 26){ ctx.beginPath(); ctx.moveTo(x, 0); for (var y = 0; y <= H1; y += 16) ctx.lineTo(x + 5 * Math.sin(y * 0.09 + x), y); ctx.stroke(); }
      /* phalènes */
      moths.forEach(function(m){
        if (m.a <= 0.02) return;
        ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.r); ctx.globalAlpha = m.a;
        var col = m.dark ? "#2b2b30" : "#f0eee6", edge = m.dark ? "#000" : "#a9a69a";
        ctx.fillStyle = col; ctx.strokeStyle = edge; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(-11, 5); ctx.lineTo(-7, 9); ctx.lineTo(0, 5); ctx.lineTo(7, 9); ctx.lineTo(11, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, 1, 2.2, 7, 0, 0, 6.3); ctx.fillStyle = m.dark ? "#000" : "#8a8678"; ctx.fill();
        ctx.restore();
      });
      /* oiseaux */
      birds.forEach(function(bd){
        ctx.save(); ctx.translate(bd.x, bd.y); ctx.fillStyle = "#b45309"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(0, 0, 12, 7, 0, 0, 6.3); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(10, -2); ctx.lineTo(19, 1); ctx.lineTo(10, 3); ctx.closePath(); ctx.fillStyle = "#facc15"; ctx.fill();
        ctx.beginPath(); ctx.moveTo(-3, -2); ctx.lineTo(-8, -13 + 4 * Math.sin(tt * 20)); ctx.lineTo(3, -3); ctx.fillStyle = "#92400e"; ctx.fill(); ctx.restore();
      });
      /* graphique p(t) */
      var ax = S.draw.axes(c, {t:28,x0:0, x1:Math.max(10, hist.length + 2), y0:0, y1:1, l:40, r:12, t:H1 + 18, b:26, stepY:0.25, xl:"génération"});
      var pr = predict(hist[0], Math.max(10, hist.length + 2));
      c.ctx.save(); c.ctx.setLineDash([5, 4]); c.ctx.strokeStyle = pal.grey; c.ctx.lineWidth = 2; c.ctx.beginPath();
      pr.forEach(function(q, i){ var X = ax.X(i), Y = ax.Y(q); if (i) c.ctx.lineTo(X, Y); else c.ctx.moveTo(X, Y); }); c.ctx.stroke(); c.ctx.restore();
      c.ctx.strokeStyle = pal.acc; c.ctx.lineWidth = 2.5; c.ctx.beginPath();
      hist.forEach(function(q, i){ var X = ax.X(i), Y = ax.Y(q); if (i) c.ctx.lineTo(X, Y); else c.ctx.moveTo(X, Y); }); c.ctx.stroke();
      hist.forEach(function(q, i){ S.draw.dot(c, ax.X(i), ax.Y(q), 3.5, pal.acc); });
      S.draw.text(c, "p(D) : simulée (bleu) · prédite sans dérive (pointillés)", ax.L + 6, H1 + 28, {size:10.5, align:"left", color:pal.grey});
      var f = fit(), nd = moths.filter(function(m){ return m.dark; }).length;
      ro.set(0, gen); ro.set(1, S.fmt(p, 3)); ro.set(2, S.fmt(f.wd, 2) + " / " + S.fmt(f.wl, 2)); ro.set(3, S.fmt(nd / Math.max(1, moths.length) * 100, 0) + " %");
      var fav = f.wd > f.wl + 0.01 ? "les sombres sont favorisés (mieux camouflés)" : f.wl > f.wd + 0.01 ? "les clairs sont favorisés (mieux camouflés)" : "aucun phénotype n'est favorisé";
      var s = f.wd - f.wl;
      info.set("Écorce " + (b < 0.4 ? "claire" : b > 0.6 ? "noircie" : "intermédiaire") + " : " + fav + ". Coefficient de sélection contre le moins bien camouflé : s ≈ " + S.fmt(Math.abs(s), 2) + ". " + (phase === 1 ? "Les oiseaux chassent…" : phase === 2 ? "Les survivants se reproduisent : nouvelle fréquence allélique." : ""), "ok");
    }
    function cycle(dt){
      tm += dt;
      if (phase === 0){ if (tm > 0.8){ phase = 1; tm = 0; var f = fit(), cand = [];
          moths.forEach(function(m){ var w = m.dark ? f.wd : f.wl; if (rnd() > w) m.eaten = true; });
          cand = moths.filter(function(m){ return m.eaten; }); birds = [];
          var nb = Math.min(3, Math.max(1, Math.ceil(cand.length / 8)));
          for (var i = 0; i < nb; i++) birds.push({x:-30 - i * 40, y:20 + i * 40, hits:cand.filter(function(_, j){ return j % nb === i; }), k:0, t:0});
        } }
      else if (phase === 1){
        var done = true;
        birds.forEach(function(bd){
          var m = bd.hits[bd.k];
          if (!m){ bd.x += 260 * dt; bd.y -= 40 * dt; return; }
          done = false; bd.x += (m.x - bd.x) * Math.min(1, dt * 4.5); bd.y += (m.y - bd.y) * Math.min(1, dt * 4.5);
          if (Math.hypot(m.x - bd.x, m.y - bd.y) < 10){ m.a = 0; bd.k++; }
        });
        if (done && birds.every(function(b2){ return b2.x > c.W + 20 || !b2.hits[b2.k]; }) && (tm > 0.5)){ if (birds.every(function(b2){ return !b2.hits[b2.k]; })){ phase = 2; tm = 0; birds = []; } }
        if (tm > 6){ moths.forEach(function(m){ if (m.eaten) m.a = 0; }); phase = 2; tm = 0; birds = []; }
      }
      else if (phase === 2){
        if (tm > 0.9){
          var surv = moths.filter(function(m){ return !m.eaten; }), tot = 0, dd = 0;
          surv.forEach(function(m){ dd += m.g; tot += 2; });
          if (tot === 0) { p = p; } else p = dd / tot;
          gen++; hist.push(p); spawn(); phase = 0; tm = 0;
          if (!auto.value) running = false;
        }
      }
    }
    k.button("Génération suivante", function(){ if (!running){ running = true; phase = 0; tm = 0; } }, true);
    k.button("Réinitialiser", function(){ reset(); });
    var pp = p0.el;
    p0.el.addEventListener("change", function(){ reset(); });
    nn.el.addEventListener("change", function(){ reset(); });
    reset(); k.draw(R);
    var lp = k.loop(function(dt){ tt += dt; if (auto.value && !running) running = true; if (running) cycle(dt * 1.0); moths.forEach(function(m){ if (!m.eaten) m.r += (rnd() - 0.5) * 0.02; }); R(); }); lp.play();
  }
});

})();
/* BIO3D-END:s_c10_selection.js */
