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
/* Chimie BA1 · chimie organique (lot P2-OD) : tautomérie céto-énolique, tests de Tollens et de Fehling, savon et micelle, basicité des amines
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
  if (b.hb){   /* liaison hydrogène : petits points */
    ctx.save(); ctx.globalAlpha = al; ctx.strokeStyle = b.col || "#2a8f5a"; ctx.lineWidth = Math.max(2, w * 0.55); ctx.lineCap = "round"; ctx.setLineDash([0.1, w * 1.6]);
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); ctx.restore(); return;
  }
  var o = b.o || 1, offs = o === 2 || o === 1.5 ? [-w * 0.85, w * 0.85] : o === 3 ? [-w * 1.35, 0, w * 1.35] : [0], lw = o === 1 ? w : w * 0.6;
  ctx.save(); ctx.globalAlpha = al; ctx.lineCap = "round";
  offs.forEach(function(of, ix){
    var x0 = p.x + ox * of, y0 = p.y + oy * of, x1 = q.x + ox * of, y1 = q.y + oy * of;
    ctx.setLineDash(b.dash || (o === 1.5 && ix === 1) ? [lw * 1.5, lw * 1.3] : []);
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

/* ---------- aides propres au lot P2-OD ---------- */
var SUPD = {"-":"⁻", "0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹"};
/* écriture scientifique à la belge : 5·10⁻⁹ (d chiffres après la virgule pour la mantisse) */
function sci(x, d){
  if (x === 0) return "0";
  var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (Math.abs(m) >= 9.995 && (d || 0) <= 2){ m /= 10; e += 1; }
  var ms = F(m, d == null ? 1 : d);
  if (/^1(,0+)?$/.test(ms)) ms = "";
  var es = String(e).split("").map(function(ch){ return SUPD[ch]; }).join("");
  return (ms ? ms + "·" : "") + "10" + es;
}
/* nombre « intelligent » : décimal si lisible, sinon scientifique */
function num(x, d){ var a = Math.abs(x); if (a !== 0 && (a < 0.01 || a >= 1e5)) return sci(x, 1); return F(x, d == null ? 2 : d); }
/* dégradé vertical de paillasse (sol du laboratoire) */
function bench(ctx, W, y, H){
  var g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, "#56606d"); g.addColorStop(0.08, "#3a424d"); g.addColorStop(1, "#272d35");
  ctx.fillStyle = g; ctx.fillRect(0, y, W, H - y);
  ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(0, y, W, 2);
}
/* mur carrelé du laboratoire */
function labWall(ctx, W, H, c0, c1){
  var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0 || "#eef3f8"); g.addColorStop(1, c1 || "#dde5ee"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.65)"; ctx.lineWidth = 1;
  for (var y = 22; y < H; y += 26){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  for (var r = 0, yy = 0; yy < H; yy += 26, r++){ for (var x = (r % 2) * 20; x < W; x += 40){ ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x, yy + 26); ctx.stroke(); } }
  ctx.restore();
}
/* point projeté d'une cible de flèche : indice d'atome ou [i, j] (milieu de liaison) */
function tgtPt(pr, s){ if (Array.isArray(s)) return {x:(pr[s[0]].x + pr[s[1]].x) / 2, y:(pr[s[0]].y + pr[s[1]].y) / 2, r:3}; return {x:pr[s].x, y:pr[s].y, r:pr[s].r || 6}; }
function drawArrows(ctx, pr, list, alpha, col){
  if (!list || alpha < 0.03) return;
  list.forEach(function(A){
    var p = tgtPt(pr, A.a), q = tgtPt(pr, A.b), dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1;
    var r0 = Array.isArray(A.a) ? 2 : p.r + 3, r1 = Array.isArray(A.b) ? 2 : q.r + 4;
    curly(ctx, p.x + dx / L * r0, p.y + dy / L * r0, q.x - dx / L * r1, q.y - dy / L * r1, A.bend || 26, col || "#13233a", alpha);
  });
}
/* images clés : interpolation des positions, des opacités, des liaisons et des charges entre deux images */
function bkey(b){ return b[0] < b[1] ? b[0] + "-" + b[1] : b[1] + "-" + b[0]; }
function kfMix(A, B, u){
  var P = A.P.map(function(p, i){ return lerp3(p, B.P[i], u); });
  var al = A.A.map(function(a, i){ return lerp(a, B.A[i], u); });
  var bonds = [], seen = {}, mA = {}, mB = {};
  A.B.forEach(function(b){ mA[bkey(b)] = b; }); B.B.forEach(function(b){ mB[bkey(b)] = b; });
  Object.keys(mA).concat(Object.keys(mB)).forEach(function(k){
    if (seen[k]) return; seen[k] = 1;
    var a = mA[k], b = mB[k], x = a || b;
    if (a && b){
      var same = (a[2] || 1) === (b[2] || 1) && !!a[3] === !!b[3];
      if (same) bonds.push({a:x[0], b:x[1], o:x[2] || 1, hb:!!x[3]});
      else bonds.push({a:x[0], b:x[1], o:u < 0.5 ? (a[2] || 1) : (b[2] || 1), hb:u < 0.5 ? !!a[3] : !!b[3], dash:u > 0.04 && u < 0.96});
    } else if (a) bonds.push({a:a[0], b:a[1], o:a[2] || 1, hb:!!a[3], dash:u > 0.04, alpha:1 - u});
    else bonds.push({a:b[0], b:b[1], o:b[2] || 1, hb:!!b[3], dash:u < 0.96, alpha:u});
  });
  var badges = {};
  [[A.bdg || {}, 1 - u], [B.bdg || {}, u]].forEach(function(L){ Object.keys(L[0]).forEach(function(i){ var s = L[0][i]; if (!badges[i]) badges[i] = {t:s, a:0}; if (badges[i].t === s) badges[i].a += L[1]; else if (L[1] > 0.5){ badges[i] = {t:s, a:L[1]}; } }); });
  var glow = {};
  [[A.glw || {}, 1 - u], [B.glw || {}, u]].forEach(function(L){ Object.keys(L[0]).forEach(function(i){ glow[i] = (glow[i] || 0) + L[1]; }); });
  return {P:P, A:al, bonds:bonds, badges:badges, glow:glow};
}
function floorShadow(ctx, x, y, rx, ry, a){
  ctx.save(); var g = ctx.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, "rgba(15,27,45," + (a || 0.16) + ")"); g.addColorStop(1, "rgba(15,27,45,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); ctx.restore();
}
/* bandeau en bas de scène : titre + sous-titre sur deux lignes au plus (la police se réduit si nécessaire) */
function bannerBox(ctx, W, by, bh, title, sub2, col, ph){
  ctx.save(); ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.strokeStyle = "#d9e0ea"; rr(ctx, 8, by, W - 16, bh, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col || "#2a6fdb"; ctx.fillRect(8, by + 10, 4, bh - 20); ctx.restore();
  var tz = fitSize(ctx, title, W - 40, ph ? 14 : 16, 800), tl = [title];
  ctx.save(); ctx.font = "800 " + tz + "px " + FONT; var tooW = ctx.measureText(title).width > W - 40 || (tz < 12 && title.indexOf(" → ") > 0); ctx.restore();
  if (tooW){
    var cut = title.indexOf(" → ");
    tl = cut > 0 ? [title.slice(0, cut) + " →", title.slice(cut + 3)] : (function(){ ctx.save(); ctx.font = "800 12px " + FONT; var L = wrapLines(ctx, title, W - 40).slice(0, 2); ctx.restore(); return L; })();
    tz = Math.min.apply(null, tl.map(function(L){ return fitSize(ctx, L, W - 40, ph ? 13 : 15, 800); }));
  }
  var z = ph ? 11 : 12, lines;
  for (;;){ ctx.save(); ctx.font = "700 " + z + "px " + FONT; lines = wrapLines(ctx, sub2 || "", W - 40); ctx.restore(); if (lines.length <= 2 || z <= 9.5) break; z -= 0.5; }
  lines = lines.slice(0, 2);
  var th = tl.length * (tz + 3), tot = th + 3 + lines.length * (z + 3), y0 = by + (bh - tot) / 2;
  tl.forEach(function(L, i){ label(ctx, L, W / 2, y0 + (tz + 3) * (i + 0.5), {size:tz, weight:800, col:"#13233a"}); });
  lines.forEach(function(L, i){ label(ctx, L, W / 2, y0 + th + 3 + (z + 3) * (i + 0.5), {size:z, weight:700, col:"#5f6b7a"}); });
}
function wrapLines(ctx, s, maxW){
  var words = String(s).split(" "), lines = [], cur = "";
  words.forEach(function(w){ var t = cur ? cur + " " + w : w; if (ctx.measureText(t).width > maxW && cur){ lines.push(cur); cur = w; } else cur = t; });
  if (cur) lines.push(cur); return lines;
}
/* hasard reproductible (positions des particules) */
function hrand(i, seed){ var x = Math.sin(i * 127.1 + (seed || 0) * 311.7) * 43758.5453; return x - Math.floor(x); }
function scatter(n, seed){ var out = []; for (var i = 0; i < n; i++) out.push({x:hrand(i, seed), y:hrand(i + 500, seed), r:hrand(i + 900, seed) * 6.28, k:hrand(i + 1300, seed)}); return out; }
/* répartition régulière avec un peu de désordre (grille + décalage) */
function gridScatter(n, cols, seed){ var rows = Math.ceil(n / cols), out = []; for (var i = 0; i < n; i++){ var cx = i % cols, cy = Math.floor(i / cols); out.push({x:(cx + 0.2 + 0.6 * hrand(i, seed)) / cols, y:(cy + 0.2 + 0.6 * hrand(i + 77, seed)) / rows, r:hrand(i + 900, seed) * 6.28, k:hrand(i + 1300, seed)}); }
  for (var j = out.length - 1; j > 0; j--){ var q = Math.floor(hrand(j + 2000, seed) * (j + 1)), tmp = out[j]; out[j] = out[q]; out[q] = tmp; } return out; }

/* ====================================================================== */
/* 1. Tautomérie céto-énolique : mécanismes acide et basique, β-dicétone   */
/* ====================================================================== */
var TAU_RT = 8.314 * 298.15 / 1000;   /* kJ/mol */
/* % d'énol à l'équilibre, 25 °C (RMN, ordres de grandeur de la littérature) */
var TAU_DATA = [
  {k:"prop-eau", mol:"prop", solv:"eau", nom:"propanone · eau", K:5e-9},
  {k:"acac-eau", mol:"acac", solv:"eau", nom:"dione · eau", pc:15},
  {k:"acac-dmso", mol:"acac", solv:"dmso", nom:"dione · DMSO", pc:62},
  {k:"acac-pur", mol:"acac", solv:"pur", nom:"dione · liquide pur", pc:80},
  {k:"acac-cyc", mol:"acac", solv:"cyc", nom:"dione · cyclohexane", pc:95}
];
TAU_DATA.forEach(function(d){ if (d.K == null) d.K = d.pc / (100 - d.pc); d.f = d.K / (1 + d.K); d.dG = -TAU_RT * Math.log(d.K); });
var TAU_SOLV = {eau:{n:"eau", d:"dans l'eau", liq:"#cfe3f6"}, dmso:{n:"DMSO", d:"dans le DMSO", liq:"#e6e9f2"}, pur:{n:"liquide pur", d:"liquide pur, sans solvant", liq:"#f3e7b8"}, cyc:{n:"cyclohexane", d:"dans le cyclohexane", liq:"#eef3f6"}};

/* géométries (Å) : K cétone, P cétone protonée, N énolate, E énol ; mêmes indices d'atomes partout */
function tauGeo(kind){
  var g = {}, K, E, N, P, els, i;
  if (kind === "prop"){
    /* 0 Cα, 1 C=O, 2 CH3, 3 O, 4 H (plan), 5 H (−z), 6 Hα (+z), 7-9 H du méthyle */
    var Cc = [0, 0, 0], C3 = [1.308, -0.755, 0], CaK = [-1.308, -0.755, 0], CaE = [-1.160, -0.670, 0], CaN = [-1.215, -0.700, 0];
    var u = nrm(sub(Cc, CaK)), tk = tetra3(u, cross(u, [0, 0, 1])), dz = tk[1][2] > 0 ? [tk[1], tk[2]] : [tk[2], tk[1]];
    var u3 = nrm(sub(Cc, C3)), t3 = tetra3(u3, cross([0, 0, 1], u3));
    var H3 = t3.map(function(d){ return add(C3, mul(d, 1.09)); });
    var sp2H = function(Ca){ return [add(Ca, [0, -1.08, 0]), add(Ca, mul([-0.866, 0.5, 0], 1.08))]; };
    K = [CaK, Cc, C3, [0, 1.22, 0], add(CaK, mul(tk[0], 1.09)), add(CaK, mul(dz[1], 1.09)), add(CaK, mul(dz[0], 1.09))].concat(H3);
    P = K.map(function(p){ return p.slice(); }); P[3] = [0, 1.27, 0];
    var hE = sp2H(CaE), hN = sp2H(CaN);
    E = [CaE, Cc, C3, [0, 1.36, 0], hE[0], hE[1], K[6]].concat(H3);
    N = [CaN, Cc, C3, [0, 1.28, 0], hN[0], hN[1], K[6]].concat(H3);
    els = ["C", "C", "C", "O", "H", "H", "H", "H", "H", "H"];
    g = {n:10, iCa:0, iCc:1, iO:3, iHa:6, dA:dz[0], dirH:[-0.9455, 0.3256, 0], dS:nrm([-0.75, 0.55, 0.55]), ctr:[-0.75, 0.3, 0], R:3.9, a0:-0.3,
      bK:[[0, 1], [1, 2], [1, 3, 2], [0, 4], [0, 5], [0, 6], [2, 7], [2, 8], [2, 9]],
      bN:[[0, 1, 1.5], [1, 2], [1, 3, 1.5], [0, 4], [0, 5], [2, 7], [2, 8], [2, 9]],
      bE:[[0, 1, 2], [1, 2], [1, 3], [0, 4], [0, 5], [2, 7], [2, 8], [2, 9]], hb:null, glowN:[3, 0]};
  } else {
    /* 0 CH3, 1 C2, 2 C3 (α), 3 C4, 4 CH3, 5 O2, 6 O4, 7 Hα (+z), 8 Hβ, 9-11 et 12-14 H des méthyles */
    var C2 = [-1.21, 0.45, 0], C4 = [1.21, 0.45, 0], C1 = [-2.509, -0.30, 0], C5 = [2.509, -0.30, 0];
    var O2E = [-1.25, 1.75, 0], O4E = [1.25, 1.75, 0], C3E = [0, -0.25, 0], C3K = [0, -0.42, 0];
    var O2K = add(C2, mul(nrm(sub(O2E, C2)), 1.22)), O4K = add(C4, mul(nrm(sub(O4E, C4)), 1.22));
    var pr = sp3pair(sub(C2, C3K), sub(C4, C3K), [0, 0, 1]);
    var m1 = tetra3(nrm(sub(C2, C1)), [0, 0, 1]).map(function(d){ return add(C1, mul(d, 1.09)); });
    var m5 = tetra3(nrm(sub(C4, C5)), [0, 0, -1]).map(function(d){ return add(C5, mul(d, 1.09)); });
    K = [C1, C2, C3K, C4, C5, O2K, O4K, add(C3K, mul(pr[0], 1.09)), add(C3K, mul(pr[1], 1.09))].concat(m1, m5);
    P = K.map(function(p){ return p.slice(); }); P[5] = add(C2, mul(nrm(sub(O2E, C2)), 1.28));
    E = [C1, C2, C3E, C4, C5, O2E, [1.25, 1.70, 0], K[7], add(C3E, [0, -1.08, 0])].concat(m1, m5);
    N = [C1, C2, [0, -0.28, 0], C4, C5, add(C2, mul(nrm(sub(O2E, C2)), 1.27)), add(C4, mul(nrm(sub(O4E, C4)), 1.27)), K[7], add([0, -0.28, 0], [0, -1.08, 0])].concat(m1, m5);
    els = ["C", "C", "C", "C", "C", "O", "O", "H", "H", "H", "H", "H", "H", "H", "H"];
    var mb = [[0, 9], [0, 10], [0, 11], [4, 12], [4, 13], [4, 14]];
    g = {n:15, iCa:2, iCc:1, iO:5, iO4:6, iHa:7, dA:pr[0], dirH:nrm([0.98, 0.17, 0]), dS:nrm([-0.55, 0.75, 0.75]), ctr:[0, 0.05, 0], R:4.3, a0:0.35,
      bK:[[0, 1], [1, 2], [2, 3], [3, 4], [1, 5, 2], [3, 6, 2], [2, 7], [2, 8]].concat(mb),
      bN:[[0, 1], [1, 2, 1.5], [2, 3, 1.5], [3, 4], [1, 5, 1.5], [3, 6, 1.5], [2, 8]].concat(mb),
      bE:[[0, 1], [1, 2, 2], [2, 3], [3, 4], [1, 5], [3, 6, 2], [2, 8]].concat(mb), hb:true, glowN:[5, 6, 2]};
  }
  g.K = K; g.P = P; g.N = N; g.E = E; g.els = els.concat(["O", "H", "H", "H", "O", "H", "H"]);
  return g;
}
/* les 6 images clés du mécanisme ; W1 = n..n+3 (n+3 = H* qui finit sur O), W2 = n+4..n+6 */
function tauFrames(g, cat){
  var n = g.n, iO = g.iO, iCa = g.iCa, iCc = g.iCc, iHa = g.iHa, W1 = n, Hs = n + 3, W2 = n + 4;
  var dS = g.dS, dA = g.dA, dH = g.dirH, Ha0 = g.K[iHa], O0 = g.K[iO];
  function fr(geo){ var P = geo.map(function(p){ return p.slice(); }); for (var q = 0; q < 7; q++) P.push([0, 0, 0]); var A = P.map(function(){ return 1; }); return {P:P, A:A, B:[], bdg:{}, glw:{}}; }
  function water(F, o, Opos, d, a){ var t = tetra3(d, [0, 0, 1]); F.P[o] = Opos; F.P[o + 1] = add(Opos, mul(t[0], 0.97)); F.P[o + 2] = add(Opos, mul(t[1], 0.97)); [o, o + 1, o + 2].forEach(function(i){ F.A[i] = a; }); }
  function molB(F, L){ L.forEach(function(b){ F.B.push(b); }); }
  var fs = [], F;
  var Oat = function(geo){ return geo[iO]; };
  if (cat === "acide"){
    /* F0 : H3O+ approche de O */
    F = fr(g.K); water(F, W1, add(O0, mul(dS, 3.3)), mul(dS, -1), 1); F.P[Hs] = add(F.P[W1], mul(dS, -0.98));
    water(F, W2, add(Ha0, mul(dA, 4.6)), mul(dA, -1), 0); molB(F, g.bK); F.B.push([W1, W1 + 1], [W1, W1 + 2], [W1, Hs], [W2, W2 + 1], [W2, W2 + 2]); F.bdg[W1] = "+";
    F.t = "Cétone + H₃O⁺"; F.s = "Milieu acide : un ion oxonium H₃O⁺ approche de l'oxygène du C=O"; fs.push(F);
    /* F1 : contact, flèches */
    F = fr(g.K); water(F, W1, add(O0, mul(dS, 2.7)), mul(dS, -1), 1); F.P[Hs] = add(F.P[W1], mul(dS, -0.98));
    water(F, W2, add(Ha0, mul(dA, 4.6)), mul(dA, -1), 0); molB(F, g.bK); F.B.push([W1, W1 + 1], [W1, W1 + 2], [W1, Hs], [W2, W2 + 1], [W2, W2 + 2]); F.bdg[W1] = "+";
    F.arr = [{a:iO, b:Hs, bend:-28}, {a:[Hs, W1], b:W1, bend:24}];
    F.t = "Étape 1 : l'oxygène du C=O capte H⁺"; F.s = "Un doublet de O forme la liaison O–H ; la liaison H–O de H₃O⁺ se rompt"; fs.push(F);
    /* F2 : cétone protonée */
    F = fr(g.P); water(F, W1, add(O0, mul(dS, 3.1)), mul(dS, -1), 1); F.P[Hs] = add(Oat(g.P), mul(dH, 0.98));
    water(F, W2, add(Ha0, mul(dA, 4.6)), mul(dA, -1), 0); molB(F, g.bK); F.B.push([iO, Hs], [W1, W1 + 1], [W1, W1 + 2], [W2, W2 + 1], [W2, W2 + 2]); F.bdg[iO] = "+";
    F.t = "Cétone protonée (C=O⁺–H)"; F.s = "La charge + attire les électrons : la liaison C–H en α s'affaiblit"; fs.push(F);
    /* F3 : une molécule d'eau vient chercher Hα */
    F = fr(g.P); water(F, W1, add(O0, mul(dS, 5.4)), mul(dS, -1), 0); F.P[Hs] = add(Oat(g.P), mul(dH, 0.98));
    water(F, W2, add(Ha0, mul(dA, 1.8)), mul(dA, -1), 1); molB(F, g.bK); F.B.push([iO, Hs], [W1, W1 + 1], [W1, W1 + 2], [W2, W2 + 1], [W2, W2 + 2]); F.bdg[iO] = "+";
    F.arr = [{a:W2, b:iHa, bend:-26}, {a:[iCa, iHa], b:[iCa, iCc], bend:-30}, {a:[iCc, iO], b:iO, bend:-40}];
    F.t = "Étape 2 : l'eau arrache un H du carbone α"; F.s = "La liaison C–H devient la double liaison C=C ; le doublet π du C=O remonte sur O"; fs.push(F);
    /* F4 : énol + H3O+ */
    F = fr(g.E); water(F, W1, add(O0, mul(dS, 5.4)), mul(dS, -1), 0); F.P[Hs] = add(Oat(g.E), mul(dH, 0.98));
    water(F, W2, add(Ha0, mul(dA, 1.8)), mul(dA, -1), 1); F.P[iHa] = add(Ha0, mul(dA, 0.82));
    molB(F, g.bE); F.B.push([iO, Hs], [W1, W1 + 1], [W1, W1 + 2], [W2, W2 + 1], [W2, W2 + 2], [W2, iHa]); F.bdg[W2] = "+";
    if (g.hb) F.B.push([Hs, g.iO4, 1, true]);
    F.t = "Énol formé, H₃O⁺ régénéré"; F.s = "Bilan : un H est passé du carbone α à l'oxygène ; l'acide n'est pas consommé (catalyseur)"; fs.push(F);
  } else {
    /* F0 : HO− approche de Hα ; W1 (eau) loin */
    F = fr(g.K); water(F, W2, add(Ha0, mul(dA, 3.0)), mul(dA, -1), 1); F.A[W2 + 2] = 0;
    water(F, W1, add(O0, mul(dS, 5.4)), mul(dS, -1), 0); F.P[Hs] = add(F.P[W1], mul(dS, -0.98)); F.A[Hs] = 0;
    molB(F, g.bK); F.B.push([W2, W2 + 1], [W1, W1 + 1], [W1, Hs]); F.bdg[W2] = "−";
    F.t = "Cétone + HO⁻"; F.s = "Milieu basique : l'ion hydroxyde approche d'un H du carbone α"; fs.push(F);
    /* F1 : contact, flèches */
    F = fr(g.K); water(F, W2, add(Ha0, mul(dA, 1.8)), mul(dA, -1), 1); F.A[W2 + 2] = 0;
    water(F, W1, add(O0, mul(dS, 5.4)), mul(dS, -1), 0); F.P[Hs] = add(F.P[W1], mul(dS, -0.98)); F.A[Hs] = 0;
    molB(F, g.bK); F.B.push([W2, W2 + 1], [W1, W1 + 1], [W1, Hs]); F.bdg[W2] = "−";
    F.arr = [{a:W2, b:iHa, bend:-26}, {a:[iCa, iHa], b:[iCa, iCc], bend:-30}, {a:[iCc, iO], b:iO, bend:-40}];
    F.t = "Étape 1 : HO⁻ arrache un H du carbone α"; F.s = "La liaison C–H se rompt ; ses électrons forment C=C et repoussent le doublet π du C=O sur O"; fs.push(F);
    /* F2 : énolate */
    F = fr(g.N); water(F, W2, add(Ha0, mul(dA, 1.8)), mul(dA, -1), 1); F.A[W2 + 2] = 0; F.P[iHa] = add(Ha0, mul(dA, 0.82));
    water(F, W1, add(O0, mul(dS, 5.4)), mul(dS, -1), 0); F.P[Hs] = add(F.P[W1], mul(dS, -0.98)); F.A[Hs] = 0;
    molB(F, g.bN); F.B.push([W2, W2 + 1], [W2, iHa], [W1, W1 + 1], [W1, Hs]); F.bdg[iO] = "−"; g.glowN.forEach(function(i){ F.glw[i] = 1; });
    F.t = "Ion énolate"; F.s = "La charge − est délocalisée sur O et sur le carbone α (mésomérie) : c'est elle qui stabilise l'énolate"; fs.push(F);
    /* F3 : l'eau donne H+ à O */
    F = fr(g.N); water(F, W2, add(Ha0, mul(dA, 5.0)), mul(dA, -1), 0); F.A[W2 + 2] = 0; F.P[iHa] = add(Ha0, mul(dA, 4.0)); F.A[iHa] = 0;
    water(F, W1, add(O0, mul(dS, 2.7)), mul(dS, -1), 1); F.P[Hs] = add(F.P[W1], mul(dS, -0.98)); F.A[W1 + 2] = 0;
    molB(F, g.bN); F.B.push([W2, W2 + 1], [W2, iHa], [W1, W1 + 1], [W1, Hs]); F.bdg[iO] = "−"; g.glowN.forEach(function(i){ F.glw[i] = 1; });
    F.arr = [{a:iO, b:Hs, bend:-28}, {a:[Hs, W1], b:W1, bend:24}];
    F.t = "Étape 2 : l'énolate reprend H⁺ à l'eau, sur l'oxygène"; F.s = "Le doublet de O⁻ capte un H de l'eau ; HO⁻ est régénéré"; fs.push(F);
    /* F4 : énol + HO− */
    F = fr(g.E); water(F, W2, add(Ha0, mul(dA, 5.0)), mul(dA, -1), 0); F.A[W2 + 2] = 0; F.P[iHa] = add(Ha0, mul(dA, 4.0)); F.A[iHa] = 0;
    water(F, W1, add(O0, mul(dS, 3.1)), mul(dS, -1), 1); F.P[Hs] = add(Oat(g.E), mul(dH, 0.98)); F.A[W1 + 2] = 0;
    molB(F, g.bE); F.B.push([iO, Hs], [W2, W2 + 1], [W1, W1 + 1]); F.bdg[W1] = "−";
    if (g.hb) F.B.push([Hs, g.iO4, 1, true]);
    F.t = "Énol formé, HO⁻ régénéré"; F.s = "Bilan : un H est passé du carbone α à l'oxygène ; la base n'est pas consommée (catalyseur)"; fs.push(F);
  }
  /* F5 : le catalyseur s'éloigne ; l'énol reste */
  F = {P:fs[4].P.map(function(p){ return p.slice(); }), A:fs[4].A.slice(), B:fs[4].B.slice(), bdg:{}, glw:{}};
  for (var q = n; q < n + 7; q++){ F.P[q] = add(F.P[q], mul(q >= W2 ? dA : dS, 2.6)); F.A[q] = 0; }
  F.A[Hs] = 1; F.P[Hs] = fs[4].P[Hs];
  if (cat === "acide"){ F.P[iHa] = add(F.P[iHa], mul(dA, 2.6)); F.A[iHa] = 0; }
  F.t = "Énol"; F.s = g.hb ? "Énol de la dione : C=C conjuguée avec C=O et liaison H interne (cycle à 6 atomes)" : "Énol de la propanone (prop-1-én-2-ol) : il ne s'accumule pas"; fs.push(F);
  return fs;
}
/* <v8 org-tautomerie-ceto-enol> */
(function(){
var D = SFA.LX8;
/* refonte vague 11 (01/01/2027), style « page de manuel » : la molécule au trait, en 3D qu'on tourne ; en orange le H échangé, en vert la double liaison qui se déplace ; l'équation cétone ⇌ énol se complète, puis le tableau des pourcentages */
/* ---- molécules en 3D : billes, bâtons, lobes et nuages, dessinés à la main ; couleurs de nuit comprises ---- */
var RAY = {C:0.47, H:0.31, O:0.47, N:0.47, S:0.58, Zn:0.62, R:0.62, I:0.72};
function tons(dk){ return dk ? {C:"#8794a9", H:"#e6ecf4", O:"#e0574a", N:"#5b8cf0", S:"#dfae35", Zn:"#a08be0", R:"#a08be0", I:"#9a6be0", l:"#9aa7bb"} : {C:"#46546a", H:"#eef2f7", O:"#d6392f", N:"#2f62d8", S:"#d9a520", Zn:"#8672c9", R:"#9a83d6", I:"#7440b8", l:"#8f9bab"}; }
function tourne(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; }
function boule(ctx, x, y, r, col, al){ ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.08, [[0, D.shade(col, 0.66)], [0.42, col], [1, D.shade(col, -0.42)]]); ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.9; ctx.stroke(); ctx.restore(); }
function baton(ctx, x0, y0, x1, y1, w, col, dash){ var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); if (L < 0.5) return; var nx = -dy / L * w / 2, ny = dx / L * w / 2, q = nx + ny < 0 ? 1 : -1, g = ctx.createLinearGradient(x0 + nx * q, y0 + ny * q, x0 - nx * q, y0 - ny * q); g.addColorStop(0, D.shade(col, -0.1)); g.addColorStop(0.3, D.shade(col, 0.5)); g.addColorStop(0.65, col); g.addColorStop(1, D.shade(col, -0.42)); ctx.save(); ctx.strokeStyle = g; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); }
/* boîte à l'écran (en Å) de points [[p, rayon], …] pour plusieurs orientations a et une inclinaison b */
function boite3(L, As, b){ var B = [99, -99, 99, -99]; As.forEach(function(a){ L.forEach(function(q){ var r = tourne(q[0], a, b), z = 1 / (1 - r[2] * 0.022), h = q[1] * z; B[0] = Math.min(B[0], r[0] * z - h); B[1] = Math.max(B[1], r[0] * z + h); B[2] = Math.min(B[2], r[1] * z - h); B[3] = Math.max(B[3], r[1] * z + h); }); }); return B; }
/* caméra qui fait tenir la boîte B dans le rectangle R (px), échelle bornée à mx */
function camera(B, R, a, b, mx){ var sc = Math.min((R[2] - R[0]) / (B[1] - B[0]), (R[3] - R[1]) / (B[3] - B[2]), mx || 1e9); return {a:a, b:b, sc:sc, cx:(R[0] + R[2]) / 2 - (B[0] + B[1]) / 2 * sc, cy:(R[1] + R[3]) / 2 + (B[2] + B[3]) / 2 * sc}; }
function scene3(ctx, K, dk){ var it = [], S = {co:tons(dk), K:K};
  S.P = function(p){ var r = tourne(p, K.a, K.b), z = 1 / (1 - r[2] * 0.022); return {x:K.cx + r[0] * K.sc * z, y:K.cy - r[1] * K.sc * z, z:r[2], k:z}; };
  S.add = function(z, f){ it.push([z, f]); };
  /* atome : o = {c couleur, r rayon en Å, al, t texte, halo couleur} ; renvoie sa position à l'écran */
  S.at = function(p, el, o){ o = o || {}; var q = S.P(p); q.r = (o.r || RAY[el]) * K.sc * q.k; if (o.al === 0) return q; S.add(q.z, function(){ if (o.halo){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.fillStyle = D.rad(ctx, q.x, q.y, q.r * 0.7, q.r * 1.75, [[0, D.rgba(o.halo, 0.55)], [1, D.rgba(o.halo, 0)]]); ctx.beginPath(); ctx.arc(q.x, q.y, q.r * 1.75, 0, 6.2832); ctx.fill(); ctx.restore(); } boule(ctx, q.x, q.y, q.r, o.c || S.co[el], o.al); if (o.t){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; D.T(ctx, o.t, q.x, q.y + 0.5, {s:D.clamp(q.r * 0.95, 12.2, 24), w:800, c:o.tc || "#ffffff"}); ctx.restore(); } }); return q; };
  /* liaison entre deux atomes : o = {n ordre, al, dash, c couleur, ra, rb rayons à dégager, lu lueur, dz} */
  S.li = function(a, b, o){ o = o || {}; if (o.al != null && o.al < 0.03) return; var p = S.P(a), q = S.P(b), L = dist(a, b), fa = Math.min(0.48, (o.ra == null ? 0.38 : o.ra) / L), fb = Math.min(0.48, (o.rb == null ? 0.38 : o.rb) / L); S.add((p.z + q.z) / 2 - 0.05 + (o.dz || 0), function(){ var x0 = D.lerp(p.x, q.x, fa), y0 = D.lerp(p.y, q.y, fa), x1 = D.lerp(q.x, p.x, fb), y1 = D.lerp(q.y, p.y, fb), l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l, w = K.sc * 0.17 * (p.k + q.k) / 2 * (o.w || 1), n = o.n || 1, db = D.clamp(n - 1, 0, 1), of = w * 0.64 * db, col = o.c || S.co.l, ds = o.dash ? [Math.max(4, w * 0.9), Math.max(3, w * 0.6)] : null; if (l < 1) return;
      ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; if (o.lu){ ctx.save(); ctx.globalAlpha *= 0.34; ctx.strokeStyle = o.lu; ctx.lineWidth = w * 2.5; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); } (db > 0.03 ? [1, -1] : [0]).forEach(function(s){ baton(ctx, x0 + nx * of * s, y0 + ny * of * s, x1 + nx * of * s, y1 + ny * of * s, w * (db > 0.03 ? D.lerp(1, 0.66, db) : 1), col, ds); }); ctx.restore(); }); };
  /* lobe d'orbitale : base, direction unitaire, longueur, demi-largeur en Å ; e = vrai : les deux électrons du doublet */
  S.lobe = function(base, dir, L, w, col, al, e, T){ if (al < 0.02 || L < 0.05) return; var A = S.P(base), B = S.P(add(base, mul(dir, L))), M0 = S.P(add(base, mul(dir, L * 0.58))); S.add(M0.z, function(){ var ax = B.x - A.x, ay = B.y - A.y, l = Math.hypot(ax, ay), ww = w * K.sc * M0.k, an = l > 2 ? Math.atan2(ay, ax) : -1.5708, h = Math.max(l, ww * 1.5); ctx.save(); ctx.globalAlpha *= al; ctx.translate(A.x + ax * 0.5, A.y + ay * 0.5); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(-h / 2, 0); ctx.bezierCurveTo(-h * 0.28, -ww * 0.55, -h * 0.1, -ww, h * 0.16, -ww); ctx.bezierCurveTo(h * 0.38, -ww, h / 2, -ww * 0.55, h / 2, 0); ctx.bezierCurveTo(h / 2, ww * 0.55, h * 0.38, ww, h * 0.16, ww); ctx.bezierCurveTo(-h * 0.1, ww, -h * 0.28, ww * 0.55, -h / 2, 0); ctx.closePath(); ctx.fillStyle = D.rad(ctx, h * 0.12, 0, ww * 0.1, Math.max(h * 0.62, ww), [[0, D.rgba(D.shade(col, 0.45), 0.96)], [0.6, D.rgba(col, 0.86)], [1, D.rgba(D.shade(col, -0.22), 0.9)]]); ctx.fill(); ctx.strokeStyle = D.rgba(D.shade(col, -0.35), 0.55); ctx.lineWidth = 1.2; ctx.stroke(); if (e){ var r = Math.max(2.6, K.sc * 0.065); [-1, 1].forEach(function(s){ boule(ctx, h * (0.16 + s * 0.13) + Math.sin((T || 0) * 3 + s) * ww * 0.06, Math.cos((T || 0) * 2.3 + s * 2) * ww * 0.10, r, "#9a4a00"); }); } ctx.restore(); }); };
  /* nuage doux le long de points */
  S.nu = function(Pts, rad, col, al){ if (al < 0.02) return; Pts.forEach(function(p){ var q = S.P(p), R = rad * K.sc * q.k; S.add(q.z, function(){ ctx.fillStyle = D.rad(ctx, q.x, q.y, 1, R, [[0, D.rgba(col, 0.30 * al)], [0.6, D.rgba(col, 0.15 * al)], [1, D.rgba(col, 0)]]); ctx.beginPath(); ctx.arc(q.x, q.y, R, 0, 6.2832); ctx.fill(); }); }); };
  S.fin = function(){ it.sort(function(p, q){ return p[0] - q[0]; }); D.raw(ctx, function(){ it.forEach(function(z){ z[1](); }); }); it = []; };
  return S; }
