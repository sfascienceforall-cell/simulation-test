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
/* Chimie BA1 · chimie organique (vague P3, lot OA) : fonctions dans de vrais médicaments, flèches courbes,
   préparation d'un magnésien, pont bromonium, ordre des étapes d'une synthèse aromatique.
   Simulations SFA originales ; la 3D est dessinée à la main sur un canevas 2D (projection perspective).
   Géométries : relaxées par un petit champ de forces SFA (longueurs et angles idéaux), arrondies au millième d'Å. */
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
/* trois directions d'un « parapluie » autour de l'axe u : demi-angle au sommet phi (109,47° = tétraèdre, 90° = plan) */
function umbrella(u, ref, phiDeg, ph){
  u = nrm(u);
  var e1 = ref ? sub(ref, mul(u, dot(ref, u))) : null;
  if (!e1 || len(e1) < 1e-3) e1 = perpTo(u);
  e1 = nrm(e1); var e2 = cross(u, e1), out = [], ph0 = ph || 0, cphi = Math.cos(phiDeg * DEG), sphi = Math.sin(phiDeg * DEG);
  for (var q = 0; q < 3; q++){ var p = ph0 + q * 2 * PI / 3; out.push(add(mul(u, cphi), mul(add(mul(e1, Math.cos(p)), mul(e2, Math.sin(p))), sphi))); }
  return out;
}

