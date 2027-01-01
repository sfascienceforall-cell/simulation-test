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
/* Chimie BA1 · chimie organique (lot P2-OC) : ozonolyse, benzène et nuage π, ouverture d'un époxyde, addition nucléophile
   Simulations SFA originales. La 3D est dessinée à la main sur un canevas 2D (projection perspective), sans bibliothèque. */
(function(){
var PI = Math.PI, DEG = PI / 180, FONT = "Mulish, system-ui, sans-serif";

/* ---------- petite algèbre 3D ---------- */
function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
function sub(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function mul(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function len(a){ return Math.sqrt(dot(a, a)); }
function nrm(a){ var l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
function dist(a, b){ return len(sub(a, b)); }
function lerp(a, b, t){ return a + (b - a) * t; }
function lerp3(a, b, t){ return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
function clamp(x, a, b){ return Math.max(a, Math.min(b, x)); }
function ease(t){ t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
function seg01(t, a, b){ return clamp((t - a) / (b - a), 0, 1); }
function rotAx(v, k, ang){ k = nrm(k); var c = Math.cos(ang), s = Math.sin(ang); return add(add(mul(v, c), mul(cross(k, v), s)), mul(k, dot(k, v) * (1 - c))); }
function perpTo(u){ var r = Math.abs(u[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; return nrm(cross(u, r)); }
function slerpD(a, b, t){
  a = nrm(a); b = nrm(b);
  var d = clamp(dot(a, b), -1, 1), om = Math.acos(d);
  if (om < 1e-4) return a;
  if (PI - om < 1e-3) return rotAx(a, perpTo(a), om * t);
  var so = Math.sin(om);
  return add(mul(a, Math.sin((1 - t) * om) / so), mul(b, Math.sin(t * om) / so));
}
function angDeg(u, w){ return Math.acos(clamp(dot(nrm(u), nrm(w)), -1, 1)) / DEG; }
/* trois directions qui complètent un tétraèdre autour d'un atome dont une liaison pointe selon u */
function tetra3(u, ref, ph){
  u = nrm(u);
  var e1 = ref ? sub(ref, mul(u, dot(ref, u))) : null;
  if (!e1 || len(e1) < 1e-3) e1 = perpTo(u);
  e1 = nrm(e1); var e2 = cross(u, e1), out = [];
  for (var q = 0; q < 3; q++){ var p = (ph || 0) + q * 2 * PI / 3; out.push(add(mul(u, -1 / 3), mul(add(mul(e1, Math.cos(p)), mul(e2, Math.sin(p))), Math.sqrt(8) / 3))); }
  return out;
}
/* deux directions sp³ restantes quand deux liaisons (u1, u2) sont posées ; rangées : la 1re du côté de « side » */
function sp3pair(u1, u2, side){
  var d = nrm(mul(add(nrm(u1), nrm(u2)), -1)), n = cross(u1, u2), h = 54.75 * DEG;
  if (len(n) < 1e-4) n = perpTo(u1);
  n = nrm(n); if (side && dot(n, side) < 0) n = mul(n, -1);
  return [nrm(add(mul(d, Math.cos(h)), mul(n, Math.sin(h)))), nrm(add(mul(d, Math.cos(h)), mul(n, -Math.sin(h))))];
}
/* deux directions sp² restantes autour d'une liaison double de direction d, dans le plan qui contient « side » ; la 1re du côté de « side » */
function sp2pair(d, side){
  d = nrm(d); var w = sub(side, mul(d, dot(side, d)));
  w = len(w) < 1e-4 ? perpTo(d) : nrm(w);
  return [nrm(add(mul(d, -0.5), mul(w, 0.866))), nrm(add(mul(d, -0.5), mul(w, -0.866)))];
}
/* configuration R/S : v1, v2, v3 = vecteurs vers les priorités 1, 2, 3 (la 4e quelconque) */
function cipRS(c, p1, p2, p3){ var a = sub(p1, c), b = sub(p2, c), e = sub(p3, c); return dot(a, cross(b, e)) < 0 ? "R" : "S"; }

/* ---------- rendu ---------- */
function shade(hex, f){
  var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(r) + "," + q(g) + "," + q(b) + ")";
}
function rgba(hex, a){ var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")"; }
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
/* glisser = tourner la vue ; hit(type, p) peut intercepter le geste (renvoie true) */
function dragView(c, st, hit){
  var mine = false;
  c.cv.style.touchAction = "none";
  c.pointer(function(type, p){
    if (type === "down"){ mine = !(hit && hit("down", p)); if (mine){ st.lx = p.x; st.ly = p.y; st.drag = true; } return; }
    if (!mine){ if (hit) hit(type, p); return; }
    if (type === "drag" && st.lx != null){ st.a += (p.x - st.lx) * 0.012; st.b = clamp(st.b + (p.y - st.ly) * 0.012, -1.45, 1.45); st.lx = p.x; st.ly = p.y; if (st.onview) st.onview(); }
    if (type === "up"){ st.lx = null; st.drag = false; mine = false; }
  });
}
function respCanvas(k, rDesk, rPhone, h){
  var c = k.canvas(h || 0, {ratio:rDesk}), r0 = c.resize;
  c.resize = function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; c.ratio = w < 480 ? rPhone : rDesk; r0(); };
  c.resize(); return c;
}
function rr(ctx, x, y, w, h, r){ ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
function label(ctx, s, x, y, o){
  o = o || {}; var size = o.size || 12;
  ctx.save(); ctx.font = (o.weight || 700) + " " + size + "px " + FONT; ctx.textAlign = o.align || "center"; ctx.textBaseline = "middle";
  if (o.alpha != null) ctx.globalAlpha = o.alpha;
  if (o.bg){
    var w = ctx.measureText(s).width + 12, h = size + 8, bx = ctx.textAlign === "left" ? x - 6 : ctx.textAlign === "right" ? x - w + 6 : x - w / 2;
    ctx.fillStyle = o.bg; rr(ctx, bx, y - h / 2, w, h, 7); ctx.fill();
    if (o.border){ ctx.strokeStyle = o.border; ctx.lineWidth = 1.2; ctx.stroke(); }
  }
  ctx.fillStyle = o.col || "#2c3a4e"; ctx.fillText(s, x, y); ctx.restore();
}
/* texte sur une ou deux lignes dans une largeur donnée ; renvoie le nombre de lignes */
function wrapLabel(ctx, s, x, y, maxW, o){
  o = o || {}; var size = o.size || 12; ctx.save(); ctx.font = (o.weight || 700) + " " + size + "px " + FONT;
  var words = s.split(" "), lines = [], cur = "";
  words.forEach(function(w){ var tst = cur ? cur + " " + w : w; if (ctx.measureText(tst).width > maxW - 12 && cur){ lines.push(cur); cur = w; } else cur = tst; });
  if (cur) lines.push(cur); ctx.restore();
  lines.forEach(function(L, i){ label(ctx, L, x, y + i * (size + 9), o); });
  return lines.length;
}
function fitSize(ctx, s, maxW, size, weight){ var z = size; ctx.font = (weight || 700) + " " + z + "px " + FONT; while (z > 10 && ctx.measureText(s).width > maxW){ z -= 0.5; ctx.font = (weight || 700) + " " + z + "px " + FONT; } return z; }
function badge(ctx, x, y, t, col, a, r){
  if (a != null && a < 0.03) return;
  r = r || 8.5;
  ctx.save(); ctx.globalAlpha = a == null ? 1 : a; ctx.fillStyle = "#fff"; ctx.strokeStyle = col; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.font = "800 " + Math.round(r * 1.5) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(t, x, y + 0.5); ctx.restore();
}
/* flèche courbe du mécanisme (mouvement d'un doublet) */
function curly(ctx, x0, y0, x1, y1, bend, col, alpha){
  if (!(alpha > 0.03)) return;
  var mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, cx = mx - dy / L * bend, cy = my + dx / L * bend;
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.6; ctx.lineCap = "round";
  ctx.shadowColor = "rgba(255,255,255,.9)"; ctx.shadowBlur = 4;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke();
  var ang = Math.atan2(y1 - cy, x1 - cx);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - 12 * Math.cos(ang - 0.42), y1 - 12 * Math.sin(ang - 0.42)); ctx.lineTo(x1 - 12 * Math.cos(ang + 0.42), y1 - 12 * Math.sin(ang + 0.42)); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function trim(p, q, r0, r1){
  var dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1;
  return [p.x + dx / L * r0, p.y + dy / L * r0, q.x - dx / L * r1, q.y - dy / L * r1];
}
var EL = {C:["#4a5568", 0.40], H:["#e8edf3", 0.25], O:["#d6392f", 0.42], N:["#2f5fd0", 0.41], S:["#d9a520", 0.52], B:["#e39a8f", 0.44], Na:["#8a63d2", 0.50]};
function At(el, p, o){ var a = {el:el, p:p, col:EL[el][0], r:EL[el][1], alpha:1}; if (o) for (var q in o) a[q] = o[q]; return a; }
function bondDraw(ctx, p, q, b, sc, al){
  var dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1, ox = -dy / l, oy = dx / l;
  var w = Math.max(2.2, sc * 0.09) * ((p.s + q.s) / 2) * (b.w || 1);
  var o = b.o || 1, offs = o === 2 ? [-w * 0.85, w * 0.85] : o === 3 ? [-w * 1.35, 0, w * 1.35] : [0], lw = o === 1 ? w : w * 0.6;
  ctx.save(); ctx.globalAlpha = al; ctx.lineCap = "round";
  offs.forEach(function(of){
    var x0 = p.x + ox * of, y0 = p.y + oy * of, x1 = q.x + ox * of, y1 = q.y + oy * of;
    ctx.setLineDash(b.dash ? [lw * 1.5, lw * 1.3] : []);
    ctx.strokeStyle = b.col || "#7d8a9b"; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    if (!b.dash){ ctx.strokeStyle = "rgba(255,255,255,.38)"; ctx.lineWidth = lw * 0.32; ctx.beginPath(); ctx.moveTo(x0 - ox * lw * 0.2, y0 - oy * lw * 0.2); ctx.lineTo(x1 - ox * lw * 0.2, y1 - oy * lw * 0.2); ctx.stroke(); }
  });
  ctx.restore();
}
/* scène 3D : atomes {el,p,col,r,alpha,lab,glow,badge,badgeCol,badgeA}, liaisons {a,b,o,alpha,dash,col}, extra : [{z,f}] */
function drawScene(c, V, atoms, bonds, extra){
  var ctx = c.ctx, items = (extra || []).slice();
  var pr = atoms.map(function(a){ return proj3(a.p, V.st, V.sc, V.cx, V.cy); });
  atoms.forEach(function(a, i){ pr[i].r = Math.max(a.el === "H" ? 3.2 : 5, a.r * V.sc * 0.8 * pr[i].s); });
  bonds.forEach(function(b){
    var A1 = atoms[b.a], B1 = atoms[b.b], p = pr[b.a], q = pr[b.b];
    var al = (b.alpha == null ? 1 : b.alpha) * Math.min(A1.alpha, B1.alpha); if (al < 0.03) return;
    items.push({z:(p.z + q.z) / 2 - 0.05, f:function(){ bondDraw(ctx, p, q, b, V.sc, al); }});
  });
  atoms.forEach(function(a, i){
    if (a.alpha < 0.03) return;
    var p = pr[i], r = p.r;
    items.push({z:p.z, f:function(){
      if (a.glow){ var g = ctx.createRadialGradient(p.x, p.y, r * 0.5, p.x, p.y, r * 2.8); g.addColorStop(0, a.glow); g.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 2.8, 0, 7); ctx.fill(); }
      ball(ctx, p.x, p.y, r, a.col, a.alpha);
      if (a.ring){ ctx.save(); ctx.globalAlpha = a.alpha; ctx.strokeStyle = a.ring; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(p.x, p.y, r + 3, 0, 7); ctx.stroke(); ctx.restore(); }
      if (a.lab && r > 7.5){
        ctx.save(); ctx.globalAlpha = a.alpha; ctx.font = "800 " + Math.round(clamp(r * 0.9, 9, 15)) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.lineWidth = 3; ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.strokeText(a.lab, p.x, p.y); ctx.fillStyle = "#fff"; ctx.fillText(a.lab, p.x, p.y); ctx.restore();
      }
      if (a.badge) badge(ctx, p.x + r * 0.85, p.y - r * 0.85, a.badge, a.badgeCol || "#c0392b", (a.badgeA == null ? 1 : a.badgeA) * a.alpha, 8);
    }});
  });
  items.sort(function(x, y){ return x.z - y.z; });
  items.forEach(function(it){ it.f(); });
  return pr;
}
/* lobe d'orbitale (ellipsoïde vu en projection) : base et direction en 3D, longueur L et demi-largeur w en Å */
function lobeItem(ctx, V, base, dir, L, w, col, alpha, z0){
  var P0 = proj3(base, V.st, V.sc, V.cx, V.cy), P1 = proj3(add(base, mul(dir, L)), V.st, V.sc, V.cx, V.cy), Pm = proj3(add(base, mul(dir, L * 0.55)), V.st, V.sc, V.cx, V.cy);
  return {z:Pm.z + (z0 || 0), f:function(){
    if (alpha < 0.02) return;
    var ax = P1.x - P0.x, ay = P1.y - P0.y, la = Math.hypot(ax, ay), ww = w * V.sc * Pm.s, a = Math.max(la * 0.52, ww), an = Math.atan2(ay, ax);
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(P0.x + ax * 0.55, P0.y + ay * 0.55); ctx.rotate(an);
    var g = ctx.createRadialGradient(-a * 0.25, -ww * 0.35, ww * 0.1, 0, 0, Math.max(a, ww) * 1.05);
    g.addColorStop(0, shade(col, 0.6)); g.addColorStop(0.55, col); g.addColorStop(1, shade(col, -0.35));
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, a, ww, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = shade(col, -0.45); ctx.globalAlpha = alpha * 0.5; ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
  }};
}
/* nuage diffus (somme de taches floues) le long d'une courbe 3D */
function cloudItems(ctx, V, pts, rad, col, alpha, zOff){
  return pts.map(function(P3){
    var P = proj3(P3, V.st, V.sc, V.cx, V.cy), R = rad * V.sc * P.s;
    return {z:P.z + (zOff || 0), f:function(){
      if (alpha < 0.02) return;
      var g = ctx.createRadialGradient(P.x, P.y, 1, P.x, P.y, R);
      g.addColorStop(0, rgba(col, 0.30 * alpha)); g.addColorStop(0.6, rgba(col, 0.14 * alpha)); g.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(P.x, P.y, R, 0, 7); ctx.fill();
    }};
  });
}
function bgScene(ctx, W, H, c0, c1){
  var bg = ctx.createRadialGradient(W * 0.5, H * 0.42, 10, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
  bg.addColorStop(0, c0 || "#ffffff"); bg.addColorStop(1, c1 || "#e3e9f3"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
}
function seeded(n, seed){ var sd = seed || 7, out = []; function rnd(){ sd = (sd * 16807) % 2147483647; return sd / 2147483647; } for (var i = 0; i < n; i++) out.push({x:rnd(), y:rnd(), r:rnd() * 6.28, k:rnd()}); return out; }
/* petites molécules de solvant qui dérivent en fond (eau, méthanol…) */
function solvent(ctx, box, list, t, alpha, kind){
  ctx.save(); ctx.globalAlpha = alpha || 0.14;
  list.forEach(function(m){
    var x = box.x + (m.x + 0.012 * Math.sin(t * 0.4 + m.r * 5)) * box.w, y = box.y + (m.y + 0.012 * Math.cos(t * 0.33 + m.r * 7)) * box.h;
    ctx.save(); ctx.translate(x, y); ctx.rotate(m.r + t * 0.1);
    if (kind === "meoh"){ ctx.fillStyle = "#4a5568"; ctx.beginPath(); ctx.arc(-6, 0, 5.5, 0, 7); ctx.fill(); }
    ctx.fillStyle = "#d6392f"; ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, 7); ctx.fill();
    ctx.fillStyle = "#9aa6b6"; ctx.beginPath(); ctx.arc(5.5, 4.5, 3.3, 0, 7); if (kind !== "meoh") ctx.arc(-5.5, 4.5, 3.3, 0, 7); ctx.fill(); ctx.restore();
  });
  ctx.restore();
}
function plotFrame(c, o){
  var ctx = c.ctx, ax = {L:o.l || 40, R:c.W - (o.r || 14), T:o.t || 22, B:c.H - (o.b || 26)};
  ax.X = function(x){ return ax.L + (x - o.x0) / (o.x1 - o.x0) * (ax.R - ax.L); };
  ax.Y = function(y){ return ax.B - (y - o.y0) / (o.y1 - o.y0) * (ax.B - ax.T); };
  ctx.save(); ctx.fillStyle = "#fbfcfe"; ctx.fillRect(0, 0, c.W, c.H); ctx.restore();
  return ax;
}
var MA = {C:12.011, H:1.008, N:14.007, O:15.999, S:32.06};
function molM(el){ var m = 0; for (var q in el) m += el[q] * MA[q]; return m; }
function F(x, d){ x += (x < 0 ? -1 : 1) * 1e-9; var s = (Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x).toFixed(d); return s.replace("-", "−").replace(".", ","); }
var SUBD = "₀₁₂₃₄₅₆₇₈₉";
function fBrute(el){ var s = ""; ["C", "H", "N", "O", "S"].forEach(function(e){ var n = el[e]; if (n) s += e + (n > 1 ? String(n).split("").map(function(d){ return SUBD[+d]; }).join("") : ""); }); return s; }

/* ---------- décor de laboratoire (verrerie en volume) ---------- */
/* ballon à fond rond : centre de la panse (x, y), rayon R ; o : {liq, level, t, bath, bathCol, bubbles, neck} */
function flask(ctx, x, y, R, o){
  o = o || {}; var t = o.t || 0;
  ctx.save();
  if (o.bath){   /* vase Dewar (bain réfrigérant) */
    var bw = R * 2.9, bh = R * 2.1, bx = x - bw / 2, by = y - R * 0.35;
    var gb = ctx.createLinearGradient(bx, 0, bx + bw, 0); gb.addColorStop(0, "#8d99a8"); gb.addColorStop(0.18, "#e9eef4"); gb.addColorStop(0.5, "#b9c4d1"); gb.addColorStop(0.85, "#eef2f6"); gb.addColorStop(1, "#7f8b9a");
    ctx.fillStyle = gb; rr(ctx, bx, by, bw, bh, [4, 4, R * 0.5, R * 0.5]); ctx.fill();
    ctx.fillStyle = o.bathCol || "rgba(214,228,245,.95)"; rr(ctx, bx + 5, by + 6, bw - 10, bh - 12, [3, 3, R * 0.45, R * 0.45]); ctx.fill();
    /* fumée de carboglace */
    for (var f = 0; f < 5; f++){
      var fx = bx + bw * (0.15 + 0.17 * f) + 4 * Math.sin(t * 0.7 + f), fy = by - 4 - 10 * ((t * 0.25 + f * 0.21) % 1);
      var gf = ctx.createRadialGradient(fx, fy, 1, fx, fy, R * 0.45); gf.addColorStop(0, "rgba(255,255,255,.75)"); gf.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gf; ctx.beginPath(); ctx.arc(fx, fy, R * 0.45, 0, 7); ctx.fill();
    }
    /* morceaux de glace carbonique */
    ctx.fillStyle = "rgba(255,255,255,.85)";
    for (f = 0; f < 7; f++){ ctx.beginPath(); ctx.arc(bx + 12 + f * (bw - 24) / 6, by + bh * 0.55 + 5 * Math.sin(f * 2.3), R * 0.11, 0, 7); ctx.fill(); }
  }
  /* col */
  var nw = R * 0.36, nh = R * 1.25;
  var gn = ctx.createLinearGradient(x - nw / 2, 0, x + nw / 2, 0); gn.addColorStop(0, "rgba(160,185,210,.55)"); gn.addColorStop(0.35, "rgba(255,255,255,.75)"); gn.addColorStop(1, "rgba(140,165,195,.55)");
  ctx.fillStyle = gn; ctx.fillRect(x - nw / 2, y - R * 0.92 - nh, nw, nh);
  ctx.strokeStyle = "rgba(90,110,135,.75)"; ctx.lineWidth = 1.4; ctx.strokeRect(x - nw / 2, y - R * 0.92 - nh, nw, nh);
  /* panse : liquide puis verre */
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip();
  var lvl = y + R - 2 * R * (o.level == null ? 0.55 : o.level);
  var gl = ctx.createLinearGradient(0, lvl, 0, y + R); gl.addColorStop(0, rgba(o.liq || "#dfe9f5", 0.75)); gl.addColorStop(1, rgba(o.liq || "#dfe9f5", 0.98));
  ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(x - R, lvl);
  for (var q = 0; q <= 20; q++) ctx.lineTo(x - R + q * R / 10, lvl + 1.5 * Math.sin(t * 2 + q * 0.9));
  ctx.lineTo(x + R, y + R); ctx.lineTo(x - R, y + R); ctx.fill();
  if (o.bubbles){
    for (q = 0; q < 9; q++){
      var ph = (t * 0.9 + q * 0.37) % 1, bx2 = x + (q % 3 - 1) * R * 0.12 + 3 * Math.sin(t * 3 + q), by2 = y + R * 0.7 - ph * (y + R * 0.7 - lvl);
      ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.fillStyle = rgba(o.bubbleCol || "#cfe0ff", 0.55); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(bx2, by2, 1.5 + 2.2 * (1 - ph), 0, 7); ctx.fill(); ctx.stroke();
    }
  }
  ctx.restore();
  var gg = ctx.createRadialGradient(x - R * 0.4, y - R * 0.45, R * 0.05, x, y, R * 1.05);
  gg.addColorStop(0, "rgba(255,255,255,.55)"); gg.addColorStop(0.5, "rgba(255,255,255,.06)"); gg.addColorStop(1, "rgba(120,150,185,.35)");
  ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(90,110,135,.8)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, R, -PI / 2 + 0.19, 3 * PI / 2 - 0.19); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(x, y, R * 0.8, PI * 1.1, PI * 1.35); ctx.stroke();
  ctx.restore();
}
/* loupe : cadre arrondi qui « grossit » un point du ballon */
function loupe(ctx, box, from, col){
  ctx.save();
  ctx.fillStyle = rgba(col || "#3b6ec2", 0.07);
  ctx.beginPath(); ctx.moveTo(from[0], from[1]); ctx.lineTo(box.x, box.y + 14); ctx.lineTo(box.x, box.y + box.h - 14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(col || "#3b6ec2", 0.35); ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(from[0], from[1]); ctx.lineTo(box.x, box.y + 14); ctx.moveTo(from[0], from[1]); ctx.lineTo(box.x, box.y + box.h - 14); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(from[0], from[1], 5, 0, 7); ctx.strokeStyle = rgba(col || "#3b6ec2", 0.8); ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
}
function loupeFrame(ctx, box, c0, c1){
  ctx.save(); ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 3;
  rr(ctx, box.x, box.y, box.w, box.h, 18);
  var g = ctx.createRadialGradient(box.x + box.w * 0.5, box.y + box.h * 0.42, 10, box.x + box.w * 0.5, box.y + box.h * 0.5, Math.max(box.w, box.h) * 0.75);
  g.addColorStop(0, c0 || "#ffffff"); g.addColorStop(1, c1 || "#e6edf6"); ctx.fillStyle = g; ctx.fill();
  ctx.shadowColor = "transparent"; ctx.strokeStyle = "rgba(120,140,165,.55)"; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();
}
function clipBox(ctx, box){ ctx.save(); rr(ctx, box.x, box.y, box.w, box.h, 18); ctx.clip(); }

/* ====================================================================== */
/* 1. Ozonolyse : couper la double liaison                                 */
/* ====================================================================== */
/* a : substituants du carbone Ca (côté gauche), b : ceux de Cb ; ordre [vers +z, vers −z] */
var OZA = {
  mb2:{n:"2-méthylbut-2-ène", f:"(CH₃)₂C=CH–CH₃", el:{C:5, H:10}, a:["CH3", "CH3"], b:["CH3", "H"],
    pA:{red:["propanone", {C:3, H:6, O:1}], ox:["propanone", {C:3, H:6, O:1}]}, pB:{red:["éthanal", {C:2, H:4, O:1}], ox:["acide éthanoïque", {C:2, H:4, O:2}]}},
  b2e:{n:"(E)-but-2-ène", f:"CH₃–CH=CH–CH₃", el:{C:4, H:8}, a:["CH3", "H"], b:["H", "CH3"],
    pA:{red:["éthanal", {C:2, H:4, O:1}], ox:["acide éthanoïque", {C:2, H:4, O:2}]}, pB:{red:["éthanal", {C:2, H:4, O:1}], ox:["acide éthanoïque", {C:2, H:4, O:2}]}},
  dmb:{n:"2,3-diméthylbut-2-ène", f:"(CH₃)₂C=C(CH₃)₂", el:{C:6, H:12}, a:["CH3", "CH3"], b:["CH3", "CH3"],
    pA:{red:["propanone", {C:3, H:6, O:1}], ox:["propanone", {C:3, H:6, O:1}]}, pB:{red:["propanone", {C:3, H:6, O:1}], ox:["propanone", {C:3, H:6, O:1}]}},
  mp:{n:"méthylpropène", f:"(CH₃)₂C=CH₂", el:{C:4, H:8}, a:["CH3", "CH3"], b:["H", "H"],
    pA:{red:["propanone", {C:3, H:6, O:1}], ox:["propanone", {C:3, H:6, O:1}]}, pB:{red:["méthanal", {C:1, H:2, O:1}], ox:["acide méthanoïque", {C:1, H:2, O:2}]}}
};
/* étapes : s ∈ [0, 6] */
var OZ_STEPS = ["L'ozone s'approche de la double liaison", "Cycloaddition : l'ozone s'additionne sur C=C", "Molozonide (trioxolane primaire), très instable",
  "Il se coupe : un carbonyle + un oxyde de carbonyle", "Les deux fragments se retournent", "Ils se recombinent : ozonide (1,2,4-trioxolane)", "Traitement : la liaison O–O est coupée", "Produits : deux composés carbonylés"];
function ozKey(s){
  /* positions des 5 atomes du cœur (Ca, Cb, Oa, Ob, Oc) et des réactifs selon l'étape s */
  var Rp = 1.225, cy = 0.25;
  function pent(an){ return [Rp * Math.cos(an * DEG), cy + Rp * Math.sin(an * DEG), 0]; }
  function polar(o, L, an, z){ return [o[0] + L * Math.cos(an * DEG), o[1] + L * Math.sin(an * DEG), (o[2] || 0) + (z || 0)]; }
  var K = [];
  /* K0 : ozone loin */
  K[0] = {Ca:[-0.67, 0, 0], Cb:[0.67, 0, 0], Oa:[-1.09, 4.2, 0.3], Ob:[1.09, 4.2, 0.3], Oc:[0, 4.87, 0.3]};
  K[1] = {Ca:[-0.67, 0, 0], Cb:[0.67, 0, 0], Oa:[-1.09, 2.35, 0], Ob:[1.09, 2.35, 0], Oc:[0, 3.02, 0]};
  K[2] = {Ca:[-0.77, 0, 0], Cb:[0.77, 0, 0], Oa:[-1.15, 1.38, 0], Ob:[1.15, 1.38, 0], Oc:[0, 2.25, 0.35]};
  var A3 = [-2.15, 0.35, 0], B3 = [2.05, 0.2, 0], Ob3 = polar(B3, 1.28, 72);
  K[3] = {Ca:A3, Oa:polar(A3, 1.22, 105), Cb:B3, Ob:Ob3, Oc:polar(Ob3, 1.28, 140)};
  var A4 = [-2.5, -0.55, 0], B4 = [2.0, -0.35, 0], Ob4 = polar(B4, 1.28, 102);
  K[4] = {Ca:A4, Oa:polar(A4, 1.22, 324), Cb:B4, Ob:Ob4, Oc:polar(Ob4, 1.28, 172)};
  K[5] = {Ca:pent(-162), Cb:pent(-18), Oa:pent(-90), Ob:pent(54), Oc:pent(126)};
  var A6 = [-2.7, 0.1, 0], B6 = [2.6, -0.6, 0];
  K[6] = {Ca:A6, Oc:polar(A6, 1.22, 72), Cb:B6, Oa:polar(B6, 1.22, 216), Ob:[4.0, 1.6, 0.4]};
  var i = Math.min(5, Math.floor(s)), u = ease(s - i), P = {}, k;
  for (k in K[0]) P[k] = lerp3(K[i][k], K[i + 1][k], u);
  if (i === 3){   /* le carbonyle tourne d'un bloc autour de Ca (105° → 324°, par la gauche) */
    var an = lerp(105, 324, u);
    P.Oa = polar(P.Ca, 1.22, an, 0.9 * Math.sin(PI * u));
  }
  if (i === 5){   /* le traitement retire Ob : il suit le réactif (S ou H₂O) */
    var u1 = ease(seg01(s, 5, 5.45)), u2 = ease(seg01(s, 5.5, 6));
    var ObZ = K[5].Ob, ObOut = [4.0, 1.6, 0.4];
    P.Ob = lerp3(ObZ, ObOut, u2);
    P.Ca = lerp3(K[5].Ca, K[6].Ca, u2); P.Cb = lerp3(K[5].Cb, K[6].Cb, u2);
    var aC = lerp(126 - 162 + 198, 72, u2);   /* direction Ca → Oc */
    P.Oc = polar(P.Ca, lerp(1.44, 1.22, u2), lerp(108, 72, u2));
    P.Oa = polar(P.Cb, lerp(1.44, 1.22, u2), lerp(234, 216, u2));
    P.u1 = u1; P.u2 = u2; void aC;
  }
  return P;
}
/* <v8 org-ozonolyse> */
(function(){
var D = SFA.LX8;
/* refonte vague 11 (01/01/2027) : les molécules en grand, qu'on tourne ; l'ozone se fixe, la molécule se coupe, l'ozonide s'ouvre, un O reste au bout de chaque morceau ; la formule développée suit sous la scène, frise à glisser */
/* petit moteur 3D dessiné à la main (vague 9) : boules, bâtons en volume, lobes d'orbitales, flèches courbes, charges ; nuit comprise */
var G3 = (function(){
  var G = {}, VIO = "#6a48d0";
  function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; } function sub(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function mul(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a){ return Math.sqrt(dot(a, a)); } function nrm(a){ return mul(a, 1 / (len(a) || 1)); } function mix(a, b, u){ return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  G.add = add; G.sub = sub; G.mul = mul; G.dot = dot; G.cross = cross; G.len = len; G.nrm = nrm; G.mix = mix;
  /* rotation de v autour de l'axe unitaire k */
  G.tour = function(v, k, w){ var c = Math.cos(w), s = Math.sin(w); return add(add(mul(v, c), mul(cross(k, v), s)), mul(k, dot(k, v) * (1 - c))); };
  /* couleurs le jour, la nuit ; rayon dessiné (Å) */
  var EL = G.EL = {C:["#5a6577", "#8794a9", 0.38], H:["#eef1f5", "#eef1f5", 0.25], O:["#d63a2f", "#e2574c", 0.38], N:["#3566c4", "#5b8df0", 0.38], Me:["#6f7b8e", "#8794a9", 0.56], R:["#8a95a6", "#8794a9", 0.5]};
  function rot(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; }
  G.rot = rot; G.pr = function(V, p){ var r = rot(V.o ? sub(p, V.o) : p, V.a, V.b), s = 1 / (1 - r[2] * 0.022); return {x:V.cx + r[0] * V.sc * s, y:V.cy - r[1] * V.sc * s, z:r[2], s:s}; };
  G.ball = function(ctx, x, y, r, col){ if (r < 0.4) return; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.35, [[0, D.shade(col, 0.66)], [0.4, col], [1, D.shade(col, -0.46)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.28)"; ctx.lineWidth = 0.8; ctx.stroke(); };
  G.stick = function(ctx, a, b, w, col, dash){ var dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy); if (L < 0.5) return; var nx = -dy / L * w / 2, ny = dx / L * w / 2, k = nx + ny < 0 ? 1 : -1; ctx.strokeStyle = D.lin(ctx, a.x + nx * k, a.y + ny * k, a.x - nx * k, a.y - ny * k, [[0, D.shade(col, -0.12)], [0.3, D.shade(col, 0.5)], [0.65, col], [1, D.shade(col, -0.45)]]); ctx.lineWidth = w; ctx.lineCap = "butt"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); if (dash) ctx.setLineDash([]); };
  /* contour projeté d'un ellipsoïde : centre c, demi-axes A (trois vecteurs) */
  G.ell = function(V, c, A){ var P = G.pr(V, c), a = 0, b = 0, d = 0; A.forEach(function(v){ var r = rot(v, V.a, V.b); a += r[0] * r[0]; b += r[0] * r[1]; d += r[1] * r[1]; }); var t = (a + d) / 2, q = Math.sqrt((a - d) * (a - d) / 4 + b * b), k = V.sc * P.s; return {x:P.x, y:P.y, z:P.z, rx:Math.sqrt(t + q) * k, ry:Math.sqrt(Math.max(0.0004, t - q)) * k, an:-0.5 * Math.atan2(2 * b, a - d)}; };
  G.lobe = function(ctx, e, col, al){ if (al < 0.02) return; ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(e.an); ctx.scale(1, e.ry / e.rx); ctx.fillStyle = D.rad(ctx, -e.rx * 0.25, -e.rx * 0.3, 0, e.rx * 1.25, [[0, D.rgba(D.shade(col, 0.55), 0.78 * al)], [0.65, D.rgba(col, 0.56 * al)], [1, D.rgba(D.shade(col, -0.15), 0.62 * al)]]); ctx.beginPath(); ctx.arc(0, 0, e.rx, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(e.an); ctx.strokeStyle = D.rgba(D.shade(col, -0.2), 0.5 * al); ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(0, 0, e.rx, e.ry, 0, 0, 6.2832); ctx.stroke(); ctx.restore(); };
  /* lobe de centre c, d'axe n (demi-longueur l), de demi-largeur w ; renvoie un objet triable */
  G.lob = function(ctx, V, c, n, l, w, col, al, m, wm){ var t1 = nrm(m || cross(n, Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 0, 1])), t2 = nrm(cross(n, t1)), E = G.ell(V, c, [mul(n, l), mul(t1, wm || w), mul(t2, w)]); return {z:E.z, f:function(){ G.lobe(ctx, E, col, al); }}; };
  /* dessine A = [{e, p, t (lettre), al, hi (couleur de l'anneau), col, r, ts}], B = [{a, b, o (1 à 3), al, dash, n (normale au plan pour la double), col}], X = objets {z, f} ; renvoie les atomes projetés */
  G.mol = function(ctx, V, A, B, X, o){ o = o || {}; var dk = D.dk(ctx), fd = dk ? "#16243a" : "#ffffff", L = [], g0 = ctx.globalAlpha, pr = A.map(function(a){ var q = G.pr(V, a.p); q.r = (a.r || EL[a.e][2]) * V.sc * q.s; q.al = a.al == null ? 1 : a.al; return q; });
    var zs = pr.map(function(q){ return q.z; }), z1 = Math.max.apply(null, zs), zr = Math.max(3, z1 - Math.min.apply(null, zs)); function fog(c, z){ return D.mix(c, fd, 0.3 * D.clamp((z1 - z) / zr, 0, 1)); }
    B.forEach(function(b){ var al = Math.min(pr[b.a].al, pr[b.b].al) * (b.al == null ? 1 : b.al); if (al < 0.02) return; var p = A[b.a].p, q = A[b.b].p, dir = nrm(sub(q, p)), l = len(sub(q, p)), r0 = (A[b.a].r || EL[A[b.a].e][2]) * 0.8, r1 = (A[b.b].r || EL[A[b.b].e][2]) * 0.8; if (l < r0 + r1) return; var s = add(p, mul(dir, r0)), e = sub(q, mul(dir, r1)), db = b.o == null ? 0 : D.clamp(b.o - 1, 0, 1), of = db ? mul(nrm(cross(dir, b.n || [0, 1, 0])), 0.125) : [0, 0, 0], col = b.col || (dk ? "#9aa7bb" : "#9aa4b2");
      var tr = b.o > 2.5; (tr ? [[1.35, 1], [-1.35, 1], [0, 1]] : db ? [[1, 1], [-1, db]] : [[0, 1]]).forEach(function(k){ var a0 = G.pr(V, add(s, mul(of, k[0] * db))), b0 = G.pr(V, add(e, mul(of, k[0] * db))); L.push({z:(a0.z + b0.z) / 2 - 0.02, f:function(){ ctx.globalAlpha = g0 * al * k[1]; G.stick(ctx, a0, b0, V.sc * (tr ? 0.095 : D.lerp(0.165, 0.12, db)) * (a0.s + b0.s) / 2, fog(col, (a0.z + b0.z) / 2), b.dash ? [Math.max(3, V.sc * 0.1), Math.max(2.4, V.sc * 0.075)] : null); }}); }); });
    pr.forEach(function(q, i){ var a = A[i]; if (q.al < 0.02) return; L.push({z:q.z, f:function(){ ctx.globalAlpha = g0 * q.al; if (a.hi){ var h = Math.max(4, V.sc * 0.075) * (a.hw || 1); ctx.fillStyle = D.rgba(a.hi, 0.34); ctx.beginPath(); ctx.arc(q.x, q.y, q.r + h, 0, 6.2832); ctx.fill(); ctx.strokeStyle = a.hi; ctx.lineWidth = 2; ctx.stroke(); } G.ball(ctx, q.x, q.y, q.r, fog(a.col || EL[a.e][dk ? 1 : 0], q.z));
        if (a.t){ var s = Math.min(a.ts || 18, q.r * (a.t.length > 2 ? 0.74 : a.t.length > 1 ? 0.92 : 1.1)); if (s >= 8.8) D.T(ctx, a.t, q.x, q.y + 0.5, {s:s, w:800, c:a.e === "H" ? "#13233a" : "#ffffff"}); } }}); });
    (X || []).forEach(function(x){ L.push({z:x.z, f:function(){ ctx.globalAlpha = g0 * (x.al == null ? 1 : x.al); x.f(); }}); });
    L.sort(function(a, b){ return a.z - b.z; }); D.raw(ctx, function(){ L.forEach(function(q){ q.f(); }); }); ctx.globalAlpha = g0; return pr; };
  /* charge : pastille + ou −, posée dans la direction w (radians) contre l'atome q */
  G.charge = function(ctx, q, sg, w, al, r){ if (al < 0.03) return; r = r || 9.5; var x = q.x + Math.cos(w) * (q.r + r * 0.45), y = q.y + Math.sin(w) * (q.r + r * 0.45); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; D.disc(ctx, x, y, r, sg > 0 ? D.BLUE : D.RED); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.lineWidth = 2.3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - r * 0.48, y); ctx.lineTo(x + r * 0.48, y); if (sg > 0){ ctx.moveTo(x, y - r * 0.48); ctx.lineTo(x, y + r * 0.48); } ctx.stroke(); ctx.restore(); }); return {x:x, y:y}; };
  /* flèche courbe des électrons, de p à q, bombée de h pixels, tracée jusqu'à u */
  G.arc = function(ctx, p, q, h, u, al, col){ if (u <= 0.04 || al < 0.03) return; u = Math.min(1, u); var dk = D.dk(ctx), dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1, cx = (p.x + q.x) / 2 - dy / L * h * 2, cy = (p.y + q.y) / 2 + dx / L * h * 2, P = [], i, n = 30; col = col || (dk ? "#ff8b80" : D.RED);
    for (i = 0; i <= n; i++){ var t = u * i / n; P.push([(1 - t) * (1 - t) * p.x + 2 * t * (1 - t) * cx + t * t * q.x, (1 - t) * (1 - t) * p.y + 2 * t * (1 - t) * cy + t * t * q.y]); }
    var E = P[n], F = P[n - 3], an = Math.atan2(E[1] - F[1], E[0] - F[0]), hs = 12, m = Math.max(2, n - 3 - Math.round(hs * 0.5 / (L / n)));
    D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; [[dk ? "#16243a" : "#ffffff", 6.4], [col, 3]].forEach(function(z, j){ ctx.strokeStyle = ctx.fillStyle = z[0]; ctx.lineWidth = z[1]; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); P.forEach(function(r, k){ if (k > m) return; if (k) ctx.lineTo(r[0], r[1]); else ctx.moveTo(r[0], r[1]); }); ctx.lineTo(E[0] - Math.cos(an) * hs * 0.75, E[1] - Math.sin(an) * hs * 0.75); ctx.stroke(); ctx.beginPath(); ctx.moveTo(E[0], E[1]); ctx.lineTo(E[0] - Math.cos(an - 0.46) * hs, E[1] - Math.sin(an - 0.46) * hs); ctx.lineTo(E[0] - Math.cos(an + 0.46) * hs, E[1] - Math.sin(an + 0.46) * hs); ctx.closePath(); if (j) ctx.fill(); else { ctx.lineWidth = 3.4; ctx.stroke(); } }); ctx.restore(); }); };
  /* point du bord de l'atome q, du côté du point p (marge m) */
  G.bord = function(q, p, m){ var a = Math.atan2(p.y - q.y, p.x - q.x); return {x:q.x + Math.cos(a) * (q.r + (m || 0)), y:q.y + Math.sin(a) * (q.r + (m || 0))}; };
  G.ombre = function(ctx, x, y, rx, ry, a){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = D.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + (D.dk(ctx) ? a * 2.4 : a) + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); }); };
  /* puissance de dix pour les cases (HTML) : 4,9·10<sup>10</sup> */
  G.sci = function(x, d){ var p = Number(x).toExponential(d == null ? 1 : d).split("e"); return p[0].replace(".", ",") + "·10<sup>" + String(+p[1]).replace("-", "−") + "</sup>"; };
  G.VIO = VIO; return G;
})();
G3.EL.S = ["#d9a520", "#e6b93c", 0.48];
var BLO = "#1a5fa8", VEO = "#0f7a5c", ORO = "#a85a00", VIO = "#6a48d0";
function suite(K, t){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; }
SFA.sim({
  id:"org-ozonolyse", ch:"c09", tag:"Alcènes",
  titre:"Ozonolyse : couper la double liaison",
  resume:"L'ozone s'additionne sur C=C, l'ozonide se forme puis s'ouvre en deux carbonyles : choisis l'alcène et le traitement (réducteur ou oxydant) et regarde, en 3D et en formule, quels produits sortent.",
  but:"Suis les étapes : (1) l'ozone s'additionne sur la double liaison, à −78 °C, (2) le molozonide se coupe et ses morceaux se recollent en ozonide, (3) le traitement ouvre la liaison O–O. Glisse la frise pour avancer ou reculer, glisse sur les molécules pour les tourner. Change l'alcène et le traitement : chaque carbone de C=C finit en C=O.",
  aRetenir:"L'ozonolyse coupe complètement la double liaison C=C : chaque carbone de l'alcène devient un carbone de groupe C=O. Traitement réducteur ((CH₃)₂S ou Zn, H₃O⁺) : on obtient des aldéhydes et des cétones. Traitement oxydant (H₂O₂) : les aldéhydes passent à l'état d'acides carboxyliques, les cétones restent des cétones. Pour retrouver l'alcène de départ, on « recolle » les deux carbones C=O par une double liaison.",
  piege:"Ne pas oublier les hydrogènes portés par les carbones de la double liaison : c'est eux qui décident aldéhyde (C=O avec un H) ou cétone (C=O avec deux carbones). Un carbone =CH₂ en bout de chaîne donne le méthanal (HCHO), et en milieu oxydant l'acide méthanoïque, qui peut s'oxyder jusqu'à CO₂. Et l'ozonide n'est pas le produit : il est instable et explosif, on le traite tout de suite.",
  build:function(k, S){
    var VH = 620, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 25.6, uu = D.u, Y1 = 90, Y2 = 428;
    var st = {s:0.3, play:false, hold:0, T:0, da:0, db:0, drag:null, al:1, fl:1};
    var aS = k.select("Alcène", [["mb2", "2-méthylbut-2-ène"], ["b2e", "(E)-but-2-ène"], ["dmb", "2,3-diméthylbut-2-ène"], ["mp", "méthylpropène"]], "mb2", function(){ stop(); st.s = 0; st.play = true; st.hold = 0.8; });
    var tS = k.seg("Traitement", [["red", "Réducteur ((CH₃)₂S)"], ["ox", "Oxydant (H₂O₂)"]], "red", function(){ stop(); if (st.s > 5) st.s = 5; st.play = true; st.hold = 0.8; });
    var xS = k.slider("Avancement ξ", 0, 1, 0.005, 0, "", function(v){ stop(); st.s = Math.min(6, v * 6.25); st.play = false; });
    k.button("Lecture / pause", function(){ var on = demo.on; stop(); if (st.s >= 5.99){ st.s = 0; st.play = true; } else st.play = on ? false : !st.play; st.hold = 0; }, true);
    k.button("Arrêt sur l'ozonide", function(){ stop(); st.s = 5; st.play = false; });
    var demo = D.demo(k, start), piT = k.toggle("Montrer le nuage π de C=C", true), ro = k.readouts(["Étape", "Liaison C=C", "Produit (carbone de gauche)", "Produit (carbone de droite)"]), nt = D.note(k);
    function stop(){ if (!demo.on) return; demo.stop(); st.al = 1; st.fl = 1; }
    function start(){ st.da = st.db = 0; st.play = false; aS.set("mb2"); tS.set("red"); drive(0); }
    function drive(t){ st.s = suite([[0, 0.3], [3.2, 0.9], [4.7, 1], [6.4, 2], [7.5, 2], [8.9, 3], [10.1, 4], [11.8, 5], [15.3, 5], [16.8, 5.45], [17.4, 5.5], [19.1, 6]], t); st.fl = uu(t, 3.4, 4.7); st.al = 1 - uu(t, 25.2, 25.6); }
    function scene(s, A, mode){
      var P = ozKey(Math.min(s, 6)), atoms = [], bonds = [], i;
      var red = mode === "red";
      var iCa = 0, iCb = 1, iOa = 2, iOb = 3, iOc = 4;
      atoms.push(At("C", P.Ca, {lab:""}), At("C", P.Cb), At("O", P.Oa), At("O", P.Ob), At("O", P.Oc));
      var o3 = s < 1.6;
      /* liaisons du cœur selon l'étape */
      var f1 = ease(seg01(s, 1, 2)), cut = ease(seg01(s, 2, 3)), rec = ease(seg01(s, 4, 5)), wk = ease(seg01(s, 5.05, 5.5));
      bonds.push({a:iCa, b:iCb, o:s < 1.5 ? 2 : 1, alpha:1 - cut, dash:cut > 0.02 || (s > 1 && s < 1.5)});
      /* ozone : Oa–Oc et Ob–Oc (ordre 1,5) */
      bonds.push({a:iOa, b:iOc, o:s < 1.5 ? 2 : 1, alpha:1 - cut, dash:cut > 0.02});
      bonds.push({a:iOb, b:iOc, o:s < 1.5 ? 1 : (s < 2.5 ? 1 : (s < 4.6 ? 1 : 1)), alpha:1 - wk, dash:wk > 0.02});
      bonds.push({a:iCa, b:iOa, o:s < 2.5 ? 1 : (s < 4.5 ? 2 : 1), alpha:f1 * (1 - wk), dash:f1 < 0.98 || wk > 0.02});
      bonds.push({a:iCb, b:iOb, o:s < 2.5 ? 1 : (s < 4.5 ? 2 : 1), alpha:f1 * (1 - wk), dash:f1 < 0.98 || wk > 0.02});
      bonds.push({a:iCb, b:iOa, o:s > 5.5 ? 2 : 1, alpha:rec, dash:rec < 0.98});
      bonds.push({a:iCa, b:iOc, o:s > 5.5 ? 2 : 1, alpha:rec, dash:rec < 0.98});
      /* charges de l'ozone et de l'oxyde de carbonyle */
      if (s < 1.2){ atoms[iOc].badge = "+"; atoms[iOc].badgeCol = "#2a6fdb"; atoms[iOb].badge = "−"; atoms[iOb].badgeCol = "#c0392b"; atoms[iOc].badgeA = atoms[iOb].badgeA = 1 - seg01(s, 0.9, 1.2); }
      if (s > 2.6 && s < 4.6){ var aq = Math.min(seg01(s, 2.6, 2.9), 1 - seg01(s, 4.3, 4.6)); atoms[iOb].badge = "+"; atoms[iOb].badgeCol = "#2a6fdb"; atoms[iOb].badgeA = aq; atoms[iOc].badge = "−"; atoms[iOc].badgeCol = "#c0392b"; atoms[iOc].badgeA = aq; }
      /* hybridation : directions des substituants de chaque carbone */
      function subsDirs(C, side){
        var Cp = P[C], other = C === "Ca" ? "Cb" : "Ca", Z = [0, 0, side];
        var d2, d3, h;
        if (s <= 2){ d2 = sp2pair(sub(P[other], Cp), Z); }
        else if (s <= 5){ d2 = sp2pair(sub(P[C === "Ca" ? "Oa" : "Ob"], Cp), Z); }
        else d2 = sp2pair(sub(P[C === "Ca" ? "Oc" : "Oa"], Cp), Z);
        if (s <= 1){ h = 0; }
        else if (s <= 2){ h = f1; d3 = sp3pair(sub(P[other], Cp), sub(P[C === "Ca" ? "Oa" : "Ob"], Cp), Z); }
        else if (s <= 3){ h = 1 - cut; d3 = sp3pair(sub(P[other], Cp), sub(P[C === "Ca" ? "Oa" : "Ob"], Cp), Z); }
        else if (s <= 4){ h = 0; }
        else if (s <= 5){ h = rec; d3 = sp3pair(sub(P.Oa, Cp), sub(P[C === "Ca" ? "Oc" : "Ob"], Cp), Z); }
        else { var u2 = P.u2 || 0; h = 1 - u2; d3 = sp3pair(sub(P.Oa, Cp), sub(P[C === "Ca" ? "Oc" : "Ob"], Cp), Z); }
        if (!d3 || h <= 0) return d2;
        return [slerpD(d2[0], d3[0], h), slerpD(d2[1], d3[1], h)];
      }
      var oxi = [];   /* carbones d'aldéhyde à oxyder */
      function addSubs(ci, C, list){
        var dirs = subsDirs(C, 1);
        list.forEach(function(t, q){
          var d = dirs[q], Cp = atoms[ci].p;
          if (t === "H"){ var ih = atoms.length; atoms.push(At("H", add(Cp, mul(d, 1.09)))); bonds.push({a:ci, b:ih, o:1}); if (!oxi.some(function(x){ return x.ci === ci; })) oxi.push({ci:ci, ih:ih, d:d, C:C}); }
          else {
            var im = atoms.length; atoms.push(At("C", add(Cp, mul(d, 1.51)))); bonds.push({a:ci, b:im, o:1});
            tetra3(mul(d, -1), [0, 1, 0], 0.4 + q).forEach(function(e){ atoms.push(At("H", add(atoms[im].p, mul(e, 1.09)))); bonds.push({a:im, b:atoms.length - 1, o:1}); });
          }
        });
      }
      addSubs(iCa, "Ca", A.a); addSubs(iCb, "Cb", A.b);
      var nCore = atoms.length;
      /* traitement */
      var u1 = P.u1 || 0, u2 = P.u2 || 0, ObP = P.Ob, rg = [];
      if (s > 5){
        var dirIn = nrm([0.6, 0.05, 0.55]), far = add(ObP, mul(dirIn, 4.2 * (1 - u1)));
        if (red){
          var Sp = add(far, mul(dirIn, 1.49)), iS = atoms.length;
          if (u2 > 0) Sp = add(ObP, mul(dirIn, 1.49));
          atoms.push(At("S", Sp, {lab:"S"}));
          bonds.push({a:iS, b:iOb, o:u2 > 0.5 ? 2 : 1, alpha:u1, dash:u1 < 0.98 && u2 < 0.02});
          /* S pyramidal : O–S–C ≈ 106°, C–S–C ≈ 97° ; les méthyles pointent vers le bas et l'extérieur (rien ne monte vers le haut de la loupe) */
          var uSO = mul(dirIn, -1), rf = [0.4, -1, 0], e2 = nrm(add(rf, mul(uSO, -dot(rf, uSO)))), e1 = cross(uSO, e2);
          [[1, 0.9], [-1, 0.9]].forEach(function(sg){
            var dm = nrm(add(mul(uSO, -0.2756), mul(add(mul(e2, 0.6266), mul(e1, sg[0] * 0.7793)), 0.9613))), im = atoms.length;
            atoms.push(At("C", add(Sp, mul(dm, 1.80)))); bonds.push({a:iS, b:im, o:1});
            tetra3(mul(dm, -1), [0, 1, 0], 0.3).forEach(function(e){ atoms.push(At("H", add(atoms[im].p, mul(e, 1.09)))); bonds.push({a:im, b:atoms.length - 1, o:1}); });
          });
          rg.push({i:iS, t:u2 > 0.5 ? "(CH₃)₂S=O" : "(CH₃)₂S", col:"#8a6100"});
        } else {
          var Ow = add(far, mul(dirIn, 1.46)), iW = atoms.length;
          if (u2 > 0) Ow = add(ObP, mul(dirIn, 1.46));
          atoms.push(At("O", Ow));
          bonds.push({a:iW, b:iOb, o:1, alpha:u1, dash:u1 < 0.98 && u2 < 0.02});
          var h1 = add(Ow, mul(nrm([0.9, 0.2, -0.4]), 0.97)), h2w = add(Ow, mul(nrm([-0.5, 0.5, 0.7]), 0.97)), h2o = add(ObP, mul(nrm([-0.7, -0.2, -0.7]), 0.97));
          atoms.push(At("H", h1)); bonds.push({a:iW, b:atoms.length - 1, o:1});
          var iH2 = atoms.length; atoms.push(At("H", lerp3(h2w, h2o, ease(seg01(s, 5.3, 5.5)))));
          var tr = ease(seg01(s, 5.3, 5.5)); bonds.push({a:iW, b:iH2, o:1, alpha:1 - tr}); bonds.push({a:iOb, b:iH2, o:1, alpha:tr, dash:tr < 0.98});
          rg.push({i:iW, t:u2 > 0.5 ? "H₂O₂ (libéré)" : "H₂O", col:"#1d4fae"});
          /* oxydation des aldéhydes : un O s'insère dans la liaison C–H */
          var ox = ease(seg01(s, 5.55, 5.95));
          oxi.forEach(function(x){
            if (ox <= 0) return;
            var Cp = atoms[x.ci].p, dO = x.d, Op = add(Cp, mul(dO, 1.34)), iO = atoms.length;
            atoms.push(At("O", Op, {keep:true, alpha:ox, glow:"rgba(42,111,219," + (0.45 * (1 - ox * 0.6)).toFixed(3) + ")"}));
            var hT = add(Op, mul(nrm(add(mul(dO, 0.33), mul(perpTo(dO), 0.94))), 0.97));
            atoms[x.ih].p = lerp3(atoms[x.ih].p, hT, ox);
            bonds.forEach(function(b){ if (b.a === x.ci && b.b === x.ih){ b.alpha = 1 - ox; b.dash = ox > 0.02; } });
            bonds.push({a:x.ci, b:iO, o:1, alpha:ox}); bonds.push({a:iO, b:x.ih, o:1, alpha:ox});
          });
        }
      }
      var fadeR = 1 - 0.6 * ease(seg01(s, 5.6, 6));
      for (i = nCore; i < atoms.length; i++) if (!atoms[i].keep) atoms[i].alpha *= fadeR;
      return {atoms:atoms, bonds:bonds, rg:rg, o3:o3, nCore:nCore, idx:{Ca:iCa, Cb:iCb, Oa:iOa, Ob:iOb, Oc:iOc}};
    }
    /* ---- textes ---- */
    function sb(x){ return x.replace(/[₀-₉]/g, function(q){ return "_{" + SUBD.indexOf(q) + "}"; }); }
    function prod(A, m){ var a = A.pA[m][0], b = A.pB[m][0]; return a === b ? "2 × " + a : a + " + " + b; }
    function pas(s){ return s < 1 ? 0 : s < 1.95 ? 1 : s < 2.2 ? 2 : s < 3 ? 3 : s < 4 ? 4 : s < 4.97 ? 5 : s < 5.05 ? 6 : s < 5.95 ? 7 : 8; }
    function titre(A, m){ var t = demo.t, red = m === "red", p = prod(A, m);
      if (demo.on) return D.titre(t, [[0, "Comment couper C=C en deux ?"], [3.2, [["L'ozone "], ["se fixe sur C=C", D.RED]]], [7.3, [["La molécule se coupe, "], ["puis se recolle", BLO]]], [12, [["L'ozonide : "], ["plus de liaison C–C", D.RED]]], [15.3, [["(CH_{3})_{2}S "], ["prend un O", ORO]]], [19.2, [["C=C coupée : ", VEO], ["un O à chaque bout", D.RED]], p]]).slice(1);
      return [["L'ozone approche de C=C", "O_{3} : O=O^{+}–O^{−}"], ["L'ozone se fixe sur C=C", ["les deux liaisons C–O se forment ensemble", "deux liaisons C–O à la fois"]], ["Le molozonide, très instable", ["trois O à la suite : il se coupe aussitôt", "trois O à la suite"]], ["La molécule se coupe", ["C–C et une liaison O–O cassent"]], ["Les morceaux se retournent", ["un carbonyle et un oxyde de carbonyle"]], ["Ils se recollent", ["tête-bêche, dans l'autre sens"]], [[["L'ozonide : "], ["plus de liaison C–C", D.RED]], ["instable et explosif : on le traite tout de suite", "instable : on le traite tout de suite"]], red ? [[["(CH_{3})_{2}S "], ["prend un O", ORO]], ["il coupe la liaison O–O de l'ozonide"]] : [[["L'eau "], ["ouvre l'ozonide", ORO]], ["puis H_{2}O_{2} oxyde les aldéhydes"]], [[["C=C coupée : ", VEO], ["un O à chaque bout", D.RED]], p]][pas(st.s)]; }
    function tete(ctx, W, big, small){ if (small) return D.head(ctx, W, big, small, null, 1); var L = typeof big === "string" ? [[big]] : big, z = W < 420 ? 24 : 29; D.card(ctx, 10, 10, W - 20, 72); while (z > 15 && D.segW(ctx, L, z) > W - 48) z -= 0.5; D.seg(ctx, L, 24, 46, z, "left"); }
    /* ---- gestes : frise, rotation ---- */
    var KF = [[0, 0], [2, 1 / 3], [5, 2 / 3], [6, 1]]; function fx(s){ for (var i = 1; i < 4; i++) if (s <= KF[i][0]) return D.lerp(KF[i - 1][1], KF[i][1], (s - KF[i - 1][0]) / (KF[i][0] - KF[i - 1][0])); return 1; } function fs(x){ for (var i = 1; i < 4; i++) if (x <= KF[i][1]) return D.lerp(KF[i - 1][0], KF[i][0], (x - KF[i - 1][1]) / (KF[i][1] - KF[i - 1][1])); return 6; }
    c.pointer(function(type, q){ var p = V.pt(q), F = G.f, onF = F && p.y > F.y - 22 && p.y < F.y + 30 && p.x > F.a - 16 && p.x < F.b + 16, onM = p.y > Y1 && p.y < Y2;
      if (type === "move"){ c.cv.style.cursor = onF ? "ew-resize" : onM ? "grab" : "default"; return; }
      if (type === "down"){ if (onF){ stop(); st.play = false; st.drag = "f"; } else if (onM){ st.drag = "m"; st.lx = p.x; st.ly = p.y; } }
      if (type !== "up" && st.drag === "f"){ var x = D.clamp((p.x - F.a) / (F.b - F.a), 0, 1); KF.forEach(function(z){ if (Math.abs(x - z[1]) < 0.025) x = z[1]; }); st.s = fs(x); }
      if (type === "drag" && st.drag === "m"){ st.da += (p.x - st.lx) * 0.011; st.db = D.clamp(st.db + (p.y - st.ly) * 0.011, -1.3, 1.3); st.lx = p.x; st.ly = p.y; }
      if (type === "up") st.drag = null; });
    /* ---- formule développée : N = [x, y, texte, couleur, ancre], B = [i, j, ordre, couleur, pointillé] ---- */
    function fo(ctx, cx, cy, e, N, B, al, s){ if (al < 0.02) return; ctx.save(); ctx.globalAlpha *= al; var P = N.map(function(n){ return [cx + n[0] * e, cy + n[1] * e]; }), lt = D.tw(ctx, "C", s, 800) / 2;
      B.forEach(function(b){ var p = P[b[0]], q = P[b[1]], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), r = s * 0.56, ux = dx / L, uy = dy / L, a = [p[0] + ux * r, p[1] + uy * r], z = [q[0] - ux * r, q[1] - uy * r], o = b[2] === 2 ? 2.9 : 0; (o ? [1, -1] : [0]).forEach(function(g){ D.line(ctx, [[a[0] - uy * o * g, a[1] + ux * o * g], [z[0] - uy * o * g, z[1] + ux * o * g]], b[3] || D.INK, 2.6, b[4]); }); });
      N.forEach(function(n, i){ if (!n[2]) return; var a = n[4] || "center", x = P[i][0] + (a === "right" ? lt : a === "left" ? -lt : 0); D.T(ctx, n[2], x, P[i][1], {s:s, w:800, c:n[3] || D.INK, a:a}); }); ctx.restore(); }
    function formule(ctx, A, m, s, cx, cy, e, z, W){ var ox = m === "ox" ? uu(s, 5.7, 5.9) > 0.5 : false; function sub(l, q, side){ var n = l[q]; if (n === "CH3") return [side < 0 ? "H_{3}C" : "CH_{3}"]; var dej = q === 1 && l[0] === "H"; return ox && !dej ? [side < 0 ? "HO" : "OH", BLO] : ["H"]; }
      function groupe(N, B, ic, l, side){ var C0 = N[ic]; [0, 1].forEach(function(q){ var t = sub(l, q, side), y = q ? 0.78 : -0.78; N.push([C0[0] + side * 0.95, C0[1] + y, t[0], t[1], side < 0 ? "right" : "left"]); B.push([ic, N.length - 1, 1, t[1]]); }); }
      var R = D.RED, N, B;
      N = [[-0.72, 0, "C"], [0.72, 0, "C"]]; B = [[0, 1, 2, VIO]]; groupe(N, B, 0, A.a, -1); groupe(N, B, 1, A.b, 1); fo(ctx, cx, cy, e, N, B, 1 - uu(s, 1.15, 1.5), z);
      N = [[-0.78, 0.3, "C"], [0.78, 0.3, "C"], [-1.0, -0.85, "O", R], [1.0, -0.85, "O", R], [0, -1.35, "O", R]]; B = [[0, 1, 1], [0, 2, 1, R], [1, 3, 1, R], [2, 4, 1, R], [3, 4, 1, R]]; groupe(N, B, 0, A.a, -1); groupe(N, B, 1, A.b, 1); fo(ctx, cx, cy + 4, e * 0.9, N, B, uu(s, 1.5, 1.85) * (1 - uu(s, 2.25, 2.6)), z);
      N = [[-2.35, 0, "C"], [-1.05, 0, "O", R], [0.95, 0, "C"], [2.15, 0, "O^{+}", R], [3.35, 0, "O^{−}", R], [-0.1, 0, "+", D.MUT]]; B = [[0, 1, 2, R], [2, 3, 2, R], [3, 4, 1, R]]; [0, 1].forEach(function(q){ var t = sub(A.a, q, -1), y = q ? 0.78 : -0.78; N.push([-3.3, y, t[0], t[1], "right"]); B.push([0, N.length - 1, 1, t[1]]); t = sub(A.b, q, 1); N.push([q ? 0.45 : 0.45, q ? 0.98 : -0.98, t[0], t[1], "center"]); B.push([2, N.length - 1, 1, t[1]]); }); fo(ctx, cx, cy, Math.min(e, (W - 96) / 7.2), N, B, uu(s, 2.6, 2.95) * (1 - uu(s, 4.15, 4.5)), z * 0.94);
      N = [[-1.25, 0, "C"], [1.25, 0, "C"], [0, 0.9, "O", R], [-0.68, -1.0, "O", R], [0.68, -1.0, "O", R]]; B = [[0, 2, 1, R], [1, 2, 1, R], [0, 3, 1, R], [1, 4, 1, R], [3, 4, 1, R, s > 5.1 ? [4, 4] : null]]; groupe(N, B, 0, A.a, -1); groupe(N, B, 1, A.b, 1); fo(ctx, cx, cy, e, N, B, uu(s, 4.5, 4.85) * (1 - uu(s, 5.42, 5.52)), z);
      N = [[-1.95, 0, "C"], [-0.72, 0, "O", R], [0.72, 0, "O", R], [1.95, 0, "C"], [0, 0, "+", D.MUT]]; B = [[0, 1, 2, R], [2, 3, 2, R]]; groupe(N, B, 0, A.a, -1); groupe(N, B, 3, A.b, 1); fo(ctx, cx, cy, e, N, B, uu(s, 5.5, 5.62), z); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), A = OZA[aS.value], m = tS.value, red = m === "red", s = st.s, on = demo.on, h = titre(A, m), sp = pas(s), i, xi = s >= 5.999 ? 1 : s / 6.25;
      tete(ctx, W, h[0], h[1]);
      D.card(ctx, 10, Y1, W - 20, Y2 - Y1); ctx.save(); D.rr(ctx, 11, Y1 + 1, W - 22, Y2 - Y1 - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, W / 2, (Y1 + Y2) / 2, 20, W * 0.62, dk ? [[0, "rgba(70,110,170,.30)"], [1, "rgba(70,110,170,.04)"]] : [[0, "#f4f8fd"], [1, "#c3d6ec"]]); ctx.fillRect(10, Y1, W - 20, Y2 - Y1); });
      var SC = scene(s, A, m), I = SC.idx, u6 = D.ease(uu(s, 5.5, 6)); if (u6 > 0){ var pa = SC.atoms[I.Ca].p, pb = SC.atoms[I.Cb].p; SC.atoms.forEach(function(a, n){ if (n === I.Ob || n >= SC.nCore && !a.keep) return; a.q = dist(a.p, pa) < dist(a.p, pb) ? 0.62 : -0.6; }); SC.atoms.forEach(function(a){ if (a.q) a.p = [a.p[0] + a.q * u6, a.p[1], a.p[2]]; }); }
      var hors = {}, num = [], AT = [], BD = [], sort = uu(s, 5.62, 5.95), al;
      SC.bonds.forEach(function(b){ if (SC.atoms[b.a].el === "C" && b.a > 4 && SC.atoms[b.b].el === "H") hors[b.b] = 1; });
      SC.atoms.forEach(function(a, n){ if (hors[n]) return; num[n] = AT.length; var me = a.el === "C" && n > 4; al = a.alpha; if (n >= SC.nCore && !a.keep || n === I.Ob && s > 5.5) al = Math.min(al, 1) * (1 - sort); AT.push({e:me ? "Me" : a.el, p:a.p, al:al, t:me ? "CH_{3}" : a.el === "O" ? "O" : a.el === "S" ? "S" : a.el === "H" && n < SC.nCore ? "H" : n === I.Ca || n === I.Cb ? "C" : "", ts:18, n0:n, core:n < SC.nCore || a.keep, rg:n >= SC.nCore && !a.keep}); });
      SC.bonds.forEach(function(b){ if (hors[b.b] || hors[b.a]) return; var o = b.o; if (b.a === I.Ca && b.b === I.Cb) o = s < 2 ? 2 - uu(s, 1, 1.9) : 1; BD.push({a:num[b.a], b:num[b.b], o:o, al:b.alpha == null ? 1 : b.alpha, dash:b.dash && !(b.a === I.Ca && b.b === I.Cb && s < 2), col:b.a === I.Ca && b.b === I.Cb ? VIO : null}); });
      if (s > 5.55 || s > 2.6 && s < 4.4) [I.Ca, I.Cb].forEach(function(n){ AT[num[n]].hi = s > 5.55 ? VEO : null; });
      /* cadrage : les atomes qui restent, plus l'ozone ; le réactif entre et sort par le bord */
      var a0 = 0.1 + 0.62 * u6 + st.da + 0.1 * Math.sin(st.T * 0.55), b0 = 0.38 + st.db + 0.04 * Math.sin(st.T * 0.43), U = {a:a0, b:b0, sc:1, cx:0, cy:0}, BX = [9, 9, -9, -9], ob = 1 - uu(s, 5.55, 5.9), rw = D.ease(uu(s, 5.05, 5.4)) * ob; AT.forEach(function(a){ if (!a.core && rw < 0.01) return; var q = G3.pr(U, a.p), w = a.rg ? rw : a.n0 === I.Ob ? ob : 1, r = G3.EL[a.e][2]; if (w < 1){ var q0 = G3.pr(U, AT[num[I.Cb]].p); q = {x:D.lerp(q0.x, q.x, w), y:D.lerp(q0.y, q.y, w)}; } BX = [Math.min(BX[0], q.x - r), Math.min(BX[1], q.y - r), Math.max(BX[2], q.x + r), Math.max(BX[3], q.y + r)]; });
      var fin = uu(s, 5.7, 6), R = [24, Y1 + 34 + 24 * rw, W - 24, Y2 - 16 - 26 * fin], sc = Math.min(mob ? 62 : 72, (R[2] - R[0]) / (BX[2] - BX[0]), (R[3] - R[1]) / (BX[3] - BX[1])), W0 = {a:a0, b:b0, sc:sc, cx:(R[0] + R[2]) / 2 - (BX[0] + BX[2]) / 2 * sc, cy:(R[1] + R[3]) / 2 - (BX[1] + BX[3]) / 2 * sc}, X = [];
      ctx.save(); ctx.globalAlpha *= st.al; var pi = piT.value ? 1 - uu(s, 1, 1.6) : 0; if (pi > 0.02) [1, -1].forEach(function(g){ X.push(G3.lob(ctx, W0, [0, g * 0.66, 0], [0, 1, 0], 0.36, 0.42, VIO, 0.62 * pi, [1, 0, 0], 0.86)); });
      var pr = G3.mol(ctx, W0, AT, BD, X), P = function(n){ return pr[num[n]]; };
      if (fin > 0.02 && fin < 1) [I.Ca, I.Cb].forEach(function(n){ var q = P(n); ctx.save(); ctx.globalAlpha *= 1 - fin; ctx.strokeStyle = VEO; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(q.x, q.y, q.r + 30 * fin, 0, 6.2832); ctx.stroke(); ctx.restore(); });
      /* charges de l'ozone, puis de l'oxyde de carbonyle */
      SC.atoms.forEach(function(a, n){ if (a.badge && a.badgeA > 0.03) G3.charge(ctx, P(n), a.badge === "+" ? 1 : -1, n === I.Oc ? -1.9 : -0.5, a.badgeA); });
      /* flèches de la cycloaddition : O⁻ vers un carbone, C=C vers l'autre O, et O=O vers O⁺ */
      var fa = D.clamp(1 - Math.abs(s - 0.97) / 0.3, 0, 1), fl = on ? st.fl : 1; fa = D.clamp(fa * 2, 0, 1); if (fa > 0.03 && fl > 0){ var oa = P(I.Oa), obb = P(I.Ob), oc = P(I.Oc), ca = P(I.Ca), cb = P(I.Cb); G3.arc(ctx, G3.bord(obb, {x:cb.x - 20, y:cb.y}, 4), G3.bord(cb, {x:cb.x - 8, y:obb.y}, 6), 14, uu(fl, 0, 0.5), fa); G3.arc(ctx, {x:(ca.x + cb.x) / 2, y:(ca.y + cb.y) / 2 - 10}, G3.bord(oa, {x:oa.x + 20, y:ca.y}, 5), 10, uu(fl, 0.25, 0.75), fa); G3.arc(ctx, {x:(oa.x + oc.x) / 2 - 5, y:(oa.y + oc.y) / 2 - 7}, G3.bord(oc, {x:oa.x - 30, y:oc.y - 40}, 4), -13, uu(fl, 0.5, 1), fa); }
      /* noms */
      function bas(t, n, d, col, g){ var q = P(n), y = -1e9, x0 = 1e9, x1 = -1e9; AT.forEach(function(a, j){ if (a.core && a.al > 0.5 && a.n0 !== I.Ob && SC.atoms[a.n0].q * d < 0){ y = Math.max(y, pr[j].y + pr[j].r); x0 = Math.min(x0, pr[j].x - pr[j].r); x1 = Math.max(x1, pr[j].x + pr[j].r); } }); ctx.save(); ctx.globalAlpha *= g; var w = D.tw(ctx, t, mob ? 15 : 18, 800) / 2; D.T(ctx, t, D.clamp((x0 + x1) / 2, d < 0 ? 20 + w : W / 2 + 4 + Math.min(w, W / 4), d < 0 ? W / 2 - 4 - Math.min(w, W / 4) : W - 20 - w), Math.min(Y2 - 15, y + 17), {s:mob ? 15 : 18, w:800, c:col, halo:true}); ctx.restore(); }
      if (s < 0.97){ var z3 = P(I.Ob), z4 = P(I.Oa); ctx.save(); ctx.globalAlpha *= 1 - uu(s, 0.88, 0.96); D.T(ctx, "ozone O_{3}", (z3.x + z4.x) / 2, Math.max(z3.y, z4.y) + z3.r + 8, {s:mob ? 16 : 18, w:800, c:D.RED, halo:true}); ctx.restore(); }
      SC.rg.forEach(function(r){ var j = num[r.i], q = pr[j]; if (q.al < 0.15) return; ctx.save(); ctx.globalAlpha *= Math.min(1, q.al * 1.4) * uu(s, 5.1, 5.25); var tx = sb(r.t), w = D.tw(ctx, tx, 17, 800); D.T(ctx, tx, D.clamp(q.x, 20 + w / 2, W - 20 - w / 2), Math.max(Y1 + 50, q.y - q.r - 16), {s:17, w:800, c:ORO, halo:true}); ctx.restore(); });
      if (fin > 0.02){ bas(A.pA[m][0], I.Ca, -1, D.INK, fin); bas(A.pB[m][0], I.Cb, 1, D.INK, fin); } ctx.restore();
      var tr = s > 5.02; D.tag(ctx, tr ? (red ? "(CH_{3})_{2}S" : "H_{2}O_{2}") : "O_{3}, −78 °C", W - 20, Y1 + 19, {s:13.5, a:"right", c:tr ? ORO : BLO}); D.T(ctx, "glisse : tourne", 22, Y1 + 19, {s:12.6, w:700, a:"left", c:D.MUT}); ctx.restore();
      /* ---- formule et frise ---- */
      var yB = 436; D.card(ctx, 10, yB, W - 20, 174); var nm = s < 1.4 ? A.n : s < 2.4 ? "molozonide" : s < 4.4 ? "deux morceaux" : s < 5.6 ? "ozonide" : ""; if (nm) D.fit(ctx, [nm], 22, yB + 18, W * 0.5, {s:14.5, w:800, a:"left", c:D.MUT}); ctx.save(); ctx.globalAlpha *= st.al; formule(ctx, A, m, s, W / 2, yB + 66, mob ? 27 : 31, mob ? 18 : 20, W); ctx.restore();
      var fa0 = 42, fb = W - 46, fy = yB + 128, XF = function(v){ return fa0 + (fb - fa0) * fx(v); }; G.f = {a:fa0, b:fb, y:fy};
      D.raw(ctx, function(){ var g0 = dk ? "#2b3b58" : "#dde4ed", cB = D.nt(ctx, BLO), cO = D.nt(ctx, D.ORANGE); D.line(ctx, [[XF(0), fy], [XF(6), fy]], g0, 8); D.line(ctx, [[XF(0), fy], [XF(Math.max(0.001, Math.min(5, s))), fy]], cB, 8); if (s > 5) D.line(ctx, [[XF(5), fy], [XF(s), fy]], cO, 8); KF.forEach(function(z){ D.disc(ctx, XF(z[0]), fy, 7, z[0] <= s + 1e-6 ? (z[0] <= 5 ? cB : cO) : g0); D.disc(ctx, XF(z[0]), fy, 3, dk ? "#16243a" : "#ffffff"); }); });
      var cP = s > 5 ? D.ORANGE : BLO; if (!on && !st.play) D.appel(ctx, XF(s), fy, 11, cP, st.T); D.dot(ctx, XF(s), fy, cP, 9.5);
      [[0, "alcène"], [2, "molozonide"], [5, "ozonide"], [6, "produits"]].forEach(function(z, n){ var ac = Math.abs(fx(s) - fx(z[0])) <= 1 / 6; D.T(ctx, z[1], D.clamp(XF(z[0]), 22 + D.tw(ctx, z[1], 14, 800) / 2, W - 22 - D.tw(ctx, z[1], 14, 800) / 2), fy + 25, {s:mob ? 13.5 : 14.5, w:800, c:ac ? (z[0] > 5 ? ORO : BLO) : D.MUT}); });
      V.end(); if (Math.abs(xS.value - xi) > 0.004) xS.set(Math.round(xi * 200) / 200);
      /* ---- cases et note ---- */
      var pA = A.pA[m], pB = A.pB[m], su = !on || s > 5.8; ro.set(0, ["approche de O₃", "cycloaddition", "molozonide", "coupure", "retournement", "recombinaison", "ozonide", "traitement", "produits"][sp]); ro.set(1, s < 1.4 ? "C=C intacte" : s < 2.5 ? "C–C simple (cycle)" : "coupée"); ro.set(2, su ? pA[0] + " " + fBrute(pA[1]) + " · " + F(molM(pA[1]), 2) + " g/mol" : "?"); ro.set(3, su ? pB[0] + " " + fBrute(pB[1]) + " · " + F(molM(pB[1]), 2) + " g/mol" : "?");
      var eq = fBrute(A.el) + " + O₃", pt = pA[0] === pB[0] ? "2 " + fBrute(pA[1]) : fBrute(pA[1]) + " + " + fBrute(pB[1]); if (red) eq += " + (CH₃)₂S → " + pt + " + (CH₃)₂SO"; else { var na = (pA[1].O === 2 ? 1 : 0) + (pB[1].O === 2 ? 1 : 0); eq = na === 2 ? eq + " + H₂O₂ → " + pt + " + H₂O" : na === 0 ? eq + " + H₂O → " + pt + " + H₂O₂" : eq + " → " + pt + " (en présence de H₂O₂)"; }
      nt((su ? "<b>Bilan</b> : " + eq + ". " : "") + (s < 2 ? "L'ozone (dipôle 1,3) s'additionne en une seule étape sur la double liaison : les deux liaisons C–O se forment ensemble, du même côté." : s < 5 ? "Le molozonide se coupe : la liaison C–C et une liaison O–O cassent. Les fragments (un carbonyle et un oxyde de carbonyle) se retournent et se recombinent tête-bêche en ozonide." : red ? "(CH₃)₂S prend un O de la liaison O–O (il devient le DMSO) : chaque carbone de l'ancienne double liaison sort en C=O. Les aldéhydes ne sont pas oxydés." : "L'eau hydrolyse l'ozonide (il se forme H₂O₂) et le milieu oxydant transforme chaque aldéhyde en acide carboxylique : un O s'insère dans la liaison C–H. Les cétones restent intactes. <i>Traitement oxydant montré en bilan : en réalité l'eau attaque un carbone de l'ozonide, H₂O₂ emporte les deux O du pont O–O, et l'O ajouté à l'aldéhyde vient de H₂O₂.</i>") + " <i>Géométries idéalisées, CH₃ en une boule.</i>", "ok"); }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; if (demo.t === 0) start(); else drive(demo.t); }
      else if (st.play){ if (st.hold > 0) st.hold -= dt; else { var n = st.s + dt * 0.55; [2, 5].forEach(function(v){ if (st.s < v && n >= v){ n = v; st.hold = 1.8; } }); if (n >= 6){ n = 6; st.play = false; } st.s = n; } } render(); }).play();
  }
});
})();
/* </v8 org-ozonolyse> */

