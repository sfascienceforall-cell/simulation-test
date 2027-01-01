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
/* Chimie BA1 · L15 · Nomenclature organique et isomérie de constitution — simulations SFA originales */
(function(){
var PI = Math.PI;
/* ---------- petite algèbre 3D ---------- */
function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
function sub(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function mul(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function len(a){ return Math.sqrt(dot(a, a)); }
function nrm(a){ var l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
function dist(a, b){ return len(sub(a, b)); }
function rotZ(v, ang){ var c = Math.cos(ang), s = Math.sin(ang); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]; }

/* ---------- constantes chimiques ---------- */
var BL = {CC1:1.54, CC2:1.34, CC3:1.20, CH:1.09, CO1:1.43, CO2:1.22, OH:0.96, F:1.35, Cl:1.77, Br:1.94, I:2.14};
var MM = {C:12.011, H:1.008, O:15.999, F:18.998, Cl:35.45, Br:79.904, I:126.904};
var COL = {C:"#4a5568", H:"#e8edf3", O:"#d6392f", F:"#6cc24a", Cl:"#2fa84f", Br:"#9a2a1c", I:"#7b3fb0"};
var RAD = {C:0.40, H:0.24, O:0.42, F:0.36, Cl:0.58, Br:0.66, I:0.74};
var STEM = {3:"prop", 4:"but", 5:"pent", 6:"hex", 7:"hept", 8:"oct"};

/* ---------- dessin ---------- */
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
function rot3(p, a, b){
  var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1];
  return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)];
}
function proj3(p, st, sc, cx, cy){
  var r = rot3(p, st.a, st.b), s = 1 / (1 - r[2] * 0.045);
  return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s};
}
function dragView(c, st){
  c.pointer(function(type, p){
    if (type === "down"){ st.lx = p.x; st.ly = p.y; st.drag = true; }
    if (type === "drag" && st.lx != null){ st.a += (p.x - st.lx) * 0.012; st.b = Math.max(-1.45, Math.min(1.45, st.b + (p.y - st.ly) * 0.012)); st.lx = p.x; st.ly = p.y; if (st.onview) st.onview(); }
    if (type === "up"){ st.lx = null; st.drag = false; }
  });
}

/* ---------- gabarits de directions autour d'un atome ---------- */
/* hyb : 3 (tétraédrique), 2 (plan), 1 (linéaire) ; E : directions unitaires des liaisons déjà posées ; ref : direction de référence pour décaler (conformation décalée) */
function slots(hyb, E, ref){
  var i, u, e1, e2, out = [];
  if (hyb === 1) return [mul(E[0], -1)];
  if (hyb === 2){
    if (E.length === 1) return [rotZ(E[0], 2 * PI / 3), rotZ(E[0], -2 * PI / 3)];
    return [nrm(mul(add(E[0], E[1]), -1))];
  }
  if (E.length === 1){
    u = E[0];
    var rp = ref ? sub(ref, mul(u, dot(ref, u))) : null;
    if (!rp || len(rp) < 1e-3){ rp = cross(u, [0, 0, 1]); if (len(rp) < 1e-3) rp = cross(u, [0, 1, 0]); }
    e1 = nrm(rp); e2 = cross(u, e1);
    [PI, PI / 3, -PI / 3].forEach(function(p){
      out.push(add(mul(u, -1 / 3), mul(add(mul(e1, Math.cos(p)), mul(e2, Math.sin(p))), Math.sqrt(8) / 3)));
    });
    return out;
  }
  if (E.length === 2){
    var d = nrm(mul(add(E[0], E[1]), -1)), n = nrm(cross(E[0], E[1]));
    if (n[2] < 0) n = mul(n, -1);
    var h = 54.75 * PI / 180;
    return [add(mul(d, Math.cos(h)), mul(n, Math.sin(h))), add(mul(d, Math.cos(h)), mul(n, -Math.sin(h)))];
  }
  return [nrm(mul(add(add(E[0], E[1]), E[2]), -1))];
}

