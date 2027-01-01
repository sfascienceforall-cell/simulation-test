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
/* Chimie BA1 · compléments · chapitre 7 : cinétique et mécanismes */
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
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
/* UCE : aides du lot « cinétique et cryoscopie » (26/12/2026) : nombres, bandeau, instruments, graphe ; même bloc dans chaque fichier, le premier chargé sert */
window.UCE = window.UCE || (function(){
  var X = {}, D = X.D = Object.create(window.LABC);
  /* textes : indices et exposants dessinés avec les vrais chiffres de la police, surélevés ou abaissés (« 10⁻³ », « SO₄²⁻ », « U_s », « R_{ch} », « 10^{2,8} ») ; les caractères Unicode ⁰⁴⁻ viennent d'une autre police et s'alignent mal */
  var UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", DN = "₀₁₂₃₄₅₆₇₈₉", KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {};
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)|\^\{([^}]*)\}|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)|([₀₁₂₃₄₅₆₇₈₉]+)/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]);
      out.push(m[1] != null ? [m[1], 1] : m[2] != null ? [m[2], 1] : m[3] != null ? [m[3], 2] : m[4] != null ? [m[4].replace(/./g, function(c){ return c === "⁻" ? "−" : c === "⁺" ? "+" : UP.indexOf(c); }), 2] : [m[5].replace(/./g, function(c){ return DN.indexOf(c); }), 1]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (Object.keys(PC).length > 3000) PC = {}; return (PC[t] = out); }
  D.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = D.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  D.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = D.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = D.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width; }); }
    if (o.halo) D.raw(ctx, function(){ ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; pass(1); }); ctx.fillStyle = o.c || D.INK; pass(0); ctx.restore(); return tw; };
  D.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, w = D.tagW(ctx, t, o), h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, nk = D.dk(ctx) && !o.bg;
    D.raw(ctx, function(){ D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = nk ? D.N.tag : o.bg || "rgba(255,255,255,.94)"; ctx.fill(); }); ctx.strokeStyle = nk && !o.stroke ? D.N.edge : o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.stroke();
    D.T(ctx, t, x0 + 7, y + 0.5, {s:s, w:o.w || 800, c:o.c || D.INK, a:"left"}); return w; };
  D.tagW = function(ctx, t, o){ o = o || {}; return D.tw(ctx, t, o.s || 12, o.w || 800) + 14; };
  /* horloge réelle : la démo garde son rythme même si la page dessine lentement */
  X.clock = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  X.u = function(t, a, b){ return D.clamp((t - a) / (b - a), 0, 1); };
  X.hs = function(i, s){ var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  /* ---- nombres : d décimales (zéros gardés), n chiffres significatifs, puissances de dix ---- */
  X.fx = function(v, d){ var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? "−" : "") + s.replace(".", ","); };
  X.th = function(n){ return String(n).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); };   /* 1 000 : espace fine */
  X.sup = function(n){ return String(n).replace("-", "⁻").replace(/\d/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; }); };
  X.rd = function(x, n){ return x === 0 ? 0 : +Number(x).toPrecision(n); };   /* valeur arrondie telle qu'affichée */
  X.ex = function(x){ return +Number(x).toExponential(12).split("e")[1]; };
  X.sci = function(x, n){ var p = Number(x).toExponential(n - 1).split("e"); return (p[0].charAt(0) === "-" ? "−" : "") + p[0].replace("-", "").replace(".", ",") + (+p[1] === 0 ? "" : "·10" + X.sup(+p[1])); };
  /* n chiffres significatifs : écriture décimale entre 0,01 et 10ⁿ, sinon puissance de dix */
  X.sg = function(x, n){ if (x === 0) return "0"; var r = X.rd(x, n), e = +Math.abs(r).toExponential().split("e")[1]; return e >= -2 && e < n ? X.fx(r, n - 1 - e) : X.sci(r, n); };
  /* rapport en clair : « 630 », « 4 300 », puis puissance de dix */
  X.fois = function(f){ return f < 9950 ? X.th(+f.toPrecision(2)) : X.sci(f, 2); };
  X.htm = function(s){ return String(s).replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, function(m, q){ return "10<sup>" + q.replace(/⁻/g, "−").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(d); }) + "</sup>"; }); };
  /* plus petit nombre de chiffres (n0 à n1) pour lequel ok(n) est vrai : l'opération écrite redonne le résultat écrit */
  X.fit = function(ok, n0, n1){ for (var n = n0; n <= n1; n++) if (ok(n)) return n; return n1; };
  /* ---- textes ---- */
  X.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (D.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  X.fit2 = function(ctx, t, w, s){ while (s > 11 && D.tw(ctx, t, s, 800) > w) s -= 0.5; return s; };   /* corps qui tient dans la largeur */
  X.segW = function(ctx, P, s, w){ var v = 0; P.forEach(function(p){ v += D.tw(ctx, p[0], s, w || 800); }); return v; };
  X.seg = function(ctx, P, x, y, s, a, halo){ var w = X.segW(ctx, P, s), x0 = a === "right" ? x - w : a === "center" ? x - w / 2 : x; P.forEach(function(p){ x0 += D.T(ctx, p[0], x0, y, {s:s, w:800, a:"left", c:p[1] || D.INK, halo:halo, hw:4.5}); }); return w; };
  /* écarte des entités pour qu'aucune n'en touche une autre : E = [{x, y, c:[[dx, dy, r, …], …] (disques), m (mobilité, 0 = fixe), g (groupe : pas de répulsion entre soi)}], gap = écart minimal, box(e) ramène dans le cadre */
  X.sep = function(E, gap, n, box){ var i, j, it, mv, a, b, p, q, P, best, nx, ny, d, ux, uy, wa;
    E.forEach(function(e){ e.R = 0; e.c.forEach(function(z){ e.R = Math.max(e.R, Math.hypot(z[0], z[1]) + z[2]); }); });
    for (it = 0; it < n; it++){ mv = 0;
      for (i = 0; i < E.length; i++) for (j = i + 1; j < E.length; j++){ a = E[i]; b = E[j]; if ((!a.m && !b.m) || (a.g != null && a.g === b.g)) continue; ux = b.x - a.x; uy = b.y - a.y; d = a.R + b.R + gap; if (ux > d || ux < -d || uy > d || uy < -d) continue;
        best = 0; for (p = 0; p < a.c.length; p++) for (q = 0; q < b.c.length; q++){ P = b.c[q]; var ex = ux + P[0] - a.c[p][0], ey = uy + P[1] - a.c[p][1], dd = Math.sqrt(ex * ex + ey * ey), pen = a.c[p][2] + P[2] + gap - dd; if (pen > best){ best = pen; if (dd < 1e-3){ ex = Math.cos(i + 2 * j); ey = Math.sin(i + 2 * j); dd = 1; } nx = ex / dd; ny = ey / dd; } }
        if (best > 0){ mv = Math.max(mv, best); wa = a.m / (a.m + b.m); a.x -= nx * best * wa; a.y -= ny * best * wa; b.x += nx * best * (1 - wa); b.y += ny * best * (1 - wa); } }
      if (box) E.forEach(function(e){ if (e.m) box(e); });
      if (mv < 0.04) break; }
    return E; };
  X.inDisk = function(x, y, r){ return function(e){ for (var k = 0; k < 2; k++) e.c.forEach(function(z){ var dx = e.x + z[0] - x, dy = e.y + z[1] - y, d = Math.hypot(dx, dy), o = d + z[2] - r; if (o > 0){ e.x -= dx / d * o; e.y -= dy / d * o; } }); }; };
  X.inRect = function(x0, y0, x1, y1){ return function(e){ var a = 0, b = 0, c = 0, d = 0; e.c.forEach(function(z){ a = Math.max(a, x0 - (e.x + z[0] - z[2])); b = Math.max(b, e.x + z[0] + z[2] - x1); c = Math.max(c, y0 - (e.y + z[1] - z[2])); d = Math.max(d, e.y + z[1] + z[2] - y1); }); e.x += a - b; e.y += c - d; }; };
  X.halo = function(ctx){ return D.dk(ctx) ? D.N.card : "rgba(255,255,255,.95)"; };   /* liseré à la couleur de la carte, clair ou nuit */
  /* bandeau du haut : grande valeur (segments colorés), phrase (de la plus longue à la plus courte), pastille à droite ; renvoie le y suivant */
  X.head = function(ctx, W, big, small, chip, o){ o = o || {};
    var mob = W < 420, hh = 72, s = mob ? 23 : 27, cs = mob ? 12 : 13, ct = null; if (typeof big === "string") big = [[big]];
    D.card(ctx, 10, 10, W - 20, hh);
    /* variantes : {a:[segments longs, segments courts]} ; la première qui tient dans la largeur mesurée (à 19 px au moins) */
    if (big.a){ var bl = big.a, bi = 0; while (bi < bl.length - 1 && X.segW(ctx, bl[bi], 20) > W - 50) bi++; big = bl[bi]; }
    if (chip && chip.t) (Array.isArray(chip.t) ? chip.t : [chip.t]).some(function(t){ if (X.segW(ctx, big, mob ? 20 : 24) + D.tagW(ctx, t, {s:cs}) + 12 <= W - 50){ ct = t; return true; } return false; });
    var cw = ct ? D.tagW(ctx, ct, {s:cs}) + 12 : 0;
    while (s > 16 && X.segW(ctx, big, s) + cw > W - 50) s -= 0.5;
    X.seg(ctx, big, 24, 10 + hh * 0.38, s, "left");
    if (cw) D.tag(ctx, ct, W - 22, 10 + hh * 0.38, {s:cs, a:"right", c:chip.c, stroke:chip.c});
    var ss = mob ? 13 : 14, sw = o.sw || 600, t = X.pick(ctx, small, ss, sw, W - 46); while (ss > 11 && D.tw(ctx, t, ss, sw) > W - 46) ss -= 0.5;
    D.T(ctx, t, 24, 10 + hh * 0.76, {s:ss, w:sw, a:"left", c:o.sc || D.MUT});
    return 10 + hh + 8;
  };
  /* titre d'étape en haut d'une scène (deux lignes au plus) */
  X.step = function(ctx, t, x, y, mw, c, s){ s = s || 16; while (s > 14 && D.tw(ctx, t, s, 800) > mw) s -= 0.5; var L = [t];
    if (D.tw(ctx, t, s, 800) > mw){ var w = t.split(" "), l = ""; while (w.length > 1 && D.tw(ctx, (l + " " + w[0]).trim(), s, 800) <= mw) l = (l + " " + w.shift()).trim(); L = [l, w.join(" ")]; }
    L.forEach(function(q, j){ D.T(ctx, q, x, y + j * (s + 4), {s:s, w:800, a:"left", c:c || D.INK, halo:X.halo(ctx), hw:5}); }); return y + (L.length - 1) * (s + 4) + s / 2; };
  /* ---- verrerie ---- */
  X.LIQ = function(dk, a){ a = a == null ? 1 : a; return dk ? "rgba(90,140,200," + (0.30 * a).toFixed(3) + ")" : "rgba(196,221,243," + (0.75 * a).toFixed(3) + ")"; };
  X.bench = function(ctx, x0, x1, y){ D.line(ctx, [[x0, y], [x1, y]], D.dk(ctx) ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.18)", 1.5); };
  /* graphe dans une carte : quadrillage léger, axes, graduations [[v, texte], …] ; renvoie {X, Y, ix, iy, L, R, T, B} */
  X.plot = function(ctx, o){ var dk = D.dk(ctx), L = o.L, R = o.R, T = o.T, B = o.B, a = {L:L, R:R, T:T, B:B};
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); };
    a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    ctx.strokeStyle = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; ctx.lineWidth = 1;
    D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; (o.xt || []).forEach(function(t){ ctx.beginPath(); ctx.moveTo(a.X(t[0]), T); ctx.lineTo(a.X(t[0]), B); ctx.stroke(); }); (o.yt || []).forEach(function(t){ ctx.beginPath(); ctx.moveTo(L, a.Y(t[0])); ctx.lineTo(R, a.Y(t[0])); ctx.stroke(); }); });
    (o.xt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], a.X(t[0]), B + (o.ty || 12), {s:12, w:600, c:D.MUT}); }); (o.yt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], L - (o.tx || 7), a.Y(t[0]), {s:12, w:600, c:D.MUT, a:"right"}); });
    D.line(ctx, [[L, T - 5], [L, B], [R, B]], "#5f6b7a", 1.4);
    if (o.yl) D.T(ctx, o.yl, o.ylx == null ? L - 26 : o.ylx, T - 16, {s:13, w:800, c:D.INK, a:"left"}); if (o.xl) D.T(ctx, o.xl, R, B + 27, {s:13, w:800, c:D.INK, a:"right"});
    return a; };
  X.clipFn = function(ctx, a, fn){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L + 1, a.B - a.T + 3); ctx.clip(); fn(); ctx.restore(); };
  X.pts = function(a, f, x0, x1, n){ var P = []; for (var i = 0; i <= n; i++){ var x = x0 + (x1 - x0) * i / n; P.push([a.X(x), a.Y(f(x))]); } return P; };
  /* point du graphe : cercle blanc cerclé */
  X.dot = function(ctx, x, y, col, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.stroke(); };
  /* boule cerclée, avec un signe au centre */
  X.ball = function(ctx, x, y, r, col, t, ts, tc){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, col); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); if (t) D.T(ctx, t, x, y + 0.5, {s:ts || 11, w:800, c:tc || "#ffffff"}); }); };
  /* chronomètre : couronne, trotteuse à la fraction f du tour */
  X.chrono = function(ctx, x, y, r, f){ var dk = D.dk(ctx); D.raw(ctx, function(){
    ctx.fillStyle = D.lin(ctx, x - 4, 0, x + 4, 0, [[0, "#6d7a8c"], [0.5, "#c3ccd8"], [1, "#5c6878"]]); D.rr(ctx, x - 3.5, y - r - 8, 7, 9, 2); ctx.fill(); D.rr(ctx, x - 7, y - r - 11, 14, 5, 2.5); ctx.fill();
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = D.lin(ctx, x - r, y - r, x + r, y + r, [[0, "#e8edf3"], [1, "#8d99a9"]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore();
    ctx.fillStyle = dk ? "#101b2c" : "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r - 4, 0, 6.2832); ctx.fill();
    var R = r - 4, a = f * 6.2832 - 1.5708; ctx.fillStyle = dk ? "rgba(255,170,90,.22)" : "rgba(224,138,30,.18)"; if (f > 0){ ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 1, -1.5708, a); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 1.3; for (var i = 0; i < 12; i++){ var b = i * 0.5236, q = i % 3 ? 3 : 5; ctx.beginPath(); ctx.moveTo(x + Math.cos(b) * (R - 1.5), y + Math.sin(b) * (R - 1.5)); ctx.lineTo(x + Math.cos(b) * (R - 1.5 - q), y + Math.sin(b) * (R - 1.5 - q)); ctx.stroke(); }
    ctx.strokeStyle = "#e0602a"; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * 4, y - Math.sin(a) * 4); ctx.lineTo(x + Math.cos(a) * (R - 5), y + Math.sin(a) * (R - 5)); ctx.stroke(); ctx.fillStyle = dk ? "#dfe8f5" : "#13233a"; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 6.2832); ctx.fill(); }); };
  /* lignes de calcul : segments [texte, couleur], ou {a:[version longue, …, version courte]} : la première qui tient à la largeur mesurée ; corps réduit en dernier recours ; mi = corps minimal des versions longues (exposants lisibles) */
  X.lines = function(ctx, L, x, y, dy, mw, s, a){ L.forEach(function(q, j){ if (!q) return; if (q.a){ var i = 0; while (i < q.a.length - 1 && (X.segW(ctx, q.a[i], q.mi && i < q.a.length - 1 ? q.mi : Math.max(12.5, s - 2)) > mw || (q.mi > s && i < q.a.length - 1))) i++; q = q.a[i]; } var z = s; while (z > 11 && X.segW(ctx, q, z) > mw) z -= 0.5; X.seg(ctx, q, x, y + j * dy, z, a || "left"); }); };
  /* place libre pour une étiquette de w × s px (alignée à gauche) : parmi les candidates [x, y], celle que les courbes L et les cadres O [x0, y0, x1, y1] gênent le moins */
  X.place = function(C, w, s, L, O, B){ var best = 1e9, r = C[0]; C.forEach(function(q, j){ var x0 = q[0] - 3, x1 = q[0] + w + 3, y0 = q[1] - s * 0.62, y1 = q[1] + s * 0.62, n = j * 0.01; if (x0 < B[0] || x1 > B[2] || y0 < B[1] || y1 > B[3]) n += 1000;
      O.forEach(function(o){ if (x0 < o[2] && x1 > o[0] && y0 < o[3] && y1 > o[1]) n += 100; });
      L.forEach(function(P){ for (var i = 1; i < P.length; i++){ var m = Math.max(1, Math.ceil(Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) / 4)); for (var k = 0; k < m; k++){ var x = D.lerp(P[i - 1][0], P[i][0], k / m), y = D.lerp(P[i - 1][1], P[i][1], k / m); if (x > x0 && x < x1 && y > y0 && y < y1) n += 1; } } });
      if (n < best){ best = n; r = q; } }); r.n = best; return r; };
  /* titre d'étape d'une scène : variantes de la plus longue à la plus courte, durée minimale garantie */
  X.msg = function(ctx, o, m, W, y, c, T, force){ var s = W < 420 ? 15 : 17; m = X.hold(o, m, T, force); X.step(ctx, X.pick(ctx, m, s - 1, 800, W - 46), 24, y, W - 46, c || D.INK, s); };
  /* un message reste affiché 1,2 s au moins : o garde le message en cours ; force = geste de l'élève ou début d'une étape */
  X.hold = function(o, m, T, force){ var k = String(Array.isArray(m) ? m[0] : m); if (force || o.k == null || T < o.T || (k !== o.k && T - o.T >= 1.2)){ if (k !== o.k){ o.T = T; } o.k = k; o.m = m; } else if (k === o.k) o.m = m; return o.m; };
  /* graduations « rondes » : pas 1, 2 ou 5 × 10ⁿ, n intervalles au plus */
  X.step125 = function(span, n){ var r = span / n, p = Math.pow(10, Math.floor(Math.log(r) / Math.LN10 + 1e-9)), m = r / p; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * p; };
  X.ticks = function(a, b, n, one){ var s = X.step125(b - a, n), d = Math.max(0, -Math.floor(Math.log(s) / Math.LN10 + 1e-9)), T = [], v; for (v = Math.ceil(a / s - 1e-9) * s; v <= b + s * 1e-6; v += s) T.push([v, X.fx(+v.toFixed(d), d)]); return T; };
  X.inBox = function(R, p, m){ m = m || 0; return R && p.x >= R[0] - m && p.x <= R[2] + m && p.y >= R[1] - m && p.y <= R[3] + m; };
  return X;
})();
/* BKV : bécher en volume du labo épuré (lot K2, 25/12/2026) : verre teinté, liquide en dégradé, ménisque, graduations, reflet doux le long de la paroi ; même bloc dans chaque fichier, le premier chargé sert */
window.BKV = window.BKV || (function(){
  var X = {};
  function body(ctx, x, y, w, h, close){ ctx.beginPath(); ctx.moveTo(x - 6, y - 3); ctx.quadraticCurveTo(x, y - 1, x, y + 6); ctx.lineTo(x, y + h - 9); ctx.quadraticCurveTo(x, y + h, x + 9, y + h); ctx.lineTo(x + w - 9, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 9); ctx.lineTo(x + w, y); if (close) ctx.closePath(); }
  function inner(ctx, x, y, w, h){ ctx.beginPath(); ctx.moveTo(x + 2, y); ctx.lineTo(x + 2, y + h - 9); ctx.quadraticCurveTo(x + 2, y + h - 2, x + 9, y + h - 2); ctx.lineTo(x + w - 9, y + h - 2); ctx.quadraticCurveTo(x + w - 2, y + h - 2, x + w - 2, y + h - 9); ctx.lineTo(x + w - 2, y); ctx.closePath(); }
  /* o = {behind(ly), inside(ly), ticks (défaut vrai), shadow (défaut vrai)} ; renvoie la hauteur du liquide (y) */
  X.draw = function(ctx, D, x, y, w, h, lvl, fill, o){
    o = o || {}; var ly = y + h - (h - 4) * lvl, dk = D.dk(ctx);
    if (o.shadow !== false) D.shadow(ctx, x + w / 2, y + h + 4, w * 0.58, 6, 0.24);
    D.raw(ctx, function(){
      ctx.save(); inner(ctx, x, y, w, h); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "rgba(160,190,230,.12)"], [0.5, "rgba(160,190,230,.04)"], [1, "rgba(160,190,230,.12)"]] : [[0, "rgba(206,220,236,.55)"], [0.5, "rgba(250,252,255,.30)"], [1, "rgba(206,220,236,.55)"]]); ctx.fill(); ctx.restore();
    });
    if (o.behind) o.behind(ly);
    ctx.save(); inner(ctx, x, y, w, h); ctx.clip();
    D.raw(ctx, function(){ ctx.fillStyle = fill; ctx.fillRect(x, ly, w, y + h - ly);
      ctx.fillStyle = D.lin(ctx, 0, ly, 0, y + h, dk ? [[0, "rgba(255,255,255,.10)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.18)"]] : [[0, "rgba(255,255,255,.35)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(10,40,80,.10)"]]); ctx.fillRect(x, ly, w, y + h - ly);
      ctx.fillStyle = dk ? "rgba(230,240,255,.35)" : "rgba(255,255,255,.85)"; ctx.fillRect(x, ly - 0.5, w, 1.6);
      ctx.fillStyle = dk ? "rgba(0,0,0,.15)" : "rgba(10,40,80,.07)"; ctx.fillRect(x, ly + 1.1, w, 1.4); });
    if (o.inside) o.inside(ly);
    ctx.restore();
    D.raw(ctx, function(){
      /* fond épais */
      ctx.save(); inner(ctx, x, y, w, h); ctx.clip(); ctx.fillStyle = dk ? "rgba(160,190,230,.14)" : "rgba(120,145,175,.16)"; ctx.fillRect(x, y + h - 6, w, 6); ctx.restore();
      /* reflet : halo allongé, très doux, le long de la paroi droite (s'éteint en haut et en bas) */
      var rcx = x + w - 11, rcy = y + h * 0.52, rw = 9, rh2 = h * 0.4;
      ctx.save(); ctx.translate(rcx, rcy); ctx.scale(1, rh2 / rw);
      var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rw); g.addColorStop(0, dk ? "rgba(220,235,255,.16)" : "rgba(255,255,255,.62)"); g.addColorStop(0.55, dk ? "rgba(220,235,255,.07)" : "rgba(255,255,255,.28)"); g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rw, 0, 6.2832); ctx.fill(); ctx.restore();
      /* paroi gauche : léger liseré clair (épaisseur du verre) */
      ctx.strokeStyle = dk ? "rgba(220,235,255,.10)" : "rgba(255,255,255,.7)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + 3.5, y + 8); ctx.lineTo(x + 3.5, y + h - 10); ctx.stroke();
      /* contour */
      body(ctx, x, y, w, h); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
      /* graduations */
      if (o.ticks !== false) for (var i = 1; i <= 4; i++){ var gy = y + h - i * (h - 8) / 5.2; ctx.strokeStyle = dk ? "rgba(200,215,235,.35)" : "rgba(19,35,58,.32)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 7, gy); ctx.lineTo(x + (i % 2 ? 14 : 20), gy); ctx.stroke(); }
    });
    return ly;
  };
  return X;
})();
(function(){
var P = function(){ return SFA.draw.palette; };
var R = 8.314;
var X = window.UCE, D = X.D, LN10 = Math.LN10;
/* bain thermostaté sur plaque : cuve (tx, ty, tw, th), plaque dessous (ph) avec afficheur ; inside() dessine ce qui trempe, avant l'eau ; tr en kelvins */
function bain(ctx, tx, ty, tw, th, ph, tr, T, inside){
  var dk = D.dk(ctx), pyy = ty + th + 2, heat = X.u(tr, 273, 373), yw = ty + 14, i, sm = tw < 120;
  D.shadow(ctx, tx + tw / 2, pyy + ph + 4, tw * 0.55, 6, 0.22); D.box(ctx, tx - 2, pyy, tw + 4, ph, "#e6eaf0", 8);
  D.raw(ctx, function(){ ctx.fillStyle = D.rgba(heat > 0.35 ? "#e2552f" : "#6aa6dc", D.clamp(0.25 + 1.1 * Math.abs(heat - 0.35), 0, 0.95)); D.rr(ctx, tx + 9, pyy + 1.5, tw - 18, 3.5, 1.75); ctx.fill();
    ctx.fillStyle = D.lin(ctx, 0, yw, 0, ty + th, dk ? [[0, "rgba(70,130,200,.30)"], [1, "rgba(50,100,170,.42)"]] : [[0, "rgba(196,223,245,.75)"], [1, "rgba(170,206,237,.85)"]]); D.rr(ctx, tx + 2, yw, tw - 4, ty + th - yw, 6); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(tx + 3, yw, tw - 6, 1.6); });
  inside(yw);
  D.raw(ctx, function(){
    if (tr < 281){ ctx.globalAlpha = X.u(281 - tr, 0, 5); [[0.12, 0.05], [0.88, -0.06]].forEach(function(q, j){ var z = sm ? 12 : 15; ctx.save(); ctx.translate(tx + q[0] * tw, yw + 5 + Math.sin(T * 1.1 + j) * 1.2); ctx.rotate(q[1] * 3 + Math.sin(T * 0.7 + j) * 0.05); ctx.fillStyle = D.lin(ctx, -z / 2, -z / 2, z / 2, z / 2, [[0, "#ffffff"], [1, "#b9d8f0"]]); D.rr(ctx, -z / 2, -z / 2, z, z, 4); ctx.fill(); ctx.strokeStyle = "rgba(80,130,180,.6)"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }); ctx.globalAlpha = 1; }
    if (tr > 325){ var v = X.u(tr, 320, 350), col = dk ? "rgba(210,225,245," : "rgba(105,125,152,"; ctx.lineCap = "round"; [0.12, 0.88].forEach(function(q, j){ var f = (T * 0.4 + j * 0.5) % 1, x = tx + q * tw, y = ty + 8 - f * 12, w = 3 * Math.sin(T * 1.6 + j); ctx.strokeStyle = col + (0.6 * v * Math.sin(Math.PI * f)).toFixed(3) + ")"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 5 + w, y - 6, x - 5 - w, y - 12, x + w, y - 19); ctx.stroke(); }); }
    ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, ty + th - 7); ctx.quadraticCurveTo(tx, ty + th, tx + 7, ty + th); ctx.lineTo(tx + tw - 7, ty + th); ctx.quadraticCurveTo(tx + tw, ty + th, tx + tw, ty + th - 7); ctx.lineTo(tx + tw, ty); ctx.stroke(); });
  var lw = sm ? 52 : 74; D.lcd(ctx, tx + 7, pyy + 8, lw, ph - 14, Math.round(tr) + " K", sm ? 13.5 : 16); D.T(ctx, Math.round(tr - 273.15) + " °C", tx + lw + 13, pyy + ph / 2 + 2, {s:sm ? 12.5 : 15, w:800, a:"left"});
}
/* erlenmeyer : base (x, yb), largeur w, hauteur h, solution de couleur col jusqu'à la fraction lv de la hauteur ; dans(yl) dessine dans la solution */
function erlen(ctx, x, yb, w, h, col, lv, T, dans){
  var dk = D.dk(ctx), nw = w * 0.17, nh = h * 0.34, yl = yb - h * lv;
  function path(){ ctx.beginPath(); ctx.moveTo(x - nw, yb - h); ctx.lineTo(x - nw, yb - h + nh); ctx.lineTo(x - w / 2 + 3, yb - 9); ctx.quadraticCurveTo(x - w / 2 - 1, yb, x - w / 2 + 9, yb); ctx.lineTo(x + w / 2 - 9, yb); ctx.quadraticCurveTo(x + w / 2 + 1, yb, x + w / 2 - 3, yb - 9); ctx.lineTo(x + nw, yb - h + nh); ctx.lineTo(x + nw, yb - h); }
  D.raw(ctx, function(){ ctx.save(); path(); ctx.closePath(); ctx.fillStyle = dk ? "#22324a" : "#f7fafd"; ctx.fill(); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(x - w, yl, 2 * w, h); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "rgba(255,255,255," + (dk ? 0.08 : 0.35) + ")"], [0.45, "rgba(255,255,255,0)"], [1, "rgba(10,30,70,.16)"]]); ctx.fillRect(x - w, yl, 2 * w, h); ctx.fillStyle = "rgba(255,255,255," + (dk ? 0.3 : 0.8) + ")"; ctx.fillRect(x - w, yl - 0.5, 2 * w, 1.6); if (dans) dans(yl);
    /* barreau aimanté qui tourne */
    var bl = w * 0.15 * Math.abs(Math.cos(T * 7)) + 3; ctx.fillStyle = "#f4f7fb"; D.rr(ctx, x - bl, yb - 8, 2 * bl, 5.5, 2.7); ctx.fill(); ctx.strokeStyle = "rgba(60,80,110,.55)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    path(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - nw - 3, yb - h); ctx.lineTo(x + nw + 3, yb - h); ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255," + (dk ? 0.25 : 0.75) + ")"; ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - nw * 0.62, yb - h + 7); ctx.lineTo(x - nw * 0.62, yb - h + nh - 2); ctx.lineTo(x - w * 0.33, yb - h * 0.24); ctx.stroke(); });
}

