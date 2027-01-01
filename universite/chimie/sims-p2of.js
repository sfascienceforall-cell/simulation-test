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
/* Chimie BA1 · chimie organique (lot P2-OF) : polyosides en 3D (amidon, glycogène, cellulose),
   électrophorèse des acides aminés, plan amide et carte de Ramachandran.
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
function dist(a, b){ return len(sub(a, b)); }
function nrm(a){ var l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
function lerp(a, b, t){ return a + (b - a) * t; }
function lerp3(a, b, t){ return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
function clamp(x, a, b){ return Math.max(a, Math.min(b, x)); }
function ease(t){ t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
function rotAx(v, k, ang){ k = nrm(k); var c = Math.cos(ang), s = Math.sin(ang); return add(add(mul(v, c), mul(cross(k, v), s)), mul(k, dot(k, v) * (1 - c))); }
/* place D à partir de A, B, C : |CD| = L, angle BCD = ang (degrés), torsion ABCD = tor (degrés) */
function nerf(A, B, C, L, ang, tor){
  var bc = nrm(sub(C, B)), n = nrm(cross(sub(B, A), bc)), m = cross(n, bc);
  var a = ang * DEG, t = tor * DEG;
  return add(C, add(add(mul(bc, -L * Math.cos(a)), mul(m, L * Math.sin(a) * Math.cos(t))), mul(n, L * Math.sin(a) * Math.sin(t))));
}
function torsion(A, B, C, D){
  var b1 = nrm(sub(C, B)), v = sub(sub(A, B), mul(b1, dot(sub(A, B), b1))), w = sub(sub(D, C), mul(b1, dot(sub(D, C), b1)));
  return Math.atan2(dot(cross(b1, v), w), dot(v, w)) / DEG;
}
/* repère orthonormé (lignes) porté par trois points : origine p1 */
function frame3(p0, p1, p2){
  var e1 = nrm(sub(p0, p1)), u = sub(p2, p1), e2 = nrm(sub(u, mul(e1, dot(u, e1)))), e3 = cross(e1, e2);
  return [e1, e2, e3];
}
/* pose rigide {R (3×3, lignes), t} qui envoie (a0,a1,a2) sur (b0,b1,b2) (triangles égaux) */
function poseFrom(a0, a1, a2, b0, b1, b2){
  var Fa = frame3(a0, a1, a2), Fb = frame3(b0, b1, b2), R = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) R[i][j] = Fb[0][i] * Fa[0][j] + Fb[1][i] * Fa[1][j] + Fb[2][i] * Fa[2][j];
  return {R:R, t:sub(b1, mApply(R, a1))};
}
function mApply(R, p){ return [dot(R[0], p), dot(R[1], p), dot(R[2], p)]; }
function pApply(P, p){ return add(mApply(P.R, p), P.t); }
function pCompose(A, B){ /* A ∘ B */
  var R = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) R[i][j] = A.R[i][0] * B.R[0][j] + A.R[i][1] * B.R[1][j] + A.R[i][2] * B.R[2][j];
  return {R:R, t:pApply(A, B.t)};
}
function pInverse(A){
  var R = [[A.R[0][0], A.R[1][0], A.R[2][0]], [A.R[0][1], A.R[1][1], A.R[2][1]], [A.R[0][2], A.R[1][2], A.R[2][2]]];
  return {R:R, t:mul(mApply(R, A.t), -1)};
}
var P_ID = {R:[[1, 0, 0], [0, 1, 0], [0, 0, 1]], t:[0, 0, 0]};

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
/* projection perspective ; V = {a, b, sc, cx, cy, cam} (cam : distance de la caméra, mêmes unités que p) */
function proj(p, V){
  var r = rot3(p, V.a, V.b), s = V.cam / Math.max(V.cam * 0.35, V.cam - r[2]);
  return {x:V.cx + r[0] * V.sc * s, y:V.cy - r[1] * V.sc * s, z:r[2], s:s};
}
function rr(ctx, x, y, w, h, r){ ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
function label(ctx, s, x, y, o){
  o = o || {}; var size = o.size || 12;
  ctx.save(); ctx.font = (o.weight || 700) + " " + size + "px " + FONT; ctx.textAlign = o.align || "center"; ctx.textBaseline = "middle";
  if (o.alpha != null) ctx.globalAlpha = o.alpha;
  var w = ctx.measureText(s).width;
  if (o.bg){
    var bw = w + 12, h = size + 8, bx = ctx.textAlign === "left" ? x - 6 : ctx.textAlign === "right" ? x - bw + 6 : x - bw / 2;
    ctx.fillStyle = o.bg; rr(ctx, bx, y - h / 2, bw, h, 7); ctx.fill();
    if (o.border){ ctx.strokeStyle = o.border; ctx.lineWidth = 1.2; ctx.stroke(); }
  }
  ctx.fillStyle = o.col || "#2c3a4e"; ctx.fillText(s, x, y); ctx.restore();
  return w;
}
function textW(ctx, s, size, weight){ ctx.save(); ctx.font = (weight || 700) + " " + size + "px " + FONT; var w = ctx.measureText(s).width; ctx.restore(); return w; }
/* étiquette gardée dans le cadre : renvoie le rectangle occupé */
function tag(ctx, s, x, y, W, H, o){
  o = o || {}; var size = o.size || 12, w = textW(ctx, s, size, o.weight) + 12, h = size + 8;
  var cx = clamp(x, w / 2 + 3, W - w / 2 - 3), cy = clamp(y, h / 2 + 3, H - h / 2 - 3);
  label(ctx, s, cx, cy, {size:size, col:o.col, bg:o.bg || "rgba(255,255,255,.92)", border:o.border, weight:o.weight, alpha:o.alpha});
  return {x:cx - w / 2, y:cy - h / 2, w:w, h:h};
}
function arrowHead(ctx, x, y, ang, s){
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - s * Math.cos(ang - 0.42), y - s * Math.sin(ang - 0.42)); ctx.lineTo(x - s * Math.cos(ang + 0.42), y - s * Math.sin(ang + 0.42)); ctx.closePath(); ctx.fill();
}
function bgScene(ctx, W, H, c0, c1){
  var bg = ctx.createRadialGradient(W * 0.48, H * 0.42, 10, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
  bg.addColorStop(0, c0 || "#ffffff"); bg.addColorStop(1, c1 || "#e3e9f3"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
}
function seeded(n, seed){ var sd = seed || 7, out = []; function rnd(){ sd = (sd * 16807) % 2147483647; return sd / 2147483647; } for (var i = 0; i < n; i++) out.push({x:rnd(), y:rnd(), r:rnd() * 6.28, v:rnd()}); return out; }
function solvent(ctx, W, H, list, t, alpha){
  ctx.save(); ctx.globalAlpha = alpha || 0.12;
  list.forEach(function(m){
    var x = (m.x + 0.012 * Math.sin(t * 0.4 + m.r * 5)) * W, y = (m.y + 0.012 * Math.cos(t * 0.33 + m.r * 7)) * H;
    ctx.save(); ctx.translate(x, y); ctx.rotate(m.r + t * 0.1); ctx.fillStyle = "#d6392f"; ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill();
    ctx.fillStyle = "#9aa6b6"; ctx.beginPath(); ctx.arc(-5, 4, 3, 0, 7); ctx.arc(5, 4, 3, 0, 7); ctx.fill(); ctx.restore();
  });
  ctx.restore();
}
function F(x, d){ var s = (Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x).toFixed(d).replace(".", ","); return s.replace("-", "−"); }
function Fs(x, d){ return (x > 0.5 * Math.pow(10, -d) ? "+" : "") + F(x, d); }
function viewDrag(c, st, lim){
  c.pointer(function(type, p){
    if (st.hit && st.hit(type, p)) return;
    if (type === "down"){ st.lx = p.x; st.ly = p.y; st.drag = true; }
    if (type === "drag" && st.lx != null){
      st.a += (p.x - st.lx) * 0.012; st.b = clamp(st.b + (p.y - st.ly) * 0.012, lim ? lim[0] : -1.45, lim ? lim[1] : 1.45);
      if (lim && lim[2] != null) st.a = clamp(st.a, lim[2], lim[3]);
      st.lx = p.x; st.ly = p.y; st.moved = true;
    }
    if (type === "up"){ st.lx = null; st.drag = false; }
  });
}
/* hauteur du canevas : jamais nulle ni infinie, même si la largeur vaut 0 */
function ratioCanvas(c, desk, phone){
  var r0 = c.resize;
  c.resize = function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); c.ratio = w < 480 ? phone : desk; r0(); };
  c.resize();
}
function fixedCanvas(c, hDesk, hPhone){
  var r0 = c.resize;
  c.resize = function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); c.ratio = (w < 480 ? hPhone : hDesk) / w; r0(); };
  c.resize();
}

/* ====================================================================== */
/* 1. Polyosides en 3D : amylose, amylopectine, glycogène, cellulose       */
/* ====================================================================== */
/* Glucopyranose ⁴C₁ idéalisé (Å) : cycle en chaise, substituants équatoriaux (sauf O1 axial pour α).
   Repère local : cycle dans le plan xy, C1 vers +x, C4 vers −x ; z = haut du cycle. */
var GL = (function(){
  var rho = 1.42, z0 = 0.25, A = {C1:0, C2:-60, C3:-120, C4:180, C5:120, O5:60}, S = {C1:-1, C2:1, C3:-1, C4:1, C5:-1, O5:1}, P = {};
  Object.keys(A).forEach(function(k){ P[k] = [rho * Math.cos(A[k] * DEG), rho * Math.sin(A[k] * DEG), z0 * S[k]]; });
  function eq(k){ return nrm([Math.cos(A[k] * DEG), Math.sin(A[k] * DEG), -S[k] * 0.36]); }
  P.O2 = add(P.C2, mul(eq("C2"), 1.43)); P.O3 = add(P.C3, mul(eq("C3"), 1.43)); P.O4 = add(P.C4, mul(eq("C4"), 1.43));
  P.C6 = add(P.C5, mul(eq("C5"), 1.52)); P.O6 = nerf(P.O5, P.C5, P.C6, 1.43, 111, 60);
  function tpl(alpha){
    var Q = {}; for (var k in P) Q[k] = P[k].slice();
    Q.O1 = add(Q.C1, alpha ? [0, 0, -1.43] : mul(eq("C1"), 1.43));
    return Q;
  }
  var T = {a:tpl(true), b:tpl(false)};
  /* pose relative du résidu suivant (côté réducteur) : son O4 est l'O1 du précédent ; φ = O5–C1–O1–C4', ψ = C1–O1–C4'–C3' */
  function link(L, phi, psi){
    var C4n = nerf(L.O5, L.C1, L.O1, 1.43, 117, phi);
    var lc = dist(L.C4, L.C3), an = Math.acos(dot(nrm(sub(L.O4, L.C4)), nrm(sub(L.C3, L.C4)))) / DEG;
    var C3n = nerf(L.C1, L.O1, C4n, lc, an, psi);
    return poseFrom(L.O4, L.C4, L.C3, L.O1, C4n, C3n);
  }
  /* angles choisis pour retrouver 6 glucoses par tour (hélice gauche, amylose V) et une chaîne 2₁ (cellulose) */
  var Ma = link(T.a, 82, 128), Mb = link(T.b, -100, 100);
  return {T:T, Ma:Ma, Mb:Mb, MaInv:pInverse(Ma), MbInv:pInverse(Mb)};
})();
var RING = ["C1", "C2", "C3", "C4", "C5", "O5"];
var PS = {
  amylose:{n:"Amylose (amidon)", alpha:true, Lc:999, nDef:18, iode:"bleu-noir", iodeCol:"#1d2350", forme:"hélice"},
  amylopectine:{n:"Amylopectine (amidon)", alpha:true, Lc:24, nDef:60, iode:"violet-rouge", iodeCol:"#6a2453", forme:"arbre"},
  glycogene:{n:"Glycogène", alpha:true, Lc:12, nDef:48, iode:"brun-rouge", iodeCol:"#8a3a1c", forme:"arbre"},
  cellulose:{n:"Cellulose", alpha:false, Lc:999, nDef:12, iode:"pas de coloration (jaune de l'iode)", iodeCol:"#d7a53a", forme:"droite"}
};
var M_GLC = 180.156, M_H2O = 18.015;
/* construit le polymère : liste de résidus {P (pose), chain, idx, parent, link:"14"|"16"|null, pos:{...}} */
function buildPoly(kind, n){
  var ps = PS[kind], T = ps.alpha ? GL.T.a : GL.T.b, Minv = ps.alpha ? GL.MaInv : GL.MbInv, res = [];
  function place(P, chain, idx, parent, lk){
    var pos = {}; for (var k in T) pos[k] = pApply(P, T[k]);
    var r = {P:P, chain:chain, idx:idx, parent:parent, link:lk, pos:pos, child:null, branches:[]}; res.push(r); return r;
  }
  if (kind === "cellulose"){
    /* trois chaînes parallèles d'un même feuillet, reliées par liaisons H */
    var base = []; var P = P_ID;
    for (var i = 0; i < n; i++){ base.push(P); P = pCompose(P, Minv); }
    var r0 = base[0], rN = base[Math.max(1, n - 1)];
    var c0 = pApply(r0, [0, 0, 0]), c1 = pApply(base[1], [0, 0, 0]), ax = nrm(sub(pApply(base[2] || rN, [0, 0, 0]), c0));
    var nz = nrm(sub(pApply(r0, [0, 0, 1]), c0)); nz = nrm(sub(nz, mul(ax, dot(nz, ax)))); var side = cross(nz, ax);
    for (var ch = 0; ch < 3; ch++){
      var off = add(mul(side, (ch - 1) * 7.1), mul(ax, (ch - 1) * 2.4));
      for (i = 0; i < n; i++){
        var Pi = {R:base[i].R, t:add(base[i].t, off)};
        var r = place(Pi, ch, i, i > 0 ? res[res.length - 1] : null, i > 0 ? "14" : null);
        if (r.parent) r.parent.child = r;
      }
    }
    return res;
  }
  /* chaînes : la chaîne k (k ≥ 1) se greffe en α(1→6) sur la chaîne floor((k−1)/2) */
  var chains = [], left = n, Lc = ps.Lc;
  for (var k = 0; left > 0; k++){ var L = Math.min(Lc, left); chains.push(L); left -= L; }
  var chainRes = [];
  for (k = 0; k < chains.length; k++){
    var list = [], P0;
    if (k === 0) P0 = P_ID;
    else {
      var pc = chainRes[Math.floor((k - 1) / 2)], at = (k - 1) % 2 === 0 ? 2 : 2 + Math.ceil(Lc / 2);
      at = Math.min(at, pc.length - 1);
      var host = pc[at];
      P0 = bestBranch(host, chains[k], res, T, Minv);
      list.parentHost = host;
    }
    var P1 = P0;
    for (var j = 0; j < chains[k]; j++){
      var rj = place(P1, k, j, j > 0 ? list[j - 1] : (k > 0 ? list.parentHost : null), j > 0 ? "14" : (k > 0 ? "16" : null));
      if (j > 0) list[j - 1].child = rj; else if (k > 0) list.parentHost.branches.push(rj);
      list.push(rj); P1 = pCompose(P1, Minv);
    }
    chainRes.push(list);
  }
  return res;
}
/* greffe α(1→6) : on essaie plusieurs torsions et on garde celle qui éloigne le plus la branche du reste */
function bestBranch(host, Lb, res, T, Minv){
  var C5 = host.pos.C5, C6 = host.pos.C6, O6 = host.pos.O6, best = null, bs = -1;
  var others = [], cen = [0, 0, 0]; res.forEach(function(r){ RING.concat(["C6", "O6", "O2", "O3"]).forEach(function(k){ others.push(r.pos[k]); }); });
  others.forEach(function(o){ cen = add(cen, mul(o, 1 / others.length)); });
  for (var ps = -180; ps < 180; ps += 30) for (var ph = -180; ph < 180; ph += 30){
    var C1b = nerf(C5, C6, O6, 1.43, 117, ps), O5b = nerf(C6, O6, C1b, 1.42, 109.5, ph);
    var P = poseFrom(T.O1, T.C1, T.O5, O6, C1b, O5b), mn = 99, Pq = P;
    for (var j = 0; j < Math.min(Lb, 8); j++){
      ["C1", "C3", "C5", "O6", "O2"].forEach(function(k){ var p = pApply(Pq, T[k]); others.forEach(function(o){ var d = dist(p, o); if (d < mn) mn = d; }); });
      Pq = pCompose(Pq, Minv);
    }
    var sc = Math.min(mn, 3.2) * 10 + dist(pApply(Pq, T.C3), cen) * 0.4;
    if (sc > bs){ bs = sc; best = P; }
  }
  return best;
}
/* liste d'atomes et de liaisons d'un polymère construit */
function polyGeom(res, kind){
  var atoms = [], bonds = [], idx = {};
  res.forEach(function(r, i){
    var keys = RING.concat(["O2", "O3", "C6", "O6"]);
    var redEnd = !r.parent;   /* O1 libre : extrémité réductrice */
    if (redEnd || r.link === "14") keys.push("O1");
    if (!r.child) keys.push("O4");   /* extrémité non réductrice : OH en C4 */
    keys.forEach(function(k){ idx[i + ":" + k] = atoms.length; atoms.push({res:i, k:k, el:k[0], p:r.pos[k], bridge:false}); });
  });
  res.forEach(function(r, i){
    function A(k){ return idx[i + ":" + k]; }
    [["C1", "C2"], ["C2", "C3"], ["C3", "C4"], ["C4", "C5"], ["C5", "O5"], ["O5", "C1"], ["C2", "O2"], ["C3", "O3"], ["C5", "C6"], ["C6", "O6"]].forEach(function(b){ bonds.push({a:A(b[0]), b:A(b[1]), res:i}); });
    if (A("O1") != null) bonds.push({a:A("C1"), b:A("O1"), res:i});
    if (A("O4") != null) bonds.push({a:A("C4"), b:A("O4"), res:i});
    if (r.link === "14"){ var j = res.indexOf(r.parent); bonds.push({a:idx[j + ":C4"], b:A("O1"), res:i}); atoms[A("O1")].bridge = "14"; }
    if (r.link === "16"){ var h = res.indexOf(r.parent); bonds.push({a:A("C1"), b:idx[h + ":O6"], res:i}); atoms[idx[h + ":O6"]].bridge = "16"; atoms[idx[h + ":O6"]].bres = i; }
  });
  /* liaisons H (O···O entre 2,5 et 3,1 Å) : intrachaîne O3'···O5 et interchaînes O6···O3 (cellulose) */
  var hb = [];
  if (kind === "cellulose"){
    for (var a = 0; a < atoms.length; a++) for (var b = a + 1; b < atoms.length; b++){
      var A1 = atoms[a], B1 = atoms[b]; if (A1.el !== "O" || B1.el !== "O" || A1.res === B1.res) continue;
      var ra = res[A1.res], rb = res[B1.res], adjacent = ra.parent === rb || rb.parent === ra;
      if (ra.chain === rb.chain && !adjacent) continue;
      if (adjacent && (A1.k === "O1" || B1.k === "O1")) continue;
      var d = dist(A1.p, B1.p); if (d > 2.5 && d < 3.1) hb.push({a:a, b:b, d:d, inter:ra.chain !== rb.chain});
    }
  }
  var ring = res.map(function(r, i){ return RING.map(function(k){ return idx[i + ":" + k]; }); });
  return {atoms:atoms, bonds:bonds, hb:hb, ring:ring, idx:idx};
}
/* axe local des hélices : moyenne glissante des centres de cycles sur 6 résidus d'une même chaîne */
function helixAxis(res){
  var out = [], byChain = {};
  res.forEach(function(r, i){ (byChain[r.chain] = byChain[r.chain] || []).push(i); });
  Object.keys(byChain).forEach(function(c){
    var L = byChain[c]; if (L.length < 7) return;
    for (var j = 0; j + 6 <= L.length; j++){
      var m = [0, 0, 0]; for (var q = 0; q < 6; q++){ var r = res[L[j + q]]; RING.forEach(function(k){ m = add(m, mul(r.pos[k], 1 / 36)); }); }
      out.push({p:m, res:L[j + 5], clen:L.length});
    }
  });
  return out;
}
function polyStats(kind, n){
  var ps = PS[kind], chains = kind === "cellulose" ? 3 : 1, per = n, br = 0;
  if (ps.Lc < 999){ br = Math.ceil(n / ps.Lc) - 1; }
  var links = kind === "cellulose" ? 3 * (n - 1) : n - 1;
  var M = n * M_GLC - (n - 1) * M_H2O;
  return {br:br, links:links, M:M, chains:chains};
}

