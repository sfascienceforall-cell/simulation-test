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
/* flèche (vecteur, sens) ; M.vec ajoute le nom sous une flèche : nom "F", o.i indice, o.dx, o.dy décalage du nom */
M.fl = function(ctx, x0, y0, x1, y1, c, w, h){ var L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); if (L < 1) return; w = w || 2; h = Math.min(h || 6 + w * 2.6, L); X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = ctx.fillStyle = M.col(ctx, c); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * h * 0.75, y1 - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, x1, y1, a, h, h * 0.40); ctx.restore(); }); };
M.nomvec = function(ctx, n, i, x, y, s, c, a){ var w = M.w(ctx, "*" + n + "*", s), wi = i ? M.w(ctx, "_{" + i + "}", s) : 0, x0 = a === "center" ? x - (w + wi) / 2 : a === "right" ? x - w - wi : x; M.T(ctx, "*" + n + "*" + (i ? "_{" + i + "}" : ""), x0, y, {s:s, c:c}); M.fl(ctx, x0 + 1, y - s * 0.56, x0 + w + 1, y - s * 0.56, c, Math.max(1, s * 0.07), s * 0.32); return w + wi; };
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
/* Chimie BA1 · lot P3-CB (novembre 2026) — simulations SFA originales, dessinées à la main sur canevas 2D.
   ch-kirchhoff · ch-catalyse-heterogene · ch-transfert-proton · ch-pile-daniell-zoom · ch-electrode-hydrogene
   Fichier autonome : toutes les aides sont ici, préfixe cb. */
(function(){
var PI = Math.PI;

/* ---------- aides de dessin (préfixe cb) ---------- */
function cbHex(hex){ var n = parseInt(String(hex).replace("#", ""), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function cbShade(hex, f){
  var c = cbHex(hex);
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(c[0]) + "," + q(c[1]) + "," + q(c[2]) + ")";
}
function cbRgba(hex, a){ var c = cbHex(hex); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
function cbBall(ctx, x, y, r, hex, alpha){
  if (!(r > 0.4)) return;
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.05);
  g.addColorStop(0, cbShade(hex, 0.78)); g.addColorStop(0.45, hex); g.addColorStop(1, cbShade(hex, -0.5));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
}
function cbRR(ctx, x, y, w, h, r){
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function cbFmt(x, d){
  if (!isFinite(x)) return "—";
  var s = Number(x).toFixed(d);
  if (/^-0(\.0*)?$/.test(s)) s = s.slice(1);
  return s.replace("-", "−").replace(".", ",");
}
function cbSigned(x, d){ var s = cbFmt(x, d); return (x > 0 && s.replace(/[0,]/g, "") !== "") ? "+" + s : s; }
var SUP = {"0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹", "-":"⁻", "−":"⁻", "+":"⁺", ",":"˒"};
function cbSup(n){ return String(n).split("").map(function(c){ return SUP[c] || c; }).join(""); }
/* 3,7·10⁻¹⁴ en texte simple */
function cbSci(x, d){
  if (!isFinite(x) || x === 0) return cbFmt(x, d);
  var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (Math.abs(m) >= 9.9995){ m /= 10; e += 1; }
  if (e >= -2 && e <= 3) return cbFmt(x, Math.max(0, d - e));
  return cbFmt(m, d) + "·10" + cbSup(e);
}
function cbFont(w, s){ return w + " " + Math.round(s) + "px Mulish, system-ui, sans-serif"; }
function cbText(ctx, s, x, y, o){
  o = o || {};
  ctx.save(); ctx.font = cbFont(o.w || 700, o.size || 12); ctx.textAlign = o.align || "center"; ctx.textBaseline = o.base || "middle";
  if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(s, x, y); }
  ctx.fillStyle = o.color || "#0f1b2d"; ctx.fillText(s, x, y); ctx.restore();
}
function cbTw(ctx, s, size, w){ ctx.save(); ctx.font = cbFont(w || 700, size); var m = ctx.measureText(s).width; ctx.restore(); return m; }
/* pastille de texte ; renvoie {x0, y0, w, h} */
function cbTag(ctx, s, x, y, o){
  o = o || {};
  var size = o.size || 11.5;
  ctx.save(); ctx.font = cbFont(o.w || 800, size);
  var w = ctx.measureText(s).width + 14, h = size + 9, al = o.align || "center";
  var x0 = al === "left" ? x : al === "right" ? x - w : x - w / 2;
  if (o.clampW){ x0 = Math.max(4, Math.min(o.clampW - w - 4, x0)); }
  cbRR(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.93)"; ctx.fill();
  if (o.stroke){ ctx.strokeStyle = o.stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
  ctx.fillStyle = o.color || "#0f1b2d"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(s, x0 + w / 2, y + 0.5);
  ctx.restore(); return {x0:x0, y0:y - h / 2, w:w, h:h};
}
/* texte sur plusieurs lignes ; renvoie le nombre de lignes */
function cbWrap(ctx, s, x, y, maxW, lh, o){
  o = o || {}; ctx.save(); ctx.font = cbFont(o.w || 700, o.size || 12);
  var words = s.split(" "), lines = [], cur = "";
  words.forEach(function(wd){ var t = cur ? cur + " " + wd : wd; if (ctx.measureText(t).width > maxW && cur){ lines.push(cur); cur = wd; } else cur = t; });
  if (cur) lines.push(cur);
  ctx.restore();
  if (!o.measure) lines.forEach(function(L, i){ cbText(ctx, L, x, y + i * lh, o); });
  return lines.length;
}
function cbArrow(ctx, x1, y1, x2, y2, col, w, head){
  var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (L < 1) return;
  var a = Math.atan2(dy, dx), h = Math.min(head || (7 + w * 1.6), L * 0.6);
  ctx.save(); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * h * 0.7, y2 - Math.sin(a) * h * 0.7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - h * Math.cos(a - 0.42), y2 - h * Math.sin(a - 0.42));
  ctx.lineTo(x2 - h * Math.cos(a + 0.42), y2 - h * Math.sin(a + 0.42)); ctx.closePath(); ctx.fill(); ctx.restore();
}
function cbShadow(ctx, x, y, rx, ry, a){ ctx.save(); ctx.fillStyle = "rgba(0,0,0," + (a || 0.3) + ")"; ctx.beginPath(); ctx.ellipse(x, y, Math.max(rx, 0.5), Math.max(ry, 0.5), 0, 0, 7); ctx.fill(); ctx.restore(); }
/* canevas dont la hauteur suit la largeur (plus haut sur téléphone) ; jamais de hauteur nulle */
function cbCanvas(k, rDesk, rPhone){
  var c = k.canvas(0, {ratio:rDesk}), r0 = c.resize;
  c.resize = function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; c.ratio = (w > 0 && w < 480) ? rPhone : rDesk; r0(); };
  c.resize(); return c;
}
/* rotation de vue : lacet a, tangage b (b > 0 : vu d'en haut) */
function cbRot(p, a, b){
  var ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
  var x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1];
  return [x, y * cb - z * sb, y * sb + z * cb];
}
/* rotation autour d'un axe unitaire (Rodrigues) */
function cbRotAx(v, a, th){
  var c0 = Math.cos(th), s0 = Math.sin(th), d = v[0] * a[0] + v[1] * a[1] + v[2] * a[2];
  return [v[0] * c0 + (a[1] * v[2] - a[2] * v[1]) * s0 + a[0] * d * (1 - c0), v[1] * c0 + (a[2] * v[0] - a[0] * v[2]) * s0 + a[1] * d * (1 - c0), v[2] * c0 + (a[0] * v[1] - a[1] * v[0]) * s0 + a[2] * d * (1 - c0)];
}
function cbOut(sl, html){ var o = sl.el && sl.el.parentNode ? sl.el.parentNode.querySelector("output") : null; if (o) o.innerHTML = html; }
function cbSmooth(t){ t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
function cbHash(i, j){ var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }
function cbClamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
/* boîte 3D (faces visibles seulement) ; P : projection monde → écran {x, y, z} ; cols : [haut, côtés] */
function cbBox(ctx, P, x0, x1, y0, y1, z0, z1, col, a, b, o){
  o = o || {};
  var V = [];
  for (var i = 0; i < 8; i++) V.push(P([i & 1 ? x1 : x0, i & 2 ? y1 : y0, i & 4 ? z1 : z0]));
  var F = [[[0, 1, 3, 2], [0, 0, -1]], [[4, 5, 7, 6], [0, 0, 1]], [[0, 1, 5, 4], [0, -1, 0]], [[2, 3, 7, 6], [0, 1, 0]], [[0, 2, 6, 4], [-1, 0, 0]], [[1, 3, 7, 5], [1, 0, 0]]];
  var L = [-0.45, 0.75, 0.5];
  F.forEach(function(f){
    var n = cbRot(f[1], a, b); if (n[2] <= 0.002) return;
    var lit = 0.35 + 0.65 * Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]);
    ctx.beginPath(); f[0].forEach(function(vi, j){ j ? ctx.lineTo(V[vi].x, V[vi].y) : ctx.moveTo(V[vi].x, V[vi].y); }); ctx.closePath();
    var g = ctx.createLinearGradient(V[f[0][0]].x, V[f[0][0]].y, V[f[0][2]].x, V[f[0][2]].y);
    g.addColorStop(0, cbShade(col, (lit - 0.62) * 0.9 + 0.12)); g.addColorStop(1, cbShade(col, (lit - 0.62) * 0.9 - 0.1));
    ctx.fillStyle = g; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.fill(); ctx.globalAlpha = 1;
    if (o.edge !== false){ ctx.strokeStyle = o.edge || "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.stroke(); }
  });
  return V;
}
/* petit personnage en volume (vu de côté), pieds en (x, y) ; h = taille ; ph = phase de marche */
function cbWalker(ctx, x, y, h, ph, dir, col){
  var s = h / 60, sw = Math.sin(ph) * 0.5;
  ctx.save(); ctx.translate(x, y); ctx.scale(dir < 0 ? -s : s, s);
  cbShadow(ctx, 0, 1, 13, 3.2, 0.28);
  ctx.lineCap = "round"; ctx.strokeStyle = "#233047"; ctx.lineWidth = 6;
  /* jambes */
  ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(Math.sin(sw) * 12, 0); ctx.moveTo(0, -22); ctx.lineTo(-Math.sin(sw) * 12, 0); ctx.stroke();
  /* corps */
  var g = ctx.createLinearGradient(-8, -46, 8, -20); g.addColorStop(0, cbShade(col, 0.35)); g.addColorStop(1, cbShade(col, -0.3));
  ctx.fillStyle = g; cbRR(ctx, -8, -46, 16, 27, 7); ctx.fill();
  /* bras */
  ctx.strokeStyle = cbShade(col, -0.15); ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(-Math.sin(sw) * 11 + 2, -24); ctx.moveTo(0, -40); ctx.lineTo(Math.sin(sw) * 11 + 2, -24); ctx.stroke();
  /* tête */
  var gh = ctx.createRadialGradient(-2, -57, 1, 0, -54, 9); gh.addColorStop(0, "#ffe0c7"); gh.addColorStop(1, "#d79a74");
  ctx.fillStyle = gh; ctx.beginPath(); ctx.arc(1, -54, 8.5, 0, 7); ctx.fill();
  ctx.fillStyle = "#3a2618"; ctx.beginPath(); ctx.arc(0, -57, 8.6, PI * 1.05, PI * 1.95); ctx.fill();
  ctx.fillStyle = "#1a1a1a"; ctx.beginPath(); ctx.arc(5, -54, 1.2, 0, 7); ctx.fill();
  ctx.restore();
}

/* =====================================================================
   1. Cycle de Kirchhoff : ΔH à une autre température (c05)
   ===================================================================== */
/* Cp,m à 298 K (J·mol⁻¹·K⁻¹), ΔrH° à 298 K (kJ/mol) : tables usuelles, Cp supposés constants */
var KREAC = {
  nh3:{nom:"synthèse de l'ammoniac", eq:"N₂ + 3 H₂ → 2 NH₃", dH:-92.22, T:700,
       R:[[1, "N₂", 29.12, "#4f6fd9", 2], [3, "H₂", 28.82, "#e8edf3", 2]], P:[[2, "NH₃", 35.06, "#4f6fd9", 4]]},
  vap:{nom:"vaporeformage du méthane", eq:"CH₄ + H₂O → CO + 3 H₂", dH:206.10, T:1000,
       R:[[1, "CH₄", 35.31, "#4a5568", 5], [1, "H₂O", 33.58, "#d6392f", 3]], P:[[1, "CO", 29.14, "#4a5568", 2], [3, "H₂", 28.82, "#e8edf3", 2]]},
  h2o:{nom:"combustion du dihydrogène", eq:"H₂ + ½ O₂ → H₂O(g)", dH:-241.82, T:1000,
       R:[[1, "H₂", 28.82, "#e8edf3", 2], [0.5, "O₂", 29.36, "#d6392f", 2]], P:[[1, "H₂O", 33.58, "#d6392f", 3]]}
};
function kCp(list){ var s = 0; list.forEach(function(e){ s += e[0] * e[2]; }); return s; }
function kSteps(R, T2){
  var cr = kCp(R.R), cp = kCp(R.P), d = T2 - 298;
  var h1 = cr * (298 - T2) / 1000, h3 = cp * d / 1000;
  return {cr:cr, cp:cp, dCp:cp - cr, h1:h1, h2:R.dH, h3:h3, dHT:h1 + R.dH + h3};
}

SFA.sim({
  id:"ch-kirchhoff", ch:"c05", tag:"Thermochimie",
  titre:"ΔH à une autre température : le cycle de Kirchhoff",
  resume:"Un escalier d'enthalpie en 3D : on refroidit les réactifs jusqu'à 298 K, on fait la réaction à 298 K (valeur des tables), puis on réchauffe les produits. Fais glisser T₂ : seules les marches « chauffer / refroidir » changent, et ΔH(T₂) suit la droite de pente ΔCp.",
  but:"Regarde le petit personnage parcourir le cycle : marche 1, refroidir les réactifs de T₂ à 298 K ; marche 2, la réaction à 298 K (ΔH° des tables) ; marche 3, réchauffer les produits jusqu'à T₂. Le chemin direct (flèche orange) a la même variation d'enthalpie. Fais glisser le thermomètre (ou le curseur T₂) et glisse sur l'escalier pour le tourner. Compare la synthèse de l'ammoniac (ΔCp < 0) au vaporeformage (ΔCp > 0).",
  aRetenir:"H est une fonction d'état : ΔH(T₂) = ΔH₁ + ΔH°(298 K) + ΔH₃, avec ΔH₁ = Cp(réactifs)·(298 K − T₂) et ΔH₃ = Cp(produits)·(T₂ − 298 K). En regroupant : ΔH(T₂) = ΔH°(298 K) + ΔCp·(T₂ − 298 K), où ΔCp = ΣCp(produits) − ΣCp(réactifs), chaque Cp multiplié par son coefficient. Si ΔCp < 0, ΔH diminue quand T monte (une réaction exothermique le devient davantage) ; si ΔCp > 0, ΔH augmente. Pour N₂ + 3 H₂ → 2 NH₃ : ΔCp = −45,5 J/K, et ΔH passe de −92,2 kJ à 298 K à −110,5 kJ à 700 K.",
  piege:"ΔCp est en J/K et ΔH en kJ : divise par 1000 avant d'additionner. N'oublie pas les coefficients (3 H₂ compte trois fois Cp(H₂)). La formule suppose des Cp constants et aucun changement d'état entre 298 K et T₂ : si l'eau se condense, il faut une marche de plus (l'enthalpie de vaporisation). Enfin, l'effet est souvent modeste : quelques dizaines de kJ pour 400 K d'écart.",
  build:function(k, S){
    var c = cbCanvas(k, 1.0, 1.32);
    var st = {t:0, a:-0.3, b:0.3, walk:0, drag:null, T:700};
    var rS = k.seg("Réaction (1 mol d'avancement)", [["nh3", "Synthèse de NH₃"], ["vap", "Vaporeformage"], ["h2o", "Combustion de H₂"]], "nh3", function(v){ st.T = KREAC[v].T; tS.set(st.T); st.walk = 0; });
    var tS = k.slider("Température T₂ de la réaction", 298, 1000, 1, 700, "K", function(v){ st.T = v; });
    var aT = k.toggle("Le personnage parcourt le cycle", true);
    var ro = k.readouts(["ΔH₁ : refroidir les réactifs", "ΔH° à 298 K (tables)", "ΔH₃ : réchauffer les produits", "ΔH(T₂) = ΔH₁ + ΔH° + ΔH₃", "ΔCp = ΣCp(produits) − ΣCp(réactifs)"]);
    var nt = k.note("", "ok");

    /* ---------- souris : thermomètre (T₂) ou rotation de la vue ---------- */
    var thermo = {x:0, y0:0, y1:0, w:0};
    c.pointer(function(type, p){
      if (type === "down"){
        if (p.x > thermo.x - 22 && p.x < thermo.x + 22 && p.y > thermo.y0 - 16 && p.y < thermo.y1 + 22){ st.drag = "T"; setT(p.y); return; }
        st.drag = "v"; st.lx = p.x; st.ly = p.y;
      }
      if (type === "drag"){
        if (st.drag === "T") setT(p.y);
        else if (st.drag === "v"){ st.a = cbClamp(st.a + (p.x - st.lx) * 0.01, -0.7, 0.3); st.b = cbClamp(st.b + (p.y - st.ly) * 0.008, 0.08, 0.5); st.lx = p.x; st.ly = p.y; }
      }
      if (type === "up") st.drag = null;
      if (type === "move"){ var on = p.x > thermo.x - 22 && p.x < thermo.x + 22 && p.y > thermo.y0 - 16 && p.y < thermo.y1 + 22; c.cv.style.cursor = on ? "ns-resize" : "grab"; }
    });
    c.cv.style.cursor = "grab";
    function setT(y){ var f = cbClamp((thermo.y1 - y) / (thermo.y1 - thermo.y0), 0, 1); st.T = Math.round(298 + f * 702); tS.set(st.T); k.redraw(); }

    var lp = k.loop(function(dt){
      st.t += dt;
      if (aT.value) st.walk = (st.walk + dt / 9) % 1;
      k.redraw();
    });
    lp.play();

    /* molécule miniature (boules) posée sur une marche */
    function mol(ctx, x, y, r, sp, t, amp){
      var n = sp[4], col = sp[3], jx = Math.sin(t * 11 + x) * amp, jy = Math.cos(t * 13 + y) * amp * 0.6;
      x += jx; y += jy;
      cbShadow(ctx, x, y + r * 1.7, r * 1.6, r * 0.45, 0.22);
      if (sp[1] === "NH₃"){ [[-0.8, 0.35], [0.8, 0.35], [0, 0.75]].forEach(function(q){ cbBall(ctx, x + q[0] * r, y + q[1] * r, r * 0.55, "#e8edf3"); }); cbBall(ctx, x, y - r * 0.1, r * 0.95, col); }
      else if (sp[1] === "CH₄"){ [[-0.85, 0.45], [0.85, 0.45], [0, -0.9], [0.1, 0.9]].forEach(function(q){ cbBall(ctx, x + q[0] * r, y + q[1] * r, r * 0.55, "#e8edf3"); }); cbBall(ctx, x, y, r * 0.95, col); }
      else if (sp[1] === "H₂O"){ cbBall(ctx, x - r * 0.85, y + r * 0.45, r * 0.55, "#e8edf3"); cbBall(ctx, x + r * 0.85, y + r * 0.45, r * 0.55, "#e8edf3"); cbBall(ctx, x, y, r * 0.95, col); }
      else if (sp[1] === "CO"){ cbBall(ctx, x - r * 0.55, y, r * 0.85, "#4a5568"); cbBall(ctx, x + r * 0.55, y, r * 0.85, "#d6392f"); }
      else { var rr = sp[1] === "H₂" ? r * 0.62 : r * 0.85, cc = sp[1] === "H₂" ? "#e8edf3" : col; cbBall(ctx, x - rr * 0.7, y, rr, cc); cbBall(ctx, x + rr * 0.7, y, rr, cc); }
    }
    function fmtKJ(v){ return cbSigned(v, 1) + " kJ"; }

    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, R = KREAC[rS.value], T2 = st.T, Q = kSteps(R, T2);
      ctx.clearRect(0, 0, W, H);
      /* ---------- décor : hall d'usine sombre, sol en carrelage ---------- */
      var gH = H * 0.7;            /* hauteur de la scène 3D */
      var bg = ctx.createLinearGradient(0, 0, 0, gH); bg.addColorStop(0, "#1d2a40"); bg.addColorStop(0.7, "#2c3d59"); bg.addColorStop(1, "#3b4d6b");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, gH);
      /* silhouettes de cuves et de tuyaux au fond */
      ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = "#0d1626";
      for (var i = 0; i < 6; i++){ var xx = W * (0.08 + i * 0.17), hh = gH * (0.35 + 0.18 * cbHash(i, 2)), ww = W * 0.07; cbRR(ctx, xx, gH * 0.62 - hh, ww, hh + gH * 0.4, ww * 0.45); ctx.fill(); }
      ctx.fillRect(0, gH * 0.28, W, 5); ctx.fillRect(0, gH * 0.34, W, 3);
      ctx.restore();

      /* ---------- géométrie de l'escalier ---------- */
      /* hauteurs : origine = réactifs à 298 K ; échelle fixe pour la réaction (T₂ de 298 à 1000 K) */
      var Qmax = kSteps(R, 1000), lv = [-Q.h1, 0, R.dH, R.dH + Q.h3];
      var all = [0, -Qmax.h1, R.dH, R.dH + Qmax.h3], hmin = Math.min.apply(null, all), hmax = Math.max.apply(null, all);
      var span = hmax - hmin, floorH = hmin - span * 0.12;
      var colW = 1, gap = 0.08, depth = 0.95, unitH = 2.5 / span;      /* 2,5 unités de hauteur pour toute l'étendue */
      function Y(h){ return (h - floorH) * unitH; }
      var Ytop = Y(hmax), xMid = 2 * (colW + gap) - gap / 2, Xend = 4 * (colW + gap) - gap;
      /* cadrage automatique : toutes les arêtes des colonnes et la flèche directe tiennent dans la zone libre */
      var zx0 = ph ? 50 : 62, zx1 = W - 10, zy0 = ph ? 44 : 48, zy1 = gH - (ph ? 34 : 38);
      var pts = [];
      [0, Xend].forEach(function(xx){ [0, Ytop].forEach(function(yy){ [-depth / 2, depth / 2].forEach(function(zz){ pts.push([xx, yy, zz]); }); }); });
      pts.push([xMid, Ytop + 0.75, 0]);
      var bx0 = 1e9, bx1 = -1e9, by0 = 1e9, by1 = -1e9;
      pts.forEach(function(p){ var q = cbRot([p[0] - xMid, p[1] - Ytop / 2, p[2]], st.a, st.b); bx0 = Math.min(bx0, q[0]); bx1 = Math.max(bx1, q[0]); by0 = Math.min(by0, q[1]); by1 = Math.max(by1, q[1]); });
      var sc = Math.min((zx1 - zx0) / (bx1 - bx0), (zy1 - zy0) / (by1 - by0)) * 0.9;
      var cx = (zx0 + zx1) / 2 - (bx0 + bx1) / 2 * sc, cy = (zy0 + zy1) / 2 + (by0 + by1) / 2 * sc;
      function P(p){ var q = cbRot([p[0] - xMid, p[1] - Ytop / 2, p[2]], st.a, st.b), s = 1 / (1 - q[2] * 0.03); return {x:cx + q[0] * sc * s, y:cy - q[1] * sc * s, z:q[2]}; }
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, gH); ctx.clip();
      /* sol */
      var f0 = P([-0.6, 0, -1.2]), f1 = P([4 * (colW + gap) + 0.5, 0, -1.2]), f2 = P([4 * (colW + gap) + 0.5, 0, 1.9]), f3 = P([-0.6, 0, 1.9]);
      var gf = ctx.createLinearGradient(0, Math.min(f0.y, f1.y), 0, Math.max(f2.y, f3.y)); gf.addColorStop(0, "#56657f"); gf.addColorStop(1, "#7d8ba3");
      ctx.fillStyle = gf; ctx.beginPath(); ctx.moveTo(f0.x, f0.y); ctx.lineTo(f1.x, f1.y); ctx.lineTo(f2.x, f2.y); ctx.lineTo(f3.x, f3.y); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.08)"; ctx.lineWidth = 1;
      for (var gx = -0.6; gx <= 4 * (colW + gap) + 0.5; gx += 0.45){ var a1 = P([gx, 0, -1.2]), a2 = P([gx, 0, 1.9]); ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke(); }
      for (var gz = -1.2; gz <= 1.9; gz += 0.45){ var b1 = P([-0.6, 0, gz]), b2 = P([4 * (colW + gap) + 0.5, 0, gz]); ctx.beginPath(); ctx.moveTo(b1.x, b1.y); ctx.lineTo(b2.x, b2.y); ctx.stroke(); }

      /* colonnes : réactifs T₂ (chaud), réactifs 298 K, produits 298 K, produits T₂ (chaud) */
      var cols = [{h:lv[0], col:"#e0793a", hot:true, sp:R.R, lab:"réactifs", T:T2},
                  {h:lv[1], col:"#4a86c9", hot:false, sp:R.R, lab:"réactifs", T:298},
                  {h:lv[2], col:"#3f9b6e", hot:false, sp:R.P, lab:"produits", T:298},
                  {h:lv[3], col:"#e0793a", hot:true, sp:R.P, lab:"produits", T:T2}];
      var order = cols.map(function(cl, i){ var q = P([i * (colW + gap) + colW / 2, 0, 0]); return {i:i, z:q.z}; }).sort(function(u, v){ return u.z - v.z; });
      var tops = [];
      cols.forEach(function(cl, i){ var x0 = i * (colW + gap); tops[i] = {x0:x0, x1:x0 + colW, y:Y(cl.h)}; });
      order.forEach(function(o){
        var cl = cols[o.i], tp = tops[o.i], hue = cl.hot ? (T2 > 300 ? cl.col : "#4a86c9") : cl.col;
        cbBox(ctx, P, tp.x0, tp.x1, 0, Math.max(0.02, tp.y), -depth / 2, depth / 2, hue, st.a, st.b, {edge:"rgba(255,255,255,.28)"});
        /* molécules sur la marche, agitées selon T */
        var amp = 0.6 + 2.6 * Math.sqrt(cl.T / 1000), n = 0, list = [];
        cl.sp.forEach(function(sp){ var m = Math.max(1, Math.round(sp[0] * (sp[0] < 1 ? 2 : 1))); for (var j = 0; j < m; j++) list.push(sp); });
        list.forEach(function(sp, j){
          var u = (j + 0.5) / list.length, zz = -0.25 + 0.5 * ((j % 2) ? 0.15 : 0.75);
          var q = P([tp.x0 + 0.15 + u * 0.7, tp.y + 0.16, zz]);
          mol(ctx, q.x, q.y, Math.max(3.5, sc * 0.085), sp, st.t + o.i * 1.7 + j, amp * (ph ? 0.8 : 1));
          n++;
        });
      });

      /* ---------- flèches des marches ---------- */
      var lbl = ph ? 10 : 11.5;
      function stepArrow(i, txt, colr){
        var A = P([tops[i].x1 + gap / 2, tops[i].y, depth / 2 + 0.08]), B = P([tops[i + 1].x0 - gap / 2, tops[i + 1].y, depth / 2 + 0.08]);
        if (Math.abs(B.y - A.y) > 6) cbArrow(ctx, A.x, A.y, B.x, B.y, colr, ph ? 2.6 : 3.2);
        return {x:(A.x + B.x) / 2, y:(A.y + B.y) / 2};
      }
      var m1 = stepArrow(0, "", "#ffd08a"), m2 = stepArrow(1, "", "#ffffff"), m3 = stepArrow(2, "", "#ffd08a");
      /* chemin direct : arche orange au-dessus de l'escalier (même ΔH que les trois marches) */
      var D0 = P([tops[0].x0 + colW * 0.5, tops[0].y + 0.05, 0]), D1 = P([tops[3].x0 + colW * 0.5, tops[3].y + 0.05, 0]);
      var Dc = P([xMid, Ytop + 1.15, 0]);
      ctx.save(); ctx.strokeStyle = "rgba(255,154,46,.95)"; ctx.lineWidth = ph ? 3.2 : 4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(D0.x, D0.y); ctx.quadraticCurveTo(Dc.x, Dc.y, D1.x, D1.y); ctx.stroke(); ctx.restore();
      var tq = 0.94, ex = (1 - tq) * (1 - tq) * D0.x + 2 * (1 - tq) * tq * Dc.x + tq * tq * D1.x, ey = (1 - tq) * (1 - tq) * D0.y + 2 * (1 - tq) * tq * Dc.y + tq * tq * D1.y;
      cbArrow(ctx, ex, ey, D1.x, D1.y, "#ff9a2e", ph ? 3.2 : 4, 13);
      var md = {x:0.25 * D0.x + 0.5 * Dc.x + 0.25 * D1.x, y:0.25 * D0.y + 0.5 * Dc.y + 0.25 * D1.y};
      /* ---------- le personnage parcourt le cycle ---------- */
      var wph = st.walk, seg = Math.floor(wph * 4), u = wph * 4 - seg, wx, wy, hop = 0;
      /* 4 phases : marcher sur la marche i (65 %) puis sauter vers la suivante (35 %) ; la 4e revient par le chemin direct */
      if (seg < 3){
        var tA = tops[seg], tB = tops[seg + 1];
        if (u < 0.65){ wx = tA.x0 + 0.15 + (colW - 0.25) * (u / 0.65); wy = tA.y; }
        else { var v = (u - 0.65) / 0.35; wx = tA.x1 - 0.1 + (tB.x0 + 0.12 - tA.x1 + 0.1) * v; wy = tA.y + (tB.y - tA.y) * v; hop = Math.sin(v * PI) * 0.35; }
      } else {
        wx = tops[3].x0 + 0.2 + (colW - 0.3) * Math.min(1, u * 2); wy = tops[3].y;
      }
      var fade = seg === 3 ? 1 - cbSmooth((u - 0.6) / 0.35) : seg === 0 ? cbSmooth(u / 0.12) : 1;
      if (aT.value && fade > 0.02){
        var WP = P([wx, wy + hop, 0.05]);
        ctx.save(); ctx.globalAlpha = fade; cbWalker(ctx, WP.x, WP.y, Math.max(26, sc * 0.5), st.t * 9, 1, "#7b5cd6"); ctx.restore();
      }
      var active = seg < 3 && u >= 0.5 ? seg : -1;

      /* ---------- étiquettes des marches (dans la zone libre au-dessus) ---------- */
      function lab(m, txt, on, dx, dy){
        cbTag(ctx, txt, m.x + dx, m.y + dy, {size:lbl, bg:on ? "#ffd08a" : "rgba(15,27,45,.82)", color:on ? "#3b2300" : "#fff", clampW:W});
      }
      var lift = ph ? 18 : 22;
      lab(m1, "ΔH₁ " + fmtKJ(Q.h1), active === 0, 0, 0);
      lab(m2, "ΔH° " + fmtKJ(Q.h2), active === 1, 0, 0);
      lab(m3, "ΔH₃ " + fmtKJ(Q.h3), active === 2, 0, 0);
      cbTag(ctx, "ΔH(" + Math.round(T2) + " K) = " + fmtKJ(Q.dHT), md.x, Math.min(md.y - 2, Math.min(m1.y, m2.y) - (ph ? 30 : 34)), {size:ph ? 11 : 12.5, bg:"#ff9a2e", color:"#2a1500", clampW:W});
      /* noms des colonnes, au pied */
      cols.forEach(function(cl, i){
        var q = P([tops[i].x0 + colW / 2, 0, depth / 2 + 0.12]);
        cbText(ctx, cl.lab, q.x, q.y + 11, {size:ph ? 9.5 : 11, color:"#fff", w:800, halo:"rgba(15,27,45,.85)"});
        cbText(ctx, Math.round(cl.T) + " K", q.x, q.y + (ph ? 23 : 25), {size:ph ? 9.5 : 11, color:cl.hot && T2 > 300 ? "#ffc08a" : "#bcd6ff", w:800, halo:"rgba(15,27,45,.85)"});
      });

      /* ---------- thermomètre (glisser pour régler T₂) ---------- */
      var tx = ph ? 22 : 30, ty0 = ph ? 44 : 50, ty1 = gH - (ph ? 46 : 52);
      thermo = {x:tx, y0:ty0, y1:ty1};
      var fT = (T2 - 298) / 702, yT = ty1 - fT * (ty1 - ty0);
      ctx.save(); ctx.fillStyle = "rgba(255,255,255,.92)"; cbRR(ctx, tx - 7, ty0 - 8, 14, ty1 - ty0 + 16, 7); ctx.fill();
      var gm = ctx.createLinearGradient(0, ty1, 0, ty0); gm.addColorStop(0, "#d43b2a"); gm.addColorStop(1, "#ff8a3a");
      ctx.fillStyle = gm; cbRR(ctx, tx - 3.5, yT, 7, ty1 - yT + 6, 3.5); ctx.fill();
      cbBall(ctx, tx, ty1 + 10, 10, "#d43b2a");
      ctx.strokeStyle = "rgba(15,27,45,.5)"; ctx.lineWidth = 1;
      [298, 500, 700, 900].forEach(function(T){ var yy = ty1 - (T - 298) / 702 * (ty1 - ty0); ctx.beginPath(); ctx.moveTo(tx + 7, yy); ctx.lineTo(tx + 12, yy); ctx.stroke(); });
      ctx.restore();
      cbTag(ctx, "T₂ = " + Math.round(T2) + " K", tx - 6, ty0 - 24, {size:ph ? 10.5 : 11.5, align:"left", bg:"rgba(255,255,255,.95)", color:"#a3341f"});
      if (!ph) cbText(ctx, "glisse", tx, ty1 + 28, {size:10, color:"#cfd9ea", w:700});
      /* équation */
      cbTag(ctx, R.eq, W - 8, ph ? 16 : 20, {size:ph ? 10.5 : 12, align:"right", bg:"rgba(255,255,255,.95)", color:"#0f1b2d"});

      ctx.restore();
      /* ---------- graphique ΔH(T) : une droite de pente ΔCp ---------- */
      var gy0 = gH, gh = H - gH;
      ctx.fillStyle = "#f7f9fc"; ctx.fillRect(0, gy0, W, gh);
      var L = ph ? 44 : 54, Rm = 14, Tm = gy0 + 22, Bm = H - 26;
      var vals = [R.dH, R.dH + Qmax.dCp * (1000 - 298) / 1000], vlo = Math.min.apply(null, vals), vhi = Math.max.apply(null, vals);
      var pad = Math.max(6, (vhi - vlo) * 0.25); vlo -= pad; vhi += pad;
      function GX(T){ return L + (T - 298) / 702 * (W - L - Rm); }
      function GY(v){ return Bm - (v - vlo) / (vhi - vlo) * (Bm - Tm); }
      ctx.strokeStyle = "#c9d2de"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(L, Tm - 4); ctx.lineTo(L, Bm); ctx.lineTo(W - Rm, Bm); ctx.stroke();
      [300, 500, 700, 900].forEach(function(T){ var xx = GX(T); ctx.beginPath(); ctx.moveTo(xx, Bm); ctx.lineTo(xx, Bm + 4); ctx.stroke(); cbText(ctx, String(T), xx, Bm + 12, {size:10, color:"#6b7889", w:600}); });
      var stepV = (vhi - vlo) > 60 ? 20 : (vhi - vlo) > 24 ? 10 : 5, v0 = Math.ceil(vlo / stepV) * stepV, nTick = 0, nAll = Math.floor((vhi - v0) / stepV) + 1;
      for (var vv = v0; vv <= vhi && nTick < 12; vv += stepV, nTick++){ var yy2 = GY(vv); ctx.strokeStyle = "#eef1f5"; ctx.beginPath(); ctx.moveTo(L + 1, yy2); ctx.lineTo(W - Rm, yy2); ctx.stroke(); if (nAll <= 5 || nTick % 2 === 0) cbText(ctx, cbFmt(vv, 0), L - 5, yy2, {size:10, color:"#6b7889", w:600, align:"right"}); }
      cbText(ctx, "T (K)", W - Rm, Bm - 9, {size:10.5, color:"#2c3a4e", w:800, align:"right"});
      cbText(ctx, "ΔH (kJ)", L + 6, Tm - 10, {size:10.5, color:"#2c3a4e", w:800, align:"left"});
      ctx.strokeStyle = "#ff9a2e"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(GX(298), GY(R.dH + Q.dCp * (298 - 298) / 1000)); ctx.lineTo(GX(1000), GY(R.dH + Q.dCp * (1000 - 298) / 1000)); ctx.stroke();
      var px = GX(T2), py = GY(Q.dHT);
      ctx.setLineDash([3, 3]); ctx.strokeStyle = "#a9b4c3"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px, Bm); ctx.lineTo(px, py); ctx.stroke(); ctx.setLineDash([]);
      cbBall(ctx, px, py, 6, "#ff9a2e");
      cbBall(ctx, GX(298), GY(R.dH), 4.5, "#3f9b6e");
      var slopeTxt = "pente ΔCp = " + cbSigned(Q.dCp, 1) + " J/K";
      var right = px > W * 0.55;
      cbTag(ctx, slopeTxt, right ? L + 8 : W - Rm - 4, Tm + 8, {size:ph ? 10 : 11, align:right ? "left" : "right", bg:"rgba(255,154,46,.16)", color:"#8a4a00"});

      /* ---------- afficheurs ---------- */
      ro.set(0, fmtKJ(Q.h1)); ro.set(1, fmtKJ(Q.h2)); ro.set(2, fmtKJ(Q.h3));
      ro.set(3, cbSigned(Q.dHT, 1) + " kJ"); ro.set(4, cbSigned(Q.dCp, 2) + " J/K");
      var sens = Q.dCp < 0 ? "plus exothermique" : "plus endothermique";
      if (rS.value === "h2o") sens = Q.dCp < 0 ? "un peu plus exothermique" : "un peu plus endothermique";
      nt.set("Cp(réactifs) = " + cbFmt(Q.cr, 2) + " J/K, Cp(produits) = " + cbFmt(Q.cp, 2) + " J/K. " +
        "ΔH(" + Math.round(T2) + " K) = " + cbSigned(R.dH, 2) + " " + (Q.dCp < 0 ? "−" : "+") + " " + cbFmt(Math.abs(Q.dCp), 2) + " J/K × " + cbFmt(T2 - 298, 0) + " K / 1000 = <b>" + cbSigned(Q.dHT, 1) + " kJ</b>. " +
        (T2 > 300 ? "Ici ΔCp " + (Q.dCp < 0 ? "< 0" : "> 0") + " : en chauffant, la réaction devient " + sens + "." : "À 298 K, les marches 1 et 3 disparaissent : ΔH = ΔH° des tables.") +
        " <i>Cp supposés constants (valeurs à 298 K) ; aucun changement d'état dans l'intervalle.</i>", "ok");
    });
  }
});