/* ---------- 1. Vitesses initiales : deux béchers, deux tangentes, un ordre ---------- */
var REAC = {
  r1:{n:"I", m:2, n2:1, k:2.5},
  r2:{n:"II", m:1, n2:2, k:1.25},
  r3:{n:"III", m:1, n2:0, k:0.030},
  r4:{n:"IV", m:0, n2:2, k:0.125}
};
var EXP = [[0.08, 0.12], [0.08, 0.24], [0.16, 0.12], [0.20, 0.24]];
var NOISE = [1.000, 1.012, 0.991, 1.007];   /* dispersion des mesures : environ 1 % */
var UNK = ["mol/(L·s)", "s⁻¹", "L/(mol·s)", "L²/(mol²·s)", "L³/(mol³·s)"];
SFA.sim({
  id:"uc-c07-vitesses-initiales", ch:"c07", tag:"Méthode des vitesses initiales",
  titre:"Trouver les ordres partiels dans un tableau d’expériences",
  resume:"Deux béchers, une seule concentration qui change : compare les tangentes à l’origine et lis l’ordre.",
  but:"La réaction A + B → P colore la solution en violet : c’est la couleur de P. On lance deux expériences en même temps : la tangente à l’origine de chaque courbe donne la vitesse initiale v₀. Si une seule concentration a changé, le rapport des v₀ donne l’ordre. Clique deux colonnes du tableau pour choisir les expériences, puis teste ta loi de vitesse sur les quatre.",
  aRetenir:"Quand [A] est multipliée par r et que [B] ne change pas, v₀ est multipliée par r<sup>m</sup> : m = log(v₀₂/v₀₁)/log r. L’ordre se lit dans les mesures, JAMAIS dans l’équation bilan (sauf si la réaction est une étape élémentaire). k se calcule ensuite : k = v₀/([A]<sup>m</sup>[B]<sup>n</sup>).",
  piege:"Erreurs classiques : comparer deux expériences où DEUX concentrations ont changé (comme 1 et 4), ou déduire l’ordre des coefficients stœchiométriques. Une vitesse insensible à [B] signifie ordre 0 en B (pas « ordre 1 »).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var sc = k.seg("Réaction A + B → P (loi de vitesse cachée)", [["r1", "I"], ["r2", "II"], ["r3", "III"], ["r4", "IV"]], "r2", function(){ demo.stop(); st.cfg = -1; st.mes = [0, 0, 0, 0]; gm.set("x"); gn.set("x"); launch([0, 1]); });
    var gm = k.seg("Ton hypothèse : ordre m en A", [["x", "?"], ["0", "0"], ["1", "1"], ["2", "2"]], "x", hyp);
    var gn = k.seg("Ton hypothèse : ordre n en B", [["x", "?"], ["0", "0"], ["1", "1"], ["2", "2"]], "x", hyp);
    k.button("Refaire la mesure", function(){ demo.stop(); launch(st.q); }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.cfg = -1; });
    var ro = k.readouts(["Rapport des v₀", "Ordre trouvé", "k calculé", "Écart maximal prédiction/mesure"]);
    var nt = k.note("", "");
    var RD = 4.2, FIN = RD + 5, st = {M:{}, F:true, t:0, cfg:-1, q:[0, 1], r:0, T:0, mes:[0, 0, 0, 0], play:true, drag:false, verif:false}, G = {cols:[]}, tick = X.clock(), PC = {};
    function launch(q){ st.q = q; st.r = 0; st.play = true; st.verif = false; st.kc = 0; st.F = true; }
    function hyp(){ if (demo.on){ demo.stop(); st.mes = [1, 1, 1, 1]; st.r = FIN; } }
    function v0(s, i){ return X.rd(s.k * Math.pow(EXP[i][0], s.m) * Math.pow(EXP[i][1], s.n2) * NOISE[i], 3); }   /* une mesure = la valeur lue, à 3 chiffres : tous les calculs partent d’elle */
    /* durée filmée pour une paire : le bécher le plus rapide consomme environ 60 % de son réactif limitant */
    function dur(s, q){ var t = Math.min.apply(null, q.map(function(i){ return 0.62 * Math.min(EXP[i][0], EXP[i][1]) / v0(s, i); })), L = [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 60, 80], j = 0; while (j < L.length - 1 && L[j] < t * 0.98) j++; return L[j]; }
    /* [P](t) : loi de vitesse intégrée pas à pas (Runge-Kutta 4), arrêtée quand un réactif est épuisé */
    function curve(key, i, T){ var id = key + i + "/" + T; if (PC[id]) return PC[id]; var s = REAC[key], A0 = EXP[i][0], B0 = EXP[i][1], N = 600, h = T / N, y = 0, Y = [0], lim = Math.min(A0, B0), kk = v0(s, i) / (Math.pow(A0, s.m) * Math.pow(B0, s.n2)), j;
      function f(p){ var a = A0 - p, b = B0 - p; return a <= 0 || b <= 0 ? 0 : kk * Math.pow(a, s.m) * Math.pow(b, s.n2); }
      for (j = 0; j < N; j++){ var k1 = f(y), k2 = f(y + h * k1 / 2), k3 = f(y + h * k2 / 2), k4 = f(y + h * k3); y = Math.min(lim, y + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6); Y.push(y); }
      return (PC[id] = Y); }
    function at(Y, u){ var x = D.clamp(u, 0, 1) * (Y.length - 1), j = Math.min(Y.length - 2, Math.floor(x)); return D.lerp(Y[j], Y[j + 1], x - j); }
    c.pointer(function(type, p){
      var col = -1; G.cols.forEach(function(z, i){ if (X.inBox(z, p, 0)) col = i; }); var on = X.inBox(G.plot, p, 8);
      if (type === "move"){ c.cv.style.cursor = col >= 0 ? "pointer" : on ? "ew-resize" : "default"; return; }
      if (type === "down" && col >= 0){ var l = demo.on || st.r > RD ? null : st.der; demo.stop();   /* deux clics rapprochés = la paire voulue ; un seul clic = comparer à l'expérience de gauche */
        launch(l != null && l !== col ? [l, col] : st.q.indexOf(col) >= 0 ? [col, st.q[0] === col ? st.q[1] : st.q[0]] : [st.q[0], col]); st.der = col; render(); return; }
      if (type === "down" && on){ demo.stop(); st.F = true; st.kc = 0; st.drag = true; st.play = false; st.verif = false; }
      if (st.drag && type !== "up"){ st.r = D.clamp(G.ax.ix(p.x) / G.ax.T1, 0.001, 1) * RD; render(); }
      if (type === "up" && st.drag){ st.drag = false; st.play = true; }
    });
    /* places des particules d'un bécher : grille lâche, mélangée ; chaque A est associée à une B voisine */
    var PL = {};
    function places(nA, nB, w, h){ var id = [nA, nB, Math.round(w), Math.round(h)].join("/"); if (PL[id]) return PL[id];
      var N = nA + nB, nc = Math.ceil(Math.sqrt(N * w / h)), nr = Math.ceil(N / nc), L = [], i, j; while (nc * nr < N) nc++;
      for (i = 0; i < nc * nr; i++) L.push([((i % nc) + 0.5 + (X.hs(i, 3) - 0.5) * 0.35) * w / nc, (Math.floor(i / nc) + 0.5 + (X.hs(i, 4) - 0.5) * 0.35) * h / nr, X.hs(i, 9)]);
      L.sort(function(a, b){ return a[2] - b[2]; }); var A = L.slice(0, nA), B = L.slice(nA, N), prs = [];
      for (i = 0; i < Math.min(nA, nB); i++){ var best = 1e9, bj = 0, src = nA <= nB ? A : B, dst = nA <= nB ? B : A; for (j = i; j < dst.length; j++){ var d = Math.hypot(src[i][0] - dst[j][0], src[i][1] - dst[j][1]); if (d < best){ best = d; bj = j; } } var z = dst[i]; dst[i] = dst[bj]; dst[bj] = z; }
      return (PL[id] = {A:A, B:B}); }
    var CA = "#2f6fc4", CB = "#e0862a", CP = "#8a3fa8";
    function particules(ctx, x, y, w, h, i, Y, u, r){
      var nA = Math.round(EXP[i][0] * 100), nB = Math.round(EXP[i][1] * 100), Z = places(nA, nB, w, h), n = Math.min(nA, nB), E = [], j, P = at(Y, u) * 100, du = 0.42 / RD;
      function wig(q, s){ return [x + q[0] + Math.sin(st.T * 1.3 + s * 2.1) * 2.6, y + q[1] + Math.cos(st.T * 1.1 + s * 1.7) * 2.6]; }
      for (j = 0; j < Math.max(nA, nB); j++){ var a = j < nA ? wig(Z.A[j], j) : null, b = j < nB ? wig(Z.B[j], j + 50) : null, e = 0;
        if (j < n && P > j + 0.5 - 1e-9){ var lo = 0, hi = u, q; for (q = 0; q < 14; q++){ var mi = (lo + hi) / 2; if (at(Y, mi) * 100 > j + 0.5) hi = mi; else lo = mi; } e = D.clamp((u - hi) / du, 0, 1); }
        if (e >= 0.999 || (e > 0 && u >= 1)){ E.push({x:(a[0] + b[0]) / 2, y:(a[1] + b[1]) / 2, m:1, k:2, c:[[0, 0, r * 1.18]]}); continue; }
        var ee = D.ease(e), mx = a && b ? (a[0] + b[0]) / 2 : 0, my = a && b ? (a[1] + b[1]) / 2 : 0;
        if (a) E.push({x:D.lerp(a[0], mx, ee), y:D.lerp(a[1], my, ee), m:1, k:0, c:[[0, 0, r]], g:e > 0 ? "p" + j : null}); if (b) E.push({x:D.lerp(b[0], mx, ee), y:D.lerp(b[1], my, ee), m:1, k:1, c:[[0, 0, r]], g:e > 0 ? "p" + j : null}); }
      X.sep(E, 2, 12, X.inRect(x, y, x + w, y + h)); E.forEach(function(q){ X.ball(ctx, q.x, q.y, q.c[0][2], [CA, CB, CP][q.k]); }); }
    function nz(x){ var t = X.sg(x, 3); return t.indexOf(",") < 0 ? t : t.replace(/0+$/, "").replace(/,$/, ""); }   /* 3 chiffres, sans zéros inutiles : 2 ; 2,5 ; 6,25 */
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), key = sc.value, s = REAC[key], q = st.q, r = st.r, kc = st.verif ? st.kc : 0, T1 = dur(s, q), u = D.clamp(r / RD, 0, 1), ts = u * T1, i, j;
      var C0 = dk ? "#4fd0a0" : "#0f7a5c", C1 = dk ? "#ff8fb8" : "#b3246b", GR = dk ? "#4fd0a0" : D.GREEN, COL = [C0, C1], ca = dk ? "#7fb2ff" : "#1a5fa8", cb = dk ? "#ffb35c" : "#b4600a", cp = dk ? "#cf9cf0" : "#7b3fa8";
      var tg = D.ease(X.u(r, RD + 0.15, RD + 0.8)), rat = r >= RD + 1.2, ord = r >= RD + 3; if (tg >= 1) q.forEach(function(z){ st.mes[z] = 1; });
      var A = EXP[q[0]], B = EXP[q[1]], rA = B[0] / A[0], rB = B[1] / A[1], ch = Math.abs(rA - 1) > 1e-9 ? (Math.abs(rB - 1) > 1e-9 ? "AB" : "A") : "B", va = v0(s, q[0]), vb = v0(s, q[1]), rv = vb / va, rc = ch === "A" ? rA : rB, od = ch === "AB" ? null : Math.log(rv) / Math.log(rc), on = od == null ? null : Math.round(od), lt = ch === "B" ? "n" : "m", co = ch === "B" ? cb : ca;   /* l’ordre prend la couleur du réactif concerné */
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var sup = ["⁰", "", "²"], law = "v = k" + (s.m ? "[A]" + sup[s.m] : "") + (s.n2 ? "[B]" + sup[s.n2] : ""), hm = gm.value, hn = gn.value, ok = hm !== "x" && hn !== "x", ref = st.mes.indexOf(1), k0 = ok && ref >= 0 ? v0(s, ref) / (Math.pow(EXP[ref][0], +hm) * Math.pow(EXP[ref][1], +hn)) : null, em = 0, nm = 0, vuK = k0 != null && (!demo.on || (st.verif && (!kc || kc > 1.1))), vuP = k0 != null && (!demo.on || (st.verif && !kc));   /* dans la démo : k avec son calcul, vitesses prédites avec le test */
      function pred(z){ return k0 * Math.pow(EXP[z][0], +hm) * Math.pow(EXP[z][1], +hn); }
      if (k0 != null) for (i = 0; i < 4; i++) if (st.mes[i]){ nm++; em = Math.max(em, Math.abs(pred(i) / v0(s, i) - 1)); }
      var good = k0 != null && nm >= 3 && em < 0.03, hl = "v = k" + (+hm ? "[A]" + sup[+hm] : "") + (+hn ? "[B]" + sup[+hn] : ""), un = k0 != null ? UNK[+hm + +hn] : "";
      var part = ch === "AB" ? "[A] × " + nz(rA) + ", [B] × " + nz(rB) : ch === "A" ? "[A] × " + nz(rA) : "[B] × " + nz(rB), rr = ch === "AB" ? X.sg(rv, 3) : nz(Math.pow(rc, on));
      var fini = good && (st.verif ? r >= RD + 1.2 : r >= RD + 0.8 && !demo.on);
      var tst = st.verif && k0 != null, kt = k0 != null ? X.sg(k0, 3) + " " + un : "", vt = rr === "1" ? "v₀ ne change pas" : "v₀ × " + rr, big = tst && !fini ? [[hl]] : fini ? [[hl, GR]] : rat ? (ch === "AB" ? [["[A] et [B] ont changé", D.RED]] : {a:[[[part, co], [" → "], [vt, C1]], [[part, co], [" → "], [rr === "1" ? "v₀ × 1" : vt, C1]]]}) : [[ch === "AB" ? "[A] et [B] changent" : part, ch === "AB" ? D.INK : co], [ch === "AB" ? "" : " : v₀ × ?"]];
      var small = tst && !fini ? (kc > 1.1 ? ["k = " + kt + ", calculée avec l’expérience 1", "k = " + kt] : kc ? ["la loi est trouvée : il manque k"] : ["k = " + kt + " · test sur l’expérience 4", "k = " + kt]) : fini ? ["k = " + kt + " · ordre global " + (+hm + +hn), "k = " + kt] : ord && od != null ? [rr + " = " + nz(rc) + "^{" + on + "} : ordre " + lt + " = " + on + " en " + ch] : ["réaction " + s.n + " : A + B → P, vitesse mesurée à l’origine", "réaction " + s.n + " : A + B → P"];
      var sy = X.head(ctx, W, big, small, fini ? {t:["écart max des " + nm + " : " + X.fx(em * 100, 1) + " %", "max des " + nm + " : " + X.fx(em * 100, 1) + " %", "≤ " + X.fx(em * 100, 1) + " %"], c:GR} : ord && od != null ? {t:lt + " = " + on, c:co} : null);
      /* ---- scène : deux béchers et un chronomètre ---- */
      var sh = 222; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var msg = kc ? ["On calcule k avec l’expérience 1", "k, avec l’expérience 1"] : st.verif ? (r < RD + 1.2 ? ["La loi prévoit-elle l’expérience 4 ?", "Et l’expérience 4 ?"] : ["La loi prévoit bien l’expérience 4", "L’expérience 4 confirme"]) : r < RD ? (ch === "AB" ? ["On change [A] et [B] : que peut-on conclure ?", "On change [A] et [B] : que conclure ?", "On change [A] et [B]"] : ["On " + (rc === 2 ? "double [" + ch + "]" : "multiplie [" + ch + "] par " + nz(rc)) + " : et la vitesse ?", "Et la vitesse ?"]) : r < RD + 1.2 ? ["La pente à l’origine donne v₀"] : ch === "AB" ? ["Cette paire seule ne suffit pas"] : ord ? ["Ordre " + on + " en " + ch] : ["On compare les vitesses initiales", "On compare les deux v₀"];
      X.msg(ctx, st.M, msg, W, sy + 21, ord && !st.verif && ch !== "AB" ? co : D.INK, st.T, st.F); st.F = false;
      var gap = mob ? 62 : 92, bw = Math.min(210, (W - 20 - 32 - gap) / 2), bh = 118, by = sy + 62, xs = [W / 2 - gap / 2 - bw, W / 2 + gap / 2];
      X.bench(ctx, 20, W - 20, by + bh + 4);
      q.forEach(function(z, g){ var Y = curve(key, z, T1), p = at(Y, u), f = Math.pow(Math.min(1, p / 0.085), 0.8), x = xs[g], fill = D.rgba("rgb(" + [0, 1, 2].map(function(v){ return Math.round(D.lerp((dk ? [86, 132, 190] : [205, 226, 245])[v], (dk ? [150, 80, 200] : [168, 104, 206])[v], f)); }).join(",") + ")", dk ? 0.35 + 0.35 * f : 0.75);
        BKV.draw(ctx, D, x, by, bw, bh, 0.84, fill, {ticks:false, inside:function(ly){ particules(ctx, x + 9, ly + 7, bw - 31, by + bh - 9 - ly - 7, z, Y, u, mob ? 3.9 : 5); }});
        D.tag(ctx, "expérience " + (z + 1), x + bw / 2, by - 11, {s:mob ? 12 : 13, c:COL[g], stroke:COL[g]});
        var ly2 = by + bh + 23, sa = "[A] = " + X.fx(EXP[z][0], 2), sb = "[B] = " + X.fx(EXP[z][1], 2), fs = W < 330 ? 11 : mob ? 12.5 : 14.5, wa = D.tw(ctx, sa, fs, 800), wb = D.tw(ctx, sb, fs, 800), g2 = W < 330 ? 7 : mob ? 8 : 14, x0 = x + bw / 2 - (wa + wb + g2) / 2;
        [[sa, x0, wa, ca, g && ch !== "B"], [sb, x0 + wa + g2, wb, cb, g && ch !== "A"]].forEach(function(t){ if (t[4]) D.raw(ctx, function(){ D.rr(ctx, t[1] - 4, ly2 - 11, t[2] + 8, 22, 6); ctx.fillStyle = dk ? "rgba(255,200,90,.18)" : "#fdf0cf"; ctx.fill(); }); D.T(ctx, t[0], t[1], ly2, {s:fs, w:800, c:t[3], a:"left"}); }); });
      X.chrono(ctx, W / 2, by + 44, mob ? 23 : 32, u); D.T(ctx, X.fx(ts, 1) + " s", W / 2, by + (mob ? 82 : 92), {s:mob ? 15 : 18, w:800});
      var pw = D.tw(ctx, "P", 15, 800) + 16; X.ball(ctx, W / 2 - pw / 2 + 6, by + bh - 8, mob ? 5 : 6, CP); D.T(ctx, "P", W / 2 + pw / 2, by + bh - 7.5, {s:15, w:800, c:cp, a:"right"});
      /* ---- graphe [P](t) : courbes puis tangentes à l'origine ---- */
      var gy = sy + sh + 8, gh = 182; D.card(ctx, 10, gy, W - 20, gh);
      var V = function(z){ return X.sg(v0(s, z) * 1000, 3); };
      if (kc){   /* avant la prévision : k, calculé une fois la loi connue */
        var e1 = EXP[0], ft = "(" + (+hm ? X.fx(e1[0], 2) + sup[+hm] : "") + (+hm && +hn ? " × " : "") + (+hn ? X.fx(e1[1], 2) + sup[+hn] : "") + ")", va1 = X.sg(v0(s, 0) * 1000, 3) + "·10⁻³", KL = [[["loi trouvée : "], ["v₀ = " + hl.slice(4), GR]], [["k = v₀ ÷ (" + hl.slice(5) + ")"]], kc > 0.45 ? {a:[[["k = " + va1 + " ÷ " + ft]], [["= " + va1 + " ÷ " + ft]]]} : null, kc > 1.1 ? [["k = "], [kt, GR]] : null];
        X.lines(ctx, KL, 26, gy + 32, 38, W - 52, mob ? 16 : 19); G.plot = null; }
      else {
      var Ym = q.map(function(z){ return curve(key, z, T1)[600]; }), ym = Math.max(Ym[0], Ym[1]) * 1.18, dy = X.step125(ym, 4), pr = mob ? W * 0.53 : W * 0.56, yt = X.ticks(0, ym, 4), dd = Math.max(0, -Math.floor(Math.log(dy) / LN10 + 1e-9));
      var pa = Math.abs(vb / va - 1) < 0.1, a = X.plot(ctx, {L:mob ? 48 : 54, R:pr, T:gy + 36, B:gy + gh - 42, x0:0, x1:T1, y0:0, y1:ym, xt:X.ticks(0, T1, mob ? 4 : 5), yt:yt.map(function(t){ return [t[0], X.fx(t[0], dd)]; }), yl:null, xl:"t (s)"}); D.T(ctx, "[P] (mol/L)", 22, a.T - 16, {s:13, w:800, c:cp, a:"left"}); a.T1 = T1; G.ax = a; G.plot = [a.L, a.T, a.R, a.B];
      X.clipFn(ctx, a, function(){
        q.forEach(function(z, g){ var Y = curve(key, z, T1), v = v0(s, z), P = [], n = Math.max(1, Math.round(120 * u)); for (j = 0; j <= n; j++){ var uu = u * j / n; P.push([a.X(uu * T1), a.Y(at(Y, uu))]); }
          if (tg > 0){ var te = Math.min(T1, ym / v) * tg; D.line(ctx, [[a.X(0), a.Y(0)], [a.X(te), a.Y(v * te)]], COL[g], 1.8, [6, 5]); }
          if (u > 0) D.line(ctx, P, COL[g], pa && !g ? 5 : 3.2, pa && g ? [9, 8] : null);   /* courbes confondues : la seconde en tirets par-dessus la première */
          }); });
      q.forEach(function(z, g){ var p = at(curve(key, z, T1), u); if (u < 1) X.dot(ctx, a.X(ts), a.Y(p), COL[g], 5); });
      /* étiquettes v₀ au bout des tangentes */
      if (tg >= 1){ var LB = q.map(function(z, g){ return {v:v0(s, z), Y:curve(key, z, T1), g:g, z:z}; }).sort(function(m, n){ return n.v - m.v; });
        LB.forEach(function(l, o){ var t = "exp. " + (l.z + 1), tw = D.tw(ctx, t, 13, 800), te = Math.min(T1, ym / l.v), xx, yy;
          if (!o){ xx = a.X(te * 0.62) - tw - 8; yy = a.Y(l.v * te * 0.62) - 7; if (xx < a.L + 5){ xx = a.X(te) + 6; yy = a.T + 8; if (xx + tw > a.R) xx = a.R - tw - 2; } }
          else { xx = a.R - tw - 4; var cy = a.Y(at(l.Y, (xx - a.L) / (a.R - a.L))); yy = cy + 24 <= a.B ? cy + 15 : a.Y(l.v * T1) - 12; }
          D.T(ctx, t, xx, yy, {s:13, w:800, c:COL[l.g], a:"left", halo:X.halo(ctx), hw:4}); }); }
      /* à droite : le raisonnement, ligne après ligne */
      var rx = pr + (mob ? 13 : 24), mw = W - 24 - rx, fs2 = mob ? 13 : 15, L = [];
      if (st.verif){ if (k0 != null){ var pq = X.sg(k0, 3) + (+hm ? " × " + X.fx(EXP[3][0], 2) + sup[+hm] : "") + (+hn ? " × " + X.fx(EXP[3][1], 2) + sup[+hn] : ""); L.push({a:[[["prévu : v₀ = " + hl.slice(4)]], [["v₀ = " + hl.slice(4)]]]}); L.push([["= " + pq]]); L.push({a:[[["= " + X.sg(pred(3) * 1000, 3) + "·10⁻³ mol/(L·s)"]], [["= " + X.sg(pred(3) * 1000, 3) + "·10⁻³"]]]}); } if (rat){ L.push([["mesuré : "], [X.sg(vb * 1000, 3) + "·10⁻³", C1]]); if (k0 != null) L.push([["écart " + X.fx(Math.abs(pred(3) / vb - 1) * 100, 1) + " %", GR]]); } }
      else { if (tg < 1){ L.push([["v₀ = pente de la", D.MUT]], [["tangente à l’origine", D.MUT]]); } else { L.push([["v₀ en 10⁻³ mol/(L·s)", D.MUT]]); L.push([["exp. " + (q[0] + 1) + " : v₀ = " + V(q[0]), C0]], [["exp. " + (q[1] + 1) + " : v₀ = " + V(q[1]), C1]]); } if (rat) L.push([[V(q[1]) + " ÷ " + V(q[0]) + " = " + X.sg(rv, 3)]]);
        if (r >= RD + 2.1) L.push(ch === "AB" ? [["deux causes à la fois :", D.RED]] : [[nz(rc) + "^{" + lt + "} = " + X.sg(rv, 3)]]); if (ord) L.push(ch === "AB" ? {a:[[["cette paire ne suffit pas", D.RED]], [["paire insuffisante", D.RED]]]} : [[lt + " = " + X.fx(od, 2).replace(/^−0,00$/, "0,00") + " ≈ " + on, co]]); }
      X.lines(ctx, L, rx, gy + 24, st.verif ? 28 : 27, mw, fs2);
      }
      /* ---- tableau des expériences : une colonne par expérience, à cliquer ---- */
      var ty = gy + gh + 8, th = H - ty - 10; D.card(ctx, 10, ty, W - 20, th);
      var lw = mob ? 84 : 132, cw = (W - 20 - lw - 6) / 4, rows = vuP ? 5 : 4, y0 = ty + 14, rh = (th - 12) / rows, fr = mob ? 13 : 14.5; G.cols = [];
      for (i = 0; i < 4; i++){ var cx = 10 + lw + i * cw, g = q.indexOf(i); G.cols.push([cx, ty, cx + cw, ty + th]); if (g >= 0) (function(g, cx){ D.raw(ctx, function(){ D.rr(ctx, cx + 2, ty + 4, cw - 4, th - 8, 8); ctx.fillStyle = D.rgba(COL[g], dk ? 0.16 : 0.10); ctx.fill(); ctx.strokeStyle = D.rgba(COL[g], 0.75); ctx.lineWidth = 1.4; ctx.stroke(); }); })(g, cx); }
      var yy = y0 + rh * 0.5 - 8; [["expérience"], ["[A] (mol/L)", ca], ["[B] (mol/L)", cb], [mob ? "v₀ (10⁻³)" : "v₀ (10⁻³) mesurée"], [mob ? "v₀ prédite" : "v₀ (10⁻³) prédite"]].slice(0, rows).forEach(function(l, o){ D.T(ctx, l[0], 22, yy + o * rh, {s:mob ? 12 : 12.5, w:700, c:l[1] || D.MUT, a:"left"}); });
      for (i = 0; i < 4; i++){ var xx2 = 10 + lw + (i + 0.5) * cw, g2 = q.indexOf(i), cc = g2 >= 0 ? COL[g2] : D.INK; D.T(ctx, String(i + 1), xx2, yy, {s:fr + 1, w:800, c:cc}); D.T(ctx, X.fx(EXP[i][0], 2), xx2, yy + rh, {s:fr, w:800, c:ca}); D.T(ctx, X.fx(EXP[i][1], 2), xx2, yy + 2 * rh, {s:fr, w:800, c:cb}); D.T(ctx, st.mes[i] ? V(i) : "?", xx2, yy + 3 * rh, {s:fr, w:800, c:st.mes[i] ? cc : D.MUT});
        if (vuP){ var pv = pred(i) * 1000, e2 = Math.abs(pred(i) / v0(s, i) - 1); D.T(ctx, X.sg(pv, 3), xx2, yy + 4 * rh, {s:fr, w:800, c:!st.mes[i] ? D.MUT : e2 < 0.03 ? (dk ? "#4fd0a0" : D.GREEN) : D.RED}); } }
      /* ---- lectures ---- */
      ro.set(0, rat ? "× " + X.sg(rv, 3) : "—"); ro.set(1, ord ? (od == null ? "deux changements" : lt + " ≈ " + X.fx(od, 2).replace(/^−0,00$/, "0,00")) : "—"); ro.set(2, vuK ? X.htm(X.sg(k0, 3)) + " " + un.replace("s⁻¹", "s<sup>−1</sup>") : "—"); ro.set(3, vuP && nm > 1 ? X.fx(em * 100, 1) + " %" : "—");
      var base = " Dans les béchers : une bille pour 0,01 mol/L ; le film est accéléré ou ralenti selon la réaction. v₀ en 10<sup>−3</sup> mol/(L·s) dans le tableau, mesures à 1 % près environ.";
      if (vuP && nm >= 3) nt.set(em < 0.03 ? "Ta loi v = k[A]<sup>" + hm + "</sup>[B]<sup>" + hn + "</sup> reproduit les " + nm + " mesures faites (écart &lt; 3 %). Ordre global : " + (+hm + +hn) + ". k = v₀/(" + ((+hm ? "[A]" + (+hm > 1 ? "<sup>" + hm + "</sup>" : "") : "") + (+hn ? "[B]" + (+hn > 1 ? "<sup>" + hn + "</sup>" : "") : "") || "1") + ") = " + X.htm(kt).replace(/²/g, "<sup>2</sup>").replace(/³/g, "<sup>3</sup>").replace("s⁻¹", "s<sup>−1</sup>") + "." + (nm < 4 ? " Mesure aussi la dernière expérience pour la vérifier." : "") : "Ta loi ne reproduit pas toutes les mesures : revois l’ordre d’un des deux réactifs.", em < 0.03 ? "ok" : "warn");
      else if (rat && ch === "AB") nt.set("Entre ces deux expériences, [A] et [B] ont changé toutes les deux : le rapport des vitesses mélange deux effets. Choisis une paire où une seule concentration change (1 et 2, ou 1 et 3)." + base, "warn");
      else nt.set("Clique une colonne du tableau pour changer d’expérience ; glisse sur le graphe pour revenir au début." + base, "");
    }
    k.draw(render);
    /* démo : [B] × 2, [A] × 2, puis k (KC s) et l’expérience 4 */
    var KC = 3.4, PH = [{q:[0, 1], p:0.35, d:11.4}, {q:[0, 2], p:0.4, d:10.8}, {q:[0, 3], p:KC + 0.9, d:13.6}];
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ st.t += dt; var t = st.t, i = 0; while (i < 3 && t > PH[i].d){ t -= PH[i].d; i++; } if (i > 2){ st.t = 0; t = 0; i = 0; }
        if (st.cfg !== i){ st.cfg = i; st.F = true; sc.set("r2"); if (!i){ st.mes = [0, 0, 0, 0]; } gn.set(i ? "2" : "x"); gm.set(i > 1 ? "1" : "x"); st.q = PH[i].q; st.verif = i === 2; }
        if (i === 0 && t > PH[0].p + RD + 3) gn.set("2"); if (i === 1 && t > PH[1].p + RD + 3 + 1.4) gm.set("1");
        st.kc = i === 2 && t < KC ? Math.max(0.01, t) : 0; st.r = Math.max(0, t - PH[i].p); }
      else if (st.play && !st.drag) st.r = Math.min(FIN, st.r + dt);
      render(); }).play();
  }
});

