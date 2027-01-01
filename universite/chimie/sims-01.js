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
/* LABC : aides de dessin du style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.LABC = window.LABC || (function(){
  var F = "Mulish, system-ui, sans-serif", X = {};
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.LINE = "#c9d1dc"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + F; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  /* hauteur du canevas selon sa largeur */
  X.adapt = function(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m0 = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m0) return [+m0[1], +m0[2], +m0[3]]; h = String(h); if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.hex = hex;
  /* palette de nuit du mode studio (k.canvas(h, {studio:true})) : X.dk(ctx) dit si elle est active ; X.raw(ctx, fn) dessine
     sans traduction automatique, pour les couleurs de décor choisies ici (cartes bleu nuit, métal sombre, écrans, ombres) */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)", m0:"#2c3849", m1:"#19212e", scr:"#0d1b15", txt:"#a6f0c0"};
  X.nhex = function(col){ var v = SFA.night(col, "f"), m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v); return m ? "#" + ((1 << 24) + (+m[1] << 16) + (+m[2] << 8) + +m[3]).toString(16).slice(1) : v; };
  X.shade = function(h, f){ var c = hex(h); return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  X.rgba = function(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; };
  X.rgb = function(v){ return "rgb(" + v.map(function(x){ return Math.round(255 * X.clamp(x, 0, 1)); }).join(",") + ")"; };
  /* fond clair du labo : dégradé très doux et quadrillage léger */
  X.bg = function(ctx, W, H, grid){
    if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); if (grid !== false) X.raw(ctx, function(){ ctx.strokeStyle = X.N.grid; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); }); return; }
    ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H);
    if (grid !== false){ ctx.strokeStyle = "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); } };
  /* fond blanc uni du schéma */
  X.paper = function(ctx, W, H){ if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); return; } ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H); };
  /* ombre portée douce, elliptique */
  X.shadow = function(ctx, x, y, rx, ry, a){ if (rx <= 0 || ry <= 0) return; if (X.dk(ctx) && !ctx._raw){ X.raw(ctx, function(){ X.shadow(ctx, x, y, rx, ry, Math.min(0.6, (a == null ? 0.25 : a) * 2.2)); }); return; } ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = X.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + (a == null ? 0.25 : a) + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.glow = function(ctx, x, y, r, col, a){ if (r <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = X.rad(ctx, x, y, 0, r, [[0, col], [1, X.rgba(col.charAt(0) === "#" ? col : "#ffffff", 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.ball = function(ctx, x, y, r, col){ if (r <= 0) return; if (X.dk(ctx) && !ctx._raw){ var cn = X.nhex(col); X.raw(ctx, function(){ X.ball(ctx, x, y, r, cn); }); return; } ctx.fillStyle = X.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.05, [[0, X.shade(col, 0.5)], [0.4, col], [1, X.shade(col, -0.45)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* boîtier d'instrument : face légèrement bombée, ombre portée */
  X.box = function(ctx, x, y, w, h, col, r){
    /* studio : métal sombre (boîtier gris) ou teinte de nuit assombrie (boîtier coloré), liseré fin */
    if (X.dk(ctx)){ var c0 = hex(col), gr = Math.max(c0[0], c0[1], c0[2]) - Math.min(c0[0], c0[1], c0[2]) < 40, cn = gr ? null : X.nhex(col);
      X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = gr ? X.lin(ctx, x, y, x, y + h, [[0, X.N.m0], [1, X.N.m1]]) : X.lin(ctx, x, y, x, y + h, [[0, X.shade(cn, -0.25)], [1, X.shade(cn, -0.5)]]); ctx.fill(); ctx.restore();
        X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = X.lin(ctx, x, y, x, y + h, [[0, X.shade(col, 0.18)], [1, X.shade(col, -0.12)]]); ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = "rgba(15,27,45,.18)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* écran d'afficheur */
  X.lcd = function(ctx, x, y, w, h, txt, s, col){
    if (X.dk(ctx)){ var tc = col ? SFA.night(col, "f") : X.N.txt; X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.N.scr; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:tc, a:"right"}); }); return; }
    X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.lin(ctx, 0, y, 0, y + h, [[0, "#1d2a24"], [1, "#26352d"]]); ctx.fill(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:col || "#9ff0b8", a:"right"}); };
  /* texte avec indices : « U_s », « R_{ch} » */
  function parts(t){ var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)/g, m, last = 0; t = String(t); while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push([m[1] != null ? m[1] : m[2], 1]); last = re.lastIndex; } if (last < t.length) out.push([t.slice(last), 0]); return out; }
  X.tw = function(ctx, t, s, w){ ctx.save(); var v = 0; parts(t).forEach(function(p){ ctx.font = X.font(p[1] ? s * 0.72 : s, w); v += ctx.measureText(p[0]).width; }); ctx.restore(); return v; };
  /* texte : o = {s, w, c, a (align), b (baseline), halo} */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle";
    P.forEach(function(p){ var ss = p[1] ? s * 0.72 : s, yy = y + (p[1] ? s * 0.28 : 0); ctx.font = X.font(ss, w);
      if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(p[0], x0, yy); }
      ctx.fillStyle = o.c || X.INK; ctx.fillText(p[0], x0, yy); x0 += ctx.measureText(p[0]).width; });
    ctx.restore(); return tw; };
  /* carte blanche ombrée */
  X.card = function(ctx, x, y, w, h, o){ o = o || {};
    /* studio : carte bleu nuit un peu plus claire que le fond, liseré fin, sans ombre */
    if (X.dk(ctx) && (!o.fill || /^#f{3}(f{3})?$|^rgba?\(255, ?255, ?255/i.test(o.fill))){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = X.N.card; ctx.fill(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sh == null ? 0.12 : o.sh) + ")"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = o.fill || "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* étiquette en pastille ; renvoie sa largeur. o = {s, w, c, bg, a, dot} */
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, tw = X.tw(ctx, t, s, o.w || 800), pad = 7, dw = o.dot ? 13 : 0, w = tw + pad * 2 + dw, h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    if (X.dk(ctx) && !o.bg) X.raw(ctx, function(){ ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = X.N.tag; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); });
    else { ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.94)"; ctx.fill(); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
    if (o.dot){ ctx.fillStyle = o.dot; ctx.beginPath(); ctx.arc(x0 + pad + 4, y, 4, 0, 6.2832); ctx.fill(); }
    X.T(ctx, t, x0 + pad + dw, y + 0.5, {s:s, w:o.w || 800, c:o.c || X.INK, a:"left"}); return w; };
  X.tagW = function(ctx, t, o){ o = o || {}; return X.tw(ctx, t, o.s || 12, o.w || 800) + 14 + (o.dot ? 13 : 0); };
  /* flèche : trait + pointe pleine */
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, hs, dash){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; hs = Math.min(hs || 9, L * 0.6); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * hs * 0.8, y1 - Math.sin(a) * hs * 0.8); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(a - 0.4) * hs, y1 - Math.sin(a - 0.4) * hs); ctx.lineTo(x1 - Math.cos(a + 0.4) * hs, y1 - Math.sin(a + 0.4) * hs); ctx.closePath(); ctx.fill(); ctx.restore(); };
  X.line = function(ctx, pts, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  /* point sur une polyligne, à la fraction f de sa longueur */
  X.along = function(pts, f){ var L = 0, seg = [], i; for (i = 1; i < pts.length; i++){ var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; } var d = ((f % 1) + 1) % 1 * L; for (i = 0; i < seg.length; i++){ if (d <= seg[i]){ var u = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } d -= seg[i]; } return pts[pts.length - 1]; };
  /* poignée à attraper (cercle blanc cerclé) */
  X.grip = function(ctx, x, y, col, r){ r = r || 7; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); };
  /* titre de la carte du haut : grande valeur + phrase sobre en minuscules */
  X.head = function(ctx, x, y, w, h, big, small, o){ o = o || {}; X.card(ctx, x, y, w, h); var bs = o.bs || 24; X.T(ctx, big, x + 16, y + (small ? h * 0.38 : h / 2), {s:bs, w:800, a:"left", c:o.c || X.INK}); if (small) X.T(ctx, small, x + 16, y + h * 0.74, {s:o.ss || 13, w:600, a:"left", c:o.sc || X.MUT}); };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, onStart){ var d = {on:true, t:0}; d.stop = function(){ d.on = false; }; d.btn = k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; if (onStart) onStart(); }); return d; };
  return X;
})();
/* NUC : aides des simulations du noyau (vague 7, 26/12/2026) : horloge réelle, billes, noyaux en volume, nucléides écrits A sur Z */
window.NUC = window.NUC || (function(){
  var D = window.LABC, N = {};
  N.PR = "#d8453b"; N.NE = "#8e98a6"; N.EL = "#1a5fa8"; N.PO = "#c2337a"; N.NU = "#6d4fc4"; N.AM = "#e08a1e";
  /* temps réel écoulé depuis le dernier appel (la démo garde son rythme même si la machine rame) */
  N.rt = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  /* rythme : table [[temps réel, temps de la scène], …] ; au-delà du dernier point, le temps de la scène avance normalement */
  N.warp = function(pts){ return function(t){ for (var i = 1; i < pts.length; i++) if (t < pts[i][0]) return pts[i - 1][1] + (t - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]) * (pts[i][1] - pts[i - 1][1]); var z = pts[pts.length - 1]; return z[1] + t - z[0]; }; };
  /* nombre à d décimales fixes, virgule et espace des milliers */
  N.fx = function(v, d){ var s = Math.abs(v).toFixed(d), p = s.split("."), z = +s === 0; return (v < 0 && !z ? "−" : "") + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + (p[1] ? "," + p[1] : ""); };
  N.sup = function(n){ return String(n).replace(/\d/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]; }); };
  N.mix = function(a, b, u){ var A = D.hex(a), B = D.hex(b); return "#" + ((1 << 24) + (Math.round(D.lerp(A[0], B[0], u)) << 16) + (Math.round(D.lerp(A[1], B[1], u)) << 8) + Math.round(D.lerp(A[2], B[2], u))).toString(16).slice(1); };
  /* texte avec indices « E_L », « T_{eff} » et exposants Unicode (¹⁴C, NO₃⁻) redessinés avec les chiffres normaux de la police : tous à la même taille. Mêmes options que D.T */
  var SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻", SUB = "₀₁₂₃₄₅₆₇₈₉", TC = {};
  function parts(t){ if (TC[t]) return TC[t]; var out = [], i = 0, s = String(t), cur = "", kd = 0;
    function add(ch, kk){ if (kk !== kd && cur){ out.push([cur, kd]); cur = ""; } kd = kk; cur += ch; }
    while (i < s.length){ var ch = s[i], a = SUP.indexOf(ch), b = SUB.indexOf(ch);
      if (a >= 0){ add("0123456789+−"[a], 2); i++; } else if (b >= 0){ add("0123456789"[b], 1); i++; }
      else if (ch === "_" && s[i + 1] === "{"){ var e = s.indexOf("}", i); s.slice(i + 2, e).split("").forEach(function(q){ add(q, 1); }); i = e + 1; }
      else if (ch === "_" && /[A-Za-z0-9]/.test(s[i + 1] || "")){ add(s[i + 1], 1); i += 2; }
      else { add(ch, 0); i++; } }
    if (cur) out.push([cur, kd]); return TC[t] = out; }
  /* téléphones étroits : sous 335 px de canevas, on dessine pour une largeur logique de 332 à 335 px et on réduit l'ensemble (8 % au plus à partir
     d'un écran de 360 px). N.mn : taille logique en dessous de laquelle aucun texte ne descend, soit 11 px réels à l'écran */
  N.mn = 11; N.zf = function(w){ return w >= 335 ? 1 : w / Math.max(332, Math.min(335, w / 0.92)); };
  N.fit = function(c, paint){ var W0 = c.W, H0 = c.H, z = N.zf(W0), o = N.mn; if (z >= 1){ N.mn = 11; paint(); return; }
    N.mn = 11 / z; c.ctx.save(); c.ctx.scale(z, z); c.W = W0 / z; c.H = H0 / z; try { paint(); } finally { c.ctx.restore(); c.W = W0; c.H = H0; N.mn = o; } };
  N.pointer = function(c, fn){ c.pointer(function(type, p){ var z = N.zf(c.W); fn(type, {x:p.x / z, y:p.y / z}); }); };
  N.tw = function(ctx, t, s, w){ s = Math.max(s, N.mn); ctx.save(); var v = 0; parts(t).forEach(function(p){ ctx.font = D.font(p[1] ? s * 0.68 : s, w || 700); v += ctx.measureText(p[0]).width; }); ctx.restore(); return v; };
  N.T = function(ctx, t, x, y, o){ o = o || {}; var s = Math.max(o.s || 13, N.mn), w = o.w || 700, tw = N.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle"; var P = parts(t);
    [0, 1].forEach(function(pass){ if (!pass && !o.halo) return; var xx = x0; P.forEach(function(p){ var yy = y + (p[1] === 1 ? s * 0.26 : p[1] === 2 ? -s * 0.3 : 0); ctx.font = D.font(p[1] ? s * 0.68 : s, w);
      if (!pass){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(p[0], xx, yy); } else { ctx.fillStyle = o.c || D.INK; ctx.fillText(p[0], xx, yy); } xx += ctx.measureText(p[0]).width; }); });
    ctx.restore(); return tw; };
  N.HAL = "rgba(255,255,255,.96)";   /* liseré clair ; traduit en bleu nuit en mode studio */
  N.tagW = function(ctx, t, o){ o = o || {}; return N.tw(ctx, t, o.s || 12, o.w || 800) + 14 + (o.dot ? 13 : 0); };
  /* pastille : même dessin que D.tag, avec les exposants ci-dessus */
  N.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, w = N.tagW(ctx, t, o), h = o.h || s + 10, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    if (D.dk(ctx) && !o.bg) D.raw(ctx, function(){ D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = D.N.tag; ctx.fill(); ctx.strokeStyle = D.N.edge; ctx.lineWidth = 1; ctx.stroke(); });
    else { ctx.save(); D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.95)"; ctx.fill(); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
    if (o.dot){ ctx.fillStyle = o.dot; ctx.beginPath(); ctx.arc(x0 + 11, y, 4, 0, 6.2832); ctx.fill(); }
    N.T(ctx, t, x0 + 7 + (o.dot ? 13 : 0), y + 0.5, {s:s, w:o.w || 800, c:o.c || D.INK, a:"left"}); return w; };
  /* bille ombrée : dessinée une fois par couleur, puis recopiée (238 nucléons par image sans ralentir) */
  var SP = {}, NS = 0;
  N.ball = function(ctx, x, y, r, col, a){ if (!(r > 0) || !isFinite(x) || !isFinite(y)) return;
    var dk = D.dk(ctx), key = (dk ? "n" : "j") + col, sp = SP[key];
    if (!sp){ if (++NS > 160){ SP = {}; NS = 0; } sp = document.createElement("canvas"); sp.width = sp.height = 96; var g = sp.getContext("2d"), cc = dk ? D.nhex(col) : col, q = g.createRadialGradient(33, 29, 2, 48, 48, 47);
      q.addColorStop(0, D.shade(cc, 0.72)); q.addColorStop(0.42, cc); q.addColorStop(1, D.shade(cc, -0.48)); g.fillStyle = q; g.beginPath(); g.arc(48, 48, 46.5, 0, 6.2832); g.fill(); SP[key] = sp; }
    if (a != null && a < 1){ if (a <= 0) return; var o = ctx.globalAlpha; ctx.globalAlpha = o * a; ctx.drawImage(sp, x - r * 1.03, y - r * 1.03, r * 2.06, r * 2.06); ctx.globalAlpha = o; }
    else ctx.drawImage(sp, x - r * 1.03, y - r * 1.03, r * 2.06, r * 2.06); };
  /* empilement compact de n sphères de diamètre 1 autour de l'origine (les plus proches du centre d'abord) */
  var PK = {};
  N.pack = function(n){ if (PK[n]) return PK[n]; var s = 7 * n + 13, i, j, it, P = [], R = 0.62 * Math.pow(n, 1 / 3);
    function rnd(){ s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }
    for (i = 0; i < n; i++){ var z = 2 * rnd() - 1, f = 6.2832 * rnd(), q = R * Math.pow(rnd(), 1 / 3), w = Math.sqrt(1 - z * z); P.push([q * w * Math.cos(f), q * w * Math.sin(f), q * z]); }
    if (n > 1) for (it = 0; it < 150; it++){ var pull = 0.06 * (1 - it / 170);
      for (i = 0; i < n; i++){ P[i][0] *= 1 - pull; P[i][1] *= 1 - pull; P[i][2] *= 1 - pull; }
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++){ var a = P[i], b = P[j], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], d2 = dx * dx + dy * dy + dz * dz; if (d2 >= 1 || d2 < 1e-9) continue; var d = Math.sqrt(d2), m = (1 - d) * 0.5 / d; a[0] -= dx * m; a[1] -= dy * m; a[2] -= dz * m; b[0] += dx * m; b[1] += dy * m; b[2] += dz * m; } }
    else P = [[0, 0, 0]];
    var g = [0, 0, 0]; P.forEach(function(p){ g[0] += p[0] / n; g[1] += p[1] / n; g[2] += p[2] / n; }); P.forEach(function(p){ p[0] -= g[0]; p[1] -= g[1]; p[2] -= g[2]; });
    P.sort(function(a, b){ return (a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) - (b[0] * b[0] + b[1] * b[1] + b[2] * b[2]); });
    P.R = P.reduce(function(m, p){ return Math.max(m, Math.hypot(p[0], p[1], p[2]) + 0.5); }, 0.5); return PK[n] = P; };
  /* z protons répartis au hasard (toujours le même tirage) parmi n nucléons : tableau de booléens */
  var MX = {};
  N.isP = function(z, n){ var key = z + "/" + n; if (MX[key]) return MX[key]; var s = 31 * n + z + 5, o = [], i; for (i = 0; i < n; i++) o.push(i < z); for (i = n - 1; i > 0; i--){ s = (s * 16807) % 2147483647; var j = s % (i + 1), t = o[i]; o[i] = o[j]; o[j] = t; } return MX[key] = o; };
  N.rot = function(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; };
  /* ligne d'équation : jetons {t:"C", A:14, Z:6} (nucléide), {t:"e", A:0, Z:"−1"} ou chaîne ; anti:true = barre sur le symbole. Renvoie la largeur ; paint = false : mesure */
  N.eq = function(ctx, toks, x, y, s, o){ o = o || {}; var x0 = x, w = 800; ctx.save(); ctx.textBaseline = "middle";
    toks.forEach(function(k){ if (typeof k === "string") k = {t:k};
      var col = k.c || o.c || D.INK, sm = s * 0.6;
      if (k.A != null){ ctx.font = D.font(sm, w); var a = String(k.A), z = String(k.Z), mw = Math.max(ctx.measureText(a).width, ctx.measureText(z).width);
        if (o.paint !== false){ ctx.fillStyle = k.ca || col; ctx.textAlign = "right"; ctx.fillText(a, x + mw, y - s * 0.37); ctx.fillStyle = k.cz || col; ctx.fillText(z, x + mw, y + s * 0.4); } x += mw + s * 0.06; }
      ctx.font = D.font(s, w); var tw = ctx.measureText(k.t).width;
      if (o.paint !== false){ ctx.textAlign = "left"; ctx.fillStyle = col; ctx.fillText(k.t, x, y);
        if (k.anti){ ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.4, s * 0.075); ctx.beginPath(); ctx.moveTo(x + tw * 0.1, y - s * 0.4); ctx.lineTo(x + tw * 0.95, y - s * 0.4); ctx.stroke(); } }
      x += tw;
      if (k.up){ ctx.font = D.font(sm, w); if (o.paint !== false){ ctx.textAlign = "left"; ctx.fillText(k.up, x + 1, y - s * 0.34); } x += ctx.measureText(k.up).width + 1; }
      x += (k.gap == null ? s * 0.22 : k.gap); });
    ctx.restore(); return x - x0; };
  /* paquet d'onde (photon) entre deux points, tête à la fraction u */
  N.wave = function(ctx, x0, y0, x1, y1, u, col, o){ o = o || {}; var L = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / L, uy = (y1 - y0) / L, h = u * L, len = o.len || 46, t0 = Math.max(0, h - len), wl = o.wl || 13, am = o.amp || 5; if (h < 2) return;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = o.w || 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; if (o.a != null) ctx.globalAlpha *= o.a; ctx.beginPath();
    for (var s = t0; s <= h; s += 1){ var f = Math.sin(Math.PI * (s - h + len) / len), v = Math.sin((s - h) / wl * 6.2832) * am * f, px = x0 + ux * s - uy * v, py = y0 + uy * s + ux * v; if (s === t0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
    ctx.stroke(); ctx.restore(); };
  /* carte du haut : grande valeur et phrase, tailles ajustées à la largeur ; o.r = largeur réservée à droite */
  N.head = function(ctx, W, h, big, small, o){ o = o || {}; var res = o.r || 0, bs = o.bs || (W < 420 ? 23 : 27), ss = o.ss || (W < 420 ? 13 : 14); D.card(ctx, 10, 10, W - 20, h);
    if (typeof big === "string"){ while (bs > 15 && N.tw(ctx, big, bs, 800) > W - 48 - res) bs -= 0.5; N.T(ctx, big, 25, 10 + h * 0.37, {s:bs, w:800, a:"left", c:o.c || D.INK}); }
    if (small){ while (ss > 11 && N.tw(ctx, small, ss, 600) > W - 48) ss -= 0.5; N.T(ctx, small, 25, 10 + h * 0.77, {s:ss, w:600, a:"left", c:D.MUT}); } };
  return N;
})();
/* Chimie BA1 · aides graphiques communes (3D maison, sphères ombrées, orbitales) — utilisées par plusieurs chapitres */
(function(){
if (window.UC) return;
var UC = window.UC = {};
UC.COL = {H:"#e6ebf2", C:"#4b5563", N:"#2f5fb3", O:"#d6392f", F:"#5fb85a", Cl:"#2fa84f", Br:"#9a2a1c", I:"#7b3fb0", B:"#d08a3c", S:"#d9b61c", P:"#e08a2a", Xe:"#7b5cb8", A:"#1f4b9e", X:"#2a9d6f", Na:"#7b5cb8", Ag:"#9aa5b1"};
UC.shade = function(hex, f){
  var n = parseInt(String(hex).replace("#", ""), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(r) + "," + q(g) + "," + q(b) + ")";
};
/* sphère ombrée (reflet en haut à gauche) */
UC.ball = function(ctx, x, y, r, hex, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.05);
  g.addColorStop(0, UC.shade(hex, 0.78)); g.addColorStop(0.45, hex); g.addColorStop(1, UC.shade(hex, -0.45));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, Math.max(r, 0.5), 0, 7); ctx.fill(); ctx.restore();
};
/* ombre portée douce sous un objet */
UC.floor = function(c, cx, cy, rx, ry){
  var ctx = c.ctx; ctx.save(); ctx.translate(cx, cy); ctx.scale(1, ry / rx);
  var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, "rgba(15,27,45,.16)"); g.addColorStop(1, "rgba(15,27,45,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill(); ctx.restore();
};
/* liaison en bâtonnet (liseré sombre + reflet) */
UC.stick = function(ctx, x1, y1, x2, y2, w, col, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.lineCap = "round";
  col = col || "#8a95a3";
  ctx.strokeStyle = UC.shade(col, -0.35); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = w * 0.62; ctx.stroke();
  ctx.strokeStyle = UC.shade(col, 0.65); ctx.lineWidth = Math.max(1, w * 0.18); ctx.beginPath(); ctx.moveTo(x1 - w * 0.12, y1 - w * 0.12); ctx.lineTo(x2 - w * 0.12, y2 - w * 0.12); ctx.stroke();
  ctx.restore();
};
UC.rot = function(p, a, b){
  var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1];
  return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)];
};
/* projection en perspective : st = {a, b} ; renvoie {x, y, z, s} (s = facteur d'échelle de perspective) */
UC.proj = function(p, st, sc, cx, cy){
  var r = UC.rot(p, st.a, st.b), s = 1 / (1 - r[2] * 0.11);
  return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s};
};
/* glisser = tourner ; le dessin reprend aussitôt. st = {a, b} ; rotation lente automatique tant qu'on ne touche pas */
UC.view = function(k, c, st, auto){
  st.auto = auto !== false;
  c.pointer(function(type, p){
    if (type === "down"){ st.lx = p.x; st.ly = p.y; st.drag = true; st.auto = false; }
    if (type === "drag" && st.lx != null){ st.a += (p.x - st.lx) * 0.012; st.b = Math.max(-1.5, Math.min(1.5, st.b + (p.y - st.ly) * 0.012)); st.lx = p.x; st.ly = p.y; k.redraw(); }
    if (type === "up"){ st.lx = null; st.drag = false; }
  });
  var lp = k.loop(function(dt){ if (st.auto && !st.drag){ st.a += dt * 0.35; k.redraw(); } });
  lp.play(); return lp;
};
/* lobe d'orbitale (goutte) partant de (x, y) dans la direction ang, longueur L, largeur W */
UC.lobe = function(ctx, x, y, ang, L, W, col, alpha, stroke){
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(L * 0.25, -W * 0.9, L * 0.95, -W * 0.9, L, 0); ctx.bezierCurveTo(L * 0.95, W * 0.9, L * 0.25, W * 0.9, 0, 0); ctx.closePath();
  var g = ctx.createLinearGradient(0, 0, L, 0); g.addColorStop(0, UC.rgba(col, alpha * 0.9)); g.addColorStop(1, UC.rgba(col, alpha * 0.35));
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 1.3; ctx.strokeStyle = stroke || UC.rgba(col, Math.min(1, alpha + 0.35)); ctx.stroke(); ctx.restore();
};
UC.rgba = function(hex, a){
  var n = parseInt(String(hex).replace("#", ""), 16); return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
};
/* bulle de texte sur canvas (vignette d'étiquette) */
UC.tag = function(S, c, s, x, y, col, o){ o = o || {}; S.draw.label(c, s, x, y, {color:col, size:o.size || 12, align:o.align, base:o.base, math:o.math}); };
/* dégradé de fond pour une scène (ciel de laboratoire) */
UC.bg = function(c, top, bot){
  var ctx = c.ctx, g = ctx.createLinearGradient(0, 0, 0, c.H); g.addColorStop(0, top || "#f6f9fc"); g.addColorStop(1, bot || "#ffffff");
  ctx.fillStyle = g; ctx.fillRect(0, 0, c.W, c.H);
};
/* taille de police adaptée à la largeur du canvas (téléphone) */
UC.fs = function(c, base){ return c.W < 420 ? Math.max(10, base - 1) : base; };
})();