/* flacon de réactif en verre brun, étiquette et pictogrammes */
function bottle(ctx, x, yb, w, h, name, sub2, picto){
  ctx.save();
  ctx.fillStyle = "rgba(15,27,45,.22)"; ctx.beginPath(); ctx.ellipse(x, yb, w * 0.62, w * 0.12, 0, 0, 7); ctx.fill();
  var g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, "#4a2a12"); g.addColorStop(0.3, "#9a5a24"); g.addColorStop(0.45, "#c98a4a"); g.addColorStop(1, "#3c210e");
  ctx.fillStyle = g; rr(ctx, x - w / 2, yb - h * 0.78, w, h * 0.78, [w * 0.18, w * 0.18, 5, 5]); ctx.fill();
  ctx.fillRect(x - w * 0.22, yb - h * 0.9, w * 0.44, h * 0.14);
  var gc = ctx.createLinearGradient(x - w * 0.27, 0, x + w * 0.27, 0); gc.addColorStop(0, "#1b2430"); gc.addColorStop(0.4, "#55606f"); gc.addColorStop(1, "#141b24");
  ctx.fillStyle = gc; rr(ctx, x - w * 0.27, yb - h, w * 0.54, h * 0.12, 3); ctx.fill();
  /* étiquette */
  var lx = x - w * 0.42, ly = yb - h * 0.62, lw = w * 0.84, lh = h * 0.42;
  ctx.fillStyle = "#fbf8f1"; rr(ctx, lx, ly, lw, lh, 3); ctx.fill();
  ctx.fillStyle = "#13233a"; ctx.font = "800 " + Math.max(9, Math.round(w * 0.17)) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(name, x, ly + lh * 0.2, lw * 0.9);
  ctx.font = "700 " + Math.max(8, Math.round(w * 0.13)) + "px " + FONT; ctx.fillStyle = "#5f6b7a"; ctx.fillText(sub2, x, ly + lh * 0.42, lw * 0.9);
  (picto || []).forEach(function(pc, q){
    var px = x + (q - (picto.length - 1) / 2) * lw * 0.46, py = ly + lh * 0.77, r = lh * 0.155;
    ctx.save(); ctx.translate(px, py); ctx.save(); ctx.rotate(PI / 4); ctx.fillStyle = "#fff"; ctx.strokeStyle = "#d0021b"; ctx.lineWidth = 1.6; ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.strokeRect(-r, -r, 2 * r, 2 * r); ctx.restore();
    ctx.fillStyle = "#13233a";
    if (pc === "flamme"){ ctx.beginPath(); ctx.moveTo(0, r * 0.75); ctx.bezierCurveTo(-r * 0.7, r * 0.6, -r * 0.6, -r * 0.1, 0, -r * 0.8); ctx.bezierCurveTo(r * 0.1, -r * 0.2, r * 0.7, r * 0.0, r * 0.45, r * 0.6); ctx.closePath(); ctx.fill(); }
    else { ctx.fillRect(-r * 0.12, -r * 0.65, r * 0.24, r * 0.85); ctx.beginPath(); ctx.arc(0, r * 0.52, r * 0.14, 0, 7); ctx.fill(); }
    ctx.restore();
  });
  ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.fillRect(x - w * 0.36, yb - h * 0.74, w * 0.07, h * 0.66);
  ctx.restore();
}
function benchBg(ctx, W, H, benchY){
  var wall = ctx.createLinearGradient(0, 0, 0, H); wall.addColorStop(0, "#eef2f7"); wall.addColorStop(1, "#dfe6ee"); ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
  /* carrelage discret */
  ctx.strokeStyle = "rgba(160,175,195,.18)"; ctx.lineWidth = 1;
  for (var y = 30; y < benchY; y += 30){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  var gB = ctx.createLinearGradient(0, benchY, 0, H); gB.addColorStop(0, "#5b6676"); gB.addColorStop(0.15, "#3d4756"); gB.addColorStop(1, "#2c3440"); ctx.fillStyle = gB; ctx.fillRect(0, benchY, W, H - benchY);
}

/* ====================================================================== */
/* 2. Le benzène en 3D : six orbitales p, un seul nuage                    */
/* ====================================================================== */
/* sommets d'un hexagone à angles de 120° et côtés alternés a (C1–C2, C3–C4, C5–C6) et b ; anneau dans le plan xz */
function hexRing(a, b){
  var P = [[0, 0, 0]], an = 0, i;
  for (i = 0; i < 5; i++){ var L = i % 2 === 0 ? a : b; P.push([P[i][0] + L * Math.cos(an), 0, P[i][2] + L * Math.sin(an)]); an += PI / 3; }
  var c = [0, 0, 0]; P.forEach(function(p){ c = add(c, p); }); c = mul(c, 1 / 6);
  return P.map(function(p){ return sub(p, c); });
}
var BZ_DH = {ene:-120, diene:-232, triene:-360, benz:-208};
SFA.sim({
  id:"org-benzene-pi-3d", ch:"c09", tag:"Composés aromatiques",
  titre:"Le benzène en 3D : six orbitales p, un seul nuage",
  resume:"Fais tourner le benzène et passe de la structure de Kekulé (liaisons de 134 et 154 pm) à la vraie molécule (six liaisons de 139 pm) : les six orbitales p fusionnent en deux anneaux d'électrons, et la molécule gagne environ 150 kJ/mol de stabilité.",
  but:"Fais glisser le curseur λ de la structure de Kekulé (λ = 0, trois doubles liaisons localisées) à la molécule réelle (λ = 1). Regarde les longueurs de liaison et le recouvrement des orbitales p. Clique sur un carbone pour suivre son orbitale p, glisse pour tourner la molécule. En bas, les enthalpies d'hydrogénation chiffrent la stabilisation.",
  aRetenir:"Les six carbones du benzène sont sp² ; chacun garde une orbitale p perpendiculaire au plan du cycle. Chaque p recouvre ses deux voisines de la même façon : les six électrons π forment un nuage continu au-dessus et au-dessous du cycle. Les six liaisons C–C sont identiques (139 pm, indice 1,5), entre C–C (154 pm) et C=C (134 pm). Ce nuage délocalisé stabilise la molécule : l'hydrogénation du benzène libère 208 kJ/mol au lieu des 3 × 120 = 360 kJ/mol attendus pour trois C=C isolées, soit environ 150 kJ/mol d'énergie de résonance.",
  piege:"Les deux formules de Kekulé ne sont pas deux molécules qui s'échangent : ce sont deux écritures d'une seule molécule réelle, qui n'est ni l'une ni l'autre. Le cyclohexa-1,3,5-triène à liaisons alternées n'existe pas. Et « aromatique » ne veut pas dire « qui sent » : c'est un cycle plan, entièrement conjugué, avec 4n + 2 électrons π (6 pour le benzène).",
  build:function(k, S){
    var c = respCanvas(k, 0.78, 1.15);
    var gE = k.canvas(236);
    var st = {a:0.4, b:0.55, t:0, ts:0, spin:true, lam:0, demo:true, ph:0, sel:0};
    var lS = k.slider("λ : Kekulé (0) → molécule réelle (1)", 0, 1, 0.01, 0, "", function(v){ st.lam = v; st.demo = false; demoT.set(false); });
    var vS = k.seg("Vue des électrons π", [["p", "Orbitales p"], ["nuage", "Nuage π"], ["aucun", "Squelette seul"]], "p");
    var demoT = k.toggle("Animation Kekulé ⇄ réel", true, function(v){ st.demo = v; });
    var spinT = k.toggle("Rotation automatique", true, function(v){ st.spin = v; });
    var hT = k.toggle("Afficher les longueurs de liaison", true);
    var ro = k.readouts(["Liaisons C–C", "Indice de liaison", "L'orbitale p suivie recouvre", "Électrons π", "Stabilisation (résonance)"]);
    var nt = k.note("", "ok");
    /* souris : glisser = tourner ; cliquer sur un carbone = le suivre */
    var down = null, lastPr = null;
    c.cv.style.touchAction = "none";
    c.pointer(function(type, p){
      if (type === "down"){ down = {x:p.x, y:p.y, moved:false}; st.lx = p.x; st.ly = p.y; st.drag = true; return; }
      if (type === "drag" && down){
        if (Math.hypot(p.x - down.x, p.y - down.y) > 4) down.moved = true;
        st.a += (p.x - st.lx) * 0.012; st.b = clamp(st.b + (p.y - st.ly) * 0.012, -1.45, 1.45); st.lx = p.x; st.ly = p.y;
        if (down.moved){ st.spin = false; spinT.set(false); }
        k.redraw(); return;
      }
      if (type === "up" && down){
        if (!down.moved && lastPr){ var best = -1, bd = 1e9; for (var q = 0; q < 6; q++){ var d = Math.hypot(lastPr[q].x - p.x, lastPr[q].y - p.y); if (d < bd && d < lastPr[q].r + 12){ bd = d; best = q; } } if (best >= 0) st.sel = best; }
        down = null; st.drag = false; k.redraw();
      }
    });
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.demo){ st.ph += dt; var cyc = st.ph % 12, l = cyc < 2 ? 0 : cyc < 6 ? ease((cyc - 2) / 4) : cyc < 8 ? 1 : 1 - ease((cyc - 8) / 4); st.lam = l; lS.set(Math.round(l * 100) / 100); }
      if (st.spin && !st.drag){ st.ts += dt; st.a = 0.4 + st.ts * 0.22; st.b = 0.55 + 0.25 * Math.sin(st.ts * 0.3); }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, t = st.t, lam = st.lam, mode = vS.value;
      var d1 = 1.34 + 0.05 * lam, d2 = 1.54 - 0.15 * lam;
      c.clear();
      var benchY = H * (ph ? 0.93 : 0.88);
      benchBg(ctx, W, H, benchY);
      var bw = ph ? W * 0.13 : Math.min(W * 0.11, 70), bx = ph ? W * 0.1 : W * 0.12;
      bottle(ctx, bx, benchY + 2, bw, bw * 2.2, "Benzène", "C₆H₆", ["flamme", "!"]);
      var box = ph ? {x:W * 0.22, y:8, w:W * 0.78 - 8, h:benchY - 16} : {x:W * 0.24, y:10, w:W * 0.76 - 10, h:benchY - 20};
      loupe(ctx, box, [bx, benchY - bw * 1.55], "#6d5ce6");
      loupeFrame(ctx, box, "#ffffff", "#e9e6f7");
      clipBox(ctx, box);
      var R = hexRing(d1, d2), atoms = [], bonds = [], extra = [], i;
      for (i = 0; i < 6; i++) atoms.push(At("C", R[i], {lab:String(i + 1)}));
      for (i = 0; i < 6; i++){
        var prv = R[(i + 5) % 6], nxt = R[(i + 1) % 6], ext = nrm(sub(mul(R[i], 2), add(prv, nxt)));
        atoms.push(At("H", add(R[i], mul(ext, 1.09))));
        bonds.push({a:i, b:6 + i, o:1});
      }
      /* liaisons C–C : 1 = C1–C2 (courte), 2 = C2–C3 (longue)… ; ordre affiché 2 → 1,5 et 1 → 1,5 */
      for (i = 0; i < 6; i++){
        var shortB = i % 2 === 0;
        bonds.push({a:i, b:(i + 1) % 6, o:mode === "aucun" ? (shortB && lam < 0.5 ? 2 : 1) : 1, w:1});
      }
      var sc = Math.min(box.w - 20, box.h - 50) / 4.7;
      var V = {st:st, sc:sc, cx:box.x + box.w * 0.5, cy:box.y + box.h * 0.53};
      var Y = [0, 1, 0], sel = st.sel;
      if (mode === "p"){
        for (i = 0; i < 6; i++){
          var hl = i === sel, colT = hl ? "#f0a030" : "#5b7be8", colB = hl ? "#e07a1f" : "#e86f6f";
          extra.push(lobeItem(ctx, V, add(R[i], [0, 0.18, 0]), Y, 1.25, 0.40, colT, 0.62));
          extra.push(lobeItem(ctx, V, add(R[i], [0, -0.18, 0]), mul(Y, -1), 1.25, 0.40, colB, 0.62));
        }
        /* recouvrement latéral entre voisines */
        for (i = 0; i < 6; i++){
          var ov = i % 2 === 0 ? 1 : lam, j2 = (i + 1) % 6, pts = [];
          if (ov < 0.03) continue;
          for (var q = 1; q < 6; q++){ var m0 = lerp3(R[i], R[j2], q / 6); pts.push(add(m0, [0, 0.75, 0])); pts.push(add(m0, [0, -0.75, 0])); }
          extra = extra.concat(cloudItems(ctx, V, pts, 0.5, "#7b5cf0", ov * 0.9, 0.3));
        }
      } else if (mode === "nuage"){
        var ptsT = [], ptsB = [];
        for (i = 0; i < 6; i++){
          var w8 = i % 2 === 0 ? 1 : lam, j3 = (i + 1) % 6;
          for (var q2 = 0; q2 < 8; q2++){
            var u = q2 / 8, ww = i % 2 === 0 ? 1 : lam;
            if (ww < 0.04) continue;
            var m1 = lerp3(R[i], R[j3], u);
            ptsT.push({p:add(mul(m1, 1.0), [0, 0.72, 0]), w:ww}); ptsB.push({p:add(m1, [0, -0.72, 0]), w:ww});
          }
          void w8;
        }
        [ptsT, ptsB].forEach(function(L, s2){
          L.forEach(function(o){ extra = extra.concat(cloudItems(ctx, V, [o.p], 0.62, s2 ? "#e86f6f" : "#5b7be8", o.w * 0.85, 0)); });
        });
      }
      var pr = drawScene(c, V, atoms, bonds, extra);
      lastPr = pr;
      /* repère du carbone suivi */
      var ps = pr[sel]; ctx.save(); ctx.strokeStyle = "#e07a1f"; ctx.lineWidth = 2.5; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(ps.x, ps.y, ps.r + 6, 0, 7); ctx.stroke(); ctx.restore();
      /* longueurs de liaison */
      if (hT.value){
        for (i = 0; i < 6; i++){
          var j4 = (i + 1) % 6, mm = mul(add(R[i], R[j4]), 0.5), out = add(mm, mul(nrm(mm), 0.95)), pm = proj3(out, st, sc, V.cx, V.cy);
          var L1 = Math.round((i % 2 === 0 ? d1 : d2) * 100);
          var colL = Math.abs(L1 - 139) < 1.5 ? "#1f8a5a" : (i % 2 === 0 ? "#1d4fae" : "#a35a00");
          label(ctx, L1 + " pm", pm.x, pm.y, {size:ph ? 10.5 : 11.5, col:colL, bg:"rgba(255,255,255,.85)"});
        }
      }
      ctx.restore();
      var title = lam < 0.05 ? "Kekulé : 3 C=C courtes, 3 C–C longues (n'existe pas)" : lam > 0.95 ? "Benzène réel : 6 liaisons identiques, nuage π continu" : "Les liaisons s'égalisent, les p se recouvrent toutes";
      label(ctx, title, box.x + 12, box.y + 18, {size:fitSize(ctx, title, box.w - 24, ph ? 12 : 13.5, 700), align:"left", col:"#13233a", bg:"rgba(255,255,255,.9)"});
      label(ctx, "glisse : tourner · clic sur un C : le suivre", box.x + box.w - 10, box.y + box.h - 14, {size:ph ? 10.5 : 11, align:"right", col:"#8a95a3", weight:600});
      /* ---- diagramme d'énergie : hydrogénation ---- */
      gE.clear(); var e = gE.ctx, GW = gE.W, GH = gE.H, small = GW < 520;
      e.fillStyle = "#fbfcfe"; e.fillRect(0, 0, GW, GH);
      var top = 62, base = GH - 34, Ysc = (base - top) / 380, Yv = function(v){ return base - v * Ysc; };
      label(e, "Énergie libérée par l'hydrogénation en cyclohexane (kJ/mol)", 10, 13, {size:fitSize(e, "Énergie libérée par l'hydrogénation en cyclohexane (kJ/mol)", GW - 20, 12, 700), align:"left", col:"#2c3a4e"});
      var cols = [["cyclohexène", "+ H₂", -BZ_DH.ene, "#5f6b7a"], ["cyclohexa-1,3-diène", "+ 2 H₂", -BZ_DH.diene, "#5f6b7a"], ["« cyclohexatriène »", "+ 3 H₂ (prévu)", -BZ_DH.triene, "#1d4fae"], ["benzène", "+ 3 H₂ (mesuré)", -BZ_DH.benz, "#7b3fb0"]];
      var cw = (GW - 50) / 4, x0 = 40;
      e.strokeStyle = "#8a95a3"; e.lineWidth = 1.2; e.beginPath(); e.moveTo(x0 - 6, base); e.lineTo(GW - 8, base); e.stroke();
      label(e, "cyclohexane (0)", x0 - 4, base + 12, {size:10.5, align:"left", col:"#5f6b7a", weight:600});
      cols.forEach(function(cl, q){
        var cx = x0 + cw * (q + 0.5), y = Yv(cl[2]), on = (q === 2 && lam < 0.5) || (q === 3 && lam >= 0.5);
        e.save(); e.strokeStyle = cl[3]; e.lineWidth = on ? 4 : 2.5; e.beginPath(); e.moveTo(cx - cw * 0.36, y); e.lineTo(cx + cw * 0.36, y); e.stroke();
        e.globalAlpha = 0.18; e.fillStyle = cl[3]; e.fillRect(cx - cw * 0.12, y, cw * 0.24, base - y); e.restore();
        S.draw.arrow(gE, cx, y + 3, cx, base - 3, cl[3], on ? 2.2 : 1.4);
        label(e, "−" + cl[2], cx + 5, (y + base) / 2, {size:small ? 10.5 : 11.5, align:"left", col:cl[3], bg:"rgba(255,255,255,.85)"});
        var nm = cl[0], fz = fitSize(e, nm, cw - 4, small ? 10.5 : 11.5, 700);
        label(e, nm, cx, y - 20, {size:fz, col:on ? "#13233a" : "#5f6b7a", weight:on ? 800 : 700});
        label(e, cl[1], cx, y - 8, {size:fitSize(e, cl[1], cw - 4, 10.5, 600), col:"#5f6b7a", weight:600});
      });
      /* énergie de résonance */
      var xa = x0 + cw * 3.5 - cw * 0.42, ya = Yv(360), yb = Yv(208);
      e.save(); e.strokeStyle = "#e07a1f"; e.setLineDash([4, 3]); e.lineWidth = 1.4; e.beginPath(); e.moveTo(x0 + cw * 2.86, ya); e.lineTo(xa, ya); e.stroke(); e.restore();
      S.draw.arrow(gE, xa, ya + 2, xa, yb - 2, "#e07a1f", 2);
      label(e, "152", xa - 4, (ya + yb) / 2, {size:12, align:"right", col:"#e07a1f", bg:"rgba(255,255,255,.9)"});
      /* valeurs */
      var r1 = Math.round(d1 * 100), r2 = Math.round(d2 * 100);
      ro.set(0, r1 === r2 ? "6 × " + r1 + " pm" : "3 × " + r1 + " + 3 × " + r2 + " pm");
      ro.set(1, lam > 0.995 ? "1,5 partout" : F(2 - 0.5 * lam, 2) + " et " + F(1 + 0.5 * lam, 2));
      var nb1 = (sel + 1) % 6 + 1, nb2 = (sel + 5) % 6 + 1, partner = sel % 2 === 0 ? nb1 : nb2, other = sel % 2 === 0 ? nb2 : nb1;
      ro.set(2, "C" + (sel + 1) + " → " + (lam > 0.95 ? "C" + partner + " et C" + other + " (pareil)" : lam < 0.05 ? "C" + partner + " seulement" : "C" + partner + " (fort), C" + other + " (" + Math.round(lam * 100) + " %)"));
      ro.set(3, "6 = 4n + 2 (n = 1)");
      ro.set(4, "360 − 208 = 152 kJ/mol");
      var msg = lam < 0.05 ? "Structure de Kekulé : chaque p ne recouvre qu'une voisine, d'où trois liaisons π localisées. Une telle molécule libérerait 3 × 120 = 360 kJ/mol par hydrogénation."
        : lam > 0.95 ? "Molécule réelle : chaque p recouvre ses deux voisines de la même façon, les six électrons π sont délocalisés sur tout le cycle (deux anneaux, au-dessus et au-dessous du plan). Hydrogénation mesurée : 208 kJ/mol seulement, le benzène est 152 kJ/mol plus stable que prévu."
        : "Entre les deux : les liaisons courtes s'allongent, les longues raccourcissent, et le recouvrement des p devient le même tout autour du cycle.";
      nt.set(msg + " Comparaison : pour le cyclohexa-1,3-diène, 232 kJ/mol au lieu de 240 (2 × 120), la conjugaison ne gagne que 8 kJ/mol. <i>Valeurs de ΔH arrondies ; λ intermédiaire = morphing géométrique.</i>", "ok");
    });
  }
});