/* pastille de charge (signe dessiné) à côté d'un atome projeté */
function charge(ctx, x, y, sg, r, col){ r = r || 10; D.raw(ctx, function(){ D.disc(ctx, x, y, r, col); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); D.line(ctx, [[x - r * 0.46, y], [x + r * 0.46, y]], "#ffffff", r * 0.25); if (sg > 0) D.line(ctx, [[x, y - r * 0.46], [x, y + r * 0.46]], "#ffffff", r * 0.25); }); }
/* flèche courbe : départ, arrivée, flèche (px, signe = côté), avancement u */
function courbe(ctx, x0, y0, x1, y1, h, col, u, w){ if (u <= 0.03) return; u = Math.min(1, u); var l = Math.hypot(x1 - x0, y1 - y0) || 1, mx = (x0 + x1) / 2 - (y1 - y0) / l * h, my = (y0 + y1) / 2 + (x1 - x0) / l * h, P = [], i, n = 30; for (i = 0; i <= n; i++){ var t = u * i / n, s = 1 - t; P.push([s * s * x0 + 2 * s * t * mx + t * t * x1, s * s * y0 + 2 * s * t * my + t * t * y1]); } var q = P[n], p = P[n - 4], an = Math.atan2(q[1] - p[1], q[0] - p[0]), z = Math.min(13, l * 0.4); w = w || 3.4;
  D.raw(ctx, function(){ ctx.save(); [[D.halo(ctx), w + 3.6], [D.nt(ctx, col), w]].forEach(function(k, j){ ctx.strokeStyle = ctx.fillStyle = k[0]; ctx.lineWidth = k[1]; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); P.slice(0, n - 2).forEach(function(r, m){ ctx[m ? "lineTo" : "moveTo"](r[0], r[1]); }); ctx.stroke(); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] - Math.cos(an - 0.46) * z, q[1] - Math.sin(an - 0.46) * z); ctx.lineTo(q[0] - Math.cos(an + 0.46) * z, q[1] - Math.sin(an + 0.46) * z); ctx.closePath(); if (!j){ ctx.lineWidth = 4; ctx.stroke(); } else ctx.fill(); }); ctx.restore(); }); }
/* bandeau : titre seul centré en hauteur, ou titre et phrase */
function tete(ctx, W, big, small, sc){ if (small) return D.head(ctx, W, big, small, null, 1, sc); var L = typeof big === "string" ? [[big]] : big, z = W < 420 ? 24 : 29; D.card(ctx, 10, 10, W - 20, 72); while (z > 15 && D.segW(ctx, L, z) > W - 48) z -= 0.5; D.seg(ctx, L, 24, 46, z, "left"); }
/* fond d'une carte de scène : dégradé bleu doux */
function fondScene(ctx, W, y, h, dk){ D.card(ctx, 10, y, W - 20, h); D.raw(ctx, function(){ D.rr(ctx, 11, y + 1, W - 22, h - 2, 11); ctx.fillStyle = D.rad(ctx, W / 2, y + h / 2, 20, W * 0.62, dk ? [[0, "rgba(70,110,170,.30)"], [1, "rgba(70,110,170,.04)"]] : [[0, "#f6f9fd"], [1, "#c6d8ed"]]); ctx.fill(); }); }
var M = D.M, RM = {C:0.37, H:0.255, O:0.385};
/* scène au trait : boules plates cernées, liaisons en tube creux, mêmes projections que scene3 */
function trait3(ctx, K){ var dk = D.dk(ctx), it = [], S = {}, EN = M.col(ctx, "EN"), FD = M.col(ctx, "FD"), CO = dk ? {C:"#8492a8", O:"#e0685e", H:"#1b2a42"} : {C:"#59626f", O:"#d2514a", H:"#ffffff"};
  S.P = function(p){ var r = tourne(p, K.a, K.b), z = 1 / (1 - r[2] * 0.022); return {x:K.cx + r[0] * K.sc * z, y:K.cy - r[1] * K.sc * z, z:r[2], k:z}; };
  S.add = function(z, f){ it.push([z, f]); };
  S.at = function(p, el, o){ o = o || {}; var q = S.P(p), al = o.al == null ? 1 : o.al; q.r = (o.r || RM[el]) * K.sc * q.k; if (al < 0.02) return q; S.add(q.z, function(){ ctx.save(); ctx.globalAlpha *= al; if (o.zone){ ctx.save(); ctx.globalAlpha *= 0.22 * o.zone; D.disc(ctx, q.x, q.y, q.r * 1.75, M.col(ctx, "BL")); ctx.restore(); }
    ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.2832); ctx.fillStyle = o.c ? M.col(ctx, o.c) : CO[el]; ctx.fill(); ctx.strokeStyle = EN; ctx.lineWidth = 1.7; ctx.stroke(); ctx.strokeStyle = el === "H" && !o.c ? (dk ? "rgba(255,255,255,.35)" : "rgba(21,25,31,.28)") : "rgba(255,255,255,.75)"; ctx.lineWidth = Math.max(1.2, q.r * 0.09); ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(q.x, q.y, q.r * 0.68, 3.5, 4.45); ctx.stroke();
    if (o.t) M.T(ctx, o.t, q.x, q.y + 0.5, {s:D.clamp(q.r * 1.15, 12.5, 25), c:o.tc || "=#ffffff", a:"center", st:"b"}); ctx.restore(); }); return q; };
  S.li = function(a, b, o){ var al = o.al == null ? 1 : o.al; if (al < 0.03) return; var p = S.P(a), q = S.P(b), L = dist(a, b); S.add((p.z + q.z) / 2 - 0.06, function(){ var fa = Math.min(0.48, o.ra * 0.9 / L), fb = Math.min(0.48, o.rb * 0.9 / L), x0 = D.lerp(p.x, q.x, fa), y0 = D.lerp(p.y, q.y, fa), x1 = D.lerp(q.x, p.x, fb), y1 = D.lerp(q.y, p.y, fb), l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l, w = Math.max(5, K.sc * 0.135), c = M.col(ctx, o.c || "EN"); if (l < 1.5) return; ctx.save(); ctx.globalAlpha *= al; ctx.lineCap = "butt";
      function tr(d, lw, col, ds){ ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(ds || []); ctx.beginPath(); ctx.moveTo(x0 + nx * d, y0 + ny * d); ctx.lineTo(x1 + nx * d, y1 + ny * d); ctx.stroke(); }
      if (o.hb) tr(0, 3, c, [3, 5]); else if (o.dash) tr(0, 3.2, c, [7, 5]); else if (o.n > 1.2){ var e = w * 0.72, t = Math.max(3.4, w * 0.52); tr(e, t, c); tr(-e, t, c, o.n < 1.8 ? [7, 5] : null); } else { tr(0, w, c); tr(0, w - 3, FD); } ctx.restore(); }); };
  S.fin = function(){ it.sort(function(p, q){ return p[0] - q[0]; }); D.raw(ctx, function(){ it.forEach(function(z){ z[1](); }); }); it = []; }; return S; }
/* formule développée plate : morceaux {t, c, up:{n, t, c, h}, dn:{t, c}} et liaisons {n, c} ; renvoie la largeur ; y = axe de la chaîne */
function formule(ctx, L, x, y, s, on){ var x0 = x, O = null; L.forEach(function(q){ if (q.n){ var b = s * (L.length > 7 ? 0.6 : 0.72); if (on){ var d = q.n === 2 ? [-s * 0.10, s * 0.10] : [0]; d.forEach(function(e){ M.line(ctx, [[x + 2.5, y + e], [x + b - 2.5, y + e]], q.c || "EN", q.n === 2 ? 2.3 : 1.7); }); } x += b; return; }
    var w = M.w(ctx, q.t, s), wc = M.w(ctx, q.t.charAt(0), s), xc = x + wc / 2; if (on){ M.T(ctx, q.t, x, y, {s:s, c:q.c});
      if (q.up){ var yu = y - s * 1.62, u = q.up; (u.n === 2 ? [-s * 0.10, s * 0.10] : [0]).forEach(function(e){ M.line(ctx, [[xc + e, y - s * 0.56], [xc + e, yu + s * 0.52]], u.c || "EN", u.n === 2 ? 2.3 : 1.7); }); M.T(ctx, "O", xc, yu, {s:s, a:"center"}); var wo = M.w(ctx, "O", s); if (u.h){ var xh = xc + wo / 2 + s * 0.46; M.line(ctx, [[xc + wo / 2 + 2, yu], [xh - 2, yu]], "EN", 1.7); M.T(ctx, "H", xh, yu, {s:s, c:"OR", st:"b"}); if (O !== null) O = xh + M.w(ctx, "H", s) + 3; else O = xh + M.w(ctx, "H", s) + 3; } else if (O !== null && u.pont){ M.line(ctx, [[O, yu], [xc - wo / 2 - 3, yu]], "GR", 2, [2, 3.5]); } }
      if (q.dn){ M.line(ctx, [[xc, y + s * 0.54], [xc, y + s * 0.94]], "EN", 1.7); M.T(ctx, q.dn, xc, y + s * 1.42, {s:s, c:"OR", a:"center", st:"b"}); } } x += w; }); return x - x0; }