/* Chimie BA1 · c01 · Atome, spectre et radioactivité — contenu SFA original */
(function(){
var HC_EV_NM = 1239.84;      /* h·c en eV·nm */
var E1 = 13.606;             /* énergie d'ionisation de H, eV */

/* couleur approchée d'une longueur d'onde visible */
function wl2rgb(w){
  var r = 0, g = 0, b = 0, f;
  if (w >= 380 && w < 440){ r = -(w - 440) / 60; b = 1; }
  else if (w < 490){ g = (w - 440) / 50; b = 1; }
  else if (w < 510){ g = 1; b = -(w - 510) / 20; }
  else if (w < 580){ r = (w - 510) / 70; g = 1; }
  else if (w < 645){ r = 1; g = -(w - 645) / 65; }
  else if (w <= 750){ r = 1; }
  else return null;
  f = w < 420 ? 0.35 + 0.65 * (w - 380) / 40 : w > 700 ? 0.35 + 0.65 * (750 - w) / 50 : 1;
  return "rgb(" + Math.round(255 * r * f) + "," + Math.round(255 * g * f) + "," + Math.round(255 * b * f) + ")";
}

/* ---------- 1. Spectre de l'hydrogène ---------- */
/* <v8 uc-c01-bohr> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : l'atome de Bohr en grand, vu d'en haut (les orbites) puis de profil (le puits d'énergie) ; largeur = rayon de l'orbite, hauteur = énergie */
SFA.sim({
  id: "uc-c01-bohr", ch: "c01", tag: "Atome",
  titre: "Spectre d'émission et d'absorption de l'hydrogène",
  resume: "L'électron saute d'une orbite de Bohr à l'autre dans le puits d'énergie de l'atome : le photon part, et sa raie s'allume dans le spectre (Lyman, Balmer, Paschen).",
  but: "Clique un niveau : l'électron y saute, un photon est émis (il descend) ou absorbé (il monte), et la raie correspondante apparaît dans le spectre. Fais glisser la scène pour passer de la vue d'en haut (les orbites) à la vue de profil (les énergies). Repère la raie rouge de Balmer : n = 3 → 2, 656 nm.",
  aRetenir: "ΔE = 13,6·Z²·|1/n<sub>f</sub>² − 1/n<sub>i</sub>²| eV ; λ = hc/ΔE ; 1/λ = R<sub>H</sub>·Z²·|1/n<sub>f</sub>² − 1/n<sub>i</sub>²| avec R<sub>H</sub> = 1,097·10⁷ m⁻¹. Émission : n<sub>i</sub> > n<sub>f</sub> ; absorption : n<sub>i</sub> < n<sub>f</sub> (la raie est à la même longueur d'onde). Rayon de l'orbite : r<sub>n</sub> = n²·a₀/Z, avec a₀ = 0,0529 nm.",
  piege: "Une raie d'absorption occupe la même position qu'une raie d'émission : seule la lumière change (raie noire sur fond continu, ou raie colorée sur fond noir). Le modèle de Bohr n'est exact que pour un seul électron (H, He⁺, Li²⁺). Dans la vue de profil, la hauteur est une énergie, pas une position : l'orbite reste plane.",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 26.5, TW = 2.1;
    var NOM = {1: "Lyman", 2: "Balmer", 3: "Paschen", 4: "Brackett", 5: "Pfund"}, A0 = 0.0529;
    var st = {a: 3, b: 2, t: 0, e: 0, ph: -1, el: 90, elT: 24, nm: 5, mix: 0, phi: 0.5, az: 0, lit: [], cur: 3, cho: 0, vis: 0, hov: 0, T: 0};
    var zs = k.select("Espèce à un électron", [[1, "H (Z = 1)"], [2, "He⁺ (Z = 2)"], [3, "Li²⁺ (Z = 3)"]], 1, function(){ libre(st.a, st.b); });
    var ni = k.slider("Niveau de départ n<sub>i</sub>", 1, 8, 1, 3, "", function(v){ libre(v, st.b); });
    var nf = k.slider("Niveau d'arrivée n<sub>f</sub>", 1, 8, 1, 2, "", function(v){ libre(st.a, v); });
    k.button("Rejouer la transition", function(){ libre(st.a, st.b); });
    var demo = D.demo(k, function(){ zs.set(1); drive(0); });
    var ro = k.readouts(["Nature", "ΔE du photon", "ΔE (J)", "λ", "ν", "Série / zone"]), nt = D.note(k);
    function dE(Z, a, b){ return E1 * Z * Z * Math.abs(1 / (a * a) - 1 / (b * b)); }
    function lam(Z, a, b){ return HC_EV_NM / dE(Z, a, b); }
    function teinte(l){ return l < 380 ? "ultraviolet" : l < 425 ? "violet" : l < 450 ? "bleu-violet" : l < 480 ? "bleu" : l < 500 ? "bleu-vert" : l < 565 ? "vert" : l < 590 ? "jaune" : l < 625 ? "orange" : l <= 750 ? "rouge" : "infrarouge"; }
    function visi(l){ return l < 380 || l > 750 ? null : wl2rgb(l); }
    function raie(l){ return visi(l) || "#9fb0c8"; }
    function encre(l){ return l < 380 || l > 750 ? D.MUT : l < 425 ? "#6d28d9" : l < 450 ? "#4338ca" : l < 480 ? "#1d5fd0" : l < 500 ? "#0b7285" : l < 565 ? "#15803d" : l < 625 ? "#a85a00" : "#d0161b"; }
    function nmT(l){ return D.fx(l, l >= 300 ? 0 : l >= 30 ? 1 : 2); }
    /* ---- mode libre : la transition a → b se joue une fois, l'électron reste ensuite sur l'orbite d'arrivée ---- */
    function libre(a, b){ var d = demo.on; demo.stop(); if (d) st.elT = 24; st.a = a; st.b = b; ni.set(a); nf.set(b); st.t = 0; st.cho = 0; st.vis = 1; st.cur = Math.max(a, b); }
    function pas(dt){ st.t += dt; var t = st.t, em = st.a > st.b, sm = st.a === st.b;
      st.e = sm ? 0 : em ? D.ease(D.u(t, 0.5, 1)) : D.ease(D.u(t, 1.5, 2)); st.ph = sm ? -1 : em ? (t > 0.95 && t < TW ? D.u(t, 0.95, TW) : -1) : t > 0.3 && t < 1.55 ? D.u(t, 0.3, 1.55) : -1;
      var g = Math.min(1, dt * 5); st.el += (st.elT - st.el) * g; st.nm += (D.clamp(Math.max(st.a, st.b) + 1, 5, 8) - st.nm) * g; st.mix += ((em || sm ? 0 : 1) - st.mix) * Math.min(1, dt * 7); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var SA = [[3, 2, 3.4], [4, 2, 9.1], [5, 2, 13.5]], AB = 20.7;
    function drive(t){ var i = t < 8 ? 0 : t < 12.6 ? 1 : 2, q = SA[i], t0 = q[2], abs = t >= 19.6;
      st.a = abs ? 2 : q[0]; st.b = abs ? 3 : q[1]; st.cur = Math.max(st.a, st.b); ni.set(st.a); nf.set(st.b); st.nm = 5; st.mix = D.ease(D.u(t, 19.7, 20.4)); st.lit = [];
      SA.forEach(function(z){ if (t >= z[2] + 1.65) st.lit.push([z[0], D.u(t, z[2] + 1.65, z[2] + 1.9)]); }); for (i = 6; i <= 14; i++) if (t > 17.3 + (i - 6) * 0.13) st.lit.push([i, D.u(t, 17.3 + (i - 6) * 0.13, 17.5 + (i - 6) * 0.13)]);
      st.cho = 0; if (abs){ st.e = D.ease(D.u(t, AB + 1.2, AB + 1.7)); st.ph = t > AB && t < AB + 1.25 ? D.u(t, AB, AB + 1.25) : -1; st.lit = t >= AB ? [[3, D.u(t, AB, AB + 0.3)]] : []; }
      else { st.e = D.ease(D.u(t, t0, t0 + 0.5)); st.ph = t > t0 + 0.45 && t < t0 + 1.65 ? D.u(t, t0 + 0.45, t0 + 1.65) : -1; if (t0 > 5) st.cho = D.u(t, t0 - 1, t0 - 0.45); }
      st.vis = abs ? (t >= AB + 1.5 ? 1 : 0) : t >= t0 + 1.65 ? 1 : 0; st.el = 90 - 66 * D.ease(D.u(t, 1.5, 2.9)) + 66 * D.ease(D.u(t, TF - 1.2, TF)); }
    function titre(t){ return D.titre(t, [[0, "D'où vient la raie rouge ?", ["l'atome d'hydrogène vu d'en haut, électron sur l'orbite n = 3", "l'atome H vu d'en haut, électron en n = 3"]],
      [1.55, "De profil : un puits d'énergie", ["plus l'orbite est serrée, plus l'énergie est basse", "orbite plus serrée, énergie plus basse"]],
      [3.35, "L'électron saute : n = 3 → 2", ["il perd 1,89 eV : c'est l'énergie du photon émis", "il perd 1,89 eV, que le photon emporte"]],
      [5.05, [["Raie rouge : λ ≈ 656 nm", encre(656)]], ["λ = hc/ΔE ≈ 1 240/1,89 ≈ 656 nm", "λ = hc/ΔE ≈ 656 nm"]],
      [8, "Et depuis n = 4 ?", ["un choc remonte l'électron, puis il retombe en n = 2", "un choc le remonte, puis il retombe"]],
      [10.75, [["Saut plus grand : λ ≈ 486 nm", encre(486)]], ["ΔE ≈ 2,55 eV : raie bleu-vert, longueur d'onde plus courte", "ΔE ≈ 2,55 eV : raie bleu-vert"]],
      [12.6, "Et depuis n = 5 ?", ["saut encore plus grand, toujours vers n = 2", "toujours vers n = 2"]],
      [15.15, [["Encore plus court : λ ≈ 434 nm", encre(434)]], ["ΔE ≈ 2,86 eV : raie bleu-violet"]],
      [17.25, "Arrivée en n = 2 : série de Balmer", ["les raies se serrent vers la limite : 364,5 nm", "elles se serrent vers 364,5 nm"]],
      [19.65, "Et dans l'autre sens ?", ["on éclaire l'atome, électron en n = 2, avec de la lumière blanche", "on éclaire l'atome en lumière blanche"]],
      [AB + 1.5, "Absorption : raie noire à 656 nm", ["n = 2 → 3 : même saut, donc même longueur d'onde", "n = 2 → 3 : même saut, même λ"]]]); }
    /* ---- gestes : cliquer un niveau, glisser pour incliner ---- */
    function pick(p){ var b = 0, bd = 13, n, d; if (!G.P || p.y < 92 || p.y > G.yb) return 0;
      for (n = 1; n <= Math.floor(st.nm + 0.3); n++){ var q = Math.cos(st.el * 0.01745) > 0.35 ? Math.abs(p.y - G.yn(n)) : Math.abs(Math.hypot(p.x - G.cx, (p.y - G.yn(n)) / Math.max(0.2, Math.sin(st.el * 0.01745))) - G.rn(n)); if (q < bd){ bd = q; b = n; } } return b; }
    c.pointer(function(type, q){ var p = V.pt(q), n;
      if (type === "move"){ st.hov = pick(p); c.cv.style.cursor = st.hov ? "pointer" : p.y > 90 && p.y < G.yb ? "grab" : "default"; return; }
      if (type === "down"){ st.dn = p.y > 90 && p.y < G.yb ? {x: p.x, y: p.y, el: st.el, az: st.az, mv: 0} : null; }
      if (type === "drag" && st.dn){ var dx = p.x - st.dn.x, dy = p.y - st.dn.y; if (!st.dn.mv && Math.hypot(dx, dy) > 6){ st.dn.mv = 1; if (demo.on){ var va = st.a, vb = st.b; libre(va, vb); st.t = 9; } st.hov = 0; } if (st.dn.mv){ st.elT = st.el = D.clamp(st.dn.el + dy * 0.45, 0, 90); st.az = st.dn.az - dx * 0.012; c.cv.style.cursor = "grabbing"; } }
      if (type === "up"){ if (st.dn && !st.dn.mv && (n = pick(p))){ var ici = demo.on ? (st.e > 0.5 ? st.b : st.a) : st.e > 0.5 ? st.b : st.t > 0.3 ? st.a : st.a; if (n !== ici) libre(ici, n); } st.dn = null; }
      k.redraw(); });
    /* ---- dessin ---- */
    function bille(ctx, x, y, r, col, s){ var cn; D.raw(ctx, function(){ cn = D.nt(ctx, col); ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.35, [[0, "#ffffff"], [0.3, D.shade(cn, 0.35)], [0.75, cn], [1, D.shade(cn, -0.35)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); if (s) D.T(ctx, s, x, y + 0.5, {s: Math.max(12.2, r * 1.15), w: 800, c: "#ffffff"}); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, Z = +zs.value, a = st.a, b = st.b, sm = a === b, em = a > b, i, n, L = sm ? 0 : lam(Z, a, b), E = sm ? 0 : dE(Z, a, b), lo = Math.min(a, b), hi = Math.max(a, b);
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1); }
      else if (sm) D.head(ctx, W, "Aucune transition : n = " + a, ["l'électron reste sur son orbite : clique un autre niveau", "clique un autre niveau"]);
      else D.head(ctx, W, [[(em ? "Émission : " : "Absorption : "), D.INK], ["λ ≈ " + nmT(L) + " nm", encre(L)]], ["n = " + a + " → " + b + " · ΔE ≈ " + D.fx(E, 2) + " eV · " + (L < 380 || L > 750 ? teinte(L) + ", invisible" : em ? "raie " + teinte(L) : "raie noire dans le " + teinte(L)), "n = " + a + " → " + b + " · ΔE ≈ " + D.fx(E, 2) + " eV · " + (em || L < 380 || L > 750 ? teinte(L) : "raie noire")]);
      /* ---- le puits : surface de révolution, rayon croissant avec n, hauteur = énergie (échelles resserrées) ---- */
      var y0 = 90, hc = 346, el = st.el * 0.0174533, se = Math.sin(el), ce = Math.cos(el), nm = st.nm, nr = nm + 0.35, xl = mob ? 58 : 76, xa = W - (mob ? 74 : 88), fx = D.ease(D.u(ce, 0.25, 0.75)), cx = D.lerp(W / 2, (xl + xa) / 2 + 2, fx), R = D.lerp(Math.min(W / 2 - 22, 154), Math.min((xa - xl) / 2 - 5, 158), fx), H3 = 250, cy = y0 + 166;
      D.card(ctx, 10, y0, W - 20, hc); G.yb = y0 + hc; G.P = 1; G.cx = cx;
      function rn(v){ return R * v / nr; } function zn(v){ return -H3 * Math.pow(v, -0.7); } function yn(v){ return cy - (zn(v) + H3 * 0.53) * ce; } G.rn = rn; G.yn = yn;
      function pt(v, f){ return [cx + rn(v) * Math.cos(f), yn(v) + rn(v) * Math.sin(f) * se]; }
      function demi(v, f0, f1, rev){ var q = []; for (var j = 0; j <= 24; j++) q.push(pt(v, f0 + (f1 - f0) * (rev ? 24 - j : j) / 24)); return q; }
      function nappe(f0, f1, al){ var N = 15, j, v0, v1, lim = 0.84; ctx.save(); ctx.globalAlpha *= al; for (j = N - 1; j >= 0; j--){ v0 = lim + (nr - lim) * Math.pow(j / N, 1.4); v1 = lim + (nr - lim) * Math.pow((j + 1) / N, 1.4); var q = demi(v0, f0, f1).concat(demi(v1, f0, f1, 1)), u = j / N, c0 = dk ? D.mix("#274a86", "#1a2c4c", u) : D.mix("#9fbfe8", "#eaf2fc", u), rr = rn(v1);
          ctx.fillStyle = D.lin(ctx, cx - rr, 0, cx + rr, 0, [[0, D.shade(c0, dk ? 0.1 : 0.25)], [0.45, c0], [1, D.shade(c0, dk ? -0.3 : -0.16)]]); ctx.beginPath(); q.forEach(function(z, m){ if (m) ctx.lineTo(z[0], z[1]); else ctx.moveTo(z[0], z[1]); }); ctx.closePath(); ctx.fill(); if (al > 0.95){ ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 0.7; ctx.stroke(); } } ctx.restore(); }
      function meridiens(av, al){ for (var m = 0; m < 16; m++){ var f = (m * Math.PI / 8 + st.az) % 6.2832; if (f < 0) f += 6.2832; if ((Math.sin(f) > 0) !== av) continue; var q = []; for (var j = 0; j <= 16; j++) q.push(pt(0.84 + (nr - 0.84) * Math.pow(j / 16, 1.4), f)); D.line(ctx, q, dk ? "rgba(140,175,230," + 0.22 * al + ")" : "rgba(40,90,160," + 0.2 * al + ")", 1); } }
      var nA = Math.floor(nr);
      var fl = on ? (t > 3.35 && t < 8 || t > SA[1][2] && t < 12.6 || t > SA[2][2] && t < 19.6 || t > AB ? 1 : 0) : 1, gros = !sm && fl && Math.abs(yn(a) - yn(b)) > 32;   /* gros : la place pour écrire ΔE entre les deux niveaux */
      /* lignes de niveau : traversent le puits jusqu'à l'axe des énergies */
      var show = {}, pris = []; [b, a, 1, 2, 3, 4, 5, 6, 7, 8].forEach(function(q){ if (q > nA || show[q]) return; var y = yn(q), ok = pris.every(function(z){ return Math.abs(z - y) >= 15.5; }); if (ok){ show[q] = 1; pris.push(y); } });
      if (fx > 0){ ctx.save(); ctx.globalAlpha = fx;
        for (n = 1; n <= nA; n++){ var ac = n === a || n === b, hv = n === st.hov && !st.dn; D.line(ctx, [[xl, yn(n)], [xa, yn(n)]], hv ? D.ORANGE : ac ? D.BLUE : dk ? "#5f7090" : "#a9b6c8", hv || ac ? 1.8 : 1); if (show[n]){ var cl = hv ? D.OTX : ac ? D.BLUE : D.MUT; D.T(ctx, "n = " + n, xl - 6, yn(n), {s: ac ? 14.5 : 13, w: 800, c: cl, a: "right"}); if (ac || !gros || Math.abs(yn(n) - (yn(a) + yn(b)) / 2) > 16) D.T(ctx, D.fx(-E1 * Z * Z / (n * n), E1 * Z * Z / (n * n) >= 10 ? 1 : 2), xa + 9, yn(n), {s: ac ? 14.5 : 13, w: 800, c: hv ? D.OTX : ac ? D.BLUE : D.MUT, a: "left"}); } }
        var yz = cy - H3 * 0.53 * ce; D.line(ctx, [[xl, yz], [xa, yz]], D.MUT, 1.2, [4, 4]); D.T(ctx, "ionisé", xl - 6, yz, {s: 12.5, w: 700, c: D.MUT, a: "right"}); D.T(ctx, "0", xa + 9, yz, {s: 13, w: 800, c: D.MUT, a: "left"}); D.T(ctx, "E (eV)", xa, yz - 21, {s: 13, w: 800, c: D.INK, a: "left"}); D.arrow(ctx, xa, yn(0.9), xa, yz - 11, dk ? "#8a97aa" : "#5f6b7a", 1.6, 8); ctx.restore(); }
      var ef = st.e, nE = sm ? a : D.lerp(a, b, ef); if (st.cho > 0 && st.cho < 1 || on && st.cho === 0 && t > 8 && !st.vis && st.e === 0 && t < SA[1][2] - 1 || on && t >= 12.6 && t < SA[2][2] - 1) nE = D.lerp(2, a, D.ease(st.cho));
      var ph = st.phi, pe = pt(nE, ph), dev = Math.sin(ph) > 0;
      function orbites(av, al){ for (n = 1; n <= nA; n++){ var ac = n === a || n === b, hv = n === st.hov && !st.dn, q = demi(n, av ? 0 : Math.PI, av ? Math.PI : 2 * Math.PI); ctx.save(); ctx.globalAlpha *= al; D.line(ctx, q, hv ? D.ORANGE : ac ? D.BLUE : dk ? "#7f93b5" : "#7d92b0", hv ? 3 : ac ? 2.8 : 1.3); ctx.restore(); } }
      function electron(){ for (i = 14; i > 0; i--){ var q = pt(nE, ph - i * 0.055); D.raw(ctx, function(){ D.disc(ctx, q[0], q[1], 7 * (1 - i / 16), D.rgba(D.nt(ctx, D.BLUE), 0.05 + 0.25 * (1 - i / 14))); }); } bille(ctx, pe[0], pe[1], mob ? 8.5 : 10, D.BLUE, "−"); }
      D.raw(ctx, function(){ nappe(Math.PI, 2 * Math.PI, 1); }); meridiens(false, 1); orbites(false, 1);
      var py = cy - (-H3 * 1.1 + H3 * 0.53) * ce; D.raw(ctx, function(){ D.disc(ctx, cx, py, 30, D.rad(ctx, cx, py, 4, 30, [[0, dk ? "rgba(255,122,122,.42)" : "rgba(200,55,45,.35)"], [1, "rgba(200,55,45,0)"]])); });
      var plein = D.ease(D.u(st.el, 34, 62)); if (!dev && plein <= 0.5) electron(); D.raw(ctx, function(){ nappe(0, Math.PI, D.lerp(0.3, 1, plein)); }); if (plein > 0) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = plein; D.disc(ctx, cx, py, 30, D.rad(ctx, cx, py, 4, 30, [[0, dk ? "rgba(255,122,122,.42)" : "rgba(200,55,45,.35)"], [1, "rgba(200,55,45,0)"]])); ctx.restore(); });
      meridiens(true, 1); bille(ctx, cx, py, mob ? 10.5 : 12, D.RED, "+" + (Z > 1 ? Z : "")); orbites(true, 1); if (!dev && plein > 0.5){ electron(); } if (dev) electron();
      if (fx < 1){ ctx.save(); ctx.globalAlpha = 1 - fx; for (n = 1; n <= nA; n++) if (rn(n) - rn(n - 1) > 15 || n === a || n === b){ var q0 = pt(n, -1.05); D.T(ctx, String(n), q0[0], q0[1], {s: 15, w: 800, c: n === a || n === b ? D.BLUE : D.MUT, halo: true, hw: 5}); } ctx.restore(); }
      if (on && t < 1.9 || !on && st.el > 70) D.T(ctx, "orbites n = 1, 2, 3…", 22, y0 + 18, {s: 13, w: 700, c: D.MUT, a: "left"});
      /* flèche du saut sur l'axe des énergies, et ΔE */
      var cf = encre(L), choc = on && (t > 8.1 && t < SA[1][2] || t > 12.6 && t < SA[2][2]);
      if (!sm && fl && fx > 0.5){ var ya = yn(a), yb = yn(b), yf = D.lerp(ya, yb, on ? Math.max(0.35, ef) : 1); D.arrow(ctx, xa, ya, xa, yf, cf, 4, 11); if (gros) D.T(ctx, D.fx(E, E >= 100 ? 0 : E >= 10 ? 1 : 2) + " eV", xa + 9, (ya + yb) / 2, {s: 14, w: 800, c: cf, a: "left"}); }
      if (choc && fx > 0.5) D.arrow(ctx, xa, yn(2), xa, D.lerp(yn(2), yn(a), Math.max(0.3, D.ease(st.cho))), D.MUT, 2.6, 9);
      D.fit(ctx, ["clique un niveau · glisse pour incliner la vue", "clique un niveau · glisse pour incliner"], 22, y0 + hc - 13, W - 44, {s: 12.6, w: 700, c: D.MUT, a: "left"});
      /* ---- spectre de la série ---- */
      var ys = y0 + hc + 8, hs = VH - 10 - ys, x0 = 22, x1 = W - 22, sy = ys + 50, sh = 62, l0 = lo; if (sm) l0 = Math.min(a, 7); var Ll = HC_EV_NM * l0 * l0 / (E1 * Z * Z), Lf = lam(Z, l0, l0 + 1), sp = Lf - Ll, m0 = Ll - sp * 0.12, m1 = Lf + sp * 0.12, am = st.mix;
      function X(l){ return x0 + (l - m0) / (m1 - m0) * (x1 - x0); } D.card(ctx, 10, ys, W - 20, hs);
      D.fit(ctx, [(NOM[l0] ? "Série de " + NOM[l0] : "Série n = " + l0) + (am > 0.5 ? " : n = " + l0 + " → n plus grand" : " : arrivée en n = " + l0), "Série " + (NOM[l0] ? "de " + NOM[l0] : "n = " + l0)], 22, ys + 17, W - 150, {s: 13.5, w: 800, a: "left"}); D.T(ctx, am > 0.5 ? "absorption" : "émission", W - 22, ys + 17, {s: 13.5, w: 800, c: am > 0.5 ? D.OTX : D.BLUE, a: "right"});
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0, sy, x1 - x0, sh, 6); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, sy, 0, sy + sh, [[0, "#0a0e18"], [0.5, "#121a2b"], [1, "#0a0e18"]]); ctx.fillRect(x0, sy, x1 - x0, sh);
        if (am > 0.01){ ctx.globalAlpha = am; for (i = 0; i < 150; i++){ var w = m0 + (m1 - m0) * (i + 0.5) / 150; ctx.fillStyle = visi(w) || "#a9b4c2"; ctx.fillRect(x0 + (x1 - x0) * i / 150, sy, (x1 - x0) / 150 + 0.8, sh); } }
        function trait(l, col, wd, al){ var x = X(l); ctx.globalAlpha = al * (1 - am); if (al > 0.5){ ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.fillStyle = col; ctx.fillRect(x - wd / 2, sy, wd, sh); ctx.restore(); } ctx.fillStyle = col; ctx.fillRect(x - wd / 2, sy, wd, sh); ctx.globalAlpha = Math.min(1, al * 1.2) * am; ctx.fillStyle = "#05070c"; ctx.fillRect(x - wd / 2, sy, wd, sh); }
        if (on) st.lit.forEach(function(z){ trait(lam(Z, 2, z[0]), raie(lam(Z, 2, z[0])), z[0] < 6 ? 3.6 : 2, z[1]); }); else for (i = l0 + 1; i <= 16; i++) trait(lam(Z, l0, i), raie(lam(Z, l0, i)), !sm && i === hi ? 4.5 : 2, !sm && i === hi ? 1 : 0.42); ctx.restore(); });
      /* étiquettes des raies, la raie du saut d'abord */
      var oc = []; function eti(tx, l, o, al){ var wd = D.tw(ctx, tx, o.s, 800) / 2, x = D.clamp(X(l), x0 + wd, x1 - wd); if (oc.some(function(z){ return Math.abs(z[0] - x) < z[1] + wd + 8; })) return; oc.push([x, wd]); ctx.save(); ctx.globalAlpha = al; D.T(ctx, tx, x, sy - 12, o); ctx.restore(); }
      var mini = [], serie = on && t > 17.9 && t < 19.6; if (on){ st.lit.forEach(function(z){ if (z[0] < 6) mini.push(z); }); mini.reverse(); } else { if (!sm) mini.push([hi, 1]); for (i = l0 + 1; i < l0 + 4; i++) if (i !== hi || sm) mini.push([i, 1]); }
      if (serie) eti("limite 364,5", Ll, {s: 13, w: 800, c: D.OTX}, 1);
      mini.forEach(function(z, j){ var l = lam(Z, l0, z[0]), g = j === 0 && !serie && !sm && z[0] === hi; eti(nmT(l) + (g ? " nm" : ""), l, {s: g ? 15.5 : 13, w: 800, c: g ? encre(l) : D.MUT}, z[1]); });
      if (!on || serie) D.raw(ctx, function(){ D.line(ctx, [[X(Ll), sy - (serie ? 3 : 0)], [X(Ll), sy + sh + 4]], "#f4c542", 1.8, [4, 3]); });
      if (!on) eti("limite", Ll, {s: 12.5, w: 800, c: D.OTX}, 1);
      /* graduations et domaine */
      var pa = D.nice((m1 - m0) / (mob ? 3.4 : 4.6)), yt = sy + sh + 14; for (var g0 = Math.ceil(m0 / pa) * pa; g0 <= m1; g0 += pa){ var tx = D.fx(g0, pa < 1 ? 1 : 0), wg = D.tw(ctx, tx, 12.5, 600) / 2, xg = X(g0); D.raw(ctx, function(){ D.line(ctx, [[xg, sy + sh + 2], [xg, sy + sh + 6]], dk ? "#8a97aa" : "#5f6b7a", 1.3); }); if (xg - wg > x0 && xg + wg < x1 - 52) D.T(ctx, tx, xg, yt, {s: 12.5, w: 600, c: D.MUT}); } D.T(ctx, "λ (nm)", x1, yt, {s: 12.5, w: 800, c: D.MUT, a: "right"});
      [[m0, Math.min(m1, 380), "ultraviolet", D.VI], [Math.max(m0, 380), Math.min(m1, 750), "visible", D.GREEN], [Math.max(m0, 750), m1, "infrarouge", D.RED]].forEach(function(z){ if (z[1] <= z[0]) return; var xx0 = X(z[0]), xx1 = X(z[1]), yy = sy + sh + 27; D.line(ctx, [[xx0 + 1, yy], [xx1 - 1, yy]], z[3], 2.4); var tt = D.pick(ctx, [z[2], z[2] === "ultraviolet" ? "UV" : z[2] === "infrarouge" ? "IR" : "vis."], 12.5, 800, xx1 - xx0 - 4); if (D.tw(ctx, tt, 12.5, 800) < xx1 - xx0) D.T(ctx, tt, (xx0 + xx1) / 2, yy + 11, {s: 12.5, w: 800, c: z[3]}); });
      /* ---- photon : un paquet d'onde entre l'électron et sa raie ---- */
      if (st.ph >= 0 && !sm){ var nq = em ? b : a, p0 = pt(nq, ph), p1 = [X(L), sy + 4], u = em ? st.ph : 1 - st.ph, dx = p1[0] - p0[0], dy = p1[1] - p0[1], LL = Math.hypot(dx, dy), ln = 66, s1 = em ? st.ph * LL : Math.min(LL, u * LL + ln), s0 = em ? Math.max(0, s1 - ln) : u * LL, ux = dx / LL, uy = dy / LL, wl = D.clamp(Math.log(L / 60) * 8, 7, 30), Q = []; s1 = Math.min(s1, LL); for (i = 0; i <= 56; i++){ var s = s0 + (s1 - s0) * i / 56, am2 = 9 * Math.sin(Math.PI * i / 56) * Math.sin(s / wl * 6.2832); Q.push([p0[0] + ux * s - uy * am2, p0[1] + uy * s + ux * am2]); }
        D.raw(ctx, function(){ D.line(ctx, Q, dk ? "rgba(12,20,36,.8)" : "rgba(255,255,255,.9)", 7); }); var cp = L < 380 || L > 750 ? D.MUT : encre(L); D.line(ctx, Q, cp, 3.2); }
      V.end();
      /* ---- cases : la démo ne donne pas la réponse avant l'image ---- */
      var q1 = on && !st.vis, zone = L < 380 ? "UV" : L <= 750 ? "visible" : "IR", nu = 2.998e8 / (L * 1e-9);
      if (sm) ["aucune", "0 eV", "0 J", "—", "—", "—"].forEach(function(z, j){ ro.set(j, z); });
      else { ro.set(0, on && t < 3.35 ? "?" : em ? "émission" : "absorption"); ro.set(1, on && (i = fl) < 1 ? "?" : S.fmt(E, 3) + " eV"); ro.set(2, on && fl < 1 ? "?" : S.sci(E * 1.602177e-19, 3) + " J"); ro.set(3, q1 ? "?" : S.fmt(L, L < 100 ? 2 : 1) + " nm"); ro.set(4, q1 ? "?" : S.sci(nu, 3) + " Hz"); ro.set(5, q1 ? "?" : (NOM[lo] || "série " + lo) + " · " + zone); }
      var fin = " Dans le dessin, la largeur suit le rayon de l'orbite et la hauteur l'énergie (échelles resserrées).", ry = function(q){ return D.fx(q * q * A0 / Z, 3); };
      if (sm) nt("n<sub>i</sub> = n<sub>f</sub> : aucune transition, donc pas de photon. Choisis deux niveaux différents.", "warn");
      else if (on) nt("Un atome d'hydrogène, un seul électron. Chaque orbite a une énergie fixée : E<sub>n</sub> = −13,6/n² eV. Le photon emporte exactement la différence entre les deux niveaux." + fin);
      else nt((em ? "Émission : l'électron descend et l'atome émet un photon." : "Absorption : l'atome prend un photon à la lumière et l'électron monte ; cette longueur d'onde manque alors dans le spectre.") + " Rayon de l'orbite : " + ry(a) + " nm → " + ry(b) + " nm (r<sub>n</sub> = n²·a₀/Z)." + (Z > 1 ? " Pour Z = " + Z + ", les énergies sont multipliées par Z² = " + Z * Z + " et les longueurs d'onde divisées par " + Z * Z + " : chaque série se décale vers l'ultraviolet." : "") + (Z === 1 && lo === 2 && hi === 3 ? " C'est la raie H<sub>α</sub> de Balmer." : "") + (hi >= 7 && lo >= 6 ? " Niveaux élevés : ils sont très proches, le photon est peu énergétique." : "") + fin, "ok");
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; st.phi = (st.phi + dt * 2.1) % 6.2832; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else pas(dt); render(); }).play();
  }
});
})();
/* </v8 uc-c01-bohr> */

