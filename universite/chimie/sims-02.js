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
/* MOL3 : molécules en boules et bâtons, 3D faite à la main sur un canevas 2D (lot refonte-chim-k, 13/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.MOL3 = window.MOL3 || (function(){
  var M = {};
  M.COL = {C:"#3b4452", H:"#eef1f5", O:"#d63a2f", N:"#2f5fd0", Cl:"#2fa84f", F:"#7cc95a", Na:"#8a5cd6", S:"#d9b92b"};
  M.NCOL = {C:"#7d889a", H:"#e9edf3", O:"#ff6b5e", N:"#6f9bff", Cl:"#4fd07a", F:"#9be27c", Na:"#b69cff", S:"#f0d45a"};   /* teintes du mode studio */
  M.RAD = {C:0.38, H:0.24, O:0.40, N:0.38, Cl:0.56, F:0.36, Na:0.5, S:0.5};
  M.add = function(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; };
  M.sub = function(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; };
  M.mul = function(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; };
  M.dot = function(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
  M.cross = function(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
  M.len = function(a){ return Math.sqrt(M.dot(a, a)); };
  M.nrm = function(a){ var l = M.len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  M.lerp = function(a, b, u){ return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; };
  /* rotation de la vue : a autour de l'axe vertical, b autour de l'axe horizontal ; perspective légère */
  M.rot = function(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; };
  M.proj = function(p, v, sc, cx, cy){ var r = M.rot(p, v.a, v.b), s = 1 / (1 - r[2] * 0.04); return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s}; };
  function shade(h, f){ var n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255]; return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; }
  M.shade = shade;
  /* atomes {el, p:[x,y,z], hl (couleur d'anneau), a (opacité), r (rayon imposé, Å)} ; liaisons {i, j, o (ordre), a} ; o : {sc, cx, cy, night, bond} */
  M.draw = function(ctx, atoms, bonds, v, o){
    var sc = o.sc, pr = atoms.map(function(at){ return M.proj(at.p, v, sc, o.cx, o.cy); }), items = [], night = !!o.night, BC = night ? "#8a97aa" : (o.bond || "#7d8796");
    bonds.forEach(function(b){
      var p = pr[b.i], q = pr[b.j]; if (!p || !q) return;
      items.push({z:Math.min(p.z, q.z) - 0.05, f:function(){
        var dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1, ox = -dy / l, oy = dx / l, w = Math.max(2, sc * 0.11), offs = b.o === 2 ? [-w * 0.85, w * 0.85] : b.o === 3 ? [-w * 1.4, 0, w * 1.4] : [0];
        ctx.save(); ctx.globalAlpha = (b.a == null ? 1 : b.a) * (o.alpha == null ? 1 : o.alpha); ctx.lineCap = "round";
        offs.forEach(function(of){
          var lw = b.o > 1 ? w * 0.62 : w;
          ctx.strokeStyle = night ? "#2a3446" : "rgba(40,48,60,.55)"; ctx.lineWidth = lw + 1.6; ctx.beginPath(); ctx.moveTo(p.x + ox * of, p.y + oy * of); ctx.lineTo(q.x + ox * of, q.y + oy * of); ctx.stroke();
          ctx.strokeStyle = b.col || BC; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(p.x + ox * of, p.y + oy * of); ctx.lineTo(q.x + ox * of, q.y + oy * of); ctx.stroke();
        });
        ctx.restore(); }});
    });
    atoms.forEach(function(at, i){
      var p = pr[i]; at._r = Math.max(at.el === "H" ? 3.2 : 5, (at.r || M.RAD[at.el] || 0.4) * sc * 0.9 * p.s); p.r = at._r;
      items.push({z:p.z, f:function(){
        var r = at._r, col = (night ? M.NCOL : M.COL)[at.el] || at.col || "#888888";
        ctx.save(); ctx.globalAlpha = (at.a == null ? 1 : at.a) * (o.alpha == null ? 1 : o.alpha);
        var g = ctx.createRadialGradient(p.x - r * 0.38, p.y - r * 0.42, r * 0.06, p.x, p.y, r * 1.04);
        g.addColorStop(0, shade(col, 0.7)); g.addColorStop(0.45, col); g.addColorStop(1, shade(col, -0.5));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = night ? "rgba(0,0,0,.35)" : "rgba(20,28,40,.28)"; ctx.lineWidth = 1; ctx.stroke();
        if (at.hl){ ctx.globalAlpha = 1; ctx.strokeStyle = at.hl; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(p.x, p.y, r + 3.5, 0, 6.2832); ctx.stroke(); }
        if (at.lab){ ctx.globalAlpha = 1; ctx.fillStyle = at.el === "H" ? "#1c2533" : "#ffffff"; ctx.font = "800 " + Math.round(Math.max(11, Math.min(15, r * 0.8))) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(at.lab, p.x, p.y + 0.5); }
        ctx.restore(); }});
    });
    items.sort(function(a, b){ return a.z - b.z; }).forEach(function(it){ it.f(); });
    return pr;
  };
  /* rayon englobant (Å) autour de l'origine */
  M.extent = function(atoms){ var r = 0; atoms.forEach(function(at){ r = Math.max(r, M.len(at.p) + (M.RAD[at.el] || 0.4)); }); return r; };
  M.center = function(atoms){ var c = [0, 0, 0], n = 0; atoms.forEach(function(at){ if (at.el !== "H"){ c = M.add(c, at.p); n++; } }); c = M.mul(c, 1 / Math.max(1, n)); atoms.forEach(function(at){ at.p = M.sub(at.p, c); }); return atoms; };
  /* directions tétraédriques : deux liaisons e1, e2 déjà posées → deux directions libres (au-dessus / au-dessous du plan) */
  M.tet2 = function(e1, e2){ var b = M.nrm(M.mul(M.add(e1, e2), -1)), n = M.nrm(M.cross(e1, e2)), h = 54.75 * Math.PI / 180; return [M.add(M.mul(b, Math.cos(h)), M.mul(n, Math.sin(h))), M.add(M.mul(b, Math.cos(h)), M.mul(n, -Math.sin(h)))]; };
  return M;
})();
/* Chimie BA1 · c02 · Liaison, mésomérie et hybridation — contenu SFA original */
(function(){
var H_NAMES = {2:"sp", 3:"sp²", 4:"sp³"};

/* ---------- 1. Hybridation : comptage σ / π ---------- */
/* atomes : [symbole, x, y, doublets non liants] ; liaisons : [i, j, ordre] */
var MOL = {
  ethane:{nom:"Éthane C₂H₆", at:[["C",0.38,0.5,0],["C",0.62,0.5,0],["H",0.2,0.3,0],["H",0.2,0.7,0],["H",0.3,0.15,0],["H",0.8,0.3,0],["H",0.8,0.7,0],["H",0.7,0.85,0]], b:[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1],[1,6,1],[1,7,1]]},
  ethene:{nom:"Éthène C₂H₄", at:[["C",0.4,0.5,0],["C",0.6,0.5,0],["H",0.25,0.25,0],["H",0.25,0.75,0],["H",0.75,0.25,0],["H",0.75,0.75,0]], b:[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]]},
  ethyne:{nom:"Éthyne C₂H₂", at:[["C",0.4,0.5,0],["C",0.6,0.5,0],["H",0.2,0.5,0],["H",0.8,0.5,0]], b:[[0,1,3],[0,2,1],[1,3,1]]},
  propene:{nom:"Propène CH₃–CH=CH₂", at:[["C",0.3,0.55,0],["C",0.5,0.4,0],["C",0.7,0.55,0],["H",0.3,0.85,0],["H",0.12,0.4,0],["H",0.4,0.1,0],["H",0.5,0.7,0],["H",0.88,0.4,0],["H",0.75,0.85,0]],
          b:[[0,1,1],[1,2,2],[0,3,1],[0,4,1],[0,5,1],[1,6,1],[2,7,1],[2,8,1]]},
  benzene:{nom:"Benzène C₆H₆ (Kekulé)", at:[["C",0.5,0.2,0],["C",0.68,0.3,0],["C",0.68,0.5,0],["C",0.5,0.6,0],["C",0.32,0.5,0],["C",0.32,0.3,0],["H",0.5,0.05,0],["H",0.82,0.2,0],["H",0.82,0.6,0],["H",0.5,0.78,0],["H",0.18,0.6,0],["H",0.18,0.2,0]],
          b:[[0,1,2],[1,2,1],[2,3,2],[3,4,1],[4,5,2],[5,0,1],[0,6,1],[1,7,1],[2,8,1],[3,9,1],[4,10,1],[5,11,1]]},
  methanal:{nom:"Méthanal H₂C=O", at:[["C",0.45,0.5,0],["O",0.68,0.5,2],["H",0.3,0.25,0],["H",0.3,0.75,0]], b:[[0,1,2],[0,2,1],[0,3,1]]},
  hcn:{nom:"Cyanure d'hydrogène HC≡N", at:[["H",0.2,0.5,0],["C",0.45,0.5,0],["N",0.7,0.5,1]], b:[[0,1,1],[1,2,3]]},
  acetique:{nom:"Acide éthanoïque CH₃COOH", at:[["C",0.25,0.55,0],["C",0.47,0.45,0],["O",0.47,0.15,2],["O",0.68,0.6,2],["H",0.82,0.45,0],["H",0.1,0.35,0],["H",0.15,0.8,0],["H",0.35,0.85,0]], b:[[0,1,1],[1,2,2],[1,3,1],[3,4,1],[0,5,1],[0,6,1],[0,7,1]]},
  acetamide:{nom:"Éthanamide CH₃CONH₂", at:[["C",0.25,0.55,0],["C",0.47,0.45,0],["O",0.47,0.15,2],["N",0.68,0.6,1],["H",0.82,0.45,0],["H",0.78,0.85,0],["H",0.1,0.35,0],["H",0.15,0.8,0],["H",0.35,0.85,0]], b:[[0,1,1],[1,2,2],[1,3,1],[3,4,1],[3,5,1],[0,6,1],[0,7,1],[0,8,1]], conj:[3]}
};
var COL = {2:"#b45309", 3:"#1e3f8f", 4:"#2e6b55"};
SFA.sim({
  id:"uc-c02-hybridation", ch:"c02", tag:"Liaison",
  titre:"Hybridation sp, sp², sp³ : compter les liaisons σ et π",
  resume:"Pour 9 molécules, l'hybridation de chaque atome se déduit du nombre de voisins et de doublets non liants ; compte les σ et les π.",
  but:"Choisis une molécule : chaque atome lourd est coloré selon son hybridation (nombre de voisins σ + doublets libres). Clique sur un atome pour voir ses orbitales : les hybrides (σ ou doublet) et les orbitales p restantes qui font les π.",
  aRetenir:"Nombre stérique = voisins + doublets non liants : 2 → sp (180°), 3 → sp² (120°), 4 → sp³ (109,5°). Une liaison simple est une σ ; une double = 1 σ + 1 π ; une triple = 1 σ + 2 π. Les π se forment par recouvrement latéral des orbitales p non hybridées (une par π).",
  piege:"Dans un amide (ou un ester, ou un énol), l'atome N (ou O) porteur d'un doublet est hybridé sp² et non sp³ : son doublet est délocalisé (conjugué) avec la liaison π voisine. Le simple comptage donne sp³ : c'est l'une des rares exceptions à signaler. Une π n'est jamais une liaison entre deux atomes pas déjà liés par une σ.",
  build:function(k, S){
    var c = k.canvas(440);
    var st = {sel:-1}, hit = [];
    var ms = k.select("Molécule", Object.keys(MOL).map(function(m){ return [m, MOL[m].nom]; }), "ethene", function(){ st.sel = -1; });
    var tp = k.toggle("Montrer les orbitales p non hybridées et le nuage π", true);
    var ro = k.readouts(["Liaisons σ", "Liaisons π", "Atomes sp / sp² / sp³", "Atome (exception)"]);
    var nt = k.note("", "ok");
    c.pointer(function(type, p){
      if (type !== "down") return;
      var best = -1, bd = 30; hit.forEach(function(h){ var d = Math.hypot(p.x - h.x, p.y - h.y); if (d < bd){ bd = d; best = h.i; } });
      if (best >= 0){ st.sel = best; k.redraw(); }
    });
    k.draw(function(){
      var P = S.draw.palette, ctx = c.ctx, m = MOL[ms.value], W = c.W, H = c.H, ph = W < 420;
      UC.bg(c, "#f6f9fc", "#ffffff");
      var Hm = Math.round(H * 0.56);
      var n = m.at.length, deg = [], pi = 0, sig = m.b.length, hyb = [], pis = [];
      for (var i = 0; i < n; i++){ deg.push(0); pis.push(0); }
      m.b.forEach(function(b){ deg[b[0]]++; deg[b[1]]++; pi += b[2] - 1; pis[b[0]] += b[2] - 1; pis[b[1]] += b[2] - 1; });
      var counts = {2:0, 3:0, 4:0}, exc = "—";
      function X(v){ return 24 + v * (W - 48); } function Y(v){ return 26 + v * (Hm - 56); }
      m.at.forEach(function(a, i){ if (a[0] !== "H"){ var real = deg[i] + a[3]; if (m.conj && m.conj.indexOf(i) >= 0) real = 3; hyb[i] = Math.min(4, real); } });
      if (st.sel < 0 || !m.at[st.sel] || m.at[st.sel][0] === "H"){ st.sel = 0; for (var q0 = 0; q0 < n; q0++) if (m.at[q0][0] !== "H" && pis[q0]){ st.sel = q0; break; } }
      /* nuage π : bandes translucides au-dessus et en dessous des liaisons multiples */
      if (tp.value) m.b.forEach(function(b){
        if (b[2] < 2) return; var p = m.at[b[0]], q = m.at[b[1]]; if (p[0] === "H" || q[0] === "H") return;
        var x1 = X(p[1]), y1 = Y(p[2]), x2 = X(q[1]), y2 = Y(q[2]), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1), an = Math.atan2(y2 - y1, x2 - x1);
        [-1, 1].forEach(function(sg){ ctx.save(); ctx.translate(mx, my); ctx.rotate(an); ctx.beginPath(); ctx.ellipse(0, sg * 15, L / 2 + 8, 11, 0, 0, 7); ctx.fillStyle = sg < 0 ? "rgba(47,127,209,.22)" : "rgba(214,57,47,.2)"; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = sg < 0 ? "rgba(47,127,209,.6)" : "rgba(214,57,47,.55)"; ctx.stroke(); ctx.restore(); });
      });
      m.b.forEach(function(b){
        var p = m.at[b[0]], q = m.at[b[1]], dx = X(q[1]) - X(p[1]), dy = Y(q[2]) - Y(p[2]), L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
        for (var o = 0; o < b[2]; o++){ var off = (o - (b[2] - 1) / 2) * 7; UC.stick(ctx, X(p[1]) + nx * off, Y(p[2]) + ny * off, X(q[1]) + nx * off, Y(q[2]) + ny * off, o === 0 ? 5 : 3, o === 0 ? "#8a95a3" : "#c0321d"); }
      });
      hit = [];
      m.at.forEach(function(a, i){
        var x = X(a[1]), y = Y(a[2]);
        if (a[0] === "H"){ UC.ball(ctx, x, y, 10, "#eef2f7"); S.draw.text(c, "H", x, y + 0.5, {size:11, color:P.ink}); return; }
        var real = hyb[i], isConj = m.conj && m.conj.indexOf(i) >= 0;
        if (isConj) exc = a[0] + " (sp², doublet délocalisé)";
        counts[Math.min(4, real)]++;
        hit.push({i:i, x:x, y:y});
        if (i === st.sel){ ctx.save(); ctx.strokeStyle = P.amber; ctx.lineWidth = 3; ctx.setLineDash([5, 3]); ctx.beginPath(); ctx.arc(x, y, 25, 0, 7); ctx.stroke(); ctx.restore(); }
        UC.ball(ctx, x, y, 17, COL[real] || P.grey);
        S.draw.text(c, a[0], x, y + 0.5, {size:14, color:"#fff"});
        S.draw.label(c, H_NAMES[real] || "", x, y + 31, {size:11, color:COL[real]});
        for (var d = 0; d < a[3]; d++){ var ang = -Math.PI / 2 + (d - (a[3] - 1) / 2) * 0.9 + (a[3] === 1 ? 0.8 : 0); S.draw.dot(c, x + Math.cos(ang) * 26, y + Math.sin(ang) * 26 - 6, 2.5, P.ink); S.draw.dot(c, x + Math.cos(ang) * 31, y + Math.sin(ang) * 31 - 6, 2.5, P.ink); }
        if (tp.value){
          var np = real === 2 ? 2 : real === 3 ? 1 : 0;
          for (var s = 0; s < np; s++){
            if (s === 0){ UC.lobe(ctx, x, y - 4, -Math.PI / 2, 24, 8, "#2f7fd1", 0.5); UC.lobe(ctx, x, y + 4, Math.PI / 2, 24, 8, "#d6392f", 0.5); }
            else { ctx.save(); ctx.beginPath(); ctx.ellipse(x + 9, y - 9, 14, 5, -0.6, 0, 7); ctx.fillStyle = "rgba(47,127,209,.30)"; ctx.fill(); ctx.strokeStyle = "rgba(47,127,209,.6)"; ctx.stroke(); ctx.beginPath(); ctx.ellipse(x - 9, y + 9, 14, 5, -0.6, 0, 7); ctx.fillStyle = "rgba(214,57,47,.28)"; ctx.fill(); ctx.strokeStyle = "rgba(214,57,47,.55)"; ctx.stroke(); ctx.restore(); }
          }
        }
      });
      S.draw.text(c, "clique sur un atome", W - 10, 14, {size:10.5, color:P.grey, align:"right", weight:700});
      /* panneau de l'atome choisi : orbitales */
      var a = m.at[st.sel], h = hyb[st.sel], d0 = deg[st.sel], lp0 = a[3], conj = m.conj && m.conj.indexOf(st.sel) >= 0, py0 = Hm + 4, ph2 = H - py0 - 8;
      S.draw.panel(c, 8, py0, W - 16, ph2, {shadow:false, title:"Orbitales de l'atome " + a[0] + " (n° " + (st.sel + 1) + ")"});
      var hy = py0 + 40, bxs = 18, bw2 = 34, bh2 = 26, nh = h, np2 = 4 - h, col = COL[h];
      var lbls = [], z; for (z = 0; z < nh; z++) lbls.push(z < d0 ? "σ" : "••");
      var pl = []; var picount = pis[st.sel]; for (z = 0; z < np2; z++) pl.push(z < picount ? "π" : (conj && z === 0 ? "••" : ""));
      S.draw.text(c, "2s + 3×2p  →  " + nh + " hybrides " + H_NAMES[h] + (np2 ? " + " + np2 + " p" : ""), bxs, hy - 2, {size:11.5, align:"left", color:col, weight:800});
      var rowY = hy + 12, per = Math.floor((W - 16 - bxs) / (bw2 + 6));
      lbls.forEach(function(t, i){ var bx = bxs + i * (bw2 + 6); ctx.save(); ctx.fillStyle = UC.rgba(col, 0.15); ctx.strokeStyle = col; ctx.lineWidth = 2; S.draw.rrect(c, bx, rowY, bw2, bh2, 6); ctx.fill(); ctx.stroke(); ctx.restore(); S.draw.text(c, t, bx + bw2 / 2, rowY + bh2 / 2 + 0.5, {size:t === "σ" ? 15 : 12, color:col, weight:800}); });
      pl.forEach(function(t, i){ var bx = bxs + (nh + i) * (bw2 + 6) + 6; ctx.save(); ctx.fillStyle = "rgba(192,50,29,.08)"; ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 2; S.draw.rrect(c, bx, rowY, bw2, bh2, 6); ctx.fill(); ctx.stroke(); ctx.restore(); S.draw.text(c, t || "p", bx + bw2 / 2, rowY + bh2 / 2 + 0.5, {size:t === "π" ? 15 : 12, color:"#c0321d", weight:800}); });
      var info = d0 + " voisin" + (d0 > 1 ? "s" : "") + " + " + lp0 + " doublet" + (lp0 > 1 ? "s" : "") + " = " + (d0 + lp0) + (conj ? " → compté sp³, réel sp² (doublet dans la p)" : " → " + H_NAMES[h]);
      S.draw.text(c, info, bxs, rowY + bh2 + 20, {size:11.5, align:"left", color:P.ink, weight:700});
      S.draw.text(c, "σ : hybride en liaison · •• : doublet libre · π : orbitale p", bxs, rowY + bh2 + 38, {size:10, align:"left", color:P.grey, weight:600});
      /* petit schéma des lobes à droite si la place le permet */
      var lx = W - 78, ly = py0 + ph2 - 36, dirs = h === 2 ? [[1, 0], [-1, 0]] : h === 3 ? [[0, -1], [0.87, 0.5], [-0.87, 0.5]] : [[0, -1], [0.9, 0.45], [-0.9, 0.45], [0.25, 0.3]];
      if (!ph){ ly = py0 + ph2 - 52; dirs.forEach(function(v, i){ var L = i === 3 ? 20 : 34; UC.lobe(ctx, lx, ly, Math.atan2(v[1], v[0]), L, 9, col, 0.5); }); UC.ball(ctx, lx, ly, 5, col); }
      ro.set(0, String(sig)); ro.set(1, String(pi));
      ro.set(2, counts[2] + " / " + counts[3] + " / " + counts[4]);
      ro.set(3, exc);
      var note = "σ = " + sig + " ; π = " + pi + " ; orbitales p non hybridées utilisées : " + pi + ".";
      if (ms.value === "benzene") note += " Les 6 C sont sp² : les 3 π (Kekulé) se délocalisent en un nuage π unique au-dessus et au-dessous du cycle.";
      if (ms.value === "acetamide") note += " Le N a 3 voisins et 1 doublet : le comptage donne sp³, mais l'amide est plan et le doublet de N est conjugué avec C=O : on le considère sp².";
      if (ms.value === "acetique") note += " L'oxygène de OH a 2 voisins et 2 doublets (sp³ au comptage) ; l'O de C=O a 1 voisin et 2 doublets (sp²).";
      nt.set(note, ms.value === "acetamide" ? "warn" : "ok");
    });
  }
});