/* dessin de Haworth (2D) : un glucopyranose vu en perspective ; renvoie les positions utiles */
function haworth(e, x, y, s, o){
  o = o || {};
  var V = {O5:[0.42, -0.34], C1:[0.86, 0.02], C2:[0.46, 0.38], C3:[-0.4, 0.38], C4:[-0.82, 0.02], C5:[-0.38, -0.34]};
  var P = {}; for (var k in V) P[k] = [x + V[k][0] * s, y + V[k][1] * s];
  var ord = ["C1", "C2", "C3", "C4", "C5", "O5"];
  e.save();
  var g = e.createLinearGradient(x, y - s * 0.4, x, y + s * 0.4); g.addColorStop(0, o.fill0 || "#fff7e6"); g.addColorStop(1, o.fill1 || "#f2d9a6");
  e.fillStyle = g; e.beginPath(); ord.forEach(function(k, i){ if (i === 0) e.moveTo(P[k][0], P[k][1]); else e.lineTo(P[k][0], P[k][1]); }); e.closePath(); e.fill();
  e.strokeStyle = "#5b4a2e"; e.lineJoin = "round"; e.lineCap = "round";
  for (var i = 0; i < 6; i++){
    var a = P[ord[i]], b = P[ord[(i + 1) % 6]], front = (ord[i] === "C1" && ord[(i + 1) % 6] === "C2") || (ord[i] === "C2") || (ord[i] === "C3");
    e.lineWidth = front ? Math.max(3, s * 0.09) : 1.6; e.beginPath(); e.moveTo(a[0], a[1]); e.lineTo(b[0], b[1]); e.stroke();
  }
  e.restore();
  var fs = Math.max(9.5, Math.min(12, s * 0.2));
  label(e, "O", P.O5[0], P.O5[1] - 1, {size:fs, col:"#c0392b", weight:800, bg:"rgba(255,255,255,.9)"});
  /* substituants : longueur verticale */
  var d = s * 0.36;
  function sub2(k, up, txt, col){
    var p = P[k], y2 = p[1] + (up ? -d : d);
    e.save(); e.strokeStyle = col || "#5b4a2e"; e.lineWidth = 1.6; e.beginPath(); e.moveTo(p[0], p[1]); e.lineTo(p[0], y2); e.stroke(); e.restore();
    if (txt) label(e, txt, p[0], y2 + (up ? -fs * 0.55 : fs * 0.6), {size:fs, col:col || "#2c3a4e", weight:700});
    return [p[0], y2];
  }
  var out = {P:P, fs:fs, d:d};
  if (!o.noC6) out.C6 = sub2("C5", true, o.c6txt === undefined ? "CH₂OH" : o.c6txt, o.c6col);
  else out.C6 = sub2("C5", true, "", "#5b4a2e");
  sub2("C2", false, o.small ? "" : "OH"); sub2("C3", true, o.small ? "" : "OH");
  out.C1 = sub2("C1", o.c1up, o.c1txt === undefined ? "OH" : o.c1txt, o.c1col);
  out.C4 = sub2("C4", false, o.c4txt === undefined ? "HO" : o.c4txt, o.c4col);
  return out;
}

