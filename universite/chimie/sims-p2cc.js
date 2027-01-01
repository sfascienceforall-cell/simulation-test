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
/* Chimie BA1 · lot P2-CC (novembre 2026) — simulations SFA originales, dessinées à la main sur canevas 2D.
   ch-exo-endo-mains · ch-entropie-univers (c05) · ch-minimum-g (c05) · ch-equilibre-dynamique (c06) */
(function(){
var PI = Math.PI;
var R_GP = 8.314462618;

/* ---------- aides de dessin (préfixe cc) ---------- */
function ccShade(hex, f){
  var n = parseInt(String(hex).replace("#", ""), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(r) + "," + q(g) + "," + q(b) + ")";
}
function ccRgba(hex, a){ var n = parseInt(String(hex).replace("#", ""), 16); return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")"; }
function ccBall(ctx, x, y, r, hex, alpha){
  if (!(r > 0.3)) return;
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.05);
  g.addColorStop(0, ccShade(hex, 0.78)); g.addColorStop(0.45, hex); g.addColorStop(1, ccShade(hex, -0.5));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * PI); ctx.fill(); ctx.restore();
}
function ccRR(ctx, x, y, w, h, r){
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function ccEll(ctx, cx, cy, rx, ry){ ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, 2 * PI); }
function ccFz(c, b){ return c.W < 440 ? Math.max(9.5, b - 1.5) : b; }
function ccN(x, d){
  if (x == null || !isFinite(x)) return "—";
  var s = Number(x).toFixed(d);
  if (d > 0) s = s.replace(/\.?0+$/, "");
  if (/^-0$/.test(s)) s = "0";
  return s.replace("-", "−").replace(".", ",");
}
/* nombre avec décimales fixes (pas de zéros retirés) */
function ccF(x, d){ if (x == null || !isFinite(x)) return "—"; var s = Number(x).toFixed(d); if (/^-0(\.0+)?$/.test(s)) s = s.slice(1); return s.replace("-", "−").replace(".", ","); }
function ccSg(x, d){ return (x > 0 && Math.abs(x) >= 0.5 * Math.pow(10, -d) ? "+" : "") + ccF(x, d); }
function ccT(S, c, s, x, y, o){ S.draw.text(c, s, x, y, o); }
/* palette « caméra thermique » : 0 °C bleu nuit → 60 °C blanc chaud */
var CC_TH = [[0, [24, 10, 96]], [0.18, [40, 80, 230]], [0.36, [30, 200, 220]], [0.5, [60, 205, 90]], [0.64, [245, 225, 60]], [0.8, [250, 130, 30]], [0.92, [230, 40, 30]], [1, [255, 235, 220]]];
function ccThermal(T, a){
  var u = Math.max(0, Math.min(1, T / 60)), i = 0;
  while (i < CC_TH.length - 2 && u > CC_TH[i + 1][0]) i++;
  var p = CC_TH[i], q = CC_TH[i + 1], f = (u - p[0]) / (q[0] - p[0]);
  var r = Math.round(p[1][0] + (q[1][0] - p[1][0]) * f), g = Math.round(p[1][1] + (q[1][1] - p[1][1]) * f), b = Math.round(p[1][2] + (q[1][2] - p[1][2]) * f);
  return a == null ? "rgb(" + r + "," + g + "," + b + ")" : "rgba(" + r + "," + g + "," + b + "," + a + ")";
}
/* flèche ondulée (chaleur) */
function ccHeat(S, c, x1, y1, x2, y2, col, ph){
  var ctx = c.ctx, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (L < 4) return;
  var ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath();
  for (var i = 0; i <= 30; i++){ var s = i / 30 * (L - 9), w = Math.sin(s / 6 - ph * 6) * 3.2; var x = x1 + ux * s + nx * w, y = y1 + uy * s + ny * w; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
  ctx.stroke(); ctx.restore();
  S.draw.arrow(c, x2 - ux * 10, y2 - uy * 10, x2, y2, col, 3);
}
/* petite algèbre 3D (projection à la main, comme sims-L15) */
function ccRot(p, a, b){
  var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1];
  return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)];
}

/* =====================================================================
   1. Chaufferette et poche de froid : le signe de ΔH (c05)
   ===================================================================== */
var CC_SALTS = [
  {nom:"CaCl₂", M:110.98, dH:-81.3, react:"CaCl₂(s) + eau", prod:"Ca²⁺(aq) + 2 Cl⁻(aq)", cat:{c:"#b9c2cf", r:1.0, q:"2+"}, an:{c:"#3fb24f", r:1.15, q:"−"}, ratio:2, use:"chaufferette"},
  {nom:"NH₄NO₃", M:80.04, dH:25.7, react:"NH₄NO₃(s) + eau", prod:"NH₄⁺(aq) + NO₃⁻(aq)", cat:{c:"#4f6fd8", r:1.05, q:"+", nh4:true}, an:{c:"#d6493a", r:1.15, q:"−", no3:true}, ratio:1, use:"poche de froid"}
];
var CC_CP = 4.18, CC_T0 = 20, CC_SKIN = 33;
function ccMix(i, m, V){
  var s = CC_SALTS[i], n = m / s.M, dHt = n * s.dH, dT = -dHt * 1000 / ((V + m) * CC_CP);
  return {n:n, dH:dHt, dT:dT, Tf:CC_T0 + dT};
}

