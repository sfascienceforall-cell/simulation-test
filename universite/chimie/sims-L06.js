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
/* Chimie BA1 · L06 · Gaz — simulations SFA originales */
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
var R = 8.314, NA = 6.02214076e23;
var GAS = {
  H2:{n:"H₂", M:2.016, col:"#7aa7e0"}, He:{n:"He", M:4.003, col:"#e0a23c"}, H2O:{n:"H₂O (vapeur)", M:18.015, col:"#5aa9c9"},
  N2:{n:"N₂", M:28.014, col:"#2f5fb3"}, O2:{n:"O₂", M:31.998, col:"#c0392b"}, CO2:{n:"CO₂", M:44.009, col:"#3b4350"}
};
/* ---- aides 3D communes (projection en perspective douce, tri par profondeur) ---- */
function rot3(p, a, b){
  var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1];
  return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)];
}
function proj3(p, st, sc, cx, cy){
  var r = rot3(p, st.a, st.b), s = 1 / (1 - r[2] * 0.09);
  return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s};
}
function dragView(c, st){
  c.pointer(function(type, p){
    if (type === "down"){ st.lx = p.x; st.ly = p.y; st.drag = true; }
    if (type === "drag" && st.lx != null){ st.a += (p.x - st.lx) * 0.012; st.b = Math.max(-1.45, Math.min(1.45, st.b + (p.y - st.ly) * 0.012)); st.lx = p.x; st.ly = p.y; if (st.onview) st.onview(); }
    if (type === "up"){ st.lx = null; st.drag = false; }
  });
}
function shade(hex, f){
  var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(r) + "," + q(g) + "," + q(b) + ")";
}
function ball(ctx, x, y, r, hex, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.05);
  g.addColorStop(0, shade(hex, 0.75)); g.addColorStop(0.45, hex); g.addColorStop(1, shade(hex, -0.45));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.restore();
}
function stick(ctx, x1, y1, x2, y2, w, col, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.strokeStyle = col || "#5f6b7a"; ctx.lineWidth = w; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
}

