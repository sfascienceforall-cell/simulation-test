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
/* Chimie BA1 · lot P3-CA (novembre 2026) — simulations SFA originales, dessinées à la main sur canevas 2D.
   ch-echelle-atome · ch-charge-effective · ch-trois-liaisons · ch-gaz-reel · ch-dilutions-cascade
   Fichier autonome : toutes les aides sont ici, préfixe p3. */
(function(){
var PI = Math.PI;

/* ---------- aides de dessin (préfixe p3) ---------- */
function p3hex(hex){ var n = parseInt(String(hex).replace("#", ""), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function p3shade(hex, f){
  var c = p3hex(hex);
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(c[0]) + "," + q(c[1]) + "," + q(c[2]) + ")";
}
function p3mix(hex, f){ var c = p3hex(hex); function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return ("0" + Math.max(0, Math.min(255, Math.round(v))).toString(16)).slice(-2); } return "#" + q(c[0]) + q(c[1]) + q(c[2]); }
function p3rgba(hex, a){ var c = p3hex(hex); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
function p3ball(ctx, x, y, r, hex, alpha){
  if (r < 0.4) return;
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.05);
  g.addColorStop(0, p3shade(hex, 0.78)); g.addColorStop(0.45, hex); g.addColorStop(1, p3shade(hex, -0.5));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
}
function p3rr(ctx, x, y, w, h, r){
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function p3fmt(x, d){
  if (!isFinite(x)) return "—";
  var s = Number(x).toFixed(d);
  if (/^-0(\.0*)?$/.test(s)) s = s.slice(1);
  return s.replace("-", "−").replace(".", ",");
}
function p3int(x){ return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
var SUP = {"0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹", "-":"⁻"};
function p3sup(n){ return String(n).split("").map(function(c){ return SUP[c] || c; }).join(""); }
/* écriture scientifique en texte simple : 3,7·10⁻¹⁴ */
function p3sci(x, d){
  if (!isFinite(x) || x === 0) return p3fmt(x, d);
  var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (Math.abs(m) >= 9.9995 && d <= 3){ m /= 10; e += 1; }
  return p3fmt(m, d) + "·10" + p3sup(e);
}
function p3font(w, s){ return w + " " + Math.round(s) + "px Mulish, system-ui, sans-serif"; }
function p3text(ctx, s, x, y, o){
  o = o || {};
  ctx.save(); ctx.font = p3font(o.w || 700, o.size || 12); ctx.textAlign = o.align || "center"; ctx.textBaseline = o.base || "middle";
  if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(s, x, y); }
  ctx.fillStyle = o.color || "#0f1b2d"; ctx.fillText(s, x, y); ctx.restore();
}
function p3tw(ctx, s, size, w){ ctx.save(); ctx.font = p3font(w || 700, size); var m = ctx.measureText(s).width; ctx.restore(); return m; }
/* pastille de texte (fond arrondi) ; renvoie la largeur */
function p3tag(ctx, s, x, y, o){
  o = o || {};
  var size = o.size || 11.5;
  ctx.save(); ctx.font = p3font(o.w || 800, size);
  var w = ctx.measureText(s).width + 14, h = size + 10, al = o.align || "center";
  var x0 = al === "left" ? x : al === "right" ? x - w : x - w / 2;
  p3rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.92)"; ctx.fill();
  if (o.stroke){ ctx.strokeStyle = o.stroke; ctx.lineWidth = 1; ctx.stroke(); }
  ctx.fillStyle = o.color || "#0f1b2d"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(s, x0 + w / 2, y + 0.5);
  ctx.restore(); return w;
}
/* texte sur plusieurs lignes dans une largeur donnée ; renvoie le nombre de lignes */
function p3wrap(ctx, s, x, y, maxW, lh, o){
  o = o || {}; ctx.save(); ctx.font = p3font(o.w || 700, o.size || 12);
  var words = s.split(" "), lines = [], cur = "";
  words.forEach(function(wd){ var t = cur ? cur + " " + wd : wd; if (ctx.measureText(t).width > maxW && cur){ lines.push(cur); cur = wd; } else cur = t; });
  if (cur) lines.push(cur);
  ctx.restore();
  lines.forEach(function(L, i){ p3text(ctx, L, x, y + i * lh, o); });
  return lines.length;
}
function p3arrow(ctx, x1, y1, x2, y2, col, w, head){
  var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (L < 1) return;
  var a = Math.atan2(dy, dx), h = Math.min(head || (7 + w * 1.6), L * 0.6);
  ctx.save(); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * h * 0.7, y2 - Math.sin(a) * h * 0.7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - h * Math.cos(a - 0.42), y2 - h * Math.sin(a - 0.42));
  ctx.lineTo(x2 - h * Math.cos(a + 0.42), y2 - h * Math.sin(a + 0.42)); ctx.closePath(); ctx.fill(); ctx.restore();
}
function p3shadow(ctx, x, y, rx, ry, a){ ctx.save(); ctx.fillStyle = "rgba(0,0,0," + (a || 0.35) + ")"; ctx.beginPath(); ctx.ellipse(x, y, Math.max(rx, 0.5), Math.max(ry, 0.5), 0, 0, 7); ctx.fill(); ctx.restore(); }
/* canevas dont la hauteur suit la largeur (plus haut sur téléphone) */
function p3canvas(k, rDesk, rPhone){
  var c = k.canvas(0, {ratio:rDesk}), r0 = c.resize;
  c.resize = function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; c.ratio = (w > 0 && w < 480) ? rPhone : rDesk; r0(); };
  c.resize(); return c;
}
/* rotation de vue (lacet a, tangage b) et projection orthographique ou douce */
function p3rot(p, a, b){
  var ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
  var x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1];
  return [x, y * cb - z * sb, y * sb + z * cb];
}
/* glisser sur le canevas pour tourner la vue */
function p3drag(c, st, lim, onStart){
  c.pointer(function(type, p){
    if (type === "down"){ st.lx = p.x; st.ly = p.y; st.drag = true; st.dragMoved = 0; if (onStart) onStart(p); }
    if (type === "drag" && st.lx != null){
      st.a += (p.x - st.lx) * 0.011; st.b += (p.y - st.ly) * 0.011; st.dragMoved += Math.abs(p.x - st.lx) + Math.abs(p.y - st.ly);
      if (lim){ st.a = Math.max(lim[0], Math.min(lim[1], st.a)); st.b = Math.max(lim[2], Math.min(lim[3], st.b)); }
      else st.b = Math.max(-1.45, Math.min(1.45, st.b));
      st.lx = p.x; st.ly = p.y;
    }
    if (type === "up"){ st.lx = null; st.drag = false; }
  });
  c.cv.style.cursor = "grab";
}
/* le texte affiché à droite d'un curseur (pour une échelle non linéaire) */
function p3out(sl, html){ var o = sl.el && sl.el.parentNode ? sl.el.parentNode.querySelector("output") : null; if (o) o.innerHTML = html; }
function smooth(t){ t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
function hash(i, j){ var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }

/* =====================================================================
   1. Si l'atome était un stade : zoom du grain de sel au noyau (c01)
   ===================================================================== */
var ME_U = 0.000548579909;            /* masse de l'électron (u) */
var R0_FM = 1.2;                      /* R = r0·A^(1/3), r0 = 1,2 fm */
var PITCH = 105;                      /* longueur d'un terrain de football (m) */
var ION = {
  Na:{sym:"Na⁺", nom:"sodium", Z:11, A:23, ne:10, r:102e-12, m:22.98976928, col:"#8f7cf2", shells:[2, 8], other:"Cl", nuc:"²³Na"},
  Cl:{sym:"Cl⁻", nom:"chlorure", Z:17, A:35, ne:18, r:181e-12, m:34.96885268, col:"#3fbf72", shells:[2, 8, 8], other:"Na", nuc:"³⁵Cl"}
};
ION.Na.R = R0_FM * Math.pow(23, 1 / 3) * 1e-15;
ION.Cl.R = R0_FM * Math.pow(35, 1 / 3) * 1e-15;
function ionMassFrac(I){ var mn = I.m - I.Z * ME_U, mi = mn + I.ne * ME_U; return mn / mi; }
var D_NACL = 282e-12;                 /* distance Na⁺–Cl⁻ (demi-arête de maille, a = 564 pm) */
var GRAIN = 0.5e-3;                   /* arête du grain de sel (m) */
/* unité de longueur lisible */
function p3len(m){
  var u = [[1, "m"], [1e-3, "mm"], [1e-6, "µm"], [1e-9, "nm"], [1e-12, "pm"], [1e-15, "fm"]];
  for (var i = 0; i < u.length; i++) if (m >= u[i][0] * 0.9999) return [m / u[i][0], u[i][1]];
  return [m / 1e-15, "fm"];
}
function p3lenTxt(m){ var q = p3len(m), v = q[0]; return (v >= 100 ? p3int(v) : v >= 10 ? p3fmt(v, 0) : p3fmt(v, v < 1.995 ? 1 : 0)).replace(/,0$/, "") + " " + q[1]; }

/* <v8 ch-echelle-atome> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : un zoom continu dont chaque arrêt remplit la fenêtre, avec la cote de l'objet, le cadre du prochain arrêt et, en bas, la règle des puissances de dix à faire glisser */
var H = 600, EX = 10, EY = 90, EB = 500, TAU = 6.283185307, HAIR = [95e-6, -40e-6], UH = [0.5, 0.866], NH = [0.866, -0.5];
function zIon(I){ return Math.log10(2 * I.r * 1.45); } function zNuc(I){ return Math.log10(2 * I.R * 1.95); }
function plus(p, x, y){ return [p[0] + x, p[1] + y]; }
var P_RBC = plus(HAIR, NH[0] * 47e-6, NH[1] * 47e-6), P_BAC = plus(P_RBC, 5.3e-6, 2.5e-6), P_VIR = plus(P_BAC, -0.95e-6, -0.95e-6), P_ION = plus(P_VIR, 74e-9, -50e-9);
function lon(m, d){ var u = [[1e-3, "mm"], [1e-6, "µm"], [1e-9, "nm"], [1e-12, "pm"], [1e-15, "fm"]], i = 0; if (m < 1e-9 && m >= 0.95e-10) i = 2; else while (i < 4 && m < u[i][0] * 0.9995) i++; var v = m / u[i][0]; return D.nz(v, d != null ? d : v < 10 ? 1 : 0) + " " + u[i][1]; }
SFA.sim({
  id:"ch-echelle-atome", ch:"c01", tag:"Atome",
  titre:"Si l'atome était un stade : le zoom jusqu'au noyau",
  resume:"Un zoom continu, du grain de sel posé sur une règle jusqu'au noyau d'un ion, en passant par un cheveu, un globule rouge, une bactérie, un virus et le cristal. À l'échelle d'un terrain de football, le noyau est un grain de quelques millimètres.",
  but:"Fais glisser le rond de la règle des puissances de dix (ou utilise la molette) pour zoomer. Glisse sur l'image pour tourner le grain et le cristal. Choisis l'ion visé (Na⁺ ou Cl⁻) et compare, avec le stade en surimpression, la taille du noyau à celle de l'ion et la part de la masse qu'il porte.",
  aRetenir:"Un atome (ou un ion) mesure environ 10⁻¹⁰ m (100 pm) ; son noyau environ 10⁻¹⁵ à 10⁻¹⁴ m (R ≈ 1,2 fm·A^(1/3)). Le noyau est donc 10⁴ à 10⁵ fois plus petit que l'atome : si l'atome faisait la taille d'un stade, le noyau serait un grain de quelques millimètres au rond central. Pourtant il porte plus de 99,9 % de la masse (un proton pèse environ 1836 électrons). L'atome est surtout du vide.",
  piege:"« Petit » ne veut pas dire « léger » : le noyau occupe un volume ridicule (environ 10⁻¹⁴ du volume de l'ion) mais presque toute la masse ; sa masse volumique, environ 2·10¹⁷ kg/m³, est la même pour tous les noyaux. Autre piège : le nuage électronique n'a pas de bord net ; le rayon d'un ion (102 pm pour Na⁺, 181 pm pour Cl⁻) est une convention tirée des distances dans les cristaux.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.6, T0 = 0, G = {}, mode = null, lx = 0, ly = 0, a = 0.3, b = 0.34, z = -2.6, SP = {}, NU = {};
    var iS = k.seg("Ion visé dans le cristal", [["Na", "Na⁺ (sodium)"], ["Cl", "Cl⁻ (chlorure)"]], "Na", function(){ stop(); });
    var zS = k.slider("Largeur de la fenêtre (molette sur l'image)", -14.3, -1.8, 0.01, -2.6, "", function(v){ demo.stop(); z = v; });
    var sT = k.toggle("Stade de football en surimpression", true, function(){ stop(); });
    var demo = D.demo(k, function(){ iS.set("Na"); sT.set(true); a = 0.3; b = 0.34; }), ro = k.readouts(["Largeur de la fenêtre", "On voit", "Le noyau sur le stade", "Masse portée par le noyau"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function ion(){ return ION[iS.value]; }
    function ST(){ var I = ion(); return [[-3, [0, 0]], [-3.85, HAIR], [-4.87, P_RBC], [-5.42, P_BAC], [-6.7, P_VIR], [-8.75, P_ION], [zIon(I), P_ION], [zNuc(I), P_ION]]; }
    /* centre de la fenêtre : on zoome vers un point fixe, d'un arrêt au suivant */
    function cam(q){ var L = ST(), i; if (q >= L[0][0]) return L[0][1]; for (i = 0; i < L.length - 1; i++) if (q >= L[i + 1][0]){ var w = (Math.pow(10, q) - Math.pow(10, L[i + 1][0])) / (Math.pow(10, L[i][0]) - Math.pow(10, L[i + 1][0])), p = L[i + 1][1], r = L[i][1]; return [p[0] + (r[0] - p[0]) * w, p[1] + (r[1] - p[1]) * w]; } return L[L.length - 1][1]; }
    var ZI = zIon(ION.Na), ZN = zNuc(ION.Na), KZ = [[0, -2.6], [3.2, -3], [4.5, -3.85], [5.4, -3.85], [6.5, -4.87], [7.4, -4.87], [9.3, -6.7], [10, -6.7], [11.9, -8.75], [14, -8.75], [15.2, ZI], [20.8, ZI], [24, ZN], [TF, ZN]];
    function zt(t){ for (var i = 1; i < KZ.length; i++) if (t <= KZ[i][0]) return D.lerp(KZ[i - 1][1], KZ[i][1], D.ease(D.u(t, KZ[i - 1][0], KZ[i][0]))); return ZN; }
    var TI = [[0, "Si l'atome était un stade,", "que mesurerait son noyau ?", 1], [3.4, "On zoome : cheveu, cellule, virus", ""], [11.2, "Le sel : des ions bien rangés", ""], [14.5, "Un ion : un nuage d'électrons", "il mesure 0,2 nm de large"], [17.4, "On l'agrandit à la taille d'un stade", "105 m de long"], [21, "On plonge vers le noyau", ""], [24, [["Son noyau : "], ["un grain de 3,5 mm", "#c8372d"]], ["et pourtant, 99,98 % de la masse de l'ion", "et pourtant, 99,98 % de la masse"]]];
    /* ---- gestes : règle du bas, rotation dans la fenêtre, molette ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var bas = p.y > EB + 6; if (type === "move"){ c.cv.style.cursor = bas ? "ew-resize" : p.y > EY ? "grab" : "default"; return; }
      if (type === "down"){ mode = bas ? "z" : p.y > EY ? "r" : null; lx = p.x; ly = p.y; } if (mode === "z" && type !== "up"){ demo.stop(); z = D.clamp(A.iz(p.x), -14.3, -1.8); zS.set(z); } if (mode === "r" && type === "drag"){ a = D.clamp(a + (p.x - lx) * 0.009, -0.75, 0.75); b = D.clamp(b + (p.y - ly) * 0.009, -0.5, 0.7); lx = p.x; ly = p.y; } if (type === "up") mode = null; });
    c.cv.addEventListener("wheel", function(e){ e.preventDefault(); demo.stop(); z = D.clamp(z + (e.deltaY > 0 ? 0.1 : -0.1) * Math.min(3, Math.abs(e.deltaY) / 60 + 0.5), -14.3, -1.8); zS.set(z); }, {passive:false});
    function P(x, y, w){ return p3rot([x, y, w], a, b); }
    /* bille gardée en mémoire : une image par couleur */
    function bille(x, X, Y, R, col, al){ if (R < 0.4 || al <= 0.01) return; if (!SP[col]){ var v = document.createElement("canvas"), y = v.getContext("2d"), g; v.width = v.height = 160; y._raw = true; g = y.createRadialGradient(56, 50, 6, 80, 80, 79); g.addColorStop(0, D.shade(col, 0.62)); g.addColorStop(0.28, D.shade(col, 0.24)); g.addColorStop(0.7, col); g.addColorStop(1, D.shade(col, -0.36)); y.fillStyle = g; y.beginPath(); y.arc(80, 80, 79, 0, TAU); y.fill(); SP[col] = v; } var o = x.globalAlpha; x.globalAlpha = o * Math.min(1, al); x.drawImage(SP[col], X - R, Y - R, 2 * R, 2 * R); x.globalAlpha = o; }
    function ombre(x, X, Y, rx, ry, al){ if (rx < 2) return; x.save(); x.translate(X, Y); x.scale(1, ry / rx); var g = x.createRadialGradient(0, 0, rx * 0.3, 0, 0, rx); g.addColorStop(0, "rgba(20,35,60," + al + ")"); g.addColorStop(1, "rgba(20,35,60,0)"); x.fillStyle = g; x.beginPath(); x.arc(0, 0, rx, 0, TAU); x.fill(); x.restore(); }
    /* cote sous un objet : sa vraie taille, dessinée à l'échelle */
    function cote(x, X, Y, d, L, w, col, B){ var u = d / w, al = D.u(u, 0.2, 0.3) * (1 - D.u(u, 0.98, 1.25)); if (al <= 0.02) return; Y = Math.min(Y, B - 16 * L.length - 6); x.save(); x.globalAlpha *= al; D.line(x, [[X - d / 2, Y], [X + d / 2, Y]], col, 2); [-1, 1].forEach(function(s){ D.line(x, [[X + s * d / 2, Y - 5], [X + s * d / 2, Y + 5]], col, 2); }); L.forEach(function(t, i){ D.T(x, t, X, Y + 15 + 18 * i, {s:i ? 13.5 : 15, w:800, c:col, halo:G.halo}); }); x.restore(); }
    /* noyau : les nucléons se serrent les uns contre les autres, puis l'ensemble est mis au rayon R */
    function noyau(I){ var K = I.sym; if (NU[K]) return NU[K]; var A = I.A, L = [], i, j, m, n; for (i = 0; i < A; i++) L.push([2 * hash(i, 1) - 1, 2 * hash(i, 2) - 1, 2 * hash(i, 5) - 1].map(function(v){ return v * 3; })); for (n = 0; n < 260; n++) for (i = 0; i < A; i++){ for (m = 0; m < 3; m++) L[i][m] *= 0.985; for (j = 0; j < i; j++){ var q = [0, 1, 2].map(function(e){ return L[i][e] - L[j][e]; }), d = Math.hypot(q[0], q[1], q[2]) || 1e-3, f = (1.72 - d) / 2 / d; if (f > 0) for (m = 0; m < 3; m++){ L[i][m] += q[m] * f; L[j][m] -= q[m] * f; } } }
      var mx = 0, tri; L.forEach(function(q){ mx = Math.max(mx, Math.hypot(q[0], q[1], q[2])); }); tri = L.map(function(_, u){ return u; }).sort(function(u, v){ return hash(u, 3) - hash(v, 3); }); return (NU[K] = L.map(function(q, u){ var f = (I.R * 1e15 - 0.9) / mx / 0.92; return {p:[q[0] * f, q[1] * f, q[2] * f], pr:tri.indexOf(u) < I.Z}; })); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, I = ion(), J = ION[I.other], dk = false, w = W - 20, hh = EB - EY, cx = W / 2, cy = EY + hh / 2 - 8, Wf = Math.pow(10, z), s = w / Wf, h = D.titre(t, TI), C = cam(z), Ec = P(C[0], C[1], 0), zi = zIon(I), INK = dk ? "#e8eef8" : "#13233a"; G.halo = dk ? "rgba(22,36,58,.9)" : "rgba(255,255,255,.92)";
      function XY(x, y, q){ var r = P(x, y, q || 0); return [cx + (r[0] - Ec[0]) * s, cy - (r[1] - Ec[1]) * s]; }
      var fr = I.r * s / w, sion = D.ease(D.u(fr, 0.10, 0.20)), sta = (on ? D.ease(D.u(t, 17.4, 18.3)) : sT.value ? D.ease(D.u(fr, 0.16, 0.26)) : 0), ratio = I.r / I.R, mm = PITCH / ratio * 1000, sm = 2 * I.r * s / PITCH;
      var OB = [[-3.3, "Grain de sel", "0,5 mm", "un cube de 0,5 mm, posé sur une règle"], [-3.85, "Cheveu", "70 µm", "70 µm d'épaisseur"], [-4.87, "Globule rouge", "7,5 µm", "7,5 µm de diamètre"], [-5.42, "Bactérie", "2 µm", "2 µm de long"], [-6.7, "Virus", "100 nm", "100 nm de diamètre"], [-8.75, "Cristal de sel", "", "des ions Na⁺ et Cl⁻, 282 pm de centre à centre"], [zi, "Ion " + I.sym, lon(2 * I.r, 2), I.ne + " électrons autour d'un minuscule noyau"], [zNuc(I), "Noyau de " + (I === ION.Cl ? "chlore" : "sodium"), lon(2 * I.R), D.fx(mm, 1) + " mm si l'ion mesurait 105 m"]], near = OB[0]; OB.forEach(function(o){ if (Math.abs(z - o[0]) < Math.abs(z - near[0])) near = o; }); var vide = z < zi - 0.5 && z > zNuc(I) + 0.9;
      if (on) tete(ctx, W, mob, h, D.u(t, h[0], h[0] + 0.3)); else if (vide) D.head(ctx, W, "Entre l'ion et le noyau : du vide", "la fenêtre mesure " + lon(Wf)); else D.head(ctx, W, [[near[1] + (near[2] ? " : " : "")], [near[2], D.BLUE]], near[3]);
      D.raw(ctx, function(){ var x = ctx, i, j, al; x.save(); D.rr(x, EX, EY, w, hh, 14); x.clip();
        /* table de labo, règle d'acier graduée, grain de sel */
        x.fillStyle = D.lin(x, 0, EY, 0, EB, dk ? [[0, "#1b2c47"], [1, "#142138"]] : [[0, "#f7fafd"], [1, "#dde6f0"]]); x.fillRect(EX, EY, w, hh); var Lg = GRAIN, hg = Lg / 2, Lp = Lg * s, dedans = Lp > 7 * Math.max(w, hh);
        if (!dedans){ var poly = function(L, col){ x.beginPath(); L.forEach(function(q, n){ var r = XY(q[0], q[1], q[2]); x[n ? "lineTo" : "moveTo"](r[0], r[1]); }); x.closePath(); x.fillStyle = col; x.fill(); }, mmu = 1e-3, yb = -hg, zf = 0.62 * mmu, zb = -12 * mmu, xr = 40 * mmu; poly([[-xr, yb - 0.3e-3, zf], [xr, yb - 0.3e-3, zf], [xr, yb, zf], [-xr, yb, zf]], dk ? "#34465f" : "#9fb0c3"); var q0 = XY(0, yb, zb), q1 = XY(0, yb, zf); poly([[-xr, yb, zb], [xr, yb, zb], [xr, yb, zf], [-xr, yb, zf]], D.lin(x, q0[0], q0[1], q1[0], q1[1], dk ? [[0, "#4a5d79"], [1, "#5f7391"]] : [[0, "#c9d4e0"], [0.55, "#eef3f8"], [1, "#d3dde7"]]));
          for (i = -80; i <= 80; i++){ if (i % 2 && 0.5 * mmu * s < 9) continue; var xx = i * 0.5 * mmu, e = i % 2 === 0, r0 = XY(xx, yb, zf), r1 = XY(xx, yb, zf - (e ? 0.36 : 0.2) * mmu); D.line(x, [r0, r1], dk ? "#dbe6f5" : "#33455e", e ? 2.2 : 1.5); }
          poly([[-hg * 0.9, yb, -Lg * 0.9], [hg * 2.0, yb, -Lg * 1.25], [hg * 2.0, yb, -Lg * 0.3], [hg * 0.9, yb, 0]], "rgba(30,48,75,.20)");
          [[[0, 0, -1], [[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0]], 1], [[0, 0, 1], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]], [[0, 1, 0], [[-1, 1, 0], [1, 1, 0], [1, 1, 1], [-1, 1, 1]]], [[0, -1, 0], [[-1, -1, 0], [1, -1, 0], [1, -1, 1], [-1, -1, 1]]], [[1, 0, 0], [[1, -1, 0], [1, 1, 0], [1, 1, 1], [1, -1, 1]]], [[-1, 0, 0], [[-1, -1, 0], [-1, 1, 0], [-1, 1, 1], [-1, -1, 1]]]].forEach(function(f){ var n = P(f[0][0], f[0][1], f[0][2]); if (n[2] <= 0.001) return; var Q3 = f[1].map(function(v){ return [v[0] * hg, v[1] * hg, v[2] ? 0 : -Lg]; }), face = f[0][2] === 1, haut = f[0][1] === 1, u0 = XY(Q3[3][0], Q3[3][1], Q3[3][2]), u1 = XY(Q3[1][0], Q3[1][1], Q3[1][2]), cA = face ? (dk ? ["#dbe7f5", "#a9bdd6"] : ["#fafdff", "#d3e0ee"]) : haut ? ["#ffffff", "#eef5fc"] : ["#b7c9de", "#97aecb"]; poly(Q3, D.lin(x, u0[0], u0[1], u1[0], u1[1], [[0, cA[0]], [1, cA[1]]])); var Z = Q3.map(function(v){ return XY(v[0], v[1], v[2]); }); Z.push(Z[0]); D.line(x, Z, "rgba(255,255,255,.95)", D.clamp(Lp * 0.008, 1, 3)); D.line(x, Z, "rgba(70,100,140,.35)", 1); });  }
        if (Lp > 1.5 * w) { x.fillStyle = D.lin(x, EX, EY, W, EB, dk ? [[0, "#22364f"], [1, "#182840"]] : [[0, "#fafdff"], [1, "#d6e2ef"]]); x.save(); x.globalAlpha = dedans ? 1 : D.u(Lp / w, 1.5, 6.5); x.fillRect(EX, EY, w, hh); x.restore(); }
        /* marches de clivage de la face : des traits à toutes les échelles, on sent le zoom */
        if (Lp > 0.9 * w && sion < 1) for (j = -4; j >= -9; j--){ var pas = 3.1 * Math.pow(10, j), px = pas * s; if (px < 46 || px > 2200 || pas < 2e-9 || pas > 2e-4) continue; al = D.u(px, 46, 200) * (1 - D.u(px, 900, 2200)) * (1 - sion); var i0 = Math.ceil((C[0] - 0.9 * Wf) / pas), i1 = Math.floor((C[0] + 0.9 * Wf) / pas), lim = function(v){ return D.clamp(v, -hg, hg); }; x.save(); x.globalAlpha = al * (dk ? 0.5 : 0.8); for (i = i0; i <= i1; i++){ var xo = i * pas + hash(i, j) * pas * 0.5; if (Math.abs(xo) > hg) continue; var p0 = XY(xo, lim(C[1] - 0.9 * Wf)), p1 = XY(xo + Wf * 0.10 * (px / 900), lim(C[1] + 0.9 * Wf)); D.line(x, [p0, p1], dk ? "#3b5273" : "#b9cadd", 1.6); D.line(x, [[p0[0] + 1.8, p0[1]], [p1[0] + 1.8, p1[1]]], dk ? "#16263d" : "#ffffff", 1.6); } x.restore(); }
        /* cadre du prochain arrêt */
        var L = ST(), nx = null; L.forEach(function(q, n){ if (n && !nx && q[0] < z - 0.12 && n < 7) nx = q; }); if (nx && sion < 0.5){ var sq = Math.pow(10, nx[0]) * s, pn = XY(nx[1][0], nx[1][1]); al = D.u(sq, 9, 18) * (1 - D.u(sq, 0.6 * w, 0.85 * w)); if (al > 0.02){ x.save(); x.globalAlpha = al; x.strokeStyle = dk ? "#7db2ff" : "#1a5fa8"; x.lineWidth = 2; x.setLineDash([6, 4]); x.lineDashOffset = -T0 * 9; D.rr(x, pn[0] - sq / 2, pn[1] - sq * hh / w / 2, sq, sq * hh / w, 5); x.stroke(); x.restore(); } }
        /* le cheveu et ses écailles */
        var d = 70e-6 * s, o; if (d > 3 && d < 5 * w){ o = XY(HAIR[0], HAIR[1]); var ang = Math.atan2(-(P(UH[0], UH[1], 0)[1]), P(UH[0], UH[1], 0)[0]), r = d / 2, g; x.save(); x.beginPath(); [[-hg, -hg], [hg, -hg], [hg, hg], [-hg, hg]].forEach(function(v, n){ var q = XY(v[0], v[1]); x[n ? "lineTo" : "moveTo"](q[0], q[1]); }); x.clip(); x.translate(o[0], o[1]); x.rotate(ang); x.fillStyle = D.lin(x, 0, r * 0.6, 0, r * 1.7, [[0, "rgba(20,35,60,.34)"], [1, "rgba(20,35,60,0)"]]); x.fillRect(-40 * r, r * 0.6, 80 * r, r * 1.1); x.restore(); x.save(); x.translate(o[0], o[1]); x.rotate(ang); x.fillStyle = D.lin(x, 0, -r, 0, r, [[0, "#8a5a36"], [0.28, "#d9a06d"], [0.5, "#b87c4b"], [1, "#4b2c17"]]); x.fillRect(-60 * r, -r, 120 * r, 2 * r); x.strokeStyle = "rgba(60,32,14,.42)"; x.lineWidth = Math.max(0.7, r * 0.028); x.beginPath(); for (i = -40; i < 40; i++){ var x0 = i * r * 0.62 + r * 0.2 * hash(i, 1); x.moveTo(x0, -r); x.bezierCurveTo(x0 + r * (0.5 + 0.2 * hash(i, 2)), -r * 0.5, x0 + r * (0.2 + 0.4 * hash(i, 3)), r * 0.35, x0 + r * 0.28, r); } x.stroke(); var af = D.u(d / w, 0.16, 0.3) * (1 - D.u(d / w, 0.9, 1.3)); if (af > 0.02){ x.globalAlpha *= af; var xc = -r * 1.5; D.line(x, [[xc, -r + 2], [xc, r - 2]], "#ffffff", 2.4); [-1, 1].forEach(function(q){ D.line(x, [[xc - 6, q * (r - 2)], [xc + 6, q * (r - 2)]], "#ffffff", 2.4); }); } x.restore(); if (af > 0.02){ x.save(); x.globalAlpha = af; etiq(x, "cheveu : 70 µm", D.clamp(o[0] - Math.cos(ang) * r * 1.5, 78, W - 78), D.clamp(o[1] - Math.sin(ang) * r * 1.5, EY + 24, EB - 24)); x.restore(); } }
        if (!dedans){ yb = -hg; al = D.u(Lp / w, 0.1, 0.16) * (1 - D.u(Lp / w, 0.8, 1.1)); if (al > 0.02){ var c0 = XY(-hg, yb, 0.16e-3), c1 = XY(hg, yb, 0.16e-3); x.save(); x.globalAlpha = al; D.line(x, [c0, c1], "#13233a", 2.2); [c0, c1].forEach(function(q){ D.line(x, [[q[0], q[1] - 6], [q[0], q[1] + 6]], "#13233a", 2.2); }); etiq(x, "grain de sel : 0,5 mm", (c0[0] + c1[0]) / 2, Math.min(EB - 22, (c0[1] + c1[1]) / 2 + 26)); x.restore(); } }
        /* globule rouge : disque creusé au centre */
        d = 7.5e-6 * s; if (d > 2 && d < 6 * w){ o = XY(P_RBC[0], P_RBC[1]); r = d / 2; ombre(x, o[0] + r * 0.14, o[1] + r * 0.24, r * 1.16, r * 1.1, 0.4); x.fillStyle = D.rad(x, o[0], o[1], 0, r, [[0, "#b3202f"], [0.34, "#bb2434"], [0.66, "#e2515c"], [0.86, "#cf3542"], [1, "#96141f"]]); x.beginPath(); x.arc(o[0], o[1], r, 0, TAU); x.fill(); x.save(); x.beginPath(); x.arc(o[0], o[1], r, 0, TAU); x.clip(); x.fillStyle = D.lin(x, o[0] - r, o[1] - r, o[0] + r, o[1] + r, [[0, "rgba(255,255,255,.34)"], [0.45, "rgba(255,255,255,0)"], [1, "rgba(70,0,10,.30)"]]); x.fillRect(o[0] - r, o[1] - r, 2 * r, 2 * r); x.restore(); cote(x, o[0], o[1] + r + 15, d, ["globule rouge : 7,5 µm"], w, INK, EB); }
        /* bactérie : bâtonnet et flagelles */
        d = 2e-6 * s; if (d > 2.5 && d < 6 * w){ o = XY(P_BAC[0], P_BAC[1]); r = d / 2; var e2 = r * 0.27; x.save(); x.translate(o[0], o[1]); x.rotate(-0.28); ombre(x, e2 * 0.3, e2 * 0.9, r * 1.1, e2 * 1.5, 0.4); x.strokeStyle = dk ? "#8fbf63" : "#6f9a45"; x.lineWidth = Math.max(0.7, e2 * 0.10); x.lineCap = "round"; for (i = 0; i < 4; i++){ x.beginPath(); for (j = 0; j <= 20; j++){ var v = j / 20, fx = -r * 0.92 - v * r * 0.75, fy = (i - 1.5) * e2 * (0.35 + v * 0.55) + Math.sin(v * 9 - T0 * 7 + i) * e2 * 0.24 * v; x[j ? "lineTo" : "moveTo"](fx, fy); } x.stroke(); } x.fillStyle = D.lin(x, 0, -e2, 0, e2, [[0, "#cfe9a3"], [0.35, "#9ccb5c"], [1, "#557f27"]]); D.rr(x, -r, -e2, 2 * r, 2 * e2, e2); x.fill(); x.strokeStyle = "rgba(60,95,25,.7)"; x.lineWidth = Math.max(0.8, e2 * 0.06); x.stroke(); x.fillStyle = "rgba(255,255,255,.45)"; D.rr(x, -r * 0.72, -e2 * 0.68, r * 1.3, e2 * 0.26, e2 * 0.13); x.fill(); x.restore(); cote(x, o[0], o[1] + r * 0.56 + 12, d, ["bactérie : 2 µm"], w, INK, EB); }
        /* virus : enveloppe et spicules */
        d = 100e-9 * s; if (d > 2.5 && d < 6 * w){ o = XY(P_VIR[0], P_VIR[1]); r = d / 2; ombre(x, o[0] + r * 0.14, o[1] + r * 0.28, r * 1.2, r * 1.1, 0.38); for (i = 0; i < 46; i++){ var y1 = 1 - 2 * (i + 0.5) / 46, qa = Math.sqrt(1 - y1 * y1), ph = 2.39996 * i + T0 * 0.25, v3 = [qa * Math.cos(ph), y1, qa * Math.sin(ph)]; if (v3[2] > 0) continue; spic(x, o, r, v3); } bille(x, o[0], o[1], r * 0.82, "#9a55b5", 1); for (i = 0; i < 46; i++){ y1 = 1 - 2 * (i + 0.5) / 46; qa = Math.sqrt(1 - y1 * y1); ph = 2.39996 * i + T0 * 0.25; v3 = [qa * Math.cos(ph), y1, qa * Math.sin(ph)]; if (v3[2] <= 0) continue; spic(x, o, r, v3); } cote(x, o[0], o[1] + r + 15, d, ["virus : 100 nm"], w, INK, EB); }
        /* le cristal : motif plat de loin, billes en volume de près */
        var sp = D_NACL * s, ex = P(1, 0, 0), ey = P(0, 1, 0), ez = P(0, 0, 1), ce = XY(P_ION[0], P_ION[1]), ain = D.u(sp, 4, 12), nn, X, Y, cNa = "#8f7cf2", cCl = "#37b56b", cI = I === ION.Na ? cNa : cCl, cJ = I === ION.Na ? cCl : cNa;
        if (sp > 4 && sp < 20){ nn = Math.ceil(0.62 * Math.max(w, hh) / sp / 0.82) + 1; x.save(); x.globalAlpha = ain; for (i = -nn; i <= nn; i++) for (j = -nn; j <= nn; j++){ X = ce[0] + (i * ex[0] + j * ey[0]) * sp; Y = ce[1] - (i * ex[1] + j * ey[1]) * sp; if (X < EX - sp || X > W || Y < EY - sp || Y > EB + sp) continue; var mi = ((i + j) % 2 + 2) % 2 === 0, R = (mi ? I.r : J.r) * s; x.fillStyle = mi ? cI : cJ; if (sp < 11) x.fillRect(X - R * 0.85, Y - R * 0.85, R * 1.7, R * 1.7); else { x.beginPath(); x.arc(X, Y, R, 0, TAU); x.fill(); } } x.restore(); }
        if (sp >= 20 && sion < 1){ nn = Math.min(13, Math.ceil(0.62 * Math.max(w, hh) / sp / 0.82) + 1); var prof = nn > 7 ? 2 : 3, B = []; for (var m = 0; m > -prof; m--) for (i = -nn; i <= nn; i++) for (j = -nn; j <= nn; j++){ var vi = ((i + j + m) % 2 + 2) % 2 === 0; X = ce[0] + (i * ex[0] + j * ey[0] + m * ez[0]) * sp; Y = ce[1] - (i * ex[1] + j * ey[1] + m * ez[1]) * sp; R = (vi ? I.r : J.r) * s; if (X < EX - R || X > W + R || Y < EY - R || Y > EB + R) continue; B.push([i * ex[2] + j * ey[2] + m * ez[2], X, Y, R, vi, m, !i && !j && !m]); } B.sort(function(u, v){ return u[0] - v[0]; }); B.forEach(function(q){ bille(x, q[1], q[2], q[3], q[5] ? D.mix(q[4] ? cI : cJ, dk ? "#0d1626" : "#33455e", 0.16 * -q[5]) : q[4] ? cI : cJ, 1 - (q[6] ? D.ease(D.u(fr, 0.16, 0.24)) : sion)); if (!q[5] && q[3] > 15 && sion < 0.9 && q[1] > EX + 20 && q[1] < W - 30 && q[2] > EY + 14 && q[2] < EB - 14){ x.save(); x.globalAlpha = (1 - sion) * D.u(q[3], 15, 20); D.T(x, q[4] ? I.sym : J.sym, q[1], q[2] + 0.5, {s:Math.min(22, Math.max(12.5, q[3] * 0.62)), w:800, c:"#ffffff"}); x.restore(); } }); }
        /* l'ion, le stade à sa taille, puis le point central et le noyau */
        if (sion > 0){ x.save(); x.globalAlpha = sion; x.fillStyle = D.lin(x, 0, EY, 0, EB, dk ? [[0, "#1b2c47"], [1, "#142138"]] : [[0, "#f7fafd"], [1, "#e1e9f2"]]); if (sta < 1) x.fillRect(EX, EY, w, hh); x.restore(); if (sta > 0) stade(x, sm, sta, w, hh); nuage(x, I, cI, s, w, sion, sta); var Rp = I.R * s;
          if (Rp < 7){ al = sion * (1 - D.u(Rp, 2.5, 7)); x.save(); x.globalAlpha = al; var pu = (T0 * 0.9) % 1; x.strokeStyle = "rgba(200,55,45," + (1 - pu) + ")"; x.lineWidth = 2.4; x.beginPath(); x.arc(cx, cy, 5 + 15 * pu, 0, TAU); x.stroke(); D.disc(x, cx, cy, 3, "#c8372d"); etiq(x, "le noyau est ici", cx, cy - 36, "#c8372d"); D.line(x, [[cx, cy - 23], [cx, cy - 8]], "#c8372d", 2); x.restore(); var rs = 0.11 * sm; if (sta > 0.5 && rs > 60 && rs < 0.5 * w) cote(x, cx, cy + rs + 15, 2 * rs, ["point central du terrain : 22 cm"], w, INK, EB); else { var dI = 2 * I.r * s; if (sta > 0.5) { cote(x, cx, cy + dI * 0.34 + 17, dI, [], w, "#ffffff", EB); if (dI * 0.34 < 0.4 * hh) etiq(x, "105 m", cx, cy + dI * 0.34 + 17); } else cote(x, cx, cy + dI / 2 + 14, dI, ["ion " + I.sym + " : " + lon(2 * I.r, 2)], w, INK, EB); } }
          if (Rp > 2){ al = D.u(Rp, 2, 9); var sc = 1e-15 * s, ra = T0 * 0.45, N = noyau(I).map(function(n){ var q = p3rot(n.p, ra, 0.35); return [q[2], cx + q[0] * sc, cy - q[1] * sc, n.pr]; }); N.sort(function(u, v){ return u[0] - v[0]; }); ombre(x, cx + Rp * 0.12, cy + Rp * 0.95, Rp * 1.15, Rp * 0.42, 0.34 * al); N.forEach(function(n){ bille(x, n[1], n[2], 0.9 * sc, n[3] ? "#e0483e" : "#93a3b8", al); }); cote(x, cx, cy + Rp * 1.22 + 14, 2 * Rp, sta > 0.5 ? [D.fx(mm, 1) + " mm sur le stade", "en vrai : " + lon(2 * I.R)] : ["noyau : " + lon(2 * I.R)], w, "#13233a", EB); if (Rp > 60){ x.save(); x.globalAlpha = D.u(Rp, 60, 90); etiq(x, I.Z + " protons", 24, EY + 26, "#b92d22", "left"); etiq(x, (I.A - I.Z) + " neutrons", W - 24, EY + 26, "#4f6078", "right"); x.restore(); } } }
        /* fondu entre deux tours de démo */
        if (on){ al = Math.max(1 - D.u(t, 0, 0.35), D.u(t, TF - 0.35, TF)); if (al > 0 && T0 > 1){ x.globalAlpha = al; x.fillStyle = D.dk(ctx) ? "#16243a" : "#f5f7fa"; x.fillRect(EX, EY, w, hh); } } x.restore();
        D.rr(x, EX + 0.5, EY + 0.5, w - 1, hh - 1, 14); x.strokeStyle = D.dk(ctx) ? D.N.edge : "rgba(15,27,45,.12)"; x.lineWidth = 1; x.stroke(); });
      /* règle des puissances de dix */
      D.card(ctx, 10, EB + 10, W - 20, H - EB - 20); var A = G.A = {L:32, R:W - 32}; A.X = function(q){ return A.L + (-1.8 - q) / 12.5 * (A.R - A.L); }; A.iz = function(x){ return -1.8 - (x - A.L) / (A.R - A.L) * 12.5; }; var yr = EB + 48; D.line(ctx, [[A.L, yr], [A.R, yr]], "#c3cedb", 5); D.line(ctx, [[A.L, yr], [A.X(z), yr]], D.BLUE, 5);
      for (i = -2; i >= -14; i--){ var maj = i % 3 === 0; D.line(ctx, [[A.X(i), yr + 7], [A.X(i), yr + (maj ? 15 : 11)]], D.MUT, maj ? 2 : 1.2); } var i; [[-3, "1 mm"], [-6, "1 µm"], [-9, "1 nm"], [-12, "1 pm"]].forEach(function(q){ D.T(ctx, q[1], A.X(q[0]), yr + 26, {s:13.5, w:700, c:D.MUT}); });
      var lI = Math.log10(2 * I.r), lN = Math.log10(2 * I.R), vu = !on || t > 23.6; if (!on || t > 14.5){ D.disc(ctx, A.X(lI), yr, 5, "#6236c4"); D.T(ctx, "ion", A.X(lI), yr - 23, {s:14, w:800, c:"#6236c4"}); } if (vu){ D.line(ctx, [[A.X(lI), yr], [A.X(lN), yr]], D.RED, 5); D.disc(ctx, A.X(lI), yr, 5, "#6236c4"); D.disc(ctx, A.X(lN), yr, 5, D.RED); D.T(ctx, "noyau", Math.min(A.X(lN), W - 42), yr - 23, {s:14, w:800, c:D.RED}); var xa = A.X(lI) + 15, xb = Math.min(A.X(lN), W - 42) - 25, tx = "÷ " + D.fx(Math.round(ratio / 1000) * 1000, 0), tw = D.tw(ctx, tx, 14, 800); if (xb - xa > tw + 4) D.T(ctx, tx, (xa + xb) / 2, yr - 23, {s:14, w:800}); if (xb - xa > tw + 56){ D.line(ctx, [[xa, yr - 23], [(xa + xb - tw) / 2 - 6, yr - 23]], D.INK, 1.6); D.arrow(ctx, (xa + xb + tw) / 2 + 6, yr - 23, xb, yr - 23, D.INK, 1.6, 8); } }
      if (!on) D.appel(ctx, A.X(z), yr, 10, D.BLUE, T0); D.dot(ctx, A.X(z), yr, D.BLUE, 9); V.end();
      /* cases et note */
      var e10 = Math.round(z); ro.set(0, lon(Wf) + " (≈ 10" + p3sup(e10) + " m)"); ro.set(1, vide ? "du vide : " + I.ne + " électrons" : near[1].indexOf("Noyau") === 0 ? "noyau " + I.nuc + " : " + I.Z + " p + " + (I.A - I.Z) + " n" : near[1].toLowerCase().replace("na⁺", "Na⁺").replace("cl⁻", "Cl⁻")); ro.set(2, on && t < 24 ? "?" : D.fx(mm, 1) + " mm sur 105 m"); ro.set(3, on && t < 24 ? "?" : D.fx(ionMassFrac(I) * 100, 3) + " %"); p3out(zS, lon(Wf));
      nt(on && t < 24 ? "Chaque objet est dessiné à l'échelle. Le cadre bleu montre où l'on va zoomer." : "Ion " + I.sym + " : rayon " + D.fx(I.r * 1e12, 0) + " pm ; noyau " + I.nuc + " : R ≈ " + D.fx(I.R * 1e15, 2) + " fm, soit environ " + D.fx(Math.round(ratio / 1000) * 1000, 0) + " fois plus petit. Il occupe " + p3sci(Math.pow(1 / ratio, 3), 1) + " du volume de l'ion mais porte " + D.fx(ionMassFrac(I) * 100, 3) + " % de sa masse. <i>La position des électrons est une image du nuage, pas une trajectoire.</i>"); }
    /* titre de la démo : sans sous-titre, il est centré en hauteur ; la question tient sur deux lignes égales */
    function tete(ctx, W, mob, h, al){ var q = h[3], s = q ? (mob ? 20 : 23) : mob ? 23 : 27, P = typeof h[1] === "string" ? [[h[1]]] : h[1]; D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= al; while (s > 15 && D.segW(ctx, P, s) > W - 48) s -= 0.5; D.seg(ctx, P, 24, h[2] ? (q ? 32 : 36) : 46, s, "left"); if (h[2]){ if (q) D.T(ctx, h[2], 24, 61, {s:s, w:800, a:"left"}); else D.fit(ctx, h[2], 24, 65, W - 46, {s:mob ? 14 : 15.5, w:700, a:"left"}); } ctx.restore(); }
    function etiq(x, t, X, Y, col, al){ var w = D.tw(x, t, 15, 800) + 20; if (al) X = al === "left" ? X + w / 2 : X - w / 2; x.save(); x.shadowColor = "rgba(20,40,80,.25)"; x.shadowBlur = 8; x.shadowOffsetY = 2; x.fillStyle = "#ffffff"; D.rr(x, X - w / 2, Y - 13, w, 26, 8); x.fill(); x.restore(); D.T(x, t, X, Y + 0.5, {s:15, w:800, c:col || "#13233a"}); }
    function spic(x, o, r, v){ var X = o[0] + v[0] * r, Y = o[1] - v[1] * r; D.line(x, [[o[0] + v[0] * r * 0.78, o[1] - v[1] * r * 0.78], [X, Y]], v[2] > 0 ? "#b06cc9" : "#74408a", Math.max(0.8, r * 0.045)); if (r > 14) bille(x, X, Y, r * 0.085, v[2] > 0 ? "#d58be6" : "#94569f", 1); }
    /* nuage électronique : plus dense près du centre ; les électrons y sont des points qui bougent */
    function nuage(x, I, col, s, w, al, sta){ var R = I.r * s, cx = EX + w / 2, cy = (EY + EB) / 2 - 8; x.save(); x.globalAlpha = al * (sta > 0.5 ? 0.9 : 1); if (R < 4 * w){ x.fillStyle = D.rad(x, cx, cy, 0, R * 1.12, [[0, D.rgba(col, sta > 0.5 ? 0.34 : 0.62)], [0.55, D.rgba(col, sta > 0.5 ? 0.18 : 0.34)], [0.9, D.rgba(col, 0.14)], [1, D.rgba(col, 0)]]); x.beginPath(); x.arc(cx, cy, R * 1.12, 0, TAU); x.fill(); x.setLineDash([7, 6]); x.strokeStyle = sta > 0.5 ? "#ffffff" : D.shade(col, -0.2); x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.stroke(); x.setLineDash([]);
        var rs = I.shells.length === 2 ? [0.16, 0.62] : [0.1, 0.36, 0.86], n = 0; I.shells.forEach(function(m, q){ for (var i = 0; i < m; i++, n++){ var y = 1 - 2 * (i + 0.5) / m, h = Math.sqrt(1 - y * y), ph = 2.4 * i + T0 * (1.5 - 0.35 * q) + n, rr = rs[q] * R * (1 + 0.16 * Math.sin(T0 * 2.3 + n * 1.7)), p = p3rot([h * Math.cos(ph), y, h * Math.sin(ph)], n * 0.9, 0.6 + n * 0.37), X = cx + p[0] * rr, Y = cy - p[1] * rr; if (X < EX - 9 || X > EX + w + 9 || Y < EY - 9 || Y > EB + 9) continue; D.disc(x, X, Y, 7.5, "rgba(31,95,191,.16)"); D.disc(x, X, Y, 3.6, sta > 0.5 ? "#ffffff" : "#1f5fbf"); } }); } x.restore(); }
    /* stade vu de dessus : 105 m = diamètre de l'ion ; sm = pixels par mètre */
    function stade(x, sm, al, w, hh){ var cx = EX + w / 2, cy = (EY + EB) / 2 - 8, L = 52.5, M2 = 34, gr = Math.max(w, hh), i; function X(v){ return cx + v * sm; } function Y(v){ return cy - v * sm; } x.save(); x.globalAlpha = al; x.fillStyle = "#dfe7ef"; x.fillRect(EX, EY, w, hh); if (L * sm < 6 * gr){ for (i = 5; i >= 0; i--){ var e = 5 + i * 3.1; x.fillStyle = i % 2 ? "#8296ad" : "#9aacbf"; D.rr(x, X(-L - e), Y(M2 + e), (2 * L + 2 * e) * sm, (2 * M2 + 2 * e) * sm, (4 + i * 3) * sm); x.fill(); } } x.fillStyle = "#3d9a4b"; x.fillRect(Math.max(EX - 5, X(-L - 4)), Math.max(EY - 5, Y(M2 + 4)), Math.min(w + 10, (2 * L + 8) * sm), Math.min(hh + 10, (2 * M2 + 8) * sm));
      for (i = 0; i < 18; i += 2){ var b0 = Math.max(EX, X(-L + i * 105 / 18)), b1 = Math.min(EX + w, X(-L + (i + 1) * 105 / 18)); if (b1 > b0) { x.fillStyle = "#47a957"; x.fillRect(b0, Math.max(EY - 5, Y(M2)), b1 - b0, Math.min(hh + 10, 2 * M2 * sm)); } }
      x.strokeStyle = "rgba(255,255,255,.95)"; x.lineWidth = Math.max(1.4, 0.12 * sm); if (L * sm < 8 * gr){ x.strokeRect(X(-L), Y(M2), 2 * L * sm, 2 * M2 * sm); [-1, 1].forEach(function(q){ x.strokeRect(q < 0 ? X(-L) : X(L - 16.5), Y(20.16), 16.5 * sm, 40.32 * sm); x.strokeRect(q < 0 ? X(-L) : X(L - 5.5), Y(9.16), 5.5 * sm, 18.32 * sm); D.disc(x, X(q * (L - 11)), Y(0), Math.max(1.5, 0.11 * sm), "#ffffff"); }); }
      if (0.06 * sm < 2 * gr) { var lw = Math.max(1.4, 0.12 * sm); x.fillStyle = "#ffffff"; x.fillRect(cx - lw / 2, Math.max(EY, Y(M2)), lw, Math.min(hh, 2 * M2 * sm)); } if (9.15 * sm < 40 * gr){ x.beginPath(); x.arc(cx, cy, 9.15 * sm, 0, TAU); x.stroke(); } var rp = 0.11 * sm; x.fillStyle = "#f6f8fb"; if (rp > 2 * gr) x.fillRect(EX, EY, w, hh); else D.disc(x, cx, cy, Math.max(2, rp), "#f6f8fb");
      /* grains de peinture à toutes les échelles : on sent qu'on plonge */
      if (rp > 20) for (i = 0; i > -5; i--){ var pg = 0.3 * Math.pow(10, i), pp = pg * sm, ag = D.u(pp, 60, 260) * (1 - D.u(pp, 1200, 3200)); if (ag <= 0.01) continue; x.globalAlpha = al * ag; for (var j = 0; j < 26; j++){ var gx = (hash(j, i + 9) - 0.5) * 2.4 * pp, gy = (hash(j, i + 31) - 0.5) * 2.4 * pp; if (Math.hypot(gx, gy) < rp * 0.95 && Math.hypot(gx, gy) > 0.12 * pp) D.disc(x, cx + gx, cy + gy, pp * (0.006 + 0.012 * hash(j, 7)), "#c3cedb"); } } x.restore(); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; z = zt(demo.t); zS.set(z); } render(); }).play();
  }
});
})();
/* </v8 ch-echelle-atome> */