SFA.sim({
  id:"org-tautomerie-ceto-enol", ch:"c10", tag:"Carbonyles",
  titre:"Tautomérie céto-énolique : le H qui change de place",
  resume:"Regarde en 3D, étape par étape, le carbone α céder un H et l'oxygène en prendre un, en milieu acide puis en milieu basique. Compare la propanone, presque sans énol, et la pentane-2,4-dione, dont l'énol domine en solvant apolaire.",
  but:"En orange, le H échangé ; en vert, la double liaison qui se déplace ; en bleu, les doublets d'électrons. Choisis la molécule et le catalyseur, fais défiler les étapes avec le curseur, et glisse sur la molécule pour la tourner. Clique une ligne du tableau pour changer de molécule ou de solvant.",
  aRetenir:"Un aldéhyde ou une cétone qui porte un H sur le carbone α est en équilibre avec son énol (C=C–OH) : c'est la tautomérie céto-énolique. En milieu acide, O est d'abord protoné, puis l'eau arrache le H en α. En milieu basique, HO⁻ arrache d'abord le H en α (ion énolate, charge délocalisée sur C et O), puis O est protoné. Pour une cétone simple, l'équilibre est presque entièrement du côté cétone (propanone : K ≈ 5·10⁻⁹ dans l'eau) : C=O + C–C + C–H valent plus que C=C + C–O + O–H. Pour une β-dicétone (pentane-2,4-dione), l'énol est stabilisé par la conjugaison C=C–C=O et par une liaison H interne : il devient majoritaire en solvant apolaire (≈ 95 % dans le cyclohexane) mais pas dans l'eau (≈ 15 %), qui forme ses propres liaisons H avec la forme cétone.",
  piege:"Tautomérie n'est pas mésomérie : entre la cétone et l'énol, un atome (H) change de place ; ce sont deux composés distincts en équilibre. Par contre, les deux écritures de l'énolate (charge sur O ou sur C) sont des formes mésomères d'un même ion. Et le catalyseur ne change pas la position de l'équilibre : il ne fait que l'atteindre plus vite.",
  build:function(k, S){
    var VH = 620, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 26.8, geo = {prop:tauGeo("prop"), acac:tauGeo("acac")}, FRS = {};
    ["prop", "acac"].forEach(function(m){ ["acide", "base"].forEach(function(q){ FRS[m + q] = tauFrames(geo[m], q); }); });
    var st = {T:0, tt:0, da:0, db:0, drag:false, play:true, pos:null};
    var mS = k.seg("Molécule", [["prop", "Propanone"], ["acac", "Pentane-2,4-dione"]], "prop", function(){ stop(); raz(); });
    var cS = k.seg("Catalyse", [["acide", "Acide (H₃O⁺)"], ["base", "Base (HO⁻)"]], "acide", function(){ stop(); raz(); });
    var sS = k.select("Solvant (pentane-2,4-dione)", [["eau", "Eau"], ["dmso", "DMSO (polaire, sans liaison H donneuse)"], ["pur", "Liquide pur"], ["cyc", "Cyclohexane (apolaire)"]], "cyc", function(){ stop(); if (mS.value !== "acac"){ mS.set("acac"); raz(); } });
    var aS = k.slider("Étape (glisser = pause)", 0, 5, 0.01, 0, "", function(v){ stop(); st.play = false; st.pos = v; });
    k.button("Lecture / pause", function(){ var p = cur(); if (demo.on){ stop(); st.play = false; st.pos = p; return; } st.play = !st.play; if (st.play) st.pos = null; else st.pos = p; }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Énol à l'équilibre", "K = [énol]/[cétone]", "ΔG° (cétone → énol), 25 °C", "Étape"]), nt = D.note(k);
    function raz(){ st.tt = 0; st.play = true; st.pos = null; }
    function stop(){ if (demo.on) raz(); demo.stop(); }
    function start(){ st.da = st.db = 0; mS.set("prop"); cS.set("acide"); sS.set("cyc"); raz(); drive(0); }
    function data(){ var m = mS.value; return m === "prop" ? TAU_DATA[0] : TAU_DATA.filter(function(d){ return d.mol === "acac" && d.solv === sS.value; })[0]; }
    /* ---- démo : la position s (0 à 5) du mécanisme vient du temps ---- */
    var KP = [[0, 0], [0.3, 0], [3, 1], [4.9, 1], [6.3, 2], [7.8, 2], [9.2, 3], [11.2, 3], [12.7, 4], [13.2, 4], [14.4, 5], [18, 5], [19.1, 4], [20.1, 3], [20.9, 1.4], [21.6, 0]], FL = [null, [3.5, 4.5], null, [9.5, 10.8]];
    function drive(t){ var i, s = 0; for (i = 1; i < KP.length; i++) if (t > KP[i - 1][0]) s = D.lerp(KP[i - 1][1], KP[i][1], D.ease(D.u(t, KP[i - 1][0], KP[i][0]))); if (t >= 22) s = 5; st.s = s; var m = "prop"; if (mS.value !== m) mS.set(m); aS.set(s); }
    var TI = [[0, ["Une cétone devient un énol", "(C=C–OH) : comment ?"], null],
      [3.4, [["L'oxygène capte un "], ["H^{+}", "OR"]], null],
      [8.2, [["L'eau prend un "], ["H^{+}", "OR"], [" au carbone"]], null],
      [12.9, [["La "], ["double liaison", "VE"], [" a bougé"]], null],
      [18, [["1 énol", "RO"], [" pour 200 millions de cétones"]], null],
      [22, [["Un "], ["H", "OR"], [" quitte C, un "], ["H", "OR"], [" arrive sur O"]], ["et la double liaison passe de C=O à C=C"]]];
    var LIB = {acide:[["Cétone et H_{3}O^{+}", "l'oxygène du C=O va capter un H"], ["O capte un H", "un doublet de O prend H^{+} à l'ion H_{3}O^{+}"], ["La cétone protonée", "la charge + affaiblit la liaison C–H en α"], ["L'eau prend le H en α", ["C–H devient C=C, et C=O devient C–O", "C–H devient C=C"]], ["Énol, et H_{3}O^{+} régénéré", "l'acide n'est pas consommé : il catalyse"]],
      base:[["Cétone et HO^{−}", "HO^{−} approche d'un H du carbone α"], ["HO^{−} prend le H en α", ["C–H devient C=C, et C=O devient C–O", "C–H devient C=C"]], ["L'ion énolate", "sa charge − est partagée entre O et C_{α}"], ["O reprend un H à l'eau", "un doublet de O^{−} capte un H de l'eau"], ["Énol, et HO^{−} régénéré", "la base n'est pas consommée : elle catalyse"]]}, FIN = {prop:["L'énol de la propanone", "prop-1-én-2-ol : il ne s'accumule pas"], acac:["L'énol de la dione", ["C=C conjuguée avec C=O, et liaison H interne", "liaison H interne (pointillé)"]]};
    var NOM = {acide:[["H_{3}O^{+}", 1], ["H_{3}O^{+}", 1], ["H_{2}O", 1], ["H_{2}O", 2], ["H_{3}O^{+}", 2], null], base:[["HO^{−}", 2], ["HO^{−}", 2], ["H_{2}O", 2], ["H_{2}O", 1], ["HO^{−}", 1], null]};
    /* ---- mode libre : aller au ralenti, puis retour ---- */
    function ligne(){ var f = data().f, L = [], H = [1.2, 2.2, 1.5, 2.2, 1.2], i; for (i = 0; i < 5; i++) L.push([i, i, H[i]], [i, i + 1, 1.35]); L.push([5, 5, 1.6 + 5 * f]); for (i = 5; i > 0; i--) L.push([i, i - 1, 0.85]); L.push([0, 0, 1.2 + 4 * (1 - f)]); return L; }
    function etat(){ var L = ligne(), T = L.reduce(function(a, x){ return a + x[2]; }, 0), t = st.tt % T, i; for (i = 0; i < L.length - 1; i++){ if (t < L[i][2]) break; t -= L[i][2]; } var s = L[i], im = s[0] === s[1]; return {s:D.lerp(s[0], s[1], D.ease(t / s[2])), fl:im && i < 11 ? D.u(t, 0.3, 1.2) : 0, ret:i > 10, im:im}; }
    function cur(){ return demo.on ? st.s : st.pos != null ? st.pos : etat().s; }
    c.pointer(function(type, q){ var p = V.pt(q), on = D.inBox(G.R, p), r = -1; (G.lig || []).forEach(function(z, i){ if (D.inBox(z, p)) r = i; });
      if (type === "move"){ c.cv.style.cursor = r >= 0 ? "pointer" : on ? "grab" : "default"; return; }
      if (type === "down"){ if (r >= 0){ stop(); var d = TAU_DATA[r]; if (d.mol !== mS.value) raz(); mS.set(d.mol); if (d.mol === "acac") sS.set(d.solv); } else if (on){ st.drag = true; st.lx = p.x; st.ly = p.y; } }
      if (type === "drag" && st.drag){ st.da += (p.x - st.lx) * 0.012; st.db = D.clamp(st.db + (p.y - st.ly) * 0.012, -1.3, 1.1); st.lx = p.x; st.ly = p.y; } if (type === "up") st.drag = false; render(); });
    /* ---- dessin ---- */
    var KET = {prop:[{t:"H", c:"OR"}, {n:1}, {t:"CH_{2}"}, {n:1}, {t:"C", up:{n:2, c:"VE"}}, {n:1}, {t:"CH_{3}"}], acac:[{t:"CH_{3}"}, {n:1}, {t:"C", up:{n:2, c:"VE"}}, {n:1}, {t:"CH", dn:"H"}, {n:1}, {t:"C", up:{n:2}}, {n:1}, {t:"CH_{3}"}]},
      ENO = {prop:[{t:"CH_{2}"}, {n:2, c:"VE"}, {t:"C", up:{n:1, h:1}}, {n:1}, {t:"CH_{3}"}], acac:[{t:"CH_{3}"}, {n:1}, {t:"C", up:{n:1, h:1}}, {n:2, c:"VE"}, {t:"CH"}, {n:1}, {t:"C", up:{n:2, pont:1}}, {n:1}, {t:"CH_{3}"}]};
    function vert(g, i, j){ var a = Math.min(i, j), b = Math.max(i, j), q = [g.iCc, g.iO], r = [g.iCa, g.iCc]; return a === Math.min(q[0], q[1]) && b === Math.max(q[0], q[1]) || a === Math.min(r[0], r[1]) && b === Math.max(r[0], r[1]); }
    function molecule(ctx, K, g, F, sel){ var S3 = trait3(ctx, K), n = g.n, pr = F.P.map(function(p, i){ var el = g.els[i], ex = i === g.iHa || i === n + 3; return S3.at(p, el, {al:sel ? (sel(i) ? 1 : 0) : F.A[i], c:ex ? "OR" : null, r:ex ? 0.33 : null, t:ex ? "H" : el === "O" ? "O" : el === "C" ? "C" : null, zone:F.glow ? F.glow[i] || 0 : 0}); });
      F.bonds.forEach(function(b){ if (sel && !(sel(b.a) && sel(b.b))) return; var al = (b.alpha == null ? 1 : b.alpha) * (sel ? 1 : Math.min(F.A[b.a], F.A[b.b])), hv = vert(g, b.a, b.b), R2 = function(i){ return i === g.iHa || i === n + 3 ? 0.33 : RM[g.els[i]]; }; S3.li(F.P[b.a], F.P[b.b], {n:b.o, al:al, hb:b.hb, dash:b.dash && !hv, c:b.hb ? "GR" : hv && (b.o > 1.2 || b.dash) ? "VE" : null, ra:R2(b.a), rb:R2(b.b)}); }); S3.fin(); return pr; }
    /* place libre autour de l'atome i pour un texte de demi-largeur rx : 16 directions, la moins encombrée */
    function libre(pr, X, i, d, rx, cle){ var c0 = pr[i], be = null, j; for (j = 0; j < 16; j++){ var w = 1.5708 + j * 0.3927, co = Math.cos(w), si = Math.sin(w), x = c0.x + co * (c0.r + d * Math.abs(si) + (rx + 4) * Math.abs(co)), y = c0.y + si * (c0.r + d), v = 0.15 * Math.min(j, 16 - j) - (st["l" + cle] === j ? 4 : 0); pr.forEach(function(p, m){ if (X.A[m] < 0.3 || m === i) return; v += Math.max(0, p.r + 3 - Math.hypot(Math.max(0, Math.abs(x - p.x) - rx), Math.max(0, Math.abs(y - p.y) - 8))); }); X.bonds.forEach(function(b){ if (b.hb || Math.min(X.A[b.a], X.A[b.b]) < 0.3) return; for (var q = 0.2; q < 0.9; q += 0.2){ var px = D.lerp(pr[b.a].x, pr[b.b].x, q), py = D.lerp(pr[b.a].y, pr[b.b].y, q); v += Math.max(0, 9 - Math.hypot(Math.max(0, Math.abs(x - px) - rx), Math.max(0, Math.abs(y - py) - 8))); } }); Object.keys(X.badges).forEach(function(m){ var p = pr[m], ox = p.x >= pr[G.cc].x - 4 ? 1 : -1; v += Math.max(0, 14 - Math.hypot(Math.max(0, Math.abs(x - p.x - ox * p.r * 0.95) - rx), Math.max(0, Math.abs(y - p.y + p.r * 0.95) - 9))) * 2; }); if (x - rx < 14 || x + rx > G.R[2] - 2 || y < G.R[1] || y > G.R[3]) v += 30; if (!be || v < be[0]) be = [v, j, x, y]; } st["l" + cle] = be[1]; return [be[2], be[3]]; }
    function signe(ctx, x, y, sg, al){ ctx.save(); ctx.globalAlpha *= al; var cc = sg === "+" ? "RO" : "BL"; M.cercle(ctx, x, y, 10, cc, 2, true); M.line(ctx, [[x - 5, y], [x + 5, y]], cc, 2.2); if (sg === "+") M.line(ctx, [[x, y - 5], [x, y + 5]], cc, 2.2); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, mol = mS.value, cat = cS.value, g = geo[mol], FR = FRS[mol + cat], d = data(), E = on ? {s:st.s, fl:0, ret:t >= 18 && t < 22} : st.pos != null ? {s:st.pos, fl:Math.abs(st.pos - Math.round(st.pos)) < 0.2 ? 1 : 0} : etat(), s = E.s, i0 = Math.min(4, Math.floor(s)), u = s - i0, near = Math.round(s);
      M.page(ctx, W, VH); var fini = on && t >= 22, lay = on ? D.ease(D.u(t, 17.8, 18.5)) - D.ease(D.u(t, 21.7, 22)) : 1;
      if (on && t < TI[1][0]){ var z0 = mob ? 23 : 27; TI[0][1].forEach(function(z, i){ M.T(ctx, z, 20, 31 + i * 31, {s:z0, st:"b"}); }); }
      else if (on){ var h = D.titre(t, TI); M.head(ctx, W, h[1], h[2], t < 0.1 ? 1 : D.u(t, h[0], h[0] + 0.25)); } else { var q = E.ret && near < 5 ? ["Retour vers la cétone", "mêmes étapes en sens inverse : c'est un équilibre"] : near === 5 ? FIN[mol] : LIB[cat][near]; M.head(ctx, W, q[0], q[1]); }
      var y0 = 84, y1 = D.lerp(448, 372, lay), R = G.R = [14, y0, W - 14, y1], VA = mol === "prop" ? [-0.3, -0.3, -0.3, -0.3, -0.3, -0.3] : cat === "acide" ? [-0.75, -0.75, -0.5, 0.35, 0.35, 0.3] : [0.35, 0.35, 0.3, -0.75, -0.75, 0.3], a = D.lerp(VA[i0], VA[i0 + 1], D.ease(u)) + (mol === "prop" ? 0.30 : 0.18) * Math.sin(st.T * 0.5) + st.da, b = 0.24 + 0.08 * Math.sin(st.T * 0.37) + st.db;
      /* ---- la molécule ---- */
      if (fini){ var al = D.u(t, 22, 22.4), g0 = geo.prop, n0 = g0.n, E0 = FRS.propacide[0], E5 = FRS.propacide[5], ww = (W - 74) / 2; ctx.save(); ctx.globalAlpha = al;
        [[E0, function(i){ return i < n0; }, [22, y0 + 20, 22 + ww, y1 - 50], "cétone", g0.bK], [E5, function(i){ return i < n0 && i !== g0.iHa || i === n0 + 3; }, [W - 22 - ww, y0 + 20, W - 22, y1 - 50], "énol", g0.bE.concat([[g0.iO, n0 + 3]])]].forEach(function(z){ var L = []; z[0].P.forEach(function(p, i){ if (z[1](i)) L.push([p, 0.36]); }); var K = camera(boite3(L, [a - 0.1, a, a + 0.1], b), z[2], a, b, 74); molecule(ctx, K, g0, {P:z[0].P, A:z[0].A, bonds:z[4].map(function(e){ return {a:e[0], b:e[1], o:e[2] || 1}; })}, z[1]); M.T(ctx, z[3], (z[2][0] + z[2][2]) / 2, y1 - 30, {s:21, st:"i", a:"center"}); });
        ctx.restore(); }
      else { var F0 = FR[i0], F1 = FR[i0 + 1], X = kfMix(F0, F1, u), box = [26, y0 + 12, W - 26, y1 - 12], fa = function(F, j){ var L = [], B, w = NOM[cat][j], g1, xs, xc; F.P.forEach(function(p, i){ if (F.A[i] > 0.5) L.push([p, 0.40]); }); B = boite3(L, [a], b); /* place pour le nom de l'espèce qui agit, à l'extérieur de ses atomes */ if (w){ g1 = w[1] === 1 ? g.n : g.n + 4; if (F.A[g1] > 0.5){ xs = [g1, g1 + 1, g1 + 2].filter(function(i){ return F.A[i] > 0.5; }).map(function(i){ return tourne(F.P[i], a, b)[0]; }); xc = tourne(F.P[g.iCc], a, b)[0]; if (tourne(F.P[g1], a, b)[0] < xc) B[0] = Math.min(B[0], Math.min.apply(null, xs) - 0.4 - LN); else B[1] = Math.max(B[1], Math.max.apply(null, xs) + 0.4 + LN); } } return camera(B, box, a, b, 92); }, LN = mob ? 1.35 : 1.05, K0 = fa(F0, i0), K1 = fa(F1, i0 + 1), K = {a:a, b:b, sc:D.lerp(K0.sc, K1.sc, u), cx:D.lerp(K0.cx, K1.cx, u), cy:D.lerp(K0.cy, K1.cy, u)};
        ctx.save(); ctx.beginPath(); ctx.rect(2, 76, W - 4, y1 - 68); ctx.clip(); if (on) ctx.globalAlpha = 1 - D.u(t, 21.8, 22); var pr = molecule(ctx, K, g, {P:X.P, A:X.A, bonds:X.bonds, glow:X.glow});
        G.cc = g.iCc; /* nom de l'espèce qui agit, du côté opposé à la molécule ; charge */
        var mx = pr[g.iCc], nn = NOM[cat][near], dd = 1 - D.clamp(Math.abs(s - near) * 3.2, 0, 1);
        Object.keys(X.badges).forEach(function(i){ var z = X.badges[i], p = pr[i]; if (z.a < 0.05 || X.A[i] < 0.3) return; var ox = p.x >= mx.x - 4 ? 1 : -1; signe(ctx, p.x + ox * p.r * 0.95, p.y - p.r * 0.95, z.t === "+" ? "+" : "−", Math.min(1, z.a) * X.A[i]); });
        if (nn && dd > 0.05){ var iw = nn[1] === 1 ? g.n : g.n + 4, ts = mob ? 19 : 21, wn = M.w(ctx, nn[0], ts) / 2, gr = [iw, iw + 1, iw + 2].filter(function(i){ return X.A[i] > 0.3; }), ga = pr[iw].x < mx.x, xb = ga ? Math.min.apply(null, gr.map(function(i){ return pr[i].x - pr[i].r; })) - 7 - wn : Math.max.apply(null, gr.map(function(i){ return pr[i].x + pr[i].r; })) + 7 + wn, bn = [xb, pr[iw].y]; ctx.save(); ctx.globalAlpha *= dd * X.A[iw]; M.T(ctx, nn[0], D.clamp(bn[0], wn + 12, W - wn - 12), D.clamp(bn[1], y0 + 8, y1 - 4), {s:ts, a:"center"}); ctx.restore(); }
        if (near < 5 || !on){ var be = libre(pr, X, g.iCa, 13, 7, "a"); M.T(ctx, "α", be[0], be[1], {s:19, st:"i", a:"center", c:"GR"}); }
        /* flèches : mouvement des doublets */
        var ar = F0.arr && u < 0.5 ? F0.arr : null, fu = on ? (FL[i0] ? D.u(t, FL[i0][0], FL[i0][1]) : 0) : E.fl; if (!on && u > 0) fu = 1; if (ar && fu > 0){ ctx.save(); ctx.globalAlpha *= 1 - D.u(u, 0.1, 0.45); ar.forEach(function(A){ var p = tgtPt(pr, A.a), q = tgtPt(pr, A.b), l = Math.hypot(q.x - p.x, q.y - p.y) || 1, r0 = Array.isArray(A.a) ? 5 : p.r + 3, r1 = Array.isArray(A.b) ? 6 : q.r + 4, h = (A.bend < 0 ? -1 : 1) * Math.max(Math.abs(A.bend) * 1.25, l * 0.45), nx = -(q.y - p.y) / l, ny = (q.x - p.x) / l, a0 = Math.atan2((q.y - p.y) / 2 + ny * h, (q.x - p.x) / 2 + nx * h), a1 = Math.atan2(-(q.y - p.y) / 2 + ny * h, -(q.x - p.x) / 2 + nx * h); courbe(ctx, p.x + Math.cos(a0) * r0, p.y + Math.sin(a0) * r0, q.x + Math.cos(a1) * r1, q.y + Math.sin(a1) * r1, h * 0.9, "#1f5fbf", D.ease(fu), 3); }); ctx.restore(); }
        ctx.restore(); }
      /* ---- l'équation ---- */
      var L1 = KET[mol], L2 = ENO[mol], fs = mob ? 20 : mol === "acac" ? 22 : 25, ye = mol === "acac" ? 424 : D.lerp(526, 440, lay), sait = !on || t >= 12.9, wa, wb, we; function larg(z){ wa = formule(ctx, L1, 0, 0, z); wb = formule(ctx, L2, 0, 0, z); we = z * (mob ? 1.6 : 1.9); return wa + wb + we; } while (fs > 13 && larg(fs) > W - 28) fs -= 0.5; larg(fs); var xe = (W - wa - wb - we) / 2;
      var gg = on ? (s < 4 && !fini) : false; formule(ctx, L1, xe, ye, fs, 1); M.T(ctx, "⇌", xe + wa + we / 2, ye, {s:fs * 1.25, a:"center"}); if (sait) formule(ctx, L2, xe + wa + we, ye, fs, 1); else M.T(ctx, "?", xe + wa + we + wb / 2, ye - 4, {s:fs * 1.5, a:"center", c:"GR"});
      /* ---- le tableau ---- */
      var yt = 474, hl = 20, xl = mob ? 158 : 178, xr = W - (mob ? 74 : 84), NL = ["propanone, eau", "dione, eau", "dione, DMSO", "dione, liquide pur", "dione, cyclohexane"]; G.lig = [];
      if (on){ if (lay > 0.02){ ctx.save(); ctx.globalAlpha *= lay; var xb0 = 84, xb1 = W - 76, vb = D.ease(D.u(t, 18.2, 19)); M.T(ctx, "propanone dans l'eau, à 25 °C", 20, 494, {s:16, st:"i", c:"GR"}); [["cétone", 1, "GR", "≈ 100 %"], ["énol", 0, "RO", "0,000 000 5 %"]].forEach(function(z, i){ var y = 524 + i * 34; M.T(ctx, z[0], xb0 - 12, y, {s:18, st:i ? "b" : "", a:"right", c:i ? "RO" : "EN"}); M.line(ctx, [[xb0, y - 12], [xb0, y + 12]], "EN", 1.3); D.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, z[2]); ctx.fillRect(xb0, y - 9, Math.max(1.6, (xb1 - xb0) * z[1] * vb), 18); }); M.T(ctx, z[3], i ? xb0 + 12 : xb0 + (xb1 - xb0) * vb + 9, y, {s:i ? 20 : 16, st:i ? "b" : "", c:i ? "RO" : "EN"}); }); ctx.restore(); } }
      else { M.T(ctx, "part d'énol à l'équilibre, 25 °C", 20, yt - 3, {s:15, st:"i", c:"GR"});
      TAU_DATA.forEach(function(z, i){ var y = yt + 21 + i * hl, sel = z === d, vu = 1, cc = sel ? "RO" : "EN"; M.T(ctx, NL[i], xl - 10, y, {s:15.5, a:"right", mx:xl - 24, c:sel ? "RO" : "EN", st:sel ? "b" : ""}); M.line(ctx, [[xl, y - 8], [xl, y + 8]], "EN", 1.2); D.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, sel ? "RO" : "GR"); ctx.globalAlpha = sel ? 1 : 0.45; ctx.fillRect(xl, y - 6, Math.max(1.5, (xr - xl) * z.f), 12); ctx.globalAlpha = 1; });
        M.T(ctx, z.pc ? D.fx(z.pc, 0) + " %" : "5·10^{−7} %", xl + (xr - xl) * z.f + 8, y, {s:15.5, c:cc, st:sel ? "b" : ""}); G.lig.push([12, y - hl / 2, W - 12, y + hl / 2]); }); }
      M.leg(ctx, W, 602, [["H échangé", "OR"], ["double liaison", "VE"], [mob ? "doublets" : "doublets d'électrons", "BL"]], mob ? 14.5 : 16); V.end();
      /* ---- cases et note ---- */
      var vis = !on || t >= 18.3; ro.set(0, !vis ? "?" : d.pc != null ? "≈ " + F(d.pc, 0) + " %" : "≈ " + sci(d.f * 100, 0) + " %"); ro.set(1, !vis ? "?" : d.K < 0.01 ? "≈ " + sci(d.K, 0) : "≈ " + F(d.K, d.K >= 10 ? 1 : 2)); ro.set(2, !vis ? "?" : (d.dG > 0 ? "+" : "") + F(d.dG, 1) + " kJ/mol"); ro.set(3, fini ? "bilan" : E.ret && s < 5 ? "retour" : near + " / 5"); if (!on && st.play) aS.set(s);
      nt(!vis ? "Suis le H orange et la double liaison verte. En solution, le H qui arrive sur O n'est pas celui qui quitte le carbone : l'eau et H₃O⁺ font l'échange." : mol === "prop" ? "Propanone : l'énol existe mais ne s'accumule pas. Bilan des énergies moyennes de liaison : cétone C=O + C–C + C–H = 745 + 347 + 413 = 1505 kJ/mol, énol C=C + C–O + O–H = 614 + 358 + 463 = 1435 kJ/mol : la cétone a ≈ 70 kJ/mol de liaisons en plus. ΔG° = −RT·ln K = +" + F(d.dG, 1) + " kJ/mol. <i>K : ordre de grandeur de la littérature (pK ≈ 8,3, eau, 25 °C).</i>" : "Pentane-2,4-dione (" + TAU_SOLV[d.solv].d + ") : " + F(d.pc, 0) + " % d'énol, donc K = " + F(d.pc, 0) + "/" + F(100 - d.pc, 0) + " ≈ " + F(d.K, d.K >= 10 ? 1 : 2) + " et ΔG° = −RT·ln K = " + (d.dG > 0 ? "+" : "") + F(d.dG, 1) + " kJ/mol. " + (d.solv === "eau" ? "L'eau fait ses propres liaisons H avec les deux C=O de la forme cétone : la liaison H interne de l'énol ne compense plus." : "Sans solvant donneur de liaisons H, la liaison H interne (pointillés) et la conjugaison C=C–C=O stabilisent l'énol.") + " L'H en α, entre deux C=O, est aussi beaucoup plus acide (pKa ≈ 9 contre ≈ 19 pour la propanone). <i>% d'énol mesurés par RMN, à ±3 % selon les sources.</i>", vis ? "ok" : "");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } drive(demo.t); } else if (st.play) st.tt += dt; render(); }).play();
  }
});
})();
/* </v8 org-tautomerie-ceto-enol> */