SFA.sim({
  id:"ch-exo-endo-mains", ch:"c05", tag:"Enthalpie",
  titre:"Chaufferette et poche de froid : le signe de ΔH",
  resume:"Deux béchers, deux sels : le chlorure de calcium chauffe l'eau, le nitrate d'ammonium la refroidit. Ta main, vue à la caméra thermique, sent la différence ; le diagramme d'enthalpie montre la flèche vers le bas ou vers le haut.",
  but:"Choisis la masse de sel et le volume d'eau, puis regarde : la spatule verse CaCl₂ à gauche et NH₄NO₃ à droite. Les mains et les solutions prennent les couleurs d'une caméra thermique, le thermomètre affiche la température. Glisse le viseur dans un bécher pour voir, à la loupe, les ions s'entourer de molécules d'eau.",
  aRetenir:"Le <b>système</b> est le sel qui se dissout ; le <b>milieu</b> est l'eau du bécher, le verre, ta main, l'air. ΔH < 0 (exothermique) : le système cède de la chaleur au milieu, qui se réchauffe (CaCl₂, chaufferette). ΔH > 0 (endothermique) : le système prend de la chaleur au milieu, qui se refroidit (NH₄NO₃, poche de froid). Bilan : q(eau) = −n·Δ<sub>sol</sub>H = m<sub>solution</sub>·c·ΔT.",
  piege:"« La solution est froide, donc le système a perdu de la chaleur » : faux. C'est le milieu (l'eau, ta main) qui a perdu de la chaleur ; le système l'a reçue, donc ΔH > 0. Le thermomètre mesure le milieu, pas l'énergie des ions. Et la masse de la solution compte le sel dissous, pas seulement l'eau.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 400 : 410), g = k.canvas(phone ? 210 : 176);
    var st = {t:0, vx:null, vy:null, drag:false, bub:[], ions:[[], []], wat:[], seed:1};
    var mS = k.slider("Masse de sel dans chaque bécher", 2, 30, 1, 10, "g", restart);
    var vS = k.slider("Volume d'eau dans chaque bécher", 50, 200, 10, 100, "mL", restart);
    var thT = k.toggle("Caméra thermique (mains et solutions)", true);
    var loopT = k.toggle("Recommencer en boucle", true);
    k.button("Verser à nouveau", restart, true);
    var ro = k.readouts(["CaCl₂ dissous", "ΔH (CaCl₂)", "T finale (CaCl₂)", "NH₄NO₃ dissous", "ΔH (NH₄NO₃)", "T finale (NH₄NO₃)"]);
    var nt = k.note("", "ok");
    k.note("Δ<sub>sol</sub>H° (25 °C, dilution infinie) : CaCl₂ −81,3 kJ/mol ; NH₄NO₃ +25,7 kJ/mol. Eau à 20 °C au départ, bécher isolé (on lit ΔT juste après la dissolution), c = 4,18 J·g⁻¹·K⁻¹ pour la solution, masse = eau (1,00 g/mL) + sel. M(CaCl₂) = 110,98 g/mol ; M(NH₄NO₃) = 80,04 g/mol. Valeur à dilution infinie : ΔT un peu surestimé pour les solutions concentrées.", "");
    function rnd(){ st.seed = (st.seed * 16807) % 2147483647; return (st.seed - 1) / 2147483646; }
    function restart(){
      st.t = 0; st.seed = 7;
      for (var i = 0; i < 2; i++){
        st.ions[i] = [];
        var SL = [[-0.42, -0.5], [0.12, -0.62], [0.55, -0.22], [-0.62, 0.02], [-0.02, -0.08], [0.5, 0.3], [-0.3, 0.38]];
        for (var j = 0; j < 7; j++) st.ions[i].push({x:SL[j][0], y:SL[j][1], ph:rnd() * 6.3, an:CC_SALTS[i].ratio === 2 ? (j % 3 !== 0) : (j % 2 === 1), rot:rnd() * 6.3});
      }
      st.wat = [];
      for (var w = 0; w < 14; w++) st.wat.push({x:rnd() * 2 - 1, y:rnd() * 2 - 1, vx:rnd() - 0.5, vy:rnd() - 0.5, a:rnd() * 6.3, va:rnd() - 0.5});
      st.dots = [[], []];
      for (var d = 0; d < 2; d++) for (var e = 0; e < 40; e++) st.dots[d].push({x:rnd(), y:rnd(), ph:rnd() * 6.3});
    }
    restart();
    var TP = 0.9, TAU = 1.4;
    function prog(t){ return t < TP ? 0 : 1 - Math.exp(-(t - TP) / TAU); }
    var geo = {};
    c.pointer(function(type, p){
      if (type === "down"){ st.drag = true; st.vx = p.x; st.vy = p.y; }
      if (type === "drag" && st.drag){ st.vx = Math.max(6, Math.min(c.W - 6, p.x)); st.vy = Math.max(6, Math.min(c.H - 6, p.y)); }
      if (type === "up") st.drag = false;
    });
    c.cv.style.cursor = "crosshair";
    var lp = k.loop(function(dt){
      st.t += dt;
      if (loopT.value && st.t > 11.5) restart();
      /* molécules d'eau de la loupe */
      st.wat.forEach(function(w){ w.x += w.vx * dt * st.sp * 0.9; w.y += w.vy * dt * st.sp * 0.9; w.a += w.va * dt * st.sp * 3;
        if (w.x * w.x + w.y * w.y > 0.9){ w.vx = -w.vx; w.vy = -w.vy; w.x *= 0.97; w.y *= 0.97; } });
      k.redraw();
    });
    lp.play();
    st.sp = 1;

    /* main posée contre la paroi (dir = +1 : vient de la gauche) ; colorée par la température */
    function hand(ctx, xw, y, dir, u, Tc, thermal){
      ctx.save(); ctx.translate(xw, y); ctx.scale(dir * u, u);
      var gr;
      if (thermal){
        gr = ctx.createLinearGradient(40, 0, -120, 0);
        gr.addColorStop(0, ccThermal(Tc)); gr.addColorStop(0.35, ccThermal(Tc + (CC_SKIN - Tc) * 0.55)); gr.addColorStop(0.75, ccThermal(CC_SKIN)); gr.addColorStop(1, ccThermal(CC_SKIN));
      } else {
        gr = ctx.createLinearGradient(0, -24, 0, 24); gr.addColorStop(0, "#f2c7a5"); gr.addColorStop(0.6, "#e3a983"); gr.addColorStop(1, "#c98a66");
      }
      /* manche de blouse */
      ctx.fillStyle = "rgba(0,0,0,.16)"; ccRR(ctx, -260, 30, 220, 10, 5); ctx.fill();
      var sl = ctx.createLinearGradient(0, -22, 0, 22); sl.addColorStop(0, "#ffffff"); sl.addColorStop(0.55, "#e7ebf0"); sl.addColorStop(1, "#b9c1cc");
      ctx.fillStyle = sl; ccRR(ctx, -260, -22, 190, 44, 14); ctx.fill(); ctx.strokeStyle = "#a9b2be"; ctx.lineWidth = 1 / u; ctx.stroke();
      /* avant-bras + paume */
      ctx.fillStyle = gr;
      ccRR(ctx, -84, -15, 60, 30, 12); ctx.fill();
      ccEll(ctx, -16, 0, 25, 21); ctx.fill();
      /* pouce (au-dessus) */
      ctx.save(); ctx.translate(-22, -16); ctx.rotate(-0.45); ccRR(ctx, 0, -6, 30, 12, 6); ctx.fill(); ctx.restore();
      /* doigts qui enserrent le bécher (devant le verre) */
      [[-13, 40], [-4, 46], [5, 44], [14, 36]].forEach(function(f){ ccRR(ctx, -6, f[0] - 4.6, f[1] + 6, 9.2, 4.6); ctx.fill(); });
      ctx.strokeStyle = thermal ? "rgba(255,255,255,.35)" : "rgba(120,70,45,.45)"; ctx.lineWidth = 1 / u;
      [[-13, 40], [-4, 46], [5, 44], [14, 36]].forEach(function(f){ ccRR(ctx, -6, f[0] - 4.6, f[1] + 6, 9.2, 4.6); ctx.stroke(); });
      /* ongles */
      if (!thermal){ ctx.fillStyle = "rgba(255,230,220,.8)"; [[-13, 40], [-4, 46], [5, 44], [14, 36]].forEach(function(f){ ccRR(ctx, f[1] - 6, f[0] - 3, 6, 6, 2.5); ctx.fill(); }); }
      ctx.restore();
    }
    function beakerBack(ctx, x0, y0, w, h){
      ctx.save();
      var gb = ctx.createLinearGradient(x0, 0, x0 + w, 0);
      gb.addColorStop(0, "rgba(190,210,230,.30)"); gb.addColorStop(0.5, "rgba(235,245,255,.10)"); gb.addColorStop(1, "rgba(170,195,220,.32)");
      ctx.fillStyle = gb; ctx.fillRect(x0, y0, w, h);
      ctx.restore();
    }
    function beakerFront(ctx, x0, y0, w, h, ry){
      ctx.save();
      ctx.strokeStyle = "rgba(120,150,180,.85)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + h - ry); ctx.quadraticCurveTo(x0, y0 + h, x0 + ry * 1.5, y0 + h); ctx.lineTo(x0 + w - ry * 1.5, y0 + h); ctx.quadraticCurveTo(x0 + w, y0 + h, x0 + w, y0 + h - ry); ctx.lineTo(x0 + w, y0); ctx.stroke();
      ccEll(ctx, x0 + w / 2, y0, w / 2, ry); ctx.strokeStyle = "rgba(140,170,200,.9)"; ctx.stroke();
      /* bec verseur */
      ctx.beginPath(); ctx.moveTo(x0 + 2, y0 - 1); ctx.quadraticCurveTo(x0 - 7, y0 - 6, x0 - 9, y0 - 2); ctx.stroke();
      /* reflets */
      ctx.fillStyle = "rgba(255,255,255,.38)"; ctx.fillRect(x0 + w * 0.1, y0 + ry + 6, w * 0.05, h - ry * 2 - 14);
      ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(x0 + w * 0.82, y0 + ry + 10, w * 0.03, h - ry * 2 - 22);
      /* graduations */
      ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1;
      for (var q = 1; q <= 4; q++){ var yy = y0 + h - h * 0.92 * (q * 50) / 230; ctx.beginPath(); ctx.moveTo(x0 + w * 0.6, yy); ctx.lineTo(x0 + w * (q % 2 ? 0.7 : 0.76), yy); ctx.stroke(); }
      ctx.restore();
    }
    /* ion dans la loupe, avec sa couche d'hydratation orientée */
    function ion(ctx, x, y, s, sp, rot, wob, isAn){
      var rr = 6.5 * s * sp.r, shell = 4, d = rr + 7 * s;
      for (var k2 = 0; k2 < shell; k2++){
        var a = rot + k2 * 2 * PI / shell + Math.sin(wob + k2) * 0.12, wx = x + Math.cos(a) * d, wy = y + Math.sin(a) * d;
        /* O vers le cation, H vers l'anion */
        water(ctx, wx, wy, s * 0.95, isAn ? a + PI : a, 0.95);
      }
      if (sp.nh4){
        ccBall(ctx, x, y, rr * 0.8, "#3d5fcf");
        for (var h2 = 0; h2 < 4; h2++){ var ah = rot * 1.3 + h2 * PI / 2; ccBall(ctx, x + Math.cos(ah) * rr * 0.75, y + Math.sin(ah) * rr * 0.75, rr * 0.42, "#eef2f7"); }
      } else if (sp.no3){
        for (var o2 = 0; o2 < 3; o2++){ var ao = rot + o2 * 2 * PI / 3; ccBall(ctx, x + Math.cos(ao) * rr * 0.72, y + Math.sin(ao) * rr * 0.72, rr * 0.5, "#d6392f"); }
        ccBall(ctx, x, y, rr * 0.45, "#3d5fcf");
      } else ccBall(ctx, x, y, rr, sp.c);
      S.draw.text({ctx:ctx}, sp.q, x + rr * 0.8, y - rr * 0.85, {size:Math.max(8, 8.5 * s), color:"#0f1b2d", weight:800, halo:"rgba(255,255,255,.85)"});
    }
    /* molécule d'eau : O rouge et deux H ; a = direction dans laquelle pointe l'O */
    function water(ctx, x, y, s, a, al){
      var h1 = a + PI + 0.91, h2 = a + PI - 0.91, d = 4.4 * s;
      ccBall(ctx, x + Math.cos(h1) * d, y + Math.sin(h1) * d, 2.4 * s, "#eef2f7", al);
      ccBall(ctx, x + Math.cos(h2) * d, y + Math.sin(h2) * d, 2.4 * s, "#eef2f7", al);
      ccBall(ctx, x, y, 3.9 * s, "#d6392f", al);
    }

    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, t = st.t, p = prog(t), th = thT.value, m = mS.value, V = vS.value;
      var R = [ccMix(0, m, V), ccMix(1, m, V)], Tn = [CC_T0 + R[0].dT * p, CC_T0 + R[1].dT * p];
      /* --- décor : mur carrelé, étagère, paillasse --- */
      var wall = ctx.createLinearGradient(0, 0, 0, H); wall.addColorStop(0, "#e7edf3"); wall.addColorStop(1, "#cfd8e2");
      ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1;
      for (var gx = 0; gx < W; gx += 34){ ctx.beginPath(); ctx.moveTo(gx + 0.5, 0); ctx.lineTo(gx + 0.5, H); ctx.stroke(); }
      for (var gy = 0; gy < H; gy += 34){ ctx.beginPath(); ctx.moveTo(0, gy + 0.5); ctx.lineTo(W, gy + 0.5); ctx.stroke(); }
      if (th){ ctx.fillStyle = "rgba(10,14,40,.55)"; ctx.fillRect(0, 0, W, H); }
      var benchY = H * 0.8;
      var wood = ctx.createLinearGradient(0, benchY, 0, H); wood.addColorStop(0, "#8a6542"); wood.addColorStop(0.12, "#6d4c30"); wood.addColorStop(1, "#4a321f");
      ctx.fillStyle = wood; ctx.fillRect(0, benchY, W, H - benchY);
      ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.fillRect(0, benchY, W, 3);
      if (th){ ctx.fillStyle = "rgba(10,14,40,.45)"; ctx.fillRect(0, benchY, W, H - benchY); }
      /* --- géométrie --- */
      var bw = Math.min(W * 0.27, 150), bh = Math.min(H * 0.42, bw * 1.25), ry = bw * 0.1, yb = benchY - 2, y0 = yb - bh;
      var cxs = [W * 0.27, W * 0.73];
      geo.b = [];
      for (var i = 0; i < 2; i++){
        var cx = cxs[i], x0 = cx - bw / 2, lh = bh * 0.92 * (V + m * 0.45 * p) / 230, ly = yb - lh;
        geo.b.push({x0:x0, x1:x0 + bw, ly:ly, yb:yb});
        /* ombre */
        ctx.save(); ctx.fillStyle = "rgba(0,0,0,.28)"; ccEll(ctx, cx + 6, yb + 3, bw * 0.56, ry * 0.9); ctx.fill(); ctx.restore();
        beakerBack(ctx, x0, y0, bw, bh);
        /* solution */
        var lc = th ? ccThermal(Tn[i]) : null;
        var lg = ctx.createLinearGradient(x0, 0, x0 + bw, 0);
        if (th){ lg.addColorStop(0, ccThermal(Tn[i] - 3, 0.95)); lg.addColorStop(0.45, ccThermal(Tn[i] + 1.5, 0.95)); lg.addColorStop(1, ccThermal(Tn[i] - 4, 0.95)); }
        else { lg.addColorStop(0, "rgba(120,175,220,.55)"); lg.addColorStop(0.5, "rgba(190,225,250,.45)"); lg.addColorStop(1, "rgba(110,160,210,.6)"); }
        ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(x0 + 1, ly); ctx.lineTo(x0 + 1, yb - ry); ctx.quadraticCurveTo(x0 + 1, yb, x0 + ry * 1.5, yb); ctx.lineTo(x0 + bw - ry * 1.5, yb); ctx.quadraticCurveTo(x0 + bw - 1, yb, x0 + bw - 1, yb - ry); ctx.lineTo(x0 + bw - 1, ly); ctx.closePath(); ctx.fill();
        ccEll(ctx, cx, ly, bw / 2 - 1, ry * 0.85); ctx.fillStyle = th ? ccThermal(Tn[i] + 2, 0.9) : "rgba(215,238,252,.75)"; ctx.fill();
        /* ions dissous (points fins qui dérivent) */
        var nd = Math.round(p * 34);
        ctx.fillStyle = th ? "rgba(255,255,255,.55)" : "rgba(255,255,255,.85)";
        for (var d = 0; d < nd; d++){ var dd = st.dots[i][d]; var px = x0 + 6 + (bw - 12) * ((dd.x + 0.04 * Math.sin(t * 0.7 + dd.ph)) % 1), py = ly + 6 + (lh - 14) * ((dd.y + 0.03 * Math.cos(t * 0.5 + dd.ph) + 1) % 1); ctx.fillRect(px, py, 1.8, 1.8); }
        /* tas de cristaux au fond, qui fond */
        var nc = Math.round((t < TP ? 0 : 1 - p) * (4 + m * 0.9));
        for (var q = 0; q < nc; q++){
          var row = Math.floor(Math.sqrt(q)), col = q - row * row, sx = cx + (col - row) * 6.2 + (row % 2) * 1.5, sy = yb - 5 - (Math.sqrt(nc) - row) * 4.6;
          ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.fillRect(sx - 2.6, sy - 2.6, 5.2, 5.2); ctx.strokeStyle = "rgba(150,170,190,.9)"; ctx.lineWidth = 0.8; ctx.strokeRect(sx - 2.6, sy - 2.6, 5.2, 5.2);
        }
        /* sonde du thermomètre */
        var prx = cx + bw * (i ? -0.26 : 0.26);
        var pg = ctx.createLinearGradient(prx - 3, 0, prx + 3, 0); pg.addColorStop(0, "#7d8794"); pg.addColorStop(0.5, "#eef1f4"); pg.addColorStop(1, "#6b7480");
        ctx.fillStyle = pg; ctx.fillRect(prx - 2.5, y0 - 12, 5, yb - y0 - 2); ccBall(ctx, prx, yb - 14, 3.2, "#9aa3ad");
        ctx.fillStyle = "#2b3442"; ccRR(ctx, prx - 5, y0 - 24, 10, 14, 3); ctx.fill();
        /* câble vers l'afficheur (par l'arrière, entre les béchers) */
        var dxp = cx, dyp = benchY + (H - benchY) * 0.5, sgc = i ? -1 : 1;
        ctx.save(); ctx.strokeStyle = "#1f2733"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(prx, y0 - 24); ctx.bezierCurveTo(prx + sgc * 20, y0 - 40, cx + sgc * bw * 0.6, y0 - 10, cx + sgc * bw * 0.6, y0 + bh * 0.4); ctx.lineTo(cx + sgc * bw * 0.6, benchY + 3); ctx.quadraticCurveTo(cx + sgc * bw * 0.6, dyp - 4, cx + sgc * bw * 0.4, dyp - 4); ctx.stroke(); ctx.restore();
        beakerFront(ctx, x0, y0, bw, bh, ry);
        /* étiquette */
        var tw = Math.min(bw * 0.62, 84), tx = cx - tw / 2, ty = y0 + bh * 0.16;
        ctx.save(); ctx.shadowColor = "rgba(0,0,0,.2)"; ctx.shadowBlur = 3; ctx.fillStyle = "rgba(255,255,255,.92)"; ccRR(ctx, tx, ty, tw, 22, 4); ctx.fill(); ctx.restore();
        ccT(S, c, CC_SALTS[i].nom, cx, ty + 11, {size:ccFz(c, 13), color:"#0f1b2d", weight:800});
        /* afficheur numérique */
        var dw = Math.min(bw * 0.8, 108), dh = Math.min(44, (H - benchY) * 0.62);
        ctx.save(); ctx.shadowColor = "rgba(0,0,0,.4)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
        S.draw.display(c, ccF(Tn[i], 1) + " °C", dxp, dyp, {w:dw, h:dh, caption:CC_SALTS[i].use.toUpperCase(), size:Math.min(17, dw * 0.16), screen:Tn[i] > CC_T0 + 0.05 ? "#ffe6cf" : Tn[i] < CC_T0 - 0.05 ? "#d7ecff" : "#e8f3ec", color:Tn[i] > CC_T0 + 0.05 ? "#8a2b00" : Tn[i] < CC_T0 - 0.05 ? "#0b3f7a" : "#13233a"});
        ctx.restore();
      }
      /* --- spatules et cristaux qui tombent --- */
      for (i = 0; i < 2; i++){
        var sx0 = cxs[i], sy0 = y0 - (phone ? 30 : 40), dir = i ? 1 : -1;
        var tilt = t < TP ? Math.min(1, t / (TP * 0.6)) * 0.75 : Math.max(0, 0.75 - (t - TP) * 0.8);
        ctx.save(); ctx.translate(sx0, sy0); ctx.rotate(-dir * tilt);
        var hg = ctx.createLinearGradient(0, -4, 0, 4); hg.addColorStop(0, "#c9d0d8"); hg.addColorStop(0.5, "#8d97a3"); hg.addColorStop(1, "#5d6672");
        ctx.strokeStyle = hg; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(dir * 8, -2); ctx.lineTo(dir * bw * 0.85, -bw * 0.42); ctx.stroke();
        ctx.fillStyle = hg; ccEll(ctx, 0, 0, 11, 5); ctx.fill(); ctx.strokeStyle = "#6b7480"; ctx.lineWidth = 1; ctx.stroke();
        if (t < TP * 0.5){ ctx.fillStyle = "#ffffff"; ccEll(ctx, 0, -3, 8, 4); ctx.fill(); }
        ctx.restore();
        if (t > TP * 0.3 && t < TP + 0.4){
          for (var f = 0; f < 14; f++){
            var tf = (t - TP * 0.3) - f * 0.035; if (tf < 0) continue;
            var fy = sy0 + 4 + 0.5 * 900 * tf * tf, fx = sx0 + Math.sin(f * 2.3) * 5;
            if (fy > geo.b[i].ly) continue;
            ctx.fillStyle = "#ffffff"; ctx.fillRect(fx - 2, fy - 2, 4, 4);
          }
        }
      }
      /* --- mains (teinte caméra thermique) --- */
      var u = bw / 150, hy = yb - bh * 0.36;
      for (i = 0; i < 2; i++){
        var Tc = Tn[i] + (CC_SKIN - Tn[i]) * 0.3;
        hand(ctx, i ? geo.b[1].x1 : geo.b[0].x0, hy, i ? -1 : 1, u, Tc, th);
      }
      /* --- flèches de chaleur (milieu ↔ système) --- */
      if (p > 0.02){
        var ph = t;
        for (i = 0; i < 2; i++){
          var exo = R[i].dH < 0, xw = i ? geo.b[1].x1 : geo.b[0].x0, sgn = i ? 1 : -1, col = exo ? "#ff7a1a" : "#2d8cff";
          var al = Math.min(1, p * 1.6);
          ctx.save(); ctx.globalAlpha = al;
          for (var a = 0; a < 2; a++){
            var yA = hy - 44 * u - a * 30 * u, xin = xw - sgn * 10, xout = xw + sgn * 46 * u + sgn * 8;
            if (exo) ccHeat(S, c, xin, yA, xout, yA - 12 * u, col, ph + a); else ccHeat(S, c, xout, yA - 12 * u, xin, yA, col, ph + a);
          }
          ctx.restore();
          ccT(S, c, exo ? "chaleur → milieu" : "chaleur → système", xw + sgn * 26, y0 - 10, {size:ccFz(c, 11), color:th ? "#ffffff" : col, weight:800, align:i ? "right" : "left", bg:th ? "rgba(10,14,40,.75)" : "rgba(255,255,255,.9)"});
        }
      }
      /* --- barre de couleurs de la caméra --- */
      if (th){
        var cbw = phone ? 96 : 130, cbx = 10, cby = 10;
        for (var cb = 0; cb < cbw; cb++){ ctx.fillStyle = ccThermal(cb / cbw * 60); ctx.fillRect(cbx + cb, cby + 12, 1.2, 7); }
        ccT(S, c, "0 °C", cbx, cby + 4, {size:9.5, color:"#dfe7f2", align:"left", weight:700});
        ccT(S, c, "60 °C", cbx + cbw, cby + 4, {size:9.5, color:"#dfe7f2", align:"right", weight:700});
        ccT(S, c, "30", cbx + cbw / 2, cby + 4, {size:9.5, color:"#dfe7f2", weight:700});
      }
      /* --- viseur et loupe --- */
      if (st.vx == null){ st.vx = cxs[0] - bw * 0.05; st.vy = yb - Math.min(26, bh * 0.2); }
      var LR = phone ? 50 : 70, LX = W / 2, LY = LR + (phone ? 30 : 10);
      var which = -1;
      for (i = 0; i < 2; i++){ var bb = geo.b[i]; if (st.vx > bb.x0 + 2 && st.vx < bb.x1 - 2 && st.vy > bb.ly && st.vy < bb.yb) which = i; }
      st.sp = Math.sqrt((which >= 0 ? Tn[which] + 273.15 : 293.15) / 293.15) * (0.8 + 0.2 * Math.max(0, Math.min(2, (which >= 0 ? Tn[which] : 20) / 20)));
      ctx.save(); ctx.strokeStyle = th ? "rgba(255,255,255,.75)" : "rgba(20,30,50,.7)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(st.vx - 10, st.vy - 6); ctx.lineTo(LX - LR * 0.7, LY + LR * 0.7); ctx.moveTo(st.vx + 10, st.vy - 6); ctx.lineTo(LX + LR * 0.7, LY + LR * 0.7); ctx.stroke();
      ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(st.vx, st.vy, 11, 0, 2 * PI); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(LX, LY, LR + 5, 0, 2 * PI); var rim = ctx.createLinearGradient(LX - LR, LY - LR, LX + LR, LY + LR); rim.addColorStop(0, "#4a5565"); rim.addColorStop(0.5, "#b8c0ca"); rim.addColorStop(1, "#353d49"); ctx.fillStyle = rim; ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(LX, LY, LR, 0, 2 * PI); ctx.clip();
      var Tw = which >= 0 ? Tn[which] : 20;
      ctx.fillStyle = which < 0 ? "#dfe7ef" : (th ? ccThermal(Tw, 1) : "#cfe7f7"); ctx.fillRect(LX - LR, LY - LR, 2 * LR, 2 * LR);
      if (th && which >= 0){ ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fillRect(LX - LR, LY - LR, 2 * LR, 2 * LR); }
      var s = LR / 70;
      if (which >= 0){
        var sp = CC_SALTS[which], ni = Math.round(p * (phone ? 5 : 7));
        /* eau libre */
        st.wat.forEach(function(w){ water(ctx, LX + w.x * LR, LY + w.y * LR, s, w.a, 0.9); });
        /* reste du cristal, en bas de la loupe */
        var rows = t < TP ? 3 : Math.max(0, Math.ceil((1 - p) * 3 - 0.05));
        for (var rr2 = 0; rr2 < rows; rr2++) for (var cc2 = -5; cc2 <= 5; cc2++){
          var an = (rr2 + cc2) % 2 !== 0, spc = an ? sp.an : sp.cat, xx = LX + cc2 * 11 * s, yy = LY + LR - 8 * s - rr2 * 11 * s;
          if (sp.ratio === 2) { an = ((rr2 + cc2) % 3 + 3) % 3 !== 0; spc = an ? sp.an : sp.cat; }
          ccBall(ctx, xx, yy, 5.2 * s * spc.r, spc.c);
        }
        /* ions hydratés */
        for (var q2 = 0; q2 < ni; q2++){
          var io = st.ions[which][q2], ix = LX + (io.x + 0.06 * Math.sin(t * 0.8 + io.ph)) * LR, iy = LY + (io.y + 0.05 * Math.cos(t * 0.6 + io.ph)) * LR;
          ion(ctx, ix, iy, s, io.an ? sp.an : sp.cat, io.rot + t * 0.3, t * 3 + io.ph, io.an);
        }
      } else {
        ccT(S, c, "place le viseur", LX, LY - 8, {size:ccFz(c, 11), color:"#2c3a4e", weight:700});
        ccT(S, c, "dans une solution", LX, LY + 8, {size:ccFz(c, 11), color:"#2c3a4e", weight:700});
      }
      ctx.restore();
      ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(LX, LY, LR - 5, PI * 1.1, PI * 1.4); ctx.stroke(); ctx.restore();
      if (which >= 0) ccT(S, c, "loupe · " + CC_SALTS[which].nom + " · " + ccF(Tn[which], 1) + " °C", LX, LY + LR + 14, {size:ccFz(c, 11), color:"#ffffff", weight:800, bg:"rgba(15,27,45,.82)"});
      ccT(S, c, phone ? "glisse le viseur" : "glisse le viseur dans un bécher", W - 10, phone ? 18 : 16, {size:ccFz(c, 11), color:th ? "rgba(230,236,245,.85)" : "#4a5565", align:"right", weight:600});

      /* ---------- diagrammes d'enthalpie ---------- */
      g.clear();
      var gc = g.ctx, GW = g.W, GH = g.H;
      var pap = gc.createLinearGradient(0, 0, 0, GH); pap.addColorStop(0, "#fbfcfe"); pap.addColorStop(1, "#eef2f7"); gc.fillStyle = pap; gc.fillRect(0, 0, GW, GH);
      var mx = Math.max(Math.abs(R[0].dH), Math.abs(R[1].dH)), top = 34, bot = GH - 14, sc = (bot - top - 26) / mx;
      for (i = 0; i < 2; i++){
        var gx0 = i * GW / 2, gw = GW / 2, exo2 = R[i].dH < 0, L = Math.abs(R[i].dH) * sc;
        var yR = exo2 ? top + 8 : bot - 6, yP = exo2 ? yR + L : yR - L, col2 = exo2 ? "#d4560f" : "#1f6fd1";
        if (i) S.draw.line(g, gx0, 8, gx0, GH - 8, "#dfe5ec", 1);
        ccT(S, g, CC_SALTS[i].nom + (exo2 ? " · exothermique" : " · endothermique"), gx0 + gw / 2, 13, {size:ccFz(g, 12), color:col2, weight:800});
        /* axe H */
        var ax0 = gx0 + 14;
        S.draw.arrow(g, ax0, bot, ax0, top - 8, "#8a95a3", 1.4);
        ccT(S, g, "H", ax0 - 7, top - 2, {size:12, color:"#5f6b7a", math:true, italic:true});
        var lx0 = gx0 + 24, lx1 = gx0 + gw * 0.58;
        S.draw.line(g, lx0, yR, lx1, yR, "#0f1b2d", 2.6);
        var pa = Math.min(1, p * 1.2), yPa = yR + (yP - yR) * pa;
        S.draw.line(g, lx0, yP, lx1, yP, ccRgba(exo2 ? "#d4560f" : "#1f6fd1", 0.25 + 0.75 * pa), 2.6);
        var fs = ccFz(g, 11);
        ccT(S, g, CC_SALTS[i].react, lx0 + 2, yR + (exo2 ? -9 : 10), {size:fs, color:"#0f1b2d", align:"left", weight:700});
        ccT(S, g, CC_SALTS[i].prod, lx0 + 2, yP + (exo2 ? 10 : -9), {size:fs, color:col2, align:"left", weight:700});
        var axr = phone ? gx0 + gw - 12 : gx0 + gw * 0.66, tx2 = phone ? axr - 6 : axr + 7, al2 = phone ? "right" : "left";
        if (Math.abs(yPa - yR) > 2) S.draw.arrow(g, axr, yR, axr, yPa, col2, 3);
        ccT(S, g, "ΔH = " + ccSg(R[i].dH * pa, 2) + " kJ", tx2, (yR + yP) / 2 - 8, {size:ccFz(g, 12), color:col2, align:al2, weight:800});
        ccT(S, g, exo2 ? "cédés au milieu" : "pris au milieu", tx2, (yR + yP) / 2 + 8, {size:ccFz(g, 10.5), color:"#4a5565", align:al2, weight:600});
      }

      /* ---------- afficheurs ---------- */
      ro.set(0, S.fmt(R[0].n * 1000, 1) + " mmol");
      ro.set(1, ccSg(R[0].dH, 2) + " kJ");
      ro.set(2, ccF(R[0].Tf, 1) + " °C");
      ro.set(3, S.fmt(R[1].n * 1000, 1) + " mmol");
      ro.set(4, ccSg(R[1].dH, 2) + " kJ");
      ro.set(5, ccF(R[1].Tf, 1) + " °C");
      var msg = "CaCl₂ : ΔH = " + ccSg(R[0].dH, 2) + " kJ &lt; 0, le système cède " + ccF(-R[0].dH, 2) + " kJ au milieu ; " + S.fmt(V + m, 0) + " g de solution montent de " + ccF(R[0].dT, 1) + " °C et ta main reçoit de la chaleur. " +
        "NH₄NO₃ : ΔH = " + ccSg(R[1].dH, 2) + " kJ &gt; 0, le système prend " + ccF(R[1].dH, 2) + " kJ au milieu : la solution descend de " + ccF(-R[1].dT, 1) + " °C et ta main perd de la chaleur.";
      if (msg !== nt._m){ nt.set(msg, "ok"); nt._m = msg; }
    });
  }
});