/* =====================================================================
   2. Charge effective : ce que voit l'électron externe (L03)
   ===================================================================== */
/* sh : électrons par couche n ; r : rayon atomique calculé (pm, Clementi et al. 1967) */
var ZE = {
  Li:{Z:3, sh:[2, 1], r:167, cfg:"[He] 2s¹"}, Be:{Z:4, sh:[2, 2], r:112, cfg:"[He] 2s²"}, B:{Z:5, sh:[2, 3], r:87, cfg:"[He] 2s² 2p¹"},
  C:{Z:6, sh:[2, 4], r:67, cfg:"[He] 2s² 2p²"}, N:{Z:7, sh:[2, 5], r:56, cfg:"[He] 2s² 2p³"}, O:{Z:8, sh:[2, 6], r:48, cfg:"[He] 2s² 2p⁴"},
  F:{Z:9, sh:[2, 7], r:42, cfg:"[He] 2s² 2p⁵"}, Ne:{Z:10, sh:[2, 8], r:38, cfg:"[He] 2s² 2p⁶"},
  Na:{Z:11, sh:[2, 8, 1], r:190, cfg:"[Ne] 3s¹"}, Mg:{Z:12, sh:[2, 8, 2], r:145, cfg:"[Ne] 3s²"}, Al:{Z:13, sh:[2, 8, 3], r:118, cfg:"[Ne] 3s² 3p¹"},
  Si:{Z:14, sh:[2, 8, 4], r:111, cfg:"[Ne] 3s² 3p²"}, P:{Z:15, sh:[2, 8, 5], r:98, cfg:"[Ne] 3s² 3p³"}, S:{Z:16, sh:[2, 8, 6], r:88, cfg:"[Ne] 3s² 3p⁴"},
  Cl:{Z:17, sh:[2, 8, 7], r:79, cfg:"[Ne] 3s² 3p⁵"}, Ar:{Z:18, sh:[2, 8, 8], r:71, cfg:"[Ne] 3s² 3p⁶"},
  K:{Z:19, sh:[2, 8, 8, 1], r:243, cfg:"[Ar] 4s¹"}, Rb:{Z:37, sh:[2, 8, 18, 8, 1], r:265, cfg:"[Kr] 5s¹"}, Cs:{Z:55, sh:[2, 8, 18, 18, 8, 1], r:298, cfg:"[Xe] 6s¹"},
  Br:{Z:35, sh:[2, 8, 18, 7], r:94, cfg:"[Ar] 3d¹⁰ 4s² 4p⁵"}, I:{Z:53, sh:[2, 8, 18, 18, 7], r:115, cfg:"[Kr] 4d¹⁰ 5s² 5p⁵"}
};
var ZROWS = {
  p2:{lab:"période 2", els:["Li", "Be", "B", "C", "N", "O", "F", "Ne"]},
  p3:{lab:"période 3", els:["Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"]},
  g1:{lab:"groupe 1", els:["Li", "Na", "K", "Rb", "Cs"]},
  g17:{lab:"groupe 17", els:["F", "Cl", "Br", "I"]}
};
/* règles de Slater pour un électron de la couche n (s, p) : 0,35 même couche, 0,85 couche n−1, 1 en dessous */
function slater(sh, n){
  var i = n - 1, S = 0.35 * (sh[i] - 1) - (n === 1 && sh[0] === 2 ? 0.05 : 0);
  if (i >= 1) S += 0.85 * sh[i - 1];
  for (var j = 0; j < i - 1; j++) S += sh[j];
  return S;
}
var NSTAR = [1, 2, 3, 3.7, 4, 4.2];
var A0_PM = 52.92;
function zeffOf(sym){ var E = ZE[sym], n = E.sh.length, S = slater(E.sh, n); return {S:S, Zeff:E.Z - S, n:n, core:E.Z - E.sh[n - 1], val:E.sh[n - 1]}; }