/* ====================================================================== */
/* 2. Tests de Tollens et de Fehling au bain-marie                         */
/* ====================================================================== */
var TF_M = {Ag:107.87, Cu2O:2 * 63.546 + 15.999};
var TF_TUBES = [
  {k:"ethanal", n:"éthanal", f:"CH₃–CHO", cho:true, R:"CH₃", delay:0},
  {k:"propanone", n:"propanone", f:"CH₃–CO–CH₃", cho:false},
  {k:"glucose", n:"glucose", f:"C₆H₁₂O₆", cho:true, R:"C₅H₁₁O₅", delay:0.9},
  {k:"saccharose", n:"saccharose", f:"C₁₂H₂₂O₁₁", cho:false}
];
function tfDe(n){ return (/^[aeiouyhéèêâîôûAEIOUYHÉ]/.test(n) ? "d'" : "de ") + n; }
function tfEq(tb, re){
  if (!tb.cho){
    if (tb.k === "propanone") return ["CH₃–CO–CH₃ : test négatif", "Le carbone du C=O ne porte pas de H : une oxydation douce ne peut pas en faire un acide"];
    return ["Saccharose : test négatif", "Ses deux carbones anomériques sont liés entre eux (liaison glycosidique) : pas de forme ouverte, pas de –CHO"];
  }
  var R = tb.R;
  if (re === "tollens") return [R + "–CHO + 2 [Ag(NH₃)₂]⁺ + 3 HO⁻ → " + R + "–COO⁻ + 2 Ag(s) + 4 NH₃ + 2 H₂O", tb.k === "glucose" ? "La forme ouverte du glucose (moins de 1 %) porte un –CHO ; elle se reforme au fur et à mesure : tout le glucose finit oxydé (gluconate)" : "L'aldéhyde est oxydé en ion carboxylate ; chaque Ag⁺ gagne un électron et l'argent se dépose en miroir sur le verre"];
  return [R + "–CHO + 2 Cu²⁺ + 5 HO⁻ → " + R + "–COO⁻ + Cu₂O(s) + 3 H₂O", tb.k === "glucose" ? "Le glucose est un sucre réducteur : sa forme ouverte (–CHO) réduit Cu²⁺ en Cu₂O, rouge brique" : "Cu²⁺ (bleu, complexé par le tartrate) est réduit en oxyde de cuivre(I) Cu₂O, précipité rouge brique"];
}
SFA.sim({
  id:"org-tests-tollens-fehling", ch:"c10", tag:"Carbonyles",
  titre:"Tollens et Fehling : l'aldéhyde se trahit",
  resume:"Quatre tubes au bain-marie : éthanal, propanone, glucose et saccharose. Verse le réactif de Tollens ou la liqueur de Fehling et chauffe : le miroir d'argent ou le précipité rouge brique de Cu₂O désigne les tubes qui contiennent un –CHO.",
  but:"Choisis le réactif. La pipette verse le réactif dans les quatre tubes, puis le bain-marie chauffe. Clique sur un tube pour lire son équation et voir, dans la loupe, ce qui se passe à l'échelle des ions. Coupe le chauffage pour voir quel test en a besoin, et change la quantité de substance pour calculer la masse de solide formé.",
  aRetenir:"Un aldéhyde (–CHO) est un réducteur : il s'oxyde facilement en acide carboxylique (en ion carboxylate en milieu basique), le carbone fonctionnel passant du nombre d'oxydation +1 à +3 (2 électrons cédés). Tollens : [Ag(NH₃)₂]⁺ est réduit en argent métallique, qui forme un miroir ; 1 mol d'aldéhyde donne 2 mol d'Ag. Fehling (à chaud) : Cu²⁺ est réduit en Cu₂O, précipité rouge brique ; 1 mol d'aldéhyde donne 1 mol de Cu₂O. Une cétone n'a pas de H sur le carbone du C=O : test négatif. Le glucose est un sucre réducteur (sa forme ouverte porte un –CHO) ; le saccharose n'en est pas un (pas d'extrémité réductrice libre).",
  piege:"Le test ne repère pas « un C=O », mais un C=O qui porte un H : la propanone, qui a pourtant un C=O, reste négative. Le glucose réagit alors qu'il est presque entièrement sous forme cyclique : il suffit d'un peu de forme ouverte, régénérée au fur et à mesure. Et le saccharose, fait de glucose et de fructose, devient positif seulement après hydrolyse (acide ou enzyme). Sécurité : le réactif de Tollens se prépare juste avant l'emploi et ne se conserve pas.",
  build:function(k, S){
    var c = respCanvas(k, 0.8, 1.55), st = {t:0, run:0, sel:0, play:true, flash:[]};
    var rS = k.seg("Réactif", [["tollens", "Tollens (Ag⁺ / NH₃)"], ["fehling", "Liqueur de Fehling (Cu²⁺)"]], "tollens", function(){ st.run = 0; });
    var hT = k.toggle("Chauffer le bain-marie (60 °C)", true, function(){ st.run = 0; });
    var nS = k.slider("Quantité de substance dans chaque tube", 0.05, 0.5, 0.01, 0.1, "mmol");
    k.button("Recommencer", function(){ st.run = 0; st.play = true; }, true);
    k.button("Pause", function(){ st.play = !st.play; });
    var ro = k.readouts(["Tube choisi", "Groupe –CHO libre ?", "Solide attendu (fin)", "Électrons cédés par molécule"]);
    var nt = k.note("", "ok");
    var CYC = 17, geomL = null;
    function prog(i, t){
      var tb = TF_TUBES[i], re = rS.value, heat = hT.value;
      if (!tb.cho) return 0;
      var t0 = 5.2 + (tb.delay || 0), dur = re === "tollens" ? 5.5 : 6.2, pmax = 1;
      if (!heat){ if (re === "fehling") return 0; dur = 9; pmax = 0.35; t0 = 3.4 + (tb.delay || 0); }
      return pmax * ease((t - t0) / dur);
    }
    function temp(t){ return hT.value ? 20 + 40 * ease((t - 3.2) / 1.9) : 20; }
    c.cv.style.cursor = "pointer";
    c.pointer(function(type, p){
      if (type !== "down" || !geomL) return;
      geomL.tubes.forEach(function(tb, i){ if (Math.abs(p.x - tb.x) < tb.w * 0.9 && p.y > tb.top - 34 && p.y < tb.bot + 6){ st.sel = i; st.flash.push({i:i, t:st.t}); } });
      k.redraw();
    });
    var lp = k.loop(function(dt){ st.t += dt; if (st.play){ st.run += dt; if (st.run > CYC) st.run = 0; } st.flash = st.flash.filter(function(f){ return st.t - f.t < 0.8; }); k.redraw(); });
    lp.play();
    /* ions de la loupe (positions pseudo-aléatoires fixes) */
    var IONS = gridScatter(24, 4, 5), ORG = gridScatter(8, 2, 17);
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, t = st.run, re = rS.value, T = temp(t), n = nS.value;
      labWall(ctx, W, H, "#eef2f6", "#dfe6ee");
      var banH = ph ? 86 : 66, benchY = H - banH - 18;
      bench(ctx, W, benchY, H);
      /* plaque chauffante */
      var bx0 = ph ? 14 : 16, bx1 = ph ? W - 14 : W * 0.62, plH = 24, plY = benchY - plH;
      var gp = ctx.createLinearGradient(0, plY, 0, benchY); gp.addColorStop(0, "#5b6470"); gp.addColorStop(1, "#2f353d");
      ctx.fillStyle = gp; rr(ctx, bx0 - 6, plY, bx1 - bx0 + 12, plH, 5); ctx.fill();
      var heatA = hT.value ? seg01(t, 2.9, 3.6) : 0;
      if (heatA > 0){ var gh = ctx.createLinearGradient(0, plY - 4, 0, plY + 6); gh.addColorStop(0, "rgba(255,90,40,0)"); gh.addColorStop(1, "rgba(255,90,40," + (0.55 * heatA) + ")"); ctx.fillStyle = gh; ctx.fillRect(bx0, plY - 4, bx1 - bx0, 10); }
      ctx.fillStyle = "#0f1720"; rr(ctx, bx1 - 64, plY + 5, 50, 14, 3); ctx.fill();
      label(ctx, F(T, 0) + " °C", bx1 - 39, plY + 12, {size:10.5, weight:800, col:hT.value ? "#ff7a59" : "#8fd3ff"});
      ball(ctx, bx0 + 14, plY + 12, 6, "#c9d2dc");
      /* bain-marie (bécher) */
      var bTop = ph ? H * 0.5 : H * 0.36, bBot = plY - 1, wTop = bTop + (bBot - bTop) * 0.22;
      ctx.save(); var gw = ctx.createLinearGradient(0, wTop, 0, bBot); gw.addColorStop(0, "rgba(186,214,240,.55)"); gw.addColorStop(1, "rgba(150,190,230,.75)");
      ctx.fillStyle = gw; rr(ctx, bx0 + 2, wTop, bx1 - bx0 - 4, bBot - wTop - 2, [0, 0, 10, 10]); ctx.fill(); ctx.restore();
      /* tubes */
      var nT = 4, sp = (bx1 - bx0) / (nT + 0.4), tw = Math.min(30, sp * 0.4), tTop = bTop - (ph ? 46 : 52), tBot = bBot - 16, tubes = [];
      for (var i = 0; i < nT; i++) tubes.push({x:bx0 + sp * (i + 0.7), w:tw, top:tTop, bot:tBot});
      geomL = {tubes:tubes};
      /* support (barre et pinces) */
      ctx.save(); var gs = ctx.createLinearGradient(0, tTop + 6, 0, tTop + 16); gs.addColorStop(0, "#d7dde4"); gs.addColorStop(1, "#8c96a3");
      ctx.fillStyle = gs; rr(ctx, bx0 + 4, tTop + 8, bx1 - bx0 - 8, 9, 4); ctx.fill(); ctx.restore();
      /* bulles du bain (chauffage) */
      if (heatA > 0){
        for (var q = 0; q < 16; q++){ var ph2 = (st.t * 0.55 + q * 0.173) % 1, xb = bx0 + 10 + ((q * 37) % 100) / 100 * (bx1 - bx0 - 20), yb = bBot - 6 - ph2 * (bBot - wTop - 10);
          ctx.save(); ctx.globalAlpha = heatA * (1 - ph2) * 0.9; ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(xb + 2 * Math.sin(st.t * 3 + q), yb, 1.4 + 2 * ph2, 0, 7); ctx.stroke(); ctx.restore(); }
      }
      tubes.forEach(function(tb, i){
        var td = TF_TUBES[i], p = prog(i, t), sel = st.sel === i, x = tb.x, w = tb.w;
        var pour = seg01(t, 0.4 + 0.7 * i, 0.9 + 0.7 * i), lvl0 = 0.3, lvl = lvl0 + 0.28 * pour, liqTop = tb.bot - (tb.bot - tb.top) * lvl;
        /* couleur de la solution */
        var col, alpha = 0.55;
        if (re === "tollens"){ col = [236, 238, 240]; alpha = 0.35 + 0.1 * pour; if (p > 0){ col = [Math.round(236 - 150 * p), Math.round(238 - 150 * p), Math.round(240 - 145 * p)]; alpha = 0.45 + 0.4 * p; } }
        else {
          var blue = [47, 111, 214], cur = [230, 236, 242];
          cur = cur.map(function(v, j){ return Math.round(lerp(v, blue[j], pour)); });
          if (p > 0){ var green = [92, 158, 110], orange = [205, 110, 45], red = [168, 58, 36], a1 = seg01(p, 0, 0.35), a2 = seg01(p, 0.35, 0.7), a3 = seg01(p, 0.7, 1);
            cur = cur.map(function(v, j){ var x1 = lerp(v, green[j], a1); x1 = lerp(x1, orange[j], a2); return Math.round(lerp(x1, red[j], a3)); }); }
          col = cur; alpha = 0.35 + 0.45 * pour;
        }
        ctx.save();
        /* ombre et verre */
        var r0 = w / 2;
        ctx.beginPath(); ctx.moveTo(x - r0, tb.top); ctx.lineTo(x - r0, tb.bot - r0); ctx.arc(x, tb.bot - r0, r0, PI, 0, true); ctx.lineTo(x + r0, tb.top); ctx.closePath();
        ctx.save(); ctx.clip();
        var gl = ctx.createLinearGradient(x - r0, 0, x + r0, 0); gl.addColorStop(0, "rgba(" + col + "," + (alpha * 0.85) + ")"); gl.addColorStop(0.5, "rgba(" + col + "," + alpha + ")"); gl.addColorStop(1, "rgba(" + col + "," + (alpha * 0.75) + ")");
        ctx.fillStyle = gl; ctx.fillRect(x - r0, liqTop, w, tb.bot - liqTop + 2);
        /* miroir d'argent : dépôt métallique sur la paroi */
        if (re === "tollens" && p > 0.02){
          var gm = ctx.createLinearGradient(x - r0, 0, x + r0, 0);
          gm.addColorStop(0, "rgba(70,74,80," + p + ")"); gm.addColorStop(0.22, "rgba(235,238,242," + p + ")"); gm.addColorStop(0.45, "rgba(120,126,134," + p + ")"); gm.addColorStop(0.75, "rgba(210,214,220," + p + ")"); gm.addColorStop(1, "rgba(60,64,70," + p + ")");
          ctx.fillStyle = gm; ctx.fillRect(x - r0, liqTop - 2, w, tb.bot - liqTop + 4);
        }
        /* précipité de Cu2O qui se dépose */
        if (re === "fehling" && p > 0.5){
          var hp = (tb.bot - liqTop) * 0.22 * seg01(p, 0.5, 1);
          var gr2 = ctx.createLinearGradient(0, tb.bot - hp, 0, tb.bot); gr2.addColorStop(0, "rgba(176,62,36,.7)"); gr2.addColorStop(1, "rgba(140,40,24,1)");
          ctx.fillStyle = gr2; ctx.fillRect(x - r0, tb.bot - hp, w, hp + 2);
        }
        /* gouttes de réactif */
        if (pour > 0 && pour < 1){ for (var dq = 0; dq < 3; dq++){ var fy = (pour * 3 + dq / 3) % 1; ctx.fillStyle = re === "tollens" ? "rgba(200,205,212,.95)" : "rgba(47,111,214,.95)"; ctx.beginPath(); ctx.arc(x, tb.top + fy * (liqTop - tb.top), 2.6, 0, 7); ctx.fill(); } }
        ctx.restore();
        /* paroi de verre */
        ctx.strokeStyle = sel ? "#2a6fdb" : "rgba(90,110,135,.85)"; ctx.lineWidth = sel ? 2.4 : 1.4;
        ctx.beginPath(); ctx.moveTo(x - r0, tb.top); ctx.lineTo(x - r0, tb.bot - r0); ctx.arc(x, tb.bot - r0, r0, PI, 0, true); ctx.lineTo(x + r0, tb.top); ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - r0 * 0.45, tb.top + 10); ctx.lineTo(x - r0 * 0.45, tb.bot - r0 - 4); ctx.stroke();
        ctx.fillStyle = "rgba(220,230,240,.6)"; ctx.beginPath(); ctx.ellipse(x, tb.top, r0, 3, 0, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(90,110,135,.8)"; ctx.lineWidth = 1; ctx.stroke();
        /* pince */
        ctx.fillStyle = "#6c7684"; rr(ctx, x - r0 - 3, tb.top + 6, w + 6, 12, 3); ctx.fill();
        ctx.restore();
        var fl = st.flash.filter(function(f){ return f.i === i; })[0];
        if (fl){ ctx.save(); ctx.strokeStyle = "rgba(42,111,219," + (1 - (st.t - fl.t) / 0.8) + ")"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, (tb.top + tb.bot) / 2, w * 0.9 + 10 * (st.t - fl.t), (tb.bot - tb.top) * 0.6, 0, 0, 7); ctx.stroke(); ctx.restore(); }
        /* étiquette */
        var lz = fitSize(ctx, td.n, sp - 6, ph ? 10.5 : 11, 800);
        label(ctx, td.n, x, tb.top - 14, {size:lz, weight:800, col:sel ? "#fff" : "#13233a", bg:sel ? "#2a6fdb" : "rgba(255,255,255,.92)", border:sel ? null : "#d9e0ea"});
      });
      /* verre du bécher (par-dessus) */
      ctx.save(); var gb = ctx.createLinearGradient(bx0, 0, bx1, 0); gb.addColorStop(0, "rgba(150,175,205,.35)"); gb.addColorStop(0.08, "rgba(255,255,255,.25)"); gb.addColorStop(0.5, "rgba(255,255,255,.04)"); gb.addColorStop(0.93, "rgba(255,255,255,.22)"); gb.addColorStop(1, "rgba(150,175,205,.35)");
      ctx.fillStyle = gb; rr(ctx, bx0, bTop, bx1 - bx0, bBot - bTop, [2, 2, 12, 12]); ctx.fill();
      ctx.strokeStyle = "rgba(90,110,135,.75)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(bx0, bTop); ctx.lineTo(bx0, bBot - 12); ctx.quadraticCurveTo(bx0, bBot, bx0 + 12, bBot); ctx.lineTo(bx1 - 12, bBot); ctx.quadraticCurveTo(bx1, bBot, bx1, bBot - 12); ctx.lineTo(bx1, bTop); ctx.stroke();
      ctx.restore();
      /* thermomètre */
      var thx = bx1 - 12, thT = bTop - 30, thB = bBot - 12, frac = (T - 0) / 100;
      ctx.save(); ctx.fillStyle = "rgba(255,255,255,.85)"; rr(ctx, thx - 4, thT, 8, thB - thT, 4); ctx.fill(); ctx.strokeStyle = "rgba(90,110,135,.7)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "#d63a2f"; ctx.fillRect(thx - 1.6, thB - (thB - thT - 10) * frac - 4, 3.2, (thB - thT - 10) * frac); ball(ctx, thx, thB, 5.5, "#d63a2f"); ctx.restore();
      /* pipette (verse dans chaque tube) */
      var pi = clamp(Math.floor((t - 0.4) / 0.7), 0, 3), pmove = t < 3.3 ? 1 : 1 - seg01(t, 3.3, 3.9);
      if (pmove > 0.02){
        var px = t < 0.4 ? lerp(bx1 + 20, tubes[0].x, seg01(t, 0, 0.4)) : lerp(tubes[pi].x, tubes[Math.min(3, pi + 1)].x, ease(seg01((t - 0.4) % 0.7, 0.5, 0.7))), py = tTop - 40 - 30 * (1 - pmove);
        if (t >= 3.3) px = lerp(tubes[3].x, bx1 + 40, 1 - pmove);
        ctx.save(); ctx.globalAlpha = pmove;
        var gpp = ctx.createLinearGradient(px - 4, 0, px + 4, 0); gpp.addColorStop(0, "rgba(170,190,210,.7)"); gpp.addColorStop(0.5, "rgba(255,255,255,.9)"); gpp.addColorStop(1, "rgba(160,180,200,.7)");
        ctx.fillStyle = gpp; ctx.beginPath(); ctx.moveTo(px - 4, py - 26); ctx.lineTo(px + 4, py - 26); ctx.lineTo(px + 1.2, py + 8); ctx.lineTo(px - 1.2, py + 8); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(90,110,135,.7)"; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = re === "tollens" ? "rgba(205,210,218,.9)" : "rgba(47,111,214,.85)"; ctx.fillRect(px - 3, py - 14, 6, 14);
        var gbu = ctx.createRadialGradient(px - 3, py - 36, 1, px, py - 32, 10); gbu.addColorStop(0, "#f39a8a"); gbu.addColorStop(1, "#b8402f"); ctx.fillStyle = gbu; rr(ctx, px - 6, py - 44, 12, 19, 6); ctx.fill();
        ctx.restore();
      }
      /* flacon de réactif sur la paillasse */
      if (!ph){
        var fx = W * 0.62 + 2, fyB = benchY;
        ctx.save(); var gf = ctx.createLinearGradient(fx - 14, 0, fx + 14, 0);
        if (re === "tollens"){ gf.addColorStop(0, "#4a2a12"); gf.addColorStop(0.4, "#8a5326"); gf.addColorStop(1, "#3c210d"); } else { gf.addColorStop(0, "#1d4fa8"); gf.addColorStop(0.4, "#4f8be8"); gf.addColorStop(1, "#173f88"); }
        ctx.fillStyle = gf; rr(ctx, fx - 14, fyB - 46, 28, 46, 5); ctx.fill(); ctx.fillStyle = "#2b2f36"; ctx.fillRect(fx - 6, fyB - 56, 12, 11);
        ctx.fillStyle = "rgba(255,255,255,.92)"; ctx.fillRect(fx - 11, fyB - 34, 22, 14); ctx.restore();
        label(ctx, re === "tollens" ? "Ag⁺" : "Cu²⁺", fx, fyB - 27, {size:9.5, weight:800, col:"#13233a"});
      }
      /* loupe : la solution vue de près, à côté de la paroi du tube choisi */
      var box = ph ? {x:8, y:8, w:W - 16, h:tTop - 46} : {x:W * 0.66, y:10, w:W * 0.34 - 10, h:plY - 40};
      var tbS = tubes[st.sel], pS = prog(st.sel, t), td = TF_TUBES[st.sel];
      loupe(ctx, box, [tbS.x, tbS.bot - (tbS.bot - tbS.top) * 0.25], "#2a6fdb");
      loupeFrame(ctx, box, "#ffffff", re === "fehling" ? "#e3ecfa" : "#eef1f5");
      clipBox(ctx, box);
      var wallX = box.x + box.w - 18, flY = box.y + box.h - 16;
      /* paroi de verre à droite, fond du tube en bas */
      ctx.fillStyle = "rgba(170,195,225,.55)"; ctx.fillRect(wallX, box.y, 18, box.h);
      ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(wallX + 3, box.y, 3, box.h);
      ctx.save(); ctx.translate(wallX + 11, box.y + box.h * 0.5); ctx.rotate(-PI / 2); label(ctx, "paroi du tube", 0, 0, {size:9.5, weight:800, col:"#5f6b7a"}); ctx.restore();
      var nAld = 8, used = Math.round(pS * nAld);
      var nDep = re === "tollens" ? 2 * used : used;
      /* ions oxydants libres */
      var nFree = re === "tollens" ? 24 - 2 * used : 24 - 2 * used;
      var sc2 = clamp(Math.min(box.w, box.h) / 210, 0.75, 1.15);
      IONS.slice(0, Math.max(0, nFree)).forEach(function(m, j){
        var x = box.x + 14 + (m.x * 0.9 + 0.04 * Math.sin(st.t * 0.8 + m.r * 4)) * (wallX - box.x - 34), y = box.y + 22 + (m.y * 0.85 + 0.04 * Math.cos(st.t * 0.6 + m.r * 6)) * (flY - box.y - 50);
        if (re === "tollens"){
          var ang = m.r + st.t * 0.4, dx = Math.cos(ang) * 11 * sc2, dy = Math.sin(ang) * 11 * sc2;
          ball(ctx, x - dx, y - dy, 5 * sc2, "#3b6ec2"); ball(ctx, x + dx, y + dy, 5 * sc2, "#3b6ec2"); ball(ctx, x, y, 7 * sc2, "#b8bec7");
        } else { S.draw.glow(c, x, y, 13 * sc2, "#4f8be8", 0.5); ball(ctx, x, y, 6.5 * sc2, "#2f6fd6"); }
      });
      /* molécules organiques : aldéhyde (C gris + O rouge) puis carboxylate (O⁻) */
      ORG.forEach(function(m, j){
        var x = box.x + 20 + (m.x * 0.82 + 0.05 * Math.sin(st.t * 0.5 + m.r * 3)) * (wallX - box.x - 46), y = box.y + 30 + (m.y * 0.8 + 0.05 * Math.cos(st.t * 0.45 + m.r * 5)) * (flY - box.y - 70);
        var ox = j < used, ang = m.r + st.t * 0.3;
        ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
        ball(ctx, -8 * sc2, 0, 6 * sc2, "#4a5568"); ball(ctx, 3 * sc2, 0, 6.5 * sc2, "#4a5568");
        ball(ctx, 10 * sc2, -6 * sc2, 5.5 * sc2, "#d6392f");
        if (ox) ball(ctx, 10 * sc2, 7 * sc2, 5.5 * sc2, "#d6392f"); else if (td.cho) ball(ctx, 10 * sc2, 6 * sc2, 3.5 * sc2, "#e8edf3"); else ball(ctx, 12 * sc2, 6 * sc2, 6 * sc2, "#4a5568");
        ctx.restore();
        if (ox) badge(ctx, x + 10 * sc2, y - 10 * sc2, "−", "#2a56c6", 1, 6.5);
      });
      /* produit solide */
      if (re === "tollens"){
        for (var a = 0; a < nDep; a++){ var col2 = a % 2, row = Math.floor(a / 2), ax = wallX - 7 - col2 * 11 * sc2, ay = flY - 10 - row * 13 * sc2; ball(ctx, ax, ay, 6.5 * sc2, "#cfd5dc"); }
        if (nDep) label(ctx, "Ag(s)", wallX - 34, flY - 10 - (nDep / 2) * 13 * sc2 - 10, {size:10.5, weight:800, col:"#5f6b7a", bg:"rgba(255,255,255,.85)"});
      } else {
        for (var b2 = 0; b2 < nDep; b2++){ var cx2 = box.x + 30 + b2 * 20 * sc2 + (b2 % 2) * 4, cy2 = flY - 6 - (b2 % 2) * 8 * sc2; ball(ctx, cx2 - 4 * sc2, cy2, 6 * sc2, "#b5412a"); ball(ctx, cx2 + 4 * sc2, cy2, 6 * sc2, "#b5412a"); ball(ctx, cx2, cy2 - 5 * sc2, 4.5 * sc2, "#d6392f"); }
        if (nDep) label(ctx, "Cu₂O(s)", box.x + 30, flY - 28, {size:10.5, weight:800, col:"#8c2a18", bg:"rgba(255,255,255,.85)", align:"left"});
      }
      ctx.restore();
      label(ctx, td.n + " · " + (re === "tollens" ? "Tollens" : "Fehling"), box.x + 10, box.y + 14, {size:11, weight:800, col:"#2c3a4e", align:"left", bg:"rgba(255,255,255,.88)"});
      /* légende de la loupe */
      var lg = re === "tollens" ? "[Ag(NH₃)₂]⁺" : "Cu²⁺";
      label(ctx, lg + " libres : " + Math.max(0, nFree), box.x + 10, box.y + 36, {size:10.5, weight:800, col:re === "tollens" ? "#5f6b7a" : "#2a56c6", align:"left", bg:"rgba(255,255,255,.85)"});
      /* bandeau */
      var eq = tfEq(td, re), phase = t < 3.2 ? "On verse le réactif" : !hT.value ? "Sans chauffage" : t < 5.1 ? "Chauffage au bain-marie" : null;
      var title = eq[0], sub2 = eq[1];
      if (phase && td.cho && pS < 0.02) sub2 = phase + " … " + (re === "fehling" && !hT.value ? "Fehling a besoin d'être chauffé : rien ne se passe à 20 °C" : "attends la réaction");
      bannerBox(ctx, W, H - banH - 6, banH, title, sub2, td.cho ? (re === "tollens" ? "#7d8792" : "#b5412a") : "#8a95a3", ph);
      /* lectures */
      var mass = re === "tollens" ? 2 * n * TF_M.Ag : n * TF_M.Cu2O;
      ro.set(0, td.n + " (" + td.f + ")");
      ro.set(1, td.cho ? "oui" : "non");
      ro.set(2, td.cho ? (re === "tollens" ? F(2 * n, 2) + " mmol Ag = " + F(mass, 1) + " mg" : F(n, 2) + " mmol Cu₂O = " + F(mass, 1) + " mg") : "aucun");
      ro.set(3, td.cho ? "2 e⁻ (C : +1 → +3)" : "0");
      var msg = td.cho ? (re === "tollens" ? "Pour " + F(n, 2) + " mmol " + tfDe(td.n) + " : n(Ag) = 2 × " + F(n, 2) + " = " + F(2 * n, 2) + " mmol, m = " + F(2 * n, 2) + " mmol × 107,87 g/mol = " + F(mass, 1) + " mg d'argent déposé." : "Pour " + F(n, 2) + " mmol " + tfDe(td.n) + " : n(Cu₂O) = " + F(n, 2) + " mmol, m = " + F(n, 2) + " mmol × 143,09 g/mol = " + F(mass, 1) + " mg de Cu₂O.") + " Chaque Ag⁺ ou chaque Cu²⁺ gagne un électron ; l'aldéhyde en cède deux." + (!hT.value ? (re === "fehling" ? " <b>Sans chauffage, la liqueur de Fehling ne réagit pas</b> : le test se fait toujours à chaud." : " Sans chauffage, le miroir se forme quand même, mais lentement.") : "") : "Aucun –CHO libre dans ce tube : le réactif ne change pas. " + (td.k === "saccharose" ? "Le saccharose (glucose + fructose) ne réduit pas : ses deux carbones anomériques forment la liaison glycosidique." : "Une cétone ne s'oxyde pas sans casser une liaison C–C.");
      nt.set(msg + " <i>Stœchiométrie idéale ; le nombre d'ions dans la loupe est symbolique.</i>", td.cho ? "ok" : "warn");
    });
  }
});