/* ====================================================================== */
/* 3. Ouvrir un époxyde : acide ou basique ?                               */
/* ====================================================================== */
function dihedral(p0, p1, p2, p3){
  var b0 = sub(p0, p1), b1 = nrm(sub(p2, p1)), b2 = sub(p3, p2);
  var v = sub(b0, mul(b1, dot(b0, b1))), w = sub(b2, mul(b1, dot(b2, b1)));
  return Math.atan2(dot(cross(b1, v), w), dot(v, w)) / DEG;
}
function epoxFrame(xi, mode){
  var acid = mode === "acide", Z = [0, 0, 1];
  var C1 = [-0.735, 0, 0], C2 = [0.735, 0, 0], O0 = [0, 1.23, 0];
  /* (R)-2-méthyloxirane : on place CH₃ sur C2 du côté qui donne R */
  var d2 = sp3pair(sub(C1, C2), sub(O0, C2), Z), meSide = 0, hC2;
  hC2 = add(C2, mul(d2[1], 1.09));
  if (cipRS(C2, O0, C1, add(C2, mul(d2[0], 1.51))) !== "R") meSide = 1;
  var X0 = acid ? C2 : C1, Y = acid ? C1 : C2, u = nrm(sub(O0, X0));
  var prot1 = acid ? ease(seg01(xi, 0.03, 0.18)) : 0;
  var nuIn = acid ? seg01(xi, 0.2, 0.36) : seg01(xi, 0.02, 0.18);
  var sn = acid ? ease(seg01(xi, 0.36, 0.6)) : ease(seg01(xi, 0.18, 0.5));
  var pr2 = acid ? ease(seg01(xi, 0.64, 0.8)) : ease(seg01(xi, 0.56, 0.76));
  /* l'oxygène du cycle s'écarte en tournant autour de Y */
  var yo = sub(O0, Y), sgn = dot(cross(sub(X0, Y), yo), Z) > 0 ? 1 : -1, open = 38.4 * DEG * sn;
  var O = add(Y, rotAx(yo, Z, sgn * open));
  if (acid) O = add(O, mul(u, 0.10 * prot1 * (1 - sn)));   /* C2–O s'allonge quand O est protoné */
  var X = add(X0, mul(u, -0.42 * sn));
  var Lnu = sn > 0 ? lerp(3.0, 1.43, sn) : lerp(5.6, 3.0, ease(nuIn));
  var Onu = add(X, mul(u, -Lnu));
  var atoms = [], bonds = [];
  function A(el, p, o){ atoms.push(At(el, p, o)); return atoms.length - 1; }
  var i1 = A("C", acid ? Y : X, {lab:"1"}), i2 = A("C", acid ? X : Y, {lab:"2"}), iO = A("O", O, {lab:"O"});
  var iX = acid ? i2 : i1, iY = acid ? i1 : i2;
  bonds.push({a:i1, b:i2, o:1});
  bonds.push({a:iY, b:iO, o:1});
  bonds.push({a:iX, b:iO, o:1, alpha:1 - sn, dash:sn > 0.02});
  /* substituants du carbone attaqué : parapluie qui se retourne */
  var X0lig = sp3pair(sub(Y, X0), sub(O0, X0), Z);
  function umb(d){ var c0 = dot(d, u), pp = sub(d, mul(u, c0)); return nrm(add(pp, mul(u, lerp(c0, 0.36, sn)))); }
  var Xlig = [umb(X0lig[0]), umb(X0lig[1])];
  var Ylig = sp3pair(sub(atoms[iX].p, Y), sub(O, Y), Z);
  function ligC(ci, dirs, isC2){
    dirs.forEach(function(d, q){
      if (isC2 && q === meSide){
        var im = A("C", add(atoms[ci].p, mul(d, 1.51))); bonds.push({a:ci, b:im, o:1});
        tetra3(mul(d, -1), [0, 1, 0], 0.5).forEach(function(e){ bonds.push({a:im, b:A("H", add(atoms[im].p, mul(e, 1.09))), o:1}); });
        atoms[im].me = true;
      } else bonds.push({a:ci, b:A("H", add(atoms[ci].p, mul(d, 1.09))), o:1});
    });
  }
  ligC(iX, Xlig, acid); ligC(iY, Ylig, !acid);
  var iMe = -1; atoms.forEach(function(a, q){ if (a.me) iMe = q; });
  /* nucléophile : CH₃O⁻ (basique) ou CH₃OH (acide) */
  var w = nrm(add(mul(Z, 0.75), mul(nrm(cross(u, Z)), 0.66 * sgn))), dMe = nrm(add(mul(u, 0.34), mul(w, 0.94)));
  var iN = A("O", Onu, {lab:"O"}), iNC = A("C", add(Onu, mul(dMe, 1.42)));
  bonds.push({a:iN, b:iNC, o:1});
  tetra3(mul(dMe, -1), [0, 1, 0], 0.2).forEach(function(e){ bonds.push({a:iNC, b:A("H", add(atoms[iNC].p, mul(e, 1.09))), o:1}); });
  bonds.push({a:iN, b:iX, o:1, alpha:sn, dash:sn < 0.98});
  var iHn = -1, iHo = -1;
  if (acid){
    var dHn = nrm(add(mul(u, 0.34), mul(w, -0.94))), hOn = add(Onu, mul(dHn, 0.97)), hAway = add(Onu, mul(dHn, 4.5));
    iHn = A("H", lerp3(hOn, hAway, pr2), {glow:pr2 > 0.05 && pr2 < 0.9 ? "rgba(42,111,219,.45)" : null, alpha:1 - pr2});
    bonds.push({a:iN, b:iHn, o:1, alpha:1 - pr2, dash:pr2 > 0.02});
    var dHo = nrm(add(nrm(sub(O0, mul(add(C1, C2), 0.5))), [0, 0, -0.6])), hOo = add(O, mul(dHo, 0.97)), hFar = add(O0, mul(dHo, 5));
    iHo = A("H", lerp3(hFar, hOo, prot1), {glow:prot1 < 0.98 ? "rgba(42,111,219,.45)" : null});
    bonds.push({a:iO, b:iHo, o:1, alpha:prot1, dash:prot1 < 0.98});
    if (prot1 > 0.5 && sn < 0.5){ atoms[iO].badge = "+"; atoms[iO].badgeCol = "#2a6fdb"; }
    if (sn >= 0.5 && pr2 < 0.5){ atoms[iN].badge = "+"; atoms[iN].badgeCol = "#2a6fdb"; }
    var gl = prot1 * (1 - sn);
    if (gl > 0.02){ atoms[i2].glow = "rgba(240,140,30," + (0.75 * gl).toFixed(3) + ")"; atoms[i1].glow = "rgba(240,140,30," + (0.25 * gl).toFixed(3) + ")"; }
  } else {
    var dHo2 = nrm(add(nrm(sub(O, Y)), [0, 0, 0.8])), hO2 = add(O, mul(rotAx(dHo2, Z, 0.3), 0.97)), hFar2 = add(O, mul(dHo2, 5));
    iHo = A("H", lerp3(hFar2, hO2, pr2), {glow:pr2 > 0.02 && pr2 < 0.98 ? "rgba(42,111,219,.45)" : null, alpha:pr2 > 0.001 ? Math.min(1, 0.3 + pr2 * 2) : 0});
    bonds.push({a:iO, b:iHo, o:1, alpha:pr2, dash:pr2 < 0.98});
    if (sn < 0.5){ atoms[iN].badge = "−"; atoms[iN].badgeCol = "#c0392b"; }
    if (sn >= 0.5 && pr2 < 0.5){ atoms[iO].badge = "−"; atoms[iO].badgeCol = "#c0392b"; }
  }
  return {atoms:atoms, bonds:bonds, i1:i1, i2:i2, iO:iO, iN:iN, iX:iX, iY:iY, iMe:iMe, iHo:iHo, iHn:iHn, sn:sn, prot1:prot1, pr2:pr2, nuIn:nuIn, u:u, acid:acid};
}
/* <v8 org-ouverture-epoxyde-3d> */
(function(){
var D = SFA.LX8;
/* refonte vague 11 (01/01/2027), d'après l'ébauche du lot C5 : l'époxyde en grand ; on pousse le nucléophile vers C1 (basique) ou C2 (acide), le cycle tendu s'ouvre ; les deux produits se comparent sous la scène */
/* petit moteur 3D dessiné à la main (vague 9) : boules, bâtons en volume, lobes d'orbitales, flèches courbes, charges ; nuit comprise */
var G3 = (function(){
  var G = {}, VIO = "#6a48d0";
  function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; } function sub(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function mul(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a){ return Math.sqrt(dot(a, a)); } function nrm(a){ return mul(a, 1 / (len(a) || 1)); } function mix(a, b, u){ return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  G.add = add; G.sub = sub; G.mul = mul; G.dot = dot; G.cross = cross; G.len = len; G.nrm = nrm; G.mix = mix;
  /* rotation de v autour de l'axe unitaire k */
  G.tour = function(v, k, w){ var c = Math.cos(w), s = Math.sin(w); return add(add(mul(v, c), mul(cross(k, v), s)), mul(k, dot(k, v) * (1 - c))); };
  /* couleurs le jour, la nuit ; rayon dessiné (Å) */
  var EL = G.EL = {C:["#5a6577", "#8794a9", 0.38], H:["#eef1f5", "#eef1f5", 0.25], O:["#d63a2f", "#e2574c", 0.38], N:["#3566c4", "#5b8df0", 0.38], Me:["#6f7b8e", "#8794a9", 0.49], R:["#8a95a6", "#8794a9", 0.5]};
  function rot(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; }
  G.rot = rot; G.pr = function(V, p){ var r = rot(V.o ? sub(p, V.o) : p, V.a, V.b), s = 1 / (1 - r[2] * 0.022); return {x:V.cx + r[0] * V.sc * s, y:V.cy - r[1] * V.sc * s, z:r[2], s:s}; };
  G.ball = function(ctx, x, y, r, col){ if (r < 0.4) return; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.35, [[0, D.shade(col, 0.66)], [0.4, col], [1, D.shade(col, -0.46)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.28)"; ctx.lineWidth = 0.8; ctx.stroke(); };
  G.stick = function(ctx, a, b, w, col, dash){ var dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy); if (L < 0.5) return; var nx = -dy / L * w / 2, ny = dx / L * w / 2, k = nx + ny < 0 ? 1 : -1; ctx.strokeStyle = D.lin(ctx, a.x + nx * k, a.y + ny * k, a.x - nx * k, a.y - ny * k, [[0, D.shade(col, -0.12)], [0.3, D.shade(col, 0.5)], [0.65, col], [1, D.shade(col, -0.45)]]); ctx.lineWidth = w; ctx.lineCap = "butt"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); if (dash) ctx.setLineDash([]); };
  /* contour projeté d'un ellipsoïde : centre c, demi-axes A (trois vecteurs) */
  G.ell = function(V, c, A){ var P = G.pr(V, c), a = 0, b = 0, d = 0; A.forEach(function(v){ var r = rot(v, V.a, V.b); a += r[0] * r[0]; b += r[0] * r[1]; d += r[1] * r[1]; }); var t = (a + d) / 2, q = Math.sqrt((a - d) * (a - d) / 4 + b * b), k = V.sc * P.s; return {x:P.x, y:P.y, z:P.z, rx:Math.sqrt(t + q) * k, ry:Math.sqrt(Math.max(0.0004, t - q)) * k, an:-0.5 * Math.atan2(2 * b, a - d)}; };
  G.lobe = function(ctx, e, col, al){ if (al < 0.02) return; ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(e.an); ctx.scale(1, e.ry / e.rx); ctx.fillStyle = D.rad(ctx, -e.rx * 0.25, -e.rx * 0.3, 0, e.rx * 1.25, [[0, D.rgba(D.shade(col, 0.55), 0.78 * al)], [0.65, D.rgba(col, 0.56 * al)], [1, D.rgba(D.shade(col, -0.15), 0.62 * al)]]); ctx.beginPath(); ctx.arc(0, 0, e.rx, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(e.an); ctx.strokeStyle = D.rgba(D.shade(col, -0.2), 0.5 * al); ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(0, 0, e.rx, e.ry, 0, 0, 6.2832); ctx.stroke(); ctx.restore(); };
  /* lobe de centre c, d'axe n (demi-longueur l), de demi-largeur w ; renvoie un objet triable */
  G.lob = function(ctx, V, c, n, l, w, col, al, m, wm){ var t1 = nrm(m || cross(n, Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 0, 1])), t2 = nrm(cross(n, t1)), E = G.ell(V, c, [mul(n, l), mul(t1, wm || w), mul(t2, w)]); return {z:E.z, f:function(){ G.lobe(ctx, E, col, al); }}; };
  /* dessine A = [{e, p, t (lettre), al, hi (couleur de l'anneau), col, r, ts}], B = [{a, b, o (1 à 3), al, dash, n (normale au plan pour la double), col}], X = objets {z, f} ; renvoie les atomes projetés */
  G.mol = function(ctx, V, A, B, X, o){ o = o || {}; var dk = D.dk(ctx), fd = dk ? "#16243a" : "#ffffff", L = [], g0 = ctx.globalAlpha, pr = A.map(function(a){ var q = G.pr(V, a.p); q.r = (a.r || EL[a.e][2]) * V.sc * q.s; q.al = a.al == null ? 1 : a.al; return q; });
    var zs = pr.map(function(q){ return q.z; }), z1 = Math.max.apply(null, zs), zr = Math.max(3, z1 - Math.min.apply(null, zs)); function fog(c, z){ return D.mix(c, fd, 0.3 * D.clamp((z1 - z) / zr, 0, 1)); }
    B.forEach(function(b){ var al = Math.min(pr[b.a].al, pr[b.b].al) * (b.al == null ? 1 : b.al); if (al < 0.02) return; var p = A[b.a].p, q = A[b.b].p, dir = nrm(sub(q, p)), l = len(sub(q, p)), r0 = (A[b.a].r || EL[A[b.a].e][2]) * 0.8, r1 = (A[b.b].r || EL[A[b.b].e][2]) * 0.8; if (l < r0 + r1) return; var s = add(p, mul(dir, r0)), e = sub(q, mul(dir, r1)), db = b.o == null ? 0 : D.clamp(b.o - 1, 0, 1), of = db ? mul(nrm(cross(dir, b.n || [0, 1, 0])), 0.125) : [0, 0, 0], col = b.col || (dk ? "#9aa7bb" : "#9aa4b2");
      var tr = b.o > 2.5; (tr ? [[1.35, 1], [-1.35, 1], [0, 1]] : db ? [[1, 1], [-1, db]] : [[0, 1]]).forEach(function(k){ var a0 = G.pr(V, add(s, mul(of, k[0] * db))), b0 = G.pr(V, add(e, mul(of, k[0] * db))); L.push({z:(a0.z + b0.z) / 2 - 0.02, f:function(){ ctx.globalAlpha = g0 * al * k[1]; G.stick(ctx, a0, b0, V.sc * (tr ? 0.095 : D.lerp(0.165, 0.12, db)) * (a0.s + b0.s) / 2, fog(col, (a0.z + b0.z) / 2), b.dash ? [Math.max(3, V.sc * 0.1), Math.max(2.4, V.sc * 0.075)] : null); }}); }); });
    pr.forEach(function(q, i){ var a = A[i]; if (q.al < 0.02) return; L.push({z:q.z, f:function(){ ctx.globalAlpha = g0 * q.al; if (a.hi){ var h = Math.max(4, V.sc * 0.075) * (a.hw || 1); ctx.fillStyle = D.rgba(a.hi, 0.34); ctx.beginPath(); ctx.arc(q.x, q.y, q.r + h, 0, 6.2832); ctx.fill(); ctx.strokeStyle = a.hi; ctx.lineWidth = 2; ctx.stroke(); } G.ball(ctx, q.x, q.y, q.r, fog(a.col || EL[a.e][dk ? 1 : 0], q.z));
        if (a.t){ var s = Math.min(a.ts || 18, q.r * (a.t.length > 2 ? 0.74 : a.t.length > 1 ? 0.92 : 1.1)); if (s >= 8.8) D.T(ctx, a.t, q.x, q.y + 0.5, {s:s, w:800, c:a.e === "H" ? "#13233a" : "#ffffff"}); } }}); });
    (X || []).forEach(function(x){ L.push({z:x.z, f:function(){ ctx.globalAlpha = g0 * (x.al == null ? 1 : x.al); x.f(); }}); });
    L.sort(function(a, b){ return a.z - b.z; }); D.raw(ctx, function(){ L.forEach(function(q){ q.f(); }); }); ctx.globalAlpha = g0; return pr; };
  /* charge : pastille + ou −, posée dans la direction w (radians) contre l'atome q */
  G.charge = function(ctx, q, sg, w, al, r){ if (al < 0.03) return; r = r || 9.5; var x = q.x + Math.cos(w) * (q.r + r * 0.45), y = q.y + Math.sin(w) * (q.r + r * 0.45); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; D.disc(ctx, x, y, r, sg > 0 ? D.BLUE : D.RED); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.lineWidth = 2.3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - r * 0.48, y); ctx.lineTo(x + r * 0.48, y); if (sg > 0){ ctx.moveTo(x, y - r * 0.48); ctx.lineTo(x, y + r * 0.48); } ctx.stroke(); ctx.restore(); }); return {x:x, y:y}; };
  /* flèche courbe des électrons, de p à q, bombée de h pixels, tracée jusqu'à u */
  G.arc = function(ctx, p, q, h, u, al, col){ if (u <= 0.04 || al < 0.03) return; u = Math.min(1, u); var dk = D.dk(ctx), dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1, cx = (p.x + q.x) / 2 - dy / L * h * 2, cy = (p.y + q.y) / 2 + dx / L * h * 2, P = [], i, n = 30; col = col || (dk ? "#ff8b80" : D.RED);
    for (i = 0; i <= n; i++){ var t = u * i / n; P.push([(1 - t) * (1 - t) * p.x + 2 * t * (1 - t) * cx + t * t * q.x, (1 - t) * (1 - t) * p.y + 2 * t * (1 - t) * cy + t * t * q.y]); }
    var E = P[n], F = P[n - 3], an = Math.atan2(E[1] - F[1], E[0] - F[0]), hs = 12, m = Math.max(2, n - 3 - Math.round(hs * 0.5 / (L / n)));
    D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; [[dk ? "#16243a" : "#ffffff", 6.4], [col, 3]].forEach(function(z, j){ ctx.strokeStyle = ctx.fillStyle = z[0]; ctx.lineWidth = z[1]; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); P.forEach(function(r, k){ if (k > m) return; if (k) ctx.lineTo(r[0], r[1]); else ctx.moveTo(r[0], r[1]); }); ctx.lineTo(E[0] - Math.cos(an) * hs * 0.75, E[1] - Math.sin(an) * hs * 0.75); ctx.stroke(); ctx.beginPath(); ctx.moveTo(E[0], E[1]); ctx.lineTo(E[0] - Math.cos(an - 0.46) * hs, E[1] - Math.sin(an - 0.46) * hs); ctx.lineTo(E[0] - Math.cos(an + 0.46) * hs, E[1] - Math.sin(an + 0.46) * hs); ctx.closePath(); if (j) ctx.fill(); else { ctx.lineWidth = 3.4; ctx.stroke(); } }); ctx.restore(); }); };
  /* point du bord de l'atome q, du côté du point p (marge m) */
  G.bord = function(q, p, m){ var a = Math.atan2(p.y - q.y, p.x - q.x); return {x:q.x + Math.cos(a) * (q.r + (m || 0)), y:q.y + Math.sin(a) * (q.r + (m || 0))}; };
  G.ombre = function(ctx, x, y, rx, ry, a){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = D.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + (D.dk(ctx) ? a * 2.4 : a) + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); }); };
  /* puissance de dix pour les cases (HTML) : 4,9·10<sup>10</sup> */
  G.sci = function(x, d){ var p = Number(x).toExponential(d == null ? 1 : d).split("e"); return p[0].replace(".", ",") + "·10<sup>" + String(+p[1]).replace("-", "−") + "</sup>"; };
  G.VIO = VIO; return G;
})();
var NUC = "#1a5fa8", PROT = "#1a7fc4", VERT = "#0f7a5c", AMB = "#a85a00";
function tl(K, t){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; }
/* molécule au point xi : groupes CH₃ réunis en une boule ; renvoie les atomes, les liaisons et les numéros utiles */
function epx(xi, mode){ var q = epoxFrame(xi, mode), nc = -1, hors = {}, A = [], B = [], num = [], r = {q:q}; q.bonds.forEach(function(b){ if (b.a === q.iN && b.b !== q.iX && q.atoms[b.b].el === "C") nc = b.b; }); q.bonds.forEach(function(b){ if ((b.a === q.iMe || b.a === nc) && q.atoms[b.b].el === "H") hors[b.b] = 1; });
  q.atoms.forEach(function(a, i){ if (hors[i]) return; num[i] = A.length; A.push({e:i === q.iMe || i === nc ? "Me" : a.el, p:a.p, al:a.alpha == null ? 1 : a.alpha, t:a.el === "O" ? "O" : i === q.iMe || i === nc ? "CH_{3}" : i === q.iHo || i === q.iHn ? "H" : "", ts:17}); });
  q.bonds.forEach(function(b){ if (!hors[b.b] && !hors[b.a]) B.push({a:num[b.a], b:num[b.b], al:b.alpha == null ? 1 : b.alpha, dash:b.dash}); });
  ["i1", "i2", "iO", "iX", "iY", "iN", "iMe", "iHo", "iHn"].forEach(function(z){ r[z] = q[z] >= 0 ? num[q[z]] : -1; }); r.nc = num[nc]; r.A = A; r.B = B; return r; }