/* ---------- 2. Décroissance radioactive et datation ---------- */
SFA.sim({
  id:"uc-c01-decroissance", ch:"c01", tag:"Radioactivité",
  titre:"Décroissance radioactive, demi-vie et datation au carbone 14",
  resume:"N(t) = N₀·2^(−t/T½) : suis la courbe, les noyaux restants, l'activité, puis calcule un âge à partir de la fraction de ¹⁴C restante.",
  but:"Choisis un radionucléide et un temps exprimé en demi-vies, ou passe en mode « Datation » pour retrouver l'âge d'un échantillon.",
  aRetenir:"N = N₀·e<sup>−λt</sup> = N₀·(½)<sup>t/T½</sup> ; λ = ln 2 / T½ ; A = λN ; t = (T½/ln 2)·ln(N₀/N). Après n demi-vies il reste ½ⁿ de noyaux : 50 %, 25 %, 12,5 %, 6,25 %…",
  piege:"« Après deux demi-vies, tout a disparu » est faux : il reste 25 %. La demi-vie ne dépend ni de la quantité présente ni de la température : le processus est aléatoire noyau par noyau, d'ordre 1. La datation au ¹⁴C devient peu fiable au-delà de ≈ 50 000 ans (moins de 0,3 % de ¹⁴C).",
  build:function(k, S){
    var c = k.canvas(400);
    var iso = [
      ["c14","¹⁴C — 5 730 ans", 5730 * 365.25 * 86400],
      ["i131","¹³¹I — 8,02 jours", 8.02 * 86400],
      ["tc99","⁹⁹ᵐTc — 6,01 heures", 6.01 * 3600],
      ["f18","¹⁸F — 109,8 minutes", 109.8 * 60],
      ["p32","³²P — 14,3 jours", 14.3 * 86400],
      ["u238","²³⁸U — 4,468·10⁹ ans", 4.468e9 * 365.25 * 86400]
    ];
    var mode = k.seg("Mode", [["dec","Décroissance"],["dat","Datation ¹⁴C"]], "dec");
    var sel = k.select("Radionucléide", iso.map(function(x){ return [x[0], x[1]]; }), "c14");
    var tn = k.slider("Temps écoulé t (en demi-vies)", 0, 10, 0.1, 2, "T½");
    var fr = k.slider("Fraction de ¹⁴C restante (mode datation)", 0.5, 100, 0.5, 25, "%");
    var ro = k.readouts(["Fraction restante", "Noyaux restants (sur 100)", "Temps écoulé", "Activité relative A/A₀", "λ"]);
    var nt = k.note("", "ok");
    function fmtT(s){
      var a = s / (365.25 * 86400);
      if (a >= 1) return a >= 1e6 ? S.sci(a, 3) + " ans" : S.fmt(a, a < 100 ? 1 : 0) + " ans";
      var d = s / 86400; if (d >= 1) return S.fmt(d, 2) + " jours";
      var h = s / 3600; if (h >= 1) return S.fmt(h, 2) + " heures";
      return S.fmt(s / 60, 1) + " minutes";
    }
    var dots = []; for (var i = 0; i < 100; i++) dots.push((i * 37 % 100) / 100 + (i % 7) * 1e-4);   /* ordre de disparition fixe pseudo-aléatoire */
    k.draw(function(){
      var P = S.draw.palette, ctx = c.ctx, W = c.W, H = c.H, dat = mode.value === "dat";
      var T = iso.filter(function(x){ return x[0] === sel.value; })[0];
      var T12 = dat ? iso[0][2] : T[2];
      var tt, f;
      if (dat){ f = fr.value / 100; tt = Math.log2(1 / f); } else { tt = tn.value; f = Math.pow(0.5, tt); }
      c.clear();
      var gw = Math.min(W * 0.62, W - 150);
      var cv = {ctx:ctx, W:gw, H:H}, ax = S.draw.axes(cv, {x0:0, x1:10, y0:0, y1:1, xl:"t / T½", yl:"N / N₀", stepX:1, stepY:0.25, l:44, r:10, t:16, b:34});
      S.draw.fn(cv, ax, function(x){ return Math.pow(0.5, x); }, P.acc, 2.6);
      for (var n = 1; n <= 4; n++){ S.draw.line(c, ax.X(n), ax.Y(0), ax.X(n), ax.Y(Math.pow(0.5, n)), P.light, 1, [3,3]); S.draw.line(c, ax.L, ax.Y(Math.pow(0.5, n)), ax.X(n), ax.Y(Math.pow(0.5, n)), P.light, 1, [3,3]); S.draw.dot(c, ax.X(n), ax.Y(Math.pow(0.5, n)), 3, P.grey); }
      S.draw.line(c, ax.X(tt), ax.Y(0), ax.X(tt), ax.Y(f), P.red, 1.5, [4,3]);
      S.draw.line(c, ax.L, ax.Y(f), ax.X(tt), ax.Y(f), P.red, 1.5, [4,3]);
      S.draw.dot(c, ax.X(tt), ax.Y(f), 6, P.red);
      /* grille de 100 noyaux */
      var gx = gw + 14, cell = Math.min(15, (W - gx - 8) / 10), left = Math.round(f * 100 + 1e-9);
      S.draw.text(c, "100 noyaux", gx + cell * 5, 18, {size:11, color:P.grey});
      var order = dots.map(function(v, idx){ return [v, idx]; }).sort(function(p, q){ return p[0] - q[0]; });
      var alive = {}; for (var j = 0; j < left; j++) alive[order[j][1]] = 1;
      for (var q = 0; q < 100; q++){
        var cx = gx + (q % 10) * cell + cell / 2, cy = 34 + Math.floor(q / 10) * cell + cell / 2;
        S.draw.dot(c, cx, cy, cell * 0.36, alive[q] ? P.acc : P.light);
      }
      S.draw.text(c, left + " restent", gx + cell * 5, 34 + 10 * cell + 12, {size:12, color:P.acc});
      var tsec = tt * T12, lam = Math.LN2 / T12;
      ro.set(0, S.fmt(f * 100, f < 0.01 ? 3 : 2) + " %");
      ro.set(1, String(left));
      ro.set(2, dat ? fmtT(tsec) : fmtT(tsec));
      ro.set(3, S.fmt(f, 4));
      ro.set(4, S.sci(lam, 3) + " s⁻¹");
      if (dat){
        nt.set("Âge = (T½ / ln 2) · ln(N₀/N) = " + S.fmt(5730 / Math.LN2, 0) + " ans × ln(" + S.fmt(1 / f, 2) + ") = " + fmtT(tsec) + ". " + (fr.value < 1 ? "Moins de 1 % de ¹⁴C : mesure très incertaine (limite pratique vers 50 000 ans)." : "Hypothèse : le rapport ¹⁴C/¹²C initial est celui de l'atmosphère actuelle (modèle simplifié)."), fr.value < 1 ? "warn" : "ok");
      } else {
        nt.set("Après " + S.fmt(tt, 1) + " demi-vies (" + fmtT(tsec) + ") il reste " + S.fmt(f * 100, 2) + " % des noyaux ; chaque seconde, " + S.sci(lam, 2) + " de la population restante se désintègre (A = λN).", tt > 7 ? "warn" : "ok");
      }
    });
  }
});