/* ====================================================================== */
/* 3. Le savon et la micelle (dodécylsulfate de sodium, SDS)               */
/* ====================================================================== */
var MIC = {CMC:8.2, Nagg:62, g0:72.0, gCMC:39.0, Gmax:3.2e-6, NA:6.022e23, R:8.314, T:298.15};
MIC.A = 2 * MIC.R * MIC.T * MIC.Gmax * 1000;                 /* mN/m (facteur 2 : tensioactif ionique) */
MIC.K = (Math.exp((MIC.g0 - MIC.gCMC) / MIC.A) - 1) / MIC.CMC; /* L/mmol (Szyszkowski ajusté sur γ(CMC)) */
function micGamma(c){ var cc = Math.min(c, MIC.CMC); return MIC.g0 - MIC.A * Math.log(1 + MIC.K * cc); }
function micTheta(c){ var cc = Math.min(c, MIC.CMC); return MIC.K * cc / (1 + MIC.K * cc); }
/* micelle 3D : têtes sur une sphère (répartition de Fibonacci), queues de 12 carbones vers le centre */
function micModel(swollen){
  var N = MIC.Nagg, Rh = swollen ? 1.22 : 1.0, Rin = swollen ? 0.56 : 0.08, out = [], ga = PI * (3 - Math.sqrt(5));
  for (var i = 0; i < N; i++){
    var y = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - y * y), ph = i * ga, d = [r * Math.cos(ph), y, r * Math.sin(ph)];
    var e1 = perpTo(d), e2 = cross(d, e1), beads = [];
    for (var j = 0; j <= 11; j++){
      var f = j / 11, rad = Rh - 0.13 - f * (Rh - 0.13 - Rin - 0.04 * hrand(i, 3)), w = 0.055 * Math.sin(j * 1.9 + i) * (0.4 + f);
      beads.push(add(mul(d, rad), add(mul(e1, w), mul(e2, 0.05 * Math.cos(j * 1.3 + i * 2) * f))));
    }
    out.push({d:d, head:mul(d, Rh), beads:beads});
  }
  var ions = [];
  for (var q = 0; q < 22; q++){ var yy = 1 - 2 * (q + 0.5) / 22, rr2 = Math.sqrt(1 - yy * yy), p2 = q * ga * 1.7 + 0.5; ions.push({d:[rr2 * Math.cos(p2), yy, rr2 * Math.sin(p2)], r:Rh + 0.28 + 0.25 * hrand(q, 9), ph:hrand(q, 4) * 6.28}); }
  return {list:out, ions:ions, Rh:Rh, Rin:Rin};
}
/* une molécule de SDS en 3D (C12 en zigzag, H, groupe sulfate, Na+) */
function sdsMol(){
  var at = [], bd = [], h = 56 * DEG, L = 1.53, i;
  var C = []; for (i = 0; i < 12; i++) C.push([-6.2 + i * L * Math.sin(h), (i % 2 ? 1 : -1) * L * Math.cos(h) / 2, 0]);
  C.forEach(function(p){ at.push(At("C", p)); });
  for (i = 0; i < 11; i++) bd.push({a:i, b:i + 1});
  /* O lié à C12, puis S */
  var u = nrm(sub(C[11], C[10])), dO = nrm(add(u, [0, (11 % 2 ? -1 : 1) * 0.9, 0]));
  var O1 = add(C[11], mul(nrm([Math.sin(h), -(11 % 2 ? 1 : -1) * Math.cos(h), 0]), 1.43)); at.push(At("O", O1)); bd.push({a:11, b:12});
  var S1 = add(O1, mul(nrm([Math.sin(h), (11 % 2 ? 1 : -1) * Math.cos(h), 0]), 1.6)); at.push(At("S", S1)); bd.push({a:12, b:13});
  tetra3(nrm(sub(O1, S1)), [0, 0, 1]).forEach(function(dd, q){ at.push(At("O", add(S1, mul(dd, 1.45)), q === 0 ? {badge:"−", badgeCol:"#2a56c6"} : null)); bd.push({a:13, b:at.length - 1, o:q === 0 ? 1 : 2}); });
  /* H des carbones */
  for (i = 0; i < 12; i++){
    var prev = i > 0 ? C[i - 1] : null, next = i < 11 ? C[i + 1] : O1, dirs;
    if (prev){ dirs = sp3pair(sub(prev, C[i]), sub(next, C[i]), [0, 0, 1]); }
    else dirs = tetra3(nrm(sub(next, C[i])), [0, (i % 2 ? 1 : -1), 0]);
    dirs.forEach(function(dd){ at.push(At("H", add(C[i], mul(dd, 1.09)))); bd.push({a:i, b:at.length - 1}); });
  }
  var Na = add(at[14].p, mul(nrm(sub(at[14].p, S1)), 2.4)); at.push(At("Na", Na, {lab:"Na⁺", r:0.55}));
  var ctr = [0, 0, 0]; at.forEach(function(a){ ctr = add(ctr, a.p); }); ctr = mul(ctr, 1 / at.length);
  at.forEach(function(a){ a.p = sub(a.p, ctr); });
  return {at:at, bd:bd};
}
SFA.sim({
  id:"org-savon-micelle-3d", ch:"c10", tag:"Acides et dérivés",
  titre:"Le savon et la micelle",
  resume:"Une cuvette d'eau, une goutte d'huile, et du tensioactif qu'on ajoute : les molécules se placent d'abord à la surface, puis, au-dessus de la concentration micellaire critique (CMC), s'assemblent en micelles qui emprisonnent l'huile. Fais tourner une micelle coupée en deux.",
  but:"Augmente la concentration du tensioactif (dodécylsulfate de sodium, SDS) et regarde la cuvette : surface, molécules libres, micelles, gouttelettes d'huile. Passe la CMC (8,2 mmol/L) et compare la tension superficielle sur le graphique. Glisse sur la loupe pour tourner la micelle ; coupe-la pour voir son cœur.",
  aRetenir:"Un savon (carboxylate de sodium R–COO⁻ Na⁺, obtenu par saponification d'un triglycéride) ou un détergent comme le SDS (R–OSO₃⁻ Na⁺) est amphiphile : une tête ionique hydrophile et une longue queue carbonée hydrophobe. À faible concentration, les molécules se placent à la surface, tête dans l'eau et queue dans l'air : la tension superficielle diminue. Quand la surface est saturée, au-dessus de la concentration micellaire critique (CMC ≈ 8,2 mmol/L pour le SDS à 25 °C), les molécules en plus s'assemblent en micelles (≈ 60 molécules pour le SDS) : têtes vers l'eau, queues au centre. La concentration en molécules libres reste alors égale à la CMC, et γ ne baisse plus. Le cœur hydrophobe des micelles accueille l'huile : c'est ainsi que le savon lave.",
  piege:"Ajouter du savon au-delà de la CMC ne fait plus baisser la tension superficielle : le surplus part dans les micelles, pas à la surface. Une micelle n'est pas une bulle : elle n'a pas d'air ni d'eau à l'intérieur, son cœur est fait des chaînes carbonées. Et l'huile ne se « dissout » pas dans l'eau : elle est cachée au cœur des micelles, entourée de têtes ioniques qui, elles, aiment l'eau.",
  build:function(k, S){
    var c = respCanvas(k, 0.86, 1.55), gC = k.canvas(150), st = {a:0.4, b:0.35, t:0, e:0, hold:0, drop:1};
    dragView(c, st); st.onview = function(){ st.manual = true; };
    var cS = k.slider("Concentration du tensioactif (SDS)", 0, 25, 0.1, 12, "mmol/L");
    var cutT = k.toggle("Couper la micelle en deux", true);
    var spT = k.toggle("Rotation automatique", true, function(v){ if (v) st.manual = false; });
    k.button("Nouvelle goutte d'huile", function(){ st.e = 0; st.hold = 0; st.drop = 0; }, true);
    var ro = k.readouts(["Molécules libres", "Dans les micelles", "Micelles par mL", "Tension superficielle γ"]);
    var nt = k.note("", "ok");
    var M0 = micModel(false), M1 = micModel(true), SDS = sdsMol(), OILP = [[0, 0, 0]];
    [[0.24, 10], [0.44, 26]].forEach(function(L){ var n = L[1], ga = PI * (3 - Math.sqrt(5)); for (var i = 0; i < n; i++){ var y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y); OILP.push(mul([r * Math.cos(i * ga), y, r * Math.sin(i * ga)], L[0])); } });
    var MONO = gridScatter(14, 7, 21), MICS = gridScatter(12, 4, 31), DROPS = gridScatter(6, 3, 41);
    var lp = k.loop(function(dt){
      st.t += dt; var cc = cS.value;
      if (spT.value && !st.drag && !st.manual) st.a += dt * 0.28;
      if (st.drop < 1){ st.drop = Math.min(1, st.drop + dt / 1.1); }
      else if (cc > MIC.CMC){ if (st.e < 1) st.e = Math.min(1, st.e + dt * 0.16 * (cc - MIC.CMC) / MIC.CMC); else { st.hold += dt; if (st.hold > 5){ st.e = 0; st.hold = 0; st.drop = 0; } } }
      k.redraw();
    });
    lp.play();
    function tadpole(ctx, x, y, ang, s, al){
      /* tête ionique (rouge) et queue carbonée (grise), vue simplifiée */
      ctx.save(); ctx.globalAlpha = al == null ? 1 : al; ctx.translate(x, y); ctx.rotate(ang);
      ctx.strokeStyle = "#5d6878"; ctx.lineWidth = 2.2 * s; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, 0);
      for (var q = 1; q <= 6; q++) ctx.lineTo(q * 3.2 * s, (q % 2 ? 1.6 : -1.6) * s); ctx.stroke();
      ball(ctx, 0, 0, 3.6 * s, "#d6392f"); ctx.restore();
    }
    function miniMicelle(ctx, x, y, R, rot, oil){
      if (oil){ var go = ctx.createRadialGradient(x - R * 0.2, y - R * 0.2, 1, x, y, R * 0.62); go.addColorStop(0, "#fff3b0"); go.addColorStop(1, "#e7b928"); ctx.fillStyle = go; ctx.beginPath(); ctx.arc(x, y, R * 0.6, 0, 7); ctx.fill(); }
      var n = oil ? 16 : 12;
      for (var q = 0; q < n; q++){ var a = rot + q * 2 * PI / n, cx = Math.cos(a), cy = Math.sin(a);
        ctx.strokeStyle = "#5d6878"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x + cx * R * 0.92, y + cy * R * 0.92); ctx.lineTo(x + cx * R * (oil ? 0.6 : 0.18), y + cy * R * (oil ? 0.6 : 0.18)); ctx.stroke();
        ball(ctx, x + cx * R, y + cy * R, Math.max(2, R * 0.16), "#d6392f"); }
    }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, cc = cS.value, above = cc > MIC.CMC;
      labWall(ctx, W, H, "#eef3f7", "#dbe4ec");
      var banH = ph ? 70 : 62, benchY = H - banH - 16;
      bench(ctx, W, benchY, H);
      /* cuvette en verre (légère perspective) */
      var tx0 = ph ? 18 : 16, tx1 = ph ? W - 30 : W * 0.5, tTop = ph ? H * 0.5 : H * 0.2, tBot = benchY - 4, dx = 16, dy = -10;
      var wS = tTop + (tBot - tTop) * 0.2;
      floorShadow(ctx, (tx0 + tx1) / 2, benchY + 2, (tx1 - tx0) * 0.6, 7, 0.3);
      /* face arrière et fond */
      ctx.save(); ctx.fillStyle = "rgba(215,228,240,.55)"; ctx.fillRect(tx0 + dx, tTop + dy, tx1 - tx0, tBot - tTop); ctx.restore();
      /* eau (face avant) */
      var gw = ctx.createLinearGradient(0, wS, 0, tBot); gw.addColorStop(0, "rgba(170,205,238,.65)"); gw.addColorStop(1, "rgba(120,170,225,.85)");
      ctx.fillStyle = gw; ctx.fillRect(tx0, wS, tx1 - tx0, tBot - wS);
      /* surface de l'eau (parallélogramme) */
      ctx.fillStyle = "rgba(200,225,246,.9)"; ctx.beginPath(); ctx.moveTo(tx0, wS); ctx.lineTo(tx0 + dx, wS + dy); ctx.lineTo(tx1 + dx, wS + dy); ctx.lineTo(tx1, wS); ctx.closePath(); ctx.fill();
      label(ctx, "air", tx0 + 14, tTop + 6, {size:11, weight:800, col:"#8a95a3", align:"left"});
      label(ctx, "eau", tx0 + 12, tBot - 14, {size:11, weight:800, col:"#2a56c6", align:"left"});
      /* tensioactifs à la surface (tête dans l'eau, queue dans l'air) */
      var e = above ? st.e : st.e, lensR = (tx1 - tx0) * 0.26 * (1 - e) * ease(st.drop), lx = tx0 + (tx1 - tx0) * 0.62;
      var th = micTheta(cc), nSurf = Math.round(16 * th), sx0 = tx0 + 10, sx1 = tx1 - 6;
      for (var q = 0; q < nSurf; q++){
        var x = sx0 + (q + 0.5) / 16 * (sx1 - sx0) * 1.0, slot = Math.round(q * 16 / Math.max(1, nSurf));
        x = sx0 + (slot + 0.5) / 16 * (sx1 - sx0);
        if (Math.abs(x - lx) < lensR + 4) continue;
        tadpole(ctx, x, wS + 4, -PI / 2 + 0.15 * Math.sin(st.t * 1.3 + q), 1.1);
      }
      /* lentille d'huile qui flotte */
      if (lensR > 1){
        var go = ctx.createRadialGradient(lx - lensR * 0.3, wS - 4, 2, lx, wS, lensR);
        go.addColorStop(0, "#fff4b8"); go.addColorStop(0.6, "#f0c83c"); go.addColorStop(1, "#c99a16");
        ctx.fillStyle = go; ctx.beginPath(); ctx.ellipse(lx, wS + 1, lensR, Math.max(3, lensR * 0.22), 0, 0, 7); ctx.fill();
        ctx.strokeStyle = "rgba(150,110,10,.6)"; ctx.lineWidth = 1; ctx.stroke();
        label(ctx, "huile", lx, wS - Math.max(3, lensR * 0.22) - 10, {size:10.5, weight:800, col:"#8a6a00"});
      }
      /* goutte qui tombe */
      if (st.drop < 1){ var dyy = lerp(tTop - 30, wS - 4, ease(st.drop * 1.3)); if (st.drop < 0.77){ ball(ctx, lx, dyy, 7, "#f0c83c"); } }
      /* molécules libres (≤ CMC) */
      var nMono = Math.round(14 * Math.min(cc, MIC.CMC) / MIC.CMC), bx = tx0 + 10, bw = tx1 - tx0 - 20, byy = wS + 22, bh = tBot - wS - 40;
      MONO.slice(0, nMono).forEach(function(m, i){ tadpole(ctx, bx + (m.x + 0.03 * Math.sin(st.t * 0.7 + m.r * 3)) * bw, byy + (m.y + 0.03 * Math.cos(st.t * 0.6 + m.r * 4)) * bh, m.r + st.t * 0.4, 0.9); });
      /* micelles (au-dessus de la CMC) et gouttelettes d'huile enrobées */
      var nMic = above ? Math.min(12, Math.round((cc - MIC.CMC) / 1.4) + 1) : 0, nDrop = Math.round(6 * e * (above ? 1 : 0)), rm = ph ? 9 : 9.5;
      MICS.slice(0, nMic).forEach(function(m, i){ miniMicelle(ctx, bx + 10 + (m.x * 0.9 + 0.02 * Math.sin(st.t * 0.5 + m.r * 2)) * (bw - 20), byy + 8 + (m.y * 0.9 + 0.02 * Math.cos(st.t * 0.4 + m.r * 3)) * (bh - 16), rm, st.t * 0.6 + m.r, false); });
      DROPS.slice(0, nDrop).forEach(function(m, i){ miniMicelle(ctx, bx + 16 + (m.x * 0.85 + 0.02 * Math.sin(st.t * 0.4 + m.r)) * (bw - 32), byy + 14 + (m.y * 0.8 + 0.02 * Math.cos(st.t * 0.35 + m.r * 2)) * (bh - 28), rm * 1.6, -st.t * 0.4 + m.r, true); });
      /* verre (par-dessus) */
      ctx.save();
      var gg = ctx.createLinearGradient(tx0, 0, tx1, 0); gg.addColorStop(0, "rgba(255,255,255,.35)"); gg.addColorStop(0.1, "rgba(255,255,255,.08)"); gg.addColorStop(0.9, "rgba(255,255,255,.05)"); gg.addColorStop(1, "rgba(255,255,255,.3)");
      ctx.fillStyle = gg; ctx.fillRect(tx0, tTop, tx1 - tx0, tBot - tTop);
      ctx.strokeStyle = "rgba(90,110,135,.8)"; ctx.lineWidth = 1.6; ctx.strokeRect(tx0, tTop, tx1 - tx0, tBot - tTop);
      ctx.lineWidth = 1.1; ctx.strokeStyle = "rgba(90,110,135,.55)"; ctx.beginPath(); ctx.moveTo(tx0, tTop); ctx.lineTo(tx0 + dx, tTop + dy); ctx.lineTo(tx1 + dx, tTop + dy); ctx.lineTo(tx1, tTop); ctx.moveTo(tx1 + dx, tTop + dy); ctx.lineTo(tx1 + dx, tBot + dy); ctx.lineTo(tx1, tBot); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(tx0 + 6, tTop + 10); ctx.lineTo(tx0 + 6, tBot - 12); ctx.stroke();
      ctx.restore();
      /* loupe : micelle 3D (ou molécule isolée sous la CMC) */
      var box = ph ? {x:8, y:8, w:W - 16, h:tTop - 32} : {x:W * 0.53, y:10, w:W * 0.47 - 10, h:benchY - 22};
      var from = above ? (nDrop ? [bx + 16 + DROPS[0].x * 0.85 * (bw - 32), byy + 14 + DROPS[0].y * 0.8 * (bh - 28)] : [bx + 10 + MICS[0].x * 0.9 * (bw - 20), byy + 8 + MICS[0].y * 0.9 * (bh - 16)]) : [bx + MONO[0].x * bw, byy + MONO[0].y * bh];
      loupe(ctx, box, from, "#d6392f");
      loupeFrame(ctx, box, "#f6fbff", "#d8e8f6");
      clipBox(ctx, box);
      var V, items = [];
      if (above){
        var Mm = nDrop ? M1 : M0, sc = Math.min(box.w, box.h) / (2 * (Mm.Rh + 0.55)), cx = box.x + box.w / 2, cy = box.y + box.h / 2 + 8;
        V = {st:st, sc:sc, cx:cx, cy:cy};
        var cut = cutT.value;
        Mm.list.forEach(function(s, i){
          if (cut && s.head[2] > 0.02) return;
          var P = s.beads.map(function(b){ return proj3(b, st, sc, cx, cy); }), Ph = proj3(s.head, st, sc, cx, cy);
          var zt = P.reduce(function(a, p){ return a + p.z; }, 0) / P.length;
          items.push({z:zt, f:function(){
            ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
            ctx.strokeStyle = "#4f5a69"; ctx.lineWidth = Math.max(2.4, sc * 0.085); ctx.beginPath(); P.forEach(function(p, j){ if (j) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.stroke();
            ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = Math.max(0.8, sc * 0.03); ctx.stroke(); ctx.restore();
          }});
          items.push({z:Ph.z, f:function(){ ball(ctx, Ph.x, Ph.y, Math.max(3.5, sc * 0.11 * Ph.s), "#d6392f"); }});
        });
        Mm.ions.forEach(function(io, j){ if (cut && io.d[2] * io.r > 0.1) return; var p = mul(io.d, io.r + 0.05 * Math.sin(st.t * 1.5 + io.ph)), Pp = proj3(p, st, sc, cx, cy); items.push({z:Pp.z, f:function(){ ball(ctx, Pp.x, Pp.y, Math.max(3, sc * 0.075 * Pp.s), "#8a63d2"); }}); });
        if (nDrop){
          /* huile : petites molécules apolaires qui remplissent le cœur (coupées avec la micelle) */
          OILP.forEach(function(q){ if (cut && q[2] > 0.02) return; var Pq = proj3(q, st, sc, cx, cy); items.push({z:Pq.z, f:function(){ ball(ctx, Pq.x, Pq.y, Math.max(3, sc * 0.12 * Pq.s), "#e9bd2c"); }}); });
        }
        if (cut){
          /* plan de coupe (z = 0 dans le repère de la micelle) */
          var ring = [], core = [];
          for (var a = 0; a < 48; a++){ var an = a / 48 * 2 * PI; ring.push(proj3([Mm.Rh * Math.cos(an), Mm.Rh * Math.sin(an), 0], st, sc, cx, cy)); core.push(proj3([(Mm.Rin + 0.12) * Math.cos(an), (Mm.Rin + 0.12) * Math.sin(an), 0], st, sc, cx, cy)); }
          var Pz = proj3([0, 0, 0], st, sc, cx, cy);
          items.push({z:Pz.z + 0.02, f:function(){
            ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = "#9fb4cc"; ctx.beginPath(); ring.forEach(function(p, j){ if (j) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.closePath(); ctx.fill();
            ctx.globalAlpha = 0.7; ctx.strokeStyle = "#6f86a3"; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.3; ctx.stroke(); ctx.restore();
          }});
        }
        items.sort(function(x, y){ return x.z - y.z; }); items.forEach(function(it){ it.f(); });
        ctx.restore();
        label(ctx, nDrop ? "micelle gonflée d'huile" : "micelle de SDS (" + MIC.Nagg + " molécules)", box.x + 10, box.y + 14, {size:11, weight:800, col:"#2c3a4e", align:"left", bg:"rgba(255,255,255,.85)"});
        var ly = box.y + box.h - 14;
        ball(ctx, box.x + 14, ly, 5, "#d6392f"); label(ctx, "tête –OSO₃⁻", box.x + 22, ly, {size:10.5, weight:800, col:"#b22e25", align:"left"});
        ball(ctx, box.x + (ph ? 112 : 104), ly, 5, "#8a63d2"); label(ctx, "Na⁺", box.x + (ph ? 120 : 112), ly, {size:10.5, weight:800, col:"#6a46b4", align:"left"});
        label(ctx, "queue C₁₂", box.x + box.w - 10, ly, {size:10.5, weight:800, col:"#4f5a69", align:"right"});
      } else {
        var sc2 = Math.min(box.w, box.h) / 25, V2 = {st:st, sc:sc2, cx:box.x + box.w / 2, cy:box.y + box.h / 2 + 6};
        drawScene(c, V2, SDS.at, SDS.bd);
        ctx.restore();
        label(ctx, "molécule isolée de SDS", box.x + 10, box.y + 14, {size:11, weight:800, col:"#2c3a4e", align:"left", bg:"rgba(255,255,255,.85)"});
        wrapLabel(ctx, "sous la CMC : pas encore de micelle", box.x + box.w / 2, box.y + box.h - 16, box.w - 10, {size:10.5, weight:800, col:"#5f6b7a"});
      }
      if (!ph && box.w > 330) label(ctx, "glisse pour tourner", box.x + box.w - 8, box.y + 14, {size:10, col:"#8a95a3", align:"right"});
      /* bandeau */
      var title = cc <= 0 ? "Eau pure : l'huile flotte" : !above ? "Sous la CMC : le tensioactif va à la surface" : (st.e < 1 ? "Au-dessus de la CMC : des micelles se forment" : "L'huile est emprisonnée dans les micelles");
      var sub2 = cc <= 0 ? "L'huile, apolaire, ne se mélange pas à l'eau : elle forme une lentille en surface" : !above ? "Tête ionique dans l'eau, queue dans l'air : " + F(th * 100, 0) + " % de la surface est occupée et γ descend à " + F(micGamma(cc), 1) + " mN/m" : "Libres : " + F(MIC.CMC, 1) + " mmol/L (la CMC) ; le surplus, " + F(cc - MIC.CMC, 1) + " mmol/L, forme des micelles dont le cœur accueille l'huile";
      bannerBox(ctx, W, H - banH - 6, banH, title, sub2, above ? "#d6392f" : "#2a6fdb", ph);
      /* lectures */
      var free = Math.min(cc, MIC.CMC), inm = Math.max(0, cc - MIC.CMC), nmL = inm * 1e-3 / MIC.Nagg * MIC.NA / 1000;
      ro.set(0, F(free, 1) + " mmol/L");
      ro.set(1, inm > 0 ? F(inm, 1) + " mmol/L (" + F(inm / cc * 100, 0) + " %)" : "aucune micelle");
      ro.set(2, nmL > 0 ? sci(nmL, 1) : "0");
      ro.set(3, F(micGamma(cc), 1) + " mN/m");
      var aire = 1 / (MIC.Gmax * MIC.NA) * 1e18;
      nt.set(above ? "Au-dessus de la CMC, la concentration en molécules libres reste " + F(MIC.CMC, 1) + " mmol/L. Le surplus (" + F(inm, 1) + " mmol/L) forme des micelles de " + MIC.Nagg + " molécules : " + F(inm, 1) + "·10⁻³ / " + MIC.Nagg + " × 6,022·10²³ = " + sci(nmL * 1000, 2) + " micelles par litre, soit " + sci(nmL, 2) + " par mL. La surface est saturée (une tête pour ≈ " + F(aire, 2) + " nm²) : γ ne baisse plus. <i>γ : modèle de Szyszkowski ajusté (γ₀ = 72,0 mN/m, γ(CMC) = 39 mN/m) ; le nombre de micelles dessinées est symbolique.</i>"
        : "Sous la CMC, les molécules ajoutées restent libres dans l'eau et une petite partie se fixe à la surface : " + F(th * 100, 0) + " % de la surface occupée, γ = " + F(micGamma(cc), 1) + " mN/m (eau pure : 72,0). Aucune micelle, et l'huile reste en lentille. <i>γ : modèle de Szyszkowski ajusté (Γmax = 3,2 µmol/m²).</i>", "ok");
      drawGamma(cc);
    });
    function drawGamma(cc){
      var ctx = gC.ctx, W = gC.W, H = gC.H, ax = plotFrame(gC, {x0:0, x1:25, y0:30, y1:75, l:40, r:14, t:24, b:26});
      label(ctx, "Tension superficielle γ (mN/m) selon c (mmol/L)", 10, 11, {size:11.5, weight:800, col:"#2c3a4e", align:"left"});
      ctx.save(); ctx.strokeStyle = "#e6ebf1"; ctx.lineWidth = 1; ctx.font = "700 10px " + FONT; ctx.fillStyle = "#7b8694";
      [30, 40, 50, 60, 70].forEach(function(v){ ctx.beginPath(); ctx.moveTo(ax.L, ax.Y(v)); ctx.lineTo(ax.R, ax.Y(v)); ctx.stroke(); ctx.textAlign = "right"; ctx.textBaseline = "middle"; ctx.fillText(String(v), ax.L - 5, ax.Y(v)); });
      [0, 5, 10, 15, 20, 25].forEach(function(v){ ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.fillText(String(v), ax.X(v), ax.B + 5); });
      ctx.strokeStyle = "#d6392f"; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(ax.X(MIC.CMC), ax.T); ctx.lineTo(ax.X(MIC.CMC), ax.B); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = "#2a6fdb"; ctx.lineWidth = 2.6; ctx.beginPath();
      for (var i = 0; i <= 250; i++){ var x = i / 10; if (i) ctx.lineTo(ax.X(x), ax.Y(micGamma(x))); else ctx.moveTo(ax.X(x), ax.Y(micGamma(x))); }
      ctx.stroke(); ctx.restore();
      label(ctx, "CMC = 8,2", ax.X(MIC.CMC) + 6, ax.T + 8, {size:10.5, weight:800, col:"#b22e25", align:"left"});
      ball(ctx, ax.X(cc), ax.Y(micGamma(cc)), 6, "#e08a1e");
    }
  }
});