/* ---------- rendu ---------- */
function shade(hex, f){
  var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(r) + "," + q(g) + "," + q(b) + ")";
}
function rgba(hex, a){ var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")"; }
function mixHex(h1, h2, t){
  var a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16);
  function ch(s){ return Math.round(lerp((a >> s) & 255, (b >> s) & 255, clamp(t, 0, 1))); }
  return "#" + ((1 << 24) + (ch(16) << 16) + (ch(8) << 8) + ch(0)).toString(16).slice(1);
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
/* glisser = tourner la vue ; survol et toucher (sans glisser) transmis à o.hover / o.tap */
function viewCtl(c, st, o){
  o = o || {};
  c.pointer(function(type, p){
    if (type === "down"){ st.lx = p.x; st.ly = p.y; st.x0 = p.x; st.y0 = p.y; st.drag = true; st.moved = false; if (o.down && o.down(p)) { st.grab = true; } }
    else if (type === "drag" && st.lx != null){
      if (Math.hypot(p.x - st.x0, p.y - st.y0) > 5) st.moved = true;
      if (st.grab){ if (o.grabMove) o.grabMove(p); }
      else if (st.moved){ st.a += (p.x - st.lx) * 0.012; st.b = clamp(st.b + (p.y - st.ly) * 0.012, -1.45, 1.45); if (st.onview) st.onview(); }
      st.lx = p.x; st.ly = p.y;
    }
    else if (type === "move"){ if (o.hover) o.hover(p); }
    else if (type === "up"){
      if (!st.moved && o.tap) o.tap(p);
      if (st.grab && o.grabEnd) o.grabEnd(p);
      st.lx = null; st.drag = false; st.grab = false;
    }
  });
}
function rr(ctx, x, y, w, h, r){ ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
function label(ctx, s, x, y, o){
  o = o || {}; var size = o.size || 12;
  ctx.save(); ctx.font = (o.weight || 700) + " " + size + "px " + FONT; ctx.textAlign = o.align || "center"; ctx.textBaseline = "middle";
  if (o.alpha != null) ctx.globalAlpha = o.alpha;
  if (o.maxW){ var sz = size; while (sz > 9 && ctx.measureText(s).width > o.maxW){ sz -= 0.5; ctx.font = (o.weight || 700) + " " + sz + "px " + FONT; } size = sz; }
  var w = ctx.measureText(s).width;
  if (o.bg){
    var bw = w + 12, h = size + 8, bx = ctx.textAlign === "left" ? x - 6 : ctx.textAlign === "right" ? x - bw + 6 : x - bw / 2;
    ctx.fillStyle = o.bg; rr(ctx, bx, y - h / 2, bw, h, 7); ctx.fill();
    if (o.border){ ctx.strokeStyle = o.border; ctx.lineWidth = 1.2; ctx.stroke(); }
  }
  ctx.fillStyle = o.col || "#2c3a4e"; ctx.fillText(s, x, y); ctx.restore();
  return w;
}
function badge(ctx, x, y, t, col, a, r){
  if (a != null && a < 0.03) return;
  r = r || 8.5;
  ctx.save(); ctx.globalAlpha = a == null ? 1 : a; ctx.fillStyle = "#fff"; ctx.strokeStyle = col; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.font = "800 " + Math.round(r * (t.length > 1 ? 1.05 : 1.55)) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(t, x, y + 0.5); ctx.restore();
}
/* point d'une courbe de Bézier quadratique */
function qpt(x0, y0, cx, cy, x1, y1, t){ var u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; }
function qctrl(x0, y0, x1, y1, bend){ var mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1; return [mx - dy / L * bend, my + dx / L * bend]; }
/* flèche courbe (doublet) ; frac = portion tracée (0..1) */
function curly(ctx, x0, y0, x1, y1, bend, col, alpha, frac, lw){
  if (!(alpha > 0.03)) return;
  frac = frac == null ? 1 : frac; if (frac <= 0.01) return;
  var c = qctrl(x0, y0, x1, y1, bend), n = 28, q;
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw || 2.6; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(x0, y0);
  for (q = 1; q <= n; q++){ var p = qpt(x0, y0, c[0], c[1], x1, y1, q / n * frac); ctx.lineTo(p[0], p[1]); }
  ctx.stroke();
  if (frac > 0.97){
    var pe = qpt(x0, y0, c[0], c[1], x1, y1, 1), pb = qpt(x0, y0, c[0], c[1], x1, y1, 0.9), ang = Math.atan2(pe[1] - pb[1], pe[0] - pb[0]), hl = (lw || 2.6) * 4.6;
    ctx.beginPath(); ctx.moveTo(pe[0], pe[1]); ctx.lineTo(pe[0] - hl * Math.cos(ang - 0.42), pe[1] - hl * Math.sin(ang - 0.42)); ctx.lineTo(pe[0] - hl * Math.cos(ang + 0.42), pe[1] - hl * Math.sin(ang + 0.42)); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function trim(p, q, r0, r1){
  var dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1;
  return [p.x + dx / L * r0, p.y + dy / L * r0, q.x - dx / L * r1, q.y - dy / L * r1];
}
var EL = {C:["#4a5568", 0.40], H:["#e8edf3", 0.25], O:["#d6392f", 0.42], N:["#2f5fd0", 0.41], Br:["#9a2a1c", 0.60], Mg:["#7fae4f", 0.62], Cl:["#2fa84f", 0.52], Fe:["#b5651d", 0.52]};
function At(el, p, o){ var a = {el:el, p:p, col:EL[el][0], r:EL[el][1], alpha:1}; if (o) for (var q in o) a[q] = o[q]; return a; }
function bondDraw(ctx, p, q, b, sc, al){
  var dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1, ox = -dy / l, oy = dx / l;
  var w = Math.max(2.4, sc * 0.1) * ((p.s + q.s) / 2) * (b.w || 1);
  var o = b.o || 1, offs = o === 2 ? [-w * 0.85, w * 0.85] : o === 3 ? [-w * 1.35, 0, w * 1.35] : [0], lw = o === 1 ? w : w * 0.6;
  ctx.save(); ctx.globalAlpha = al; ctx.lineCap = "round";
  if (b.glow){ ctx.strokeStyle = b.glow; ctx.lineWidth = w * 3.2; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
  offs.forEach(function(of){
    var x0 = p.x + ox * of, y0 = p.y + oy * of, x1 = q.x + ox * of, y1 = q.y + oy * of;
    ctx.setLineDash(b.dash ? [lw * 1.5, lw * 1.3] : []);
    ctx.strokeStyle = b.col || "#7d8a9b"; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    if (!b.dash){ ctx.strokeStyle = "rgba(255,255,255,.38)"; ctx.lineWidth = lw * 0.32; ctx.beginPath(); ctx.moveTo(x0 - ox * lw * 0.2, y0 - oy * lw * 0.2); ctx.lineTo(x1 - ox * lw * 0.2, y1 - oy * lw * 0.2); ctx.stroke(); }
  });
  ctx.restore();
}
/* scène 3D : atomes {el,p,col,r,alpha,lab,glow,badge,badgeCol,badgeA}, liaisons {a,b,o,alpha,dash,col,glow}, extra : [{z,f}] */
function drawScene(c, V, atoms, bonds, extra){
  var ctx = c.ctx, items = (extra || []).slice();
  var pr = atoms.map(function(a){ return proj3(a.p, V.st, V.sc, V.cx, V.cy); });
  atoms.forEach(function(a, i){ pr[i].r = Math.max(a.el === "H" ? 3.2 : 5, a.r * V.sc * 0.8 * pr[i].s * (a.big || 1)); });
  bonds.forEach(function(b){
    var A1 = atoms[b.a], B1 = atoms[b.b], p = pr[b.a], q = pr[b.b];
    var al = (b.alpha == null ? 1 : b.alpha) * Math.min(A1.alpha, B1.alpha); if (al < 0.03) return;
    items.push({z:(p.z + q.z) / 2 - 0.05, f:function(){ bondDraw(ctx, p, q, b, V.sc, al); }});
  });
  atoms.forEach(function(a, i){
    if (a.alpha < 0.03) return;
    var p = pr[i], r = p.r;
    items.push({z:p.z, f:function(){
      if (a.glow){ var g = ctx.createRadialGradient(p.x, p.y, r * 0.5, p.x, p.y, r * 2.6); g.addColorStop(0, a.glow); g.addColorStop(1, "rgba(255,255,255,0)"); ctx.save(); ctx.globalAlpha = a.alpha; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 2.6, 0, 7); ctx.fill(); ctx.restore(); }
      ball(ctx, p.x, p.y, r, a.col, a.alpha);
      if (a.ring){ ctx.save(); ctx.globalAlpha = a.alpha; ctx.strokeStyle = a.ring; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(p.x, p.y, r + 2.5, 0, 7); ctx.stroke(); ctx.restore(); }
      if (a.lab && r > 7.5){
        ctx.save(); ctx.globalAlpha = a.alpha; ctx.font = "800 " + Math.round(clamp(r * 0.95, 9, 15)) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.lineWidth = 3; ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.strokeText(a.lab, p.x, p.y); ctx.fillStyle = "#fff"; ctx.fillText(a.lab, p.x, p.y); ctx.restore();
      }
      if (a.badge) badge(ctx, p.x + r * 0.85, p.y - r * 0.85, a.badge, a.badgeCol || "#c0392b", (a.badgeA == null ? 1 : a.badgeA) * a.alpha, a.badgeR || (a.badge.length > 1 ? 9.5 : 8));
    }});
  });
  items.sort(function(x, y){ return x.z - y.z; });
  items.forEach(function(it){ it.f(); });
  return pr;
}
/* cadrage : échelle et centre pour que tous les points (rotés) tiennent dans la boîte [x0,y0,w,h] */
function fitBox(pts, st, box, pad){
  var bx0 = 1e9, bx1 = -1e9, by0 = 1e9, by1 = -1e9;
  pts.forEach(function(p){ var r = rot3(p, st.a, st.b); bx0 = Math.min(bx0, r[0]); bx1 = Math.max(bx1, r[0]); by0 = Math.min(by0, r[1]); by1 = Math.max(by1, r[1]); });
  pad = pad == null ? 1.2 : pad;
  var sc = Math.min(box.w / (bx1 - bx0 + pad), box.h / (by1 - by0 + pad));
  return {sc:sc, mx:(bx0 + bx1) / 2, my:(by0 + by1) / 2};
}
/* rayon englobant (indépendant de la vue) : cadrage stable pendant la rotation */
function radius(pts){ var c = [0, 0, 0]; pts.forEach(function(p){ c = add(c, p); }); c = mul(c, 1 / pts.length); var r = 0; pts.forEach(function(p){ r = Math.max(r, len(sub(p, c))); }); return {c:c, r:r}; }
function F2(x, d){ return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d).replace(".", ","); }
function sub2(s){ return String(s).replace(/(\d)/g, function(m){ return "₀₁₂₃₄₅₆₇₈₉"[+m]; }); }
function phoneRatio(c, big, small, lim){
  var r0 = c.resize;
  c.resize = function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; if (!(w > 0)) w = 600; c.ratio = w < (lim || 480) ? small : big; r0(); };
  c.resize();
}
/* chiralité : R ou S à partir des positions (p4 = priorité la plus basse, vers l'arrière) */
function cipRS(c, p1, p2, p3, p4){ var tri = cross(sub(p2, p1), sub(p3, p1)); return dot(tri, sub(p4, c)) > 0 ? "R" : "S"; }
var MA = {C:12.011, H:1.008, N:14.007, O:15.999, Br:79.904, Mg:24.305};
function molM(el){ var m = 0; for (var q in el) m += el[q] * MA[q]; return m; }
var DRUG_GEO = {
 para:{el:"CCCCCCNCOCOHHHHHHHHH", p:[[0.302,-0.26,0.0],[-0.517,0.858,0.001],[-1.909,0.717,-0.003],[-2.486,-0.548,-0.008],[-1.671,-1.678,-0.009],[-0.288,-1.535,-0.005],[1.707,-0.239,0.004],[2.524,0.826,0.009],[2.151,1.972,0.011],[4.023,0.575,0.012],[-3.837,-0.687,-0.012],[-0.125,1.872,0.005],[-2.538,1.606,-0.002],[-2.119,-2.671,-0.013],[0.355,-2.414,-0.006],[2.167,-1.156,0.002],[4.285,0.004,0.9],[4.542,1.532,0.019],[4.291,0.015,-0.882],[-4.24,0.184,-0.01]], b:[[0,1,2],[1,2,1],[2,3,2],[3,4,1],[4,5,2],[5,0,1],[0,6,1],[6,7,1],[7,8,2],[7,9,1],[3,10,1],[1,11,1],[2,12,1],[4,13,1],[5,14,1],[6,15,1],[9,16,1],[9,17,1],[9,18,1],[10,19,1]], g:{"ring":[0,1,2,3,4,5],"amide":[6,7,8],"me":[9],"phenol":[10]}},
 aspi:{el:"CCCCCCCOOOCOCHHHHHHHH", p:[[0.049,-0.527,0.397],[-0.933,0.388,0.036],[-2.16,-0.094,-0.444],[-2.401,-1.458,-0.561],[-1.411,-2.368,-0.197],[-0.191,-1.902,0.28],[-0.763,1.859,0.128],[0.264,2.359,0.531],[-1.772,2.664,-0.244],[1.271,-0.167,0.872],[2.326,-0.295,0.023],[2.733,-1.395,-0.275],[2.989,0.936,-0.548],[-2.933,0.621,-0.727],[-3.359,-1.816,-0.935],[-1.593,-3.438,-0.287],[0.59,-2.605,0.567],[-1.552,3.587,-0.143],[3.775,1.272,0.129],[2.248,1.726,-0.665],[3.422,0.697,-1.519]], b:[[0,1,2],[1,2,1],[2,3,2],[3,4,1],[4,5,2],[5,0,1],[1,6,1],[6,7,2],[6,8,1],[0,9,1],[9,10,1],[10,11,2],[10,12,1],[2,13,1],[3,14,1],[4,15,1],[5,16,1],[8,17,1],[12,18,1],[12,19,1],[12,20,1]], g:{"ring":[0,1,2,3,4,5],"acide":[6,7,8],"ester":[9,10,11],"me":[12]}},
 adre:{el:"CCCCCCCOCNCOOHHHHHHHHHHHHH", p:[[0.145,0.148,-0.123],[-0.586,1.335,-0.167],[-1.98,1.317,-0.08],[-2.647,0.104,0.053],[-1.917,-1.087,0.098],[-0.528,-1.063,0.01],[1.649,0.218,-0.222],[2.143,1.111,0.784],[2.29,-1.156,-0.034],[3.74,-1.061,-0.263],[4.342,-2.388,-0.072],[-2.651,2.499,-0.127],[-4.001,0.023,0.143],[-0.065,2.287,-0.271],[-2.441,-2.036,0.202],[0.033,-1.997,0.046],[1.924,0.609,-1.205],[2.898,1.582,0.423],[2.107,-1.509,0.981],[1.859,-1.861,-0.746],[3.902,-0.76,-1.213],[3.596,-3.158,-0.268],[4.699,-2.48,0.954],[5.179,-2.51,-0.759],[-2.025,3.219,-0.22],[-4.381,0.9,0.1]], b:[[0,1,2],[1,2,1],[2,3,2],[3,4,1],[4,5,2],[5,0,1],[0,6,1],[6,7,1],[6,8,1],[8,9,1],[9,10,1],[2,11,1],[3,12,1],[1,13,1],[4,14,1],[5,15,1],[6,16,1],[7,17,1],[8,18,1],[8,19,1],[9,20,1],[10,21,1],[10,22,1],[10,23,1],[11,24,1],[12,25,1]], g:{"ring":[0,1,2,3,4,5],"alcool":[7],"c1":[6],"c2":[8],"amine":[9],"me":[10],"ph1":[11],"ph2":[12]}},
 ibu:{el:"CCCCCCCCCOOCCCCHHHHHHHHHHHHHHHHHH", p:[[1.173,-0.308,-0.349],[0.535,0.739,0.319],[-0.831,0.677,0.583],[-1.569,-0.434,0.18],[-0.938,-1.482,-0.487],[0.429,-1.417,-0.75],[2.653,-0.227,-0.629],[3.248,-1.619,-0.846],[3.365,0.429,0.536],[3.288,-0.084,1.63],[4.058,1.552,0.329],[-3.049,-0.503,0.466],[-3.705,0.825,0.083],[-5.212,0.74,0.331],[-3.447,1.113,-1.397],[1.111,1.608,0.633],[-1.323,1.497,1.105],[-1.513,-2.352,-0.802],[0.92,-2.238,-1.272],[2.817,0.376,-1.525],[2.929,-2.28,-0.04],[4.336,-1.552,-0.851],[2.904,-2.018,-1.8],[4.46,1.868,1.137],[-3.206,-0.692,1.528],[-3.495,-1.309,-0.116],[-3.282,1.627,0.689],[-5.626,1.745,0.403],[-5.397,0.203,1.262],[-5.687,0.21,-0.494],[-3.006,0.234,-1.867],[-2.763,1.957,-1.489],[-4.389,1.354,-1.89]], b:[[0,1,2],[1,2,1],[2,3,2],[3,4,1],[4,5,2],[5,0,1],[0,6,1],[6,7,1],[6,8,1],[8,9,2],[8,10,1],[3,11,1],[11,12,1],[12,13,1],[12,14,1],[1,15,1],[2,16,1],[4,17,1],[5,18,1],[6,19,1],[7,20,1],[7,21,1],[7,22,1],[10,23,1],[11,24,1],[11,25,1],[12,26,1],[13,27,1],[13,28,1],[13,29,1],[14,30,1],[14,31,1],[14,32,1]], g:{"ring":[0,1,2,3,4,5],"ca":[6],"me1":[7],"acide":[8,9,10],"cb":[11],"cc":[12],"mi":[13,14]}},
};

/* ====================================================================== */
/* 1. Les fonctions dans de vrais médicaments (3D)                         */
/* ====================================================================== */
var RANKS = ["Acide carboxylique", "Ester", "Amide", "Aldéhyde", "Cétone", "Alcool ou phénol", "Amine"];
var GCOL = {1:"#d4471f", 2:"#8e44ad", 3:"#2a6fdb", 4:"#c27c0e", 5:"#b8860b", 6:"#1f9d55", 7:"#0e8f9e", 0:"#8a6d3b"};
var DRUGS = [
  {k:"para", nom:"Paracétamol", box:"PARACÉTAMOL", dose:"500 mg · comprimés", obj:"comprime", iupac:"N-(4-hydroxyphényl)éthanamide",
   el:{C:8, H:9, N:1, O:2}, use:"antidouleur et antipyrétique (fait baisser la fièvre)", chir:"aucun carbone asymétrique : molécule achirale",
   main:3, lad:{3:"suffixe « -amide » (groupe principal)", 6:"préfixe « hydroxy- »"},
   groups:[
    {at:["amide"], rank:3, n:"Amide (secondaire)", d:"–NH–CO– : N lié au C=O. C'est le groupe le plus prioritaire de la molécule : il donne le suffixe « -amide »."},
    {at:["phenol"], rank:6, n:"Phénol", d:"–OH porté directement par le cycle benzénique : il ne donne qu'un préfixe, « hydroxy- », car l'amide est prioritaire."},
    {at:["ring"], rank:0, n:"Cycle benzénique", d:"Le noyau aromatique est le squelette, pas un groupe caractéristique : il n'a pas de rang de priorité."},
    {at:["me"], rank:0, n:"Méthyle (squelette)", d:"Le CH₃ fait partie de la chaîne de l'amide : 2 carbones, d'où « éthanamide »."}]},
  {k:"aspi", nom:"Aspirine", box:"ASPIRINE", dose:"500 mg · comprimés", obj:"comprime", iupac:"acide 2-(acétyloxy)benzoïque",
   el:{C:9, H:8, O:4}, use:"anti-inflammatoire, antidouleur, et antiagrégant plaquettaire à faible dose", chir:"aucun carbone asymétrique : molécule achirale",
   main:1, lad:{1:"« acide …oïque » (groupe principal)", 2:"préfixe « acétyloxy- »"},
   groups:[
    {at:["acide"], rank:1, n:"Acide carboxylique", d:"–COOH : le plus prioritaire de tous. Le cycle qui le porte devient « acide benzoïque »."},
    {at:["ester"], rank:2, n:"Ester", d:"–O–CO– : un ester de phénol. Moins prioritaire que l'acide, il devient le préfixe « acétyloxy- »."},
    {at:["ring"], rank:0, n:"Cycle benzénique", d:"Squelette aromatique : pas de rang de priorité. Les deux groupes sont en ortho (positions 1 et 2)."},
    {at:["me"], rank:0, n:"Méthyle (squelette)", d:"Le CH₃ de l'acétyle : 2 carbones avec le C=O, d'où « acétyl- » (éthanoyl-)."}]},
  {k:"adre", nom:"Adrénaline", box:"ADRÉNALINE", dose:"stylo auto-injecteur", obj:"stylo", iupac:"4-[1-hydroxy-2-(méthylamino)éthyl]benzène-1,2-diol",
   el:{C:9, H:13, N:1, O:3}, use:"hormone du stress ; injectée en urgence contre le choc allergique", chir:"un carbone asymétrique (celui qui porte l'OH de la chaîne) ; le modèle est la (R)-adrénaline, la forme naturelle",
   main:6, lad:{6:"suffixe « -diol » + préfixe « hydroxy- »", 7:"préfixe « méthylamino- »"},
   groups:[
    {at:["ph1", "ph2"], rank:6, n:"Deux phénols", d:"Deux –OH sur le cycle (positions 1 et 2) : ce sont eux qui donnent le suffixe « benzène-1,2-diol »."},
    {at:["alcool"], rank:6, n:"Alcool secondaire", d:"–OH sur un carbone lié à deux autres carbones. Même rang que les phénols, mais sur la chaîne : préfixe « hydroxy- »."},
    {at:["amine"], rank:7, n:"Amine secondaire", d:"N lié à deux carbones et un H. Les amines sont moins prioritaires que les alcools : préfixe « méthylamino- »."},
    {at:["ring"], rank:0, n:"Cycle benzénique", d:"Squelette aromatique (le « benzène » du nom). Pas de rang de priorité."},
    {at:["c1", "c2", "me"], rank:0, n:"Chaîne carbonée", d:"C1 porte l'OH : il est asymétrique (4 groupes différents). L'adrénaline naturelle est (R)."}]},
  {k:"ibu", nom:"Ibuprofène", box:"IBUPROFÈNE", dose:"400 mg · comprimés", obj:"comprime", iupac:"acide 2-[4-(2-méthylpropyl)phényl]propanoïque",
   el:{C:13, H:18, O:2}, use:"anti-inflammatoire non stéroïdien (AINS), antidouleur", chir:"un carbone asymétrique (C2 de la chaîne) ; le modèle est la forme (S), la plus active (le médicament est vendu en mélange racémique)",
   main:1, lad:{1:"« acide …oïque » (groupe principal)"},
   groups:[
    {at:["acide"], rank:1, n:"Acide carboxylique", d:"–COOH : le seul groupe caractéristique, il donne « acide …propanoïque » (3 C, en comptant le C de COOH)."},
    {at:["ring"], rank:0, n:"Cycle benzénique", d:"Le cycle est ici un substituant de la chaîne : « phényl »."},
    {at:["ca", "me1"], rank:0, n:"Chaîne propanoïque", d:"Le C2 porte H, CH₃, COOH et le cycle : il est asymétrique. La forme (S) est la plus active."},
    {at:["cb", "cc", "mi"], rank:0, n:"2-Méthylpropyle", d:"Chaîne ramifiée de 4 C (isobutyle) : un groupe alkyle, sans rang de priorité."}]}
];
DRUGS.forEach(function(D){
  var G = DRUG_GEO[D.k], els = G.el.split(""), n = els.length, i;
  D.atoms = []; for (i = 0; i < n; i++) D.atoms.push({el:els[i], p:G.p[i]});
  D.bonds = G.b.map(function(b){ return {a:b[0], b:b[1], o:b[2]}; });
  D.gOf = []; for (i = 0; i < n; i++) D.gOf.push(-1);
  D.groups.forEach(function(g, gi){ g.ix = []; g.at.forEach(function(key){ G.g[key].forEach(function(ix){ g.ix.push(ix); D.gOf[ix] = gi; }); }); });
  /* les H suivent le groupe de leur atome lourd */
  D.bonds.forEach(function(b){ [[b.a, b.b], [b.b, b.a]].forEach(function(pq){ if (els[pq[1]] === "H" && D.gOf[pq[0]] >= 0 && D.gOf[pq[1]] < 0){ D.gOf[pq[1]] = D.gOf[pq[0]]; D.groups[D.gOf[pq[0]]].ix.push(pq[1]); } }); });
  D.cnt = {}; els.forEach(function(e){ D.cnt[e] = (D.cnt[e] || 0) + 1; });
  D.R = radius(D.atoms.map(function(a){ return a.p; }));
  /* visite guidée : groupes caractéristiques d'abord (par rang), puis le squelette */
  D.tour = D.groups.map(function(g, gi){ return gi; }).sort(function(x, y){ var a = D.groups[x].rank || 99, b = D.groups[y].rank || 99; return a - b || x - y; });
});
function fmla(cnt){ return ["C", "H", "N", "O"].map(function(e){ return cnt[e] ? e + (cnt[e] > 1 ? sub2(cnt[e]) : "") : ""; }).join(""); }

function pharmacy(ctx, W, H, t, D){
  var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#f2f7f5"); g.addColorStop(1, "#dce8e4"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  /* étagères du fond (floues, pâles) */
  var cols = ["#e8b4a6", "#a9c7e8", "#c9e0b5", "#f0d79a", "#d3bce6", "#b5dcd8"], y0s = [H * 0.20, H * 0.47];
  ctx.save(); ctx.globalAlpha = 0.55;
  y0s.forEach(function(ys, si){
    ctx.fillStyle = "#c9b79a"; ctx.fillRect(0, ys, W, 7); ctx.fillStyle = "rgba(60,40,20,.12)"; ctx.fillRect(0, ys + 7, W, 5);
    var x = 8 + si * 13, k = si * 3;
    while (x < W - 10){
      var bw = 22 + ((k * 37) % 19), bh = 34 + ((k * 23) % 22), cc = cols[k % cols.length];
      var gb = ctx.createLinearGradient(x, 0, x + bw, 0); gb.addColorStop(0, shade(cc, 0.25)); gb.addColorStop(1, shade(cc, -0.18));
      ctx.fillStyle = gb; ctx.fillRect(x, ys - bh, bw, bh); ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(x + 3, ys - bh * 0.62, bw - 6, bh * 0.22);
      x += bw + 4 + ((k * 11) % 6); k++;
    }
  });
  ctx.restore();
  /* croix verte de pharmacie (enseigne lumineuse) */
  var cs = Math.min(W, H) * 0.05, cxx = W - cs * 1.9, cyy = cs * 1.8, pul = 0.75 + 0.25 * Math.sin(t * 2.2);
  ctx.save(); ctx.shadowColor = "rgba(40,190,90," + (0.8 * pul).toFixed(2) + ")"; ctx.shadowBlur = 16;
  var gc = ctx.createLinearGradient(cxx - cs, cyy - cs, cxx + cs, cyy + cs); gc.addColorStop(0, "#5fe08a"); gc.addColorStop(1, "#1b9e4b");
  ctx.fillStyle = gc; ctx.fillRect(cxx - cs * 0.33, cyy - cs, cs * 0.66, cs * 2); ctx.fillRect(cxx - cs, cyy - cs * 0.33, cs * 2, cs * 0.66); ctx.restore();
  /* faisceau de lumière sur la molécule */
  var sp = ctx.createRadialGradient(W * 0.5, H * 0.42, 10, W * 0.5, H * 0.45, Math.max(W, H) * 0.5);
  sp.addColorStop(0, "rgba(255,255,255,.92)"); sp.addColorStop(0.6, "rgba(255,255,255,.45)"); sp.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = sp; ctx.fillRect(0, 0, W, H);
  /* comptoir */
  var cy = H * 0.79;
  var gt = ctx.createLinearGradient(0, cy, 0, cy + 12); gt.addColorStop(0, "#d9b98c"); gt.addColorStop(1, "#a9824f"); ctx.fillStyle = gt; ctx.fillRect(0, cy, W, 12);
  var gf = ctx.createLinearGradient(0, cy + 12, 0, H); gf.addColorStop(0, "#fdfdfb"); gf.addColorStop(1, "#dfe3e0"); ctx.fillStyle = gf; ctx.fillRect(0, cy + 12, W, H - cy - 12);
  ctx.fillStyle = "rgba(27,158,75,.85)"; ctx.fillRect(0, cy + 12, W, 4);
  /* ombre de la molécule sur le comptoir */
  ctx.save(); ctx.fillStyle = "rgba(15,27,45,.10)"; ctx.beginPath(); ctx.ellipse(W * 0.5, cy + 3, W * 0.3, 6, 0, 0, 7); ctx.fill(); ctx.restore();
  /* boîte du médicament (en volume) */
  var bw = Math.min(W * 0.24, 130), bh = bw * 0.42, bd = bw * 0.22, bx = 12, by = cy - bh + 2;
  ctx.save();
  ctx.fillStyle = "rgba(15,27,45,.14)"; ctx.beginPath(); ctx.ellipse(bx + bw * 0.6, cy + 2, bw * 0.62, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#e9eef2"; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + bd, by - bd * 0.5); ctx.lineTo(bx + bw + bd, by - bd * 0.5); ctx.lineTo(bx + bw, by); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#c8d1d9"; ctx.beginPath(); ctx.moveTo(bx + bw, by); ctx.lineTo(bx + bw + bd, by - bd * 0.5); ctx.lineTo(bx + bw + bd, by + bh - bd * 0.5); ctx.lineTo(bx + bw, by + bh); ctx.closePath(); ctx.fill();
  var gfr = ctx.createLinearGradient(bx, by, bx, by + bh); gfr.addColorStop(0, "#ffffff"); gfr.addColorStop(1, "#eef2f5"); ctx.fillStyle = gfr; ctx.fillRect(bx, by, bw, bh);
  ctx.fillStyle = GCOL[D.main]; ctx.fillRect(bx, by + bh * 0.70, bw, bh * 0.30);
  ctx.restore();
  label(ctx, D.box, bx + bw / 2, by + bh * 0.28, {size:Math.max(8.5, bw * 0.095), weight:800, col:"#13233a", maxW:bw - 8});
  label(ctx, D.dose, bx + bw / 2, by + bh * 0.85, {size:Math.max(8.5, bw * 0.068), weight:700, col:"#fff", maxW:bw - 6});
  /* objet : comprimé sécable ou stylo auto-injecteur */
  var ox = W - Math.min(W * 0.16, 80), oy = cy - 2;
  ctx.save();
  if (D.obj === "comprime"){
    var rw = Math.min(W * 0.055, 26);
    ctx.fillStyle = "rgba(15,27,45,.16)"; ctx.beginPath(); ctx.ellipse(ox, oy + 3, rw * 1.05, rw * 0.32, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#d7dde3"; ctx.beginPath(); ctx.ellipse(ox, oy, rw, rw * 0.36, 0, 0, PI); ctx.fill(); ctx.fillRect(ox - rw, oy - rw * 0.14, rw * 2, rw * 0.14);
    var gp = ctx.createRadialGradient(ox - rw * 0.3, oy - rw * 0.3, 2, ox, oy - rw * 0.14, rw); gp.addColorStop(0, "#ffffff"); gp.addColorStop(1, "#e6eaee");
    ctx.fillStyle = gp; ctx.beginPath(); ctx.ellipse(ox, oy - rw * 0.14, rw, rw * 0.36, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = "#b9c2cb"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(ox - rw * 0.8, oy - rw * 0.14); ctx.lineTo(ox + rw * 0.8, oy - rw * 0.14); ctx.stroke();
  } else {
    var pl = Math.min(W * 0.2, 96), ph2 = pl * 0.16;
    ctx.translate(ox - pl * 0.45, oy - ph2 * 0.7); ctx.rotate(-0.12);
    ctx.fillStyle = "rgba(15,27,45,.16)"; ctx.fillRect(4, ph2 * 0.9, pl, 4);
    var gs = ctx.createLinearGradient(0, 0, 0, ph2); gs.addColorStop(0, "#ffe27a"); gs.addColorStop(1, "#d9a520"); ctx.fillStyle = gs; rr(ctx, 0, 0, pl * 0.72, ph2, ph2 / 2); ctx.fill();
    var gs2 = ctx.createLinearGradient(0, 0, 0, ph2); gs2.addColorStop(0, "#ff8a6a"); gs2.addColorStop(1, "#c8432a"); ctx.fillStyle = gs2; rr(ctx, pl * 0.70, ph2 * 0.08, pl * 0.30, ph2 * 0.84, ph2 * 0.4); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(pl * 0.08, ph2 * 0.2, pl * 0.5, ph2 * 0.14);
  }
  ctx.restore();
}

SFA.sim({
  id:"org-fonctions-medicaments-3d", ch:"L15", tag:"Groupes caractéristiques",
  titre:"Les fonctions dans de vrais médicaments",
  resume:"Paracétamol, aspirine, adrénaline et ibuprofène en 3D : survole un atome et le groupe caractéristique qui le contient s'allume, avec son nom et son rang de priorité.",
  but:"Choisis un médicament. Il tourne en 3D au-dessus du comptoir de la pharmacie, et une visite guidée allume ses groupes un par un. Survole (ou touche) un atome : tout son groupe s'allume, avec son nom, son rang dans l'ordre de priorité et ce qu'il devient dans le nom (suffixe ou préfixe). L'échelle sous la scène montre les groupes présents. Glisse sur la molécule pour la tourner.",
  aRetenir:"Ordre de priorité (simplifié) : acide carboxylique > ester > amide > aldéhyde > cétone > alcool/phénol > amine. Le groupe le plus prioritaire donne le suffixe (acide …oïque, -amide, -ol…) ; tous les autres deviennent des préfixes (hydroxy-, amino-, acétyloxy-…). Le cycle benzénique et les chaînes carbonées forment le squelette : ce ne sont pas des groupes caractéristiques. Un phénol est un –OH porté par le cycle, un alcool un –OH porté par un carbone sp³.",
  piege:"Ne confonds pas ester et acide : dans l'aspirine, le –O–CO–CH₃ n'a pas de H acide, c'est un ester ; seul le –COOH est un acide. Le –NH–CO– du paracétamol est un amide, pas une amine suivie d'une cétone : un C=O lié à N forme un seul groupe. Et un –OH sur un cycle benzénique n'est pas un alcool : c'est un phénol (plus acide).",
  build:function(k, S){
    var c = k.canvas(0, {ratio:0.9}); phoneRatio(c, 0.9, 1.16);
    var gL = k.canvas(178);
    var st = {a:0, b:0.28, spin:true, t:0, ts:0, hov:-1, sel:-1, tourT:0, tourI:0, pr:null};
    viewCtl(c, st, {
      hover:function(p){ var i = pick(p); st.hov = i; c.cv.style.cursor = i >= 0 ? "pointer" : "grab"; },
      tap:function(p){ var i = pick(p); st.sel = i >= 0 && i !== st.sel ? i : -1; }
    });
    st.onview = function(){ st.spin = false; spinT.set(false); };
    c.cv.addEventListener("pointerleave", function(){ st.hov = -1; });
    var dS = k.seg("Médicament", DRUGS.map(function(D, i){ return [String(i), D.nom]; }), "0", function(){ st.sel = -1; st.hov = -1; st.tourI = 0; st.tourT = 0; st.cur = null; });
    var tourT = k.toggle("Visite guidée des groupes", true);
    var hT = k.toggle("Afficher les hydrogènes", true);
    var spinT = k.toggle("Rotation automatique", true, function(v){ st.spin = v; });
    var ro = k.readouts(["Groupe éclairé", "Rang de priorité", "Groupe principal → nom", "Nom IUPAC", "Formule brute · M"]);
    var nt = k.note("", "ok");
    function cur(){ return DRUGS[+dS.value] || DRUGS[0]; }
    function pick(p){
      if (!st.pr) return -1;
      var D = cur(), best = -1, bd = 1e9;
      st.pr.forEach(function(q, i){ if (!hT.value && D.atoms[i].el === "H") return; var d = Math.hypot(q.x - p.x, q.y - p.y); if (d < q.r + 6 && d - q.r < bd){ bd = d - q.r; best = i; } });
      return best >= 0 ? D.gOf[best] : -1;
    }
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.spin && !st.drag){ st.ts += dt; st.a = 0.62 * Math.sin(st.ts * 0.34); st.b = 0.28 + 0.24 * Math.sin(st.ts * 0.23); }
      st.tourT += dt; var D = cur();
      if (st.tourT > 3.2){ st.tourT = 0; st.tourI = (st.tourI + 1) % D.tour.length; }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var D = cur(), ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, t = st.t;
      c.clear(); pharmacy(ctx, W, H, t, D);
      var act = st.sel >= 0 ? st.sel : st.hov >= 0 ? st.hov : tourT.value ? D.tour[st.tourI] : -1;
      var G = act >= 0 ? D.groups[act] : null, gc = G ? GCOL[G.rank] : null, pulse = 0.6 + 0.4 * Math.sin(t * 4);
      var top = ph ? 74 : 74, bot = H * 0.79 - 6;
      var P0 = D.atoms.filter(function(a){ return hT.value || a.el !== "H"; }).map(function(a){ return sub(a.p, D.R.c); });
      var fb = fitBox(P0, st, {w:W - 28, h:bot - top}, 1.3);
      if (st.cur !== D){ st.cur = D; st.sc = fb.sc; st.mx = fb.mx; st.my = fb.my; }
      st.sc += (fb.sc - st.sc) * 0.06; st.mx += (fb.mx - st.mx) * 0.06; st.my += (fb.my - st.my) * 0.06;
      var sc = Math.min(st.sc, W * 0.16), V = {st:st, sc:sc, cx:W * 0.5 - st.mx * sc, cy:(top + bot) / 2 + st.my * sc};
      var atoms = D.atoms.map(function(a, i){
        var o = {alpha:(!hT.value && a.el === "H") ? 0 : 1};
        if (a.el === "C" || a.el === "N" || a.el === "O") o.lab = a.el === "C" ? "" : a.el;
        if (G){
          if (D.gOf[i] === act){ o.glow = rgba(gc, (0.55 + 0.35 * pulse).toFixed(3)); o.ring = gc; }
          else if (o.alpha) o.alpha = 0.55;
        }
        return At(a.el, sub(a.p, D.R.c), o);
      });
      var bonds = D.bonds.map(function(b){
        var o = {a:b.a, b:b.b, o:b.o};
        if (G && D.gOf[b.a] === act && D.gOf[b.b] === act) o.glow = rgba(gc, 0.35);
        return o;
      });
      st.pr = drawScene(c, V, atoms, bonds);
      /* étiquette du groupe, au-dessus de son centre */
      if (G){
        var mx = 0, my = 0, mn = 1e9, nn = 0;
        G.ix.forEach(function(i){ if (!hT.value && D.atoms[i].el === "H") return; mx += st.pr[i].x; my += st.pr[i].y; mn = Math.min(mn, st.pr[i].y - st.pr[i].r); nn++; });
        mx /= nn; my /= nn;
        var tx = G.n + (G.rank ? "  ·  rang " + G.rank + " sur 7" : "  ·  squelette"), fs = ph ? 11.5 : 13;
        ctx.save(); ctx.font = "800 " + fs + "px " + FONT; var tw = ctx.measureText(tx).width + 14; ctx.restore();
        var lx = clamp(mx, tw / 2 + 6, W - tw / 2 - 6), ly = clamp(mn - 18, top - 4, bot - 10);
        ctx.save(); ctx.strokeStyle = rgba(gc, 0.7); ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(lx, ly + 10); ctx.lineTo(mx, my); ctx.stroke(); ctx.restore();
        label(ctx, tx, lx, ly, {size:fs, weight:800, col:"#fff", bg:gc});
      }
      /* bandeau du haut : nom du médicament */
      label(ctx, D.nom, 12, 18, {size:ph ? 15 : 17, weight:800, align:"left", col:"#13233a", bg:"rgba(255,255,255,.88)"});
      label(ctx, D.use, 12, 42, {size:ph ? 10.5 : 11.5, weight:600, align:"left", col:"#4b5a6c", maxW:W - (ph ? 70 : 90)});
      var hint = st.sel >= 0 ? "touche ailleurs pour libérer le groupe" : (ph ? "touche un atome · glisse pour tourner" : "survole un atome · glisse pour tourner");
      var fy = H * 0.79 + 16, fh = H - fy;
      label(ctx, D.iupac, W / 2, fy + fh * 0.38, {size:ph ? 13 : 16, weight:800, col:"#13233a", maxW:W - 24});
      label(ctx, hint, W / 2, fy + fh * 0.76, {size:ph ? 10 : 11, weight:600, col:"#7d8896"});
      /* échelle de priorité */
      gL.clear(); var g = gL.ctx, GW = gL.W, GH = gL.H, rh = (GH - 26) / 7;
      g.fillStyle = "#fbfcfe"; g.fillRect(0, 0, GW, GH);
      label(g, "Ordre de priorité des groupes (le n° 1 donne le suffixe)", 10, 11, {size:ph ? 10.5 : 11.5, align:"left", col:"#2c3a4e", maxW:GW - 20});
      var present = {}; D.groups.forEach(function(gg){ if (gg.rank) present[gg.rank] = (present[gg.rank] || 0) + 1; });
      for (var r = 1; r <= 7; r++){
        var y = 22 + (r - 1) * rh, on = !!present[r], isAct = G && G.rank === r, col = GCOL[r];
        g.save();
        g.fillStyle = isAct ? rgba(col, 0.22) : on ? rgba(col, 0.10) : "rgba(0,0,0,0.02)"; rr(g, 6, y + 1, GW - 12, rh - 3, 6); g.fill();
        if (isAct){ g.strokeStyle = col; g.lineWidth = 1.6; g.stroke(); }
        g.restore();
        badge(g, 18, y + rh / 2, String(r), on ? col : "#a9b3bf", 1, Math.min(8, rh * 0.42));
        var nw = label(g, RANKS[r - 1], 32, y + rh / 2, {size:ph ? 10.5 : 11.5, align:"left", weight:on ? 800 : 600, col:on ? "#13233a" : "#9aa5b1"});
        if (on){
          var tx2 = D.lad[r] || "";
          label(g, tx2, GW - 12, y + rh / 2, {size:ph ? 9.5 : 11, align:"right", weight:700, col:shade(col, -0.25), maxW:Math.max(60, GW - 44 - nw - 10)});
        }
      }
      /* valeurs */
      var Mm = molM(D.el), mainG = RANKS[D.main - 1];
      ro.set(0, G ? G.n : "—");
      ro.set(1, G ? (G.rank ? G.rank + " sur 7 (" + RANKS[G.rank - 1].toLowerCase() + ")" : "aucun (squelette)") : "—");
      ro.set(2, mainG + " → " + (D.lad[D.main] || "").split(" (")[0]);
      ro.set(3, D.iupac);
      ro.set(4, fmla(D.el) + " · " + F2(Mm, 2) + " g/mol");
      nt.set((G ? "<b>" + G.n + "</b> : " + G.d + " " : "") + "<i>Chiralité : " + D.chir + ".</i>", "ok");
    });
  }
});

/* ====================================================================== */
/* 2. Une flèche courbe, c'est un doublet qui voyage                       */
/* ====================================================================== */
function slerpD(a, b, t){
  a = nrm(a); b = nrm(b);
  var d = clamp(dot(a, b), -1, 1), om = Math.acos(d);
  if (om < 1e-4) return a;
  if (PI - om < 1e-3) return rotAx(a, perpTo(a), om * t);
  var so = Math.sin(om);
  return add(mul(a, Math.sin((1 - t) * om) / so), mul(b, Math.sin(t * om) / so));
}
var VAL = {H:1, C:4, N:5, O:6, Br:7};
var X3 = [1, 0, 0], Y3 = [0, 1, 0], Z3 = [0, 0, 1], NX = [-1, 0, 0], NY = [0, -1, 0];
/* ajoute un méthyle sur l'atome i selon la direction d (H en tétraèdre) */
function methyl(A, B, i, d, ref, ph, L){
  var p = add(A[i].p, mul(nrm(d), L || 1.53)); A.push({el:"C", p:p}); var c = A.length - 1; B.push({a:i, b:c, o0:1, o1:1});
  tetra3(mul(d, -1), ref || Y3, ph || 0).forEach(function(h){ A.push({el:"H", p:add(p, mul(h, 1.09))}); B.push({a:c, b:A.length - 1, o0:1, o1:1}); });
  return c;
}
function hOn(A, B, i, d, L){ A.push({el:"H", p:add(A[i].p, mul(nrm(d), L || 1.09))}); B.push({a:i, b:A.length - 1, o0:1, o1:1}); return A.length - 1; }
var STEPS = [
  {k:"prot", n:"Protonation d'un alcool", eq:"CH₃–OH + H₃O⁺ → CH₃–OH₂⁺ + H₂O",
   form:"O–H (l'O de l'alcool prend le H⁺)", brk:"H–O de H₃O⁺", type:"transfert de proton (acide-base)",
   txt:"Flèche jaune : un doublet non liant de l'oxygène de l'alcool part vers le H de H₃O⁺ et devient la nouvelle liaison O–H. Flèche orange : le doublet de l'ancienne liaison H–O retourne sur l'oxygène de l'eau, qui récupère un doublet non liant. L'alcool devient un ion oxonium (+), H₃O⁺ redevient H₂O (neutre) : le « + » a changé d'atome, la charge totale reste +1.",
   geo:function(s){
     var A = [], B = [], L = [];
     A.push({el:"O", p:[0, 0, 0], nm:"O de l'alcool"});                       /* 0 */
     var dLp = X3, tO = tetra3(X3, Y3, PI), dC = tO[0], others = [tO[1], tO[2]];
     A.push({el:"C", p:mul(dC, 1.43)}); B.push({a:0, b:1, o0:1, o1:1});
     tetra3(mul(dC, -1), Y3, 0.5).forEach(function(h){ A.push({el:"H", p:add(A[1].p, mul(h, 1.09))}); B.push({a:1, b:A.length - 1, o0:1, o1:1}); });
     var iH1 = hOn(A, B, 0, others[0], 0.96);
     L.push({a:0, d:others[1], e0:1, e1:1});
     var xO2 = lerp(2.62, 3.15, s), dTr = nrm(dLp);
     var O2 = mul(dTr, xO2); A.push({el:"O", p:O2, nm:"O de H₃O⁺"}); var i2 = A.length - 1;
     var Ha = lerp3(sub(O2, mul(dTr, 0.98)), mul(dTr, 0.98), ease(s)); A.push({el:"H", p:Ha}); var ia = A.length - 1;
     B.push({a:0, b:ia, o0:0, o1:1}); B.push({a:i2, b:ia, o0:1, o1:0});
     var t2 = tetra3(mul(dTr, -1), Y3, 0.3);
     hOn(A, B, i2, t2[0], 0.98); hOn(A, B, i2, t2[1], 0.98);
     L.push({a:i2, d:t2[2], e0:1, e1:1});
     L.push({a:i2, d:mul(dTr, -1), e0:0, e1:1, dst:1});
     L.push({a:0, d:dLp, e0:1, e1:0, src:0});
     return {A:A, B:B, L:L, arrows:[
       {from:function(){ return add(A[0].p, mul(dLp, 0.62)); }, to:function(){ return lerp3(A[0].p, A[ia].p, 0.78); }, off:mul(Y3, 0.9), col:"#ffd84d"},
       {from:function(){ return lerp3(A[ia].p, A[i2].p, 0.5); }, to:function(){ return add(A[i2].p, mul(NY, 0.62)); }, off:mul(NY, 0.6), col:"#ff9f7a"}]};
   }},
  {k:"dep", n:"Départ du nucléofuge", ln:"Départ du nucléofuge (ionisation)", eq:"(CH₃)₃C–Br → (CH₃)₃C⁺ + Br⁻",
   form:"aucune", brk:"C–Br (rupture hétérolytique)", type:"hétérolyse (1re étape d'une SN1 ou d'une E1)",
   txt:"Une seule flèche, qui part du milieu de la liaison C–Br et pointe vers Br : les deux électrons de la liaison partent tous les deux avec le brome, plus électronégatif. Br devient Br⁻ (4 doublets non liants) ; le carbone perd un doublet de liaison et devient un carbocation (+), plan, avec une orbitale p vide.",
   geo:function(s){
     var A = [], B = [], L = [], e = ease(s);
     A.push({el:"C", p:[0, 0.2, 0], nm:"C central"});
     var dBr = NY, rBr = lerp(1.97, 3.25, e);
     A.push({el:"Br", p:add(A[0].p, mul(dBr, rBr)), nm:"Br"}); B.push({a:0, b:1, o0:1, o1:0});
     umbrella(Y3, X3, lerp(70.53, 90, e), 0.4).forEach(function(d){ methyl(A, B, 0, d, Y3, 0.6); });
     tetra3(mul(dBr, -1), X3, 0.2).forEach(function(d){ L.push({a:1, d:d, e0:1, e1:1}); });
     L.push({a:1, d:Y3, e0:0, e1:1, dst:0});
     return {A:A, B:B, L:L, pOrb:{a:0, axis:Y3, amp:e}, arrows:[
       {from:function(){ return lerp3(A[0].p, A[1].p, 0.45); }, to:function(){ return add(A[1].p, mul(X3, 0.72)); }, off:mul(X3, 0.6), col:"#ffd84d"}]};
   }},
  {k:"cap", n:"Capture du carbocation", ln:"Capture du carbocation par l'eau", eq:"(CH₃)₃C⁺ + H₂O → (CH₃)₃C–OH₂⁺",
   form:"C–O", brk:"aucune", type:"attaque d'un nucléophile sur un électrophile",
   txt:"La flèche part d'un doublet non liant de l'oxygène (le nucléophile) et pointe vers le carbone (l'électrophile, qui a une case vide). Ce doublet devient la liaison C–O. Le carbone redevient tétraédrique et neutre ; l'oxygène, qui a maintenant 3 liaisons et un seul doublet, porte la charge +.",
   geo:function(s){
     var A = [], B = [], L = [], e = ease(s);
     A.push({el:"C", p:[0, -0.3, 0], nm:"C central"});
     umbrella(NY, X3, lerp(90, 70.53, e), 0.4).forEach(function(d){ methyl(A, B, 0, d, Y3, 0.6); });
     var rO = lerp(3.0, 1.48, e), O = add(A[0].p, mul(Y3, rO));
     A.push({el:"O", p:O, nm:"O de l'eau"}); var io = A.length - 1; B.push({a:0, b:io, o0:0, o1:1});
     var t3 = tetra3(NY, Z3, 0);
     hOn(A, B, io, t3[0], 0.97); hOn(A, B, io, t3[1], 0.97);
     L.push({a:io, d:t3[2], e0:1, e1:1});
     L.push({a:io, d:NY, e0:1, e1:0, src:0});
     return {A:A, B:B, L:L, pOrb:{a:0, axis:Y3, amp:1 - e}, arrows:[
       {from:function(){ return add(A[io].p, mul(NY, 0.62)); }, to:function(){ return lerp3(A[io].p, A[0].p, 0.8); }, off:mul(X3, 1.0), col:"#ffd84d"}]};
   }},
  {k:"sn2", n:"SN2 (une seule étape)", ln:"SN2 : substitution en une étape", eq:"HO⁻ + CH₃–Br → HO–CH₃ + Br⁻",
   form:"C–O", brk:"C–Br", type:"substitution nucléophile (une seule étape)",
   txt:"Deux flèches en même temps. Jaune : un doublet de HO⁻ attaque le carbone par l'arrière, à l'opposé du brome. Orange : le doublet de la liaison C–Br part avec Br, qui devient Br⁻. Les trois H du carbone se retournent comme un parapluie (inversion de Walden). La charge − passe de l'oxygène au brome.",
   geo:function(s){
     var A = [], B = [], L = [], e = ease(s);
     A.push({el:"C", p:[0, 0, 0], nm:"C"});
     var rO = lerp(3.1, 1.43, ease(s * 1.05)), rBr = lerp(1.97, 3.3, ease(s * 1.1 - 0.05));
     A.push({el:"O", p:mul(NX, rO), nm:"O de HO⁻"}); B.push({a:0, b:1, o0:0, o1:1});
     A.push({el:"Br", p:mul(X3, rBr), nm:"Br"}); B.push({a:0, b:2, o0:1, o1:0});
     umbrella(NX, Y3, lerp(70.53, 109.47, e), 0).forEach(function(d){ hOn(A, B, 0, d); });
     var dOH = nrm([-0.33, 0.94, 0]); hOn(A, B, 1, dOH, 0.96);
     var tO = tetra3(dOH, X3, 0), lpO = [], k;
     tO.forEach(function(d){ lpO.push(d); });
     var iSrc = 0; lpO.forEach(function(d, q){ if (d[0] > lpO[iSrc][0]) iSrc = q; });
     lpO.forEach(function(d, q){ if (q === iSrc) L.push({a:1, d:X3, e0:1, e1:0, src:0}); else L.push({a:1, d:d, e0:1, e1:1}); });
     tetra3(NX, Y3, 0.5).forEach(function(d){ L.push({a:2, d:d, e0:1, e1:1}); });
     L.push({a:2, d:NX, e0:0, e1:1, dst:1});
     return {A:A, B:B, L:L, arrows:[
       {from:function(){ return add(A[1].p, mul(X3, 0.62)); }, to:function(){ return lerp3(A[1].p, A[0].p, 0.82); }, off:mul(Y3, 1.0), col:"#ffd84d"},
       {from:function(){ return lerp3(A[0].p, A[2].p, 0.5); }, to:function(){ return add(A[2].p, mul(Y3, 0.72)); }, off:mul(Y3, 0.5), col:"#ff9f7a"}]};
   }},
  {k:"co", va:0.3, vb:-0.95, n:"Addition sur C=O", ln:"Addition nucléophile sur C=O", eq:"N≡C⁻ + CH₃–CHO → CH₃–CH(CN)–O⁻",
   form:"C–C (cyanure → carbone du C=O)", brk:"la liaison π de C=O", type:"addition nucléophile",
   txt:"Jaune : le doublet du carbone de l'ion cyanure attaque le carbone du C=O (δ+), un peu en arrière de l'oxygène (≈ 107°). Orange : les deux électrons de la liaison π C=O montent sur l'oxygène. On forme un ion alcoolate : O porte 3 doublets et la charge −. Le carbone passe de sp² (plan) à sp³ (tétraédrique).",
   geo:function(s){
     var A = [], B = [], L = [], e = ease(s);
     var dN2 = nrm([-0.29, 0.0, 0.96]);
     A.push({el:"C", p:[0, 0, 0], nm:"C du C=O"});
     var p0 = [X3, nrm([-0.5, 0.866, 0]), nrm([-0.5, -0.866, 0])];
     var p1 = umbrella(mul(dN2, -1), X3, 70.53, 0);
     /* associe chaque direction finale à la direction initiale la plus proche */
     var fin = p0.map(function(d){ var b = 0, bd = -9; p1.forEach(function(q, k){ var v = dot(d, q); if (v > bd){ bd = v; b = k; } }); return p1[b]; });
     var dO = slerpD(p0[0], fin[0], e), dH = slerpD(p0[1], fin[1], e), dM = slerpD(p0[2], fin[2], e);
     A.push({el:"O", p:mul(dO, lerp(1.22, 1.38, e)), nm:"O du C=O"}); B.push({a:0, b:1, o0:2, o1:1});
     hOn(A, B, 0, dH);
     methyl(A, B, 0, dM, Z3, 0.2);
     var r = lerp(3.1, 1.47, e), Cn = mul(dN2, r);
     A.push({el:"C", p:Cn, nm:"C du cyanure"}); var ic = A.length - 1; B.push({a:0, b:ic, o0:0, o1:1});
     A.push({el:"N", p:add(Cn, mul(dN2, 1.16)), nm:"N"}); B.push({a:ic, b:A.length - 1, o0:3, o1:3});
     L.push({a:A.length - 1, d:dN2, e0:1, e1:1});
     L.push({a:ic, d:mul(dN2, -1), e0:1, e1:0, src:0});
     var e1o = nrm(cross(dO, Z3)), e2o = cross(dO, e1o);
     var lpd = function(az, phi){ return add(mul(dO, Math.cos(phi * DEG)), mul(add(mul(e1o, Math.cos(az * DEG)), mul(e2o, Math.sin(az * DEG))), Math.sin(phi * DEG))); };
     var phO = lerp(60, 70.53, e);
     L.push({a:1, d:lpd(lerp(0, -30, e), phO), e0:1, e1:1}); L.push({a:1, d:lpd(lerp(180, 210, e), phO), e0:1, e1:1});
     L.push({a:1, d:lpd(90, 70.53), e0:0, e1:1, dst:1});
     return {A:A, B:B, L:L, arrows:[
       {from:function(){ return add(A[ic].p, mul(dN2, -0.62)); }, to:function(){ return lerp3(A[ic].p, A[0].p, 0.8); }, off:mul(X3, -1.0), col:"#ffd84d"},
       {from:function(){ return add(lerp3(A[0].p, A[1].p, 0.5), mul(Z3, 0.35)); }, to:function(){ return add(A[1].p, mul(Z3, -0.5)); }, off:mul(X3, 1.0), col:"#ff9f7a"}]};
   }},
  {k:"ae", n:"Alcène + HBr", ln:"Addition électrophile : alcène + HBr", eq:"CH₂=CH₂ + H–Br → CH₃–CH₂⁺ + Br⁻",
   form:"C–H", brk:"la liaison π de C=C et la liaison H–Br", type:"addition électrophile (1re étape)",
   txt:"Jaune : les deux électrons de la liaison π (le nuage au-dessus et au-dessous de C=C) attaquent le H de H–Br et forment une liaison C–H. Orange : en même temps, le doublet de H–Br part sur Br, qui devient Br⁻. L'autre carbone a perdu sa part de la liaison π : c'est un carbocation (+), avec une orbitale p vide. Br⁻ l'attaquera à l'étape suivante.",
   geo:function(s){
     var A = [], B = [], L = [], e = ease(s);
     var hc = lerp(0.67, 0.74, e);
     A.push({el:"C", p:[-hc, 0, 0], nm:"C1 (reçoit H)"}); A.push({el:"C", p:[hc, 0, 0], nm:"C2"});
     B.push({a:0, b:1, o0:2, o1:1});
     /* C1 : ses deux H se rabattent quand il devient sp³ (le nouveau H arrive par le haut) */
     var d1 = [nrm([-0.5, lerp(0, -0.35, e), 0.866]), nrm([-0.5, lerp(0, -0.35, e), -0.866])];
     hOn(A, B, 0, d1[0]); hOn(A, B, 0, d1[1]);
     hOn(A, B, 1, [0.5, 0, 0.866]); hOn(A, B, 1, [0.5, 0, -0.866]);
     var Hs = [-0.67 + 0.25, 2.45, 0], He = [-hc - 0.1, 1.085, 0];
     var Hp = lerp3(Hs, He, e); A.push({el:"H", p:Hp}); var ih = A.length - 1;
     var Brs = add(Hs, [0, 1.42, 0]), Bre = [0.9, 3.55, 0];
     A.push({el:"Br", p:lerp3(Brs, Bre, ease(s * 1.08 - 0.04)), nm:"Br"}); var ib = A.length - 1;
     B.push({a:0, b:ih, o0:0, o1:1}); B.push({a:ih, b:ib, o0:1, o1:0});
     var dbr = nrm(sub(A[ib].p, A[ih].p));
     tetra3(dbr, X3, 0.4).forEach(function(d){ L.push({a:ib, d:mul(d, -1), e0:1, e1:1}); });
     L.push({a:ib, d:mul(dbr, -1), e0:0, e1:1, dst:1});
     return {A:A, B:B, L:L, pOrb:{a:1, axis:Y3, amp:e}, arrows:[
       {from:function(){ return add(lerp3(A[0].p, A[1].p, 0.5), [0, 0.42, 0]); }, to:function(){ return lerp3(A[0].p, A[ih].p, 0.72); }, off:mul(NX, 0.7), col:"#ffd84d"},
       {from:function(){ return lerp3(A[ih].p, A[ib].p, 0.5); }, to:function(){ return add(A[ib].p, mul(X3, 0.72)); }, off:mul(X3, 0.6), col:"#ff9f7a"}]};
   }}
];
/* charges formelles d'un état (0 = avant, 1 = après) : FC = V − 2 × doublets − Σ ordres */
function formalCharges(G, st){
  var fc = G.A.map(function(a){ return VAL[a.el]; });
  G.L.forEach(function(l){ if (st ? l.e1 : l.e0) fc[l.a] -= 2; });
  G.B.forEach(function(b){ var o = st ? b.o1 : b.o0; fc[b.a] -= o; fc[b.b] -= o; });
  return fc;
}
function chalkboard(ctx, W, H, t, smudge){
  var fr = 10;
  var gw = ctx.createLinearGradient(0, 0, 0, H); gw.addColorStop(0, "#8b5a33"); gw.addColorStop(1, "#6d4425"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, H);
  var g = ctx.createRadialGradient(W * 0.45, H * 0.4, 20, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
  g.addColorStop(0, "#2f5a4b"); g.addColorStop(1, "#1a3a30"); ctx.fillStyle = g; ctx.fillRect(fr, fr, W - 2 * fr, H - 2 * fr - 16);
  ctx.save(); ctx.globalAlpha = 0.07; ctx.fillStyle = "#ffffff";
  smudge.forEach(function(m){ ctx.beginPath(); ctx.ellipse(fr + m.x * (W - 2 * fr), fr + m.y * (H - 40), 40 + m.r * 30, 10 + m.r * 6, m.r, 0, 7); ctx.fill(); });
  ctx.restore();
  /* reflet du cadre et rebord à craies */
  ctx.fillStyle = "rgba(255,255,255,.10)"; ctx.fillRect(fr, fr, W - 2 * fr, 2);
  var gt = ctx.createLinearGradient(0, H - fr - 16, 0, H); gt.addColorStop(0, "#a8754a"); gt.addColorStop(1, "#5c391f"); ctx.fillStyle = gt; ctx.fillRect(0, H - fr - 16, W, 16 + fr);
  ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.fillRect(fr, H - fr - 16, W - 2 * fr, 3);
  /* craies et brosse */
  [[0.70, "#f7f4ea"], [0.75, "#ffd84d"], [0.79, "#ff9f7a"]].forEach(function(cc){ ctx.save(); ctx.translate(W * cc[0], H - fr - 9); ctx.rotate(-0.08); ctx.fillStyle = cc[1]; rr(ctx, 0, -3, 24, 6, 3); ctx.fill(); ctx.restore(); });
  var bx = W * 0.12; ctx.fillStyle = "#3b3f46"; rr(ctx, bx, H - fr - 19, 46, 9, 3); ctx.fill(); var gb = ctx.createLinearGradient(0, H - fr - 30, 0, H - fr - 19); gb.addColorStop(0, "#c49a6c"); gb.addColorStop(1, "#8a6038"); ctx.fillStyle = gb; rr(ctx, bx, H - fr - 30, 46, 12, 4); ctx.fill();
}
function chalkText(ctx, s, x, y, o){
  o = o || {}; ctx.save(); ctx.font = (o.weight || 700) + " " + (o.size || 14) + "px " + FONT; ctx.textAlign = o.align || "left"; ctx.textBaseline = "middle";
  if (o.maxW){ var sz = o.size || 14; while (sz > 9 && ctx.measureText(s).width > o.maxW){ sz -= 0.5; ctx.font = (o.weight || 700) + " " + sz + "px " + FONT; } }
  ctx.globalAlpha = o.alpha == null ? 0.95 : o.alpha; ctx.fillStyle = o.col || "#f4f1e6"; ctx.shadowColor = "rgba(255,255,255,.35)"; ctx.shadowBlur = 3; ctx.fillText(s, x, y); ctx.restore();
}
SFA.sim({
  id:"org-fleches-courbes", ch:"c07", tag:"Mécanismes",
  titre:"Une flèche courbe, c'est un doublet qui voyage",
  resume:"Six étapes types de mécanisme (protonation, départ du nucléofuge, capture d'un carbocation, SN2, addition sur C=O, alcène + HBr) : la flèche se trace, les deux électrons glissent le long d'elle, la liaison se forme ou se rompt et les charges apparaissent.",
  but:"Choisis une étape. La flèche se dessine à la craie, puis les deux électrons (points jaunes) voyagent le long d'elle : une liaison se forme là où la flèche arrive entre deux atomes, une liaison se rompt quand la flèche part de son milieu. Regarde les charges formelles changer d'atome. Avance pas à pas avec le curseur, et glisse sur la scène pour tourner les molécules.",
  aRetenir:"Une flèche courbe déplace toujours deux électrons : elle part d'un doublet (doublet non liant ou liaison) et arrive là où ce doublet va (entre deux atomes pour former une liaison, sur un atome pour devenir un doublet non liant). Elle part toujours d'un site riche en électrons (doublet non liant ou liaison). Quand elle forme une liaison entre deux espèces, elle va du nucléophile vers l'électrophile, jamais l'inverse. Charge formelle : FC = électrons de valence − électrons non liants − ½ électrons de liaison. La charge totale est conservée à chaque étape.",
  piege:"La flèche ne part jamais d'un atome chargé « + » ni d'un H⁺ : elle part des électrons. Pour une protonation, la flèche va du doublet de la base vers le H, pas du H vers la base. Une flèche qui part d'une liaison et arrive sur un atome rompt cette liaison ; pour former une liaison, sa pointe doit s'arrêter entre les deux atomes. Et une demi-flèche (un seul crochet) déplace un seul électron : c'est la notation des radicaux.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:0.86}); phoneRatio(c, 0.86, 1.18);
    var st = {a:0.25, b:0.18, spin:true, xi:0, play:true, hold:0.6, t:0, ts:0};
    viewCtl(c, st); st.onview = function(){ st.spin = false; spinT.set(false); };
    var sS = k.select("Étape de mécanisme", STEPS.map(function(s2, i){ return [String(i), (i + 1) + ". " + s2.n]; }), "3", function(v){ st.xi = 0; xS.set(0); st.play = true; st.hold = 0.6; st.key = null; var S0 = STEPS[+v] || STEPS[3]; st.a = S0.va == null ? 0.25 : S0.va; st.b = S0.vb == null ? 0.18 : S0.vb; st.ts = 0; });
    var xS = k.slider("Avancement", 0, 1, 0.005, 0, "", function(v){ st.xi = v; st.play = false; });
    k.button("Lecture / pause", function(){ if (st.xi >= 0.999) st.xi = 0; st.play = !st.play; st.hold = 0; }, true);
    var lpT = k.toggle("Montrer tous les doublets non liants", true);
    var spinT = k.toggle("Rotation automatique", true, function(v){ st.spin = v; });
    var ro = k.readouts(["Flèches · électrons déplacés", "Liaison formée", "Liaison rompue", "Charges formelles (avant → après)", "Charge totale"]);
    var nt = k.note("", "ok");
    var smudge = []; (function(){ var sd = 5; function r(){ sd = (sd * 16807) % 2147483647; return sd / 2147483647; } for (var i = 0; i < 9; i++) smudge.push({x:r(), y:r(), r:r()}); })();
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.play){
        if (st.hold > 0) st.hold -= dt;
        else if (st.xi >= 1){ st.xi = 0; st.hold = 0.8; }
        else { var nx = st.xi + dt * 0.11; if (nx >= 1){ nx = 1; st.hold = 2.6; } st.xi = nx; }
        xS.set(st.xi);
      }
      if (st.spin && !st.drag){ var S0 = STEPS[+sS.value] || STEPS[3]; st.ts += dt; st.a = (S0.va == null ? 0.25 : S0.va) + 0.38 * Math.sin(st.ts * 0.4); st.b = (S0.vb == null ? 0.18 : S0.vb) + 0.12 * Math.sin(st.ts * 0.27); }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ST = STEPS[+sS.value] || STEPS[3], ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, xi = st.xi, t = st.t;
      c.clear(); chalkboard(ctx, W, H, t, smudge);
      /* phases : tracé des flèches, voyage des électrons, apparition des charges */
      var nA = 0, G0 = ST.geo(0), G1 = ST.geo(1);
      nA = G0.arrows.length;
      var drawF = [], k2;
      for (k2 = 0; k2 < nA; k2++) drawF.push(ease((xi - 0.06 - k2 * 0.10) / 0.14));
      var tr = ease((xi - 0.32) / 0.40), chg = ease((xi - 0.72) / 0.10), done = xi > 0.86;
      var G = ST.geo(tr);
      /* cadrage stable : rayon englobant des deux états */
      var pts = G0.A.map(function(a){ return a.p; }).concat(G1.A.map(function(a){ return a.p; }));
      if (st.key !== ST.k){ st.R = radius(pts); }
      var top = ph ? 68 : 62, bot = H - (ph ? 70 : 64), fb = fitBox(pts.map(function(p){ return sub(p, st.R.c); }), st, {w:W - 40, h:bot - top}, 1.6);
      if (st.key !== ST.k){ st.key = ST.k; st.sc = fb.sc; st.mx = fb.mx; st.my = fb.my; }
      st.sc += (fb.sc - st.sc) * 0.05; st.mx += (fb.mx - st.mx) * 0.05; st.my += (fb.my - st.my) * 0.05;
      var sc = Math.min(st.sc, 82), V = {st:st, sc:sc, cx:W / 2 - st.mx * sc, cy:(top + bot) / 2 + st.my * sc};
      st.esz = clamp(sc / 48, 0.9, 1.6);
      var fc0 = formalCharges(G0, 0), fc1 = formalCharges(G0, 1);
      var atoms = G.A.map(function(a, i){
        var o = {lab:a.el === "C" || a.el === "H" ? "" : a.el};
        if (a.el === "C") o.col = "#8794a5";
        var q0 = fc0[i], q1 = fc1[i], q = tr < 0.5 ? q0 : q1, show = tr < 0.5 ? 1 : (q1 !== q0 ? chg : 1);
        if (q){ o.badge = q > 0 ? "+" : "−"; o.badgeCol = q > 0 ? "#e8892c" : "#4aa3ff"; o.badgeA = show; }
        if (q1 !== q0 && chg > 0 && q1) o.glow = q1 > 0 ? "rgba(255,170,60," + (0.55 * chg * (done ? 0.6 + 0.4 * Math.sin(t * 4) : 1)).toFixed(3) + ")" : "rgba(80,170,255," + (0.55 * chg).toFixed(3) + ")";
        return At(a.el, mul(sub(a.p, st.R.c), 1), o);
      });
      var bonds = [];
      G.B.forEach(function(b){
        if (b.o0 === b.o1){ bonds.push({a:b.a, b:b.b, o:b.o0, col:"#c3ccd6"}); return; }
        if (b.o0 && b.o1){ bonds.push({a:b.a, b:b.b, o:tr < 0.55 ? b.o0 : b.o1, col:"#c3ccd6"}); return; }
        if (b.o1){ if (tr > 0.02) bonds.push({a:b.a, b:b.b, o:1, alpha:clamp(tr * 1.3, 0, 1), dash:tr < 0.9, col:"#ffe58a"}); return; }
        if (tr < 0.98) bonds.push({a:b.a, b:b.b, o:1, alpha:clamp(1 - tr * 1.2, 0, 1), dash:tr > 0.1, col:tr > 0.1 ? "#ffb59a" : "#c3ccd6"});
      });
      var extra = [];
      /* orbitale p vide du carbocation */
      if (G.pOrb && G.pOrb.amp > 0.05){
        var po = G.pOrb, A0 = sub(G.A[po.a].p, st.R.c);
        [1, -1].forEach(function(sg){
          var tip = proj3(add(A0, mul(po.axis, sg * 1.05)), st, sc, V.cx, V.cy), base = proj3(A0, st, sc, V.cx, V.cy);
          extra.push({z:tip.z - 0.02, f:function(){
            ctx.save(); ctx.globalAlpha = 0.85 * po.amp; ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5; ctx.fillStyle = "rgba(255,255,255,.06)";
            var dx = tip.x - base.x, dy = tip.y - base.y, Lr = Math.hypot(dx, dy) || 1, ang = Math.atan2(dy, dx);
            ctx.translate(base.x + dx * 0.55, base.y + dy * 0.55); ctx.rotate(ang); ctx.beginPath(); ctx.ellipse(0, 0, Math.max(6, Lr * 0.55), 0.42 * sc, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
          }});
        });
      }
      /* doublets non liants */
      var LP = [];
      G.L.forEach(function(l){
        var on = l.src != null ? (tr < 0.02 ? 1 : 0) : l.dst != null ? (tr > 0.98 ? 1 : 0) : 1;
        if (!on) return;
        if (!lpT.value && l.src == null && l.dst == null) return;
        var Ap = sub(G.A[l.a].p, st.R.c), P = proj3(add(Ap, mul(nrm(l.d), 0.66)), st, sc, V.cx, V.cy), Pa = proj3(Ap, st, sc, V.cx, V.cy);
        var hot = l.src != null && xi > 0.04;
        LP.push({z:P.z + 0.01, f:function(){ lpDraw(ctx, P, Pa, hot, t, st.esz); }});
      });
      var pr = drawScene(c, V, atoms, bonds, extra.concat(LP));
      /* flèches courbes et électrons en voyage */
      G.arrows.forEach(function(ar, q){
        var a0 = proj3(sub(ar.from(), st.R.c), st, sc, V.cx, V.cy), a1 = proj3(sub(ar.to(), st.R.c), st, sc, V.cx, V.cy);
        var mid = mul(add(sub(ar.from(), st.R.c), sub(ar.to(), st.R.c)), 0.5), cp = proj3(add(mid, ar.off), st, sc, V.cx, V.cy);
        var mx = (a0.x + a1.x) / 2, my = (a0.y + a1.y) / 2, dx = a1.x - a0.x, dy = a1.y - a0.y, Ld = Math.hypot(dx, dy) || 1;
        var bend = ((cp.x - mx) * (-dy / Ld) + (cp.y - my) * (dx / Ld));
        bend = clamp(bend, -Ld * 0.7, Ld * 0.7); if (Math.abs(bend) < Ld * 0.22) bend = (bend < 0 ? -1 : 1) * Ld * 0.22;
        var alpha = done ? 0.45 : 1, fr = drawF[q] || 0;
        curly(ctx, a0.x, a0.y, a1.x, a1.y, bend, ar.col, alpha, fr, ph ? 2.4 : 2.8);
        /* bâton de craie au bout de la flèche pendant qu'elle se trace */
        if (fr > 0.02 && fr < 0.98){
          var cc = qctrl(a0.x, a0.y, a1.x, a1.y, bend), tp = qpt(a0.x, a0.y, cc[0], cc[1], a1.x, a1.y, fr);
          ctx.save(); ctx.translate(tp[0], tp[1]); ctx.rotate(-0.9); ctx.fillStyle = ar.col; rr(ctx, -2, -3, 26, 6, 3); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(3, -2, 18, 1.5); ctx.restore();
        }
        /* les deux électrons */
        var ue = ease((xi - 0.32 - q * 0.03) / 0.38);
        if (xi > 0.04 && ue < 1){
          var cc2 = qctrl(a0.x, a0.y, a1.x, a1.y, bend), pe = qpt(a0.x, a0.y, cc2[0], cc2[1], a1.x, a1.y, ue), pn = qpt(a0.x, a0.y, cc2[0], cc2[1], a1.x, a1.y, Math.min(1, ue + 0.02));
          var ang = Math.atan2(pn[1] - pe[1], pn[0] - pe[0]), ox = -Math.sin(ang) * 4, oy = Math.cos(ang) * 4, pul = ue > 0 ? 1 : 0.7 + 0.3 * Math.sin(t * 7);
          [1, -1].forEach(function(sg){ electron(ctx, pe[0] + ox * sg * st.esz, pe[1] + oy * sg * st.esz, pul, 1.15 * st.esz); });
        }
      });
      /* textes à la craie */
      chalkText(ctx, ST.ln || ST.n, 22, 30, {size:ph ? 14 : 17, weight:800, maxW:W - 44});
      var phase = xi < 0.06 ? "réactifs" : xi < 0.32 ? "on trace " + (nA > 1 ? "les flèches" : "la flèche") : xi < 0.72 ? "les électrons voyagent" : xi < 0.86 ? "les charges apparaissent" : "produits";
      chalkText(ctx, phase, 22, 52, {size:ph ? 11.5 : 13, weight:600, col:"#ffe58a", alpha:0.9});
      chalkText(ctx, ST.eq, W / 2, H - (ph ? 50 : 44), {size:ph ? 13 : 16, weight:800, align:"center", maxW:W - 40});
      if (!ph) chalkText(ctx, "glisse pour tourner", W - 22, 30, {size:11, weight:600, align:"right", alpha:0.55});
      /* valeurs */
      var ch = [], tot0 = 0, tot1 = 0;
      G0.A.forEach(function(a, i){ tot0 += fc0[i]; tot1 += fc1[i]; if (fc0[i] !== fc1[i]) ch.push((a.nm || a.el) + " : " + sgn(fc0[i]) + " → " + sgn(fc1[i])); });
      ro.set(0, nA + " flèche" + (nA > 1 ? "s" : "") + " · " + 2 * nA + " électrons");
      ro.set(1, ST.form);
      ro.set(2, ST.brk);
      ro.set(3, ch.join("<br>"));
      ro.set(4, sgn(tot0) + " → " + sgn(tot1) + " (conservée)");
      nt.set("<b>" + ST.type.charAt(0).toUpperCase() + ST.type.slice(1) + ".</b> " + ST.txt + " <i>Géométries idéalisées.</i>", "ok");
    });
  }
});
function sgn(q){ return q > 0 ? "+" + q : q < 0 ? "−" + (-q) : "0"; }
function lpDraw(ctx, P, Pa, hot, t, z){
  z = z || 1;
  var dx = P.x - Pa.x, dy = P.y - Pa.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, ox = -uy * 3.4 * z, oy = ux * 3.4 * z;
  ctx.save();
  var g = ctx.createRadialGradient(P.x, P.y, 1, P.x, P.y, 11 * z); g.addColorStop(0, hot ? "rgba(255,216,77,.55)" : "rgba(255,255,255,.22)"); g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(P.x, P.y, 11 * z, 0, 7); ctx.fill();
  ctx.restore();
  var pul = hot ? 0.75 + 0.25 * Math.sin(t * 7) : 0.85;
  electron(ctx, P.x + ox, P.y + oy, pul, (hot ? 1 : 0.8) * z); electron(ctx, P.x - ox, P.y - oy, pul, (hot ? 1 : 0.8) * z);
}
function electron(ctx, x, y, a, sz){
  sz = sz || 1;
  ctx.save(); ctx.globalAlpha = clamp(a, 0, 1);
  var g = ctx.createRadialGradient(x, y, 0, x, y, 6 * sz); g.addColorStop(0, "rgba(255,240,150,.9)"); g.addColorStop(1, "rgba(255,216,77,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 6 * sz, 0, 7); ctx.fill();
  ctx.fillStyle = "#fff6c8"; ctx.beginPath(); ctx.arc(x, y, 2.3 * sz, 0, 7); ctx.fill();
  ctx.restore();
}

/* ====================================================================== */
/* 3. Préparer un magnésien : la polarité s'inverse                        */
/* ====================================================================== */
function sp3pair(u1, u2){
  var d = nrm(mul(add(nrm(u1), nrm(u2)), -1)), n = nrm(cross(u1, u2)), h = 54.75 * DEG;
  if (len(cross(u1, u2)) < 1e-3) n = perpTo(u1);
  return [add(mul(d, Math.cos(h)), mul(n, Math.sin(h))), add(mul(d, Math.cos(h)), mul(n, -Math.sin(h)))];
}
var GR = {rhoEtBr:1.46, M_EtBr:2 * 12.011 + 5 * 1.008 + 79.904, M_Mg:24.305, M_EtMgBr:2 * 12.011 + 5 * 1.008 + 24.305 + 79.904, M_H2O:2 * 1.008 + 15.999,
  Vdrop:0.05, R:8.314, T:298.15, P:1e5, chi:{Mg:1.31, C:2.55, Br:2.96, H:2.20}};
/* éthyle : C1 (lié à X) et C2 ; renvoie atomes et liaisons ; dX = direction C1 → X */
function ethyl(C1, dX, up, A, B, o){
  o = o || {};
  var dC2 = nrm(sub(up, mul(dX, dot(up, dX)))); dC2 = nrm(add(mul(dX, -0.334), mul(dC2, 0.943)));
  var i1 = A.length; A.push(At("C", C1, o.c1 || {}));
  var C2 = add(C1, mul(dC2, 1.53)); A.push(At("C", C2)); B.push({a:i1, b:i1 + 1, o:1});
  sp3pair(dX, dC2).forEach(function(d){ A.push(At("H", add(C1, mul(d, 1.09)))); B.push({a:i1, b:A.length - 1, o:1}); });
  tetra3(mul(dC2, -1), dX, 0.3).forEach(function(d){ A.push(At("H", add(C2, mul(d, 1.09)))); B.push({a:i1 + 1, b:A.length - 1, o:1}); });
  return i1;
}
function labBench(ctx, W, H){
  var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#eef2f6"); g.addColorStop(1, "#d6dde6"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  /* carrelage du mur */
  ctx.save(); ctx.strokeStyle = "rgba(120,140,165,.13)"; ctx.lineWidth = 1;
  for (var y = 22; y < H * 0.9; y += 26){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  for (var x = 0; x < W; x += 40){ ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H * 0.9); ctx.stroke(); }
  ctx.restore();
  var by = H * 0.9, gb = ctx.createLinearGradient(0, by, 0, H); gb.addColorStop(0, "#4b5563"); gb.addColorStop(0.12, "#374151"); gb.addColorStop(1, "#1f2937");
  ctx.fillStyle = gb; ctx.fillRect(0, by, W, H - by); ctx.fillStyle = "rgba(255,255,255,.15)"; ctx.fillRect(0, by, W, 2);
}
function glass(ctx, path, tint){
  ctx.save(); path(); ctx.fillStyle = tint || "rgba(220,235,250,.28)"; ctx.fill(); ctx.strokeStyle = "rgba(90,115,140,.75)"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
}
/* le montage : ballon bicol, réfrigérant à reflux, ballon de gaz sec, ampoule de coulée, agitateur chauffant */
function montage(ctx, M, s){
  var x0 = M.x, y0 = M.y, w = M.w, h = M.h, t = s.t;
  var benchY = y0 + h, plateH = h * 0.075, plateW = Math.min(w * 0.78, h * 0.42), fx = x0 + w * 0.56;
  var R = Math.min(w * 0.3, h * 0.15), fy = benchY - plateH - R * 0.92;
  /* potence */
  var sx = x0 + w * 0.08;
  ctx.fillStyle = "#59636f"; ctx.fillRect(sx - 3, y0 + h * 0.04, 6, benchY - y0 - h * 0.04);
  ctx.fillStyle = "#3d4550"; rr(ctx, sx - 16, benchY - 6, 60, 6, 2); ctx.fill();
  [fy - R * 1.6, y0 + h * 0.36].forEach(function(cy){ ctx.fillStyle = "#7b8591"; ctx.fillRect(sx, cy - 3, fx - sx - R * 0.25, 6); ctx.fillStyle = "#c98a3a"; rr(ctx, fx - R * 0.42, cy - 6, R * 0.84, 12, 4); ctx.fill(); });
  /* agitateur chauffant */
  var px = fx - plateW / 2, py = benchY - plateH;
  var gp = ctx.createLinearGradient(0, py, 0, benchY); gp.addColorStop(0, "#e9edf1"); gp.addColorStop(1, "#aeb7c2"); ctx.fillStyle = gp; rr(ctx, px, py, plateW, plateH, 5); ctx.fill();
  ctx.fillStyle = "rgba(220,70,40," + (0.35 + 0.25 * Math.sin(t * 2)).toFixed(2) + ")"; ctx.fillRect(px + 6, py + 2, plateW - 12, 3);
  ctx.fillStyle = "#1f2937"; ctx.beginPath(); ctx.arc(px + plateW * 0.2, py + plateH * 0.62, plateH * 0.22, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(px + plateW * 0.8, py + plateH * 0.62, plateH * 0.22, 0, 7); ctx.fill();
  /* col principal et réfrigérant */
  var nw = R * 0.3, topC = y0 + h * 0.17, neckTop = fy - R * 1.22;
  var cw = R * 0.55;
  ctx.save();
  var gj = ctx.createLinearGradient(fx - cw / 2, 0, fx + cw / 2, 0); gj.addColorStop(0, "rgba(160,200,235,.55)"); gj.addColorStop(0.5, "rgba(215,235,250,.35)"); gj.addColorStop(1, "rgba(140,185,225,.6)");
  ctx.fillStyle = gj; rr(ctx, fx - cw / 2, topC + 16, cw, neckTop - topC - 26, cw * 0.3); ctx.fill(); ctx.strokeStyle = "rgba(90,115,140,.75)"; ctx.lineWidth = 1.5; ctx.stroke();
  /* eau de refroidissement qui circule (tirets mobiles) */
  ctx.strokeStyle = "rgba(40,120,220,.45)"; ctx.lineWidth = 2; ctx.setLineDash([5, 7]); ctx.lineDashOffset = -t * 22;
  ctx.beginPath(); ctx.moveTo(fx + cw * 0.34, neckTop - 14); ctx.lineTo(fx + cw * 0.34, topC + 22); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  glass(ctx, function(){ rr(ctx, fx - nw / 2, topC, nw, neckTop - topC + 6, 3); }, "rgba(235,245,255,.35)");
  /* tuyaux d'eau */
  ctx.save(); ctx.strokeStyle = "#5f7d95"; ctx.lineWidth = 4; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(fx + cw / 2, neckTop - 22); ctx.quadraticCurveTo(fx + cw * 1.6, neckTop - 10, x0 + w - 2, neckTop + 4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(fx + cw / 2, topC + 26); ctx.quadraticCurveTo(fx + cw * 1.5, topC + 18, x0 + w - 2, topC + 34); ctx.stroke(); ctx.restore();
  /* reflux : anneau de condensation et gouttes qui retombent */
  var refl = s.reflux;
  if (refl > 0.02){
    var ry = lerp(neckTop - 10, topC + 40, 0.35 + 0.08 * Math.sin(t * 1.3));
    ctx.save(); ctx.globalAlpha = refl; ctx.fillStyle = "rgba(150,190,230,.55)"; ctx.fillRect(fx - nw / 2 + 2, ry, nw - 4, 5);
    for (var q = 0; q < 3; q++){ var dy = ((t * 55 + q * 37) % Math.max(10, neckTop - ry + 30)); ctx.fillStyle = "rgba(120,170,225,.85)"; ctx.beginPath(); ctx.arc(fx + (q - 1) * nw * 0.18, ry + dy, 2, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  /* ballon de gaz sec (argon) en haut, qui gonfle avec l'éthane */
  var bR = R * (0.42 + 0.35 * clamp(s.gas, 0, 1)), bY = topC - bR * 0.95;
  ctx.fillStyle = "#c06b2c"; ctx.fillRect(fx - nw * 0.45, topC - 6, nw * 0.9, 8);
  var gbl = ctx.createRadialGradient(fx - bR * 0.35, bY - bR * 0.35, 2, fx, bY, bR); gbl.addColorStop(0, "#9ad0ff"); gbl.addColorStop(1, "#2f7fd0");
  ctx.fillStyle = gbl; ctx.beginPath(); ctx.ellipse(fx, bY, bR * 0.9, bR, 0, 0, 7); ctx.fill();
  label(ctx, s.gas > 0.05 ? "Ar + éthane" : "Ar (gaz sec)", fx - bR - 8, bY, {size:M.fs, align:"right", col:"#1d4fae", weight:800, bg:"rgba(255,255,255,.85)", maxW:Math.max(30, fx - bR - 20 - x0)});
  /* col latéral + ampoule de coulée */
  var sa = -38 * DEG, snx = fx - R * 0.62, sny = fy - R * 0.72, sL = R * 0.75, stx = snx + Math.sin(sa) * sL, sty = sny - Math.cos(sa) * sL;
  ctx.save(); ctx.translate(snx, sny); ctx.rotate(sa); glass(ctx, function(){ rr(ctx, -nw * 0.4, -sL, nw * 0.8, sL + 4, 3); }, "rgba(235,245,255,.35)"); ctx.restore();
  var fX = stx, fY = sty - R * 0.25, fW = R * 0.95, fH = R * 1.3, fTop = fY - fH - R * 0.35;
  ctx.save(); ctx.strokeStyle = "rgba(90,115,140,.75)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(fX, sty + 4); ctx.lineTo(fX, fY); ctx.stroke(); ctx.restore();
  var pear = function(){ ctx.beginPath(); ctx.moveTo(fX - 3, fY - 6); ctx.bezierCurveTo(fX - fW * 0.7, fY - fH * 0.35, fX - fW * 0.55, fY - fH, fX, fY - fH); ctx.bezierCurveTo(fX + fW * 0.55, fY - fH, fX + fW * 0.7, fY - fH * 0.35, fX + 3, fY - 6); ctx.closePath(); };
  /* liquide de l'ampoule (bromoéthane dans l'éther) : son niveau baisse pendant l'ajout */
  var lvl = 1 - clamp(s.add, 0, 1);
  if (lvl > 0.01){ ctx.save(); pear(); ctx.clip(); var ly = lerp(fY - 6, fY - fH * 0.88, lvl); var gl = ctx.createLinearGradient(0, ly, 0, fY); gl.addColorStop(0, "rgba(240,200,120,.75)"); gl.addColorStop(1, "rgba(215,160,70,.85)"); ctx.fillStyle = gl; ctx.fillRect(fX - fW, ly, fW * 2, fY - ly + 2); ctx.restore(); }
  glass(ctx, pear, "rgba(235,245,255,.25)");
  ctx.fillStyle = "#2d6a4f"; ctx.fillRect(fX - 7, fY - 2, 14, 5);
  ctx.fillStyle = "#e7ecf1"; rr(ctx, fX - 5, fTop, 10, R * 0.4, 2); ctx.fill();
  label(ctx, "CH₃CH₂Br", fX, fY - fH - R * 0.62, {size:M.fs, col:"#8a5a12", weight:800});
  /* gouttes qui tombent de l'ampoule vers le ballon */
  if (s.dripping){
    var dl = sny - fY + R * 0.5, dp = (t * 1.3) % 1;
    ctx.fillStyle = "rgba(215,160,70,.95)"; ctx.beginPath(); ctx.arc(lerp(fX, snx + R * 0.25, dp), fY + 6 + dp * dl, 2.6, 0, 7); ctx.fill();
  }
  /* ballon (bicol) */
  var flaskPath = function(){ ctx.beginPath(); ctx.arc(fx, fy, R, -PI / 2 + 0.2, -PI / 2 - 0.2 + 2 * PI); ctx.lineTo(fx - nw / 2, neckTop); ctx.lineTo(fx + nw / 2, neckTop); ctx.closePath(); };
  ctx.save(); ctx.beginPath(); ctx.arc(fx, fy, R - 1, 0, 2 * PI); ctx.clip();
  var liqY = fy - R * 0.15;
  var gli = ctx.createLinearGradient(0, liqY, 0, fy + R); gli.addColorStop(0, "rgba(205,225,245,.85)"); gli.addColorStop(1, "rgba(160,190,225,.95)");
  if (s.cloudy > 0){ gli = ctx.createLinearGradient(0, liqY, 0, fy + R); gli.addColorStop(0, "rgba(" + Math.round(lerp(205, 200, s.cloudy)) + "," + Math.round(lerp(225, 196, s.cloudy)) + "," + Math.round(lerp(245, 180, s.cloudy)) + ",.9)"); gli.addColorStop(1, "rgba(150,150,140,.95)"); }
  ctx.fillStyle = gli; ctx.fillRect(fx - R, liqY, 2 * R, R * 1.2);
  /* copeaux de magnésium (leur nombre suit la masse restante) */
  var nCh = Math.round(14 * clamp(s.mgFrac, 0, 1.3));
  for (var i = 0; i < nCh; i++){
    var a = (i * 2.399) % (2 * PI), rr0 = R * (0.15 + 0.55 * ((i * 0.37) % 1)), cx2 = fx + Math.cos(a) * rr0 * 0.9, cy2 = fy + R * 0.62 - ((i * 0.53) % 1) * R * 0.22;
    ctx.save(); ctx.translate(cx2, cy2); ctx.rotate(a + t * 0.2 * ((i % 2) ? 1 : -1));
    var gm = ctx.createLinearGradient(-6, -2, 6, 2); gm.addColorStop(0, "#e9edf2"); gm.addColorStop(0.5, "#9aa4b1"); gm.addColorStop(1, "#d5dbe2");
    ctx.fillStyle = gm; ctx.beginPath(); ctx.moveTo(-R * 0.13, 0); ctx.quadraticCurveTo(0, -R * 0.09, R * 0.13, 0); ctx.quadraticCurveTo(0, -R * 0.03, -R * 0.13, 0); ctx.fill(); ctx.restore();
  }
  /* bulles : ébullition douce (reflux) et éthane après l'eau */
  var nb = Math.round(6 * refl + 14 * s.fizz);
  for (i = 0; i < nb; i++){
    var bx = fx + Math.sin(i * 12.9) * R * 0.6, ph = (t * (0.6 + (i % 3) * 0.25) + i * 0.137) % 1, byy = lerp(fy + R * 0.7, liqY + 3, ph);
    ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bx, byy, 1.5 + ph * 2.5, 0, 7); ctx.stroke();
  }
  /* barreau aimanté */
  ctx.save(); ctx.translate(fx, fy + R * 0.86); ctx.scale(Math.cos(t * 6), 1); ctx.fillStyle = "#f3f4f6"; rr(ctx, -R * 0.22, -3, R * 0.44, 6, 3); ctx.fill(); ctx.restore();
  ctx.restore();
  glass(ctx, flaskPath, "rgba(235,245,255,.12)");
  ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(fx, fy, R * 0.78, -2.6, -1.9); ctx.stroke(); ctx.restore();
  /* pipette d'eau */
  if (s.water > 0){
    var wp = s.water, pxw = fx + R * 0.95, pyw = fy - R * 1.6;
    ctx.save(); ctx.globalAlpha = clamp(wp * 3, 0, 1) * clamp((1 - wp) * 4, 0, 1);
    ctx.fillStyle = "#c0392b"; rr(ctx, pxw - 5, pyw - 34, 10, 14, 4); ctx.fill();
    glass(ctx, function(){ ctx.beginPath(); ctx.moveTo(pxw - 4, pyw - 20); ctx.lineTo(pxw + 4, pyw - 20); ctx.lineTo(pxw + 1, pyw + 14); ctx.lineTo(pxw - 1, pyw + 14); ctx.closePath(); }, "rgba(200,230,255,.6)");
    var dp2 = clamp((wp - 0.15) / 0.4, 0, 1);
    if (dp2 > 0 && dp2 < 1){ ctx.fillStyle = "#3b8be0"; ctx.beginPath(); ctx.arc(lerp(pxw, fx + R * 0.3, dp2), lerp(pyw + 18, liqY, dp2), 3.4, 0, 7); ctx.fill(); }
    ctx.restore();
    label(ctx, "H₂O", pxw - 9, pyw - 26, {size:M.fs, col:"#1d4fae", align:"right", weight:800, alpha:clamp((1 - wp) * 4, 0, 1)});
  }
  return {fx:fx, fy:fy, R:R};
}
/* <v8 org-grignard-preparation> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » qui se tourne : le montage à reflux sur sa paillasse, et dans la carte du bas la loupe 3D sur la surface du magnésium, avec l'échelle d'électronégativité */
var Q = D.Q, H = 620, TAU = 6.283185307, PLUS = "#1f66d1", MOINS = "#d2342a";
SFA.sim({
  id:"org-grignard-preparation", ch:"L18", tag:"Organomagnésiens",
  titre:"Préparer un magnésien : la polarité s'inverse",
  resume:"Un ballon à reflux sous gaz sec, des copeaux de magnésium dans l'éther : le bromoéthane coule goutte à goutte, Mg s'insère dans C–Br et le carbone passe de δ+ à δ−. Une goutte d'eau détruit le réactif et dégage de l'éthane.",
  but:"Regarde le montage : le bromoéthane coule goutte à goutte sur le magnésium, l'éther bout doucement (la réaction dégage de la chaleur) et les copeaux disparaissent. Dans la carte, en 3D, un atome de Mg sort de la surface et s'insère dans la liaison C–Br : le halo du carbone passe du bleu (δ+) au rouge (δ−). Règle les quantités, puis touche le flacon d'eau : une goutte détruit une partie du magnésien et de l'éthane se dégage (le ballon de gaz gonfle). Glisse sur le montage ou sur les molécules pour les tourner.",
  aRetenir:"Préparation : R–X + Mg → R–Mg–X, dans un éther anhydre (éthoxyéthane ou THF), sous gaz sec. Le magnésium (χ = 1,31) est bien moins électronégatif que le carbone (χ = 2,55) : dans C–Br, C est δ+ (électrophile) ; dans C–Mg, C est δ− (nucléophile et base très forte). C'est l'inversion de polarité (umpolung). Le carbone est réduit (n.o. −1 → −3) et Mg oxydé (0 → +II). L'eau détruit le magnésien : R–MgX + H₂O → R–H + Mg(OH)X, d'où l'éther anhydre et le gaz sec.",
  piege:"Le magnésien n'est pas un « R⁻ libre » : la liaison C–Mg reste en partie covalente, mais très polarisée vers le carbone. Toute trace d'eau, d'alcool ou d'acide (même faible, comme un –OH ou un –NH) le détruit avant qu'il ne réagisse avec le carbonyle visé. Et la destruction par l'eau n'est pas une oxydoréduction : c'est une réaction acide-base, le n.o. du carbone reste −3.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, TS = 0, G = {}, mem = {}, orb = Q.orbite(c), mode = null, lx = 0, ly = 0, mv = 0, zm = 1, Y0 = 306, st = {a:0.32, b:0.24}, tourne = true;
    var add1 = 0, u = 0, wq = 0, wat = 0, det = 0, eth = 0, kill = 0, fizz = 0, wd = false;
    var mS = k.slider("Masse de magnésium", 0.5, 3, 0.05, 1.2, "g", function(){ stop(); zero(); }), vS = k.slider("Volume de bromoéthane (ρ = 1,46 g/mL)", 1, 8, 0.1, 3.7, "mL", function(){ stop(); zero(); });
    k.button("Recommencer", function(){ stop(); zero(); }, true); k.button("Ajouter une goutte d'eau (0,05 mL)", goutte);
    var demo = D.demo(k, function(){ orb.remet(); mS.set(1.2); vS.set(3.7); tourne = true; st.b = 0.24; zm = 1; zero(); }), ro = k.readouts(["n(Mg) · n(CH₃CH₂Br)", "Réactif limitant", "Magnésien formé", "Éthane dégagé (25 °C, 1 bar)", "n.o. du carbone lié à X", "Polarité de la liaison du C"]), nt = D.note(k);
    function zero(){ add1 = 0; u = 0; wq = 0; wat = 0; det = 0; eth = 0; kill = 0; fizz = 0; wd = false; }
    function stop(){ if (demo.on){ demo.stop(); if (demo.t > 20.6 || wat > 0.45){ wq = 0; wat = 0; } } }
    function goutte(){ var was = demo.on; stop(); if (was){ wq = 0; } if (wq <= 0){ wq = 1; wat = 0; wd = false; } }
    function qte(){ var nMg = mS.value / GR.M_Mg, nX = vS.value * GR.rhoEtBr / GR.M_EtBr, f = Math.min(add1 * nX, nMg); return {nMg:nMg, nX:nX, f:f, viv:Math.max(0, f - det), nd:GR.Vdrop / GR.M_H2O, reste:nMg - f}; }
    /* ---- démo ---- */
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ add1 = D.clamp(0.06 + t / 14.5, 0, 1); u = va(t, [[0, 0], [3.2, 0.10], [6.6, 0.34], [7.2, 0.36], [10.2, 0.69], [12, 0.72], [28, 0.72]]); var eau = t >= 14.6 && t < 21.4; wq = eau ? 1 : 0; wat = eau ? va(t, [[14.6, 0], [17.2, 0.45], [19.6, 0.9], [21.4, 1]]) : 0; var k0 = t >= 17.2 ? Math.min(qte().f, GR.Vdrop / GR.M_H2O) : 0; kill = det = eth = k0; fizz = t >= 17.2 ? Math.max(0, 2.8 - (t - 17.2)) : 0; }
    var TI = [[0, "Comment rendre un carbone négatif ?"], [3.2, [["Avec Br, il est "], ["positif", PLUS]], "Br attire plus les électrons que lui"], [7, "Un atome de magnésium s'insère"], [10.6, [["Avec Mg, il devient "], ["négatif", MOINS]], "Mg attire moins les électrons que lui"], [14.6, "Et si une goutte d'eau tombe ?"], [17.6, [["Elle détruit "], ["≈ 6 % du magnésien", MOINS]], "un gaz s'échappe : l'éthane"], [22, [["Mg rend le carbone "], ["négatif", MOINS]], "à condition de travailler au sec"]];
    c.pointer(function(type, q){ var p = V.pt(q), e = G.eau, sur = e && Math.hypot(p.x - e[0], p.y - e[1]) < 30, bas = p.y > Y0; if (type === "down"){ mv = 0; mode = sur ? "eau" : bas ? "mol" : "maq"; lx = p.x; ly = p.y; } if (mode === "maq" || type === "move"){ if (orb.geste(type, p, sur || bas)){ if (type === "up") mode = null; return; } } if (type === "move"){ c.cv.style.cursor = sur ? "pointer" : "grab"; return; }
      if (type === "drag" && mode === "mol"){ tourne = false; st.a += (p.x - lx) * 0.012; st.b = D.clamp(st.b + (p.y - ly) * 0.012, -0.2, 1.3); lx = p.x; ly = p.y; } if (type === "up"){ if (mode === "eau") goutte(); mode = null; } });
    /* ---- verrerie ---- */
    function gl(W){ return W.n ? "rgba(190,215,245,.9)" : "rgba(52,92,136,.85)"; }
    function tube(x, W, p, q, r, o){ o = o || {}; var A = W.I(p[0], p[1], p[2]), B = W.I(q[0], q[1], q[2]), L = Math.hypot(B[0] - A[0], B[1] - A[1]), h = r * W.rx; x.save(); x.translate(A[0], A[1]); x.rotate(Math.atan2(B[1] - A[1], B[0] - A[0])); D.rr(x, 0, -h, L, 2 * h, Math.min(h, o.b == null ? 3 : o.b)); x.fillStyle = o.f || (W.n ? "rgba(160,200,240,.16)" : "rgba(255,255,255,.55)"); x.fill(); if (o.fn) o.fn(L, h); x.strokeStyle = gl(W); x.lineWidth = o.w || 1.5; D.rr(x, 0, -h, L, 2 * h, Math.min(h, o.b == null ? 3 : o.b)); x.stroke(); if (h > 3.5){ x.strokeStyle = W.n ? "rgba(255,255,255,.35)" : "rgba(255,255,255,.9)"; x.lineWidth = 1.6; x.beginPath(); x.moveTo(4, -h * 0.5); x.lineTo(L - 4, -h * 0.5); x.stroke(); } x.restore(); }
    function souple(x, W, P, col, e){ var i, L = P.map(function(p){ return W.I(p[0], p[1], p[2]); }); x.save(); x.lineCap = x.lineJoin = "round"; [[D.shade(col, -0.2), e], [D.shade(col, 0.3), e * 0.36]].forEach(function(s){ x.strokeStyle = s[0]; x.lineWidth = s[1]; x.beginPath(); x.moveTo(L[0][0], L[0][1]); for (i = 1; i < L.length - 1; i++) x.quadraticCurveTo(L[i][0], L[i][1], (L[i][0] + L[i + 1][0]) / 2, (L[i][1] + L[i + 1][1]) / 2); x.lineTo(L[L.length - 1][0], L[L.length - 1][1]); x.stroke(); }); x.restore(); }
    function hs(i){ var z = Math.sin(i * 127.1 + 3.7) * 43758.5453; return z - Math.floor(z); }
    var RB = 0.25, ZC = 0.42, ZN = 0.76, ZK = 1.30, FA = -0.25, FB = 0.25, ZF = 1.15;
    /* sphère de verre avec son col et son liquide ; niv de 0 à 1 (hauteur) ; sous = dessin dans le liquide */
    function sphere(x, W, a, b, zc, r, hw, zn, niv, col, al, sous){ var P = W.I(a, b, zc), R = r * W.rx, h = hw * W.rx, yn = P[1] - (zn - zc) * W.vz, n = W.n, zl = zc - r + 2 * r * niv, ql = W.I(a, b, zl), rl = Math.sqrt(Math.max(0, r * r - (zl - zc) * (zl - zc))); function f(){ var g = Math.acos(h / R), y1 = P[1] - Math.sqrt(R * R - h * h); x.beginPath(); x.moveTo(P[0] - h, Math.min(yn, y1)); x.lineTo(P[0] - h, y1); x.arc(P[0], P[1], R, -Math.PI + g, -g, true); x.lineTo(P[0] + h, Math.min(yn, y1)); x.closePath(); }
      x.save(); f(); x.fillStyle = n ? "rgba(160,200,240,.16)" : "rgba(255,255,255,.62)"; x.fill(); x.clip(); if (niv > 0.01){ x.save(); x.globalAlpha *= al; x.fillStyle = D.lin(x, P[0] - R, 0, P[0] + R, 0, [[0, D.shade(col, 0.1)], [0.35, D.shade(col, 0.32)], [1, D.shade(col, -0.16)]]); x.beginPath(); x.ellipse(ql[0], ql[1], rl * W.rx, rl * W.ry, 0, 0, Math.PI); x.lineTo(P[0] - R - 2, P[1] + R + 4); x.lineTo(P[0] + R + 2, P[1] + R + 4); x.fill(); x.fillRect(P[0] - R, ql[1] + rl * W.ry * 0.5, 2 * R, 2 * R); x.fillStyle = D.shade(col, 0.45); x.beginPath(); x.ellipse(ql[0], ql[1], rl * W.rx, rl * W.ry, 0, 0, TAU); x.fill(); x.restore(); } if (sous) sous(P, R, ql[1]); x.restore();
      x.save(); f(); x.strokeStyle = gl(W); x.lineWidth = 1.7; x.stroke(); x.strokeStyle = n ? "rgba(255,255,255,.4)" : "rgba(255,255,255,.95)"; x.lineWidth = Math.max(2, R * 0.07); x.lineCap = "round"; x.beginPath(); x.arc(P[0], P[1], R * 0.78, 3.5, 4.3); x.stroke(); x.restore(); return ql; }
    function chauffe(x, W, devant){ var n = W.n, z0 = 0.13, hh = 0.12, r = 0.215, q0 = W.I(0, 0, z0), O = W.I(0, 0, z0 + hh), rx = r * W.rx, ry = r * W.ry; if (!devant){ W.ombre(x, 0, 0, 0.34, 0.24); W.boite(x, -0.27, -0.27, 0, 0.54, 0.54, 0.13, n ? "#51657f" : "#e3e9f0"); W.cyl(x, 0, 0, z0, r, hh, n ? "#3f5876" : "#cdd7e2", {haut:n ? "#1c2c42" : "#5b6b80"}); return; }
      x.save(); x.fillStyle = D.lin(x, q0[0] - rx, 0, q0[0] + rx, 0, n ? [[0, "#34495f"], [0.32, "#5c7694"], [1, "#22344a"]] : [[0, "#b9c6d4"], [0.32, "#eef3f8"], [0.62, "#d3dce6"], [1, "#93a3b6"]]); x.beginPath(); x.ellipse(O[0], O[1], rx, ry, 0, 0, Math.PI); x.lineTo(q0[0] - rx, q0[1]); x.ellipse(q0[0], q0[1], rx, ry, 0, Math.PI, 0, true); x.closePath(); x.fill(); x.strokeStyle = n ? "#8fa3bd" : "#8796a8"; x.lineWidth = 1.3; x.beginPath(); x.ellipse(O[0], O[1], rx, ry, 0, 0, Math.PI); x.stroke(); x.restore(); [[0.1, "#4a5a6e", 0.032], [-0.1, "#ff6a2a", 0.018]].forEach(function(z){ var p = W.I(z[0], 0.272, 0.065); D.disc(x, p[0], p[1], W.S * z[2], z[1]); }); }
    function flacon(x, W, a, b, r, h, col, cap){ W.ombre(x, a, b, r * 1.25, 0.2); W.cyl(x, a, b, 0, r, h, col); W.cyl(x, a, b, h, r * 0.5, 0.05, col); W.cyl(x, a, b, h + 0.05, r * 0.6, 0.05, cap); }
    /* ---- molécules ---- */
    function scene(ctx, U, A, B){ var dk = D.dk(ctx), pj = function(q){ return proj3(q, U.st, U.sc, U.cx, U.cy); }, I = [], pr = A.map(function(q){ var P = pj(q.p); P.r = Math.max(4, q.r * U.sc * (q.el === "Mg" && q.big > 2 ? 0.82 : 1.0) * P.s * (q.big || 1)); return P; });
      B.forEach(function(b){ var s = A[b.a], v = A[b.b], al = (b.alpha == null ? 1 : b.alpha) * Math.min(s.alpha, v.alpha); if (al < 0.03) return; var d = sub(v.p, s.p), L = len(d), n = mul(d, 1 / L), p = pj(add(s.p, mul(n, Math.min(s.r * 0.62, L * 0.4)))), q = pj(sub(v.p, mul(n, Math.min(v.r * 0.62, L * 0.4)))); I.push({z:(p.z + q.z) / 2, f:function(){ bondDraw(ctx, p, q, dk ? {o:b.o, dash:b.dash, col:"#93a5bd"} : b, U.sc, al); }}); });
      A.forEach(function(q, i){ if (q.alpha < 0.03) return; var P = pr[i], R = P.r, col = dk ? {C:"#6c7f9b", Br:"#b5402c"}[q.el] && !q.glow ? {C:"#6c7f9b", Br:"#b5402c"}[q.el] : q.col : q.col; I.push({z:P.z, f:function(){ if (q.glow){ ctx.save(); ctx.globalAlpha = q.alpha; ctx.fillStyle = D.rad(ctx, P.x, P.y, R * 0.5, R * 2.5, [[0, q.glow], [1, D.rgba(q.glow, 0)]]); ctx.beginPath(); ctx.arc(P.x, P.y, R * 2.5, 0, 7); ctx.fill(); ctx.restore(); } ball(ctx, P.x, P.y, R, col, q.alpha);
        if (q.lab){ ctx.save(); ctx.globalAlpha = q.alpha; D.T(ctx, q.lab, P.x, P.y + 0.5, {s:D.clamp(R * 0.9, 13, 26), w:800, c:"#ffffff", halo:"rgba(15,27,45,.5)", hw:3}); ctx.restore(); } if (q.badge) badge(ctx, P.x + (R + 9) * 0.55, P.y - (R + 9) * 0.86, q.badge, q.badgeCol, q.alpha, 12.5); }}); });
      I.sort(function(s, v){ return s.z - v.z; }).forEach(function(q){ q.f(); }); return pr; }
    function loupe(ctx, W, x0, y0, w, h){ var dk = D.dk(ctx), A = [], B = [], surf = [], i, j, mi = 0, pol, C1, Ci, Mi, Bi, eau = wq > 0, sc = Math.min(w / (w < 380 ? 7.8 : 7.3), h / 4.3), U = {st:st, sc:sc, cx:x0 + w / 2 + sc * 0.35, cy:y0 + h - sc * 0.55}, GM = "#93ad7c", up = [0, 0.1, -1], bg = [];
      for (j = 1; j >= 0; j--) for (i = -2; i <= 2; i++){ var px = i * 3.2 + (j ? 1.6 : 0); if (Math.abs(px) < 6.6) surf.push([px, -1.3, (j ? -1.38 : 1.38) - 0.6]); } surf.forEach(function(p, q){ if (Math.abs(p[0]) < 0.1) mi = q; });
      if (!eau){ var a1 = ease(u / 0.32), a2 = ease((u - 0.36) / 0.32), a3 = ease((u - 0.76) / 0.20), fl = 0.10 * Math.sin(T0 * 2.1) * (1 - a2), yb = D.lerp(2.05, 1.5, a1) + fl, lev = [0, 1.1 * a3, 0], MgF = [0, 1.15, 0], Mg = add(lerp3(surf[mi], MgF, a2), lev), Br = add(lerp3([1.0, yb, 0], add(MgF, mul(nrm([1, -0.10, 0.1]), 2.45)), a2), lev); C1 = add(lerp3([-0.94, yb, 0], add(MgF, mul(nrm([-1, -0.10, 0]), 2.17)), a2), lev); pol = a2;
        surf.forEach(function(p, q){ if (q !== mi) A.push(At("Mg", p, {big:2.1, col:GM})); }); if (a3 > 0.4) A.push(At("Mg", surf[mi], {big:2.1, col:GM, alpha:D.u(a3, 0.4, 1)})); Mi = A.length; A.push(At("Mg", Mg, {lab:a2 > 0.25 ? "Mg" : null, big:D.lerp(2.1, 1.12, a2), col:D.mix(GM, "#6fa03c", a2), glow:a2 > 0.03 ? "rgba(120,190,80,.40)" : null})); Bi = A.length; A.push(At("Br", Br, {lab:"Br"})); Ci = ethyl(C1, nrm(sub(a2 < 0.5 ? Br : Mg, C1)), up, A, B, {}); B.push({a:Ci, b:Bi, o:1, alpha:1 - a2, dash:a2 > 0.15}); B.push({a:Ci, b:Mi, o:1, alpha:a2, dash:a2 < 0.85}); B.push({a:Mi, b:Bi, o:1, alpha:a2, dash:a2 < 0.85}); if (a3 > 0){ A.forEach(function(q, n){ if (n >= Mi) q.alpha = 1 - D.u(u, 0.94, 0.995); }); } }
      else { var b1 = ease((wat - 0.1) / 0.35), b2 = ease((wat - 0.45) / 0.25), b3 = ease((wat - 0.7) / 0.28), MgW = [0.5, 1.15, 0], dW = nrm([-1, -0.10, 0]); C1 = add(add(MgW, mul(dW, 2.17)), [-1.0 * b3, 0.9 * b3, 0]); surf.forEach(function(p, q){ if (q !== mi) A.push(At("Mg", p, {big:2.1, col:GM})); }); Mi = A.length; A.push(At("Mg", MgW, {lab:"Mg", big:1.12, col:"#6fa03c"})); Bi = A.length; A.push(At("Br", add(MgW, mul(nrm([1, -0.10, 0.1]), 2.45)), {lab:"Br"})); var dX = nrm(mul(dW, -1)); Ci = ethyl(C1, dX, up, A, B, {}); B.push({a:Ci, b:Mi, o:1, alpha:1 - b2, dash:b2 > 0.1}); B.push({a:Mi, b:Bi, o:1});
        var m = add(MgW, mul(dW, 1.08)), Oa = add(m, [0.25, 1.55, 0.2]), O = b2 > 0 ? lerp3(Oa, add(MgW, mul(nrm([0.1, 1, 0.35]), 1.95)), b2) : lerp3(add(m, [2.6, 2.1, 0.6]), Oa, b1), Oi = A.length; A.push(At("O", O, {lab:"O"})); A.push(At("H", add(O, mul(nrm([0.75, 0.6, 0.2]), 0.96)))); B.push({a:Oi, b:Oi + 1, o:1}); var HA = add(O, mul(nrm(sub(add(MgW, mul(dW, 2.17)), O)), 0.96)); A.push(At("H", lerp3(HA, add(C1, mul(dX, 1.09)), b2), {glow:b2 > 0 && b2 < 1 ? "rgba(255,200,60,.6)" : null})); B.push({a:Oi, b:Oi + 2, o:1, alpha:1 - b2, dash:b2 > 0.1}); B.push({a:Ci, b:Oi + 2, o:1, alpha:b2, dash:b2 < 0.9}); B.push({a:Oi, b:Mi, o:1, alpha:b2, dash:b2 < 0.9}); pol = 1 - b2; }
      /* halo du carbone : bleu δ+, rouge δ− */
      var ha = eau ? D.mix("#9aa5b1", MOINS, pol) : D.mix(PLUS, MOINS, pol); A[Ci].glow = D.rgba(ha, 0.42 + 0.18 * Math.sin(T0 * 4)); A[Ci].col = D.mix("#4a5568", ha, 0.82); A[Ci].big = 1.35; A[Ci].lab = "C"; var de = eau ? (pol > 0.5 ? "δ−" : "") : pol < 0.5 ? "δ+" : "δ−"; if (de) bg.push([Ci, de, 0.42]); if (!eau && pol < 0.5) bg.push([Bi, "δ−", 0]); else if (pol >= 0.5) bg.push([Mi, "δ+", 0]);
      var pr = scene(ctx, U, A, B);
      /* δ+ et δ− au-dessus des atomes, au bout d'un fil, tous deux à la même hauteur */
      var ab = eau ? 1 - D.u(wat, 0.06, 0.14) : 1 - D.u(u, 0.9, 0.97); ab *= eau ? 1 : D.clamp(Math.abs(pol - 0.5) / 0.14, 0, 1); if (ab > 0.02 && bg.length){ var yh = 1e9, Rb = D.clamp(sc * 0.30, 13, 17); bg.forEach(function(z){ yh = Math.min(yh, pr[z[0]].y); }); yh = Math.max(y0 + Rb + 5, yh - sc * 1.42); var xs = bg.map(function(z){ return pr[z[0]].x + z[2] * sc; }); if (bg.length > 1 && Math.abs(xs[0] - xs[1]) < 2.3 * Rb){ var mx = (xs[0] + xs[1]) / 2, sx = pr[bg[0][0]].x > pr[bg[1][0]].x ? 1.15 * Rb : -1.15 * Rb; xs = [mx + sx, mx - sx]; } bg.forEach(function(z, n){ var p = pr[z[0]], x = xs[n], co = z[1] === "δ+" ? PLUS : MOINS, l = Math.hypot(x - p.x, yh - p.y) || 1, ux = (x - p.x) / l, uy = (yh - p.y) / l; ctx.save(); ctx.globalAlpha *= ab; D.line(ctx, [[p.x + ux * p.r, p.y + uy * p.r], [x - ux * Rb, yh - uy * Rb]], dk ? D.shade(co, 0.45) : co, 2); ctx.restore(); badge(ctx, x, yh, z[1], co, ab, Rb); }); }
      return {C:pr[Ci], pol:pol, eau:eau, sc:sc}; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), q = qte(), eau = wq > 0, f1 = function(v){ return D.fx(v * 1000, 1); };
      Y0 = Math.round(D.lerp(396, 306, D.ease(zm)));
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (eau) Q.head(ctx, W, wat < 0.45 ? "Une goutte d'eau tombe" : kill > 0 ? [[f1(kill) + " mmol", MOINS], [" détruites"]] : "Rien à détruire encore", wat < 0.45 ? "0,05 mL, soit " + D.fx(q.nd * 1000, 2) + " mmol" : kill > 0 ? "de l'éthane s'échappe" : "le magnésien n'est pas formé"); else Q.head(ctx, W, add1 < 1 ? [["Magnésien : "], [f1(q.viv) + " mmol", MOINS]] : [["Prêt : "], [f1(q.viv) + " mmol", MOINS], [" de magnésien"]], add1 < 1 ? "le bromoéthane coule goutte à goutte" : q.nMg < q.nX ? ["tout le magnésium a réagi, il reste du bromoéthane", "tout le magnésium a réagi"] : ["tout le bromoéthane a réagi, il reste du magnésium", "tout le bromoéthane a réagi"]);
      var A9 = 0.95, B9 = 0.42, rg = 0.125 * (1 + 0.32 * (1 - Math.exp(-Math.max(0, eth - kill * D.clamp(fizz / 2.8, 0, 1)) / 0.003))), zT = ZK + 0.05 + 2 * rg, SS = Math.min((W - 14) / 2.37, (Y0 - 84) / 2.42), Y = Q.cadre(SS, W * 0.5, 88 + 1.6 * SS, dk, orb, [[-A9, -B9, -0.14], [A9, -B9, -0.14], [A9, B9, -0.14], [-A9, B9, -0.14], [0, 0, zT + 0.02], [FA, FB, 1.68]], W, 78, Y0 - 8), I3 = Y.I, bout = add1 < 1 && !(eau && wat > 0.45) ? 1 : 0.3;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d" + SS.toFixed(1), function(x){ Y.socle(x, -A9, A9, -B9, B9, {sol:"carrelage", pas:0.21, ep:0.14}); souple(x, Y, [[0.03, -0.05, 0.86], [0.30, -0.22, 0.72], [0.44, -0.32, 0.10], [0.62, -0.34, 0.03], [0.95, -0.34, 0.03]], "#3f8fd0", SS * 0.045); souple(x, Y, [[0.03, -0.05, 1.20], [0.26, -0.26, 1.16], [0.34, -0.36, 0.40], [0.50, -0.24, 0.03], [0.95, -0.22, 0.03]], "#d0644f", SS * 0.045);
          Y.ombre(x, 0, -0.31, 0.15, 0.18); Y.boite(x, -0.13, -0.39, 0, 0.26, 0.16, 0.035, dk ? "#42566f" : "#77879b"); Y.tige(x, [0, -0.31, 0.03], [0, -0.31, 1.34], 0.030, dk ? "#9fb2ca" : "#a9b6c5"); [0.71, 1.06].forEach(function(z){ Y.tige(x, [0, -0.31, z], [0, -0.05, z], 0.028, dk ? "#7f93ad" : "#8291a5"); Y.boite(x, -0.03, -0.34, z - 0.03, 0.06, 0.06, 0.06, dk ? "#c2453a" : "#d2503f"); }); });
        var gris = D.mix("#a9d6f2", "#b7b09a", 0.55 * D.clamp(q.viv / 0.05, 0, 1)); if (det > 0) gris = D.mix(gris, "#e9eef2", 0.55 * D.clamp(det / 0.0028, 0, 1)); if (dk) gris = D.mix(gris, "#101a2b", 0.25);
        function montage(){ var i; chauffe(ctx, Y, 0); var niv = 0.44 + 0.07 * add1, nc = Math.round(16 * D.clamp(q.reste / (1.2 / 24.305), 0, 1.5));
          /* col latéral, derrière le ballon */
          tube(ctx, Y, [-0.10, 0.10, ZC + 0.14], [FA, FB, ZC + 0.37], 0.036, {b:3});
          sphere(ctx, Y, 0, 0, ZC, RB, 0.052, ZN, niv, gris, 0.86, function(P, R, yl){ for (i = 0; i < nc; i++){ var an = i * 2.4 + T0 * 0.9 * (0.7 + 0.5 * hs(i)), rr2 = R * (0.18 + 0.5 * hs(i + 7)), X = P[0] + Math.cos(an) * rr2, Yy = P[1] + R * 0.66 + Math.sin(an) * rr2 * 0.34 - R * 0.14 * hs(i + 3); ctx.save(); ctx.translate(X, Yy); ctx.rotate(an * 1.3); ctx.strokeStyle = dk ? "#c3cede" : "#6e7886"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(0, 0, R * 0.085, 0.3, 2.7); ctx.stroke(); ctx.restore(); }
            var nb = Math.round(bout * 13 + (fizz > 0 ? 16 : 0)); for (i = 0; i < nb; i++){ var ub = (T0 * (0.7 + 0.5 * hs(i)) + hs(i + 40)) % 1, bx = P[0] + (hs(i + 9) - 0.5) * R * 1.3, by = D.lerp(P[1] + R * 0.8, yl, ub); D.disc(ctx, bx, by, (1.2 + 2 * hs(i + 3)) * (0.5 + 0.5 * ub), "rgba(255,255,255,.8)"); } });
          chauffe(ctx, Y, 1);
          /* réfrigérant : eau froide autour, gouttes d'éther qui retombent */
          tube(ctx, Y, [0, 0, ZN - 0.03], [0, 0, ZN + 0.05], 0.060, {b:3}); tube(ctx, Y, [0, 0, ZN + 0.04], [0, 0, ZK], 0.088, {b:7, f:dk ? "rgba(60,130,190,.42)" : "rgba(122,196,236,.62)", w:1.7, fn:function(L, hh){ ctx.strokeStyle = dk ? "rgba(190,225,255,.5)" : "rgba(255,255,255,.85)"; ctx.lineWidth = 2; ctx.lineCap = "round"; for (i = 0; i < 6; i++){ var z = (T0 * 20 + i * L / 6) % L; [-0.7, 0.7].forEach(function(s){ ctx.globalAlpha = Math.min(1, z / 12, (L - z) / 12); ctx.beginPath(); ctx.moveTo(z, s * hh); ctx.lineTo(Math.min(L - 2, z + 8), s * hh); ctx.stroke(); }); } ctx.globalAlpha = 1; ctx.fillStyle = dk ? "#14233a" : "#f4f9fd"; ctx.fillRect(0, -hh * 0.36, L, hh * 0.72); for (i = 0; i < 4; i++){ var w2 = (T0 * 0.45 + i / 4) % 1; ctx.fillStyle = "#4fa8dc"; ctx.globalAlpha = bout * 0.9 * Math.min(1, 6 * w2); ctx.beginPath(); ctx.ellipse(L * 0.72 * (1 - w2), (i % 2 ? 1 : -1) * hh * 0.2, 3.4, 2, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; ctx.strokeStyle = gl(Y); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(0, -hh * 0.36); ctx.lineTo(L, -hh * 0.36); ctx.moveTo(0, hh * 0.36); ctx.lineTo(L, hh * 0.36); ctx.stroke(); }});
          /* ballon de gaz sec, qui gonfle quand l'éthane arrive */
          tube(ctx, Y, [0, 0, ZK], [0, 0, ZK + 0.07], 0.034, {b:2}); var pb = I3(0, 0, ZK + 0.05 + rg), Rb = rg * Y.rx; ctx.fillStyle = D.rad(ctx, pb[0] - Rb * 0.35, pb[1] - Rb * 0.4, Rb * 0.05, Rb * 1.35, dk ? [[0, "#a8d0ff"], [0.5, "#3f83d8"], [1, "#1f4f94"]] : [[0, "#dcecff"], [0.45, "#5fa2ec"], [1, "#2b66b8"]]); ctx.beginPath(); ctx.ellipse(pb[0], pb[1], Rb, Rb * 1.06, 0, 0, TAU); ctx.fill(); if (fizz > 0) for (i = 0; i < 6; i++){ var uf = (T0 * 0.8 + i / 6) % 1, pf = I3(0, 0, D.lerp(ZN, ZK + 0.1, uf)); D.disc(ctx, pf[0] + (i % 2 ? 2 : -2), pf[1], 2.6, "rgba(255,150,60,.95)"); } }
        /* ampoule de coulée : bromoéthane, robinet, gouttes */
        function ampoule(){ var z0 = ZC + 0.33; tube(ctx, Y, [FA, FB, z0], [FA, FB, ZF - 0.10], 0.022, {b:2}); sphere(ctx, Y, FA, FB, ZF, 0.125, 0.036, ZF + 0.20, 0.80 * (1 - add1) + 0.02, dk ? "#b9822a" : "#eab04c", 0.9); var r0 = I3(FA, FB, ZF - 0.19); ctx.fillStyle = dk ? "#2f9d68" : "#1f8f5c"; D.rr(ctx, r0[0] - SS * 0.085, r0[1] - 3.5, SS * 0.17, 7, 3.5); ctx.fill(); D.disc(ctx, r0[0], r0[1], 5, dk ? "#4fc48c" : "#35b27a"); var bt = I3(FA, FB, ZF + 0.22); ctx.fillStyle = dk ? "#7f93ad" : "#8291a5"; D.rr(ctx, bt[0] - SS * 0.055, bt[1] - 5, SS * 0.11, 9, 3); ctx.fill();
          if (add1 < 1 && !eau) for (var i = 0; i < 2; i++){ var ug = (T0 * 0.9 + i / 2) % 1, g0 = I3(FA, FB, ZF - 0.22), g1 = I3(FA, FB, z0 + 0.03), g2 = I3(-0.08, 0.08, ZC), P = ug < 0.5 ? [g0[0], D.lerp(g0[1], g1[1], ug * 2)] : [D.lerp(g1[0], g2[0], ug * 2 - 1), D.lerp(g1[1], g2[1], ug * 2 - 1)]; ctx.fillStyle = dk ? "#ffc46a" : "#d98a12"; ctx.beginPath(); ctx.ellipse(P[0], P[1], 3, 4.2, 0, 0, TAU); ctx.fill(); }
          if (eau && wat < 0.5){ var ap = Math.min(1, wat / 0.05, (0.5 - wat) / 0.05), uw = D.u(wat, 0.14, 0.42); ctx.save(); ctx.globalAlpha = ap; Y.tige(ctx, [FA, FB, ZF + 0.28], [FA, FB, ZF + 0.38], 0.03, "#cfe4f5"); Y.tige(ctx, [FA, FB, ZF + 0.38], [FA, FB, ZF + 0.46], 0.075, "#2f7fd0"); ctx.restore(); var e0 = I3(FA, FB, ZF + 0.26), e1 = I3(FA, FB, z0 + 0.03), e2 = I3(-0.06, 0.06, ZC), E = uw < 0.6 ? [e0[0], D.lerp(e0[1], e1[1], uw / 0.6)] : [D.lerp(e1[0], e2[0], (uw - 0.6) / 0.4), D.lerp(e1[1], e2[1], (uw - 0.6) / 0.4)]; if (uw < 1){ D.disc(ctx, E[0], E[1], 6.5, "#ffffff"); D.disc(ctx, E[0], E[1], 5, "#1f8fd6"); } } }
        Y.trie(ctx, [[0, 0, montage], [FA, FB - 0.001, ampoule], [0.70, -0.06, function(){ flacon(ctx, Y, 0.70, -0.06, 0.085, 0.24, dk ? "#7a5a2c" : "#b98548", dk ? "#2c3c52" : "#33455e"); }], [0.52, 0.22, function(){ flacon(ctx, Y, 0.52, 0.22, 0.075, 0.18, dk ? "#3b7fb8" : "#8fd0f2", "#1f66d1"); }]]); });
      var pe = I3(0.52, 0.22, 0.12); G.eau = pe; if (!on && !eau) D.raw(ctx, function(){ D.appel(ctx, pe[0], pe[1], 17, PLUS, T0); });
      /* étiquettes */
      var ts = mob ? 13.5 : 14.5, pf2 = I3(FA, FB, ZF + 0.05), pb2 = I3(0, 0, ZK + 0.05 + rg), pv = I3(0.14, -0.14, ZC + 0.08); if (!(mob && eau && wat < 0.5)) Q.tag(ctx, pf2[0] - (mob ? 30 : 86), mob ? Math.max(100, pf2[1] - 76) : pf2[1] - 20, [[eau && wat < 0.5 ? "goutte d'eau" : "bromoéthane", eau && wat < 0.5 ? PLUS : "#a86200", ts]], pf2[0] - (mob ? 2 : SS * 0.13), pf2[1] - (mob ? 34 : 6), W);
      Q.tag(ctx, pb2[0] + (mob ? 82 : 96), Math.max(94, pb2[1]), [[eth > 0 && !(on && t > 21.9) ? "+ éthane" : "argon sec", eth > 0 && !(on && t > 21.9) ? "#c05a10" : "#1a5fa8", ts]], pb2[0] + rg * Y.rx - 1, pb2[1], W); Q.tag(ctx, pv[0] + (mob ? 96 : 130), pv[1] - (mob ? D.lerp(54, 26, D.ease(zm)) : 44), [["magnésien", "#10305c", ts], [f1(q.viv) + " mmol", MOINS, mob ? 15 : 17]], pv[0] + 4, pv[1], W);
      var pl = I3(0.52, 0.22, 0); D.raw(ctx, function(){ D.T(ctx, "eau", pl[0], pl[1] + 15, {s:13, w:800, c:dk ? "#9cc8ff" : PLUS, halo:dk ? "rgba(16,26,43,.85)" : "rgba(255,255,255,.9)"}); });
      if (!SFA.studio && !mob) orb.conseil(ctx, 90, Y0 - 20, T0);
      /* carte : la loupe 3D, puis l'échelle d'électronégativité */
      Q.carte(ctx, 12, Y0, W - 24, H - Y0 - 10); var hl = 146, res; ctx.save(); hl = H - Y0 - 10 - 68; D.rr(ctx, 12, Y0, W - 24, H - Y0 - 10, 14); ctx.clip(); D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, Y0, 0, Y0 + hl, dk ? [[0, "#1b2c47"], [1, "#22364f"]] : [[0, "#ffffff"], [1, "#e8f0f8"]]); ctx.fillRect(12, Y0, W - 24, hl); ctx.save(); ctx.beginPath(); ctx.rect(12, Y0, W - 24, hl); ctx.clip(); res = loupe(ctx, W, 12, Y0, W - 24, hl); ctx.restore(); D.line(ctx, [[12, Y0 + hl], [W - 12, Y0 + hl]], dk ? "rgba(150,180,230,.25)" : "rgba(15,27,45,.12)", 1); }); ctx.restore();
      if (!SFA.studio && mob) orb.conseil(ctx, 92, Y0 + 20, T0);
      D.T(ctx, "surface du magnésium", 24, Y0 + hl + 14, {s:12.5, w:700, c:"#4f7a2a", a:"left"}); D.T(ctx, mob ? "électronégativité" : "échelle d'électronégativité", W - 24, Y0 + hl + 14, {s:12.5, w:700, c:D.MUT, a:"right"});
      var eX = function(v){ return 46 + (v - 1.31) / (2.96 - 1.31) * (W - 46 - 62); }, ye = Y0 + hl + 39, ba = res.pol < 0.5 && !res.eau, ok = !res.eau || res.pol > 0.5; D.line(ctx, [[eX(1.31) - 16, ye], [eX(2.96) + 22, ye]], "#c3cedb", 5); [["Mg 1,31", 1.31, "#4f7a2a"], ["C 2,55", 2.55, D.INK], ["Br 2,96", 2.96, "#9a2a1c"]].forEach(function(e, i){ D.disc(ctx, eX(e[1]), ye, 6, e[2]); D.T(ctx, e[0], eX(e[1]) + (i === 1 ? -6 : i === 2 ? 8 : 0), ye + 18, {s:14, w:800, c:e[2]}); });
      if (ok){ var xa = eX(ba ? 2.55 : 1.31) + 9, xb = eX(ba ? 2.96 : 2.55) - 9, ce = ba ? PLUS : MOINS; D.arrow(ctx, xa, ye, xb, ye, ce, 4, 12); } V.end();
      /* cases et note */
      var Vm = GR.R * GR.T / GR.P * 1000, lim = q.nMg < q.nX - 1e-9 ? "Mg (" + f1(q.nMg) + " mmol)" : q.nX < q.nMg - 1e-9 ? "CH₃CH₂Br (" + f1(q.nX) + " mmol)" : "aucun (proportions égales)"; ro.set(0, f1(q.nMg) + " mmol · " + f1(q.nX) + " mmol"); ro.set(1, lim); ro.set(2, f1(q.viv) + " mmol (max " + f1(Math.min(q.nMg, q.nX)) + ")"); ro.set(3, D.fx(eth * Vm * 1000, 0) + " mL (" + D.fx(eth * 1000, 2) + " mmol)"); ro.set(4, "−1 (C–Br) → −3 (C–Mg)" + (eth > 0 ? " ; −3 dans l'éthane" : "")); ro.set(5, "C δ+ (Δχ = " + D.fx(GR.chi.Br - GR.chi.C, 2) + ") → C δ− (Δχ = " + D.fx(GR.chi.C - GR.chi.Mg, 2) + ")");
      nt("Bromoéthane : " + D.fx(vS.value * GR.rhoEtBr, 2) + " g / " + D.fx(GR.M_EtBr, 2) + " g/mol = " + f1(q.nX) + " mmol ; magnésium : " + D.fx(mS.value, 2) + " g / " + D.fx(GR.M_Mg, 3) + " g/mol = " + f1(q.nMg) + " mmol. " + (kill > 0 ? "Une goutte d'eau (0,05 g, " + D.fx(q.nd * 1000, 2) + " mmol) a détruit " + D.fx(kill * 1000, 2) + " mmol de magnésien : V(éthane) = nRT/P = " + D.fx(kill * Vm * 1000, 0) + " mL. " : "Une seule goutte d'eau (" + D.fx(q.nd * 1000, 2) + " mmol) détruirait autant de magnésien. ") + "<i>Le vrai mécanisme passe par des transferts d'un électron à la surface du métal ; la loupe montre le bilan. L'éther qui solvate Mg n'est pas dessiné. Le bromoéthane est incolore : la couleur sert à le suivre.</i>", kill > 0 ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (tourne){ TS += dt; st.a = 0.32 + 0.20 * Math.sin(TS * 0.5); } var zc = demo.on ? (demo.t < 14.2 || demo.t > 21.7 ? 1 : 0) : wq > 0 ? 0 : 1; zm = D.clamp(zm + (zc > zm ? 1 : -1) * Math.min(Math.abs(zc - zm), dt / 0.7), 0, 1);
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; zm = 1; } drive(demo.t); } else { if (add1 < 1) add1 = Math.min(1, add1 + dt / 18); u = (u + dt / 7) % 1; if (wq > 0){ wat = Math.min(1, wat + dt / 5); if (wat >= 0.45 && !wd){ var q = qte(); kill = Math.min(q.viv, q.nd); det += kill; eth += kill; wd = true; fizz = kill > 0 ? 2.8 : 0; } if (wat >= 1){ wq = 0; wd = false; u = 0.7; } } if (fizz > 0) fizz -= dt; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 org-grignard-preparation> */
var BROM_GEO = {
 R:{el:"CCCCCCHHHHHHHHHH", p:[[-1.205,0.74,0.036],[-0.052,1.414,-0.032],[1.293,0.735,-0.085],[1.201,-0.723,0.363],[0.038,-1.401,-0.367],[-1.276,-0.765,0.085],[-2.141,1.31,0.058],[-0.088,2.509,-0.051],[1.99,1.267,0.566],[1.673,0.772,-1.109],[1.029,-0.766,1.438],[2.131,-1.239,0.122],[0.031,-2.464,-0.129],[0.158,-1.268,-1.442],[-1.493,-1.081,1.108],[-2.082,-1.108,-0.566]], b:[[0,1,2],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],[0,6,1],[1,7,1],[2,8,1],[2,9,1],[3,10,1],[3,11,1],[4,12,1],[4,13,1],[5,14,1],[5,15,1]]},
 P1a:{el:"CCCCCCHHHHHHHHHHBB", p:[[-1.241,0.727,-0.276],[-0.008,1.437,0.286],[1.256,0.726,-0.202],[1.241,-0.727,0.276],[0.008,-1.437,-0.286],[-1.256,-0.726,0.202],[-2.142,1.234,0.072],[0.003,2.472,-0.055],[2.135,1.231,0.198],[1.288,0.749,-1.292],[1.209,-0.751,1.365],[2.142,-1.234,-0.072],[-0.003,-2.472,0.055],[0.04,-1.413,-1.375],[-1.288,-0.749,1.292],[-2.135,-1.231,-0.198],[-0.065,1.395,2.225],[-1.184,0.769,-2.215]], b:[[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],[1,16,1],[0,17,1],[0,6,1],[1,7,1],[2,8,1],[2,9,1],[3,10,1],[3,11,1],[4,12,1],[4,13,1],[5,14,1],[5,15,1]], cip:"(1S,2S)", dih:180.0, x1:17, x2:16},
 P1e:{el:"CCCCCCHHHHHHHHHHBB", p:[[-1.24,0.725,0.286],[-0.009,1.439,-0.276],[1.257,0.725,0.203],[1.24,-0.725,-0.286],[0.009,-1.439,0.276],[-1.257,-0.725,-0.203],[-1.204,0.741,1.375],[-0.045,1.423,-1.365],[1.293,0.741,1.292],[2.134,1.233,-0.198],[2.142,-1.234,0.055],[1.204,-0.741,-1.375],[0.045,-1.423,1.365],[-0.003,-2.471,-0.072],[-2.134,-1.233,0.198],[-1.293,-0.741,-1.292],[0.012,3.277,0.344],[-2.845,1.63,-0.321]], b:[[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],[1,16,1],[0,17,1],[0,6,1],[1,7,1],[2,8,1],[2,9,1],[3,10,1],[3,11,1],[4,12,1],[4,13,1],[5,14,1],[5,15,1]], cip:"(1S,2S)", dih:60.0, x1:17, x2:16},
 P2a:{el:"CCCCCCHHHHHHHHHHBB", p:[[-1.241,0.724,0.284],[-0.009,1.439,-0.274],[1.256,0.725,0.207],[1.241,-0.724,-0.284],[0.009,-1.439,0.274],[-1.256,-0.725,-0.207],[-2.143,1.233,-0.059],[0.001,2.471,0.076],[1.289,0.739,1.297],[2.134,1.234,-0.19],[2.143,-1.233,0.059],[1.208,-0.738,-1.373],[0.042,-1.425,1.363],[-0.001,-2.471,-0.076],[-2.134,-1.234,0.19],[-1.289,-0.739,-1.297],[-1.182,0.749,2.222],[-0.068,1.414,-2.213]], b:[[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],[0,16,1],[1,17,1],[0,6,1],[1,7,1],[2,8,1],[2,9,1],[3,10,1],[3,11,1],[4,12,1],[4,13,1],[5,14,1],[5,15,1]], cip:"(1R,2R)", dih:180.0, x1:16, x2:17},
 P2e:{el:"CCCCCCHHHHHHHHHHBB", p:[[-1.24,0.726,-0.284],[-0.01,1.437,0.284],[1.257,0.727,-0.196],[1.24,-0.726,0.284],[0.01,-1.437,-0.284],[-1.257,-0.727,0.196],[-1.202,0.749,-1.373],[-0.048,1.415,1.374],[2.133,1.233,0.208],[1.295,0.749,-1.285],[1.202,-0.749,1.373],[2.143,-1.232,-0.059],[-0.002,-2.472,0.057],[0.048,-1.414,-1.374],[-1.295,-0.749,1.285],[-2.133,-1.233,-0.208],[-2.847,1.627,0.326],[0.011,3.279,-0.324]], b:[[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],[0,16,1],[1,17,1],[0,6,1],[1,7,1],[2,8,1],[2,9,1],[3,10,1],[3,11,1],[4,12,1],[4,13,1],[5,14,1],[5,15,1]], cip:"(1R,2R)", dih:60.0, x1:16, x2:17},
 W1a:{el:"CCCCCCHHHHHHHHHHBOH", p:[[-1.245,0.731,-0.256],[-0.003,1.435,0.293],[1.256,0.725,-0.209],[1.243,-0.73,0.263],[0.005,-1.435,-0.296],[-1.255,-0.727,0.206],[-2.139,1.234,0.116],[0.006,2.472,-0.046],[2.138,1.228,0.187],[1.279,0.754,-1.298],[1.217,-0.759,1.352],[2.14,-1.236,-0.093],[-0.004,-2.473,0.037],[0.03,-1.404,-1.385],[-1.282,-0.763,1.295],[-2.137,-1.229,-0.195],[-0.04,1.392,2.232],[-1.234,0.783,-1.685],[-2.039,1.214,-1.981]], b:[[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],[1,16,1],[0,17,1],[0,6,1],[1,7,1],[2,8,1],[2,9,1],[3,10,1],[3,11,1],[4,12,1],[4,13,1],[5,14,1],[5,15,1],[17,18,1]], cip:"(1S,2S)", dih:179.0, x1:17, x2:16},
 W1e:{el:"CCCCCCHHHHHHHHHHBOH", p:[[-1.251,0.73,0.218],[0.0,1.431,-0.313],[1.247,0.732,0.234],[1.251,-0.73,-0.218],[-0.0,-1.431,0.313],[-1.247,-0.732,-0.234],[-1.258,0.774,1.307],[0.007,1.387,-1.402],[1.24,0.776,1.323],[2.139,1.232,-0.145],[2.139,-1.227,0.171],[1.258,-0.774,-1.307],[-0.007,-1.387,1.402],[0.003,-2.473,-0.009],[-2.139,-1.232,0.145],[-1.24,-0.776,-1.323],[-0.005,3.285,0.26],[-2.416,1.383,-0.293],[-2.919,1.732,0.447]], b:[[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],[1,16,1],[0,17,1],[0,6,1],[1,7,1],[2,8,1],[2,9,1],[3,10,1],[3,11,1],[4,12,1],[4,13,1],[5,14,1],[5,15,1],[17,18,1]], cip:"(1S,2S)", dih:60.0, x1:17, x2:16},
 W2a:{el:"CCCCCCHHHHHHHHHHBOH", p:[[-1.241,0.724,0.286],[-0.003,1.445,-0.25],[1.258,0.718,0.219],[1.24,-0.725,-0.289],[0.004,-1.442,0.257],[-1.257,-0.719,-0.223],[-2.139,1.239,-0.059],[0.009,2.469,0.127],[1.293,0.719,1.309],[2.138,1.229,-0.172],[2.138,-1.241,0.05],[1.209,-0.726,-1.378],[0.033,-1.439,1.346],[-0.008,-2.471,-0.103],[-2.138,-1.231,0.164],[-1.284,-0.721,-1.312],[-1.201,0.725,2.225],[-0.041,1.467,-1.679],[-0.043,2.382,-1.97]], b:[[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],[0,16,1],[1,17,1],[0,6,1],[1,7,1],[2,8,1],[2,9,1],[3,10,1],[3,11,1],[4,12,1],[4,13,1],[5,14,1],[5,15,1],[17,18,1]], cip:"(1R,2R)", dih:179.0, x1:16, x2:17},
 W2e:{el:"CCCCCCHHHHHHHHHHBOH", p:[[-1.236,0.718,-0.32],[-0.007,1.447,0.226],[1.26,0.714,-0.218],[1.236,-0.718,0.32],[0.007,-1.447,-0.226],[-1.26,-0.714,0.218],[-1.191,0.696,-1.409],[-0.052,1.469,1.315],[2.136,1.234,0.171],[1.305,0.693,-1.307],[1.191,-0.697,1.409],[2.139,-1.24,0.004],[-0.01,-2.468,0.157],[0.052,-1.469,-1.315],[-1.305,-0.693,1.307],[-2.136,-1.234,-0.171],[-2.843,1.648,0.243],[0.016,2.786,-0.276],[-0.048,3.391,0.466]], b:[[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],[0,16,1],[1,17,1],[0,6,1],[1,7,1],[2,8,1],[2,9,1],[3,10,1],[3,11,1],[4,12,1],[4,13,1],[5,14,1],[5,15,1],[17,18,1]], cip:"(1R,2R)", dih:60.0, x1:16, x2:17},
};