/* ---------- 3. Équations nucléaires (refonte vague 7, 26/12/2026 : le noyau émet, change de case sur la carte, l'équation s'équilibre) ---------- */
(function(){
  var EL = "n H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu".split(" ");
  /* [id, nom, Z, A, mode observé, voie minoritaire] */
  var NUC_ = [
    ["h3","³H",1,3,"b-"],["c14","¹⁴C",6,14,"b-"],["c11","¹¹C",6,11,"b+",["ce","0,2 %"]],["f18","¹⁸F",9,18,"b+",["ce","3 %"]],["p32","³²P",15,32,"b-"],
    ["co60","⁶⁰Co",27,60,"b-"],["i123","¹²³I",53,123,"ce"],["i131","¹³¹I",53,131,"b-"],["po210","²¹⁰Po",84,210,"a"],
    ["ra226","²²⁶Ra",88,226,"a"],["u238","²³⁸U",92,238,"a"],["tc99m","⁹⁹ᵐTc",43,99,"g"]
  ];
  /* le photon γ observé avec ces noyaux vient du noyau fils, formé dans un état excité */
  var GF = {co60:["β⁻", "⁶⁰Ni"], i131:["β⁻", "¹³¹Xe"], i123:["capture", "¹²³Te"], ra226:["α", "²²²Rn"]};
  var MNAME = {a:"α", "b-":"β⁻", "b+":"β⁺", ce:"capture électronique", g:"γ"};
  /* nucléides stables (ou à très longue période) des zones montrées sur la carte, par Z */
  var STB = {1:[1,2],2:[3,4],3:[6,7],4:[9],5:[10,11],6:[12,13],7:[14,15],8:[16,17,18],9:[19],10:[20,21,22],11:[23],12:[24,25,26],13:[27],14:[28,29,30],15:[31],16:[32,33,34,36],17:[35,37],18:[36,38,40],
    24:[50,52,53,54],25:[55],26:[54,56,57,58],27:[59],28:[58,60,61,62,64],29:[63,65],30:[64,66,67,68,70],40:[90,91,92,94,96],41:[93],42:[92,94,95,96,97,98,100],44:[96,98,99,100,101,102,104],45:[103],46:[102,104,105,106,108,110],
    50:[112,114,115,116,117,118,119,120,122,124],51:[121,123],52:[120,122,123,124,125,126,128,130],53:[127],54:[124,126,128,129,130,131,132,134,136],55:[133],56:[130,132,134,135,136,137,138],82:[204,206,207,208],83:[209]};
  /* noyaux impairs-impairs coincés entre deux isobares stables, et cas particuliers */
  var EXC = {Cl36:"n", Cu64:"p", I124:"p", I130:"n", Cs132:"p", Cs134:"n", Tc98:"n", Tc100:"n", Rh102:"p", Nb96:"n", Sb122:"n", Sb120:"p", Bi211:"a",
    /* noyaux lourds : mode principal observé (β⁻ ou capture), relevé dans les tables de désintégration */
    Th234:"n", Th235:"n", Th236:"n", Th237:"n", Th238:"n", Pa235:"n", Pa236:"n", Pa237:"n", Pa238:"n", Pa239:"n", U237:"n", U239:"n", U240:"n", Np238:"n", Np239:"n", Np240:"n", Np241:"n", Pu241:"n", Rn223:"n", Rn224:"n", Rn225:"n", Rn226:"n", Fr223:"n", Fr224:"n", Fr225:"n", Fr226:"n", Fr227:"n", Ra225:"n", Ra227:"n", Ra228:"n", Ac226:"n", Ac227:"n", Ac228:"n", Ac229:"n",
    At209:"p", At210:"p", At211:"p", Rn211:"p"};
  var UNB = {H4:1, H5:1, He2:1, He5:1, Li3:1, Li4:1, Li5:1, Be8:1, B9:1, Be13:1, N10:1, N11:1, O11:1, O12:1, F16:1, Na18:1, Na19:1};
  function kind(Z, A){ var id = EL[Z] + A; if (UNB[id]) return "u"; if ((STB[Z] || []).indexOf(A) >= 0) return "s"; if (EXC[id]) return EXC[id]; if (Z >= 84) return "a";
    var zs = []; for (var z in STB) if (STB[z].indexOf(A) >= 0) zs.push(+z); if (!zs.length) zs = [A / (1.98 + 0.0155 * Math.pow(A, 2 / 3))];
    return Z < Math.min.apply(null, zs) ? "n" : "p"; }
  function daughter(Z, A, m){ return m === "a" ? [Z - 2, A - 4] : m === "b-" ? [Z + 1, A] : m === "g" ? [Z, A] : [Z - 1, A]; }
  SFA.sim({
    id:"uc-c01-equation-nucleaire", ch:"c01", tag:"Noyau",
    titre:"Équilibrer une équation nucléaire sur la carte des noyaux",
    resume:"Le noyau père émet α, β⁻, β⁺ ou γ (ou capture un électron) : il change de case sur la carte (N, Z) et l'équation s'équilibre, A et Z comptés des deux côtés.",
    but:"Regarde le noyau se désintégrer : un nucléon change de nature ou un morceau part, et le noyau saute dans une autre case de la carte. Choisis un noyau père, puis un mode dans la liste, ou touche la case d'arrivée (touche la case du père pour γ). Compare A et Z avant et après, et cherche le mode qui ramène le noyau vers la vallée de stabilité (cases vertes).",
    aRetenir:"α : A − 4, Z − 2. β⁻ : n → p + e⁻ + ν̄, Z + 1, A inchangé. β⁺ : p → n + e⁺ + ν, Z − 1, A inchangé. Capture électronique : p + e⁻ → n + ν, Z − 1, A inchangé. γ : A et Z inchangés. Un noyau trop riche en neutrons émet β⁻ ; trop pauvre, β⁺ ou capture ; très lourd, souvent α.",
    piege:"Le mode choisi doit être celui qui existe réellement : l'équation reste équilibrée même pour un mode qu'on n'observe pas. En β⁻ le Z du fils augmente (et non l'inverse). Le neutrino ne porte ni charge ni nombre de masse, mais il doit apparaître dans l'équation complète.",
    build:function(k, S){
      var D = LABC, Q = NUC, c = k.canvas(620, {studio:true});
      D.adapt(c, function(w){ return w < 420 ? 600 * Q.zf(w) : 620; });
      var ns = k.select("Noyau père", NUC_.map(function(n){ return [n[0], n[1] + " (Z = " + n[2] + ", N = " + (n[3] - n[2]) + ")"]; }), "c14", function(){ demo.stop(); ms.set(cur()[4]); go(); });
      var ms = k.seg("Mode", [["a","α"],["b-","β⁻"],["b+","β⁺"],["ce","capture"],["g","γ"]], "b-", function(){ demo.stop(); go(); });
      var demo = D.demo(k, function(){ st.di = 0; play(0); });
      k.button("Refaire la désintégration", function(){ demo.stop(); go(); });
      var ro = k.readouts(["Noyau fils", "Bilan A", "Bilan Z", "Mode observé pour ce noyau"]);
      var nt = k.note("", "");
      var st = {t:0, T:0, di:0, yaw:0.4, pitch:0.25, drag:null, pick:null}, G = {}, rt = Q.rt();
      var SEQ = [["c14","b-"],["ra226","a"],["f18","b+"],["i123","ce"],["tc99m","g"]];
      function cur(){ return NUC_.filter(function(x){ return x[0] === ns.value; })[0]; }
      /* 2,1 s pour lire, l'équation complète à 5 s, A à 5,9 s, Z à 7 s, verdict à 7,6 s, puis 5,4 s pour regarder */
      var WP = Q.warp([[0, 0], [2.1, 0.9], [3.2, 1.8], [5, 3.3], [5.9, 3.9], [7, 4.7], [7.6, 5.2]]);
      function go(){ st.t = demo.on ? 0 : 1.2; st.pick = null; }
      function play(i){ ns.set(SEQ[i][0]); ms.set(SEQ[i][1]); go(); }
      function inMap(p){ var g = G.map; if (!g) return null; var i = Math.floor((p.x - g.x0) / g.cs), j = Math.floor((g.y0 + 5 * g.cs - p.y) / g.cs); if (i < 0 || i > 4 || j < 0 || j > 4) return null; var dN = i - 2, dZ = j - 2; return dN === -2 && dZ === -2 ? "a" : dN === -1 && dZ === 1 ? "b-" : dN === 1 && dZ === -1 ? (ms.value === "b+" ? "ce" : ms.value === "ce" ? "b+" : cur()[4] === "ce" ? "ce" : "b+") : !dN && !dZ ? "g" : null; }
      Q.pointer(c, function(type, p){
        var m = inMap(p), sc = G.sc && p.y > G.sc[0] && p.y < G.sc[1];
        if (type === "move"){ c.cv.style.cursor = m ? "pointer" : st.drag ? "grabbing" : sc ? "grab" : "default"; return; }
        if (type === "down"){ if (m){ demo.stop(); ms.set(m); go(); } else if (sc){ demo.stop(); st.drag = {x:p.x, y:p.y}; } }
        else if (type === "drag" && st.drag){ st.yaw += (p.x - st.drag.x) * 0.012; st.pitch = D.clamp(st.pitch + (p.y - st.drag.y) * 0.012, -1.2, 1.2); st.drag = {x:p.x, y:p.y}; render(); }
        else if (type === "up") st.drag = null;
      });
      var FILL = {s:["#bfe5d0", "#0f5c3d"], n:["#cfe0f6", "#1d4f91"], p:["#fbdcbc", "#9a4d08"], a:["#e1d8f4", "#553a9e"], u:["#eceff3", "#8792a1"]};
      var NF = {s:["#1f6b4b", "#d3f7e4"], n:["#24466f", "#bcd8ff"], p:["#6a4420", "#ffd9ac"], a:["#463a74", "#ddd0ff"], u:["#222d3f", "#8a97aa"]};
      function eqToks(n, m, d, full){ var L = [{t:EL[n[2]], A:n[3] + (n[0] === "tc99m" ? "m" : ""), Z:n[2]}], R = [];
        if (m === "ce") L.push("+", {t:"e", up:"−", A:"0", Z:"−1", c:Q.EL});
        L.push("→"); if (!full) return L.concat(["…"]);
        R.push({t:EL[d[0]], A:d[1], Z:d[0], c:"#b23a30"}, "+");
        if (m === "a") R.push({t:"He", A:4, Z:2, c:"#a35f00"}); else if (m === "b-") R.push({t:"e", up:"−", A:"0", Z:"−1", c:Q.EL}, "+", {t:"ν", anti:true, c:Q.NU}); else if (m === "b+") R.push({t:"e", up:"+", A:"0", Z:"+1", c:Q.PO}, "+", {t:"ν", c:Q.NU}); else if (m === "ce") R.push({t:"ν", c:Q.NU}); else R.push({t:"γ", c:Q.AM});
        return L.concat(R); }
      function render(){ Q.fit(c, paint); }
      function paint(){
        var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, xs = W < 350, dk = D.dk(ctx), n = cur(), Z = n[2], A = n[3], N = A - Z, real = n[4], m = ms.value, t = WP(st.t), i, j;
        var d = daughter(Z, A, m), Zd = d[0], Ad = d[1], Nd = Ad - Zd, imp = Zd < 1 || Nd < 0, obs = m === real, minor = n[5] && n[5][0] === m ? n[5][1] : null, gf = m === "g" ? GF[n[0]] : null, sw = m !== "a" && m !== "g", nm = n[1], nmd = imp ? "?" : Q.sup(Ad) + EL[Zd];
        /* étapes : 0,9 le nucléon choisi clignote · 1,6–2,3 il change de couleur (0,8 s) · 2,3 la particule part (α : 1,8) · 3,3 équation complète · 3,9 A · 4,7 Z */
        var ch = D.clamp((t - 1.6) / 0.67, 0, 1), fl = sw ? D.ease(D.clamp((t - 2.3) / 1.0, 0, 1)) : D.ease(D.clamp((t - 1.8) / 1.5, 0, 1)), mv = D.ease(D.clamp((t - 2.4) / 0.9, 0, 1)), full = t >= 3.3 && !imp, sA = t >= 3.9 && !imp, sZ = t >= 4.7 && !imp;
        c.clear(); D.bg(ctx, W, H, 24);
        /* ---- en-tête : l'équation ---- */
        var hh = 94; D.card(ctx, 10, 10, W - 20, hh);
        var toks = eqToks(n, m, d, full), es = mob ? 27 : 32; while (es > 15 && Q.eq(ctx, eqToks(n, m, imp ? [Z, A] : d, true), 0, 0, es, {paint:false}) > W - 50) es -= 0.5;
        Q.eq(ctx, toks, 25, 10 + 38, es);
        var pr = {a:"un noyau d'hélium (2 p + 2 n) se détache", "b-":"un neutron devient un proton", "b+":"un proton devient un neutron", ce:"un proton capte un électron et devient un neutron", g:"le noyau perd de l'énergie, A et Z ne changent pas"}[m];
        if (xs && m === "g") pr = "de l'énergie part, A et Z inchangés"; if (gf) pr = "vient du noyau " + gf[1] + ", formé par " + gf[0];
        var ln = (imp ? "impossible ici : " + (m === "a" ? "il n'y a pas assez de protons" : "il ne resterait aucun proton") : MNAME[m] + " : " + pr), ls = mob ? 13 : 14.5; ln = ln.replace("capture électronique : un proton capte un électron et devient un neutron", "capture : un proton + un électron → un neutron"); while (ls > 11 && Q.tw(ctx, ln, ls, 700) > W - 48) ls -= 0.5;
        Q.T(ctx, ln, 25, 10 + hh - 18, {s:ls, w:700, a:"left", c:imp ? D.RED : D.MUT});
        /* ---- scène : le noyau ---- */
        var sy = 10 + hh + 8, sh = mob ? 218 : 226, cx = W * 0.35, cy = sy + sh * 0.5 + 2, P = Q.pack(A), isP = Q.isP(Z, A), RT = mob ? 62 : 70, dm = Math.min(mob ? 33 : 38, RT / P.R), r = dm / 2 * 1.04; G.sc = [sy, sy + sh]; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.94)"});
        var RR = P.R * dm; ctx.save(); D.rr(ctx, 11, sy + 1, W - 22, sh - 2, 12); ctx.clip();
        /* noyau excité (γ) : halo qui s'éteint quand le photon part */
        var exc = m === "g" ? 1 - D.clamp((t - 1.8) / 0.8, 0, 1) : 0, shk = m === "g" ? exc * 1.6 : t > 0.9 && t < 1.9 ? 0.8 : 0;
        if (m === "g" && exc > 0) D.glow(ctx, cx, cy, RR * 1.65, Q.AM, 0.55 * exc);
        var ox = Math.sin(t * 47) * shk, oy = Math.cos(t * 41) * shk, pts = P.map(function(p, q){ var v = Q.rot(p, st.yaw, st.pitch); return {x:cx + ox + v[0] * dm, y:cy + oy - v[1] * dm, z:v[2], i:q, p:isP[q] ? 1 : 0}; });
        /* nucléons concernés : choisis à droite, face à nous */
        if (!st.pick || st.pick.k !== n[0] + m){ var rk = pts.slice().sort(function(a, b){ return (b.x * 1 + b.z * dm * 1.1 - Math.abs(b.y - cy) * 0.5) - (a.x * 1 + a.z * dm * 1.1 - Math.abs(a.y - cy) * 0.5); }), pk = [];
          if (m === "a" && !imp){ [1, 0].forEach(function(w){ rk.filter(function(q){ return q.p === w; }).slice(0, 2).forEach(function(q){ pk.push(q.i); }); }); } else if (m === "b-") pk = rk.filter(function(q){ return !q.p; }).slice(0, 1).map(function(q){ return q.i; }); else if (m === "b+" || m === "ce") pk = rk.filter(function(q){ return q.p; }).slice(0, 1).map(function(q){ return q.i; });
          st.pick = {k:n[0] + m, a:pk}; }
        var pick = imp ? [] : st.pick.a, px = W * 0.80, up = 48, blink = t > 0.9 && t < 1.6 ? 0.55 + 0.45 * Math.sin((t - 0.9) * 14) : t >= 1.6 && sw ? 1 : 0, src = null, items = [];
        var a4 = Q.pack(4);
        pts.forEach(function(q){ var k2 = pick.indexOf(q.i), col = q.p ? Q.PR : Q.NE; if (k2 >= 0){ if (!src) src = {x:q.x, y:q.y};
            if (m === "a"){ var v = Q.rot(a4[k2], st.yaw + st.T * 0.6, 0.3), tx = px + v[0] * Math.max(dm * 0.85, 17), ty = cy - v[1] * Math.max(dm * 0.85, 17); q.x = D.lerp(q.x, tx, fl); q.y = D.lerp(q.y, ty, fl); q.z += 4 * (fl > 0 ? 1 : 0); q.r = D.lerp(r, Math.max(r * 0.85, 9), fl); }
            else col = m === "b-" ? Q.mix(Q.NE, Q.PR, ch) : Q.mix(Q.PR, Q.NE, ch);
            if (m !== "a") q.z += 6; q.hl = blink; }   /* toujours devant, avec son anneau */
          items.push([q.z, q, col]); });
        if (m !== "a" || imp) D.shadow(ctx, cx, cy + RR + 12, RR * 0.9, 8, 0.2); else D.shadow(ctx, cx, cy + RR + 12, RR * 0.9, 8, 0.2);
        /* électron K, pour la capture */
        if (m === "ce" && !imp){ var rk2 = RR + 20, ek = D.clamp((t - 0.9) / 0.7, 0, 1), an = st.T * 1.5, back = function(f){ ctx.save(); ctx.strokeStyle = "#a9bfdb"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(cx, cy, rk2, rk2 * 0.36, -0.25, f ? 0 : Math.PI, f ? Math.PI : 2 * Math.PI); ctx.stroke(); ctx.restore(); }; back(false);
          items.sort(function(a, b){ return a[0] - b[0]; }).forEach(drawN); back(true);
          if (t < 3) Q.T(ctx, "électron K : orbite non à l'échelle", W - 24, sy + sh - 36, {s:12, w:700, a:"right", c:D.MUT, halo:Q.HAL});
          var e1 = [cx + Math.cos(an) * rk2 * Math.cos(0.25) + Math.sin(an) * rk2 * 0.36 * Math.sin(0.25), cy - Math.cos(an) * rk2 * Math.sin(0.25) + Math.sin(an) * rk2 * 0.36 * Math.cos(0.25)], s0 = src || {x:cx, y:cy};
          if (t < 1.62){ if (t < 0.9) st.e0 = null; else if (!st.e0) st.e0 = [e1[0] + 0, e1[1]]; var o0 = st.e0 && t >= 0.9 ? st.e0 : e1, exx = D.lerp(o0[0], s0.x, D.ease(ek)), eyy = D.lerp(o0[1], s0.y, D.ease(ek)); electron(exx, eyy, "−", Q.EL); if (ek < 0.5 && Math.hypot(exx + 14 - cx, eyy - 13 - cy) > RR + 12) Q.T(ctx, "e⁻", exx + 14, eyy - 13, {s:16, w:800, c:Q.EL, halo:Q.HAL}); }
        } else items.sort(function(a, b){ return a[0] - b[0]; }).forEach(drawN);
        function drawN(it){ var q = it[1], rr = q.r || r; Q.ball(ctx, q.x, q.y, rr, it[2]); if (rr >= 9 && (q.p === 1 ? !(pick.indexOf(q.i) >= 0 && m !== "a" && ch > 0.5) : pick.indexOf(q.i) >= 0 && m === "b-" && ch > 0.5)) D.raw(ctx, function(){ Q.T(ctx, "+", q.x, q.y + 0.5, {s:Math.round(rr * 1.15), w:800, c:"#ffffff"}); });
          if (q.hl){ ctx.save(); ctx.globalAlpha = q.hl; ctx.strokeStyle = Q.AM; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(q.x, q.y, rr + 2.5, 0, 6.2832); ctx.stroke(); ctx.restore(); } }
        function electron(x, y, sg, col){ Q.ball(ctx, x, y, 8, col); D.raw(ctx, function(){ Q.T(ctx, sg, x, y + 0.5, {s:13, w:800, c:"#ffffff"}); }); }
        function trail(x0, y0, x1, y1, col, dash){ ctx.save(); ctx.globalAlpha = 0.45; D.line(ctx, [[x0, y0], [x1, y1]], col, 2, dash || null); ctx.restore(); }
        /* particules émises */
        var sr = src || {x:cx + RR, y:cy};
        if (!imp && fl > 0){
          if (m === "a"){ if (fl > 0.45) Q.T(ctx, "⁴He", D.lerp(sr.x, px, fl), cy + a4.R * Math.max(dm * 0.85, 17) + 13, {s:18, w:800, c:"#a35f00", halo:Q.HAL}); if (fl < 1) trail(cx + RR * 0.8, cy, D.lerp(cx + RR, px - 24, fl), cy, Q.AM); }
          else if (m === "g") Q.wave(ctx, cx + RR + 6, cy, W - 24, cy, Math.min(1, fl * 0.86), Q.AM, {len:72, wl:16, amp:10, w:3});
          else { var parts = m === "ce" ? [[0, "ν"]] : [[-up, m === "b-" ? "e⁻" : "e⁺"], [up, "ν"]];
            parts.forEach(function(q){ var x1 = D.lerp(sr.x, px, fl), y1 = D.lerp(sr.y, cy + q[0], fl), nu = q[1] === "ν", col = nu ? Q.NU : m === "b-" ? Q.EL : Q.PO; trail(sr.x + (px - sr.x) * 0.12, sr.y + (cy + q[0] - sr.y) * 0.12, x1, y1, col, nu ? [3, 5] : null);
              if (nu){ ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = "#ffffff"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(x1, y1, 5, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); } else electron(x1, y1, m === "b-" ? "−" : "+", col);
              if (fl > 0.25){ var lx = x1 + 15; Q.T(ctx, q[1], lx, y1, {s:19, w:800, a:"left", c:col, halo:Q.HAL}); if (nu && m === "b-"){ var wn = Q.tw(ctx, "ν", 19, 800); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(lx + 1, y1 - 8.5); ctx.lineTo(lx + wn - 0.5, y1 - 8.5); ctx.stroke(); ctx.restore(); }
                if (fl >= 1) Q.T(ctx, nu ? (m === "b-" ? "antineutrino" : "neutrino") : m === "b-" ? "électron" : "positon", x1 + 8, y1 + 20, {s:mob ? 12 : 13.5, w:700, c:D.MUT}); } }); }
          if (m === "g" && fl >= 1) Q.T(ctx, "photon γ", px, cy + 30, {s:15, w:800, c:"#a35f00"});
          if (m === "a" && fl >= 1) Q.T(ctx, "particule α", px, cy + a4.R * Math.max(dm * 0.85, 17) + 33, {s:mob ? 12 : 13.5, w:700, c:D.MUT}); }
        ctx.restore();
        /* nom et composition du noyau, avant puis après */
        var aft = !imp && (m === "a" ? fl > 0.03 : ch >= 1), zz = aft ? Zd : Z, nn = aft ? Nd : N; Q.T(ctx, (aft ? "noyau fils " : "noyau père ") + (aft ? nmd : nm.replace("ᵐ", "") + (n[0] === "tc99m" ? " excité" : "")), 24, sy + 18, {s:15, w:800, a:"left", c:aft ? "#b23a30" : D.INK});
        var bx = 24, by = sy + sh - 16; bx += Q.T(ctx, zz + " proton" + (zz > 1 ? "s" : ""), bx, by, {s:14, w:800, a:"left", c:Q.PR}); bx += Q.T(ctx, " + ", bx, by, {s:14, w:700, a:"left", c:D.MUT}); Q.T(ctx, nn + " neutron" + (nn > 1 ? "s" : ""), bx, by, {s:14, w:800, a:"left", c:"#6f7b8b"});
        /* bilan élémentaire, en haut à droite de la scène */
        if (!imp && t > 0.9 && (m === "b-" || m === "b+" || m === "ce")){ var ele = m === "b-" ? ["n → p + e⁻ + ", 1] : m === "b+" ? ["p → n + e⁺ + ", 0] : ["p + e⁻ → n + ", 0], es2 = mob ? 15 : 17, wn2 = Q.tw(ctx, "ν", es2, 800); Q.T(ctx, "ν", W - 24, sy + 18, {s:es2, w:800, a:"right", c:"#a35f00"}); if (ele[1]) D.line(ctx, [[W - 23 - wn2, sy + 18 - es2 * 0.44], [W - 24.5, sy + 18 - es2 * 0.44]], "#a35f00", 1.7); Q.T(ctx, ele[0], W - 24 - wn2, sy + 18, {s:es2, w:800, a:"right", c:"#a35f00"}); }
        /* ---- carte (N, Z) ---- */
        var ky = sy + sh + 8, kh = H - ky - 10; D.card(ctx, 10, ky, W - 20, kh);
        var cs = Math.min((kh - 48) / 5, (W - 20 - (mob ? 176 : 206)) / 5 + 2, 44); if (xs) cs = (W - 24 - 94 - 8 - 34) / 5; cs = Math.floor(cs); var gx = xs ? 34 : 40, gy = ky + 14 + ((kh - 48) - 5 * cs) / 2; G.map = {x0:gx, y0:gy, cs:cs};
        var p0 = null, dN = Nd - N, dZ = Zd - Z, mvd = !imp && mv > 0 && (dN || dZ), KD = {}, CL = [];
        function cc(u, v){ return [gx + (u + 2.5) * cs, gy + (2.5 - v) * cs]; }
        /* nom d'une case : au centre, ou décalé vers le haut (−1) ou le bas (+1) pour laisser passer la flèche et le nom du mode */
        function cell(u, v, sh2, hal){ var NN = N + u, ZZ = Z + v; if (NN < 0 || ZZ < 1) return; var q = cc(u, v), F = (dk ? NF : FILL)[kind(ZZ, ZZ + NN)]; D.raw(ctx, function(){ var s2 = cs >= 38 ? 14 : 12.5, tx = Q.sup(ZZ + NN) + EL[ZZ]; while (s2 > 11 && Q.tw(ctx, tx, s2, 800) > cs - 5) s2 -= 0.5; Q.T(ctx, tx, q[0], q[1] + 1 + sh2 * cs * (sh2 < 0 ? 0.2 : 0.27), {s:s2, w:800, c:F[1], halo:hal ? F[0] : null, hw:4}); }); }
        for (i = -2; i <= 2; i++) for (j = -2; j <= 2; j++){ var qc = cc(i, j), x = qc[0] - cs / 2, y = qc[1] - cs / 2; if (N + i < 0 || Z + j < 1) { ctx.save(); ctx.strokeStyle = "#dde3ea"; ctx.lineWidth = 1; D.rr(ctx, x + 1.5, y + 1.5, cs - 3, cs - 3, 5); ctx.stroke(); ctx.restore(); continue; }
          var kd = kind(Z + j, Z + j + N + i), F = (dk ? NF : FILL)[kd]; KD[kd] = 1; D.raw(ctx, function(){ D.rr(ctx, x + 1, y + 1, cs - 2, cs - 2, 5); ctx.fillStyle = F[0]; ctx.fill(); });
          var ends = mvd && ((!i && !j) || (i === dN && j === dZ)), md2 = !demo.on && !ends ? (i === -2 && j === -2 ? "par α" : i === -1 && j === 1 ? "par β⁻" : i === 1 && j === -1 ? "par β⁺" : "") : "";
          if (!ends) cell(i, j, md2 ? -0.9 : 0); if (md2) CL.push([qc, md2, F[1]]); }
        /* cases d'arrivée possibles : seulement quand l'élève a la main */
        CL.forEach(function(q){ ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = dk ? "#c9d6ea" : "#5b6e86"; ctx.lineWidth = 1.3; D.rr(ctx, q[0][0] - cs / 2 + 1.5, q[0][1] - cs / 2 + 1.5, cs - 3, cs - 3, 5); ctx.stroke(); ctx.restore(); D.raw(ctx, function(){ var s5 = cs >= 38 ? 14 : 12.5; while (s5 > 11 && Q.tw(ctx, q[1], s5, 800) > cs - 6) s5 -= 0.5; Q.T(ctx, xs ? q[1].replace("par ", "si ") : q[1], q[0][0], q[0][1] + cs * 0.23, {s:s5, w:800, c:q[2]}); }); });
        for (i = 0; i < 5; i++){ if (N + i - 2 >= 0) Q.T(ctx, String(N + i - 2), gx + (i + 0.5) * cs, gy + 5 * cs + 10, {s:11.5, w:700, c:D.MUT}); if (Z + i - 2 >= 1) Q.T(ctx, String(Z + i - 2), gx - 6, gy + (4.5 - i) * cs, {s:11.5, w:700, a:"right", c:D.MUT}); }
        Q.T(ctx, "neutrons N →", gx + 5 * cs, gy + 5 * cs + 25, {s:12.5, w:800, a:"right"}); Q.T(ctx, "Z ↑", 18, gy + 5 * cs + 25, {s:12, w:800, a:"left"});
        p0 = cc(0, 0); var p1 = cc(dN, dZ);
        ctx.save(); ctx.strokeStyle = D.INK; ctx.lineWidth = 2.6; D.rr(ctx, p0[0] - cs / 2 + 0.5, p0[1] - cs / 2 + 0.5, cs - 1, cs - 1, 6); ctx.stroke(); ctx.restore();
        if (mvd){ var fs2 = cs * (m === "a" ? 1.0 : 0), qx = (p0[0] + p1[0]) / 2 + fs2 * 0.707, qy = (p0[1] + p1[1]) / 2 + fs2 * 0.707;
          if (mv >= 1){ ctx.save(); ctx.strokeStyle = D.RED; ctx.lineWidth = 3; D.rr(ctx, p1[0] - cs / 2 + 0.5, p1[1] - cs / 2 + 0.5, cs - 1, cs - 1, 6); ctx.stroke(); ctx.restore(); }
          /* flèche de centre à centre (courbe pour α), avec liseré clair ; les noms des cases traversées sont redessinés dessus */
          var PT = [], nP = 24; for (i = 0; i <= nP; i++){ var uu = mv * i / nP; PT.push([(1 - uu) * (1 - uu) * p0[0] + 2 * uu * (1 - uu) * qx + uu * uu * p1[0], (1 - uu) * (1 - uu) * p0[1] + 2 * uu * (1 - uu) * qy + uu * uu * p1[1]]); }
          var pe = PT[nP], pd = PT[nP - 3], ag = Math.atan2(pe[1] - pd[1], pe[0] - pd[0]), hs = Math.min(12, 4 + 12 * mv);
          [["#ffffff", 7.5, 3], [D.RED, 3, 0]].forEach(function(q){ var g2 = hs + q[2]; ctx.save(); if (q[2] && dk){ ctx._raw = true; } D.line(ctx, PT.slice(0, nP - 1), q[2] && dk ? "#0d1420" : q[0], q[1]); ctx.fillStyle = q[2] && dk ? "#0d1420" : q[0]; ctx.beginPath(); var ex = pe[0] + Math.cos(ag) * q[2] * 1.3, ey = pe[1] + Math.sin(ag) * q[2] * 1.3; ctx.moveTo(ex, ey); ctx.lineTo(ex - Math.cos(ag - 0.45) * (g2 + q[2]), ey - Math.sin(ag - 0.45) * (g2 + q[2])); ctx.lineTo(ex - Math.cos(ag + 0.45) * (g2 + q[2]), ey - Math.sin(ag + 0.45) * (g2 + q[2])); ctx.closePath(); ctx.fill(); ctx._raw = false; ctx.restore(); });
          if (m === "a"){ cell(0, -1, 0, true); cell(-1, -1, 0, true); cell(-1, -2, 0, true); }
          var up2 = dZ > 0; cell(0, 0, up2 ? 1 : -1, true); cell(dN, dZ, up2 ? -1 : m === "a" ? 0.74 : 1, true); }
        /* ---- bilan ---- */
        var rx = gx + 5 * cs + (xs ? 8 : 16), rw = W - 24 - rx, bA = m === "a" ? A + " = " + Ad + " + 4" : m === "ce" ? A + " + 0 = " + Ad : A + " = " + Ad + " + 0", bZ = m === "a" ? Z + " = " + Zd + " + 2" : m === "b-" ? Z + " = " + Zd + " − 1" : m === "b+" ? Z + " = " + Zd + " + 1" : m === "ce" ? Z + " − 1 = " + Zd : Z + " = " + Zd + " + 0";
        [["A", bA, sA, xs ? "nb de masse" : "nombre de masse"], ["Z", bZ, sZ, "charge"]].forEach(function(q, qi){ var y = ky + 24 + qi * 48; Q.T(ctx, q[3] + " " + q[0], rx, y - 5, {s:mob ? 12 : 13.5, w:700, a:"left", c:D.MUT}); var v = q[2] ? q[1] + " ✓" : "…", s3 = mob ? 18 : 20; while (s3 > 12 && Q.tw(ctx, v, s3, 800) > rw) s3 -= 0.5; Q.T(ctx, v, rx, y + 15, {s:s3, w:800, a:"left", c:q[2] ? D.GREEN : D.MUT}); });
        var y3 = ky + 120, vt = imp ? "impossible" : obs ? "mode observé" : gf ? "vient de " + gf[1] : minor ? (mob ? minor + " des cas" : "minoritaire (" + minor + ")") : "pas observé"; if (t >= 5.2 || imp) Q.tag(ctx, vt, rx, y3, {s:xs ? 12 : mob ? 13 : 14, a:"left", c:obs ? D.GREEN : minor || gf ? "#a35f00" : D.RED}); else if (!demo.on && !imp) Q.T(ctx, "touche une case", rx, y3, {s:xs ? 12 : 13, w:700, a:"left", c:D.MUT});
        /* déplacement sur la carte, avec sa petite flèche */
        if (!imp && mv >= 1){ var mt = dN || dZ ? "N " + (dN > 0 ? "+ " : "− ") + Math.abs(dN) + ", Z " + (dZ > 0 ? "+ " : "− ") + Math.abs(dZ) : "même case", x5 = rx; if (dN || dZ){ var aa = Math.atan2(-dZ, dN); D.arrow(ctx, rx + 8 - Math.cos(aa) * 8, ky + 148 - Math.sin(aa) * 8, rx + 8 + Math.cos(aa) * 8, ky + 148 + Math.sin(aa) * 8, D.RED, 2.6, 8); x5 += 23; } Q.T(ctx, mt, x5, ky + 148, {s:xs ? 12.5 : mob ? 14 : 15, w:800, a:"left", c:D.RED}); }
        var kinds = xs ? [["s", "stable"], ["n", "trop de n"], ["p", "trop de p"], ["a", "lourds : α"], ["u", "non lié"]] : [["s", "stable"], ["n", "trop de neutrons"], ["p", "trop de protons"], ["a", mob ? "très lourds : α" : "très lourds : α surtout"], ["u", "noyau non lié"]]; kinds = kinds.filter(function(q){ return KD[q[0]]; });
        kinds.forEach(function(q, qi){ var y = ky + kh - 14 - (kinds.length - 1 - qi) * 18, F = (dk ? NF : FILL)[q[0]]; D.raw(ctx, function(){ D.rr(ctx, rx, y - 6, 12, 12, 3); ctx.fillStyle = F[0]; ctx.fill(); ctx.strokeStyle = D.rgba(F[1], 0.35); ctx.lineWidth = 1; ctx.stroke(); }); var sl = mob ? 12 : 13; while (sl > 11 && Q.tw(ctx, q[1], sl, 700) > rw - 17) sl -= 0.5; Q.T(ctx, q[1], rx + 17, y, {s:sl, w:700, a:"left", c:D.MUT}); });
        /* ---- lectures ---- */
        ro.set(0, full ? nmd + " (Z = " + Zd + ")" : imp ? "—" : "…"); ro.set(1, sA ? bA : imp ? "—" : "…"); ro.set(2, sZ ? bZ : imp ? "—" : "…"); ro.set(3, t >= 5.2 || imp ? MNAME[real] : "…");
        var why = {n:"Il a trop de neutrons : β⁻ le ramène vers la vallée de stabilité.", p:"Il a trop de protons : β⁺ ou capture le ramène vers la vallée de stabilité.", a:"C'est un noyau très lourd : l'émission α lui retire 2 protons et 2 neutrons d'un coup."}[kind(Z, A)] || "";
        if (n[0] === "tc99m") why = "⁹⁹ᵐTc est un état excité : il rejoint ⁹⁹Tc en émettant un photon γ, sans changer de case.";
        if (n[0] === "f18" || n[0] === "c11") why += " Les deux photons de 511 keV détectés en TEP viennent de l'annihilation du positon, pas du noyau.";
        if (imp) nt.set(nm + " ne peut pas subir ce mode : " + (m === "a" ? "il faut au moins 2 protons, et qu'il reste un noyau." : "le noyau n'aurait plus de proton.") , "warn");
        else if (t < 5.2) nt.set("Compte ce qui change : les protons, les neutrons, puis A = protons + neutrons.", "");
        else if (obs) nt.set("<b>" + nm + " → " + nmd + "</b> : c'est bien le mode observé. " + why, "ok");
        else if (gf) nt.set("On détecte bien des photons γ avec " + nm + ", mais ils viennent du noyau fils " + gf[1] + ", formé dans un état excité juste avant par " + (gf[0] === "capture" ? "capture électronique" : "désintégration " + gf[0]) + ". Le noyau père, lui, change d'abord de nature : son mode est " + MNAME[real] + ".", "");
        else if (minor) nt.set("Cette voie existe, mais elle est minoritaire pour " + nm + " (environ " + minor + " des cas) ; la voie principale est " + MNAME[real] + ".", "");
        else nt.set("L'équation est équilibrée, mais ce n'est pas la désintégration observée pour " + nm + " : le mode observé est " + MNAME[real] + ". " + why, "warn");
      }
      k.draw(render);
      var lp = k.loop(function(){ var dt = rt(); st.T += dt; st.t += dt; if (!st.drag) st.yaw += dt * 0.18;
        if (demo.on && st.t > 13){ st.di = (st.di + 1) % SEQ.length; play(st.di); }
        render(); });
      lp.play();
    }
  });
})();

