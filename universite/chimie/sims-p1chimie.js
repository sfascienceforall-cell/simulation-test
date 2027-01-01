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
/* Chimie BA1 · lot p1-chimie (novembre 2026) — simulations SFA originales, dessinées à la main sur canevas 2D.
   ch-orbitales-3d · ch-de-broglie · ch-reaction-piston · ch-bombe-calorimetrique · ch-entropie-microetats */
(function(){
var PI = Math.PI;
/* ---------- constantes (CODATA 2018) ---------- */
var H_PL = 6.62607015e-34, M_E = 9.1093837015e-31, Q_E = 1.602176634e-19, C_L = 2.99792458e8;
var K_B = 1.380649e-23, R_GP = 8.314462618, A0_PM = 52.917721, RY_EV = 13.605693;

/* ---------- aides de dessin (préfixe p1) ---------- */
function p1shade(hex, f){
  var n = parseInt(String(hex).replace("#", ""), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(r) + "," + q(g) + "," + q(b) + ")";
}
function p1rgba(hex, a){ var n = parseInt(String(hex).replace("#", ""), 16); return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")"; }
function p1ball(ctx, x, y, r, hex, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.05);
  g.addColorStop(0, p1shade(hex, 0.78)); g.addColorStop(0.45, hex); g.addColorStop(1, p1shade(hex, -0.5));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, Math.max(r, 0.5), 0, 7); ctx.fill(); ctx.restore();
}
function p1rr(ctx, x, y, w, h, r){
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function p1ell(ctx, cx, cy, rx, ry){ ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, 2 * PI); }
/* dégradé horizontal « métal / verre » pour un cylindre vertical */
function p1cylGrad(ctx, x0, x1, cols){
  var g = ctx.createLinearGradient(x0, 0, x1, 0);
  cols.forEach(function(c, i){ g.addColorStop(i / (cols.length - 1), c); });
  return g;
}
/* cylindre vertical plein : corps + fond + couvercle elliptiques */
function p1cyl(ctx, cx, yTop, yBot, rx, ry, base, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  ctx.fillStyle = p1cylGrad(ctx, cx - rx, cx + rx, [p1shade(base, -0.45), p1shade(base, 0.25), p1shade(base, 0.6), base, p1shade(base, -0.55)]);
  ctx.beginPath(); ctx.moveTo(cx - rx, yTop); ctx.lineTo(cx - rx, yBot); ctx.ellipse(cx, yBot, rx, ry, 0, PI, 0, true); ctx.lineTo(cx + rx, yTop); ctx.closePath(); ctx.fill();
  p1ell(ctx, cx, yTop, rx, ry); ctx.fillStyle = p1shade(base, 0.35); ctx.fill();
  ctx.lineWidth = 1; ctx.strokeStyle = p1shade(base, -0.4); ctx.stroke();
  ctx.restore();
}
function p1fz(c, b){ return c.W < 440 ? Math.max(9.5, b - 1.5) : b; }
var SUPD = {"0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹", "-":"⁻"};
/* notation scientifique pour le canevas : 1,01·10²⁹ */
function p1sci(x, d){
  if (!isFinite(x)) return "—";
  if (x === 0) return "0";
  var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (Math.abs(m) >= 9.9995 && d <= 3){ m /= 10; e += 1; }
  if (e >= -2 && e <= 3) return fmtN(x, Math.max(0, d - e));
  return fmtN(m, d) + "·10" + String(e).split("").map(function(ch){ return SUPD[ch]; }).join("");
}
function fmtN(x, d){
  var s = Number(x).toFixed(d);
  if (d > 0) s = s.replace(/\.?0+$/, "");
  return s.replace("-", "−").replace(".", ",");
}
/* même chose, version HTML pour les afficheurs */
function p1sciH(x, d){
  if (!isFinite(x)) return "—";
  if (x === 0) return "0";
  var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (Math.abs(m) >= 9.9995 && d <= 3){ m /= 10; e += 1; }
  if (e >= -2 && e <= 3) return fmtN(x, Math.max(0, d - e));
  return fmtN(m, d) + "·10<sup>" + String(e).replace("-", "−") + "</sup>";
}
/* entier avec espaces fines : 126 410 606 437 752 */
function p1int(x){ return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
function p1txt(S, c, s, x, y, o){ S.draw.text(c, s, x, y, o); }

/* =====================================================================
   1. Orbitales s, p et d de l'hydrogène en 3D (L03)
   ===================================================================== */
function p1fact(n){ var f = 1; for (var i = 2; i <= n; i++) f *= i; return f; }
/* polynôme de Laguerre généralisé L_k^α(x) par récurrence */
function p1lag(k, al, x){
  if (k === 0) return 1;
  var L0 = 1, L1 = 1 + al - x;
  for (var i = 1; i < k; i++){ var L2 = ((2 * i + 1 + al - x) * L1 - (i + al) * L0) / (i + 1); L0 = L1; L1 = L2; }
  return L1;
}
/* partie radiale normée de l'hydrogène (Z = 1, r en a₀) */
function p1R(n, l, r){
  var rho = 2 * r / n, N = Math.sqrt(Math.pow(2 / n, 3) * p1fact(n - l - 1) / (2 * n * p1fact(n + l)));
  return N * Math.exp(-rho / 2) * Math.pow(rho, l) * p1lag(n - l - 1, 2 * l + 1, rho);
}
var YC0 = 0.5 / Math.sqrt(PI), YC1 = Math.sqrt(3 / (4 * PI)), YCZ = Math.sqrt(5 / (16 * PI)), YCX = Math.sqrt(15 / (4 * PI)), YCD = Math.sqrt(15 / (16 * PI)), IR2 = 1 / Math.SQRT2;
/* harmoniques sphériques réelles (x, y, z = vecteur unitaire) ; pl = normales des plans nodaux */
var P1ORB = {
  0:[{sub:"", m:"0", f:function(){ return YC0; }, mx:YC0, pl:[], ang:"aucun (le nuage est sphérique)"}],
  1:[{sub:"z", m:"0", f:function(x, y, z){ return YC1 * z; }, mx:YC1, pl:[[0, 0, 1]], ang:"plan nodal xy"},
     {sub:"x", m:"±1", f:function(x){ return YC1 * x; }, mx:YC1, pl:[[1, 0, 0]], ang:"plan nodal yz"},
     {sub:"y", m:"±1", f:function(x, y){ return YC1 * y; }, mx:YC1, pl:[[0, 1, 0]], ang:"plan nodal xz"}],
  2:[{sub:"z²", m:"0", f:function(x, y, z){ return YCZ * (3 * z * z - 1); }, mx:2 * YCZ, pl:[], cone:true, ang:"deux cônes nodaux (θ = 54,7° et 125,3°)"},
     {sub:"xz", m:"±1", f:function(x, y, z){ return YCX * x * z; }, mx:YCX / 2, pl:[[1, 0, 0], [0, 0, 1]], ang:"plans nodaux yz et xy"},
     {sub:"yz", m:"±1", f:function(x, y, z){ return YCX * y * z; }, mx:YCX / 2, pl:[[0, 1, 0], [0, 0, 1]], ang:"plans nodaux xz et xy"},
     {sub:"xy", m:"±2", f:function(x, y){ return YCX * x * y; }, mx:YCX / 2, pl:[[1, 0, 0], [0, 1, 0]], ang:"plans nodaux yz et xz"},
     {sub:"x²−y²", m:"±2", f:function(x, y){ return YCD * (x * x - y * y); }, mx:YCD, pl:[[IR2, IR2, 0], [IR2, -IR2, 0]], ang:"plans nodaux x = y et x = −y"}]
};
var LETTER = ["s", "p", "d"];

SFA.sim({
  id:"ch-orbitales-3d", ch:"L03", tag:"Orbitales",
  titre:"Orbitales s, p et d de l'hydrogène en 3D",
  resume:"Le nuage de probabilité de l'électron, tiré des vraies fonctions d'onde de l'hydrogène : fais-le tourner, coupe-le et compte ses nœuds radiaux et angulaires.",
  but:"Choisis n, ℓ puis l'orbitale (mₗ). Chaque point du nuage est une position possible de l'électron, tirée au hasard selon |ψ|² : bleu là où ψ > 0, orange là où ψ < 0. Fais tourner le nuage à la souris, active la vue en coupe pour voir les nœuds radiaux cachés à l'intérieur, et lis la probabilité radiale P(r) en dessous.",
  aRetenir:"Une orbitale est fixée par n, ℓ et mₗ (ℓ ≤ n − 1, −ℓ ≤ mₗ ≤ ℓ). Elle compte n − 1 nœuds : ℓ nœuds angulaires (plans ou cônes) et n − ℓ − 1 nœuds radiaux (sphères). Pour l'hydrogène, Eₙ = −13,6 eV/n² ne dépend que de n. Le rayon moyen ⟨r⟩ = (3n² − ℓ(ℓ + 1))·a₀/2, avec a₀ = 52,9 pm : l'orbitale grossit avec n.",
  piege:"La couleur des lobes est le signe de ψ, pas une charge : elle compte quand deux orbitales se recouvrent pour former une liaison. pₓ et p_y (et les orbitales d autres que d_z²) sont des combinaisons réelles de mₗ = +1 et −1 (ou ±2) : on ne peut pas leur attribuer un seul mₗ. Sur un nœud, la probabilité de trouver l'électron est nulle, et pourtant il occupe les deux côtés : c'est une onde stationnaire, pas une bille qui traverse.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 330 : 370), g = k.canvas(150);
    var st = {a:0.75, b:0.38, spin:true};
    var nS = k.seg("Nombre quantique principal n", [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]], "3", function(){ fixL(); rebuildM(); gen(); });
    var lS = k.seg("Nombre quantique secondaire ℓ", [["0", "0 (s)"], ["1", "1 (p)"], ["2", "2 (d)"]], "1", function(){ fixL(); rebuildM(); gen(); });
    var mS = k.select("Orbitale (mₗ)", [["0", "—"]], "0", function(){ gen(); });
    var nodT = k.toggle("Montrer les surfaces nodales", true);
    var cutT = k.toggle("Vue en coupe (tranche fine face à toi)", false);
    var spT = k.toggle("Rotation automatique", true, function(v){ st.spin = v; });
    var ro = k.readouts(["Orbitale", "Nombres quantiques", "Nœuds radiaux / angulaires", "Énergie Eₙ", "r le plus probable", "Rayon moyen ⟨r⟩"]);
    var nt = k.note("", "ok");
    var warn = "";
    function fixL(){
      var n = +nS.value, l = +lS.value;
      warn = "";
      if (l > n - 1){ warn = "Pour n = " + n + ", ℓ ne peut valoir que 0" + (n > 1 ? " à " + (n - 1) : "") + " (ℓ ≤ n − 1) : ℓ ramené à " + (n - 1) + ". "; lS.set(String(n - 1)); }
    }
    function rebuildM(){
      var n = +nS.value, l = +lS.value, el = mS.el;
      el.innerHTML = "";
      P1ORB[l].forEach(function(o, i){ var op = document.createElement("option"); op.value = String(i); op.textContent = "mₗ = " + o.m + " · " + n + LETTER[l] + o.sub + (o.m.indexOf("±") === 0 ? " (combinaison)" : ""); el.appendChild(op); });
      el.value = "0";
    }
    /* ---- nuage de points tiré selon |ψ|² ---- */
    var D = {};
    var NPOOL = phone ? 18000 : 28000, NFULL = phone ? 5500 : 9000;
    function orb(){ var l = +lS.value; return P1ORB[l][+mS.value] || P1ORB[l][0]; }
    function gen(){
      var n = +nS.value, l = +lS.value, o = orb();
      var rT = 6 * n * n + 12, M = 2400, dr = rT / M, pr = new Float64Array(M + 1), cdf = new Float64Array(M + 1), i;
      for (i = 0; i <= M; i++){ var r = i * dr, R = p1R(n, l, r); pr[i] = r * r * R * R; }
      for (i = 1; i <= M; i++) cdf[i] = cdf[i - 1] + 0.5 * (pr[i] + pr[i - 1]) * dr;
      var tot = cdf[M]; for (i = 0; i <= M; i++) cdf[i] /= tot;
      var rD = rT, imx = 0;
      for (i = 0; i <= M; i++){ if (cdf[i] >= 0.99){ rD = i * dr; break; } }
      for (i = 0; i <= M; i++) if (pr[i] > pr[imx]) imx = i;
      /* affinage du maximum (parabole sur trois points) */
      var rmp = imx * dr;
      if (imx > 0 && imx < M){ var y0 = pr[imx - 1], y1 = pr[imx], y2 = pr[imx + 1], den = y0 - 2 * y1 + y2; if (den !== 0) rmp += 0.5 * (y0 - y2) / den * dr; }
      /* nœuds radiaux : changements de signe de R, affinés par dichotomie */
      var roots = [], prev = p1R(n, l, dr);
      for (i = 2; i <= M; i++){
        var cur = p1R(n, l, i * dr);
        if (prev * cur < 0){ var a = (i - 1) * dr, b = i * dr; for (var it = 0; it < 50; it++){ var mid = 0.5 * (a + b); if (p1R(n, l, a) * p1R(n, l, mid) <= 0) b = mid; else a = mid; } roots.push(0.5 * (a + b)); }
        prev = cur;
      }
      D = {n:n, l:l, o:o, M:M, dr:dr, pr:pr, cdf:cdf, rD:rD, rmp:rmp, roots:roots, pmax:pr[imx]};
      D.X = new Float32Array(NPOOL); D.Y = new Float32Array(NPOOL); D.Z = new Float32Array(NPOOL); D.G = new Int8Array(NPOOL);
      for (i = 0; i < NPOOL; i++) samp(i);
      k.redraw();
    }
    function samp(i){
      var u = Math.random(), cdf = D.cdf, lo = 0, hi = D.M;
      while (hi - lo > 1){ var md = (lo + hi) >> 1; if (cdf[md] < u) lo = md; else hi = md; }
      var f = cdf[hi] > cdf[lo] ? (u - cdf[lo]) / (cdf[hi] - cdf[lo]) : 0, r = (lo + f) * D.dr;
      var o = D.o, x, y, z, Y, m2 = o.mx * o.mx;
      for (var t = 0; t < 400; t++){
        z = 2 * Math.random() - 1; var ph = 2 * PI * Math.random(), s = Math.sqrt(1 - z * z); x = s * Math.cos(ph); y = s * Math.sin(ph);
        Y = o.f(x, y, z); if (Math.random() * m2 <= Y * Y) break;
      }
      D.X[i] = x * r; D.Y[i] = y * r; D.Z[i] = z * r; D.G[i] = p1R(D.n, D.l, r) * Y >= 0 ? 1 : -1;
    }
    /* ---- vue : glisser pour tourner ---- */
    c.pointer(function(type, p){
      if (type === "down"){ st.lx = p.x; st.ly = p.y; st.drag = true; }
      if (type === "drag" && st.lx != null){ st.a += (p.x - st.lx) * 0.011; st.b = Math.max(-1.5, Math.min(1.5, st.b + (p.y - st.ly) * 0.011)); st.lx = p.x; st.ly = p.y; if (st.spin){ st.spin = false; spT.set(false); } k.redraw(); }
      if (type === "up"){ st.lx = null; st.drag = false; }
    });
    c.cv.style.cursor = "grab";
    var lp = k.loop(function(dt){
      if (st.spin && !st.drag) st.a += dt * 0.38;
      /* le nuage « vit » : une petite part des positions est remesurée à chaque image */
      if (D.X) for (var j = 0; j < 140; j++) samp((Math.random() * NPOOL) | 0);
      k.redraw();
    });
    lp.play();
    /* rotation : coordonnées physiques (x, y, z) → écran (x vers toi, y à droite, z en haut) */
    var ca, sa, cb, sb;
    function R3(x, y, z){
      var X = y, Y = z, Z = x, x1 = X * ca + Z * sa, z1 = -X * sa + Z * ca;
      return [x1, Y * cb - z1 * sb, Y * sb + z1 * cb];
    }
    function nameAt(ctx, x, y, main, sub, size, col){
      ctx.save(); ctx.fillStyle = col; ctx.textBaseline = "alphabetic"; ctx.textAlign = "left";
      ctx.font = "800 " + size + "px Mulish, system-ui, sans-serif"; ctx.fillText(main, x, y);
      var w = ctx.measureText(main).width;
      ctx.font = "800 " + Math.round(size * 0.6) + "px Mulish, system-ui, sans-serif"; ctx.fillText(sub, x + w + 1, y + size * 0.22);
      ctx.restore();
    }
    var lastNote = "";
    k.draw(function(){
      if (!D.X) return;
      var ctx = c.ctx, W = c.W, H = c.H, i;
      ca = Math.cos(st.a); sa = Math.sin(st.a); cb = Math.cos(st.b); sb = Math.sin(st.b);
      /* fond : chambre sombre */
      var bg = ctx.createRadialGradient(W / 2, H * 0.45, 10, W / 2, H / 2, Math.max(W, H) * 0.75);
      bg.addColorStop(0, "#1d2c4f"); bg.addColorStop(0.6, "#0d1730"); bg.addColorStop(1, "#060b18");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      var cx = W / 2, cy = H / 2 + (phone ? 14 : 8), rD = D.rD, sc = Math.min(W * 0.92, H) * 0.5 / rD, persp = rD * 5.5;
      function P(v){ var s = 1 / (1 - v[2] / persp); return {x:cx + v[0] * sc * s, y:cy - v[1] * sc * s, z:v[2], s:s}; }
      /* axes */
      var LA = rD * 1.05;
      [[[1, 0, 0], "x"], [[0, 1, 0], "y"], [[0, 0, 1], "z"]].forEach(function(a){
        var p0 = P(R3(-LA * a[0][0], -LA * a[0][1], -LA * a[0][2])), p1 = P(R3(LA * a[0][0], LA * a[0][1], LA * a[0][2]));
        ctx.save(); ctx.strokeStyle = "rgba(200,215,240,.28)"; ctx.lineWidth = 1; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke(); ctx.restore();
        p1txt(S, c, a[1], p1.x + (p1.x - cx) * 0.06, p1.y + (p1.y - cy) * 0.06, {size:13, color:"rgba(220,230,250,.85)", math:true, italic:true});
      });
      /* points : moitié arrière, surfaces nodales, moitié avant */
      var cut = cutT.value, slab = rD * 0.075, n0 = cut ? NPOOL : NFULL;
      var back = [], front = [];
      for (i = 0; i < n0; i++){
        var v = R3(D.X[i], D.Y[i], D.Z[i]);
        if (cut && Math.abs(v[2]) > slab) continue;
        var pp = P(v);
        (v[2] < 0 ? back : front).push(pp.x, pp.y, D.G[i]);
      }
      function dots(arr, alpha, sz){
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        ["#3d8bff", "#ff7a2f"].forEach(function(col, k2){
          var sg = k2 === 0 ? 1 : -1; ctx.fillStyle = p1rgba(col, alpha);
          for (var j = 0; j < arr.length; j += 3) if (arr[j + 2] === sg) ctx.fillRect(arr[j] - sz / 2, arr[j + 1] - sz / 2, sz, sz);
        });
        ctx.restore();
      }
      var szB = cut ? 2.3 : 1.7, szF = cut ? 2.6 : 2.1;
      dots(back, cut ? 0.75 : 0.42, szB);
      /* noyau */
      S.draw.glow(c, cx, cy, 9, "#ffe08a", 0.9); p1ball(ctx, cx, cy, 2.6, "#ffd34d");
      if (nodT.value){
        ctx.save();
        /* nœuds radiaux : sphères */
        D.roots.forEach(function(r0){
          ctx.beginPath(); ctx.arc(cx, cy, r0 * sc, 0, 2 * PI);
          ctx.fillStyle = "rgba(255,214,102,.05)"; ctx.fill();
          ctx.setLineDash([6, 4]); ctx.lineWidth = 1.6; ctx.strokeStyle = "rgba(255,214,102,.85)"; ctx.stroke();
        });
        ctx.setLineDash([]);
        /* nœuds angulaires : plans */
        var Lp = rD * 0.95;
        D.o.pl.forEach(function(nv){
          var u = Math.abs(nv[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1];
          var e1 = [nv[1] * u[2] - nv[2] * u[1], nv[2] * u[0] - nv[0] * u[2], nv[0] * u[1] - nv[1] * u[0]], l1 = Math.hypot(e1[0], e1[1], e1[2]);
          e1 = [e1[0] / l1, e1[1] / l1, e1[2] / l1];
          var e2 = [nv[1] * e1[2] - nv[2] * e1[1], nv[2] * e1[0] - nv[0] * e1[2], nv[0] * e1[1] - nv[1] * e1[0]];
          ctx.beginPath();
          [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(function(sg, j){
            var q = P(R3(Lp * (sg[0] * e1[0] + sg[1] * e2[0]), Lp * (sg[0] * e1[1] + sg[1] * e2[1]), Lp * (sg[0] * e1[2] + sg[1] * e2[2])));
            if (j) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y);
          });
          ctx.closePath(); ctx.fillStyle = "rgba(255,214,102,.09)"; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = "rgba(255,214,102,.6)"; ctx.stroke();
        });
        /* cônes nodaux de d_z² : tan θ = √2 */
        if (D.o.cone){
          var hc = rD * 0.62, rc = hc * Math.SQRT2;
          [-1, 1].forEach(function(sg){
            ctx.beginPath();
            for (var j = 0; j <= 48; j++){ var t = j / 48 * 2 * PI, q = P(R3(rc * Math.cos(t), rc * Math.sin(t), sg * hc)); if (j) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }
            ctx.fillStyle = "rgba(255,214,102,.07)"; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = "rgba(255,214,102,.65)"; ctx.stroke();
            for (var j2 = 0; j2 < 8; j2++){ var t2 = j2 / 8 * 2 * PI, q2 = P(R3(rc * Math.cos(t2), rc * Math.sin(t2), sg * hc)); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(q2.x, q2.y); ctx.strokeStyle = "rgba(255,214,102,.3)"; ctx.stroke(); }
          });
        }
        ctx.restore();
      }
      dots(front, cut ? 0.85 : 0.55, szF);
      /* nom de l'orbitale */
      var n = D.n, l = D.l, o = D.o;
      nameAt(ctx, 14, phone ? 34 : 40, n + LETTER[l], o.sub, phone ? 26 : 32, "#ffffff");
      p1txt(S, c, "n = " + n + " · ℓ = " + l + " · mₗ = " + o.m, 15, phone ? 52 : 60, {size:p1fz(c, 12.5), color:"#c7d3ea", align:"left", weight:700});
      /* barre d'échelle */
      var nice = [10, 20, 50, 100, 200, 500, 1000], Lpm = 50;
      for (i = 0; i < nice.length; i++){ if (nice[i] / A0_PM * sc >= 45){ Lpm = nice[i]; break; } }
      var Lpx = Lpm / A0_PM * sc, by = H - 16;
      ctx.save(); ctx.strokeStyle = "#e9eef8"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(14, by - 4); ctx.lineTo(14, by); ctx.lineTo(14 + Lpx, by); ctx.lineTo(14 + Lpx, by - 4); ctx.stroke(); ctx.restore();
      p1txt(S, c, Lpm + " pm", 14 + Lpx / 2, by - 11, {size:p1fz(c, 11.5), color:"#e9eef8"});
      /* légende */
      var lx = W - (phone ? 92 : 104), ly = H - 50;
      ctx.save(); ctx.fillStyle = "rgba(6,11,24,.55)"; p1rr(ctx, lx - 8, ly - 12, phone ? 88 : 98, 54, 7); ctx.fill(); ctx.restore();
      [["#3d8bff", "ψ > 0"], ["#ff7a2f", "ψ < 0"]].forEach(function(it, j){ S.draw.dot(c, lx + 4, ly + j * 16, 3.5, it[0]); p1txt(S, c, it[1], lx + 14, ly + j * 16, {size:p1fz(c, 11.5), color:"#e9eef8", align:"left", math:true}); });
      ctx.save(); ctx.strokeStyle = "rgba(255,214,102,.9)"; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(lx - 2, ly + 32); ctx.lineTo(lx + 10, ly + 32); ctx.stroke(); ctx.restore();
      p1txt(S, c, "nœud", lx + 14, ly + 32, {size:p1fz(c, 11.5), color:"#e9eef8", align:"left"});
      p1txt(S, c, "glisse pour tourner", W - 12, 16, {size:p1fz(c, 11), color:"rgba(199,211,234,.75)", align:"right", weight:600});
      if (cut) p1txt(S, c, "coupe : tranche de " + fmtN(2 * slab * A0_PM, 0) + " pm d'épaisseur", W - 12, 32, {size:p1fz(c, 11), color:"#ffd666", align:"right", weight:700});

      /* ---- probabilité radiale P(r) = r²R² ---- */
      g.clear();
      var gx = g.ctx, xmax = rD * 1.12 * A0_PM, toY = 100 / A0_PM; /* P(r) par 100 pm */
      var ax = S.draw.axes(g, {x0:0, x1:xmax, y0:0, y1:D.pmax * toY * 1.22, xl:"r (pm)", yl:"P(r) par 100 pm", l:46, b:30, t:10, r:14});
      gx.save(); gx.beginPath();
      var step = Math.max(1, Math.floor(D.M / 600));
      gx.moveTo(ax.X(0), ax.Y(0));
      for (i = 0; i <= D.M; i += step){ var rp = i * D.dr * A0_PM; if (rp > xmax) break; gx.lineTo(ax.X(rp), ax.Y(D.pr[i] * toY)); }
      gx.lineTo(ax.X(Math.min(xmax, D.M * D.dr * A0_PM)), ax.Y(0)); gx.closePath();
      var gg = gx.createLinearGradient(0, ax.T, 0, ax.B); gg.addColorStop(0, "rgba(47,111,214,.45)"); gg.addColorStop(1, "rgba(47,111,214,.06)");
      gx.fillStyle = gg; gx.fill(); gx.lineWidth = 2.2; gx.strokeStyle = "#1f4b9e"; gx.stroke(); gx.restore();
      S.draw.line(g, ax.X(D.rmp * A0_PM), ax.T + 4, ax.X(D.rmp * A0_PM), ax.B, "#c26a0c", 1.4, [5, 4]);
      var rmpTxt = "r max = " + fmtN(D.rmp * A0_PM, 0) + " pm", rx0 = ax.X(D.rmp * A0_PM) + 5, alR = rx0 > g.W - 110 ? "right" : "left";
      p1txt(S, g, rmpTxt, alR === "left" ? rx0 : rx0 - 10, ax.T + 8, {size:p1fz(g, 11), color:"#c26a0c", align:alR, halo:true});
      D.roots.forEach(function(r0){ S.draw.dot(g, ax.X(r0 * A0_PM), ax.Y(0), 5, "#c0321d"); });
      if (D.roots.length) p1txt(S, g, "● nœud radial", ax.R - 2, ax.T + 24, {size:p1fz(g, 10.5), color:"#c0321d", align:"right", halo:true});
      var rm = (3 * n * n - l * (l + 1)) / 2;
      gx.save(); gx.fillStyle = "#24775a"; gx.beginPath(); var xm = ax.X(rm * A0_PM); gx.moveTo(xm, ax.B - 1); gx.lineTo(xm - 5, ax.B - 10); gx.lineTo(xm + 5, ax.B - 10); gx.closePath(); gx.fill(); gx.restore();
      p1txt(S, g, "⟨r⟩", xm, ax.B - 17, {size:11, color:"#24775a", halo:true});

      /* ---- afficheurs ---- */
      ro.set(0, n + LETTER[l] + (o.sub ? "<sub>" + o.sub + "</sub>" : ""));
      ro.set(1, "n = " + n + ", ℓ = " + l + ", mₗ = " + o.m);
      ro.set(2, (n - l - 1) + " / " + l);
      ro.set(3, S.fmt(-RY_EV / (n * n), 2) + " eV");
      ro.set(4, S.fmt(D.rmp * A0_PM, 0) + " pm");
      ro.set(5, S.fmt(rm * A0_PM, 0) + " pm");
      var rad = D.roots.length ? (D.roots.length === 1 ? "Nœud radial (sphère) à r = " : "Nœuds radiaux (sphères) à r = ") + D.roots.map(function(r0){ return S.fmt(r0, 2) + " a₀ (" + S.fmt(r0 * A0_PM, 0) + " pm)"; }).join(" et ") + ". " : "Aucun nœud radial. ";
      var msg = warn + rad + "Angulaire : " + o.ang + ". Total : " + (n - 1) + " nœud" + (n - 1 > 1 ? "s" : "") + " = n − 1." + (o.m.indexOf("±") === 0 ? " Cette orbitale réelle combine mₗ = +" + o.m.slice(1) + " et −" + o.m.slice(1) + "." : "");
      if (msg !== lastNote){ nt.set(msg, warn ? "warn" : "ok"); lastNote = msg; }
    });
    rebuildM(); gen();
  }
});

/* =====================================================================
   2. Électron ou balle de tennis : longueur d'onde de de Broglie (c01)
   ===================================================================== */
var D_GR = [0.213e-9, 0.123e-9], L_TUBE = 0.135, M_BALL = 0.058, D_BALL = 0.067;
function p1lambdaE(U){ return H_PL / Math.sqrt(2 * M_E * Q_E * U); }
function p1ring(U, d){ var s = p1lambdaE(U) / (2 * d); return s >= 1 ? NaN : L_TUBE * Math.tan(2 * Math.asin(s)); }

/* <v8 ch-de-broglie> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : les électrons tombent un à un sur l'écran et dessinent des anneaux ; λ à l'échelle des plans du graphite ; puis la balle de tennis */
SFA.sim({
  id:"ch-de-broglie", ch:"c01", tag:"Dualité onde-corpuscule",
  titre:"Électron ou balle de tennis : la longueur d'onde de de Broglie",
  resume:"Des électrons traversent une feuille de graphite : chacun fait un point sur l'écran, et tous ensemble dessinent des anneaux de diffraction. La balle de tennis, elle, ne diffracte jamais.",
  but:"Regarde les impacts s'accumuler : un électron = un point, des milliers = des anneaux. Attrape l'anneau extérieur (ou le bouton de la haute tension) et tire : les anneaux se resserrent quand U augmente, car λ diminue. Puis passe à la balle de tennis et change sa vitesse.",
  aRetenir:"Toute particule de quantité de mouvement p a une longueur d'onde λ = h/p (de Broglie). Un électron accéléré sous U a une énergie cinétique eU, donc p = √(2meU) et λ = h/√(2meU) ≈ 1,23 nm/√(U en V). Les anneaux viennent de la réflexion de Bragg sur les plans du graphite : 2d·sin θ = λ. Pour une balle de 58 g à 50 m/s, λ ≈ 2·10⁻³⁴ m : rien d'ondulatoire n'est observable à notre échelle. C'est parce que l'électron se comporte aussi comme une onde qu'on le décrit, dans l'atome, par des orbitales.",
  piege:"La formule non relativiste suffit tant que eU ≪ mc² = 511 keV : à 10 kV l'erreur sur λ n'atteint que 0,5 %. Les anneaux sont plus petits quand U monte (λ plus courte) : ce n'est pas l'inverse. Et la longueur d'onde de la balle n'est pas « petite mais mesurable » : elle est environ 3·10³² fois plus petite que la balle elle-même (à 50 m/s).",
  build:function(k, S){
    var VH = 620, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 26.5, NI = 2400, TV = 0.75, VERT = "#0f7a5c";
    var st = {T:0, n:NI, mode:0, bal:0, drag:null, lam:1, tb:0};
    var mo = k.seg("Ce qu'on lance", [["e", "des électrons"], ["b", "une balle de tennis"]], "e", function(v){ stop(); st.mode = v === "b" ? 1 : 0; });
    var uS = k.slider("Tension d'accélération U", 1.5, 10, 0.1, 4, "kV", function(){ stop(); vers(0); });
    var vS = k.slider("Vitesse de la balle de tennis", 5, 70, 1, 50, "m/s", function(){ stop(); vers(1); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["λ de l'électron", "Vitesse de l'électron", "Rayon de l'anneau 1 (d = 0,213 nm)", "Rayon de l'anneau 2 (d = 0,123 nm)", "Écart dû à la relativité", "λ de la balle de tennis"]), nt = D.note(k);
    k.note("Montage : feuille de graphite, écran à L = 13,5 cm (supposé plan), anneaux de rayon R = L·tan 2θ. Le tube, l'écran et λ sont dessinés à l'échelle ; les impacts sont tirés au hasard. Balle : m = 58 g, diamètre 6,7 cm. h = 6,626·10⁻³⁴ J·s ; mₑ = 9,109·10⁻³¹ kg ; e = 1,602·10⁻¹⁹ C.", "");
    /* tirage reproductible des impacts : anneau (0 centre, 1, 2), angle, écart radial (cm) */
    var IM = [], gr = 12345; function rnd(){ gr = (gr * 16807) % 2147483647; return gr / 2147483647; }
    for (var z0 = 0; z0 < NI; z0++){ var u0 = rnd(), g0 = Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2832 * rnd()); IM.push([u0 < 0.16 ? 0 : u0 < 0.58 ? 1 : 2, 6.2832 * rnd(), g0 * 0.075]); }
    function vers(m){ st.mode = m; mo.set(m ? "b" : "e"); }
    function stop(){ if (demo.on){ st.n = NI; st.lam = 1; if (st.mode === 0) uS.set(Math.round(uS.value * 10) / 10); } demo.stop(); }
    function start(){ vers(0); uS.set(4); vS.set(50); drive(0); }
    function tl(i){ return 0.25 + 0.34 * i; }   /* départ du i-ème électron, au début de la démo */
    function drive(t){ var i, m = t >= 18 ? 1 : 0; st.n = 0; if (t < 4.6){ for (i = 0; i < 14; i++) if (t >= tl(i) + TV) st.n = i + 1; } else st.n = Math.round(D.lerp(11, NI, Math.pow(D.u(t, 4.6, 8.4), 1.7)));
      uS.set(D.lerp(4, 10, D.ease(D.u(t, 12.4, 14.6)))); if (m !== st.mode) vers(m); st.bal = D.u(t, 18, 18.7); st.lam = D.u(t, 8.2, 8.8); st.tb = t - 18.7; }
    function f(v, d){ return D.fx(v, d); }
    function sci(x, d){ var e = Math.floor(Math.log10(x)), m = +(x / Math.pow(10, e)).toFixed(d); if (m >= 10){ m /= 10; e++; } return f(m, d) + "·10^{" + String(e).replace("-", "−") + "}"; }
    function htm(s){ return s.replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>"); }
    function calc(){ var U = uS.value * 1000, l = p1lambdaE(U); return {U:U, l:l, pm:l * 1e12, v:Math.sqrt(2 * Q_E * U / M_E), R1:p1ring(U, D_GR[0]) * 100, R2:p1ring(U, D_GR[1]) * 100, rel:(Math.sqrt(1 + Q_E * U / (2 * M_E * C_L * C_L)) - 1) * 100, lb:H_PL / (M_BALL * vS.value)}; }
    function titre(t){ return D.titre(t, [
      [0, "L'électron est-il une bille ?", ["on en tire à travers une feuille de graphite", "on en tire à travers du graphite"]],
      [1.7, "Chaque électron fait un point", ["il arrive à un endroit précis, comme une particule", "il arrive à un endroit précis"], D.BLUE],
      [4.7, "Tous ensemble : des anneaux !", ["c'est une figure de diffraction, comme pour une onde", "une figure de diffraction, comme une onde"], VERT],
      [8.2, [["λ = h/p ≈ 19,4 pm", D.RED]], ["longueur d'onde de de Broglie, pour U = 4 kV", "de Broglie, pour U = 4 kV"]],
      [12, "On monte à 10 kV", ["électrons plus rapides : p augmente, donc λ diminue", "p augmente, donc λ diminue"], D.OTX],
      [14.7, [["λ ≈ 12,3 pm", D.RED], [" : anneaux resserrés", D.INK]], ["le rayon R_{1} passe de 1,23 à 0,78 cm"], VERT],
      [18, "Et une balle de tennis ?", ["58 g à 50 m/s, à travers une ouverture", "58 g à 50 m/s"]],
      [20.4, [["λ ≈ 2,3·10^{−34} m", D.RED]], ["environ 3·10^{32} fois plus petite que la balle", "3·10^{32} fois plus petite que la balle"]],
      [23.6, "Aucun anneau : λ est trop petite", ["l'onde ne se voit qu'à l'échelle des atomes", "l'onde ne se voit qu'à l'échelle des atomes"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), e = st.mode === 0, B = G.sc, onR = e && G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 20 || e && B && Math.abs(Math.hypot(p.x - B[0], p.y - B[1]) - G.r2) < 9, onK = e && G.k && Math.hypot(p.x - G.k[0], p.y - G.k[1]) < 24;
      if (type === "move"){ c.cv.style.cursor = onR ? "grab" : onK ? "ew-resize" : !e && D.inBox(G.A, p) ? "pointer" : "default"; return; }
      if (type === "down"){ if (onR){ stop(); st.drag = {m:"r"}; } else if (onK){ stop(); st.drag = {m:"k", x:p.x, v:uS.value}; } else if (!e && D.inBox(G.A, p)){ stop(); st.tb = 0; } }
      if (type !== "up" && st.drag){ if (st.drag.m === "r"){ var R = D.clamp(Math.hypot(p.x - B[0], p.y - B[1]) / B[2], 0.3, 4) / 100, l = 2 * D_GR[1] * Math.sin(0.5 * Math.atan(R / L_TUBE)); uS.set(Math.round(H_PL * H_PL / (2 * M_E * Q_E * l * l) / 100) / 10); } else uS.set(Math.round((st.drag.v + (p.x - st.drag.x) * 0.05) * 10) / 10); }
      if (type === "up") st.drag = null; render(); });
    /* ---- dessin ---- */
    function balle(ctx, x, y, r, a){ D.raw(ctx, function(){ ctx.save(); ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.1, [[0, "#f4ff9a"], [0.5, "#d3ea3c"], [1, "#93a81c"]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.clip(); ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = Math.max(1.2, r * 0.1); [[-1.25, 1], [1.25, 1]].forEach(function(z){ ctx.beginPath(); ctx.arc(z[0] * r, 0, r * 0.95, 0, 6.2832); ctx.stroke(); }); ctx.restore(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), r = calc(), on = demo.on, t = demo.t, i, bal = st.bal, aE = D.u(bal, 0.5, 0), aB = D.u(bal, 0.5, 1), bl = on ? st.mode === 1 : st.mode === 1;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (bl) D.head(ctx, W, [["λ ≈ " + sci(r.lb, 1) + " m", D.RED]], ["balle de 58 g à " + vS.value + " m/s : " + sci(D_BALL / r.lb, 1) + " fois moins que sa taille", sci(D_BALL / r.lb, 1) + " fois moins que la balle"]);
      else D.head(ctx, W, [["λ = h/p ≈ " + f(r.pm, 1) + " pm", D.RED]], ["électrons accélérés sous " + f(uS.value, 1) + " kV : v ≈ " + sci(r.v, 2) + " m/s", "sous " + f(uS.value, 1) + " kV : v ≈ " + sci(r.v, 2) + " m/s"]);
      /* ======== A : le tube, vu de côté ======== */
      var yA = 90, hA = 196, yB = yA + hA + 8, hB = 206, yC = yB + hB + 8, hC = 610 - yC; G.A = [10, yA, W - 10, yA + hA]; D.card(ctx, 10, yA, W - 20, hA); D.card(ctx, 10, yB, W - 20, hB); D.card(ctx, 10, yC, W - 20, hC);
      if (aE > 0){ ctx.save(); ctx.globalAlpha = aE;
        var cy = yA + 92, x0 = 22, x1 = W - 24, Rb = Math.min(80, (x1 - x0) * 0.27), nr = 15, bx = x1 - Rb, xf = bx - Math.sqrt(Rb * Rb - nr * nr), xs = bx + Rb * 0.62, pc = (xs - xf) / 13.5, xc = x0 + 24, xa = D.lerp(xc, xf, 0.5), hs = Math.sqrt(Rb * Rb - Math.pow(xs - bx, 2)) - 5, lu = D.clamp(st.n / NI * 2.2, 0, 1);
        D.raw(ctx, function(){ /* verre */
          ctx.save(); ctx.fillStyle = dk ? "rgba(0,0,0,.35)" : "rgba(15,27,45,.12)"; ctx.beginPath(); ctx.ellipse(bx, cy + Rb + 9, Rb * 0.75, 4, 0, 0, 6.2832); ctx.fill(); ctx.restore();
          ctx.beginPath(); var a0 = Math.asin(nr / Rb); ctx.moveTo(xf, cy - nr); ctx.lineTo(x0 + 8, cy - nr); ctx.quadraticCurveTo(x0, cy - nr, x0, cy - nr + 8); ctx.lineTo(x0, cy + nr - 8); ctx.quadraticCurveTo(x0, cy + nr, x0 + 8, cy + nr); ctx.lineTo(xf, cy + nr); ctx.arc(bx, cy, Rb, Math.PI - a0, Math.PI + a0, true); ctx.closePath();
          ctx.fillStyle = dk ? D.rad(ctx, bx - 20, cy - 30, 10, Rb * 1.3, [[0, "rgba(150,190,240,.16)"], [1, "rgba(90,130,190,.10)"]]) : D.rad(ctx, bx - 20, cy - 30, 10, Rb * 1.3, [[0, "#ffffff"], [1, "#dde8f3"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8fa6c8" : "#6f8299"; ctx.lineWidth = 2; ctx.stroke();
          /* écran fluorescent, vu par la tranche */
          ctx.save(); ctx.translate(xs, cy); D.rr(ctx, 0, -hs, 5, 2 * hs, 2.5); ctx.fillStyle = dk ? "#1f5a3c" : "#2f7d58"; ctx.fill(); ctx.restore(); });
        /* faisceaux vers les anneaux : deux cônes */
        D.raw(ctx, function(){ [[r.R2, 0.15], [r.R1, 0.22]].forEach(function(z){ var y = z[0] * pc; ctx.fillStyle = "rgba(38,160,100," + z[1] * lu * (dk ? 1.3 : 1) + ")"; ctx.beginPath(); ctx.moveTo(xf, cy); ctx.lineTo(xs, cy - y); ctx.lineTo(xs, cy + y); ctx.closePath(); ctx.fill(); });
          ctx.strokeStyle = "rgba(60,150,240," + 0.5 * lu + ")"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xc, cy); ctx.lineTo(xf, cy); ctx.stroke(); });
        /* cathode, anode, graphite */
        D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, xc, cy, 1, 15, [[0, "rgba(255,150,50,.85)"], [1, "rgba(255,150,50,0)"]]); ctx.fillRect(xc - 15, cy - 14, 30, 28); D.line(ctx, [[x0 + 2, cy - 5], [xc - 4, cy - 5], [xc + 2, cy - 2], [xc - 4, cy + 1], [xc + 2, cy + 4], [xc - 4, cy + 6], [x0 + 2, cy + 6]], "#d9701a", 2.2);
          [-1, 1].forEach(function(q){ D.rr(ctx, xa - 9, q < 0 ? cy - nr + 2 : cy + 5, 18, nr - 7, 2); ctx.fillStyle = D.lin(ctx, 0, cy - nr, 0, cy + nr, [[0, "#8a95a3"], [0.4, "#eef1f5"], [1, "#6c7785"]]); ctx.fill(); ctx.strokeStyle = "#55626f"; ctx.lineWidth = 1; ctx.stroke(); });
          for (i = -2; i <= 2; i++){ D.disc(ctx, xf - 2, cy + i * 5.4, 2.7, dk ? "#c3cfe0" : "#2b3646"); D.disc(ctx, xf + 2.6, cy + i * 5.4 + 2.7, 2.7, dk ? "#97a6bd" : "#4a586b"); } });
        /* électrons en vol */
        function vol(u, im){ var R = (im[0] === 0 ? im[2] : (im[0] === 1 ? r.R1 : r.R2) + im[2]) * pc, ye = cy - R * Math.sin(im[1]), uf = 0.5, x, y; if (u < uf){ x = D.lerp(xc + 4, xf, u / uf); y = cy; } else { x = D.lerp(xf, xs, (u - uf) / (1 - uf)); y = D.lerp(cy, ye, (u - uf) / (1 - uf)); } return [x, y]; }
        D.raw(ctx, function(){ var P, col = dk ? "#7fc0ff" : "#1a6fd0", j; if (on && t < 5.2){ for (i = 0; i < 15; i++){ var u = (t - tl(i)) / TV; if (u > 0 && u < 1){ P = vol(u, IM[i]); D.disc(ctx, P[0], P[1], 7, "rgba(70,150,240,.22)"); D.disc(ctx, P[0], P[1], 3.8, col); } else if (u >= 1 && u < 1.5){ P = vol(1, IM[i]); D.disc(ctx, P[0], P[1], 4 + 14 * (u - 1), "rgba(70,220,130," + (0.8 - 1.6 * (u - 1)) + ")"); } } }
          if (!on || t >= 4.9) for (j = 0; j < 46; j++){ var sp = 1.1 * Math.sqrt(r.U / 4000), w = (j / 46 + st.T * sp) , cyc = Math.floor(w); P = vol(w - cyc, IM[(j * 31 + cyc * 7) % NI]); D.disc(ctx, P[0], P[1], 2.3, col); } });
        /* étiquettes et alimentation */
        D.T(ctx, "canon à électrons", x0, yA + 18, {s:13, w:800, a:"left"}); D.T(ctx, "graphite", xf - (mob ? 4 : 2), cy - nr - 13, {s:13, w:800, a:mob ? "right" : "center", c:D.INK, halo:true}); D.T(ctx, "écran", xs - 7, cy - hs * 0.75, {s:13, w:800, a:"right", c:VERT, halo:true});
        var bw = Math.min(150, xf - x0 - 10), by = yA + hA - 62, bh = 48, kx = x0 + bw - 23, ky = by + bh / 2; ctx.save(); ctx.strokeStyle = D.RED; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xa, cy + nr - 2); var wx = Math.min(xa - 8, x0 + bw - 12); ctx.bezierCurveTo(xa, by + 2, wx, by - 20, wx, by + 1); ctx.stroke(); ctx.restore();
        D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; } D.rr(ctx, x0, by, bw, bh, 8); ctx.fillStyle = D.lin(ctx, 0, by, 0, by + bh, [[0, "#51617a"], [1, "#2a3547"]]); ctx.fill(); ctx.restore(); D.rr(ctx, x0 + 6, by + 6, bw - 50, 24, 4); ctx.fillStyle = dk ? "#173a2c" : "#e4f5e6"; ctx.fill(); D.fit(ctx, [f(uS.value, 1) + " kV"], x0 + 6 + (bw - 50) / 2, by + 18.5, bw - 54, {s:17, w:800, c:dk ? "#c9f3d6" : "#123a24"}); D.fit(ctx, ["haute tension U", "tension U"], x0 + 6 + (bw - 50) / 2, by + 39, bw - 48, {s:12.3, w:700, c:"#dfe8f6"});
          D.disc(ctx, kx, ky, 15, "#1d2737"); ctx.fillStyle = D.rad(ctx, kx - 4, ky - 5, 1, 15, [[0, "#f4f6f9"], [1, "#8a95a3"]]); ctx.beginPath(); ctx.arc(kx, ky, 12.5, 0, 6.2832); ctx.fill(); var ka = -2.36 + (uS.value - 1.5) / 8.5 * 4.71 - 1.57; D.line(ctx, [[kx + Math.cos(ka) * 3, ky + Math.sin(ka) * 3], [kx + Math.cos(ka) * 11, ky + Math.sin(ka) * 11]], "#c8372d", 3); });
        G.k = [kx, ky]; ctx.restore();
        /* ======== B : l'écran vu de face ======== */
        ctx.save(); ctx.globalAlpha = aE; var R0 = 86, ex = 10 + 12 + R0, ey = yB + hB / 2, px = R0 / 4; G.sc = [ex, ey, px]; G.r2 = r.R2 * px;
        D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; } D.disc(ctx, ex, ey, R0 + 4, dk ? "#8fa6c8" : "#8593a5"); ctx.restore(); ctx.fillStyle = D.rad(ctx, ex, ey, 4, R0, [[0, "#12352a"], [1, "#071a13"]]); ctx.beginPath(); ctx.arc(ex, ey, R0, 0, 6.2832); ctx.fill(); ctx.save(); ctx.clip();
          [[0, 0.5], [r.R1, 0.55], [r.R2, 0.4]].forEach(function(z, j){ var q = z[0] * px, w = 0.17 * px * (j ? 1.3 : 2.2); ctx.save(); ctx.globalAlpha *= z[1] * lu; if (!j){ ctx.fillStyle = D.rad(ctx, ex, ey, 0, w * 2.2, [[0, "rgba(190,255,205,1)"], [1, "rgba(80,255,140,0)"]]); ctx.beginPath(); ctx.arc(ex, ey, w * 2.2, 0, 6.2832); ctx.fill(); } else for (var m = 3; m > 0; m--){ ctx.strokeStyle = "rgba(90,245,140,.33)"; ctx.lineWidth = w * m * 0.8; ctx.beginPath(); ctx.arc(ex, ey, q, 0, 6.2832); ctx.stroke(); } ctx.restore(); });
          var few = st.n < 60, s0 = few ? 3.3 : 0.95; ctx.fillStyle = few ? "#c9ffd6" : "rgba(175,255,195,.8)"; for (i = 0; i < st.n; i++){ var im = IM[i], R = (im[0] === 0 ? im[2] * 1.2 : (im[0] === 1 ? r.R1 : r.R2) + im[2]) * px, X = ex + R * Math.cos(im[1]), Y = ey - R * Math.sin(im[1]); if (few) D.disc(ctx, X, Y, s0, "#c9ffd6"); else ctx.fillRect(X - s0, Y - s0, 2 * s0, 2 * s0); }
          ctx.restore(); D.line(ctx, [[ex - px / 2, ey + R0 - 13], [ex + px / 2, ey + R0 - 13]], "#e8f4ec", 2); D.T(ctx, "1 cm", ex, ey + R0 - 23, {s:12.3, w:700, c:"#e8f4ec", halo:"rgba(7,26,19,.85)"}); });
        var ha = -0.72, hx = ex + Math.cos(ha) * G.r2, hy = ey + Math.sin(ha) * G.r2; G.h = [hx, hy]; if (!on || t >= 8.2){ if (!on) D.appel(ctx, hx, hy, 7, D.ORANGE, st.T); D.dot(ctx, hx, hy, D.ORANGE, 5.5); }
        /* colonne de droite : nombre d'impacts, λ, rayons */
        var tx = ex + R0 + 18, tw = W - 24 - tx, big = !mob; D.T(ctx, "électrons reçus", tx, yB + 24, {s:13, w:700, a:"left", c:D.MUT}); D.T(ctx, f(st.n, 0), tx, yB + 47, {s:big ? 24 : 21, w:800, a:"left", c:D.BLUE});
        if (st.lam > 0){ ctx.save(); ctx.globalAlpha *= st.lam; D.eq(ctx, ["λ = ", {f:[["h"], [{q:["2meU"]}]]}], tx, yB + 88, {s:big ? 18 : 15.5, c:D.INK}); D.fit(ctx, ["≈ " + f(r.pm, 1) + " pm"], tx, yB + 126, tw, {s:big ? 26 : 22, w:800, a:"left", c:D.RED}); ctx.restore(); }
        else { D.T(ctx, t < 4.7 ? "un par un" : "de plus en plus", tx, yB + 74, {s:14, w:700, a:"left", c:D.INK}); D.fit(ctx, ["longueur d'onde ?", "λ = ?"], tx, yB + 126, tw, {s:big ? 20 : 17, w:800, a:"left", c:D.MUT}); }
        if (st.n > 1200 || !on){ D.T(ctx, "R_{1} = " + f(r.R1, 2) + " cm", tx, yB + 158, {s:big ? 16 : 14.5, w:800, a:"left", c:VERT}); D.T(ctx, "R_{2} = " + f(r.R2, 2) + " cm", tx, yB + 181, {s:big ? 16 : 14.5, w:800, a:"left", c:VERT}); }
        if (!mob){ D.fit(ctx, ["l'écran, vu de face"], W - 24, yB + 24, 130, {s:13, w:700, a:"right", c:D.MUT}); }
        /* ======== C : λ et les plans du graphite, à la même échelle ======== */
        var ec = 0.55, dp = 213 * ec, yw = yC + 54, np = Math.floor((W - 60) / dp), xg = W / 2 - np * dp / 2; D.fit(ctx, st.lam > 0 ? ["λ et les plans d'atomes du graphite, à la même échelle", "λ et les plans du graphite, même échelle"] : ["dans le graphite : un plan d'atomes tous les 213 pm", "graphite : un plan d'atomes tous les 213 pm", "les plans d'atomes du graphite"], 22, yC + 17, W - 44, {s:13.5, w:800, a:"left"});
        D.raw(ctx, function(){ for (i = 0; i <= np; i++){ var xx = xg + i * dp; D.line(ctx, [[xx, yw - 21], [xx, yw + 38]], dk ? "rgba(160,185,225,.35)" : "rgba(60,80,110,.28)", 1.4, [3, 3]); [-13, 13].forEach(function(o){ ctx.fillStyle = D.rad(ctx, xx - 3, yw + o - 3, 1, 10, [[0, dk ? "#dbe5f3" : "#8b98a9"], [1, dk ? "#8395b0" : "#2b3646"]]); ctx.beginPath(); ctx.arc(xx, yw + o, 9, 0, 6.2832); ctx.fill(); }); } });
        if (st.lam > 0){ var P = [], xe = D.lerp(22, W - 22, D.ease(st.lam)), lp = r.pm * ec; for (var x = 22; x <= xe; x += 0.8) P.push([x, yw - 9 * Math.sin(6.2832 * (x / lp - st.T * 1.6))]); D.line(ctx, P, D.RED, 2.2); }
        var xm = xg + (np > 2 ? dp : 0); D.arrow(ctx, xm + dp / 2, yw + 33, xm + 3, yw + 33, D.INK, 1.8, 8); D.arrow(ctx, xm + dp / 2, yw + 33, xm + dp - 3, yw + 33, D.INK, 1.8, 8); D.T(ctx, "213 pm", xm + dp / 2, yw + 33, {s:13, w:800, halo:true, hw:8});
        if (st.lam >= 1){ D.T(ctx, "≈ " + f(213 / r.pm, 0) + " λ", xm + dp * 1.5, yw + 33, {s:14, w:800, c:D.RED}); }
        ctx.restore(); }
      if (aB > 0){ ctx.save(); ctx.globalAlpha = aB;
        /* ======== balle : une ouverture, une cible ======== */
        var rb = 24, yb = yA + 104, xo = W * 0.5, xt = W - 44, v = vS.value, T1 = 0.55 + 22 / v, ph = (Math.max(0, st.tb) % (T1 + 0.7)), u1 = Math.min(1, ph / T1), xb = D.lerp(-30, xt - rb, u1), yy = yb, sol = yA + hA - 26;
        D.fit(ctx, ["balle de tennis : 58 g à " + v + " m/s", "balle : 58 g à " + v + " m/s"], 22, yA + 18, W - 44, {s:13.5, w:800, a:"left"});
        ctx.save(); ctx.beginPath(); ctx.rect(11, yA + 28, W - 22, hA - 30); ctx.clip(); D.raw(ctx, function(){ D.line(ctx, [[22, sol], [W - 22, sol]], dk ? "#3a4c6b" : "#b9c6d6", 2); var mt = D.lin(ctx, xo - 9, 0, xo + 9, 0, dk ? [[0, "#4d5b70"], [0.4, "#9fb0c8"], [1, "#3c485b"]] : [[0, "#8f9aa8"], [0.35, "#f1f4f7"], [1, "#77828f"]]); ctx.fillStyle = mt; D.rr(ctx, xo - 8, yA + 34, 16, yb - rb - 15 - yA - 34, 3); ctx.fill(); D.rr(ctx, xo - 8, yb + rb + 15, 16, sol - yb - rb - 15, 3); ctx.fill();
          D.rr(ctx, xt, yA + 42, 12, sol - yA - 42, 4); ctx.fillStyle = D.lin(ctx, xt, 0, xt + 12, 0, [[0, "#d9a25f"], [1, "#9a6a33"]]); ctx.fill(); });
        D.line(ctx, [[22, yb], [xt, yb]], D.MUT, 1.2, [3, 5]); for (i = 5; i > 0; i--) if (u1 < 1) D.raw(ctx, function(){ D.disc(ctx, xb - i * (5 + v * 0.2), yy, rb * (1 - i * 0.05), "rgba(205,228,70," + (0.20 - i * 0.03) + ")"); }); balle(ctx, xb, yy, rb, st.tb * 5 * (u1 < 1 ? 1 : 0)); if (u1 < 1) D.arrow(ctx, xb + rb + 3, yy, xb + rb + 12 + v * 0.5, yy, D.BLUE, 3, 10); ctx.restore();
        D.T(ctx, "ouverture", xo + 14, yA + 44, {s:13, w:800, a:"left"}); D.T(ctx, "cible", xt + 6, sol + 12, {s:13, w:800, c:D.OTX});
        /* cible vue de face : un seul point d'impact */
        var R9 = 86, qx = 22 + R9, qy = yB + hB / 2; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; } D.disc(ctx, qx, qy, R9 + 4, "#a5753c"); ctx.restore(); ctx.fillStyle = D.rad(ctx, qx - 20, qy - 25, 8, R9 * 1.5, [[0, "#f4dcb4"], [1, "#d3a768"]]); ctx.beginPath(); ctx.arc(qx, qy, R9, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(122,78,30,.35)"; ctx.lineWidth = 1.5; [30, 58].forEach(function(z){ ctx.beginPath(); ctx.arc(qx, qy, z, 0, 6.2832); ctx.stroke(); }); });
        if (u1 >= 1 || st.tb > T1 + 0.7) balle(ctx, qx, qy, 19, 0.4);
        var zx = qx + R9 + 18, zw = W - 24 - zx, bg = !mob; D.fit(ctx, ["la cible, vue de face", "vue de face"], zx, yB + 24, zw, {s:13, w:700, a:"left", c:D.MUT}); var vu = u1 >= 1 || st.tb > T1 + 0.7; D.fit(ctx, vu ? ["un seul point d'impact", "un seul point"] : ["où arrive la balle ?", "impact ?"], zx, yB + 48, zw, {s:bg ? 17 : 15, w:800, a:"left", c:vu ? D.INK : D.MUT});
        var mon = !on || t >= 20.4; D.eq(ctx, ["λ = ", {f:[["h"], ["m·v"]]}], zx, yB + 92, {s:bg ? 18 : 15.5, c:D.INK}); if (mon) D.fit(ctx, ["≈ " + sci(r.lb, 1) + " m"], zx, yB + 130, zw, {s:bg ? 23 : 17, w:800, a:"left", c:D.RED}); if (vu && (!on || t >= 23.6)) D.fit(ctx, ["aucun anneau de diffraction", "aucun anneau"], zx, yB + 164, zw, {s:bg ? 16 : 15, w:800, a:"left", c:VERT});
        /* échelle des longueurs, une graduation par facteur 10^5 */
        var La = 36, Lb = W - 36, lx = function(e){ return La + (e + 35) / 35 * (Lb - La); }, ya = yC + 58; D.fit(ctx, ["échelle des longueurs (m) : un trait = 100 000 fois plus grand", "longueurs (m) : un trait = × 100 000"], 22, yC + 17, W - 44, {s:13.5, w:800, a:"left"});
        D.raw(ctx, function(){ var ax = dk ? "#8a97aa" : "#5f6b7a"; D.line(ctx, [[La - 6, ya], [Lb + 6, ya]], ax, 2); for (i = -35; i <= 0; i += 5) D.line(ctx, [[lx(i), ya - 5], [lx(i), ya + 5]], ax, 1.6); });
        [[-14, "noyau", -1], [-10, "atome", 1], [Math.log10(D_BALL), "balle", -1]].forEach(function(z){ D.disc(ctx, lx(z[0]), ya, 5.5, D.BLUE); D.T(ctx, z[1], lx(z[0]), ya + 19 * z[2] * (z[2] > 0 ? 1.05 : 1), {s:13, w:800, c:D.BLUE}); });
        for (i = -30; i < 0; i += 10) if (i !== -10) D.T(ctx, "10^{" + String(i).replace("-", "−") + "}", lx(i), ya + 20, {s:13.8, w:700, c:D.MUT});
        if (mon){ var xl = lx(Math.log10(r.lb)), al = (on ? D.u(t, 20.4, 20.9) : 1); ctx.save(); ctx.globalAlpha *= al; D.appel(ctx, xl, ya, 8, D.RED, st.T); D.disc(ctx, xl, ya, 7, D.RED); D.T(ctx, "λ de la balle", xl - 10, ya - 20, {s:14, w:800, a:"left", c:D.RED}); ctx.restore(); }
        ctx.restore(); }
      V.end();
      var vl = !on || t >= 8.2, vr = !on || t >= 8.4, vb = !on || t >= 20.4;
      ro.set(0, vl ? f(r.pm, 2) + " pm" : "?"); ro.set(1, vl ? htm(sci(r.v, 2)) + " m/s (" + f(r.v / C_L * 100, 1) + " % de c)" : "?"); ro.set(2, vr ? f(r.R1, 2) + " cm" : "?"); ro.set(3, vr ? f(r.R2, 2) + " cm" : "?"); ro.set(4, vl ? f(r.rel, 2) + " %" : "?"); ro.set(5, vb ? htm(sci(r.lb, 2)) + " m" : "?");
      if (on && t < 8.2) nt("Un électron isolé ne laisse qu'un point, à un endroit imprévisible. C'est la répartition de milliers de points qui dessine les anneaux : l'onde dit où l'électron a des chances d'arriver.");
      else if (bl) nt(vb ? "p = m·v = 0,058 × " + vS.value + " = " + f(M_BALL * vS.value, 2) + " kg·m/s, donc λ = h/p ≈ " + htm(sci(r.lb, 2)) + " m, soit " + htm(sci(D_BALL / r.lb, 1)) + " fois moins que le diamètre de la balle (6,7 cm). Aucun objet n'a des détails aussi fins : pas de diffraction observable." : "λ = h/(m·v) : avec une masse aussi grande que celle d'une balle, que devient la longueur d'onde ?", "ok");
      else nt("eU = " + f(uS.value, 1) + " keV ≪ mₑc² = 511 keV : la formule non relativiste est justifiée (λ trop grande de " + f(r.rel, 2) + " % seulement). Anneau 1 : sin θ = λ/(2d) ≈ " + f(r.l / (2 * D_GR[0]), 4) + ", 2θ ≈ " + f(2 * Math.asin(r.l / (2 * D_GR[0])) * 180 / Math.PI, 2) + "°. Si U est multipliée par 4, λ est divisée par 2, et les rayons aussi, à peu près.", "ok");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { st.tb += dt; st.bal = D.clamp(st.bal + (st.mode ? 1 : -1) * dt * 2.4, 0, 1); if (st.bal < 0.6) st.tb = 0; }
      render(); }).play();
  }
});
})();
/* </v8 ch-de-broglie> */