/* =====================================================================
   2. Catalyse hétérogène : la surface du nickel au travail (c07)
   ===================================================================== */
var CAT_EA_SANS = 180, CAT_EA_NI = 40, CAT_DH = -136, CAT_R = 8.314;
/* profils d'énergie (kJ/mol) : extrêmes successifs, raccordés par des demi-cosinus */
var CAT_PROF = {
  sans:[[0, 0], [0.5, 180], [0.96, -136]],
  ni:[[0, 0], [0.13, -30], [0.29, 10], [0.45, -50], [0.6, -15], [0.8, -152], [0.96, -136]]
};
function catCurve(pts, x){
  if (x <= pts[0][0]) return pts[0][1];
  for (var i = 1; i < pts.length; i++) if (x <= pts[i][0]){ var u = (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]); return pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * (1 - Math.cos(u * PI)) / 2; }
  return pts[pts.length - 1][1];
}
var CAT_NX = 8, CAT_NZ = 6;
var CAT_COL = {C:"#4a5568", H:"#eef2f6", S:"#e3c22b"};

SFA.sim({
  id:"ch-catalyse-heterogene", ch:"c07", tag:"Catalyse",
  titre:"Catalyse hétérogène : la surface du nickel au travail",
  resume:"Une surface de nickel en 3D sous un mélange de H₂ et d'éthylène. Les molécules s'adsorbent sur les sites, H₂ se coupe en deux, les H glissent jusqu'à l'éthylène et l'éthane repart. Sans catalyseur, tout rebondit. Bouche des sites avec du soufre et regarde la vitesse chuter.",
  but:"Observe la surface : H₂ se pose sur deux sites voisins et se coupe en deux atomes H ; l'éthylène se couche sur deux sites ; un H puis un autre passent sur l'éthylène, et l'éthane quitte la surface (halo vert). En bas, la bille parcourt le profil d'énergie : avec le nickel, aucune bosse ne dépasse 40 kJ/mol. Passe en « sans catalyseur » : les molécules rebondissent et la bille retombe. Clique sur des atomes de nickel (ou utilise le curseur) pour les couvrir de soufre. Glisse pour tourner la surface.",
  aRetenir:"Un catalyseur hétérogène (ici un métal solide, la réaction en phase gaz) offre un autre chemin : adsorption des réactifs sur des sites actifs, rupture de H–H sur le métal, réaction en surface, puis désorption du produit. Chaque étape a une petite énergie d'activation (≈ 40 kJ/mol au lieu de ≈ 180 kJ/mol), donc la vitesse augmente énormément : k(Ni)/k(sans) = e^((Ea,sans − Ea,Ni)/RT), environ 10¹⁸ à 400 K. ΔH (−136 kJ/mol) ne change pas, ni l'équilibre. La réaction se fait sur les sites : moins de sites actifs, moins de vitesse. Un poison (soufre, CO, plomb) s'accroche fort aux sites et les bloque.",
  piege:"Le catalyseur n'est pas consommé, mais il peut être empoisonné : c'est sa surface qui compte, pas sa masse. C'est pour cela qu'on l'utilise finement divisé (nickel de Raney, poudre sur support). Le catalyseur abaisse Ea dans les deux sens et ne déplace pas l'équilibre ; il ne rend pas possible une réaction défavorable (ΔG > 0). Dans ce modèle simple, la vitesse est proportionnelle au nombre de sites actifs : v/v₀ = 1 − θ (θ = fraction de sites empoisonnés).",
  build:function(k, S){
    var c = cbCanvas(k, 1.02, 1.5);
    var NS = CAT_NX * CAT_NZ;
    var st = {t:0, a:0.28, b:0.48, mode:"ni", made:0, ballX:0, ballDir:1, poison:[], ents:[], occ:[], idn:1, down:null, moved:0};
    for (var i = 0; i < NS; i++){ st.poison.push(false); st.occ.push(0); }
    var mS = k.seg("Surface", [["ni", "Nickel (catalyseur)"], ["sans", "Sans catalyseur (verre)"]], "ni", function(v){ st.mode = v; reset(); });
    var tS = k.slider("Température", 300, 700, 10, 400, "K");
    var pS = k.slider("Atomes de soufre (poison) sur les " + NS + " sites", 0, 40, 1, 0, "", function(v){ setPoison(Math.round(v)); });
    var ro = k.readouts(["Énergie d'activation", "Fraction de chocs assez énergétiques e^(−Ea/RT)", "Gain du nickel k(Ni)/k(sans)", "Sites actifs (sans soufre)", "Vitesse relative v/v₀ = 1 − θ"]);
    var nt = k.note("", "ok");

    function sitePos(s){ var i = s % CAT_NX, j = Math.floor(s / CAT_NX); return [(i - (CAT_NX - 1) / 2), 0, (j - (CAT_NZ - 1) / 2)]; }
    function neigh(s){ var i = s % CAT_NX, j = Math.floor(s / CAT_NX), o = []; if (i > 0) o.push(s - 1); if (i < CAT_NX - 1) o.push(s + 1); if (j > 0) o.push(s - CAT_NX); if (j < CAT_NZ - 1) o.push(s + CAT_NX); return o; }
    function free(s){ return !st.poison[s] && !st.occ[s]; }
    function shuffle(a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function nPoison(){ var n = 0; st.poison.forEach(function(p){ if (p) n++; }); return n; }
    function setPoison(n){
      var cur = nPoison(), idx;
      if (n > cur){ idx = shuffle(st.poison.map(function(p, i){ return i; }).filter(function(i){ return !st.poison[i]; })); for (var q = 0; q < n - cur && q < idx.length; q++){ evict(idx[q]); st.poison[idx[q]] = true; } }
      else if (n < cur){ idx = shuffle(st.poison.map(function(p, i){ return i; }).filter(function(i){ return st.poison[i]; })); for (var r = 0; r < cur - n && r < idx.length; r++) st.poison[idx[r]] = false; }
    }
    /* un site qu'on empoisonne chasse ce qui s'y trouvait (renvoyé dans le gaz) */
    function evict(s){
      var id = st.occ[s]; if (!id) return;
      st.ents.forEach(function(e){ if (e.id === id){ e.sites.forEach(function(q){ st.occ[q] = 0; }); e.dead = true; } });
    }

    /* ---------- molécules : géométries locales ---------- */
    function geomH2(){ return [["H", -0.3, 0, 0], ["H", 0.3, 0, 0]]; }
    function geomC2H4(){ return [["C", -0.36, 0, 0], ["C", 0.36, 0, 0], ["H", -0.72, 0, 0.42], ["H", -0.72, 0, -0.42], ["H", 0.72, 0, 0.42], ["H", 0.72, 0, -0.42]]; }
    function geomC2H6(){ return [["C", -0.4, 0, 0], ["C", 0.4, 0, 0], ["H", -0.75, 0.4, 0], ["H", -0.75, -0.2, 0.35], ["H", -0.75, -0.2, -0.35], ["H", 0.75, -0.4, 0], ["H", 0.75, 0.2, 0.35], ["H", 0.75, 0.2, -0.35]]; }
    function randAxis(){ var v = [Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5], l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
    function spawn(kind){
      var g = kind === "H2" ? geomH2() : geomC2H4();
      var sp = 1.6 + Math.random() * 0.8, th = Math.random() * 2 * PI;
      st.ents.push({id:st.idn++, kind:kind, state:"gas", g:g, ax:randAxis(), w:1.5 + Math.random() * 2,
        p:[(Math.random() - 0.5) * 8, 2.4 + Math.random() * 1.8, (Math.random() - 0.5) * 6], v:[Math.cos(th) * sp * 0.5, -sp, Math.sin(th) * sp * 0.4], sites:[], age:0, hs:0});
    }
    function reset(){ st.ents = []; for (var i = 0; i < NS; i++) st.occ[i] = 0; st.made = 0; st.ballX = 0; st.ballDir = 1; for (var q = 0; q < 7; q++) spawn(q < 4 ? "H2" : "E"); st.ents.forEach(function(e){ e.p[1] = 1.4 + Math.random() * 3.6; }); }
    reset();

    /* paire de sites voisins libres (au hasard) sous un point */
    function pairNear(x, z){
      var best = null, bd = 1e9;
      for (var s = 0; s < NS; s++){
        if (!free(s)) continue;
        var p = sitePos(s), d = Math.hypot(p[0] - x, p[2] - z); if (d > 1.6 || d >= bd) continue;
        var nb = shuffle(neigh(s).filter(free)); if (!nb.length) continue;
        best = [s, nb[0]]; bd = d;
      }
      return best;
    }
    function lerp3(a, b, u){ return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }

    /* ---------- évolution ---------- */
    function step(dt){
      var T = tS.value, spd = Math.sqrt(T / 400), ni = st.mode === "ni";
      var nGasH = 0, nGasE = 0;
      st.ents.forEach(function(e){
        e.age += dt;
        if (e.state === "gas" || e.state === "leave"){
          e.p = [e.p[0] + e.v[0] * dt * spd, e.p[1] + e.v[1] * dt * spd, e.p[2] + e.v[2] * dt * spd];
          e.g = e.g.map(function(a){ var r = cbRotAx([a[1], a[2], a[3]], e.ax, e.w * dt * spd); return [a[0], r[0], r[1], r[2]]; });
          if (Math.abs(e.p[0]) > 4.6) e.v[0] = -e.v[0] * 0.98, e.p[0] = cbClamp(e.p[0], -4.6, 4.6);
          if (Math.abs(e.p[2]) > 3.4) e.v[2] = -e.v[2] * 0.98, e.p[2] = cbClamp(e.p[2], -3.4, 3.4);
          if (e.state === "leave"){ if (e.p[1] > 5.6) e.dead = true; return; }
          if (e.p[1] > 4.3){ e.v[1] = -Math.abs(e.v[1]); }
          if (e.p[1] < (ni ? 0.95 : 0.3) && e.v[1] < 0){
            var pr = ni && Math.random() < 0.85 ? pairNear(e.p[0], e.p[2]) : null;
            if (pr){
              e.sites = pr; e.state = e.kind === "H2" ? "h2ads" : "eads"; e.age = 0; e.from = e.p.slice(); e.fromG = e.g.map(function(a){ return a.slice(); });
              pr.forEach(function(s){ st.occ[s] = e.id; });
            } else { e.v[1] = Math.abs(e.v[1]) * (0.85 + Math.random() * 0.3); e.v[0] += (Math.random() - 0.5) * 0.8; e.v[2] += (Math.random() - 0.5) * 0.6; e.bounce = 0.35; }
          }
          if (e.bounce) e.bounce = Math.max(0, e.bounce - dt);
          if (e.kind === "H2") nGasH++; else nGasE++;
        }
        else if (e.state === "h2ads" && e.age > 0.45 / spd){
          /* H–H se coupe : deux atomes H, un par site */
          e.dead = true;
          e.sites.forEach(function(s){ st.ents.push({id:st.idn++, kind:"H", state:"hads", sites:[s], age:Math.random() * 0.3, hop:0.4 + Math.random() * 0.6}); });
          e.sites.forEach(function(s){ st.occ[s] = 0; });
          st.ents.forEach(function(h){ if (h.kind === "H" && h.state === "hads" && h.age < 0.4 && !h.dead) st.occ[h.sites[0]] = h.id; });
        }
        else if (e.state === "hads"){
          if (e.mv){ e.mv.u += dt * 3.2 * spd; if (e.mv.u >= 1){ e.mv = null; } return; }
          e.hop -= dt * spd;
          if (e.hop <= 0){
            e.hop = 0.35 + Math.random() * 0.7;
            var s0 = e.sites[0];
            /* un éthylène adsorbé sur un site voisin ? le H s'y ajoute */
            var tgt = null;
            st.ents.forEach(function(m){ if (!tgt && !m.dead && (m.state === "eads") && !m.busy && neigh(s0).some(function(q){ return m.sites.indexOf(q) >= 0; })) tgt = m; });
            if (tgt){ tgt.busy = {h:e, u:0, from:s0}; e.dead = true; st.occ[s0] = 0; return; }
            var nb = shuffle(neigh(s0).filter(free));
            if (nb.length){ st.occ[s0] = 0; st.occ[nb[0]] = e.id; e.mv = {from:s0, u:0}; e.sites = [nb[0]]; }
          }
        }
        else if (e.state === "eads"){
          if (e.busy){
            e.busy.u += dt * 2.2 * spd;
            if (e.busy.u >= 1){ e.hs++; e.busy = null; if (e.hs >= 2){ /* éthane : il quitte la surface */
              e.sites.forEach(function(s){ st.occ[s] = 0; }); e.state = "leave"; e.g = geomC2H6(); e.ax = randAxis(); e.w = 2; e.v = [(Math.random() - 0.5) * 0.6, 1.5, (Math.random() - 0.5) * 0.5];
              var c0 = sitePos(e.sites[0]), c1 = sitePos(e.sites[1]); e.p = [(c0[0] + c1[0]) / 2, 0.75, (c0[2] + c1[2]) / 2]; e.sites = []; e.age = 0; st.made++;
            } }
          }
        }
      });
      st.ents = st.ents.filter(function(e){ return !e.dead; });
      /* le gaz se renouvelle : 4 H₂ et 3 C₂H₄ en vol */
      var nadsH = 0; st.ents.forEach(function(e){ if (e.kind === "H" || e.state === "h2ads") nadsH++; });
      if (nGasH < 4 && nadsH < 14) spawnTop("H2");
      if (nGasE < 3) spawnTop("E");
    }
    function spawnTop(kind){ spawn(kind); var e = st.ents[st.ents.length - 1]; e.p[1] = 5.2; }

    /* ---------- souris : clic sur un site = soufre ; glisser = tourner ---------- */
    var proj = [];
    c.pointer(function(type, p){
      if (type === "down"){ st.down = {x:p.x, y:p.y}; st.moved = 0; st.lx = p.x; st.ly = p.y; }
      if (type === "drag" && st.down){
        st.moved += Math.abs(p.x - st.lx) + Math.abs(p.y - st.ly);
        st.a += (p.x - st.lx) * 0.01; st.b = cbClamp(st.b + (p.y - st.ly) * 0.008, 0.25, 1.15); st.lx = p.x; st.ly = p.y;
      }
      if (type === "up" && st.down){
        if (st.moved < 6 && st.mode === "ni"){
          var best = -1, bd = 1e9;
          proj.forEach(function(q, s){ var d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd){ bd = d; best = s; } });
          if (best >= 0 && bd < Math.max(14, st.rpx * 1.3)){
            if (st.poison[best]) st.poison[best] = false; else if (nPoison() < 40){ evict(best); st.poison[best] = true; }
            pS.set(nPoison()); k.redraw();
          }
        }
        st.down = null;
      }
    });
    c.cv.style.cursor = "grab";

    var lp = k.loop(function(dt){
      st.t += dt; step(dt);
      /* bille sur le profil d'énergie */
      if (st.mode === "ni"){ st.ballX += dt * 0.22 * Math.sqrt(tS.value / 400) * (1 - nPoison() / NS); if (st.ballX > 1.15) st.ballX = 0; }
      else { st.ballX += dt * 0.2 * st.ballDir; if (st.ballX > 0.3){ st.ballDir = -1; } if (st.ballX < 0){ st.ballX = 0; st.ballDir = 1; } }
      k.redraw();
    });
    lp.play();

    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, ni = st.mode === "ni", T = tS.value;
      ctx.clearRect(0, 0, W, H);
      var gH = Math.round(H * (ph ? 0.62 : 0.64));
      /* décor : intérieur d'un réacteur en acier */
      var bg = ctx.createLinearGradient(0, 0, 0, gH); bg.addColorStop(0, "#202a3a"); bg.addColorStop(1, "#3a4659");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, gH);
      ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.05)"; ctx.lineWidth = 8;
      for (var r = 0; r < 5; r++){ ctx.beginPath(); ctx.arc(W / 2, -gH * 0.6, gH * (0.9 + r * 0.22), 0.2, PI - 0.2); ctx.stroke(); }
      ctx.restore();
      var sc = Math.min(W / (ph ? 10.6 : 11.4), gH / 7.4), cx = W / 2, cy = gH * 0.6;
      st.rpx = sc * 0.42;
      function P(p){ var q = cbRot(p, st.a, st.b), s = 1 / (1 - q[2] * 0.025); return {x:cx + q[0] * sc * s, y:cy - (q[1] - 1.2) * sc * s, z:q[2], s:s}; }
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, gH); ctx.clip();
      /* dalle du support */
      var hx = CAT_NX / 2 + 0.1, hz = CAT_NZ / 2 + 0.1;
      cbBox(ctx, P, -hx, hx, -1.25, -0.42, -hz, hz, ni ? "#5d6775" : "#9fc6dc", st.a, st.b, {edge:"rgba(255,255,255,.18)", alpha:ni ? 1 : 0.85});
      var items = [];
      proj = [];
      for (var s = 0; s < NS; s++){
        var q = P(sitePos(s)); proj.push(q);
        if (ni) items.push({z:q.z, f:(function(q, s){ return function(){
          var col = st.poison[s] ? "#8b8f7a" : "#a8b2bd";
          cbBall(ctx, q.x, q.y, sc * 0.46 * q.s, col);
          if (!st.poison[s] && !st.occ[s]){ ctx.save(); ctx.globalAlpha = 0.28 + 0.12 * Math.sin(st.t * 3 + s); ctx.strokeStyle = "#7fe0ff"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(q.x, q.y - sc * 0.05, sc * 0.3 * q.s, sc * 0.3 * q.s * Math.sin(st.b), 0, 0, 7); ctx.stroke(); ctx.restore(); }
        }; })(q, s)});
        if (ni && st.poison[s]){ var qs = P([sitePos(s)[0], 0.45, sitePos(s)[2]]); items.push({z:qs.z + 0.01, f:(function(qs){ return function(){ cbBall(ctx, qs.x, qs.y, sc * 0.34 * qs.s, CAT_COL.S); }; })(qs)}); }
      }
      if (!ni){
        /* plaque de verre : reflets */
        var g0 = P([-hx, -0.42, -hz]), g1 = P([hx, -0.42, hz]);
        ctx.save(); ctx.globalAlpha = 0.18; ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(g0.x + 20, g0.y); ctx.lineTo(g1.x - 40, g1.y); ctx.stroke(); ctx.restore();
      }
      /* adsorbats et molécules du gaz */
      st.ents.forEach(function(e){
        var atoms = [], bonds = [], glow = null;
        if (e.state === "gas" || e.state === "leave"){
          e.g.forEach(function(a){ atoms.push([a[0], e.p[0] + a[1], e.p[1] + a[2], e.p[2] + a[3]]); });
          if (e.state === "leave") glow = "#59e08f";
        } else if (e.state === "h2ads"){
          var u = cbSmooth(e.age / 0.25), a0 = sitePos(e.sites[0]), a1 = sitePos(e.sites[1]), m = lerp3(a0, a1, 0.5), d = [(a1[0] - a0[0]) * 0.3, 0, (a1[2] - a0[2]) * 0.3];
          var tgtC = [m[0], 0.62, m[2]], cen = lerp3(e.from, tgtC, u);
          atoms.push(["H", cen[0] - d[0], cen[1], cen[2] - d[2]], ["H", cen[0] + d[0], cen[1], cen[2] + d[2]]);
        } else if (e.state === "hads"){
          var pH = sitePos(e.sites[0]);
          if (e.mv){ var pf = sitePos(e.mv.from), uu = cbSmooth(e.mv.u); pH = lerp3(pf, pH, uu); pH[1] = Math.sin(uu * PI) * 0.25; }
          atoms.push(["H", pH[0], 0.55 + pH[1], pH[2]]);
        } else if (e.state === "eads"){
          var c0 = sitePos(e.sites[0]), c1 = sitePos(e.sites[1]), land = cbSmooth(e.age / 0.3);
          var dx = c1[0] - c0[0], dz = c1[2] - c0[2], px = -dz, pz = dx;
          var C0 = [c0[0] + dx * 0.14, 0.72, c0[2] + dz * 0.14], C1 = [c1[0] - dx * 0.14, 0.72, c1[2] - dz * 0.14];
          if (land < 1){ var mid = lerp3(c0, c1, 0.5); var off = lerp3(e.from, [mid[0], 0.72, mid[2]], land); C0 = [off[0] - dx * 0.36, off[1], off[2] - dz * 0.36]; C1 = [off[0] + dx * 0.36, off[1], off[2] + dz * 0.36]; }
          atoms.push(["C", C0[0], C0[1], C0[2]], ["C", C1[0], C1[1], C1[2]]);
          [[C0, -1], [C1, 1]].forEach(function(cc){ [-1, 1].forEach(function(sd){ atoms.push(["H", cc[0][0] + px * 0.42 * sd + dx * 0.25 * cc[1], cc[0][1] + 0.38, cc[0][2] + pz * 0.42 * sd + dz * 0.25 * cc[1]]); }); });
          /* H déjà ajoutés (par-dessous, côté métal) */
          for (var hI = 0; hI < e.hs; hI++){ var cc2 = hI ? C1 : C0; atoms.push(["H", cc2[0], cc2[1] - 0.05, cc2[2] + 0.001, true]); cc2[1] += 0.0; }
          if (e.busy){ var pf2 = sitePos(e.busy.from), tg = e.hs ? C1 : C0, ub = cbSmooth(e.busy.u); var pp = lerp3([pf2[0], 0.55, pf2[2]], [tg[0], tg[1] - 0.05, tg[2]], ub); atoms.push(["H", pp[0], pp[1] + Math.sin(ub * PI) * 0.2, pp[2]]); }
        }
        var pr = atoms.map(function(a){ return {e:a[0], q:P([a[1], a[2], a[3]]), hid:a[4]}; });
        var zc = 0; pr.forEach(function(a){ zc += a.q.z; }); zc /= Math.max(1, pr.length);
        items.push({z:zc + 0.3, f:function(){
          if (glow){ var gq = pr[0].q; var gg = ctx.createRadialGradient(gq.x, gq.y, 0, gq.x, gq.y, sc * 1.1); gg.addColorStop(0, "rgba(89,224,143,.45)"); gg.addColorStop(1, "rgba(89,224,143,0)"); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(gq.x, gq.y, sc * 1.1, 0, 7); ctx.fill(); }
          /* liaisons : chaque H à son C le plus proche ; C–C ; H–H */
          ctx.save(); ctx.lineCap = "round";
          pr.forEach(function(a, i){
            if (a.hid) return;
            var bj = -1, bd = 1e9;
            pr.forEach(function(b, j){ if (j === i || b.hid) return; if (a.e === "H" && b.e === "H" && pr.length > 2) return; var d = Math.hypot(a.q.x - b.q.x, a.q.y - b.q.y); if (d < bd && (b.e === "C" || a.e === b.e)){ bd = d; bj = j; } });
            if (bj > i || (bj >= 0 && a.e === "H")){ var b = pr[bj]; ctx.strokeStyle = "#cfd6df"; ctx.lineWidth = Math.max(2, sc * 0.11); ctx.beginPath(); ctx.moveTo(a.q.x, a.q.y); ctx.lineTo(b.q.x, b.q.y); ctx.stroke(); }
          });
          ctx.restore();
          pr.slice().sort(function(u, v){ return u.q.z - v.q.z; }).forEach(function(a){ if (a.hid) return; cbBall(ctx, a.q.x, a.q.y, (a.e === "C" ? 0.27 : 0.19) * sc * a.q.s, CAT_COL[a.e]); });
        }});
      });
      items.sort(function(u, v){ return u.z - v.z; }).forEach(function(it){ it.f(); });
      ctx.restore();

      /* ---------- bandeau de la scène ---------- */
      var fs = ph ? 10.5 : 12;
      cbTag(ctx, ni ? "Nickel : " + st.made + " molécule" + (st.made > 1 ? "s" : "") + " d'éthane formée" + (st.made > 1 ? "s" : "") : "Verre : les molécules rebondissent", 8, 18, {align:"left", size:fs, bg:ni ? "rgba(89,224,143,.92)" : "rgba(255,255,255,.92)", color:"#0f1b2d"});
      cbTag(ctx, "C₂H₄ + H₂ → C₂H₆", W - 8, 18, {align:"right", size:fs, bg:"rgba(255,255,255,.92)"});
      /* légende */
      var ly = gH - 15, lx = 10, items2 = [["#a8b2bd", "Ni (site)"], [CAT_COL.H, "H"], [CAT_COL.C, "C"], [CAT_COL.S, "S (poison)"]];
      if (!ni) items2 = [[CAT_COL.H, "H"], [CAT_COL.C, "C"]];
      items2.forEach(function(it){ var tw = cbTw(ctx, it[1], ph ? 10 : 11, 800); ctx.save(); ctx.fillStyle = "rgba(15,27,45,.72)"; cbRR(ctx, lx, ly - 10, tw + 28, 20, 10); ctx.fill(); ctx.restore(); cbBall(ctx, lx + 11, ly, 6, it[0]); cbText(ctx, it[1], lx + 21, ly, {align:"left", size:ph ? 10 : 11, color:"#fff", w:800}); lx += tw + 34; });
      if (ni && !ph) cbTag(ctx, "clic sur un atome de Ni : soufre", W - 8, ly, {align:"right", size:10.5, bg:"rgba(15,27,45,.72)", color:"#e3ecf7"});

      /* ---------- profil d'énergie ---------- */
      var y0 = gH; ctx.fillStyle = "#f7f9fc"; ctx.fillRect(0, y0, W, H - y0);
      var L = ph ? 40 : 50, Rm = 12, Tp = y0 + 30, Bp = H - 14, emin = -170, emax = 205;
      function EX(x){ return L + x * (W - L - Rm); } function EY(e){ return Bp - (e - emin) / (emax - emin) * (Bp - Tp); }
      cbText(ctx, "Énergie (kJ/mol)", L - 2, y0 + 13, {align:"left", size:ph ? 10 : 11, color:"#2c3a4e", w:800});
      ctx.strokeStyle = "#c9d2de"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Tp - 4); ctx.lineTo(L, Bp); ctx.stroke();
      [-100, 0, 100, 200].forEach(function(e){ var yy = EY(e); ctx.strokeStyle = "#eef1f5"; ctx.beginPath(); ctx.moveTo(L + 1, yy); ctx.lineTo(W - Rm, yy); ctx.stroke(); if (e <= emax) cbText(ctx, cbFmt(e, 0), L - 5, yy, {align:"right", size:10, color:"#6b7889", w:600}); });
      function curve(pts, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath(); for (var i = 0; i <= 160; i++){ var x = i / 160 * 0.96, yy = EY(catCurve(pts, x)); i ? ctx.lineTo(EX(x), yy) : ctx.moveTo(EX(x), yy); } ctx.stroke(); ctx.restore(); }
      curve(CAT_PROF.sans, ni ? "#c3cad4" : "#d2452f", ni ? 1.8 : 3.2, ni ? [5, 4] : null);
      curve(CAT_PROF.ni, ni ? "#1f9a5a" : "#b9d9c6", ni ? 3.2 : 1.8, ni ? null : [5, 4]);
      /* cotes Ea et ΔH */
      var xs = EX(0.5), yTop = EY(180), yR = EY(0);
      ctx.strokeStyle = "#d2452f"; ctx.lineWidth = 1.2; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(EX(0.02), yR); ctx.lineTo(xs + 16, yR); ctx.stroke(); ctx.setLineDash([]);
      cbArrow(ctx, xs + 14, yR, xs + 14, yTop + 1, "#d2452f", 1.6, 7);
      cbTag(ctx, "sans : Ea ≈ " + CAT_EA_SANS + " kJ/mol", xs + 22, (yR + yTop) / 2, {align:"left", size:ph ? 9.5 : 10.5, bg:"rgba(255,255,255,.95)", color:"#a3341f", stroke:"#f1c9c1"});
      var xt = EX(0.29), yw = EY(-30), yt = EY(10);
      cbArrow(ctx, xt - 12, yw, xt - 12, yt + 1, "#1f9a5a", 1.6, 6);
      cbTag(ctx, "Ni : Ea ≈ " + CAT_EA_NI, xt - 18, EY(-78), {align:"right", size:ph ? 9.5 : 10.5, bg:"rgba(255,255,255,.95)", color:"#15623a", stroke:"#bfe3cc"});
      var xp = EX(0.93);
      cbArrow(ctx, xp, yR, xp, EY(CAT_DH), "#4b5a70", 1.6, 7);
      cbTag(ctx, "ΔH = " + cbFmt(CAT_DH, 0), xp - 6, EY(-60), {align:"right", size:ph ? 9.5 : 10.5, bg:"rgba(255,255,255,.95)", color:"#2c3a4e"});
      cbText(ctx, "éthane", EX(0.96), EY(-136) + 11, {align:"right", size:ph ? 9.5 : 10, color:"#4b5a70", w:700});
      /* la bille */
      var bx = Math.min(0.96, st.ballX), by = catCurve(ni ? CAT_PROF.ni : CAT_PROF.sans, bx);
      if (st.ballX <= 1.0) cbBall(ctx, EX(bx), EY(by) - 7, 7, ni ? "#1f9a5a" : "#d2452f");

      /* ---------- afficheurs ---------- */
      var RT = CAT_R * T / 1000, Ea = ni ? CAT_EA_NI : CAT_EA_SANS, np = nPoison(), th = np / NS;
      ro.set(0, (ni ? "≈ " : "≈ ") + Ea + " kJ/mol");
      ro.set(1, cbSci(Math.exp(-Ea / RT), 1));
      ro.set(2, cbSci(Math.exp((CAT_EA_SANS - CAT_EA_NI) / RT), 1));
      ro.set(3, ni ? (NS - np) + " sur " + NS : "aucun");
      ro.set(4, ni ? cbFmt((1 - th) * 100, 0) + " %" : "≈ 0 %");
      if (ni) nt.set("À " + T + " K, RT = " + cbFmt(RT, 3) + " kJ/mol : e^(−40/RT) = " + cbSci(Math.exp(-CAT_EA_NI / RT), 1) + " contre e^(−180/RT) = " + cbSci(Math.exp(-CAT_EA_SANS / RT), 1) + " sans catalyseur, soit un gain de " + cbSci(Math.exp((CAT_EA_SANS - CAT_EA_NI) / RT), 1) + ". " +
        (np ? np + " site" + (np > 1 ? "s" : "") + " sur " + NS + " couvert" + (np > 1 ? "s" : "") + " de soufre : θ = " + cbFmt(th, 2) + ", la vitesse tombe à " + cbFmt((1 - th) * 100, 0) + " %." : "Tous les sites sont actifs : clique sur des atomes de nickel pour les empoisonner.") +
        " <i>Ea : ordres de grandeur ; même ΔH = −136 kJ/mol avec ou sans catalyseur.</i>", "ok");
      else nt.set("Sans catalyseur, un choc H₂ + C₂H₄ doit apporter ≈ 180 kJ/mol : à " + T + " K, seule une fraction " + cbSci(Math.exp(-CAT_EA_SANS / RT), 1) + " des chocs y parvient. À l'échelle de la simulation, aucune réaction ne se produit : les molécules rebondissent sur la paroi inerte.", "warn");
    });
  }
});