/* <v8 org-polyosides-3d> */
(function(){
var D = SFA.LX8;
/* refonte vague 11 (01/01/2027), style « labo épuré » : la chaîne de glucoses en très grand et toujours dans son cadre ; dessous, la liaison en gros plan, dont l'oxygène se lève d'un clic (α devient β) ; à la fin, amidon et cellulose face à face */
/* ---- molécules en 3D : billes, bâtons, lobes et nuages, dessinés à la main ; couleurs de nuit comprises ---- */
var RAY = {C:0.47, H:0.31, O:0.47, N:0.47, S:0.58, Zn:0.62, R:0.62, I:0.72};
function tons(dk){ return dk ? {C:"#8794a9", H:"#e6ecf4", O:"#e0574a", N:"#5b8cf0", S:"#dfae35", Zn:"#a08be0", R:"#a08be0", I:"#9a6be0", l:"#9aa7bb"} : {C:"#46546a", H:"#eef2f7", O:"#d6392f", N:"#2f62d8", S:"#d9a520", Zn:"#8672c9", R:"#9a83d6", I:"#7440b8", l:"#8f9bab"}; }
function tourne(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; }
function boule(ctx, x, y, r, col, al){ ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.08, [[0, D.shade(col, 0.66)], [0.42, col], [1, D.shade(col, -0.42)]]); ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.9; ctx.stroke(); ctx.restore(); }
function baton(ctx, x0, y0, x1, y1, w, col, dash){ var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); if (L < 0.5) return; var nx = -dy / L * w / 2, ny = dx / L * w / 2, q = nx + ny < 0 ? 1 : -1, g = ctx.createLinearGradient(x0 + nx * q, y0 + ny * q, x0 - nx * q, y0 - ny * q); g.addColorStop(0, D.shade(col, -0.1)); g.addColorStop(0.3, D.shade(col, 0.5)); g.addColorStop(0.65, col); g.addColorStop(1, D.shade(col, -0.42)); ctx.save(); ctx.strokeStyle = g; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); }
/* boîte à l'écran (en Å) de points [[p, rayon], …] pour plusieurs orientations a et une inclinaison b */
function boite3(L, As, b, per){ per = per == null ? 0.022 : per; var B = [99, -99, 99, -99]; As.forEach(function(a){ L.forEach(function(q){ var r = tourne(q[0], a, b), z = 1 / (1 - r[2] * per), h = q[1] * z; B[0] = Math.min(B[0], r[0] * z - h); B[1] = Math.max(B[1], r[0] * z + h); B[2] = Math.min(B[2], r[1] * z - h); B[3] = Math.max(B[3], r[1] * z + h); }); }); return B; }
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
PS.cellulose.nDef = 8;
SFA.sim({
  id:"org-polyosides-3d", ch:"L16", tag:"Glucides",
  titre:"Amidon, glycogène, cellulose : une liaison change tout",
  resume:"Des glucoses s'accrochent un à un en 3D. Liés en α(1→4), ils s'enroulent en hélice (amidon) ; lève un seul oxygène, et la liaison β(1→4) donne des chaînes droites qui s'accrochent entre elles (cellulose du bois). Avec des branchements α(1→6), tu obtiens l'amylopectine et le glycogène.",
  but:"Choisis le polysaccharide : les glucoses arrivent un à un et se lient en libérant une molécule d'eau (condensation). Glisse sur la chaîne pour la tourner. Dans la carte du bas, clique l'oxygène rouge de la liaison : il passe du bas (α) vers le haut (β), et la chaîne change de forme.",
  aRetenir:"Un polyoside est une chaîne de glucoses unis par des liaisons glycosidiques (acétals) : chaque liaison libère une molécule d'H₂O, donc M = n × 180,16 − (n − 1) × 18,02 g/mol. Avec des liaisons α(1→4), l'O de C1 est axial : la chaîne tourne et s'enroule en hélice gauche d'environ 6 glucoses par tour (amylose de l'amidon). Avec des liaisons β(1→4), l'O de C1 est équatorial : la chaîne reste droite, un glucose sur deux est retourné, et les chaînes parallèles se lient par liaisons H en fibres solides (cellulose). Des branchements α(1→6) donnent l'amylopectine (environ 1 tous les 24 à 30 glucoses) et le glycogène (1 tous les 8 à 12) : plus de branches, donc plus d'extrémités non réductrices pour libérer vite le glucose.",
  piege:"α et β ne désignent pas deux sucres différents : c'est le même D-glucose, seule la position de l'O du carbone anomère C1 change. Nos amylases coupent les liaisons α(1→4) de l'amidon ; aucune de nos enzymes ne coupe les liaisons β(1→4) de la cellulose : on digère l'amidon, pas la cellulose. Et l'eau iodée ne colore en bleu-noir que les longues hélices (amylose) : le glycogène, très ramifié, donne seulement une teinte brun-rouge.",
  build:function(k, S){
    var VH = 620, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), G0 = {}, TF = 31.5, MEM = {}, st = {T:0, sv:1e3, da:0, db:0, drag:false, be:0};
    var AMB = "#dd9426", VEG = "#3a9d5d", ROU = "#d6392f", FUS = "#b0306e", BLH = "#2b7de0";
    var polS = k.seg("Polysaccharide", [["amylose", "amylose"], ["amylopectine", "amylopectine"], ["glycogene", "glycogène"], ["cellulose", "cellulose"]], "amylose", function(v){ stop(); nS.set(PS[v].nDef); st.sv = 1; });
    var nS = k.slider("Nombre de glucoses n", 4, 60, 1, 18, "", function(){ stop(); st.sv = 1e3; });
    k.button("Réassembler", function(){ stop(); st.sv = 1; }, true);
    var atS = k.seg("Atomes", [["cyc", "cycles et ponts O"], ["all", "tous (sauf H)"]], "cyc", function(){ stop(); });
    var ioT = k.toggle("Eau iodée (test de l'amidon)", true, function(){ stop(); }), hbT = k.toggle("Liaisons H (cellulose)", true, function(){ stop(); }), spT = k.toggle("Rotation automatique", true);
    var demo = D.demo(k, start), ro = k.readouts(["Liaison glycosidique", "Glucoses liés", "Liaisons formées · H₂O libérées", "Masse molaire", "Forme", "Eau iodée"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.sv = 1e3; if (polS.value === "cellulose") nS.set(PS.cellulose.nDef); } demo.stop(); }
    function choisir(v){ stop(); polS.set(v); nS.set(PS[v].nDef); st.sv = 1; }
    function start(){ st.da = st.db = 0; atS.set("cyc"); polS.set("amylose"); nS.set(18); drive(0); }
    /* ---- démo : tout vient du temps. sv = nombre de glucoses posés, al opacité, ch chaînes voisines, be position de l'oxygène (0 bas, 1 haut) ---- */
    function drive(t){ var z = st.z = {al:1, ch:1, hb:1, rot:0}, cel = t >= 15.9 && t < 26.4; var v = cel ? "cellulose" : "amylose"; if (polS.value !== v){ polS.set(v); nS.set(cel ? 6 : 18); }
      st.be = D.ease(D.u(t, 14.8, 15.9)) * (t < 26.4 ? 1 : 1);
      if (t < 3.9){ st.sv = 1e3; z.al = 1 - D.u(t, 3.5, 3.9); } else if (t < 15.9){ st.sv = 1 + (t - 3.9) * 3.5; z.al = Math.min(D.u(t, 3.9, 4.2), 1 - D.u(t, 15.3, 15.9)); } else if (t < 26.4){ st.sv = 1 + (t - 15.9) * 3; z.ch = D.ease(D.u(t, 21.4, 23)); z.hb = D.u(t, 23, 23.8); z.al = 1 - D.u(t, 26, 26.4); } else { st.sv = 1e3; z.fin = D.u(t, 26.4, 26.9); } }
    function titre(t){ return D.titre(t, [
      [0, "Amidon, bois : qu'est-ce qui change ?", ""],
      [3.6, "Les glucoses s'accrochent un à un", ["chaque liaison libère une molécule d'eau", "chaque liaison libère une H_{2}O"]],
      [9.5, [["Liaison α : ", D.INK], ["la chaîne s'enroule", D.OTX]], ["son oxygène est en bas ; 6 glucoses par tour", "oxygène en bas ; 6 glucoses par tour"]],
      [14.3, "On lève un seul oxygène", ""],
      [17.6, [["Liaison β : ", D.INK], ["la chaîne reste droite", D.GREEN]], "un glucose sur deux est retourné"],
      [22.2, "Les chaînes s'accrochent", ["par des liaisons H (en bleu) : des fibres solides", "des liaisons H (en bleu) les tiennent"]],
      [26.5, [["Une seule liaison : ", D.INK], ["α", D.OTX], [" ou ", D.INK], ["β", D.GREEN]], ["nos amylases coupent α, pas β", "nos amylases coupent α, pas β"]]]); }
    /* ---- polymère construit une fois : atomes posés avec l'axe de la chaîne à l'horizontale ---- */
    function poly(kind, n){ var key = kind + n; if (MEM[key]) return MEM[key]; var R = buildPoly(kind, n), g = polyGeom(R, kind), AX = helixAxis(R), m = [0, 0, 0], ax = null, rad = 0; g.atoms.forEach(function(a){ m = add(m, mul(a.p, 1 / g.atoms.length)); });
      if (kind === "amylose" || kind === "cellulose"){ var a0 = R[0].pos.C3, a1 = R[kind === "cellulose" ? n - 1 : R.length - 1].pos.C3; if (AX.length > 1){ a0 = AX[0].p; a1 = AX[AX.length - 1].p; } ax = nrm(sub(a1, a0)); }
      var k1 = ax ? cross(ax, [1, 0, 0]) : null, an = ax ? Math.atan2(len(k1), ax[0]) : 0; function po(p){ var q = sub(p, m); return ax && an > 1e-6 ? rotAx(q, k1, an) : q; }
      var P = g.atoms.map(function(a){ return po(a.p); }), C = R.map(function(r, i){ var s = [0, 0, 0]; g.ring[i].forEach(function(j){ s = add(s, mul(P[j], 1 / 6)); }); return s; }); if (kind === "cellulose"){ var ec = sub(C[2 * n], C[0]), g0 = PI / 2 - Math.atan2(ec[2], ec[1]) - PI / 2, rt = function(p){ return [p[0], p[1] * Math.cos(g0) - p[2] * Math.sin(g0), p[1] * Math.sin(g0) + p[2] * Math.cos(g0)]; }; P = P.map(rt); C = C.map(rt); } P.forEach(function(p){ rad = Math.max(rad, len(p)); });
      R.forEach(function(r, i){ r.i = i; }); return (MEM[key] = {R:R, g:g, P:P, C:C, AX:AX.map(function(x){ return {p:po(x.p), res:x.res, clen:x.clen}; }), ax:!!ax, rad:rad, n:n, kind:kind}); }
    function pas(kind){ return kind === "cellulose" ? 4.5 : kind === "amylose" ? 3.2 : 6; }
    /* ---- dessin d'un polymère dans le cadre B ; o = {sv, al, ch, hb, io, a, b, mx} ; renvoie le nombre de glucoses posés ---- */
    function chaine(ctx, B, M0, o){ var cell = M0.kind === "cellulose", dk = D.dk(ctx), sp = o.spin, a = o.a, b = o.b, L = [], c1 = Math.cos(sp), s1 = Math.sin(sp), all = o.tous, tot = M0.R.length, i;
      function tr(p){ return M0.ax ? [p[0], p[1] * c1 - p[2] * s1, p[1] * s1 + p[2] * c1] : [p[0] * c1 + p[2] * s1, p[1], -p[0] * s1 + p[2] * c1]; }
      /* cadre qui contient la molécule entière pendant tout le tour : elle ne sort jamais et ne « respire » pas */
      M0.C.forEach(function(p, j){ if (cell && !o.ch && M0.R[j].chain !== 1) return; if (cell && o.fixe){ L.push([tr(p), 3.0]); return; } for (var q = 0; q < 8; q++){ var w = q * PI / 4, r = M0.ax ? Math.hypot(p[1], p[2]) : Math.hypot(p[0], p[2]); L.push([M0.ax ? [p[0], r * Math.cos(w), r * Math.sin(w)] : [r * Math.cos(w), p[1], r * Math.sin(w)], 2.4]); } });
      var K = camera(boite3(L, [a], b, 0.006), B, a, b, o.mx || 26); K.per = 0.006; var Z = scene3(ctx, K, dk), sc = K.sc, brume = dk ? "#1a2a44" : "#dbe6f3", mn = 99, mx = -99; M0.C.forEach(function(p){ var z = Z.P(tr(p)).z; mn = Math.min(mn, z); mx = Math.max(mx, z); }); function fog(col, z){ return D.mix(col, brume, 0.52 * D.clamp((mx - z) / Math.max(6, mx - mn), 0, 1)); }
      var nS0 = Math.min(tot, Math.floor(o.sv)), fr = o.sv < tot ? o.sv - nS0 : 0, AL = M0.R.map(function(r, j){ var v = j < nS0 ? 1 : j === nS0 && fr > 0.25 ? D.ease((fr - 0.25) / 0.75) : 0; return cell && r.chain !== 1 ? v * o.ch : v; });
      if (cell && o.cent){ var nn = M0.n; AL = M0.R.map(function(r, j){ var q = j - nn; return r.chain === 1 ? (q < Math.floor(o.sv) ? 1 : q === Math.floor(o.sv) && o.sv % 1 > 0.25 ? D.ease((o.sv % 1 - 0.25) / 0.75) : 0) : o.ch; }); }
      var Q3 = M0.P.map(function(p, j){ var ri = M0.g.atoms[j].res, v = AL[ri]; if (v <= 0) return null; var q = p; if (v < 1 && !(cell && M0.R[ri].chain !== 1 && o.cent)){ var cc = M0.C[ri], out = M0.ax ? nrm([1.2, 0.5, 0]) : nrm(cc); q = add(add(rotAx(sub(p, cc), [0.3, 1, 0.2], (1 - v) * 2.4), cc), mul(out, (1 - v) * 9)); } else if (cell && o.cent && M0.R[ri].chain !== 1) q = add(p, [0, 0, 0]); return tr(q); }), col = cell ? VEG : AMB;
      ctx.save(); ctx.globalAlpha *= o.al == null ? 1 : o.al;
      var gd = tot > 44, al0 = ctx.globalAlpha;   /* grandes molécules : atomes de quelques pixels, sans dégradé, pour rester fluide */
      /* ruban qui relie les cycles, puis plaques des cycles */
      M0.R.forEach(function(r, ri){ if (!r.parent || AL[ri] <= 0 || AL[r.parent.i] <= 0) return; var p = Z.P(tr(M0.C[ri])), q = Z.P(tr(M0.C[r.parent.i])), v = Math.min(AL[ri], AL[r.parent.i]), z = (p.z + q.z) / 2; if (v < 0.9 && !(cell && o.cent)) return; var cr = r.link === "16" ? FUS : r.chain > 0 && !cell ? "#d8694f" : col; Z.add(z - 1.4, function(){ ctx.save(); ctx.globalAlpha *= 0.30 * v; D.line(ctx, [[p.x, p.y], [q.x, q.y]], fog(cr, z), Math.max(5, sc * 1.7)); ctx.restore(); }); });
      M0.R.forEach(function(r, ri){ if (AL[ri] <= 0) return; var pts = M0.g.ring[ri].map(function(j){ return Z.P(Q3[j]); }), z = pts.reduce(function(s, p){ return s + p.z / 6; }, 0), cr = fog(r.chain > 0 && !cell ? "#e0715f" : col, z); Z.add(z - 0.3, function(){ ctx.save(); ctx.globalAlpha *= AL[ri] * 0.9; ctx.beginPath(); pts.forEach(function(p, u){ ctx[u ? "lineTo" : "moveTo"](p.x, p.y); }); ctx.closePath(); ctx.fillStyle = D.lin(ctx, pts[3].x, pts[3].y, pts[0].x, pts[0].y, [[0, D.shade(cr, 0.35)], [1, cr]]); ctx.fill(); ctx.restore(); }); });
      function cache(x){ return !all && (x.k === "O2" || x.k === "O3" || x.k === "O6" && !x.bridge || x.k === "O4" && !x.bridge || x.k === "O1" && !x.bridge && M0.R[x.res].parent); }
      M0.g.bonds.forEach(function(w){ var A = M0.g.atoms[w.a], E = M0.g.atoms[w.b]; if (!Q3[w.a] || !Q3[w.b] || cache(A) || cache(E)) return; var v = Math.min(AL[A.res], AL[E.res]), br = A.bridge || E.bridge, z = (Z.P(Q3[w.a]).z + Z.P(Q3[w.b]).z) / 2; if (A.res !== E.res && v < 0.97 && !o.cent) return; if (gd){ var g1 = Z.P(Q3[w.a]), g2 = Z.P(Q3[w.b]), cg = fog(br ? (br === "16" ? FUS : ROU) : dk ? "#9aa7bb" : "#6f7c8e", z); Z.add(z, function(){ ctx.globalAlpha = al0 * v; ctx.strokeStyle = cg; ctx.lineWidth = Math.max(1.2, sc * 0.26); ctx.beginPath(); ctx.moveTo(g1.x, g1.y); ctx.lineTo(g2.x, g2.y); ctx.stroke(); ctx.globalAlpha = al0; }); return; } Z.li(Q3[w.a], Q3[w.b], {al:v, c:fog(br ? (br === "16" ? FUS : ROU) : dk ? "#9aa7bb" : "#6f7c8e", z), w:br ? 1.9 : 1.45, ra:0.1, rb:0.1}); });
      M0.g.atoms.forEach(function(x, j){ if (!Q3[j] || cache(x)) return; var z = Z.P(Q3[j]).z; if (gd){ var g0 = Z.P(Q3[j]), cb = fog(x.el === "O" ? (x.bridge === "16" ? FUS : ROU) : dk ? "#8794a9" : "#4d5a6e", z), rg = (x.bridge ? 0.72 : x.el === "O" ? 0.5 : 0.40) * sc; Z.add(z, function(){ ctx.globalAlpha = al0 * AL[x.res]; D.disc(ctx, g0.x, g0.y, rg, cb); D.disc(ctx, g0.x - rg * 0.3, g0.y - rg * 0.35, rg * 0.35, "rgba(255,255,255,.55)"); ctx.globalAlpha = al0; }); return; } var nv = x.bridge && M0.R[x.res] && !o.cent && Math.abs(o.sv - 0.6 - x.res) < 1 && o.sv < tot + 1; Z.at(Q3[j], x.el, {al:AL[x.res], c:fog(x.el === "O" ? (x.bridge === "16" ? FUS : ROU) : dk ? "#8794a9" : "#4d5a6e", z), r:x.bridge ? 0.72 : x.el === "O" ? 0.5 : 0.40, halo:nv ? "#ffc23c" : null}); });
      if (cell && o.hb > 0) M0.g.hb.forEach(function(h){ if (!Q3[h.a] || !Q3[h.b]) return; var p = Z.P(Q3[h.a]), q = Z.P(Q3[h.b]), v = Math.min(AL[M0.g.atoms[h.a].res], AL[M0.g.atoms[h.b].res]) * (h.inter ? o.hb : o.hb * 0.8); Z.add((p.z + q.z) / 2 + 0.3, function(){ ctx.save(); ctx.globalAlpha *= v; D.line(ctx, [[p.x, p.y], [q.x, q.y]], h.inter ? BLH : "#25a5a5", Math.max(2, sc * 0.26), [Math.max(2.5, sc * 0.3), Math.max(2.5, sc * 0.28)]); ctx.restore(); }); });
      /* iode : chaîne logée dans le creux des longues hélices */
      if (o.io && !cell) M0.AX.forEach(function(x, j){ if (j % 2 || x.clen < 18 || AL[x.res] < 1) return; var p = Z.P(tr(x.p)); Z.at(tr(x.p), "I", {r:1.05, c:fog("#7440b8", p.z)}); });
      Z.fin();
      /* eau libérée à chaque liaison formée */
      if (!o.cent) for (i = 1; i < Math.min(tot, nS0 + 1); i++){ var age = (o.sv - i) / o.pas; if (age < 0 || age > 1.7 || !M0.R[i].parent) continue; var j0 = M0.g.idx[(M0.R[i].link === "16" ? M0.R[i].parent.i + ":O6" : i + ":O1")]; if (j0 == null || !Q3[j0]) continue; var p0 = Z.P(Q3[j0]), h1 = Math.sin(i * 12.99) * 43758.5; h1 -= Math.floor(h1); var w = -PI / 2 + (h1 - 0.5) * 1.3, d = 16 + 62 * age, x = p0.x + Math.cos(w) * d, y = p0.y + Math.sin(w) * d, ro2 = Math.max(8, sc * 0.55), y1 = Math.max(B[1] - 6 + ro2, y); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= Math.min(1, age * 6) * (1 - D.u(age, 0.9, 1.7)); boule(ctx, x - ro2 * 0.85, y1 + ro2 * 0.62, ro2 * 0.6, dk ? "#e6ecf4" : "#eef2f7"); boule(ctx, x + ro2 * 0.85, y1 + ro2 * 0.62, ro2 * 0.6, dk ? "#e6ecf4" : "#eef2f7"); boule(ctx, x, y1, ro2, dk ? "#e0574a" : ROU); ctx.restore(); }); }
      ctx.restore(); return Math.min(tot, nS0); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), O = G0.o, sO = O && Math.hypot(p.x - O[0], p.y - O[1]) < 30, sc = D.inBox(G0.R, p); if (type === "move"){ c.cv.style.cursor = sO ? "pointer" : sc ? "grab" : "default"; return; }
      if (type === "down"){ if (sO) choisir(polS.value === "cellulose" ? "amylose" : "cellulose"); else if (sc){ st.drag = true; st.lx = p.x; st.ly = p.y; } } if (type === "drag" && st.drag){ st.da += (p.x - st.lx) * 0.010; st.db = D.clamp(st.db + (p.y - st.ly) * 0.010, -1.4, 1.2); st.lx = p.x; st.ly = p.y; } if (type === "up") st.drag = false; render(); });
    /* ---- la liaison en gros plan (Haworth) ---- */
    var HV = {O5:[0.42, -0.34], C1:[0.86, 0.02], C2:[0.46, 0.38], C3:[-0.4, 0.38], C4:[-0.82, 0.02], C5:[-0.38, -0.34]}, HO = ["C1", "C2", "C3", "C4", "C5", "O5"];
    function cycle(ctx, x, y, s, col, no){ var dk = D.dk(ctx), P = {}, h; for (h in HV) P[h] = [x + HV[h][0] * s, y + HV[h][1] * s]; D.raw(ctx, function(){ var t = dk ? "#dbe5f4" : "#33445c"; ctx.beginPath(); HO.forEach(function(z, i){ ctx[i ? "lineTo" : "moveTo"](P[z][0], P[z][1]); }); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, y - s * 0.4, 0, y + s * 0.4, [[0, D.rgba(col, dk ? 0.28 : 0.16)], [1, D.rgba(col, dk ? 0.62 : 0.55)]]); ctx.fill(); HO.forEach(function(z, i){ var a = P[z], b = P[HO[(i + 1) % 6]]; D.line(ctx, [a, b], t, z === "C1" || z === "C2" || z === "C3" ? Math.max(3.5, s * 0.085) : 2); });
        var l = s * 0.30; (no || []).concat([["C5", -1], ["C2", 1], ["C3", -1]]).forEach(function(z){ D.line(ctx, [P[z[0]], [P[z[0]][0], P[z[0]][1] + z[1] * l]], t, 2); }); }); D.T(ctx, "O", P.O5[0], P.O5[1], {s:15, w:800, c:D.RED, halo:true, hw:6}); return P; }
    function gros(ctx, W, yB, kind, be, on){ var mob = W < 420, bra = kind === "amylopectine" || kind === "glycogene", s = mob ? 62 : 72, cy = yB + 90, l = s * 0.30, col = D.mix(AMB, VEG, be);
      if (!bra){ var xa = W / 2 - s * 1.34, xb = W / 2 + s * 1.34, A = cycle(ctx, xa, cy, s, col), E = cycle(ctx, xb, cy, s, col), y1 = D.lerp(A.C1[1] + l, A.C1[1] - l, be), y2 = E.C4[1] + l, ox = W / 2, oy = D.lerp(cy + l + 10, cy + 1, be); D.raw(ctx, function(){ D.line(ctx, [A.C1, [A.C1[0], y1], [ox, oy], [E.C4[0], y2], E.C4], D.nt(ctx, ROU), 3.4); }); D.T(ctx, "C1", A.C1[0] - 17, A.C1[1] - 1, {s:13, w:800, c:D.MUT}); D.T(ctx, "C4", E.C4[0] + 17, E.C4[1] - 1, {s:13, w:800, c:D.MUT}); D.raw(ctx, function(){ boule(ctx, ox, oy, 13, D.dk(ctx) ? "#e0574a" : ROU); D.T(ctx, "O", ox, oy + 0.5, {s:15, w:800, c:"#ffffff"}); }); if (!on) D.appel(ctx, ox, oy, 14, ROU, st.T); G0.o = [ox, oy];
        var fl = on ? 0 : 1; if (fl) D.T(ctx, be < 0.5 ? "clique : lève l'oxygène" : "clique : baisse l'oxygène", W / 2, yB + 151, {s:13.5, w:700, c:D.MUT}); D.T(ctx, be < 0.5 ? "liaison α(1→4)" : "liaison β(1→4)", 24, yB + 19, {s:16, w:800, a:"left", c:be < 0.5 ? D.OTX : D.GREEN}); D.T(ctx, be < 0.5 ? "oxygène en bas" : "oxygène en haut", W - 24, yB + 19, {s:14.5, w:800, a:"right", c:D.RED}); }
      else { G0.o = null; s = mob ? 54 : 60; var xh = W / 2 - s * 1.15, yh = yB + 69, xc = W / 2 + s * 1.15, yc = yB + 117, H = cycle(ctx, xh, yh, s, "#e0715f"), K = cycle(ctx, xc, yc, s, AMB), c6 = [K.C5[0], K.C5[1] - s * 0.42], ob = [(H.C1[0] + c6[0]) / 2 + 2, Math.max(H.C1[1] + s * 0.30, c6[1]) - 1]; D.raw(ctx, function(){ D.line(ctx, [H.C1, [H.C1[0], H.C1[1] + s * 0.28], ob, c6, K.C5], D.nt(ctx, FUS), 3.4); boule(ctx, ob[0], ob[1], 11, D.dk(ctx) ? "#d9649c" : FUS); D.T(ctx, "O", ob[0], ob[1] + 0.5, {s:13.5, w:800, c:"#ffffff"}); }); D.T(ctx, "C6", c6[0] + 15, c6[1] - 4, {s:13, w:800, c:D.MUT, a:"center", halo:true}); D.T(ctx, "C1", H.C1[0] - 17, H.C1[1] - 1, {s:13, w:800, c:D.MUT}); D.T(ctx, "branchement α(1→6)", 24, yB + 19, {s:16, w:800, a:"left", c:D.nt(ctx, FUS) === FUS ? FUS : FUS}); D.T(ctx, mob ? "la branche" : "la branche", 24, yh + s * 0.38 + 30, {s:13.5, w:700, a:"left", c:D.MUT}); D.T(ctx, "la chaîne", W - 24, yc - s * 0.34 - 20, {s:13.5, w:700, a:"right", c:D.MUT}); } }
    function mille(v){ return D.fx(v, 0); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, kind = polS.value, n = Math.round(nS.value), ps = PS[kind], cell = kind === "cellulose", court = (kind === "amylose" || kind === "amylopectine") && n < 18, M0 = poly(kind, n), tot = M0.R.length, z = on ? st.z : {al:1, ch:1, hb:hbT.value ? 1 : 0}, sp = st.T * (cell ? 0 : 0.42) * (spT.value ? 1 : 0), fin = on && t >= 26.4;
      if (!on) st.be += ((cell ? 1 : 0) - st.be) * 0.16; var nb = cell && on && !fin ? Math.min(n, Math.floor(st.sv)) : Math.min(tot, Math.floor(st.sv)), stt = polyStats(kind, n);
      if (on){ var h = titre(t); tete(ctx, W, h[1], h[2], h[3]); }
      else { var pos = nb < tot, TT = {amylose:[["Amylose : ", "une hélice"], ["α(1→4) : environ 6 glucoses par tour", "environ 6 glucoses par tour"]], amylopectine:[["Amylopectine : ", stt.br ? "un arbre" : "sans branche"], !stt.br ? ["il faut plus de " + PS.amylopectine.Lc + " glucoses pour un branchement ici", "ajoute des glucoses"] : ["un branchement α(1→6) tous les " + PS.amylopectine.Lc + " glucoses ici", "α(1→6) tous les " + PS.amylopectine.Lc + " glucoses"]], glycogene:[["Glycogène : ", stt.br ? "très ramifié" : "sans branche"], !stt.br ? ["il faut plus de " + PS.glycogene.Lc + " glucoses pour un branchement ici", "ajoute des glucoses"] : ["un branchement α(1→6) tous les " + PS.glycogene.Lc + " glucoses ici", "α(1→6) tous les " + PS.glycogene.Lc + " glucoses"]], cellulose:[["Cellulose : ", "chaînes droites"], ["β(1→4), et des liaisons H entre les chaînes", "liées entre elles par liaisons H"]]}[kind]; D.head(ctx, W, [[TT[0][0], D.INK], [TT[0][1], cell ? D.GREEN : D.OTX]], pos ? "assemblage : " + nb + " glucoses sur " + tot : TT[1], null, 1); }
      /* ---- la scène ---- */
      var yA = 90, hA = 330, R = G0.R = [10, yA, W - 10, yA + hA], a = -0.42 + st.da + 0.06 * Math.sin(st.T * 0.5), b = 0.26 + st.db; fondScene(ctx, W, yA, hA, dk); ctx.save(); D.rr(ctx, 11, yA + 1, W - 22, hA - 2, 11); ctx.clip();
      if (fin){ var m = yA + hA / 2, xb = W * (mob ? 0.63 : 0.66); ctx.save(); ctx.globalAlpha = z.fin; D.raw(ctx, function(){ D.line(ctx, [[26, m], [W - 26, m]], dk ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.14)", 1.4); });
        [["amylose", 18, [20, yA + 12, xb, m - 10], "amidon", "α : hélice", "digéré", D.OTX], ["cellulose", 6, [20, m + 12, xb, yA + hA - 12], "bois, coton", "β : droite", "non digéré", D.GREEN]].forEach(function(g, j){ chaine(ctx, g[2], poly(g[0], g[1]), {sv:1e3, ch:1, hb:1, al:1, a:a, b:j ? 0.15 + 0.3 * Math.sin(st.T * 0.6) : b, spin:j ? 0 : st.T * 0.42, pas:3, fixe:j}); var x = xb + 12, y = yA + hA * (0.25 + 0.5 * j); D.fit(ctx, g[3], x, y - 27, W - 22 - x, {s:mob ? 16 : 20, w:800, a:"left"}); D.fit(ctx, g[4], x, y + 1, W - 22 - x, {s:mob ? 17.5 : 22, w:800, a:"left", c:g[6]}); D.fit(ctx, g[5], x, y + 28, W - 22 - x, {s:mob ? 15 : 18, w:800, a:"left", c:D.MUT}); }); ctx.restore(); }
      else { var box = [18, yA + 38, W - 18, yA + hA - 32]; chaine(ctx, box, M0, {sv:st.sv, al:z.al, ch:z.ch, hb:z.hb * (hbT.value || on ? 1 : 0), a:a, b:cell ? 0.20 + st.db + 0.45 * Math.sin(st.T * 0.45) : b, spin:sp, pas:on ? 3.5 : pas(kind), tous:atS.value === "all", io:!on && ioT.value, cent:cell && on, fixe:cell});
        D.T(ctx, on ? (cell ? "cellulose" : "amylose de l'amidon") : cell ? "3 × " + n + " glucoses" : nb + " glucoses", 24, yA + 20, {s:15.5, w:800, a:"left"}); if (on && t > 3.9 && !cell) D.T(ctx, nb + (nb > 1 ? " glucoses" : " glucose"), W - 24, yA + 20, {s:15.5, w:800, a:"right", c:D.OTX});
        if (!on && ioT.value){ var ci = court ? "#d7a53a" : ps.iodeCol, ti = court ? (mob ? "iode : reste jaune" : "trop courte : l'iode reste jaune") : mob ? {amylose:"iode : bleu-noir", amylopectine:"iode : violet-rouge", glycogene:"iode : brun-rouge", cellulose:"iode : reste jaune"}[kind] : {amylose:"eau iodée : bleu-noir", amylopectine:"eau iodée : violet-rouge", glycogene:"eau iodée : brun-rouge", cellulose:"eau iodée : reste jaune"}[kind], wi = D.T(ctx, ti, W - 24, yA + 20, {s:14, w:800, a:"right", c:D.MUT}); D.raw(ctx, function(){ D.disc(ctx, W - 24 - wi - 13, yA + 20, 7.5, ci); ctx.strokeStyle = dk ? "#dbe5f4" : "#ffffff"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(W - 24 - wi - 13, yA + 20, 7.5, 0, 7); ctx.stroke(); }); }
        D.T(ctx, "glisse pour tourner", W - 24, yA + hA - 16, {s:12.6, w:700, a:"right", c:D.MUT}); D.T(ctx, "C gris, O rouge ; H absents", 24, yA + hA - 16, {s:12.6, w:700, a:"left", c:D.MUT}); }
      ctx.restore();
      /* ---- carte : la liaison ---- */
      var yB = 428, hB = 182; D.card(ctx, 10, yB, W - 20, hB); if (fin) deux(ctx, W, yB); else gros(ctx, W, yB, kind, st.be, on);
      var nb2 = cell ? Math.min(nb, n) : nb, li = cell ? (on && !fin ? Math.max(0, nb - 1) : Math.max(0, nb - Math.ceil(nb / n))) : Math.max(0, nb - 1), txt = li + " liaison" + (li > 1 ? "s" : "") + ", " + li + " H_{2}O libérée" + (li > 1 ? "s" : ""); if (!fin) D.T(ctx, txt, W / 2, yB + hB - 12, {s:14, w:800, c:D.BLUE});
      V.end();
      /* ---- cases et note ---- */
      var brn = 0; if (!cell) M0.R.forEach(function(r, j){ if (j < nb && r.link === "16") brn++; }); var nM = cell ? Math.min(n, nb) : nb, Mn = nM > 0 ? nM * M_GLC - (nM - 1) * M_H2O : 0;
      ro.set(0, fin ? "α(1→4) ou β(1→4)" : cell ? "β(1→4)" : kind === "amylose" ? "α(1→4)" : "α(1→4) + α(1→6)"); ro.set(1, fin ? "18 · 3 chaînes de 6" : cell ? (on ? nb + " par chaîne" : nb + " (3 chaînes de " + n + ")") : nb + " / " + tot); ro.set(2, fin ? "17 · 17 et 15 · 15" : li + " · " + li + (brn ? " (dont " + brn + " α(1→6))" : "")); ro.set(3, fin ? "2 937 et 991 g/mol" : mille(Mn) + " g/mol" + (cell ? " par chaîne" : "")); ro.set(4, fin ? "hélice ou chaîne droite" : kind === "amylose" ? "hélice : " + F(n / 6, 1) + (n < 12 ? " tour ≈ " : " tours ≈ ") + F(n / 6 * 0.8, 1) + " nm" : cell ? "droite : ≈ " + F(n * 0.528, 1) + " nm" : stt.br + " branche" + (stt.br > 1 ? "s" : "") + " α(1→6) · " + F(100 * stt.br / n, 1) + " %"); ro.set(5, fin ? "bleu-noir ou jaune" : court ? "chaîne trop courte : reste jaune" : ps.iode);
      var msg = {amylose:"α(1→4) : l'O qui part de C1 est axial (vers le bas du cycle). Chaque liaison fait tourner la chaîne d'environ 60° : six glucoses font un tour d'hélice gauche (pas ≈ 0,8 nm), creuse au centre. Les ions polyiodure s'y alignent (en violet) : c'est la couleur bleu-noir du test à l'eau iodée.", amylopectine:"Amylopectine : des chaînes α(1→4) en hélice, reliées par un branchement α(1→6) environ tous les 24 à 30 glucoses (ici une branche toutes les " + PS.amylopectine.Lc + "). L'amidon des plantes, c'est 20 à 30 % d'amylose et 70 à 80 % d'amylopectine.", glycogene:"Glycogène : la réserve de glucose du foie et des muscles. Même liaison α(1→4) que l'amidon, mais un branchement α(1→6) tous les 8 à 12 glucoses (ici une branche toutes les " + PS.glycogene.Lc + ") : une boule compacte avec beaucoup d'extrémités non réductrices, où les enzymes détachent le glucose en même temps.", cellulose:"β(1→4) : l'O qui part de C1 est équatorial. La chaîne reste droite et chaque glucose est retourné de 180° par rapport au précédent. Dans la carte, les deux cycles sont dessinés dans le même sens (écriture de Haworth). Liaisons H dans la chaîne (O3–H···O5, en turquoise) et entre chaînes voisines (par exemple O6–H···O3, en bleu) : les chaînes forment des feuillets puis des fibres très solides (bois, coton)."}[kind];
      if (stt.br) msg += " Ici : " + stt.br + " branchement" + (stt.br > 1 ? "s" : "") + " pour " + n + " glucoses, donc " + (stt.br + 1) + " extrémités non réductrices et une seule extrémité réductrice."; if (cell && !on) msg += " Ici : 3 chaînes de " + n + " glucoses, " + M0.g.hb.filter(function(q){ return q.inter; }).length + " liaisons H entre chaînes et " + M0.g.hb.filter(function(q){ return !q.inter; }).length + " dans les chaînes."; if (fin) msg = "Même glucose, même masse par maillon : seule la position de l'oxygène de C1 change. Les amylases coupent les liaisons α(1→4) ; aucune enzyme humaine ne coupe les β(1→4) de la cellulose.";
      nt(msg + " <i>Modèle idéalisé : glucoses en chaise ⁴C₁ ; H non représentés ; les grandes molécules réelles comptent des milliers de glucoses.</i>", "ok");
    }
    /* conclusion : les deux liaisons côte à côte */
    function deux(ctx, W, yB){ var mob = W < 420, s = mob ? 30 : 42, l = s * 0.34; [[W * 0.27, 0, "α", "oxygène en bas", AMB, D.OTX], [W * 0.73, 1, "β", "oxygène en haut", VEG, D.GREEN]].forEach(function(g){ var cy = yB + 92, A = cycle2(ctx, g[0] - s * 1.36, cy, s, g[4]), E = cycle2(ctx, g[0] + s * 1.36, cy, s, g[4]), y1 = g[1] ? A.C1[1] - l : A.C1[1] + l, oy = g[1] ? cy + 1 : cy + l + 8; D.raw(ctx, function(){ D.line(ctx, [A.C1, [A.C1[0], y1], [g[0], oy], [E.C4[0], E.C4[1] + l], E.C4], D.nt(ctx, ROU), 3); boule(ctx, g[0], oy, mob ? 9 : 11, D.dk(ctx) ? "#e0574a" : ROU); }); D.T(ctx, "liaison " + g[2], g[0], yB + 30, {s:mob ? 18 : 21, w:800, c:g[5]}); D.T(ctx, g[3], g[0], yB + 152, {s:mob ? 14.5 : 16.5, w:800, c:D.RED}); }); D.raw(ctx, function(){ D.line(ctx, [[W / 2, yB + 18], [W / 2, yB + 164]], D.dk(ctx) ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.14)", 1.4); }); }
    function cycle2(ctx, x, y, s, col){ var dk = D.dk(ctx), P = {}, h; for (h in HV) P[h] = [x + HV[h][0] * s, y + HV[h][1] * s]; D.raw(ctx, function(){ var t = dk ? "#dbe5f4" : "#33445c"; ctx.beginPath(); HO.forEach(function(z, i){ ctx[i ? "lineTo" : "moveTo"](P[z][0], P[z][1]); }); ctx.closePath(); ctx.fillStyle = D.rgba(col, 0.42); ctx.fill(); HO.forEach(function(z, i){ D.line(ctx, [P[z], P[HO[(i + 1) % 6]]], t, z === "C1" || z === "C2" || z === "C3" ? 3.4 : 1.8); }); D.disc(ctx, P.O5[0], P.O5[1], 3.6, D.nt(ctx, ROU)); }); return P; }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.sv < 900) st.sv += dt * pas(polS.value); render(); }).play();
  }
});
})();
/* </v8 org-polyosides-3d> */