/* ---------- 2. Mésomérie (refonte vague 7, 26/12/2026 : doublets qui se déplacent le long des flèches, puis hybride) ---------- */
(function(){
  /* géométrie : longueurs en unités de liaison, y vers le bas ; angles en degrés (0 = droite, 90 = bas).
     p : doublets mobiles et fixes ; un site par forme limite : ["b", liaison, côté] (doublet π) ou ["a", atome, angle] (doublet non liant) */
  function O(at, bd, ang, s, dbl, n){   /* les trois doublets d'un O terminal : dbl = forme(s) où il est doublement lié */
    var P = [], Q2 = [], M = [], f; for (f = 0; f < n; f++){ var d = dbl === f; P.push(["a", at, d ? ang + 60 * s : ang]); Q2.push(["a", at, d ? ang - 60 * s : ang - 90 * s]); M.push(d ? ["b", bd, s] : ["a", at, ang + 90 * s]); }
    P.h = Q2.h = dbl; return [P, Q2, M]; }   /* h : disposition dans l'hybride (symétrique par rapport à la liaison) */
  function rad(a){ return a * Math.PI / 180; }
  function P2(r, a){ return [r * Math.cos(rad(a)), r * Math.sin(rad(a))]; }
  var R6 = [0, 1, 2, 3, 4, 5].map(function(i){ return P2(1, -90 + 60 * i); });
  var MES = {
    acetate:{nom:"Ion éthanoate CH₃COO⁻", f:"CH₃COO⁻", eq:true, n:2, at:[["CH₃", -1.05, 0], ["C", 0, 0], ["O"].concat(P2(1, -60)), ["O"].concat(P2(1, 60))], b:[[0, 1], [1, 2], [1, 3]],
      p:O(2, 1, -60, -1, 0, 2).concat(O(3, 2, 60, 1, 1, 2)), ch:[[0, 0], [0, 0], [0, -1], [-1, 0]], key:1, lk:"C–O", mes:"les deux liaisons C–O : 127 pm (simple 143, double 120)"},
    nitrate:{nom:"Ion nitrate NO₃⁻", f:"NO₃⁻", eq:true, n:3, at:[["N", 0, 0], ["O"].concat(P2(1, -90)), ["O"].concat(P2(1, 30)), ["O"].concat(P2(1, 150))], b:[[0, 1], [0, 2], [0, 3]],
      p:O(1, 0, -90, 1, 0, 3).concat(O(2, 1, 30, 1, 1, 3), O(3, 2, 150, 1, 2, 3)), ch:[[1, 1, 1], [0, -1, -1], [-1, 0, -1], [-1, -1, 0]], key:0, lk:"N–O", mes:"les trois liaisons N–O ont la même longueur : ≈ 124 pm"},
    carbonate:{nom:"Ion carbonate CO₃²⁻", f:"CO₃²⁻", eq:true, n:3, at:[["C", 0, 0], ["O"].concat(P2(1, -90)), ["O"].concat(P2(1, 30)), ["O"].concat(P2(1, 150))], b:[[0, 1], [0, 2], [0, 3]],
      p:O(1, 0, -90, 1, 0, 3).concat(O(2, 1, 30, 1, 1, 3), O(3, 2, 150, 1, 2, 3)), ch:[[0, 0, 0], [0, -1, -1], [-1, 0, -1], [-1, -1, 0]], key:0, lk:"C–O", mes:"les trois C–O : ≈ 129 pm (simple 143, double 120)"},
    ozone:{nom:"Ozone O₃", f:"O₃", eq:true, n:2, at:[["O"].concat(P2(1, 148.5)), ["O", 0, 0], ["O"].concat(P2(1, 31.5))], b:[[1, 0], [1, 2]],
      p:O(0, 0, 148.5, 1, 0, 2).concat(O(2, 1, 31.5, -1, 1, 2), [[["a", 1, -90], ["a", 1, -90]]]), ch:[[0, -1], [1, 1], [-1, 0]], key:0, lk:"O–O", mes:"les deux liaisons O–O : 128 pm (simple 148, double 121)"},
    benzene:{nom:"Benzène (deux formes de Kekulé)", f:"C₆H₆", eq:true, n:2, ring:true, at:R6.map(function(q){ return ["", q[0], q[1]]; }), b:[[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]],
      p:[[["b", 0, 1], ["b", 1, 1]], [["b", 2, 1], ["b", 3, 1]], [["b", 4, 1], ["b", 5, 1]]], ch:[[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]], key:0, lk:"C–C", mes:"les six liaisons C–C : 139 pm (simple 154, double 134)"},
    enolate:{nom:"Ion énolate CH₂=CH–O⁻", f:"énolate", eq:false, n:2, w:0.65, at:[["CH₂"].concat(P2(1, 148)), ["CH", 0, 0], ["O"].concat(P2(1, 32))], b:[[1, 0], [1, 2]],
      p:O(2, 1, 32, -1, 1, 2).concat([[["b", 0, 1], ["a", 0, 238]]]), ch:[[0, -1], [0, 0], [-1, 0]], key:1, lk:"C–O", lk2:[0, "C–C"]},
    amide:{nom:"Éthanamide CH₃CONH₂", f:"éthanamide", eq:false, n:2, w:0.75, at:[["CH₃", -1.05, 0], ["C", 0, 0], ["O"].concat(P2(1, -60)), ["NH₂"].concat(P2(1, 60))], b:[[0, 1], [1, 2], [1, 3]],
      p:O(2, 1, -60, -1, 0, 2).concat([[["a", 3, 150], ["b", 2, 1]]]), ch:[[0, 0], [0, 0], [0, -1], [0, 1]], key:2, lk:"C–N", lk2:[1, "C–O"]}
  };
  Object.keys(MES).forEach(function(q){ var m = MES[q]; m.ord = m.b.map(function(b, i){ var o = []; for (var f = 0; f < m.n; f++) o.push(1 + m.p.filter(function(p){ return p[f][0] === "b" && p[f][1] === i; }).length); return o; }); });
  var FRAC = {"0.33":"1/3", "0.50":"1/2", "0.67":"2/3"};
  SFA.sim({
    id:"uc-c02-mesomerie", ch:"c02", tag:"Liaison",
    titre:"Mésomérie : structures limites et hybride de résonance",
    resume:"Les doublets se déplacent le long des flèches courbes et donnent les formes limites ; l'hybride, seule espèce réelle, a des liaisons et des charges intermédiaires.",
    but:"Regarde les doublets passer d'une forme limite à l'autre en suivant les flèches courbes, puis l'hybride : liaisons intermédiaires et charges partagées. Tire la molécule à gauche ou à droite pour déplacer toi-même les doublets sur le papier, ou touche une vignette. Pour les espèces non symétriques, règle le poids de la première forme.",
    aRetenir:"L'hybride n'est pas un équilibre entre structures : une seule espèce, dont les ordres de liaison et les charges sont des moyennes pondérées. Poids plus élevé : structure avec le plus de liaisons, octets complets, charges négatives sur l'atome le plus électronégatif, séparation de charges minimale. Les structures limites ne diffèrent que par la place des électrons (jamais des noyaux).",
    piege:"La molécule n'oscille pas d'une forme à l'autre : les flèches courbes sont un outil d'écriture, et la double flèche ↔ n'est pas celle de l'équilibre ⇌. Dans les espèces à structures équivalentes (éthanoate, nitrate, carbonate, benzène, ozone), les poids sont égaux par symétrie. Les poids de l'énolate et de l'amide sont des ordres de grandeur pédagogiques, non des valeurs mesurées.",
    build:function(k, S){
      var D = LABC, Q = NUC, c = k.canvas(600, {studio:true});
      D.adapt(c, function(w){ return w < 420 ? 560 * Q.zf(w) : 600; });
      var sp = k.select("Espèce", Object.keys(MES).map(function(m){ return [m, MES[m].nom]; }), "acetate", function(){ demo.stop(); pickSp(); start(); });
      var w = k.slider("Poids de la 1ʳᵉ forme limite (espèces non symétriques)", 0.05, 0.95, 0.05, 0.65, "", function(){ demo.stop(); show(cur().n); });
      var demo = D.demo(k, function(){ st.di = 0; sp.set(SEQ[0]); pickSp(); start(); });
      k.button("Voir l'hybride", function(){ demo.stop(); show(cur().n); });
      var ro = k.readouts(["Ordres dans l'hybride", "Charges formelles moyennes", "Charge totale"]);
      var nt = k.note("", "");
      /* st.u : position dans la séquence, 0 = forme 1, 1 = forme 2, … n = hybride (de n − 1 à n : passage à l'hybride) */
      var st = {u:0, T:0, t:0, di:0, auto:true, drag:null, goal:null, hyb:false}, G = {}, rt = Q.rt(), SEQ = ["acetate", "carbonate", "benzene", "ozone"];
      function cur(){ return MES[sp.value]; }
      function pickSp(){ var m = cur(); w.el.parentNode.style.display = m.eq ? "none" : ""; if (!m.eq) w.set(m.w); }
      function start(){ st.t = 0; st.u = 0; st.auto = true; st.goal = null; st.hyb = false; }
      function show(v){ st.auto = false; st.goal = v; if (v >= cur().n) st.hyb = true; }
      pickSp();
      /* rythme : 2,2 s pour lire la première forme, 0,9 s pour tracer les flèches et 0,8 s pour les regarder, 1,3 s de déplacement ; l'hybride reste affiché 6 s */
      var FLE = 1.7, MOV = 1.3;
      function hold(i, n){ return i === 0 ? 2.2 : i === n - 1 ? 1.5 : 1.0; }
      Q.pointer(c, function(type, p){
        var hit = -1; if (G.th) G.th.forEach(function(q, i){ if (p.x > q[0] && p.x < q[2] && p.y > q[1] && p.y < q[3]) hit = i; });
        var inS = G.sc && p.y > G.sc[0] && p.y < G.sc[1];
        if (type === "move"){ c.cv.style.cursor = hit >= 0 ? "pointer" : st.drag ? "grabbing" : inS ? "ew-resize" : "default"; return; }
        if (type === "down"){ if (hit >= 0){ demo.stop(); show(hit); } else if (inS){ demo.stop(); st.auto = false; st.goal = null; st.drag = {x:p.x, u:Math.min(st.u, cur().n)}; } }
        else if (type === "drag" && st.drag){ st.u = D.clamp(st.drag.u + (st.drag.x - p.x) * -1 / (c.W * 0.42), 0, cur().n); if (st.u >= cur().n - 0.02) st.hyb = true; render(); }
        else if (type === "up" && st.drag){ st.drag = null; st.goal = Math.round(st.u); }
      });
      function weights(m){ var o = [], i; if (m.eq){ for (i = 0; i < m.n; i++) o.push(1 / m.n); } else o = [w.value, 1 - w.value]; return o; }
      function sg(v, d){ return Math.abs(v) < 0.005 ? "0" : (v < 0 ? "−" : "+") + d; }
      function frac(v){ return FRAC[Math.abs(v).toFixed(2)] || S.fmt(Math.abs(v), 2); }
      /* position (x, y, angle du trait) d'un site */
      function site(m, s, g){ if (s[0] === "b"){ var a = m.at[m.b[s[1]][0]], b = m.at[m.b[s[1]][1]], x1 = g.X(a[1]), y1 = g.Y(a[2]), x2 = g.X(b[1]), y2 = g.Y(b[2]), L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L, ny = (x2 - x1) / L; return {x:(x1 + x2) / 2 + nx * g.o * s[2], y:(y1 + y2) / 2 + ny * g.o * s[2], a:Math.atan2(y2 - y1, x2 - x1), L:L * (m.ring ? 0.62 : 0.46), b:1}; }
        var at = m.at[s[1]], r = g.r + (at[0].length > 1 ? g.r * 0.35 : 0), an = rad(s[2]); return {x:g.X(at[1]) + Math.cos(an) * r, y:g.Y(at[2]) + Math.sin(an) * r, a:an + Math.PI / 2, L:g.r * 0.95, b:0}; }
      function norm(d){ while (d > Math.PI / 2) d -= Math.PI; while (d < -Math.PI / 2) d += Math.PI; return d; }
      /* une structure : f = forme (0…n − 1), v = avancement vers la forme f + 1, hy = part d'hybride, big = scène principale */
      function draw(ctx, m, g, f, v, hy, big, wt, dk){
        var i, B = D.INK, lw = g.lw, f2 = Math.min(m.n - 1, f + 1), PI = "#c8611a";
        /* nuage délocalisé de l'hybride */
        if (hy > 0 && big){ ctx.save(); ctx.globalAlpha = hy; m.b.forEach(function(b, bi){ var o = m.ord[bi].reduce(function(s0, x, j){ return s0 + (x - 1) * wt[j]; }, 0); if (o < 0.02) return; var a = m.at[b[0]], q = m.at[b[1]], x1 = g.X(a[1]), y1 = g.Y(a[2]), x2 = g.X(q[1]), y2 = g.Y(q[2]); ctx.save(); ctx.translate((x1 + x2) / 2, (y1 + y2) / 2); ctx.rotate(Math.atan2(y2 - y1, x2 - x1)); ctx.scale(1, 0.5); var R0 = Math.hypot(x2 - x1, y2 - y1) * 0.78; ctx.fillStyle = D.rad(ctx, 0, 0, 0, R0, [[0, D.rgba("#f0a04b", 0.15 + 0.4 * o)], [1, D.rgba("#f0a04b", 0)]]); ctx.beginPath(); ctx.arc(0, 0, R0, 0, 6.2832); ctx.fill(); ctx.restore(); }); ctx.restore(); }
        /* squelette σ */
        m.b.forEach(function(b){ var a = m.at[b[0]], q = m.at[b[1]], x1 = g.X(a[1]), y1 = g.Y(a[2]), x2 = g.X(q[1]), y2 = g.Y(q[2]), an = Math.atan2(y2 - y1, x2 - x1), ca = Math.cos(an), sa = Math.sin(an), ra = gapOf(ctx, a[0], g, ca, sa), rb = gapOf(ctx, q[0], g, ca, sa); D.line(ctx, [[x1 + ca * ra, y1 + sa * ra], [x2 - ca * rb, y2 - sa * rb]], B, lw); });
        if (m.ring && big) m.at.forEach(function(a){ D.line(ctx, [[g.X(a[1]), g.Y(a[2])], [g.X(a[1] * 1.36), g.Y(a[2] * 1.36)]], B, lw * 0.8); });
        /* trait partiel de l'hybride : pointillé d'autant plus dense que l'ordre est grand */
        if (hy > 0){ ctx.save(); ctx.globalAlpha = hy; if (m.ring){ ctx.strokeStyle = PI; ctx.lineWidth = lw; ctx.setLineDash([lw * 2.4, lw * 1.7]); ctx.beginPath(); ctx.arc(g.X(0), g.Y(0), g.u * 0.62, 0, 6.2832); ctx.stroke(); }
          else m.b.forEach(function(b, bi){ var o = m.ord[bi].reduce(function(s0, x, j){ return s0 + (x - 1) * wt[j]; }, 0); if (o < 0.02) return; var side = 1; m.p.forEach(function(p){ p.forEach(function(s0){ if (s0[0] === "b" && s0[1] === bi) side = s0[2]; }); }); var s1 = site(m, ["b", bi, side], g), h = s1.L / 2 * 1.15; ctx.strokeStyle = PI; ctx.lineWidth = lw; ctx.lineCap = "butt"; ctx.setLineDash([lw * 1.9, lw * (3.1 - 2 * Math.min(1, o))]); ctx.beginPath(); ctx.moveTo(s1.x - Math.cos(s1.a) * h, s1.y - Math.sin(s1.a) * h); ctx.lineTo(s1.x + Math.cos(s1.a) * h, s1.y + Math.sin(s1.a) * h); ctx.stroke(); }); ctx.restore(); }
        /* atomes */
        m.at.forEach(function(a, ai){ if (m.ring){ if (big){ var hx = g.X(a[1] * 1.56), hy2 = g.Y(a[2] * 1.56); Q.T(ctx, "H", hx, hy2, {s:g.fs * 0.72, w:800, c:D.MUT}); } return; }
          var x = g.X(a[1]), y = g.Y(a[2]), col = a[0].charAt(0) === "O" ? "#c8372d" : a[0].charAt(0) === "N" ? "#1a5fa8" : D.INK; Q.T(ctx, a[0], x, y + 1, {s:g.fs, w:800, c:col}); });
        /* doublets : ceux qui bougent en orange */
        m.p.forEach(function(p){ var s0 = p[f], s1 = p[f2], mob = JSON.stringify(p[0]) !== JSON.stringify(p[p.length - 1]) || p.some(function(q){ return q[0] !== p[0][0]; }), real = p.some(function(q){ return q[0] === "b"; });
          var A = site(m, s0, g), B2 = site(m, s1, g), e = D.ease(v), x = D.lerp(A.x, B2.x, e), y = D.lerp(A.y, B2.y, e), da = norm(B2.a - A.a), an = A.a + da * e, L = D.lerp(A.L, B2.L, e), ch = s0[0] !== s1[0] || (s0[0] === "b" && s0[1] !== s1[1]);
          if (!big && g.small && (!real || (m.n === 3 && s0[0] === "a"))) return;
          if (hy > 0 && !real && p.h != null){ var Ch = site(m, p[p.h], g), rx0 = Math.atan2(y - g.Y(m.at[p[p.h][1]][2]), x - g.X(m.at[p[p.h][1]][1])), rx1 = Math.atan2(Ch.y - g.Y(m.at[p[p.h][1]][2]), Ch.x - g.X(m.at[p[p.h][1]][1])), dr = rx1 - rx0; while (dr > Math.PI) dr -= 6.2832; while (dr < -Math.PI) dr += 6.2832; var ra0 = rx0 + dr * hy, rr0 = Math.hypot(Ch.x - g.X(m.at[p[p.h][1]][1]), Ch.y - g.Y(m.at[p[p.h][1]][2])); x = g.X(m.at[p[p.h][1]][1]) + Math.cos(ra0) * rr0; y = g.Y(m.at[p[p.h][1]][2]) + Math.sin(ra0) * rr0; an = ra0 + Math.PI / 2; }
          if (ch && v > 0 && v < 1){ var q = bow(m, g, A, B2, s0, s1), t = e; x = (1 - t) * (1 - t) * A.x + 2 * t * (1 - t) * q[0] + t * t * B2.x; y = (1 - t) * (1 - t) * A.y + 2 * t * (1 - t) * q[1] + t * t * B2.y; }
          var al = 1; if (hy > 0){ al = real ? 1 - hy : 1; if (real && !m.ring){ /* dans l'hybride, le troisième doublet de O est partagé */ } }
          if (al <= 0.01) return; ctx.save(); ctx.globalAlpha = al; var col = real ? PI : D.MUT; if (real && big && ch && v > 0 && v < 1) D.glow(ctx, x, y, L * 0.85, "#f0a04b", 0.7);
          ctx.strokeStyle = col; ctx.lineWidth = real ? lw * 1.12 : lw * 0.9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - Math.cos(an) * L / 2, y - Math.sin(an) * L / 2); ctx.lineTo(x + Math.cos(an) * L / 2, y + Math.sin(an) * L / 2); ctx.stroke(); ctx.restore(); });
        /* charges formelles (cercles), puis leur moyenne dans l'hybride */
        m.at.forEach(function(a, ai){ if (m.ring) return; var q0 = D.lerp(m.ch[ai][f], m.ch[ai][f2], v > 0.5 ? 1 : 0), qh = m.ch[ai].reduce(function(s0, x, j){ return s0 + x * wt[j]; }, 0), x = g.X(a[1]), y = g.Y(a[2]), pos = chPos(m, ai, g, a);
          if (hy < 0.5 && q0 && Math.abs(v - 0.5) > 0.12){ var cc = q0 > 0 ? D.BLUE : D.RED; ctx.save(); ctx.globalAlpha = 1 - hy * 2; ctx.strokeStyle = cc; ctx.fillStyle = "#ffffff"; ctx.lineWidth = Math.max(1.2, lw * 0.5); ctx.beginPath(); ctx.arc(pos[0], pos[1], g.cr, 0, 6.2832); ctx.fill(); ctx.stroke(); var h = g.cr * 0.52; ctx.lineWidth = Math.max(1.4, lw * 0.6); ctx.beginPath(); ctx.moveTo(pos[0] - h, pos[1]); ctx.lineTo(pos[0] + h, pos[1]); if (q0 > 0){ ctx.moveTo(pos[0], pos[1] - h); ctx.lineTo(pos[0], pos[1] + h); } ctx.stroke(); ctx.restore(); }
          if (hy > 0.4 && big && Math.abs(qh) > 0.004){ ctx.save(); ctx.globalAlpha = D.clamp((hy - 0.4) / 0.6, 0, 1); var s = sg(qh, frac(qh)), zq = g.xs ? 14.5 : 16, tw3 = Q.tagW(ctx, s, {s:zq}); Q.tag(ctx, s, pos[4] ? Math.min(pos[2] + tw3 / 2, c.W - 18 - tw3 / 2) : D.clamp(pos[2], 20 + tw3 / 2, c.W - 20 - tw3 / 2), pos[3], {s:zq, c:qh > 0 ? D.BLUE : D.RED}); ctx.restore(); } });
      }
      /* distance entre le centre d'un atome et le début du trait de liaison */
      function gapOf(ctx, s, g, ca, sa){ if (!s) return 0; var rx = Math.max(g.fs * 0.6, Q.tw(ctx, s, g.fs, 800) / 2 + g.fs * 0.2), ry = g.fs * 0.62; return 1 / Math.sqrt(ca * ca / rx / rx + sa * sa / ry / ry); }
      /* place de la charge : dans la direction la plus libre autour de l'atome */
      function chPos(m, ai, g, a){ if (g.small && m.n === 3){ var xv = g.X(a[1]), yv = g.Y(a[2]); return ai === 0 ? [xv + 12.5, yv - 7] : ai === 1 ? [xv + 12, yv - 3] : [xv, yv + 13]; } var ox = a[1], oy = a[2], l = Math.hypot(ox, oy), d = l < 0.01 ? [0.72, -0.72] : [ox / l, oy / l], x = g.X(a[1]), y = g.Y(a[2]);
        if (l < 0.01){ if (m.n === 3) return [x + g.r * 1.15, y - g.r * 0.62, x + g.r * 1.35, y - g.r * 0.95, 1]; if (m.f === "O₃") return [x + g.r * 1.2, y - g.r * 0.95, x, y - g.r * 2.1]; }
        var k0 = g.r * (g.small ? 1.4 : 1.75), tx = x + d[0] * (g.r * 2.6), ty = y + d[1] * (g.r * 2.0); var rt2 = 0; if (Math.abs(d[0]) < 0.3){ tx = x + g.r * 1.55; ty = y - g.r * 0.2; rt2 = 1; } else if (m.f === "O₃" || m.f === "énolate"){ tx = x + d[0] * g.r * 0.4; ty = y + g.r * 2.15; } else if (m.n === 3){ tx = x + d[0] * g.r * 0.2; ty = y + g.r * 1.9; } else { tx = x + g.r * (ai === 3 && m.f === "éthanamide" ? 2.1 : 1.5); ty = y; rt2 = 1; }
        if (m.f === "énolate" && ai === 0) return [x + Math.cos(rad(238)) * g.r * 1.9 + (g.small ? 10 : -g.r * 0.5), y + Math.sin(rad(238)) * g.r * 1.9 - (g.small ? 5 : 0), tx, ty];
        if (m.f === "éthanamide" && ai === 3) return [x + g.r * 1.75, y - g.r * 0.55, tx, ty, rt2];
        return [x + d[0] * k0, y + d[1] * k0, tx, ty, rt2]; }
      /* point de contrôle d'une flèche courbe : bombée vers l'extérieur de la molécule */
      function bow(m, g, A, B, s0, s1){ var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, gx = g.X(0), gy = g.Y(0), k2 = Math.max(L * 0.55, g.r * 1.1);
        if (m.ring){ var sgn = (nx * (gx - mx) + ny * (gy - my)) > 0 ? 1 : -1; return [mx + nx * sgn * k2 * 0.25, my + ny * sgn * k2 * 0.25]; }
        var bs = s0[0] === "b" ? s0 : s1, as = s0[0] === "a" ? s0 : s1, a = m.at[m.b[bs[1]][0]], b = m.at[m.b[bs[1]][1]], ax = g.X(a[1]), ay = g.Y(a[2]), bx = g.X(b[1]), by = g.Y(b[2]), LL = Math.hypot(bx - ax, by - ay), px = -(by - ay) / LL * bs[2], py = (bx - ax) / LL * bs[2];
        return [mx + px * k2, my + py * k2]; }
      function curly(ctx, A, q, B, u, col, lw){ var P = [], i, n = 30, e = Math.max(0.02, u); for (i = 0; i <= n; i++){ var t = e * i / n; P.push([(1 - t) * (1 - t) * A.x + 2 * t * (1 - t) * q[0] + t * t * B.x, (1 - t) * (1 - t) * A.y + 2 * t * (1 - t) * q[1] + t * t * B.y]); }
        var pe = P[n], pd = P[n - 4], an = Math.atan2(pe[1] - pd[1], pe[0] - pd[0]), hs = 11; D.line(ctx, P.slice(0, n - 1), col, lw); ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(pe[0] + Math.cos(an) * 3, pe[1] + Math.sin(an) * 3); ctx.lineTo(pe[0] - Math.cos(an - 0.45) * hs, pe[1] - Math.sin(an - 0.45) * hs); ctx.lineTo(pe[0] - Math.cos(an + 0.45) * hs, pe[1] - Math.sin(an + 0.45) * hs); ctx.closePath(); ctx.fill(); ctx.restore(); }
      /* cadrage d'une espèce dans un rectangle */
      function frame(m, x, y, wd, h, pad, big, mx){ var a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; m.at.forEach(function(a){ var z = m.ring && big ? 1.56 : 1; a0 = Math.min(a0, a[1] * z); a1 = Math.max(a1, a[1] * z); b0 = Math.min(b0, a[2] * z); b1 = Math.max(b1, a[2] * z); });
        var u = Math.min((wd - pad[0] * 2) / Math.max(0.6, a1 - a0), (h - pad[1] * 2) / Math.max(0.6, b1 - b0), mx || 1e9), cx = x + wd / 2 - (a0 + a1) / 2 * u, cy = y + h / 2 - (b0 + b1) / 2 * u; return {u:u, X:function(v){ return cx + v * u; }, Y:function(v){ return cy + v * u; }}; }
      function render(){ Q.fit(c, paint); }
      function paint(){
        var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, xs = W < 350, dk = D.dk(ctx), m = cur(), wt = weights(m), i, n = m.n;
        /* de la séquence à l'état : forme f, avancement v, hybride hy */
        var u = st.u, hy = D.ease(D.clamp(u - (n - 1), 0, 1)), f = Math.min(n - 1, Math.floor(u + 1e-9)), v = u < n - 1 ? u - f : 0, arrows = st.auto && st.arr != null ? st.arr : v > 0 && v < 1 ? 1 : 0, isH = hy > 0.6;
        c.clear(); D.bg(ctx, W, H, 24);
        /* ---- en-tête ---- */
        var ordk = m.ord[m.key].reduce(function(s0, x, j){ return s0 + x * wt[j]; }, 0), hh = 74, big, small, col = D.INK, seen = st.hyb;
        function ordT(o){ return S.fmt(o, 2); }
        if (isH){ big = m.f + " hybride : ordre " + m.lk + " = " + (n === 3 ? "4/3 ≈ " : "") + ordT(ordk); col = D.BLUE; small = m.eq ? (xs ? m.mes.replace(" ont la même longueur", " égales").replace(/^les (deux|six) liaisons /, "").replace(/^les trois /, "") : m.mes) : "ordre " + m.lk2[1] + " = " + ordT(m.ord[m.lk2[0]].reduce(function(s0, x, j){ return s0 + x * wt[j]; }, 0)) + " ; poids " + S.fmt(wt[0], 2) + " et " + S.fmt(wt[1], 2); }
        else { big = m.f + " : forme limite " + (v > 0.5 ? f + 2 : f + 1) + " sur " + n; small = arrows > 0 && v < 1 ? mob ? "flèches courbes : trajets des doublets" : "les flèches courbes montrent où vont les doublets" : m.eq ? (mob ? "" : n + " ") + "formes équivalentes : " + (xs ? "les électrons bougent" : "seuls les électrons " + (mob ? "bougent" : "changent de place")) : "poids " + S.fmt(wt[v > 0.5 ? f + 1 : f], 2) + " : seuls les électrons " + (xs ? "bougent" : "changent de place"); }
        Q.head(ctx, W, hh, big, small, {c:col, bs:mob ? 21 : 25});
        /* ---- scène ---- */
        var sy = 10 + hh + 8, thh = mob ? 124 : 136, sh = H - sy - 8 - thh - 10; G.sc = [sy, sy + sh]; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.96)"});
        var pd = m.ring ? [30, 26, 46] : n === 3 ? [mob ? 62 : 86, mob ? 56 : 64, 94] : m.f === "O₃" || m.f === "énolate" ? [mob ? 50 : 66, 62, 92] : [mob ? 58 : 84, mob ? 50 : 54, mob ? 80 : 90], g = frame(m, 10 - (sp.value === "acetate" ? 12 : sp.value === "amide" ? 24 : 0), sy + pd[1], W - 20, sh - pd[1] - pd[2], [pd[0], 0], true, n === 2 && m.at.length === 3 ? 165 : 135);
        if (xs && !m.ring && n === 2 && m.at.length === 4) g = frame(m, 46 + 0.775 * 110 - (W - 20) / 2, sy + pd[1], W - 20, sh - pd[1] - pd[2], [0, 0], true, 110);
        g.xs = xs; g.fs = mob ? 26 : 30; g.r = g.fs * 0.86; g.o = m.ring ? 11 : 9; g.lw = mob ? 3.4 : 3.8; g.cr = mob ? 8.5 : 9.5;
        draw(ctx, m, g, f, v, hy, true, wt, dk);
        Q.T(ctx, m.nom.replace(/ \(.*| \S*[₀-₉⁺⁻=–].*$/, "").replace(/^./, function(q){ return q.toLowerCase(); }), 24, sy + 18, {s:mob ? 14 : 15.5, w:800, a:"left"});
        /* flèches courbes vers la forme suivante */
        if (arrows > 0 && f < n - 1 && hy === 0){ ctx.save(); ctx.globalAlpha = v > 0 ? D.clamp((1 - v) * 3, 0, 1) : 1; m.p.forEach(function(p){ var s0 = p[f], s1 = p[f + 1]; if (s0[0] === s1[0] && (s0[0] === "a" || s0[1] === s1[1])) return; var A = site(m, s0, g), B = site(m, s1, g), q = bow(m, g, A, B, s0, s1); curly(ctx, A, q, B, D.ease(D.clamp(arrows, 0, 1)), D.RED, 2.8); }); ctx.restore(); }
        /* ordres de liaison de l'hybride */
        if (hy > 0.4){ ctx.save(); ctx.globalAlpha = D.clamp((hy - 0.4) / 0.6, 0, 1); if (m.ring) Q.tag(ctx, "ordre 1,5", g.X(0), g.Y(0), {s:17, c:"#a34a0c"}); else m.b.forEach(function(b, bi){ var o = m.ord[bi].reduce(function(s0, x, j){ return s0 + x * wt[j]; }, 0); var side = -1; m.p.forEach(function(p){ p.forEach(function(s0){ if (s0[0] === "b" && s0[1] === bi) side = -s0[2]; }); }); if (Math.abs(o - 1) < 0.005) return; var a = m.at[b[0]], q = m.at[b[1]], x1 = g.X(a[1]), y1 = g.Y(a[2]), x2 = g.X(q[1]), y2 = g.Y(q[2]), L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L * side, ny = (x2 - x1) / L * side, tw = Q.tw(ctx, ordT(o), 16, 800); Q.T(ctx, ordT(o), (x1 + x2) / 2 + nx * (12 + Math.abs(nx) * tw / 2 + Math.abs(ny) * 6), (y1 + y2) / 2 + ny * (12 + Math.abs(ny) * 8), {s:16, w:800, c:"#a34a0c", halo:Q.HAL, hw:4}); }); ctx.restore(); }
        var cap = isH ? "la seule espèce réelle : elle n'oscille pas" : v > 0 && v < 1 ? mob ? "sur le papier, on déplace les doublets" : "sur le papier, on déplace les doublets ; les noyaux restent en place" : "traits orange : doublets qui changent de place", cs = mob ? 13 : 14; while (cs > 11 && Q.tw(ctx, cap, cs, 800) > W - 48) cs -= 0.5; Q.T(ctx, cap, W / 2, sy + sh - 14, {s:cs, w:800, c:isH ? D.GREEN : D.MUT});
        /* ---- vignettes : formes limites et hybride ---- */
        var ty = sy + sh + 8; D.card(ctx, 10, ty, W - 20, thh); G.th = []; var ng = n + 1, gap = xs && n === 3 ? 15 : mob ? 16 : 24, cw = (W - 20 - 16 - gap * n) / ng, cur2 = isH ? n : v > 0.5 ? f + 1 : f;
        for (i = 0; i < ng; i++){ var x0 = 18 + i * (cw + gap), y0 = ty + 8, h0 = thh - 16, on = cur2 === i, known = i < n ? (seen || i <= Math.floor(u + 0.5)) : seen; G.th.push([x0, y0, x0 + cw, y0 + h0]);
          ctx.save(); D.rr(ctx, x0, y0, cw, h0, 8); ctx.fillStyle = on ? "#eaf1fa" : "#f7f9fb"; ctx.fill(); ctx.strokeStyle = on ? D.BLUE : "#e1e6ed"; ctx.lineWidth = on ? 2 : 1; ctx.stroke(); ctx.restore();
          var g2 = frame(m, x0, y0 + 2, cw, h0 - 24, m.ring ? [9, 9] : m.n === 3 ? [cw < 90 ? 10 : 24, cw < 90 ? 19 : 20] : [cw < 90 ? 21 : cw < 110 ? 27 : 26, 22], false, 40);
          g2.fs = cw < 90 && n === 3 ? 13 : 12; g2.r = 10; g2.o = m.ring ? 5 : 4; g2.lw = 1.7; g2.cr = 4.5; g2.small = cw < 90;   /* petites vignettes : sans les doublets fixes, avec les charges */
          if (known){ var lab2 = m.at.map(function(a){ return a[0]; }); draw(ctx, m, g2, Math.min(i, n - 1), 0, i === n ? 1 : 0, false, wt, dk); }
          else Q.T(ctx, "?", x0 + cw / 2, y0 + (h0 - 22) / 2, {s:22, w:800, c:"#b4bfcc"});
          var tl = i < n ? (m.eq ? "forme " + (i + 1) : "poids " + S.fmt(wt[i], 2)) : "hybride", ts = 13; while (ts > 11 && Q.tw(ctx, tl, ts, 800) > cw - 4) ts -= 0.5; Q.T(ctx, tl, x0 + cw / 2, y0 + h0 - 11, {s:ts, w:800, c:on ? D.BLUE : D.MUT});
          if (i === n - 1) D.line(ctx, [[x0 + cw + gap / 2, y0 + 10], [x0 + cw + gap / 2, y0 + h0 - 10]], "#b4bfcc", 1.4, [4, 4]); if (i < n - 1) Q.T(ctx, "↔", x0 + cw + gap / 2, y0 + h0 / 2 - 8, {s:xs && n === 3 ? 12 : mob ? 13 : 18, w:800, c:D.INK}); }
        /* ---- lectures ---- */
        var chg = m.ch.map(function(a){ return a.reduce(function(s0, x, j){ return s0 + x * wt[j]; }, 0); }), tot = Math.round(chg.reduce(function(a, b){ return a + b; }, 0));
        if (seen){ var vb = []; m.b.forEach(function(b, bi){ if (m.ord[bi].some(function(o){ return o !== m.ord[bi][0]; })) vb.push([m.at[b[0]][0] || "C", m.at[b[1]][0] || "C", m.ord[bi].reduce(function(s0, x, j){ return s0 + x * wt[j]; }, 0)]); });
          ro.set(0, m.eq ? m.lk + " : " + ordT(ordk) + (n === 3 ? " (4/3)" : "") : vb.map(function(q){ return q[0].charAt(0) + "–" + q[1].charAt(0) + " " + ordT(q[2]); }).join(" · "));
          ro.set(1, m.ring ? "aucune" : m.at.map(function(a, ai){ return [a[0].charAt(0), chg[ai]]; }).filter(function(q){ return Math.abs(q[1]) > 0.004; }).filter(function(q, qi, arr){ return arr.findIndex(function(z){ return z[0] === q[0] && Math.abs(z[1] - q[1]) < 1e-6; }) === qi; }).map(function(q){ return q[0] + (m.f === "O₃" ? (q[1] > 0 ? " central" : " terminal") : "") + " " + sg(q[1], frac(q[1])); }).join(" · "));
          nt.set((m.eq ? "Formes équivalentes : poids égaux par symétrie. " + (n === 3 ? "Ordre = (2 + 1 + 1)/3 = 4/3 ≈ 1,33." : "Ordre = (2 + 1)/2 = 1,5.") + " Les liaisons concernées par la mésomérie ne sont ni simples ni doubles." : (sp.value === "amide" ? "C–N a un caractère de double liaison partiel (ordre " + ordT(ordk) + ") : c'est pourquoi le groupe amide est plan et tourne difficilement autour de C–N." : "La charge négative est partagée entre O et C ; dans l'ion réel, la forme qui la porte sur O, plus électronégatif, pèse davantage.") + (wt[0] < 0.5 ? " Réglage peu réaliste : la forme 1, la plus stable, doit peser le plus." : " Déplace le curseur : l'hybride ressemble plus à la forme de plus grand poids.")) + " La somme des charges ne change pas.", "ok"); }
        else { ro.set(0, "…"); ro.set(1, "…"); nt.set("Une forme limite n'existe pas seule : c'est une façon d'écrire la molécule. Suis les traits orange, ce sont les doublets qui changent de place.", ""); }
        ro.set(2, tot === 0 ? "0" : (tot < 0 ? "−" : "+") + Math.abs(tot));
      }
      k.draw(render);
      var lp = k.loop(function(){ var dt = rt(), m = cur(), n = m.n; st.T += dt;
        if (st.auto){ st.t += dt; var i = 0, r = st.t; while (i < n - 1 && r >= hold(i, n) + FLE + MOV){ r -= hold(i, n) + FLE + MOV; i++; } st.arr = null;
          if (i < n - 1){ st.u = i + D.clamp((r - hold(i, n) - FLE) / MOV, 0, 0.9999); st.arr = D.clamp((r - hold(i, n)) / (FLE - 0.8), 0, 1); }
          else { var r2 = r - hold(n - 1, n); st.u = n - 1 + D.clamp(r2 / 1.2, 0, 1); if (r2 > 0.9) st.hyb = true; if (r2 > 7.2){ if (demo.on){ st.di = (st.di + 1) % SEQ.length; sp.set(SEQ[st.di]); pickSp(); start(); } } } }
        else { st.arr = null; if (st.goal != null && !st.drag){ var d = st.goal - st.u, stp = dt / 1.1; if (Math.abs(d) <= stp){ st.u = st.goal; st.goal = null; } else st.u += (d > 0 ? stp : -stp); } }
        render(); });
      lp.play();
    }
  });
})();