/* =====================================================================
   3. Le proton qui saute : deux couples acide-base en 3D (L12)
   ===================================================================== */
function tpAdd(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
function tpMul(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
function tpNrm(a){ var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
function tpCross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
/* 4 directions tétraédriques dont la première est d0 */
function tpTetra(d0, tw){
  d0 = tpNrm(d0);
  var e1 = tpCross(d0, [0, 0, 1]); if (Math.hypot(e1[0], e1[1], e1[2]) < 0.1) e1 = tpCross(d0, [0, 1, 0]); e1 = tpNrm(e1);
  var e2 = tpCross(d0, e1), out = [d0];
  for (var i = 0; i < 3; i++){ var f = (tw || 0) + i * 2 * PI / 3; out.push(tpAdd(tpMul(d0, -1 / 3), tpMul(tpAdd(tpMul(e1, Math.cos(f)), tpMul(e2, Math.sin(f))), Math.sqrt(8) / 3))); }
  return out;
}
var TP_COL = {H:"#eef2f6", O:"#d6392f", N:"#3b5fd6", C:"#4a5568", Cl:"#2fa84f", P:"#e08a2b"};
var TP_RAD = {H:0.27, O:0.42, N:0.42, C:0.42, Cl:0.6, P:0.55};
var TP_XH = {O:0.97, N:1.01, Cl:1.27};
/* une famille = la forme la moins protonée + des sites où un H⁺ peut se fixer (d0 = vers le partenaire) */
function tpFamily(f, side){
  var sx = side < 0 ? 1 : -1, A = [], B = [], sites = [];
  function at(el, p){ A.push({el:el, p:p}); return A.length - 1; }
  function bond(i, j){ B.push([i, j]); }
  if (f === "Cl"){
    var c = at("Cl", [0, 0, 0]), td = tpTetra([sx, 0, 0], 0.3);
    sites.push({host:c, dir:td[0]});
    return {A:A, B:B, sites:sites, q0:-1, names:["Cl⁻", "HCl"], pKa:[-7], fort:true, xlp:[[c, td[1]], [c, td[2]], [c, td[3]]]};
  }
  if (f === "N"){
    var n = at("N", [0, 0, 0]), tn = tpTetra([sx, 0, 0], 0.5);
    for (var i = 1; i < 4; i++){ var h = at("H", tpMul(tn[i], 1.01)); bond(n, h); }
    sites.push({host:n, dir:tn[0]});
    return {A:A, B:B, sites:sites, q0:0, names:["NH₃", "NH₄⁺"], pKa:[9.25]};
  }
  if (f === "W"){
    var o = at("O", [0, 0, 0]), tw = tpTetra([sx, 0, 0], 0.9);
    for (var j = 2; j < 4; j++){ var hh = at("H", tpMul(tw[j], 0.97)); bond(o, hh); }
    sites.push({host:o, dir:tw[0]});
    return {A:A, B:B, sites:sites, q0:0, names:["H₂O", "H₃O⁺"], pKa:[0], xlp:[[o, tw[1]]]};
  }
  if (f === "Ac"){
    /* O–H vers le partenaire ; C=O, CH₃ dans le plan */
    var O2 = at("O", [0, 0, 0]), u = [-sx * 0.334, 0.943, 0], C2p = tpMul(u, 1.36), C2 = at("C", C2p);
    var back = tpMul(u, -1);
    function rz(v, a){ return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a), 0]; }
    var u1 = rz(back, sx * 2 * PI / 3), u2 = rz(back, -sx * 2 * PI / 3);
    var O1 = at("O", tpAdd(C2p, tpMul(u1, 1.21))), C1p = tpAdd(C2p, tpMul(u2, 1.52)), C1 = at("C", C1p);
    bond(O2, C2); bond(C2, O1); bond(C2, C1);
    var tm = tpTetra(tpMul(u2, -1), 0.4);
    for (var m = 1; m < 4; m++){ var hm = at("H", tpAdd(C1p, tpMul(tm[m], 1.09))); bond(C1, hm); }
    sites.push({host:O2, dir:tpNrm([sx, 0.08, 0.05])});
    var r = {A:A, B:B, sites:sites, q0:-1, names:["CH₃COO⁻", "CH₃COOH"], pKa:[4.76], dbl:[[C2, O1]]};
    return r;
  }
  if (f === "P"){
    var P = at("P", [0, 0, 0]), tp = tpTetra([-sx, -0.25, 0.1], 0.2), Os = [];
    for (var q = 0; q < 4; q++){ Os.push(at("O", tpMul(tp[q], 1.54))); bond(P, Os[q]); }
    /* O[0] : P=O, côté opposé ; O[1..3] portent les H (le 1er parti est le plus proche du partenaire) */
    var cand = [1, 2, 3].sort(function(a, b){ return sx * (A[Os[b]].p[0] - A[Os[a]].p[0]); });
    cand.forEach(function(qi){
      var d = tpNrm(A[Os[qi]].p), w = tpCross(d, [0, 0, 1]); if (Math.hypot(w[0], w[1], w[2]) < 0.2) w = tpCross(d, [0, 1, 0]); w = tpNrm(w);
      if (w[0] * sx < 0) w = tpMul(w, -1);
      var hd = tpNrm(tpAdd(tpMul(d, Math.cos(65 * PI / 180)), tpMul(w, Math.sin(65 * PI / 180))));
      sites.push({host:Os[qi], dir:hd});
    });
    /* ordre des départs : le dernier site rempli part en premier */
    sites.reverse();
    return {A:A, B:B, sites:sites, q0:-3, names:["PO₄³⁻", "HPO₄²⁻", "H₂PO₄⁻", "H₃PO₄"], pKa:[12.35, 7.2, 2.15], dbl:[[P, Os[0]]], poly:true};
  }
}
var TP_ACIDS = {HCl:"Cl", CH3COOH:"Ac", NH4:"N", H3PO4:"P"};
var TP_BASES = {H2O:"W", NH3:"N"};
function tpCharge(q){ return q === 0 ? "" : q === 1 ? "⁺" : q === -1 ? "⁻" : cbSup(Math.abs(q)) + (q > 0 ? "⁺" : "⁻"); }
/* K = 10^(pKa du couple qui capte − pKa du couple qui cède) */
function tpK(pA, pB){ return Math.pow(10, pB - pA); }

SFA.sim({
  id:"ch-transfert-proton", ch:"L12", tag:"Acides et bases",
  titre:"Le proton qui saute : deux couples acide-base en 3D",
  resume:"Un acide et une base en 3D, dans l'eau. Attrape le proton de l'acide et dépose-le sur le doublet libre de la base : chaque molécule devient sa forme conjuguée et les deux couples s'éclairent. Avec H₃PO₄, les trois protons partent un par un et chaque pKa s'affiche.",
  but:"Attrape le proton entouré de jaune (sur l'acide, à gauche) et dépose-le sur le doublet libre de la base (le lobe bleu, à droite). Regarde les noms changer : l'acide devient sa base conjuguée, la base devient son acide conjugué. Tu peux aussi ramener le proton : c'est la réaction inverse. Choisis H₃PO₄ pour enlever les protons un par un. Glisse ailleurs sur l'image pour tourner les molécules. L'échelle de pKa donne K.",
  aRetenir:"Selon Brønsted, un acide cède un proton H⁺ et une base le capte grâce à un doublet libre. Une réaction acido-basique est un transfert de proton entre deux couples : acide₁ + base₂ ⇄ base₁ + acide₂. Chaque acide a sa base conjuguée (HA/A⁻), qui diffère d'un seul H⁺. La constante vaut K = Ka₁/Ka₂ = 10^(pKa₂ − pKa₁) : le proton passe facilement de l'acide le plus fort (pKa le plus petit) à la base la plus forte. Un polyacide comme H₃PO₄ cède ses protons un par un, avec un pKa par étape (2,15 ; 7,20 ; 12,35) : chaque proton part plus difficilement que le précédent.",
  piege:"Le « H⁺ » n'existe pas seul dans l'eau : il est toujours porté par une molécule (H₃O⁺ dans l'eau). Le proton part sans ses électrons : la liaison O–H (ou Cl–H) laisse son doublet sur l'acide, qui devient plus négatif d'une unité. La base conjuguée d'un acide fort (Cl⁻) n'a pratiquement aucune force basique. Et H₂PO₄⁻ est à la fois la base conjuguée de H₃PO₄ et l'acide du couple suivant : c'est un ampholyte.",
  build:function(k, S){
    var c = cbCanvas(k, 0.9, 1.3);
    var st = {t:0, a:0.35, b:0.18, auto:true, ph:"idle", u:0, hold:0, drag:null, bx:0, swap:0, given:[], reverse:false};
    var aS = k.seg("Acide (il cède H⁺)", [["HCl", "HCl"], ["CH3COOH", "CH₃COOH"], ["NH4", "NH₄⁺"], ["H3PO4", "H₃PO₄"]], "CH3COOH", function(){ resetAll(); });
    var bS = k.seg("Base (elle capte H⁺)", [["H2O", "H₂O"], ["NH3", "NH₃"]], "H2O", function(){ resetAll(); });
    var auT = k.toggle("Transfert automatique", true, function(v){ st.auto = v; st.ph = "idle"; st.hold = 0; });
    k.button("Remettre les protons", function(){ resetAll(); });
    var ro = k.readouts(["Couple 1 : l'acide qui cède H⁺", "Couple 2 : la base qui capte H⁺", "K = 10^(pKa₂ − pKa₁)", "La réaction"]);
    var nt = k.note("", "ok");
    var AC, BA, nA, nB;
    function resetAll(){
      AC = tpFamily(TP_ACIDS[aS.value], -1); BA = tpFamily(TP_BASES[bS.value], 1);
      [AC, BA].forEach(function(F){ var m = [0, 0, 0]; F.A.forEach(function(a){ m = tpAdd(m, a.p); }); F.cen = tpMul(m, 1 / F.A.length); });
      nA = AC.sites.length; nB = 0; st.ph = "idle"; st.u = 0; st.hold = 0; st.swap = 0; st.given = []; st.drag = null; st.fail = false; st.failed = false;
    }
    resetAll();
    /* pKa du couple dont l'acide a n protons sur les sites */
    function pKaA(n){ return AC.pKa[n - 1]; }
    function nameA(n){ return AC.names[n]; }
    function chg(F, n){ return F.q0 + n; }

    /* ---------- géométrie à l'écran ---------- */
    var view = {};
    function layout(W, H, ph){
      var sceneW = ph ? W : W * 0.76, sceneH = ph ? H - 108 : H;
      var sc = Math.min(sceneW / (ph ? 7.8 : 6.7), sceneH / 4.4);
      view = {W:W, H:H, ph:ph, sc:sc, cA:[sceneW * 0.26, sceneH * 0.47], cB:[sceneW * 0.76, sceneH * 0.47], sceneW:sceneW, sceneH:sceneH};
    }
    function proj(F, p, which){
      var cen = which === "A" ? view.cA : view.cB, off = which === "B" ? st.bx * view.sc : 0;
      var q = cbRot([p[0] - F.cen[0], p[1] - F.cen[1], p[2] - F.cen[2]], st.a * (which === "A" ? 1 : -1), st.b), s = 1 / (1 - q[2] * 0.06);
      return {x:cen[0] + off + q[0] * view.sc * s, y:cen[1] - q[1] * view.sc * s, z:q[2], s:s};
    }
    function siteH(F, i){ var s = F.sites[i], h = F.A[s.host]; return tpAdd(h.p, tpMul(s.dir, TP_XH[h.el])); }
    /* position écran du proton mobile : site de l'acide (index nA−1) ou de la base (index 0) */
    function pA(){ return proj(AC, siteH(AC, nA - 1), "A"); }
    function pB(){ return proj(BA, siteH(BA, 0), "B"); }
    function lone(F, i, which){ var s = F.sites[i], h = F.A[s.host]; return proj(F, tpAdd(h.p, tpMul(s.dir, 0.8)), which); }

    function forward(){ if (nA > 0 && nB === 0 && st.swap === 0){ st.ph = "fwd"; st.u = 0; } }
    function backward(){ if (nB === 1 && nA < AC.sites.length && !AC.poly){ st.ph = "back"; st.u = 0; } }
    function doneFwd(){
      nA--; nB = 1; st.ph = "idle"; st.hold = 0;
      st.flash = 1.6;
      if (AC.poly){ st.given.push(AC.sites.length - nA); st.swap = 0.001; }
    }
    function doneBack(){ nA++; nB = 0; st.ph = "idle"; st.hold = 0; st.flash = 1.6; }

    /* ---------- souris ---------- */
    c.pointer(function(type, p){
      if (type === "down"){
        var hit = null;
        if (st.ph === "idle" && nA > 0 && nB === 0 && st.swap === 0){ var q = pA(); if (Math.hypot(q.x - p.x, q.y - p.y) < Math.max(18, view.sc * 0.55)) hit = "A"; }
        if (!hit && st.ph === "idle" && nB === 1 && !AC.poly){ var q2 = pB(); if (Math.hypot(q2.x - p.x, q2.y - p.y) < Math.max(18, view.sc * 0.55)) hit = "B"; }
        if (hit){ st.drag = {from:hit, x:p.x, y:p.y}; st.auto = false; auT.set(false); st.ph = "drag"; return; }
        st.drag = {view:true}; st.lx = p.x; st.ly = p.y; st.user = true;
      }
      if (type === "drag" && st.drag){
        if (st.drag.view){ st.a = cbClamp(st.a + (p.x - st.lx) * 0.012, -1.3, 1.3); st.b = cbClamp(st.b + (p.y - st.ly) * 0.012, -1.1, 1.1); st.lx = p.x; st.ly = p.y; }
        else { st.drag.x = p.x; st.drag.y = p.y; }
      }
      if (type === "up" && st.drag){
        if (!st.drag.view){
          var to = st.drag.from === "A" ? lone(BA, 0, "B") : lone(AC, nA, "A");
          var ok = Math.hypot(to.x - p.x, to.y - p.y) < Math.max(34, view.sc * 1.1);
          if (ok){ if (st.drag.from === "A") doneFwd(); else doneBack(); }
          else { st.ph = "ret"; st.u = 0; st.ret = {x:p.x, y:p.y, from:st.drag.from}; }
        }
        st.drag = null;
      }
      if (type === "move"){
        var on = false;
        if (nA > 0 && nB === 0){ var q3 = pA(); on = Math.hypot(q3.x - p.x, q3.y - p.y) < Math.max(18, view.sc * 0.55); }
        if (!on && nB === 1 && !AC.poly){ var q4 = pB(); on = Math.hypot(q4.x - p.x, q4.y - p.y) < Math.max(18, view.sc * 0.55); }
        c.cv.style.cursor = on ? "pointer" : "grab";
      }
    });
    c.cv.style.cursor = "grab";

    var lp = k.loop(function(dt){
      st.t += dt;
      if (!st.drag && !st.user) st.a = 0.35 + 0.4 * Math.sin(st.t * 0.35);
      if (st.flash) st.flash = Math.max(0, st.flash - dt);
      if (st.ph === "fwd" || st.ph === "back"){ st.u += dt / 0.9; if (st.u >= 1){
        /* K < 10⁻³ : le transfert ne dure pas, le proton revient sur l'acide */
        if (st.ph === "fwd" && st.fail){ var qf = pB(); st.fail = false; st.failed = true; st.ph = "ret"; st.u = 0; st.ret = {x:qf.x, y:qf.y, from:"A", slow:true}; }
        else if (st.ph === "fwd") doneFwd(); else doneBack(); } }
      if (st.ph === "ret"){ st.u += dt / (st.ret && st.ret.slow ? 0.9 : 0.35); if (st.u >= 1) st.ph = "idle"; }
      /* échange de la base (polyacide) : l'acide formé s'en va, une base neuve arrive */
      if (st.swap > 0){
        st.swap += dt / 1.8;
        if (st.swap < 0.5) st.bx = cbSmooth(st.swap / 0.5) * 7;
        else { if (nB === 1){ nB = 0; } st.bx = 7 * (1 - cbSmooth((st.swap - 0.5) / 0.5)); }
        if (st.swap >= 1){ st.swap = 0; st.bx = 0; }
      }
      if (st.auto && st.ph === "idle" && st.swap === 0){
        st.hold += dt;
        if (st.hold > 2.6){
          st.hold = 0;
          if (AC.poly && st.failed) resetAll();
          else if (nA > 0 && nB === 0){ st.fail = tpK(pKaA(nA), BA.pKa[0]) < 1e-3; forward(); }
          else if (nB === 1 && !AC.poly) backward();
          else if (AC.poly && nA === 0){ resetAll(); }
        }
      }
      k.redraw();
    });
    lp.play();

    /* ---------- dessin d'une molécule (sans le proton mobile) ---------- */
    function drawMol(ctx, F, n, which, skipSite, alpha, ring){
      var P = F.A.map(function(a){ return proj(F, a.p, which); }), sc = view.sc, items = [];
      F.B.forEach(function(b){ items.push({z:(P[b[0]].z + P[b[1]].z) / 2 - 0.01, bond:b}); });
      F.A.forEach(function(a, i){ items.push({z:P[i].z, atom:i}); });
      /* H sur les sites remplis (sauf le proton mobile) */
      var Hs = [];
      for (var i = 0; i < n; i++){ if (i === skipSite) continue; var hp = proj(F, siteH(F, i), which); Hs.push({p:hp, host:F.sites[i].host}); items.push({z:hp.z, hs:Hs.length - 1}); items.push({z:(hp.z + P[F.sites[i].host].z) / 2 - 0.01, hb:Hs.length - 1}); }
      /* doublets libres des sites vides */
      var lps = [];
      for (var j = n; j < F.sites.length; j++){ if (j === skipSite) continue; var lq = proj(F, tpAdd(F.A[F.sites[j].host].p, tpMul(F.sites[j].dir, 0.8)), which); lps.push(lq); items.push({z:lq.z, lp:lps.length - 1}); }
      (F.xlp || []).forEach(function(x){ if (n > 0 && F === AC && false) return; var lq = proj(F, tpAdd(F.A[x[0]].p, tpMul(x[1], F.A[x[0]].el === "Cl" ? 0.95 : 0.8)), which); lps.push(lq); items.push({z:lq.z, lp:lps.length - 1}); });
      items.sort(function(u, v){ return u.z - v.z; });
      ctx.save(); ctx.globalAlpha = alpha;
      if (ring){ var cx0 = which === "A" ? view.cA[0] : view.cB[0] + st.bx * sc, cy0 = view.cA[1]; var gr = ctx.createRadialGradient(cx0, cy0, sc * 0.5, cx0, cy0, sc * 2.6); gr.addColorStop(0, cbRgba(ring, 0.22)); gr.addColorStop(1, cbRgba(ring, 0)); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx0, cy0, sc * 2.6, 0, 7); ctx.fill(); }
      items.forEach(function(it){
        if (it.bond || it.hb != null){
          var p1, p2, dbl = false;
          if (it.bond){ p1 = P[it.bond[0]]; p2 = P[it.bond[1]]; (F.dbl || []).forEach(function(d){ if ((d[0] === it.bond[0] && d[1] === it.bond[1]) || (d[1] === it.bond[0] && d[0] === it.bond[1])) dbl = true; }); }
          else { p1 = P[Hs[it.hb].host]; p2 = Hs[it.hb].p; }
          ctx.lineCap = "round";
          if (dbl){ var dx = p2.x - p1.x, dy = p2.y - p1.y, L = Math.hypot(dx, dy) || 1, ox = -dy / L * sc * 0.09, oy = dx / L * sc * 0.09; [1, -1].forEach(function(sg){ ctx.strokeStyle = "#8d98a8"; ctx.lineWidth = sc * 0.1; ctx.beginPath(); ctx.moveTo(p1.x + ox * sg, p1.y + oy * sg); ctx.lineTo(p2.x + ox * sg, p2.y + oy * sg); ctx.stroke(); }); }
          else { ctx.strokeStyle = "#8d98a8"; ctx.lineWidth = sc * 0.16; ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = sc * 0.05; ctx.beginPath(); ctx.moveTo(p1.x, p1.y - sc * 0.03); ctx.lineTo(p2.x, p2.y - sc * 0.03); ctx.stroke(); }
        } else if (it.atom != null){ var a = F.A[it.atom], q = P[it.atom]; cbBall(ctx, q.x, q.y, TP_RAD[a.el] * sc * q.s, TP_COL[a.el]); }
        else if (it.hs != null){ var h = Hs[it.hs].p; cbBall(ctx, h.x, h.y, TP_RAD.H * sc * h.s, TP_COL.H); }
        else if (it.lp != null){ var l = lps[it.lp]; var g = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, sc * 0.4); g.addColorStop(0, "rgba(90,170,255,.85)"); g.addColorStop(0.6, "rgba(90,170,255,.35)"); g.addColorStop(1, "rgba(90,170,255,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(l.x, l.y, sc * 0.4, 0, 7); ctx.fill(); ctx.fillStyle = "#1d3f7a"; ctx.beginPath(); ctx.arc(l.x - sc * 0.07, l.y, sc * 0.045, 0, 7); ctx.arc(l.x + sc * 0.07, l.y, sc * 0.045, 0, 7); ctx.fill(); }
      });
      ctx.restore();
      return P;
    }
    function drawProton(ctx, x, y, s, hostP, glow){
      var sc = view.sc;
      if (hostP){ ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(255,210,77,.8)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hostP.x, hostP.y); ctx.lineTo(x, y); ctx.stroke(); ctx.restore(); }
      if (glow){ var g = ctx.createRadialGradient(x, y, 0, x, y, sc * 0.75); g.addColorStop(0, "rgba(255,210,77,.6)"); g.addColorStop(1, "rgba(255,210,77,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, sc * 0.75, 0, 7); ctx.fill(); }
      cbBall(ctx, x, y, TP_RAD.H * sc * (s || 1), TP_COL.H);
      ctx.save(); ctx.strokeStyle = "#ffd24d"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(x, y, TP_RAD.H * sc * (s || 1) + 3, 0, 7); ctx.stroke(); ctx.restore();
    }

    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480;
      layout(W, H, ph);
      var sc = view.sc;
      ctx.clearRect(0, 0, W, H);
      /* ---------- décor : l'intérieur d'un bécher d'eau ---------- */
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#d9eefb"); bg.addColorStop(0.18, "#a9d3ef"); bg.addColorStop(1, "#5d97c6");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 2;
      ctx.beginPath(); for (var x = 0; x <= W; x += 8){ var yy = H * 0.06 + Math.sin(x * 0.03 + st.t * 1.4) * 3; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); ctx.restore();
      /* molécules d'eau du solvant, floues, qui dérivent */
      for (var w = 0; w < 14; w++){
        var wx = ((cbHash(w, 1) * W + st.t * (6 + 10 * cbHash(w, 2))) % (W + 40)) - 20, wy = H * 0.12 + cbHash(w, 3) * H * 0.82, r = sc * (0.08 + 0.05 * cbHash(w, 4));
        cbBall(ctx, wx, wy, r * 1.5, "#d6392f", 0.2); cbBall(ctx, wx - r * 1.4, wy + r * 0.9, r, "#ffffff", 0.25); cbBall(ctx, wx + r * 1.4, wy + r * 0.9, r, "#ffffff", 0.25);
      }
      /* reflet du verre */
      ctx.save(); ctx.globalAlpha = 0.25; var gl = ctx.createLinearGradient(W * 0.02, 0, W * 0.08, 0); gl.addColorStop(0, "rgba(255,255,255,0)"); gl.addColorStop(0.5, "#fff"); gl.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = gl; ctx.fillRect(W * 0.02, 0, W * 0.06, H); ctx.restore();

      var colA = "#ef7d2a", colB = "#2f7fd8";
      var nTot = AC.sites.length, mobileA = (st.ph === "fwd" || (st.ph === "drag" && st.drag && st.drag.from === "A") || (st.ph === "ret" && st.ret && st.ret.from === "A"));
      var mobileB = (st.ph === "back" || (st.ph === "drag" && st.drag && st.drag.from === "B") || (st.ph === "ret" && st.ret && st.ret.from === "B"));
      /* l'acide (à gauche) et la base (à droite) */
      var PA = drawMol(ctx, AC, nA, "A", mobileA ? nA - 1 : -1, 1, colA);
      var bAlpha = st.swap > 0 ? (st.swap < 0.5 ? 1 - cbSmooth(st.swap / 0.5) : cbSmooth((st.swap - 0.5) / 0.5)) : 1;
      var PB = drawMol(ctx, BA, nB, "B", mobileB ? 0 : -1, bAlpha, colB);
      /* doublet visé quand on tient le proton */
      if (st.ph === "drag" && st.drag && !st.drag.view){
        var tgt = st.drag.from === "A" ? lone(BA, 0, "B") : lone(AC, nA, "A");
        ctx.save(); ctx.strokeStyle = "rgba(47,127,216,.9)"; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(tgt.x, tgt.y, Math.max(20, sc * 0.6) + 3 * Math.sin(st.t * 6), 0, 7); ctx.stroke(); ctx.restore();
      }
      /* le proton mobile */
      if (st.ph === "drag" && st.drag && !st.drag.view){
        var host = st.drag.from === "A" ? PA[AC.sites[nA - 1].host] : PB[BA.sites[0].host];
        drawProton(ctx, st.drag.x, st.drag.y, 1.1, host, true);
      } else if (st.ph === "fwd" || st.ph === "back"){
        var p0 = st.ph === "fwd" ? pA() : pB(), p1 = st.ph === "fwd" ? lone(BA, 0, "B") : lone(AC, nA, "A"), u = cbSmooth(st.u);
        var mx = (p0.x + p1.x) / 2, my = Math.min(p0.y, p1.y) - sc * 1.4;
        var xx = (1 - u) * (1 - u) * p0.x + 2 * (1 - u) * u * mx + u * u * p1.x, yy2 = (1 - u) * (1 - u) * p0.y + 2 * (1 - u) * u * my + u * u * p1.y;
        drawProton(ctx, xx, yy2, 1.1, null, true);
      } else if (st.ph === "ret" && st.ret){
        var home = st.ret.from === "A" ? pA() : pB(), ur = cbSmooth(st.u);
        drawProton(ctx, st.ret.x + (home.x - st.ret.x) * ur, st.ret.y + (home.y - st.ret.y) * ur, 1.1, null, true);
      } else {
        /* proton prêt à partir : halo pulsé */
        var pr = null;
        if (nA > 0 && nB === 0 && st.swap === 0) pr = pA(); else if (nB === 1 && !AC.poly) pr = pB();
        if (pr){ ctx.save(); ctx.globalAlpha = 0.78 + 0.22 * Math.sin(st.t * 4); ctx.strokeStyle = "#ffd24d"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(pr.x, pr.y, TP_RAD.H * sc * pr.s + 5, 0, 7); ctx.stroke(); ctx.restore(); }
      }

      /* ---------- noms (couleur du couple) ---------- */
      var fs = ph ? 13 : 15, nyA = view.cA[1] + sc * 1.75;
      var nameNowA = nameA(nA) + "", nameNowB = BA.names[nB];
      var conjA = nA < nTot, conjB = nB === 1;
      var fl = st.flash ? Math.min(1, st.flash) : 0;
      cbTag(ctx, nameNowA, view.cA[0], nyA, {size:fs, bg:conjA ? "#fff3e8" : colA, color:conjA ? "#a34a0b" : "#fff", stroke:colA});
      var roleA = nA === nTot ? "acide" : (AC.poly && nA > 0 && nB === 0 && st.swap === 0) ? "ampholyte : acide du couple suivant" : "base conjuguée";
      cbText(ctx, roleA, view.cA[0], nyA + fs + 6, {size:ph ? 10 : 11, color:"#0f2a44", w:800, halo:"rgba(255,255,255,.7)"});
      if (bAlpha > 0.05){
        ctx.save(); ctx.globalAlpha = bAlpha;
        var xb = view.cB[0] + st.bx * sc;
        cbTag(ctx, nameNowB, xb, nyA, {size:fs, bg:conjB ? colB : "#eaf3fd", color:conjB ? "#fff" : "#1f5aa3", stroke:colB});
        cbText(ctx, conjB ? "acide conjugué" : "base", xb, nyA + fs + 6, {size:ph ? 10 : 11, color:"#0f2a44", w:800, halo:"rgba(255,255,255,.7)"});
        ctx.restore();
      }
      if (fl > 0){ ctx.save(); ctx.globalAlpha = fl * 0.5; ctx.strokeStyle = "#ffd24d"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(view.cA[0], view.cA[1], sc * (2.4 - fl * 0.5), 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(view.cB[0], view.cB[1], sc * (2.4 - fl * 0.5), 0, 7); ctx.stroke(); ctx.restore(); }

      /* ---------- équation colorée par couple ---------- */
      var acidNow = nA > 0 ? nA : 1;     /* couple en jeu : acide à acidNow protons */
      if (AC.poly && nB === 0 && nA < nTot && st.swap === 0) acidNow = nA;
      if (nA === 0 && AC.poly) acidNow = 1;
      if (!AC.poly) acidNow = 1;
      if (AC.poly && (nB === 1 || st.swap > 0)) acidNow = nA + 1;
      var a1 = AC.names[acidNow], b1 = AC.names[acidNow - 1], a2 = BA.names[1], b2 = BA.names[0];
      var parts = [[a1, colA], [" + ", "#0f1b2d"], [b2, colB], ["  ⇄  ", "#0f1b2d"], [b1, colA], [" + ", "#0f1b2d"], [a2, colB]];
      var efs = ph ? 12.5 : 14, tot = 0; parts.forEach(function(pp){ tot += cbTw(ctx, pp[0], efs, 800); });
      var ey = ph ? 20 : 22, ex = view.sceneW / 2 - tot / 2;
      ctx.save(); ctx.fillStyle = "rgba(255,255,255,.88)"; cbRR(ctx, ex - 10, ey - 13, tot + 20, 26, 13); ctx.fill(); ctx.restore();
      parts.forEach(function(pp){ cbText(ctx, pp[0], ex, ey, {size:efs, color:pp[1], w:800, align:"left"}); ex += cbTw(ctx, pp[0], efs, 800); });
      /* polyacide : pKa des protons déjà partis */
      if (AC.poly && !ph){
        var lx = 8, ly = H - 3 * 24 - 4;
        var labs = ["1er H⁺", "2e H⁺", "3e H⁺"];
        for (var g = 0; g < 3; g++){
          var done = st.given.indexOf(g + 1) >= 0, nxt = !done && g === nTot - nA;
          var txt = labs[g] + " : pKa" + ["₁", "₂", "₃"][g] + " = " + cbFmt(AC.pKa[2 - g], 2);
          cbTag(ctx, txt, lx, ly + g * (ph ? 22 : 24), {align:"left", size:ph ? 10 : 11, bg:done ? colA : nxt ? "rgba(255,255,255,.95)" : "rgba(255,255,255,.55)", color:done ? "#fff" : "#7a3a08", stroke:nxt ? colA : null});
        }
      }

      /* ---------- échelle de pKa ---------- */
      var pk1 = pKaA(acidNow), pk2 = BA.pKa[0], K = tpK(pk1, pk2);
      var lo = -8, hi = 15;
      if (!ph){
        var X0 = view.sceneW + 8, X1 = W - 8, top = 52, bot = H - 34, xa = X0 + (X1 - X0) * 0.42;
        ctx.save(); ctx.fillStyle = "rgba(255,255,255,.82)"; cbRR(ctx, X0, top - 30, X1 - X0, bot - top + 48, 12); ctx.fill(); ctx.restore();
        cbText(ctx, "pKa", xa, top - 16, {size:12, color:"#0f1b2d", w:800});
        var Yk = function(v){ return bot - (v - lo) / (hi - lo) * (bot - top); };
        var gr2 = ctx.createLinearGradient(0, top, 0, bot); gr2.addColorStop(0, "#2f7fd8"); gr2.addColorStop(1, "#ef7d2a");
        ctx.fillStyle = gr2; cbRR(ctx, xa - 4, top, 8, bot - top, 4); ctx.fill();
        [-5, 0, 5, 10, 14].forEach(function(v){ var yv = Yk(v); ctx.strokeStyle = "#0f1b2d"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xa - 7, yv); ctx.lineTo(xa - 4, yv); ctx.stroke(); cbText(ctx, cbFmt(v, 0), xa - 10, yv, {size:10, color:"#4b5a70", w:600, align:"right"}); });
        cbText(ctx, "acides plus forts ↓", (X0 + X1) / 2, bot + 11, {size:9.5, color:"#a34a0b", w:800});
        function mark(v, col, lab){ var yv = Yk(cbClamp(v, lo, hi)); cbBall(ctx, xa, yv, 7, col); cbTag(ctx, lab, xa + 12, yv, {align:"left", size:10.5, bg:"#fff", color:col, stroke:col}); return yv; }
        if (AC.poly) AC.pKa.forEach(function(v){ var yv = Yk(v); ctx.fillStyle = "rgba(239,125,42,.6)"; ctx.beginPath(); ctx.arc(xa, yv, 4, 0, 7); ctx.fill(); });
        var y1 = mark(pk1, colA, AC.fort ? "≈ " + cbFmt(pk1, 0) : cbFmt(pk1, 2)), y2 = mark(pk2, colB, cbFmt(pk2, 2));
        if (Math.abs(y1 - y2) > 18) cbArrow(ctx, xa - 16, y1, xa - 16, y2 + (y2 > y1 ? -6 : 6), "#0f1b2d", 1.6, 7);
      } else {
        var Y0 = view.sceneH + 2, xL = 26, xR = W - 26, yb = Y0 + 54;
        ctx.save(); ctx.fillStyle = "rgba(255,255,255,.86)"; cbRR(ctx, 6, Y0, W - 12, H - Y0 - 6, 12); ctx.fill(); ctx.restore();
        var Xk = function(v){ return xL + (v - lo) / (hi - lo) * (xR - xL); };
        cbText(ctx, "échelle de pKa (acides plus forts à gauche)", W / 2, Y0 + 13, {size:10.5, color:"#0f1b2d", w:800});
        var gr3 = ctx.createLinearGradient(xL, 0, xR, 0); gr3.addColorStop(0, "#ef7d2a"); gr3.addColorStop(1, "#2f7fd8");
        ctx.fillStyle = gr3; cbRR(ctx, xL, yb - 4, xR - xL, 8, 4); ctx.fill();
        [-5, 0, 5, 10, 14].forEach(function(v){ cbText(ctx, cbFmt(v, 0), Xk(v), yb + 15, {size:10, color:"#4b5a70", w:600}); });
        if (AC.poly) AC.pKa.forEach(function(v){ var xv = Xk(v); ctx.fillStyle = "rgba(239,125,42,.55)"; ctx.beginPath(); ctx.arc(xv, yb, 4, 0, 7); ctx.fill(); });
        function markH(v, col, lab, up){ var xv = Xk(cbClamp(v, lo, hi)); cbBall(ctx, xv, yb, 7, col); cbTag(ctx, lab, xv, yb + (up ? -20 : 34), {size:10, bg:"#fff", color:col, stroke:col, clampW:W}); }
        var close = Math.abs(Xk(pk1) - Xk(pk2)) < 52;
        markH(pk1, colA, AC.fort ? "≈ " + cbFmt(pk1, 0) : cbFmt(pk1, 2), true); markH(pk2, colB, cbFmt(pk2, 2), !close);
      }
      /* ---------- afficheurs ---------- */
      ro.set(0, a1 + " / " + b1 + " · pKa " + (AC.fort ? "≈ " + cbFmt(pk1, 0) : cbFmt(pk1, 2)));
      ro.set(1, a2 + " / " + b2 + " · pKa " + cbFmt(pk2, 2));
      var Ktxt = AC.fort ? "≈ 10" + cbSup(cbFmt(pk2 - pk1, 0)) : (Math.abs(pk2 - pk1) < 1e-9 ? "1" : cbSci(K, 1));
      ro.set(2, Ktxt.replace("≈ ", "≈ "));
      var sens = K >= 1e3 ? "quasi totale (→)" : K > 1e-3 ? "équilibre (⇄)" : "très limitée (←)";
      ro.set(3, sens);
      var pk1t = AC.fort ? cbFmt(pk1, 0) : cbFmt(pk1, 2);
      var msg = a1 + " (pKa " + (AC.fort ? "≈ " : "") + pk1t + ") cède son proton à " + b2 + " (pKa du couple " + a2 + "/" + b2 + " : " + cbFmt(pk2, 2) + "). K = 10^(" + cbFmt(pk2, 2) + " − " + (pk1 < 0 ? "(" + pk1t + ")" : pk1t) + ") " + (AC.fort ? Ktxt : "= " + Ktxt) + " : ";
      msg += K >= 1e3 ? "le proton passe presque complètement à la base." : K > 1e-3 ? "les deux sens se font, aucune forme ne l'emporte nettement." : "le proton revient presque toujours sur " + b1 + " : à l'équilibre, " + a1 + " reste très majoritaire.";
      if (AC.poly && nA === 0) msg = "Les trois protons sont partis : PO₄³⁻ n'a plus de proton à céder. Les pKa augmentent (2,15 ; 7,20 ; 12,35) : il est de plus en plus difficile d'arracher un H⁺ à un ion de plus en plus négatif.";
      nt.set(msg, "ok");
    });
  }
});

