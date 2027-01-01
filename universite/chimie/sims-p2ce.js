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
/* Chimie BA1 · lot P2-CE (novembre 2026) — simulations SFA originales, dessinées à la main sur canevas 2D.
   ch-force-acide-structure · ch-tampon-sang · ch-corrosion-goutte · ch-regle-gamma-ph · ch-especes-reactives-oxygene
   Fichier autonome : toutes les aides sont ici, préfixe ce. Aucune ressource externe. */
(function(){
var PI = Math.PI;

/* ---------- aides de dessin (préfixe ce) ---------- */
function ceHex(hex){ var n = parseInt(String(hex).replace("#", ""), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function ceShade(hex, f){
  var c = ceHex(hex);
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(c[0]) + "," + q(c[1]) + "," + q(c[2]) + ")";
}
function ceRgba(hex, a){ var c = ceHex(hex); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
function ceMix(h1, h2, t){
  var a = ceHex(h1), b = ceHex(h2); t = Math.max(0, Math.min(1, t));
  function q(i){ var v = Math.round(a[i] + (b[i] - a[i]) * t).toString(16); return v.length < 2 ? "0" + v : v; }
  return "#" + q(0) + q(1) + q(2);
}
function ceBall(ctx, x, y, r, hex, alpha){
  if (!(r > 0.4)) return;
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.05);
  g.addColorStop(0, ceShade(hex, 0.78)); g.addColorStop(0.45, hex); g.addColorStop(1, ceShade(hex, -0.5));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
}
function ceRR(ctx, x, y, w, h, r){
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function ceFmt(x, d){
  if (!isFinite(x)) return "—";
  var s = Number(x).toFixed(d);
  if (/^-0(\.0*)?$/.test(s)) s = s.slice(1);
  return s.replace("-", "−").replace(".", ",");
}
function ceSigned(x, d){ var s = ceFmt(x, d); return (x > 0 && s.replace(/[0,]/g, "") !== "") ? "+" + s : s; }
var CE_SUP = {"0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹", "-":"⁻", "−":"⁻", "+":"⁺"};
function ceSup(n){ return String(n).split("").map(function(c){ return CE_SUP[c] || c; }).join(""); }
function ceSci(x, d){
  if (!isFinite(x) || x === 0) return ceFmt(x, d);
  var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (Math.abs(m) >= 9.9995){ m /= 10; e += 1; }
  if (e >= -2 && e <= 3) return ceFmt(x, Math.max(0, d - e));
  return ceFmt(m, d) + "·10" + ceSup(e);
}
function ceFont(w, s){ return w + " " + Math.round(s) + "px Mulish, system-ui, sans-serif"; }
function ceText(ctx, s, x, y, o){
  o = o || {};
  ctx.save(); ctx.font = ceFont(o.w || 700, o.size || 12); ctx.textAlign = o.align || "center"; ctx.textBaseline = o.base || "middle";
  if (o.alpha != null) ctx.globalAlpha = o.alpha;
  if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(s, x, y); }
  ctx.fillStyle = o.color || "#0f1b2d"; ctx.fillText(s, x, y); ctx.restore();
}
function ceTw(ctx, s, size, w){ ctx.save(); ctx.font = ceFont(w || 700, size); var m = ctx.measureText(s).width; ctx.restore(); return m; }
/* pastille de texte ; renvoie {x0, y0, w, h} */
function ceTag(ctx, s, x, y, o){
  o = o || {};
  var size = o.size || 11.5;
  ctx.save(); ctx.font = ceFont(o.w || 800, size);
  if (o.alpha != null) ctx.globalAlpha = o.alpha;
  var w = ctx.measureText(s).width + 14, h = size + 9, al = o.align || "center";
  var x0 = al === "left" ? x : al === "right" ? x - w : x - w / 2;
  if (o.clampW){ x0 = Math.max(o.clampL || 4, Math.min(o.clampW - w - 4, x0)); }
  ceRR(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.93)"; ctx.fill();
  if (o.stroke){ ctx.strokeStyle = o.stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
  ctx.fillStyle = o.color || "#0f1b2d"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(s, x0 + w / 2, y + 0.5);
  ctx.restore(); return {x0:x0, y0:y - h / 2, w:w, h:h};
}
/* texte sur plusieurs lignes ; renvoie le nombre de lignes */
function ceWrap(ctx, s, x, y, maxW, lh, o){
  o = o || {}; ctx.save(); ctx.font = ceFont(o.w || 700, o.size || 12);
  var words = s.split(" "), lines = [], cur = "";
  words.forEach(function(wd){ var t = cur ? cur + " " + wd : wd; if (ctx.measureText(t).width > maxW && cur){ lines.push(cur); cur = wd; } else cur = t; });
  if (cur) lines.push(cur);
  ctx.restore();
  if (!o.measure) lines.forEach(function(L, i){ ceText(ctx, L, x, y + i * lh, o); });
  return lines.length;
}
function ceArrow(ctx, x1, y1, x2, y2, col, w, head){
  var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (L < 1) return;
  var a = Math.atan2(dy, dx), h = Math.min(head || (7 + w * 1.6), L * 0.6);
  ctx.save(); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * h * 0.7, y2 - Math.sin(a) * h * 0.7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - h * Math.cos(a - 0.42), y2 - h * Math.sin(a - 0.42));
  ctx.lineTo(x2 - h * Math.cos(a + 0.42), y2 - h * Math.sin(a + 0.42)); ctx.closePath(); ctx.fill(); ctx.restore();
}
function ceShadow(ctx, x, y, rx, ry, a){ ctx.save(); ctx.fillStyle = "rgba(0,0,0," + (a || 0.3) + ")"; ctx.beginPath(); ctx.ellipse(x, y, Math.max(rx, 0.5), Math.max(ry, 0.5), 0, 0, 7); ctx.fill(); ctx.restore(); }
/* canevas dont la hauteur suit la largeur (plus haut sur téléphone) ; jamais de hauteur nulle */
function ceCanvas(k, rDesk, rPhone){
  var c = k.canvas(0, {ratio:rDesk}), r0 = c.resize;
  c.resize = function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; c.ratio = (w > 0 && w < 480) ? rPhone : rDesk; r0(); };
  c.resize(); return c;
}
/* rotation de vue : lacet a, tangage b (b > 0 : vu d'en haut) */
function ceRot(p, a, b){
  var ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
  var x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1];
  return [x, y * cb - z * sb, y * sb + z * cb];
}
function ceSmooth(t){ t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
function ceHash(i, j){ var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }
function ceClamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
/* petite algèbre 3D */
function vAdd(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
function vSub(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function vMul(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
function vDot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function vCross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function vNrm(a){ var l = Math.sqrt(vDot(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
/* boîte 3D (faces visibles seulement) ; P : projection monde → écran */
function ceBox(ctx, P, x0, x1, y0, y1, z0, z1, col, a, b, o){
  o = o || {};
  var V = [];
  for (var i = 0; i < 8; i++) V.push(P([i & 1 ? x1 : x0, i & 2 ? y1 : y0, i & 4 ? z1 : z0]));
  var F = [[[0, 1, 3, 2], [0, 0, -1]], [[4, 5, 7, 6], [0, 0, 1]], [[0, 1, 5, 4], [0, -1, 0]], [[2, 3, 7, 6], [0, 1, 0]], [[0, 2, 6, 4], [-1, 0, 0]], [[1, 3, 7, 5], [1, 0, 0]]];
  var L = [-0.45, 0.75, 0.5];
  F.forEach(function(f){
    var n = ceRot(f[1], a, b); if (n[2] <= 0.002) return;
    if (o.skip && o.skip(f[1])) return;
    var lit = 0.35 + 0.65 * Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]);
    ctx.beginPath(); f[0].forEach(function(vi, j){ j ? ctx.lineTo(V[vi].x, V[vi].y) : ctx.moveTo(V[vi].x, V[vi].y); }); ctx.closePath();
    var g = ctx.createLinearGradient(V[f[0][0]].x, V[f[0][0]].y, V[f[0][2]].x, V[f[0][2]].y);
    g.addColorStop(0, ceShade(col, (lit - 0.62) * 0.9 + 0.12)); g.addColorStop(1, ceShade(col, (lit - 0.62) * 0.9 - 0.1));
    ctx.fillStyle = g; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.fill(); ctx.globalAlpha = 1;
    if (o.edge !== false){ ctx.strokeStyle = o.edge || "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.stroke(); }
  });
  return V;
}
function ceHull(pts){
  pts = pts.slice().sort(function(a, b){ return a.x - b.x || a.y - b.y; });
  function cr(o, a, b){ return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); }
  var lo = [], up = [];
  pts.forEach(function(p){ while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); });
  for (var i = pts.length - 1; i >= 0; i--){ var p = pts[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  up.pop(); lo.pop(); return lo.concat(up);
}
function cePoly(ctx, pts){ ctx.beginPath(); pts.forEach(function(p, i){ i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }); ctx.closePath(); }
function ceRing(P, cx, cz, R, y, n){ var o = []; for (var i = 0; i < (n || 44); i++){ var t = i / (n || 44) * 2 * PI; o.push(P([cx + R * Math.cos(t), y, cz + R * Math.sin(t)])); } return o; }
/* cylindre vertical translucide (verre, liquide) */
function ceCyl(ctx, P, cx, cz, R, y0, y1, col, alpha, topCol){
  var r0 = ceRing(P, cx, cz, R, y0), r1 = ceRing(P, cx, cz, R, y1), hull = ceHull(r0.concat(r1));
  var xs = hull.map(function(p){ return p.x; }), mn = Math.min.apply(null, xs), mx = Math.max.apply(null, xs);
  var g = ctx.createLinearGradient(mn, 0, mx, 0);
  g.addColorStop(0, ceRgba(col, alpha * 0.95)); g.addColorStop(0.35, ceRgba(col, alpha * 0.7)); g.addColorStop(0.75, ceRgba(col, alpha * 0.85)); g.addColorStop(1, ceRgba(col, alpha));
  ctx.fillStyle = g; cePoly(ctx, hull); ctx.fill();
  if (topCol){ ctx.fillStyle = topCol; cePoly(ctx, r1); ctx.fill(); }
  return {hull:hull, top:r1, bot:r0, mn:mn, mx:mx};
}
/* liaison en bâton 3D entre deux points projetés */
function ceStick(ctx, p1, p2, w, col, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.lineCap = "round";
  ctx.strokeStyle = ceShade(col, -0.45); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = w * 0.62; ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = Math.max(1, w * 0.18);
  ctx.beginPath(); ctx.moveTo(p1.x - w * 0.12, p1.y - w * 0.14); ctx.lineTo(p2.x - w * 0.12, p2.y - w * 0.14); ctx.stroke();
  ctx.restore();
}
/* nuage électronique translucide : q < 0 rouge (riche en électrons), q > 0 bleu (pauvre) */
function ceCloud(ctx, x, y, r, inten, neg, alpha){
  if (!(r > 1)) return;
  var col = neg ? ceMix("#f4efe6", "#e0332b", inten) : ceMix("#f4efe6", "#2f6fe0", inten);
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r);
  g.addColorStop(0, ceRgba(col, 0.42)); g.addColorStop(0.75, ceRgba(col, 0.3)); g.addColorStop(1, ceRgba(col, 0.06));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = ceRgba(col, 0.55); ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
}
function ceDrag(c, st, kb, ka, bmin, bmax){
  c.pointer(function(type, p){
    if (st.onPtr && st.onPtr(type, p)) return;
    if (type === "down"){ st.lx = p.x; st.ly = p.y; st.drag = true; st.idle = 0; }
    if (type === "drag" && st.drag){ st.a += (p.x - st.lx) * (ka || 0.011); st.b = ceClamp(st.b + (p.y - st.ly) * (kb || 0.009), bmin == null ? -1.3 : bmin, bmax == null ? 1.3 : bmax); st.lx = p.x; st.ly = p.y; st.idle = 0; }
    if (type === "up") st.drag = false;
  });
  c.cv.style.cursor = "grab";
}
function ceHide(el, show){ if (el) el.style.display = show ? "" : "none"; }

/* =====================================================================
   1. Force d'un acide et structure (L12)
   ===================================================================== */
var FA_COL = {H:"#eef2f6", F:"#8fd14f", Cl:"#2fb34f", Br:"#a5402a", I:"#7b3fa0", C:"#4a5568", N:"#3b5fd6", O:"#d6392f"};
var FA_RVDW = {H:1.10, C:1.70, N:1.55, O:1.52, F:1.47, Cl:1.75, Br:1.85, I:1.98};
var FA_RION = {F:1.33, Cl:1.81, Br:1.96, I:2.20};   /* rayons ioniques de X⁻ (Å) */
var FA_CHI = {H:2.20, C:2.55, N:3.04, O:3.44, F:3.98};
var FA_D = 3.33564e-30, FA_E = 1.602177e-19;          /* 1 debye (C·m), charge élémentaire (C) */
/* direction d'un des n atomes d'une pyramide d'axe −y dont l'angle entre liaisons vaut ang (degrés) */
function faPyr(ang, phi){
  var c = Math.cos(ang * PI / 180), s2 = (1 - c) / 1.5, st = Math.sqrt(s2), ct = Math.sqrt(1 - s2);
  return [st * Math.cos(phi), -ct, st * Math.sin(phi)];
}
var FA_TET = [vNrm([1, 1, 1]), vNrm([1, -1, -1]), vNrm([-1, 1, -1]), vNrm([-1, -1, 1])];
/* H d'un groupe O–H : angle Cl–O–H 105°, dans le plan perpendiculaire choisi */
function faOH(O, Cl, up){
  var u = vNrm(vSub(O, Cl)), p = vNrm(vSub(up, vMul(u, vDot(up, u))));
  return vAdd(O, vMul(vAdd(vMul(u, Math.cos(75 * PI / 180)), vMul(p, Math.sin(75 * PI / 180))), 0.97));
}
/* chaque espèce : atomes [élément, position (Å), charge partielle (qualitative sauf HX)], liaisons, H acide (hA) et atome qui le porte (xA) */
function faMol(key){
  var A = [], B = [], hA = 1, xA = 0, conj = null;
  function at(e, p, q){ A.push({e:e, p:p, q:q}); return A.length - 1; }
  var HX = {HF:["F", 0.917, 1.82], HCl:["Cl", 1.275, 1.08], HBr:["Br", 1.414, 0.82], HI:["I", 1.609, 0.44]};
  if (HX[key]){
    var X = HX[key], d = X[1], dl = X[2] * FA_D / (FA_E * d * 1e-10);
    xA = at(X[0], [0, 0, 0], -dl); hA = at("H", [d, 0, 0], dl); B.push([xA, hA]);
    conj = {}; conj[xA] = -1;
  } else if (key === "CH4" || key === "NH3" || key === "H2O"){
    if (key === "CH4"){ xA = at("C", [0, 0, 0], -0.2); FA_TET.forEach(function(v){ B.push([0, at("H", vMul(v, 1.09), 0.05)]); }); hA = 1; }
    if (key === "NH3"){ xA = at("N", [0, 0, 0], -0.6); [0, 1, 2].forEach(function(i){ B.push([0, at("H", vMul(faPyr(107, i * 2 * PI / 3), 1.01), 0.2)]); }); hA = 1; }
    if (key === "H2O"){ xA = at("O", [0, 0, 0], -0.66); var hh = 52.25 * PI / 180; B.push([0, at("H", [Math.sin(hh) * 0.96, -Math.cos(hh) * 0.96, 0], 0.33)]); B.push([0, at("H", [-Math.sin(hh) * 0.96, -Math.cos(hh) * 0.96, 0], 0.33)]); hA = 1; }
    conj = {}; conj[xA] = -1;
  } else {
    /* oxacides du chlore : Cl au centre ; O1 porte le H */
    var n = {HClO:0, HClO2:1, HClO3:2, HClO4:3}[key], cl = at("Cl", [0, 0, 0], [0.2, 0.63, 1.18, 1.71][n]), dirs;
    if (n === 0) dirs = [[-1, 0, 0]];
    else if (n === 1) dirs = [[Math.cos(215 * PI / 180), Math.sin(215 * PI / 180), 0], [Math.cos(325 * PI / 180), Math.sin(325 * PI / 180), 0]];
    else if (n === 2) dirs = [faPyr(105, 0), faPyr(105, 2 * PI / 3), faPyr(105, 4 * PI / 3)];
    else dirs = FA_TET;
    var oIdx = [];
    dirs.forEach(function(v, i){ var o = at("O", vMul(v, i === 0 ? (n === 0 ? 1.69 : 1.64) : (n === 3 ? 1.41 : 1.44)), i === 0 ? -0.5 : -0.55); oIdx.push(o); B.push([cl, o, i === 0 ? 1 : 2]); });
    var O1 = A[oIdx[0]].p, up = n === 1 ? [0, 0, 1] : n === 0 ? [0, 1, 0] : (n === 2 ? [0, 0, 1] : [0, 1, 0]);
    if (n === 0) A[oIdx[0]].q = -0.62;
    xA = oIdx[0]; hA = at("H", faOH(O1, [0, 0, 0], up), 0.42); B.push([xA, hA]);
    conj = {}; oIdx.forEach(function(o){ conj[o] = -(0.35 + 1 / (n + 1)); });
    conj.share = n + 1;
  }
  /* centrage sur le barycentre géométrique de l'acide */
  var cx = [0, 0, 0]; A.forEach(function(a){ cx = vAdd(cx, a.p); }); cx = vMul(cx, 1 / A.length);
  A.forEach(function(a){ a.p = vSub(a.p, cx); });
  return {A:A, B:B, hA:hA, xA:xA, conj:conj};
}
/* données : d (pm), D (kJ/mol), μ (D), pKa ; χ ; n.o. */
var FA_DATA = {
  HF:{f:"HF", nom:"fluorure d'hydrogène", b:"F⁻", d:91.7, D:570, mu:1.82, pKa:3.17, x:"F"},
  HCl:{f:"HCl", nom:"chlorure d'hydrogène", b:"Cl⁻", d:127.5, D:432, mu:1.08, pKa:-7, x:"Cl", approx:true},
  HBr:{f:"HBr", nom:"bromure d'hydrogène", b:"Br⁻", d:141.4, D:366, mu:0.82, pKa:-9, x:"Br", approx:true},
  HI:{f:"HI", nom:"iodure d'hydrogène", b:"I⁻", d:160.9, D:298, mu:0.44, pKa:-10, x:"I", approx:true},
  CH4:{f:"CH₄", nom:"méthane", b:"CH₃⁻", pKa:50, x:"C", approx:true, solv:"non"},
  NH3:{f:"NH₃", nom:"ammoniac", b:"NH₂⁻", pKa:38, x:"N", approx:true, solv:"non"},
  H2O:{f:"H₂O", nom:"eau", b:"OH⁻", pKa:14, x:"O", solv:"eau"},
  HClO:{f:"HClO", nom:"acide hypochloreux", b:"ClO⁻", pKa:7.53, no:1, nO:0},
  HClO2:{f:"HClO₂", nom:"acide chloreux", b:"ClO₂⁻", pKa:1.96, no:3, nO:1},
  HClO3:{f:"HClO₃", nom:"acide chlorique", b:"ClO₃⁻", pKa:-1, no:5, nO:2, approx:true},
  HClO4:{f:"HClO₄", nom:"acide perchlorique", b:"ClO₄⁻", pKa:-8, no:7, nO:3, approx:true}
};
var FA_SERIES = {col:["HF", "HCl", "HBr", "HI"], per:["CH4", "NH3", "H2O", "HF"], oxo:["HClO", "HClO2", "HClO3", "HClO4"]};
var FA_RANGE = {col:[-11, 5], per:[-3, 53], oxo:[-10, 9]};
var FA_SC = {col:2.55, per:2.3, oxo:2.9};
/* degré d'ionisation à la concentration C : α = (−Ka + √(Ka² + 4·Ka·C)) / (2C) */
function faAlpha(pKa, C){ var Ka = Math.pow(10, -pKa); return (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * C)) / (2 * C); }
function faDelta(k){ var D = FA_DATA[k]; return D.mu * FA_D / (FA_E * D.d * 1e-12); }
function faPk(k){ var D = FA_DATA[k]; return (D.approx ? "≈ " : "") + ceFmt(D.pKa, D.approx || Number.isInteger(D.pKa) ? 0 : 2); }
function faAlphaTxt(k){
  var D = FA_DATA[k]; if (D.solv === "non") return "pas d'ionisation dans l'eau"; if (D.solv === "eau") return "c'est le solvant";
  var a = faAlpha(D.pKa, 0.1); return a > 0.995 ? "≈ 100 %" : a < 0.001 ? ceFmt(a * 100, 3) + " %" : a < 0.1 ? ceFmt(a * 100, 1) + " %" : ceFmt(a * 100, 0) + " %";
}

/* <v8 ch-force-acide-structure> */
(function(){
var D = SFA.LX8;
/* refonte vague 11 (01/01/2027), style « page de manuel » : l'équation de l'acide en grand, la molécule à l'échelle dont on tire le H, et le pKa de la série qui se trace ; une couleur par grandeur (liaison verte, ion bleu, H⁺ orange, pKa rouge) */
SFA.sim({
  id:"ch-force-acide-structure", ch:"L12", tag:"Acides et bases",
  titre:"Pourquoi HI est plus fort que HF : taille, électronégativité, oxacides",
  resume:"Une molécule dessinée à l'échelle, son équation dans l'eau et la courbe des pKa. Descends la colonne HF → HI, avance sur la période CH₄ → HF ou ajoute des O à HClO jusqu'à HClO₄ : le H⁺ part plus ou moins facilement et le pKa suit.",
  but:"Tire le H avec la souris ou le doigt : il revient si l'acide est faible, il passe à l'eau si l'acide est fort. Choisis une série, puis une molécule (ou clique son point sur la courbe). Compare la longueur de la liaison et la taille de l'ion, toujours dessinées à la même échelle.",
  aRetenir:"La force d'un acide H–A dépend surtout de la stabilité de sa base conjuguée A⁻. Dans une colonne, c'est la taille qui gagne : la liaison H–X s'allonge et s'affaiblit (HF 570 kJ/mol, HI 298 kJ/mol) et la charge de X⁻ s'étale sur un plus gros ion, donc HF (pKa 3,2) < HCl < HBr < HI. Sur une période, la taille change peu : c'est l'électronégativité de l'atome qui porte la charge qui gagne, donc CH₄ (≈ 50) < NH₃ (≈ 38) < H₂O (14) < HF (3,2). Pour les oxacides, chaque O sans H attire les électrons (effet inductif) et partage la charge du conjugué : HClO (7,5) < HClO₂ (2,0) < HClO₃ (≈ −1) < HClO₄ (≈ −8).",
  piege:"La liaison la plus polaire ne donne pas l'acide le plus fort : HF a le H le plus positif (δ ≈ 0,41) et c'est pourtant le plus faible des acides halogénés. Dans l'eau, HCl, HBr, HI, HClO₃ et HClO₄ sont tous totalement ionisés (effet nivelant) : leurs pKa négatifs sont des estimations faites dans d'autres solvants, d'où le « ≈ ». Le bleu des nuages est qualitatif ; les longueurs de liaison et les rayons des ions halogénure sont à l'échelle.",
  build:function(k, S){
    var M = D.M, H = 620, c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), G = {}, TF = 26.4, T0 = 0, E = D.ease, uu = D.u;
    var cur = {col:"HF", per:"CH4", oxo:"HClO"}, st = {f:0, tire:false, cyc:0, pos:0, vu:4}, segs = {}, segEl = {}, ros = {}, roEl = {};
    var mS = k.seg("Comparer", [["col", "Une colonne : HF → HI"], ["per", "Une période : CH₄ → HF"], ["oxo", "Des oxacides : HClO → HClO₄"]], "col", function(){ stop(); st.cyc = 0; st.pos = rang(); });
    ["col", "per", "oxo"].forEach(function(m){ segs[m] = k.seg("Molécule", FA_SERIES[m].map(function(s){ return [s, FA_DATA[s].f]; }), cur[m], function(v){ stop(); cur[m] = v; st.cyc = 0; }); segEl[m] = k.ctrl.lastElementChild; });
    var vS = k.seg("Vue", [["anim", "Le H⁺ part et revient"], ["acide", "Acide HA"], ["base", "Base conjuguée A⁻"]], "anim", function(){ stop(); });
    var demo = D.demo(k, function(){ mS.set("col"); vS.set("anim"); drive(0); });
    ros.col = k.readouts(["Longueur de la liaison H–X", "Énergie de la liaison H–X", "Charge partielle du H (δ = μ/(e·d))", "pKa dans l'eau"]); roEl.col = ros.col.el;
    ros.per = k.readouts(["Électronégativité de l'atome lié à H", "Écart Δχ avec H (χ = 2,20)", "Base conjuguée", "pKa"]); roEl.per = ros.per.el;
    ros.oxo = k.readouts(["O sans H autour du Cl", "Nombre d'oxydation du Cl", "Charge par O dans le conjugué", "pKa dans l'eau"]); roEl.oxo = ros.oxo.el;
    var nt = D.note(k);
    function rang(){ return FA_SERIES[mS.value].indexOf(cur[mS.value]); }
    function stop(){ if (!demo.on) return; demo.stop(); st.vu = 4; st.cyc = 0; }
    function choisir(s){ stop(); cur[mS.value] = s; segs[mS.value].set(s); st.cyc = 0; }
    /* ---- démo ---- */
    function drive(t){ var p = E(uu(t, 7.5, 8.2)) + E(uu(t, 9.3, 10)) + E(uu(t, 11.1, 11.8)) - 3 * E(uu(t, 25.7, 26.3)), n = FA_SERIES.col[Math.round(p)]; st.pos = p; if (cur.col !== n){ cur.col = n; segs.col.set(n); } st.vu = t < 5.6 ? 0 : t < 8.2 ? 1 : t < 10 ? 2 : t < 14.6 ? 3 : 4;
      st.f = t < 7 ? 0.34 * (essai(uu(t, 3.7, 5.3)) + 0.8 * essai(uu(t, 5.5, 6.9))) : E(uu(t, 13, 14.5)) * (1 - uu(t, 25.3, 25.7)); }
    function essai(u){ return Math.pow(Math.sin(Math.PI * u), 1.4) || 0; }
    /* hors démo : le H⁺ d'un acide fort part et reste presque tout le temps, celui d'un acide faible revient vite */
    function cycle(key){ if (vS.value === "acide") return 0; if (vS.value === "base") return 1; var q = FA_DATA[key], u = (st.cyc % 6) / 6, sh = q.solv ? 0 : ceClamp(faAlpha(q.pKa, 0.1), 0.1, 0.8) * 0.55; if (!sh) return 0.16 * essai(uu(u, 0.3, 0.6)); return E(uu(u, 0.22, 0.34)) * (1 - E(uu(u, 0.36 + sh, 0.48 + sh))); }
    function mf(s){ var I = "₀₁₂₃₄₅₆₇₈₉"; return s.replace(/[₀-₉]/g, function(x){ return "_{" + I.indexOf(x) + "}"; }).replace("⁻", "^{−}"); }
    function pk(s){ return faPk(s).replace("-", "−"); }
    function titre(t){ return D.titre(t, [[0, "HF ou HI : quel acide est le plus fort ?"], [3.2, [["HF : liaison courte, "], ["le H revient", "OR"]]], [7.3, [["Plus gros atome, "], ["liaison plus longue", "VE"]]], [12.6, [["HI : "], ["le H^{+} part", "OR"]]], [16.2, [["La charge s'étale "], ["sur un gros ion", "BL"]]], [20.6, [["Le plus fort : HI", "RO"]], ["liaison plus faible, charge mieux étalée", "liaison faible, charge étalée"]]]); }
    var MAN = {HF:["liaison courte et solide, petit ion : acide faible", "petit ion : acide faible"], HCl:["liaison plus longue que HF : acide fort", "acide fort"], HBr:["liaison plus longue que HCl : acide fort", "acide fort"], HI:["liaison la plus longue, charge étalée : le plus fort", "charge étalée : le plus fort"], CH4:["le carbone retient mal une charge négative", "C retient mal la charge"], NH3:["l'azote retient un peu mieux la charge que le carbone", "N la retient mieux que C"], H2O:["l'oxygène retient bien la charge de OH^{−}", "O retient bien la charge"], HClO:["la charge reste sur un seul oxygène", "charge sur un seul O"], HClO2:["la charge se partage entre deux oxygènes", "charge partagée sur 2 O"], HClO3:["la charge se partage entre trois oxygènes", "charge partagée sur 3 O"], HClO4:["la charge se partage entre quatre oxygènes", "charge partagée sur 4 O"]};
    /* ---- gestes : tirer le H, choisir un point de la courbe ---- */
    c.pointer(function(type, z){ var p = V.pt(z), h = G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 30, a = G.a, g = a && p.y > a.T - 16 && p.y < a.B + 30 && p.x > a.L;
      if (type === "move"){ c.cv.style.cursor = h ? "grab" : g ? "pointer" : "default"; return; }
      if (type === "down"){ if (h){ stop(); vS.set("anim"); st.tire = true; } else if (g) choisir(FA_SERIES[mS.value][D.clamp(Math.floor((p.x - a.L) / (a.R - a.L) * 4), 0, 3)]); }
      if (type === "drag" && st.tire){ var A = G.h0, B = G.h1, dx = B[0] - A[0], dy = B[1] - A[1]; st.f = D.clamp(((p.x - A[0]) * dx + (p.y - A[1]) * dy) / (dx * dx + dy * dy), 0, 1); }
      if (type === "up" && st.tire){ st.tire = false; var q = FA_DATA[cur[mS.value]]; st.lache = q.pKa < 0 ? 1 : 0; st.cyc = 0; } k.redraw(); });
    /* ---- dessin ---- */
    function atome(ctx, x, y, r, n, col, al){ M.cercle(ctx, x, y, r, "EN", 1.8, true); M.zone(ctx, function(q){ q.arc(x, y, r - 0.8, 0, 6.2832); }, col, al == null ? 0.2 : al); if (n) M.T(ctx, n, x, y + 0.5, {s:Math.max(15, Math.min(24, r * 0.95)), a:"center", c:"EN"}); }
    function hh(ctx, x, y, r, acide, al){ M.cercle(ctx, x, y, r, acide ? "OR" : "EN", acide ? 2.4 : 1.6, true); M.zone(ctx, function(q){ q.arc(x, y, r - 1, 0, 6.2832); }, acide ? "OR" : "GR", acide ? 0.28 : 0.08); M.T(ctx, "H", x, y + 0.5, {s:15.5, a:"center", c:acide ? "OR" : "EN"}); }
    function trait(ctx, x0, y0, x1, y1, dbl){ if (!dbl) return M.line(ctx, [[x0, y0], [x1, y1]], "EN", 2.6); var L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L * 3.2, ny = (x1 - x0) / L * 3.2; [1, -1].forEach(function(s){ M.line(ctx, [[x0 + nx * s, y0 + ny * s], [x1 + nx * s, y1 + ny * s]], "EN", 2); }); }
    function nuage(ctx, x, y, r, al, dens){ if (al < 0.02) return; ctx.save(); ctx.globalAlpha *= al; M.zone(ctx, function(q){ q.arc(x, y, r, 0, 6.2832); }, "BL", dens); M.cercle(ctx, x, y, r, "BL", 1.8); ctx.restore(); }

    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, mode = mS.value, key = cur[mode], q = FA_DATA[key], ser = FA_SERIES[mode], ix = ser.indexOf(key), pos = on ? st.pos : st.pos, f = st.f, i, vu = on ? st.vu : 4, h = on ? titre(t) : null;
      ["col", "per", "oxo"].forEach(function(m){ ceHide(segEl[m], m === mode); ceHide(roEl[m], m === mode); });
      M.page(ctx, W, H); if (on) M.head(ctx, W, h[1], h[2], uu(t, h[0], h[0] + 0.25)); else M.head(ctx, W, [[mf(q.f) + " : "], ["p*K*_{a} " + (q.approx ? "≈ " : "= ") + pk(key).replace("≈ ", ""), "RO"]], mode === "per" && key === "HF" ? ["le fluor est le plus électronégatif : il garde la charge", "F garde le mieux la charge"] : MAN[key]);
      /* ---- équation, puis sa constante ---- */
      var fort = q.pKa < 0, su = vu > ix || !on, A0 = mf(q.f), eqA = A0.charAt(0) === "H" && key !== "H2O" ? [["H", "OR"], [A0.slice(1), "BL"]] : [[A0, "BL"]];
      M.eq(ctx, on && t < 3.2 ? [["H", "OR"], ["A", "BL"], " + H_{2}O ⇌ ", ["A^{−}", "BL"], " + H_{3}O^{+}"] : eqA.concat([" + H_{2}O " + (fort ? "→ " : "⇌ "), [mf(q.b), "BL"], " + H_{3}O^{+}"]), W / 2, 110, {s:mob ? 29 : 35, mx:W - 36});
      var al = faAlphaTxt(key), t2 = q.solv === "non" ? "il ne cède pas son H^{+} à l'eau" : q.solv === "eau" ? "l'eau réagit avec elle-même" : al.charAt(0) === "≈" ? "totalement ionisé" : "ionisé à " + al + " (0,1 mol/L)"; M.eq(ctx, su ? [["p*K*_{a} " + (q.approx ? "≈ " : "= ") + pk(key).replace("≈ ", ""), "RO"], ["   " + t2, "EN"]] : [["p*K*_{a} = ?", "RO"]], W / 2, 146, {s:mob ? 17.5 : 20, mx:W - 32});
      /* ---- la molécule, à l'échelle ---- */
      var U = mob ? 40 : 46, duo = on ? 1 - E(uu(t, 2.7, 3.3)) : 0, cx = D.lerp(mob ? W * 0.375 : W * 0.39, W * 0.2, duo), cy = 264, wx = W - (mob ? 48 : 74), wy = 222, rH = mob ? 14 : 16, fp = D.clamp(f, 0, 1), vib = Math.sin(T0 * 7) * 1.5 * (1 - fp), i0 = Math.min(3, Math.floor(pos)), up = pos - i0, hx, hy, base = uu(fp, 0.55, 0.95);
      function itp(fn){ return D.lerp(fn(ser[i0]), fn(ser[Math.min(3, i0 + 1)]), up); }
      var w1 = [wx - 0.96 * U * 0.97, wy + 0.96 * U * 0.45];
      if (mode === "col"){ var d = itp(function(s){ return FA_DATA[s].d / 100; }), rI = itp(function(s){ return FA_RION[FA_DATA[s].x]; }), rx = 0.5 * rI * U; hx = cx + d * U + vib; hy = cy;
        nuage(ctx, cx, cy, rI * U, base, 0.46 * Math.pow(1.33 / rI, 2)); if (on && ix === 3 && t > 16.2){ ctx.save(); ctx.globalAlpha *= uu(t, 16.3, 17); fantome(ctx, cx, cy, 1.33 * U); ctx.restore(); } }
      else if (mode === "per"){ var ch = itp(function(s){ return FA_CHI[FA_DATA[s].x]; }), dd = {CH4:1.09, NH3:1.01, H2O:0.96, HF:0.917}[key], AN = {CH4:[105, 180, 255], NH3:[125, 235], H2O:[104], HF:[]}[key]; rx = 0.62 * U; hx = cx + Math.max(dd * U, rx + rH - 3) + vib; hy = cy; nuage(ctx, cx, cy, 1.62 * U, base, 0.08 + 0.38 * (ch - 2.55) / 1.43); AN.forEach(function(a){ var r = Math.max(dd * U, rx + rH - 1); a *= Math.PI / 180; trait(ctx, cx, cy, cx + r * Math.cos(a), cy + r * Math.sin(a)); }); }
      else { var n = q.nO, AO = [[], [125], [125, 235], [90, 180, 270]][n], ro1 = (n ? 1.64 : 1.69) * U, PO = [[cx + ro1, cy]]; rx = 0.62 * U; AO.forEach(function(a){ a *= Math.PI / 180; var r = 1.52 * U; PO.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }); hx = PO[0][0] + 0.25 * U * 1.1 + vib; hy = cy - 0.98 * U * 1.05; PO.forEach(function(p, j){ nuage(ctx, p[0], p[1], 0.98 * U, base, 0.5 / (n + 1)); trait(ctx, cx, cy, p[0], p[1], j > 0); }); }
      G.h0 = [hx - vib, hy]; G.h1 = w1; var px = D.lerp(hx, w1[0], fp), py = D.lerp(hy, w1[1], fp) - Math.sin(Math.PI * fp) * 20; G.h = [px, py];
      /* liaison H–A : elle se rompt quand le H s'éloigne */
      var ax = mode === "oxo" ? PO[0][0] : cx, ay = cy, lb = 1 - uu(fp, 0.12, 0.4); if (lb > 0.02){ ctx.save(); ctx.globalAlpha *= lb; if (fp > 0.05) M.line(ctx, [[ax, ay], [px, py]], "EN", 2, [5, 4]); else trait(ctx, ax, ay, px, py); ctx.restore(); }
      if (mode === "per") AN.forEach(function(a){ var r = Math.max(dd * U, rx + rH - 1); a *= Math.PI / 180; hh(ctx, cx + r * Math.cos(a), cy + r * Math.sin(a), rH); });
      if (mode === "oxo"){ PO.forEach(function(p){ atome(ctx, p[0], p[1], 0.5 * U, "O", "BL", 0.12); }); }
      atome(ctx, cx, cy, rx, mode === "oxo" ? "Cl" : q.x, mode === "oxo" ? "GR" : "BL", 0.2);
      if (duo > 0.02){ var xI = W * 0.62 + (1 - duo) * 60, rI2 = 1.1 * U; ctx.save(); ctx.globalAlpha *= duo; trait(ctx, xI, cy, xI + 1.609 * U - vib, cy); atome(ctx, xI, cy, rI2, "I", "BL", 0.2); hh(ctx, xI + 1.609 * U - vib, cy, rH, true); ctx.restore(); }
      /* l'eau, puis H₃O⁺ */
      ctx.save(); ctx.globalAlpha *= 1 - duo;
      var ro2 = 0.5 * U, HW = [[wx + 0.96 * U * 0.72, wy + 0.96 * U * 0.62], [wx + 0.96 * U * 0.2, wy - 0.96 * U * 0.96]]; HW.forEach(function(p){ trait(ctx, wx, wy, p[0], p[1]); }); if (fp > 0.97) trait(ctx, wx, wy, w1[0], w1[1]); HW.forEach(function(p){ hh(ctx, p[0], p[1], rH * 0.92); }); atome(ctx, wx, wy, ro2, "O", "GR", 0.1);
      M.T(ctx, fp > 0.97 ? "H_{3}O^{+}" : "H_{2}O", wx, wy + 0.96 * U + 26, {s:18, a:"center", c:fp > 0.97 ? "OR" : "GR"}); ctx.restore();
      if (!on && !st.tire && fp < 0.05) M.poi(ctx, px, py, "OR", rH, T0); hh(ctx, px, py, rH, true); if (fp > 0.3 && fp < 0.97) M.T(ctx, "H^{+}", px, py - rH - 12, {s:18, a:"center", c:"OR"});
      /* mesures : liaison en vert, ion en bleu */
      ctx.save(); ctx.globalAlpha *= (1 - uu(fp, 0.05, 0.3)) * (on && t < 3.2 ? 0 : 1) * (up > 0.05 && up < 0.95 ? 0 : 1); if (mode === "col"){ var yc = cy + rx + 20; M.line(ctx, [[cx, cy + rx + 4], [cx, yc + 5]], "VE", 1.1); M.line(ctx, [[cx + d * U, cy + rH + 4], [cx + d * U, yc + 5]], "VE", 1.1); M.cote(ctx, cx, yc, cx + d * U, yc, "", "VE"); M.T(ctx, "*d* = " + D.fx(q.d, 0) + " pm", cx + d * U / 2, yc + 21, {s:18, c:"VE", a:"center"}); M.T(ctx, D.fx(q.D, 0) + " kJ/mol", cx + d * U / 2, yc + 42, {s:16, c:"VE", a:"center"}); } ctx.restore();
      ctx.save(); ctx.globalAlpha *= base; var bx = W - 14; if (mode === "col"){ M.T(ctx, mf(q.b) + " : *r* = " + D.fx(FA_RION[q.x] * 100, 0) + " pm", bx, cy + 66, {s:18, c:"BL", a:"right"}); if (on && ix === 3 && t > 16.2){ ctx.globalAlpha *= uu(t, 16.6, 17.2); M.T(ctx, "F^{−} : 133 pm", bx, cy + 90, {s:17, c:"GR", a:"right"}); } }
      if (mode === "per") M.T(ctx, "charge sur " + q.x, bx, cy + 74, {s:17, c:"BL", a:"right"}); if (mode === "oxo") M.T(ctx, q.nO ? "−1/" + (q.nO + 1) + " par O" : "−1 sur un seul O", bx, cy + 74, {s:18, c:"BL", a:"right"}); ctx.restore();
      if (mode === "per") M.T(ctx, "*χ*(" + q.x + ") = " + D.fx(FA_CHI[q.x], 2), 18, 176, {s:18, c:"BL"}); if (mode === "oxo") M.T(ctx, q.nO ? q.nO + " O sans H" : "aucun O sans H", W - 14, cy + 98, {s:17, c:"BL", a:"right"});
      /* ---- la courbe des pKa ---- */
      var a = G.a = {L:50, R:W - 18, T:404, B:546}, rg = {col:[-11.5, 5], per:[-3, 54], oxo:[-10, 9]}[mode], step = mode === "per" ? 10 : 5, X = function(j){ return a.L + (a.R - a.L) * (j + 0.5) / 4; }, Y = function(v){ return a.B - (v - rg[0]) / (rg[1] - rg[0]) * (a.B - a.T); }, v;
      for (v = Math.ceil(rg[0] / step) * step; v <= rg[1]; v += step) if (v % (mode === "per" ? 20 : 5) === 0){ M.line(ctx, [[a.L, Y(v)], [a.R, Y(v)]], v === 0 ? "GR" : M.pale(ctx, "CL", 0.35), 1, v === 0 ? [5, 4] : null); M.T(ctx, D.fx(v, 0), a.L - 9, Y(v), {s:15, c:"GR", a:"right"}); }
      M.fl(ctx, a.L, a.B + 4, a.L, a.T - 14, "EN", 1.3, 9); M.T(ctx, "p*K*_{a}", a.L + 9, a.T - 12, {s:17, c:"RO"}); M.T(ctx, "acide faible", a.R, a.T - 10, {s:16, st:"i", c:"GR", a:"right"}); M.T(ctx, "acide fort", a.L + 9, a.B - 25, {s:16, st:"i", c:"GR"});
      var nv = on ? vu : 4, PT = ser.map(function(s, j){ return [X(j), Y(FA_DATA[s].pKa)]; }), tr = []; for (i = 0; i < nv; i++) tr.push(PT[i]); if (on && vu >= 1 && vu < 4 && up > 0 && i0 + 1 >= vu) tr.push([D.lerp(PT[i0][0], PT[i0 + 1][0], up), D.lerp(PT[i0][1], PT[i0 + 1][1], up)]); if (tr.length > 1) M.line(ctx, tr, "RO", 2.2);
      ser.forEach(function(s, j){ var see = j < nv, cu = j === ix; if (see){ if (cu) M.poi(ctx, PT[j][0], PT[j][1], "RO", 8, on ? null : T0); else M.pt(ctx, PT[j][0], PT[j][1], "RO", 5); M.T(ctx, pk(s), PT[j][0] + (j < 2 ? 11 : j === 3 ? 2 : 0), PT[j][1] - (j < 2 ? 14 : 18), {s:16.5, c:"RO", a:j < 2 ? "left" : "center"}); } else M.T(ctx, "?", PT[j][0], (a.T + a.B) / 2, {s:22, c:"GR", a:"center"}); M.T(ctx, mf(FA_DATA[s].f), X(j), a.B + 17, {s:cu ? 20 : 17, st:cu ? "b" : "", c:cu ? "EN" : "GR", a:"center"}); });
      M.leg(ctx, W, mob ? 594 : 596, mode === "col" ? [["*d* : liaison H–X", "VE"], ["*r* : rayon de l'ion", "BL"], ["p*K*_{a} : bas = fort", "RO"]] : mode === "per" ? [["*χ* : électronégativité", "BL"], ["p*K*_{a} : bas = fort", "RO"]] : [["O sans H, charge partagée", "BL"], ["p*K*_{a} : bas = fort", "RO"]], mob ? 14.5 : 15.5);
      V.end(); lectures(mode, key, q, su); }
    function fantome(ctx, x, y, r){ D.raw(ctx, function(){ ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = M.col(ctx, "GR"); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.restore(); }); }
    function lectures(mode, key, D1, su){ var r = ros[mode];
      if (mode === "col"){ var dl = faDelta(key); r.set(0, ceFmt(D1.d, 1) + " pm"); r.set(1, ceFmt(D1.D, 0) + " kJ/mol"); r.set(2, "δ = " + ceFmt(dl, 2) + " e"); r.set(3, su ? faPk(key) : "?"); if (!su){ nt("La liaison " + D1.f + " mesure " + ceFmt(D1.d, 1) + " pm : plus elle est courte, plus il faut d'énergie pour en arracher le H."); return; } var dens = Math.pow(FA_RION.F / FA_RION[D1.x], 2);
        nt("Liaison " + D1.f + " : " + ceFmt(D1.d, 1) + " pm et " + ceFmt(D1.D, 0) + " kJ/mol. Le H porte δ = μ/(e·d) = " + ceFmt(D1.mu, 2) + " × 3,336·10⁻³⁰ / (1,602·10⁻¹⁹ × " + ceFmt(D1.d, 1) + "·10⁻¹²) ≈ <b>" + ceFmt(dl, 2) + "</b>. L'ion " + D1.b + " a un rayon de " + ceFmt(FA_RION[D1.x] * 100, 0) + " pm : sa charge est " + (D1.x === "F" ? "la plus concentrée de la série." : "étalée, densité (133/" + ceFmt(FA_RION[D1.x] * 100, 0) + ")² ≈ " + ceFmt(dens, 2) + " fois celle de F⁻.") + " Ionisé à 0,1 mol/L : <b>" + faAlphaTxt(key) + "</b>. " + (key === "HF" ? "HF a le H le plus positif, mais la liaison la plus solide et l'ion le plus petit : c'est l'acide le plus faible de la colonne." : "Plus bas dans la colonne, la liaison est plus longue et plus faible : l'acide est plus fort, même si le H est moins positif."), key === "HF" ? "warn" : "ok"); }
      else if (mode === "per"){ var chi = FA_CHI[D1.x]; r.set(0, "χ(" + D1.x + ") = " + ceFmt(chi, 2)); r.set(1, "Δχ = " + ceFmt(chi - FA_CHI.H, 2)); r.set(2, D1.b); r.set(3, faPk(key));
        nt("Sur une période, les atomes ont presque la même taille : c'est l'électronégativité qui décide. " + D1.x + " (χ = " + ceFmt(chi, 2) + ", Δχ = " + ceFmt(chi, 2) + " − 2,20 = " + ceFmt(chi - 2.2, 2) + ") garde " + (chi > 3.3 ? "bien" : "mal") + " la charge négative de " + D1.b + ". " + (D1.solv === "non" ? D1.f + " (pKa " + faPk(key) + ") ne cède pratiquement pas de H⁺ à l'eau : son pKa est mesuré dans d'autres solvants." : D1.solv === "eau" ? "H₂O (pKa 14) est le solvant lui-même : l'autoprotolyse donne [H₃O⁺] = 10⁻⁷ mol/L à 25 °C." : "HF (pKa 3,17) : ionisé à <b>" + faAlphaTxt(key) + "</b> à 0,1 mol/L, c'est un acide faible."), "ok"); }
      else { var s2 = D1.nO + 1; r.set(0, String(D1.nO)); r.set(1, "+" + D1.no); r.set(2, s2 === 1 ? "−1 (un seul O)" : "−1/" + s2); r.set(3, faPk(key));
        nt(D1.f + " : " + D1.nO + " O sans H, Cl au nombre d'oxydation +" + D1.no + ". Dans " + D1.b + ", la charge −1 " + (s2 === 1 ? "reste concentrée sur un seul O." : "se répartit sur " + s2 + " O (formes limites) : −1/" + s2 + " chacun.") + " Ionisé à 0,1 mol/L : <b>" + faAlphaTxt(key) + "</b>" + (D1.approx ? " (acide fort, nivelé par l'eau)." : " (α = (−Ka + √(Ka² + 4·Ka·C)) / 2C, Ka = 10^−" + ceFmt(D1.pKa, 2) + ")."), "ok"); } }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var r = rang(), e = r - st.pos; st.pos = Math.abs(e) < 0.01 ? r : st.pos + e * (1 - Math.exp(-7 * dt)); if (!st.tire){ st.cyc += dt; if (st.lache != null){ var g = st.lache - st.f; st.f += g * (1 - Math.exp(-5 * dt)); if (st.cyc > 2){ st.cyc = st.lache ? 2.4 : 0; st.lache = null; } } else { var ci = cycle(cur[mS.value]); st.f += (ci - st.f) * (1 - Math.exp(-14 * dt)); } } } render(); }).play();
  }
});
})();
/* </v8 ch-force-acide-structure> */

/* =====================================================================
   2. Le tampon bicarbonate : le sang et les poumons (L13)
   ===================================================================== */
var TS_PK = 6.1, TS_S = 0.03, TS_B0 = 24, TS_P0 = 40;   /* pKa apparent, solubilité du CO₂ (mmol·L⁻¹·mmHg⁻¹), valeurs normales */
/* état du sang : V = ventilation (× normale), a = acide ajouté (mmol/L), ouvert ou fermé, compensation respiratoire */
function tsState(V, a, open, comp){
  var B = TS_B0 - a, P, C;
  if (open){ P = comp ? TS_P0 - 1.2 * a : TS_P0 / V; C = TS_S * P; }
  else { C = TS_S * TS_P0 / V + a; P = C / TS_S; }
  return {B:B, P:P, C:C, pH:TS_PK + Math.log10(B / C), V:open && comp ? TS_P0 / P : V};
}
/* buste dessiné en unités u, (X, Y) = milieu de la poitrine */
function tsPerson(ctx, X, Y, u, br, beat, effort, closed, t){
  function x(v){ return X + v * u; } function y(v){ return Y + v * u; }
  var ex = 1 + 0.035 * br;
  /* bras (derrière le tronc) */
  [-1, 1].forEach(function(s){
    ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
    var g = ctx.createLinearGradient(x(s * 1.7), 0, x(s * 2.4), 0); g.addColorStop(0, "#d99b78"); g.addColorStop(0.5, "#f0c3a3"); g.addColorStop(1, "#c98a68");
    ctx.strokeStyle = g; ctx.lineWidth = u * 0.62;
    ctx.beginPath(); ctx.moveTo(x(s * 1.78 * ex), y(-1.75)); ctx.quadraticCurveTo(x(s * 2.2), y(-0.6), x(s * 2.05), y(0.6)); ctx.lineTo(x(s * 1.95), y(2.4)); ctx.stroke();
    ctx.restore();
  });
  /* muscle du bras droit (à gauche de l'écran) : rougit à l'effort */
  ctx.save(); var bx = x(-2.08), by = y(-0.35);
  var gm = ctx.createRadialGradient(bx - u * 0.1, by - u * 0.1, 2, bx, by, u * 0.55);
  gm.addColorStop(0, effort > 0 ? "rgba(255,120,80," + (0.35 + 0.4 * effort) + ")" : "rgba(214,110,110,.35)"); gm.addColorStop(1, "rgba(214,110,110,0)");
  ctx.fillStyle = gm; ctx.beginPath(); ctx.ellipse(bx, by, u * 0.36, u * 0.62, -0.15, 0, 7); ctx.fill(); ctx.restore();
  /* tronc */
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x(-0.42), y(-2.3)); ctx.quadraticCurveTo(x(-1.2), y(-2.15), x(-1.85 * ex), y(-1.85));
  ctx.quadraticCurveTo(x(-2.05 * ex), y(-1.3), x(-1.78 * ex), y(-0.6)); ctx.lineTo(x(-1.6 * ex), y(2.6)); ctx.lineTo(x(1.6 * ex), y(2.6));
  ctx.lineTo(x(1.78 * ex), y(-0.6)); ctx.quadraticCurveTo(x(2.05 * ex), y(-1.3), x(1.85 * ex), y(-1.85)); ctx.quadraticCurveTo(x(1.2), y(-2.15), x(0.42), y(-2.3)); ctx.closePath();
  var gt = ctx.createLinearGradient(x(-1.9), 0, x(1.9), 0); gt.addColorStop(0, "#d4926f"); gt.addColorStop(0.45, "#f2c9aa"); gt.addColorStop(1, "#c98665");
  ctx.fillStyle = gt; ctx.fill(); ctx.clip();
  /* poumons (dessinés sous la peau) */
  [-1, 1].forEach(function(s){
    ctx.save(); ctx.translate(x(s * 0.3), y(-1.55)); ctx.scale(1 + 0.05 * br, 1 + 0.085 * br); ctx.translate(-x(s * 0.3), -y(-1.55));
    ctx.beginPath(); ctx.moveTo(x(s * 0.36), y(-1.55)); ctx.bezierCurveTo(x(s * 0.95), y(-1.8), x(s * 1.6), y(-0.8), x(s * 1.62), y(0.4));
    ctx.bezierCurveTo(x(s * 1.64), y(1.1), x(s * 1.3), y(1.32), x(s * 0.95), y(1.2));
    ctx.bezierCurveTo(x(s * (s > 0 ? 0.75 : 0.6)), y(1.05), x(s * (s > 0 ? 0.7 : 0.35)), y(0.9), x(s * (s > 0 ? 0.62 : 0.3)), y(0.45));
    ctx.bezierCurveTo(x(s * 0.42), y(-0.2), x(s * 0.3), y(-1.0), x(s * 0.36), y(-1.55)); ctx.closePath();
    var gl = ctx.createRadialGradient(x(s * 1.0), y(-0.3), u * 0.2, x(s * 1.0), y(0), u * 1.7);
    gl.addColorStop(0, "rgba(250,182,186,.95)"); gl.addColorStop(1, "rgba(206,96,118,.95)");
    ctx.fillStyle = gl; ctx.fill(); ctx.strokeStyle = "rgba(150,50,70,.55)"; ctx.lineWidth = 1.4; ctx.stroke();
    /* arbre bronchique */
    ctx.strokeStyle = "rgba(255,240,240,.75)"; ctx.lineCap = "round";
    function br2(x0, y0, ang, L, d){
      if (d > 3) return; var x1 = x0 + Math.cos(ang) * L, y1 = y0 + Math.sin(ang) * L;
      ctx.lineWidth = Math.max(0.8, (4 - d) * u * 0.035); ctx.beginPath(); ctx.moveTo(x(x0), y(y0)); ctx.lineTo(x(x1), y(y1)); ctx.stroke();
      br2(x1, y1, ang - 0.45, L * 0.66, d + 1); br2(x1, y1, ang + 0.45, L * 0.66, d + 1);
    }
    br2(s * 0.5, -0.85, s > 0 ? 0.75 : PI - 0.75, 0.55, 0);
    ctx.restore();
  });
  /* trachée et bronches souches */
  ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "#f4ece6"; ctx.lineWidth = u * 0.22;
  ctx.beginPath(); ctx.moveTo(x(0), y(-2.6)); ctx.lineTo(x(0), y(-1.3)); ctx.lineTo(x(-0.5), y(-0.85)); ctx.moveTo(x(0), y(-1.3)); ctx.lineTo(x(0.5), y(-0.85)); ctx.stroke();
  ctx.strokeStyle = "rgba(170,150,140,.7)"; ctx.lineWidth = 1;
  for (var r = 0; r < 6; r++){ var yy = y(-2.5 + r * 0.2); ctx.beginPath(); ctx.moveTo(x(-0.1), yy); ctx.lineTo(x(0.1), yy); ctx.stroke(); }
  ctx.restore();
  /* cœur */
  var hs = 1 + 0.06 * beat, hx = x(0.32), hy = y(0.55);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.5); ctx.scale(hs * u * 0.5, hs * u * 0.5);
  ctx.beginPath(); ctx.moveTo(0, 0.9); ctx.bezierCurveTo(-1.2, 0.1, -0.9, -0.95, 0, -0.45); ctx.bezierCurveTo(0.9, -0.95, 1.2, 0.1, 0, 0.9); ctx.closePath();
  var gh = ctx.createRadialGradient(-0.3, -0.3, 0.05, 0, 0, 1.1); gh.addColorStop(0, "#ff7a6e"); gh.addColorStop(1, "#9b1c22");
  ctx.fillStyle = gh; ctx.fill(); ctx.restore();
  /* artère vers le bras droit */
  ctx.save(); ctx.strokeStyle = "rgba(200,30,40,.8)"; ctx.lineWidth = Math.max(2, u * 0.07); ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(hx - u * 0.1, hy - u * 0.35); ctx.quadraticCurveTo(x(-0.2), y(-1.7), x(-1.2), y(-1.75)); ctx.quadraticCurveTo(x(-1.95), y(-1.6), x(-2.05), y(-0.6)); ctx.stroke(); ctx.restore();
  /* diaphragme */
  ctx.save(); ctx.strokeStyle = "rgba(160,60,70,.7)"; ctx.lineWidth = Math.max(2, u * 0.06);
  ctx.beginPath(); ctx.moveTo(x(-1.75), y(1.45 + 0.12 * br)); ctx.quadraticCurveTo(x(0), y(0.95 + 0.14 * br), x(1.75), y(1.45 + 0.12 * br)); ctx.stroke(); ctx.restore();
  /* voile de peau par-dessus (organes « sous » la peau) */
  ctx.fillStyle = "rgba(242,201,170,.18)"; ctx.fillRect(x(-2.2), y(-2.4), u * 4.4, u * 5.2);
  ctx.restore();
  /* cou et tête */
  var gn = ctx.createLinearGradient(x(-0.35), 0, x(0.35), 0); gn.addColorStop(0, "#d18d6a"); gn.addColorStop(0.5, "#efc2a2"); gn.addColorStop(1, "#c98665");
  ctx.fillStyle = gn; ceRR(ctx, x(-0.33), y(-2.85), u * 0.66, u * 0.65, u * 0.1); ctx.fill();
  var hg = ctx.createRadialGradient(x(-0.2), y(-3.55), u * 0.1, x(0), y(-3.35), u * 0.9);
  hg.addColorStop(0, "#ffe1cb"); hg.addColorStop(1, "#d39371");
  ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(x(0), y(-3.35), u * 0.62, u * 0.76, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#3b2618"; ctx.beginPath(); ctx.ellipse(x(0), y(-3.5), u * 0.67, u * 0.68, 0, PI * 1.02, PI * 1.98); ctx.quadraticCurveTo(x(0.25), y(-3.72), x(-0.05), y(-3.68)); ctx.quadraticCurveTo(x(-0.4), y(-3.62), x(-0.66), y(-3.4)); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#1c2430"; ctx.beginPath(); ctx.arc(x(-0.22), y(-3.38), u * 0.055, 0, 7); ctx.arc(x(0.22), y(-3.38), u * 0.055, 0, 7); ctx.fill();
  /* bouche : ouverte à l'expiration */
  var mo = closed ? 0.02 : Math.max(0.02, -br * 0.09);
  ctx.fillStyle = "#7a2f2a"; ctx.beginPath(); ctx.ellipse(x(0), y(-2.98), u * 0.14, u * mo + 1, 0, 0, 7); ctx.fill();
  /* sueur à l'effort */
  if (effort > 0.05){ for (var d = 0; d < 3; d++){ var ph = (t * 0.6 + d * 0.33) % 1, sx = x(d === 0 ? -0.55 : d === 1 ? 0.5 : 0.62), sy = y(-3.6 + ph * 0.6); ctx.save(); ctx.globalAlpha = effort * (1 - ph); ctx.fillStyle = "#7cc4f2"; ctx.beginPath(); ctx.ellipse(sx, sy, u * 0.05, u * 0.08, 0, 0, 7); ctx.fill(); ctx.restore(); } }
  /* pince sur la trachée en système fermé */
  if (closed){
    ctx.save(); ctx.fillStyle = "#64748b"; ceRR(ctx, x(-0.42), y(-2.42), u * 0.84, u * 0.16, 3); ctx.fill(); ctx.fillStyle = "#94a3b8"; ceRR(ctx, x(-0.42), y(-2.44), u * 0.84, u * 0.06, 2); ctx.fill(); ctx.restore();
  }
}
function tsCO2(ctx, x, y, r, a){
  ceBall(ctx, x - r * 1.25, y, r * 0.9, "#d6392f", a); ceBall(ctx, x + r * 1.25, y, r * 0.9, "#d6392f", a); ceBall(ctx, x, y, r, "#3c4656", a);
}
function tsIon(ctx, x, y, r, col, lab, a){
  ceBall(ctx, x, y, r, col, a);
  if (lab && r > 4.5){ ctx.save(); ctx.globalAlpha = a == null ? 1 : a; ctx.fillStyle = "#fff"; ctx.font = "800 " + Math.round(Math.max(8, r * 1.15)) + "px Mulish, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(lab, x, y + 0.5); ctx.restore(); }
}

SFA.sim({
  id:"ch-tampon-sang", ch:"L13", tag:"Tampons",
  titre:"Le tampon bicarbonate : le sang et les poumons",
  resume:"Un buste qui respire : les poumons chassent le CO₂ du sang, et le pH sanguin suit Henderson-Hasselbalch, pH = 6,1 + log([HCO₃⁻] / (0,03 × pCO₂)). Règle la ventilation, ajoute de l'acide lactique comme à l'effort, et compare le système ouvert (avec poumons) au système fermé.",
  but:"Hypoventile puis hyperventile : la pCO₂ monte ou baisse et le pH suit. Ajoute une charge acide (lactate) : HCO₃⁻ est consommé. Passe en système fermé pour voir ce que deviendrait le même tampon si le CO₂ ne pouvait pas sortir. Glisse le viseur entre le poumon et le muscle du bras pour voir ce qui se passe au niveau des capillaires.",
  aRetenir:"Le couple CO₂/HCO₃⁻ (pKa apparent 6,1 à 37 °C) tamponne le sang : pH = 6,1 + log([HCO₃⁻] / (0,03 × pCO₂)), avec pCO₂ en mmHg. Valeurs normales : [HCO₃⁻] = 24 mmol/L, pCO₂ = 40 mmHg, d'où un rapport 24/1,2 = 20 et un pH de 7,40 (normal : 7,35 à 7,45). Ce tampon est efficace malgré un pKa éloigné de 7,4 parce que le système est ouvert : les poumons évacuent le CO₂ formé et règlent la pCO₂ en quelques minutes, les reins règlent HCO₃⁻ en quelques jours.",
  piege:"Hypoventiler n'ajoute aucun acide, mais retient le CO₂ : c'est une acidose respiratoire. Un H⁺ ajouté consomme un HCO₃⁻ et forme un CO₂ ; en système fermé ce CO₂ reste et fait chuter le pH (10 mmol/L d'acide : pH 6,20), alors qu'en système ouvert il est expiré (pH 7,17). Le modèle garde [HCO₃⁻] fixé par l'acide ajouté : la petite variation de HCO₃⁻ due à la pCO₂ et la réponse des reins ne sont pas représentées. La compensation suit la règle clinique pCO₂ ≈ 40 − 1,2 × (baisse de HCO₃⁻).",
  build:function(k, S){
    var c = ceCanvas(k, 0.98, 1.72);
    var st = {t:0, br:0, brp:0, ring:null, drag:false, puffs:[]};
    var sysS = k.seg("Système", [["ouvert", "Ouvert : les poumons expirent le CO₂"], ["ferme", "Fermé : le CO₂ reste"]], "ouvert");
    var vS = k.slider("Ventilation", 0.5, 2, 0.05, 1, "× normale", function(){ cT.set(false); });
    var vEl = k.ctrl.lastElementChild;
    var aS = k.slider("Charge acide (acide lactique à l'effort)", 0, 12, 0.5, 0, "mmol/L");
    var cT = k.toggle("Les poumons compensent (hyperventilation)", false), cEl = k.ctrl.lastElementChild;
    var ro = k.readouts(["pCO₂ du sang artériel", "[HCO₃⁻] du plasma", "CO₂ dissous (0,03 × pCO₂)", "pH du sang"]);
    var nt = k.note("", "ok");
    var anchors = {};
    c.pointer(function(type, p){
      var R = st.ring;
      if (type === "down" && R && Math.hypot(p.x - R.x, p.y - R.y) < R.r + 14){ st.drag = true; }
      if (type === "drag" && st.drag && R){ R.x = p.x; R.y = p.y; R.free = true; }
      if (type === "up" && st.drag){
        st.drag = false;
        var best = null, bd = 1e9; Object.keys(anchors).forEach(function(kk){ var A = anchors[kk], d = Math.hypot(A.x - R.x, A.y - R.y); if (d < bd){ bd = d; best = kk; } });
        if (best && bd < R.r * 2.6){ st.at = best; R.free = false; } else st.at = null;
      }
      if (type === "move") c.cv.style.cursor = R && Math.hypot(p.x - R.x, p.y - R.y) < R.r + 14 ? "move" : "default";
    });
    st.at = "poumon";
    var lp = k.loop(function(dt){
      st.t += dt;
      var open = sysS.value === "ouvert", S0 = tsState(vS.value, aS.value, open, cT.value);
      if (open && cT.value && Math.abs(vS.value - S0.V) > 0.004) vS.set(Math.round(S0.V * 100) / 100);
      var f = 0.22 * Math.sqrt(S0.V);
      if (open){ st.brp += dt * 2 * PI * f; st.br = Math.sin(st.brp); }
      else st.br += (0.6 - st.br) * Math.min(1, dt * 2);
      /* bouffées expirées : nombre de CO₂ ∝ pCO₂ (la fraction de CO₂ de l'air expiré) */
      if (open && Math.cos(st.brp) < 0 && !st.exh){ st.exh = true; st.puffs.push({t:0, n:Math.max(1, Math.round(S0.P / 40 * 3))}); }
      if (Math.cos(st.brp) > 0) st.exh = false;
      st.puffs.forEach(function(q){ q.t += dt; }); st.puffs = st.puffs.filter(function(q){ return q.t < 2.6; });
      k.redraw();
    });
    lp.play();

    function zoomLung(ctx, zx, zy, r, S, open, t){
      var g1 = ctx.createLinearGradient(zx - r, 0, zx, 0); g1.addColorStop(0, "#dff1fb"); g1.addColorStop(1, "#c4e3f5");
      ctx.fillStyle = g1; ctx.fillRect(zx - r, zy - r, r, 2 * r);
      var g2 = ctx.createLinearGradient(zx, 0, zx + r, 0); g2.addColorStop(0, "#f9d9cf"); g2.addColorStop(1, "#f2b9ad");
      ctx.fillStyle = g2; ctx.fillRect(zx, zy - r, r, 2 * r);
      /* globules rouges qui descendent */
      for (var i = 0; i < 4; i++){ var yy = zy - r + ((t * 0.35 * r + i * 0.55 * r) % (2.2 * r)) - 0.1 * r, xx = zx + r * (0.5 + 0.18 * Math.sin(i * 2.1));
        ctx.save(); ctx.translate(xx, yy); ctx.rotate(0.4 + i); var gr = ctx.createRadialGradient(0, 0, r * 0.03, 0, 0, r * 0.17); gr.addColorStop(0, "#b3202a"); gr.addColorStop(0.55, "#e2474c"); gr.addColorStop(1, "#a51d26");
        ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.17, r * 0.11, 0, 0, 7); ctx.fill(); ctx.restore(); }
      /* membrane alvéolo-capillaire */
      ctx.save(); ctx.fillStyle = open ? "#e9a3b4" : "#7c8796"; ctx.beginPath();
      for (var j = 0; j <= 20; j++){ var yy2 = zy - r + j / 20 * 2 * r, xx2 = zx - r * 0.04 + Math.sin(j * 0.9 + t) * r * 0.012; j ? ctx.lineTo(xx2, yy2) : ctx.moveTo(xx2, yy2); }
      for (var j2 = 20; j2 >= 0; j2--){ var yy3 = zy - r + j2 / 20 * 2 * r, xx3 = zx + r * 0.05 + Math.sin(j2 * 0.9 + t) * r * 0.012; ctx.lineTo(xx3, yy3); }
      ctx.closePath(); ctx.fill(); ctx.restore();
      /* HCO₃⁻ dans le plasma (un rond pour 2 mmol/L) */
      var nB = Math.round(S.B / 1.5), rr = Math.max(3.5, r * 0.055);
      for (var b = 0; b < nB; b++){ var bx = zx + r * (0.15 + 0.75 * ceHash(b, 1)), by = zy - r + ((ceHash(b, 2) * 2 * r + t * r * 0.22) % (2 * r)); tsIon(ctx, bx, by, rr, "#3d7fe0", "−"); }
      /* CO₂ : du sang vers l'air (ouvert) ou rebond sur la membrane (fermé) */
      var nC = ceClamp(Math.round(S.C / 0.6), 1, 18);
      for (var m = 0; m < nC; m++){
        var phs = (t / 3.4 + ceHash(m, 3)) % 1, yy4 = zy - r * 0.8 + r * 1.6 * ceHash(m, 4), xx4;
        if (open) xx4 = zx + r * (0.85 - 1.75 * phs); else xx4 = zx + r * (0.55 + 0.38 * Math.cos(phs * 2 * PI));
        var al = open ? (phs > 0.85 ? (1 - phs) / 0.15 : 1) : 1;
        tsCO2(ctx, xx4, yy4 + Math.sin(t * 2 + m) * r * 0.02, Math.max(3, r * 0.045), al);
      }
      ceText(ctx, "alvéole (air)", zx - r * 0.42, zy - r * 0.45, {size:Math.max(9, r * 0.075), color:"#1e5a85", w:800, halo:"rgba(255,255,255,.8)"});
      ceText(ctx, "capillaire (sang)", zx + r * 0.42, zy - r * 0.45, {size:Math.max(9, r * 0.075), color:"#8a1f2a", w:800, halo:"rgba(255,255,255,.8)"});
      if (!open) ceTag(ctx, "échange bloqué", zx, zy + r * 0.55, {size:Math.max(9, r * 0.09), bg:"#334155", color:"#fff"});
    }
    function zoomMuscle(ctx, zx, zy, r, S, a, t){
      var g1 = ctx.createLinearGradient(zx - r, 0, zx, 0); g1.addColorStop(0, "#b8333a"); g1.addColorStop(1, "#d65a5a");
      ctx.fillStyle = g1; ctx.fillRect(zx - r, zy - r, r * 0.9, 2 * r);
      ctx.strokeStyle = "rgba(255,210,210,.45)"; ctx.lineWidth = 2;
      for (var s = 0; s < 14; s++){ var xs = zx - r + s * r * 0.065; ctx.beginPath(); ctx.moveTo(xs, zy - r); ctx.lineTo(xs, zy + r); ctx.stroke(); }
      var g2 = ctx.createLinearGradient(zx - r * 0.1, 0, zx + r, 0); g2.addColorStop(0, "#f9e1d6"); g2.addColorStop(1, "#f2b9ad");
      ctx.fillStyle = g2; ctx.fillRect(zx - r * 0.1, zy - r, r * 1.1, 2 * r);
      ctx.fillStyle = "#e9a3b4"; ctx.fillRect(zx - r * 0.12, zy - r, r * 0.05, 2 * r);
      var nB = Math.round(S.B / 1.5), rr = Math.max(3.5, r * 0.055);
      for (var b = 0; b < nB; b++){ var bx = zx + r * (0.25 + 0.65 * ceHash(b, 5)), by = zy - r + ((ceHash(b, 6) * 2 * r + t * r * 0.25) % (2 * r)); tsIon(ctx, bx, by, rr, "#3d7fe0", "−"); }
      var nH = a > 0 ? Math.max(1, Math.round(a / 2)) : 0;
      for (var h = 0; h < nH; h++){
        var phs = (t / 3 + h / Math.max(1, nH)) % 1, y0 = zy - r * 0.7 + r * 1.4 * ((h + 0.5) / nH), xm = zx + r * 0.35;
        if (phs < 0.4){ var u = ceSmooth(phs / 0.4); tsIon(ctx, zx - r * 0.55 + u * (xm - zx + r * 0.55 - rr * 1.5), y0, rr * 0.75, "#f5b60b", "+"); tsIon(ctx, zx - r * 0.6 + u * r * 0.25, y0 + r * 0.14, rr * 0.9, "#2fa36b", "−"); tsIon(ctx, xm + rr * 1.2, y0, rr, "#3d7fe0", "−"); }
        else if (phs < 0.55){ var w2 = (phs - 0.4) / 0.15; tsIon(ctx, xm, y0, rr * (1 + 0.3 * Math.sin(w2 * PI)), "#7b8fd6", ""); }
        else { var v = (phs - 0.55) / 0.45; tsCO2(ctx, xm + v * r * 0.2, y0 + v * r * 0.5, Math.max(3, r * 0.045), 1 - v * 0.8); }
      }
      if (!nH){ for (var m = 0; m < 3; m++){ var p2 = (t / 3.5 + m / 3) % 1; tsCO2(ctx, zx - r * 0.6 + p2 * r * 1.3, zy - r * 0.5 + m * r * 0.5, Math.max(3, r * 0.045), p2 > 0.85 ? (1 - p2) / 0.15 : 1); } }
      ceText(ctx, "fibre musculaire", zx - r * 0.45, zy - r * 0.45, {size:Math.max(9, r * 0.075), color:"#fff", w:800, halo:"rgba(120,20,30,.7)"});
      ceText(ctx, "capillaire (sang)", zx + r * 0.42, zy - r * 0.45, {size:Math.max(9, r * 0.075), color:"#8a1f2a", w:800, halo:"rgba(255,255,255,.8)"});
    }

    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, open = sysS.value === "ouvert";
      ceHide(cEl, open); ceHide(vEl, true);
      var S0 = tsState(vS.value, aS.value, open, cT.value), a = aS.value;
      ctx.clearRect(0, 0, W, H);
      var gh = ph ? 66 : 62, Hs = H - gh;
      /* décor : salle d'examen */
      var bg = ctx.createLinearGradient(0, 0, 0, Hs); bg.addColorStop(0, "#e6f0f3"); bg.addColorStop(1, "#cfdde3");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, Hs);
      ctx.fillStyle = "rgba(255,255,255,.35)"; for (var i = 0; i < W; i += 46) ctx.fillRect(i, 0, 2, Hs);
      /* placement */
      var X, Y, u, zx, zy, zr;
      if (ph){ u = Math.min(Hs * 0.5 / 6.15, W * 0.42 / 2.75); X = W * 0.5; Y = 8 + 4.15 * u; var top0 = Y + 2.0 * u + 12; zr = Math.max(40, Math.min(W * 0.3, (Hs - 56 - top0) / 2)); zx = W * 0.5; zy = top0 + zr; }
      else { zr = Math.min(W * 0.21, Hs * 0.33); zx = W - zr - 22; zy = Hs * 0.42; u = Math.min((Hs - 8) / 6.15, (zx - zr - 10) / 5.1); X = 2.55 * u + 2; Y = Hs - 2.0 * u; }
      var beat = Math.max(0, Math.sin(st.t * 2 * PI * (1.1 + 0.6 * Math.min(1, a / 8))));
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, Y + 2.0 * u); ctx.clip();
      tsPerson(ctx, X, Y, u, open ? st.br : 0.6, beat, Math.min(1, a / 8), !open, st.t);
      ctx.restore();
      var fade = ctx.createLinearGradient(0, Y + 1.45 * u, 0, Y + 2.0 * u); fade.addColorStop(0, "rgba(207,221,227,0)"); fade.addColorStop(1, "rgba(207,221,227,1)");
      ctx.fillStyle = fade; ctx.fillRect(0, Y + 1.45 * u, W, 0.56 * u);
      /* bouffées de CO₂ expiré */
      st.puffs.forEach(function(q){
        var f = q.t / 2.6, mx = X + u * (0.3 + 1.2 * f), my = Y - u * (2.95 + 0.5 * f);
        ctx.save(); ctx.globalAlpha = 0.55 * (1 - f); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.ellipse(mx, my, u * (0.35 + 0.6 * f), u * (0.25 + 0.35 * f), 0, 0, 7); ctx.fill(); ctx.restore();
        for (var j = 0; j < q.n; j++) tsCO2(ctx, mx + (j - (q.n - 1) / 2) * u * 0.3, my + Math.sin(j * 2 + q.t * 3) * u * 0.1, Math.max(2.6, u * 0.06), 1 - f);
      });
      if (!open) ceTag(ctx, "voies aériennes fermées", X, Y - u * 1.95, {size:ph ? 9.5 : 10.5, bg:"#334155", color:"#fff", clampW:W});
      /* viseur sur le corps */
      anchors = {poumon:{x:X - u * 1.0, y:Y + u * 0.05}, muscle:{x:X - u * 2.08, y:Y - u * 0.35}};
      var rr = Math.max(13, u * 0.42);
      if (!st.ring) st.ring = {x:anchors.poumon.x, y:anchors.poumon.y, r:rr};
      st.ring.r = rr;
      if (!st.drag && st.at){ var A = anchors[st.at]; st.ring.x += (A.x - st.ring.x) * 0.3; st.ring.y += (A.y - st.ring.y) * 0.3; }
      st.ring.x = ceClamp(st.ring.x, rr, W - rr); st.ring.y = ceClamp(st.ring.y, rr, Hs - rr);
      var R = st.ring;
      /* cône vers la loupe */
      var ang = Math.atan2(zy - R.y, zx - R.x), n1 = ang + PI / 2;
      ctx.save(); ctx.fillStyle = "rgba(15,27,45,.08)"; ctx.beginPath();
      ctx.moveTo(R.x + Math.cos(n1) * R.r, R.y + Math.sin(n1) * R.r); ctx.lineTo(zx + Math.cos(n1) * zr, zy + Math.sin(n1) * zr);
      ctx.lineTo(zx - Math.cos(n1) * zr, zy - Math.sin(n1) * zr); ctx.lineTo(R.x - Math.cos(n1) * R.r, R.y - Math.sin(n1) * R.r); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(R.x + Math.cos(n1) * R.r, R.y + Math.sin(n1) * R.r); ctx.lineTo(zx + Math.cos(n1) * zr, zy + Math.sin(n1) * zr);
      ctx.moveTo(R.x - Math.cos(n1) * R.r, R.y - Math.sin(n1) * R.r); ctx.lineTo(zx - Math.cos(n1) * zr, zy - Math.sin(n1) * zr); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.strokeStyle = "#0f1b2d"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(R.x, R.y, R.r, 0, 7); ctx.stroke();
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(R.x, R.y, R.r - 2.5, 0, 7); ctx.stroke(); ctx.restore();
      /* loupe */
      ceShadow(ctx, zx + 5, zy + 7, zr, zr, 0.18);
      ctx.save(); ctx.beginPath(); ctx.arc(zx, zy, zr, 0, 7); ctx.clip();
      var kind = st.drag ? null : st.at, cap = "", cap2 = "";
      if (kind === "poumon"){ zoomLung(ctx, zx, zy, zr, S0, open, st.t); cap = open ? "CO₂ : du sang vers l'air" : "le CO₂ ne peut plus sortir"; cap2 = "HCO₃⁻ + H⁺ ⇌ CO₂ + H₂O"; }
      else if (kind === "muscle"){ zoomMuscle(ctx, zx, zy, zr, S0, a, st.t); cap = a > 0 ? "H⁺ + HCO₃⁻ → CO₂ + H₂O" : "au repos : le muscle rejette du CO₂"; cap2 = a > 0 ? "acide lactique → lactate⁻ + H⁺" : "pas d'acide lactique"; }
      else { ctx.fillStyle = "#eef3f8"; ctx.fillRect(zx - zr, zy - zr, 2 * zr, 2 * zr); ceWrap(ctx, "Pose le viseur sur le poumon ou sur le muscle du bras", zx, zy - 12, zr * 1.5, 16, {size:ph ? 11 : 12.5, color:"#334155"}); }
      ctx.restore();
      ctx.save(); ctx.strokeStyle = "#2b2f36"; ctx.lineWidth = Math.max(4, zr * 0.06); ctx.beginPath(); ctx.arc(zx, zy, zr, 0, 7); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(zx, zy, zr - 5, PI * 1.05, PI * 1.45); ctx.stroke(); ctx.restore();
      if (cap){
        var cs = ph ? 10.5 : 11.5, top = ph ? zy - zr - 26 : zy - zr - 30;
        ceTag(ctx, cap, zx, ph ? zy + zr + 15 : top, {size:cs, bg:"rgba(15,27,45,.9)", color:"#fff", clampW:W});
        ceTag(ctx, cap2, zx, ph ? zy + zr + 38 : zy + zr + 16, {size:cs * 0.92, bg:"rgba(255,255,255,.95)", color:"#7a4b00", clampW:W});
      }
      if (!ph){
        ceTag(ctx, "Glisse le viseur", R.x, Math.min(Hs - 12, R.y + R.r + 14), {size:9.5, bg:"rgba(255,255,255,.85)", color:"#475569", clampW:W});
      }

      /* ---------- jauge de pH ---------- */
      var gy0 = Hs, gx0 = 16, gx1 = W - 16, yb = gy0 + gh * 0.58;
      ctx.fillStyle = "#0f1b2d"; ctx.fillRect(0, gy0, W, gh);
      function GX(v){ return gx0 + (v - 6.0) / 1.8 * (gx1 - gx0); }
      var zones = [[6.0, 6.8, "#7f1d1d"], [6.8, 7.35, "#e2643a"], [7.35, 7.45, "#22a35a"], [7.45, 7.8, "#7c5cd6"]];
      zones.forEach(function(z){ ctx.fillStyle = z[2]; ctx.fillRect(GX(z[0]), yb - 5, GX(z[1]) - GX(z[0]), 10); });
      for (var v = 6.0; v <= 7.801; v += 0.2){ var xv = GX(v); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(xv - 0.5, yb + 5, 1, 4);
        if (!ph || Math.round(v * 10) % 4 === 0) ceText(ctx, ceFmt(v, 1), xv, yb + 15, {size:ph ? 8.5 : 9.5, color:"#cbd5e1", w:700}); }
      var pv = ceClamp(S0.pH, 6.0, 7.8), xn = GX(pv);
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(xn, yb - 6); ctx.lineTo(xn - 6, yb - 15); ctx.lineTo(xn + 6, yb - 15); ctx.closePath(); ctx.fill();
      var diag = S0.pH < 7.35 ? "acidose" : S0.pH > 7.45 ? "alcalose" : "normal";
      ceTag(ctx, "pH " + ceFmt(S0.pH, 2) + " · " + diag, xn, gy0 + 12, {size:ph ? 10.5 : 11.5, bg:S0.pH < 7.35 ? "#e2643a" : S0.pH > 7.45 ? "#7c5cd6" : "#22a35a", color:"#fff", clampW:W});

      /* ---------- afficheurs ---------- */
      ro.set(0, ceFmt(S0.P, 1) + " mmHg"); ro.set(1, ceFmt(S0.B, 1) + " mmol/L"); ro.set(2, ceFmt(S0.C, 2) + " mmol/L"); ro.set(3, ceFmt(S0.pH, 2));
      var ratio = S0.B / S0.C;
      var txt = "pH = 6,1 + log([HCO₃⁻] / (0,03 × pCO₂)) = 6,1 + log(" + ceFmt(S0.B, 1) + " / " + ceFmt(S0.C, 2) + ") = 6,1 + log(" + ceFmt(ratio, ratio < 10 ? 2 : 1) + ") = <b>" + ceFmt(S0.pH, 2) + "</b>. ";
      var kind2 = "ok";
      if (!open){
        var So = tsState(vS.value, a, true, false);
        txt += a > 0 ? "Système fermé : les " + ceFmt(a, 1) + " mmol/L de H⁺ ont changé autant de HCO₃⁻ en CO₂, qui reste dans le sang. Avec des poumons (même ventilation), le pH serait " + ceFmt(So.pH, 2) + "." : "Système fermé, sans acide ajouté : rien ne change encore. Ajoute une charge acide.";
        kind2 = S0.pH < 7.35 ? "warn" : "ok";
      } else {
        var cause = [];
        if (a > 0) cause.push("métabolique (" + ceFmt(a, 1) + " mmol/L de HCO₃⁻ consommés)");
        if (S0.P > 45) cause.push("respiratoire (CO₂ retenu par hypoventilation)");
        if (S0.P < 35 && diag === "alcalose") cause.push("respiratoire (CO₂ chassé par hyperventilation)");
        if (diag === "normal") txt += a > 0 ? (S0.P < 39.5 ? "pH normal : la baisse de HCO₃⁻ est compensée par une pCO₂ plus basse." : "pH encore normal : la baisse de HCO₃⁻ est faible.") : "Valeurs normales : le rapport HCO₃⁻/CO₂ vaut 20.";
        else if (diag === "alcalose" && a > 0) txt += "Alcalose respiratoire (CO₂ chassé par hyperventilation), malgré une acidose métabolique (" + ceFmt(a, 1) + " mmol/L de HCO₃⁻ consommés).";
        else txt += (diag === "acidose" ? "Acidose " : "Alcalose ") + cause.join(" et ") + "." + (a > 0 && S0.P < 39.5 ? " L'hyperventilation compense en partie (pCO₂ " + ceFmt(S0.P, 1) + " mmHg)." : "");
        kind2 = diag === "normal" ? "ok" : "warn";
      }
      nt.set(txt, kind2);
    });
  }
});

