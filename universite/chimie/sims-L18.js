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
/* Chimie BA1 · L18 · Dérivés halogénés : substitutions et éliminations — simulations SFA originales */
(function(){
var PI = Math.PI, DEG = PI / 180, RT = 8.314 * 298.15 / 1000;   /* RT en kJ/mol à 298,15 K (R = 8,314 J·mol⁻¹·K⁻¹) */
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
  var r = rot3(p, st.a, st.b), s = 1 / (1 - r[2] * 0.04);
  return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s};
}
function dragView(c, st){
  c.pointer(function(type, p){
    if (type === "down"){ st.lx = p.x; st.ly = p.y; }
    if (type === "drag" && st.lx != null){ st.a += (p.x - st.lx) * 0.012; st.b = Math.max(-1.45, Math.min(1.45, st.b + (p.y - st.ly) * 0.012)); st.lx = p.x; st.ly = p.y; if (st.onview) st.onview(); }
    if (type === "up"){ st.lx = null; }
  });
}
function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function unit(a){ var l = Math.sqrt(dot(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
function ease(t){ t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
function plotAxes(S, c, o){
  var ctx = c.ctx, L = o.l || 44, ax = {L:L, R:c.W - (o.r || 14), T:o.t || 22, B:c.H - (o.b || 28)};
  ax.X = function(x){ return ax.L + (x - o.x0) / (o.x1 - o.x0) * (ax.R - ax.L); };
  ax.Y = function(y){ return ax.B - (y - o.y0) / (o.y1 - o.y0) * (ax.B - ax.T); };
  ctx.save(); ctx.font = "600 11px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#5f6b7a"; ctx.strokeStyle = "#edf0f4"; ctx.lineWidth = 1;
  ctx.textAlign = "right"; ctx.textBaseline = "middle";
  for (var gy = Math.ceil(o.y0 / o.sy) * o.sy; gy <= o.y1 + 1e-9; gy += o.sy){ ctx.beginPath(); ctx.moveTo(ax.L, ax.Y(gy)); ctx.lineTo(ax.R, ax.Y(gy)); ctx.stroke(); ctx.fillText(S.fmt(gy, 0), ax.L - 6, ax.Y(gy)); }
  ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ax.L, ax.T); ctx.lineTo(ax.L, ax.B); ctx.lineTo(ax.R, ax.B); ctx.stroke(); ctx.restore();
  if (o.yl) S.draw.text(c, o.yl, ax.L, 9, {size:11.5, color:"#2c3a4e", align:"left"});
  if (o.xl) S.draw.text(c, o.xl, ax.R, ax.B + 17, {size:11.5, color:"#2c3a4e", align:"right"});
  return ax;
}

/* ---------- groupes, halogènes, nucléophiles ---------- */
var GR = {
  H:{lab:"H", r:0.36, col:"#e8edf3", L:1.09, txt:"#2c3a4e"},
  CH3:{lab:"CH₃", r:0.62, col:"#59657a", L:1.54},
  C2H5:{lab:"C₂H₅", r:0.74, col:"#4a5568", L:1.54},
  C3H7:{lab:"C₃H₇", r:0.84, col:"#3c4658", L:1.54},
  Ph:{lab:"Ph", r:0.86, col:"#7a5aa6", L:1.51}
};
var LGS = {Cl:{n:"Cl", L:1.77, r:0.78, col:"#2fa84f", adj:10}, Br:{n:"Br", L:1.94, r:0.86, col:"#9a2a1c", adj:0}, I:{n:"I", L:2.14, r:0.96, col:"#7b3fb0", adj:-8}};
var NUS = {OH:{n:"HO⁻", lab:"HO", L:1.43, r:0.66, col:"#d6392f", adj:0}, CN:{n:"NC⁻", lab:"NC", L:1.47, r:0.68, col:"#3b6ec2", adj:-5}, I:{n:"I⁻", lab:"I", L:2.14, r:0.96, col:"#7b3fb0", adj:-6}};
/* configuration CIP : le groupe partant X et le nucléophile Nu sont de rang 1 (halogène, O, ou C(N,N,N) > alkyle) */
function det3(a, b, c){ return dot(a, cross(b, c)); }
function descriptor(v1, v2, v3){ var d = det3(unit(v1), unit(v2), unit(v3)); if (Math.abs(d) < 0.12) return ""; return d < 0 ? "R" : "S"; }

function drawScene(c, st, sc, atoms, bonds, extra){
  var ctx = c.ctx, cx = c.W * (extra && extra.cx != null ? extra.cx : 0.5), cy = c.H * 0.5, items = [];
  var pr = atoms.map(function(a){ return a ? proj3(a.p, st, sc, cx, cy) : null; });
  if (extra && extra.poly){
    var pp = extra.poly.map(function(i){ return pr[i]; }), zc = (pp[0].z + pp[1].z + pp[2].z) / 3;
    items.push({z:zc - 0.01, f:function(){ ctx.save(); ctx.fillStyle = extra.polyCol || "rgba(42,111,219,.14)"; ctx.strokeStyle = extra.polyEdge || "rgba(42,111,219,.55)"; ctx.lineWidth = 1.3; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(pp[0].x, pp[0].y); ctx.lineTo(pp[1].x, pp[1].y); ctx.lineTo(pp[2].x, pp[2].y); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }});
  }
  if (extra && extra.lobes){
    extra.lobes.forEach(function(lb){
      var q = proj3(lb.p, st, sc, cx, cy), ax = proj3([lb.p[0] + 1, lb.p[1], lb.p[2]], st, sc, cx, cy), ang = Math.atan2(ax.y - q.y, ax.x - q.x), L = Math.hypot(ax.x - q.x, ax.y - q.y);
      items.push({z:q.z, f:function(){
        ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(ang); ctx.globalAlpha = lb.alpha;
        var rx = Math.max(6, 0.95 * L * 1.0), ry = 0.62 * sc * q.s;
        var g = ctx.createRadialGradient(0, 0, 1, 0, 0, Math.max(rx, ry)); g.addColorStop(0, lb.col); g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 7); ctx.fill();
        ctx.restore();
      }});
    });
  }
  bonds.forEach(function(b){
    var p = pr[b.a], q = pr[b.b]; if (!p || !q || b.alpha <= 0.01) return;
    items.push({z:(p.z + q.z) / 2 - 0.001, f:function(){
      ctx.save(); ctx.globalAlpha = b.alpha; ctx.strokeStyle = b.col || "#7d8a9b"; ctx.lineCap = "round";
      ctx.lineWidth = Math.max(2.5, sc * 0.11) * (b.thin ? 0.7 : 1);
      if (b.dash) ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); ctx.restore();
    }});
  });
  atoms.forEach(function(a, i){
    if (!a || a.alpha <= 0.01) return;
    var p = pr[i], r = Math.max(5, a.r * sc * 0.74 * p.s);
    items.push({z:p.z, f:function(){
      ball(ctx, p.x, p.y, r, a.col, a.alpha);
      if (a.lab){
        ctx.save(); ctx.globalAlpha = a.alpha; ctx.font = "800 " + Math.round(Math.max(9, Math.min(15, r * 0.86))) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        if (!a.dark){ ctx.lineWidth = 3; ctx.strokeStyle = "rgba(15,27,45,.5)"; ctx.strokeText(a.lab, p.x, p.y); ctx.fillStyle = "#fff"; }
        else ctx.fillStyle = "#2c3a4e";
        ctx.fillText(a.lab, p.x, p.y); ctx.restore();
      }
      if (a.tag){ ctx.save(); ctx.globalAlpha = a.alpha; ctx.font = "800 11.5px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = a.tagCol || "#2c3a4e"; ctx.fillText(a.tag, p.x, p.y - r - 7); ctx.restore(); }
    }});
  });
  items.sort(function(x, y){ return x.z - y.z; });
  items.forEach(function(it){ it.f(); });
  return pr;
}
/* position des trois groupes R autour de l'axe x : angle polaire th (depuis +x), azimuts az */
function rPos(th, az, L){ return [Math.cos(th) * L, Math.sin(th) * L * Math.cos(az), Math.sin(th) * L * Math.sin(az)]; }
function viewPreset(st, v){ if (v === "cote"){ st.a = 0.0; st.b = 0.2; } else if (v === "oblique"){ st.a = 0.42; st.b = 0.22; } else { st.a = 1.25; st.b = 0.2; } }

/* ====================================================================== */
/* 1. SN2 : inversion de Walden en 3D (le parapluie)                       */
/* ====================================================================== */
var SUB2 = {
  met:{n:"CH₃–X (méthyle)", R:["H", "H", "H"], Ea:74, chir:false, cls:"méthyle"},
  prim:{n:"CH₃CH₂–X (primaire)", R:["H", "H", "CH3"], Ea:82, chir:false, cls:"primaire"},
  sec:{n:"2-halogénobutane (secondaire, chiral)", R:["H", "CH3", "C2H5"], Ea:91, chir:true, cls:"secondaire"},
  ter:{n:"(CH₃)₃C–X (tertiaire)", R:["CH3", "CH3", "CH3"], Ea:110, chir:false, cls:"tertiaire"}
};
function sn2Geom(xi, sub, lg, nu, mirror){
  /* distance C–X(ξ) et C–Nu(ξ) : liaisons partielles de part et d'autre de l'état de transition */
  function d(t, L){ t = Math.max(0, Math.min(1, t)); return t <= 0.5 ? L * (1 + 0.32 * Math.pow(t / 0.5, 2)) : L * 1.32 + Math.pow((t - 0.5) / 0.5, 1.6) * 3.4; }
  var dLG = d(xi, lg.L), dNu = d(1 - xi, nu.L);
  var th = (109.5 - 39 * xi) * DEG, azs = mirror ? [0, 240 * DEG, 120 * DEG] : [0, 120 * DEG, 240 * DEG];
  var R = sub.R.map(function(g, i){ return rPos(th, azs[i] + 1.5708, GR[g].L); });
  return {dLG:dLG, dNu:dNu, R:R, th:th};
}
SFA.sim({
  id:"uc-L18-sn2-walden", ch:"L18", tag:"Substitution",
  titre:"SN2 en 3D : l'inversion de Walden (le parapluie)",
  resume:"Le nucléophile attaque par l'arrière, les trois groupes se retournent comme un parapluie par grand vent : suis l'état de transition, la configuration R/S et le profil d'énergie.",
  but:"Fais glisser « avancement » (ou lance l'animation) : le nucléophile se rapproche du côté opposé au groupe partant, le carbone passe par un état de transition plan à cinq voisins (Nu···C···X alignés), puis les trois groupes restants basculent de l'autre côté. Avec le 2-halogénobutane (chiral), la configuration passe de R à S. Change le substrat, le groupe partant et le nucléophile, tourne la molécule en glissant, et lis la vitesse relative.",
  aRetenir:"SN2 : une seule étape, concertée ; Nu attaque à 180° du groupe partant (attaque dorsale) ; état de transition bipyramidal trigonal [Nu···C···X]‡, les trois autres groupes dans un plan ; inversion de configuration (Walden) ; v = k·[RX]·[Nu] (ordre 2). Réactivité : CH₃–X > primaire > secondaire ≫ tertiaire (encombrement stérique de l'attaque dorsale). Bon groupe partant : I⁻ > Br⁻ > Cl⁻ (base conjuguée d'un acide fort).",
  piege:"« Inversion de configuration » désigne l'inversion géométrique du carbone ; le descripteur R/S ne s'inverse que si l'ordre de priorité CIP des quatre groupes reste le même (ici Nu remplace X au rang 1, donc R devient S). Autre cas : le produit peut rester R si le nucléophile n'a pas le même rang que X. Et un carbone tertiaire ne subit pas de SN2 : l'attaque dorsale est bloquée par les trois méthyles.",
  build:function(k, S){
    /* grande scène 3D tournable (rotation automatique comme les isomères L15), atomes explicites, parapluie visible */
    var c = k.canvas(0, {ratio:0.66}), r0 = c.resize, g = k.canvas(140);
    c.resize = function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; c.ratio = w < 600 ? 0.92 : 0.62; r0(); }; c.resize();
    var st = {a:0.42, b:0.22, xi:0, play:false, mirror:false, spin:true, t:0, ts:0, base:0.42, baseB:0.22};
    dragView(c, st); st.onview = function(){ st.spin = false; spinT.set(false); st.base = st.a; st.baseB = st.b; k.redraw(); };
    c.cv.addEventListener("pointerdown", function(){ st.drag = true; }); window.addEventListener("pointerup", function(){ st.drag = false; });
    var tab = k.seg("Réglages", [["re", "Réaction"], ["ci", "Vitesse"], ["vu", "Vue"]], "re");
    var sSel = k.select("Substrat R–X", Object.keys(SUB2).map(function(q){ return [q, SUB2[q].n]; }), "sec");
    var lSel = k.seg("Groupe partant X", [["Cl", "Cl"], ["Br", "Br"], ["I", "I"]], "Br");
    var nSel = k.seg("Nucléophile Nu⁻", [["OH", "HO⁻"], ["CN", "CN⁻"], ["I", "I⁻"]], "OH");
    var cfg = k.seg("Configuration de départ", [["R", "(R)"], ["S", "(S)"]], "R", function(v){ st.want = v; });
    var rx = k.slider("Concentration [R–X]", 0.1, 2, 0.1, 1, "mol/L");
    var nuC = k.slider("Concentration [Nu⁻]", 0.1, 2, 0.1, 1, "mol/L");
    var vSel = k.seg("Vue", [["oblique", "Oblique"], ["cote", "De côté"], ["axe", "Selon l'axe Nu–C–X"]], "oblique", function(v){ viewPreset(st, v); st.base = st.a; st.baseB = st.b; st.ts = 0; });
    var spinT = k.toggle("Rotation automatique (légère)", true, function(v){ st.spin = v; st.base = st.a; st.baseB = st.b; st.ts = 0; });
    var xi = k.slider("Avancement de la réaction ξ", 0, 1, 0.005, 0, "", function(v){ st.xi = v; st.play = false; });
    k.button("Lecture / pause", function(){ if (st.xi >= 0.999) { st.xi = 0; xi.set(0); } st.play = !st.play; }, true);
    k.button("Retour au début", function(){ st.xi = 0; xi.set(0); st.play = false; });
    var ro = k.readouts(["Configuration du carbone", "Étape", "Angle Nu–C–X", "Énergie d'activation (modèle)", "Vitesse relative v/v₀"]);
    var nt = k.note("", "ok");
    st.want = "R";
    var allCtl = k.ctrl.querySelectorAll(".ctl"), TAB = {re:[1, 2, 3, 4], ci:[5, 6], vu:[7, 8]};
    /* molécules de solvant en arrière-plan (ambiance) */
    var solv = [], sd = 7; function rnd(){ sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
    for (var i0 = 0; i0 < 16; i0++) solv.push({x:rnd(), y:rnd(), r:rnd() * 6.28, vx:(rnd() - 0.5) * 0.02, vy:(rnd() - 0.5) * 0.02, vr:(rnd() - 0.5) * 0.6});
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.play){ st.xi = Math.min(1, st.xi + dt * 0.22); xi.set(st.xi); if (st.xi >= 1) st.play = false; }
      if (st.spin && !st.drag){ st.ts += dt; st.a = st.base * 0.55 + 0.34 * Math.sin(st.ts * 0.45); st.b = st.baseB + 0.1 * Math.sin(st.ts * 0.3); }
      solv.forEach(function(m){ m.x = (m.x + m.vx * dt + 1) % 1; m.y = (m.y + m.vy * dt + 1) % 1; m.r += m.vr * dt; });
      k.redraw();
    });
    lp.play();
    function profile(Ea, dE){ return function(t){ return Ea * Math.pow(Math.sin(PI * t), 2) + dE * (3 * t * t - 2 * t * t * t); }; }
    /* directions tétraédriques autour d'un atome lié selon u (u : vers l'atome voisin) ; ref fixe l'orientation */
    function tetra(u, ref){
      var rp = [ref[0] - u[0] * dot(ref, u), ref[1] - u[1] * dot(ref, u), ref[2] - u[2] * dot(ref, u)];
      if (Math.sqrt(dot(rp, rp)) < 1e-3) rp = cross(u, [0, 0, 1]);
      var e1 = unit(rp), e2 = cross(u, e1), out = [];
      [0, 2.094, -2.094].forEach(function(p){ var cp = Math.cos(p), sp = Math.sin(p); out.push([-u[0] / 3 + (e1[0] * cp + e2[0] * sp) * 0.9428, -u[1] / 3 + (e1[1] * cp + e2[1] * sp) * 0.9428, -u[2] / 3 + (e1[2] * cp + e2[2] * sp) * 0.9428]); });
      return out;
    }
    function A3(p, q, s){ return [p[0] + q[0] * s, p[1] + q[1] * s, p[2] + q[2] * s]; }
    var CCOL = "#4a5568", HCOL = "#e8edf3";
    /* groupe R explicite : atomes + liaisons ajoutés aux tableaux ; renvoie l'indice de l'atome lié au carbone central */
    function addGroup(gk, P, atoms, bonds){
      var u = unit([-P[0], -P[1], -P[2]]), i0 = atoms.length;
      if (gk === "H"){ atoms.push({p:P, r:0.3, col:HCOL, alpha:1, dark:true}); return i0; }
      atoms.push({p:P, r:0.48, col:CCOL, alpha:1});
      var sl = tetra(u, [1, 0, 0]);
      if (gk === "CH3"){ sl.forEach(function(d){ atoms.push({p:A3(P, d, 1.09), r:0.3, col:HCOL, alpha:1, dark:true}); bonds.push({a:i0, b:atoms.length - 1, alpha:1, thin:true}); }); }
      else { /* C2H5 */
        var C2 = A3(P, sl[0], 1.54); atoms.push({p:C2, r:0.48, col:CCOL, alpha:1}); bonds.push({a:i0, b:i0 + 1, alpha:1});
        [sl[1], sl[2]].forEach(function(d){ atoms.push({p:A3(P, d, 1.09), r:0.3, col:HCOL, alpha:1, dark:true}); bonds.push({a:i0, b:atoms.length - 1, alpha:1, thin:true}); });
        tetra(unit([-sl[0][0], -sl[0][1], -sl[0][2]]), u).forEach(function(d){ atoms.push({p:A3(C2, d, 1.09), r:0.3, col:HCOL, alpha:1, dark:true}); bonds.push({a:i0 + 1, b:atoms.length - 1, alpha:1, thin:true}); });
      }
      return i0;
    }
    function curly(ctx, x0, y0, x1, y1, bend, col, alpha){
      if (alpha <= 0.02) return;
      var mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, cx = mx - dy / L * bend, cy = my + dx / L * bend;
      ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke();
      var ang = Math.atan2(y1 - cy, x1 - cx); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - 11 * Math.cos(ang - 0.4), y1 - 11 * Math.sin(ang - 0.4)); ctx.lineTo(x1 - 11 * Math.cos(ang + 0.4), y1 - 11 * Math.sin(ang + 0.4)); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    k.draw(function(){
      Object.keys(TAB).forEach(function(tk){ TAB[tk].forEach(function(ix){ if (allCtl[ix]) allCtl[ix].style.display = tk === tab.value ? "" : "none"; }); });
      var sub = SUB2[sSel.value], lg = LGS[lSel.value], nu = NUS[nSel.value], ctx = c.ctx, W = c.W, H = c.H, ph = W < 480;
      var xv = st.xi;
      /* quel arrangement donne (R) au départ ? */
      var base = sn2Geom(0, sub, lg, nu, false), mir = false;
      if (sub.chir){
        var d0 = descriptor([1, 0, 0], base.R[2], base.R[1]);
        mir = (d0 === "R") !== (st.want === "R");
      }
      var G = sn2Geom(xv, sub, lg, nu, mir);
      c.clear();
      /* fond : dégradé, molécules de solvant estompées */
      var bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 10, W * 0.5, H * 0.5, Math.max(W, H) * 0.72); bg.addColorStop(0, "#ffffff"); bg.addColorStop(1, "#e4eaf3"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.globalAlpha = 0.16;
      solv.forEach(function(m){ var x = m.x * W, y = m.y * H; ctx.save(); ctx.translate(x, y); ctx.rotate(m.r); ctx.fillStyle = "#d6392f"; ctx.beginPath(); ctx.arc(0, 0, 6, 0, 7); ctx.fill(); ctx.fillStyle = "#9aa6b6"; ctx.beginPath(); ctx.arc(-6, 5, 3.6, 0, 7); ctx.arc(6, 5, 3.6, 0, 7); ctx.fill(); ctx.restore(); });
      ctx.restore();
      /* atomes : 0 = C central, puis groupes R explicites, puis X, puis Nu (et son 2e atome) */
      var atoms = [{p:[0, 0, 0], r:0.55, col:"#3b4350", lab:"C", alpha:1}], bonds = [], rIdx = [];
      sub.R.forEach(function(gk, i){ var ix = addGroup(gk, G.R[i], atoms, bonds); rIdx.push(ix); bonds.push({a:0, b:ix, alpha:1}); });
      var iX = atoms.length;
      atoms.push({p:[G.dLG, 0, 0], r:lg.r, col:lg.col, lab:lg.n, alpha:1, tag:xv > 0.6 ? lg.n + "⁻" : (xv > 0.05 ? "δ−" : ""), tagCol:"#c0392b"});
      var iN = atoms.length, nuAl = xv < 0.02 ? 0.45 + xv * 25 : 1;
      atoms.push({p:[-G.dNu, 0, 0], r:nu.r, col:nu.col, lab:nu.lab === "HO" ? "O" : nu.lab === "NC" ? "C" : nu.lab, alpha:nuAl, tag:xv < 0.4 ? nu.n : (xv < 0.95 ? "δ−" : ""), tagCol:"#c0392b"});
      if (nSel.value === "OH"){ atoms.push({p:[-G.dNu - 0.45, 0.85, 0.2], r:0.3, col:HCOL, alpha:nuAl, dark:true}); bonds.push({a:iN, b:iN + 1, alpha:nuAl, thin:true}); }
      if (nSel.value === "CN"){ atoms.push({p:[-G.dNu - 1.16, 0, 0], r:0.5, col:"#3b6ec2", lab:"N", alpha:nuAl}); bonds.push({a:iN, b:iN + 1, alpha:nuAl, col:"#5a6b85"}); }
      var fLG = Math.max(0, Math.min(1, 1 - (G.dLG - lg.L * 1.32) / 1.2)), fNu = Math.max(0, Math.min(1, 1 - (G.dNu - nu.L * 1.32) / 1.2));
      bonds.push({a:0, b:iX, alpha:Math.max(fLG, 0), dash:xv > 0.03, col:"#9a2a1c"});
      bonds.push({a:0, b:iN, alpha:Math.max(fNu, 0), dash:xv < 0.97, col:"#3b6ec2"});
      /* cadrage : le milieu du segment Nu…X reste au centre ; échelle fixe (pas de « pompage ») */
      var span = G.dNu + G.dLG + nu.r + lg.r + (nSel.value === "CN" ? 1.16 : nSel.value === "OH" ? 0.45 : 0), scT = Math.min(W * 0.84 / span, H / 6.4);
      st.sc = st.sc ? st.sc + (scT - st.sc) * 0.12 : scT;
      var sc = st.sc, mid = (G.dLG + lg.r * 0.7 - G.dNu - nu.r * 0.7 - (nSel.value === "CN" ? 1.16 : 0)) / 2;
      var cxp = W / 2 - mid * Math.cos(st.a) * sc;
      if (Math.abs(xv - 0.5) < 0.06){ var gl = ctx.createRadialGradient(cxp, H / 2, 2, cxp, H / 2, sc * 2.4); gl.addColorStop(0, "rgba(244,197,66," + (0.45 * (1 - Math.abs(xv - 0.5) / 0.06)) + ")"); gl.addColorStop(1, "rgba(244,197,66,0)"); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H); }
      var pr = drawScene(c, st, sc, atoms, bonds, {poly:rIdx, cx:cxp / W, polyCol:"rgba(224,138,30,.2)", polyEdge:"rgba(196,110,20,.75)"});
      /* noms des groupes alkyles, dessinés après les atomes (jamais cachés) */
      sub.R.forEach(function(gk, i){ var q = pr[rIdx[i]]; if (gk !== "H" && q) S.draw.text(c, GR[gk].lab, q.x, q.y - Math.max(5, 0.48 * sc * 0.74 * q.s) - 11, {size:12, color:"#2c3a4e", align:"center", bg:"rgba(255,255,255,.75)"}); });
      /* flèches courbes du mécanisme (début de réaction) */
      var fa = xv < 0.45 ? 1 - xv / 0.45 : 0, PC = pr[0], PN = pr[iN], PX = pr[iX];
      if (PC && PN && PX){
        curly(ctx, PN.x + (PC.x - PN.x) * 0.18, PN.y - 16, PC.x - (PC.x - PN.x) * 0.2, PC.y - 18, -34, "#2a6fdb", fa * 0.9);
        curly(ctx, (PC.x + PX.x) / 2, (PC.y + PX.y) / 2 + 12, PX.x + 6, PX.y + Math.max(30, lg.r * sc * 0.74 + 12), -30, "#c0392b", fa * 0.9);
      }
      S.draw.text(c, "attaque dorsale : Nu → C ··· X sur un même axe", 10, 14, {size:11.5, color:"#2c3a4e", align:"left"});
      if (!ph) S.draw.text(c, "glisse pour tourner", W - 10, 14, {size:11, color:"#8a95a3", align:"right"});
      if (Math.abs(xv - 0.5) < 0.03) S.draw.text(c, "[ Nu ··· C ··· X ]‡ : état de transition", W / 2, H - 14, {size:13, color:"#a35a00", align:"center", bg:"rgba(255,244,214,.9)"});
      /* configuration */
      var cfgTxt;
      if (!sub.chir) cfgTxt = "pas de centre stéréogène";
      else if (Math.abs(xv - 0.5) < 0.03) cfgTxt = "indéfinie (carbone plan)";
      else {
        var top = xv < 0.5 ? [1, 0, 0] : [-1, 0, 0];
        var dd = descriptor(top, G.R[2], G.R[1]);
        cfgTxt = "(" + dd + ")";
      }
      /* pastille de configuration, grande, en bas à gauche */
      if (sub.chir){
        var big = cfgTxt.length <= 3 ? cfgTxt : "plan", bc = big === "(R)" ? "#2a6fdb" : big === "(S)" ? "#c0392b" : "#a35a00", bw = ph ? 92 : 104;
        ctx.save(); ctx.fillStyle = "rgba(255,255,255,.92)"; ctx.strokeStyle = bc; ctx.lineWidth = 2; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(12, H - (ph ? 62 : 72), bw, ph ? 48 : 58, 10); else ctx.rect(12, H - 72, bw, 58); ctx.fill(); ctx.stroke();
        ctx.fillStyle = bc; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "800 " + (ph ? 20 : 25) + "px Mulish, system-ui, sans-serif"; ctx.fillText(big, 12 + bw / 2, H - (ph ? 43 : 49));
        ctx.font = "700 9.5px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#5f6b7a"; ctx.fillText("CONFIGURATION", 12 + bw / 2, H - (ph ? 22 : 24)); ctx.restore();
      }
      var stage = xv < 0.05 ? "réactifs" : xv < 0.45 ? "approche" : xv < 0.55 ? "état de transition" : xv < 0.95 ? "départ de X⁻" : "produit";
      var ang = Math.acos(Math.max(-1, Math.min(1, dot(unit([-G.dNu, 0, 0]), unit([G.dLG, 0, 0]))))) / DEG;
      var Ea = sub.Ea + lg.adj + nu.adj, vrel = Math.exp((82 - Ea) / RT) * rx.value * nuC.value;
      ro.set(0, cfgTxt); ro.set(1, stage); ro.set(2, "180°"); ro.set(3, S.fmt(Ea, 0) + " kJ/mol");
      ro.set(4, vrel < 1e-3 ? S.sci(vrel, 1) : S.fmt(vrel, vrel < 10 ? 2 : 1));
      /* profil d'énergie */
      g.clear();
      var dE = -45, fE = profile(Ea, dE), ax = plotAxes(S, g, {x0:0, x1:1, y0:-60, y1:Math.max(160, Ea + 25), sy:40, yl:"Énergie (kJ/mol, profil qualitatif)", xl:"avancement ξ", l:46, b:26, t:22});
      g.ctx.save(); g.ctx.fillStyle = "rgba(42,111,219,.08)"; g.ctx.beginPath(); g.ctx.moveTo(ax.X(0), ax.Y(-60));
      for (var j = 0; j <= 100; j++){ var t = j / 100; g.ctx.lineTo(ax.X(t), ax.Y(fE(t))); }
      g.ctx.lineTo(ax.X(1), ax.Y(-60)); g.ctx.closePath(); g.ctx.fill();
      g.ctx.strokeStyle = "#2a6fdb"; g.ctx.lineWidth = 2.4; g.ctx.beginPath();
      for (j = 0; j <= 100; j++){ t = j / 100; if (j === 0) g.ctx.moveTo(ax.X(t), ax.Y(fE(t))); else g.ctx.lineTo(ax.X(t), ax.Y(fE(t))); }
      g.ctx.stroke(); g.ctx.strokeStyle = "rgba(224,138,30,.6)"; g.ctx.setLineDash([3, 4]); g.ctx.beginPath(); g.ctx.moveTo(ax.X(xv), ax.T); g.ctx.lineTo(ax.X(xv), ax.B); g.ctx.stroke(); g.ctx.restore();
      S.draw.dot(g, ax.X(xv), ax.Y(fE(xv)), 6, "#e08a1e");
      S.draw.text(g, "Ea ≈ " + S.fmt(Ea, 0), ax.X(0.5), ax.Y(fE(0.5)) - 9, {size:11.5, color:"#a35a00", align:"center"});
      S.draw.text(g, "R–X + Nu⁻", ax.X(0.02), ax.Y(0) - 10, {size:11, color:"#2c3a4e", align:"left"});
      S.draw.text(g, "R–Nu + X⁻", ax.X(0.98), ax.Y(dE) - 10, {size:11, color:"#2c3a4e", align:"right"});
      var msg;
      if (sub.cls === "tertiaire") msg = "Substrat tertiaire : les trois méthyles bloquent l'attaque dorsale (Ea ≈ " + S.fmt(Ea, 0) + " kJ/mol, v ≈ 0). Ce substrat réagit par SN1 ou E1/E2, pas par SN2.";
      else if (lSel.value === "I" && nSel.value === "I") msg = "Nu = I⁻ et X = I : l'iode s'échange avec lui-même, aucune réaction nette (mais l'inversion de configuration a bien lieu au niveau moléculaire).";
      else if (!sub.chir) msg = "Substrat sans centre stéréogène : l'inversion se produit, mais on ne peut pas la voir dans le nom. Passe au 2-halogénobutane pour suivre R → S.";
      else msg = "Au départ (" + st.want + "), à l'arrivée (" + (st.want === "R" ? "S" : "R") + ") : l'ordre de priorité CIP est X > C₂H₅ > CH₃ > H au départ et Nu > C₂H₅ > CH₃ > H à l'arrivée, donc l'inversion géométrique change le descripteur. Rapport de vitesse : v ∝ [R–X]·[Nu⁻] (double une concentration : v double).";
      nt.set(msg + " <i>Géométrie schématique (angles idéalisés, groupes alkyles en conformation fixe) ; profil d'énergie qualitatif.</i>", sub.cls === "tertiaire" ? "warn" : "ok");
    });
  }
});