/* =====================================================================
   2. Le congélateur et l'univers : ΔS du système et du milieu (c05)
   ===================================================================== */
var CC_HFUS = 6010, CC_TF = 273.15, CC_SFUS = CC_HFUS / CC_TF;
function ccUniv(Tc, fus){
  var T = Tc + 273.15, sg = fus ? 1 : -1, dH = sg * CC_HFUS, dSs = sg * CC_SFUS, dSm = -dH / T;
  return {T:T, dH:dH, dSs:dSs, dSm:dSm, dSu:dSs + dSm, dG:dH - T * dSs};
}

SFA.sim({
  id:"ch-entropie-univers", ch:"c05", tag:"Entropie",
  titre:"Le congélateur et l'univers : ΔS du système et du milieu",
  resume:"De l'eau gèle dans une pièce dont tu règles la température : l'entropie du système baisse, celle du milieu monte, et c'est leur somme, ΔS de l'univers, qui décide si la glace se forme ou fond.",
  but:"Tourne le thermostat (ou glisse sur la scène) pour régler la température de la pièce. Regarde l'eau du bocal : sous 0 °C elle gèle, au-dessus la glace fond. La loupe montre les molécules qui s'accrochent au cristal ou s'en détachent. En dessous, les deux barres ΔS(système) et ΔS(milieu) s'additionnent en ΔS(univers).",
  aRetenir:"Pour la congélation de l'eau, ΔS(système) = −ΔH<sub>fus</sub>/T<sub>f</sub> = −22,0 J·K⁻¹·mol⁻¹ < 0 : la glace est plus ordonnée. La chaleur cédée réchauffe la pièce : ΔS(milieu) = −ΔH(système)/T = +6 010/T. La transformation est spontanée si ΔS(univers) = ΔS(système) + ΔS(milieu) > 0, c'est-à-dire sous 0 °C. Lien avec l'enthalpie libre : ΔG = ΔH − TΔS(système) = −T·ΔS(univers).",
  piege:"Une entropie du système qui diminue n'empêche pas une transformation spontanée : il faut regarder l'univers entier. Le milieu gagne d'autant plus d'entropie que T est basse (la même chaleur « désordonne » plus un milieu froid). À 0 °C pile, ΔS(univers) = 0 : glace et eau coexistent, c'est l'équilibre. On suppose ici ΔH et ΔS indépendants de T.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 390 : 400), g = k.canvas(phone ? 380 : 210);
    var st = {f:0, hold:0, t:0, off:0, drag:null, liq:[], snow:[]};
    var tS = k.slider("Température de la pièce", -30, 30, 1, -10, "°C");
    var pS = k.seg("Transformation étudiée", [["cong", "Congélation eau → glace"], ["fus", "Fusion glace → eau"]], "cong");
    var loopT = k.toggle("Recommencer en boucle", true);
    k.button("Remettre de l'eau liquide", function(){ st.f = 0; st.hold = 0; }, true);
    k.button("Remettre de la glace", function(){ st.f = 1; st.hold = 0; });
    var ro = k.readouts(["ΔH (système)", "ΔS système", "ΔS milieu = −ΔH/T", "ΔS univers", "ΔG = −T·ΔS univers", "Dans la pièce"]);
    var nt = k.note("", "ok");
    k.note("Eau : Δ<sub>fus</sub>H = 6,01 kJ/mol à 0 °C, donc Δ<sub>fus</sub>S = 6 010/273,15 = 22,0 J·K⁻¹·mol⁻¹ ; ΔH et ΔS supposés indépendants de T. La pièce est un grand réservoir de chaleur à la température T (en K = °C + 273,15). Valeurs par mole d'eau.", "");
    var seed = 3; function rnd(){ seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    for (var i = 0; i < 18; i++) st.liq.push({x:rnd() * 2 - 1, y:rnd(), vx:rnd() - 0.5, vy:rnd() - 0.5, a:rnd() * 6.3, va:rnd() - 0.5});
    for (i = 0; i < 40; i++) st.snow.push({x:rnd(), y:rnd(), v:0.3 + rnd() * 0.5, ph:rnd() * 6.3});
    var geo = {};
    function setT(v){ tS.set(Math.round(Math.max(-30, Math.min(30, v)))); }
    c.pointer(function(type, p){
      if (type === "down"){
        var d = geo.dial && Math.hypot(p.x - geo.dial.x, p.y - geo.dial.y) < geo.dial.r + 12;
        st.drag = d ? {mode:"dial"} : {mode:"slide", x:p.x, T:tS.value};
      }
      if (type === "drag" && st.drag){
        if (st.drag.mode === "dial"){
          var a = Math.atan2(p.y - geo.dial.y, p.x - geo.dial.x);   /* −30 °C à 225°, +30 °C à −45° (sens horaire) */
          var deg = a * 180 / PI; if (deg < -90) deg += 360;
          setT(-30 + (225 - deg) / 270 * 60);
        } else setT(st.drag.T + (p.x - st.drag.x) * 0.15);
      }
      if (type === "up") st.drag = null;
    });
    c.cv.style.cursor = "ew-resize";
    var lp = k.loop(function(dt){
      st.t += dt;
      var U = ccUniv(tS.value, false), rate = 0.11 * U.dSu;   /* > 0 : l'eau gèle */
      if (st.hold > 0){ st.hold -= dt; if (st.hold <= 0 && loopT.value){ st.f = st.f >= 1 ? 0 : 1; } }
      else {
        st.f = Math.max(0, Math.min(1, st.f + rate * dt));
        if ((st.f >= 1 && rate > 0) || (st.f <= 0 && rate < 0)) st.hold = 2.5;
      }
      st.rate = st.hold > 0 ? 0 : rate;
      st.off += st.rate * dt * 60;
      st.liq.forEach(function(w){ w.x += w.vx * dt * 0.5; w.y += w.vy * dt * 0.5; w.a += w.va * dt * 3; if (w.x < -1 || w.x > 1) w.vx = -w.vx; if (w.y < 0 || w.y > 1) w.vy = -w.vy; w.x = Math.max(-1, Math.min(1, w.x)); w.y = Math.max(0, Math.min(1, w.y)); });
      st.snow.forEach(function(f){ f.y += f.v * dt * 0.25; if (f.y > 1) { f.y = 0; f.x = Math.random(); } });
      k.redraw();
    });
    lp.play();
    function water(ctx, x, y, s, a, al){
      var h1 = a + PI + 0.91, h2 = a + PI - 0.91, d = 4.6 * s;
      ccBall(ctx, x + Math.cos(h1) * d, y + Math.sin(h1) * d, 2.5 * s, "#eef2f7", al);
      ccBall(ctx, x + Math.cos(h2) * d, y + Math.sin(h2) * d, 2.5 * s, "#eef2f7", al);
      ccBall(ctx, x, y, 4.1 * s, "#d6392f", al);
    }

    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, Tc = tS.value, fus = pS.value === "fus", t = st.t;
      var U = ccUniv(Tc, fus), Ucong = ccUniv(Tc, false), cold = Tc < 0;
      /* --- pièce : mur, plinthe, sol, fenêtre --- */
      var wall = ctx.createLinearGradient(0, 0, 0, H); wall.addColorStop(0, cold ? "#dfe6ee" : "#f3e9dc"); wall.addColorStop(1, cold ? "#c6d1dd" : "#e4d4c0");
      ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
      var tabY = H * 0.76, floorY = H * 0.9;
      ctx.fillStyle = "#8b6b4e"; ctx.fillRect(0, floorY, W, H - floorY); ctx.fillStyle = "#6f533b"; ctx.fillRect(0, floorY, W, 4);
      var wx0 = 12, wy0 = 14, ww = phone ? W * 0.26 : W * 0.25, wh = phone ? H * 0.36 : H * 0.42;
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = 6; ctx.fillStyle = "#f7f7f5"; ctx.fillRect(wx0 - 6, wy0 - 6, ww + 12, wh + 12); ctx.restore();
      var sky = ctx.createLinearGradient(0, wy0, 0, wy0 + wh);
      if (cold){ sky.addColorStop(0, "#9fb3c8"); sky.addColorStop(1, "#dfe8f1"); } else { sky.addColorStop(0, "#5fa8e8"); sky.addColorStop(1, "#cfe8fb"); }
      ctx.fillStyle = sky; ctx.fillRect(wx0, wy0, ww, wh);
      ctx.save(); ctx.beginPath(); ctx.rect(wx0, wy0, ww, wh); ctx.clip();
      if (!cold){ S.draw.glow(c, wx0 + ww * 0.72, wy0 + wh * 0.25, 26, "#fff3a0", 0.9); ccBall(ctx, wx0 + ww * 0.72, wy0 + wh * 0.25, 9, "#ffd84d"); }
      ctx.fillStyle = cold ? "#f4f8fc" : "#5aa64b"; ctx.beginPath(); ctx.moveTo(wx0, wy0 + wh * 0.78); ctx.quadraticCurveTo(wx0 + ww * 0.5, wy0 + wh * 0.66, wx0 + ww, wy0 + wh * 0.76); ctx.lineTo(wx0 + ww, wy0 + wh); ctx.lineTo(wx0, wy0 + wh); ctx.fill();
      /* sapin */
      var trx = wx0 + ww * 0.28, trY = wy0 + wh * 0.74;
      ctx.fillStyle = "#5b3b22"; ctx.fillRect(trx - 2, trY - 8, 4, 10);
      ctx.fillStyle = "#2f6b3a"; ctx.beginPath(); ctx.moveTo(trx, trY - wh * 0.42); ctx.lineTo(trx - ww * 0.12, trY - 6); ctx.lineTo(trx + ww * 0.12, trY - 6); ctx.fill();
      if (cold){
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(trx, trY - wh * 0.42); ctx.lineTo(trx - ww * 0.05, trY - wh * 0.28); ctx.lineTo(trx + ww * 0.05, trY - wh * 0.28); ctx.fill();
        var ns = Math.round(Math.min(40, -Tc * 2 + 6));
        ctx.fillStyle = "rgba(255,255,255,.95)";
        for (var q = 0; q < ns; q++){ var sf = st.snow[q]; ctx.beginPath(); ctx.arc(wx0 + ((sf.x + 0.03 * Math.sin(t + sf.ph)) % 1) * ww, wy0 + sf.y * wh, 1.6, 0, 2 * PI); ctx.fill(); }
        if (Tc < -5){ var fr = ctx.createRadialGradient(wx0 + ww / 2, wy0 + wh / 2, Math.min(ww, wh) * 0.3, wx0 + ww / 2, wy0 + wh / 2, Math.max(ww, wh) * 0.75); fr.addColorStop(0, "rgba(255,255,255,0)"); fr.addColorStop(1, "rgba(255,255,255," + Math.min(0.7, (-Tc - 5) / 30) + ")"); ctx.fillStyle = fr; ctx.fillRect(wx0, wy0, ww, wh); }
      }
      ctx.restore();
      ctx.strokeStyle = "#e9e9e6"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(wx0 + ww / 2, wy0); ctx.lineTo(wx0 + ww / 2, wy0 + wh); ctx.moveTo(wx0, wy0 + wh * 0.45); ctx.lineTo(wx0 + ww, wy0 + wh * 0.45); ctx.stroke();
      /* --- thermostat mural --- */
      var dr = phone ? 26 : 30, dx = wx0 + ww / 2, dy = wy0 + wh + 22 + dr;
      geo.dial = {x:dx, y:dy, r:dr};
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.3)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2;
      var dg = ctx.createRadialGradient(dx - dr * 0.3, dy - dr * 0.3, 2, dx, dy, dr + 8); dg.addColorStop(0, "#ffffff"); dg.addColorStop(1, "#b9c1cc");
      ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(dx, dy, dr + 7, 0, 2 * PI); ctx.fill(); ctx.restore();
      for (var tk = -30; tk <= 30; tk += 10){
        var ta = (225 - (tk + 30) / 60 * 270) * PI / 180;
        ctx.strokeStyle = tk < 0 ? "#2f6fd1" : tk > 0 ? "#d4560f" : "#0f1b2d"; ctx.lineWidth = tk === 0 ? 2.4 : 1.4;
        ctx.beginPath(); ctx.moveTo(dx + Math.cos(ta) * (dr + 1), dy - Math.sin(ta) * (dr + 1)); ctx.lineTo(dx + Math.cos(ta) * (dr + 6), dy - Math.sin(ta) * (dr + 6)); ctx.stroke();
      }
      var na = (225 - (Tc + 30) / 60 * 270) * PI / 180;
      ccBall(ctx, dx, dy, dr * 0.78, cold ? "#7fa7d9" : "#e59a62");
      S.draw.line(c, dx, dy, dx + Math.cos(na) * dr * 0.7, dy - Math.sin(na) * dr * 0.7, "#0f1b2d", 3);
      ccBall(ctx, dx, dy, 3.5, "#0f1b2d");
      ccT(S, c, ccSg(Tc, 0) + " °C", dx, dy + dr + 18, {size:ccFz(c, 13), color:"#0f1b2d", weight:800, bg:"rgba(255,255,255,.9)"});
      /* --- table --- */
      var tw = ctx.createLinearGradient(0, tabY, 0, tabY + 14); tw.addColorStop(0, "#a27a52"); tw.addColorStop(1, "#6f5034");
      ctx.fillStyle = tw; ctx.fillRect(W * 0.28, tabY, W * 0.72, 14);
      ctx.fillStyle = "#5e4430"; ctx.fillRect(W * 0.33, tabY + 14, 10, floorY - tabY - 14); ctx.fillRect(W - 24, tabY + 14, 10, floorY - tabY - 14);
      /* --- bocal (objet principal) --- */
      var jx = phone ? W * 0.55 : W * 0.5, jw = phone ? W * 0.32 : Math.min(W * 0.3, 170), jh = phone ? H * 0.46 : H * 0.55, jb = tabY - 1, jt = jb - jh, ery = jw * 0.12, x0 = jx - jw / 2;
      ctx.save(); ctx.fillStyle = "rgba(0,0,0,.25)"; ccEll(ctx, jx + 8, jb + 2, jw * 0.58, ery * 0.8); ctx.fill(); ctx.restore();
      var hl0 = jh * 0.62, f = st.f, hw = hl0 * (1 - f), hi = hl0 * f * 1.09, yIce = jb - hw - hi, yInt = jb - hw;
      /* verre arrière */
      ctx.fillStyle = "rgba(200,220,240,.25)"; ctx.fillRect(x0, jt, jw, jh);
      /* eau liquide */
      if (hw > 0.5){
        var lg = ctx.createLinearGradient(x0, 0, x0 + jw, 0); lg.addColorStop(0, "rgba(70,140,200,.75)"); lg.addColorStop(0.45, "rgba(140,195,235,.6)"); lg.addColorStop(1, "rgba(60,120,185,.8)");
        ctx.fillStyle = lg; ctx.fillRect(x0 + 1, yInt, jw - 2, hw - ery * 0.5); ccEll(ctx, jx, jb - ery * 0.5, jw / 2 - 1, ery * 0.6); ctx.fill();
      }
      /* glace (au-dessus : elle flotte et gèle par la surface) */
      if (hi > 0.5){
        var ig = ctx.createLinearGradient(x0, 0, x0 + jw, 0); ig.addColorStop(0, "rgba(205,228,245,.95)"); ig.addColorStop(0.4, "rgba(245,251,255,.95)"); ig.addColorStop(1, "rgba(185,212,235,.95)");
        ctx.fillStyle = ig; ctx.fillRect(x0 + 1, yIce, jw - 2, hi);
        ctx.save(); ctx.beginPath(); ctx.rect(x0 + 1, yIce, jw - 2, hi); ctx.clip();
        ctx.strokeStyle = "rgba(140,180,215,.55)"; ctx.lineWidth = 1;
        for (var cr = 0; cr < 7; cr++){ var cxr = x0 + jw * (0.12 + cr * 0.13), cyr = yIce + hi * ((cr * 37) % 10) / 10; ctx.beginPath(); ctx.moveTo(cxr, cyr); ctx.lineTo(cxr + 9, cyr + 6); ctx.lineTo(cxr + 4, cyr + 14); ctx.stroke(); }
        ctx.restore();
        ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0 + 2, yInt); ctx.lineTo(x0 + jw - 2, yInt); ctx.stroke();
      }
      /* surface du haut */
      ccEll(ctx, jx, yIce, jw / 2 - 1, ery * 0.85); ctx.fillStyle = hi > 0.5 ? "rgba(235,246,255,.98)" : "rgba(175,215,242,.85)"; ctx.fill();
      /* verre avant */
      ctx.strokeStyle = "rgba(120,150,180,.9)"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(x0, jt); ctx.lineTo(x0, jb - ery); ctx.quadraticCurveTo(x0, jb + ery * 0.4, jx, jb + ery * 0.4); ctx.quadraticCurveTo(x0 + jw, jb + ery * 0.4, x0 + jw, jb - ery); ctx.lineTo(x0 + jw, jt); ctx.stroke();
      ccEll(ctx, jx, jt, jw / 2, ery); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fillRect(x0 + jw * 0.1, jt + ery + 6, jw * 0.05, jh - ery * 2 - 12);
      ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(x0 + jw * 0.84, jt + ery + 10, jw * 0.03, jh - ery * 2 - 20);
      if (Tc < 0) { ctx.fillStyle = "rgba(255,255,255," + Math.min(0.35, -Tc / 60) + ")"; ctx.fillRect(x0, jt, jw, jh); }
      ccT(S, c, Math.round(f * 100) + " % de glace", jx, jt - ery - 12, {size:ccFz(c, 12), color:"#0f1b2d", weight:800, bg:"rgba(255,255,255,.9)"});
      /* --- flèches de chaleur entre le bocal et la pièce --- */
      var rate = st.rate || 0;
      if (Math.abs(rate) > 1e-4){
        var al = Math.min(1, Math.abs(rate) * 6 + 0.35), out = rate > 0;
        ctx.save(); ctx.globalAlpha = al;
        for (var sd = -1; sd <= 1; sd += 2) for (var a2 = 0; a2 < 2; a2++){
          var yA = yInt - 10 + a2 * 26, xa = jx + sd * (jw / 2 + 6), xb = jx + sd * (jw / 2 + (phone ? 34 : 46));
          if (out) ccHeat(S, c, xa, yA, xb, yA - 10, "#ff7a1a", t + a2); else ccHeat(S, c, xb, yA - 10, xa, yA, "#ff7a1a", t + a2);
        }
        ctx.restore();
        ccT(S, c, out ? "chaleur cédée à la pièce" : "chaleur prise à la pièce", jx, jb + (phone ? 22 : 26), {size:ccFz(c, 11.5), color:"#b4460c", weight:800, bg:"rgba(255,255,255,.9)"});
      } else if (Tc === 0) ccT(S, c, "0 °C : glace et eau coexistent", jx, jb + (phone ? 22 : 26), {size:ccFz(c, 11.5), color:"#24775a", weight:800, bg:"rgba(255,255,255,.9)"});
      /* --- loupe sur l'interface glace / eau --- */
      var LR = phone ? 56 : 76, LX = phone ? W - LR - 8 : W - LR - 14, LY = phone ? LR + 12 : LR + 18;
      var vx = jx + jw * 0.18, vy = hi > 0.5 && hw > 0.5 ? yInt : (hi > 0.5 ? jb - 14 : yIce + 14);
      ctx.save(); ctx.strokeStyle = "rgba(20,30,50,.55)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(vx, vy - 9); ctx.lineTo(LX - LR * 0.6, LY + LR * 0.8); ctx.moveTo(vx + 9, vy); ctx.lineTo(LX + LR * 0.2, LY + LR * 0.98); ctx.stroke();
      ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(vx, vy, 9, 0, 2 * PI); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.4)"; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(LX, LY, LR + 5, 0, 2 * PI);
      var rim = ctx.createLinearGradient(LX - LR, LY - LR, LX + LR, LY + LR); rim.addColorStop(0, "#4a5565"); rim.addColorStop(0.5, "#c3cad3"); rim.addColorStop(1, "#353d49"); ctx.fillStyle = rim; ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(LX, LY, LR, 0, 2 * PI); ctx.clip();
      var sL = LR / 76, b = 21 * sL, YI = LY + (hi > 0.5 && hw > 0.5 ? 0 : (hi > 0.5 ? LR * 2 : -LR * 2));
      var bgL = ctx.createLinearGradient(0, LY - LR, 0, LY + LR); bgL.addColorStop(0, "#e8f3fb"); bgL.addColorStop(Math.max(0, Math.min(1, (YI - LY + LR) / (2 * LR))), "#d9ecf8"); bgL.addColorStop(Math.max(0, Math.min(1, (YI - LY + LR + b) / (2 * LR))), "#a9d2ee"); bgL.addColorStop(1, "#8fc3e8");
      ctx.fillStyle = bgL; ctx.fillRect(LX - LR, LY - LR, 2 * LR, 2 * LR);
      /* eau liquide : molécules désordonnées sous l'interface */
      st.liq.forEach(function(w){ var yy = YI + b * 1.2 + w.y * (LY + LR - YI - b * 1.2); if (yy < LY + LR + 6) water(ctx, LX + w.x * LR, yy, sL, w.a + t * w.va, 1); });
      /* glace : réseau hexagonal qui avance (gel) ou recule (fusion) */
      var per = 3 * b, off = ((st.off * sL) % per + per) % per, sites = [];
      for (var j = -2; j < 40; j++){
        var yA0 = YI - j * 1.5 * b + off - per;
        if (yA0 < LY - LR - 2 * b) break;
        for (var ii = -6; ii <= 6; ii++){
          var xA = LX + ii * Math.sqrt(3) * b + ((j % 2 + 2) % 2 ? Math.sqrt(3) * b / 2 : 0);
          sites.push([xA, yA0, (ii * 7 + j * 3 + 40) % 3]); sites.push([xA, yA0 - b, (ii * 5 + j + 41) % 3]);
        }
      }
      var vis = sites.filter(function(p){ return p[1] < YI + b && Math.abs(p[0] - LX) < LR + 10; });
      ctx.save(); ctx.setLineDash([2, 3]); ctx.strokeStyle = "rgba(40,90,150,.55)"; ctx.lineWidth = 1;
      for (var a3 = 0; a3 < vis.length; a3++) for (var b3 = a3 + 1; b3 < vis.length; b3++){
        var P = vis[a3], Q = vis[b3]; if (P[1] > YI || Q[1] > YI) continue;
        var dd = Math.hypot(P[0] - Q[0], P[1] - Q[1]); if (dd < b * 1.05 && dd > b * 0.9){ ctx.beginPath(); ctx.moveTo(P[0], P[1]); ctx.lineTo(Q[0], Q[1]); ctx.stroke(); }
      }
      ctx.restore();
      vis.forEach(function(P, idx){
        var o = Math.max(0, Math.min(1, 1 - (P[1] - YI) / b)), jit = (1 - o) * 10 * sL;
        var px = P[0] + jit * Math.sin(t * 5 + idx * 1.7), py = P[1] + jit * Math.cos(t * 4.3 + idx * 2.3);
        /* les deux H pointent vers deux des trois voisines (liaisons H du réseau) */
        var dirs = [], up = Math.abs((P[1] - YI) % (1.5 * b));
        sites.forEach(function(Q){ var d2 = Math.hypot(P[0] - Q[0], P[1] - Q[1]); if (d2 > b * 0.9 && d2 < b * 1.05) dirs.push(Math.atan2(Q[1] - P[1], Q[0] - P[0])); });
        var ang = t * 2 + idx;
        if (dirs.length >= 3){ dirs.sort(); var k1 = P[2], d1 = dirs[(k1 + 1) % 3], d2b = dirs[(k1 + 2) % 3]; var mx = Math.cos(d1) + Math.cos(d2b), my = Math.sin(d1) + Math.sin(d2b); var la = Math.atan2(my, mx) + PI; ang = o > 0.98 ? la : la + (1 - o) * (t * 3 + idx); }
        water(ctx, px, py, sL * 0.85, ang, 1);
      });
      ctx.restore();
      ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(LX, LY, LR - 5, PI * 1.1, PI * 1.4); ctx.stroke(); ctx.restore();
      if (hi > 0.5 && hw > 0.5){
        ccT(S, c, "glace", LX + LR * 0.55, LY - LR * 0.6, {size:ccFz(c, 11), color:"#0f1b2d", weight:800, bg:"rgba(255,255,255,.85)"});
        ccT(S, c, "eau", LX + LR * 0.55, LY + LR * 0.62, {size:ccFz(c, 11), color:"#0f1b2d", weight:800, bg:"rgba(255,255,255,.85)"});
      }
      var lab = rate > 1e-4 ? "les molécules s'accrochent" : rate < -1e-4 ? "les molécules se détachent" : (hi > 0.5 && hw > 0.5 ? "autant s'accrochent que se détachent" : (hi > 0.5 ? "tout est gelé" : "tout est liquide"));
      ccT(S, c, lab, phone ? W - 6 : LX, LY + LR + 15, {size:ccFz(c, 11), color:"#ffffff", weight:800, bg:"rgba(15,27,45,.82)", align:phone ? "right" : "center"});
      if (!phone) ccT(S, c, "⟷ glisse sur la scène ou tourne le thermostat", W - 12, H - 10, {size:11, color:"#f3eee8", align:"right", weight:600});

      /* ---------- les barres d'entropie et ΔS univers(T) ---------- */
      g.clear();
      var gc = g.ctx, GW = g.W, GH = g.H;
      gc.fillStyle = "#fbfcfe"; gc.fillRect(0, 0, GW, GH);
      var bx0 = 0, bw2 = phone ? GW : GW * 0.5, bh2 = phone ? GH * 0.52 : GH;
      var y0b = phone ? 30 : 30, y1b = bh2 - 16, ymid = (y0b + y1b) / 2, sc = (y1b - y0b) / 2 / 34;
      var axL = bx0 + 38;
      S.draw.line(g, axL, ymid, bx0 + bw2 - 8, ymid, "#8a95a3", 1.2);
      S.draw.line(g, axL, y0b, axL, y1b, "#8a95a3", 1.2);
      [-20, -10, 10, 20].forEach(function(v){ S.draw.line(g, axL - 3, ymid - v * sc, axL, ymid - v * sc, "#8a95a3", 1); ccT(S, g, (v > 0 ? "+" : "−") + Math.abs(v), axL - 5, ymid - v * sc, {size:9.5, color:"#7b8694", align:"right", weight:600}); S.draw.line(g, axL, ymid - v * sc, bx0 + bw2 - 8, ymid - v * sc, "#eef1f5", 1); });
      ccT(S, g, "ΔS (J·K⁻¹·mol⁻¹)", axL + 4, 12, {size:ccFz(g, 11), color:"#2c3a4e", align:"left", weight:700});
      var colW = (bx0 + bw2 - 8 - axL) / 3, bwid = Math.min(46, colW * 0.5);
      function bar(cx, ya, yb, col, alpha){ var y1 = Math.min(ya, yb), h = Math.abs(yb - ya); var gr = gc.createLinearGradient(cx - bwid / 2, 0, cx + bwid / 2, 0); gr.addColorStop(0, ccShade(col, -0.2)); gr.addColorStop(0.4, ccShade(col, 0.25)); gr.addColorStop(1, ccShade(col, -0.35)); gc.save(); gc.globalAlpha = alpha; gc.fillStyle = gr; gc.fillRect(cx - bwid / 2, y1, bwid, Math.max(1, h)); gc.restore(); }
      var cS = axL + colW * 0.5, cM = axL + colW * 1.5, cU = axL + colW * 2.5;
      var ySys = ymid - U.dSs * sc, yMil = ymid - U.dSm * sc;
      bar(cS, ymid, ySys, "#2f6fd1", 1);
      bar(cM, ymid, yMil, "#e07a1f", 1);
      /* addition tête-à-queue dans la colonne univers */
      bar(cU - bwid * 0.28, ymid, ySys, "#2f6fd1", 0.35);
      bar(cU + bwid * 0.28, ySys, ySys - U.dSm * sc, "#e07a1f", 0.35);
      var good = U.dSu > 0.005, uc = Math.abs(U.dSu) < 0.005 ? "#5f6b7a" : good ? "#24775a" : "#c0321d";
      gc.save(); gc.fillStyle = uc; gc.fillRect(cU - bwid / 2 - 4, Math.min(ymid, ymid - U.dSu * sc), bwid + 8, Math.max(2.5, Math.abs(U.dSu * sc))); gc.restore();
      S.draw.line(g, cU - bwid, ySys, cU + bwid * 0.6, ySys, "#2f6fd1", 1, [3, 3]);
      var fsb = ccFz(g, 11.5);
      ccT(S, g, ccSg(U.dSs, 2), cS, ySys + (U.dSs < 0 ? 11 : -11), {size:fsb, color:"#1f4b9e", weight:800});
      ccT(S, g, ccSg(U.dSm, 2), cM, yMil + (U.dSm < 0 ? 11 : -11), {size:fsb, color:"#a2510f", weight:800});
      var yUl = U.dSu >= 0 ? ymid - U.dSu * sc - 13 : ymid - U.dSu * sc + 13;
      ccT(S, g, ccSg(U.dSu, 2), cU, yUl, {size:fsb, color:uc, weight:800, bg:"rgba(255,255,255,.92)"});
      ccT(S, g, "système", cS, y1b + 8, {size:ccFz(g, 11), color:"#1f4b9e", weight:700});
      ccT(S, g, "milieu", cM, y1b + 8, {size:ccFz(g, 11), color:"#a2510f", weight:700});
      ccT(S, g, "univers", cU, y1b + 8, {size:ccFz(g, 11), color:uc, weight:800});
      ccT(S, g, "+", (cS + cM) / 2, ymid + 14, {size:16, color:"#5f6b7a", weight:800});
      ccT(S, g, "=", (cM + cU) / 2 - 6, ymid + 14, {size:16, color:"#5f6b7a", weight:800});
      /* courbe ΔS univers(T) */
      var gax = phone ? S.draw.axes(g, {x0:-30, x1:30, y0:-3.2, y1:3.2, l:44, r:12, t:bh2 + 18, b:30, yl:"ΔS univers", stepX:10, stepY:1})
                      : S.draw.axes(g, {x0:-30, x1:30, y0:-3.2, y1:3.2, l:GW * 0.5 + 44, r:12, t:16, b:30, yl:"ΔS univers", stepX:10, stepY:1});
      ccT(S, g, "T (°C)", gax.R, gax.Y(0) - 9, {size:11, color:"#2c3a4e", align:"right", weight:700, halo:true});
      var fU = function(x){ return ccUniv(x, fus).dSu; };
      S.draw.area(g, gax, function(x){ return Math.max(0, fU(x)); }, -30, 30, "#24775a", 0.18);
      S.draw.area(g, gax, function(x){ return Math.min(0, fU(x)); }, -30, 30, "#c0321d", 0.14);
      S.draw.fn(g, gax, fU, "#0f1b2d", 2.2);
      S.draw.dot(g, gax.X(Tc), gax.Y(U.dSu), 6, uc);
      ccT(S, g, "spontanée", fus ? gax.X(19) : gax.X(-19), gax.Y(1.0), {size:ccFz(g, 10.5), color:"#24775a", weight:800, halo:true});
      ccT(S, g, "non spontanée", fus ? gax.X(-17) : gax.X(17), gax.Y(-1.0), {size:ccFz(g, 10.5), color:"#c0321d", weight:800, halo:true});

      /* ---------- afficheurs ---------- */
      ro.set(0, ccSg(U.dH / 1000, 2) + " kJ/mol");
      ro.set(1, ccSg(U.dSs, 2) + " J/(K·mol)");
      ro.set(2, ccSg(U.dSm, 2) + " J/(K·mol)");
      ro.set(3, ccSg(U.dSu, 2) + " J/(K·mol)");
      ro.set(4, ccSg(U.dG / 1000, 3) + " kJ/mol");
      ro.set(5, Tc < 0 ? "l'eau gèle" : Tc > 0 ? "la glace fond" : "équilibre");
      var nm = fus ? "fusion" : "congélation", sp = Math.abs(U.dSu) < 0.005 ? null : U.dSu > 0;
      var msg = "À " + ccSg(Tc, 0) + " °C (T = " + ccF(U.T, 2) + " K), pour la " + nm + " : ΔS(système) = " + ccSg(U.dSs, 2) + ", ΔS(milieu) = " + (fus ? "−" : "+") + "6 010/" + ccF(U.T, 2) + " = " + ccSg(U.dSm, 2) + ", donc ΔS(univers) = " + ccSg(U.dSu, 2) + " J·K⁻¹·mol⁻¹. " +
        (sp === null ? "La somme est nulle : glace et eau sont en équilibre." : sp ? "La somme est positive : la " + nm + " est spontanée." : "La somme est négative : la " + nm + " n'a pas lieu, c'est la transformation inverse qui se produit.");
      if (msg !== nt._m){ nt.set(msg, sp === false ? "warn" : "ok"); nt._m = msg; }
    });
  }
});