/* =====================================================================
   3. Une goutte d'eau sur le fer : la pile de corrosion (c08)
   ===================================================================== */
var CG_F = 96485, CG_EO2 = 1.229 - 0.0592 * 7 + 0.0592 / 4 * Math.log10(0.21);   /* O₂/OH⁻ à pH 7, air (0,21 bar) */
var CG_EH2 = -0.0592 * 7;                                                         /* H₂O/H₂ à pH 7, 1 bar */
var CG_MET = {Fe:{E:-0.44, M:55.85, nom:"fer", eq:"Fe → Fe²⁺ + 2 e⁻", ion:"Fe²⁺", col:"#8ba0b6"}, Zn:{E:-0.76, M:65.38, nom:"zinc", eq:"Zn → Zn²⁺ + 2 e⁻", ion:"Zn²⁺", col:"#a9b8c8"}, Mg:{E:-2.37, M:24.31, nom:"magnésium", eq:"Mg → Mg²⁺ + 2 e⁻", ion:"Mg²⁺", col:"#d5d9de"}};
var CG_RB = 2.4, CG_HD = 1.65, CG_RS = (CG_RB * CG_RB + CG_HD * CG_HD) / (2 * CG_HD), CG_XM = -1.35;
function cgProf(dx){ var v = CG_RS * CG_RS - dx * dx; return v > 0 ? Math.sqrt(v) - (CG_RS - CG_HD) : 0; }
/* masse dissoute par 1 mA pendant 24 h : m = I·t·M / (n·F) */
function cgMass(met){ return 1e-3 * 86400 * CG_MET[met].M / (2 * CG_F) * 1000; }
/* configuration de la pile selon la surface, la position de la goutte, l'O₂ */
function cgCfg(mode, xd, o2){
  var R = CG_RB, cov = function(x0, m){ return Math.abs(xd - x0) < R - (m || 0.3); };
  var c = {met:"Fe", ax:[xd], cx:[xd - 0.85 * R, xd + 0.85 * R], meet:[xd - 0.55 * R, xd + 0.55 * R], prod:"rust", rate:1, active:true, key:"nu"};
  if (mode === "peinture"){ if (cov(0)){ c.ax = [0]; c.cx = [-0.18, 0.18]; c.meet = [-0.3, 0.3]; c.rate = 0.35; c.key = "peint-raye"; } else { c.active = false; c.met = null; c.key = "peint"; } }
  if (mode === "etain"){ if (cov(0)){ c.ax = [0]; c.meet = [-0.4, 0.4]; c.rate = 2.4; c.key = "etain-raye"; } else { c.active = false; c.met = null; c.key = "etain"; } }
  if (mode === "zinc"){ c.met = "Zn"; c.prod = "white";
    if (cov(0)){ c.ax = [-0.5, 0.5]; c.cx = [0, xd - 0.85 * R, xd + 0.85 * R]; c.meet = [-0.3, 0.3]; c.key = "zinc-raye"; }
    else { c.rate = 0.3; c.key = "zinc"; } }
  if (mode === "mg"){ if (Math.abs(xd - CG_XM) < R + 0.25){ var axm = Math.max(xd - R + 0.3, Math.min(xd + R - 0.3, CG_XM)); c.met = "Mg"; c.ax = [axm]; c.prod = "white"; c.meet = [axm + (xd >= axm ? 0.55 : -0.55)]; c.rate = 1.4; c.key = "mg"; } else c.key = "mg-loin"; }
  c.Ec = o2 ? CG_EO2 : CG_EH2;
  if (!o2 && c.active) c.rate *= c.met === "Mg" ? 0.5 : c.met === "Zn" ? 0.08 : 0.02;
  return c;
}