/* ---------- constructeur de molécule (chaîne principale + groupes) ---------- */
/* spec : {n, unsat:"none|ene|yne", up, suf:"none|ol|al|one|oic", sp, subs:[{t:"CH3|C2H5|F|Cl|Br|I", p}]} */
function build(spec){
  var n = spec.n, i, j, err = null;
  var hyb = [0], ord = [0], pos = [null], lig = [[]];
  for (i = 1; i <= n; i++){ hyb[i] = 3; ord[i] = 1; lig[i] = []; }
  if (spec.unsat === "ene"){ hyb[spec.up] = 2; hyb[spec.up + 1] = 2; ord[spec.up] = 2; }
  if (spec.unsat === "yne"){ hyb[spec.up] = 1; hyb[spec.up + 1] = 1; ord[spec.up] = 3; }
  var sufC = spec.suf === "al" || spec.suf === "oic" ? 1 : spec.sp;
  if (spec.suf === "al" || spec.suf === "oic"){ if (hyb[1] !== 3) err = "Le groupe –CHO ou –COOH ne peut pas être au bout d'une double ou triple liaison."; hyb[1] = 2; lig[1].push({el:"O", o:2}); if (spec.suf === "oic") lig[1].push({el:"O", o:1, h:true}); }
  if (spec.suf === "one"){ if (hyb[sufC] !== 3) err = "Le groupe C=O ne peut pas se placer sur un carbone déjà engagé dans C=C ou C≡C."; hyb[sufC] = 2; lig[sufC].push({el:"O", o:2}); }
  if (spec.suf === "ol"){ if (hyb[sufC] !== 3) err = "Un –OH sur un carbone insaturé (énol) est instable : il se transforme en carbonyle."; lig[sufC].push({el:"O", o:1, h:true}); }
  spec.subs.forEach(function(s, idx){
    var L = s.t === "CH3" ? 1 : s.t === "C2H5" ? 2 : 0;
    if (L && L > Math.min(s.p - 1, n - s.p) && !err) err = "Un groupe " + (L === 1 ? "méthyle" : "éthyle") + " en position " + s.p + " rallongerait la chaîne : la chaîne principale serait plus longue (choisis une autre position).";
    lig[s.p].push({el:s.t, o:1, sub:idx});
  });
  for (i = 1; i <= n && !err; i++){
    var total = hyb[i] === 3 ? 4 : hyb[i] === 2 ? 3 : 2, nb = (i > 1 ? 1 : 0) + (i < n ? 1 : 0), free = total - nb - lig[i].length;
    if (free < 0) err = "Le carbone " + i + " porterait trop de liaisons (valence 4 dépassée).";
    else if (i === 1 && spec.suf === "al" && free < 1) err = "Le carbone du groupe –CHO garde son hydrogène : aucun substituant sur C1.";
    else if (hyb[i] === 1 && i > 1 && i < n && lig[i].length) err = "Un carbone d'une triple liaison interne ne peut rien porter d'autre.";
    lig[i].free = free;
  }
  if (err) return {err:err};
  /* squelette en zigzag dans le plan xy */
  var ang = function(k){ return k <= 1 || k >= n ? 109.5 : (hyb[k] === 3 ? 109.5 : hyb[k] === 2 ? 120 : 180); };
  var h = (n > 2 ? (180 - ang(2)) / 2 : 35) * PI / 180, s = -1, bu = [null], k;
  pos[1] = [0, 0, 0];
  for (k = 1; k < n; k++){
    var L = ord[k] === 1 ? BL.CC1 : ord[k] === 2 ? BL.CC2 : BL.CC3;
    bu[k] = [Math.cos(h), Math.sin(h), 0]; pos[k + 1] = add(pos[k], mul(bu[k], L));
    if (k + 1 < n){ var turn = (180 - ang(k + 1)) * PI / 180; if (turn > 1e-6){ h += s * turn; s = -s; } }
  }
  var atoms = [], bonds = [];
  function A(el, p, ci, tag){ atoms.push({el:el, p:p, ci:ci || 0, tag:tag || ""}); return atoms.length - 1; }
  var cIdx = [0];
  for (i = 1; i <= n; i++) cIdx[i] = A("C", pos[i], i, "main");
  for (i = 1; i < n; i++) bonds.push({a:cIdx[i], b:cIdx[i + 1], o:ord[i]});
  function nearestFarSlot(sl, from){   /* choisit parmi des directions celle qui s'éloigne le plus des atomes déjà posés */
    var best = 0, bd = -1;
    sl.forEach(function(d, ix){
      var q = add(from, mul(d, 1.5)), m = 99;
      atoms.forEach(function(a){ var dd = dist(q, a.p); if (dd > 0.2 && dd < m) m = dd; });
      if (m > bd){ bd = m; best = ix; }
    });
    return best;
  }
  function addH(parent, E, ref, count){
    var sl = slots(3, E, ref);
    for (var q = 0; q < count; q++){ var a = A("H", add(atoms[parent].p, mul(sl[q], BL.CH))); bonds.push({a:parent, b:a, o:1}); }
  }
  function addGroup(parent, dir, t, ref){
    var from = atoms[parent].p;
    if (t === "F" || t === "Cl" || t === "Br" || t === "I"){ var x = A(t, add(from, mul(dir, BL[t]))); bonds.push({a:parent, b:x, o:1}); return; }
    var c1 = A("C", add(from, mul(dir, BL.CC1)), 0, "branch"); bonds.push({a:parent, b:c1, o:1});
    if (t === "CH3"){ addH(c1, [mul(dir, -1)], ref, 3); return; }
    var sl = slots(3, [mul(dir, -1)], ref), b = nearestFarSlot(sl, atoms[c1].p), d2 = sl[b], rest = [];
    sl.forEach(function(d, ix){ if (ix !== b) rest.push(d); });
    var c2 = A("C", add(atoms[c1].p, mul(d2, BL.CC1)), 0, "branch"); bonds.push({a:c1, b:c2, o:1});
    for (var q = 0; q < 2; q++){ var a = A("H", add(atoms[c1].p, mul(rest[q], BL.CH))); bonds.push({a:c1, b:a, o:1}); }
    addH(c2, [mul(d2, -1)], rest[0], 3);
  }
  function addOH(parent, dir){
    var from = atoms[parent].p, o = A("O", add(from, mul(dir, BL.CO1))); bonds.push({a:parent, b:o, o:1});
    var cands = [nrm(cross(dir, [0, 0, 1])), nrm(cross([0, 0, 1], dir))], best = null, bd = -1;
    cands.forEach(function(pp){
      var hv = nrm(add(mul(dir, 0.259), mul(pp, 0.966))), q = add(atoms[o].p, mul(hv, BL.OH)), m = 99;
      atoms.forEach(function(a, ai){ if (ai !== o) { var dd = dist(q, a.p); if (dd < m) m = dd; } });
      if (m > bd){ bd = m; best = q; }
    });
    var hh = A("H", best); bonds.push({a:o, b:hh, o:1});
  }
  var side = 0;
  for (i = 1; i <= n; i++){
    var E = [];
    if (i > 1) E.push(mul(bu[i - 1], -1));
    if (i < n) E.push(bu[i]);
    var ref = null;
    if (E.length === 1){ var nb2 = i === 1 ? 2 : n - 1, nb3 = i === 1 ? 3 : n - 2; if (nb3 >= 1 && nb3 <= n) ref = sub(pos[nb3], pos[nb2]); }
    var sl = slots(hyb[i], E, ref), heavy = lig[i], nh = lig[i].free, order = [];
    if (hyb[i] === 3 && E.length === 2){ if (heavy.length === 1){ order = side % 2 === 0 ? [0, 1] : [1, 0]; side++; } else order = [0, 1]; }
    else order = sl.map(function(_, q){ return q; });
    var qn = 0;
    heavy.forEach(function(g){
      var d = sl[order[qn++]];
      if (g.el === "O" && g.o === 2){ var o2 = A("O", add(atoms[cIdx[i]].p, mul(d, BL.CO2))); bonds.push({a:cIdx[i], b:o2, o:2}); }
      else if (g.el === "O"){ addOH(cIdx[i], d); }
      else addGroup(cIdx[i], d, g.el, E.length ? E[0] : null);
    });
    for (j = 0; j < nh; j++){ var dH = sl[order[qn++]]; var hA = A("H", add(atoms[cIdx[i]].p, mul(dH, BL.CH))); bonds.push({a:cIdx[i], b:hA, o:1}); }
  }
  /* centrage */
  var ctr = [0, 0, 0], nc = 0;
  atoms.forEach(function(a){ if (a.el !== "H"){ ctr = add(ctr, a.p); nc++; } });
  ctr = mul(ctr, 1 / nc);
  var rmax = 0;
  atoms.forEach(function(a){ a.p = sub(a.p, ctr); rmax = Math.max(rmax, len(a.p) + RAD[a.el]); });
  var cnt = {}; atoms.forEach(function(a){ cnt[a.el] = (cnt[a.el] || 0) + 1; });
  return {atoms:atoms, bonds:bonds, rmax:rmax, cnt:cnt, n:n, cIdx:cIdx};
}

/* ---------- formule brute, masse, insaturations ---------- */
function formula(m){
  var order = ["C", "H", "Br", "Cl", "F", "I", "O"], s = "", M = 0;
  order.forEach(function(e){ var q = m.cnt[e]; if (q){ s += e + (q > 1 ? "<sub>" + q + "</sub>" : ""); M += q * MM[e]; } });
  var X = (m.cnt.F || 0) + (m.cnt.Cl || 0) + (m.cnt.Br || 0) + (m.cnt.I || 0);
  return {txt:s, M:M, dbe:(2 * m.cnt.C + 2 - m.cnt.H - X) / 2};
}