/* <v8 ch-charge-effective> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : chaque trait qui part du noyau vaut une charge ; l'écran en arrête S, il en reste Zeff pour l'électron externe ; en bas, les atomes du parcours à la même échelle */
var M = D.M, H = 620, PID = 6.283185307, NOMS = {Li:"lithium", Be:"béryllium", B:"bore", C:"carbone", N:"azote", O:"oxygène", F:"fluor", Ne:"néon", Na:"sodium", Mg:"magnésium", Al:"aluminium", Si:"silicium", P:"phosphore", S:"soufre", Cl:"chlore", Ar:"argon", K:"potassium", Rb:"rubidium", Cs:"césium", Br:"brome", I:"iode"};
SFA.sim({
  id:"ch-charge-effective", ch:"L03", tag:"Tableau périodique",
  titre:"Charge effective : ce que voit l'électron externe",
  resume:"Le noyau attire, les autres électrons font écran : il reste Zeff pour l'électron externe. Le long d'une période, cette charge vue monte et l'atome se resserre.",
  but:"Choisis un parcours (période 2 ou 3, groupe 1 ou 17), puis touche un atome de la rangée du bas ou fais glisser ton doigt dessus. Chaque trait qui part du noyau vaut une charge : compte ceux que l'écran arrête et ceux qui passent.",
  aRetenir:"Zeff = Z − S. Le long d'une période, Z augmente de 1 mais l'écran S n'augmente que de 0,35 (un électron de la même couche protège mal) : Zeff monte, l'électron externe est plus attiré, le rayon diminue et l'énergie d'ionisation augmente globalement (petits reculs de Mg à Al et de P à S). En descendant une colonne, Zeff change peu (2,20 pour Na, K, Rb, Cs) mais l'électron externe est sur une couche n plus grande : le rayon augmente nettement.",
  piege:"Ce n'est pas parce que Z augmente que l'atome grossit : de Li (Z = 3) à Ne (Z = 10), le rayon est divisé par plus de 4. Et le modèle « écran parfait » (Zeff = nombre d'électrons de valence) exagère : les électrons de la même couche ne s'écrantent qu'en partie, ceux de la couche n − 1 presque totalement (0,85). Les règles de Slater restent une approximation.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, row = "p3", i0 = 0, rA = null, prise = false;
    var sg = k.seg("Parcours", [["p2", "Période 2"], ["p3", "Période 3"], ["g1", "Groupe 1"], ["g17", "Groupe 17"]], "p3", function(v){ demo.stop(); row = v; i0 = 0; rA = null; });
    k.button("◀ Précédent", function(){ pas(-1); }); k.button("Suivant ▶", function(){ pas(1); }, true);
    var pT = k.toggle("Montrer l'écran parfait (Zeff = électrons de valence)", false, function(){ if (demo.on){ i0 = etape(demo.t).i; demo.stop(); } });
    var demo = D.demo(k, function(){ row = "p3"; i0 = 0; rA = null; sg.set("p3"); }), ro = k.readouts(["Élément", "Électrons internes / de valence", "Écran S → Zeff", "Rayon atomique"]), nt = D.note(k);
    function pas(d){ var n = ZROWS[row].els.length; if (demo.on) i0 = etape(demo.t).i; demo.stop(); i0 = (i0 + d + n) % n; }
    /* démo : indice de l'élément selon le temps */
    var ET = [[0, 0], [0.9, 1], [1.2, 2], [1.5, 3], [1.8, 4], [2.1, 5], [2.4, 6], [2.7, 7], [3.5, 0], [11, 1], [15, 2], [15.55, 3], [16.1, 4], [16.65, 5], [17.2, 6], [17.75, 7]];
    function etape(t){ var j = 0; ET.forEach(function(e, n){ if (t >= e[0]) j = n; }); return {i:ET[j][1], p:j ? ET[j - 1][1] : 0, u:D.ease((t - ET[j][0]) / (j > 0 && j < 8 || j > 9 ? 0.3 : 0.7))}; }
    var TI = [[0, "Plus d'électrons, mais plus petit ?"],
      [3.5, [["Le noyau du sodium : "], ["+11", "OR"]], "onze protons tirent sur l'électron externe"],
      [7, [["Dix électrons internes "], ["font écran", "BL"]], "l'électron externe ne voit plus que 2,20"],
      [11, [["Magnésium : "], ["un proton de plus", "OR"]], "mais l'écran n'augmente que de 0,35"],
      [15, "Même histoire jusqu'à l'argon"],
      [18.2, [["Argon : charge vue "], ["6,75", "RO"]], "trois fois plus que pour le sodium"],
      [22, "Mieux attiré, l'atome se resserre", "rayon : 190 pm, puis 71 pm"]];
    c.pointer(function(type, q){ var p = V.pt(q), best = null; (G.r || []).forEach(function(z, j){ if (p.y > 478 && p.y < 592 && p.x >= z[0] && p.x < z[1]) best = j; });
      if (type === "move"){ c.cv.style.cursor = best != null ? "pointer" : "default"; return; } if (type === "down" && best != null) prise = true; if (prise && best != null && (type === "down" || type === "drag")){ demo.stop(); i0 = best; } if (type === "up") prise = false; });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), els = ZROWS[row].els, e = on ? etape(t) : null, i = on ? e.i : Math.min(i0, els.length - 1), sym = els[i], E = ZE[sym], Q = zeffOf(sym), n = Q.n, m = n - 1, j, a, rm = 0;
      els.forEach(function(s){ rm = Math.max(rm, ZE[s].r); }); if (on) rA = D.lerp(ZE[els[e.p]].r, E.r, e.u);
      var vZ = !on || t >= 3.5, vS = !on || t >= 7.9, cx = W / 2, cy = 326, K = 142 / rm, R = rA * K, coupe = on ? D.ease(D.u(t, 7, 7.9)) : 1, f2 = function(v){ return D.fx(v, 2); };
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [[NOMS[sym].charAt(0).toUpperCase() + NOMS[sym].slice(1) + " : charge vue "], [f2(Q.Zeff), "RO"]], ["noyau +" + E.Z + ", dont " + f2(Q.S) + " cachés par les autres électrons", "noyau +" + E.Z + ", dont " + f2(Q.S) + " cachés"]);
      /* l'équation : les lettres, puis les nombres dessous */
      var s1 = mob ? 36 : 40, s2 = mob ? 23 : 25, col = [[cx - 84, "*Z*_{eff}", "RO", vS ? f2(Q.Zeff) : "?"], [cx - 34, "=", "EN", "="], [cx + 8, "*Z*", "OR", "" + E.Z], [cx + 46, "−", "EN", "−"], [cx + 97, "*S*", "BL", vS ? f2(Q.S) : "?"]];
      col.forEach(function(q){ M.T(ctx, q[1], q[0], 108, {s:s1, c:q[2], a:"center"}); if (vZ) M.T(ctx, q[3], q[0], 146, {s:s2, c:q[2], a:"center"}); });
      if (pT.value && !on) M.T(ctx, "écran parfait : " + E.Z + " − " + Q.core + " = " + Q.val, cx, 171, {s:15, st:"i", c:"GR", a:"center"});
      /* repère : taille du premier atome du parcours */
      if (Math.abs(ZE[els[0]].r - rA) > 3) M.cercle(ctx, cx, cy, ZE[els[0]].r * K, M.pale(ctx, "VE", 0.72), 1.2);
      M.zone(ctx, function(x){ x.arc(cx, cy, R, 0, PID); }, "VE", 0.07); var ri = Math.min(24 + 17 * (m - 1), R * 0.72), ring = function(z){ return m === 1 ? ri : D.lerp(Math.min(24, ri * 0.66), ri, z / (m - 1)); };
      M.zone(ctx, function(x){ x.arc(cx, cy, ri, 0, PID); }, "BL", 0.10); for (j = 0; j < m; j++) M.cercle(ctx, cx, cy, ring(j), M.pale(ctx, "BL", 0.55), 1.1); M.cercle(ctx, cx, cy, R, "VE", 1.8);
      /* un trait = une charge du noyau : l'écran en arrête S, Zeff passent */
      if (vZ){ var kr = Math.ceil(Q.Zeff - 1e-9), fr = Q.Zeff - Math.floor(Q.Zeff + 1e-9), nb = 0, po = on ? D.ease(D.u(t, 3.5, 4.5)) : 1; for (j = 0; j < E.Z; j++){ a = -1.1 + j / E.Z * PID + T0 * 0.05; var pa = Math.floor((j + 1) * kr / E.Z) > Math.floor(j * kr / E.Z), ca = Math.cos(a), sa = Math.sin(a), fin = R - 7, r1; if (pa) nb++; var part = pa && nb === kr && fr > 0.01; r1 = pa && !part ? fin : D.lerp(fin, part ? ri + (fin - ri) * fr : ri, coupe); if (po < 1) r1 = D.lerp(16, r1, po);
          var w = E.Z > 24 ? 1 : 1.7; if (pa && coupe > 0.5) M.fl(ctx, cx + 15 * ca, cy + 15 * sa, cx + r1 * ca, cy + r1 * sa, "RO", part ? 1.8 : 2.5, 8); else { M.line(ctx, [[cx + 15 * ca, cy + 15 * sa], [cx + r1 * ca, cy + r1 * sa]], "OR", w); if (coupe > 0.8 && !pa) M.line(ctx, [[cx + r1 * ca - 4.5 * sa, cy + r1 * sa + 4.5 * ca], [cx + r1 * ca + 4.5 * sa, cy + r1 * sa - 4.5 * ca]], "BL", 2.6); } } }
      /* électrons : internes en bleu, externes creux, celui qu'on suit en noir */
      for (var g = 0; g < m; g++) for (j = 0; j < E.sh[g]; j++){ a = j / E.sh[g] * PID + g * 0.6 + T0 * (0.55 - 0.07 * g) * (g % 2 ? -1 : 1); M.pt(ctx, cx + ring(g) * Math.cos(a), cy + ring(g) * Math.sin(a), "BL", E.Z > 40 ? 2.2 : 3); }
      for (j = Q.val - 1; j >= 0; j--){ a = 2.5 + j / Q.val * PID + T0 * 0.5; var ex = cx + R * Math.cos(a), ey = cy + R * Math.sin(a); if (j) M.cercle(ctx, ex, ey, 4, "EN", 1.6, true); else M.pt(ctx, ex, ey, "EN", 7); }
      M.pt(ctx, cx, cy, "OR", 14); M.T(ctx, "+" + E.Z, cx, cy, {s:E.Z > 9 ? 13.5 : 15, st:"b", c:"FD", a:"center"});
      /* nom et rayon */
      M.T(ctx, sym, 20, 184, {s:mob ? 33 : 36, st:"b"}); M.T(ctx, NOMS[sym], 20, 209, {s:mob ? 14.5 : 15.5, st:"i", c:"GR"}); M.T(ctx, "rayon : " + E.r + " pm", W - 18, 473, {s:mob ? 17 : 18, c:"VE", a:"right"});
      /* la rangée : mêmes atomes, même échelle */
      var mx = 0, mz = 0, ne = els.length, slot = Math.min(ne > 5 ? 62 : 74, (W - 32) / ne); els.forEach(function(s, z){ mx = Math.max(mx, ZE[s].r); if (z) mz = Math.max(mz, ZE[s].r + ZE[els[z - 1]].r); }); var q = Math.min(31 / mx, slot * 0.96 / mz); G.r = [];
      els.forEach(function(s, z){ var cur = z === i, xx = cx + (z - (ne - 1) / 2) * slot, vu = !on || t >= 18.2 || (t >= 7.9 && z <= i); G.r.push([xx - slot / 2, xx + slot / 2]); M.zone(ctx, function(y){ y.arc(xx, 518, ZE[s].r * q, 0, PID); }, "VE", cur ? 0.34 : 0.10); M.cercle(ctx, xx, 518, ZE[s].r * q, cur ? "VE" : M.pale(ctx, "VE", 0.35), cur ? 2.6 : 1.3);
        M.T(ctx, s, xx, 563, {s:17, st:cur ? "b" : "", c:cur ? "EN" : "GR", a:"center"}); if (vu) M.T(ctx, f2(zeffOf(s).Zeff), xx, 582, {s:mob ? 13.5 : 14.5, c:"RO", a:"center"}); });
      M.leg(ctx, W, 607, [["*Z* : noyau", "OR"], ["*S* : écran", "BL"], ["*Z*_{eff} : charge vue", "RO"]], mob ? 14.5 : 15.5); V.end();
      /* cases et note */
      ro.set(0, sym + " · Z = " + E.Z + " · " + E.cfg); ro.set(1, Q.core + " / " + Q.val); ro.set(2, vS ? "S = " + f2(Q.S) + " → Zeff = " + f2(Q.Zeff) : "?"); ro.set(3, E.r + " pm");
      var z0 = zeffOf(els[0]).Zeff, z1 = zeffOf(els[els.length - 1]).Zeff, el = els[els.length - 1]; if (on && t < 7.9){ nt("Chaque trait orange vaut une charge du noyau."); return; }
      nt((row === "p2" || row === "p3" ? "Le long de la " + ZROWS[row].lab + ", Z gagne 1 à chaque case, l'écran S seulement 0,35 : Zeff passe de " + f2(z0) + " (" + els[0] + ") à " + f2(z1) + " (" + el + ") et le rayon de " + ZE[els[0]].r + " à " + ZE[el].r + " pm." : "En descendant le " + ZROWS[row].lab + ", Zeff " + (row === "g1" ? "reste à 2,20 (sauf Li : 1,30)" : "passe seulement de " + f2(z0) + " à " + f2(z1)) + ", mais l'électron externe occupe une couche n plus grande : le rayon passe de " + ZE[els[0]].r + " à " + ZE[el].r + " pm.") + " <i>Règles de Slater ; rayons calculés (Clementi, 1967), couches internes agrandies pour être lisibles. Les trajectoires sont un schéma : un électron n'a pas d'orbite.</i>"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } else { var v = ZE[ZROWS[row].els[Math.min(i0, ZROWS[row].els.length - 1)]].r; rA = rA == null ? v : rA + (v - rA) * (1 - Math.exp(-dt * 6)); } render(); }).play();
  }
});
})();
/* </v8 ch-charge-effective> */