/* <v8 ch-corrosion-goutte> */
(function(){
var D = SFA.LX8;
/* refonte vague 11 (01/01/2027), style maquette : une tôle épaisse et sa goutte coupées en deux ; on voit l'anneau de rouille pousser en volume, la tôle se glisse sous la goutte, l'axe des potentiels est dans la carte */
var TXM = {peinture: "peinture", etain: "étain", zinc: "zinc"}, CCO = {peinture: "#3f7fc4", etain: "#dfe5ec", zinc: "#8fb4d6"}, IONC = {Fe: "#3f8a4a", Zn: "#6f7f96", Mg: "#8a7fb0"}, BR = ["#8a3f16", "#a8521c", "#6f3212", "#b9652a"];
var BLA = "#1a5fa8", ROC = "#b93226", ROU = "#a04a14", VEZ = "#0f7a5c";
SFA.sim({
  id: "ch-corrosion-goutte", ch: "c08", tag: "Corrosion",
  titre: "Une goutte d'eau sur le fer : la pile de corrosion",
  resume: "Une goutte d'eau et sa tôle d'acier coupées en deux, à tourner dans tous les sens : au centre le fer se dissout (anode), au bord le dioxygène est réduit (cathode), et un anneau de rouille pousse entre les deux. Ajoute du sel, chasse l'O₂, raye un étamage ou une tôle galvanisée, pose une anode de magnésium.",
  but: "Glisse dans le vide pour tourner la maquette. Change la surface : sur une tôle peinte, étamée ou galvanisée, glisse la tôle sous la goutte pour amener la rayure sous l'eau, puis compare. L'axe des potentiels, en bas, te dit quel métal cède ses électrons. Ajoute du sel ou chasse l'O₂ et regarde la vitesse changer.",
  aRetenir: "La corrosion du fer est une pile en court-circuit. Anode (là où l'O₂ manque, au centre de la goutte) : Fe → Fe²⁺ + 2 e⁻. Cathode (au bord, là où l'eau est mince et riche en O₂) : O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻. Les électrons passent dans le métal, les ions dans l'eau ; Fe²⁺ et OH⁻ se rencontrent et, avec l'O₂, forment la rouille (Fe₂O₃·nH₂O) en anneau. À pH 7, à l'air, E(O₂/OH⁻) ≈ +0,80 V et E°(Fe²⁺/Fe) = −0,44 V : f.é.m. théorique de la pile : 1,24 V. Un métal plus réducteur que le fer (zinc, magnésium) s'oxyde à sa place et le protège ; un métal plus noble (étain) l'accélère s'il est rayé.",
  piege: "La rouille ne se forme pas là où le fer se dissout, mais entre l'anode et la cathode, là où Fe²⁺ rencontre OH⁻. Le sel ne participe pas à la réaction : il rend l'eau conductrice et accélère la pile. Une boîte de conserve étamée rayée rouille plus vite qu'une tôle nue (petite anode de fer, grande cathode d'étain), tandis qu'une tôle galvanisée rayée ne rouille pas : le zinc se sacrifie. Les potentiels de l'anode sont des E° (ions à 1 mol/L) : un ordre de grandeur.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), Q = D.Q, orb = Q.orbite(c), tick = D.clock(), G = {}, TF = 28.6, uu = D.u, E = 0.95, L = 2.8, B = 2.62, R = CG_RB;
    var st = {T: 0, m: "nu", xd: 0, sel: false, o2: true, pr: 0, drag: false, an: 1, ca: 1, rv: true};
    var mS = k.select("Surface de la tôle", [["nu", "Acier nu"], ["peinture", "Acier peint, avec une rayure"], ["etain", "Acier étamé (étain), avec une rayure"], ["zinc", "Acier galvanisé (zinc), avec une rayure"], ["mg", "Acier nu + anode sacrificielle en magnésium"]], "nu", function(v){ stop(); st.m = v; st.pr = 0; borne(); });
    var sT = k.toggle("Eau salée (NaCl)", false, function(v){ stop(); st.sel = v; st.pr = 0; }), oT = k.toggle("Eau sans O₂ (désaérée)", false, function(v){ stop(); st.o2 = !v; st.pr = 0; });
    k.button("Recommencer", function(){ stop(); st.pr = 0; }, true);
    var demo = D.demo(k, function(){ orb.remet(); drive(0); }), ro = k.readouts(["Anode : oxydation", "Cathode : réduction", "f.é.m. théorique de la pile de corrosion", "Métal perdu pour 1 mA pendant 24 h"]), nt = D.note(k);
    function borne(){ st.xd = D.clamp(st.xd, st.m === "mg" ? -2.1 : -2.25, st.m === "mg" ? 1.4 : 2.25); } function maj(){ mS.set(st.m); sT.set(st.sel); oT.set(!st.o2); }
    function stop(){ if (demo.on){ demo.stop(); st.an = st.ca = 1; st.rv = true; maj(); } }
    /* ---- démo : tout l'état se déduit de t ---- */
    function drive(t){ var m = st.m; st.xd = 0; st.o2 = true; st.sel = false; st.m = t < 15 ? "nu" : t < 19.2 ? "etain" : t < 23.6 ? "zinc" : "nu"; st.an = uu(t, 3.2, 3.8); st.ca = uu(t, 6.6, 7.2); st.rv = t >= 10.4;
      st.pr = t < 15 ? 0.08 * uu(t, 3.4, 6.4) + 0.92 * uu(t, 10.4, 13.6) : t < 19.2 ? 0.1 + 0.9 * uu(t, 15.2, 17.2) : t < 23.6 ? 0.1 + 0.9 * uu(t, 19.5, 21.6) : 1; if (m !== st.m) maj(); }
    function v2(v){ return (v > 0 ? "+" : "") + D.fx(v, 2); }
    function titre(cf){ var t = demo.t, q = cf.met ? CG_MET[cf.met] : null, f = q ? D.fx(cf.Ec - q.E, 2) + " V" : "", z;
      if (demo.on){ if (t < 3.2) return [[["Où la rouille se forme-t-elle ?"]]]; if (t < 6.6) return [[["Au centre, "], ["le fer se dissout", BLA]]]; if (t < 10.4) return [[["Au bord, "], ["O₂ prend les électrons", ROC]]]; if (t < 15) return [[["La rouille "], ["pousse en anneau", ROU, uu(t, 11.4, 11.8)]]];
        if (t < 19.2) return [[["Étain rayé : "], ["le fer se troue", ROC, uu(t, 16.3, 16.7)]], "comme une boîte de conserve abîmée"]; if (t < 23.6) return [[["Zinc rayé : "], ["le fer est protégé", VEZ, uu(t, 20.6, 21)]], "c'est le zinc qui se dissout"]; return [[["Rouille : "], ["entre centre et bord", ROU]], ["là où le fer dissous rencontre les ions OH⁻", "où Fe²⁺ rencontre OH⁻"]]; }
      if (!cf.active) return [[[st.m === "peinture" ? "Peinture intacte : " : "Étain intact : "], ["rien", VEZ]], ["glisse la tôle : amène la rayure sous l'eau", "amène la rayure sous l'eau"]];
      if (!st.o2) return [[["Sans O₂ : "], cf.met === "Mg" ? ["Mg se dissout encore", ROU] : ["presque rien", VEZ]], ["f.é.m. " + f + " : H₂O remplace O₂, très lentement", "f.é.m. " + f]];
      var sa = st.sel ? " ; le sel accélère" : ""; z = {"nu": ["Anneau de rouille", "entre le centre et le bord" + sa, ROU], "mg-loin": ["Trop loin du magnésium", "la goutte ne le touche pas : le fer rouille", ROC], "peint-raye": ["Rayure : le fer rouille", "la peinture ne protège plus à cet endroit" + sa, ROU], "etain-raye": ["Étain rayé : le fer se troue", "petite anode de fer, grande cathode d'étain" + sa, ROC], "zinc-raye": ["Zinc rayé : pas de rouille", "le zinc s'oxyde à la place du fer" + sa, VEZ], "zinc": ["Le zinc s'oxyde, pas le fer", "sans rayure, c'est lent" + sa, VEZ], "mg": ["Mg se dissout, pas le fer", "le magnésium se sacrifie" + sa, VEZ]}[cf.key]; return [[[z[0], z[2]]], [z[1], z[1].split(" ; ")[0]]]; }
    /* titre centré, une ou deux couleurs ; un morceau peut n'apparaître qu'au bon moment (sa place est gardée) */
    function tete(ctx, W, P, small){ var n = D.dk(ctx), s = W < 420 ? 25 : 29, tw, x; function F(z, w){ return w + " " + z + "px Mulish, system-ui, sans-serif"; } D.raw(ctx, function(){ ctx.save(); ctx.textBaseline = "middle"; ctx.textAlign = "left"; do { ctx.font = F(s, 900); tw = P.reduce(function(a, p){ return a + ctx.measureText(p[0]).width; }, 0); s -= 0.5; } while (tw > W - 32 && s > 15); x = (W - tw) / 2; P.forEach(function(p){ ctx.save(); ctx.globalAlpha *= p[2] == null ? 1 : p[2]; ctx.fillStyle = n ? (p[1] ? D.nt(ctx, p[1]) : "#ffffff") : p[1] || "#10305c"; if (p[2] !== 0) ctx.fillText(p[0], x, small ? 32 : 40); ctx.restore(); x += ctx.measureText(p[0]).width; });
        if (small){ var M = [].concat(small), ss = W < 420 ? 15 : 16.5, t; ctx.font = F(ss, 700); t = M.filter(function(q){ return ctx.measureText(q).width <= W - 32; })[0] || M[M.length - 1]; while (ss > 12.2 && (ctx.font = F(ss, 700), ctx.measureText(t).width > W - 32)) ss -= 0.25; ctx.textAlign = "center"; ctx.fillStyle = n ? "#b9cdea" : "#2c5d96"; ctx.fillText(t, W / 2, 60); } ctx.restore(); }); }
    /* ---- gestes : la tôle se glisse par sa tranche, le reste tourne la maquette ---- */
    function surTole(p){ if (!G.Y || !G.gl) return false; var a = G.Y.inv(p.x, p.y, 0), i0 = G.Y.I(0, 0, E), ux = G.Y.I(1, 0, E)[0] - i0[0], x = (p.x - i0[0]) / ux, h = G.Y.I(x, 0, E)[1], b = G.Y.I(x, 0, 0)[1]; return Math.abs(x) < L && p.y > h + 1 && p.y < b + 14 || Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 24; }
    c.pointer(function(type, z){ var p = V.pt(z), s = surTole(p); if (orb.geste(type, p, s || p.y > 404)) return; if (type === "move"){ c.cv.style.cursor = s ? "ew-resize" : p.y < 404 ? "grab" : "default"; return; }
      if (type === "down" && s){ stop(); st.drag = true; st.px = p.x; } if (type === "drag" && st.drag){ st.xd -= (p.x - st.px) / G.ux; st.px = p.x; borne(); var k2 = cgCfg(st.m, st.xd, st.o2).key; if (k2 !== st.key){ st.key = k2; st.pr = 0; } } if (type === "up") st.drag = false; k.redraw(); });
    function hs(i, s){ var v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); }
    function bille(ctx, x, y, r, col, t, al){ if (r <= 0.3 || al != null && al <= 0.02) return; ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.08, [[0, D.shade(col, 0.5)], [0.45, col], [1, D.shade(col, -0.35)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.8; ctx.stroke(); if (t) D.T(ctx, t, x, y + 0.4, {s: Math.max(9.5, r * 1.1), w: 800, c: "#ffffff"}); ctx.restore(); }
    function o2b(ctx, x, y, r, al){ bille(ctx, x - r * 0.62, y, r * 0.86, "#d63a2f", null, al); bille(ctx, x + r * 0.62, y, r * 0.86, "#d63a2f", null, al); }
    function elec(ctx, x, y, r, al){ ctx.save(); if (al != null) ctx.globalAlpha *= al; D.disc(ctx, x, y, r + 3.5, "rgba(255,216,74,.4)"); D.disc(ctx, x, y, r, "#f2b61f"); ctx.strokeStyle = "#8a5b00"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); D.line(ctx, [[x - r * 0.5, y], [x + r * 0.5, y]], "#3b2700", 1.7); ctx.restore(); }
    function trace(ctx, P, f){ ctx.beginPath(); P.forEach(function(q, i){ ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); if (f !== 0) ctx.closePath(); }

    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 440, dk = D.dk(ctx), cf = cgCfg(st.m, st.xd, st.o2), h = titre(cf), i, j, pr = st.pr, xd = st.xd, spd = cf.active ? D.clamp(cf.rate * (st.sel ? 2 : 1), 0.02, 2.4) : 0, lent = spd < 0.06; st.key = cf.key;
      Q.fond(ctx, W, H);
      L = st.m === "mg" ? 3.2 : 2.8; var s, ov = {a: D.clamp(orb.a - 0.25, -0.7, 0.7), e: orb.e}, m = 0.12, bx = [-L - m, L + m], co = []; bx.forEach(function(a){ [-B - m, m].forEach(function(b){ co.push([a, b, -0.3], [a, b, E]); }); }); co.push([0, 0, E + CG_HD + 0.1]);
      var V0 = Q.vue(1, 0, 0, dk, {a: -0.25, e: 0}), e0 = [9, -9, 9, -9]; co.forEach(function(q){ var z = V0.I(q[0], q[1], q[2]); e0 = [Math.min(e0[0], z[0]), Math.max(e0[1], z[0]), Math.min(e0[2], z[1]), Math.max(e0[3], z[1])]; }); s = Math.min((W - 14) / (e0[1] - e0[0]), 312 / (e0[3] - e0[2])); var Y = G.Y = Q.cadre(s, W / 2 - (e0[0] + e0[1]) / 2 * s, (mob ? 246 : 242) - (e0[2] + e0[3]) / 2 * s, dk, ov, co, W, 84, 402), P = function(x, b, z){ return Y.I(x, b, E + z); }, ct = {peinture: 0.11, etain: 0.1, zinc: 0.13}[st.m] || 0; s = Y.S; G.ux = Y.I(1, 0, 0)[0] - Y.I(0, 0, 0)[0]; G.gl = ct > 0 || st.m === "mg"; G.h = P(L - 0.5, 0, -0.52);
      var sx = -xd, gap = 0.2, zg = cf.key === "zinc-raye" ? gap + 0.6 * pr : gap, eau = dk ? ["#3d78b4", "#1f4a7c"] : ["#bfe2f8", "#6fb0e2"], ring = cf.key === "nu" || cf.key === "mg-loin", ray = /raye/.test(cf.key), rb = D.clamp(s * 0.165, 7.5, 10.5), bl = cf.prod === "white";
      Q.scene(ctx, function(){
        /* ---- socle, tôle, revêtement ---- */
        Y.socle(ctx, -L - m, L + m, -B - m, m, {sol: dk ? "#24405f" : "#e9f0f7", ep: 0.16});
        Y.boite(ctx, -L, -B, 0, 2 * L, B, E, dk ? ["#5d6c80", "#48576b", "#364457"] : ["#b9c4cf", "#8a97a6", "#6b7887"]);
        ctx.save(); ctx.strokeStyle = dk ? "rgba(255,255,255,.07)" : "rgba(255,255,255,.34)"; ctx.lineWidth = 1; for (i = 0; i < Math.round(5 * L); i++){ var gx = -L + (((i * 0.4 - xd) % (2 * L)) + 2 * L) % (2 * L), g0 = P(gx, -B, 0), g1 = P(gx, 0, 0); trace(ctx, [g0, g1], 0); ctx.stroke(); } ctx.restore();
        if (ct){ var cc = CCO[st.m], cK = dk ? [D.shade(cc, -0.28), D.shade(cc, -0.42), D.shade(cc, -0.52)] : [D.shade(cc, 0.18), D.shade(cc, -0.12), D.shade(cc, -0.3)]; [[-L, Math.min(L, sx - zg)], [Math.max(-L, sx + zg), L]].forEach(function(z){ if (z[1] - z[0] > 0.01) Y.boite(ctx, z[0], -B, E, z[1] - z[0], B, ct, cK); });
          if (Math.abs(sx) < L){ var za = Math.max(-L, sx - zg), zb = Math.min(L, sx + zg); Y.poly(ctx, [[za, -B, E + 0.005], [zb, -B, E + 0.005], [zb, 0, E + 0.005], [za, 0, E + 0.005]], dk ? "#39475a" : "#77838f"); } }
        /* ---- magnésium ---- */
        var mg = st.m === "mg", sh = mg ? 1 - 0.32 * (cf.met === "Mg" ? pr : 0) : 1, mx = CG_XM - xd; if (mg) Y.boite(ctx, mx - 0.46 * sh, -1.25 * sh, E, 0.92 * sh, 1.25 * sh, 0.78 * sh, dk ? ["#c9d0d8", "#a5aeb9", "#87919d"] : ["#f3f5f8", "#cdd4dc", "#aab3bf"]);
        /* ---- dans le métal : piqûre (creux en volume, coupé en façade) ---- */
        if (cf.active && cf.met === "Fe") cf.ax.forEach(function(xa0){ var xa = xa0 - xd, wd = ring ? 0.72 * (0.55 + 0.45 * Math.min(1, pr * 2.5)) : 0.2, dp = (ring ? 0.12 + 0.32 * pr : (0.1 + 0.34 * pr) * (cf.key === "etain-raye" ? 1.6 : 1)) * st.an, F = [], K = [], bm = Math.sqrt(Math.max(0, R * R - xa * xa)) * 0.96; if (st.an < 0.02) return; for (i = 0; i <= 20; i++){ var v = i / 20; F.push(P(xa + wd - 2 * wd * v, 0, -dp * Math.pow(Math.sin(Math.PI * v), 0.8) * (0.94 + 0.06 * Math.sin(v * 21)))); }
          if (ring) for (i = 0; i <= 20; i++){ var th = Math.PI + Math.PI * i / 20; K.push(P(xa + wd * Math.cos(th), 0.8 * wd * Math.sin(th), 0)); } else K = [P(xa - wd, 0, 0), P(xa - wd, -bm, 0), P(xa + wd, -bm, 0), P(xa + wd, 0, 0)];
          var q0 = P(xa, 0, 0.1), q1 = P(xa, 0, -dp); ctx.fillStyle = D.lin(ctx, 0, q0[1] - 12, 0, q1[1], dk ? [[0, "#182231"], [1, "#2c5688"]] : [[0, "#46525f"], [1, "#7fa9cc"]]); trace(ctx, K.concat(F)); ctx.fill(); ctx.strokeStyle = dk ? "#0f1b2d" : "#35414e"; ctx.lineWidth = 1.6; trace(ctx, F, 0); ctx.stroke(); });
        /* ---- dépôts : rouille ou hydroxyde blanc, en volume, du fond vers l'avant ---- */
        var AM = []; if (cf.active && pr > 0.02 && st.ca > 0.5){ if (ring) for (i = 0; i < 88; i++){ var t2 = Math.PI + Math.PI * (i + 0.5) / 88, r2 = R * (0.43 + 0.25 * hs(i, 3)); AM.push([r2 * Math.cos(t2), r2 * Math.sin(t2), 0.05 + 0.16 * hs(i, 7), i]); } else cf.meet.forEach(function(x0, im){ var xm = x0 - xd, bm2 = ray ? Math.sqrt(Math.max(0, R * R - xm * xm)) * 0.92 : 1.15, n2 = ray ? 34 : 30; for (i = 0; i < n2; i++) AM.push([xm + (hs(i, im + 3) - 0.5) * (ray ? 0.34 : 0.5), -bm2 * (i + 0.3) / n2, 0.05 + 0.15 * hs(i, im + 9), i + im * 40]); }); }
        AM.sort(function(p, q){ return Y.prof(p[0], p[1]) - Y.prof(q[0], q[1]); }); function amas(L2){ L2.forEach(function(p){ var w = (p[3] * 0.618) % 1, ap = uu(pr, 0.06 + 0.74 * w, 0.2 + 0.74 * w); if (ap <= 0) return; var q = P(p[0], p[1], p[2] * ap + (ray ? ct : 0)); bille(ctx, q[0], q[1], s * 0.095 * (0.8 + 0.6 * hs(p[3], 5)) * ap, bl ? (p[3] % 2 ? "#f2f5f8" : "#dbe2ea") : BR[p[3] % 4]); }); }
        /* ---- goutte : calotte arrière, puis tranche coupée ---- */
        var hp = []; for (i = 0; i <= 10; i++) for (j = 0; j <= 18; j++){ var rh = R * Math.sin(i / 10 * 1.5708), t4 = Math.PI + Math.PI * j / 18, q4 = P(rh * Math.cos(t4), rh * Math.sin(t4), ct + cgProf(rh)); hp.push({x: q4[0], y: q4[1]}); } hp = ceHull(hp).map(function(q){ return [q.x, q.y]; });
        var top = P(0, 0, ct + CG_HD), bas = P(0, 0, ct); ctx.save(); ctx.globalAlpha *= 0.5; ctx.fillStyle = D.lin(ctx, 0, top[1] - s * 0.3, 0, bas[1], [[0, eau[0]], [1, eau[1]]]); trace(ctx, hp); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#8fb8e6" : "rgba(255,255,255,.95)"; ctx.lineWidth = 2; trace(ctx, hp); ctx.stroke();
        var SE = []; for (i = 0; i <= 44; i++){ var x5 = -R + 2 * R * i / 44; SE.push(P(x5, 0, ct + cgProf(x5))); } ctx.save(); ctx.globalAlpha *= 0.62; ctx.fillStyle = D.lin(ctx, 0, top[1], 0, bas[1] + s * 0.6, [[0, eau[0]], [1, eau[1]]]); trace(ctx, SE); ctx.fill(); ctx.restore();
        if (ring && pr > 0.1 && st.ca > 0.5){ var O2 = [], I2 = []; for (i = 0; i <= 26; i++){ var t3 = Math.PI + Math.PI * i / 26; O2.push(P(0.7 * R * Math.cos(t3), 0.7 * R * Math.sin(t3), 0.01)); I2.unshift(P(0.42 * R * Math.cos(t3), 0.42 * R * Math.sin(t3), 0.01)); } ctx.save(); ctx.globalAlpha *= 0.75 * Math.min(1, pr * 1.2); ctx.fillStyle = "#8f4317"; trace(ctx, O2.concat(I2)); ctx.fill(); ctx.restore(); }
        ctx.save(); ctx.globalAlpha *= 0.94; amas(AM.filter(function(p){ return p[1] < -0.3; })); ctx.restore();
        if (ct && Math.abs(sx) < R){ ctx.save(); ctx.globalAlpha *= 0.7; Y.poly(ctx, [[Math.max(-R, sx - zg), 0, E], [Math.min(R, sx + zg), 0, E], [Math.min(R, sx + zg), 0, E + ct], [Math.max(-R, sx - zg), 0, E + ct]], eau[1]); ctx.restore(); }
        if (st.o2){ ctx.save(); trace(ctx, SE); ctx.clip(); ctx.strokeStyle = dk ? "rgba(150,205,255,.22)" : "rgba(255,255,255,.38)"; ctx.lineWidth = s * 0.42; trace(ctx, SE, 0); ctx.stroke(); ctx.restore(); }
        ctx.strokeStyle = dk ? "#a9cdf2" : "#3f83c0"; ctx.lineWidth = 2; trace(ctx, SE, 0); ctx.stroke();
        var HL = []; for (i = 0; i <= 12; i++){ var t6 = Math.PI * (1.60 + 0.24 * i / 12), r6 = R * 0.74; HL.push(P(r6 * Math.cos(t6), r6 * Math.sin(t6), ct + cgProf(r6) - 0.02)); } ctx.save(); ctx.strokeStyle = dk ? "rgba(255,255,255,.45)" : "#ffffff"; ctx.lineWidth = 5; ctx.lineCap = "round"; trace(ctx, HL, 0); ctx.stroke(); ctx.restore();
        if (mg){ var f0 = 0.46 * sh, fh = 0.78 * sh; Y.poly(ctx, [[mx - f0, 0, E], [mx + f0, 0, E], [mx + f0, 0, E + fh], [mx - f0, 0, E + fh]], dk ? "#a5aeb9" : "#dfe4ea"); var qm = P(mx, 0, fh / 2); D.T(ctx, "Mg", qm[0], qm[1], {s: 15, w: 800, c: "#13233a"}); }
        amas(AM.filter(function(p){ return p[1] >= -0.3; }));
        /* ---- ions, O₂ et électrons dans la tranche ---- */
        var per = 2.9 / Math.max(0.35, spd), near = function(x, far){ return cf.meet.reduce(function(a, b){ return (Math.abs(b - x) < Math.abs(a - x)) !== !!far ? b : a; }); };
        if (st.sel) for (i = 0; i < 10; i++){ var x7 = -R * 0.8 + R * 1.6 * (i + 0.5) / 10, h7 = cgProf(x7) - 0.4; if (h7 < 0.25) continue; var q7 = P(x7, 0, ct + 0.25 + h7 * (0.35 + 0.55 * hs(i, 21))); bille(ctx, q7[0] + Math.sin(st.T * 0.9 + i) * 4, q7[1] + Math.cos(st.T * 0.8 + i * 2) * 3, rb * 0.8, i % 2 ? "#7bb35c" : "#a98bd6", i % 2 ? "−" : "+", 0.9); }
        if (cf.active && !lent){
          cf.ax.forEach(function(xa){ cf.cx.forEach(function(xc, jc){ var L8 = Math.abs(xc - xa), nn = L8 < 1 ? 1 : cf.key === "zinc-raye" ? 2 : 3; if (L8 < 0.05 || cf.key === "zinc-raye" && xa * xc < 0) return; for (i = 0; i < nn; i++){ var ph = (st.T / per * 1.1 + i / nn + jc * 0.17) % 1, q = P(D.lerp(xa, xc, ph) - xd, 0, -0.26 - 0.03 * Math.sin(ph * 9) - (ring ? 0.3 * Math.max(0, 1 - ph * L8 / 0.8) * pr : 0)); elec(ctx, q[0], q[1], rb * 0.66, st.an * Math.min(1, ph * 6, (1 - ph) * 6)); } }); });
          var ni = ray ? 2 : cf.met === "Mg" ? 3 : 4; cf.ax.forEach(function(xa, ia){ for (i = 0; i < ni; i++){ var ph = (st.T / per + i / ni + ia * 0.27) % 1, mt = near(xa, i % 2 && cf.meet.length > 1 && cf.ax.length < 2), q = P(D.lerp(xa + (i - (ni - 1) / 2) * (cf.met === "Mg" ? 0.24 : 0.12), mt, D.ease(ph)) - xd, 0, (cf.met === "Fe" ? 0 : cf.met === "Mg" ? 0.5 * (1 - ph) : ct) + 0.16 + Math.sin(Math.PI * Math.min(1, ph * 1.05)) * 0.55); bille(ctx, q[0], q[1], rb, IONC[cf.met], "2+", st.an * Math.min(1, ph * 7, (1 - ph) * 7)); } });
        }
        if (cf.active && !lent) cf.cx.forEach(function(xc, jc){ if (cf.key === "peint-raye" && jc) return; for (i = 0; i < 2; i++){ var ph = (st.T / per * 0.8 + i / 2 + jc * 0.21) % 1, xr = xc - xd, sg = Math.abs(xr) < 0.2 ? (i ? 1 : -1) : xr > 0 ? 1 : -1; if (ray && Math.abs(xr) < 1) sg = jc % 2 ? 1 : -1;
            if (st.o2 && ph < 0.5){ var v = ph / 0.5, y1 = Math.max(0.2, cgProf(xr)) + 0.75, q = P(xr + sg * (1 - v) * 0.55, 0, ct + D.lerp(y1, 0.16, v)); o2b(ctx, q[0], q[1], rb * 0.9, Math.min(1, v * 6, demo.on && st.ca < 1 ? (1 - v) * 4 : 9)); }
            else { var w = (ph - 0.5) / 0.5; if (w < 0) continue; var x9 = D.lerp(xr, near(xc) - xd, w); [-0.5, 0.5].forEach(function(o){ var q = P(x9 + o * 0.3, 0, ct + 0.15 + Math.sin(Math.PI * w) * 0.22 + (o > 0 ? 0.05 : 0)); bille(ctx, q[0], q[1], rb * 0.82, "#1f93b5", "−", st.ca * Math.min(1, w * 6, (1 - w) * 5)); }); } } });
        /* mot « acier » écrit sur la tranche */
        Y.plan(ctx, [1.12, 0, 0.3], [1, 0, 0], [0, 0, -1], function(x){ x.scale(0.01, 0.01); x.font = "800 30px Mulish, system-ui, sans-serif"; x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "rgba(255,255,255,.92)"; x.fillText("acier", 0, 0); });
        /* poignée de la tôle */
        if (G.gl){ var z9 = G.h; if (!demo.on && !st.drag) D.appel(ctx, z9[0], z9[1], 14, "#ffffff", st.T); D.disc(ctx, z9[0], z9[1], 13, "#ffffff"); ctx.strokeStyle = BLA; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(z9[0], z9[1], 13, 0, 6.2832); ctx.stroke(); D.arrow(ctx, z9[0], z9[1], z9[0] - 9, z9[1] - 3, BLA, 2.2, 6); D.arrow(ctx, z9[0], z9[1], z9[0] + 9, z9[1] + 3, BLA, 2.2, 6); }
      });
      /* ---- étiquettes : droites, sous la tranche et au-dessus de la goutte ---- */
      if (cf.active){ var xa9 = (ray && cf.met === "Zn" ? cf.ax[1] : cf.ax[0]) - xd, pa = P(xa9, 0, cf.met === "Zn" ? ct * 0.5 : cf.met === "Mg" ? 0.12 : -0.42), ba = Y.I(xa9, 0, 0), xk = cf.met === "Mg" ? Math.min(xa9 + 2.3, 1.1) : cf.cx[0] - xd, pk = P(xk, 0, -0.18), bk = Y.I(xk, 0, 0), gr = mob ? 14 : 15;
        ctx.save(); ctx.globalAlpha *= st.an; var ta = [D.clamp(ba[0] + (cf.key === "zinc-raye" ? 34 : 8), 50, W - 60), Math.min(ba[1] + s * 0.36 + 16, 388)]; if (st.an > 0.02) Q.tag(ctx, ta[0], ta[1], [["anode", BLA, gr]], pa[0], pa[1], W); ctx.restore();
        ctx.save(); ctx.globalAlpha *= st.ca; if (st.ca > 0.02 && cf.key !== "peint-raye"){ var tk = [D.clamp(bk[0] - (cf.key === "zinc-raye" ? 58 : 4), 50, W - 60), Math.min(bk[1] + s * 0.36 + 16, 388)]; Q.tag(ctx, tk[0], tk[1], [["cathode", ROC, gr]], pk[0], pk[1], W); } ctx.restore();
        if (pr > 0.35 && !lent && st.ca >= 1){ var xr9 = cf.meet[cf.meet.length - 1] - xd, pd = P(xr9, ring ? -0.5 : -0.35, 0.2), tr = P(ring ? 2.0 : D.clamp(xr9 + 1.3, -1, 2.0), -0.9, CG_HD + 0.25); ctx.save(); ctx.globalAlpha *= uu(pr, 0.35, 0.5); Q.tag(ctx, Math.min(tr[0], W - 60), Math.max(tr[1], 150), [[bl ? (cf.met === "Mg" ? "Mg(OH)₂" : "Zn(OH)₂") : "rouille", bl ? "#475569" : ROU, mob ? 15 : 16.5]], pd[0], pd[1], W); ctx.restore(); } }
      if (ct){ var pc = P(-L + 0.35, -B * 0.72, ct), tc = P(-L + 0.9, -B - 0.1, ct + 0.6); Q.tag(ctx, D.clamp(tc[0] - 10, 44, W - 195), Math.max(96, tc[1]), [[TXM[st.m], null, 14]], pc[0], pc[1], W); }
      /* ---- légende des particules, en haut à droite ---- */
      D.raw(ctx, function(){ var LG = [["O₂", "o"], ["OH⁻", "h"], ["e⁻", "e"]], x = W - 16, y = 97; if (cf.met) LG.push([CG_MET[cf.met].ion, "m"]); LG.forEach(function(q, n){ if (n === 2){ x = W - 16; y += 23; } x -= D.T(ctx, q[0], x, y, {s: 14, w: 800, a: "right", c: dk ? "#eef3fa" : "#10305c"}) + 11; if (q[1] === "e") elec(ctx, x, y, 5.4); else if (q[1] === "o") o2b(ctx, x - 2, y, 6.2); else bille(ctx, x, y, 7, q[1] === "h" ? "#1f93b5" : IONC[cf.met]); x -= 20; }); });
      if (!SFA.studio) orb.conseil(ctx, W - 98, 390, st.T);
      /* ---- carte : les deux demi-équations et l'axe des potentiels ---- */
      var y0 = 410, INK = D.INK; Q.carte(ctx, 10, y0, W - 20, 202);
      if (cf.active){ if (st.an < 1){ ctx.save(); ctx.globalAlpha = 1 - st.an; D.T(ctx, "au centre : ?", 24, y0 + 21, {s: mob ? 14.5 : 16.5, w: 800, c: D.MUT, a: "left"}); ctx.restore(); } if (st.ca < 1){ ctx.save(); ctx.globalAlpha = 1 - st.ca; D.T(ctx, "au bord : ?", 24, y0 + 44, {s: mob ? 14.5 : 16.5, w: 800, c: D.MUT, a: "left"}); ctx.restore(); } ctx.save(); ctx.globalAlpha = st.an; D.fit(ctx, ["anode : " + CG_MET[cf.met].eq], 24, y0 + 21, W - 48, {s: mob ? 14.5 : 16.5, w: 800, c: BLA, a: "left"}); ctx.restore(); ctx.save(); ctx.globalAlpha = st.ca; D.fit(ctx, ["cathode : " + (st.o2 ? "O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻" : "2 H₂O + 2 e⁻ → H₂ + 2 OH⁻")], 24, y0 + 44, W - 48, {s: mob ? 14.5 : 16.5, w: 800, c: ROC, a: "left"}); ctx.restore(); } else D.fit(ctx, [st.m === "peinture" ? "l'eau ne touche pas le fer : pas de pile" : "l'eau ne touche que l'étain : pas de pile"], 24, y0 + 32, W - 48, {s: 15, w: 800, c: D.MUT, a: "left"});
      D.fit(ctx, ["potentiel (V) : le plus bas cède ses électrons", "potentiel (V) : le plus bas s'oxyde"], 24, y0 + 69, W - 48, {s: 14, w: 700, a: "left", c: D.MUT});
      var mgm = st.m === "mg", vA = mgm ? -2.75 : -1.05, vB = 1.05, a0 = 32, b0 = W - 32, Z = function(v){ return D.lerp(a0, b0, (v - vA) / (vB - vA)); }, ya = y0 + 128, ax = dk ? "#8a97aa" : "#8a9bb2";
      D.raw(ctx, function(){ D.arrow(ctx, a0 - 8, ya, b0 + 12, ya, ax, 2.4, 9); for (i = Math.ceil(vA / 0.5); i * 0.5 <= vB; i++) D.line(ctx, [[Z(i * 0.5), ya - 4], [Z(i * 0.5), ya + 4]], ax, 1.4); });
      var M = [["Fe", -0.44, 1]]; if (st.m === "zinc") M.push(["Zn", -0.76, -1]); if (st.m === "etain") M.push(["Sn", -0.14, -1]); if (mgm) M.push(["Mg", -2.37, -1]); var eA = cf.met ? CG_MET[cf.met].E : null;
      if (cf.met && st.rv){ var za1 = Z(eA), zb1 = Z(cf.Ec); D.line(ctx, [[za1, ya], [zb1, ya]], D.rgba(D.nt(ctx, D.ORANGE), 0.45), 8); D.raw(ctx, function(){ if (zb1 - za1 > 40 && !lent) for (i = 0; i < 3; i++) elec(ctx, D.lerp(za1, zb1, (st.T * 0.35 * Math.min(1.6, spd) + i / 3) % 1), ya, 5.4); });
        var yb = ya + 56, tf = "f.é.m. " + D.fx(cf.Ec - eA, 2) + " V", wf = D.tw(ctx, tf, 16, 800), xm = (za1 + zb1) / 2; if (zb1 - za1 > wf + 50){ D.arrow(ctx, xm - wf / 2 - 8, yb, za1, yb, D.OTX, 2.4, 9); D.arrow(ctx, xm + wf / 2 + 8, yb, zb1, yb, D.OTX, 2.4, 9); D.T(ctx, tf, xm, yb, {s: 16, w: 800, c: D.OTX}); } else { D.arrow(ctx, za1, yb, zb1, yb, D.OTX, 2.4, 7); if (zb1 + 14 + wf > W - 24) D.T(ctx, tf, za1 - 8, yb, {s: 16, w: 800, c: D.OTX, a: "right"}); else D.T(ctx, tf, zb1 + 10, yb, {s: 16, w: 800, c: D.OTX, a: "left"}); } }
      M.forEach(function(q){ var on = cf.met === q[0] && st.an > 0.5, x = Z(q[1]), cq = on ? BLA : INK; ctx.save(); var sn = q[0] === "Sn" && !st.o2, za2 = sn ? "left" : "center", dx2 = sn ? -5 : 0; D.dot(ctx, x, ya, cq, 7); D.T(ctx, q[0], x + dx2, ya + q[2] * (q[2] > 0 ? 19 : 36), {s: 16, w: 800, c: cq, a: za2}); D.T(ctx, v2(q[1]), x + dx2, ya + q[2] * (q[2] > 0 ? 36 : 19), {s: 14, w: 800, c: cq, a: za2}); ctx.restore(); });
      if (cf.active){ var xo = Z(cf.Ec), lo = st.o2 ? "O₂/OH⁻" : "H₂O/H₂", cO = st.ca > 0.5 ? ROC : INK; ctx.save(); D.dot(ctx, xo, ya, cO, 7); var sn2 = st.m === "etain" && !st.o2, xo2 = sn2 ? xo + 8 : xo, ao = sn2 ? "right" : "center"; D.T(ctx, lo, Math.min(xo2, W - 52), ya - 36, {s: 15, w: 800, c: cO, a: ao}); D.T(ctx, v2(cf.Ec), Math.min(xo2, W - 46), ya - 19, {s: 14, w: 800, c: cO, a: ao}); ctx.restore(); }
      tete(ctx, W, h[0], h[1]);
      V.end();
      /* ---- lectures ---- */
      if (!cf.active){ ro.set(0, "aucune"); ro.set(1, "aucune"); ro.set(2, "—"); ro.set(3, "rien ne se dissout"); nt(st.m === "peinture" ? "La goutte ne touche que de la peinture, un isolant étanche : l'eau n'atteint pas le fer et aucun courant ne peut circuler. Amène la goutte sur la rayure." : "La goutte ne touche que l'étain : il est plus noble que le fer (E° = −0,14 V) et se couvre d'une couche protectrice. Amène la goutte sur la rayure.", "ok"); return; }
      var q = CG_MET[cf.met], dE = cf.Ec - q.E, ms = cgMass(cf.met); ro.set(0, st.an >= 1 ? q.eq : "?"); ro.set(1, st.ca >= 1 ? st.o2 ? "O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻" : "2 H₂O + 2 e⁻ → H₂ + 2 OH⁻ (très lente)" : "?"); ro.set(2, st.rv ? D.fx(dE, 2) + " V" : "?"); ro.set(3, st.rv ? D.fx(ms, 1) + " mg de " + q.nom : "?");
      if (!st.rv){ nt("Le schéma est une coupe : l'eau est épaisse au centre, mince au bord. L'O₂ vient de l'air, il arrive donc surtout au bord."); return; }
      var ms2 = {"nu": "Au centre, l'eau est épaisse et l'O₂ y arrive mal : le fer s'y dissout. Au bord, l'eau est mince et riche en O₂ : c'est la cathode. La rouille naît entre les deux, là où Fe²⁺ rencontre OH⁻.", "mg-loin": "La goutte ne touche pas le magnésium : l'acier nu rouille comme d'habitude. Une anode sacrificielle doit baigner dans la même eau que la pièce à protéger.", "peint-raye": "Seul le fer de la rayure touche l'eau : il est à la fois anode et cathode. La rouille reste d'abord dans la rayure, puis elle peut progresser sous la peinture.", "etain-raye": "L'étain (−0,14 V) est plus noble que le fer : toute la surface étamée mouillée devient cathode et le fer de la rayure est la seule anode. Petite anode, grande cathode : la piqûre se creuse vite.", "zinc-raye": "Le zinc (−0,76 V) est plus réducteur que le fer : il s'oxyde autour de la rayure, le fer reçoit les électrons et devient cathode. Pas de rouille : le zinc se sacrifie.", "zinc": "Sans rayure, le zinc s'oxyde lentement lui-même sous la goutte (rouille blanche) et protège l'acier en dessous.", "mg": "Le magnésium (−2,37 V) s'oxyde à la place du fer : ses électrons rendent toute la tôle cathodique. Le bloc s'use et doit être remplacé ; l'acier ne rouille pas."}[cf.key];
      nt(ms2 + (st.sel ? " L'eau salée conduit beaucoup mieux (Na⁺ et Cl⁻) : la pile débite plus, mais sa f.é.m. ne change pas." : "") + (!st.o2 ? " Sans O₂, la seule cathode possible est la réduction de l'eau, très lente." : "") + " f.é.m. = " + v2(cf.Ec) + " − (" + D.fx(q.E, 2) + ") = " + D.fx(dE, 2) + " V. Masse : 10⁻³ × 86 400 × " + D.fx(q.M, 2) + " / (2 × 96 485) = " + D.fx(ms, 1) + " mg. Vitesses du dessin : valeurs d'exemple.", !st.o2 || cf.prod === "white" ? "ok" : "warn"); }

    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var cf = cgCfg(st.m, st.xd, st.o2); if (cf.active) st.pr = Math.min(1, st.pr + dt * Math.min(3, cf.rate * (st.sel ? 2.5 : 1)) * 0.2); } render(); }).play();
  }
});
})();
/* </v8 ch-corrosion-goutte> */