/* =====================================================================
   3. G en fonction de l'avancement : pourquoi la réaction n'est pas totale (c05)
   ===================================================================== */
/* A(g) ⇌ B(g), 1 mol de A au départ, p totale = 1 bar, gaz parfaits ; G mesuré à partir de A pur (μ°A = 0) */
function ccG(x, dG0, T){ var RT = R_GP * T; return x * dG0 + RT * ((x > 0 ? x * Math.log(x) : 0) + (x < 1 ? (1 - x) * Math.log(1 - x) : 0)); }
function ccdG(x, dG0, T){ return dG0 + R_GP * T * Math.log(x / (1 - x)); }

/* <v8 ch-minimum-g> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la composition descend la courbe G(ξ) et s'arrête où la pente ΔrG est nulle ; une couleur par grandeur (pente bleue, ΔrG° vert, composition orange, équilibre rouge) */
var M = D.M, H = 620;
SFA.sim({
  id:"ch-minimum-g", ch:"c05", tag:"Enthalpie libre",
  titre:"G en fonction de l'avancement : pourquoi la réaction n'est pas totale",
  resume:"La composition descend la courbe G(ξ) de la réaction A ⇌ B et s'arrête au minimum : c'est l'équilibre. Règle ΔrG° et regarde le minimum glisser vers A ou vers B.",
  but:"Attrape le point orange et pose-le où tu veux : il redescend toujours vers le minimum de G. La pente de la courbe à cet endroit vaut ΔrG = ΔrG° + RT ln Q. Monte ou descends le point vert (B pur) pour changer ΔrG° : la vallée se déplace, et K = e<sup>−ΔrG°/RT</sup> se lit au minimum.",
  aRetenir:"À T et p constantes, une réaction avance tant que G diminue. La pente de G(ξ) est ΔrG = ΔrG° + RT·ln Q : négative, la réaction avance (→) ; positive, elle recule (←) ; nulle au minimum, c'est l'équilibre, où Q = K et ΔrG° = −RT·ln K. Pour A ⇌ B, ξ<sub>éq</sub> = K/(1 + K). ΔrG° < 0 place le minimum du côté des produits (K > 1), ΔrG° > 0 du côté des réactifs (K < 1).",
  piege:"Le signe de ΔrG° ne dit pas si la réaction « se fait » : même avec ΔrG° > 0, un peu de B se forme, car le mélange abaisse G (terme RT[ξ ln ξ + (1 − ξ) ln(1 − ξ)]). C'est ΔrG (avec Q), pas ΔrG°, qui donne le sens d'évolution. À l'équilibre la réaction ne s'arrête pas : A → B et B → A continuent à la même vitesse.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.8, tour = 0, T0 = 0, G = {}, drag = null, KV = 0.9, N = 40;
    var gS = k.slider("ΔrG° de A → B", -12, 12, 0.5, -4, "kJ/mol", function(){ stop("g"); }), tS = k.slider("Température T", 250, 600, 1, 298, "K", stop);
    k.button("Partir de A pur", function(){ stop(); x = 0.002; }, true); k.button("Partir de B pur", function(){ stop(); x = 0.998; });
    var demo = D.demo(k, function(){ tS.set(298); tour = 0; drive(0); }), ro = k.readouts(["K = e^(−ΔrG°/RT)", "ξ à l'équilibre = K/(1 + K)", "ξ au point orange", "Q = p(B)/p(A) au point orange", "Pente ΔrG = ΔrG° + RT ln Q", "G au minimum = −RT ln(1 + K)"]), nt = D.note(k);
    k.note("Réaction A(g) ⇌ B(g) entre deux isomères, 1 mol de A au départ, p totale = 1 bar, gaz parfaits. G est compté à partir de A pur : G(ξ) = ξ·ΔrG° + RT[ξ ln ξ + (1 − ξ) ln(1 − ξ)]. R = 8,314 J·K⁻¹·mol⁻¹. Retour à l'équilibre : cinétique d'ordre 1, vitesse d'exemple.", "");
    var g = -4, x = 0.002, ech = null;      /* g = ΔrG° (kJ/mol) ; x = ξ (mol) ; ech = échelle verticale affichée */
    function RT(){ return 8.314462618e-3 * tS.value; }
    function xeq(q){ var K = Math.exp(-q / RT()); return K / (1 + K); }
    function gx(z, q){ return z * q + RT() * ((z > 0 ? z * Math.log(z) : 0) + (z < 1 ? (1 - z) * Math.log(1 - z) : 0)); }
    function stop(q){ if (!demo.on) return; demo.stop(); if (q !== "g") gS.set(Math.round(g * 2) / 2); }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ var r0 = tour && t < 0.9 ? 1 - D.ease(D.u(t, 0, 0.9)) : 0, e;      /* r0 : à partir de la deuxième boucle, retour au départ pendant la question */
      g = t < 1 ? D.lerp(-4, 4, r0) : D.lerp(-4, 4, D.ease(D.u(t, 16.6, 19))); e = xeq(g);
      x = t < 1 ? Math.max(0.002, r0 * xeq(4)) : t < 11 ? Math.max(0.002, e * (1 - Math.exp(-0.5 * (t - 1)) * (1 - D.u(t, 6.2, 7)))) : t < 16.5 ? Math.min(0.998, e + (1 - e) * Math.exp(-0.7 * Math.max(0, t - 11.6)) * (1 - D.u(t, 15.5, 16.4))) : e; gS.set(Math.round(g * 2) / 2); }
    var DG = "Δ_{r}*G*", TI = [[0, "Jusqu'où va la réaction A ⇌ B ?"],
      [3.2, [["*G* baisse : "], ["A se change en B", "OR"]]],
      [7, [["Équilibre : "], ["83 % de B", "RO"]], ["au minimum de *G*, la pente est nulle"]],
      [11, [["Depuis B pur : "], ["même équilibre", "RO"]]],
      [16.4, [["B pur", "VE"], [" monte de −4 à +4 kJ"]]],
      [19.2, [["Équilibre : "], ["17 % de B", "RO"]], ["un peu de B se forme quand même"]]];
    /* ---- gestes : le point orange (ξ), le point vert (ΔrG°) ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var db = Math.hypot(p.x - G.bx, p.y - G.by), dv = Math.hypot(p.x - A.X(1), p.y - G.vy), h = Math.min(db, dv) < 30 ? (db <= dv ? "x" : "g") : null;
      if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; } if (type === "down" && h){ stop(); drag = h; }
      if (type === "drag" && drag === "x") x = D.clamp(A.ix(p.x), 0.002, 0.998); if (type === "drag" && drag === "g"){ gS.set(D.clamp(Math.round((A.iy(p.y) + ech[0]) * 2) / 2, -12, 12)); } if (type === "up") drag = null; });
    function f3(v){ return v >= 1000 || v < 0.01 ? null : D.fx(v, v < 1 ? 3 : v < 100 ? 2 : 0); }
    function sci(v, html){ var t = f3(v); if (t) return t; var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (m >= 9.995){ m /= 10; e++; } e = String(e).replace("-", "−"); return D.fx(m, 2) + " · 10" + (html ? "<sup>" + e + "</sup>" : "^{" + e + "}"); }
    function sgn(v, d){ var s = D.nz(v, d); return s === "0" || s === "−0" ? "0" : (v > 0 ? "+" : "") + s; }
    function tri(u){ u = u % 2; if (u < 0) u += 2; return u > 1 ? 2 - u : u; }
    /* ---- dessin ---- */
    function render(dt){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, rt = RT(), K = Math.exp(-g / rt), e = K / (1 + K), Q = x / (1 - x), pe = g + rt * Math.log(Q), Gm = -rt * Math.log(1 + K), eq = Math.abs(pe) < 0.05, sav = !on || (t >= 7 && t < 16.4) || t >= 19.2;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["Équilibre : "], [D.fx(e * 100, e < 0.0995 || e > 0.9905 ? 1 : 0) + " % de B", "RO"]], eq ? ["la pente est nulle : *Q* = *K* = " + sci(K)] : pe < 0 ? ["pente négative : la réaction avance de A vers B", "pente négative : A donne B"] : ["pente positive : la réaction recule de B vers A", "pente positive : B redonne A"]);
      /* l'équation, puis ses nombres */
      var eqd = eq && sav, L1 = eqd ? [["0", "BL"], " = ", ["Δ_{r}*G*°", "VE"], " + *RT* ln ", ["*K*", "RO"]] : [["Δ_{r}*G*", "BL"], " = ", ["Δ_{r}*G*°", "VE"], " + *RT* ln ", ["*Q*", "OR"]]; M.eq(ctx, L1, W / 2, 112, {s:mob ? 33 : 38, mx:W - 36});
      M.eq(ctx, [[sgn(pe, 1), "BL"], " ≈ ", [D.nz(g, 1), "VE"], " + " + D.fx(rt, 3) + " × ln ", [sci(Q), eqd ? "RO" : "OR"], ["  kJ/mol", "GR"]], W / 2, 151, {s:mob ? 18.5 : 21, mx:W - 32});
      /* échelle : suit ΔrG° (fixe pendant qu'on tire le point vert, sauf s'il sort) */
      var hi = Math.max(0, g), sp = hi - Gm, ci = [Gm - 0.20 * sp, hi + 0.14 * sp]; if (on || !ech) ech = ci; else if (drag === "g") ech = [Math.min(ech[0], ci[0]), Math.max(ech[1], ci[1])]; else { var z = 1 - Math.exp(-6 * (dt || 0)); ech = [Math.min(D.lerp(ech[0], ci[0], z), Gm - 0.12 * sp), Math.max(D.lerp(ech[1], ci[1], z), hi + 0.08 * sp)]; }
      var lo = ech[0], am = ech[1] - lo, st = [0.5, 1, 2, 5].filter(function(s){ return am / s <= 7; })[0] || 5, yt = [], v, xe; for (v = Math.ceil(lo / st) * st; v <= ech[1]; v += st) yt.push([v - lo, D.nz(v, 1)]);
      var A = G.A = M.axes(ctx, {L:mob ? 50 : 56, R:W - 38, T:200, B:424, x0:0, x1:1, y0:0, y1:am, quad:true, yt:yt, xt:[[0, "0"], [0.25, "0,25"], [0.5, "0,5"], [0.75, "0,75"], [1, "1 mol"]].map(function(q){ return sav && Math.abs(q[0] - e) * (W - 90) < (q[0] === 1 ? 88 : 66) ? [q[0], null] : q; }), nx:"*ξ*", ny:"*G* (kJ)"});
      var Y = function(w){ return A.Y(w - lo); }, xm = A.X(e), ym = Y(Gm), chord = on ? D.u(t, 19.3, 19.9) : 1;
      /* sans mélange : la corde ; l'écart avec la courbe vient du mélange */
      if (chord > 0.01){ ctx.save(); ctx.globalAlpha *= chord; M.zone(ctx, function(q){ q.moveTo(A.X(0), Y(0)); q.lineTo(A.X(1), Y(g)); for (var i = 100; i >= 0; i--) q.lineTo(A.X(i / 100), Y(gx(i / 100, g))); }, "GR", 0.13); M.line(ctx, [[A.X(0), Y(0)], [A.X(1), Y(g)]], "GR", 1.3, [5, 4]);
        ctx.restore(); }
      /* minimum, reporté sur l'axe */
      if (sav){ var am2 = on ? Math.max(D.u(t, 7, 7.4) * (1 - D.u(t, 16.4, 16.6)), D.u(t, 19.2, 19.6)) : 1; ctx.save(); ctx.globalAlpha *= am2; M.line(ctx, [[xm, ym], [xm, A.B]], "RO", 1.5, [5, 4]); M.line(ctx, [[xm, A.B - 5], [xm, A.B + 5]], "RO", 2.2); var tx = "*ξ*_{éq} = " + D.fx(e, 3), wt = M.w(ctx, tx, 17) / 2; M.T(ctx, tx, D.clamp(xm, 14 + wt, W - 14 - wt), A.B + 17, {s:17, c:"RO", a:"center"}); ctx.restore(); }
      /* la courbe */
      M.courbe(ctx, function(z){ return gx(z, g) - lo; }, A, 0, 1, "EN", 3, null, 240); M.pt(ctx, A.X(0), Y(0), "EN", 4.5);
      var mont = (Y(0) - Y(g)) / (A.R - A.L); M.T(ctx, "A pur", A.X(0) + 12, Y(0) - 8 - Math.max(0, mont) * 50, {s:16});
      var vy = G.vy = Y(g); if (on) M.pt(ctx, A.X(1), vy, "VE", 6.5); else M.poi(ctx, A.X(1), vy, "VE", 7.5); M.T(ctx, "B pur", Math.min(W - 13, A.X(1) + 22), vy - 20, {s:16, c:"VE", a:"right"});
      /* pente au point : tangente bleue, flèche dans le sens qui fait baisser G */
      var bx = G.bx = A.X(x), by = G.by = Y(gx(x, g)), px = -pe / am * (A.B - A.T) / (A.R - A.L), lg = mob ? 52 : 66, ux = 1 / Math.sqrt(1 + px * px), uy = px * ux, s = pe < 0 ? 1 : -1, q0 = x > 0.03 && x < 0.97 ? Math.min(lg * 0.55, (s > 0 ? bx - A.L + 20 : A.R + 20 - bx) / ux) : 0;
      if (eq) M.line(ctx, [[bx - lg, by], [bx + Math.min(lg, W - 14 - bx), by]], "BL", 2.6); else { if (q0) M.line(ctx, [[bx - s * ux * q0, by - s * uy * q0], [bx, by]], "BL", 2.6); M.fl(ctx, bx, by, bx + s * ux * lg, by + s * uy * lg, "BL", 2.6, 11); }
      var bl = null, pa = on ? 1 - Math.min(D.u(t, 16.4, 16.7), 1 - D.u(t, 19, 19.3)) : 1; if (pa > 0.02 && !(on && t < 1.4)){ ctx.save(); ctx.globalAlpha *= pa; var lb = eq ? "pente nulle" : "pente " + sgn(pe, 1), wl = M.w(ctx, lb, 17) / 2, ly = g > 0 && x < 0.6 ? by + (eq ? 20 : 26) : by - (x > 0.55 ? (mob ? 39 : 28) : 24), lx = D.clamp(bx + (g > 0 && x < 0.6 ? 20 + wl : x > 0.8 && !eq ? -wl - 16 : x > 0.55 ? 0 : 24 + wl), A.L + wl + 8, A.X(1) - (eq || (mob && x < 0.88) ? 30 : 46) - wl); if (!on && g <= 0 && x < 0.62 && bx - A.L > 2 * wl + 24){ lx = bx - 16 - wl; ly = by + 16; } if (ly > A.B - 12) ly = A.B - 12; bl = [lx, ly, wl]; M.T(ctx, lb, lx, ly, {s:17, c:"BL", a:"center"}); ctx.restore(); }
      var ha = Y(gx(0.5, g)) - Y(g / 2), ex = A.X(0.5), ey = (Y(g / 2) + Y(gx(0.5, g))) / 2 - 1, an = Math.atan2(Y(g) - Y(0), A.X(1) - A.X(0)), eh = 10 + 55 * Math.abs(Math.sin(an)); if (chord > 0.01 && ha > 34 && Math.abs(bx - ex) > 74 && !(bl && Math.abs(bl[0] - ex) < bl[2] + 56 && Math.abs(bl[1] - ey) < eh + 12)){ ctx.save(); ctx.globalAlpha *= chord; ctx.translate(ex, ey); ctx.rotate(an); M.T(ctx, "effet du mélange", 0, 0, {s:15, st:"i", c:"GR", a:"center"}); ctx.restore(); }
      if (on) M.pt(ctx, bx, by, "OR", 8); else M.poi(ctx, bx, by, "OR", 9, drag ? null : T0);
      /* la boîte : 40 molécules, autant d'orange que de B ; à l'équilibre, l'échange continue */
      var X0 = mob ? 20 : 30, X1 = W - X0, Y0 = 478, Y1 = 550, nB = Math.round(x * N), sh = T0 * 0.9, dec = Math.floor(sh), fr = sh - dec, i; M.T(ctx, "*p*(A) = " + D.fx(1 - x, 2) + " bar", X0, 464, {s:16}); M.T(ctx, "*p*(B) = " + D.fx(x, 2) + " bar", X1, 464, {s:16, c:"OR", a:"right"});
      M.line(ctx, [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, Y0]], "EN", 1.6);
      for (i = 0; i < N; i++){ var r0 = (i * 17) % N, r = (r0 + dec) % N, b = r < nB, qx = X0 + 9 + (X1 - X0 - 18) * tri(i * 0.618 * 2 + T0 * (0.055 + 0.05 * ((i * 0.37) % 1)) * (i % 2 ? 1 : -1)), qy = Y0 + 9 + (Y1 - Y0 - 18) * tri(i * 0.755 * 2 + T0 * (0.24 + 0.22 * ((i * 0.71) % 1)));
        if (nB > 0 && nB < N && (r === 0 || r === nB) && fr < 0.6){ ctx.save(); ctx.globalAlpha *= 1 - fr / 0.6; M.cercle(ctx, qx, qy, 6 + 9 * fr, b ? "OR" : "EN", 1.4); ctx.restore(); } M.cercle(ctx, qx, qy, mob ? 5.2 : 6, b ? "OR" : "EN", 1.6, b ? "OR" : true); }
      M.leg(ctx, W, mob ? 586 : 584, [[DG + " : pente", "BL"], [DG + "° : écart de A pur à B pur", "VE"], ["*ξ* : quantité de B (mol)", "OR"]], mob ? 14.5 : 15.5); V.end();
      /* cases et note */
      ro.set(0, sav ? sci(K, 1) : "?"); ro.set(1, sav ? D.fx(e, 3) + " mol" : "?"); ro.set(2, D.fx(x, 3) + " mol"); ro.set(3, sci(Q, 1)); ro.set(4, sgn(pe, 2) + " kJ/mol"); ro.set(5, sav ? D.fx(Gm, 2) + " kJ" : "?");
      nt(!sav ? "Le point orange donne la composition du mélange. La pente de la courbe à cet endroit est ΔrG : elle dit dans quel sens la réaction évolue." : "ΔrG° = " + sgn(Math.round(g * 10) / 10, 1) + " kJ/mol à " + tS.value + " K : RT = " + D.fx(rt, 3) + " kJ/mol, K = e^(−ΔrG°/RT) ≈ " + sci(K, 1) + ", donc le minimum est à ξ = K/(1 + K) ≈ " + D.fx(e, 3) + " mol. " + (g < -0.04 ? "ΔrG° < 0 : le minimum est du côté de B (K > 1)." : g > 0.04 ? "ΔrG° > 0 : le minimum est du côté de A (K < 1), mais un peu de B se forme quand même." : "ΔrG° = 0 : K = 1, le minimum est au milieu."), sav ? "ok" : ""); }
    k.draw(function(){ if (!demo.on) g = +gS.value; render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour = 1; } drive(demo.t); } else { g = +gS.value; if (drag !== "x"){ var xe = xeq(g); x += (xe - x) * (1 - Math.exp(-KV * dt)); if (Math.abs(x - xe) < 0.002 * Math.min(1, 8 * xe * (1 - xe))) x = xe; } } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 ch-minimum-g> */