/* =====================================================================
   3. Ionique, covalente, métallique : ce que font les électrons (c02)
   ===================================================================== */
/* exemples : électronégativités de Pauling, rayons covalents et ioniques (pm), longueur de liaison (pm, molécule gazeuse) */
var BPAIR = [
  {k:"HH", a:"H", b:"H", xa:2.20, xb:2.20, ra:31, rb:31, ia:31, ib:31, d:74, ca:"#f2f4f7", cb:"#f2f4f7"},
  {k:"CH", a:"H", b:"C", xa:2.20, xb:2.55, ra:31, rb:76, ia:31, ib:76, d:109, ca:"#f2f4f7", cb:"#505a68"},
  {k:"HCl", a:"H", b:"Cl", xa:2.20, xb:3.16, ra:31, rb:102, ia:31, ib:102, d:127, ca:"#f2f4f7", cb:"#3fbf72"},
  {k:"HF", a:"H", b:"F", xa:2.20, xb:3.98, ra:31, rb:57, ia:31, ib:57, d:92, ca:"#f2f4f7", cb:"#9be37a"},
  {k:"NaCl", a:"Na", b:"Cl", xa:0.93, xb:3.16, ra:166, rb:102, ia:102, ib:181, d:236, ca:"#8f7cf2", cb:"#3fbf72"},
  {k:"KF", a:"K", b:"F", xa:0.82, xb:3.98, ra:203, rb:57, ia:138, ib:133, d:217, ca:"#b36ae0", cb:"#9be37a"}
];
BPAIR.forEach(function(p){ p.dx = Math.round((p.xb - p.xa) * 100) / 100; p.lab = p.a + "–" + p.b; });
function ionicPct(dx){ return 100 * (1 - Math.exp(-dx * dx / 4)); }
function bondType(dx){ return dx < 0.4 ? "covalente apolaire" : dx < 1.7 ? "covalente polaire" : "ionique"; }