/* ---------- nom IUPAC (français) ---------- */
var SUBN = {CH3:["méthyl", "methyl"], C2H5:["éthyl", "ethyl"], F:["fluoro", "fluoro"], Cl:["chloro", "chloro"], Br:["bromo", "bromo"], I:["iodo", "iodo"]};
var MULT = ["", "", "di", "tri", "tétra"];
function cmpList(a, b){ for (var i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) return a[i] - b[i]; return a.length - b.length; }
function iupac(spec){
  var n = spec.n, term = spec.suf === "al" || spec.suf === "oic", dirs = term ? [1] : [1, -1];
  var sufP = term ? 1 : spec.sp;
  function numbering(d){
    var loc = function(p){ return d === 1 ? p : n + 1 - p; };
    var subs = spec.subs.map(function(s){ return {t:s.t, l:loc(s.p), key:SUBN[s.t][1]}; });
    var locs = subs.map(function(s){ return s.l; }).sort(function(a, b){ return a - b; });
    var alpha = subs.slice().sort(function(a, b){ return a.key < b.key ? -1 : a.key > b.key ? 1 : a.l - b.l; }).map(function(s){ return s.l; });
    return {d:d, suf:spec.suf === "none" ? 0 : loc(sufP), un:spec.unsat === "none" ? 0 : (d === 1 ? spec.up : n - spec.up), subs:subs, locs:locs, alpha:alpha};
  }
  var cand = dirs.map(numbering), pick = cand[0], why = "";
  if (cand.length === 2){
    var A = cand[0], B = cand[1], res = 0;
    if (A.suf !== B.suf){ res = A.suf - B.suf; why = "le groupe principal reçoit le plus petit locant (" + Math.min(A.suf, B.suf) + " plutôt que " + Math.max(A.suf, B.suf) + ")"; }
    else if (A.un !== B.un){ res = A.un - B.un; why = "l'insaturation reçoit le plus petit locant (" + Math.min(A.un, B.un) + " plutôt que " + Math.max(A.un, B.un) + ")"; }
    else if (cmpList(A.locs, B.locs) !== 0){ res = cmpList(A.locs, B.locs); why = "le jeu de locants des substituants est le plus petit possible (" + (res < 0 ? A.locs : B.locs).join(",") + " plutôt que " + (res < 0 ? B.locs : A.locs).join(",") + ")"; }
    else if (cmpList(A.alpha, B.alpha) !== 0){ res = cmpList(A.alpha, B.alpha); why = "les locants sont égaux dans les deux sens : le substituant cité en premier par ordre alphabétique reçoit le plus petit locant"; }
    else why = "la molécule est symétrique : les deux sens de numérotation sont équivalents";
    pick = res <= 0 ? A : B;
  } else why = "le groupe –" + (spec.suf === "al" ? "CHO" : "COOH") + " est toujours le carbone 1";
  /* préfixes */
  var groups = {};
  pick.subs.forEach(function(s){ (groups[s.t] = groups[s.t] || []).push(s.l); });
  var pre = Object.keys(groups).sort(function(a, b){ return SUBN[a][1] < SUBN[b][1] ? -1 : 1; }).map(function(t){
    var ls = groups[t].sort(function(a, b){ return a - b; });
    return ls.join(",") + "-" + MULT[ls.length] + SUBN[t][0];
  });
  var stem = STEM[n], u = pick.un, nm;
  var unName = spec.unsat === "ene" ? ["ène", "én"] : ["yne", "yn"];
  var bare = spec.suf === "none" && spec.unsat !== "none" && n === 3 && !pre.length;
  var base;
  if (spec.unsat === "none") base = stem + "an";
  else base = stem + (bare ? "" : "-" + u + "-") + (spec.suf === "none" ? unName[0] : unName[1]);
  if (spec.unsat !== "none" && bare) base = stem + unName[0];
  if (spec.suf === "none") nm = spec.unsat === "none" ? base + "e" : base;
  else if (spec.suf === "al") nm = base + "al";
  else if (spec.suf === "oic") nm = base + "oïque";
  else if (spec.suf === "ol") nm = base + "-" + pick.suf + "-ol";
  else nm = (n === 3 && spec.unsat === "none") ? base + "one" : base + "-" + pick.suf + "-one";
  var prefix = pre.join("-");
  /* « acide » se place avant les préfixes */
  nm = (spec.suf === "oic" ? "acide " : "") + prefix + nm;
  return {name:nm, why:why, pick:pick};
}

/* ---------- rendu 3D commun ---------- */
function drawMol(c, mol, st, o){
  var ctx = c.ctx, W = c.W, H = c.H, items = [], sc = (o.fit || Math.min(W * 0.52, H * 0.52)) / (mol.rmax + 0.3);
  var cx = W * 0.5, cy = o.cy != null ? o.cy : H * 0.5, pr = mol.atoms.map(function(a){ return proj3(a.p, st, sc, cx, cy); });
  var showH = o.showH !== false;
  mol.bonds.forEach(function(b){
    var A = mol.atoms[b.a], B = mol.atoms[b.b]; if (!showH && (A.el === "H" || B.el === "H")) return;
    var p = pr[b.a], q = pr[b.b];
    items.push({z:(p.z + q.z) / 2 - 0.001, f:function(){
      var dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1, ox = -dy / l, oy = dx / l, w = Math.max(2.2, sc * 0.1);
      var col = o.bondCol || "#8693a3", offs = b.o === 1 ? [0] : b.o === 2 ? [-w * 0.9, w * 0.9] : [-w * 1.5, 0, w * 1.5];
      offs.forEach(function(of){
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = b.o === 1 ? w : w * 0.62; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(p.x + ox * of, p.y + oy * of); ctx.lineTo(q.x + ox * of, q.y + oy * of); ctx.stroke(); ctx.restore();
      });
    }});
  });
  mol.atoms.forEach(function(a, i){
    if (!showH && a.el === "H") return;
    var p = pr[i], r = Math.max(a.el === "H" ? 4.2 : 6.5, RAD[a.el] * sc * 0.82 * p.s);
    items.push({z:p.z, f:function(){
      var hex = COL[a.el];
      if (o.hl && a.el === "C") hex = a.tag === "main" ? "#2a6fdb" : "#e08a1e";
      ball(ctx, p.x, p.y, r, hex);
      if (o.num && a.el === "C" && a.ci){
        var lab = o.num(a.ci);
        if (lab) S_text(ctx, lab, p.x, p.y, Math.max(10, r * 1.1));
      }
      if (a.el !== "C" && a.el !== "H" && r > 9) S_text(ctx, a.el === "O" ? "O" : a.el, p.x, p.y, Math.max(9, r * 0.85));
    }});
  });
  items.sort(function(x, y){ return x.z - y.z; });
  items.forEach(function(it){ it.f(); });
  return pr;
}
function S_text(ctx, t, x, y, size){
  ctx.save(); ctx.font = "800 " + Math.round(size) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.lineWidth = 3; ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.strokeText(t, x, y); ctx.fillStyle = "#fff"; ctx.fillText(t, x, y); ctx.restore();
}