/* =====================================================================
   3. Une réaction qui pousse un piston : Q, W, ΔU, ΔH (c05)
   ===================================================================== */
var ZN_M = 65.38, DRH_ZN = -153.89e3, T_K = 298.15, P_ATM = 101325, A_PIST = PI * 0.03 * 0.03, V_LIQ = 50e-6, V0_GAS = 150e-6, M_DISK = 1, G_N = 9.81, N_DISK = 6;

SFA.sim({
  id:"ch-reaction-piston", ch:"c05", tag:"Premier principe",
  titre:"Une réaction qui pousse un piston : Q, W, ΔU et ΔH",
  resume:"Du zinc dans l'acide chlorhydrique dégage du dihydrogène qui soulève un piston : la chaleur échangée, le travail −pΔV, ΔU et ΔH se construisent sous tes yeux.",
  but:"Choisis la masse de zinc et regarde la réaction : chaque bulle de H₂ pousse le piston contre la pression extérieure. Clique sur les masses de l'étagère pour charger le piston (clique sur le piston pour les reprendre), puis bloque le piston pour comparer une transformation à pression constante et à volume constant.",
  aRetenir:"Premier principe : ΔU = Q + W, avec W = −p<sub>ext</sub>·ΔV (le système perd de l'énergie quand il pousse). À pression constante, la chaleur échangée est l'enthalpie : Q<sub>p</sub> = ΔH. À volume constant, W = 0 et Q<sub>V</sub> = ΔU. Pour des gaz parfaits à T constante, ΔH − ΔU = Δn(gaz)·RT : ici Δn = +1 mol de H₂ par mole de zinc, donc ΔU = ΔH − RT par mole.",
  piege:"Le signe : le gaz fait un travail sur l'extérieur, donc W < 0 pour le système. Charger le piston ne change pas W : p<sub>ext</sub> augmente mais ΔV = nRT/p<sub>ext</sub> diminue d'autant, et W = −nRT. Bloquer le piston ne change pas ΔH ni ΔU (fonctions d'état) : c'est la chaleur échangée qui change (Q<sub>V</sub> = ΔU au lieu de Q<sub>p</sub> = ΔH).",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 410 : 390), g = k.canvas(phone ? 168 : 150);
    var st = {t:0, disks:0, bub:[], gas:[]};
    var mS = k.slider("Masse de zinc", 0.1, 1.5, 0.05, 0.65, "g", restart);
    var lockT = k.toggle("Bloquer le piston (volume constant)", false, restart);
    k.button("Recommencer la réaction", restart, true);
    var ro = k.readouts(["H₂ formé n(H₂)", "Variation de volume ΔV", "Chaleur échangée Q", "Travail W = −p·ΔV", "ΔU = Q + W", "ΔH = ΔU + Δn(gaz)·RT"]);
    var nt = k.note("", "ok");
    k.note("Zn(s) + 2 H⁺(aq) → Zn²⁺(aq) + H₂(g) ; ΔrH° = −153,9 kJ/mol (ΔfH° de Zn²⁺(aq), les ions Cl⁻ sont spectateurs). HCl en excès (50 mL à 1 mol/L), bain thermostaté à 25 °C, piston de 6 cm de diamètre sans masse ni frottement, 150 mL d'air au départ, gaz parfaits. Masses de 1 kg.", "");
    for (var i = 0; i < 70; i++) st.gas.push({x:Math.random(), y:Math.random(), vx:(Math.random() - 0.5), vy:(Math.random() - 0.5), h2:i >= 14});
    function restart(){ st.t = 0; st.bub = []; }
    var TAU = 2.1, TEND = 5 * TAU, THOLD = 4.5;
    function frac(t){ return t >= TEND ? 1 : (1 - Math.exp(-t / TAU)) / (1 - Math.exp(-5)); }
    var hit = {};
    c.pointer(function(type, p){
      if (type !== "down") return;
      function inside(b){ return b && p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h; }
      if (inside(hit.shelf) && st.disks < N_DISK){ st.disks++; restart(); k.redraw(); }
      else if (inside(hit.stack) && st.disks > 0){ st.disks--; restart(); k.redraw(); }
    });
    var lp = k.loop(function(dt){
      st.t += dt; if (st.t > TEND + THOLD) restart();
      var f0 = frac(st.t), rate = st.t < TEND ? Math.exp(-st.t / TAU) : 0;
      if (Math.random() < rate * 0.9 * (0.4 + mS.value)) st.bub.push({g:(Math.random() * 5) | 0, y:0, dx:(Math.random() - 0.5) * 6, r:1.5 + Math.random() * 2.2});
      st.bub.forEach(function(b){ b.y += dt * (30 + b.r * 8); });
      st.bub = st.bub.filter(function(b){ return b.y < 999; });
      st.gas.forEach(function(m){ m.x += m.vx * dt * 0.9; m.y += m.vy * dt * 0.9; if (m.x < 0 || m.x > 1){ m.vx = -m.vx; m.x = Math.max(0, Math.min(1, m.x)); } if (m.y < 0 || m.y > 1){ m.vy = -m.vy; m.y = Math.max(0, Math.min(1, m.y)); } });
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, m0 = mS.value, n0 = m0 / ZN_M, f = frac(st.t), n = n0 * f, lock = lockT.value;
      var pext = P_ATM + st.disks * M_DISK * G_N / A_PIST, RT = R_GP * T_K;
      var dV = lock ? 0 : n * RT / pext, Wk = -pext * dV, dH = n * DRH_ZN, dU = n * (DRH_ZN - RT), Q = dU - Wk;
      var pgas = lock ? P_ATM + st.disks * M_DISK * G_N / A_PIST + n * RT / V0_GAS : pext;
      /* décor : mur carrelé et paillasse */
      var wall = ctx.createLinearGradient(0, 0, 0, H); wall.addColorStop(0, "#eef3f8"); wall.addColorStop(1, "#dce5ef"); ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(160,175,195,.25)"; ctx.lineWidth = 1;
      for (var yy = 0; yy < H; yy += 28){ ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); }
      for (var xx = 0; xx < W; xx += 28){ ctx.beginPath(); ctx.moveTo(xx, 0); ctx.lineTo(xx, H); ctx.stroke(); }
      var yb = H - 30;
      var wood = ctx.createLinearGradient(0, yb, 0, H); wood.addColorStop(0, "#9b6b43"); wood.addColorStop(1, "#5e3d22"); ctx.fillStyle = wood; ctx.fillRect(0, yb, W, H - yb);
      ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(0, yb, W, 3);
      /* géométrie du cylindre */
      var cx = phone ? W * 0.42 : W * 0.36, rx = Math.min(W * 0.12, 60), ry = rx * 0.26, yBot = yb - 8;
      var pxcm = (yBot - 92) / 27.2, hL = V_LIQ / A_PIST * 100, h0 = V0_GAS / A_PIST * 100;
      var ySurf = yBot - hL * pxcm, yPist = ySurf - (h0 + dV / A_PIST * 100) * pxcm, yTop = yBot - 27.6 * pxcm;
      /* bain thermostaté (arrière) */
      var bwx = rx * 1.55, byT = ySurf - 6 * pxcm;
      ctx.fillStyle = "rgba(120,170,215,.18)"; ctx.fillRect(cx - bwx, byT, 2 * bwx, yb - byT);
      /* ombre */
      ctx.save(); ctx.fillStyle = "rgba(0,0,0,.18)"; p1ell(ctx, cx, yb, bwx * 1.05, 6); ctx.fill(); ctx.restore();
      /* liquide */
      var liq = p1cylGrad(ctx, cx - rx, cx + rx, ["rgba(110,160,210,.55)", "rgba(190,225,250,.45)", "rgba(110,160,210,.6)"]);
      ctx.fillStyle = liq; ctx.beginPath(); ctx.moveTo(cx - rx, ySurf); ctx.lineTo(cx - rx, yBot); ctx.ellipse(cx, yBot, rx, ry, 0, PI, 0, true); ctx.lineTo(cx + rx, ySurf); ctx.closePath(); ctx.fill();
      p1ell(ctx, cx, ySurf, rx, ry); ctx.fillStyle = "rgba(170,210,240,.7)"; ctx.fill();
      /* granules de zinc qui fondent */
      var zr = 3 + 7 * Math.cbrt(Math.max(0, (1 - f) * m0 / 1.5));
      var gpos = [-0.6, -0.25, 0.1, 0.42, 0.7];
      if (zr > 3.05) gpos.forEach(function(gx2, j){ p1ball(ctx, cx + gx2 * rx, yBot - zr * 0.7 + (j % 2) * 2, zr * (0.8 + 0.25 * (j % 3) / 2), "#9aa3ad"); });
      /* bulles de H₂ */
      st.bub.forEach(function(b){
        var by2 = yBot - zr - b.y; if (by2 < ySurf + 2){ b.y = 1000; return; }
        ctx.beginPath(); ctx.arc(cx + gpos[b.g] * rx + b.dx, by2, b.r, 0, 2 * PI); ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fill(); ctx.strokeStyle = "rgba(90,130,170,.6)"; ctx.lineWidth = 0.8; ctx.stroke();
      });
      /* gaz : air (gris) et H₂ (blanc) */
      var nH2dots = Math.round(56 * n / (1.5 / ZN_M));
      st.gas.forEach(function(m2, j){
        if (m2.h2 && j - 14 >= nH2dots) return;
        var gxp = cx - rx + 6 + m2.x * (2 * rx - 12), gyp = yPist + 6 + m2.y * Math.max(1, ySurf - yPist - 12);
        p1ball(ctx, gxp, gyp, m2.h2 ? 2.6 : 3.2, m2.h2 ? "#f4f8ff" : "#8a95a3");
      });
      /* paroi de verre */
      ctx.save();
      var glass = p1cylGrad(ctx, cx - rx - 3, cx + rx + 3, ["rgba(200,220,240,.55)", "rgba(255,255,255,.08)", "rgba(255,255,255,.35)", "rgba(255,255,255,.05)", "rgba(180,200,225,.6)"]);
      ctx.fillStyle = glass; ctx.fillRect(cx - rx - 3, yTop, 2 * rx + 6, yBot - yTop);
      ctx.strokeStyle = "rgba(90,110,140,.6)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx - rx - 3, yTop); ctx.lineTo(cx - rx - 3, yBot); ctx.ellipse(cx, yBot, rx + 3, ry + 1, 0, PI, 0, true); ctx.lineTo(cx + rx + 3, yTop); ctx.stroke();
      p1ell(ctx, cx, yTop, rx + 3, ry + 1); ctx.stroke();
      ctx.restore();
      /* graduations (mL de gaz) */
      ctx.save(); ctx.strokeStyle = "rgba(40,55,75,.55)"; ctx.fillStyle = "#2c3a4e"; ctx.font = "600 9.5px Mulish, system-ui, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
      for (var mL = 0; mL <= 750; mL += 50){
        var yg = ySurf - mL * 1e-6 / A_PIST * 100 * pxcm; if (yg < yTop + 4) break;
        ctx.beginPath(); ctx.moveTo(cx + rx - 1, yg); ctx.lineTo(cx + rx - (mL % 100 ? 6 : 11), yg); ctx.stroke();
        if (mL % 100 === 0 && mL > 0 && yg < byT - 52) ctx.fillText(String(mL), cx + rx + 6, yg);
      }
      ctx.fillText("mL de gaz", cx + rx + 6, yTop - 8); ctx.restore();
      /* piston et masses */
      var pH = 13, drx = rx * 0.7, dh = 9;
      p1cyl(ctx, cx, yPist - pH, yPist, rx - 1, ry, "#9aa3ad");
      for (var d2 = 0; d2 < st.disks; d2++){ var yd = yPist - pH - (d2 + 1) * dh; p1cyl(ctx, cx, yd, yd + dh, drx, drx * 0.26, "#4b5563"); }
      hit.stack = {x:cx - rx, y:yPist - pH - st.disks * dh - 10, w:2 * rx, h:st.disks * dh + pH + 10};
      if (lock){
        [-1, 1].forEach(function(sg){ var px2 = cx + sg * (rx + 3); ctx.fillStyle = "#c0321d"; p1rr(ctx, sg < 0 ? px2 - 14 : px2 - 2, yPist - pH - 9, 16, 7, 2); ctx.fill(); });
        p1txt(S, c, "bloqué", cx + rx + 18, yPist - pH - 6, {size:p1fz(c, 11), color:"#c0321d", align:"left"});
      }
      /* flèches : pression extérieure et travail */
      var topStack = yPist - pH - st.disks * dh;
      S.draw.arrow(c, cx, topStack - 40, cx, topStack - 8, "#1f4b9e", 2.6);
      p1txt(S, c, "p ext = " + fmtN(pext / 1e5, 3) + " bar", cx - 10, topStack - 32, {size:p1fz(c, 12), color:"#1f4b9e", align:"right", halo:true});
      if (!lock && f < 1){ S.draw.arrow(c, cx - rx * 0.55, yPist + 26, cx - rx * 0.55, yPist + 4, "#c26a0c", 2.4); }
      /* chaleur cédée au bain (ondulations) */
      var rate = st.t < TEND ? Math.exp(-st.t / TAU) : 0;
      if (rate > 0.05){
        ctx.save(); ctx.strokeStyle = "rgba(214,57,47," + Math.min(0.9, rate + 0.15) + ")"; ctx.lineWidth = 2;
        [-1, 1].forEach(function(sg){ for (var w2 = 0; w2 < 2; w2++){ var y0 = ySurf + 4 + w2 * 12; ctx.beginPath(); for (var q = 0; q <= 16; q++){ var xq = cx + sg * (rx + 6 + q * 1.4), yq = y0 + Math.sin(q * 0.9 - st.t * 8) * 2.5; if (q) ctx.lineTo(xq, yq); else ctx.moveTo(xq, yq); } ctx.stroke(); } });
        ctx.restore();
        p1txt(S, c, "Q → bain", cx + bwx + 4, ySurf + 16, {size:p1fz(c, 11), color:"#c0321d", align:"left", halo:true});
      }
      /* bain : paroi avant + thermomètre */
      ctx.save(); ctx.strokeStyle = "rgba(90,120,160,.55)"; ctx.lineWidth = 1.4; ctx.strokeRect(cx - bwx, byT, 2 * bwx, yb - byT); ctx.fillStyle = "rgba(160,200,235,.15)"; ctx.fillRect(cx - bwx, byT, 2 * bwx, yb - byT); ctx.restore();
      var thx = cx + bwx - 10; ctx.fillStyle = "#f4f6f9"; p1rr(ctx, thx - 3, byT - 46, 6, 70, 3); ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.stroke();
      ctx.fillStyle = "#d6392f"; ctx.fillRect(thx - 1.2, byT - 18, 2.4, 40); p1ball(ctx, thx, byT + 25, 4.2, "#d6392f");
      p1txt(S, c, "25,0 °C", thx + 6, byT - 40, {size:p1fz(c, 11), color:"#2c3a4e", align:"left", halo:true});
      /* manomètre relié au gaz */
      var mx = cx - rx - (phone ? 40 : 54), my = Math.max(yTop + 30, ySurf - 2.4 * pxcm - 34), mr = phone ? 19 : 23;
      ctx.strokeStyle = "#6b7280"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mx + mr * 0.7, my + mr * 0.7); ctx.lineTo(cx - rx - 3, ySurf - 1.2 * pxcm); ctx.stroke();
      p1ball(ctx, mx, my, mr + 3, "#9aa3ad"); ctx.fillStyle = "#fbfcfd"; ctx.beginPath(); ctx.arc(mx, my, mr, 0, 2 * PI); ctx.fill();
      for (var b2 = 0; b2 <= 6; b2++){ var aa = PI * 0.75 + b2 / 6 * PI * 1.5; S.draw.line(c, mx + Math.cos(aa) * mr * 0.78, my + Math.sin(aa) * mr * 0.78, mx + Math.cos(aa) * mr * 0.95, my + Math.sin(aa) * mr * 0.95, "#2c3a4e", 1.2); }
      var an = PI * 0.75 + Math.min(6, pgas / 1e5) / 6 * PI * 1.5;
      S.draw.line(c, mx, my, mx + Math.cos(an) * mr * 0.85, my + Math.sin(an) * mr * 0.85, "#c0321d", 2);
      p1txt(S, c, fmtN(pgas / 1e5, 2) + " bar", mx, my + mr + 12, {size:p1fz(c, 11), color:"#2c3a4e", halo:true});
      /* étagère des masses */
      var shx = phone ? W * 0.8 : W * 0.7, shy = phone ? yb - 150 : yb - 120, sw = phone ? 62 : 80;
      var shelfG = ctx.createLinearGradient(0, shy, 0, shy + 8); shelfG.addColorStop(0, "#b07a4c"); shelfG.addColorStop(1, "#6d4a2c");
      ctx.fillStyle = shelfG; ctx.fillRect(shx - sw / 2, shy, sw, 8); ctx.fillStyle = "#6d4a2c"; ctx.fillRect(shx - sw / 2 + 4, shy + 8, 4, yb - shy - 8); ctx.fillRect(shx + sw / 2 - 8, shy + 8, 4, yb - shy - 8);
      var left = N_DISK - st.disks;
      for (var d3 = 0; d3 < left; d3++){ var yd3 = shy - (d3 + 1) * dh; p1cyl(ctx, shx, yd3, yd3 + dh, drx, drx * 0.26, "#4b5563"); }
      hit.shelf = {x:shx - sw / 2, y:shy - left * dh - 14, w:sw, h:left * dh + 22};
      p1txt(S, c, left ? "clique : + 1 kg" : "étagère vide", shx, shy + 18, {size:p1fz(c, 11), color:"#2c3a4e", halo:true});
      if (st.disks) p1txt(S, c, "clique le piston : − 1 kg", phone ? W - 6 : shx, phone ? shy + 34 : shy + 34, {size:p1fz(c, 10.5), color:"#5f6b7a", align:phone ? "right" : "center", halo:true});
      /* équation */
      S.draw.label(c, "Zn(s) + 2 H⁺(aq) → Zn²⁺(aq) + H₂(g)", phone ? W / 2 : W - 10, 16, {color:"#1f4b9e", size:p1fz(c, 12.5), align:phone ? "center" : "right"});
      p1txt(S, c, "avancement : " + fmtN(f * 100, 0) + " %", phone ? W / 2 : W - 10, 38, {size:p1fz(c, 11.5), color:"#2c3a4e", align:phone ? "center" : "right", halo:true});

      /* ---- bilan énergétique en barres ---- */
      g.clear(); var gx = g.ctx, GW = g.W, GH = g.H;
      var bg2 = gx.createLinearGradient(0, 0, 0, GH); bg2.addColorStop(0, "#fbfcfe"); bg2.addColorStop(1, "#f1f5f9"); gx.fillStyle = bg2; gx.fillRect(0, 0, GW, GH);
      var full = Math.abs(n0 * (DRH_ZN - RT)) * 1.04, xL = phone ? 92 : 210, xR = GW - (phone ? 70 : 92), rows = [["Q", Q, "#d6392f", lock ? "Q = ΔU (volume constant)" : "Q = ΔH (pression constante)"], ["W", Wk, "#c26a0c", lock ? "W = 0 (pas de déplacement)" : "W = −p ΔV = −n RT"], ["ΔU", dU, "#1f4b9e", "ΔU = Q + W"], ["ΔH", dH, "#24775a", "ΔH = ΔU + Δn RT"]];
      var rh = (GH - 26) / 4;
      p1txt(S, g, "J (≤ 0 : cédé par le système)", xR, GH - 8, {size:p1fz(g, 10.5), color:"#5f6b7a", align:"right", weight:600});
      S.draw.line(g, xR, 6, xR, GH - 20, "#2c3a4e", 1.4);
      rows.forEach(function(r, j){
        var y = 6 + j * rh, w = Math.abs(r[1]) / full * (xR - xL);
        gx.save(); var gr = gx.createLinearGradient(0, y, 0, y + rh - 8); gr.addColorStop(0, p1shade(r[2], 0.25)); gr.addColorStop(1, r[2]);
        gx.fillStyle = gr; p1rr(gx, xR - w, y + 4, Math.max(w, 1.5), rh - 9, 4); gx.fill(); gx.restore();
        p1txt(S, g, r[0], 8, y + rh / 2, {size:13.5, color:r[2], align:"left", weight:800});
        if (!phone) p1txt(S, g, r[3], 34, y + rh / 2, {size:10.5, color:"#5f6b7a", align:"left", weight:600});
        p1txt(S, g, S.fmt(r[1], Math.abs(r[1]) < 100 ? 1 : 0) + " J", xR + 6, y + rh / 2, {size:p1fz(g, 12), color:"#0f1b2d", align:"left"});
      });

      ro.set(0, S.fmt(n * 1000, 2) + " mmol");
      ro.set(1, S.fmt(dV * 1e6, 1) + " mL");
      ro.set(2, S.fmt(Q, Math.abs(Q) < 100 ? 1 : 0) + " J");
      ro.set(3, S.fmt(Wk, 1) + " J");
      ro.set(4, S.fmt(dU, 0) + " J");
      ro.set(5, S.fmt(dH, 0) + " J");
      var fin = n0 * RT;
      var msg = lock ? "Piston bloqué : V constant, W = 0, toute l'énergie part en chaleur : Q<sub>V</sub> = ΔU = " + S.fmt(n0 * (DRH_ZN - RT), 0) + " J en fin de réaction. Le H₂ comprimé fait monter la pression à " + S.fmt((P_ATM + st.disks * M_DISK * G_N / A_PIST + fin / V0_GAS) / 1e5, 2) + " bar. ΔH reste " + S.fmt(n0 * DRH_ZN, 0) + " J : ΔH − ΔU = Δn·RT = " + S.fmt(fin, 1) + " J."
        : "Pression constante : Q<sub>p</sub> = ΔH = " + S.fmt(n0 * DRH_ZN, 0) + " J en fin de réaction. Le gaz pousse le piston de " + S.fmt(n0 * RT / pext * 1e6, 1) + " mL : W = −p·ΔV = −n·RT = " + S.fmt(-fin, 1) + " J, à peine " + S.fmt(fin / Math.abs(n0 * DRH_ZN) * 100, 1) + " % de Q. Ajoute des masses : ΔV diminue, mais W ne change pas.";
      if (msg !== nt._m){ nt.set(msg, "ok"); nt._m = msg; }
    });
  }
});