SFA.sim({
  id:"ch-trois-liaisons", ch:"c02", tag:"Liaison chimique",
  titre:"Ionique, covalente, métallique : ce que font les électrons",
  resume:"Un curseur Δχ fait glisser le nuage électronique d'une paire d'atomes, du partage égal au transfert complet. Puis un cristal ionique et un métal : on branche une pile sur le métal, et un coup de marteau déforme le métal mais brise le cristal ionique.",
  but:"Mode « Paire d'atomes » : règle Δχ (curseur, exemples ou glisse le repère sur l'échelle en bas) et regarde où se trouve la paire d'électrons. Modes « Cristal ionique » et « Métal » : donne un coup de marteau et compare ; sur le métal, branche la pile pour voir les électrons libres dériver. Glisse sur la scène pour la tourner.",
  aRetenir:"Entre un non-métal et un autre atome, c'est la différence d'électronégativité Δχ qui décide. Δχ ≈ 0 : la paire est partagée également (covalente apolaire, H–H). Δχ moyen : partage inégal, charges partielles δ+ et δ− (covalente polaire, H–Cl). Δχ grand (au-delà de 1,7 environ) : l'électron est transféré, on obtient des ions (Na⁺ Cl⁻) tenus par l'attraction électrostatique. Entre atomes peu électronégatifs (métaux), les électrons de valence sont mis en commun dans tout le cristal : liaison métallique, avec une « mer » d'électrons libres, d'où la conduction électrique et la malléabilité. Un cristal ionique est dur mais cassant : décaler une couche met face à face des ions de même signe, qui se repoussent.",
  piege:"Il n'y a pas de frontière nette : le caractère ionique augmente continûment avec Δχ (estimation de Pauling : 100·(1 − e^(−Δχ²/4)) %, environ 21 % pour H–Cl et 71 % pour NaCl gazeux). Le seuil de 1,7 est une convention (certains cours prennent 2). Et un solide ionique ne conduit pas l'électricité : ses ions sont bloqués ; il conduit une fois fondu ou dissous.",
  build:function(k, S){
    var c = p3canvas(k, 0.74, 1.2);
    var st = {t:0, a:0.35, b:0.28, dx:0, auto:true, ph:0, hit:-1, autoH:0, el:[], cl:[], geo:null};
    var mS = k.seg("Mode", [["pair", "Paire d'atomes (Δχ)"], ["ion", "Cristal ionique"], ["met", "Métal"]], "pair", function(){ st.hit = -1; st.autoH = 0; makeSea(); });
    var eS = k.select("Exemple", BPAIR.map(function(p, i){ return [String(i), p.lab + " (Δχ = " + p3fmt(p.dx, 2) + ")"]; }), "0", function(v){ st.auto = false; aT.set(false); dS.set(BPAIR[+v].dx); st.dx = BPAIR[+v].dx; });
    var dS = k.slider("Différence d'électronégativité Δχ", 0, 3.2, 0.01, 0, "", function(v){ st.dx = v; st.auto = false; aT.set(false); });
    var aT = k.toggle("Balayer Δχ automatiquement", true, function(v){ st.auto = v; });
    k.button("Coup de marteau", function(){ hammer(); }, true);
    var pT = k.toggle("Brancher la pile (métal)", false);
    var ro = k.readouts(["Δχ", "Caractère ionique", "Type de liaison", "La paire d'électrons"]);
    var nt = k.note("", "ok");
    var ctls = Array.prototype.slice.call(k.ctrl.querySelectorAll(".ctl")), boxEx = ctls[1], boxD = ctls[2], boxA = ctls[3], boxP = ctls[4];
    var btnH = k.ctrl.querySelector(".btns");
    function hammer(){ if (mS.value === "pair") return; st.hit = 0; st.autoH = 0; }
    /* glisser : tourner la vue, ou déplacer le repère de l'échelle de Δχ */
    c.pointer(function(type, p){
      if (type === "down"){
        st.lx = p.x; st.ly = p.y; st.drag = true; st.onScale = mS.value === "pair" && st.scale && p.y > st.scale.y - 24 && p.y < st.scale.y + 22 && p.x > st.scale.x0 - 12 && p.x < st.scale.x1 + 12;
      }
      if ((type === "down" || type === "drag") && st.onScale){
        var v = Math.max(0, Math.min(3.2, (p.x - st.scale.x0) / (st.scale.x1 - st.scale.x0) * 3.2));
        st.dx = Math.round(v * 100) / 100; dS.set(st.dx); st.auto = false; aT.set(false); return;
      }
      if (type === "drag" && st.lx != null){ st.a = Math.max(-1.2, Math.min(1.2, st.a + (p.x - st.lx) * 0.01)); st.b = Math.max(-0.2, Math.min(0.9, st.b + (p.y - st.ly) * 0.01)); st.lx = p.x; st.ly = p.y; }
      if (type === "up"){ st.lx = null; st.drag = false; st.onScale = false; }
    });
    c.cv.style.cursor = "grab";
    /* nuage : échantillons gaussiens fixes (3D), qui frémissent */
    for (var i = 0; i < 340; i++){
      var u1 = Math.random() || 1e-9, u2 = Math.random(), u3 = Math.random() || 1e-9, u4 = Math.random();
      var g1 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * PI * u2), g2 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * PI * u2), g3 = Math.sqrt(-2 * Math.log(u3)) * Math.cos(2 * PI * u4);
      st.cl.push({n:[g1, g2, g3], w:Math.random() * 2 * PI, sp:0.6 + Math.random()});
    }
    /* mer d'électrons du métal (coordonnées réduites 0–1 dans le bloc) */
    function makeSea(){ st.el = []; for (var q = 0; q < 70; q++) st.el.push({x:Math.random(), y:Math.random(), z:Math.random(), vx:(Math.random() - 0.5), vy:(Math.random() - 0.5), vz:(Math.random() - 0.5)}); }
    makeSea();
    function nearest(dx){ var b = 0; BPAIR.forEach(function(p, i){ if (Math.abs(p.dx - dx) < Math.abs(BPAIR[b].dx - dx)) b = i; }); return b; }
    var lp = k.loop(function(dt){
      st.t += dt;
      var m = mS.value;
      if (m === "pair" && st.auto){ st.ph += dt; var u = (Math.sin(st.ph * 0.42 - PI / 2) + 1) / 2; st.dx = Math.round(u * 3.2 * 100) / 100; dS.set(st.dx); }
      if (m !== "pair"){
        if (st.hit >= 0){ st.hit += dt; if (st.hit > 6.2) st.hit = -1; }
        else { st.autoH += dt; if (st.autoH > 2.2){ st.autoH = 0; st.hit = 0; } }
      }
      if (m === "met"){
        var drift = pT.value ? 0.16 : 0;
        st.el.forEach(function(e){
          e.x += (e.vx * 0.5 + drift) * dt; e.y += e.vy * 0.5 * dt; e.z += e.vz * 0.5 * dt;
          if (Math.random() < dt * 2){ e.vx = Math.random() - 0.5; e.vy = Math.random() - 0.5; e.vz = Math.random() - 0.5; }
          if (e.x > 1) e.x -= 1; if (e.x < 0) e.x += 1; if (e.y > 1 || e.y < 0) e.vy *= -1; if (e.z > 1 || e.z < 0) e.vz *= -1;
          e.y = Math.max(0, Math.min(1, e.y)); e.z = Math.max(0, Math.min(1, e.z));
        });
      }
      k.redraw();
    });
    lp.play();

    /* ---------- décor commun : studio sombre avec un plan de travail ---------- */
    function studio(ctx, W, H, yF){
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#111b2d"); bg.addColorStop(0.6, "#1d2b44"); bg.addColorStop(1, "#0b111c");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      var sp = ctx.createRadialGradient(W * 0.5, yF * 0.55, 10, W * 0.5, yF * 0.55, W * 0.6); sp.addColorStop(0, "rgba(140,180,255,.16)"); sp.addColorStop(1, "rgba(140,180,255,0)");
      ctx.fillStyle = sp; ctx.fillRect(0, 0, W, H);
      var fl = ctx.createLinearGradient(0, yF, 0, H); fl.addColorStop(0, "#26354f"); fl.addColorStop(1, "#0d1422");
      ctx.fillStyle = fl; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(W, H); ctx.lineTo(W * 0.92, yF); ctx.lineTo(W * 0.08, yF); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.06)"; ctx.fillRect(W * 0.08, yF, W * 0.84, 1.5);
    }
    /* ---------- mode 1 : la paire d'atomes ---------- */
    function drawPair(ctx, W, H, ph){
      var dx = st.dx, P = BPAIR[nearest(dx)], f = ionicPct(dx) / 100, fs = smooth(f);
      if (eS.value !== String(nearest(dx))) eS.set(String(nearest(dx)));
      var yF = H * (ph ? 0.58 : 0.62);
      studio(ctx, W, H, yF);
      /* géométrie qui glisse d'un exemple à l'autre */
      var tg = {d:P.d, ra:P.ra + (P.ia - P.ra) * fs, rb:P.rb + (P.ib - P.rb) * fs, ext:P.d + P.ra + P.rb};
      if (!st.geo) st.geo = {d:tg.d, ra:tg.ra, rb:tg.rb, ext:tg.ext};
      ["d", "ra", "rb", "ext"].forEach(function(q){ st.geo[q] += (tg[q] - st.geo[q]) * 0.12; });
      var G = st.geo, sc = Math.min(W * (ph ? 0.8 : 0.6), yF * 1.6) / (G.ext + 70), cy = yF * 0.6, cx = W * 0.5;
      function prj(x, y, z){ var q = p3rot([x, y, z], st.a, st.b); return {x:cx + q[0] * sc, y:cy - q[1] * sc, z:q[2]}; }
      var A = prj(-G.d / 2, 0, 0), B = prj(G.d / 2, 0, 0);
      p3shadow(ctx, A.x, yF + 14, Math.max(14, G.ra * sc * 0.9), 7, 0.35); p3shadow(ctx, B.x, yF + 14, Math.max(14, G.rb * sc * 0.9), 7, 0.35);
      /* nuage propre de chaque atome (taille : rayon covalent → rayon ionique) */
      function halo(Pt, r, col, a){ var R = Math.max(18, r * sc * 1.15), g = ctx.createRadialGradient(Pt.x, Pt.y, 0, Pt.x, Pt.y, R); g.addColorStop(0, p3rgba(col, a)); g.addColorStop(1, p3rgba(col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(Pt.x, Pt.y, R, 0, 7); ctx.fill(); }
      halo(A, G.ra, P.ca === "#f2f4f7" ? "#cfd8e6" : P.ca, 0.35); halo(B, G.rb, P.cb === "#f2f4f7" ? "#cfd8e6" : P.cb, 0.35);
      /* la paire liante : centre et étalement interpolés entre « au milieu » et « sur B » */
      var cxp = -G.d / 2 + G.d * (0.5 + 0.5 * fs), sx = G.d * 0.34 * (1 - fs) + Math.max(G.rb, 40) * 0.45 * fs, syz = G.d * 0.25 * (1 - fs) + Math.max(G.rb, 40) * 0.45 * fs;
      var list = [];
      st.cl.forEach(function(e){
        var w = e.w + st.t * e.sp, n = e.n;
        var x = cxp + sx * (n[0] * 0.9 + 0.12 * Math.sin(w)), y = syz * (n[1] * 0.9 + 0.12 * Math.cos(w * 1.3)), z = syz * (n[2] * 0.9 + 0.12 * Math.sin(w * 0.7));
        var q = prj(x, y, z); list.push({x:q.x, y:q.y, z:q.z, dot:true});
      });
      list.push({x:A.x, y:A.y, z:A.z, atom:"A"}); list.push({x:B.x, y:B.y, z:B.z, atom:"B"});
      list.sort(function(u, v){ return u.z - v.z; });
      list.forEach(function(it){
        if (it.dot){ ctx.fillStyle = "rgba(255,214,90,.62)"; ctx.beginPath(); ctx.arc(it.x, it.y, 1.9, 0, 7); ctx.fill(); return; }
        var isA = it.atom === "A", r = Math.max(9, (isA ? G.ra : G.rb) * sc * 0.42), col = isA ? P.ca : P.cb;
        p3ball(ctx, it.x, it.y, r, col, 0.96);
        p3text(ctx, isA ? P.a : P.b, it.x, it.y + 0.5, {size:Math.max(11, Math.min(18, r * 0.8)), color:col === "#f2f4f7" || col === "#9be37a" ? "#0f1b2d" : "#fff", w:800});
      });
      /* charges partielles */
      var fsz = ph ? 15 : 17;
      if (f > 0.02){
        var lab1 = f > 0.85 ? "+" : "δ+", lab2 = f > 0.85 ? "−" : "δ−";
        p3text(ctx, lab1, A.x, A.y - Math.max(G.ra * sc * 1.0, 24) - 8, {size:fsz, color:"#ff8a7a", w:800, halo:"rgba(10,18,32,.8)"});
        p3text(ctx, lab2, B.x, B.y - Math.max(G.rb * sc * 1.0, 24) - 8, {size:fsz, color:"#7fb6ff", w:800, halo:"rgba(10,18,32,.8)"});
      }
      var tA = "χ(" + P.a + ") = " + p3fmt(P.xa, 2), tB = "χ(" + P.b + ") = " + p3fmt(P.xb, 2), fz = ph ? 10.5 : 11.5;
      var wA = p3tw(ctx, tA, fz, 800) + 14, wB = p3tw(ctx, tB, fz, 800) + 14, xA = A.x, xB = B.x;
      if (xB - xA < (wA + wB) / 2 + 8){ var mid = (xA + xB) / 2; xA = mid - (wA + wB) / 4 - 4; xB = mid + (wA + wB) / 4 + 4; }
      p3tag(ctx, tA, xA, yF + 32, {size:fz, bg:"rgba(255,255,255,.12)", color:"#dfe7f3"});
      p3tag(ctx, tB, xB, yF + 32, {size:fz, bg:"rgba(255,255,255,.12)", color:"#dfe7f3"});
      p3tag(ctx, "exemple proche : " + P.lab + " (Δχ = " + p3fmt(P.dx, 2) + ")", 10, 18, {align:"left", size:ph ? 11 : 12, bg:"rgba(255,255,255,.12)", color:"#fff"});
      /* jauge de partage : où est la paire ? */
      var ys = H - 30, gy = yF + 62, gw = ph ? W * 0.6 : W * 0.36, gx = W * 0.5 - gw / 2, pos = 0.5 + 0.5 * f;
      if (gy < ys - 44){
        p3text(ctx, "position de la paire", W * 0.5, gy - 13, {size:10.5, color:"#9fb3cf", w:700});
        ctx.fillStyle = "rgba(255,255,255,.1)"; p3rr(ctx, gx, gy - 4, gw, 8, 4); ctx.fill();
        ctx.fillStyle = "rgba(255,214,90,.85)"; p3rr(ctx, gx, gy - 4, gw * pos, 8, 4); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.fillRect(gx + gw / 2 - 1, gy - 7, 2, 14);
        p3text(ctx, P.a, gx - 8, gy, {size:11, color:"#dfe7f3", w:800, align:"right"}); p3text(ctx, P.b, gx + gw + 8, gy, {size:11, color:"#dfe7f3", w:800, align:"left"});
      }
      /* échelle de Δχ avec zones et repère qu'on peut glisser */
      var x0 = ph ? 30 : W * 0.14, x1 = ph ? W - 22 : W * 0.86;
      st.scale = {x0:x0, x1:x1, y:ys};
      function X(v){ return x0 + v / 3.2 * (x1 - x0); }
      [[0, 0.4, "#5aa0e0", ph ? "apol." : "apolaire"], [0.4, 1.7, "#9b7be0", "polaire"], [1.7, 3.2, "#e0735a", "ionique"]].forEach(function(zn){
        ctx.fillStyle = p3rgba(zn[2], 0.85); p3rr(ctx, X(zn[0]) + 1, ys - 5, X(zn[1]) - X(zn[0]) - 2, 10, 4); ctx.fill();
        p3text(ctx, zn[3], (X(zn[0]) + X(zn[1])) / 2, ys + 17, {size:ph ? 10 : 11, color:"#c9d6e8", w:800});
      });
      [0, 1, 2, 3].forEach(function(v){ p3text(ctx, String(v), X(v), ys - 15, {size:10, color:"#8ea3c0", w:700}); });
      var mx = X(dx);
      ctx.fillStyle = "#ffc93c"; ctx.beginPath(); ctx.moveTo(mx, ys - 6); ctx.lineTo(mx - 7, ys - 18); ctx.lineTo(mx + 7, ys - 18); ctx.closePath(); ctx.fill();
      p3ball(ctx, mx, ys, 8, "#ffc93c");
      p3text(ctx, "Δχ", x0 - 8, ys, {size:11, color:"#c9d6e8", w:800, align:"right"});
      ro.set(0, p3fmt(dx, 2));
      ro.set(1, p3fmt(ionicPct(dx), 0) + " %");
      ro.set(2, bondType(dx));
      ro.set(3, dx < 0.005 ? "partagée à 50 / 50" : p3fmt(50 + 50 * f, 0) + " % côté " + P.b + (f >= 0.005 ? " (δ ≈ ±" + p3fmt(f, 2) + " e)" : ""));
      nt.set(dx < 0.4 ? "Δχ = " + p3fmt(dx, 2) + " : les deux atomes tirent presque autant sur la paire. Elle reste au milieu : liaison covalente apolaire (comme H–H ou C–H)." :
        dx < 1.7 ? "Δχ = " + p3fmt(dx, 2) + " : l'atome le plus électronégatif (" + P.b + ") attire la paire vers lui. Elle reste partagée, mais inégalement : charges partielles δ+ et δ−, liaison covalente polaire (caractère ionique ≈ " + p3fmt(ionicPct(dx), 0) + " %)." :
        "Δχ = " + p3fmt(dx, 2) + " : la paire est presque entièrement chez " + P.b + ". On parle de transfert d'électron et d'ions (" + (P.k === "NaCl" ? "Na⁺ et Cl⁻" : P.k === "KF" ? "K⁺ et F⁻" : P.a + "⁺ et " + P.b + "⁻") + ") : liaison ionique (caractère ionique ≈ " + p3fmt(ionicPct(dx), 0) + " %). Le cation rétrécit, l'anion gonfle." + (P.k === "HF" ? " Attention : HF reste en réalité une molécule covalente très polaire ; le seuil de 1,7 n'est qu'un repère." : ""), "ok");
    }
    /* ---------- modes 2 et 3 : cristal ionique et métal, en 3D, avec un marteau ---------- */
    var NX = 8, NY = 4, ND = 3;
    function drawCrystal(ctx, W, H, ph, metal){
      var yF = H * (ph ? 0.66 : 0.72);
      studio(ctx, W, H, yF);
      var h = st.hit, sh = 0, sep = 0, phase = "repos";
      /* chronologie du coup : 0–0,45 s le marteau descend ; 0,45–1,1 s la couche glisse ; ensuite cassure (ionique) ; retour à 5,4 s */
      if (h >= 0){
        if (h < 0.45) phase = "marteau";
        else { sh = smooth((h - 0.45) / 0.6); phase = "glisse"; }
        if (!metal && h > 1.1){ sep = Math.pow(smooth((h - 1.1) / 1.3), 1.4); phase = "casse"; }
        if (metal && h > 1.1) phase = "deforme";
        if (h > 5.4){ var back = smooth((h - 5.4) / 0.8); sh *= 1 - back; sep *= 1 - back; }
      }
      var d = Math.min(W * (ph ? 0.074 : 0.064), H * 0.1), cx = W * (ph ? 0.57 : 0.53), cy = yF - (NY * 0.5 + 0.7) * d;
      function prj(x, y, z){ var q = p3rot([x, y, z], st.a, st.b); return {x:cx + q[0] * d, y:cy - q[1] * d, z:q[2]}; }
      p3shadow(ctx, cx, yF + 6, NX * d * 0.62, 12, 0.4);
      var list = [];
      for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) for (var kz = 0; kz < ND; kz++){
        var upper = j >= NY / 2, x = i - (NX - 1) / 2, y = j - (NY - 1) / 2, z = kz - (ND - 1) / 2;
        if (upper){
          x += sh;
          /* cassure : le bloc supérieur bascule et s'éloigne */
          if (sep > 0){ var ang = sep * 0.28, xr = x - (NX / 2), yr = y; x = NX / 2 + xr * Math.cos(ang) - yr * Math.sin(ang) + sep * 0.5; y = xr * Math.sin(ang) + yr * Math.cos(ang) + sep * 0.9; }
        }
        var pos = metal ? 1 : ((i + j + kz) % 2 === 0 ? 1 : -1);
        var q = prj(x, y, z);
        list.push({x:q.x, y:q.y, z:q.z, s:pos});
      }
      if (metal){
        st.el.forEach(function(e){
          var x = (e.x - 0.5) * NX, y = (e.y - 0.5) * NY, z = (e.z - 0.5) * ND;
          if (y > 0) x += sh;
          var q = prj(x, y, z); list.push({x:q.x, y:q.y, z:q.z + 0.001, e:true});
        });
      }
      list.sort(function(u, v){ return u.z - v.z; });
      var rI = d * 0.42, rC = d * 0.34, rA = d * 0.5;
      list.forEach(function(it){
        if (it.e){ var g = ctx.createRadialGradient(it.x, it.y, 0, it.x, it.y, 6); g.addColorStop(0, "rgba(255,225,120,.95)"); g.addColorStop(1, "rgba(255,225,120,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(it.x, it.y, 6, 0, 7); ctx.fill(); ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.arc(it.x, it.y, 1.8, 0, 7); ctx.fill(); return; }
        if (metal){ p3ball(ctx, it.x, it.y, rI, "#a9b6c8"); if (rI > 9) p3text(ctx, "+", it.x, it.y + 0.5, {size:Math.min(14, rI * 0.9), color:"#24364f", w:800}); return; }
        var r = it.s > 0 ? rC : rA;
        p3ball(ctx, it.x, it.y, r, it.s > 0 ? "#8f7cf2" : "#3fbf72");
        if (r > 9) p3text(ctx, it.s > 0 ? "+" : "−", it.x, it.y + 0.5, {size:Math.min(15, r * 0.85), color:"#fff", w:800});
      });
      var msgY = 48;
      if (!metal && sh > 0.85 && sep < 0.9){
        var pl = prj(-(NX - 1) / 2 - 0.6, 0, (ND - 1) / 2), pr = prj((NX - 1) / 2 + 1.6, 0, (ND - 1) / 2);
        for (var q2 = 0; q2 <= NX; q2++){
          var xx = pl.x + (pr.x - pl.x) * q2 / NX, yy = pl.y + (pr.y - pl.y) * q2 / NX, fl = 0.5 + 0.5 * Math.sin(st.t * 30 + q2);
          ctx.strokeStyle = "rgba(255,90,70," + (0.5 + 0.45 * fl) * (1 - sep) + ")"; ctx.lineWidth = 2.4; ctx.beginPath();
          ctx.moveTo(xx - 5, yy - 7); ctx.lineTo(xx + 3, yy - 1); ctx.lineTo(xx - 3, yy + 2); ctx.lineTo(xx + 5, yy + 8); ctx.stroke();
        }
        p3tag(ctx, "+ face à +, − face à − : répulsion !", cx, msgY, {size:ph ? 11 : 12.5, bg:"rgba(224,72,62,.92)", color:"#fff"});
      }
      if (!metal && sep >= 0.9 && h < 5.4) p3tag(ctx, "le cristal se fend : dur mais cassant", cx, msgY, {size:ph ? 11 : 12.5, bg:"rgba(224,72,62,.92)", color:"#fff"});
      if (metal && sh > 0.85 && h < 5.4) p3tag(ctx, ph ? "les couches glissent : le métal plie" : "les couches glissent, la mer d'électrons suit : le métal plie", cx, msgY, {size:ph ? 11 : 12.5, bg:"rgba(47,191,113,.94)", color:"#05301a"});
      /* marteau tenu par une main, qui frappe le bloc supérieur par la gauche */
      var hp = prj(-(NX - 1) / 2 - 0.5, (NY - 1) / 2 - 0.4, 0);
      var swing = h < 0 ? -1.0 + 0.06 * Math.sin(st.t * 2.4) : h < 0.45 ? -1.0 + 1.0 * smooth(h / 0.45) : h < 1.1 ? 0 : -0.8 * smooth((h - 1.1) / 0.8);
      drawHammer(ctx, hp.x - d * 0.45, hp.y, d, swing);
      /* pile branchée sur le métal */
      if (metal && pT.value){
        var L = prj(-(NX - 1) / 2 - 0.5, -(NY - 1) / 2, 0), R2 = prj((NX - 1) / 2 + 0.5, -(NY - 1) / 2, 0), by = Math.min(H - 20, yF + (ph ? 40 : 34));
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#e0483e"; ctx.beginPath(); ctx.moveTo(R2.x, R2.y); ctx.lineTo(R2.x + 14, R2.y); ctx.lineTo(R2.x + 14, by); ctx.lineTo(cx + 34, by); ctx.stroke();
        ctx.strokeStyle = "#7c8aa0"; ctx.beginPath(); ctx.moveTo(L.x, L.y); ctx.lineTo(L.x - 14, L.y); ctx.lineTo(L.x - 14, by); ctx.lineTo(cx - 34, by); ctx.stroke();
        var gb = ctx.createLinearGradient(0, by - 13, 0, by + 13); gb.addColorStop(0, "#f2c14e"); gb.addColorStop(0.5, "#d18f1d"); gb.addColorStop(1, "#7a4e0b");
        ctx.fillStyle = gb; p3rr(ctx, cx - 34, by - 13, 68, 26, 6); ctx.fill();
        ctx.fillStyle = "#3a3f4a"; p3rr(ctx, cx - 34, by - 13, 20, 26, 6); ctx.fill();
        p3text(ctx, "−", cx - 24, by, {size:16, color:"#fff", w:800}); p3text(ctx, "+", cx + 25, by, {size:16, color:"#3a2a00", w:800});
        p3text(ctx, "pile", cx + 5, by, {size:11, color:"#3a2a00", w:800});
        var ay = Math.max(84, cy - NY * d * 0.75 - 14);
        p3arrow(ctx, cx - NX * d * 0.3, ay, cx + NX * d * 0.3, ay, "#ffd36b", 2.5);
        p3text(ctx, "électrons → borne +", cx, ay - 13, {size:ph ? 10.5 : 11.5, color:"#ffe39a", w:800, halo:"rgba(10,18,32,.85)"});
      }
      return phase;
    }
    function drawHammer(ctx, x, y, d, ang){
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
      /* la tête frappe à l'origine ; le manche part vers la gauche */
      var L = d * 2.6;
      var gw = ctx.createLinearGradient(0, -d * 0.13, 0, d * 0.13); gw.addColorStop(0, "#d9a96a"); gw.addColorStop(1, "#8a5a2b");
      ctx.fillStyle = gw; p3rr(ctx, -L, -d * 0.13, L, d * 0.26, d * 0.1); ctx.fill();
      var gh = ctx.createLinearGradient(-d * 0.35, 0, d * 0.35, 0); gh.addColorStop(0, "#5f6b7d"); gh.addColorStop(0.45, "#e3e8ef"); gh.addColorStop(1, "#3a4352");
      ctx.fillStyle = gh; p3rr(ctx, -d * 0.35, -d * 0.6, d * 0.7, d * 1.2, d * 0.12); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(-d * 0.2, -d * 0.52, d * 0.08, d * 1.04);
      var hx = -L * 0.8;
      var gs = ctx.createLinearGradient(0, -d * 0.4, 0, d * 0.4); gs.addColorStop(0, "#f2c3a5"); gs.addColorStop(1, "#c98b6c");
      ctx.fillStyle = "#2f5fb3"; p3rr(ctx, hx - d * 1.5, -d * 0.34, d * 1.2, d * 0.68, d * 0.2); ctx.fill();
      ctx.fillStyle = gs; ctx.beginPath(); ctx.ellipse(hx, 0, d * 0.3, d * 0.34, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = "rgba(120,70,50,.5)"; ctx.lineWidth = 1; for (var f = -1; f <= 1; f++){ ctx.beginPath(); ctx.moveTo(hx + f * d * 0.11, -d * 0.28); ctx.lineTo(hx + f * d * 0.11, d * 0.05); ctx.stroke(); }
      ctx.restore();
    }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, m = mS.value;
      boxEx.style.display = boxD.style.display = boxA.style.display = m === "pair" ? "" : "none";
      boxP.style.display = m === "met" ? "" : "none";
      if (btnH) btnH.style.display = m === "pair" ? "none" : "";
      ctx.clearRect(0, 0, W, H);
      if (m === "pair"){ drawPair(ctx, W, H, ph); return; }
      var metal = m === "met", phase = drawCrystal(ctx, W, H, ph, metal);
      p3tag(ctx, metal ? "Métal : cations dans une mer d'électrons" : "Cristal ionique : Na⁺ et Cl⁻ alternés", 10, 18, {align:"left", size:ph ? 11 : 12, bg:"rgba(255,255,255,.12)", color:"#fff"});
      ro.set(0, metal ? "faible χ des deux atomes (Δχ = 0)" : "2,23 (Na–Cl)");
      ro.set(1, metal ? "aucun : électrons mis en commun" : "≈ 71 % (transfert)");
      ro.set(2, metal ? "métallique" : "ionique");
      ro.set(3, metal ? (pT.value ? "dérivent vers la borne +" : "libres, agitation au hasard") : "sur les Cl⁻ (ions fixes)");
      var txt = metal ?
        (phase === "repos" || phase === "marteau" ? "Chaque atome du métal a cédé ses électrons de valence à une « mer » commune, qui baigne les cations et les tient ensemble." : "Le coup a fait glisser les couches de cations d'un cran ; la mer d'électrons se réarrange aussitôt et la cohésion reste la même : le métal se déforme sans casser (malléable, ductile).") + (pT.value ? " Pile branchée : les électrons libres gardent leur agitation mais dérivent tous vers la borne + : c'est le courant électrique (le sens conventionnel du courant est l'opposé)." : " Branche la pile pour voir la conduction.") :
        (phase === "repos" || phase === "marteau" ? "Chaque Na⁺ est entouré de Cl⁻ et inversement : l'attraction entre charges opposées tient le cristal, qui est dur. Ses ions sont bloqués : il ne conduit pas à l'état solide." : "Le coup décale une couche d'un ion : les Na⁺ se retrouvent face aux Na⁺ et les Cl⁻ face aux Cl⁻. Les charges de même signe se repoussent et le cristal se fend le long de ce plan : un solide ionique est dur mais cassant.");
      nt.set(txt, "ok");
    });
  }
});