/* ---------- 3. Ordre, longueur, énergie de liaison (refonte vague 7, 26/12/2026 : molécules à l'échelle, mesurées puis rompues) ---------- */
(function(){
  /* valeurs moyennes de tables : [ordre, longueur (pm), énergie (kJ/mol), molécule, formule] */
  var BD = {
    CC:{a:"C", b:"C", v:[[1,154,347,"éthane","H₃C–CH₃"],[2,134,614,"éthène","H₂C=CH₂"],[3,120,839,"éthyne","HC≡CH"]]},
    CN:{a:"C", b:"N", v:[[1,147,305,"méthylamine","H₃C–NH₂"],[2,127,615,"méthanimine","H₂C=NH"],[3,116,891,"cyanure d'hydrogène","HC≡N"]]},
    CO:{a:"C", b:"O", v:[[1,143,358,"méthanol","H₃C–OH"],[2,120,745,"méthanal","H₂C=O"],[3,113,1072,"monoxyde de carbone","CO"]]},
    NN:{a:"N", b:"N", v:[[1,145,160,"hydrazine","H₂N–NH₂"],[2,125,418,"diazène","HN=NH"],[3,110,945,"diazote","N≡N"]]},
    OO:{a:"O", b:"O", v:[[1,148,146,"peroxyde d'hydrogène","HO–OH"],[2,121,498,"dioxygène","O=O"]]}
  };
  var SY = {1:"–", 2:"=", 3:"≡"}, NOMO = {1:"simple", 2:"double", 3:"triple"};
  /* atomes H : [côté (0 gauche, 1 droite), angle avec la liaison (°), distance (pm), azimut (°)] */
  var HY = {
    CC1:[[0,111,109,0],[0,111,109,120],[0,111,109,240],[1,111,109,60],[1,111,109,180],[1,111,109,300]], CC2:[[0,121.5,109,0],[0,121.5,109,180],[1,121.5,109,0],[1,121.5,109,180]], CC3:[[0,180,106,0],[1,180,106,0]],
    CN1:[[0,110,109,0],[0,110,109,120],[0,110,109,240],[1,111,101,60],[1,111,101,180]], CN2:[[0,120,109,0],[0,120,109,180],[1,110,102,0]], CN3:[[0,180,107,0]],
    CO1:[[0,110,109,0],[0,110,109,120],[0,110,109,240],[1,108,96,180]], CO2:[[0,121.8,111,0],[0,121.8,111,180]], CO3:[],
    NN1:[[0,109,102,-55],[0,109,102,55],[1,109,102,35],[1,109,102,145]], NN2:[[0,107,103,0],[1,107,103,180]], NN3:[],
    OO1:[[0,99,97,0],[1,99,97,112]], OO2:[]
  };
  var COLS = {CC:"#33415a", CN:"#0f7a5c", CO:"#c8372d", NN:"#1a5fa8", OO:"#c26a0c"};
  SFA.sim({
    id:"uc-c02-ordre-longueur-energie", ch:"c02", tag:"Liaison",
    titre:"Ordre de liaison, longueur et énergie",
    resume:"Des molécules réelles à l'échelle : on mesure la liaison, puis on tire jusqu'à la rompre. Pour un même couple d'atomes, plus l'ordre augmente, plus la liaison est courte et forte.",
    but:"Regarde la liaison C–C passer de simple à double puis à triple : elle raccourcit sur la règle et il faut plus d'énergie pour la rompre. Tire l'atome de droite pour rompre la liaison toi-même, fais rouler la molécule en glissant ailleurs, ou touche un point du graphe. Compare ensuite les autres couples d'atomes. L'étirement est schématique.",
    aRetenir:"Pour un même couple d'atomes : ordre ↑ ⇒ longueur ↓ et énergie ↑. Pour C–C, la double liaison (614 kJ/mol) vaut moins de 2 fois la simple (347 kJ/mol) : la liaison π (recouvrement latéral) ajoute environ 270 kJ/mol, moins que la σ (recouvrement axial). C'est pourquoi les alcènes réagissent par addition, en ouvrant la π.",
    piege:"Ce sont des valeurs moyennes de tables, sauf pour N≡N, O=O et C≡O : ce sont alors celles des molécules N₂, O₂ et CO. L'énergie exacte dépend de la molécule, parfois de près de 50 % (HO–OH : 214 kJ/mol, contre 146 en moyenne pour O–O). Ne généralise pas « π plus faible que σ » à tous les couples : N–N et O–O simples sont affaiblies par la répulsion des doublets non liants voisins, et la deuxième liaison y ajoute plus que la première. L'énergie de liaison est celle qu'il faut fournir pour rompre la liaison entière en phase gazeuse, en kJ par mole de liaisons.",
    build:function(k, S){
      var D = LABC, Q = NUC, M3 = MOL3, c = k.canvas(620, {studio:true});
      D.adapt(c, function(w){ return w < 420 ? 600 * Q.zf(w) : 620; });
      var ps = k.select("Couple d'atomes", Object.keys(BD).map(function(b){ return [b, BD[b].a + "–" + BD[b].b]; }), "CC", function(){ demo.stop(); go(true); });
      var od = k.seg("Ordre de liaison", [[1,"simple"],[2,"double"],[3,"triple"]], 1, function(){ demo.stop(); go(); });
      var demo = D.demo(k, function(){ st.done = {}; st.di = 0; st.L = null; play(0); });
      k.button("Mesurer et rompre", function(){ demo.stop(); go(); });
      k.button("Tout placer", function(){ demo.stop(); Object.keys(BD).forEach(function(b){ BD[b].v.forEach(function(v){ st.done[b + v[0]] = 1; }); }); st.t = 9; });
      var ro = k.readouts(["Longueur", "Énergie de liaison", "Gain par rapport à l'ordre précédent", "E / E(simple)"]);
      var nt = k.note("", "");
      var st = {t:-0.9, T:0, di:0, done:{}, L:null, roll:0.5, drag:null, pull:0, broke:false}, G = {}, rt = Q.rt();
      var SEQ = [["CC",1],["CC",2],["CC",3],["NN",1],["NN",2],["NN",3],["CO",1],["CO",2],["CO",3]];
      function val(p, o){ return BD[p].v.filter(function(v){ return v[0] === o; })[0]; }
      function cur(){ return val(ps.value, +od.value); }
      function go(newPair){ st.t = 0; st.pull = 0; st.broke = false; st.drag = null; if (newPair) st.L = null; }
      function play(i){ var np = ps.value !== SEQ[i][0]; ps.set(SEQ[i][0]); od.set(SEQ[i][1]); go(np); if (np || !i) st.t = -0.9; }   /* premier de chaque couple : 2 s pour lire avant la mesure */
      /* étapes (s) : 0–1 la liaison prend sa longueur · 1,1–2 mesure · 3–4,6 on tire · 4,6 rupture · résultat gardé 2,5 s, et 5 s pour le dernier ordre du couple */
      var T1 = 2.1, P0 = 3.0, P1 = 4.6;
      Q.pointer(c, function(type, p){
        var a = G.b, onA = a && Math.hypot(p.x - a[0], p.y - a[1]) < a[2] + 14, inS = G.sc && p.y > G.sc[0] && p.y < G.sc[1], hit = null, bd = 20;
        if (G.pts) G.pts.forEach(function(q){ var d = Math.hypot(q[0] - p.x, q[1] - p.y); if (d < bd){ bd = d; hit = q; } });
        if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : onA ? "ew-resize" : hit ? "pointer" : inS ? "grab" : "default"; return; }
        if (type === "down"){ if (hit){ demo.stop(); var np = ps.value !== hit[2]; ps.set(hit[2]); od.set(hit[3]); go(np); }
          else if (onA && cur()){ demo.stop(); st.t = Math.max(T1 + 0.01, Math.min(st.t, P0 - 0.01)); st.broke = false; st.pull = 0; st.drag = {k:"p", x:p.x}; }
          else if (inS){ demo.stop(); st.drag = {k:"r", y:p.y}; } }
        else if (type === "drag" && st.drag){ if (st.drag.k === "r"){ st.roll += (p.y - st.drag.y) * 0.014; st.drag.y = p.y; } else if (!st.broke){ st.pull = D.clamp((p.x - st.drag.x) / 62, 0, 1); if (st.pull >= 1){ st.broke = true; st.t = P1; snap(); } } render(); }
        else if (type === "up"){ st.drag = null; }
      });
      function snap(){ st.done[ps.value + od.value] = 1; }
      function render(){ Q.fit(c, paint); }
      function paint(){
        var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, xs = W < 350, dk = D.dk(ctx), key = ps.value, o = +od.value, bd = BD[key], v = cur(), col = COLS[key], t = st.t, i, bsy = bd.a + SY[o] + bd.b;
        c.clear(); D.bg(ctx, W, H, 24);
        var hh = 74, sy = 10 + hh + 8, gh = mob ? 200 : 210, sh = H - sy - 8 - gh - 10; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.95)"}); G.sc = [sy, sy + sh];
        var hand = st.drag && st.drag.k === "p" || (!demo.on && st.pull > 0), u = v ? (hand && !st.broke ? st.pull : D.clamp((t - P0) / (P1 - P0), 0, 1)) : 0, broke = v && t >= P1, meas = v && t >= T1, since = t - P1, prev = v && val(key, o - 1), s1 = val(key, 1);
        /* ---- en-tête ---- */
        var big = !v ? bsy + " : pas dans les tables" : bsy + " : " + (meas ? v[1] + " pm" : "… pm") + (broke ? " · " + Q.fx(v[2], 0) + " kJ/mol" : ""), small;
        small = !v ? (mob ? "pas de valeur pour une liaison triple O≡O" : "pas de molécule neutre courante avec une liaison triple O≡O") : !meas ? v[3] + " " + (v[3] === "monoxyde de carbone" ? "" : v[4] + " ") + ": liaison " + NOMO[o] : !broke ? (mob ? "longueur entre les deux noyaux ; puis on tire" : "longueur mesurée entre les deux noyaux ; on tire pour rompre") : prev && mob ? NOMO[o - 1] + " → " + NOMO[o] + " : −" + (prev[1] - v[1]) + " pm, +" + (v[2] - prev[2]) + " kJ/mol" : prev ? "par rapport à la " + NOMO[o - 1] + " : " + (prev[1] - v[1]) + " pm de moins, " + (v[2] - prev[2]) + " kJ/mol de plus" : "liaison simple (σ) : le point de comparaison";
        Q.head(ctx, W, hh, big, small, {c:broke ? D.BLUE : D.INK});
        /* ---- scène : la molécule à l'échelle, posée au-dessus de la règle ---- */
        /* étendue de chaque molécule du couple (pm), à gauche et à droite des noyaux : place pour les flèches de traction au-delà des H */
        function side(b, q, g){ return (HY[b + q] || []).reduce(function(m9, h){ return h[0] === g ? Math.max(m9, -h[2] * Math.cos(h[1] * Math.PI / 180) + 23) : m9; }, M3.RAD[g ? BD[b].b : BD[b].a] * 90); }
        var ar = mob ? 26 : 42, exL = 0, exR = 0; bd.v.forEach(function(q){ exL = Math.max(exL, side(key, q[0], 0)); exR = Math.max(exR, q[1] + 26 + side(key, q[0], 1)); });
        var wS = W - 28 - 2 * ar, px = Math.min((sh - 96) / 244, wS / (exL + exR)), xA = 14 + ar + exL * px + (wS - (exL + exR) * px) / 2, cy = sy + 36 + 118 * px, ry = sy + sh - 46;
        if (!v){ Q.T(ctx, "O≡O", W / 2, cy - 10, {s:46, w:800, c:"#c3ccd8"}); Q.T(ctx, "choisis simple (H₂O₂) ou double (O₂)", W / 2, cy + 40, {s:15, w:700, c:D.MUT}); }
        /* règle graduée en pm, zéro sous le noyau de gauche */
        var rw = 190 * px, x0r = xA - 12, rh = mob ? 34 : 36; D.shadow(ctx, xA + rw / 2, ry + rh + 3, rw * 0.56, 5, 0.18);
        if (dk) D.raw(ctx, function(){ D.rr(ctx, x0r, ry, rw + 30, rh, 4); ctx.fillStyle = D.lin(ctx, 0, ry, 0, ry + rh, [[0, "#3a4a63"], [1, "#26334a"]]); ctx.fill(); ctx.strokeStyle = "rgba(170,195,235,.45)"; ctx.lineWidth = 1; ctx.stroke(); }); else { D.rr(ctx, x0r, ry, rw + 30, rh, 4); ctx.fillStyle = D.lin(ctx, 0, ry, 0, ry + rh, [[0, "#fbfcfd"], [0.5, "#e9edf2"], [1, "#d3dae3"]]); ctx.fill(); ctx.strokeStyle = "rgba(70,85,105,.5)"; ctx.lineWidth = 1; ctx.stroke(); }
        for (i = 0; i <= 180; i += 10){ var xt = xA + i * px, lh = i % 40 === 0 ? 11 : 7; ctx.strokeStyle = dk ? "#c9d6ea" : "#4b5a6d"; ctx.lineWidth = i % 40 === 0 ? 1.5 : 1.1; ctx.beginPath(); ctx.moveTo(xt, ry + 0.5); ctx.lineTo(xt, ry + lh); ctx.stroke(); if (i % 40 === 0) Q.T(ctx, String(i), xt, ry + 22, {s:mob ? 12 : 13, w:800, c:D.INK}); } Q.T(ctx, "pm", Math.max(xA + 189 * px, xA + 160 * px + 24), ry + 22, {s:12.5, w:800, c:D.MUT});
        /* repères laissés par les ordres déjà mesurés de ce couple */
        bd.v.forEach(function(q){ if (!v || q === v || !st.done[key + q[0]]) return; var xq = xA + q[1] * px; D.line(ctx, [[xq, ry - 9], [xq, ry + 13]], D.rgba("#5f6b7a", 0.85), 1.8, [3, 2]); });
        if (v){
          var L = st.L == null ? v[1] : st.L, str = broke ? 30 + 26 * D.ease(D.clamp(since / 0.6, 0, 1)) : 26 * u * u, shk = u > 0 && !broke ? Math.sin(st.T * 60) * 1.1 * u : 0, rx9 = side(key, o, 1), lx9 = side(key, o, 0), out = 1; str = Math.min(str, (W - 16 - xA) / px - L - rx9);
          var r100 = 0.01, AT = [{el:bd.a, p:[0, 0, 0], a:out}, {el:bd.b, p:[(L + str + shk) * r100, 0, 0], a:out}], BO = [];
          (HY[key + o] || []).forEach(function(h){ var th = h[1] * Math.PI / 180, az = h[3] * Math.PI / 180, dx = h[2] * Math.cos(th), pr = h[2] * Math.sin(th), base = h[0] ? L + str + shk : 0; AT.push({el:"H", p:[(h[0] ? base - dx : dx) * r100, pr * Math.cos(az) * r100, pr * Math.sin(az) * r100], a:out}); BO.push({i:h[0], j:AT.length - 1, o:1, a:out}); });
          var vw = {a:0, b:st.roll}, sc = px * 100, night = dk;
          /* liaison : 1, 2 ou 3 traits qui s'affinent en s'étirant, puis cassent */
          var xb = xA + (L + str + shk) * px, w0 = Math.max(4, sc * 0.085), gap = sc * 0.135; G.b = [xb, cy, M3.RAD[bd.b] * sc * 0.9]; D.shadow(ctx, (xA + xb) / 2, ry - 2, (xb - xA) * 0.6, 5, 0.12);
          if (!broke){ for (i = 0; i < o; i++){ var oy = (i - (o - 1) / 2) * gap, lw = w0 * (1 - 0.55 * u), cB = i === 0 && o > 1 || o === 1 ? "#7d8796" : "#c8611a"; if (o === 3 && i === 1) cB = "#7d8796"; if (o === 3 && i !== 1) cB = "#c8611a"; var ap = st.t < 0.9 && i === o - 1 && o > 1 ? D.ease(D.clamp((st.t - 0.1) / 0.7, 0, 1)) : 1; ctx.save(); ctx.globalAlpha = ap; D.line(ctx, [[xA, cy + oy], [xb, cy + oy]], "rgba(40,48,60,.55)", lw + 1.8); D.line(ctx, [[xA, cy + oy], [xb, cy + oy]], cB, lw); ctx.restore(); } }
          else if (since < 0.5){ var mx = (xA + xb) / 2, fa = 1 - since / 0.5; D.glow(ctx, mx, cy, 46, Q.AM, 0.8 * fa); ctx.save(); ctx.globalAlpha = fa; ctx.strokeStyle = Q.AM; ctx.lineWidth = 2.6; for (i = 0; i < 8; i++){ var an = i * 0.7854 + 0.3, r0 = 10 + since * 40; ctx.beginPath(); ctx.moveTo(mx + Math.cos(an) * r0, cy + Math.sin(an) * r0); ctx.lineTo(mx + Math.cos(an) * (r0 + 11), cy + Math.sin(an) * (r0 + 11)); ctx.stroke(); } ctx.restore(); }
          D.raw(ctx, function(){ M3.draw(ctx, AT, BO, vw, {sc:sc, cx:xA, cy:cy, night:night}); });
          D.raw(ctx, function(){ [[xA, bd.a], [xb, bd.b]].forEach(function(q){ ctx.save(); ctx.globalAlpha = out; Q.T(ctx, q[1], q[0], cy + 1, {s:Math.round(sc * 0.23), w:800, c:"#ffffff"}); ctx.restore(); }); });
          /* mesure : traits de rappel des noyaux jusqu'à la règle, cote qui s'allonge */
          var me = D.ease(D.clamp((t - 1.05) / 0.9, 0, 1)), ms = 1 - D.clamp(u * 6, 0, 1); if (me > 0 && ms > 0 && !broke){ var xe = xA + L * px * me; ctx.save(); ctx.globalAlpha = ms; D.line(ctx, [[xA, cy], [xA, ry + 12]], D.RED, 1.6, [4, 3]); if (me >= 1) D.line(ctx, [[xb, cy], [xb, ry + 12]], D.RED, 1.6, [4, 3]); D.line(ctx, [[xA, ry - 11], [xe, ry - 11]], D.RED, 3); if (me >= 1) Q.tag(ctx, v[1] + " pm", (xA + xb) / 2, ry - 14, {s:17, c:D.RED}); ctx.restore(); }
          if (meas && (u > 0.15 || broke)){ var xq = xA + v[1] * px; D.line(ctx, [[xq, ry - 9], [xq, ry + 13]], D.RED, 2.6); }
          /* on tire : deux flèches qui grandissent */
          if (u > 0.02 && !broke){ var al = ar * (0.55 + 0.4 * u), r1 = rx9 * px + 5, r2 = lx9 * px + 5, ay = cy; D.arrow(ctx, xb + r1, ay, Math.min(W - 13, xb + r1 + al), ay, D.ORANGE, mob ? 4 : 5, mob ? 11 : 14); D.arrow(ctx, xA - r2, ay, Math.max(13, xA - r2 - al), ay, D.ORANGE, mob ? 4 : 5, mob ? 11 : 14); }
          if (broke) Q.T(ctx, "liaison rompue", (xA + xb) / 2, cy - sc * 0.62 > sy + 30 ? cy - sc * 0.52 : sy + 34, {s:15, w:800, c:D.RED, halo:Q.HAL});
          Q.T(ctx, v[3], 24, sy + 17, {s:15, w:800, a:"left", halo:Q.HAL, hw:4}); var tr9 = u > 0 && !broke ? "étirement schématique" : "liaison " + NOMO[o]; if (Q.tw(ctx, v[3], 15, 800) + Q.tw(ctx, tr9, 14, 800) < W - 64) Q.T(ctx, tr9, W - 24, sy + 17, {s:14, w:800, a:"right", c:o > 1 ? "#a34a0c" : D.MUT, halo:Q.HAL, hw:4});
        }
        /* ---- graphe longueur–énergie : la barre monte pendant qu'on tire ---- */
        var gy = H - 10 - gh; D.card(ctx, 10, gy, W - 20, gh);
        var x0 = 58, x1 = W - 26, y0 = gy + gh - 36, y1 = gy + 28; function X(l){ return x0 + (l - 105) / 55 * (x1 - x0); } function Y(e){ return y0 - e / 1120 * (y0 - y1); }
        [0, 200, 400, 600, 800, 1000].forEach(function(e){ D.line(ctx, [[x0, Y(e)], [x1, Y(e)]], e ? "#e8ecf1" : "#a3adba", e ? 1 : 1.4); Q.T(ctx, Q.fx(e, 0), x0 - 7, Y(e), {s:11.5, w:700, a:"right", c:D.MUT}); }); D.line(ctx, [[x0, y1 - 1], [x0, y0]], "#a3adba", 1.4);
        [110, 120, 130, 140, 150, 160].forEach(function(l){ D.line(ctx, [[X(l), y0], [X(l), y0 + 4]], "#a3adba", 1.2); Q.T(ctx, String(l), X(l), y0 + 14, {s:11.5, w:700, c:D.MUT}); });
        Q.T(ctx, xs ? "énergie (kJ/mol)" : "énergie de liaison (kJ/mol)", 24, gy + 14, {s:mob ? 12.5 : 14, w:800, a:"left"}); Q.T(ctx, "longueur (pm)", x1, y0 + 27, {s:12, w:700, a:"right", c:D.MUT});
        if (v && o > 1 && meas){ var wl9 = Q.T(ctx, "liaison π ajoutée", x1, gy + 14, {s:mob ? 12 : 13, w:700, a:"right", c:"#a34a0c"}); ctx.fillStyle = "#ee9a5a"; D.rr(ctx, x1 - wl9 - 17, gy + 8, 12, 12, 3); ctx.fill(); }
        var CV = []; G.pts = []; Object.keys(BD).forEach(function(b){ var P = BD[b].v.filter(function(q){ return st.done[b + q[0]]; }).map(function(q){ return [X(q[1]), Y(q[2])]; }); for (var z1 = 1; z1 < P.length; z1++){ var nz = Math.ceil(Math.hypot(P[z1][0] - P[z1 - 1][0], P[z1][1] - P[z1 - 1][1]) / 4); for (var z2 = 0; z2 <= nz; z2++) CV.push([D.lerp(P[z1 - 1][0], P[z1][0], z2 / nz), D.lerp(P[z1 - 1][1], P[z1][1], z2 / nz)]); } if (P.length > 1) D.line(ctx, P, D.rgba(COLS[b], b === key ? 0.75 : 0.28), b === key ? 2.6 : 1.6); });
        if (v && meas){ if (prev && st.done[key + (o - 1)]) for (var z4 = Math.min(X(v[1]) - 14, X(prev[1])); z4 < X(prev[1]) - 9; z4 += 4) CV.push([z4, Y(prev[2])]); var xv = X(v[1]), e2 = broke ? 1 : D.ease(u), yt = Y(v[2] * e2); if (prev && st.done[key + (o - 1)] && (u > 0 || broke)) D.line(ctx, [[Math.min(xv - 14, X(prev[1])), Y(prev[2])], [X(prev[1]), Y(prev[2])]], "#8a95a3", 1.4, [4, 3]);
          /* contribution de chaque liaison : la première en gris, les suivantes en orange de plus en plus clair */
          var lo = 0; bd.v.forEach(function(q, qi){ if (q[0] > o) return; var hi = Math.min(q[2], v[2] * e2); if (hi > lo){ ctx.fillStyle = ["#aab5c3", "#ee9a5a", "#f6c39b"][qi]; ctx.fillRect(xv - 8, Y(hi), 16, Y(lo) - Y(hi)); } lo = q[2]; }); D.line(ctx, [[xv, y0], [xv, y0 - 7]], D.RED, 3); if (e2 > 0) D.line(ctx, [[xv - 8, yt], [xv + 8, yt]], col, 2.6); }
        var bx = [], PB = [], LB = [];   /* boîtes occupées, points, étiquettes : on place tout, puis on dessine */
        Object.keys(BD).forEach(function(b){ BD[b].v.forEach(function(q){ if (!st.done[b + q[0]]) return; var on = v && b === key && q[0] === o, x = X(q[1]), y = Y(q[2]); if (on && !broke) { G.pts.push([x, y, b, q[0]]); D.line(ctx, [[x - 4, y], [x + 4, y]], D.rgba(COLS[b], 0.5), 2); return; } PB.push([x, y, on ? 8 : b === key ? 6 : 4.5, COLS[b], b !== key]); G.pts.push([x, y, b, q[0]]); bx.push([x - 7, y - 7, x + 7, y + 7, b === key ? 20 : 9]); }); });
        /* étiquettes : jamais sur une courbe ni sur une autre étiquette ; celle du point actif passe en premier et s'affiche toujours */
        if (v && broke) bx.push([X(v[1]) - 9, Y(v[2]), X(v[1]) + 9, y0]);
        var CA = [[1, 0], [-1, 0], [1, -10], [1, 10], [-1, 10], [-1, -10], [0, -18], [0, 18]];
        /* coût d'une place : ce qu'elle recouvre, puis sa distance au point ; une étiquette secondaire n'est écrite que si elle ne recouvre rien */
        function put(s, x, y, o2, force){ var w = Q.tw(ctx, s, o2.s, 800), h = o2.s + 1, lo9 = 1e9, bst = null; (o2.cand || CA).forEach(function(q, qi){ var xx = D.clamp(x + q[0] * (w / 2 + 12), x0 + 5 + w / 2, x1 - w / 2 + 8), yy = y + q[1], b = [xx - w / 2, yy - h / 2, xx + w / 2, yy + h / 2]; if (b[1] < y1 - 5 || b[3] > y0 - 1) return;
            var n9 = 0; bx.forEach(function(z){ if (b[0] < z[2] + 2 && b[2] > z[0] - 2 && b[1] < z[3] && b[3] > z[1]) n9 += z[4] || 20; }); n9 += CV.filter(function(z){ return z[0] > b[0] - 3 && z[0] < b[2] + 3 && z[1] > b[1] - 2 && z[1] < b[3] + 2; }).length * (force ? 1 : 5);
            if (!force && n9) return; n9 += qi * 0.05 + Math.abs(q[1]) * 0.05; if (n9 < lo9){ lo9 = n9; bst = [xx, yy, b]; } });
          if (!bst) return; bx.push(bst[2]); LB.push([s, bst[0], bst[1], {s:o2.s, w:800, c:o2.c, halo:Q.HAL, hw:5}, bst[2]]); }
        /* parts de la barre : toutes à gauche, ou toutes à droite si la barre est trop près de l'axe */
        if (v && broke && o > 1){ var ps9 = bd.v.filter(function(q){ return q[0] <= o; }).map(function(q, qi){ return (qi ? "+" : "") + (q[2] - (qi ? bd.v[qi - 1][2] : 0)); }), sd9 = X(v[1]) - 12 - Math.max.apply(null, ps9.map(function(q){ return Q.tw(ctx, q, 14, 800); })) > x0 + 4 ? -1 : 1;
          ps9.forEach(function(q, qi){ put(q, X(v[1]), Y((bd.v[qi][2] + (qi ? bd.v[qi - 1][2] : 0)) / 2), {s:14, c:qi ? "#a34a0c" : D.MUT, cand:[[sd9, 0]]}, true); }); }
        if (v && broke) put(bsy + " : " + Q.fx(v[2], 0), X(v[1]), Y(v[2]), {s:15.5, c:col, cand:[[1, 0], [1, -7], [1, -12], [0, -18], [-1, -12], [-1, -7], [-1, 0]]}, true);
        [key].concat(Object.keys(BD).filter(function(b){ return b !== key; })).forEach(function(b){ BD[b].v.forEach(function(q){ if (!st.done[b + q[0]] || (v && b === key && q[0] === o) || (b !== key && q[0] > 1)) return; put(BD[b].a + SY[q[0]] + BD[b].b, X(q[1]), Y(q[2]), {s:b === key ? 14 : 13, c:COLS[b]}, false); }); });
        /* un point d'un autre couple recouvert par une étiquette est masqué : on ne voit jamais un demi-point */
        PB.forEach(function(q){ if (q[4] && LB.some(function(l){ var z = l[4]; return q[0] + 5 > z[0] && q[0] - 5 < z[2] && q[1] + 5 > z[1] && q[1] - 5 < z[3]; })) return; Q.ball(ctx, q[0], q[1], q[2], q[3]); });
        LB.forEach(function(l){ Q.T(ctx, l[0], l[1], l[2], l[3]); });
        if (!Object.keys(st.done).length && !(u > 0)) Q.T(ctx, "chaque liaison rompue place un point", (x0 + x1) / 2, Y(560), {s:13, w:700, c:D.MUT});
        /* ---- lectures ---- */
        if (!v){ ro.set(0, "—"); ro.set(1, "—"); ro.set(2, "—"); ro.set(3, "—"); nt.set("Pas de liaison triple O≡O dans les tables de valeurs moyennes : le dioxygène O₂ a une liaison d'ordre 2, le peroxyde d'hydrogène H₂O₂ une liaison d'ordre 1.", "warn"); return; }
        var g = prev ? v[2] - prev[2] : 0; ro.set(0, meas ? v[1] + " pm" : "…"); ro.set(1, broke ? Q.fx(v[2], 0) + " kJ/mol" : "…"); ro.set(2, prev ? (broke ? "+" + g + " kJ/mol" : "…") : "—"); ro.set(3, broke ? Q.fx(v[2] / s1[2], 2) : "…");
        var ex = {CC:o === 2 ? " La liaison π ajoute " + g + " kJ/mol, moins que la σ (347) : c'est elle qui s'ouvre dans les additions." : " La troisième liaison (π) ajoute " + g + " kJ/mol, encore un peu moins.", CN:" Ici, chaque liaison supplémentaire apporte à peu près autant que la première (305 kJ/mol).", CO:o === 3 ? " Attention : 113 pm et 1 072 kJ/mol sont les valeurs du monoxyde de carbone lui-même, pas une moyenne." : " La valeur dépend de la molécule : dans CO₂, C=O demande environ 800 kJ/mol.", NN:" N–N simple est affaiblie par la répulsion des doublets non liants portés par les deux N : la suite ajoute donc plus que la première liaison.", OO:" O–O simple est affaiblie par la répulsion des doublets non liants portés par les deux O : la deuxième liaison ajoute plus que la première."}[key];
        if (!broke) nt.set("Molécule dessinée à l'échelle : la longueur de liaison est la distance entre les deux noyaux.", "");
        else nt.set(prev ? bsy + " : " + Q.fx(v[2], 0) + " kJ/mol" + (key === "CO" && o === 3 ? "" : key === "NN" && o === 3 ? " (valeur de la molécule N₂)" : key === "OO" && o === 2 ? " (valeur de la molécule O₂)" : " (valeur moyenne)") + ". De l'ordre " + (o - 1) + " à l'ordre " + o + " : " + (prev[1] - v[1]) + " pm de moins et " + g + " kJ/mol de plus." + ex : "Liaison simple σ : " + v[1] + " pm, " + v[2] + " kJ/mol (valeur moyenne). Passe à la double pour comparer." + (key === "NN" || key === "OO" ? " Elle est faible : les doublets non liants des deux atomes voisins se repoussent." : ""), "ok");
      }
      k.draw(render);
      var lp = k.loop(function(){ var dt = rt(), v = cur(); st.T += dt; if (!st.drag || st.drag.k !== "r") st.roll += dt * 0.45;
        if (v){ if (st.L == null) st.L = v[1]; st.L += (v[1] - st.L) * (1 - Math.pow(0.01, dt)); if (Math.abs(st.L - v[1]) < 0.15) st.L = v[1]; }
        if (!(st.drag && st.drag.k === "p")){ if (!st.broke && st.pull > 0 && !demo.on){ st.pull = Math.max(0, st.pull - dt * 3); st.t = Math.min(st.t, P0 - 0.01); }
          else { var t0 = st.t; st.t += dt; if (v && t0 < P1 && st.t >= P1) snap(); } }
        if (demo.on && st.t > (st.di % 3 === 2 ? 9.8 : 7.1)){ st.di++; if (st.di >= SEQ.length){ st.di = 0; st.done = {}; st.L = null; } play(st.di); }
        render(); });
      lp.play();
    }
  });
})();

