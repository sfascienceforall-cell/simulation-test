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
/* Chimie BA1 · L01 · Mole, nomenclature inorganique et stœchiométrie — simulations SFA originales */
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
/* CHU : atomes, ions et molécules dessinés, nombres et en-tête (lot CC, vague 7, 26/12/2026) ; même bloc dans sims-05, sims-L01 et sims-L06, le premier chargé sert */
window.CHU = window.CHU || (function(){
  var X = {}, D = window.LABC;
  X.COL = {H:"#d5dbe3", C:"#3b4656", N:"#2f56b3", O:"#d6392f", F:"#5aa34a", Cl:"#2f9e63", Br:"#a0522d", I:"#6a3d9a", S:"#c9a227", P:"#e08a1e", Li:"#c0628f", Na:"#8e5bd0", K:"#5b67c9", Cs:"#3f8fa8", Ca:"#7f8fa6", Al:"#7f8fa6", Fe:"#9a6a4f", Mg:"#7f8fa6", Cu:"#c8743a", Ag:"#aab4c0"};
  X.NCOL = {H:"#dfe6ef", C:"#8a97aa", N:"#6f95e8", O:"#ff6b5e", F:"#8fd37e", Cl:"#5fd39a", Br:"#d98a5e", I:"#b08be8", S:"#f0cf55", P:"#ffb454", Li:"#e79abc", Na:"#b48cf0", K:"#95a0f2", Cs:"#7cc6dc", Ca:"#a9b8cc", Al:"#a9b8cc", Fe:"#d19c7e", Mg:"#a9b8cc", Cu:"#e59a62", Ag:"#cfd8e2"};
  X.UP = "#c2610c"; X.DOWN = "#0f7a5c";   /* énergie à fournir / énergie libérée */
  X.col = function(ctx, el){ return (D.dk(ctx) ? X.NCOL : X.COL)[el] || "#8a95a3"; };
  /* horloge réelle : la démo garde son rythme même si l'affichage ralentit */
  X.rt = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  /* nombres : décimales fixes, virgule, vrai signe moins ; séparateur de milliers fin */
  X.rd = function(x, d){ var p = Math.pow(10, d || 0), v = Math.round(Math.abs(x) * p + 1e-7) / p; return x < 0 && v ? -v : v; };
  X.fx = function(x, d){ var v = X.rd(x, d), s = Math.abs(v).toFixed(d || 0).split("."); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); return (v < 0 ? "−" : "") + s.join(","); };
  X.sg = function(x, d){ return (X.rd(x, d) > 0 ? "+" : "") + X.fx(x, d); };
  var SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  X.sup = function(e){ return (e < 0 ? "⁻" : "") + String(Math.abs(e)).replace(/\d/g, function(q){ return SUP[+q]; }); };
  /* n chiffres significatifs ; notation scientifique hors de [0,01 ; 10 000[ */
  X.num = function(x, n){ if (!(x > 0)) return "0"; n = n || 2; var e = Math.floor(Math.log10(x) + 1e-12), m = X.rd(x / Math.pow(10, e), n - 1); if (m >= 10){ m /= 10; e++; } if (e >= -2 && e <= 3) return X.fx(m * Math.pow(10, e), Math.max(0, n - 1 - e)); return X.fx(m, n - 1) + "·10" + X.sup(e); };
  /* même chose à partir du logarithme décimal (très grandes constantes) */
  X.numL = function(lg, n){ var e = Math.floor(lg + 1e-12), m = X.rd(Math.pow(10, lg - e), (n || 2) - 1); if (m >= 10){ m /= 10; e++; } if (e >= -2 && e <= 3) return X.num(Math.pow(10, lg), n); return X.fx(m, (n || 2) - 1) + "·10" + X.sup(e); };
  /* taille de police qui fait tenir un texte */
  X.fit = function(ctx, t, s, w, min, max){ min = min || 11; while (s > min && D.tw(ctx, t, s, w || 800) > max) s -= 0.5; return s; };
  /* atome ou ion en volume ; o = {a, ch (signe écrit), lab, ring} */
  X.atom = function(ctx, x, y, r, el, o){ o = o || {}; if (r <= 0.3) return; var dk = D.dk(ctx), col = o.col || X.col(ctx, el);
    ctx.save(); if (o.a != null) ctx.globalAlpha = ctx.globalAlpha * D.clamp(o.a, 0, 1);
    D.raw(ctx, function(){ D.ball(ctx, x, y, r, col); if (!dk && (el === "H" || el === "Ag" || o.edge)){ ctx.strokeStyle = "rgba(19,35,58,.32)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }
      var t = o.ch || o.lab; if (t){ var pale = el === "H" || el === "Ag"; D.T(ctx, t, x, y + 0.5, {s:o.s || Math.max(11, r * 0.95), w:800, c:pale || (dk && !o.lt) ? "#13233a" : "#ffffff"}); } });
    ctx.restore(); };
  /* électron : petite bille bleue cerclée, étiquetée si demandé */
  X.elec = function(ctx, x, y, r, lab){ D.raw(ctx, function(){ D.glow(ctx, x, y, r * 2.4, "#5aa0ff", 0.55); D.ball(ctx, x, y, r, "#1f6fe0"); }); if (lab) D.T(ctx, "e⁻", x, y - r - 9, {s:14, w:800, c:D.BLUE, halo:"rgba(255,255,255,.95)"}); };
  /* bâton de liaison (ordre 1, 2, 3) entre deux points */
  X.bond = function(ctx, x1, y1, x2, y2, o, w, a){ var dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, offs = o === 2 ? [-1, 1] : o === 3 ? [-1.7, 0, 1.7] : [0], lw = o === 3 ? w * 0.5 : o === 2 ? w * 0.6 : w, dk = D.dk(ctx);
    D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = ctx.globalAlpha * (a == null ? 1 : a); ctx.lineCap = "round"; offs.forEach(function(q){ var ox = nx * q * w * 0.72, oy = ny * q * w * 0.72; [[dk ? "#1d2737" : "rgba(40,48,60,.55)", lw + 1.6], [dk ? "#93a0b4" : "#8893a3", lw]].forEach(function(s){ ctx.strokeStyle = s[0]; ctx.lineWidth = s[1]; ctx.beginPath(); ctx.moveTo(x1 + ox, y1 + oy); ctx.lineTo(x2 + ox, y2 + oy); ctx.stroke(); }); }); ctx.restore(); }); };
  /* molécules compactes vues de face : [élément, x, y] en unités, rayon par élément */
  X.RAD = {H:0.30, C:0.40, N:0.40, O:0.40, F:0.38, Cl:0.48, S:0.48, Fe:0.52, Al:0.52, Mg:0.52, Ca:0.54, Cu:0.52, Ag:0.56, P:0.5};
  X.SHP = {H2:[["H", -0.24, 0], ["H", 0.24, 0]], O2:[["O", -0.31, 0], ["O", 0.31, 0]], N2:[["N", -0.31, 0], ["N", 0.31, 0]], H2O:[["O", 0, -0.12], ["H", -0.42, 0.22], ["H", 0.42, 0.22]],
    NH3:[["N", 0, 0.02], ["H", -0.48, 0.26], ["H", 0.48, 0.26], ["H", 0, -0.5]], NO:[["N", -0.31, 0], ["O", 0.31, 0]], CH4:[["C", 0, 0], ["H", -0.42, -0.36], ["H", 0.42, -0.36], ["H", -0.42, 0.36], ["H", 0.42, 0.36]], CO2:[["O", -0.62, 0], ["C", 0, 0], ["O", 0.62, 0]],
    C3H8:[["C", -0.62, 0.12], ["C", 0, -0.14], ["C", 0.62, 0.12], ["H", -1.08, -0.16], ["H", -0.74, 0.62], ["H", -0.46, -0.42], ["H", -0.2, -0.64], ["H", 0.14, 0.42], ["H", 0.46, -0.42], ["H", 0.74, 0.62], ["H", 1.08, -0.16]],
    HCl:[["Cl", 0.14, 0], ["H", -0.46, 0]], AlCl3:[["Al", 0, 0.02], ["Cl", 0, -0.76], ["Cl", -0.68, 0.42], ["Cl", 0.68, 0.42]], Fe2O3:[["Fe", -0.46, 0.3], ["Fe", 0.46, 0.3], ["O", -0.82, -0.3], ["O", 0, -0.36], ["O", 0.82, -0.3]],
    Fe:[["Fe", 0, 0]], Al:[["Al", 0, 0]], Cu:[["Cu", 0, 0]], Ag:[["Ag", 0, 0]], "Ag+":[["Ag", 0, 0]], "Cu2+":[["Cu", 0, 0]]};
  /* glucose (forme cyclique) : 5 C et 1 O dans l'anneau, CH2OH, 4 OH, H répartis autour */
  X.SHP.C6H12O6 = (function(){ var L = [], i, a, R = 0.72; for (i = 0; i < 6; i++){ a = (-30 + 60 * i) * Math.PI / 180; L.push([i === 0 ? "O" : "C", R * Math.cos(a), R * Math.sin(a)]); }
    [[2, 1, "O"], [3, 1, "O"], [4, 1, "O"], [1, 1, "O"], [5, 1, "C"]].forEach(function(q){ a = (-30 + 60 * q[0]) * Math.PI / 180; L.push([q[2], 1.36 * Math.cos(a), 1.36 * Math.sin(a)]); });
    var c6 = L[10], o6 = [c6[1] + 0.62, c6[2] - 0.2]; L.push(["O", o6[0], o6[1]]);
    [1, 2, 3, 4].forEach(function(q){ a = (-30 + 60 * q + 22) * Math.PI / 180; L.push(["H", 1.72 * Math.cos(a), 1.72 * Math.sin(a)]); }); L.push(["H", o6[0] + 0.42, o6[1] + 0.2]);
    [1, 2, 3, 4, 5].forEach(function(q){ a = (-30 + 60 * q - 26) * Math.PI / 180; L.push(["H", 1.02 * Math.cos(a), 1.02 * Math.sin(a)]); }); L.push(["H", c6[1] - 0.42, c6[2] - 0.2]); L.push(["H", c6[1] + 0.02, c6[2] - 0.52]); return L; })();
  X.CHG = {"Ag+":"+", "Cu2+":"2+"};
  X.box = function(f){ var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; X.SHP[f].forEach(function(a){ var r = X.RAD[a[0]]; x0 = Math.min(x0, a[1] - r); x1 = Math.max(x1, a[1] + r); y0 = Math.min(y0, a[2] - r); y1 = Math.max(y1, a[2] + r); }); return {w:x1 - x0, h:y1 - y0, cx:(x0 + x1) / 2, cy:(y0 + y1) / 2}; };
  X.mol = function(ctx, f, x, y, u, rot, a){ var cs = Math.cos(rot || 0), sn = Math.sin(rot || 0); X.SHP[f].map(function(q){ return q; }).sort(function(p, q){ return X.RAD[q[0]] - X.RAD[p[0]]; }).forEach(function(q){ X.atom(ctx, x + (q[1] * cs - q[2] * sn) * u, y + (q[1] * sn + q[2] * cs) * u, X.RAD[q[0]] * u, q[0], {a:a, ch:X.CHG[f], s:Math.max(11, u * 0.42)}); }); };
  /* formule pour LABC.T : H2O → H_{2}O ; les charges s'écrivent en exposant */
  X.f = function(f){ var c = {"Ag+":"Ag⁺", "Cu2+":"Cu²⁺"}[f]; return c || f.replace(/(\d+)/g, "_{$1}"); };
  X.h = function(f){ var c = {"Ag+":"Ag⁺", "Cu2+":"Cu²⁺"}[f]; return c || f.replace(/\d/g, function(d){ return "₀₁₂₃₄₅₆₇₈₉"[+d]; }); };
  /* première formulation qui tient à la taille mini (textes plus courts sur petit téléphone) */
  X.pick = function(ctx, L, s, w, max){ if (typeof L === "string") return L; for (var i = 0; i < L.length - 1; i++) if (D.tw(ctx, L[i], s, w || 800) <= max) return L[i]; return L[L.length - 1]; };
  /* carte du haut : grand nombre, phrase, pastille ; o = {big, bc, small, sc, chip, cc, h} */
  X.head = function(ctx, W, o){ var h = o.h || 74, x = 26, max = W - 52, cw = 0; D.card(ctx, 10, 10, W - 20, h);
    if (o.chip){ cw = D.tagW(ctx, o.chip, {s:o.cs || 14}); }
    var bs = X.fit(ctx, o.big, o.bs || 28, 800, 17, max - (cw ? cw + 12 : 0));
    if (cw && D.tw(ctx, o.big, bs, 800) + cw + 10 > max){ cw = 0; bs = X.fit(ctx, o.big, o.bs || 28, 800, 15, max); }
    D.T(ctx, o.big, x, 10 + h * 0.36, {s:bs, w:800, a:"left", c:o.bc || D.INK});
    if (cw) D.tag(ctx, o.chip, W - 24, 10 + h * 0.36, {s:o.cs || 14, a:"right", c:o.cc || D.MUT});
    if (o.small){ o.small = X.pick(ctx, o.small, 12, 700, max); var ss = X.fit(ctx, o.small, o.ss || 15, 700, 11, max); D.T(ctx, o.small, x, 10 + h * 0.75, {s:ss, w:700, a:"left", c:o.sc || D.MUT}); } return h; };
  /* rotation 3D : a autour de la verticale, b autour de l'horizontale */
  X.rot = function(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; };
  /* liseré des étiquettes : blanc, traduit en bleu nuit par la palette du mode studio */
  X.halo = function(){ return "rgba(255,255,255,.95)"; };
  X.rnd = function(seed){ var a = seed >>> 0; return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  return X;
})();
(function(){
/* masses molaires (g/mol), tableau IUPAC arrondi à 3 décimales */
var AM = {H:1.008, C:12.011, N:14.007, O:15.999, Na:22.990, Mg:24.305, Al:26.982, S:32.06, Cl:35.45, Fe:55.845};
var COL = {H:"#e4e9f0", C:"#3b4350", N:"#2f5fb3", O:"#c0392b", Cl:"#2e8b57", Al:"#8d9aab", Fe:"#9a5b32", Mg:"#c9a227", S:"#d4b200"};
var RAD = {H:0.30, C:0.45, N:0.45, O:0.45, Cl:0.55, Al:0.6, Fe:0.6, Mg:0.55, S:0.55};
var SUB = "₀₁₂₃₄₅₆₇₈₉";
function sub(f){ return f.replace(/(\d+)/g, function(m){ return m.split("").map(function(d){ return SUB[+d]; }).join(""); }); }
function parse(f){
  var o = {}, re = /([A-Z][a-z]?)(\d*)/g, m;
  while ((m = re.exec(f))) o[m[1]] = (o[m[1]] || 0) + (m[2] ? +m[2] : 1);
  return o;
}
function atomsOf(f){ var p = parse(f), l = []; Object.keys(p).forEach(function(e){ for (var i = 0; i < p[e]; i++) l.push(e); }); return l; }
function molarMass(f){ var p = parse(f), s = 0; Object.keys(p).forEach(function(e){ s += p[e] * AM[e]; }); return s; }
function gcd(a, b){ return b ? gcd(b, a % b) : a; }

/* géométries 2D schématiques : [élément, x, y] et liaisons [i, j, ordre] (longueur de liaison ≈ 1) */
var LAY = {
  H2:{a:[["H",-.5,0],["H",.5,0]], b:[[0,1,1]]},
  O2:{a:[["O",-.6,0],["O",.6,0]], b:[[0,1,2]]},
  N2:{a:[["N",-.55,0],["N",.55,0]], b:[[0,1,3]]},
  Cl2:{a:[["Cl",-.7,0],["Cl",.7,0]], b:[[0,1,1]]},
  HCl:{a:[["H",-.6,0],["Cl",.6,0]], b:[[0,1,1]]},
  H2O:{a:[["H",-.85,.45],["H",.85,.45],["O",0,-.3]], b:[[0,2,1],[1,2,1]]},
  NH3:{a:[["N",0,0],["H",0,-1.05],["H",-.92,.55],["H",.92,.55]], b:[[0,1,1],[0,2,1],[0,3,1]]},
  CH4:{a:[["C",0,0],["H",-.8,-.8],["H",.8,-.8],["H",-.8,.8],["H",.8,.8]], b:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]]},
  CO2:{a:[["O",-1.25,0],["C",0,0],["O",1.25,0]], b:[[0,1,2],[1,2,2]]},
  AlCl3:{a:[["Al",0,0],["Cl",0,-1.25],["Cl",-1.08,.62],["Cl",1.08,.62]], b:[[0,1,1],[0,2,1],[0,3,1]]},
  Fe:{a:[["Fe",0,0]], b:[]}, Al:{a:[["Al",0,0]], b:[]}, Mg:{a:[["Mg",0,0]], b:[]}, S:{a:[["S",0,0]], b:[]},
  MgO:{a:[["Mg",-.55,0],["O",.55,0]], b:[]},
  FeS:{a:[["Fe",-.6,0],["S",.6,0]], b:[]}
};
var HEX = [[0,0],[1,0],[.5,.87],[-.5,.87],[-1,0],[-.5,-.87],[.5,-.87],[2,0],[1.5,.87],[1,1.73],[0,1.73],[-1,1.73],[-1.5,.87],[-2,0],[-1.5,-.87],[-1,-1.73],[0,-1.73],[1,-1.73],[1.5,-.87],[3,0],[2.5,.87],[2,1.73],[1.5,2.6],[.5,2.6],[-.5,2.6],[-1.5,2.6],[-2,1.73],[-2.5,.87],[-3,0],[-2.5,-.87]];
var CACHE = {};
function mol(f){
  if (CACHE[f]) return CACHE[f];
  var m;
  if (LAY[f]) m = {a:LAY[f].a.map(function(q){ return {el:q[0], x:q[1], y:q[2]}; }), b:LAY[f].b};
  else {   /* amas schématique : atomes lourds au centre, hydrogène autour */
    var l = atomsOf(f).sort(function(p, q){ return (p === "H") - (q === "H"); });
    m = {a:l.map(function(e, i){ return {el:e, x:HEX[i][0] * 0.9, y:HEX[i][1] * 0.9}; }), b:[], cluster:true};
  }
  var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  m.a.forEach(function(q){ var r = RAD[q.el]; x0 = Math.min(x0, q.x - r); x1 = Math.max(x1, q.x + r); y0 = Math.min(y0, q.y - r); y1 = Math.max(y1, q.y + r); });
  m.w = x1 - x0; m.h = y1 - y0; m.cx = (x0 + x1) / 2; m.cy = (y0 + y1) / 2;
  CACHE[f] = m; return m;
}
function atom(ctx, el, x, y, r, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, "#ffffffcc"); g.addColorStop(0.25, COL[el]); g.addColorStop(1, COL[el]);
  ctx.fillStyle = COL[el]; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}