SFA.sim({
  id:"org-ouverture-epoxyde-3d", ch:"c10", tag:"Alcools et éthers",
  titre:"Ouvrir un époxyde : acide ou basique ?",
  resume:"Un cycle à trois atomes, tendu à 60°. En milieu basique, CH₃O⁻ attaque le carbone le moins encombré, C1 ; en milieu acide, CH₃OH attaque surtout le plus substitué, C2. Toujours par l'arrière : pousse le nucléophile et regarde le cycle s'ouvrir.",
  but:"Choisis le milieu, puis attrape le nucléophile (anneau bleu) et pousse-le vers le carbone : le cycle s'ouvre du côté opposé. Compare les deux produits sous la scène : quel carbone porte –OCH₃ ? Glisse ailleurs pour tourner la molécule ; le bouton « Vue dans l'axe C1–C2 » montre que –OCH₃ et –OH sont en anti.",
  aRetenir:"Le cycle de l'époxyde (angles d'environ 60° au lieu de 109,5°) est très tendu, environ 114 kJ/mol : il s'ouvre facilement, ce qu'un éther ordinaire ne fait pas. Milieu basique (CH₃O⁻, bon nucléophile) : SN2 pure, l'attaque se fait sur le carbone le moins encombré (C1). Milieu acide : l'oxygène est d'abord protoné, la liaison C–O la plus faible est celle du carbone le plus substitué (C2, qui porte le mieux la charge +) : le méthanol, nucléophile faible, attaque C2. Dans les deux cas l'attaque se fait par l'arrière (anti par rapport à l'oxygène) : inversion de configuration du carbone attaqué, ouverture anti.",
  piege:"Ne pas inverser les deux règles : base → carbone le moins substitué (encombrement), acide → carbone le plus substitué (caractère carbocation). Et « inversion » ne veut pas toujours dire « R devient S » : en milieu basique, C2 n'est pas attaqué et garde sa configuration (R) ; en milieu acide, C2 est attaqué et passe de R à S. Avec un C2 secondaire comme ici, la préférence en milieu acide est faible (mélange des deux isomères) ; elle devient nette avec un carbone tertiaire (2,2-diméthyloxirane).",
  build:function(k, S){
    var VH = 620, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), TF = 32.2, Y1 = 90, Y2 = 462, YT = 470;
    var st = {m:"base", xi:0, play:false, a:-0.16, b:0.24, T:0, al:1, fl:1, fait:{}, but:null, axe:false, g:null}, GM = {};
    var mS = k.seg("Milieu", [["base", "Basique (CH₃O⁻ Na⁺)"], ["acide", "Acide (CH₃OH, H⁺)"]], "base", function(v){ stop(); lance(v); });
    var xS = k.slider("Avancement ξ", 0, 1, 0.005, 0, "", function(v){ stop(); st.xi = v; st.play = false; });
    k.button("Lecture / pause", function(){ var on = demo.on; stop(); if (st.xi >= 0.999){ st.xi = 0; st.play = true; } else st.play = on ? false : !st.play; }, true);
    k.button("Vue dans l'axe C1–C2", function(){ stop(); st.xi = 1; st.play = false; st.axe = true; viser(); });
    var demo = D.demo(k, start), ro = k.readouts(["Carbone attaqué", "Angle C–C–O", "Configuration de C2", "Produit"]), nt = D.note(k);
    function lance(m){ st.m = m; mS.set(m); st.xi = 0; st.play = true; if (st.axe) droit(); }
    function droit(){ st.axe = false; st.but = {a:-0.16, b:0.24}; }
    function off(m, xi){ return m === "acide" ? {a:-0.16 * D.ease(D.u(xi, 0.38, 0.62)), b:-0.19 * D.ease(D.u(xi, 0.16, 0.34)) - 0.13 * D.ease(D.u(xi, 0.38, 0.62))} : {a:-0.26 * D.ease(D.u(xi, 0.2, 0.5)), b:-0.04 * D.ease(D.u(xi, 0.2, 0.5))}; }
    function viser(){ var of = off(st.m, 1), q = epoxFrame(1, st.m), v = nrm(sub(q.atoms[q.i1].p, q.atoms[q.i2].p)), a = Math.atan2(-v[0], v[2]), zp = -v[0] * Math.sin(a) + v[2] * Math.cos(a), b = Math.atan2(v[1], zp); while (a - st.a > Math.PI) a -= 2 * Math.PI; while (st.a - a > Math.PI) a += 2 * Math.PI; st.but = {a:a - of.a, b:b - of.b}; }
    function stop(){ if (!demo.on) return; demo.stop(); st.al = 1; st.fl = 1; }
    function start(){ st.a = -0.16; st.b = 0.24; st.but = null; st.axe = false; st.play = false; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var m = t < 13.6 || (t >= 25.4 && t < 28.8) ? "base" : "acide"; if (st.m !== m || mS.value !== m){ st.m = m; mS.set(m); }
      if (t >= 25.4){ st.xi = 1; st.fl = 1; st.al = Math.min(D.u(t, 25.4, 25.75), t < 28.8 ? 1 - D.u(t, 28.5, 28.8) : D.u(t, 28.8, 29.1), 1 - D.u(t, 31.9, 32.2)); }
      else if (m === "base"){ st.xi = tl([[0, 0.14], [3.2, 0.156], [4.5, 0.17], [7.9, 0.18], [10, 0.5], [10.4, 0.55], [11.8, 0.78], [12.1, 1]], t); st.fl = D.u(t, 4.7, 6); st.al = 1 - D.u(t, 13.3, 13.6); }
      else { st.xi = tl([[14.2, 0], [16, 0.19], [16.4, 0.2], [18, 0.35], [20.3, 0.36], [22.5, 0.6], [22.9, 0.63], [24.1, 0.82], [24.4, 1]], t); st.fl = t < 16.6 ? D.u(t, 14.1, 14.9) : D.u(t, 18.2, 19.5); st.al = Math.min(D.u(t, 13.6, 13.95), 1 - D.u(t, 25.1, 25.4)); }
      st.fait = {base:t >= 12.1, acide:t >= 24.4}; }
    function titre(t){ return D.titre(t, [[0, [["Triangle C–C–O :"]], [["quel carbone est attaqué ?"]]],
        [3.2, [["CH_{3}O^{−} attaque C1, "], ["par l'arrière", NUC]]],
        [7.9, [["Le cycle tendu "], ["s'ouvre", D.RED]]],
        [13.6, [["En milieu acide : "], ["H^{+} d'abord", AMB]]],
        [16.6, [["CH_{3}OH attaque C2, "], ["par l'arrière", NUC]]],
        [20.3, [["Le cycle s'ouvre, "], ["C2 se retourne", D.RED]]],
        [25.4, [["Base : C1, le plus libre", VERT]], [["Acide : surtout C2, le plus chargé", AMB]]]]); }
    /* bandeau : titre seul centré en hauteur, ou titre et phrase */
    function tete(ctx, W, big, small){ if (small && Array.isArray(small[0])){ var y = W < 420 ? 21 : 24, k = [big, small]; while (y > 13 && Math.max(D.segW(ctx, big, y), D.segW(ctx, small, y)) > W - 46) y -= 0.5; D.card(ctx, 10, 10, W - 20, 72); k.forEach(function(l, i){ D.seg(ctx, l, 24, 33 + i * 27, y, "left"); }); return; } if (small) return D.head(ctx, W, big, small, null, 1); var L = typeof big === "string" ? [[big]] : big, z = W < 420 ? 24 : 29; D.card(ctx, 10, 10, W - 20, 72); while (z > 15 && D.segW(ctx, L, z) > W - 48) z -= 0.5; D.seg(ctx, L, 24, 46, z, "left"); }
    /* ---- gestes ---- */
    var last = null, LAB = {};
    c.pointer(function(type, q){ var p = V.pt(q), sc = p.y > Y1 && p.y < Y2, n = (GM.n || []).some(function(z){ return z.al > 0.2 && Math.hypot(p.x - z.x, p.y - z.y) < z.r + 12; }) && sc, tu = p.y > YT && p.y < VH - 8 ? p.x < GM.W / 2 ? "base" : "acide" : null;
      if (type === "move"){ c.cv.style.cursor = n ? "grab" : tu ? "pointer" : sc ? "move" : "default"; return; }
      if (type === "down"){ last = null; if (tu){ stop(); lance(tu); return; } if (n){ stop(); st.g = true; st.play = false; last = p; } else if (sc){ stop(); last = p; } }
      if (type === "drag" && last){ if (st.g){ var dx = GM.x.x - GM.o.x, dy = GM.x.y - GM.o.y, l = Math.hypot(dx, dy) || 1; if (l > 20){ GM.ux = dx / l; GM.uy = dy / l; } st.xi = D.clamp(st.xi + ((p.x - last.x) * GM.ux + (p.y - last.y) * GM.uy) / (GM.sc * (st.xi < (st.m === "base" ? 0.18 : 0.36) ? 16 : 6)), st.m === "base" ? 0.05 : 0.21, 1); } else { st.but = null; st.axe = false; st.a += (p.x - last.x) * 0.011; st.b = D.clamp(st.b + (p.y - last.y) * 0.011, -1.45, 1.45); } last = p; }
      if (type === "up"){ if (st.g && st.xi > (st.m === "base" ? 0.22 : 0.4)) st.play = true; st.g = null; last = null; } });
    /* ---- cadrage : boîte des atomes visibles, à l'échelle 1 ---- */
    function boite(r, a, b, sans){ var B = [9, 9, -9, -9], U = {a:a, b:b, sc:1, cx:0, cy:0}; r.A.forEach(function(z, i){ if (z.al < 0.3 || sans[i]) return; var q = G3.pr(U, z.p), h = G3.EL[z.e][2]; B[0] = Math.min(B[0], q.x - h); B[1] = Math.min(B[1], q.y - h); B[2] = Math.max(B[2], q.x + h); B[3] = Math.max(B[3], q.y + h); }); return B; }
    function cadre(m, xi, a, b, R, mx){ var xa = m === "base" ? 0.17 : 0.35, r0 = epx(0, m), s0 = {}; s0[r0.iN] = s0[r0.nc] = 1; if (r0.iHn >= 0) s0[r0.iHn] = 1; if (r0.iHo >= 0) s0[r0.iHo] = 1; var s1 = {}; if (r0.iHn >= 0) s1[r0.iHn] = 1; var B0 = boite(r0, a, b, s0), B1 = boite(epx(xa, m), a, b, m === "base" ? s0 : {}), Bn = boite(epx(xa, m), a, b, m === "base" ? (function(){ var z = {}; z[r0.iHo] = 1; return z; })() : {}), B2 = boite(epx(1, m), a, b, s1), w1 = D.ease(D.u(xi, m === "base" ? 0.02 : 0.05, m === "base" ? 0.15 : 0.32)), w2 = D.ease(D.u(xi, xa + 0.05, 0.8)); void B1;
      B0[1] -= 0.55; var B = B0.map(function(v, i){ return D.lerp(D.lerp(v, Bn[i], w1), B2[i], w2); }), sc = Math.min(mx, (R[2] - R[0]) / (B[2] - B[0]), (R[3] - R[1]) / (B[3] - B[1])); return {a:a, b:b, sc:sc, cx:(R[0] + R[2]) / 2 - (B[0] + B[2]) / 2 * sc, cy:(R[1] + R[3]) / 2 - (B[1] + B[3]) / 2 * sc}; }
    /* ---- une scène : molécule, cycle tendu, flèches, charges ---- */
    function scene(ctx, m, xi, W0, o){ var r = epx(xi, m), q = r.q, ac = m === "acide", X = [], A = r.A, P = function(i){ return G3.pr(W0, A[i].p); }, sn = q.sn, g0 = ctx.globalAlpha, dk = D.dk(ctx);
      if (sn < 0.98){ var t3 = [P(r.i1), P(r.i2), P(r.iO)]; X.push({z:(t3[0].z + t3[1].z + t3[2].z) / 3 - 0.6, al:1 - sn, f:function(){ ctx.fillStyle = D.rgba(D.ORANGE, 0.24 + 0.06 * Math.sin(st.T * 5)); ctx.beginPath(); ctx.moveTo(t3[0].x, t3[0].y); ctx.lineTo(t3[1].x, t3[1].y); ctx.lineTo(t3[2].x, t3[2].y); ctx.closePath(); ctx.fill(); }}); }
      var dit = !demo.on || demo.t >= (ac ? 16.6 : 3.2); A[r.iX].hi = dit && sn < 0.97 && xi > (ac ? 0.19 : 0.1) ? NUC : null; if (ac && sn < 0.02){ var vu = D.u(xi, 0.23, 0.29); A[r.iN].al *= vu; A[r.nc].al *= vu; if (r.iHn >= 0) A[r.iHn].al *= vu; } if (r.iHo >= 0 && (ac ? q.prot1 < 0.97 : q.pr2 < 0.97)) A[r.iHo].hi = PROT; if (r.iHn >= 0 && q.pr2 > 0.03) A[r.iHn].hi = PROT;
      if (sn > 0.97){ A[r.iN].hi = NUC; A[r.iO].hi = D.RED; }
      if (ac && q.prot1 > 0.5 && sn < 0.9){ var d2 = P(r.i2); X.push({z:d2.z - 0.4, al:(q.prot1 - 0.5) * 2 * (1 - sn), f:function(){ var R0 = W0.sc * 1.05; ctx.fillStyle = D.rad(ctx, d2.x, d2.y, 0, R0, [[0, D.rgba(PROT, 0.6)], [1, D.rgba(PROT, 0)]]); ctx.beginPath(); ctx.arc(d2.x, d2.y, R0, 0, 6.2832); ctx.fill(); }}); }
      var pr = G3.mol(ctx, W0, A, r.B, X), sg = ac ? 1 : -1, pN = pr[r.iN], pX = pr[r.iX], pO = pr[r.iO], pY = pr[r.iY];
      /* C1 et C2 : écrits à côté des boules, là où il y a le plus de place */
      var un = Math.hypot(pr[r.i1].x - pr[r.i2].x, pr[r.i1].y - pr[r.i2].y) < pr[r.i1].r * 1.1; (un ? [[r.i1, "C1, C2"]] : [[r.i1, "C1"], [r.i2, "C2"]]).forEach(function(z){ var q0 = pr[z[0]], hi = A[z[0]].hi, R1 = q0.r + (un ? 30 : 15) + (hi ? 5 : 0), best = -1e9, an = 0, j; for (j = 0; j < 24; j++){ var g = j / 24 * 2 * Math.PI, x = q0.x + R1 * Math.cos(g), y = q0.y + R1 * Math.sin(g), v = 26; pr.forEach(function(p, i){ if (i === z[0] || p.al < 0.25) return; v = Math.min(v, Math.hypot(p.x - x, p.y - y) - p.r - 11); for (var s = 1; s < 4; s++) if (r.B.some(function(b){ return (b.a === z[0] && b.b === i) || (b.b === z[0] && b.a === i); })) v = Math.min(v, Math.hypot(D.lerp(q0.x, p.x, s / 4) - x, D.lerp(q0.y, p.y, s / 4) - y) - 11); }); if (sn < 0.5) v -= 8 * Math.max(0, -Math.sin(g)); else if (z[0] === r.iY && !o.fin){ var k0 = Math.atan2(pO.y - pY.y, pO.x - pY.x), k1 = Math.atan2(pX.y - pY.y, pX.x - pY.x), km = Math.atan2(Math.sin(k0) + Math.sin(k1), Math.cos(k0) + Math.cos(k1)); v -= 60 * Math.max(0, Math.cos(g - km) - 0.35); } if (LAB[m + z[1]] != null) v += 5 * Math.cos(g - LAB[m + z[1]]); if (v > best){ best = v; an = g; } }
        var a0 = LAB[m + z[1]]; if (a0 == null) a0 = an; var dg = Math.atan2(Math.sin(an - a0), Math.cos(an - a0)); a0 += D.clamp(dg, -0.09, 0.09); LAB[m + z[1]] = a0; D.T(ctx, z[1], q0.x + R1 * Math.cos(a0), q0.y + R1 * Math.sin(a0), {s:Math.max(17, Math.min(21, W0.sc * 0.27)), w:800, c:hi ? NUC : D.INK, halo:true, hw:5}); });
      /* angle du cycle puis de la chaîne */
      var ang = Math.round(angDeg(sub(A[r.iX].p, A[r.iY].p), sub(A[r.iO].p, A[r.iY].p)));
      if (sn < 0.02){ D.T(ctx, "60°", (pX.x + pY.x + pO.x) / 3, (pX.y + pY.y + pO.y) / 3 + 3, {s:Math.min(19, W0.sc * 0.24), w:800, c:AMB, halo:true}); }
      else { var ux = (pX.x - pY.x) / Math.hypot(pX.x - pY.x, pX.y - pY.y) + (pO.x - pY.x) / Math.hypot(pO.x - pY.x, pO.y - pY.y), uy = (pX.y - pY.y) / Math.hypot(pX.x - pY.x, pX.y - pY.y) + (pO.y - pY.y) / Math.hypot(pO.x - pY.x, pO.y - pY.y), ul = Math.hypot(ux, uy); if (ul > 0.25 && !o.fin) D.T(ctx, ang + "°", pY.x + ux / ul * (pY.r + 24), pY.y + uy / ul * (pY.r + 20), {s:16, w:800, c:AMB, halo:true}); }
      /* flèches des électrons */
      var aA = D.clamp(1 - Math.abs(xi - (ac ? 0.36 : 0.18)) / 0.09, 0, 1), w = D.clamp(aA * 2.2, 0, 1), fl = o.fl;
      if (w > 0.03){ G3.arc(ctx, G3.bord(pN, {x:pX.x, y:pX.y}, 5), G3.bord(pX, {x:pN.x - 30 * sg, y:pN.y}, 6), 20 * sg, D.u(fl, 0, 0.6), w); var mi = {x:(pX.x + pO.x) / 2 + sg * 5, y:(pX.y + pO.y) / 2 - 2}; G3.arc(ctx, mi, G3.bord(pO, {x:pO.x + sg * 60, y:pO.y + 12}, 4), 17 * sg, D.u(fl, 0.45, 1), w); }
      if (ac){ var aP = D.clamp(1 - Math.abs(xi - 0.08) / 0.07, 0, 1), pH = pr[r.iHo]; if (aP > 0.05) G3.arc(ctx, G3.bord(pO, pH, 3), G3.bord(pH, pO, 5), 14, D.u(fl, 0, 0.7), D.clamp(aP * 2, 0, 1)); }
      /* charges */
      if (ac){ G3.charge(ctx, pO, 1, -2.5, D.u(q.prot1, 0.5, 0.8) * (1 - D.u(sn, 0.4, 0.7))); G3.charge(ctx, pN, 1, 2.4, D.u(sn, 0.5, 0.8) * (1 - D.u(q.pr2, 0.3, 0.6))); var dl = D.u(q.prot1, 0.7, 1) * (1 - D.u(sn, 0.1, 0.4)); if (dl > 0.03){ ctx.save(); ctx.globalAlpha = g0 * dl; D.raw(ctx, function(){ D.T(ctx, "δ+", pr[r.i2].x, pr[r.i2].y, {s:Math.min(21, pr[r.i2].r * 1.05), w:800, c:"#ffffff"}); D.T(ctx, "δ+", pr[r.i1].x, pr[r.i1].y, {s:12.4, w:800, c:"#ffffff"}); }); ctx.restore(); } }
      else { G3.charge(ctx, pN, -1, 2.3, 1 - D.u(sn, 0.35, 0.65)); G3.charge(ctx, pO, -1, -2.4, D.u(sn, 0.4, 0.7) * (1 - D.u(q.pr2, 0.3, 0.6))); var gn = (dit ? 1 : 0) * D.u(xi, 0.08, 0.13) * (demo.on ? D.u(demo.t, 3.3, 3.7) : 1) * (1 - D.u(xi, 0.19, 0.26)); if (gn > 0.03){ ctx.save(); ctx.globalAlpha = g0 * gn; var pm = pr[r.iMe]; D.tag(ctx, "CH_{3} encombre C2", Math.min(pm.x + 14, GM.W - 24 - 72), pm.y + pm.r + 18, {s:14, c:D.MUT}); ctx.restore(); } }
      return {pr:pr, r:r}; }
    /* ---- tuile du bas : formule topologique du produit ; le groupe OCH₃ en bleu ---- */
    function tuile(ctx, x, y, w, h, m, su, act){ var ac = m === "acide", dk = D.dk(ctx), col = ac ? AMB : VERT, cx = x + w / 2, e = Math.min(38, (w - 92) / 2.1), yb = y + h - 42; D.card(ctx, x, y, w, h); if (act){ D.rr(ctx, x + 1, y + 1, w - 2, h - 2, 11); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.stroke(); }
      D.fit(ctx, ac ? ["acide : CH_{3}OH, H^{+}"] : ["basique : CH_{3}O^{−}"], cx, y + 19, w - 16, {s:15, w:800, c:col});
      if (su < 0.02){ D.T(ctx, "?", cx, y + h / 2 + 10, {s:38, w:800, c:dk ? "#55657f" : "#b6c1cf"}); return; } ctx.save(); ctx.globalAlpha = su; var x1 = cx - e * 0.62 + 12, x2 = x1 + e, x3 = x2 + e, dy = e * 0.56, x0 = x1 - e * 0.72, lw = 3; function L(a, b, c0){ D.line(ctx, [a, b], c0 || D.INK, lw); }
      L([x1, yb - dy], [x2, yb]); L([x2, yb], [x3, yb - dy]); L([x1, yb - dy], [x0, yb - 3], ac ? D.RED : NUC); L([x2, yb], [x2, yb + 0.1]); var yt = yb - dy - e * 0.1;
      /* C2 est en bas du zigzag : son substituant part vers le bas */
      L([x2, yb], [x2, yb + 11], ac ? NUC : D.RED); D.T(ctx, ac ? "HO" : "CH_{3}O", x0 - 3, yb + 1, {s:15, w:800, c:ac ? D.RED : NUC, a:"right"}); D.T(ctx, ac ? "OCH_{3}" : "OH", x2 - (ac ? 7 : 6), yb + 20, {s:15, w:800, c:ac ? NUC : D.RED, a:"left"}); D.T(ctx, "C1", x1, yt - 10, {s:13, w:800, c:ac ? D.MUT : NUC}); D.T(ctx, "C2", x2 + 1, yb - 15, {s:13, w:800, c:ac ? NUC : D.MUT}); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, m = st.m, ac = m === "acide", xi = st.xi, R = [24, Y1 + 20, W - 24, Y2 - 20], prod = ac ? "2-méthoxypropan-1-ol" : "1-méthoxypropan-2-ol", fini = xi > (ac ? 0.82 : 0.78); GM.W = W; if (fini && !on) st.fait[m] = true;
      if (on){ var h = titre(t); tete(ctx, W, h[1], h[2]); }
      else { var pas = ac ? [[0.19, "H^{+} se fixe sur l'oxygène", ["C2, plus substitué, portera mieux la charge +"]], [0.36, [["CH_{3}OH vise C2", NUC]], ["pousse-le vers C2, à l'opposé de C2–O"]], [0.62, [["Le cycle s'ouvre, C2 se retourne", D.RED]], ["l'angle C–C–O passe de 60° à 109°"]], [0.82, "L'oxygène perd son H^{+}", ["le catalyseur H^{+} est rendu"]], [2, [["Acide : OCH_{3} surtout sur C2", AMB]], ["2-méthoxypropan-1-ol"]]] : [[0.18, [["CH_{3}O^{−} vise C1", NUC]], ["pousse-le vers C1, à l'opposé de C1–O"]], [0.52, [["Le cycle s'ouvre, C1 se retourne", D.RED]], ["l'angle C–C–O passe de 60° à 109°"]], [0.78, "L'alcoolate prend un H^{+}", ["il vient d'une molécule de méthanol"]], [2, [["Basique : OCH_{3} sur C1", VERT]], ["1-méthoxypropan-2-ol"]]], i = 0; while (xi >= pas[i][0]) i++; D.head(ctx, W, pas[i][1], st.axe && fini ? ["vue dans l'axe C1–C2 : –OCH_{3} et –OH à 180°, anti", "dans l'axe : –OCH_{3} et –OH en anti"] : pas[i][2]); }
      /* ---- scène ---- */
      D.card(ctx, 10, Y1, W - 20, Y2 - Y1); ctx.save(); D.rr(ctx, 11, Y1 + 1, W - 22, Y2 - Y1 - 2, 12); ctx.clip(); D.raw(ctx, function(){ var dk = D.dk(ctx); ctx.fillStyle = D.rad(ctx, W / 2, (Y1 + Y2) / 2, 20, W * 0.62, dk ? [[0, "rgba(70,110,170,.30)"], [1, "rgba(70,110,170,.04)"]] : [[0, "#f4f8fd"], [1, "#c3d6ec"]]); ctx.fillRect(10, Y1, W - 20, Y2 - Y1); }); var al = st.al, sw = on ? 0.06 * Math.sin(st.T * 0.55) : 0, of = off(m, xi), fin = on && t >= 25.4;
      if (al > 0.02){ var W0 = cadre(m, xi, st.a + sw + of.a, st.b + of.b, fin ? [R[0], R[1], R[2], R[3] - 34] : R, 98); ctx.globalAlpha = al; G3.ombre(ctx, W / 2, Y2 - 14, W * 0.34, 9, 0.11); var q = scene(ctx, m, xi, W0, {fl:on ? st.fl : 1, fin:fin}); if (fin) D.T(ctx, ac ? "OCH_{3} sur C2" : "OCH_{3} sur C1", W / 2, Y2 - 24, {s:mob ? 18 : 20, w:800, c:ac ? AMB : VERT}); GM.n = [q.pr[q.r.iN], q.pr[q.r.nc]]; GM.x = q.pr[q.r.iX]; GM.o = q.pr[q.r.iN]; GM.sc = W0.sc; if (!on && !st.play && !st.g && xi < 0.98 && GM.o.al > 0.3) D.appel(ctx, GM.o.x, GM.o.y, GM.o.r + 4, NUC, st.T); }
      ctx.restore();
      /* ---- les deux produits ---- */
      var wt = (W - 28) / 2, hT = VH - 10 - YT; tuile(ctx, 10, YT, wt, hT, "base", on ? D.u(t, 12.1, 12.6) : st.fait.base ? 1 : 0, !ac); tuile(ctx, 18 + wt, YT, wt, hT, "acide", on ? D.u(t, 24.4, 24.9) : st.fait.acide ? 1 : 0, ac);
      V.end(); if (Math.abs(xS.value - xi) > 0.004) xS.set(Math.round(xi * 200) / 200);
      /* ---- cases et note, calculées sur la géométrie ---- */
      var f = epoxFrame(xi, m), A = f.atoms, ang = angDeg(sub(A[f.iX].p, A[f.iY].p), sub(A[f.iO].p, A[f.iY].p)), c2 = A[f.i2].p, me = A[f.iMe].p, ou = f.sn >= 0.5, cfg = cipRS(c2, ou && ac ? A[f.iN].p : A[f.iO].p, A[f.i1].p, me), v1 = on && t < (ac ? 16.6 : 3.2), v2 = on && !fini;
      ro.set(0, v1 ? "?" : ac ? "C2, le plus substitué" : "C1, le moins encombré"); ro.set(1, "≈ " + Math.round(ang) + "°"); ro.set(2, !ou ? "R (départ)" : ac ? cfg + " (inversée)" : cfg + " (inchangée)"); ro.set(3, v2 ? "?" : prod);
      if (v1) nt("Le cycle à trois atomes force des angles de 60° au lieu de 109,5° : il ne demande qu'à s'ouvrir. Reste à savoir de quel côté.");
      else nt((ac ? "<b>Milieu acide.</b> L'oxygène protoné tire les électrons : la liaison C2–O, du côté du carbone le plus substitué, s'affaiblit le plus (halo bleu : C2 porte mieux la charge +). Le méthanol, nucléophile faible, attaque donc surtout C2, par l'arrière : (R) devient (S). Ici C2 est secondaire : on obtient un mélange, la préférence devient nette avec un carbone tertiaire." : "<b>Milieu basique.</b> CH₃O⁻ est un bon nucléophile : SN2 directe, sur le carbone le moins encombré, C1 (un CH₂). L'attaque se fait à 180° de l'oxygène ; C1 se retourne comme un parapluie. C2 n'est pas touché : il reste (R).") + (fini ? " Produit : " + prod + ", C₄H₁₀O₂, " + F(molM({C:4, H:10, O:2}), 2) + " g/mol ; dièdre O–C–C–O de " + Math.round(Math.abs(dihedral(A[f.iN].p, A[f.iX].p, A[f.iY].p, A[f.iO].p))) + "° : anti." : "") + " <i>Géométries idéalisées, CH₃ en une boule.</i>", "ok");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (st.play){ var v = st.m === "base" ? (st.xi < 0.05 ? 1 : st.xi < 0.18 ? 0.07 : st.xi < 0.52 ? 0.14 : 0.16) : (st.xi < 0.2 ? 0.1 : st.xi < 0.36 ? 0.08 : 0.13); st.xi = Math.min(1, st.xi + v * dt); if (st.xi >= 1) st.play = false; } if (st.but){ var e = Math.min(1, dt * 4); st.a += (st.but.a - st.a) * e; st.b += (st.but.b - st.b) * e; if (Math.abs(st.but.a - st.a) + Math.abs(st.but.b - st.b) < 0.004 && !st.axe) st.but = null; } }
      render(); }).play();
  }
});
})();
/* </v8 org-ouverture-epoxyde-3d> */