/* ---------- 4. Orbitales moléculaires des diatomiques de la 2ᵉ période (refonte vague 7, 26/12/2026 : volumes 3D, électrons placés un par un, test de l'aimant) ---------- */
(function(){
  /* [id, nom, électrons de valence, ordre des OM, atomes de départ, longueur mesurée (pm)] */
  var OMS = [["li2","Li₂",2,"inv",["Li","Li"],"267"],["be2","Be₂",4,"inv",["Be","Be"],null],["b2","B₂",6,"inv",["B","B"],"159"],["c2","C₂",8,"inv",["C","C"],"124"],["n2p","N₂⁺",9,"inv",["N⁺","N"],"112"],["n2","N₂",10,"inv",["N","N"],"110"],["o2p","O₂⁺",11,"norm",["O⁺","O"],"112"],["o2","O₂",12,"norm",["O","O"],"121"],["o2m","O₂⁻ (superoxyde)",13,"norm",["O","O⁻"],"≈ 134"],["o2mm","O₂²⁻ (peroxyde)",14,"norm",["O⁻","O⁻"],"≈ 149"],["f2","F₂",14,"norm",["F","F"],"141"],["ne2","Ne₂",16,"norm",["Ne","Ne"],null]];
  var LV = {s:["σ_{2s}", 1, "b", "2s"], S:["σ*_{2s}", 1, "a", "2s"], g:["σ_{2p}", 1, "b", "2p"], p:["π_{2p}", 2, "b", "2p"], P:["π*_{2p}", 2, "a", "2p"], G:["σ*_{2p}", 1, "a", "2p"]};
  var PAIR = {s:["s","S"], S:["s","S"], g:["g","G"], G:["g","G"], p:["p","P"], P:["p","P"]};
  /* ---- volumes : surface |ψ| = constante d'une combinaison de deux orbitales de Slater (2s : r·e^(−ζr) ; 2p : x·e^(−ζr)) ---- */
  var ZT = 1.55, ISO = 0.072, N2S = Math.sqrt(Math.pow(2 * ZT, 5) / (96 * Math.PI)), N2P = N2S * Math.sqrt(3), NT = 20, NP = 32, MC = {}, SC = {};
  /* recouvrement S des deux orbitales atomiques (intégrale numérique), pour normer les deux combinaisons et les couper à la même valeur de |ψ| */
  function overlap(ty, R){ var key = ty + R.toFixed(2); if (SC[key] != null) return SC[key]; var s = 0, h = 0.16, x, r, L = R / 2 + 6; for (x = -L + h / 2; x < L; x += h) for (r = h / 2; r < 6; r += h){ var a = x + R / 2, b = x - R / 2, ra = Math.sqrt(a * a + r * r), rb = Math.sqrt(b * b + r * r), e = Math.exp(-ZT * (ra + rb)) * r; s += ty === "s" ? ra * rb * e * 2 * Math.PI : ty === "g" ? -a * b * e * 2 * Math.PI : r * r * e * Math.PI; } return SC[key] = s * h * h * (ty === "s" ? N2S * N2S : N2P * N2P); }
  /* seuil sur la combinaison non normée : ISO × √(2(1 ± S)) / N */
  function cutOf(kd, R){ var ty = kd === "s" || kd === "S" ? "s" : kd === "g" || kd === "G" ? "g" : "p", b = kd === "s" || kd === "g" || kd === "p" ? 1 : -1; return ISO * Math.sqrt(2 * (1 + b * overlap(ty, R))) / (ty === "s" ? N2S : N2P); }
  function psi(kd, R, x, y, z){ var a = x + R / 2, b = x - R / 2, ra = Math.sqrt(a * a + y * y + z * z), rb = Math.sqrt(b * b + y * y + z * z), ea = Math.exp(-ZT * ra), eb = Math.exp(-ZT * rb);
    return kd === "s" ? ra * ea + rb * eb : kd === "S" ? ra * ea - rb * eb : kd === "g" ? a * ea - b * eb : kd === "G" ? a * ea + b * eb : kd === "p" ? y * (ea + eb) : y * (ea - eb); }
  /* un lobe de l'atome de gauche (x ≤ 0) : centre c0, signe s ; renvoie la grille de points et de normales */
  function lobe(kd, R, c0, s){ var P = [], i, j, C = cutOf(kd, R);
    function f(x, y, z){ return s * psi(kd, R, x, y, z) - C; }
    function last(ox, oy, oz, ux, uy, uz, tm){ var st = 0.12, t = tm; while (t > 0 && f(ox + ux * t, oy + uy * t, oz + uz * t) < 0) t -= st; if (t <= 0) return 0; if (t >= tm - 1e-9) return tm; var a = t, b = Math.min(tm, t + st); for (var q = 0; q < 9; q++){ var m = (a + b) / 2; if (f(ox + ux * m, oy + uy * m, oz + uz * m) < 0) b = m; else a = m; } return a; }
    for (i = 0; i <= NT; i++){ var th = Math.PI * i / NT, row = []; for (j = 0; j < NP; j++){ var ph = 2 * Math.PI * j / NP, ux = Math.cos(th), uy = Math.sin(th) * Math.cos(ph), uz = Math.sin(th) * Math.sin(ph), tp = ux > 1e-6 ? -c0[0] / ux : 1e9, tm = Math.min(6.5, tp), t = last(c0[0], c0[1], 0, ux, uy, uz, tm), x = c0[0] + ux * t, y = c0[1] + uy * t, z = uz * t, cap = 0;
        /* le rayon atteint le plan médian à l'intérieur du volume : on se place sur le bord du volume dans ce plan */
        if (tp < 6.5 && t >= tp - 1e-6){ cap = 1; var vy = y - c0[1], vz = z, l = Math.hypot(vy, vz); if (l < 1e-6){ vy = 1; vz = 0; l = 1; } vy /= l; vz /= l; var t2 = last(0, c0[1], 0, 0, vy, vz, 4); x = 0; y = c0[1] + vy * t2; z = vz * t2; }
        var h = 0.02, gx = f(x + h, y, z) - f(x - h, y, z), gy = f(x, y + h, z) - f(x, y - h, z), gz = f(x, y, z + h) - f(x, y, z - h), gl = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1; if (cap) gx = 0;
        row.push([x, y, z, -gx / gl, -gy / gl, -gz / gl, cap]); } P.push(row); }
    return P; }
  /* maillage complet d'une OM : lobes de gauche et leurs images par symétrie */
  function mesh(kd, R){ var key = kd + R.toFixed(2); if (MC[key]) return MC[key]; var d = 1 / ZT, L = [];
    if (kd === "s" || kd === "S") L.push([lobe(kd, R, [-R / 2, 0], 1), 1]);
    else if (kd === "g" || kd === "G"){ L.push([lobe(kd, R, [-R / 2 + Math.min(d, R / 2 - 0.05), 0], 1), 1]); L.push([lobe(kd, R, [-R / 2 - d, 0], -1), -1]); }
    else { L.push([lobe(kd, R, [-R / 2, d], 1), 1]); L.push([lobe(kd, R, [-R / 2, -d], -1), -1]); }
    var V = [], T = [], sym = kd === "s" || kd === "g" || kd === "p" ? 1 : -1;
    L.forEach(function(q){ [0, 1].forEach(function(mir){ var o = V.length / 7, i, j, G0 = q[0], sg = mir ? q[1] * sym : q[1]; for (i = 0; i <= NT; i++) for (j = 0; j < NP; j++){ var p = G0[i][j]; V.push(mir ? -p[0] : p[0], p[1], p[2], mir ? -p[3] : p[3], p[4], p[5], sg); }
      for (i = 0; i < NT; i++) for (j = 0; j < NP; j++){ var a = i * NP + j, b = i * NP + (j + 1) % NP, c1 = a + NP, d1 = b + NP; if (G0[i][j][6] && G0[i][(j + 1) % NP][6] && G0[i + 1][j][6] && G0[i + 1][(j + 1) % NP][6]) continue; T.push(o + a, o + b, o + c1, o + b, o + d1, o + c1); } }); });
    var m = {V:new Float32Array(V), T:new Uint16Array(T)}; MC[key] = m; return m; }
  /* rendu logiciel : triangles avec profondeur et éclairage lissé, dans une petite image recopiée ensuite sur le canevas */
  var BUF = {};
  function raster(slot, w, h, m, view, sc, roll, dk){ var b = BUF[slot]; if (!b || b.w !== w || b.h !== h){ var cv = document.createElement("canvas"); cv.width = w; cv.height = h; var g = cv.getContext("2d"); b = BUF[slot] = {w:w, h:h, cv:cv, g:g, im:g.createImageData(w, h), z:new Float32Array(w * h)}; }
    var D4 = b.im.data, Z = b.z, i, n = m.V.length / 7, V = m.V, X = new Float32Array(n), Y = new Float32Array(n), W = new Float32Array(n), LU = new Float32Array(n), SP = new Float32Array(n), ca = Math.cos(view.a), sa = Math.sin(view.a), cb = Math.cos(view.b), sb = Math.sin(view.b), cr = Math.cos(roll), sr = Math.sin(roll);
    D4.fill(0); Z.fill(-1e9);
    for (i = 0; i < n; i++){ var x = V[7 * i], y0 = V[7 * i + 1], z0 = V[7 * i + 2], y = y0 * cr - z0 * sr, z = y0 * sr + z0 * cr, x1 = x * ca + z * sa, z1 = -x * sa + z * ca, y1 = y * cb - z1 * sb, z2 = y * sb + z1 * cb, p = 1 / (1 - z2 * 0.03); X[i] = w / 2 + x1 * sc * p; Y[i] = h / 2 - y1 * sc * p; W[i] = z2;
      x = V[7 * i + 3]; y0 = V[7 * i + 4]; z0 = V[7 * i + 5]; y = y0 * cr - z0 * sr; z = y0 * sr + z0 * cr; x1 = x * ca + z * sa; z1 = -x * sa + z * ca; y1 = y * cb - z1 * sb; z2 = y * sb + z1 * cb; LU[i] = x1 * -0.42 + y1 * 0.55 + z2 * 0.72; SP[i] = z2; }
    var CP = dk ? [96, 160, 240] : [52, 122, 204], CM = dk ? [255, 168, 92] : [233, 126, 44], T = m.T;
    for (i = 0; i < T.length; i += 3){ var A = T[i], B = T[i + 1], C = T[i + 2]; if (SP[A] < -0.15 && SP[B] < -0.15 && SP[C] < -0.15) continue;   /* face arrière d'une surface fermée */
      var ax = X[A], ay = Y[A], bx = X[B], by = Y[B], cx = X[C], cy = Y[C], ar = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax); if (Math.abs(ar) < 1e-4) continue; var xa = Math.max(0, Math.floor(Math.min(ax, bx, cx))), xb = Math.min(w - 1, Math.ceil(Math.max(ax, bx, cx))), ya = Math.max(0, Math.floor(Math.min(ay, by, cy))), yb = Math.min(h - 1, Math.ceil(Math.max(ay, by, cy))), col = V[7 * A + 6] > 0 ? CP : CM, c0 = col[0], c1 = col[1], c2 = col[2], iv = 1 / ar, d1 = (by - cy) * iv, d2 = (cy - ay) * iv, WA = W[A], WB = W[B], WC = W[C], LA = LU[A], LB = LU[B], LC = LU[C], px, py;
      for (py = ya; py <= yb; py++){ var w1 = ((bx - xa) * (cy - py) - (by - py) * (cx - xa)) * iv, w2 = ((cx - xa) * (ay - py) - (cy - py) * (ax - xa)) * iv, q = py * w + xa;
        for (px = xa; px <= xb; px++, w1 += d1, w2 += d2, q++){ var w3 = 1 - w1 - w2; if (w1 < -0.001 || w2 < -0.001 || w3 < -0.001) continue; var zz = w1 * WA + w2 * WB + w3 * WC; if (zz <= Z[q]) continue; Z[q] = zz; var l = w1 * LA + w2 * LB + w3 * LC; if (l < 0) l = 0; var l2 = l * l, l4 = l2 * l2, hi = l4 * l4 * l4 * l2 * 140, sh = 0.55 + 0.5 * l, k4 = q * 4; D4[k4] = c0 * sh + hi; D4[k4 + 1] = c1 * sh + hi; D4[k4 + 2] = c2 * sh + hi; D4[k4 + 3] = 238; } } }
    b.g.putImageData(b.im, 0, 0);
    /* calcul à la taille double, puis réduction lissée : contours sans escalier */
    if (!b.lo){ b.lo = document.createElement("canvas"); b.lo.width = Math.round(w / 2); b.lo.height = Math.round(h / 2); b.lg = b.lo.getContext("2d"); b.lg.imageSmoothingEnabled = true; b.lg.imageSmoothingQuality = "high"; }
    b.lg.clearRect(0, 0, b.lo.width, b.lo.height); b.lg.drawImage(b.cv, 0, 0, b.lo.width, b.lo.height); return b; }
  /* on ne recalcule l'image que si la vue ou la distance a changé */
  function shot(slot, w, h, key, m, view, sc, roll, dk){ var b = BUF[slot], k2 = [key, w, h, Math.round(view.a / 0.012), Math.round(view.b / 0.012), sc.toFixed(2), roll.toFixed(2), dk].join("/"); if (b && b.w === w && b.h === h && b.key === k2) return b; b = raster(slot, w, h, m, view, sc, roll, dk); b.key = k2; return b; }
  SFA.sim({
    id:"uc-c02-om-diatomiques", ch:"c02", tag:"Orbitales",
    titre:"Orbitales moléculaires des diatomiques : ordre de liaison et magnétisme",
    resume:"Deux atomes s'approchent, leurs orbitales se combinent en une liante et une antiliante ; les électrons se placent un par un (Pauli, Hund). L'ordre de liaison et le magnétisme apparaissent.",
    but:"Regarde les orbitales 2s se combiner, puis les électrons de valence remplir les OM par énergie croissante. Fais tourner les volumes à la souris (bleu et orange : les deux signes de l'orbitale) ; touche un niveau du diagramme pour voir son orbitale. Choisis une autre espèce et compare l'ordre de liaison et le nombre d'électrons célibataires.",
    aRetenir:"Ordre de liaison = (électrons liants − électrons antiliants)/2. Jusqu'à N₂ : π₂p sous σ₂p ; à partir de O₂ : σ₂p sous π₂p. O₂ (12 e⁻ de valence) a deux électrons célibataires dans les π*₂p : il est paramagnétique, ce que la structure de Lewis seule ne prédit pas. B₂ aussi est paramagnétique, C₂ ne l'est pas.",
    piege:"On ne compte que les électrons de valence : les OM 1s liante et antiliante se compensent. Le nombre d'électrons ne fixe pas à lui seul l'ordre des OM : l'inversion dépend du mélange s–p, donc de l'atome ; ici on a pris N₂⁺ avec l'ordre de N₂ et O₂⁺ avec celui de O₂. Les volumes sont les mêmes pour toutes les espèces et dessinés sans ce mélange ; diagramme d'énergie schématique, sans échelle.",
    build:function(k, S){
      var D = LABC, Q = NUC, c = k.canvas(620, {studio:true});
      D.adapt(c, function(w){ return w < 420 ? 600 * Q.zf(w) : 620; });
      var ms = k.select("Espèce", OMS.map(function(o){ return [o[0], o[1] + " · " + o[2] + " e⁻ de valence"]; }), "o2", function(){ demo.stop(); go(); });
      var demo = D.demo(k, function(){ st.di = 0; play(0); });
      k.button("Remplir à nouveau", function(){ demo.stop(); go(); });
      k.button("Test de l'aimant", function(){ demo.stop(); st.t = tEnd() + 2.2; st.sel = null; });
      var ro = k.readouts(["Électrons liants", "Électrons antiliants", "Ordre de liaison", "Électrons célibataires", "Magnétisme", "Longueur mesurée"]);
      var nt = k.note("", "");
      var st = {t:0, T:0, di:0, v:{a:0.1, b:0.16}, ph:0, idle:9, drag:null, sel:null}, G = {}, rt = Q.rt(), SEQ = ["o2", "n2", "b2", "f2"];
      var TA = 2.6;   /* durée de l'approche */
      function cur(){ return OMS.filter(function(o){ return o[0] === ms.value; })[0]; }
      /* rythme : électrons rapides, puis 1,2 s pour chacun des derniers s'ils restent célibataires */
      function solo(E, q){ return E.filter(function(z){ return z[0] === E[q][0] && z[1] === E[q][1]; }).length === 1; }
      function plan(o){ var E = fill(o).e, n = E.length, sl = 0; while (sl < n && solo(E, n - 1 - sl)) sl++; return {n:n, sl:sl, f:D.clamp(3.6 / Math.max(1, n - sl), 0.36, 0.8)}; }
      function count(P, s){ var a = (P.n - P.sl) * P.f; return s <= 0 ? 0 : s < a ? s / P.f : Math.min(P.n, P.n - P.sl + (s - a) / 1.2); }
      function tEnd(){ var P = plan(cur()); return TA + (P.n - P.sl) * P.f + P.sl * 1.2 + 0.3; }
      function go(){ st.t = 0; st.sel = null; }
      function play(i){ ms.set(SEQ[i]); go(); }
      /* suite des électrons : [niveau, case, spin (+1, −1)] selon l'énergie, Hund puis Pauli */
      function fill(o){ var L = o[3] === "inv" ? ["s","S","p","g","P","G"] : ["s","S","g","p","P","G"], out = [], n = o[2]; L.forEach(function(l){ var d = LV[l][1], i; for (i = 0; i < d && out.length < n; i++) out.push([l, i, 1]); for (i = 0; i < d && out.length < n; i++) out.push([l, i, -1]); }); return {L:L, e:out}; }
      Q.pointer(c, function(type, p){
        var hit = null; if (G.lv) G.lv.forEach(function(q){ if (Math.abs(p.y - q[1]) < 14 && p.x > q[2] - 6 && p.x < q[3] + 46) hit = q; });
        var inS = G.sc && p.y > G.sc[0] && p.y < G.sc[1];
        if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : hit ? "pointer" : inS ? "grab" : "default"; return; }
        if (type === "down"){ demo.stop(); if (hit){ st.sel = [hit[0], p.x > (hit[2] + hit[3]) / 2 && LV[hit[0]][1] > 1 ? 1 : 0]; if (st.t < tEnd()) st.t = tEnd(); } else if (inS) st.drag = {x:p.x, y:p.y}; }
        else if (type === "drag" && st.drag){ st.v.a += (p.x - st.drag.x) * 0.012; st.v.b = D.clamp(st.v.b + (p.y - st.drag.y) * 0.012, -1.4, 1.4); st.drag = {x:p.x, y:p.y}; st.idle = 0; render(); }
        else if (type === "up") st.drag = null;
      });
      function unp(E){ var m = {}; E.forEach(function(e){ var q = e[0] + e[1]; m[q] = (m[q] || 0) + 1; }); return Object.keys(m).filter(function(q){ return m[q] === 1; }).length; }
      function spin(ctx, x, y, up, col, h, a){ ctx.save(); if (a != null) ctx.globalAlpha = a; D.arrow(ctx, x, up > 0 ? y + h / 2 : y - h / 2, x, up > 0 ? y - h / 2 : y + h / 2, col, 2.4, 8); ctx.restore(); }
      function render(){ Q.fit(c, paint); }
      function paint(){
        var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, xs = W < 350, dk = D.dk(ctx), o = cur(), ne = o[2], F = fill(o), t = st.t, PL = plan(o), i, j;
        var nf = count(PL, t - TA), np = Math.min(ne, Math.floor(nf + (nf >= PL.n - PL.sl ? 0.5 : 0.28))), done = t >= tEnd(), nb = 0, na = 0; for (i = 0; i < np; i++) if (LV[F.e[i][0]][2] === "b") nb++; else na++;
        var bo = (nb - na) / 2, un = unp(F.e), fin = done, name = o[1].split(" (")[0];
        var mag = done && !st.sel ? D.clamp((t - tEnd() - 2.2) / 0.4, 0, 1) * (demo.on ? 1 : 1 - D.clamp((t - tEnd() - 8.4) / 0.5, 0, 1)) : 0;
        c.clear(); D.bg(ctx, W, H, 24);
        /* ---- en-tête ---- */
        var hh = 74, big, small, col = D.INK, slow = nf >= PL.n - PL.sl && PL.sl > 0, fo2 = "(" + nb + " liants − " + na + " antiliants) / 2 = " + S.fmt(bo, 1);
        if (t < TA){ big = name + " : " + ne + " électrons de valence"; small = xs ? "les deux orbitales 2s se combinent" : "les atomes s'approchent : leurs orbitales 2s se combinent"; }
        else if (!fin){ big = null; small = slow ? (PL.sl > 1 ? "un par case : ils restent célibataires" : "le dernier est seul dans sa case : célibataire") : o[3] === "inv" && ne > 4 ? (mob ? "ici, " : "de la plus basse à la plus haute ; ici ") + "π_{2p} est sous σ_{2p}" : mob ? "on remplit de la plus basse à la plus haute" : "les électrons remplissent les OM, de la plus basse à la plus haute"; }
        else if (t < tEnd() + 2.4 && !st.sel){ big = fo2; col = bo > 0 ? D.BLUE : D.RED; small = "ordre de liaison de " + name + " = " + S.fmt(bo, 1); }
        else { big = name + " : ordre de liaison " + S.fmt(bo, 1); col = bo > 0 ? D.BLUE : D.RED; small = (xs ? "(" + nb + " − " + na + ") / 2 = " + S.fmt(bo, 1) : fo2) + " ; " + (un ? un + " célibataire" + (un > 1 ? "s" : "") : "tous appariés"); }
        Q.head(ctx, W, hh, big, small, {c:col});
        if (!big){ var hb = mob ? 23 : 27, hx = 25, HT = [["liants ", D.INK], [String(nb), D.GREEN], ["  ·  ", D.MUT], ["antiliants ", D.INK], [String(na), D.RED]]; HT.forEach(function(q){ hx += Q.T(ctx, q[0], hx, 10 + hh * 0.37, {s:hb, w:800, a:"left", c:q[1]}); }); }
        /* ---- scène : combinaison liante et combinaison antiliante, en volume ---- */
        var sy = 10 + hh + 8, sh = mob ? 194 : 212; G.sc = [sy, sy + sh]; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.96)"});
        var act = st.sel ? st.sel : t < TA ? ["s", 0] : F.e[D.clamp(Math.floor(nf), 0, ne - 1)], pr = PAIR[act[0]], oc = {}; for (i = 0; i < np; i++) oc[F.e[i][0]] = (oc[F.e[i][0]] || 0) + 1;
        var Re = 2.35, ap = D.ease(D.clamp((t - 0.35) / 1.9, 0, 1)), R = t < TA ? D.lerp(7.2, Re, ap) : Re, dpr = S.studio ? 5 : 4, vw = (W - 20) / 2, vh = sh - 68, sc = Math.min(vw / 9.6, vh / 6.0); R = Math.round(R * 12) / 12;
        ctx.save(); D.rr(ctx, 11, sy + 1, W - 22, sh - 2, 12); ctx.clip();
        if (mag < 0.5){ ctx.save(); ctx.globalAlpha = D.clamp(1 - 2 * mag, 0, 1);
          pr.forEach(function(l, q){ var cx = 10 + vw * (q + 0.5), cy = sy + 28 + vh / 2, on = act[0] === l, w2 = Math.round(vw * dpr), h2 = Math.round(vh * dpr), scv = t < TA ? Math.round(D.lerp(vw / 13.5, sc, ap) * 4) / 4 : sc;
            var im = shot(q, w2 + w2 % 2, h2 + h2 % 2, l + R, mesh(l, R), st.v, scv * dpr, st.sel && act[1] ? Math.PI / 2 : 0, dk), pA = nuP(-R / 2, scv), pB = nuP(R / 2, scv);
            if (on && t >= TA){ ctx.save(); D.rr(ctx, 10 + vw * q + 5, sy + 5, vw - 10, sh - 10, 9); ctx.fillStyle = q ? "rgba(200,55,45,.07)" : "rgba(15,122,92,.08)"; ctx.fill(); ctx.strokeStyle = q ? "rgba(200,55,45,.45)" : "rgba(15,122,92,.45)"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore(); }
            /* plan nodal de l'antiliante */
            if (q && ap >= 0.6){ ctx.save(); ctx.globalAlpha *= D.clamp((ap - 0.6) / 0.4, 0, 1); ctx.beginPath(); for (i = 0; i <= 40; i++){ var a4 = i / 40 * 6.2832, z4 = pj(0, 2.75 * Math.cos(a4), 2.75 * Math.sin(a4), scv); if (i) ctx.lineTo(cx + z4[0], cy + z4[1]); else ctx.moveTo(cx + z4[0], cy + z4[1]); } ctx.closePath(); ctx.fillStyle = "rgba(138,149,163,.14)"; ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.restore(); }
            [pA, pB].forEach(function(z){ Q.ball(ctx, cx + z[0], cy + z[1], 5, "#2b3442"); });
            ctx.drawImage(im.lo, cx - vw / 2, cy - vh / 2, vw, vh);
            /* un noyau n'est redessiné que s'il est devant la surface (tampon de profondeur) */
            [pA, pB].forEach(function(z){ var ix = Math.round((z[0] + vw / 2) * dpr), iy = Math.round((z[1] + vh / 2) * dpr), dz = im.z[iy * im.w + ix]; if (dz === undefined || z[2] > dz - 0.05) Q.ball(ctx, cx + z[0], cy + z[1], 5, "#2b3442"); });
            var tt = q ? "antiliante" : "liante", w8 = Q.tw(ctx, LV[l][0], 18, 800), w9 = Q.tw(ctx, tt, 15, 800), x8 = cx - (w8 + 7 + w9) / 2; Q.T(ctx, LV[l][0], x8, sy + 19, {s:18, w:800, a:"left", c:q ? D.RED : D.GREEN, halo:Q.HAL}); Q.T(ctx, tt, x8 + w8 + 7, sy + 19, {s:15, w:800, a:"left", c:q ? D.RED : D.GREEN, halo:Q.HAL});
            var pi2 = l === "p"; Q.T(ctx, q ? (xs ? "opposition de phase" : "en opposition de phase") : "en phase", cx, sy + sh - 31, {s:mob ? 12.5 : 13.5, w:800, c:D.INK, halo:Q.HAL}); Q.T(ctx, q ? (xs ? "nœud au milieu" : "nœud entre les noyaux") : pi2 ? (mob ? "densité hors de l'axe" : "densité de part et d'autre de l'axe") : xs ? "densité au milieu" : "densité entre les noyaux", cx, sy + sh - 14, {s:12.5, w:700, c:D.MUT, halo:Q.HAL}); });
          D.line(ctx, [[W / 2, sy + 12], [W / 2, sy + sh - 12]], "#e1e6ed", 1.4); ctx.restore(); }
        function pj(x, y, z, s0){ var x1 = x * Math.cos(st.v.a) + z * Math.sin(st.v.a), z1 = -x * Math.sin(st.v.a) + z * Math.cos(st.v.a), y1 = y * Math.cos(st.v.b) - z1 * Math.sin(st.v.b), z2 = y * Math.sin(st.v.b) + z1 * Math.cos(st.v.b), p = 1 / (1 - z2 * 0.03); return [x1 * s0 * p, -y1 * s0 * p, z2]; }
        function nuP(x, s0){ return pj(x, 0, 0, s0); }
        /* ---- test de l'aimant ---- */
        if (mag > 0.5){ ctx.save(); ctx.globalAlpha = 2 * mag - 1; var tm = Math.max(0, t - tEnd() - 2.7), mx = W * 0.71, my = sy + 34 + (sh - 42) / 2, x0 = W * 0.24, dx = un ? D.ease(D.clamp(tm / 1.9, 0, 1)) * (mx - x0) : -D.ease(D.clamp(tm / 1.7, 0, 1)) * 12, wb = Math.sin(st.T * 2.2) * 2;
          /* deux pièces polaires en acier, face à face ; lignes de champ de N vers S */
          if (bo > 0){ var gp = mob ? 28 : 31, wt2 = mob ? 34 : 38, wb2 = mob ? 50 : 58, yT = sy + 34, yB = sy + sh - 8;
            ctx.save(); ctx.strokeStyle = dk ? "#7f93b5" : "#8fa3bd"; ctx.lineWidth = 1.5; for (i = -5; i <= 5; i++){ var u0 = i / 3.4, xq = mx + u0 * (wt2 - 4), bu = Math.abs(i) > 3 ? (Math.abs(i) - 3) * 15 * (i > 0 ? 1 : -1) : 0, xs = mx + D.clamp(u0, -1, 1) * (wt2 - 3) + (Math.abs(i) > 3 ? (i > 0 ? 3 : -3) : 0); ctx.globalAlpha = (Math.abs(i) > 3 ? 0.5 : 0.9) * (2 * mag - 1); ctx.beginPath(); ctx.moveTo(xs, my - gp); ctx.quadraticCurveTo(xs + bu * 2, my, xs, my + gp); ctx.stroke(); if (Math.abs(i) <= 3 && i % 2 === 0) D.arrow(ctx, xs, my + 2, xs, my + 11, dk ? "#7f93b5" : "#8fa3bd", 1.5, 7); } ctx.restore();
            [[yT, my - gp, "N"], [yB, my + gp, "S"]].forEach(function(q){ ctx.save(); ctx.beginPath(); ctx.moveTo(mx - wb2, q[0]); ctx.lineTo(mx + wb2, q[0]); ctx.lineTo(mx + wt2, q[1]); ctx.lineTo(mx - wt2, q[1]); ctx.closePath(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, mx - wb2, 0, mx + wb2, 0, dk ? [[0, "#3d4a5e"], [0.3, "#7c8a9e"], [0.65, "#566478"], [1, "#2e394a"]] : [[0, "#8b96a4"], [0.3, "#e3e8ed"], [0.65, "#b6c0cb"], [1, "#747f8e"]]); ctx.fill(); }); ctx.shadowColor = "transparent"; ctx.strokeStyle = "rgba(40,52,70,.55)"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
              var yl3 = (q[0] + q[1]) / 2 + 1; D.raw(ctx, function(){ Q.T(ctx, q[2], mx + 1, yl3 + 1.2, {s:22, w:800, c:dk ? "rgba(255,255,255,.25)" : "rgba(255,255,255,.85)"}); Q.T(ctx, q[2], mx, yl3, {s:22, w:800, c:dk ? "#0f1726" : "#3a4656"}); }); }); } else x0 = W / 2;
          var el = o[4][0].replace(/[⁺⁻]/, ""), cc = {Li:"#8b6fd6", Be:"#6aa84f", B:"#d08a3c", C:"#3b4452", N:"#2f5fd0", O:"#d63a2f", F:"#5fae45", Ne:"#3aa0b4"}[el], xm = x0 + dx, rb = mob ? 16 : 18, ds = bo > 0 ? rb * 1.15 : rb * 1.15 + D.ease(D.clamp(tm / 1.7, 0, 1)) * rb * 1.4, nl = Math.ceil(bo - 1e-9);
          for (i = 0; i < nl; i++){ var fr = i === nl - 1 && bo % 1 ? [4, 3] : null, oy = (i - (nl - 1) / 2) * 8; D.line(ctx, [[xm - ds, my + wb + oy], [xm + ds, my + wb + oy]], "#7d8796", 4, fr); }
          [-1, 1].forEach(function(s0){ Q.ball(ctx, xm + s0 * ds, my + wb, rb, cc); D.raw(ctx, function(){ Q.T(ctx, el, xm + s0 * ds, my + wb + 1, {s:15, w:800, c:"#ffffff"}); }); });
          if (un && tm < 1.5) D.arrow(ctx, xm + ds + rb + 5, my + wb, xm + ds + rb + 27, my + wb, D.ORANGE, 4, 11);
          Q.T(ctx, bo <= 0 ? "ordre 0 : les atomes ne restent pas liés" : un ? name + " est attiré : paramagnétique" : name + " n'est pas attiré : diamagnétique", 24, sy + 19, {s:mob ? 14 : 16, w:800, a:"left", c:bo <= 0 ? D.RED : un ? "#b8660c" : D.MUT}); ctx.restore(); }
        ctx.restore();
        /* ---- diagramme d'énergie ---- */
        var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh); var yb = gy + gh - 40, yt = gy + 44, PO = {s:0, S:0.2, a:0.46, b:0.61, P:0.82, G:1}, cx0 = W / 2 - (mob ? 6 : 10), bw = mob ? 34 : 40, gap = 8, hs = mob ? 21 : 22;
        function LY(l){ var q = l === "g" ? (o[3] === "inv" ? "b" : "a") : l === "p" ? (o[3] === "inv" ? "a" : "b") : l; return yb - PO[q] * (yb - yt); }
        var xAo = [10 + (mob ? 50 : 62), W - 10 - (mob ? 50 : 62)], ys = yb - 0.1 * (yb - yt), yp = yb - 0.66 * (yb - yt), pw = mob ? 21 : 26;
        D.arrow(ctx, 22, gy + gh - 16, 22, gy + 16, "#a3adba", 1.6, 8); Q.T(ctx, "énergie", 30, gy + 17, {s:13, w:700, a:"left", c:D.MUT}); if (mag < 0.5){ var lgw = Q.T(ctx, "signe de l'orbitale", W - 24, gy + 17, {s:12, w:700, a:"right", c:D.MUT}); D.raw(ctx, function(){ [[31, dk ? "#60a0f0" : "#347acc"], [17, dk ? "#ffa85c" : "#e97e2c"]].forEach(function(q){ ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(W - 24 - lgw - q[0] + 5, gy + 17, 5, 0, 6.2832); ctx.fill(); }); }); }
        var OMA = D.clamp((t - 1.4) / 0.9, 0, 1);
        /* traits de corrélation */
        ctx.save(); ctx.globalAlpha = 0.75 * OMA; F.L.forEach(function(l){ var y = LY(l), w = LV[l][1] * bw + (LV[l][1] - 1) * gap, s2 = LV[l][3] === "2s"; [0, 1].forEach(function(sd){ var sgn = sd ? -1 : 1, xa = xAo[sd] + sgn * (s2 ? pw / 2 + 3 : 1.5 * pw + 6), xb = cx0 - sgn * (w / 2 + 3); D.line(ctx, [[xa, s2 ? ys : yp], [xb, y]], "#b9c4d1", 1.2, [3, 4]); }); }); ctx.restore();
        /* électrons encore sur les atomes */
        var nA = [Math.floor(ne / 2), Math.ceil(ne / 2)], tk = [[0, 0], [0, 0]], ord2 = []; if (o[4][1] === "O⁻" && o[4][0] === "O" || o[4][0].indexOf("⁺") > 0) nA = [Math.floor(ne / 2), Math.ceil(ne / 2)];
        var s0c = [Math.min(2, nA[0]), Math.min(2, nA[1])], p0c = [nA[0] - s0c[0], nA[1] - s0c[1]];
        F.e.forEach(function(e, q){ var s2 = LV[e[0]][3] === "2s" ? 0 : 1, have = s2 ? p0c : s0c, sd = q % 2; if (tk[sd][s2] >= have[sd]) sd = 1 - sd; ord2.push([sd, s2, tk[sd][s2]]); tk[sd][s2]++; });
        function aoPos(sd, s2, idx, n){ var k3 = n - 1 - idx; if (!s2) return [xAo[sd] + (k3 ? 6 : -6), ys - hs / 2 - 1, k3 ? -1 : 1]; var cs = k3 % 3, up = k3 < 3 ? 1 : -1; return [xAo[sd] + (cs - 1) * (pw + 3) + (up > 0 ? -5 : 5), yp - hs / 2 - 1, up]; }
        [0, 1].forEach(function(sd){ var x = xAo[sd]; D.line(ctx, [[x - pw / 2, ys], [x + pw / 2, ys]], "#5b6e86", 2.6); Q.T(ctx, "2s", x, ys + 14, {s:13, w:800, c:D.MUT}); for (i = -1; i <= 1; i++) D.line(ctx, [[x + i * (pw + 3) - pw / 2, yp], [x + i * (pw + 3) + pw / 2, yp]], "#5b6e86", 2.6); Q.T(ctx, "2p", x, yp + 14, {s:13, w:800, c:D.MUT}); Q.T(ctx, o[4][sd], x, gy + gh - 15, {s:16, w:800}); });
        Q.T(ctx, name, cx0, gy + gh - 15, {s:16, w:800, c:D.BLUE});
        /* niveaux des OM */
        G.lv = []; F.L.forEach(function(l){ var y = LY(l), n = LV[l][1], w = n * bw + (n - 1) * gap, xL = cx0 - w / 2, cl = LV[l][2] === "b" ? D.GREEN : D.RED, on = act[0] === l && (t >= TA || st.sel); ctx.save(); ctx.globalAlpha = OMA;
          for (j = 0; j < n; j++){ var xx = xL + j * (bw + gap); if (on && (!st.sel || act[1] === j)){ ctx.save(); ctx.globalAlpha = 0.16 * OMA; ctx.fillStyle = cl; D.rr(ctx, xx - 2, y - hs - 5, bw + 4, hs + 9, 5); ctx.fill(); ctx.restore(); } D.line(ctx, [[xx, y], [xx + bw, y]], cl, 3.4); }
          Q.T(ctx, LV[l][0], xL + w + 8, y - 2, {s:mob ? 15 : 16, w:800, a:"left", c:cl, halo:Q.HAL, hw:4}); ctx.restore(); if (OMA > 0.5) G.lv.push([l, y, xL, xL + w]); });
        /* électrons : sur leur atome, en vol, ou placés */
        F.e.forEach(function(e, q){ var u = D.clamp(nf - q, 0, 1), s = ord2[q], n = s[1] ? p0c[s[0]] : s0c[s[0]], A = aoPos(s[0], s[1], s[2], n), w = LV[e[0]][1] * bw + (LV[e[0]][1] - 1) * gap, B = [cx0 - w / 2 + e[1] * (bw + gap) + bw / 2 + (e[2] > 0 ? -7 : 7), LY(e[0]) - hs / 2 - 1], v = D.ease(D.clamp(u / (q >= PL.n - PL.sl ? 0.5 : 0.72), 0, 1)), x = D.lerp(A[0], B[0], v), y = D.lerp(A[1], B[1], v) - Math.sin(v * Math.PI) * 14, sp = v < 0.5 ? A[2] : e[2]; if (v > 0 && v < 1) D.glow(ctx, x, y, 17, "#f2b61f", 0.6); spin(ctx, x, y, sp, v >= 1 && fin && un && solo(F.e, q) ? D.ORANGE : v > 0 ? D.INK : "#7b8796", hs - 3); });
        /* ---- lectures ---- */
        ro.set(0, String(nb)); ro.set(1, String(na)); ro.set(2, t < TA ? "…" : S.fmt(bo, 1)); ro.set(3, fin ? String(un) : "…"); ro.set(4, fin ? (un ? "paramagnétique" : "diamagnétique") : "…"); ro.set(5, fin ? (o[5] ? o[5] + " pm" : "—") : "…");
        if (!fin) nt.set("Chaque électron va dans l'OM libre la plus basse (énergie croissante) ; deux électrons au plus par orbitale, de spins opposés (Pauli) ; un par case d'abord quand deux OM ont la même énergie (Hund).", "");
        else nt.set("Ordre de liaison = (" + nb + " liants − " + na + " antiliants)/2 = " + S.fmt(bo, 1) + (bo <= 0 ? " : autant d'électrons antiliants que de liants, pas de liaison covalente prévue." : ".") + " " + (o[3] === "inv" ? "Ordre d'énergie avec π₂p sous σ₂p (mélange s–p)." : "Ordre d'énergie avec σ₂p sous π₂p.") + (un ? " " + un + " électron" + (un > 1 ? "s célibataires" : " célibataire") + " : l'espèce est attirée par un aimant." : " Aucun électron célibataire."), bo <= 0 ? "warn" : "ok");
      }
      k.draw(render);
      var lp = k.loop(function(){ var dt = rt(); st.T += dt; st.t += dt; st.idle += dt; if (!st.drag && st.idle > 1.5){ st.ph += dt * 0.55; var kv = Math.min(1, dt * 1.6); st.v.a += (0.06 + 0.34 * Math.sin(st.ph) - st.v.a) * kv; st.v.b += (0.16 - st.v.b) * kv; }
        if (demo.on && st.t > tEnd() + 8.2){ st.di = (st.di + 1) % SEQ.length; play(st.di); }
        render(); });
      lp.play();
    }
  });
})();