/* ====================================================================== */
/* 2. SN1 : carbocation plan et racémisation                               */
/* ====================================================================== */
var SUB1 = {
  ter:{n:"3-bromo-3-méthylhexane (tertiaire, chiral)", R:["CH3", "C2H5", "C3H7"], Ea:85, rk:"tertiaire", note:"carbocation tertiaire : trois groupes alkyles donneurs (hyperconjugaison et effet inductif)"},
  benz:{n:"1-bromo-1-phényléthane (benzylique, chiral)", R:["H", "CH3", "Ph"], Ea:88, rk:"benzylique secondaire", note:"carbocation benzylique : la charge est délocalisée sur le cycle (mésomérie)"},
  sec:{n:"2-bromobutane (secondaire, chiral)", R:["H", "CH3", "C2H5"], Ea:114, rk:"secondaire", note:"carbocation secondaire : peu stabilisé, SN1 lente (la SN2 est en concurrence)"},
  prim:{n:"1-bromopropane (primaire)", R:["H", "H", "C2H5"], Ea:120, rk:"primaire", note:"carbocation primaire : très instable, SN1 pratiquement impossible"}
};
var SOLV = {
  prot:{n:"Eau / méthanol (polaire protique)", adj:0, k:"le solvant polaire protique solvate le cation (dipôles) et l'anion X⁻ (liaisons H)"},
  apro:{n:"Acétone (polaire aprotique)", adj:12, k:"le solvant aprotique solvate bien le cation mais mal l'anion X⁻ : ionisation moins aidée"},
  apol:{n:"Hexane (apolaire)", adj:45, k:"un solvant apolaire ne stabilise pas les ions : l'ionisation est quasi impossible"}
};
function sn1Pos(xi, sub, lg, face, mirror){
  var azs = mirror ? [0, 240 * DEG, 120 * DEG] : [0, 120 * DEG, 240 * DEG], th, dLG, yoff = 0, nuP = null, dNu = 0;
  if (xi <= 0.5){
    th = (109.5 - 19.5 * ease(xi / 0.5)) * DEG;
    var t = xi / 0.5;
    dLG = t <= 0.5 ? lg.L * (1 + 0.35 * Math.pow(t / 0.5, 2)) : lg.L * 1.35 + (t - 0.5) / 0.5 * 3.4;
    yoff = ease((t - 0.5) / 0.5) * 3.2;
  } else {
    var u = (xi - 0.5) / 0.5;
    th = (90 + (face > 0 ? 19.5 : -19.5) * ease(u)) * DEG;
    dLG = lg.L * 1.35 + 3.4 + u * 0.8; yoff = 3.2 + u * 0.4;
    dNu = 0; nuP = u;
  }
  var R = sub.R.map(function(g, i){ return rPos(th, azs[i] + 1.5708, GR[g].L); });
  return {th:th, R:R, dLG:dLG, yoff:yoff, u:nuP};
}
/* <v8 uc-L18-sn1-racemisation> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : une grande molécule 3D que l'on tourne ; Br⁻ part, le carbocation devient plan, HO⁻ arrive par la face de gauche ou de droite, et chaque molécule formée tombe dans la pile de son côté */
var H = 640, YC = 440, CR = "#1a5fa8", CS = "#b85c00", BR = "#2a6fdb", BS = "#e08a1e", ROU = "#c8372d", ORX = "#a85a00", ET = 1.2, LOIN = 3.55, BASY = function(z){ return z < 0 ? -0.45 : -1.3; };
var COLG = {H:"#eef2f7", CH3:"#6b7f9c", C2H5:"#0f8f7a", C3H7:"#7a4fc0", Ph:"#7a4fc0"}, CIP1 = {Ph:5, C3H7:4, C2H5:3, CH3:2, H:1};
SFA.sim({
  id:"uc-L18-sn1-racemisation", ch:"L18", tag:"Substitution",
  titre:"SN1 : carbocation plan et racémisation",
  resume:"Le groupe partant s'en va seul, le carbocation devient plan, et le nucléophile attaque par l'une ou l'autre face : lance des molécules et regarde le mélange tendre vers 50 % R, 50 % S.",
  but:"Déroule la réaction (avancement) : étape 1, Br⁻ part seul et il reste un carbocation plan (sp²) avec une orbitale p vide, deux lobes ; étape 2, HO⁻ attaque vite. Quand le carbocation est plan, clique sur le HO⁻ de gauche ou de droite, ou lance 1 ou 100 molécules au hasard : chaque produit tombe dans la pile de son côté. Glisse sur la molécule pour la tourner. Dans la carte « énergie », change le substrat et le solvant pour voir la barrière et la vitesse varier ; [Nu⁻] n'y change rien.",
  aRetenir:"SN1 : deux étapes, v = k·[R–X] (ordre 1, [Nu] absent). Étape lente : formation du carbocation (plan, sp², orbitale p vide). Le nucléophile attaque les deux faces avec une probabilité voisine : mélange racémique (50/50 R + S), donc aucune activité optique résultante. Réactivité : tertiaire ≈ benzylique/allylique > secondaire ≫ primaire, favorisée par un solvant polaire protique. En solvolyse dans l'eau, vitesses relatives CH₃Br : 1 ; primaire : 1 ; secondaire : ≈ 12 ; tertiaire : ≈ 10⁶.",
  piege:"« Racémisation » ne veut pas dire que le mélange est 50/50 à chaque fois : c'est la statistique de nombreuses molécules. Une paire d'ions serrée peut donner un léger excès d'inversion (≈ 55–60 %), parce que le groupe partant masque encore une face. Et un carbocation peut se réarranger (migration d'hydrure ou de méthyle) vers un cation plus stable avant l'attaque. Enfin, avec HO⁻ concentré, un halogénure tertiaire donne surtout un alcène (élimination E2) : la SN1 se voit bien dans l'eau ou un alcool seuls.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 30, T0 = 0, ts = 0, G = {}, st = {a:0.62, b:0.53, base:0.62, xi:0, play:false, face:-1, L:0, R:0, prise:null, bouge:false, al:1, tirs:[]};
    var tab = k.seg("Carte du bas", [["rs", "Comptage R / S"], ["en", "Énergie"]], "rs", stop);
    var sSel = k.select("Substrat R–Br", Object.keys(SUB1).map(function(q){ return [q, SUB1[q].n]; }), "ter", vide), solv = k.select("Solvant", Object.keys(SOLV).map(function(q){ return [q, SOLV[q].n]; }), "prot", stop);
    var faceS = k.seg("Face d'attaque de Nu", [["rand", "Au hasard"], ["inv", "Opposée à X (inversion)"], ["ret", "Du côté de X (rétention)"]], "rand", vide), pair = k.toggle("Paire d'ions serrée (léger excès d'inversion, ≈ 60/40)", false, vide), cfg = k.seg("Configuration de départ", [["R", "(R)"], ["S", "(S)"]], "R", vide);
    var xi = k.slider("Avancement ξ", 0, 1, 0.005, 0, "", function(v){ stop(); st.xi = v; st.play = false; }), nuC = k.slider("Concentration [Nu⁻]", 0.1, 2, 0.1, 1, "mol/L", stop), rx = k.slider("Concentration [R–Br]", 0.1, 2, 0.1, 1, "mol/L", stop);
    k.button("Lecture / pause", function(){ stop(); if (st.xi >= 0.999){ st.xi = 0; st.face = tire(); } st.play = !st.play; }, true); k.button("Lancer 1 molécule", function(){ stop(); tab.set("rs"); attaque(tire()); }); k.button("Lancer 100 molécules", function(){ stop(); tab.set("rs"); st.xi = 0.5; st.play = false; for (var i = 0; i < 100; i++) st.tirs.push([tire(), -i * 0.018]); }); k.button("Remise à zéro du comptage", vide);
    var demo = D.demo(k, function(){ tab.set("rs"); sSel.set("ter"); solv.set("prot"); faceS.set("rand"); pair.set(false); cfg.set("R"); nuC.set(1); rx.set(1); st.tirs = []; st.base = 0.62; st.b = 0.53; ts = 0; drive(0); });
    var ro = k.readouts(["Étape", "Configuration du carbone", "Ea de l'étape lente", "Vitesse relative (CH₃Br = 1)", "v = k[RX], comparée à 1 mol/L"]), nt = D.note(k);
    function stop(){ if (!demo.on) return; demo.stop(); st.al = 1; st.tirs = []; if (demo.t < 20.8 && demo.t >= 12.5) st.play = false; }
    function vide(){ stop(); st.L = st.R = 0; st.tirs = []; }
    function ex(v){ if (v >= 0.0995 && v < 1e4) return D.nz(v, v < 10 ? 1 : 0); if (v >= 0.0095 && v < 0.1) return D.fx(v, 3); var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (m >= 9.95){ m = 1; e++; } return D.fx(m, 1) + " · 10" + String(e).replace("-", "⁻").replace(/\d/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]; }); }
    function pInv(){ return pair.value ? 0.6 : 0.5; } function tire(){ return faceS.value === "inv" ? -1 : faceS.value === "ret" ? 1 : Math.random() < pInv() ? -1 : 1; }
    function attaque(f){ st.face = f; st.xi = 0.5; st.play = true; st.compte = true; }
    /* suite de 100 tirages de la démo, toujours la même : la 1re à gauche, la 2e à droite, puis au hasard */
    var SEQ = [-1, 1], gr = 11; while (SEQ.length < 100){ gr = (gr * 16807) % 2147483647; SEQ.push(gr / 2147483647 < 0.5 ? -1 : 1); } var NS = SEQ.filter(function(z){ return z < 0; }).length, DT = 3.4 / 98;
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ st.play = false; st.face = t < 15.8 ? -1 : 1; st.xi = t < 10.8 ? 0.5 * D.u(t, 1.2, 6.6) : t < 15.8 ? 0.5 + 0.5 * D.u(t, 10.8, 12.5) : t < 20.9 ? 0.5 + 0.5 * D.u(t, 16.1, 17.8) : t < 29.6 ? 0.5 : 0; st.al = Math.min(1, Math.abs(t - 15.8) / 0.28, Math.abs(t - 20.9) / 0.28, Math.abs(t - 29.6) / 0.3); xi.set(Math.round(st.xi * 200) / 200);
      var n = t < 12.5 ? 0 : t < 17.8 ? 1 : t < 21.2 ? 2 : Math.min(100, 2 + Math.floor((t - 21.2) / DT)), i; st.L = st.R = 0; for (i = 0; i < n; i++) if (SEQ[i] < 0) st.L++; else st.R++; st.tirs = []; if (t > 20.9 && t < 24.8) for (i = 2; i < 100; i++){ var a = t - 20.9 - (i - 2) * DT; if (a >= 0 && a < 0.3) st.tirs.push([SEQ[i], a]); } var z = t < 10.8 ? "en" : "rs"; if (tab.value !== z) tab.set(z); }
    var TI = [[0, "On part d'une seule forme : combien à l'arrivée ?", "", ["On part d'une seule forme :", "combien à l'arrivée ?"]], [3.4, [["Br⁻ part seul : "], ["étape lente", ORX]], ""], [7.4, [["Carbocation "], ["plan : deux faces", ORX]], ""],
      [10.7, [["Attaque à gauche : "], ["(S)", CS]], ""], [15.8, [["Attaque à droite : "], ["(R)", CR]], ""], [20.9, "Et 100 molécules ?", ""],
      [24.8, [["Moitié "], ["(R)", CR], [", moitié "], ["(S)", CS]], "ici " + (100 - NS) + " et " + NS + " : mélange racémique, au hasard près"]];
    c.pointer(function(type, q){ var p = V.pt(q), f = 0; (G.nu || []).forEach(function(z){ if (Math.hypot(p.x - z[0], p.y - z[1]) < z[2] + 12) f = z[3]; }); if (type === "move"){ c.cv.style.cursor = f ? "pointer" : p.y > 86 && p.y < YC ? "grab" : "default"; return; }
      if (type === "down"){ if (f){ stop(); attaque(f); k.redraw(); return; } if (p.y < YC){ st.prise = p; c.cv.style.cursor = "grabbing"; } return; }
      if (type === "drag" && st.prise){ st.a = D.clamp(st.a + (p.x - st.prise.x) * 0.012, -1.1, 1.1); st.b = D.clamp(st.b + (p.y - st.prise.y) * 0.012, -1.35, 1.35); st.base = st.a; ts = 0; st.prise = p; st.bouge = true; k.redraw(); } if (type === "up") st.prise = null; });
    function eFun(Ea1){ var Ei = Ea1 - 22, dE = -30, P = [[0, 0], [0.25, Ea1], [0.5, Ei], [0.75, Ei + 7], [1, dE]]; return function(t){ for (var i = 1; i < P.length; i++) if (t <= P[i][0] + 1e-9){ var a = P[i - 1], b = P[i], u = (t - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (1 - Math.cos(PI * u)) / 2; } return dE; }; }
    var eau = [], gs = 5, i0; function al1(){ gs = (gs * 16807) % 2147483647; return gs / 2147483647; } for (i0 = 0; i0 < 15; i0++) eau.push([al1(), al1(), al1() * 6.28, (al1() - 0.5) * 0.024, (al1() - 0.5) * 0.03, (al1() - 0.5) * 0.7]);
    function fleche(ctx, x0, y0, x1, y1, pli, co, a){ if (a < 0.03) return; var mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, qx = mx - dy / L * pli, qy = my + dx / L * pli, g = Math.atan2(y1 - qy, x1 - qx); ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = ctx.fillStyle = co; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(qx, qy, x1 - 7 * Math.cos(g), y1 - 7 * Math.sin(g)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - 13 * Math.cos(g - 0.42), y1 - 13 * Math.sin(g - 0.42)); ctx.lineTo(x1 - 13 * Math.cos(g + 0.42), y1 - 13 * Math.sin(g + 0.42)); ctx.closePath(); ctx.fill(); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), sub = SUB1[sSel.value], sv = SOLV[solv.value], lg = LGS.Br, x = st.xi, f = st.face, want = cfg.value, N = st.L + st.R;
      /* priorités : Br ou O, puis les groupes ; le montage est mis en miroir si le départ voulu est l'autre énantiomère */
      var rg = sub.R.map(function(z, i){ return {g:z, i:i}; }).sort(function(a, b){ return CIP1[b.g] - CIP1[a.g]; }), chir = !(CIP1[rg[0].g] === CIP1[rg[1].g] || CIP1[rg[1].g] === CIP1[rg[2].g]), b0 = sn1Pos(0, sub, lg, -1, false), mir = chir && (descriptor([1, 0, 0], b0.R[rg[0].i], b0.R[rg[1].i]) === "R") !== (want === "R"), P = sn1Pos(x, sub, lg, f, mir), plan = Math.max(0, 1 - Math.abs(x - 0.5) / 0.15);
      function desc(face){ if (!chir) return ""; var z = sn1Pos(1, sub, lg, face, mir); return descriptor([face, 0, 0], z.R[rg[0].i], z.R[rg[1].i]); } var dG = desc(-1), dD = desc(1), act = !chir ? "" : plan > 0.25 ? "plan" : x < 0.5 ? want : f < 0 ? dG : dD;
      var Ea = sub.Ea + sv.adj, vr = Math.exp((120 - Ea) / RT);
      function col(d){ return d === "R" ? CR : d === "S" ? CS : D.INK; } function pct(n){ return D.nz(Math.round(n / N * 1000) / 10, 1) + " %"; }
      /* bandeau */
      var gt = h[1], pt = h[2], sl = tab.value === "en"; if (!on){ if (sl){ gt = [["Barrière de l'étape lente : "], [D.fx(Ea, 0) + " kJ/mol", ORX]]; pt = [vr < 1e-3 ? "vitesse presque nulle : pas de SN1" : "vitesse : ≈ " + ex(vr) + " fois celle de CH₃Br"]; } else if (!N){ gt = [["Lance des "], ["molécules", ORX]]; pt = ["chaque produit tombe dans la pile de son côté"]; } else if (!chir){ gt = [[N + " molécule" + (N > 1 ? "s" : "")]]; pt = ["ce carbone n'est pas un centre stéréogène : ni R ni S", "pas de centre stéréogène : ni R ni S"]; }
        else { var nR = dG === "R" ? st.L : st.R; gt = [[N + " molécule" + (N > 1 ? "s" : "") + " : "], [(N < 30 ? nR : pct(nR)) + " (R)", CR], [", "], [(N < 30 ? N - nR : pct(N - nR)) + " (S)", CS]]; pt = [faceS.value !== "rand" ? "une seule face attaquée : un seul produit" : N < 30 ? "peu de molécules : le hasard domine" : pair.value ? "léger excès d'inversion : Br⁻ cache encore une face" : "presque racémique : l'écart vient du hasard"]; } }
      var deux = on && h[3]; if (typeof gt === "string") gt = [[gt]]; var s = mob ? 23 : 27; while (s > 14 && D.segW(ctx, gt, s) > W - 46) s -= 0.5; D.card(ctx, 10, 10, W - 20, 72); ctx.save(); if (on) ctx.globalAlpha *= D.u(t, h[0], h[0] + 0.3); if (deux) h[3].forEach(function(z, i){ D.T(ctx, z, 24, 32 + i * 28, {s:mob ? 21 : 23, w:800, a:"left"}); }); else D.seg(ctx, gt, 24, pt ? 37.5 : 46, s, "left"); if (pt) D.fit(ctx, pt, 24, 65, W - 46, {s:mob ? 14 : 15.5, a:"left", c:D.MUT}); ctx.restore();
      /* ---- scène 3D ---- */
      var sc = Math.min(W / 8.5, 55), cx = W / 2, cy = mob ? 262 : 266, pj = function(p){ var r = rot3(p, st.a, st.b), q = 1 / (1 - r[2] * 0.04); return {x:cx + r[0] * sc * q, y:cy - r[1] * sc * q, z:r[2], s:q}; }, AT = [], LI = [], I = [], flo = function(i){ return 0.10 * Math.sin(T0 * 1.3 + i * 2); };
      function at(p, r, co, lab, al, dark){ var q = pj(p); q.r = r * sc * 0.82 * q.s; q.rr = r * 0.82; q.p = p; q.co = co; q.lab = lab; q.al = al; q.dark = dark; AT.push(q); return q; }
      var C = at([0, 0, 0], 0.58, "#3b4350", plan > 0.2 ? "C⁺" : "C", 1), RG = sub.R.map(function(z, i){ return at(P.R[i].map(function(v){ return v * ET; }), Math.max(0.5, GR[z].r * 1.04), COLG[z], GR[z].lab, 1, z === "H"); });
      /* Br : la liaison s'allonge, puis Br⁻ s'éloigne vers le haut à droite */
      var tb = Math.min(1, x / 0.5), v1 = D.ease(D.u(tb, 0, 0.5)), v2 = D.ease(D.u(tb, 0.42, 1)), xb = lg.L * ET * (1 + 0.32 * v1) + 0.95 * v2, B = at([xb, 1.35 * v2 + (v2 > 0.9 ? flo(3) : 0), -0.3 * v2], 0.92, lg.col, tb > 0.55 ? "Br⁻" : "Br", 1);
      /* HO⁻ : deux ions attendent, un de chaque côté ; celui de la face choisie attaque */
      var uu = x > 0.5 ? (x - 0.5) / 0.5 : 0, libre = !on && !st.play && x > 0.44 && !st.tirs.length; G.nu = []; var NU = null; [-1, 1].forEach(function(z){ var mo = z === f && uu > 0, e = D.ease(uu), X = mo ? z * (NUS.OH.L * ET + (1 - e) * (LOIN - NUS.OH.L * ET)) : z * LOIN, yy = mo ? (1 - e) * BASY(z) : BASY(z) + flo(z), q = at([X, yy, 0], 0.72, "#d6392f", mo && e > 0.9 ? "HO" : "HO⁻", mo ? 1 : 0.62); if (mo) NU = q; if (libre && !mo) G.nu.push([q.x, q.y, q.r, z]); });
      function lien(a, b, al, co, tir){ if (al < 0.02) return; var d = [0, 1, 2].map(function(m){ return b.p[m] - a.p[m]; }), n = Math.hypot(d[0], d[1], d[2]) || 1, e = function(o, sg){ return pj([0, 1, 2].map(function(m){ return o.p[m] + sg * d[m] / n * o.rr * 0.82; })); }, A = e(a, 1), Z = e(b, -1); I.push([(A.z + Z.z) / 2 - 0.02, function(){ var w = Math.max(4, sc * 0.17); ctx.save(); ctx.globalAlpha *= al; D.line(ctx, [[A.x, A.y], [Z.x, Z.y]], co ? D.shade(co, -0.1) : dk ? "#62738c" : "#7c8a9c", tir ? w * 0.62 : w, tir ? [w * 0.9, w * 0.8] : null); if (!tir) D.line(ctx, [[A.x - w * 0.14, A.y - w * 0.16], [Z.x - w * 0.14, Z.y - w * 0.16]], co ? D.shade(co, 0.5) : "#d5dce5", w * 0.34); ctx.restore(); }]); }
      RG.forEach(function(q){ lien(C, q, 1); }); lien(C, B, 1 - D.u(v1, 0.75, 1), lg.col, tb > 0.06); if (NU) lien(C, NU, D.u(uu, 0.62, 0.9), "#3b6ec2", uu < 0.96);
      /* ions HO⁻ qui arrivent en rafale */
      st.tirs.forEach(function(z){ if (z[1] >= 0 && z[1] < 0.3){ var e = z[1] / 0.3; at([z[0] * D.lerp(LOIN, 1.5, e), BASY(z[0]) * (1 - e) + 0.35 * Math.sin(z[1] * 91 + z[0]), 0.5 * Math.cos(z[1] * 57)], 0.5, "#d6392f", "", 0.75 * (1 - e * 0.6)); } });
      AT.forEach(function(q){ I.push([q.z, function(){ ball(ctx, q.x, q.y, q.r, q.co, q.al * ctx.globalAlpha); if (!q.lab) return; var z = Math.min(20, Math.max(12.5, q.r * (q.lab.length > 3 ? 0.56 : q.lab.length > 2 ? 0.64 : 0.84))); ctx.save(); ctx.globalAlpha *= Math.min(1, q.al + 0.25); D.T(ctx, q.lab, q.x, q.y + 0.5, {s:z, w:800, c:q.dark ? "#2c3a4e" : "#ffffff"}); ctx.restore(); }]); });
      /* plan du carbocation et orbitale p vide */
      if (plan > 0.03){ I.push([C.z - 0.03, function(){ ctx.save(); ctx.globalAlpha *= plan; ctx.beginPath(); for (var i = 0; i <= 48; i++){ var g = i / 48 * 2 * PI, q = pj([0, 2.55 * Math.cos(g), 2.55 * Math.sin(g)]); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); } ctx.closePath(); ctx.fillStyle = dk ? "rgba(255,196,110,.16)" : "rgba(224,138,30,.15)"; ctx.fill(); ctx.strokeStyle = "rgba(224,138,30,.8)"; ctx.lineWidth = 1.6; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.restore(); }]);
        [-1, 1].forEach(function(z){ var o = pj([z * 0.42, 0, 0]), e = pj([z * 2.0, 0, 0]), m = pj([z * 1.3, 0, 0]), dx = e.x - o.x, dy = e.y - o.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L * sc * 0.72, ny = dx / L * sc * 0.72; I.push([m.z, function(){ ctx.save(); ctx.globalAlpha *= plan * 0.72; ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.bezierCurveTo(o.x + dx * 0.45 + nx * 1.1, o.y + dy * 0.45 + ny * 1.1, e.x + nx * 1.15, e.y + ny * 1.15, e.x, e.y); ctx.bezierCurveTo(e.x - nx * 1.15, e.y - ny * 1.15, o.x + dx * 0.45 - nx * 1.1, o.y + dy * 0.45 - ny * 1.1, o.x, o.y); ctx.fillStyle = D.rad(ctx, m.x - sc * 0.2, m.y - sc * 0.25, 1, sc * 1.1, dk ? [[0, "#cfe0ff"], [1, "#5f86c9"]] : [[0, "#f1f6ff"], [1, "#8fb0e3"]]); ctx.fill(); ctx.strokeStyle = dk ? "#a9c4f5" : "#5f86c9"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore(); }]); }); }
      D.raw(ctx, function(){ /* solvant à l'arrière-plan */
        ctx.save(); ctx.beginPath(); ctx.rect(0, 84, W, YC - 88); ctx.clip(); ctx.globalAlpha = dk ? 0.20 : 0.17; eau.forEach(function(m){ var px = (((m[0] + T0 * m[3]) % 1) + 1) % 1 * W, py = 96 + (((m[1] + T0 * m[4]) % 1) + 1) % 1 * (YC - 110), an = m[2] + T0 * m[5]; ctx.save(); ctx.translate(px, py); ctx.rotate(an); if (solv.value === "prot"){ D.disc(ctx, 0, 0, 8, "#d6392f"); D.disc(ctx, -7, 6, 5, "#8d9bb0"); D.disc(ctx, 7, 6, 5, "#8d9bb0"); } else if (solv.value === "apro"){ D.disc(ctx, -8, 5, 6.5, "#4a5568"); D.disc(ctx, 8, 5, 6.5, "#4a5568"); D.disc(ctx, 0, 0, 6.5, "#4a5568"); D.disc(ctx, 0, -9, 7, "#d6392f"); } else [-15, -9, -3, 3, 9, 15].forEach(function(z, i){ D.disc(ctx, z, i % 2 ? 3 : -3, 5.5, "#4a5568"); }); ctx.restore(); }); ctx.restore();
        ctx.save(); ctx.globalAlpha *= st.al; I.sort(function(a, b){ return a[0] - b[0]; }).forEach(function(z){ z[1](); });
        fleche(ctx, (C.x + B.x) / 2, (C.y + B.y) / 2 - sc * 0.3, B.x + sc * 0.05, B.y - B.r - 5, -sc * 0.75, dk ? "#ff8a80" : ROU, D.u(x, 0.02, 0.06) * (1 - D.u(x, 0.16, 0.24))); if (NU) fleche(ctx, NU.x - f * NU.r * 0.35, NU.y - NU.r - 3, C.x + f * C.r * 1.05, C.y - C.r * 0.55, f * sc * 0.45, dk ? "#8fbaff" : BR, D.u(uu, 0.02, 0.1) * (1 - D.u(uu, 0.34, 0.48))); ctx.restore(); });
      if (libre) G.nu.forEach(function(z){ D.appel(ctx, z[0], z[1], z[2] + 3, ROU, T0); });
      /* repères de la scène */
      if (chir && st.al > 0.6){ if (act === "plan"){ D.tag(ctx, "plan : ni (R) ni (S)", 20, YC - 20, {s:14.5, a:"left", c:ORX}); } else D.tag(ctx, "configuration (" + act + ")", 20, YC - 20, {s:15.5, a:"left", c:col(act)}); }
      if (!SFA.studio && !st.bouge && !libre) D.T(ctx, "glisse pour tourner", W - 20, YC - 20, {s:13, c:D.MUT, a:"right"}); if (libre) D.T(ctx, mob ? "clique un HO⁻" : "clique un HO⁻ pour attaquer", W - 20, YC - 20, {s:13.5, c:ROU, a:"right"});
      /* ---- carte du bas ---- */
      var hh = H - YC - 10; D.card(ctx, 10, YC, W - 20, hh);
      if (sl){ var fE = eFun(Ea), top = Ea > 105 ? 200 : 125, a = D.plot(ctx, {L:58, R:W - 28, T:YC + 34, B:H - 42, x0:0, x1:1, y0:-40, y1:top, xt:[[0, null], [0.5, null], [1, null]], yt:[[0, "0"], [50, "50"], [100, "100"]].concat(top > 150 ? [[150, "150"]] : [])}), R1 = [], i; for (i = 0; i <= 160; i++) R1.push([a.X(i / 160), a.Y(fE(i / 160))]);
        D.T(ctx, "énergie (kJ/mol)", 24, YC + 17, {s:13.5, c:D.INK, a:"left"}); D.T(ctx, "avancement de la réaction", a.R, H - 27, {s:13, c:D.MUT, a:"right"}); D.line(ctx, R1, dk ? "#5d7aa3" : "#a9bdd6", 3); var R2 = R1.filter(function(z, j){ return j / 160 <= x; }).concat([[a.X(x), a.Y(fE(x))]]); if (R2.length > 1) D.line(ctx, R2, CR, 3.6);
        if (!on || t >= 3.4){ var fx = a.X(0.03); D.line(ctx, [[a.X(0), a.Y(Ea)], [a.X(0.25), a.Y(Ea)]], ORX, 1.3, [4, 4]); D.arrow(ctx, fx, a.Y(0), fx, a.Y(Ea) + 1, ORX, 2, 8); D.T(ctx, D.fx(Ea, 0), fx + 6, a.Y(Ea * 0.78), {s:14.5, w:800, c:ORX, a:"left", halo:true}); D.T(ctx, mob ? "lente" : "étape 1 : lente", a.X(0.26), a.Y(Ea) - 11, {s:14, w:800, c:ORX}); D.T(ctx, mob ? "rapide" : "étape 2 : rapide", a.X(0.80), a.Y(fE(0.75)) - 12, {s:14, w:800, c:D.MUT}); D.T(ctx, "R⁺ + Br⁻", a.X(0.5), a.Y(fE(0.5)) + 16, {s:14, w:800, c:D.INK}); }
        D.dot(ctx, a.X(x), a.Y(fE(x)), BS, 7.5); }
      else { var mi = W / 2, nb = 13, pas = Math.min(15.2, (mi - 34) / nb), r0 = pas * 0.44, bas = H - 46, ec = N > 100 ? 100 / N : 1; D.line(ctx, [[mi, YC + 12], [mi, H - 20]], dk ? "#33435c" : "#dde4ec", 1.4);
        [[-1, st.L, dG], [1, st.R, dD]].forEach(function(z){ var n = Math.round(z[1] * ec), x0 = (z[0] < 0 ? 10 + (mi - 10) / 2 : mi + (W - 10 - mi) / 2) - pas * (nb - 1) / 2, co = z[2] === "S" ? BS : z[2] === "R" ? BR : "#7f93ad", i; D.T(ctx, z[0] < 0 ? (mob ? "par la gauche" : "attaque par la gauche") : (mob ? "par la droite" : "attaque par la droite"), x0 + pas * (nb - 1) / 2, YC + 18, {s:13.5, c:D.MUT});
          D.raw(ctx, function(){ D.line(ctx, [[x0 - pas * 0.7, bas + r0 + 1.5], [x0 + pas * (nb - 0.3), bas + r0 + 1.5]], dk ? "#51627d" : "#b6c2d1", 2); for (i = 0; i < n; i++){ var X = x0 + (i % nb) * pas, Y = bas - Math.floor(i / nb) * pas; D.disc(ctx, X, Y, r0, D.shade(co, -0.22)); D.disc(ctx, X - r0 * 0.12, Y - r0 * 0.14, r0 * 0.84, co); D.disc(ctx, X - r0 * 0.34, Y - r0 * 0.36, r0 * 0.28, "rgba(255,255,255,.75)"); } });
          D.seg(ctx, (chir ? [["(" + z[2] + ") : ", col(z[2])]] : []).concat([[String(z[1]), col(z[2])]]).concat(N >= 30 && N !== 100 && !mob ? [[" · " + pct(z[1]), D.MUT]] : []), x0 + pas * (nb - 1) / 2, H - 25, 16.5, "center"); });
        if (N > 100) D.T(ctx, "1 bille = 1 %", mi, YC + 36, {s:12.5, c:D.MUT, halo:true}); }
      V.end();
      /* cases et note */
      var et = x < 0.05 ? "R–Br intact" : x < 0.4 ? "étape 1 : Br⁻ part (lente)" : x < 0.6 ? "carbocation plan" : x < 0.97 ? "étape 2 : HO⁻ attaque (rapide)" : "produit"; ro.set(0, et); ro.set(1, !chir ? "pas de centre stéréogène" : act === "plan" ? "aucune (carbocation plan)" : "(" + act + ")"); ro.set(2, D.fx(Ea, 0) + " kJ/mol"); ro.set(3, "≈ " + ex(vr)); ro.set(4, "× " + D.fx(rx.value, 1) + " ([Nu⁻] sans effet)");
      var m = sub.rk === "primaire" ? "Carbocation primaire : " + sub.note + ". Les halogénoalcanes primaires réagissent en SN2, pas en SN1." : solv.value === "apol" ? "Ea(étape 1) = " + D.fx(Ea, 0) + " kJ/mol dans l'hexane : " + sv.k + "." : "Substrat " + sub.rk + " : " + sub.note + ". Solvant : " + sv.k + "."; if (chir && N >= 30 && !on) m += " Après " + N + " molécules, excès énantiomérique : " + D.nz(Math.round(Math.abs(st.L - st.R) / N * 1000) / 10, 1) + " % (0 % = racémique)." + (faceS.value === "rand" && !pair.value ? " L'écart à 50/50 est du hasard : il diminue quand N augmente." : "");
      nt(m + " <i>Groupes alkyles dessinés en une seule boule, angles idéalisés ; profil d'énergie qualitatif ; vitesse relative calculée avec Ea(CH₃Br) = 120 kJ/mol à 298 K.</i>", sub.rk === "primaire" || solv.value === "apol" ? "warn" : "ok"); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (!st.prise){ ts += dt; st.a = st.base + 0.10 * Math.sin(ts * 0.6); }
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { if (st.play){ st.xi = Math.min(1, st.xi + dt * (st.xi < 0.5 ? 0.16 : 0.32)); xi.set(Math.round(st.xi * 200) / 200); if (st.xi >= 1){ st.play = false; if (st.compte || true){ if (st.face < 0) st.L++; else st.R++; st.compte = false; } } } st.tirs = st.tirs.filter(function(z){ z[1] += dt; if (z[1] >= 0.3){ if (z[0] < 0) st.L++; else st.R++; return false; } return true; }); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 uc-L18-sn1-racemisation> */
})();