/* ====================================================================== */
/* 2. Électrophorèse des acides aminés sur papier                         */
/* ====================================================================== */
var AA = [
  {id:"Asp", n:"acide aspartique", ac:[1.88, 3.65], ba:[9.60], col:"#2f6fd6"},
  {id:"Gly", n:"glycine", ac:[2.34], ba:[9.60], col:"#2b9a52"},
  {id:"Lys", n:"lysine", ac:[2.18], ba:[8.95, 10.53], col:"#e0801a"}
];
/* charge nette moyenne (Henderson–Hasselbalch) */
function netQ(a, pH){
  var q = 0;
  a.ba.forEach(function(p){ q += 1 / (1 + Math.pow(10, pH - p)); });
  a.ac.forEach(function(p){ q -= 1 / (1 + Math.pow(10, p - pH)); });
  return q;
}
/* pI : on cherche q = 0 par dichotomie */
function pIof(a){ var lo = 0, hi = 14; for (var i = 0; i < 60; i++){ var m = (lo + hi) / 2; if (netQ(a, m) > 0) lo = m; else hi = m; } return (lo + hi) / 2; }
/* pI : moyenne des deux pKa qui encadrent la forme de charge nulle (on vérifie que q(pI) ≈ 0) */
AA[0].pI = (1.88 + 3.65) / 2; AA[1].pI = (2.34 + 9.60) / 2; AA[2].pI = (8.95 + 10.53) / 2;
function F2up(x){ return F(x + 1e-9, 2); }
/* forme majoritaire au pH donné */
function majForm(a, pH){
  var cooh = pH < a.ac[0], nh3 = pH < a.ba[0];
  var C = cooh ? "COOH" : "COO⁻", N = nh3 ? "⁺H₃N" : "H₂N";
  if (a.id === "Gly") return N + "–CH₂–" + C;
  if (a.id === "Asp") return N + "–CH(" + (pH < a.ac[1] ? "CH₂COOH" : "CH₂COO⁻") + ")–" + C;
  return N + "–CH(" + (pH < a.ba[1] ? "(CH₂)₄NH₃⁺" : "(CH₂)₄NH₂") + ")–" + C;
}
var EP = {K:5.5, U0:200, T0:60, HALF:11.6};   /* cm par unité de charge pour 60 min à 200 V ; demi-bande utile */
function epDist(q, U, tmin){ return EP.K * q * (U / EP.U0) * (tmin / EP.T0); }