/* ---------- 5. Électronégativité et caractère ionique ---------- */
var CHI = {H:2.20,Li:0.98,Na:0.93,K:0.82,Mg:1.31,Ca:1.00,Al:1.61,Si:1.90,C:2.55,P:2.19,N:3.04,S:2.58,Br:2.96,Cl:3.16,O:3.44,F:3.98,I:2.66};
/* <v8 uc-c02-electronegativite> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : le nuage du doublet partagé entre deux atomes, en grand ; on choisit les atomes dans le tableau périodique */
SFA.sim({
  id: "uc-c02-electronegativite", ch: "c02", tag: "Liaison",
  titre: "Électronégativité, polarité de liaison et caractère ionique",
  resume: "Deux atomes se partagent un doublet : celui qui a la plus grande électronégativité l'attire. Δχ (Pauling) donne la polarité de la liaison et estime son pourcentage de caractère ionique.",
  but: "Glisse un élément du tableau sur un des deux atomes (ou clique l'atome, puis l'élément) : le nuage du doublet se déplace vers l'atome le plus électronégatif. Lis Δχ, le type de liaison et le pourcentage ionique de Pauling.",
  aRetenir: "Δχ &lt; 0,4 : covalente (≈ apolaire) ; 0,4–1,7 : covalente polaire ; &gt; 1,7 : plutôt ionique, surtout entre un métal et un non-métal (convention). Pauling : % ionique ≈ 100·[1 − exp(−Δχ²/4)]. Le dipôle de liaison pointe du pôle δ+ vers le pôle δ−, vers l'atome le plus électronégatif (convention des chimistes ; en physique, on l'oriente de δ− vers δ+).",
  piege: "Il n'y a pas de frontière nette entre liaison polaire et ionique : NaCl n'est pas à 100 % ionique, et HF, dont le Δχ dépasse pourtant 1,7, reste une molécule à liaison covalente. La formule de Pauling est une estimation : pour HF elle donne ≈ 55 % alors que la valeur déduite du moment dipolaire mesuré est ≈ 41 %.",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {tl: [], at: []}, TF = 24.5;
    var keys = Object.keys(CHI).sort(function(p, q){ return CHI[p] - CHI[q]; });
    var RC = {H: 31, Li: 128, Na: 166, K: 203, Mg: 141, Ca: 176, Al: 121, Si: 111, C: 76, P: 107, N: 71, S: 105, Br: 120, Cl: 102, O: 66, F: 57, I: 139};
    var RI = {Li: 76, Na: 102, K: 138, Mg: 72, Ca: 100, Al: 54, F: 133, Cl: 181, Br: 196, I: 220, O: 140, S: 184, N: 146, P: 212, H: 140, C: 200, Si: 200};   /* rayons des ions, pm : le cation est plus petit que son atome, l'anion plus grand */
    var EC = {H: "#c3ccd8", C: "#4b5563", N: "#2f5fb3", O: "#d6392f", F: "#4aa745", Cl: "#2b9a4a", Br: "#9a2a1c", I: "#7b3fb0", S: "#c79d10", P: "#e08a2a", Li: "#8f72ea", Na: "#7b5fd0", K: "#6a48b8", Mg: "#4d908a", Ca: "#6ba36b", Al: "#8592a1", Si: "#8b7d6b"};
    var ION = {Li: "⁺", Na: "⁺", K: "⁺", Mg: "²⁺", Ca: "²⁺", Al: "³⁺", F: "⁻", Cl: "⁻", Br: "⁻", I: "⁻", O: "²⁻", S: "²⁻", N: "³⁻", P: "³⁻", H: "⁻", C: "⁻", Si: "⁻"}, MET = {Li: 1, Na: 1, K: 1, Mg: 1, Ca: 1, Al: 1};
    var TAB = [["H"], ["Li", "", "", "C", "N", "O", "F"], ["Na", "Mg", "Al", "Si", "P", "S", "Cl"], ["K", "Ca", "", "", "", "", "Br"], ["", "", "", "", "", "", "I"]];
    var st = {p0: ["H", "F"], p1: ["H", "F"], e: 1, tr: 9, T: 0, cib: 0, vol: [], dr: null, nom: 1, res: 1, rec: 0};
    var opts = keys.map(function(e){ return [e, e + " (χ = " + S.fmt(CHI[e], 2) + ")"]; });
    var a = k.select("Élément A", opts, "H", function(v){ met(v, 0); }), b = k.select("Élément B", opts, "F", function(v){ met(v, 1); });
    var sg = k.seg("Paires classiques", [["H-H", "H–H"], ["C-H", "C–H"], ["O-H", "O–H"], ["H-F", "H–F"], ["Na-Cl", "Na–Cl"]], "H-F", function(v){ var p = v.split("-"); change(p[0], p[1]); });
    var demo = D.demo(k, function(){ drive(0); });
    var ro = k.readouts(["Δχ", "Type de liaison", "% ionique (Pauling)", "Pôle δ+ → δ−"]), nt = D.note(k);
    function info(p){ var A = p[0], B = p[1], d = Math.abs(CHI[A] - CHI[B]), mm = MET[A] && MET[B], m1 = MET[A] || MET[B], pI = 1 - Math.exp(-d * d / 4);
      return {A: A, B: B, d: d, pI: pI, sens: d < 0.005 ? 0 : CHI[B] > CHI[A] ? 1 : -1, mm: mm, ion: !mm && m1 && d > 1.7 && A !== "C" && B !== "C", type: mm ? "entre deux métaux" : d < 0.4 ? "covalente apolaire" : d <= 1.7 ? (m1 && d >= 1.2 ? "entre polaire et ionique" : "covalente polaire") : m1 ? (A === "C" || B === "C" ? "entre polaire et ionique" : "ionique") : "covalente très polaire", col: mm ? D.MUT : d < 0.4 ? D.GREEN : d <= 1.7 ? D.OTX : m1 ? D.RED : D.OTX}; }
    function change(A, B){ demo.stop(); st.p0 = st.p1; st.p1 = [A, B]; st.tr = 0; st.vol = []; st.nom = st.res = 1; st.rec = 0; a.set(A); b.set(B); sg.set(A + "-" + B); }
    function met(e, i){ var p = st.p1.slice(); p[i] = e; st.cib = 1 - i; change(p[0], p[1]); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var PA = [[0, "H", "H"], [4.2, "C", "H"], [8.2, "H", "F"], [13.7, "Na", "Cl"]];
    function drive(t){ var i = 0; PA.forEach(function(z, j){ if (t >= z[0]) i = j; }); var z = PA[i], y = PA[Math.max(0, i - 1)], t0 = z[0];
      st.p0 = [y[1], y[2]]; st.p1 = [z[1], z[2]]; st.e = i ? D.ease(D.u(t, t0 + 0.7, t0 + 1.5)) : 1; st.vol = [];
      if (i && t < t0 + 0.8) [0, 1].forEach(function(j){ if (st.p0[j] !== st.p1[j]) st.vol.push([st.p1[j], j, D.ease(D.u(t, t0 + 0.05, t0 + 0.75))]); });
      st.nom = i || t > 1.6 ? 1 : 0; st.res = i ? (t >= t0 + 1.5 ? 1 : 0) : t > 1.6 ? 1 : 0; st.rec = D.u(t, 19.7, 20.3); a.set(st.p1[0]); b.set(st.p1[1]); sg.set(st.p1.join("-")); }
    function titre(t){ return D.titre(t, [[0, "Qui attire le doublet ?", ["deux atomes, deux électrons partagés (les points)", "deux électrons partagés : les points"]],
      [1.6, [["H–H : ", D.INK], ["partage égal", D.GREEN]], ["deux atomes identiques, Δχ = 0 : liaison apolaire", "atomes identiques, Δχ = 0 : apolaire"]],
      [4.2, "On remplace un H par C", ["électronégativité χ : 2,55 pour C, 2,20 pour H"]],
      [5.7, [["C–H : ", D.INK], ["Δχ = 0,35", D.GREEN]], ["3 % de caractère ionique : liaison presque apolaire", "3 % ionique : presque apolaire"]],
      [8.2, "Et avec le fluor, F ?", ["χ = 3,98 : la plus grande du tableau", "χ = 3,98 : la plus grande"]],
      [9.7, [["H–F : ", D.INK], ["55 % ionique", D.OTX]], ["Δχ = 1,78 : F attire le doublet, liaison très polaire", "Δχ = 1,78 : F attire le doublet"]],
      [13.7, "Un métal et un non-métal ?", ["χ : 0,93 pour Na, 3,16 pour Cl"]],
      [15.2, [["Na–Cl : ", D.INK], ["71 % ionique", D.RED]], ["Δχ = 2,23 : le doublet passe presque tout entier sur Cl", "Δχ = 2,23 : doublet presque tout sur Cl"]],
      [19.7, "Plus Δχ est grand, plus c'est ionique", ["C–H : 3 % · H–F : 55 % · Na–Cl : 71 %"]]]); }
    /* ---- gestes : glisser un élément sur un atome, ou cliquer ---- */
    function tuile(p){ return G.tl.filter(function(z){ return p.x >= z[1] && p.x <= z[1] + z[3] && p.y >= z[2] && p.y <= z[2] + z[4]; })[0]; }
    function atome(p, m){ var r = -1, bd = 1e9; G.at.forEach(function(z, i){ var d = Math.hypot(p.x - z[0], p.y - z[1]); if (d < z[2] + (m || 0) && d < bd){ bd = d; r = i; } }); return r; }
    c.pointer(function(type, q){ var p = V.pt(q), z = tuile(p), i = atome(p);
      if (type === "move"){ c.cv.style.cursor = z ? "grab" : i >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (z) st.dr = {e: z[0], x: p.x, y: p.y, x0: p.x, y0: p.y, mv: 0}; else if (i >= 0){ if (demo.on) change(st.p1[0], st.p1[1]); st.cib = i; } }
      if (type === "drag" && st.dr){ st.dr.x = p.x; st.dr.y = p.y; if (!st.dr.mv && Math.hypot(p.x - st.dr.x0, p.y - st.dr.y0) > 7){ st.dr.mv = 1; if (demo.on) change(st.p1[0], st.p1[1]); } c.cv.style.cursor = "grabbing"; }
      if (type === "up" && st.dr){ var d = st.dr; st.dr = null; if (!d.mv) met(d.e, st.cib); else if ((i = atome(p, 26)) >= 0) met(d.e, i); }
      k.redraw(); });
    /* ---- dessin ---- */
    function h(n){ var s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); }
    function geo(p, W){ var i = info(p), TR = i.ion ? RI : RC, e0 = (26 + 0.2 * TR[p[0]]) * 1.45, e1 = (26 + 0.2 * TR[p[1]]) * 1.45, io = i.mm ? 0 : D.ease(D.u(i.pI, 0.5, 0.56)) * (i.ion ? 1 : 0), f = D.lerp(0.78, 1.07, io), sc = Math.min(86 / Math.max(e0, e1), (W - 56) / ((e0 + e1) * (1 + f))), R0 = e0 * sc, R1 = e1 * sc, dd = (R0 + R1) * f, x0 = W / 2 - (R0 + dd + R1) / 2 + R0; return {x0: x0, x1: x0 + dd, R0: R0, R1: R1, io: io, q: i.sens * i.pI, d: i.d}; }
    function pale(s, dk){ return [dk ? "#2f5f52" : "#c4e2d3", s < 0 ? (dk ? "#b64a3b" : "#f0897a") : dk ? "#2f74bd" : "#7fb9ee"]; }
    function col(q, dk){ var z = pale(q, dk); return D.mix(z[0], z[1], Math.pow(Math.min(1, Math.abs(q) / 0.6), 0.75)); }
    function enveloppe(ctx, g, cy, fill, grow){ var r0 = g.R0 + grow, r1 = g.R1 + grow, d = g.x1 - g.x0; ctx.fillStyle = fill;
      if (g.io < 0.98 && d < (r0 + r1) * 1.05){ var v = 0.62 * (1 - g.io), u0 = d < r0 + r1 ? Math.acos(D.clamp((r0 * r0 + d * d - r1 * r1) / (2 * r0 * d), -1, 1)) : 0, u1 = d < r0 + r1 ? Math.acos(D.clamp((r1 * r1 + d * d - r0 * r0) / (2 * r1 * d), -1, 1)) : 0, a2 = Math.acos(D.clamp((r0 - r1) / d, -1, 1)), t0 = u0 + (a2 - u0) * v, t1 = Math.PI - u1 - (Math.PI - u1 - a2) * v, p0 = [g.x0 + r0 * Math.cos(t0), r0 * Math.sin(t0)], p1 = [g.x1 + r1 * Math.cos(t1), r1 * Math.sin(t1)], dd = Math.min(v * 2.4, Math.hypot(p0[0] - p1[0], p0[1] - p1[1]) / (r0 + r1)) * Math.min(1, d * 2 / (r0 + r1)), h0 = r0 * dd, h1 = r1 * dd, c0 = [p0[0] + h0 * Math.sin(t0), p0[1] - h0 * Math.cos(t0)], c1 = [p1[0] - h1 * Math.sin(t1), p1[1] + h1 * Math.cos(t1)];
        ctx.beginPath(); ctx.moveTo(p0[0], cy - p0[1]); ctx.bezierCurveTo(c0[0], cy - c0[1], c1[0], cy - c1[1], p1[0], cy - p1[1]); ctx.lineTo(p1[0], cy + p1[1]); ctx.bezierCurveTo(c1[0], cy + c1[1], c0[0], cy + c0[1], p0[0], cy + p0[1]); ctx.closePath(); ctx.fill(); }
      ctx.beginPath(); ctx.arc(g.x0, cy, r0, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.arc(g.x1, cy, r1, 0, 6.2832); ctx.fill(); }
    function bille(ctx, x, y, r, cl){ D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(10,20,40,.28)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.08, r * 1.4, [[0, D.shade(cl, 0.75)], [0.35, D.shade(cl, 0.18)], [0.75, cl], [1, D.shade(cl, -0.35)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); }); }
    function fondTuile(e, dk){ var u = (CHI[e] - 0.8) / 3.2; return dk ? D.mix("#22324d", "#8e3a30", u) : D.mix("#eef3f9", "#f3a193", u); }
    function carreau(ctx, e, x, y, w, hh, o){ var dk = D.dk(ctx); o = o || {}; D.raw(ctx, function(){ ctx.save(); if (o.haut){ ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; } D.rr(ctx, x, y, w, hh, 6); ctx.fillStyle = fondTuile(e, dk); ctx.fill(); ctx.restore(); D.rr(ctx, x + 0.5, y + 0.5, w - 1, hh - 1, 6); ctx.strokeStyle = o.c ? D.nt(ctx, o.c) : dk ? "rgba(170,195,235,.28)" : "rgba(19,35,58,.14)"; ctx.lineWidth = o.c ? 3 : 1; ctx.stroke(); D.T(ctx, e, x + w / 2, y + hh * 0.32, {s: 15, w: 800, c: dk ? "#f1f5fb" : "#13233a"}); D.T(ctx, D.fx(CHI[e], 2), x + w / 2, y + hh * 0.74, {s: 12.4, w: 700, c: dk ? "#cdd8ea" : "#43526a"}); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, I = info(st.p1), I0 = info(st.p0), e = st.e, i, g0 = geo(st.p0, W), g1 = geo(st.p1, W), g = {}, key; for (key in g1) g[key] = D.lerp(g0[key], g1[key], e);
      /* ---- bandeau ---- */
      if (on){ var q = titre(t); D.head(ctx, W, q[1], q[2], null, 1); }
      else { var ch = [I.A, I.B].sort(function(x, y){ return CHI[y] - CHI[x]; }), ds = "Δχ = " + D.fx(CHI[ch[0]], 2) + " − " + D.fx(CHI[ch[1]], 2) + " = " + D.fx(I.d, 2); D.head(ctx, W, [[I.A + "–" + I.B + " : ", D.INK], [I.type, I.col]], I.mm ? ["liaison métallique : l'échelle de Δχ ne s'applique pas", "liaison métallique, pas de doublet à deux"] : [ds + " · caractère ionique ≈ " + D.fx(100 * I.pI, 0) + " %", ds + " · ≈ " + D.fx(100 * I.pI, 0) + " % ionique"]); }
      /* ---- les deux atomes et le nuage du doublet ---- */
      var y0 = 90, hc = 280, cy = y0 + 103, qv = g.q, x0 = g.x0, x1 = g.x1; D.card(ctx, 10, y0, W - 20, hc); G.at = [[x0, cy, g.R0], [x1, cy, g.R1]];
      var cA = col(qv, dk), cB = col(-qv, dk), cM = pale(1, dk)[0], cN = D.mix(D.mix(cA, cB, 0.5), cM, 0.5), mA = D.mix(cN, cA, g.io), mB = D.mix(cN, cB, g.io), xg0 = x0 - g.R0 * 0.6, xg1 = x1 + g.R1 * 0.6, us = D.clamp(((x0 + g.R0 + x1 - g.R1) / 2 - xg0) / (xg1 - xg0), 0.1, 0.9), fill;
      D.raw(ctx, function(){ fill = D.lin(ctx, xg0, 0, xg1, 0, [[0, cA], [us - 0.004, mA], [us + 0.004, mB], [1, cB]]); ctx.save(); ctx.shadowColor = dk ? "rgba(120,170,255,.25)" : "rgba(15,27,45,.22)"; ctx.shadowBlur = 20; ctx.shadowOffsetY = dk ? 0 : 7; enveloppe(ctx, g, cy, fill, 0); ctx.restore(); enveloppe(ctx, g, cy, D.lin(ctx, xg0, 0, xg1, 0, [[0, D.shade(cA, dk ? 0.25 : -0.15)], [us - 0.004, D.shade(mA, dk ? 0.25 : -0.15)], [us + 0.004, D.shade(mB, dk ? 0.25 : -0.15)], [1, D.shade(cB, dk ? 0.25 : -0.15)]]), 0); enveloppe(ctx, g, cy, fill, -3);
        [[x0, g.R0], [x1, g.R1]].forEach(function(z){ ctx.fillStyle = D.rad(ctx, z[0] - z[1] * 0.35, cy - z[1] * 0.45, 2, z[1] * 0.95, [[0, dk ? "rgba(255,255,255,.2)" : "rgba(255,255,255,.72)"], [1, "rgba(255,255,255,0)"]]); ctx.beginPath(); ctx.arc(z[0], cy, z[1] - 3, 0, 6.2832); ctx.fill(); }); });
      function atom(el, x, R, al, tx){ if (al <= 0) return; var r = R * 0.5; ctx.save(); ctx.globalAlpha = al; if (!tx) bille(ctx, x, cy, r, EC[el]); else D.raw(ctx, function(){ var ion = st.res && I.ion && al > 0.99, s = el + (ion ? ION[el] : ""); D.T(ctx, s, x, cy + 1, {s: Math.min(27, r * (s.length > 2 ? 0.78 : 0.95)), w: 800, c: "#ffffff", halo: "rgba(10,20,40,.35)", hw: 3}); }); ctx.restore(); }
      [0, 1].forEach(function(tx){ [0, 1].forEach(function(j){ var x = j ? x1 : x0, R = j ? g.R1 : g.R0, same = st.p0[j] === st.p1[j]; if (same) atom(st.p1[j], x, R, 1, tx); else { atom(st.p0[j], x, R, 1 - e, tx); atom(st.p1[j], x, R, e, tx); } });
        if (tx) return;
        /* points : positions successives des deux électrons partagés ; part du côté δ− = (1 + % ionique)/2 */
        var pB = (1 + qv) / 2, mid = (x0 + x1) / 2, kc = D.lerp(0.5, 1, Math.pow(Math.abs(qv), 1.3)); D.raw(ctx, function(){ for (i = 0; i < 210; i++){ var tt = st.T / 1.1 + h(i), n = Math.floor(tt), u = tt - n, r1 = h(i * 3.1 + n * 7.7), r2 = h(i * 5.3 + n * 3.9), r3 = h(i * 1.7 + n * 9.1), B = r1 < pB, z = B ? [x1, g.R1] : [x0, g.R0], cx = D.lerp(mid, z[0], kc), rr = Math.sqrt(-Math.log(1 - r2 * 0.93)) * z[1] * 0.46, f = r3 * 6.2832, x = cx + rr * Math.cos(f), y = cy + rr * 0.95 * Math.sin(f); ctx.globalAlpha = Math.sin(Math.PI * u) * 0.9; D.disc(ctx, x, y, 2.3, dk ? "#ffd98a" : "#7a3300"); } ctx.globalAlpha = 1; }); });
      /* atome visé par le prochain clic */
      if (!on && !st.dr){ var zc = G.at[st.cib]; ctx.save(); ctx.strokeStyle = D.ORANGE; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.lineDashOffset = -st.T * 9; ctx.beginPath(); ctx.arc(zc[0], cy, zc[2] * 0.5 + 6, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      if (st.dr && st.dr.mv){ var za = atome({x: st.dr.x, y: st.dr.y}, 26); G.at.forEach(function(z, j){ ctx.save(); ctx.strokeStyle = D.ORANGE; ctx.lineWidth = j === za ? 3.5 : 1.8; if (j !== za) ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.arc(z[0], cy, z[2] * 0.5 + 6, 0, 6.2832); ctx.stroke(); ctx.restore(); }); }
      /* pôles et dipôle */
      var fort = Math.abs(qv); if (fort > 0.004 && !I.mm && (st.res || e < 1)){ var al = D.u(fort, 0.004, 0.02), xp = qv > 0 ? x0 : x1, xm = qv > 0 ? x1 : x0, Rp = qv > 0 ? g.R0 : g.R1, Rm = qv > 0 ? g.R1 : g.R0, sg1 = qv > 0 ? 1 : -1, yd = cy + Math.max(g.R0, g.R1) + 15; ctx.save(); ctx.globalAlpha = al * (e < 1 ? 0.35 : 1);
        D.T(ctx, "δ+", xp - sg1 * (Rp * 0.72 + 14), cy - Rp * 0.72 - 9, {s: 19, w: 800, c: D.BLUE}); D.T(ctx, "δ−", xm + sg1 * (Rm * 0.72 + 14), cy - Rm * 0.72 - 9, {s: 19, w: 800, c: D.RED});
        var lg = D.lerp(26, 150, Math.min(1, fort / 0.75)), wl = D.tw(ctx, "dipôle de liaison", 12.6, 700), xc = W / 2 - wl / 2 - 6, xd = xc - sg1 * lg / 2; D.arrow(ctx, xd, yd, xd + sg1 * lg, yd, D.INK, 3, 11); D.line(ctx, [[xd + sg1 * 6, yd - 6], [xd + sg1 * 6, yd + 6]], D.INK, 3); D.T(ctx, "dipôle de liaison", xc + lg / 2 + 12, yd, {s: 12.6, w: 700, c: D.MUT, a: "left"}); ctx.restore(); }
      /* ---- règle de Δχ, graduée aussi en % ionique ---- */
      var L = 24, R = W - 24, yb = y0 + hc - 42, hb = 16; function X(v){ return L + v / 3.2 * (R - L); }
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, L, yb, R - L, hb, 8); ctx.clip(); ctx.fillStyle = D.lin(ctx, L, 0, R, 0, dk ? [[0, "#1f5a49"], [0.125, "#2a6350"], [0.3, "#7a5a1e"], [0.53, "#8a5622"], [0.72, "#943f33"], [1, "#a8392d"]] : [[0, "#bfe5d3"], [0.125, "#cfe6cf"], [0.3, "#fbe3b4"], [0.53, "#f8cf9d"], [0.72, "#f2a695"], [1, "#e9806f"]]); ctx.fillRect(L, yb, R - L, hb); ctx.restore(); D.line(ctx, [[X(0.4), yb], [X(0.4), yb + hb]], dk ? "#e3e9f3" : "#43526a", 1.4); D.line(ctx, [[X(1.7), yb], [X(1.7), yb + hb]], dk ? "#e3e9f3" : "#43526a", 1.4);
        D.T(ctx, "covalente polaire", (X(0.4) + X(1.7)) / 2, yb + hb / 2 + 0.5, {s: 12.4, w: 800, c: dk ? "#ffe9c4" : "#6b3d00"}); D.T(ctx, "plutôt ionique", (X(1.7) + X(3.2)) / 2 + 6, yb + hb / 2 + 0.5, {s: 12.4, w: 800, c: dk ? "#ffe0da" : "#7c1a10"}); });
      [0, 0.4, 1, 1.7, 2.5].forEach(function(v){ D.T(ctx, D.nz(v, 1), X(v), yb + hb + 12, {s: 12.4, w: 700, c: D.MUT}); }); D.T(ctx, "Δχ", R, yb + hb + 12, {s: 13.5, w: 800, c: D.INK, a: "right"});
      function curseur(d, cl, tx, aa){ var x = X(Math.min(3.2, d)), wt = D.tw(ctx, tx, 14, 800) / 2, xt = D.clamp(x, L + wt, R - wt); ctx.save(); ctx.globalAlpha = aa; ctx.fillStyle = cl; ctx.beginPath(); ctx.moveTo(x, yb + 3); ctx.lineTo(x - 7, yb - 7); ctx.lineTo(x + 7, yb - 7); ctx.closePath(); ctx.fill(); D.T(ctx, tx, xt, yb - 17, {s: 14, w: 800, c: cl}); ctx.restore(); }
      if (st.rec > 0){ curseur(0.35, D.GREEN, "C–H", st.rec); curseur(1.78, D.OTX, "H–F", st.rec); curseur(2.23, D.RED, "Na–Cl", 1); }
      else if (!I.mm && (st.res || !on)){ curseur(g.d, e < 1 ? D.MUT : I.col, e < 1 ? "" : (I.sens ? D.fx(I.d, 2) : "0") + " · " + D.fx(100 * I.pI, 0) + " % ionique", 1); }
      /* ---- tableau périodique (éléments des groupes principaux) ---- */
      var yt = y0 + hc + 8, ht = VH - 10 - yt; D.card(ctx, 10, yt, W - 20, ht); var cw = Math.min(62, (W - 40) / 7), tx0 = (W - 7 * cw) / 2, rh = (ht - 14) / 5; G.tl = [];
      TAB.forEach(function(row, r){ row.forEach(function(el, j){ var x = tx0 + j * cw + 2, y = yt + 7 + r * rh + 1.5, w = cw - 4, hh = rh - 3; if (!el){ if (r > 0 && r < 4) D.raw(ctx, function(){ D.rr(ctx, x, y, w, hh, 6); ctx.fillStyle = dk ? "rgba(150,180,230,.05)" : "rgba(19,35,58,.03)"; ctx.fill(); }); return; }
        var k0 = el === st.p1[0] || el === st.p1[1], cl = null; if (k0){ var pol = el === st.p1[0] ? I.sens : -I.sens; cl = !st.res && on || !I.sens || I.mm ? D.INK : pol > 0 ? D.BLUE : D.RED; } carreau(ctx, el, x, y, w, hh, {c: cl}); G.tl.push([el, x, y, w, hh]); }); });
      var xt = tx0 + cw + 10, wm = tx0 + 7 * cw - xt; D.fit(ctx, ["Électronégativité χ (échelle de Pauling)", "Électronégativité χ (Pauling)"], xt, yt + 7 + rh * 0.32, wm, {s: 13.5, w: 800, a: "left"}); D.fit(ctx, ["glisse un élément sur un atome, ou clique-le", "glisse un élément sur un atome"], xt, yt + 7 + rh * 0.76, wm, {s: 12.6, w: 700, c: D.MUT, a: "left"});
      D.fit(ctx, ["χ augmente vers la droite et vers le haut du tableau", "χ augmente vers la droite et vers le haut"], tx0 + 4, yt + 7 + rh * 4.5, 6 * cw - 12, {s: 12.6, w: 700, c: D.MUT, a: "left"});
      /* élément en vol (démo) ou tenu (geste) */
      st.vol.forEach(function(z){ var s = G.tl.filter(function(y){ return y[0] === z[0]; })[0], u = z[2], xa = z[1] ? x1 : x0; carreau(ctx, z[0], D.lerp(s[1], xa - s[3] / 2, u), D.lerp(s[2], cy - s[4] / 2, u) - 26 * Math.sin(Math.PI * u), s[3], s[4], {c: D.ORANGE, haut: 1}); });
      if (st.dr && st.dr.mv) carreau(ctx, st.dr.e, st.dr.x - cw / 2, st.dr.y - rh / 2, cw - 4, rh - 3, {c: D.ORANGE, haut: 1});
      V.end();
      /* ---- cases et note ---- */
      var vu = !on || st.res, moins = I.sens > 0 ? I.B : I.A, plus = I.sens > 0 ? I.A : I.B;
      ro.set(0, vu ? D.fx(I.d, 2) : "?"); ro.set(1, vu ? I.type : "?"); ro.set(2, !vu ? "?" : I.mm ? "—" : D.fx(100 * I.pI, 0) + " %"); ro.set(3, !vu ? "?" : I.mm ? "—" : !I.sens ? "aucun" : plus + " → " + moins);
      var fin = " Les points montrent les positions successives des deux électrons partagés (modèle simplifié, tailles schématiques).", m1 = MET[I.A] || MET[I.B];
      if (!vu) nt("Compare les deux électronégativités dans le tableau : vers quel atome le nuage va-t-il glisser ?" + fin);
      else if (I.mm) nt(I.A + " et " + I.B + " sont deux métaux : leurs électrons de valence sont partagés par tout le solide (liaison métallique). Le classement par Δχ ne s'applique pas. Choisis au moins un non-métal.", "warn");
      else if (I.ion) nt("Transfert presque complet du doublet vers " + moins + " : le métal et le non-métal forment des ions, rangés dans un réseau cristallin. Pourtant le caractère ionique estimé n'est pas de 100 %." + fin, "ok");
      else if (I.d > 1.7 && !m1) nt("Δχ dépasse 1,7, mais " + I.A + " et " + I.B + " sont deux non-métaux : la liaison reste covalente, très polaire, et le doublet est déplacé vers " + moins + ". La limite de 1,7 est une convention, pas une frontière." + fin, "warn");
      else if (m1 && I.d >= 1.2) nt("Doublet nettement déplacé vers " + moins + ", qui porte δ−. Avec un métal, la limite de 1,7 est indicative : LiI (Δχ = 1,68) et NaH (Δχ = 1,27) sont des solides ioniques." + fin, "warn");
      else if (I.d >= 0.4) nt("Liaison covalente polaire : doublet déplacé vers " + moins + ", qui porte δ−." + fin, "ok");
      else nt((I.sens ? "Δχ est petit : le doublet est partagé presque également." : "Même électronégativité : le doublet est partagé également, sans pôle δ+ ni δ−.") + fin, "ok");
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { st.tr += dt; st.e = D.ease(D.u(st.tr, 0, 0.7)); } render(); }).play();
  }
});
})();
/* </v8 uc-c02-electronegativite> */
})();