/* =====================================================================
   4. La règle du gamma, et quand le pH s'en mêle (c08)
   ===================================================================== */
/* couples : oxydant, réducteur, E° (V), électrons, H⁺ consommés ; demi-équations de réduction (réactifs → produits) */
var GA = {
  Zn:{ox:"Zn²⁺", red:"Zn", E0:-0.76, n:2, h:0, L:{"Zn²⁺":1}, R:{"Zn":1}},
  Fe:{ox:"Fe²⁺", red:"Fe", E0:-0.44, n:2, h:0, L:{"Fe²⁺":1}, R:{"Fe":1}},
  Pb:{ox:"Pb²⁺", red:"Pb", E0:-0.13, n:2, h:0, L:{"Pb²⁺":1}, R:{"Pb":1}},
  H:{ox:"H⁺", red:"H₂", E0:0, n:2, h:2, L:{"H⁺":2}, R:{"H₂":1}},
  Cu:{ox:"Cu²⁺", red:"Cu", E0:0.34, n:2, h:0, L:{"Cu²⁺":1}, R:{"Cu":1}},
  Fe3:{ox:"Fe³⁺", red:"Fe²⁺", E0:0.77, n:1, h:0, L:{"Fe³⁺":1}, R:{"Fe²⁺":1}},
  Ag:{ox:"Ag⁺", red:"Ag", E0:0.80, n:1, h:0, L:{"Ag⁺":1}, R:{"Ag":1}},
  O2:{ox:"O₂", red:"H₂O", E0:1.23, n:4, h:4, L:{"O₂":1, "H⁺":4}, R:{"H₂O":2}},
  Cl2:{ox:"Cl₂", red:"Cl⁻", E0:1.36, n:2, h:0, L:{"Cl₂":1}, R:{"Cl⁻":2}},
  Mn:{ox:"MnO₄⁻", red:"Mn²⁺", E0:1.51, n:5, h:8, L:{"MnO₄⁻":1, "H⁺":8}, R:{"Mn²⁺":1, "H₂O":4}}
};
var GA_KEYS = ["Zn", "Fe", "Pb", "H", "Cu", "Fe3", "Ag", "O2", "Cl2", "Mn"];
var GA_REDS = ["Zn", "Fe", "Pb", "Cu", "Fe3", "Ag", "Cl2"];
/* couleurs des espèces en solution (null : incolore) et des métaux */
var GA_SOL = {"Zn²⁺":null, "Fe²⁺":"#8fcf86", "Pb²⁺":null, "H⁺":null, "Cu²⁺":"#2f78d0", "Fe³⁺":"#e0a030", "Ag⁺":null, "O₂":null, "Cl₂":"#c9d85a", "MnO₄⁻":"#7b2d8e", "Mn²⁺":"#f2d3dc", "Cl⁻":null, "H₂O":null};
var GA_MET = {Zn:"#9aa6b4", Fe:"#6d7076", Pb:"#5f6670", Cu:"#c87a45", Ag:"#dfe3e8"};
var GA_WATER = "#d5e6f2";
/* E(pH) = E° − 0,0592·(h/n)·pH */
function gaE(k, pH){ var c = GA[k]; return c.E0 - 0.0592 * c.h / c.n * pH; }
function gaGcd(a, b){ return b ? gaGcd(b, a % b) : a; }
/* équation équilibrée : oxydant du couple kO + réducteur du couple kR */
function gaEq(kO, kR){
  var o = GA[kO], r = GA[kR], L = o.n * r.n / gaGcd(o.n, r.n), a = L / o.n, b = L / r.n, left = {}, right = {}, order = [];
  function add(side, sp, q){ side[sp] = (side[sp] || 0) + q; if (order.indexOf(sp) < 0) order.push(sp); }
  Object.keys(o.L).forEach(function(s){ add(left, s, a * o.L[s]); }); Object.keys(r.R).forEach(function(s){ add(left, s, b * r.R[s]); });
  Object.keys(o.R).forEach(function(s){ add(right, s, a * o.R[s]); }); Object.keys(r.L).forEach(function(s){ add(right, s, b * r.L[s]); });
  order.forEach(function(s){ if (left[s] && right[s]){ var m = Math.min(left[s], right[s]); left[s] -= m; right[s] -= m; } });
  function fmt(side){ return order.filter(function(s){ return side[s] > 0; }).map(function(s){ return (side[s] === 1 ? "" : side[s] + " ") + s; }).join(" + "); }
  return {txt:fmt(left) + " → " + fmt(right), n:L};
}

