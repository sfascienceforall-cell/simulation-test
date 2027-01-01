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
/* Chimie BA1 · chimie organique (lot P2-OE) : extraction acido-basique, échelle d'oxydation du carbone,
   NAD⁺ et l'hydrure, hydrogénation catalytique sur le palladium.
   Simulations SFA originales ; la 3D est dessinée à la main sur un canevas 2D (projection perspective). */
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
function lerp(a, b, t){ return a + (b - a) * t; }
function lerp3(a, b, t){ return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
function clamp(x, a, b){ return Math.max(a, Math.min(b, x)); }
function ease(t){ t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
function seg01(t, a, b){ return clamp((t - a) / (b - a), 0, 1); }
function rotAx(v, k, ang){ k = nrm(k); var c = Math.cos(ang), s = Math.sin(ang); return add(add(mul(v, c), mul(cross(k, v), s)), mul(k, dot(k, v) * (1 - c))); }
function perpTo(u){ var r = Math.abs(u[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; return nrm(cross(u, r)); }
/* trois directions qui complètent un tétraèdre autour d'un atome dont une liaison pointe selon u */
function tetra3(u, ref, ph){
  u = nrm(u);
  var e1 = ref ? sub(ref, mul(u, dot(ref, u))) : null;
  if (!e1 || len(e1) < 1e-3) e1 = perpTo(u);
  e1 = nrm(e1); var e2 = cross(u, e1), out = [];
  for (var q = 0; q < 3; q++){ var p = (ph || 0) + q * 2 * PI / 3; out.push(add(mul(u, -1 / 3), mul(add(mul(e1, Math.cos(p)), mul(e2, Math.sin(p))), Math.sqrt(8) / 3))); }
  return out;
}
/* deux directions sp³ restantes quand deux liaisons (u1, u2) sont déjà posées */
function sp3pair(u1, u2){
  var d = nrm(mul(add(nrm(u1), nrm(u2)), -1)), n = nrm(cross(u1, u2)), h = 54.75 * DEG;
  return [add(mul(d, Math.cos(h)), mul(n, Math.sin(h))), add(mul(d, Math.cos(h)), mul(n, -Math.sin(h)))];
}

/* ---------- rendu ---------- */
function shade(hex, f){
  var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(r) + "," + q(g) + "," + q(b) + ")";
}
function rgba(hex, a){ var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")"; }
function ball(ctx, x, y, r, hex, alpha){
  if (!(r > 0)) return;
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
  var r = rot3(p, st.a, st.b), s = 1 / Math.max(0.3, 1 - r[2] * 0.04);
  return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s};
}
/* glisser = tourner la vue ; hit(type, p) peut intercepter le geste (renvoie true) */
function dragView(c, st, hit){
  var mine = false;
  c.cv.style.touchAction = "none";
  c.pointer(function(type, p){
    if (type === "down"){ mine = !(hit && hit("down", p)); if (mine){ st.lx = p.x; st.ly = p.y; st.drag = true; st.moved = 0; } return; }
    if (!mine){ if (hit) hit(type, p); return; }
    if (type === "drag" && st.lx != null){ st.moved += Math.abs(p.x - st.lx) + Math.abs(p.y - st.ly); st.a += (p.x - st.lx) * 0.012; st.b = clamp(st.b + (p.y - st.ly) * 0.012, st.bmin == null ? -1.45 : st.bmin, st.bmax == null ? 1.45 : st.bmax); st.lx = p.x; st.ly = p.y; if (st.onview) st.onview(); }
    if (type === "up"){ st.lx = null; st.drag = false; mine = false; if (st.onup) st.onup(p); }
  });
}
/* canevas dont le rapport hauteur/largeur change sur téléphone ; largeur nulle ou absente : valeur sûre */
function respCanvas(k, rDesk, rPhone){
  var c = k.canvas(0, {ratio:rDesk}), r0 = c.resize;
  c.resize = function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 0; if (!(w > 0)) w = 600; c.ratio = Math.max(0.3, w < 480 ? rPhone : rDesk); r0(); };
  c.resize(); return c;
}
function rr(ctx, x, y, w, h, r){ ctx.beginPath(); w = Math.max(0, w); h = Math.max(0, h); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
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
function fitSize(ctx, s, maxW, size, weight){ var z = size; ctx.font = (weight || 700) + " " + z + "px " + FONT; while (z > 9 && ctx.measureText(s).width > maxW){ z -= 0.5; ctx.font = (weight || 700) + " " + z + "px " + FONT; } return z; }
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
var EL = {C:["#4a5568", 0.40], H:["#e8edf3", 0.25], O:["#d6392f", 0.42], N:["#2f5fd0", 0.41], S:["#d9a520", 0.52], Zn:["#8e7cc3", 0.55], R:["#b58ad6", 0.62], X:["#5aa36a", 0.55], Pd:["#b9c2cc", 0.70]};
function At(el, p, o){ var a = {el:el, p:p, col:EL[el][0], r:EL[el][1], alpha:1}; if (o) for (var q in o) a[q] = o[q]; return a; }
function bondDraw(ctx, p, q, b, sc, al){
  var dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1, ox = -dy / l, oy = dx / l;
  var w = Math.max(2.2, sc * 0.09) * ((p.s + q.s) / 2) * (b.w || 1);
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
/* scène 3D : atomes {el,p,col,r,alpha,lab,glow,badge,badgeCol,badgeA,ring}, liaisons {a,b,o,alpha,dash,col}, extra : [{z,f}] */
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
      if (a.glow){ var g = ctx.createRadialGradient(p.x, p.y, r * 0.5, p.x, p.y, r * 2.8); g.addColorStop(0, a.glow); g.addColorStop(1, "rgba(255,255,255,0)"); ctx.save(); ctx.globalAlpha = a.alpha; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 2.8, 0, 7); ctx.fill(); ctx.restore(); }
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
function bgScene(ctx, W, H, c0, c1){
  var bg = ctx.createRadialGradient(W * 0.5, H * 0.42, 10, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
  bg.addColorStop(0, c0 || "#ffffff"); bg.addColorStop(1, c1 || "#e3e9f3"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
}
function plotFrame(c, o){
  var ctx = c.ctx, ax = {L:o.l || 40, R:c.W - (o.r || 14), T:o.t || 22, B:c.H - (o.b || 26)};
  ax.X = function(x){ return ax.L + (x - o.x0) / (o.x1 - o.x0) * (ax.R - ax.L); };
  ax.Y = function(y){ return ax.B - (y - o.y0) / (o.y1 - o.y0) * (ax.B - ax.T); };
  ax.iX = function(px){ return o.x0 + (px - ax.L) / Math.max(1, ax.R - ax.L) * (o.x1 - o.x0); };
  ctx.save(); ctx.fillStyle = "#fbfcfe"; ctx.fillRect(0, 0, c.W, c.H); ctx.restore();
  return ax;
}
function F(x, d){ x += (x < 0 ? -1 : 1) * 1e-9; var s = (Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x).toFixed(d); return s.replace("-", "−").replace(".", ","); }
var SUPD = {"-":"⁻", "0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹"};
/* écriture scientifique à la belge : 4,6·10⁻⁸ */
function sci(x, d){
  if (x === 0) return "0";
  var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (Math.abs(m) >= 9.995 && (d || 0) <= 2){ m /= 10; e += 1; }
  var ms = F(m, d == null ? 1 : d);
  var es = String(e).split("").map(function(ch){ return SUPD[ch]; }).join("");
  return ms + "·10" + es;
}
function num(x, d){ var a = Math.abs(x); if (a !== 0 && (a < 0.01 || a >= 1e5)) return sci(x, 1); return F(x, d == null ? 2 : d); }
/* pourcentage lisible : 100 % seulement si c'est vraiment 100 % à l'affichage près */
function pct(f){ var p = 100 * f; if (p > 99.95 && p < 100) return "> 99,9 %"; if (p > 0 && p < 0.05) return "< 0,1 %"; return F(p, p >= 10 ? 1 : 1) + " %"; }
function bench(ctx, W, y, H){
  var g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, "#56606d"); g.addColorStop(0.08, "#3a424d"); g.addColorStop(1, "#272d35");
  ctx.fillStyle = g; ctx.fillRect(0, y, W, Math.max(0, H - y));
  ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(0, y, W, 2);
}
function labWall(ctx, W, H, c0, c1){
  var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0 || "#eef3f8"); g.addColorStop(1, c1 || "#dde5ee"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.65)"; ctx.lineWidth = 1;
  for (var y = 22; y < H; y += 26){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  for (var r = 0, yy = 0; yy < H; yy += 26, r++){ for (var x = (r % 2) * 20; x < W; x += 40){ ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x, yy + 26); ctx.stroke(); } }
  ctx.restore();
}
function loupe(ctx, box, from, col){
  ctx.save();
  ctx.fillStyle = rgba(col || "#3b6ec2", 0.07);
  ctx.beginPath(); ctx.moveTo(from[0], from[1]); ctx.lineTo(box.x, box.y + 14); ctx.lineTo(box.x, box.y + box.h - 14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(col || "#3b6ec2", 0.35); ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(from[0], from[1]); ctx.lineTo(box.x, box.y + 14); ctx.moveTo(from[0], from[1]); ctx.lineTo(box.x, box.y + box.h - 14); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(from[0], from[1], 6, 0, 7); ctx.strokeStyle = rgba(col || "#3b6ec2", 0.8); ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
}
function loupeFrame(ctx, box){
  ctx.save(); ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 3;
  rr(ctx, box.x, box.y, box.w, box.h, 18); ctx.fillStyle = "#fff"; ctx.fill();
  ctx.shadowColor = "transparent"; ctx.strokeStyle = "rgba(120,140,165,.55)"; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();
}
function clipBox(ctx, box){ ctx.save(); rr(ctx, box.x, box.y, box.w, box.h, 18); ctx.clip(); }
function wrapLines(ctx, s, maxW){
  var words = String(s).split(" "), lines = [], cur = "";
  words.forEach(function(w){ var t = cur ? cur + " " + w : w; if (ctx.measureText(t).width > maxW && cur){ lines.push(cur); cur = w; } else cur = t; });
  if (cur) lines.push(cur); return lines;
}
/* bandeau en bas de scène : titre + sous-titre (deux lignes au plus, la police se réduit si nécessaire) */
function bannerBox(ctx, W, by, bh, title, sub2, col, ph){
  ctx.save(); ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.strokeStyle = "#d9e0ea"; rr(ctx, 8, by, W - 16, bh, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col || "#2a6fdb"; ctx.fillRect(8, by + 10, 4, Math.max(0, bh - 20)); ctx.restore();
  var tz = fitSize(ctx, title, W - 40, ph ? 14 : 16, 800);
  var z = ph ? 11.5 : 12.5, lines;
  for (;;){ ctx.save(); ctx.font = "700 " + z + "px " + FONT; lines = wrapLines(ctx, sub2 || "", W - 40); ctx.restore(); if (lines.length <= (ph ? 3 : 2) || z <= 9.5) break; z -= 0.5; }
  lines = lines.slice(0, ph ? 3 : 2);
  var th = tz + 3, tot = th + 3 + lines.length * (z + 3), y0 = by + (bh - tot) / 2;
  label(ctx, title, W / 2, y0 + th / 2, {size:tz, weight:800, col:"#13233a"});
  lines.forEach(function(L, i){ label(ctx, L, W / 2, y0 + th + 3 + (z + 3) * (i + 0.5), {size:z, weight:700, col:"#5f6b7a"}); });
}
/* hasard reproductible */
function hrand(i, seed){ var x = Math.sin(i * 127.1 + (seed || 0) * 311.7) * 43758.5453; return x - Math.floor(x); }
function floorShadow(ctx, x, y, rx, ry, a){
  if (!(rx > 0) || !(ry > 0)) return;
  ctx.save(); var g = ctx.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, "rgba(15,27,45," + (a || 0.16) + ")"); g.addColorStop(1, "rgba(15,27,45,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); ctx.restore();
}
/* main gantée (nitrile) : centre (x, y), orientation ang, taille s */
function glove(ctx, x, y, ang, s, flip){
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); if (flip) ctx.scale(-1, 1);
  var g = ctx.createLinearGradient(-14 * s, -10 * s, 14 * s, 12 * s); g.addColorStop(0, "#9db5f0"); g.addColorStop(0.5, "#6f8fe0"); g.addColorStop(1, "#4565b8");
  ctx.fillStyle = g; ctx.strokeStyle = "rgba(40,60,120,.55)"; ctx.lineWidth = 1;
  for (var f = 0; f < 4; f++){ rr(ctx, -12 * s + f * 6.2 * s, -16 * s - (f === 1 || f === 2 ? 3 * s : 0), 5.6 * s, 16 * s, 2.8 * s); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(-1 * s, 4 * s, 14 * s, 11 * s, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(13 * s, 4 * s, 4 * s, 9 * s, -0.6, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#4565b8"; rr(ctx, -12 * s, 12 * s, 22 * s, 14 * s, 4 * s); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.3)"; ctx.beginPath(); ctx.ellipse(-5 * s, 0, 6 * s, 3 * s, -0.4, 0, 7); ctx.fill();
  ctx.restore();
}

/* ====================================================================== */
/* 1. Extraction acido-basique dans l'ampoule à décanter                   */
/* ====================================================================== */
var EX_AM = {
  benzyl:{n:"benzylamine", pKa:9.34, B:"C₆H₅CH₂–NH₂", BH:"C₆H₅CH₂–NH₃⁺", lab:"Benzylamine (pKa 9,3)"},
  anil:{n:"aniline", pKa:4.60, B:"C₆H₅–NH₂", BH:"C₆H₅–NH₃⁺", lab:"Aniline (pKa 4,6)"},
  tea:{n:"triéthylamine", pKa:10.75, B:"(C₂H₅)₃N", BH:"(C₂H₅)₃NH⁺", lab:"Triéthylamine (pKa 10,8)"}
};
var EX_N = 12, EX_NN = 8, EX_KN = 2000;   /* particules d'amine, de naphtalène ; partage du naphtalène éther/eau */
function exModel(pKa, KD, pH){
  var aBH = 1 / (1 + Math.pow(10, pH - pKa)), D = KD * (1 - aBH), fAq = 1 / (1 + D);
  return {aBH:aBH, D:D, fAq:fAq, fOrg:1 - fAq};
}
/* profil de l'ampoule (demi-largeur w à la profondeur y, depuis le haut du col) */
function exHalfW(y, G){
  var n0 = 0.07 * G.Lb, m = 0.40 * G.Lb;
  if (y <= n0) return G.rn;
  if (y <= m) return G.rn + (G.wm - G.rn) * Math.pow(Math.sin(PI / 2 * (y - n0) / (m - n0)), 0.8);
  if (y <= G.Lb) return G.rs + (G.wm - G.rs) * Math.pow(Math.cos(PI / 2 * (y - m) / (G.Lb - m)), 1.15);
  return G.rs;
}
/* table des volumes (comptés depuis le fond du corps de l'ampoule) */
function exVolTable(G){
  var N = 160, ys = [], cum = [], acc = 0;
  for (var i = 0; i <= N; i++){ var y = G.Lb * (1 - i / N); ys.push(y); if (i > 0){ var w = exHalfW(y + G.Lb / N / 2, G); acc += PI * w * w * G.Lb / N; } cum.push(acc); }
  G.ys = ys; G.cum = cum;
}
function exYofV(G, v){
  var c = G.cum, i = 1;
  if (v <= 0) return G.Lb;
  while (i < c.length - 1 && c[i] < v) i++;
  var t = (v - c[i - 1]) / Math.max(1e-9, c[i] - c[i - 1]);
  return lerp(G.ys[i - 1], G.ys[i], clamp(t, 0, 1));
}
function exVofY(G, y){ var i = clamp(Math.round((1 - y / G.Lb) * (G.cum.length - 1)), 0, G.cum.length - 1); return G.cum[i]; }
function amineIcon(ctx, x, y, s, prot, a, t, i){
  if (a < 0.03) return;
  var ang = 0.6 * Math.sin(t * 0.9 + i * 1.7) + i;
  var rx = Math.cos(ang) * 7 * s, ry = Math.sin(ang) * 7 * s;
  ctx.save(); ctx.globalAlpha = a;
  ctx.strokeStyle = "#7d8a9b"; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - rx, y - ry); ctx.stroke();
  ctx.restore();
  ball(ctx, x - rx, y - ry, 5.6 * s, "#4a5568", a);
  ball(ctx, x, y, 5 * s, "#2f5fd0", a);
  if (prot){ ball(ctx, x + Math.cos(ang + 2.2) * 6 * s, y + Math.sin(ang + 2.2) * 6 * s, 2.6 * s, "#e8edf3", a); badge(ctx, x + 5 * s, y - 6 * s, "+", "#c0392b", a, Math.max(4.5, 4 * s)); }
}
function naphIcon(ctx, x, y, s, a, t, i){
  if (a < 0.03) return;
  var ang = 0.4 * Math.sin(t * 0.7 + i * 2.1) + i * 0.8, r = 4.2 * s;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(ang);
  var g = ctx.createLinearGradient(-2 * r, -r, 2 * r, r); g.addColorStop(0, "#9aa5b4"); g.addColorStop(1, "#4a5568");
  ctx.fillStyle = g; ctx.strokeStyle = "#2c3a4e"; ctx.lineWidth = 1;
  [-0.866 * r, 0.866 * r].forEach(function(cx){ ctx.beginPath(); for (var q = 0; q < 6; q++){ var an = PI / 6 + q * PI / 3; ctx.lineTo(cx + r * Math.cos(an), r * Math.sin(an)); } ctx.closePath(); ctx.fill(); ctx.stroke(); });
  ctx.restore();
}
function ionIcon(ctx, x, y, r, col, sign, a){ if (a < 0.03) return; ball(ctx, x, y, r, col, a); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = "#fff"; ctx.font = "800 " + Math.round(r * 1.4) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(sign, x, y + 0.5); ctx.restore(); }
/* déroulement d'une étape : A = extraction par HCl, B = rebasification par NaOH (durées en s) */
var EX_T = {A:{add:[0.4, 2.0], shake:[2.0, 5.4], settle:[5.4, 8.0], drain:[8.2, 11.0], end:13}, B:{add:[0.8, 2.6], shake:[2.6, 6.0], settle:[6.0, 8.6], drain:[8.8, 11.6], end:13}};
SFA.sim({
  id:"org-extraction-acido-basique", ch:"L12", tag:"Amines",
  titre:"Extraction acido-basique dans l'ampoule à décanter",
  resume:"Une amine et un composé neutre dissous dans l'éther : on ajoute HCl, on agite, l'amine protonée passe dans l'eau. On sépare, on rebasifie avec NaOH et l'amine revient dans l'éther.",
  but:"Regarde l'ampoule : l'éther (moins dense) est en haut, l'eau en bas. (1) On ajoute HCl et on agite : l'amine, devenue l'ion R–NH₃⁺, passe dans l'eau, le naphtalène reste dans l'éther. (2) On récupère la phase aqueuse, on ajoute NaOH et de l'éther neuf : l'amine redevient neutre et repasse dans l'éther. Attrape l'ampoule et secoue-la toi-même, change l'amine, les deux pH et le coefficient de partage, ou glisse les points du graphique.",
  aRetenir:"Une amine (pKa de R–NH₃⁺ vers 9 à 11 pour une alkylamine, 4,6 pour l'aniline) est protonée en milieu acide : l'ion R–NH₃⁺ est très soluble dans l'eau et insoluble dans l'éther. Seule la forme neutre R–NH₂ se partage entre les phases, avec K_D = [R–NH₂]éther / [R–NH₂]eau. Le rapport de distribution global vaut D = K_D · 1 / (1 + 10^(pKa − pH)) : à pH ≤ pKa − 2, D est presque nul (l'amine reste dans l'eau) ; à pH ≥ pKa + 2, D ≈ K_D (elle repasse dans l'éther). Fraction dans l'eau (volumes égaux) : 1 / (1 + D). Un composé neutre (naphtalène) ne change pas de forme et reste dans l'éther : c'est ainsi qu'on sépare une amine d'un composé neutre, ou qu'on extrait un alcaloïde d'une plante.",
  piege:"La moitié de l'amine passe dans l'eau quand D = 1, donc à pH = pKa − log(K_D − 1), pas à pH = pKa : avec K_D = 10, il faut descendre sous le pKa. L'aniline (pKa 4,6) n'est presque pas extraite à pH 5 : il faut un acide fort (pH 1). Et une seule extraction n'est jamais totale : avec D = 10 et des volumes égaux, 91 % seulement de l'amine repasse dans l'éther ; on recommence avec de l'éther neuf. Pense aussi à dégazer l'ampoule pendant qu'on agite (l'éther est très volatil).",
  build:function(k, S){
    var c = respCanvas(k, 0.92, 1.45), g = k.canvas(170);
    var st = {T:0, play:true, grab:null, man:0, tilt:0};
    var aS = k.select("Amine à extraire", Object.keys(EX_AM).map(function(q){ return [q, EX_AM[q].lab]; }), "benzyl");
    var stepS = k.seg("Étape", [["A", "1 · HCl : l'amine passe dans l'eau"], ["B", "2 · NaOH : elle revient dans l'éther"]], "A", function(v){ st.T = v === "A" ? 0 : EX_T.A.end; st.play = true; });
    var pAS = k.slider("pH après l'ajout d'acide (HCl)", 0, 7, 0.1, 1, "");
    var pBS = k.slider("pH après l'ajout de base (NaOH)", 7, 14, 0.1, 13, "");
    var kS = k.slider("Coefficient de partage K_D de l'amine neutre (éther/eau)", 1, 100, 1, 10, "");
    k.button("Recommencer", function(){ st.T = 0; st.play = true; stepS.set("A"); }, true);
    var pB = k.button("Pause", function(){ st.play = !st.play; pB.textContent = st.play ? "Pause" : "Lecture"; });
    var ro = k.readouts(["pH de la phase aqueuse", "Amine protonée (BH⁺)", "Rapport de distribution D", "Amine dans l'eau · dans l'éther", "Amine récupérée à la fin"]);
    var nt = k.note("", "ok");
    var geo = null;
    function cur(){
      var am = EX_AM[aS.value], KD = kS.value, A = exModel(am.pKa, KD, pAS.value), B = exModel(am.pKa, KD, pBS.value);
      var nA = Math.round(EX_N * A.fAq), nBw = Math.round(nA * B.fAq);
      return {am:am, KD:KD, A:A, B:B, nA:nA, nBw:nBw};
    }
    /* saisir l'ampoule pour l'agiter soi-même */
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    c.pointer(function(type, p){
      if (type === "down" && geo){
        var G = geo;
        if (Math.abs(p.x - G.fx) < G.wm + 16 && p.y > G.fy0 - 30 && p.y < G.fy0 + G.Lb + 10){ st.grab = {x0:p.x, lx:p.x}; st.man = 0; c.cv.style.cursor = "grabbing"; }
      }
      if (type === "drag" && st.grab){ st.man = Math.min(1, st.man + Math.abs(p.x - st.grab.lx) / 260); st.grab.lx = p.x; st.tilt = clamp((p.x - st.grab.x0) / 140, -0.55, 0.55); }
      if (type === "up" && st.grab){
        var stg = st.T < EX_T.A.end ? "A" : "B", T0 = stg === "A" ? 0 : EX_T.A.end, u = st.T - T0, E = EX_T[stg];
        if (st.man > 0.25 && u < E.drain[0]) st.T = T0 + E.settle[0];
        st.grab = null; st.tilt = 0; st.man = 0; c.cv.style.cursor = "grab";
      }
    });
    /* sur le graphique : faire glisser le point d'un des deux pH */
    var gax = null, gdrag = null;
    g.cv.style.touchAction = "none"; g.cv.style.cursor = "ew-resize";
    g.pointer(function(type, p){
      if (!gax) return;
      if (type === "down"){ var xa = gax.X(pAS.value), xb = gax.X(pBS.value); gdrag = Math.abs(p.x - xa) < Math.abs(p.x - xb) ? "A" : "B"; }
      if ((type === "down" || type === "drag") && gdrag){ var v = Math.round(clamp(gax.iX(p.x), 0, 14) * 10) / 10; if (gdrag === "A") pAS.set(Math.min(7, v)); else pBS.set(Math.max(7, v)); k.redraw(); }
      if (type === "up") gdrag = null;
    });
    var lp = k.loop(function(dt){ if (st.play && !st.grab){ st.T += dt; if (st.T >= EX_T.A.end + EX_T.B.end) st.T = 0; } st.clock = (st.clock || 0) + dt; k.redraw(); });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, t = st.clock || 0, m = cur();
      var stg = st.T < EX_T.A.end ? "A" : "B", u = st.T - (stg === "A" ? 0 : EX_T.A.end), E = EX_T[stg];
      if (stepS.value !== stg) stepS.set(stg);
      var mod = stg === "A" ? m.A : m.B, pHnow = stg === "A" ? pAS.value : pBS.value;
      /* décor */
      labWall(ctx, W, H, "#eef3f8", "#dde5ee");
      var banH = ph ? 92 : 66, benchY = H - banH - 16;
      bench(ctx, W, benchY, H);
      var erH = Math.max(50, Math.min(100, H * (ph ? 0.17 : 0.19))), tip = benchY - erH + 10, fy0 = ph ? 50 : 52;
      var total = Math.max(120, tip - fy0), G = {fx:W * (ph ? 0.26 : 0.30), fy0:fy0, Lb:total * 0.72, stem:total * 0.28};
      G.wm = Math.max(30, Math.min(G.Lb * 0.42, W * (ph ? 0.2 : 0.17))); G.rn = Math.max(7, G.wm * 0.12); G.rs = 4;
      exVolTable(G); geo = G;
      var yTop = 0.17 * G.Lb, Vtot = exVofY(G, yTop), Vaq0 = Vtot / 2, Vor = Vtot / 2;
      /* avancement des phases */
      var add = seg01(u, E.add[0], E.add[1]), shake = u >= E.shake[0] && u < E.shake[1], mixIn = seg01(u, E.shake[0], E.shake[0] + 1.2), settle = ease(seg01(u, E.settle[0], E.settle[1])), drain = ease(seg01(u, E.drain[0], E.drain[1]));
      var mix = u < E.settle[0] ? mixIn : 1 - settle;
      if (st.grab) mix = Math.max(mix, st.man);
      var q = 1 - drain, tilt = st.grab ? st.tilt : (shake ? 0.32 * Math.sin((u - E.shake[0]) * 5.2) * mixIn : 0), lift = st.grab || shake ? -14 * (st.grab ? 1 : mixIn) : 0;
      var fade = stg === "B" ? seg01(u, 0, 0.6) : 1;
      /* support : socle, tige, anneau */
      var rodX = G.fx - G.wm - (ph ? 14 : 22), ringY = fy0 + 0.33 * G.Lb;
      ctx.save(); var gr = ctx.createLinearGradient(rodX - 4, 0, rodX + 4, 0); gr.addColorStop(0, "#6b7480"); gr.addColorStop(0.45, "#e4e8ee"); gr.addColorStop(1, "#5d6671");
      ctx.fillStyle = gr; ctx.fillRect(rodX - 4, 10, 8, benchY - 10);
      var gbs = ctx.createLinearGradient(0, benchY - 12, 0, benchY); gbs.addColorStop(0, "#5a6370"); gbs.addColorStop(1, "#2b3038");
      ctx.fillStyle = gbs; rr(ctx, rodX - 24, benchY - 12, G.wm * 1.6 + 40, 12, 3); ctx.fill(); ctx.restore();
      /* erlenmeyer */
      var ex = G.fx, ew = Math.min(G.wm * 1.3, ph ? 64 : 80), en = 12, eTop = benchY - erH, eBot = benchY - 2;
      floorShadow(ctx, ex, benchY + 2, ew * 1.1, 6, 0.25);
      function erlenPath(){ ctx.beginPath(); ctx.moveTo(ex - en, eTop); ctx.lineTo(ex - en, eTop + erH * 0.28); ctx.lineTo(ex - ew, eBot - 6); ctx.quadraticCurveTo(ex - ew, eBot, ex - ew + 6, eBot); ctx.lineTo(ex + ew - 6, eBot); ctx.quadraticCurveTo(ex + ew, eBot, ex + ew, eBot - 6); ctx.lineTo(ex + en, eTop + erH * 0.28); ctx.lineTo(ex + en, eTop); }
      var erlFill = drain * 0.55;
      ctx.save(); erlenPath(); ctx.closePath(); ctx.clip();
      if (erlFill > 0.005){ var ly = eBot - (eBot - eTop) * erlFill * 0.62; var gw = ctx.createLinearGradient(0, ly, 0, eBot); gw.addColorStop(0, "rgba(175,210,242,.75)"); gw.addColorStop(1, "rgba(140,185,232,.9)"); ctx.fillStyle = gw; ctx.fillRect(ex - ew, ly, 2 * ew, eBot - ly); }
      ctx.restore();
      /* particules dans l'erlenmeyer : celles qui ont quitté l'ampoule */
      var erlP = [];
      ctx.save(); erlenPath(); var gE = ctx.createLinearGradient(ex - ew, 0, ex + ew, 0); gE.addColorStop(0, "rgba(150,175,205,.35)"); gE.addColorStop(0.2, "rgba(255,255,255,.3)"); gE.addColorStop(0.8, "rgba(255,255,255,.05)"); gE.addColorStop(1, "rgba(150,175,205,.35)"); ctx.fillStyle = gE; ctx.fill();
      ctx.strokeStyle = "rgba(90,110,135,.8)"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
      /* l'ampoule (repère local : origine en haut du col, puis inclinaison autour du centre du corps) */
      var pivY = fy0 + 0.45 * G.Lb;
      function toWorld(x, y){ var dx = x, dy = y - 0.45 * G.Lb, cs = Math.cos(tilt), sn = Math.sin(tilt); return [G.fx + dx * cs - dy * sn, pivY + lift + dx * sn + dy * cs]; }
      function funnelPath(){
        ctx.beginPath(); var N = 40, i, y;
        for (i = 0; i <= N; i++){ y = G.Lb * i / N; ctx.lineTo(exHalfW(y, G), y); }
        for (i = N; i >= 0; i--){ y = G.Lb * i / N; ctx.lineTo(-exHalfW(y, G), y); }
        ctx.closePath();
      }
      /* positions des particules (repère local) */
      var yI = exYofV(G, Vaq0 * q), yE = exYofV(G, Vaq0 * q + Vor);
      function posIn(v, h){ var y = exYofV(G, v), w = exHalfW(y, G); return [(2 * h - 1) * 0.72 * w, y]; }
      function layered(phase, i, seed){
        if (phase === "org") return posIn(Vaq0 * q + (0.1 + 0.8 * hrand(i, seed)) * Vor, hrand(i, seed + 1));
        var v = 0.08 + 0.84 * hrand(i, seed + 2);
        if (v < 1 - q) return null;   /* déjà écoulée */
        return posIn((v - (1 - q)) * Vaq0, hrand(i, seed + 3));
      }
      function mixedP(i, seed){ var v = (0.06 + 0.88 * hrand(i, seed + 4)) * Vtot, p = posIn(v, (hrand(i, seed + 5) + 0.06 * Math.sin(t * 3 + i)) % 1); return p; }
      var parts = [];
      for (var i = 0; i < EX_N; i++){
        var before, after, alive = true;
        if (stg === "A"){ before = "org"; after = i < m.nA ? "aq" : "org"; }
        else { alive = i < m.nA; before = "aq"; after = i < m.nBw ? "aq" : "org"; }
        if (!alive) continue;
        var ph0 = u < E.settle[0] ? before : after, base = layered(ph0, i, 11), mx = mixedP(i, 11), pos;
        var gone = !base && ph0 === "aq";
        if (u < E.settle[0]){ base = base || mx; pos = [lerp(base[0], mx[0], mix), lerp(base[1], mx[1], mix)]; }
        else { var b0 = layered(before, i, 11) || mx; base = base || mx; pos = u < E.settle[1] ? [lerp(mx[0], base[0], settle), lerp(mx[1], base[1], settle)] : base; }
        /* forme acide ou basique : protonée seulement dans l'eau, selon αBH du milieu */
        var inAq = (u < E.settle[0] ? before : after) === "aq", aBH = (stg === "A" ? (u < E.add[1] ? 0 : m.A.aBH) : (u < E.add[0] ? m.A.aBH : m.B.aBH));
        if (mix > 0.5) inAq = hrand(i, 9) < 0.5;
        var prot = inAq && hrand(i, 21) < aBH;
        parts.push({kind:"am", i:i, p:pos, prot:prot, gone:gone, aq:inAq});
      }
      if (stg === "A") for (var j = 0; j < EX_NN; j++){ var bN = layered("org", j, 51), mN = mixedP(j, 51); var pp = u < E.settle[0] ? [lerp(bN[0], mN[0], mix), lerp(bN[1], mN[1], mix)] : [lerp(mN[0], bN[0], u < E.settle[1] ? settle : 1), lerp(mN[1], bN[1], u < E.settle[1] ? settle : 1)]; parts.push({kind:"na", i:j, p:pp}); }
      ctx.save();
      ctx.translate(G.fx, pivY + lift); ctx.rotate(tilt); ctx.translate(0, -0.45 * G.Lb);
      /* liquides */
      ctx.save(); funnelPath(); ctx.clip();
      var cE = "rgba(240,214,120,", cW = "rgba(120,176,232,";
      ctx.globalAlpha = fade;
      var gEt = ctx.createLinearGradient(-G.wm, 0, G.wm, 0); gEt.addColorStop(0, cE + ".85)"); gEt.addColorStop(0.5, cE + ".6)"); gEt.addColorStop(1, cE + ".9)");
      var gWa = ctx.createLinearGradient(-G.wm, 0, G.wm, 0); gWa.addColorStop(0, cW + ".9)"); gWa.addColorStop(0.5, cW + ".65)"); gWa.addColorStop(1, cW + ".95)");
      ctx.globalAlpha = fade * (1 - mix);
      ctx.fillStyle = gEt; ctx.fillRect(-G.wm - 2, yE, 2 * G.wm + 4, yI - yE);
      ctx.fillStyle = gWa; ctx.fillRect(-G.wm - 2, yI, 2 * G.wm + 4, G.Lb - yI + 2);
      if (mix > 0.01){
        ctx.globalAlpha = fade * mix; ctx.fillStyle = "rgba(214,224,226,.85)"; ctx.fillRect(-G.wm - 2, yTop, 2 * G.wm + 4, G.Lb - yTop + 2);
        for (var d = 0; d < 46; d++){ var dv = hrand(d, 77) * Vtot, dp = posIn(dv, (hrand(d, 78) + 0.05 * Math.sin(t * 4 + d)) % 1); ctx.fillStyle = d % 2 ? "rgba(250,240,200,.95)" : "rgba(190,220,248,.95)"; ctx.beginPath(); ctx.arc(dp[0], dp[1], 2 + 3 * hrand(d, 79), 0, 7); ctx.fill(); }
      }
      ctx.globalAlpha = fade * (1 - mix);
      /* interface (ménisque) */
      if (q > 0.02 && mix < 0.9){ var wI = exHalfW(yI, G); ctx.strokeStyle = "rgba(90,120,160,.55)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-wI, yI - 2); ctx.quadraticCurveTo(0, yI + 2, wI, yI - 2); ctx.stroke(); }
      ctx.globalAlpha = 1;
      /* gouttes de réactif qui tombent dans le col */
      if (add > 0 && add < 1){ for (var dq = 0; dq < 3; dq++){ var fy = (add * 4 + dq / 3) % 1; ctx.fillStyle = stg === "A" ? "rgba(214,57,47,.85)" : "rgba(122,90,200,.85)"; ctx.beginPath(); ctx.arc(0, -10 + fy * (yE + 10), 2.6, 0, 7); ctx.fill(); } }
      parts.forEach(function(P){ if (P.kind === "na") naphIcon(ctx, P.p[0], P.p[1], ph ? 0.85 : 1, fade, t, P.i); else if (!P.gone) amineIcon(ctx, P.p[0], P.p[1], ph ? 0.85 : 1, P.prot, fade, t, P.i); });
      ctx.restore();
      /* verre */
      funnelPath(); var gG = ctx.createLinearGradient(-G.wm, 0, G.wm, 0); gG.addColorStop(0, "rgba(150,175,205,.35)"); gG.addColorStop(0.15, "rgba(255,255,255,.38)"); gG.addColorStop(0.55, "rgba(255,255,255,.04)"); gG.addColorStop(0.9, "rgba(255,255,255,.22)"); gG.addColorStop(1, "rgba(150,175,205,.4)");
      ctx.fillStyle = gG; ctx.fill(); ctx.strokeStyle = "rgba(80,100,128,.85)"; ctx.lineWidth = 1.7; ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 2.5; ctx.beginPath(); for (var hy = 0.2; hy < 0.55; hy += 0.02){ var hw = exHalfW(hy * G.Lb, G) * 0.62; ctx.lineTo(-hw, hy * G.Lb); } ctx.stroke();
      /* tige et robinet */
      var gS = ctx.createLinearGradient(-G.rs, 0, G.rs, 0); gS.addColorStop(0, "rgba(150,175,205,.6)"); gS.addColorStop(0.5, "rgba(255,255,255,.7)"); gS.addColorStop(1, "rgba(150,175,205,.6)");
      ctx.fillStyle = gS; ctx.fillRect(-G.rs, G.Lb - 1, 2 * G.rs, G.stem); ctx.strokeStyle = "rgba(80,100,128,.8)"; ctx.lineWidth = 1.2; ctx.strokeRect(-G.rs, G.Lb - 1, 2 * G.rs, G.stem);
      var kY = G.Lb + G.stem * 0.28, open = u > E.drain[0] - 0.3 && u < E.drain[1] + 0.2;
      ctx.fillStyle = "#e9edf2"; rr(ctx, -13, kY - 7, 26, 14, 6); ctx.fill(); ctx.strokeStyle = "rgba(80,100,128,.8)"; ctx.stroke();
      ctx.fillStyle = "#2a6fdb"; if (open) rr(ctx, 9, kY - 15, 8, 30, 3); else rr(ctx, 9, kY - 4, 26, 8, 3); ctx.fill();
      if (drain > 0 && drain < 1 && q > 0.01){ ctx.fillStyle = "rgba(175,210,242,.9)"; ctx.fillRect(-G.rs + 1.5, kY + 7, 2 * G.rs - 3, G.stem * 0.72 - 7); }
      /* bouchon */
      if (!(add > 0 && add < 1)){ ctx.fillStyle = "#f2f4f7"; rr(ctx, -G.rn - 3, -16, 2 * G.rn + 6, 18, 4); ctx.fill(); ctx.strokeStyle = "rgba(80,100,128,.7)"; ctx.lineWidth = 1; ctx.stroke(); }
      /* mains qui agitent */
      if (st.grab || (shake && mixIn > 0.05)){ glove(ctx, 0, -12, -0.2, ph ? 0.7 : 0.85); glove(ctx, 0, kY + 4, 0.25, ph ? 0.7 : 0.85, true); }
      ctx.restore();
      /* jet sous la tige */
      var tipW = toWorld(0, G.Lb + G.stem);
      if (drain > 0 && drain < 1 && q > 0.01){ ctx.save(); ctx.strokeStyle = "rgba(150,195,238,.9)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(tipW[0], tipW[1]); ctx.lineTo(tipW[0] + Math.sin(t * 20) * 0.8, eBot - (eBot - eTop) * erlFill * 0.62); ctx.stroke(); ctx.restore(); }
      /* particules arrivées dans l'erlenmeyer */
      var nErl = 0;
      parts.forEach(function(P){ if (P.kind === "am" && P.gone){ var ey = eBot - 8 - hrand(P.i, 33) * (eBot - eTop) * erlFill * 0.45, exx = ex + (2 * hrand(P.i, 34) - 1) * ew * 0.55; amineIcon(ctx, exx, ey, ph ? 0.75 : 0.9, P.prot, 1, t, P.i); nErl++; } });
      /* anneau du support (devant l'ampoule) */
      ctx.save(); var rw = exHalfW(0.33 * G.Lb, G) + 4;
      ctx.strokeStyle = "#5d6671"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(rodX, ringY); ctx.lineTo(G.fx - rw, ringY); ctx.stroke();
      ctx.strokeStyle = "#8a939e"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(G.fx, ringY, rw, 5, 0, 0, PI); ctx.stroke(); ctx.restore();
      /* étiquettes des phases */
      if (mix < 0.4 && fade > 0.5 && !st.grab && !ph){
        var xL = G.fx + G.wm + 8, eyl = fy0 + (yE + yI) / 2, wyl = fy0 + (yI + G.Lb) / 2;
        if (q > 0.15){ label(ctx, "éther", xL, eyl, {size:ph ? 10.5 : 11.5, weight:800, col:"#8a6d12", align:"left", bg:"rgba(255,255,255,.85)"}); label(ctx, "eau", xL, Math.min(wyl, fy0 + G.Lb - 8), {size:ph ? 10.5 : 11.5, weight:800, col:"#2a5d9a", align:"left", bg:"rgba(255,255,255,.85)"}); }
        else label(ctx, "éther", xL, eyl, {size:ph ? 10.5 : 11.5, weight:800, col:"#8a6d12", align:"left", bg:"rgba(255,255,255,.85)"});
      }
      if (drain > 0.3 && !ph) label(ctx, "phase aqueuse", ex + ew + 6, eBot - 14, {size:10.5, weight:800, col:"#2a5d9a", align:"left", bg:"rgba(255,255,255,.85)"});
      /* flacon de réactif (HCl ou NaOH) au-dessus du col */
      if (add > 0 && add < 1){
        var bx = G.fx + 8, by = fy0 - 14;
        ctx.save(); ctx.translate(bx, by); ctx.rotate(-0.9);
        var gb = ctx.createLinearGradient(-10, 0, 10, 0); gb.addColorStop(0, "#c9d3de"); gb.addColorStop(0.5, "#ffffff"); gb.addColorStop(1, "#b7c3d1");
        ctx.fillStyle = gb; rr(ctx, -10, -36, 20, 32, 4); ctx.fill(); ctx.strokeStyle = "rgba(80,100,128,.7)"; ctx.stroke();
        ctx.fillStyle = stg === "A" ? "#d6392f" : "#7a5ac8"; ctx.fillRect(-10, -26, 20, 10);
        ctx.restore();
        label(ctx, stg === "A" ? "HCl" : "NaOH", bx + 30, Math.max(12, by - 30), {size:11, weight:800, col:stg === "A" ? "#b02e25" : "#5b3fa8", bg:"rgba(255,255,255,.9)"});
      }
      /* flacon : première phase éther (composé neutre), mise de côté pendant l'étape 2 */
      if (stg === "B" && !ph){
        var fx2 = G.fx + G.wm + 44, fb = benchY - 2, fr = 22;
        floorShadow(ctx, fx2, benchY + 2, 30, 5, 0.25);
        ctx.save(); ctx.beginPath(); ctx.arc(fx2, fb - fr, fr, 0, 7); ctx.fillStyle = "rgba(246,236,190,.85)"; ctx.fill(); ctx.strokeStyle = "rgba(80,100,128,.8)"; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.fillStyle = "rgba(220,230,240,.6)"; ctx.fillRect(fx2 - 6, fb - 2 * fr - 18, 12, 20); ctx.strokeRect(fx2 - 6, fb - 2 * fr - 18, 12, 20); ctx.restore();
        for (var nn = 0; nn < 4; nn++) naphIcon(ctx, fx2 - 10 + (nn % 2) * 18, fb - fr - 6 + Math.floor(nn / 2) * 12, 0.7, 1, t, nn);
        label(ctx, "éther 1", fx2, fb - 2 * fr - 30, {size:10.5, weight:800, col:"#8a6d12", bg:"rgba(255,255,255,.9)"});
      }
      /* loupe : l'interface vue à l'échelle des molécules */
      var box = ph ? {x:W * 0.53, y:10, w:W * 0.47 - 8, h:benchY - 24} : {x:W * 0.585, y:12, w:W * 0.415 - 12, h:benchY - 28};
      var fromW = toWorld(exHalfW(yI, G) * 0.4, yI);
      if (!st.grab && mix < 0.5 && q > 0.05) loupe(ctx, box, fromW, "#2a6fdb");
      loupeFrame(ctx, box); clipBox(ctx, box);
      var mid = box.y + box.h * 0.5, sc2 = clamp(Math.min(box.w, box.h) / 230, 0.9, 1.6);
      var gt = ctx.createLinearGradient(0, box.y, 0, mid); gt.addColorStop(0, "#fbf6dd"); gt.addColorStop(1, "#f3e7b0"); ctx.fillStyle = gt; ctx.fillRect(box.x, box.y, box.w, mid - box.y);
      var gbw = ctx.createLinearGradient(0, mid, 0, box.y + box.h); gbw.addColorStop(0, "#cfe3f7"); gbw.addColorStop(1, "#a9cbef"); ctx.fillStyle = gbw; ctx.fillRect(box.x, mid, box.w, box.y + box.h - mid);
      /* solvants en fond */
      ctx.save(); ctx.globalAlpha = 0.22;
      for (var sv = 0; sv < 26; sv++){
        var sx = box.x + hrand(sv, 61) * box.w, sy0 = hrand(sv, 62), top = sv % 2 === 0, sy = top ? box.y + 8 + sy0 * (mid - box.y - 16) : mid + 8 + sy0 * (box.y + box.h - mid - 16), an2 = hrand(sv, 63) * 6.28 + t * 0.2;
        ctx.save(); ctx.translate(sx + 3 * Math.sin(t * 0.5 + sv), sy); ctx.rotate(an2);
        if (top){ ctx.fillStyle = "#4a5568"; ctx.beginPath(); ctx.arc(-9, 2, 4, 0, 7); ctx.arc(9, 2, 4, 0, 7); ctx.fill(); ctx.fillStyle = "#d6392f"; ctx.beginPath(); ctx.arc(0, -2, 4.4, 0, 7); ctx.fill(); }
        else { ctx.fillStyle = "#d6392f"; ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill(); ctx.fillStyle = "#8f9bab"; ctx.beginPath(); ctx.arc(-5, 4, 3, 0, 7); ctx.arc(5, 4, 3, 0, 7); ctx.fill(); }
        ctx.restore();
      }
      ctx.restore();
      ctx.strokeStyle = "rgba(90,120,160,.6)"; ctx.lineWidth = 2; ctx.beginPath(); for (var xx = box.x; xx <= box.x + box.w; xx += 6) ctx.lineTo(xx, mid + 2 * Math.sin(xx * 0.06 + t * 1.5)); ctx.stroke();
      /* ions spectateurs */
      var aqI = stg === "A" ? (u > E.add[1] ? 4 : 0) : 4, nNa = stg === "B" && u > E.add[1] ? 5 : 0;
      for (var ci = 0; ci < aqI; ci++){ var cx3 = box.x + 14 + hrand(ci, 71) * (box.w - 28), cy3 = mid + 16 + hrand(ci, 72) * (box.y + box.h - mid - 32); ionIcon(ctx, cx3 + 4 * Math.sin(t + ci), cy3, 6.5 * sc2, "#2fa84f", "−", 1); }
      for (var ni = 0; ni < nNa; ni++){ var nx3 = box.x + 14 + hrand(ni, 73) * (box.w - 28), ny3 = mid + 16 + hrand(ni, 74) * (box.y + box.h - mid - 32); ionIcon(ctx, nx3 + 4 * Math.cos(t + ni), ny3, 5.5 * sc2, "#8a63d2", "+", 1); }
      /* amines et naphtalène (même répartition que dans l'ampoule) */
      var nAqL = 0, nOrgL = 0;
      parts.forEach(function(P){
        if (P.kind === "am" && P.gone) return;
        var aq = P.kind === "am" ? P.aq : false, ix = P.kind === "am" ? P.i : P.i + 40;
        var lx = box.x + 18 + hrand(ix, 81) * (box.w - 36) + 5 * Math.sin(t * 0.7 + ix), ly2 = aq ? mid + 18 + hrand(ix, 82) * (box.y + box.h - mid - 34) : box.y + 34 + hrand(ix, 83) * (mid - box.y - 50);
        if (mix > 0.05 && P.kind === "am") ly2 = lerp(ly2, mid + (hrand(ix, 84) - 0.5) * 40, mix * 0.6);
        if (P.kind === "na") naphIcon(ctx, lx, ly2, 1.7 * sc2, fade, t, P.i); else { amineIcon(ctx, lx, ly2, 1.55 * sc2, P.prot, fade, t, P.i); if (aq) nAqL++; else nOrgL++; }
      });
      ctx.restore();
      label(ctx, "éther (d = 0,71)", box.x + 10, box.y + 16, {size:ph ? 10.5 : 11.5, weight:800, col:"#8a6d12", align:"left", bg:"rgba(255,255,255,.85)"});
      label(ctx, "eau (d = 1,00)", box.x + 10, box.y + box.h - 16, {size:ph ? 10.5 : 11.5, weight:800, col:"#2a5d9a", align:"left", bg:"rgba(255,255,255,.85)"});
      /* légende de la loupe */
      if (!ph){
        var lgx = box.x + box.w - 12, lgy = box.y + 42;
        label(ctx, "R–NH₂ : bleu + gris", lgx, lgy, {size:10.5, weight:700, col:"#2c3a4e", align:"right", bg:"rgba(255,255,255,.85)"});
        label(ctx, "R–NH₃⁺ : avec H et +", lgx, lgy + 20, {size:10.5, weight:700, col:"#b02e25", align:"right", bg:"rgba(255,255,255,.85)"});
        label(ctx, (stg === "B" && u > E.add[1] ? "Na⁺ violet · " : "") + "Cl⁻ vert", lgx, box.y + box.h - 16, {size:10.5, weight:700, col:"#2a7a3e", align:"right", bg:"rgba(255,255,255,.85)"});
      }
      /* bandeau */
      var am = m.am, title, s2, col = stg === "A" ? "#c0392b" : "#6a4fc0";
      if (stg === "A"){
        title = am.B + " (éther) + H₃O⁺ → " + am.BH + " (eau) + H₂O";
        if (u < E.shake[0]) s2 = "1. L'amine et le naphtalène sont dissous dans l'éther, au-dessus de l'eau. On ajoute de l'acide chlorhydrique : pH " + F(pAS.value, 1) + ".";
        else if (u < E.settle[0]) s2 = "2. On bouche, on retourne et on agite (en dégazant) : les deux liquides se mélangent en fines gouttelettes, les molécules passent d'une phase à l'autre.";
        else if (u < E.drain[0]) s2 = m.A.fAq > 0.5 ? "3. Décantation : l'amine, protonée en ion " + am.BH + ", reste dans l'eau (" + pct(m.A.fAq) + "). Le naphtalène, neutre, reste dans l'éther." : "3. Décantation : à pH " + F(pAS.value, 1) + ", l'amine reste surtout neutre (D = " + num(m.A.D, 2) + ") : seulement " + pct(m.A.fAq) + " passe dans l'eau. Il faut un pH plus acide.";
        else if (u < E.drain[1]) s2 = "4. On ôte le bouchon et on ouvre le robinet : la phase aqueuse, en bas, s'écoule dans l'erlenmeyer.";
        else s2 = "Il reste dans l'ampoule l'éther avec le naphtalène" + (m.nA < EX_N ? " et l'amine non extraite" : "") + " ; l'erlenmeyer contient le sel " + am.BH + " Cl⁻ dissous dans l'eau.";
      } else {
        title = am.BH + " (eau) + HO⁻ → " + am.B + " (éther) + H₂O";
        if (u < E.shake[0]) s2 = "5. L'éther 1 (naphtalène) est mis de côté ; la phase aqueuse revient dans l'ampoule avec de l'éther neuf. On ajoute de la soude jusqu'à pH " + F(pBS.value, 1) + " : l'ion " + am.BH + " perd son H⁺.";
        else if (u < E.settle[0]) s2 = "6. On agite à nouveau : l'amine neutre, peu soluble dans l'eau, peut passer dans l'éther.";
        else if (u < E.drain[0]) s2 = "7. Décantation : " + pct(m.B.fOrg) + " de l'amine passe dans l'éther (D = " + num(m.B.D, 2) + ", volumes égaux)." + (m.B.fOrg < 0.5 ? " Le milieu n'est pas assez basique !" : " Les ions Na⁺ et Cl⁻ restent dans l'eau.");
        else if (u < E.drain[1]) s2 = "8. On évacue la phase aqueuse (Na⁺, Cl⁻, eau) par le robinet.";
        else s2 = "L'amine est dans l'éther : on sèche cette phase et on évapore l'éther (Éb 35 °C) pour récupérer l'amine. Au total : " + pct(m.A.fAq * m.B.fOrg) + ".";
      }
      bannerBox(ctx, W, H - banH - 6, banH, title, s2, col, ph);
      /* lectures */
      ro.set(0, F(pHnow, 1) + (stg === "A" ? " (HCl)" : " (NaOH)"));
      ro.set(1, pct(mod.aBH) + " dans l'eau");
      ro.set(2, num(mod.D, 2));
      ro.set(3, pct(mod.fAq) + " · " + pct(mod.fOrg));
      ro.set(4, pct(m.A.fAq * m.B.fOrg));
      var half = m.KD > 1 ? am.pKa - Math.log10(m.KD - 1) : null;
      nt.set("<b>" + am.n.charAt(0).toUpperCase() + am.n.slice(1) + "</b> : pKa(BH⁺) = " + F(am.pKa, 2) + ", K_D = " + F(m.KD, 0) + ". À pH " + F(pHnow, 1) + ", fraction protonée α = 1 / (1 + 10^(pH − pKa)) : " + pct(mod.aBH) + " ; D = K_D·(1 − α) : " + num(mod.D, 2) + " ; fraction dans l'eau 1 / (1 + D) : " + pct(mod.fAq) + "." + (half != null ? " La moitié de l'amine est dans l'eau à pH = pKa − log(K_D − 1) = " + F(half, 2) + "." : " Avec K_D = 1, l'amine neutre se partage à parts égales : elle n'est jamais extraite à plus de 50 %.") + " Le naphtalène (K_D ≈ " + EX_KN + ") reste dans l'éther (" + pct(1 / (1 + EX_KN)) + " dans l'eau). <i>Modèle : volumes égaux, une seule extraction, R–NH₃⁺ insoluble dans l'éther ; les particules sont symboliques (12 amines).</i>", mod.fAq > 0.5 === (stg === "A") ? "ok" : "warn");
      /* graphique : % d'amine dans l'eau selon le pH */
      g.clear();
      var gc = g.ctx, ax = plotFrame(g, {x0:0, x1:14, y0:0, y1:100, l:ph ? 40 : 46, r:12, t:18, b:28}); gax = ax;
      gc.save(); gc.font = "600 10.5px " + FONT; gc.fillStyle = "#5f6b7a"; gc.textAlign = "center"; gc.textBaseline = "top";
      for (var xv = 0; xv <= 12; xv += 2){ gc.strokeStyle = "#edf0f4"; gc.beginPath(); gc.moveTo(ax.X(xv), ax.T); gc.lineTo(ax.X(xv), ax.B); gc.stroke(); gc.fillText(String(xv), ax.X(xv), ax.B + 4); }
      gc.textAlign = "right"; gc.textBaseline = "middle";
      [0, 50, 100].forEach(function(yv){ gc.strokeStyle = "#edf0f4"; gc.beginPath(); gc.moveTo(ax.L, ax.Y(yv)); gc.lineTo(ax.R, ax.Y(yv)); gc.stroke(); gc.fillText(yv + " %", ax.L - 4, ax.Y(yv)); });
      gc.strokeStyle = "#8a95a3"; gc.lineWidth = 1.2; gc.beginPath(); gc.moveTo(ax.L, ax.T); gc.lineTo(ax.L, ax.B); gc.lineTo(ax.R, ax.B); gc.stroke();
      gc.setLineDash([4, 4]); gc.strokeStyle = "#8a95a3"; gc.beginPath(); gc.moveTo(ax.X(am.pKa), ax.T); gc.lineTo(ax.X(am.pKa), ax.B); gc.stroke(); gc.setLineDash([]);
      gc.lineWidth = 3; gc.strokeStyle = "#2a6fdb"; gc.beginPath();
      for (var px = 0; px <= 140; px++){ var pv = px / 10, fv = exModel(am.pKa, m.KD, pv).fAq * 100; if (px) gc.lineTo(ax.X(pv), ax.Y(fv)); else gc.moveTo(ax.X(pv), ax.Y(fv)); }
      gc.stroke(); gc.restore();
      S.draw.text(g, "pKa " + F(am.pKa, 1), ax.X(am.pKa) + 4, ax.T + 6, {size:10.5, color:"#5f6b7a", align:"left"});
      S.draw.text(g, "% de l'amine dans l'eau", ax.R, 9, {size:11, color:"#2a6fdb", align:"right"});
      S.draw.text(g, "pH", ax.X(14), ax.B + 11, {size:11, color:"#2c3a4e", align:"center"});
      [["A", pAS.value, m.A.fAq, "#c0392b", "HCl"], ["B", pBS.value, m.B.fAq, "#6a4fc0", "NaOH"]].forEach(function(M){
        var x = ax.X(M[1]), y = ax.Y(M[2] * 100), on = M[0] === stg;
        gc.save(); gc.strokeStyle = M[3]; gc.globalAlpha = on ? 1 : 0.5; gc.lineWidth = 1.2; gc.setLineDash([3, 3]); gc.beginPath(); gc.moveTo(x, ax.B); gc.lineTo(x, y); gc.stroke(); gc.restore();
        ball(gc, x, y, on ? 8 : 6, M[3]);
        S.draw.text(g, M[4], x + (M[0] === "A" ? 12 : -12), y + (y < ax.T + 20 ? 14 : -12), {size:10.5, color:M[3], align:M[0] === "A" ? "left" : "right"});
      });
    });
  }
});

/* ====================================================================== */
/* 2. L'échelle d'oxydation du carbone, du méthane au CO₂                  */
/* ====================================================================== */
/* atomes : 0 C, 1 H1, 2 H2, 3 H3, 4 H4, 5 O1, 6 O2 ; chaque barreau = positions (Å), opacités, liaisons [i, j, ordre] */
var OX = (function(){
  var X = [1, 0, 0], tet = tetra3(X, [0, 1, 0]), d1 = tet[0], d2 = tet[1], d3 = tet[2];
  function at(d, L){ return mul(nrm(d), L); }
  function dir(a){ return [Math.cos(a * DEG), Math.sin(a * DEG), 0]; }
  var C = [0, 0, 0], far = 3.2;
  /* méthanol */
  var O1m = at(X, 1.43), H4m = add(O1m, at([0.33, -0.944, 0], 0.96));
  /* acide méthanoïque : H de O2 du côté du C=O (conformère Z) */
  var O2a = at(dir(240), 1.34), u = nrm(sub(C, O2a)), cand = [rotAx(u, [0, 0, 1], 106 * DEG), rotAx(u, [0, 0, 1], -106 * DEG)], O1a = at(X, 1.20);
  var hd = len(sub(add(O2a, cand[0]), O1a)) < len(sub(add(O2a, cand[1]), O1a)) ? cand[0] : cand[1], H2a = add(O2a, mul(hd, 0.97));
  /* positions de « parking » des atomes absents (là où ils partent ou d'où ils arrivent) */
  var pO1 = at(X, 1.43 + far), pH4 = add(H4m, at([0.33, -0.944, 0.3], far)), pH3m = at(d3, 1.09 + far), pO2 = at(dir(240), 1.34 + far);
  var pH1 = at(dir(120), 1.09 + far), pH2a = add(H2a, mul(nrm(sub(H2a, O2a)), far));
  var R = [
    {f:"CH₄", n:"méthane", no:-4, dcH:-890, P:[C, at(d1, 1.09), at(d2, 1.09), at(d3, 1.09), at(X, 1.09), pO1, pO2], A:[1, 1, 1, 1, 1, 0, 0], B:[[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]},
    {f:"CH₃OH", n:"méthanol", no:-2, dcH:-726, P:[C, at(d1, 1.09), at(d2, 1.09), at(d3, 1.09), H4m, O1m, pO2], A:[1, 1, 1, 1, 1, 1, 0], B:[[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 5, 1], [5, 4, 1]]},
    {f:"HCHO", n:"méthanal", no:0, dcH:-571, P:[C, at(dir(120), 1.10), at(dir(240), 1.10), pH3m, pH4, at(X, 1.21), pO2], A:[1, 1, 1, 0, 0, 1, 0], B:[[0, 1, 1], [0, 2, 1], [0, 5, 2]]},
    {f:"HCOOH", n:"acide méthanoïque", no:2, dcH:-255, P:[C, at(dir(120), 1.10), H2a, pH3m, pH4, O1a, O2a], A:[1, 1, 1, 0, 0, 1, 1], B:[[0, 1, 1], [0, 5, 2], [0, 6, 1], [6, 2, 1]]},
    {f:"CO₂", n:"dioxyde de carbone", no:4, dcH:0, P:[C, pH1, pH2a, pH3m, pH4, at(X, 1.16), at([-1, 0, 0], 1.16)], A:[1, 0, 0, 0, 0, 1, 1], B:[[0, 5, 2], [0, 6, 2]]}
  ];
  /* étapes : demi-équation (sens de l'oxydation), ce qui bouge, exemples de réactifs */
  var S = [
    {eq:"CH₄ + H₂O → CH₃OH + 2 H⁺ + 2 e⁻", mv:"un O s'insère dans une liaison C–H", ox:"Oxydant : la méthane monooxygénase des bactéries méthanotrophes insère un atome O venu de O₂.", red:"Réduction : enlever l'O est difficile au laboratoire ; les archées méthanogènes réduisent le carbone jusqu'à CH₄.", mvR:"l'O part, un H reprend sa place"},
    {eq:"CH₃OH → HCHO + 2 H⁺ + 2 e⁻", mv:"deux H partent (un du C, un du O)", ox:"Oxydant doux (PCC), ou l'alcool déshydrogénase avec NAD⁺ : alcool primaire → aldéhyde.", red:"Réducteur : NaBH₄ ou LiAlH₄ (un ion hydrure H⁻ puis un H⁺), ou H₂ sur catalyseur.", mvR:"deux H arrivent (un sur le C, un sur le O)"},
    {eq:"HCHO + H₂O → HCOOH + 2 H⁺ + 2 e⁻", mv:"un O s'insère dans la liaison C–H", ox:"Oxydant : K₂Cr₂O₇ ou KMnO₄ en milieu acide, réactif de Tollens : aldéhyde → acide carboxylique.", red:"Réduction d'un acide en aldéhyde : difficile à arrêter là, LiAlH₄ va jusqu'à l'alcool.", mvR:"l'O du groupe –OH part"},
    {eq:"HCOOH → CO₂ + 2 H⁺ + 2 e⁻", mv:"deux H partent (un du C, un du O)", ox:"Oxydant : KMnO₄, ou la formiate déshydrogénase avec NAD⁺ : le carbone atteint son degré maximal.", red:"Réducteur : électrolyse, ou la formiate déshydrogénase en sens inverse : CO₂ → acide méthanoïque.", mvR:"deux H arrivent"}
  ];
  return {R:R, S:S};
})();
function oxNo(n){ return (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n); }
/* liaisons du carbone : contribution au n.o. (H : −1 ; O : +1 par liaison) */
function oxCbonds(r){ return OX.R[r].B.filter(function(b){ return b[0] === 0; }).map(function(b){ var el = b[1] === 5 || b[1] === 6 ? "O" : "H"; return {j:b[1], o:b[2], el:el, v:el === "H" ? -b[2] : b[2]}; }); }
function oxMix(r0, r1, u){
  var A = OX.R[r0], B = OX.R[r1], P = A.P.map(function(p, i){ return lerp3(p, B.P[i], u); }), al = A.A.map(function(a, i){ return lerp(a, B.A[i], u); });
  var key = function(b){ return Math.min(b[0], b[1]) + "-" + Math.max(b[0], b[1]); }, mA = {}, mB = {}, bonds = [], seen = {};
  A.B.forEach(function(b){ mA[key(b)] = b; }); B.B.forEach(function(b){ mB[key(b)] = b; });
  Object.keys(mA).concat(Object.keys(mB)).forEach(function(k2){
    if (seen[k2]) return; seen[k2] = 1; var a = mA[k2], b = mB[k2], x = a || b;
    if (a && b) bonds.push({a:x[0], b:x[1], o:u < 0.5 ? a[2] : b[2], dash:a[2] !== b[2] && u > 0.04 && u < 0.96});
    else if (a) bonds.push({a:a[0], b:a[1], o:a[2], dash:u > 0.04, alpha:1 - ease(u * 1.6)});
    else bonds.push({a:b[0], b:b[1], o:b[2], dash:u < 0.96, alpha:ease(u * 1.6 - 0.6)});
  });
  return {P:P, A:al, bonds:bonds};
}
/* petit personnage « carbone » qui grimpe l'échelle */
function climber(ctx, x, y, s, t, moving, no){
  var sw = moving ? Math.sin(t * 9) : Math.sin(t * 1.6) * 0.25;
  ctx.save(); ctx.strokeStyle = "#2c3a4e"; ctx.lineWidth = 3 * s; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 5 * s, y - 14 * s); ctx.lineTo(x - 8 * s - 2 * s * sw, y); ctx.moveTo(x + 5 * s, y - 14 * s); ctx.lineTo(x + 8 * s + 2 * s * sw, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 11 * s, y - 26 * s); ctx.lineTo(x - 17 * s, y - 34 * s - 5 * s * sw); ctx.moveTo(x + 11 * s, y - 26 * s); ctx.lineTo(x + 17 * s, y - 34 * s + 5 * s * sw); ctx.stroke();
  ctx.restore();
  ball(ctx, x, y - 27 * s, 14 * s, "#4a5568");
  var hue = no < 0 ? "#2a6fdb" : no > 0 ? "#c0392b" : "#6b7685";
  ctx.save(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x - 5 * s, y - 30 * s, 3.4 * s, 0, 7); ctx.arc(x + 5 * s, y - 30 * s, 3.4 * s, 0, 7); ctx.fill();
  ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(x - 4.4 * s, y - 29.6 * s, 1.7 * s, 0, 7); ctx.arc(x + 5.6 * s, y - 29.6 * s, 1.7 * s, 0, 7); ctx.fill();
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.6 * s; ctx.beginPath(); ctx.arc(x, y - 24 * s, 4 * s, 0.15 * PI, 0.85 * PI); ctx.stroke();
  ctx.fillStyle = hue; ctx.font = "800 " + Math.round(10 * s) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("C", x, y - 18 * s);
  ctx.restore();
}
SFA.sim({
  id:"org-echelle-oxydation-carbone", ch:"c10", tag:"Oxydation et réduction",
  titre:"L'échelle d'oxydation du carbone, du méthane au CO₂",
  resume:"Cinq barreaux : CH₄ (−4), CH₃OH (−2), HCHO (0), HCOOH (+2), CO₂ (+4). Clique sur les liaisons du carbone pour compter son nombre d'oxydation, puis monte ou descend en choisissant un oxydant ou un réducteur : les H partent, les O arrivent.",
  but:"La molécule du barreau où se trouve le petit carbone tourne en 3D (glisse pour la tourner). Clique sur chaque liaison du carbone : une liaison C–H compte −1 (le carbone, plus électronégatif, garde le doublet), une liaison C–O compte +1 par trait (l'oxygène prend le doublet). Choisis ensuite un oxydant ou un réducteur et fais réagir, ou clique directement sur un barreau de l'échelle.",
  aRetenir:"Nombre d'oxydation d'un carbone : on attribue chaque doublet de liaison à l'atome le plus électronégatif. χ : O 3,44 > C 2,55 > H 2,20. Donc chaque C–H vaut −1, chaque liaison vers O vaut +1 (une double liaison C=O vaut +2), une liaison C–C vaut 0. Méthane −4, méthanol −2, méthanal 0, acide méthanoïque +2, CO₂ +4 : chaque barreau correspond à 2 électrons. En chimie organique, s'oxyder, c'est gagner des liaisons vers O (ou perdre des H) ; se réduire, c'est gagner des H. Plus le carbone est réduit, plus sa combustion libère d'énergie : c'est pourquoi les graisses (C surtout à −2) sont un meilleur carburant que les sucres (C vers 0).",
  piege:"Le n.o. n'est pas la charge réelle de l'atome : c'est une comptabilité. Une liaison C=O compte +2, pas +1. Et « perdre deux H » est bien une oxydation, même si aucun O n'arrive : le méthanol devient méthanal en perdant H⁺ + H⁻, soit 2 H⁺ + 2 e⁻. Dans une molécule plus grande, compte chaque carbone séparément : les liaisons C–C ne changent rien.",
  build:function(k, S){
    var c = respCanvas(k, 0.9, 1.5), st = {a:0.35, b:0.25, spin:true, r:0, from:0, to:0, u:1, q:[], t:0, rev:{}, demo:true, dT:0, flash:null};
    var rS = k.seg("Réactif", [["ox", "Oxydant ↑"], ["red", "Réducteur ↓"]], "ox");
    k.button("Faire réagir", function(){ stopDemo(); var last = st.q.length ? st.q[st.q.length - 1] : st.to; go(last + (rS.value === "ox" ? 1 : -1)); }, true);
    k.button("Compter toutes les liaisons", function(){ oxCbonds(st.to).forEach(function(b){ st.rev[b.j] = st.t; }); });
    k.button("Effacer le comptage", function(){ st.rev = {}; });
    var dT = k.toggle("Démonstration automatique (monte puis redescend)", true, function(v){ st.demo = v; st.dT = 0; });
    var spT = k.toggle("Rotation automatique de la molécule", true, function(v){ st.spin = v; });
    var ro = k.readouts(["Molécule", "n.o. du carbone", "Ton comptage", "Électrons perdus depuis CH₄", "Combustion ΔcH°"]);
    var nt = k.note("", "ok");
    var lay = null, prLast = null;
    function stopDemo(){ if (st.demo){ st.demo = false; dT.set(false); } }
    function go(r){
      r = clamp(r, 0, 4);
      var last = st.q.length ? st.q[st.q.length - 1] : st.to;
      if (r === last){ if (r === 0 || r === 4) st.flash = {t:st.t, msg:r === 4 ? "CO₂ : le carbone ne peut plus s'oxyder (+4, toutes ses liaisons vont vers O)" : "CH₄ : le carbone ne peut plus se réduire (−4, quatre liaisons C–H)"}; return; }
      var s = r > last ? 1 : -1; for (var x = last + s; s > 0 ? x <= r : x >= r; x += s) st.q.push(x);
    }
    dragView(c, st, function(type, p){
      if (type !== "down" || !lay) return false;
      /* barreau de l'échelle ? */
      for (var i = 0; i < 5; i++){ if (p.x > lay.lx0 - 30 && p.x < lay.lx1 + 6 && Math.abs(p.y - lay.ry[i]) < lay.gap * 0.42){ stopDemo(); go(i); return true; } }
      /* liaison du carbone ? */
      if (prLast && st.u >= 1){
        var best = null, bd = 16;
        oxCbonds(st.to).forEach(function(b){ var A = prLast[0], B = prLast[b.j], mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, d = Math.hypot(p.x - mx, p.y - my); if (d < bd){ bd = d; best = b; } });
        if (best){ stopDemo(); st.rev[best.j] = st.t; return true; }
      }
      return false;
    });
    st.onview = function(){ if (st.moved > 6){ st.spin = false; spT.set(false); } };
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.spin && !st.drag) st.a += dt * 0.45;
      if (st.u < 1){ st.u = Math.min(1, st.u + dt / 1.7); if (st.u >= 1){ st.from = st.to; } }
      else if (st.q.length){ st.from = st.to; st.to = st.q.shift(); st.u = 0; st.rev = {}; }
      if (st.demo && st.u >= 1 && !st.q.length){ st.dT += dt; if (st.dT > 2.6){ st.dT = 0; st.dir = st.dir || 1; if (st.to + st.dir > 4 || st.to + st.dir < 0) st.dir = -st.dir; go(st.to + st.dir); } }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, t = st.t, u = ease(st.u), r0 = st.from, r1 = st.to, cur = u < 0.5 ? r0 : r1;
      var Rc = OX.R[r1], moving = st.u < 1;
      /* décor : mur, sol, échelle appuyée */
      var gw = ctx.createLinearGradient(0, 0, 0, H); gw.addColorStop(0, "#f4f1ea"); gw.addColorStop(1, "#e4ddd0"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.strokeStyle = "rgba(190,175,150,.25)"; ctx.lineWidth = 1; for (var yb = 30; yb < H; yb += 30){ ctx.beginPath(); ctx.moveTo(0, yb); ctx.lineTo(W, yb); ctx.stroke(); } ctx.restore();
      var banH = ph ? 96 : 70, floorY = H - banH - 18;
      var gf = ctx.createLinearGradient(0, floorY, 0, H); gf.addColorStop(0, "#b48a5c"); gf.addColorStop(0.1, "#9a7247"); gf.addColorStop(1, "#6e5033"); ctx.fillStyle = gf; ctx.fillRect(0, floorY, W, H - floorY);
      ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(0, floorY, W, 2);
      var lx0 = W * (ph ? 0.12 : 0.11), lw = W * (ph ? 0.25 : 0.23), lx1 = lx0 + lw, top = ph ? 34 : 42, bot = floorY;
      var gap = (bot - 40 - (top + 24)) / 4, ry = []; for (var i = 0; i < 5; i++) ry.push(bot - 40 - i * gap);
      lay = {lx0:lx0, lx1:lx1, ry:ry, gap:gap};
      /* graduation n.o. sur le mur (bleu = réduit, rouge = oxydé) */
      var gs = ctx.createLinearGradient(0, ry[0], 0, ry[4]); gs.addColorStop(0, "#2a6fdb"); gs.addColorStop(0.5, "#8a95a3"); gs.addColorStop(1, "#c0392b");
      ctx.fillStyle = gs; rr(ctx, lx0 - (ph ? 26 : 34), ry[4] - 10, 6, ry[0] - ry[4] + 20, 3); ctx.fill();
      /* ombre et montants */
      floorShadow(ctx, (lx0 + lx1) / 2, floorY + 4, lw * 0.7, 6, 0.3);
      function rail(x0, x1){ var g = ctx.createLinearGradient(x0 - 6, 0, x0 + 6, 0); g.addColorStop(0, "#8a5a2b"); g.addColorStop(0.5, "#d9a66a"); g.addColorStop(1, "#7a4c22"); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0 - 6, bot); ctx.lineTo(x1 - 5, top); ctx.lineTo(x1 + 5, top); ctx.lineTo(x0 + 6, bot); ctx.closePath(); ctx.fill(); }
      var sk = lw * 0.05;
      rail(lx0, lx0 + sk); rail(lx1, lx1 - sk);
      for (i = 0; i < 5; i++){
        var y = ry[i], f = (bot - y) / (bot - top), xa = lx0 + sk * f, xb = lx1 - sk * f, R = OX.R[i], on = i === cur;
        var gr = ctx.createLinearGradient(0, y - 6, 0, y + 6); gr.addColorStop(0, "#e2b57c"); gr.addColorStop(0.5, "#b9834a"); gr.addColorStop(1, "#7d5228");
        ctx.fillStyle = gr; rr(ctx, xa - 2, y - 5, xb - xa + 4, 10, 4); ctx.fill();
        /* plaque du barreau */
        var pw = Math.min(lw * 0.62, ph ? 64 : 82), px = xa + 8, py = y - 32;
        ctx.save(); ctx.shadowColor = "rgba(0,0,0,.18)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; ctx.fillStyle = on ? "#ffffff" : "rgba(255,255,255,.82)"; rr(ctx, px, py, pw, 22, 6); ctx.fill(); ctx.restore();
        if (on){ ctx.strokeStyle = "#2a6fdb"; ctx.lineWidth = 2; rr(ctx, px, py, pw, 22, 6); ctx.stroke(); }
        label(ctx, R.f, px + pw / 2, py + 11, {size:fitSize(ctx, R.f, pw - 8, ph ? 12 : 13.5, 800), weight:800, col:"#13233a"});
        /* n.o. sur la graduation */
        var noc = R.no < 0 ? "#2a6fdb" : R.no > 0 ? "#c0392b" : "#5f6b7a", bx = lx0 - (ph ? 23 : 31);
        ctx.save(); ctx.fillStyle = "#fff"; ctx.strokeStyle = noc; ctx.lineWidth = on ? 2.6 : 1.6; ctx.beginPath(); ctx.arc(bx, y, ph ? 12 : 14, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
        label(ctx, (R.no > 0 ? "+" : R.no < 0 ? "−" : "") + Math.abs(R.no), bx, y, {size:ph ? 11 : 12.5, weight:800, col:noc});
      }
      label(ctx, "n.o.", lx0 - (ph ? 23 : 31), ry[4] - (ph ? 24 : 28), {size:ph ? 10 : 11, weight:800, col:"#5f6b7a"});
      if (!ph){ label(ctx, "oxydé", lx0 - 31, ry[4] - 46, {size:10.5, weight:800, col:"#c0392b"}); label(ctx, "réduit", lx0 - 31, ry[0] + 28, {size:10.5, weight:800, col:"#2a6fdb"}); }
      /* le grimpeur */
      var ys = lerp(ry[r0], ry[r1], u), fC = (bot - ys) / (bot - top), cx0 = lx1 - sk * fC - (ph ? 16 : 20);
      climber(ctx, cx0, ys - 5, ph ? 0.72 : 0.9, t, moving, OX.R[cur].no);
      /* molécule 3D */
      var mol = oxMix(r0, r1, u), mcx = W * (ph ? 0.69 : 0.67), avail = Math.min(W - lx1 - 16, floorY - 60), mcy = 40 + (floorY - 40) * 0.5;
      var V = {st:st, sc:Math.max(20, avail / 2 / (ph ? 1.85 : 2.2)), cx:mcx, cy:mcy};
      floorShadow(ctx, mcx, floorY - 8, avail * 0.4, 10, 0.18);
      var atoms = [], keyEl = ["C", "H", "H", "H", "H", "O", "O"];
      for (i = 0; i < 7; i++){
        var a = At(keyEl[i], mol.P[i], {alpha:mol.A[i]});
        if (moving){
          var leaving = OX.R[r0].A[i] > 0.5 && OX.R[r1].A[i] < 0.5, coming = OX.R[r0].A[i] < 0.5 && OX.R[r1].A[i] > 0.5;
          if (leaving || coming){ a.alpha = leaving ? 1 - ease(seg01(st.u, 0.45, 1)) : ease(seg01(st.u, 0, 0.5)); a.glow = a.el === "O" ? "rgba(214,57,47,.45)" : "rgba(255,200,40,.6)"; }
        }
        if (i === 0) a.lab = "C";
        atoms.push(a);
      }
      var bonds = mol.bonds.map(function(b){ var o = {a:b.a, b:b.b, o:b.o, dash:b.dash, alpha:b.alpha}; if (b.a === 0 && !moving && st.rev[b.b] != null) o.col = (b.b === 5 || b.b === 6) ? "#c0392b" : "#2a6fdb"; return o; });
      var pr = drawScene(c, V, atoms, bonds);
      prLast = pr;
      /* liaisons comptées : doublet attiré par l'atome le plus électronégatif + valeur */
      var cb = oxCbonds(r1), sum = 0, nrev = 0;
      if (!moving) cb.forEach(function(b){
        if (st.rev[b.j] == null) return;
        nrev++; sum += b.v;
        var A = pr[0], B = pr[b.j], age = clamp((t - st.rev[b.j]) / 0.5, 0, 1), toO = b.el === "O";
        var fx = toO ? 0.68 : 0.3, ex = lerp(A.x, B.x, lerp(0.5, fx, age)), ey = lerp(A.y, B.y, lerp(0.5, fx, age));
        var dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, ox = -dy / L * 5, oy = dx / L * 5;
        for (var e = 0; e < b.o; e++){ var sh = (e - (b.o - 1) / 2) * 12; var ex2 = ex + dx / L * sh, ey2 = ey + dy / L * sh; ball(ctx, ex2 + ox * 0.6, ey2 + oy * 0.6, 3.4, "#f2c230"); ball(ctx, ex2 - ox * 0.6, ey2 - oy * 0.6, 3.4, "#f2c230"); }
        var mx = lerp(A.x, B.x, 0.6) - oy * 2.6, my = lerp(A.y, B.y, 0.6) + ox * 2.6;
        badge(ctx, mx, my, (b.v > 0 ? "+" : "−") + Math.abs(b.v), toO ? "#c0392b" : "#2a6fdb", age, 11);
      });
      /* nom de la molécule en haut */
      var Rn = OX.R[cur];
      label(ctx, Rn.f + " · " + Rn.n, mcx, 18, {size:ph ? 13 : 15, weight:800, col:"#13233a", bg:"rgba(255,255,255,.88)"});
      if (!ph) label(ctx, "glisse pour tourner · clique sur une liaison du C", mcx, floorY - 22, {size:10.5, weight:700, col:"#7a6a55"});
      /* électrons qui partent (oxydation) ou arrivent (réduction) pendant le changement de barreau */
      if (moving){
        var upw = r1 > r0, k2 = Math.min(r0, r1), stp = OX.S[k2], ea = Math.sin(PI * st.u);
        for (var e2 = 0; e2 < 2; e2++){
          var ph2 = upw ? st.u : 1 - st.u, ex3 = lerp(mcx, mcx + (e2 ? 90 : 70) * (ph ? 0.7 : 1), ph2), ey3 = lerp(mcy, mcy - 110 * (ph ? 0.7 : 1) + e2 * 18, ph2);
          ball(ctx, ex3, ey3, 6, "#f2c230", ea); label(ctx, "e⁻", ex3, ey3 - 13, {size:11, weight:800, col:"#8a6d12", alpha:ea});
        }
        if (ph){ label(ctx, upw ? "oxydation :" : "réduction :", Math.min(mcx, W - 110), 38, {size:10.5, weight:800, col:upw ? "#c0392b" : "#2a6fdb", bg:"rgba(255,255,255,.9)", alpha:ea}); } label(ctx, ph ? (upw ? stp.mv : stp.mvR) : (upw ? "oxydation : " + stp.mv : "réduction : " + stp.mvR), ph ? Math.min(mcx, W - 110) : mcx, ph ? 54 : 44, {size:ph ? 10.5 : 12, weight:800, col:upw ? "#c0392b" : "#2a6fdb", bg:"rgba(255,255,255,.9)", alpha:ea});
      }
      /* bandeau */
      var title, s2, colB;
      if (st.flash && t - st.flash.t < 2.5){ title = OX.R[r1].f + " : bout de l'échelle"; s2 = st.flash.msg; colB = "#8a95a3"; }
      else if (moving || r0 !== r1 || st.lastStep != null){
        var lo = moving ? Math.min(r0, r1) : st.lastStep, upw2 = moving ? r1 > r0 : st.lastUp;
        if (moving){ st.lastStep = lo; st.lastUp = upw2; }
        var SS = OX.S[lo];
        title = upw2 ? SS.eq : SS.eq.split(" → ").reverse().join(" → ").replace(/^(.*) \+ 2 H⁺ \+ 2 e⁻ → (.*)$/, "$1 + 2 H⁺ + 2 e⁻ → $2");
        if (!upw2){ var parts = SS.eq.split(" → "), L1 = parts[0], R1 = parts[1].replace(" + 2 H⁺ + 2 e⁻", ""); title = R1 + " + 2 H⁺ + 2 e⁻ → " + L1; }
        s2 = (upw2 ? SS.ox : SS.red) + " Le carbone passe de " + oxNo(OX.R[upw2 ? lo : lo + 1].no) + " à " + oxNo(OX.R[upw2 ? lo + 1 : lo].no) + " : " + (upw2 ? "il perd" : "il gagne") + " 2 électrons.";
        colB = upw2 ? "#c0392b" : "#2a6fdb";
      } else { title = "Le carbone du méthane : n.o. −4, le plus réduit possible"; s2 = "Choisis un oxydant pour monter d'un barreau, ou clique sur les liaisons du carbone pour compter son nombre d'oxydation."; colB = "#2a6fdb"; }
      bannerBox(ctx, W, H - banH - 6, banH, title.replace(/−(\d)/g, "−$1"), s2.replace(/ (-)(\d)/g, " −$2"), colB, ph);
      /* lectures */
      var R2 = OX.R[r1];
      ro.set(0, R2.f + " (" + R2.n + ")");
      ro.set(1, (R2.no > 0 ? "+" : R2.no < 0 ? "−" : "") + Math.abs(R2.no));
      ro.set(2, nrev ? (sum > 0 ? "+" : sum < 0 ? "−" : "") + Math.abs(sum) + " (" + nrev + " liaison" + (nrev > 1 ? "s" : "") + " sur " + cb.length + ")" : "clique sur une liaison");
      ro.set(3, (R2.no + 4) + " e⁻");
      ro.set(4, R2.dcH ? F(R2.dcH, 0) + " kJ/mol" + (R2.f === "HCHO" ? " (gaz)" : "") : "0 (déjà brûlé)");
      var det = cb.map(function(b){ return (b.el === "H" ? "C–H" : b.o === 2 ? "C=O" : "C–O") + " : " + (b.v > 0 ? "+" : "−") + Math.abs(b.v); });
      var cnt = {}; det.forEach(function(d){ cnt[d] = (cnt[d] || 0) + 1; });
      var detS = Object.keys(cnt).map(function(d){ return (cnt[d] > 1 ? cnt[d] + " × (" + d + ")" : d); }).join(" ; ");
      nt.set("<b>" + R2.f + "</b> : " + detS + " → n.o. = " + (R2.no > 0 ? "+" : R2.no < 0 ? "−" : "") + Math.abs(R2.no) + ". χ : O 3,44 > C 2,55 > H 2,20, donc le doublet d'une liaison C–H va au carbone (−1) et celui d'une liaison C–O à l'oxygène (+1 par trait). " + (R2.no > -4 ? "De CH₄ à " + R2.f + ", le carbone a perdu " + (R2.no + 4) + " électrons. " : "C'est le carbone le plus réduit possible. ") + (R2.dcH ? "Combustion de 1 mol " + (/^[aeiouéh]/.test(R2.n) ? "d'" : "de ") + R2.n + " : ΔcH° = " + F(R2.dcH, 0) + " kJ (eau liquide" + (R2.f === "HCHO" ? " ; valeur du méthanal gazeux, son état standard à 25 °C" : "") + ")." : "CO₂ ne brûle plus : son carbone est au maximum."), nrev === cb.length && cb.length ? "ok" : "");
    });
  }
});

/* ====================================================================== */
/* 3. NAD⁺ emporte un hydrure : l'éthanol dans le foie                      */
/* ====================================================================== */
/* images clés : positions P, opacités A, liaisons B [i, j, ordre, style], charges bdg {i:"+"}, halos glw {i:1} */
function kfMix(A, B, u){
  var P = A.P.map(function(p, i){ return lerp3(p, B.P[i], u); });
  var al = A.A.map(function(a, i){ return lerp(a, B.A[i], u); });
  var key = function(b){ return Math.min(b[0], b[1]) + "-" + Math.max(b[0], b[1]); }, mA = {}, mB = {}, bonds = [], seen = {};
  A.B.forEach(function(b){ mA[key(b)] = b; }); B.B.forEach(function(b){ mB[key(b)] = b; });
  Object.keys(mA).concat(Object.keys(mB)).forEach(function(k2){
    if (seen[k2]) return; seen[k2] = 1; var a = mA[k2], b = mB[k2], x = a || b;
    var sty = function(z){ return z[3] === "co" ? {dash:true, col:"#8e7cc3", w:0.6} : {}; };
    if (a && b){ var o = {a:x[0], b:x[1], o:u < 0.5 ? a[2] : b[2]}, s1 = sty(u < 0.5 ? a : b); for (var q in s1) o[q] = s1[q]; if (a[2] !== b[2] && u > 0.04 && u < 0.96) o.dash = true; bonds.push(o); }
    else { var z = a || b, o2 = {a:z[0], b:z[1], o:z[2], alpha:a ? 1 - ease(u * 1.5) : ease(u * 1.5 - 0.5), dash:a ? u > 0.04 : u < 0.96}, s2 = sty(z); for (var q2 in s2) o2[q2] = s2[q2]; bonds.push(o2); }
  });
  var badges = {};
  [[A.bdg || {}, 1 - u], [B.bdg || {}, u]].forEach(function(L){ Object.keys(L[0]).forEach(function(i){ var s = L[0][i]; if (!badges[i]) badges[i] = {t:s, a:0}; if (badges[i].t === s) badges[i].a += L[1]; else if (L[1] > 0.5) badges[i] = {t:s, a:L[1]}; }); });
  var glow = {};
  [[A.glw || {}, 1 - u], [B.glw || {}, u]].forEach(function(L){ Object.keys(L[0]).forEach(function(i){ glow[i] = (glow[i] || 0) + L[1]; }); });
  return {P:P, A:al, bonds:bonds, badges:badges, glow:glow, arom:lerp(A.arom, B.arom, u)};
}
var NADG = (function(){
  var rr0 = 1.39, ring = [];
  function rdir(deg){ return [Math.cos(deg * DEG), 0, Math.sin(deg * DEG)]; }
  [180, 120, 60, 0, 300, 240].forEach(function(d){ ring.push(mul(rdir(d), rr0)); });   /* N1, C2, C3, C4, C5, C6 */
  var Y = [0, 1, 0], c4 = ring[3], r4 = rdir(0), h = 54.75 * DEG;
  var H4ox = add(c4, mul(r4, 1.08)), H4red = add(c4, mul(nrm(add(mul(r4, Math.cos(h)), mul(Y, -Math.sin(h)))), 1.09)), Hnew = add(c4, mul(nrm(add(mul(r4, Math.cos(h)), mul(Y, Math.sin(h)))), 1.09));
  var C7 = add(ring[2], mul(rdir(60), 1.49)), back = rdir(240), dO = rotAx(back, Y, -120 * DEG), dN = rotAx(back, Y, 120 * DEG);
  /* l'oxygène du carboxamide du côté de C2, le NH2 du côté de C4 */
  if (len(sub(add(C7, dO), ring[1])) > len(sub(add(C7, dN), ring[1]))){ var tmp = dO; dO = dN; dN = tmp; }
  var O7 = add(C7, mul(dO, 1.23)), N7 = add(C7, mul(dN, 1.34)), bN = nrm(sub(C7, N7));
  var H7a = add(N7, mul(rotAx(bN, Y, 120 * DEG), 1.01)), H7b = add(N7, mul(rotAx(bN, Y, -120 * DEG), 1.01));
  var base = [ring[0], ring[1], ring[2], ring[3], ring[4], ring[5], add(ring[1], mul(rdir(120), 1.08)), null, add(ring[4], mul(rdir(300), 1.08)), add(ring[5], mul(rdir(240), 1.08)), C7, O7, N7, H7a, H7b, add(ring[0], mul(rdir(180), 1.6))];
  function part(red){ var P = base.slice(); P[7] = red ? H4red : H4ox; return P; }
  var bOx = [[0, 1, 1.5], [1, 2, 1.5], [2, 3, 1.5], [3, 4, 1.5], [4, 5, 1.5], [5, 0, 1.5], [1, 6, 1], [3, 7, 1], [4, 8, 1], [5, 9, 1], [2, 10, 1], [10, 11, 2], [10, 12, 1], [12, 13, 1], [12, 14, 1], [0, 15, 1]];
  var bRed = [[0, 1, 1], [1, 2, 2], [2, 3, 1], [3, 4, 1], [4, 5, 2], [5, 0, 1]].concat(bOx.slice(6));
  return {part:part, bOx:bOx, bRed:bRed, Hnew:Hnew, ring:ring};
})();
function methylH(c, cPrev, ref){ return tetra3(nrm(sub(cPrev, c)), ref).map(function(d){ return add(c, mul(d, 1.09)); }); }
/* étape 1 (ADH) : 16 C1, 17 O, 18 H de O–H, 19 C2, 20-22 H du CH₃, 23 H du C1, 24 H transféré (hydrure), 25 Zn²⁺, 26 His */
function nadStage1(){
  var C1 = [2.0, 3.4, 0], U = [0, -1, 0], T = tetra3(U, [1, 0, 0]), dO = T[0], dC = T[1], dH = T[2];
  var His = [2.6, 5.7, -1.9], Zn = [5.3, 3.5, 0.6];
  function sub1(shift, ald, depro){
    var c1 = add(C1, shift), P = [];
    var fO = ald ? nrm([dO[0], 0, dO[2]]) : dO, fC = ald ? nrm([dC[0], 0, dC[2]]) : dC, fH = ald ? nrm([dH[0], 0, dH[2]]) : dH;
    var O = add(c1, mul(fO, ald ? 1.21 : 1.43)), C2 = add(c1, mul(fC, ald ? 1.50 : 1.53)), Hm = methylH(C2, c1, [0, 1, 0]);
    var HO = depro ? add(His, mul(nrm(sub(O, His)), 1.02)) : add(O, mul(nrm(sub(His, O)), 0.96));
    P[16] = c1; P[17] = O; P[18] = HO; P[19] = C2; P[20] = Hm[0]; P[21] = Hm[1]; P[22] = Hm[2]; P[23] = add(c1, mul(fH, ald ? 1.10 : 1.09));
    P[24] = add(c1, mul(U, 1.09)); P[25] = Zn; P[26] = His;
    return P;
  }
  function F(shift, ald, depro, red, zn, extra){
    var P = NADG.part(red), S1 = sub1(shift, ald, depro); for (var i = 16; i < 27; i++) P[i] = S1[i];
    if (red) P[24] = NADG.Hnew;
    var B = (red ? NADG.bRed : NADG.bOx).slice();
    B.push([16, 17, ald ? 2 : 1], [16, 19, 1], [19, 20, 1], [19, 21, 1], [19, 22, 1], [16, 23, 1]);
    B.push(red ? [3, 24, 1] : [16, 24, 1]);
    B.push(depro ? [26, 18, 1] : [17, 18, 1]);
    if (zn) B.push([17, 25, 1, "co"]);
    var A = []; for (i = 0; i < 27; i++) A[i] = 1;
    var bdg = {}; if (!red) bdg[0] = "+"; if (depro && !ald) bdg[17] = "−"; if (depro) bdg[26] = "+";
    var o = {P:P, A:A, B:B, bdg:bdg, glw:{}, arom:red ? 0 : 1}; if (extra) extra(o); return o;
  }
  var up = [0.6, 1.8, 0];
  return [
    F(up, false, false, false, false),
    F([0, 0, 0], false, false, false, true),
    F([0, 0, 0], false, true, false, true, function(o){ o.glw[24] = 1; }),
    F([0, 0, 0], true, true, true, true, function(o){ o.glw[24] = 1; }),
    F(up, true, true, true, false)
  ];
}
/* étape 2 (ALDH) : 16 C1, 17 O, 18 S (Cys), 19 C2, 20-22 H du CH₃, 23 O de l'eau, 24 H transféré, 25-26 inutilisés */
function nadStage2(){
  var C1 = [2.0, 3.4, 0], U = [0, -1, 0], sp2O = [0.866, 0.5, 0], sp2C = [-0.866, 0.5, 0];
  var T = tetra3(U, [0, 0, 1]), dS = T[0], tO = T[2], tC = T[1];
  if (tO[0] < 0){ var tmp = tO; tO = tC; tC = tmp; }
  function F(kind, red, extra){
    var P = NADG.part(red), c1 = kind === "free" || kind === "out" ? add(C1, [0.4, 1.6, 0]) : C1, dOx, dCx, Sx, Ow, Lo = 1.21, Lc = 1.50;
    if (kind === "ald" || kind === "free"){ dOx = sp2O; dCx = sp2C; Sx = add(C1, [0.2, 0.6, 3.4]); Ow = add(c1, [-0.4, 1.8, -3.0]); }
    else if (kind === "thio"){ dOx = tO; dCx = tC; Lo = 1.40; Lc = 1.53; Sx = add(c1, mul(dS, 1.82)); Ow = add(c1, [-0.4, 1.8, -3.0]); }
    else if (kind === "thioester"){ dOx = nrm([tO[0], 0, tO[2]]); dCx = nrm([tC[0], 0, tC[2]]); Sx = add(c1, mul(nrm([dS[0], 0, dS[2]]), 1.78)); Ow = add(c1, [-0.4, 1.8, -3.0]); }
    else { dOx = nrm([tO[0], 0, tO[2]]); dCx = nrm([tC[0], 0, tC[2]]); Lo = 1.26; Sx = add(C1, [-0.6, 0.4, 3.6]); Ow = add(c1, mul(nrm([dS[0], 0, dS[2]]), 1.26)); }
    P[16] = c1; P[17] = add(c1, mul(dOx, Lo)); P[18] = Sx; P[19] = add(c1, mul(dCx, Lc));
    var Hm = methylH(P[19], c1, [0, 1, 0]); P[20] = Hm[0]; P[21] = Hm[1]; P[22] = Hm[2];
    P[23] = Ow; P[24] = red ? NADG.Hnew : add(c1, mul(U, 1.10)); P[25] = [6, 6, 0]; P[26] = [6, 6, 0];
    var B = (red ? NADG.bRed : NADG.bOx).slice();
    B.push([16, 19, 1], [19, 20, 1], [19, 21, 1], [19, 22, 1]);
    B.push(red ? [3, 24, 1] : [16, 24, 1]);
    var A = []; for (var i = 0; i < 27; i++) A[i] = 1; A[25] = 0; A[26] = 0;
    var bdg = {}; if (!red) bdg[0] = "+";
    if (kind === "ald" || kind === "free"){ B.push([16, 17, 2]); A[23] = 0; }
    else if (kind === "thio"){ B.push([16, 17, 1], [16, 18, 1]); bdg[17] = "−"; A[23] = 0; }
    else if (kind === "thioester"){ B.push([16, 17, 2], [16, 18, 1]); A[23] = 0; }
    else { B.push([16, 17, 2], [16, 23, 1]); bdg[23] = "−"; }
    var o = {P:P, A:A, B:B, bdg:bdg, glw:{}, arom:red ? 0 : 1}; if (extra) extra(o); return o;
  }
  return [F("ald", false), F("thio", false, function(o){ o.glw[24] = 1; }), F("thioester", true, function(o){ o.glw[24] = 1; }), F("acetate", true), F("out", true)];
}
var NAD_K = {adh:nadStage1(), aldh:nadStage2()};
/* déroulement : [début, fin] de chaque transition entre images clés, flèches affichées avant, durée totale */
var NAD_T = {
  adh:{seg:[[0, 1.6], [2.2, 3.4], [5.4, 7.2], [8.8, 10.0]], arr:[[3.6, 5.4, 0]], end:11.8},
  aldh:{seg:[[1.2, 2.4], [4.6, 6.4], [7.6, 9.0], [10.0, 11.2]], arr:[[0.1, 1.2, 0], [2.8, 4.6, 1]], end:13}
};
var NAD_ARROWS = {
  adh:[[{a:17, b:[16, 17], bend:-22}, {a:[16, 24], b:3, bend:26}, {a:[2, 3], b:[1, 2], bend:-24}, {a:[0, 1], b:0, bend:22}]],
  aldh:[[{a:18, b:16, bend:22}, {a:[16, 17], b:17, bend:-22}], [{a:17, b:[16, 17], bend:-22}, {a:[16, 24], b:3, bend:26}, {a:[2, 3], b:[1, 2], bend:-24}, {a:[0, 1], b:0, bend:22}]]
};
function nadFrame(stage, t){
  var K = NAD_K[stage], T = NAD_T[stage], i;
  for (i = 0; i < T.seg.length; i++){
    var s = T.seg[i];
    if (t < s[0]) return {f:kfMix(K[i], K[i], 0), k:i, mov:false};
    if (t <= s[1]) return {f:kfMix(K[i], K[i + 1], ease((t - s[0]) / (s[1] - s[0]))), k:i, mov:true, u:(t - s[0]) / (s[1] - s[0])};
  }
  return {f:kfMix(K[K.length - 1], K[K.length - 1], 0), k:K.length - 1, mov:false};
}
var NAD_M = {EtOH:2 * 12.011 + 6 * 1.008 + 15.999, MeCHO:2 * 12.011 + 4 * 1.008 + 15.999};
/* <v8 org-nad-hydrure-3d> */
(function(){
var D = SFA.LX8;
/* refonte vague 11 (01/01/2027), style « maquette » qui se tourne : l'enzyme coupée en deux, son site actif, NAD⁺ à plat dans le fond et l'éthanol au-dessus ; les molécules restent en 3D et tournent avec la maquette ; dessous, l'escalier des nombres d'oxydation */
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
  S.P = function(p){ var r = tourne(p, K.a, K.b), z = 1 / (1 - r[2] * (K.per == null ? 0.022 : K.per)); return {x:K.cx + r[0] * K.sc * z, y:K.cy - r[1] * K.sc * z, z:r[2], k:z}; };
  S.add = function(z, f){ it.push([z, f]); };
  /* atome : o = {c couleur, r rayon en Å, al, t texte, halo couleur} ; renvoie sa position à l'écran */
  S.at = function(p, el, o){ o = o || {}; var q = S.P(p); q.r = (o.r || RAY[el]) * K.sc * q.k; if (o.al === 0) return q; S.add(q.z, function(){ if (o.halo){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.fillStyle = D.rad(ctx, q.x, q.y, q.r * 0.7, q.r * 1.75, [[0, D.rgba(o.halo, 0.55)], [1, D.rgba(o.halo, 0)]]); ctx.beginPath(); ctx.arc(q.x, q.y, q.r * 1.75, 0, 6.2832); ctx.fill(); ctx.restore(); } boule(ctx, q.x, q.y, q.r, o.c || S.co[el], o.al); if (o.t){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; D.T(ctx, o.t, q.x, q.y + 0.5, {s:D.clamp(q.r * 0.95, 12.2, 24), w:800, c:o.tc || "#ffffff"}); ctx.restore(); } }); return q; };
  /* liaison entre deux atomes : o = {n ordre, al, dash, c couleur, ra, rb rayons à dégager, lu lueur, dz} */
  S.li = function(a, b, o){ o = o || {}; if (o.al != null && o.al < 0.03) return; var p = S.P(a), q = S.P(b), L = len(sub(a, b)), fa = Math.min(0.48, (o.ra == null ? 0.38 : o.ra) / L), fb = Math.min(0.48, (o.rb == null ? 0.38 : o.rb) / L); S.add((p.z + q.z) / 2 - 0.05 + (o.dz || 0), function(){ var x0 = D.lerp(p.x, q.x, fa), y0 = D.lerp(p.y, q.y, fa), x1 = D.lerp(q.x, p.x, fb), y1 = D.lerp(q.y, p.y, fb), l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l, w = K.sc * 0.17 * (p.k + q.k) / 2 * (o.w || 1), n = o.n || 1, db = D.clamp(n - 1, 0, 1), of = w * 0.64 * db, col = o.c || S.co.l, ds = o.dash ? [Math.max(4, w * 0.9), Math.max(3, w * 0.6)] : null; if (l < 1) return;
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
var DS = 0.75, DN = -0.75, Q = D.Q, VERT = "#14a077", HYD = "#f08c1e", ELE = "#2b7de0", VIO = "#8a5fd6";
/* l'enzyme : acides aminés (billes) sur une coque ouverte vers toi, rangés en couronnes ; p = position en Å, n = teinte */
var COQ = (function(){ var L = [], cx = 1.1, cy = 3.0, cz = 0.5, R = 5.3, Ry = 5.0, i, j; for (i = 0; i <= 5; i++){ var la = -PI / 2 + i * 0.44, rr = Math.cos(la), n = Math.max(1, Math.round(2 * PI * rr * R / 2.35)); if (la > 0.85) break; for (j = 0; j < n; j++){ var az = j / n * 2 * PI + i * 0.5, dx = Math.cos(az), dz = Math.sin(az), dos = -(dx + dz) * 0.7071, g = hz(i * 31 + j * 7); if (la > -0.95 && dos < 0.05 + 0.10 * Math.sin(i * 2.1) + 0.22 * Math.max(0, la)) continue; L.push({a:cx + (R + 0.25 * g) * rr * dx, b:cz + (R + 0.25 * g) * rr * dz, c:cy + Ry * Math.sin(la), r:1.38 + 0.16 * g, n:Math.floor(hz(i * 13 + j * 3) * 3)}); } } return L; function hz(k){ var x = Math.sin(k * 12.9898) * 43758.5453; return x - Math.floor(x); } })();
SFA.sim({
  id:"org-nad-hydrure-3d", ch:"c08", tag:"Oxydoréduction du vivant",
  titre:"NAD⁺ emporte un hydrure : l'éthanol dans le foie",
  resume:"Une enzyme du foie coupée en deux, qu'on tourne : l'éthanol y perd un H⁺, puis un hydrure (1 H⁺ + 2 e⁻) que NAD⁺ emporte. Une deuxième enzyme recommence : éthanol → éthanal (toxique) → acétate, 4 électrons cédés, 2 NADH.",
  but:"Glisse la maquette pour la tourner. Au fond de l'enzyme, le cycle de NAD⁺ (R = le reste de la molécule : ribose et ADP) ; au-dessus, l'éthanol. En vert, le H⁺ du groupe –OH ; en orange, l'hydrure H⁻ qui saute sur le carbone C4 du cycle avec ses deux électrons bleus. Le nuage aromatique violet disparaît : NAD⁺ est devenu NADH. Clique une marche de l'escalier pour revoir une étape.",
  aRetenir:"NAD⁺ est un oxydant : il accepte un ion hydrure H⁻ (un proton et deux électrons) sur le carbone C4 de son cycle nicotinamide. Le cycle pyridinium, aromatique et chargé +, devient une 1,4-dihydropyridine, neutre et non aromatique : NAD⁺ + 2 e⁻ + H⁺ → NADH. Le substrat perd en tout 2 H (H⁻ vers NAD⁺, H⁺ vers une base) : c'est une oxydation à 2 électrons. Dans le foie : éthanol (C1 à −1) → éthanal (+1) par l'alcool déshydrogénase, puis éthanal → acétate (+3) par l'aldéhyde déshydrogénase. Chaque étape fournit un NADH. Bilan : C₂H₅OH + 2 NAD⁺ + H₂O → CH₃COO⁻ + 2 NADH + 3 H⁺.",
  piege:"L'hydrure n'est pas un « H tout seul » : c'est un noyau H avec DEUX électrons ; le proton du –OH part séparément, vers une base. On écrit NADH + H⁺, pas NADH₂. C'est le carbone C4 du cycle (en face de l'azote) qui reçoit H⁻, pas l'azote. Et l'éthanal, plus toxique que l'éthanol, s'accumule si l'aldéhyde déshydrogénase est lente (variante génétique fréquente en Asie de l'Est, ou médicament comme le disulfirame) : rougeur, nausées.",
  build:function(k, S){
    var VH = 620, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), G = {}, mem = {}, TF = 30.5, T0 = 0, orb = Q.orbite(c), st = {t:0, play:true, fin:false};
    var eS = k.seg("Enzyme", [["adh", "1 · ADH : éthanol → éthanal"], ["aldh", "2 · ALDH : éthanal → acétate"]], "adh", function(){ stop(); st.t = 0; lance(true); });
    var chT = k.toggle("Enchaîner les deux oxydations", true);
    var nS = k.slider("Alcool bu (verres standard de 10 g d'éthanol)", 1, 6, 1, 1, "verre");
    k.button("Recommencer", function(){ stop(); st.t = 0; eS.set("adh"); lance(true); }, true);
    var pB = k.button("Pause", function(){ var e = eS.value, z = st.t; if (demo.on){ stop(); eS.set(e); st.t = z; lance(false); } else lance(!st.play); });
    var demo = D.demo(k, start), ro = k.readouts(["Étape en cours", "n.o. du carbone C1", "e⁻ cédés depuis l'éthanol", "Cycle nicotinamide", "Pour tes verres : éthanol · NADH"]), nt = D.note(k);
    function lance(v){ st.play = v; pB.textContent = v ? "Pause" : "Lecture"; }
    function stop(){ demo.stop(); st.al = 1; }
    function start(){ orb.remet(); lance(true); drive(0); }
    /* ---- démo : temps propre de chaque enzyme déduit de t ---- */
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    function drive(t){ var e = t < 15 ? "adh" : "aldh"; if (eS.value !== e) eS.set(e); st.t = e === "adh" ? va(t, [[0, 0.15], [2.6, 1.7], [3.6, 2.2], [5.4, 3.4], [6.3, 3.6], [8, 5.35], [10.6, 7.25], [13.2, 8.8], [14.8, 10]]) : va(t, [[15, 0], [16, 1.1], [17.5, 2.45], [18, 2.8], [19, 4.5], [21, 6.45], [22.4, 7.6], [24, 9.05], [26, 9.6]]); st.al = t < 20 ? Math.max(1 - D.u(t, 14.6, 15), D.u(t, 15, 15.4)) : 1; if (t < 14) st.al = 1; }
    var TI = [[0, "Comment le foie détruit-il l'alcool ?", null],
      [3.4, [["L'éthanol perd "], ["un H⁺", "#0f7a5c"]], null],
      [6.4, [["NAD⁺ prend "], ["H⁻ et ses 2 électrons", "#b85c00"]], null],
      [10.7, [["L'éthanol devient "], ["éthanal, toxique", "#c8372d"]], null],
      [14.8, "Une deuxième enzyme recommence", null],
      [21, [["Encore "], ["2 électrons", "#1a5fa8"], [" cédés"]], null],
      [25, [["En lui prenant "], ["4 électrons", "#1a5fa8"]], "2 par étape, emportés par 2 NADH"]];
    var LIB = {adh:[[1.8, "L'éthanol entre dans l'enzyme", ["son oxygène se lie à l'ion zinc Zn²⁺", "son O se lie à l'ion Zn²⁺"]], [3.5, "L'éthanol perd un H⁺", ["une histidine de l'enzyme le capte", "une histidine le capte"]], [7.2, "NAD⁺ emporte l'hydrure H⁻", ["le H du carbone part avec ses deux électrons", "H part avec deux électrons"]], [8.8, "Éthanal et NADH", ["le cycle a perdu sa charge + et son aromaticité", "le cycle n'est plus aromatique"]], [99, "L'éthanal s'en va", ["toxique, il passe à la deuxième enzyme", "toxique, il passe à l'enzyme 2"]]],
      aldh:[[2.5, "Un soufre attaque l'éthanal", ["une cystéine de l'enzyme se lie au carbone", "une cystéine se lie au carbone"]], [6.4, "Un deuxième hydrure part", ["vers C4 d'un nouveau NAD⁺, avec deux électrons", "vers un nouveau NAD⁺"]], [9.2, "L'eau libère l'acétate", ["elle coupe la liaison entre C et S", "elle coupe la liaison C–S"]], [99, "L'acétate s'en va", ["2 NADH ont été produits depuis l'éthanol", "2 NADH depuis l'éthanol"]]]};
    var STA = [["adh", 0], ["adh", 7.3], ["aldh", 9.05]];
    c.pointer(function(type, q){ var p = V.pt(q), m = -1; (G.mar || []).forEach(function(z, i){ if (Math.hypot(p.x - z[0], p.y - z[1]) < 30) m = i; }); var bas = p.y > G.yB; if (orb.geste(type, p, bas)) return; if (type === "move"){ c.cv.style.cursor = m >= 0 ? "pointer" : bas ? "default" : "grab"; return; } if (type === "down" && m >= 0){ stop(); eS.set(STA[m][0]); st.t = STA[m][1]; lance(m === 0); } render(); });
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, stg = eS.value, fr = nadFrame(stg, st.t), X = fr.f, adh = stg === "adh", i;
      Q.fond(ctx, W, VH); if (on){ var h = D.titre(t, TI); Q.head(ctx, W, h[1], h[2], t < 0.1 ? 1 : D.u(t, h[0], h[0] + 0.25)); } else { var L = LIB[stg].filter(function(z){ return st.t < z[0]; })[0]; Q.head(ctx, W, L[1], L[2]); }
      var yB = G.yB = 474, sc = Math.min((W - 10) / 12.5, 28.8), SS = sc / 1.2247449, Y = Q.vue(SS, W / 2 - 1.1 * 0.7071 * sc + 0.5 * 0.7071 * sc, mob ? 318 : 322, dk, orb), cen = Y.I(1.1, 0.5, 0); Y = Q.vue(SS, Y.CX + W / 2 - cen[0], Y.CY + (mob ? 318 : 322) - cen[1], dk, orb);
      var co = adh ? ["#f6e3da", "#f3dcd1", "#f8e9e2"] : ["#e2e5f5", "#dbdff2", "#e9ebf8"]; if (dk) co = adh ? ["#4d4044", "#473a3e", "#53464a"] : ["#3c4464", "#373f5e", "#424a6b"];
      Q.scene(ctx, function(){
        /* le socle rond et la moitié du fond de l'enzyme : fixes, redessinés seulement si la vue change */
        Q.calque(mem, ctx, W, VH, stg + "n", function(x){ var P = Y.I(1.1, 0.5, -3.6); x.save(); x.filter = "blur(9px)"; x.fillStyle = dk ? "rgba(0,8,20,.7)" : "rgba(28,66,110,.35)"; x.beginPath(); x.ellipse(P[0], P[1] + 10, 5.1 * Y.rx, 5.1 * Y.ry, 0, 0, 7); x.fill(); x.restore(); Y.cyl(x, 1.1, 0.5, -3.5, 4.8, 0.7, dk ? "#264a78" : "#3f79b8", {haut:dk ? "#4d6a93" : "#f4f8fc"});
          var W2 = COQ.slice().sort(function(p, q){ return Y.prof(p.a, p.b) * 0.816 - p.c * -0.577 - (Y.prof(q.a, q.b) * 0.816 - q.c * -0.577); }); W2.forEach(function(z){ var q = Y.I(z.a, z.b, z.c), r = z.r * sc * 1.02, f = 0.22 * D.clamp(1 - (z.c + 2.5) / 6.5, 0, 1), cc = D.mix(co[z.n], dk ? "#0d1626" : adh ? "#d9a893" : "#a3aad4", f); x.fillStyle = D.rad(x, q[0] - r * 0.35, q[1] - r * 0.45, r * 0.1, r * 1.5, [[0, D.shade(cc, dk ? 0.08 : 0.3)], [0.6, cc], [1, D.shade(cc, dk ? -0.2 : -0.10)]]); x.beginPath(); x.arc(q[0], q[1], r, 0, 7); x.fill(); x.strokeStyle = D.rgba(D.shade(cc, -0.3), 0.34); x.lineWidth = 0.9; x.stroke(); }); });
        ctx.save(); ctx.globalAlpha *= st.al == null ? 1 : st.al;
        /* les molécules, avec la même caméra que la maquette */
        var al0 = PI / 4 + orb.a, ep0 = 0.6154797 + orb.e, K = {a:-al0, b:ep0, sc:sc, cx:Y.CX, cy:Y.CY, per:0}, Z = scene3(ctx, K, dk), el = ["N", "C", "C", "C", "C", "C", "H", "H", "H", "H", "C", "O", "N", "H", "H", "R", "C", "O", adh ? "H" : "S", "C", "H", "H", "H", adh ? "H" : "O", "H", adh ? "Zn" : "H", adh ? "N" : "H"], rf = 1.1, PAL = dk ? "#33415c" : "#eef1f6", CUR = {16:0, 17:0, 18:0, 19:0.12, 24:0, 3:0.08, 0:0.25, 1:0.5, 2:0.5, 4:0.5, 5:0.5, 23:adh ? 0.5 : 0, 20:0.45, 21:0.45, 22:0.45}, RA = function(j){ return j === 24 ? 0.50 : j === 18 && adh ? 0.48 : j === 26 && adh ? 0.80 : j === 15 ? 0.84 : j === 25 ? 0.78 : RAY[el[j]] * rf; };
        /* trajet de l'hydrure : de C1 (substrat) à C4 (cycle), en arc ; tr(u) = point du trajet */
        var mv = adh ? 2 : 1, sg = NAD_T[stg].seg[mv], ut = D.u(st.t, sg[0], sg[1]), ue = D.ease(ut), HA = NAD_K[stg][mv].P[24], HB = NAD_K[stg][mv + 1].P[24], tr = function(u){ var s = 1.15 * Math.sin(PI * u); return [D.lerp(HA[0], HB[0], u) + 0.72 * s, D.lerp(HA[1] + DS, HB[1] + DN, u), D.lerp(HA[2], HB[2], u) - 0.72 * s]; };
        X.P.forEach(function(p, j){ if (j < 16) X.P[j] = [p[0], p[1] + DN, p[2]]; else if (j !== 24) X.P[j] = [p[0], p[1] + DS, p[2]]; else X.P[j] = ut <= 0 ? [p[0], p[1] + DS, p[2]] : ut >= 1 ? [p[0], p[1] + DN, p[2]] : tr(ue); });
        if (X.arom > 0.02) [0.62 + DN, -0.62 + DN].forEach(function(yy){ var P = []; for (var q = 0; q < 18; q++){ var an = q / 18 * 2 * PI; P.push([Math.cos(an) * 1.39, yy, Math.sin(an) * 1.39]); } Z.nu(P, 0.66, VIO, 1.05 * X.arom); });
        var pr = X.P.map(function(p, j){ var o = {al:X.A[j] * (j === 18 && !adh ? 1 - D.u(st.t, 7.8, 9) : 1), r:RA(j)}; if (j === 15) o.t = "R"; if (j === 25 && adh) o.t = mob ? "Zn" : "Zn"; if (j === 26 && adh) o.t = mob ? "His" : "His"; if (j === 18 && !adh) o.t = "S"; if (j === 24){ o.c = HYD; o.t = "H"; if (X.glow[24] > 0.1) o.halo = HYD; } if (j === 18 && adh){ o.c = VERT; o.t = "H"; } if (el[j] === "O" || el[j] === "N" && j !== 26) o.t = el[j]; var pa = CUR[j] == null ? 0.62 : CUR[j]; if (pa > 0){ o.c = D.mix(o.c || Z.co[el[j]], PAL, pa); if (pa > 0.3 && o.t) o.tc = dk ? "#c4d0e2" : "#3f4f68"; } return Z.at(p, el[j], o); });
        X.bonds.forEach(function(b){ var bh = b.b === 24 ? (b.a === 16 ? 1 - D.u(ut, 0, 0.22) : D.u(ut, 0.8, 1)) : 1; if (bh < 0.03) return; Z.li(X.P[b.a], X.P[b.b], {n:b.o, dash:b.dash && b.o < 1.2 || b.col, al:bh * (b.alpha == null || b.b === 24 ? 1 : b.alpha) * Math.min(X.A[b.a], X.A[b.b]), ra:RA(b.a) * 0.86, rb:RA(b.b) * 0.86, c:b.col ? "#7c63c8" : null, w:b.w || 1}); });
        /* le trajet : pointillé à venir, trait plein derrière l'hydrure, pointe sur C4 */
        var ta = D.u(st.t, sg[0] - 1.8, sg[0] - 0.9), tf = 1 - D.u(st.t, sg[1] + 1.2, sg[1] + 2); if (ta > 0.03 && tf > 0.03) Z.add(9, function(){ var P = [], i, n = 34, q; for (i = 0; i <= n; i++){ q = Z.P(tr(i / n)); P.push([q.x, q.y]); } ctx.save(); ctx.globalAlpha *= tf; ctx.lineCap = "round"; var ih = Math.round(n * ue), i0 = ih, j0 = ih, i1 = Math.round(n * ta), qq = G.q24; if (qq){ while (i0 < n && Math.hypot(P[i0][0] - qq.x, P[i0][1] - qq.y) < qq.r + 3) i0++; while (j0 > 0 && Math.hypot(P[j0][0] - qq.x, P[j0][1] - qq.y) < qq.r + 2) j0--; } if (i1 > i0 + 1){ D.line(ctx, P.slice(i0, i1 + 1), "#ffffff", mob ? 6 : 7); D.line(ctx, P.slice(i0, i1 + 1), HYD, mob ? 3 : 3.6, [7, 6]); if (ta > 0.98 && ut < 0.85){ var e = P[n], d = P[n - 5], an = Math.atan2(e[1] - d[1], e[0] - d[0]); ctx.fillStyle = HYD; ctx.beginPath(); ctx.moveTo(e[0] + Math.cos(an) * 4, e[1] + Math.sin(an) * 4); ctx.lineTo(e[0] - Math.cos(an - 0.5) * 13, e[1] - Math.sin(an - 0.5) * 13); ctx.lineTo(e[0] - Math.cos(an + 0.5) * 13, e[1] - Math.sin(an + 0.5) * 13); ctx.closePath(); ctx.fill(); } } if (j0 > 1){ ctx.globalAlpha *= 0.75; D.line(ctx, P.slice(0, j0 + 1), HYD, mob ? 4 : 5); } ctx.restore(); });
        /* les deux électrons accompagnent l'hydrure */
        var hy = fr.k === mv || fr.k === mv + 1 && !fr.mov, qh = G.q24 = pr[24]; if (hy && X.glow[24] > 0.1) [0, 1].forEach(function(e){ var an = T0 * 4.5 + e * PI, rx = qh.r + 6, zx = Math.cos(an) * rx, zy = Math.sin(an) * rx * 0.55; Z.add(qh.z + (Math.sin(an) > 0 ? 0.1 : -0.1), function(){ ctx.save(); ctx.globalAlpha *= X.glow[24]; boule(ctx, qh.x + zx, qh.y + zy, Math.max(4.2, sc * 0.17), ELE); ctx.restore(); }); });
        Z.fin();
        Object.keys(X.badges).forEach(function(j){ var z = X.badges[j]; if (z.a < 0.4 || X.A[j] < 0.4) return; var p = pr[j]; ctx.save(); ctx.globalAlpha *= z.a; charge(ctx, p.x + p.r * 0.9, p.y - p.r * 0.85, z.t === "+" ? 1 : -1, 8.5, z.t === "+" ? D.RED : D.BLUE); ctx.restore(); });
        /* flèche de l'hydrure, et celle de l'attaque du soufre */
        NAD_T[stg].arr.forEach(function(A){ if (adh || A[2] === 1) return; var a = Math.min(D.u(st.t, A[0], A[0] + 0.9), 1), f = 1 - D.u(st.t, A[1], A[1] + 0.3), R = NAD_ARROWS[stg][A[2]], z = R[!adh && A[2] === 0 ? 0 : 1], g = function(s){ return Array.isArray(s) ? {x:(pr[s[0]].x + pr[s[1]].x) / 2, y:(pr[s[0]].y + pr[s[1]].y) / 2, r:3} : pr[s]; }; if (a <= 0 || f <= 0) return; var p = g(z.a), q = g(z.b), dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1, hh = l * 0.5 * (z.b === 3 ? -1 : 1), nx = -dy / l, ny = dx / l, a0 = Math.atan2(dy / 2 + ny * hh, dx / 2 + nx * hh), a1 = Math.atan2(-dy / 2 + ny * hh, -dx / 2 + nx * hh); ctx.save(); ctx.globalAlpha *= f; courbe(ctx, p.x + Math.cos(a0) * (p.r + 3), p.y + Math.sin(a0) * (p.r + 3), q.x + Math.cos(a1) * (q.r + 4), q.y + Math.sin(a1) * (q.r + 4), hh * 0.85, "#1a5fa8", D.ease(a), mob ? 3.4 : 4); ctx.restore(); });
        ctx.restore(); G.pr = pr;
      });
      /* étiquettes */
      var pr = G.pr, moit = fr.mov && fr.u > 0.5, no = adh ? (fr.k >= 3 ? 1 : fr.k === 2 && fr.mov ? D.lerp(-1, 1, D.ease(fr.u)) : -1) : (fr.k >= 2 ? 3 : fr.k === 1 && fr.mov ? D.lerp(1, 3, D.ease(fr.u)) : 1), nom = adh ? (no > 0.9 ? "éthanal" : "éthanol") : fr.k >= 3 || fr.k === 2 && moit ? "acétate" : no > 2.9 ? "thioester" : fr.k === 1 || fr.k === 0 && moit ? "thiohémiacétal" : "éthanal", red = adh ? no > 0.9 : no > 2.9, NN = {"thiohémiacétal":["éthanal lié à S", "#5f6b7a"], "thioester":["lié au soufre", "#5f6b7a"]}[nom] || [nom, nom === "éthanal" ? "#c8372d" : "#10305c"];
      ctx.save(); ctx.globalAlpha *= st.al == null ? 1 : st.al; var p2 = pr[19]; Q.tag(ctx, D.clamp(p2.x - (mob ? 92 : 120), 54, W), Math.max(98, p2.y - (mob ? 92 : 96)), [[NN[0], NN[1], mob ? 15 : 17]], p2.x - p2.r * 0.5, p2.y - p2.r * 0.8, W); var pn = pr[4]; Q.tag(ctx, W * (mob ? 0.84 : 0.82), mob ? 416 : 430, [[red ? "NADH" : "NAD⁺", red ? "#1a5fa8" : "#6a3fb8", mob ? 16 : 18], [red ? "chargé de 2 e⁻" : mob ? "porte les électrons" : "transporteur d'électrons", dk ? null : "#5f6b7a", mob ? 13 : 14]], pr[4].x + pr[4].r * 0.5, pr[4].y + pr[4].r, W); ctx.restore();
      if (!SFA.studio && !mob || !SFA.studio && !orb.fait) orb.conseil(ctx, 92, yB - 19, T0);
      /* ---- carte : l'escalier ---- */
      Q.carte(ctx, 12, yB, W - 24, VH - yB - 10); var X1 = [W * 0.17, W * 0.5, W * 0.83], Ya = function(v){ return yB + 94 - (v + 1) * 14.5; }, VA = [-1, 1, 3], NO = ["éthanol", "éthanal", "acétate"], FO = ["CH_{3}CH_{2}OH", "CH_{3}CHO", "CH_{3}COO^{−}"]; G.mar = []; D.T(ctx, "nombre d'oxydation du carbone", 26, yB + 18, {s:13.5, w:700, a:"left", c:D.MUT});
      var px = no <= 1 ? D.lerp(X1[0], X1[1], (no + 1) / 2) : D.lerp(X1[1], X1[2], (no - 1) / 2), dep = on ? t < 15 && no <= 1 : true;
      [0, 1].forEach(function(j){ var f = D.u(no, VA[j], VA[j + 1]), xa = X1[j] + 17, ya = Ya(VA[j]), xb = X1[j + 1] - 17, yb = Ya(VA[j + 1]), q = (yb - ya) / (xb - xa); D.line(ctx, [[xa, ya + 0], [xb, yb]], D.MUT, 1.6, [4, 4]); if (f > 0.02) D.arrow(ctx, xa, ya, D.lerp(xa, xb, f), D.lerp(ya, yb, f), D.BLUE, 3.4, 12); if (f > 0.9){ var xm = (xa + xb) / 2, ym = (ya + yb) / 2; D.T(ctx, "−2 e^{−}", xm - 4, ym - 15, {s:15, w:800, c:D.BLUE, halo:true}); } });
      VA.forEach(function(v, j){ var y = Ya(v), at = no >= v - 0.05, ici = Math.abs(no - v) < 0.1, cc = at ? (j === 1 ? D.RED : D.BLUE) : D.MUT; D.raw(ctx, function(){ D.disc(ctx, X1[j], y, 15, at ? D.nt(ctx, cc) : dk ? "#2b3b58" : "#e3e9f1"); }); D.raw(ctx, function(){ D.T(ctx, (v > 0 ? "+" : "−") + Math.abs(v), X1[j], y + 0.5, {s:16, w:800, c:at ? (dk ? "#0f1a2b" : "#ffffff") : (dk ? "#8a97aa" : "#8793a3")}); }); if (ici) D.appel(ctx, X1[j], y, 16, cc, T0); D.T(ctx, at || !on ? NO[j] : "?", X1[j], y + 27, {s:15, w:800, c:at ? cc : D.MUT}); G.mar.push([X1[j], y]); });
      /* les NADH produits */
      var nN = (no >= 0.95 ? 1 : 0) + (no >= 2.95 ? 1 : 0), yn = yB + 114; [0, 1].forEach(function(j){ var x = W - 124 + j * 56 + (mob ? 2 : -6), ok = j < nN; D.raw(ctx, function(){ D.rr(ctx, x - 25, yn - 11, 50, 22, 11); if (ok){ ctx.fillStyle = D.nt(ctx, "#1a5fa8"); ctx.fill(); } else { ctx.strokeStyle = dk ? "#3b4d6a" : "#c3ccd8"; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]); } if (ok) D.T(ctx, "NADH", x, yn + 0.5, {s:13, w:800, c:dk ? "#0f1a2b" : "#ffffff"}); }); });
      V.end();
      /* ---- cases et note ---- */
      var nr = no > 2 ? 3 : no > 0 ? 1 : -1, eT = nr + 1, nE = nS.value * 10 / NAD_M.EtOH; ro.set(0, adh ? "éthanol → éthanal (ADH)" : "éthanal → acétate (ALDH)"); ro.set(1, (nr > 0 ? "+" : "−") + Math.abs(nr) + " (" + nom + ")"); ro.set(2, eT + " e⁻ → " + eT / 2 + " NADH"); ro.set(3, !red ? "aromatique (NAD⁺)" : "non aromatique (NADH)"); ro.set(4, F(nE, 3) + " mol · " + F(2 * nE, 3) + " mol");
      nt("Pour " + nS.value + " verre" + (nS.value > 1 ? "s" : "") + " (" + (10 * nS.value) + " g d'éthanol, M = " + F(NAD_M.EtOH, 2) + " g/mol) : n = " + F(10 * nS.value, 0) + " / " + F(NAD_M.EtOH, 2) + " ≈ " + F(nE, 3) + " mol. L'ADH en fait " + F(nE, 3) + " mol d'éthanal (" + F(nE * NAD_M.MeCHO, 1) + " g, M = " + F(NAD_M.MeCHO, 2) + " g/mol) et " + F(nE, 3) + " mol de NADH ; l'ALDH en ajoute autant : " + F(2 * nE, 3) + " mol de NADH en tout. n.o. du carbone fonctionnel : −1 (alcool) → +1 (aldéhyde) → +3 (acétate), soit 2 électrons par étape. Dans l'ALDH, ce carbone passe par un thioester (liaison C–S avec une cystéine) ; χ(S) ≈ χ(C) : par convention, le doublet C–S est attribué à S, et ce carbone est déjà à +3. <i>Enzyme simplifiée, coupée en deux ; seul le cycle nicotinamide est détaillé ; l'alcool et NAD⁺ sont écartés pour qu'on voie passer l'hydrure ; le relais de protons de l'ADH (sérine, eau, histidine) est résumé par « His ».</i>", "ok");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.play){ st.t += dt; if (st.t > NAD_T[eS.value].end){ st.t = 0; if (chT.value) eS.set(eS.value === "adh" ? "aldh" : "adh"); } } render(); }).play();
  }
});
})();
/* </v8 org-nad-hydrure-3d> */

/* ====================================================================== */
/* 4. Hydrogénation sur la surface du métal                                 */
/* ====================================================================== */
/* atomes de la molécule (repère local, cycle à plat dans le plan xz, y vers le haut) :
   0-5 C1…C6, 6 C du CH₃ sur C1, 7 C du CH₃ sur C2, 8-10 et 11-13 H des CH₃, 14-21 H des CH₂ (C3…C6), 22 Ha (→ C1), 23 Hb (→ C2) */
var HY = (function(){
  var ang = [90, 30, 330, 270, 210, 150], Rr = 1.446;
  function ringPos(ys, shrink){
    var P = ang.map(function(a, k){ return [Rr * Math.cos(a * DEG), ys[k], Rr * Math.sin(a * DEG)]; });
    if (shrink){ var m = mul(add(P[0], P[1]), 0.5), d = nrm(sub(P[1], P[0])); P[0] = add(m, mul(d, -0.67)); P[1] = add(m, mul(d, 0.67)); }
    return P;
  }
  function subst(P, k){ var n1 = P[(k + 5) % 6], n2 = P[(k + 1) % 6], c = P[k]; var pr = sp3pair(sub(n1, c), sub(n2, c)); return Math.abs(pr[0][1]) > Math.abs(pr[1][1]) ? {ax:pr[0], eq:pr[1]} : {ax:pr[1], eq:pr[0]}; }
  function fill(P, opt){
    var A = P.slice(), i;
    var m1, m2;
    if (opt.sp2){
      m1 = nrm(mul(add(nrm(sub(P[1], P[0])), nrm(sub(P[5], P[0]))), -1)); m2 = nrm(mul(add(nrm(sub(P[0], P[1])), nrm(sub(P[2], P[1]))), -1));
      A[6] = add(P[0], mul(m1, 1.50)); A[7] = add(P[1], mul(m2, 1.50));
    } else {
      var s1 = subst(P, 0), s2 = subst(P, 1);
      A[6] = add(P[0], mul(s1.ax, 1.53)); A[7] = add(P[1], mul(s2.eq, 1.53));
      A[22] = add(P[0], mul(s1.eq, 1.09)); A[23] = add(P[1], mul(s2.ax, 1.09));
    }
    methylH(A[6], P[0], [0, 0, 1]).forEach(function(h, q){ A[8 + q] = h; });
    methylH(A[7], P[1], [0, 0, 1]).forEach(function(h, q){ A[11 + q] = h; });
    for (i = 2; i < 6; i++){ var sb = subst(P, i); A[14 + (i - 2) * 2] = add(P[i], mul(sb.ax, 1.09)); A[15 + (i - 2) * 2] = add(P[i], mul(sb.eq, 1.09)); }
    if (opt.sp2){ A[22] = add(P[0], [0, -1.25, 0]); A[23] = add(P[1], [0, -1.25, 0]); }
    return A;
  }
  var alk = fill(ringPos([0, 0, 0, 0.35, -0.35, 0], true), {sp2:true});
  var prod = fill(ringPos([0.25, -0.25, 0.25, -0.25, 0.25, -0.25], false), {sp2:false});
  /* intermédiaire semi-hydrogéné : C1 a reçu Ha, C2 est encore lié à la surface */
  var mid = alk.map(function(p, i){ return lerp3(p, prod[i], 0.5); }); mid[22] = prod[22]; mid[6] = lerp3(alk[6], prod[6], 0.8); mid[23] = alk[23];
  var bonds = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [1, 7], [6, 8], [6, 9], [6, 10], [7, 11], [7, 12], [7, 13], [2, 14], [2, 15], [3, 16], [3, 17], [4, 18], [4, 19], [5, 20], [5, 21]];
  /* surface Pd(111) : distance Pd–Pd 2,75 Å */
  var pd = []; for (var j = 0; j < 5; j++) for (var i = 0; i < 7; i++) pd.push([(i - 3 + 0.5 * (j % 2) - 0.25) * 2.75, 0, (j - 2) * 2.75 * Math.sqrt(3) / 2]);
  /* trois autres molécules de H₂ (spectatrices) */
  var spect = [[-5.6, 2.4], [4.9, -2.6], [5.6, 2.9]];
  return {alk:alk, mid:mid, prod:prod, bonds:bonds, pd:pd, spect:spect};
})();
var HY_M = {alc:8 * 12.011 + 14 * 1.008, prod:8 * 12.011 + 16 * 1.008, R:8.314, T:298.15};
function hyFrame(f){
  if (f <= 1) return HY.alk.map(function(p, i){ return lerp3(p, HY.mid[i], ease(f)); });
  return HY.mid.map(function(p, i){ return lerp3(p, HY.prod[i], ease(f - 1)); });
}
function rotY(p, a){ var c = Math.cos(a), s = Math.sin(a); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; }
function rotX(p, a){ var c = Math.cos(a), s = Math.sin(a); return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c]; }
var HY_T = {h2in:[0, 2.2], diss:[2.2, 3.2], alk:[2.6, 5.0], ha:[5.4, 6.8], hb:[7.2, 8.6], up:[9.0, 11.0], zoom:[10.4, 11.8], end:16.5};
SFA.sim({
  id:"org-hydrogenation-catalytique-surface", ch:"c09", tag:"Alcènes",
  titre:"Hydrogénation sur la surface du métal",
  resume:"Une surface de palladium en 3D : H₂ s'y pose et se coupe en deux, l'alcène se couche à plat et reçoit ses deux H par le dessous. Avec le 1,2-diméthylcyclohexène, fais tourner le produit : les deux CH₃ sont du même côté, il est cis.",
  but:"Regarde la surface du palladium : (1) les molécules de H₂ s'y posent et la liaison H–H se rompt ; les atomes H restent accrochés au métal. (2) Le 1,2-diméthylcyclohexène se couche à plat, sa double liaison contre le métal. (3) Un H passe de la surface sur C1, puis un second sur C2 : les deux arrivent par la même face, celle du dessous. (4) Le produit quitte la surface ; la caméra s'approche. Glisse pour tourner la scène et vérifier que les deux CH₃ sont du même côté du cycle. Règle la quantité d'alcène et la pression pour lire le volume de H₂ consommé.",
  aRetenir:"Hydrogénation catalytique : alcène + H₂ → alcane, avec un métal finement divisé (Pd/C, Pt, Ni). Le métal rompt la liaison H–H (436 kJ/mol) en formant des liaisons métal–H : l'énergie d'activation chute. L'alcène s'adsorbe par sa face π, puis reçoit les deux H l'un après l'autre, du côté du métal : c'est une addition syn. Le 1,2-diméthylcyclohexène donne donc le cis-1,2-diméthylcyclohexane (un CH₃ axial, l'autre équatorial dans la chaise ; molécule méso). Le catalyseur n'est pas consommé. Bilan de matière : 1 mol de C=C consomme 1 mol de H₂ ; à 25 °C, V = n·R·T / p.",
  piege:"Le métal n'est pas un réactif : il ne figure pas dans le bilan et sert indéfiniment. Les deux H ne viennent pas de « la même molécule de H₂ » : ils viennent de la surface, où les atomes H se déplacent. Addition syn ne veut pas dire « les deux H en même temps », mais « par la même face ». Ne confonds pas avec Br₂, qui s'additionne en anti (ion bromonium) et donne le produit trans. Et dans la chaise du produit cis, un CH₃ est axial et l'autre équatorial : « cis » se lit par rapport au plan moyen du cycle, pas en comparant axial et équatorial.",
  build:function(k, S){
    var c = respCanvas(k, 0.86, 1.3), st = {a:0.42, b:0.5, bmin:0.12, bmax:1.35, t:0, play:true, clk:0, user:false};
    var nS = k.slider("Quantité d'alcène à hydrogéner", 1, 50, 1, 10, "mmol");
    var pS = k.slider("Pression de H₂", 1, 5, 0.5, 1, "bar");
    var zT = k.toggle("Approcher la caméra du produit à la fin", true);
    k.button("Recommencer", function(){ st.t = 0; st.play = true; }, true);
    var pB = k.button("Pause", function(){ st.play = !st.play; pB.textContent = st.play ? "Pause" : "Lecture"; });
    var ro = k.readouts(["Étape", "Atomes H sur le palladium", "Produit", "H₂ consommé (25 °C)", "Masse de produit"]);
    var nt = k.note("", "ok");
    dragView(c, st); st.onview = function(){ st.user = true; };
    var lp = k.loop(function(dt){
      st.clk += dt;
      if (st.play){ st.t += dt; if (st.t > HY_T.end) st.t = 0; }
      if (!st.user && !st.drag) st.a = 0.42 + 0.25 * Math.sin(st.clk * 0.18);
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, t = st.t, T = HY_T;
      /* décor : réacteur sombre, reflets du métal */
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#1c2533"); bg.addColorStop(1, "#334055"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      var banH = ph ? 96 : 70, area = H - banH - 12;
      var zf = zT.value ? ease(seg01(t, T.zoom[0], T.zoom[1])) * (1 - ease(seg01(t, T.end - 1.2, T.end - 0.2))) : 0;
      st.bmin = lerp(0.12, -1.2, zf);
      if (st.b < st.bmin) st.b = st.bmin;
      /* molécule : forme (alcène → semi-hydrogéné → produit) et placement */
      var wa = ease(seg01(t, T.ha[0], T.ha[1])), wb = ease(seg01(t, T.hb[0], T.hb[1])), f = wa + wb;
      var land = ease(seg01(t, T.alk[0], T.alk[1])), upF = ease(seg01(t, T.up[0], T.up[1])), fadeEnd = 1 - seg01(t, T.end - 0.6, T.end);
      var Lc = hyFrame(f), center = [0.3, lerp(lerp(8.5, 2.15, land), 5.2, upF), 0.2], tilt = (1 - land) * 0.9, spin = (1 - land) * 1.4 + upF * (t - T.up[0]) * 0.55;
      function toW(p){ return add(rotY(rotX(p, tilt), spin), center); }
      var molW = Lc.map(toW);
      /* H de surface : Ha et Hb viennent de la 1re molécule de H₂ */
      var sA = [toW(HY.alk[0])[0], 0.95, toW(HY.alk[0])[2]], sB = [toW(HY.alk[1])[0], 0.95, toW(HY.alk[1])[2]];
      /* sites définitifs sous C1 et C2 (calculés à l'état posé) */
      var cl = [0.3, 2.15, 0.2], siteA = add(HY.alk[0], cl), siteB = add(HY.alk[1], cl); siteA[1] = 1.0; siteB[1] = 1.0;
      function h2path(mid, k2, sideDir){
        var fall = ease(seg01(t, T.h2in[0] + k2 * 0.25, T.h2in[1])), sp = ease(seg01(t, T.diss[0], T.diss[1]));
        var y = lerp(9, 1.55, fall), half = lerp(0.37, 1.4, sp), rot = (1 - fall) * (3 + k2);
        var d = nrm([Math.cos(rot + k2), 0, Math.sin(rot + k2)]); d = sp > 0 ? nrm(lerp3(d, sideDir, sp)) : d;
        var yy = lerp(y, 1.05, sp);
        return [add([mid[0], yy, mid[2]], mul(d, -half)), add([mid[0], yy, mid[2]], mul(d, half)), sp];
      }
      var mAB = mul(add(siteA, siteB), 0.5), dAB = nrm(sub(siteB, siteA)), h0 = h2path(mAB, 0, dAB);
      var HaS = wa > 0 ? siteA : (h0[2] >= 1 ? siteA : h0[0]), HbS = wb > 0 ? siteB : (h0[2] >= 1 ? siteB : h0[1]);
      if (h0[2] < 1){ HaS = lerp3(h0[0], siteA, h0[2]); HbS = lerp3(h0[1], siteB, h0[2]); }
      molW[22] = lerp3(HaS, molW[22], wa); molW[23] = lerp3(HbS, molW[23], wb);
      /* caméra : vise la surface, puis le produit */
      var tgt = lerp3([0, 1.6, 0], add(center, [0, 0.5, 0]), zf), scale = Math.max(12, Math.min(W / (ph ? 11.5 : 13.5), area / 9)) * (1 + 0.32 * zf);
      var V = {st:st, sc:scale, cx:W * 0.5, cy:24 + (area - 24) * lerp(0.56, 0.5, zf)};
      function P(p){ return sub(p, tgt); }
      var atoms = [], bonds = [], extra = [], surfA = 1 - 0.8 * zf;
      /* dalle de métal sous les atomes de surface */
      var cx0 = -10.6, cx1 = 10.0, cz0 = -6.0, cz1 = 6.0, sy = -1.0, sy2 = -3.2;
      var cs = [[cx0, sy, cz0], [cx1, sy, cz0], [cx1, sy, cz1], [cx0, sy, cz1]].map(function(q){ return proj3(P(q), st, V.sc, V.cx, V.cy); });
      var cb = [[cx0, sy2, cz0], [cx1, sy2, cz0], [cx1, sy2, cz1], [cx0, sy2, cz1]].map(function(q){ return proj3(P(q), st, V.sc, V.cx, V.cy); });
      ctx.save(); ctx.globalAlpha = surfA;
      [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(function(e){
        var g = ctx.createLinearGradient(cs[e[0]].x, cs[e[0]].y, cb[e[0]].x, cb[e[0]].y); g.addColorStop(0, "#8b96a5"); g.addColorStop(1, "#3c4552");
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cs[e[0]].x, cs[e[0]].y); ctx.lineTo(cs[e[1]].x, cs[e[1]].y); ctx.lineTo(cb[e[1]].x, cb[e[1]].y); ctx.lineTo(cb[e[0]].x, cb[e[0]].y); ctx.closePath(); ctx.fill();
      });
      var gt = ctx.createLinearGradient(cs[0].x, cs[0].y, cs[2].x, cs[2].y); gt.addColorStop(0, "#a9b3bf"); gt.addColorStop(1, "#6d7886");
      ctx.fillStyle = gt; ctx.beginPath(); cs.forEach(function(q, i){ if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.closePath(); ctx.fill();
      ctx.restore();
      HY.pd.forEach(function(q){ atoms.push(At("Pd", P(q), {r:1.08, alpha:surfA})); });
      var nPd = atoms.length;
      /* molécule */
      var el = ["C", "C", "C", "C", "C", "C", "C", "C", "H", "H", "H", "H", "H", "H", "H", "H", "H", "H", "H", "H", "H", "H", "H", "H"];
      var molA = fadeEnd * (t < T.alk[0] ? 0 : Math.min(1, seg01(t, T.alk[0], T.alk[0] + 0.5)));
      molW.forEach(function(p, i){
        var a = At(el[i], P(p), {alpha:i >= 22 ? fadeEnd : molA});
        if (i === 6 || i === 7){ a.col = "#e08a1e"; a.glow = zf > 0.05 ? "rgba(224,138,30," + (0.5 * zf) + ")" : null; }
        if (i >= 22) a.glow = "rgba(255,210,60," + (0.35 + 0.4 * zf) + ")";
        atoms.push(a);
      });
      HY.bonds.forEach(function(b){ bonds.push({a:nPd + b[0], b:nPd + b[1], o:b[0] === 0 && b[1] === 1 ? (f < 1 ? 2 : 1) : 1, dash:b[0] === 0 && b[1] === 1 && f > 0.03 && f < 0.97}); });
      if (wa > 0.02) bonds.push({a:nPd, b:nPd + 22, alpha:wa, dash:wa < 0.97, col:"#d9a520"});
      if (wb > 0.02) bonds.push({a:nPd + 1, b:nPd + 23, alpha:wb, dash:wb < 0.97, col:"#d9a520"});
      if (t < T.diss[1]){ var spl = seg01(t, T.diss[0], T.diss[1]); bonds.push({a:nPd + 22, b:nPd + 23, alpha:1 - spl, dash:spl > 0.05}); }
      /* H₂ spectateurs */
      HY.spect.forEach(function(sp2, q){
        var hp = h2path([sp2[0], 0, sp2[1]], q + 1, nrm([Math.cos(q * 2.1), 0, Math.sin(q * 2.1)]));
        var hop = hp[2] >= 1 ? [0.25 * Math.sin(st.clk * 1.3 + q * 2), 0, 0.25 * Math.cos(st.clk * 1.1 + q)] : [0, 0, 0];
        var i0 = atoms.length;
        atoms.push(At("H", P(add(hp[0], hop)), {alpha:fadeEnd, glow:"rgba(255,210,60,.25)"})); atoms.push(At("H", P(add(hp[1], mul(hop, -1))), {alpha:fadeEnd, glow:"rgba(255,210,60,.25)"}));
        if (hp[2] < 1) bonds.push({a:i0, b:i0 + 1, alpha:1 - hp[2], dash:hp[2] > 0.05});
      });
      /* nuage π de la double liaison, collé au métal pendant l'adsorption */
      var piA = land * (1 - Math.min(1, f)) * molA;
      if (piA > 0.02){
        var mC = mul(add(molW[0], molW[1]), 0.5), Pm = proj3(P(add(mC, [0, -0.55, 0])), st, V.sc, V.cx, V.cy), Rm = 1.3 * V.sc * Pm.s;
        extra.push({z:Pm.z - 0.5, f:function(){ var g = ctx.createRadialGradient(Pm.x, Pm.y, 2, Pm.x, Pm.y, Rm); g.addColorStop(0, "rgba(120,160,255," + (0.55 * piA) + ")"); g.addColorStop(1, "rgba(120,160,255,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(Pm.x, Pm.y, Rm, Rm * 0.7, 0, 0, 7); ctx.fill(); }});
      }
      var pr = drawScene(c, V, atoms, bonds, extra);
      /* étiquettes */
      if (surfA > 0.5) label(ctx, "surface du palladium (Pd)", 12, area - 10, {size:ph ? 10.5 : 11.5, weight:800, col:"#d8dee6", align:"left", bg:"rgba(20,28,40,.65)"});
      label(ctx, ph ? "glisse pour tourner" : "glisse pour tourner la scène", W - 12, 16, {size:10.5, weight:700, col:"#9fb0c4", align:"right"});
      var step, s2, colB = "#2a6fdb";
      if (t < T.diss[0]){ step = "H₂ s'adsorbe"; s2 = "Les molécules de H₂ se posent sur le métal. La liaison H–H est forte (436 kJ/mol) : seule, elle ne se casserait pas à 25 °C."; }
      else if (t < T.alk[1]){ step = "H–H se rompt, l'alcène se pose"; s2 = "Chaque H se lie aux atomes de Pd (liaisons Pd–H) : la liaison H–H est rompue sans coûter beaucoup d'énergie. L'alcène arrive et se couche à plat, sa double liaison contre le métal."; }
      else if (t < T.ha[0]){ step = "Alcène adsorbé par sa face π"; s2 = "Le nuage π de C=C interagit avec le métal. Tout ce qui va arriver au cycle viendra de cette face-là, celle du dessous."; }
      else if (t < T.hb[0]){ step = "1er H sur C1"; s2 = "Un H de la surface passe sur C1 (par le dessous) : C1 devient sp³. C2 reste accroché au métal (intermédiaire semi-hydrogéné)."; colB = "#d9a520"; }
      else if (t < T.up[0]){ step = "2ᵉ H sur C2"; s2 = "Le second H arrive sur C2, lui aussi par le dessous : les deux H sont du même côté du cycle. C'est une addition syn."; colB = "#d9a520"; }
      else { step = "Le produit se détache"; s2 = "Le cis-1,2-diméthylcyclohexane quitte la surface : les deux H ajoutés (en jaune) sont dessous, les deux CH₃ (en orange) dessus. Le palladium est prêt pour une autre molécule."; colB = "#e08a1e"; }
      if (zf > 0.5){
        var p6 = pr[nPd + 6], p7 = pr[nPd + 7];
        label(ctx, "CH₃", p6.x + p6.r + 8, p6.y - 6, {size:11, weight:800, col:"#e08a1e", align:"left", bg:"rgba(20,28,40,.7)"});
        label(ctx, "CH₃", p7.x + p7.r + 8, p7.y - 6, {size:11, weight:800, col:"#e08a1e", align:"left", bg:"rgba(20,28,40,.7)"});
        label(ctx, "cis : les deux CH₃ du même côté", W / 2, 38, {size:ph ? 12 : 14, weight:800, col:"#ffd27a", bg:"rgba(20,28,40,.75)"});
      }
      if (t > T.diss[1] && t < T.ha[1] && surfA > 0.5){ var pa = pr[nPd + 22]; label(ctx, "H adsorbés", pa.x, pa.y + 18, {size:10.5, weight:800, col:"#ffd27a", bg:"rgba(20,28,40,.7)"}); }
      if (t < T.diss[1]){ var ph0 = pr[nPd + 22]; label(ctx, "H₂", ph0.x - 18, ph0.y - 10, {size:11, weight:800, col:"#ffd27a", bg:"rgba(20,28,40,.7)"}); }
      bannerBox(ctx, W, H - banH - 6, banH, "C₈H₁₄ + H₂ → C₈H₁₆ (Pd)  ·  " + step, s2, colB, ph);
      /* lectures */
      var n = nS.value / 1000, p = pS.value * 1e5, Vm3 = n * HY_M.R * HY_M.T / p, mg = n * HY_M.prod;
      var nH = (t < T.diss[1] ? 0 : 6) + (t >= T.diss[1] ? (wa < 1 ? 1 : 0) + (wb < 1 ? 1 : 0) : 0);
      ro.set(0, step);
      ro.set(1, t < T.diss[1] ? "0 (encore H₂)" : String(nH));
      ro.set(2, f >= 2 ? "alcane cis, C₈H₁₆" : "alcène, C₈H₁₄");
      ro.set(3, F(Vm3 * 1e6, 1) + " mL");
      ro.set(4, F(mg, 3) + " g");
      nt.set("Pour " + F(nS.value, 0) + " mmol de 1,2-diméthylcyclohexène (C₈H₁₄, M = " + F(HY_M.alc, 2) + " g/mol) : il faut " + F(nS.value, 0) + " mmol de H₂ (1 H₂ par C=C). À 25 °C et " + F(pS.value, 1) + " bar : V = n·R·T / p = " + F(n, 3) + " × 8,314 × 298,15 / " + sci(p, 1) + " = " + F(Vm3 * 1e6, 1) + " mL. On obtient " + F(n, 3) + " mol × " + F(HY_M.prod, 2) + " g/mol = " + F(mg, 3) + " g de cis-1,2-diméthylcyclohexane (C₈H₁₆), produit attendu de l'addition syn ; en pratique on préfère Pt (PtO₂), car Pd déplace la double liaison et donne aussi un peu de trans. <i>Le palladium n'apparaît pas dans le bilan : c'est un catalyseur. Surface Pd(111) idéale, Pd–Pd = 2,75 Å ; le nombre de H₂ est symbolique.</i>", "ok");
    });
  }
});

})();