/* ---------- 2. Mécanismes et étape déterminante ---------- */
var MECA = {
  no:{ bilan:"2 NO + O₂ → 2 NO₂", s1:"2 NO ⇌ N₂O₂", s2:"N₂O₂ + O₂ → 2 NO₂", xs:[["NO",2],["O₂",1]],
       l1:"v = k₁[NO]²  (étape 1 lente : l’O₂ n’intervient pas)", l2:"v = k₂K[NO]²[O₂]  (pré-équilibre rapide, K = k₁/k₋₁)",
       f1:function(a){ return a.NO*a.NO; }, f2:function(a){ return a.NO*a.NO*a.O2; }, i:"N₂O₂" },
  o3:{ bilan:"2 O₃ → 3 O₂", s1:"O₃ ⇌ O₂ + O", s2:"O + O₃ → 2 O₂", xs:[["O₃",1],["O₂",1]],
       l1:"v = k₁[O₃]  (étape 1 lente et irréversible)", l2:"v = k₂K[O₃]²/[O₂]  (pré-équilibre ; O₂ est un inhibiteur)",
       f1:function(a){ return a.O3; }, f2:function(a){ return a.O3*a.O3/a.O2; }, i:"O" },
  sn:{ bilan:"(CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻", s1:"(CH₃)₃CBr ⇌ (CH₃)₃C⁺ + Br⁻", s2:"(CH₃)₃C⁺ + OH⁻ → (CH₃)₃COH", xs:[["RBr",1],["OH⁻",1]],
       l1:"v = k₁[RBr]  (SN1 : ionisation lente, [OH⁻] sans effet)", l2:"v = k₂K[RBr][OH⁻]/[Br⁻]  (cas hypothétique : si l’attaque du carbocation était lente, Br⁻ ralentirait la réaction ; ce n’est PAS une SN2, qui se fait en une seule étape concertée et donne v = k[RBr][OH⁻])",
       f1:function(a){ return a.RBr; }, f2:function(a){ return a.RBr*a.OH/a.Br; }, i:"(CH₃)₃C⁺" }
};
/* <v8 uc-c07-mecanisme-etape-lente> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : les deux étapes et leur somme, la loi de vitesse en grand, et le profil d'énergie où les molécules font la queue devant la barrière la plus haute */
var M = D.M, H = 640, N = 24;
/* chaque étape : [réactifs, produits], termes [texte, couleur, 1 si intermédiaire] ; lois : morceaux pour M.eq */
var ME = {
  no:{s1:[[["2 NO", "BL"]], [["N_{2}O_{2}", "EN", 1]]], s2:[[["N_{2}O_{2}", "EN", 1], ["O_{2}", "VE"]], [["2 NO_{2}", "EN"]]], b:[[["2 NO", "BL"], ["O_{2}", "VE"]], [["2 NO_{2}", "EN"]]], n:["2 NO + O_{2}", "N_{2}O_{2} + O_{2}", "2 NO_{2}"],
    l1:["*v* = *k*_{1}", ["[NO]^{2}", "BL"]], l2:["*v* = *k*_{2}*K*", ["[NO]^{2}", "BL"], ["[O_{2}]", "VE"]], A:"[NO]", B:"[O_{2}]", A0:"[NO]", B0:"[O₂]", lg:[["NO : réactif de l'étape 1", "BL"], ["O_{2} : réactif de l'étape 2", "VE"]],
    d1:"O₂ n'intervient qu'après l'étape lente", d2:"O₂ réagit dans l'étape lente"},
  o3:{s1:[[["O_{3}", "BL"]], [["O_{2}", "VE"], ["O", "EN", 1]]], s2:[[["O", "EN", 1], ["O_{3}", "BL"]], [["2 O_{2}", "VE"]]], b:[[["2 O_{3}", "BL"]], [["3 O_{2}", "VE"]]], n:["2 O_{3}", "O + O_{2} + O_{3}", "3 O_{2}"],
    l1:["*v* = *k*_{1}", ["[O_{3}]", "BL"]], l2:["*v* = *k*_{2}*K* ", {f:[[["[O_{3}]^{2}", "BL"]], [["[O_{2}]", "VE"]]]}], A:"[O_{3}]", B:"[O_{2}]", A0:"[O₃]", B0:"[O₂]", lg:[["O_{3} : réactif", "BL"], ["O_{2} : produit de l'étape 1", "VE"]],
    d1:"O₂ n'agit pas sur l'étape lente", d2:"O₂ fait reculer l'étape 1 : il freine"},
  sn:{s1:[[["RBr", "BL"]], [["R^{+}", "EN", 1], ["Br^{−}", "EN"]]], s2:[[["R^{+}", "EN", 1], ["OH^{−}", "VE"]], [["ROH", "EN"]]], b:[[["RBr", "BL"], ["OH^{−}", "VE"]], [["ROH", "EN"], ["Br^{−}", "EN"]]], n:["RBr", "R^{+}", "ROH"],
    l1:["*v* = *k*_{1}", ["[RBr]", "BL"]], l2:["*v* = *k*_{2}*K* ", {f:[[["[RBr]", "BL"], ["[OH^{−}]", "VE"]], ["[Br^{−}]"]]}], A:"[RBr]", B:"[OH^{−}]", A0:"[RBr]", B0:"[OH⁻]", lg:[["R = (CH_{3})_{3}C", "EN"], ["RBr : réactif de l'étape 1", "BL"], ["OH^{−} : de l'étape 2", "VE"]],
    d1:"SN1 : OH⁻ n'attaque qu'après l'étape lente", d2:"cas imaginaire : l'attaque de R⁺ serait lente"}};