/* <v8 ch-regle-gamma-ph> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : l'échelle des potentiels réduite à l'essentiel (le γ entre les deux couples choisis, les autres en petit) et un grand bécher où les ions réagissent un par un */
var BI = {"Zn²⁺": ["#7a8ca6", "2+"], "Fe²⁺": ["#5d9c48", "2+"], "Pb²⁺": ["#77718f", "2+"], "H⁺": ["#dfe6ee", "+"], "Cu²⁺": ["#2f7fd1", "2+"], "Fe³⁺": ["#d98a1c", "3+"], "Ag⁺": ["#8c9db2", "+"], "O₂": ["#d63a2f", ""], "Cl₂": ["#a8b62c", ""], "MnO₄⁻": ["#7b2d8e", "−"], "Mn²⁺": ["#dc9fb4", "2+"], "Cl⁻": ["#6c9f5c", "−"]};
var LIQC = {"Cu²⁺": [47, 127, 209, 0.55], "Fe²⁺": [126, 190, 120, 0.42], "Fe³⁺": [224, 150, 40, 0.5], "MnO₄⁻": [123, 45, 142, 0.72], "Cl₂": [196, 208, 84, 0.45], "Mn²⁺": [240, 205, 215, 0.35]}, EAU = [190, 215, 238, 0.4], NMET = {Zn: "zinc", Fe: "fer", Pb: "plomb", Cu: "cuivre", Ag: "argent"};
SFA.sim({
  id: "ch-regle-gamma-ph", ch: "c08", tag: "Oxydoréduction",
  titre: "La règle du gamma, et quand le pH s'en mêle",
  resume: "Choisis un oxydant et un réducteur : s'il est plus haut sur l'échelle des potentiels, le γ se dessine et le bécher réagit. Puis monte le pH : MnO₄⁻/Mn²⁺, O₂/H₂O et H⁺/H₂ descendent, et l'ordre des couples peut s'inverser.",
  but: "Clique un oxydant (à gauche de l'échelle), puis un réducteur (à droite). Si l'oxydant est au-dessus du réducteur, le γ se dessine et le bécher réagit. Puis glisse la poignée du pH avec MnO₄⁻ face à Cl⁻, ou O₂ face à Ag : à partir de quel pH la réaction s'arrête-t-elle ?",
  aRetenir: "On range les couples par E° croissant, oxydants à gauche, réducteurs à droite. L'oxydant le plus fort (en haut à gauche) réagit avec le réducteur le plus fort (en bas à droite) : on relie Ox du haut à Réd du bas et la figure dessine un γ. La réaction Ox₁ + Réd₂ est favorisée si E₁ > E₂ : ΔrG = −n·F·(E₁ − E₂) < 0 et K = 10^(n·ΔE/0,0592). Quand H⁺ participe, E dépend du pH : E(MnO₄⁻/Mn²⁺) = 1,51 − 0,0947·pH, E(O₂/H₂O) = 1,23 − 0,0592·pH, E(H⁺/H₂) = −0,0592·pH.",
  piege: "Le gamma dit si une réaction est possible, pas si elle est rapide : H₂ + Cu²⁺ ou l'oxydation de l'eau par MnO₄⁻ sont favorisées mais très lentes. Il compare des E à pH donné et pour des concentrations de 1 mol/L : une petite différence (quelques centièmes de volt) donne un équilibre, pas une réaction totale. Au-delà de pH 4 environ, MnO₄⁻ est réduit en MnO₂ et non en Mn²⁺, et beaucoup d'ions métalliques précipitent en hydroxydes : les formules ne valent alors plus.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), G = {hit: []}, TF = 28, E2 = D.ease, uu = D.u;
    var st = {T: 0, o: "Cu", r: "Fe", pH: 0, g: 1, pr: 0, cyc: 0, drag: false, ly: {}, dt: 0.016, vu: true};
    var so = k.select("Oxydant (dans le bécher)", GA_KEYS.map(function(q){ return [q, GA[q].ox + " (couple " + GA[q].ox + "/" + GA[q].red + ")"]; }), "Cu", function(v){ stop(); choix(v, st.r); });
    var sr = k.select("Réducteur (qu'on y plonge ou y verse)", GA_REDS.map(function(q){ return [q, GA[q].red + " (couple " + GA[q].ox + "/" + GA[q].red + ")"]; }), "Fe", function(v){ stop(); choix(st.o, v); });
    var sp = k.slider("pH de la solution", 0, 14, 0.5, 0, "", function(v){ stop(); mpH(v); });
    var demo = D.demo(k, start), ro = k.readouts(["E de l'oxydant (à ce pH)", "E du réducteur (à ce pH)", "ΔE = E(ox) − E(réd)", "ΔrG = −n·F·ΔE"]), nt = D.note(k);
    function maj(){ so.set(st.o); sr.set(st.r); sp.set(Math.round(st.pH * 2) / 2); } function choix(o, r){ if (o !== st.o || r !== st.r){ st.g = 0; st.cyc = 0; } st.o = o; st.r = r; maj(); }
    function mpH(v){ var a = etat().ok; st.pH = v; maj(); if (etat().ok !== a){ st.g = 0; st.cyc = 0; } }
    function stop(){ if (demo.on){ demo.stop(); st.pH = Math.round(st.pH * 2) / 2; st.vu = true; maj(); } }
    function start(){ st.ly = {}; drive(0); }
    function etat(){ var a = gaE(st.o, st.pH), b = gaE(st.r, st.pH), d = Math.round((a - b) * 1e4) / 1e4, m = st.o === st.r, n = m ? 0 : gaEq(st.o, st.r).n, lk = n * d / 0.0592; return {a: a, b: b, d: d, meme: m, n: n, lk: lk, ok: !m && d > 0, eq: !m && Math.abs(lk) < 2, G: -n * 96.485 * d}; }
    /* ---- démo ---- */
    function drive(t){ var o = st.o, r = st.r; if (t < 8.6){ st.o = "Cu"; st.r = "Fe"; st.g = uu(t, 1.8, 3.4); st.cyc = Math.max(0, t - 3.6); st.pH = 0; st.vu = t >= 1.8; } else if (t < 12.8){ st.o = "Fe"; st.r = "Cu"; st.g = uu(t, 10.2, 10.9); st.cyc = 0; st.vu = t >= 10.2; } else { st.o = "Mn"; st.r = "Cl2"; st.vu = t >= 14.4; st.pH = 2 * uu(t, 18, 21.2); st.g = t < 18 ? uu(t, 14.4, 15.4) : 1; st.cyc = t < 17.8 ? Math.min(4.6, Math.max(0, t - 14.9) * 1.75) : 0; } if (o !== st.o || r !== st.r || demo.p !== st.pH){ demo.p = st.pH; maj(); } }
    function v2(v, s){ var q = Math.abs(v) < 0.005 ? 0 : v; return (s && q > 0 ? "+" : "") + D.fx(q, 2); }
    function titre(z){ var t = demo.t, O = GA[st.o], R = GA[st.r];
      if (demo.on){ if (t < 1.8) return ["Cu²⁺ attaque-t-il le fer ?", ["qui est le plus haut sur l'échelle des potentiels ?", "qui est le plus haut sur l'échelle ?"]]; if (t < 3.6) return ["Cu²⁺ est plus haut que Fe", ["on relie les deux : le γ se dessine", "on relie les deux : un γ"]];
        if (t < 8.6) return [[["ΔE = " + v2(z.d) + " V : ça réagit", D.GREEN]], ["le cuivre se dépose, le fer passe en solution", "le cuivre se dépose, le fer se dissout"]];
        if (t < 10.2) return ["Et Fe²⁺ sur du cuivre ?", ["les deux mêmes couples, dans l'autre sens", "les mêmes couples, à l'envers"]]; if (t < 12.8) return [[["ΔE = " + v2(z.d) + " V : rien", D.RED]], ["Fe²⁺ est plus bas que Cu : pas de γ"]];
        if (t < 14.4) return ["MnO₄⁻ et Cl⁻, à pH 0 ?", ["un oxydant qui a besoin d'acide : 8 H⁺", "un oxydant qui a besoin de H⁺"]]; if (t < 17.8) return [[["ΔE = " + v2(z.d) + " V : ça réagit", D.GREEN]], ["1,51 V contre 1,36 V : Cl₂ se dégage", "1,51 V contre 1,36 V"]];
        if (t < 21.4) return ["Et si le pH monte ?", ["nouveau mélange : MnO₄⁻ perd 0,095 V par unité de pH", "MnO₄⁻ perd 0,095 V par unité de pH"]]; if (t < 25) return [[["À pH 2, c'est fini : " + v2(z.d) + " V", D.RED]], ["1,32 V contre 1,36 V : le γ a disparu", "1,32 V contre 1,36 V : plus de γ"]];
        return ["Le plus haut oxyde le plus bas", ["et le pH peut changer l'ordre des couples", "et le pH peut changer l'ordre"]]; }
      if (z.meme) return ["Deux fois le même couple", ["choisis un autre réducteur, à droite"]];
      var cp = v2(z.a) + " V contre " + v2(z.b) + " V à pH " + D.nz(st.pH, 1); if (z.eq) return [[["ΔE = " + v2(z.d) + " V : équilibre", D.OTX]], [cp + " : trop proches", cp]];
      return [[["ΔE = " + v2(z.d) + " V : " + (z.ok ? "ça réagit" : "rien"), z.ok ? D.GREEN : D.RED]], [cp + " : " + (z.ok ? O.ox + " plus haut" : O.ox + " plus bas"), cp]]; }
    /* ---- gestes ---- */
    c.pointer(function(type, z){ var p = V.pt(z), h = null; G.hit.forEach(function(q){ if (D.inBox(q.b, p, 1)) h = q; }); var s = G.s, sph = s && p.y > s[2] - 20 && p.y < s[2] + 24 && p.x > s[0] - 16 && p.x < s[1] + 16;
      if (type === "move"){ c.cv.style.cursor = h ? "pointer" : sph ? "ew-resize" : "default"; return; } if (type === "down"){ if (h){ stop(); if (h.s === "o") choix(h.k, st.r); else choix(st.o, h.k); } else if (sph){ stop(); st.drag = true; } }
      if ((type === "down" || type === "drag") && st.drag) mpH(D.clamp(Math.round((p.x - s[0]) / (s[1] - s[0]) * 28) / 2, 0, 14)); if (type === "up") st.drag = false; k.redraw(); });
    function hs(i, s){ var v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); }
    function bille(ctx, x, y, r, sp){ var b = BI[sp] || ["#9fb0c4", ""]; D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.08, [[0, D.shade(b[0], 0.5)], [0.45, b[0]], [1, D.shade(b[0], -0.35)]]);
        if (sp === "O₂" || sp === "Cl₂"){ [-0.55, 0.55].forEach(function(q){ ctx.beginPath(); ctx.arc(x + q * r, y, r * 0.74, 0, 6.2832); ctx.fillStyle = D.rad(ctx, x + q * r - r * 0.25, y - r * 0.3, 0.5, r * 0.8, [[0, D.shade(b[0], 0.5)], [0.5, b[0]], [1, D.shade(b[0], -0.3)]]); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.8; ctx.stroke(); }); return; }
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.32)"; ctx.lineWidth = 0.8; ctx.stroke(); if (b[1]) D.T(ctx, b[1], x, y + 0.4, {s: Math.max(9.5, r * 1.12), w: 800, c: sp === "H⁺" ? "#13233a" : "#ffffff"}); }); }
    function elec(ctx, x, y, r){ D.raw(ctx, function(){ D.disc(ctx, x, y, r, "#f2b61f"); ctx.strokeStyle = "#8a5b00"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); D.line(ctx, [[x - r * 0.45, y], [x + r * 0.45, y]], "#3b2700", 1.5); }); }
    /* ---- échelle des potentiels ---- */
    function echelle(ctx, x0, x1, y0, y1, z, mob){ var xa = (x0 + x1) / 2, yT = y0 + 62, yB = y1 - 20, dk = D.dk(ctx), vu = st.vu; D.card(ctx, x0, y0, x1 - x0, y1 - y0);
      D.T(ctx, "oxydants", xa - (mob ? 8 : 16), y0 + 19, {s: mob ? 12.8 : 15, w: 800, c: D.OTX, a: "right"}); D.T(ctx, "réducteurs", xa + (mob ? 8 : 16), y0 + 19, {s: mob ? 12.8 : 15, w: 800, c: D.BLUE, a: "left"}); function Y(E){ return yT + (1.51 - E) / 2.36 * (yB - yT); }
      D.raw(ctx, function(){ D.arrow(ctx, xa, y1 - 12, xa, y0 + 30, dk ? "#8a97aa" : "#8a9bb2", 2.6, 10); });
      /* places des étiquettes : chaque couple à sa hauteur, écarté si ses voisins sont trop près */
      var L = GA_KEYS.map(function(q){ var e = gaE(q, st.pH); return {k: q, E: e, y: Y(e), s: q === st.o || q === st.r}; }).sort(function(a, b){ return a.y - b.y || (a.k < b.k ? -1 : 1); }); L.forEach(function(q){ q.ly = q.y; });
      for (var it = 0; it < 80; it++){ for (var i = 1; i < L.length; i++){ var g = (L[i - 1].s ? 37 : 21) + (L[i].s ? 3 : 0), d = L[i].ly - L[i - 1].ly; if (d < g){ L[i].ly += (g - d) / 2; L[i - 1].ly -= (g - d) / 2; } } L[0].ly = Math.max(L[0].ly, yT - 14); i = L.length - 1; L[i].ly = Math.min(L[i].ly, yB - (L[i].s ? 12 : 2)); }
      var P = {}; L.forEach(function(q){ var v = st.ly[q.k]; if (v == null) v = q.ly; v += (q.ly - v) * Math.min(1, st.dt * 9); st.ly[q.k] = q.ly = v; P[q.k] = q; });
      /* le γ, ou la flèche qui remonte */
      if (!z.meme){ var yo = P[st.o].ly, yr = P[st.r].ly, e = E2(st.g), gx = 20, col = z.eq ? D.OTX : z.ok ? D.GREEN : D.RED; if (z.d > 0){ var lb = Math.min(26, 12 + (yr - yo) * 0.1), Q = [], n = 60, j; for (j = 0; j <= n; j++) Q.push([xa - gx + 2 * gx * j / n, D.lerp(yo, yr, j / n)]); for (j = 1; j <= 20; j++){ var an = j / 20 * Math.PI; Q.push([xa + gx * Math.cos(an), yr + lb * Math.sin(an)]); } for (j = 1; j <= n; j++) Q.push([xa - gx + 2 * gx * j / n, D.lerp(yr, yo, j / n)]); var m = Math.max(2, Math.round(Q.length * e)); if (e > 0){ D.line(ctx, Q.slice(0, m), D.rgba(D.nt(ctx, col), 0.18), 9); D.line(ctx, Q.slice(0, m), col, 3.4); } }
        else if (e > 0){ var xe = D.lerp(xa - gx, xa + gx, e), ye = D.lerp(yo, yr, e); D.line(ctx, [[xa - gx, yo], [xe, ye]], col, 3, [7, 5]); if (e >= 1){ var ym = (yo + yr) / 2; D.raw(ctx, function(){ D.disc(ctx, xa, ym, 11, dk ? "#16243a" : "#ffffff"); }); D.line(ctx, [[xa - 6, ym - 6], [xa + 6, ym + 6]], col, 3.6); D.line(ctx, [[xa - 6, ym + 6], [xa + 6, ym - 6]], col, 3.6); } } }
      G.hit = []; L.forEach(function(q){ var C = GA[q.k], io = q.k === st.o, ir = q.k === st.r, on = io || ir, rd = GA_REDS.indexOf(q.k) >= 0, s = mob ? 13 : 14.5, sg = mob ? 16 : 19, hp = C.h > 0;
        D.raw(ctx, function(){ D.line(ctx, [[xa - 5, q.y], [xa + 5, q.y]], on ? dk ? "#e8eef8" : "#13233a" : dk ? "#8a97aa" : "#8a9bb2", on ? 3 : 2); });
        function nom(t, sd, sel, act){ var ss = sel ? sg : on ? s + 1.5 : s, w = D.tw(ctx, t, ss, 800), xb = xa + sd * 27, cl = sd < 0 ? D.OTX : D.BLUE; if (sel) D.raw(ctx, function(){ D.rr(ctx, sd < 0 ? xb - w - 7 : xb - 7, q.ly - ss * 0.72, w + 14, ss * 1.44, ss * 0.72); ctx.fillStyle = sd < 0 ? "#c86f0a" : "#1a5fa8"; ctx.fill(); D.T(ctx, t, xb, q.ly + 0.5, {s: ss, w: 800, c: "#ffffff", a: sd < 0 ? "right" : "left"}); }); else { ctx.save(); ctx.globalAlpha = on ? 1 : act ? 0.7 : 0.42; D.T(ctx, t, xb, q.ly, {s: ss, w: 800, c: on ? z.ok && st.g >= 1 && vu ? D.GREEN : D.INK : cl, a: sd < 0 ? "right" : "left", halo: true}); ctx.restore(); }
          if (act) G.hit.push({k: q.k, s: sd < 0 ? "o" : "r", b: sd < 0 ? [xb - Math.max(w, 30) - 10, q.ly - 11, xb + 8, q.ly + 11] : [xb - 8, q.ly - 11, xb + Math.max(w, 30) + 10, q.ly + 11]}); }
        nom(C.ox, -1, io, true); nom(C.red, 1, ir, rd); if (on){ var tv = vu ? v2(q.E) + " V" : "? V"; D.T(ctx, tv, xa + (io ? -30 : 31), q.ly + (mob ? 19 : 21), {s: mob ? 13.5 : 14.5, w: 800, c: io ? D.OTX : D.BLUE, a: io ? "right" : "left", halo: true}); } if (hp && st.pH > 0){ var y2 = Y(C.E0); if (q.y - y2 > 12) D.arrow(ctx, xa, y2, xa, q.y - 3, D.VI, 2.4, 7); } });
      if (!mob && !z.meme && z.d > 0 && st.g >= 1) D.T(ctx, "γ", x1 - 34, (P[st.o].ly + P[st.r].ly) / 2, {s: 38, w: 800, c: z.eq ? D.OTX : D.GREEN, a: "left", halo: true}); }
    /* ---- bécher ---- */
    function becher(ctx, x0, x1, y0, y1, z, mob){ var dk = D.dk(ctx), O = GA[st.o], R = GA[st.r], met = !!GA_MET[R.red], cx = (x0 + x1) / 2, cw = x1 - x0; D.card(ctx, x0, y0, cw, y1 - y0);
      var bw = Math.min(cw - (mob ? 18 : 24), 236), bt = y0 + 84, bb = y1 - 92, xl = cx - bw / 2, xr = cx + bw / 2, ys = bt + 42, hl = bb - ys, rb = mob ? 10 : 13, n = z.n || 1, a = z.meme ? 1 : n / O.n, b = z.meme ? 1 : n / R.n, om = O.ox === "H⁺" ? 2 : 1, rm = R.red === "Cl⁻" ? 2 : 1, K = Math.max(z.eq ? 2 : 1, Math.min(7, Math.floor(8 / Math.max(a * om, met ? b * 0.8 : b * rm, 1)))), lim = z.meme || !z.ok && !z.eq ? 0 : z.eq ? (z.d > 0 ? Math.ceil(0.5 * K) : Math.max(1, Math.floor(0.3 * K))) / K : 1, pr = lim * D.clamp(st.cyc / 4.6, 0, 1); if (!st.vu) pr = 0;
      D.fit(ctx, [met ? "lame " + (R.red === "Ag" ? "d'" : "de ") + NMET[R.red] + " dans " + O.ox : R.red + " versé dans " + O.ox, met ? NMET[R.red] + " dans " + O.ox : R.red + " dans " + O.ox], cx, y0 + 19, cw - 16, {s: 15, w: 800});
      var sol = function(s){ return LIQC[s] || EAU; }, c0 = sol(O.ox), pA = LIQC[O.red], pB = LIQC[R.ox], c1 = pB || pA || EAU; if (!met && LIQC[R.red] && !LIQC[O.ox]) c0 = sol(R.red); function teinte(q, f){ if (f <= 0.01) return; var t = q.slice(0, 3).join(","); ctx.fillStyle = D.lin(ctx, 0, ys, 0, bb, [[0, "rgba(" + t + "," + (q[3] * 0.72 * f).toFixed(3) + ")"], [1, "rgba(" + t + "," + (q[3] * f).toFixed(3) + ")"]]); ctx.fillRect(xl, ys, bw, hl + 4); }
      D.raw(ctx, function(){ D.rr(ctx, xl, bt, bw, bb - bt, 12); ctx.fillStyle = dk ? "rgba(160,190,230,.07)" : "rgba(240,246,252,.8)"; ctx.fill(); ctx.save(); D.rr(ctx, xl + 2, bt, bw - 4, bb - bt - 2, 11); ctx.clip(); teinte(EAU, 0.7); teinte(c0, Math.pow(1 - pr, 1.4)); teinte(c1, pr); ctx.fillStyle = dk ? "rgba(255,255,255,.35)" : "rgba(255,255,255,.9)"; ctx.fillRect(xl, ys - 1, bw, 2); ctx.restore(); });
      /* lame : la partie plongée s'amincit, le métal de l'oxydant s'y dépose */
      var lw = mob ? 24 : 34, lt = y0 + 42, lb = bb - 22, bo = (O.red !== "H₂" && GA_MET[O.red]) || null, i, j; if (met) D.raw(ctx, function(){ var mc = GA_MET[R.red], w2 = lw * (1 - 0.3 * pr), gr = function(w){ return D.lin(ctx, cx - w / 2, 0, cx + w / 2, 0, [[0, D.shade(mc, -0.25)], [0.4, D.shade(mc, 0.4)], [1, D.shade(mc, -0.28)]]); }; ctx.fillStyle = gr(lw); D.rr(ctx, cx - lw / 2, lt, lw, ys - lt + 3, 3); ctx.fill(); ctx.fillStyle = gr(w2); D.rr(ctx, cx - w2 / 2, ys, w2, lb - ys, 3); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 1; ctx.stroke(); });
      if (met) D.raw(ctx, function(){ D.T(ctx, R.red, cx, lt + 20, {s: mob ? 15 : 18, w: 800, c: R.red === "Ag" ? "#13233a" : "#ffffff"}); });
      /* réaction, tour par tour : a oxydants et b réducteurs échangent n électrons */
      var xsurf = lw / 2 * (1 - 0.3 * pr), no = a * om * K, ne = O.n / om;
      var nr = b * rm * K, nt2 = no + nr, nc = nt2 > 18 ? mob ? 4 : 5 : mob ? 3 : 4; if (nt2 > 14) rb *= Math.sqrt(14 / nt2); var nl2 = Math.ceil(nt2 / nc), pas = no ? nt2 / no : 1, cox = []; for (i = 0; i < no; i++) cox.push(Math.floor((i + 0.5) * pas)); var cre = []; for (i = 0; i < nt2; i++) if (cox.indexOf(i) < 0) cre.push(i);
      function place(i, tot, s){ if (!met){ var ce = s === 1 ? cox[i] : cre[i], ro2 = Math.floor(ce / nc), co = ce % nc, lar = bw - 2 * rb - 24; return [xl + rb + 12 + lar * (co + 0.5 + (hs(ce, 2) - 0.5) * 0.3 + (ro2 % 2 ? 0.14 : -0.14)) / nc + Math.sin(st.T * 1.2 + ce * 2.1) * 2, ys + rb + 8 + (hl - 2 * rb - 18) * (ro2 + 0.5 + (hs(ce, 6) - 0.5) * 0.3) / nl2 + Math.cos(st.T + ce * 1.7) * 2.4]; } var col = i % 2 ? 1 : -1, dm = met ? lw / 2 + rb + 12 : 6, wd = bw / 2 - dm - rb - 10, rk = Math.floor(i / 2), ion = !bo && O.red !== "H₂" && O.red !== "H₂O", nl = Math.max(Math.ceil(no / 2), Math.ceil(nr / 2)); return [cx + col * (dm + wd * (0.25 + 0.7 * hs(i, s))) + Math.sin(st.T * 1.2 + i * 2.1 + s) * 2, ys + rb + 8 + (hl - 2 * rb - 24) * (rk + (ion ? s === 4 ? 0.78 : 0.28 : 0.5)) / nl + Math.cos(st.T + i * 1.7 + s) * 2.4]; }
      var pj = function(r0){ return D.clamp(pr * K - r0 * 1, 0, 1); };
      /* dépôt */
      if (met && bo && lim) for (i = 0; i < no; i++){ var u0 = pj(Math.floor(i / a / om)); if (u0 > 0.45) for (j = 0; j < 3; j++){ var yd = ys + 12 + (lb - ys - 22) * ((i * 3 + j) * 0.618 % 1), sd = (i + j) % 2 ? 1 : -1; boulm(ctx, cx + sd * (xsurf + 2 + 3 * hs(i, j + 5)), yd, (mob ? 4.6 : 6) * (0.7 + 0.5 * hs(i, j + 9)) * D.u(u0, 0.45, 0.8), GA_MET[O.red]); } }
      for (i = 0; i < no; i++){ var r0 = Math.floor(i / a / om), u = pj(r0), p = place(i, no, 1), sd2 = p[0] < cx ? -1 : 1, yt = D.clamp(p[1], ys + 12, lb - 12), tx = met ? cx + sd2 * (xsurf + rb + 2) : p[0], w = E2(D.u(u, 0, 0.45)), x = D.lerp(p[0], tx, w), y = D.lerp(p[1], yt, w); if (u < 0.45) bille(ctx, x, y, rb, O.ox);
        else { var v = D.u(u, 0.5, 1), pd = O.red; if (bo){ if (!met) boulm(ctx, p[0], D.lerp(p[1], bb - 8, v * v), rb * 0.72, GA_MET[pd]); } else if (pd === "H₂"){ if (i % 2 === 0) bulle(ctx, D.lerp(tx, tx + sd2 * 8, v), D.lerp(yt, ys + 4, v), rb * 0.8, 1 - D.u(v, 0.85, 1), "#ffffff"); } else if (pd === "H₂O"){ if (v < 1) bulle(ctx, tx, yt, rb * (0.8 - 0.6 * v), 1 - v, "#9fd0f5"); } else { var xx = D.lerp(tx, p[0], E2(v)), yy2 = D.lerp(yt, p[1], E2(v)), dd = pd === "Cl⁻" ? rb * 0.75 : 0; if (dd) bille(ctx, xx + dd, yy2 + dd * 0.6, rb * 0.8, pd); bille(ctx, xx - dd, yy2 - dd * 0.6, dd ? rb * 0.8 : rb, pd); } }
        if (u > 0.28 && u < 0.62) for (j = 0; j < Math.min(ne, 5); j++){ var ue = D.clamp((u - 0.28 - j * 0.025) / 0.2, 0, 1); if (ue > 0 && ue < 1) { var ps = met ? [cx, y + (j - (Math.min(ne, 5) - 1) / 2) * 9] : place(Math.min(nr - 1, Math.floor((i * ne + j) / (R.n / rm))), nr, 4); elec(ctx, D.lerp(ps[0], x, ue), D.lerp(ps[1], y, ue), mob ? 4.8 : 6); } } }
      /* réducteur : ions qui quittent la lame, ou espèces dissoutes qui changent */
      for (i = 0; i < nr; i++){ var u2 = pj(Math.floor(i / b / rm)), p2 = place(i, nr, 4), v2b = D.u(u2, 0.5, 1); if (met){ if (u2 <= 0.5 || !lim) continue; var s2 = p2[0] < cx ? -1 : 1; bille(ctx, D.lerp(cx + s2 * xsurf, p2[0], E2(v2b)), p2[1], rb, R.ox); } else if (R.red === "Cl⁻"){ if (u2 < 0.5) bille(ctx, p2[0], p2[1], rb * 0.9, "Cl⁻"); else if (i % 2 === 0){ var yy = D.lerp(p2[1], ys - 30, v2b); ctx.save(); ctx.globalAlpha = 1 - D.u(v2b, 0.75, 1); bille(ctx, p2[0], yy, rb * 0.85, "Cl₂"); ctx.restore(); } } else bille(ctx, p2[0], p2[1], rb, u2 < 0.5 ? R.red : R.ox); }
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(xl - 6, bt - 4); ctx.quadraticCurveTo(xl, bt - 2, xl, bt + 8); ctx.lineTo(xl, bb - 12); ctx.quadraticCurveTo(xl, bb, xl + 12, bb); ctx.lineTo(xr - 12, bb); ctx.quadraticCurveTo(xr, bb, xr, bb - 12); ctx.lineTo(xr, bt - 2); ctx.stroke(); ctx.strokeStyle = dk ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.85)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xl + 8, bt + 16); ctx.lineTo(xl + 8, bb - 24); ctx.stroke(); });
      /* verdict et équation */
      var vd = !st.rv || demo.on && demo.t >= 18 && demo.t < 21.4 ? ["?", D.MUT] : z.meme ? ["même couple", D.MUT] : z.eq ? ["équilibre", D.OTX] : z.ok ? ["ça réagit", D.GREEN] : ["rien ne se passe", D.RED]; D.tag(ctx, vd[0], cx, bb + 20, {s: mob ? 14 : 15, c: vd[1]}); var eq = z.meme ? "" : gaEq(st.o, st.r).txt; if (z.eq) eq = eq.replace("→", "⇌");
      if (eq && vd[0] !== "?") ligne(ctx, z.ok ? eq : z.eq ? eq : "l'inverse serait spontané", cx, bb + 44, cw - 14, mob ? 12.4 : 14, z.ok || z.eq ? D.INK : D.MUT); }
    function boulm(ctx, x, y, r, col){ if (r <= 0.4) return; D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.08, [[0, D.shade(col, 0.5)], [0.45, col], [1, D.shade(col, -0.35)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 0.7; ctx.stroke(); }); }
    function bulle(ctx, x, y, r, al, col){ if (al <= 0) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = D.rgba(col, 0.55); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(60,95,140,.7)"; ctx.lineWidth = 1.3; ctx.stroke(); D.disc(ctx, x - r * 0.3, y - r * 0.35, r * 0.25, "rgba(255,255,255,.9)"); ctx.restore(); }); }
    /* équation sur plusieurs lignes, coupée aux signes + et → */
    function ligne(ctx, t, x, y, mx, s, col){ var M = t.replace(/ (\+|→|⇌) /g, "|$1 ").split("|"), L = [], cur = ""; if (M.length < 2) M = t.split(" "); M.forEach(function(m){ var q = cur ? cur + " " + m : m; if (D.tw(ctx, q, s, 800) > mx && cur){ L.push(cur); cur = m; } else cur = q; }); L.push(cur); L.forEach(function(l, i){ D.T(ctx, l, x, y + i * (s + 3) + (L.length === 1 ? 8 : L.length === 2 ? 3 : 0), {s: s, w: 800, c: col}); }); }
    function render(){ st.rv = !demo.on || demo.t >= 3.6 && demo.t < 8.6 || demo.t >= 10.2 && demo.t < 12.8 || demo.t >= 14.4; var ctx = c.ctx, W = V.begin(), mob = W < 440, z = etat(), h = titre(z), xm = Math.round(W * (mob ? 0.535 : 0.5)), dk = D.dk(ctx), i; D.head(ctx, W, h[0], h[1]);
      echelle(ctx, 10, xm - 3, 90, 532, z, mob); becher(ctx, xm + 3, W - 10, 90, 532, z, mob);
      /* curseur du pH */
      var y = 540; D.card(ctx, 10, y, W - 20, 70); D.T(ctx, "pH = " + D.fx(st.pH, 1), 24, y + 18, {s: 17, w: 800, c: D.VI, a: "left"}); D.fit(ctx, ["le pH ne déplace que MnO₄⁻, O₂ et H⁺", "il déplace MnO₄⁻, O₂ et H⁺"], W - 24, y + 18, W - 140, {s: 13, w: 700, c: D.MUT, a: "right"});
      var a = 32, b = W - 32, yr = y + 40, xh = D.lerp(a, b, st.pH / 14); G.s = [a, b, yr]; D.raw(ctx, function(){ D.line(ctx, [[a, yr], [b, yr]], dk ? "#34455f" : "#d5dde7", 5); }); D.line(ctx, [[a, yr], [xh, yr]], D.VI, 5); for (i = 0; i <= 14; i += 2) D.T(ctx, i, D.lerp(a, b, i / 14), yr + 18, {s: 12.4, w: 600, c: D.MUT}); D.dot(ctx, xh, yr, D.VI, 8.5); if (!demo.on && !st.drag) D.appel(ctx, xh, yr, 9, D.VI, st.T); V.end();
      /* ---- lectures ---- */
      var q = st.vu; ro.set(0, q ? v2(z.a, true) + " V" : "?"); ro.set(1, q ? v2(z.b, true) + " V" : "?"); ro.set(2, st.rv ? z.meme ? "0 V" : v2(z.d, true) + " V" : "?"); ro.set(3, st.rv ? z.meme ? "—" : (z.G > 0 ? "+" : "") + D.fx(Math.abs(z.G) < 0.05 ? 0 : z.G, Math.abs(z.G) < 10 ? 1 : 0) + " kJ/mol" : "?");
      var hp = [st.o, st.r].filter(function(k0, j, A){ return GA[k0].h && A.indexOf(k0) === j; }), t = ""; hp.forEach(function(k0){ var C = GA[k0]; t += "E(" + C.ox + "/" + C.red + ") = " + D.fx(C.E0, 2) + " − " + D.fx(0.0592 * C.h / C.n, 4) + " × " + D.nz(st.pH, 1) + " = " + v2(gaE(k0, st.pH)) + " V. "; });
      if (!st.rv) nt("Compare la hauteur des deux espèces choisies sur l'échelle. Espèces dissoutes à 1 mol/L, gaz à 1 bar, 25 °C."); else if (z.meme) nt("Un oxydant et son propre réducteur : rien à comparer. Choisis un autre couple.");
      else { var kk = z.lk, lkt = Math.abs(kk) < 1.5 ? "K ≈ " + D.fx(Math.pow(10, kk), kk < 0 ? 2 : 1) : "K ≈ 10<sup>" + D.fx(kk, 0) + "</sup>"; t += "n = " + z.n + " électron" + (z.n > 1 ? "s" : "") + " : " + lkt + ". "; if (z.eq) t += "Potentiels trop proches : la réaction s'arrête à un équilibre. "; if (st.pH > 4 && (st.o === "Mn")) t += "Attention : au-delà de pH 4 environ, MnO₄⁻ donne MnO₂, la formule ne vaut plus. "; else if (st.pH > 6 && (st.o !== "H" && st.o !== "O2" && st.o !== "Cl2" || GA_MET[GA[st.r].red])) t += "En milieu neutre ou basique, beaucoup d'ions métalliques précipitent en hydroxydes : valeurs indicatives. "; t += "Le γ dit si la réaction est possible, pas si elle est rapide. Le nombre de billes respecte les proportions de l'équation (H⁺ et H₂O non dessinés)."; nt(t, z.eq ? "warn" : z.ok ? "ok" : ""); } }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.dt = dt; st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else { st.g = Math.min(1, st.g + dt / 1.1); if (st.g >= 1){ st.cyc += dt; if (st.cyc > 8.5) st.cyc = 0; } } render(); }).play();
  }
});
})();
/* </v8 ch-regle-gamma-ph> */