SFA.sim({
  id:"org-electrophorese-acides-amines", ch:"L13", tag:"Acides aminés",
  titre:"Électrophorèse des acides aminés",
  resume:"Une bande de papier imbibée de tampon relie deux électrodes. On dépose l'acide aspartique, la glycine, la lysine et leur mélange, on règle le pH et on allume : chaque tache file vers l'anode ou la cathode selon sa charge nette, ou reste sur place à son pI.",
  but:"Règle le pH du tampon (ou glisse sur le graphique du bas) puis regarde les taches migrer : vers l'anode (+) si l'acide aminé est chargé négativement, vers la cathode (−) s'il est chargé positivement. Au pI, la charge nette est nulle et la tache ne bouge pas. Glisse sur le montage pour le tourner ; touche une tache pour voir la forme majoritaire.",
  aRetenir:"Un acide aminé porte des groupes acides (COOH) et basiques (NH₂). À un pH donné, chaque groupe est plus ou moins protoné (Henderson–Hasselbalch) : la charge nette q varie de +1 ou +2 en milieu très acide à −1 ou −2 en milieu très basique. Au point isoélectrique pI, q = 0 : pas de migration. Si pH < pI, q > 0 : la molécule va vers la cathode (−) ; si pH > pI, q < 0 : elle va vers l'anode (+). Pour un acide aminé à chaîne latérale neutre, pI = (pKa₁ + pKa₂)/2 ; pour Asp, moyenne des deux pKa acides (pI 2,77) ; pour Lys, moyenne des deux pKa des amines (pI 9,74).",
  piege:"Au pI, l'acide aminé n'est pas « sans charge » : il est surtout sous forme d'amphion (zwitterion) +H₃N–CH(R)–COO⁻, avec une charge + et une charge − (pour Lys, le + est sur la chaîne latérale). C'est la charge nette qui est nulle. Et l'anode est l'électrode positive : ce sont les espèces négatives (anions) qui y vont.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:0.72}); ratioCanvas(c, 0.72, 0.8);
    var g = k.canvas(190); fixedCanvas(g, 200, 210);
    var st = {a:-0.18, b:0.78, pH:6, U:200, tmin:0, on:true, hold:0, t:0, bub:[], hover:null, ended:false, sc:null};
    var pHS = k.slider("pH du tampon", 1, 13, 0.05, 6, "", function(v){ st.pH = v; restart(); });
    var US = k.slider("Tension du générateur", 100, 300, 10, 200, "V", function(v){ st.U = v; });
    k.button("Allumer / couper le courant", function(){ if (st.ended){ restart(); } else st.on = !st.on; }, true);
    k.button("Nouvelle bande", function(){ restart(); });
    var ninT = k.toggle("Révéler à la ninhydrine (taches violettes)", false);
    var ro = k.readouts(["pH · temps", "Asp (pI " + F2up(AA[0].pI) + ")", "Gly (pI " + F2up(AA[1].pI) + ")", "Lys (pI " + F2up(AA[2].pI) + ")"]);
    var nt = k.note("", "ok");
    function restart(){ st.tmin = 0; st.ended = false; st.on = true; st.bub = []; }
    var LANES = [{z:-4.2, aa:[0], n:"Asp"}, {z:-1.4, aa:[1], n:"Gly"}, {z:1.4, aa:[2], n:"Lys"}, {z:4.2, aa:[0, 1, 2], n:"mélange"}];
    var spots = [];
    function spotList(){
      var out = [];
      LANES.forEach(function(L, li){ L.aa.forEach(function(ai){
        var q = netQ(AA[ai], st.pH), d = epDist(q, st.U, st.tmin), off = Math.abs(d) > EP.HALF;
        out.push({lane:li, ai:ai, q:q, d:d, x:clamp(d, -EP.HALF - 0.6, EP.HALF + 0.6), z:L.z, off:off, r:0.62 + 0.35 * Math.sqrt(st.tmin / 60)});
      }); });
      return out;
    }
    /* souris : glisser = tourner ; toucher une tache = forme majoritaire */
    st.hit = function(type, p){
      if (type === "down" || type === "move"){
        var best = null, bd = 18;
        spots.forEach(function(s){ if (s.px == null) return; var d = Math.hypot(p.x - s.px, p.y - s.py); if (d < bd){ bd = d; best = s; } });
        st.hover = best ? {lane:best.lane, ai:best.ai} : (type === "down" ? null : st.hover && type === "move" && !st.drag ? null : st.hover);
      }
      return false;
    };
    viewDrag(c, st, [0.45, 1.35, -0.6, 0.6]);
    g.pointer(function(type, p){
      if (type === "down" || type === "drag"){ var ax = g.ax; if (!ax) return; var v = clamp(Math.round(ax.iX(p.x) * 20) / 20, 1, 13); st.pH = v; pHS.set(v); restart(); k.redraw(); }
    });
    var bubSeed = seeded(200, 5), bi = 0;
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.on && !st.ended){
        st.tmin = Math.min(60, st.tmin + dt * 4.5);
        if (st.tmin >= 60){ st.ended = true; st.on = false; st.hold = 6; }
        /* bulles : H₂ à la cathode (deux fois plus) et O₂ à l'anode */
        var rate = 14 * st.U / 200;
        for (var q = 0; q < 3; q++) if (Math.random() < dt * rate){
          var r = bubSeed[bi++ % 200], cath = Math.random() < 2 / 3;
          st.bub.push({x:(cath ? 17 : -17) + (r.v - 0.5) * 0.6, y:1.2, z:(r.x - 0.5) * 11, vy:2 + r.y * 1.5, r:0.12 + r.r * 0.02, cath:cath});
        }
      }
      if (st.ended && st.auto !== false){ st.hold -= dt; if (st.hold <= 0) restart(); }
      st.bub = st.bub.filter(function(b){ b.y += b.vy * dt; b.x += Math.sin(st.t * 3 + b.z) * 0.02; return b.y < 4.1; });
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480;
      c.clear();
      /* mur du labo */
      var wall = ctx.createLinearGradient(0, 0, 0, H); wall.addColorStop(0, "#eef2f7"); wall.addColorStop(1, "#dfe5ee"); ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
      var V = {a:st.a, b:st.b, sc:1, cx:0, cy:0, cam:140};
      /* cadrage : boîte englobante du montage */
      var bb = [[-21, 0, -18], [21, 0, -18], [-21, 0, 8], [21, 0, 8], [-21, 9, -18], [21, 9, -18], [-21, 7.5, 8], [21, 7.5, 8]], mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9;
      bb.forEach(function(p){ var o = proj(p, V); mnx = Math.min(mnx, o.x); mxx = Math.max(mxx, o.x); mny = Math.min(mny, o.y); mxy = Math.max(mxy, o.y); });
      var top = ph ? 34 : 34, scT = Math.min((W - 16) / (mxx - mnx), (H - top - 10) / (mxy - mny));
      st.sc = st.sc ? st.sc + (scT - st.sc) * 0.2 : scT;
      V.sc = st.sc; V.cx = W / 2 - (mnx + mxx) / 2 * st.sc; V.cy = top + (H - top - 10) / 2 - (mny + mxy) / 2 * st.sc;
      function P(x, y, z){ return proj([x, y, z], V); }
      function poly(pts, fill, stroke, alpha, lw){
        ctx.save(); if (alpha != null) ctx.globalAlpha = alpha; ctx.beginPath();
        pts.forEach(function(p, i){ var o = p.x != null ? p : P(p[0], p[1], p[2]); if (i === 0) ctx.moveTo(o.x, o.y); else ctx.lineTo(o.x, o.y); });
        ctx.closePath(); if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); } ctx.restore();
      }
      var LIGHT = nrm([-0.4, 0.85, 0.5]);
      function faceCol(base, n){ var l = clamp(dot(n, LIGHT), -1, 1); return shade(base, l > 0 ? 0.25 * l : 0.35 * l); }
      function facing(n){ var r = rot3(n, V.a, V.b); return r[2] > 0; }
      /* boîte : faces visibles (opaque) ou toutes (translucide, arrière puis avant) */
      function boxFaces(x0, x1, y0, y1, z0, z1){
        return [
          {n:[0, 1, 0], p:[[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]},
          {n:[0, -1, 0], p:[[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]},
          {n:[0, 0, 1], p:[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]},
          {n:[0, 0, -1], p:[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]},
          {n:[1, 0, 0], p:[[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]},
          {n:[-1, 0, 0], p:[[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]]}
        ];
      }
      function solid(x0, x1, y0, y1, z0, z1, col, edge){
        boxFaces(x0, x1, y0, y1, z0, z1).forEach(function(f){ if (facing(f.n)) poly(f.p, faceCol(col, f.n), edge || shade(col, -0.3), 1, 0.8); });
      }
      /* paillasse */
      var bench = [[-30, 0, -24], [30, 0, -24], [30, 0, 14], [-30, 0, 14]].map(function(p){ return P(p[0], p[1], p[2]); });
      var bg2 = ctx.createLinearGradient(0, bench[0].y, 0, bench[2].y); bg2.addColorStop(0, "#c9b28c"); bg2.addColorStop(1, "#a88b60");
      poly(bench, bg2, "#8d744f", 1, 1);
      ctx.save(); ctx.globalAlpha = 0.18; ctx.strokeStyle = "#6f5634"; ctx.lineWidth = 1;
      for (var zz = -22; zz < 14; zz += 4){ var a1 = P(-30, 0, zz), b1 = P(30, 0, zz + 1.2); ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(b1.x, b1.y); ctx.stroke(); }
      ctx.restore();
      /* ombres */
      poly([[-19.5, 0.01, -7.5], [20.5, 0.01, -7.5], [21, 0.01, 8], [-19, 0.01, 8]], "rgba(40,30,15,.22)");
      poly([[-6.5, 0.01, -19], [7.5, 0.01, -19], [8, 0.01, -11.5], [-6, 0.01, -11.5]], "rgba(40,30,15,.22)");
      /* générateur (derrière la cuve) */
      solid(-6, 6, 0, 8, -18, -12, "#3c4656");
      var d0 = P(-4.5, 6.8, -11.99), d1 = P(1.5, 6.8, -11.99), d2 = P(1.5, 4.4, -11.99), d3 = P(-4.5, 4.4, -11.99);
      if (facing([0, 0, 1])){
        poly([d0, d1, d2, d3], st.on ? "#1d3b2a" : "#1b2129", "#11161c", 1, 1.2);
        var dc = P(-1.5, 5.6, -11.99), fsz = clamp(st.sc * 1.5 * dc.s, 9, 16);
        label(ctx, st.on ? F(st.U, 0) + " V" : "0 V", dc.x, dc.y, {size:fsz, col:st.on ? "#7dff9c" : "#4b5a52", weight:800});
        var led = P(4, 5.6, -11.99); ball(ctx, led.x, led.y, Math.max(2.5, st.sc * 0.45 * led.s), st.on ? "#ff4a3d" : "#5a2b28");
        var tp = P(-3.6, 2.2, -11.99), tm = P(3.6, 2.2, -11.99);
        ball(ctx, tp.x, tp.y, Math.max(3, st.sc * 0.55 * tp.s), "#d63a2f"); ball(ctx, tm.x, tm.y, Math.max(3, st.sc * 0.55 * tm.s), "#2a2f36");
      }
      /* cuve : parois arrière translucides */
      var T = {x0:-19, x1:19, y0:0, y1:7, z0:-7, z1:7};
      var tank = boxFaces(T.x0, T.x1, T.y0, T.y1, T.z0, T.z1).filter(function(f){ return f.n[1] === 0; });
      tank.forEach(function(f){ if (!facing(f.n)) poly(f.p, "rgba(190,215,235,.35)", "rgba(110,140,170,.7)", 1, 1); });
      poly([[T.x0, 0.02, T.z0], [T.x1, 0.02, T.z0], [T.x1, 0.02, T.z1], [T.x0, 0.02, T.z1]], "rgba(170,200,225,.55)");
      /* tampon dans les deux bacs */
      [[-18.6, -12.4], [12.4, 18.6]].forEach(function(xr){
        boxFaces(xr[0], xr[1], 0.05, 4.2, -6.6, 6.6).forEach(function(f){ if (facing(f.n)) poly(f.p, f.n[1] > 0 ? "rgba(120,170,220,.55)" : "rgba(90,140,200,.35)", null); });
      });
      /* électrodes (fils de platine) */
      function wire(x, col){
        var a1 = P(x, 1.2, -6.3), b1 = P(x, 1.2, 6.3);
        ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "#7d8590"; ctx.lineWidth = Math.max(2.5, st.sc * 0.35); ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(b1.x, b1.y); ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a1.x, a1.y - 1); ctx.lineTo(b1.x, b1.y - 1); ctx.stroke();
        var up = P(x, 7.6, -6.3); ctx.strokeStyle = col; ctx.lineWidth = Math.max(2.5, st.sc * 0.3); ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(up.x, up.y); ctx.stroke(); ctx.restore();
        return up;
      }
      var anU = wire(-17, "#d63a2f"), caU = wire(17, "#2a2f36");
      /* bulles */
      st.bub.forEach(function(b){ var o = P(b.x, b.y, b.z); ctx.save(); ctx.globalAlpha = 0.85; ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.fillStyle = "rgba(230,245,255,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(o.x, o.y, Math.max(1.3, b.r * st.sc * o.s * (b.cath ? 1 : 1.15)), 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); });
      /* support central */
      solid(-12, 12, 0, 5.5, -6.4, 6.4, "#e9edf2", "#aab4c0");
      /* bande de papier (avec ses deux rabats plongés dans le tampon) */
      var yS = 5.56, zS0 = -5.6, zS1 = 5.6;
      var wet = ctx.createLinearGradient(P(-14, yS, 0).x, 0, P(14, yS, 0).x, 0);
      wet.addColorStop(0, "#e2e9ef"); wet.addColorStop(0.15, "#f7f7f2"); wet.addColorStop(0.85, "#f7f7f2"); wet.addColorStop(1, "#e2e9ef");
      poly([[-14.6, 2.6, zS0], [-12, yS, zS0], [-12, yS, zS1], [-14.6, 2.6, zS1]], "#d9e2ea", "#b9c3cc", 1, 1);
      poly([[14.6, 2.6, zS0], [12, yS, zS0], [12, yS, zS1], [14.6, 2.6, zS1]], "#d9e2ea", "#b9c3cc", 1, 1);
      poly([[-12, yS, zS0], [12, yS, zS0], [12, yS, zS1], [-12, yS, zS1]], wet, "#b9c3cc", 1, 1);
      /* ligne de dépôt au crayon */
      var l0 = P(0, yS, zS0 + 0.3), l1 = P(0, yS, zS1 - 0.3);
      ctx.save(); ctx.strokeStyle = "rgba(70,70,80,.55)"; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(l0.x, l0.y); ctx.lineTo(l1.x, l1.y); ctx.stroke(); ctx.restore();
      /* noms des pistes (au crayon, à gauche) */
      var lfs = ph ? 9.5 : 10.5;
      LANES.forEach(function(L){ var o = P(-11.4, yS, L.z); label(ctx, L.n, o.x, o.y, {size:lfs, align:"left", col:"#3a4250", weight:700, bg:"rgba(255,255,255,.72)"}); });
      /* taches */
      spots = spotList();
      var nin = ninT.value;
      spots.forEach(function(s){
        if (s.off) return;
        var cP = P(s.x, yS + 0.01, s.z), ex = P(s.x + s.r, yS, s.z), ez = P(s.x, yS, s.z + s.r * 0.95);
        var ux = ex.x - cP.x, uy = ex.y - cP.y, vx = ez.x - cP.x, vy = ez.y - cP.y;
        s.px = cP.x; s.py = cP.y;
        var col = nin ? "#7a3d9e" : AA[s.ai].col;
        ctx.save(); ctx.transform(ux, uy, vx, vy, cP.x, cP.y);
        var gr = ctx.createRadialGradient(0, 0, 0.05, 0, 0, 1); gr.addColorStop(0, rgba(col, 0.95)); gr.addColorStop(0.6, rgba(col, 0.75)); gr.addColorStop(1, rgba(col, 0));
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, 1.25, 0, 7); ctx.fill(); ctx.restore();
        if (st.hover && st.hover.lane === s.lane && st.hover.ai === s.ai){ ctx.save(); ctx.strokeStyle = "#13233a"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cP.x, cP.y, Math.hypot(ux, uy) * 1.5, Math.max(3, Math.hypot(vx, vy) * 1.5), Math.atan2(uy, ux), 0, 7); ctx.stroke(); ctx.restore(); }
      });
      /* cuve : parois avant translucides */
      tank.forEach(function(f){ if (facing(f.n)) poly(f.p, "rgba(200,225,245,.16)", "rgba(110,140,170,.75)", 1, 1.2); });
      /* câbles vers le générateur */
      function cable(a1, tx, col){
        var b1 = P(tx, 2.2, -11.9), m1 = P(a1x(tx), 9.5, -9.5);
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(2.5, st.sc * 0.32); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.quadraticCurveTo(m1.x, m1.y, b1.x, b1.y); ctx.stroke(); ctx.restore();
      }
      function a1x(tx){ return tx < 0 ? -12 : 12; }
      cable(anU, -3.6, "#d63a2f"); cable(caU, 3.6, "#2a2f36");
      /* étiquettes des électrodes */
      var aL = P(-17, 7.6, 2), cL = P(17, 7.6, 2), efs = ph ? 10.5 : 12;
      var rA = tag(ctx, "anode (+)", aL.x, aL.y - 12, W, H, {size:efs, col:"#c0392b", border:"#c0392b"});
      var rC = tag(ctx, "cathode (−)", cL.x, cL.y - 12, W, H, {size:efs, col:"#2a2f36", border:"#2a2f36"});
      /* titre et temps */
      var tt = "Tampon pH " + F(st.pH, 2) + " · " + F(st.tmin, 0) + " min" + (st.ended ? " · fin" : st.on ? "" : " · courant coupé");
      label(ctx, tt, 10, 16, {size:ph ? 11.5 : 13, align:"left", col:"#13233a", bg:"rgba(255,255,255,.88)"});
      /* bulle d'info sur la tache touchée */
      if (st.hover){
        var hs = spots.filter(function(s){ return s.lane === st.hover.lane && s.ai === st.hover.ai; })[0];
        if (hs && hs.px != null && !hs.off){
          var a = AA[hs.ai], t1 = a.id + " : " + majForm(a, st.pH), t2 = "charge nette " + Fs(hs.q, 2), fs2 = ph ? 10.5 : 11.5;
          var w = Math.max(textW(ctx, t1, fs2), textW(ctx, t2, fs2)) + 16, h = fs2 * 2 + 16;
          var bx = clamp(hs.px - w / 2, 4, W - w - 4), by = hs.py - h - 14; if (by < 30) by = hs.py + 14;
          ctx.save(); ctx.fillStyle = "rgba(255,255,255,.96)"; ctx.strokeStyle = a.col; ctx.lineWidth = 1.4; rr(ctx, bx, by, w, h, 8); ctx.fill(); ctx.stroke(); ctx.restore();
          label(ctx, t1, bx + 8, by + 8 + fs2 / 2, {size:fs2, align:"left", col:"#13233a"});
          label(ctx, t2, bx + 8, by + 14 + fs2 * 1.5, {size:fs2, align:"left", col:a.col});
        }
      } else if (!ph) label(ctx, "glisse pour tourner · touche une tache", W - 10, H - 12, {size:11, align:"right", col:"#5f6b7a", weight:600, bg:"rgba(255,255,255,.7)"});

      /* ---- graphique : charge nette en fonction du pH ---- */
      g.clear(); var e = g.ctx, GW = g.W, GH = g.H;
      e.fillStyle = "#fbfcfe"; e.fillRect(0, 0, GW, GH);
      var ax = {L:40, R:GW - 12, T:36, B:GH - 26};
      ax.X = function(x){ return ax.L + x / 14 * (ax.R - ax.L); }; ax.Y = function(y){ return ax.T + (2.2 - y) / 4.4 * (ax.B - ax.T); };
      ax.iX = function(px){ return (px - ax.L) / (ax.R - ax.L) * 14; }; g.ax = ax;
      e.save();
      e.fillStyle = "rgba(42,47,54,.05)"; e.fillRect(ax.L, ax.T, ax.R - ax.L, ax.Y(0) - ax.T);
      e.fillStyle = "rgba(214,58,47,.05)"; e.fillRect(ax.L, ax.Y(0), ax.R - ax.L, ax.B - ax.Y(0));
      e.strokeStyle = "#e6eaf0"; e.lineWidth = 1;
      for (var x = 0; x <= 14; x += 2){ e.beginPath(); e.moveTo(ax.X(x), ax.T); e.lineTo(ax.X(x), ax.B); e.stroke(); }
      [-2, -1, 1, 2].forEach(function(y){ e.beginPath(); e.moveTo(ax.L, ax.Y(y)); e.lineTo(ax.R, ax.Y(y)); e.stroke(); });
      e.strokeStyle = "#8a95a3"; e.lineWidth = 1.3; e.beginPath(); e.moveTo(ax.L, ax.Y(0)); e.lineTo(ax.R, ax.Y(0)); e.moveTo(ax.L, ax.T); e.lineTo(ax.L, ax.B); e.stroke();
      e.font = "600 10.5px " + FONT; e.fillStyle = "#5f6b7a"; e.textAlign = "center"; e.textBaseline = "top";
      for (x = 0; x <= 14; x += 2) e.fillText(String(x), ax.X(x), ax.B + 4);
      e.textAlign = "right"; e.textBaseline = "middle";
      [-2, -1, 0, 1, 2].forEach(function(y){ e.fillText((y > 0 ? "+" : "") + String(y).replace("-", "−"), ax.L - 5, ax.Y(y)); });
      e.restore();
      label(e, "charge nette q", 6, 11, {size:11, align:"left", col:"#2c3a4e"});
      label(e, "pH", ax.R, ax.B + 17, {size:10.5, align:"right", col:"#5f6b7a", weight:700});
      if (GW >= 480){
        label(e, "q > 0 → cathode (−)", ax.R - 4, ax.Y(0) - 10, {size:10, align:"right", col:"#2a2f36", weight:700});
        label(e, "q < 0 → anode (+)", ax.R - 4, ax.Y(0) + 11, {size:10, align:"right", col:"#c0392b", weight:700});
      }
      AA.forEach(function(a){
        e.save(); e.strokeStyle = a.col; e.lineWidth = 2.4; e.beginPath();
        for (var j = 0; j <= 280; j++){ var x2 = j / 20, y2 = netQ(a, x2); if (j === 0) e.moveTo(ax.X(x2), ax.Y(y2)); else e.lineTo(ax.X(x2), ax.Y(y2)); }
        e.stroke(); e.restore();
      });
      /* pH courant */
      var xp = ax.X(st.pH);
      e.save(); e.strokeStyle = "#13233a"; e.lineWidth = 1.5; e.setLineDash([5, 4]); e.beginPath(); e.moveTo(xp, ax.T - 4); e.lineTo(xp, ax.B); e.stroke(); e.restore();
      /* pI sur l'axe */
      AA.forEach(function(a, i){
        var px = ax.X(a.pI);
        e.save(); e.strokeStyle = rgba(a.col, 0.6); e.setLineDash([2, 3]); e.lineWidth = 1.2; e.beginPath(); e.moveTo(px, ax.T + 17); e.lineTo(px, ax.Y(0)); e.stroke(); e.restore();
        e.save(); e.fillStyle = "#fff"; e.strokeStyle = a.col; e.lineWidth = 2; e.beginPath(); e.arc(px, ax.Y(0), 4, 0, 7); e.fill(); e.stroke(); e.restore();
        label(e, (GW < 420 ? "" : "pI ") + F2up(a.pI), px, ax.T + 9, {size:10, col:a.col, weight:800, bg:"rgba(255,255,255,.9)"});
      });
      AA.forEach(function(a){ var q = netQ(a, st.pH); ball(e, xp, ax.Y(q), 5.5, a.col); });
      var lw2 = textW(e, "pH " + F(st.pH, 2), 10.5) + 12;
      label(e, "pH " + F(st.pH, 2), clamp(xp, lw2 / 2 + 2, ax.R - lw2 / 2 - 2), ax.T - 9, {size:10.5, col:"#fff", bg:"#13233a", weight:800});
      /* légende */
      AA.forEach(function(a, i){ label(e, a.id, ax.R - (2 - i) * 38, 11, {size:10.5, align:"right", col:a.col, weight:800}); });

      /* ---- valeurs ---- */
      ro.set(0, F(st.pH, 2) + " · " + F(st.tmin, 0) + " min à " + F(st.U, 0) + " V");
      AA.forEach(function(a, i){
        var q = netQ(a, st.pH), d = epDist(q, st.U, st.tmin), dir = Math.abs(q) < 0.02 ? "reste au dépôt" : q < 0 ? "vers + " + F(Math.abs(d), 1) + " cm" : "vers − " + F(Math.abs(d), 1) + " cm";
        if (Math.abs(d) > EP.HALF) dir = (q < 0 ? "vers + : " : "vers − : ") + "sortie de la bande";
        ro.set(i + 1, "q = " + Fs(q, 2) + " · " + dir);
      });
      var ords = AA.map(function(a){ return st.pH < a.pI - 0.05 ? a.id + " (pH < pI) est chargé + et va vers la cathode" : st.pH > a.pI + 0.05 ? a.id + " (pH > pI) est chargé − et va vers l'anode" : a.id + " est à son pI : il ne bouge pas"; });
      nt.set("À pH " + F(st.pH, 2) + " : " + ords.join(" ; ") + ". Distance parcourue = " + F(EP.K, 1).replace(",0", "") + " cm × q × (U / 200 V) × (t / 60 min). Bulles : H₂ à la cathode (2 H₂O + 2 e⁻ → H₂ + 2 HO⁻), O₂ à l'anode, deux fois moins. <i>Modèle simplifié : la vitesse est prise proportionnelle à la charge nette ; on néglige la taille des molécules et l'électro-osmose.</i>", "ok");
    });
  }
});