/* ====================================================================== */
/* 4. Le nucléophile arrive sur le carbonyle (angle de Bürgi-Dunitz)       */
/* ====================================================================== */
var AN_K = {
  but:{n:"butanone", f:"CH₃–CO–CH₂–CH₃", et:true},
  prop:{n:"propanone", f:"CH₃–CO–CH₃", et:false}
};
var AN_NU = {
  H:{n:"H⁻ (de NaBH₄)", L:1.09, prod:{but:["butan-2-ol", {C:4, H:10, O:1}], prop:["propan-2-ol", {C:3, H:8, O:1}]}, hsrc:"H₂O"},
  CN:{n:"CN⁻ (de KCN)", L:1.47, prod:{but:["2-hydroxy-2-méthylbutanenitrile", {C:5, H:9, N:1, O:1}], prop:["2-hydroxy-2-méthylpropanenitrile", {C:4, H:7, N:1, O:1}]}, hsrc:"HCN"}
};
var BD_MIN = 98, BD_MAX = 118, R_TRIG = 2.3;
SFA.sim({
  id:"org-addition-nucleophile-3d", ch:"c10", tag:"Carbonyles",
  titre:"Le nucléophile arrive sur le carbonyle",
  resume:"Une cétone plane en 3D : guide toi-même le nucléophile à la souris. La réaction ne part que s'il arrive au-dessus ou au-dessous du plan, sous un angle d'environ 107° avec C=O. Le carbone devient tétraédrique, et les deux faces donnent les deux énantiomères à parts égales.",
  but:"Attrape le nucléophile (la boule bleue) et amène-le sur le carbone du C=O. Essaie plusieurs angles : la réaction ne démarre que dans la zone verte, à environ 107° de la liaison C=O, au-dessus ou au-dessous du plan de la cétone. Glisse ailleurs pour tourner la vue. Change de face, puis lance 1000 molécules pour voir le bilan R / S.",
  aRetenir:"Le carbone du C=O est sp², plan et électrophile (δ+) ; son orbitale vide π* est perpendiculaire au plan. Le nucléophile l'attaque par-dessus ou par-dessous le plan, à environ 107° de la liaison C=O (angle de Bürgi-Dunitz) : ni de face (côté O, repoussé par les doublets de l'oxygène), ni dans le plan. Le carbone devient sp³ (tétraédrique), l'oxygène porte un − (alcoolate), puis il est protoné : on obtient un alcool. Avec une cétone dissymétrique (R ≠ R'), les deux faces sont équiprobables : on obtient un mélange racémique (50 % R, 50 % S).",
  piege:"La réaction crée un carbone asymétrique, mais pas une activité optique : sans catalyseur chiral, autant de molécules sont attaquées par le dessus que par le dessous, le produit est racémique. Avec la propanone (deux groupes identiques), les deux faces donnent la même molécule, qui n'est pas chirale. Et le nucléophile ne vient pas « en face » de l'oxygène : il arrive par l'arrière, au-dessus du plan.",
  build:function(k, S){
    var c = respCanvas(k, 0.82, 1.2);
    var st = {a:-0.5, b:0.3, t:0, spin:false, demo:true, dt0:0, face:1, nu:[-0.6, 3.3, 0], rho:0, react:false, done:false, msg:"", msgT:0, nR:0, nS:0, stat:null, grab:false};
    var kS = k.seg("Cétone", [["but", "Butanone (dissymétrique)"], ["prop", "Propanone (symétrique)"]], "but", function(){ reset(); st.nR = st.nS = 0; st.stat = null; });
    var nS0 = k.seg("Nucléophile", [["H", "H⁻ (NaBH₄)"], ["CN", "CN⁻ (KCN)"]], "H", function(){ reset(); st.nR = st.nS = 0; st.stat = null; });
    k.button("Recommencer", function(){ reset(); }, true);
    k.button("Lancer 1000 molécules", function(){ var r = 0; for (var q = 0; q < 1000; q++) if (Math.random() < 0.5) r++; st.stat = {r:r, s:1000 - r}; });
    var demoT = k.toggle("Démonstration automatique", true, function(v){ st.demo = v; st.dt0 = 0; reset(); });
    var piT = k.toggle("Montrer l'orbitale vide π* du C=O", true);
    var ro = k.readouts(["Angle O=C···Nu", "Distance C···Nu", "Carbone du C=O", "Face attaquée", "Produit", "M(produit)", "Bilan des attaques"]);
    var nt = k.note("", "ok");
    function reset(){ st.rho = 0; st.react = false; st.done = false; st.nu = [-0.6, 3.3 * (st.face || 1), 0]; st.msg = ""; st.dt0 = 0; }
    /* conversion souris → point du plan d'attaque (plan xy, z = 0) */
    var V = null;
    function toPlane(p){
      if (!V) return null;
      var o = proj3([0, 0, 0], st, V.sc, V.cx, V.cy), ex = proj3([1, 0, 0], st, V.sc, V.cx, V.cy), ey = proj3([0, 1, 0], st, V.sc, V.cx, V.cy);
      var ax = ex.x - o.x, ay = ex.y - o.y, bx = ey.x - o.x, by = ey.y - o.y, det = ax * by - ay * bx;
      if (Math.abs(det) < 0.18 * V.sc * V.sc) return null;
      var dx = p.x - o.x, dy = p.y - o.y;
      return [(dx * by - dy * bx) / det, (ax * dy - ay * dx) / det, 0];
    }
    var lastNuScr = null;
    dragView(c, st, function(type, p){
      if (type === "down"){
        if (lastNuScr && Math.hypot(p.x - lastNuScr.x, p.y - lastNuScr.y) < Math.max(26, lastNuScr.r + 12)){
          if (st.done || st.react){ if (!st.done) return true; reset(); }
          st.grab = true; st.demo = false; demoT.set(false); return true;
        }
        return false;
      }
      if (type === "drag" && st.grab && !st.react){
        var q = toPlane(p); if (!q) return true;
        var r = len(q); if (r < 1.0) q = mul(nrm(q), 1.0); if (r > 4.2) q = mul(nrm(q), 4.2);
        st.nu = q; tryReact(); k.redraw(); return true;
      }
      if (type === "up"){ st.grab = false; return true; }
      return true;
    });
    st.onview = function(){ k.redraw(); };
    function alphaOf(q){ return angDeg([1, 0, 0], q); }
    function tryReact(){
      var r = len(st.nu), al = alphaOf(st.nu);
      if (r > R_TRIG) { st.msg = ""; return; }
      if (al >= BD_MIN && al <= BD_MAX){ st.react = true; st.grab = false; st.face = st.nu[1] >= 0 ? 1 : -1; st.start = st.nu.slice(); st.msg = "ok"; return; }
      st.msg = al < BD_MIN ? "trop du côté de l'oxygène : ses doublets et sa charge δ− repoussent le nucléophile" : "trop près du plan de la molécule : le nucléophile ne rencontre pas l'orbitale π* et se heurte aux groupes du carbone";
      st.msgT = 2.2; st.nu = mul(nrm(st.nu), 2.9); st.grab = false;
    }
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.msgT > 0) st.msgT -= dt;
      if (st.react && !st.done){
        st.rho = Math.min(1, st.rho + dt * 0.45);
        if (st.rho >= 1){ st.done = true; st.doneT = 0; var cfg = st.cfg; if (cfg === "R") st.nR++; else if (cfg === "S") st.nS++; else st.nR++; }
      }
      if (st.done) st.doneT += dt;
      if (st.demo){
        st.dt0 += dt;
        var T = st.dt0, f = st.face;
        if (!st.react){
          if (T < 2.6){ var u = ease(T / 2.6), al = 70 * DEG, r = lerp(3.4, 2.25, u); st.nu = [r * Math.cos(al), f * r * Math.sin(al), 0]; if (T + dt >= 2.6) tryReact(); }
          else if (T < 3.4){ /* rebond */ }
          else if (T < 6.4){ var u2 = ease((T - 3.4) / 3.0), al2 = lerp(150, 107, u2) * DEG, r2 = lerp(3.4, 2.2, u2); st.nu = [r2 * Math.cos(al2), f * r2 * Math.sin(al2), 0]; if (T + dt >= 6.4) tryReact(); }
        } else if (st.done && st.doneT > 3.0){ st.face = -st.face; reset(); }
        st.a = -0.5 + 0.3 * Math.sin(st.t * 0.2);
      }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, t = st.t, K = AN_K[kS.value], N = AN_NU[nS0.value];
      c.clear();
      var benchY = H * (ph ? 0.93 : 0.88);
      benchBg(ctx, W, H, benchY);
      var fR = ph ? W * 0.075 : Math.min(W * 0.06, H * 0.08), fx = ph ? W * 0.12 : fR + 14, fy = benchY - fR;
      ctx.save(); ctx.fillStyle = "rgba(15,27,45,.25)"; ctx.beginPath(); ctx.ellipse(fx, benchY, fR * 0.8, fR * 0.16, 0, 0, 7); ctx.fill(); ctx.restore();
      var bw = ph ? W * 0.13 : Math.min(W * 0.07, 46);
      if (!ph) flask(ctx, fx, fy, fR, {liq:"#e2ebf5", level:0.5, t:t}); else fy = benchY - bw * 1.4;
      var box = ph ? {x:W * 0.25, y:8, w:W * 0.75 - 8, h:benchY - 16} : {x:W * 0.25, y:10, w:W * 0.75 - 10, h:benchY - 20};
      /* flacon centré entre le ballon et la loupe, sans toucher ni l'un ni l'autre */
      if (!ph) bw = Math.max(24, Math.min(46, box.x - fx - fR - 14));
      bottle(ctx, ph ? fx : (fx + fR + box.x) / 2, benchY + 2, bw, bw * 2.1, nS0.value === "H" ? "NaBH₄" : "KCN", nS0.value === "H" ? "réducteur" : "toxique", ["!"]);
      loupe(ctx, box, [fx, fy - fR * 0.1], "#3b6ec2");
      loupeFrame(ctx, box, "#ffffff", "#e6edf6");
      clipBox(ctx, box);
      var sc = Math.min(box.w - 20, box.h - 50) / 6.4;
      V = {st:st, sc:sc, cx:box.x + box.w * 0.5, cy:box.y + box.h * 0.5 + 6};
      /* ---- géométrie ---- */
      var rho = st.react ? st.rho : 0, f = st.face, bond = ease(seg01(rho, 0, 0.6)), prot = ease(seg01(rho, 0.62, 1));
      var nF = [0, f, 0];
      var atoms = [], bonds = [], extra = [];
      function A(el, p, o){ atoms.push(At(el, p, o)); return atoms.length - 1; }
      var C0 = [0, 0, 0], dO = [1, 0, 0], dMe = nrm([-0.5, 0, 0.866]), dR = nrm([-0.5, 0, -0.866]);
      function pyr(d){ return nrm(add(mul(d, lerp(1, Math.sqrt(8) / 3, bond)), mul(nF, -bond / 3))); }
      function rigid(d, pts){ var d2 = pyr(d), ax = cross(d, d2), an = Math.acos(clamp(dot(d, d2), -1, 1)); return len(ax) < 1e-6 ? pts : pts.map(function(p){ return rotAx(p, ax, an); }); }
      var iC = A("C", C0, {lab:""});
      var iO = A("O", mul(pyr(dO), lerp(1.22, 1.43, bond)), {lab:"O"});
      bonds.push({a:iC, b:iO, o:bond < 0.5 ? 2 : 1});
      /* groupe méthyle */
      var meC = mul(dMe, 1.51), meH = tetra3(mul(dMe, -1), [0, 1, 0], 0.3).map(function(e){ return add(meC, mul(e, 1.09)); });
      var g1 = rigid(dMe, [meC].concat(meH)), iMe = A("C", g1[0]); bonds.push({a:iC, b:iMe, o:1});
      g1.slice(1).forEach(function(p){ bonds.push({a:iMe, b:A("H", p), o:1}); });
      /* groupe éthyle (ou méthyle) */
      var iR;
      if (K.et){
        var C3 = mul(dR, 1.52), d34 = rotAx(mul(dR, -1), [0, 1, 0], 109.5 * DEG); if (d34[0] > 0) d34 = rotAx(mul(dR, -1), [0, 1, 0], -109.5 * DEG);
        var C4 = add(C3, mul(d34, 1.53)), h3 = sp3pair(mul(dR, -1), d34, [0, 1, 0]).map(function(e){ return add(C3, mul(e, 1.09)); });
        var h4 = tetra3(mul(d34, -1), [0, 1, 0], 0.1).map(function(e){ return add(C4, mul(e, 1.09)); });
        var g2 = rigid(dR, [C3, C4].concat(h3, h4));
        iR = A("C", g2[0]); var i4 = A("C", g2[1]); bonds.push({a:iC, b:iR, o:1}); bonds.push({a:iR, b:i4, o:1});
        bonds.push({a:iR, b:A("H", g2[2]), o:1}); bonds.push({a:iR, b:A("H", g2[3]), o:1});
        g2.slice(4).forEach(function(p){ bonds.push({a:i4, b:A("H", p), o:1}); });
      } else {
        var mC = mul(dR, 1.51), mH = tetra3(mul(dR, -1), [0, 1, 0], 0.9).map(function(e){ return add(mC, mul(e, 1.09)); });
        var g3 = rigid(dR, [mC].concat(mH)); iR = A("C", g3[0]); bonds.push({a:iC, b:iR, o:1});
        g3.slice(1).forEach(function(p){ bonds.push({a:iR, b:A("H", p), o:1}); });
      }
      /* nucléophile */
      var nuP, dirIn;
      if (st.react){ var dS = nrm(st.start), dF = nF, dd = slerpD(dS, dF, bond); nuP = mul(dd, lerp(len(st.start), N.L, bond)); dirIn = dd; }
      else { nuP = st.nu; dirIn = nrm(st.nu); }
      var iNu, bondNu = bond;
      if (nS0.value === "H"){
        iNu = A("H", nuP, {r:0.30});
        var Bp = add(nuP, mul(dirIn, lerp(1.21, 1.21 + 3.2 * prot + 1.4 * bond, bond > 0.98 ? 1 : 0) + 0)), iB = A("B", Bp, {lab:"B"});
        if (bond > 0.02) Bp = add(nuP, mul(dirIn, 1.21 + 2.6 * bond)), atoms[iB].p = Bp;
        bonds.push({a:iNu, b:iB, o:1, alpha:1 - bond, dash:bond > 0.02});
        tetra3(mul(dirIn, -1), [0, 0, 1], 0.6).forEach(function(e){ bonds.push({a:iB, b:A("H", add(Bp, mul(e, 1.21))), o:1}); });
        atoms[iB].badge = bond < 0.5 ? "−" : ""; atoms[iB].badgeCol = "#c0392b";
        atoms[iB].alpha = 1 - 0.5 * prot; for (var q = atoms.length - 3; q < atoms.length; q++) atoms[q].alpha = 1 - 0.5 * prot;
        atoms[iNu].glow = !st.react ? "rgba(42,111,219,.55)" : null;
      } else {
        iNu = A("C", nuP, {glow:!st.react ? "rgba(42,111,219,.55)" : null});
        var iN = A("N", add(nuP, mul(dirIn, 1.16)), {lab:"N"}); bonds.push({a:iNu, b:iN, o:3});
        if (bond < 0.5){ atoms[iNu].badge = "−"; atoms[iNu].badgeCol = "#c0392b"; }
      }
      bonds.push({a:iC, b:iNu, o:1, alpha:bond, dash:bond < 0.98});
      if (bond > 0.5 && prot < 0.5){ atoms[iO].badge = "−"; atoms[iO].badgeCol = "#c0392b"; }
      /* protonation de l'alcoolate */
      var oP = atoms[iO].p, dOH = nrm(add(nrm(oP), mul(nF, -0.55))), hIn = add(oP, mul(dOH, 0.97)), hFar = add(oP, mul(dOH, 4.5));
      var iHo = A("H", lerp3(hFar, hIn, prot), {alpha:prot > 0.01 ? 1 : 0, glow:prot > 0.02 && prot < 0.98 ? "rgba(42,111,219,.45)" : null});
      bonds.push({a:iO, b:iHo, o:1, alpha:prot, dash:prot < 0.98});
      /* δ+ sur le carbone */
      if (!st.react) atoms[iC].glow = "rgba(240,140,30,.45)";
      /* orbitale π* (BV) : gros lobes sur C, petits sur O, de phases opposées */
      if (piT.value && bond < 0.6){
        var pa = 0.55 * (1 - bond / 0.6);
        extra.push(lobeItem(ctx, V, [0, 0.1, 0], [0, 1, 0], 1.45, 0.5, "#4fa36b", pa));
        extra.push(lobeItem(ctx, V, [0, -0.1, 0], [0, -1, 0], 1.45, 0.5, "#c58a2c", pa));
        extra.push(lobeItem(ctx, V, add(atoms[iO].p, [0, 0.1, 0]), [0, 1, 0], 0.85, 0.36, "#c58a2c", pa));
        extra.push(lobeItem(ctx, V, add(atoms[iO].p, [0, -0.1, 0]), [0, -1, 0], 0.85, 0.36, "#4fa36b", pa));
      }
      /* zone de Bürgi-Dunitz (deux secteurs, au-dessus et au-dessous) */
      if (!st.react){
        [1, -1].forEach(function(fz){
          var pts = [], q2;
          for (q2 = 0; q2 <= 10; q2++){ var an = lerp(BD_MIN, BD_MAX, q2 / 10) * DEG; pts.push([1.25 * Math.cos(an), fz * 1.25 * Math.sin(an), 0]); }
          for (q2 = 10; q2 >= 0; q2--){ var an2 = lerp(BD_MIN, BD_MAX, q2 / 10) * DEG; pts.push([R_TRIG * Math.cos(an2), fz * R_TRIG * Math.sin(an2), 0]); }
          var P2 = pts.map(function(p){ return proj3(p, st, sc, V.cx, V.cy); }), zz = 0; P2.forEach(function(p){ zz += p.z; });
          extra.push({z:zz / P2.length - 0.3, f:function(){ ctx.save(); ctx.fillStyle = "rgba(31,157,85,.20)"; ctx.strokeStyle = "rgba(31,157,85,.7)"; ctx.lineWidth = 1.4; ctx.beginPath(); P2.forEach(function(p, j){ if (j) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }});
        });
      }
      var pr = drawScene(c, V, atoms, bonds, extra);
      lastNuScr = pr[iNu];
      /* tracé de l'angle O=C···Nu */
      var pC = pr[iC];
      if (!st.react || bond < 0.3){
        var al = alphaOf(st.react ? st.start : st.nu), ok = al >= BD_MIN && al <= BD_MAX, colA = ok ? "#1f8a5a" : "#c0392b";
        var pN = pr[iNu]; ctx.save(); ctx.strokeStyle = colA; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(pC.x, pC.y); ctx.lineTo(pN.x, pN.y); ctx.stroke(); ctx.setLineDash([]);
        var arc = []; for (var j = 0; j <= 16; j++){ var aa = al * DEG * j / 16, ff = (st.react ? st.start[1] : st.nu[1]) >= 0 ? 1 : -1; arc.push(proj3([0.8 * Math.cos(aa), ff * 0.8 * Math.sin(aa), 0], st, sc, V.cx, V.cy)); }
        ctx.beginPath(); arc.forEach(function(p, j){ if (j) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.stroke(); ctx.restore();
        var mA = arc[8]; label(ctx, Math.round(al) + "°", mA.x + (mA.x - pC.x) * 0.9, mA.y + (mA.y - pC.y) * 0.9, {size:ph ? 11.5 : 13, col:colA, bg:"rgba(255,255,255,.9)"});
      }
      if (!st.react && !(st.msgT > 0)){ var pN3 = pr[iNu]; label(ctx, N.n, clamp(pN3.x, box.x + 70, box.x + box.w - 70), clamp(pN3.y - pN3.r - 18, box.y + 46, box.y + box.h - 30), {size:ph ? 11 : 12.5, col:"#1d4fae", bg:"rgba(255,255,255,.88)"}); }
      if (prot > 0.02 && prot < 0.98){ var pH = pr[iHo]; label(ctx, "H⁺ (de " + N.hsrc + ")", clamp(pH.x + 20, box.x + 70, box.x + box.w - 70), clamp(pH.y - 14, box.y + 46, box.y + box.h - 30), {size:ph ? 11 : 12, col:"#1d4fae", bg:"rgba(255,255,255,.88)"}); }
      /* configuration du produit */
      var cfg = "", cP = atoms[iC].p, pOH = atoms[iO].p, pNu = atoms[iNu].p, pMe = atoms[iMe].p, pR = atoms[iR].p;
      if (K.et){ cfg = nS0.value === "H" ? cipRS(cP, pOH, pR, pMe) : cipRS(cP, pOH, pNu, pR); }
      st.cfg = K.et ? cfg : "";
      ctx.restore();
      var head = st.done ? (K.et ? "Produit : énantiomère (" + cfg + "), face du " + (f > 0 ? "dessus" : "dessous") : "Produit achiral : les deux faces donnent la même molécule")
        : st.react ? (bond < 1 ? "Le nucléophile se lie : le carbone devient tétraédrique" : "L'alcoolate prend un H⁺") : st.msgT > 0 ? "Repoussé !" : "Amène le nucléophile dans la zone verte";
      label(ctx, head, box.x + 12, box.y + 18, {size:fitSize(ctx, head, box.w - 24, ph ? 12 : 13.5, 700), align:"left", col:st.msgT > 0 && !st.react ? "#c0392b" : "#13233a", bg:"rgba(255,255,255,.9)"});
      if (st.msgT > 0 && !st.react){ wrapLabel(ctx, st.msg, box.x + 12, box.y + 44, box.w - 24, {size:ph ? 11 : 12, align:"left", col:"#8a2d1e", weight:600, bg:"#ffffff"}); }
      label(ctx, "attrape la boule bleue · glisse ailleurs pour tourner", box.x + box.w - 10, box.y + box.h - 14, {size:fitSize(ctx, "attrape la boule bleue · glisse ailleurs pour tourner", box.w - 20, ph ? 10.5 : 11, 600), align:"right", col:"#8a95a3", weight:600});
      /* bilan statistique dans la loupe */
      if (st.stat && K.et){
        var bx0 = box.x + 12, by0 = box.y + box.h - 52, bwid = Math.min(220, box.w - 24), pR2 = st.stat.r / 1000;
        ctx.save(); rr(ctx, bx0 - 4, by0 - 18, bwid + 8, 36, 8); ctx.fillStyle = "rgba(255,255,255,.92)"; ctx.fill();
        ctx.fillStyle = "#2a6fdb"; ctx.fillRect(bx0, by0, bwid * pR2, 10); ctx.fillStyle = "#e07a1f"; ctx.fillRect(bx0 + bwid * pR2, by0, bwid * (1 - pR2), 10); ctx.restore();
        label(ctx, "1000 molécules : " + st.stat.r + " R / " + st.stat.s + " S", bx0, by0 - 8, {size:11, align:"left", col:"#13233a"});
      }
      /* valeurs */
      var cur = st.react ? (bond < 0.98 ? null : nF) : st.nu, dNu = st.react ? len(pNu) : len(st.nu);
      var alS = st.react ? (bond > 0.98 ? angDeg(pOH, pNu) : alphaOf(st.start)) : alphaOf(st.nu);
      void cur;
      ro.set(0, Math.round(alS) + "°" + (st.react && bond > 0.98 ? " (tétraèdre)" : (alS >= BD_MIN && alS <= BD_MAX ? " (zone permise)" : "")));
      ro.set(1, Math.round(dNu * 100) + " pm");
      ro.set(2, bond < 0.1 ? "sp² (plan, 120°)" : bond > 0.98 ? "sp³ (tétraédrique)" : "en train de se pyramidaliser");
      ro.set(3, st.react ? (f > 0 ? "dessus" : "dessous") : (st.nu[1] >= 0 ? "visée : dessus" : "visée : dessous"));
      var P = N.prod[kS.value];
      ro.set(4, P[0] + (K.et && st.done ? " (" + cfg + ")" : "")); ro.set(5, F(molM(P[1]), 2) + " g/mol (" + fBrute(P[1]) + ")");
      var tot = st.nR + st.nS;
      ro.set(6, K.et ? (tot ? st.nR + " R / " + st.nS + " S" : "aucune encore") : (tot ? tot + " × la même molécule" : "aucune encore"));
      var msg = "<b>" + K.n + " + " + N.n + "</b> → " + P[0] + " (" + fBrute(P[1]) + "). ";
      msg += K.et ? "Le carbone du C=O porte deux groupes différents (CH₃ et C₂H₅) : chaque face donne un énantiomère. Une attaque par le dessus et une par le dessous sont aussi probables : mélange racémique."
                  : "Les deux groupes du carbone sont identiques (CH₃) : attaque par le dessus ou par le dessous, c'est la même molécule, achirale.";
      if (st.stat && K.et) msg += " Tirage de 1000 molécules : " + st.stat.r + " R et " + st.stat.s + " S, soit " + F(st.stat.r / 10, 1) + " % de R (≈ 50 %).";
      nt.set(msg + " <i>Zone permise : de " + BD_MIN + "° à " + BD_MAX + "° (angle observé ≈ 107°).</i>", "ok");
    });
  }
});

})();