/* =====================================================================
   4. La bombe calorimétrique : ΔT → ΔU → ΔH (c05)
   ===================================================================== */
/* ΔcU en kJ/mol à 25 °C (déduit de ΔcH° tabulé : ΔU = ΔH − Δn·RT ; acide benzoïque : étalon, −26,434 kJ/g) */
var FUELS = {
  glucose:{nom:"glucose", eq:"C₆H₁₂O₆(s) + 6 O₂(g) → 6 CO₂(g) + 6 H₂O(l)", M:180.156, dU:-2803.0, gin:6, gout:6},
  saccharose:{nom:"saccharose", eq:"C₁₂H₂₂O₁₁(s) + 12 O₂(g) → 12 CO₂(g) + 11 H₂O(l)", M:342.297, dU:-5644.0, gin:12, gout:12},
  benzoique:{nom:"acide benzoïque (étalon)", eq:"C₇H₆O₂(s) + 15/2 O₂(g) → 7 CO₂(g) + 3 H₂O(l)", M:122.123, dU:-3228.2, gin:7.5, gout:7},
  naphtalene:{nom:"naphtalène", eq:"C₁₀H₈(s) + 12 O₂(g) → 10 CO₂(g) + 4 H₂O(l)", M:128.174, dU:-5151.3, gin:12, gout:10},
  ethanol:{nom:"éthanol (en capsule)", eq:"C₂H₅OH(l) + 3 O₂(g) → 2 CO₂(g) + 3 H₂O(l)", M:46.069, dU:-1364.3, gin:3, gout:2}
};
var T0_BOMB = 24.5;