/* ====================================================================== */
/* 4. Le pont bromonium et l'addition anti en 3D                           */
/* ====================================================================== */
var BG = {};
Object.keys(BROM_GEO).forEach(function(k2){
  var g = BROM_GEO[k2];
  /* rotation propre (x, y, z) → (x, z, −y) : la face « du dessus » du cycle (+z) pointe vers le haut de l'écran ; la chiralité est conservée */
  BG[k2] = {el:g.el.split("").map(function(e){ return e === "B" ? "Br" : e; }), p:g.p.map(function(q){ return [q[0], q[2], -q[1]]; }), b:g.b, cip:g.cip, dih:g.dih};
});
function dihed(p0, p1, p2, p3){
  var b0 = sub(p0, p1), b1 = nrm(sub(p2, p1)), b2 = sub(p3, p2);
  var v = sub(b0, mul(b1, dot(b0, b1))), w = sub(b2, mul(b1, dot(b2, b1)));
  return Math.abs(Math.atan2(dot(cross(b1, v), w), dot(v, w)) / DEG);
}
function qbez3(a, c, b, t){ var u = 1 - t; return add(add(mul(a, u * u), mul(c, 2 * u * t)), mul(b, t * t)); }
function testTubes(ctx, W, H, xi, water, t){
  var by = H * 0.9, g = ctx.createLinearGradient(0, by, 0, H); g.addColorStop(0, "#9c7a55"); g.addColorStop(1, "#6e5236"); ctx.fillStyle = g; ctx.fillRect(0, by, W, H - by);
  ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(0, by, W, 2);
  /* portoir */
  var rx = 8, rw = Math.min(130, W * 0.3), ry = by - 30;
  ctx.fillStyle = "#c9a36b"; rr(ctx, rx, ry, rw, 9, 3); ctx.fill(); ctx.fillStyle = "#a9824f"; ctx.fillRect(rx + 4, ry + 9, 5, 21); ctx.fillRect(rx + rw - 9, ry + 9, 5, 21);
  var col = water ? [214, 150, 40] : [168, 62, 22], k = 1 - ease((xi - 0.25) / 0.55);
  [0.3, 0.7].forEach(function(f, q){
    var tx = rx + rw * f, tw = 15, th = Math.min(H * 0.24, 92), ty = ry + 18 - th;
    ctx.save();
    ctx.beginPath(); ctx.moveTo(tx - tw / 2, ty); ctx.lineTo(tx - tw / 2, ty + th - tw / 2); ctx.arc(tx, ty + th - tw / 2, tw / 2, PI, 0, true); ctx.lineTo(tx + tw / 2, ty); ctx.closePath();
    ctx.save(); ctx.clip();
    var a = q === 0 ? 0.85 : 0.85 * k, ly = ty + th * 0.38;
    ctx.fillStyle = "rgba(" + col[0] + "," + col[1] + "," + col[2] + "," + a.toFixed(3) + ")"; ctx.fillRect(tx - tw, ly, tw * 2, th);
    ctx.fillStyle = "rgba(225,238,250,.35)"; ctx.fillRect(tx - tw, ly, tw * 2, th);
    ctx.restore();
    ctx.strokeStyle = "rgba(90,115,140,.85)"; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx - tw * 0.22, ty + 6); ctx.lineTo(tx - tw * 0.22, ty + th - tw); ctx.stroke();
    ctx.restore();
  });
  label(ctx, "témoin", rx + rw * 0.3, by + 13, {size:10, col:"#fff", weight:700});
  label(ctx, "+ alcène", rx + rw * 0.7, by + 13, {size:10, col:"#fff", weight:700});
  return {x:rx + rw * 0.7, y:ry - 30};
}
/* <v8 org-bromonium-3d> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : la molécule 3D occupe toute la fenêtre (cadrage qui suit les atomes), le plan du cycle sépare le dessus et le dessous, et la frise du bas se fait glisser */
var H = 610, WY = 90, WB = 492, VERT = "#16803f";
SFA.sim({
  id:"org-bromonium-3d", ch:"c09", tag:"Alcènes",
  titre:"Le pont bromonium et l'addition anti en 3D",
  resume:"Le cyclohexène en 3D : Br₂ s'approche, le pont bromonium bloque une face, et Br⁻ (ou H₂O) n'arrive que par l'autre. On obtient le trans-1,2-dibromocyclohexane, ou la bromhydrine dans l'eau, en mélange racémique.",
  but:"Regarde Br₂ arriver par le dessus du cycle : la double liaison l'attaque, un pont bromonium (cycle à trois atomes, Br⁺) se forme et bloque cette face. Br⁻ doit faire le tour pour attaquer par le dessous, à l'opposé du pont : les deux Br finissent de part et d'autre du cycle (trans). Glisse sur la molécule pour la tourner, touche C1 ou C2 pour choisir le carbone attaqué, fais glisser le rond de la frise pour avancer ou reculer. Passe dans l'eau pour obtenir la bromhydrine. Le tube à essai montre la décoloration du brome.",
  aRetenir:"Addition de Br₂ sur un alcène : (1) la liaison π attaque Br₂, qui se polarise ; il se forme un ion bromonium ponté (Br⁺ lié aux deux carbones) et Br⁻ ; (2) Br⁻ attaque un carbone du pont par la face opposée (comme une SN2) : addition anti. Sur le cyclohexène, le produit est le trans-1,2-dibromocyclohexane, formé diaxial ; la chaise peut ensuite basculer (équilibre diaxial ⇌ diéquatorial ; pour le dibromure, le diaxial reste important car les deux C–Br sont opposés). Les deux carbones du pont sont attaqués aussi souvent (alcène symétrique ; sur un alcène dissymétrique, H₂O attaque le carbone le plus substitué) : mélange racémique (1R,2R) + (1S,2S). Dans l'eau, H₂O (en grand excès) ouvre le pont à la place de Br⁻ : bromhydrine trans (2-bromocyclohexan-1-ol), dont la chaise bascule en diéquatorial (plus stable). Test : Br₂ rouge-brun (dans CH₂Cl₂) ou l'eau de brome orange se décolore.",
  piege:"Le pont n'est pas un carbocation libre : comme Br bloque une face, il n'y a pas de mélange syn/anti, on n'obtient que l'addition anti. « trans » ne veut pas dire un seul stéréoisomère : c'est un racémique. Et le cis-1,2-dibromocyclohexane ne se forme pas par cette voie. Dans l'eau, c'est l'oxygène de H₂O qui se lie au carbone, puis il perd un H⁺.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 23.2, T0 = 0, TS = 0, G = {}, mode = null, lx = 0, ly = 0, mv = 0, F = null, N3 = [0, 1, 0];
    var st = {a:2.66, b:0.22}, xi = 0.02, play = false, hold = 0, cyc = 0;
    var sS = k.seg("Milieu", [["dcm", "Br₂ dans CH₂Cl₂"], ["eau", "Br₂ dans l'eau"]], "dcm", function(){ repart(); });
    var aS = k.seg("Carbone attaqué", [["alt", "C1 puis C2"], ["1", "C1"], ["2", "C2"]], "alt", function(){ repart(); });
    var xS = k.slider("Avancement", 0, 1, 0.005, 0.02, "", function(v){ demo.stop(); play = false; xi = v; });
    k.button("Lecture / pause", function(){ if (demo.on){ demo.stop(); play = false; return; } if (xi >= 0.999) xi = 0; play = !play; hold = 0; }, true);
    var flT = k.toggle("La chaise peut basculer (équilibre de conformation)", true, function(){ if (demo.on){ demo.stop(); play = true; } }), spinT = k.toggle("Rotation automatique", true);
    var demo = D.demo(k, function(){ sS.set("dcm"); flT.set(true); spinT.set(true); cyc = 0; TS = 0; F = null; if (aS.value !== "alt") aS.set("alt"); }), ro = k.readouts(["Étape", "Attaque du pont", "Dièdre X–C1–C2–Y", "Produit", "M(produit)"]), nt = D.note(k);
    function repart(){ demo.stop(); xi = 0; xS.set(0); play = true; hold = 0.4; }
    var KX = [[0, 0.02], [3.3, 0.08], [5.4, 0.19], [7.2, 0.335], [10.4, 0.345], [14.2, 0.6], [16.2, 0.74], [16.8, 0.8], [TF, 0.8]];
    function xt(t){ for (var i = 1; i < KX.length; i++) if (t <= KX[i][0]) return D.lerp(KX[i - 1][1], KX[i][1], D.ease(D.u(t, KX[i - 1][0], KX[i][0]))); return 0.8; }
    var TI = [[0, "Deux Br à fixer : du même côté ?"], [3.3, "Br₂ arrive sur la double liaison"], [5.8, [["Un pont "], ["Br⁺", D.ORANGE], [" bloque le dessus"]], "il est lié aux deux carbones"], [10.4, "Br⁻ doit passer par-dessous"], [14.4, [["Il attaque "], ["à l'opposé du pont", VERT]]], [17.7, [["Un Br de chaque côté : "], ["trans", D.RED]]]];
    /* ---- état de la molécule selon l'avancement x ---- */
    function etat(x, wat, att, flip){ var R = BG.R, Pa = BG[(wat ? "W" : "P") + att + "a"], Pe = BG[(wat ? "W" : "P") + att + "e"], e1 = ease(x / 0.18), e2 = ease((x - 0.18) / 0.14), e3 = ease((x - 0.34) / 0.26), e4 = ease((x - 0.60) / 0.13), e5 = ease((x - 0.74) / 0.07), e6 = flip ? ease((x - 0.82) / 0.14) : 0, cA = att - 1, cO = 1 - cA, A = [], B = [], i;
      for (i = 0; i < 16; i++){ var pb = lerp3(R.p[i], Pa.p[i], 0.3), p = e2 < 1 ? lerp3(R.p[i], pb, e2) : lerp3(pb, Pa.p[i], e4); A.push(At(R.el[i], e6 > 0 ? lerp3(p, Pe.p[i], e6) : p)); }
      R.b.forEach(function(b){ var o = b[2]; if (b[0] + b[1] === 1) o = e2 < 0.5 ? 2 : 1; B.push({a:b[0], b:b[1], o:o}); });
      var mid = mul(add(A[0].p, A[1].p), 0.5), haut = function(h){ return add(mid, mul(N3, h)); }, brA0 = haut(3.0), brAb = haut(1.86), brAP = e6 > 0 ? lerp3(Pa.p[16], Pe.p[16], e6) : Pa.p[16], brA = e2 < 1 ? lerp3(lerp3(haut(3.7), brA0, e1), brAb, e2) : lerp3(brAb, brAP, e4); A.push(At("Br", brA, {lab:"Br"}));
      var dirN = nrm(sub(Pa.p[17], Pa.p[cA])), appr = add(Pa.p[17], mul(dirN, 0.9)), rad = nrm(add(mul(nrm([A[cA].p[0], 0, A[cA].p[2]]), 0.45), nrm([A[cA].p[0] - A[cO].p[0], 0, A[cA].p[2] - A[cO].p[2]]))), brB0 = add(brA0, mul(N3, 2.28)), dep = add(haut(3.7), mul(N3, 2.28)), relB = add(brAb, add(mul(N3, 0.95), mul(rad, 3.15))), Xf = e6 > 0 ? lerp3(Pa.p[17], Pe.p[17], e6) : Pa.p[17];
      if (!wat){ var nu = e3 <= 0 ? lerp3(lerp3(dep, brB0, e1), relB, e2) : e4 <= 0 ? qbez3(relB, add(add(mul(rad, 4.2), [0, 0.2, 0]), A[cA].p), appr, e3) : e6 > 0 ? Xf : lerp3(appr, Xf, e4); A.push(At("Br", nu, {lab:"Br"})); } else A.push(At("O", e4 > 0 ? (e6 > 0 ? Xf : lerp3(appr, Pa.p[17], e4)) : lerp3(add(appr, add(mul(rad, 2.0), [0, -0.3, 0])), appr, e3), {lab:"O"}));
      B.push({a:cO, b:16, o:1, alpha:e2, dash:e2 < 0.9}); B.push({a:cA, b:16, o:1, alpha:e2 * (1 - e4), dash:e2 < 0.9 || e4 > 0.05}); if (!wat) B.push({a:16, b:17, o:1, alpha:1 - e2, dash:e2 > 0.1}); B.push({a:cA, b:17, o:1, alpha:e4, dash:e4 < 0.9}); var iD = 17;
      if (wat){ var Op = A[17].p, hF = e6 > 0 ? lerp3(Pa.p[18], Pe.p[18], e6) : Pa.p[18], hK = add(Op, mul(nrm(sub(hF, Xf)), 0.97)), cv = nrm(sub(Op, A[cA].p)), hL0 = add(Op, mul(nrm(add(mul(cv, 0.5), cross(cv, nrm(sub(hK, Op))))), 0.97)), hL = e5 > 0 ? add(hL0, mul(nrm(add(cv, [0.4, 0.3, -0.5])), 3.2 * e5)) : hL0;
        A.push(At("H", e4 > 0 ? hK : add(Op, mul(nrm([0.5, 0.6, -0.6]), 0.97)))); B.push({a:17, b:18, o:1}); A.push(At("H", e4 > 0 ? hL : add(Op, mul(nrm([-0.6, -0.4, -0.7]), 0.97)), {alpha:1 - ease((x - 0.80) / 0.06), glow:e5 > 0 ? "rgba(255,170,60,.6)" : null})); B.push({a:17, b:19, o:1, alpha:1 - e5, dash:e5 > 0.05});
        A.push(At("Br", e2 > 0 ? lerp3(lerp3(brB0, relB, e2), add(relB, [1.6, 0.6, 1]), e3) : lerp3(dep, brB0, e1), {lab:"Br", alpha:1 - ease((x - 0.46) / 0.12)})); iD = 20; B.push({a:16, b:20, o:1, alpha:1 - e2, dash:e2 > 0.1}); if (e4 > 0.5 && e5 < 1){ A[17].badge = "+"; A[17].badgeCol = D.ORANGE; A[17].badgeA = 1 - e5; A[17].badgeR = 11; } }
      function bd(q, tx, col){ q.badge = tx; q.badgeCol = col; q.badgeR = tx.length > 1 ? 12.5 : 11; }
      if (e2 > 0.5 && (wat || e4 < 0.5)) bd(A[iD], "−", "#1a5fa8"); if (e2 > 0.5 && e4 < 0.5){ bd(A[16], "+", "#c76a00"); A[16].glow = "rgba(240,140,30,.32)"; } if (e1 > 0.4 && e2 <= 0.5){ bd(A[16], "δ+", "#c76a00"); bd(A[iD], "δ−", "#1a5fa8"); } if (e3 > 0 && e4 < 1) A[cA].ring = VERT;
      return {A:A, B:B, mid:mid, e1:e1, e2:e2, e3:e3, e4:e4, e5:e5, e6:e6, cA:cA, cO:cO, iD:iD, appr:appr, relB:relB, ctl:add(add(mul(rad, 4.2), [0, 0.2, 0]), A[cA].p), dirN:dirN, Pa:Pa, Pe:Pe}; }
    /* cadrage : tous les atomes visibles, un peu avant et un peu après l'instant montré */
    function cadre(W, wat, att, flip, x0){ var b = [1e9, -1e9, 1e9, -1e9]; (!x0 && xi > 0.344 && xi < 0.6 ? [0, 0.03, 0.5 - xi, 0.59 - xi] : [-0.03, 0, 0.035, 0.07]).forEach(function(d){ etat(D.clamp((x0 || xi) + d, 0, 1), wat, att, flip).A.forEach(function(q){ if (q.alpha < 0.3) return; var r = rot3(q.p, st.a, st.b), s = 1 / (1 - r[2] * 0.04), m = q.r * 0.8; b[0] = Math.min(b[0], r[0] * s - m); b[1] = Math.max(b[1], r[0] * s + m); b[2] = Math.min(b[2], r[1] * s - m); b[3] = Math.max(b[3], r[1] * s + m); }); }); var sc = Math.min((W - (!x0 && xi > 0.2 && xi < 0.6 ? 46 : 92)) / (b[1] - b[0]), (WB - WY - 56) / (b[3] - b[2]), 74); if (!x0 && xi > 0.2 && xi < 0.74) sc = Math.min(sc, cadre(W, wat, att, flip, 0.78)[0]); return [sc, (b[0] + b[1]) / 2, (b[2] + b[3]) / 2]; }
    /* ---- gestes : tourner, toucher un carbone, glisser sur la frise ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var bas = p.y > WB + 4 && p.x > A.L - 16; function pic(){ var i, r = -1; for (i = 0; i < 2; i++) if (G.pr && Math.hypot(p.x - G.pr[i].x, p.y - G.pr[i].y) < G.pr[i].r + 12) r = i; return r; }
      if (type === "move"){ c.cv.style.cursor = bas ? "ew-resize" : p.y > WY && p.y < WB ? (pic() >= 0 ? "pointer" : "grab") : "default"; return; } if (type === "down"){ mode = bas ? "x" : p.y > WY && p.y < WB ? "r" : null; lx = p.x; ly = p.y; mv = 0; }
      if (mode === "x" && type !== "up"){ demo.stop(); play = false; xi = D.clamp((p.x - A.L) / (A.R - A.L), 0, 1); xS.set(xi); } if (mode === "r" && type === "drag"){ mv += Math.abs(p.x - lx) + Math.abs(p.y - ly); if (mv > 5){ st.a += (p.x - lx) * 0.012; st.b = D.clamp(st.b + (p.y - ly) * 0.012, -1.45, 1.45); spinT.set(false); } lx = p.x; ly = p.y; } if (type === "up"){ if (mode === "r" && mv <= 5){ var z = pic(); if (z >= 0){ aS.set(String(z + 1)); repart(); } } mode = null; } });
    function titre(ctx, W, h, al){ var mob = W < 420, P = typeof h[1] === "string" ? [[h[1]]] : h[1], s = mob ? 23 : 27; D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= al; while (s > 15 && D.segW(ctx, P, s) > W - 48) s -= 0.5; D.seg(ctx, P, 24, h[2] ? 36 : 46, s, "left"); if (h[2]) D.fit(ctx, h[2], 24, 65, W - 46, {s:mob ? 14 : 15.5, w:700, a:"left"}); ctx.restore(); }
    function etq(ctx, t, x, y, col, al, W){ var w = D.tw(ctx, t, 15, 800) + 18; x = D.clamp(x, 18 + w / 2, W - 18 - w / 2); y = D.clamp(y, WY + 20, WB - 20); ctx.save(); ctx.globalAlpha *= al; D.tag(ctx, t, x, y, {s:15, c:col}); ctx.restore(); }
    function tube(ctx, x, y, h, col, al){ var r = 16; function ch(){ ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x - r, y + h - r); ctx.arc(x, y + h - r, r, Math.PI, 0, true); ctx.lineTo(x + r, y); } D.raw(ctx, function(){ ctx.save(); ch(); ctx.closePath(); ctx.clip(); ctx.fillStyle = "rgba(205,224,242,.55)"; ctx.fillRect(x - r, y + h * 0.3, 2 * r, h); ctx.fillStyle = D.rgba(col, 0.9 * al); ctx.fillRect(x - r, y + h * 0.3, 2 * r, h); ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fillRect(x - r + 3.5, y + 3, 2.6, h - 12); ctx.restore(); ch(); ctx.strokeStyle = D.dk(ctx) ? "#9db7d3" : "#7b8fa8"; ctx.lineWidth = 1.6; ctx.stroke(); D.line(ctx, [[x - r - 2, y], [x + r + 2, y]], D.dk(ctx) ? "#9db7d3" : "#7b8fa8", 2.4); }); }
    /* scène triée en profondeur ; les liaisons s'arrêtent à la surface des atomes ; de nuit, mêmes couleurs un peu éclaircies */
    function scene(ctx, U, A, B, X){ var dk = D.dk(ctx), pj = function(q){ return proj3(q, U.st, U.sc, U.cx, U.cy); }, I = X.slice(), pr = A.map(function(q){ var P = pj(q.p); P.r = Math.max(4, q.r * U.sc * 0.82 * P.s); return P; });
      B.forEach(function(b){ var u = A[b.a], v = A[b.b], al = (b.alpha == null ? 1 : b.alpha) * Math.min(u.alpha, v.alpha); if (al < 0.03) return; var d = sub(v.p, u.p), L = len(d), n = mul(d, 1 / L), p = pj(add(u.p, mul(n, Math.min(u.r * 0.62, L * 0.4)))), q = pj(sub(v.p, mul(n, Math.min(v.r * 0.62, L * 0.4)))); I.push({z:(p.z + q.z) / 2, f:function(){ bondDraw(ctx, p, q, b.col || !dk ? b : {o:b.o, dash:b.dash, col:"#93a5bd"}, U.sc, al); }}); });
      A.forEach(function(q, i){ if (q.alpha < 0.03) return; var P = pr[i], R = P.r, col = dk ? {C:"#6c7f9b", Br:"#b5402c"}[q.el] || q.col : q.col; I.push({z:P.z, f:function(){ if (q.glow){ ctx.save(); ctx.globalAlpha = q.alpha; ctx.fillStyle = D.rad(ctx, P.x, P.y, R * 0.5, R * 2.5, [[0, q.glow], [1, "rgba(240,140,30,0)"]]); ctx.beginPath(); ctx.arc(P.x, P.y, R * 2.5, 0, 7); ctx.fill(); ctx.restore(); } ball(ctx, P.x, P.y, R, col, q.alpha); if (q.ring){ ctx.strokeStyle = dk ? "#4fd08a" : q.ring; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(P.x, P.y, R + 2.6, 0, 7); ctx.stroke(); }
        if (q.lab){ ctx.save(); ctx.globalAlpha = q.alpha; D.T(ctx, q.lab, P.x, P.y + 0.5, {s:q.el === "C" ? D.clamp(R * 0.92, 12.5, 16) : D.clamp(R * 0.85, 13, 20), w:800, c:"#ffffff", halo:"rgba(15,27,45,.5)", hw:3}); ctx.restore(); } if (q.badge) badge(ctx, P.x + R * 0.85, P.y - R * 0.85, q.badge, q.badgeCol, (q.badgeA == null ? 1 : q.badgeA) * q.alpha, q.badgeR); }}); });
      I.sort(function(u, v){ return u.z - v.z; }).forEach(function(q){ q.f(); }); return pr; }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, wat = sS.value === "eau", att = aS.value === "alt" ? (cyc % 2 ? 2 : 1) : +aS.value, flip = flT.value, E = etat(xi, wat, att, flip), A = E.A, h = D.titre(t, TI), nu = wat ? "H₂O" : "Br⁻", nC = wat ? 1 : att;
      var stage = xi < 0.18 ? 0 : xi < 0.32 ? 1 : xi < 0.60 ? 2 : xi < 0.74 ? 3 : wat && xi < 0.82 ? 4 : E.e6 > 0.02 && E.e6 < 0.98 ? 5 : 6;
      /* descripteurs R/S du produit, calculés sur les positions */
      var PP = E.Pe.p, cX = function(q){ return q === E.cO ? PP[16] : PP[17]; }, d1 = cipRS(PP[0], cX(0), PP[1], PP[5], PP[6]), d2 = cipRS(PP[1], cX(1), PP[0], PP[2], PP[7]), inv = function(q){ return q === "R" ? "S" : "R"; }, cf = function(u, v){ return wat && E.cA !== 0 ? "(1" + v + ",2" + u + ")" : "(1" + u + ",2" + v + ")"; }, cip = cf(d1, d2), cipO = cf(inv(d1), inv(d2)), nom = wat ? "trans-2-bromocyclohexan-1-ol " : "trans-1,2-dibromocyclohexane ";
      if (on) titre(ctx, W, h, D.u(t, h[0], h[0] + 0.3)); else titre(ctx, W, [0].concat([["Br₂ arrive par le dessus", "la double liaison le polarise : δ+ et δ−"], [[["Le pont "], ["Br⁺", D.ORANGE], [" se forme"]], "il est lié aux deux carbones"], [nu + " passe par-dessous", "la face du dessus est bloquée"], [[[nu + " attaque "], ["à l'opposé", VERT]], "le pont s'ouvre : addition anti"], ["L'oxygène perd un H⁺", "l'eau le reprend"], ["La chaise bascule", wat ? "OH et Br deviennent équatoriaux, plus stables" : "équilibre diaxial ⇌ diéquatorial"], [[["Produit "], ["trans " + cip, D.RED]], wat ? "une bromhydrine : Br et OH de part et d'autre" : "les deux Br sont de part et d'autre"]][stage]), 1);
      /* fenêtre : la molécule en grand */
      D.card(ctx, 10, WY, W - 20, WB - WY, 14); ctx.save(); D.rr(ctx, 10, WY, W - 20, WB - WY, 14); ctx.clip();
      var q = cadre(W, wat, att, flip); if (!F) F = q; else { var f = 1 - Math.exp(-(dt || 0) * 3.2); F = F.map(function(v, i){ return v + (q[i] - v) * f; }); } var sc = F[0], U = {st:st, sc:sc, cx:W / 2 - F[1] * sc + 4, cy:(WY + WB) / 2 + F[2] * sc}, pj = function(p){ return proj3(p, st, sc, U.cx, U.cy); }, X = [], i;
      /* plan du cycle : ce qui sépare le dessus du dessous */
      ctx.save(); ctx.beginPath(); for (i = 0; i <= 48; i++){ var w = i / 48 * 2 * Math.PI, z = pj([Math.cos(w) * 3.1, 0, Math.sin(w) * 3.1]); ctx[i ? "lineTo" : "moveTo"](z.x, z.y); } ctx.closePath(); ctx.fillStyle = "rgba(26,95,168,.08)"; ctx.fill(); ctx.strokeStyle = "rgba(26,95,168,.28)"; ctx.lineWidth = 1.4; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.restore();
      var pi = (1 - E.e2) * 0.9; if (pi > 0.03) [1, -1].forEach(function(g){ var P = pj(add(E.mid, mul(N3, 0.72 * g))), r = 0.85 * sc * P.s; X.push({z:P.z - 0.1, f:function(){ ctx.fillStyle = D.rad(ctx, P.x, P.y, 1, r * 1.1, [[0, "rgba(118,92,230," + (0.5 * pi).toFixed(3) + ")"], [1, "rgba(118,92,230,0)"]]); ctx.beginPath(); ctx.ellipse(P.x, P.y, r * 1.3, r * 0.85, 0, 0, 7); ctx.fill(); }}); });
      var vo = E.e2 * (1 - E.e4); if (vo > 0.03){ var cz = pj([0, 1.25, 0]); X.push({z:-9, f:function(){ ctx.save(); ctx.globalAlpha = vo; ctx.beginPath(); for (i = 0; i <= 24; i++){ var w = i / 24 * Math.PI, r = pj([0, 0, 0]), ax = 3.1 * sc, ay = 2.5 * sc; ctx[i ? "lineTo" : "moveTo"](r.x - Math.cos(w) * ax, r.y - Math.sin(w) * ay); } ctx.closePath(); ctx.fillStyle = D.rad(ctx, cz.x, cz.y, 4, 3.2 * sc, [[0, "rgba(214,57,47,.20)"], [1, "rgba(214,57,47,.04)"]]); ctx.fill(); ctx.restore(); }}); }
      /* chemin de l'attaque, par le dessous */
      var fa = D.clamp(Math.min(E.e3 * 3, 1) * (1 - E.e4 * 1.4), 0, 1), vt = D.dk(ctx) ? "#4fd08a" : VERT; if (fa > 0.03) X.push({z:-8, f:function(){ var L = [], j, e; if (!wat) for (j = 0; j <= 20; j++){ e = D.lerp(E.e3, 1, j / 20); if (E.e3 < 0.99){ var g = pj(qbez3(E.relB, E.ctl, E.appr, e)); L.push([g.x, g.y]); } } var s0 = pj(E.appr), s1 = pj(A[E.cA].p), d = Math.hypot(s1.x - s0.x, s1.y - s0.y), m = 1 - sc * 0.44 / d; L.push([s0.x, s0.y]); L.push([D.lerp(s0.x, s1.x, m - 0.07), D.lerp(s0.y, s1.y, m - 0.07)]); ctx.save(); ctx.globalAlpha = fa; D.line(ctx, L, vt, 3, [8, 6]); D.arrow(ctx, D.lerp(s0.x, s1.x, m - 0.1), D.lerp(s0.y, s1.y, m - 0.1), D.lerp(s0.x, s1.x, m), D.lerp(s0.y, s1.y, m), vt, 3, 14); ctx.restore(); }});
      [0, 1].forEach(function(g){ A[g].lab = "C" + (wat ? (g === E.cA ? 1 : 2) : g + 1); }); var pr; D.raw(ctx, function(){ pr = G.pr = scene(ctx, U, A, E.B, X); });
      /* flèches des doublets : la liaison π vers Br, puis Br–Br vers le second Br */
      var fb = D.clamp(Math.min(D.u(xi, 0.10, 0.14), 1 - D.u(xi, 0.2, 0.24)), 0, 1); if (fb > 0.03){ var m0 = pj(E.mid), b1 = pr[16], b2 = pr[E.iD], mb = [(b1.x + b2.x) / 2, (b1.y + b2.y) / 2]; curly(ctx, m0.x + 4, m0.y - sc * 0.35, b1.x + b1.r * 0.9, b1.y + b1.r * 0.55, 26, "#1a5fa8", fb, D.u(xi, 0.10, 0.15), 2.8); curly(ctx, mb[0], mb[1], b2.x + b2.r * 1.02, b2.y + b2.r * 0.35, 24, "#1a5fa8", fb, D.u(xi, 0.12, 0.17), 2.8); }
      /* repères et étiquettes */
      var cot = pj(E.relB).x > pj(E.mid).x ? -1 : 1;
      if (vo > 0.5 && xi < 0.5){ var hx = pr[16]; etq(ctx, "dessus bloqué", mob ? hx.x + cot * 34 : hx.x + cot * (hx.r + 78), mob ? hx.y - hx.r - 28 : hx.y - 4, D.RED, D.u(vo, 0.5, 0.9) * (1 - D.u(xi, 0.44, 0.5)), W); }
      if (fa > 0.3){ var s2 = pj(E.appr); etq(ctx, "par-dessous", s2.x + cot * (sc * 0.6 + 62), s2.y + 6, VERT, fa, W); }
      if (xi >= 0.76 && E.e6 < 0.25 && !wat){ var ff = D.u(xi, 0.76, 0.79) * (1 - E.e6 * 4), ha = A[16].p[1] > A[17].p[1] ? [pr[16], pr[17]] : [pr[17], pr[16]]; ["au-dessus", "au-dessous"].forEach(function(z, i){ var p = ha[i], w = D.tw(ctx, z, 15, 800) + 18, d = p.r + 9 + w / 2; etq(ctx, z, p.x + d + w / 2 > W - 18 ? p.x - d : p.x + d, p.y, "#8d2417", ff, W); }); }
      ctx.restore();
      /* carte du bas : test du brome et frise */
      D.card(ctx, 10, WB + 10, W - 20, H - WB - 20); var k0 = 1 - ease((xi - 0.25) / 0.55), cb = wat ? "#d69628" : "#a83e16", ty = WB + 17; tube(ctx, 40, ty, 68, cb, 1); tube(ctx, 92, ty, 68, cb, k0); D.T(ctx, "témoin", 41, ty + 80, {s:12.5, w:700, c:D.MUT}); D.T(ctx, "+ alcène", 94, ty + 80, {s:12.5, w:700, c:D.MUT});
      var Z = G.A = {L:mob ? 150 : 168, R:W - 34}, yf = WB + 57, zx = function(v){ return Z.L + v * (Z.R - Z.L); }; D.line(ctx, [[Z.L, yf], [Z.R, yf]], "#c3cedb", 5); D.line(ctx, [[Z.L, yf], [zx(xi), yf]], D.BLUE, 5); [[0.09, "arrivée", -1], [0.33, "pont", 1], [0.58, "dessous", -1], [0.8, "trans", 1]].forEach(function(s){ var ok = xi >= s[0] - 0.02; D.disc(ctx, zx(s[0]), yf, 5.5, ok ? D.BLUE : "#9fb0c3"); D.T(ctx, s[1], zx(s[0]), yf + 23 * s[2], {s:14, w:800, c:ok ? D.BLUE : D.MUT}); }); if (!on && !play) D.appel(ctx, zx(xi), yf, 9, D.BLUE, T0); D.dot(ctx, zx(xi), yf, D.BLUE, 8.5); V.end();
      /* cases et note */
      var dh = xi >= 0.6 ? dihed(A[16].p, A[E.cO].p, A[E.cA].p, A[17].p) : null, fin = xi >= 0.74; ro.set(0, ["approche de Br₂", "ion bromonium", "contournement", "ouverture anti", "déprotonation", "basculement de chaise", "produit"][stage]); ro.set(1, xi < 0.34 ? "?" : nu + " sur C" + nC + (wat ? " (futur C–OH)" : "") + ", face opposée au pont"); ro.set(2, dh == null ? "?" : D.fx(dh, 0) + "° (" + (dh > 120 ? "diaxial, anti" : "diéquatorial") + ")"); ro.set(3, fin ? nom + cip : "?"); ro.set(4, fin ? F2(wat ? molM({C:6, H:11, Br:1, O:1}) : molM({C:6, H:10, Br:2}), 2) + " g/mol" : "?");
      nt(!fin ? "Br₂ est en solution, sans catalyseur. " + (wat ? "L'eau de brome orange" : "Br₂ rouge-brun") + " se décolore au contact de l'alcène : c'est le test des alcènes." : (wat ? "C1 porte OH. H₂O attaque l'un des carbones du pont : " + cip + " ; l'autre : " + cipO : "Attaque sur C" + att + " : " + cip + " ; attaque sur C" + (3 - att) + " : " + cipO) + ". Les deux carbones sont équivalents : on obtient les deux énantiomères à 50/50, un racémique. " + (wat ? "L'eau (55 mol/L) est bien plus abondante que Br⁻ : c'est elle qui ouvre le pont, puis l'oxonium perd H⁺. " : "Le dièdre Br–C–C–Br vaut 180° juste après l'attaque (diaxial), environ 60° après le basculement (diéquatorial). ") + "<i>Géométries idéalisées.</i>"); }
    k.draw(function(){ render(0); }); k.loop(function(){ var dt = tick(); T0 += dt; if (spinT.value && mode !== "r"){ TS += dt; st.a = 2.66 - 0.24 * Math.sin(TS * 0.34); st.b = 0.20 + 0.10 * Math.sin(TS * 0.23); }
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; cyc++; F = null; } xi = xt(demo.t); xS.set(xi); } else if (play && !mode){ if (hold > 0) hold -= dt; else if (xi >= 1){ xi = 0; hold = 0.5; cyc++; F = null; } else { xi = Math.min(1, xi + dt * 0.065); if (xi >= 1) hold = 2.6; } xS.set(xi); } render(dt); }).play();
  }
});
})();
/* </v8 org-bromonium-3d> */