/* ---------- 4. Radiopharmaceutiques : demi-vie effective (refonte vague 7, 26/12/2026 : 100 noyaux dans l'organe, deux sorties, courbe en direct) ---------- */
(function(){
  /* [id, nom, T½ physique, usage, organe, T½ biologique proposée, fenêtre du graphe, rayonnement, unité] ; toutes les durées d'une ligne
     sont dans la même unité (h ou j), pour que chaque formule écrite se recalcule telle quelle. T_b : ordres de grandeur pédagogiques */
  var TR = [
    ["tc","⁹⁹ᵐTc", 6.01, "imagerie γ", "os", 24, 24, "γ", "h"],
    ["f18","¹⁸F", 1.83, "TEP", "cerveau", 6, 8, "β⁺", "h"],
    ["ga68","⁶⁸Ga", 1.13, "TEP", "métastase", 6, 5, "β⁺", "h"],
    ["i123","¹²³I", 13.2, "imagerie thyroïde", "thyroïde", 1920, 48, "γ", "h"],
    ["tl","²⁰¹Tl", 3.04, "imagerie du cœur", "cœur", 10, 10, "γ", "j"],
    ["i131","¹³¹I", 8.02, "thérapie thyroïde", "thyroïde", 80, 30, "β⁻", "j"],
    ["lu","¹⁷⁷Lu", 6.65, "thérapie ciblée", "métastase", 5, 20, "β⁻", "j"]
  ];
  SFA.sim({
    id:"uc-c01-radiopharma", ch:"c01", tag:"Médecine",
    titre:"Radiotraceurs : demi-vie physique, biologique et effective",
    resume:"100 noyaux dans un organe : les uns se désintègrent, les autres sont éliminés par l'organisme (dans les urines, ici, pour simplifier). L'activité baisse par ces deux voies à la fois : 1/T<sub>eff</sub> = 1/T<sub>p</sub> + 1/T<sub>b</sub>.",
    but:"Regarde les noyaux quitter l'organe par deux voies : la désintégration sur place (le rayonnement part) et l'élimination par l'organisme. La courbe se trace en même temps. Choisis un radionucléide, règle la demi-vie biologique, et tire le point de la courbe pour changer l'instant.",
    aRetenir:"Deux processus de premier ordre en parallèle : les constantes s'additionnent, λ<sub>eff</sub> = λ<sub>p</sub> + λ<sub>b</sub>, donc 1/T<sub>eff</sub> = 1/T<sub>p</sub> + 1/T<sub>b</sub> et T<sub>eff</sub> est toujours plus courte que la plus courte des deux demi-vies. Pour l'imagerie, on choisit le plus souvent un T½ de quelques heures (¹⁸F, ⁹⁹ᵐTc ; exception : ²⁰¹Tl, 3 jours) ; pour une thérapie ciblée, un T½ de plusieurs jours (¹³¹I, ¹⁷⁷Lu).",
    piege:"On ne fait pas la moyenne des deux demi-vies. Si T<sub>b</sub> ≫ T<sub>p</sub>, T<sub>eff</sub> ≈ T<sub>p</sub> ; si T<sub>p</sub> ≫ T<sub>b</sub>, T<sub>eff</sub> ≈ T<sub>b</sub>. Les valeurs de T<sub>b</sub> proposées ici sont des ordres de grandeur pédagogiques : elles varient selon la molécule qui porte le radionucléide, l'organe et le patient. L'élimination est dessinée vers les urines : c'est une simplification, elle peut aussi se faire par le foie et l'intestin.",
    build:function(k, S){
      var D = LABC, Q = NUC, c = k.canvas(620, {studio:true});
      D.adapt(c, function(w){ return w < 420 ? 600 * Q.zf(w) : 620; });
      var NB = "\u00a0";
      /* valeur choisie : écrite exactement ; valeur calculée : trois chiffres utiles */
      function exa(v, u){ var r = Math.round(v * 100) / 100, d = r === Math.round(r) ? 0 : Math.abs(r * 10 - Math.round(r * 10)) < 1e-9 ? 1 : 2; return Q.fx(r, d) + NB + (u || cur()[8]); }
      function ca(v){ return Q.fx(v + 1e-9, v < 10 ? 2 : v < 100 ? 1 : 0) + NB + cur()[8]; }
      var sel = k.select("Radionucléide", TR.map(function(x){ return [x[0], x[1] + " · " + x[3] + " · T½ = " + exa(x[2], x[8])]; }), "tc", function(){ demo.stop(); setTr(); inj(1.2); });
      function chB(){ demo.stop(); st.run = false; st.hold = 0; }
      function chT(v){ demo.stop(); st.run = false; st.hold = 0; st.t = v; }
      /* un curseur par unité : seul celui du radionucléide choisi est visible */
      var tbs = {h:k.slider("Demi-vie biologique T<sub>b</sub>", 0.5, 2000, 0.5, 24, "h", chB), j:k.slider("Demi-vie biologique T<sub>b</sub>", 0.5, 200, 0.5, 80, "j", chB)};
      var tts = {h:k.slider("Temps après l'injection t", 0, 24, 0.01, 0, "h", chT), j:k.slider("Temps après l'injection t", 0, 30, 0.01, 0, "j", chT)};
      function Tbv(){ return tbs[cur()[8]].value; }
      function setT(){ st.t = Math.round(st.t * 100) / 100; tts[cur()[8]].set(st.t); }
      var demo = D.demo(k, function(){ st.di = 0; play(0); });
      k.button("Refaire l'injection", function(){ demo.stop(); inj(1.6); });
      var ro = k.readouts(["T<sub>p</sub> (physique)", "T<sub>b</sub> (biologique)", "T<sub>eff</sub>", "A/A₀ si on garde tout", "A/A₀ dans l'organe", "Désintégrés sur place, au total"]);
      var nt = k.note("", "");
      var st = {t:0, T:0, di:0, run:true, wait:0, hold:2.2, h0:2.2, tr:0, drag:false, va:[], g0:0}, G = {}, rt = Q.rt();
      var SEQ = [["tc", 24], ["i131", 80], ["f18", 6]];
      function cur(){ return TR.filter(function(x){ return x[0] === sel.value; })[0]; }
      function setTr(b){ var x = cur(), u = x[8]; ["h", "j"].forEach(function(q){ tbs[q].el.parentNode.style.display = tts[q].el.parentNode.style.display = q === u ? "" : "none"; }); tbs[u].el.max = u === "j" ? 200 : x[5] > 1000 ? 2000 : x[2] > 5 ? 100 : 40; tbs[u].set(b || x[5]); tts[u].el.max = x[6]; tts[u].set(0); }
      /* injection : les 100 noyaux arrivent dans l'organe pendant la pause de départ (h secondes) */
      function inj(h){ st.t = st.tr = 0; setT(); st.run = true; st.wait = 0; st.hold = st.h0 = h; }
      function play(i){ sel.set(SEQ[i][0]); setTr(SEQ[i][1]); inj(2.2); }
      Q.pointer(c, function(type, p){
        var g = G.g, on = g && p.x > g.x0 - 14 && p.x < g.x1 + 16 && p.y > g.y1 - 12 && p.y < g.y0 + 20;
        if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
        if (type === "down" && on) st.drag = true;
        if ((type === "down" || type === "drag") && st.drag){ demo.stop(); st.run = false; st.hold = 0; st.t = D.clamp((p.x - g.x0) / (g.x1 - g.x0), 0, 1) * g.tm; setT(); render(); }
        if (type === "up") st.drag = false;
      });
      /* 100 noyaux : rang de disparition fixe ; la part « éliminés » suit T_eff/T_b (suite de Bresenham, exacte à 1 noyau près) */
      var ORD = [], i0, sd = 77; for (i0 = 0; i0 < 100; i0++) ORD.push(i0); for (i0 = 99; i0 > 0; i0--){ sd = (sd * 16807) % 2147483647; var j0 = sd % (i0 + 1), t0 = ORD[i0]; ORD[i0] = ORD[j0]; ORD[j0] = t0; }
      var RANK = []; ORD.forEach(function(q, r){ RANK[q] = r; });
      /* silhouette (buste) */
      function body(ctx, x, y, s, dk){ function P(a, b){ return [x + a * s, y + b * s]; } ctx.beginPath(); var m = P(0, -50); ctx.moveTo(m[0], m[1]);
        function C(a, b, c2, d, e, f){ var u = P(a, b), v = P(c2, d), w = P(e, f); ctx.bezierCurveTo(u[0], u[1], v[0], v[1], w[0], w[1]); }
        C(10, -50, 14.5, -42, 13.5, -33); C(13, -26, 9, -21, 7.5, -18); C(7.5, -14, 8, -12, 12, -10.5); C(23, -7, 31, -4, 32.5, 8); C(34, 24, 36, 38, 36, 52); C(33, 53, 30, 53, 27.5, 52); C(27, 40, 25.5, 28, 23.5, 19); C(22.5, 30, 22.5, 40, 24, 52);
        C(24, 58, 24, 62, 24, 64); C(8, 66, -8, 66, -24, 64); C(-24, 62, -24, 58, -24, 52); C(-22.5, 40, -22.5, 30, -23.5, 19); C(-25.5, 28, -27, 40, -27.5, 52); C(-30, 53, -33, 53, -36, 52); C(-36, 38, -34, 24, -32.5, 8); C(-31, -4, -23, -7, -12, -10.5); C(-8, -12, -7.5, -14, -7.5, -18); C(-9, -21, -13, -26, -13.5, -33); C(-14.5, -42, -10, -50, 0, -50); ctx.closePath(); }
      var ORG = {"os":[0, 22, 5, 24], "cerveau":[0, -39, 9.5, 7.5], "thyroïde":[0, -14.5, 5.2, 3.2], "cœur":[4, 6, 7, 6.5], "métastase":[-8, 22, 6, 5]};
      function render(){ Q.fit(c, paint); }
      function paint(){
        var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, xs = W < 350, dk = D.dk(ctx), x = cur(), Tp = x[2], Tb = Tbv(), Te = Tp * Tb / (Tp + Tb), t = st.t, tm = x[6], i;
        var f1 = Math.pow(0.5, t / Tp), f2_ = Math.pow(0.5, t / Te), left = Math.round(100 * f2_), pB = Te / Tb, seen = t >= Te - 0.006 || !demo.on;
        var gone = 100 - left, el = 0, elAt = []; for (i = 0; i < 100; i++){ var e = Math.floor((i + 1) * pB + 0.5) > Math.floor(i * pB + 0.5); elAt.push(e); if (e && i < gone) el++; }
        var de = gone - el;
        c.clear(); D.bg(ctx, W, H, 24);
        /* ---- en-tête ---- */
        var hh = 84, fs1 = mob ? 15.5 : 18, sm = seen ? "1/T_{eff} = 1/T_{p} + 1/T_{b} = 1/" + exa(Tp) + " + 1/" + exa(Tb) : "T_{p} = " + exa(Tp) + " (physique) · T_{b} = " + exa(Tb) + " (biologique)";
        Q.head(ctx, W, hh, "T_{eff} = " + (seen ? ca(Te) : "…"), null, {c:seen ? D.BLUE : D.MUT, r:mob ? 118 : 150, bs:mob ? 27 : 31}); while (fs1 > 11 && Q.tw(ctx, sm, fs1, 700) > W - 48) fs1 -= 0.5; Q.T(ctx, sm, 25, 10 + hh * 0.76, {s:fs1, w:700, a:"left", c:D.MUT});
        Q.tag(ctx, "A/A₀ = " + Q.fx(f2_ * 100, 0) + " %", W - 24, 10 + hh * 0.37, {s:mob ? 14 : 16, a:"right", c:D.BLUE});
        /* ---- scène ---- */
        var sy = 10 + hh + 8, sh = mob ? 256 : 272, sx = 10, sw = W - 20; D.card(ctx, sx, sy, sw, sh, {fill:"rgba(255,255,255,.94)"});
        var bs = mob ? 1.4 : 1.6, bxx = sx + (mob ? 58 : 74), byy = sy + (mob ? 98 : 102), RD = "#d1431a";   /* RD : couleur des désintégrations */
        body(ctx, bxx, byy, bs, dk); if (dk) D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, bxx - 60, 0, bxx + 60, 0, [[0, "#2b3d59"], [0.45, "#3d5478"], [1, "#233249"]]); ctx.fill(); ctx.strokeStyle = "rgba(160,190,235,.5)"; ctx.lineWidth = 1.4; ctx.stroke(); }); else { ctx.fillStyle = D.lin(ctx, bxx - 60, 0, bxx + 60, 0, [[0, "#d3dfec"], [0.42, "#f1f6fb"], [1, "#bccbdd"]]); ctx.fill(); ctx.strokeStyle = "#93a7c0"; ctx.lineWidth = 1.4; ctx.stroke(); }
        var og = ORG[x[4]], ox = bxx + og[0] * bs, oy = byy + og[1] * bs, al = 0.18 + 0.72 * f2_;
        /* vessie et trajet de l'élimination */
        var vx = bxx, vy = byy + 57 * bs; ctx.save(); ctx.fillStyle = "#e8c65a"; ctx.globalAlpha = 0.35 + 0.5 * Math.min(1, el / 40); ctx.beginPath(); ctx.ellipse(vx, vy, 5.5 * bs, 4 * bs, 0, 0, 6.2832); ctx.fill(); ctx.restore();
        ctx.save(); ctx.globalAlpha = al; if (x[4] === "os"){ ctx.strokeStyle = D.BLUE; ctx.fillStyle = D.BLUE; ctx.lineCap = "round"; ctx.lineJoin = "round"; var bn = function(pts, w){ ctx.lineWidth = w * bs; ctx.beginPath(); pts.forEach(function(q, qi){ if (qi) ctx.quadraticCurveTo(bxx + q[0] * bs, byy + q[1] * bs, bxx + q[2] * bs, byy + q[3] * bs); else ctx.moveTo(bxx + q[0] * bs, byy + q[1] * bs); }); ctx.stroke(); };
          for (i = 0; i < 13; i++){ ctx.beginPath(); ctx.ellipse(bxx, byy + (-14 + i * 4.6) * bs, (1.5 + i * 0.09) * bs, 1.6 * bs, 0, 0, 6.2832); ctx.fill(); }   /* vertèbres */
          [-1, 1].forEach(function(g){ bn([[g * 1.5, -7], [g * 12, -10, g * 24, -5]], 1.6); for (var c5 = 0; c5 < 6; c5++){ var w5 = [10, 13, 15, 15.5, 15, 13][c5], y5 = -3 + c5 * 5; bn([[g * 2, y5 - 1.5], [g * w5 * 1.15, y5 - 2, g * w5, y5 + 4], [g * w5 * 0.8, y5 + 8, g * (c5 < 5 ? 2.5 : 7), y5 + 6]], 1.05); }
            bn([[g * 28, -1], [g * 30, 12, g * 30, 26]], 1.9); bn([[g * 30, 29], [g * 32, 38, g * 32, 48]], 1.5);   /* bras */
            bn([[g * 2, 46], [g * 15, 38, g * 15, 48], [g * 12, 58, g * 3, 58]], 2.2); });   /* bassin */
          ctx.lineWidth = 1.6 * bs; ctx.beginPath(); ctx.ellipse(bxx, byy - 36 * bs, 9 * bs, 10.5 * bs, 0, 0, 6.2832); ctx.stroke(); bn([[-5, -24], [0, -19, 5, -24]], 1.5); }
        else { ctx.fillStyle = D.BLUE; ctx.beginPath(); ctx.ellipse(ox, oy, og[2] * bs, og[3] * bs, 0, 0, 6.2832); ctx.fill(); } ctx.restore();
        /* loupe : l'organe agrandi, 100 noyaux */
        var R = mob ? 80 : 91, lx = sx + sw - R - (mob ? 20 : W < 500 ? 46 : 60), ly = sy + 31 + R;
        D.line(ctx, [[ox + og[2] * bs * 0.6, oy - 3], [lx - R * 0.72, ly - R * 0.7]], "#93a7c0", 1.2); D.line(ctx, [[ox + og[2] * bs * 0.6, oy + 3], [lx - R * 0.72, ly + R * 0.7]], "#93a7c0", 1.2);
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.2832); ctx.fill(); ctx.restore();
        if (dk) D.raw(ctx, function(){ ctx.fillStyle = "#1b2b45"; ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#6f8bb5"; ctx.lineWidth = 2.5; ctx.stroke(); }); else { ctx.fillStyle = D.rad(ctx, lx - R * 0.3, ly - R * 0.35, R * 0.1, R * 1.25, [[0, "#fbfdff"], [1, "#dde8f4"]]); ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#7f97b5"; ctx.lineWidth = 2.5; ctx.stroke(); }
        var tit = x[4] + (x[0] === "tl" ? " : les rayons X et γ sortent du corps" : x[7] === "γ" ? " : les rayons γ sortent du corps" : x[7] === "β⁻" ? " : les β⁻ ont un trajet court" : " : β⁺, puis deux photons γ"), ts = mob ? 13 : 14.5, wt9 = Q.tw(ctx, tit, ts, 800); Q.T(ctx, tit, Math.min(lx, W - 24 - wt9 / 2), sy + 16, {s:ts, w:800});
        /* urines : bécher sous le corps ; la hauteur des billes suit leur nombre (jusqu'à 100) */
        var ux = bxx, uy = sy + sh - 9, uw = mob ? 62 : 68, uh = mob ? 42 : 46, per = Math.floor((uw - 9) / 4.7), rows = Math.ceil(el / per), lv = Math.min(uh - 3, 9 + rows * 4.1);
        ctx.save(); D.rr(ctx, ux - uw / 2, uy - uh, uw, uh, 6); ctx.clip(); ctx.fillStyle = "#f3dc8a"; ctx.fillRect(ux - uw / 2, uy - lv, uw, lv); ctx.restore(); ctx.save(); ctx.strokeStyle = "#7f93ab"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ux - uw / 2 - 3, uy - uh); ctx.lineTo(ux - uw / 2, uy - uh); ctx.lineTo(ux - uw / 2, uy - 5); ctx.quadraticCurveTo(ux - uw / 2, uy, ux - uw / 2 + 5, uy); ctx.lineTo(ux + uw / 2 - 5, uy); ctx.quadraticCurveTo(ux + uw / 2, uy, ux + uw / 2, uy - 5); ctx.lineTo(ux + uw / 2, uy - uh); ctx.lineTo(ux + uw / 2 + 3, uy - uh); ctx.stroke(); ctx.restore();
        for (i = 0; i < el; i++){ var rw2 = Math.floor(i / per); Q.ball(ctx, ux - uw / 2 + 6 + (i % per) * 4.7 + (rw2 % 2) * 1.8, uy - 4.5 - rw2 * 4.1, 2.2, "#c79a12"); }
        /* noyaux */
        ctx.save(); ctx.beginPath(); ctx.rect(sx + 1, sy + 27, sw - 2, sh - 28); ctx.clip();
        var rn = R * 0.062, col = D.BLUE, ui = st.run && st.tr === 0 ? D.clamp((st.h0 - st.hold) / 1.5, 0, 1) : 1, ray = x[7], late = []; for (i = 0; i < 100; i++){ var rk = RANK[i], q = Math.sqrt((i + 0.5) / 100) * (R - rn - 7), a = i * 2.39996, wx = Math.sin(st.T * 1.3 + i * 1.7) * 1.6, wy = Math.cos(st.T * 1.1 + i * 2.3) * 1.6, nx = lx + q * Math.cos(a) + wx, ny = ly + q * Math.sin(a) + wy;
          if (rk >= gone){ st.va[rk] = null; if (ui < 1){ var uk = D.ease(D.clamp((ui - i / 100 * 0.55) / 0.45, 0, 1)); if (uk <= 0) continue; Q.ball(ctx, D.lerp(ox, nx, uk), D.lerp(oy, ny, uk), rn * D.lerp(0.35, 1, uk), col); continue; } Q.ball(ctx, nx, ny, rn, col); continue; }
          if (st.va[rk] == null) st.va[rk] = gone - st.g0 > 8 ? 9 : 0;   /* secondes écoulées depuis la disparition */
          late.push([i, st.va[rk], nx, ny, elAt[rk]]);
          if (!elAt[rk]){ ctx.save(); ctx.strokeStyle = "#a9b4c2"; ctx.lineWidth = 1.3; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(nx, ny, rn * 0.72, 0, 6.2832); ctx.stroke(); ctx.restore(); } }
        /* départs, dessinés par-dessus */
        late.forEach(function(z){ var age = z[1], nx = z[2], ny = z[3], an = z[0] * 2.7;
          if (z[4]){ if (age >= 1.1) return; var u = D.ease(age / 1.1), bl = u < 0.62 ? u / 0.62 : 1, dn = u < 0.62 ? 0 : (u - 0.62) / 0.38; Q.ball(ctx, D.lerp(nx, vx, bl), D.lerp(D.lerp(ny, vy, bl), uy - lv, dn), D.lerp(rn, 2.6, Math.max(bl * 0.4, dn)), "#c79a12"); return; }
          if (age >= 1) return; ctx.save(); ctx.beginPath(); ctx.rect(sx, sy + 27, sw, sh - (mob ? 78 : 80)); ctx.clip(); decay(age, nx, ny, an); ctx.restore(); });
        function decay(age, nx, ny, an){ var fa = 1 - age; D.glow(ctx, nx, ny, rn * 2.8, RD, 0.6 * Math.max(0, 1 - age / 0.6));
          /* γ : onde qui sort de l'organe ; β⁻ : petite bille à trajet court ; β⁺ : trajet court, puis deux photons γ opposés */
          if (ray === "γ"){ Q.wave(ctx, nx, ny, nx + Math.cos(an) * R * 1.7, ny + Math.sin(an) * R * 1.7, Math.min(1, age / 0.95), RD, {len:26, wl:8, amp:3.4, w:2, a:Math.min(1, fa * 2)}); return; }
          var sL = R * 0.24, ub = D.ease(D.clamp(age / (ray === "β⁻" ? 0.75 : 0.35), 0, 1)), ex2 = nx + Math.cos(an) * sL * ub, ey2 = ny + Math.sin(an) * sL * ub;
          if (Math.hypot(nx + Math.cos(an) * sL - lx, ny + Math.sin(an) * sL - ly) > R - 6){ ex2 = nx - Math.cos(an) * sL * ub; ey2 = ny - Math.sin(an) * sL * ub; }
          if (ray === "β⁻" || age < 0.35){ ctx.save(); ctx.globalAlpha = Math.min(1, fa * 2.5); D.line(ctx, [[nx, ny], [ex2, ey2]], RD, 1.6); Q.ball(ctx, ex2, ey2, 3, RD); ctx.restore(); }
          else [0, Math.PI].forEach(function(pi){ Q.wave(ctx, ex2, ey2, ex2 + Math.cos(an + 1.1 + pi) * R * 1.6, ey2 + Math.sin(an + 1.1 + pi) * R * 1.6, Math.min(1, (age - 0.35) / 0.6), RD, {len:24, wl:8, amp:3.2, w:1.9, a:Math.min(1, fa * 2.2)}); }); }
        ctx.restore(); st.g0 = gone;
        /* compteurs, alignés */
        if (xs) uw = 62; var c1 = xs ? 12.5 : mob ? 13 : 14.5, c2 = mob ? 22 : 24, yl2 = sy + sh - (mob ? 41 : 43), yv2 = yl2 + (mob ? 20 : 22), xe0 = ux + uw / 2 + (xs ? 7 : 9), xr0 = W - 24, wd2 = Q.tw(ctx, "désintégrés", c1, 700), xm0 = mob ? (xe0 + Q.tw(ctx, "éliminés", c1, 700) + xr0 - wd2) / 2 : lx;
        [["éliminés", el, xe0, "left", "#8a6500"], ["restants", left, xm0, "center", D.BLUE], ["désintégrés", de, xr0, "right", RD]].forEach(function(q){ Q.T(ctx, q[0], q[2], yl2, {s:c1, w:700, a:q[3], c:q[4], halo:Q.HAL}); Q.T(ctx, String(q[1]), q[2], yv2, {s:c2, w:800, a:q[3], c:q[4], halo:Q.HAL}); });
        /* ---- courbe ---- */
        var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
        var x0 = 64, x1 = W - 28, y0 = gy + gh - 36, y1 = gy + 34, days = x[8] === "j", stp = {24:4, 8:1, 5:1, 48:8, 10:2, 30:5, 20:4}[tm]; G.g = {x0:x0, x1:x1, y0:y0, y1:y1, tm:tm};
        function X(v){ return x0 + v / tm * (x1 - x0); } function Y(v){ return y0 - v * (y0 - y1); }
        [0, 0.25, 0.5, 0.75, 1].forEach(function(v){ D.line(ctx, [[x0, Y(v)], [x1, Y(v)]], v ? "#e8ecf1" : "#a3adba", v ? 1 : 1.4); if (v !== 0.25 && v !== 0.75) Q.T(ctx, v ? S.fmt(v * 100, 0) + " %" : "0", x0 - 13, Y(v), {s:11.5, w:700, a:"right", c:D.MUT}); });
        for (i = 0; i <= tm + 0.01; i += stp){ D.line(ctx, [[X(i), y0], [X(i), y0 + 4]], "#a3adba", 1.2); Q.T(ctx, String(i), X(i), y0 + 14, {s:11.5, w:700, c:D.MUT}); } D.line(ctx, [[x0, y1 - 8], [x0, y0]], "#a3adba", 1.4);
        Q.T(ctx, "A/A₀", 24, gy + 14, {s:14, w:800, a:"left"}); Q.T(ctx, days ? "temps (jours)" : "temps (heures)", x1, y0 + 27, {s:12, w:700, a:"right", c:D.MUT});
        function curve(T, upto, col2, w, dash){ var P = [], n = 120; for (var q = 0; q <= n; q++){ var v = upto * q / n; P.push([X(v), Y(Math.pow(0.5, v / T))]); } D.line(ctx, P, col2, w, dash); }
        curve(Tp, tm, "#9aa6b5", 2, [6, 4]); curve(Tb, tm, "#cfa93a", 2, [2, 4]);
        ctx.save(); ctx.globalAlpha = 0.22; curve(Te, tm, D.BLUE, 2.4); ctx.restore();
        if (t > 0){ ctx.save(); ctx.beginPath(); ctx.moveTo(X(0), y0); for (i = 0; i <= 100; i++) ctx.lineTo(X(t * i / 100), Y(Math.pow(0.5, t * i / 100 / Te))); ctx.lineTo(X(t), y0); ctx.closePath(); ctx.fillStyle = D.rgba(D.BLUE, 0.09); ctx.fill(); ctx.restore(); curve(Te, t, D.BLUE, 3.2); }
        /* repère : moitié atteinte à T_eff */
        if (seen && Te <= tm){ D.line(ctx, [[x0, Y(0.5)], [X(Te), Y(0.5)], [X(Te), y0]], D.INK, 1.6, [4, 3]); Q.ball(ctx, X(Te), Y(0.5), 4.5, "#33415a"); }
        D.line(ctx, [[X(t), y0], [X(t), Y(f2_)]], D.BLUE, 1.4, [3, 3]); Q.ball(ctx, X(t), Y(f1), 5, "#8a95a3"); D.grip(ctx, X(t), Y(f2_), D.BLUE, 7);
        /* étiquette de T_eff, posée où elle ne touche ni les courbes ni le point */
        var bx = []; function busy(b){ return bx.some(function(q){ return b[0] < q[2] + 3 && b[2] > q[0] - 3 && b[1] < q[3] + 1 && b[3] > q[1] - 1; }); }
        if (seen && Te <= tm) bx.push([X(Te) - 1, Y(0.5), X(Te) + 1, y0]);
        bx.push([X(t) - 9, Y(f2_) - 9, X(t) + 9, Y(f2_) + 9]); bx.push([X(t) - 6, Y(f1) - 6, X(t) + 6, Y(f1) + 6]);
        function hit(b){ for (var q = b[0] - 2; q <= b[2] + 2; q += 3){ var v = (q - x0) / (x1 - x0) * tm; if (v < 0 || v > tm) continue; if ([Tp, Tb, Te].some(function(T){ var yy = Y(Math.pow(0.5, v / T)); return yy > b[1] - 2 && yy < b[3] + 2; })) return true; } return false; }
        if (seen && Te <= tm){ var sT = "½ à " + ca(Te), wT = Q.tw(ctx, sT, 14, 800), xT = X(Te) + 9, yT = Y(0.5) - 11, bT = [xT, yT - 8, xT + wT, yT + 8]; if (hit(bT) || busy(bT) || bT[2] > x1 + 6){ var cand = [[X(Te) + 9, y0 - 12], [X(Te) - wT - 8, y0 - 12], [X(Te) + 9, y0 - 28]]; bT = null; cand.forEach(function(q){ var b = [q[0], q[1] - 8, q[0] + wT, q[1] + 8]; if (!bT && b[0] > x0 + 3 && b[2] < x1 && !busy(b) && !hit(b)) bT = b; }); } if (bT){ bx.push(bT); Q.T(ctx, sT, bT[0], (bT[1] + bT[3]) / 2, {s:14.5, w:800, a:"left", c:D.INK, halo:Q.HAL, hw:4}); } }
        /* pendant l'arrêt à T_eff : comparaison avec les deux demi-vies */
        if (st.run && st.tr > 0 && st.hold > 0){ var sP = mob ? "plus courte que les deux autres" : "plus courte que " + exa(Tp) + " et que " + exa(Tb), zP = mob ? 13 : 14.5, wP = Q.tagW(ctx, sP, {s:zP}), okP = null; [[x1 - wP / 2, Y(0.93)], [x1 - wP / 2, Y(0.55)], [x1 - wP / 2, Y(0.45)], [x1 - wP / 2, Y(0.62)], [x1 - wP / 2, Y(0.33)]].forEach(function(q){ var b = [q[0] - wP / 2, q[1] - 12, q[0] + wP / 2, q[1] + 12]; if (!okP && !hit(b) && !busy(b)) okP = q; }); if (okP) Q.tag(ctx, sP, okP[0], okP[1], {s:zP, c:D.BLUE}); }
        /* légende des trois courbes, sur une ligne au-dessus du graphe */
        var LG = [["effective", D.BLUE, 3.2, null, D.BLUE], [mob ? "physique" : "physique seule", "#9aa6b5", 2, [6, 4], "#6b7685"], [mob ? "biologique" : "biologique seule", "#cfa93a", 2.4, [2, 4], "#94700b"]], lgx = W - 26;
        LG.slice().reverse().forEach(function(q){ var zl = xs ? 12 : 12.5, ll = xs ? 13 : 19; lgx -= Q.tw(ctx, q[0], zl, 800); Q.T(ctx, q[0], lgx, gy + 14, {s:zl, w:800, a:"left", c:q[4]}); lgx -= ll + (xs ? 5 : 6); D.line(ctx, [[lgx, gy + 14], [lgx + ll, gy + 14]], q[1], q[2], q[3]); lgx -= xs ? 8 : mob ? 9 : 14; });
        /* ---- lectures ---- */
        ro.set(0, exa(Tp)); ro.set(1, exa(Tb) + (x[8] === "h" && Tb >= 72 && Tb % 24 === 0 ? " (" + Tb / 24 + NB + "j)" : "")); ro.set(2, seen ? ca(Te) : "…"); ro.set(3, Q.fx(f1 * 100, 1) + " %"); ro.set(4, Q.fx(f2_ * 100, 1) + " %"); ro.set(5, seen ? Q.fx(Te / Tp * 100 + 1e-9, 0) + " %" : "…");
        var shr = x[8] === "h" && Tp < 3, lng = x[8] === "j";
        nt.set("À t = " + exa(t) + " : sur 100 noyaux au départ, il en reste " + left + " dans l'organe, " + de + (de > 1 ? " se sont désintégrés" : " s'est désintégré") + " sur place et " + el + (el > 1 ? " ont été éliminés." : " a été éliminé.") + (seen ? " T<sub>eff</sub> = " + exa(Tp) + " × " + exa(Tb) + " / (" + exa(Tp) + " + " + exa(Tb) + ") = " + ca(Te) + ". " + (Tb > 10 * Tp ? "L'élimination est lente devant la décroissance : T<sub>eff</sub> ≈ T<sub>p</sub>." : Tp > 10 * Tb ? "L'élimination domine : T<sub>eff</sub> ≈ T<sub>b</sub>." : "Les deux processus comptent.") : "") + (x[0] === "tl" ? " L'image vient surtout des rayons X du mercure, formé par capture électronique." : "") + (x[4] === "métastase" ? " Organe visé : une métastase d'une tumeur neuroendocrine." : "") + (shr ? " T½ physique très court : examen à faire vite après la préparation du traceur." : lng && x[7] === "β⁻" ? " T½ long et rayonnement β⁻ : irradiation prolongée sur place, utilisée en thérapie." : ""), "");
      }
      setTr(24); k.draw(render);
      var lp = k.loop(function(){ var dt = rt(), x = cur(); st.T += dt; for (var q9 = 0; q9 < 100; q9++) if (st.va[q9] != null) st.va[q9] += dt;
        if (st.run){ if (st.hold > 0) st.hold -= dt; else if (st.tr < x[6]){ var te = x[2] * Tbv() / (x[2] + Tbv()), a0 = st.tr; st.tr = Math.min(x[6], st.tr + dt * x[6] / 11); if (a0 < te && st.tr >= te){ st.tr = te; st.hold = 2.4; } st.t = st.tr; setT(); } else { st.wait += dt; if (demo.on && st.wait > 2.5){ st.di = (st.di + 1) % SEQ.length; play(st.di); } } }
        render(); });
      lp.play();
    }
  });
})();