/* ---------- 1. Loi des gaz parfaits : piston 3D ---------- */
/* <v8 uc-L06-piston-3d> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : cylindre de verre couché, en 3D, piston qu'on pousse ; son axe des volumes est celui du graphe P(V) placé juste dessous ; trois lois en une démo */
var Q = window.CHU, A0 = -0.42, B0 = 0.2;
var SH = {He: [["He", 0, 0]]}; for (var kq in Q.SHP) if (!SH[kq]) SH[kq] = Q.SHP[kq];
function kp(P){ return D.fx(P, P < 100 ? 1 : 0); }
function li(V){ return D.fx(V, V < 1 ? 2 : V < 9.995 ? 2 : 1).replace(/,00$/, "").replace(/(,\d)0$/, "$1").replace(/,0$/, ""); }
SFA.sim({
  id: "uc-L06-piston-3d", ch: "L06", tag: "Gaz",
  titre: "Loi des gaz parfaits : un piston en 3D",
  resume: "Pousse le piston, chauffe, libère-le : la pression, le volume et la température se répondent selon PV = nRT, molécules et courbe P(V) à l'appui.",
  but: "Attrape le piston et pousse-le, ou fais glisser le thermomètre. Piston bloqué : tu imposes le volume et tu lis P. Piston libre : la pression extérieure est imposée, le piston se déplace et tu lis V. Le graphe P(V) est placé sous le cylindre, avec la même échelle de volume. Glisse à côté du piston pour tourner la vue.",
  aRetenir: "PV = nRT avec R = 8,314 J·mol⁻¹·K⁻¹ ; avec V en L et T en K, P = n·8,314·T / V s'obtient directement en kPa. Boyle : P·V constant à T et n fixés. Charles : V/T constant à P et n fixés. Gay-Lussac : P/T constant à V et n fixés. Avogadro : V/n constant à T et P fixés. T toujours en kelvin.",
  piege: "La température se met en kelvin (T = θ + 273,15) : passer de 25 °C à 50 °C ne double pas T. Et la pression d'un gaz parfait ne dépend pas de sa nature : à n, V et T égaux, He et CO₂ exercent la même pression. Au-delà de quelques bars, le gaz réel s'écarte du modèle parfait.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V0 = D.view(c, 620), tick = D.clock(), TF = 30.5, G = {}, RG = 8.314;
    var st = {a: A0, b: B0, T: 0, vm: 12, ym: 600, P: [], hit: [], drag: "", vp: 5, wake: 9, ph: 0, tr: null, iso: 1};
    var mode = k.seg("Piston", [["bloque", "Bloqué (V imposé)"], ["libre", "Libre (P imposée)"]], "bloque", function(){ var s = etat(1); stop(); if (mode.value === "libre") pS.set(D.clamp(Math.round(s.P / 10) * 10, 250, 1000)); else vS.set(D.clamp(Math.round(s.V * 2) / 2, 0.5, 20)); });
    var gs = k.select("Gaz", Object.keys(GAS).map(function(q){ return [q, GAS[q].n]; }), "N2", function(){ stop(); });
    var nS = k.slider("Quantité de gaz n", 0.2, 1, 0.05, 0.5, "mol", function(){ stop(); });
    var tS = k.slider("Température T", 200, 600, 5, 300, "K", function(){ stop(); });
    var vS = k.slider("Volume V (piston bloqué)", 0.5, 20, 0.5, 5, "L", function(){ stop(); });
    var pS = k.slider("Pression extérieure (piston libre)", 250, 1000, 10, 500, "kPa", function(){ stop(); });
    k.button("Remettre le départ", function(){ stop(); mode.set("bloque"); gs.set && gs.set("N2"); nS.set(0.5); tS.set(300); vS.set(5); pS.set(500); st.a = A0; st.b = B0; });
    var demo = D.demo(k, start), ro = k.readouts(["Pression P", "Volume V", "Température T", "Nombre de molécules", "Vitesse quadratique v<sub>rms</sub>", "P·V / (n·T)"]), nt = D.note(k);
    function etat(autre){ var n = nS.value, T = tS.value, m = mode.value; if (autre) m = m === "libre" ? "bloque" : "libre"; if (m === "bloque") return {n: n, T: T, V: vS.value, P: n * RG * T / vS.value, m: m}; return {n: n, T: T, V: n * RG * T / pS.value, P: pS.value, m: m}; }
    function stop(){ if (demo.on){ vS.set(D.clamp(Math.round(vS.value * 2) / 2, 0.5, 20)); tS.set(Math.round(tS.value / 5) * 5); } demo.stop(); st.tr = null; st.iso = 1; st.wake = 9; }
    function start(){ mode.set("bloque"); if (gs.set) gs.set("N2"); nS.set(0.5); pS.set(250); st.a = A0; st.b = B0; st.vm = 12; st.ym = 600; drive(0); }
    /* ---- démo : tout l'état se déduit de t ---- */
    function drive(t){ var e = D.ease, v = 10 - 5 * e(D.u(t, 1.7, 4.8)), T = t < 19 ? 300 + 300 * e(D.u(t, 11.6, 14.6)) : t < 20.6 ? 600 - 300 * e(D.u(t, 19, 20.2)) : 300 + 300 * e(D.u(t, 21.2, 24.2)), lib = t >= 20.6, nRT = 0.5 * RG * T;
      if (mode.value !== (lib ? "libre" : "bloque")) mode.set(lib ? "libre" : "bloque"); vS.set(v); tS.set(T);
      st.iso = t < 5 ? D.u(t, 4.8, 5.4) : t < 11.6 ? 1 : t < 15 ? D.u(t, 14.6, 15.2) : 1;
      if (t < 10){ st.tr = []; for (var i = 0; i <= 30; i++){ var w = 10 + (v - 10) * i / 30; st.tr.push([w, 0.5 * RG * 300 / w]); } } else if (t >= 11.6 && t < 19) st.tr = [[5, 0.5 * RG * 300 / 5], [5, nRT / 5]]; else if (t >= 20.6) st.tr = [[0.5 * RG * 300 / 250, 250], [nRT / 250, 250]]; else st.tr = null; }
    /* ---- molécules ---- */
    (function(){ var r = Q.rnd(5), i; function g(){ return Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(6.2832 * r()); } for (i = 0; i < 50; i++){ var q = Math.sqrt(r()) * 0.85, a = r() * 6.2832; st.P.push({x: r(), y: q * Math.cos(a), z: q * Math.sin(a), vx: g() * 0.9 + (g() > 0 ? 0.25 : -0.25), vy: g(), vz: g(), ro: r() * 6.28, wr: (r() - 0.5) * 4}); } })();
    function avance(dt){ var s = etat(), M = GAS[gs.value].M, k0 = 78 * Math.sqrt(s.T / 300 * 28.014 / M), L = Math.max(6, st.vp * (G.kx || 30) - 16), rp = G.rp || 70, lim = 1 - 11 / rp; st.P.forEach(function(p){ p.x += p.vx * k0 * dt / L; p.y += p.vy * k0 * dt / rp; p.z += p.vz * k0 * dt / rp; p.ro += p.wr * dt; var r = Math.hypot(p.y, p.z); if (r > lim){ var ny = p.y / r, nz = p.z / r, d = p.vy * ny + p.vz * nz; if (d > 0){ p.vy -= 2 * d * ny; p.vz -= 2 * d * nz; } p.y = ny * lim; p.z = nz * lim; } if (p.x < 0){ p.x = Math.min(1, -p.x); p.vx = Math.abs(p.vx); } if (p.x > 1){ p.x = Math.max(0, 2 - p.x); p.vx = -Math.abs(p.vx); if (p.on) st.hit.push([p.y, p.z, 0]); } });
      st.hit.forEach(function(h){ h[2] += dt * 2.6; }); st.hit = st.hit.filter(function(h){ return h[2] < 1; }); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V0.pt(q), a = ""; if (type !== "move") st.wake = 9; if (G.pi && Math.abs(p.x - G.pi[0]) < 30 && Math.abs(p.y - G.pi[1]) < G.rp + 14) a = "v"; else if (G.th && D.inBox(G.th, p, 10)) a = "t"; else if (G.pt && Math.hypot(p.x - G.pt[0], p.y - G.pt[1]) < 24) a = "g"; else if (G.sc && D.inBox(G.sc, p)) a = "r";
      if (type === "move"){ c.cv.style.cursor = a === "v" || a === "g" ? "ew-resize" : a === "t" ? "ns-resize" : a === "r" ? "grab" : "default"; return; }
      if (type === "down"){ if (a && a !== "r") stop(); st.drag = a; st.lx = p.x; st.ly = p.y; st.off = a === "v" ? p.x - G.pi[0] : 0; }
      if (type === "drag" || type === "down"){ if (st.drag === "r"){ st.a = D.clamp(st.a + (p.x - st.lx) * 0.008, -0.85, 0.7); st.b = D.clamp(st.b + (p.y - st.ly) * 0.008, -0.1, 0.55); st.lx = p.x; st.ly = p.y; } else { st.px = p.x; st.py = p.y; if (type === "drag") glisse(); } }
      if (type === "up") st.drag = ""; k.redraw(); });
    function glisse(){ if (st.drag === "v") poseV(G.vOf(st.px - st.off)); else if (st.drag === "g") poseV(G.ax.ix(st.px)); else if (st.drag === "t") tS.set(D.clamp(Math.round((200 + (G.th[3] - st.py) / (G.th[3] - G.th[1]) * 400) / 5) * 5, 200, 600)); }
    function poseV(v){ if (mode.value === "bloque") vS.set(D.clamp(Math.round(v * 2) / 2, 0.5, 20)); else pS.set(D.clamp(Math.round(nS.value * RG * tS.value / Math.max(0.1, v) / 10) * 10, 250, 1000)); }
    /* couleur de la température : bleu, gris, orange, rouge */
    function teinte(T){ return T < 300 ? D.mix("#8a97ab", "#2f6fc4", (300 - T) / 100) : T < 430 ? D.mix("#8a97ab", "#e08a1e", (T - 300) / 130) : D.mix("#e08a1e", "#d2391f", (T - 430) / 170); }
    function mole(ctx, f, x, y, u, ro, al){ var cs = Math.cos(ro), sn = Math.sin(ro); SH[f].slice().sort(function(a, b){ return (Q.RAD[b[0]] || 0.42) - (Q.RAD[a[0]] || 0.42); }).forEach(function(a){ Q.atom(ctx, x + (a[1] * cs - a[2] * sn) * u, y + (a[1] * sn + a[2] * cs) * u, (Q.RAD[a[0]] || 0.42) * u, a[0], {a: al, col: a[0] === "He" ? (D.dk(ctx) ? "#f0c060" : "#d19a2a") : null}); }); }
    /* ---- la scène ---- */
    function scene(ctx, W, y0, y1, s, L, R){
      var mob = W < 420, dk = D.dk(ctx), rp = mob ? 62 : 76, cx = (L + R) / 2, cy = y0 + 196, kx = (R - L) / Math.cos(A0) / st.vm, ca = Math.cos(st.a), sa = Math.sin(st.a), cb = Math.cos(st.b), sb = Math.sin(st.b), HL = st.vm * kx / 2; G.kx = kx; G.rp = rp;
      function P(X, y, z){ var x1 = X * ca + z * sa, z1 = -X * sa + z * ca; return [cx + x1, cy - (y * cb - z1 * sb), y * sb + z1 * cb]; }
      /* repère local le long de l'axe projeté */
      var ux = ca, uy = -sa * sb, f = Math.hypot(ux, uy) || 1e-6, an = Math.atan2(uy, ux), dep = -sa * cb, pres = dep > 0, e = Math.max(0.6, rp * Math.abs(dep)); function lx(v){ return (v * kx - HL) * f; }
      var xg = lx(0), xd = lx(st.vm), xp = lx(st.vp), ep = 15 * f, tc = teinte(s.T), chaud = D.clamp((s.T - 300) / 300, 0, 1), i;
      G.sc = [10, y0, W - 10, y1]; G.vOf = function(x){ return ((x - cx) / Math.max(0.3, ca) + HL) / kx; }; var pv = P(st.vp * kx - HL + 7, 0, 0); G.pi = [pv[0], pv[1]];
      ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, y1 - y0 - 2, 11); ctx.clip();
      /* plaque chauffante, en boîte 3D */
      (function(){ var x0 = -HL + 0.04 * st.vm * kx, x1 = HL - 0.04 * st.vm * kx, t0 = -rp - 7, t1 = -rp - 23, z = rp * 0.72, c0 = dk ? "#33435f" : "#a9b5c5", pl = D.mix(c0, "#e2521d", chaud * 0.9); function face(Lp, col){ ctx.beginPath(); Lp.forEach(function(q, j){ var w = P(q[0], q[1], q[2]); if (j) ctx.lineTo(w[0], w[1]); else ctx.moveTo(w[0], w[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.25)" : "rgba(40,55,80,.25)"; ctx.lineWidth = 1; ctx.stroke(); }
        D.raw(ctx, function(){ var o = P(0, t1, 0); ctx.fillStyle = D.rad(ctx, 0, 0, 0, 1, [[0, dk ? "rgba(0,0,0,.45)" : "rgba(15,27,45,.20)"], [1, "rgba(15,27,45,0)"]]); ctx.save(); ctx.translate(o[0], o[1] + 10); ctx.scale(HL * f * 1.12, 18); ctx.beginPath(); ctx.arc(0, 0, 1, 0, 6.2832); ctx.fill(); ctx.restore();
          var xe = sa < 0 ? x1 : x0, zf = ca > 0 ? z : -z; if (sb > 0) face([[x0, t0, z], [x1, t0, z], [x1, t0, -z], [x0, t0, -z]], D.shade(pl, 0.25)); else face([[x0, t1, z], [x1, t1, z], [x1, t1, -z], [x0, t1, -z]], D.shade(pl, -0.3)); face([[xe, t0, z], [xe, t0, -z], [xe, t1, -z], [xe, t1, z]], D.shade(pl, -0.28)); face([[x0, t0, zf], [x1, t0, zf], [x1, t1, zf], [x0, t1, zf]], pl);
          if (chaud > 0.02){ var h = P(0, t0, 0); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.scale(HL * f, 58); ctx.globalAlpha = chaud * 0.5; ctx.fillStyle = D.rad(ctx, 0, 0, 0, 1, [[0, "rgba(255,120,40,.75)"], [1, "rgba(255,120,40,0)"]]); ctx.beginPath(); ctx.arc(0, 0, 1, 0, 6.2832); ctx.fill(); ctx.restore(); } }); })();
      function corps(xa, xb, r, ee){ ctx.beginPath(); ctx.moveTo(xa, -r); ctx.lineTo(xb, -r); ctx.ellipse(xb, 0, ee, r, 0, -Math.PI / 2, Math.PI / 2, false); ctx.lineTo(xa, r); ctx.ellipse(xa, 0, ee, r, 0, Math.PI / 2, 3 * Math.PI / 2, false); ctx.closePath(); }
      function loc(fn){ ctx.save(); ctx.translate(cx, cy); ctx.rotate(an); fn(); ctx.restore(); }
      function metal(xa, xb, r, sombre){ var ee = e * r / rp, n = pres ? xb : xa, G0 = dk ? [[0, "#56688a"], [0.25, "#a9bbd8"], [0.55, "#5c6f92"], [1, "#2c3a54"]] : [[0, "#8794a7"], [0.25, "#eef3f9"], [0.55, "#a8b4c4"], [1, "#5f6d82"]]; corps(xa, xb, r, ee); ctx.fillStyle = D.lin(ctx, 0, -r, 0, r, G0); ctx.fill(); ctx.strokeStyle = dk ? "#1a2538" : "#55637a"; ctx.lineWidth = 1; ctx.stroke(); ctx.beginPath(); ctx.ellipse(n, 0, ee, r, 0, 0, 6.2832); ctx.fillStyle = D.lin(ctx, n - ee, -r, n + ee, r, dk ? [[0, "#8296ba"], [1, "#3b4c6c"]] : [[0, "#f4f7fb"], [1, sombre ? "#8c99ad" : "#b3bfcf"]]); ctx.fill(); ctx.stroke(); }
      function tige(){ var xt = xp + ep, xf = Math.max(xd + 60, xt + 60); metal(xt, xf, 9);  }
      function piston(){ metal(xp, xp + ep, rp - 3, 1); corps(xp + ep * 0.32, xp + ep * 0.6, rp - 2.5, e); ctx.fillStyle = dk ? "#0e1726" : "#2c3a50"; ctx.save(); ctx.beginPath(); var nn = pres ? xp + ep : xp; ctx.rect(-2000, -2000, 4000, 4000); ctx.ellipse(nn, 0, e * (rp - 3) / rp, rp - 3, 0, 0, 6.2832); ctx.clip("evenodd"); corps(xp + ep * 0.32, xp + ep * 0.6, rp - 2.5, e); ctx.fill(); ctx.restore(); }
      /* fond du cylindre et gaz */
      D.raw(ctx, function(){ loc(function(){ corps(xg, xd, rp, e); ctx.fillStyle = D.lin(ctx, 0, -rp, 0, rp, dk ? [[0, "rgba(140,175,230,.16)"], [0.5, "rgba(140,175,230,.05)"], [1, "rgba(140,175,230,.14)"]] : [[0, "rgba(120,150,190,.24)"], [0.4, "rgba(215,228,243,.35)"], [1, "rgba(120,150,190,.26)"]]); ctx.fill();
          corps(xg, xp, rp - 2, e); ctx.fillStyle = D.rgba(tc, dk ? 0.26 : 0.2); ctx.fill(); var nf = pres ? xg : xd; ctx.beginPath(); ctx.ellipse(nf, 0, e, rp, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(90,120,170,.22)" : "rgba(110,135,170,.20)"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(160,190,240,.55)" : "rgba(80,105,140,.6)"; ctx.lineWidth = 1.5; ctx.stroke(); if (!pres){ tige(); piston(); } }); });
      /* molécules, de l'arrière vers l'avant */
      var fm = gs.value, u = (mob ? 13 : 17) * (fm === "He" ? 1.2 : fm === "CO2" ? 0.9 : 1), nb = Math.round(s.n * 50), gl = Math.max(2, st.vp * kx - 20), it = [];
      st.P.forEach(function(p, j){ p.on = j < nb; if (!p.on) return; var w = P(10 + p.x * gl - HL, p.y * rp, p.z * rp); it.push([w, p]); }); it.sort(function(a, b){ return a[0][2] - b[0][2]; });
      ctx.save(); D.raw(ctx, function(){ ctx.translate(cx, cy); ctx.rotate(an); corps(xg, xp + (pres ? 0 : 0), rp, e); ctx.clip(); ctx.rotate(-an); ctx.translate(-cx, -cy); }); it.forEach(function(q){ var z = q[0][2] / rp; mole(ctx, fm, q[0][0], q[0][1], u * (1 + 0.13 * z), q[1].ro, 0.78 + 0.22 * D.clamp(z * 0.5 + 0.5, 0, 1)); }); ctx.restore();
      /* chocs sur le piston */
      st.hit.forEach(function(h){ var w = P(st.vp * kx - HL, h[0] * rp, h[1] * rp), r = (4 + 13 * h[2]); ctx.save(); ctx.globalAlpha = 0.75 * (1 - h[2]); ctx.strokeStyle = D.RED; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(w[0], w[1], Math.max(1.5, r * Math.abs(dep)), r, an, 0, 6.2832); ctx.stroke(); ctx.restore(); });
      D.raw(ctx, function(){ loc(function(){ if (pres){ piston(); tige(); }
          /* verre : reflets, silhouette, bord */
          ctx.strokeStyle = dk ? "rgba(170,200,245,.75)" : "rgba(70,95,130,.7)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xg, -rp); ctx.lineTo(xd, -rp); ctx.moveTo(xg, rp); ctx.lineTo(xd, rp); ctx.stroke(); var nr = pres ? xd : xg; ctx.beginPath(); ctx.ellipse(nr, 0, e, rp, 0, 0, 6.2832); if (!pres){ ctx.fillStyle = dk ? "rgba(140,175,230,.10)" : "rgba(160,185,215,.16)"; ctx.fill(); } ctx.stroke(); var xr = pres ? Math.min(xd, xd) : xd;
          ctx.fillStyle = D.lin(ctx, 0, -rp * 0.82, 0, -rp * 0.5, [[0, dk ? "rgba(255,255,255,.20)" : "rgba(255,255,255,.75)"], [1, "rgba(255,255,255,0)"]]); D.rr(ctx, xg + 8, -rp * 0.84, xr - xg - 16, rp * 0.3, 8); ctx.fill();
          /* graduations en litres */
          ctx.strokeStyle = dk ? "#a9bbd8" : "#4f6079"; for (i = 0; i <= st.vm + 0.01; i++){ ctx.lineWidth = i % 2 ? 1 : 1.6; ctx.beginPath(); ctx.moveTo(lx(i), -rp); ctx.lineTo(lx(i), -rp + (i % 2 ? 5 : 9)); ctx.stroke(); } }); });
      /* piston bloqué : deux cales rouges derrière lui */
      var mv = demo.on ? demo.t < 4.8 : st.drag === "v" || st.drag === "g" || Math.abs(st.vp - s.V) > 0.02; if (s.m === "bloque" && !mv) D.raw(ctx, function(){ var X0 = st.vp * kx - HL + 15; [-1, 1].forEach(function(z){ var a = [[X0, rp - 4], [X0 + 13, rp - 4], [X0 + 13, rp - 24], [X0, rp - 24]].map(function(q){ return P(q[0], z * q[1], 0); }); ctx.beginPath(); a.forEach(function(w, j){ if (j) ctx.lineTo(w[0], w[1]); else ctx.moveTo(w[0], w[1]); }); ctx.closePath(); ctx.fillStyle = dk ? "#ff8a80" : "#c8372d"; ctx.fill(); ctx.strokeStyle = "rgba(60,10,8,.5)"; ctx.lineWidth = 1; ctx.stroke(); }); });
      /* piston libre : la pression extérieure pousse */
      if (s.m === "libre"){ [-0.58, 0.58].forEach(function(z){ var a0 = P(st.vp * kx - HL + 18 + Math.min(60, 62), z * rp, 0), a1 = P(st.vp * kx - HL + 19, z * rp, 0); D.arrow(ctx, a0[0], a0[1], a1[0], a1[1], D.BLUE, 4, 13); }); }
      ctx.restore();
      var pas = st.vm > 14 ? 4 : 2; for (i = pas; i <= st.vm + 0.01; i += pas){ var w = P(i * kx - HL, rp, 0); D.T(ctx, i + (i === pas ? " L" : ""), w[0] + uy * 12, w[1] - 11, {s: 12.4, w: 700, c: D.MUT, halo: true}); }
      /* manomètre relié au cylindre */
      var mx = 54, my = y0 + 46, mr = 36, po = P(0.07 * st.vm * kx - HL, rp, 0); D.raw(ctx, function(){ [[dk ? "#1b2740" : "#55637a", 8], [dk ? "#8fa3c4" : "#c3cdda", 4.5]].forEach(function(z){ ctx.strokeStyle = z[0]; ctx.lineWidth = z[1]; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(mx, my + mr); ctx.bezierCurveTo(mx, my + mr + 22, po[0], po[1] - 26, po[0], po[1] + 2); ctx.stroke(); }); });
      var ech = s.P <= 600 ? 600 : s.P <= 3000 ? 3000 : 12000, a0 = 2.35, a1 = 7.07, aa = a0 + (a1 - a0) * D.clamp(st.pa / ech, 0, 1); D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } D.disc(ctx, mx, my, mr, dk ? "#8fa3c4" : "#6b7a8f"); ctx.restore(); D.disc(ctx, mx, my, mr - 3.5, dk ? "#122038" : "#ffffff"); ctx.lineWidth = 4; ctx.strokeStyle = dk ? "#3b4c6c" : "#dbe3ec"; ctx.beginPath(); ctx.arc(mx, my, mr - 9, a0, a1); ctx.stroke(); ctx.strokeStyle = D.nt(ctx, D.RED); ctx.beginPath(); ctx.arc(mx, my, mr - 9, a0, Math.max(a0 + 0.001, aa)); ctx.stroke(); for (i = 0; i <= 6; i++){ var q = a0 + (a1 - a0) * i / 6; D.line(ctx, [[mx + (mr - 5) * Math.cos(q), my + (mr - 5) * Math.sin(q)], [mx + (mr - 12) * Math.cos(q), my + (mr - 12) * Math.sin(q)]], dk ? "#a9bbd8" : "#4f6079", 1.3); } D.line(ctx, [[mx - 7 * Math.cos(aa), my - 7 * Math.sin(aa)], [mx + (mr - 11) * Math.cos(aa), my + (mr - 11) * Math.sin(aa)]], dk ? "#ffffff" : "#13233a", 2.6); D.disc(ctx, mx, my, 4, dk ? "#ffffff" : "#13233a"); });
      D.T(ctx, kp(st.pa) + " kPa", mx + mr + 12, my - 10, {s: mob ? 21 : 25, w: 800, c: D.RED, a: "left"}); D.T(ctx, "cadran 0 – " + D.fx(ech, 0), mx + mr + 12, my + 12, {s: 13, w: 700, c: D.MUT, a: "left"});
      /* thermomètre à glisser */
      var tx = W - 34, ty0 = y0 + 14, ty1 = y0 + 74, yt = ty1 - (s.T - 200) / 400 * (ty1 - ty0); G.th = [tx - 12, ty0, tx + 12, ty1]; D.raw(ctx, function(){ D.rr(ctx, tx - 6, ty0 - 6, 12, ty1 - ty0 + 18, 6); ctx.fillStyle = dk ? "#122038" : "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? "#8fa3c4" : "#6b7a8f"; ctx.lineWidth = 1.5; ctx.stroke(); var cr = dk ? D.shade(tc, 0.2) : tc; ctx.fillStyle = cr; D.rr(ctx, tx - 3, yt, 6, ty1 + 10 - yt, 3); ctx.fill(); D.disc(ctx, tx, ty1 + 12, 9, cr); }); D.dot(ctx, tx, yt, s.T > 430 ? D.RED : s.T > 320 ? D.ORANGE : D.BLUE, 7.5);
      D.T(ctx, D.fx(s.T, 0) + " K", tx - 17, my - 10, {s: mob ? 19 : 23, w: 800, c: s.T > 430 ? D.RED : s.T > 320 ? D.OTX : D.BLUE, a: "right"}); D.T(ctx, "≈ " + D.fx(s.T - 273.15, 0) + " °C", tx - 17, my + 12, {s: 13, w: 700, c: D.MUT, a: "right"});
      /* piston : anneau à attraper, volume, état */
      if (!demo.on){ D.appel(ctx, G.pi[0], G.pi[1], 13, D.RED, st.T); D.dot(ctx, G.pi[0], G.pi[1], D.RED, 8.5); }
      var tv = "V " + (s.m === "libre" ? "≈ " : "= ") + li(s.V) + " L", tw = D.tagW(ctx, tv, 15) / 2, pb = P(st.vp * kx - HL + 7, -rp, 0); D.tag(ctx, tv, D.clamp(pb[0], 18 + tw, W - 18 - tw), Math.min(y1 - 20, pb[1] + 15), {s: 15, c: D.GREEN}); G.yv = Math.min(y1 - 20, pb[1] + 15) + 12;
      var et = s.m === "libre" ? "piston libre, P extérieure = " + kp(s.P) + " kPa" : mv ? "on impose le volume" : "piston bloqué"; D.T(ctx, et, 24, y1 - 15, {s: 14, w: 800, c: s.m === "libre" ? D.BLUE : D.RED, a: "left", halo: true});
    }
    /* ---- graphe P(V), même axe des volumes ---- */
    function graphe(ctx, W, y0, y1, s, L, R){ var xt = [], yt = [], v, p = D.nice(st.ym / 3.6), a; for (v = 0; v <= st.vm + 0.01; v += st.vm > 14 ? 4 : 2) xt.push([v, String(v)]); for (v = 0; v <= st.ym * 1.001; v += p) yt.push([v, D.fx(v, 0)]); a = G.ax = D.plot(ctx, {L: L, R: R, T: y0 + 34, B: y1 - 28, x0: 0, x1: st.vm, y0: 0, y1: st.ym, xt: xt, yt: yt}); D.T(ctx, "P (kPa)", 22, y0 + 16, {s: 13, w: 800, a: "left"}); D.T(ctx, "V (L)", W - 15, a.B - 2, {s: 13, w: 800, a: "right"});
      function iso(T, col, w, dash){ var Lp = [], x, yy; for (x = L + 1; x <= R; x += 3){ yy = s.n * RG * T / a.ix(x); if (yy <= st.ym * 1.02) Lp.push([x, a.Y(yy)]); } if (Lp.length > 1) D.line(ctx, Lp, col, w, dash); return Lp; }
      var tc = teinte(s.T), ct = s.T > 430 ? D.RED : s.T > 320 ? D.OTX : D.BLUE, x = a.X(st.vp), y = a.Y(Math.min(st.pa, st.ym * 1.02));
      ctx.save(); D.raw(ctx, function(){ ctx.fillStyle = D.rgba(D.nt(ctx, D.GREEN), 0.1); ctx.fillRect(a.L, y, x - a.L, a.B - y); }); ctx.restore();
      if (Math.abs(s.T - 300) > 12 || st.iso < 1 && demo.t > 6){ iso(300, D.rgba(D.BLUE, 0.55), 1.8, [5, 4]); }
      if (st.iso > 0){ ctx.save(); ctx.globalAlpha = st.iso; iso(s.T, ct, 3); ctx.restore(); }
      if (st.tr) D.line(ctx, st.tr.map(function(q){ return [a.X(q[0]), a.Y(q[1])]; }), D.GREEN, 5);
      var nRT = s.n * RG * s.T, xl = R - 2, yl = a.Y(Math.min(st.ym, nRT / a.ix(xl))) - 13, wl = D.tw(ctx, "600 K", 13.5, 800); if (x > R - wl - 13){ xl = a.X(nRT / st.ym) + 10 + wl; yl = a.T + 9; } if (st.iso > 0 && yl > a.T + 6 && xl < R + 1){ ctx.save(); ctx.globalAlpha = st.iso; D.T(ctx, D.fx(s.T, 0) + " K", xl, Math.min(yl, a.B - 30), {s: 13.5, w: 800, c: ct, a: "right", halo: true}); ctx.restore(); }
      D.line(ctx, [[x, a.B], [x, y]], D.GREEN, 1.6, [4, 3]); D.line(ctx, [[a.L, y], [x, y]], D.RED, 1.6, [4, 3]); D.dot(ctx, x, y, D.RED, 7.5); if (!demo.on) D.appel(ctx, x, y, 9, D.RED, st.T); G.pt = [x, y]; }
    function titre(t){ return D.titre(t, [[0, "Volume ÷ 2 : et la pression ?", ["10 L de diazote à 300 K, on va pousser le piston", "on pousse le piston, à 300 K"]], [1.7, "On pousse le piston", ["même quantité de gaz, même température"]],
        [5, [["V ÷ 2 : ", D.GREEN], ["P × 2", D.RED]], ["125 → 249 kPa : deux fois plus de chocs sur le piston", "125 → 249 kPa : P·V ne change pas"]], [10, "Et si on chauffe ?", ["piston bloqué à 5 L"]], [11.6, "De 300 à 600 K", ["les molécules vont plus vite"]],
        [15, [["T × 2 : ", D.OTX], ["P × 2", D.RED]], ["249 → 499 kPa : des chocs plus forts et plus fréquents", "249 → 499 kPa, V bloqué"]], [19, "Et avec un piston libre ?", ["on revient à 300 K, avec 250 kPa à l'extérieur", "retour à 300 K, 250 kPa dehors"]],
        [21.2, "On chauffe encore", ["cette fois, le piston peut reculer"]], [24.4, [["T × 2 : ", D.OTX], ["V × 2", D.GREEN]], ["≈ 5 → 10 L : P reste à 250 kPa, le piston a reculé", "≈ 5 → 10 L, P reste à 250 kPa"]], [27.6, "P·V = n·R·T", ["une seule loi pour les trois cas, avec T en kelvin", "une seule loi, avec T en kelvin"]]]); }
    function render(){ var ctx = c.ctx, W = V0.begin(), s = etat(), on = demo.on, g = GAS[gs.value], L = 62, R = W - (W < 420 ? 50 : 54), nr = D.nz(s.n, 2) + " × 8,314 × " + D.fx(s.T, 0); if (st.pa == null) st.pa = s.P;
      vS.el.closest(".ctl").style.display = s.m === "bloque" ? "" : "none"; pS.el.closest(".ctl").style.display = s.m === "libre" ? "" : "none";
      if (on){ var h = titre(demo.t); D.head(ctx, W, h[1], h[2], null, 1); } else if (s.m === "bloque") D.head(ctx, W, [["P ≈ " + kp(s.P) + " kPa", D.RED]], ["P = nRT/V = " + nr + " ÷ " + li(s.V), nr + " ÷ " + li(s.V)], {t: [g.n.replace(" (vapeur)", "")], c: D.INK}, 1); else D.head(ctx, W, [["V ≈ " + li(s.V) + " L", D.GREEN]], ["V = nRT/P = " + nr + " ÷ " + kp(s.P), nr + " ÷ " + kp(s.P)], {t: [g.n.replace(" (vapeur)", "")], c: D.INK}, 1);
      D.card(ctx, 10, 90, W - 20, 330); D.card(ctx, 10, 428, W - 20, 182); graphe(ctx, W, 428, 610, s, L, R); scene(ctx, W, 90, 420, s, L, R);
      V0.end(); var vr = Math.sqrt(3 * RG * s.T / (g.M / 1000));
      ro.set(0, (s.m === "libre" ? "" : "≈ ") + kp(s.P) + " kPa ≈ " + D.fx(s.P / 101.325, 2) + " atm"); ro.set(1, (s.m === "libre" ? "≈ " : "") + li(s.V) + " L"); ro.set(2, D.fx(s.T, 0) + " K = " + D.nz(Math.round(s.T) - 273.15, 2) + " °C"); ro.set(3, "≈ " + S.sci(s.n * NA, 2)); ro.set(4, "≈ " + D.fx(vr, 0) + " m/s"); ro.set(5, D.fx(s.P * s.V / (s.n * s.T), 3) + " J/(mol·K) = R");
      nt((s.m === "bloque" ? "Piston bloqué : P = nRT/V = " + nr + " ÷ " + li(s.V) + " ≈ <b>" + kp(s.P) + " kPa</b>." : "Piston libre : il s'arrête quand la pression du gaz égale la pression extérieure, V = nRT/P = " + nr + " ÷ " + kp(s.P) + " ≈ <b>" + li(s.V) + " L</b>.") + " L'aire verte du graphe vaut P·V. Une molécule dessinée ≈ 0,02 mol ; vitesses très ralenties." + (s.P > 1000 ? " Au-delà de 1000 kPa (10 bar), un gaz réel s'écarte déjà du modèle parfait." : ""), s.P > 1000 ? "warn" : "ok"); }
    start(); k.draw(function(){ st.wake = 9; render(); });
    k.loop(function(){ var dt = tick(), s, e; st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      if (st.drag && st.drag !== "r") glisse(); s = etat(); if (demo.on){ st.vp = s.V; st.pa = s.P; } else { e = Math.min(1, dt * 9); st.vp += (s.V - st.vp) * e; if (Math.abs(st.vp - s.V) < 0.004) st.vp = s.V; st.pa = s.n * RG * s.T / st.vp; if (s.m === "libre" || st.vp === s.V) st.pa = s.P;
        var vm = s.V > 11.6 ? 22 : s.V < 10.6 && st.drag !== "v" && st.drag !== "g" ? 12 : st.vm > 16 ? 22 : 12; st.vm += (vm - st.vm) * Math.min(1, dt * 5); if (Math.abs(st.vm - vm) < 0.02) st.vm = vm; var Y = [600, 1500, 4000, 12000].filter(function(z){ return z >= Math.max(s.P, st.pa) * 1.08; })[0] || 12000; st.ym *= Math.pow(Y / st.ym, Math.min(1, dt * 5)); if (Math.abs(st.ym - Y) < 1) st.ym = Y; }
      avance(Math.min(dt, 0.1)); render(); }).play();
  }
});
})();
/* </v8 uc-L06-piston-3d> */