SFA.sim({
  id:"uc-c07-mecanisme-etape-lente", ch:"c07", tag:"Mécanismes",
  titre:"Mécanisme en deux étapes : quelle est l’étape lente ?",
  resume:"Les molécules passent et repassent la petite barrière, et font la queue devant la grande : c'est l'étape lente, et c'est elle qui écrit la loi de vitesse.",
  but:"Regarde les molécules sur le profil d'énergie : l'étape lente est celle qu'elles franchissent rarement. Clique sur l'autre sommet pour le rendre plus haut : l'étape lente change, et la loi de vitesse aussi. Multiplie ensuite chaque concentration et lis l'effet sur v. Vérifie que la somme des deux étapes redonne le bilan.",
  aRetenir:"La loi de vitesse est celle de l’étape LENTE (ici, la plus haute barrière). Un intermédiaire n’apparaît ni dans le bilan ni dans la loi finale : si l'étape 2 est lente, on l’élimine grâce au pré-équilibre rapide, [N₂O₂] = K[NO]². Les ordres prédits par le mécanisme doivent concorder avec l’expérience.",
  piege:"Lire les ordres dans les coefficients du bilan (2 NO + O₂ → ordre 3 ?) : un bilan n’est pas une étape élémentaire, et si l'étape 1 était lente, O₂ n'apparaîtrait pas dans la loi. Un mécanisme n’est jamais « prouvé », seulement compatible avec la loi de vitesse mesurée.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, e1 = 45, e2 = 95, rl = 1, cle = "", st = {R:N, I:0, P:0, L:[]}, gr = 7, al = 1, lt = 0;
    var m = k.seg("Mécanisme", [["no", "NO + O₂"], ["o3", "Ozone"], ["sn", "SN1 (bromure de tert-butyle)"]], "no", stop), sl = k.seg("Étape lente", [["1", "Étape 1"], ["2", "Étape 2"]], "2", stop);
    var fa = k.slider("Facteur sur la 1<sup>re</sup> concentration", 0.5, 4, 0.5, 2, "×", stop), fb = k.slider("Facteur sur la 2<sup>e</sup> concentration", 0.5, 4, 0.5, 1, "×", stop);
    var demo = D.demo(k, function(){ m.set("no"); neuf(); drive(0); }), ro = k.readouts(["Étape lente", "Loi de vitesse", "v / v₀"]), nt = D.note(k);
    k.note("Profil d'énergie qualitatif. Les 24 billes montrent où en sont les molécules : 24 au départ, chaque saut suit une probabilité d'autant plus petite que la barrière est haute (vitesses d'exemple). L'étape 1 est un pré-équilibre rapide quand l'étape 2 est lente ; elle est irréversible quand elle est lente.", "");
    function stop(){ if (demo.on){ demo.stop(); lt = 9; } }
    function alea(){ gr = (gr * 16807) % 2147483647; return gr / 2147483647; }
    function neuf(){ st = sl.value === "2" ? {R:N - 3, I:3, P:0, L:[]} : {R:N, I:0, P:0, L:[]}; gr = 7; al = 1; }
    /* ---- démo : réglages et textes déduits du temps ---- */
    function drive(t){ var s = "2", a = t >= 13 && t < 17 ? 2 : 1, b = t >= 17 && t < 21 ? 2 : 1; if (sl.value !== s) sl.set(s); if (fa.value !== a) fa.set(a); if (fb.value !== b) fb.set(b); }
    var TI = [[0, "Quelle étape fixe la vitesse ?"],
      [3.5, [["Étape 2 : "], ["la plus haute barrière", "OR"]], null],
      [8, [["L'étape lente "], ["donne la loi", "OR"]], null],
      [13, [["[NO]", "BL"], [" × 2 : "], ["vitesse × 4", "RO"]], null],
      [17, [["[O_{2}]", "VE"], [" × 2 : "], ["vitesse × 2", "RO"]], null],
      [21, [["La plus haute barrière "], ["fixe la vitesse", "OR"]], null]];
    /* ce qui est à l'écran pendant la démo : le profil seul et en grand, puis les étapes et la loi, puis la loi et les barres de vitesse, puis le profil seul */
    function plan(t){ var e = function(a, b){ return D.ease(D.u(t, a, b)); }; return {eq:e(8, 8.6) * (1 - e(12.6, 13)), loi:e(8.2, 8.8) * (1 - e(20.6, 21)), bar:e(13.1, 13.6) * (1 - e(20.6, 21)), ye:D.lerp(207, 118, e(12.6, 13.2)), top:150 + 160 * e(7.6, 8.4) - 46 * e(12.8, 13.6) - 114 * e(20.8, 21.6)}; }
    c.pointer(function(type, q){ var p = V.pt(q), i = 0; if (!G.S) return; G.S.forEach(function(z, j){ if (Math.abs(p.x - z[0]) < 46 && p.y > z[1] - 44 && p.y < G.base) i = j + 1; }); if (type === "move"){ c.cv.style.cursor = i && String(i) !== sl.value ? "pointer" : "default"; return; } if (type === "down" && i && String(i) !== sl.value){ stop(); sl.set(String(i)); k.redraw(); } });
    /* ---- les billes : sauts au hasard d'un palier à l'autre, la plus haute barrière se franchit rarement ---- */
    function pas(dt){ var s = sl.value, d = ME[m.value], a = fa.value, b = fb.value, rat = s === "1" ? MECA[m.value].f1(conc()) : MECA[m.value].f2(conc()), q;
      q = s === "2" ? [0.20 * Math.min(2.4, Math.sqrt(rat)), 1.05, 0.13 * Math.min(2.4, Math.max(0.3, Math.sqrt(rat)))] : [0.040 * Math.min(4, rat), 0, 2.6];
      function saut(x, y, n){ st[x]--; st.L.push({a:x, b:y, n:n, u:0}); }
      if (alea() < 1 - Math.exp(-q[0] * st.R * dt) && st.R) saut("R", "I", st.R); if (q[1] && alea() < 1 - Math.exp(-q[1] * st.I * dt) && st.I) saut("I", "R", st.I); if (alea() < 1 - Math.exp(-q[2] * st.I * dt) && st.I) saut("I", "P", st.I);
      st.L = st.L.filter(function(z){ z.u += dt / 0.62; if (z.u >= 1){ st[z.b]++; return false; } return true; });
      if (st.P >= 19) al = Math.max(0, al - dt * 1.6); if (al <= 0) neuf(); }
    function conc(){ var a = fa.value, b = fb.value; return m.value === "o3" ? {O3:a, O2:b} : m.value === "sn" ? {RBr:a, OH:b, Br:1} : {NO:a, O2:b}; }
    function fact(v){ return (Math.abs(v - +v.toFixed(3)) < 1e-9 ? "× " + D.nz(v, 3) : "≈ × " + D.fx(v, 2)); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, d = ME[m.value], s = sl.value, rat = s === "1" ? MECA[m.value].f1(conc()) : MECA[m.value].f2(conc()), zd = 1 - Math.exp(-7 * (dt || 0));
      e1 += ((s === "1" ? 90 : 45) - e1) * zd; e2 += ((s === "2" ? 95 : 40) - e2) * zd; rl += (rat - rl) * (dt ? 1 - Math.exp(-9 * dt) : 1);
      var PL0 = on ? plan(t) : {eq:1, loi:1, bar:1, ye:0, top:336}, part = function(a, f){ if (a < 0.02) return; ctx.save(); ctx.globalAlpha *= a; f(); ctx.restore(); }, loi = !on || t >= 8, eff = !on || (t >= 13 && t < 21), lente = !on || t >= 3.5;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [[d.A, "BL"], [" × " + D.nz(fa.value, 1) + ", "], [d.B, "VE"], [" × " + D.nz(fb.value, 1) + " : "], ["*v* " + fact(rat), "RO"]], ["l'étape " + s + " est lente : " + d["d" + s], d["d" + s]]);
      /* les deux étapes et leur somme */
      var fs = mob ? 18.5 : 22.5, ax = Math.round(W * (mob ? 0.52 : 0.49)), y0 = 98, dy = mob ? 27 : 29, barre = on ? D.u(t, 8.2, 8.8) : 1, i;
      function cote(L, x, y, a){ var w = 0, P = []; L.forEach(function(z, j){ if (j){ P.push([" + ", "EN", 0, w]); w += M.w(ctx, " + ", fs); } P.push([z[0], z[1], z[2], w]); w += M.w(ctx, z[0], fs); }); var x0 = a === "right" ? x - w : x; P.forEach(function(z){ M.T(ctx, z[0], x0 + z[3], y, {s:fs, c:z[1]}); if (z[2] && barre > 0.01){ var lw = M.w(ctx, z[0], fs); var ex = lw < 24 ? 8 : 3; M.line(ctx, [[x0 + z[3] - ex, y + 8], [x0 + z[3] - ex + (lw + 2 * ex) * barre, y + 8 - 16 * barre]], "GR", 1.6); } }); }
      part(PL0.eq, function(){ [["étape 1", d.s1, s === "1" ? "→" : "⇌", "1"], ["étape 2", d.s2, "→", "2"], ["bilan", d.b, "→", ""]].forEach(function(r, j){ var y = y0 + j * dy + (j === 2 ? 7 : 0), le = lente && r[3] === s; M.T(ctx, r[0], 20, y, {s:mob ? 15.5 : 17, st:"i", c:le ? "OR" : "GR"}); cote(r[1][0], ax - 17, y, "right"); M.T(ctx, r[2], ax, y, {s:fs * 1.15, a:"center"}); cote(r[1][1], ax + 17, y, "left"); if (r[3] && lente) M.T(ctx, le ? "lente" : "rapide", W - 20, y, {s:mob ? 16 : 17.5, st:le ? "b" : "", c:le ? "OR" : "GR", a:"right"}); });
      M.line(ctx, [[20, y0 + 1.5 * dy + 3], [W - 20, y0 + 1.5 * dy + 3]], "EN", 1.2); });
      /* la loi de vitesse en grand, puis l'effet des concentrations */
      var ye = on ? PL0.ye : y0 + 2 * dy + 53, L = !loi ? ["*v* = ", ["?", "GR"]] : on && t < 10.3 ? ["*v* = *k*_{2}", "[N_{2}O_{2}]", ["[O_{2}]", "VE"]] : d["l" + s]; var fra = L.some(function(z){ return z.f; }); part(PL0.loi, function(){ M.eq(ctx, L, W / 2, ye, {s:fra ? (mob ? 25 : 28) : mob ? 31 : 36, mx:W - 50}); });
      if (eff) part(PL0.bar, function(){ var yb = ye + (fra ? 43 : mob ? 36 : 39), xb = 46, mx = W - xb - (mob ? 92 : 104), mm = Math.max(1, rl, rat), bw = function(v){ return Math.max(2, mx * v / mm); }; [["*v*_{0}", 1, "GR", "avant"], ["*v*", rl, "RO", fact(rat)]].forEach(function(z, j){ var y = yb + j * 19; M.T(ctx, z[0], 20, y, {s:17, c:z[2]}); M.zone(ctx, function(q){ q.rect(xb, y - 6, bw(z[1]), 12); }, z[2], j ? 0.9 : 0.55); M.T(ctx, z[3], xb + bw(z[1]) + 8, y, {s:j ? 18 : 16, st:j ? "b" : "i", c:z[2]}); }); });
      /* ---- profil d'énergie : trois paliers, deux barrières ---- */
      var x0 = 44, x1 = W - 22, top = PL0.top, bas = mob ? 534 : 546, lx = x1 - x0, X = function(u){ return x0 + u * lx; }, Y = function(e){ return bas - (e + 22) / 144 * (bas - top); }, PL = {R:[0.015, 0.245, 0], I:[0.42, 0.57, 25], P:[0.755, 0.985, -20]}, r = mob ? 4.9 : Math.min(7.6, lx / 60), pi = Math.PI;
      function en(u){ function b(a, z, ea, ez, T){ var v = (u - a) / (z - a), g = ea + (ez - ea) * (1 - Math.cos(pi * v)) / 2, mi = (ea + ez) / 2; return g + (T - mi) * Math.pow(Math.sin(pi * v), 2); } return u < PL.R[1] ? 0 : u < PL.I[0] ? b(PL.R[1], PL.I[0], 0, 25, e1) : u < PL.I[1] ? 25 : u < PL.P[0] ? b(PL.I[1], PL.P[0], 25, -20, 25 + e2) : -20; }
      function courbe(a, z, co, w){ var P = [], i; var n = Math.round(260 * (z - a)) + 20; for (i = 0; i <= n; i++){ var u = a + (z - a) * i / n; P.push([X(u), Y(en(u))]); } M.line(ctx, P, co, w); }
      M.fl(ctx, x0 - 12, bas + 30, x0 - 12, top - 26, "EN", 1.3, 9); M.fl(ctx, x0 - 12, bas + 30, x1 + 10, bas + 30, "EN", 1.3, 9); M.T(ctx, "énergie", x0 - 2, top - 24, {s:16}); M.T(ctx, "avancement de la réaction", x1 + 8, bas + 45, {s:15, c:"GR", a:"right"});
      var u1 = (PL.R[1] + PL.I[0]) / 2, u2 = (PL.I[1] + PL.P[0]) / 2, E1 = en(u1), E2 = en(u2), us = s === "1" ? u1 : u2, Es = s === "1" ? E1 : E2, b0 = s === "1" ? 0 : 25, xs = X(us); G.S = [[X(u1), Y(E1)], [X(u2), Y(E2)]]; G.base = bas + 20;
      if (lente){ M.zone(ctx, function(q){ var a = s === "1" ? PL.R[1] : PL.I[1], z = s === "1" ? PL.I[0] : PL.P[0], i; q.moveTo(X(a), Y(b0)); for (i = 0; i <= 40; i++){ var u = a + (z - a) * i / 40, e = en(u); q.lineTo(X(u), Math.min(Y(b0), Y(e))); } q.lineTo(X(z), Y(b0)); }, "OR", 0.13); M.line(ctx, [[X(s === "1" ? PL.R[1] : PL.I[1]), Y(b0)], [X(s === "1" ? PL.I[0] : PL.P[0]), Y(b0)]], "OR", 1.2, [5, 4]); }
      courbe(0, 1, "EN", 2.6); if (lente) courbe(s === "1" ? PL.R[1] : PL.I[1], s === "1" ? PL.I[0] : PL.P[0], "OR", 3.6);
      if (lente && Y(b0) - Y(Es) > 60){ M.cote(ctx, xs, Y(b0), xs, Y(Es) + 4, "*E*_{a}", "OR", 18); }
      M.T(ctx, "étape 1", X(u1), Y(E1) - 20 - r * 2, {s:16.5, st:lente && s === "1" ? "b" : "i", c:lente && s === "1" ? "OR" : "GR", a:"center"}); M.T(ctx, "étape 2", X(u2), Y(E2) - 20 - r * 2, {s:16.5, st:lente && s === "2" ? "b" : "i", c:lente && s === "2" ? "OR" : "GR", a:"center"});
      var ns = mob ? 14.5 : 16.5; M.T(ctx, d.n[0], Math.max(X(0.13), 20 + M.w(ctx, d.n[0], ns) / 2 + 16), Y(0) + 17, {s:ns, a:"center"}); M.T(ctx, d.n[1], X(s === "1" ? 0.556 : 0.495), Y(25) + 17, {s:ns, a:"center", mx:lx * (s === "1" ? 0.26 : 0.36)}); M.T(ctx, d.n[2], Math.min(X(0.87), x1 - M.w(ctx, d.n[2], ns) / 2), Y(-20) + 17, {s:ns, a:"center"});
      /* billes : rangées sur leur palier ; celles qui sautent suivent la courbe */
      function place(z, n){ var p = PL[z], e = r * 2 + 1.2, q = Math.max(1, Math.floor((X(p[1]) - X(p[0])) / e)), i = n % q, j = Math.floor(n / q), g = z === "R" ? X(p[1]) - e * (i + 0.5) : z === "P" ? X(p[0]) + e * (i + 0.5) : (X(p[0]) + X(p[1])) / 2 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * e; return [g, Y(p[2]) - r - 2 - j * e * 0.94]; }
      function bille(p, z){ M.cercle(ctx, p[0], p[1], r, "EN", 1.5, z === "P" ? "EN" : z === "I" ? "CL" : true); }
      ctx.save(); ctx.globalAlpha *= al; ["R", "I", "P"].forEach(function(z){ for (var i = 0; i < st[z]; i++) bille(place(z, i), z); });
      st.L.forEach(function(z){ var a = place(z.a, z.n - 1), b = place(z.b, st[z.b]), v = D.ease(z.u), x = D.lerp(a[0], b[0], v), u = (x - x0) / lx, y = Y(en(u)) - r - 3, w0 = Math.pow(1 - v, 3), w1 = Math.pow(v, 3); bille([x, Math.min(y, D.lerp(y, a[1], w0), D.lerp(y, b[1], w1))], z.u < 0.5 ? z.a : z.b); }); ctx.restore();
      if (!on) M.poi(ctx, G.S[s === "1" ? 1 : 0][0], G.S[s === "1" ? 1 : 0][1], "GR", 7, T0);
      part(Math.max(PL0.eq, PL0.bar), function(){ M.leg(ctx, W, mob ? 613 : 616, d.lg, mob ? 14.5 : 15.5); }); V.end();
      /* cases et note */
      var tl = MECA[m.value]["l" + s].split("  ")[0]; ro.set(0, lente ? "étape " + s : "?"); ro.set(1, loi && !(on && t < 10.3) ? tl : "?"); ro.set(2, eff ? fact(rat) : "?"); var q = MECA[m.value];
      nt(!lente ? "Les billes blanches sont les réactifs, les grises l'intermédiaire, les noires les produits. Regarde quelle barrière elles franchissent rarement." : "<b>Étape 1 :</b> " + (s === "1" ? q.s1.replace("⇌", "→") : q.s1) + "<br><b>Étape 2 :</b> " + q.s2 + "<br><b>Bilan :</b> " + q.bilan + " (l'intermédiaire " + q.i + " disparaît de la somme)." + (loi ? "<br><b>Loi :</b> " + q["l" + s] + (eff ? "<br>" + d.A0 + " × " + D.nz(fa.value, 1) + " et " + d.B0 + " × " + D.nz(fb.value, 1) + " : v " + fact(rat) + "." : "") : "") + (s === "2" ? "<br><i>Étape 2 lente : l'intermédiaire se forme et se défait sans cesse, il reste en petite quantité.</i>" : "<br><i>Étape 1 lente : l’intermédiaire est consommé dès qu’il se forme, il reste rare.</i>"), lente ? "ok" : ""); }
    k.draw(function(){ var z = m.value + sl.value; if (z !== cle){ cle = z; if (!demo.on) neuf(); } render(0); });
    k.loop(function(){ var dt = Math.min(0.1, tick()); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; neuf(); } var s0 = sl.value; drive(demo.t); if (s0 !== sl.value) neuf(); } pas(dt); render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 uc-c07-mecanisme-etape-lente> */

/* ---------- 3. Arrhenius : deux bains, deux vitesses, une droite ---------- */
SFA.sim({
  id:"uc-c07-arrhenius-lineaire", ch:"c07", tag:"Énergie d’activation",
  titre:"Arrhenius : la droite ln k contre 1/T",
  resume:"La même réaction dans un bain tiède et dans un bain chaud : mesure k deux fois et lis Eₐ sur la pente.",
  but:"La même solution, incolore, devient violette dans deux bains de températures différentes. Le temps de demi-réaction donne k (ordre 1 : k = ln 2/t<sub>½</sub>), chaque k donne un point, et la pente de la droite ln k contre 1/T donne E<sub>a</sub>. Glisse les points T₁ et T₂ sur la droite, change E<sub>a</sub>, puis ajoute un catalyseur : la pente devient moins raide.",
  aRetenir:"k = A·e<sup>−E<sub>a</sub>/RT</sup> ; ln k = ln A − (E<sub>a</sub>/R)(1/T) : pente = −E<sub>a</sub>/R ; ln(k₂/k₁) = (E<sub>a</sub>/R)(1/T₁ − 1/T₂). Une grande E<sub>a</sub> rend la vitesse très sensible à T. Un catalyseur abaisse E<sub>a</sub>.",
  piege:"E<sub>a</sub> en kJ/mol mais R en J/(mol·K) : convertir. T en kelvins. « Ça double tous les 10 K » n’est qu’une règle empirique (valable pour E<sub>a</sub> ≈ 50 kJ/mol vers 300 K).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var ea = k.slider("Énergie d’activation E<sub>a</sub>", 40, 200, 5, 60, "kJ/mol", man);
    var la = k.slider("log₁₀ A (A en s<sup>−1</sup>)", 5, 16, 0.5, 10, "", man);
    var t1 = k.slider("Température T₁", 275, 365, 1, 298, "K", man);
    var t2 = k.slider("Température T₂", 275, 365, 1, 323, "K", man);
    var cat = k.toggle("Catalyseur dissous (E<sub>a</sub> − 15 kJ/mol)", false, function(){ demo.stop(); st.r = 0; st.avant = false; st.F = true; });
    k.button("Relancer la réaction", function(){ demo.stop(); st.r = 0; st.avant = false; st.F = true; }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.F = true; });
    var ro = k.readouts(["k(T₁)", "k(T₂)", "k₂/k₁", "k : × par +10 K à T₁"]);
    var nt = k.note("", "");
    /* RH : instant où le bain le plus froid est à moitié transformé ; puis rapport, droite, pente, Ea */
    var RH = 2.65, RL = 1.3, CAT = 15, st = {M:{}, F:true, t:0, r:0, T:0, drag:null, avant:false}, G = {}, tick = X.clock();
    function man(){ demo.stop(); st.r = 99; st.avant = false; st.F = true; }
    function E(b){ return ea.value - (b ? CAT : 0); }
    function lnk(T, b){ return la.value * LN10 - E(b) * 1000 / (R * T); }
    c.pointer(function(type, p){
      var d1 = G.p1 ? Math.hypot(p.x - G.p1[0], p.y - G.p1[1]) : 99, d2 = G.p2 ? Math.hypot(p.x - G.p2[0], p.y - G.p2[1]) : 99, h = d1 < 26 && d1 <= d2 ? t1 : d2 < 26 ? t2 : null;
      if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; }
      if (type === "down" && h){ man(); st.drag = h; }
      if (st.drag && type === "drag"){ st.drag.set(Math.round(D.clamp(1000 / D.clamp(G.ax.ix(p.x), 2.6, 3.8), 275, 365))); render(); }
      if (type === "up" && st.drag){ st.drag = null; st.r = 0; st.F = true; }
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, sm = W < 330, dk = D.dk(ctx), r = st.r, b = cat.value, TT = [t1.value, t2.value], same = TT[0] === TT[1], hot = TT[1] >= TT[0] ? 1 : 0, cold = 1 - hot, i;
      var KK = TT.map(function(T){ return Math.exp(lnk(T, b)); }), K0 = TT.map(function(T){ return Math.exp(lnk(T, false)); }), th = KK.map(function(v){ return Math.LN2 / v; }), thr = Math.LN2 / K0[cold], RT = 7.2, ts = Math.min(r, RT) / RH * thr;   /* temps filmé : calé sur le bain le plus froid sans catalyseur */
      var ms = th.map(function(v){ return ts >= v * (1 - 1e-9); }), both = ms[0] && ms[1], rat = both && r >= (b ? 0.6 : RH + 0.45), rl = b ? 3.2 : RH + RL, L1 = D.ease(X.u(r, rl, rl + 0.8)), pe = r >= rl + 1.5, fin = r >= rl + 3.5, rk = KK[hot] / KK[cold];
      var CT = [cold, hot], cc = dk ? "#7fb2ff" : "#1a5fa8", ch = dk ? "#ff8a7e" : "#c8372d", COL = [same || cold === 0 ? cc : ch, same ? cc : cold === 1 ? cc : ch], CL = b ? (dk ? "#4fd0a0" : "#0f7a5c") : D.INK, cp = dk ? "#cf9cf0" : "#7b3fa8";
      c.clear(); D.bg(ctx, W, H, 24);
      function facteur(v){ return v < 1.095 ? X.sg(v, 3) : v < 9.95 ? X.sg(v, 2) : v < 995000 ? X.th(+v.toPrecision(2)) : X.sci(v, 2); }
      function divi(u, v){ for (var p = 3; p < 7; p++) for (var q = 3; q <= p; q++) if (facteur(X.rd(u, p) / X.rd(v, q)) === facteur(u / v)) return [X.sg(u, p), X.sg(v, q)]; return [X.sg(u, 6), X.sg(v, 6)]; }
      /* ---- bandeau ---- */
      var big, small, chip = null, gain = KK[0] / K0[0], dc = [cold, hot].map(function(z){ return Math.round(TT[z] - 273.15); }), tm = RT / RH * thr, vite = b && tm >= 1 && KK[0] > 46 && KK[1] > 46;   /* 99 % transformés en moins de 0,1 s : le chronomètre ne peut pas suivre, il reste figé */
      if (same){ big = [["T₁ = T₂ : même k"]]; small = ["change une température pour obtenir une pente", "change T₁ ou T₂ pour obtenir une pente"]; }
      else if (b && rat && !fin){ big = [["k × " + facteur(gain), CL]]; small = ["à " + TT[0] + " K, avec le catalyseur : même solution, même bain", "à " + TT[0] + " K, avec le catalyseur"]; }
      else if (fin){ big = [["E_{a} = " + X.fx(E(b), 0) + " kJ/mol", CL]]; small = b ? ["avec le catalyseur, au lieu de " + X.fx(E(false), 0) + " kJ/mol : pente moins raide", "au lieu de " + X.fx(E(false), 0) + " kJ/mol : pente moins raide", "au lieu de " + X.fx(E(false), 0) + " : pente moins raide"] : ["lue sur la pente de la droite ln k contre 1/T", "lue sur la pente de ln k contre 1/T"]; chip = b ? {t:["− " + CAT + " kJ/mol", "− " + CAT], c:CL} : {t:"k × " + facteur(rk), c:ch}; }
      else if (rat){ big = [["k × " + facteur(rk), ch]]; small = ["de " + dc[0] + " à " + dc[1] + " °C (" + TT[cold] + " à " + TT[hot] + " K) : " + facteur(rk) + " fois plus vite", "de " + dc[0] + " à " + dc[1] + " °C : " + facteur(rk) + " fois plus vite", "de " + dc[0] + " à " + dc[1] + " °C"]; }
      else if (st.avant || b){ big = [["+ catalyseur"]]; small = ["dissous dans les mêmes solutions, mêmes bains", "mêmes solutions, mêmes bains"]; }
      else { big = [[Math.round(TT[cold] - 273.15) + " °C ou " + Math.round(TT[hot] - 273.15) + " °C ?"]]; small = ["la même réaction : combien de fois plus vite à chaud ?", "combien de fois plus vite à chaud ?"]; }
      var sy = X.head(ctx, W, big, small, chip);
      /* ---- scène : deux bains ---- */
      var sh = 254; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var msg = same ? ["Deux bains à la même température"] : st.avant ? ["Et avec un catalyseur ?"] : b ? (r < rl ? (vite ? ["Trop rapide pour un chronomètre", "Trop rapide à chronométrer"] : ["Avec un catalyseur, tout va plus vite", "Avec catalyseur : plus vite"]) : ["E_{a} plus petite : pente moins raide", "Pente moins raide"]) : r < 0.75 || !ms[hot] ? ["La même solution dans deux bains"] : !both ? ["À chaud, la moitié a déjà réagi"] : r < rl ? ["Chaque k donne un point"] : r < rl + 1.5 ? ["À d’autres températures, tout s’aligne", "D’autres températures : aligné"] : ["La pente donne E_{a}"];
      X.msg(ctx, st.M, msg, W, sy + 21, D.INK, st.T, st.F); st.F = false;
      var gap = mob ? 60 : 84, tw = Math.min(200, (W - 20 - 28 - gap) / 2), ty = sy + 64, tH = 100, ph = 34, xs = [W / 2 - gap / 2 - tw, W / 2 + gap / 2];
      [0, 1].forEach(function(z){ var T = TT[z], f = st.avant ? 0 : 1 - Math.exp(-KK[z] * ts), x = xs[z], g = Math.pow(f, 0.85), col = D.rgba("rgb(" + [0, 1, 2].map(function(v){ return Math.round(D.lerp((dk ? [120, 150, 190] : [236, 243, 250])[v], [128, 52, 170][v], g)); }).join(",") + ")", dk ? 0.35 + 0.6 * g : 0.95);
        bain(ctx, x, ty, tw, tH, ph, T, st.T, function(){ erlen(ctx, x + tw / 2, ty + tH - 6, Math.min(tw * 0.64, 104), tH + 14, col, 0.52, st.T, function(){ /* catalyseur dissous : trois gouttes, puis une étiquette sur la solution */
          var cx = x + tw / 2; if (st.avant) for (i = 0; i < 3; i++){ var fa = D.clamp(st.chute * 2 - i * 0.45, 0, 1); if (fa <= 0 || fa >= 1) continue; var gy1 = ty + tH - 6 - (tH + 14) * 0.52, yy = D.lerp(ty - 16, gy1, fa * fa); ctx.fillStyle = "#1f9a72"; ctx.beginPath(); ctx.moveTo(cx, yy - 7); ctx.quadraticCurveTo(cx + 4.4, yy, cx, yy + 4); ctx.quadraticCurveTo(cx - 4.4, yy, cx, yy - 7); ctx.fill(); } }); });
        if (b || (st.avant && st.chute > 0.35)) D.tag(ctx, "+ cat.", x + tw / 2, ty + tH - 28, {s:sm ? 11 : mob ? 12 : 13, c:dk ? "#4fd0a0" : "#0f7a5c", stroke:dk ? "#4fd0a0" : "#0f7a5c"});
        /* lectures sous la plaque */
        var n = X.fit(function(q){ return X.rd(Math.LN2 / X.rd(th[z], q), 3) === X.rd(KK[z], 3); }, 3, 5), ly = ty + tH + ph + 19, sx = z ? "₂" : "₁", tw2 = tw + (mob ? 24 : 18), l1 = ms[z] && !st.avant ? "t_{½} = " + X.sg(th[z], n) + " s" : (st.avant || (b && r < 0.2) ? "t_{½} = ?" : "t_{½} : pas encore"), l2 = mob ? "k" + sx + " = " + X.sg(KK[z], 3) + " s⁻¹" : "k" + sx + " = ln 2 ÷ t_{½} = " + X.sg(KK[z], 3) + " s⁻¹";
        D.T(ctx, l1, x + tw / 2, ly, {s:X.fit2(ctx, l1, tw2, mob ? 13 : 14.5), w:ms[z] && !st.avant ? 800 : 700, c:ms[z] && !st.avant ? D.INK : D.MUT}); if (ms[z] && !st.avant) D.T(ctx, l2, x + tw / 2, ly + 20, {s:X.fit2(ctx, l2, tw2, mob ? 13.5 : 14.5), w:800, c:COL[z]}); });
      X.chrono(ctx, W / 2, ty + 34, mob ? 22 : 30, vite ? 0 : Math.min(1, r / RT)); var te = tm >= 1 && tm < 999 ? 0 : X.ex(tm), tt = (vite ? "< 0,1" : st.avant ? "0,0" : te ? X.fx(ts / Math.pow(10, te), 1) : X.fx(ts, tm < 99.5 ? 1 : 0)) + (te ? "·10" + X.sup(te) : "") + " s";   /* même écriture du début à la fin du film */
      D.T(ctx, tt, W / 2, ty + (mob ? 72 : 84), {s:X.fit2(ctx, tt, gap - 6, mob ? 14 : 17), w:800});
      /* ---- graphe ln k = f(1/T) ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      var ext = [lnk(275, false), lnk(365, false)]; if (b || st.avant) ext.push(lnk(275, true), lnk(365, true)); var lo = Math.min.apply(null, ext), hi = Math.max.apply(null, ext), sp = X.step125(hi - lo, 4); lo = Math.floor(lo / sp) * sp; hi = Math.ceil(hi / sp) * sp;
      var pr = W - (sm ? 112 : mob ? 124 : 166), a = X.plot(ctx, {L:50, R:pr, T:gy + 34, B:gy + gh - 84, x0:2.7, x1:3.7, y0:lo, y1:hi, xt:(mob ? [2.8, 3.0, 3.2, 3.4, 3.6] : [2.8, 3.0, 3.2, 3.4, 3.6]).map(function(v){ return [v, X.fx(v, 1)]; }), yt:X.ticks(lo, hi, 5), yl:"ln k", ylx:22, xl:"1\u202f000/T (K⁻¹)"}); G.ax = a; if (!demo.on && !same && G.p1 && G.p2) D.T(ctx, X.pick(ctx, ["↔ glisse T₁ ou T₂ sur la droite", "↔ glisse T₁ ou T₂"], 12.5, 700, W - 90), W - 24, gy + 17, {s:12.5, w:700, c:D.MUT, a:"right"});
      var F = function(q){ return function(v){ return lnk(1000 / v, q); }; }, px = TT.map(function(T){ return a.X(1000 / T); }), py = TT.map(function(T, z){ return a.Y(lnk(T, b)); });
      X.clipFn(ctx, a, function(){
        if (b) D.line(ctx, X.pts(a, F(false), 2.7, 3.7, 1), "#7a8695", 2, [6, 5]);
        if (!same && L1 > 0){ var xa = 1000 / TT[cold], xb = 1000 / TT[hot]; D.line(ctx, X.pts(a, F(b), D.lerp(xa, 3.7, L1), D.lerp(xa, 2.7, L1), 1), CL, 3); if (pe && Math.abs(px[0] - px[1]) > 6) D.line(ctx, [[px[cold], py[cold]], [px[hot], py[cold]], [px[hot], py[hot]]], D.MUT, 1.6, [4, 4]); } });
      if (b && r > 0.2) D.T(ctx, "sans catalyseur", a.X(2.74), Math.min(a.B - 9, a.Y(lnk(1000 / a.ix(a.X(2.74) + D.tw(ctx, "sans catalyseur", 12.5, 800)), false)) + 11), {s:12.5, w:800, c:D.MUT, halo:X.halo(ctx), a:"left"});
      /* autres températures : les points tombent sur la même droite */
      if (L1 > 0 && !same) [280, 289, 310, 337, 350, 360].forEach(function(T){ if (Math.abs(T - TT[0]) < 5 || Math.abs(T - TT[1]) < 5) return; var v = 1000 / T, x0 = 1000 / TT[cold]; if (v > x0 ? v > D.lerp(x0, 3.7, L1) : v < D.lerp(x0, 2.7, L1)) return; X.ball(ctx, a.X(v), a.Y(lnk(T, b)), 3.8, b ? "#2f9e78" : "#5b6e86"); });
      [cold, hot].forEach(function(z){ if (!ms[z] || st.avant) return; X.dot(ctx, px[z], py[z], COL[z], 6.5); }); G.p1 = ms[0] && !st.avant ? [px[0], py[0]] : null; G.p2 = ms[1] && !st.avant ? [px[1], py[1]] : null;
      [cold, hot].forEach(function(z, o){ if (!ms[z] || st.avant) return; if (same && o) return; var t = same ? "T₁ = T₂" : (z ? "T₂" : "T₁"); var bas = !same && z === cold && (Math.abs(px[0] - px[1]) < 30 || px[z] + 32 > a.R); D.T(ctx, t, px[z] + (bas ? -8 : 10), bas ? Math.min(a.B - 8, py[z] + 15) : py[z] - 13, {s:14, w:800, c:COL[z], a:bas ? "right" : "left", halo:X.halo(ctx), hw:4.5}); });
      /* à droite : rapport des k, puis profil d'énergie */
      var rx = pr + (mob ? 12 : 22), rw = W - 22 - rx, tx = rx + rw / 2;
      if (!rat && !same && !st.avant && !b) D.T(ctx, "k" + (hot ? "₂ ÷ k₁" : "₁ ÷ k₂") + " = ?", rx, a.T + 14, {s:mob ? 14 : 16, w:800, a:"left", c:D.MUT});
      if (rat && !fin && !same){ var dv = b ? divi(KK[0], K0[0]) : divi(KK[hot], KK[cold]), Lr = b ? ["avec ÷ sans", "à " + TT[0] + " K :", dv[0], "÷ " + dv[1], "≈ " + facteur(gain)] : ["k" + (hot ? "₂ ÷ k₁" : "₁ ÷ k₂"), "= " + dv[0], "÷ " + dv[1], "≈ " + facteur(rk)]; Lr.forEach(function(q, j){ D.T(ctx, q, rx, a.T + (b ? 8 : 14) + j * (b ? 24 : 25), {s:X.fit2(ctx, q, rw, mob ? 14 : 16), w:800, a:"left", c:j === Lr.length - 1 ? (b ? CL : ch) : b && j < 2 ? D.MUT : D.INK}); }); }
      if (fin && !same){ var top = ea.value <= 80 ? 80 : ea.value <= 130 ? 130 : 200, by = a.B - 22, hm = by - a.T - 16, al = X.u(r, rl + 3.5, rl + 4.1), hgt = function(e){ return hm * e / top; };
        function hill(e){ var P = []; for (i = 0; i <= 44; i++){ var u = i / 44, base = u < 0.5 ? 0 : -14 * D.ease((u - 0.5) * 2); P.push([rx + u * rw, by - base - 0 - (hgt(e) - (u < 0.5 ? 0 : 0)) * Math.exp(-Math.pow((u - 0.5) / 0.18, 2)) * 1]); } return P; }
        ctx.save(); ctx.globalAlpha = al; if (b) D.line(ctx, hill(E(false)), "#7a8695", 2, [6, 5]); D.line(ctx, hill(E(b)), CL, 3); D.line(ctx, [[rx, by], [tx + 4, by]], D.MUT, 1.2, [4, 4]); D.arrow(ctx, tx, by, tx, by - hgt(E(b)) + 1, CL, 2, 7); if (hgt(E(b)) > 26) D.arrow(ctx, tx, by - hgt(E(b)) + 6, tx, by - 1, CL, 2, 7);
        if (b){ D.T(ctx, X.fx(E(false), 0), tx, by - hgt(E(false)) - 11, {s:mob ? 13 : 14.5, w:800, c:D.MUT, halo:X.halo(ctx)}); D.T(ctx, X.fx(E(b), 0), tx - rw * 0.135 - 5, by - hgt(E(b)) + 3, {s:mob ? 13 : 14.5, w:800, c:CL, a:"right", halo:X.halo(ctx), hw:4}); } else D.T(ctx, "E_{a} = " + X.fx(E(b), 0), tx, by - hgt(E(b)) - 11, {s:mob ? 13 : 14.5, w:800, c:CL, halo:X.halo(ctx)}); D.T(ctx, "réactifs", rx - 2, by + 13, {s:12, w:700, c:D.MUT, a:"left"}); D.T(ctx, "produits", rx + rw, by + 27, {s:12, w:700, c:D.MUT, a:"right"}); ctx.restore(); }
      /* pente, puis Ea : les nombres écrits redonnent le résultat écrit */
      var sl = -E(b) * 1000 / R, dL = lnk(TT[hot], b) - lnk(TT[cold], b), dT = 1 / TT[hot] - 1 / TT[cold], n = X.fit(function(q){ var v = Math.abs(X.rd(sl, q)) * R; return Math.round(v / 1000) === E(b) && X.sci(v, 3) === X.sci(E(b) * 1000, 3); }, 3, 6), nl = X.fit(function(q){ return !same && X.rd(X.rd(dL, q) / X.rd(dT, q), n) === X.rd(sl, n); }, 3, 7), mw = W - 48, fs = mob ? 14 : 15.5, LL = [null, null];
      if (same) LL[0] = {a:[[["Deux points confondus : il faut deux températures", D.MUT]], [["il faut deux températures différentes", D.MUT]]]};
      else { var pq = X.sg(dL, nl) + " ÷ (" + X.sci(dT, nl) + ") = ", pf = [X.sci(sl, n) + " K", CL], ej = X.sci(-sl, n) + " × 8,314 = "; if (pe) LL[0] = {mi:12, a:[[["pente = Δ(ln k) ÷ Δ(1/T) = " + pq], pf], [["pente = " + pq], pf], [[pq], pf]]}; if (fin) LL[1] = {a:[[["E_{a} = " + ej + X.sci(E(b) * 1000, 3) + " J/mol = "], [E(b) + " kJ/mol", CL]], [["E_{a} = " + ej], [X.sci(E(b) * 1000, 3) + " J/mol", CL]]]}; if (!pe) LL[0] = {a:[[["ln k = ln A − (E_{a}/R) × 1/T : pente = −E_{a}/R", D.MUT]], [["pente = −E_{a}/R", D.MUT]]]}; }
      X.lines(ctx, LL, 24, gy + gh - 36, 22, mw, fs);
      /* ---- lectures ---- */
      function rs(v){ return X.htm(X.sg(v, 3)) + " s<sup>−1</sup>"; }
      ro.set(0, ms[0] && !st.avant ? rs(KK[0]) : "—"); ro.set(1, ms[1] && !st.avant ? rs(KK[1]) : "—"); ro.set(2, rat ? "× " + X.htm(same ? "1" : hot ? facteur(rk) : X.sg(1 / rk, 2)) : "—"); ro.set(3, rat ? "× " + X.htm(X.sg(Math.exp(lnk(TT[0] + 10, b) - lnk(TT[0], b)), 3)) : "—");
      var age = th[cold] > 4e17 ? " À " + TT[cold] + " K, t<sub>½</sub> dépasse l’âge de l’Univers : la réaction ne se voit pas." : th[cold] > 3.2e7 ? " À " + TT[cold] + " K, il faudrait plus d’un an pour voir la moitié réagir." : "";
      nt.set((b ? "Catalyseur dissous : E<sub>a</sub> baisse de " + CAT + " kJ/mol, A est supposé inchangé (en gris : sans catalyseur)." : "Réaction d’ordre 1 imaginaire, k = A·e<sup>−E<sub>a</sub>/RT</sup> avec R = 8,314 J/(mol·K).") + " Le chronomètre indique le temps réel de la réaction ; le film est réglé sur le bain le plus froid." + age, age ? "warn" : "");
    }
    k.draw(render);
    var T0 = 0.35, TC = 11.4;
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ if (!st.t) st.F = true; st.t += dt; if (st.t > 23.6){ st.t = 0; st.F = true; } var t = st.t; ea.set(60); la.set(10); t1.set(298); t2.set(323); if (t < TC){ cat.set(false); st.avant = false; st.r = Math.max(0, t - T0); } else { st.avant = t < TC + 1.5; st.chute = X.u(t, TC + 0.3, TC + 1.4); cat.set(!st.avant); st.r = Math.max(0, t - TC - 1.5); } }
      else if (!st.drag) st.r += dt;
      render(); }).play();
  }
});