/* ====================================================================== */
/* 3. Plan amide, angles φ et ψ, carte de Ramachandran                    */
/* ====================================================================== */
var PEP = {NCA:1.458, CAC:1.525, CN:1.329, CO:1.231, NH:1.0, CAH:1.0, CACB:1.53, TAU:110.0, CNCA:121.7, CACN:116.2};
/* fragment Cα(i−1)–C'(=O)–N(H)–Cα(i)(Hα, Cβ)–C'(=O)–N(H)–Cα(i+1) ; ω = 180° (trans) */
function pepBuild(phi, psi, gly){
  var A = {}, n = PEP;
  A.N1 = [0, 0, 0]; A.CA1 = [n.NCA, 0, 0];
  A.C1 = nerf([0, 1, 0], A.N1, A.CA1, n.CAC, n.TAU, -60);
  A.C0 = nerf(A.C1, A.CA1, A.N1, n.CN, n.CNCA, phi);
  A.CA0 = nerf(A.CA1, A.N1, A.C0, n.CAC, n.CACN, 180);
  A.O0 = nerf(A.CA1, A.N1, A.C0, n.CO, 123.0, 0);
  A.H1 = nerf(A.O0, A.C0, A.N1, n.NH, 119.5, 180);
  A.N2 = nerf(A.N1, A.CA1, A.C1, n.CN, n.CACN, psi);
  A.O1 = nerf(A.N1, A.CA1, A.C1, n.CO, 120.5, psi + 180);
  A.CA2 = nerf(A.CA1, A.C1, A.N2, n.NCA, n.CNCA, 180);
  A.H2 = nerf(A.O1, A.C1, A.N2, n.NH, 119.5, 180);
  var cb = nerf(A.C0, A.N1, A.CA1, n.CACB, 110.5, phi - 122);
  function u(k){ return nrm(sub(A[k], A.CA1)); }
  if (gly) A.HB = add(A.CA1, mul(nrm(sub(cb, A.CA1)), n.CAH)); else A.CB1 = cb;
  A.HA1 = add(A.CA1, mul(nrm(mul(add(add(u("N1"), u("C1")), nrm(sub(cb, A.CA1))), -1)), n.CAH));
  return A;
}
var PEP_B = [["CA0", "C0"], ["C0", "O0"], ["C0", "N1"], ["N1", "H1"], ["N1", "CA1"], ["CA1", "HA1"], ["CA1", "CB1"], ["CA1", "HB"], ["CA1", "C1"], ["C1", "O1"], ["C1", "N2"], ["N2", "H2"], ["N2", "CA2"]];
var PEP_EL = {CA0:"C", C0:"C", O0:"O", N1:"N", H1:"H", CA1:"C", HA1:"H", CB1:"B", HB:"H", C1:"C", O1:"O", N2:"N", H2:"H", CA2:"C"};
/* limites de contact (Å) : [normale, extrême] ; B = Cβ (CH₃) */
var PEP_LIM = (function(){
  var L = {};
  function s(a, b, n, o){ L[a + b] = L[b + a] = [n, o]; }
  s("H", "H", 2.0, 1.9); s("H", "O", 2.3, 2.2); s("H", "N", 2.4, 2.2); s("H", "C", 2.4, 2.2); s("H", "B", 2.4, 2.2);
  s("O", "O", 2.7, 2.6); s("O", "N", 2.7, 2.6); s("O", "C", 2.8, 2.7); s("N", "N", 2.7, 2.6); s("N", "C", 2.9, 2.8); s("C", "C", 3.0, 2.9);
  s("B", "C", 3.2, 3.0); s("B", "O", 2.8, 2.7); s("B", "N", 2.9, 2.8);
  return L;
})();
/* paires dont la distance dépend de φ ou de ψ (séparées par au moins 3 liaisons ; sauf 1–4 entre atomes du squelette) */
var PEP_PAIRS = (function(){
  var out = {};
  [false, true].forEach(function(gly){
    var keys = Object.keys(pepBuild(-60, -45, gly)), adj = {};
    keys.forEach(function(k){ adj[k] = []; });
    PEP_B.forEach(function(b){ if (adj[b[0]] && adj[b[1]]){ adj[b[0]].push(b[1]); adj[b[1]].push(b[0]); } });
    function bfs(s){ var d = {}; d[s] = 0; var fr = [s]; while (fr.length){ var nf = []; fr.forEach(function(u){ adj[u].forEach(function(v){ if (d[v] == null){ d[v] = d[u] + 1; nf.push(v); } }); }); fr = nf; } return d; }
    var PHL = ["CA0", "C0", "O0", "H1"], PHR = ["HA1", "CB1", "HB", "C1", "O1", "N2", "H2", "CA2"];
    var PSL = ["N1", "H1", "CA0", "C0", "O0", "HA1", "CB1", "HB"], PSR = ["O1", "N2", "H2", "CA2"];
    var BB = ["CA0", "C0", "O0", "N1", "CA1", "C1", "O1", "N2", "CA2"];
    function inn(a, L){ return L.indexOf(a) >= 0; }
    var list = [];
    keys.forEach(function(a, i){ var d = bfs(a); keys.slice(i + 1).forEach(function(b){
      var dep = (inn(a, PHL) && inn(b, PHR)) || (inn(b, PHL) && inn(a, PHR)) || (inn(a, PSL) && inn(b, PSR)) || (inn(b, PSL) && inn(a, PSR));
      if (!dep || d[b] < 3) return;
      if (d[b] === 3 && inn(a, BB) && inn(b, BB)) return;
      list.push([a, b, PEP_LIM[PEP_EL[a] + PEP_EL[b]]]);
    }); });
    out[gly ? "gly" : "ala"] = list;
  });
  return out;
})();
/* 0 permis, 1 limite (contacts serrés), 2 interdit ; liste des contacts trop courts */
function pepClash(A, gly){
  var worst = 0, bad = [];
  PEP_PAIRS[gly ? "gly" : "ala"].forEach(function(p){
    var d = dist(A[p[0]], A[p[1]]), lim = p[2];
    if (d < lim[1]){ worst = 2; bad.push({a:p[0], b:p[1], d:d, lim:lim, lvl:2}); }
    else if (d < lim[0]){ worst = Math.max(worst, 1); bad.push({a:p[0], b:p[1], d:d, lim:lim, lvl:1}); }
  });
  bad.sort(function(x, y){ return (y.lvl - x.lvl) || ((x.d - x.lim[1]) - (y.d - y.lim[1])); });
  return {lvl:worst, bad:bad};
}
/* chaîne de n résidus avec les mêmes φ, ψ (et ω = 180°) */
function pepChain(phi, psi, n, gly){
  var P = PEP, R = [], N = [0, 0, 0], CA = [P.NCA, 0, 0], C = nerf([0, 1, 0], N, CA, P.CAC, P.TAU, -60), prevC = null;
  for (var i = 0; i < n; i++){
    var r = {N:N, CA:CA, C:C};
    r.O = nerf(N, CA, C, P.CO, 120.5, psi + 180);
    if (prevC) r.H = nerf(R[i - 1].O, prevC, N, P.NH, 119.5, 180);
    if (!gly && prevC) r.CB = nerf(prevC, N, CA, P.CACB, 110.5, phi - 122);
    R.push(r);
    var N2 = nerf(N, CA, C, P.CN, P.CACN, psi), CA2 = nerf(CA, C, N2, P.NCA, P.CNCA, 180), C2 = nerf(C, N2, CA2, P.CAC, P.TAU, phi);
    prevC = C; N = N2; CA = CA2; C = C2;
  }
  return R;
}
/* paramètres de l'hélice (résidus par tour, montée par résidu, sens) */
function pepHelix(phi, psi){
  var R = pepChain(phi, psi, 4, true), a = R[1], b = R[2];
  var M = poseFrom(a.N, a.CA, a.C, b.N, b.CA, b.C), Rm = M.R;
  var tr = clamp((Rm[0][0] + Rm[1][1] + Rm[2][2] - 1) / 2, -1, 1), th = Math.acos(tr);
  var w = [Rm[2][1] - Rm[1][2], Rm[0][2] - Rm[2][0], Rm[1][0] - Rm[0][1]], ax = len(w) > 1e-9 ? nrm(w) : [1, 0, 0];
  var rise = dot(M.t, ax);
  return {n:th > 1e-6 ? 2 * PI / th : Infinity, rise:Math.abs(rise), right:rise > 0, th:th / DEG};
}
var RAMA_REF = [
  {n:"hélice α", phi:-57, psi:-47, col:"#c0392b"},
  {n:"feuillet β", phi:-120, psi:125, col:"#1d6fd1"},
  {n:"hélice αL", phi:57, psi:47, col:"#7a3d9e"}
];
function ramaZone(phi, psi, lvl){
  if (lvl === 2) return "zone interdite";
  var nm;
  if (Math.abs(phi + 60) <= 40 && Math.abs(psi + 45) <= 35) nm = "hélice α droite";
  else if (phi <= -45 && (psi >= 90 || psi <= -150)) nm = phi > -90 && psi > 110 && psi < 170 ? "étirée (polyproline II)" : "feuillet β (chaîne étirée)";
  else if (phi >= 30 && phi <= 100 && psi >= -10 && psi <= 100) nm = "hélice gauche αL";
  else nm = "autre zone";
  return nm + (lvl === 1 ? " · limite" : " · permise");
}