/* =====================================================================
   4. L'équilibre est dynamique : le marquage isotopique (c06)
   ===================================================================== */
/* A : chaîne de trois atomes ; B : cycle de trois atomes (isomères). L'atome marqué (¹³C) est l'atome n° 1. */
var CC_GA = [[-0.13, 0, 0], [0, 0, 0], [0.13, 0, 0]];
var CC_GB = [[-0.075, -0.043, 0], [0, 0.087, 0], [0.075, -0.043, 0]];

SFA.sim({
  id:"ch-equilibre-dynamique", ch:"c06", tag:"Équilibre",
  titre:"L'équilibre est dynamique : le marquage isotopique",
  resume:"Dans une boîte 3D, des molécules A se transforment en B et des B redeviennent A. Les vitesses aller et retour se rejoignent : c'est l'équilibre. On injecte alors des molécules marquées : les quantités ne bougent plus, mais la marque passe dans les deux espèces.",
  but:"Regarde la boîte : chaque éclair est une molécule qui change d'espèce (chaîne A ⇄ cycle B). Le graphe suit la vitesse aller k₁·N(A) et la vitesse retour k₋₁·N(B), qui se rejoignent. À l'équilibre, des molécules A marquées au ¹³C (atome doré) sont injectées à la place de molécules A ordinaires : suis la marque. Glisse pour tourner la boîte, clique une molécule pour la marquer toi-même.",
  aRetenir:"À l'équilibre, la réaction ne s'arrête pas : v<sub>aller</sub> = v<sub>retour</sub>, donc les quantités restent constantes. Pour A ⇌ B (deux réactions d'ordre 1) : k₁·[A] = k₋₁·[B] à l'équilibre, d'où K = [B]/[A] = k₁/k₋₁. Le marquage isotopique le prouve : la marque passe de A à B alors que N(A) et N(B) ne changent pas, et elle finit répartie comme les molécules : B*/A* = K.",
  piege:"« À l'équilibre, plus rien ne se passe » : faux, chaque molécule continue de changer d'espèce, mais autant dans un sens que dans l'autre. Équilibre ne veut pas dire [A] = [B] : c'est le rapport [B]/[A] qui vaut K. Et l'atome marqué ne change pas la chimie : un ¹³C réagit comme un ¹²C (l'effet isotopique est négligé).",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 380 : 400), g = k.canvas(phone ? 360 : 210);
    var st = {t:0, a:0.55, b:0.38, spin:true, drag:null, mol:[], hist:[], inj:null, flips:0, sample:0};
    var k1S = k.slider("Constante aller k₁ (A → B)", 0.05, 0.5, 0.01, 0.2, "s⁻¹", restart);
    var k2S = k.slider("Constante retour k₋₁ (B → A)", 0.05, 0.5, 0.01, 0.1, "s⁻¹", restart);
    var nS = k.slider("Nombre de molécules", 20, 90, 2, 60, "", restart);
    var autoT = k.toggle("Injection automatique à l'équilibre et boucle", true);
    k.button("Recommencer (tout en A)", restart, true);
    k.button("Injecter des molécules marquées", function(){ inject(); });
    var ro = k.readouts(["N(A) / N(B)", "v aller = k₁·N(A)", "v retour = k₋₁·N(B)", "Q = N(B)/N(A)", "K = k₁/k₋₁", "Marquées : A* / B*"]);
    var nt = k.note("", "ok");
    k.note("Modèle : chaque molécule A a une probabilité k₁·Δt de devenir B pendant Δt, chaque B une probabilité k₋₁·Δt de redevenir A (réactions d'ordre 1, tirage au hasard). Même volume pour tous : Q = [B]/[A] = N(B)/N(A). Les courbes en pointillé sont la loi cinétique moyenne ; les molécules, elles, fluctuent.", "");
    function rv(){ return Math.random() * 2 - 1; }
    function restart(){
      var N = nS.value; st.mol = []; st.hist = []; st.inj = null; st.t = 0; st.sample = 0;
      for (var i = 0; i < N; i++){
        var ax = [rv(), rv(), rv()], l = Math.hypot(ax[0], ax[1], ax[2]) || 1;
        st.mol.push({p:[rv() * 0.85, rv() * 0.85, rv() * 0.85], v:[rv() * 0.4, rv() * 0.4, rv() * 0.4], B:false, m:false, mo:0, fl:0, ax:[ax[0] / l, ax[1] / l, ax[2] / l], ang:Math.random() * 6.3, w:0.6 + Math.random() * 1.6});
      }
      record();
    }
    function counts(){ var o = {A:0, B:0, Am:0, Bm:0}; st.mol.forEach(function(m){ if (m.B){ o.B++; if (m.m) o.Bm++; } else { o.A++; if (m.m) o.Am++; } }); return o; }
    function record(){ var o = counts(); st.hist.push([st.t, o.A, o.B, o.Am, o.Bm]); }
    function inject(){
      var cand = st.mol.filter(function(m){ return !m.B && !m.m; }), n = Math.min(cand.length, Math.round(nS.value / 4));
      for (var i = 0; i < n; i++){ var j = i + Math.floor(Math.random() * (cand.length - i)), tmp = cand[i]; cand[i] = cand[j]; cand[j] = tmp; cand[i].m = true; cand[i].fl = 1.2; }
      st.inj = {t:st.t, n:n};
    }
    restart();
    var geo = {};
    c.pointer(function(type, p){
      if (type === "down") st.drag = {x:p.x, y:p.y, lx:p.x, ly:p.y, moved:false};
      if (type === "drag" && st.drag){
        if (Math.abs(p.x - st.drag.x) + Math.abs(p.y - st.drag.y) > 5) st.drag.moved = true;
        st.a += (p.x - st.drag.lx) * 0.012; st.b = Math.max(-1.3, Math.min(1.3, st.b + (p.y - st.drag.ly) * 0.012)); st.drag.lx = p.x; st.drag.ly = p.y; st.spin = false;
      }
      if (type === "up" && st.drag){
        if (!st.drag.moved && geo.scr){
          var best = null, bd = 18;
          geo.scr.forEach(function(o){ var d = Math.hypot(o.x - p.x, o.y - p.y); if (d < bd){ bd = d; best = o.m; } });
          if (best){ best.m = !best.m; best.fl = 1; }
        }
        st.drag = null;
      }
    });
    c.cv.style.cursor = "grab";
    var lp = k.loop(function(dt){
      st.t += dt;
      var k1 = k1S.value, k2 = k2S.value, p1 = 1 - Math.exp(-k1 * dt), p2 = 1 - Math.exp(-k2 * dt);
      st.mol.forEach(function(m){
        if (Math.random() < (m.B ? p2 : p1)){ m.B = !m.B; m.fl = 1; }
        m.mo += ((m.B ? 1 : 0) - m.mo) * Math.min(1, dt * 7);
        m.fl = Math.max(0, m.fl - dt * 2.2);
        m.ang += m.w * dt;
        for (var q = 0; q < 3; q++){ m.p[q] += m.v[q] * dt; if (m.p[q] > 0.9 || m.p[q] < -0.9){ m.v[q] = -m.v[q]; m.p[q] = Math.max(-0.9, Math.min(0.9, m.p[q])); } }
      });
      st.sample += dt;
      if (st.sample >= 0.25){ st.sample = 0; record(); }
      if (autoT.value){
        var tInj = Math.max(15, 5 / (k1 + k2));
        if (!st.inj && st.t >= tInj) inject();
        if (st.t >= (st.inj ? st.inj.t : tInj) + 27) restart();
      }
      if (st.spin) st.a += dt * 0.2;
      k.redraw();
    });
    lp.play();
    function rotAx(v, ax, an){
      var cs = Math.cos(an), sn = Math.sin(an), d = v[0] * ax[0] + v[1] * ax[1] + v[2] * ax[2];
      var cr = [ax[1] * v[2] - ax[2] * v[1], ax[2] * v[0] - ax[0] * v[2], ax[0] * v[1] - ax[1] * v[0]];
      return [v[0] * cs + cr[0] * sn + ax[0] * d * (1 - cs), v[1] * cs + cr[1] * sn + ax[1] * d * (1 - cs), v[2] * cs + cr[2] * sn + ax[2] * d * (1 - cs)];
    }

    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, k1 = k1S.value, k2 = k2S.value, N = st.mol.length, K = k1 / k2, o = counts();
      /* --- décor : labo sombre et paillasse --- */
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#1c2740"); bg.addColorStop(0.7, "#2a3654"); bg.addColorStop(1, "#151c2c");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      var benchY = H * 0.84;
      var wood = ctx.createLinearGradient(0, benchY, 0, H); wood.addColorStop(0, "#4a5568"); wood.addColorStop(1, "#262f3e");
      ctx.fillStyle = wood; ctx.fillRect(0, benchY, W, H - benchY); ctx.fillStyle = "rgba(255,255,255,.08)"; ctx.fillRect(0, benchY, W, 2);
      S.draw.glow(c, W * 0.5, H * 0.1, W * 0.45, "#5b7bd6", 0.18);
      /* --- cuve cubique en 3D --- */
      var cx = W * 0.5, cy = phone ? H * 0.47 : H * 0.46, bs = Math.min(W * 0.27, H * 0.3);
      function P3(p){ var r = ccRot(p, st.a, st.b), s = 1 / (1 - r[2] * 0.14); return {x:cx + r[0] * bs * s, y:cy - r[1] * bs * s, z:r[2], s:s}; }
      ctx.save(); ctx.fillStyle = "rgba(0,0,0,.35)"; ccEll(ctx, cx + 6, benchY + 4, bs * 1.45, bs * 0.16); ctx.fill(); ctx.restore();
      var V = [], i;
      for (i = 0; i < 8; i++) V.push(P3([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]));
      var F = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]];
      function face(f, front){
        var z = (V[f[0]].z + V[f[1]].z + V[f[2]].z + V[f[3]].z) / 4;
        if ((z >= 0) !== front) return;
        ctx.beginPath(); f.forEach(function(ix, j){ if (j) ctx.lineTo(V[ix].x, V[ix].y); else ctx.moveTo(V[ix].x, V[ix].y); }); ctx.closePath();
        ctx.fillStyle = front ? "rgba(190,215,255,.06)" : "rgba(120,150,210,.10)"; ctx.fill();
        ctx.strokeStyle = front ? "rgba(200,225,255,.65)" : "rgba(160,185,230,.3)"; ctx.lineWidth = front ? 1.5 : 1; ctx.stroke();
      }
      F.forEach(function(f){ face(f, false); });
      /* molécules, de l'arrière vers l'avant */
      var sc = bs, list = st.mol.map(function(m){ return {m:m, c:P3(m.p)}; }).sort(function(a, b){ return a.c.z - b.c.z; });
      geo.scr = [];
      list.forEach(function(L){
        var m = L.m, f = m.mo, at = [];
        for (var j = 0; j < 3; j++){
          var loc = [CC_GA[j][0] + (CC_GB[j][0] - CC_GA[j][0]) * f, CC_GA[j][1] + (CC_GB[j][1] - CC_GA[j][1]) * f, 0];
          var r = rotAx(loc, m.ax, m.ang);
          at.push(P3([m.p[0] + r[0], m.p[1] + r[1], m.p[2] + r[2]]));
        }
        var col = f > 0.5 ? "#e07a1f" : "#2f6fd1", rr = sc * 0.048;
        if (m.fl > 0) S.draw.glow(c, L.c.x, L.c.y, rr * 5 * L.c.s, "#fff1a8", Math.min(1, m.fl) * 0.85);
        ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = ccShade(col, -0.3); ctx.lineWidth = rr * 0.7 * L.c.s;
        ctx.beginPath(); ctx.moveTo(at[0].x, at[0].y); ctx.lineTo(at[1].x, at[1].y); ctx.lineTo(at[2].x, at[2].y);
        if (f > 0.5){ ctx.globalAlpha = Math.min(1, (f - 0.5) * 2); ctx.lineTo(at[0].x, at[0].y); }
        ctx.stroke(); ctx.restore();
        at.map(function(a, j){ return [a, j]; }).sort(function(a, b){ return a[0].z - b[0].z; }).forEach(function(q){
          var isM = m.m && q[1] === 1;
          if (isM) S.draw.glow(c, q[0].x, q[0].y, rr * 2.6 * q[0].s, "#ffd34d", 0.7);
          ccBall(ctx, q[0].x, q[0].y, rr * q[0].s * (isM ? 1.12 : 1), isM ? "#f2b705" : col);
        });
        geo.scr.push({x:L.c.x, y:L.c.y, m:m});
      });
      F.forEach(function(f){ face(f, true); });
      /* reflet sur la vitre */
      ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(V[6].x + (V[4].x - V[6].x) * 0.15, V[6].y + (V[4].y - V[6].y) * 0.15); ctx.lineTo(V[6].x + (V[4].x - V[6].x) * 0.45, V[6].y + (V[4].y - V[6].y) * 0.45); ctx.stroke(); ctx.restore();
      /* légende */
      var lx = 12, ly = H - 58, fs = ccFz(c, 11);
      ctx.save(); ctx.fillStyle = "rgba(10,15,28,.6)"; ccRR(ctx, lx - 6, ly - 11, 134, 62, 8); ctx.fill(); ctx.restore();
      ccBall(ctx, lx + 3, ly, 4, "#2f6fd1"); ccBall(ctx, lx + 11, ly, 4, "#2f6fd1"); ccBall(ctx, lx + 19, ly, 4, "#2f6fd1");
      ccT(S, c, "A (chaîne)", lx + 30, ly, {size:fs, color:"#dbe6fb", align:"left", weight:700});
      ccBall(ctx, lx + 11, ly + 16, 3.6, "#e07a1f"); ccBall(ctx, lx + 5, ly + 23, 3.6, "#e07a1f"); ccBall(ctx, lx + 17, ly + 23, 3.6, "#e07a1f");
      ccT(S, c, "B (cycle)", lx + 30, ly + 20, {size:fs, color:"#ffd9b8", align:"left", weight:700});
      S.draw.glow(c, lx + 11, ly + 40, 9, "#ffd34d", 0.7); ccBall(ctx, lx + 11, ly + 40, 4.5, "#f2b705");
      ccT(S, c, "atome marqué ¹³C", lx + 30, ly + 40, {size:fs, color:"#ffe39a", align:"left", weight:700});
      /* compteurs et horloge */
      ccT(S, c, "t = " + ccF(st.t, 1) + " s", 12, 16, {size:ccFz(c, 12.5), color:"#ffffff", align:"left", weight:800});
      ccT(S, c, "N(A) = " + o.A + "   N(B) = " + o.B, 12, 34, {size:ccFz(c, 12), color:"#c7d3ea", align:"left", weight:700});
      if (st.inj) ccT(S, c, "A* = " + o.Am + "   B* = " + o.Bm, 12, 52, {size:ccFz(c, 12), color:"#ffd34d", align:"left", weight:800});
      if (!phone) ccT(S, c, "glisse pour tourner · clique une molécule pour la marquer", W - 12, 16, {size:10.5, color:"rgba(199,211,234,.8)", align:"right", weight:600});
      else ccT(S, c, "glisse · clique", W - 10, 16, {size:10, color:"rgba(199,211,234,.8)", align:"right", weight:600});
      var ph = st.inj ? (st.t - st.inj.t < 2.5 ? "injection de " + st.inj.n + " A marquées" : "la marque se répand") : (st.t < 3 / (k1 + k2) ? "A → B domine" : "équilibre atteint");
      ccT(S, c, ph, W - 12, H - 16, {size:ccFz(c, 12), color:st.inj ? "#ffd34d" : "#ffffff", align:"right", weight:800, bg:"rgba(10,15,28,.7)"});

      /* ---------- graphes : vitesses et marquage ---------- */
      g.clear();
      var gc = g.ctx, GW = g.W, GH = g.H, h = st.hist, tmax = Math.max(30, Math.ceil(st.t / 10) * 10), t0 = Math.max(0, tmax - 45);
      gc.fillStyle = "#ffffff"; gc.fillRect(0, 0, GW, GH);
      var vmax = Math.max(k1 * N, 1) * 1.12;
      var a1 = phone ? S.draw.axes(g, {x0:t0, x1:tmax, y0:0, y1:vmax, l:40, r:12, t:20, b:GH / 2 + 22, yl:"v (molécules/s)"})
                     : S.draw.axes(g, {x0:t0, x1:tmax, y0:0, y1:vmax, l:40, r:GW / 2 + 12, t:20, b:34, yl:"v (molécules/s)"});
      ccT(S, g, "t (s)", a1.R, a1.B + 22, {size:10.5, color:"#2c3a4e", align:"right", weight:700});
      var s0 = k1 + k2, NAe = N / (1 + K);
      function NAth(t){ return NAe + (N - NAe) * Math.exp(-s0 * t); }
      S.draw.fn(g, a1, function(t){ return k1 * NAth(t); }, "#2f6fd1", 1.3, [4, 4]);
      S.draw.fn(g, a1, function(t){ return k2 * (N - NAth(t)); }, "#e07a1f", 1.3, [4, 4]);
      function trace(ax, fy, col){
        gc.save(); gc.beginPath(); gc.rect(ax.L, ax.T - 2, ax.R - ax.L, ax.B - ax.T + 4); gc.clip();
        gc.strokeStyle = col; gc.lineWidth = 2.2; gc.lineJoin = "round"; gc.beginPath(); var st2 = false;
        h.forEach(function(r){ if (r[0] < t0) return; var X1 = ax.X(r[0]), Y1 = ax.Y(fy(r)); if (st2) gc.lineTo(X1, Y1); else { gc.moveTo(X1, Y1); st2 = true; } });
        gc.stroke(); gc.restore();
      }
      trace(a1, function(r){ return k1 * r[1]; }, "#2f6fd1");
      trace(a1, function(r){ return k2 * r[2]; }, "#e07a1f");
      ccT(S, g, "aller k₁·N(A)", a1.R - 2, a1.T + 8, {size:ccFz(g, 10.5), color:"#1f4b9e", align:"right", weight:800, halo:true});
      ccT(S, g, "retour k₋₁·N(B)", a1.R - 2, a1.T + 22, {size:ccFz(g, 10.5), color:"#a2510f", align:"right", weight:800, halo:true});
      var veq = k1 * NAe;
      S.draw.line(g, a1.L, a1.Y(veq), a1.R, a1.Y(veq), "rgba(36,119,90,.5)", 1, [2, 3]);
      ccT(S, g, "équilibre : " + ccF(veq, 2) + "/s", a1.L + 4, a1.Y(veq) - 8, {size:ccFz(g, 10), color:"#24775a", align:"left", weight:800, halo:true});
      var mm = st.inj ? Math.max(4, st.inj.n) : Math.max(4, Math.round(N / 4));
      var a2 = phone ? S.draw.axes(g, {x0:t0, x1:tmax, y0:0, y1:mm * 1.15, l:40, r:12, t:GH / 2 + 22, b:30, yl:"molécules marquées"})
                     : S.draw.axes(g, {x0:t0, x1:tmax, y0:0, y1:mm * 1.15, l:GW / 2 + 36, r:12, t:20, b:34, yl:"molécules marquées"});
      ccT(S, g, "t (s)", a2.R, a2.B + 22, {size:10.5, color:"#2c3a4e", align:"right", weight:700});
      if (st.inj){
        var ti = st.inj.t, mi = st.inj.n;
        S.draw.line(g, a1.X(ti), a1.T, a1.X(ti), a1.B, "rgba(194,106,12,.6)", 1.2, [3, 3]);
        S.draw.line(g, a2.X(ti), a2.T, a2.X(ti), a2.B, "rgba(194,106,12,.6)", 1.2, [3, 3]);
        S.draw.fn(g, a2, function(t){ return t < ti ? NaN : mi * K / (1 + K) * (1 - Math.exp(-s0 * (t - ti))); }, "#e07a1f", 1.3, [4, 4]);
        S.draw.fn(g, a2, function(t){ return t < ti ? NaN : mi - mi * K / (1 + K) * (1 - Math.exp(-s0 * (t - ti))); }, "#2f6fd1", 1.3, [4, 4]);
        var hh = h.filter(function(r){ return r[0] >= ti - 0.01; });
        var save = h; h = hh; trace(a2, function(r){ return r[3]; }, "#2f6fd1"); trace(a2, function(r){ return r[4]; }, "#e07a1f"); h = save;
        ccT(S, g, "A* (dans A)", a2.R - 2, a2.T + 22, {size:ccFz(g, 10.5), color:"#1f4b9e", align:"right", weight:800, halo:true});
        ccT(S, g, "B* (dans B)", a2.R - 2, a2.T + 36, {size:ccFz(g, 10.5), color:"#a2510f", align:"right", weight:800, halo:true});
      } else ccT(S, g, "pas encore de molécules marquées", (a2.L + a2.R) / 2, (a2.T + a2.B) / 2, {size:ccFz(g, 11), color:"#8a95a3", weight:700});

      /* ---------- afficheurs ---------- */
      ro.set(0, o.A + " / " + o.B);
      ro.set(1, ccF(k1 * o.A, 2) + " /s");
      ro.set(2, ccF(k2 * o.B, 2) + " /s");
      ro.set(3, o.A ? ccF(o.B / o.A, 2) : "∞");
      ro.set(4, ccF(K, 2));
      ro.set(5, st.inj || o.Am + o.Bm ? o.Am + " / " + o.Bm : "aucune");
      var NBe = N - NAe, msg = "Équilibre attendu : N(A) = N/(1 + K) = " + ccF(NAe, 1) + " et N(B) = " + ccF(NBe, 1) + " ; v aller = v retour = " + ccF(veq, 2) + " molécules/s ; temps caractéristique 1/(k₁ + k₋₁) = " + ccF(1 / s0, 1) + " s." +
        (st.inj ? " Après l'injection de " + st.inj.n + " A*, la marque se partage comme les molécules : B* → " + ccF(st.inj.n * K / (1 + K), 1) + ", A* → " + ccF(st.inj.n / (1 + K), 1) + " (B*/A* = K)." : "");
      if (msg !== nt._m){ nt.set(msg, "ok"); nt._m = msg; }
    });
  }
});

})();