/* ---------- 4. Pharmacocinétique : doses répétées, un seul compartiment ---------- */
/* silhouette (planche sobre) : moitié droite en courbes de Bézier, unité = 1/100 de la hauteur tête-hanches ; mise en polygone une seule fois */
var SILH = (function(){ var P = [], c = [3.7, 21], B = [[3.9, 25, 4.6, 28.6, 9, 29.6], [16, 31, 24.6, 31.6, 26, 43], [27, 54, 28.6, 60, 29.6, 68], [30.6, 76, 31.6, 82, 32, 88], [32.6, 93.5, 31.6, 97, 29.2, 97], [27, 97, 26.8, 92, 26.4, 88], [25.4, 80, 24.4, 73, 23, 66], [21.8, 58, 20.8, 52, 19.8, 45.5], [18.8, 54, 16.9, 60, 16.5, 66], [16.2, 74, 18.8, 82, 19.4, 92], [19.6, 95, 19.7, 98, 19.7, 100]];
  B.forEach(function(b){ for (var i = 1; i <= 12; i++){ var t = i / 12, u = 1 - t; P.push([u * u * u * c[0] + 3 * u * u * t * b[0] + 3 * u * t * t * b[2] + t * t * t * b[4], u * u * u * c[1] + 3 * u * u * t * b[1] + 3 * u * t * t * b[3] + t * t * t * b[5]]); } c = [b[4], b[5]]; });
  var H = [], a; for (a = 0; a <= 22; a++){ var q = 2.7 - 2.7 * a / 22; H.push([8.1 * Math.sin(q), 11.4 - 10.6 * Math.cos(Math.PI - q) * -1]); }
  /* tête : de la nuque (droite) au sommet */
  H = []; for (a = 0; a <= 24; a++){ var z = 0.47 + (Math.PI - 0.47) * a / 24; H.push([Math.sin(z) * 8, 11.5 + Math.cos(z) * 10.7]); }
  var R = P.slice().reverse().concat([[3.7, 21]], H), L = R.map(function(p){ return [-p[0], p[1]]; }).reverse(); return R.concat(L); })();   /* départ à la hanche droite, tour complet jusqu'à la hanche gauche */