/* ====================================================================== */
/* 1. Constructeur de molécule 3D qui la nomme                             */
/* ====================================================================== */
var SUFS = [["none", "Aucune (hydrocarbure)"], ["ol", "Alcool (–OH)"], ["al", "Aldéhyde (–CHO)"], ["one", "Cétone (C=O)"], ["oic", "Acide carboxylique (–COOH)"]];
var SUBS = [["", "—"], ["CH3", "méthyle –CH₃"], ["C2H5", "éthyle –C₂H₅"], ["F", "fluoro –F"], ["Cl", "chloro –Cl"], ["Br", "bromo –Br"], ["I", "iodo –I"]];
SFA.sim({
  id:"uc-L15-constructeur-iupac", ch:"L15", tag:"Nomenclature",
  titre:"Constructeur de molécule 3D qui la nomme en IUPAC",
  resume:"Choisis la chaîne, le groupe caractéristique, l'insaturation et jusqu'à trois substituants : la molécule se construit en 3D et son nom IUPAC se forme, avec la raison de la numérotation.",
  but:"Pas à pas : (1) fixe la longueur de la chaîne principale, (2) choisis le groupe caractéristique et sa position, (3) ajoute une double ou triple liaison, (4) place jusqu'à trois substituants. Les numéros sur les carbones sont ceux de la numérotation IUPAC retenue (ils changent de sens si c'est nécessaire). Lis le nom, la formule brute, la masse molaire et le nombre d'insaturations. Glisse sur la molécule pour la tourner.",
  aRetenir:"Méthode : (1) chaîne principale = la plus longue qui contient le groupe prioritaire ; (2) numérotation : d'abord le plus petit locant pour le groupe principal, ensuite pour les insaturations (C=C, C≡C), puis pour l'ensemble des substituants ; si égalité, le substituant cité en premier par ordre alphabétique a le plus petit locant ; (3) substituants par ordre alphabétique (di-, tri- ne comptent pas) ; (4) suffixes : –ane, –ène, –yne ; –ol, –al, –one, acide –oïque. Ordre de priorité des groupes : acide > aldéhyde > cétone > alcool > C=C > C≡C > halogéno et alkyle (préfixes).",
  piege:"On ne choisit pas le sens de numérotation au hasard : le groupe principal d'abord, même si les substituants reçoivent alors de plus grands locants. Un halogène ou un alkyle n'est jamais un suffixe. Et le « di » de diméthyl ne compte pas dans l'ordre alphabétique : éthyl passe avant diméthyl, qui se classe à « m ».",
  build:function(k, S){
    /* scène haute : la molécule remplit le cadre, son nom s'affiche en grand dessous ; réglages par onglets */
    var c = k.canvas(0, {ratio:0.78}), r0 = c.resize, st = {a:0.2, b:0.35, spin:true, last:"", t:0, nmT:-9, nm:""};
    c.resize = function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; c.ratio = w < 600 ? 1.08 : 0.74; r0(); }; c.resize();
    dragView(c, st); st.onview = function(){ st.spin = false; spinT.set(false); k.redraw(); };
    var presets = [
      ["Isooctane", {n:5, f:"none", p:1, u:"none", up:2, s:[["CH3", 2], ["CH3", 2], ["CH3", 4]]}],
      ["Ac. 3-méthylbutanoïque", {n:4, f:"oic", p:1, u:"none", up:2, s:[["CH3", 3], ["", 3], ["", 3]]}],
      ["Pent-3-én-2-ol", {n:5, f:"ol", p:4, u:"ene", up:2, s:[["", 3], ["", 3], ["", 3]]}],
      ["2-Bromo-3-méthylpentane", {n:5, f:"none", p:1, u:"none", up:2, s:[["Br", 2], ["CH3", 3], ["", 3]]}]
    ];
    var exS = k.select("Exemple tout prêt", [["", "— choisir un exemple —"]].concat(presets.map(function(p, i){ return [String(i), p[0]]; })), "", function(v){
      if (v === "") return;
      var pv = presets[+v][1]; nS.set(pv.n); fS.set(pv.f); pS.set(pv.p); uS.set(pv.u); upS.set(pv.up);
      pv.s.forEach(function(s, i){ sub[i].t.set(s[0]); sub[i].p.set(s[1]); });
      exS.set("");
    });
    var tab = k.seg("Réglages", [["ch", "1 · Chaîne"], ["gr", "2 · Groupe"], ["su", "3 · Substituants"], ["vu", "Affichage"]], "ch");
    var nS = k.slider("Longueur de la chaîne principale", 3, 8, 1, 5, "C");
    var uS = k.select("Insaturation", [["none", "Aucune"], ["ene", "Double liaison C=C"], ["yne", "Triple liaison C≡C"]], "none");
    var upS = k.slider("Position de l'insaturation (1er carbone)", 1, 7, 1, 2, "");
    var fS = k.select("Groupe caractéristique", SUFS, "none");
    var pS = k.slider("Position du groupe (–OH, C=O)", 1, 8, 1, 2, "");
    var sub = [];
    for (var q = 0; q < 3; q++) (function(q){
      var t = k.select("Substituant " + (q + 1), SUBS, q === 0 ? "CH3" : "");
      var p = k.slider("Position du substituant " + (q + 1), 2, 7, 1, q === 0 ? 2 : 3, "");
      sub.push({t:t, p:p});
    })(q);
    var hlT = k.toggle("Chaîne principale en bleu, branches en orange", true);
    var HT = k.toggle("Afficher les hydrogènes", true);
    var spinT = k.toggle("Rotation automatique", true, function(v){ st.spin = v; });
    function box(o){ return (o.el || o).closest ? (o.el || o).closest(".ctl") : null; }
    var TABS = {ch:[nS, uS, upS], gr:[fS, pS], su:[sub[0].t, sub[0].p, sub[1].t, sub[1].p, sub[2].t, sub[2].p], vu:[]};
    /* les bascules n'exposent pas leur élément : on les retrouve dans le DOM (trois dernières .ctl.tg) */
    var tgs = Array.prototype.slice.call(k.ctrl.querySelectorAll(".ctl.tg")).slice(-3);
    var ro = k.readouts(["Nom IUPAC", "Formule brute", "Masse molaire M", "Insaturations"]);
    var nt = k.note("", "ok");
    var cache = {key:"", mol:null};
    var lp = k.loop(function(dt){ st.t += dt; if (st.spin && !st.drag){ st.ts = (st.ts || 0) + dt; st.a = 0.2 + 0.62 * Math.sin(st.ts * 0.5); st.b = 0.33 + 0.12 * Math.sin(st.ts * 0.31); } k.redraw(); });
    lp.play();
    function readSpec(){
      var n = Math.round(nS.value), suf = fS.value, sp = Math.round(pS.value), notes = [];
      if (suf === "al" || suf === "oic"){ sp = 1; }
      else if (suf === "one"){ var s2 = Math.max(2, Math.min(n - 1, sp)); if (s2 !== sp) notes.push("une cétone ne peut pas être terminale : position ramenée à " + s2); sp = s2; }
      else { var s3 = Math.min(n, sp); if (s3 !== sp) notes.push("la position du groupe est limitée à la longueur de la chaîne"); sp = s3; }
      var un = uS.value, up = Math.min(n - 1, Math.round(upS.value));
      if (un !== "none" && (suf === "al" || suf === "oic") && up === 1) { up = 2; notes.push("avec –CHO ou –COOH, l'insaturation commence en C2 au plus tôt"); }
      var subs = [];
      sub.forEach(function(s){ if (s.t.value){ subs.push({t:s.t.value, p:Math.max(1, Math.min(n, Math.round(s.p.value)))}); } });
      return {spec:{n:n, suf:suf, sp:sp, unsat:un, up:up, subs:subs}, notes:notes};
    }
    function fitText(ctx, txt, maxW, size, weight){ var s = size; ctx.font = weight + " " + s + "px Mulish, system-ui, sans-serif"; while (s > 12 && ctx.measureText(txt).width > maxW){ s -= 1; ctx.font = weight + " " + s + "px Mulish, system-ui, sans-serif"; } return s; }
    k.draw(function(){
      var rs = readSpec(), spec = rs.spec, key = JSON.stringify(spec), T = tab.value;
      Object.keys(TABS).forEach(function(tk){ TABS[tk].forEach(function(o){ var b = box(o); if (b) b.style.display = tk === T ? "" : "none"; }); });
      tgs.forEach(function(b){ b.style.display = T === "vu" ? "" : "none"; });
      if (T === "gr") box(pS).style.display = spec.suf === "ol" || spec.suf === "one" ? "" : "none";
      if (T === "ch") box(upS).style.display = spec.unsat === "none" ? "none" : "";
      if (T === "su") sub.forEach(function(s){ box(s.p).style.display = s.t.value ? "" : "none"; });
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480;
      c.clear();
      /* fond : dégradé doux + reflet au sol */
      var bg = ctx.createRadialGradient(W * 0.5, H * 0.38, 10, W * 0.5, H * 0.45, Math.max(W, H) * 0.75);
      bg.addColorStop(0, "#ffffff"); bg.addColorStop(1, "#e6ecf4"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      if (key !== cache.key){ cache.key = key; cache.mol = build(spec); cache.nm = cache.mol.err ? null : iupac(spec); }
      var mol = cache.mol, banH = ph ? 70 : 84, top = 26, area = H - banH - top;
      if (mol.err){
        S.draw.text(c, "Combinaison impossible", W / 2, H / 2 - 12, {size:16, color:"#c0392b", align:"center"});
        ro.set(0, "—"); ro.set(1, "—"); ro.set(2, "—"); ro.set(3, "—");
        nt.set(mol.err, "warn"); return;
      }
      var nm = cache.nm, f = formula(mol);
      if (nm.name !== st.nm){ st.nm = nm.name; st.nmT = st.t; }
      ctx.save(); ctx.fillStyle = "rgba(15,27,45,.07)"; ctx.beginPath(); ctx.ellipse(W / 2, top + area * 0.93, Math.min(W * 0.36, area * 0.6), area * 0.05, 0, 0, 7); ctx.fill(); ctx.restore();
      drawMol(c, mol, st, {showH:HT.value, hl:hlT.value, cy:top + area * 0.5, fit:Math.min(W * 0.5, area * 0.56), num:function(i){ return String(nm.pick.d === 1 ? i : spec.n + 1 - i); }});
      S.draw.text(c, "chaîne principale : " + spec.n + " C (« " + STEM[spec.n] + " »)", 10, 14, {size:11.5, color:"#2c3a4e", align:"left"});
      if (!ph) S.draw.text(c, "glisse pour tourner", W - 10, 14, {size:11, color:"#8a95a3", align:"right"});
      /* bandeau du nom : il « se forme » (glisse et apparaît) à chaque changement */
      var e = Math.min(1, (st.t - st.nmT) / 0.45), ee = 1 - Math.pow(1 - e, 3), by = H - banH - 8;
      ctx.save(); ctx.fillStyle = "rgba(255,255,255,.94)"; ctx.strokeStyle = "#d9e0ea"; ctx.lineWidth = 1; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(10, by, W - 20, banH, 12); else ctx.rect(10, by, W - 20, banH); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#2a6fdb"; ctx.fillRect(10, by + 12, 4, banH - 24);
      ctx.globalAlpha = ee; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#13233a";
      var fsz = fitText(ctx, nm.name, W - 56, ph ? 21 : 27, "800");
      ctx.fillText(nm.name, W / 2, by + banH * 0.4 + (1 - ee) * 10);
      ctx.font = "700 " + (ph ? 12 : 13) + "px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#5f6b7a";
      ctx.fillText(f.txt.replace(/<sub>(\d+)<\/sub>/g, function(m, d){ return d.split("").map(function(x){ return "₀₁₂₃₄₅₆₇₈₉"[+x]; }).join(""); }) + "   ·   M = " + S.fmt(f.M, 2) + " g/mol   ·   " + S.fmt(f.dbe, 0) + " insaturation" + (f.dbe > 1 ? "s" : ""), W / 2, by + banH * 0.78);
      ctx.restore();
      ro.set(0, nm.name); ro.set(1, f.txt); ro.set(2, S.fmt(f.M, 2) + " g/mol"); ro.set(3, S.fmt(f.dbe, 0));
      var msg = "Numérotation " + (nm.pick.d === 1 ? "de gauche à droite" : "de droite à gauche") + " : " + nm.why + ". ";
      if (spec.unsat === "ene" || spec.unsat === "yne") msg += "Les C=C ne précisent pas ici Z/E (voir L16). ";
      nt.set(msg + (rs.notes.length ? "<br>Ajusté : " + rs.notes.join(" ; ") + "." : ""), rs.notes.length ? "warn" : "ok");
    });
  }
});