/* ====================================================================== */
/* 5. L'ordre des étapes décide du produit (synthèse aromatique)           */
/* ====================================================================== */
/* benzène dans le plan xy ; position k (0 = en haut) à l'angle 90° − 60°·k */
function ringDir(k){ var a = (90 - 60 * k) * DEG; return [Math.cos(a), Math.sin(a), 0]; }
/* groupes : {k: "Br" | "NO2"} ; mv : {k: {f, from}} pour un groupe qui arrive (f de 0 à 1) */
function benzMol(groups, mv, hOut){
  var A = [], B = [], i, RR = 1.39;
  for (i = 0; i < 6; i++) A.push(At("C", mul(ringDir(i), RR)));
  for (i = 0; i < 6; i++) B.push({a:i, b:(i + 1) % 6, o:i % 2 ? 1 : 2});
  var tags = [];
  for (i = 0; i < 6; i++){
    var d = ringDir(i), g = groups[i], m = mv && mv[i], f = m ? m.f : 1, Cp = A[i].p;
    var off = m ? add(mul(d, 2.6 * (1 - f)), [0, 0, 3.2 * (1 - f)]) : [0, 0, 0];
    if (!g || (m && f < 1)){
      var ho = hOut && hOut[i] ? hOut[i] : 0;
      var hp = add(add(Cp, mul(d, 1.09)), add(mul(d, 1.6 * ho), [0, 0, -2.2 * ho]));
      A.push(At("H", hp, {alpha:1 - ho})); B.push({a:i, b:A.length - 1, o:1, alpha:1 - ho, dash:ho > 0.05});
    }
    if (g === "Br"){
      A.push(At("Br", add(add(Cp, mul(d, 1.90)), off), {lab:"Br"})); var ib = A.length - 1; B.push({a:i, b:ib, o:1, alpha:f, dash:f < 0.95}); tags.push({k:i, at:ib});
    } else if (g === "NO2"){
      var Np = add(add(Cp, mul(d, 1.47)), off); A.push(At("N", Np, {lab:"N"})); var iN = A.length - 1; B.push({a:i, b:iN, o:1, alpha:f, dash:f < 0.95});
      [1, -1].forEach(function(s){ A.push(At("O", add(Np, mul(rotAx(d, [0, 0, 1], s * 60 * DEG), 1.22)), {lab:"O"})); B.push({a:iN, b:A.length - 1, o:s > 0 ? 2 : 1}); if (s < 0){ A[A.length - 1].badge = "−"; A[A.length - 1].badgeCol = "#c0392b"; A[A.length - 1].badgeA = 0.9; A[A.length - 1].badgeR = 6.5; } });
      A[iN].badge = "+"; A[iN].badgeCol = "#e08a1e"; A[iN].badgeA = 0.9; A[iN].badgeR = 6.5;
      tags.push({k:i, at:iN});
    }
  }
  return {A:A, B:B, tags:tags};
}
var OR = {
  NB:{n:"nitration puis bromation", s1:"NO2", s2:"Br", r1:"HNO₃ / H₂SO₄", r2:"Br₂ / FeBr₃", i1:"nitrobenzène", el1:{C:6, H:5, N:1, O:2},
      eff:"–NO₂ : attracteur (−I, −M), désactivant, oriente en méta", ok:[2, 4], bad:[1, 3, 5],
      prods:[{k:2, nm:"1-bromo-3-nitrobenzène (méta)", pc:"très majoritaire"}]},
  BN:{n:"bromation puis nitration", s1:"Br", s2:"NO2", r1:"Br₂ / FeBr₃", r2:"HNO₃ / H₂SO₄", i1:"bromobenzène", el1:{C:6, H:5, Br:1},
      eff:"–Br : attracteur par effet −I (désactivant) mais donneur par +M : oriente en ortho et para", ok:[1, 3, 5], bad:[2, 4],
      prods:[{k:1, nm:"1-bromo-2-nitrobenzène (ortho)", pc:"≈ 35 à 45 %"}, {k:3, nm:"1-bromo-4-nitrobenzène (para)", pc:"≈ 55 à 65 %"}]}
};
var POSN = {1:"o", 2:"m", 3:"p", 4:"m", 5:"o"};
function benchBottles(ctx, W, H, OR1, act, t){
  var by = H * 0.9, g = ctx.createLinearGradient(0, by, 0, H); g.addColorStop(0, "#4b5563"); g.addColorStop(1, "#1f2937"); ctx.fillStyle = g; ctx.fillRect(0, by, W, H - by);
  ctx.fillStyle = "rgba(255,255,255,.15)"; ctx.fillRect(0, by, W, 2);
  var bw = Math.min(40, W * 0.09), bh = bw * 1.55;
  [[OR1.r1, 1], [OR1.r2, 2]].forEach(function(r, q){
    var x = 14 + q * (bw + 16), y = by - bh, on = act === r[1];
    ctx.save();
    if (on){ ctx.shadowColor = "rgba(255,200,60,.9)"; ctx.shadowBlur = 16 + 6 * Math.sin(t * 5); }
    var gb = ctx.createLinearGradient(x, 0, x + bw, 0); gb.addColorStop(0, "#9a5a1c"); gb.addColorStop(0.5, "#c47a2c"); gb.addColorStop(1, "#7a4512");
    ctx.fillStyle = gb; rr(ctx, x, y + bh * 0.18, bw, bh * 0.82, 6); ctx.fill(); ctx.restore();
    ctx.fillStyle = "#1f2937"; rr(ctx, x + bw * 0.25, y, bw * 0.5, bh * 0.2, 3); ctx.fill();
    ctx.fillStyle = "#fffaf0"; ctx.fillRect(x + 3, y + bh * 0.42, bw - 6, bh * 0.36);
    label(ctx, (q + 1) + "", x + bw / 2, y + bh * 0.52, {size:10, weight:800, col:"#13233a"});
    label(ctx, r[0].split(" / ")[0], x + bw / 2, y + bh * 0.68, {size:Math.max(7.5, bw * 0.2), weight:800, col:"#13233a", maxW:bw - 6});
  });
}
/* <v8 org-ordre-synthese-aromatique> */
(function(){
var D = SFA.LX8;
/* molécule 3D au trait (style manuel), tournée à la main : atomes {el, p, alpha, c couleur, lab}, liaisons {a, b, o, alpha, dash, c} ; deux tons à plat, rien en dégradé */
var TR = (function(){
  var RA = {C:0.27, H:0.19, O:0.36, N:0.36, Br:0.47, Cl:0.45};
  function rot(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; }
  function pr(p, v){ var r = rot(p, v.a, v.b), s = 1 / (1 - r[2] * 0.035); return {x:v.cx + (r[0] - (v.mx || 0)) * v.sc * s, y:v.cy - (r[1] - (v.my || 0)) * v.sc * s, z:r[2], s:s}; }
  function dessin(ctx, A, B, v, al){
    var M = D.M, EN = M.col(ctx, "EN"), FD = M.col(ctx, "FD"), q = A.map(function(a){ var z = pr(a.p, v); z.r = (a.ra || RA[a.el]) * v.sc * z.s; return z; }), it = [];
    function brume(c, z){ return D.mix(c, FD, D.clamp(0.14 - z * 0.13, 0, 0.5)); }
    B.forEach(function(b){ var p = q[b.a], r = q[b.b], o = (b.alpha == null ? 1 : b.alpha) * Math.min(A[b.a].alpha, A[b.b].alpha); if (o < 0.03) return;
      it.push({z:(p.z + r.z) / 2 - 0.04, f:function(){ var X0 = p.x, Y0 = p.y, l0 = Math.hypot(r.x - p.x, r.y - p.y) || 1, ux = (r.x - p.x) / l0, uy = (r.y - p.y) / l0, t0 = Math.min(p.r * 0.93, l0 * 0.48), t1 = Math.min(r.r * 0.93, l0 * 0.48); var P = {x:X0 + ux * t0, y:Y0 + uy * t0}, R = {x:r.x - ux * t1, y:r.y - uy * t1}, dx = R.x - P.x, dy = R.y - P.y, l = l0, nx = -uy, ny = ux, w = v.sc * 0.072 * (p.s + r.s) / 2, n = b.o || 1, db = D.clamp(n - 1, 0, 1), of = v.sc * 0.085 * db, c = brume(b.c ? M.col(ctx, b.c) : EN, (p.z + r.z) / 2); ctx.save(); ctx.globalAlpha *= o; ctx.lineCap = "butt";
        if (!b.dash){ ctx.strokeStyle = FD; ctx.lineWidth = w * (1 + db) + of * 2 + 4; ctx.beginPath(); ctx.moveTo(P.x + dx * 0.16, P.y + dy * 0.16); ctx.lineTo(R.x - dx * 0.16, R.y - dy * 0.16); ctx.stroke(); } else ctx.setLineDash([w * 1.8, w * 1.5]);
        ctx.strokeStyle = c; ctx.lineWidth = w * (1 - 0.28 * db); (db > 0.02 ? [1, -1] : [0]).forEach(function(k){ ctx.beginPath(); ctx.moveTo(P.x + nx * of * k, P.y + ny * of * k); ctx.lineTo(R.x + nx * of * k, R.y + ny * of * k); ctx.stroke(); }); ctx.restore(); }}); });
    A.forEach(function(a, i){ if (a.alpha < 0.03) return; var p = q[i], R = p.r; it.push({z:p.z, f:function(){ var C = a.el === "C" && !a.c, H = a.el === "H", c0 = M.col(ctx, a.c || (H ? "GR" : "EN")), tr = brume(c0, p.z), nu = D.dk(ctx), f1 = C ? D.mix(c0, FD, nu ? 0.34 : 0.16) : D.mix(c0, FD, H ? 0.97 : 0.84), f2 = C ? D.mix(c0, FD, nu ? 0.5 : 0) : D.mix(c0, FD, H ? 0.80 : 0.62);
      ctx.save(); ctx.globalAlpha *= a.alpha;
      if (a.an){ ctx.beginPath(); ctx.arc(p.x, p.y, R + 6 + a.an * 3, 0, 6.2832); ctx.fillStyle = D.rgba(M.col(ctx, a.anc), 0.16); ctx.fill(); ctx.strokeStyle = M.col(ctx, a.anc); ctx.lineWidth = 2.4; ctx.stroke(); }
      ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, 6.2832); ctx.fillStyle = f2; ctx.fill(); ctx.save(); ctx.clip(); ctx.beginPath(); ctx.arc(p.x - R * 0.22, p.y - R * 0.26, R * 0.98, 0, 6.2832); ctx.fillStyle = f1; ctx.fill(); if (C){ ctx.beginPath(); ctx.arc(p.x - R * 0.36, p.y - R * 0.4, R * 0.24, 0, 6.2832); ctx.fillStyle = D.mix(c0, FD, 0.55); ctx.fill(); } ctx.restore();
      ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, 6.2832); ctx.strokeStyle = tr; ctx.lineWidth = H ? 1.3 : 1.8; ctx.stroke(); ctx.restore();
      if (a.lab && R > 7){ ctx.save(); ctx.globalAlpha *= a.alpha; M.T(ctx, a.lab, p.x, p.y, {s:Math.max(12.4, R * (a.lab.length > 1 ? 1.02 : 1.2)), st:"b", c:a.c || "EN", a:"center"}); ctx.restore(); } }}); });
    it.sort(function(a, b){ return a.z - b.z; }); D.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; it.forEach(function(z){ z.f(); }); ctx.restore(); }); return q; }
  return {pr:pr, rot:rot, go:dessin, RA:RA};
})();
/* refonte vague 11 (01/01/2027), style « page de manuel » : la route se dessine en haut, la molécule au trait se tourne en bas ; une couleur par groupe */
var M = D.M, H = 620;
/* groupe qui arrive : décalage de départ (en Å) selon la place */
function molO(groups, mv, ho){ var A = [], B = [], i; for (i = 0; i < 6; i++) A.push({el:"C", p:mul(ringDir(i), 1.39), alpha:1}); for (i = 0; i < 6; i++) B.push({a:i, b:(i + 1) % 6, o:i % 2 ? 1 : 2});
  for (i = 0; i < 6; i++){ var d = ringDir(i), g = groups[i], m = mv[i], f = m ? m.f : 1, of = m ? mul(m.de, 1 - f) : [0, 0, 0], h = ho[i] || 0, n;
    if (!g || h < 1){ A.push({el:"H", p:add(mul(d, 2.48 + 1.1 * h), [0.5 * h, 0, -1.6 * h]), alpha:1 - h, pos:i, hh:h}); B.push({a:i, b:A.length - 1, o:1, alpha:1 - h, dash:h > 0.05}); }
    if (g === "Br"){ A.push({el:"Br", p:add(mul(d, 3.29), of), alpha:1, c:"OR", lab:"Br", arr:f < 1}); B.push({a:i, b:A.length - 1, o:1, alpha:D.u(f, 0.55, 1), dash:f < 0.98, c:"OR"}); }
    if (g === "NO2"){ A.push({el:"N", p:add(mul(d, 2.86), of), alpha:1, c:"BL", lab:"N", arr:f < 1}); n = A.length - 1; B.push({a:i, b:n, o:1, alpha:D.u(f, 0.55, 1), dash:f < 0.98, c:"BL"}); [1, -1].forEach(function(s){ A.push({el:"O", p:add(A[n].p, mul(rotAx(d, [0, 0, 1], s * 60 * DEG), 1.22)), alpha:1, c:"BL", lab:"O"}); B.push({a:n, b:A.length - 1, o:s > 0 ? 2 : 1, c:"BL"}); }); } }
  return {A:A, B:B}; }