/* ====================================================================== */
/* 4. Basicité des amines : le doublet est-il libre ?                      */
/* ====================================================================== */
var AM = [
  {k:"nh3", n:"ammoniac", f:"NH₃", pk:9.25, t:"amine", subs:["H", "H", "H"], dbl:"sp³, localisé sur N", col:"#5f8fd8"},
  {k:"me1", n:"méthylamine", f:"CH₃NH₂", pk:10.64, t:"amine", subs:["C", "H", "H"], dbl:"sp³, enrichi par CH₃ (+I)", col:"#2a6fdb"},
  {k:"me2", n:"diméthylamine", f:"(CH₃)₂NH", pk:10.73, t:"amine", subs:["C", "C", "H"], dbl:"sp³, enrichi par 2 CH₃", col:"#1f4fae"},
  {k:"me3", n:"triméthylamine", f:"(CH₃)₃N", pk:9.80, t:"amine", subs:["C", "C", "C"], dbl:"sp³, mais BH⁺ mal solvaté", col:"#6a46b4"},
  {k:"ani", n:"aniline", f:"C₆H₅NH₂", pk:4.6, t:"aniline", dbl:"délocalisé dans le cycle", col:"#d0782a"},
  {k:"pyr", n:"pyridine", f:"C₅H₅N", pk:5.2, t:"pyridine", dbl:"sp² (33 % s), dans le plan", col:"#c0392b"}
];
AM.forEach(function(a){ a.Kb = Math.pow(10, a.pk - 14); });
function amFrac(pk, pH){ return 1 / (1 + Math.pow(10, pH - pk)); }   /* fraction protonée BH⁺ */
/* géométrie d'une amine à l'instant de l'inversion s (+1 : doublet vers +y, −1 : vers −y) */
function amGeo(A, s, hp){
  var at = [], bd = [], lp = null, i, extra = {};
  if (A.t === "amine"){
    var cth = -0.3338 * s, sth = Math.sqrt(1 - cth * cth);
    at.push(At("N", [0, 0, 0]));
    A.subs.forEach(function(e, j){
      var ph = j * 2 * PI / 3 + PI / 2, d = [sth * Math.cos(ph), cth, sth * Math.sin(ph)];
      var L = e === "C" ? 1.47 : 1.01, p = mul(d, L), ix = at.length;
      at.push(At(e, p)); bd.push({a:0, b:ix});
      if (e === "C") tetra3(mul(d, -1), [0, 1, 0]).forEach(function(dd){ at.push(At("H", add(p, mul(dd, 1.09)))); bd.push({a:ix, b:at.length - 1}); });
    });
    lp = {base:[0, 0, 0], dir:[0, s >= 0 ? 1 : -1, 0], amp:Math.abs(s)};
    if (hp != null){ var hpos = [0, 1.02 * (s >= 0 ? 1 : -1), 0]; extra.hp = hpos; }
  } else if (A.t === "aniline"){
    /* N en haut, cycle dans le plan xy en dessous ; doublet quasi p (selon z) délocalisé */
    var w = 0.28 * s;
    at.push(At("N", [0, 0, 0]));
    var c1 = [0, -1.40, 0]; at.push(At("C", c1)); bd.push({a:0, b:1});
    [[0.87, 0.50, w], [-0.87, 0.50, w]].forEach(function(d){ at.push(At("H", mul(nrm(d), 1.01))); bd.push({a:0, b:at.length - 1}); });
    var R = 1.39, cy = c1[1] - R, ring = [];
    for (i = 0; i < 6; i++){ var an = PI / 2 + i * PI / 3; ring.push([R * Math.cos(an), cy + R * Math.sin(an), 0]); }
    var idx = [1]; for (i = 1; i < 6; i++){ at.push(At("C", ring[i])); idx.push(at.length - 1); }
    for (i = 0; i < 6; i++) bd.push({a:idx[i], b:idx[(i + 1) % 6], o:i % 2 ? 2 : 1});
    for (i = 1; i < 6; i++){ var dH = nrm(sub(ring[i], [0, cy, 0])); at.push(At("H", add(ring[i], mul(dH, 1.08)))); bd.push({a:idx[i], b:at.length - 1}); }
    lp = {base:[0, 0, 0], dir:[0, 0, s >= 0 ? -1 : 1], amp:0.55, p:true};
    extra.ring = ring; extra.cy = cy;
    if (hp != null) extra.hp = [0, 0.35, -0.95];
  } else {
    /* pyridine : N en haut du cycle, doublet sp² dans le plan, vers l'extérieur */
    var R2 = 1.39, ring2 = [];
    for (i = 0; i < 6; i++){ var an2 = PI / 2 + i * PI / 3; ring2.push([R2 * Math.cos(an2), -R2 + R2 * Math.sin(an2), 0]); }
    at.push(At("N", ring2[0])); var id2 = [0];
    for (i = 1; i < 6; i++){ at.push(At("C", ring2[i])); id2.push(at.length - 1); }
    for (i = 0; i < 6; i++) bd.push({a:id2[i], b:id2[(i + 1) % 6], o:i % 2 ? 2 : 1});
    for (i = 1; i < 6; i++){ var dH2 = nrm(sub(ring2[i], [0, -R2, 0])); at.push(At("H", add(ring2[i], mul(dH2, 1.08)))); bd.push({a:id2[i], b:at.length - 1}); }
    lp = {base:ring2[0], dir:[0, 1, 0], amp:1};
    extra.ring = ring2; extra.cy = -R2;
    if (hp != null) extra.hp = [0, 1.01, 0];
  }
  return {at:at, bd:bd, lp:lp, x:extra};
}
/* <v8 org-basicite-amines-3d> */
(function(){
var D = SFA.LX8;
/* refonte vague 11 (01/01/2027), style « labo épuré » : une seule molécule en très grand, son doublet orange, un H⁺ vert qui reste ou qui repart ; dessous, l'échelle des pKa et la part de BH⁺ */
/* ---- molécules en 3D : billes, bâtons, lobes et nuages, dessinés à la main ; couleurs de nuit comprises ---- */
var RAY = {C:0.47, H:0.31, O:0.47, N:0.47, S:0.58, Zn:0.62, R:0.62, I:0.72};
function tons(dk){ return dk ? {C:"#8794a9", H:"#e6ecf4", O:"#e0574a", N:"#5b8cf0", S:"#dfae35", Zn:"#a08be0", R:"#a08be0", I:"#9a6be0", l:"#9aa7bb"} : {C:"#46546a", H:"#eef2f7", O:"#d6392f", N:"#2f62d8", S:"#d9a520", Zn:"#8672c9", R:"#9a83d6", I:"#7440b8", l:"#8f9bab"}; }
function tourne(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; }
function boule(ctx, x, y, r, col, al){ ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.08, [[0, D.shade(col, 0.66)], [0.42, col], [1, D.shade(col, -0.42)]]); ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.9; ctx.stroke(); ctx.restore(); }
function baton(ctx, x0, y0, x1, y1, w, col, dash){ var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); if (L < 0.5) return; var nx = -dy / L * w / 2, ny = dx / L * w / 2, q = nx + ny < 0 ? 1 : -1, g = ctx.createLinearGradient(x0 + nx * q, y0 + ny * q, x0 - nx * q, y0 - ny * q); g.addColorStop(0, D.shade(col, -0.1)); g.addColorStop(0.3, D.shade(col, 0.5)); g.addColorStop(0.65, col); g.addColorStop(1, D.shade(col, -0.42)); ctx.save(); ctx.strokeStyle = g; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); }
/* boîte à l'écran (en Å) de points [[p, rayon], …] pour plusieurs orientations a et une inclinaison b */
function boite3(L, As, b){ var B = [99, -99, 99, -99]; As.forEach(function(a){ L.forEach(function(q){ var r = tourne(q[0], a, b), z = 1 / (1 - r[2] * 0.022), h = q[1] * z; B[0] = Math.min(B[0], r[0] * z - h); B[1] = Math.max(B[1], r[0] * z + h); B[2] = Math.min(B[2], r[1] * z - h); B[3] = Math.max(B[3], r[1] * z + h); }); }); return B; }
/* caméra qui fait tenir la boîte B dans le rectangle R (px), échelle bornée à mx */
function camera(B, R, a, b, mx){ var sc = Math.min((R[2] - R[0]) / (B[1] - B[0]), (R[3] - R[1]) / (B[3] - B[2]), mx || 1e9); return {a:a, b:b, sc:sc, cx:(R[0] + R[2]) / 2 - (B[0] + B[1]) / 2 * sc, cy:(R[1] + R[3]) / 2 + (B[2] + B[3]) / 2 * sc}; }
function scene3(ctx, K, dk){ var it = [], S = {co:tons(dk), K:K};
  S.P = function(p){ var r = tourne(p, K.a, K.b), z = 1 / (1 - r[2] * 0.022); return {x:K.cx + r[0] * K.sc * z, y:K.cy - r[1] * K.sc * z, z:r[2], k:z}; };
  S.add = function(z, f){ it.push([z, f]); };
  /* atome : o = {c couleur, r rayon en Å, al, t texte, halo couleur} ; renvoie sa position à l'écran */
  S.at = function(p, el, o){ o = o || {}; var q = S.P(p); q.r = (o.r || RAY[el]) * K.sc * q.k; if (o.al === 0) return q; S.add(q.z, function(){ if (o.halo){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.fillStyle = D.rad(ctx, q.x, q.y, q.r * 0.7, q.r * 1.75, [[0, D.rgba(o.halo, 0.55)], [1, D.rgba(o.halo, 0)]]); ctx.beginPath(); ctx.arc(q.x, q.y, q.r * 1.75, 0, 6.2832); ctx.fill(); ctx.restore(); } boule(ctx, q.x, q.y, q.r, o.c || S.co[el], o.al); if (o.t){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; D.T(ctx, o.t, q.x, q.y + 0.5, {s:D.clamp(q.r * 0.95, 12.2, 24), w:800, c:o.tc || "#ffffff"}); ctx.restore(); } }); return q; };
  /* liaison entre deux atomes : o = {n ordre, al, dash, c couleur, ra, rb rayons à dégager, lu lueur, dz} */
  S.li = function(a, b, o){ o = o || {}; if (o.al != null && o.al < 0.03) return; var p = S.P(a), q = S.P(b), L = dist(a, b), fa = Math.min(0.48, (o.ra == null ? 0.38 : o.ra) / L), fb = Math.min(0.48, (o.rb == null ? 0.38 : o.rb) / L); S.add((p.z + q.z) / 2 - 0.05 + (o.dz || 0), function(){ var x0 = D.lerp(p.x, q.x, fa), y0 = D.lerp(p.y, q.y, fa), x1 = D.lerp(q.x, p.x, fb), y1 = D.lerp(q.y, p.y, fb), l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l, w = K.sc * 0.17 * (p.k + q.k) / 2 * (o.w || 1), n = o.n || 1, db = D.clamp(n - 1, 0, 1), of = w * 0.64 * db, col = o.c || S.co.l, ds = o.dash ? [Math.max(4, w * 0.9), Math.max(3, w * 0.6)] : null; if (l < 1) return;
      ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; if (o.lu){ ctx.save(); ctx.globalAlpha *= 0.34; ctx.strokeStyle = o.lu; ctx.lineWidth = w * 2.5; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); } (db > 0.03 ? [1, -1] : [0]).forEach(function(s){ baton(ctx, x0 + nx * of * s, y0 + ny * of * s, x1 + nx * of * s, y1 + ny * of * s, w * (db > 0.03 ? D.lerp(1, 0.66, db) : 1), col, ds); }); ctx.restore(); }); };
  /* lobe d'orbitale : base, direction unitaire, longueur, demi-largeur en Å ; e = vrai : les deux électrons du doublet */
  S.lobe = function(base, dir, L, w, col, al, e, T){ if (al < 0.02 || L < 0.05) return; var A = S.P(base), B = S.P(add(base, mul(dir, L))), M0 = S.P(add(base, mul(dir, L * 0.58))); S.add(M0.z, function(){ var ax = B.x - A.x, ay = B.y - A.y, l = Math.hypot(ax, ay), ww = w * K.sc * M0.k, an = l > 2 ? Math.atan2(ay, ax) : -1.5708, h = Math.max(l, ww * 1.5); ctx.save(); ctx.globalAlpha *= al; ctx.translate(A.x + ax * 0.5, A.y + ay * 0.5); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(-h / 2, 0); ctx.bezierCurveTo(-h * 0.28, -ww * 0.55, -h * 0.1, -ww, h * 0.16, -ww); ctx.bezierCurveTo(h * 0.38, -ww, h / 2, -ww * 0.55, h / 2, 0); ctx.bezierCurveTo(h / 2, ww * 0.55, h * 0.38, ww, h * 0.16, ww); ctx.bezierCurveTo(-h * 0.1, ww, -h * 0.28, ww * 0.55, -h / 2, 0); ctx.closePath(); ctx.fillStyle = D.rad(ctx, h * 0.12, 0, ww * 0.1, Math.max(h * 0.62, ww), [[0, D.rgba(D.shade(col, 0.45), 0.96)], [0.6, D.rgba(col, 0.86)], [1, D.rgba(D.shade(col, -0.22), 0.9)]]); ctx.fill(); ctx.strokeStyle = D.rgba(D.shade(col, -0.35), 0.55); ctx.lineWidth = 1.2; ctx.stroke(); if (e){ var r = Math.max(2.6, K.sc * 0.065); [-1, 1].forEach(function(s){ boule(ctx, h * (0.16 + s * 0.13) + Math.sin((T || 0) * 3 + s) * ww * 0.06, Math.cos((T || 0) * 2.3 + s * 2) * ww * 0.10, r, "#9a4a00"); }); } ctx.restore(); }); };
  /* nuage doux le long de points */
  S.nu = function(Pts, rad, col, al){ if (al < 0.02) return; Pts.forEach(function(p){ var q = S.P(p), R = rad * K.sc * q.k; S.add(q.z, function(){ ctx.fillStyle = D.rad(ctx, q.x, q.y, 1, R, [[0, D.rgba(col, 0.30 * al)], [0.6, D.rgba(col, 0.15 * al)], [1, D.rgba(col, 0)]]); ctx.beginPath(); ctx.arc(q.x, q.y, R, 0, 6.2832); ctx.fill(); }); }); };
  S.fin = function(){ it.sort(function(p, q){ return p[0] - q[0]; }); D.raw(ctx, function(){ it.forEach(function(z){ z[1](); }); }); it = []; };
  return S; }