/* =====================================================================
   Banc de pile en 3D (commun aux simulations 4 et 5)
   ===================================================================== */
var BENCH = {xL:-2.75, xR:2.75, R:1.45, h:3.6, liq:2.7, plateOff:0.55, top:4.75, wireY:6.05};
function cbHull(pts){
  pts = pts.slice().sort(function(a, b){ return a.x - b.x || a.y - b.y; });
  function cr(o, a, b){ return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); }
  var lo = [], up = [];
  pts.forEach(function(p){ while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); });
  for (var i = pts.length - 1; i >= 0; i--){ var p = pts[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  up.pop(); lo.pop(); return lo.concat(up);
}
function cbPoly(ctx, pts){ ctx.beginPath(); pts.forEach(function(p, i){ i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }); ctx.closePath(); }
function cbRing(P, cx, cz, R, y, n){ var o = []; for (var i = 0; i < (n || 44); i++){ var t = i / (n || 44) * 2 * PI; o.push(P([cx + R * Math.cos(t), y, cz + R * Math.sin(t)])); } return o; }
/* cylindre vertical (gradient gauche-droite) */
function cbCyl(ctx, P, cx, cz, R, y0, y1, col, alpha, topCol){
  var r0 = cbRing(P, cx, cz, R, y0), r1 = cbRing(P, cx, cz, R, y1), hull = cbHull(r0.concat(r1));
  var xs = hull.map(function(p){ return p.x; }), mn = Math.min.apply(null, xs), mx = Math.max.apply(null, xs);
  var g = ctx.createLinearGradient(mn, 0, mx, 0);
  g.addColorStop(0, cbRgba(col, alpha * 0.95)); g.addColorStop(0.35, cbRgba(col, alpha * 0.7)); g.addColorStop(0.75, cbRgba(col, alpha * 0.85)); g.addColorStop(1, cbRgba(col, alpha));
  ctx.fillStyle = g; cbPoly(ctx, hull); ctx.fill();
  if (topCol){ ctx.fillStyle = topCol; cbPoly(ctx, r1); ctx.fill(); }
  return {hull:hull, top:r1, bot:r0, mn:mn, mx:mx};
}
/* tube épais le long d'une polyligne 3D (pont salin, fil) */
function cbTube(ctx, pts, w, col, hi){
  ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.strokeStyle = cbShade(col, -0.35); ctx.lineWidth = w; ctx.beginPath(); pts.forEach(function(p, i){ i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = w * 0.72; ctx.stroke();
  if (hi !== false){ ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = Math.max(1, w * 0.18); ctx.beginPath(); pts.forEach(function(p, i){ i ? ctx.lineTo(p.x - w * 0.15, p.y - w * 0.18) : ctx.moveTo(p.x - w * 0.15, p.y - w * 0.18); }); ctx.stroke(); }
  ctx.restore();
}
/* points d'une polyligne 3D à coins arrondis */
function cbPath3(list, rr){
  var out = [list[0]];
  for (var i = 1; i < list.length - 1; i++){
    var a = list[i - 1], b = list[i], c = list[i + 1];
    var d1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], d2 = [c[0] - b[0], c[1] - b[1], c[2] - b[2]];
    var l1 = Math.hypot(d1[0], d1[1], d1[2]), l2 = Math.hypot(d2[0], d2[1], d2[2]), r = Math.min(rr, l1 / 2, l2 / 2);
    var p0 = [b[0] - d1[0] / l1 * r, b[1] - d1[1] / l1 * r, b[2] - d1[2] / l1 * r], p1 = [b[0] + d2[0] / l2 * r, b[1] + d2[1] / l2 * r, b[2] + d2[2] / l2 * r];
    for (var k = 0; k <= 8; k++){ var u = k / 8, q0 = [p0[0] + (b[0] - p0[0]) * u, p0[1] + (b[1] - p0[1]) * u, p0[2] + (b[2] - p0[2]) * u], q1 = [b[0] + (p1[0] - b[0]) * u, b[1] + (p1[1] - b[1]) * u, b[2] + (p1[2] - b[2]) * u]; out.push([q0[0] + (q1[0] - q0[0]) * u, q0[1] + (q1[1] - q0[1]) * u, q0[2] + (q1[2] - q0[2]) * u]); }
  }
  out.push(list[list.length - 1]); return out;
}
/* position à la fraction s le long d'une polyligne 3D */
function cbAlong(pts, s){
  var L = [0], i; for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
  var t = cbClamp(s, 0, 1) * L[L.length - 1];
  for (i = 1; i < pts.length; i++) if (t <= L[i]){ var u = (t - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u, pts[i - 1][2] + (pts[i][2] - pts[i - 1][2]) * u]; }
  return pts[pts.length - 1];
}
/* paillasse et mur du labo */
function cbLab(ctx, W, H, P){
  var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#e9eef4"); bg.addColorStop(0.55, "#d5dde7"); bg.addColorStop(1, "#c3ccd8");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  /* carrelage du mur */
  ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1;
  for (var y = 14; y < H; y += 26){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  for (var x = 0; x < W; x += 26){ ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  ctx.restore();
  /* plan de travail */
  var a = P([-7, 0, -2.6]), b = P([7, 0, -2.6]), c = P([7, 0, 2.6]), d = P([-7, 0, 2.6]), e = P([7, -0.5, 2.6]), f = P([-7, -0.5, 2.6]);
  var g = ctx.createLinearGradient(0, Math.min(a.y, b.y), 0, Math.max(c.y, d.y)); g.addColorStop(0, "#4b5563"); g.addColorStop(1, "#2f3742");
  ctx.fillStyle = g; cbPoly(ctx, [a, b, c, d]); ctx.fill();
  ctx.fillStyle = "#1f252d"; cbPoly(ctx, [d, c, e, f]); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(c.x, c.y); ctx.stroke();
}
/* bécher : arrière (avant le contenu) */
function cbBeakerBack(ctx, P, cx, R, h, liqH, liqCol, liqA, sc){
  cbShadow(ctx, P([cx + 0.3, 0, 0.3]).x, P([cx + 0.3, 0, 0.3]).y, R * sc * 1.15, R * sc * 0.35, 0.25);
  var glass = cbCyl(ctx, P, cx, 0, R, 0, h, "#dfe9f2", 0.35);
  var liq = cbCyl(ctx, P, cx, 0, R * 0.97, 0.05, liqH, liqCol, liqA, null);
  return {glass:glass, liq:liq};
}
/* bécher : avant (après le contenu) : teinte du liquide devant, surface, verre */
function cbBeakerFront(ctx, P, cx, R, h, liqH, liqCol, liqA){
  var r0 = cbRing(P, cx, 0, R * 0.97, 0.05), r1 = cbRing(P, cx, 0, R * 0.97, liqH);
  var hull = cbHull(r0.concat(r1));
  ctx.save(); ctx.fillStyle = cbRgba(liqCol, liqA * 0.45); cbPoly(ctx, hull); ctx.fill();
  ctx.fillStyle = cbRgba(liqCol, Math.min(1, liqA * 0.55 + 0.12)); cbPoly(ctx, r1); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.2; cbPoly(ctx, r1); ctx.stroke();
  var top = cbRing(P, cx, 0, R, h), bot = cbRing(P, cx, 0, R, 0), gh = cbHull(top.concat(bot));
  ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.6; cbPoly(ctx, gh); ctx.stroke();
  ctx.strokeStyle = "rgba(140,160,185,.9)"; ctx.lineWidth = 1.3; cbPoly(ctx, top); ctx.stroke();
  /* reflets verticaux */
  var xs = gh.map(function(p){ return p.x; }), mn = Math.min.apply(null, xs), mx = Math.max.apply(null, xs);
  var ys = gh.map(function(p){ return p.y; }), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
  ctx.globalAlpha = 0.5; ctx.fillStyle = "#fff"; ctx.fillRect(mn + (mx - mn) * 0.12, y0 + 10, Math.max(2, (mx - mn) * 0.05), (y1 - y0) * 0.7);
  ctx.globalAlpha = 0.25; ctx.fillRect(mn + (mx - mn) * 0.82, y0 + 16, Math.max(1.5, (mx - mn) * 0.025), (y1 - y0) * 0.6);
  ctx.restore();
  return {hull:gh};
}
/* électrode (plaque) en boîte 3D */
function cbPlate(ctx, P, x, col, a, b, yb, yt){
  cbBox(ctx, P, x - 0.07, x + 0.07, yb == null ? 0.45 : yb, yt == null ? BENCH.top : yt, -0.55, 0.55, col, a, b, {edge:"rgba(255,255,255,.3)"});
}
/* boîtier du voltmètre (affichage) et ampoule */
/* voltmètre posé entre les deux lames, sous le fil : il est branché EN DÉRIVATION sur les bornes de la pile
   (deux fils de mesure, rouge V et noir COM, vont chacun à une lame) ; renvoie ses deux bornes */
var CB_VM = {x:0.8, y0:4.9, y1:5.62, z:0.45};
function cbVoltmeter(ctx, P, a, b, txt, sc, ph, tL, tR, colL, colR, labL, labR){
  var m = CB_VM, ym = (m.y0 + m.y1) / 2, lw = Math.max(1.8, sc * 0.055);
  /* fils de mesure : de chaque borne du voltmètre vers la lame (pince sur la lame) */
  [[-1, tL, colL], [1, tR, colR]].forEach(function(q){
    var sx = q[0], t = q[1], bx = sx * (m.x - 0.05);
    var path = cbPath3([[bx, ym, m.z], [t[0] - sx * 0.32, ym, m.z], [t[0] - sx * 0.32, t[1] - 0.18, m.z * 0.6], [t[0] - sx * 0.06, t[1] - 0.18, 0.12]], 0.18);
    cbTube(ctx, path.map(P), lw, q[2], false);
    var pc = P([t[0] - sx * 0.06, t[1] - 0.18, 0.12]); ctx.save(); ctx.fillStyle = cbShade(q[2], -0.2); cbRR(ctx, pc.x - lw * 1.4, pc.y - lw * 0.9, lw * 2.8, lw * 1.8, lw * 0.5); ctx.fill(); ctx.restore();
  });
  cbBox(ctx, P, -m.x, m.x, m.y0, m.y1, m.z - 0.3, m.z + 0.3, "#f2c94c", a, b, {edge:"rgba(0,0,0,.25)"});
  var c = P([0, ym + 0.04, m.z + 0.31]), w = Math.max(58, sc * 1.1), hh = Math.max(17, sc * 0.4);
  ctx.save(); ctx.fillStyle = "#14231a"; cbRR(ctx, c.x - w / 2, c.y - hh / 2, w, hh, 4); ctx.fill();
  ctx.fillStyle = "#7dff9b"; ctx.font = "800 " + Math.round(hh * 0.62) + "px 'JetBrains Mono', ui-monospace, monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, c.x, c.y + 1); ctx.restore();
  if (labL){ var la = P([-m.x - 0.05, m.y1 + 0.2, m.z]), lr = P([m.x + 0.05, m.y1 + 0.2, m.z]);
    cbText(ctx, labL, la.x, la.y, {size:ph ? 8.5 : 9.5, color:"#3a2a00", w:800, halo:"rgba(255,255,255,.85)"}); cbText(ctx, labR, lr.x, lr.y, {size:ph ? 8.5 : 9.5, color:"#3a2a00", w:800, halo:"rgba(255,255,255,.85)"}); }
}
/* récepteur dans la boucle principale, au milieu du fil du haut : une lampe ou une résistance */
function cbLoad(ctx, P, a, b, sc, lamp, kind){
  var y = BENCH.wireY;
  if (kind === "R"){
    cbBox(ctx, P, -0.55, 0.55, y - 0.2, y + 0.2, -0.2, 0.2, "#d9c7a3", a, b, {edge:"rgba(0,0,0,.25)"});
    ["#7a4a1a", "#111", "#d2452f"].forEach(function(cl, i){ var x = -0.3 + i * 0.22; cbBox(ctx, P, x, x + 0.08, y - 0.205, y + 0.205, -0.205, 0.205, cl, a, b); });
    return;
  }
  cbBox(ctx, P, -0.3, 0.3, y - 0.22, y + 0.22, -0.22, 0.22, "#9aa3ad", a, b, {edge:"rgba(0,0,0,.25)"});
  var lb = P([0, y + 0.85, 0]), r = Math.max(9, sc * 0.3), so = P([0, y + 0.22, 0]);
  ctx.fillStyle = "#8a939d"; ctx.fillRect(lb.x - r * 0.45, lb.y + r * 0.7, r * 0.9, Math.max(2, so.y - lb.y - r * 0.7));
  if (lamp > 0.02){ var gl = ctx.createRadialGradient(lb.x, lb.y, 0, lb.x, lb.y, r * 4); gl.addColorStop(0, "rgba(255,230,120," + (0.75 * lamp) + ")"); gl.addColorStop(1, "rgba(255,230,120,0)"); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(lb.x, lb.y, r * 4, 0, 7); ctx.fill(); }
  var g = ctx.createRadialGradient(lb.x - r * 0.3, lb.y - r * 0.3, 1, lb.x, lb.y, r);
  g.addColorStop(0, lamp > 0.05 ? "#fffbe0" : "#ffffff"); g.addColorStop(1, lamp > 0.05 ? "rgba(255,214,90," + (0.6 + 0.4 * lamp) + ")" : "rgba(200,210,220,.7)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(lb.x, lb.y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(120,130,140,.8)"; ctx.lineWidth = 1; ctx.stroke();
}
/* signes « + » ou « − » d'un pôle */
function cbPole(ctx, x, y, s, plus, ph){
  ctx.save(); ctx.fillStyle = plus ? "#d2452f" : "#2f6fd6"; ctx.beginPath(); ctx.arc(x, y, ph ? 10 : 12, 0, 7); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.font = "800 " + (ph ? 15 : 17) + "px Mulish, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(plus ? "+" : "−", x, y + 1); ctx.restore();
}

/* =====================================================================
   4. La pile Daniell vue de près : électrons, ions et pont salin (c08)
   ===================================================================== */
var DAN_E0 = 1.10, DAN_F = 96485, DAN_DH = -218.7;   /* E° = 0,34 − (−0,76) V ; ΔrH° (Zn + Cu²⁺) en kJ/mol */
function danE(zn, cu){ return DAN_E0 - 0.0592 / 2 * Math.log10(zn / cu); }
/* boule d'ion avec sa charge écrite */
function danIon(ctx, x, y, r, col, lab, alpha){
  cbBall(ctx, x, y, r, col, alpha);
  if (lab && r > 6){ ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.fillStyle = "#fff"; ctx.font = "800 " + Math.round(Math.max(8, r * 0.85)) + "px Mulish, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(lab, x, y + 0.5); ctx.restore(); }
}
function danElec(ctx, x, y, r){
  var g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, "rgba(255,226,90,.75)"); g.addColorStop(1, "rgba(255,226,90,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, 7); ctx.fill();
  cbBall(ctx, x, y, r, "#f5c518");
}

SFA.sim({
  id:"ch-pile-daniell-zoom", ch:"c08", tag:"Piles",
  titre:"La pile Daniell vue de près : électrons, ions et pont salin",
  resume:"Une grande pile Daniell en 3D qui allume une lampe. Promène la loupe : des atomes de zinc partent en ions Zn²⁺, des ions Cu²⁺ se déposent en cuivre, les électrons filent dans le fil et les ions migrent dans le pont salin. Retire le pont : le courant s'arrête. Plonge le zinc directement dans le sulfate de cuivre : ça ne fait que chauffer.",
  but:"Laisse la loupe faire le tour (lame de zinc, fil, lame de cuivre, pont salin) ou attrape-la pour la promener ; glisse ailleurs pour tourner le montage. Retire le pont salin et regarde les charges s'accumuler dans les solutions et la lampe s'éteindre. Change les concentrations pour voir la force électromotrice suivre la loi de Nernst. Passe ensuite en « zinc dans CuSO₄ » : même réaction, mais sans circuit, donc sans courant.",
  aRetenir:"Dans la pile Daniell, le zinc s'oxyde (Zn → Zn²⁺ + 2 e⁻) : c'est l'anode, le pôle −. Les ions Cu²⁺ se réduisent sur le cuivre (Cu²⁺ + 2 e⁻ → Cu) : c'est la cathode, le pôle +. Les électrons circulent dans le fil du zinc vers le cuivre ; dans le pont salin, les cations (K⁺) vont vers la cathode et les anions (NO₃⁻) vers l'anode, ce qui garde chaque solution neutre. E° = 0,34 − (−0,76) = 1,10 V et, hors conditions standard, E = E° − (0,0592/2)·log([Zn²⁺]/[Cu²⁺]). L'énergie électrique maximale vaut −ΔG = 2·F·E ≈ 212 kJ par mole de zinc.",
  piege:"Les électrons ne traversent jamais la solution ni le pont : dans le pont, ce sont des ions qui bougent. Sans pont, le circuit est ouvert : le zinc qui s'oxyde rendrait sa solution positive, le cuivre rendrait la sienne négative, et la réaction s'arrête aussitôt (ici au ralenti pour qu'on le voie). Si on plonge le zinc dans CuSO₄, la même réaction a lieu, mais les électrons passent directement : toute l'énergie part en chaleur (ΔH ≈ −219 kJ/mol), aucun courant utilisable.",
  build:function(k, S){
    var c = cbCanvas(k, 0.95, 1.12);
    var st = {t:0, a:0.22, b:0.3, I:1, q:0, prog:0, lx:null, loupe:{x:0, y:0, auto:true, ti:0, idx:0, init:false}, drag:null, anchors:{}, ph:0};
    var mS = k.seg("Montage", [["pile", "Pile Daniell"], ["contact", "Zinc plongé dans CuSO₄"]], "pile", function(){ st.prog = 0; st.loupe.idx = 0; st.loupe.ti = 0; st.loupe.auto = true; lT.set(true); });
    var bT = k.toggle("Pont salin en place", true), bEl = k.ctrl.lastElementChild;
    var znS = k.slider("[Zn²⁺]", 0.05, 2, 0.05, 1, "mol/L"), znEl = k.ctrl.lastElementChild;
    var cuS = k.slider("[Cu²⁺]", 0.05, 2, 0.05, 1, "mol/L");
    var lT = k.toggle("Loupe automatique (fait le tour)", true, function(v){ st.loupe.auto = v; st.loupe.ti = 0; });
    k.button("Recommencer", function(){ st.prog = 0; st.q = 0; st.I = 1; });
    var ro = k.readouts(["Force électromotrice E", "Électrons", "Pont salin", "Énergie par mole de Zn"]);
    var nt = k.note("", "ok");
    var TOUR = {pile:["zn", "fil", "cu", "pont"], contact:["zc", "zc2"]};

    c.pointer(function(type, p){
      var L = st.loupe;
      if (type === "down"){
        if (Math.hypot(p.x - L.x, p.y - L.y) < L.r){ st.drag = {loupe:true, dx:p.x - L.x, dy:p.y - L.y}; L.auto = false; lT.set(false); return; }
        st.drag = {view:true}; st.lx = p.x; st.ly = p.y;
      }
      if (type === "drag" && st.drag){
        if (st.drag.loupe){ L.x = p.x - st.drag.dx; L.y = p.y - st.drag.dy; }
        else { st.a = cbClamp(st.a + (p.x - st.lx) * 0.009, -0.75, 0.75); st.b = cbClamp(st.b + (p.y - st.ly) * 0.006, 0.08, 0.7); st.lx = p.x; st.ly = p.y; st.user = true; }
      }
      if (type === "up") st.drag = null;
      if (type === "move") c.cv.style.cursor = Math.hypot(p.x - L.x, p.y - L.y) < (L.r || 0) ? "move" : "grab";
    });
    c.cv.style.cursor = "grab";

    var lp = k.loop(function(dt){
      st.t += dt;
      var pile = mS.value === "pile";
      /* courant : coupé (au ralenti) sans pont */
      var target = pile ? (bT.value ? 1 : 0) : 1;
      if (pile){ if (target > st.I) st.I = Math.min(1, st.I + dt * 1.5); else st.I *= Math.exp(-dt / 0.7); if (st.I < 0.004) st.I = 0; }
      else st.I = 1;
      if (pile){ if (!bT.value) st.q = Math.min(1, st.q + dt * st.I * 0.9 + dt * 0.02 * (st.q < 0.98 ? 1 : 0) * (st.I > 0 ? 1 : 0)); else st.q = Math.max(0, st.q - dt * 0.8); }
      st.ph += dt * st.I;
      if (!pile) st.prog = Math.min(1, st.prog + dt / 45);
      if (!st.drag && !st.user) st.a = 0.22 + 0.16 * Math.sin(st.t * 0.25);
      /* loupe automatique */
      var L = st.loupe, tour = TOUR[mS.value];
      if (L.auto && L.init){
        L.ti += dt; if (L.ti > 4.6){ L.ti = 0; L.idx = (L.idx + 1) % tour.length; }
        var A = st.anchors[tour[L.idx % tour.length]];
        if (A){ var f = 1 - Math.exp(-dt * 3); L.x += (A.lx - L.x) * f; L.y += (A.ly - L.y) * f; }
      }
      k.redraw();
    });
    lp.play();

    /* ---------- contenus de la loupe ---------- */
    function lattice(ctx, x0, x1, y0, y1, d, col, skip){
      for (var j = 0; y0 + j * d <= y1 + d; j++) for (var i = 0; x0 + i * d <= x1 + d * 0.5; i++){
        var x = x0 + i * d + (j % 2 ? d * 0.5 : 0), y = y0 + j * d * 0.87;
        if (skip && skip(i, j, x, y)) continue;
        cbBall(ctx, x, y, d * 0.47, col);
      }
    }
    function zoomZn(ctx, cx, cy, r, ph, I, q, contact, prog){
      var d = r * 0.2, xs = cx - r * 0.12;           /* surface du métal */
      ctx.fillStyle = contact ? "#cfe0f7" : "#eef4fa"; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      var gm = ctx.createLinearGradient(cx - r, 0, xs, 0); gm.addColorStop(0, "#5f6b79"); gm.addColorStop(1, "#8794a4");
      ctx.fillStyle = gm; ctx.fillRect(cx - r, cy - r, xs - cx + r + d * 0.4, 2 * r);
      var phi = (ph / 2.2) % 1, jy = cy - d * 0.2;
      lattice(ctx, cx - r - d * 0.2, xs, cy - r - d, cy + r + d, d, "#aab6c4", function(i, j, x, y){ return x > xs - d * 0.6 && Math.abs(y - jy) < d * 0.45 && phi > 0.02 && phi < 0.93; });
      /* ions déjà en solution, et sulfates */
      for (var n = 0; n < 4; n++){ var ox = xs + r * (0.35 + 0.15 * n) + Math.sin(ph * 0.7 + n) * d * 0.3, oy = cy + (n - 1.5) * r * 0.42 + Math.cos(ph + n) * d * 0.2; if (ox < cx + r) danIon(ctx, ox, oy, d * 0.4, "#9b8cf0", "2+"); }
      if (contact){
        for (var m = 0; m < 3; m++){ var ux = cx + r * (0.25 + 0.22 * m) + Math.sin(ph + m * 2) * d * 0.3, uy = cy + (m - 1) * r * 0.55 + d * 0.9; danIon(ctx, ux, uy, d * 0.42, "#3d7fe0", "2+"); }
        /* dépôt de cuivre sur la surface */
        var nd = Math.round(prog * 6);
        for (var k2 = 0; k2 < nd; k2++){ var yy = cy + (k2 % 2 ? 1 : -1) * (1 + Math.floor(k2 / 2)) * d * 0.95 + d * 0.5; cbBall(ctx, xs + d * 0.45, yy, d * 0.46, "#c8743c"); }
      }
      if (I > 0.01 || contact){
        var u = cbSmooth(phi / 0.6), ix = xs - d * 0.2 + u * r * 0.5, iy = jy + Math.sin(u * PI) * d * 0.5;
        if (phi > 0.02 && phi < 0.93) danIon(ctx, ix, iy, d * (0.47 - 0.07 * u), u > 0.3 ? "#9b8cf0" : "#aab6c4", u > 0.3 ? "2+" : "");
        if (contact){
          /* Cu²⁺ qui arrive et prend les 2 e⁻ directement */
          var v = cbSmooth(phi / 0.45), cxu = xs + r * 0.75 - v * (r * 0.75 - d * 0.5), cyu = jy + d * 1.05;
          danIon(ctx, cxu, cyu, d * 0.44, v >= 1 ? "#c8743c" : "#3d7fe0", v >= 1 ? "" : "2+");
          if (phi > 0.3 && phi < 0.5){ var w = (phi - 0.3) / 0.2; for (var e = 0; e < 2; e++) danElec(ctx, xs - d * 0.1 + w * d * 0.5, jy + d * (0.3 + 0.35 * e) + w * d * 0.4, d * 0.14); }
          /* chaleur */
          ctx.save(); ctx.strokeStyle = "rgba(236,110,40,.65)"; ctx.lineWidth = 2;
          for (var h = 0; h < 3; h++){ var hx = xs + r * (0.15 + 0.2 * h), hy = cy - r * 0.35 - ((ph * 18 + h * 9) % 22); ctx.beginPath(); for (var s = 0; s < 14; s++){ var yy2 = hy - s * 2; s ? ctx.lineTo(hx + Math.sin(s * 0.9 + ph * 3) * 3, yy2) : ctx.moveTo(hx, yy2); } ctx.stroke(); }
          ctx.restore();
        } else {
          /* les 2 e⁻ montent dans le métal vers le fil */
          if (phi > 0.05 && phi < 0.95){ var w2 = (phi - 0.05) / 0.9; for (var e2 = 0; e2 < 2; e2++) danElec(ctx, xs - d * (0.7 + 0.8 * w2) - e2 * d * 0.35, jy - w2 * r * 1.05 + e2 * d * 0.3, d * 0.15); }
        }
      }
      if (!contact && q > 0.05){
        var nq = Math.round(q * 9);
        for (var p2 = 0; p2 < nq; p2++){ var px = xs + r * (0.2 + 0.68 * cbHash(p2, 1)), py = cy - r * 0.7 + r * 1.4 * cbHash(p2, 2); cbText(ctx, "+", px, py, {size:r * 0.16, color:"#d2452f", w:800}); }
      }
    }
    function zoomCu(ctx, cx, cy, r, ph, I, q){
      var d = r * 0.2, xs = cx + r * 0.12;
      ctx.fillStyle = "#cfe0f7"; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      var gm = ctx.createLinearGradient(xs, 0, cx + r, 0); gm.addColorStop(0, "#b8743f"); gm.addColorStop(1, "#7d4521");
      ctx.fillStyle = gm; ctx.fillRect(xs - d * 0.4, cy - r, cx + r - xs + d * 0.4, 2 * r);
      var phi = (ph / 2.2) % 1, jy = cy - d * 0.2;
      lattice(ctx, xs + d * 0.25, cx + r + d, cy - r - d, cy + r + d, d, "#d58a52");
      for (var n = 0; n < 3; n++){ var ox = xs - r * (0.45 + 0.17 * n) + Math.sin(ph * 0.7 + n) * d * 0.3, oy = cy + (n - 1) * r * 0.5 + d * 0.8 + Math.cos(ph + n) * d * 0.2; danIon(ctx, ox, oy, d * 0.42, "#3d7fe0", "2+"); }
      if (I > 0.01){
        var u = cbSmooth(phi / 0.6), ix = xs - r * 0.75 + u * (r * 0.75 - d * 0.5), iy = jy;
        if (phi < 0.95) danIon(ctx, ix, iy, d * 0.45, u >= 1 ? "#d58a52" : "#3d7fe0", u >= 1 ? "" : "2+", phi > 0.85 ? (0.95 - phi) * 10 : 1);
        if (phi < 0.62){ var w = phi / 0.62; for (var e = 0; e < 2; e++) danElec(ctx, xs + d * (0.9 - 0.4 * w) + e * d * 0.35, jy - r * (1.05 - w * 1.05) + e * d * 0.3, d * 0.15); }
      }
      if (q > 0.05){
        var nq = Math.round(q * 9);
        for (var p2 = 0; p2 < nq; p2++){ var px = xs - r * (0.2 + 0.68 * cbHash(p2, 3)), py = cy - r * 0.7 + r * 1.4 * cbHash(p2, 4); cbText(ctx, "−", px, py, {size:r * 0.2, color:"#2f6fd6", w:800}); }
      }
    }
    function zoomFil(ctx, cx, cy, r, ph, I){
      var d = r * 0.2;
      ctx.fillStyle = "#f3f5f8"; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      var g = ctx.createLinearGradient(0, cy - r * 0.42, 0, cy + r * 0.42); g.addColorStop(0, "#9a5a2c"); g.addColorStop(0.5, "#d08a52"); g.addColorStop(1, "#8a4d22");
      ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r * 0.42, 2 * r, r * 0.84);
      ctx.fillStyle = "#cfd6df"; ctx.fillRect(cx - r, cy - r * 0.55, 2 * r, r * 0.13); ctx.fillRect(cx - r, cy + r * 0.42, 2 * r, r * 0.13);
      lattice(ctx, cx - r, cx + r, cy - r * 0.3, cy + r * 0.32, d * 0.9, "#e09a60");
      for (var i = 0; i < 12; i++){
        var x = cx - r + ((i * 0.37 * r + ph * r * 0.5) % (2 * r)), y = cy - r * 0.3 + (i % 4) * r * 0.2 + Math.sin(st.t * 7 + i) * d * 0.12;
        if (I < 0.01) x = cx - r + (i * 0.37 * r) % (2 * r) + Math.sin(st.t * 9 + i * 2) * d * 0.15;
        danElec(ctx, x, y, d * 0.16);
      }
      if (I > 0.01) cbArrow(ctx, cx - r * 0.35, cy + r * 0.72, cx + r * 0.35, cy + r * 0.72, "#b88a00", 2.4, 9);
    }
    function zoomPont(ctx, cx, cy, r, ph, I){
      var d = r * 0.2;
      ctx.fillStyle = "#e8eef5"; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      var g = ctx.createLinearGradient(0, cy - r * 0.5, 0, cy + r * 0.5); g.addColorStop(0, "#c9d6e4"); g.addColorStop(0.5, "#f7fafc"); g.addColorStop(1, "#c3d0de");
      ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r * 0.5, 2 * r, r);
      ctx.strokeStyle = "rgba(120,140,165,.8)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - r, cy - r * 0.5); ctx.lineTo(cx + r, cy - r * 0.5); ctx.moveTo(cx - r, cy + r * 0.5); ctx.lineTo(cx + r, cy + r * 0.5); ctx.stroke();
      for (var i = 0; i < 6; i++){
        var xk = cx - r + ((i * 0.34 * r + ph * r * 0.22) % (2 * r)), yk = cy - r * 0.25 + (i % 2) * r * 0.22;
        var xn = cx + r - ((i * 0.34 * r + 0.17 * r + ph * r * 0.22) % (2 * r)), yn = cy + r * 0.05 + (i % 2) * r * 0.22;
        danIon(ctx, xk, yk, d * 0.38, "#9b59d0", "+"); danIon(ctx, xn, yn, d * 0.38, "#2fa36b", "−");
      }
      cbText(ctx, "vers Zn", cx - r * 0.42, cy - r * 0.62, {size:Math.max(9, r * 0.12), color:"#2f6fd6", w:800});
      cbText(ctx, "vers Cu", cx + r * 0.42, cy - r * 0.62, {size:Math.max(9, r * 0.12), color:"#d2452f", w:800});
      if (I < 0.01) cbText(ctx, "pont retiré", cx, cy, {size:r * 0.18, color:"#d2452f", w:800, halo:"#fff"});
    }

    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, pile = mS.value === "pile", B = BENCH, bridge = pile && bT.value;
      if (bEl) bEl.style.display = pile ? "" : "none"; if (znEl) znEl.style.display = pile ? "" : "none";
      var zn = znS.value, cu = cuS.value, E = danE(zn, cu);
      ctx.clearRect(0, 0, W, H);
      var sc = pile ? Math.min(W * 0.95 / 9.0, H * 0.86 / 7.4) : Math.min(W * 0.95 / 6.6, H * 0.86 / 7.0), cx = pile ? W / 2 : W * 0.6, cy = H * 0.5;
      function P(p){ var q = cbRot([p[0], p[1] - 3.2, p[2]], st.a, st.b), s = 1 / (1 - q[2] * 0.03); return {x:cx + q[0] * sc * s, y:cy - q[1] * sc * s, z:q[2]}; }
      cbLab(ctx, W, H, P);
      var anchors = {};
      if (pile){
        var xZn = B.xL - B.plateOff, xCu = B.xR + B.plateOff, colZn = "#eef3f8", colCu = "#2f78d0", aCu = 0.25 + 0.35 * Math.min(1, cu / 1.2);
        var order = st.a > 0 ? ["R", "L"] : ["L", "R"];
        /* arrières des béchers */
        cbBeakerBack(ctx, P, B.xL, B.R, B.h, B.liq, "#b9cadb", 0.45, sc);
        cbBeakerBack(ctx, P, B.xR, B.R, B.h, B.liq, colCu, aCu, sc);
        /* lames */
        cbPlate(ctx, P, xZn, "#9aa6b4", st.a, st.b);
        cbPlate(ctx, P, xCu, "#c87a45", st.a, st.b);
        /* pont salin */
        var bp = cbPath3([[B.xL + 0.55, 1.2, 0], [B.xL + 0.55, 4.35, 0], [B.xR - 0.55, 4.35, 0], [B.xR - 0.55, 1.2, 0]], 0.6);
        if (bridge){
          cbTube(ctx, bp.map(P), Math.max(8, sc * 0.42), "#e6edf4");
          /* ions dans le pont */
          for (var i = 0; i < 7; i++){
            var sK = (i / 7 + st.ph * 0.09) % 1, sN = 1 - ((i / 7 + 0.07 + st.ph * 0.09) % 1);
            var pk = P(cbAlong(bp, sK)), pn = P(cbAlong(bp, sN));
            cbBall(ctx, pk.x, pk.y - 1, Math.max(2.2, sc * 0.07), "#9b59d0"); cbBall(ctx, pn.x, pn.y + 1, Math.max(2.2, sc * 0.07), "#2fa36b");
          }
        } else {
          /* le pont posé sur la paillasse, devant */
          var off = cbPath3([[B.xL + 0.9, 0.12, 1.9], [B.xL + 0.9, 0.12, 2.2], [B.xR - 0.9, 0.12, 2.2], [B.xR - 0.9, 0.12, 1.9]], 0.3);
          cbTube(ctx, off.map(P), Math.max(7, sc * 0.36), "#e6edf4");
        }
        /* ions dans les solutions */
        for (var j = 0; j < 7; j++){
          var u = (j / 7 + st.ph * 0.11) % 1;
          var pz = P([xZn + 0.12 + u * 1.3, 0.6 + (j % 4) * 0.5, -0.4 + (j % 3) * 0.4]);
          cbBall(ctx, pz.x, pz.y, Math.max(2.2, sc * 0.075), "#9b8cf0", st.I > 0.01 ? Math.min(1, (1 - u) * 2) : 0.5);
          var pc = P([xCu - 0.12 - (1 - u) * 1.3, 0.6 + (j % 4) * 0.5, -0.4 + (j % 3) * 0.4]);
          cbBall(ctx, pc.x, pc.y, Math.max(2.2, sc * 0.075), "#3d7fe0", st.I > 0.01 ? Math.min(1, u * 2) : 0.5);
        }
        cbBeakerFront(ctx, P, B.xL, B.R, B.h, B.liq, "#b9cadb", 0.45);
        cbBeakerFront(ctx, P, B.xR, B.R, B.h, B.liq, colCu, aCu);
        /* signes des charges accumulées (sans pont) */
        if (st.q > 0.03){
          var nq = Math.round(st.q * 10);
          for (var s2 = 0; s2 < nq; s2++){
            var a1 = P([B.xL - 0.9 + 1.8 * cbHash(s2, 5), 0.5 + 1.9 * cbHash(s2, 6), 0.9]), a2 = P([B.xR - 0.9 + 1.8 * cbHash(s2, 7), 0.5 + 1.9 * cbHash(s2, 8), 0.9]);
            cbText(ctx, "+", a1.x, a1.y, {size:ph ? 15 : 18, color:"#d2452f", w:800, halo:"rgba(255,255,255,.8)"});
            cbText(ctx, "−", a2.x, a2.y, {size:ph ? 17 : 20, color:"#1f4fa8", w:800, halo:"rgba(255,255,255,.8)"});
          }
        }
        /* boucle principale : fil et lampe en série ; voltmètre en dérivation sur les bornes de la pile */
        var wp = [[xZn, B.top, 0], [xZn, B.wireY, 0], [-0.3, B.wireY, 0]], wq = [[0.3, B.wireY, 0], [xCu, B.wireY, 0], [xCu, B.top, 0]];
        cbTube(ctx, cbPath3(wp, 0.35).map(P), Math.max(3, sc * 0.11), "#b87333", false);
        cbTube(ctx, cbPath3(wq, 0.35).map(P), Math.max(3, sc * 0.11), "#b87333", false);
        cbLoad(ctx, P, st.a, st.b, sc, st.I, "L");
        var reading = E * (bridge ? 1 : st.I);
        cbVoltmeter(ctx, P, st.a, st.b, cbFmt(reading, 2) + " V", sc, ph, [xZn, B.top], [xCu, B.top], "#2c3e50", "#c0392b", "COM", "V");
        /* électrons dans le fil */
        var wire = cbPath3([[xZn, B.top, 0], [xZn, B.wireY, 0], [xCu, B.wireY, 0], [xCu, B.top, 0]], 0.35);
        for (var e = 0; e < 14; e++){ var se = (e / 14 + st.ph * 0.07) % 1, pe = P(cbAlong(wire, se)); if (Math.abs(cbAlong(wire, se)[0]) < 0.36 && cbAlong(wire, se)[1] > B.wireY - 0.1) continue; danElec(ctx, pe.x, pe.y, Math.max(2, sc * 0.06)); }
        /* pôles et étiquettes */
        var tz = P([xZn, B.top + 0.35, 0]), tc = P([xCu, B.top + 0.35, 0]);
        cbPole(ctx, tz.x - (ph ? 16 : 20), tz.y, sc, false, ph); cbPole(ctx, tc.x + (ph ? 16 : 20), tc.y, sc, true, ph);
        var lz = P([B.xL, 0.25, B.R]), lc = P([B.xR, 0.25, B.R]), fs = ph ? 10 : 11.5;
        cbTag(ctx, "Zn | ZnSO₄ " + cbFmt(zn, 2) + " M", lz.x, Math.min(lz.y + (ph ? 14 : 16), H - 12), {size:fs, bg:"rgba(255,255,255,.92)", color:"#334155", clampW:W});
        cbTag(ctx, "Cu | CuSO₄ " + cbFmt(cu, 2) + " M", lc.x, Math.min(lc.y + (ph ? 14 : 16), H - 12), {size:fs, bg:"rgba(255,255,255,.92)", color:"#1f4fa8", clampW:W});
        /* points d'ancrage de la loupe */
        anchors.zn = P([xZn + 0.07, 1.5, 0.3]); anchors.cu = P([xCu - 0.07, 1.5, 0.3]); anchors.fil = P([xZn, B.wireY - 0.45, 0]); anchors.pont = bridge ? P([0, 4.35, 0]) : P([0, 0.12, 2.2]);
      } else {
        /* zinc plongé directement dans le sulfate de cuivre */
        var pr = st.prog, aC = (0.25 + 0.35 * Math.min(1, cu / 1.2)) * (1 - 0.8 * pr);
        cbBeakerBack(ctx, P, 0, B.R * 1.2, B.h, B.liq, "#2f78d0", Math.max(0.06, aC), sc);
        cbPlate(ctx, P, -0.35, "#9aa6b4", st.a, st.b, 0.45, B.top + 0.4);
        /* dépôt de cuivre sur la lame */
        ctx.save(); ctx.globalAlpha = Math.min(0.95, pr * 1.6);
        for (var dI = 0; dI < 26; dI++){ var dq = P([-0.35 + 0.08, 0.5 + 2.1 * cbHash(dI, 1), -0.5 + cbHash(dI, 2)]); ctx.fillStyle = dI % 2 ? "#a0522d" : "#7a3b1c"; ctx.beginPath(); ctx.ellipse(dq.x, dq.y, sc * 0.09, sc * 0.06, 0, 0, 7); ctx.fill(); }
        ctx.restore();
        /* thermomètre */
        var T0 = 25, dTmax = Math.abs(DAN_DH) * 1000 * cu * 0.1 / (100 * 4.18), Tn = T0 + dTmax * pr;
        var th0 = P([0.75, 0.5, 0.2]), th1 = P([0.75, B.top + 1.0, 0.2]);
        ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = Math.max(7, sc * 0.2); ctx.beginPath(); ctx.moveTo(th0.x, th0.y); ctx.lineTo(th1.x, th1.y); ctx.stroke();
        var fT = cbClamp((Tn - 10) / 90, 0, 1); ctx.strokeStyle = "#d43b2a"; ctx.lineWidth = Math.max(3, sc * 0.08); ctx.beginPath(); ctx.moveTo(th0.x, th0.y); ctx.lineTo(th0.x + (th1.x - th0.x) * fT, th0.y + (th1.y - th0.y) * fT); ctx.stroke(); ctx.restore();
        cbBall(ctx, th0.x, th0.y, Math.max(5, sc * 0.15), "#d43b2a");
        cbBeakerFront(ctx, P, 0, B.R * 1.2, B.h, B.liq, "#2f78d0", Math.max(0.06, aC));
        var tt = P([0.75, B.top + 1.1, 0.2]);
        cbTag(ctx, "T = " + cbFmt(Tn, 0) + " °C", tt.x, tt.y - 14, {size:ph ? 11 : 12.5, bg:"#fff", color:"#a3341f", stroke:"#f1c9c1", clampW:W});
        var lb = P([0, 0.25, B.R * 1.2]);
        cbTag(ctx, "Zn dans CuSO₄ " + cbFmt(cu, 2) + " M (100 mL)", lb.x, lb.y + (ph ? 14 : 16), {size:ph ? 10 : 11.5, bg:"rgba(255,255,255,.92)", color:"#1f4fa8", clampW:W});
        anchors.zc = P([-0.35 + 0.07, 1.4, 0.3]); anchors.zc2 = P([-0.35 + 0.07, 2.2, -0.2]);
        st.dTmax = dTmax; st.Tn = Tn;
      }

      /* ---------- loupe ---------- */
      var L = st.loupe, rL = Math.round(Math.min(W, H) * (ph ? 0.21 : 0.19));
      L.r = rL;
      Object.keys(anchors).forEach(function(kk){ var A = anchors[kk], ox = pile ? 0 : -rL * 1.25; A.lx = cbClamp(A.x + ox, rL + 6, W - rL - 6); A.ly = cbClamp(A.y, rL + 6, H - rL - 6); });
      st.anchors = anchors;
      if (!L.init){ var A0 = anchors[TOUR[mS.value][0]]; L.x = A0.lx; L.y = A0.ly; L.init = true; }
      L.x = cbClamp(L.x, rL + 4, W - rL - 4); L.y = cbClamp(L.y, rL + 4, H - rL - 4);
      var best = null, bd = 1e9;
      Object.keys(anchors).forEach(function(kk){ var A = anchors[kk], d = Math.hypot(A.x - L.x, A.y - L.y); if (d < bd){ bd = d; best = kk; } });
      var kind = bd < rL * (pile ? 1.35 : 2.2) ? best : null;
      if (kind){ var A1 = anchors[kind]; if (Math.hypot(A1.x - L.x, A1.y - L.y) > rL * 0.9){ ctx.save(); ctx.strokeStyle = "rgba(15,27,45,.6)"; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(A1.x, A1.y); ctx.lineTo(L.x, L.y); ctx.stroke(); ctx.restore(); } ctx.save(); ctx.strokeStyle = "#0f1b2d"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(A1.x, A1.y, 6, 0, 7); ctx.stroke(); ctx.restore(); }
      /* manche */
      ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "#5b3a1e"; ctx.lineWidth = Math.max(8, rL * 0.16);
      var hx = L.x + rL * 0.72, hy = L.y + rL * 0.72; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + rL * 0.42, hy + rL * 0.42); ctx.stroke(); ctx.restore();
      cbShadow(ctx, L.x + 6, L.y + 8, rL, rL, 0.18);
      ctx.save(); ctx.beginPath(); ctx.arc(L.x, L.y, rL, 0, 7); ctx.clip();
      var cap = "", cap2 = "", zph = st.ph * 1.2;
      if (kind === "zn"){ zoomZn(ctx, L.x, L.y, rL, zph, st.I, st.q, false, 0); cap = "Zn → Zn²⁺ + 2 e⁻"; cap2 = "anode (−) : oxydation"; }
      else if (kind === "cu"){ zoomCu(ctx, L.x, L.y, rL, zph, st.I, st.q); cap = "Cu²⁺ + 2 e⁻ → Cu"; cap2 = "cathode (+) : réduction"; }
      else if (kind === "fil"){ zoomFil(ctx, L.x, L.y, rL, zph, st.I); cap = st.I > 0.01 ? "e⁻ : du zinc vers le cuivre" : "plus de courant"; cap2 = "fil métallique"; }
      else if (kind === "pont"){ zoomPont(ctx, L.x, L.y, rL, zph, bridge ? st.I : 0); cap = "K⁺ → Cu, NO₃⁻ → Zn"; cap2 = "pont salin (KNO₃)"; }
      else if (kind === "zc" || kind === "zc2"){ zoomZn(ctx, L.x, L.y, rL, st.t * 1.2, 1, 0, true, st.prog); cap = "Zn + Cu²⁺ → Zn²⁺ + Cu"; cap2 = "e⁻ échangés au contact : chaleur"; }
      else { ctx.fillStyle = "rgba(240,245,250,.9)"; ctx.fillRect(L.x - rL, L.y - rL, 2 * rL, 2 * rL); cbWrap(ctx, "Approche la loupe d'une lame, du fil ou du pont", L.x, L.y - 10, rL * 1.5, 15, {size:12, color:"#334155"}); }
      if (kind === "zn" && st.q > 0.05) cbTag(ctx, "solution positive", L.x + rL * 0.35, L.y - rL * 0.72, {size:Math.max(9, rL * 0.1), bg:"#fff", color:"#d2452f"});
      if (kind === "cu" && st.q > 0.05) cbTag(ctx, "solution négative", L.x - rL * 0.35, L.y - rL * 0.72, {size:Math.max(9, rL * 0.1), bg:"#fff", color:"#1f4fa8"});
      ctx.restore();
      ctx.save(); ctx.strokeStyle = "#2b2f36"; ctx.lineWidth = Math.max(5, rL * 0.08); ctx.beginPath(); ctx.arc(L.x, L.y, rL, 0, 7); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(L.x, L.y, rL - 5, PI * 1.05, PI * 1.45); ctx.stroke(); ctx.restore();
      /* légende de la loupe : au-dessus du verre, sinon dessous */
      if (cap){
        var cs = ph ? 11 : 12.5, above = L.y - rL - 42 > 2, y1 = above ? L.y - rL - 31 : L.y + rL + 17, y2 = above ? L.y - rL - 11 : L.y + rL + 37;
        cbTag(ctx, cap, L.x, y1, {size:cs, bg:"rgba(15,27,45,.88)", color:"#fff", clampW:W});
        cbTag(ctx, cap2, L.x, y2, {size:cs * 0.9, bg:"rgba(255,255,255,.95)", color:"#7a4b00", clampW:W});
      }

      /* ---------- afficheurs ---------- */
      if (pile){
        var Wel = 2 * DAN_F * E / 1000;
        ro.set(0, bridge ? cbFmt(E, 3) + " V" : "circuit ouvert");
        ro.set(1, st.I > 0.01 ? "du Zn (−) vers le Cu (+)" : "arrêtés : plus de courant");
        ro.set(2, bridge ? "K⁺ → Cu, NO₃⁻ → Zn" : "retiré : charges bloquées");
        ro.set(3, "−ΔG = 2FE = " + cbFmt(Wel, 0) + " kJ");
        var Qr = zn / cu;
        nt.set(bridge ? "E = E° − (0,0592/2)·log([Zn²⁺]/[Cu²⁺]) = 1,10 − 0,0296 × log(" + cbFmt(Qr, 3) + ") = <b>" + cbFmt(E, 3) + " V</b>. " +
          "Énergie électrique maximale : 2 × 96 485 × " + cbFmt(E, 3) + " = " + cbFmt(Wel, 0) + " kJ par mole de zinc oxydé. " + (Math.abs(Qr - 1) < 1e-9 ? "Concentrations égales : E = E°." : Qr < 1 ? "Moins de Zn²⁺ que de Cu²⁺ : E > E°." : "Plus de Zn²⁺ que de Cu²⁺ : E < E°.") + " Le voltmètre est branché en dérivation sur les bornes de la pile : la lecture affichée est la f.é.m. (mesurée à courant nul) ; en débit, la tension aux bornes est un peu plus faible."
          : "Pont retiré : la solution de zinc se charge positivement (Zn²⁺ en trop), celle de cuivre négativement (SO₄²⁻ en trop). Ces charges repoussent les nouveaux ions : la réaction et le courant s'arrêtent (en vrai presque instantanément ; ici au ralenti). Remets le pont.", bridge ? "ok" : "warn");
      } else {
        ro.set(0, "aucune : pas de circuit");
        ro.set(1, "directement de Zn à Cu²⁺");
        ro.set(2, "inutile : un seul bécher");
        ro.set(3, "≈ " + cbFmt(-DAN_DH, 0) + " kJ de chaleur");
        nt.set("Même réaction Zn + Cu²⁺ → Zn²⁺ + Cu, mais les électrons passent au contact : aucun courant ne sort, tout part en chaleur. Avec 100 mL de CuSO₄ à " + cbFmt(cu, 2) + " mol/L : n = " + cbFmt(cu * 0.1, 3) + " mol, Q = " + cbFmt(cu * 0.1 * Math.abs(DAN_DH), 1) + " kJ, soit au plus ΔT ≈ " + cbFmt(st.dTmax, 0) + " °C (sans pertes, c = 4,18 J·g⁻¹·K⁻¹). La couleur bleue de Cu²⁺ pâlit et du cuivre rouge se dépose sur le zinc.", "warn");
      }
    });
  }
});

/* =====================================================================
   5. L'électrode standard à hydrogène (c08)
   ===================================================================== */
/* E° (V, 25 °C) ; couleur de la solution et du métal */
var SHE_M = {
  Zn:{E:-0.76, n:2, ion:"Zn²⁺", sol:"#d6e0ea", sa:0.35, met:"#9aa6b4", nom:"le zinc", de:"du zinc"},
  Fe:{E:-0.44, n:2, ion:"Fe²⁺", sol:"#9fd49a", sa:0.4, met:"#6d7076", nom:"le fer", de:"du fer"},
  Ni:{E:-0.25, n:2, ion:"Ni²⁺", sol:"#4fb877", sa:0.45, met:"#b9bcae", nom:"le nickel", de:"du nickel"},
  Pb:{E:-0.13, n:2, ion:"Pb²⁺", sol:"#d6e0ea", sa:0.35, met:"#5f6670", nom:"le plomb", de:"du plomb"},
  Cu:{E:0.34, n:2, ion:"Cu²⁺", sol:"#2f78d0", sa:0.5, met:"#c87a45", nom:"le cuivre", de:"du cuivre"},
  Ag:{E:0.80, n:1, ion:"Ag⁺", sol:"#d6e0ea", sa:0.35, met:"#dfe3e8", nom:"l'argent", de:"de l'argent"}
};
var SHE_ORDER = ["Zn", "Fe", "Ni", "Pb", "Cu", "Ag"];
/* E(H⁺/H₂) = −0,0592·pH − (0,0592/2)·log(p(H₂)/1 bar) */
function sheE(pH, p){ return -0.0592 * pH - 0.0296 * Math.log10(p); }

/* <v8 ch-electrode-hydrogene> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la paillasse complète en miniature (bouteille de H₂, électrode à hydrogène, pont salin, demi-pile, voltmètre) ; l'échelle des E° se construit dessous, métal après métal */
var Q = D.Q, H = 620, ROU = "#c8372d", BLE = "#1a5fa8";
SFA.sim({
  id:"ch-electrode-hydrogene", ch:"c08", tag:"Piles",
  titre:"L'électrode standard à hydrogène",
  resume:"Du dihydrogène barbote sous 1 bar sur une lame de platine, dans un acide à pH 0 : c'est le zéro des potentiels. Relie-la à une demi-pile : le voltmètre lit directement E°, positif si le métal est plus noble que H₂, négatif sinon.",
  but:"Choisis un métal (Zn, Fe, Ni, Pb, Cu, Ag) sur le râtelier, sur l'échelle ou avec les boutons : le voltmètre, borne COM sur l'électrode à hydrogène, affiche E° du couple. Regarde le signe : il change quand on passe du plomb au cuivre. Suis les électrons dans le fil, puis sors des conditions standard (pH, pression de H₂) : la lecture n'est plus E°. Glisse sur la maquette pour la tourner.",
  aRetenir:"L'électrode standard à hydrogène (ESH) est une lame de platine platiné, plongée dans une solution où a(H⁺) = 1 (pH 0), balayée par H₂ sous 1 bar. Par convention, E°(H⁺/H₂) = 0 V à toute température. Une pile ESH | demi-pile X a donc une f.é.m. égale à E°(X) : c'est ainsi qu'on mesure (et qu'on définit) l'échelle des potentiels standard. Si E°(X) > 0, X est le pôle + (Cu²⁺ s'y réduit, H₂ s'oxyde sur le platine) ; si E°(X) < 0, X est le pôle − (Zn s'oxyde, H⁺ se réduit en H₂ sur le platine).",
  piege:"« 0 V » n'est pas une mesure : c'est un choix de référence. Le signe lu dépend du branchement : inverse les bornes du voltmètre et la valeur change de signe, mais E°(X) ne change pas. Hors conditions standard, l'électrode à hydrogène ne vaut plus 0 V : E(H⁺/H₂) = −0,0592·pH − 0,0296·log p(H₂) (en bar). Enfin, le platine ne réagit pas : il sert seulement de support aux électrons (électrode inerte).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.4, tour = 0, T0 = 0, ph = 0, G = {}, mem = {}, orb = Q.orbite(c), cur = "Cu", lev = 1, NOM = {Zn:"zinc", Fe:"fer", Ni:"nickel", Pb:"plomb", Cu:"cuivre", Ag:"argent"}, LE = {Zn:"le zinc", Fe:"le fer", Ni:"le nickel", Pb:"le plomb", Cu:"le cuivre", Ag:"l'argent"};
    var mS = k.seg("Demi-pile reliée à l'électrode à hydrogène", SHE_ORDER.map(function(m){ return [m, SHE_M[m].ion + "/" + m]; }), "Cu", function(){ demo.stop(); });
    var dT = k.toggle("La pile débite (une résistance ferme le circuit)", true, stop), iT = k.toggle("Inverser les bornes du voltmètre", false, stop);
    var pHS = k.slider("pH de la solution d'acide", 0, 3, 0.1, 0, "", stop), pS = k.slider("Pression de H₂", 0.1, 2, 0.1, 1, "bar", stop);
    var demo = D.demo(k, function(){ dT.set(true); iT.set(false); pHS.set(0); pS.set(1); orb.remet(); tour = 0; drive(0); }), ro = k.readouts(["Électrode à hydrogène : E(H⁺/H₂)", "Lecture du voltmètre (V − COM)", "Pôle + de la pile", "Sur le platine"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    /* ---- démo : tout l'état vient du temps ; lev = hauteur de la lame au-dessus de sa place ---- */
    function drive(t){ var ret = tour && t < 0.8; cur = ret || t >= 18.5 ? "Ag" : t < 11.9 ? "Cu" : "Zn"; function mv(a, b, d, e){ return t < (b + d) / 2 ? D.ease(D.u(t, a, b)) : 1 - D.ease(D.u(t, d, e)); }
      lev = ret ? D.ease(D.u(t, 0, 0.8)) : t < 7 ? 1 - D.ease(D.u(t, 4.4, 6.3)) : t < 15 ? mv(11, 11.8, 12, 12.9) : mv(17.6, 18.4, 18.6, 19.5); if (mS.value !== cur) mS.set(cur); }
    var TI = [[0, "Comment classer les métaux ?"],
      [3.2, [["E°", "#0f7a5c"], [" : leur force à attirer les électrons"]]],
      [6.6, [["Cuivre : "], ["+0,34 V", ROU]], ["il attire les électrons plus fort que H₂"]],
      [11, "Et le zinc ?"],
      [13.1, [["Zinc : "], ["−0,76 V", BLE]], ["les électrons partent de lui"]],
      [17.6, "Et l'argent ?"],
      [19.7, [["Argent : "], ["+0,80 V", ROU]], ["le plus fort des six : ils sont classés"]]];
    /* ---- gestes : râtelier et échelle choisissent le métal ; ailleurs, la maquette tourne ---- */
    c.pointer(function(type, q){ var p = V.pt(q), m = null; (G.hit || []).forEach(function(h){ if (Math.abs(p.x - h[1]) < h[3] && Math.abs(p.y - h[2]) < h[4]) m = h[0]; }); if (orb.geste(type, p, !!m || p.y > 420)) return; if (type === "move"){ c.cv.style.cursor = m ? "pointer" : p.y < 420 ? "grab" : "default"; return; } if (type === "down" && m){ stop(); mS.set(m); k.redraw(); } });
    /* ---- objets ---- */
    /* tuyau souple ou fil : chemin 3D, w en unités */
    function tuyau(x, Y, P, w, col, al){ var e = Math.max(1.6, w * Y.S), L = P.map(function(p){ return Y.I(p[0], p[1], p[2]); }); x.save(); if (al != null) x.globalAlpha *= al; D.line(x, L, D.shade(col, -0.22), e); if (e > 3) D.line(x, L.map(function(p){ return [p[0] - e * 0.12, p[1] - e * 0.14]; }), D.shade(col, 0.3), e * 0.42); x.restore(); }
    function bez(a, b, d, e, n){ var R = [], i, u, v; n = n || 22; for (i = 0; i <= n; i++){ u = i / n; v = 1 - u; R.push([0, 1, 2].map(function(j){ return v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * d[j] + u * u * u * e[j]; })); } return R; }
    /* chemin aux coins arrondis, dans le plan b = constante */
    function coude(P, r){ var R = [P[0]], i, j; for (i = 1; i < P.length - 1; i++){ var A = P[i - 1], B = P[i], C = P[i + 1], f = function(Z){ var l = Math.hypot(Z[0] - B[0], Z[1] - B[1], Z[2] - B[2]), u = Math.min(0.5, r / l); return [0, 1, 2].map(function(m){ return B[m] + (Z[m] - B[m]) * u; }); }, p = f(A), q = f(C); for (j = 0; j <= 6; j++){ var u = j / 6, v = 1 - u; R.push([0, 1, 2].map(function(m){ return v * v * p[m] + 2 * v * u * B[m] + u * u * q[m]; })); } } R.push(P[P.length - 1]); return R; }
    function long(P){ var s = [0], i; for (i = 1; i < P.length; i++) s.push(s[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2])); return s; }
    function sur(P, s, u){ var z = D.clamp(u, 0, 1) * s[s.length - 1], i = 1; while (i < s.length - 1 && s[i] < z) i++; var f = (z - s[i - 1]) / Math.max(1e-9, s[i] - s[i - 1]); return [0, 1, 2].map(function(m){ return D.lerp(P[i - 1][m], P[i][m], f); }); }
    /* voile de liquide devant les objets plongés */
    function voile(x, Y, a, b, r, n, col, al){ var p = Y.I(a, b, 0.02), q = Y.I(a, b, n), rx = r * Y.rx, ry = r * Y.ry; x.save(); x.globalAlpha *= al; x.fillStyle = col; x.beginPath(); x.moveTo(q[0] - rx, q[1]); x.lineTo(q[0] + rx, q[1]); x.lineTo(p[0] + rx, p[1]); x.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); x.closePath(); x.fill(); x.restore(); }
    function pole(x, p, plus){ D.disc(x, p[0], p[1], 10.5, "#ffffff"); D.disc(x, p[0], p[1], 9, plus ? ROU : BLE); D.line(x, [[p[0] - 4.2, p[1]], [p[0] + 4.2, p[1]]], "#ffffff", 2.4); if (plus) D.line(x, [[p[0], p[1] - 4.2], [p[0], p[1] + 4.2]], "#ffffff", 2.4); }
    var BL = [-0.45, 0.12], BR = [0.60, 0.12], RB = 0.33, HB = 0.64, NV = 0.46, PT = -0.54, LA = 0.72, CF = 1.02;
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), M = SHE_M[cur], pH = pHS.value, p2 = pS.value, Eh = sheE(pH, p2), std = Math.abs(pH) < 1e-9 && Math.abs(p2 - 1) < 1e-9, U = M.E - Eh, inv = iT.value, lu = inv ? -U : U, deb = dT.value, bain = lev < 0.3, dit = !on || (t >= 6.6 && t < 11) || (t >= 13.1 && t < 17.6) || t >= 19.7, dc = std ? 2 : 3;
      function sg(v, d){ return (v > 0 ? "+" : "") + D.fx(v, d); } function colv(v){ return v > 0 ? ROU : BLE; }
      Q.fond(ctx, c.W, c.H); var Nm = NOM[cur][0].toUpperCase() + NOM[cur].slice(1);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (!bain) Q.head(ctx, W, "Et " + LE[cur] + " ?", "la lame plonge dans sa solution à 1 mol/L"); else Q.head(ctx, W, [[Nm + " : "], [sg(lu, dc) + " V", colv(lu)]], inv ? ["bornes inversées : le signe change, pas E°"] : !std ? ["hors conditions standard : ce n'est plus E° = " + sg(M.E, 2) + " V", "ce n'est plus E° = " + sg(M.E, 2) + " V"] : U > 0 ? [LE[cur] + " est le pôle + : plus noble que H₂"] : [LE[cur] + " est le pôle − : moins noble que H₂"]);
      var SS = Math.min(W / 3.2, 146), cy = mob ? 252 : 268, CX = W * 0.5 + 0.082 * SS, Y = Q.vue(SS, CX, cy, dk, orb), yh = Math.min(Y.I(PT, 0.12, CF)[1], Y.I(LA, 0.12, 0.90 + lev * 0.5)[1]), hit = []; if (yh < 92) Y = Q.vue(SS, CX, cy + 92 - yh, dk, orb); var I3 = Y.I;
      var vit = dk ? "#8fb2d8" : "#cfe2f2", bois = dk ? "#6f5638" : "#d9a066", courant = deb && bain, le = lev * 0.50, haut = CF - 0.02, acide = dk ? "#5b7fa3" : "#bfdcef", s0 = M.sol === "#d6e0ea" ? "#c3dcef" : M.sol, sol = dk ? D.mix(s0, "#1b2c47", 0.35) : s0;
      /* pont salin et fil principal, du platine vers la lame */
      var pont = coude([[BL[0] + 0.19, 0.12, 0.13], [BL[0] + 0.19, 0.12, 0.80], [BR[0] - 0.19, 0.12, 0.80], [BR[0] - 0.19, 0.12, 0.13]], 0.13), lp = long(pont);
      var fil = coude([[PT, 0.12, 0.86], [PT, 0.12, CF], [-0.02, 0.12, CF]], 0.10).concat([[0.22, 0.12, CF]], bez([0.22, 0.12, CF], [0.44, 0.12, CF + 0.02], [LA, 0.12, CF + 0.10 + le], [LA, 0.12, 0.84 + le])), lf = long(fil);
      var metal = dk ? D.mix(M.met, "#22324c", 0.25) : M.met;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "s", function(x){ Y.socle(x, -1.15, 1.15, -0.58, 0.77, {sol:"carrelage", ep:0.13}); });
        /* cordon noir du voltmètre, sur la paillasse derrière les béchers */
        var noir = inv ? [LA, 0.12, 0.82 + le] : [PT, 0.12, 0.90], nc = dk ? "#8a97aa" : "#2b3646"; if (!inv) tuyau(ctx, Y, bez([0.72, -0.36, 0.10], [0.55, -0.30, -0.06], [0.10, -0.52, -0.02], [-0.20, -0.42, 0.02]).concat(bez([-0.20, -0.42, 0.02], [-0.55, -0.30, 0.08], [-0.62, -0.10, 0.80], noir)), 0.022, nc);
        var L = [];
        /* bouteille de dihydrogène : ogive rouge, robinet, manomètre */
        L.push([-0.96, 0.34, function(x){ Y.ombre(x, -0.96, 0.34, 0.15, 0.24); Y.cyl(x, -0.96, 0.34, 0, 0.125, 0.44, dk ? "#6b7c93" : "#aab6c4"); Y.cyl(x, -0.96, 0.34, 0.44, 0.105, 0.045, "#cf3b30"); Y.cyl(x, -0.96, 0.34, 0.485, 0.072, 0.04, "#cf3b30"); Y.cyl(x, -0.96, 0.34, 0.525, 0.03, 0.06, "#c9a04a"); var g = I3(-0.96, 0.34, 0.64), R = 0.062 * Y.S * 1.2, z = -2.3 + 4.0 * p2 / 2; D.disc(x, g[0], g[1], R, dk ? "#5d7aa3" : "#8492a6"); D.disc(x, g[0], g[1], R * 0.78, "#ffffff"); D.line(x, [g, [g[0] + Math.sin(z) * R * 0.66, g[1] - Math.cos(z) * R * 0.66]], ROU, 1.8); var n = I3(-0.96, 0.34, 0.24); x.fillStyle = "#ffffff"; x.font = "900 " + (0.115 * Y.S).toFixed(1) + "px Mulish, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("H₂", n[0], n[1] + 0.125 * Y.ry); }]);
        /* électrode à hydrogène : cloche de verre, platine platiné, bulles */
        L.push([BL[0], BL[1], function(x){ Y.ombre(x, BL[0], BL[1], RB * 1.06, 0.2); Y.verre(x, BL[0], BL[1], 0, RB, HB, NV, acide, function(){
            tuyau(x, Y, [[PT, 0.12, 0.42], [PT, 0.12, 0.88]], 0.022, dk ? "#c9d6e6" : "#9aa5b4"); Y.boite(x, PT - 0.085, 0.108, 0.10, 0.17, 0.024, 0.32, dk ? ["#5a6678", "#3c4656", "#2c3441"] : ["#5b6470", "#2f363f", "#1f242b"]);
            for (var i = 0; i < 9; i++) D.disc(x, I3(PT - 0.07 + 0.14 * ((i * 0.618) % 1), 0.132, 0.13 + 0.26 * ((i * 0.37) % 1))[0], I3(PT, 0.132, 0.13 + 0.26 * ((i * 0.37) % 1))[1], 0.9, "#8d99a8");
            tuyau(x, Y, pont.filter(function(z){ return z[0] < BL[0] + 0.3 && z[2] < 0.62; }).concat([[BL[0] + 0.19, 0.12, 0.62]]), 0.085, vit, 0.85); voile(x, Y, BL[0], BL[1], RB * 0.94, NV, acide, 0.30);
            var nb = Math.round(5 + 11 * Math.sqrt(p2)); for (i = 0; i < nb; i++){ var u = (T0 * (0.42 + 0.16 * ((i * 0.37) % 1)) + i * 0.618) % 1, a = PT + 0.10 * Math.sin(i * 2.4 + T0 * 1.3), b = 0.12 + 0.08 * Math.cos(i * 1.7), q = I3(a, b, 0.10 + u * (NV - 0.10)), r = (0.011 + 0.010 * ((i * 0.53) % 1)) * Y.S * (0.8 + 0.4 * u); D.disc(x, q[0], q[1], r, dk ? "rgba(214,232,255,.85)" : "rgba(255,255,255,.95)"); x.strokeStyle = "rgba(60,110,160,.55)"; x.lineWidth = 0.9; x.beginPath(); x.arc(q[0], q[1], r, 0, 6.2832); x.stroke(); }
            /* cloche */ var p0 = I3(PT, 0.12, 0.05), p1 = I3(PT, 0.12, 0.76), rx = 0.125 * Y.rx, ry = 0.125 * Y.ry; x.strokeStyle = dk ? "rgba(200,222,248,.75)" : "rgba(70,110,150,.60)"; x.lineWidth = 1.3; x.fillStyle = "rgba(255,255,255,.13)"; x.beginPath(); x.ellipse(p0[0], p0[1], rx, ry, 0, 0, Math.PI); x.lineTo(p1[0] - rx, p1[1]); x.ellipse(p1[0], p1[1], rx, ry, 0, Math.PI, 6.2832); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.ellipse(p1[0], p1[1], rx, ry, 0, 0, 6.2832); x.stroke(); Y.cyl(x, PT, 0.12, 0.745, 0.118, 0.045, dk ? "#7a5638" : "#b98a5a"); }); }]);
        /* demi-pile : lame, ions, solution */
        L.push([BR[0], BR[1], function(x){ Y.ombre(x, BR[0], BR[1], RB * 1.06, 0.2); Y.verre(x, BR[0], BR[1], 0, RB, HB, NV, sol, function(){
            tuyau(x, Y, [[BR[0] - 0.19, 0.12, 0.62]].concat(pont.filter(function(z){ return z[0] > BR[0] - 0.3 && z[2] < 0.62; })), 0.085, vit, 0.85);
            Y.boite(x, LA - 0.085, 0.105, 0.10 + le, 0.17, 0.03, 0.72, metal); voile(x, Y, BR[0], BR[1], RB * 0.94, NV, sol, lev > 0.6 ? 0.1 : 0.34);
            if (courant) for (var i = 0; i < 7; i++){ var u = (ph * 0.45 + i / 7) % 1, v = U > 0 ? 1 - u : u, g = -2.6 + 2.5 * ((i * 0.618) % 1), q = I3(LA + 0.06 - 0.24 * v * Math.cos(g) * 0.9, 0.14 + 0.16 * v, 0.16 + 0.26 * ((i * 0.37) % 1)); x.save(); x.globalAlpha *= Math.min(1, 5 * (1 - v), 0.35 + v * 3); D.disc(x, q[0], q[1], mob ? 2.6 : 3.4, D.shade(M.met, -0.22)); x.strokeStyle = "#ffffff"; x.lineWidth = 1.1; x.beginPath(); x.arc(q[0], q[1], mob ? 2.6 : 3.4, 0, 6.2832); x.stroke(); x.restore(); } }); }]);
        /* voltmètre */
        L.push([0.86, -0.42, function(x){ var a = 0.62, b = -0.52, A = 0.48, B = 0.17, C = 0.46; Y.ombre(x, a + A / 2 + 0.03, b + B / 2 + 0.05, 0.25, 0.22); Y.boite(x, a, b, 0, A, B, C, dk ? "#a57c22" : "#e6b23c");
            Y.plan(x, [a, b + B, C], [A, 0, 0], [0, 0, -C], function(z){ z.scale(1 / 96, 1 / 92); z.fillStyle = "#24303f"; D.rr(z, 6, 8, 84, 76, 7); z.fill(); z.fillStyle = "#12261f"; D.rr(z, 11, 13, 74, 33, 4); z.fill(); z.fillStyle = "#7dffb0"; z.textAlign = "center"; z.textBaseline = "middle"; z.font = "800 " + (std || !bain || !dit ? 23 : 20.5) + "px Mulish, system-ui, sans-serif"; z.fillText(!bain ? "– – –" : dit ? sg(lu, dc) : "?", 48, 31); z.fillStyle = "#e9eef5"; z.beginPath(); z.arc(48, 65, 11, 0, 6.2832); z.fill(); z.fillStyle = "#24303f"; z.fillRect(46.6, 55, 2.8, 10); z.fillStyle = "#0b1118"; z.beginPath(); z.arc(20, 72, 5, 0, 6.2832); z.fill(); z.fillStyle = ROU; z.beginPath(); z.arc(76, 72, 5, 0, 6.2832); z.fill(); }); }]);
        /* râtelier : les six lames ; celle qu'on mesure manque */
        SHE_ORDER.forEach(function(m, i){ var a = -0.60 + i * 0.19, mm = SHE_M[m], co = dk ? D.mix(mm.met, "#22324c", 0.25) : mm.met; L.push([a + 0.095, 0.67, function(x){ Y.boite(x, a, 0.60, 0, 0.19, 0.14, 0.06, bois); if (m !== cur){ Y.boite(x, a + 0.025, 0.655, 0.04, 0.14, 0.03, 0.19, co); Y.plan(x, [a + 0.025, 0.685, 0.23], [0.14, 0, 0], [0, 0, -0.20], function(z){ z.scale(1 / 14, 1 / 20); z.fillStyle = m === "Ag" || m === "Ni" || m === "Zn" ? "#1b2636" : "#ffffff"; z.font = "900 9.4px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillText(m, 7, 8.4); }); var q = I3(a + 0.095, 0.67, 0.14); hit.push([m, q[0], q[1], Y.S * 0.082, Y.S * 0.14]); } }]); });
        Y.trie(ctx, L);
        /* arrivée de H₂, pont, fils : au-dessus des béchers */
        tuyau(ctx, Y, bez([-0.96, 0.34, 0.56], [-0.70, 0.40, 0.50], [-0.78, 0.14, 0.72], [PT - 0.115, 0.12, 0.66]), 0.034, dk ? "#d78a5a" : "#d9773f");
        tuyau(ctx, Y, pont.filter(function(z){ return z[2] >= 0.60; }), 0.085, vit, 0.92); var iK = I3(0, 0, 0), i;
        if (courant) for (i = 0; i < 7; i++){ var s1 = (i / 7 + ph * 0.10) % 1, k1 = sur(pont, lp, U > 0 ? s1 : 1 - s1), k2 = sur(pont, lp, U > 0 ? 1 - (s1 + 0.07) % 1 : (s1 + 0.07) % 1), e1 = I3(k1[0], k1[1], k1[2]), e2 = I3(k2[0], k2[1], k2[2]); D.disc(ctx, e1[0], e1[1] - 1.4, mob ? 2.2 : 2.9, "#8a4bc4"); D.disc(ctx, e2[0], e2[1] + 1.4, mob ? 2.2 : 2.9, "#1f9a62"); }
        var rouge = inv ? [PT, 0.12, 0.90] : [LA, 0.12, 0.82 + le]; tuyau(ctx, Y, inv ? bez([0.99, -0.34, 0.10], [1.10, -0.20, -0.02], [1.26, -0.28, 0.20], [1.15, -0.55, 0.52]).concat(bez([1.15, -0.55, 0.52], [1.02, -0.86, 0.88], [0.10, -0.10, 1.28], rouge)) : bez([0.99, -0.34, 0.10], [1.10, -0.02, -0.12], [1.16, 0.26, 0.52 + le * 0.6], rouge), 0.022, "#d43a2f"); if (inv) tuyau(ctx, Y, bez([0.72, -0.34, 0.10], [0.98, 0.00, -0.14], [1.16, 0.26, 0.50 + le * 0.6], noir), 0.022, nc);
        if (deb){ tuyau(ctx, Y, fil, 0.030, dk ? "#c98a55" : "#b9713a"); Y.tige(ctx, [-0.02, 0.12, CF], [0.22, 0.12, CF], 0.085, "#d9c39a"); [[0.02, "#7a4a2b"], [0.07, "#1b2636"], [0.12, "#c8372d"], [0.18, "#c9a04a"]].forEach(function(b){ var q = I3(b[0], 0.12, CF); ctx.save(); ctx.translate(q[0], q[1]); D.line(ctx, [[0, -0.040 * Y.S], [0, 0.040 * Y.S]], b[1], Math.max(2, 0.018 * Y.S)); ctx.restore(); });
          if (courant) for (i = 0; i < 15; i++){ var z1 = (i / 15 + ph * 0.075) % 1, w = sur(fil, lf, U > 0 ? z1 : 1 - z1); if (w[0] > -0.05 && w[0] < 0.25) continue; var q1 = I3(w[0], w[1], w[2]); D.disc(ctx, q1[0], q1[1], mob ? 3.2 : 4, "#8a5a00"); D.disc(ctx, q1[0], q1[1], mob ? 2.5 : 3.2, "#ffc61a"); } }
        /* pinces et pôles */
        [[PT, 0.88, U < 0], [LA, 0.83 + le, U > 0]].forEach(function(b){ Y.cyl(ctx, b[0], 0.12, b[1] - 0.03, 0.022, 0.06, "#8492a6"); });
      });
      if (courant && dit){ var f0 = I3(0.30, 0.12, CF + 0.14), f1 = I3(0.56, 0.12, CF + 0.14); if (U < 0){ var fz = f0; f0 = f1; f1 = fz; } var oc = dk ? "#ffc61a" : "#a86a00"; D.raw(ctx, function(){ D.arrow(ctx, f0[0], f0[1], f1[0], f1[1], oc, 2.6, 10); }); D.T(ctx, "e^{−}", (f0[0] + f1[0]) / 2 + 5, (f0[1] + f1[1]) / 2 - 14, {s:17, w:900, c:"#a86a00"}); }
      /* étiquettes : la référence, la lecture */
      var er = I3(BL[0], BL[1], 0.50), ts = mob ? 13.5 : 14.5; Q.tag(ctx, mob ? 66 : 73, mob ? 90 : 95, [[std ? "référence : 0 V" : "ici : " + sg(Eh, 3) + " V", "#0f7a5c", ts], ["H₂ " + D.nz(p2, 1) + " bar, pH " + D.nz(pH, 1), "#10305c", 13]], er[0] - RB * Y.rx * 0.80, er[1] - RB * Y.ry * 0.2, W);
      if (bain && dit){ var ev = I3(0.86, -0.35, 0.46); Q.tag(ctx, W - 58, mob ? 148 : 142, [[sg(lu, dc) + " V", colv(lu), mob ? 19 : 23]], ev[0], ev[1] - 2, W); }
      /* pôles, par-dessus les étiquettes */
      if (bain && dit) Q.scene(ctx, function(){ var a1 = I3(PT, 0.12, 0.98), a2 = I3(LA, 0.12, 0.96); pole(ctx, [a1[0] - (mob ? 15 : 17), a1[1] + (mob ? 3 : 0)], U < 0); pole(ctx, [a2[0] + 18, a2[1]], U > 0); });
      if (!SFA.studio) orb.conseil(ctx, 98, 404, T0);
      /* ---- carte : l'échelle des E°, la flèche part de la référence ---- */
      var x0 = 14, y0 = 424, w0 = W - 28; Q.carte(ctx, x0, y0, w0, H - y0 - 14); var XL = x0 + 26, XR = x0 + w0 - 26, X = function(v){ return XL + (v + 0.9) / 1.85 * (XR - XL); }, ya = y0 + 68, vu = on ? {Cu:t >= 6.6, Zn:t >= 13.1, Ag:t >= 19.7} : null, rest = on ? D.u(t, 20.9, 21.7) : 1;
      D.T(ctx, mob ? "échelle des E° (V)" : "échelle des potentiels standard E° (V)", x0 + 14, y0 + 17, {s:14, w:800, c:D.MUT, a:"left"}); D.line(ctx, [[XL - 12, ya], [XR + 12, ya]], "#9aa6b4", 2.4); D.arrow(ctx, XR + 4, ya, XR + 17, ya, "#9aa6b4", 2.4, 9);
      SHE_ORDER.forEach(function(m){ var al = !on || vu[m] ? 1 : vu.hasOwnProperty(m) ? 0 : rest, x = X(SHE_M[m].E), act = m === cur && bain && dit; if (al < 0.02) return; ctx.save(); ctx.globalAlpha *= al; if (act && !on) D.appel(ctx, x, ya, 8, colv(SHE_M[m].E), T0); D.raw(ctx, function(){ D.disc(ctx, x, ya, act ? 8 : 6, dk ? "#16243a" : "#ffffff"); D.disc(ctx, x, ya, act ? 6.4 : 4.6, act ? D.nt(ctx, colv(SHE_M[m].E)) : dk ? "#a3b3ca" : "#5f6b7a"); }); var bas = mob && m === "Ni" ? 17 : 0; if (bas) D.line(ctx, [[x, ya + 9], [x, ya + 28]], D.MUT, 1.2); D.T(ctx, m, x, ya + 20 + bas, {s:act ? 15.5 : 14, w:800, c:act ? colv(SHE_M[m].E) : D.INK}); ctx.restore(); hit.push([m, x, ya + 8, mob ? 9 : 13, 22]); });
      /* la référence : trait plus long, nom sur la deuxième ligne, loin de « Pb » */
      D.line(ctx, [[X(0), ya - 11], [X(0), ya + 28]], D.GREEN, 3); D.T(ctx, "H_{2} : 0", X(0), ya + 38, {s:14, w:900, c:D.GREEN});
      if (bain && dit){ var xa = X(std ? 0 : Eh), xb = X(M.E), s = xb > xa ? 1 : -1, yf = ya - 17; if (!std) D.line(ctx, [[xa, yf - 6], [xa, ya + 6]], D.GREEN, 2, [3, 3]); var ca = D.nt(ctx, colv(U)); D.raw(ctx, function(){ D.arrow(ctx, xa + s * 3, yf, xb, yf, ca, 3.6, 11); }); var lt = sg(U, dc) + " V", wt = D.tw(ctx, lt, 16.5, 900); D.T(ctx, lt, Math.abs(xb - xa) > wt + 30 ? (xa + xb) / 2 : D.clamp((xa + xb) / 2, x0 + 14 + wt / 2, x0 + w0 - 14 - wt / 2), yf - 14, {s:16.5, w:900, c:colv(U), halo:true}); }
      /* ce qui se passe sur chaque lame */
      var ry0 = y0 + 133, n = M.n > 1 ? M.n + " e^{−}" : "e^{−}", io = M.ion.replace("²⁺", "^{2+}").replace("⁺", "^{+}"), Lp = U > 0 ? "H_{2} → 2 H^{+} + 2 e^{−}" : "2 H^{+} + 2 e^{−} → H_{2}", Lm = U > 0 ? io + " + " + n + " → " + cur : cur + " → " + io + " + " + n, ox = ["oxydation", "réduction"]; D.line(ctx, [[x0 + 14, ry0 - 17], [x0 + w0 - 14, ry0 - 17]], "#dfe5ec", 1);
      [["platine", Lp, U > 0 ? 0 : 1, U < 0], [NOM[cur], Lm, U > 0 ? 1 : 0, U > 0]].forEach(function(r, j){ var y = ry0 + 2 + j * 25, fs = mob ? 14 : 15; D.T(ctx, r[0], x0 + 14, y, {s:fs, w:800, c:D.MUT, a:"left"}); var cx = mob ? x0 + 74 : x0 + 92; if (courant && dit){ D.T(ctx, r[1], cx, y, {s:fs + 0.6, w:800, c:D.INK, a:"left"}); D.T(ctx, ox[r[2]], x0 + w0 - 14, y, {s:14, w:800, c:r[3] ? ROU : BLE, a:"right"}); } else D.T(ctx, !bain ? "circuit ouvert" : dit ? "aucun courant" : "?", cx, y, {s:fs, w:700, c:D.MUT, a:"left"}); });
      G.hit = hit; V.end();
      /* ---- cases et note ---- */
      var vis = bain && dit; ro.set(0, std ? "0 V (standard)" : sg(Eh, 3) + " V"); ro.set(1, vis ? sg(lu, dc) + " V" : bain ? "?" : "circuit ouvert"); ro.set(2, vis ? (U > 0 ? M.nom : "l'électrode à H₂") : "?"); ro.set(3, !vis ? "?" : deb ? (U > 0 ? "oxydation de H₂" : "réduction de H⁺") : "rien (pas de courant)");
      var tx = !vis ? "L'électrode à hydrogène sert de zéro : par convention, E°(H⁺/H₂) = 0 V. Le voltmètre affichera donc directement le potentiel de l'autre électrode." : (std ? "Conditions standard : la lecture V − COM vaut E°(" + M.ion + "/" + cur + ") − 0 = <b>" + sg(M.E, 2) + " V</b>. " : "Hors conditions standard : E(H⁺/H₂) = −0,0592 × " + D.fx(pH, 1) + " − 0,0296 × log(" + D.fx(p2, 1) + ") = " + sg(Eh, 3) + " V. La f.é.m. vaut " + D.fx(M.E, 2) + " − (" + D.fx(Eh, 3) + ") = <b>" + sg(U, 3) + " V</b> : ce n'est plus E°. ") + (!deb ? "Circuit ouvert : aucun courant, le voltmètre lit la f.é.m." : U > 0 ? "Les électrons vont du platine vers " + M.nom + "." : "Les électrons vont " + M.de + " vers le platine, où H⁺ est réduit en H₂.") + (deb ? " Dans le pont salin, K⁺ (violet) va vers la cathode et NO₃⁻ (vert) vers l'anode." : "") + (inv ? " Bornes inversées : le voltmètre affiche l'opposé, E° ne change pas." : "") + " Lecture à 25 °C et à courant nul ; en débit, la tension aux bornes est un peu plus faible.";
      nt(tx, vis ? (std ? "ok" : "warn") : ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (dT.value) ph += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour = 1; } drive(demo.t); } else { var v = mS.value; if (v !== cur){ lev += dt * 1.6; if (lev >= 1){ lev = 1; cur = v; } } else lev = Math.max(0, lev - dt * 1.4); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 ch-electrode-hydrogene> */

})();