SFA.sim({
  id:"org-ordre-synthese-aromatique", ch:"c09", tag:"Composés aromatiques",
  titre:"L'ordre des étapes décide du produit",
  resume:"Nitrer puis bromer, ou bromer puis nitrer : la route se dessine étape par étape, la molécule se construit en 3D, et on obtient le 1-bromo-3-nitrobenzène dans un ordre, le mélange ortho + para dans l'autre.",
  but:"Choisis l'ordre des deux réactions (touche le schéma du haut pour changer de route). Le benzène reçoit son premier substituant ; les positions que ce groupe favorise pour la deuxième substitution s'entourent de vert. Le deuxième électrophile arrive alors sur une position verte. Compare les produits des deux ordres. Glisse pour tourner la molécule.",
  aRetenir:"Le premier substituant décide où va le second. –NO₂ (et –COR, –COOH, –SO₃H, –CN) attire les électrons : il désactive le cycle et oriente en méta. Les halogènes désactivent un peu (−I) mais orientent en ortho et para grâce à leurs doublets (+M). Les donneurs (–OH, –NH₂, –CH₃) activent et orientent en ortho/para. Pour le 1-bromo-3-nitrobenzène, on nitre d'abord ; pour les isomères 2- et 4-, on brome d'abord, puis on sépare l'ortho du para.",
  piege:"On ne lit pas l'orientation sur le second réactif : c'est le groupe déjà présent sur le cycle qui décide. « Désactivant » ne veut pas dire « oriente en méta » : les halogènes désactivent et orientent pourtant en ortho/para. Et dans le cycle disubstitué, on numérote pour avoir les plus petits locants, puis par ordre alphabétique (bromo avant nitro).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.6, G = {};
    var st = {T:0, xi:0, o:"NB", da:0, db:0, play:false, vu:{NB:false, BN:false}, fo:1};
    var oS = k.seg("Ordre des étapes", [["NB", "1) Nitration 2) Bromation"], ["BN", "1) Bromation 2) Nitration"]], "NB", function(){ choix(oS.value); });
    var xS = k.slider("Avancement", 0, 1, 0.005, 0, "", function(v){ stop(); st.play = false; st.xi = v; });
    k.button("Lire cette route", function(){ stop(); if (st.xi >= 0.999) st.xi = 0; st.play = true; }, true);
    var demo = D.demo(k, function(){ st.da = st.db = 0; st.vu = {NB:false, BN:false}; drive(0); });
    var dT = k.toggle("Montrer les charges partielles δ du cycle", true), spinT = k.toggle("Balancement automatique", true);
    var ro = k.readouts(["Étape", "Effet du 1er substituant", "Positions favorisées (2e étape)", "Produit(s)", "M(produit)"]), nt = D.note(k);
    function stop(){ if (demo.on && demo.t < 3){ st.xi = 0; st.o = oS.value; } demo.stop(); }
    function choix(o){ stop(); st.o = o; oS.set(o); st.xi = 0; xS.set(0); st.play = true; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    function drive(t){ var b = t >= 13.4 && t < 23.6, x = t < 3 ? 1 : t < 13.4 ? va(t, [[3, 0], [3.6, 0.09], [5, 0.27], [6.6, 0.30], [7.4, 0.40], [8.6, 0.56], [10.5, 0.79], [13, 1]]) : b ? va(t, [[13.4, 0], [15.4, 0.20], [16, 0.27], [17, 0.30], [17.8, 0.40], [18.6, 0.46], [19.5, 0.56], [21.2, 0.79], [23, 1]]) : 1;
      var o = b ? "BN" : "NB"; if (o !== st.o){ st.o = o; oS.set(o); } st.xi = x; xS.set(t < 3 ? 0 : Math.round(x * 200) / 200); st.vu = {NB:t >= 10.5, BN:t >= 21.2}; st.fo = t < 1 ? 1 : Math.min(D.u(Math.abs(t - 3), 0, 0.3), D.u(Math.abs(t - 13.4), 0, 0.35), D.u(Math.abs(t - 23.6), 0, 0.35), 1); }
    var TI = [[0, null], [3.2, [["D'abord "], ["NO_{2}", "BL"]]], [6.8, [["NO_{2}", "BL"], [" oriente "], ["en méta", "VE"]]], [10.5, [["Un seul produit : "], ["le méta", "RO"]]], [13.4, [["Et si "], ["Br", "OR"], [" passe d'abord ?"]]], [17.2, [["Br", "OR"], [" oriente "], ["en ortho et para", "VE"]]], [23.6, [["Méta", "RO"], [" : "], ["NO_{2}", "BL"], [" d'abord"]], ["pour l'ortho et le para, c'est Br d'abord"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), r = p.y > 84 && p.y < 284 ? (G.ov ? (p.y < 172 ? "NB" : "BN") : st.o === "NB" ? "BN" : "NB") : null, m = p.y > 284;
      if (type === "move"){ c.cv.style.cursor = r ? "pointer" : m ? "grab" : "default"; return; }
      if (type === "down"){ if (r) choix(r); else if (m){ st.drag = true; st.lx = p.x; st.ly = p.y; } }
      if (type === "drag" && st.drag){ st.da += (p.x - st.lx) * 0.012; st.db = D.clamp(st.db + (p.y - st.ly) * 0.012, -1.7, 1.2); st.lx = p.x; st.ly = p.y; }
      if (type === "up") st.drag = false; render(); });
    /* hexagone en 2D : sommets comme dans la scène, groupes [place, texte, couleur] */
    function hexa(ctx, x, y, r, L, col, fs){ fs = fs || 16; var P = [], i; for (i = 0; i < 6; i++) P.push([x + r * ringDir(i)[0], y - r * ringDir(i)[1]]); M.line(ctx, P.concat([P[0], P[1]]), col || "EN", r > 22 ? 2.5 : 1.9);
      for (i = 0; i < 6; i += 2){ var a = P[i], b = P[(i + 1) % 6], g = function(z, w){ return [x + (z[0] - x) * 0.74 + (w[0] - z[0]) * 0.07, y + (z[1] - y) * 0.74 + (w[1] - z[1]) * 0.07]; }; M.line(ctx, [g(a, b), g(b, a)], col || "EN", r > 22 ? 2 : 1.5); }
      L.forEach(function(z){ var d = ringDir(z[0]), e = [x + d[0] * r * 1.55, y - d[1] * r * 1.55]; M.line(ctx, [P[z[0]], e], "EN", r > 22 ? 2.5 : 1.9); var cx = Math.abs(d[0]) < 0.1; M.T(ctx, z[1], e[0] + (cx ? 0 : 3 * Math.sign(d[0])), e[1] + (cx ? -fs * 0.6 * d[1] : -2 * d[1]), {s:fs, st:"b", c:z[2], a:cx ? "center" : d[0] > 0 ? "left" : "right"}); }); }
    function part(ctx, o, fx){ if (o > 0.02){ ctx.save(); ctx.globalAlpha *= o; fx(); ctx.restore(); } }
    /* les quatre morceaux d'une route : [1er groupe, couleur, 2e groupe, couleur, réactifs] */
    var RT = {NB:["NO_{2}", "BL", "Br", "OR", "HNO_{3}", "H_{2}SO_{4}", "Br_{2}", "FeBr_{3}"], BN:["Br", "OR", "NO_{2}", "BL", "Br_{2}", "FeBr_{3}", "HNO_{3}", "H_{2}SO_{4}"]};
    function produits(ctx, o, x, y, r, fs, yn, mob){ var nm = {s:fs + 2, st:"b", c:"RO", a:"center"}; if (o === "NB"){ hexa(ctx, x[0], y, r, [[0, "NO_{2}", "BL"], [2, "Br", "OR"]], null, fs); M.T(ctx, "méta", x[0], yn, nm); } else { hexa(ctx, x[1], y, r, [[0, "Br", "OR"], [3, "NO_{2}", "BL"]], null, fs); M.T(ctx, "+", (x[1] + x[2]) / 2, y, {s:fs + 5, a:"center"}); hexa(ctx, x[2], y, r, [[0, "Br", "OR"], [1, "NO_{2}", "BL"]], null, fs); M.T(ctx, "para", x[1], yn, nm); M.T(ctx, "ortho", x[2], yn, nm); } }
    /* une seule route, en grand : elle glisse vers la gauche quand la deuxième étape commence */
    function route(ctx, W, o, xi){ var z = RT[o], mob = W < 420, r = mob ? 25 : 31, fs = mob ? 18 : 21, y = 176, yn = 264, yg = 232, sl = D.ease(D.u(xi, 0.44, 0.53)), fini = xi >= 0.78, x0 = D.lerp(W * 0.22, -W * 0.34, sl), x1 = D.lerp(W * 0.75, W * 0.17, sl), dx = D.lerp(W * 0.55, 0, sl), xp = [W * 0.73 + dx, W * (mob ? 0.515 : 0.53) + dx, W * (mob ? 0.745 : 0.79) + dx], xf = o === "BN" && fini ? xp[1] : xp[0] - (fini ? 0 : 10), g = {s:mob ? 15 : 17, st:"i", c:"GR", a:"center"};
      function fl(xa, xb, t1, c1, t2, act){ M.fl(ctx, xa, y, xb, y, act ? c1 : "EN", act ? 3.2 : 2, 11); M.T(ctx, t1, (xa + xb) / 2 - 3, y - 17, {s:mob ? 17 : 20, c:c1, a:"center"}); M.T(ctx, t2, (xa + xb) / 2 - 3, y + 17, {s:mob ? 15 : 17, c:"GR", a:"center"}); }
      ctx.save(); ctx.beginPath(); ctx.rect(8, 82, W - 16, 204); ctx.clip();
      part(ctx, 1 - D.u(sl, 0, 0.3), function(){ hexa(ctx, x0, y, r, [], null, fs); M.T(ctx, "benzène", x0, yg, g); fl(x0 + r + 10, x1 - r - 12, z[4], z[1], z[5], xi > 0.03 && xi < 0.28); });
      part(ctx, xi < 0.3 ? 0.3 + 0.7 * D.u(xi, 0.2, 0.27) : 1, function(){ hexa(ctx, x1, y, r, [[0, z[0], z[1]]], null, fs); }); M.T(ctx, o === "NB" ? "nitrobenzène" : "bromobenzène", x1 + (mob ? 6 * sl : 0), yg, g);
      part(ctx, D.u(sl, 0.82, 1), function(){ fl(x1 + r + 10, xf - r - 12, z[6], z[3], z[7], xi > 0.5 && !fini); if (fini) produits(ctx, o, xp, y, r, fs, o === "NB" ? yg + 4 : yn, mob); else M.T(ctx, "?", xp[0], y, {s:48, st:"b", c:"GR", a:"center"}); }); ctx.restore(); }
    /* les deux routes, l'une sous l'autre */
    function deux(ctx, W, vu, act){ var mob = W < 420, r = 18, fs = mob ? 15 : 16; [["NB", 123], ["BN", 215]].forEach(function(q){ var z = RT[q[0]], y = q[1], s = mob ? 18 : 22, x = 20, xp = [W * (mob ? 0.69 : 0.71), W * (mob ? 0.57 : 0.60), W * (mob ? 0.775 : 0.82)], fini = vu[q[0]]; part(ctx, act && act !== q[0] ? 0.45 : 1, function(){ x += M.T(ctx, z[0], x, y, {s:s, st:"b", c:z[1]}); x += M.T(ctx, ", puis ", x, y, {s:s}); x += M.T(ctx, z[2], x, y, {s:s, st:"b", c:z[3]}); M.fl(ctx, x + 12, y, (q[0] === "BN" && fini ? xp[1] : xp[0]) - r - (fini ? 14 : 2), y, "EN", 1.9, 10); if (fini) produits(ctx, q[0], xp, y, r, fs, q[0] === "NB" ? y + 33 : y + 58, mob); else M.T(ctx, "?", xp[0] + 6, y, {s:36, st:"b", c:"GR", a:"center"}); }); }); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, o = st.o, O = OR[o], xi = st.xi, mob = W < 420, duo = O.prods.length > 1, h = D.titre(t, TI), c1 = O.s1 === "NO2" ? "BL" : "OR", n1 = O.s1 === "NO2" ? "NO_{2}" : "Br", n2 = O.s2 === "NO2" ? "NO_{2}" : "Br", c2 = O.s2 === "NO2" ? "BL" : "OR";
      var f1 = D.ease(xi / 0.26), hl = D.ease((xi - 0.30) / 0.08), sp = duo && xi >= 0.47 ? 1 : 0, fs = duo ? D.u(Math.abs(xi - 0.47), 0, 0.035) : 1, f2 = D.ease((xi - 0.54) / 0.22), done = xi >= 0.78, stage = xi < 0.02 ? 0 : xi < 0.28 ? 1 : xi < 0.5 ? 2 : xi < 0.78 ? 3 : 4; if (!on && done) st.vu[o] = true; var cible = on && t < 3; if (cible){ done = true; hl = 0; }
      M.page(ctx, W, H);
      if (on && !h[1]){ var ht = mob ? 25 : 29, xh = 20; [["NO_{2}", "BL"], [" et "], ["Br", "OR"], [" en méta :"]].forEach(function(z){ xh += M.T(ctx, z[0], xh, 27, {s:ht, st:"b", c:z[1]}); }); M.T(ctx, "lequel d'abord ?", 20, 27 + ht + 5, {s:ht, st:"b"}); } else if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [[["Benzène : six places égales"]], [[n1, c1], [" remplace un H"]], [[n1, c1], [" oriente "], [duo ? "en ortho et para" : "en méta", "VE"]], [[n2, c2], [" arrive sur une place verte"]], duo ? [["Deux produits : "], ["ortho et para", "RO"]] : [["Un seul produit : "], ["le méta", "RO"]]][stage], [["touche une route pour la choisir"], ["premier groupe fixé sur le cycle"], ["c'est le groupe déjà présent qui décide"], [duo ? "deux sortes de places : deux produits" : "les deux places méta sont équivalentes"], [duo ? "on les sépare ensuite" : "1-bromo-3-nitrobenzène"]][stage]);
      G.ov = on ? cible || t >= 23.6 : xi < 0.02; ctx.save(); if (on) ctx.globalAlpha *= st.fo; if (G.ov) deux(ctx, W, on ? {NB:!cible, BN:!cible} : st.vu, on || (!st.vu.NB && !st.vu.BN) ? null : o); else route(ctx, W, o, xi); ctx.restore(); M.line(ctx, [[20, 288], [W - 20, 288]], "CL", 1);
      /* ---- molécules au trait ---- */
      var sw = spinT.value ? 1 : 0, a = st.da + sw * 0.42 * Math.sin(st.T * 0.55), b = 0.34 + st.db + sw * 0.13 * Math.sin(st.T * 0.41), s1 = Math.min(42, (W - 24) / 7.4), s2 = Math.min(29, (W - 30) / 2 / 6.5), sc = D.lerp(s1, s2, sp), yc = D.lerp(440, 430, sp);
      (duo && sp > 0.01 ? [1, 0] : [0]).forEach(function(q){ var p = O.prods[q], pk = p.k, groups = {0:O.s1}, mv = {0:{f:f1, de:[-Math.min(2.6, (W / 2 - 14) / s1 - 1.55), 0.05, 0.9]}}, ho = {0:D.ease((xi - 0.14) / 0.12)}; if (q && sp < 0.02) return;
        if (xi > 0.5){ groups[pk] = O.s2; mv[pk] = {f:f2, de:pk === 2 ? [0.25, 2.5, 1.6] : pk === 1 ? [0.5, -2.5, 1.2] : [2.4, 0.5, 1.2]}; ho[pk] = D.ease((xi - 0.64) / 0.12); }
        var Z = molO(groups, mv, ho), mx = duo ? D.lerp(0, q ? 0 : 0.7, sp) : 0, my = duo ? D.lerp(0.5, q ? -0.2 : 0.5, sp) : 0.5, v = {a:a, b:b, sc:sc, cx:W / 2 - (cible ? (mob ? 36 : 20) : 0) + (q ? -1 : 1) * sp * (W - 20) * 0.25, cy:yc, mx:mx, my:my}, al = st.fo * fs;
        if (hl > 0.02 && !done) O.ok.forEach(function(n){ if (sp ? n === pk && f2 < 0.5 : !groups[n] || f2 < 0.5){ Z.A[n].an = hl * (0.5 + 0.5 * Math.sin(st.T * 4)); Z.A[n].anc = "VE"; } });
        if (cible){ Z.A[1].an = 0.5 + 0.5 * Math.sin(st.T * 4); Z.A[1].anc = "VE"; } var Q = TR.go(ctx, Z.A, Z.B, v, al); ctx.save(); ctx.globalAlpha *= al;
        if (cible){ var zc = TR.pr(mul(ringDir(1), 2.95), v); M.T(ctx, "un carbone", zc.x + 4, zc.y - 20, {s:mob ? 15.5 : 19, st:"b", c:"VE", mx:W - 12 - zc.x}); M.T(ctx, "entre eux", zc.x + 4, zc.y + 1, {s:mob ? 15.5 : 19, st:"b", c:"VE", mx:W - 12 - zc.x}); }
        /* charges partielles, à l'intérieur du cycle */
        if (dT.value && hl > 0.3) part(ctx, (hl - 0.3) / 0.7 * (done ? 0.55 : 1), function(){ [1, 3, 5].forEach(function(n){ var z = TR.pr(mul(ringDir(n), sp ? 0.62 : 0.74), v); M.T(ctx, c1 === "BL" ? "δ+" : "δ−", z.x, z.y, {s:sp > 0.5 ? 13.5 : 18, c:c1, a:"center"}); }); });
        /* noms des places */
        if (hl > 0.1) [1, 2, 3, 4, 5].forEach(function(n){ var ok = O.ok.indexOf(n) >= 0, f = Math.min(1, hl * 1.3) * (1 - D.u(xi, 0.5, 0.56)); part(ctx, f * (1 - sp), function(){ var z = TR.pr(mul(ringDir(n), 3.2), v); M.T(ctx, {1:"ortho", 2:"méta", 3:"para", 4:"méta", 5:"ortho"}[n], z.x + (n > 3 ? -9 : n < 3 ? 5 : 0), z.y + (n === 3 ? -4 : 0), {s:ok ? 19 : 16, st:ok ? "b" : "i", c:ok ? "VE" : "GR", a:"center"}); }); });
        /* électrophile qui arrive, H qui s'en va */
        Z.A.forEach(function(z, n){ if (z.arr){ var g = z.el === "Br", f = z === Z.A[n] && (groups[0] === (g ? "Br" : "NO2") && f1 < 1) ? f1 : f2; var bas = pk === 3 && f !== f1; part(ctx, 1 - D.u(f, 0.4, 0.62), function(){ M.T(ctx, g ? "Br^{+}" : "NO_{2}^{+}", Math.min(W - 38, Q[n].x - (g || bas ? 0 : sc * 0.55)), Q[n].y + (g ? Q[n].r + 13 : bas ? sc + 15 : sc * 0.4 + 15), {s:18, st:"b", c:g ? "OR" : "BL", a:"center"}); }); } if (z.hh > 0.15 && z.hh < 1) part(ctx, 1 - z.hh, function(){ M.T(ctx, "H^{+}", Math.min(W - 36, Q[n].x + (z.pos === 2 ? -6 : 15)), Q[n].y + (z.pos === 2 ? 0.5 * sc + 17 : -9), {s:16, c:"GR"}); }); });
        /* nom du produit */
        if (done) part(ctx, D.u(xi, 0.78, 0.82), function(){ var nm = p.nm.split(" ("), pc = ["", ""]; if (duo){ M.T(ctx, nm[0], v.cx, 578, {s:mob ? 14 : 16.5, a:"center", mx:W / 2 - 12}); M.T(ctx, [["ortho", "RO"], ["para", "RO"]][q][0] + " : " + p.pc, v.cx, 600, {s:mob ? 15 : 17, st:"b", c:"RO", a:"center"}); } else M.T(ctx, (cible ? "à obtenir : " : "") + nm[0], W / 2, 600, {s:mob ? (cible ? 16 : 18) : 20, st:"b", c:cible ? "EN" : "RO", a:"center"}); });
        ctx.restore(); });
      if (!SFA.studio && !done && !sp) M.T(ctx, "glisse pour tourner", W - 20, 603, {s:14, st:"i", c:"GR", a:"right"});
      V.end();
      /* ---- cases ---- */
      var q2 = hl > 0.3; if (cible) done = false; var Mp = molM({C:6, H:4, Br:1, N:1, O:2}), M1 = molM(O.el1); ro.set(0, cible ? "benzène" : ["benzène", "1re substitution", "positions favorisées", "2e substitution", duo ? "produits" : "produit"][stage]); ro.set(1, q2 ? O.eff : "?"); ro.set(2, q2 ? (duo ? "ortho (C2, C6) et para (C4)" : "méta (C3 et C5, équivalentes)") : "?");
      ro.set(3, done ? O.prods.map(function(p){ return p.nm + " : " + p.pc; }).join("<br>") : cible ? "à obtenir : 1-bromo-3-nitrobenzène" : "?"); ro.set(4, done ? "C₆H₄BrNO₂ : " + F2(Mp, 2) + " g/mol (intermédiaire " + O.i1 + " : " + F2(M1, 2) + " g/mol)" : "?");
      nt(!q2 ? "Les six carbones du benzène sont équivalents : le premier électrophile (" + (c1 === "BL" ? "NO₂⁺, formé par HNO₃ et H₂SO₄" : "Br₂ activé par FeBr₃, noté Br⁺") + ") remplace un H, n'importe lequel." : (c1 === "BL" ? "Dans le complexe σ d'une attaque en ortho ou en para, une forme limite met la charge + sur le carbone qui porte –NO₂, lui-même déjà déficitaire (N⁺) : très défavorable. L'attaque en méta l'évite : c'est la moins défavorisée. La 2e étape est lente (cycle désactivé)." : "Un doublet du brome stabilise la charge + du complexe σ quand l'attaque a lieu en ortho ou en para (forme limite avec Br⁺=C). Les δ− sont relatifs : le cycle reste désactivé. Le para domine (moins encombré) ; les deux isomères se séparent ensuite.") + " <i>Pourcentages : ordres de grandeur pour la nitration du bromobenzène ; géométrie idéalisée ; charges N⁺ et O⁻ de –NO₂ non dessinées.</i>", "ok"); }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { st.fo = 1; if (st.play && !st.drag){ st.xi = Math.min(1, st.xi + dt * 0.085); xS.set(st.xi); if (st.xi >= 1) st.play = false; } } render(); }).play();
  }
});
})();
/* </v8 org-ordre-synthese-aromatique> */
})();