/* ---------- 2. Distribution de Maxwell–Boltzmann (refonte vague 7, 26/12/2026 : un gaz de molécules qui se choquent, l'histogramme des vitesses rejoint la courbe) ---------- */
function maxw(M, T){   /* densité f(v) des vitesses (s/m), M en kg/mol */
  var a = M / (2 * Math.PI * R * T), b = M / (2 * R * T);
  return function(v){ return 4 * Math.PI * Math.pow(a, 1.5) * v * v * Math.exp(-b * v * v); };
}
function fracAbove(M, T, v0){
  var f = maxw(M, T), vmax = 9 * Math.sqrt(3 * R * T / M), N = 3000, h = (vmax - v0) / N, s = 0;
  if (v0 >= vmax) return 0;
  for (var i = 0; i <= N; i++){ var w = i === 0 || i === N ? 1 : (i % 2 ? 4 : 2); s += w * f(v0 + i * h); }
  return Math.min(1, s * h / 3);
}
SFA.sim({
  id:"uc-L06-maxwell-boltzmann", ch:"L06", tag:"Gaz",
  titre:"Distribution de Maxwell–Boltzmann des vitesses",
  resume:"Des molécules lancées à la même vitesse se choquent : l'histogramme des vitesses s'étale et rejoint la courbe de Maxwell–Boltzmann. Change T, le gaz, et place un seuil.",
  but:"Regarde les molécules se choquer : leur couleur donne leur vitesse, et l'histogramme les compte. Règle la température, choisis le gaz, compare avec un second gaz. Fais tourner la boîte à la souris, touche le graphe pour placer un seuil (en vitesse, ou en énergie avec le réglage) : l'aire rouge est la fraction de molécules au-dessus.",
  aRetenir:"f(v) = 4π (M/2πRT)<sup>3/2</sup> v² e<sup>−Mv²/2RT</sup>. v<sub>mp</sub> = √(2RT/M) < v<sub>moy</sub> = √(8RT/πM) < v<sub>q</sub> = √(3RT/M) (vitesse quadratique moyenne, notée aussi v<sub>rms</sub>). Plus T augmente, plus la courbe s'étale et s'abaisse (l'aire reste égale à 1) ; plus M augmente, plus la courbe se resserre vers les faibles vitesses. La queue à haute énergie explique pourquoi la vitesse d'une réaction croît vite avec T.",
  piege:"La vitesse la plus probable n'est pas la vitesse moyenne ni la vitesse quadratique moyenne : v<sub>mp</sub> < v<sub>moy</sub> < v<sub>q</sub> (rapports 1 : 1,128 : 1,225). Attention aussi : M se met en kg/mol (et non g/mol) dans ces formules avec R = 8,314 J·mol⁻¹·K⁻¹. La boîte montre 120 molécules, agrandies et ralenties : l'histogramme compte aussi d'autres jeux de molécules, non dessinés, et fait la moyenne dans le temps : il fluctue un peu autour de la courbe.",
  build:function(k, S){
    var D = LABC, Q = CHU, c = k.canvas(620, {studio:true});
    D.adapt(c, function(w){ return w < 400 ? 606 : 620; });
    var g1 = k.select("Gaz dans la boîte", Object.keys(GAS).map(function(q){ return [q, GAS[q].n + " (M = " + S.fmt(GAS[q].M, 1) + " g/mol)"]; }), "N2", function(){ halt(); rescale(); });
    var g2 = k.select("Second gaz (courbe seule)", [["none", "aucun"]].concat(Object.keys(GAS).map(function(q){ return [q, GAS[q].n]; })), "none", function(){ halt(); });
    var tS = k.slider("Température T", 100, 1000, 10, 300, "K", function(){ halt(); rescale(); });
    var tm = k.seg("Seuil", [["n", "Aucun"], ["v", "Vitesse v₀"], ["e", "Énergie E<sub>a</sub>"]], "n", function(){ halt(); });
    var v0 = k.slider("Vitesse seuil v₀", 0, 4000, 10, 800, "m/s", function(){ halt(); });
    var ea = k.slider("Énergie seuil E<sub>a</sub> (par mole)", 0, 30, 0.5, 10, "kJ/mol", function(){ halt(); });
    k.button("▶ Relancer à vitesse égale", function(){ halt(); st.free = 0; mono(); st.mono = 1.4; }, true);
    var demo = D.demo(k, function(){ st.di = 0; begin(); });
    var ro = k.readouts(["v<sub>mp</sub> (la plus probable)", "v<sub>moy</sub> (moyenne)", "v<sub>q</sub> (quadratique)", "Fraction au-dessus du seuil", "Fraction, second gaz", "Seuil en vitesse"]);
    var nt = k.note("", "");
    var N = 120, HB = [1.45, 0.86, 0.72], DC = 0.2, F = 0.8 / 476;   /* demi-dimensions de la boîte, distance de choc, échelle : 476 m/s ↔ 0,8 unité/s */
    var st = {T:0, t:0, di:0, ya:0.42, yb:0.24, drag:null, mono:2.6, free:0, Tk:300, vx:1800, yp:2, chg:0}, G = {}, PT = [], SETS = [], H = [], rt = Q.rt(), acc = 0, acc2 = 0, smp = 0, NS = 14;   /* NS jeux de 120 molécules : un seul est dessiné, tous sont comptés */
    /* démo : 1. départ à vitesse égale, chocs, courbe, trois vitesses ; 2. T × 2 avec un seuil ; 3. He comparé à N2 */
    var SEQ = [{g:"N2", b:"none", T:300, m:"n", ax:600, d:15}, {g:"N2", b:"none", T:300, T2:600, m:"v", d:12}, {g:"He", b:"N2", T:300, m:"n", d:11}];
    function halt(){ demo.stop(); if (st.mono > 0) st.mono = 0; }
    function M1(){ return GAS[g1.value].M / 1000; }
    function begin(){ var q = SEQ[st.di]; g1.set(q.g); g2.set(q.b); tS.set(q.T); tm.set(q.m); v0.set(800); st.t = 0; if (st.di === 0){ mono(); st.mono = 2.6; } else rescale(); }
    function gauss(r){ var u = r() || 1e-9, v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); }
    function clearH(){ H = []; for (var i = 0; i < 260; i++) H.push(0); st.w = 0; st.age = 0; }
    /* T ou le gaz change : les vitesses sont multipliées par f, les classes de l'histogramme aussi (on ne repart pas de zéro) */
    function stretch(f){ var o = [], i; for (i = 0; i < H.length; i++) o.push(0); H.forEach(function(n, b){ if (!n) return; var a = b * f, z = (b + 1) * f; for (var j = Math.floor(a); j < z && j < o.length; j++) o[j] += n * (Math.min(z, j + 1) - Math.max(a, j)) / (z - a); }); H = o; }
    /* toutes les molécules à la même vitesse (v_q, donc la bonne énergie), dans des directions au hasard */
    function mono(){ var vq = Math.sqrt(3 * R * tS.value / M1()); SETS = []; for (var s = 0; s < NS; s++) SETS.push(monoSet(Q.rnd(11 + s * 7), vq)); PT = SETS[0]; st.Tk = tS.value; clearH(); sample(0.05); }
    function monoSet(r, vq){ var P = []; for (var i = 0; i < N; i++){ var x = gauss(r), y = gauss(r), z = gauss(r), l = Math.hypot(x, y, z) || 1, ix = i % 8, iy = Math.floor(i / 8) % 5, iz = Math.floor(i / 40); P.push({p:[(ix - 3.5) * 0.36 + (r() - 0.5) * 0.12, (iy - 2) * 0.34 + (r() - 0.5) * 0.1, (iz - 1) * 0.42 + (r() - 0.5) * 0.12], v:[x / l * vq, y / l * vq, z / l * vq]}); } return P; }
    /* change de gaz ou de température : on garde les directions et les rapports de vitesses, l'énergie suit T */
    function rescale(){ var f = 1; SETS.forEach(function(P, s){ var e = 0; P.forEach(function(q){ e += q.v[0] * q.v[0] + q.v[1] * q.v[1] + q.v[2] * q.v[2]; }); var g = Math.sqrt(3 * R * tS.value / M1() / (e / N)); if (!s) f = g; P.forEach(function(q){ q.v[0] *= g; q.v[1] *= g; q.v[2] *= g; }); }); if (Math.abs(f - 1) > 1e-6) stretch(f); st.Tk = tS.value; st.chg = 0; st.age = Math.max(st.age, Math.min(4, st.mix || 0)); }
    /* un pas de temps : déplacement, parois, chocs élastiques entre sphères (3D) */
    function stepSim(PT, dt, hit){ var i, j, a; for (i = 0; i < N; i++){ var q = PT[i]; for (a = 0; a < 3; a++){ q.p[a] += q.v[a] * F * dt; var lim = HB[a] - 0.08; if (q.p[a] > lim){ q.p[a] = lim; q.v[a] = -Math.abs(q.v[a]); } else if (q.p[a] < -lim){ q.p[a] = -lim; q.v[a] = Math.abs(q.v[a]); } } }
      if (hit) for (i = 0; i < N; i++){ var A = PT[i]; for (j = i + 1; j < N; j++){ var B = PT[j], dx = B.p[0] - A.p[0]; if (dx > DC || dx < -DC) continue; var dy = B.p[1] - A.p[1]; if (dy > DC || dy < -DC) continue; var dz = B.p[2] - A.p[2], d2 = dx * dx + dy * dy + dz * dz; if (d2 >= DC * DC || d2 < 1e-9) continue; var d = Math.sqrt(d2), nx = dx / d, ny = dy / d, nz = dz / d, rv = (B.v[0] - A.v[0]) * nx + (B.v[1] - A.v[1]) * ny + (B.v[2] - A.v[2]) * nz; if (rv >= 0) continue; A.v[0] += rv * nx; A.v[1] += rv * ny; A.v[2] += rv * nz; B.v[0] -= rv * nx; B.v[1] -= rv * ny; B.v[2] -= rv * nz; } } }
    /* histogramme : moyenne dans le temps, classes de 50 m/s */
    var BW = 50;
    function sample(dt){ var i; st.age += dt; var tau = Math.min(8, Math.max(0.35, st.age * 0.35)), f = Math.exp(-dt / tau); for (i = 0; i < H.length; i++) H[i] *= f; st.w = st.w * f + N * NS; SETS.forEach(function(P){ P.forEach(function(q){ var v = Math.hypot(q.v[0], q.v[1], q.v[2]), b = Math.floor(v / BW); if (b < H.length) H[b]++; }); }); }
    /* échelle de couleurs en m/s, la même pour tous les gaz et toutes les températures */
    function col(v){ var u = D.clamp(v, 0, 5000), S0 = [[0, [38, 92, 200]], [290, [30, 146, 176]], [500, [70, 164, 96]], [820, [228, 162, 30]], [1500, [224, 98, 34]], [2800, [196, 34, 44]], [5000, [98, 14, 44]]], i = 0; while (i < S0.length - 2 && u > S0[i + 1][0]) i++; var f = (u - S0[i][0]) / (S0[i + 1][0] - S0[i][0]); return "rgb(" + [0, 1, 2].map(function(z){ return Math.round(D.lerp(S0[i][1][z], S0[i + 1][1][z], f)); }).join(",") + ")"; }
    function vthr(m){ return tm.value === "v" ? v0.value : tm.value === "e" ? Math.sqrt(2 * ea.value * 1000 / (m || M1())) : null; }
    c.pointer(function(type, p){
      var g = G.g, b = G.b, inB = b && p.y > b[1] && p.y < b[1] + b[3], inG = g && p.x > g.l - 6 && p.x < g.r + 10 && p.y > g.t - 30 && p.y < g.b + 16;
      if (type === "move"){ c.cv.style.cursor = inB ? "grab" : inG ? "ew-resize" : "default"; return; }
      if (type === "down"){ if (inB){ st.drag = {k:"r", x:p.x, y:p.y}; } else if (inG){ halt(); if (tm.value === "n") tm.set("v"); st.drag = {k:"s"}; } }
      if ((type === "down" || type === "drag") && st.drag){ if (st.drag.k === "r"){ st.ya += (p.x - st.drag.x) * 0.01; st.yb = D.clamp(st.yb + (p.y - st.drag.y) * 0.01, -1.2, 1.2); st.drag.x = p.x; st.drag.y = p.y; } else { var v = D.clamp(g.iv(p.x), 0, st.vx); if (tm.value === "v") v0.set(Math.round(v / 10) * 10); else ea.set(Math.round(M1() * v * v / 2000 * 2) / 2); k.redraw(); } }
      if (type === "up") st.drag = null;
    });
    /* ---- la boîte en perspective ---- */
    function box(ctx, x, y, w, h, thr){
      var dk = D.dk(ctx), cx = x + w / 2, cy = y + (h - 24) / 2 + 1, sa = Math.abs(Math.sin(st.ya)), ca = Math.abs(Math.cos(st.ya)), sb = Math.abs(Math.sin(st.yb)), cb = Math.cos(st.yb), EY = (HB[1] * cb + (HB[0] * sa + HB[2] * ca) * sb) * 1.14, EX = (HB[0] * ca + HB[2] * sa) * 1.12, sc = Math.min((w - 24) / 2 / Math.max(EX, 1.72), (h - 36) / 2 / Math.max(EY, 1.24)), V = [], i;
      function P(p){ var r = Q.rot(p, st.ya, st.yb), s = 1 / (1 - r[2] * 0.09); return [cx + r[0] * sc * s, cy - r[1] * sc * s, r[2], s]; }
      for (i = 0; i < 8; i++) V.push(P([(i & 1 ? 1 : -1) * HB[0], (i & 2 ? 1 : -1) * HB[1], (i & 4 ? 1 : -1) * HB[2]]));
      var FC = [[0, 1, 3, 2, [0, 0, -1]], [4, 5, 7, 6, [0, 0, 1]], [0, 1, 5, 4, [0, -1, 0]], [2, 3, 7, 6, [0, 1, 0]], [0, 2, 6, 4, [-1, 0, 0]], [1, 3, 7, 5, [1, 0, 0]]], back = [], front = [];
      FC.forEach(function(f){ (Q.rot(f[4], st.ya, st.yb)[2] > 0 ? front : back).push(f); });
      ctx.save(); D.rr(ctx, x + 1, y + 1, w - 2, h - 2, 11); ctx.clip();
      back.forEach(function(f){ ctx.beginPath(); [0, 1, 2, 3].forEach(function(z){ var q = V[f[z]]; if (z) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = dk ? "rgba(130,165,225,.10)" : f[4][1] ? "rgba(120,150,190,.20)" : "rgba(140,170,210,.11)"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.40)" : "rgba(90,115,150,.45)"; ctx.lineWidth = 1.4; ctx.stroke(); });
      var it = PT.map(function(q){ var a = P(q.p), v = Math.hypot(q.v[0], q.v[1], q.v[2]), kt = F * Math.min(0.11, 0.24 / Math.max(1e-6, v * F)), t = P([q.p[0] - q.v[0] * kt, q.p[1] - q.v[1] * kt, q.p[2] - q.v[2] * kt]); return {a:a, t:t, v:v}; }); it.sort(function(a, b){ return a.a[2] - b.a[2]; });
      var r0 = Math.max(4.2, sc * 0.062);
      D.raw(ctx, function(){ it.forEach(function(q){ var cl = col(q.v), r = r0 * q.a[3]; ctx.strokeStyle = D.rgba(cl, dk ? 0.6 : 0.38); ctx.lineWidth = r * 1.1; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(q.t[0], q.t[1]); ctx.lineTo(q.a[0], q.a[1]); ctx.stroke(); D.ball(ctx, q.a[0], q.a[1], r, dk ? D.shade(cl, 0.25) : cl); if (thr != null && q.v >= thr){ ctx.strokeStyle = dk ? "#ff9a9a" : "#c8372d"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(q.a[0], q.a[1], r + 3, 0, 6.2832); ctx.stroke(); } }); });
      front.forEach(function(f){ ctx.beginPath(); [0, 1, 2, 3].forEach(function(z){ var q = V[f[z]]; if (z) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.strokeStyle = dk ? "rgba(170,200,245,.6)" : "rgba(70,95,130,.6)"; ctx.lineWidth = 1.7; ctx.stroke(); });
      ctx.restore();
    }
    function nice(sp, n){ var q = sp / n, p = Math.pow(10, Math.floor(Math.log10(q))), m = q / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
    function pc(x){ var p = x * 100; return p >= 10 ? Q.fx(p, 0) + " %" : p >= 0.095 ? Q.fx(p, 1) + " %" : p > 0 ? (p < 1e-30 ? "≈ 0 %" : Q.num(p, 2) + " %") : "0 %"; }
    /* échelle des vitesses : selon le gaz le plus léger et T ; figée tant que T bouge */
    function axisT(){ var q = demo.on ? SEQ[st.di] : null, T = Math.max(450, q ? q.ax || q.T2 || q.T : tS.value), m = Math.min(M1(), g2.value === "none" ? 9 : GAS[g2.value].M / 1000), v = 2.9 * Math.sqrt(2 * R * T / m), s = v > 3000 ? 500 : 200, Ty = q ? q.T : Math.min(tS.value, 300), my = Math.max(M1(), g2.value === "none" ? 0 : GAS[g2.value].M / 1000); return {v:Math.ceil(v / s) * s, y:0.8302 / Math.sqrt(2 * R * Ty / my) * 1000}; }
    function render(){
      var ctx = c.ctx, W = c.W, HH = c.H, ph = W < 400, dk = D.dk(ctx), T = Math.round(tS.value), A = GAS[g1.value], B = g2.value === "none" || g2.value === g1.value ? null : GAS[g2.value], m = M1(), f1 = maxw(m, T), vmp = Math.sqrt(2 * R * T / m), vav = Math.sqrt(8 * R * T / (Math.PI * m)), vq = Math.sqrt(3 * R * T / m), thr = vthr(), i, hal = Q.halo(ctx);
      var P1 = demo.on && st.di === 0, tt = st.t, showC = P1 ? D.clamp((tt - 6.2) / 1.6, 0, 1) : st.mono > 0 ? 0 : 1, mk = P1 ? [tt > 8.4, tt > 9.5, tt > 10.6] : [st.mono <= 0, st.mono <= 0, st.mono <= 0], frA = thr == null ? null : fracAbove(m, T, thr), thB = B && thr != null ? vthr(B.M / 1000) : null, frB = thB == null ? null : fracAbove(B.M / 1000, T, thB), gas = A.n.replace(" (vapeur)", "");
      v0.el.parentNode.style.display = tm.value === "v" ? "" : "none"; ea.el.parentNode.style.display = tm.value === "e" ? "" : "none";
      c.clear(); D.bg(ctx, W, HH, 24);
      var o = {h:ph ? 70 : 76, ss:15.5, chip:gas + " · " + T + " K", cc:D.INK, cs:ph ? 14 : 15};
      if (st.mono > 0){ o.big = "toutes à " + Q.fx(vq, 0) + " m/s"; o.small = ["même vitesse au départ : et après les chocs ?", "et après les chocs ?"]; o.sc = D.INK; }
      else if (P1 && !mk[1]){ o.big = !mk[0] ? "les vitesses se répartissent" : "v_{mp} = " + Q.fx(vmp, 0) + " m/s"; o.bs = mk[0] ? 28 : 24; o.small = !showC ? "chaque choc change la vitesse des deux molécules" : !mk[0] ? ["l'histogramme rejoint la courbe de Maxwell–Boltzmann", "l'histogramme rejoint la courbe théorique"] : "la vitesse la plus probable : le sommet de la courbe"; }
      else if (thr != null){ o.big = pc(frA) + " dépassent " + (tm.value === "e" ? S.fmt(ea.value, 1) + " kJ/mol" : Q.fx(thr, 0) + " m/s"); o.bs = 26; o.bc = D.RED; o.small = demo.on && st.di === 1 ? (T === 300 ? ["peu de molécules très rapides. Et si T double ?", "et si T double ?"] : (T === 600 ? ["T × 2 : bien plus de molécules rapides, v_{moy} = " + Q.fx(vav, 0) + " m/s", "T × 2 : v_{moy} = " + Q.fx(vav, 0) + " m/s"] : ["on chauffe : plus de molécules rapides, v_{moy} = " + Q.fx(vav, 0) + " m/s", "on chauffe : v_{moy} = " + Q.fx(vav, 0) + " m/s"])) : B && tm.value === "e" ? ["même T, même E_{a} : même fraction, quel que soit le gaz", "même fraction, quel que soit le gaz"] : B ? ["pour " + B.n.replace(" (vapeur)", "") + " à la même T : " + pc(frB) + " dépassent " + Q.fx(thr, 0) + " m/s", "pour " + B.n.replace(" (vapeur)", "") + " : " + pc(frB)] : ["seuil : " + (tm.value === "e" ? "E_{a} = " + S.fmt(ea.value, 1) + " kJ/mol, soit v₀ = " : "v₀ = ") + Q.fx(thr, 0) + " m/s · v_{moy} = " + Q.fx(vav, 0) + " m/s", "seuil : v₀ = " + Q.fx(thr, 0) + " m/s"]; }
      else { o.big = "v_{moy} = " + Q.fx(vav, 0) + " m/s"; o.small = B ? B.n.replace(" (vapeur)", "") + " à la même T : v_{moy} = " + Q.fx(Math.sqrt(8 * R * T / (Math.PI * B.M / 1000)), 0) + " m/s" : "v_{mp} = " + Q.fx(vmp, 0) + " · v_{moy} = " + Q.fx(vav, 0) + (P1 && !mk[2] ? "" : " · v_{q} = " + Q.fx(vq, 0)) + " m/s"; }
      Q.head(ctx, W, o);
      var y1 = 20 + o.h, h1 = ph ? 244 : 256, y2 = y1 + h1 + 10, h2 = HH - y2 - 10; D.card(ctx, 10, y1, W - 20, h1); D.card(ctx, 10, y2, W - 20, h2); G.b = [10, y1, W - 20, h1];
      box(ctx, 10, y1, W - 20, h1, thr);
      D.T(ctx, "couleur = vitesse", 24, y1 + h1 - 14, {s:13, w:700, a:"left", c:D.MUT, halo:hal}); D.T(ctx, "↻ tourne la boîte", W - 24, y1 + h1 - 14, {s:12, w:700, a:"right", c:D.MUT, halo:hal});
      /* ---- histogramme et courbe ---- */
      var l = 24 + 34, r = W - 34, t = y2 + 58, b = y2 + h2 - 36, vx = st.vx, yp = st.yp * 1.16; G.g = {l:l, r:r, t:t, b:b, iv:function(px){ return (px - l) / (r - l) * vx; }};
      function X(v){ return l + v / vx * (r - l); } function Y(f){ return b - f / yp * (b - t); }
      D.T(ctx, "f(v)  (10⁻³ s/m)", 24, y2 + 16, {s:13, w:800, a:"left"}); D.T(ctx, "v (m/s)", r, b + 26, {s:13, w:800, a:"right"});
      var sx = nice(vx, ph ? 4 : 6), sy = nice(yp, 4), q; for (q = 0; q <= yp * 1.001; q += sy) if (q){ D.line(ctx, [[l, Y(q)], [r, Y(q)]], D.rgba(D.INK, 0.07), 1); D.T(ctx, S.fmt(q, 2), l - 6, Y(q), {s:12, w:700, a:"right", c:D.MUT}); }
      for (q = 0; q <= vx * 1.0001; q += sx) D.T(ctx, Q.fx(q, 0), X(q), b + 12, {s:12, w:700, c:D.MUT});
      /* classes de 50 m/s, regroupées pour les gaz rapides */
      var grp = Math.max(1, Math.round(vmp / 400)), bw = grp * BW; ctx.save(); ctx.beginPath(); ctx.rect(l, t - 2, r - l, b - t + 2); ctx.clip();
      if (st.w > 0) for (i = 0; i * bw < vx; i++){ var n = 0, j; for (j = 0; j < grp; j++) n += H[i * grp + j] || 0; var dens = n / st.w / bw * 1000, y0 = Y(dens), xa = X(i * bw), xb = X((i + 1) * bw), cl = col((i + 0.5) * bw); if (dens <= 0) continue; D.raw(ctx, function(){ ctx.fillStyle = D.rgba(dk ? D.shade(cl, 0.2) : cl, 0.72); ctx.fillRect(xa + 0.8, y0, xb - xa - 1.6, b - y0); }); }
      function curve(f, u){ var P = []; for (i = 0; i <= 160 * u; i++){ var v = vx * i / 160; P.push([X(v), Y(f(v) * 1000)]); } return P; }
      if (thr != null && thr < vx && st.mono <= 0){ var AR = [[X(thr), b]]; for (i = 0; i <= 80; i++){ var vv = thr + (vx - thr) * i / 80; AR.push([X(vv), Y(f1(vv) * 1000)]); } AR.push([X(vx), b]); ctx.beginPath(); AR.forEach(function(p, z){ if (z) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = dk ? "rgba(255,122,122,.35)" : "rgba(200,55,45,.30)"; ctx.fill(); }
      if (T !== 300 && showC >= 1) D.line(ctx, curve(maxw(m, 300), 1), D.rgba(D.INK, 0.45), 2, [6, 5]);
      if (B) D.line(ctx, curve(maxw(B.M / 1000, T), 1), "#b4650a", 3); if (showC > 0) D.line(ctx, curve(f1, showC), D.INK, 3.2);
      ctx.restore();
      D.line(ctx, [[l, t - 4], [l, b], [r, b]], D.rgba(D.INK, 0.45), 1.4);
      /* trois vitesses : traits verticaux, étiquettes étagées à droite */
      var fz = ph ? 13.5 : 14.5, LB = [[vmp, "v_{mp} = " + Q.fx(vmp, 0), "#7a3fc0"], [vav, "v_{moy} = " + Q.fx(vav, 0), D.BLUE], [vq, "v_{q} = " + Q.fx(vq, 0), D.GREEN]], tight = X(vmp) - 5 - D.tw(ctx, "v_{mp} = " + Q.fx(vmp, 0), fz, 800) < 24, rowY = tight ? [y2 + 36, y2 + 52, y2 + 68] : [y2 + 38, y2 + 38, y2 + 56];
      LB.forEach(function(e, z){ if (!mk[z] || e[0] > vx) return; var px = X(e[0]), left = z === 0 && !tight; D.line(ctx, [[px, b], [px, rowY[z] + (left ? 8 : 0)]], e[2], 2, [5, 4]); D.T(ctx, e[1], left ? px + 2 : px + 6, rowY[z] - (left ? 1 : 0), {s:fz, w:800, a:left ? "right" : "left", c:e[2], halo:hal}); });
      /* noms des courbes */
      if (B){ var nb = B.n.replace(" (vapeur)", ""), xr = r, wb = D.tw(ctx, nb, 15, 800), wg = D.tw(ctx, gas, 15, 800); D.T(ctx, nb, xr, y2 + 16, {s:15, w:800, a:"right", c:"#b4650a"}); D.line(ctx, [[xr - wb - 26, y2 + 16], [xr - wb - 7, y2 + 16]], "#b4650a", 3.4); xr -= wb + 42; D.T(ctx, gas, xr, y2 + 16, {s:15, w:800, a:"right"}); D.line(ctx, [[xr - wg - 26, y2 + 16], [xr - wg - 7, y2 + 16]], D.INK, 3.4); xr -= wg + 42; }
      if (T !== 300 && showC >= 1){ var v3 = Math.sqrt(600 * R / m), kx = T > 300 ? 0.76 : 1.5, x3 = X(v3 * kx) + (T > 300 ? -5 : 6), w3 = D.tw(ctx, "300 K", 13, 800);
        /* nom de la courbe à 300 K : à côté d'elle, sinon dans la légende (deux gaz) ou au-dessus de son sommet */
        if (T > 300 && x3 - w3 < l + 3 && B && xr - 26 - w3 > 34 + D.tw(ctx, "f(v)  (10⁻³ s/m)", 13, 800)){ D.T(ctx, "300 K", xr, y2 + 16, {s:13, w:800, a:"right", c:D.MUT}); D.line(ctx, [[xr - w3 - 25, y2 + 16], [xr - w3 - 6, y2 + 16]], D.rgba(D.INK, 0.45), 2, [6, 5]); }
        else if (T > 300 && x3 - w3 < l + 3) D.T(ctx, "300 K", Math.max(X(v3), l + 4 + w3 / 2), Y(maxw(m, 300)(v3) * 1000) - 11, {s:13, w:800, c:D.MUT, halo:hal});
        else D.T(ctx, "300 K", x3, Y(maxw(m, 300)(v3 * kx) * 1000), {s:13, w:800, a:T > 300 ? "right" : "left", c:D.MUT, halo:hal}); }
      if (thr != null && thr <= vx && st.mono <= 0){ D.line(ctx, [[X(thr), t + 36], [X(thr), b]], D.RED, 2.4); if (thB != null && tm.value === "e" && thB <= vx) D.line(ctx, [[X(thB), t + 36], [X(thB), b]], "#b4650a", 2.4, [7, 4]); D.grip(ctx, X(thr), t + 36, D.RED, 8); var tx = "seuil " + Q.fx(thr, 0) + " m/s", wt = D.tw(ctx, tx, 14, 800), tl = X(thr) + 14 + wt < r, lx = X(thr) + (tl ? 14 : -14), cut = false;
        /* l'étiquette ne se pose jamais sur une courbe : si le seuil est sous le pic, elle va à droite, dans la partie vide */
        for (i = 0; i <= 12; i++){ var vl = G.g.iv(lx + (tl ? 1 : -1) * wt * i / 12); [f1, B ? maxw(B.M / 1000, T) : f1, T !== 300 ? maxw(m, 300) : f1].forEach(function(f){ if (vl > 0 && Y(f(vl) * 1000) < t + 48) cut = true; }); }
        LB.forEach(function(e, z){ if (mk[z] && e[0] <= vx && X(e[0]) > lx - (tl ? 4 : wt + 4) && X(e[0]) < lx + (tl ? wt + 4 : 4)) cut = true; });
        if (cut){ lx = r; tl = false; } D.T(ctx, tx, lx, t + 37, {s:14, w:800, a:tl ? "left" : "right", c:D.RED, halo:hal}); }
      if (st.mono > 0){ /* barre de départ bien plus haute que l'échelle : marque de coupure et valeur vraie */
        var b0 = (Math.floor(vq / bw) + 0.5) * bw, xm = X(b0), hb = (X(bw) - X(0)) / 2 + 5; [0, 6].forEach(function(z){ D.line(ctx, [[xm - hb, t + 27 + z], [xm - hb / 3, t + 20 + z], [xm + hb / 3, t + 27 + z], [xm + hb, t + 20 + z]], "#ffffff", 3); }); D.T(ctx, "f = " + S.fmt(1000 / bw, 0), xm, t - 13, {s:15, w:800, halo:hal}); D.T(ctx, "toutes à " + Q.fx(vq, 0) + " m/s", X(vq) + 18, t + 18, {s:15, w:800, a:"left"}); }
      else if (thr == null && !B && !P1) D.T(ctx, "touche le graphe : seuil", r, y2 + 16, {s:12, w:700, a:"right", c:D.MUT});
      /* lectures */
      ro.set(0, Q.fx(vmp, 0) + " m/s"); ro.set(1, Q.fx(vav, 0) + " m/s"); ro.set(2, Q.fx(vq, 0) + " m/s"); ro.set(3, thr == null ? "choisis un seuil" : pc(frA)); ro.set(4, frB == null ? "—" : pc(frB)); ro.set(5, thr == null ? "—" : Q.fx(thr, 0) + " m/s");
      var ex = ""; if (tm.value === "e") ex = " E<sub>a</sub>/RT = " + S.fmt(ea.value, 1) + "·10³/(8,314 × " + T + ") = " + S.fmt(ea.value * 1000 / (R * T), 2) + " : la fraction de molécules assez énergiques croît très vite quand ce rapport diminue (facteur e<sup>−E<sub>a</sub>/RT</sup>).";
      nt.set("v<sub>moy</sub> = √(8RT/πM) = √(8 × 8,314 × " + T + " / (π × " + S.fmt(A.M / 1000, 6) + ")) = " + Q.fx(vav, 0) + " m/s. " + (thr == null ? "L'aire sous la courbe vaut 1 : la courbe donne la répartition des vitesses, pas le nombre de molécules." : "Fraction de molécules de " + gas + " au-dessus du seuil : <b>" + pc(frA) + "</b>." + (B ? " Pour " + B.n + " : " + pc(frB) + (tm.value === "e" ? ". Même température et même énergie seuil : la fraction est la même quel que soit le gaz (v₀ change, pas ½Mv₀²)." : ".") : "") + ex + (thr > vx ? " Le seuil sort de l'échelle du graphe." : "")), "ok");
    }
    mono(); (function(){ var a = axisT(); st.vx = a.v; st.yp = a.y; })();
    k.draw(render);
    var lp = k.loop(function(){ var dt = rt(), n, i; st.T += dt; if (!st.drag) st.ya += Math.sin(st.T * 0.25) * dt * 0.03;
      if (demo.on){ st.t += dt; var q = SEQ[st.di]; if (q.T2){ var T = D.lerp(q.T, q.T2, D.ease((st.t - 2.4) / 2.4)); T = Math.round(T / 10) * 10; if (T !== tS.value){ tS.set(T); rescale(); } } if (st.t > q.d){ st.di = (st.di + 1) % SEQ.length; begin(); } }
      st.mix = st.mono > 0 ? 0 : (st.mix || 0) + dt;   /* temps écoulé depuis le début des chocs */
      if (st.mono > 0){ st.mono -= dt; if (st.mono <= 0) st.age = 0; }
      st.chg += dt; if (demo.on || st.chg > 0.45){ var a = axisT(), z = 1 - Math.exp(-dt * 5); st.vx = Math.abs(a.v - st.vx) < 2 ? a.v : st.vx + (a.v - st.vx) * z; st.yp = Math.abs(a.y - st.yp) < 0.004 ? a.y : st.yp + (a.y - st.yp) * z; }
      acc = Math.min(acc + dt, 0.1); while (acc >= 1 / 90){ stepSim(PT, 1 / 90, st.mono <= 0); acc -= 1 / 90; smp += 1 / 90; if (smp >= 0.07){ sample(smp); smp = 0; } }
      acc2 = Math.min(acc2 + dt, 0.12); while (acc2 >= 1 / 30){ for (n = 1; n < SETS.length; n++) stepSim(SETS[n], 1 / 30, st.mono <= 0); acc2 -= 1 / 30; }
      render(); });
    lp.play();
  }
});
})();