/* ---------- 5. Défaut de masse et énergie de liaison (refonte vague 7, 26/12/2026 : balance de précision et courbe qui se remplit) ---------- */
(function(){
  /* constantes et masses atomiques en u (AME2020), arrondies à 6 décimales : tous les calculs affichés sont exacts avec ces valeurs */
  var MP = 1.007276, MN = 1.008665, ME = 0.000549, U = 931.494;
  var N = [
    ["h2","²H",1,2,2.014102],["h3","³H",1,3,3.016049],["he3","³He",2,3,3.016029],["he4","⁴He",2,4,4.002603],
    ["li6","⁶Li",3,6,6.015123],["li7","⁷Li",3,7,7.016003],["c12","¹²C",6,12,12.000000],["n14","¹⁴N",7,14,14.003074],
    ["o16","¹⁶O",8,16,15.994915],["ne20","²⁰Ne",10,20,19.992440],["fe56","⁵⁶Fe",26,56,55.934936],["ni62","⁶²Ni",28,62,61.928345],
    ["sn120","¹²⁰Sn",50,120,119.902203],["pb208","²⁰⁸Pb",82,208,207.976652],["u235","²³⁵U",92,235,235.043928],["u238","²³⁸U",92,238,238.050787]
  ];
  N.forEach(function(n){ n.mn = n[4] - n[2] * ME; n.ms = n[2] * MP + (n[3] - n[2]) * MN; n.dm = n.ms - n.mn; n.E = n.dm * U; n.a = n.E / n[3]; });
  function nuc(id){ return N.filter(function(n){ return n[0] === id; })[0]; }
  function ea(z, a, m){ return (z * (MP + ME) + (a - z) * MN - m) * U / a; }
  var MBA = 140.914404, MKR = 91.926173, MH = MP + ME;
  /* réactions : masses atomiques (les électrons se compensent) ; g = groupes [Z, N, x, y] dans la cloche */
  var RX = {
    dt:{L:"²H + ³H", R:"⁴He + n", eq:"²H + ³H → ⁴He + n", ml:2.014102 + 3.016049, mr:4.002603 + MN, g0:[[1, 1, -0.5, 0.1], [1, 2, 0.5, -0.05]], g1:[[2, 2, -0.42, 0.12], [0, 1, 0.68, -0.3]], arr:[["h2", "he4"], ["h3", "he4"]], nom:"fusion deutérium–tritium"},
    pp:{L:"4 ¹H", R:"⁴He + 2 ν", eq:"4 ¹H → ⁴He + 2 ν", bil:" (bilan en atomes)", ml:4 * MH, mr:4.002603, g0:[[1, 0, -0.55, -0.35], [1, 0, 0.55, -0.4], [1, 0, -0.5, 0.45], [1, 0, 0.52, 0.42]], g1:[[2, 2, 0, 0]], arr:[["h1", "he4"]], nom:"fusion de l'hydrogène (Soleil)"},
    u:{L:"n + ²³⁵U", R:"¹⁴¹Ba + ⁹²Kr + 3 n", eq:"n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3 n", ml:MN + 235.043928, mr:MBA + MKR + 3 * MN, g0:[[0, 1, -0.82, 0], [92, 143, 0.14, 0]], g1:[[56, 85, -0.44, 0.1], [36, 56, 0.5, -0.08], [0, 1, 0.02, -0.72], [0, 1, 0.1, 0.8], [0, 1, 0.9, 0.62]], arr:[["u235", "ba"], ["u235", "kr"]], nom:"fission de l'uranium 235"}
  };
  Object.keys(RX).forEach(function(r){ RX[r].dm = RX[r].ml - RX[r].mr; RX[r].q = RX[r].dm * U; });
  /* courbe d'Aston de fond : [A, E_L/A] de 43 nucléides (masses atomiques AME2020) */
  var AST = [[2,1.112],[3,2.827],[4,7.074],[6,5.332],[7,5.606],[9,6.463],[10,6.475],[11,6.928],[12,7.68],[13,7.47],[14,7.476],[16,7.976],[19,7.779],[20,8.032],[23,8.111],[24,8.261],[27,8.332],[28,8.448],[32,8.493],[40,8.595],[44,8.658],[48,8.723],[52,8.776],[56,8.79],[62,8.795],[68,8.756],[80,8.711],[84,8.717],[90,8.71],[98,8.635],[106,8.58],[120,8.504],[132,8.428],[138,8.393],[144,8.327],[158,8.202],[174,8.084],[184,8.005],[197,7.916],[208,7.867],[232,7.615],[235,7.591],[238,7.57]];
  var XTR = {h1:["¹H", 1, 0], ba:["¹⁴¹Ba", 141, ea(56, 141, MBA)], kr:["⁹²Kr", 92, ea(36, 92, MKR)]};
  SFA.sim({
    id:"uc-c01-defaut-masse", ch:"c01", tag:"Noyau",
    titre:"Défaut de masse et énergie de liaison par nucléon",
    resume:"Les mêmes nucléons, séparés puis assemblés en noyau : la balance montre que le noyau est plus léger. La masse manquante Δm donne l'énergie de liaison E = Δm·c², et le noyau prend sa place sur la courbe d'Aston.",
    but:"Regarde les nucléons de droite s'assembler : le plateau remonte, il manque Δm, partie en énergie, et le noyau s'allume sur la courbe d'Aston. Choisis un noyau dans la liste ou touche un point de la courbe ; touche la cloche de droite pour recommencer. Passe ensuite à une fusion ou à une fission : l'énergie libérée se lit de la même façon.",
    aRetenir:"E<sub>L</sub> = Δm·c² avec 1 u = 931,5 MeV/c². La courbe E<sub>L</sub>/A passe par un maximum vers ⁵⁶Fe–⁶²Ni (≈ 8,8 MeV par nucléon) : la fusion des noyaux légers et la fission des noyaux lourds se rapprochent de ce maximum et libèrent de l'énergie.",
    piege:"Les tables donnent des masses atomiques, électrons compris : retire Z·m<sub>e</sub> pour avoir le noyau (c'est ce qui est fait ici), ou prends Z atomes ¹H à la place de Z protons : les électrons se compensent et Δm est le même. Ne confonds pas énergie de liaison totale (MeV) et énergie par nucléon (MeV/nucléon). Le noyau le plus lié par nucléon est ⁶²Ni ; ⁵⁶Fe est le plus connu.",
    build:function(k, S){
      var D = LABC, Q = NUC, c = k.canvas(620, {studio:true});
      D.adapt(c, function(w){ return w < 420 ? 600 * Q.zf(w) : 620; });
      var md = k.seg("Ce qu'on pèse", [["nuc","un noyau"],["dt","fusion ²H + ³H"],["pp","fusion 4 ¹H"],["u","fission ²³⁵U"]], "nuc", function(){ demo.stop(); go(); });
      var ns = k.select("Noyau", N.map(function(n){ return [n[0], n[1] + " (Z = " + n[2] + ", N = " + (n[3] - n[2]) + ")"]; }), "he4", function(){ demo.stop(); md.set("nuc"); go(); });
      var demo = D.demo(k, function(){ st.done = {}; st.di = 0; play(0); });
      k.button("Refaire l'assemblage", function(){ demo.stop(); go(); });
      k.button("Remplir toute la courbe", function(){ demo.stop(); N.forEach(function(n){ if (!st.done[n[0]]) st.done[n[0]] = {t:0}; }); });
      var ro = k.readouts(["Masse à gauche", "Masse à droite", "Défaut de masse Δm", "Énergie Δm·c²", "E<sub>L</sub>/A du noyau"]);
      var nt = k.note("", "");
      var st = {t:0, T:0, di:0, done:{}, th:0}, G = {}, rt = Q.rt();
      var SEQ = [["nuc", "he4"], ["nuc", "fe56"], ["nuc", "u238"], ["dt"], ["u"], ["nuc", "h2"], ["nuc", "c12"]];
      /* premier noyau : 2,2 s pour lire, Δm à 5,2 s, E à 7,2 s, E/A à 9,2 s, puis 5,4 s pour regarder ; les suivants, plus rapides, montrent E/A après 6,2 s.
         Une action de l'élève saute une partie de la lecture. */
      var WP1 = Q.warp([[0, 0], [2.2, 0.8], [4, 2.3], [5.2, 3.3], [7.2, 4.4], [9.2, 5.5]]), WP2 = Q.warp([[0, 0.2], [1.2, 0.8], [2.7, 2.3], [3.6, 3.3], [4.9, 4.4], [6.2, 5.5]]);
      function WP(v){ return (demo.on && st.di > 0 ? WP2 : WP1)(v); }
      function go(){ st.t = demo.on ? 0 : 1.2; }
      function play(i){ md.set(SEQ[i][0]); if (SEQ[i][1]) ns.set(SEQ[i][1]); go(); }
      function cur(){ var m = md.value, n;
        if (m === "nuc"){ n = nuc(ns.value); return {nuc:n, L:n[2] + " p + " + (n[3] - n[2]) + " n séparés", R:"noyau de " + n[1], ml:n.ms, mr:n.mn, dm:n.dm, E:n.E, A:n[3]}; }
        var r = RX[m]; return {rx:r, L:r.L, R:r.R, ml:r.ml, mr:r.mr, dm:r.dm, E:r.q, A:Math.round(r.ml)}; }
      /* positions des nucléons : départ, amas compact, arrivée (pixels, cloche de demi-axes a × b) */
      var LAY = {}, PC = {};
      function layout(cu, a, b){ var key = md.value + "/" + (cu.nuc ? cu.nuc[0] : "") + "/" + Math.round(a) + "/" + Math.round(b); if (LAY[key]) return LAY[key];
        var o = {it:[]}, i, r;
        if (cu.nuc){ var n = cu.nuc[3], P = Q.pack(n), isP = Q.isP(cu.nuc[2], n), sp = Math.sqrt(Math.PI * a * b / n); r = o.r = D.clamp(sp * 0.42, 2.7, a * 0.16);
          for (i = 0; i < n; i++){ var q = Math.sqrt((i + 0.5) / n), f = i * 2.39996 + 0.6; o.it.push({p0:isP[i], p1:isP[i], s:[(a - r) * q * Math.cos(f), (b - r) * q * Math.sin(f), 0], m:null, e:[P[i][0] * 2 * r, P[i][1] * 2 * r, P[i][2] * 2 * r], ce:[0, 0], cs:[0, 0], g:0}); }
        } else { var rx = cu.rx, tot = 0; rx.g0.forEach(function(g){ tot += g[0] + g[1]; }); r = o.r = tot > 20 ? D.clamp(a / 15, 3.4, 5.6) : a * 0.155; var C = Q.pack(tot), ps = [], pe = [];
          [[rx.g0, ps], [rx.g1, pe]].forEach(function(w){ w[0].forEach(function(g, gi){ var m = g[0] + g[1], P2 = Q.pack(m), ip = Q.isP(g[0], m); for (var j = 0; j < m; j++) w[1].push({p:ip[j], l:[P2[j][0] * 2 * r, P2[j][1] * 2 * r, P2[j][2] * 2 * r], c:[g[2] * a, g[3] * b], g:gi}); }); });
          /* on apparie d'abord les protons avec les protons */
          var zt = ps.filter(function(x){ return x.p; }).length, cp = Q.isP(zt, tot), sP = [], sN = []; for (i = 0; i < tot; i++) (cp[i] ? sP : sN).push(i);
          var eP = pe.filter(function(x){ return x.p; }), eN = pe.filter(function(x){ return !x.p; });
          ps.slice().sort(function(x, y){ return (y.p ? 1 : 0) - (x.p ? 1 : 0); }).forEach(function(s0){ var i2 = (s0.p ? sP : sN).pop(), e0 = s0.p ? (eP.shift() || eN.shift()) : (eN.shift() || eP.shift()); o.it.push({p0:s0.p, p1:e0.p, s:s0.l, cs:s0.c, e:e0.l, ce:e0.c, m:[C[i2][0] * 2 * r, C[i2][1] * 2 * r, C[i2][2] * 2 * r], g:e0.g}); }); }
        return LAY[key] = o; }
      Q.pointer(c, function(type, p){
        var hit = null, bd = 24; if (G.pts) G.pts.forEach(function(q){ var d = Math.min(Math.hypot(q.x - p.x, q.y - p.y), q.yb != null ? Math.hypot(q.xb - p.x, q.yb - p.y) : 1e9); if (d < bd){ bd = d; hit = q.id; } });
        var dome = G.dome && p.x > G.dome[0] && p.x < G.dome[2] && p.y > G.dome[1] && p.y < G.dome[3];
        if (type === "move"){ c.cv.style.cursor = hit || dome ? "pointer" : "default"; return; }
        if (type === "down" && dome){ demo.stop(); go(); return; }
        if ((type === "down" || type === "drag") && hit && (md.value !== "nuc" || hit !== ns.value)){ demo.stop(); md.set("nuc"); ns.set(hit); go(); }
      });
      /* un nucléon, avec son signe quand il est assez gros */
      function nucleon(ctx, x, y, r, p, al){ Q.ball(ctx, x, y, r, p === 1 ? Q.PR : p === 0 ? Q.NE : Q.mix(Q.NE, Q.PR, p), al); if (r >= 8 && p === 1) D.raw(ctx, function(){ Q.T(ctx, "+", x, y + 0.5, {s:Math.round(r * 1.25), w:800, c:"#ffffff"}); }); }
      function dome(ctx, cx, yb, a, h, lab, dk){   /* cloche de verre posée sur un plateau */
        var top = yb - h; D.shadow(ctx, cx, yb + 6, a + 12, 7, 0.2);
        ctx.fillStyle = D.lin(ctx, cx - a - 10, 0, cx + a + 10, 0, [[0, "#9aa5b3"], [0.25, "#eef1f5"], [0.6, "#c3cad3"], [1, "#7f8a99"]]); D.rr(ctx, cx - a - 9, yb, 2 * a + 18, 8, 4); ctx.fill();
        ctx.save(); ctx.beginPath(); ctx.moveTo(cx - a, yb); ctx.lineTo(cx - a, top + 34); ctx.bezierCurveTo(cx - a, top + 6, cx - a * 0.6, top, cx, top); ctx.bezierCurveTo(cx + a * 0.6, top, cx + a, top + 6, cx + a, top + 34); ctx.lineTo(cx + a, yb); ctx.closePath();
        if (dk) D.raw(ctx, function(){ ctx.fillStyle = "rgba(150,185,235,.07)"; ctx.fill(); ctx.strokeStyle = "rgba(160,190,235,.45)"; ctx.lineWidth = 1.5; ctx.stroke(); });
        else { ctx.fillStyle = D.lin(ctx, cx - a, 0, cx + a, 0, [[0, "rgba(205,222,240,.55)"], [0.18, "rgba(240,247,253,.35)"], [0.8, "rgba(240,247,253,.30)"], [1, "rgba(196,214,234,.55)"]]); ctx.fill(); ctx.strokeStyle = "rgba(90,115,145,.55)"; ctx.lineWidth = 1.5; ctx.stroke(); }
        ctx.restore(); return top; }
      /* décimales de E_L : le moins possible, mais assez pour que E_L affichée ÷ A redonne E_L/A affichée */
      function decE(cu){ for (var d = 1; d < 4; d++){ var p = Math.pow(10, d); if (Math.abs(Math.round(cu.E * p) / p / cu.A * 100 - Math.round(cu.nuc.a * 100)) < 0.499) return d; } return 3; }
      function render(){ Q.fit(c, paint); }
      function paint(){
        var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, xs = W < 350, dk = D.dk(ctx), cu = cur(), t = WP(st.t), i, isR = !!cu.rx, dE = isR ? (cu.A < 20 ? 2 : 1) : decE(cu);
        /* étapes (s) : 0,8 tout séparé · 2,2 assemblé · 2,4–3,2 l'énergie part, le plateau monte · 3,3 Δm · 4,4 E · 5,5 par nucléon */
        var as = D.clamp((t - 0.8) / 1.4, 0, 1), em = D.clamp((t - 2.3) / 1.3, 0, 1), up = D.ease(D.clamp((t - 2.4) / 0.8, 0, 1)), s1 = t >= 3.3, s2 = t >= 4.4, s3 = t >= 5.5;
        c.clear(); D.bg(ctx, W, H, 24);
        /* ---- en-tête ---- */
        var hh = 74, nm = cu.nuc ? cu.nuc[1] : "", big, small, col = D.INK;
        if (!s1){ big = isR ? cu.rx.eq : nm + " : " + cu.nuc[2] + " protons + " + (cu.nuc[3] - cu.nuc[2]) + " neutrons"; if (cu.nuc && cu.nuc[2] === 1) big = nm + " : 1 proton + " + (cu.nuc[3] - 1) + " neutron" + (cu.nuc[3] > 2 ? "s" : ""); else if (cu.nuc && cu.nuc[3] - cu.nuc[2] === 1) big = nm + " : " + cu.nuc[2] + " protons + 1 neutron";
          small = t < 0.8 ? (isR ? (xs ? "même chose des deux côtés : même masse" : "avant : la même chose des deux côtés, même masse") : "mêmes nucléons des deux côtés : même masse") : t < 2.4 ? (isR ? "à droite, la réaction a lieu…" : "à droite, les nucléons s'assemblent…") : "de l'énergie part : le côté droit devient plus léger"; }
        else if (!s2){ big = "Δm = " + Q.fx(cu.dm, 6) + " u"; col = D.RED; small = isR ? (xs && cu.rx.bil ? "masse perdue" : "masse perdue pendant la réaction") + (cu.rx.bil || "") : "masse manquante du noyau de " + nm; }
        else if (!s3 || isR){ big = (isR ? "Q = " : "E_{L} = ") + Q.fx(cu.E, dE) + " MeV" + (isR ? " libérés" : ""); col = "#b45309"; small = isR ? (xs && cu.rx.bil ? "bilan en atomes" : cu.rx.eq + (cu.rx.bil || "")) + " · Δm = " + Q.fx(cu.dm, 6) + " u" : (xs ? "" : "énergie de liaison ") + "E_{L} = Δm·c², avec 1 u = 931,494 MeV/c²"; }
        else { big = "E_{L}/A = " + Q.fx(cu.nuc.a, 2) + " MeV par nucléon"; col = D.BLUE; small = "Δm = " + Q.fx(cu.dm, 6) + " u → E_{L} = " + Q.fx(cu.E, dE) + " MeV" + (xs ? ", A = " + cu.A : ", pour " + cu.A + " nucléons"); }
        Q.head(ctx, W, hh, !s1 && cu.nuc ? null : big, small, {c:col});
        if (!s1 && cu.nuc){ var hs = mob ? 23 : 27; while (hs > 15 && Q.tw(ctx, big, hs, 800) > W - 48) hs -= 0.5; var hx = 25; big.split(/(\d+ protons?|\d+ neutrons?)/).forEach(function(q){ if (q) hx += Q.T(ctx, q, hx, 10 + hh * 0.37, {s:hs, w:800, a:"left", c:/proton/.test(q) ? Q.PR : /neutron/.test(q) ? "#6f7b8b" : D.INK}); }); }
        /* ---- balance ---- */
        var sx = 10, sy = 10 + hh + 8, sw = W - 20, sh = mob ? 312 : 326; D.card(ctx, sx, sy, sw, sh, {fill:"rgba(255,255,255,.94)"});
        var cx = W / 2, L = sw * 0.255, a = sw * 0.205, dh = mob ? 150 : 164, baseH = 44, by = sy + sh - 10 - baseH, py = by - 37;
        /* inclinaison : d'autant plus grande que Δm est grande (échelle logarithmique, non à l'échelle) */
        var tilt = up * (3 + 10 * D.clamp(Math.log(cu.dm / 0.002) / Math.log(1000), 0, 1)); st.th += (tilt - st.th) * 0.35; if (Math.abs(tilt - st.th) < 0.05) st.th = tilt;
        var dy = st.th, xl = cx - L, xr = cx + L, yl = py - 26 + dy, yr = py - 26 - dy;
        /* socle, colonne, fléau */
        D.shadow(ctx, cx, by + baseH + 3, sw * 0.46, 7, 0.22);
        D.box(ctx, cx - 11, py - 2, 22, by - py + 4, "#c3cad3", 4);
        [[xl, yl], [xr, yr]].forEach(function(q){ ctx.fillStyle = D.lin(ctx, q[0] - 4, 0, q[0] + 4, 0, [[0, "#7f8a99"], [0.5, "#e6eaef"], [1, "#6d7887"]]); ctx.fillRect(q[0] - 4, q[1] + 6, 8, py - q[1] + (q[0] < cx ? dy : -dy) - 2); });
        ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "#6d7887"; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(xl, py + dy); ctx.lineTo(xr, py - dy); ctx.stroke(); ctx.strokeStyle = "#cfd6de"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(xl, py + dy - 1); ctx.lineTo(xr, py - dy - 1); ctx.stroke(); ctx.restore();
        D.ball(ctx, cx, py, 7, "#7f8a99");
        D.box(ctx, sx + 10, by, sw - 20, baseH, "#e9edf2", 9);
        /* aiguille et cadran */
        var nyc = py - 18, nl = 34, an = -Math.PI / 2 + st.th * 0.045; ctx.save(); ctx.strokeStyle = "#9aa6b5"; ctx.lineWidth = 1.4; for (i = -3; i <= 3; i++){ var ag = -Math.PI / 2 + i * 0.2; ctx.beginPath(); ctx.moveTo(cx + Math.cos(ag) * (nl + 3), nyc + Math.sin(ag) * (nl + 3)); ctx.lineTo(cx + Math.cos(ag) * (nl + (i ? 8 : 12)), nyc + Math.sin(ag) * (nl + (i ? 8 : 12))); ctx.stroke(); } ctx.restore();
        D.line(ctx, [[cx, py - 6], [cx - Math.cos(an) * nl, nyc + Math.sin(an) * nl]], D.RED, 2.2);
        /* afficheurs : la masse de droite descend pendant que l'énergie part */
        var li = xs ? 15 : 18, lw = xs ? 100 : Math.min(150, (sw - 20) * 0.355), mR = D.lerp(cu.ml, cu.mr, up), ls = xs ? 13 : mob ? 14 : 16;
        D.lcd(ctx, sx + li, by + 8, lw, 28, Q.fx(cu.ml, 6) + " u", ls); D.lcd(ctx, sx + sw - li - lw, by + 8, lw, 28, Q.fx(up >= 1 ? cu.mr : mR, 6) + " u", ls);
        Q.T(ctx, "inclinaison", cx, by + 16, {s:11, w:600, c:D.MUT}); Q.T(ctx, xs ? "schématique" : "non à l'échelle", cx, by + 29, {s:11, w:600, c:D.MUT});
        /* cloches et nucléons */
        var topL = yl - dh, topR = yr - dh, lay = layout(cu, a - 8, (dh - 34) / 2), r = lay.r, ccL = yl - dh / 2 + 6, ccR = yr - dh / 2 + 6, rotA = st.T * 0.55; G.dome = [xr - a, topR, xr + a, yr];
        function wob(i2){ return [Math.sin(st.T * 1.7 + i2 * 2.1) * Math.min(2.4, r * 0.3), Math.cos(st.T * 1.4 + i2 * 1.3) * Math.min(2.4, r * 0.3)]; }
        dome(ctx, xl, yl, a, dh, "", dk);
        var lst = []; lay.it.forEach(function(o, i2){ var w = isR ? [0, 0] : wob(i2), p = isR ? Q.rot(o.s, rotA, 0.3) : [o.s[0], o.s[1], 0], wb = isR ? [Math.sin(st.T * 1.3 + o.cs[0]) * 2, Math.cos(st.T * 1.1 + o.cs[0]) * 2] : [0, 0]; lst.push([p[2], xl + o.cs[0] + p[0] + w[0] + wb[0], ccL + o.cs[1] + p[1] + w[1] + wb[1], o.p0 ? 1 : 0]); });
        lst.sort(function(u, v){ return u[0] - v[0]; }).forEach(function(q){ nucleon(ctx, q[1], q[2], r, q[3]); });
        dome(ctx, xr, yr, a, dh, "", dk);
        var fl = t > 2.25 && t < 3.1 ? 1 - Math.abs(t - 2.5) / 0.6 : 0; if (fl > 0) D.glow(ctx, xr, ccR, a * 0.95, Q.AM, 0.75 * fl);
        lst = []; var n0 = lay.it.length;
        lay.it.forEach(function(o, i2){ var pe = Q.rot(o.e, rotA, 0.3), ps, x, y, z, u;
          if (isR){ ps = Q.rot(o.s, rotA, 0.3); var pm = Q.rot(o.m, rotA, 0.3), u1 = D.ease(D.clamp((t - 0.8) / 0.9, 0, 1)), u2 = D.ease(D.clamp((t - 2.05) / 0.75, 0, 1)), w1 = Math.sin(st.T * 1.3 + o.cs[0]) * 2 * (1 - u1);
            x = D.lerp(D.lerp(o.cs[0] + ps[0] + w1, pm[0], u1), o.ce[0] + pe[0], u2); y = D.lerp(D.lerp(o.cs[1] + ps[1] + w1, pm[1], u1), o.ce[1] + pe[1], u2); z = D.lerp(D.lerp(ps[2], pm[2], u1), pe[2], u2); u = u2; }
          else { var dl = i2 / n0 * 0.35; u = D.ease(D.clamp((as - dl) / 0.65, 0, 1)); var w = wob(i2); x = D.lerp(o.s[0] + w[0], pe[0], u); y = D.lerp(o.s[1] + w[1], pe[1], u); z = pe[2] * u; }
          lst.push([z, xr + x, ccR + y, o.p0 === o.p1 ? (o.p0 ? 1 : 0) : D.lerp(o.p0 ? 1 : 0, o.p1 ? 1 : 0, u)]); });
        lst.sort(function(u, v){ return u[0] - v[0]; }).forEach(function(q){ nucleon(ctx, q[1], q[2], r, q[3]); });
        /* énergie émise : photons qui sortent de la cloche */
        if (em > 0 && em < 1){ ctx.save(); ctx.beginPath(); ctx.rect(sx + 1, sy + 27, sw - 2, sh - 28); ctx.clip(); [[0.62, -1], [-0.62, -1], [1, -0.35], [-1, -0.35], [0, -1.1]].forEach(function(v, i2){ if (isR && i2 % 2) return; var R0 = a * 0.35, R1 = a * 1.75; Q.wave(ctx, xr + v[0] * R0, ccR + v[1] * R0, xr + v[0] * R1, ccR + v[1] * R1, D.clamp(em * 1.15, 0, 1), Q.AM, {a:Math.min(1, (1 - em) * 3), w:2.6, len:40, wl:12}); }); ctx.restore(); }
        /* étiquettes des deux côtés */
        var ls2 = mob ? 12.5 : 14, tL = cu.L, tR = as < 1 && !isR ? "les mêmes nucléons" : isR && t < 2.05 ? cu.L : cu.R;
        if (Q.tw(ctx, tL, ls2, 800) > sw / 2 - 16) tL = cu.nuc ? cu.nuc[2] + " p + " + (cu.nuc[3] - cu.nuc[2]) + " n" : tL;
        Q.T(ctx, tL, xl, sy + 16, {s:ls2, w:800, c:D.INK}); Q.T(ctx, tR, xr, sy + 16, {s:ls2, w:800, c:as >= 1 ? D.BLUE : D.INK});
        if (s1){ var tg = "Δm = " + Q.fx(cu.dm, 6) + " u en moins"; Q.tag(ctx, Q.tw(ctx, tg, mob ? 13 : 14, 800) > sw * 0.47 - 16 ? "− " + Q.fx(cu.dm, 6) + " u" : tg, xr, (py - dy + 5 + by) / 2 + 1, {s:mob ? 13 : 14, c:D.RED}); }
        /* ---- courbe d'Aston ---- */
        var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
        var x0 = 46, x1 = W - 24, y0 = gy + gh - 34, y1 = gy + 32, ymx = 9.6;
        function X(A){ return x0 + 8 + Math.log(A) / Math.log(250) * (x1 - x0 - 8); } function Y(v){ return y0 - v / ymx * (y0 - y1); }
        /* zones : où mènent la fusion (noyaux légers) et la fission (noyaux lourds) */
        ctx.fillStyle = "rgba(15,122,92,.07)"; ctx.fillRect(x0, y1 - 4, X(50) - x0, y0 - y1 + 4); ctx.fillStyle = "rgba(200,97,26,.08)"; ctx.fillRect(X(100), y1 - 4, x1 - X(100), y0 - y1 + 4);
        [0, 2, 4, 6, 8].forEach(function(v){ D.line(ctx, [[x0, Y(v)], [x1, Y(v)]], v ? "#e8ecf1" : "#a3adba", v ? 1 : 1.4); if (v % 4 === 0 || !mob) Q.T(ctx, String(v), x0 - 7, Y(v), {s:11, w:700, a:"right", c:D.MUT}); });
        D.line(ctx, [[x0, y1 - 6], [x0, y0]], "#a3adba", 1.4);
        [1, 2, 5, 10, 20, 50, 100, 200].forEach(function(v){ D.line(ctx, [[X(v), y0], [X(v), y0 + 4]], "#a3adba", 1.2); Q.T(ctx, String(v), X(v), y0 + 13, {s:11, w:700, c:D.MUT}); });
        Q.T(ctx, "E_{L}/A (MeV par nucléon)", 24, gy + 14, {s:mob ? 12.5 : 14, w:800, a:"left"}); Q.T(ctx, mob ? "A (échelle log)" : "nombre de nucléons A (échelle log)", x1, y0 + 26, {s:11, w:700, a:"right", c:D.MUT});
        /* courbe complète, en gris ; les noyaux pesés s'allument dessus */
        D.raw(ctx, function(){ D.line(ctx, AST.map(function(q){ return [X(q[0]), Y(q[1])]; }), dk ? "#66758c" : "#bcc6d3", 2.4); });
        G.pts = []; var act = null, box = [], seg = [];
        N.forEach(function(n){ var x = X(n[3]), y = Y(n.a); G.pts.push({id:n[0], x:x, y:y}); Q.ball(ctx, x, y, 3.4, "#9aa8b9"); });
        /* flèches de la réaction en cours */
        function pt(id){ if (XTR[id]) return [X(XTR[id][1]), Y(XTR[id][2]), XTR[id][0]]; var n = nuc(id); return [X(n[3]), Y(n.a), n[1]]; }
        if (isR && s2){ var ua = D.ease(D.clamp((t - 4.4) / 0.8, 0, 1)); cu.rx.arr.forEach(function(q){ var A0 = pt(q[0]), B0 = pt(q[1]), Lq = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]) || 1, ux = (B0[0] - A0[0]) / Lq, uy = (B0[1] - A0[1]) / Lq, le = Math.max(0, (Lq - 8) * ua); D.arrow(ctx, A0[0], A0[1], A0[0] + ux * le, A0[1] + uy * le, "#c8611a", 2.8, 9); for (i = 0; i <= Lq; i += 5) box.push([A0[0] + ux * i - 2, A0[1] + uy * i - 2, A0[0] + ux * i + 2, A0[1] + uy * i + 2]); });
          cu.rx.arr.forEach(function(q){ var A0 = pt(q[0]), B0 = pt(q[1]); Q.ball(ctx, A0[0], A0[1], 5, "#c8611a"); if (ua >= 1) Q.ball(ctx, B0[0], B0[1], 5.5, D.GREEN); }); }
        N.forEach(function(n){ var d = st.done[n[0]]; if (!d || (isR && s2 && cu.rx.arr.some(function(q){ return q[0] === n[0] || q[1] === n[0]; }))) return; var on = cu.nuc === n, x = X(n[3]), y = Y(n.a), po = d.t < 0.8 ? 1 - d.t / 0.8 : 0; if (po > 0) D.glow(ctx, x, y, 26, D.RED, 0.7 * po); Q.ball(ctx, x, y, (on ? 7 : 4.8) + 4 * po, on ? D.RED : D.BLUE); if (on) act = n; });
        /* étiquettes en dernier : maximum et zones toujours là, puis le noyau pesé, puis les autres s'il reste de la place */
        for (i = 1; i < AST.length; i++){ var pa = [X(AST[i - 1][0]), Y(AST[i - 1][1])], pb = [X(AST[i][0]), Y(AST[i][1])], nq = Math.max(1, Math.ceil(Math.hypot(pb[0] - pa[0], pb[1] - pa[1]) / 3)); for (var j2 = 0; j2 <= nq; j2++) seg.push([D.lerp(pa[0], pb[0], j2 / nq), D.lerp(pa[1], pb[1], j2 / nq)]); }
        function fix(s, x, y, o){ var w = Q.tw(ctx, s, o.s, 800), xx = o.r ? x - w / 2 : x; box.push([xx - w / 2, y - o.s * 0.42, xx + w / 2, y + o.s * 0.42]); Q.T(ctx, s, xx, y, {s:o.s, w:800, c:o.c, halo:Q.HAL, hw:4}); }
        fix(mob ? "max. ≈ 8,8 MeV" : "maximum ≈ 8,8 MeV", mob ? Math.max(X(56) + 2, 32 + Q.tw(ctx, "E_{L}/A (MeV par nucléon)", 12.5, 800) + Q.tw(ctx, "max. ≈ 8,8 MeV", 13, 800)) : X(56) + 2, Y(8.8) - 15, {s:13, c:D.GREEN, r:1}); fix("fusion →", X(17), y0 - 13, {s:14, c:D.GREEN}); fix("← fission", x1 + 6, y0 - 13, {s:mob ? 13 : 14, c:"#b45309", r:1});
        /* une étiquette se pose contre son point : à 11 px au plus, plus près de lui que de tout autre point, sans toucher la courbe,
           une flèche ou un autre texte. Si aucune place ne convient, elle n'est pas écrite. */
        var PTS = N.map(function(n){ return [X(n[3]), Y(n.a)]; }); if (isR && s2) cu.rx.arr.forEach(function(q){ [q[0], q[1]].forEach(function(id){ var p = pt(id); PTS.push([p[0], p[1]]); }); });
        function dist(b, p){ return Math.hypot(Math.max(b[0] - p[0], 0, p[0] - b[2]), Math.max(b[1] - p[1], 0, p[1] - b[3])); }
        function put(s, x, y, o, rad, up9, mar){ var w = Q.tw(ctx, s, o.s, 800), best = null, bs2 = 1e9, dx, dy, kc = [s, o.s, Math.round(x), Math.round(y), W, md.value, isR && s2, mar || 0].concat(G.lb.map(function(l){ return l[0] + Math.round(l[3][0]) + "," + Math.round(l[3][1]); })).join("/"), hc = PC[kc]; if (mar == null) mar = 1.5;
          /* place déjà cherchée dans la même situation (mêmes étiquettes déjà posées) : on la reprend */
          if (hc !== undefined) best = hc; else for (dy = -20; dy <= 20; dy += 2) for (dx = -w / 2 - 14; dx <= w / 2 + 14; dx += 3){ var b = [x + dx - w / 2, y + dy - o.s * 0.56, x + dx + w / 2, y + dy + o.s * 0.42]; if (b[0] < x0 + 3 || b[2] > W - 14 || b[1] < gy + 22 || b[3] > y0 - 1) continue;
            var d0 = dist(b, [x, y]); if (d0 < rad + 1 || d0 > 11) continue; var sc9 = d0 + Math.abs(dx) * 0.04 + (up9 ? (dy > 0 ? 9 : 0) : dy < 0 ? 0.5 : 0); if (sc9 >= bs2) continue;
            if (PTS.some(function(p){ var e = Math.hypot(p[0] - x, p[1] - y); return e > 3.2 && dist(b, p) < Math.max(5, d0 + (mar < 0 ? mar : Math.min(mar, e * 0.2))); })) continue;
            if (box.some(function(q){ return b[0] < q[2] + 2 && b[2] > q[0] - 2 && b[1] < q[3] + 1 && b[3] > q[1] - 1; }) || seg.some(function(q){ return dist(b, q) < 1.6; })) continue; bs2 = sc9; best = b; }
          if (hc === undefined) PC[kc] = best;
          if (!best) return false; box.push(best); Q.T(ctx, s, (best[0] + best[2]) / 2, best[1] + o.s * 0.56, {s:o.s, w:800, c:o.c, halo:Q.HAL, hw:4}); G.lb.push([s, x, y, best]); return true; }
        G.lb = [];
        /* étiquettes écrites : le noyau choisi, les deux fragments d'une fission, et les repères ²H, ⁴He, ⁵⁶Fe, ²³⁸U une fois pesés */
        var REP = ["h2", "he4", "fe56", "u238"];
        if (isR && s2){ var LR = {}; cu.rx.arr.slice().reverse().forEach(function(q){ [q[0], q[1]].forEach(function(id, ii){ if (LR[id] || (ii && t < 5.2) || (REP.indexOf(id) < 0 && id !== "ba" && id !== "kr")) return; LR[id] = 1; var p = pt(id); put(p[2], p[0], p[1], {s:14, c:ii ? D.GREEN : "#b45309"}, 5.5, ii) || put(p[2], p[0], p[1], {s:12.5, c:ii ? D.GREEN : "#b45309"}, 5.5, ii); }); }); }
        else { if (act && st.done[act[0]].t > 0.3){ var sA9 = act[1] + " : " + Q.fx(act.a, 2); [15, 14, 13, 12].some(function(z){ return put(sA9, X(act[3]), Y(act.a), {s:z, c:D.RED}, 7) || put(sA9, X(act[3]), Y(act.a), {s:z, c:D.RED}, 7, 0, -0.3); }); }
          N.forEach(function(n){ if (n !== act && st.done[n[0]] && REP.indexOf(n[0]) >= 0) put(n[1], X(n[3]), Y(n.a), {s:13, c:D.BLUE}, 4.8); }); }
        /* ---- lectures ---- */
        ro.set(0, Q.fx(cu.ml, 6) + " u"); ro.set(1, up >= 1 ? Q.fx(cu.mr, 6) + " u" : "…"); ro.set(2, s1 ? Q.fx(cu.dm, 6) + " u" : "…"); ro.set(3, s2 ? Q.fx(cu.E, dE) + " MeV" : "…"); ro.set(4, isR ? "—" : s3 ? Q.fx(cu.nuc.a, 2) + " MeV" : "…");
        if (!s2) nt.set(isR ? "Masses atomiques des deux côtés : les électrons se compensent." : "m<sub>p</sub> = 1,007276 u ; m<sub>n</sub> = 1,008665 u. Nucléons séparés : " + cu.nuc[2] + " × 1,007276 + " + (cu.nuc[3] - cu.nuc[2]) + " × 1,008665 = " + Q.fx(cu.ml, 6) + " u.", "");
        else if (isR) nt.set("<b>" + cu.rx.nom.charAt(0).toUpperCase() + cu.rx.nom.slice(1) + "</b> : Δm = " + Q.fx(cu.ml, 6) + " − " + Q.fx(cu.mr, 6) + " = " + Q.fx(cu.dm, 6) + " u, donc Q = Δm × 931,494 = " + Q.fx(cu.E, dE) + " MeV." + (md.value === "pp" ? " Bilan en atomes de plusieurs étapes : 4 ¹H → ⁴He + 2 ν ; deux protons deviennent des neutrons, et l'annihilation des deux positons est comprise dans Q." : md.value === "u" ? " C'est une des nombreuses fissions possibles ; avec les désintégrations des fragments, on compte environ 200 MeV par fission." : " Le neutron emporte la plus grande part de cette énergie."), "");
        else nt.set("Δm = " + Q.fx(cu.ml, 6) + " − " + Q.fx(cu.mr, 6) + " = " + Q.fx(cu.dm, 6) + " u ; E<sub>L</sub> = " + Q.fx(cu.dm, 6) + " × 931,494 = " + Q.fx(cu.E, dE) + " MeV" + (s3 ? ", soit " + Q.fx(cu.nuc.a, 2) + " MeV par nucléon. " + (cu.A < 20 ? "Noyau léger : la fusion peut le rapprocher du maximum." : cu.A > 150 ? "Noyau lourd : la fission le rapproche du maximum." : cu.A > 50 && cu.A < 70 ? "Au sommet de la courbe : avec trois décimales, " + Q.fx(nuc("fe56").a, 3) + " MeV pour ⁵⁶Fe et " + Q.fx(nuc("ni62").a, 3) + " MeV pour ⁶²Ni." : "") : "."), "");
      }
      k.draw(render);
      var lp = k.loop(function(){ var dt = rt(); st.T += dt; var t0 = WP(st.t); st.t += dt;
        Object.keys(st.done).forEach(function(q){ st.done[q].t += dt; });
        if (md.value === "nuc" && t0 < 5.5 && WP(st.t) >= 5.5 && !st.done[ns.value]) st.done[ns.value] = {t:0};
        if (demo.on && st.t > (st.di ? 11.6 : 14.6)){ st.di++; if (st.di >= SEQ.length){ st.di = 0; st.done = {}; } play(st.di); }
        render(); });
      lp.play();
    }
  });
})();
})();