/* ====================================================================== */
/* 2. Isomères des alcanes en 3D                                           */
/* ====================================================================== */
var ISO = {
  C4H10:{n:2, list:[
    {sp:{n:4, subs:[]}, bp:-0.5},
    {sp:{n:3, subs:[{t:"CH3", p:2}]}, bp:-11.7}]},
  C5H12:{n:3, list:[
    {sp:{n:5, subs:[]}, bp:36.1},
    {sp:{n:4, subs:[{t:"CH3", p:2}]}, bp:27.8},
    {sp:{n:3, subs:[{t:"CH3", p:2}, {t:"CH3", p:2}]}, bp:9.5}]},
  C6H14:{n:5, list:[
    {sp:{n:6, subs:[]}, bp:68.7},
    {sp:{n:5, subs:[{t:"CH3", p:2}]}, bp:60.3},
    {sp:{n:5, subs:[{t:"CH3", p:3}]}, bp:63.3},
    {sp:{n:4, subs:[{t:"CH3", p:2}, {t:"CH3", p:2}]}, bp:49.7},
    {sp:{n:4, subs:[{t:"CH3", p:2}, {t:"CH3", p:3}]}, bp:58.0}]}
};
Object.keys(ISO).forEach(function(f){ ISO[f].list.forEach(function(it){ it.sp.suf = "none"; it.sp.sp = 1; it.sp.unsat = "none"; it.sp.up = 1; it.name = iupac(it.sp).name; it.mol = build(it.sp); }); });
function chainStats(mol){
  var nb = {}, cs = [], i;
  mol.atoms.forEach(function(a, ix){ if (a.el === "C"){ nb[ix] = 0; cs.push(ix); } });
  mol.bonds.forEach(function(b){ if (mol.atoms[b.a].el === "C" && mol.atoms[b.b].el === "C"){ nb[b.a]++; nb[b.b]++; } });
  var cl = [0, 0, 0, 0, 0]; cs.forEach(function(ix){ cl[nb[ix]]++; });
  var cm = [0, 0, 0]; cs.forEach(function(ix){ cm = add(cm, mol.atoms[ix].p); }); cm = mul(cm, 1 / cs.length);
  var rg = Math.sqrt(cs.reduce(function(s, ix){ var d = sub(mol.atoms[ix].p, cm); return s + dot(d, d); }, 0) / cs.length);
  return {prim:cl[1], sec:cl[2], ter:cl[3], qua:cl[4], rg:rg};
}
/* <v8 uc-L15-isomeres-alcanes-3d> */
(function(){
var D = SFA.LX8;
/* retouche du 01/01/2027, style 1 « labo épuré clair » : les molécules 3D que l'on tourne sont gardées, en plus grand ; un carbone se déplace d'un isomère à l'autre et la température d'ébullition se range dans l'échelle du bas */
var H = 620, ROU = "#c8372d", BLE = "#2a6fdb", ORA = "#e08a1e", VDW = {C:1.62, H:1.12};
SFA.sim({
  id:"uc-L15-isomeres-alcanes-3d", ch:"L15", tag:"Isomérie de constitution",
  titre:"Isomères de C₄H₁₀, C₅H₁₂ et C₆H₁₄ en 3D",
  resume:"Une formule brute, plusieurs molécules : tourne chaque isomère de constitution, lis son nom et vois comment la ramification fait baisser la température d'ébullition.",
  but:"Choisis une formule brute, puis un isomère dans la liste du bas : un carbone se détache et se raccroche ailleurs, avec les mêmes atomes. Glisse sur la molécule pour la tourner (chaîne principale numérotée en bleu, branches en orange, surface de contact en clair). Compare le type de carbones (primaire, secondaire, tertiaire, quaternaire), la compacité (rayon de giration) et la température d'ébullition.",
  aRetenir:"Des isomères de constitution ont la même formule brute mais un enchaînement d'atomes différent. C₄H₁₀ : 2 isomères, C₅H₁₂ : 3, C₆H₁₄ : 5, C₇H₁₆ : 9, C₈H₁₈ : 18. À même nombre de carbones, la ramification rend la molécule plus compacte, diminue sa surface de contact et donc les forces de London : la température d'ébullition baisse (hexane 69 °C, 2,2-diméthylbutane 50 °C).",
  piege:"Deux dessins différents peuvent représenter la même molécule (rotations autour des liaisons simples) : on compare l'enchaînement des atomes, pas la forme du dessin. Et la chaîne principale est toujours la plus longue, même si elle est tracée en « coude » : suis les carbones sans lever le doigt.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.5, T0 = 0, ts = 0, G = {lig:[]}, MEM = {}, st = {a:0.35, b:0.28, base:0.35, prise:null, bouge:false}, vu = [1, 1, 1, 1, 1], F = "C6H14", A = 0, B = 0, u = 1, VU = 1;
    var fS = k.seg("Formule brute", [["C4H10", "C₄H₁₀"], ["C5H12", "C₅H₁₂"], ["C6H14", "C₆H₁₄"]], "C6H14", function(v){ if (v === F) return; stop(); F = v; A = B = 0; u = 1; VU = 0; liste(); });
    var iS = k.select("Isomère", ISO.C6H14.list.map(function(x, i){ return [String(i), x.name]; }), "0", function(v){ va(+v); });
    var HT = k.toggle("Afficher les hydrogènes", true), rT = k.toggle("Rotation automatique", true, function(){ ts = 0; st.base = st.a; });
    var demo = D.demo(k, function(){ F = "C6H14"; fS.set("C6H14"); liste(); HT.set(true); rT.set(true); st.base = 0.35; st.b = 0.28; ts = 0; drive(0); }), ro = k.readouts(["Nom IUPAC", "Isomères de cette formule", "Carbones I / II / III / IV", "Rayon de giration", "Éb (1 atm)"]), nt = D.note(k);
    function L(){ return ISO[F].list; }
    function liste(){ iS.el.innerHTML = ""; L().forEach(function(x, i){ var o = document.createElement("option"); o.value = String(i); o.textContent = x.name; iS.el.appendChild(o); }); iS.el.value = "0"; }
    function stop(){ if (!demo.on) return; demo.stop(); vu = [1, 1, 1, 1, 1]; A = B; u = 1; VU = 1; iS.el.value = String(B); }
    function va(i){ stop(); if (i === B) return; A = B; B = i; u = 0; iS.el.value = String(i); }
    /* ---- démo : du plus étiré au plus ramassé ; un titre ne vient qu'une fois la molécule en place ---- */
    var ORD = [0, 2, 1, 4, 3], DEB = [0, 7.6, 11.4, 15.2, 19];
    function drive(t){ var i = 0, j; for (j = 1; j < 5; j++) if (t >= DEB[j] - 1.3) i = j; u = i ? D.u(t, DEB[i] - 1.3, DEB[i] - 0.1) : 1; A = i ? ORD[i - 1] : 0; B = ORD[i]; if (t > TF - 1.2){ A = 3; B = 0; u = D.u(t, TF - 1.2, TF - 0.1); } vu = [0, 0, 0, 0, 0]; if (t >= 3.3) vu[0] = 1; for (j = 1; j < 5; j++) if (t >= DEB[j]) vu[ORD[j]] = 1; VU = 1; if (iS.el.value !== String(B)) iS.el.value = String(B); }
    function T_(i){ return D.fx(ISO.C6H14.list[i].bp, 1) + " °C"; }
    var TI = [[0, "C₆H₁₄ : une seule molécule ?", ""], [3.3, [["Hexane : "], ["bout à " + T_(0), ROU]], "six carbones à la file"], [7.6, [["3-méthylpentane : "], [T_(2), ROU]], "mêmes atomes, un carbone déplacé"], [11.4, [["2-méthylpentane : "], [T_(1), ROU]], "la branche passe sur le carbone 2"],
      [15.2, [["2,3-diméthylbutane : "], [T_(4), ROU]], "deux branches"], [19, [["2,2-diméthylbutane : "], [T_(3), ROU]], "ramassée en boule : peu de contact"], [23.2, [["Non : "], ["5 isomères", ROU]], ["plus c'est ramifié, plus la température d'ébullition baisse", "plus c'est ramifié, plus ça bout bas"]]];
    c.pointer(function(type, q){ var p = V.pt(q), li = -1; G.lig.forEach(function(r, i){ if (D.inBox(r, p)) li = i; }); if (type === "move"){ c.cv.style.cursor = li >= 0 ? "pointer" : p.y > 86 && p.y < G.yc ? "grab" : "default"; return; }
      if (type === "down"){ if (li >= 0){ va(li); k.redraw(); return; } if (p.y < G.yc){ st.prise = p; c.cv.style.cursor = "grabbing"; } return; }
      if (type === "drag" && st.prise){ st.a += (p.x - st.prise.x) * 0.012; st.b = D.clamp(st.b + (p.y - st.prise.y) * 0.012, -1.4, 1.4); st.base = st.a; ts = 0; st.prise = p; st.bouge = true; k.redraw(); } if (type === "up") st.prise = null; });
    /* correspondance entre les atomes de deux isomères : même chaîne, puis les plus proches ; liaisons communes, rompues, formées */
    function paire(i, j){ var cle = F + i + "-" + j; if (MEM[cle]) return MEM[cle]; var a = L()[i].mol, b = L()[j].mol, map = [], pris = {}, na = a.cIdx.length - 1, nb = b.cIdx.length - 1, m; for (m = 1; m <= Math.min(na, nb); m++){ map[a.cIdx[m]] = b.cIdx[m]; pris[b.cIdx[m]] = 1; }
      ["C", "H"].forEach(function(e){ var P = []; a.atoms.forEach(function(x, s){ if (x.el === e && map[s] == null) b.atoms.forEach(function(y, t){ if (y.el === e && !pris[t]) P.push([dist(x.p, y.p), s, t]); }); }); P.sort(function(x, y){ return x[0] - y[0]; }); P.forEach(function(x){ if (map[x[1]] == null && !pris[x[2]]){ map[x[1]] = x[2]; pris[x[2]] = 1; } }); });
      var SB = {}, inv = [], R = []; map.forEach(function(t, s){ inv[t] = s; }); b.bonds.forEach(function(z){ SB[Math.min(inv[z.a], inv[z.b]) + "_" + Math.max(inv[z.a], inv[z.b])] = 1; }); a.bonds.forEach(function(z){ var n = Math.min(z.a, z.b) + "_" + Math.max(z.a, z.b); R.push([z.a, z.b, SB[n] ? 0 : -1]); delete SB[n]; }); Object.keys(SB).forEach(function(n){ n = n.split("_"); R.push([+n[0], +n[1], 1]); });
      return (MEM[cle] = {a:a, b:b, map:map, R:R}); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), LI = L(), it = LI[B], M = paire(A, B), v = D.ease(u), yc = G.yc = 420, sb = chainStats(it.mol), s0 = chainStats(LI[0].mol), pose = u >= 1;
      /* bandeau */
      D.card(ctx, 10, 10, W - 20, 72); var gt = on ? h[1] : [[it.name.charAt(0).toUpperCase() + it.name.slice(1) + " : "], [D.fx(it.bp, 1) + " °C", ROU]], pt = on ? h[2] : B ? "plus ramassée que " + (F === "C6H14" ? "l'hexane" : F === "C5H12" ? "le pentane" : "le butane") : "la plus étirée : le plus de contact"; if (typeof gt === "string") gt = [[gt]]; var s = mob ? 23 : 27; while (s > 14 && D.segW(ctx, gt, s) > W - 46) s -= 0.5;
      ctx.save(); ctx.globalAlpha *= on ? D.u(t, h[0], h[0] + 0.3) * (pose ? 1 : 1 - 0.75 * D.u(u, 0, 0.25)) : pose ? 1 : 0.3; D.seg(ctx, gt, 24, pt ? 37.5 : 46, s, "left"); if (pt) D.fit(ctx, pt, 24, 65, W - 46, {s:mob ? 14 : 15.5, a:"left", c:D.MUT}); ctx.restore();
      /* ---- molécule : même échelle pour tous les isomères d'une formule, pour que la compacité se voie ---- */
      var ref = LI[0].mol.rmax, sh = HT.value, sc = Math.min((W - 22) / 2 / (ref * 0.93 + 0.75), (mob ? 156 : 141) / (ref * 0.275 + 2.22)) * (0.3 + 0.7 * D.ease(VU)), cx = W / 2, cy = 242, rl = mob ? 0.50 : 0.36, cr = Math.cos(rl), sr = Math.sin(rl);
      var P = M.map.map(function(j, i){ var a = M.a.atoms[i], b = M.b.atoms[j], el = a.el, q = [0, 1, 2].map(function(m){ return D.lerp(a.p[m], b.p[m], v); }), ma = a.tag === "main", mb = b.tag === "main"; if (v > 0 && v < 1 && ma !== mb) q[1] += 1.1 * Math.sin(Math.PI * v); var r = rot3([q[0] * cr - q[1] * sr, q[0] * sr + q[1] * cr, q[2]], st.a, st.b), f = 1 / (1 - r[2] * 0.045); return {el:el, x:cx + r[0] * sc * f, y:cy - r[1] * sc * f, z:r[2], f:f, co:el === "C" ? D.mix(ma ? BLE : ORA, mb ? BLE : ORA, v) : "#e8edf3", n:v < 0.5 ? (ma ? a.ci : 0) : (mb ? b.ci : 0), bo:Math.abs(v - 0.5) < 0.5 && ma !== mb}; });
      D.raw(ctx, function(){ /* ombre au sol puis surface de contact (silhouette de Van der Waals) */
        ctx.save(); ctx.globalAlpha = dk ? 0.35 : 0.16; ctx.fillStyle = dk ? "#000814" : "#1c3454"; P.forEach(function(p){ if (p.el !== "C") return; ctx.beginPath(); ctx.ellipse(p.x, 388 + p.z * 2.2, sc * 1.05, sc * 0.20, 0, 0, 6.2832); ctx.globalAlpha = dk ? 0.14 : 0.05; ctx.fill(); }); ctx.restore();
        [[2.2, dk ? "#3b64a0" : "#a9c5e6"], [0, dk ? "#172c4c" : "#dce9f8"]].forEach(function(z){ P.forEach(function(p){ D.disc(ctx, p.x, p.y, VDW[p.el] * sc * p.f + z[0], z[1]); }); });
        var I = []; M.R.forEach(function(b){ var p = P[b[0]], q = P[b[1]], al = b[2] === 0 ? 1 : b[2] < 0 ? 1 - D.u(v, 0.02, 0.35) : D.u(v, 0.65, 0.98); if (al < 0.02 || (!sh && (p.el === "H" || q.el === "H"))) return; var dz = q.z - p.z, dl = Math.hypot((q.x - p.x) / sc, (q.y - p.y) / sc, dz) || 1, fx = (q.x - p.x) / dl, fy = (q.y - p.y) / dl, ra = (p.el === "H" ? 0.235 : 0.40) * 0.86 * p.f, rb = (q.el === "H" ? 0.235 : 0.40) * 0.86 * q.f; p = {x:p.x + fx * ra, y:p.y + fy * ra, z:p.z, el:p.el}; q = {x:q.x - fx * rb, y:q.y - fy * rb, z:q.z, el:q.el}; I.push([(p.z + q.z) / 2 - 0.01, function(){ var w = Math.max(3, sc * (p.el === "H" || q.el === "H" ? 0.13 : 0.18)); ctx.save(); ctx.globalAlpha = al; D.line(ctx, [[p.x, p.y], [q.x, q.y]], dk ? "#566780" : "#6f7d8f", w); D.line(ctx, [[p.x - w * 0.14, p.y - w * 0.16], [q.x - w * 0.14, q.y - w * 0.16]], dk ? "#a9b9cf" : "#c9d2dd", w * 0.36); ctx.restore(); }]); });
        P.forEach(function(p){ if (p.el === "H" && !sh) return; I.push([p.z, function(){ var r = (p.el === "H" ? 0.235 : 0.40) * sc * p.f; if (p.bo){ D.disc(ctx, p.x, p.y, r + 5, "rgba(224,138,30,.35)"); } ball(ctx, p.x, p.y, r, p.co); if (p.el === "C" && p.n && r > 9) S_text(ctx, String(p.n), p.x, p.y, Math.max(12, r * 0.95)); }]); });
        I.sort(function(x, y){ return x[0] - y[0]; }).forEach(function(x){ x[1](); }); });
      /* légende de la scène */
      var lg = mob ? [["chaîne", BLE], ["branche", ORA], ["surface de contact", dk ? "#3b64a0" : "#a9c5e6"]] : [["chaîne principale", BLE], ["branche", ORA], ["surface de contact", dk ? "#3b64a0" : "#a9c5e6"]], lw = lg.reduce(function(a, z){ return a + 30 + D.tw(ctx, z[0], 13.5, 700); }, -14), x = (W - lw) / 2; lg.forEach(function(z){ D.raw(ctx, function(){ D.disc(ctx, x + 6, 405, 6, z[1]); }); x += 16; x += D.T(ctx, z[0], x, 405.5, {s:13.5, c:D.MUT, a:"left"}) + 14; });
      if (!SFA.studio && !st.bouge) D.T(ctx, "glisse pour tourner", 20, 121, {s:13, c:D.MUT, a:"left"}); D.T(ctx, fS.value === "C6H14" ? "C₆H₁₄" : fS.value === "C5H12" ? "C₅H₁₂" : "C₄H₁₀", 20, 101, {s:19, w:800, a:"left"});
      /* ---- échelle des températures d'ébullition ---- */
      var n = LI.length, ye = yc + 2, hh = H - ye - 10; D.card(ctx, 10, ye, W - 20, hh); var bp = LI.map(function(x){ return x.bp; }), lo = Math.floor((Math.min.apply(null, bp) - 6) / 10) * 10, hi = Math.ceil((Math.max.apply(null, bp) + 4) / 10) * 10, gL = mob ? 195 : 226, gR = W - (mob ? 82 : 92), y0 = ye + 12, rh = (hh - 42) / n, rm = Math.min(rh, 40), yy = function(j){ return y0 + rh * (j + 0.5); }, X = function(v){ return gL + (v - lo) / (hi - lo) * (gR - gL); }, rang = LI.map(function(x, i){ return i; }).sort(function(a, b){ return LI[b].bp - LI[a].bp; });
      D.raw(ctx, function(){ for (var z = lo; z <= hi; z += 10){ D.line(ctx, [[X(z), y0], [X(z), y0 + rh * n]], dk ? "#2b3b55" : "#e6ebf1", 1); } }); for (var z = lo; z <= hi; z += mob || hi - lo > 40 ? 20 : 10) D.T(ctx, D.fx(z, 0), X(z), y0 + rh * n + 13, {s:13, c:D.MUT}); D.T(ctx, mob ? "ébullition (°C)" : "température d'ébullition (°C)", 24, y0 + rh * n + 13, {s:13, c:D.MUT, a:"left"});
      G.lig = []; rang.forEach(function(i, j){ var x = LI[i], y = yy(j), sel = i === (u < 0.5 ? A : B), ok = vu[i]; G.lig[i] = [12, y - rh / 2, W - 12, y + rh / 2]; if (!ok && !sel) return;
        if (sel) D.raw(ctx, function(){ D.rr(ctx, 15, y - rm / 2 + 1, W - 30, rm - 2, 8); ctx.fillStyle = dk ? "#22385c" : "#e9f1fc"; ctx.fill(); });
        /* squelette miniature */
        D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= ok || sel ? 1 : 0.3; var me = x.mol, k0 = mob ? 4.6 : 5.6, ox = mob ? 37 : 44; me.bonds.forEach(function(b){ var a = me.atoms[b.a], d = me.atoms[b.b]; if (a.el !== "C" || d.el !== "C") return; var br = a.tag !== "main" || d.tag !== "main"; function pj(q){ return [ox + (q[0] + q[2] * 0.35) * k0, y - (q[1] - q[2] * 0.30) * k0]; } D.line(ctx, [pj(a.p), pj(d.p)], br ? ORA : dk ? "#7db2ff" : BLE, 2.4); }); ctx.restore(); });
        D.T(ctx, ok ? x.name : "?", mob ? 62 : 76, y, {s:mob ? 12.6 : 14.5, w:sel ? 800 : 600, a:"left", c:ok ? D.INK : D.MUT}); if (!ok) return; D.raw(ctx, function(){ D.line(ctx, [[gL, y], [X(x.bp), y]], dk ? "#39506f" : "#c9d6e6", 3); }); D.disc(ctx, X(x.bp), y, sel ? 7 : 5, sel ? ROU : "#7f93ad"); D.T(ctx, D.fx(x.bp, 1) + " °C", W - 22, y, {s:mob ? 13.5 : 14.5, w:sel ? 800 : 600, a:"right", c:sel ? ROU : D.INK}); });
      V.end();
      var dit = !on || t >= 3.3; ro.set(0, dit ? it.name : "?"); ro.set(1, !on || t >= 23.2 ? ISO[F].n + " isomères" : "?"); ro.set(2, sb.prim + " / " + sb.sec + " / " + sb.ter + " / " + sb.qua); ro.set(3, D.fx(sb.rg, 2) + " Å"); ro.set(4, dit ? D.fx(it.bp, 1) + " °C" : "?");
      nt((!dit ? "Six carbones et quatorze hydrogènes : y a-t-il une seule façon de les attacher ?" : B === 0 ? "Isomère non ramifié : la molécule la plus étirée (rayon de giration le plus grand) a le plus de contacts de London, donc la température d'ébullition la plus élevée." : "Ramifiée, donc plus compacte : rayon de giration " + D.fx(sb.rg, 2) + " Å, contre " + D.fx(s0.rg, 2) + " Å pour l'isomère linéaire. Moins de surface de contact, forces de London plus faibles : elle bout " + D.fx(LI[0].bp - it.bp, 1) + " °C plus bas.") + " <i>Conformère étiré (anti) : le rayon de giration est un indicateur, pas une mesure exacte.</i>", "ok"); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (rT.value && !st.prise){ ts += dt; st.a = st.base + 0.62 * Math.sin(ts * 0.55); } if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { if (u < 1) u = Math.min(1, u + dt / 1.1); if (VU < 1) VU = Math.min(1, VU + dt / 0.5); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 uc-L15-isomeres-alcanes-3d> */
})();