/* =====================================================================
   5. De O₂ à H₂O : la cascade des espèces réactives de l'oxygène (c08)
   ===================================================================== */
/* E°' à pH 7 (V) de chaque étape à un électron (valeurs usuelles en biochimie) */
var ER_STEPS = [
  {E:-0.33, eq:"O₂ + e⁻ → O₂•⁻", h:"", nom:"O₂ → superoxyde"},
  {E:0.94, eq:"O₂•⁻ + e⁻ + 2 H⁺ → H₂O₂", h:"+ 2 H⁺", nom:"superoxyde → peroxyde"},
  {E:0.32, eq:"H₂O₂ + e⁻ + H⁺ → •OH + H₂O", h:"+ H⁺", nom:"peroxyde → radical hydroxyle"},
  {E:2.31, eq:"•OH + e⁻ + H⁺ → H₂O", h:"+ H⁺", nom:"radical hydroxyle → eau"}
];
var ER_SP = ["O₂", "O₂•⁻", "H₂O₂", "•OH + H₂O", "2 H₂O"];
var ER_F = 96.485;   /* kJ·mol⁻¹·V⁻¹ */
function erDG(i){ return -ER_F * ER_STEPS[i].E; }
function erCum(i){ var s = 0; for (var j = 0; j < i; j++) s += erDG(j); return s; }
/* modèle de la membrane : 14 lipides, •OH frappe le n° 5, la chaîne va vers la droite ; vitamine E après les n° 3, 7 et 11 */
var ER_N = 14, ER_I0 = 5, ER_VITE = [3, 7, 11];
function erChain(vitE){ if (!vitE) return ER_N - ER_I0; var stop = ER_VITE.filter(function(v){ return v >= ER_I0; })[0]; return stop - ER_I0 + 1; }
/* petites molécules (Å) */
function erMol(sp){
  var c = Math.cos(52.25 * PI / 180), s = Math.sin(52.25 * PI / 180);
  if (sp === 0 || sp === 1) return {A:[["O", [-0.6, 0, 0]], ["O", [0.6, 0, 0]]], B:[[0, 1]]};
  if (sp === 2) return {A:[["O", [-0.73, 0, 0]], ["O", [0.73, 0, 0]], ["H", [-0.9, 0.95, 0]], ["H", [0.9, 0.95 * Math.cos(1.94), 0.95 * Math.sin(1.94)]]], B:[[0, 1], [0, 2], [1, 3]]};
  if (sp === 3) return {A:[["O", [-0.45, 0, 0]], ["H", [0.52, 0, 0]]], B:[[0, 1]]};
  return {A:[["O", [0, 0.2, 0]], ["H", [s * 0.96, 0.2 - c * 0.96, 0]], ["H", [-s * 0.96, 0.2 - c * 0.96, 0]]], B:[[0, 1], [0, 2]]};
}
function erDrawMol(ctx, sp, x, y, sz, a, b, glow){
  var M = erMol(sp), pts = M.A.map(function(at){ var q = ceRot(at[1], a, b); return {x:x + q[0] * sz, y:y - q[1] * sz, z:q[2], e:at[0]}; });
  if (glow){ var g = ctx.createRadialGradient(x, y, 0, x, y, sz * 2.2); g.addColorStop(0, "rgba(255,90,60," + glow + ")"); g.addColorStop(1, "rgba(255,90,60,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, sz * 2.2, 0, 7); ctx.fill(); }
  M.B.forEach(function(bd){ ceStick(ctx, pts[bd[0]], pts[bd[1]], Math.max(2.5, sz * 0.22), "#c3ccd6"); });
  pts.map(function(p, i){ return i; }).sort(function(u, v){ return pts[u].z - pts[v].z; }).forEach(function(i){ var p = pts[i]; ceBall(ctx, p.x, p.y, sz * (p.e === "O" ? 0.5 : 0.32), p.e === "O" ? "#d6392f" : "#eef2f6"); });
  /* électron célibataire et charge */
  if (sp === 1 || sp === 3){ var o = pts[0], dx = sp === 1 ? 0 : -sz * 0.35; ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(o.x + dx, o.y - sz * 0.62, Math.max(1.6, sz * 0.09), 0, 7); ctx.fill(); }
  if (sp === 1) ceText(ctx, "−", x + sz * 1.05, y - sz * 0.55, {size:sz * 0.9, w:800, color:"#1d4ed8"});
}

/* <v8 ch-especes-reactives-oxygene> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : une seule grande scène à la fois ; l'escalier d'énergie, où O₂ reçoit ses électrons un par un, puis la membrane, où un •OH lance une réaction en chaîne */
var NOM = ["dioxygène", "superoxyde", "peroxyde d'hydrogène", "radical hydroxyle", "eau"], SP1 = ["O₂", "O₂•⁻", "H₂O₂", "•OH", "2 H₂O"], HP = [0, 0, 2, 1, 1], F4 = 1.1, UH = 4.8, DL = 0.3;
var CO = {O: "#d63a2f", H: "#eef1f5", e: "#f2b61f", SOD: "#1f9d6b", CAT: "#7a4fc4", FE: "#c8641e", VE: "#e08a1e", tail: "#d9ac3c", tete: "#5b7fae", abi: "#7a3b1c"};
SFA.sim({
  id: "ch-especes-reactives-oxygene", ch: "c08", tag: "Oxydoréduction",
  titre: "De O₂ à H₂O : la cascade des espèces réactives",
  resume: "O₂ reçoit ses quatre électrons un par un : superoxyde O₂•⁻, peroxyde H₂O₂, radical hydroxyle •OH, puis eau. Le premier pas monte, le dernier dégringole. Puis, dans une membrane, un seul •OH lance une réaction en chaîne : la catalase ou la vitamine E la coupent.",
  but: "Escalier : glisse la molécule d'une marche à l'autre (ou clique une marche) et lis le potentiel et le ΔG' de chaque électron. Membrane : clique la SOD, la catalase, le fer ou la vitamine E pour les mettre ou les retirer, et compte les lipides oxydés par un seul •OH.",
  aRetenir: "La réduction complète O₂ + 4 e⁻ + 4 H⁺ → 2 H₂O (E°' ≈ +0,81 V à pH 7) se fait normalement d'un bloc dans la cytochrome c oxydase. Si les électrons arrivent un par un, on traverse des espèces réactives : O₂•⁻ (E°' = −0,33 V : premier pas difficile), H₂O₂ (+0,94 V), •OH (+0,32 V) puis H₂O (+2,31 V : •OH est l'oxydant le plus violent du vivant). ΔG' = −F·E°' pour chaque électron. Défenses : la SOD change O₂•⁻ en H₂O₂ + O₂, la catalase change H₂O₂ en H₂O + O₂, et la vitamine E, liposoluble, cède un H au radical peroxyle lipidique (LOO• + TOH → LOOH + TO•) et arrête la chaîne de peroxydation.",
  piege: "La SOD seule ne protège pas : elle fabrique du H₂O₂, que le fer (réaction de Fenton, Fe²⁺ + H₂O₂ → Fe³⁺ + OH⁻ + •OH) peut changer en •OH ; il faut la catalase (ou la glutathion peroxydase) derrière. La vitamine E n'empêche pas la première attaque : elle limite la longueur de la chaîne. Les potentiels sont des E°' à pH 7 dont l'état standard varie selon les sources : −0,33 V pour O₂ à 1 bar, −0,16 V pour O₂ à 1 mol/L ; ±0,05 V pour les autres. Le nombre de lipides oxydés est celui de ce modèle (14 lipides, vitamine E tous les 4), pas une mesure.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), G = {}, TF = 30.4, E2 = D.ease, uu = D.u;
    var st = {T: 0, v: "e", n: 0, f: 1, u: 0, drag: false, cf: {sod: false, cat: false, vit: false, fer: true}};
    var el = {}; function last(){ return k.ctrl.lastElementChild; }
    var sv = k.seg("Regarder", [["e", "L'escalier d'énergie"], ["m", "Dans une membrane"]], "e", function(v){ stop(); st.v = v; st.u = 0; st.f = 1; vue(); });
    var sn = k.seg("Électrons reçus par O₂", [["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]], "1", function(v){ stop(); pas(+v); }); el.sn = last();
    var tg = {}; [["sod", "SOD (superoxyde dismutase)"], ["cat", "Catalase"], ["vit", "Vitamine E dans la membrane"], ["fer", "Fer libre Fe²⁺ (réaction de Fenton)"]].forEach(function(q){ tg[q[0]] = k.toggle(q[1], q[0] === "fer", function(v){ stop(); st.cf[q[0]] = v; st.u = 0; }); el[q[0]] = last(); });
    var demo = D.demo(k, start), ra = k.readouts(["Étape", "E°' de l'étape (pH 7)", "ΔG' de l'étape = −F·E°'", "ΔG' cumulé depuis O₂"]), rb = k.readouts(["Radical •OH formé ?", "Lipides oxydés (sur 14)", "Ce qui coupe la chaîne"]), nt = D.note(k);
    function vue(){ var e = st.v === "e"; sv.set(st.v); el.sn.style.display = e ? "" : "none"; ["sod", "cat", "vit", "fer"].forEach(function(q){ el[q].style.display = e ? "none" : ""; tg[q].set(st.cf[q]); }); ra.el.style.display = e ? "" : "none"; rb.el.style.display = e ? "none" : ""; sn.set(String(st.n)); }
    function stop(){ if (demo.on){ demo.stop(); st.f = 1; vue(); } }
    function start(){ drive(0); }
    function pas(n){ if (n === st.n) return; st.n = n; st.f = n ? 0 : 1; sn.set(String(n)); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var v = st.v, n = t < 1.6 ? 0 : t < 4 ? 1 : t < 6.4 ? 2 : t < 8.8 ? 3 : 4; st.v = t < 11.8 ? "e" : "m"; st.n = n; st.f = n ? uu(t, 1.6 + (n - 1) * 2.4, 1.6 + (n - 1) * 2.4 + F4) : 1;
      st.cf = {sod: false, cat: t >= 26.3, vit: t >= 21.9 && t < 26.3, fer: true}; st.u = t < 21.9 ? t - 11.8 : t < 26.3 ? t - 21.9 + 3.2 : t - 26.3 + 1.6; if (v !== st.v || demo.v !== n + st.v + st.cf.cat + st.cf.vit){ demo.v = n + st.v + st.cf.cat + st.cf.vit; vue(); } }
    /* ---- modèle de la membrane : 14 lipides, •OH frappe le n° 6, la chaîne avance de voisin en voisin ---- */
    function chaine(){ var q = st.cf, oh = q.fer && !q.cat, N = oh ? erChain(q.vit) : 0, nd = oh && st.u > UH ? Math.min(N, Math.floor((st.u - UH) / DL) + 1) : 0; return {oh: oh, N: N, nd: nd, fini: oh ? st.u > UH + N * DL : st.u > (q.cat ? 3.9 : 4.2)}; }
    function dg(v){ return (v > 0 ? "+" : "−") + D.fx(Math.abs(v), 1); }
    function es(n){ var E = ER_STEPS[n - 1].E; return (E > 0 ? "+" : "−") + D.fx(Math.abs(E), 2) + " V"; }
    function titre(){ var n = st.n, q = st.cf, z, u = st.u;
      if (demo.on && demo.t < 1.6) return ["Qui est le plus dangereux ?", ["de O₂ à H₂O : 4 électrons, reçus un par un", "de O₂ à H₂O : 4 électrons, un par un"]];
      if (st.v === "e"){ if (!n) return [[["O₂ : aucun électron reçu", D.INK]], ["glisse la molécule sur la marche suivante", "glisse la molécule"]];
        return [[[["1er", "2e", "3e", "4e"][n - 1] + " électron : " + es(n), n === 1 ? D.RED : D.GREEN]], [["superoxyde O₂•⁻ : ce pas coûte 31,8 kJ/mol"], ["peroxyde d'hydrogène H₂O₂ : 90,7 kJ/mol libérés", "peroxyde H₂O₂ : 90,7 kJ/mol libérés"], ["radical hydroxyle •OH : 30,9 kJ/mol libérés", "radical •OH : 30,9 kJ/mol libérés"], ["•OH arrache un électron partout : le plus violent", "•OH → H₂O : 222,9 kJ/mol, le plus violent"]][n - 1]]; }
      z = chaine();
      if (z.fini){ if (!q.fer) return [[["Sans fer : 0 lipide oxydé", D.GREEN]], ["H₂O₂ seul réagit peu : pas de •OH"]]; if (q.cat) return [[["Catalase : 0 lipide oxydé", D.GREEN]], ["2 H₂O₂ → 2 H₂O + O₂, avant d'arriver au fer", "2 H₂O₂ → 2 H₂O + O₂, avant le fer"]];
        if (q.vit) return [[["Vitamine E : " + z.N + " lipides oxydés", D.OTX]], ["elle donne un H et la chaîne s'arrête, au lieu de 9", "elle donne un H : la chaîne s'arrête"]]; return [[["Un seul •OH : " + z.N + " lipides oxydés", D.RED]], q.sod ? ["la SOD seule ne suffit pas : elle fabrique H₂O₂", "la SOD seule ne suffit pas"] : ["chaque lipide attaqué attaque son voisin"]]; }
      if (u < 1.6) return ["Un superoxyde s'échappe", ["un électron perdu par la mitochondrie, pris par O₂", "la mitochondrie a perdu un électron"]];
      if (u < 3.2) return [q.sod ? "La SOD en fait du H₂O₂" : "O₂•⁻ devient H₂O₂", ["2 O₂•⁻ + 2 H⁺ → H₂O₂ + O₂" + (q.sod ? ", très vite" : "")]];
      if (!z.oh) return [q.cat ? "La catalase détruit H₂O₂" : "H₂O₂ passe son chemin", q.cat ? ["2 H₂O₂ → 2 H₂O + O₂"] : ["sans fer libre, il ne donne pas de •OH"]];
      if (u < UH) return [[[q.vit ? "Et avec la vitamine E ?" : "Le fer en fait un •OH", D.INK]], ["Fe²⁺ + H₂O₂ → Fe³⁺ + OH⁻ + •OH"]];
      return [[["Réaction en chaîne", D.RED]], ["LOO• + LH → LOOH + L• : le voisin est touché", "LOO• + LH → LOOH + L•"]]; }
    /* ---- gestes ---- */
    c.pointer(function(type, z){ var p = V.pt(z), b = null, h = null, i;
      if (st.v === "e"){ (G.pl || []).forEach(function(q, j){ if (Math.abs(p.x - q[0]) < q[2] && (b === null || Math.abs(p.x - q[0]) < Math.abs(p.x - G.pl[b][0]))) b = j; }); var surJ = G.jt && Math.hypot(p.x - G.jt[0], p.y - G.jt[1]) < 30, pres = b !== null && Math.abs(p.y - G.pl[b][1]) < 55;
        if (type === "move") c.cv.style.cursor = surJ ? "grab" : pres ? "pointer" : "default"; if (type === "down"){ if (surJ){ stop(); st.drag = true; } else if (pres){ stop(); pas(b); } } if (type === "drag" && st.drag && b !== null) pas(b); }
      else { for (i in G.ob) if (D.inBox(G.ob[i], p, 4)) h = i; if (type === "move") c.cv.style.cursor = h ? "pointer" : "default"; if (type === "down" && h){ stop(); st.cf[h] = !st.cf[h]; st.u = 0; vue(); } }
      if (type === "up") st.drag = false; if (type !== "move") k.redraw(); });
    /* ---- dessin des molécules ---- */
    function bille(ctx, x, y, r, col){ D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.08, [[0, D.shade(col, 0.55)], [0.42, col], [1, D.shade(col, -0.38)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.28)"; ctx.lineWidth = 0.9; ctx.stroke(); }); }
    function signe(ctx, x, y, r, t){ D.raw(ctx, function(){ D.line(ctx, [[x - r * 0.45, y], [x + r * 0.45, y]], "#3b2700", Math.max(1.5, r * 0.2)); if (t) D.line(ctx, [[x, y - r * 0.45], [x, y + r * 0.45]], "#3b2700", Math.max(1.5, r * 0.2)); }); }
    function elec(ctx, x, y, r){ bille(ctx, x, y, r, CO.e); signe(ctx, x, y, r); }
    /* A : [élément, x, y] en ångströms ; radical : point noir, charge : − */
    var H2O = [["O", 0, 0], ["H", 0.78, 0.55], ["H", -0.78, 0.55]];
    var MO = [[["O", -0.6, 0], ["O", 0.6, 0]], [["O", -0.66, 0], ["O", 0.66, 0]], [["H", -1.0, -0.9], ["O", -0.72, 0], ["O", 0.72, 0], ["H", 1.0, 0.9]], [["O", -0.1, 0], ["H", 0.82, -0.2]], H2O];
    function atomes(ctx, A, x, y, s, a){ var ca = Math.cos(a), sa = Math.sin(a), o = A.filter(function(q){ return q[0] === "O"; }); function P(q){ return [x + (q[1] * ca - q[2] * sa) * s, y + (q[1] * sa + q[2] * ca) * s]; }
      D.raw(ctx, function(){ if (o.length > 1) D.line(ctx, [P(o[0]), P(o[1])], "#8794a6", s * 0.26); A.forEach(function(q){ if (q[0] === "H"){ var b = o[0]; o.forEach(function(w){ if (Math.hypot(w[1] - q[1], w[2] - q[2]) < Math.hypot(b[1] - q[1], b[2] - q[2])) b = w; }); D.line(ctx, [P(b), P(q)], "#8794a6", s * 0.2); } }); });
      A.slice().sort(function(u, v){ return (u[0] === "O") - (v[0] === "O"); }).forEach(function(q){ var p = P(q); bille(ctx, p[0], p[1], s * (q[0] === "O" ? 0.56 : 0.36), CO[q[0]]); }); return P(o[0]); }
    function mol(ctx, n, x, y, s, a){ if (n === 4){ atomes(ctx, H2O, x - s * 0.95, y, s * 0.86, a * 0.6); atomes(ctx, H2O, x + s * 0.95, y + s * 0.2, s * 0.86, -a * 0.6); return; } var o = atomes(ctx, MO[n], x, y, s, a);
      if (n === 1 || n === 3) D.disc(ctx, o[0] - Math.cos(a) * s * 0.82, o[1] - Math.sin(a) * s * 0.82, Math.max(2.4, s * 0.13), D.INK); if (n === 1) D.T(ctx, "−", x + s * 1.35, y - s * 0.62, {s: Math.max(14, s * 0.8), w: 800, c: D.BLUE}); }
    function halo(ctx, x, y, r, col, a){ if (a <= 0) return; D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, x, y, 0, r, [[0, D.rgba(col, 0.5 * a)], [1, D.rgba(col, 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }); }
    /* ---- scène 1 : l'escalier ---- */
    function escalier(ctx, W, mob){ var n = st.n, f = st.f, on = demo.on, i, dk = D.dk(ctx), x0 = 52, dx = (W - 20 - x0) / 5, hw = dx * 0.43, e = E2(uu(f, 0.45, 1)); D.card(ctx, 10, 90, W - 20, 520);
      function X(j){ return x0 + dx * (j + 0.5); } function Y(v){ return 181 + (erCum(1) - v) * 1.128; }
      D.T(ctx, "énergie ΔG' (kJ/mol)", 22, 108, {s: 13.5, w: 800, a: "left"}); D.fit(ctx, ["à pH 7", ""], W - 22, 108, 60, {s: 13, w: 700, c: D.MUT, a: "right"});
      [0, -100, -200, -300].forEach(function(v){ D.raw(ctx, function(){ D.line(ctx, [[x0 - 4, Y(v)], [W - 20, Y(v)]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.09)", 1); }); D.T(ctx, v === 0 ? "0" : "−" + (-v), x0 - 9, Y(v), {s: 12.4, w: 600, c: D.MUT, a: "right"}); });
      G.pl = []; var ms = mob ? 14.5 : 24, tot = on ? n : 4;
      for (i = 0; i < 5; i++){ var x = X(i), y = Y(erCum(i)), vu = i < n || !on || (i === n && e >= 1) || i === 0, cur = i === n; G.pl.push([x, y, dx / 2]); if (!vu && i < 4 && (i > tot || e < 0.5)) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = i === n ? 1 - 2 * e : 1; ctx.setLineDash([5, 4]); ctx.strokeStyle = dk ? "#5b7196" : "#a9b6c6"; ctx.lineWidth = 1.5; D.rr(ctx, x - hw, y, hw * 2, 9, 3.5); ctx.stroke(); ctx.setLineDash([]); D.T(ctx, "?", x, y + 23, {s: 15, w: 800, c: dk ? "#8397b5" : "#8a9bb2"}); ctx.restore(); }); if (!vu && i > tot) continue; ctx.save(); ctx.globalAlpha = vu ? 1 : i === n ? uu(e, 0.5, 1) : 0;
        D.raw(ctx, function(){ var cb = cur ? D.nt(ctx, i === 1 ? D.RED : i ? D.GREEN : D.BLUE) : dk ? "#4b6084" : "#8a9bb2"; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } ctx.fillStyle = D.lin(ctx, 0, y, 0, y + 9, [[0, D.shade(cb, 0.2)], [1, D.shade(cb, -0.15)]]); D.rr(ctx, x - hw, y, hw * 2, 9, 3.5); ctx.fill(); ctx.restore(); });
        D.T(ctx, SP1[i], x, y + 23, {s: mob ? 14 : 16, w: 800, c: cur ? i === 1 ? D.RED : i ? D.GREEN : D.BLUE : D.INK}); if (i === 3) D.T(ctx, "+ H₂O", x, y + 39, {s: 12.6, w: 700, c: D.MUT});
        if (!cur || f >= 1 && !st.drag) { ctx.globalAlpha *= cur ? 0 : i === n - 1 ? 0.5 * e : 0.5; mol(ctx, i, x, y - ms * 1.15, ms * (i === 4 ? 0.8 : 1), Math.sin(st.T * 0.9 + i) * 0.22); } ctx.restore(); }
      /* flèches entre les marches et potentiels */
      for (i = 1; i < 5; i++){ if (on && (i > n || i === n && f < 1)) continue; var xa = X(i - 1) + dx * 0.5, ya = Y(erCum(i - 1)) + 4, yb = Y(erCum(i)) + 4, ct = i === n, cc = ct ? i === 1 ? D.RED : D.GREEN : D.MUT, d = yb > ya ? 1 : -1; if (Math.abs(yb - ya) > 20) D.arrow(ctx, xa, ya, xa, yb - d * 1, cc, ct ? 3 : 2, 9);
        var px = i === 1 ? X(0) : i === 2 ? X(2) + dx * 0.08 : i === 3 ? X(4) + 2 : xa - 8, py = i === 1 ? Y(0) + 46 : i === 2 ? Y(erCum(1)) + 22 : i === 3 ? Y(erCum(3)) - 14 : mob ? 381 : Y(-205); if (i === 2) px = X(2) + (mob ? 6 : 0); D.tag(ctx, es(i), i === 4 ? px : D.clamp(px, 50, W - 48), py, {s: mob ? 13 : 15, c: cc, a: i === 4 ? "right" : "center"}); }
      /* la molécule qu'on fait avancer */
      var jx = D.lerp(X(Math.max(0, n - 1)), X(n), e), ja = Y(erCum(Math.max(0, n - 1))), jb = Y(erCum(n)), jy = D.lerp(ja, jb, n > 1 ? e * e : e) - ms * 1.15 - 16 * Math.sin(Math.PI * e) * (n ? 1 : 0); G.jt = [jx, jy]; halo(ctx, jx, jy, ms * 2.4, n === 3 || n === 1 ? D.RED : D.BLUE, n === 3 ? 1 : 0.55); mol(ctx, e >= 0.5 ? n : Math.max(0, n - 1), jx, jy, ms * (n === 4 ? 0.8 : 1), Math.sin(st.T * 0.9 + n) * 0.22); if (!on) D.appel(ctx, jx, jy, ms * 1.5, D.BLUE, st.T);
      /* gros plan : la molécule reçoit l'électron */
      var zx = 62, z1 = X(4) - hw - (mob ? 14 : 92), zw = D.lerp(W - 22, z1, on ? n < 4 ? 0 : E2(uu(f, 0, 0.4)) : 1) - zx, zy = 400, zh = 198, cx = zx + zw * 0.5, cy = zy + 104, s = Math.min(mob ? 34 : 46, zw / 5.4), g = uu(f, 0, 0.45), av = n > 0 && f < 0.45, m = av ? n - 1 : n, al = av ? 1 : uu(f, 0.45, 0.6);
      D.raw(ctx, function(){ D.rr(ctx, zx, zy, zw, zh, 12); ctx.fillStyle = dk ? "#1d2f4b" : "#eef4fb"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.25)" : "rgba(26,95,168,.2)"; ctx.lineWidth = 1; ctx.stroke(); });
      D.T(ctx, mob ? "électrons" : "électrons reçus", zx + 12, zy + 18, {s: 13.5, w: 800, a: "left"}); for (i = 0; i < 4; i++){ var ex = zx + zw - 20 - (3 - i) * 24, don = i < n - (av ? 1 : 0) || i === n - 1 && !av; if (don) elec(ctx, ex, zy + 19, 8.5); else D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#6d83a6" : "#9aa8ba"; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(ex, zy + 19, 8, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); }); }
      ctx.save(); D.rr(ctx, zx, zy, zw, zh, 12); ctx.clip(); if (!av && f < 1) halo(ctx, cx, cy, s * 2.9, n === 1 || n === 3 ? "#e0533f" : "#ffd84a", 1 - uu(f, 0.5, 1)); if (m === 3) halo(ctx, cx - s * 1.4, cy, s * 1.9, "#e0533f", 0.55 + 0.25 * Math.sin(st.T * 4)); ctx.restore(); ctx.save(); ctx.globalAlpha = al; var a = Math.sin(st.T * 0.7) * 0.2; if (m === 3){ mol(ctx, 3, cx - s * 1.4, cy, s, a); atomes(ctx, H2O, cx + s * 1.5, cy, s * 0.8, -a); } else mol(ctx, m, cx, cy, s, a); ctx.restore();
      if (av){ var q = E2(g), nh = HP[n]; elec(ctx, D.lerp(zx + 24, cx - s * 0.9, q), D.lerp(zy + 52, cy - s * 0.35, q), 9); for (i = 0; i < nh; i++){ var hx = D.lerp(zx + zw - 24, cx + s * 0.9, q), hy = D.lerp(zy + 52 + i * 30, cy - s * 0.3 + i * 14, q); bille(ctx, hx, hy, 9.5, CO.H); signe(ctx, hx, hy, 8.5, true); } }
      ctx.save(); ctx.globalAlpha = al; var nm = m === 3 ? ["radical •OH et une molécule d'eau", "radical •OH + H₂O"] : m === 4 ? ["2 molécules d'eau : c'est fini", "2 molécules d'eau"] : [NOM[m] + " " + SP1[m], NOM[m]]; D.fit(ctx, nm, cx, zy + zh - 17, zw - 16, {s: 15, w: 800, c: m === 1 || m === 3 ? D.RED : m === 4 ? D.GREEN : D.INK}); ctx.restore(); }
    /* ---- scène 2 : la membrane ---- */
    function membrane(ctx, W, mob){ var q = st.cf, u = st.u, z = chaine(), dk = D.dk(ctx), i, N = ER_N, sp = (W - 44) / N, r = Math.min(13, sp * 0.43), yh = 380, yb = 558, lt = 82; D.card(ctx, 10, 90, W - 20, 520); function X(j){ return 22 + sp * (j + 0.5); }
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 11, 91, W - 22, 518, 12); ctx.clip(); ctx.fillStyle = dk ? "rgba(90,140,200,.13)" : "rgba(196,221,243,.34)"; ctx.fillRect(11, 91, W - 22, yh - 91); ctx.fillRect(11, yb, W - 22, 60); ctx.restore(); });
      /* mitochondrie */
      var mx = mob ? 66 : 96, my = mob ? 160 : 164, ma = mob ? 44 : 72, mb = mob ? 27 : 42; D.raw(ctx, function(){ ctx.save(); ctx.translate(mx, my); ctx.rotate(-0.1); ctx.fillStyle = D.rad(ctx, -ma * 0.3, -mb * 0.4, 2, ma * 1.1, dk ? [[0, "#c9776f"], [1, "#7d3c3c"]] : [[0, "#f6c3ba"], [1, "#d98377"]]); ctx.beginPath(); ctx.ellipse(0, 0, ma, mb, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#e7a79f" : "#a84c40"; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1.8; ctx.beginPath(); for (var j = -2; j <= 2; j++){ var xc = j * ma * 0.33, h = mb * 0.95 * Math.sqrt(1 - Math.pow(j * 0.33, 2)) * 0.8; ctx.moveTo(xc, j % 2 ? h : -h); ctx.lineTo(xc, j % 2 ? -h * 0.35 : h * 0.35); } ctx.stroke(); ctx.restore(); });
      D.T(ctx, "mitochondrie", Math.max(mx, 24 + D.tw(ctx, "mitochondrie", 13, 700) / 2), my + mb + 16, {s: 13, w: 700, c: D.MUT});
      /* enzymes, fer, vitamine E : on clique pour les mettre ou les retirer */
      var P0 = [mx + ma - 4, my], PS = [W * (mob ? 0.52 : 0.53), mob ? 158 : 166], PC = [W - (mob ? 54 : 82), mob ? 190 : 204], iF = ER_I0, PF = [X(iF) - r * 0.2, 300], R = mob ? 31 : 44; G.ob = {};
      function enz(id, p, col, nm, on){ D.raw(ctx, function(){ ctx.beginPath(); for (var j = 0; j <= 28; j++){ var an = j / 28 * 6.2832, rr = R * (1 + 0.1 * Math.sin(3 * an + 1) + 0.05 * Math.sin(5 * an)); ctx.lineTo(p[0] + Math.cos(an) * rr, p[1] + Math.sin(an) * rr * 0.86); } ctx.closePath(); if (on){ ctx.fillStyle = D.rad(ctx, p[0] - R * 0.3, p[1] - R * 0.35, 2, R * 1.25, [[0, D.shade(col, 0.45)], [1, col]]); ctx.fill(); } else ctx.setLineDash([5, 4]); ctx.strokeStyle = on ? D.shade(col, -0.25) : dk ? "#8397b5" : "#8a9bb2"; ctx.lineWidth = on ? 1.4 : 1.8; ctx.stroke(); ctx.setLineDash([]); if (!on){ D.line(ctx, [[p[0] - 6, p[1]], [p[0] + 6, p[1]]], dk ? "#a9b8d0" : "#6b7d95", 2.4); D.line(ctx, [[p[0], p[1] - 6], [p[0], p[1] + 6]], dk ? "#a9b8d0" : "#6b7d95", 2.4); } });
        D.T(ctx, nm, p[0], p[1] - R - 7, {s: mob ? 14 : 16, w: 800, c: on ? col : D.MUT}); G.ob[id] = [p[0] - R, p[1] - R - 14, p[0] + R, p[1] + R]; }
      enz("sod", PS, CO.SOD, "SOD", q.sod); enz("cat", PC, CO.CAT, "catalase", q.cat);
      var f3 = z.oh && u >= 4; G.ob.fer = [PF[0] - 34, PF[1] - 15, PF[0] + 15, PF[1] + 15]; if (q.fer) bille(ctx, PF[0], PF[1], mob ? 13 : 16, f3 ? "#a8432a" : CO.FE); else D.raw(ctx, function(){ ctx.setLineDash([4, 3]); ctx.strokeStyle = dk ? "#8397b5" : "#8a9bb2"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(PF[0], PF[1], mob ? 12.5 : 15.5, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); }); D.T(ctx, q.fer ? f3 ? "Fe³⁺" : "Fe²⁺" : "+ fer", PF[0] - (mob ? 18 : 22), PF[1], {s: mob ? 15 : 17, w: 800, c: q.fer ? D.OTX : D.MUT, a: "right"});
      var vt = q.vit ? "vitamine E ✓" : "+ vitamine E", vw = D.tagW(ctx, vt, 13.5), vx = W - 22; D.tag(ctx, vt, vx, 330, {s: 13.5, a: "right", c: q.vit ? D.OTX : D.MUT}); G.ob.vit = [vx - vw, 316, vx, 344];
      /* membrane : deux feuillets de lipides */
      function queue(x, y, dir, col, kk, j){ for (var b = -1; b <= 1; b += 2){ var Q = []; for (var s = 0; s <= 6; s++) Q.push([x + b * r * 0.42 + Math.sin(s * 1.7 + j + b) * r * 0.13 + (kk && b > 0 && s > 3 ? (s - 3) * r * 0.26 : 0), y + dir * (r * 0.8 + s * (lt - r * 0.8) / 6 * (kk && b > 0 ? 0.9 : 1))]); D.raw(ctx, function(){ D.line(ctx, Q, dk ? D.shade(col, 0.08) : col, Math.max(2.2, r * 0.3)); }); } }
      for (i = 0; i < N; i++){ var x = X(i), wb = Math.sin(st.T * 1.1 + i * 0.8) * 1.4, ab = i >= iF && i < iF + z.nd, rad = ab && i === iF + z.nd - 1 && !z.fini; queue(x, yb - wb, -1, CO.tail, false, i + 3); bille(ctx, x, yb - wb, r, CO.tete); if (rad) halo(ctx, x, yh + lt * 0.55, 40, "#ff4a34", 1); queue(x, yh + wb, 1, ab ? rad ? "#d3291c" : CO.abi : CO.tail, ab, i); bille(ctx, x, yh + wb, r, ab ? "#b0532c" : CO.tete);
        if (ab && !rad){ bille(ctx, x + r * 0.5, yh + lt * 0.62, r * 0.36, CO.O); bille(ctx, x + r * 1.05, yh + lt * 0.72, r * 0.36, CO.O); } if (rad) D.disc(ctx, x - r * 0.9, yh + lt * 0.55, 3.2, D.RED); }
      if (q.vit) ER_VITE.forEach(function(v){ var xv = X(v) + sp / 2, use = z.nd >= z.N && z.oh && v === iF + z.N - 1; D.raw(ctx, function(){ D.line(ctx, [[xv, yh + 6], [xv, yh + lt * 0.86]], use ? "#b99a6a" : CO.VE, 3.4); }); bille(ctx, xv, yh + 4, r * 0.84, use ? "#cdb58c" : CO.VE); D.raw(ctx, function(){ D.T(ctx, "E", xv, yh + 4.5, {s: Math.max(12.2, r * 1.1), w: 800, c: use ? "#4c3d22" : "#ffffff"}); }); if (use) halo(ctx, xv, yh + 4, r * 2.2, "#ffd84a", 1 - uu(u, UH + z.N * DL, UH + z.N * DL + 1.2)); });
      /* l'espèce réactive qui voyage */
      var s0 = mob ? 16 : 21, p, sp2, lab, P1 = [PS[0], PS[1] + 1], PI = [W * (mob ? 0.52 : 0.53), mob ? 232 : 252]; function L2(a, b, f){ f = E2(f); return [D.lerp(a[0], b[0], f), D.lerp(a[1], b[1], f)]; }
      if (u < 1.6){ p = L2(P0, q.sod ? P1 : PI, u / 1.5); sp2 = 1; lab = "O₂•⁻"; }
      else if (u < 3.2){ p = L2(q.sod ? P1 : PI, q.cat ? [PC[0], PC[1] + 1] : q.fer ? [PF[0], PF[1] - 40] : [W * 0.62, 276], uu(u, 2.1, 3.2)); sp2 = u < 1.85 ? 1 : 2; lab = u < 1.85 ? "O₂•⁻" : "H₂O₂"; halo(ctx, p[0], p[1], 46, "#ffd84a", 1 - uu(u, 1.85, 2.4)); }
      else if (q.cat){ var g = uu(u, 3.4, 4.2); if (u < 3.4){ p = [PC[0], PC[1] + 1]; sp2 = 2; lab = "H₂O₂"; } else { ctx.save(); atomes(ctx, H2O, PC[0] - 20 - 34 * g, PC[1] + 52 * g + R * 0.4 * g, s0 * 0.85, 0.2); atomes(ctx, H2O, PC[0] - 66 * g, PC[1] + 72 * g + 22 * g, s0 * 0.85, -0.3); mol(ctx, 0, PC[0] + 4 * g, PC[1] + 62 * g, s0 * 0.85, 0.3); ctx.restore(); } }
      else if (!q.fer){ p = L2([W * 0.62, 276], [W * 0.66, 282], uu(u, 3.2, 4.2)); sp2 = 2; lab = "H₂O₂"; }
      else if (u < UH){ if (u < 4){ p = [PF[0], PF[1] - 40]; sp2 = 2; lab = "H₂O₂"; } else { p = L2([PF[0] + 10, PF[1] + 20], [X(iF) + 4, yh + 8], uu(u, 4.1, UH)); sp2 = 3; lab = "•OH"; halo(ctx, p[0], p[1], 44, "#ff4a34", 1); } }
      if (p){ mol(ctx, sp2, p[0], p[1], s0, Math.sin(st.T * 2) * 0.3); var lx = p[0] + s0 * 2.1, tw = D.tw(ctx, lab, 17, 800), g2 = lx + tw > W - 20 || mob && sp2 === 3; D.T(ctx, lab, g2 ? p[0] - s0 * 2.1 : lx, p[1] + (g2 && sp2 === 3 ? 6 : 0), {s: 17, w: 800, c: sp2 === 2 ? D.INK : D.RED, a: g2 ? "right" : "left", halo: true}); }
      /* compteur */
      D.fit(ctx, ["14 lipides d'un feuillet, un seul •OH", "14 lipides, un seul •OH", "14 lipides"], 24, 592, W * 0.45, {s: 13, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "oxydés : " + z.nd, W - 24, 592, {s: 18, w: 800, c: z.nd ? D.RED : z.fini ? D.GREEN : D.INK, a: "right"}); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 440, h = titre(), on = demo.on, n = st.n, z = chaine(), q = st.cf; D.head(ctx, W, h[0], h[1]); if (st.v === "e") escalier(ctx, W, mob); else membrane(ctx, W, mob); V.end();
      /* ---- lectures ---- */
      if (st.v === "e"){ var pr = n > 0 && st.f >= 0.45 && !(on && demo.t < 1.6); ra.set(0, n ? ER_STEPS[n - 1].eq : "départ : O₂"); ra.set(1, !n ? "—" : pr ? es(n) : "?"); ra.set(2, !n ? "—" : pr ? dg(erDG(n - 1)) + " kJ/mol" : "?"); ra.set(3, !n ? "0 kJ/mol" : pr ? dg(erCum(n)) + " kJ/mol" : "?");
        nt(on && demo.t < 1.6 || !n ? "Chaque électron reçu change l'espèce. La marche monte quand l'étape coûte de l'énergie, elle descend quand l'étape en libère. Potentiels E°' à pH 7." : "Étape " + n + " (" + ER_STEPS[n - 1].nom + ") : ΔG' = −F·E°' = −96,485 × " + (ER_STEPS[n - 1].E < 0 ? "(−0,33)" : D.fx(ER_STEPS[n - 1].E, 2)) + " = " + dg(erDG(n - 1)) + " kJ/mol" + (n === 1 ? " : ce premier électron coûte de l'énergie, c'est pourquoi O₂ seul réagit lentement." : ".") + (n === 4 ? " Sur les 4 électrons : " + dg(erCum(4)) + " kJ/mol, soit un E°' moyen de " + D.fx(-erCum(4) / (4 * ER_F), 2) + " V (O₂/H₂O à pH 7)." : ""), n === 1 && pr ? "warn" : ""); }
      else { var vu = z.oh ? st.u >= 4 : z.fini; rb.set(0, !vu ? "?" : z.oh ? "oui, par le fer" : "non"); rb.set(1, z.oh && !z.nd || !z.oh && !z.fini ? "?" : String(z.nd) + (z.fini ? "" : "…")); rb.set(2, !z.fini ? "?" : !q.fer ? "pas de fer, pas de •OH" : q.cat ? "la catalase, en amont" : q.vit ? "la vitamine E" : "rien : elle va au bout");
        nt((!z.fini ? "On suit un seul superoxyde, parti de la mitochondrie." : !q.fer ? "Sans fer libre, H₂O₂ ne donne pas de •OH : la membrane est épargnée." : q.cat ? "La catalase détruit H₂O₂ avant qu'il rencontre le fer : pas de •OH, membrane intacte." + (q.sod ? " SOD et catalase : la paire complète." : "") : q.vit ? "La vitamine E n'empêche pas la première attaque ; elle donne un H au radical LOO• et la chaîne s'arrête après " + z.N + " lipides au lieu de " + erChain(false) + "." : (q.sod ? "La SOD accélère la formation de H₂O₂ mais ne suffit pas : le" : "Le") + " fer fait un •OH, qui arrache un H à un lipide : L•, puis LOO•, qui prend un H au voisin. La chaîne va jusqu'au bout de la rangée dessinée.") + " Modèle de 14 lipides, valeurs d'exemple.", z.fini && z.N ? "warn" : z.fini ? "ok" : ""); } }
    st.n = 0; start(); vue(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.v === "e") st.f = Math.min(1, st.f + dt / F4); else { st.u += dt; if (st.u > UH + 9 * DL + 7) st.u = 0; } render(); }).play();
  }
});
})();
/* </v8 ch-especes-reactives-oxygene> */

/*__CE_SUITE__*/
})();