/* <v8 ch-bombe-calorimetrique> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : la bombe en coupe et en grand ; la mise à feu part seule, la courbe T(t) se trace, puis ΔT → q → ΔcU → ΔcH */
SFA.sim({
  id:"ch-bombe-calorimetrique", ch:"c05", tag:"Calorimétrie",
  titre:"La bombe calorimétrique : de ΔT à ΔU, puis à ΔH",
  resume:"Un gramme de glucose brûle dans une bombe d'acier fermée, plongée dans l'eau : on lit ΔT, on en tire ΔU, puis ΔH = ΔU + Δn(gaz)·RT.",
  but:"La combustion part toute seule : suis la flamme, puis la température de l'eau. Tire la poignée de la pastille pour changer sa masse, choisis un autre combustible, clique le bouton rouge pour rallumer. Glisse sur la courbe pour revoir un instant de la mesure.",
  aRetenir:"La bombe est fermée et rigide : V constant, donc W = 0 et la chaleur échangée par la réaction vaut ΔU (négative : elle est cédée à l'eau). q = C<sub>cal</sub>·ΔT ; ΔcU = −q/n. Pour passer à l'enthalpie : ΔcH = ΔcU + Δn(gaz)·RT, où Δn(gaz) ne compte que les gaz (l'eau formée est liquide à 25 °C). Pour le glucose, 6 O₂ donnent 6 CO₂ : Δn = 0, donc ΔcH = ΔcU ≈ −2 803 kJ/mol.",
  piege:"Le signe : la température de l'eau monte (ΔT > 0) parce que la réaction cède de la chaleur, donc ΔcU < 0. Dans Δn(gaz), on ne compte ni les solides ni l'eau liquide. Et l'écart ΔH − ΔU est petit (quelques kJ/mol, RT = 2,48 kJ/mol) devant ΔcU (des milliers de kJ/mol) : il ne compte qu'en calcul précis.",
  build:function(k, S){
    var VH = 620, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 26, TIG = 2, TMAX = 12, RT = R_GP * T_K / 1000;
    var NOM = {glucose:"de glucose", saccharose:"de saccharose", benzoique:"d'acide benzoïque", naphtalene:"de naphtalène", ethanol:"d'éthanol"};
    var st = {tm:1.2, T:0, hold:0, drag:null, wake:3};
    function relance(){ demo.stop(); st.tm = 1.2; st.hold = 0.35; st.wake = 20; }
    var fS = k.select("Combustible", [["glucose", "glucose"], ["saccharose", "saccharose"], ["benzoique", "acide benzoïque (étalon)"], ["naphtalene", "naphtalène"], ["ethanol", "éthanol (en capsule)"]], "glucose", relance);
    var mS = k.slider("Masse de combustible", 0.2, 1.5, 0.01, 1, "g", relance);
    var cS = k.slider("Capacité thermique du calorimètre C", 8, 14, 0.05, 10, "kJ/K", relance);
    k.button("Refaire la mise à feu", relance, true);
    var demo = D.demo(k, start);
    var ro = k.readouts(["ΔT lu", "q = C·ΔT", "Quantité brûlée n = m/M", "ΔcU = −q/n", "Δn(gaz)", "ΔcH = ΔcU + Δn·RT"]), nt = D.note(k);
    k.note("Bombe remplie de dioxygène en excès (30 bar), 25 °C. On néglige la chaleur du fil d'allumage et les pertes vers l'air. RT = 8,314 × 298,15 = 2,479 kJ/mol. Le temps est accéléré. Dans la bombe, une molécule dessinée compte pour une mole par mole de combustible (acide benzoïque : pour une demi-mole).", "");
    function start(){ fS.set("glucose"); mS.set(1); cS.set(10); drive(0); }
    /* horloge de l'expérience (min), la même en démo et en manuel : lente pendant la flamme */
    function rate(tm){ return tm < TIG ? 0.5 : tm < TIG + 0.5 ? 0.3 : 2.1; }
    function drive(t){ st.tm = t < 1.6 ? 1.2 + 0.5 * t : t < 3.26 ? 2 + 0.3 * (t - 1.6) : Math.min(TMAX, 2.5 + 2.1 * (t - 3.26)); }
    function phi(tm){ var s = (tm - TIG) / 0.55; return s <= 0 ? 0 : 1 - (1 + s) * Math.exp(-s); }
    function calc(){ var F = FUELS[fS.value], n = mS.value / F.M, ex = n * -F.dU / cS.value, dT = Math.round(ex * 1000) / 1000, q = cS.value * dT, dn = F.gout - F.gin, dU = -q / n; return {F:F, n:n, ex:ex, dT:dT, q:q, dn:dn, dU:dU, dH:dU + dn * RT}; }
    function sg(v, d){ return (v > 0 ? "+" : "") + D.nz(v, d); }
    function sub(s){ return s.replace(/[₀-₉]+/g, function(z){ return "_{" + z.split("").map(function(q){ return q.charCodeAt(0) - 0x2080; }).join("") + "}"; }); }
    function titre(t, r){ var F = r.F, q1 = D.fx(r.q, 2); return D.titre(t, [
      [0, "1 g de glucose : quelle énergie ?", ["on le brûle dans une bombe d'acier plongée dans l'eau", "on le brûle dans une bombe plongée dans l'eau"]],
      [1.6, "Mise à feu !", ["la pastille brûle en un éclair, la bombe reste fermée", "la pastille brûle, la bombe reste fermée"], D.OTX],
      [3.4, "L'eau se réchauffe", ["la chaleur traverse l'acier, la température monte", "la chaleur traverse l'acier"], D.OTX],
      [7.6, [["ΔT = " + D.fx(r.dT, 3) + " K", D.RED]], ["l'eau passe de 24,500 à " + D.fx(T0_BOMB + r.dT, 3) + " °C"]],
      [10, [["q ≈ " + D.fx(r.q, 1) + " kJ pour 1 g", D.RED]], ["q = C·ΔT = 10 kJ/K × " + D.fx(r.dT, 3) + " K = " + q1 + " kJ", "q = C·ΔT = 10 × " + D.fx(r.dT, 3) + " = " + q1 + " kJ"]],
      [13.6, "Et pour une mole ?", ["1 g, c'est n = m/M = 1/180,2 ≈ 5,55 mmol de glucose", "n = m/M = 1/180,2 ≈ 5,55 mmol"]],
      [16, [["ΔcU ≈ " + D.fx(r.dU, 0) + " kJ/mol", D.RED]], ["volume constant : W = 0, donc ΔcU = −q/n", "V constant : W = 0, donc ΔcU = −q/n"]],
      [19.8, "6 O_{2} → 6 CO_{2} : Δn(gaz) = 0", ["autant de moles de gaz avant et après", "autant de gaz avant et après"], D.BLUE],
      [22, [["ΔcH = ΔcU ≈ " + D.fx(r.dH, 0) + " kJ/mol", D.RED]], ["ΔcH = ΔcU + Δn(gaz)·RT, et ici Δn(gaz) = 0", "car Δn(gaz)·RT = 0"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = G.pel, onP = h && Math.hypot(p.x - h[0], p.y - h[1]) < 20, onF = G.fire && Math.hypot(p.x - G.fire[0], p.y - G.fire[1]) < G.fire[2] + 9, onG = G.a && p.x > G.a.L - 10 && p.x < G.a.R + 12 && p.y > G.a.T - 14 && p.y < G.a.B + 18; st.wake = Math.max(st.wake, 2);
      if (type === "move"){ c.cv.style.cursor = onP ? "ns-resize" : onF ? "pointer" : onG ? "ew-resize" : "default"; return; }
      if (type === "down"){ if (onP){ relance(); st.drag = {m:"p", y:p.y, v:mS.value}; } else if (onF) { relance(); st.hold = 0; st.tm = 1.98; } else if (onG){ demo.stop(); st.drag = {m:"g"}; } }
      if (type !== "up" && st.drag){ if (st.drag.m === "p"){ mS.set(Math.round((st.drag.v + (st.drag.y - p.y) * 1.5 / G.hm) * 100) / 100); st.tm = 1.2; st.hold = 0.5; st.wake = 20; } else { st.tm = D.clamp(G.a.ix(p.x), 0, TMAX); st.wake = 20; } }
      if (type === "up") st.drag = null; render(); });
    /* ---- dessin ---- */
    function acier(ctx, x, y, w, h, r, dk, o){ D.raw(ctx, function(){ ctx.save(); if (!dk && !o){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "#4d5b70"], [0.22, "#8d9bb0"], [0.5, "#6a788e"], [0.8, "#4d5b70"], [1, "#333e50"]] : [[0, "#8f9aa8"], [0.2, "#eef1f5"], [0.5, "#c3cad3"], [0.82, "#98a3b0"], [1, "#6c7785"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#9fb0c8" : "#55626f"; ctx.lineWidth = 1.2; D.rr(ctx, x, y, w, h, r); ctx.stroke(); }); }
    function boule(ctx, x, y, r, col){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.15, [[0, D.shade(col, 0.6)], [0.45, col], [1, D.shade(col, -0.35)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
    function tri(u){ u = u - Math.floor(u); return u < 0.5 ? u * 2 : 2 - u * 2; }
    function hs(i, s){ var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); }
    /* petite flamme, repère de la mise à feu sur l'axe du temps */
    function flam(ctx, x, y, w, h, al){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = al; [["#f26a1b", 1], ["#ffc04a", 0.55]].forEach(function(z){ var f = z[1]; ctx.fillStyle = z[0]; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x - w * f, y, x - w * 0.8 * f, y - h * 0.5 * f, x, y - h * f); ctx.bezierCurveTo(x + w * 0.8 * f, y - h * 0.5 * f, x + w * f, y, x, y); ctx.fill(); }); ctx.restore(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), r = calc(), F = r.F, on = demo.on, t = demo.t, tm = st.tm, s = tm - TIG, lu = s > 0, fin = tm >= 10, Tn = fin ? T0_BOMB + r.dT : T0_BOMB + r.ex * phi(tm), i;
      var v1 = on ? t >= 7.6 : fin, v2 = on ? t >= 10 : fin, v3 = on ? t >= 13.6 : fin, v4 = on ? t >= 16 : fin, v5 = on ? t >= 19.8 : fin, v6 = on ? t >= 22 : fin;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t, r); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (fin) D.head(ctx, W, [["ΔcH ≈ " + D.fx(r.dH, 0) + " kJ/mol", D.RED]], r.dn ? ["ΔcU ≈ " + D.fx(r.dU, 1) + " et Δn(gaz)·RT = " + sg(r.dn, 1) + " × 2,479 ≈ " + D.fx(r.dn * RT, 2) + " kJ/mol", "ΔcU ≈ " + D.fx(r.dU, 1) + " ; Δn·RT ≈ " + D.fx(r.dn * RT, 2) + " kJ/mol"] : ["égal à ΔcU : autant de moles de gaz avant et après", "égal à ΔcU, car Δn(gaz) = 0"]);
      else D.head(ctx, W, [[D.fx(mS.value, 2) + " g " + NOM[fS.value]]], tm < TIG ? ["prêt : la mise à feu a lieu à t = 2 min"] : s < 0.5 ? ["mise à feu : tout brûle en un éclair, sous O_{2}", "mise à feu sous O_{2}"] : ["l'eau se réchauffe : attends que T soit stable"], null, 1, lu ? D.OTX : D.MUT);
      /* ---- scène : calorimètre en coupe ---- */
      var y0 = 90, hs0 = 340, jw = mob ? 204 : Math.min(286, W * 0.53), jx = mob ? 19 : 26, yj = y0 + 40, yb = y0 + hs0 - 30, bx = jx + jw / 2, bw = mob ? 118 : 160, yw = yj + 24, by0 = yj + 54, by1 = yb - 18, wl = mob ? 13 : 16; D.card(ctx, 10, y0, W - 20, hs0);
      var chaud = lu ? D.clamp(D.u(s, 0.02, 0.2) * (1 - D.u(s, 1.6, 4.4)), 0, 1) : 0;
      D.raw(ctx, function(){ /* vase isolant */
        ctx.save(); ctx.fillStyle = dk ? "rgba(0,0,0,.35)" : "rgba(15,27,45,.14)"; ctx.beginPath(); ctx.ellipse(bx, yb + 2, jw * 0.5, 5, 0, 0, 6.2832); ctx.fill(); ctx.restore();
        D.rr(ctx, jx, yj, jw, yb - yj, 14); ctx.fillStyle = D.lin(ctx, jx, 0, jx + jw, 0, dk ? [[0, "#2c3a50"], [0.5, "#3b4b66"], [1, "#243044"]] : [[0, "#c6ced8"], [0.15, "#f4f6f9"], [0.5, "#e4e9ef"], [0.85, "#f4f6f9"], [1, "#b9c2cd"]]); ctx.fill(); ctx.strokeStyle = dk ? "#7f90aa" : "#6b7887"; ctx.lineWidth = 1.4; ctx.stroke();
        D.rr(ctx, jx + 11, yj + 6, jw - 22, yb - yj - 17, 9); ctx.fillStyle = dk ? "#101b2c" : "#fbfcfe"; ctx.fill(); ctx.save(); ctx.clip();
        ctx.fillStyle = D.lin(ctx, 0, yw, 0, yb, dk ? [[0, "#1d4a78"], [1, "#163a60"]] : [[0, "#d3e8f9"], [1, "#abd0ef"]]); ctx.fillRect(jx, yw, jw, yb - yw);
        if (chaud > 0.01){ var gy = (by0 + by1) / 2; ctx.save(); ctx.translate(bx, gy); ctx.scale(1, (by1 - by0) / bw * 0.95); ctx.fillStyle = D.rad(ctx, 0, 0, bw * 0.4, bw * 0.95, [[0, "rgba(255,120,40," + 0.75 * chaud + ")"], [1, "rgba(255,150,60,0)"]]); ctx.fillRect(-jw, -jw * 2, 2 * jw, 4 * jw); ctx.restore(); }
        /* l'eau brassée tourne : petits traits qui montent à gauche et descendent à droite */
        ctx.strokeStyle = dk ? "rgba(190,220,255,.30)" : "rgba(255,255,255,.95)"; ctx.lineWidth = 1.6; ctx.lineCap = "round"; for (i = 0; i < 14; i++){ var u = (hs(i, 1) + st.T * 0.16) % 1, g0 = i % 2, xx = g0 ? D.lerp(bx + bw / 2 + 5, jx + jw - 15, hs(i, 2)) : D.lerp(jx + 15, bx - bw / 2 - 5, hs(i, 2)), yy = g0 ? D.lerp(yw + 14, yb - 20, u) : D.lerp(yb - 20, yw + 14, u); ctx.globalAlpha = Math.min(1, u * 6, (1 - u) * 6); D.line(ctx, [[xx, yy], [xx, yy + (g0 ? -7 : 7)]], ctx.strokeStyle, 1.6); }
        ctx.globalAlpha = 1; ctx.fillStyle = dk ? "rgba(190,220,255,.5)" : "#ffffff"; ctx.fillRect(jx, yw - 1, jw, 2); ctx.restore(); });
      /* fils d'allumage, du boîtier à la bombe */
      var cx0 = jx + jw + 14, cx1 = W - 20, cm = (cx0 + cx1) / 2, yl = y0 + 20, hl = 50, yf = y0 + 112, e0 = bx - bw * 0.2, e1 = bx + bw * 0.2, wr = D.clamp((cx1 - cx0) / 2, 30, 62);
      [[e0, D.RED, 0], [e1, "#3a4657", 8]].forEach(function(z){ ctx.save(); ctx.strokeStyle = z[1]; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(z[0], by0 - 12); ctx.bezierCurveTo(z[0], yj - 44 + z[2], jx + jw + 4 - z[2], yj - 46 + z[2] * 2, jx + jw + 7 - z[2] * 0.6, yf - 40); ctx.quadraticCurveTo(jx + jw + 7 - z[2] * 0.6, yf + 4 - z[2], cm - wr + 2, yf + 4 - z[2]); ctx.stroke(); ctx.restore(); });
      /* couvercle */
      D.raw(ctx, function(){ D.rr(ctx, jx - 5, yj - 9, jw + 10, 17, 6); ctx.fillStyle = D.lin(ctx, 0, yj - 9, 0, yj + 8, dk ? [[0, "#4c5c76"], [1, "#2c394e"]] : [[0, "#ffffff"], [1, "#d5dce5"]]); ctx.fill(); ctx.strokeStyle = dk ? "#7f90aa" : "#6b7887"; ctx.lineWidth = 1.2; ctx.stroke(); });
      /* agitateur (gauche) et sonde (droite) */
      var xa = (jx + 11 + bx - bw / 2) / 2, xp = (bx + bw / 2 + jx + jw - 11) / 2;
      D.raw(ctx, function(){ var mt = [[0, dk ? "#7d8ba0" : "#8a95a3"], [0.5, dk ? "#c6d2e4" : "#f1f4f7"], [1, dk ? "#66748a" : "#6c7785"]]; ctx.fillStyle = D.lin(ctx, xa - 2, 0, xa + 2, 0, mt); ctx.fillRect(xa - 2, yj - 14, 4, yb - 36 - yj + 14); var pw = Math.abs(Math.cos(st.T * 7)) * 10 + 2; D.rr(ctx, xa - pw, yb - 42, 2 * pw, 7, 3); ctx.fillStyle = dk ? "#aebcd2" : "#5f6b7a"; ctx.fill();
        D.rr(ctx, xa - 12, yj - 32, 24, 23, 5); ctx.fillStyle = D.lin(ctx, xa - 12, 0, xa + 12, 0, [[0, "#1f4f8a"], [0.4, "#5b93d3"], [1, "#1a4274"]]); ctx.fill();
        ctx.fillStyle = D.lin(ctx, xp - 3, 0, xp + 3, 0, mt); ctx.fillRect(xp - 2.5, yj - 14, 5, yb - 92 - yj + 14); D.rr(ctx, xp - 3.5, yb - 106, 7, 30, 3.5); ctx.fillStyle = D.RED; ctx.fill(); });
      ctx.save(); ctx.strokeStyle = dk ? "#c9d4e6" : "#5f6b7a"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(xp, yj - 14); ctx.bezierCurveTo(xp, yl + 14, xp + 14, yl + 20, cx0, yl + 20); ctx.stroke(); ctx.restore();
      /* la bombe : acier épais, vissée */
      acier(ctx, bx - bw / 2, by0, bw, by1 - by0, 15, dk); acier(ctx, bx - bw / 2 - 6, by0 - 4, bw + 12, 20, 5, dk, 1); [e0, e1].forEach(function(x){ acier(ctx, x - 5, by0 - 14, 10, 10, 2, dk, 1); });
      var kx = bx - bw / 2 + wl, kw = bw - 2 * wl, ky = by0 + 24, kh = by1 - wl - ky, yc = ky + kh - 24, prog = lu ? D.u(s, 0.02, 0.42) : 0, feu = lu ? Math.min(D.u(s, 0, 0.03), 1 - D.u(s, 0.36, 0.55)) : 0, hm = mob ? 30 : 34, hp = (4 + hm * mS.value / 1.5) * (1 - prog); G.hm = hm;
      D.raw(ctx, function(){ D.rr(ctx, kx, ky, kw, kh, 9); ctx.fillStyle = dk ? D.lin(ctx, 0, ky, 0, ky + kh, [[0, "#0f1826"], [1, "#16233a"]]) : D.lin(ctx, 0, ky, 0, ky + kh, [[0, "#ffffff"], [1, "#eef2f7"]]); ctx.fill(); ctx.save(); ctx.clip();
        if (feu > 0){ ctx.fillStyle = "rgba(255,170,60," + 0.34 * feu + ")"; ctx.fillRect(kx, ky, kw, kh); }
        /* gaz : O2 consommé, O2 en excès, CO2 formé */
        var gi = Math.round(F.gin * (F.gin % 1 ? 2 : 1)), go = Math.round(F.gout * (F.gin % 1 ? 2 : 1)), rm = mob ? 4.3 : 5.2, n0 = gi + 3;
        function place(j, w){ var sp = 1 + 0.6 * prog, x = kx + 11 + (kw - 22) * tri(hs(j, 3 + w) + st.T * (0.05 + 0.05 * hs(j, 5 + w)) * sp), y = ky + 26 + (kh - 74) * tri(hs(j, 4 + w) + st.T * (0.035 + 0.04 * hs(j, 6 + w)) * sp), a = hs(j, 7) * 6.28 + st.T * (0.5 + hs(j, 8)); return [x, y, Math.cos(a), Math.sin(a)]; }
        for (i = 0; i < n0; i++){ var al = i < gi ? 1 - D.u(prog * gi, i, i + 1) : 1; if (al <= 0) continue; var q = place(i, 0); ctx.globalAlpha = al; boule(ctx, q[0] - q[2] * rm * 0.62, q[1] - q[3] * rm * 0.62, rm, "#d8453a"); boule(ctx, q[0] + q[2] * rm * 0.62, q[1] + q[3] * rm * 0.62, rm, "#d8453a"); }
        for (i = 0; i < go; i++){ var a2 = D.u(prog * go, i, i + 1); if (a2 <= 0) continue; var q2 = place(i, 9), lx = q2[2] * rm * 1.35, ly = q2[3] * rm * 1.35; ctx.globalAlpha = a2; boule(ctx, q2[0] - lx, q2[1] - ly, rm * 0.92, "#d8453a"); boule(ctx, q2[0] + lx, q2[1] + ly, rm * 0.92, "#d8453a"); boule(ctx, q2[0], q2[1], rm, "#3a4657"); }
        ctx.globalAlpha = 1;
        /* eau liquide formée : gouttes au fond */
        for (i = 0; i < 9; i++){ var a3 = D.u(prog, 0.35 + i * 0.06, 0.5 + i * 0.06); if (a3 <= 0) continue; ctx.fillStyle = dk ? "#4f97d8" : "#6db2ea"; ctx.beginPath(); ctx.ellipse(kx + 9 + (kw - 18) * (i + 0.5) / 9, ky + kh, 5.5 * a3, 4.5 * a3, 0, Math.PI, 0); ctx.fill(); }
        ctx.restore();
        /* électrodes, creuset, fil */
        [e0, e1].forEach(function(x){ ctx.fillStyle = D.lin(ctx, x - 2, 0, x + 2, 0, [[0, "#8a95a3"], [0.5, "#f1f4f7"], [1, "#5f6b7a"]]); ctx.fillRect(x - 2, ky, 4, yc + 4 - ky); });
        var cw = e1 - e0 - 8, fx = bx, yt = yc + 7 - hp; D.line(ctx, [[e0, yc + 3], [e1, yc + 3]], dk ? "#9fb0c8" : "#6b7887", 3);
        if (prog < 0.25){ ctx.strokeStyle = lu ? "#ff9a2e" : dk ? "#d6b98a" : "#a5793d"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(e0, yt - 20); ctx.quadraticCurveTo(bx - cw * 0.3, yt - 22, bx, yt - 1); ctx.quadraticCurveTo(bx + cw * 0.3, yt - 22, e1, yt - 20); ctx.stroke(); }
        if (hp > 0.5){ var pw2 = mob ? 13 : 17; ctx.save(); ctx.globalAlpha = 1; D.rr(ctx, fx - pw2, yt, 2 * pw2, hp, fS.value === "ethanol" ? 8 : 3); ctx.fillStyle = fS.value === "ethanol" ? D.lin(ctx, fx - pw2, 0, fx + pw2, 0, [[0, "#9cc9ee"], [0.35, "#e9f5fe"], [1, "#79b0de"]]) : D.lin(ctx, fx - pw2, 0, fx + pw2, 0, [[0, "#d9d2c2"], [0.35, "#ffffff"], [1, "#c6bda9"]]); ctx.fill(); ctx.strokeStyle = "#8d8470"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
        ctx.beginPath(); ctx.moveTo(bx - cw / 2, yc); ctx.lineTo(bx + cw / 2, yc); ctx.lineTo(bx + cw * 0.36, yc + 13); ctx.lineTo(bx - cw * 0.36, yc + 13); ctx.closePath(); ctx.fillStyle = D.lin(ctx, bx - cw / 2, 0, bx + cw / 2, 0, [[0, "#8a95a3"], [0.3, "#eef1f5"], [1, "#6c7785"]]); ctx.fill(); ctx.strokeStyle = "#55626f"; ctx.lineWidth = 1; ctx.stroke();
        /* flamme */
        if (feu > 0.01){ var fh = (mob ? 78 : 92) * feu * (0.92 + 0.08 * Math.sin(st.T * 31)), fw = (mob ? 19 : 25) * (0.6 + 0.4 * feu), yy0 = yc + 2, sw = Math.sin(st.T * 17) * 5; ctx.save(); ctx.fillStyle = D.rad(ctx, bx, yy0 - fh * 0.4, 2, fh, [[0, "rgba(255,200,90,.85)"], [1, "rgba(255,160,50,0)"]]); ctx.beginPath(); ctx.arc(bx, yy0 - fh * 0.4, fh, 0, 6.2832); D.rr(ctx, kx, ky, kw, kh, 9); ctx.fill();
          [["#f26a1b", 1], ["#ffb02e", 0.72], ["#fff1b8", 0.42]].forEach(function(z){ var f = z[1]; ctx.fillStyle = z[0]; ctx.beginPath(); ctx.moveTo(bx, yy0); ctx.bezierCurveTo(bx - fw * 1.5 * f, yy0, bx - fw * 1.1 * f, yy0 - fh * 0.55 * f, bx + sw * f, yy0 - fh * f); ctx.bezierCurveTo(bx + fw * 1.1 * f, yy0 - fh * 0.55 * f, bx + fw * 1.5 * f, yy0, bx, yy0); ctx.fill(); }); ctx.restore(); } });
      /* nom du gaz ; chaleur qui sort */
      D.T(ctx, prog <= 0 ? "O_{2}, 30 bar" : prog < 1 ? "combustion" : "CO_{2} + O_{2}", bx, ky + 13, {s:14, w:800, c:prog > 0 && prog < 1 ? D.OTX : D.INK, halo:true});
      if (chaud > 0.05){ ctx.save(); ctx.globalAlpha = Math.min(1, chaud * 1.4); var du = (st.T * 0.9) % 1, ym1 = (by0 + by1) / 2 - 26, lg = mob ? 22 : 28; [[-1, 0], [-1, 52], [1, 0], [1, 52]].forEach(function(z){ var xs = bx + z[0] * (bw / 2 - 4 + du * 7); D.arrow(ctx, xs, ym1 - 26 + z[1], xs + z[0] * lg, ym1 - 26 + z[1], D.RED, 3.4, 11); }); D.tag(ctx, "q", bx + bw / 2 - 1, ym1 + 0.5, {s:14, bg:D.RED}); ctx.restore(); }
      /* poignée de la pastille : sa masse */
      var yh = yc + 7 - hp; G.pel = prog <= 0 ? [bx, yh] : null;
      if (prog <= 0){ if (!on) D.appel(ctx, bx, yh, 7, D.ORANGE, st.T); D.dot(ctx, bx, yh, D.ORANGE, 5.5); } D.tag(ctx, D.fx(mS.value, 2) + (prog >= 1 ? " g brûlé" : " g"), bx, by1 - wl / 2 + 1, {s:12.5, c:D.INK});
      D.T(ctx, "eau", bx - bw / 2 - (mob ? 14 : 20), yw + 15, {s:12.5, w:800, c:D.BLUE});
      /* thermomètre */
      D.raw(ctx, function(){ D.rr(ctx, cx0, yl, cx1 - cx0, hl, 8); ctx.fillStyle = dk ? "#0c1522" : "#22304a"; ctx.fill(); D.rr(ctx, cx0 + 5, yl + 5, cx1 - cx0 - 10, 26, 5); ctx.fillStyle = dk ? "#173a2c" : "#e4f5e6"; ctx.fill(); D.fit(ctx, [D.fx(Tn, 3) + " °C"], (cx0 + cx1) / 2, yl + 18.5, cx1 - cx0 - 14, {s:mob ? 17 : 21, w:800, c:dk ? "#c9f3d6" : "#123a24"}); D.T(ctx, "t = " + D.fx(Math.min(tm, TMAX), 1) + " min", (cx0 + cx1) / 2, yl + 40, {s:12.4, w:700, c:"#dfe8f6"}); });
      /* boîtier de mise à feu */
      var bh = 62, bb = cm - wr; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; } D.rr(ctx, bb, yf - bh / 2, 2 * wr, bh, 9); ctx.fillStyle = D.lin(ctx, 0, yf - bh / 2, 0, yf + bh / 2, [[0, "#51617a"], [1, "#2a3547"]]); ctx.fill(); ctx.restore(); var ap = lu && s < 0.12; boule(ctx, cm, yf - 8, 17, "#39465a"); boule(ctx, cm, yf - 8 + (ap ? 1.5 : 0), ap ? 12.5 : 14, lu ? "#a5261c" : "#e5382b"); D.T(ctx, "mise à feu", cm, yf + 20, {s:12.4, w:800, c:"#eef3fa"}); });
      G.fire = [cm, yf - 8, 14]; if (!on && fin) D.appel(ctx, cm, yf - 8, 16, D.RED, st.T);
      /* la chaîne de calcul, pas à pas */
      var yk = yf + bh / 2 + 19, pas = (yb - 27 - yk) / 3, LN = [["ΔT", v1 ? D.fx(r.dT, 3) + " K" : "?", v1, on && t < 10], ["q = C·ΔT", v2 ? D.fx(r.q, 2) + " kJ" : "?", v2, on && t < 13.6], ["n = m/M", v3 ? D.fx(r.n * 1000, 2) + " mmol" : "?", v3, on && t < 16], ["ΔcU = −q/n", v4 ? D.fx(r.dU, 0) + " kJ/mol" : "?", v4, on]];
      LN.forEach(function(z, j){ var y = yk + j * pas, ac = z[2] && z[3] && (!LN[j + 1] || !LN[j + 1][2]); if (ac) D.raw(ctx, function(){ D.rr(ctx, cx0 - 5, y - 11, cx1 - cx0 + 10, 41, 8); ctx.fillStyle = dk ? "rgba(255,120,100,.15)" : "rgba(200,55,45,.09)"; ctx.fill(); });
        D.fit(ctx, [z[0]], cm, y, cx1 - cx0, {s:13, w:700, c:D.MUT}); D.fit(ctx, [z[1]], cm, y + 18, cx1 - cx0 + 4, {s:mob ? 14.5 : 17, w:800, c:z[2] ? D.RED : D.MUT}); });
      /* équation */
      var EQ = [[F.eq, 13.5], [F.eq.replace(/\((g|s|l)\)/g, ""), 14.5]].map(function(z){ var P = []; z[0].split(/( → | \+ )/).forEach(function(p, j, A){ P.push([sub(p), /O₂/.test(p) && !/H/.test(p) ? (/CO₂/.test(p) ? D.BLUE : D.RED) : D.INK]); }); return [P, z[1]]; }), eq = D.segW(ctx, EQ[0][0], EQ[0][1]) < W - 44 ? EQ[0] : EQ[1], se = eq[1]; while (se > 12.2 && D.segW(ctx, eq[0], se) > W - 40) se -= 0.2; var ew = D.segW(ctx, eq[0], se); if (on && v5 && !v6) D.raw(ctx, function(){ D.rr(ctx, W / 2 - ew / 2 - 7, y0 + hs0 - 25, ew + 14, 21, 8); ctx.fillStyle = dk ? "rgba(110,170,240,.2)" : "rgba(26,95,168,.11)"; ctx.fill(); }); D.seg(ctx, eq[0], W / 2, y0 + hs0 - 14, se, "center");
      /* ---- courbe T(t) ---- */
      var yg = y0 + hs0 + 8, hg = 610 - yg; D.card(ctx, 10, yg, W - 20, hg); var pr = D.nice(r.ex / 2.6), dec = pr >= 1 ? 0 : pr >= 0.1 ? 1 : 2, yt2 = [], yv = Math.ceil((T0_BOMB - 0.05 * r.ex) / pr - 1e-9) * pr; for (; yv < T0_BOMB + r.ex * 1.22; yv += pr) yt2.push([yv, D.fx(yv, dec)]);
      var a = G.a = D.plot(ctx, {L:60, R:W - 28, T:yg + 34, B:610 - 27, x0:0, x1:TMAX, y0:T0_BOMB - 0.08 * r.ex, y1:T0_BOMB + r.ex * 1.16, xt:[0, 2, 4, 6, 8, 10, 12].map(function(v){ return [v, String(v)]; }), yt:yt2});
      D.fit(ctx, ["température de l'eau (°C) selon le temps (min)", "température de l'eau (°C), t en min"], 22, yg + 16, W - 44, {s:13.5, w:800, a:"left"});
      D.line(ctx, [[a.X(TIG), a.T], [a.X(TIG), a.B]], D.ORANGE, 1.6, [4, 4]); flam(ctx, a.X(TIG), a.T + 9, 9, 17, lu ? 1 : 0.35);
      var P = [], te = Math.min(tm, TMAX), nn = 130; for (i = 0; i <= nn; i++){ var x = te * i / nn; P.push([a.X(x), a.Y(T0_BOMB + r.ex * phi(x))]); } D.raw(ctx, function(){ if (P.length > 1 && te > 0){ ctx.beginPath(); ctx.moveTo(a.X(0), a.B); P.forEach(function(q){ ctx.lineTo(q[0], q[1]); }); ctx.lineTo(a.X(te), a.B); ctx.closePath(); ctx.fillStyle = D.rgba(D.nt(ctx, D.RED), 0.09); ctx.fill(); } }); D.line(ctx, P, D.RED, 3);
      if (v1){ var xr = a.X(7.2), ya = a.Y(T0_BOMB), yh2 = a.Y(T0_BOMB + r.dT); D.line(ctx, [[a.X(0), ya], [a.X(TMAX), ya]], D.BLUE, 1.4, [5, 4]); D.arrow(ctx, xr, ya, xr, yh2 + 2, D.BLUE, 2.6, 10); D.T(ctx, "ΔT = " + D.fx(r.dT, 3) + " K", xr + 9, (ya + yh2) / 2 + 2, {s:16, w:800, c:D.BLUE, a:"left", halo:true}); }
      if (!on) D.appel(ctx, a.X(te), a.Y(Tn), 7, D.RED, st.T); D.dot(ctx, a.X(te), a.Y(Tn), D.RED, 6);
      V.end();
      ro.set(0, v1 ? D.fx(r.dT, 3) + " K" : "?"); ro.set(1, v2 ? D.fx(r.q, 2) + " kJ" : "?"); ro.set(2, v3 ? D.fx(r.n * 1000, 3) + " mmol" : "?"); ro.set(3, v4 ? D.fx(r.dU, 1) + " kJ/mol" : "?"); ro.set(4, v5 ? sg(r.dn, 1) + " mol" : "?"); ro.set(5, v6 ? D.fx(r.dH, 1) + " kJ/mol" : "?");
      if (on ? t < 7.6 : !fin) nt("La bombe est rigide : le gaz ne pousse rien, W = 0. Toute l'énergie libérée par la combustion passe en chaleur dans l'acier et l'eau.");
      else if (on && t < 19.8) nt("ΔT est lu au millième de kelvin. Le calorimètre reçoit q = C·ΔT > 0, la réaction cède la même chaleur : ΔcU = −q/n < 0.", "ok");
      else nt("Δn(gaz) = " + D.nz(F.gout, 1) + " (CO₂) − " + D.nz(F.gin, 1) + " (O₂) = " + sg(r.dn, 1) + " mol. " + (r.dn === 0 ? "Autant de moles de gaz avant et après : ΔcH = ΔcU." : "Δn·RT ≈ " + D.fx(r.dn * RT, 2) + " kJ/mol : ΔcH est un peu plus négatif que ΔcU, car à pression constante l'atmosphère pousse sur le gaz qui se contracte.") + " Pouvoir calorifique : " + D.fx(r.q / mS.value, 2) + " kJ/g.", "ok");
    }
    start(); k.draw(function(){ st.wake = Math.max(st.wake, 2); render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if (!st.drag){ if (st.hold > 0) st.hold -= dt; else if (st.tm < TMAX){ var left = dt; while (left > 1e-4 && st.tm < TMAX){ var h = Math.min(left, 0.02); st.tm = Math.min(TMAX, st.tm + rate(st.tm) * h); left -= h; } } }
      if (demo.on || st.tm < TMAX || (st.wake -= dt) > -1e9) render(); }).play();
  }
});
})();
/* </v8 ch-bombe-calorimetrique> */

/* =====================================================================
   5. L'entropie en direct : S = k·ln W (c05)
   ===================================================================== */
var LF = [0]; for (var iL = 1; iL <= 400; iL++) LF[iL] = LF[iL - 1] + Math.log(iL);
function p1lnC(N, n){ return LF[N] - LF[n] - LF[N - n]; }
function p1C(N, n){ var r = 1; n = Math.min(n, N - n); for (var i = 1; i <= n; i++) r = r * (N - n + i) / i; return Math.round(r); }

SFA.sim({
  id:"ch-entropie-microetats", ch:"c05", tag:"Entropie",
  titre:"L'entropie en direct : on retire la cloison",
  resume:"N molécules serrées à gauche, on retire la cloison : elles se répandent et le nombre de micro-états W s'envole. S = k·ln W se calcule en direct.",
  but:"Règle le nombre de molécules N, puis regarde : la cloison se lève et les molécules se répartissent. Le compteur affiche W, le nombre de façons de choisir quelles molécules sont à gauche, et S = k·ln W. Clique sur la cloison (ou fais-la glisser) pour la baisser ou la lever.",
  aRetenir:"Boltzmann : S = k·ln W, avec k = 1,381·10⁻²³ J/K. Avec n molécules à gauche parmi N, W = N!/(n!·(N − n)!). W est maximal pour n = N/2 : c'est l'état d'équilibre, de loin le plus probable. Pour une mole de gaz qui double son volume, ΔS = R·ln 2 = 5,76 J·K⁻¹·mol⁻¹ > 0 : la détente dans le vide est spontanée et irréversible.",
  piege:"L'état « toutes à gauche » n'est pas interdit, il est seulement très improbable : sa probabilité vaut 1/2ᴺ (≈ 8·10⁻³¹ pour N = 100). Ici W ne compte que la répartition gauche/droite ; l'entropie de détente complète vaut N·k·ln 2, et k·ln W s'en approche quand N grandit (ln W<sub>max</sub> ≈ N·ln 2 − ½·ln(πN/2)).",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 360 : 340), g = k.canvas(phone ? 300 : 165);
    var nS = k.slider("Nombre de molécules N", 2, 300, 1, 100, "", reset);
    k.button("Tout remettre à gauche", reset, true);
    var wb = k.button("Baisser la cloison", function(){ st.target = st.target > 0.5 ? 0 : 1; st.auto = -1; });
    var ro = k.readouts(["À gauche / à droite", "Micro-états W = C(N, n)", "ln W", "S = k·ln W", "S à l'équilibre (n = N/2)", "P(toutes à gauche) = 1/2ᴺ"]);
    var nt = k.note("", "ok");
    var st = {P:[], lift:0, target:0, auto:1.3, hist:[], t:0, drag:null};
    function reset(){
      var N = Math.round(nS.value); st.P = [];
      for (var i = 0; i < N; i++){ var a = Math.random() * 2 * PI, v = 0.25 + Math.random() * 0.25; st.P.push({x:0.03 + Math.random() * 0.44, y:0.04 + Math.random() * 0.92, z:Math.random(), vx:Math.cos(a) * v, vy:Math.sin(a) * v, vz:(Math.random() - 0.5) * 0.3}); }
      st.lift = 0; st.target = 0; st.auto = 1.3; st.hist = []; st.t = 0;
    }
    reset();
    var geo = {};
    c.pointer(function(type, p){
      if (type === "down" && geo.wx != null && Math.abs(p.x - geo.wx) < 26 && p.y > geo.top - 40 && p.y < geo.bot){ st.drag = {y:p.y, l:st.lift, moved:false}; st.auto = -1; }
      if (type === "drag" && st.drag){ var l = st.drag.l + (st.drag.y - p.y) / (geo.bot - geo.top); st.lift = st.target = Math.max(0, Math.min(1, l)); if (Math.abs(p.y - st.drag.y) > 4) st.drag.moved = true; }
      if (type === "up" && st.drag){ if (!st.drag.moved) st.target = st.lift > 0.5 ? 0 : 1; st.drag = null; }
    });
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.auto > 0){ st.auto -= dt; if (st.auto <= 0){ st.target = 1; st.auto = -1; } }
      if (!st.drag) st.lift += Math.max(-dt * 1.6, Math.min(dt * 1.6, st.target - st.lift));
      var gap = st.lift, r = 0.012;
      st.P.forEach(function(q){
        var x0 = q.x; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt;
        if (q.x < r){ q.x = r; q.vx = Math.abs(q.vx); } if (q.x > 1 - r){ q.x = 1 - r; q.vx = -Math.abs(q.vx); }
        if (q.y < r){ q.y = r; q.vy = Math.abs(q.vy); } if (q.y > 1 - r){ q.y = 1 - r; q.vy = -Math.abs(q.vy); }
        if (q.z < 0){ q.z = 0; q.vz = Math.abs(q.vz); } if (q.z > 1){ q.z = 1; q.vz = -Math.abs(q.vz); }
        /* cloison en x = 0,5 : passage seulement sous son bord inférieur (y < lift) */
        if ((x0 - 0.5) * (q.x - 0.5) <= 0 && q.y > gap && x0 !== 0.5){ q.x = x0 < 0.5 ? 0.5 - r : 0.5 + r; q.vx = -q.vx; }
      });
      var nL = 0; st.P.forEach(function(q){ if (q.x < 0.5) nL++; });
      st.nL = nL;
      st.hist.push(p1lnC(st.P.length, nL)); if (st.hist.length > 900) st.hist.shift();
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, N = st.P.length, nL = st.nL == null ? N : st.nL, nR = N - nL;
      var lnW = p1lnC(N, nL), Wv = Math.exp(lnW), Sv = K_B * lnW, lnMax = p1lnC(N, Math.floor(N / 2));
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#f3f6fa"); bg.addColorStop(1, "#e2e9f1"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      /* compteur */
      var topH = phone ? 92 : 74;
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 2;
      var cg = ctx.createLinearGradient(0, 8, 0, topH); cg.addColorStop(0, "#1b2638"); cg.addColorStop(1, "#0d1522"); ctx.fillStyle = cg; p1rr(ctx, 10, 8, W - 20, topH - 12, 10); ctx.fill(); ctx.restore();
      var wStr = lnW < Math.log(1e6) ? p1int(p1C(N, nL)) : p1sci(Wv, 3);
      var big = phone ? 22 : 27;
      p1txt(S, c, "W =", 24, phone ? 32 : 40, {size:big * 0.75, color:"#9fb3c8", align:"left"});
      p1txt(S, c, wStr, 24 + big * 2.1, phone ? 32 : 40, {size:big, color:"#ffd34d", align:"left", weight:800});
      var sStr = "S = k·ln W = " + (Sv === 0 ? "0" : p1sci(Sv, 3)) + " J/K";
      p1txt(S, c, sStr, phone ? 24 : W - 24, phone ? 64 : 40, {size:phone ? 14 : 15, color:"#a7f3b5", align:phone ? "left" : "right", weight:800});
      if (!phone) p1txt(S, c, "micro-états : façons de choisir les " + nL + " molécules de gauche parmi " + N, 24, 60, {size:10.5, color:"#9fb3c8", align:"left", weight:600});
      /* boîte en perspective */
      var bx0 = W * 0.06, bw = W * 0.82, by0 = topH + 46, bh = H - by0 - 18, ox = bw * 0.1, oy = -26;
      function P3(x, y, z){ return [bx0 + x * bw + z * ox, by0 + bh - y * bh + z * oy]; }
      /* fond et arêtes arrière */
      ctx.save(); ctx.fillStyle = "rgba(205,220,236,.55)";
      var b00 = P3(0, 0, 1), b10 = P3(1, 0, 1), b11 = P3(1, 1, 1), b01 = P3(0, 1, 1);
      ctx.beginPath(); ctx.moveTo(b00[0], b00[1]); ctx.lineTo(b10[0], b10[1]); ctx.lineTo(b11[0], b11[1]); ctx.lineTo(b01[0], b01[1]); ctx.closePath(); ctx.fill();
      var f00 = P3(0, 0, 0), f10 = P3(1, 0, 0);
      ctx.fillStyle = "rgba(170,185,205,.55)"; ctx.beginPath(); ctx.moveTo(f00[0], f00[1]); ctx.lineTo(f10[0], f10[1]); ctx.lineTo(b10[0], b10[1]); ctx.lineTo(b00[0], b00[1]); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(90,110,140,.45)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      /* molécules (de l'arrière vers l'avant) */
      var rp = Math.max(3.2, Math.min(9, 72 / Math.sqrt(Math.max(N, 4)))) * (phone ? 0.85 : 1);
      var order = st.P.slice().sort(function(a, b){ return b.z - a.z; });
      order.forEach(function(q){ var p = P3(q.x, q.y, q.z); p1ball(ctx, p[0], p[1], rp * (1 - 0.22 * q.z), q.x < 0.5 ? "#2f6fd6" : "#e0702a"); });
      /* cloison (plaque de verre qui coulisse vers le haut) */
      var lift = st.lift, c0 = P3(0.5, lift, 0), c1 = P3(0.5, lift, 1), c2 = P3(0.5, 1 + lift, 1), c3 = P3(0.5, 1 + lift, 0);
      ctx.save(); ctx.beginPath(); ctx.rect(0, topH + 2, W, H); ctx.clip(); ctx.fillStyle = "rgba(140,190,230,.32)"; ctx.strokeStyle = "rgba(40,90,150,.8)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(c1[0], c1[1]); ctx.lineTo(c2[0], c2[1]); ctx.lineTo(c3[0], c3[1]); ctx.closePath(); ctx.fill(); ctx.stroke();
      var hx = (c2[0] + c3[0]) / 2, hy = (c2[1] + c3[1]) / 2;
      ctx.fillStyle = "#2c3a4e"; p1rr(ctx, hx - 14, hy - 8, 28, 9, 4); ctx.fill(); ctx.restore();
      geo.wx = (c0[0] + c1[0]) / 2; geo.top = Math.min(c2[1], c3[1]); geo.bot = by0 + bh; 
      /* arêtes avant (verre) */
      var f11 = P3(1, 1, 0), f01 = P3(0, 1, 0);
      ctx.save(); ctx.strokeStyle = "rgba(60,80,110,.7)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(f00[0], f00[1]); ctx.lineTo(f10[0], f10[1]); ctx.lineTo(f11[0], f11[1]); ctx.lineTo(f01[0], f01[1]); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(f01[0], f01[1]); ctx.lineTo(b01[0], b01[1]); ctx.lineTo(b11[0], b11[1]); ctx.lineTo(f11[0], f11[1]); ctx.moveTo(f10[0], f10[1]); ctx.lineTo(b10[0], b10[1]); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.10)"; ctx.fillRect(f01[0], f01[1], f11[0] - f01[0], f10[1] - f01[1]);
      ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(f01[0] + 10, f01[1] + 12); ctx.lineTo(f01[0] + 40, f01[1] + 12); ctx.stroke();
      ctx.restore();
      p1txt(S, c, "gauche : " + nL, P3(0.25, 0, 0)[0], by0 + bh + 10, {size:p1fz(c, 12), color:"#2f6fd6"});
      p1txt(S, c, "droite : " + nR, P3(0.75, 0, 0)[0], by0 + bh + 10, {size:p1fz(c, 12), color:"#e0702a"});
      p1txt(S, c, st.lift > 0.5 ? "clique la cloison pour la baisser" : "clique la cloison pour la lever", W - 10, topH + 8, {size:p1fz(c, 10.5), color:"#5f6b7a", align:"right", weight:600});
      wb.textContent = st.target > 0.5 ? "Baisser la cloison" : "Lever la cloison";

      /* ---- distribution C(N, n)/2ᴺ et évolution de ln W ---- */
      g.clear(); var gx = g.ctx, GW = g.W, GH = g.H;
      var r1 = phone ? {x:0, y:0, w:GW, h:GH / 2} : {x:0, y:0, w:GW * 0.55, h:GH}, r2 = phone ? {x:0, y:GH / 2, w:GW, h:GH / 2} : {x:GW * 0.55, y:0, w:GW * 0.45, h:GH};
      var L1 = r1.x + 40, R1 = r1.x + r1.w - 10, T1 = r1.y + 22, B1 = r1.y + r1.h - 26;
      var pmax = Math.exp(lnMax - N * Math.LN2);
      p1txt(S, g, "Probabilité de n molécules à gauche", L1, r1.y + 10, {size:p1fz(g, 11.5), align:"left", color:"#2c3a4e"});
      var bwd = (R1 - L1) / (N + 1);
      for (var n2 = 0; n2 <= N; n2++){
        var pv = Math.exp(p1lnC(N, n2) - N * Math.LN2), hh = pv / pmax * (B1 - T1);
        gx.fillStyle = n2 === nL ? "#c26a0c" : "rgba(47,111,214,.55)";
        gx.fillRect(L1 + n2 * bwd + (bwd > 3 ? 0.5 : 0), B1 - hh, Math.max(1, bwd - (bwd > 3 ? 1 : 0)), hh);
      }
      S.draw.line(g, L1, B1, R1, B1, "#a3adba", 1);
      var xn = L1 + (nL + 0.5) * bwd;
      S.draw.line(g, xn, T1 - 4, xn, B1, "#c26a0c", 1.4, [3, 3]);
      [0, Math.floor(N / 2), N].forEach(function(v){ p1txt(S, g, String(v), L1 + (v + 0.5) * bwd, B1 + 10, {size:10, color:"#5f6b7a", weight:600}); });
      p1txt(S, g, "n = " + nL, Math.max(L1 + 20, Math.min(R1 - 20, xn)), B1 + 21, {size:p1fz(g, 11), color:"#c26a0c"});
      /* trace ln W(t) */
      var L2 = r2.x + 44, R2 = r2.x + r2.w - 12, T2 = r2.y + 22, B2 = r2.y + r2.h - 26, ymax = Math.max(1, N * Math.LN2) * 1.05;
      p1txt(S, g, "ln W au cours du temps", L2, r2.y + 10, {size:p1fz(g, 11.5), align:"left", color:"#2c3a4e"});
      S.draw.line(g, L2, B2, R2, B2, "#a3adba", 1); S.draw.line(g, L2, T2, L2, B2, "#a3adba", 1);
      var yMx = B2 - lnMax / ymax * (B2 - T2), yN2 = B2 - N * Math.LN2 / ymax * (B2 - T2);
      S.draw.line(g, L2, yMx, R2, yMx, "#24775a", 1.2, [5, 4]); S.draw.line(g, L2, yN2, R2, yN2, "#6236c4", 1, [2, 3]);
      p1txt(S, g, "ln W max = " + fmtN(lnMax, 1), R2, yMx + 9, {size:10, color:"#24775a", align:"right", halo:true});
      p1txt(S, g, "N ln 2 = " + fmtN(N * Math.LN2, 1), R2, yN2 - 8, {size:10, color:"#6236c4", align:"right", halo:true});
      gx.save(); gx.beginPath(); var hs = st.hist, nh = hs.length;
      for (var j = 0; j < nh; j++){ var xh = L2 + j / 900 * (R2 - L2), yh = B2 - hs[j] / ymax * (B2 - T2); if (j) gx.lineTo(xh, yh); else gx.moveTo(xh, yh); }
      gx.lineWidth = 2; gx.strokeStyle = "#1f4b9e"; gx.stroke(); gx.restore();
      p1txt(S, g, "0", L2 - 6, B2, {size:10, color:"#5f6b7a", align:"right", weight:600});
      p1txt(S, g, "temps →", R2, B2 + 11, {size:10, color:"#5f6b7a", align:"right", weight:600});

      ro.set(0, nL + " / " + nR);
      ro.set(1, lnW < Math.log(1e15) ? p1int(p1C(N, nL)) : p1sciH(Wv, 3));
      ro.set(2, S.fmt(lnW, 2));
      ro.set(3, Sv === 0 ? "0 J/K" : p1sciH(Sv, 3) + " J/K");
      ro.set(4, p1sciH(K_B * lnMax, 3) + " J/K");
      ro.set(5, p1sciH(Math.pow(2, -N), 2));
      var msg = "Pour N = " + N + " : ln W<sub>max</sub> = " + S.fmt(lnMax, 2) + ", proche de N·ln 2 = " + S.fmt(N * Math.LN2, 2) + " (écart ½·ln(πN/2) = " + S.fmt(0.5 * Math.log(PI * N / 2), 2) + "). À l'échelle d'une mole (N = 6,022·10²³), la détente donne ΔS = R·ln 2 = " + S.fmt(R_GP * Math.LN2, 2) + " J/K et le retour spontané de toutes les molécules à gauche n'arrive jamais.";
      if (msg !== nt._m){ nt.set(msg, "ok"); nt._m = msg; }
    });
  }
});

})();