/* pastille de charge (signe dessiné) à côté d'un atome projeté */
function charge(ctx, x, y, sg, r, col){ r = r || 10; D.raw(ctx, function(){ D.disc(ctx, x, y, r, col); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); D.line(ctx, [[x - r * 0.46, y], [x + r * 0.46, y]], "#ffffff", r * 0.25); if (sg > 0) D.line(ctx, [[x, y - r * 0.46], [x, y + r * 0.46]], "#ffffff", r * 0.25); }); }
/* flèche courbe : départ, arrivée, flèche (px, signe = côté), avancement u */
function courbe(ctx, x0, y0, x1, y1, h, col, u, w){ if (u <= 0.03) return; u = Math.min(1, u); var l = Math.hypot(x1 - x0, y1 - y0) || 1, mx = (x0 + x1) / 2 - (y1 - y0) / l * h, my = (y0 + y1) / 2 + (x1 - x0) / l * h, P = [], i, n = 30; for (i = 0; i <= n; i++){ var t = u * i / n, s = 1 - t; P.push([s * s * x0 + 2 * s * t * mx + t * t * x1, s * s * y0 + 2 * s * t * my + t * t * y1]); } var q = P[n], p = P[n - 4], an = Math.atan2(q[1] - p[1], q[0] - p[0]), z = Math.min(13, l * 0.4); w = w || 3.4;
  D.raw(ctx, function(){ ctx.save(); [[D.halo(ctx), w + 3.6], [D.nt(ctx, col), w]].forEach(function(k, j){ ctx.strokeStyle = ctx.fillStyle = k[0]; ctx.lineWidth = k[1]; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); P.slice(0, n - 2).forEach(function(r, m){ ctx[m ? "lineTo" : "moveTo"](r[0], r[1]); }); ctx.stroke(); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] - Math.cos(an - 0.46) * z, q[1] - Math.sin(an - 0.46) * z); ctx.lineTo(q[0] - Math.cos(an + 0.46) * z, q[1] - Math.sin(an + 0.46) * z); ctx.closePath(); if (!j){ ctx.lineWidth = 4; ctx.stroke(); } else ctx.fill(); }); ctx.restore(); }); }
/* bandeau : titre seul centré en hauteur, ou titre et phrase */
function tete(ctx, W, big, small, sc){ if (small) return D.head(ctx, W, big, small, null, 1, sc); var L = typeof big === "string" ? [[big]] : big, z = W < 420 ? 24 : 29; D.card(ctx, 10, 10, W - 20, 72); while (z > 15 && D.segW(ctx, L, z) > W - 48) z -= 0.5; D.seg(ctx, L, 24, 46, z, "left"); }
/* fond d'une carte de scène : dégradé bleu doux */
function fondScene(ctx, W, y, h, dk){ D.card(ctx, 10, y, W - 20, h); D.raw(ctx, function(){ D.rr(ctx, 11, y + 1, W - 22, h - 2, 11); ctx.fillStyle = D.rad(ctx, W / 2, y + h / 2, 20, W * 0.62, dk ? [[0, "rgba(70,110,170,.30)"], [1, "rgba(70,110,170,.04)"]] : [[0, "#f6f9fd"], [1, "#c6d8ed"]]); ctx.fill(); }); }
var ORA = "#ee9326", VER = "#14a077", ABS = [0.35, 0.35, 0.35, 0.35, 0.45, 0.55];
/* géométrie posée « doublet vers le haut » : amines sp³, aniline à plat (cycle horizontal), pyridine debout ; b = part de liaison avec H⁺ (0 à 1) */
function pose3(i, s, b){ var A = AM[i], G = amGeo(A, s, null), T = function(p){ return p; }, L = G.at.map(function(z){ return {el:z.el, p:z.p}; });
  if (A.t === "aniline"){ var d = tetra3([0, -1, 0], [0, 0, -1]), l = [d[1], d[2]].sort(function(p, q){ return q[0] - p[0]; }); [0, 1].forEach(function(j){ L[2 + j].p = mul(nrm(lerp3(nrm([j ? -0.87 : 0.87, 0.5, 0.28 * s]), l[j], b)), 1.01); }); T = function(p){ return [p[1], -p[2], p[0]]; }; }
  L.forEach(function(z){ z.p = T(z.p); }); var ring = null; if (G.x.ring){ ring = []; for (var q = 0; q < 20; q++){ var an = PI / 2 + q / 20 * 2 * PI; ring.push(T([1.39 * Math.cos(an), G.x.cy + 1.39 * Math.sin(an), 0])); } }
  return {A:A, at:L, bd:G.bd, n:T([0, 0, 1]), ring:ring, u:[0, 1, 0]}; }