/* =====================================================================
   4. Quand le gaz parfait se trompe : piston 3D et équation de van der Waals (L06)
   ===================================================================== */
var RB = 0.0831446;   /* R en L·bar·mol⁻¹·K⁻¹ */
/* constantes de van der Waals usuelles : a en L²·bar·mol⁻², b en L·mol⁻¹ ; M en g/mol */
var VDW = {
  id:{n:"gaz parfait", a:0, b:0, M:28, col:"#8a96a8", atoms:1},
  He:{n:"He", a:0.0346, b:0.0238, M:4.003, col:"#f0b13c", atoms:1},
  N2:{n:"N₂", a:1.370, b:0.0387, M:28.014, col:"#4f7fdc", atoms:2},
  CO2:{n:"CO₂", a:3.640, b:0.04267, M:44.009, col:"#5d6675", atoms:3}
};
var VMIN = 0.08, VMAX = 2.5;
function vdwP(g, V, T){ var G = VDW[g]; return RB * T / (V - G.b) - G.a / (V * V); }
function vdwZ(g, V, T){ return vdwP(g, V, T) * V / (RB * T); }

SFA.sim({
  id:"ch-gaz-reel", ch:"L06", tag:"Gaz",
  titre:"Quand le gaz parfait se trompe",
  resume:"Un piston en 3D où les molécules ont un volume et s'attirent. Comprime fort ou refroidis : PV/(nRT) quitte 1 sur la courbe. Compare He, N₂, CO₂ et le gaz parfait.",
  but:"Choisis le gaz, puis tire sur la poignée du piston (ou le curseur) pour comprimer une mole de gaz, et règle la température. La loupe montre les molécules à la bonne taille : regarde-les se serrer et s'attirer. Sur le graphique, Z = PV/(nRT) en fonction de P pour les quatre gaz : glisse sur la courbe pour changer la compression.",
  aRetenir:"Pour un gaz parfait, Z = PV/(nRT) = 1 toujours. Un gaz réel s'en écarte quand il est comprimé ou froid. Équation de van der Waals : (P + a·n²/V²)(V − n·b) = nRT. Le terme a (attractions entre molécules) fait baisser la pression sur les parois : Z < 1, surtout pour les gaz « collants » comme CO₂ et à basse température. Le terme b (volume propre des molécules) réduit la place disponible : Z > 1 aux fortes pressions, et c'est ce qui domine pour He, dont les attractions sont minuscules.",
  piege:"Ce n'est pas la nature du gaz qui compte pour un gaz parfait, mais elle compte pour un gaz réel : à mêmes n, V et T, CO₂ exerce en général une pression plus faible que He (ses attractions dominent) ; aux très fortes compressions et hautes températures, son volume propre plus grand peut inverser l'ordre. Autre piège : à pression ordinaire (quelques bars) tous ces gaz sont presque parfaits ; l'écart devient grand vers 50 à 500 bar. Et en dessous de 304 K (sa température critique), le CO₂ comprimé se liquéfie : on n'a plus un gaz.",
  build:function(k, S){
    var c = p3canvas(k, 0.66, 1.2), g = k.canvas(220);
    var st = {t:0, a:-0.35, b:0.32, V:1.0, mol:[], loupe:[], dragP:false};
    var gS = k.seg("Gaz", [["id", "Gaz parfait"], ["He", "He"], ["N2", "N₂"], ["CO2", "CO₂"]], "CO2", function(){ makeLoupe(); });
    var vS = k.slider("Volume V (n = 1 mol, poignée du piston)", 0, 100, 0.1, 0, "", function(u){ st.V = VMIN * Math.pow(VMAX / VMIN, u / 100); });
    var tS = k.slider("Température T", 310, 1000, 5, 320, "K");
    var ro = k.readouts(["Pression (modèle de van der Waals)", "Si le gaz était parfait", "Z = PV/(nRT)", "Ce qui domine"]);
    var nt = k.note("", "ok");
    function uOf(V){ return 100 * Math.log(V / VMIN) / Math.log(VMAX / VMIN); }
    vS.set(uOf(st.V));
    function setV(V){ st.V = Math.max(VMIN, Math.min(VMAX, V)); vS.set(uOf(st.V)); }
    /* molécules du cylindre (3D, coordonnées réduites) */
    for (var i = 0; i < 34; i++) st.mol.push({x:Math.random() * 2 - 1, y:Math.random(), z:Math.random() * 2 - 1, vx:Math.random() - 0.5, vy:Math.random() - 0.5, vz:Math.random() - 0.5});
    /* molécules de la loupe : disques durs qui s'attirent (dynamique 2D) */
    function makeLoupe(){
      st.loupe = [];
      for (var q = 0; q < 90; q++) st.loupe.push({x:(Math.random() - 0.5) * 1.4, y:(Math.random() - 0.5) * 1.4, vx:Math.random() - 0.5, vy:Math.random() - 0.5, an:Math.random() * 6.3, w:(Math.random() - 0.5) * 4});
    }
    makeLoupe();
    function loupeN(){ return Math.max(2, Math.min(90, Math.round(5.6 / st.V))); }
    function molR(){ var G = VDW[gS.value]; return G.b ? 0.075 * Math.pow(G.b / 0.04267, 1 / 3) : 0.022; }
    /* ---------- souris : poignée du piston, rotation de la vue ---------- */
    c.pointer(function(type, p){
      if (type === "down"){
        st.lx = p.x; st.ly = p.y;
        st.dragP = st.handle && Math.abs(p.x - st.handle.x) < 60 && Math.abs(p.y - st.handle.y) < 26;
        st.drag = true;
      }
      if (type === "drag"){
        if (st.dragP && st.cyl){ var hh = (st.cyl.yb - p.y - st.cyl.off) / st.cyl.hmax; setV(hh * VMAX); }
        else if (st.lx != null){ st.a = Math.max(-1.1, Math.min(1.1, st.a + (p.x - st.lx) * 0.01)); st.b = Math.max(0.05, Math.min(0.8, st.b + (p.y - st.ly) * 0.01)); }
        st.lx = p.x; st.ly = p.y;
      }
      if (type === "up"){ st.lx = null; st.drag = false; st.dragP = false; }
      if (type === "move"){ var on = st.handle && Math.abs(p.x - st.handle.x) < 60 && Math.abs(p.y - st.handle.y) < 26; c.cv.style.cursor = on ? "ns-resize" : "grab"; }
    });
    c.cv.style.cursor = "grab";
    /* graphique : glisser horizontalement = choisir la pression sur la courbe du gaz choisi */
    g.pointer(function(type, p){
      if ((type === "down" || type === "drag") && st.gx){
        var P = st.gx.inv(p.x), gg = gS.value, T = tS.value, lo = VMIN, hi = VMAX;
        if (P <= 0) return;
        for (var it = 0; it < 50; it++){ var mid = Math.sqrt(lo * hi); if (vdwP(gg, mid, T) > P) lo = mid; else hi = mid; }
        setV(Math.sqrt(lo * hi)); k.redraw();
      }
    });
    g.cv.style.cursor = "ew-resize";

    var lp = k.loop(function(dt){
      st.t += dt;
      var G = VDW[gS.value], T = tS.value, vsc = Math.sqrt(T / G.M) / Math.sqrt(320 / 28);
      /* cylindre : rebonds simples */
      st.mol.forEach(function(m){
        m.x += m.vx * dt * 1.6 * vsc; m.y += m.vy * dt * 1.6 * vsc / Math.max(0.15, st.V / VMAX); m.z += m.vz * dt * 1.6 * vsc;
        if (m.x > 0.85 || m.x < -0.85) m.vx *= -1; if (m.z > 0.85 || m.z < -0.85) m.vz *= -1; if (m.y > 0.95 || m.y < 0.05) m.vy *= -1;
        m.x = Math.max(-0.85, Math.min(0.85, m.x)); m.z = Math.max(-0.85, Math.min(0.85, m.z)); m.y = Math.max(0.05, Math.min(0.95, m.y));
      });
      /* loupe : disques durs + attraction (si a > 0), thermostat doux */
      var N = loupeN(), r = molR(), L = st.loupe, aF = G.a ? 0.9 * G.a / 3.64 * (320 / T) : 0, v0 = 0.55 * vsc, ek = 0;
      for (var i = 0; i < N; i++){
        var A = L[i];
        for (var j = i + 1; j < N; j++){
          var B = L[j], dx = B.x - A.x, dy = B.y - A.y, d2 = dx * dx + dy * dy, dm = 2 * r;
          if (d2 < 1e-10) continue;
          var d = Math.sqrt(d2), nx = dx / d, ny = dy / d;
          if (d < dm){
            /* choc élastique et séparation */
            var rv = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny;
            if (rv < 0){ A.vx += rv * nx; A.vy += rv * ny; B.vx -= rv * nx; B.vy -= rv * ny; }
            var ov = (dm - d) / 2; A.x -= nx * ov; A.y -= ny * ov; B.x += nx * ov; B.y += ny * ov;
          } else if (aF && d < 3.2 * r){
            var f = aF * dt * 0.6; A.vx += nx * f; A.vy += ny * f; B.vx -= nx * f; B.vy -= ny * f;
          }
        }
      }
      for (var q = 0; q < N; q++){
        var M = L[q]; M.x += M.vx * dt; M.y += M.vy * dt; M.an += M.w * dt;
        var rr = Math.hypot(M.x, M.y), lim = 1 - r;
        if (rr > lim){ var ux = M.x / rr, uy = M.y / rr, vn = M.vx * ux + M.vy * uy; if (vn > 0){ M.vx -= 2 * vn * ux; M.vy -= 2 * vn * uy; } M.x = ux * lim; M.y = uy * lim; }
        ek += M.vx * M.vx + M.vy * M.vy;
      }
      var vm = Math.sqrt(ek / N) || 1e-6, kk = 1 + (v0 / vm - 1) * Math.min(1, dt * 3);
      for (q = 0; q < N; q++){ L[q].vx *= kk; L[q].vy *= kk; }
      k.redraw();
    });
    lp.play();

    /* ---------- dessin de la scène ---------- */
    function drawScene(ctx, W, H, ph){
      var G = VDW[gS.value], T = tS.value, V = st.V, P = vdwP(gS.value, V, T), Pid = RB * T / V;
      /* labo : mur carrelé, paillasse */
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#e9eef5"); bg.addColorStop(0.7, "#d5dde8"); bg.addColorStop(1, "#b8c3d2");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(120,140,170,.18)"; ctx.lineWidth = 1;
      for (var x = 0; x < W; x += 40){ ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H * 0.8); ctx.stroke(); }
      for (var y = 0; y < H * 0.8; y += 40){ ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke(); }
      var yT = H * 0.86;
      var tp = ctx.createLinearGradient(0, yT - 10, 0, H); tp.addColorStop(0, "#3b4659"); tp.addColorStop(0.15, "#2a3343"); tp.addColorStop(1, "#151b25");
      ctx.fillStyle = tp; ctx.fillRect(0, yT - 6, W, H - yT + 6);
      ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.fillRect(0, yT - 6, W, 2);
      /* géométrie du cylindre (vu en 3D : ellipses de face selon l'inclinaison) */
      var cx = ph ? W * 0.24 : W * 0.27, R = Math.min(W * (ph ? 0.13 : 0.1), H * 0.16), ey = R * Math.max(0.12, Math.sin(st.b)) ;
      var yb = yT - 46, hmax = Math.max(60, yb - 70 - ey);
      var off = 6, h = hmax * V / VMAX + off;
      st.cyl = {yb:yb, hmax:hmax, off:off};
      /* plaque chauffante (couleur selon T) */
      var heat = (T - 310) / 690, pg = ctx.createLinearGradient(0, yb + 8, 0, yb + 40);
      pg.addColorStop(0, "#59616e"); pg.addColorStop(1, "#2c323c");
      p3shadow(ctx, cx, yT - 2, R * 1.6, 8, 0.4);
      ctx.fillStyle = pg; p3rr(ctx, cx - R * 1.45, yb + 8, R * 2.9, 34, 6); ctx.fill();
      ctx.fillStyle = "rgba(255," + Math.round(140 - 80 * heat) + ",40," + (0.25 + 0.7 * heat) + ")"; ctx.beginPath(); ctx.ellipse(cx, yb + 10, R * 1.2, Math.max(3, ey * 0.6), 0, 0, 7); ctx.fill();
      p3text(ctx, "T = " + p3int(T) + " K", cx, yb + 28, {size:ph ? 10.5 : 11.5, color:"#ffd9b0", w:800});
      /* fond du cylindre et gaz */
      var top = yb - h;
      var gz = ctx.createLinearGradient(cx - R, 0, cx + R, 0);
      gz.addColorStop(0, p3rgba(G.col, 0.18)); gz.addColorStop(0.5, p3rgba(G.col, 0.08 + 0.25 * Math.min(1, 0.25 / V))); gz.addColorStop(1, p3rgba(G.col, 0.22));
      ctx.fillStyle = gz; ctx.beginPath(); ctx.moveTo(cx - R, top); ctx.lineTo(cx - R, yb); ctx.ellipse(cx, yb, R, ey, 0, PI, 0, true); ctx.lineTo(cx + R, top); ctx.ellipse(cx, top, R, ey, 0, 0, PI, false); ctx.fill();
      /* molécules dans le cylindre (projection simple : x, z sur l'ellipse, y sur la hauteur) */
      var ca = Math.cos(st.a), sa = Math.sin(st.a), list = [];
      st.mol.forEach(function(m){ var xr = m.x * ca + m.z * sa, zr = -m.x * sa + m.z * ca; list.push({x:cx + xr * R * 0.92, y:yb - off * 0.5 - m.y * (h - off) + zr * ey * 0.9, z:zr}); });
      list.sort(function(u, v){ return u.z - v.z; });
      var mr = Math.max(2, Math.min(5, 2 + 2.5 * Math.min(1, 0.3 / V)));
      list.forEach(function(q){ p3ball(ctx, q.x, q.y, mr, G.col, 0.85); });
      /* paroi de verre */
      var gl = ctx.createLinearGradient(cx - R, 0, cx + R, 0);
      gl.addColorStop(0, "rgba(255,255,255,.32)"); gl.addColorStop(0.12, "rgba(255,255,255,.06)"); gl.addColorStop(0.8, "rgba(255,255,255,.04)"); gl.addColorStop(0.92, "rgba(255,255,255,.4)"); gl.addColorStop(1, "rgba(160,180,210,.3)");
      var ctop = yb - hmax - off - 18;
      ctx.fillStyle = gl; ctx.fillRect(cx - R, ctop, 2 * R, yb - ctop);
      ctx.strokeStyle = "rgba(90,110,140,.65)"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(cx - R, ctop); ctx.lineTo(cx - R, yb); ctx.moveTo(cx + R, ctop); ctx.lineTo(cx + R, yb); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, yb, R, ey, 0, 0, PI); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, ctop, R, ey, 0, 0, 2 * PI); ctx.stroke();
      /* graduations en litres */
      var fz = ph ? 9.5 : 10.5;
      for (var Lv = 0.5; Lv <= VMAX + 1e-9; Lv += 0.5){ var yy = yb - off - hmax * Lv / VMAX; ctx.strokeStyle = "rgba(40,60,90,.55)"; ctx.beginPath(); ctx.moveTo(cx + R - 9, yy); ctx.lineTo(cx + R, yy); ctx.stroke(); p3text(ctx, p3fmt(Lv, 1) + " L", cx + R + 5, yy, {size:fz, color:"#33445e", align:"left", w:700}); }
      /* piston : disque d'acier, tige et poignée */
      var pgr = ctx.createLinearGradient(cx - R, 0, cx + R, 0); pgr.addColorStop(0, "#6c7686"); pgr.addColorStop(0.4, "#dfe5ee"); pgr.addColorStop(1, "#4b5464");
      ctx.fillStyle = pgr; ctx.beginPath(); ctx.moveTo(cx - R, top); ctx.lineTo(cx - R, top - 12); ctx.ellipse(cx, top - 12, R, ey, 0, PI, 0, false); ctx.lineTo(cx + R, top); ctx.ellipse(cx, top, R, ey, 0, 0, PI, false); ctx.fill();
      ctx.fillStyle = "#c6ced9"; ctx.beginPath(); ctx.ellipse(cx, top - 12, R, ey, 0, 0, 7); ctx.fill(); ctx.strokeStyle = "#7d8796"; ctx.stroke();
      var rodTop = Math.min(top - 40, ctop - 26);
      var rg = ctx.createLinearGradient(cx - 5, 0, cx + 5, 0); rg.addColorStop(0, "#7d8796"); rg.addColorStop(0.5, "#eef2f7"); rg.addColorStop(1, "#5c6574");
      ctx.fillStyle = rg; ctx.fillRect(cx - 5, rodTop, 10, top - 12 - rodTop);
      var hgr = ctx.createLinearGradient(0, rodTop - 12, 0, rodTop + 6); hgr.addColorStop(0, "#e86d5c"); hgr.addColorStop(1, "#a8322a");
      ctx.fillStyle = hgr; p3rr(ctx, cx - 36, rodTop - 12, 72, 16, 8); ctx.fill();
      st.handle = {x:cx, y:rodTop - 4};
      if (!ph || W > 380) p3text(ctx, "tire ou pousse", cx, rodTop - 22, {size:fz, color:"#6b7a90", w:800});
      /* manomètre relié au bas du cylindre */
      var mx = cx + R + (ph ? 62 : 88), my = yb - 52, mR = ph ? 30 : 38;
      ctx.strokeStyle = "#7d8796"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx + R, yb - 12); ctx.lineTo(mx, yb - 12); ctx.lineTo(mx, my + mR); ctx.stroke();
      var dg = ctx.createRadialGradient(mx - mR * 0.3, my - mR * 0.3, 2, mx, my, mR); dg.addColorStop(0, "#ffffff"); dg.addColorStop(1, "#d3dae4");
      ctx.fillStyle = "#59616e"; ctx.beginPath(); ctx.arc(mx, my, mR + 4, 0, 7); ctx.fill();
      ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(mx, my, mR, 0, 7); ctx.fill();
      var PM = 800;
      for (var tk = 0; tk <= 8; tk++){ var an = PI * 0.75 + tk / 8 * PI * 1.5; ctx.strokeStyle = "#33445e"; ctx.lineWidth = tk % 2 ? 1 : 2; ctx.beginPath(); ctx.moveTo(mx + Math.cos(an) * mR * 0.78, my + Math.sin(an) * mR * 0.78); ctx.lineTo(mx + Math.cos(an) * mR * 0.92, my + Math.sin(an) * mR * 0.92); ctx.stroke(); }
      var na = PI * 0.75 + Math.min(1, P / PM) * PI * 1.5;
      ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + Math.cos(na) * mR * 0.8, my + Math.sin(na) * mR * 0.8); ctx.stroke();
      p3ball(ctx, mx, my, 3.5, "#33445e");
      p3text(ctx, "bar", mx, my + mR * 0.42, {size:9, color:"#6b7a90", w:800});
      ctx.fillStyle = "#0e1a12"; p3rr(ctx, mx - 34, my + mR + 8, 68, 18, 4); ctx.fill();
      p3text(ctx, (P >= 100 ? p3int(P) : p3fmt(P, 1)) + " bar", mx, my + mR + 17.5, {size:10.5, color:"#7dff9d", w:800});
      /* loupe : molécules à leur taille, attractions */
      var lR = ph ? Math.min(W * 0.27, H * 0.22) : Math.min(W * 0.2, H * 0.36), lx = ph ? W - lR - 12 : W - lR - 22, ly = ph ? lR + 14 : H * 0.44;
      var src = {x:cx + R * 0.3, y:yb - (h - off) * 0.5 - off};
      ctx.strokeStyle = "rgba(60,80,110,.5)"; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(src.x, src.y); ctx.lineTo(lx - lR * 0.7, ly + lR * 0.7); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "rgba(60,80,110,.6)"; ctx.beginPath(); ctx.arc(src.x, src.y, 4, 0, 7); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, lR, 0, 7); ctx.clip();
      var lg = ctx.createRadialGradient(lx - lR * 0.3, ly - lR * 0.3, 5, lx, ly, lR); lg.addColorStop(0, "#fbfdff"); lg.addColorStop(1, "#dbe4ef");
      ctx.fillStyle = lg; ctx.fillRect(lx - lR, ly - lR, 2 * lR, 2 * lR);
      var N = loupeN(), r = molR(), Lm = st.loupe;
      if (G.a){
        ctx.strokeStyle = "rgba(224,115,90,.45)"; ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]);
        for (var i = 0; i < N; i++) for (var j = i + 1; j < N; j++){ var dx = Lm[j].x - Lm[i].x, dy = Lm[j].y - Lm[i].y, dd = Math.hypot(dx, dy); if (dd < 3.2 * r && dd > 2 * r * 0.98){ ctx.beginPath(); ctx.moveTo(lx + Lm[i].x * lR, ly + Lm[i].y * lR); ctx.lineTo(lx + Lm[j].x * lR, ly + Lm[j].y * lR); ctx.stroke(); } }
        ctx.setLineDash([]);
      }
      for (var q = 0; q < N; q++){
        var M = Lm[q], X = lx + M.x * lR, Y = ly + M.y * lR, rp = r * lR;
        if (G.atoms === 1){ p3ball(ctx, X, Y, rp, G.col); }
        else if (G.atoms === 2){ var ux = Math.cos(M.an) * rp * 0.45, uy = Math.sin(M.an) * rp * 0.45; p3ball(ctx, X - ux, Y - uy, rp * 0.62, G.col); p3ball(ctx, X + ux, Y + uy, rp * 0.62, G.col); }
        else { var vx = Math.cos(M.an) * rp * 0.62, vy = Math.sin(M.an) * rp * 0.62; p3ball(ctx, X - vx, Y - vy, rp * 0.42, "#e0483e"); p3ball(ctx, X + vx, Y + vy, rp * 0.42, "#e0483e"); p3ball(ctx, X, Y, rp * 0.45, "#505a68"); }
      }
      ctx.restore();
      ctx.strokeStyle = "#3a4558"; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(lx, ly, lR, 0, 7); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(lx, ly, lR - 5, -2.4, -1.4); ctx.stroke();
      var hx0 = lx + lR * 0.72, hy0 = ly + lR * 0.72;
      if (!ph){ ctx.strokeStyle = "#5b4636"; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(hx0 + 4, hy0 + 4); ctx.lineTo(hx0 + lR * 0.45, hy0 + lR * 0.45); ctx.stroke(); ctx.lineCap = "butt"; }
      var lt = G.b ? "molécules à l'échelle" : "points sans volume ni attraction";
      p3tag(ctx, lt, lx, ly + lR + 15, {size:ph ? 10 : 11, bg:"rgba(255,255,255,.9)", color:"#33445e"});
      if (G.a && !ph) p3text(ctx, "- - - attraction", lx, ly - lR - 12, {size:10.5, color:"#c0533a", w:800});
      p3tag(ctx, G.n + " · n = 1 mol", 10, H - 16, {align:"left", size:ph ? 11 : 12, bg:"rgba(15,27,45,.85)", color:"#fff"});
    }
    /* ---------- graphique Z(P) ---------- */
    function drawGraph(ctx, W, H, ph){
      var T = tS.value, gsel = gS.value;
      ctx.fillStyle = "#fbfcfe"; ctx.fillRect(0, 0, W, H);
      var pmax = 0; ["He", "N2", "CO2"].forEach(function(q){ pmax = Math.max(pmax, vdwP(q, VMIN, T)); });
      var step = pmax > 1200 ? 400 : pmax > 600 ? 200 : 100, PX = Math.ceil(pmax / step) * step;
      var x0 = 46, x1 = W - 14, y0 = 14, y1 = H - 34, Z0 = 0.2, Z1 = 1.8;
      function X(P){ return x0 + P / PX * (x1 - x0); } function Y(Z){ return y1 - (Z - Z0) / (Z1 - Z0) * (y1 - y0); }
      st.gx = {inv:function(x){ return (x - x0) / (x1 - x0) * PX; }};
      ctx.strokeStyle = "#e6ebf2"; ctx.lineWidth = 1;
      for (var P = 0; P <= PX; P += step){ ctx.beginPath(); ctx.moveTo(X(P), y0); ctx.lineTo(X(P), y1); ctx.stroke(); p3text(ctx, p3int(P), X(P), y1 + 12, {size:10, color:"#6b7a90", w:700}); }
      for (var Z = 0.2; Z <= 1.81; Z += 0.4){ ctx.beginPath(); ctx.moveTo(x0, Y(Z)); ctx.lineTo(x1, Y(Z)); ctx.stroke(); p3text(ctx, p3fmt(Z, 1), x0 - 6, Y(Z), {size:10, color:"#6b7a90", w:700, align:"right"}); }
      ctx.strokeStyle = "#a3adba"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
      p3text(ctx, "P (bar)", x1, y1 + 25, {size:10.5, color:"#33445e", w:800, align:"right"});
      p3text(ctx, "Z", 14, y0 + 6, {size:12, color:"#33445e", w:800});
      /* gaz parfait : Z = 1 */
      ctx.strokeStyle = VDW.id.col; ctx.lineWidth = gsel === "id" ? 3.5 : 2; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(x0, Y(1)); ctx.lineTo(x1, Y(1)); ctx.stroke(); ctx.setLineDash([]);
      var labs = [];
      ["He", "N2", "CO2"].forEach(function(q){
        var G = VDW[q], on = q === gsel, last = null;
        ctx.strokeStyle = G.col; ctx.lineWidth = on ? 3.5 : 1.8; ctx.globalAlpha = on ? 1 : 0.7; ctx.beginPath();
        for (var i = 0; i <= 200; i++){ var V = VMAX * Math.pow(VMIN / VMAX, i / 200), Pp = vdwP(q, V, T), Zz = Pp * V / (RB * T); var xx = X(Pp), yy = Y(Math.max(Z0, Math.min(Z1, Zz))); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); last = [xx, yy]; }
        ctx.stroke(); ctx.globalAlpha = 1;
        labs.push({t:G.n, x:last[0], y:last[1], col:G.col});
      });
      labs.forEach(function(L){ p3tag(ctx, L.t, Math.min(L.x, x1 - 18), Math.max(y0 + 24, Math.min(y1 - 8, L.y - 12)), {size:10.5, bg:"rgba(255,255,255,.92)", color:L.col === "#f0b13c" ? "#9a6a08" : L.col, stroke:L.col}); });
      p3tag(ctx, "gaz parfait : Z = 1", x0 + 8, Y(1) - 13, {align:"left", size:10.5, bg:"rgba(255,255,255,.92)", color:"#5b6b82"});
      /* point courant */
      var Pc = vdwP(gsel, st.V, T), Zc = gsel === "id" ? 1 : Pc * st.V / (RB * T); if (gsel === "id") Pc = RB * T / st.V;
      var cxp = X(Pc), cyp = Y(Math.max(Z0, Math.min(Z1, Zc)));
      if (cxp <= x1 + 1){
        ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(cxp, y1); ctx.lineTo(cxp, cyp); ctx.stroke(); ctx.setLineDash([]);
        p3ball(ctx, cxp, cyp, 7, VDW[gsel].col);
      }
      p3text(ctx, "T = " + p3int(T) + " K · glisse sur le graphique", x1, y0 + 4, {size:10.5, color:"#6b7a90", w:700, align:"right"});
    }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, gg = gS.value, G = VDW[gg], T = tS.value, V = st.V;
      ctx.clearRect(0, 0, W, H);
      drawScene(ctx, W, H, ph);
      drawGraph(g.ctx, g.W, g.H, ph);
      var Pid = RB * T / V, P = gg === "id" ? Pid : vdwP(gg, V, T), Z = P * V / (RB * T);
      p3out(vS, p3fmt(V, V < 1 ? 3 : 2) + " <i>L</i>");
      function fb(x){ return x >= 100 ? p3int(x) + " bar" : p3fmt(x, 1) + " bar"; }
      ro.set(0, fb(P)); ro.set(1, fb(Pid)); ro.set(2, p3fmt(Z, 3));
      var aT = G.a / (V * V), bT = G.b;
      ro.set(3, gg === "id" ? "rien : Z = 1" : Math.abs(Z - 1) < 0.02 ? "≈ gaz parfait" : Z < 1 ? "les attractions (Z < 1)" : "le volume propre (Z > 1)");
      if (gg === "id") nt.set("Gaz parfait : molécules sans volume et sans attraction, P = nRT/V = " + fb(Pid) + " et Z = 1 quelle que soit la compression. Choisis un vrai gaz pour voir l'écart.", "ok");
      else nt.set("van der Waals : P = nRT/(V − nb) − a·n²/V² = " + p3fmt(RB * T / (V - G.b), 1) + " − " + p3fmt(aT, 1) + " = " + fb(P) + ". Le volume propre (nb = " + p3fmt(bT, 4) + " L, " + p3fmt(100 * bT / V, 1) + " % de V) fait monter P ; les attractions (a·n²/V² = " + p3fmt(aT, 1) + " bar) la font baisser. " + (Z < 0.98 ? "Ici les attractions l'emportent : Z = " + p3fmt(Z, 3) + " < 1." : Z > 1.02 ? "Ici le volume propre l'emporte : Z = " + p3fmt(Z, 3) + " > 1." : "Les deux effets sont faibles ou se compensent : Z ≈ 1.") + " <i>a = " + p3fmt(G.a, G.a < 0.1 ? 4 : 3) + " L²·bar/mol², b = " + p3fmt(G.b, G.b < 0.04 ? 4 : 5) + " L/mol.</i>", "ok");
    });
  }
});