function bond(ctx, x1, y1, x2, y2, order, w, alpha){
  var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = "#13233a"; ctx.lineWidth = w; ctx.lineCap = "round";
  var offs = order === 1 ? [0] : order === 2 ? [-w * 1.1, w * 1.1] : [-w * 1.8, 0, w * 1.8];
  offs.forEach(function(o){ ctx.beginPath(); ctx.moveTo(x1 + nx * o, y1 + ny * o); ctx.lineTo(x2 + nx * o, y2 + ny * o); ctx.stroke(); });
  ctx.restore();
}
/* dessine une molécule centrée en (cx, cy), 1 unité = u pixels */
function drawMol(ctx, f, cx, cy, u, alpha){
  var m = mol(f);
  m.b.forEach(function(q){
    var A = m.a[q[0]], B = m.a[q[1]];
    bond(ctx, cx + (A.x - m.cx) * u, cy + (A.y - m.cy) * u, cx + (B.x - m.cx) * u, cy + (B.y - m.cy) * u, q[2], Math.max(1.2, u * 0.06), alpha == null ? 1 : alpha);
  });
  m.a.forEach(function(q){ atom(ctx, q.el, cx + (q.x - m.cx) * u, cy + (q.y - m.cy) * u, RAD[q.el] * u, alpha); });
}
function ease(t){ t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

/* ---------- 1. Équilibrer une équation (refonte vague 7, 26/12/2026 : le raisonnement avant chaque coefficient, puis les atomes se recombinent) ---------- */
/* st : étapes du raisonnement [élément à corriger, coefficients après l'étape, ce qu'on fait] ; sol : plus petits coefficients entiers */
AM.Cu = 63.546; AM.Ag = 107.868;
var RX = [
  {nom:"Synthèse de l'eau", R:["H2","O2"], P:["H2O"], sol:[2,1,2], st:[["O", [1,1,2], "je mets 2 devant H₂O"], ["H", [2,1,2], "je mets 2 devant H₂"]]},
  {nom:"Synthèse de l'ammoniac (Haber–Bosch)", R:["N2","H2"], P:["NH3"], sol:[1,3,2], st:[["N", [1,1,2], "je mets 2 devant NH₃"], ["H", [1,3,2], "je mets 3 devant H₂"]]},
  {nom:"Combustion du méthane", R:["CH4","O2"], P:["CO2","H2O"], sol:[1,2,1,2], st:[["H", [1,1,1,2], "je mets 2 devant H₂O"], ["O", [1,2,1,2], "je mets 2 devant O₂"]]},
  {nom:"Combustion du propane", R:["C3H8","O2"], P:["CO2","H2O"], sol:[1,5,3,4], st:[["C", [1,1,3,1], "je mets 3 devant CO₂"], ["H", [1,1,3,4], "je mets 4 devant H₂O"], ["O", [1,5,3,4], "je termine par O₂ : 5 × 2 = 10"]]},
  {nom:"Rouille : oxydation du fer", R:["Fe","O2"], P:["Fe2O3"], sol:[4,3,2], st:[["O", [1,3,2], "3 × 2 = 2 × 3 : 3 O₂ et 2 Fe₂O₃"], ["Fe", [4,3,2], "je mets 4 devant Fe"]]},
  {nom:"Aluminium + acide chlorhydrique", R:["Al","HCl"], P:["AlCl3","H2"], sol:[2,6,2,3], st:[["Cl", [1,3,1,1], "je mets 3 devant HCl"], ["H", [1,6,2,3], "3 est impair : je double, puis 3 H₂"], ["Al", [2,6,2,3], "je mets 2 devant Al"]]},
  {nom:"Respiration : oxydation du glucose", R:["C6H12O6","O2"], P:["CO2","H2O"], sol:[1,6,6,6], st:[["C", [1,1,6,1], "je mets 6 devant CO₂"], ["H", [1,1,6,6], "je mets 6 devant H₂O"], ["O", [1,6,6,6], "18 − 6 (glucose) = 12 : 6 O₂"]]},
  {nom:"Oxydation de l'ammoniac (procédé Ostwald)", R:["NH3","O2"], P:["NO","H2O"], sol:[4,5,4,6], st:[["H", [2,1,1,3], "2 × 3 = 3 × 2 : 2 NH₃ et 3 H₂O"], ["N", [2,1,2,3], "je mets 2 devant NO"], ["O", [4,5,4,6], "5 est impair : je double, puis 5 O₂"]]},
  {nom:"Cuivre et ions argent (avec des ions)", R:["Cu","Ag+"], P:["Cu2+","Ag"], sol:[1,2,1,2], st:[["charge", [1,2,1,1], "je mets 2 devant Ag⁺"], ["Ag", [1,2,1,2], "je mets 2 devant Ag"]]}
];
SFA.sim({
  id:"uc-L01-equilibrer", ch:"L01", tag:"Stœchiométrie",
  titre:"Équilibrer une équation : les atomes se recombinent",
  resume:"On repère l'élément qui n'est pas équilibré, on change un coefficient, on recompte ; puis chaque atome des réactifs trouve sa place dans un produit.",
  but:"Suis le raisonnement : quel élément n'a pas le même nombre d'atomes à gauche et à droite, et quel coefficient changer ? Touche ▲ ou ▼ au-dessus et en dessous d'une formule (ou les curseurs) pour le faire toi-même. Quand l'équation est équilibrée, lance « Recombiner les atomes » : chaque atome des réactifs se retrouve dans un produit.",
  aRetenir:"Une équation équilibrée conserve chaque élément : le nombre d'atomes de chaque élément est le même à gauche et à droite (donc la masse aussi). S'il y a des ions, la charge totale est aussi la même des deux côtés. On ne modifie que les <b>coefficients</b>, jamais les indices d'une formule. On cherche les plus petits entiers.",
  piege:"Changer un indice (écrire H₂O₂ au lieu de H₂O) change la substance : on n'équilibre qu'avec les coefficients. Et 4 H₂ + 2 O₂ → 4 H₂O est équilibrée mais pas simplifiée : divise par 2. Avec des ions, compter les atomes ne suffit pas : Cu + Ag⁺ → Cu²⁺ + Ag conserve les atomes, mais pas la charge. Fe₂O₃ (solide ionique) et AlCl₃ solide ne sont pas faits de molécules : on dessine une unité de formule.",
  build:function(k, S){
    var D = LABC, Q = CHU, c = k.canvas(610, {studio:true}), CH = {"Ag+":1, "Cu2+":2}, UF = {Fe2O3:1, AlCl3:1};
    D.adapt(c, function(w){ return w < 400 ? 600 : 610; });
    var QT = 2.4, RD = 1.7, SEE = 1.15, WT = 0.8, RC = 4.8, HOLD = 5, SEQ = [3, 2, 7, 8];
    var st = {T:0, t:0, di:0, k:-1, mode:"demo", amp:1, prev:null, born:{}, rec:0, hold:0, why:0}, G = {btn:[]}, rt = Q.rt();
    var sel = k.select("Réaction", RX.map(function(r, i){ return [i, r.nom]; }), 3, function(){ demo.stop(); setup(); st.mode = "libre"; });
    var sl = []; for (var q = 0; q < 4; q++) sl.push(k.slider("Coefficient " + (q + 1), 1, 9, 1, 1, "", function(){ user(); }));
    k.button("Recombiner les atomes ▶", function(){ demo.stop(); if (tally().ok){ st.mode = "rec"; st.rec = 0; } else { st.mode = "libre"; st.why = 1.6; } }, true);
    k.button("Équilibrer pas à pas", function(){ demo.stop(); setup(); st.t = QT - 0.6; st.mode = "pas"; });
    k.button("Remettre à 1", function(){ demo.stop(); setup(); st.mode = "libre"; });
    var demo = D.demo(k, function(){ st.di = 0; begin(); });
    var ro = k.readouts(["Atomes à gauche", "Atomes à droite", "Masse à gauche (coefficients en moles)", "Masse à droite (coefficients en moles)"]);
    var nt = k.note("", "");
    function rx(){ return RX[+sel.value]; } function all(){ return rx().R.concat(rx().P); }
    function user(){ demo.stop(); st.mode = "libre"; st.rec = 0; }
    function setup(){ var A = all(); sl.forEach(function(s, i){ var d = s.el.parentNode; d.style.display = i < A.length ? "" : "none"; var lab = d.querySelector("label span"); if (lab) lab.textContent = "Coefficient de " + (A[i] ? Q.h(A[i]) : ""); s.set(1); }); st.t = 0; st.k = -1; st.rec = 0; st.hold = 0; st.prev = null; st.born = {}; st.why = 0; }
    function begin(){ sel.set(SEQ[st.di]); setup(); st.mode = "demo"; }
    function comp(f){ if (CH[f]){ var o = {}; o[f.replace(/\d?\+$/, "")] = 1; return o; } return parse(f); }
    function mass(f){ var p = comp(f), s = 0; Object.keys(p).forEach(function(e){ s += p[e] * AM[e]; }); return s; }
    function co(){ return all().map(function(f, i){ return Math.round(sl[i].value); }); }
    function tally(cc){ var r = rx(), A = all(), nR = r.R.length, v = cc || co(), els = [], L = {}, P = {}, mL = 0, mP = 0, ions = false; A.forEach(function(f, i){ var p = comp(f); Object.keys(p).forEach(function(e){ if (els.indexOf(e) < 0){ els.push(e); L[e] = 0; P[e] = 0; } (i < nR ? L : P)[e] += v[i] * p[e]; }); if (i < nR) mL += v[i] * mass(f); else mP += v[i] * mass(f); if (CH[f]) ions = true; });
      if (ions){ els.push("charge"); L.charge = 0; P.charge = 0; A.forEach(function(f, i){ (i < nR ? L : P).charge += v[i] * (CH[f] || 0); }); }
      return {els:els, L:L, R:P, mL:mL, mR:mP, v:v, g:v.reduce(function(a, b){ return gcd(a, b); }, 0), ok:els.every(function(e){ return L[e] === P[e]; })}; }
    c.pointer(function(type, p){
      if (type === "down" && st.mode === "demo" && demo.on && G.pan && p.y > G.pan[0] && p.y < G.pan[1]){ user(); return; } var hit = null; G.btn.forEach(function(b){ if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) hit = b; });
      if (type === "move"){ c.cv.style.cursor = hit ? "pointer" : "default"; return; }
      if (type === "down" && hit){ user(); var s = sl[hit.i]; s.set(s.value + hit.d); k.redraw(); }
    });
    /* disposition : une colonne par espèce, la formule dessinée autant de fois que son coefficient ; une seule échelle d'atomes pour toutes les
       colonnes, calculée pour les coefficients du moment et pour ceux de la solution (elle ne change donc pas pendant la démonstration) */
    function layout(W, v, top, h, wide){ var r = rx(), A = all(), n = A.length, nR = r.R.length, gP = wide ? 16 : 12, gA = wide ? 52 : 36, gp = 0.4, free = W - 36 - (n - 2) * gP - gA, u, need, x = 18, out = [], bx = A.map(Q.box), mx = v.map(function(q, j){ return Math.max(q, r.sol[j]); });
      for (u = wide ? 44 : 36; u > 6; u -= 0.5){ need = mx.map(function(m, j){ var rows = Math.max(1, Math.floor(h / ((bx[j].h + gp) * u))), cols = Math.ceil(m / rows); return h < (bx[j].h + 0.1) * u ? 1e9 : Math.max(cols * (bx[j].w + gp) * u, 30); }); if (need.reduce(function(a, b){ return a + b; }, 0) <= free) break; }
      var ex = (free - need.reduce(function(a, b){ return a + b; }, 0)) / n;
      A.forEach(function(f, j){ if (j === nR){ out.arrow = [x, x + gA]; x += gA; } else if (j){ (out.plus = out.plus || []).push(x + gP / 2); x += gP; } var cw = need[j] + ex, m = v[j], b = bx[j], rmax = Math.max(1, Math.floor(h / ((b.h + gp) * u))), cols = Math.ceil(m / rmax), rows = Math.ceil(m / cols);
        var L = []; for (var i = 0; i < m; i++){ var ci = i % cols, ri = Math.floor(i / cols), inR = Math.min(cols, m - ri * cols); L.push([x + cw / 2 + (ci - (inR - 1) / 2) * (b.w + gp) * u - b.cx * u, top + h / 2 + (ri - (rows - 1) / 2) * (b.h + gp) * u - b.cy * u + Math.sin(st.T * 1.7 + j * 1.3 + i * 2.1) * 1.6 * st.amp, Math.sin(st.T * 1.5 + j * 2 + i * 1.7) * 0.13 * st.amp]); }
        out.push({f:f, x:x + cw / 2, cw:cw, u:u, L:L}); x += cw; }); return out; }
    /* appariement atome par atome : chaque atome des réactifs reçoit une place dans un produit */
    function pairs(lay, nR){ var from = {}, to = [], o = []; lay.forEach(function(s, j){ s.L.forEach(function(p, i){ Q.SHP[s.f].forEach(function(a){ var cs = Math.cos(p[2]), sn = Math.sin(p[2]), q = {el:a[0], x:p[0] + (a[1] * cs - a[2] * sn) * s.u, y:p[1] + (a[1] * sn + a[2] * cs) * s.u, u:s.u, j:j, i:i}; if (j < nR) (from[a[0]] = from[a[0]] || []).push(q); else to.push(q); }); }); });
      Object.keys(from).forEach(function(e){ from[e].sort(function(a, b){ return a.y - b.y || b.x - a.x; }); }); var mols = []; to.forEach(function(q){ var id = q.j + "-" + q.i, m = mols.indexOf(id); if (m < 0) m = mols.push(id) - 1; q.m = m; });
      to.forEach(function(q){ var s = from[q.el] && from[q.el].shift(); if (s) o.push({a:s, b:q}); }); o.n = mols.length; return o; }
    function pop(key, i){ var b = st.born[key]; return b && i >= b.from ? D.clamp((st.T - b.t) / 0.35, 0, 1) : 1; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, wide = W >= 440, dk = D.dk(ctx), r = rx(), A = all(), n = A.length, nR = r.R.length, v = co(), ta = tally(v), good = ta.ok && ta.g === 1, i, hal = Q.halo(ctx);
      if (!st.prev || st.prev.length !== n) st.prev = v.slice(); v.forEach(function(x, j){ if (x > st.prev[j]) st.born[j] = {from:st.prev[j], t:st.T}; else if (x < st.prev[j]) st.born[j] = null; st.prev[j] = x; });
      /* étape de raisonnement en cours */
      var steps = r.st, run = st.mode === "demo" || st.mode === "pas", ph = run && st.t >= QT ? Math.min(steps.length, (st.t - QT) / (RD + SEE)) : -1, si = Math.floor(ph), step = ph >= 0 && si < steps.length ? steps[si] : null, done = step ? (ph - si) * (RD + SEE) >= RD : false, hot = step ? step[0] : null;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- équation en grand ---- */
      var hh = wide ? 74 : 68; D.card(ctx, 10, 10, W - 20, hh, {stroke:good ? "rgba(15,122,92,.5)" : null});
      var T = []; A.forEach(function(f, j){ if (j) T.push([j === nR ? "→" : "+", D.MUT]); if (v[j] > 1) T.push([String(v[j]), D.BLUE, 5]); T.push([Q.f(f), D.INK]); });
      var es = wide ? 29 : 25; function wid(s){ var w = 0; T.forEach(function(p, z){ w += D.tw(ctx, p[0], s, 800) + (z < T.length - 1 ? p[2] || s * 0.33 : 0); }); return w; } while (es > 15 && wid(es) > W - 44) es -= 0.5;
      var ex = W / 2 - wid(es) / 2; T.forEach(function(p){ D.T(ctx, p[0], ex, 10 + hh * 0.37, {s:es, w:800, c:p[1], a:"left"}); ex += D.tw(ctx, p[0], es, 800) + (p[2] || es * 0.33); });
      function nm(e){ return e === "charge" ? "charge" : e; } function va(e, x){ return e === "charge" ? (x > 0 ? "+" : "") + x : x; }
      var bad = ta.els.filter(function(e){ return ta.L[e] !== ta.R[e]; });
      var stt = good ? (st.rec >= 1 ? ["les mêmes atomes, réarrangés : la masse est conservée", "mêmes atomes, même masse"] : ["équation équilibrée, plus petits coefficients entiers", "équilibrée, plus petits entiers"]) : ta.ok ? "équilibrée, mais pas simplifiée : divise tout par " + ta.g : run && st.t < QT ? ["cette équation n'est pas équilibrée : que corriger ?", "pas équilibrée : que corriger ?"] : "pas encore équilibrée : " + bad.map(nm).join(", ");
      stt = Q.pick(ctx, stt, 12, 800, W - 44); D.T(ctx, stt, W / 2, 10 + hh * 0.77, {s:Q.fit(ctx, stt, wide ? 15 : 14, 800, 11, W - 44), w:800, c:good ? D.GREEN : ta.ok ? "#b4650a" : D.RED});
      /* ---- raisonnement, avant chaque changement ---- */
      var ry = 20 + hh, rh = 56, l1 = "", l2 = "", c1 = D.RED, c2 = D.BLUE; D.card(ctx, 10, ry, W - 20, rh);
      if (step){ var tb = tally(si ? steps[si - 1][1] : A.map(function(){ return 1; })), e0 = step[0]; l1 = done ? nm(e0) + " : " + va(e0, ta.L[e0]) + " à gauche, " + va(e0, ta.R[e0]) + " à droite" + (ta.L[e0] === ta.R[e0] ? "  ✓" : "") : nm(e0) + " : " + va(e0, tb.L[e0]) + " à gauche, " + va(e0, tb.R[e0]) + " à droite"; c1 = done && ta.L[e0] === ta.R[e0] ? D.GREEN : D.RED; l2 = done && ta.L[e0] === ta.R[e0] ? "" : "→ " + step[2]; }
      else if (st.mode === "rec" || st.rec > 0){ l1 = st.rec < 1 ? Q.pick(ctx, ["chaque atome des réactifs trouve sa place dans un produit", "chaque atome trouve sa place à droite"], 12, 800, W - 44) : "aucun atome perdu, aucun atome créé"; c1 = D.GREEN; l2 = Q.pick(ctx, ["pour ces coefficients en moles : ", "en moles : "].map(function(q){ return q + S.fmt(ta.mL, 2) + " g à gauche, " + S.fmt(ta.mR, 2) + " g à droite"; }), 12, 800, W - 60); c2 = D.MUT; }
      else if (good){ l1 = ta.els.map(function(e){ return nm(e) + " " + va(e, ta.L[e]) + " = " + va(e, ta.R[e]); }).join("  ·  "); c1 = D.GREEN; l2 = "tu peux recombiner les atomes"; c2 = D.MUT; if (run) l2 = "les atomes peuvent se recombiner"; }
      else if (ta.ok){ l1 = "les atomes sont conservés"; c1 = D.GREEN; l2 = "→ divise chaque coefficient par " + ta.g; }
      else if (run){ l1 = "compte les atomes de chaque élément"; c1 = D.INK; l2 = "à gauche, puis à droite"; c2 = D.MUT; }
      else { l1 = nm(bad[0]) + " : " + va(bad[0], ta.L[bad[0]]) + " à gauche, " + va(bad[0], ta.R[bad[0]]) + " à droite"; l2 = st.why > 0 ? "équilibre d'abord l'équation" : "→ change un coefficient (▲ ou ▼)"; }
      if (step && !done) D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ff7a7a" : D.RED; D.rr(ctx, 18, ry + 10, 4, rh - 20, 2); ctx.fill(); });
      D.T(ctx, l1, W / 2, ry + (l2 ? 18 : rh / 2), {s:Q.fit(ctx, l1, wide ? 17 : 15.5, 800, 11, W - 52), w:800, c:c1}); D.T(ctx, l2, W / 2, ry + 40, {s:Q.fit(ctx, l2, wide ? 17 : 15.5, 800, 11, W - 60), w:800, c:c2});
      /* ---- comptage en bas ---- */
      var ne = ta.els.length, rH = 30, th = 26 + ne * rH + 6, ty = H - 10 - th, my = ry + rh + 10, mh = ty - 10 - my; D.card(ctx, 10, my, W - 20, mh); D.card(ctx, 10, ty, W - 20, th);
      /* ---- molécules ---- */
      var auto = st.mode === "demo" && demo.on, uf = A.some(function(f){ return UF[f]; }) ? 13 : 0, bH = auto ? 0 : 24, top = my + 8 + bH + 26, ah = mh - (8 + bH + 26) - (24 + uf + bH + (auto ? 0 : 8)), lay = layout(W, v, top, ah, wide), rec = st.rec, live = st.mode === "rec" || rec > 0; G.btn = []; G.pan = [my, my + mh];
      if (lay.plus) lay.plus.forEach(function(x){ D.T(ctx, "+", x, top + ah / 2, {s:20, w:800, c:D.MUT}); });
      D.arrow(ctx, lay.arrow[0] + 5, top + ah / 2, lay.arrow[1] - 5, top + ah / 2, D.MUT, 2.8, 10);
      lay.forEach(function(s, j){ var isP = j >= nR, al = live ? (isP ? D.lerp(1, 0.16, D.clamp(rec / 0.06, 0, 1)) : 0.12) : 1; s.L.forEach(function(p, z){ var u2 = pop(j, z); Q.mol(ctx, s.f, p[0], p[1], s.u * (0.25 + 0.75 * D.ease(u2)) * (1 + 0.1 * Math.sin(u2 * Math.PI)), p[2], al * Math.min(1, u2 * 2)); });
        var cT = my + 8, cB = top + ah + 24 + uf, hl = step && !done && step[1][j] !== v[j], blink = 0.5 + 0.5 * Math.sin(st.T * 9);
        if (auto && hl) D.glow(ctx, s.x, cT + bH + 12, 24, "#7fb2ff", 0.35 + 0.6 * blink); if (!auto) [[1, "▲", cT], [-1, "▼", cB]].forEach(function(b){ var w = Math.min(50, s.cw), off = b[0] < 0 ? v[j] <= 1 : v[j] >= 9; if (hl && b[0] > 0) D.glow(ctx, s.x, b[2] + bH / 2, 22, "#7fb2ff", 0.3 + 0.6 * blink); D.T(ctx, b[1], s.x, b[2] + bH / 2, {s:17, w:800, c:off ? D.rgba(D.INK, 0.25) : D.BLUE}); G.btn.push({x:s.x - w / 2, y:b[2] - (b[0] > 0 ? 4 : 26), w:w, h:bH + 30, i:j, d:b[0]}); });
        var bp = st.born[j] ? D.clamp((st.T - st.born[j].t) / 0.35, 0, 1) : 1; D.T(ctx, String(v[j]), s.x, cT + bH + 12, {s:(wide ? 22 : 20) * (1 + 0.4 * Math.sin(bp * Math.PI)), w:800, c:v[j] > 1 ? D.BLUE : D.rgba(D.INK, 0.4)});
        var fl = Q.f(s.f); D.T(ctx, fl, s.x, top + ah + 11, {s:Q.fit(ctx, fl, wide ? 16 : 14.5, 800, 11, s.cw + 10), w:800}); if (UF[s.f]) D.T(ctx, "unité de formule", s.x, top + ah + 27, {s:11, w:700, c:D.MUT}); });
      if (live){ var PR = pairs(lay, nR), rnd = Q.rnd(5); PR.map(function(p){ var t0 = 0.04 + 0.64 * p.b.m / Math.max(1, PR.n - 1 || 1), jit = rnd() * 0.04, f = D.clamp((rec - t0 - jit) / 0.27, 0, 1), rr = Q.RAD[p.a.el] * p.a.u, e = D.ease(f), arc = Math.sin(f * Math.PI) * (rnd() - 0.5) * ah * 0.5; return [D.lerp(p.a.x, p.b.x, e), D.clamp(D.lerp(p.a.y, p.b.y, e) + arc, Math.min(top + rr, p.a.y, p.b.y), Math.max(top + ah - rr, p.a.y, p.b.y)), Q.RAD[p.a.el] * D.lerp(p.a.u, p.b.u, e), p.a.el, f, Q.CHG[f < 0.5 ? A[p.a.j] : A[p.b.j]]]; }).sort(function(a, b){ var fa = a[4] > 0 && a[4] < 1, fb = b[4] > 0 && b[4] < 1; return fa - fb || b[2] - a[2]; }).forEach(function(q){ Q.atom(ctx, q[0], q[1], q[2], q[3], {ch:q[5]}); }); }
      /* ---- atomes comptés de chaque côté ---- */
      var mid = W / 2, half = Math.min(170, mid - 10 - 42 - 34); D.T(ctx, "à gauche", mid - 42 - 34, ty + 14, {s:12.5, w:800, c:D.MUT}); D.T(ctx, "à droite", mid + 42 + 34, ty + 14, {s:12.5, w:800, c:D.MUT});
      ta.els.forEach(function(e, j){ var yy = ty + 26 + (j + 0.5) * rH, eq = ta.L[e] === ta.R[e], on = hot === e && !done, cnt = run && st.t < QT && Math.floor(st.t / (QT / ne)) === j; if (cnt) D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(106,168,255,.18)" : "rgba(26,95,168,.10)"; D.rr(ctx, 15, yy - rH / 2 + 1, W - 30, rH - 2, 6); ctx.fill(); }); if (on) D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,122,122," + (0.10 + 0.10 * Math.sin(st.T * 9)) + ")" : "rgba(200,55,45," + (0.09 + 0.06 * Math.sin(st.T * 9)) + ")"; D.rr(ctx, 15, yy - rH / 2 + 1, W - 30, rH - 2, 6); ctx.fill(); });
        if (e === "charge") D.T(ctx, "charge", 20, yy, {s:13, w:800, a:"left"}); else Q.atom(ctx, 32, yy, 11.5, e, {lab:e, s:11.5, lt:e !== "H"});
        [[ta.L[e], -1], [ta.R[e], 1]].forEach(function(sd){ var m = sd[0]; if (m > 24){ var nx = mid + sd[1] * 58; Q.atom(ctx, nx, yy, 8, e); D.T(ctx, "× " + m, nx + sd[1] * 14, yy, {s:14, w:800, a:sd[1] < 0 ? "right" : "left"}); return; } var rows = m > 24 ? 2 : m > 12 ? 2 : 1, per = Math.max(1, Math.ceil(m / rows)), br = Math.min(8, (half - 4) / (per * 2.25), (rH - 5) / (rows * 2.25)); for (i = 0; i < m; i++){ var cx = mid + sd[1] * (44 + br + (i % per) * br * 2.25), cy = yy + (Math.floor(i / per) - (rows - 1) / 2) * br * 2.25; if (e === "charge") D.raw(ctx, function(){ ctx.fillStyle = "#b4650a"; ctx.beginPath(); ctx.arc(cx, cy, br, 0, 6.2832); ctx.fill(); D.line(ctx, [[cx - br * 0.5, cy], [cx + br * 0.5, cy]], "#ffffff", 1.8); D.line(ctx, [[cx, cy - br * 0.5], [cx, cy + br * 0.5]], "#ffffff", 1.8); }); else Q.atom(ctx, cx, cy, br, e); } });
        D.tag(ctx, va(e, ta.L[e]) + (eq ? " = " : " ≠ ") + va(e, ta.R[e]), mid, yy, {s:14, c:eq ? D.GREEN : D.RED, bg:dk ? null : eq ? "#e6f3ee" : "#fbeae8"}); });
      /* lectures */
      var sL = 0, sR = 0; ta.els.forEach(function(e){ if (e !== "charge"){ sL += ta.L[e]; sR += ta.R[e]; } }); ro.set(0, sL); ro.set(1, sR); ro.set(2, S.fmt(ta.mL, 2) + " g"); ro.set(3, S.fmt(ta.mR, 2) + " g");
      function side(a, b){ return A.slice(a, b).map(function(f, j){ return (v[a + j] > 1 ? v[a + j] + " " : "") + Q.h(f); }).join(" + "); } var eqn = "<b>" + side(0, nR) + " → " + side(nR, n) + "</b><br>";
      nt.set(good ? eqn + "Équilibrée avec les plus petits coefficients entiers : chaque élément" + (ta.els.indexOf("charge") >= 0 ? ", la charge" : "") + " et la masse (" + S.fmt(ta.mL, 2) + " g pour ces coefficients en moles) sont conservés." : ta.ok ? eqn + "Équilibrée, mais pas avec les plus petits coefficients entiers : divise-les tous par " + ta.g + "." : eqn + "Pas équilibrée : " + bad.map(function(e){ return nm(e) + " (" + va(e, ta.L[e]) + " ≠ " + va(e, ta.R[e]) + ")"; }).join(", ") + ". Change un coefficient, jamais un indice.", good ? "ok" : ta.ok ? "warn" : "");
    }
    setup(); begin();
    k.draw(render);
    var lp = k.loop(function(){ var dt = rt(); st.T += dt; var hold = st.mode === "rec" || st.rec > 0 && st.rec < 1; st.amp = D.clamp(st.amp + (hold ? -2.5 : 1.2) * dt, 0, 1); if (st.why > 0) st.why -= dt;
      if (st.mode === "demo" || st.mode === "pas"){ st.t += dt; var S0 = rx().st, u = st.t - QT, i = Math.floor(u / (RD + SEE)); if (u >= 0 && i < S0.length && i !== st.k && u - i * (RD + SEE) >= RD){ st.k = i; S0[i][1].forEach(function(x, j){ sl[j].set(x); }); }
        if (u > S0.length * (RD + SEE) + WT){ if (st.rec < 1) st.rec = Math.min(1, st.rec + dt / RC); else { st.hold += dt; if (st.mode === "demo" && demo.on && st.hold > HOLD){ st.di = (st.di + 1) % SEQ.length; begin(); } else if (st.mode === "pas") st.mode = "fin"; } } }
      else if (st.mode === "rec"){ st.rec = Math.min(1, st.rec + dt / RC); if (st.rec >= 1) st.mode = "fin"; }
      render(); });
    lp.play();
  }
});