SFA.sim({
  id:"org-basicite-amines-3d", ch:"L12", tag:"Amines",
  titre:"Basicité des amines : le doublet est-il libre ?",
  resume:"Un H⁺ arrive sur le doublet de l'azote : il reste sur l'ammoniac et la méthylamine, il repart de l'aniline, dont le doublet est partagé avec le cycle. Six amines en 3D, leur pKa et la part protonée au pH choisi.",
  but:"Choisis une amine (menu ou clic sur l'échelle) et regarde le H⁺ vert : il se fixe sur le doublet orange et y reste plus ou moins longtemps selon le pH. Glisse l'anneau vert du pH sur l'échelle, et glisse sur la molécule pour la tourner. En vue « Il se retourne », l'azote s'inverse comme un parapluie.",
  aRetenir:"Une amine est une base de Brønsted grâce au doublet non liant de l'azote : B + H₂O ⇄ BH⁺ + HO⁻. On compare les bases par le pKa de leur acide conjugué (pKaH) : plus il est grand, plus la base est forte (Kb = 10^(pKaH − 14)). Les groupes alkyles (+I) enrichissent le doublet : méthylamine 10,64 et diméthylamine 10,73 > ammoniac 9,25 ; la triméthylamine (9,80) est moins basique que prévu, car son ion (CH₃)₃NH⁺ n'a qu'un seul N–H pour être stabilisé par l'eau. Dans l'aniline (4,6), le doublet est délocalisé dans le cycle (mésomérie) : il est moins disponible. Dans la pyridine (5,2), le doublet est dans une orbitale sp² (plus de caractère s, plus proche du noyau). À un pH donné, la fraction protonée vaut 1 / (1 + 10^(pH − pKaH)).",
  piege:"Le pKa qu'on donne pour une amine est celui de son acide conjugué BH⁺, pas celui de l'amine : un grand pKaH veut dire une base forte. Le doublet de la pyridine n'est pas délocalisé (il est dans le plan du cycle, il ne fait pas partie du nuage π) : la pyridine est faiblement basique pour une autre raison que l'aniline. Et l'inversion de l'azote est trop rapide (≈ 10¹⁰ fois par seconde pour NH₃) pour isoler les deux « parapluies » : une amine à trois groupes différents ne se dédouble pas en énantiomères.",
  build:function(k, S){
    var VH = 620, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28.5;
    var st = {T:0, pt:0, da:0, db:0, drag:null, E:[]};
    var amS = k.select("Amine", AM.map(function(a, i){ return [String(i), a.n + " (" + a.f + ")"]; }), "0", function(){ stop(); st.pt = 0; });
    var vS = k.seg("Ce qu'on regarde", [["prot", "Il capte un H⁺"], ["inv", "Il se retourne"]], "prot", function(){ stop(); st.pt = 0; });
    var pS = k.slider("pH de la solution", 1, 13, 0.05, 7.4, "", function(){ stop(); });
    var demo = D.demo(k, start), ro = k.readouts(["pKaH (BH⁺/B)", "Kb = 10^(pKaH − 14)", "Forme protonée BH⁺ au pH choisi", "Doublet de l'azote"]), nt = D.note(k);
    function pk2(v){ return v < 6 ? D.fx(v, 1) : D.fx(v, 2); }
    function stop(){ if (demo.on) st.pt = 0; demo.stop(); }
    function start(){ st.da = st.db = 0; pS.set(7.4); vS.set("prot"); amS.set("0"); }
    /* ---- démo : tout vient du temps t. am amine, al opacité, f éloignement du H⁺ (0 fixé, 1 loin), b fixé, d partage avec le cycle, i effet du CH₃ ---- */
    function drive(t){ var e = D.ease, u = D.u, z = {q:0, al:1, f:1, b:0, d:0, i:0, ha:1};
      if (t < 8){ z.q = 0; z.f = 1 - e(u(t, 0.2, 4)) ; z.b = e(u(t, 3.9, 4.3)); z.al = 1 - u(t, 7.7, 8); }
      else if (t < 13.4){ z.q = 1; z.al = Math.min(u(t, 8, 8.4), 1 - u(t, 13.1, 13.4)); z.i = e(u(t, 8.4, 9.6)); z.f = 1 - e(u(t, 8.9, 10.6)); z.b = e(u(t, 10.5, 10.9)); }
      else if (t < 23){ z.q = 4; z.al = Math.min(u(t, 13.4, 13.8), 1 - u(t, 22.7, 23)); z.d = e(u(t, 14.2, 16)); z.f = t < 17.8 ? 1 - 0.80 * e(u(t, 15.8, 17.8)) : D.lerp(0.20, 1, e(u(t, 18.2, 20))); }
      else z.q = -1;
      st.z = z; var s = String(z.q < 0 ? 0 : z.q); if (String(amS.value) !== s) amS.set(s); }
    var X1 = AM[1].pk - AM[0].pk, X4 = AM[0].pk - AM[4].pk, r1 = Math.pow(10, X1), r4 = Math.round(Math.pow(10, X4) / 1000) * 1000;
    function titre(t){ return D.titre(t, [
      [0, "Quelle amine retient le mieux H^{+} ?", ""],
      [3.9, [["Le doublet de l'azote capte H^{+}", D.GREEN]], "NH_{3} + H^{+} → NH_{4}^{+}"],
      [8, "Le groupe CH_{3} pousse ses électrons", ""],
      [10.6, [["Base " + D.fx(r1, 0) + " fois plus forte", D.GREEN]], "pKa : méthylamine 10,64 ; ammoniac 9,25"],
      [13.4, "Aniline : le doublet se partage", ""],
      [18.3, [["Base " + D.fx(r4, 0) + " fois plus faible", D.RED]], "pKa : aniline 4,6 ; ammoniac 9,25"],
      [23, [["Celle dont le doublet est libre", D.GREEN]], ["partagé avec le cycle, il retient mal H^{+}", "partagé, il retient mal H^{+}"]]]); }
    var DIT = [["la référence : un doublet libre et trois H", "la référence : doublet libre"], ["CH_{3} enrichit le doublet : base 25 × plus forte que NH_{3}", "CH_{3} enrichit le doublet"], ["deux CH_{3} enrichissent encore le doublet", "deux CH_{3} enrichissent le doublet"], ["doublet enrichi, mais BH^{+} est mal entouré par l'eau", "BH^{+} est mal entouré par l'eau"], ["son doublet est partagé avec le cycle", "doublet partagé avec le cycle"], ["doublet sp^{2}, serré près du noyau, mais pas partagé", "doublet sp^{2}, serré près du noyau"]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), R = G.r, j = -1, onP = false, onM = D.inBox(G.R, p); if (!R) return;
      onP = Math.abs(p.x - R.X(D.clamp(pS.value, R.lo, R.hi))) < 26 && p.y > R.y - 12 && p.y < R.y + 46; if (!onP && p.y > R.y + 8 && p.y < R.y + 50 && type === "down" && p.x > R.a - 10 && p.x < R.b + 10) onP = true;
      (G.pins || []).forEach(function(z){ if (D.inBox(z[1], p, 3)) j = z[0]; });
      if (type === "move"){ c.cv.style.cursor = j >= 0 ? "pointer" : onP ? "ew-resize" : onM ? "grab" : "default"; return; }
      if (type === "down"){ if (j >= 0){ stop(); amS.set(String(j)); st.pt = 0; } else if (onP){ stop(); st.drag = "p"; } else if (onM){ st.drag = "m"; st.lx = p.x; st.ly = p.y; } }
      if (type !== "up" && st.drag === "p") pS.set(D.clamp(Math.round(R.V(p.x) * 20) / 20, 1, 13));
      if (type === "drag" && st.drag === "m"){ st.da += (p.x - st.lx) * 0.012; st.db = D.clamp(st.db + (p.y - st.ly) * 0.012, -1.2, 1.1); st.lx = p.x; st.ly = p.y; }
      if (type === "up") st.drag = null; render(); });
    /* ---- une amine dans un cadre R ---- */
    function amine(ctx, R, z, dk, petit){ var A = AM[z.q], P0 = pose3(z.q, z.s == null ? 1 : z.s, z.b), T = st.T, am = A.t === "amine", inv = z.s != null, a = (am ? 0.5 + T * 0.38 : A.t === "aniline" ? 0.38 + 0.22 * Math.sin(T * 0.6) : 0.45 + 0.4 * Math.sin(T * 0.5)) + st.da, b = ABS[z.q] + st.db, As = [], n, Q = [];
      if (am) for (n = 0; n < 12; n++) As.push(n * 0.5236); else for (n = -2; n <= 2; n++) As.push((A.t === "aniline" ? 0.38 + 0.11 * n : 0.45 + 0.2 * n) + st.da);
      P0.at.forEach(function(w){ Q.push([w.p, RAY[w.el]]); }); Q.push([[0, 1.36, 0], 0.3]); if (inv) Q.push([[0, -1.36, 0], 0.1]); if (A.t === "aniline") Q.push([[0, -0.8, 0], 0.1]);
      var K = camera(boite3(Q, As, b), R, a, b, petit ? 66 : 104), Z = scene3(ctx, K, dk), o = [0, 0, 0], d = z.d * (1 - z.b), far = z.f;
      ctx.save(); ctx.globalAlpha *= z.al;
      P0.at.forEach(function(w, j){ Z.at(w.p, w.el, {t:j === 0 ? "N" : null}); });
      P0.bd.forEach(function(w){ Z.li(P0.at[w.a].p, P0.at[w.b].p, {n:w.o || 1, ra:RAY[P0.at[w.a].el] * 0.86, rb:RAY[P0.at[w.b].el] * 0.86}); });
      /* nuage π du cycle : bleu quand il est seul, orange quand il reçoit le doublet de l'azote */
      if (P0.ring) [1, -1].forEach(function(sg){ var L = P0.ring.map(function(p){ return add(p, mul(P0.n, 0.72 * sg)); }); Z.nu(L, 0.6, "#3f7fe0", 0.95 * (1 - 0.75 * d)); if (d > 0) Z.nu(L.concat([add(mul(P0.ring[0], 0.5), mul(P0.n, 0.72 * sg))]), 0.66, ORA, 1.25 * d); });
      /* le doublet */
      var lo = 1 - z.b, L0 = 1.06 + 0.10 * z.i, w0 = 0.40 + 0.05 * z.i;
      if (inv && am){ var m = Math.abs(z.s); [1, -1].forEach(function(sg){ var g = sg * z.s > 0; Z.lobe([0, 0.26 * sg, 0], [0, sg, 0], 0.5 + (g ? 0.34 * m : -0.66 * m), 0.3 + (g ? 0.1 * m : -0.24 * m), ORA, 0.95, g && m > 0.5, T); }); }
      else if (lo > 0.03){ Z.lobe([0, 0.27, 0], P0.u, D.lerp(L0 - 0.24, 0.62, d) * (0.35 + 0.65 * lo), D.lerp(w0, 0.27, d), ORA, lo * D.lerp(1, 0.72, d), d < 0.4, T); if (d > 0.02) Z.lobe([0, -0.27, 0], [0, -1, 0], 0.62 * d, 0.27, ORA, lo * 0.72 * d, false, T); }
      /* les deux électrons partagés font le tour du cycle et reviennent */
      if (d > 0.55 && P0.ring){ [0, 1].forEach(function(g){ var v = ((T * 0.16 + g * 0.5) % 1) * 24, N = P0.ring, p; if (v < 2) p = lerp3([0, 0, 0], N[0], v / 2); else if (v < 22){ var h = Math.floor(v - 2), fr = v - 2 - h; p = lerp3(N[h % 20], N[(h + 1) % 20], fr); } else p = lerp3(N[0], [0, 0, 0], (v - 22) / 2); var q = Z.P(add(p, mul(P0.u, 0.78))); Z.add(9, function(){ ctx.save(); ctx.globalAlpha *= D.u(d, 0.55, 0.9); D.disc(ctx, q.x, q.y, Math.max(6, K.sc * 0.125), "rgba(255,255,255,.85)"); boule(ctx, q.x, q.y, Math.max(4.6, K.sc * 0.095), "#b85c00"); ctx.restore(); }); }); }
      /* le CH₃ pousse ses électrons vers l'azote */
      if (z.i > 0.03 && !petit) P0.at.forEach(function(w, j){ if (w.el !== "C" || !am) return; var q0 = Z.P(mul(w.p, 0.80)), q1 = Z.P(mul(w.p, 0.30)); Z.add(8, function(){ var l = Math.hypot(q1.x - q0.x, q1.y - q0.y), ph = 0.75 + 0.25 * Math.sin(T * 5); if (l < 14) return; ctx.save(); ctx.globalAlpha *= z.i * ph * (z.b > 0.5 ? 0.6 : 1); var nx = -(q1.y - q0.y) / l, ny = (q1.x - q0.x) / l, s2 = ny > 0 ? -1 : 1, h = K.sc * 0.24; D.line(ctx, [[q0.x + nx * h * s2, q0.y + ny * h * s2], [q1.x + nx * h * s2, q1.y + ny * h * s2]], dk ? "#16243a" : "#ffffff", 10); D.arrow(ctx, q0.x + nx * h * s2, q0.y + ny * h * s2, q1.x + nx * h * s2, q1.y + ny * h * s2, "#c86a00", 5, 15); ctx.restore(); }); });
      /* H⁺ */
      if (z.ha > 0.02 && !inv){ var p = [0, 1.02, 0], q0 = Z.P(p), rh = 0.36 * K.sc * q0.k, xh = D.lerp(q0.x, R[2] - rh * 0.6 - 6, Math.pow(far, 1.15)) + 5 * far * Math.sin(T * 2), yh = D.lerp(q0.y, R[1] + rh, Math.pow(far, 0.55)) + 4 * far * Math.cos(T * 1.6), lib = z.b <= 0.5; if (z.b > 0.02) Z.li(o, p, {al:z.b, c:VER, ra:0.38, rb:0.26});
        Z.add(q0.z + 2 * far, function(){ if (lib){ var g = rh * (1.6 + 0.12 * Math.sin(T * 5)); ctx.fillStyle = D.rad(ctx, xh, yh, rh * 0.7, g, [[0, D.rgba(VER, 0.5)], [1, D.rgba(VER, 0)]]); ctx.beginPath(); ctx.arc(xh, yh, g, 0, 6.2832); ctx.fill(); } boule(ctx, xh, yh, rh, VER); D.T(ctx, lib ? "H^{+}" : "H", xh, yh + 0.5, {s:D.clamp(rh * 0.95, 12.2, 24), w:800, c:"#ffffff"}); }); }
      Z.fin(); if (z.b > 0.5){ var qn = Z.P(o), rn = RAY.N * K.sc, cx = qn.x + rn * 0.95, cy = qn.y - rn * 0.75; charge(ctx, cx, cy, 1, petit ? 9 : 12, D.RED); }
      ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, i = +amS.value, A = AM[i], pH = +pS.value, view = vS.value, fP = amFrac(A.pk, pH), z;
      if (on){ var h = titre(t); tete(ctx, W, h[1], h[2], h[3]); z = st.z; }
      else { /* le H⁺ reste fixé le même pourcentage du temps que la part protonée */
        z = {q:i, al:1, f:1, b:0, d:i === 4 ? 1 : 0, i:i > 0 && i < 4 ? 1 : 0, ha:1}; var Tc = 7, free = Tc - 2, tb = fP * free, p = st.pt % Tc, e = D.ease;
        if (view === "inv"){ var ti = (st.pt + 1) % 5; z.s = A.t === "pyridine" || A.t === "aniline" ? 1 : ti < 1.9 ? 1 : ti < 2.5 ? Math.cos(PI * e((ti - 1.9) / 0.6)) : ti < 4.4 ? -1 : -Math.cos(PI * e((ti - 4.4) / 0.6)); if (!(A.t === "amine")) delete z.s; z.ha = 0; z.i = 0; }
        else if (fP > 0.97){ z.f = 1 - e(D.u(st.pt, 0, 1)); z.b = e(D.u(st.pt, 0.95, 1.2)); }
        else if (fP < 0.03){ var ap = p < 2 ? e(p / 2) : 1 - e((p - 2.3) / 1.8); z.f = 1 - 0.8 * ap; }
        else { z.f = p < 1 ? 1 - e(p) : p < 1 + tb ? 0 : e((p - 1 - tb) / 1); z.b = Math.min(e(D.u(p, 0.95, 1.15)), 1 - e(D.u(p, 1 + tb, 1.15 + tb))); if (p > 2 + tb) z.f = 1; }
        D.head(ctx, W, view === "inv" ? (A.t === "amine" ? [["L'azote se retourne", D.INK]] : [[A.n.charAt(0).toUpperCase() + A.n.slice(1) + " : il ne se retourne pas", D.INK]]) : [[A.n.charAt(0).toUpperCase() + A.n.slice(1) + " : ", D.INK], ["pKa " + pk2(A.pk), D.BLUE]], view === "inv" ? (A.t === "amine" ? ["comme un parapluie : le doublet change de côté", "comme un parapluie"] : A.t === "aniline" ? ["l'azote est presque plan, le doublet est partagé", "doublet partagé avec le cycle"] : ["le doublet est tenu dans le plan du cycle", "doublet dans le plan du cycle"]) : DIT[i], null, 1); }
      /* ---- la scène ---- */
      var yA = 90, hA = 344, R = G.R = [10, yA, W - 10, yA + hA]; fondScene(ctx, W, yA, hA, dk);
      ctx.save(); D.rr(ctx, 11, yA + 1, W - 22, hA - 2, 11); ctx.clip();
      if (z.q >= 0){ var box = [30, yA + 42, W - 30, yA + hA - 34], r = amine(ctx, box, z, dk, false);
        ctx.save(); ctx.globalAlpha = z.al; D.T(ctx, AM[z.q].n, 24, yA + 21, {s:17, w:800, a:"left"}); D.T(ctx, AM[z.q].f.replace(/[₀-₉]/g, function(x){ return "_{" + "₀₁₂₃₄₅₆₇₈₉".indexOf(x) + "}"; }), W - 24, yA + 21, {s:17, w:800, a:"right", c:D.MUT});
        var leg = z.s != null ? "doublet non liant" : z.b > 0.5 ? "H^{+} fixé sur le doublet" : z.d > 0.5 ? "doublet partagé avec le cycle" : z.q === 5 ? "doublet sp^{2}, hors du nuage bleu" : "doublet non liant"; D.T(ctx, leg, 24, yA + hA - 17, {s:14.5, w:800, a:"left", c:z.b > 0.5 && z.s == null ? D.GREEN : D.OTX}); if (!mob) D.T(ctx, "glisse pour tourner", W - 24, yA + hA - 17, {s:12.6, w:700, a:"right", c:D.MUT}); ctx.restore(); }
      else { /* conclusion : les deux côte à côte */
        var ua = D.u(t, 23, 23.4), pf = 0.22 + 0.5 * (0.5 - 0.5 * Math.cos(Math.max(0, t - 23.2) * 1.5)), m = yA + hA / 2, xb = W * (mob ? 0.60 : 0.62), L = [[1, [26, yA + 16, xb, m - 12], {f:0, b:1, d:0, i:1}, "méthylamine", "H^{+} reste", D.GREEN, "pKa 10,64"], [4, [26, m + 40, xb, yA + hA - 14], {f:pf, b:0, d:1, i:0}, "aniline", "H^{+} repart", D.RED, "pKa 4,6"]];
        ctx.save(); ctx.globalAlpha = ua; D.raw(ctx, function(){ D.line(ctx, [[26, m], [W - 26, m]], dk ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.14)", 1.4); }); L.forEach(function(g, n){ var q = g[2], xm = xb + 18, ym = yA + hA * (0.25 + 0.5 * n); q.q = g[0]; q.al = 1; q.ha = 1; amine(ctx, g[1], q, dk, true); D.T(ctx, g[3], xm, ym - 28, {s:mob ? 16 : 20, w:800, a:"left"}); D.T(ctx, g[4], xm, ym + 1, {s:mob ? 18 : 24, w:800, a:"left", c:g[5]}); D.T(ctx, g[6], xm, ym + 29, {s:mob ? 15 : 18, w:800, a:"left", c:D.BLUE}); }); ctx.restore(); }
      ctx.restore();
      /* ---- l'échelle des pKa et la part protonée ---- */
      var yB = 442, hB = 168; D.card(ctx, 10, yB, W - 20, hB); D.T(ctx, "pKa de BH^{+}", 24, yB + 17, {s:14.5, w:800, a:"left"}); D.T(ctx, "base plus forte →", W - 24, yB + 17, {s:14, w:800, a:"right", c:D.BLUE});
      var Rr = G.r = {lo:1, hi:13, a:30, b:W - 30, y:yB + 89}; Rr.X = function(v){ return Rr.a + (v - Rr.lo) / (Rr.hi - Rr.lo) * (Rr.b - Rr.a); }; Rr.V = function(x){ return Rr.lo + (x - Rr.a) / (Rr.b - Rr.a) * (Rr.hi - Rr.lo); };
      D.raw(ctx, function(){ D.rr(ctx, Rr.a - 9, Rr.y - 5, Rr.b - Rr.a + 18, 10, 5); ctx.fillStyle = D.lin(ctx, Rr.a, 0, Rr.b, 0, dk ? [[0, "#2b3b58"], [1, "#4f8fe0"]] : [[0, "#dfe6ef"], [1, "#4a8ad4"]]); ctx.fill(); });
      var xq = Rr.X(D.clamp(pH, Rr.lo, Rr.hi)); for (var v = 1; v <= 13; v++) if (Math.abs(Rr.X(v) - xq) > 9) D.T(ctx, String(v), Rr.X(v), Rr.y + 15, {s:12.4, w:600, c:D.MUT});
      var LEV = {ani:0, pyr:1, nh3:0, me3:1, me1:0, me2:2}, AL = {ani:["right", 8], pyr:["left", -8], nh3:["right", 8], me3:["right", 8], me1:["left", -8], me2:["left", -16]}; G.pins = []; var TX = [];
      var vus = on ? {nh3:D.u(t, 3.9, 4.3), me1:D.u(t, 9.6, 10), ani:D.u(t, 17.4, 17.8)} : null, NO = ["NH_{3}", "CH_{3}NH_{2}", "(CH_{3})_{2}NH", "(CH_{3})_{3}N", "C_{6}H_{5}NH_{2}", "C_{5}H_{5}N"];
      AM.forEach(function(q, j){ var o = vus ? vus[q.k] || 0 : 1, val = q.pk; if (o < 0.02) return; if (vus && q.k === "me1") val = D.lerp(AM[0].pk, q.pk, D.ease(D.u(t, 9.7, 10.6))); if (vus && q.k === "ani") val = D.lerp(AM[0].pk, q.pk, D.ease(D.u(t, 17.5, 18.3)));
        var x = Rr.X(val), l = LEV[q.k], y = Rr.y - 19 - 17.5 * l, sel = on ? (z.q < 0 ? q.k !== "nh3" : j === z.q) : j === i, col = sel ? D.BLUE : D.MUT, al = AL[q.k], wd = D.tw(ctx, NO[j], 13.5, 800), x0 = al[0] === "right" ? x + al[1] - wd : x + al[1]; if (x0 + wd > W - 20) x0 = W - 20 - wd;
        ctx.save(); ctx.globalAlpha = o; D.line(ctx, [[x, Rr.y], [x, y + 8]], col, sel ? 2.4 : 1.4); ctx.restore(); var gl = vus && (q.k === "me1" && t < 10.6 || q.k === "ani" && t < 18.3) ? 0 : 1; TX.push(function(){ ctx.save(); ctx.globalAlpha = o; D.raw(ctx, function(){ D.disc(ctx, x, Rr.y, sel ? 7.5 : 5, D.nt(ctx, col)); D.disc(ctx, x, Rr.y, sel ? 3 : 1.8, dk ? "#16243a" : "#ffffff"); }); if (gl) D.T(ctx, NO[j], x0, y, {s:13.5, w:800, a:"left", c:col, halo:true}); ctx.restore(); }); if (!on || o > 0.9) G.pins.push([j, [x0 - 3, y - 9, x0 + wd + 3, y + 9]]); });
      TX.forEach(function(f){ f(); });
      /* repère de pH */
      var xp = Rr.X(D.clamp(pH, Rr.lo, Rr.hi)); D.line(ctx, [[xp, Rr.y + 5], [xp, Rr.y + 26]], D.GREEN, 2.4); if (!on) D.appel(ctx, xp, Rr.y, 9, D.GREEN, st.T); D.dot(ctx, xp, Rr.y, D.GREEN, 8); D.tag(ctx, "pH " + D.nz(pH, 2), D.clamp(xp, 54, W - 54), Rr.y + 34, {s:13.5, bg:D.GREEN});
      /* barre : part des molécules qui portent H⁺ */
      var yb = yB + 151, xa = 24, wb = W - 48, sait = !on || (z.q === 0 ? t >= 4.3 : z.q === 1 ? t >= 10.9 : z.q === 4 ? t >= 18.3 : false), fx = fP > 0.9995 ? "> 99,9" : fP < 0.0005 ? "< 0,1" : D.fx(fP * 100, 1), cB = dk ? "#2f6fc4" : "#2b6cb8", cO = dk ? "#a85f0c" : "#c06a0c";
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, xa, yb - 11, wb, 22, 7); ctx.clip(); ctx.fillStyle = sait ? cO : (dk ? "#22324c" : "#e7ecf3"); ctx.fillRect(xa, yb - 11, wb, 22); if (sait){ ctx.fillStyle = cB; ctx.fillRect(xa, yb - 11, wb * fP, 22); } ctx.restore(); });
      if (sait){ var gd = fP >= 0.5, pl = gd ? wb * fP : wb * (1 - fP), tx = gd ? [fx + " % des molécules ont capté H^{+}", fx + " % avec H^{+}", fx + " %"] : ["seulement " + fx + " % ont capté H^{+}", fx + " % avec H^{+}", fx + " %"]; if (!gd && fP > 0.03) tx = [D.fx(100 - fP * 100, 1) + " % sans H^{+}", D.fx(100 - fP * 100, 1) + " %"]; if (gd && fP < 0.97) tx.shift(); D.raw(ctx, function(){ D.T(ctx, D.pick(ctx, tx, 13.5, 800, pl - 20), gd ? xa + pl / 2 : xa + wb - pl / 2, yb + 0.5, {s:13.5, w:800, c:"#ffffff"}); }); }
      else D.T(ctx, z.q < 0 ? "à pH 7,4 : 99,9 % contre 0,2 %" : "?", W / 2, yb + 0.5, {s:13.5, w:800, c:D.MUT});
      V.end();
      /* ---- cases et note ---- */
      var cle = !on || sait || z.q < 0; ro.set(0, on && z.q < 0 ? "4,6 à 10,64" : cle ? pk2(A.pk) : "?"); ro.set(1, on && z.q < 0 ? "–" : cle ? sci(A.Kb, 2) : "?"); ro.set(2, on && z.q < 0 ? "0,2 % à 99,9 %" : !cle ? "?" : fx + " %"); ro.set(3, on && z.q < 0 ? "libre ou partagé" : A.dbl);
      var why = {nh3:"Référence : pKaH = 9,25.", me1:"Le groupe CH₃ (effet inductif donneur +I) enrichit le doublet : la méthylamine est 10^(10,64 − 9,25) ≈ " + D.fx(r1, 0) + " fois plus basique que NH₃ (rapport des Kb).", me2:"Deux groupes donneurs : un peu plus basique encore (pKaH 10,73).", me3:"Trois groupes donneurs, mais l'ion (CH₃)₃NH⁺ n'a qu'un N–H pour faire des liaisons hydrogène avec l'eau : il est moins stabilisé, d'où pKaH = 9,80 seulement. En phase gazeuse (sans eau), elle est la plus basique des quatre.", ani:"Le doublet est délocalisé dans le cycle (mésomérie) : le capter coûte la conjugaison. Kb(NH₃) / Kb(aniline) = 10^(9,25 − 4,6) ≈ " + D.fx(r4, 0) + " : la basicité s'effondre.", pyr:"Le doublet est dans une orbitale sp² (33 % de caractère s, contre 25 % pour sp³) : plus proche du noyau, il est moins disponible. Mais il n'est pas délocalisé : la pyridine reste un peu plus basique que l'aniline."};
      nt(!cle ? "Regarde le doublet orange et le H⁺ vert." : on && z.q < 0 ? "Plus le doublet de l'azote est disponible, plus l'amine est basique. <i>pKa de l'acide conjugué BH⁺, à 25 °C dans l'eau.</i>" : why[A.k] + " Fraction protonée à pH " + D.nz(pH, 2) + " : 1 / (1 + 10^(" + F(pH - A.pk, 2) + ")) = " + (fP > 0.9995 ? "plus de 0,999" : fP < 0.0005 ? sci(fP, 1) : F(fP, 3)) + ". <i>pKaH à 25 °C dans l'eau ; géométries idéalisées, mouvements ralentis.</i>", cle ? "ok" : "");
    }
    start(); drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; st.pt += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 org-basicite-amines-3d> */
})();