function dansSilh(x, y){ var c = false, i, j, P = SILH; for (i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
/* 60 places bien réparties dans le corps, à distance du contour et des reins */
var PLACES = (function(){ var L = [], i, dm = 7.2, n = 0; for (i = 0; i < 6000 && L.length < 60; i++){ if (i && i % 1500 === 0) dm *= 0.85; var x = (X.hs(i, 1) - 0.5) * 62, y = 3 + X.hs(i, 2) * 93; if (![[0, 0], [2.4, 0], [-2.4, 0], [0, 2.4], [0, -2.4]].every(function(d){ return dansSilh(x + d[0], y + d[1]); })) continue; if (Math.hypot(Math.abs(x) - 7, y - 63) < 6.5 || Math.hypot(x, y - 90) < 5 || Math.hypot(x - 1.5, y - 43) < 6) continue; if (L.some(function(q){ return Math.hypot(q[0] - x, q[1] - y) < dm; })) continue; L.push([x, y]); } return L; })();
SFA.sim({
  id:"uc-c07-pharmacocinetique", ch:"c07", tag:"Cinétique d’ordre 1 et médecine",
  titre:"Doses répétées : accumulation et état d’équilibre",
  resume:"Élimination d’ordre 1, accumulation, plateau après ≈ 5 demi-vies, dose de charge.",
  but:"On injecte un médicament imaginaire X à intervalles réguliers. Chaque dose fait monter la concentration C d’un coup, puis les reins l’éliminent selon une cinétique d’ordre 1. Règle la dose, l’intervalle, la demi-vie et le volume : C reste-t-elle entre le seuil d’efficacité et le seuil de toxicité ? Essaie une dose de charge, et glisse sur la courbe pour revenir en arrière.",
  aRetenir:"k = ln 2/t<sub>½</sub>. Après n injections rapides : C = (D/V)Σ e<sup>−k(t−tᵢ)</sup>. À l’état d’équilibre : C<sub>max</sub> = (D/V)/(1 − e<sup>−kτ</sup>) et C<sub>min</sub> = C<sub>max</sub>·e<sup>−kτ</sup>, avec e<sup>−kτ</sup> = 2<sup>−τ/t½</sup>. Facteur d’accumulation 1/(1 − e<sup>−kτ</sup>) ; plateau après ≈ 4 à 5 t<sub>½</sub>.",
  piege:"Modèle à un seul compartiment, injection instantanée, élimination d’ordre 1 (pas de saturation). Une substance éliminée selon un ordre 0 (l’alcool, par exemple) s’accumule sans plateau si l’apport dépasse l’élimination. Médicament et valeurs imaginaires : c’est un exercice de cinétique, pas un conseil médical.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var Do = k.slider("Dose D (unités arbitraires u)", 100, 1000, 50, 750, "u", man);
    var V = k.slider("Volume de distribution V", 10, 100, 5, 60, "L", man);
    var th = k.slider("Demi-vie t<sub>½</sub>", 1, 24, 0.5, 6, "h", man);
    var tau = k.slider("Intervalle τ entre deux doses", 2, 24, 1, 8, "h", man);
    var mi = k.slider("Seuil d’efficacité", 1, 20, 0.5, 8, "u/L", function(){ man(); if (ma.value <= mi.value) ma.set(Math.floor(mi.value) + 1); });
    var ma = k.slider("Seuil de toxicité", 10, 60, 1, 25, "u/L", function(){ man(); if (mi.value >= ma.value) mi.set(ma.value - 1); });
    var load = k.toggle("Dose de charge (1<sup>re</sup> dose × facteur d’accumulation)", false, function(){ demo.stop(); st.w = 0; st.play = true; st.F = true; });
    k.button("Relancer les injections", function(){ demo.stop(); st.w = 0; st.play = true; st.F = true; }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.cfg = -1; });
    var ro = k.readouts(["C<sub>max</sub> à l’équilibre", "C<sub>min</sub> à l’équilibre", "Facteur d’accumulation", "Plateau atteint vers"]);
    var nt = k.note("", "");
    var st = {pz:-1, wt:0, M:{}, F:true, t:0, w:0, T:0, cfg:-1, play:true, drag:false, X:[], dt:0, id:0, hh:0}, G = {}, tick = X.clock();
    function man(){ demo.stop(); st.w = 1e6; st.play = false; st.F = true; }
    function af(v){ return v < 9.95 ? X.rd(v, 2) : +v.toFixed(1); }   /* valeur telle qu’affichée */
    function mod(){ var e = Math.pow(2, -tau.value / th.value), F = 1 / (1 - e), nd = Math.max(6, Math.ceil(5.5 * th.value / tau.value) + 1), c0 = Do.value / V.value, n1 = -1, M0 = {e:e, F:F, c0:c0}, ch = load.value, j; if (af(c0 * F) <= ma.value && af(c0 * F * e) >= mi.value) for (j = 0; j < 90; j++) if (af(av(M0, j + 1, ch)) >= mi.value){ n1 = j; break; } if (n1 >= 0) nd = Math.max(nd, n1 + 2); var cy = D.clamp(12.6 / nd, 0.16, 1.9); return {n1:n1, e:e, F:F, nd:nd, c0:c0, c1:load.value ? c0 * F : c0, cy:cy, ij:Math.min(0.4, 0.25 * cy), cM:c0 * F, cm:c0 * F * e}; }
    /* juste avant la dose n (n = 0, 1, …), puis pendant l'intervalle qui suit ; ch = 1re dose de charge ou non */
    function av(M, n, ch){ var s = 0, q = Math.pow(M.e, n), f = ch ? M.c0 * M.F : M.c0; if (n <= 0) return 0; s = f * q + M.c0 * (M.e - q) / (1 - M.e); return s; }
    function Ct(M, t, ch){ var n = Math.min(M.nd - 1, Math.floor(t / tau.value + 1e-9)), f = ch && n === 0 ? M.c0 * M.F : M.c0; return (av(M, n, ch) + f) * Math.pow(2, -(t - n * tau.value) / th.value); }
    c.pointer(function(type, p){ var on = X.inBox(G.plot, p, 8); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ demo.stop(); st.drag = true; st.play = false; } if (st.drag) st.F = true; if (st.drag && type !== "up"){ var M = mod(), h = D.clamp(G.ax.ix(p.x), 0.001, M.nd * tau.value - 0.001), n = Math.floor(h / tau.value); st.w = n * M.cy + M.ij + (h - n * tau.value) / tau.value * (M.cy - M.ij); render(); } if (type === "up") st.drag = false; });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, sm = W < 330, dk = D.dk(ctx), M = mod(), i, ch = load.value, tot = M.nd * M.cy, w = Math.min(st.w, tot), n = Math.min(M.nd - 1, Math.floor(w / M.cy)), u = w - n * M.cy, inj = D.clamp(u / M.ij, 0, 1), h = w >= tot ? M.nd * tau.value : (n + (inj < 1 ? 0 : (u - M.ij) / (M.cy - M.ij))) * tau.value, add = n === 0 && ch ? M.c1 : M.c0;
      var C = w >= tot ? av(M, M.nd, ch) : inj < 1 ? av(M, n, ch) + D.ease(inj) * add : Ct(M, h, ch), lo = mi.value, hi = ma.value, okw = af(M.cM) <= hi && af(M.cm) >= lo, mx = 1 / M.e, poss = hi / lo >= mx;   /* mx = C_max/C_min, imposé par τ et t½ : si la fenêtre est plus étroite, aucune dose ne convient */
      var AM = dk ? "#ffb35c" : "#b4600a", GR = dk ? "#4fd0a0" : "#0f7a5c", RE = dk ? "#ff8a7e" : "#c8372d", BL = dk ? "#7fb2ff" : "#1a5fa8", et = 0, SC = [AM, GR, RE], SN = ["trop faible", "efficace", "toxique"];
      function zc(v){ v = af(v); return v > hi ? RE : v < lo ? AM : GR; }
      /* première dose à partir de laquelle C ne sort plus de la fenêtre */
      var n1 = Math.max(0, M.n1); okw = okw && M.n1 >= 0;
      var fin = w >= tot, vu = okw && w >= (n1 + 1) * M.cy - 0.02;
      c.clear(); D.bg(ctx, W, H, 24);
      function u1(v){ return v < 0.05 ? "≈ 0" : v < 9.95 ? X.sg(v, 2) : v < 999.5 ? X.fx(v, 1) : X.th(Math.round(v)); }
      function val(t){ return +t.replace("≈ ", "").replace(/\u202f/g, "").replace(",", "."); }
      var u2 = u1;   /* les comparaisons aux seuils (af) portent sur la même valeur arrondie */
      var C1 = C < 0.05 ? 0 : val(u1(C)); et = C1 > hi ? 2 : C1 >= lo ? 1 : 0;
      var rg = function(q){ return q > 1 ? q + "^{e}" : "1^{re}"; }, F1 = null, d1; for (d1 = 0; d1 < 5; d1++){ F1 = X.rd(+(Do.value * M.F).toFixed(d1), 12); if (u2(F1 / V.value) === u2(M.cM)) break; } var DC = X.th(d1 ? F1.toFixed(d1) : F1);   /* dose de charge : la division écrite redonne C_max */
      var big = fin ? [["C entre "], [u2(M.cm), zc(M.cm)], [" et "], [u2(M.cM) + " u/L", zc(M.cM)]] : [["C = " + (C < 0.05 ? "0" : u1(C)) + " u/L", h === 0 && inj === 0 ? D.INK : SC[et]]];
      var lof = X.fx(lo, lo % 1 ? 1 : 0), nr = n + (inj > 0.5 ? 1 : 0), small = fin ? (okw ? ["C reste dans la fenêtre " + lof + " à " + hi + " u/L dès la " + rg(n1 + 1) + " dose", "C reste dans la fenêtre dès la " + rg(n1 + 1) + " dose", "dans la fenêtre dès la " + rg(n1 + 1) + " dose"] : ["au plateau, C sort de la fenêtre " + lof + " à " + hi + " u/L", "au plateau, C sort de la fenêtre"]) : (function(){ function tx(hh, q, long){ return "t = " + hh + " h · " + q + " dose" + (q > 1 ? "s" : "") + " reçue" + (q > 1 ? "s" : "") + (long ? " · une toutes les " + tau.value + " h" : ""); } var lg = D.tw(ctx, tx(M.nd * tau.value, M.nd, true), mob ? 13 : 14, 600) <= W - 46; return [tx(X.fx(h, 0), nr, lg)]; })();
      var sy = X.head(ctx, W, big, small, fin ? {t:okw ? "dans la fenêtre" : af(M.cM) > hi && af(M.cm) < lo ? "hors fenêtre" : af(M.cM) > hi ? "toxique" : "trop faible", c:okw ? GR : af(M.cM) > hi ? RE : AM} : inj > 0.6 || n ? {t:SN[et], c:SC[et]} : null);
      /* ---- scène ---- */
      var sh = 250; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      /* un message par dose, écrit d’après ce que l’on vient de voir (creux précédent, pic atteint) */
      function pk(j){ return av(M, j, ch) + (j === 0 && ch ? M.c1 : M.c0); }
      var j0 = inj >= 1 ? n : Math.max(0, n - 1), msg = fin ? (okw ? ["Au plateau : X éliminé = X injecté", "Au plateau : entrée = sortie"] : !poss ? ["Aucune dose ne convient : raccourcis τ", "Il faut raccourcir τ"] : af(M.cM) > hi ? ["Il faut une dose plus petite"] : ["Il faut une dose plus grande"])
        : af(pk(j0)) > hi ? ["Dose " + (j0 + 1) + " : C dépasse le seuil toxique", "C dépasse le seuil toxique"] : j0 === 0 ? (ch ? ["Dose de charge : la 1^{re} dose est plus forte", "Dose de charge d’abord"] : inj >= 1 && C1 < lo ? ["C passe sous le seuil d’efficacité", "C passe sous le seuil"] : ["Une dose toutes les " + tau.value + " h : est-ce assez ?", "Toutes les " + tau.value + " h : est-ce assez ?", "Est-ce assez ?"]) : okw && j0 > n1 ? ["C reste dans la fenêtre dès la " + rg(n1 + 1) + " dose", "Dans la fenêtre dès la " + rg(n1 + 1) + " dose"]
        : j0 === 1 && af(av(M, 1, ch)) < lo ? ["Avant la dose 2, C était trop faible", "C était trop faible"] : pk(j0) > 1.02 * pk(j0 - 1) ? ["Les doses s’accumulent : C monte plus haut", "Les doses s’accumulent"] : ["C redescend encore trop bas"];
      X.msg(ctx, st.M, msg, W, sy + 21, D.INK, st.T, st.F); st.F = false;
      var z = 1.94, bx = sm ? 130 : mob ? 146 : D.clamp(W * 0.40, 180, 230), by = sy + 34, PX = function(p){ return [bx + p[0] * z, by + p[1] * z]; }, f = D.clamp(C / Math.max(M.cM, hi), 0, 1);
      function corps(){ ctx.beginPath(); SILH.forEach(function(p, j){ var q = PX(p); if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); }
      D.raw(ctx, function(){
        ctx.save(); corps(); ctx.closePath(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.16)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; } ctx.fillStyle = dk ? "#22324a" : "#eef2f7"; ctx.fill(); ctx.restore();
        ctx.save(); corps(); ctx.closePath(); ctx.clip(); var cg = D.lin(ctx, bx - 60, 0, bx + 60, 0, dk ? [[0, "rgba(150,175,215,.16)"], [0.5, "rgba(150,175,215,.05)"], [1, "rgba(0,0,0,.2)"]] : [[0, "rgba(255,255,255,.8)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(120,140,170,.26)"]]); ctx.fillStyle = cg; ctx.fillRect(bx - 70, by - 4, 140, 210); ctx.fillStyle = dk ? "rgba(90,150,240," + (0.42 * f).toFixed(3) + ")" : "rgba(70,130,210," + (0.42 * f).toFixed(3) + ")"; ctx.fillRect(bx - 70, by - 4, 140, 210);
        /* vaisseaux, cœur, reins, vessie : traits fins */
        ctx.lineCap = "round"; ctx.lineJoin = "round"; var ve = dk ? "rgba(224,140,150,.55)" : "rgba(190,86,98,.42)"; ctx.strokeStyle = ve; ctx.lineWidth = 2.6;
        function tr(L){ ctx.beginPath(); L.forEach(function(q, j){ var a = PX(q); if (!j) ctx.moveTo(a[0], a[1]); else if (q.length > 2){ var b = PX([q[2], q[3]]); ctx.quadraticCurveTo(a[0], a[1], b[0], b[1]); } else ctx.lineTo(a[0], a[1]); }); ctx.stroke(); }
        tr([[-26, 60], [-24.5, 46, -20, 37.5], [-14, 32.5, -3, 37]]); tr([[1, 36], [1, 63]]); tr([[1, 59], [-6, 62]]); tr([[1, 59], [8, 62]]); tr([[1, 37], [0.6, 18]]);
        ctx.strokeStyle = dk ? "rgba(230,200,120,.5)" : "rgba(176,132,40,.45)"; ctx.lineWidth = 1.8; tr([[-7, 67], [-6, 80, -1.6, 88]]); tr([[8, 67], [7, 80, 2, 88]]);
        [[-7.4, 63, 1], [8, 63, -1]].forEach(function(q){ var a = PX(q); ctx.save(); ctx.translate(a[0], a[1]); ctx.scale(q[2], 1); ctx.beginPath(); ctx.moveTo(3, -10); ctx.bezierCurveTo(-8, -13, -10, 11, 2, 10.5); ctx.bezierCurveTo(8, 9, 3, 4, 2.5, 0); ctx.bezierCurveTo(3, -4, 8, -8, 3, -10); ctx.fillStyle = D.lin(ctx, -8, 0, 7, 0, [[0, dk ? "#c98a82" : "#c4837a"], [1, dk ? "#8f5a54" : "#9d5c54"]]); ctx.fill(); ctx.restore(); });
        var hc = PX([1.6, 42.5]), bat = 1 + 0.05 * Math.sin(st.T * 7); ctx.save(); ctx.translate(hc[0], hc[1]); ctx.rotate(-0.25); ctx.scale(bat, bat); ctx.strokeStyle = "#b4525d"; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(1, -5); ctx.bezierCurveTo(1, -13, 8, -13, 8, -7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-6.5, -5); ctx.bezierCurveTo(-3, -9, 5, -8.5, 7.5, -4.5); ctx.bezierCurveTo(10.5, 1, 9.5, 7.5, 5, 11); ctx.bezierCurveTo(-1, 10.5, -9.5, 3, -6.5, -5); ctx.closePath(); ctx.fillStyle = D.lin(ctx, -8, -8, 9, 10, [[0, "#d0757f"], [1, "#9a3b47"]]); ctx.fill(); ctx.restore();
        var vs = PX([0, 90.5]); ctx.fillStyle = dk ? "#a98f4e" : "#e3cd8d"; ctx.beginPath(); ctx.ellipse(vs[0], vs[1], 7.5, 6, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(140,110,40,.5)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
        corps(); ctx.strokeStyle = dk ? "#8a97aa" : "#7a8aa0"; ctx.lineWidth = 1.7; ctx.stroke(); });
      /* médicament X : billes ; une bille = q0 unités */
      var qM = Math.max(M.cM, M.c1) * V.value, q0 = (function(r){ var p = Math.pow(10, Math.floor(Math.log(r) / LN10 + 1e-9)); return [1, 2, 2.5, 5, 10].filter(function(v){ return v * p >= r * 0.9999; })[0] * p; })(qM / 52), want = Math.min(PLACES.length, Math.round(C * V.value / q0)), L = st.X, act = L.filter(function(d){ return d.s < 2; }), gi = 0;
      function libre(){ var us = {}; L.forEach(function(d){ if (d.s < 2) us[d.p] = 1; }); for (var j = 0; j < PLACES.length; j++) if (!us[j]) return j; return 0; }
      if (Math.abs(h - st.hh) > tau.value * 0.75 + 0.01 || h < st.hh || st.dt === 0 || !st.play && !demo.on){ L.length = 0; for (i = 0; i < want; i++) L.push({p:i, s:1, u:1}); act = L.slice(); } st.hh = h;
      var um = 0.056; L.forEach(function(d){ if (d.s === 0) um = Math.min(um, d.u); }); for (i = act.length; i < want; i++){ um -= 0.056; L.push({p:libre(), s:0, u:um}); }
      if (act.length > want){ for (i = act.length; i > want; i--){ var cand = L.filter(function(d){ return d.s === 1; }), d0 = cand[Math.floor(X.hs(st.id++, 11) * cand.length)] || L.filter(function(d){ return d.s < 2; })[0]; if (d0){ var ue = 0.045; L.forEach(function(d){ if (d.s === 2) ue = Math.min(ue, d.u); }); d0.s = 2; d0.u = Math.max(-0.45, Math.min(0, ue - 0.045)); } } }
      var sxE = bx - 26.5 * z - 7, syE = by + 60 * z, vit = Math.max(1, 1.9 / M.cy) * (demo.on && ch ? 1.35 : 1);
      st.X = L.filter(function(d){ d.u += st.dt * vit / (d.s === 0 ? 0.75 : 0.95); if (d.s === 0 && d.u >= 1) d.s = 1; return !(d.s === 2 && d.u >= 1); });
      st.X.forEach(function(d){ var g = PLACES[d.p], P = PX(g), wx = Math.sin(st.T * 1.2 + d.p * 2.1) * 1.8, wy = Math.cos(st.T + d.p * 1.7) * 1.8, a = 1, Q;
        if (d.s === 0){ if (d.u < 0) return; Q = [[sxE, syE], PX([-26, 60]), PX([-23.5, 46]), PX([-18, 36.5]), PX([-4, 36]), [P[0] + wx, P[1] + wy]]; Q = D.along(Q, Math.min(0.999, d.u)); }
        else if (d.s === 1) Q = [P[0] + wx, P[1] + wy];
        else { var r2 = g[0] < 0 ? -1 : 1; Q = D.along([[P[0] + wx, P[1] + wy], PX([r2 * 7.4, 62]), PX([r2 * 5.4, 77]), PX([0, 90.5])], D.clamp(d.u, 0, 0.999)); a = d.u > 0.88 ? (1 - d.u) / 0.12 : 1; }   /* l’élimination s’arrête dans la vessie */
        ctx.save(); ctx.globalAlpha = D.clamp(a, 0, 1); if (d.s === 2){ ctx.globalAlpha *= 0.75; ctx.beginPath(); ctx.arc(Q[0], Q[1], 2.7, 0, 6.2832); ctx.fillStyle = dk ? "#22324a" : "#fff"; ctx.fill(); ctx.strokeStyle = dk ? "#8fb6ec" : "#6d97cf"; ctx.lineWidth = 1.3; ctx.stroke(); } else X.ball(ctx, Q[0], Q[1], 3.5, "#2f6fc4"); ctx.restore(); });   /* bille creuse : déjà éliminée, ne compte plus dans C × V */
      /* seringue : le piston avance pendant l'injection, se recharge entre deux doses */
      var sl = sxE - 24, pi = w >= tot ? 1 : inj < 1 ? inj : D.clamp((u - M.ij) / (M.cy - M.ij), 0, 1) < 0.35 ? 1 : 1 - D.ease(((u - M.ij) / (M.cy - M.ij) - 0.35) / 0.5), bl = Math.max(22, sl * 0.62), x1 = sxE - 12, x0 = x1 - bl, hS = n === 0 && ch ? 20 : 15;
      D.raw(ctx, function(){ var gl = dk ? "#8a97aa" : "#5b6e86"; ctx.strokeStyle = gl; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x1 + 4, syE); ctx.lineTo(sxE + 9, syE); ctx.stroke(); ctx.fillStyle = gl; ctx.fillRect(x1, syE - 2.5, 5, 5);
        var xp = D.lerp(x0 + 3, x1 - 4, pi); ctx.fillStyle = dk ? "rgba(160,190,230,.14)" : "rgba(222,232,243,.8)"; D.rr(ctx, x0, syE - hS / 2, bl, hS, 3); ctx.fill(); ctx.fillStyle = dk ? "rgba(90,150,240,.75)" : "rgba(70,130,210,.7)"; ctx.fillRect(xp, syE - hS / 2 + 1.5, x1 - 1.5 - xp, hS - 3); ctx.fillStyle = "#4b5768"; ctx.fillRect(xp - 3.5, syE - hS / 2 + 1, 4, hS - 2);
        ctx.strokeStyle = dk ? "#9fb0c8" : "#7a8aa0"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(xp - 3, syE); ctx.lineTo(Math.max(17, xp - bl * 0.6), syE); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(Math.max(17, xp - bl * 0.6), syE - 6); ctx.lineTo(Math.max(17, xp - bl * 0.6), syE + 6); ctx.stroke();
        ctx.strokeStyle = gl; ctx.lineWidth = 1.5; D.rr(ctx, x0, syE - hS / 2, bl, hS, 3); ctx.stroke(); ctx.lineWidth = 1; for (i = 1; i < 5; i++){ ctx.beginPath(); ctx.moveTo(x0 + bl * i / 5, syE - hS / 2 + 1); ctx.lineTo(x0 + bl * i / 5, syE - hS / 2 + 5); ctx.stroke(); } });
      var nx = inj >= 1 && w < tot && n + 1 < M.nd && (u - M.ij) / (M.cy - M.ij) >= 0.82 ? n + 1 : n, lx = 24, lm = sxE - 18, dT = nx === 0 && ch ? DC + " u" : X.th(Do.value) + " u", lt = "dose " + (nx + 1);   /* le numéro change dès que la seringue est de nouveau pleine */
      D.T(ctx, lt, lx, syE - 42, {s:X.fit2(ctx, lt, lm, mob ? 13 : 15), w:800, a:"left"}); D.T(ctx, dT, lx, syE - 23, {s:X.fit2(ctx, dT, lm, mob ? 13 : 15), w:800, c:BL, a:"left"});
      /* jauge de concentration : zones colorées, niveau bleu */
      var ymx = Math.max(hi * 1.18, M.cM * 1.12), gx = bx + 32 * z + (sm ? 12 : mob ? 20 : 34), gw = sm ? 16 : 24, gT = sy + 44, gB = sy + sh - 30, gY = function(v){ return gB - D.clamp(v / ymx, 0, 1) * (gB - gT); }, yh = gY(hi), yl = gY(lo), yc = gY(C);
      D.raw(ctx, function(){ D.rr(ctx, gx, gT, gw, gB - gT, 7); ctx.save(); ctx.clip(); ctx.fillStyle = dk ? "rgba(255,120,110,.30)" : "#f6cfca"; ctx.fillRect(gx, gT, gw, yh - gT); ctx.fillStyle = dk ? "rgba(79,208,160,.28)" : "#c9e8da"; ctx.fillRect(gx, yh, gw, yl - yh); ctx.fillStyle = dk ? "rgba(255,179,92,.22)" : "#f7e3c4"; ctx.fillRect(gx, yl, gw, gB - yl); ctx.fillStyle = D.lin(ctx, gx, 0, gx + gw, 0, [[0, "rgba(47,111,196,.95)"], [0.4, "rgba(110,165,235,.95)"], [1, "rgba(30,80,155,.95)"]]); ctx.fillRect(gx + gw * 0.22, yc, gw * 0.56, gB - yc + 2); ctx.restore(); D.rr(ctx, gx, gT, gw, gB - gT, 7); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.8; ctx.stroke(); });
      D.line(ctx, [[gx - 5, yc], [gx + gw + 5, yc]], BL, 2.6);
      var tx = gx + gw + (sm ? 8 : 12), fz = sm ? 12 : mob ? 13 : 15, mw = W - 18 - tx, a1 = Math.max(gT + 7, Math.min((gT + yh) / 2, yh - 9)), a3 = Math.min(gB - 6, Math.max((yl + gB) / 2, yl + 9)), a2 = (yh + yl) / 2; if (a2 - a1 < 17) a2 = a1 + 17; if (a3 - a2 < 17) a3 = a2 + 17; a3 = Math.min(gB - 6, a3); a2 = Math.min(a2, a3 - 17); a1 = Math.min(a1, a2 - 17);
      [["toxique", a1, RE, 2], ["efficace", a2, GR, 1], [mw < 74 ? "faible" : "trop faible", a3, AM, 0]].forEach(function(q){ var on = et === q[3] && (n || inj > 0.6); D.T(ctx, q[0], tx, q[1], {s:X.fit2(ctx, q[0], mw, fz), w:on ? 800 : 600, c:on ? q[2] : D.MUT, a:"left"}); });
      var fb = mob ? 13 : 14, qt = "● = " + X.th(q0) + " u de X", qx = Math.min(gx - 4, W - 24 - D.tw(ctx, qt, fb, 700)); D.T(ctx, qt, qx, sy + sh - 12, {s:fb, w:700, c:BL, a:"left"});
      var et2 = " t_{½} = " + X.fx(th.value, th.value % 1 ? 1 : 0) + " h"; D.T(ctx, X.pick(ctx, ["○ élimination :" + et2, "○ élim. :" + et2], fb, 700, qx - lx - 10), lx, sy + sh - 12, {s:fb, w:700, c:D.MUT, a:"left"});
      /* ---- courbe C(t) ---- */
      var gy = sy + sh + 8, gh = H - gy - 10, AV = ["X imaginaire, u = unité arbitraire : calcul, pas un conseil médical"]; if (D.tw(ctx, AV[0], 14, 600) > W - 44) AV = ["X imaginaire, u = unité arbitraire :", "calcul, pas un conseil médical"]; var na = AV.length, yl2 = gy + gh - 20 - 17 * na; D.card(ctx, 10, gy, W - 20, gh);
      AV.forEach(function(t, j){ D.T(ctx, t, 24, gy + gh - 13 - 17 * (na - 1 - j), {s:14, w:600, c:D.MUT, a:"left"}); }); D.line(ctx, [[24, gy + gh - 7 - 17 * na], [W - 24, gy + gh - 7 - 17 * na]], dk ? "rgba(150,180,230,.22)" : "rgba(19,35,58,.12)", 1);
      var tm = M.nd * tau.value, dx = tau.value * ([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].filter(function(v){ return M.nd / v <= (mob ? 6.01 : 8.01); })[0] || 20), xt = []; for (i = 0; i <= tm + 1e-9; i += dx) xt.push([i, String(i)]);
      var a = X.plot(ctx, {L:50, R:W - 26, T:gy + 32, B:yl2 - 67, x0:0, x1:tm, y0:0, y1:ymx, xt:xt, yt:X.ticks(0, ymx, 4), yl:"C (u/L)", ylx:22, xl:"t (h)"}); G.ax = a; G.plot = [a.L, a.T, a.R, a.B];
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(79,208,160,.15)" : "rgba(15,122,92,.10)"; ctx.fillRect(a.L, a.Y(hi), a.R - a.L, a.Y(lo) - a.Y(hi)); ctx.fillStyle = dk ? "rgba(255,120,110,.10)" : "rgba(200,55,45,.06)"; ctx.fillRect(a.L, a.T, a.R - a.L, a.Y(hi) - a.T); });
      D.line(ctx, [[a.L, a.Y(lo)], [a.R, a.Y(lo)]], GR, 1.6, [6, 5]); D.line(ctx, [[a.L, a.Y(hi)], [a.R, a.Y(hi)]], RE, 1.6, [6, 5]);
      function dents(hx, chg, end){ var P = [[a.X(0), a.Y(0)]], j, q; for (j = 0; j < M.nd; j++){ var t0 = j * tau.value; if (t0 > hx + 1e-9) break; P.push([a.X(t0), a.Y(av(M, j, chg))]); if (t0 >= hx - 1e-9 && end != null){ P.push([a.X(t0), a.Y(end)]); break; } for (q = 0; q <= 14; q++){ var t = t0 + tau.value * q / 14; if (t > hx) t = hx; P.push([a.X(t), a.Y((av(M, j, chg) + (j === 0 && chg ? M.c0 * M.F : M.c0)) * Math.pow(2, -(t - t0) / th.value))]); if (t >= hx) break; } } return P; }
      X.clipFn(ctx, a, function(){ if (ch) D.line(ctx, dents(tm, false), "#7f8b9a", 1.7, [4, 4]); D.line(ctx, dents(h, ch, inj < 1 && w < tot ? C : null), BL, 3); });
      for (i = 0; i < M.nd; i++) if (i <= n) (function(xx){ ctx.fillStyle = BL; ctx.beginPath(); ctx.moveTo(xx, a.B - 1); ctx.lineTo(xx - 4.5, a.B + 6); ctx.lineTo(xx + 4.5, a.B + 6); ctx.closePath(); if (M.nd <= 14) ctx.fill(); })(a.X(i * tau.value));
      /* noms des seuils : là où la courbe complète passe le moins */
      var kl = [W, Do.value, V.value, th.value, tau.value, lo, hi, ch, Math.round(a.T), Math.round(a.B), Math.round(D.tw(ctx, "seuil d’efficacité", 12.5, 800))].join("/"), PO = st.po && st.po.k === kl ? st.po : (st.po = {k:kl});
      function seuil(t, yz, col, ds, gau, mxn){ var tw = D.tw(ctx, t, 12.5, 800), q = PO[t];
        if (!q){ var CD = [], x, LN = [dents(tm, ch, null)], O = [[a.R - 9, a.Y(Math.min(M.cm, ymx)) - 9, a.R + 9, a.Y(Math.min(M.cm, ymx)) + 9]], yo = yz === a.Y(hi) ? a.Y(lo) : a.Y(hi); if (ch) LN.push(dents(tm, false)); O.push([a.L, yo - 1.5, a.R, yo + 1.5]); ["o1", "o2"].forEach(function(z){ if (PO[z]) O.push(PO[z]); });
          ds.forEach(function(d){ if (gau) for (x = a.L + 6; x < a.L + (a.R - a.L) * 0.5; x += 10) CD.push([x, yz + d]); else for (x = a.R - 12 - tw; x > a.L + 5; x -= 10) CD.push([x, yz + d]); });
          q = PO[t] = X.place(CD, tw, 12.5, LN, O, [a.L, a.T - 5, a.R, a.B + 1]); if (q.n <= (mxn || 99)) PO[PO.o1 ? "o2" : "o1"] = [q[0] - 3, q[1] - 7, q[0] + tw + 3, q[1] + 7]; }
        if (q.n > (mxn || 99)) return;   /* pas de place près de la ligne : la jauge porte déjà le nom */ D.T(ctx, t, q[0], q[1], {s:12.5, w:800, c:col, a:"left", halo:X.halo(ctx)}); }
      seuil("seuil toxique", a.Y(hi), RE, [-9, 10]); seuil("seuil d’efficacité", a.Y(lo), GR, [11, -9]); if (a.Y(lo) - a.Y(hi) > 28) seuil(mob ? "fenêtre" : "fenêtre thérapeutique", a.Y(hi), GR, [10, 24], true, 4);
      D.T(ctx, X.pick(ctx, ["τ = " + tau.value + " h : temps entre deux doses", "τ : temps entre deux doses"], 12.5, 700, W - 130), W - 24, a.T - 16, {s:12.5, w:700, c:D.MUT, a:"right"});
      X.dot(ctx, a.X(h), a.Y(Math.min(C, ymx)), SC[et], 6);
      /* calculs */
      /* D/V et 2^(−τ/t½) : juste assez de chiffres, cherchés ensemble, pour que les deux opérations écrites redonnent C_max et C_min */
      var ts = u2(M.cM), ti = u2(M.cm), nc = 3, ne = 2, tq, ok3 = false, es, cs;
      var z0 = M.e < 0.0005; function ecr(){ es = z0 ? "0" : X.fx(X.rd(M.e, ne), Math.max(2, ne - 1 - X.ex(M.e))); cs = X.sg(M.c0, nc); var E = val(es), K = +cs.replace(",", "."); return E < 1 && fmt(K / (1 - E), ts) === ts && fmt(K * E / (1 - E), ti) === ti; }
      function fmt(v, t){ var z = (t.split(",")[1] || "").length; return t.charAt(0) === "≈" ? (v < 0.05 ? t : "") : v >= 999.5 ? X.th(X.fx(v, z)) : X.fx(v, z); }
      function cherche(){ for (tq = 5; tq < 14 && !ok3; tq++) for (nc = 3; nc <= 7 && !ok3; nc++){ ne = tq - nc; if (ne >= 2 && ne <= 7) ok3 = ecr(); } nc--; } cherche(); if (!ok3 && z0){ z0 = false; cherche(); } ecr();
      var LL, uM = [ts + " u/L", zc(M.cM)], um = [ti + " u/L", zc(M.cm)], dn = "÷ (1 − " + es + ")", eg = ti.charAt(0) === "≈" ? " " : " = ";
      if (demo.on ? st.cal : fin) LL = [{mi:15, a:[[["C_{max} = (D/V) ÷ (1 − 2^{−τ/t½}) = " + cs + " " + dn + " = "], uM], [["C_{max} = (D/V) ÷ (1 − 2^{−τ/t½}) = " + cs + " " + dn + " = "], [ts, zc(M.cM)]], [["C_{max} = " + cs + " " + dn + " = "], uM]]}, {mi:15, a:[[["C_{min} = C_{max} × 2^{−τ/t½} = " + cs + " × " + es + " " + dn + eg], um], [["C_{min} = C_{max} × 2^{−τ/t½} = " + cs + " × " + es + " " + dn + eg], [ti, zc(M.cm)]], [["C_{min} = " + cs + " × " + es + " " + dn + eg], um], [["C_{min} = " + cs + " × " + es + " " + dn + eg], [ti, zc(M.cm)]]]}];
      else if (ch) LL = [[["1^{re} dose : " + DC + " ÷ " + V.value + " = "], uM], [["directement le maximum du plateau", D.MUT]]];
      else LL = [{a:[[["Chaque dose ajoute D/V = " + Do.value + " ÷ " + V.value + " = " + X.sg(M.c0, 3) + " u/L"]], [["une dose : D/V = " + Do.value + " ÷ " + V.value + " = " + X.sg(M.c0, 3) + " u/L"]], [["D/V = " + Do.value + " ÷ " + V.value + " = " + X.sg(M.c0, 3) + " u/L"]]]}, {a:[[["puis C est divisée par 2 toutes les " + X.fx(th.value, th.value % 1 ? 1 : 0) + " h", D.MUT]], [["puis C ÷ 2 toutes les " + X.fx(th.value, th.value % 1 ? 1 : 0) + " h", D.MUT]]]}];
      X.lines(ctx, LL, 24, yl2 - 23, 23, W - 48, mob ? 14 : 15.5);
      /* ---- lectures ---- */
      ro.set(0, ts + " u/L"); ro.set(1, ti + " u/L"); ro.set(2, "× " + X.sg(M.F, 3)); ro.set(3, "≈ " + X.fx(4 * th.value, 0) + " à " + X.fx(5 * th.value, 0) + " h");
      var rt = " (C<sub>max</sub>/C<sub>min</sub> = 2<sup>τ/t½</sup> = " + X.sg(mx, 3) + ", plus que " + X.sg(hi / lo, 3) + ", le rapport des deux seuils)";
      var m = !okw && !poss ? "Entre deux doses, C varie trop pour cette fenêtre" + (mx < 1000 ? rt : "") + " : aucune dose D ne convient, il faut raccourcir τ." : af(M.cM) > hi ? "À l’équilibre, C<sub>max</sub> dépasse le seuil de toxicité : il faut une dose D plus petite." : af(M.cm) < lo ? "À l’équilibre, C<sub>min</sub> passe sous le seuil d’efficacité : il faut une dose D plus grande." : "À l’équilibre, C reste dans la fenêtre thérapeutique" + (ch ? ", et la dose de charge y mène dès la première injection." : n1 ? " ; une dose de charge permettrait d’y rester dès la première injection." : " dès la première injection.");
      nt.set(m + " Hypothèse : X est éliminé par les reins seuls ; beaucoup de médicaments le sont aussi par le foie. <b>Médicament X et valeurs imaginaires (u = unité arbitraire) : ceci est un exercice de cinétique, pas un conseil médical.</b>", okw ? "ok" : "warn");
    }
    k.draw(render); if (demo.on) st.w = 0;
    /* le film avance ; il marque un temps au creux quand C est passée sous le seuil, pour qu’on ait 1,1 s pour le voir */
    function avance(dt){ var M = mod(), n = Math.floor(st.w / M.cy + 1e-9), fin = (n + 1) * M.cy - 1e-3, tr = av(M, n + 1, load.value);
      if (M.cy > 1 && n < M.nd - 1 && st.pz !== n && st.w + dt >= fin && tr < mi.value * 0.995){ var vu = Math.min(1, th.value * Math.log(mi.value / tr) / Math.LN2 / tau.value) * (M.cy - M.ij); st.w = fin; st.wt += dt; if (st.wt + vu < 1.1) return; st.pz = n; st.wt = 0; }
      st.w = Math.min(M.nd * M.cy, st.w + dt); if (st.w < 0.05){ st.pz = -1; st.wt = 0; } }
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt;
      if (demo.on){ st.t += dt; if (st.t > 31) st.t = 0; var t = st.t, b = t >= 18; if (st.cfg !== (b ? 1 : 0)){ st.cfg = b ? 1 : 0; st.F = true; Do.set(750); V.set(60); th.set(6); tau.set(8); mi.set(8); ma.set(25); load.set(b); st.w = 0; st.pz = -1; st.wt = 0; } st.play = true; if (t > (b ? 18.8 : 0.3)) avance(dt * (b ? 1.35 : 1)); st.cal = st.w >= mod().nd * mod().cy; }
      else if (st.play){ var M = mod(); avance(dt); if (st.w >= M.nd * M.cy && st.X.every(function(d){ return d.s === 1; })) st.play = false; }
      render(); st.dt = 0.016; }).play();
  }
});