/* <v8 org-plan-amide-ramachandran> */
(function(){
var D = SFA.LX8;
/* refonte vague 11 (01/01/2027), style « page de manuel » : deux plaques rigides dessinées au trait, en 3D qu'on tourne ; φ en bleu, ψ en vert ; dessous, la carte des angles se remplit, puis l'hélice et le brin se construisent */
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
var M = D.M, RM = {C:0.37, H:0.24, O:0.385, N:0.385, B:0.42, S:0.44};
/* scène au trait : boules plates cernées, liaisons en tube creux, mêmes projections que scene3 */
function trait3(ctx, K){ var dk = D.dk(ctx), it = [], S = {}, EN = M.col(ctx, "EN"), FD = M.col(ctx, "FD"), CO = dk ? {C:"#8492a8", O:"#e0685e", H:"#1b2a42", N:"#5f86cf", B:"#667389"} : {C:"#59626f", O:"#d2514a", H:"#ffffff", N:"#4a74c4", B:"#98a1ad"};
  S.P = function(p){ var r = tourne(p, K.a, K.b), z = 1 / (1 - r[2] * 0.022); return {x:K.cx + r[0] * K.sc * z, y:K.cy - r[1] * K.sc * z, z:r[2], k:z}; };
  S.add = function(z, f){ it.push([z, f]); };
  S.at = function(p, el, o){ o = o || {}; var q = S.P(p), al = o.al == null ? 1 : o.al; q.r = (o.r || RM[el]) * K.sc * q.k; if (al < 0.02) return q; S.add(q.z, function(){ ctx.save(); ctx.globalAlpha *= al; if (o.zone){ ctx.save(); ctx.globalAlpha *= 0.22 * o.zone; D.disc(ctx, q.x, q.y, q.r * 1.75, M.col(ctx, "BL")); ctx.restore(); }
    ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.2832); ctx.fillStyle = o.c ? M.col(ctx, o.c) : CO[el]; ctx.fill(); ctx.strokeStyle = EN; ctx.lineWidth = 1.7; ctx.stroke(); ctx.strokeStyle = el === "H" && !o.c ? (dk ? "rgba(255,255,255,.35)" : "rgba(21,25,31,.28)") : "rgba(255,255,255,.75)"; ctx.lineWidth = Math.max(1.2, q.r * 0.09); ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(q.x, q.y, q.r * 0.68, 3.5, 4.45); ctx.stroke();
    if (o.t) M.T(ctx, o.t, q.x, q.y + 0.5, {s:D.clamp(q.r * 1.15, 12.5, 25), c:o.tc || "=#ffffff", a:"center", st:"b"}); ctx.restore(); }); return q; };
  S.li = function(a, b, o){ var al = o.al == null ? 1 : o.al; if (al < 0.03) return; var p = S.P(a), q = S.P(b), L = len(sub(a, b)); S.add((p.z + q.z) / 2 - 0.06, function(){ var fa = Math.min(0.48, o.ra * 0.9 / L), fb = Math.min(0.48, o.rb * 0.9 / L), x0 = D.lerp(p.x, q.x, fa), y0 = D.lerp(p.y, q.y, fa), x1 = D.lerp(q.x, p.x, fb), y1 = D.lerp(q.y, p.y, fb), l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l, w = Math.max(5, K.sc * 0.135), c = M.col(ctx, o.c || "EN"); if (l < 1.5) return; ctx.save(); ctx.globalAlpha *= al; ctx.lineCap = "butt";
      function tr(d, lw, col, ds){ ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(ds || []); ctx.beginPath(); ctx.moveTo(x0 + nx * d, y0 + ny * d); ctx.lineTo(x1 + nx * d, y1 + ny * d); ctx.stroke(); }
      if (o.hb) tr(0, 3, c, [3, 5]); else if (o.dash) tr(0, 3.2, c, [7, 5]); else if (o.n > 1.2){ var e = w * 0.72, t = Math.max(3.4, w * 0.52); tr(e, t, c); tr(-e, t, c, o.n < 1.8 ? [7, 5] : null); } else { tr(0, w, c); tr(0, w - 3, FD); } ctx.restore(); }); };
  S.fin = function(){ it.sort(function(p, q){ return p[0] - q[0]; }); D.raw(ctx, function(){ it.forEach(function(z){ z[1](); }); }); it = []; }; return S; }
SFA.sim({
  id:"org-plan-amide-ramachandran", ch:"c10", tag:"Peptides",
  titre:"Plan amide et angles φ, ψ",
  resume:"Un fragment de protéine en 3D : deux plaques rigides, articulées par un seul carbone. Tourne φ et ψ, regarde quels atomes se cognent, et vois la carte de Ramachandran ne garder que l'hélice α et le feuillet β.",
  but:"Glisse la plaque bleue pour changer φ (rotation autour de N–Cα), la plaque verte pour ψ (autour de Cα–C) ; glisse ailleurs pour tourner la vue. Tu peux aussi déplacer le point sur la carte. En rouge : deux atomes beaucoup trop proches, la forme est interdite. La vue « chaîne » répète tes angles sur 12 résidus.",
  aRetenir:"La liaison peptidique C–N a un caractère partiel de double liaison (mésomérie avec C=O) : elle est courte (1,33 Å contre 1,47 Å pour une simple), ne tourne pas, et les six atomes Cα–C(=O)–N(H)–Cα sont dans un même plan, presque toujours en trans (ω = 180°). Les seules rotations libres du squelette sont φ (autour de N–Cα) et ψ (autour de Cα–C). Les gênes stériques interdisent la plupart des couples (φ, ψ) : la carte de Ramachandran garde surtout la région de l'hélice α (φ ≈ −57°, ψ ≈ −47° : 3,6 résidus par tour, 1,5 Å par résidu, liaisons H de i vers i + 4) et celle du feuillet β (φ ≈ −120°, ψ ≈ +120° : chaîne étirée, 3,3 à 3,5 Å par résidu).",
  piege:"φ et ψ appartiennent au même carbone α : φ est l'angle N–Cα, ψ l'angle Cα–C. ω n'est pas un troisième angle libre : il vaut 180° (trans) à cause du plan amide. Et la glycine, sans chaîne latérale (deux H sur Cα), échappe à la plupart des gênes : sa carte est beaucoup plus étendue et symétrique.",
  build:function(k, S){
    var VH = 620, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 31, A0 = 0.68, B0 = 1.12, st = {T:0, phi:-57, psi:-47, da:0, db:0, grab:null, tr:[], rev:1, ch:0, anim:null}, CAR = {};
    var resS = k.seg("Résidu central", [["ala", "alanine (Cβ)"], ["gly", "glycine (H)"]], "ala", function(){ stop(); });
    var vueS = k.seg("Vue", [["tri", "tripeptide"], ["ch", "chaîne de 12 résidus"]], "tri", function(){ stop(); });
    var phS = k.slider("φ (N–Cα)", -180, 180, 1, -57, "°", function(v){ stop(); st.phi = v; }), psS = k.slider("ψ (Cα–C)", -180, 180, 1, -47, "°", function(v){ stop(); st.psi = v; });
    k.button("Hélice α", function(){ go(-57, -47); }, true); k.button("Feuillet β", function(){ go(-120, 125); });
    var demo = D.demo(k, start), ro = k.readouts(["φ · ψ", "Zone de la carte", "Contact le plus serré", "Si tous les résidus ont ces angles", "Liaison peptidique"]), nt = D.note(k);
    function stop(){ if (demo.on) st.tr = []; demo.stop(); st.anim = null; }
    function go(f, p){ stop(); st.anim = {f0:st.phi, p0:st.psi, f1:f, p1:p, t:0}; }
    function pose(f, p){ st.phi = f; st.psi = p; phS.set(Math.round(f)); psS.set(Math.round(p)); }
    function start(){ st.da = st.db = 0; st.tr = []; if (resS.value !== "ala") resS.set("ala"); if (vueS.value !== "tri") vueS.set("tri"); drive(0); }
    /* ---- démo : les angles viennent du temps ---- */
    var KA = [[0, -57, -47], [7.8, -57, -47], [10.1, -120, -47], [10.5, -120, -47], [12.8, -120, 125], [13.3, -120, 125], [15, 0, 0], [17.9, 0, 0], [19, -180, 125], [22, 180, 125], [22.05, -180, 125], [23.9, -57, -47], [99, -57, -47]];
    function drive(t){ var i = 1; while (t > KA[i][0]) i++; var a = KA[i - 1], b = KA[i], u = D.u(t, a[0], b[0]), e = a[0] === 19 ? u : D.ease(u), os = t < 3.4 ? 17 * (1 - Math.cos(t / 3.4 * 2 * PI)) : 0; pose(D.lerp(a[1], b[1], e) - os, D.lerp(a[2], b[2], e)); st.face = D.ease(D.u(t, 13.3, 15)) * (1 - D.ease(D.u(t, 17.9, 19))); }
    function titre(t){ var ct = carte(false, false).pct; return D.titre(t, [
      [0, "Comment se plie une protéine ?", null],
      [3.4, "Ses plaques restent rigides", ["la liaison C–N, en partie double, ne tourne pas", "la liaison C–N ne tourne pas"]],
      [7.6, [["Entre elles, "], ["deux charnières", "BL"]], null],
      [14.9, [["Mal tournées, "], ["ça se cogne", "RO"]], "O et H se touchent"],
      [18.6, "On essaie tous les angles", null],
      [22, [["Interdits : "], ["≈ " + D.fx(ct, 0) + " % des angles", "RO"]], "des atomes s'y cognent"],
      [25.6, "En hélice α ou en feuillet β", "les deux grandes zones sans choc"]]); }
    /* ---- la carte : même calcul de contacts que la scène, contours adoucis ---- */
    function carte(gly, nuit){ var cle = (gly ? "g" : "a") + (nuit ? "n" : "j"); if (CAR[cle]) return CAR[cle]; var N = 72, L = CAR["f" + gly], i, j, n2 = 0; if (!L){ L = []; for (j = 0; j < N; j++) for (i = 0; i < N; i++) L.push(pepClash(pepBuild(-180 + (i + 0.5) * 5, 180 - (j + 0.5) * 5, gly), gly).lvl); CAR["f" + gly] = L; }
      L.forEach(function(v){ if (v === 2) n2++; }); var Z = 360, cv = document.createElement("canvas"), x, im; cv.width = cv.height = Z; x = cv.getContext("2d"); im = x.createImageData(Z, Z); function v(a, b){ return L[((b + N) % N) * N + (a + N) % N]; }
      var C = nuit ? [[126, 141, 166], [72, 87, 112]] : [[146, 156, 170], [211, 216, 224]]; for (j = 0; j < Z; j++) for (i = 0; i < Z; i++){ var fx = (i + 0.5) / 5 - 0.5, fy = (j + 0.5) / 5 - 0.5, a = Math.floor(fx), b = Math.floor(fy), u = fx - a, w = fy - b, q = [0, 1].map(function(s){ function h(m, n){ return v(m, n) > s ? 1 : 0; } return h(a, b) * (1 - u) * (1 - w) + h(a + 1, b) * u * (1 - w) + h(a, b + 1) * (1 - u) * w + h(a + 1, b + 1) * u * w; }), o = (j * Z + i) * 4, z = q[0] < 0.5 ? C[0] : q[1] < 0.5 ? C[1] : null; if (z){ im.data[o] = z[0]; im.data[o + 1] = z[1]; im.data[o + 2] = z[2]; im.data[o + 3] = 255; } } x.putImageData(im, 0, 0); return (CAR[cle] = {cv:cv, pct:n2 / (N * N) * 100}); }
    /* ---- gestes ---- */
    function dans(p, P){ var r = false, i, j; if (!P) return false; for (i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > p.y) !== (P[j][1] > p.y) && p.x < (P[j][0] - P[i][0]) * (p.y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) r = !r; return r; }
    function tour(v){ while (v > 180) v -= 360; while (v < -180) v += 360; return v; }
    c.pointer(function(type, q){ var p = V.pt(q), R = G.c, map = R && p.x > R.L - 8 && p.x < R.R + 8 && p.y > R.T - 8 && p.y < R.B + 8, hp = null, sc = D.inBox(G.R, p), P = G.pl; if (P && !st.chn){ var h1 = dans(p, P[0].P), h2 = dans(p, P[1].P); hp = h1 && h2 ? (P[0].z > P[1].z ? "phi" : "psi") : h1 ? "phi" : h2 ? "psi" : null; }
      if (type === "move"){ c.cv.style.cursor = map ? "crosshair" : hp || sc ? "grab" : "default"; return; }
      if (type === "down"){ st.lx = p.x; st.ly = p.y; if (map){ stop(); st.grab = "m"; } else if (hp){ stop(); st.grab = hp; } else if (sc) st.grab = "v"; }
      if (type !== "up" && st.grab === "m") pose(D.clamp(R.iX(p.x), -180, 180), D.clamp(R.iY(p.y), -180, 180));
      if (type === "drag" && st.grab && st.grab !== "m"){ var dx = p.x - st.lx, dy = p.y - st.ly; st.lx = p.x; st.ly = p.y; if (st.grab === "v"){ st.da += dx * 0.012; st.db = D.clamp(st.db + dy * 0.012, -1.6, 0.9); } else { var d = dx * 0.9 - dy * 0.5; if (st.grab === "phi") pose(tour(st.phi + d), st.psi); else pose(st.phi, tour(st.psi + d)); } }
      if (type === "up") st.grab = null; render(); });
    /* ---- dessin ---- */
    /* plaque : enveloppe convexe élargie des six atomes d'un plan amide */
    function plaque(S3, P3, c2, al){ var c0 = [0, 0, 0]; P3.forEach(function(p){ c0 = add(c0, mul(p, 1 / P3.length)); }); var e1 = nrm(sub(P3[1], P3[0])), nn = nrm(cross(e1, sub(P3[3], P3[0]))), e2 = cross(nn, e1), L = P3.map(function(p){ var d = sub(p, c0); return [dot(d, e1), dot(d, e2)]; }).sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; }), lo = [], hi = []; function cr(o, a, b){ return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
      L.forEach(function(p){ while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }); L.slice().reverse().forEach(function(p){ while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); });
      var H3 = lo.slice(0, -1).concat(hi.slice(0, -1)).map(function(p){ var l = Math.hypot(p[0], p[1]) || 1, f = (l + 0.5) / l; return add(c0, add(mul(e1, p[0] * f), mul(e2, p[1] * f))); }), Q2 = H3.map(function(p){ var q = S3.P(p); return [q.x, q.y]; }), z = S3.P(c0).z; S3.add(z - 0.35, function(){ var ctx = c.ctx, cc = M.col(ctx, c2); ctx.save(); ctx.beginPath(); Q2.forEach(function(q, i){ ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = D.rgba(cc, al); ctx.fill(); ctx.strokeStyle = cc; ctx.lineWidth = al > 0.25 ? 2.6 : 1.7; ctx.lineJoin = "round"; ctx.stroke(); ctx.restore(); }); return {P:Q2, z:z}; }
    var NM = {CA0:"C_{α}", CA2:"C_{α}", CA1:"C_{α}", C0:"C", C1:"C", O0:"O", O1:"O", N1:"N", N2:"N", H1:"H", H2:"H", HA1:"H", HB:"H", CB1:"C_{β}"};
    function tripep(ctx, R, gly, A, CL, t, on){ var m = lerp3(A.N1, A.C1, 0.5), q1 = nrm(sub(A.C1, A.N1)), q2 = sub(A.CA1, m); q2 = nrm(sub(q2, mul(q1, dot(q2, q1)))); var q3 = cross(q1, q2), P = {}, Ks = Object.keys(A); Ks.forEach(function(z){ var d = sub(A[z], A.CA1); P[z] = [dot(d, q1), dot(d, q2), dot(d, q3)]; });
      var a = A0 + 0.20 * Math.sin(st.T * 0.45) + st.da, fc = on ? st.face || 0 : CL.lvl === 2 ? 0 : 0, b = D.lerp(B0, 0.18, fc) + st.db; a = D.lerp(a, 0.25 + 0.1 * Math.sin(st.T * 0.45) + st.da, fc); var K = camera(boite3(Ks.map(function(z){ return [P[z], 0.95]; }), [a], b), R, a, b, 44), S3 = trait3(ctx, K), hot = {}, pr = {}, pul = on && t > 3.4 && t < 7.4 ? 0.16 + 0.16 * (0.5 - 0.5 * Math.cos((t - 3.4) * PI)) : 0.16;
      CL.bad.forEach(function(z){ if (z.lvl === 2){ hot[z.a] = hot[z.b] = 2; } else { hot[z.a] = hot[z.a] || 1; hot[z.b] = hot[z.b] || 1; } });
      G.pl = [plaque(S3, ["CA0", "C0", "O0", "N1", "H1", "CA1"].map(function(z){ return P[z]; }), "BL", pul), plaque(S3, ["CA1", "C1", "O1", "N2", "H2", "CA2"].map(function(z){ return P[z]; }), "VE", pul)];
      PEP_B.forEach(function(z){ if (!P[z[0]] || !P[z[1]]) return; var n = z[1][0] === "O" ? 2 : 1, cn = z[0] === "C0" && z[1] === "N1" || z[0] === "C1" && z[1] === "N2"; S3.li(P[z[0]], P[z[1]], {n:cn ? 1.5 : n, ra:RM[PEP_EL[z[0]]], rb:RM[PEP_EL[z[1]]]}); });
      Ks.forEach(function(z){ var el = PEP_EL[z]; pr[z] = S3.at(P[z], el, {t:el === "H" ? (hot[z] === 2 ? "H" : null) : z === "CA1" ? "C_{α}" : z === "CB1" ? "C_{β}" : el, c:hot[z] === 2 ? "RO" : null, r:z === "CA1" ? 0.46 : hot[z] === 2 && el === "H" ? 0.32 : null}); });
      var wp = CL.bad.length ? CL.bad[0] : null; if (wp && wp.lvl === 2){ var p = pr[wp.a], q = pr[wp.b]; var ecr = Math.hypot(p.x - q.x, p.y - q.y); S3.add(50, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "RO"); ctx.lineWidth = 2.6; var pu = 4 + 2.5 * Math.sin(st.T * 6); if (ecr < p.r + q.r){ ctx.beginPath(); ctx.arc((p.x + q.x) / 2, (p.y + q.y) / 2, Math.max(p.r, q.r) + ecr / 2 + pu, 0, 7); ctx.stroke(); } else { [p, q].forEach(function(w){ ctx.beginPath(); ctx.arc(w.x, w.y, w.r + pu, 0, 7); ctx.stroke(); }); var f0 = (p.r + 6) / ecr, f1 = 1 - (q.r + 6) / ecr; if (f1 > f0){ ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(D.lerp(p.x, q.x, f0), D.lerp(p.y, q.y, f0)); ctx.lineTo(D.lerp(p.x, q.x, f1), D.lerp(p.y, q.y, f1)); ctx.stroke(); } } ctx.restore(); }); }
      /* flèches de rotation autour de N–Cα et de Cα–C, et leur nom */
      var lab = []; [["N1", "CA1", "BL", "φ"], ["CA1", "C1", "VE", "ψ"]].forEach(function(z, j){ var ac = !on || t < 3.4 || t > 7.6, pa = P[z[0]], pb = P[z[1]], ax = nrm(sub(pb, pa)), md = lerp3(pa, pb, 0.5), e1 = nrm(cross(ax, Math.abs(ax[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])), e2 = cross(ax, e1), L = []; if (!ac) return; for (var i = 0; i <= 28; i++){ var an = (20 + i * 10.5) * DEG, s = S3.P(add(md, add(mul(e1, 0.66 * Math.cos(an)), mul(e2, 0.66 * Math.sin(an))))); L.push([s.x, s.y]); } var M0 = S3.P(md), fort = on && (j ? t > 10.4 && t < 13 : t > 7.6 && t < 10.3); S3.add(M0.z + 0.35, function(){ M.line(ctx, L.slice(0, -2), z[2], fort ? 4 : 2.6); var E = L[28], F0 = L[25]; M.fl(ctx, F0[0], F0[1], E[0], E[1], z[2], fort ? 4 : 2.6, 12); }); lab.push([M0, z[2], z[3]]); });
      S3.fin(); /* noms des deux angles : sortis du dessin (hors des plaques et des atomes), reliés à leur flèche par un fil */
      function seg(p, a0, b0, a1, b1){ var dx = a1 - a0, dy = b1 - b0, f = D.clamp(((p.x - a0) * dx + (p.y - b0) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(p.x - a0 - f * dx, p.y - b0 - f * dy); }
      lab.forEach(function(z, j){ var best = null, old = st["l" + j], r0 = K.sc * 0.66 + 4; for (var i = 0; i < 24; i++) for (var r = r0 + 22; r < r0 + 150; r += 9){ var an = i * PI / 12, ca = Math.cos(an), sa = Math.sin(an), x = z[0].x + ca * r, y = z[0].y + sa * r, v = r * 0.07; if (x < 24 || x > R[2] + 4 || y < R[1] + 8 || y > R[3] + 2) continue; G.pl.forEach(function(w){ if ([[0, 0], [-10, -10], [10, -10], [-10, 10], [10, 10]].some(function(o){ return dans({x:x + o[0], y:y + o[1]}, w.P); })) v += 16; }); Ks.forEach(function(w){ var q = pr[w]; v += 2 * Math.max(0, q.r + 20 - Math.hypot(x - q.x, y - q.y)); if (seg(q, z[0].x + ca * r0, z[0].y + sa * r0, x, y) < q.r + 3) v += 12; });
          lab.forEach(function(w, m){ if (m === j) return; v += Math.max(0, r0 + 18 - Math.hypot(x - w[0].x, y - w[0].y)); if (w[3]) v += 2 * Math.max(0, 40 - Math.hypot(x - w[3][0], y - w[3][1])); }); if (old) v += Math.min(7, 0.08 * Math.hypot(x - old[0], y - old[1])); if (!best || v < best[0]) best = [v, x, y]; }
        if (!best) return; if (!old || t < 0.1) old = [best[1], best[2]]; else old = [D.lerp(old[0], best[1], 0.25), D.lerp(old[1], best[2], 0.25)]; st["l" + j] = z[3] = old; var l = Math.hypot(old[0] - z[0].x, old[1] - z[0].y) || 1, ux = (old[0] - z[0].x) / l, uy = (old[1] - z[0].y) / l; var mn = 99; Ks.forEach(function(w){ mn = Math.min(mn, Math.hypot(old[0] - pr[w].x, old[1] - pr[w].y) - pr[w].r); }); ctx.save(); ctx.globalAlpha *= D.u(mn, 9, 14); if (l > r0 + 20) M.line(ctx, [[z[0].x + ux * r0, z[0].y + uy * r0], [old[0] - ux * 16, old[1] - uy * 16]], z[1], 1.3); M.T(ctx, "*" + z[2] + "*", old[0], old[1], {s:27, c:z[1], a:"center"}); ctx.restore(); });
      if (wp && wp.lvl === 2 && !on) M.T(ctx, NM[wp.a] + "···" + NM[wp.b] + " : " + F(wp.d, 2) + " Å", W0 - 22, 98, {s:19, c:"RO", a:"right"}); return wp; }
    var W0 = 335;
    /* chaîne de n résidus : une plaque par liaison peptidique, axe horizontal, elle tourne sur elle-même ; o.sc impose l'échelle */
    function chaine(ctx, R, phi, psi, n, gly, al, o){ o = o || {}; var C = pepChain(phi, psi, n, gly), m = [0, 0, 0]; C.forEach(function(r){ m = add(m, mul(r.CA, 1 / n)); }); var ex = sub(C[n - 1].CA, C[0].CA); ex = len(ex) > 1 ? nrm(ex) : [1, 0, 0]; var ey = Math.abs(ex[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; ey = nrm(sub(ey, mul(ex, dot(ey, ex)))); var ez = cross(ex, ey), rx = 0, ry = 0, B = -99, E = 99;
      C.forEach(function(r){ ["N", "CA", "C", "O", "H", "CB"].forEach(function(w){ if (!r[w]) return; var d = sub(r[w], m), v = [dot(d, ex), dot(d, ey), dot(d, ez)]; B = Math.max(B, v[0]); E = Math.min(E, v[0]); ry = Math.max(ry, Math.hypot(v[1], v[2])); r[w] = rotAx(v, [1, 0, 0], st.T * 0.5); }); }); var sc = o.sc || Math.min((R[2] - R[0]) / (B - E + 0.9), (R[3] - R[1]) / (2 * ry + 0.9), 30), K = {a:0.0, b:st.db * 0.6, sc:sc, cx:(R[0] + R[2]) / 2 - (B + E) / 2 * sc, cy:(R[1] + R[3]) / 2}, S3 = trait3(ctx, K), nh = 0, hi = 0; ctx.save(); ctx.globalAlpha *= al;
      for (var i = 0; i < n - 1; i++){ plaque(S3, [C[i].CA, C[i].C, C[i].O, C[i + 1].N, C[i + 1].H, C[i + 1].CA], i % 2 ? "VE" : "BL", 0.20); } C.forEach(function(r, i){ S3.li(r.N, r.CA, {n:1, ra:0.2, rb:0.25}); S3.li(r.CA, r.C, {n:1, ra:0.25, rb:0.2}); S3.li(r.C, r.O, {n:1, ra:0.2, rb:0.25}); if (i) S3.li(C[i - 1].C, r.N, {n:1, ra:0.2, rb:0.2}); S3.at(r.CA, "C", {r:0.42}); S3.at(r.O, "O", {r:0.34}); S3.at(r.N, "N", {r:0.34}); });
      for (var j = 1; j < n; j++) for (i = 0; i < n; i++){ if (Math.abs(i - j) < 3) continue; var H1 = C[j].H, O1 = C[i].O, d = len(sub(H1, O1)), g = Math.acos(D.clamp(dot(nrm(sub(C[j].N, H1)), nrm(sub(O1, H1))), -1, 1)) / DEG; if (d < 2.6 && g > 120){ nh++; hi = j - i; S3.li(H1, O1, {hb:true, c:"OR", ra:0, rb:0.3}); } } S3.fin(); ctx.restore(); return {n:nh, i:hi, sc:sc}; }
    function render(){
      var ctx = c.ctx, W = W0 = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, gly = resS.value === "gly", phi = st.phi, psi = st.psi, A = pepBuild(phi, psi, gly), CL = pepClash(A, gly), hx = pepHelix(phi, psi), fin = on && t >= 25.6, chn = st.chn = !on && vueS.value === "ch", MP = carte(gly, dk), zone = ramaZone(phi, psi, CL.lvl), wp = CL.bad.length ? CL.bad[0] : null;
      M.page(ctx, W, VH); if (on){ var h = titre(t); M.head(ctx, W, h[1], h[2], t < 0.1 ? 1 : D.u(t, h[0], h[0] + 0.25)); }
      else { var z0 = zone.split(" · ")[0], pl = function(s){ return s.replace("α", "_{α}").replace("β", "_{β}"); }, NA = {H:"H", "Hα":"H", O:"O"}; if (chn) M.head(ctx, W, CL.lvl === 2 ? [["Chaîne "], ["impossible", "RO"]] : hx.th > 165 ? "Chaîne étirée" : [["Hélice "], [hx.right ? "droite" : "gauche"]], CL.lvl === 2 ? "à chaque résidu, des atomes se cognent" : hx.th > 165 ? "environ " + F(hx.rise, 1) + " Å par résidu" : F(hx.n, 1) + " résidus par tour, " + F(hx.rise, 1) + " Å par résidu"); else M.head(ctx, W, CL.lvl === 2 ? [["Interdit : "], ["des atomes se cognent", "RO"]] : CL.lvl === 1 ? "Limite : un contact serré" : "Permis : aucun choc", CL.lvl === 2 ? (wp ? [NM[wp.a] + " et " + NM[wp.b] + " à " + F(wp.d, 2) + " Å ; il en faut au moins " + F(wp.lim[1], 1), NM[wp.a] + " et " + NM[wp.b] + " à " + F(wp.d, 2) + " Å"] : "") : z0 === "autre zone" ? "hors des grandes zones" : "zone : " + z0); }
      var R = G.R = [14, 84, W - 14, 338], box = [26, 88, W - 26, 336];
      if (fin){ var al = D.u(t, 25.6, 26.1), h1 = chaine(ctx, [16, 82, W - 16, 258], -57, -47, mob ? 8 : 11, false, al), h2 = chaine(ctx, [16, 288, W - 16, 388], -120, 125, mob ? 4 : 5, false, al, {sc:h1.sc}); ctx.save(); ctx.globalAlpha = al; M.T(ctx, "hélice α", W / 2, 272, {s:20, st:"i", a:"center"}); M.T(ctx, "brin d'un feuillet β", W / 2, 404, {s:20, st:"i", a:"center"}); ctx.restore(); G.pl = null; }
      else if (chn){ var hc = chaine(ctx, box, phi, psi, 12, gly, 1); G.pl = null; if (hc.n) M.T(ctx, hc.n + " liaisons H, du résidu *i* au résidu *i* + " + hc.i, W / 2, 334, {s:15.5, c:"OR", a:"center"}); }
      else { ctx.save(); if (on) ctx.globalAlpha = 1 - D.u(t, 25.3, 25.6); tripep(ctx, box, gly, A, CL, t, on); ctx.restore(); }
      /* ---- les deux angles ---- */
      var tr = function(v){ return F(Math.round(v), 0) + "°"; }; if (!fin){ ctx.save(); if (on) ctx.globalAlpha = 1 - D.u(t, 25.2, 25.5); M.T(ctx, "*φ* = " + tr(phi), W / 2 - 16, 360, {s:25, c:"BL", a:"right"}); M.T(ctx, "*ψ* = " + tr(psi), W / 2 + 16, 360, {s:25, c:"VE"}); ctx.restore(); }
      /* ---- la carte ---- */
      var L = 62, Rr = W - 24, Tt = 402 + (on ? 42 * D.ease(D.u(t, 25.3, 26)) : 0), Bb = 570, C = G.c = {L:L, R:Rr, T:Tt, B:Bb}; C.X = function(v){ return L + (v + 180) / 360 * (Rr - L); }; C.Y = function(v){ return Tt + (180 - v) / 360 * (Bb - Tt); }; C.iX = function(x){ return (x - L) / (Rr - L) * 360 - 180; }; C.iY = function(y){ return 180 - (y - Tt) / (Bb - Tt) * 360; };
      var rv = on ? D.u(t, 19, 22) : 1; M.T(ctx, rv > 0 ? ["carte de Ramachandran : en gris, les angles permis", "en gris, les angles permis"][mob ? 1 : 0] : "chaque point : un couple d'angles", L, Tt - 13, {s:15, st:"i", c:"GR"});
      D.raw(ctx, function(){ if (rv > 0){ ctx.save(); ctx.beginPath(); ctx.rect(L, Tt, (Rr - L) * rv, Bb - Tt); ctx.clip(); ctx.drawImage(MP.cv, L, Tt, Rr - L, Bb - Tt); ctx.restore(); } }); if (rv > 0 && rv < 1) M.line(ctx, [[C.X(-180 + 360 * rv), Tt], [C.X(-180 + 360 * rv), Bb]], "BL", 2);
      M.line(ctx, [[C.X(0), Tt], [C.X(0), Bb]], "CL", 1); M.line(ctx, [[L, C.Y(0)], [Rr, C.Y(0)]], "CL", 1); M.line(ctx, [[L, Tt], [Rr, Tt], [Rr, Bb], [L, Bb], [L, Tt]], "EN", 1.4); [-180, -90, 0, 90, 180].forEach(function(v){ M.line(ctx, [[C.X(v), Bb], [C.X(v), Bb + 4]], "EN", 1.2); M.line(ctx, [[L - 4, C.Y(v)], [L, C.Y(v)]], "EN", 1.2); if (v < 180) M.T(ctx, F(v, 0), C.X(v), Bb + 14, {s:14, c:"GR", a:"center"}); M.T(ctx, F(v, 0), L - 8, C.Y(v), {s:14, c:"GR", a:"right"}); }); M.T(ctx, "*φ* (°)", Rr, Bb + 14, {s:17, c:"BL", a:"right"}); M.T(ctx, "*ψ* (°)", 14, C.Y(45), {s:17, c:"VE"});
      var vr = on ? D.u(t, 23, 23.6) : 1; if (vr > 0){ ctx.save(); ctx.globalAlpha = vr; [["feuillet β", -120, 125, -42, 125], ["hélice α", -57, -47, -18, -47]].concat(on ? [] : [["αL", 57, 47, 88, 47]]).forEach(function(z){ M.line(ctx, [[C.X(z[1]) + 6, C.Y(z[2])], [C.X(z[3]) - 3, C.Y(z[4])]], "EN", 1.1); M.pt(ctx, C.X(z[1]), C.Y(z[2]), "EN", 3.6); M.T(ctx, z[0], C.X(z[3]), C.Y(z[4]), {s:17, st:"i"}); }); ctx.restore(); }
      if (!fin) for (var i = 1; i < st.tr.length; i++){ var a1 = st.tr[i - 1], b1 = st.tr[i]; if (Math.abs(a1[0] - b1[0]) > 60 || Math.abs(a1[1] - b1[1]) > 60) continue; M.line(ctx, [[C.X(a1[0]), C.Y(a1[1])], [C.X(b1[0]), C.Y(b1[1])]], M.pale(ctx, "EN", 1 - i / st.tr.length * 0.7), 1.6); }
      if (fin){ [[-57, -47], [-120, 125]].forEach(function(z){ M.poi(ctx, C.X(z[0]), C.Y(z[1]), "EN", 7, st.T); }); } else { var pc = CL.lvl === 2 && (!on || t > 14) ? "RO" : "EN"; if (on) M.pt(ctx, C.X(phi), C.Y(psi), pc, 7); else M.poi(ctx, C.X(phi), C.Y(psi), pc, 8, st.T); }
      M.leg(ctx, W, 606, [["*φ* : autour de N–C_{α}", "BL"], ["*ψ* : autour de C_{α}–C", "VE"]], mob ? 15 : 16); V.end();
      /* ---- cases et note ---- */
      var su = !on || t >= 22; ro.set(0, fin ? "−57° · −47° et −120° · 125°" : F(phi, 0) + "° · " + F(psi, 0) + "°"); ro.set(1, !su ? "?" : fin ? "hélice α et feuillet β · permises" : zone); var nmm = function(z){ return NM[z].replace("_{α}", "α").replace("_{β}", "β"); }; ro.set(2, wp ? nmm(wp.a) + "···" + nmm(wp.b) + " : " + F(wp.d, 2) + " Å (min " + F(wp.lim[wp.lvl === 2 ? 1 : 0], 1) + ")" : "aucun contact trop court"); ro.set(3, fin ? "hélice 1,5 Å/résidu · brin 3,3 Å/résidu" : (CL.lvl === 2 ? "impossible (gêne) · " : "") + (hx.th > 172 ? "≈ 2 résidus/tour (zigzag) · " + F(hx.rise, 1) + " Å/résidu" : F(hx.n, 1) + " résidus/tour · " + F(hx.rise, 2) + " Å/résidu · " + (hx.right ? "droite" : "gauche"))); ro.set(4, "ω = 180° (trans, fixe) · C–N " + F(PEP.CN, 2) + " Å");
      var msg = "Les deux plaques sont rigides : la liaison C–N (" + F(PEP.CN, 2) + " Å, entre la simple 1,47 Å et la double 1,27 Å) ne tourne pas. "; if (!on && CL.lvl === 2) msg += "Ici, deux atomes sont plus proches que la somme de leurs rayons de contact : cette forme n'existe pas. "; if (!on && Math.abs(phi + 57) < 8 && Math.abs(psi + 47) < 8) msg += "Hélice α : en répétant ces angles, la chaîne s'enroule à droite avec 3,6 résidus par tour et 1,5 Å par résidu (pas de 5,4 Å) ; le N–H du résidu i + 4 se lie au C=O du résidu i (vue « chaîne »). "; else if (!on && phi < -90 && psi > 100) msg += "Feuillet β : la chaîne est presque complètement étirée (≈ 3,3 à 3,5 Å par résidu) ; ses liaisons H se font avec une chaîne voisine, pas à l'intérieur du brin. "; if (gly) msg += "Glycine : sans Cβ, beaucoup de gênes disparaissent ; la carte devient presque symétrique. "; if (su) msg += "Dans ce modèle, " + F(MP.pct, 0) + " % de la carte est interdite. ";
      nt(msg + "<i>Modèle de sphères dures (limites de contact de Ramachandran légèrement assouplies : O···H 2,3 au lieu de 2,4 Å ; C···C 3,0 au lieu de 3,2 Å ; une forme est interdite sous la limite extrême, 2,2 Å pour O···H), géométrie idéale, angle N–Cα–C = 110°.</i>", "ok");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.anim){ var n = st.anim; n.t += dt; var u = D.ease(n.t / 1.2); pose(D.lerp(n.f0, n.f1, u), D.lerp(n.p0, n.p1, u)); if (n.t >= 1.2) st.anim = null; } var l = st.tr[st.tr.length - 1]; if (!l || Math.abs(l[0] - st.phi) + Math.abs(l[1] - st.psi) > 2) st.tr.push([st.phi, st.psi]); if (st.tr.length > 50) st.tr.shift(); render(); }).play();
  }
});
})();
/* </v8 org-plan-amide-ramachandran> */

})();