/* ---------- 2. Réactif limitant : la balance et les molécules ---------- */
var LIM = [
  {nom:"Synthèse de l'ammoniac : N₂ + 3 H₂ → 2 NH₃", R:[["N2",1],["H2",3]], P:[["NH3",2]]},
  {nom:"Synthèse de l'eau : 2 H₂ + O₂ → 2 H₂O", R:[["H2",2],["O2",1]], P:[["H2O",2]]},
  {nom:"Combustion du méthane : CH₄ + 2 O₂ → CO₂ + 2 H₂O", R:[["CH4",1],["O2",2]], P:[["CO2",1],["H2O",2]]},
  {nom:"Combustion du magnésium : 2 Mg + O₂ → 2 MgO", R:[["Mg",2],["O2",1]], P:[["MgO",2]]},
  {nom:"Sulfure de fer : Fe + S → FeS", R:[["Fe",1],["S",1]], P:[["FeS",1]]}
];
/* <v8 uc-L01-reactif-limitant> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : un réacteur à paroi, la même masse de chaque côté ; on ôte la paroi, les molécules réagissent recette par recette, puis on compare n/ν sur deux barres */
var Q = window.CHU, ND = 45;
var SH = {S:[["S", 0, 0]], Mg:[["Mg", 0, 0]], MgO:[["Mg", -0.38, 0], ["O", 0.42, 0]], FeS:[["Fe", -0.4, 0], ["S", 0.46, 0]]}; for (var kq in Q.SHP) if (!SH[kq]) SH[kq] = Q.SHP[kq];
function rad(el){ return Q.RAD[el] || 0.45; }
function ext(f){ var x0 = 9, x1 = -9, y0 = 9, y1 = -9; SH[f].forEach(function(a){ var r = rad(a[0]); x0 = Math.min(x0, a[1] - r); x1 = Math.max(x1, a[1] + r); y0 = Math.min(y0, a[2] - r); y1 = Math.max(y1, a[2] + r); }); return {w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2}; }
/* trois chiffres significatifs */
function g3(x){ if (x < 1e-9) return "0"; var e = Math.floor(Math.log10(x) + 1e-12), d = Math.max(0, 2 - e); if (+x.toFixed(d) >= Math.pow(10, e + 1)) d = Math.max(0, d - 1); return D.fx(x, d); }
/* « d'O₂ », « de N₂ » */
function de(f){ return (f.charAt(0) === "O" ? "d'" : "de ") + f; }
function g2(x){ return D.fx(Math.abs(x) < 0.005 ? 0 : x, 2); }
SFA.sim({
  id: "uc-L01-reactif-limitant", ch: "L01", tag: "Stœchiométrie",
  titre: "Réactif limitant : la balance des « recettes »",
  resume: "10 g de chaque côté d'une paroi : on la retire, les molécules réagissent recette par recette, et l'un des deux réactifs manque le premier.",
  but: "Règle les deux masses, puis enlève la paroi (clique dans le réacteur) : les molécules réagissent recette par recette. En bas, chaque barre vaut n/ν, le nombre de moles de « recettes » que permet le réactif. Glisse le curseur ξ pour avancer ou reculer la réaction, ou l'extrémité d'une barre pour changer une masse.",
  aRetenir: "Pour a A + b B → produits : n(A)/a et n(B)/b donnent l'avancement maximal ξ<sub>max</sub> que permet chaque réactif ; le <b>plus petit</b> désigne le réactif limitant. Produits : n = ν·ξ<sub>max</sub> ; excès restant : n − ν·ξ<sub>max</sub>. Rendement = quantité obtenue / quantité théorique.",
  piege: "Le réactif limitant n'est pas celui dont on a la plus petite masse (ni la plus petite quantité de matière) : il faut diviser par le coefficient stœchiométrique. 10 g de H₂ (≈ 5 mol) sont en gros excès devant 10 g de N₂ (≈ 0,36 mol).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), TF = 27, G = {}, PL = null;
    var st = {i: 0, p: 0, mix: 0, sh: 1, rev: 1, nn: 1, run: 0, T: 0, drag: "", ax: 0, wake: 9};
    k.select("Réaction", LIM.map(function(r, i){ return [i, r.nom]; }), 0, function(v){ st.i = +v; noms(); modif(); });
    var sl = [0, 1].map(function(j){ return k.slider("Masse du réactif " + (j + 1), 0.5, 60, 0.5, 10, "g", function(){ modif(); }); });
    var eta = k.slider("Rendement réel", 40, 100, 1, 100, "%", function(){ stop(); });
    k.button("Lancer la réaction ▶", function(){ stop(); lance(); }, true);
    k.button("Réinitialiser", function(){ stop(); sl[0].set(10); sl[1].set(10); eta.set(100); st.p = 0; st.mix = 0; st.run = 0; });
    var demo = D.demo(k, start), ro = k.readouts(["n(réactif 1)", "n(réactif 2)", "Réactif limitant", "Avancement ξ<sub>max</sub>", "Excès restant", "Produit obtenu"]), nt = D.note(k);
    function rx(){ return LIM[st.i]; }
    function noms(){ sl.forEach(function(s, j){ s.el.parentNode.querySelector("label span").textContent = "Masse de " + sub(rx().R[j][0]); }); }
    function stop(){ if (demo.on){ demo.stop(); if (st.p > 0) st.mix = 1; } st.rev = 1; st.sh = 1; st.nn = 1; st.run = 0; st.wake = 9; }
    function modif(){ stop(); st.p = 0; st.mix = 0; st.run = 0; }
    function lance(){ if (st.p >= 1){ st.p = 0; st.mix = 0; } st.run = 1; }
    function start(){ st.i = 0; var s = k.ctrl && k.ctrl.querySelector("select"); if (s) s.value = 0; noms(); sl[0].set(10); sl[1].set(10); eta.set(100); st.run = 0; drive(0); }
    /* ---- démo : tout se déduit de t ---- */
    function drive(t){ st.sh = D.u(t, 0.1, 1.5); st.nn = D.u(t, 1.7, 2.1); st.mix = D.u(t, 3.7, 5.3); st.p = D.u(t, 5.4, 10.5); st.rev = D.u(t, 14.2, 14.7); st.gr = D.ease(D.u(t, 14.5, 15.9)); st.vd = D.u(t, 16, 16.4); st.pr = D.u(t, 18.6, 19); }
    function calc(){ var r = rx(), m = [sl[0].value, sl[1].value], M = [molarMass(r.R[0][0]), molarMass(r.R[1][0])], n = [m[0] / M[0], m[1] / M[1]], xi = [n[0] / r.R[0][1], n[1] / r.R[1][1]], lim = xi[0] <= xi[1] ? 0 : 1, x = xi[lim], ex = 1 - lim, rest = n[ex] - r.R[ex][1] * x;
      return {m: m, M: M, n: n, xi: xi, lim: lim, ex: ex, x: x, rest: rest, mr: rest * M[ex], pq: Math.abs(xi[0] - xi[1]) / Math.max(xi[0], xi[1]) < 0.01, P: r.P.map(function(p){ return {f: p[0], nu: p[1], n: p[1] * x, m: p[1] * x * molarMass(p[0])}; })}; }
    /* ---- molécules dessinées : E recettes, le limitant exact, l'excès arrondi ---- */
    function grille(n, x0, y0, x1, y1, rnd){ var w = x1 - x0, h = y1 - y0, nc = Math.max(1, Math.min(n, Math.round(Math.sqrt(n * w / h)))), nr = Math.ceil(n / nc), L = [], i, r, q; while (w / nc > 1.35 * h / nr && nc < n){ nc++; nr = Math.ceil(n / nc); } for (i = 0; i < n; i++){ r = Math.floor(i / nc); q = r === nr - 1 ? n - r * nc : nc; L.push([x0 + w * ((i % nc) + 0.5) / q + (rnd() - 0.5) * 0.2 * w / nc, y0 + h * (r + 0.5) / nr + (rnd() - 0.5) * 0.2 * h / nr]); } L.cell = Math.min(w / nc, h / nr); return L; }
    function plan(cc, B){ var key = [st.i, cc.m[0], cc.m[1], B.join()].join("|"); if (PL && PL.key === key) return PL;
      var r = rx(), nu = [r.R[0][1], r.R[1][1]], l = cc.lim, e = cc.ex, E = 1, q, i, j, tot, rnd = Q0(77 + st.i); function nb(z){ var N = []; N[l] = z * nu[l]; N[e] = Math.max(z * nu[e], Math.round(cc.n[e] / (cc.x / z))); return N; }
      for (q = 1; q <= 8; q++){ var z = nb(q); if (z[0] + z[1] <= ND) E = q; } var N = nb(E), cap = false; if (N[0] + N[1] > ND){ N[e] = ND - N[l]; cap = true; }
      var xm = (B[0] + B[2]) / 2, Hh = [grille(N[0], B[0] + 6, B[1] + 6, xm - 8, B[3] - 6, rnd), grille(N[1], xm + 8, B[1] + 6, B[2] - 6, B[3] - 6, rnd)], all = grille(N[0] + N[1], B[0] + 6, B[1] + 6, B[2] - 6, B[3] - 6, rnd), idx = all.map(function(_, a){ return a; }), ms = [[], []];
      /* le réactif le moins nombreux est réparti régulièrement, l'autre prend les places restantes */
      var mn = N[0] <= N[1] ? 0 : 1, T0 = N[0] + N[1], pris = {}; for (i = 0; i < N[mn]; i++){ j = Math.floor((i + 0.5) * T0 / N[mn] + (i % 2 ? 2 : -2)); j = D.clamp(j, 0, T0 - 1); while (pris[j]) j = (j + 1) % T0; pris[j] = 1; ms[mn].push(j); } idx.forEach(function(a){ if (!pris[a]) ms[1 - mn].push(a); });
      var w = [0, 1].map(function(a){ return Math.max(ext(r.R[a][0]).w, ext(r.R[a][0]).h); }), u = Math.min(30, 0.92 * Hh[0].cell / w[0], 0.92 * Hh[1].cell / w[1], 0.86 * all.cell / Math.max(w[0], w[1]) * 1.12); u = Math.max(15, u);
      var M = [[], []]; [0, 1].forEach(function(a){ for (i = 0; i < N[a]; i++) M[a].push({f: r.R[a][0], h: Hh[a][i], g: all[ms[a][i]], a1: rnd() * 6.28, a2: rnd() * 6.28, w1: 0.7 + rnd() * 0.7, w2: 0.7 + rnd() * 0.7, ro: rnd() * 6.28, wr: (rnd() - 0.5) * 1.3, am: Math.min(8, all.cell * 0.17), ev: -1}); });
      /* chaque recette : une molécule du limitant, puis les plus proches */
      var ev = [], libre = [M[0].slice(), M[1].slice()]; for (q = 0; q < E; q++){ var g0 = libre[l].shift(), C = [D.clamp(g0.g[0], B[0] + 2.1 * u, B[2] - 2.1 * u), D.clamp(g0.g[1], B[1] + 2.1 * u, B[3] - 2.1 * u)], grp = [[], []]; grp[l].push(g0); [0, 1].forEach(function(a){ while (grp[a].length < nu[a]){ libre[a].sort(function(s, t){ return Math.hypot(s.g[0] - C[0], s.g[1] - C[1]) - Math.hypot(t.g[0] - C[0], t.g[1] - C[1]); }); grp[a].push(libre[a].shift()); } });
        var mol = grp[0].concat(grp[1]), R0 = [], R1 = [], ng = mol.length, pr = []; mol.forEach(function(m, s){ m.ev = q; var an = -Math.PI / 2 + s * 6.2832 / ng + (ng === 2 ? Math.PI / 2 : 0), d = ng === 2 ? 0.75 : 1.05; m.sl = [C[0] + d * u * Math.cos(an), C[1] + d * u * Math.sin(an)]; SH[m.f].forEach(function(a){ R0.push([a[0], m.sl[0] + a[1] * u, m.sl[1] + a[2] * u]); }); });
        var np = 0; r.P.forEach(function(p){ np += p[1]; }); var s1 = 0; r.P.forEach(function(p){ for (j = 0; j < p[1]; j++, s1++){ var an = np === 1 ? 0 : s1 * 6.2832 / np + (np === 2 ? 0 : -Math.PI / 2), d = np === 1 ? 0 : 0.95, pm = {f: p[0], sl: [C[0] + d * u * Math.cos(an), C[1] + d * u * Math.sin(an)], g: mol[s1].g, a1: mol[s1].a1, a2: mol[s1].a2, w1: mol[s1].w1, w2: mol[s1].w2, am: mol[s1].am, ro: 0, wr: mol[s1].wr}; pr.push(pm); SH[p[0]].forEach(function(a){ R1.push([a[0], pm.sl[0] + a[1] * u, pm.sl[1] + a[2] * u]); }); } });
        var uz = {}; var mp = R0.map(function(a){ for (var z = 0; z < R1.length; z++) if (!uz[z] && R1[z][0] === a[0]){ uz[z] = 1; return [a[0], a[1], a[2], R1[z][1], R1[z][2]]; } return null; }).filter(Boolean); ev.push({C: C, pr: pr, at: mp}); }
      return (PL = {key: key, E: E, N: N, u: u, M: M, ev: ev, cap: cap, mol: cc.x / E}); }
    function Q0(a){ return function(){ a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function mole(ctx, f, x, y, u, ro, al){ var cs = Math.cos(ro), sn = Math.sin(ro); SH[f].slice().sort(function(a, b){ return rad(b[0]) - rad(a[0]); }).forEach(function(a){ Q.atom(ctx, x + (a[1] * cs - a[2] * sn) * u, y + (a[1] * sn + a[2] * cs) * u, rad(a[0]) * u, a[0], {a: al}); }); }
    function vag(m){ var b = G.tk, e = ext(m.f), q = 0.5 * Math.max(e.w, e.h) * PL.u + 3; return [D.clamp(m.g[0] + m.am * Math.sin(st.T * m.w1 + m.a1), b[0] + q, b[2] - q), D.clamp(m.g[1] + m.am * Math.cos(st.T * m.w2 + m.a2), b[1] + q, b[3] - q)]; }
    /* dans son compartiment, avant le mélange */
    function chez(m, a){ var b = G.tk, xm = (b[0] + b[2]) / 2, e = ext(m.f), q = 0.5 * Math.max(e.w, e.h) * PL.u + 2; return [D.clamp(m.h[0] + 0.6 * m.am * Math.sin(st.T * m.w1 + m.a1), (a ? xm + 6 : b[0]) + q, (a ? b[2] : xm - 6) - q), D.clamp(m.h[1] + 0.6 * m.am * Math.cos(st.T * m.w2 + m.a2), b[1] + q, b[3] - q)]; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), a = ""; if (type !== "move") st.wake = 9; if (demo.on && type === "move"){ c.cv.style.cursor = D.inBox(G.tk, p) ? "pointer" : "default"; return; }
      if (G.cu && !demo.on){ if (Math.hypot(p.x - G.cu[0], p.y - G.cu[1]) < 20) a = "xi"; (G.gr || []).forEach(function(z, j){ if (Math.hypot(p.x - z[0], p.y - z[1]) < 17 && a !== "xi") a = "m" + j; }); if (!a && G.bx && D.inBox(G.bx, p, 4)) a = "xi"; }
      if (type === "move"){ c.cv.style.cursor = a ? "ew-resize" : D.inBox(G.tk, p) ? "pointer" : "default"; return; }
      if (type === "down"){ if (D.inBox(G.tk, p)){ var dm = demo.on; stop(); if (dm){ st.p = 0; st.mix = 0; } lance(); } else if (demo.on && D.inBox(G.lo, p)) stop(); else if (a){ stop(); st.drag = a; if (a === "xi") st.mix = 1; } }
      if ((type === "down" || type === "drag") && st.drag) glisse(p.x); if (type === "up") st.drag = ""; st.px = p.x; k.redraw(); });
    function glisse(x){ var cc = calc(); if (st.drag === "xi"){ st.p = D.clamp(G.ix(x) / cc.x, 0, 1); st.mix = 1; } else if (st.drag){ var j = +st.drag.charAt(1), v = D.clamp(Math.round(2 * G.ix(x) * rx().R[j][1] * cc.M[j]) / 2, 0.5, 60); if (v !== sl[j].value){ sl[j].set(v); st.p = 0; st.mix = 0; } } }
    /* ---- dessin ---- */
    function cuve(ctx, B, lift){ var dk = D.dk(ctx), xm = (B[0] + B[2]) / 2, h = B[3] - B[1]; D.raw(ctx, function(){
        ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.20)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; } D.rr(ctx, B[0] - 7, B[1] - 7, B[2] - B[0] + 14, h + 14, 20); ctx.fillStyle = dk ? "#2b3c58" : "#c3d3e6"; ctx.fill(); ctx.restore();
        D.rr(ctx, B[0], B[1], B[2] - B[0], h, 14); ctx.fillStyle = D.lin(ctx, 0, B[1], 0, B[3], dk ? [[0, "#101c30"], [1, "#16263f"]] : [[0, "#fbfdff"], [1, "#e6eef8"]]); ctx.fill();
        D.rr(ctx, B[0] - 7, B[1] - 7, B[2] - B[0] + 14, h + 14, 20); ctx.strokeStyle = dk ? "#5b7196" : "#8fa6c2"; ctx.lineWidth = 1.4; ctx.stroke(); D.rr(ctx, B[0], B[1], B[2] - B[0], h, 14); ctx.strokeStyle = dk ? "rgba(150,180,230,.35)" : "rgba(95,125,165,.45)"; ctx.lineWidth = 1; ctx.stroke();
        D.line(ctx, [[B[0] - 3.5, B[1] + 18], [B[0] - 3.5, B[3] - 24]], dk ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.9)", 2.4);
        if (lift < 1){ var y = B[1] - 12 + (h + 12) * lift; ctx.save(); ctx.beginPath(); ctx.rect(xm - 12, B[1] - 16, 24, h + 16); ctx.clip(); D.rr(ctx, xm - 5, y, 10, B[3] - y + 20, 4); ctx.fillStyle = D.lin(ctx, xm - 5, 0, xm + 5, 0, dk ? [[0, "#3d5170"], [0.4, "#7d93b5"], [1, "#34465f"]] : [[0, "#8496ad"], [0.4, "#dfe7f0"], [1, "#74869d"]]); ctx.fill(); ctx.restore(); } }); }
    function plaque(ctx, x, y, w, j, cc, u){ var dk = D.dk(ctx), r = rx().R[j], col = j ? D.OTX : D.BLUE, rs = cc.n[j] - r[1] * cc.x * u.p, vide = u.p >= 1 && j === cc.lim;
      D.raw(ctx, function(){ D.rr(ctx, x, y, w, 50, 10); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + 50, dk ? [[0, "#2c3a52"], [1, "#212d42"]] : [[0, "#ffffff"], [1, "#eef2f7"]]); ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.28)" : "rgba(15,27,45,.16)"; ctx.lineWidth = 1; ctx.stroke(); });
      D.T(ctx, sub(r[0]), x + 11, y + 17, {s: 18, w: 800, c: col, a: "left"}); var wl = 76, xl = x + w - wl - 7; D.raw(ctx, function(){ D.rr(ctx, xl, y + 5, wl, 23, 5); ctx.fillStyle = "#14261f"; ctx.fill(); D.T(ctx, D.fx(cc.m[j], 1) + " g", xl + wl - 9, y + 17, {s: 15.5, w: 800, c: "#9ef0bd", a: "right"}); });
      if (st.nn > 0){ ctx.save(); ctx.globalAlpha = st.nn; D.fit(ctx, vide ? ["épuisé : 0 mol"] : u.p > 0 ? ["reste " + g3(rs) + " mol"] : ["n = m/M ≈ " + g3(cc.n[j]) + " mol", "n ≈ " + g3(cc.n[j]) + " mol"], x + 11, y + 39, w - 18, {s: 14, w: 800, c: vide ? D.RED : D.INK, a: "left"}); ctx.restore(); } }
    /* la recette, en grand : ν molécules de chaque espèce */
    function recette(ctx, W, y, al){ var r = rx(), L = r.R.concat(r.P), ws = L.map(function(z){ return ext(z[0]).w; }), tot = ws.reduce(function(a, b){ return a + b; }, 0), sp = W < 420 ? 30 : 46, u = Math.min(38, (W - 56 - sp * (L.length - 1)) / tot), x = W / 2 - (tot * u + sp * (L.length - 1)) / 2, ym = y + 84; ctx.save(); ctx.globalAlpha = al;
      D.T(ctx, "la recette", 26, y + 20, {s: 14, w: 800, a: "left", c: D.MUT}); L.forEach(function(z, j){ var e = ext(z[0]), xx = x + ws[j] * u / 2, i, dy = (e.h + 0.14) * u, f = Math.min(1, 92 / (dy * z[1])); for (i = 0; i < z[1]; i++) mole(ctx, z[0], xx - e.cx * u * f, ym + (i - (z[1] - 1) / 2) * dy * f - e.cy * u * f, u * f, 0, 1); D.T(ctx, z[1] + " " + sub(z[0]), xx, y + 154, {s: 19, w: 800, c: j === 0 ? D.BLUE : j === 1 ? D.OTX : D.GREEN}); x += ws[j] * u; if (j < L.length - 1){ if (j === r.R.length - 1) D.arrow(ctx, x + 6, ym, x + sp - 6, ym, D.INK, 2.6, 10); else D.T(ctx, "+", x + sp / 2, ym, {s: 22, w: 800}); } x += sp; }); ctx.restore(); }
    function barres(ctx, W, y, cc, u, al){ var L = 26, R = W - 30, mx = st.ax, r = rx(), X = function(v){ return L + v / mx * (R - L); }, j, gr = demo.on ? st.gr : 1, vd = demo.on ? st.vd : 1, dk = D.dk(ctx); G.ix = function(x){ return Math.max(0, (x - L) / (R - L) * mx); }; G.gr = []; ctx.save(); ctx.globalAlpha = al; G.bx = [L, y + 46, R, y + 120];
      D.fit(ctx, ["n/ν (mol) : jusqu'où va chaque réactif ?"], L, y + 18, W - 52, {s: 14, w: 800, a: "left", c: D.MUT}); var xc = X(cc.x * u.p), ya = y + 117, yB = [y + 50, y + 90];
      D.raw(ctx, function(){ D.line(ctx, [[L, ya], [R + 8, ya]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); var s = D.nice(mx / (W < 420 ? 4.5 : 6)), v; for (v = 0; v <= mx * 1.0001; v += s){ D.line(ctx, [[X(v), ya], [X(v), ya + 4]], D.MUT, 1.2); D.T(ctx, D.nz(v, s < 0.01 ? 3 : s < 0.1 ? 2 : s < 1 ? 1 : 0), X(v), ya + 16.5, {s: 12.4, w: 600, c: D.MUT}); }
      for (j = 0; j < 2; j++){ var yb = yB[j], xe = X(cc.xi[j] * gr), col = j ? D.ORANGE : D.BLUE, xs = Math.min(xe, demo.on ? L : xc); D.raw(ctx, function(){ var cn = D.nt(ctx, col); D.rr(ctx, L, yb, Math.max(2, xe - L), 14, 4); ctx.fillStyle = D.rgba(cn, 0.2); ctx.fill(); if (xe - xs > 1){ D.rr(ctx, xs, yb, xe - xs, 14, 4); ctx.fillStyle = D.lin(ctx, 0, yb, 0, yb + 14, [[0, D.shade(cn, 0.3)], [0.5, cn], [1, D.shade(cn, -0.2)]]); ctx.fill(); } }); G.gr.push([xe, yb + 7]); }
      /* fin de la réaction : la plus courte des deux barres */
      if (vd > 0){ ctx.save(); ctx.globalAlpha = al * vd; D.line(ctx, [[X(cc.x), yB[0] - 1], [X(cc.x), yB[0] + 20]], D.RED, 2, [4, 3]); D.line(ctx, [[X(cc.x), yB[1] - 1], [X(cc.x), ya]], D.RED, 2, [4, 3]); ctx.restore(); }
      if (!demo.on){ D.line(ctx, [[xc, yB[0] - 2], [xc, yB[0] + 20]], D.GREEN, 2.8); D.line(ctx, [[xc, yB[1] - 2], [xc, ya]], D.GREEN, 2.8); }
      for (j = 0; j < 2; j++){ yb = yB[j]; var stt = j === cc.lim ? "limitant" : "en excès", cs = j === cc.lim ? D.RED : D.GREEN, xg = G.gr[j][0], tx = sub(r.R[j][0]) + " : " + g3(cc.n[j]) + " ÷ " + r.R[j][1] + (r.R[j][1] === 1 ? " = " : " ≈ ") + g3(cc.xi[j]), wt = D.tw(ctx, stt, 14, 800); D.fit(ctx, [tx + " mol", tx], L, yb - 9, W - 62 - wt, {s: 15, w: 800, a: "left", c: j ? D.OTX : D.BLUE, halo: true}); if (vd > 0){ ctx.save(); ctx.globalAlpha = al * vd; D.T(ctx, stt, R + 4, yb - 9, {s: 14, w: 800, a: "right", c: cs, halo: true}); ctx.restore(); }
        if (!demo.on) D.dot(ctx, xg, yb + 7, j ? D.ORANGE : D.BLUE, 7); }
      if (!demo.on){ D.dot(ctx, xc, ya, D.GREEN, 8.5); if (!st.drag && st.run < 1) D.appel(ctx, xc, ya, 10, D.GREEN, st.T); G.cu = [xc, ya]; var tg = "ξ " + (u.p <= 0 ? "= 0" : "≈ " + g3(cc.x * u.p)) + " mol", tw = D.tagW(ctx, tg, 14) / 2; D.tag(ctx, tg, D.clamp(xc, L + tw - 8, R - tw + 8), y + 157, {s: 14, c: D.GREEN}); } else G.cu = null;
      ctx.restore(); }
    function produits(cc, f){ return cc.P.map(function(p){ return g2(p.m * f) + " g " + de(sub(p.f)); }).join(" + "); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, cc = calc(), r = rx(), on = demo.on, t = demo.t, part = st.i > 2 ? "une particule dessinée" : "une molécule dessinée", lA = sub(r.R[cc.lim][0]), eA = sub(r.R[cc.ex][0]), et = eta.value / 100, u = {p: st.p};
      st.ax = st.ax && st.drag.charAt(0) === "m" ? st.ax : Math.max(cc.xi[0], cc.xi[1]) * 1.12;
      var B = [26, 168, W - 26, 394], P = plan(cc, B), xm = W / 2, i;
      /* bandeau */
      if (on){ var h = D.titre(t, [[0, "10 g de chaque : lequel manque ?", ["N₂ + 3 H₂ → 2 NH₃ : qui s'épuise le premier ?"]],
          [1.7, [["14 fois plus de H₂", D.OTX]], ["même masse, mais une mole de H₂ pèse 14 fois moins", "H₂ est 14 fois plus léger que N₂"]],
          [3.7, "On enlève la paroi", ["les molécules se mélangent, puis réagissent"]], [5.5, "Une recette : 1 N₂ + 3 H₂", ["et chaque fois, 2 NH₃ se forment"]],
          [10.5, [["Limitant : N₂", D.RED]], ["il n'y en a plus ; il reste 3,89 mol de H₂"]], [14.2, "Sans compter : on compare n/ν", ["ν : le coefficient devant la formule"]],
          [16, [["0,357 < 1,65", D.RED], [" : N₂ limite", D.INK]], ["le plus petit n/ν arrête la réaction : ξ_{max} ≈ 0,357 mol", "le plus petit n/ν arrête tout"]],
          [18.6, [["Au plus 12,16 g de NH₃", D.GREEN]], ["2 × 0,357 mol × 17,03 g/mol"]], [22.6, "12,16 + 7,84 = 20 g", ["NH₃ formé + H₂ restant : la masse est conservée", "NH₃ + H₂ restant : masse conservée"]]]); D.head(ctx, W, h[1], h[2], null, 1); }
      else D.head(ctx, W, [["Limitant : " + lA, D.RED]], st.p >= 1 ? ["il n'y en a plus ; il reste " + g3(cc.rest) + " mol (" + g2(cc.mr) + " g) " + de(eA), "il reste " + g3(cc.rest) + " mol " + de(eA)] : [g3(cc.x) + (cc.pq ? " et " : " < ") + g3(cc.xi[cc.ex]) + " mol : " + lA + " a le plus petit n/ν", g3(cc.x) + (cc.pq ? " et " : " < ") + g3(cc.xi[cc.ex]) + " : plus petit n/ν"], null, 1);
      /* réacteur */
      D.card(ctx, 10, 90, W - 20, 336); var wp = (W - 20 - 24 - 22) / 2; plaque(ctx, 20, 99, wp, 0, cc, u); plaque(ctx, W - 20 - wp, 99, wp, 1, cc, u);
      G.tk = B; cuve(ctx, B, D.ease(D.u(st.mix, 0, 0.4))); var mq = D.ease(D.u(st.mix, 0.25, 1)), ev = st.p * P.E, nt0 = 0, tot = P.N[0] + P.N[1], act = [];
      [0, 1].forEach(function(a){ P.M[a].forEach(function(m, q){ var ap = D.u(st.sh * 1.25, q / P.N[a], q / P.N[a] + 0.22), ue = m.ev < 0 ? 0 : D.clamp(ev - m.ev, 0, 1), w = vag(m), w0 = chez(m, a), x = D.lerp(w0[0], w[0], mq), y = D.lerp(w0[1], w[1], mq) - 26 * (1 - D.ease(ap)); if (ap <= 0) return; if (ue > 0){ if (ue < 1 || m.ev >= 0) act.push([m, ue, x, y]); return; } mole(ctx, m.f, x, y, P.u, m.ro + m.wr * st.T, ap); }); });
      /* produits déjà formés, puis recette en cours */
      P.ev.forEach(function(e, q){ var ue = D.clamp(ev - q, 0, 1); if (ue >= 1) e.pr.forEach(function(m){ var w = vag(m); mole(ctx, m.f, w[0], w[1], P.u, 0.25 * Math.sin(st.T * m.w1 + m.a2), 1); }); });
      P.ev.forEach(function(e, q){ var ue = D.clamp(ev - q, 0, 1); if (ue <= 0 || ue >= 1) return; var hl = Math.min(D.u(ue, 0, 0.18), 1 - D.u(ue, 0.84, 1)), rh = 2.15 * P.u; D.raw(ctx, function(){ D.disc(ctx, e.C[0], e.C[1], rh, D.dk(ctx) ? "rgba(22,36,58," + 0.85 * hl + ")" : "rgba(255,255,255," + 0.88 * hl + ")"); var fl = 1 - Math.abs(ue - 0.5) / 0.16; if (fl > 0){ D.disc(ctx, e.C[0], e.C[1], rh, D.rad(ctx, e.C[0], e.C[1], 0, rh, [[0, "rgba(255,190,70," + 0.75 * fl + ")"], [1, "rgba(255,190,70,0)"]])); } }); ctx.save(); ctx.globalAlpha = hl; ctx.strokeStyle = D.GREEN; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(e.C[0], e.C[1], rh, 0, 6.2832); ctx.stroke(); ctx.restore();
        if (ue < 0.4) act.forEach(function(z){ var m = z[0]; if (m.ev !== q) return; var s = D.ease(ue / 0.38), a0 = m.ro + m.wr * st.T; a0 = Math.atan2(Math.sin(a0), Math.cos(a0)); mole(ctx, m.f, D.lerp(z[2], m.sl[0], s), D.lerp(z[3], m.sl[1], s), P.u, a0 * (1 - s), 1); });
        else if (ue < 0.64){ var s = D.ease(D.u(ue, 0.42, 0.62)); e.at.slice().sort(function(a, b){ return rad(b[0]) - rad(a[0]); }).forEach(function(a){ Q.atom(ctx, D.lerp(a[1], a[3], s), D.lerp(a[2], a[4], s), rad(a[0]) * P.u, a[0]); }); }
        else e.pr.forEach(function(m){ var w = vag(m), s = D.ease(D.u(ue, 0.7, 1)); mole(ctx, m.f, D.lerp(m.sl[0], w[0], s), D.lerp(m.sl[1], w[1], s), P.u, s * 0.25 * Math.sin(st.T * m.w1 + m.a2), 1); }); });
      if (!on && st.mix <= 0 && !st.run){ D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; D.disc(ctx, xm, 284, 21, "#0f7a5c"); ctx.restore(); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(xm - 6, 275); ctx.lineTo(xm + 10, 284); ctx.lineTo(xm - 6, 293); ctx.closePath(); ctx.fill(); }); D.appel(ctx, xm, 284, 23, D.GREEN, st.T); }
      D.fit(ctx, [(P.cap ? "excès trop grand pour être dessiné en entier · " : "") + part + " ≈ " + g3(P.mol) + " mol", part + " ≈ " + g3(P.mol) + " mol"], xm, 413.5, W - 50, {s: 12.6, w: 700, c: D.MUT});
      /* bas : la recette, puis les barres n/ν */
      var yl = 434, rv = st.rev; G.lo = [10, yl, W - 10, 610]; D.card(ctx, 10, yl, W - 20, 176); if (rv < 1) recette(ctx, W, yl, (1 - rv) * D.u(on ? t : 9, 0, 0.3)); if (rv > 0) barres(ctx, W, yl, cc, u, rv); else { G.gr = []; G.cu = null; G.bx = null; }
      if (on && st.pr > 0){ ctx.save(); ctx.globalAlpha = st.pr; D.fit(ctx, ["NH₃ formé : 12,16 g · H₂ restant : 7,84 g"], W / 2, yl + 156, W - 52, {s: 15, w: 800, c: D.GREEN}); ctx.restore(); }
      V.end();
      /* cases : pas de réponse avant le titre */
      ro.set(0, on && t < 1.7 ? "?" : "≈ " + g3(cc.n[0]) + " mol"); ro.set(1, on && t < 1.7 ? "?" : "≈ " + g3(cc.n[1]) + " mol"); ro.set(2, on && t < 10.5 ? "?" : lA); ro.set(3, on && t < 16 ? "?" : "≈ " + g3(cc.x) + " mol"); ro.set(4, on && t < 10.5 ? "?" : "≈ " + g3(cc.rest) + " mol (" + g2(cc.mr) + " g " + de(eA) + ")"); ro.set(5, on && t < 18.6 ? "?" : produits(cc, et) + (et < 1 ? " (rendement " + eta.value + " %)" : ""));
      var mt = cc.P.reduce(function(a, p){ return a + p.m; }, 0), nom = r.R.map(function(z, j){ return sub(z[0]) + " : " + g2(cc.m[j]) + " ÷ " + D.nz(cc.M[j], 3) + " ≈ " + g3(cc.n[j]) + " mol"; }).join(" ; ");
      if (on && t < 10.5) nt("Même masse des deux côtés de la paroi, mais pas le même nombre de molécules. Regarde lequel des deux réactifs disparaît le premier.");
      else if (on && t < 18.6) nt("n = m/M. " + nom + ". Divise chaque n par son coefficient : le plus petit résultat désigne le réactif limitant.");
      else nt("n = m/M. " + nom + ". " + (cc.pq ? "Mélange presque stœchiométrique : l'excès est minime. " : "") + "Bilan à ξ<sub>max</sub> ≈ " + g3(cc.x) + " mol : " + g2(mt) + " g de produits + " + g2(cc.mr) + " g d'excès = " + g2(mt + cc.mr) + " g, la masse de départ." + (et < 1 ? " Avec un rendement de " + eta.value + " %, on n'obtient que " + produits(cc, et) + "." : "") + (P.cap ? " L'excès est trop grand pour être dessiné en entier." : ""), "ok"); }
    start(); k.draw(function(){ st.wake = 9; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (st.run){ if (st.mix < 1) st.mix = Math.min(1, st.mix + dt / 1.5); else { st.p = Math.min(1, st.p + dt / D.clamp((PL ? PL.E : 3) * 1.15, 3, 7)); if (st.p >= 1) st.run = 0; } } if (st.drag.charAt(0) === "m" && st.px > V.W - 34){ st.ax *= 1.015; glisse(st.px); } }
      render(); }).play();
  }
});
})();
/* </v8 uc-L01-reactif-limitant> */
})();