/* =====================================================================
   5. Dilutions en série au labo (L01)
   ===================================================================== */
var DIL_N0 = 500;           /* points dessinés dans la fiole mère (100 mL) */
var DIL_VF = 100;           /* volume des fioles jaugées (mL) */
/* couleur d'une solution de sulfate de cuivre (indicative) : A = ε·ℓ·C par canal, ℓ = 5 cm */
function cuColor(C, a){
  var e = [10, 2.2, 0.25], l = 5;
  var r = Math.round(255 * Math.pow(10, -e[0] * l * C)), g = Math.round(255 * Math.pow(10, -e[1] * l * C)), b = Math.round(255 * Math.pow(10, -e[2] * l * C));
  r = Math.round(r * 0.96 + 4); g = Math.round(g * 0.97 + 6); b = Math.round(b * 0.98 + 5);
  return "rgba(" + r + "," + g + "," + b + "," + (a == null ? 1 : a) + ")";
}
function sciTxt(x, d){ if (x >= 0.1 && x < 1000) return p3fmt(x, 3); return p3sci(x, d == null ? 2 : d); }

SFA.sim({
  id:"ch-dilutions-cascade", ch:"L01", tag:"Dilution",
  titre:"Dilutions en série au labo",
  resume:"Une rangée de fioles jaugées : on prélève à la pipette, on complète au trait de jauge, et la couleur pâlit d'une fiole à l'autre. Une loupe compte les particules de soluté : celles de la pipette sont exactement celles qu'on retrouve dans la fiole suivante.",
  but:"Choisis le prélèvement (le facteur de dilution F), le nombre d'étapes et la concentration de la solution mère, puis regarde la cascade. La loupe suit la pipette ; tu peux aussi l'attraper et la promener sur les fioles. Clique sur une fiole pour lire sa concentration et la quantité qu'on y prélève.",
  aRetenir:"Une dilution conserve la quantité de soluté : n = C₁·V₁ = C₂·V₂. Prélever V_p et compléter à V_f divise la concentration par F = V_f / V_p. Après k étapes identiques : C_k = C₀ / F^k (trois dilutions au 1/10 divisent par 1000). Les particules transférées par la pipette sont toutes dans la fiole suivante : seul le volume qui les contient a changé.",
  piege:"On complète jusqu'au trait de jauge, on n'ajoute pas V_f d'eau : prélever 10 mL et ajouter 100 mL d'eau donne 110 mL et F = 11, pas 10. Et les facteurs se multiplient, ils ne s'additionnent pas : deux dilutions au 1/10 font un facteur 100, pas 20. Enfin, la fiole qu'on vient de pipeter garde sa concentration : elle a juste perdu du volume.",
  build:function(k, S){
    var c = p3canvas(k, 0.74, 1.0);
    var st = {t:0, run:0, auto:true, flasks:[], pip:{n:0, dots:[], x:0, y:0, fill:0, C:0, from:0}, loupe:{x:null, y:null, free:false}, sel:1, dragL:false, plan:null};
    var fS = k.seg("Prélèvement et fiole jaugée", [["50", "50 mL → 100 mL"], ["20", "20 mL → 100 mL"], ["10", "10 mL → 100 mL"], ["5", "5 mL → 100 mL"]], "10", function(){ reset(); });
    var nS = k.slider("Nombre d'étapes de dilution", 1, 5, 1, 3, "", function(){ reset(); });
    var cS = k.slider("Concentration de la solution mère C₀", 0.01, 0.5, 0.005, 0.1, "mol/L", function(){ st.flasks.forEach(function(f){ f.C = cS.value / Math.pow(F(), f.i); }); });
    var aT = k.toggle("Animation automatique", true, function(v){ st.auto = v; });
    k.button("Recommencer", function(){ reset(); }, true);
    var lT = k.toggle("La loupe suit la pipette", true, function(v){ st.loupe.free = !v; });
    var ro = k.readouts(["Facteur par étape F = V_fiole / V_pipette", "Fiole choisie", "Quantité prélevée à la pipette", "Après toutes les étapes"]);
    var nt = k.note("", "ok");
    function F(){ return DIL_VF / +fS.value; }
    function VP(){ return +fS.value; }
    /* ---------- état : fioles et points de soluté ---------- */
    function uniformDot(){ var a = Math.random() * 2 * PI, r = Math.sqrt(Math.random()) * 0.86; return {u:Math.cos(a) * r, w:Math.sin(a) * r * 0.86 + 0.06}; }
    function reset(){
      var n = nS.value, C0 = cS.value;
      st.flasks = [];
      for (var i = 0; i <= n; i++) st.flasks.push({i:i, V:i === 0 ? DIL_VF : 0, C:C0 / Math.pow(F(), i), dots:[], mix:1, water:0, stop:i === 0, wob:0, done:i === 0});
      for (var q = 0; q < DIL_N0; q++){ var d = uniformDot(); st.flasks[0].dots.push({u:d.u, w:d.w, u0:d.u, w0:d.w}); }
      st.pip = {n:0, dots:[], fill:0, C:0, from:0};
      st.run = 0; st.sel = Math.min(st.sel, n); buildPlan();
    }
    /* chronologie d'une étape : aller (1 s), aspirer (1,2 s), transporter (1,2 s), vider (1,2 s), compléter (1,6 s), boucher et retourner (1,6 s) */
    var PH = [["aller", 1.0], ["aspire", 1.2], ["porte", 1.2], ["vide", 1.2], ["eau", 1.6], ["melange", 1.6]];
    function buildPlan(){ var p = [], t = 0, n = nS.value; for (var s = 0; s < n; s++) PH.forEach(function(q){ p.push({s:s, ph:q[0], t0:t, t1:t + q[1]}); t += q[1]; }); p.T = t + 3; st.plan = p; }
    reset();
    /* avance la simulation jusqu'au temps tt (les actions ponctuelles sont faites une seule fois) */
    function stepTo(tt){
      var P = st.plan, n = nS.value;
      if (tt > P.T){ reset(); return; }
      P.forEach(function(q){
        if (tt < q.t0) return;
        var fr = Math.min(1, (tt - q.t0) / (q.t1 - q.t0)), A = st.flasks[q.s], B = st.flasks[q.s + 1];
        if (q.ph === "aspire"){
          if (!q.did){
            /* prélèvement : on choisit au hasard les points contenus dans V_p (arrondi aléatoire du nombre attendu) */
            q.did = true; A.stop = false;
            var expct = A.dots.length * VP() / A.V, m = Math.floor(expct) + (Math.random() < expct - Math.floor(expct) ? 1 : 0);
            var take = [];
            for (var j = 0; j < m && A.dots.length; j++){ var idx = Math.floor(Math.random() * A.dots.length); take.push(A.dots.splice(idx, 1)[0]); }
            st.pip.dots = take.map(function(){ return {a:Math.random(), b:Math.random() * 2 - 1}; }); st.pip.n = take.length; st.pip.C = A.C; st.pip.from = q.s;
            A.V0 = A.V;
          }
          A.V = A.V0 - VP() * fr; st.pip.fill = fr;
        }
        if (q.ph === "vide"){
          if (!q.did){ q.did = true; B.V = 0; B.dots = []; B.Cnow = st.pip.C; }
          st.pip.fill = 1 - fr; B.V = VP() * fr;
          var want = Math.round(st.pip.n * fr);
          while (B.dots.length < want){ var d = uniformDot(); B.dots.push({u:d.u, w:d.w, u0:(Math.random() - 0.5) * 0.7, w0:0.62 + Math.random() * 0.22}); }
          B.mix = 0;
          if (fr >= 1 && !q.done2){ q.done2 = true; st.pip.dots = []; st.pip.n = 0; }
        }
        if (q.ph === "eau"){ B.V = VP() + (DIL_VF - VP()) * fr; B.water = fr; B.mix = 0.18 * fr; }
        if (q.ph === "melange"){ B.stop = true; B.mix = 0.18 + 0.82 * smooth(fr); B.wob = Math.sin(fr * PI * 4) * 0.55 * Math.sin(fr * PI); if (fr >= 1){ B.done = true; B.wob = 0; } }
      });
    }
    /* ---------- souris : loupe à attraper, fiole à choisir ---------- */
    c.pointer(function(type, p){
      var L = st.loupe;
      if (type === "down"){
        if (L.x != null && Math.hypot(p.x - L.x, p.y - L.y) < L.r + 6){ st.dragL = true; L.free = true; lT.set(false); L.dx = p.x - L.x; L.dy = p.y - L.y; return; }
        (st.hit || []).forEach(function(h){ if (Math.abs(p.x - h.x) < h.w / 2 && p.y > h.y0 && p.y < h.y1) st.sel = h.i; });
        k.redraw();
      }
      if (type === "drag" && st.dragL){ L.x = p.x - L.dx; L.y = p.y - L.dy; }
      if (type === "up") st.dragL = false;
      if (type === "move"){ var on = L.x != null && Math.hypot(p.x - L.x, p.y - L.y) < L.r + 6; var onF = false; (st.hit || []).forEach(function(h){ if (Math.abs(p.x - h.x) < h.w / 2 && p.y > h.y0 && p.y < h.y1) onF = true; }); c.cv.style.cursor = on ? "grab" : onF ? "pointer" : "default"; }
    });
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.auto){ st.run += dt; stepTo(st.run); }
      k.redraw();
    });
    lp.play();

    /* ---------- dessin ---------- */
    function layout(W, H, ph){
      var n = st.flasks.length, D = Math.min(W / n * (ph ? 0.62 : 0.56), H * 0.2), pos = [];
      for (var i = 0; i < n; i++) pos.push({x:W * (i + 0.5) / n, yb:H * 0.84});
      return {D:D, pos:pos};
    }
    /* géométrie d'une fiole : bulbe (cercle aplati) + col avec trait de jauge */
    function geom(x, yb, D){ var R = D / 2, cyB = yb - R * 0.92; return {x:x, yb:yb, R:R, cyB:cyB, nw:D * 0.2, nb:cyB - R * 0.86, mark:cyB - R * 0.86 - D * 0.62, top:cyB - R * 0.86 - D * 0.95}; }
    function levelY(g, V){ /* hauteur du liquide pour un volume V (mL) */
      if (V <= 0) return g.yb;
      if (V <= 92) return g.yb - (g.yb - g.nb) * (1 - Math.pow(1 - V / 92, 0.75)) * 0.995;
      return g.nb - (g.nb - g.mark) * (V - 92) / 8;
    }
    function flaskPath(ctx, g){
      var R = g.R, nw = g.nw / 2, a = Math.asin(Math.min(0.99, nw / R));
      ctx.beginPath(); ctx.moveTo(g.x - nw, g.top); ctx.lineTo(g.x - nw, g.cyB - R * Math.cos(a) * 0.98);
      ctx.ellipse(g.x, g.cyB, R, R * 0.98, 0, -PI / 2 - a, PI * 0.5 - 0.42, true);
      ctx.lineTo(g.x + R * Math.sin(0.42) , g.yb);
      ctx.ellipse(g.x, g.cyB, R, R * 0.98, 0, PI * 0.5 + 0.42, -PI / 2 + a, true);
      ctx.lineTo(g.x + nw, g.top); ctx.closePath();
    }
    function drawFlask(ctx, f, g, sel, ph){
      ctx.save();
      if (f.wob){ ctx.translate(g.x, g.cyB); ctx.rotate(f.wob); ctx.translate(-g.x, -g.cyB); }
      p3shadow(ctx, g.x, g.yb + 3, g.R * 0.9, 5, 0.25);
      /* liquide */
      var ly = levelY(g, f.V);
      ctx.save(); flaskPath(ctx, g); ctx.clip();
      if (f.V > 0){
        var Cfull = f.C, Cdrop = f.Cnow || f.C, m = f.mix;
        var lg = ctx.createLinearGradient(0, ly, 0, g.yb);
        if (m >= 0.999 || f.i === 0) { lg.addColorStop(0, cuColor(Cfull, 0.92)); lg.addColorStop(1, cuColor(Cfull, 0.92)); }
        else {
          /* avant mélange : la goutte concentrée au fond, l'eau claire au-dessus */
          var Cb = Cdrop * (1 - m) + Cfull * m, Ct = Cfull * m;
          lg.addColorStop(0, cuColor(Ct, 0.9)); lg.addColorStop(Math.max(0.05, 1 - 0.4 - 0.6 * m), cuColor(Ct * 0.5 + Cb * 0.5, 0.9)); lg.addColorStop(1, cuColor(Cb, 0.92));
        }
        ctx.fillStyle = lg; ctx.fillRect(g.x - g.R - 2, ly, 2 * g.R + 4, g.yb - ly + 2);
        ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(g.x - g.R, ly, 2 * g.R, 1.5);
        /* points de soluté (dans le bulbe) */
        var mm = smooth(f.mix);
        ctx.fillStyle = "rgba(10,40,110,.9)";
        f.dots.forEach(function(d, i){
          var u = d.u0 + (d.u - d.u0) * mm, w = d.w0 + (d.w - d.w0) * mm, jx = 0.02 * Math.sin(st.t * 3 + i), jy = 0.02 * Math.cos(st.t * 2.6 + i * 1.7);
          var X = g.x + (u + jx) * g.R * 0.92, Y = g.cyB + (w + jy) * g.R * 0.92;
          if (Y < ly + 1) return;
          ctx.beginPath(); ctx.arc(X, Y, ph ? 1.1 : 1.3, 0, 7); ctx.fill();
        });
      }
      ctx.restore();
      /* verre */
      flaskPath(ctx, g);
      var gg = ctx.createLinearGradient(g.x - g.R, 0, g.x + g.R, 0);
      gg.addColorStop(0, "rgba(255,255,255,.35)"); gg.addColorStop(0.2, "rgba(255,255,255,.08)"); gg.addColorStop(0.75, "rgba(255,255,255,.05)"); gg.addColorStop(0.9, "rgba(255,255,255,.45)"); gg.addColorStop(1, "rgba(170,190,215,.3)");
      ctx.fillStyle = gg; ctx.fill(); ctx.strokeStyle = sel ? "#e0a21c" : "rgba(70,90,120,.7)"; ctx.lineWidth = sel ? 2.4 : 1.3; ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(g.x, g.cyB, g.R * 0.78, PI * 1.08, PI * 1.38); ctx.stroke();
      /* trait de jauge */
      ctx.strokeStyle = "#1b2a40"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(g.x, g.mark, g.nw / 2, 2, 0, 0, PI); ctx.stroke();
      /* bouchon */
      if (f.stop){ var bg = ctx.createLinearGradient(g.x - g.nw, 0, g.x + g.nw, 0); bg.addColorStop(0, "#2f6fd0"); bg.addColorStop(1, "#163c78"); ctx.fillStyle = bg; p3rr(ctx, g.x - g.nw * 0.75, g.top - g.nw * 0.9, g.nw * 1.5, g.nw * 1.2, 3); ctx.fill(); }
      ctx.restore();
    }
    function drawPipette(ctx, x, yTip, D, fill, C){
      var L = D * 1.75, tw = Math.max(2.5, D * 0.05), bw = D * 0.16, yB = yTip - L * 0.45, yTop = yTip - L, yMark = yTip - L * 0.72;
      /* liquide (de la pointe jusqu'au niveau) */
      var lev = yTip - (yTip - yMark) * fill;
      ctx.save();
      ctx.fillStyle = cuColor(C, 0.92);
      if (fill > 0){
        ctx.fillRect(x - tw / 2, Math.max(lev, yB + bw * 1.2), tw, yTip - Math.max(lev, yB + bw * 1.2));
        if (lev < yB + bw * 1.2){ ctx.beginPath(); ctx.ellipse(x, yB, bw / 2, bw * 1.2, 0, 0, 7); ctx.fill(); if (lev < yB - bw * 1.2) ctx.fillRect(x - tw / 2, lev, tw, yB - bw * 1.2 - lev); }
      }
      ctx.strokeStyle = "rgba(60,80,110,.75)"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(x - tw / 2, yTip); ctx.lineTo(x - tw / 2, yB + bw * 1.15); ctx.ellipse(x, yB, bw / 2, bw * 1.2, 0, PI / 2 + 0.25, PI * 1.5 - 0.25, false); ctx.lineTo(x - tw / 2, yTop); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + tw / 2, yTip); ctx.lineTo(x + tw / 2, yB + bw * 1.15); ctx.ellipse(x, yB, bw / 2, bw * 1.2, 0, PI / 2 - 0.25, -PI / 2 + 0.25, true); ctx.lineTo(x + tw / 2, yTop); ctx.stroke();
      ctx.strokeStyle = "#1b2a40"; ctx.beginPath(); ctx.moveTo(x - tw, yMark); ctx.lineTo(x + tw, yMark); ctx.stroke();
      /* poire aspirante */
      var pg = ctx.createRadialGradient(x - D * 0.06, yTop - D * 0.2, 2, x, yTop - D * 0.14, D * 0.18); pg.addColorStop(0, "#ff8a7a"); pg.addColorStop(1, "#a8241c");
      ctx.fillStyle = pg; ctx.beginPath(); ctx.ellipse(x, yTop - D * 0.14, D * 0.13, D * 0.17, 0, 0, 7); ctx.fill();
      ctx.restore();
      return {x:x, yTop:yTop, yB:yB, yTip:yTip};
    }
    function drawPissette(ctx, x, y, D, on){
      ctx.save();
      var w = D * 0.42, h = D * 0.7;
      var gb = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gb.addColorStop(0, "#dfe7f1"); gb.addColorStop(0.4, "#ffffff"); gb.addColorStop(1, "#b8c4d4");
      ctx.fillStyle = gb; p3rr(ctx, x - w / 2, y - h, w, h, w * 0.3); ctx.fill(); ctx.strokeStyle = "rgba(70,90,120,.5)"; ctx.stroke();
      ctx.fillStyle = "#e05a4a"; ctx.fillRect(x - w * 0.18, y - h - D * 0.08, w * 0.36, D * 0.08);
      ctx.strokeStyle = "#cfd8e4"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - h - D * 0.08); ctx.quadraticCurveTo(x, y - h - D * 0.4, x - D * 0.4, y - h - D * 0.32); ctx.stroke();
      if (on){ ctx.strokeStyle = "rgba(150,200,255,.8)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - D * 0.4, y - h - D * 0.32); ctx.quadraticCurveTo(x - D * 0.55, y - h - D * 0.25, x - D * 0.6, y - h + D * 0.1); ctx.stroke(); }
      ctx.restore();
    }
    /* tout le décor et les objets ; main = premier passage (zones cliquables, position de la pipette) */
    function world(ctx, W, H, ph, main){
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#eef3f8"); bg.addColorStop(1, "#d9e1eb");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      var wx = W * 0.64, ww = W * 0.3, wy = 10, wh = H * 0.22;
      var sky = ctx.createLinearGradient(0, wy, 0, wy + wh); sky.addColorStop(0, "#bfe0ff"); sky.addColorStop(1, "#eaf5ff");
      ctx.fillStyle = sky; ctx.fillRect(wx, wy, ww, wh); ctx.strokeStyle = "#c6d0dc"; ctx.lineWidth = 5; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
      var Lo = layout(W, H, ph), D = Lo.D, yb0 = Lo.pos[0].yb;
      var tg = ctx.createLinearGradient(0, yb0, 0, H); tg.addColorStop(0, "#c9d2de"); tg.addColorStop(1, "#a3afc0");
      ctx.fillStyle = tg; ctx.fillRect(0, yb0, W, H - yb0); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(0, yb0, W, 2);
      if (main) st.hit = [];
      var G = st.flasks.map(function(f, i){ return geom(Lo.pos[i].x, Lo.pos[i].yb, D); });
      st.flasks.forEach(function(f, i){
        var g = G[i]; drawFlask(ctx, f, g, i === st.sel, ph);
        if (main) st.hit.push({i:i, x:g.x, w:D * 1.1, y0:g.top - 10, y1:g.yb + 34});
        var fs = ph ? 10 : 11, nm = i === 0 ? "mère" : "fiole " + i;
        p3text(ctx, nm, g.x, g.yb + 13, {size:fs, color:"#33445e", w:800});
        p3text(ctx, f.done || i === 0 ? sciTxt(f.C, 1) : "…", g.x, g.yb + 27, {size:fs, color:"#0f1b2d", w:800});
      });
      /* pipette et pissette selon la phase en cours */
      var P = st.plan, tt = st.run, cur = null;
      P.forEach(function(q){ if (tt >= q.t0 && tt < q.t1) cur = q; });
      var pipX = G[0].x + D * 0.75, pipTip = G[0].top - 6;
      if (cur){
        var fr = (tt - cur.t0) / (cur.t1 - cur.t0), A = G[cur.s], B = G[cur.s + 1], hi = Math.min(A.top, B.top) - 8, dip = A.nb + D * 0.12;
        if (cur.ph === "aller"){ pipX = A.x; pipTip = hi + (dip - hi) * smooth(fr); }
        else if (cur.ph === "aspire"){ pipX = A.x; pipTip = dip; }
        else if (cur.ph === "porte"){ var yEnd = B.top + D * 0.25; pipX = A.x + (B.x - A.x) * smooth((fr - 0.25) / 0.5); pipTip = fr < 0.3 ? dip + (hi - dip) * smooth(fr / 0.3) : fr < 0.7 ? hi : hi + (yEnd - hi) * smooth((fr - 0.7) / 0.3); }
        else if (cur.ph === "vide"){ pipX = B.x; pipTip = B.top + D * 0.25; }
        else { pipX = B.x + D * 0.62; pipTip = B.top - 6; }
        if (cur.ph === "eau" || cur.ph === "melange") drawPissette(ctx, B.x + D * 0.95, B.yb - 2, D, cur.ph === "eau");
      } else if (tt > 0){ var lg = G[G.length - 1]; pipX = lg.x - D * 0.62; pipTip = lg.top - 6; }
      var pp = drawPipette(ctx, pipX, pipTip, D, st.pip.fill, st.pip.C || cS.value);
      if (st.pip.fill > 0.05){
        ctx.fillStyle = "rgba(10,40,110,.9)"; var bw = D * 0.16;
        st.pip.dots.forEach(function(d, i){ if (i >= st.pip.n) return; var X = pp.x + d.b * bw * 0.3, Y = pp.yB + (d.a * 2 - 1) * bw * 0.95 + Math.sin(st.t * 3 + i) * 0.4; ctx.beginPath(); ctx.arc(X, Y, ph ? 1 : 1.2, 0, 7); ctx.fill(); });
      }
      return {G:G, D:D, pp:pp, cur:cur, tt:tt};
    }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480;
      var Wd = world(ctx, W, H, ph, true), G = Wd.G, D = Wd.D, pp = Wd.pp, cur = Wd.cur, tt = Wd.tt;
      p3text(ctx, "concentrations en mol/L", 10, H - 9, {size:ph ? 9.5 : 10.5, color:"#5b6b82", w:700, align:"left"});
      /* loupe : la scène redessinée ×3 autour du point visé ; elle compte les points */
      var Lp = st.loupe; Lp.r = ph ? 46 : 56;
      if (!Lp.free || Lp.x == null){ Lp.x = Math.min(W - Lp.r - 10, Math.max(Lp.r + 10, pp.x + Lp.r + D * 0.5)); Lp.y = Lp.r + 40; }
      Lp.x = Math.max(Lp.r, Math.min(W - Lp.r, Lp.x)); Lp.y = Math.max(Lp.r, Math.min(H - Lp.r, Lp.y));
      var tx = Lp.free ? Lp.x : pp.x, ty = Lp.free ? Lp.y : pp.yB, mag = 3;
      if (!Lp.free){
        ctx.strokeStyle = "rgba(58,69,88,.45)"; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(Lp.x - Lp.r * 0.7, Lp.y + Lp.r * 0.7); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = "rgba(58,69,88,.6)"; ctx.beginPath(); ctx.arc(tx, ty, Lp.r / mag, 0, 7); ctx.stroke();
      }
      ctx.save(); ctx.beginPath(); ctx.arc(Lp.x, Lp.y, Lp.r, 0, 7); ctx.clip();
      ctx.translate(Lp.x, Lp.y); ctx.scale(mag, mag); ctx.translate(-tx, -ty);
      world(ctx, W, H, ph, false);
      ctx.restore();
      ctx.strokeStyle = "#3a4558"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(Lp.x, Lp.y, Lp.r, 0, 7); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(Lp.x, Lp.y, Lp.r - 5, -2.4, -1.5); ctx.stroke();
      ctx.strokeStyle = "#5b4636"; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(Lp.x + Lp.r * 0.72, Lp.y + Lp.r * 0.72); ctx.lineTo(Lp.x + Lp.r * 1.08, Lp.y + Lp.r * 1.08); ctx.stroke(); ctx.lineCap = "butt";
      var lab;
      if (!Lp.free) lab = st.pip.fill > 0.05 ? "pipette : " + st.pip.n + " points" : "pipette vide";
      else { var under = null; G.forEach(function(g, i){ if (Math.abs(Lp.x - g.x) < D * 0.6 && Lp.y > g.top - 10 && Lp.y < g.yb + 5) under = i; }); lab = under == null ? "glisse-moi sur une fiole" : (under === 0 ? "mère" : "fiole " + under) + " : " + st.flasks[under].dots.length + " points"; }
      var lfs = ph ? 10.5 : 11.5, lw = p3tw(ctx, lab, lfs, 800) + 14, lx = Math.max(lw / 2 + 4, Math.min(W - lw / 2 - 4, Lp.x));
      p3tag(ctx, lab, lx, Lp.y + Lp.r + 15, {size:lfs, bg:"rgba(15,27,45,.85)", color:"#fff"});
      /* titre de la phase en cours */
      var phTxt = !cur ? (tt > 0 ? "série terminée" : "") : cur.ph === "aller" || cur.ph === "aspire" ? "on prélève " + VP() + " mL " + (cur.s === 0 ? "de la mère" : "de la fiole " + cur.s) : cur.ph === "porte" ? "on transporte les " + st.pip.n + " points" : cur.ph === "vide" ? "on vide la pipette dans la fiole " + (cur.s + 1) : cur.ph === "eau" ? "on complète à l'eau jusqu'au trait (100 mL)" : "on bouche et on retourne : la solution est homogène";
      if (phTxt) p3tag(ctx, "Étape " + (cur ? cur.s + 1 : nS.value) + " / " + nS.value + (phTxt ? " · " + phTxt : ""), 10, 18, {align:"left", size:ph ? 10.5 : 12, bg:"rgba(15,27,45,.85)", color:"#fff"});
      /* ---- afficheurs ---- */
      var Fv = F(), n = nS.value, sel = Math.min(st.sel, n), Cs = cS.value / Math.pow(Fv, sel), np = Cs * VP() / 1000;
      ro.set(0, DIL_VF + " / " + VP() + " = " + p3fmt(Fv, 0));
      ro.set(1, (sel === 0 ? "mère" : "fiole " + sel) + " : C = " + sciTxt(Cs, 2) + " mol/L");
      ro.set(2, sel === n ? "aucun (dernière fiole)" : "n = C·V = " + p3sci(np, 2) + " mol");
      ro.set(3, "÷ " + p3int(Math.pow(Fv, n)) + " : C" + ["₀", "₁", "₂", "₃", "₄", "₅"][n] + " = " + sciTxt(cS.value / Math.pow(Fv, n), 2) + " mol/L");
      var ptVal = cS.value * DIL_VF / 1000 / DIL_N0;
      nt.set("La pipette prend " + VP() + " mL, soit 1/" + p3fmt(Fv, 0) + " de ce que contient la fiole : les points qu'elle emporte se retrouvent tous dans la fiole suivante, où l'on complète à 100 mL. La quantité transférée ne change pas, seul le volume change : C est divisée par " + p3fmt(Fv, 0) + " à chaque étape. Ici, 1 point ≈ " + p3sci(ptVal, 1) + " mol d'ions Cu²⁺ (≈ " + p3sci(ptVal * 6.022e23, 1) + " ions) ; quand il reste moins d'un point attendu, c'est le hasard du dessin, pas la chimie. <i>Couleur du sulfate de cuivre indicative.</i>", "ok");
    });
  }
});

})();