/* ---------- 5. Michaelis-Menten : douze enzymes, leurs sites et la courbe v([S]) ---------- */
SFA.sim({
  id:"uc-c07-michaelis-menten", ch:"c07", tag:"Enzymes",
  titre:"Michaelis-Menten et inhibiteurs",
  resume:"Des sites actifs qui se remplissent, la saturation, K<sub>m</sub>, l’inhibition compétitive ou non compétitive, le double inverse.",
  but:"Douze enzymes transforment le substrat S en produit P. Augmente [S] (curseur, ou glisse le point du graphe) : les sites se remplissent, la vitesse monte, puis plafonne. Quand la moitié des sites sont occupés, [S] = K<sub>m</sub>. Ajoute ensuite un inhibiteur, et compare la courbe directe au tracé de Lineweaver-Burk.",
  aRetenir:"v = V<sub>max</sub>[S]/(K<sub>m</sub> + [S]). v = V<sub>max</sub>/2 quand [S] = K<sub>m</sub>. Compétitif : K<sub>m</sub>′ = K<sub>m</sub>(1 + [I]/K<sub>i</sub>), V<sub>max</sub> inchangée. Non compétitif : V<sub>max</sub>′ = V<sub>max</sub>/(1 + [I]/K<sub>i</sub>), K<sub>m</sub> inchangée. Lineweaver-Burk : 1/v = (K<sub>m</sub>/V<sub>max</sub>)(1/[S]) + 1/V<sub>max</sub>.",
  piege:"V<sub>max</sub> n’est jamais « atteinte » : v tend vers V<sub>max</sub>. Le tracé 1/v amplifie l’erreur des faibles concentrations. Pour [S] ≪ K<sub>m</sub>, la cinétique est d’ordre 1 ; pour [S] ≫ K<sub>m</sub>, d’ordre 0.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var mode = k.seg("Tracé", [["d", "v contre [S]"], ["i", "1/v contre 1/[S]"]], "d", man);
    var s = k.slider("Substrat [S]", 0.1, 30, 0.1, 4, "mmol/L", man);
    var inh = k.seg("Inhibiteur", [["0", "aucun"], ["c", "compétitif"], ["n", "non compétitif"]], "0", man);
    var ci = k.slider("[I] (K<sub>i</sub> = 1 mmol/L)", 0, 5, 0.25, 2, "mmol/L", man);
    var vm = k.slider("V<sub>max</sub>", 10, 100, 5, 60, "µmol/(L·min)", man);
    var km = k.slider("K<sub>m</sub>", 0.2, 10, 0.2, 2, "mmol/L", man);
    var demo = D.demo(k, function(){ st.t = 0; st.F0 = true; });
    var ro = k.readouts(["v à cette [S]", "v / V<sub>max</sub>", "K<sub>m</sub> apparent", "V<sub>max</sub> apparent"]);
    var nt = k.note("", "");
    var N = 12, TB = 1.5, st = {M:{}, F0:true, t:0, T:0, F:0.03, Z:0, dt:0, hit:30, tr:1, msg:null, sat:0, drag:false}, G = {}, tick = X.clock(), PM = [0, 7, 3, 10, 5, 1, 8, 4, 11, 2, 9, 6], PZ = [4, 9, 1, 6, 11, 3, 8, 0, 5, 10, 2, 7], LAY = {};
    var CS = "#ea8a24", CP = "#8a3fa8", CI = "#c8372d", CE = "#7fa6d2";
    function man(){ demo.stop(); st.hit = 30; st.tr = 1; st.msg = null; st.key = null; st.F0 = true; }
    c.pointer(function(type, p){ var on = X.inBox(G.plot, p, 8); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ man(); st.drag = true; G.fx = G.ax; } if (st.drag && type !== "up"){ var x = G.fx.ix(p.x); if (mode.value === "i") x = x <= 1 / 30 ? 30 : 1 / x; s.set(Math.round(D.clamp(x, 0.1, 30) * 10) / 10); render(); } if (type === "up"){ st.drag = false; G.fx = null; } });
    /* disposition : enzymes en rangées, places du substrat et de l'inhibiteur dans les couloirs */
    function lay(W, x0, y0, w, h){ var id = W + "/" + h; if (LAY[id]) return LAY[id]; var nx = W < 420 ? 4 : 6, ny = N / nx, cw = w / nx, chh = h / ny, fR, E = [], P, i, j, dm, q, Rr, rs;
      for (i = 0; i < N; i++) E.push([x0 + (i % nx + 0.5) * cw + (Math.floor(i / nx) % 2 ? 1 : -1) * cw * 0.05, y0 + (Math.floor(i / nx) + 0.5) * chh + chh * 0.12]);
      for (fR = 1; fR > 0.7; fR -= 0.03){ Rr = Math.min(cw * 0.375, chh * 0.335) * fR; rs = Rr * 0.355; P = []; dm = 30;   /* enzymes un peu plus petites si les 36 places ne tiennent pas dans les couloirs */
        for (j = 0; j < 9000 && P.length < 36; j++){ if (j && j % 900 === 0) dm *= 0.92; q = [x0 + rs + X.hs(j, 21) * (w - 2 * rs), y0 + rs + X.hs(j, 22) * (h - 2 * rs)];
          if (E.some(function(e){ return Math.hypot(e[0] - q[0], e[1] - q[1]) < Rr * 1.05 + rs + 3 || (Math.abs(q[0] - e[0]) < rs * 2.1 + 2 && q[1] < e[1] && q[1] > e[1] - Rr * 1.7 - rs) || (fR > 0.8 && Math.hypot(e[0] - Rr * 0.8 - q[0], e[1] - Rr * 1.7 - q[1]) < 1.7 * rs); })) continue; if (P.some(function(p){ return Math.hypot(p[0] - q[0], p[1] - q[1]) < Math.max(dm, 2 * rs + 4.5); })) continue; P.push(q); }
        if (P.length >= 36) break; }
      /* les cinq places les plus éloignées des couloirs d’arrivée vont à l’inhibiteur (fin de liste) */
      P.forEach(function(p){ p[2] = Math.min.apply(null, E.map(function(e){ return Math.hypot(e[0] + Rr * 0.4 - p[0], e[1] - Rr * 1.3 - p[1]); })); }); var F5 = P.slice().sort(function(a, b){ return b[2] - a[2]; }).slice(0, 5); P = P.filter(function(p){ return F5.indexOf(p) < 0; }).concat(F5);
      return (LAY[id] = {E:E, P:P, R:Rr, rs:rs}); }
    function hexa(ctx, x, y, r, col, a, bar){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= a == null ? 1 : D.clamp(a, 0, 1); ctx.beginPath(); for (var i = 0; i < 6; i++){ var g = i * Math.PI / 3; ctx[i ? "lineTo" : "moveTo"](x + Math.cos(g) * r, y + Math.sin(g) * r); } ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - r, y - r, x + r, y + r, [[0, D.shade(col, 0.4)], [0.5, col], [1, D.shade(col, -0.25)]]); ctx.fill(); ctx.strokeStyle = D.shade(col, -0.42); ctx.lineWidth = 1; ctx.lineJoin = "round"; ctx.stroke();
      if (bar){ ctx.strokeStyle = "#ffffff"; ctx.lineWidth = Math.max(1.8, r * 0.3); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - r * 0.42, y); ctx.lineTo(x + r * 0.42, y); ctx.stroke(); } ctx.restore(); }); }
    function tri(ctx, x, y, r, a){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= a == null ? 1 : a; ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(-r * 0.95, 0); ctx.lineTo(r * 0.75, -r * 0.92); ctx.lineTo(r * 0.75, r * 0.92); ctx.closePath(); ctx.fillStyle = D.lin(ctx, -r, -r, r, r, [[0, D.shade(CI, 0.35)], [1, D.shade(CI, -0.15)]]); ctx.fill(); ctx.strokeStyle = D.shade(CI, -0.42); ctx.lineWidth = 1; ctx.lineJoin = "round"; ctx.stroke(); ctx.restore(); }); }
    function enzyme(ctx, x, y, Rr, off, def){ var dk = D.dk(ctx), q = def * 0.09, col = off ? (dk ? "#5d6b80" : "#b4bfcd") : (dk ? "#4f7fb8" : CE);
      D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.scale(Rr, Rr); ctx.beginPath(); ctx.moveTo(0.45 - q, -0.86); ctx.bezierCurveTo(0.86, -0.78, 1.08, -0.42, 1.06, 0.04); ctx.lineTo(0.70, 0.22); ctx.lineTo(1.0, 0.42); ctx.bezierCurveTo(0.86, 0.86, 0.42, 1.02, 0, 1); ctx.bezierCurveTo(-0.62, 1.0, -1.06, 0.56, -1.05, 0); ctx.bezierCurveTo(-1.04, -0.44, -0.84, -0.78, -0.45 + q, -0.86); ctx.lineTo(-0.40 + q, -0.50); ctx.lineTo(-0.205, -0.155); ctx.lineTo(0.205, -0.155); ctx.lineTo(0.40 - q, -0.50); ctx.closePath();
        if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } ctx.fillStyle = D.rad(ctx, -0.35, -0.3, 0.05, 1.6, [[0, D.shade(col, 0.5)], [0.55, col], [1, D.shade(col, -0.3)]]); ctx.fill(); ctx.shadowColor = "transparent"; ctx.strokeStyle = D.shade(col, -0.45); ctx.lineWidth = 1.4 / Rr; ctx.lineJoin = "round"; ctx.stroke(); ctx.restore(); }); }
    function fr(x){ return x - Math.floor(x); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, sm = W < 330, dk = D.dk(ctx), Sv = Math.round(s.value * 10) / 10, VM = vm.value, KM = Math.round(km.value * 10) / 10, md = inh.value, I = md === "0" ? 0 : ci.value, kI = 1 + I, Ka = md === "c" ? KM * kI : KM, Va = md === "n" ? VM / kI : VM, v = Va * Sv / (Ka + Sv), v00 = VM * Sv / (KM + Sv), i;
      var th = Sv / (Ka + Sv), io = md === "c" ? KM * I / (Ka + Sv) : 0, li = 1 - th - io, i2 = md === "n" ? I / kI : 0, Tp = TB / th, mc = io > 0 ? 3 : 1;   /* avec un inhibiteur compétitif : trois tours pour un séjour de I, trois fois plus long (mêmes parts de temps) */
      st.F = fr(st.F + st.dt / Tp / mc); st.Z = fr(st.Z + st.dt / 7);
      var cv = dk ? "#7fb2ff" : "#1a5fa8", cr = dk ? "#ff8a7e" : "#c8372d", co = dk ? "#ffb35c" : "#b4600a", cg = dk ? "#4fd0a0" : "#0f7a5c", hal = X.halo(ctx), I0 = I > 0;
      function net(t){ return t.indexOf(",") < 0 ? t : t.replace(/0+$/, "").replace(/,$/, ""); } function n1(x){ return x > 0 && x < 0.995 ? X.sg(x, 2) : net(X.fx(x, 1)); } function n2(x){ return net(X.fx(x, 2)); }
      var sS = net(X.fx(Sv, 1)), dV, sV; for (dV = 1; dV < 6; dV++){ sV = net(X.fx(Va, dV)); if (Math.abs(+sV.replace(",", ".") - Va) < 0.02 && n1(+sV.replace(",", ".") * Sv / (Ka + Sv)) === n1(v)) break; }   /* V_max′ : assez de chiffres pour que l’opération écrite redonne v */
      c.clear(); D.bg(ctx, W, H, 24);
      /* état des douze enzymes : cycle lié → libre → (inhibiteur) → libre ; la part du cycle passée liée vaut exactement [S]/(Km′ + [S]) */
      var sy = 90, sh = 250, L = lay(W, 22, sy + 40, W - 44, sh - 40 - 34), nl = 0, EN = [];
      for (i = 0; i < N; i++){ var pz = fr(st.Z + PZ[i] / N), x = fr(st.F + PM[i] / N) * mc, c1 = 1 - io, fi = mc * c1, e = {A:pz < i2, pz:pz, S:false, I:false, tl:0, ts:9, tb:9, ti:9, tr:9};
        if (x < fi){ var kc = Math.min(mc - 1, Math.floor(x / c1)), y = x - kc * c1; e.S = y < th; e.tl = y * Tp; if (!e.S) e.ts = (y - th) * Tp; e.tb = (c1 - y + (kc === mc - 1 ? mc * io : 0)) * Tp; } else { e.I = io > 0; e.ti = (x - fi) * Tp; e.tr = (mc - x) * Tp; e.ts = li * Tp + e.ti; e.tb = e.tr; }
        e.Ar = fr(pz - e.ts / 7) < i2; e.LV = D.clamp(0.5 - li * Tp, 0, 0.25); e.tx = e.S ? e.tl - (TB - e.LV) : e.ts + e.LV; if ((e.S && e.tx < 0.1) || (!e.S && !e.I && e.LV > 0 && e.tb < 0.05)) nl++; EN.push(e); }   /* LV : le produit ne part avant la fin du séjour que si le site reste libre moins de 0,5 s ; nl compte les sites où l’on voit quelque chose */
      var demi = Math.abs(Sv - Ka) < 0.051, sature = Sv >= 14.9 * Ka || st.key === "sat";
      var big, small, chip = {t:[X.fx(th * 100, 0) + " % en moyenne", X.fx(th * 100, 0) + " % moy."], c:co};
      if (I0){ big = [["v = " + n1(v), cr], [" au lieu de " + n1(v00)]]; small = md === "c" ? (th > 1.5 * io ? ["µmol/(L·min) · V_{max} inchangée, K_{m}′ = " + n2(Ka) + " mmol/L", "V_{max} inchangée, K_{m}′ = " + n2(Ka) + " mmol/L", "V_{max} inchangée, K_{m}′ = " + n2(Ka)] : ["µmol/(L·min) · I prend la place de S : K_{m}′ = " + n2(Ka) + " mmol/L", "I prend la place de S : K_{m}′ = " + n2(Ka) + " mmol/L", "I prend la place de S : K_{m}′ = " + n2(Ka)]) : ["µmol/(L·min) · enzymes bloquées : V_{max}′ = " + sV, "enzymes bloquées : V_{max}′ = " + sV]; chip = null; }
      else if (demi && st.key !== "monte"){ big = [["[S] = K_{m} = " + n1(KM) + " mmol/L", co]]; small = ["v = V_{max}/2 = " + n1(v) + " µmol/(L·min) : " + nl + " sites sur 12 occupés", "v = V_{max}/2 = " + n1(v) + " : " + nl + " sites sur 12 occupés", "v = V_{max}/2 = " + n1(v) + " : " + nl + " sites sur 12"]; chip = null; }
      else if (sature){ big = [["v tend vers V_{max} = " + n1(VM), cr]]; small = ["v = " + n1(v) + " µmol/(L·min) : presque tous les sites sont occupés", "v = " + n1(v) + " : presque tous les sites occupés", "v = " + n1(v) + " : sites presque tous pris"]; chip = null; }
      else { big = [["v = " + n1(v) + " µmol/(L·min)"]]; small = ["[S] = " + sS + " mmol/L · en ce moment : " + nl + " site" + (nl > 1 ? "s" : "") + " sur 12", "en ce moment : " + nl + " site" + (nl > 1 ? "s" : "") + " sur 12"]; }
      X.head(ctx, W, big, small, chip);
      /* ---- scène ---- */
      D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"}); D.raw(ctx, function(){ D.rr(ctx, 18, sy + 36, W - 36, sh - 36 - 32, 10); ctx.fillStyle = dk ? "rgba(90,140,200,.16)" : "#eaf3fb"; ctx.fill(); });
      var msg = st.msg || (I0 ? (md === "c" ? (th > 1.5 * io ? ["Beaucoup de substrat : S l’emporte sur l’inhibiteur", "S l’emporte sur l’inhibiteur"] : ["L’inhibiteur occupe le site actif", "I occupe le site actif"]) : ["L’inhibiteur se fixe ailleurs et bloque l’enzyme", "I se fixe ailleurs et bloque l’enzyme", "I se fixe ailleurs et bloque"]) : demi ? ["La moitié des sites sont occupés", "Moitié des sites occupés"] : th > 0.9 ? ["Enzymes saturées : S fait la queue", "Saturation : S fait la queue"] : ["Plus de substrat, plus de sites occupés", "Plus de S, plus de sites occupés"]);
      X.msg(ctx, st.M, msg, W, sy + 20, D.INK, st.T, st.F0); st.F0 = false;
      var nS = Math.max(1, Math.round(Sv)), nI = I0 ? Math.max(1, Math.round(I)) : 0, Rr = L.R, rs = L.rs, used = {}, P = L.P, nP = P.length; nS = Math.min(nS, nP - nI);
      function wp(j){ return [P[j][0] + Math.sin(st.T * 0.9 + j * 2.3) * 2.2, P[j][1] + Math.cos(st.T * 0.8 + j * 1.7) * 2.2]; }
      /* chaque enzyme puise dans la place libre la plus proche de son site */
      EN.forEach(function(e, j){ var a = L.E[j], best = 1e9, q; e.x = a[0]; e.y = a[1]; e.sl = null; for (q = 0; q < nS; q++){ if (used[q] || P[q][1] > a[1] - Rr * 0.7) continue; var d = Math.hypot(P[q][0] - a[0], P[q][1] - a[1] + Rr); if (d < best){ best = d; e.sl = q; } } if (best > Rr * 3.2) e.sl = null; if (e.sl != null) used[e.sl] = 1; best = 1e9; e.sI = null; for (q = nP - nI; q < nP; q++){ d = Math.hypot(P[q][0] - a[0], P[q][1] - a[1]); if (d < best){ best = d; e.sI = q; } } });
      var al = {}; EN.forEach(function(e){ if (e.sl == null) return; var t = e.S ? e.tl : -1; if (e.tb < 0.5) al[e.sl] = 0; else if (t >= 0) al[e.sl] = Math.min(1, t / 0.5); });
      for (i = 0; i < nS; i++){ var q = wp(i), aa = al[i] == null ? 1 : al[i]; if (aa > 0.02) hexa(ctx, q[0], q[1], rs, CS, aa); }
      for (i = nP - nI; i < nP; i++){ q = wp(i); if (md === "c") hexa(ctx, q[0], q[1], rs, CI, 1, true); else tri(ctx, q[0], q[1], rs * 0.95); }
      EN.forEach(function(e){ enzyme(ctx, e.x, e.y, Rr, e.A || e.I, e.A ? 1 : 0); });
      EN.forEach(function(e){ var sx = e.x, sY = e.y - Rr * 0.485, w0 = [e.x + Rr * 0.55, e.y - Rr * 1.42], u;
        var tx = e.tx, sort = tx > 0 && tx < 1.05;   /* le produit quitte le site avant que le substrat suivant n’y entre */
        if (e.S && tx <= 0){ var cvr = e.A ? 0 : D.ease(X.u(e.tl, TB * 0.48, TB * 0.76)); if (cvr > 0 && cvr < 1) D.raw(ctx, function(){ D.glow(ctx, sx, sY, Rr * 0.95, "#ffcf6b", 0.8 * Math.sin(Math.PI * cvr)); }); hexa(ctx, sx, sY, rs, cvr > 0.5 ? CP : CS, 1); }
        if (e.I){ var ui = D.ease(e.ti / 0.3), uo2 = D.ease(X.u(0.3 - e.tr, 0, 0.3)); hexa(ctx, D.lerp(w0[0] + 4, sx, ui) - Rr * 0.7 * uo2, D.lerp(w0[1], sY, ui) - Rr * 1.1 * uo2, rs, CI, Math.min(1, 0.3 + e.ti / 0.3) * (1 - uo2), true); }
        if (e.A) tri(ctx, e.x + Rr * 0.93, e.y + Rr * 0.22, rs * 0.9);
        /* substrat qui arrive, produit qui repart */
        if (e.tb < 0.5){ u = 1 - e.tb / 0.5; var p0 = e.sl != null ? wp(e.sl) : [w0[0] + Rr * 0.12, w0[1] - 3], ap = e.sl != null ? 1 : Math.min(1, u * 3), Q = u < 0.76 ? [D.lerp(p0[0], w0[0], D.ease(u / 0.76)), D.lerp(p0[1], w0[1], D.ease(u / 0.76))] : [D.lerp(w0[0], sx, (u - 0.76) / 0.24), D.lerp(w0[1], sY, (u - 0.76) / 0.24)]; hexa(ctx, Q[0], Q[1], rs, CS, ap); }
        if (sort){ u = tx / 1.05; var uo = 1 - Math.pow(1 - u, 2.6); hexa(ctx, sx - Rr * 0.8 * uo, sY - Rr * 1.22 * uo, rs, (e.S ? e.A : e.Ar) ? CS : CP, (1 - Math.pow(u, 3)) * (e.I ? D.clamp(1 - e.ti / 0.25, 0, 1) : 1)); } });
      /* légende */
      var ly = sy + sh - 16, lx = 24, fz = mob ? 12.5 : 14, LS = I0 ? [["enzyme", "substrat S", "produit P", "inhibiteur I"], ["enzyme", "S", "P", "inhibiteur I"], ["enz.", "S", "P", "inhib. I"]] : [["enzyme", "substrat S", "produit P"]], tw = 0, LG = null;
      LS.some(function(g){ LG = g; tw = g.reduce(function(m, q){ return m + D.tw(ctx, q, fz, 700) + 20; }, 0); return tw + 9 * (g.length - 1) <= W - 50; });   /* libellés complets s’ils tiennent à la largeur mesurée */
      var gp = Math.min(24, (W - 50 - tw) / Math.max(1, LG.length - 1));
      LG.forEach(function(g, j){ if (j === 0) enzyme(ctx, lx + 7, ly, 8, false, 0); else if (j === 3 && md === "n") tri(ctx, lx + 7, ly, 7); else hexa(ctx, lx + 7, ly, 7, [0, CS, CP, CI][j], 1, j === 3); D.T(ctx, g, lx + 19, ly, {s:fz, w:700, a:"left"}); lx += 20 + D.tw(ctx, g, fz, 700) + gp; });
      /* ---- graphe ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh); var a, dir = mode.value === "d";
      if (dir){ var ym = VM * 1.14; a = X.plot(ctx, {L:50, R:W - 28, T:gy + 34, B:gy + gh - 84, x0:0, x1:30, y0:0, y1:ym, xt:X.ticks(0, 30, 6), yt:X.ticks(0, ym, 5), tx:11, ty:14, yl:"v (µmol/(L·min))", ylx:22, xl:"[S] (mmol/L)"}); G.ax = a; G.plot = [a.L, a.T, a.R, a.B];
        var f0 = function(x){ return VM * x / (KM + x); }, f1 = function(x){ return Va * x / (Ka + x); }, sh1 = st.sat > 0.01;
        if (sh1){ ctx.save(); ctx.globalAlpha = st.sat; D.line(ctx, [[a.L, a.Y(VM)], [a.R, a.Y(VM)]], cr, 1.7, [7, 5]); if (I0 && md === "n") D.line(ctx, [[a.L, a.Y(Va)], [a.R, a.Y(Va)]], cr, 1.7, [7, 5]); ctx.restore(); }
        X.clipFn(ctx, a, function(){ if (I0) D.line(ctx, X.pts(a, f0, 0, 30, 90), "#7f8b9a", 1.9, [5, 5]); if (st.tr) D.line(ctx, X.pts(a, f1, 0, 30, 90), D.rgba(cv, 0.35), 2); D.line(ctx, X.pts(a, f1, 0, demo.on ? st.hit : Sv, 90), cv, 3.4); });
        var OB = [[a.X(Sv) - 9, a.Y(v) - 9, a.X(Sv) + 9, a.Y(v) + 9]]; if (st.km > 0.01 && Ka <= 30){ ctx.save(); ctx.globalAlpha = st.km; D.line(ctx, [[a.L, a.Y(Va / 2)], [a.X(Ka), a.Y(Va / 2)], [a.X(Ka), a.B]], co, 2, [4, 4]); X.dot(ctx, a.X(Ka), a.B, co, 4.5); var pr = I0 && md === "c" ? "′" : "", kx = a.X(Ka) + 9, tl = "K_{m}" + pr + " = " + n2(Ka); var hau = a.B - a.Y(Va / 2) < 26 && a.B - a.Y(Va) < 40, xm = hau && I0 && md === "n" ? a.R - 14 - D.tw(ctx, "V_{max}′ = " + sV, 14, 800) : a.R;   /* ne pas passer sous « V_max′ » */ if (kx + D.tw(ctx, tl, 14, 800) > xm) kx = a.X(Ka) - 9 - D.tw(ctx, tl, 14, 800); OB.push([kx, a.B - 40, kx + D.tw(ctx, tl, 14, 800), a.B], [a.X(Ka) - 8, a.Y(Va / 2) - 6, a.X(Ka) + 8, a.B]); D.T(ctx, tl, Math.max(a.L + 4, kx), hau ? a.Y(Va) - 12 : a.B - 11, {s:14, w:800, c:co, a:"left", halo:hal, hw:5}); var hv = "V_{max}" + (I0 && md === "n" ? "′" : "") + "/2 = " + n1(Va / 2), hw = D.tw(ctx, hv, 14, 800), hx = a.X(Ka) + 10; if (a.B - a.Y(Va / 2) > 42){ OB.push(hx + hw > a.R ? [a.X(Ka) - 10 - hw, a.Y(Va / 2) - 20, a.X(Ka) - 10, a.Y(Va / 2)] : [hx, a.Y(Va / 2) + 3, hx + hw, a.Y(Va / 2) + 24]); if (hx + hw > a.R) D.T(ctx, hv, a.X(Ka) - 10, a.Y(Va / 2) - 12, {s:14, w:800, c:co, a:"right", halo:hal, hw:5}); else D.T(ctx, hv, hx, a.Y(Va / 2) + 13, {s:14, w:800, c:co, a:"left", halo:hal, hw:5}); } ctx.restore(); }
        if (sh1){ ctx.save(); ctx.globalAlpha = st.sat; D.T(ctx, "V_{max} = " + n1(VM), a.R - 2, a.Y(VM) - 10, {s:14, w:800, c:cr, a:"right", halo:hal, hw:5}); if (I0 && md === "n") D.T(ctx, "V_{max}′ = " + sV, a.R - 2, a.Y(Va) - 10, {s:14, w:800, c:cr, a:"right", halo:hal, hw:5}); ctx.restore(); }
        if (I0){ var tsi = "sans inhibiteur", wsi = D.tw(ctx, tsi, 12.5, 800), CSI = [], px; for (px = a.L + 30; px < a.R - wsi; px += 12) [15, -13, 20, -17].forEach(function(dy){ CSI.push([px, a.Y(f0(a.ix(px + wsi / 2))) + dy]); }); CSI.sort(function(p, q){ return Math.abs(p[0] - a.X(9)) - Math.abs(q[0] - a.X(9)); }); for (px = a.L + 6; px < a.X(9); px += 6) CSI.push([px, a.Y(VM) + 11]);
          OB.push([a.R - 95, a.Y(VM) - 20, a.R, a.Y(VM) + 1], [a.L, a.Y(VM) - 2, a.R, a.Y(VM) + 2]); if (md === "n") OB.push([a.R - 95, a.Y(Va) - 20, a.R, a.Y(Va) + 1], [a.L, a.Y(Va) - 2, a.R, a.Y(Va) + 2]);
          var ps = X.place(CSI, wsi, 12.5, [X.pts(a, f0, 0, 30, 60), X.pts(a, f1, 0, 30, 60)], OB, [a.L, a.T - 4, a.R, a.B]); D.T(ctx, tsi, ps[0], ps[1], {s:12.5, w:800, c:D.MUT, a:"left", halo:hal, hw:4}); }
        X.dot(ctx, a.X(Sv), a.Y(v), D.INK, 7); }
      else { var fx = st.drag && G.fx, x1 = fx ? fx.x1 : Math.max(2.2 / KM, Math.min(1.12 / Sv, 10)), x0 = -Math.max(1.35 / KM, 0.1 * x1), g0 = function(x){ return KM / VM * x + 1 / VM; }, g1 = function(x){ return Ka / Va * x + 1 / Va; }, yt = Math.max(g0(x1), g1(x1)) * 1.06, y0 = -0.17 * yt, d2 = X.step125(yt, 4), dg = Math.max(0, -Math.floor(Math.log(d2) / LN10 + 1e-9)), dx = X.step125(x1 - x0, 6), dn = Math.max(0, -Math.floor(Math.log(dx) / LN10 + 1e-9)), xt = [], yk = []; for (i = Math.ceil(x0 / dx); i * dx <= x1 + 1e-9; i++) xt.push([i * dx, X.fx(i * dx, dn)]); for (i = 0; i * d2 <= yt; i++) yk.push([i * d2, i ? X.fx(i * d2, dg) : "0"]);
        x0 = Math.min(x0, -(1 / KM) - (D.tw(ctx, "−1/K_{m}", 14, 800) + 14) / (W - 86) * (x1 + 1.6 / KM)); y0 = -0.07 * yt; a = X.plot(ctx, {L:58, R:W - 28, T:gy + 34, B:gy + gh - 84, x0:x0, x1:x1, y0:y0, y1:yt, xt:xt, yt:yk, yl:mob ? "1/v (L·min/µmol)" : "1/v (L·min/µmol)", ylx:22, xl:"1/[S] (L/mmol)"}); a.x1 = x1; G.ax = a; G.plot = [a.X(0), a.T, a.R, a.B];
        D.line(ctx, [[a.X(0), a.T - 5], [a.X(0), a.B]], D.INK, 1.3); D.line(ctx, [[a.L, a.Y(0)], [a.R, a.Y(0)]], D.INK, 1.3);
        X.clipFn(ctx, a, function(){ if (I0) D.line(ctx, X.pts(a, g0, -1 / KM, x1, 1), "#7f8b9a", 1.9, [5, 5]); D.line(ctx, X.pts(a, g1, -1 / Ka, x1, 1), cv, 3.2); });
        X.dot(ctx, a.X(0), a.Y(1 / Va), cr, 5.5); X.dot(ctx, a.X(-1 / Ka), a.Y(0), co, 5.5); if (1 / Sv <= x1) X.dot(ctx, a.X(1 / Sv), a.Y(1 / v), D.INK, 7);
        /* étiquettes : −1/K_m à gauche du point et au-dessus de l’axe, 1/V_max plus haut */
        var t1 = "−1/K_{m}" + (md === "c" && I0 ? "′" : ""), w1 = D.tw(ctx, t1, 14, 800), xk = a.X(-1 / Ka) - 7, y1k = a.Y(0) - 12, t2 = "1/V_{max}" + (md === "n" && I0 ? "′" : ""), w2 = D.tw(ctx, t2, 14, 800), y2k = Math.min(a.Y(1 / Va) - 10, y1k - (a.X(0) - 9 - w2 < xk ? 19 : 0)), OI = [[xk - w1, y1k - 9, xk, y1k + 9], [a.X(0) - 9 - w2, y2k - 9, a.X(0) - 9, y2k + 9]];
        D.T(ctx, t1, xk, y1k, {s:14, w:800, c:co, a:"right", halo:hal, hw:5}); D.T(ctx, t2, a.X(0) - 9, y2k, {s:14, w:800, c:cr, a:"right", halo:hal, hw:5});
        if (I0){ var ti2 = "sans inhibiteur", wi = D.tw(ctx, ti2, 12.5, 800), CI2 = [], qx; for (qx = a.R - wi - 6; qx > a.X(0) + 8; qx -= 12) [-14, -19, 15, 20].forEach(function(dy){ CI2.push([qx, a.Y(g0(a.ix(qx + wi / 2))) + dy]); });
          var pi2 = X.place(CI2, wi, 12.5, [X.pts(a, g0, -1 / KM, x1, 20), X.pts(a, g1, -1 / Ka, x1, 20), [[a.L, a.Y(0)], [a.R, a.Y(0)]]], OI.concat([[a.X(1 / Sv) - 9, a.Y(1 / v) - 9, a.X(1 / Sv) + 9, a.Y(1 / v) + 9]]), [a.L, a.T - 4, a.R, a.B]); D.T(ctx, ti2, pi2[0], pi2[1], {s:12.5, w:800, c:D.MUT, a:"left", halo:hal, hw:4}); } }
      /* calculs */
      var vf = "V_{max}" + (md === "n" && I0 ? "′" : "") + "[S] ÷ (K_{m}" + (md === "c" && I0 ? "′" : "") + " + [S]) = ", vo = sV + " × " + sS + " ÷ (" + n2(Ka) + " + " + sS + ") = ", vr = [n1(v), I0 ? cr : cv], LL = [{a:[[["v = " + vf + vo], vr], [["v = " + vo], vr]]}, null], ko = n1(KM) + " × (1 + " + n2(I) + ") = ", vk = n1(VM) + " ÷ (1 + " + n2(I) + ") = ";
      LL[1] = I0 ? (md === "c" ? {a:[[["K_{m}′ = K_{m}(1 + [I]/K_{i}) = " + ko], [n2(Ka) + " mmol/L", co]], [["K_{m}′ = " + ko], [n2(Ka) + " mmol/L", co]]]} : {a:[[["V_{max}′ = V_{max} ÷ (1 + [I]/K_{i}) = " + vk], [sV, cr]], [["V_{max}′ = " + vk], [sV, cr]]]}) : demi && st.key !== "monte" ? [["[S] = K_{m} : v est la moitié de V_{max}", co]] : th < 0.12 && st.key !== "monte" ? {a:[[["[S] petite devant K_{m} : v ≈ proportionnelle à [S]", D.MUT]], [["[S] ≪ K_{m} : v ≈ proportionnelle à [S]", D.MUT]], [["[S] ≪ K_{m} : v proportionnelle à [S]", D.MUT]]]} : (sature || th > 0.9) && st.key !== "monte" ? {a:[[["[S] grande devant K_{m} : v ne dépend presque plus de [S]", D.MUT]], [["[S] ≫ K_{m} : v ne dépend presque plus de [S]", D.MUT]], [["[S] ≫ K_{m} : v presque constante", D.MUT]]]} : {a:[[["part moyenne des sites occupés : [S] ÷ (K_{m} + [S]) = " + X.fx(th * 100, 0) + " %", D.MUT]], [["part moyenne : [S] ÷ (K_{m} + [S]) = " + X.fx(th * 100, 0) + " %", D.MUT]], [["part moyenne : " + X.fx(th * 100, 0) + " %", D.MUT]]]};
      X.lines(ctx, LL, 24, gy + gh - 37, 23, W - 48, mob ? 14 : 15.5);
      /* ---- lectures ---- */
      ro.set(0, (v < 0.995 ? n1(v) : X.fx(v, 1)) + " µmol/(L·min)"); ro.set(1, X.fx(v / VM * 100, 0) + " %"); ro.set(2, n2(Ka) + " mmol/L"); ro.set(3, (net(X.fx(Va, 1)) === sV ? X.fx(Va, 1) : sV) + " µmol/(L·min)");
      nt.set((I0 ? (md === "c" ? "Compétitif : I et S se disputent le même site. V<sub>max</sub> ne change pas : avec assez de substrat, S l’emporte." : "Non compétitif (cas idéal : même K<sub>i</sub> avec ou sans S) : I se fixe sur un autre site. Une part [I]/(K<sub>i</sub> + [I]) des enzymes ne transforme plus rien : V<sub>max</sub> baisse, K<sub>m</sub> ne change pas, et ajouter du substrat n’y peut rien.") : "Chaque enzyme alterne entre « site occupé » et « site libre ».") + " Modèle simplifié (état quasi stationnaire) : 12 enzymes suivies ; une pastille libre pour 1 mmol/L. Le dessin est un instantané ; c’est la part moyenne des sites occupés qui fixe v. En réalité, S est bien plus abondant que l’enzyme." + (I0 ? " Pointillés gris : sans inhibiteur." : ""), "");
    }
    st.km = 1; st.sat = 1; k.draw(render);
    function g(a, b, u){ return Math.round(D.lerp(a, b, D.ease(u)) * 10) / 10; }
    /* démo : monter au plafond (V_max), revenir à la moitié (K_m), puis inhibiteur compétitif, non compétitif et double inverse */
    var TD = 31.6;
    function drive(t){ var x, m = null; vm.set(60); km.set(2); ci.set(2); mode.set(t < 27 ? "d" : "i"); inh.set(t < 14.2 ? "0" : t < 22.8 ? "c" : "n"); st.tr = 0; st.hit = 30; st.sat = X.u(t, 4.7, 5.3); st.km = X.u(t, 8.6, 9.1); st.key = null;
      if (t < 7.4){ x = g(0.2, 30, Math.pow(X.u(t, 0.2, 5), 1.7)); st.hit = x; st.key = t < 4.9 ? "monte" : "sat"; m = t < 2 ? ["Plus de substrat : toujours plus vite ?", "Plus de S : toujours plus vite ?"] : t < 4.8 ? ["Les sites actifs se remplissent"] : ["Enzymes saturées : v plafonne"]; }
      else if (t < 12.2){ x = g(30, 2, X.u(t, 7.4, 8.5)); st.key = t < 8.6 ? "monte" : null; m = t < 8.8 ? ["Et pour la moitié de V_{max} ?"] : ["6 sites sur 12 : la moitié de V_{max}"]; }
      else if (t < 14.2){ x = g(2, 4, X.u(t, 12.2, 12.8)); st.key = "monte"; m = ["Sans inhibiteur, à [S] = 4 mmol/L", "Sans inhibiteur, [S] = 4 mmol/L"]; }
      else if (t < 22.8){ x = g(4, 30, X.u(t, 18.4, 20.2)); m = t < 18.4 ? ["Inhibiteur compétitif : I occupe le site actif", "Compétitif : I occupe le site actif"] : ["Beaucoup de substrat : S l’emporte sur l’inhibiteur", "S l’emporte sur l’inhibiteur"]; }
      else if (t < 27){ x = 30; m = ["Non compétitif : I se fixe ailleurs et bloque", "Non compétitif : I se fixe ailleurs"]; }
      else { x = 2; m = ["Même K_{m}, V_{max} plus petite"]; }
      s.set(x); st.msg = m; }
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; if (demo.on){ if (!st.t) st.F0 = true; st.t += dt; if (st.t > TD){ st.t = 0; st.F0 = true; } drive(st.t); } else { st.km = 1; st.sat = 1; } render(); st.dt = 0; }).play();
  }
});

})();
